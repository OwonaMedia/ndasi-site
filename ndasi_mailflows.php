<?php
declare(strict_types=1);

/**
 * NDASI mail flows — shared helpers (SPEC: workspace/ndasi-mailflows/SPEC.md).
 *
 * Used by reviews.php / review-action.php (review moderation by e-mail link)
 * and newsletter-subscribe.php / confirm.php / unsubscribe.php (double opt-in).
 *
 * Token rules (SPEC §4): tokens are random_bytes(32), base64url-encoded; only
 * their SHA-256 hash is stored in the database. Every token is single-use.
 *
 * ---------------------------------------------------------------------------
 * LIST-UNSUBSCRIBE REQUIREMENT for all future newsletter / blog sends
 * (SPEC §3 case 2, §7, §8) — binding for send-digest.php and any future
 * campaign sender, to be wired when those senders are rolled out:
 *   - Every sent mail MUST carry the recipient's personal unsubscribe URL
 *     in the footer (snippet in SPEC §8):
 *       https://ndasi.com/unsubscribe.php?t=<personal token>
 *   - Every sent mail MUST set the header
 *       List-Unsubscribe: <https://ndasi.com/unsubscribe.php?t=<personal token>>
 *     and SHOULD set
 *       List-Unsubscribe-Post: List-Unsubscribe=One-Click   (RFC 8058)
 *   - unsubscribe.php accepts that one-click POST directly (no page).
 *
 * Token-storage note: only the SHA-256 hash of a subscriber's unsubscribe
 * token is stored (newsletter_subscribers.unsubscribe_token_hash), so the
 * plain token cannot be recovered later. A sender therefore generates a
 * fresh token per recipient at send time and stores its hash before
 * sending; links from an older send stop working once a newer send has
 * replaced the hash. (Documented trade-off, see the mail-flows PR.)
 * ---------------------------------------------------------------------------
 */

const NDASI_MF_FROM_EMAIL = 'info@ndasi.com';
const NDASI_MF_FROM_NAME = 'NDASI';
const NDASI_MF_SITE_BASE_DEFAULT = 'https://ndasi.com';

function ndasi_mf_site_base(): string
{
    try {
        $cfg = ndasi_config();
        $base = (string)($cfg['site_base'] ?? '');
        if ($base !== '') {
            return rtrim($base, '/');
        }
    } catch (Throwable $e) {
        // fall through to default
    }
    return NDASI_MF_SITE_BASE_DEFAULT;
}

function ndasi_mf_moderation_email(): string
{
    try {
        $cfg = ndasi_config();
        $mail = (string)($cfg['moderation_email'] ?? '');
        if ($mail !== '' && filter_var($mail, FILTER_VALIDATE_EMAIL)) {
            return $mail;
        }
    } catch (Throwable $e) {
        // fall through to default
    }
    return NDASI_MF_FROM_EMAIL;
}

function ndasi_mf_new_token(): string
{
    return rtrim(strtr(base64_encode(random_bytes(32)), '+/', '-_'), '=');
}

function ndasi_mf_token_hash(string $token): string
{
    return hash('sha256', $token);
}

function ndasi_mf_client_ip(): string
{
    return (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
}

/**
 * Simple counter rate limit backed by public.ndasi_rate_limits.
 * Returns true when the hit is allowed (and records it). Fails open when
 * the limiter table is unavailable, so a missing migration cannot lock
 * real visitors out of the forms (the token columns are checked by the
 * callers' own queries anyway).
 */
function ndasi_mf_rate_ok(PDO $pdo, string $bucket, string $key, int $max, int $windowSeconds): bool
{
    $key = hash('sha256', $key);
    try {
        $pdo->beginTransaction();
        $stmt = $pdo->prepare(
            'SELECT window_start, hits FROM public.ndasi_rate_limits WHERE bucket = ? AND key = ? FOR UPDATE'
        );
        $stmt->execute([$bucket, $key]);
        $row = $stmt->fetch();
        if (!$row || time() - strtotime((string)$row['window_start']) >= $windowSeconds) {
            $up = $pdo->prepare(
                'INSERT INTO public.ndasi_rate_limits (bucket, key, window_start, hits) VALUES (?, ?, NOW(), 1)
                 ON CONFLICT (bucket, key) DO UPDATE SET window_start = NOW(), hits = 1'
            );
            $up->execute([$bucket, $key]);
            $pdo->commit();
            return true;
        }
        if ((int)$row['hits'] >= $max) {
            $pdo->commit();
            return false;
        }
        $pdo->prepare('UPDATE public.ndasi_rate_limits SET hits = hits + 1 WHERE bucket = ? AND key = ?')
            ->execute([$bucket, $key]);
        $pdo->commit();
        return true;
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        return true;
    }
}

/** Render one of the approved mail templates from mail-templates/. */
function ndasi_mf_render(string $name, string $lang, string $kind, array $vars): string
{
    $lang = $lang === 'fr' ? 'fr' : 'en';
    $file = __DIR__ . '/mail-templates/' . $name . '.' . $lang . '.' . ($kind === 'html' ? 'html' : 'txt');
    $tpl = @file_get_contents($file);
    if ($tpl === false) {
        throw new RuntimeException('Missing mail template: ' . $file);
    }
    return strtr($tpl, $vars);
}

/** Send a multipart/alternative mail (text + HTML) via the established OVH mail() path. */
function ndasi_mf_send_multipart(string $to, string $subject, string $html, string $text): bool
{
    $boundary = '=_ndasi_' . bin2hex(random_bytes(12));
    $headers = [
        'MIME-Version: 1.0',
        'From: ' . NDASI_MF_FROM_NAME . ' <' . NDASI_MF_FROM_EMAIL . '>',
        'Reply-To: ' . NDASI_MF_FROM_EMAIL,
        'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
    ];
    $body = '--' . $boundary . "\r\n"
        . "Content-Type: text/plain; charset=UTF-8\r\n"
        . "Content-Transfer-Encoding: 8bit\r\n\r\n"
        . $text . "\r\n"
        . '--' . $boundary . "\r\n"
        . "Content-Type: text/html; charset=UTF-8\r\n"
        . "Content-Transfer-Encoding: 8bit\r\n\r\n"
        . $html . "\r\n"
        . '--' . $boundary . "--\r\n";
    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    return @mail($to, $encodedSubject, $body, implode("\r\n", $headers));
}

/** Send the double-opt-in confirmation mail (approved templates, SPEC §3). */
function ndasi_mf_send_signup_confirmation(
    string $email,
    string $lang,
    bool $newsletter,
    bool $notifications,
    string $confirmToken,
    string $cancelToken,
    int $expiresTs
): bool {
    $base = ndasi_mf_site_base();
    $vars = [
        '{{email}}' => $email,
        '{{confirm_url}}' => $base . '/confirm.php?t=' . $confirmToken,
        '{{unsubscribe_url}}' => $base . '/confirm.php?t=' . $cancelToken,
        '{{expiry_date}}' => ndasi_mf_format_date($lang, $expiresTs),
        '{{services_list}}' => ndasi_mf_services_list($lang, $newsletter, $notifications, true),
        '{{services_list_text}}' => ndasi_mf_services_list($lang, $newsletter, $notifications, false),
    ];
    $htmlVars = $vars;
    $htmlVars['{{email}}'] = ndasi_mf_esc($email);
    try {
        $html = ndasi_mf_render('signup-confirm', $lang, 'html', $htmlVars);
        $text = ndasi_mf_render('signup-confirm', $lang, 'txt', $vars);
    } catch (Throwable $e) {
        return false;
    }
    $subject = $lang === 'fr' ? 'Confirmez votre inscription NDASI' : 'Please confirm your NDASI subscription';
    return ndasi_mf_send_multipart($email, $subject, $html, $text);
}

function ndasi_mf_stars(int $rating): string
{
    $rating = max(0, min(5, $rating));
    return str_repeat('★', $rating) . str_repeat('☆', 5 - $rating);
}

function ndasi_mf_format_date(string $lang, int $timestamp, bool $withTime = false): string
{
    $months = $lang === 'fr'
        ? ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
        : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    $out = (int)date('j', $timestamp) . ' ' . $months[(int)date('n', $timestamp) - 1] . ' ' . date('Y', $timestamp);
    if ($withTime) {
        $out .= ', ' . date('H:i', $timestamp);
    }
    return $out;
}

/** The "You signed up for" lines, exactly as approved in the templates (SPEC §8). */
function ndasi_mf_services_list(string $lang, bool $newsletter, bool $notifications, bool $html): string
{
    $lines = [];
    if ($lang === 'fr') {
        if ($newsletter) {
            $lines[] = ['La newsletter NDASI', 'conseils construction et offres, environ une fois par mois'];
        }
        if ($notifications) {
            $lines[] = ['Notifications du blog', 'un court e-mail à chaque nouvel article sur le blog NDASI'];
        }
    } else {
        if ($newsletter) {
            $lines[] = ['NDASI newsletter', 'construction insights and offers, about once a month'];
        }
        if ($notifications) {
            $lines[] = ['Blog notifications', 'a short email when a new article appears on the NDASI blog'];
        }
    }
    if ($html) {
        $parts = [];
        foreach ($lines as [$label, $desc]) {
            $parts[] = '&#10003;&nbsp; <strong>' . $label . '</strong> &#8212; ' . $desc;
        }
        return '<div style="font-family:\'Inter\',\'Helvetica Neue\',Arial,sans-serif;font-size:15px;line-height:1.9;color:#262219;">'
            . implode('<br>', $parts) . '</div>';
    }
    $parts = [];
    foreach ($lines as [$label, $desc]) {
        $parts[] = '- ' . $label . ' — ' . $desc;
    }
    return implode("\n", $parts);
}

function ndasi_mf_esc(string $v): string
{
    return htmlspecialchars($v, ENT_QUOTES, 'UTF-8');
}

/** Small branded standalone page for the confirmation/result screens. */
function ndasi_mf_page(string $lang, string $title, string $innerHtml, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: text/html; charset=utf-8');
    header('Cache-Control: no-store');
    $langAttr = $lang === 'fr' ? 'fr' : 'en';
    echo '<!DOCTYPE html><html lang="' . $langAttr . '"><head><meta charset="utf-8">'
        . '<meta name="viewport" content="width=device-width, initial-scale=1">'
        . '<title>' . ndasi_mf_esc($title) . ' | NDASI</title>'
        . '<style>'
        . 'body{margin:0;background:#F3EFE7;font-family:Inter,Arial,sans-serif;color:#1A1814;}'
        . '.wrap{max-width:560px;margin:48px auto;padding:0 16px;}'
        . '.card{background:#FBF9F4;border:1px solid #D9CCB4;border-radius:14px;padding:32px 30px;}'
        . '.brand{font-weight:900;letter-spacing:3px;font-size:22px;}'
        . '.brand small{display:block;letter-spacing:2px;font-weight:400;font-size:10px;color:#5C564B;margin-top:4px;}'
        . 'h1{font-size:23px;line-height:1.25;margin:18px 0 12px;}'
        . 'p{font-size:15px;line-height:1.6;color:#262219;}'
        . '.review{background:#F3EFE7;border:1px solid #D9CCB4;border-radius:10px;padding:16px 18px;margin:16px 0;}'
        . '.stars{color:#B04E29;font-size:19px;letter-spacing:3px;}'
        . 'button{background:#B04E29;color:#fff;border:0;border-radius:6px;padding:14px 26px;'
        . 'font-size:13px;font-weight:700;letter-spacing:1px;text-transform:uppercase;cursor:pointer;}'
        . 'button.danger{background:#1A1814;}'
        . 'a{color:#B04E29;}'
        . '.foot{margin-top:18px;font-size:12px;color:#5C564B;}'
        . '</style></head><body><div class="wrap"><div class="card">'
        . '<div class="brand">NDASI<small>CONSTRUCTION MATERIALS · YAOUNDÉ, CAMEROON</small></div>'
        . $innerHtml
        . '<p class="foot"><a href="' . ndasi_mf_site_base() . '/">ndasi.com</a> · info@ndasi.com</p>'
        . '</div></div></body></html>';
    exit;
}

/** POST form with a single confirm button (the action runs only on POST — SPEC §5). */
function ndasi_mf_confirm_form(string $token, string $buttonLabel, bool $danger = false): string
{
    return '<form method="post" style="margin-top:20px;">'
        . '<input type="hidden" name="t" value="' . ndasi_mf_esc($token) . '">'
        . '<button type="submit"' . ($danger ? ' class="danger"' : '') . '>' . ndasi_mf_esc($buttonLabel) . '</button>'
        . '</form>';
}

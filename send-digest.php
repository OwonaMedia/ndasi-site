<?php
declare(strict_types=1);
/**
 * Daily digest sender. CLI: php send-digest.php [en|fr|all]
 * Also callable from dashboard with auth.
 */
require_once __DIR__ . '/ndasi_db.php';

$isCli = (PHP_SAPI === 'cli');
if (!$isCli) {
    require_once __DIR__ . '/ndasi_auth_gate.php';
}

$langArg = $isCli ? ($argv[1] ?? 'all') : ($_GET['lang'] ?? 'all');
$langs = $langArg === 'all' ? ['en', 'fr'] : [($langArg === 'fr' ? 'fr' : 'en')];

function ndasi_bool_post_flag($v): bool
{
    if (is_bool($v)) {
        return $v;
    }
    $s = strtolower(trim((string)$v));
    return in_array($s, ['1', 'true', 'on', 'yes'], true);
}

function ndasi_build_digest(PDO $pdo, string $lang): ?array
{
    $stmt = $pdo->prepare(
        "SELECT title, excerpt, slug FROM blog_posts
         WHERE status='published' AND language=? AND published_at >= NOW() - INTERVAL '26 hours'
         ORDER BY published_at DESC LIMIT 8"
    );
    $stmt->execute([$lang]);
    $posts = $stmt->fetchAll();
    if (!$posts) {
        return null;
    }
    $base = 'https://ndasi.com';
    if ($lang === 'fr') {
        $subject = 'NDASI — notes chantier du jour';
        $intro = '<p>Bonjour,</p><p>Sélection rédactionnelle NDASI pour le bâtiment au Cameroun.</p>';
        $cta = 'Lire';
        $blog = $base . '/blog-fr.php';
    } else {
        $subject = 'NDASI — today\'s site notes';
        $intro = '<p>Hello,</p><p>NDASI editorial selection for Cameroon construction professionals.</p>';
        $cta = 'Read';
        $blog = $base . '/blog.php';
    }
    $items = '';
    foreach ($posts as $p) {
        $slug = (string)$p['slug'];
        if (preg_match('/-([a-f0-9]{8})(?:-fr)?$/', $slug, $m)) {
            $link = $base . '/s/' . $m[1] . ($lang === 'fr' ? '/fr' : '');
        } else {
            $link = $base . '/b/' . rawurlencode($slug) . '/' . $lang;
        }
        $items .= '<tr><td style="padding:14px 0;border-bottom:1px solid #e5e5ea;">'
            . '<h2 style="font-size:18px;margin:0 0 8px;">' . htmlspecialchars((string)$p['title'], ENT_QUOTES, 'UTF-8') . '</h2>'
            . '<p style="color:#555;margin:0 0 8px;">' . htmlspecialchars((string)$p['excerpt'], ENT_QUOTES, 'UTF-8') . '</p>'
            . '<a href="' . htmlspecialchars($link, ENT_QUOTES, 'UTF-8') . '">' . $cta . '</a></td></tr>';
    }
    $html = '<!DOCTYPE html><html><body style="background:#f5f5f7;margin:0;">'
        . '<table width="100%"><tr><td align="center"><table width="600" style="background:#fff;padding:28px;font-family:sans-serif;color:#1d1d1f;">'
        . '<tr><td><strong>NDASI</strong></td></tr><tr><td>' . $intro
        . '<table width="100%">' . $items . '</table>'
        . '<p style="margin-top:20px;"><a href="' . $blog . '">Blog</a> · '
        . '<a href="' . $base . '/unsubscribe.php">Unsubscribe</a></p>'
        . '<p style="color:#86868b;font-size:12px;">info@ndasi.com · Yaoundé</p>'
        . '</td></tr></table></td></tr></table></body></html>';
    return ['subject' => $subject, 'html' => $html];
}

function ndasi_mail_html(string $to, string $subject, string $html): bool
{
    $from = 'info@ndasi.com';
    $headers = [
        'MIME-Version: 1.0',
        'Content-type: text/html; charset=UTF-8',
        'From: NDASI <' . $from . '>',
        'Reply-To: ' . $from,
    ];
    return @mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $html, implode("\r\n", $headers));
}

try {
    $pdo = ndasi_pdo();
} catch (Throwable $e) {
    if ($isCli) {
        fwrite(STDERR, "DB unavailable\n");
        exit(1);
    }
    http_response_code(500);
    echo 'DB unavailable';
    exit;
}

$sent = 0;
foreach ($langs as $lang) {
    $digest = ndasi_build_digest($pdo, $lang);
    if (!$digest) {
        continue;
    }
    $subs = $pdo->prepare(
        "SELECT email FROM newsletter_subscribers WHERE status='active' AND newsletter=TRUE AND language=?"
    );
    $subs->execute([$lang]);
    $emails = $subs->fetchAll(PDO::FETCH_COLUMN);
    $ok = 0;
    foreach ($emails as $email) {
        if (ndasi_mail_html((string)$email, $digest['subject'], $digest['html'])) {
            $ok++;
        }
    }
    $pdo->prepare(
        "INSERT INTO newsletter_campaigns (subject, content, language, sent_at, recipient_count, status)
         VALUES (?,?,?,NOW(),?,'sent')"
    )->execute([$digest['subject'], $digest['html'], $lang, $ok]);
    $sent += $ok;
}

if ($isCli) {
    echo "sent={$sent}\n";
    exit(0);
}
header('Content-Type: application/json');
echo json_encode(['success' => true, 'sent' => $sent]);

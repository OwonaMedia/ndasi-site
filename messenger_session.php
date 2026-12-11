<?php
declare(strict_types=1);

/** PHP 7.4 polyfills (OVH host) */
if (!function_exists('str_starts_with')) {
    function str_starts_with(string $haystack, string $needle): bool
    {
        return $needle === '' || strpos($haystack, $needle) === 0;
    }
}
if (!function_exists('str_ends_with')) {
    function str_ends_with(string $haystack, string $needle): bool
    {
        if ($needle === '') {
            return true;
        }
        $len = strlen($needle);
        return substr($haystack, -$len) === $needle;
    }
}
if (!function_exists('str_contains')) {
    function str_contains(string $haystack, string $needle): bool
    {
        return $needle === '' || strpos($haystack, $needle) !== false;
    }
}

function messenger_cfg(): array
{
    static $cfg = null;
    if ($cfg !== null) {
        return $cfg;
    }
    $path = __DIR__ . '/ndasi_messenger_config.php';
    if (!is_file($path)) {
        throw new RuntimeException('ndasi_messenger_config.php missing');
    }
    $cfg = require $path;
    return $cfg;
}

function messenger_session_dir(): string
{
    $cfg = messenger_cfg();
    $dir = (string)($cfg['session_dir'] ?? (__DIR__ . '/messenger_sessions'));
    if (!is_dir($dir)) {
        @mkdir($dir, 0700, true);
    }
    return $dir;
}

function messenger_session_path(string $psid): string
{
    $safe = preg_replace('/[^0-9]/', '', $psid) ?: 'unknown';
    return messenger_session_dir() . '/' . $safe . '.json';
}

function messenger_load_session(string $psid): array
{
    $path = messenger_session_path($psid);
    if (!is_file($path)) {
        return [
            'psid' => $psid,
            'lang' => null,
            'turns' => [],
            'created_at' => gmdate('c'),
            'updated_at' => gmdate('c'),
            'awaiting_lang' => false,
            'emailed' => false,
        ];
    }
    $raw = file_get_contents($path);
    $data = json_decode((string)$raw, true);
    if (!is_array($data)) {
        return [
            'psid' => $psid,
            'lang' => null,
            'turns' => [],
            'created_at' => gmdate('c'),
            'updated_at' => gmdate('c'),
            'awaiting_lang' => false,
            'emailed' => false,
        ];
    }
    $data['psid'] = $psid;
    $data['turns'] = is_array($data['turns'] ?? null) ? $data['turns'] : [];
    return $data;
}

function messenger_save_session(array $session): void
{
    $psid = (string)($session['psid'] ?? '');
    if ($psid === '') {
        return;
    }
    $session['updated_at'] = gmdate('c');
    // Cap transcript length
    if (count($session['turns'] ?? []) > 80) {
        $session['turns'] = array_slice($session['turns'], -80);
    }
    file_put_contents(
        messenger_session_path($psid),
        json_encode($session, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        LOCK_EX
    );
    @chmod(messenger_session_path($psid), 0600);
}

function messenger_delete_session(string $psid): void
{
    $path = messenger_session_path($psid);
    if (is_file($path)) {
        @unlink($path);
    }
}

function messenger_parse_lang_ref(?string $ref): ?string
{
    if ($ref === null || $ref === '') {
        return null;
    }
    $ref = strtolower(trim($ref));
    if ($ref === 'lang_en' || $ref === 'en' || str_ends_with($ref, '_en')) {
        return 'en';
    }
    if ($ref === 'lang_fr' || $ref === 'fr' || str_ends_with($ref, '_fr')) {
        return 'fr';
    }
    return null;
}

function messenger_apply_ref(array &$session, ?string $ref): void
{
    $lang = messenger_parse_lang_ref($ref);
    if ($lang !== null) {
        $session['lang'] = $lang;
        $session['awaiting_lang'] = false;
    }
}

function messenger_add_turn(array &$session, string $role, string $text): void
{
    $session['turns'][] = [
        'role' => $role,
        'text' => $text,
        'at' => gmdate('c'),
    ];
}

function messenger_is_idle(array $session): bool
{
    $cfg = messenger_cfg();
    $mins = (int)($cfg['idle_minutes'] ?? 30);
    $updated = strtotime((string)($session['updated_at'] ?? '')) ?: 0;
    if ($updated <= 0) {
        return false;
    }
    return (time() - $updated) >= ($mins * 60);
}

function messenger_is_end_text(string $text, string $lang): bool
{
    $t = mb_strtolower(trim($text));
    $en = ['bye', 'goodbye', 'end', 'done', 'stop', 'quit', 'thanks bye'];
    $fr = ['au revoir', 'bye', 'merci', 'terminé', 'termine', 'fin', 'stop', 'adieu'];
    $list = $lang === 'fr' ? $fr : $en;
    foreach ($list as $k) {
        if ($t === $k || str_starts_with($t, $k . ' ') || str_ends_with($t, ' ' . $k)) {
            return true;
        }
    }
    return in_array($t, ['send_to_team', 'envoyer_equipe', 'end_chat'], true);
}

function messenger_mail_headers(string $from): string
{
    return implode("\r\n", [
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'From: NDASI Messenger <' . $from . '>',
        'X-Mailer: NDASI-MessengerBot/1.0',
    ]);
}

/** Immediate alert when a visitor message arrives (inbox ping). */
function messenger_notify_incoming_mail(array $session, string $userText): bool
{
    $cfg = messenger_cfg();
    if (isset($cfg['notify_on_message']) && !$cfg['notify_on_message']) {
        return false;
    }
    $to = (string)($cfg['mail_to'] ?? 'info@ndasi.com');
    $from = (string)($cfg['mail_from'] ?? 'info@ndasi.com');
    $lang = strtoupper((string)($session['lang'] ?? '?'));
    $psid = (string)($session['psid'] ?? '');
    $preview = mb_substr(trim($userText), 0, 80);
    $subject = '[NDASI Messenger][' . $lang . '] Neue Nachricht';
    if ($preview !== '') {
        $subject .= ': ' . $preview;
    }

    $body = implode("\n", [
        'Neue Messenger-Nachricht bei Ndasi',
        '',
        'Sprache: ' . $lang,
        'PSID: ' . $psid,
        'Zeit (UTC): ' . gmdate('c'),
        '',
        'Nachricht:',
        $userText,
        '',
        'Inbox: https://www.facebook.com/messages/',
        'Page: https://www.facebook.com/' . (string)($cfg['page_id'] ?? '272264419298083'),
        '',
        'Der Bot antwortet automatisch. Am Gesprächsende kommt das volle Transcript.',
    ]);

    return @mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, messenger_mail_headers($from));
}

function messenger_send_transcript_mail(array $session): bool
{
    $cfg = messenger_cfg();
    $to = (string)($cfg['mail_to'] ?? 'info@ndasi.com');
    $from = (string)($cfg['mail_from'] ?? 'info@ndasi.com');
    $lang = strtoupper((string)($session['lang'] ?? 'EN'));
    $psid = (string)($session['psid'] ?? '');
    $subject = '[NDASI Messenger][' . $lang . '] Conversation ' . $psid;

    $lines = [];
    $lines[] = 'NDASI Messenger conversation transcript';
    $lines[] = 'Language: ' . $lang;
    $lines[] = 'PSID: ' . $psid;
    $lines[] = 'Started: ' . (string)($session['created_at'] ?? '');
    $lines[] = 'Ended: ' . gmdate('c');
    $lines[] = '';
    foreach ($session['turns'] ?? [] as $turn) {
        $role = strtoupper((string)($turn['role'] ?? '?'));
        $at = (string)($turn['at'] ?? '');
        $text = (string)($turn['text'] ?? '');
        $lines[] = "[{$at}] {$role}: {$text}";
    }
    $body = implode("\n", $lines);

    return @mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, messenger_mail_headers($from));
}

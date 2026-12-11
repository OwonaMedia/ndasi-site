<?php
declare(strict_types=1);

require_once __DIR__ . '/messenger_session.php';
require_once __DIR__ . '/messenger_bot.php';

/**
 * Meta Messenger webhook for NDASI Page.
 * GET  = verification
 * POST = events (messages, referrals, postbacks)
 */

try {
    $cfg = messenger_cfg();
} catch (Throwable $e) {
    http_response_code(500);
    header('Content-Type: text/plain; charset=utf-8');
    echo 'config_missing';
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $mode = (string)($_GET['hub_mode'] ?? $_GET['hub.mode'] ?? '');
    $token = (string)($_GET['hub_verify_token'] ?? $_GET['hub.verify_token'] ?? '');
    $challenge = (string)($_GET['hub_challenge'] ?? $_GET['hub.challenge'] ?? '');
    if ($mode === 'subscribe' && hash_equals((string)$cfg['verify_token'], $token)) {
        header('Content-Type: text/plain; charset=utf-8');
        echo $challenge;
        exit;
    }
    http_response_code(403);
    echo 'Forbidden';
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo 'Method Not Allowed';
    exit;
}

$raw = (string)file_get_contents('php://input');
if (!messenger_verify_signature($raw, (string)$cfg['app_secret'])) {
    http_response_code(403);
    echo 'Invalid signature';
    exit;
}

$payload = json_decode($raw, true);
if (!is_array($payload) || ($payload['object'] ?? '') !== 'page') {
    http_response_code(200);
    echo 'EVENT_RECEIVED';
    exit;
}

foreach ($payload['entry'] ?? [] as $entry) {
    foreach ($entry['messaging'] ?? [] as $event) {
        try {
            messenger_handle_event($event, $cfg);
        } catch (Throwable $e) {
            error_log('NDASI messenger error: ' . $e->getMessage());
        }
    }
}

http_response_code(200);
header('Content-Type: text/plain; charset=utf-8');
echo 'EVENT_RECEIVED';

function messenger_verify_signature(string $raw, string $appSecret): bool
{
    if ($appSecret === '') {
        return false;
    }
    $header = (string)($_SERVER['HTTP_X_HUB_SIGNATURE_256'] ?? '');
    if ($header === '' || !str_starts_with($header, 'sha256=')) {
        // Allow missing signature only if explicitly disabled (never in prod config)
        return false;
    }
    $expected = 'sha256=' . hash_hmac('sha256', $raw, $appSecret);
    return hash_equals($expected, $header);
}

function messenger_graph_send(array $cfg, array $body): void
{
    $version = (string)($cfg['graph_version'] ?? 'v21.0');
    $token = (string)$cfg['page_access_token'];
    $url = 'https://graph.facebook.com/' . $version . '/me/messages?access_token=' . rawurlencode($token);
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_POSTFIELDS => json_encode($body, JSON_UNESCAPED_UNICODE),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 15,
    ]);
    curl_exec($ch);
    curl_close($ch);
}

function messenger_reply_text(array $cfg, string $psid, string $text, ?array $quickReplies = null): void
{
    $message = ['text' => mb_substr($text, 0, 1900)];
    if ($quickReplies) {
        $message['quick_replies'] = $quickReplies;
    }
    messenger_graph_send($cfg, [
        'recipient' => ['id' => $psid],
        'messaging_type' => 'RESPONSE',
        'message' => $message,
    ]);
}

/**
 * Send Messenger generic template cards (image + open product page).
 *
 * @param list<array<string,mixed>> $resources
 */
function messenger_reply_resource_cards(array $cfg, string $psid, array $resources, string $lang): void
{
    if ($resources === []) {
        return;
    }
    $btn = $lang === 'fr' ? 'Ouvrir la page' : 'Open page';
    $elements = [];
    foreach ($resources as $r) {
        $url = (string)($r['url'] ?? '');
        $image = (string)($r['image'] ?? '');
        if ($url === '') {
            continue;
        }
        $el = [
            'title' => mb_substr((string)($r['title'] ?? 'Ndasi'), 0, 80),
            'subtitle' => mb_substr((string)($r['subtitle'] ?? ''), 0, 80),
            'default_action' => [
                'type' => 'web_url',
                'url' => $url,
                'webview_height_ratio' => 'tall',
            ],
            'buttons' => [
                [
                    'type' => 'web_url',
                    'url' => $url,
                    'title' => $btn,
                ],
            ],
        ];
        if ($image !== '') {
            $el['image_url'] = $image;
        }
        $elements[] = $el;
        if (count($elements) >= 2) {
            break;
        }
    }
    if ($elements === []) {
        return;
    }
    messenger_graph_send($cfg, [
        'recipient' => ['id' => $psid],
        'messaging_type' => 'RESPONSE',
        'message' => [
            'attachment' => [
                'type' => 'template',
                'payload' => [
                    'template_type' => 'generic',
                    'elements' => $elements,
                ],
            ],
        ],
    ]);
}

function messenger_reply_with_resources(
    array $cfg,
    string $psid,
    string $text,
    string $lang,
    string $userQuestion,
    ?array $quickReplies = null
): void {
    messenger_reply_text($cfg, $psid, $text, $quickReplies);
    $cards = messenger_match_resources($userQuestion, $lang);
    if ($cards !== []) {
        messenger_reply_resource_cards($cfg, $psid, $cards, $lang);
    }
}

function messenger_extract_ref(array $event): ?string
{
    if (!empty($event['referral']['ref'])) {
        return (string)$event['referral']['ref'];
    }
    if (!empty($event['postback']['referral']['ref'])) {
        return (string)$event['postback']['referral']['ref'];
    }
    if (!empty($event['message']['referral']['ref'])) {
        return (string)$event['message']['referral']['ref'];
    }
    if (!empty($event['optin']['ref'])) {
        return (string)$event['optin']['ref'];
    }
    return null;
}

function messenger_finish_and_mail(array &$session, array $cfg, string $psid): void
{
    if (!empty($session['emailed'])) {
        messenger_delete_session($psid);
        return;
    }
    $lang = (string)($session['lang'] ?? 'en');
    $ok = messenger_send_transcript_mail($session);
    $session['emailed'] = true;
    if ($lang === 'fr') {
        $msg = $ok
            ? "Merci. La conversation a été envoyée à info@ndasi.com. L'équipe Ndasi vous répondra si besoin."
            : "Conversation clôturée. Si l'e-mail n'est pas parti, écrivez à info@ndasi.com, téléphone +237 6 51 32 25 91 ou WhatsApp +237 6 51 32 25 91.";
    } else {
        $msg = $ok
            ? "Thanks. This chat was emailed to info@ndasi.com. The Ndasi team will follow up if needed."
            : "Chat closed. If email failed, write info@ndasi.com, phone +237 6 51 32 25 91 or WhatsApp +237 6 51 32 25 91.";
    }
    messenger_reply_text($cfg, $psid, $msg);
    messenger_delete_session($psid);
}

/** Normal answer path (LLM/FAQ + cards + end quick replies). */
function messenger_answer_text(array &$session, array $cfg, string $psid, string $lang, string $question): void
{
    $reply = messenger_compose_reply($question, $lang, $session);
    $cards = messenger_match_resources($question, $lang);
    $cardNote = '';
    if ($cards !== []) {
        $urls = [];
        foreach ($cards as $c) {
            if (!empty($c['url'])) {
                $urls[] = (string)$c['url'];
            }
        }
        if ($urls) {
            $cardNote = ' | cards: ' . implode(' ', $urls);
        }
    }
    messenger_add_turn($session, 'bot', $reply . $cardNote);
    messenger_save_session($session);
    messenger_reply_with_resources($cfg, $psid, $reply, $lang, $question, messenger_end_quick_replies($lang));
}

/** Greeting + the two topic buttons (first unclear message). */
function messenger_send_topic_prompt(array &$session, array $cfg, string $psid, string $lang, bool $withWelcome): void
{
    $text = $withWelcome
        ? messenger_welcome($lang) . "\n\n" . messenger_topic_question($lang)
        : messenger_topic_prompt_text($lang);
    $session['topic_prompted'] = true;
    messenger_add_turn($session, 'bot', $text);
    messenger_save_session($session);
    messenger_reply_text($cfg, $psid, $text, messenger_topic_quick_replies($lang));
}

function messenger_handle_event(array $event, array $cfg): void
{
    $psid = (string)($event['sender']['id'] ?? '');
    if ($psid === '' || $psid === (string)$cfg['page_id']) {
        return;
    }
    // Ignore echoes / deliveries / reads
    if (isset($event['delivery']) || isset($event['read'])) {
        return;
    }
    if (!empty($event['message']['is_echo'])) {
        return;
    }

    $session = messenger_load_session($psid);

    // Idle close of previous conversation
    if (!empty($session['turns']) && messenger_is_idle($session) && empty($session['emailed'])) {
        messenger_finish_and_mail($session, $cfg, $psid);
        $session = messenger_load_session($psid);
    }

    $ref = messenger_extract_ref($event);
    if ($ref !== null) {
        messenger_apply_ref($session, $ref);
        messenger_save_session($session);
    }

    // Postback / quick reply payloads
    $payload = (string)($event['postback']['payload'] ?? $event['message']['quick_reply']['payload'] ?? '');
    $text = trim((string)($event['message']['text'] ?? ''));
    if ($payload === '' && isset($event['postback']['title'])) {
        $text = trim((string)$event['postback']['title']);
    }

    if ($payload === 'LANG_EN' || $payload === 'LANG_FR') {
        $session['lang'] = $payload === 'LANG_FR' ? 'fr' : 'en';
        $session['awaiting_lang'] = false;
        $pending = trim((string)($session['pending_text'] ?? ''));
        unset($session['pending_text']);
        messenger_save_session($session);
        if ($pending !== '') {
            messenger_add_turn($session, 'user', $pending);
            if (!messenger_is_unclear_first($pending)) {
                // clear first message (keywords): answer directly, no topic question
                messenger_notify_incoming_mail($session, $pending);
                messenger_answer_text($session, $cfg, $psid, (string)$session['lang'], $pending);
                return;
            }
        }
        if (empty($session['topic'])) {
            messenger_send_topic_prompt($session, $cfg, $psid, (string)$session['lang'], true);
            return;
        }
        $welcome = messenger_welcome($session['lang']);
        messenger_add_turn($session, 'bot', $welcome);
        messenger_save_session($session);
        messenger_reply_text($cfg, $psid, $welcome, messenger_end_quick_replies($session['lang']));
        return;
    }

    if ($payload === 'SEND_TO_TEAM' || $payload === 'END_CHAT') {
        messenger_add_turn($session, 'user', $payload);
        messenger_save_session($session);
        messenger_finish_and_mail($session, $cfg, $psid);
        return;
    }

    if ($payload === 'CONTINUE') {
        $lang = (string)($session['lang'] ?? 'en');
        $msg = $lang === 'fr' ? 'D’accord — continuez votre question.' : 'Okay — continue with your question.';
        messenger_add_turn($session, 'bot', $msg);
        messenger_save_session($session);
        messenger_reply_text($cfg, $psid, $msg, messenger_end_quick_replies($lang));
        return;
    }

    if (($payload === 'TOPIC_MATERIALS' || $payload === 'TOPIC_SECURITY') && !empty($session['lang'])) {
        $lang = (string)$session['lang'];
        $topic = $payload === 'TOPIC_SECURITY' ? 'security' : 'materials';
        $session['topic'] = $topic;
        messenger_add_turn($session, 'user', $text !== '' ? $text : $payload);
        messenger_notify_incoming_mail($session, $text !== '' ? $text : $payload);
        $tr = messenger_topic_reply($topic, $lang);
        messenger_add_turn($session, 'bot', $tr['text']);
        messenger_save_session($session);
        messenger_reply_with_resources($cfg, $psid, $tr['text'], $lang, $tr['seed'], messenger_end_quick_replies($lang));
        return;
    }

    // Referral-only event (open from m.me) — greet in locked language
    if ($text === '' && $ref !== null && empty($event['message']) && empty($event['postback']['payload'])) {
        if (!empty($session['lang']) && empty($session['topic']) && empty($session['turns'])) {
            messenger_send_topic_prompt($session, $cfg, $psid, (string)$session['lang'], true);
        } elseif (!empty($session['lang'])) {
            $welcome = messenger_welcome((string)$session['lang']);
            messenger_add_turn($session, 'bot', $welcome);
            messenger_save_session($session);
            messenger_reply_text($cfg, $psid, $welcome, messenger_end_quick_replies((string)$session['lang']));
        }
        return;
    }

    if ($text === '' && $payload === '') {
        messenger_save_session($session);
        return;
    }

    if (empty($session['lang'])) {
        $session['awaiting_lang'] = true;
        if ($text !== '' && $payload === '' && empty($session['pending_text'])) {
            $session['pending_text'] = mb_substr($text, 0, 500);
        }
        messenger_save_session($session);
        $prompt = messenger_lang_prompt();
        messenger_reply_text($cfg, $psid, $prompt['text'], $prompt['quick_replies']);
        return;
    }

    $lang = (string)$session['lang'];
    $hadUserTurn = false;
    foreach ($session['turns'] as $t) {
        if (($t['role'] ?? '') === 'user') {
            $hadUserTurn = true;
            break;
        }
    }
    if ($text !== '') {
        messenger_add_turn($session, 'user', $text);
        messenger_notify_incoming_mail($session, $text);
    }

    if ($text !== '' && messenger_is_end_text($text, $lang)) {
        messenger_save_session($session);
        messenger_finish_and_mail($session, $cfg, $psid);
        return;
    }

    // First message of the conversation without a clear topic -> greeting + two topic buttons
    if ($text !== '' && !$hadUserTurn && empty($session['topic']) && empty($session['topic_prompted']) && messenger_is_unclear_first($text)) {
        messenger_send_topic_prompt($session, $cfg, $psid, $lang, false);
        return;
    }

    $question = $text !== '' ? $text : 'hello';
    messenger_answer_text($session, $cfg, $psid, $lang, $question);
}

<?php
declare(strict_types=1);

require_once __DIR__ . '/messenger_session.php';

function messenger_knowledge(): array
{
    static $kb = null;
    if ($kb !== null) {
        return $kb;
    }
    $path = __DIR__ . '/messenger_knowledge.json';
    $kb = is_file($path) ? json_decode((string)file_get_contents($path), true) : [];
    if (!is_array($kb)) {
        $kb = [];
    }
    return $kb;
}

function messenger_match_chunks(string $text, string $lang): array
{
    $kb = messenger_knowledge();
    $hay = mb_strtolower($text);
    $hits = [];

    $company = $kb['company'][$lang] ?? $kb['company']['en'] ?? [];
    if ($company) {
        $hits[] = 'COMPANY: ' . json_encode($company, JSON_UNESCAPED_UNICODE);
    }
    $persona = (string)($kb['persona'][$lang] ?? $kb['persona']['en'] ?? '');
    if ($persona !== '') {
        $hits[] = 'PERSONA: ' . $persona;
    }

    $rows = array_merge(
        $kb['faq'] ?? [],
        $kb['products'] ?? [],
        $kb['topics'] ?? [],
        $kb['cameroon'] ?? []
    );
    foreach ($rows as $row) {
        $keys = $row['keys'] ?? [];
        $score = 0;
        foreach ($keys as $k) {
            if ($k !== '' && mb_strpos($hay, mb_strtolower((string)$k)) !== false) {
                $score++;
            }
        }
        if ($score > 0) {
            $snippet = (string)($row[$lang] ?? $row['en'] ?? '');
            $url = (string)($row['url_' . $lang] ?? $row['url_en'] ?? '');
            if ($url !== '' && $snippet !== '' && mb_strpos($snippet, 'http') === false) {
                $snippet .= ' ' . $url;
            }
            if ($snippet !== '') {
                $hits[] = ['score' => $score, 'text' => $snippet];
            }
        }
    }

    $pages = $kb['pages'][$lang] ?? $kb['pages']['en'] ?? [];
    if ($pages) {
        $hits[] = 'PAGES: ' . json_encode($pages, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    }
    usort($hits, static function ($a, $b) {
        if (!is_array($a) || !is_array($b)) {
            return 0;
        }
        return ($b['score'] ?? 0) <=> ($a['score'] ?? 0);
    });
    $out = [];
    foreach ($hits as $h) {
        if (is_string($h)) {
            $out[] = $h;
        } elseif (is_array($h)) {
            $out[] = (string)$h['text'];
        }
        if (count($out) >= 8) {
            break;
        }
    }
    return $out;
}

function messenger_faq_reply(string $text, string $lang): string
{
    $chunks = messenger_match_chunks($text, $lang);
    $usable = array_values(array_filter(
        $chunks,
        static function ($c) {
            return is_string($c)
                && strpos($c, 'COMPANY:') !== 0
                && strpos($c, 'PERSONA:') !== 0
                && strpos($c, 'PAGES:') !== 0;
        }
    ));
    if ($usable) {
        return $usable[0];
    }
    $kb = messenger_knowledge();
    $c = $kb['company'][$lang] ?? [];
    if ($lang === 'fr') {
        return 'Sur le chantier comme ici: je vous oriente sur blocs, pavés, BTS/SEB, climat camerounais, livraison et devis. '
            . 'Décrivez votre projet, ou contactez ' . ($c['email'] ?? 'info@ndasi.com')
            . ' / Tél. ' . ($c['phone'] ?? '+237 6 51 32 25 91') . ' / WhatsApp ' . ($c['whatsapp'] ?? '+237 6 51 32 25 91') . '.';
    }
    return 'On site and here: I guide you on blocks, pavers, SEB, Cameroon building practice, delivery and quotes. '
        . 'Describe your project, or contact ' . ($c['email'] ?? 'info@ndasi.com')
        . ' / phone ' . ($c['phone'] ?? '+237 6 51 32 25 91') . ' / WhatsApp ' . ($c['whatsapp'] ?? '+237 6 51 32 25 91') . '.';
}

function messenger_deepseek_reply(string $text, string $lang, array $session): ?string
{
    $cfg = messenger_cfg();
    $key = trim((string)($cfg['deepseek_api_key'] ?? ''));
    if ($key === '') {
        return null;
    }
    $kb = messenger_knowledge();
    $chunks = messenger_match_chunks($text, $lang);
    $context = implode("\n---\n", $chunks);
    if ($context === '') {
        $context = json_encode($kb['company'][$lang] ?? [], JSON_UNESCAPED_UNICODE);
    }
    $persona = (string)($kb['persona'][$lang] ?? $kb['persona']['en'] ?? '');
    $langName = $lang === 'fr' ? 'French' : 'English';
    $system = ($persona !== '' ? $persona . ' ' : '')
        . "You represent Ndasi (Yaoundé plant). Stay in character as an experienced construction worker and civil engineer. "
        . "You may use CONTEXT about Ndasi products, Cameroon culture/people, climate and the local building industry. "
        . "Answer ONLY from CONTEXT plus ordinary site common sense; do NOT invent prices, MPa numbers, certificates, statistics or delivery dates. "
        . "When a product or page fits, include the exact https://ndasi.com/... link from CONTEXT (products, CSEB, production, contact). "
        . "A photo/card of the product may be sent separately after your text — you can say you are sharing the catalog photo. "
        . "Reply in {$langName}, max 120 words, warm and practical (chantier tone), not corporate fluff. "
        . "If unsure, say so and point to info@ndasi.com, phone +237 6 51 32 25 91 or WhatsApp +237 6 51 32 25 91.";
    $topicHint = '';
    $sessTopic = (string)($session['topic'] ?? '');
    if ($sessTopic === 'security') {
        $topicHint = "VISITOR TOPIC: site security (CMREC camera rental, rental only).\n\n";
    } elseif ($sessTopic === 'materials') {
        $topicHint = "VISITOR TOPIC: building materials (Ndasi blocks, pavers, SEB).\n\n";
    }
    $user = $topicHint . "CONTEXT:\n{$context}\n\nUSER QUESTION:\n{$text}";

    $payload = [
        'model' => (string)($cfg['deepseek_model'] ?? 'deepseek-chat'),
        'messages' => [
            ['role' => 'system', 'content' => $system],
            ['role' => 'user', 'content' => $user],
        ],
        'temperature' => 0.45,
        'max_tokens' => 420,
    ];
    $base = rtrim((string)($cfg['deepseek_base_url'] ?? 'https://api.deepseek.com'), '/');
    $ch = curl_init($base . '/v1/chat/completions');
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => [
            'Authorization: Bearer ' . $key,
            'Content-Type: application/json',
        ],
        CURLOPT_POSTFIELDS => json_encode($payload),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 8,
    ]);
    $raw = curl_exec($ch);
    $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    if ($raw === false || $code >= 400) {
        return null;
    }
    $data = json_decode($raw, true);
    $content = trim((string)($data['choices'][0]['message']['content'] ?? ''));
    return $content !== '' ? $content : null;
}

function messenger_welcome(string $lang): string
{
    if ($lang === 'fr') {
        return "Bonjour — Ndasi, Yaoundé. Je suis votre guide chantier: "
            . "ingénieur / chef de travaux, très à l'aise avec nos blocs, pavés et BTS/SEB, "
            . "et avec le contexte camerounais (climat, sols, pratiques de construction).\n"
            . "Parlez-moi de votre projet. Pour terminer et envoyer le chat à l'équipe: « au revoir » ou Envoyer.";
    }
    return "Hello — Ndasi, Yaoundé. I'm your site guide: "
        . "civil engineer / seasoned foreman who knows our blocks, pavers and SEB, "
        . "plus Cameroon building realities (climate, soils, site practice).\n"
        . "Tell me about your project. To finish and email the chat to the team: « bye » or Send to team.";
}

function messenger_lang_prompt(): array
{
    return [
        'text' => "Please choose your language / Choisissez votre langue:",
        'quick_replies' => [
            ['content_type' => 'text', 'title' => 'English', 'payload' => 'LANG_EN'],
            ['content_type' => 'text', 'title' => 'Français', 'payload' => 'LANG_FR'],
        ],
    ];
}

/**
 * Topic choice quick replies (first unclear message). Titles max 20 chars (Messenger limit).
 */
function messenger_topic_quick_replies(string $lang): array
{
    if ($lang === 'fr') {
        return [
            ['content_type' => 'text', 'title' => 'Matériaux', 'payload' => 'TOPIC_MATERIALS'],
            ['content_type' => 'text', 'title' => 'Sécurité chantier', 'payload' => 'TOPIC_SECURITY'],
        ];
    }
    return [
        ['content_type' => 'text', 'title' => 'Building materials', 'payload' => 'TOPIC_MATERIALS'],
        ['content_type' => 'text', 'title' => 'Site security', 'payload' => 'TOPIC_SECURITY'],
    ];
}

function messenger_topic_question(string $lang): string
{
    if ($lang === 'fr') {
        return "Que souhaitez-vous savoir ?\n• Matériaux de construction (blocs, pavés, BTS/SEB)\n• Sécurité chantier (location de caméras solaires)\nChoisissez ci-dessous ou écrivez directement votre question.";
    }
    return "What would you like to know about?\n• Building materials (blocks, pavers, SEB)\n• Site security (solar camera rental)\nTap below or just type your question.";
}

/** Short greeting reply with the two topic buttons (used when the first message is unclear). */
function messenger_topic_prompt_text(string $lang): string
{
    if ($lang === 'fr') {
        return "Bonjour et bienvenue chez Ndasi, Yaoundé !\n" . messenger_topic_question($lang);
    }
    return "Hello and welcome to Ndasi, Yaoundé!\n" . messenger_topic_question($lang);
}

/**
 * True when a FIRST message gives no topic: short and without any knowledge-base keyword
 * (the greeting FAQ row does not count as a topic). Clear messages (camera, ciment, prix ...) return false.
 */
function messenger_is_unclear_first(string $text): bool
{
    $t = trim($text);
    if ($t === '') {
        return false;
    }
    if (mb_strlen($t) > 40 || preg_match('/\d/', $t)) {
        return false;
    }
    $words = preg_split('/\s+/u', $t, -1, PREG_SPLIT_NO_EMPTY);
    if (!is_array($words) || count($words) > 5) {
        return false;
    }
    $kb = messenger_knowledge();
    $hay = mb_strtolower($t);
    $rows = array_merge(
        $kb['faq'] ?? [],
        $kb['products'] ?? [],
        $kb['topics'] ?? [],
        $kb['cameroon'] ?? [],
        $kb['media'] ?? []
    );
    foreach ($rows as $row) {
        $keys = $row['keys'] ?? [];
        if (in_array('bonjour', $keys, true) && in_array('hello', $keys, true)) {
            continue; // greeting row = not a topic
        }
        foreach ($keys as $k) {
            if ($k !== '' && mb_strpos($hay, mb_strtolower((string)$k)) !== false) {
                return false;
            }
        }
    }
    return true;
}

/**
 * Overview for a clicked topic button.
 *
 * @return array{text:string, seed:string}
 */
function messenger_topic_reply(string $topic, string $lang): array
{
    $kb = messenger_knowledge();
    if ($topic === 'security') {
        $text = '';
        foreach ($kb['products'] ?? [] as $row) {
            if (in_array('cmrec', $row['keys'] ?? [], true)) {
                $text = (string)($row[$lang] ?? $row['en'] ?? '');
                break;
            }
        }
        if ($text === '') {
            $u = 'https://cmrec.ndasi.com/?lang=' . ($lang === 'fr' ? 'fr' : 'en');
            $text = $lang === 'fr'
                ? 'CMREC (Sécurité chantier) : location de caméras solaires WiFi et de routeurs 4G (sans SIM). Détails : ' . $u . ' · Tél. +237 6 51 32 25 91 · WhatsApp +237 6 51 32 25 91'
                : 'CMREC (Site security): rental of solar WiFi cameras and 4G routers (no SIM). Details: ' . $u . ' · Phone +237 6 51 32 25 91 · WhatsApp +237 6 51 32 25 91';
        }
        return ['text' => $text, 'seed' => 'cmrec'];
    }
    $c = $kb['company'][$lang] ?? $kb['company']['en'] ?? [];
    $about = (string)($c['about'] ?? '');
    $pages = $kb['pages'][$lang] ?? $kb['pages']['en'] ?? [];
    $prod = (string)($pages['products'] ?? 'https://ndasi.com/products.html');
    if ($lang === 'fr') {
        $text = ($about !== '' ? $about . ' ' : '') . 'Catalogue : ' . $prod
            . ' · Décrivez votre projet (blocs, pavés, BTS/SEB, livraison, devis) et je vous conseille. '
            . 'Contact : ' . ($c['email'] ?? 'info@ndasi.com') . ' / Tél. ' . ($c['phone'] ?? '+237 6 51 32 25 91') . ' / WhatsApp ' . ($c['whatsapp'] ?? '+237 6 51 32 25 91');
        return ['text' => $text, 'seed' => 'catalogue produits bloc pavé'];
    }
    $text = ($about !== '' ? $about . ' ' : '') . 'Catalog: ' . $prod
        . ' · Tell me about your project (blocks, pavers, SEB, delivery, quotes) and I will advise you. '
        . 'Contact: ' . ($c['email'] ?? 'info@ndasi.com') . ' / phone ' . ($c['phone'] ?? '+237 6 51 32 25 91') . ' / WhatsApp ' . ($c['whatsapp'] ?? '+237 6 51 32 25 91');
    return ['text' => $text, 'seed' => 'catalog products block paver'];
}

function messenger_end_quick_replies(string $lang): array
{
    if ($lang === 'fr') {
        return [
            ['content_type' => 'text', 'title' => 'Envoyer à l’équipe', 'payload' => 'SEND_TO_TEAM'],
            ['content_type' => 'text', 'title' => 'Continuer', 'payload' => 'CONTINUE'],
        ];
    }
    return [
        ['content_type' => 'text', 'title' => 'Send to team', 'payload' => 'SEND_TO_TEAM'],
        ['content_type' => 'text', 'title' => 'Continue', 'payload' => 'CONTINUE'],
    ];
}

function messenger_compose_reply(string $text, string $lang, array $session): string
{
    $llm = messenger_deepseek_reply($text, $lang, $session);
    if ($llm !== null) {
        return $llm;
    }
    return messenger_faq_reply($text, $lang);
}

/**
 * Pick up to 2 product/media cards (image + page link) for the user question.
 *
 * @return list<array<string,mixed>>
 */
function messenger_match_resources(string $text, string $lang): array
{
    $kb = messenger_knowledge();
    $hay = mb_strtolower($text);
    $candidates = [];

    foreach (array_merge($kb['products'] ?? [], $kb['media'] ?? []) as $row) {
        if (empty($row['image']) && empty($row['url_en']) && empty($row['url_fr'])) {
            continue;
        }
        // Skip non-card product rows unless they have image
        if (isset($row['card']) && $row['card'] === false && empty($row['image'])) {
            continue;
        }
        $score = 0;
        foreach ($row['keys'] ?? [] as $k) {
            if ($k !== '' && mb_strpos($hay, mb_strtolower((string)$k)) !== false) {
                $score++;
            }
        }
        if ($score <= 0) {
            continue;
        }
        $url = (string)($row['url_' . $lang] ?? $row['url_en'] ?? '');
        $image = (string)($row['image'] ?? '');
        if ($url === '' && $image === '') {
            continue;
        }
        $candidates[] = [
            'score' => $score,
            'title' => (string)($row['title_' . $lang] ?? $row['title_en'] ?? ($lang === 'fr' ? 'Produit Ndasi' : 'Ndasi product')),
            'subtitle' => (string)($row['subtitle_' . $lang] ?? $row['subtitle_en'] ?? ''),
            'url' => $url !== '' ? $url : (string)(($kb['pages'][$lang]['products'] ?? 'https://ndasi.com/products.html')),
            'image' => $image,
        ];
    }

    usort($candidates, static function ($a, $b) {
        return ($b['score'] ?? 0) <=> ($a['score'] ?? 0);
    });

    $out = [];
    $seen = [];
    foreach ($candidates as $c) {
        $key = $c['url'] . '|' . $c['image'];
        if (isset($seen[$key])) {
            continue;
        }
        $seen[$key] = true;
        $out[] = $c;
        if (count($out) >= 2) {
            break;
        }
    }
    return $out;
}

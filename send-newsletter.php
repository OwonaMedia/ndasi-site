<?php
declare(strict_types=1);
/**
 * Newsletter notification script — CLI only.
 * Usage: php send-newsletter.php "Article Title" "Article URL" "Language"
 */

if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    header('Content-Type: text/plain; charset=utf-8');
    header('Cache-Control: no-store');
    echo 'Forbidden';
    exit(1);
}

if ($argc < 4) {
    echo "Usage: php send-newsletter.php \"Article Title\" \"Article URL\" \"Language\"\n";
    exit(1);
}

$articleTitle = $argv[1];
$articleUrl = $argv[2];
$language = $argv[3];

$subscribersFile = __DIR__ . '/newsletter_subscribers.json';

if (!file_exists($subscribersFile)) {
    echo "No subscribers file found\n";
    exit(0);
}

$content = file_get_contents($subscribersFile);
if ($content === false) {
    echo "Error reading subscribers file\n";
    exit(1);
}

$subscribers = json_decode($content, true);
if (!$subscribers) {
    echo "No subscribers found\n";
    exit(0);
}

$targetSubscribers = array_filter($subscribers, function ($sub) use ($language) {
    return ($sub['language'] ?? '') === $language && ($sub['status'] ?? '') === 'active';
});

if (empty($targetSubscribers)) {
    echo "No active subscribers for language: $language\n";
    exit(0);
}

echo "Sending newsletter to " . count($targetSubscribers) . " subscribers in $language\n";

$templates = [
    'en' => [
        'subject' => "New Article: $articleTitle | Ndasi Blog",
        'body' => "Hello,

A new article has been published on the Ndasi Blog:

\"$articleTitle\"

Read it here: $articleUrl

Stay updated with the latest news about Cameroon's construction industry and sustainable building materials.

Best regards,
The Ndasi Team

---
To unsubscribe, please contact us at info@ndasi.com",
    ],
    'fr' => [
        'subject' => "Nouvel Article: $articleTitle | Blog Ndasi",
        'body' => "Bonjour,

Un nouvel article a été publié sur le Blog Ndasi :

\"$articleTitle\"

Lisez-le ici : $articleUrl

Restez informé des dernières nouvelles sur l'industrie de la construction camerounaise et les matériaux de construction durables.

Cordialement,
L'équipe Ndasi

---
Pour vous désabonner, veuillez nous contacter à info@ndasi.com",
    ],
];

$template = $templates[$language] ?? $templates['en'];

$sentCount = 0;
foreach ($targetSubscribers as $subscriber) {
    $to = $subscriber['email'];
    $subject = $template['subject'];
    $body = $template['body'];

    $headers = [
        'From: Ndasi Blog <noreply@ndasi.com>',
        'Reply-To: info@ndasi.com',
        'Content-Type: text/plain; charset=UTF-8',
        'X-Mailer: PHP/' . phpversion(),
    ];

    $headerString = implode("\r\n", $headers);

    if (mail($to, $subject, $body, $headerString)) {
        $sentCount++;
        echo "✓ Sent to: " . preg_replace('/(^.).*(@.*)$/', '$1***$2', (string)$to) . "\n";
    } else {
        echo "✗ Failed to send\n";
    }

    usleep(100000);
}

echo "\nNewsletter sent successfully to $sentCount subscribers!\n";

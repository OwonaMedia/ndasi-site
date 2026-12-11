<?php
declare(strict_types=1);
require_once __DIR__ . '/ndasi_db.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
ndasi_send_cors_headers();

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit;
}

if (!ndasi_request_origin_ok()) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Forbidden origin.']);
    exit;
}

$lang = preg_replace('/[^a-z]/', '', strtolower((string)($_POST['language'] ?? 'en'))) ?: 'en';
if (!in_array($lang, ['en', 'fr'], true)) {
    $lang = 'en';
}

$msg = static function (string $en, string $fr) use ($lang): string {
    return $lang === 'fr' ? $fr : $en;
};

// Honeypot — bots fill this; humans leave empty
if (trim((string)($_POST['website'] ?? '')) !== '') {
    echo json_encode([
        'success' => true,
        'message' => $msg('Message sent successfully.', 'Message envoyé avec succès.'),
    ]);
    exit;
}

$first = trim((string)($_POST['first_name'] ?? ''));
$last = trim((string)($_POST['last_name'] ?? ''));
$email = filter_var(trim((string)($_POST['user_email'] ?? '')), FILTER_SANITIZE_EMAIL);
$inquiry = trim((string)($_POST['inquiry_type'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));

if ($first === '' || $last === '' || $message === '') {
    echo json_encode([
        'success' => false,
        'message' => $msg('Please fill in all required fields.', 'Veuillez remplir tous les champs obligatoires.'),
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        'success' => false,
        'message' => $msg('Please enter a valid email address.', 'Veuillez saisir une adresse e-mail valide.'),
    ]);
    exit;
}

if (mb_strlen($message) > 5000 || mb_strlen($first) > 80 || mb_strlen($last) > 80) {
    echo json_encode([
        'success' => false,
        'message' => $msg('Message is too long.', 'Le message est trop long.'),
    ]);
    exit;
}

$allowedInquiry = ['', 'quote', 'technical', 'delivery', 'partnership'];
if (!in_array($inquiry, $allowedInquiry, true)) {
    $inquiry = '';
}

$inquiryLabels = [
    'quote' => $lang === 'fr' ? 'Demande de devis' : 'Request a Quote',
    'technical' => $lang === 'fr' ? 'Question technique' : 'Technical Question',
    'delivery' => $lang === 'fr' ? 'Livraison' : 'Delivery Inquiry',
    'partnership' => $lang === 'fr' ? 'Partenariat' : 'Business Partnership',
];
$inquiryLabel = $inquiryLabels[$inquiry] ?? ($lang === 'fr' ? 'Non précisé' : 'Not specified');

$to = 'info@ndasi.com';
$from = 'info@ndasi.com';
$name = $first . ' ' . $last;
$subject = '[NDASI Contact] ' . $inquiryLabel . ' — ' . $name;

$body = "New contact form submission from ndasi.com\n\n"
    . "Name: {$name}\n"
    . "Email: {$email}\n"
    . "Inquiry: {$inquiryLabel}\n"
    . "Language: {$lang}\n"
    . "IP: " . (string)($_SERVER['REMOTE_ADDR'] ?? '') . "\n\n"
    . "Message:\n{$message}\n";

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: NDASI Website <' . $from . '>',
    'Reply-To: ' . $name . ' <' . $email . '>',
    'X-Mailer: NDASI-Contact/1.0',
];

$ok = @mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));

if (!$ok) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => $msg(
            'Failed to send message. Please email info@ndasi.com, phone +237 6 51 32 25 91 or WhatsApp +237 6 51 32 25 91.',
            'Échec de l\'envoi. Écrivez à info@ndasi.com, téléphone +237 6 51 32 25 91 ou WhatsApp +237 6 51 32 25 91.'
        ),
    ]);
    exit;
}

echo json_encode([
    'success' => true,
    'message' => $msg(
        'Message sent successfully! We will get back to you soon.',
        'Message envoyé avec succès ! Nous vous répondrons bientôt.'
    ),
]);

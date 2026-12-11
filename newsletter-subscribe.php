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

function ndasi_flag($v): bool
{
    if (is_bool($v)) {
        return $v;
    }
    $s = strtolower(trim((string)$v));
    return in_array($s, ['1', 'true', 'on', 'yes'], true);
}

$email = filter_var($_POST['email'] ?? '', FILTER_SANITIZE_EMAIL);
$language = preg_replace('/[^a-z]/', '', strtolower((string)($_POST['language'] ?? 'en'))) ?: 'en';
if (!in_array($language, ['en', 'fr'], true)) {
    $language = 'en';
}
$msg = static function (string $en, string $fr) use ($language): string {
    return $language === 'fr' ? $fr : $en;
};
$subscribeNewsletter = ndasi_flag($_POST['newsletter'] ?? 'on');
$subscribeNotifications = ndasi_flag($_POST['notifications'] ?? 'on');

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        'success' => false,
        'message' => $msg('Please enter a valid email address.', 'Veuillez saisir une adresse e-mail valide.'),
    ]);
    exit;
}

try {
    $pdo = ndasi_pdo();
    $stmt = $pdo->prepare(
        "INSERT INTO newsletter_subscribers (email, language, newsletter, notifications, status, subscribed_at, updated_at)
         VALUES (?, ?, ?, ?, 'active', NOW(), NOW())
         ON CONFLICT (email) DO UPDATE SET
           language = EXCLUDED.language,
           newsletter = EXCLUDED.newsletter,
           notifications = EXCLUDED.notifications,
           status = 'active',
           updated_at = NOW()
         RETURNING (xmax = 0) AS inserted"
    );
    $stmt->execute([$email, $language, (int)$subscribeNewsletter, (int)$subscribeNotifications]);
    $row = $stmt->fetch();
    $isNew = !empty($row['inserted']);
} catch (Throwable $e) {
    // Fallback JSON file for resilience
    $subscribersFile = __DIR__ . '/newsletter_subscribers.json';
    $subscribers = [];
    if (is_file($subscribersFile)) {
        $decoded = json_decode((string)file_get_contents($subscribersFile), true);
        if (is_array($decoded)) {
            $subscribers = $decoded;
        }
    }
    $isDuplicate = false;
    foreach ($subscribers as &$subscriber) {
        if (($subscriber['email'] ?? '') === $email) {
            $subscriber['language'] = $language;
            $subscriber['newsletter'] = $subscribeNewsletter;
            $subscriber['notifications'] = $subscribeNotifications;
            $subscriber['subscribed_at'] = date('Y-m-d H:i:s');
            $isDuplicate = true;
            break;
        }
    }
    unset($subscriber);
    if (!$isDuplicate) {
        $subscribers[] = [
            'email' => $email,
            'language' => $language,
            'newsletter' => $subscribeNewsletter,
            'notifications' => $subscribeNotifications,
            'subscribed_at' => date('Y-m-d H:i:s'),
            'status' => 'active',
        ];
    }
    file_put_contents($subscribersFile, json_encode($subscribers, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES), LOCK_EX);
    $isNew = !$isDuplicate;
}

if (!$isNew) {
    echo json_encode([
        'success' => true,
        'message' => $msg(
            'Your subscription preferences have been updated.',
            'Vos préférences d\'abonnement ont été mises à jour.'
        ),
    ]);
    exit;
}

$mailResult = sendWelcomeEmail($email, $language, $subscribeNewsletter, $subscribeNotifications);
if ($mailResult['success']) {
    echo json_encode([
        'success' => true,
        'message' => $msg(
            'Subscription successful! Welcome email sent.',
            'Inscription réussie ! E-mail de bienvenue envoyé.'
        ),
    ]);
} else {
    echo json_encode([
        'success' => true,
        'message' => $msg(
            'Subscription saved. Welcome email may be delayed — we will follow up.',
            'Inscription enregistrée. L\'e-mail de bienvenue peut arriver avec un léger retard.'
        ),
        'delivery' => 'deferred',
    ]);
}

function sendWelcomeEmail(string $email, string $language, bool $newsletter, bool $notifications): array
{
    $fromEmail = 'info@ndasi.com';
    $subject = $language === 'fr'
        ? "Bienvenue chez NDASI - Confirmation d'inscription"
        : 'Welcome to NDASI - Subscription Confirmation';

    if ($language === 'fr') {
        $textMessage =
            "Bienvenue chez NDASI!\n\n" .
            "Merci de votre inscription.\n\n" .
            "Vous recevrez:\n" .
            ($newsletter ? "- Newsletter / digest avec mises à jour\n" : '') .
            ($notifications ? "- Notifications des nouveaux articles\n" : '') .
            "\nSite: https://ndasi.com\nContact: info@ndasi.com\n\nCordialement,\nL'équipe NDASI\n";
    } else {
        $textMessage =
            "Welcome to NDASI!\n\n" .
            "Thank you for subscribing.\n\n" .
            "You'll receive:\n" .
            ($newsletter ? "- Newsletter / digest updates\n" : '') .
            ($notifications ? "- Notifications for new articles\n" : '') .
            "\nWebsite: https://ndasi.com\nContact: info@ndasi.com\n\nBest regards,\nThe NDASI Team\n";
    }

    $headers = [
        'From: NDASI <' . $fromEmail . '>',
        'Reply-To: ' . $fromEmail,
        'Content-Type: text/plain; charset=UTF-8',
        'MIME-Version: 1.0',
    ];
    $ok = @mail($email, $subject, $textMessage, implode("\r\n", $headers));
    return ['success' => (bool)$ok];
}

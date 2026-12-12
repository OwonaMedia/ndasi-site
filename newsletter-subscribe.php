<?php
declare(strict_types=1);
require_once __DIR__ . '/ndasi_db.php';
require_once __DIR__ . '/ndasi_mailflows.php';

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

$confirmMessage = $msg(
    'Almost done! Please check your inbox and click the confirmation link to activate your subscription.',
    'Presque terminé ! Vérifiez votre boîte e-mail et cliquez sur le lien de confirmation pour activer votre inscription.'
);
$deferredMessage = $msg(
    'Registration saved. Your confirmation email may be delayed — please check your inbox later.',
    'Inscription enregistrée. Votre e-mail de confirmation peut arriver avec un léger retard.'
);
$updatedMessage = $msg(
    'Your subscription preferences have been updated.',
    'Vos préférences d\'abonnement ont été mises à jour.'
);
$tooManyMessage = $msg(
    'Too many attempts. Please try again later.',
    'Trop de tentatives. Veuillez réessayer plus tard.'
);

$tokens = static function (): array {
    return [
        'confirm' => ndasi_mf_new_token(),
        'cancel' => ndasi_mf_new_token(),
        'expires' => time() + 7 * 86400, // 7 days (SPEC §4)
    ];
};

$sendConfirmation = static function (array $tok) use ($email, $language, $subscribeNewsletter, $subscribeNotifications): bool {
    return ndasi_mf_send_signup_confirmation(
        $email,
        $language,
        $subscribeNewsletter,
        $subscribeNotifications,
        $tok['confirm'],
        $tok['cancel'],
        $tok['expires']
    );
};

$outcome = null; // 'updated' | 'confirm_sent' | 'confirm_deferred' | 'too_many'

try {
    $pdo = ndasi_pdo();

    // Rate limit: max. 10 signups per IP per hour (SPEC §5)
    if (!ndasi_mf_rate_ok($pdo, 'signup_ip', ndasi_mf_client_ip(), 10, 3600)) {
        http_response_code(429);
        echo json_encode(['success' => false, 'message' => $tooManyMessage]);
        exit;
    }

    $stmt = $pdo->prepare('SELECT status FROM newsletter_subscribers WHERE email = ?');
    $stmt->execute([$email]);
    $existing = $stmt->fetch();

    if ($existing && ($existing['status'] ?? '') === 'active') {
        // Already confirmed address: update preferences only, no new opt-in mail (SPEC §3).
        $pdo->prepare(
            'UPDATE newsletter_subscribers SET language = ?, newsletter = ?, notifications = ?, updated_at = NOW() WHERE email = ?'
        )->execute([$language, (int)$subscribeNewsletter, (int)$subscribeNotifications, $email]);
        $outcome = 'updated';
    } else {
        // Rate limit: max. 5 confirmation mails per address per day (SPEC §5)
        if (!ndasi_mf_rate_ok($pdo, 'signup_mail', $email, 5, 86400)) {
            http_response_code(429);
            echo json_encode(['success' => false, 'message' => $tooManyMessage]);
            exit;
        }
        $tok = $tokens();
        if ($existing) {
            // pending refresh or re-signup after unsubscribe: fresh tokens, old links die.
            $pdo->prepare(
                "UPDATE newsletter_subscribers SET language = ?, newsletter = ?, notifications = ?, status = 'pending',
                    confirm_token_hash = ?, cancel_token_hash = ?, confirm_token_expires_at = TO_TIMESTAMP(?),
                    confirm_token_used_at = NULL, updated_at = NOW()
                 WHERE email = ?"
            )->execute([
                $language, (int)$subscribeNewsletter, (int)$subscribeNotifications,
                ndasi_mf_token_hash($tok['confirm']), ndasi_mf_token_hash($tok['cancel']), $tok['expires'],
                $email,
            ]);
        } else {
            $pdo->prepare(
                "INSERT INTO newsletter_subscribers
                    (email, language, newsletter, notifications, status, subscribed_at, updated_at,
                     confirm_token_hash, cancel_token_hash, confirm_token_expires_at)
                 VALUES (?, ?, ?, ?, 'pending', NOW(), NOW(), ?, ?, TO_TIMESTAMP(?))"
            )->execute([
                $email, $language, (int)$subscribeNewsletter, (int)$subscribeNotifications,
                ndasi_mf_token_hash($tok['confirm']), ndasi_mf_token_hash($tok['cancel']), $tok['expires'],
            ]);
        }
        $outcome = $sendConfirmation($tok) ? 'confirm_sent' : 'confirm_deferred';
    }
} catch (Throwable $e) {
    // Fallback JSON file for resilience — now with pending status + token fields.
    // It must NOT silently activate anyone (SPEC §3).
    $subscribersFile = __DIR__ . '/newsletter_subscribers.json';
    $subscribers = [];
    if (is_file($subscribersFile)) {
        $decoded = json_decode((string)file_get_contents($subscribersFile), true);
        if (is_array($decoded)) {
            $subscribers = $decoded;
        }
    }
    $foundIndex = null;
    foreach ($subscribers as $i => $subscriber) {
        if (($subscriber['email'] ?? '') === $email) {
            $foundIndex = $i;
            break;
        }
    }
    if ($foundIndex !== null && ($subscribers[$foundIndex]['status'] ?? 'active') === 'active') {
        $subscribers[$foundIndex]['language'] = $language;
        $subscribers[$foundIndex]['newsletter'] = $subscribeNewsletter;
        $subscribers[$foundIndex]['notifications'] = $subscribeNotifications;
        $subscribers[$foundIndex]['updated_at'] = date('Y-m-d H:i:s');
        $outcome = 'updated';
    } else {
        $tok = $tokens();
        $entry = [
            'email' => $email,
            'language' => $language,
            'newsletter' => $subscribeNewsletter,
            'notifications' => $subscribeNotifications,
            'subscribed_at' => $foundIndex !== null
                ? ($subscribers[$foundIndex]['subscribed_at'] ?? date('Y-m-d H:i:s'))
                : date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
            'status' => 'pending',
            'confirm_token_hash' => ndasi_mf_token_hash($tok['confirm']),
            'cancel_token_hash' => ndasi_mf_token_hash($tok['cancel']),
            'confirm_token_expires_at' => date('c', $tok['expires']),
            'confirm_token_used_at' => null,
            'confirmed_at' => null,
        ];
        if ($foundIndex !== null) {
            $subscribers[$foundIndex] = $entry;
        } else {
            $subscribers[] = $entry;
        }
        $outcome = $sendConfirmation($tok) ? 'confirm_sent' : 'confirm_deferred';
    }
    file_put_contents($subscribersFile, json_encode($subscribers, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES), LOCK_EX);
}

if ($outcome === 'updated') {
    echo json_encode(['success' => true, 'message' => $updatedMessage]);
} elseif ($outcome === 'confirm_deferred') {
    echo json_encode(['success' => true, 'message' => $deferredMessage, 'delivery' => 'deferred']);
} else {
    echo json_encode(['success' => true, 'message' => $confirmMessage, 'pending' => true]);
}

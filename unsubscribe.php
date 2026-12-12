<?php
declare(strict_types=1);
require_once __DIR__ . '/ndasi_db.php';
require_once __DIR__ . '/ndasi_mailflows.php';

/**
 * One-click unsubscribe for ACTIVE subscriptions (SPEC §3 case 2).
 *
 * Primary flow: personal long-term token (only its SHA-256 hash is stored).
 * GET shows a confirmation page in the subscriber's language, POST executes.
 * Exception: the RFC 8058 one-click POST from a mail client
 * (List-Unsubscribe-Post) executes directly — it is triggered by the
 * recipient's own mail program, see the note in ndasi_mailflows.php.
 *
 * Legacy flow (no token): the pre-existing e-mail form/parameter behaviour
 * is kept so links in already-sent digests keep working. It is a known
 * weakness (anyone who knows an address can unsubscribe it) and is marked
 * for later hardening in SPEC §4 — not changed by this build.
 */

$token = (string)($_POST['t'] ?? $_GET['t'] ?? '');

if ($token !== '') {
    $hash = ndasi_mf_token_hash($token);
    $isPost = ($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST';
    $oneClick = $isPost && (($_POST['List-Unsubscribe'] ?? '') === 'One-Click' || isset($_POST['one_click']));

    $sub = null;
    $source = 'db';
    $pdo = null;
    $jsonFile = __DIR__ . '/newsletter_subscribers.json';
    $jsonData = null;
    $jsonIndex = null;
    try {
        $pdo = ndasi_pdo();
        $stmt = $pdo->prepare(
            'SELECT email, language, status FROM newsletter_subscribers WHERE unsubscribe_token_hash = ?'
        );
        $stmt->execute([$hash]);
        $row = $stmt->fetch();
        if ($row) {
            $sub = [
                'email' => (string)$row['email'],
                'language' => ($row['language'] ?? 'en') === 'fr' ? 'fr' : 'en',
                'status' => (string)$row['status'],
            ];
        }
    } catch (Throwable $e) {
        $source = 'json';
        $pdo = null;
        if (is_file($jsonFile)) {
            $decoded = json_decode((string)file_get_contents($jsonFile), true);
            if (is_array($decoded)) {
                $jsonData = $decoded;
                foreach ($decoded as $i => $entry) {
                    if (!empty($entry['unsubscribe_token_hash'])
                        && hash_equals((string)$entry['unsubscribe_token_hash'], $hash)) {
                        $jsonIndex = $i;
                        $sub = [
                            'email' => (string)($entry['email'] ?? ''),
                            'language' => ($entry['language'] ?? 'en') === 'fr' ? 'fr' : 'en',
                            'status' => (string)($entry['status'] ?? ''),
                        ];
                        break;
                    }
                }
            }
        }
    }

    if ($sub === null) {
        ndasi_mf_page('en', 'Invalid link', '<h1>This unsubscribe link is not valid.</h1><p>It may already have been used. Nothing has been changed.</p>', 404);
    }
    $lang = $sub['language'];
    $t = static fn(string $en, string $fr): string => $lang === 'fr' ? $fr : $en;

    if ($sub['status'] === 'unsubscribed') {
        ndasi_mf_page($lang, $t('Already unsubscribed', 'Déjà désinscrit'),
            '<h1>' . $t('You are already unsubscribed.', 'Vous êtes déjà désinscrit(e).') . '</h1>'
            . '<p>' . $t('You will receive no further emails.', 'Vous ne recevrez plus d\'e-mails.') . '</p>');
    }
    if ($sub['status'] !== 'active') {
        ndasi_mf_page('en', 'Invalid link', '<h1>This unsubscribe link is not valid.</h1><p>Nothing has been changed.</p>', 404);
    }

    $doUnsubscribe = static function () use ($source, $pdo, $sub, $jsonFile, $jsonData, $jsonIndex): void {
        if ($source === 'db' && $pdo !== null) {
            $pdo->prepare(
                "UPDATE newsletter_subscribers SET status = 'unsubscribed', newsletter = false, notifications = false,
                    unsubscribe_token_hash = NULL, updated_at = NOW()
                 WHERE email = ? AND status = 'active'"
            )->execute([$sub['email']]);
        } elseif ($jsonData !== null && $jsonIndex !== null) {
            $jsonData[$jsonIndex]['status'] = 'unsubscribed';
            $jsonData[$jsonIndex]['newsletter'] = false;
            $jsonData[$jsonIndex]['notifications'] = false;
            $jsonData[$jsonIndex]['unsubscribe_token_hash'] = null;
            $jsonData[$jsonIndex]['updated_at'] = date('Y-m-d H:i:s');
            file_put_contents($jsonFile, json_encode($jsonData, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES), LOCK_EX);
        }
    };

    if ($oneClick) {
        $doUnsubscribe();
        http_response_code(200);
        header('Content-Type: text/plain; charset=utf-8');
        echo 'Unsubscribed.';
        exit;
    }

    if (!$isPost) {
        $inner = '<h1>' . $t('Unsubscribe?', 'Se désinscrire ?') . '</h1>'
            . '<p>' . $t('You will no longer receive the NDASI newsletter or blog notifications at ', 'Vous ne recevrez plus la newsletter NDASI ni les notifications du blog à l\'adresse ')
            . '<strong>' . ndasi_mf_esc($sub['email']) . '</strong>.</p>'
            . ndasi_mf_confirm_form($token, $t('Yes, unsubscribe me', 'Oui, me désinscrire'), true);
        ndasi_mf_page($lang, $t('Unsubscribe', 'Désinscription'), $inner);
    }

    $doUnsubscribe();
    ndasi_mf_page($lang, $t('Unsubscribed', 'Désinscription confirmée'),
        '<h1>' . $t('You have been unsubscribed.', 'Vous êtes désinscrit(e).') . '</h1>'
        . '<p>' . $t('You will receive no further emails. You can sign up again at any time on ndasi.com.', 'Vous ne recevrez plus d\'e-mails. Vous pouvez vous inscrire à nouveau à tout moment sur ndasi.com.') . '</p>');
}

// ---------------------------------------------------------------------------
// Legacy flow (no token) — unchanged behaviour of the previous version.
// ---------------------------------------------------------------------------
$email = filter_var($_GET['email'] ?? $_POST['email'] ?? '', FILTER_VALIDATE_EMAIL);
$done = false;
$error = '';

if ($email) {
    try {
        $pdo = ndasi_pdo();
        $stmt = $pdo->prepare(
            "UPDATE newsletter_subscribers SET status='unsubscribed', newsletter=FALSE, updated_at=NOW() WHERE email=?"
        );
        $stmt->execute([$email]);
        $done = true;
    } catch (Throwable $e) {
        $error = 'Unable to update subscription.';
    }
}

header('Content-Type: text/html; charset=utf-8');
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Unsubscribe | NDASI</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="inner-container" style="max-width:560px;margin:80px auto;padding:24px;">
    <h1>NDASI Newsletter</h1>
    <?php if ($done): ?>
      <p>You have been unsubscribed: <?= htmlspecialchars((string)$email, ENT_QUOTES, 'UTF-8') ?></p>
    <?php elseif ($error): ?>
      <p><?= htmlspecialchars($error, ENT_QUOTES, 'UTF-8') ?></p>
    <?php else: ?>
      <form method="post">
        <label for="email">Email</label>
        <input id="email" name="email" type="email" required style="width:100%;padding:12px;margin:12px 0;">
        <button type="submit" class="cta-button">Unsubscribe</button>
      </form>
    <?php endif; ?>
    <p><a href="index.html">Back to NDASI</a></p>
  </div>
</body>
</html>

<?php
declare(strict_types=1);
require_once __DIR__ . '/ndasi_db.php';
require_once __DIR__ . '/ndasi_mailflows.php';

/**
 * Double opt-in confirmation + cancellation (SPEC §3).
 * One endpoint, two tokens: the confirm token activates the subscription,
 * the cancel token deletes the pending registration. GET only displays;
 * POST executes (mail-scanner protection, SPEC §5). Both tokens share the
 * 7-day expiry; using one consumes both.
 */

$token = (string)($_POST['t'] ?? $_GET['t'] ?? '');
if ($token === '') {
    ndasi_mf_page('en', 'Invalid link', '<h1>This link is not valid.</h1><p>Nothing has been changed.</p>', 404);
}
$hash = ndasi_mf_token_hash($token);
$isPost = ($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST';
$wantsResend = $isPost && (($_POST['action'] ?? '') === 'resend');

$sub = null;        // normalized subscriber record
$source = 'db';     // 'db' | 'json'
$jsonFile = __DIR__ . '/newsletter_subscribers.json';
$jsonData = null;
$jsonIndex = null;
$pdo = null;

try {
    $pdo = ndasi_pdo();
    $stmt = $pdo->prepare(
        "SELECT email, language, newsletter, notifications, status, confirm_token_used_at, confirm_token_expires_at,
                CASE WHEN confirm_token_hash = ? THEN 'confirm' ELSE 'cancel' END AS via
         FROM newsletter_subscribers
         WHERE confirm_token_hash = ? OR cancel_token_hash = ?"
    );
    $stmt->execute([$hash, $hash, $hash]);
    $row = $stmt->fetch();
    if ($row) {
        $sub = [
            'email' => (string)$row['email'],
            'language' => ($row['language'] ?? 'en') === 'fr' ? 'fr' : 'en',
            'newsletter' => filter_var($row['newsletter'], FILTER_VALIDATE_BOOLEAN),
            'notifications' => filter_var($row['notifications'], FILTER_VALIDATE_BOOLEAN),
            'status' => (string)$row['status'],
            'via' => (string)$row['via'],
            'used_at' => $row['confirm_token_used_at'] ?? null,
            'expires_at' => $row['confirm_token_expires_at'] ?? null,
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
                $via = null;
                if (!empty($entry['confirm_token_hash']) && hash_equals((string)$entry['confirm_token_hash'], $hash)) {
                    $via = 'confirm';
                } elseif (!empty($entry['cancel_token_hash']) && hash_equals((string)$entry['cancel_token_hash'], $hash)) {
                    $via = 'cancel';
                }
                if ($via !== null) {
                    $jsonIndex = $i;
                    $sub = [
                        'email' => (string)($entry['email'] ?? ''),
                        'language' => ($entry['language'] ?? 'en') === 'fr' ? 'fr' : 'en',
                        'newsletter' => !empty($entry['newsletter']),
                        'notifications' => !empty($entry['notifications']),
                        'status' => (string)($entry['status'] ?? ''),
                        'via' => $via,
                        'used_at' => $entry['confirm_token_used_at'] ?? null,
                        'expires_at' => $entry['confirm_token_expires_at'] ?? null,
                    ];
                    break;
                }
            }
        }
    }
}

if ($sub === null) {
    ndasi_mf_page('en', 'Invalid link', '<h1>This link is not valid.</h1><p>It may already have been used. Nothing has been changed.</p>', 404);
}

$lang = $sub['language'];
$t = static fn(string $en, string $fr): string => $lang === 'fr' ? $fr : $en;
$expired = !empty($sub['expires_at']) && strtotime((string)$sub['expires_at']) < time();

// Already confirmed?
if (!empty($sub['used_at']) || $sub['status'] === 'active') {
    ndasi_mf_page($lang, $t('Already confirmed', 'Déjà confirmé'),
        '<h1>' . $t('This subscription is already confirmed.', 'Cet abonnement est déjà confirmé.') . '</h1>'
        . '<p>' . $t('You are on the list — no further action is needed.', 'Vous êtes bien inscrit(e) — aucune autre action n\'est nécessaire.') . '</p>');
}

// Expired link -> offer a fresh one (SPEC §6).
if ($expired) {
    if ($wantsResend && $sub['status'] === 'pending') {
        if ($source === 'db' && $pdo !== null
            && !ndasi_mf_rate_ok($pdo, 'signup_mail', $sub['email'], 5, 86400)) {
            ndasi_mf_page($lang, $t('Too many attempts', 'Trop de tentatives'),
                '<h1>' . $t('Too many attempts.', 'Trop de tentatives.') . '</h1><p>' . $t('Please try again tomorrow.', 'Veuillez réessayer demain.') . '</p>', 429);
        }
        $confirmToken = ndasi_mf_new_token();
        $cancelToken = ndasi_mf_new_token();
        $expires = time() + 7 * 86400;
        if ($source === 'db' && $pdo !== null) {
            $pdo->prepare(
                'UPDATE newsletter_subscribers SET confirm_token_hash = ?, cancel_token_hash = ?,
                    confirm_token_expires_at = TO_TIMESTAMP(?), confirm_token_used_at = NULL, updated_at = NOW()
                 WHERE email = ?'
            )->execute([ndasi_mf_token_hash($confirmToken), ndasi_mf_token_hash($cancelToken), $expires, $sub['email']]);
        } elseif ($jsonData !== null && $jsonIndex !== null) {
            $jsonData[$jsonIndex]['confirm_token_hash'] = ndasi_mf_token_hash($confirmToken);
            $jsonData[$jsonIndex]['cancel_token_hash'] = ndasi_mf_token_hash($cancelToken);
            $jsonData[$jsonIndex]['confirm_token_expires_at'] = date('c', $expires);
            $jsonData[$jsonIndex]['confirm_token_used_at'] = null;
            file_put_contents($jsonFile, json_encode($jsonData, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES), LOCK_EX);
        }
        ndasi_mf_send_signup_confirmation($sub['email'], $lang, $sub['newsletter'], $sub['notifications'], $confirmToken, $cancelToken, $expires);
        ndasi_mf_page($lang, $t('New link sent', 'Nouveau lien envoyé'),
            '<h1>' . $t('A new confirmation link is on its way.', 'Un nouveau lien de confirmation est en route.') . '</h1>'
            . '<p>' . $t('Please check your inbox.', 'Veuillez vérifier votre boîte e-mail.') . '</p>');
    }
    $inner = '<h1>' . $t('This confirmation link has expired.', 'Ce lien de confirmation a expiré.') . '</h1>'
        . '<p>' . $t('Nothing has been activated.', 'Rien n\'a été activé.') . '</p>'
        . '<form method="post" style="margin-top:20px;">'
        . '<input type="hidden" name="t" value="' . ndasi_mf_esc($token) . '">'
        . '<input type="hidden" name="action" value="resend">'
        . '<button type="submit">' . $t('Send me a new link', 'M\'envoyer un nouveau lien') . '</button></form>';
    ndasi_mf_page($lang, $t('Link expired', 'Lien expiré'), $inner);
}

// Only pending registrations can be confirmed or cancelled here.
if ($sub['status'] !== 'pending') {
    ndasi_mf_page('en', 'Invalid link', '<h1>This link is not valid.</h1><p>Nothing has been changed.</p>', 404);
}

$servicesHtml = ndasi_mf_services_list($lang, $sub['newsletter'], $sub['notifications'], true);

if (!$isPost) {
    if ($sub['via'] === 'confirm') {
        $inner = '<h1>' . $t('Confirm your subscription', 'Confirmez votre inscription') . '</h1>'
            . '<p>' . $t('You signed up with ', 'Vous vous êtes inscrit(e) avec ') . '<strong>' . ndasi_mf_esc($sub['email']) . '</strong>'
            . $t(' for:', ' pour :') . '</p>'
            . '<div class="review">' . $servicesHtml . '</div>'
            . '<p>' . $t('One click and you\'re in.', 'Un clic et c\'est fait.') . '</p>'
            . ndasi_mf_confirm_form($token, $t('Confirm my subscription', 'Confirmer mon inscription'));
    } else {
        $inner = '<h1>' . $t('Cancel this registration?', 'Annuler cette inscription ?') . '</h1>'
            . '<p>' . $t('Nothing will be activated. The registration for ', 'Rien ne sera activé. L\'inscription de ')
            . '<strong>' . ndasi_mf_esc($sub['email']) . '</strong>'
            . $t(' will be deleted.', ' sera supprimée.') . '</p>'
            . ndasi_mf_confirm_form($token, $t('Yes, cancel', 'Oui, annuler'), true);
    }
    ndasi_mf_page($lang, $t('Confirm subscription', 'Confirmer l\'inscription'), $inner);
}

// POST: execute exactly once.
if ($sub['via'] === 'confirm') {
    if ($source === 'db' && $pdo !== null) {
        $upd = $pdo->prepare(
            "UPDATE newsletter_subscribers SET status = 'active', confirmed_at = NOW(),
                confirm_token_used_at = NOW(), cancel_token_hash = NULL, updated_at = NOW()
             WHERE email = ? AND status = 'pending'"
        );
        $upd->execute([$sub['email']]);
        if ($upd->rowCount() === 0) {
            ndasi_mf_page($lang, $t('Already decided', 'Déjà traité'),
                '<h1>' . $t('This registration has already been handled.', 'Cette inscription a déjà été traitée.') . '</h1>');
        }
    } elseif ($jsonData !== null && $jsonIndex !== null) {
        $jsonData[$jsonIndex]['status'] = 'active';
        $jsonData[$jsonIndex]['confirmed_at'] = date('Y-m-d H:i:s');
        $jsonData[$jsonIndex]['confirm_token_used_at'] = date('Y-m-d H:i:s');
        $jsonData[$jsonIndex]['cancel_token_hash'] = null;
        $jsonData[$jsonIndex]['updated_at'] = date('Y-m-d H:i:s');
        file_put_contents($jsonFile, json_encode($jsonData, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES), LOCK_EX);
    }
    $blogUrl = ndasi_mf_site_base() . ($lang === 'fr' ? '/blog-fr.php' : '/blog.php');
    ndasi_mf_page($lang, $t('You\'re in', 'C\'est fait'),
        '<h1>' . $t('You\'re in!', 'C\'est fait !') . '</h1>'
        . '<p>' . $t('Your subscription is now active. Welcome to NDASI.', 'Votre inscription est maintenant active. Bienvenue chez NDASI.') . '</p>'
        . '<p><a href="' . $blogUrl . '">' . $t('Read the NDASI blog', 'Lire le blog NDASI') . '</a></p>');
}

// via = cancel: delete the pending registration (both tokens die with the row).
if ($source === 'db' && $pdo !== null) {
    $del = $pdo->prepare("DELETE FROM newsletter_subscribers WHERE email = ? AND status = 'pending'");
    $del->execute([$sub['email']]);
    if ($del->rowCount() === 0) {
        ndasi_mf_page($lang, $t('Already decided', 'Déjà traité'),
            '<h1>' . $t('This registration has already been handled.', 'Cette inscription a déjà été traitée.') . '</h1>');
    }
} elseif ($jsonData !== null && $jsonIndex !== null) {
    array_splice($jsonData, $jsonIndex, 1);
    file_put_contents($jsonFile, json_encode($jsonData, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES), LOCK_EX);
}
ndasi_mf_page($lang, $t('Registration cancelled', 'Inscription annulée'),
    '<h1>' . $t('Registration cancelled — nothing was activated.', 'Inscription annulée — rien n\'a été activé.') . '</h1>'
    . '<p>' . $t('You can sign up again at any time on ndasi.com.', 'Vous pouvez vous inscrire à nouveau à tout moment sur ndasi.com.') . '</p>');

<?php
declare(strict_types=1);
require_once __DIR__ . '/ndasi_db.php';
require_once __DIR__ . '/ndasi_mailflows.php';

/**
 * Review moderation by e-mail link (SPEC §2).
 * The token itself carries the action: approve token -> publish,
 * reject token -> delete. GET only shows a confirmation page;
 * the action runs on POST (mail-scanner protection, SPEC §5).
 * Using one link consumes both tokens. Links live 30 days.
 */

$token = (string)($_POST['t'] ?? $_GET['t'] ?? '');
if ($token === '') {
    ndasi_mf_page('en', 'Invalid link', '<h1>This link is not valid.</h1><p>Nothing has been changed.</p>', 404);
}

try {
    $pdo = ndasi_pdo();
} catch (Throwable $e) {
    ndasi_mf_page('en', 'Unavailable', '<h1>Please try again later.</h1><p>The moderation service is briefly unavailable. Nothing has been changed.</p>', 500);
}

$hash = ndasi_mf_token_hash($token);
$stmt = $pdo->prepare(
    'SELECT id, name, rating, review_text, language, is_approved, token_used_at, token_expires_at,
            approve_token_hash, reject_token_hash
     FROM public.reviews
     WHERE approve_token_hash = ? OR reject_token_hash = ?'
);
$stmt->execute([$hash, $hash]);
$review = $stmt->fetch();

if (!$review) {
    // Unknown token — also the state after a reject (the row is deleted).
    ndasi_mf_page('en', 'Invalid link', '<h1>This link is not valid.</h1><p>It may already have been used. Nothing has been changed.</p>', 404);
}

$lang = ($review['language'] ?? 'en') === 'fr' ? 'fr' : 'en';
$t = static fn(string $en, string $fr): string => $lang === 'fr' ? $fr : $en;
$action = hash_equals((string)$review['approve_token_hash'], $hash) ? 'approve' : 'reject';
$isApproved = filter_var($review['is_approved'], FILTER_VALIDATE_BOOLEAN);

$reviewCard = '<div class="review"><div class="stars">' . ndasi_mf_stars((int)$review['rating']) . '</div>'
    . '<p><strong>' . ndasi_mf_esc((string)$review['name']) . '</strong></p>'
    . '<p>' . nl2br(ndasi_mf_esc((string)$review['review_text'])) . '</p></div>';

// Already decided?
if (!empty($review['token_used_at'])) {
    if ($isApproved) {
        ndasi_mf_page($lang, $t('Review published', 'Avis publié'),
            '<h1>' . $t('This review has already been published.', 'Cet avis a déjà été publié.') . '</h1>' . $reviewCard);
    }
    ndasi_mf_page($lang, $t('Already decided', 'Déjà décidé'),
        '<h1>' . $t('This review has already been decided.', 'Cet avis a déjà été traité.') . '</h1>' . $reviewCard);
}

// Expired?
if (!empty($review['token_expires_at']) && strtotime((string)$review['token_expires_at']) < time()) {
    ndasi_mf_page($lang, $t('Link expired', 'Lien expiré'),
        '<h1>' . $t('This decision link has expired.', 'Ce lien de décision a expiré.') . '</h1>'
        . '<p>' . $t(
            'The review is still waiting and has NOT been published. It can now only be decided directly in the database.',
            'L\'avis est toujours en attente et n\'a PAS été publié. Il ne peut désormais être décidé que directement dans la base de données.'
        ) . '</p>' . $reviewCard);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    // Confirmation page — GET changes nothing.
    if ($action === 'approve') {
        $inner = '<h1>' . $t('Publish this review?', 'Publier cet avis ?') . '</h1>'
            . '<p>' . $t('It will become visible on ndasi.com for everyone.', 'Il deviendra visible par tous sur ndasi.com.') . '</p>'
            . $reviewCard
            . ndasi_mf_confirm_form($token, $t('Approve & publish', 'Approuver et publier'));
    } else {
        $inner = '<h1>' . $t('Delete this review?', 'Supprimer cet avis ?') . '</h1>'
            . '<p>' . $t('It will be deleted permanently and never published.', 'Il sera définitivement supprimé et jamais publié.') . '</p>'
            . $reviewCard
            . ndasi_mf_confirm_form($token, $t('Reject & delete', 'Rejeter et supprimer'), true);
    }
    ndasi_mf_page($lang, $t('Review decision', 'Décision sur l\'avis'), $inner);
}

// POST: re-validate inside a transaction, then act exactly once.
$pdo->beginTransaction();
try {
    $stmt = $pdo->prepare('SELECT id, is_approved, token_used_at, token_expires_at FROM public.reviews WHERE id = ? FOR UPDATE');
    $stmt->execute([(string)$review['id']]);
    $fresh = $stmt->fetch();
    if (!$fresh || !empty($fresh['token_used_at'])
        || (!empty($fresh['token_expires_at']) && strtotime((string)$fresh['token_expires_at']) < time())) {
        $pdo->rollBack();
        ndasi_mf_page($lang, $t('Already decided', 'Déjà décidé'),
            '<h1>' . $t('This review has already been decided.', 'Cet avis a déjà été traité.') . '</h1>');
    }
    if ($action === 'approve') {
        $pdo->prepare('UPDATE public.reviews SET is_approved = true, token_used_at = NOW() WHERE id = ?')
            ->execute([(string)$review['id']]);
        $pdo->commit();
        ndasi_mf_page($lang, $t('Review published', 'Avis publié'),
            '<h1>' . $t('Review published.', 'Avis publié.') . '</h1>'
            . '<p>' . $t('The review is now visible on ndasi.com. The other link no longer works.', 'L\'avis est maintenant visible sur ndasi.com. L\'autre lien ne fonctionne plus.') . '</p>'
            . $reviewCard);
    }
    $pdo->prepare('DELETE FROM public.reviews WHERE id = ?')->execute([(string)$review['id']]);
    $pdo->commit();
    ndasi_mf_page($lang, $t('Review deleted', 'Avis supprimé'),
        '<h1>' . $t('Review deleted.', 'Avis supprimé.') . '</h1>'
        . '<p>' . $t('The review was deleted and will not be published. The other link no longer works.', 'L\'avis a été supprimé et ne sera pas publié. L\'autre lien ne fonctionne plus.') . '</p>');
} catch (Throwable $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    ndasi_mf_page($lang, $t('Error', 'Erreur'),
        '<h1>' . $t('Something went wrong.', 'Une erreur est survenue.') . '</h1><p>' . $t('Nothing has been changed. Please try again.', 'Rien n\'a été modifié. Veuillez réessayer.') . '</p>', 500);
}

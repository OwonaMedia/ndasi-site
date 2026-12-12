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

try {
    $pdo = ndasi_pdo();

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $stmt = $pdo->prepare('SELECT id, name, rating, review_text, created_at FROM public.reviews WHERE is_approved = true ORDER BY created_at DESC');
        $stmt->execute();
        echo json_encode(['success' => true, 'reviews' => $stmt->fetchAll()]);
        exit;
    }

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        if (!ndasi_request_origin_ok()) {
            http_response_code(403);
            echo json_encode(['success' => false, 'error' => 'Forbidden origin']);
            exit;
        }

        $raw = file_get_contents('php://input');
        $input = json_decode($raw ?: '[]', true);
        if (!is_array($input)) {
            // also accept form posts
            $input = [
                'name' => $_POST['name'] ?? '',
                'rating' => $_POST['rating'] ?? null,
                'review_text' => $_POST['review_text'] ?? '',
            ];
        }

        if (!isset($input['rating'], $input['review_text'])) {
            echo json_encode(['success' => false, 'error' => 'Missing required fields']);
            exit;
        }

        $name = trim((string)($input['name'] ?? ''));
        if ($name === '') {
            $name = 'Anonymous';
        }
        $rating = (int)$input['rating'];
        $review_text = trim((string)$input['review_text']);

        if ($rating < 1 || $rating > 5 || $review_text === '' || mb_strlen($review_text) > 5000 || mb_strlen($name) > 120) {
            echo json_encode(['success' => false, 'error' => 'Invalid data']);
            exit;
        }

        $lang = preg_replace('/[^a-z]/', '', strtolower((string)($input['language'] ?? $_POST['language'] ?? 'en'))) ?: 'en';
        if (!in_array($lang, ['en', 'fr'], true)) {
            $lang = 'en';
        }

        // Rate limit: max. 5 submissions per IP per hour (SPEC §5)
        if (!ndasi_mf_rate_ok($pdo, 'review_ip', ndasi_mf_client_ip(), 5, 3600)) {
            http_response_code(429);
            echo json_encode([
                'success' => false,
                'error' => $lang === 'fr'
                    ? 'Trop d\'avis envoyés. Veuillez réessayer plus tard.'
                    : 'Too many reviews submitted. Please try again later.',
            ]);
            exit;
        }

        // strip tags for storage
        $name = strip_tags($name);
        $review_text = strip_tags($review_text);

        // Moderation: new reviews stay hidden until approved.
        // Two single-use decision tokens (approve / reject), only hashes stored (SPEC §4).
        $approveToken = ndasi_mf_new_token();
        $rejectToken = ndasi_mf_new_token();
        $stmt = $pdo->prepare(
            'INSERT INTO public.reviews (name, rating, review_text, is_approved, language, approve_token_hash, reject_token_hash, token_expires_at)
             VALUES (?, ?, ?, false, ?, ?, ?, NOW() + INTERVAL \'30 days\')
             RETURNING id'
        );
        $stmt->execute([
            $name,
            $rating,
            $review_text,
            $lang,
            ndasi_mf_token_hash($approveToken),
            ndasi_mf_token_hash($rejectToken),
        ]);
        $reviewId = (int)$stmt->fetchColumn();

        // Moderation e-mail to info@ndasi.com with the two decision links (SPEC §2).
        // A mail failure must not fail the submission — the review is stored and pending.
        try {
            ndasi_mf_send_review_moderation_mail($pdo, $reviewId, $name, $rating, $review_text, $lang, $approveToken, $rejectToken);
        } catch (Throwable $mailError) {
            error_log('NDASI review moderation mail failed for review ' . $reviewId . ': ' . $mailError->getMessage());
        }

        $okMsg = $lang === 'fr'
            ? 'Merci ! Votre avis sera publié après validation.'
            : 'Thank you! Your review will appear after approval.';
        echo json_encode(['success' => true, 'message' => $okMsg, 'pending' => true]);
        exit;
    }

    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Database error']);
}

function ndasi_mf_send_review_moderation_mail(
    PDO $pdo,
    int $reviewId,
    string $name,
    int $rating,
    string $reviewText,
    string $lang,
    string $approveToken,
    string $rejectToken
): void {
    $base = ndasi_mf_site_base();
    $expiryTs = time() + 30 * 86400;
    $vars = [
        '{{reviewer_name}}' => $name,
        '{{rating}}' => (string)$rating,
        '{{rating_stars}}' => ndasi_mf_stars($rating),
        '{{review_text}}' => $reviewText,
        '{{review_date}}' => ndasi_mf_format_date($lang, time(), true),
        '{{review_language}}' => $lang === 'fr' ? 'Français' : 'English',
        '{{approve_url}}' => $base . '/review-action.php?t=' . $approveToken,
        '{{reject_url}}' => $base . '/review-action.php?t=' . $rejectToken,
        '{{expiry_date}}' => ndasi_mf_format_date($lang, $expiryTs),
    ];
    $htmlVars = $vars;
    $htmlVars['{{reviewer_name}}'] = ndasi_mf_esc($name);
    $htmlVars['{{review_text}}'] = nl2br(ndasi_mf_esc($reviewText));
    $html = ndasi_mf_render('review-approve', $lang, 'html', $htmlVars);
    $text = ndasi_mf_render('review-approve', $lang, 'txt', $vars);
    $subject = $lang === 'fr'
        ? 'Nouvel avis NDASI : ' . $rating . '★ de ' . $name . ' — approuver ou rejeter'
        : 'New NDASI review: ' . $rating . '★ from ' . $name . ' — approve or reject';
    ndasi_mf_send_multipart(ndasi_mf_moderation_email(), $subject, $html, $text);
}

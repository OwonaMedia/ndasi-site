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

        // strip tags for storage
        $name = strip_tags($name);
        $review_text = strip_tags($review_text);

        // Moderation: new reviews stay hidden until approved
        $stmt = $pdo->prepare(
            'INSERT INTO public.reviews (name, rating, review_text, is_approved) VALUES (?, ?, ?, false)'
        );
        $stmt->execute([$name, $rating, $review_text]);
        $lang = preg_replace('/[^a-z]/', '', strtolower((string)($input['language'] ?? $_POST['language'] ?? 'en'))) ?: 'en';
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

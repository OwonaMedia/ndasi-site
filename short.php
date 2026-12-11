<?php
/**
 * NDASI short links → published blog posts.
 *
 *   /s/{8hex}        → prefer EN by slug suffix …-{hex}
 *   /s/{8hex}/fr     → FR twin …-{hex}-fr
 *   /b/{slug}        → full slug
 *   /b/{slug}/en|fr  → slug + language
 *   /post/{slug}     → same as /b/{slug}
 *
 * 302 → /post.php?slug=&lang= (canonical HTML page).
 */
declare(strict_types=1);

require_once __DIR__ . '/ndasi_db.php';

$slug = preg_replace('/[^a-z0-9\-]/', '', strtolower((string)($_GET['slug'] ?? ''))) ?? '';
$code = preg_replace('/[^a-f0-9]/', '', strtolower((string)($_GET['c'] ?? ''))) ?? '';
$langParam = (string)($_GET['lang'] ?? '');
$lang = $langParam === 'fr' ? 'fr' : ($langParam === 'en' ? 'en' : '');

/**
 * @return array{slug:string,language:string}|null
 */
function ndasi_short_find_post(PDO $pdo, string $slug, string $code, string $lang): ?array
{
    if ($slug !== '') {
        if ($lang !== '') {
            $stmt = $pdo->prepare(
                "SELECT slug, language FROM blog_posts
                 WHERE slug = ? AND language = ? AND status = 'published' LIMIT 1"
            );
            $stmt->execute([$slug, $lang]);
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            if ($row) {
                return ['slug' => (string)$row['slug'], 'language' => (string)$row['language']];
            }
        }
        $stmt = $pdo->prepare(
            "SELECT slug, language FROM blog_posts
             WHERE slug = ? AND status = 'published'
             ORDER BY CASE language WHEN 'en' THEN 0 WHEN 'fr' THEN 1 ELSE 2 END
             LIMIT 1"
        );
        $stmt->execute([$slug]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        if ($row) {
            return ['slug' => (string)$row['slug'], 'language' => (string)$row['language']];
        }
        return null;
    }

    if ($code === '' || strlen($code) < 6) {
        return null;
    }

    $wantLang = $lang !== '' ? $lang : 'en';
    // EN slugs: …-{code}   FR slugs: …-{code}-fr
    if ($wantLang === 'fr') {
        $stmt = $pdo->prepare(
            "SELECT slug, language FROM blog_posts
             WHERE status = 'published' AND language = 'fr'
               AND (slug LIKE ? OR slug LIKE ?)
             ORDER BY published_at DESC NULLS LAST
             LIMIT 1"
        );
        $stmt->execute(['%-' . $code . '-fr', $code . '-fr']);
    } else {
        $stmt = $pdo->prepare(
            "SELECT slug, language FROM blog_posts
             WHERE status = 'published' AND language = 'en'
               AND (slug LIKE ? OR slug = ?)
             ORDER BY published_at DESC NULLS LAST
             LIMIT 1"
        );
        $stmt->execute(['%-' . $code, $code]);
    }
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    if ($row) {
        return ['slug' => (string)$row['slug'], 'language' => (string)$row['language']];
    }

    // Fallback: any language / pair_id prefix
    $stmt = $pdo->prepare(
        "SELECT slug, language FROM blog_posts
         WHERE status = 'published'
           AND (
             slug LIKE ?
             OR slug LIKE ?
             OR REPLACE(CAST(pair_id AS TEXT), '-', '') LIKE ?
           )
         ORDER BY CASE language WHEN 'en' THEN 0 WHEN 'fr' THEN 1 ELSE 2 END,
                  published_at DESC NULLS LAST
         LIMIT 1"
    );
    $stmt->execute(['%-' . $code, '%-' . $code . '-fr', $code . '%']);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    if (!$row) {
        return null;
    }
    return ['slug' => (string)$row['slug'], 'language' => (string)$row['language']];
}

try {
    $pdo = ndasi_pdo();
    $found = ndasi_short_find_post($pdo, $slug, $code, $lang);
} catch (Throwable $e) {
    http_response_code(500);
    header('Content-Type: text/plain; charset=utf-8');
    echo 'Shortlink unavailable';
    exit;
}

if (!$found) {
    http_response_code(404);
    header('Content-Type: text/plain; charset=utf-8');
    echo 'Not found';
    exit;
}

$target = '/post.php?slug=' . rawurlencode($found['slug']) . '&lang=' . rawurlencode($found['language']);
header('Cache-Control: public, max-age=300');
header('Location: ' . $target, true, 302);
exit;

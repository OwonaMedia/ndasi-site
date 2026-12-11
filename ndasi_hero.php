<?php
declare(strict_types=1);

/**
 * Stummes Blog-Hero. Leeres hero_video → bisheriges Cover-Bild, unverändert.
 * Fehlende Spalten (Migration noch nicht gelaufen) werden wie NULL behandelt.
 */

function ndasi_hero_text(array $post, string $key): string
{
    if (!array_key_exists($key, $post) || $post[$key] === null) {
        return '';
    }
    return trim((string)$post[$key]);
}

function ndasi_hero_video_url(array $post): string
{
    return ndasi_hero_text($post, 'hero_video');
}

function ndasi_hero_poster_url(array $post): string
{
    $poster = ndasi_hero_text($post, 'hero_poster');
    if ($poster !== '') {
        return $poster;
    }
    return ndasi_hero_text($post, 'hero_image');
}

function ndasi_hero_video_ai(array $post): bool
{
    if (!array_key_exists('hero_video_ai', $post)) {
        return false;
    }
    $value = $post['hero_video_ai'];
    if ($value === true || $value === 1) {
        return true;
    }
    if ($value === false || $value === null || $value === '' || $value === 0) {
        return false;
    }
    return in_array(strtolower(trim((string)$value)), ['1', 't', 'true', 'yes', 'on'], true);
}

function ndasi_hero_ai_label(string $lang): string
{
    return $lang === 'fr' ? 'Imagerie générée par IA' : 'AI-generated imagery';
}

/**
 * Liste mit Hero-Spalten. Fehlt die Spalte noch, fällt die Abfrage auf das Cover-Select zurück.
 *
 * @return array<int, array<string, mixed>>
 */
function ndasi_load_blog_posts(PDO $pdo, string $lang): array
{
    $tail = "published_at
         FROM blog_posts
         WHERE status = 'published' AND language = ?
         ORDER BY published_at DESC NULLS LAST
         LIMIT 48";
    $rich = "SELECT id, slug, title, excerpt, category, tags, hero_image, hero_video, hero_video_webm, hero_poster, hero_video_ai, " . $tail;
    $legacy = "SELECT id, slug, title, excerpt, category, tags, hero_image, " . $tail;
    try {
        $stmt = $pdo->prepare($rich);
        $stmt->execute([$lang]);
        $rows = $stmt->fetchAll();
        return is_array($rows) ? $rows : [];
    } catch (Throwable $e) {
        $msg = strtolower($e->getMessage());
        $missing = strpos($msg, 'hero_video') !== false
            || (strpos($msg, 'column') !== false && strpos($msg, 'does not exist') !== false);
        if (!$missing) {
            throw $e;
        }
        $stmt = $pdo->prepare($legacy);
        $stmt->execute([$lang]);
        $rows = $stmt->fetchAll();
        return is_array($rows) ? $rows : [];
    }
}

function ndasi_hero_media(array $post, string $mode, string $lang): string
{
    $image = ndasi_hero_text($post, 'hero_image');
    $video = ndasi_hero_video_url($post);
    $webm = ndasi_hero_text($post, 'hero_video_webm');
    $poster = ndasi_hero_poster_url($post);
    if ($video === '' && $webm === '') {
        if ($image === '') {
            return '';
        }
        return '<img src="' . ndasi_h($image) . '" alt="">';
    }
    if ($poster === '') {
        $poster = $image;
    }
    $mode = in_array($mode, ['article', 'featured', 'list'], true) ? $mode : 'list';
    $preload = $mode === 'article' ? 'metadata' : ($mode === 'featured' ? 'metadata' : 'none');
    $autoplay = $mode === 'article' ? ' autoplay' : '';
    $sources = '';
    if ($webm !== '') {
        $sources .= '<source data-src="' . ndasi_h($webm) . '" type="video/webm">';
    }
    if ($video !== '') {
        $sources .= '<source data-src="' . ndasi_h($video) . '" type="video/mp4">';
    }
    $posterAttr = $poster !== '' ? ' poster="' . ndasi_h($poster) . '"' : '';
    $still = $poster !== ''
        ? '<img class="ndasi-hero-still" src="' . ndasi_h($poster) . '" alt="">'
        : '';
    $badge = '';
    if (ndasi_hero_video_ai($post)) {
        $badge = '<span class="ndasi-hero-ai">' . ndasi_h(ndasi_hero_ai_label($lang)) . '</span>';
    }
    return '<div class="ndasi-hero-media" data-hero-mode="' . ndasi_h($mode) . '">'
        . $still
        . '<video class="ndasi-hero-video" data-ndasi-hero="' . ndasi_h($mode) . '"'
        . $autoplay
        . ' muted loop playsinline disablepictureinpicture preload="' . $preload . '"'
        . $posterAttr
        . ' aria-hidden="true" tabindex="-1">'
        . $sources
        . '</video>'
        . $badge
        . '</div>';
}

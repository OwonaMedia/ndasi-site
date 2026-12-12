<?php
declare(strict_types=1);
require_once __DIR__ . '/ndasi_db.php';
require_once __DIR__ . '/ndasi_layout.php';
require_once __DIR__ . '/ndasi_seo.php';
require_once __DIR__ . '/ndasi_hero.php';

$lang = 'en';
$script = (string)($_SERVER['SCRIPT_NAME'] ?? '');
if (strpos($script, 'blog-fr') !== false) {
    $lang = 'fr';
}
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'fr') ? 'fr' : $lang;
if ((isset($_GET['lang']) && $_GET['lang'] === 'en')) {
    $lang = 'en';
}

function ndasi_tags_list($tags): array
{
    if (is_array($tags)) {
        return $tags;
    }
    if (!is_string($tags) || $tags === '') {
        return [];
    }
    // Postgres array text: {#a,#b}
    $tags = trim($tags, '{}');
    if ($tags === '') {
        return [];
    }
    return array_map(static function ($t) {
        return trim($t, '"');
    }, explode(',', $tags));
}

try {
    $pdo = ndasi_pdo();
    $posts = ndasi_load_blog_posts($pdo, $lang);
} catch (Throwable $e) {
    $posts = [];
    $dbError = $e->getMessage();
}

$featured = $posts[0] ?? null;
$rest = $featured ? array_slice($posts, 1) : [];
$anyHeroVideo = false;
foreach ($posts as $heroPost) {
    if (ndasi_hero_video_url($heroPost) !== '') {
        $anyHeroVideo = true;
        break;
    }
}

$title = $lang === 'fr'
    ? 'Blog | Ndasi — Insights construction Cameroun'
    : 'Blog | Ndasi — Construction Insights from Cameroon';
$desc = $lang === 'fr'
    ? 'Analyses sur les matériaux de construction, BTS/SEB, blocs creux et innovation à Yaoundé.'
    : 'Insights on Cameroonian construction, SEB, hollow blocks, and building innovation in Yaoundé.';

$canon = $lang === 'fr' ? 'blog-fr.php' : 'blog.php';
header('Content-Type: text/html; charset=utf-8');
?>
<!DOCTYPE html>
<html lang="<?= ndasi_h($lang) ?>">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title><?= ndasi_h($title) ?></title>
    <?= ndasi_seo_head_meta($lang, $title, $desc, $canon, 'blog.php', 'blog-fr.php') ?>
    <meta name="author" content="Salomon F. Owona">
    <link rel="author" href="https://salomonowona.com">
    <link rel="alternate" type="application/rss+xml" title="NDASI Blog" href="feed.php?lang=<?= ndasi_h($lang) ?>">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Fraunces:ital,opsz,wght@1,9..144,500;1,9..144,600&family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="assets/ndasi.css">
    <link rel="stylesheet" href="assets/blog.css">
    <?= ndasi_seo_json_ld(ndasi_seo_organization()) ?>
</head>
<body>
<?= ndasi_header($lang, 'blog', 'blog.php', 'blog-fr.php') ?>

<section class="page-hero blog-hero">
    <div class="blog-hero-inner">
        <h1 class="page-headline"><?= $lang === 'fr' ? 'Blog Ndasi' : 'Ndasi Blog' ?></h1>
        <p class="blog-hero-lead">
            <?= $lang === 'fr'
                ? "Notes de chantier, matériaux et innovation pour le bâtiment au Cameroun."
                : "Site notes, materials, and innovation for Cameroon's construction sector." ?>
        </p>
        <div class="category-filters" id="categoryFilters">
            <?php
            $filters = $lang === 'fr'
                ? ['all' => 'Tous', 'construction' => 'Construction', 'technology' => 'Technologie', 'society' => 'Société', 'sustainability' => 'Durabilité']
                : ['all' => 'All Posts', 'construction' => 'Construction', 'technology' => 'Technology', 'society' => 'Society', 'sustainability' => 'Sustainability'];
            foreach ($filters as $key => $label):
            ?>
            <button type="button" class="category-filter<?= $key === 'all' ? ' active' : '' ?>" data-category="<?= ndasi_h($key) ?>"><?= ndasi_h($label) ?></button>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<section class="blog-listing">
    <div class="inner-container">
        <?php if ($featured): ?>
        <?php $featVideo = ndasi_hero_video_url($featured) !== ''; ?>
        <article class="featured-article-card<?= $featVideo ? ' has-hero-video' : '' ?>">
            <div class="featured-copy">
                <div class="meta-row">
                    <span class="category-tag"><?= ndasi_h(strtoupper((string)$featured['category'])) ?></span>
                    <span class="date-tag"><?= ndasi_h($featured['published_at'] ? date('M j, Y', strtotime((string)$featured['published_at'])) : '') ?></span>
                    <span class="author-tag"><?= $lang === 'fr' ? 'Auteur' : 'Author' ?>: Salomon F. Owona</span>
                </div>
                <h2><a href="b/<?= ndasi_h((string)$featured['slug']) ?>/<?= ndasi_h($lang) ?>"><?= ndasi_h((string)$featured['title']) ?></a></h2>
                <p><?= ndasi_h((string)$featured['excerpt']) ?></p>
                <?php $featTags = ndasi_tags_list($featured['tags'] ?? []); if ($featTags): ?>
                <div class="hashtags compact">
                    <?php foreach ($featTags as $tag): ?>
                        <?php $t = (string)$tag; ?>
                        <span class="hashtag-chip"><?= ndasi_h((isset($t[0]) && $t[0] === '#') ? $t : '#' . $t) ?></span>
                    <?php endforeach; ?>
                </div>
                <?php endif; ?>
            </div>
            <div class="featured-media<?= $featVideo ? ' featured-media-bleed' : '' ?>">
                <?php if ($featVideo): ?>
                    <?= ndasi_hero_media($featured, 'featured', $lang) ?>
                <?php elseif (!empty($featured['hero_image'])): ?>
                    <img src="<?= ndasi_h((string)$featured['hero_image']) ?>" alt="">
                <?php else: ?>
                    <img src="400x150x200.jpg" alt="NDASI blocks">
                <?php endif; ?>
            </div>
        </article>
        <?php endif; ?>

        <div class="blog-grid" id="blogGrid">
            <?php foreach ($rest as $post): ?>
            <?php $cardVideo = ndasi_hero_video_url($post) !== ''; ?>
            <article class="blog-card<?= $cardVideo ? ' has-hero-video' : '' ?>" data-category="<?= ndasi_h((string)$post['category']) ?>">
                <a class="blog-card-link" href="b/<?= ndasi_h((string)$post['slug']) ?>/<?= ndasi_h($lang) ?>">
                    <div class="blog-image<?= $cardVideo ? ' blog-image-bleed' : '' ?>">
                        <?php if ($cardVideo): ?>
                            <?= ndasi_hero_media($post, 'list', $lang) ?>
                        <?php elseif (!empty($post['hero_image'])): ?>
                            <img src="<?= ndasi_h((string)$post['hero_image']) ?>" alt="">
                        <?php else: ?>
                            <img src="High_quality_Bess_concrete_blocks.jpeg" alt="">
                        <?php endif; ?>
                    </div>
                    <div class="blog-card-body">
                        <div class="meta-row">
                            <span class="category-tag"><?= ndasi_h(strtoupper((string)$post['category'])) ?></span>
                            <span class="date"><?= ndasi_h($post['published_at'] ? date('M j, Y', strtotime((string)$post['published_at'])) : '') ?></span>
                        </div>
                        <h3><?= ndasi_h((string)$post['title']) ?></h3>
                        <p><?= ndasi_h((string)$post['excerpt']) ?></p>
                    </div>
                </a>
            </article>
            <?php endforeach; ?>
            <?php if (!$posts): ?>
            <p class="blog-empty"><?= $lang === 'fr' ? 'Les premiers articles arrivent bientôt.' : 'First articles are on the way.' ?></p>
            <?php if (!empty($dbError) && isset($_GET['debug'])): ?>
            <pre><?= ndasi_h($dbError) ?></pre>
            <?php endif; ?>
            <?php endif; ?>
        </div>
    </div>
</section>

<?= ndasi_footer($lang) ?>
<?= ndasi_page_scripts() ?>
<?php if ($anyHeroVideo): ?>
<script src="hero-video.js" defer></script>
<?php endif; ?>
<script>
document.querySelectorAll('.category-filter').forEach(function(btn){
  btn.addEventListener('click', function(){
    document.querySelectorAll('.category-filter').forEach(function(b){ b.classList.remove('active'); });
    btn.classList.add('active');
    var cat = btn.getAttribute('data-category');
    document.querySelectorAll('.blog-card').forEach(function(card){
      var show = cat === 'all' || card.getAttribute('data-category') === cat;
      card.style.display = show ? '' : 'none';
    });
  });
});
</script>
</body>
</html>

<?php
declare(strict_types=1);
require_once __DIR__ . '/ndasi_db.php';
require_once __DIR__ . '/ndasi_layout.php';
require_once __DIR__ . '/ndasi_seo.php';
require_once __DIR__ . '/ndasi_hero.php';

$slug = preg_replace('/[^a-z0-9\-]/', '', strtolower((string)($_GET['slug'] ?? ''))) ?? '';
$lang = ($_GET['lang'] ?? '') === 'fr' ? 'fr' : 'en';
if ($slug === '') {
    http_response_code(404);
    echo 'Not found';
    exit;
}

try {
    $pdo = ndasi_pdo();
    $stmt = $pdo->prepare(
        "SELECT * FROM blog_posts WHERE slug = ? AND language = ? AND status = 'published' LIMIT 1"
    );
    $stmt->execute([$slug, $lang]);
    $post = $stmt->fetch();
    if (!$post) {
        // try other language hint via pair
        $stmt = $pdo->prepare("SELECT * FROM blog_posts WHERE slug = ? AND status = 'published' LIMIT 1");
        $stmt->execute([$slug]);
        $post = $stmt->fetch();
        if ($post) {
            $lang = (string)$post['language'];
        }
    }
} catch (Throwable $e) {
    http_response_code(500);
    echo 'Database unavailable';
    exit;
}

if (!$post) {
    http_response_code(404);
    echo 'Not found';
    exit;
}

// increment views (best effort)
try {
    $pdo->prepare('UPDATE blog_posts SET views = views + 1 WHERE id = ?')->execute([$post['id']]);
} catch (Throwable $e) {
}

$alt = null;
try {
    $stmt = $pdo->prepare(
        "SELECT slug, language FROM blog_posts WHERE pair_id = ? AND language <> ? AND status = 'published' LIMIT 1"
    );
    $stmt->execute([$post['pair_id'], $post['language']]);
    $alt = $stmt->fetch() ?: null;
} catch (Throwable $e) {
}

$enAlt = $lang === 'en'
    ? ('b/' . rawurlencode($slug) . '/en')
    : ($alt ? ('b/' . rawurlencode((string)$alt['slug']) . '/en') : 'blog.php');
$frAlt = $lang === 'fr'
    ? ('b/' . rawurlencode($slug) . '/fr')
    : ($alt ? ('b/' . rawurlencode((string)$alt['slug']) . '/fr') : 'blog-fr.php');

$pageTitle = (string)$post['title'] . ' | NDASI';
$pageDesc = (string)$post['excerpt'];
$slugEnc = rawurlencode($slug);
$canonPath = 'post.php?slug=' . $slugEnc . '&lang=' . $lang;
$enPath = $enAlt;
$frPath = $frAlt;
$heroVideo = ndasi_hero_video_url($post);
$heroPoster = ndasi_hero_poster_url($post);
$heroRel = (string)($post['hero_image'] ?? '');
$heroAbs = $heroRel !== '' ? ndasi_seo_abs($heroRel) : ndasi_seo_abs('NDASI_Logo_MASTER.PNG');
$published = $post['published_at'] ? gmdate('c', strtotime((string)$post['published_at'])) : gmdate('c');
$modified = !empty($post['updated_at'])
    ? gmdate('c', strtotime((string)$post['updated_at']))
    : $published;
$tagsRaw = $post['tags'] ?? [];
if (is_string($tagsRaw)) {
    $tagsRaw = trim($tagsRaw, '{}');
    $tagList = $tagsRaw === '' ? [] : array_map(static function ($t) {
        return trim($t, '"');
    }, explode(',', $tagsRaw));
} else {
    $tagList = is_array($tagsRaw) ? $tagsRaw : [];
}
$articleLd = [
    '@context' => 'https://schema.org',
    '@type' => 'Article',
    'headline' => (string)$post['title'],
    'description' => $pageDesc,
    'image' => [$heroAbs],
    'datePublished' => $published,
    'dateModified' => $modified,
    'author' => ndasi_seo_person_author(),
    'publisher' => [
        '@type' => 'Organization',
        'name' => 'Ndasi',
        'logo' => [
            '@type' => 'ImageObject',
            'url' => ndasi_seo_abs('NDASI_Logo_MASTER.PNG'),
        ],
    ],
    'mainEntityOfPage' => ndasi_seo_abs($canonPath),
    'inLanguage' => $lang === 'fr' ? 'fr-FR' : 'en-US',
];
if ($tagList) {
    $articleLd['keywords'] = implode(', ', $tagList);
}

header('Content-Type: text/html; charset=utf-8');
?>
<!DOCTYPE html>
<html lang="<?= ndasi_h($lang) ?>">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title><?= ndasi_h($pageTitle) ?></title>
    <?= ndasi_seo_head_meta($lang, $pageTitle, $pageDesc, $canonPath, $enPath, $frPath, $heroRel !== '' ? ltrim($heroRel, '/') : 'NDASI_Logo_MASTER.PNG', 'article') ?>
    <meta name="author" content="Salomon F. Owona">
    <link rel="author" href="https://salomonowona.com">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Fraunces:ital,opsz,wght@1,9..144,500;1,9..144,600&family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="assets/ndasi.css">
    <link rel="stylesheet" href="assets/blog.css">
    <?php if ($heroVideo !== '' && $heroPoster !== ''): ?>
    <link rel="preload" as="image" href="<?= ndasi_h($heroPoster) ?>" fetchpriority="high">
    <?php endif; ?>
    <?= ndasi_seo_json_ld(ndasi_seo_organization()) ?>
    <?= ndasi_seo_json_ld($articleLd) ?>
</head>
<body>
<?= ndasi_header($lang, 'blog', $enAlt, $frAlt) ?>

<article class="article-page">
    <?php if ($heroVideo !== ''): ?>
    <div class="article-hero article-hero-bleed">
        <?= ndasi_hero_media($post, 'article', $lang) ?>
    </div>
    <?php elseif (!empty($post['hero_image'])): ?>
    <div class="article-hero">
        <img src="<?= ndasi_h((string)$post['hero_image']) ?>" alt="">
    </div>
    <?php endif; ?>
    <div class="inner-container article-inner">
        <div class="meta-row">
            <span class="category-tag"><?= ndasi_h(strtoupper((string)$post['category'])) ?></span>
            <span class="date-tag"><?= ndasi_h($post['published_at'] ? date('M j, Y', strtotime((string)$post['published_at'])) : '') ?></span>
        </div>
        <h1 class="article-title"><?= ndasi_h((string)$post['title']) ?></h1>
        <p class="article-byline">
            <img class="author-byline-photo" src="Salomon_Owona_author.png" alt="Salomon F. Owona" width="40" height="40">
            <span>
                <?= $lang === 'fr' ? 'Auteur' : 'Author' ?>:
                <a href="https://salomonowona.com" rel="author noopener noreferrer" target="_blank">Salomon F. Owona</a>
                <span class="byline-site">(<a href="https://salomonowona.com" target="_blank" rel="noopener noreferrer">salomonowona.com</a>)</span>
            </span>
        </p>
        <p class="article-dek"><?= ndasi_h((string)$post['excerpt']) ?></p>
        <p class="ai-disclosure" data-ai-disclosure="1" style="font-size:0.9rem;color:var(--text-secondary);margin:0 0 1.25rem;line-height:1.5;">
            <?= $lang === 'fr'
                ? 'Contenu éditorial préparé avec assistance d’outils d’IA ; faits produits et photos catalogue Ndasi. Relecture humaine avant publication.'
                : 'Editorial content prepared with AI assistance; product facts and catalogue photos are Ndasi’s. Human review before publication.' ?>
        </p>
        <div class="article-body">
            <?= $post['content_html'] /* trusted from our generator / dashboard */ ?>
        </div>
        <aside class="author-bio" aria-label="<?= $lang === 'fr' ? 'À propos de l\'auteur' : 'About the author' ?>">
            <img class="author-bio-photo" src="Salomon_Owona_author.png" alt="Salomon F. Owona" width="80" height="80">
            <div>
                <h2 class="author-bio-name">Salomon F. Owona</h2>
                <p class="author-bio-link"><a href="https://salomonowona.com" target="_blank" rel="noopener noreferrer">salomonowona.com</a></p>
                <p class="author-bio-text"><?= $lang === 'fr'
                    ? 'Entrepreneur et auteur — innovation, matériaux de construction et développement durable au Cameroun.'
                    : 'Entrepreneur and author — innovation, construction materials, and sustainable development in Cameroon.' ?></p>
            </div>
        </aside>
        <p class="back-link"><a href="<?= $lang === 'fr' ? 'blog-fr.php' : 'blog.php' ?>">← <?= $lang === 'fr' ? 'Retour au blog' : 'Back to blog' ?></a></p>
    </div>
</article>

<?= ndasi_footer($lang) ?>
<?= ndasi_page_scripts() ?>
<?php if ($heroVideo !== ''): ?>
<script src="hero-video.js" defer></script>
<?php endif; ?>
</body>
</html>

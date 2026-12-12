<?php
declare(strict_types=1);

header('Content-Type: application/xml; charset=UTF-8');

$base = 'https://ndasi.com';
$today = gmdate('Y-m-d');

$static = [
    ['loc' => '/', 'lastmod' => $today, 'priority' => '1.0'],
    ['loc' => '/index-fr.html', 'lastmod' => $today, 'priority' => '1.0'],
    ['loc' => '/about.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/about-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/products.html', 'lastmod' => $today, 'priority' => '0.9'],
    ['loc' => '/products-fr.html', 'lastmod' => $today, 'priority' => '0.9'],
    ['loc' => '/prices.html', 'lastmod' => $today, 'priority' => '0.9'],
    ['loc' => '/prices-fr.html', 'lastmod' => $today, 'priority' => '0.9'],
    ['loc' => '/calculator.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/calculator-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/production.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/production-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/cseb-blocks.html', 'lastmod' => $today, 'priority' => '0.9'],
    ['loc' => '/construction-tools.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-concrete.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-concrete-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-foundation.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-foundation-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-roof.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-roof-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-steel.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-steel-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-paint.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-paint-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-paving.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-paving-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-rainwater.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-rainwater-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-septic.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-septic-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-tiles.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-tiles-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-time.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-time-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-cseb.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-cseb-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-quote.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-quote-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-solar.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-solar-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-transport.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/construction-tools-transport-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/services.html', 'lastmod' => $today, 'priority' => '0.7'],
    ['loc' => '/services-fr.html', 'lastmod' => $today, 'priority' => '0.7'],
    ['loc' => '/future.html', 'lastmod' => $today, 'priority' => '0.6'],
    ['loc' => '/future-fr.html', 'lastmod' => $today, 'priority' => '0.6'],
    ['loc' => '/contact.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/contact-fr.html', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/blog.php', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/blog-fr.php', 'lastmod' => $today, 'priority' => '0.8'],
    ['loc' => '/llms.txt', 'lastmod' => $today, 'priority' => '0.3'],
    ['loc' => '/products.md', 'lastmod' => $today, 'priority' => '0.3'],
    ['loc' => '/products-fr.md', 'lastmod' => $today, 'priority' => '0.3'],
    ['loc' => '/about.md', 'lastmod' => $today, 'priority' => '0.3'],
    ['loc' => '/about-fr.md', 'lastmod' => $today, 'priority' => '0.3'],
    ['loc' => '/cseb-blocks.md', 'lastmod' => $today, 'priority' => '0.3'],
];

$posts = [];
try {
    require_once __DIR__ . '/ndasi_db.php';
    $pdo = ndasi_pdo();
    $stmt = $pdo->query(
        "SELECT slug, language, COALESCE(published_at, created_at) AS lm
         FROM blog_posts
         WHERE status = 'published'
         ORDER BY published_at DESC NULLS LAST
         LIMIT 200"
    );
    if ($stmt) {
        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $slug = (string)($row['slug'] ?? '');
            $lang = (string)($row['language'] ?? 'en');
            if ($slug === '') {
                continue;
            }
            $lm = $row['lm'] ? gmdate('Y-m-d', strtotime((string)$row['lm'])) : $today;
            $posts[] = [
                'loc' => '/post.php?slug=' . rawurlencode($slug) . '&lang=' . rawurlencode($lang),
                'lastmod' => $lm,
                'priority' => '0.7',
            ];
        }
    }
} catch (Throwable $e) {
    // Sitemap still useful without DB
}

echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
foreach (array_merge($static, $posts) as $u) {
    echo "  <url>\n";
    echo '    <loc>' . htmlspecialchars($base . $u['loc'], ENT_XML1) . "</loc>\n";
    echo '    <lastmod>' . htmlspecialchars($u['lastmod'], ENT_XML1) . "</lastmod>\n";
    echo '    <priority>' . htmlspecialchars($u['priority'], ENT_XML1) . "</priority>\n";
    echo "  </url>\n";
}
echo '</urlset>';

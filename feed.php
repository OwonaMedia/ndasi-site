<?php
declare(strict_types=1);
require_once __DIR__ . '/ndasi_db.php';

$lang = ($_GET['lang'] ?? 'en') === 'fr' ? 'fr' : 'en';
header('Content-Type: application/rss+xml; charset=utf-8');

try {
    $pdo = ndasi_pdo();
    $stmt = $pdo->prepare(
        "SELECT title, excerpt, slug, language, published_at
         FROM blog_posts
         WHERE status = 'published' AND language = ?
         ORDER BY published_at DESC NULLS LAST
         LIMIT 20"
    );
    $stmt->execute([$lang]);
    $posts = $stmt->fetchAll();
} catch (Throwable $e) {
    http_response_code(500);
    exit('Database unavailable');
}

$blogLink = $lang === 'fr' ? 'https://ndasi.com/blog-fr.php' : 'https://ndasi.com/blog.php';
$channelLang = $lang === 'fr' ? 'fr-cm' : 'en-cm';

echo '<?xml version="1.0" encoding="UTF-8"?>';
echo '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">';
echo '<channel>';
echo '<title>NDASI Blog (' . htmlspecialchars($lang, ENT_XML1) . ')</title>';
echo '<description>Construction materials and Cameroon building insights from NDASI</description>';
echo '<link>' . htmlspecialchars($blogLink, ENT_XML1) . '</link>';
echo '<atom:link href="https://ndasi.com/feed.php?lang=' . htmlspecialchars($lang, ENT_XML1) . '" rel="self" type="application/rss+xml" />';
echo '<language>' . htmlspecialchars($channelLang, ENT_XML1) . '</language>';
echo '<lastBuildDate>' . date('r') . '</lastBuildDate>';

foreach ($posts as $post) {
    $link = 'https://ndasi.com/post.php?slug=' . rawurlencode((string)$post['slug']) . '&amp;lang=' . htmlspecialchars((string)$post['language'], ENT_XML1);
    echo '<item>';
    echo '<title>' . htmlspecialchars((string)$post['title'], ENT_XML1 | ENT_QUOTES, 'UTF-8') . '</title>';
    echo '<description>' . htmlspecialchars((string)$post['excerpt'], ENT_XML1 | ENT_QUOTES, 'UTF-8') . '</description>';
    echo '<link>' . $link . '</link>';
    echo '<guid isPermaLink="true">' . $link . '</guid>';
    if (!empty($post['published_at'])) {
        echo '<pubDate>' . date('r', strtotime((string)$post['published_at'])) . '</pubDate>';
    }
    echo '</item>';
}
echo '</channel></rss>';

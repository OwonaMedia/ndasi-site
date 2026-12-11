<?php
// Aktualisiert Dashboard für neues Blog-System

function updateDashboardBlog() {
    echo "🔄 Aktualisiere Dashboard für neues Blog-System...\n\n";
    
    $dashboardFile = __DIR__ . '/dashboard.php';
    
    if (!file_exists($dashboardFile)) {
        echo "❌ Dashboard-Datei nicht gefunden\n";
        return;
    }
    
    $content = file_get_contents($dashboardFile);
    
    // Aktualisiere Blog-Links von .html zu /blog/
    $content = str_replace('https://ndasi.com/blog.html', 'https://ndasi.com/blog/', $content);
    $content = str_replace('https://ndasi.com/blog-fr.html', 'https://ndasi.com/blog/index-fr.html', $content);
    
    // Aktualisiere RSS Feed Link
    $content = str_replace('<link>https://ndasi.com/blog.html</link>', '<link>https://ndasi.com/blog/</link>', $content);
    
    // Aktualisiere Blog-Statistiken Pfade
    $content = str_replace('blog.html', 'blog/', $content);
    $content = str_replace('blog-fr.html', 'blog/index-fr.html', $content);
    
    // Aktualisiere API-Endpunkt Referenzen
    $content = str_replace('/generate_post.php', '/blog/generate_post.php', $content);
    
    file_put_contents($dashboardFile, $content);
    echo "✅ Dashboard aktualisiert\n";
    
    // Aktualisiere RSS Feed
    $rssFile = __DIR__ . '/feed.php';
    if (file_exists($rssFile)) {
        $rssContent = file_get_contents($rssFile);
        $rssContent = str_replace('https://ndasi.com/blog.html', 'https://ndasi.com/blog/', $rssContent);
        file_put_contents($rssFile, $rssContent);
        echo "✅ RSS Feed aktualisiert\n";
    }
    
    echo "\n🎉 Dashboard erfolgreich auf neues Blog-System aktualisiert!\n";
    echo "📊 Dashboard: https://ndasi.com/dashboard.php\n";
    echo "📰 RSS Feed: https://ndasi.com/feed.php\n";
}

updateDashboardBlog();
?>

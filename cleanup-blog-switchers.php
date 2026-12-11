<?php
// Bereinigt doppelte Sprachwechsler im Blog

function cleanupBlogSwitchers() {
    echo "🧹 Bereinige Blog-Sprachwechsler...\n\n";
    
    $blogDir = __DIR__ . '/blog';
    
    if (!is_dir($blogDir)) {
        echo "❌ Blog-Verzeichnis nicht gefunden\n";
        return;
    }
    
    $files = ['index.html', 'index-fr.html', 'test-post-mit-neuem-ndasi-design.html', 'test-post-avec-nouveau-design-ndasi.html'];
    
    foreach ($files as $file) {
        if (file_exists($blogDir . '/' . $file)) {
            $content = file_get_contents($blogDir . '/' . $file);
            
            // Entferne doppelte Sprachwechsler
            $content = preg_replace('/<div class="language-switcher">[\s\S]*?<\/div>\s*<div class="language-switcher">[\s\S]*?<\/div>/', '', $content);
            
            // Stelle sicher, dass nur ein korrekter Sprachwechsler vorhanden ist
            if (strpos($content, 'language-switcher') === false) {
                $langSwitcher = '<div class="language-switcher">
        <a href="index.html" class="lang-btn active" title="English">EN</a>
        <a href="index-fr.html" class="lang-btn" title="Français">FR</a>
    </div>';
                
                $content = str_replace('<body>', '<body>' . $langSwitcher, $content);
            }
            
            file_put_contents($blogDir . '/' . $file, $content);
            echo "✅ {$file} bereinigt\n";
        }
    }
    
    echo "\n🎉 Blog-Sprachwechsler bereinigt!\n";
}

cleanupBlogSwitchers();
?>

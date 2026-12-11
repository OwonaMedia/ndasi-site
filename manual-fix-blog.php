<?php
// Manuell korrigiert Blog-Sprachwechsler

function manualFixBlog() {
    echo "🔧 Manuell korrigiere Blog-Sprachwechsler...\n\n";
    
    $blogDir = __DIR__ . '/blog';
    
    // Korrigiere index.html - entferne doppelten Sprachwechsler
    $indexContent = file_get_contents($blogDir . '/index.html');
    
    // Entferne den ersten Sprachwechsler (der falsche)
    $indexContent = preg_replace('/<div class="language-switcher">[\s\S]*?<\/div>\s*<div class="language-switcher">[\s\S]*?<\/div>/', '<div class="language-switcher">
        <a href="index.html" class="lang-btn active" title="English">EN</a>
        <a href="index-fr.html" class="lang-btn" title="Français">FR</a>
    </div>', $indexContent);
    
    file_put_contents($blogDir . '/index.html', $indexContent);
    echo "✅ Englische Blog-Index korrigiert\n";
    
    echo "\n🎉 Blog-Sprachwechsler manuell korrigiert!\n";
    echo "🇬🇧 EN: https://ndasi.com/blog/ (zeigt EN aktiv)\n";
    echo "🇫🇷 FR: https://ndasi.com/blog/index-fr.html (zeigt FR aktiv)\n";
}

manualFixBlog();
?>

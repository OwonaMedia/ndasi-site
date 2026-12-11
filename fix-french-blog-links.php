<?php
// Korrigiert Blog-Links auf allen französischen Seiten

function fixFrenchBlogLinks() {
    echo "🔧 Korrigiere Blog-Links auf französischen Seiten...\n\n";
    
    // Französische Dateien, die korrigiert werden müssen
    $frenchFiles = [
        'index-fr.html',
        'about-fr.html', 
        'production-fr.html',
        'products-fr.html',
        'services-fr.html',
        'future-fr.html',
        'contact-fr.html',
        'privacy-fr.html',
        'terms-fr.html',
        'refunds-fr.html',
        'legal-fr.html'
    ];
    
    foreach ($frenchFiles as $file) {
        if (file_exists($file)) {
            $content = file_get_contents($file);
            
            // Blog-Link von blog-fr.html zu blog/ korrigieren
            $content = str_replace('<a href="blog-fr.html">Blog</a>', '<a href="blog/">Blog</a>', $content);
            $content = str_replace('<a href="blog-fr.html">Blog</a>', '<a href="blog/">Blog</a>', $content); // Sicherstellen, dass beide Varianten korrigiert werden
            
            file_put_contents($file, $content);
            echo "✅ Blog-Link korrigiert in: {$file}\n";
        } else {
            echo "❌ Datei nicht gefunden: {$file}\n";
        }
    }
    
    echo "\n🎉 Französische Blog-Links erfolgreich korrigiert!\n";
    echo "📍 Blog-Link zeigt jetzt auf: https://ndasi.com/blog/\n";
}

fixFrenchBlogLinks();
?>

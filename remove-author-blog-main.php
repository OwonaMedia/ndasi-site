<?php
// Entfernt Autor-Informationen von der Blog-Hauptseite

function removeAuthorFromBlogMain() {
    echo "🗑️ Entferne Autor-Informationen von Blog-Hauptseite...\n\n";
    
    if (file_exists('blog.html')) {
        $content = file_get_contents('blog.html');
        
        // 1. Entferne Autor-Name aus Blog-Karten-Meta
        $content = preg_replace(
            '/<span><i class="fas fa-user"><\/i> Salomon F\. Owona<\/span>/',
            '',
            $content
        );
        
        // 2. Entferne komplette About Author Sidebar-Sektion
        $content = preg_replace(
            '/<div[^>]*>\s*<h3[^>]*>About Author<\/h3>\s*<div[^>]*>[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/',
            '</div>',
            $content
        );
        
        // 3. Bereinige leere post-meta divs (falls nur noch Datum übrig)
        $content = preg_replace(
            '/<div class="post-meta">\s*<span[^>]*><i[^>]*><\/i> [^<]*<\/span>\s*<\/div>/',
            '<div class="post-meta">
                                <span><i class="fas fa-clock"></i> Jan 4, 2026</span>
                            </div>',
            $content
        );
        
        file_put_contents('blog.html', $content);
        echo "✅ Autor-Informationen von Blog-Hauptseite entfernt\n";
    }
    
    echo "\n🎉 Bereinigung abgeschlossen!\n";
}

removeAuthorFromBlogMain();
?>

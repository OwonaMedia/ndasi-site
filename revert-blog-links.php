<?php
// Setzt Blog-Links zurück zu den ursprünglichen URLs mit Doppelpunkt

function revertBlogLinks() {
    echo "🔄 Setze Blog-Links zurück zu ursprünglichen URLs...\n\n";
    
    // Korrigiere blog.html zurück
    if (file_exists('blog.html')) {
        $content = file_get_contents('blog.html');
        
        // Setze URLs zurück zu ursprünglichen mit Doppelpunkt
        $content = str_replace(
            "sustainable-building-materials-a-cameroon-perspective.html",
            "sustainable-building-materials:-a-cameroon-perspective.html",
            $content
        );
        
        $content = str_replace(
            "the-future-of-construction-ai-powered-building-design.html",
            "the-future-of-construction:-ai-powered-building-design.html",
            $content
        );
        
        file_put_contents('blog.html', $content);
        echo "✅ blog.html Links zurückgesetzt\n";
    }
    
    echo "\n🎉 Blog-Links zurückgesetzt!\n";
}

revertBlogLinks();
?>

<?php
// Entfernt Duplikate aus Blog-Karten

function removeDuplicateCards() {
    echo "🧹 Entferne Duplikate aus Blog-Karten...\n\n";
    
    // Korrigiere blog.html
    if (file_exists('blog.html')) {
        $content = file_get_contents('blog.html');
        
        // Finde die Blog-Posts-Grid und behalte nur eindeutige Karten
        preg_match('/<!-- Blog Posts Grid -->\s*<div class="blog-posts-grid" id="blogPostsGrid">(.*?)<\/div>/s', $content, $matches);
        
        if (isset($matches[1])) {
            $gridContent = $matches[1];
            
            // Zerlege in einzelne Karten
            preg_match_all('/<div class="blog-post-card[^>]*>.*?<\/div>\s*<\/div>/s', $gridContent, $cardMatches);
            
            if (!empty($cardMatches[0])) {
                $cards = $cardMatches[0];
                
                // Entferne Duplikate basierend auf onclick-URLs
                $uniqueCards = [];
                $seenUrls = [];
                
                foreach ($cards as $card) {
                    // Extrahiere URL aus onclick
                    if (preg_match('/onclick="window\.location\.href=\'([^\'"]+)\'"/', $card, $urlMatch)) {
                        $url = $urlMatch[1];
                        if (!in_array($url, $seenUrls)) {
                            $uniqueCards[] = $card;
                            $seenUrls[] = $url;
                        }
                    }
                }
                
                // Erstelle neue Grid mit eindeutigen Karten
                $newGridContent = "\n                " . implode("\n                ", $uniqueCards) . "\n                ";
                
                $newGrid = '<!-- Blog Posts Grid -->
                <div class="blog-posts-grid" id="blogPostsGrid">' . $newGridContent . '
                </div>';
                
                $content = preg_replace('/<!-- Blog Posts Grid -->\s*<div class="blog-posts-grid" id="blogPostsGrid">(.*?)<\/div>/s', $newGrid, $content);
                
                file_put_contents('blog.html', $content);
                echo "✅ " . count($uniqueCards) . " eindeutige Karten in blog.html\n";
            }
        }
    }
    
    echo "\n🎉 Duplikate entfernt!\n";
}

removeDuplicateCards();
?>

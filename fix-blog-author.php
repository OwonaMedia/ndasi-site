<?php
// Korrigiert Autor-Informationen in Blog-Artikeln

function fixBlogArticlesAuthor() {
    echo "🔧 Korrigiere Autor-Informationen in Blog-Artikeln...\n\n";
    
    $blogFiles = [
        'digital-transformation-in-cameroonian-businesses.html',
        'rural-housing-solutions-for-cameroons-growing-population.html', 
        'sustainable-building-materials:-a-cameroon-perspective.html',
        'the-future-of-construction:-ai-powered-building-design.html',
        'the-evolution-of-music-technology-in-cameroon.html',
        'lintelligence-artificielle-dans-la-conception-architecturale-fr.html',
        'matériaux-de-construction-durables-au-cameroun-fr.html'
    ];
    
    foreach ($blogFiles as $file) {
        if (file_exists($file)) {
            $content = file_get_contents($file);
            
            // Bestimme Sprache und entsprechende Berufsbezeichnung
            $isFrench = strpos($file, '-fr.html') !== false;
            $authorTitle = $isFrench ? 
                'Entrepreneur, Vibe-Coder & Musicien' : 
                'Entrepreneur, Vibe-Coder & Musician';
            
            // Korrigiere leere h3 und p Tags in author-bio
            $content = preg_replace(
                '/<h3 style="margin: 0 0 5px 0; color: var\(--text-primary\);"><\/h3>/',
                '<h3 style="margin: 0 0 5px 0; color: var(--text-primary);">Salomon F. Owona</h3>',
                $content
            );
            
            $content = preg_replace(
                '/<p style="margin: 0; color: var\(--text-secondary\); font-style: italic;"><\/p>/',
                '<p style="margin: 0; color: var(--text-secondary); font-style: italic;">' . $authorTitle . '</p>',
                $content
            );
            
            file_put_contents($file, $content);
            echo "✅ Autor-Info korrigiert in: {$file}\n";
        } else {
            echo "❌ Datei nicht gefunden: {$file}\n";
        }
    }
    
    echo "\n🎉 Alle Blog-Artikel-Autor-Infos korrigiert!\n";
}

fixBlogArticlesAuthor();
?>

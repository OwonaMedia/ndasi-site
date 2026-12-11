<?php
// Einfache Korrektur aller Blog-Bilder

function fixBlogImagesSimple() {
    $files = [
        'digital-transformation-in-cameroonian-businesses.html' => 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop&q=80',
        'rural-housing-solutions-for-cameroons-growing-population.html' => 'https://images.unsplash.com/photo-1503387837-b154d5074bd2?w=800&h=400&fit=crop&q=80',
        'sustainable-building-materials:-a-cameroon-perspective.html' => 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=800&h=400&fit=crop&q=80',
        'the-future-of-construction:-ai-powered-building-design.html' => 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=400&fit=crop&q=80',
        'the-evolution-of-music-technology-in-cameroon.html' => 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop&q=80',
        'lintelligence-artificielle-dans-la-conception-architecturale-fr.html' => 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=400&fit=crop&q=80',
        'matériaux-de-construction-durables-au-cameroun-fr.html' => 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=800&h=400&fit=crop&q=80'
    ];
    
    echo "🖼️ Korrigiere Bilder in Blog-Artikeln...\n\n";
    
    foreach ($files as $fileName => $imageUrl) {
        if (file_exists($fileName)) {
            $content = file_get_contents($fileName);
            
            // Ersetze das gesamte blog-image div
            $newImageDiv = '<div class="blog-image" style="height: 300px; background-image: url(\'' . $imageUrl . '\'); background-size: cover; background-position: center; border-radius: 12px; margin-bottom: 30px;"></div>';
            
            // Verwende einen einfacheren Ansatz - ersetze alles zwischen den Tags
            $content = preg_replace(
                '/<div class="blog-image"[^>]*>[\s\S]*?<\/div>/',
                $newImageDiv,
                $content
            );
            
            file_put_contents($fileName, $content);
            echo "✅ Bild korrigiert: {$fileName}\n";
        } else {
            echo "❌ Datei nicht gefunden: {$fileName}\n";
        }
    }
    
    echo "\n🎉 Alle Blog-Bilder korrigiert!\n";
}

fixBlogImagesSimple();
?>

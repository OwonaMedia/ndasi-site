<?php
// Korrigiert spezifisch die Digital Transformation Karte

function fixDigitalTransformation() {
    echo "🔧 Korrigiere Digital Transformation Karte...\n\n";
    
    if (file_exists('blog.html')) {
        $content = file_get_contents('blog.html');
        
        // Suche nach der Digital Transformation Karte ohne Bild
        $pattern = '/<div class="blog-post-card" data-category="new_technology" onclick="window\.location\.href=\'digital-transformation-in-cameroonian-businesses\.html\'">(.*?)<\/div>/s';
        
        if (preg_match($pattern, $content, $matches)) {
            $oldCard = $matches[0];
            
            // Erstelle die korrigierte Karte mit Bild
            $newCard = '<div class="blog-post-card" data-category="new_technology" onclick="window.location.href=\'digital-transformation-in-cameroonian-businesses.html\'">
                        <div class="post-image" style="background-image: url(\'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=240&fit=crop&q=80\'); background-size: cover; background-position: center;">
                        </div>
                        <div class="post-content">
                            <span class="post-category">New technology</span>
                            <h3 class="post-title">Digital Transformation in Cameroonian Businesses</h3>
                            <p class="post-excerpt">How Cameroonian businesses are embracing digital transformation to drive growth and innovation in the modern economy.</p>
                            <div class="post-meta">
                                <span><i class="fas fa-user"></i> Salomon F. Owona</span>
                                <span><i class="fas fa-clock"></i> Jan 4, 2026</span>
                            </div>
                        </div>
                    </div>';
            
            $content = str_replace($oldCard, $newCard, $content);
            file_put_contents('blog.html', $content);
            
            echo "✅ Digital Transformation Karte korrigiert mit Bild\n";
        } else {
            echo "❌ Digital Transformation Karte nicht gefunden\n";
        }
    }
    
    echo "\n🎉 Korrektur abgeschlossen!\n";
}

fixDigitalTransformation();
?>

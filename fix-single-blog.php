<?php
// Korrigiert Bild in einem einzelnen Blog-Artikel

function fixSingleBlogImage() {
    $fileName = 'digital-transformation-in-cameroonian-businesses.html';
    
    if (file_exists($fileName)) {
        $content = file_get_contents($fileName);
        
        // Ersetze das blog-image div mit echtem Bild
        $oldImage = '<div class="blog-image" style="height: 300px; background: linear-gradient(135deg, #764ba2 0%, #5a6fd8 100%); display: flex; align-items: center; justify-content: center; border-radius: 12px; margin-bottom: 30px;">
                    <i class="fas fa-robot" style="font-size: 4rem; color: white; opacity: 0.8;"></i>
                </div>';
        
        $newImage = '<div class="blog-image" style="height: 300px; background-image: url(\'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop&q=80\'); background-size: cover; background-position: center; border-radius: 12px; margin-bottom: 30px;">
                </div>';
        
        $content = str_replace($oldImage, $newImage, $content);
        
        file_put_contents($fileName, $content);
        echo "✅ Bild in {$fileName} korrigiert!\n";
    } else {
        echo "❌ Datei {$fileName} nicht gefunden!\n";
    }
}

fixSingleBlogImage();
?>

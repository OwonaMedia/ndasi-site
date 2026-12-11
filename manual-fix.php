<?php
// Manuelle Korrektur der Blog-Seite

function manualFix() {
    echo "🔧 Manuelle Blog-Korrektur...\n\n";
    
    if (file_exists('blog.html')) {
        $content = file_get_contents('blog.html');
        
        // Entferne alle blog-post-card Elemente
        $content = preg_replace('/<div class="blog-post-card[^>]*>.*?<\/div>\s*<\/div>/s', '', $content);
        
        // Füge die perfekten 5 Karten ein
        $cardsHtml = '
                    <div class="blog-post-card" data-category="construction" onclick="window.location.href=\'rural-housing-solutions-for-cameroons-growing-population.html\'">
                        <div class="post-image" style="background-image: url(\'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=240&fit=crop&q=80\'); background-size: cover; background-position: center;">
                        </div>
                        <div class="post-content">
                            <span class="post-category">Construction</span>
                            <h3 class="post-title">Rural Housing Solutions for Cameroon\'s Growing Population</h3>
                            <p class="post-excerpt">Innovative housing solutions for Cameroon\'s rural communities combining traditional knowledge with modern technology.</p>
                            <div class="post-meta">
                                <span><i class="fas fa-user"></i> Salomon F. Owona</span>
                                <span><i class="fas fa-clock"></i> Jan 4, 2026</span>
                            </div>
                        </div>
                    </div>
                    <div class="blog-post-card" data-category="new_technology" onclick="window.location.href=\'digital-transformation-in-cameroonian-businesses.html\'">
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
                    </div>
                    <div class="blog-post-card" data-category="sustainability" onclick="window.location.href=\'sustainable-building-materials:-a-cameroon-perspective.html\'">
                        <div class="post-image" style="background-image: url(\'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=400&h=240&fit=crop&q=80\'); background-size: cover; background-position: center;">
                        </div>
                        <div class="post-content">
                            <span class="post-category">Sustainability</span>
                            <h3 class="post-title">Sustainable Building Materials: A Cameroon Perspective</h3>
                            <p class="post-excerpt">Exploring sustainable building materials available in Cameroon and their role in creating environmentally responsible construction.</p>
                            <div class="post-meta">
                                <span><i class="fas fa-user"></i> Salomon F. Owona</span>
                                <span><i class="fas fa-clock"></i> Jan 4, 2026</span>
                            </div>
                        </div>
                    </div>
                    <div class="blog-post-card" data-category="new_technology" onclick="window.location.href=\'the-future-of-construction:-ai-powered-building-design.html\'">
                        <div class="post-image" style="background-image: url(\'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=240&fit=crop&q=80\'); background-size: cover; background-position: center;">
                        </div>
                        <div class="post-content">
                            <span class="post-category">New technology</span>
                            <h3 class="post-title">The Future of Construction: AI-Powered Building Design</h3>
                            <p class="post-excerpt">Discover how Artificial Intelligence is transforming construction design and project management in Cameroon and beyond.</p>
                            <div class="post-meta">
                                <span><i class="fas fa-user"></i> Salomon F. Owona</span>
                                <span><i class="fas fa-clock"></i> Jan 4, 2026</span>
                            </div>
                        </div>
                    </div>
                    <div class="blog-post-card" data-category="music_trends" onclick="window.location.href=\'the-evolution-of-music-technology-in-cameroon.html\'">
                        <div class="post-image" style="background-image: url(\'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=240&fit=crop&q=80\'); background-size: cover; background-position: center;">
                        </div>
                        <div class="post-content">
                            <span class="post-category">Music trends</span>
                            <h3 class="post-title">The Evolution of Music Technology in Cameroon</h3>
                            <p class="post-excerpt">How technology is transforming music creation, distribution, and consumption in Cameroon\'s vibrant music scene.</p>
                            <div class="post-meta">
                                <span><i class="fas fa-user"></i> Salomon F. Owona</span>
                                <span><i class="fas fa-clock"></i> Jan 4, 2026</span>
                            </div>
                        </div>
                    </div>';
        
        // Finde die Blog Posts Grid und füge die Karten ein
        $gridPattern = '/(<!-- Blog Posts Grid -->\s*<div class="blog-posts-grid" id="blogPostsGrid">)/s';
        $replacement = '$1' . $cardsHtml;
        
        $content = preg_replace($gridPattern, $replacement, $content);
        
        file_put_contents('blog.html', $content);
        echo "✅ Blog-Seite manuell korrigiert mit 5 perfekten Karten\n";
    }
    
    echo "\n🎉 Manuelle Korrektur abgeschlossen!\n";
}

manualFix();
?>

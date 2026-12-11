<?php
// Komplette mobile Optimierung für Blog-Seiten

function optimizeBlogForMobile() {
    echo "📱 Optimiere Blog für mobile Geräte...\n\n";
    
    // Optimiere Blog-Hauptseite
    if (file_exists('blog.html')) {
        $content = file_get_contents('blog.html');
        
        // Erweitere mobile CSS-Regeln
        $mobileCss = '
        /* Mobile Navigation */
        @media (max-width: 768px) {
            .nav-links {
                position: fixed;
                top: 70px;
                left: -100%;
                width: 100%;
                height: calc(100vh - 70px);
                background: var(--primary-color);
                flex-direction: column;
                justify-content: flex-start;
                align-items: center;
                padding-top: 50px;
                transition: left 0.3s ease;
                z-index: 999;
                gap: 2rem;
            }
            
            .nav-links.active {
                left: 0;
            }
            
            .nav-links a {
                font-size: 1.2rem;
                padding: 15px 30px;
                width: 200px;
                text-align: center;
                border-radius: 10px;
                margin: 5px 0;
                background: rgba(255, 255, 255, 0.1);
                transition: all 0.3s ease;
            }
            
            .nav-links a:hover {
                background: rgba(255, 255, 255, 0.2);
                transform: scale(1.05);
            }
            
            .mobile-menu-btn {
                display: block !important;
                background: transparent;
                border: none;
                color: white;
                font-size: 1.5rem;
                cursor: pointer;
                padding: 10px;
                border-radius: 5px;
                transition: background 0.3s ease;
            }
            
            .mobile-menu-btn:hover {
                background: rgba(255, 255, 255, 0.1);
            }
            
            .blog-posts-grid {
                grid-template-columns: 1fr;
                gap: 20px;
                padding: 0 10px;
            }
            
            .blog-post-card {
                margin: 0 auto;
                max-width: 100%;
            }
            
            .post-content {
                padding: 20px;
            }
            
            .post-title {
                font-size: 1.2rem;
            }
            
            .featured-post {
                margin: -20px auto 40px;
            }
            
            .featured-overlay {
                padding: 30px 20px 20px;
            }
            
            .blog-filters {
                flex-direction: column;
                align-items: center;
                gap: 10px;
                padding: 0 10px;
            }
            
            .filter-btn {
                width: 100%;
                max-width: 280px;
                padding: 12px 20px;
                font-size: 0.9rem;
            }
            
            .container {
                padding: 0 15px;
            }
            
            /* Mobile Sidebar Layout */
            .container > div {
                display: block !important;
                grid-template-columns: none !important;
            }
            
            .container > div > div:first-child {
                order: 1;
            }
            
            .container > div > div:last-child {
                order: 2;
                margin-top: 40px;
            }
        }

        @media (max-width: 480px) {
            .blog-hero {
                padding: 40px 0 30px;
            }
            
            .blog-hero h1 {
                font-size: 1.8rem;
                line-height: 1.2;
            }
            
            .blog-hero p {
                font-size: 1rem;
                line-height: 1.4;
            }
            
            .featured-image {
                height: 250px;
            }
            
            .featured-overlay h2 {
                font-size: 1.4rem;
            }
            
            .post-image {
                height: 200px;
            }
            
            .post-title {
                font-size: 1.1rem;
            }
            
            .post-excerpt {
                font-size: 0.9rem;
                line-height: 1.5;
            }
            
            .sidebar-title {
                font-size: 1.2rem;
            }
            
            .author-bio {
                padding: 20px;
            }
            
            .author-bio h4 {
                font-size: 1rem;
            }
            
            .author-bio p {
                font-size: 0.85rem;
            }
        }

        @media (max-width: 360px) {
            .blog-hero h1 {
                font-size: 1.5rem;
            }
            
            .nav-links a {
                font-size: 1rem;
                padding: 12px 20px;
                width: 180px;
            }
            
            .post-content {
                padding: 15px;
            }
            
            .featured-overlay {
                padding: 20px 15px 15px;
            }
            
            .filter-btn {
                max-width: 240px;
                padding: 10px 15px;
                font-size: 0.85rem;
            }
        }
        
        /* Mobile Menu Toggle */
        .mobile-menu-toggle {
            display: none;
        }
        
        @media (max-width: 768px) {
            .mobile-menu-toggle {
                display: block;
            }
        }';
        
        // Füge mobile CSS vor dem schließenden </style> ein
        $content = str_replace('    </style>', $mobileCss . "\n    </style>", $content);
        
        // Füge Mobile-Menü-Button hinzu
        $mobileMenuBtn = '<button class="mobile-menu-btn mobile-menu-toggle" onclick="toggleMobileMenu()">☰</button>';
        $content = str_replace('<div class="language-switcher">', $mobileMenuBtn . '<div class="language-switcher">', $content);
        
        // Füge Mobile-Menu-JavaScript hinzu
        $mobileJs = '
        // Mobile Menu Functionality
        function toggleMobileMenu() {
            const navLinks = document.querySelector(".nav-links");
            navLinks.classList.toggle("active");
        }
        
        // Close mobile menu when clicking outside
        document.addEventListener("click", function(event) {
            const navLinks = document.querySelector(".nav-links");
            const mobileBtn = document.querySelector(".mobile-menu-btn");
            
            if (!navLinks.contains(event.target) && !mobileBtn.contains(event.target)) {
                navLinks.classList.remove("active");
            }
        });';
        
        $content = str_replace('        });', '        });
        
        ' . $mobileJs, $content);
        
        file_put_contents('blog.html', $content);
        echo "✅ Blog-Hauptseite mobil-optimiert\n";
    }
    
    // Optimiere alle Blog-Artikel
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
            
            // Füge mobile CSS hinzu
            $articleMobileCss = '
        @media (max-width: 768px) {
            .nav-links {
                position: fixed;
                top: 70px;
                left: -100%;
                width: 100%;
                height: calc(100vh - 70px);
                background: var(--primary-color);
                flex-direction: column;
                justify-content: flex-start;
                align-items: center;
                padding-top: 50px;
                transition: left 0.3s ease;
                z-index: 999;
                gap: 2rem;
            }
            
            .nav-links.active {
                left: 0;
            }
            
            .nav-links a {
                font-size: 1.2rem;
                padding: 15px 30px;
                width: 200px;
                text-align: center;
                border-radius: 10px;
                margin: 5px 0;
                background: rgba(255, 255, 255, 0.1);
                transition: all 0.3s ease;
            }
            
            .nav-links a:hover {
                background: rgba(255, 255, 255, 0.2);
                transform: scale(1.05);
            }
            
            .mobile-menu-btn {
                display: block !important;
                background: transparent;
                border: none;
                color: white;
                font-size: 1.5rem;
                cursor: pointer;
                padding: 10px;
                border-radius: 5px;
                transition: background 0.3s ease;
            }
            
            .mobile-menu-btn:hover {
                background: rgba(255, 255, 255, 0.1);
            }
            
            .blog-image {
                height: 250px !important;
                margin-bottom: 20px;
            }
            
            .blog-content {
                font-size: 1rem;
                line-height: 1.6;
                padding: 0 10px;
            }
            
            .author-bio {
                padding: 20px;
                margin-top: 30px;
            }
            
            .author-bio h3 {
                font-size: 1.2rem;
            }
            
            .page-hero {
                padding-top: 100px !important;
                padding-bottom: 30px !important;
            }
            
            .page-headline {
                font-size: 1.8rem !important;
                line-height: 1.2;
            }
            
            .container {
                padding: 0 15px;
            }
        }

        @media (max-width: 480px) {
            .page-headline {
                font-size: 1.5rem !important;
            }
            
            .blog-content {
                font-size: 0.95rem;
                padding: 0 5px;
            }
            
            .blog-image {
                height: 200px !important;
            }
            
            .nav-links a {
                font-size: 1rem;
                padding: 12px 20px;
                width: 180px;
            }
        }';
            
            // Füge mobile CSS ein
            $content = str_replace('    </style>', $articleMobileCss . "\n    </style>", $content);
            
            // Füge Mobile-Menü-Button hinzu
            $mobileMenuBtn = '<button class="mobile-menu-btn" onclick="toggleMobileMenu()" style="display: none; background: transparent; border: none; color: white; font-size: 1.5rem; cursor: pointer; padding: 10px; border-radius: 5px; transition: background 0.3s ease;">☰</button>';
            $content = str_replace('<div class="language-switcher">', $mobileMenuBtn . '<div class="language-switcher">', $content);
            
            // Füge Mobile-JS hinzu
            $mobileJs = '
        function toggleMobileMenu() {
            const navLinks = document.querySelector(".nav-links");
            navLinks.classList.toggle("active");
        }
        
        document.addEventListener("click", function(event) {
            const navLinks = document.querySelector(".nav-links");
            const mobileBtn = document.querySelector(".mobile-menu-btn");
            
            if (!navLinks.contains(event.target) && !mobileBtn.contains(event.target)) {
                navLinks.classList.remove("active");
            }
        });';
            
            $content = str_replace('    </script>', $mobileJs . "\n    </script>", $content);
            
            file_put_contents($file, $content);
            echo "✅ {$file} mobil-optimiert\n";
        }
    }
    
    echo "\n🎉 Alle Blog-Seiten vollständig mobil-optimiert!\n";
}

optimizeBlogForMobile();
?>

<?php
// Korrigiert mobile Optimierung für Blog-Artikel

function fixMobileArticles() {
    echo "📱 Korrigiere mobile Optimierung für Blog-Artikel...\n\n";
    
    $blogFiles = [
        'digital-transformation-in-cameroonian-businesses.html',
        'rural-housing-solutions-for-cameroons-growing-population.html',
        'sustainable-building-materials:-a-cameroon-perspective.html',
        'the-future-of-construction:-ai-powered-building-design.html',
        'the-evolution-of-music-technology-in-cameroon.html',
        'lintelligence-artificielle-dans-la-conception-architecturale-fr.html',
        'matériaux-de-construction-durables-au-cameroun-fr.html'
    ];
    
    $mobileCss = '
        @media (max-width: 768px) {
            header {
                padding: 1rem 0;
            }
            
            .nav-links {
                position: fixed;
                top: 70px;
                left: -100%;
                width: 100%;
                height: calc(100vh - 70px);
                background: #2c3e50;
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
                width: 250px;
                text-align: center;
                border-radius: 10px;
                margin: 5px 0;
                background: rgba(255, 255, 255, 0.1);
                transition: all 0.3s ease;
                color: white;
                text-decoration: none;
                display: block;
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
                margin-right: 10px;
            }
            
            .mobile-menu-btn:hover {
                background: rgba(255, 255, 255, 0.1);
            }
            
            .page-hero {
                padding-top: 100px !important;
                padding-bottom: 40px !important;
            }
            
            .page-headline {
                font-size: 2rem !important;
                line-height: 1.2;
                margin-bottom: 1rem;
            }
            
            .blog-image {
                height: 250px !important;
                margin-bottom: 20px;
            }
            
            .blog-content {
                font-size: 1rem;
                line-height: 1.6;
                padding: 0 15px;
            }
            
            .blog-content p {
                margin-bottom: 1rem;
            }
            
            .author-bio {
                padding: 20px;
                margin-top: 30px;
                flex-direction: column;
                text-align: center;
            }
            
            .author-bio img {
                width: 80px;
                height: 80px;
                margin-bottom: 15px;
            }
            
            .author-bio div {
                text-align: center;
            }
            
            .author-bio h3 {
                font-size: 1.2rem;
                margin-bottom: 5px;
            }
            
            .author-bio p {
                font-size: 0.9rem;
            }
            
            .container {
                padding: 0 15px;
            }
        }

        @media (max-width: 480px) {
            .page-headline {
                font-size: 1.6rem !important;
            }
            
            .blog-content {
                font-size: 0.95rem;
                padding: 0 10px;
            }
            
            .blog-image {
                height: 200px !important;
            }
            
            .nav-links a {
                font-size: 1rem;
                padding: 12px 20px;
                width: 220px;
            }
            
            .author-bio {
                padding: 15px;
            }
        }';
    
    $mobileMenuBtn = '<button class="mobile-menu-btn" onclick="toggleMobileMenu()" style="display: none;">☰</button>';
    $mobileJs = '
        function toggleMobileMenu() {
            const navLinks = document.querySelector(".nav-links");
            navLinks.classList.toggle("active");
        }
        
        // Close menu when clicking outside
        document.addEventListener("click", function(event) {
            const navLinks = document.querySelector(".nav-links");
            const mobileBtn = document.querySelector(".mobile-menu-btn");
            
            if (navLinks && mobileBtn && !navLinks.contains(event.target) && !mobileBtn.contains(event.target)) {
                navLinks.classList.remove("active");
            }
        });
        
        // Mobile menu visibility
        function updateMobileMenu() {
            const mobileBtn = document.querySelector(".mobile-menu-btn");
            if (window.innerWidth <= 768) {
                mobileBtn.style.display = "block";
            } else {
                mobileBtn.style.display = "none";
                document.querySelector(".nav-links").classList.remove("active");
            }
        }
        
        window.addEventListener("resize", updateMobileMenu);
        updateMobileMenu();';
    
    foreach ($blogFiles as $file) {
        if (file_exists($file)) {
            $content = file_get_contents($file);
            
            // Entferne alte mobile CSS falls vorhanden
            $content = preg_replace('/@media \(max-width: 768px\)\s*{[^}]*}/s', '', $content);
            $content = preg_replace('/@media \(max-width: 480px\)\s*{[^}]*}/s', '', $content);
            
            // Füge neue mobile CSS hinzu
            $content = str_replace('    </style>', $mobileCss . "\n    </style>", $content);
            
            // Füge Mobile-Menü-Button hinzu (falls nicht vorhanden)
            if (strpos($content, 'mobile-menu-btn') === false) {
                $content = str_replace('<div class="language-switcher">', $mobileMenuBtn . '<div class="language-switcher">', $content);
            }
            
            // Füge Mobile-JS hinzu (falls nicht vorhanden)
            if (strpos($content, 'toggleMobileMenu') === false) {
                $content = str_replace('    </script>', $mobileJs . "\n    </script>", $content);
            }
            
            file_put_contents($file, $content);
            echo "✅ {$file} mobil-optimiert\n";
        } else {
            echo "❌ {$file} nicht gefunden\n";
        }
    }
    
    echo "\n🎉 Alle Blog-Artikel mobil-optimiert!\n";
}

fixMobileArticles();
?>

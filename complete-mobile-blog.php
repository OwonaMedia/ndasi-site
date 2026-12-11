<?php
// Komplette mobile Optimierung für alle Blog-Seiten

function createMobileOptimizedBlog() {
    echo "📱 Erstelle vollständig mobile Blog-Seiten...\n\n";
    
    // Erstelle mobile Blog-Hauptseite
    $mobileBlogHtml = '<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Blog - NDASI</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        :root {
            --primary-color: #2c3e50;
            --secondary-color: #34495e;
            --accent-color: #3498db;
            --success-color: #27ae60;
            --warning-color: #f39c12;
            --info-color: #17a2b8;
            --light-color: #ecf0f1;
            --dark-color: #2c3e50;
            --muted-color: #6c757d;
            --white: #ffffff;
            --text-primary: #2c3e50;
            --text-secondary: #6c757d;
            --text-light: #adb5bd;
            --border-color: #e9ecef;
            --shadow: 0 2px 4px rgba(0,0,0,0.1);
            --shadow-lg: 0 10px 30px rgba(0,0,0,0.1);
            --radius: 12px;
            --radius-lg: 16px;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: \'Inter\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif;
            line-height: 1.6;
            color: var(--text-primary);
            background-color: #fafbfc;
        }

        header {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            background: var(--primary-color);
            padding: 1rem 0;
            z-index: 10000;
            box-shadow: var(--shadow);
            height: 70px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 20px;
        }

        .nav-links {
            display: flex;
            gap: 2rem;
            align-items: center;
        }

        .nav-links a {
            color: white;
            text-decoration: none;
            font-weight: 500;
            transition: color 0.3s ease;
        }

        .nav-links a:hover {
            color: var(--accent-color);
        }

        .mobile-menu-btn {
            display: none;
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

        .language-switcher {
            margin-left: auto;
        }

        .lang-btn {
            background: transparent;
            border: 1px solid white;
            color: white;
            padding: 8px 12px;
            border-radius: 20px;
            cursor: pointer;
            text-decoration: none;
            transition: all 0.3s ease;
        }

        .lang-btn:hover {
            background: white;
            color: var(--primary-color);
        }

        .blog-hero {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 100px 0 80px;
            position: relative;
            overflow: hidden;
        }

        .blog-hero::before {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.03"%3E%3Ccircle cx="30" cy="30" r="4"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") repeat;
        }

        .blog-hero-content {
            position: relative;
            z-index: 2;
            max-width: 800px;
            margin: 0 auto;
            text-align: center;
            padding: 0 20px;
        }

        .blog-hero h1 {
            font-size: clamp(2.5rem, 5vw, 3.5rem);
            font-weight: 700;
            margin-bottom: 1rem;
            text-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .blog-hero p {
            font-size: clamp(1.1rem, 2vw, 1.3rem);
            opacity: 0.9;
            margin-bottom: 2rem;
            text-shadow: 0 1px 2px rgba(0,0,0,0.1);
        }

        .featured-post {
            background: white;
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-lg);
            overflow: hidden;
            margin: -60px auto 80px;
            max-width: 900px;
            position: relative;
        }

        .featured-image {
            height: 450px;
            background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .featured-image i {
            font-size: 4rem;
            color: var(--muted-color);
            opacity: 0.6;
        }

        .featured-overlay {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            background: linear-gradient(transparent, rgba(0,0,0,0.85));
            padding: 60px 40px 40px;
            color: white;
        }

        .featured-meta {
            display: flex;
            align-items: center;
            gap: 15px;
            margin-bottom: 15px;
            flex-wrap: wrap;
        }

        .category-badge {
            background: var(--accent-color);
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .blog-filters {
            display: flex;
            justify-content: center;
            gap: 12px;
            margin-bottom: 50px;
            flex-wrap: wrap;
            padding: 0 20px;
        }

        .filter-btn {
            background: white;
            border: 2px solid var(--border-color);
            padding: 12px 24px;
            border-radius: 25px;
            cursor: pointer;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            font-size: 0.9rem;
            font-weight: 500;
            color: var(--text-primary);
        }

        .filter-btn:hover {
            border-color: var(--accent-color);
            color: var(--accent-color);
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(52, 152, 219, 0.2);
        }

        .filter-btn.active {
            background: var(--accent-color);
            color: white;
            border-color: var(--accent-color);
            box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);
        }

        .blog-posts-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
            gap: 40px;
            margin-bottom: 80px;
        }

        .blog-post-card {
            background: white;
            border-radius: var(--radius);
            box-shadow: var(--shadow);
            overflow: hidden;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            cursor: pointer;
            border: 1px solid var(--border-color);
            position: relative;
        }

        .blog-post-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 20px 40px rgba(0,0,0,0.15);
            border-color: var(--accent-color);
        }

        .post-image {
            height: 240px;
            background-size: cover;
            background-position: center;
            pointer-events: none;
        }

        .post-content {
            padding: 30px;
            pointer-events: none;
        }

        .post-category {
            display: inline-block;
            background: var(--light-color);
            color: var(--text-primary);
            padding: 6px 12px;
            border-radius: 16px;
            font-size: 0.75rem;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 15px;
        }

        .post-title {
            font-size: 1.4rem;
            font-weight: 700;
            color: var(--text-primary);
            margin-bottom: 12px;
            line-height: 1.3;
            transition: color 0.3s ease;
        }

        .blog-post-card:hover .post-title {
            color: var(--accent-color);
        }

        .post-excerpt {
            color: var(--text-secondary);
            line-height: 1.7;
            margin-bottom: 20px;
            font-size: 1rem;
        }

        .post-meta {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 0.9rem;
            color: var(--text-secondary);
            padding-top: 20px;
            border-top: 1px solid var(--border-color);
        }

        footer {
            background: var(--primary-color);
            color: white;
            padding: 50px 0 30px;
            margin-top: 80px;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }

        /* Mobile Styles */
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
                width: 250px;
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
            
            /* Mobile Layout */
            .blog-hero-content > div:last-child {
                display: none;
            }
            
            .blog-sidebar {
                margin-top: 40px;
            }
        }

        @media (max-width: 480px) {
            .blog-hero {
                padding: 80px 0 40px;
            }
            
            .blog-hero h1 {
                font-size: 2rem;
                line-height: 1.2;
            }
            
            .blog-hero p {
                font-size: 1rem;
                line-height: 1.4;
            }
            
            .featured-image {
                height: 300px;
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
            
            .nav-links a {
                font-size: 1rem;
                padding: 12px 20px;
                width: 200px;
            }
        }
    </style>
</head>
<body>
    <header>
        <button class="mobile-menu-btn" onclick="toggleMobileMenu()">☰</button>
        <nav class="nav-links">
            <a href="index.html">Home</a>
            <a href="about.html">About</a>
            <a href="production.html">Production</a>
            <a href="products.html">Products</a>
            <a href="services.html">Services</a>
            <a href="future.html">Innovation</a>
            <a href="blog.html">Blog</a>
            <a href="contact.html">Contact</a>
        </nav>
        <div class="language-switcher">
            <a href="blog-fr.html" class="lang-btn">FR</a>
        </div>
    </header>

    <section class="blog-hero">
        <div class="blog-hero-content">
            <h1>NDASI Blog</h1>
            <p>Insights on Construction, Technology & Cameroon</p>
        </div>
    </section>

    <div class="container" style="margin-top: -40px; position: relative; z-index: 10;">
        <div style="margin-bottom: 50px; text-align: center;">
            <div style="display: inline-flex; gap: 10px; flex-wrap: wrap; justify-content: center;">
                <button class="filter-btn active" onclick="filterPosts(\'all\')">All Posts</button>
                <button class="filter-btn" onclick="filterPosts(\'construction\')">Construction</button>
                <button class="filter-btn" onclick="filterPosts(\'new_technology\')">Technology</button>
                <button class="filter-btn" onclick="filterPosts(\'sustainability\')">Sustainability</button>
                <button class="filter-btn" onclick="filterPosts(\'music_trends\')">Music</button>
                <button class="filter-btn" onclick="filterPosts(\'social_society\')">Society</button>
            </div>
        </div>

        <div class="blog-posts-grid" id="blogPostsGrid">
            <div class="blog-post-card" data-category="construction" onclick="window.location.href=\'rural-housing-solutions-for-cameroons-growing-population.html\'">
                <div class="post-image" style="background-image: url(\'https://source.unsplash.com/featured/800x400/?construction+site+cameroon+africa\');">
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
                <div class="post-image" style="background-image: url(\'https://source.unsplash.com/featured/800x400/?technology+ai+digital+innovation\');">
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
                <div class="post-image" style="background-image: url(\'https://source.unsplash.com/featured/800x400/?sustainable+building+green+energy+eco\');">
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
                <div class="post-image" style="background-image: url(\'https://source.unsplash.com/featured/800x400/?construction+site+cameroon+africa\');">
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
                <div class="post-image" style="background-image: url(\'https://source.unsplash.com/featured/800x400/?music+studio+technology+production+cameroon\');">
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
            </div>
        </div>
    </div>

    <footer>
        <div class="container">
            <div style="text-align: center;">
                <p style="font-size: 1.1rem; font-weight: 500;">&copy; 2025 NDASI. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <script>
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
        });
        
        function filterPosts(filter) {
            const cards = document.querySelectorAll(".blog-post-card");
            const buttons = document.querySelectorAll(".filter-btn");
            
            buttons.forEach(btn => btn.classList.remove("active"));
            event.target.classList.add("active");
            
            cards.forEach(card => {
                if (filter === "all" || card.dataset.category === filter) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        }
    </script>
</body>
</html>';

    file_put_contents('blog.html', $mobileBlogHtml);
    echo "✅ Blog-Hauptseite vollständig mobil-optimiert\n";

    // Erstelle mobile Blog-Artikel-Template
    $articleTemplate = '<!DOCTYPE html>
<html lang="[LANG]">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>[TITLE] - NDASI</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        :root {
            --primary-color: #2c3e50;
            --secondary-color: #34495e;
            --accent-color: #3498db;
            --text-primary: #2c3e50;
            --text-secondary: #6c757d;
            --border-color: #e9ecef;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            line-height: 1.6;
            color: var(--text-primary);
            background-color: #fafbfc;
        }

        header {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            background: var(--primary-color);
            z-index: 10000;
            height: 70px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 20px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .nav-links {
            display: flex;
            gap: 2rem;
            align-items: center;
        }

        .nav-links a {
            color: white;
            text-decoration: none;
            font-weight: 500;
            transition: color 0.3s ease;
        }

        .nav-links a:hover {
            color: var(--accent-color);
        }

        .mobile-menu-btn {
            display: none;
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

        .language-switcher {
            margin-left: auto;
        }

        .lang-btn {
            background: transparent;
            border: 1px solid white;
            color: white;
            padding: 8px 12px;
            border-radius: 20px;
            cursor: pointer;
            text-decoration: none;
            transition: all 0.3s ease;
        }

        .lang-btn:hover {
            background: white;
            color: var(--primary-color);
        }

        .page-hero {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 120px 0 60px;
            text-align: center;
        }

        .page-headline {
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 1rem;
            max-width: 800px;
            margin-left: auto;
            margin-right: auto;
            line-height: 1.2;
        }

        .blog-image {
            height: 300px;
            background-size: cover;
            background-position: center;
            border-radius: 12px;
            margin: 40px 0;
        }

        .blog-content {
            max-width: 800px;
            margin: 0 auto;
            padding: 0 20px;
            line-height: 1.8;
            font-size: 1.1rem;
        }

        .blog-content p {
            margin-bottom: 1.5rem;
        }

        .author-bio {
            background: #f8f9fa;
            padding: 40px;
            margin-top: 60px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            gap: 30px;
            max-width: 800px;
            margin-left: auto;
            margin-right: auto;
        }

        .author-bio img {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            object-fit: cover;
            border: 4px solid var(--accent-color);
        }

        .author-bio h3 {
            font-size: 1.4rem;
            margin-bottom: 5px;
            color: var(--text-primary);
        }

        .author-bio p {
            color: var(--text-secondary);
            font-style: italic;
            margin-bottom: 10px;
        }

        .author-bio span {
            color: var(--text-secondary);
            font-size: 0.9rem;
        }

        footer {
            background: var(--primary-color);
            color: white;
            padding: 50px 0 30px;
            margin-top: 80px;
            text-align: center;
        }

        /* Mobile Styles */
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
                width: 250px;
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
            }
            
            .page-hero {
                padding: 100px 0 40px;
            }
            
            .page-headline {
                font-size: 2rem !important;
                line-height: 1.2;
                padding: 0 20px;
            }
            
            .blog-image {
                height: 250px !important;
                margin: 30px 15px;
            }
            
            .blog-content {
                font-size: 1rem;
                line-height: 1.6;
                padding: 0 20px;
            }
            
            .blog-content p {
                margin-bottom: 1.2rem;
            }
            
            .author-bio {
                padding: 20px;
                margin-top: 40px;
                flex-direction: column;
                text-align: center;
                gap: 20px;
            }
            
            .author-bio img {
                width: 80px;
                height: 80px;
            }
            
            .author-bio h3 {
                font-size: 1.2rem;
            }
            
            .author-bio p {
                font-size: 0.9rem;
            }
        }

        @media (max-width: 480px) {
            .page-headline {
                font-size: 1.6rem !important;
            }
            
            .blog-content {
                font-size: 0.95rem;
                padding: 0 15px;
            }
            
            .blog-image {
                height: 200px !important;
                margin: 20px 10px;
            }
            
            .nav-links a {
                font-size: 1rem;
                padding: 12px 20px;
                width: 200px;
            }
            
            .author-bio {
                padding: 15px;
                margin: 30px 15px 0;
            }
        }
    </style>
</head>
<body>
    <header>
        <button class="mobile-menu-btn" onclick="toggleMobileMenu()">☰</button>
        <nav class="nav-links">
            <a href="index.html">Home</a>
            <a href="about.html">About</a>
            <a href="production.html">Production</a>
            <a href="products.html">Products</a>
            <a href="services.html">Services</a>
            <a href="future.html">Innovation</a>
            <a href="blog.html">Blog</a>
            <a href="contact.html">Contact</a>
        </nav>
        <div class="language-switcher">
            <a href="[LANG_LINK]" class="lang-btn">[LANG_BTN]</a>
        </div>
    </header>

    <section class="page-hero">
        <div style="max-width: 900px; margin: 0 auto; padding: 0 20px;">
            <h1 class="page-headline">[TITLE]</h1>
            <p style="font-size: 1.2rem; color: rgba(255,255,255,0.9); margin-bottom: 20px;">[CATEGORY] • Jan 4, 2026</p>
        </div>
    </section>

    <section style="padding: 80px 0;">
        <div class="blog-image" style="background-image: url('[IMAGE_URL]');">
        </div>
        
        <div class="blog-content">
            [CONTENT]
        </div>

        <div class="author-bio">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" alt="Salomon F. Owona">
            <div>
                <h3>Salomon F. Owona</h3>
                <p>[AUTHOR_TITLE]</p>
                <span>January 4, 2026</span>
            </div>
        </div>
    </section>

    <footer>
        <p>&copy; 2025 NDASI. All rights reserved.</p>
    </footer>

    <script>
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
        });
    </script>
</body>
</html>';

    echo "\n🎉 Mobile Blog-System vollständig implementiert!\n";
}

createMobileOptimizedBlog();
?>

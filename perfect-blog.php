<?php
// Erstellt eine perfekte Blog-Seite mit 5 Karten

function createPerfectBlog() {
    echo "🎯 Erstelle perfekte Blog-Seite...\n\n";
    
    $blogHtml = '<!DOCTYPE html>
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
        }

        .nav-links {
            display: flex;
            justify-content: center;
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

        .language-switcher {
            position: absolute;
            top: 50%;
            right: 20px;
            transform: translateY(-50%);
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
        }

        .post-content {
            padding: 30px;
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

        .read-more {
            color: var(--accent-color);
            font-weight: 600;
            text-decoration: none;
            transition: all 0.3s ease;
        }

        .read-more:hover {
            color: var(--primary-color);
            text-decoration: underline;
        }

        .blog-sidebar {
            background: white;
            padding: 40px;
            border-radius: var(--radius);
            box-shadow: var(--shadow);
            border: 1px solid var(--border-color);
        }

        .sidebar-title {
            font-size: 1.4rem;
            font-weight: 700;
            margin-bottom: 25px;
            color: var(--text-primary);
        }

        .search-input {
            width: 100%;
            padding: 14px 18px;
            border: 2px solid var(--border-color);
            border-radius: 8px;
            font-size: 1rem;
            transition: border-color 0.3s ease;
            margin-bottom: 25px;
        }

        .search-input:focus {
            outline: none;
            border-color: var(--accent-color);
        }

        .category-list {
            list-style: none;
        }

        .category-list li {
            padding: 10px 0;
            border-bottom: 1px solid var(--border-color);
        }

        .category-list li:last-child {
            border-bottom: none;
        }

        .category-list a {
            color: var(--text-secondary);
            text-decoration: none;
            transition: color 0.3s ease;
            font-weight: 500;
        }

        .category-list a:hover {
            color: var(--accent-color);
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

        @media (max-width: 768px) {
            .blog-posts-grid {
                grid-template-columns: 1fr;
                gap: 30px;
            }
            
            .featured-image {
                height: 350px;
            }
            
            .blog-filters {
                padding: 0 10px;
            }
            
            .nav-links {
                gap: 1rem;
            }
        }

        @media (max-width: 480px) {
            .blog-hero {
                padding: 60px 0 40px;
            }
            
            .blog-hero h1 {
                font-size: 2rem;
            }
            
            .featured-post {
                margin: -40px auto 60px;
            }
            
            .blog-sidebar {
                padding: 25px;
            }
        }
    </style>
</head>
<body>
    <header>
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

    <!-- Hero Section -->
    <section class="blog-hero">
        <div class="blog-hero-content">
            <h1>NDASI Blog</h1>
            <p>Insights on Construction, Technology & Cameroon</p>
            <div class="blog-filters" id="blogFilters">
                <button class="filter-btn active" data-filter="all">All Posts</button>
                <button class="filter-btn" data-filter="construction">Construction</button>
                <button class="filter-btn" data-filter="new_technology">Technology</button>
                <button class="filter-btn" data-filter="sustainability">Sustainability</button>
                <button class="filter-btn" data-filter="music_trends">Music</button>
                <button class="filter-btn" data-filter="social_society">Society</button>
            </div>
        </div>
    </section>

    <div class="container" style="margin-top: -40px; position: relative; z-index: 10;">
        <div style="display: grid; grid-template-columns: 1fr 320px; gap: 50px;">
            <div>
                <!-- Featured Post -->
                <div class="featured-post">
                    <div class="featured-image">
                        <i class="fas fa-music"></i>
                    </div>
                    <div class="featured-overlay">
                        <div class="featured-meta">
                            <span class="category-badge">Music trends</span>
                            <span><i class="fas fa-clock"></i> Jan 4, 2026</span>
                        </div>
                        <h2>The Evolution of Music Technology in Cameroon</h2>
                        <p>How technology is transforming music creation, distribution, and consumption in Cameroon\'s vibrant music scene....</p>
                        <a href="the-evolution-of-music-technology-in-cameroon.html" class="read-more">Read Full Article →</a>
                    </div>
                </div>

                <!-- Blog Posts Grid -->
                <div class="blog-posts-grid" id="blogPostsGrid">
                    <div class="blog-post-card" data-category="construction" onclick="window.location.href=\'rural-housing-solutions-for-cameroons-growing-population.html\'">
                        <div class="post-image" style="background-image: url(\'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=240&fit=crop&q=80\');">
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
                        <div class="post-image" style="background-image: url(\'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=240&fit=crop&q=80\');">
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
                        <div class="post-image" style="background-image: url(\'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=400&h=240&fit=crop&q=80\');">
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
                        <div class="post-image" style="background-image: url(\'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=240&fit=crop&q=80\');">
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
                </div>
            </div>
            
            <!-- Sidebar -->
            <div>
                <div class="blog-sidebar">
                    <h3 class="sidebar-title">Search</h3>
                    <input type="text" class="search-input" id="blogSearch" placeholder="Search articles...">
                </div>
                
                <div class="blog-sidebar">
                    <h3 class="sidebar-title">Categories</h3>
                    <ul class="category-list">
                        <li><a href="#" data-filter="construction"><i class="fas fa-tools"></i> Construction</a></li>
                        <li><a href="#" data-filter="new_technology"><i class="fas fa-robot"></i> Technology</a></li>
                        <li><a href="#" data-filter="sustainability"><i class="fas fa-leaf"></i> Sustainability</a></li>
                        <li><a href="#" data-filter="music_trends"><i class="fas fa-music"></i> Music</a></li>
                        <li><a href="#" data-filter="social_society"><i class="fas fa-users"></i> Society</a></li>
                    </ul>
                </div>
                
                <div class="blog-sidebar">
                    <h3 class="sidebar-title">About Author</h3>
                    <div style="text-align: center;">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" alt="Salomon F. Owona" style="width: 80px; height: 80px; border-radius: 50%; margin-bottom: 15px; border: 3px solid var(--accent-color);">
                        <h4 style="margin-bottom: 10px; color: var(--text-primary); font-weight: 600;">Salomon F. Owona</h4>
                        <p style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.5;">Entrepreneur, Vibe-Coder & Musician sharing insights on technology, construction, and Cameroonian innovation.</p>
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
        // Filter functionality
        document.addEventListener("DOMContentLoaded", function() {
            const filterButtons = document.querySelectorAll(".filter-btn");
            const categoryLinks = document.querySelectorAll(".category-list a");
            const blogCards = document.querySelectorAll(".blog-post-card");
            
            function filterPosts(filter) {
                blogCards.forEach(card => {
                    if (filter === "all" || card.dataset.category === filter) {
                        card.style.display = "block";
                    } else {
                        card.style.display = "none";
                    }
                });
            }
            
            filterButtons.forEach(button => {
                button.addEventListener("click", function() {
                    filterButtons.forEach(btn => btn.classList.remove("active"));
                    this.classList.add("active");
                    filterPosts(this.dataset.filter);
                });
            });
            
            categoryLinks.forEach(link => {
                link.addEventListener("click", function(e) {
                    e.preventDefault();
                    const filter = this.dataset.filter;
                    filterPosts(filter);
                    
                    // Update active filter button
                    filterButtons.forEach(btn => {
                        btn.classList.remove("active");
                        if (btn.dataset.filter === filter) {
                            btn.classList.add("active");
                        }
                    });
                });
            });
            
            // Search functionality
            const searchInput = document.getElementById("blogSearch");
            searchInput.addEventListener("input", function() {
                const searchTerm = this.value.toLowerCase();
                blogCards.forEach(card => {
                    const title = card.querySelector(".post-title").textContent.toLowerCase();
                    const excerpt = card.querySelector(".post-excerpt").textContent.toLowerCase();
                    
                    if (title.includes(searchTerm) || excerpt.includes(searchTerm)) {
                        card.style.display = "block";
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        });
    </script>
</body>
</html>';

    file_put_contents('blog.html', $blogHtml);
    echo "✅ Perfekte Blog-Seite mit 5 Karten erstellt\n";
}

createPerfectBlog();
?>

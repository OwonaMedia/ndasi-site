<?php
// Korrigiert Sprachwechsler im Blog-System

function fixBlogLanguageSwitcher() {
    echo "🌐 Korrigiere Blog-Sprachwechsler...\n\n";
    
    $blogDir = __DIR__ . '/blog';
    
    if (!is_dir($blogDir)) {
        echo "❌ Blog-Verzeichnis nicht gefunden\n";
        return;
    }
    
    // Erstelle französische Blog-Index-Seite
    $frenchIndex = '<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
    <meta name="description" content="Perspectives sur la construction, la technologie et l\'innovation au Cameroun depuis NDASI." />
    <meta name="author" content="Équipe NDASI" />
    <title>Blog NDASI - Perspectives Construction & Technologie</title>
    <link rel="stylesheet" href="../style.css">
</head>
<body>
    <!-- LANGUAGE SWITCHER -->
    <div class="language-switcher">
        <a href="index.html" class="lang-btn" title="English">EN</a>
        <a href="index-fr.html" class="lang-btn active" title="Français">FR</a>
    </div>

    <!-- NDASI Header -->
    <header>
        <div class="nav-container">
            <a href="../index-fr.html" class="logo"><img src="../NDASI_Logo_MASTER.PNG" alt="Logo Ndasi" style="height: 40px; width: auto;"></a>
            <div class="mobile-menu-btn" onclick="toggleMenu()">
                <span></span>
                <span></span>
                <span></span>
            </div>
            <nav class="nav-links" id="navLinks">
                <a href="../about-fr.html">À Propos</a>
                <a href="../production-fr.html">Production</a>
                <a href="../products-fr.html">Produits</a>
                <a href="../services-fr.html">Services</a>
                <a href="../future-fr.html">Innovation</a>
                <a href="index-fr.html">Blog</a>
                <a href="../contact-fr.html">Contact</a>
            </nav>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="page-hero" style="height: 60vh; display: flex; align-items: center; justify-content: center; text-align: center; padding-top: 205px;">
        <div style="max-width: 900px;">
            <div class="hero-text-plaque">
                <h1 class="page-headline">Blog NDASI</h1>
                <p style="font-size: 1.5rem; color: var(--text-secondary); margin-bottom: 40px; max-width: 800px; margin-left: auto; margin-right: auto; line-height: 1.6;">
                    Perspectives sur la construction, la technologie et l\'innovation au Cameroun.
                </p>
            </div>
        </div>
    </section>

    <!-- Blog Posts Section -->
    <section style="padding: 80px 0;">
        <div class="container">
            <div style="max-width: 1200px; margin: 0 auto;">
                <h2 style="text-align: center; font-size: 2.5rem; color: var(--text-primary); margin-bottom: 50px;">Derniers Articles</h2>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 30px;">
                    <div style="background: white; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); overflow: hidden; transition: transform 0.3s ease;">
                        <div style="height: 200px; background: linear-gradient(135deg, #2c3e50, #3498db); display: flex; align-items: center; justify-content: center;">
                            <div style="text-align: center; color: white;">
                                <h3 style="margin: 0; font-size: 1.5rem;">Bienvenue sur le Blog NDASI</h3>
                                <p style="margin: 10px 0 0 0; opacity: 0.9;">Perspectives sur la construction, la technologie et l\'innovation au Cameroun</p>
                                <div style="margin-top: 15px; font-size: 0.9rem;">
                                    <a href="test-post-mit-neuem-ndasi-design.html" style="color: white; text-decoration: underline; margin-right: 15px;">EN</a>
                                    <a href="test-post-avec-nouveau-design-ndasi.html" style="color: white; text-decoration: underline;">FR</a>
                                </div>
                            </div>
                        </div>
                        <div style="padding: 25px;">
                            <span style="background: #3498db; color: white; padding: 5px 15px; border-radius: 20px; font-size: 0.8rem; font-weight: 500;">BIENVENUE</span>
                            <h3 style="margin: 15px 0; color: var(--text-primary);">Notre Blog Multilingue</h3>
                            <p style="color: var(--text-secondary); line-height: 1.6; margin-bottom: 20px;">Le blog NDASI est maintenant disponible en anglais et en français. Cliquez sur EN ou FR pour voir les articles dans votre langue préférée.</p>
                            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.9rem; color: var(--text-secondary);">
                                <span>Multilingue</span>
                                <span>Par Équipe NDASI</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer>
        <div class="footer-content">
            <div class="footer-links">
                <a href="../privacy-fr.html">Politique de Confidentialité</a>
                <a href="../terms-fr.html">Conditions d\'Utilisation</a>
                <a href="../refunds-fr.html">Ventes et Remboursements</a>
                <a href="../legal-fr.html">Légal</a>
            </div>
            <p>Copyright © 2023 Ndasi Owona.</p>
        </div>
    </footer>

    <!-- Social Media Chat Widgets -->
    <div class="whatsapp-float" onclick="openWhatsApp()" style="position: fixed; bottom: 20px; right: 20px; width: 60px; height: 60px; background: #25d366; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.15); z-index: 1000; transition: all 0.3s ease;">
        <i class="fab fa-whatsapp" style="color: white; font-size: 24px;"></i>
        <div class="whatsapp-tooltip" style="position: absolute; bottom: 70px; right: 0; background: rgba(0,0,0,0.8); color: white; padding: 8px 12px; border-radius: 6px; font-size: 12px; white-space: nowrap; opacity: 0; visibility: hidden; transition: all 0.3s ease;">Discutez avec nous sur WhatsApp</div>
    </div>

    <div class="facebook-float" onclick="openFacebook()" style="position: fixed; bottom: 90px; right: 20px; width: 60px; height: 60px; background: #1877f2; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.15); z-index: 1000; transition: all 0.3s ease;">
        <i class="fab fa-facebook-messenger" style="color: white; font-size: 24px;"></i>
        <div class="facebook-tooltip" style="position: absolute; bottom: 70px; right: 0; background: rgba(0,0,0,0.8); color: white; padding: 8px 12px; border-radius: 6px; font-size: 12px; white-space: nowrap; opacity: 0; visibility: hidden; transition: all 0.3s ease;">Messagez-nous sur Facebook</div>
    </div>

    <script>
    function toggleMenu() {
        const navLinks = document.getElementById("navLinks");
        navLinks.classList.toggle("active");
    }

    function openWhatsApp() {
        const phoneNumber = "237670174728";
        const message = "Bonjour NDASI! Je voudrais m\'informer sur vos services de construction.";
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, "_blank");
    }

    function openFacebook() {
        const facebookPageId = "ndasi";
        const messengerUrl = `https://m.me/${facebookPageId}`;
        window.open(messengerUrl, "_blank");
    }

    // Tooltip Animation
    document.addEventListener("DOMContentLoaded", function() {
        const whatsappFloat = document.querySelector(".whatsapp-float");
        const facebookFloat = document.querySelector(".facebook-float");
        
        if (whatsappFloat) {
            whatsappFloat.addEventListener("mouseenter", function() {
                const tooltip = this.querySelector(".whatsapp-tooltip");
                if (tooltip) {
                    tooltip.style.opacity = "1";
                    tooltip.style.visibility = "visible";
                }
            });
            
            whatsappFloat.addEventListener("mouseleave", function() {
                const tooltip = this.querySelector(".whatsapp-tooltip");
                if (tooltip) {
                    tooltip.style.opacity = "0";
                    tooltip.style.visibility = "hidden";
                }
            });
        }
        
        if (facebookFloat) {
            facebookFloat.addEventListener("mouseenter", function() {
                const tooltip = this.querySelector(".facebook-tooltip");
                if (tooltip) {
                    tooltip.style.opacity = "1";
                    tooltip.style.visibility = "visible";
                }
            });
            
            facebookFloat.addEventListener("mouseleave", function() {
                const tooltip = this.querySelector(".facebook-tooltip");
                if (tooltip) {
                    tooltip.style.opacity = "0";
                    tooltip.style.visibility = "hidden";
                }
            });
        }
    });

    // Close menu when clicking outside
    document.addEventListener("click", function(event) {
        const navLinks = document.getElementById("navLinks");
        const mobileBtn = document.querySelector(".mobile-menu-btn");
        
        if (navLinks && mobileBtn && !navLinks.contains(event.target) && !mobileBtn.contains(event.target)) {
            navLinks.classList.remove("active");
        }
    });
    </script>
</body>
</html>';
    
    file_put_contents($blogDir . '/index-fr.html', $frenchIndex);
    echo "✅ Französische Blog-Index erstellt\n";
    
    // Aktualisiere englische Blog-Index
    $englishIndex = file_get_contents($blogDir . '/index.html');
    
    // Ändere Sprachwechsler zu Blog-Versionen
    $englishIndex = preg_replace(
        '/<div class="language-switcher">[\s\S]*?<\/div>/',
        '<div class="language-switcher">
        <a href="index.html" class="lang-btn active" title="English">EN</a>
        <a href="index-fr.html" class="lang-btn" title="Français">FR</a>
    </div>',
        $englishIndex
    );
    
    // Ändere Navigation zu englischen Seiten
    $englishIndex = str_replace('href="../about.html"', 'href="../about.html"', $englishIndex);
    $englishIndex = str_replace('href="../production.html"', 'href="../production.html"', $englishIndex);
    $englishIndex = str_replace('href="../products.html"', 'href="../products.html"', $englishIndex);
    $englishIndex = str_replace('href="../services.html"', 'href="../services.html"', $englishIndex);
    $englishIndex = str_replace('href="../future.html"', 'href="../future.html"', $englishIndex);
    $englishIndex = str_replace('href="index.html"', 'href="index.html"', $englishIndex);
    $englishIndex = str_replace('href="../contact.html"', 'href="../contact.html"', $englishIndex);
    
    file_put_contents($blogDir . '/index.html', $englishIndex);
    echo "✅ Englische Blog-Index aktualisiert\n";
    
    // Aktualisiere Blog-Posts mit korrekten Sprachwechslern
    $posts = ['test-post-mit-neuem-ndasi-design.html', 'test-post-avec-nouveau-design-ndasi.html'];
    
    foreach ($posts as $post) {
        if (file_exists($blogDir . '/' . $post)) {
            $content = file_get_contents($blogDir . '/' . $post);
            
            // Entferne doppelte Sprachwechsler
            $content = preg_replace('/<div class="language-switcher">[\s\S]*?<\/div>\s*<div class="language-switcher">[\s\S]*?<\/div>/', '', $content);
            
            // Füge korrekten Sprachwechsler hinzu
            $langSwitcher = '
    <!-- LANGUAGE SWITCHER -->
    <div class="language-switcher">
        <a href="test-post-mit-neuem-ndasi-design.html" class="lang-btn' . (strpos($post, 'mit-neuem') !== false ? ' active' : '') . '" title="English">EN</a>
        <a href="test-post-avec-nouveau-design-ndasi.html" class="lang-btn' . (strpos($post, 'avec-nouveau') !== false ? ' active' : '') . '" title="Français">FR</a>
    </div>';
            
            $content = str_replace('<body>', '<body>' . $langSwitcher, $content);
            
            file_put_contents($blogDir . '/' . $post, $content);
            echo "✅ Sprachwechsler in {$post} korrigiert\n";
        }
    }
    
    echo "\n🎉 Blog-Sprachwechsler korrigiert!\n";
    echo "🇬🇧 EN Blog: https://ndasi.com/blog/\n";
    echo "🇫🇷 FR Blog: https://ndasi.com/blog/index-fr.html\n";
}

fixBlogLanguageSwitcher();
?>

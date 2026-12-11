<?php
// Lösung für multilinguales Blog-System

function createMultilingualBlogSolution() {
    echo "🌐 Erstelle Lösung für multilinguales Blog-System...\n\n";
    
    $blogDir = __DIR__ . '/blog';
    
    if (!is_dir($blogDir)) {
        mkdir($blogDir, 0755, true);
    }
    
    // Erstelle französische Übersetzung des bestehenden Blog-Posts
    $frenchPost = '<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
    <meta name="description" content="Test du nouveau design de blog NDASI" />
    <meta name="author" content="Équipe NDASI" />
    <title>Article de Test avec Nouveau Design NDASI - Blog NDASI</title>
    <link rel="stylesheet" href="../style.css">
</head>
<body>
    <!-- LANGUAGE SWITCHER -->
    <div class="language-switcher">
        <a href="test-post-mit-neuem-ndasi-design.html" class="lang-btn" title="English">EN</a>
        <a href="test-post-avec-nouveau-design-ndasi.html" class="lang-btn active" title="Français">FR</a>
    </div>

    <!-- NDASI Header -->
    <header>
        <div class="nav-container">
            <a href="../index.html" class="logo"><img src="../NDASI_Logo_MASTER.PNG" alt="Logo Ndasi" style="height: 40px; width: auto;"></a>
            <div class="mobile-menu-btn" onclick="toggleMenu()">
                <span></span>
                <span></span>
                <span></span>
            </div>
            <nav class="nav-links" id="navLinks">
                <a href="../about.html">À Propos</a>
                <a href="../production.html">Production</a>
                <a href="../products.html">Produits</a>
                <a href="../services.html">Services</a>
                <a href="../future.html">Innovation</a>
                <a href="index.html">Blog</a>
                <a href="../contact.html">Contact</a>
            </nav>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="page-hero" style="height: 60vh; display: flex; align-items: center; justify-content: center; text-align: center; padding-top: 205px; background-image: url(\'https://source.unsplash.com/featured/800x600/?construction+africa\'); background-size: cover; background-position: center;">
        <div style="max-width: 900px;">
            <div class="hero-text-plaque">
                <h1 class="page-headline">Article de Test avec Nouveau Design NDASI</h1>
                <div style="font-size: 1.2rem; color: var(--text-secondary); margin-bottom: 20px;">
                    <span>Catégorie: Construction</span> | 
                    <span>Par Équipe NDASI</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Post Content -->
    <section style="padding: 80px 0;">
        <div class="container">
            <div style="max-width: 800px; margin: 0 auto;">
                <div style="background: white; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); padding: 40px; margin-bottom: 40px;">
                    <p>Cet article de blog teste le nouveau design NDASI avec une mise en forme et un style corrects.</p>
                    <h2>Fonctionnalités:</h2>
                    <ul>
                        <li>Design réactif</li>
                        <li>Header et Footer NDASI</li>
                        <li>Boutons de partage social</li>
                        <li>Menu mobile</li>
                    </ul>
                    <p>Le système de blog est maintenant entièrement intégré au design NDASI !</p>
                </div>
                
                <!-- Share Section -->
                <div style="background: #f8f9fa; border-radius: 10px; padding: 30px; text-align: center;">
                    <h3 style="margin-bottom: 20px; color: var(--text-primary);">Partager cet article</h3>
                    <div style="display: flex; justify-content: center; gap: 15px; flex-wrap: wrap;">
                        <button onclick="shareOnFacebook()" style="background: #1877f2; color: white; border: none; padding: 12px 20px; border-radius: 25px; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 14px;">
                            <i class="fab fa-facebook-f"></i> Facebook
                        </button>
                        <button onclick="shareOnTwitter()" style="background: #1da1f2; color: white; border: none; padding: 12px 20px; border-radius: 25px; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 14px;">
                            <i class="fab fa-twitter"></i> Twitter
                        </button>
                        <button onclick="shareOnWhatsApp()" style="background: #25d366; color: white; border: none; padding: 12px 20px; border-radius: 25px; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 14px;">
                            <i class="fab fa-whatsapp"></i> WhatsApp
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer>
        <div class="footer-content">
            <div class="footer-links">
                <a href="../privacy.html">Politique de Confidentialité</a>
                <a href="../terms.html">Conditions d\'Utilisation</a>
                <a href="../refunds.html">Ventes et Remboursements</a>
                <a href="../legal.html">Légal</a>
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

    function shareOnFacebook() {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent(document.title + " - NDASI Construction");
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`, "_blank");
    }

    function shareOnTwitter() {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent(document.title + " #NDASI #Construction #Cameroun");
        window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, "_blank");
    }

    function shareOnWhatsApp() {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent("Découvrez cet article: " + document.title + " - " + url);
        window.open(`https://wa.me/?text=${text}`, "_blank");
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
    
    file_put_contents($blogDir . '/test-post-avec-nouveau-design-ndasi.html', $frenchPost);
    echo "✅ Französischer Blog-Post erstellt\n";
    
    // Aktualisiere englischen Post mit Sprachwechsler
    $englishPost = file_get_contents($blogDir . '/test-post-mit-neuem-ndasi-design.html');
    
    // Füge Sprachwechsler hinzu
    $langSwitcher = '
    <!-- LANGUAGE SWITCHER -->
    <div class="language-switcher">
        <a href="test-post-mit-neuem-ndasi-design.html" class="lang-btn active" title="English">EN</a>
        <a href="test-post-avec-nouveau-design-ndasi.html" class="lang-btn" title="Français">FR</a>
    </div>';
    
    $englishPost = str_replace('<body>', '<body>' . $langSwitcher, $englishPost);
    file_put_contents($blogDir . '/test-post-mit-neuem-ndasi-design.html', $englishPost);
    echo "✅ Sprachwechsler zu englischem Post hinzugefügt\n";
    
    // Aktualisiere Blog-Index mit multilingualen Links
    $indexContent = file_get_contents($blogDir . '/index.html');
    
    // Füge Sprachwechsler zur Index-Seite hinzu
    $indexContent = str_replace('<body>', '<body>' . $langSwitcher, $indexContent);
    
    // Aktualisiere Blog-Card mit Link zur französischen Version
    $multilingualCard = '
                    <div style="background: white; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); overflow: hidden; transition: transform 0.3s ease;">
                        <div style="height: 200px; background: linear-gradient(135deg, #2c3e50, #3498db); display: flex; align-items: center; justify-content: center;">
                            <div style="text-align: center; color: white;">
                                <h3 style="margin: 0; font-size: 1.5rem;">Welcome to NDASI Blog</h3>
                                <p style="margin: 10px 0 0 0; opacity: 0.9;">Insights on construction, technology, and innovation in Cameroon</p>
                                <div style="margin-top: 15px; font-size: 0.9rem;">
                                    <a href="test-post-mit-neuem-ndasi-design.html" style="color: white; text-decoration: underline; margin-right: 15px;">EN</a>
                                    <a href="test-post-avec-nouveau-design-ndasi.html" style="color: white; text-decoration: underline;">FR</a>
                                </div>
                            </div>
                        </div>
                        <div style="padding: 25px;">
                            <span style="background: #3498db; color: white; padding: 5px 15px; border-radius: 20px; font-size: 0.8rem; font-weight: 500;">WELCOME</span>
                            <h3 style="margin: 15px 0; color: var(--text-primary);">Notre Blog Multilingue</h3>
                            <p style="color: var(--text-secondary); line-height: 1.6; margin-bottom: 20px;">Le blog NDASI est maintenant disponible en anglais et en français. Cliquez sur EN ou FR pour voir les articles dans votre langue préférée.</p>
                            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.9rem; color: var(--text-secondary);">
                                <span>Multilingual</span>
                                <span>By NDASI Team</span>
                            </div>
                        </div>
                    </div>';
    
    // Ersetze die alte Card
    $indexContent = preg_replace('/<div style="background: white; border-radius: 15px; box-shadow: 0 10px 30px rgba\(0,0,0,0.1\); overflow: hidden; transition: transform 0.3s ease;">[\s\S]*?<\/div>/s', $multilingualCard, $indexContent);
    
    file_put_contents($blogDir . '/index.html', $indexContent);
    echo "✅ Blog-Index mit multilingualen Features aktualisiert\n";
    
    echo "\n🎉 Multilinguales Blog-System implementiert!\n";
    echo "🇬🇧 EN: https://ndasi.com/blog/test-post-mit-neuem-ndasi-design.html\n";
    echo "🇫🇷 FR: https://ndasi.com/blog/test-post-avec-nouveau-design-ndasi.html\n";
    echo "🏠 Blog: https://ndasi.com/blog/\n";
}

createMultilingualBlogSolution();
?>

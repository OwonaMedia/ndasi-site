<?php
// Behebt Sprachwechsler und Social-Media-Blasen auf Blog-Seiten

function fixBlogComplete() {
    echo "🔧 Behebe Sprachwechsler und Social-Media-Blasen...\n\n";
    
    $blogDir = __DIR__ . '/blog';
    
    if (!is_dir($blogDir)) {
        echo "❌ Blog-Verzeichnis nicht gefunden\n";
        return;
    }
    
    // Sprachwechsler für Blog-Seiten
    $langSwitcher = '
    <!-- LANGUAGE SWITCHER -->
    <div class="language-switcher">
        <a href="../index.html" class="lang-btn active" title="English">EN</a>
        <a href="../index-fr.html" class="lang-btn" title="Français">FR</a>
    </div>';
    
    // Verbesserte Social-Media-Blasen mit besserer Funktionalität
    $socialWidgets = '
    <!-- Social Media Chat Widgets -->
    <div class="whatsapp-float" onclick="openWhatsApp()" style="position: fixed; bottom: 20px; right: 20px; width: 60px; height: 60px; background: #25d366; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.15); z-index: 1000; transition: all 0.3s ease;">
        <i class="fab fa-whatsapp" style="color: white; font-size: 24px;"></i>
        <div class="whatsapp-tooltip" style="position: absolute; bottom: 70px; right: 0; background: rgba(0,0,0,0.8); color: white; padding: 8px 12px; border-radius: 6px; font-size: 12px; white-space: nowrap; opacity: 0; visibility: hidden; transition: all 0.3s ease;">Chat with us on WhatsApp</div>
    </div>

    <div class="facebook-float" onclick="openFacebook()" style="position: fixed; bottom: 90px; right: 20px; width: 60px; height: 60px; background: #1877f2; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.15); z-index: 1000; transition: all 0.3s ease;">
        <i class="fab fa-facebook-messenger" style="color: white; font-size: 24px;"></i>
        <div class="facebook-tooltip" style="position: absolute; bottom: 70px; right: 0; background: rgba(0,0,0,0.8); color: white; padding: 8px 12px; border-radius: 6px; font-size: 12px; white-space: nowrap; opacity: 0; visibility: hidden; transition: all 0.3s ease;">Message us on Facebook</div>
    </div>';
    
    // Verbesserte JavaScript-Funktionen
    $enhancedJs = '
    <script>
    function toggleMenu() {
        const navLinks = document.getElementById("navLinks");
        navLinks.classList.toggle("active");
    }

    function openWhatsApp() {
        const phoneNumber = "237670174728";
        const message = "Hello NDASI! I would like to inquire about your construction services.";
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, "_blank");
    }

    function openFacebook() {
        // Facebook Messenger direkter Link
        const facebookPageId = "ndasi"; // Ersetzen Sie dies durch die tatsächliche Facebook-Seiten-ID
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
        const text = encodeURIComponent(document.title + " #NDASI #Construction #Cameroon");
        window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, "_blank");
    }

    function shareOnWhatsApp() {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent("Check out this article: " + document.title + " - " + url);
        window.open(`https://wa.me/?text=${text}`, "_blank");
    }

    // Tooltip Animation für Social-Media-Blasen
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
    </script>';
    
    // Dateien aktualisieren
    $files = ['index.html', 'about.html', 'contact.html', 'test-post-mit-neuem-ndasi-design.html'];
    
    foreach ($files as $file) {
        if (file_exists($blogDir . '/' . $file)) {
            $content = file_get_contents($blogDir . '/' . $file);
            
            // Sprachwechsler hinzufügen (nach <body> und vor <!-- NDASI Header -->)
            if (strpos($content, 'language-switcher') === false) {
                $content = str_replace('<body>', '<body>' . $langSwitcher, $content);
                echo "✅ Sprachwechsler hinzugefügt zu: {$file}\n";
            }
            
            // Social-Media-Blasen aktualisieren
            if (strpos($content, 'whatsapp-float') !== false) {
                // Entferne alte Blasen
                $content = preg_replace('/<!-- Social Media Chat Widgets -->[\s\S]*?<!-- Social Media Chat Widgets -->/s', '', $content);
                $content = preg_replace('/<div class="whatsapp-float"[^>]*>[\s\S]*?<\/div>\s*<div class="facebook-float"[^>]*>[\s\S]*?<\/div>/s', '', $content);
                
                // Füge neue Blasen hinzu
                $content = str_replace('</footer>', '</footer>' . $socialWidgets, $content);
                echo "✅ Social-Media-Blasen aktualisiert in: {$file}\n";
            }
            
            // JavaScript aktualisieren
            if (strpos($content, 'function openWhatsApp') !== false) {
                // Entferne altes JavaScript
                $content = preg_replace('/<script>[\s\S]*?<\/script>\s*<\/body>/s', '</body>', $content);
                
                // Füge neues JavaScript hinzu
                $content = str_replace('</body>', $enhancedJs . "\n</body>", $content);
                echo "✅ JavaScript aktualisiert in: {$file}\n";
            }
            
            file_put_contents($blogDir . '/' . $file, $content);
        }
    }
    
    echo "\n🎉 Blog-System vollständig repariert!\n";
    echo "🌐 Sprachwechsler hinzugefügt\n";
    echo "📱 Social-Media-Blasen repariert\n";
    echo "📍 Blog: https://ndasi.com/blog/\n";
}

fixBlogComplete();
?>

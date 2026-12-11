<?php
// Fügt Subscribe-Links zu Blog-Seiten hinzu

function updateBlogSubscribeLinks() {
    echo "🔗 Füge Subscribe-Links zu Blog-Seiten hinzu...\n\n";
    
    $blogDir = __DIR__ . '/blog';
    
    if (!is_dir($blogDir)) {
        echo "❌ Blog-Verzeichnis nicht gefunden\n";
        return;
    }
    
    // Füge Subscribe-Link zu Blog-Index-Seiten hinzu
    $files = ['index.html', 'index-fr.html'];
    
    foreach ($files as $file) {
        if (file_exists($blogDir . '/' . $file)) {
            $content = file_get_contents($blogDir . '/' . $file);
            
            // Füge Subscribe-Link nach dem Hero-Bereich hinzu
            $subscribeSection = '
    <!-- Newsletter Subscription -->
    <section style="padding: 60px 0; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-align: center;">
        <div class="container">
            <h2 style="margin-bottom: 20px;">Stay Updated with NDASI</h2>
            <p style="margin-bottom: 30px; font-size: 1.1rem;">Get the latest insights on construction, technology, and innovation</p>
            <a href="../subscribe.html" style="background: white; color: #667eea; padding: 12px 30px; border-radius: 25px; text-decoration: none; font-weight: 500; display: inline-block; transition: all 0.3s ease;">Subscribe Now</a>
        </div>
    </section>';
            
            // Füge Subscribe-Section vor dem Footer ein
            $content = str_replace('<footer>', $subscribeSection . '<footer>', $content);
            
            file_put_contents($blogDir . '/' . $file, $content);
            echo "✅ Subscribe-Link zu {$file} hinzugefügt\n";
        }
    }
    
    // Erstelle einfaches Subscribe-Formular als separate Datei
    $simpleSubscribe = '<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Subscribe to NDASI Updates</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <!-- NDASI Header -->
    <header>
        <div class="nav-container">
            <a href="index.html" class="logo"><img src="NDASI_Logo_MASTER.PNG" alt="Ndasi Logo" style="height: 40px; width: auto;"></a>
            <div class="mobile-menu-btn" onclick="toggleMenu()">
                <span></span>
                <span></span>
                <span></span>
            </div>
            <nav class="nav-links" id="navLinks">
                <a href="about.html">About</a>
                <a href="production.html">Production</a>
                <a href="products.html">Products</a>
                <a href="services.html">Services</a>
                <a href="future.html">Innovation</a>
                <a href="blog/">Blog</a>
                <a href="contact.html">Contact</a>
            </nav>
        </div>
    </header>

    <section style="padding: 80px 0; background: #f8f9fa;">
        <div class="container">
            <div style="max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
                <h2 style="text-align: center; margin-bottom: 30px; color: var(--text-primary);">Subscribe to NDASI Updates</h2>
                
                <form id="subscriptionForm" style="text-align: center;">
                    <div style="margin-bottom: 20px;">
                        <input type="email" id="email" name="email" required placeholder="your@email.com" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; font-size: 16px;">
                    </div>
                    
                    <div style="margin-bottom: 20px;">
                        <select id="language" name="language" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; font-size: 16px;">
                            <option value="en">English</option>
                            <option value="fr">Français</option>
                        </select>
                    </div>
                    
                    <div style="margin-bottom: 30px; text-align: left;">
                        <div style="margin-bottom: 10px;">
                            <input type="checkbox" id="newsletter" name="newsletter" checked style="margin-right: 10px;">
                            <label for="newsletter">Newsletter (monthly updates)</label>
                        </div>
                        <div>
                            <input type="checkbox" id="notifications" name="notifications" checked style="margin-right: 10px;">
                            <label for="notifications">Blog Notifications (new articles)</label>
                        </div>
                    </div>
                    
                    <button type="submit" style="background: #3498db; color: white; padding: 12px 40px; border: none; border-radius: 5px; cursor: pointer; font-size: 16px;">Subscribe</button>
                </form>
                
                <div id="message" style="margin-top: 20px; padding: 10px; border-radius: 5px; display: none;"></div>
            </div>
        </div>
    </section>

    <footer>
        <div class="footer-content">
            <div class="footer-links">
                <a href="privacy.html">Privacy Policy</a>
                <a href="terms.html">Terms of Use</a>
                <a href="refunds.html">Sales and Refunds</a>
                <a href="legal.html">Legal</a>
            </div>
            <p>Copyright © 2023 Ndasi Owona.</p>
        </div>
    </footer>

    <script>
    document.getElementById("subscriptionForm").addEventListener("submit", function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const messageDiv = document.getElementById("message");
        const submitBtn = this.querySelector("button[type=\"submit\"]");
        
        submitBtn.disabled = true;
        submitBtn.textContent = "Subscribing...";
        messageDiv.style.display = "none";
        
        fetch("newsletter-subscribe.php", {
            method: "POST",
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            messageDiv.style.display = "block";
            messageDiv.className = data.success ? "success" : "error";
            messageDiv.innerHTML = "<style>.success { background: #d4edda; color: #155724; border: 1px solid #c3e6cb; } .error { background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }</style>" + data.message;
            
            if (data.success) {
                document.getElementById("subscriptionForm").reset();
            }
        })
        .catch(error => {
            messageDiv.style.display = "block";
            messageDiv.className = "error";
            messageDiv.textContent = "An error occurred. Please try again.";
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = "Subscribe";
        });
    });

    function toggleMenu() {
        const navLinks = document.getElementById("navLinks");
        navLinks.classList.toggle("active");
    }
    </script>
</body>
</html>';
    
    file_put_contents('/www/subscribe.html', $simpleSubscribe);
    echo "✅ Einfaches Subscribe-Formular erstellt\n";
    
    echo "\n🎉 Blog-Subscribe-Links erfolgreich hinzugefügt!\n";
    echo "📧 Subscribe-Formular: https://ndasi.com/subscribe.html\n";
    echo "📰 Blog mit Subscribe-Links: https://ndasi.com/blog/\n";
}

updateBlogSubscribeLinks();
?>

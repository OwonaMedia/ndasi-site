<?php
// Erstellt eine einfache Test-Blog-Datei

$testContent = '<!DOCTYPE html>
<html>
<head>
    <title>Test Blog Post - NDASI</title>
    <link rel="stylesheet" href="../style.css">
</head>
<body>
    <header>
        <div class="nav-container">
            <a href="../index.html" class="logo"><img src="../NDASI_Logo_MASTER.PNG" alt="Ndasi Logo" style="height: 40px; width: auto;"></a>
            <div class="mobile-menu-btn" onclick="toggleMenu()">
                <span></span><span></span><span></span>
            </div>
            <nav class="nav-links" id="navLinks">
                <a href="../about.html">About</a>
                <a href="../production.html">Production</a>
                <a href="../products.html">Products</a>
                <a href="../services.html">Services</a>
                <a href="../future.html">Innovation</a>
                <a href="index.html">Blog</a>
                <a href="../contact.html">Contact</a>
            </nav>
        </div>
    </header>
    
    <section class="page-hero" style="padding-top: 205px; height: 60vh; display: flex; align-items: center; justify-content: center;">
        <div class="hero-text-plaque">
            <h1>Test Blog Post</h1>
            <p>Erster Blog-Post des NDASI Blog-Systems</p>
        </div>
    </section>
    
    <section style="padding: 80px 0;">
        <div class="container">
            <div style="max-width: 800px; margin: 0 auto;">
                <p>Dies ist ein Test-Blog-Post, der zeigt, dass das Blog-System funktioniert!</p>
                <p>Das Bootstrap-Template wurde erfolgreich mit dem NDASI Header und Footer integriert.</p>
                <p><strong>Features:</strong></p>
                <ul>
                    <li>Responsive Design</li>
                    <li>NDASI Branding</li>
                    <li>Mobile-Menü</li>
                    <li>Footer Integration</li>
                </ul>
            </div>
        </div>
    </section>
    
    <footer>
        <div class="footer-content">
            <div class="footer-links">
                <a href="../privacy.html">Privacy Policy</a>
                <a href="../terms.html">Terms of Use</a>
                <a href="../refunds.html">Sales and Refunds</a>
                <a href="../legal.html">Legal</a>
            </div>
            <p>Copyright © 2023 Ndasi Owona.</p>
        </div>
    </footer>
    
    <div class="whatsapp-float" onclick="openWhatsApp()">
        <i class="fab fa-whatsapp"></i>
        <div class="whatsapp-tooltip">Chat with us on WhatsApp</div>
    </div>
    
    <div class="facebook-float" onclick="openFacebook()">
        <i class="fab fa-facebook-messenger"></i>
        <div class="facebook-tooltip">Message us on Facebook</div>
    </div>
    
    <script>
    function toggleMenu() {
        const navLinks = document.getElementById("navLinks");
        navLinks.classList.toggle("active");
    }
    
    function openWhatsApp() {
        window.open("https://wa.me/237670174728", "_blank");
    }
    
    function openFacebook() {
        window.open("https://www.facebook.com/share/1APmrPkpQQ/?mibextid=wwXIfr", "_blank");
    }
    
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

file_put_contents('test-blog-post.html', $testContent);
echo "✅ Test-Blog-Post erstellt: test-blog-post.html\n";
echo "📍 URL: https://ndasi.com/test-blog-post.html\n";
?>

<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $data = json_decode(file_get_contents("php://input"), true);
    
    if ($data && isset($data["title"])) {
        $title = $data["title"];
        $slug = strtolower(trim(preg_replace("/[^A-Za-z0-9-]+/", "-", $title)));
        $filename = $slug . ".html";
        
        $image = $data["image"] ?? "https://source.unsplash.com/featured/800x600/?construction+africa";
        $content = $data["content"] ?? "<p>Content coming soon...</p>";
        $category = $data["category"] ?? "general";
        $excerpt = $data["excerpt"] ?? substr(strip_tags($content), 0, 150) . "...";
        
        // Erstelle Blog-Post mit NDASI Design
        $postContent = '<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
    <meta name="description" content="' . htmlspecialchars($excerpt) . '" />
    <meta name="author" content="NDASI Team" />
    <title>' . htmlspecialchars($title) . ' - NDASI Blog</title>
    <link rel="stylesheet" href="../style.css">
</head>
<body>
    <!-- NDASI Header -->
    <header>
        <div class="nav-container">
            <a href="../index.html" class="logo"><img src="../NDASI_Logo_MASTER.PNG" alt="Ndasi Logo" style="height: 40px; width: auto;"></a>
            <div class="mobile-menu-btn" onclick="toggleMenu()">
                <span></span>
                <span></span>
                <span></span>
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

    <!-- Hero Section -->
    <section class="page-hero" style="height: 60vh; display: flex; align-items: center; justify-content: center; text-align: center; padding-top: 205px; background-image: url(\' . $image . \'); background-size: cover; background-position: center;">
        <div style="max-width: 900px;">
            <div class="hero-text-plaque">
                <h1 class="page-headline">' . htmlspecialchars($title) . '</h1>
                <div style="font-size: 1.2rem; color: var(--text-secondary); margin-bottom: 20px;">
                    <span>Category: ' . ucfirst($category) . '</span> | 
                    <span>By NDASI Team</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Post Content -->
    <section style="padding: 80px 0;">
        <div class="container">
            <div style="max-width: 800px; margin: 0 auto;">
                <div style="background: white; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); padding: 40px; margin-bottom: 40px;">
                    ' . $content . '
                </div>
                
                <!-- Share Section -->
                <div style="background: #f8f9fa; border-radius: 10px; padding: 30px; text-align: center;">
                    <h3 style="margin-bottom: 20px; color: var(--text-primary);">Share this post</h3>
                    <div style="display: flex; justify-content: center; gap: 15px;">
                        <button onclick="shareOnFacebook()" style="background: #1877f2; color: white; border: none; padding: 12px 20px; border-radius: 25px; cursor: pointer; display: flex; align-items: center; gap: 8px;">
                            <i class="fab fa-facebook-f"></i> Facebook
                        </button>
                        <button onclick="shareOnTwitter()" style="background: #1da1f2; color: white; border: none; padding: 12px 20px; border-radius: 25px; cursor: pointer; display: flex; align-items: center; gap: 8px;">
                            <i class="fab fa-twitter"></i> Twitter
                        </button>
                        <button onclick="shareOnWhatsApp()" style="background: #25d366; color: white; border: none; padding: 12px 20px; border-radius: 25px; cursor: pointer; display: flex; align-items: center; gap: 8px;">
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
                <a href="../privacy.html">Privacy Policy</a>
                <a href="../terms.html">Terms of Use</a>
                <a href="../refunds.html">Sales and Refunds</a>
                <a href="../legal.html">Legal</a>
            </div>
            <p>Copyright © 2023 Ndasi Owona.</p>
        </div>
    </footer>

    <!-- Social Media Chat Widgets -->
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

    function shareOnFacebook() {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent(document.title);
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`, "_blank");
    }

    function shareOnTwitter() {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent(document.title + " #NDASI #Cameroon");
        window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, "_blank");
    }

    function shareOnWhatsApp() {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent(document.title + " - Check this out!");
        window.open(`https://wa.me/?text=${text}%20${url}`, "_blank");
    }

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
        
        file_put_contents($blogDir . "/" . $filename, $postContent);
        
        echo json_encode([
            "success" => true,
            "url" => "https://ndasi.com/blog/" . $filename,
            "filename" => $filename
        ]);
    } else {
        echo json_encode(["success" => false, "error" => "Invalid data"]);
    }
} else {
    echo json_encode(["status" => "NDASI Blog API", "ready" => true]);
}
?>
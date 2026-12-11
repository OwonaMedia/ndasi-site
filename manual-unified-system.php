<?php
// Manuell das vereinheitlichte Newsletter-System erstellen

// Erweitere newsletter-subscribe.php
$unifiedSubscribe = '<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// Vereinheitlichtes Newsletter- und Blog-Benachrichtigungs-System

function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

function loadSubscribers() {
    $file = __DIR__ . "/newsletter_subscribers.json";
    if (!file_exists($file)) {
        return [];
    }
    $data = json_decode(file_get_contents($file), true);
    return is_array($data) ? $data : [];
}

function saveSubscribers($subscribers) {
    $file = __DIR__ . "/newsletter_subscribers.json";
    return file_put_contents($file, json_encode($subscribers, JSON_PRETTY_PRINT));
}

function isAlreadySubscribed($email, $subscribers) {
    foreach ($subscribers as $subscriber) {
        if (strtolower($subscriber["email"]) === strtolower($email)) {
            return true;
        }
    }
    return false;
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $email = trim($_POST["email"] ?? "");
    $language = trim($_POST["language"] ?? "en");
    $notifications = isset($_POST["notifications"]) ? (bool)$_POST["notifications"] : true;
    $newsletter = isset($_POST["newsletter"]) ? (bool)$_POST["newsletter"] : true;
    
    // Validierung
    if (!validateEmail($email)) {
        echo json_encode([
            "success" => false,
            "message" => "Bitte geben Sie eine gültige E-Mail-Adresse ein."
        ]);
        exit;
    }
    
    if (!$notifications && !$newsletter) {
        echo json_encode([
            "success" => false,
            "message" => "Bitte wählen Sie mindestens eine Option aus."
        ]);
        exit;
    }
    
    // Lade bestehende Abonnenten
    $subscribers = loadSubscribers();
    
    // Prüfe ob bereits registriert
    if (isAlreadySubscribed($email, $subscribers)) {
        echo json_encode([
            "success" => false,
            "message" => "Diese E-Mail-Adresse ist bereits registriert."
        ]);
        exit;
    }
    
    // Neuen Abonnenten hinzufügen
    $newSubscriber = [
        "email" => $email,
        "language" => $language,
        "notifications" => $notifications,
        "newsletter" => $newsletter,
        "subscribed_at" => date("Y-m-d H:i:s"),
        "status" => "active"
    ];
    
    $subscribers[] = $newSubscriber;
    
    // Speichere aktualisierte Liste
    if (saveSubscribers($subscribers)) {
        $message = "Erfolgreich registriert für: ";
        $options = [];
        if ($newsletter) $options[] = "Newsletter";
        if ($notifications) $options[] = "Blog-Benachrichtigungen";
        $message .= implode(" und ", $options);
        
        echo json_encode([
            "success" => true,
            "message" => $message . "!"
        ]);
    } else {
        echo json_encode([
            "success" => false,
            "message" => "Fehler beim Speichern. Bitte versuchen Sie es später erneut."
        ]);
    }
    
} elseif ($_SERVER["REQUEST_METHOD"] === "GET") {
    // API-Info zurückgeben
    echo json_encode([
        "api" => "NDASI Unified Newsletter System",
        "version" => "2.0",
        "features" => [
            "newsletter" => "Regelmäßige Newsletter",
            "notifications" => "Blog-Benachrichtigungen",
            "multilingual" => "EN/FR Unterstützung"
        ],
        "endpoints" => [
            "POST /newsletter-subscribe.php" => "Registrierung",
            "GET /send-newsletter.php" => "Benachrichtigungen versenden"
        ]
    ]);
}
?>';

file_put_contents('/www/newsletter-subscribe.php', $unifiedSubscribe);
echo "✅ Erweitertes Newsletter-System erstellt\n";

// Erstelle vereinheitlichtes Registrierungsformular
$registrationForm = '<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Subscribe to NDASI Updates</title>
    <link rel="stylesheet" href="style.css">
    <style>
        .subscription-form {
            max-width: 500px;
            margin: 50px auto;
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        .form-group {
            margin-bottom: 20px;
        }
        .form-group label {
            display: block;
            margin-bottom: 5px;
            font-weight: 500;
        }
        .form-group input, .form-group select {
            width: 100%;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 5px;
            font-size: 16px;
        }
        .checkbox-group {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 10px;
        }
        .checkbox-group input[type="checkbox"] {
            width: auto;
            margin: 0;
        }
        .btn {
            background: #3498db;
            color: white;
            padding: 12px 30px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
            width: 100%;
        }
        .btn:hover {
            background: #2980b9;
        }
        .message {
            margin-top: 20px;
            padding: 10px;
            border-radius: 5px;
            display: none;
        }
        .success {
            background: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
        }
        .error {
            background: #f8d7da;
            color: #721c24;
            border: 1px solid #f5c6cb;
        }
    </style>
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
            <div class="subscription-form">
                <h2 style="text-align: center; margin-bottom: 30px; color: var(--text-primary);">Subscribe to NDASI Updates</h2>
                
                <form id="subscriptionForm">
                    <div class="form-group">
                        <label for="email">Email Address *</label>
                        <input type="email" id="email" name="email" required placeholder="your@email.com">
                    </div>
                    
                    <div class="form-group">
                        <label for="language">Preferred Language</label>
                        <select id="language" name="language">
                            <option value="en">English</option>
                            <option value="fr">Français</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label>What would you like to receive?</label>
                        <div class="checkbox-group">
                            <input type="checkbox" id="newsletter" name="newsletter" checked>
                            <label for="newsletter">Newsletter (monthly updates, news, tips)</label>
                        </div>
                        <div class="checkbox-group">
                            <input type="checkbox" id="notifications" name="notifications" checked>
                            <label for="notifications">Blog Notifications (new articles immediately)</label>
                        </div>
                    </div>
                    
                    <button type="submit" class="btn">Subscribe Now</button>
                </form>
                
                <div id="message" class="message"></div>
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
        
        // Disable button
        submitBtn.disabled = true;
        submitBtn.textContent = "Subscribing...";
        
        // Hide previous message
        messageDiv.style.display = "none";
        
        fetch("newsletter-subscribe.php", {
            method: "POST",
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            messageDiv.style.display = "block";
            messageDiv.className = "message " + (data.success ? "success" : "error");
            messageDiv.textContent = data.message;
            
            if (data.success) {
                // Reset form
                document.getElementById("subscriptionForm").reset();
            }
        })
        .catch(error => {
            messageDiv.style.display = "block";
            messageDiv.className = "message error";
            messageDiv.textContent = "An error occurred. Please try again.";
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = "Subscribe Now";
        });
    });

    function toggleMenu() {
        const navLinks = document.getElementById("navLinks");
        navLinks.classList.toggle("active");
    }
    </script>
</body>
</html>';

file_put_contents('/www/subscribe.html', $registrationForm);
echo "✅ Vereinheitlichtes Registrierungsformular erstellt\n";

echo "🎉 Vereinheitlichtes Newsletter-System bereit!\n";
?>

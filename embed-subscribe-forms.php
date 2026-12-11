<?php
// Bettet Subscribe-Formulare direkt in Hauptseiten ein

function embedSubscribeForms() {
    echo "📝 Betten Subscribe-Formulare in Hauptseiten ein...\n\n";
    
    // Englische Version des Subscribe-Formulars
    $subscribeFormEN = '
    <!-- Newsletter Subscription Section -->
    <section style="padding: 80px 0; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white;">
        <div class="container">
            <div style="max-width: 800px; margin: 0 auto; text-align: center;">
                <h2 style="margin-bottom: 20px; font-size: 2.5rem;">Subscribe to NDASI Updates</h2>
                <p style="margin-bottom: 40px; font-size: 1.2rem; opacity: 0.9;">Get the latest insights on construction, technology, and innovation delivered to your inbox</p>
                
                <div style="background: white; padding: 40px; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
                    <form id="subscriptionFormEN" style="text-align: left;">
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 25px;">
                            <div>
                                <label for="emailEN" style="display: block; margin-bottom: 8px; color: var(--text-primary); font-weight: 500;">Email Address *</label>
                                <input type="email" id="emailEN" name="email" required placeholder="your@email.com" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 8px; font-size: 16px; box-sizing: border-box;">
                            </div>
                            <div>
                                <label for="languageEN" style="display: block; margin-bottom: 8px; color: var(--text-primary); font-weight: 500;">Preferred Language</label>
                                <select id="languageEN" name="language" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 8px; font-size: 16px; box-sizing: border-box;">
                                    <option value="en">English</option>
                                    <option value="fr">Français</option>
                                </select>
                            </div>
                        </div>
                        
                        <div style="margin-bottom: 30px;">
                            <label style="display: block; margin-bottom: 15px; color: var(--text-primary); font-weight: 500;">What would you like to receive?</label>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                                <div style="display: flex; align-items: center; padding: 15px; border: 1px solid #e0e0e0; border-radius: 8px; background: #f8f9fa;">
                                    <input type="checkbox" id="newsletterEN" name="newsletter" checked style="margin-right: 12px; width: 18px; height: 18px;">
                                    <div>
                                        <label for="newsletterEN" style="margin: 0; font-weight: 600; color: var(--text-primary); cursor: pointer;">Newsletter</label>
                                        <p style="margin: 4px 0 0 0; font-size: 0.9rem; color: var(--text-secondary);">Monthly updates & insights</p>
                                    </div>
                                </div>
                                <div style="display: flex; align-items: center; padding: 15px; border: 1px solid #e0e0e0; border-radius: 8px; background: #f8f9fa;">
                                    <input type="checkbox" id="notificationsEN" name="notifications" checked style="margin-right: 12px; width: 18px; height: 18px;">
                                    <div>
                                        <label for="notificationsEN" style="margin: 0; font-weight: 600; color: var(--text-primary); cursor: pointer;">Blog Notifications</label>
                                        <p style="margin: 4px 0 0 0; font-size: 0.9rem; color: var(--text-secondary);">New articles instantly</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div style="text-align: center;">
                            <button type="submit" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 15px 40px; border: none; border-radius: 25px; cursor: pointer; font-size: 16px; font-weight: 600; transition: all 0.3s ease;">Subscribe Now</button>
                        </div>
                    </form>
                    
                    <div id="messageEN" style="margin-top: 20px; padding: 12px; border-radius: 8px; display: none; text-align: center; font-weight: 500;"></div>
                </div>
            </div>
        </div>
    </section>';
    
    // Französische Version des Subscribe-Formulars
    $subscribeFormFR = '
    <!-- Newsletter Subscription Section -->
    <section style="padding: 80px 0; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white;">
        <div class="container">
            <div style="max-width: 800px; margin: 0 auto; text-align: center;">
                <h2 style="margin-bottom: 20px; font-size: 2.5rem;">Abonnez-vous aux mises à jour NDASI</h2>
                <p style="margin-bottom: 40px; font-size: 1.2rem; opacity: 0.9;">Recevez les dernières perspectives sur la construction, la technologie et l\'innovation dans votre boîte mail</p>
                
                <div style="background: white; padding: 40px; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
                    <form id="subscriptionFormFR" style="text-align: left;">
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 25px;">
                            <div>
                                <label for="emailFR" style="display: block; margin-bottom: 8px; color: var(--text-primary); font-weight: 500;">Adresse e-mail *</label>
                                <input type="email" id="emailFR" name="email" required placeholder="votre@email.com" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 8px; font-size: 16px; box-sizing: border-box;">
                            </div>
                            <div>
                                <label for="languageFR" style="display: block; margin-bottom: 8px; color: var(--text-primary); font-weight: 500;">Langue préférée</label>
                                <select id="languageFR" name="language" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 8px; font-size: 16px; box-sizing: border-box;">
                                    <option value="fr">Français</option>
                                    <option value="en">English</option>
                                </select>
                            </div>
                        </div>
                        
                        <div style="margin-bottom: 30px;">
                            <label style="display: block; margin-bottom: 15px; color: var(--text-primary); font-weight: 500;">Que souhaitez-vous recevoir ?</label>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                                <div style="display: flex; align-items: center; padding: 15px; border: 1px solid #e0e0e0; border-radius: 8px; background: #f8f9fa;">
                                    <input type="checkbox" id="newsletterFR" name="newsletter" checked style="margin-right: 12px; width: 18px; height: 18px;">
                                    <div>
                                        <label for="newsletterFR" style="margin: 0; font-weight: 600; color: var(--text-primary); cursor: pointer;">Newsletter</label>
                                        <p style="margin: 4px 0 0 0; font-size: 0.9rem; color: var(--text-secondary);">Mises à jour mensuelles</p>
                                    </div>
                                </div>
                                <div style="display: flex; align-items: center; padding: 15px; border: 1px solid #e0e0e0; border-radius: 8px; background: #f8f9fa;">
                                    <input type="checkbox" id="notificationsFR" name="notifications" checked style="margin-right: 12px; width: 18px; height: 18px;">
                                    <div>
                                        <label for="notificationsFR" style="margin: 0; font-weight: 600; color: var(--text-primary); cursor: pointer;">Notifications blog</label>
                                        <p style="margin: 4px 0 0 0; font-size: 0.9rem; color: var(--text-secondary);">Nouveaux articles instantanément</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div style="text-align: center;">
                            <button type="submit" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 15px 40px; border: none; border-radius: 25px; cursor: pointer; font-size: 16px; font-weight: 600; transition: all 0.3s ease;">S\'abonner maintenant</button>
                        </div>
                    </form>
                    
                    <div id="messageFR" style="margin-top: 20px; padding: 12px; border-radius: 8px; display: none; text-align: center; font-weight: 500;"></div>
                </div>
            </div>
        </div>
    </section>';
    
    // JavaScript für beide Formulare
    $subscribeJS = '
    <script>
    // Englische Version
    document.getElementById("subscriptionFormEN")?.addEventListener("submit", function(e) {
        e.preventDefault();
        handleSubscription(this, "messageEN");
    });
    
    // Französische Version
    document.getElementById("subscriptionFormFR")?.addEventListener("submit", function(e) {
        e.preventDefault();
        handleSubscription(this, "messageFR");
    });
    
    function handleSubscription(form, messageId) {
        const formData = new FormData(form);
        const messageDiv = document.getElementById(messageId);
        const submitBtn = form.querySelector("button[type=\"submit\"]");
        
        submitBtn.disabled = true;
        submitBtn.textContent = messageId.includes("FR") ? "Abonnement..." : "Subscribing...";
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
                form.reset();
            }
        })
        .catch(error => {
            messageDiv.style.display = "block";
            messageDiv.className = "error";
            messageDiv.textContent = messageId.includes("FR") ? "Une erreur s\'est produite. Veuillez réessayer." : "An error occurred. Please try again.";
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = messageId.includes("FR") ? "S\'abonner maintenant" : "Subscribe Now";
        });
    }
    </script>';
    
    // Füge englische Version zu index.html hinzu
    $indexContent = file_get_contents('/www/index.html');
    
    // Entferne alte Subscribe-Section falls vorhanden
    $indexContent = preg_replace('/<!-- Newsletter Subscription Section -->[\s\S]*?<!-- \/Newsletter Subscription Section -->/', '', $indexContent);
    
    // Füge neue Subscribe-Section vor dem Footer hinzu
    $indexContent = str_replace('<footer>', $subscribeFormEN . '<footer>', $indexContent);
    
    // Füge JavaScript vor </body> hinzu
    $indexContent = str_replace('</body>', $subscribeJS . "\n</body>", $indexContent);
    
    file_put_contents('/www/index.html', $indexContent);
    echo "✅ Subscribe-Formular zu index.html hinzugefügt\n";
    
    // Füge französische Version zu index-fr.html hinzu
    $indexFrContent = file_get_contents('/www/index-fr.html');
    
    // Entferne alte Subscribe-Section falls vorhanden
    $indexFrContent = preg_replace('/<!-- Newsletter Subscription Section -->[\s\S]*?<!-- \/Newsletter Subscription Section -->/', '', $indexFrContent);
    
    // Füge neue Subscribe-Section vor dem Footer hinzu
    $indexFrContent = str_replace('<footer>', $subscribeFormFR . '<footer>', $indexFrContent);
    
    // Füge JavaScript vor </body> hinzu
    $indexFrContent = str_replace('</body>', $subscribeJS . "\n</body>", $indexFrContent);
    
    file_put_contents('/www/index-fr.html', $indexFrContent);
    echo "✅ Subscribe-Formular zu index-fr.html hinzugefügt\n";
    
    // Entferne Subscribe-Links aus Blog-Seiten (da jetzt direkt auf Hauptseiten verfügbar)
    $blogFiles = ['/www/blog/index.html', '/www/blog/index-fr.html'];
    
    foreach ($blogFiles as $blogFile) {
        if (file_exists($blogFile)) {
            $blogContent = file_get_contents($blogFile);
            
            // Entferne Subscribe-Section aus Blog
            $blogContent = preg_replace('/<!-- Newsletter Subscription -->[\s\S]*?<!-- \/Newsletter Subscription -->/', '', $blogContent);
            $blogContent = preg_replace('/<section style="padding: 60px 0; background: linear-gradient[^>]*>[\s\S]*?<\/section>/', '', $blogContent);
            
            file_put_contents($blogFile, $blogContent);
            echo "✅ Subscribe-Section aus Blog entfernt: " . basename($blogFile) . "\n";
        }
    }
    
    echo "\n🎉 Subscribe-Formulare erfolgreich in Hauptseiten eingebettet!\n";
    echo "🏠 EN-Version: https://ndasi.com/ (mit Subscribe-Formular)\n";
    echo "🏠 FR-Version: https://ndasi.com/index-fr.html (mit Subscribe-Formular)\n";
    echo "📰 Blog: https://ndasi.com/blog/ (ohne Subscribe-Section)\n";
}

embedSubscribeForms();
?>

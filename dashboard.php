<?php
require_once __DIR__ . '/ndasi_auth_gate.php';
// Blog Management Dashboard - NEUE VERTEILUNG: 40% Bau, 10% Tech-Neu, 15% Tech-Alt, 10% Musik, 25% Gesellschaft
header('Content-Type: text/html; charset=utf-8');

require_once __DIR__ . '/ndasi_db.php';
try {
    $pdo = ndasi_pdo();
} catch (Throwable $e) {
    die('Datenbankverbindung fehlgeschlagen');
}

// Hilfsfunktionen
function getStats() {
    global $pdo;
    $stmt = $pdo->query("SELECT COUNT(*) as total_posts, SUM(views) as total_views FROM blog_posts WHERE status = 'published'");
    return $stmt->fetch();
}

function getSubscribers($limit = 100) {
    global $pdo;
    $stmt = $pdo->prepare("SELECT * FROM newsletter_subscribers ORDER BY subscribed_at DESC LIMIT ?");
    $stmt->execute([$limit]);
    return $stmt->fetchAll();
}

function sendNewsletter($subject, $content, $language = null) {
    global $pdo;

    if ($language) {
        $stmt = $pdo->prepare("SELECT email FROM newsletter_subscribers WHERE status = 'active' AND newsletter = TRUE AND language = ?");
        $stmt->execute([$language]);
    } else {
        $stmt = $pdo->query("SELECT email FROM newsletter_subscribers WHERE status = 'active' AND newsletter = TRUE");
    }

    $subscribers = $stmt->fetchAll(PDO::FETCH_COLUMN);
    $success_count = 0;
    $headers = "MIME-Version: 1.0\r\nContent-type: text/html; charset=UTF-8\r\nFrom: NDASI <info@ndasi.com>\r\n";
    foreach ($subscribers as $email) {
        if (@mail((string)$email, '=?UTF-8?B?' . base64_encode($subject) . '?=', $content, $headers)) {
            $success_count++;
        }
    }

    $stmt = $pdo->prepare("INSERT INTO newsletter_campaigns (subject, content, language, sent_at, recipient_count, status) VALUES (?, ?, ?, NOW(), ?, 'sent')");
    $stmt->execute([$subject, $content, $language, $success_count]);

    return $success_count;
}

function getSetting($key) {
    global $pdo;
    $stmt = $pdo->prepare("SELECT setting_value FROM blog_settings WHERE setting_key = ?");
    $stmt->execute([$key]);
    return $stmt->fetchColumn() ?: '';
}

function updateSetting($key, $value) {
    global $pdo;
    $stmt = $pdo->prepare("INSERT INTO blog_settings (setting_key, setting_value, updated_at) VALUES (?, ?, NOW()) ON CONFLICT (setting_key) DO UPDATE SET setting_value = EXCLUDED.setting_value, updated_at = NOW()");
    $stmt->execute([$key, $value]);
}

// Aktionen verarbeiten
$action = $_GET['action'] ?? '';
$message = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!ndasi_csrf_ok()) {
        http_response_code(403);
        $message = 'CSRF-Token ungültig. Bitte Seite neu laden und erneut versuchen.';
    } else {
    if (isset($_POST['update_settings'])) {
        updateSetting('generation_interval', $_POST['generation_interval']);
        updateSetting('api_key_deepseek', $_POST['api_key_deepseek']);
        updateSetting('api_key_pollinations', $_POST['api_key_pollinations']);
        updateSetting('categories', $_POST['categories']);
        updateSetting('max_posts_display', $_POST['max_posts_display']);
        updateSetting('auto_publish', isset($_POST['auto_publish']) ? 'true' : 'false');
        updateSetting('quality_check_enabled', isset($_POST['quality_check_enabled']) ? 'true' : 'false');
        updateSetting('social_enabled', isset($_POST['social_enabled']) ? 'true' : 'false');
        updateSetting('social_facebook_enabled', isset($_POST['social_facebook_enabled']) ? 'true' : 'false');
        updateSetting('social_instagram_enabled', isset($_POST['social_instagram_enabled']) ? 'true' : 'false');
        updateSetting('social_post_language', $_POST['social_post_language'] ?? 'en');
        updateSetting('facebook_page_id', trim((string)($_POST['facebook_page_id'] ?? '')));
        if (trim((string)($_POST['facebook_page_access_token'] ?? '')) !== '') {
            updateSetting('facebook_page_access_token', trim((string)$_POST['facebook_page_access_token']));
        }
        updateSetting('instagram_business_account_id', trim((string)($_POST['instagram_business_account_id'] ?? '')));
        updateSetting('meta_app_id', trim((string)($_POST['meta_app_id'] ?? '')));
        $message = 'Einstellungen gespeichert!';
    }
    
    if (isset($_POST['create_post'])) {
        $slug = strtolower(preg_replace('/[^a-z0-9]+/', '-', strtolower($_POST['title'])));
        $tags = array_values(array_filter(array_map('trim', explode(',', (string)$_POST['tags']))));
        $pair = $pdo->query("SELECT gen_random_uuid()")->fetchColumn();
        $stmt = $pdo->prepare("INSERT INTO blog_posts (pair_id, title, slug, content_html, excerpt, category, tags, status, language, quality_status, published_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pass', CASE WHEN ? = 'published' THEN NOW() ELSE NULL END)");
        $stmt->execute([
            $pair,
            $_POST['title'],
            $slug,
            $_POST['content'],
            $_POST['excerpt'],
            $_POST['category'],
            $tags,
            $_POST['status'],
            $_POST['language'],
            $_POST['status'],
        ]);
        $message = 'Blog-Post erstellt!';
    }

    if (isset($_POST['approve_hold'])) {
        $stmt = $pdo->prepare("UPDATE blog_posts SET status='published', quality_status='pass', published_at=COALESCE(published_at, NOW()), updated_at=NOW() WHERE id = ?");
        $stmt->execute([$_POST['post_id']]);
        $message = 'HOLD-Beitrag veröffentlicht.';
    }

    if (isset($_POST['delete_post'])) {
        $stmt = $pdo->prepare("DELETE FROM blog_posts WHERE id = ?");
        $stmt->execute([$_POST['post_id']]);
        $message = 'Blog-Post gelöscht!';
    }

    if (isset($_POST['send_newsletter'])) {
        $sent_count = sendNewsletter($_POST['newsletter_subject'], $_POST['newsletter_content'], $_POST['newsletter_language'] ?: null);
        $message = "Newsletter an {$sent_count} Abonnenten versendet!";
    }
    
    if (isset($_POST['delete_subscriber'])) {
        $stmt = $pdo->prepare("DELETE FROM newsletter_subscribers WHERE id = ?");
        $stmt->execute([$_POST['subscriber_id']]);
        $message = 'Abonnent gelöscht!';
    }
    
    if (isset($_POST['generate_from_questionnaire'])) {
        // NEUE VERTEILUNG: 40% Bau, 10% Tech-Neu, 15% Tech-Alt, 10% Musik, 25% Gesellschaft
        $topic_area = $_POST['q_topic_area'];     // 40% Bausektor
        $new_tech = $_POST['q_new_tech'];         // 10% Neue Technologie
        $old_tech = $_POST['q_old_tech'];         // 15% Alte Technologie
        $music_trends = $_POST['q_music_trends']; // 10% Musik-Trends
        $social_topic = $_POST['q_social_topic']; // 25% Gesellschaftliche Themen
        $tone = $_POST['q_tone'];                // Kommunikationsstil
        $language = $_POST['language'] ?? 'en';
        
        // Themen-Mappings für verschiedene Bereiche
        $construction_topics = [
            'stabilised_earth_blocks' => 'Stabilised Earth Blocks (SEB) - Moderne Bautechnologie',
            'cement_quality' => 'Zement-Qualität & Industriestandards in Kamerun',
            'concrete_blocks' => 'Betonsteine & Hohlblöcke - Zukunft der Konstruktion',
            'sustainable_construction' => 'Nachhaltiges Bauen in tropischem Klima',
            'cost_optimization' => 'Kostenoptimierung im kamerunischen Bauwesen',
            'building_techniques' => 'Moderne Bautechniken für Afrika',
            'quality_control' => 'Qualitätssicherung in der Bauwirtschaft',
            'rural_housing' => 'Ländlicher Wohnungsbau in Kamerun'
        ];
        
        $new_tech_topics = [
            'ai_automation' => 'KI & Automatisierung in der modernen Wirtschaft',
            'digital_transformation' => 'Digitale Transformation von Unternehmen',
            'cloud_computing' => 'Cloud-Computing & Datenmanagement',
            'iot_internet' => 'Internet der Dinge (IoT) Anwendungen',
            'blockchain_tech' => 'Blockchain-Technologie & Kryptowährungen',
            'renewable_energy' => 'Erneuerbare Energien & grüne Technologien',
            'biotechnology' => 'Biotechnologie & medizinische Innovationen',
            'space_technology' => 'Weltraumtechnologie & Satellitenkommunikation'
        ];
        
        $old_tech_topics = [
            'industrial_revolution' => 'Industrielle Revolution & mechanische Innovationen',
            'telecommunication_history' => 'Geschichte der Telekommunikation',
            'automotive_evolution' => 'Evolution der Automobilindustrie',
            'railway_development' => 'Eisenbahnentwicklung & Verkehrswende',
            'printing_press' => 'Druckerpresse & Wissensverbreitung',
            'electricity_discovery' => 'Entdeckung der Elektrizität & Stromversorgung',
            'radio_communication' => 'Funktechnik & drahtlose Kommunikation',
            'photography_evolution' => 'Evolution der Fotografie & Bildmedien'
        ];
        
        $music_topics = [
            'afrobeats_hiphop' => 'Afrobeats & Hip-Hop Fusion in Kamerun',
            'makossa_evolution' => 'Makossa Evolution: Tradition meets Modernity',
            'bikutsi_renaissance' => 'Bikutsi Renaissance in der modernen Musikszene',
            'wedding_music_trends' => 'Hochzeitsmusik-Trends in Kamerun 2026',
            'digital_distribution' => 'Digitale Musikdistribution & Streaming',
            'indie_alternative' => 'Indie & Alternative Musik Szene',
            'brass_band_revival' => 'Brass Band Revival in Kamerun',
            'fusion_genres' => 'Fusion mit westlichen Musikgenres'
        ];
        
        $social_topics = [
            'political_reforms' => 'Politische Reformen in Kamerun 2026',
            'economic_development' => 'Wirtschaftliche Entwicklung & Investitionen',
            'education_system' => 'Bildungssystem & Jugendförderung',
            'healthcare_access' => 'Zugang zu Gesundheitsversorgung',
            'gender_equality' => 'Gleichberechtigung & Frauenrechte',
            'youth_unemployment' => 'Jugendarbeitslosigkeit & Unternehmertum',
            'digital_divide' => 'Digitale Kluft & Internetzugang',
            'cultural_preservation' => 'Kulturelle Identität & Traditionen',
            'urban_rural_divide' => 'Urban-Rural Divide & Stadtentwicklung',
            'social_media_impact' => 'Soziale Medien & Gesellschaftswandel'
        ];
        
        // Zufällige Auswahl aus den Bereichen basierend auf der Auswahl
        $selected_topic = '';
        $selected_category = '';
        
        if ($topic_area === 'construction') {
            $selected_topic = $construction_topics[array_rand($construction_topics)];
            $selected_category = 'construction';
        } elseif ($new_tech === 'new_tech_selected') {
            $selected_topic = $new_tech_topics[array_rand($new_tech_topics)];
            $selected_category = 'new_technology';
        } elseif ($old_tech === 'old_tech_selected') {
            $selected_topic = $old_tech_topics[array_rand($old_tech_topics)];
            $selected_category = 'old_technology';
        } elseif ($music_trends === 'music_selected') {
            $selected_topic = $music_topics[array_rand($music_topics)];
            $selected_category = 'music_trends';
        } elseif ($social_topic === 'social_selected') {
            $selected_topic = $social_topics[array_rand($social_topics)];
            $selected_category = 'social_society';
        }
        
        // Fallback falls nichts ausgewählt
        if (empty($selected_topic)) {
            $selected_topic = $construction_topics[array_rand($construction_topics)];
            $selected_category = 'construction';
        }
        
        // Titel und Content generieren
        $generated_title = $selected_topic;
        
        $generated_content = "# " . $generated_title . "

## Überblick
Dieser Beitrag erkundet ein wichtiges Thema im Kontext von Kamerun und der globalen Entwicklung.

## Wichtige Erkenntnisse

### Aktuelle Entwicklungen
Die Landschaft verändert sich kontinuierlich, mit neuen Herausforderungen und Möglichkeiten.

### Lokaler Kontext
In Kamerun spielen spezifische Faktoren eine entscheidende Rolle bei der Entwicklung und Implementierung.

### Globale Perspektive
Internationale Trends und Entwicklungen beeinflussen auch die lokale Situation.

## Fazit
Die Zukunft bringt spannende Möglichkeiten für Innovation und Wachstum.

*Bleiben Sie informiert über die neuesten Entwicklungen.*";
        
        $excerpt = substr($generated_content, 0, 150) . '...';
        
        $slug = strtolower(preg_replace('/[^a-z0-9]+/', '-', strtolower($generated_title)));
        $tags = array_values(array_filter([$topic_area, $selected_category, 'kamerun', 'ndasi']));
        $pair = $pdo->query("SELECT gen_random_uuid()")->fetchColumn();
        $stmt = $pdo->prepare("INSERT INTO blog_posts (pair_id, title, slug, content_html, excerpt, category, tags, status, language, quality_status) VALUES (?, ?, ?, ?, ?, ?, ?, 'draft', ?, 'hold')");
        $stmt->execute([
            $pair,
            $generated_title,
            $slug,
            nl2br(htmlspecialchars($generated_content, ENT_QUOTES, 'UTF-8')),
            $excerpt,
            $selected_category,
            $tags,
            $language
        ]);
        $message = 'Entwurf in HOLD-Queue gelegt (Dashboard prüfen).';
    }
    }
}

// Daten laden
$settings = [];
$setting_keys = [
    'generation_interval', 'api_key_deepseek', 'api_key_pollinations', 'categories',
    'max_posts_display', 'auto_publish', 'quality_check_enabled',
    'social_enabled', 'social_facebook_enabled', 'social_instagram_enabled',
    'social_post_language', 'facebook_page_id', 'facebook_page_access_token',
    'instagram_business_account_id', 'meta_app_id',
];
foreach ($setting_keys as $key) {
    $settings[$key] = getSetting($key);
}
$social_log = [];
try {
    $social_log = $pdo->query("SELECT platform, status, external_id, left(error_message,120) AS err, created_at FROM social_posts ORDER BY created_at DESC LIMIT 15")->fetchAll();
} catch (Throwable $e) {
    $social_log = [];
}

$stats = getStats();
$newsletter_stats = getSubscribers();
$posts = $pdo->query("SELECT * FROM blog_posts ORDER BY created_at DESC LIMIT 50")->fetchAll();
$hold_posts = $pdo->query("SELECT * FROM blog_posts WHERE quality_status = 'hold' OR (status='draft' AND quality_status IN ('hold','retry')) ORDER BY created_at DESC LIMIT 50")->fetchAll();
$schedule = $pdo->query("SELECT * FROM generation_schedule WHERE id = 1")->fetch() ?: [];

?>
<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NDASI Blog Management Dashboard</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f5f7fa; color: #333; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
        .dashboard-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-bottom: 30px; }
        .card { background: white; border-radius: 10px; padding: 20px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .stat-number { font-size: 2em; font-weight: bold; color: #667eea; }
        .tabs { display: flex; margin-bottom: 20px; border-bottom: 1px solid #ddd; }
        .tab { padding: 10px 20px; cursor: pointer; border-bottom: 3px solid transparent; }
        .tab.active { border-bottom-color: #667eea; color: #667eea; }
        .tab-content { display: none; }
        .tab-content.active { display: block; }
        .form-group { margin-bottom: 15px; }
        .form-group label { display: block; margin-bottom: 5px; font-weight: 500; }
        .form-group input, .form-group textarea, .form-group select { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px; }
        .btn { padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer; font-size: 14px; }
        .btn-primary { background: #667eea; color: white; }
        .btn-danger { background: #e74c3c; color: white; }
        .table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        .table th, .table td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
        .table th { background: #f8f9fa; font-weight: 600; }
        .status-published { color: #27ae60; }
        .status-draft { color: #f39c12; }
        .alert { padding: 15px; margin-bottom: 20px; border-radius: 5px; }
        .alert-success { background: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
    </style>
</head>
<body>
<div style="background:#111;color:#fff;padding:8px 16px;font-family:system-ui,sans-serif"><a href="?logout=1" style="color:#fff">Logout</a></div>
    <div class="header">
        <div class="container">
            <h1>📰 NDASI Blog Management Dashboard</h1>
            <p>Control Center für themenspezifische Blog-Generierung (40% Bau, 10% Tech-Neu, 15% Tech-Alt, 10% Musik, 25% Gesellschaft)</p>
        </div>
    </div>

    <div class="container">
        <?php if ($message): ?>
            <div class="alert alert-success"><?php echo htmlspecialchars($message); ?></div>
        <?php endif; ?>

        <!-- Statistiken -->
        <div class="dashboard-grid">
            <div class="card">
                <h3>📊 Blog-Statistiken</h3>
                <div class="stat-number"><?php echo $stats['total_posts']; ?></div>
                <p>Veröffentlichte Beiträge</p>
            </div>
            <div class="card">
                <h3>👁️ Views</h3>
                <div class="stat-number"><?php echo number_format($stats['total_views']); ?></div>
                <p>Gesamt-Aufrufe</p>
            </div>
            <div class="card">
                <h3>📧 Newsletter</h3>
                <div class="stat-number"><?php echo count($newsletter_stats); ?></div>
                <p>Abonnenten</p>
            </div>
            <div class="card">
                <h3>🎯 Thematik</h3>
                <div class="stat-number">40/10/15/10/25</div>
                <p>Bau/Tech-Neu/Tech-Alt/Musik/Gesellschaft</p>
            </div>
        </div>

        <!-- Tabs -->
        <div class="tabs">
            <div class="tab active" onclick="showTab('posts')">Beiträge</div>
            <div class="tab" onclick="showTab('hold')">HOLD-Queue (<?= count($hold_posts) ?>)</div>
            <div class="tab" onclick="showTab('newsletter')">Newsletter</div>
            <div class="tab" onclick="showTab('settings')">Einstellungen</div>
            <div class="tab" onclick="showTab('create')">Neu erstellen</div>
            <div class="tab" onclick="showTab('rss')">RSS Feed</div>
        </div>

        <!-- Beiträge -->
        <div id="posts" class="tab-content active">
            <div class="card">
                <h3>Veröffentlichte Blog-Beiträge</h3>
                <table class="table">
                    <thead>
                        <tr>
                            <th>Titel</th>
                            <th>Kategorie</th>
                            <th>Status</th>
                            <th>Views</th>
                            <th>Datum</th>
                            <th>Aktionen</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($posts as $post): ?>
                        <tr>
                            <td><?php echo htmlspecialchars($post['title']); ?></td>
                            <td><?php echo htmlspecialchars($post['category']); ?></td>
                            <td class="status-<?php echo $post['status']; ?>"><?php echo ucfirst($post['status']); ?></td>
                            <td><?php echo number_format($post['views']); ?></td>
                            <td><?php echo date('d.m.Y H:i', strtotime($post['created_at'])); ?></td>
                            <td>
                                <form method="post" style="display: inline;">
<?php echo ndasi_csrf_field(); ?>
                                    <input type="hidden" name="post_id" value="<?php echo $post['id']; ?>">
                                    <button type="submit" name="delete_post" class="btn btn-danger btn-sm" onclick="return confirm('Wirklich löschen?')">Löschen</button>
                                </form>
                            </td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
        </div>

        <div id="hold" class="tab-content">
            <div class="card">
                <h3>HOLD-Queue (Quality Gate)</h3>
                <p>Schedule: <strong><?php echo htmlspecialchars((string)($schedule['mode'] ?? 'n/a')); ?></strong>
                · Burst ends: <?php echo htmlspecialchars((string)($schedule['burst_ends_at'] ?? '')); ?>
                · Last run: <?php echo htmlspecialchars((string)($schedule['last_run_at'] ?? '')); ?></p>
                <table class="table">
                    <thead>
                        <tr>
                            <th>Titel</th>
                            <th>Lang</th>
                            <th>Quality</th>
                            <th>Notes</th>
                            <th>Aktionen</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($hold_posts as $post): ?>
                        <tr>
                            <td><?php echo htmlspecialchars((string)$post['title']); ?></td>
                            <td><?php echo htmlspecialchars((string)$post['language']); ?></td>
                            <td><?php echo htmlspecialchars((string)$post['quality_status']); ?></td>
                            <td style="max-width:280px;font-size:12px;"><?php echo htmlspecialchars((string)($post['quality_notes'] ?? '')); ?></td>
                            <td>
                                <form method="post" style="display:inline;">
<?php echo ndasi_csrf_field(); ?>
                                    <input type="hidden" name="post_id" value="<?php echo htmlspecialchars((string)$post['id']); ?>">
                                    <button type="submit" name="approve_hold" class="btn btn-primary btn-sm">Publish</button>
                                    <button type="submit" name="delete_post" class="btn btn-danger btn-sm" onclick="return confirm('Löschen?')">Löschen</button>
                                </form>
                            </td>
                        </tr>
                        <?php endforeach; ?>
                        <?php if (!$hold_posts): ?>
                        <tr><td colspan="5">Keine HOLD-Einträge.</td></tr>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Newsletter -->
        <div id="newsletter" class="tab-content">
            <div class="dashboard-grid">
                <div class="card">
                    <h3>📧 Newsletter versenden</h3>
                    <form method="post">
<?php echo ndasi_csrf_field(); ?>
                        <div class="form-group">
                            <label>Betreff:</label>
                            <input type="text" name="newsletter_subject" required>
                        </div>
                        
                        <div class="form-group">
                            <label>Sprache:</label>
                            <select name="newsletter_language">
                                <option value="">Alle Sprachen</option>
                                <option value="en">English</option>
                                <option value="fr">Français</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>Inhalt:</label>
                            <textarea name="newsletter_content" rows="10" required></textarea>
                        </div>
                        
                        <button type="submit" name="send_newsletter" class="btn btn-primary">Newsletter versenden</button>
                    </form>
                </div>
                
                <div class="card">
                    <h3>👥 Newsletter-Abonnenten (<?php echo count($newsletter_stats); ?>)</h3>
                    <table class="table">
                        <thead>
                            <tr>
                                <th>E-Mail</th>
                                <th>Sprache</th>
                                <th>Angemeldet</th>
                                <th>Status</th>
                                <th>Aktionen</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php foreach ($newsletter_stats as $subscriber): ?>
                            <tr>
                                <td><?php echo htmlspecialchars($subscriber['email']); ?></td>
                                <td><?php echo strtoupper($subscriber['language']); ?></td>
                                <td><?php echo date('d.m.Y', strtotime($subscriber['subscribed_at'])); ?></td>
                                <td><?php echo ucfirst($subscriber['status']); ?></td>
                                <td>
                                    <form method="post" style="display: inline;">
<?php echo ndasi_csrf_field(); ?>
                                        <input type="hidden" name="subscriber_id" value="<?php echo $subscriber['id']; ?>">
                                        <button type="submit" name="delete_subscriber" class="btn btn-danger btn-sm" onclick="return confirm('Abonnent wirklich löschen?')">Löschen</button>
                                    </form>
                                </td>
                            </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- Einstellungen -->
        <div id="settings" class="tab-content">
            <div class="card">
                <h3>Blog-Einstellungen</h3>
                <form method="post">
<?php echo ndasi_csrf_field(); ?>
                    <div class="form-group">
                        <label>Generierungsintervall (Sekunden):</label>
                        <input type="number" name="generation_interval" value="<?php echo htmlspecialchars($settings['generation_interval']); ?>" required>
                        <small>3600 = 1 Stunde, 7200 = 2 Stunden</small>
                    </div>
                    
                    <div class="form-group">
                        <label>DeepSeek API Key:</label>
                        <input type="password" name="api_key_deepseek" value="<?php echo htmlspecialchars($settings['api_key_deepseek']); ?>">
                    </div>
                    
                    <div class="form-group">
                        <label>Pollinations API Key:</label>
                        <input type="password" name="api_key_pollinations" value="<?php echo htmlspecialchars($settings['api_key_pollinations']); ?>">
                    </div>
                    
                    <div class="form-group">
                        <label>Kategorien (komma-getrennt):</label>
                        <input type="text" name="categories" value="<?php echo htmlspecialchars($settings['categories']); ?>">
                    </div>
                    
                    <div class="form-group">
                        <label>Max. Beiträge anzeigen:</label>
                        <input type="number" name="max_posts_display" value="<?php echo htmlspecialchars($settings['max_posts_display']); ?>">
                    </div>
                    
                    <div class="form-group">
                        <label>
                            <input type="checkbox" name="auto_publish" <?php echo $settings['auto_publish'] === 'true' ? 'checked' : '' ?>> Automatisch veröffentlichen
                        </label>
                    </div>
                    
                    <div class="form-group">
                        <label>
                            <input type="checkbox" name="quality_check_enabled" <?php echo $settings['quality_check_enabled'] === 'true' ? 'checked' : '' ?>> Qualitätsprüfung aktivieren
                        </label>
                    </div>

                    <hr style="margin:24px 0;">
                    <h3>Facebook &amp; Instagram Auto-Post</h3>
                    <p style="color:#666;font-size:14px;">Nach Publish (Quality PASS) simultan auf Page + IG Business. Tokens nur serverseitig speichern.</p>
                    <div class="form-group">
                        <label>
                            <input type="checkbox" name="social_enabled" <?php echo ($settings['social_enabled'] ?? '') === 'true' ? 'checked' : '' ?>> Social Auto-Post aktiv
                        </label>
                    </div>
                    <div class="form-group">
                        <label>
                            <input type="checkbox" name="social_facebook_enabled" <?php echo ($settings['social_facebook_enabled'] ?? 'true') !== 'false' ? 'checked' : '' ?>> Facebook Page
                        </label>
                    </div>
                    <div class="form-group">
                        <label>
                            <input type="checkbox" name="social_instagram_enabled" <?php echo ($settings['social_instagram_enabled'] ?? 'true') !== 'false' ? 'checked' : '' ?>> Instagram Business
                        </label>
                    </div>
                    <div class="form-group">
                        <label>Sprache für Social-Caption</label>
                        <select name="social_post_language">
                            <option value="en" <?php echo ($settings['social_post_language'] ?? 'en') === 'en' ? 'selected' : ''; ?>>English</option>
                            <option value="fr" <?php echo ($settings['social_post_language'] ?? '') === 'fr' ? 'selected' : ''; ?>>Français</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Facebook Page ID</label>
                        <input type="text" name="facebook_page_id" value="<?php echo htmlspecialchars($settings['facebook_page_id'] ?? ''); ?>" placeholder="z.B. 1234567890">
                    </div>
                    <div class="form-group">
                        <label>Facebook Page Access Token (leer lassen = unverändert)</label>
                        <input type="password" name="facebook_page_access_token" value="" placeholder="<?php echo !empty($settings['facebook_page_access_token']) ? '•••• gespeichert' : 'Token einfügen'; ?>">
                    </div>
                    <div class="form-group">
                        <label>Instagram Business Account ID (optional, sonst Auto-Lookup über Page)</label>
                        <input type="text" name="instagram_business_account_id" value="<?php echo htmlspecialchars($settings['instagram_business_account_id'] ?? ''); ?>">
                    </div>
                    <div class="form-group">
                        <label>Meta App ID (Dokumentation)</label>
                        <input type="text" name="meta_app_id" value="<?php echo htmlspecialchars($settings['meta_app_id'] ?? ''); ?>">
                    </div>
                    <?php if ($social_log): ?>
                    <h4>Letzte Social-Posts</h4>
                    <table class="table">
                        <thead><tr><th>Platform</th><th>Status</th><th>ID</th><th>Error</th><th>Zeit</th></tr></thead>
                        <tbody>
                        <?php foreach ($social_log as $row): ?>
                            <tr>
                                <td><?php echo htmlspecialchars((string)$row['platform']); ?></td>
                                <td><?php echo htmlspecialchars((string)$row['status']); ?></td>
                                <td><?php echo htmlspecialchars((string)($row['external_id'] ?? '')); ?></td>
                                <td style="font-size:12px;"><?php echo htmlspecialchars((string)($row['err'] ?? '')); ?></td>
                                <td><?php echo htmlspecialchars((string)$row['created_at']); ?></td>
                            </tr>
                        <?php endforeach; ?>
                        </tbody>
                    </table>
                    <?php endif; ?>
                    
                    <button type="submit" name="update_settings" class="btn btn-primary">Einstellungen speichern</button>
                </form>
            </div>
        </div>

        <!-- Neu erstellen -->
        <div id="create" class="tab-content">
            <div class="dashboard-grid">
                <div class="card">
                    <h3>📝 Neuen Blog-Beitrag manuell erstellen</h3>
                    <form method="post">
<?php echo ndasi_csrf_field(); ?>
                        <div class="form-group">
                            <label>Titel:</label>
                            <input type="text" name="title" required>
                        </div>
                        
                        <div class="form-group">
                            <label>Kategorie:</label>
                            <select name="category" required>
                                <option value="">Bitte wählen...</option>
                                <?php 
                                $categories = explode(',', $settings['categories']);
                                foreach ($categories as $cat): 
                                    $cat = trim($cat);
                                ?>
                                    <option value="<?php echo htmlspecialchars($cat); ?>"><?php echo htmlspecialchars($cat); ?></option>
                                <?php endforeach; ?>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>Tags (komma-getrennt):</label>
                            <input type="text" name="tags" placeholder="tag1, tag2, tag3">
                        </div>
                        
                        <div class="form-group">
                            <label>Auszug:</label>
                            <textarea name="excerpt" rows="3"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label>Inhalt:</label>
                            <textarea name="content" rows="10" required></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label>Sprache:</label>
                            <select name="language">
                                <option value="en">English</option>
                                <option value="fr">Français</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>Status:</label>
                            <select name="status">
                                <option value="draft">Entwurf</option>
                                <option value="published">Veröffentlicht</option>
                            </select>
                        </div>
                        
                        <button type="submit" name="create_post" class="btn btn-primary">Beitrag erstellen</button>
                    </form>
                </div>
                
                <div class="card">
                    <h3>🤖 KI-Generierter Blog-Post (40% Bau / 10% Tech-Neu / 15% Tech-Alt / 10% Musik / 25% Gesellschaft)</h3>
                    <p>Wählen Sie Ihre Themen-Schwerpunkte für maßgeschneiderten KI-Content:</p>
                    <form method="post">
<?php echo ndasi_csrf_field(); ?>
                        <div class="form-group">
                            <label>1. 🏗️ <strong>40% BAUSEKTOR</strong> - NDASI-spezifische Themen:</label>
                            <select name="q_topic_area" required>
                                <option value="">Bitte wählen...</option>
                                <option value="construction">🏗️ Stabilised Earth Blocks (SEB)</option>
                                <option value="construction">🏗️ Zement-Qualität & Standards</option>
                                <option value="construction">🏗️ Betonsteine & Hohlblöcke</option>
                                <option value="construction">🏗️ Nachhaltiges Bauen</option>
                                <option value="construction">🏗️ Kostenoptimierung Bauwesen</option>
                                <option value="construction">🏗️ Moderne Bautechniken</option>
                                <option value="construction">🏗️ Qualitätssicherung</option>
                                <option value="construction">🏗️ Ländlicher Wohnungsbau</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>2. 🚀 <strong>10% NEUE TECHNOLOGIE</strong> - Allgemeine Innovationen:</label>
                            <select name="q_new_tech">
                                <option value="">Überspringen</option>
                                <option value="new_tech_selected">🤖 KI & Automatisierung</option>
                                <option value="new_tech_selected">☁️ Cloud-Computing</option>
                                <option value="new_tech_selected">📱 Internet der Dinge (IoT)</option>
                                <option value="new_tech_selected">⛓️ Blockchain-Technologie</option>
                                <option value="new_tech_selected">⚡ Erneuerbare Energien</option>
                                <option value="new_tech_selected">🧬 Biotechnologie</option>
                                <option value="new_tech_selected">🚀 Weltraumtechnologie</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>3. 🕰️ <strong>15% ALTE TECHNOLOGIE</strong> - Historische Innovationen:</label>
                            <select name="q_old_tech">
                                <option value="">Überspringen</option>
                                <option value="old_tech_selected">⚙️ Industrielle Revolution</option>
                                <option value="old_tech_selected">📞 Telekommunikation-Geschichte</option>
                                <option value="old_tech_selected">🚗 Automobil-Evolution</option>
                                <option value="old_tech_selected">🚂 Eisenbahnentwicklung</option>
                                <option value="old_tech_selected">🖨️ Buchdruck & Wissen</option>
                                <option value="old_tech_selected">⚡ Elektrizität-Entdeckung</option>
                                <option value="old_tech_selected">📻 Funktechnik</option>
                                <option value="old_tech_selected">📷 Fotografie-Evolution</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>4. 🎵 <strong>10% MUSIK-TRENDS</strong> - Aktuelle Musikszene Kamerun:</label>
                            <select name="q_music_trends">
                                <option value="">Überspringen</option>
                                <option value="music_selected">🎤 Afrobeats & Hip-Hop Fusion</option>
                                <option value="music_selected">🎵 Makossa Evolution</option>
                                <option value="music_selected">🎶 Bikutsi Renaissance</option>
                                <option value="music_selected">🎼 Hochzeitsmusik-Trends</option>
                                <option value="music_selected">🎧 Digital Music Distribution</option>
                                <option value="music_selected">🎸 Indie & Alternative Szenen</option>
                                <option value="music_selected">🎺 Brass Band Revival</option>
                                <option value="music_selected">🎼 Fusion mit westlichen Genres</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>5. 🌍 <strong>25% GESELLSCHAFTLICHE THEMEN</strong> - Virale Kamerun-Themen:</label>
                            <select name="q_social_topic">
                                <option value="">Überspringen</option>
                                <option value="social_selected">🏛️ Politische Reformen 2026</option>
                                <option value="social_selected">💼 Wirtschaftliche Entwicklung</option>
                                <option value="social_selected">🎓 Bildungssystem & Jugend</option>
                                <option value="social_selected">🏥 Gesundheitsversorgung</option>
                                <option value="social_selected">⚖️ Gleichberechtigung</option>
                                <option value="social_selected">💼 Jugendarbeitslosigkeit</option>
                                <option value="social_selected">🌐 Digitale Kluft</option>
                                <option value="social_selected">🎭 Kulturelle Identität</option>
                                <option value="social_selected">🏙️ Urban-Rural Divide</option>
                                <option value="social_selected">📱 Soziale Medien & Gesellschaft</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>6. 📝 Kommunikationsstil für maximale Wirkung:</label>
                            <select name="q_tone" required>
                                <option value="">Bitte wählen...</option>
                                <option value="technical_expert">Technischer Expertenrat</option>
                                <option value="practical_guide">Praktischer Leitfaden</option>
                                <option value="business_case">Wirtschaftliche Argumentation</option>
                                <option value="educational_content">Lehrreicher Content</option>
                                <option value="inspirational_stories">Inspirierende Erfolgsgeschichten</option>
                                <option value="regulatory_compliance">Vorschriften & Compliance</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>🌐 Sprache:</label>
                            <select name="language">
                                <option value="en">English</option>
                                <option value="fr">Français</option>
                            </select>
                        </div>
                        
                        <button type="submit" name="generate_from_questionnaire" class="btn btn-primary">🚀 KI-Content generieren (40/10/15/10/25 Verteilung)</button>
                    </form>
                </div>
            </div>
        </div>

        <!-- RSS Feed -->
        <div id="rss" class="tab-content">
            <div class="card">
                <h3>RSS Feed Verwaltung</h3>
                <p><strong>RSS Feed URL:</strong> <a href="https://ndasi.com/feed.php" target="_blank">https://ndasi.com/feed.php</a></p>
                <p><strong>Blog EN:</strong> <a href="https://ndasi.com/blog/" target="_blank">https://ndasi.com/blog/</a></p>
                <p><strong>Blog FR:</strong> <a href="https://ndasi.com/blog/index-fr.html" target="_blank">https://ndasi.com/blog/index-fr.html</a></p>
                
                <h4>RSS Feed Vorschau:</h4>
                <pre style="background: #f8f9fa; padding: 15px; border-radius: 5px; overflow-x: auto; font-size: 12px;">
&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;rss version="2.0"&gt;
&lt;channel&gt;
  &lt;title&gt;NDASI Blog&lt;/title&gt;
  &lt;description&gt;Latest blog posts from NDASI&lt;/title&gt;
  &lt;link&gt;https://ndasi.com/blog/&lt;/link&gt;
  &lt;language&gt;en-us&lt;/language&gt;
  &lt;lastBuildDate&gt;<?php echo date('r'); ?>&lt;/lastBuildDate&gt;
  &lt;!-- Blog posts here --&gt;
&lt;/channel&gt;
&lt;/rss&gt;
                </pre>
            </div>
        </div>
    </div>

    <script>
        function showTab(tabName) {
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            document.querySelector(`[onclick="showTab('${tabName}')"]`).classList.add('active');
            document.getElementById(tabName).classList.add('active');
        }
    </script>
</body>
</html>

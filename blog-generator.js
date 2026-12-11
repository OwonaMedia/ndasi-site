const fs = require('fs');
const path = require('path');
const https = require('https');

// NEUE THEMENSPEKTRUM-VERTEILUNG: 40/10/15/10/25
// 🏗️ Bau: 40% (NDASI-Kern)
// 🚀 Tech-Neu: 10% (Innovation) 
// 🕰️ Tech-Alt: 15% (Historie)
// 🎵 Musik: 10% (Kamerun-aktuell)
// 🌍 Gesellschaft: 25% (Viral)

// Themen-Kategorien mit Gewichtung
const TOPICS = {
    construction: {
        weight: 40,
        topics: [
            'Stabilised Earth Blocks (SEB) - Moderne Bautechnologie',
            'Zement-Qualität & Industriestandards in Kamerun',
            'Betonsteine & Hohlblöcke - Zukunft der Konstruktion',
            'Nachhaltiges Bauen in tropischem Klima',
            'Kostenoptimierung im kamerunischen Bauwesen',
            'Moderne Bautechniken für Afrika',
            'Qualitätssicherung in der Bauwirtschaft',
            'Ländlicher Wohnungsbau in Kamerun'
        ]
    },
    new_technology: {
        weight: 10,
        topics: [
            'KI & Automatisierung in der modernen Wirtschaft',
            'Cloud-Computing & Datenmanagement',
            'Internet der Dinge (IoT) Anwendungen',
            'Blockchain-Technologie & Kryptowährungen',
            'Erneuerbare Energien & grüne Technologien',
            'Biotechnologie & medizinische Innovationen',
            'Weltraumtechnologie & Satellitenkommunikation'
        ]
    },
    old_technology: {
        weight: 15,
        topics: [
            'Industrielle Revolution & mechanische Innovationen',
            'Geschichte der Telekommunikation',
            'Evolution der Automobilindustrie',
            'Eisenbahnentwicklung & Verkehrswende',
            'Druckerpresse & Wissensverbreitung',
            'Entdeckung der Elektrizität & Stromversorgung',
            'Funktechnik & drahtlose Kommunikation',
            'Evolution der Fotografie & Bildmedien'
        ]
    },
    music_trends: {
        weight: 10,
        topics: [
            'Afrobeats & Hip-Hop Fusion in Kamerun',
            'Makossa Evolution: Tradition meets Modernity',
            'Bikutsi Renaissance in der modernen Musikszene',
            'Hochzeitsmusik-Trends in Kamerun 2026',
            'Digitale Musikdistribution & Streaming',
            'Indie & Alternative Musik Szene',
            'Brass Band Revival in Kamerun',
            'Fusion mit westlichen Musikgenres'
        ]
    },
    social_society: {
        weight: 25,
        topics: [
            'Politische Reformen in Kamerun 2026',
            'Wirtschaftliche Entwicklung & Investitionen',
            'Bildungssystem & Jugendförderung',
            'Zugang zu Gesundheitsversorgung',
            'Gleichberechtigung & Frauenrechte',
            'Jugendarbeitslosigkeit & Unternehmertum',
            'Digitale Kluft & Internetzugang',
            'Kulturelle Identität & Traditionen',
            'Urban-Rural Divide & Stadtentwicklung',
            'Soziale Medien & Gesellschaftswandel'
        ]
    }
};

// Kommunikationsstile
const TONES = [
    'technical_expert',
    'practical_guide', 
    'business_case',
    'educational_content',
    'inspirational_stories',
    'regulatory_compliance'
];

// DeepSeek API Integration
async function generateContent(prompt) {
    return new Promise((resolve, reject) => {
        const postData = JSON.stringify({
            model: "deepseek-chat",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.7,
            max_tokens: 2000
        });

        const options = {
            hostname: 'api.deepseek.com',
            port: 443,
            path: '/v1/chat/completions',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`,
                'Content-Length': Buffer.byteLength(postData)
            }
        };

        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try {
                    const response = JSON.parse(data);
                    resolve(response.choices[0].message.content);
                } catch (error) {
                    reject(error);
                }
            });
        });

        req.on('error', (error) => reject(error));
        req.write(postData);
        req.end();
    });
}

// Pollinations.ai Bildgenerierung
async function generateImage(prompt) {
    return new Promise((resolve, reject) => {
        // Höhere Auflösung für Blog-Posts
        const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1920&height=600&model=flux&seed=${Math.floor(Math.random() * 1000000)}`;
        
        https.get(imageUrl, (res) => {
            if (res.statusCode === 200) {
                resolve(imageUrl);
            } else {
                reject(new Error(`Image generation failed: ${res.statusCode}`));
            }
        }).on('error', reject);
    });
}

// Zufällige Themen-Auswahl basierend auf Gewichtung
function selectWeightedTopic() {
    const totalWeight = Object.values(TOPICS).reduce((sum, category) => sum + category.weight, 0);
    let random = Math.random() * totalWeight;
    
    for (const [categoryKey, category] of Object.entries(TOPICS)) {
        random -= category.weight;
        if (random <= 0) {
            const topic = category.topics[Math.floor(Math.random() * category.topics.length)];
            return { category: categoryKey, topic };
        }
    }
    
    // Fallback
    const fallbackCategory = 'construction';
    return {
        category: fallbackCategory,
        topic: TOPICS[fallbackCategory].topics[0]
    };
}

// Hauptgenerierungsfunktion
async function generateBlogPost(language = 'en') {
    try {
        console.log(`🎯 Generiere Blog-Post in Sprache: ${language}`);
        
        // Gewichtete Themen-Auswahl
        const { category, topic } = selectWeightedTopic();
        console.log(`📊 Ausgewählte Kategorie: ${category} (${TOPICS[category].weight}%)`);
        console.log(`🎯 Thema: ${topic}`);
        
        // Zufälligen Ton auswählen
        const tone = TONES[Math.floor(Math.random() * TONES.length)];
        console.log(`🎭 Kommunikationsstil: ${tone}`);
        
        // KI-Prompt erstellen
        const prompt = `Schreibe einen professionellen Blog-Artikel über: "${topic}"

Stil: ${tone.replace('_', ' ')}
Sprache: ${language === 'en' ? 'English' : 'French'}
Länge: 800-1200 Wörter
Struktur: 
- Einleitung (100-150 Wörter)
- Hauptteil mit 3-4 Abschnitten (je 200-300 Wörter)
- Lokaler Kamerun-Kontext
- Praktische Beispiele
- Fazit (100-150 Wörter)

Fokussiere auf:
- Aktuelle Entwicklungen
- Lokale Relevanz für Kamerun
- Praktische Anwendungen
- Zukunftsaussichten

Schreibe professionell, informativ und ansprechend. Verwende eine natürliche Sprache.`;

        console.log('🤖 Generiere Content mit DeepSeek...');
        let content = await generateContent(prompt);
        
        // Markdown-Säuberung
        content = content
            .replace(/#{1,6}\s*\*\*/g, '') // Remove headers like ### **
            .replace(/\*\*/g, '') // Remove bold **
            .replace(/\*/g, '') // Remove italic *
            .replace(/---/g, '') // Remove horizontal rules
            .replace(/<p><\/p>/g, '') // Remove empty paragraphs
            .replace(/<br>/g, '</p><p>'); // Replace <br> with paragraph breaks

        // Titel generieren
        const titlePrompt = `Erstelle einen ansprechenden Titel für einen Blog-Artikel über: "${topic}"
Der Titel sollte SEO-optimiert sein, maximal 60 Zeichen und die Aufmerksamkeit erregen.
Sprache: ${language === 'en' ? 'English' : 'French'}`;

        console.log('📝 Generiere Titel...');
        const title = await generateContent(titlePrompt);
        
        // Bild generieren
        const imagePrompt = `Professional blog header image for article about: "${topic}"
High-quality, modern design, relevant to ${category} and Cameroon context, professional business style, suitable for construction/technology company website`;
        
        console.log('🖼️ Generiere Bild...');
        const imageUrl = await generateImage(imagePrompt);
        
        // Slug erstellen
        const slug = topic.toLowerCase()
            .replace(/[^a-zA-Z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .substring(0, 50);
        
        // Excerpt erstellen
        const excerpt = content.substring(0, 200) + '...';
        
        // Tags basierend auf Kategorie
        const tags = [category, 'kamerun', topic.split(' ')[0].toLowerCase()];
        
        // Autor-Informationen
        const authorName = "Salomon F. Owona";
        const authorTitleEn = "Entrepreneur, Vibe-Coder & Musician";
        const authorTitleFr = "Entrepreneur, Vibe-Coder & Musicien";
        
        const blogPost = {
            title: title.trim(),
            slug: slug,
            content: content,
            excerpt: excerpt,
            category: category,
            tags: tags,
            imageUrl: imageUrl,
            authorName: authorName,
            authorTitle: language === 'en' ? authorTitleEn : authorTitleFr,
            language: language,
            createdAt: new Date().toISOString(),
            categoryDisplay: category.replace('_', ' ').toUpperCase()
        };
        
        console.log(`✅ Blog-Post generiert: "${blogPost.title}"`);
        console.log(`📂 Kategorie: ${blogPost.categoryDisplay}`);
        
        return blogPost;
        
    } catch (error) {
        console.error('❌ Fehler bei der Blog-Generierung:', error);
        throw error;
    }
}

// HTML-Dateien generieren
function generateHTML(blogPost, language) {
    const isEnglish = language === 'en';
    const blogFile = isEnglish ? 'blog.html' : 'blog-fr.html';
    const articleFile = isEnglish ? `${blogPost.slug}.html` : `${blogPost.slug}-fr.html`;
    
    // Vollständiger Blog-Artikel
    const articleHTML = `<!DOCTYPE html>
<html lang="${language}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${blogPost.title} - NDASI</title>
    <link rel="stylesheet" href="style.css">
    <meta name="description" content="${blogPost.excerpt}">
    <meta property="og:title" content="${blogPost.title}">
    <meta property="og:description" content="${blogPost.excerpt}">
    <meta property="og:image" content="${blogPost.imageUrl}">
</head>
<body>
    <header>
        <nav class="nav-links">
            <a href="${isEnglish ? 'index.html' : 'index-fr.html'}">Home</a>
            <a href="${isEnglish ? 'about.html' : 'about-fr.html'}">About</a>
            <a href="${isEnglish ? 'production.html' : 'production-fr.html'}">Production</a>
            <a href="${isEnglish ? 'products.html' : 'products-fr.html'}">Products</a>
            <a href="${isEnglish ? 'services.html' : 'services-fr.html'}">Services</a>
            <a href="${isEnglish ? 'future.html' : 'future-fr.html'}">Innovation</a>
            <a href="${blogFile}">Blog</a>
            <a href="${isEnglish ? 'contact.html' : 'contact-fr.html'}">Contact</a>
        </nav>
        <div class="language-switcher">
            <a href="${isEnglish ? articleFile.replace('.html', '-fr.html') : articleFile.replace('-fr.html', '.html')}" class="lang-btn ${isEnglish ? '' : 'active'}">${isEnglish ? 'FR' : 'EN'}</a>
        </div>
    </header>

    <section class="page-hero" style="height: 60vh; display: flex; align-items: center; justify-content: center; text-align: center; padding-top: 205px;">
        <div style="max-width: 900px;">
            <div class="hero-text-plaque">
                <h1 class="page-headline">${blogPost.title}</h1>
                <p style="font-size: 1.2rem; color: var(--text-secondary); margin-bottom: 20px;">
                    ${blogPost.categoryDisplay} • ${new Date(blogPost.createdAt).toLocaleDateString(language === 'en' ? 'en-US' : 'fr-FR')}
                </p>
            </div>
        </div>
    </section>

    <section style="padding: 80px 0;">
        <div class="container">
            <article style="max-width: 800px; margin: 0 auto;">
                <img src="${blogPost.imageUrl}" alt="${blogPost.title}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 10px; margin-bottom: 30px;">
                
                <div class="blog-content" style="line-height: 1.8; font-size: 1.1rem;">
                    ${blogPost.content.replace(/\n/g, '</p><p>')}
                </div>
                
                <div class="author-bio" style="margin-top: 50px; padding: 30px; background: #f8f9fa; border-radius: 10px;">
                    <div style="display: flex; align-items: center; gap: 20px;">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" alt="${blogPost.authorName}" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover;">
                        <div>
                            <h3 style="margin: 0 0 5px 0; color: var(--text-primary);">${blogPost.authorName}</h3>
                            <p style="margin: 0; color: var(--text-secondary); font-style: italic;">${blogPost.authorTitle}</p>
                        </div>
                    </div>
                </div>
                
                <div class="hashtags" style="margin-top: 30px;">
                    ${blogPost.tags.map(tag => `<span class="category-tag">#${tag}</span>`).join(' ')}
                </div>
            </article>
        </div>
    </section>

    <footer style="background: #2c3e50; color: white; padding: 40px 0; margin-top: 60px;">
        <div class="container">
            <div style="text-align: center;">
                <p>&copy; 2025 NDASI. ${isEnglish ? 'All rights reserved.' : 'Tous droits réservés.'}</p>
                <div style="margin-top: 20px;">
                    <a href="${isEnglish ? 'privacy.html' : 'privacy-fr.html'}" style="color: #bdc3c7; margin: 0 15px;">${isEnglish ? 'Privacy' : 'Confidentialité'}</a>
                    <a href="${isEnglish ? 'terms.html' : 'terms-fr.html'}" style="color: #bdc3c7; margin: 0 15px;">${isEnglish ? 'Terms' : 'Conditions'}</a>
                    <a href="${isEnglish ? 'contact.html' : 'contact-fr.html'}" style="color: #bdc3c7; margin: 0 15px;">${isEnglish ? 'Contact' : 'Contact'}</a>
                </div>
            </div>
        </div>
    </footer>

    <script>
        // Newsletter subscription
        function subscribeNewsletter() {
            const email = document.getElementById('newsletter-email').value;
            const language = '${language}';
            
            fetch('newsletter-subscribe.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: \`email=\${encodeURIComponent(email)}&language=\${language}\`
            })
            .then(response => response.json())
            .then(data => {
                alert(data.message);
                if (data.success) {
                    document.getElementById('newsletter-email').value = '';
                }
            })
            .catch(error => {
                console.error('Newsletter subscription error:', error);
                alert('An error occurred. Please try again.');
            });
        }
        
        // Lightbox functionality
        function openLightbox(src, alt) {
            const lightbox = document.createElement('div');
            lightbox.style.cssText = \`
                position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(0,0,0,0.8); display: flex; align-items: center;
                justify-content: center; z-index: 10000; cursor: pointer;
            \`;
            lightbox.innerHTML = \`<img src="\${src}" alt="\${alt}" style="max-width: 90%; max-height: 90%; object-fit: contain;">\`;
            lightbox.onclick = () => document.body.removeChild(lightbox);
            document.body.appendChild(lightbox);
        }
    </script>
</body>
</html>`;

    // Blog-Index aktualisieren
    const blogIndexPath = path.join(__dirname, blogFile);
    let blogIndexContent = '';
    
    if (fs.existsSync(blogIndexPath)) {
        blogIndexContent = fs.readFileSync(blogIndexPath, 'utf8');
    } else {
        // Erstelle grundlegende Blog-Index-Struktur falls nicht vorhanden
        blogIndexContent = createBasicBlogIndex(language);
    }
    
    // Füge neuen Beitrag zur Blog-Index hinzu
    const newBlogCard = createBlogCard(blogPost, language);
    
    // Finde Einfügepunkt und füge neue Karte hinzu
    const insertPoint = '<!-- BLOG_CARDS_INSERTION_POINT -->';
    if (blogIndexContent.includes(insertPoint)) {
        blogIndexContent = blogIndexContent.replace(insertPoint, newBlogCard + '\n' + insertPoint);
    } else {
        // Fallback: Nach der letzten Blog-Karte einfügen
        const cardPattern = /<\/div>\s*<div class="blog-grid">/;
        blogIndexContent = blogIndexContent.replace(cardPattern, '$&' + '\n' + newBlogCard);
    }
    
    // Speichere Dateien
    fs.writeFileSync(path.join(__dirname, articleFile), articleHTML);
    fs.writeFileSync(blogIndexPath, blogIndexContent);
    
    console.log(`📄 Blog-Artikel gespeichert: ${articleFile}`);
    console.log(`📋 Blog-Index aktualisiert: ${blogFile}`);
    
    return { articleFile, blogFile };
}

function createBasicBlogIndex(language) {
    const isEnglish = language === 'en';
    return `<!DOCTYPE html>
<html lang="${language}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${isEnglish ? 'Blog' : 'Blog'} - NDASI</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <nav class="nav-links">
            <a href="${isEnglish ? 'index.html' : 'index-fr.html'}">Home</a>
            <a href="${isEnglish ? 'about.html' : 'about-fr.html'}">About</a>
            <a href="${isEnglish ? 'production.html' : 'production-fr.html'}">Production</a>
            <a href="${isEnglish ? 'products.html' : 'products-fr.html'}">Products</a>
            <a href="${isEnglish ? 'services.html' : 'services-fr.html'}">Services</a>
            <a href="${isEnglish ? 'future.html' : 'future-fr.html'}">Innovation</a>
            <a href="${isEnglish ? 'blog.html' : 'blog-fr.html'}">Blog</a>
            <a href="${isEnglish ? 'contact.html' : 'contact-fr.html'}">Contact</a>
        </nav>
        <div class="language-switcher">
            <a href="${isEnglish ? 'blog-fr.html' : 'blog.html'}" class="lang-btn ${isEnglish ? '' : 'active'}">${isEnglish ? 'FR' : 'EN'}</a>
        </div>
    </header>

    <section class="page-hero" style="height: 60vh; display: flex; align-items: center; justify-content: center; text-align: center; padding-top: 205px;">
        <div style="max-width: 900px;">
            <div class="hero-text-plaque">
                <h1 class="page-headline">${isEnglish ? 'NDASI Blog' : 'Blog NDASI'}</h1>
                <p style="font-size: 1.2rem; color: var(--text-secondary); margin-bottom: 20px;">
                    ${isEnglish ? 'Latest insights on construction, technology, and Cameroon' : 'Dernières perspectives sur la construction, la technologie et le Cameroun'}
                </p>
            </div>
        </div>
    </section>

    <section style="padding: 80px 0;">
        <div class="container">
            <div class="blog-grid">
                <!-- BLOG_CARDS_INSERTION_POINT -->
            </div>
            
            <!-- Newsletter -->
            <div class="card" style="max-width: 600px; margin: 60px auto 0; text-align: center;">
                <h3>${isEnglish ? 'Stay Updated' : 'Restez informé'}</h3>
                <p>${isEnglish ? 'Subscribe to our newsletter for the latest insights.' : 'Abonnez-vous à notre newsletter pour les dernières perspectives.'}</p>
                <div style="margin-top: 20px;">
                    <input type="email" id="newsletter-email" placeholder="${isEnglish ? 'Your email address' : 'Votre adresse e-mail'}" style="padding: 10px; width: 250px; margin-right: 10px;">
                    <button onclick="subscribeNewsletter()" class="btn btn-primary">${isEnglish ? 'Subscribe' : 'S\'abonner'}</button>
                </div>
            </div>
        </div>
    </section>

    <footer style="background: #2c3e50; color: white; padding: 40px 0; margin-top: 60px;">
        <div class="container">
            <div style="text-align: center;">
                <p>&copy; 2025 NDASI. ${isEnglish ? 'All rights reserved.' : 'Tous droits réservés.'}</p>
            </div>
        </div>
    </footer>
</body>
</html>`;
}

function createBlogCard(blogPost, language) {
    const isEnglish = language === 'en';
    const articleUrl = isEnglish ? `${blogPost.slug}.html` : `${blogPost.slug}-fr.html`;
    
    return `
    <div class="blog-card" onclick="window.location.href='${articleUrl}'" style="cursor: pointer; border: 1px solid #ddd; border-radius: 10px; overflow: hidden; margin-bottom: 30px;">
        <img src="${blogPost.imageUrl}" alt="${blogPost.title}" style="width: 100%; height: 200px; object-fit: cover;">
        <div style="padding: 20px;">
            <div class="category-tag" style="background: #667eea; color: white; padding: 5px 10px; border-radius: 5px; display: inline-block; margin-bottom: 10px;">${blogPost.categoryDisplay}</div>
            <h3 style="margin: 0 0 10px 0; color: var(--text-primary);">${blogPost.title}</h3>
            <p style="margin: 0 0 15px 0; color: var(--text-secondary);">${blogPost.excerpt}</p>
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <small style="color: #666;">${new Date(blogPost.createdAt).toLocaleDateString(language === 'en' ? 'en-US' : 'fr-FR')}</small>
                <small style="color: #667eea;">${isEnglish ? 'Read more' : 'Lire la suite'} →</small>
            </div>
        </div>
    </div>`;
}

// Hauptfunktion
async function main() {
    try {
        console.log('🚀 Starte automatische Blog-Generierung...');
        console.log('🎯 Neue Themenverteilung: 40% Bau / 10% Tech-Neu / 15% Tech-Alt / 10% Musik / 25% Gesellschaft');
        
        // Generiere Beiträge für beide Sprachen
        const languages = ['en', 'fr'];
        
        for (const lang of languages) {
            console.log(`\n🌍 Generiere Beitrag für ${lang.toUpperCase()}...`);
            const blogPost = await generateBlogPost(lang);
            const files = generateHTML(blogPost, lang);
            console.log(`✅ ${lang.toUpperCase()}-Beitrag erstellt: ${files.articleFile}`);
        }
        
        // Newsletter-Benachrichtigung senden
        console.log('📧 Sende Newsletter-Benachrichtigungen...');
        await sendNewsletterNotifications();
        
        console.log('🎉 Blog-Generierung abgeschlossen!');
        
    } catch (error) {
        console.error('❌ Fehler bei der Blog-Generierung:', error);
        process.exit(1);
    }
}

// Newsletter-Benachrichtigungen senden
async function sendNewsletterNotifications() {
    try {
        const https = require('https');
        
        const postData = JSON.stringify({
            action: 'send_notifications'
        });
        
        const options = {
            hostname: 'ndasi.com',
            port: 443,
            path: '/send-newsletter.php',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
            }
        };
        
        return new Promise((resolve, reject) => {
            const req = https.request(options, (res) => {
                let data = '';
                res.on('data', (chunk) => data += chunk);
                res.on('end', () => {
                    console.log('📧 Newsletter-Benachrichtigungen versendet');
                    resolve();
                });
            });
            
            req.on('error', (error) => {
                console.error('❌ Newsletter-Fehler:', error);
                reject(error);
            });
            
            req.write(postData);
            req.end();
        });
        
    } catch (error) {
        console.error('❌ Newsletter-Benachrichtigungsfehler:', error);
    }
}

// Skript ausführen
if (require.main === module) {
    main();
}

module.exports = { generateBlogPost, selectWeightedTopic };

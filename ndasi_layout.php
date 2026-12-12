<?php
declare(strict_types=1);

function ndasi_h(?string $s): string
{
    return htmlspecialchars((string)$s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function ndasi_header(string $lang, string $active, string $enAlt = '', string $frAlt = ''): string
{
    $isFr = $lang === 'fr';
    if ($enAlt === '') {
        $enAlt = 'blog.php';
    }
    if ($frAlt === '') {
        $frAlt = 'blog-fr.php';
    }
    $current = $active === 'blog' ? ' aria-current="page"' : '';
    if ($isFr) {
        $html = <<<'HTML'
<!-- ══════════ TOPBAR ══════════ -->
<div class="topbar">
  <div class="wrap">
    <div class="loc"><span class="dot"></span> MVAN · ENTRÉE COMPLEXE BEAC — Yaoundé, CAMEROON <span class="hide-s">&nbsp;·&nbsp; PRODUCTION OUVERTE AUJOURD’HUI</span></div>
    <nav>
      <a href="tel:+237651322591" class="hide-s">+237 6 51 32 25 91</a>
      <a href="mailto:info@ndasi.com" class="hide-s">INFO@NDASI.COM</a>
      <span class="lang"><a href="__ENALT__">EN</a> &nbsp;|&nbsp; <b>FR</b></span>
    </nav>
  </div>
</div>

<!-- ══════════ NAV ══════════ -->
<header class="nav" id="mainNav">
  <div class="wrap">
    <a class="brand" href="index-fr.html" aria-label="Accueil Ndasi">
      <span class="logo-box"><img src="https://ndasi.com/NDASI_Logo_MASTER.PNG" alt="NDASI logo"></span>
      <span class="brand-t"><strong>NDASI</strong><span>Construction Materials</span></span>
    </a>
    <nav class="nav-links" id="navLinks">
      <a href="prices-fr.html">Prix</a>
      <a href="calculator-fr.html">Calculateur</a>
      <a href="products-fr.html">Produits</a>
      <a href="construction-tools-fr.html">Outils</a>
      <a href="production-fr.html">Production</a>
      <a href="about-fr.html">À propos</a>
      <a href="services-fr.html">Services</a>
      <a href="future-fr.html">Innovation</a>
      <a href="blog-fr.php"__BLOGCURRENT__>Blog</a>
      <a href="https://cmrec.ndasi.com/?lang=fr" target="_blank" rel="noopener">Sécurité chantier</a>
      <a href="https://ndasi.com/shop/">Boutique</a>
      <a href="contact-fr.html">Contact</a>
    </nav>
    <div class="nav-cta">
      <a class="btn btn-terra btn-sm" href="https://ndasi.com/shop/">Commander dans la boutique</a>
      <button class="burger" id="burger" aria-label="Open menu"><span></span><span></span><span></span></button>
    </div>
  </div>
</header>
HTML;
    } else {
        $html = <<<'HTML'
<!-- ══════════ TOPBAR ══════════ -->
<div class="topbar">
  <div class="wrap">
    <div class="loc"><span class="dot"></span> MVAN · ENTRÉE COMPLEXE BEAC — Yaoundé, CAMEROON <span class="hide-s">&nbsp;·&nbsp; PRODUCTION OPEN TODAY</span></div>
    <nav>
      <a href="tel:+237651322591" class="hide-s">+237 6 51 32 25 91</a>
      <a href="mailto:info@ndasi.com" class="hide-s">INFO@NDASI.COM</a>
      <span class="lang"><b>EN</b> &nbsp;|&nbsp; <a href="__FRALT__">FR</a></span>
    </nav>
  </div>
</div>

<!-- ══════════ NAV ══════════ -->
<header class="nav" id="mainNav">
  <div class="wrap">
    <a class="brand" href="index.html" aria-label="Ndasi home">
      <span class="logo-box"><img src="https://ndasi.com/NDASI_Logo_MASTER.PNG" alt="NDASI logo"></span>
      <span class="brand-t"><strong>NDASI</strong><span>Construction Materials</span></span>
    </a>
    <nav class="nav-links" id="navLinks">
      <a href="prices.html">Prices</a>
      <a href="calculator.html">Calculator</a>
      <a href="products.html">Products</a>
      <a href="construction-tools.html">Tools</a>
      <a href="production.html">Production</a>
      <a href="about.html">About</a>
      <a href="services.html">Services</a>
      <a href="future.html">Innovation</a>
      <a href="blog.php"__BLOGCURRENT__>Blog</a>
      <a href="https://cmrec.ndasi.com/?lang=en" target="_blank" rel="noopener">Site Security</a>
      <a href="https://ndasi.com/shop/en/">Shop</a>
      <a href="contact.html">Contact</a>
    </nav>
    <div class="nav-cta">
      <a class="btn btn-terra btn-sm" href="https://ndasi.com/shop/en/">Order in the shop</a>
      <button class="burger" id="burger" aria-label="Open menu"><span></span><span></span><span></span></button>
    </div>
  </div>
</header>
HTML;
    }
    return str_replace(
        ['__ENALT__', '__FRALT__', '__BLOGCURRENT__'],
        [ndasi_h($enAlt), ndasi_h($frAlt), $current],
        $html
    );
}

function ndasi_footer(string $lang): string
{
    if ($lang === 'fr') {
        return <<<'HTML'
<footer>
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <span class="logo-box"><img src="https://ndasi.com/NDASI_Logo_MASTER.PNG" alt="Logo NDASI"></span>
        <p style="max-width:34ch">Blocs de ciment premium, pavés et blocs de terre stabilisée — conçus et fabriqués à Yaoundé, au Cameroun.</p>
      </div>
      <div>
        <h4>Produits</h4>
        <ul>
          <li><a href="products-fr.html">Blocs creux</a></li>
          <li><a href="products-fr.html">Fondation &amp; plancher</a></li>
          <li><a href="products-fr.html">Pavés autobloquants</a></li>
          <li><a href="cseb-blocks.html">Blocs de terre CSEB</a></li>
        </ul>
      </div>
      <div>
        <h4>Entreprise</h4>
        <ul>
          <li><a href="prices-fr.html">Prix officiels</a></li>
          <li><a href="production-fr.html">Production</a></li>
          <li><a href="calculator-fr.html">Calculateur de blocs</a></li>
          <li><a href="https://ndasi.com/shop/">Boutique en ligne</a></li>
        </ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul>
          <li>Mvan / Entrée Complexe Beac, Yaoundé</li>
          <li><a href="tel:+237651322591">+237 6 51 32 25 91</a></li>
          <li><a href="mailto:info@ndasi.com">info@ndasi.com</a></li>
          <li><a href="https://ndasi.com/index.html">English version →</a></li>
        </ul>
      </div>
    </div>
    <div class="foot-bot">
      <span>© 2026 Ndasi Construction Materials</span>
      <span><a href="privacy-fr.html">Politique de Confidentialité</a> · <a href="terms-fr.html">Conditions d'Utilisation</a> · <a href="refunds-fr.html">Ventes et Remboursements</a> · <a href="legal-fr.html">Mentions Légales</a></span>
      <span>Yaoundé · Cameroun — FR | EN</span>
    </div>
  </div>
</footer>

<a class="wa-float" href="https://wa.me/237651322591?text=Hello%21%20I%27m%20interested%20in%20your%20construction%20materials." target="_blank" rel="noopener" aria-label="Chat with NDASI on WhatsApp">
  <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z"/></svg>
</a>
HTML;
    }
    return <<<'HTML'
<footer>
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <span class="logo-box"><img src="https://ndasi.com/NDASI_Logo_MASTER.PNG" alt="NDASI logo"></span>
        <p style="max-width:34ch">Premium cement blocks, pavers and stabilised earth blocks — engineered and manufactured in Yaoundé, Cameroon.</p>
      </div>
      <div>
        <h4>Products</h4>
        <ul>
          <li><a href="products.html">Hollow blocks</a></li>
          <li><a href="products.html">Foundation &amp; decking</a></li>
          <li><a href="products.html">Interlocking pavers</a></li>
          <li><a href="cseb-blocks.html">CSEB earth blocks</a></li>
        </ul>
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><a href="prices.html">Official prices</a></li>
          <li><a href="production.html">Production</a></li>
          <li><a href="calculator.html">Block calculator</a></li>
          <li><a href="https://ndasi.com/shop/en/">Online shop</a></li>
        </ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul>
          <li>Mvan / Entrée Complexe Beac, Yaoundé</li>
          <li><a href="tel:+237651322591">+237 6 51 32 25 91</a></li>
          <li><a href="mailto:info@ndasi.com">info@ndasi.com</a></li>
          <li><a href="https://ndasi.com/index-fr.html">Version française →</a></li>
        </ul>
      </div>
    </div>
    <div class="foot-bot">
      <span>© 2026 Ndasi Construction Materials</span>
      <span><a href="privacy.html">Privacy Policy</a> · <a href="terms.html">Terms of Use</a> · <a href="refunds.html">Sales and Refunds</a> · <a href="legal.html">Legal</a></span>
      <span>Yaoundé · Cameroon — EN | FR</span>
    </div>
  </div>
</footer>

<a class="wa-float" href="https://wa.me/237651322591?text=Hello%21%20I%27m%20interested%20in%20your%20construction%20materials." target="_blank" rel="noopener" aria-label="Chat with NDASI on WhatsApp">
  <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z"/></svg>
</a>
HTML;
}

function ndasi_page_scripts(): string
{
    return <<<'HTML'
<script src="assets/ndasi.js"></script>
<script>window.goatcounter={path:function(){return "/"+location.hostname.replace("www.","")+location.pathname}}</script>
<script data-goatcounter="https://stats.owona.de/count" async src="https://stats.owona.de/count.js"></script>
HTML;
}

// Veraltet (Welle 3): Das Slide-Menue wurde durch den kanonischen Header +
// assets/ndasi.js ersetzt. Bleibt als leerer Stub, falls Alt-Code die Funktion ruft.
function ndasi_slide_menu_js(): string
{
    return '';
}

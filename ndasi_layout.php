<?php
declare(strict_types=1);

function ndasi_h(?string $s): string
{
    return htmlspecialchars((string)$s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function ndasi_header(string $lang, string $active, string $enAlt = '', string $frAlt = ''): string
{
    $isFr = $lang === 'fr';
    $home = $isFr ? 'index-fr.html' : 'index.html';
    $pairs = [
        'about' => [$isFr ? 'about-fr.html' : 'about.html', $isFr ? 'À propos' : 'About'],
        'production' => [$isFr ? 'production-fr.html' : 'production.html', 'Production'],
        'products' => [$isFr ? 'products-fr.html' : 'products.html', $isFr ? 'Produits' : 'Products'],
        'services' => [$isFr ? 'services-fr.html' : 'services.html', $isFr ? 'Services' : 'Services'],
        'future' => [$isFr ? 'future-fr.html' : 'future.html', 'Innovation'],
        'blog' => [$isFr ? 'blog-fr.php' : 'blog.php', 'Blog'],
        'security' => [$isFr ? 'https://cmrec.ndasi.com/?lang=fr' : 'https://cmrec.ndasi.com/?lang=en', $isFr ? 'Sécurité chantier' : 'Site Security'],
        'contact' => [$isFr ? 'contact-fr.html' : 'contact.html', 'Contact'],
    ];
    $links = '';
    foreach ($pairs as $key => [$href, $label]) {
        $cls = $key === $active ? ' class="active"' : '';
        $links .= '<a href="' . ndasi_h($href) . '" onclick="toggleSlideMenu()"' . $cls . '>' . ndasi_h($label) . '</a>';
    }
    $enHref = $enAlt !== '' ? $enAlt : ($active === 'blog' ? 'blog.php' : 'index.html');
    $frHref = $frAlt !== '' ? $frAlt : ($active === 'blog' ? 'blog-fr.php' : 'index-fr.html');
    $enActive = $isFr ? '' : ' active';
    $frActive = $isFr ? ' active' : '';
    return <<<HTML
<header>
    <a href="{$home}" class="logo"><img src="NDASI_Logo_MASTER.PNG" alt="Ndasi Logo"></a>
    <button class="hamburger-btn" id="hamburgerBtn" onclick="toggleSlideMenu()" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="slideMenu">
        <span></span><span></span><span></span>
    </button>
</header>
<div class="slide-menu-overlay" id="slideMenuOverlay" onclick="toggleSlideMenu()"></div>
<div class="slide-menu" id="slideMenu">
    <nav class="menu-nav-links">{$links}</nav>
    <div class="menu-language-switcher">
        <a href="{$enHref}" class="lang-btn{$enActive}" title="English">EN</a>
        <a href="{$frHref}" class="lang-btn{$frActive}" title="Français">FR</a>
    </div>
</div>
HTML;
}

function ndasi_footer(string $lang): string
{
    if ($lang === 'fr') {
        return <<<'HTML'
<footer>
  <div class="footer-content">
    <div class="footer-links">
      <a href="privacy-fr.html">Confidentialité</a>
      <a href="terms-fr.html">Conditions</a>
      <a href="legal-fr.html">Mentions légales</a>
      <a href="contact-fr.html">Contact</a>
    </div>
    <div class="footer-social" aria-label="Réseaux sociaux">
      <a class="footer-fb" href="https://www.facebook.com/ndasi.inc/" target="_blank" rel="noopener noreferrer" aria-label="Ndasi sur Facebook">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.02H7.9v-2.91h2.4V9.84c0-2.37 1.4-3.68 3.56-3.68 1.03 0 2.11.18 2.11.18v2.32h-1.19c-1.17 0-1.54.73-1.54 1.48v1.78h2.62l-.42 2.91h-2.2V22c4.78-.75 8.44-4.91 8.44-9.93z"/></svg>
      </a>
      <a class="footer-ig" href="https://www.instagram.com/ndasi_com/" target="_blank" rel="noopener noreferrer" aria-label="Ndasi sur Instagram">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>
      </a>
    </div>
    <p>Copyright © Ndasi Owona.</p>
  </div>
</footer>
<script>window.goatcounter={path:function(){return "/"+location.hostname.replace("www.","")+location.pathname}}</script><script data-goatcounter="https://stats.owona.de/count" async src="https://stats.owona.de/count.js"></script>
HTML;
    }
    return <<<'HTML'
<footer>
  <div class="footer-content">
    <div class="footer-links">
      <a href="privacy.html">Privacy Policy</a>
      <a href="terms.html">Terms of Use</a>
      <a href="legal.html">Legal</a>
      <a href="contact.html">Contact</a>
    </div>
    <div class="footer-social" aria-label="Social media">
      <a class="footer-fb" href="https://www.facebook.com/ndasi.inc/" target="_blank" rel="noopener noreferrer" aria-label="Ndasi on Facebook">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.02H7.9v-2.91h2.4V9.84c0-2.37 1.4-3.68 3.56-3.68 1.03 0 2.11.18 2.11.18v2.32h-1.19c-1.17 0-1.54.73-1.54 1.48v1.78h2.62l-.42 2.91h-2.2V22c4.78-.75 8.44-4.91 8.44-9.93z"/></svg>
      </a>
      <a class="footer-ig" href="https://www.instagram.com/ndasi_com/" target="_blank" rel="noopener noreferrer" aria-label="Ndasi on Instagram">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>
      </a>
    </div>
    <p>Copyright © Ndasi Owona.</p>
  </div>
</footer>
<script>window.goatcounter={path:function(){return "/"+location.hostname.replace("www.","")+location.pathname}}</script><script data-goatcounter="https://stats.owona.de/count" async src="https://stats.owona.de/count.js"></script>
HTML;
}

function ndasi_slide_menu_js(): string
{
    return <<<'JS'
<script>
function toggleSlideMenu(){
  var btn=document.getElementById('hamburgerBtn');
  var menu=document.getElementById('slideMenu');
  var overlay=document.getElementById('slideMenuOverlay');
  if(!btn||!menu||!overlay) return;
  var open=btn.classList.toggle('active');
  menu.classList.toggle('active', open);
  overlay.classList.toggle('active', open);
  document.body.classList.toggle('nav-open', open);
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  document.body.style.overflow = open ? 'hidden' : '';
}
document.addEventListener('keydown', function(e){
  if(e.key==='Escape' && document.body.classList.contains('nav-open')) toggleSlideMenu();
});
</script>
JS;
}

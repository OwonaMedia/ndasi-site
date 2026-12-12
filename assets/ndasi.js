/* ══════════════════════════════════════════════════════════════
   NDASI Design 2026 — geteilte Logik aller Seiten.
   Basis: Skript des Design-Masters (Startseite), jeder Block mit
   Existenz-Guard, damit die Datei auf allen Seiten laufen kann.
   Dazu die Bestands-Mechaniken (unveränderte Endpunkte):
   - Registrierung Newsletter + Blog-Benachrichtigungen:
     POST /newsletter-subscribe.php (Formulare subscriptionFormEN/FR)
   - Kundenbewertungen: GET/POST reviews.php
   ══════════════════════════════════════════════════════════════ */

/* ── sticky nav shadow ── */
const nav = document.getElementById('mainNav');
if (nav) addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 10), {passive:true});

/* ── mobile menu ── */
const burger = document.getElementById('burger'), navLinks = document.getElementById('navLinks');
if (burger && navLinks) {
  burger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}

/* ── hero Titelfluss (slideshow) — nur Startseite ── */
if (document.querySelector('.hero-slide')) {
  const slides = [...document.querySelectorAll('.hero-slide')];
  const segs   = [...document.querySelectorAll('.seg')];
  const capEl = document.getElementById('heroCaption');
  const captions = (document.documentElement.lang || 'en').startsWith('fr')
    ? ["Construction de la skyline de Yaoundé","Production hydraulique de blocs — usine de Mvan","Ligne de pressage CSEB — 90 % de terre locale","Calibrés, durcis, prêts pour votre chantier"]
    : ["Building Yaoundé's skyline","Hydraulic block production — Mvan plant","CSEB pressing line — 90 % local soil","Calibrated, cured, ready for your site"];
  let cur = 0, timer;
  function goSlide(n){
    slides[cur].classList.remove('active'); segs[cur].classList.remove('active','playing'); segs[cur].classList.add('done');
    cur = (n + slides.length) % slides.length;
    segs.forEach((s,i)=>{ if(i < cur) s.classList.add('done'); if(i > cur) s.classList.remove('done'); });
    slides[cur].classList.add('active');
    segs[cur].classList.remove('done'); segs[cur].classList.add('active');
    void segs[cur].offsetWidth; /* restart progress bar */
    segs[cur].classList.add('playing');
    if (capEl) capEl.textContent = captions[cur];
  }
  function autoHero(){ clearInterval(timer); timer = setInterval(()=>goSlide(cur+1), 6500); }
  segs.forEach(s => s.addEventListener('click', ()=>{ goSlide(+s.dataset.slide); autoHero(); }));
  if (segs[0]) { segs[0].classList.add('playing'); autoHero(); }
}

/* ── marquee duplicate for seamless loop ── */
const track = document.getElementById('marqueeTrack');
if (track) track.innerHTML += track.innerHTML;

/* ── product filter (Startseiten-Raster des Masters) ── */
if (document.querySelector('.chip') && document.querySelector('.prod')) {
  const chips = [...document.querySelectorAll('.chip')];
  const cards = [...document.querySelectorAll('.prod')];
  chips.forEach(chip => chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('on')); chip.classList.add('on');
    const f = chip.dataset.filter;
    cards.forEach(card => {
      const show = f === 'all' || card.dataset.cat === f;
      card.classList.toggle('hide', !show);
      if(show){ card.classList.remove('in'); requestAnimationFrame(()=>requestAnimationFrame(()=>card.classList.add('in'))); }
    });
  }));
}

/* ── wall calculator — nur Startseite (Texte je nach Seitensprache EN/FR) ── */
if (document.getElementById('calcProduct')) {
  const FR = (document.documentElement.lang || '').toLowerCase().indexOf('fr') === 0;
  const PRODUCTS = FR ? {
    hollow150:{label:'Bloc creux 400×150×200', price:375, perM2:12.5},
    hollow120:{label:'Bloc creux 400×120×200', price:375, perM2:12.5},
    decking500:{label:'Bloc de plancher 500×150×200', price:550, perM2:10},
    foundation:{label:'Bloc de fondation', price:450, perM2:12.5},
    cseb:{label:'Bloc de terre CSEB 300×150×100', price:300, perM2:33.34}
  } : {
    hollow150:{label:'Hollow block 400×150×200', price:375, perM2:12.5},
    hollow120:{label:'Hollow block 400×120×200', price:375, perM2:12.5},
    decking500:{label:'Decking block 500×150×200', price:550, perM2:10},
    foundation:{label:'Foundation block', price:450, perM2:12.5},
    cseb:{label:'CSEB earth block 300×150×100', price:300, perM2:33.34}
  };
  const $ = id => document.getElementById(id);
  const fmt = n => n.toLocaleString(FR ? 'fr-FR' : 'en-US');
  const fmtArea = n => FR
    ? n.toLocaleString('fr-FR', {minimumFractionDigits:1, maximumFractionDigits:1})
    : n.toFixed(1);
  function calc(){
    const p = PRODUCTS[$('calcProduct').value];
    const L = Math.max(0, parseFloat($('calcLen').value) || 0);
    const H = Math.max(0, parseFloat($('calcHgt').value) || 0);
    const open = +$('calcOpen').value, waste = +$('calcWaste').value;
    $('openOut').textContent = open + ' %'; $('wasteOut').textContent = waste + ' %';
    const net = L * H * (1 - open/100);
    const blocks = Math.ceil(net * p.perM2 * (1 + waste/100));
    const cost = blocks * p.price;
    $('outArea').textContent = fmtArea(net) + ' m²';
    $('outBlocks').textContent = fmt(blocks) + (FR ? ' blocs' : ' blocks');
    $('outType').textContent = p.label;
    $('outCost').textContent = fmt(cost);
    const msg = FR
      ? `Bonjour NDASI ! J'ai utilisé votre calculateur de blocs : environ ${fmt(blocks)} × ${p.label} pour un mur de ${fmtArea(net)} m² (estimation : ${fmt(cost)} FCFA). Merci de m'envoyer un devis confirmé.`
      : `Hello NDASI! I used your block calculator: approx. ${fmt(blocks)} × ${p.label} for a ${net.toFixed(1)} m² wall (est. ${fmt(cost)} FCFA). Please send me a confirmed quote.`;
    $('calcWa').href = 'https://wa.me/237651322591?text=' + encodeURIComponent(msg);
  }
  ['calcProduct','calcLen','calcHgt','calcOpen','calcWaste'].forEach(id => $(id).addEventListener('input', calc));
  calc();
}

/* ── production gallery — nur Startseite ── */
if (document.getElementById('gallery')) {
  const gal = document.getElementById('gallery');
  const gCards = [...gal.children];
  const galCount = document.getElementById('galCount');
  const step = () => (gCards[0].offsetWidth + 20);
  document.getElementById('galNext').addEventListener('click', () => gal.scrollBy({left: step(), behavior:'smooth'}));
  document.getElementById('galPrev').addEventListener('click', () => gal.scrollBy({left: -step(), behavior:'smooth'}));
  gal.addEventListener('scroll', () => {
    const i = Math.min(gCards.length, Math.round(gal.scrollLeft / step()) + 1);
    galCount.textContent = String(i).padStart(2,'0') + ' / ' + String(gCards.length).padStart(2,'0');
  }, {passive:true});
  /* drag to scroll */
  let down=false, startX=0, startL=0;
  gal.addEventListener('pointerdown', e => { down=true; startX=e.clientX; startL=gal.scrollLeft; gal.classList.add('dragging'); });
  addEventListener('pointermove', e => { if(down) gal.scrollLeft = startL - (e.clientX - startX); });
  addEventListener('pointerup', () => { down=false; gal.classList.remove('dragging'); });
}

/* ── FAQ accordion ── */
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q'), a = item.querySelector('.faq-a');
  if (!q || !a) return;
  q.addEventListener('click', () => {
    const open = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(o => { o.classList.remove('open'); o.querySelector('.faq-a').style.maxHeight = null; });
    if(!open){ item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; }
  });
});

/* ── scroll reveal ── */
const io = new IntersectionObserver(es => es.forEach(e => {
  if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
}), {threshold:.12});
document.querySelectorAll('.rv').forEach(el => io.observe(el));

/* ══════════════════════════════════════════════════════════════
   BESTAND: Registrierung (Newsletter + Blog-Benachrichtigungen)
   Endpunkt und Felder unverändert: /newsletter-subscribe.php
   ══════════════════════════════════════════════════════════════ */
['EN','FR'].forEach(function(sfx){
  const form = document.getElementById('subscriptionForm' + sfx);
  if (!form || !form.classList.contains('ndasi-subscribe')) return;
  if (!form) return;
  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const submitText = document.getElementById('submitText' + sfx);
    const originalText = submitText ? submitText.textContent : '';
    if (submitBtn) submitBtn.disabled = true;
    if (submitText) submitText.textContent = (sfx === 'FR') ? 'Inscription…' : 'Subscribing...';

    const email = document.getElementById('email' + sfx).value;
    const language = document.getElementById('language' + sfx).value;
    const newsletter = document.getElementById('newsletter' + sfx).checked;
    const notifications = document.getElementById('notifications' + sfx).checked;
    const messageDiv = document.getElementById('message' + sfx);
    messageDiv.className = 'form-msg';
    messageDiv.style.display = 'none';

    try {
      const response = await fetch('/newsletter-subscribe.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ email: email, language: language, newsletter: newsletter, notifications: notifications })
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      messageDiv.textContent = data.message;
      messageDiv.className = 'form-msg ' + (data.success ? 'success' : 'error');
      if (data.success) form.reset();
    } catch (error) {
      console.error('Newsletter subscription error:', error);
      messageDiv.textContent = (sfx === 'FR')
        ? 'Erreur réseau. Veuillez vérifier votre connexion et réessayer.'
        : 'Network error. Please check your connection and try again.';
      messageDiv.className = 'form-msg error';
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (submitText) submitText.textContent = originalText;
    }
  });
});

/* ══════════════════════════════════════════════════════════════
   BESTAND: Kundenbewertungen (reviews.php)
   Anzeige im neuen Testimonial-Stil; Absenden wie bisher.
   ══════════════════════════════════════════════════════════════ */
(function(){
  const grid = document.getElementById('reviewsGrid');
  const reviewForm = document.getElementById('review-form');
  if (!grid && !reviewForm) return;
  const lang = (document.documentElement.lang || 'en').startsWith('fr') ? 'fr' : 'en';
  const T = lang === 'fr' ? {
      verified: 'Client vérifié', anonymous: 'Client anonyme',
      needText: 'Veuillez écrire un avis avant de soumettre.',
      needRating: 'Veuillez sélectionner une note.',
      saved: 'Merci ! Votre avis sera publié après validation.',
      failed: 'Erreur lors de la sauvegarde. Veuillez réessayer.',
      today: "aujourd'hui", d1: 'il y a 1 jour', days: n => `il y a ${n} jours`,
      w1: 'il y a 1 semaine', weeks: n => `il y a ${n} semaines`
    } : {
      verified: 'Verified Customer', anonymous: 'Anonymous Customer',
      needText: 'Please write a review before submitting.',
      needRating: 'Please select a rating.',
      saved: 'Thank you! Your review will appear after approval.',
      failed: 'Error saving review. Please try again.',
      today: 'today', d1: '1 day ago', days: n => `${n} days ago`,
      w1: '1 week ago', weeks: n => `${n} weeks ago`
    };
  function escapeHtml(str){
    return String(str ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');
  }
  function initials(name){
    const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'ND';
    return (parts[0][0] + (parts.length > 1 ? parts[parts.length-1][0] : '')).toUpperCase();
  }
  function dateText(iso){
    const d = new Date(iso); if (isNaN(d)) return '';
    const days = Math.ceil(Math.abs(Date.now() - d) / 86400000);
    if (days <= 1) return days === 1 ? T.d1 : T.today;
    if (days < 7) return T.days(days);
    if (days < 30) { const w = Math.floor(days/7); return w === 1 ? T.w1 : T.weeks(w); }
    return d.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB');
  }
  function renderReviews(reviews){
    grid.innerHTML = reviews.map((r, i) => {
      const rating = Math.min(5, Math.max(1, parseInt(r.rating, 10) || 1));
      const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);
      const name = escapeHtml(r.name || T.anonymous);
      const dt = dateText(r.created_at);
      return `<div class="testi rv in">
        <div class="stars">${stars}</div>
        <blockquote>“${escapeHtml(r.review_text)}”</blockquote>
        <div class="who"><span class="avatar${i % 2 ? ' t' : ''}">${escapeHtml(initials(r.name))}</span><div><b>${name}</b><span>${T.verified}${dt ? ' · ' + escapeHtml(dt) : ''}</span></div></div>
      </div>`;
    }).join('');
  }
  async function loadReviews(){
    if (!grid) return;
    try {
      const response = await fetch('reviews.php');
      const result = await response.json();
      if (result.success && result.reviews && result.reviews.length) renderReviews(result.reviews);
      /* Ohne eigene Bewertungen bleiben die Stimmen aus dem Design-Master stehen. */
    } catch (error) {
      console.error('Error loading reviews:', error);
    }
  }
  loadReviews();

  if (reviewForm) {
    const reviewStatus = document.getElementById('review-status');
    const stars = reviewForm.querySelectorAll('.star-rating .star');
    let selectedRating = 0;
    function updateStars(rating){
      stars.forEach((star, index) => star.classList.toggle('active', index < rating));
    }
    stars.forEach(star => star.addEventListener('click', function(){
      selectedRating = parseInt(this.getAttribute('data-rating'), 10);
      updateStars(selectedRating);
    }));
    function showStatus(message, type){
      reviewStatus.textContent = message;
      reviewStatus.className = 'form-status ' + type;
    }
    reviewForm.addEventListener('submit', async function(e){
      e.preventDefault();
      const name = document.getElementById('reviewer-name').value.trim() || T.anonymous;
      const reviewText = document.getElementById('review-text').value.trim();
      if (!reviewText) { showStatus(T.needText, 'error'); return; }
      if (selectedRating === 0) { showStatus(T.needRating, 'error'); return; }
      try {
        const response = await fetch('reviews.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: name, rating: selectedRating, review_text: reviewText, language: lang })
        });
        const result = await response.json();
        if (result.success) {
          showStatus(result.message || T.saved, 'success');
          reviewForm.reset();
          selectedRating = 0;
          updateStars(0);
          await loadReviews();
        } else {
          console.error('Error saving review:', result.error);
          showStatus(T.failed, 'error');
        }
      } catch (error) {
        console.error('Error:', error);
        showStatus(T.failed, 'error');
      }
    });
  }
})();

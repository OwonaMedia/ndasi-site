/* NDASI Construction Tools — shared framework (Wave 1)
   Price rules (Firmin, 12 Dec 2026):
   - Prices load fresh from assets/prices.json on every page view (cache-buster); snapshot fallback.
   - Every price shows its origin: source name + class + date, next to the result prices.
   - Up to 3 comparable sources per material/region; the cheapest comparable price is the default.
   - A price typed by the user always wins and is marked "your price". */
(function () {
  'use strict';
  var ND = window.NDASI_TOOLS = window.NDASI_TOOLS || {};
  ND.lang = (document.documentElement.lang || 'en').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en';

  ND.strings = {
    en: {
      priceDate: 'Prices as of', outdated: 'Prices may be outdated — please check current prices with your supplier.',
      snapshotNote: 'Offline price snapshot', yourPrice: 'your price', used: 'used', cheapest: 'cheapest comparable price',
      sources: 'sources', source: 'source', onlyOne: 'only 1 source available', ownPriceNote: 'changed by you',
      estimateOnly: 'Estimate only — no verified source for this region yet',
      classes: { market: 'Market price', vendor_online: 'Supplier price (online)', homologation: 'Official homologation', estimate: 'Estimate', official: 'Official value', technical: 'Technical reference' },
      print: 'Print / save as PDF', requestQuote: 'Request a quotation from NDASI',
      assumptions: 'Assumptions used', showAssumptions: 'Show the assumptions used',
      waIntro: 'Hello NDASI! I used the %s calculator:', waTotal: 'Estimated total: %s FCFA (prices as of %s).',
      waClose: 'Please send me a confirmed quote.', region: 'Region', priceBasis: 'Price basis'
    },
    fr: {
      priceDate: 'Prix au', outdated: 'Les prix peuvent être dépassés — veuillez vérifier les prix actuels chez votre fournisseur.',
      snapshotNote: 'Copie hors ligne des prix', yourPrice: 'votre prix', used: 'utilisé', cheapest: 'prix comparable le moins cher',
      sources: 'sources', source: 'source', onlyOne: '1 seule source disponible', ownPriceNote: 'modifié par vous',
      estimateOnly: 'Estimation seulement — aucune source vérifiée pour cette région pour le moment',
      classes: { market: 'Prix du marché', vendor_online: 'Prix fournisseur (en ligne)', homologation: 'Homologation officielle', estimate: 'Estimation', official: 'Valeur officielle', technical: 'Référence technique' },
      print: 'Imprimer / enregistrer en PDF', requestQuote: 'Demander un devis à NDASI',
      assumptions: 'Hypothèses utilisées', showAssumptions: 'Afficher les hypothèses utilisées',
      waIntro: "Bonjour NDASI ! J'ai utilisé le calculateur %s :", waTotal: 'Coût estimé : %s FCFA (prix au %s).',
      waClose: 'Merci de m\u2019envoyer un devis confirmé.', region: 'Région', priceBasis: 'Base de prix'
    }
  };
  ND.t = ND.strings[ND.lang];
  ND.locale = ND.lang === 'fr' ? 'fr-FR' : 'en-US';

  /* ---------- formatting & rounding (Phase 3, ch. 0.1) ---------- */
  ND.fmtInt = function (n) { return Math.round(n || 0).toLocaleString(ND.locale); };
  ND.fmtFCFA = function (n) { return ND.fmtInt(n) + ' FCFA'; };
  ND.fmtNum = function (n, dec) {
    return (n || 0).toLocaleString(ND.locale, { minimumFractionDigits: dec, maximumFractionDigits: dec });
  };
  /* half-up rounding with epsilon guard (e.g. 1.155 -> 1.16, 2.775 -> 2.78) */
  ND.round2 = function (x) { return Math.round((x + 1e-9) * 100) / 100; };
  ND.round1 = function (x) { return Math.round((x + 1e-9) * 10) / 10; };
  ND.money = function (x) { return Math.round(x + 1e-9); };
  ND.clamp0 = function (v) { return Math.max(0, parseFloat(v) || 0); };

  /* ---------- price data ---------- */
  ND.prices = null; ND.priceOrigin = 'snapshot'; ND.priceStale = false;
  var priceCallbacks = [];
  ND.onPrices = function (fn) { if (ND.prices) fn(ND.prices); else priceCallbacks.push(fn); };
  function setPrices(data, origin) {
    ND.prices = data; ND.priceOrigin = origin;
    var rd = data && data.meta && data.meta.researchDate;
    if (rd) {
      var age = (Date.now() - new Date(rd + 'T00:00:00').getTime()) / 86400000;
      ND.priceStale = age > 45;
    }
    priceCallbacks.forEach(function (fn) { fn(data); }); priceCallbacks = [];
    var pd = document.querySelectorAll('.price-date-line');
    pd.forEach(function (el) { el.innerHTML = ND.priceDateHTML(); });
  }
  ND.priceDateText = function () {
    var rd = ND.prices && ND.prices.meta && ND.prices.meta.researchDate;
    if (!rd) return '';
    var d = new Date(rd + 'T00:00:00');
    return d.toLocaleDateString(ND.locale, { day: 'numeric', month: 'long', year: 'numeric' });
  };
  ND.priceDateHTML = function () {
    var h = ND.t.priceDate + ' ' + ND.priceDateText();
    if (ND.priceOrigin === 'snapshot') h += ' · ' + ND.t.snapshotNote;
    if (ND.priceStale) h += '<br><strong class="stale-warn">' + ND.t.outdated + '</strong>';
    return h;
  };
  ND.loadPrices = function () {
    if (window.fetch) {
      fetch('assets/prices.json?v=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
        .then(function (d) { setPrices(d, 'live'); })
        .catch(function () { if (window.NDASI_PRICES_SNAPSHOT) setPrices(window.NDASI_PRICES_SNAPSHOT, 'snapshot'); });
    } else if (window.NDASI_PRICES_SNAPSHOT) { setPrices(window.NDASI_PRICES_SNAPSHOT, 'snapshot'); }
  };

  /* ---------- multi-source price model (Firmin, 12 Dec 2026) ---------- */
  ND.cheapestIndex = function (sources) {
    var best = 0;
    for (var i = 1; i < sources.length; i++) if (sources[i].price < sources[best].price) best = i;
    return best;
  };
  ND.classLabel = function (cls) { return ND.t.classes[cls] || cls; };
  ND.sourceDateText = function (iso) {
    if (!iso) return '';
    var d = new Date(iso + 'T00:00:00');
    return isNaN(d) ? iso : d.toLocaleDateString(ND.locale, { day: 'numeric', month: 'short', year: 'numeric' });
  };
  /* Full provenance line for one source (used on the print sheet). */
  ND.sourceFullText = function (s) {
    return s.name + ' — ' + ND.fmtFCFA(s.price) + ' (' + ND.classLabel(s.class) + ', ' + ND.sourceDateText(s.date) + ')';
  };

  /* A price box: editable price + small source list under it.
     el: container element. cfg: {label, unit, getSources: fn()->sources[], onChange: fn()}
     State (user override) survives re-renders via el._ndState. */
  ND.renderPriceBox = function (el, cfg) {
    if (!el) return null;
    var st = el._ndState || (el._ndState = { user: null });
    var sources = cfg.getSources() || [];
    var usedIdx = ND.cheapestIndex(sources);
    var usedPrice = st.user !== null ? st.user : (sources.length ? sources[usedIdx].price : 0);
    var srcHtml = '';
    if (sources.length) {
      var realCount = sources.filter(function (s) { return s.class !== 'estimate'; }).length;
      var countText = realCount === 0 ? ND.t.estimateOnly
        : (realCount === 1 ? '1 ' + ND.t.source + ' — ' + ND.t.onlyOne
                           : realCount + ' ' + ND.t.sources + ' — ' + ND.t.cheapest);
      srcHtml = '<div class="price-sources"><span class="ps-count">' + countText + ':</span> ';
      srcHtml += sources.map(function (s, i) {
        var mark = (st.user === null && i === usedIdx) ? ' <em class="ps-used">(' + ND.t.used + ')</em>' : '';
        var nm = s.url ? '<a href="' + s.url + '" target="_blank" rel="noopener">' + s.name + '</a>' : s.name;
        return '<span class="ps-item">' + nm + ': <b>' + ND.fmtInt(s.price) + '</b> · ' + ND.classLabel(s.class) + ' · ' + ND.sourceDateText(s.date) + mark + '</span>';
      }).join(' · ');
      srcHtml += '</div>';
    }
    el.innerHTML =
      '<label class="pb-label" for="' + el.id + '-in">' + cfg.label + (cfg.unit ? ' <span class="pb-unit">(' + cfg.unit + ')</span>' : '') + '</label>' +
      '<input type="number" class="pb-input" id="' + el.id + '-in" min="0" step="any" value="' + usedPrice + '">' +
      (st.user !== null ? '<div class="pb-own">' + ND.t.yourPrice + ' (' + ND.t.ownPriceNote + ')</div>' : '') +
      srcHtml;
    var input = el.querySelector('.pb-input');
    input.addEventListener('input', function () {
      var v = parseFloat(input.value);
      st.user = isNaN(v) ? 0 : v;
      if (cfg.onChange) cfg.onChange();
    });
    el._ndGet = function () {
      return {
        price: st.user !== null ? st.user : (sources.length ? sources[usedIdx].price : 0),
        userModified: st.user !== null,
        usedSource: st.user !== null ? null : (sources.length ? sources[usedIdx] : null),
        sources: sources
      };
    };
    return el._ndGet;
  };
  ND.priceOf = function (el) { return el && el._ndGet ? el._ndGet() : { price: 0, userModified: false, usedSource: null, sources: [] }; };

  /* Compact provenance badge for a result line: source name + class + date (or "your price"). */
  ND.originBadge = function (info) {
    if (!info) return '';
    if (info.userModified) return '<span class="origin-badge own">' + ND.t.yourPrice + '</span>';
    if (info.usedSource) {
      var s = info.usedSource;
      return '<span class="origin-badge">' + s.name + ' · ' + ND.classLabel(s.class) + ' · ' + ND.sourceDateText(s.date) + '</span>';
    }
    return '';
  };

  /* ---------- slider <-> number sync (Phase 3, ch. 0.2) ---------- */
  ND.bindPair = function (rangeEl, numEl, onChange) {
    if (!rangeEl || !numEl) return;
    rangeEl.addEventListener('input', function () { numEl.value = rangeEl.value; numEl.classList.remove('out-of-range'); if (onChange) onChange(); });
    numEl.addEventListener('input', function () {
      var v = parseFloat(numEl.value);
      if (isNaN(v)) { if (onChange) onChange(); return; }
      var min = parseFloat(rangeEl.min), max = parseFloat(rangeEl.max);
      rangeEl.value = Math.min(max, Math.max(min, v));
      numEl.classList.toggle('out-of-range', v < min || v > max);
      if (onChange) onChange();
    });
  };
  ND.bindStepper = function (minusBtn, plusBtn, numEl, onChange) {
    function step(d) { numEl.value = Math.max(0, (parseFloat(numEl.value) || 0) + d); numEl.dispatchEvent(new Event('input')); if (onChange) onChange(); }
    if (minusBtn) minusBtn.addEventListener('click', function () { step(-1); });
    if (plusBtn) plusBtn.addEventListener('click', function () { step(1); });
  };

  /* ---------- small horizontal bar chart (pure DOM/CSS) ---------- */
  ND.barChart = function (el, rows) {
    if (!el) return;
    var max = 0; rows.forEach(function (r) { if (r.value > max) max = r.value; });
    el.innerHTML = rows.map(function (r) {
      var pct = max > 0 ? Math.max(0, Math.min(100, r.value / max * 100)) : 0;
      return '<div class="bar-row"><span class="bar-label">' + r.label + '</span>' +
        '<span class="bar-track"><span class="bar-fill' + (r.alt ? ' alt' : '') + '" style="width:' + pct.toFixed(1) + '%"></span></span>' +
        '<span class="bar-value">' + r.text + '</span></div>';
    }).join('');
  };

  /* ---------- WhatsApp + print ---------- */
  ND.waLink = function (toolName, lines, totalText) {
    var msg = ND.t.waIntro.replace('%s', toolName) + '\n' +
      lines.filter(Boolean).map(function (l) { return '• ' + l; }).join('\n') + '\n' +
      ND.t.waTotal.replace('%s', totalText).replace('%s', ND.priceDateText()) + '\n' + ND.t.waClose;
    return 'https://wa.me/237651322591?text=' + encodeURIComponent(msg);
  };
  ND.initPrintButtons = function () {
    document.querySelectorAll('[data-print]').forEach(function (b) {
      b.addEventListener('click', function () { window.print(); });
    });
  };

  /* ---------- Expert mode (Firmin, 12 Dec 2026) ----------
     Per-tool toggle. When ON, the tool's stored technical constants become
     editable fields; changed values are marked, listed in the assumptions
     block and on the print sheet (standard vs. used), and a reset button
     restores the stored reference values. When OFF, behaviour is unchanged.
     A tool registers its constants with ND.initExpert(defs, onChange), where
     defs = [{key, label, unit, step, get}] and get() returns the CURRENT
     stored standard value. Tools read overrides via ND.expertVal(key). */
  ND.expert = { on: false, defs: [], values: {}, onChange: null };
  ND.expertVal = function (key) {
    return (ND.expert.on && Object.prototype.hasOwnProperty.call(ND.expert.values, key))
      ? ND.expert.values[key] : null;
  };
  function expertFmt(v) {
    if (v == null || isNaN(v)) return '–';
    return Math.abs(v - Math.round(v)) < 1e-9 ? ND.fmtInt(Math.round(v)) : ND.fmtNum(v, 4);
  }
  ND.expertChanged = function () {
    var out = [];
    ND.expert.defs.forEach(function (d) {
      if (Object.prototype.hasOwnProperty.call(ND.expert.values, d.key)) {
        var std = d.get();
        if (Math.abs(ND.expert.values[d.key] - std) > 1e-12) out.push({ def: d, std: std, val: ND.expert.values[d.key] });
      }
    });
    return out;
  };
  ND.initExpert = function (defs, onChange) {
    ND.expert.defs = defs || [];
    ND.expert.onChange = onChange || function () {};
    var box = document.getElementById('expertBox');
    if (!box) return;
    var fr = ND.lang === 'fr';
    var toggle = document.getElementById('expertToggle');
    var fieldsEl = document.getElementById('expertFields');
    var actionsEl = document.getElementById('expertActions');
    var changedEl = document.getElementById('expertChanged');
    var assumpItem = document.getElementById('expertAssumpItem');
    var badgeTxt = fr ? 'Valeur expert' : 'Expert value';
    function refreshMeta() {
      var changed = ND.expertChanged();
      var lines = changed.map(function (c) {
        return c.def.label + ': ' + (fr ? 'standard' : 'standard') + ' ' + expertFmt(c.std) +
          ' → ' + (fr ? 'utilisé' : 'used') + ' ' + expertFmt(c.val) + (c.def.unit ? ' ' + c.def.unit : '');
      });
      if (changedEl) {
        changedEl.innerHTML = changed.length
          ? '<b>' + (fr ? 'Valeurs modifiées :' : 'Changed values:') + '</b><br>' + lines.map(function (l) { return '• ' + l; }).join('<br>')
          : '';
        changedEl.style.display = changed.length ? '' : 'none';
      }
      if (assumpItem) {
        assumpItem.style.display = changed.length ? '' : 'none';
        assumpItem.textContent = changed.length
          ? (fr ? 'Mode expert actif — valeurs modifiées : ' : 'Expert mode active — changed values: ') + lines.join(' · ')
          : '';
      }
      var pr = document.getElementById('prExpert');
      if (pr) {
        pr.innerHTML = changed.length
          ? '<h2>' + (fr ? 'Mode expert — valeurs modifiées' : 'Expert mode — changed values') + '</h2><p>' +
            lines.join('<br>') + '</p>'
          : '';
      }
    }
    function renderFields() {
      fieldsEl.innerHTML = '';
      ND.expert.defs.forEach(function (d) {
        var wrap = document.createElement('div');
        wrap.className = 'field expert-field';
        var cur = Object.prototype.hasOwnProperty.call(ND.expert.values, d.key) ? ND.expert.values[d.key] : d.get();
        wrap.innerHTML = '<label>' + d.label + (d.unit ? ' (' + d.unit + ')' : '') +
          ' <span class="expert-badge" style="display:none">' + badgeTxt + '</span></label>';
        var inp = document.createElement('input');
        inp.type = 'number'; inp.step = d.step || 'any'; inp.value = cur;
        inp.setAttribute('data-expert-key', d.key);
        inp.addEventListener('input', function () {
          var v = parseFloat(inp.value);
          var std = d.get();
          if (isNaN(v) || Math.abs(v - std) <= 1e-12) delete ND.expert.values[d.key];
          else ND.expert.values[d.key] = v;
          markChanged();
          refreshMeta();
          ND.expert.onChange();
        });
        wrap.appendChild(inp);
        fieldsEl.appendChild(wrap);
      });
      markChanged();
    }
    function markChanged() {
      var changedKeys = {};
      ND.expertChanged().forEach(function (c) { changedKeys[c.def.key] = true; });
      fieldsEl.querySelectorAll('.expert-field').forEach(function (w) {
        var inp = w.querySelector('input');
        var on = !!changedKeys[inp.getAttribute('data-expert-key')];
        w.classList.toggle('is-changed', on);
        var b = w.querySelector('.expert-badge');
        if (b) b.style.display = on ? '' : 'none';
      });
    }
    if (toggle) toggle.addEventListener('change', function () {
      ND.expert.on = !!toggle.checked;
      ND.expert.values = {};
      fieldsEl.style.display = ND.expert.on ? '' : 'none';
      if (actionsEl) actionsEl.style.display = ND.expert.on ? '' : 'none';
      if (ND.expert.on) renderFields();
      refreshMeta();
      ND.expert.onChange();
    });
    var resetBtn = document.getElementById('expertReset');
    if (resetBtn) resetBtn.addEventListener('click', function () {
      ND.expert.values = {};
      renderFields();
      refreshMeta();
      ND.expert.onChange();
    });
    refreshMeta();
  };

  document.addEventListener('DOMContentLoaded', function () { ND.loadPrices(); ND.initPrintButtons(); });
})();

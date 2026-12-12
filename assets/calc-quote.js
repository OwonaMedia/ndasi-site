/* Tool 12 — Construction Quote Generator (Phase 3, Tool 12)
   Fixed order: basis (sum of items) → margin % → discount (% or fixed,
   capped at the subtotal). Saved locally in the browser (localStorage),
   JSON export/import. The WhatsApp short message contains NO customer
   data — only quote number, total and item count. */
(function () {
  'use strict';
  function money(x) { return Math.round(x + 1e-9); }
  var CATS = ['material', 'labor', 'transport', 'other'];

  /* inp: {items:[{desc,cat,qty,unitPrice}], marginPct, discountType:'pct'|'fixed', discountValue} */
  function calc(inp) {
    var catSums = { material: 0, labor: 0, transport: 0, other: 0 };
    var lines = (inp.items || []).map(function (it) {
      var amount = money((it.qty || 0) * (it.unitPrice || 0));
      var cat = CATS.indexOf(it.cat) >= 0 ? it.cat : 'other';
      catSums[cat] += amount;
      return { desc: it.desc || '', cat: cat, qty: it.qty || 0, unitPrice: it.unitPrice || 0, amount: amount };
    });
    var basis = lines.reduce(function (s, l) { return s + l.amount; }, 0);
    var marginAmt = money(basis * (inp.marginPct || 0) / 100);
    var subtotal = basis + marginAmt;
    var discountAmt = 0, capped = false;
    if (inp.discountType === 'fixed') {
      discountAmt = Math.min(inp.discountValue || 0, subtotal);
      capped = (inp.discountValue || 0) > subtotal;
    } else {
      discountAmt = money(subtotal * (inp.discountValue || 0) / 100);
    }
    return { lines: lines, catSums: catSums, basis: basis, marginAmt: marginAmt,
             subtotal: subtotal, discountAmt: discountAmt, discountCapped: capped,
             total: subtotal - discountAmt };
  }
  function validUntil(issueIso, days) {
    var d = new Date(issueIso + 'T12:00:00');
    if (isNaN(d.getTime())) return null;
    d.setDate(d.getDate() + (days || 0));
    return d.toISOString().slice(0, 10);
  }
  var api = { calc: calc, validUntil: validUntil, CATS: CATS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  var ND = window.NDASI_TOOLS; if (!ND) return;
  ND.calcQuote = api;

  var root = document.querySelector('[data-tool="quote"]');
  if (!root) return;
  var $ = function (id) { return document.getElementById(id); };
  var LS_KEY = 'ndasiQuoteV1';
  var CAT_LABELS = ND.lang === 'fr'
    ? { material: 'Matériau', labor: 'Main-d\u2019œuvre', transport: 'Transport', other: 'Autre' }
    : { material: 'Material', labor: 'Labour', transport: 'Transport', other: 'Other' };

  function todayIso() { return new Date().toISOString().slice(0, 10); }
  function fmtDate(iso) {
    if (!iso) return '';
    var p = iso.split('-');
    return p.length === 3 ? p[2] + '.' + p[1] + '.' + p[0] : iso;
  }
  function addItem(it) {
    it = it || { desc: '', cat: 'material', qty: 1, unitPrice: 0 };
    var wrap = document.createElement('div');
    wrap.className = 'quote-row q-item';
    var catOpts = CATS.map(function (c) {
      return '<option value="' + c + '"' + (it.cat === c ? ' selected' : '') + '>' + CAT_LABELS[c] + '</option>';
    }).join('');
    wrap.innerHTML =
      '<div class="field"><label>' + (ND.lang === 'fr' ? 'Désignation' : 'Description') + '</label><input type="text" class="q-desc" value="' + String(it.desc).replace(/"/g, '&quot;') + '"></div>' +
      '<div class="field"><label>' + (ND.lang === 'fr' ? 'Catégorie' : 'Category') + '</label><select class="q-cat">' + catOpts + '</select></div>' +
      '<div class="field"><label>' + (ND.lang === 'fr' ? 'Quantité' : 'Qty') + '</label><input type="number" class="q-qty" step="0.01" value="' + it.qty + '"></div>' +
      '<div class="field"><label>' + (ND.lang === 'fr' ? 'Prix unitaire' : 'Unit price') + '</label><input type="number" class="q-price" step="1" value="' + it.unitPrice + '"></div>' +
      '<div class="field"><label>Total</label><input type="text" class="q-amount" readonly value="0"></div>' +
      '<button type="button" class="rm-btn" aria-label="remove">×</button>';
    $('itemsWrap').appendChild(wrap);
    wrap.querySelectorAll('input,select').forEach(function (i) { i.addEventListener('input', update); i.addEventListener('change', update); });
    wrap.querySelector('.rm-btn').addEventListener('click', function () { wrap.remove(); update(); });
  }
  function readItems() {
    var items = [];
    $('itemsWrap').querySelectorAll('.q-item').forEach(function (w) {
      items.push({ desc: w.querySelector('.q-desc').value, cat: w.querySelector('.q-cat').value,
        qty: ND.clamp0(w.querySelector('.q-qty').value), unitPrice: ND.clamp0(w.querySelector('.q-price').value) });
    });
    return items;
  }
  function collect() {
    return {
      company: { name: $('coName').value, addr: $('coAddr').value, phone: $('coPhone').value, email: $('coEmail').value },
      customer: { name: $('cuName').value, addr: $('cuAddr').value, phone: $('cuPhone').value },
      number: $('qNumber').value, date: $('qDate').value,
      validityDays: Math.max(0, parseInt($('qValidity').value, 10) || 0),
      items: readItems(),
      marginPct: ND.clamp0($('inMargin').value),
      discountType: $('discType').value, discountValue: ND.clamp0($('inDiscount').value)
    };
  }
  function apply(data) {
    if (!data) return;
    if (data.company) { $('coName').value = data.company.name || ''; $('coAddr').value = data.company.addr || ''; $('coPhone').value = data.company.phone || ''; $('coEmail').value = data.company.email || ''; }
    if (data.customer) { $('cuName').value = data.customer.name || ''; $('cuAddr').value = data.customer.addr || ''; $('cuPhone').value = data.customer.phone || ''; }
    if (data.number) $('qNumber').value = data.number;
    if (data.date) $('qDate').value = data.date;
    if (data.validityDays != null) $('qValidity').value = data.validityDays;
    $('itemsWrap').innerHTML = '';
    (data.items && data.items.length ? data.items : [{ desc: '', cat: 'material', qty: 1, unitPrice: 0 }]).forEach(addItem);
    if (data.marginPct != null) $('inMargin').value = data.marginPct;
    if (data.discountType) $('discType').value = data.discountType;
    if (data.discountValue != null) $('inDiscount').value = data.discountValue;
  }
  function save(data) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(data)); } catch (e) { /* private mode */ }
  }
  function update() {
    if (!ND.prices) return;
    var fr = ND.lang === 'fr';
    var data = collect();
    var r = calc(data);
    /* per-line amounts */
    $('itemsWrap').querySelectorAll('.q-item').forEach(function (w, i) {
      w.querySelector('.q-amount').value = ND.fmtInt(r.lines[i] ? r.lines[i].amount : 0);
    });
    $('outBasis').textContent = ND.fmtFCFA(r.basis);
    $('outMargin').textContent = ND.fmtFCFA(r.marginAmt);
    $('outSubtotal').textContent = ND.fmtFCFA(r.subtotal);
    $('outDiscount').textContent = ND.fmtFCFA(r.discountAmt);
    $('capNote').style.display = r.discountCapped ? 'block' : 'none';
    $('outCats').innerHTML = CATS.map(function (c) {
      return '<div><span>' + CAT_LABELS[c] + '</span><b>' + ND.fmtFCFA(r.catSums[c]) + '</b></div>';
    }).join('');
    $('outTotal').innerHTML = ND.fmtInt(r.total) + ' <small>FCFA</small>';
    var vu = validUntil(data.date, data.validityDays);
    $('outValid').textContent = vu ? (fr ? 'Valable jusqu\u2019au ' : 'Valid until ') + fmtDate(vu) : '—';
    /* WhatsApp short message: NO customer data */
    var short = (fr ? 'Devis ' : 'Quote ') + (data.number || '') + ' — ' + r.lines.length + ' ' +
      (fr ? 'positions' : 'items') + ' — Total ' + ND.fmtInt(r.total) + ' FCFA' +
      (vu ? ' — ' + (fr ? 'valable jusqu\u2019au ' : 'valid until ') + fmtDate(vu) : '');
    $('waBtn').href = 'https://wa.me/237651322591?text=' + encodeURIComponent(short);
    /* print sheet (own A4 layout) */
    $('pqHead').innerHTML =
      '<div><h1>' + (data.company.name || 'NDASI') + '</h1><div>' + (data.company.addr || '') + '<br>' +
      (data.company.phone || '') + (data.company.email ? ' · ' + data.company.email : '') + '</div></div>' +
      '<div style="text-align:right"><h1>' + (fr ? 'DEVIS' : 'QUOTATION') + '</h1><div>' + (fr ? 'N° ' : 'No. ') + (data.number || '') +
      '<br>' + fmtDate(data.date) + (vu ? '<br>' + (fr ? 'Valable jusqu\u2019au ' : 'Valid until ') + fmtDate(vu) : '') + '</div></div>';
    $('pqCustomer').innerHTML = '<h2>' + (fr ? 'Client' : 'Customer') + '</h2><p>' + (data.customer.name || '') +
      (data.customer.addr ? '<br>' + data.customer.addr : '') + (data.customer.phone ? '<br>' + data.customer.phone : '') + '</p>';
    var rowsHtml = r.lines.length ? r.lines.map(function (l, i) {
      return '<tr><td>' + (i + 1) + '</td><td>' + l.desc.replace(/</g, '&lt;') + '</td><td>' + CAT_LABELS[l.cat] + '</td>' +
        '<td class="n">' + ND.fmtNum(l.qty, 2) + '</td><td class="n">' + ND.fmtInt(l.unitPrice) + '</td><td class="n">' + ND.fmtInt(l.amount) + '</td></tr>';
    }).join('') : '<tr><td colspan="6">' + (fr ? 'Aucune position' : 'No items') + '</td></tr>';
    $('pqTable').innerHTML = '<tr><th>#</th><th>' + (fr ? 'Désignation' : 'Description') + '</th><th>' + (fr ? 'Catégorie' : 'Category') +
      '</th><th class="n">' + (fr ? 'Qté' : 'Qty') + '</th><th class="n">' + (fr ? 'Prix unit.' : 'Unit price') + '</th><th class="n">Total</th></tr>' + rowsHtml;
    $('pqTotals').innerHTML =
      '<div class="ps-row"><span>' + (fr ? 'Base' : 'Basis') + '</span><b>' + ND.fmtInt(r.basis) + '</b></div>' +
      '<div class="ps-row"><span>' + (fr ? 'Marge' : 'Margin') + ' ' + ND.fmtNum(data.marginPct, 1) + ' %</span><b>' + ND.fmtInt(r.marginAmt) + '</b></div>' +
      '<div class="ps-row"><span>' + (fr ? 'Sous-total' : 'Subtotal') + '</span><b>' + ND.fmtInt(r.subtotal) + '</b></div>' +
      '<div class="ps-row"><span>' + (fr ? 'Remise' : 'Discount') + '</span><b>− ' + ND.fmtInt(r.discountAmt) + '</b></div>' +
      '<div class="ps-row"><span><b>Total FCFA</b></span><b>' + ND.fmtInt(r.total) + '</b></div>';
    save(data);
  }
  $('addItem').addEventListener('click', function () { addItem(); update(); });
  ['coName', 'coAddr', 'coPhone', 'coEmail', 'cuName', 'cuAddr', 'cuPhone', 'qNumber', 'qDate', 'qValidity', 'inMargin', 'inDiscount'].forEach(function (id) {
    $(id).addEventListener('input', update);
  });
  $('discType').addEventListener('change', update);
  $('exportBtn').addEventListener('click', function () {
    var blob = new Blob([JSON.stringify(collect(), null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'ndasi-quote-' + ($('qNumber').value || 'draft') + '.json';
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  });
  $('importFile').addEventListener('change', function () {
    var f = this.files && this.files[0];
    if (!f) return;
    var reader = new FileReader();
    reader.onload = function () {
      try { apply(JSON.parse(reader.result)); update(); } catch (e) { /* invalid file: keep current quote */ }
    };
    reader.readAsText(f);
    this.value = '';
  });
  ND.onPrices(function () {
    var fr = ND.lang === 'fr';
    var stored = null;
    try { stored = JSON.parse(localStorage.getItem(LS_KEY) || 'null'); } catch (e) { stored = null; }
    if (stored) { apply(stored); }
    else {
      $('qDate').value = todayIso();
      $('qValidity').value = 30;
      $('inMargin').value = 10;
      addItem({ desc: fr ? 'Ciment 42.5R (sacs)' : 'Cement 42.5R (bags)', cat: 'material', qty: 20, unitPrice: ND.priceOf ? 5250 : 5250 });
      addItem({ desc: '', cat: 'labor', qty: 1, unitPrice: 0 });
    }
    ND.initExpert([
      { key: 'marginDefault', label: fr ? 'Marge standard' : 'Standard margin', unit: '%', step: '0.5', get: function () { return 10; } },
      { key: 'validityDefault', label: fr ? 'Validité standard' : 'Standard validity', unit: fr ? 'jours' : 'days', step: '1', get: function () { return 30; } }
    ], function () {
      var mv = ND.expertVal('marginDefault'); $('inMargin').value = mv != null ? mv : 10;
      var vv = ND.expertVal('validityDefault'); $('qValidity').value = vv != null ? vv : 30;
      update();
    });
    update();
  });
})();

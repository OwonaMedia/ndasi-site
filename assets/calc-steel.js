/* Tool 4 — Steel Reinforcement Calculator (Phase 3, Tool 4)
   Quantities and weights only — NO structural design (D3 disclaimer).
   Weight basis: table values by default (EN 10080 nominal masses, identical
   to the 0.00617 × d² formula); the formula basis can be chosen instead. */
(function () {
  'use strict';
  function round1(x) { return Math.round((x + 1e-9) * 10) / 10; }
  function money(x) { return Math.round(x + 1e-9); }
  var BAR_LEN = 12;

  /* inp: {rowsA:[{dia,lenEach,count,parts,price}], modeB:{dia,L,B,spacing,price}|null,
           wastePct, lapPct, kgPerM:{dia:kg}, factor, useFormula} */
  function calc(inp) {
    function w(dia) {
      if (inp.useFormula) return (inp.factor || 0.00617) * dia * dia;
      return inp.kgPerM[dia] || 0;
    }
    var perDia = {}, order = [];
    function add(dia, lenM, bars, cost) {
      if (!perDia[dia]) { perDia[dia] = { dia: dia, lenM: 0, weightRaw: 0, bars: 0, cost: 0 }; order.push(dia); }
      perDia[dia].lenM += lenM;
      perDia[dia].weightRaw += lenM * w(dia);
      perDia[dia].bars += bars;
      perDia[dia].cost += cost;
    }
    var wf = 1 + (inp.wastePct || 0) / 100, lf = 1 + (inp.lapPct || 0) / 100;
    (inp.rowsA || []).forEach(function (r) {
      var raw = (r.lenEach || 0) * (r.count || 0) * (r.parts || 0);
      if (raw <= 0) return;
      var lenLap = raw * lf;
      var bars = Math.ceil(lenLap * wf / BAR_LEN);
      add(r.dia, lenLap, bars, money(bars * (r.price || 0)));
    });
    var bHint = false;
    if (inp.modeB) {
      var b = inp.modeB;
      if (!(b.spacing > 0)) { bHint = true; }
      else if (b.L > 0 && b.B > 0) {
        var n1 = Math.floor(b.B / b.spacing) + 1, n2 = Math.floor(b.L / b.spacing) + 1;
        var lenB = n1 * b.L + n2 * b.B;
        var barsB = Math.ceil(lenB * wf / BAR_LEN);
        add(b.dia, lenB, barsB, money(barsB * (b.price || 0)));
      }
    }
    var totW = 0, totBars = 0, totCost = 0, totWasteM = 0, rows = [];
    order.forEach(function (d) {
      var p = perDia[d];
      var wRounded = round1(p.weightRaw);
      totW += wRounded; totBars += p.bars; totCost += p.cost;
      totWasteM += p.bars * BAR_LEN - p.lenM;
      rows.push({ dia: d, lenM: round1(p.lenM), weightKg: wRounded, bars: p.bars, cost: p.cost });
    });
    totW = round1(totW);
    return { rows: rows, totalWeightKg: totW, totalTonnes: Math.round(totW) / 1000,
             totalBars: totBars, totalCost: totCost, wasteM: round1(Math.max(0, totWasteM)),
             spacingHint: bHint, empty: rows.length === 0 };
  }
  var api = { calc: calc };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  var ND = window.NDASI_TOOLS; if (!ND) return;
  ND.calcSteel = api;

  var root = document.querySelector('[data-tool="steel"]');
  if (!root) return;
  var $ = function (id) { return document.getElementById(id); };
  var DIAS = [6, 8, 10, 12, 14, 16, 20, 25];

  function kgTable() {
    var t = {};
    ND.prices.technical.steelUnitWeights.rows.forEach(function (r) { t[r.d] = r.kgPerM; });
    DIAS.forEach(function (d) {
      var v = ND.expertVal('kgD' + d);
      if (v != null) t[d] = v;
    });
    return t;
  }
  function diaOptions(sel) {
    return DIAS.map(function (d) { return '<option value="' + d + '"' + (d === sel ? ' selected' : '') + '>Ø ' + d + '</option>'; }).join('');
  }
  function addRowA(dia, len, count, parts) {
    var fr = ND.lang === 'fr';
    var wrap = document.createElement('div');
    wrap.className = 'steel-row';
    wrap.innerHTML =
      '<div class="dyn-row">' +
      '<div class="field"><label>' + (fr ? 'Diamètre' : 'Diameter') + '</label><select class="r-dia">' + diaOptions(dia) + '</select></div>' +
      '<div class="field"><label>' + (fr ? 'Longueur / pièce (m)' : 'Length per piece (m)') + '</label><input type="number" class="r-len" step="0.1" value="' + len + '"></div>' +
      '<div class="field"><label>' + (fr ? 'Nombre / pièce' : 'Bars per piece') + '</label><input type="number" class="r-count" step="1" value="' + count + '"></div>' +
      '<div class="field"><label>' + (fr ? 'Pièces' : 'Pieces') + '</label><input type="number" class="r-parts" step="1" value="' + parts + '"></div>' +
      '<button type="button" class="rm-btn" aria-label="remove">×</button></div>' +
      '<div class="price-box r-price"></div>' +
      '<p class="tool-note r-note" style="display:none">' + (fr ? 'Ø25 : une seule source de prix recherchée.' : 'Ø25: only one researched price source.') + '</p>';
    $('rowsA').appendChild(wrap);
    var diaSel = wrap.querySelector('.r-dia');
    function renderRowPrice() {
      var d = parseInt(diaSel.value, 10);
      ND.renderPriceBox(wrap.querySelector('.r-price'), {
        label: (fr ? 'Prix Ø ' : 'Price Ø ') + d, unit: 'FCFA',
        getSources: function () { return ND.prices.materials.steelBar12m.byDiameter[String(d)].sources; },
        onChange: update
      });
      wrap.querySelector('.r-note').style.display = d === 25 ? '' : 'none';
    }
    diaSel.addEventListener('change', function () { renderRowPrice(); update(); });
    wrap.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', update); });
    wrap.querySelector('.rm-btn').addEventListener('click', function () { wrap.remove(); update(); });
    renderRowPrice();
    return wrap;
  }
  function readRowsA() {
    var rows = [];
    $('rowsA').querySelectorAll('.steel-row').forEach(function (w) {
      rows.push({
        dia: parseInt(w.querySelector('.r-dia').value, 10),
        lenEach: ND.clamp0(w.querySelector('.r-len').value),
        count: ND.clamp0(w.querySelector('.r-count').value),
        parts: ND.clamp0(w.querySelector('.r-parts').value),
        price: (ND.priceOf(w.querySelector('.r-price')) || {}).price || 0
      });
    });
    return rows;
  }
  function update() {
    if (!ND.prices) return;
    var fr = ND.lang === 'fr';
    var modeB = null;
    if ($('modeBOn').checked) {
      modeB = { dia: parseInt($('diaB').value, 10), L: ND.clamp0($('inBL').value), B: ND.clamp0($('inBB').value),
        spacing: ND.clamp0($('inSpacing').value), price: ND.priceOf($('pb-steelB')).price || 0 };
    }
    var inp = {
      rowsA: readRowsA(), modeB: modeB,
      wastePct: ND.clamp0($('inWaste').value), lapPct: ND.clamp0($('inLap').value),
      kgPerM: kgTable(),
      factor: ND.expertVal('steelFactor') != null ? ND.expertVal('steelFactor') : 0.00617,
      useFormula: $('weightMode').value === 'formula'
    };
    var r = calc(inp);
    $('outRows').innerHTML = r.rows.map(function (p) {
      return '<div><span>Ø ' + p.dia + ' — ' + ND.fmtNum(p.lenM, 1) + ' m · ' + ND.fmtInt(p.bars) + ' ' + (fr ? 'barres' : 'bars') + '</span><b>' +
        ND.fmtNum(p.weightKg, 1) + ' kg · ' + ND.fmtFCFA(p.cost) + '</b></div>';
    }).join('');
    $('outWeight').textContent = ND.fmtNum(r.totalWeightKg, 1) + ' kg (' + ND.fmtNum(r.totalTonnes, 3) + ' t)';
    $('outBars').textContent = ND.fmtInt(r.totalBars);
    $('outWaste').textContent = ND.fmtNum(r.wasteM, 1) + ' m';
    ND.barChart($('weightChart'), r.rows.map(function (p) {
      return { label: 'Ø ' + p.dia, value: p.weightKg, text: ND.fmtNum(p.weightKg, 1) + ' kg' };
    }));
    $('outTotal').innerHTML = ND.fmtInt(r.totalCost) + ' <small>FCFA</small>';
    $('zeroHint').style.display = r.empty ? 'block' : 'none';
    $('spacingHint').style.display = r.spacingHint ? 'block' : 'none';
    var bulk = ND.prices.materials.steelPerTonneBulk;
    $('bulkLine').textContent = (fr ? 'Repère gros volumes : ' : 'Bulk reference: ') +
      ND.fmtFCFA(bulk.default) + '/t (' + (fr ? 'marché, gros volumes' : 'market, bulk') + ') — ' +
      (fr ? 'à titre de comparaison seulement, pas utilisé dans le calcul.' : 'for comparison only, not used in the calculation.');
    var lines = r.rows.map(function (p) { return 'Ø ' + p.dia + ': ' + ND.fmtInt(p.bars) + ' ' + (fr ? 'barres' : 'bars') + ' (' + ND.fmtNum(p.weightKg, 1) + ' kg)'; });
    lines.push((fr ? 'Poids total' : 'Total weight') + ': ' + ND.fmtNum(r.totalWeightKg, 1) + ' kg');
    $('waBtn').href = ND.waLink(fr ? 'ferraillage' : 'Steel Reinforcement', lines, ND.fmtInt(r.totalCost));
    $('prInputs').textContent = (fr ? 'Mode A (liste) + mode B (dalle) selon la page ; réserve ' : 'Mode A (list) + mode B (slab) as on the page; waste ') +
      inp.wastePct + ' %, ' + (fr ? 'recouvrement' : 'lap') + ' ' + inp.lapPct + ' %';
    $('prResults').innerHTML = r.rows.map(function (p) {
      return '<div><span>Ø ' + p.dia + '</span><b>' + ND.fmtInt(p.bars) + ' × 12 m · ' + ND.fmtNum(p.weightKg, 1) + ' kg · ' + ND.fmtFCFA(p.cost) + '</b></div>';
    }).join('') + '<div><span>Total</span><b>' + ND.fmtFCFA(r.totalCost) + '</b></div>';
    var srcHtml = '';
    $('rowsA').querySelectorAll('.r-price').forEach(function (el) {
      var info = ND.priceOf(el); if (!info) return;
      srcHtml += info.sources.map(function (s) { return '<div>' + ND.sourceFullText(s) + (info.usedSource === s ? ' (' + ND.t.used + ')' : '') + '</div>'; }).join('');
    });
    $('prSources').innerHTML = srcHtml;
  }
  $('addRowA').addEventListener('click', function () { addRowA(12, 6, 10, 1); update(); });
  $('modeBOn').addEventListener('change', function () { $('modeBPanel').style.display = this.checked ? '' : 'none'; update(); });
  $('diaB').innerHTML = diaOptions(10);
  $('diaB').addEventListener('change', function () {
    ND.renderPriceBox($('pb-steelB'), { label: (ND.lang === 'fr' ? 'Prix Ø ' : 'Price Ø ') + this.value, unit: 'FCFA',
      getSources: function () { var d = $('diaB').value; return ND.prices.materials.steelBar12m.byDiameter[d].sources; }, onChange: update });
    update();
  });
  [['rgWaste', 'inWaste'], ['rgLap', 'inLap'], ['rgBL', 'inBL'], ['rgBB', 'inBB'], ['rgSpacing', 'inSpacing']].forEach(function (p) {
    ND.bindPair($(p[0]), $(p[1]), update); $(p[1]).addEventListener('input', update);
  });
  $('weightMode').addEventListener('change', update);
  ND.onPrices(function () {
    var fr = ND.lang === 'fr';
    addRowA(12, 6, 40, 1);
    ND.renderPriceBox($('pb-steelB'), { label: (fr ? 'Prix Ø ' : 'Price Ø ') + '10', unit: 'FCFA',
      getSources: function () { return ND.prices.materials.steelBar12m.byDiameter['10'].sources; }, onChange: update });
    var defs = [{ key: 'steelFactor', label: fr ? 'Facteur de poids (formule kg/m = f × d²)' : 'Weight factor (formula kg/m = f × d²)', unit: '', step: '0.00001',
      get: function () { return 0.00617; } }];
    ND.prices.technical.steelUnitWeights.rows.forEach(function (r) {
      defs.push({ key: 'kgD' + r.d, label: (fr ? 'Poids tabulaire Ø ' : 'Table weight Ø ') + r.d, unit: 'kg/m', step: '0.001',
        get: function () { return r.kgPerM; } });
    });
    ND.initExpert(defs, update);
    update();
  });
})();

/* Tool 5 — Paint & Plaster Calculator (Phase 3, Tool 5)
   Paint per-litre price is a MARKED ESTIMATE (no verified per-litre market
   price exists in the research). Plaster uses the published per-m² table;
   missing thickness/mix combinations fall back to the nearest documented
   row and say so. */
(function () {
  'use strict';
  function round2(x) { return Math.round((x + 1e-9) * 100) / 100; }
  function round1(x) { return Math.round((x + 1e-9) * 10) / 10; }
  function money(x) { return Math.round(x + 1e-9); }

  /* inp: {grossArea, doors, windows, openArea, doorArea, windowArea} */
  function netArea(inp) {
    var openings = (inp.doors || 0) * (inp.doorArea || 0) + (inp.windows || 0) * (inp.windowArea || 0) + (inp.openArea || 0);
    var net = (inp.grossArea || 0) - openings;
    return { gross: inp.grossArea || 0, openings: round2(openings), netExact: Math.max(0, net), net: round1(Math.max(0, net)), warn: net < 0 };
  }
  /* inp: {netExact, coats, coverage, primerOn, primerCoverage, paintPrice, primerPrice} */
  function calcPaint(inp) {
    var net = Math.max(0, inp.netExact || 0);
    if (!(inp.coverage > 0)) return { litresRaw: 0, buyL: 0, primerL: 0, paintCost: 0, primerCost: 0, total: 0, coverageHint: true };
    var litresRaw = net * (inp.coats || 0) / inp.coverage;
    var buyL = Math.ceil(litresRaw);
    var primerL = (inp.primerOn && inp.primerCoverage > 0) ? Math.ceil(net / inp.primerCoverage) : 0;
    var paintCost = money(buyL * (inp.paintPrice || 0));
    var primerCost = money(primerL * (inp.primerPrice || 0));
    return { litresRaw: round2(litresRaw), buyL: buyL, primerL: primerL,
             paintCost: paintCost, primerCost: primerCost, total: paintCost + primerCost, coverageHint: false };
  }
  /* rows: plasterPerM2 table; returns {row, note} — nearest documented row if needed */
  function plasterRow(rows, ratio, thicknessMm) {
    var exact = rows.filter(function (r) { return r.ratio === ratio && r.thicknessMm === thicknessMm; })[0];
    if (exact && exact.sandM3PerM2 != null) return { row: exact, note: false };
    if (exact) {
      var sandRow = rows.filter(function (r) { return r.sandM3PerM2 != null; })
        .sort(function (a, b) { return Math.abs(a.thicknessMm - thicknessMm) - Math.abs(b.thicknessMm - thicknessMm); })[0];
      return { row: { ratio: exact.ratio, thicknessMm: exact.thicknessMm, cementKgPerM2: exact.cementKgPerM2, sandM3PerM2: sandRow.sandM3PerM2 }, note: true };
    }
    var sameRatio = rows.filter(function (r) { return r.ratio === ratio && r.sandM3PerM2 != null; })
      .sort(function (a, b) { return Math.abs(a.thicknessMm - thicknessMm) - Math.abs(b.thicknessMm - thicknessMm); })[0];
    if (sameRatio) return { row: sameRatio, note: true };
    var any = rows.filter(function (r) { return r.sandM3PerM2 != null; })
      .sort(function (a, b) { return Math.abs(a.thicknessMm - thicknessMm) - Math.abs(b.thicknessMm - thicknessMm); })[0];
    return { row: any, note: true };
  }
  /* inp: {netExact, row:{cementKgPerM2,sandM3PerM2}, reservePct, cementPrice, sandPrice} */
  function calcPlaster(inp) {
    var net = Math.max(0, inp.netExact || 0), f = 1 + (inp.reservePct || 0) / 100;
    var cementKg = inp.row.cementKgPerM2 * net * f;
    var bags = Math.ceil(cementKg / 50);
    var sandM3 = round2(inp.row.sandM3PerM2 * net * f);
    var cementCost = money(bags * (inp.cementPrice || 0));
    var sandCost = money(sandM3 * (inp.sandPrice || 0));
    return { cementKg: round1(cementKg), bags: bags, sandM3: sandM3,
             cementCost: cementCost, sandCost: sandCost, total: cementCost + sandCost };
  }
  var api = { calcPaint: calcPaint, calcPlaster: calcPlaster, netArea: netArea, plasterRow: plasterRow };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  var ND = window.NDASI_TOOLS; if (!ND) return;
  ND.calcPaintTool = api;

  var root = document.querySelector('[data-tool="paint"]');
  if (!root) return;
  var $ = function (id) { return document.getElementById(id); };
  var state = { mode: 'paint', region: 'yaounde' };

  function renderPrices() {
    var P = ND.prices, fr = ND.lang === 'fr';
    ND.renderPriceBox($('pb-paint'), { label: fr ? 'Prix de la peinture (estimation)' : 'Paint price (estimate)', unit: 'FCFA/l',
      getSources: function () { return P.materials.paintPerLiter.sources; }, onChange: update });
    ND.renderPriceBox($('pb-primer'), { label: fr ? 'Prix de la sous-couche' : 'Primer price', unit: 'FCFA/l',
      getSources: function () { return P.materials.paintPerLiter.sources; }, onChange: update });
    ND.renderPriceBox($('pb-cement'), { label: fr ? 'Prix du ciment 42.5R' : 'Cement price 42.5R', unit: 'FCFA',
      getSources: function () { return P.materials.cement50kg_42_5.byRegion[state.region].sources; }, onChange: update });
    ND.renderPriceBox($('pb-sand'), { label: fr ? 'Prix du sable (livré)' : 'Sand price (delivered)', unit: 'FCFA/m³',
      getSources: function () { return P.materials.sand.variants.delivered.sources; }, onChange: update });
  }
  function currentPlasterRow() {
    var rows = ND.prices.technical.plasterPerM2.rows;
    var got = plasterRow(rows, $('plasterMix').value, parseInt($('plasterThick').value, 10));
    var row = got.row;
    var ec = ND.expertVal('plasterCement'), es = ND.expertVal('plasterSand');
    if (ec != null || es != null) {
      row = Object.assign({}, row);
      if (ec != null) row.cementKgPerM2 = ec;
      if (es != null) row.sandM3PerM2 = es;
    }
    return { row: row, note: got.note };
  }
  function update() {
    if (!ND.prices) return;
    var P = ND.prices, C = P.phase3Constants.paint, fr = ND.lang === 'fr';
    var na = netArea({
      grossArea: ND.clamp0($('inGross').value), doors: Math.max(0, parseInt($('inDoors').value, 10) || 0),
      windows: Math.max(0, parseInt($('inWin').value, 10) || 0), openArea: ND.clamp0($('inOpen').value),
      doorArea: ND.expertVal('doorArea') != null ? ND.expertVal('doorArea') : C.doorAreaM2.default,
      windowArea: ND.expertVal('winArea') != null ? ND.expertVal('winArea') : C.windowAreaM2.default
    });
    $('outNet').textContent = ND.fmtNum(na.net, 1) + ' m²';
    $('openWarn').style.display = na.warn ? 'block' : 'none';
    var paint = calcPaint({
      netExact: na.netExact, coats: Math.max(0, parseInt($('inCoats').value, 10) || 0),
      coverage: ND.expertVal('paintCoverage') != null ? ND.expertVal('paintCoverage') : ND.clamp0($('inCoverage').value),
      primerOn: $('primerOn').checked,
      primerCoverage: ND.expertVal('primerCoverage') != null ? ND.expertVal('primerCoverage') : C.primerCoverageM2PerL.default,
      paintPrice: ND.priceOf($('pb-paint')).price || 0, primerPrice: ND.priceOf($('pb-primer')).price || 0
    });
    $('outPaintL').textContent = paint.coverageHint ? '—' : ND.fmtInt(paint.buyL) + ' l (' + ND.fmtNum(paint.litresRaw, 2) + ' l)';
    $('outPrimerL').textContent = ND.fmtInt(paint.primerL) + ' l';
    $('outPaintCost').textContent = ND.fmtFCFA(paint.paintCost + paint.primerCost);
    $('covHint').style.display = paint.coverageHint ? 'block' : 'none';
    var pr = currentPlasterRow();
    var plaster = calcPlaster({
      netExact: na.netExact, row: pr.row, reservePct: ND.clamp0($('inReserve').value),
      cementPrice: ND.priceOf($('pb-cement')).price || 0, sandPrice: ND.priceOf($('pb-sand')).price || 0
    });
    $('outBags').textContent = ND.fmtInt(plaster.bags);
    $('outSand').textContent = ND.fmtNum(plaster.sandM3, 2) + ' m³';
    $('outPlasterCost').textContent = ND.fmtFCFA(plaster.total);
    $('rowNote').style.display = pr.note ? 'block' : 'none';
    $('rowUsed').textContent = (fr ? 'Ligne de table utilisée : ' : 'Table row used: ') + pr.row.ratio + ', ' + pr.row.thicknessMm + ' mm — ' +
      ND.fmtNum(pr.row.cementKgPerM2, 2) + ' kg/m², ' + ND.fmtNum(pr.row.sandM3PerM2, 4) + ' m³/m²';
    var isPaint = state.mode === 'paint';
    $('outTotal').innerHTML = ND.fmtInt(isPaint ? paint.total : plaster.total) + ' <small>FCFA</small>';
    $('paintResults').style.display = isPaint ? '' : 'none';
    $('plasterResults').style.display = isPaint ? 'none' : '';
    ND.barChart($('costChart'), isPaint ? [
      { label: fr ? 'Peinture' : 'Paint', value: paint.paintCost, text: ND.fmtFCFA(paint.paintCost) },
      { label: fr ? 'Sous-couche' : 'Primer', value: paint.primerCost, text: ND.fmtFCFA(paint.primerCost) }
    ] : [
      { label: fr ? 'Ciment' : 'Cement', value: plaster.cementCost, text: ND.fmtFCFA(plaster.cementCost) },
      { label: fr ? 'Sable' : 'Sand', value: plaster.sandCost, text: ND.fmtFCFA(plaster.sandCost) }
    ]);
    var lines = isPaint ? [
      (fr ? 'Surface nette' : 'Net area') + ': ' + ND.fmtNum(na.net, 1) + ' m²',
      (fr ? 'Peinture' : 'Paint') + ': ' + ND.fmtInt(paint.buyL) + ' l',
      (fr ? 'Sous-couche' : 'Primer') + ': ' + ND.fmtInt(paint.primerL) + ' l'
    ] : [
      (fr ? 'Surface nette' : 'Net area') + ': ' + ND.fmtNum(na.net, 1) + ' m²',
      (fr ? 'Ciment' : 'Cement') + ': ' + ND.fmtInt(plaster.bags) + ' ' + (fr ? 'sacs' : 'bags'),
      (fr ? 'Sable' : 'Sand') + ': ' + ND.fmtNum(plaster.sandM3, 2) + ' m³'
    ];
    $('waBtn').href = ND.waLink(fr ? 'peinture et enduit' : 'Paint & Plaster', lines, ND.fmtInt(isPaint ? paint.total : plaster.total));
    $('prInputs').textContent = (fr ? 'Surface brute ' : 'Gross area ') + na.gross + ' m², ' + (fr ? 'ouvertures' : 'openings') + ' ' + ND.fmtNum(na.openings, 2) + ' m², ' +
      (fr ? 'nette' : 'net') + ' ' + ND.fmtNum(na.net, 1) + ' m²';
    $('prResults').innerHTML = isPaint ?
      '<div><span>' + (fr ? 'Peinture' : 'Paint') + '</span><b>' + ND.fmtInt(paint.buyL) + ' l = ' + ND.fmtFCFA(paint.paintCost) + '</b></div>' +
      '<div><span>' + (fr ? 'Sous-couche' : 'Primer') + '</span><b>' + ND.fmtInt(paint.primerL) + ' l = ' + ND.fmtFCFA(paint.primerCost) + '</b></div>' +
      '<div><span>Total</span><b>' + ND.fmtFCFA(paint.total) + '</b></div>' :
      '<div><span>' + (fr ? 'Ciment' : 'Cement') + '</span><b>' + ND.fmtInt(plaster.bags) + ' = ' + ND.fmtFCFA(plaster.cementCost) + '</b></div>' +
      '<div><span>' + (fr ? 'Sable' : 'Sand') + '</span><b>' + ND.fmtNum(plaster.sandM3, 2) + ' m³ = ' + ND.fmtFCFA(plaster.sandCost) + '</b></div>' +
      '<div><span>Total</span><b>' + ND.fmtFCFA(plaster.total) + '</b></div>';
    $('prSources').innerHTML = ['pb-paint', 'pb-cement', 'pb-sand'].map(function (id) {
      var info = ND.priceOf($(id)); if (!info) return '';
      return info.sources.map(function (s) { return '<div>' + ND.sourceFullText(s) + (info.usedSource === s ? ' (' + ND.t.used + ')' : '') + '</div>'; }).join('');
    }).join('');
  }
  document.querySelectorAll('[data-pmode]').forEach(function (b) {
    b.addEventListener('click', function () {
      state.mode = b.getAttribute('data-pmode');
      document.querySelectorAll('[data-pmode]').forEach(function (x) { x.classList.toggle('on', x === b); });
      $('paintInputs').style.display = state.mode === 'paint' ? '' : 'none';
      $('plasterInputs').style.display = state.mode === 'plaster' ? '' : 'none';
      update();
    });
  });
  $('regionSel').addEventListener('change', function () { state.region = this.value; renderPrices(); update(); });
  $('primerOn').addEventListener('change', update);
  $('plasterMix').addEventListener('change', update);
  $('plasterThick').addEventListener('change', update);
  [['rgGross', 'inGross'], ['rgOpen', 'inOpen'], ['rgCoverage', 'inCoverage'], ['rgReserve', 'inReserve']].forEach(function (p) {
    ND.bindPair($(p[0]), $(p[1]), update); $(p[1]).addEventListener('input', update);
  });
  ['inDoors', 'inWin', 'inCoats'].forEach(function (id) { $(id).addEventListener('input', update); });
  ND.onPrices(function () {
    renderPrices();
    var P = ND.prices, C = P.phase3Constants.paint, fr = ND.lang === 'fr';
    ND.initExpert([
      { key: 'paintCoverage', label: fr ? 'Rendement de référence de la peinture' : 'Reference paint coverage', unit: 'm²/l', step: '0.1', get: function () { return P.technical.paintCoverage.default; } },
      { key: 'primerCoverage', label: fr ? 'Rendement de la sous-couche' : 'Primer coverage', unit: 'm²/l', step: '0.1', get: function () { return C.primerCoverageM2PerL.default; } },
      { key: 'plasterCement', label: fr ? 'Enduit : ciment par m² (ligne choisie)' : 'Plaster: cement per m² (selected row)', unit: 'kg/m²', step: '0.01', get: function () { return currentPlasterRow().row.cementKgPerM2; } },
      { key: 'plasterSand', label: fr ? 'Enduit : sable par m² (ligne choisie)' : 'Plaster: sand per m² (selected row)', unit: 'm³/m²', step: '0.0005', get: function () { return currentPlasterRow().row.sandM3PerM2; } },
      { key: 'doorArea', label: fr ? 'Surface standard d\u2019une porte' : 'Standard door area', unit: 'm²', step: '0.01', get: function () { return C.doorAreaM2.default; } },
      { key: 'winArea', label: fr ? 'Surface standard d\u2019une fenêtre' : 'Standard window area', unit: 'm²', step: '0.01', get: function () { return C.windowAreaM2.default; } }
    ], update);
    update();
  });
})();

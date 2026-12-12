/* Tool 3 — Roofing Calculator (Phase 3, Tool 3)
   Quantities only from geometry + stored constants. Timber is counted in
   metres/pieces but NOT priced (no verified timber prices in the research). */
(function () {
  'use strict';
  function round2(x) { return Math.round((x + 1e-9) * 100) / 100; }
  function round1(x) { return Math.round((x + 1e-9) * 10) / 10; }
  function money(x) { return Math.round(x + 1e-9); }

  /* inp: {shape:'gable'|'shed'|'hip', L, B, pitchDeg, overhang, material:'sheet'|'bac',
           sheetLength, usefulWidth, overlap, purlinSpacing, rafterSpacing, ridgeElemLen,
           screwsPerSheet, sheetPrice (per sheet, material 'sheet'), pricePerM (material 'bac')} */
  function calc(inp) {
    var L = inp.L || 0, B = inp.B || 0;
    var zero = { slopeLen: 0, eaveLen: 0, area: 0, rowsPerSlope: 0, sheetsPerRow: 0, sheets: 0,
      runningM: 0, ridgeLen: 0, ridgeElems: 0, purlinM: 0, rafters: 0, rafterM: 0, screws: 0,
      cost: 0, zero: true };
    if (L <= 0 || B <= 0) return zero;
    var cos = Math.cos((inp.pitchDeg || 0) * Math.PI / 180);
    if (cos <= 0) return zero;
    var ov = inp.overhang || 0;
    var S = ((inp.shape === 'shed' ? B : B / 2) + ov) / cos;
    var E = L + 2 * ov;
    var slopes = inp.shape === 'shed' ? 1 : 2;
    var effLen = (inp.sheetLength || 0) - (inp.overlap || 0);
    var rows = effLen > 0 ? Math.ceil(S / effLen) : 0;
    var F = Math.max(0, L - B);
    var area, sheets, sheetsPerRow = 0;
    if (inp.shape === 'hip') {
      area = (E + F) / 2 * S * 2 + B * S;
      sheets = (inp.usefulWidth > 0 && effLen > 0) ? Math.ceil(area / (inp.usefulWidth * effLen)) : 0;
    } else {
      area = slopes * E * S;
      sheetsPerRow = inp.usefulWidth > 0 ? Math.ceil(E / inp.usefulWidth) : 0;
      sheets = rows * sheetsPerRow * slopes;
    }
    var ridgeLen = inp.shape === 'shed' ? 0 : (inp.shape === 'hip' ? F : L);
    var ridgeElems = (ridgeLen > 0 && inp.ridgeElemLen > 0) ? Math.ceil(ridgeLen / inp.ridgeElemLen) : 0;
    var purlinRows = inp.purlinSpacing > 0 ? Math.ceil(S / inp.purlinSpacing) + 1 : 0;
    var purlinLenPerSlope = inp.shape === 'hip' ? (E + F) / 2 : E;
    var purlinM = purlinRows * purlinLenPerSlope * slopes;
    var rafterCount = inp.rafterSpacing > 0 ? (Math.ceil(E / inp.rafterSpacing) + 1) * slopes : 0;
    var cost = inp.material === 'bac'
      ? money(sheets * (inp.sheetLength || 0) * (inp.pricePerM || 0))
      : money(sheets * (inp.sheetPrice || 0));
    return {
      slopeLen: round2(S), eaveLen: round2(E), area: round1(area), rowsPerSlope: rows,
      sheetsPerRow: sheetsPerRow, sheets: sheets, runningM: round1(sheets * (inp.sheetLength || 0)),
      ridgeLen: round2(ridgeLen), ridgeElems: ridgeElems,
      purlinM: round1(purlinM), rafters: rafterCount, rafterM: round1(rafterCount * S),
      screws: sheets * (inp.screwsPerSheet || 0), cost: cost, zero: false
    };
  }
  var api = { calc: calc };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  var ND = window.NDASI_TOOLS; if (!ND) return;
  ND.calcRoof = api;

  var root = document.querySelector('[data-tool="roof"]');
  if (!root) return;
  var $ = function (id) { return document.getElementById(id); };
  var state = { shape: 'gable' };

  function renderPrices() {
    var P = ND.prices, fr = ND.lang === 'fr';
    var mat = $('matSel').value;
    $('ondWrap').style.display = mat === 'sheet' ? '' : 'none';
    $('bacWrap').style.display = mat === 'bac' ? '' : 'none';
    if (mat === 'sheet') {
      var opt = P.materials.roofingOndulee.options.filter(function (o) { return o.id === $('ondSel').value; })[0];
      ND.renderPriceBox($('pb-sheet'), { label: fr ? 'Prix de la tôle' : 'Sheet price', unit: 'FCFA',
        getSources: function () { return opt.sources; }, onChange: update });
    } else {
      var bopt = P.materials.roofingBac.options.filter(function (o) { return o.id === $('bacSel').value; })[0];
      ND.renderPriceBox($('pb-sheet'), { label: fr ? 'Prix du bac (au mètre)' : 'Bac price (per metre)', unit: 'FCFA/m',
        getSources: function () { return bopt.sources; }, onChange: update });
    }
  }
  function update() {
    if (!ND.prices) return;
    var P = ND.prices, C = P.phase3Constants.roofing, fr = ND.lang === 'fr';
    var mat = $('matSel').value;
    var sheetLength = 3, price = ND.priceOf($('pb-sheet')).price || 0;
    if (mat === 'sheet') {
      var opt = P.materials.roofingOndulee.options.filter(function (o) { return o.id === $('ondSel').value; })[0];
      sheetLength = opt.sheetLengthM;
    }
    var inp = {
      shape: state.shape, L: ND.clamp0($('inL').value), B: ND.clamp0($('inB').value),
      pitchDeg: ND.clamp0($('inPitch').value), overhang: ND.clamp0($('inOv').value),
      material: mat, sheetLength: sheetLength,
      usefulWidth: ND.expertVal('usefulWidth') != null ? ND.expertVal('usefulWidth')
        : (mat === 'sheet' ? P.technical.roofingUsefulWidths.ondulee.default : P.technical.roofingUsefulWidths.bac.default),
      overlap: ND.expertVal('sheetOverlap') != null ? ND.expertVal('sheetOverlap') : C.sheetOverlapM.default,
      purlinSpacing: ND.expertVal('purlinSpacing') != null ? ND.expertVal('purlinSpacing') : C.purlinSpacingM.default,
      rafterSpacing: ND.expertVal('rafterSpacing') != null ? ND.expertVal('rafterSpacing') : C.rafterSpacingM.default,
      ridgeElemLen: ND.expertVal('ridgeElemLen') != null ? ND.expertVal('ridgeElemLen') : C.ridgeElementLengthM.default,
      screwsPerSheet: ND.expertVal('screwsPerSheet') != null ? ND.expertVal('screwsPerSheet') : C.screwsPerSheet.default,
      sheetPrice: mat === 'sheet' ? price : 0, pricePerM: mat === 'bac' ? price : 0
    };
    var r = calc(inp);
    $('outSlope').textContent = ND.fmtNum(r.slopeLen, 2) + ' m';
    $('outArea').textContent = ND.fmtNum(r.area, 1) + ' m²';
    $('outSheets').textContent = ND.fmtInt(r.sheets) + (mat === 'bac' ? ' (' + ND.fmtNum(r.runningM, 1) + ' m)' : '');
    $('outRidge').textContent = ND.fmtInt(r.ridgeElems) + ' (' + ND.fmtNum(r.ridgeLen, 2) + ' m)';
    $('outPurlins').textContent = ND.fmtNum(r.purlinM, 1) + ' m';
    $('outRafters').textContent = ND.fmtInt(r.rafters) + ' (' + ND.fmtNum(r.rafterM, 1) + ' m)';
    $('outScrews').textContent = ND.fmtInt(r.screws);
    $('outCost').textContent = ND.fmtFCFA(r.cost);
    $('outTotal').innerHTML = ND.fmtInt(r.cost) + ' <small>FCFA</small>';
    $('orgSheet').innerHTML = ND.originBadge(ND.priceOf($('pb-sheet')));
    $('zeroHint').style.display = r.zero ? 'block' : 'none';
    $('hipHint').style.display = state.shape === 'hip' ? 'block' : 'none';
    /* pitch sketch: triangle angle follows the pitch input */
    var pitch = Math.min(60, Math.max(0, inp.pitchDeg));
    var h = 100 * Math.tan(pitch * Math.PI / 180);
    var pts = '10,110 190,110 190,' + (110 - h).toFixed(1);
    $('svgTri').setAttribute('points', pts);
    $('svgPitch').textContent = pitch + '°';
    $('svgSlope').textContent = ND.fmtNum(r.slopeLen, 2) + ' m';
    var lines = [
      (fr ? 'Surface de toit' : 'Roof area') + ': ' + ND.fmtNum(r.area, 1) + ' m²',
      (mat === 'sheet' ? (fr ? 'Tôles' : 'Sheets') : 'Bac') + ': ' + ND.fmtInt(r.sheets),
      (fr ? 'Faîtières' : 'Ridge elements') + ': ' + ND.fmtInt(r.ridgeElems),
      (fr ? 'Vis' : 'Screws') + ': ' + ND.fmtInt(r.screws)
    ];
    $('waBtn').href = ND.waLink(fr ? 'toiture' : 'Roofing', lines, ND.fmtInt(r.cost));
    $('prInputs').textContent = 'L ' + inp.L + ' m × B ' + inp.B + ' m · ' + inp.pitchDeg + '° · ' +
      (fr ? 'débord' : 'overhang') + ' ' + inp.overhang + ' m · ' + state.shape + ' · ' + mat;
    $('prResults').innerHTML =
      '<div><span>' + (fr ? 'Surface' : 'Area') + '</span><b>' + ND.fmtNum(r.area, 1) + ' m²</b></div>' +
      '<div><span>' + (fr ? 'Tôles / bac' : 'Sheets / bac') + '</span><b>' + ND.fmtInt(r.sheets) + ' = ' + ND.fmtFCFA(r.cost) + '</b></div>' +
      '<div><span>' + (fr ? 'Pannes' : 'Purlins') + '</span><b>' + ND.fmtNum(r.purlinM, 1) + ' m</b></div>' +
      '<div><span>' + (fr ? 'Chevrons' : 'Rafters') + '</span><b>' + ND.fmtInt(r.rafters) + '</b></div>' +
      '<div><span>Total</span><b>' + ND.fmtFCFA(r.cost) + '</b></div>';
    $('prSources').innerHTML = ND.priceOf($('pb-sheet')).sources.map(function (s) {
      return '<div>' + ND.sourceFullText(s) + (ND.priceOf($('pb-sheet')).usedSource === s ? ' (' + ND.t.used + ')' : '') + '</div>';
    }).join('');
  }
  document.querySelectorAll('[data-rshape]').forEach(function (b) {
    b.addEventListener('click', function () {
      state.shape = b.getAttribute('data-rshape');
      document.querySelectorAll('[data-rshape]').forEach(function (x) { x.classList.toggle('on', x === b); });
      update();
    });
  });
  $('matSel').addEventListener('change', function () { renderPrices(); update(); });
  $('ondSel').addEventListener('change', function () { renderPrices(); update(); });
  $('bacSel').addEventListener('change', function () { renderPrices(); update(); });
  [['rgL', 'inL'], ['rgB', 'inB'], ['rgPitch', 'inPitch'], ['rgOv', 'inOv']].forEach(function (p) {
    ND.bindPair($(p[0]), $(p[1]), update); $(p[1]).addEventListener('input', update);
  });
  ND.onPrices(function () {
    var P = ND.prices, C = P.phase3Constants.roofing, fr = ND.lang === 'fr';
    var osel = $('ondSel'), bsel = $('bacSel');
    P.materials.roofingOndulee.options.forEach(function (o) {
      var op = document.createElement('option'); op.value = o.id; op.textContent = fr ? o.labelFr : o.labelEn; osel.appendChild(op);
    });
    P.materials.roofingBac.options.forEach(function (o) {
      var op = document.createElement('option'); op.value = o.id; op.textContent = fr ? o.labelFr : o.labelEn; bsel.appendChild(op);
    });
    renderPrices();
    ND.initExpert([
      { key: 'usefulWidth', label: fr ? 'Largeur utile (matériau choisi)' : 'Useful width (selected material)', unit: 'm', step: '0.001', get: function () { return $('matSel').value === 'sheet' ? P.technical.roofingUsefulWidths.ondulee.default : P.technical.roofingUsefulWidths.bac.default; } },
      { key: 'sheetOverlap', label: fr ? 'Recouvrement des tôles' : 'Sheet overlap', unit: 'm', step: '0.01', get: function () { return C.sheetOverlapM.default; } },
      { key: 'purlinSpacing', label: fr ? 'Entraxe des pannes' : 'Purlin spacing', unit: 'm', step: '0.05', get: function () { return C.purlinSpacingM.default; } },
      { key: 'rafterSpacing', label: fr ? 'Entraxe des chevrons' : 'Rafter spacing', unit: 'm', step: '0.05', get: function () { return C.rafterSpacingM.default; } },
      { key: 'ridgeElemLen', label: fr ? 'Longueur d\u2019un élément de faîtière' : 'Ridge element length', unit: 'm', step: '0.1', get: function () { return C.ridgeElementLengthM.default; } },
      { key: 'screwsPerSheet', label: fr ? 'Vis par tôle' : 'Screws per sheet', unit: '', step: '1', get: function () { return C.screwsPerSheet.default; } }
    ], update);
    update();
  });
})();

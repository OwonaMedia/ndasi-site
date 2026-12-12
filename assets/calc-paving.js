/* Tool 6 — Paving Calculator (Phase 3, Tool 6)
   Material quantities + cost; the two "installed" comparison values are
   shown separately and never enter the material total. */
(function () {
  'use strict';
  function round2(x) { return Math.round((x + 1e-9) * 100) / 100; }
  function money(x) { return Math.round(x + 1e-9); }

  /* inp: {area, wastePct, pavingPrice, pieceAreaM2 (null = per-m² mode), sandBedThick, sandPrice,
           baseThick, basePrice, edgingOn, perimeter, edgingLength, edgingPrice (null = missing),
           marketInstalledPerM2, ndasiInstalledPerM2} */
  function calc(inp) {
    var area = Math.max(0, inp.area || 0);
    var pavingArea = round2(area * (1 + (inp.wastePct || 0) / 100));
    var pieces = inp.pieceAreaM2 > 0 ? Math.ceil(pavingArea / inp.pieceAreaM2) : null;
    var pavingCost = money(pavingArea * (inp.pavingPrice || 0));
    var sandBedM3 = round2(area * (inp.sandBedThick || 0));
    var sandCost = money(sandBedM3 * (inp.sandPrice || 0));
    var baseM3 = round2(area * (inp.baseThick || 0));
    var baseCost = money(baseM3 * (inp.basePrice || 0));
    var edgingPieces = 0, edgingCost = null;
    if (inp.edgingOn && (inp.perimeter || 0) > 0 && (inp.edgingLength || 0) > 0) {
      edgingPieces = Math.ceil(inp.perimeter / inp.edgingLength);
      if (inp.edgingPrice != null) edgingCost = money(edgingPieces * inp.edgingPrice);
    }
    var total = pavingCost + sandCost + baseCost + (edgingCost || 0);
    return {
      pavingArea: pavingArea, pieces: pieces, pavingCost: pavingCost,
      sandBedM3: sandBedM3, sandCost: sandCost, baseM3: baseM3, baseCost: baseCost,
      edgingPieces: edgingPieces, edgingCost: edgingCost, edgingMissing: inp.edgingOn && edgingPieces > 0 && edgingCost == null,
      total: total,
      cmpMarket: money(area * (inp.marketInstalledPerM2 || 0)),
      cmpNdasi: money(area * (inp.ndasiInstalledPerM2 || 0))
    };
  }
  var api = { calc: calc };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  var ND = window.NDASI_TOOLS; if (!ND) return;
  ND.calcPaving = api;

  var root = document.querySelector('[data-tool="paving"]');
  if (!root) return;
  var $ = function (id) { return document.getElementById(id); };

  function renderPrices() {
    var P = ND.prices, fr = ND.lang === 'fr';
    ND.renderPriceBox($('pb-pavers'), { label: fr ? 'Prix des pavés (matériau)' : 'Paver price (material)', unit: 'FCFA/m²',
      getSources: function () { return P.materials.paversMaterial.sources; }, onChange: update });
    ND.renderPriceBox($('pb-sand'), { label: fr ? 'Prix du sable (livré)' : 'Sand price (delivered)', unit: 'FCFA/m³',
      getSources: function () { return P.materials.sand.variants.delivered.sources; }, onChange: update });
    ND.renderPriceBox($('pb-gravel'), { label: fr ? 'Prix du gravier (livré)' : 'Gravel price (delivered)', unit: 'FCFA/m³',
      getSources: function () { return P.materials.gravel.variants.delivered.sources; }, onChange: update });
  }
  function update() {
    if (!ND.prices) return;
    var P = ND.prices, fr = ND.lang === 'fr';
    var fmtSel = $('formatSel').value;
    var pieceArea = null;
    if (fmtSel === 'piece') {
      var pl = ND.clamp0($('inPieceL').value) / 100, pw = ND.clamp0($('inPieceW').value) / 100;
      pieceArea = pl > 0 && pw > 0 ? pl * pw : 0;
    }
    var edgingPriceRaw = $('inEdgingPrice').value;
    var inp = {
      area: ND.clamp0($('inArea').value), wastePct: ND.clamp0($('inWaste').value),
      pavingPrice: ND.priceOf($('pb-pavers')).price || 0, pieceAreaM2: pieceArea,
      sandBedThick: ND.clamp0($('inSandBed').value), sandPrice: ND.priceOf($('pb-sand')).price || 0,
      baseThick: ND.clamp0($('inBase').value), basePrice: ND.priceOf($('pb-gravel')).price || 0,
      edgingOn: $('edgingOn').checked, perimeter: ND.clamp0($('inPerim').value),
      edgingLength: ND.expertVal('edgingLength') != null ? ND.expertVal('edgingLength') : P.phase3Constants.paving.edgingStoneLengthM.default,
      edgingPrice: edgingPriceRaw === '' ? null : ND.clamp0(edgingPriceRaw),
      marketInstalledPerM2: P.materials.paversInstalled.default,
      ndasiInstalledPerM2: P.ndasiProducts.paversInstalled.sources[0].price
    };
    var r = calc(inp);
    $('outPaving').textContent = ND.fmtNum(r.pavingArea, 2) + ' m²' + (r.pieces != null ? ' (' + ND.fmtInt(r.pieces) + ' ' + (fr ? 'pièces' : 'pieces') + ')' : '');
    $('outPavingCost').textContent = ND.fmtFCFA(r.pavingCost);
    $('outSand').textContent = ND.fmtNum(r.sandBedM3, 2) + ' m³ · ' + ND.fmtFCFA(r.sandCost);
    $('outBase').textContent = ND.fmtNum(r.baseM3, 2) + ' m³ · ' + ND.fmtFCFA(r.baseCost);
    $('outEdging').textContent = r.edgingPieces > 0
      ? ND.fmtInt(r.edgingPieces) + ' ' + (fr ? 'pièces' : 'pcs') + ' · ' + (r.edgingCost != null ? ND.fmtFCFA(r.edgingCost) : (fr ? 'prix manquant' : 'price missing'))
      : '—';
    $('edgeMissing').style.display = r.edgingMissing ? 'block' : 'none';
    $('outCmp').innerHTML = (fr ? 'Comparaison pose complète : marché ≈ ' : 'Complete-installation comparison: market ≈ ') +
      ND.fmtFCFA(r.cmpMarket) + ' · NDASI ' + ND.fmtFCFA(r.cmpNdasi) +
      (fr ? ' (comparaison seulement — pas dans le total)' : ' (comparison only — not in the total)');
    $('outTotal').innerHTML = ND.fmtInt(r.total) + ' <small>FCFA</small>';
    $('zeroHint').style.display = inp.area <= 0 ? 'block' : 'none';
    ND.barChart($('costChart'), [
      { label: fr ? 'Pavés' : 'Pavers', value: r.pavingCost, text: ND.fmtFCFA(r.pavingCost) },
      { label: fr ? 'Sable de pose' : 'Bedding sand', value: r.sandCost, text: ND.fmtFCFA(r.sandCost) },
      { label: fr ? 'Couche de base' : 'Base layer', value: r.baseCost, text: ND.fmtFCFA(r.baseCost) },
      { label: fr ? 'Bordures' : 'Edging', value: r.edgingCost || 0, text: r.edgingCost != null ? ND.fmtFCFA(r.edgingCost) : '—' }
    ]);
    var lines = [
      (fr ? 'Pavés' : 'Pavers') + ': ' + ND.fmtNum(r.pavingArea, 2) + ' m²',
      (fr ? 'Sable de pose' : 'Bedding sand') + ': ' + ND.fmtNum(r.sandBedM3, 2) + ' m³',
      (fr ? 'Couche de base' : 'Base layer') + ': ' + ND.fmtNum(r.baseM3, 2) + ' m³'
    ];
    $('waBtn').href = ND.waLink(fr ? 'pavés' : 'Paving', lines, ND.fmtInt(r.total));
    $('prInputs').textContent = (fr ? 'Surface ' : 'Area ') + inp.area + ' m² · ' + (fr ? 'réserve' : 'waste') + ' ' + inp.wastePct + ' %';
    $('prResults').innerHTML =
      '<div><span>' + (fr ? 'Pavés' : 'Pavers') + '</span><b>' + ND.fmtNum(r.pavingArea, 2) + ' m² = ' + ND.fmtFCFA(r.pavingCost) + '</b></div>' +
      '<div><span>' + (fr ? 'Sable de pose' : 'Bedding sand') + '</span><b>' + ND.fmtNum(r.sandBedM3, 2) + ' m³ = ' + ND.fmtFCFA(r.sandCost) + '</b></div>' +
      '<div><span>' + (fr ? 'Couche de base' : 'Base layer') + '</span><b>' + ND.fmtNum(r.baseM3, 2) + ' m³ = ' + ND.fmtFCFA(r.baseCost) + '</b></div>' +
      '<div><span>Total</span><b>' + ND.fmtFCFA(r.total) + '</b></div>';
    $('prSources').innerHTML = ['pb-pavers', 'pb-sand', 'pb-gravel'].map(function (id) {
      var info = ND.priceOf($(id)); if (!info) return '';
      return info.sources.map(function (s) { return '<div>' + ND.sourceFullText(s) + (info.usedSource === s ? ' (' + ND.t.used + ')' : '') + '</div>'; }).join('');
    }).join('');
  }
  $('formatSel').addEventListener('change', function () {
    $('pieceWrap').style.display = this.value === 'piece' ? '' : 'none'; update();
  });
  $('edgingOn').addEventListener('change', update);
  [['rgArea', 'inArea'], ['rgWaste', 'inWaste'], ['rgSandBed', 'inSandBed'], ['rgBase', 'inBase'], ['rgPerim', 'inPerim']].forEach(function (p) {
    ND.bindPair($(p[0]), $(p[1]), update); $(p[1]).addEventListener('input', update);
  });
  ['inPieceL', 'inPieceW', 'inEdgingPrice'].forEach(function (id) { $(id).addEventListener('input', update); });
  ND.onPrices(function () {
    renderPrices();
    var P = ND.prices, fr = ND.lang === 'fr';
    ND.initExpert([
      { key: 'edgingLength', label: fr ? 'Longueur d\u2019une bordure' : 'Edging stone length', unit: 'm', step: '0.05', get: function () { return P.phase3Constants.paving.edgingStoneLengthM.default; } },
      { key: 'baseThickStd', label: fr ? 'Épaisseur standard de la couche de base' : 'Standard base layer thickness', unit: 'm', step: '0.01', get: function () { return P.phase3Constants.paving.baseThicknessM.default; } }
    ], function () {
      var v = ND.expertVal('baseThickStd');
      var std = P.phase3Constants.paving.baseThicknessM.default;
      $('inBase').value = v != null ? v : std;
      var rg = $('rgBase'); if (rg) rg.value = v != null ? v : std;
      update();
    });
    update();
  });
})();

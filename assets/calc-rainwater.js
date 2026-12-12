/* Tool 7 — Rainwater Calculator (Phase 3, Tool 7; decision D4)
   Yield + storage ONLY. No drainage sizing: no verified IDF rainfall
   intensities exist for Cameroon, so no gutter/downpipe calculation. */
(function () {
  'use strict';
  function round1(x) { return Math.round((x + 1e-9) * 10) / 10; }
  function money(x) { return Math.round(x + 1e-9); }

  /* inp: {roofArea, rainfallMm, runoff, consumptionLDay, autonomyDays, tankStepM3} */
  function calc(inp) {
    var yieldL = money((inp.roofArea || 0) * (inp.rainfallMm || 0) * (inp.runoff || 0));
    var storageM3 = null;
    if ((inp.consumptionLDay || 0) > 0 && (inp.autonomyDays || 0) > 0) {
      var rawM3 = inp.consumptionLDay * inp.autonomyDays / 1000;
      var step = inp.tankStepM3 > 0 ? inp.tankStepM3 : 0.5;
      storageM3 = round1(Math.ceil(rawM3 / step) * step);
    }
    return {
      yieldL: yieldL, yieldM3: round1(yieldL / 1000), monthlyL: Math.round(yieldL / 12),
      annualConsumptionL: money((inp.consumptionLDay || 0) * 365),
      storageM3: storageM3, zeroRain: !(inp.rainfallMm > 0)
    };
  }
  var api = { calc: calc };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  var ND = window.NDASI_TOOLS; if (!ND) return;
  ND.calcRainwater = api;

  var root = document.querySelector('[data-tool="rainwater"]');
  if (!root) return;
  var $ = function (id) { return document.getElementById(id); };

  function rainfall() {
    var r = $('regionSel').value, rain = ND.prices.climate.rainfallMmPerYear;
    if (r === 'own') return { mm: ND.clamp0($('inRain').value), proxy: false };
    if (r === 'buea') return { mm: rain.limbe.default, proxy: true };
    return { mm: rain[r].default, proxy: false };
  }
  function update() {
    if (!ND.prices) return;
    var P = ND.prices, C = P.phase3Constants.rainwater, fr = ND.lang === 'fr';
    var rf = rainfall();
    var runoffKey = { metal: 'runoffMetal', tile: 'runoffTile', flat: 'runoffFlat' }[$('surfaceSel').value];
    var runoffStd = { metal: C.runoffCoefficients.metal, tile: C.runoffCoefficients.tile, flat: C.runoffCoefficients.flatConcrete }[$('surfaceSel').value];
    var inp = {
      roofArea: ND.clamp0($('inArea').value), rainfallMm: rf.mm,
      runoff: ND.expertVal(runoffKey) != null ? ND.expertVal(runoffKey) : runoffStd,
      consumptionLDay: ND.clamp0($('inCons').value), autonomyDays: ND.clamp0($('inDays').value),
      tankStepM3: ND.expertVal('tankStep') != null ? ND.expertVal('tankStep') : C.tankRoundingM3.default
    };
    var r = calc(inp);
    $('outYield').textContent = ND.fmtInt(r.yieldL) + ' l (' + ND.fmtNum(r.yieldM3, 1) + ' m³)';
    $('outMonthly').textContent = ND.fmtInt(r.monthlyL) + ' l';
    $('outStorage').textContent = r.storageM3 != null ? ND.fmtNum(r.storageM3, 1) + ' m³' : '—';
    $('proxyNote').style.display = rf.proxy ? 'block' : 'none';
    $('rainZero').style.display = r.zeroRain ? 'block' : 'none';
    $('rainUsed').textContent = (fr ? 'Pluie utilisée : ' : 'Rainfall used: ') + ND.fmtInt(rf.mm) + ' mm/' + (fr ? 'an' : 'year') +
      (rf.proxy ? (fr ? ' (valeur de Limbe, repère pour Buea)' : ' (Limbe value, proxy for Buea)') : '');
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var rows = months.map(function (m) { return { label: m, value: r.monthlyL, text: ND.fmtInt(r.monthlyL) + ' l' }; });
    rows.push({ label: fr ? 'Consommation / an' : 'Consumption / year', value: r.annualConsumptionL / 12, text: ND.fmtInt(r.annualConsumptionL) + ' l', alt: true });
    ND.barChart($('monthChart'), rows);
    var lines = [
      (fr ? 'Eau de pluie par an' : 'Rainwater per year') + ': ' + ND.fmtInt(r.yieldL) + ' l',
      (fr ? 'Stockage proposé' : 'Suggested storage') + ': ' + (r.storageM3 != null ? ND.fmtNum(r.storageM3, 1) + ' m³' : '—')
    ];
    $('waBtn').href = ND.waLink(fr ? 'eaux pluviales' : 'Rainwater', lines, ND.fmtInt(r.yieldL) + ' l');
    $('prInputs').textContent = (fr ? 'Toit ' : 'Roof ') + inp.roofArea + ' m² · ' + rf.mm + ' mm · ' + (fr ? 'coefficient' : 'runoff') + ' ' + inp.runoff;
    $('prResults').innerHTML =
      '<div><span>' + (fr ? 'Eau de pluie / an' : 'Rainwater / year') + '</span><b>' + ND.fmtInt(r.yieldL) + ' l</b></div>' +
      '<div><span>' + (fr ? 'Stockage' : 'Storage') + '</span><b>' + (r.storageM3 != null ? ND.fmtNum(r.storageM3, 1) + ' m³' : '—') + '</b></div>';
    $('prSources').innerHTML = '';
  }
  $('regionSel').addEventListener('change', function () {
    $('ownRainWrap').style.display = this.value === 'own' ? '' : 'none'; update();
  });
  $('surfaceSel').addEventListener('change', update);
  [['rgArea', 'inArea'], ['rgCons', 'inCons'], ['rgDays', 'inDays']].forEach(function (p) {
    ND.bindPair($(p[0]), $(p[1]), update); $(p[1]).addEventListener('input', update);
  });
  $('inRain').addEventListener('input', update);
  ND.onPrices(function () {
    var C = ND.prices.phase3Constants.rainwater, fr = ND.lang === 'fr';
    ND.initExpert([
      { key: 'runoffMetal', label: fr ? 'Coefficient de ruissellement — toit métallique' : 'Runoff coefficient — metal roof', unit: '', step: '0.01', get: function () { return C.runoffCoefficients.metal; } },
      { key: 'runoffTile', label: fr ? 'Coefficient de ruissellement — toit en tuiles' : 'Runoff coefficient — tile roof', unit: '', step: '0.01', get: function () { return C.runoffCoefficients.tile; } },
      { key: 'runoffFlat', label: fr ? 'Coefficient de ruissellement — toit plat béton' : 'Runoff coefficient — flat concrete roof', unit: '', step: '0.01', get: function () { return C.runoffCoefficients.flatConcrete; } },
      { key: 'tankStep', label: fr ? 'Arrondi du volume de cuve' : 'Tank size rounding step', unit: 'm³', step: '0.1', get: function () { return C.tankRoundingM3.default; } }
    ], update);
    update();
  });
})();

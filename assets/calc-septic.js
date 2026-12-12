/* Tool 8 — Septic Tank Calculator (Phase 3, Tool 8; decision D2)
   PRELIMINARY sizing on DTU 64.1 practice + OXFAM values. No Cameroonian
   design standard was found — this is not a construction approval.
   Material quantities use the ROUNDED dimensions and the ROUNDED slab
   volume, exactly as specified in Phase 3. */
(function () {
  'use strict';
  function round2(x) { return Math.round((x + 1e-9) * 100) / 100; }
  function money(x) { return Math.round(x + 1e-9); }

  /* inp: {persons, qPerPerson, retentionDays, sludgePerPersonYear, years, fillsPerYear,
           minVolumeM3, ratioL, ratioB, ratioT, slabThick, dosage:{bagsPerM3,sandM3PerM3,gravelM3PerM3},
           blockPerM2, blockPrice, cementPrice, sandPrice, gravelPrice, steelKg, steelPrice (null)} */
  function calc(inp) {
    var P = inp.persons || 0;
    var wastewater = P * (inp.qPerPerson || 0) * (inp.retentionDays || 0);
    var sludge = P * (inp.sludgePerPersonYear || 0) * (inp.years || 0) / Math.max(1, inp.fillsPerYear || 1);
    var capL = wastewater + sludge;
    var vExact = capL / 1000;
    var minApplied = vExact < (inp.minVolumeM3 || 0);
    var V = minApplied ? inp.minVolumeM3 : vExact;
    var ratioProd = (inp.ratioL || 0) * (inp.ratioB || 0) * (inp.ratioT || 0);
    var x = ratioProd > 0 ? Math.cbrt(V / ratioProd) : 0;
    var L = round2((inp.ratioL || 0) * x), B = round2((inp.ratioB || 0) * x), T = round2((inp.ratioT || 0) * x);
    var slabVolExact = (L + 0.2) * (B + 0.2) * (inp.slabThick || 0) * 2;
    var slabVol = round2(slabVolExact);
    var bags = Math.ceil(slabVol * inp.dosage.bagsPerM3);
    var sandM3 = round2(slabVol * inp.dosage.sandM3PerM3);
    var gravelM3 = round2(slabVol * inp.dosage.gravelM3PerM3);
    var wallArea = 2 * (L + B) * T;
    var blocks = Math.ceil(wallArea * (inp.blockPerM2 || 0));
    var costs = {
      cement: money(bags * (inp.cementPrice || 0)),
      sand: money(sandM3 * (inp.sandPrice || 0)),
      gravel: money(gravelM3 * (inp.gravelPrice || 0)),
      blocks: money(blocks * (inp.blockPrice || 0)),
      steel: inp.steelPrice != null ? money((inp.steelKg || 0) * inp.steelPrice) : null
    };
    costs.total = costs.cement + costs.sand + costs.gravel + costs.blocks + (costs.steel || 0);
    return {
      capL: money(capL), volumeM3: round2(V), minApplied: minApplied,
      L: L, B: B, T: T, slabVol: slabVol, bags: bags, sandM3: sandM3, gravelM3: gravelM3,
      wallArea: round2(wallArea), blocks: blocks, costs: costs,
      steelMissing: (inp.steelKg || 0) > 0 && inp.steelPrice == null
    };
  }
  var api = { calc: calc };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  var ND = window.NDASI_TOOLS; if (!ND) return;
  ND.calcSeptic = api;

  var root = document.querySelector('[data-tool="septic"]');
  if (!root) return;
  var $ = function (id) { return document.getElementById(id); };
  var state = { region: 'yaounde' };

  function renderPrices() {
    var P = ND.prices, fr = ND.lang === 'fr';
    ND.renderPriceBox($('pb-cement'), { label: fr ? 'Prix du ciment 42.5R' : 'Cement price 42.5R', unit: 'FCFA',
      getSources: function () { return P.materials.cement50kg_42_5.byRegion[state.region].sources; }, onChange: update });
    ND.renderPriceBox($('pb-sand'), { label: fr ? 'Prix du sable (livré)' : 'Sand price (delivered)', unit: 'FCFA/m³',
      getSources: function () { return P.materials.sand.variants.delivered.sources; }, onChange: update });
    ND.renderPriceBox($('pb-gravel'), { label: fr ? 'Prix du gravier (livré)' : 'Gravel price (delivered)', unit: 'FCFA/m³',
      getSources: function () { return P.materials.gravel.variants.delivered.sources; }, onChange: update });
    ND.renderPriceBox($('pb-block'), { label: fr ? 'Prix du bloc de fondation' : 'Foundation block price', unit: 'FCFA',
      getSources: function () { return P.ndasiProducts.foundationBlock.sources; }, onChange: update });
  }
  function dosage() {
    var d = ND.prices.technical.concreteMixes.dosagePractice.options.filter(function (o) { return o.kgPerM3 === 300; })[0];
    var out = { bagsPerM3: d.bagsPerM3, sandM3PerM3: d.sandM3PerM3, gravelM3PerM3: d.gravelM3PerM3 };
    var eb = ND.expertVal('dosBags'), es = ND.expertVal('dosSand'), eg = ND.expertVal('dosGravel');
    if (eb != null) out.bagsPerM3 = eb;
    if (es != null) out.sandM3PerM3 = es;
    if (eg != null) out.gravelM3PerM3 = eg;
    return out;
  }
  function update() {
    if (!ND.prices) return;
    var P = ND.prices, SP = P.technical.septic.params, PC = P.phase3Constants.septic, fr = ND.lang === 'fr';
    var steelPriceRaw = $('inSteelPrice').value;
    var inp = {
      persons: Math.max(0, parseInt($('inPersons').value, 10) || 0),
      qPerPerson: ND.clamp0($('inQ').value), retentionDays: ND.clamp0($('inR').value),
      sludgePerPersonYear: ND.clamp0($('inS').value), years: ND.clamp0($('inN').value),
      fillsPerYear: Math.max(1, ND.clamp0($('inF').value) || 1),
      minVolumeM3: ND.expertVal('minVolume') != null ? ND.expertVal('minVolume') : P.technical.septic.minVolumeM3.default,
      ratioL: ND.expertVal('ratioL') != null ? ND.expertVal('ratioL') : PC.dimensionRatio.L,
      ratioB: ND.expertVal('ratioB') != null ? ND.expertVal('ratioB') : PC.dimensionRatio.W,
      ratioT: ND.expertVal('ratioT') != null ? ND.expertVal('ratioT') : PC.dimensionRatio.D,
      slabThick: ND.expertVal('slabThick') != null ? ND.expertVal('slabThick') : PC.slabThicknessM.default,
      dosage: dosage(),
      blockPerM2: ND.expertVal('blockPerM2') != null ? ND.expertVal('blockPerM2') : P.ndasiProducts.foundationBlock.perM2,
      blockPrice: ND.priceOf($('pb-block')).price || 0,
      cementPrice: ND.priceOf($('pb-cement')).price || 0,
      sandPrice: ND.priceOf($('pb-sand')).price || 0,
      gravelPrice: ND.priceOf($('pb-gravel')).price || 0,
      steelKg: ND.clamp0($('inSteelKg').value),
      steelPrice: steelPriceRaw === '' ? null : ND.clamp0(steelPriceRaw)
    };
    var r = calc(inp);
    $('outVolume').textContent = ND.fmtNum(r.volumeM3, 2) + ' m³';
    $('minNote').style.display = r.minApplied ? 'block' : 'none';
    $('outDims').textContent = ND.fmtNum(r.L, 2) + ' × ' + ND.fmtNum(r.B, 2) + ' × ' + ND.fmtNum(r.T, 2) + ' m';
    $('outSlab').textContent = ND.fmtNum(r.slabVol, 2) + ' m³';
    $('outIngr').textContent = ND.fmtInt(r.bags) + ' ' + (fr ? 'sacs' : 'bags') + ' · ' + ND.fmtNum(r.sandM3, 2) + ' m³ ' + (fr ? 'sable' : 'sand') + ' · ' + ND.fmtNum(r.gravelM3, 2) + ' m³ ' + (fr ? 'gravier' : 'gravel');
    $('outBlocks').textContent = ND.fmtInt(r.blocks);
    $('steelMissing').style.display = r.steelMissing ? 'block' : 'none';
    $('outTotal').innerHTML = ND.fmtInt(r.costs.total) + ' <small>FCFA</small>';
    /* dimension sketch (SVG): rectangle proportions follow L × B */
    var maxDim = Math.max(r.L, r.B, 0.01);
    var w = 200 * r.L / maxDim, h = 120 * r.B / maxDim;
    var rect = $('svgRect');
    rect.setAttribute('x', (110 - w / 2).toFixed(1)); rect.setAttribute('y', (80 - h / 2).toFixed(1));
    rect.setAttribute('width', w.toFixed(1)); rect.setAttribute('height', h.toFixed(1));
    $('svgL').textContent = 'L ' + ND.fmtNum(r.L, 2) + ' m';
    $('svgB').textContent = 'B ' + ND.fmtNum(r.B, 2) + ' m';
    $('svgT').textContent = 'T ' + ND.fmtNum(r.T, 2) + ' m';
    ND.barChart($('costChart'), [
      { label: fr ? 'Ciment' : 'Cement', value: r.costs.cement, text: ND.fmtFCFA(r.costs.cement) },
      { label: fr ? 'Sable' : 'Sand', value: r.costs.sand, text: ND.fmtFCFA(r.costs.sand) },
      { label: fr ? 'Gravier' : 'Gravel', value: r.costs.gravel, text: ND.fmtFCFA(r.costs.gravel) },
      { label: fr ? 'Blocs' : 'Blocks', value: r.costs.blocks, text: ND.fmtFCFA(r.costs.blocks) }
    ]);
    var lines = [
      (fr ? 'Volume utile' : 'Useful volume') + ': ' + ND.fmtNum(r.volumeM3, 2) + ' m³',
      (fr ? 'Dimensions intérieures' : 'Inside dimensions') + ': ' + ND.fmtNum(r.L, 2) + ' × ' + ND.fmtNum(r.B, 2) + ' × ' + ND.fmtNum(r.T, 2) + ' m',
      (fr ? 'Blocs' : 'Blocks') + ': ' + ND.fmtInt(r.blocks)
    ];
    $('waBtn').href = ND.waLink(fr ? 'fosse septique' : 'Septic Tank', lines, ND.fmtInt(r.costs.total));
    $('prInputs').textContent = inp.persons + ' ' + (fr ? 'personnes' : 'persons') + ' · Q ' + inp.qPerPerson + ' l · R ' + inp.retentionDays + ' · S ' + inp.sludgePerPersonYear + ' · N ' + inp.years;
    $('prResults').innerHTML =
      '<div><span>' + (fr ? 'Volume' : 'Volume') + '</span><b>' + ND.fmtNum(r.volumeM3, 2) + ' m³</b></div>' +
      '<div><span>' + (fr ? 'Dimensions' : 'Dimensions') + '</span><b>' + ND.fmtNum(r.L, 2) + ' × ' + ND.fmtNum(r.B, 2) + ' × ' + ND.fmtNum(r.T, 2) + ' m</b></div>' +
      '<div><span>' + (fr ? 'Blocs' : 'Blocks') + '</span><b>' + ND.fmtInt(r.blocks) + ' = ' + ND.fmtFCFA(r.costs.blocks) + '</b></div>' +
      '<div><span>Total</span><b>' + ND.fmtFCFA(r.costs.total) + '</b></div>';
    $('prSources').innerHTML = ['pb-cement', 'pb-sand', 'pb-gravel', 'pb-block'].map(function (id) {
      var info = ND.priceOf($(id)); if (!info) return '';
      return info.sources.map(function (s) { return '<div>' + ND.sourceFullText(s) + (info.usedSource === s ? ' (' + ND.t.used + ')' : '') + '</div>'; }).join('');
    }).join('');
  }
  $('regionSel').addEventListener('change', function () { state.region = this.value; renderPrices(); update(); });
  [['rgPersons', 'inPersons'], ['rgQ', 'inQ'], ['rgR', 'inR'], ['rgS', 'inS'], ['rgN', 'inN']].forEach(function (p) {
    ND.bindPair($(p[0]), $(p[1]), update); $(p[1]).addEventListener('input', update);
  });
  ['inF', 'inSteelKg', 'inSteelPrice'].forEach(function (id) { $(id).addEventListener('input', update); });
  ND.onPrices(function () {
    renderPrices();
    var P = ND.prices, PC = P.phase3Constants.septic, fr = ND.lang === 'fr';
    var d300 = P.technical.concreteMixes.dosagePractice.options.filter(function (o) { return o.kgPerM3 === 300; })[0];
    ND.initExpert([
      { key: 'minVolume', label: fr ? 'Volume minimal' : 'Minimum volume', unit: 'm³', step: '0.1', get: function () { return P.technical.septic.minVolumeM3.default; } },
      { key: 'ratioL', label: fr ? 'Rapport de dimensions — longueur' : 'Dimension ratio — length', unit: '', step: '0.1', get: function () { return PC.dimensionRatio.L; } },
      { key: 'ratioB', label: fr ? 'Rapport de dimensions — largeur' : 'Dimension ratio — width', unit: '', step: '0.1', get: function () { return PC.dimensionRatio.W; } },
      { key: 'ratioT', label: fr ? 'Rapport de dimensions — profondeur' : 'Dimension ratio — depth', unit: '', step: '0.1', get: function () { return PC.dimensionRatio.D; } },
      { key: 'slabThick', label: fr ? 'Épaisseur des dalles (fond + couvercle)' : 'Slab thickness (floor + cover)', unit: 'm', step: '0.01', get: function () { return PC.slabThicknessM.default; } },
      { key: 'dosBags', label: fr ? 'Dosage 300 : sacs par m³' : 'Dosage 300: bags per m³', unit: '', step: '0.1', get: function () { return d300.bagsPerM3; } },
      { key: 'dosSand', label: fr ? 'Dosage 300 : sable par m³' : 'Dosage 300: sand per m³', unit: 'm³', step: '0.01', get: function () { return d300.sandM3PerM3; } },
      { key: 'dosGravel', label: fr ? 'Dosage 300 : gravier par m³' : 'Dosage 300: gravel per m³', unit: 'm³', step: '0.01', get: function () { return d300.gravelM3PerM3; } },
      { key: 'blockPerM2', label: fr ? 'Blocs de fondation par m²' : 'Foundation blocks per m²', unit: '/m²', step: '0.1', get: function () { return P.ndasiProducts.foundationBlock.perM2; } }
    ], update);
    update();
  });
})();

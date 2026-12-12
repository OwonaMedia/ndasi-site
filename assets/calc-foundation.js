/* Tool 2 — Foundation & Excavation Calculator (Phase 3, Tool 2) */
(function () {
  'use strict';
  function round2(x) { return Math.round((x + 1e-9) * 100) / 100; }
  function money(x) { return Math.round(x + 1e-9); }

  /* inp: {type:'strip'|'pad'|'raft'|'trench', L,B,T,concThick,wallH,blockPerM2,blockThick,blockPrice,count,
           looseningPct,reservePct, mix:{bagsPerM3,sandM3PerM3,gravelM3PerM3}, truckCapM3, tripPrice,
           cementPrice, sandPrice, gravelPrice} */
  function calc(inp) {
    var n = inp.count || 1;
    var f = 1 + (inp.reservePct || 0) / 100;
    var lf = 1 + (inp.looseningPct || 0) / 100;
    var excNet = (inp.L || 0) * (inp.B || 0) * (inp.T || 0) * n;
    var excLoose = excNet * lf;
    var concVol = (inp.L || 0) * (inp.B || 0) * (inp.concThick || 0) * n;
    var bags = Math.ceil(inp.mix.bagsPerM3 * concVol * f);
    var sandM3 = round2(inp.mix.sandM3PerM3 * concVol * f);
    var gravelM3 = round2(inp.mix.gravelM3PerM3 * concVol * f);
    var wallArea = inp.type === 'pad' ? 4 * (inp.B || 0) * (inp.wallH || 0) * n
                                      : (inp.L || 0) * (inp.wallH || 0) * n;
    var blocks = Math.ceil(wallArea * (inp.blockPerM2 || 0) * f);
    var wallVol = wallArea * (inp.blockThick || 0.15);
    var backfill = Math.max(0, excNet - concVol - wallVol);
    var spoilLoose = (excNet - backfill) * lf;
    var trips = inp.truckCapM3 > 0 ? Math.ceil(spoilLoose / inp.truckCapM3) : 0;
    if (spoilLoose <= 0) trips = 0;
    var costs = {
      cement: money(bags * (inp.cementPrice || 0)),
      sand: money(sandM3 * (inp.sandPrice || 0)),
      gravel: money(gravelM3 * (inp.gravelPrice || 0)),
      blocks: money(blocks * (inp.blockPrice || 0)),
      trips: inp.tripPrice > 0 ? money(trips * inp.tripPrice) : 0
    };
    costs.total = costs.cement + costs.sand + costs.gravel + costs.blocks + costs.trips;
    return {
      excNet: round2(excNet), excLoose: round2(excLoose), concVol: round2(concVol),
      bags: bags, sandM3: sandM3, gravelM3: gravelM3,
      wallArea: round2(wallArea), blocks: blocks, wallVol: round2(wallVol),
      backfill: round2(backfill), spoilLoose: round2(spoilLoose), trips: trips,
      warn: (concVol + wallVol) > excNet + 1e-9, costs: costs
    };
  }
  var api = { calc: calc };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  var ND = window.NDASI_TOOLS; if (!ND) return;
  ND.calcFoundation = api;

  var root = document.querySelector('[data-tool="foundation"]');
  if (!root) return;
  var $ = function (id) { return document.getElementById(id); };
  var state = { type: 'strip', region: 'yaounde' };
  var BLOCK_THICK = { foundationBlock: 0.15, hollowBlock400x150x200: 0.15, hollowBlock400x120x200: 0.12 };

  function renderPrices() {
    var P = ND.prices;
    ND.renderPriceBox($('pb-cement'), { label: ND.lang === 'fr' ? 'Prix du ciment 42.5R' : 'Cement price 42.5R', unit: 'FCFA',
      getSources: function () { return P.materials.cement50kg_42_5.byRegion[state.region].sources; }, onChange: update });
    ND.renderPriceBox($('pb-sand'), { label: ND.lang === 'fr' ? 'Prix du sable (livré)' : 'Sand price (delivered)', unit: 'FCFA/m³',
      getSources: function () { return P.materials.sand.variants.delivered.sources; }, onChange: update });
    ND.renderPriceBox($('pb-gravel'), { label: ND.lang === 'fr' ? 'Prix du gravier (livré)' : 'Gravel price (delivered)', unit: 'FCFA/m³',
      getSources: function () { return P.materials.gravel.variants.delivered.sources; }, onChange: update });
    ND.renderPriceBox($('pb-block'), { label: ND.lang === 'fr' ? 'Prix du bloc' : 'Block price', unit: 'FCFA',
      getSources: function () { return P.ndasiProducts[$('blockSel').value].sources; }, onChange: update });
  }
  function update() {
    if (!ND.prices) return;
    var tech = ND.prices.technical;
    var mix = tech.concreteMixes.mixes.filter(function (m) { return m.ratio === $('mixSel').value; })[0];
    (function () {
      var eb = ND.expertVal('mixBags'), es = ND.expertVal('mixSand'), eg = ND.expertVal('mixGravel');
      if (eb != null || es != null || eg != null) {
        mix = Object.assign({}, mix);
        if (eb != null) mix.bagsPerM3 = eb;
        if (es != null) mix.sandM3PerM3 = es;
        if (eg != null) mix.gravelM3PerM3 = eg;
      }
    })();
    var blockKey = $('blockSel').value;
    var inp = {
      type: state.type, L: ND.clamp0($('inL').value), B: ND.clamp0($('inB').value), T: ND.clamp0($('inT').value),
      concThick: ND.clamp0($('inConc').value), wallH: ND.clamp0($('inWallH').value),
      blockPerM2: ND.expertVal('blockPerM2') != null ? ND.expertVal('blockPerM2') : ND.prices.ndasiProducts[blockKey].perM2,
      blockThick: ND.expertVal('blockThick') != null ? ND.expertVal('blockThick') : BLOCK_THICK[blockKey],
      blockPrice: ND.priceOf($('pb-block')).price,
      count: Math.max(1, parseInt($('inCount').value, 10) || 1),
      looseningPct: ND.clamp0($('inLoose').value), reservePct: ND.clamp0($('inReserve').value),
      mix: mix, truckCapM3: ND.clamp0($('inTruck').value), tripPrice: ND.clamp0($('inTrip').value),
      cementPrice: ND.priceOf($('pb-cement')).price, sandPrice: ND.priceOf($('pb-sand')).price,
      gravelPrice: ND.priceOf($('pb-gravel')).price
    };
    var r = calc(inp), fr = ND.lang === 'fr';
    $('outExc').textContent = ND.fmtNum(r.excNet, 2) + ' m³ (' + ND.fmtNum(r.excLoose, 2) + ' m³ ' + (fr ? 'foisonné' : 'loose') + ')';
    $('outConc').textContent = ND.fmtNum(r.concVol, 2) + ' m³';
    $('outBags').textContent = ND.fmtInt(r.bags) + ' · ' + ND.fmtNum(r.sandM3, 2) + ' m³ ' + (fr ? 'sable' : 'sand') + ' · ' + ND.fmtNum(r.gravelM3, 2) + ' m³ ' + (fr ? 'gravier' : 'gravel');
    $('outBlocks').textContent = ND.fmtInt(r.blocks);
    $('outBackfill').textContent = ND.fmtNum(r.backfill, 2) + ' m³';
    $('outSpoil').textContent = ND.fmtNum(r.spoilLoose, 2) + ' m³ · ' + ND.fmtInt(r.trips) + ' ' + (fr ? 'voyage(s)' : 'trip(s)');
    $('warnBox').style.display = r.warn ? 'block' : 'none';
    $('tripMissing').style.display = (inp.tripPrice > 0 || r.trips === 0) ? 'none' : 'block';
    $('outTotal').innerHTML = ND.fmtInt(r.costs.total) + ' <small>FCFA</small>';
    $('costBreak').innerHTML =
      '<div><span>' + (fr ? 'Ciment' : 'Cement') + '</span><b>' + ND.fmtFCFA(r.costs.cement) + '</b></div>' +
      '<div><span>' + (fr ? 'Sable' : 'Sand') + '</span><b>' + ND.fmtFCFA(r.costs.sand) + '</b></div>' +
      '<div><span>' + (fr ? 'Gravier' : 'Gravel') + '</span><b>' + ND.fmtFCFA(r.costs.gravel) + '</b></div>' +
      '<div><span>' + (fr ? 'Blocs' : 'Blocks') + '</span><b>' + ND.fmtFCFA(r.costs.blocks) + '</b></div>' +
      '<div><span>' + (fr ? 'Évacuation' : 'Spoil trips') + '</span><b>' + (inp.tripPrice > 0 ? ND.fmtFCFA(r.costs.trips) : (fr ? 'prix manquant' : 'price missing')) + '</b></div>';
    $('orgCement').innerHTML = ND.originBadge(ND.priceOf($('pb-cement')));
    $('orgBlock').innerHTML = ND.originBadge(ND.priceOf($('pb-block')));
    ND.barChart($('volChart'), [
      { label: fr ? 'Excavation' : 'Excavation', value: r.excNet, text: ND.fmtNum(r.excNet, 2) + ' m³' },
      { label: fr ? 'Béton' : 'Concrete', value: r.concVol, text: ND.fmtNum(r.concVol, 2) + ' m³' },
      { label: fr ? 'Mur' : 'Wall', value: r.wallVol, text: ND.fmtNum(r.wallVol, 2) + ' m³' },
      { label: fr ? 'Remblai' : 'Backfill', value: r.backfill, text: ND.fmtNum(r.backfill, 2) + ' m³' },
      { label: fr ? 'Évacuation' : 'Spoil', value: r.spoilLoose, text: ND.fmtNum(r.spoilLoose, 2) + ' m³', alt: true }
    ]);
    var lines = [
      (fr ? 'Excavation' : 'Excavation') + ': ' + ND.fmtNum(r.excNet, 2) + ' m³',
      (fr ? 'Béton' : 'Concrete') + ': ' + ND.fmtNum(r.concVol, 2) + ' m³ (' + ND.fmtInt(r.bags) + ' ' + (fr ? 'sacs' : 'bags') + ')',
      (fr ? 'Blocs' : 'Blocks') + ': ' + ND.fmtInt(r.blocks),
      (fr ? 'Évacuation' : 'Spoil removal') + ': ' + ND.fmtInt(r.trips) + ' ' + (fr ? 'voyage(s)' : 'trip(s)')
    ];
    $('waBtn').href = ND.waLink(fr ? 'fondations et excavation' : 'Foundation & Excavation', lines, ND.fmtInt(r.costs.total));
    $('prInputs').textContent = 'L ' + inp.L + ' m × B ' + inp.B + ' m × T ' + inp.T + ' m × ' + inp.count +
      ' · ' + (fr ? 'béton' : 'concrete') + ' ' + inp.concThick + ' m · ' + (fr ? 'mur' : 'wall') + ' ' + inp.wallH + ' m · ' +
      (fr ? 'foisonnement' : 'loosening') + ' ' + inp.looseningPct + ' % · ' + (fr ? 'réserve' : 'reserve') + ' ' + inp.reservePct + ' %';
    $('prResults').innerHTML =
      '<div><span>' + (fr ? 'Excavation' : 'Excavation') + '</span><b>' + ND.fmtNum(r.excNet, 2) + ' m³</b></div>' +
      '<div><span>' + (fr ? 'Béton' : 'Concrete') + '</span><b>' + ND.fmtNum(r.concVol, 2) + ' m³</b></div>' +
      '<div><span>' + (fr ? 'Blocs' : 'Blocks') + '</span><b>' + ND.fmtInt(r.blocks) + ' × ' + ND.fmtFCFA(inp.blockPrice) + ' = ' + ND.fmtFCFA(r.costs.blocks) + '</b></div>' +
      '<div><span>Total</span><b>' + ND.fmtFCFA(r.costs.total) + '</b></div>';
    $('prSources').innerHTML = ['pb-cement', 'pb-sand', 'pb-gravel', 'pb-block'].map(function (id) {
      var info = ND.priceOf($(id));
      return info.sources.map(function (s) { return '<div>' + ND.sourceFullText(s) + (info.usedSource === s ? ' (' + ND.t.used + ')' : '') + '</div>'; }).join('');
    }).join('');
  }
  document.querySelectorAll('[data-ftype]').forEach(function (b) {
    b.addEventListener('click', function () {
      state.type = b.getAttribute('data-ftype');
      document.querySelectorAll('[data-ftype]').forEach(function (x) { x.classList.toggle('on', x === b); });
      update();
    });
  });
  $('regionSel').addEventListener('change', function () { state.region = this.value; renderPrices(); update(); });
  $('blockSel').addEventListener('change', function () { renderPrices(); update(); });
  $('mixSel').addEventListener('change', update);
  [['rgL', 'inL'], ['rgB', 'inB'], ['rgT', 'inT'], ['rgConc', 'inConc'], ['rgWallH', 'inWallH'], ['rgLoose', 'inLoose'], ['rgReserve', 'inReserve']].forEach(function (p) {
    ND.bindPair($(p[0]), $(p[1]), update); $(p[1]).addEventListener('input', update);
  });
  ['inCount', 'inTruck', 'inTrip'].forEach(function (id) { $(id).addEventListener('input', update); });
  ND.onPrices(function () {
    renderPrices();
    var fr = ND.lang === 'fr', tech = ND.prices.technical;
    ND.initExpert([
      { key: 'mixBags', label: fr ? 'Sacs de ciment par m³ (mélange choisi)' : 'Cement bags per m³ (selected mix)', unit: '', step: '0.01', get: function () { return tech.concreteMixes.mixes.filter(function (m) { return m.ratio === $('mixSel').value; })[0].bagsPerM3; } },
      { key: 'mixSand', label: fr ? 'Sable par m³ (mélange choisi)' : 'Sand per m³ (selected mix)', unit: 'm³', step: '0.01', get: function () { return tech.concreteMixes.mixes.filter(function (m) { return m.ratio === $('mixSel').value; })[0].sandM3PerM3; } },
      { key: 'mixGravel', label: fr ? 'Gravier par m³ (mélange choisi)' : 'Gravel per m³ (selected mix)', unit: 'm³', step: '0.01', get: function () { return tech.concreteMixes.mixes.filter(function (m) { return m.ratio === $('mixSel').value; })[0].gravelM3PerM3; } },
      { key: 'blockPerM2', label: fr ? 'Blocs par m² de mur (bloc choisi)' : 'Blocks per m² of wall (selected block)', unit: '/m²', step: '0.1', get: function () { return ND.prices.ndasiProducts[$('blockSel').value].perM2; } },
      { key: 'blockThick', label: fr ? 'Épaisseur du mur (bloc choisi)' : 'Wall thickness (selected block)', unit: 'm', step: '0.01', get: function () { return BLOCK_THICK[$('blockSel').value]; } }
    ], update);
    update();
  });
})();

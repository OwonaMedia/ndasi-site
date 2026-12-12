/* Tool 1 — Concrete & Mortar Calculator (Phase 3, Tool 1)
   Pure calculation + page wiring. D1: mix ratios/dosage only — never a guaranteed strength. */
(function () {
  'use strict';

  function round2(x) { return Math.round((x + 1e-9) * 100) / 100; }
  function money(x) { return Math.round(x + 1e-9); }

  /* inp: {mode:'concrete'|'mortar', L,B,H,count, mix:{bagsPerM3,sandM3PerM3,gravelM3PerM3,waterLPerM3,cementKgPerM3?},
           wastePct, masonryVol, mortarShare, sandDensity, gravelDensity, cementPrice, sandPrice, gravelPrice} */
  function calc(inp) {
    var f = 1 + (inp.wastePct || 0) / 100;
    var out = { volume: 0, bags: 0, sandM3: 0, sandT: 0, gravelM3: 0, gravelT: 0, waterL: 0,
                costs: { cement: 0, sand: 0, gravel: 0, total: 0 } };
    if (inp.mode === 'mortar') {
      var mv = (inp.masonryVol || 0) * (inp.mortarShare || 0.25);
      out.volume = round2(mv);
      out.bags = Math.ceil(inp.mix.bagsPerM3 * mv * f);
      out.sandM3 = round2(inp.mix.sandM3PerM3 * mv * f);
      out.sandT = round2(out.sandM3 * (inp.sandDensity || 1600) / 1000);
    } else {
      var v = (inp.L || 0) * (inp.B || 0) * (inp.H || 0) * (inp.count || 1);
      out.volume = round2(v);
      out.bags = Math.ceil(inp.mix.bagsPerM3 * v * f);
      out.sandM3 = round2(inp.mix.sandM3PerM3 * v * f);
      out.sandT = round2(out.sandM3 * (inp.sandDensity || 1600) / 1000);
      out.gravelM3 = round2(inp.mix.gravelM3PerM3 * v * f);
      out.gravelT = round2(out.gravelM3 * (inp.gravelDensity || 1500) / 1000);
      var waterPer = inp.mix.waterLPerM3 != null ? inp.mix.waterLPerM3
        : (inp.mix.cementKgPerM3 || 0) * 0.5; /* dosage options: w/c ≈ 0.5 */
      out.waterL = Math.round(waterPer * v * f);
    }
    out.costs.cement = money(out.bags * (inp.cementPrice || 0));
    out.costs.sand = money(out.sandM3 * (inp.sandPrice || 0));
    out.costs.gravel = money(out.gravelM3 * (inp.gravelPrice || 0));
    out.costs.total = out.costs.cement + out.costs.sand + out.costs.gravel;
    return out;
  }

  var api = { calc: calc };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  var ND = window.NDASI_TOOLS; if (!ND) return;
  ND.calcConcrete = api;

  /* ---------------- page wiring ---------------- */
  var root = document.querySelector('[data-tool="concrete"]');
  if (!root) return;
  var $ = function (id) { return document.getElementById(id); };
  var state = { mode: 'concrete', region: 'yaounde' };

  function mixOptions() {
    var tech = ND.prices.technical;
    var sel = $('mixSel'); sel.innerHTML = '';
    if (state.mode === 'concrete') {
      tech.concreteMixes.mixes.forEach(function (m) {
        var o = document.createElement('option'); o.value = 'mix:' + m.ratio; o.textContent = m.ratio; sel.appendChild(o);
      });
      tech.concreteMixes.dosagePractice.options.forEach(function (d) {
        var o = document.createElement('option'); o.value = 'dos:' + d.kgPerM3;
        o.textContent = (ND.lang === 'fr' ? 'Dosage ' : 'Dosage ') + d.kgPerM3 + ' kg/m³'; sel.appendChild(o);
      });
      sel.value = 'mix:1:2:4';
    } else {
      tech.mortarPerM3.mixes.forEach(function (m) {
        var o = document.createElement('option'); o.value = 'mix:' + m.ratio; o.textContent = m.ratio; sel.appendChild(o);
      });
      sel.value = 'mix:1:5';
    }
  }
  function currentMix() {
    var tech = ND.prices.technical, v = $('mixSel').value;
    if (v.indexOf('dos:') === 0) {
      var kg = parseFloat(v.slice(4));
      var d = tech.concreteMixes.dosagePractice.options.filter(function (x) { return x.kgPerM3 === kg; })[0];
      return { bagsPerM3: d.bagsPerM3, sandM3PerM3: d.sandM3PerM3, gravelM3PerM3: d.gravelM3PerM3, cementKgPerM3: d.kgPerM3 };
    }
    var ratio = v.slice(4);
    var list = state.mode === 'concrete' ? tech.concreteMixes.mixes : tech.mortarPerM3.mixes;
    return list.filter(function (x) { return x.ratio === ratio; })[0];
  }
  function renderPrices() {
    var P = ND.prices;
    ND.renderPriceBox($('pb-cement'), { label: ND.lang === 'fr' ? 'Prix du ciment 42.5R' : 'Cement price 42.5R', unit: 'FCFA',
      getSources: function () { return P.materials.cement50kg_42_5.byRegion[state.region].sources; }, onChange: update });
    ND.renderPriceBox($('pb-sand'), { label: ND.lang === 'fr' ? 'Prix du sable (livré)' : 'Sand price (delivered)', unit: 'FCFA/m³',
      getSources: function () { return P.materials.sand.variants.delivered.sources; }, onChange: update });
    ND.renderPriceBox($('pb-gravel'), { label: ND.lang === 'fr' ? 'Prix du gravier (livré)' : 'Gravel price (delivered)', unit: 'FCFA/m³',
      getSources: function () { return P.materials.gravel.variants.delivered.sources; }, onChange: update });
  }
  function update() {
    if (!ND.prices) return;
    var tech = ND.prices.technical;
    var mix = currentMix();
    (function () {
      var eb = ND.expertVal('mixBags'), es = ND.expertVal('mixSand'), eg = ND.expertVal('mixGravel');
      if (eb != null || es != null || eg != null) {
        mix = Object.assign({}, mix);
        if (eb != null) mix.bagsPerM3 = eb;
        if (es != null) mix.sandM3PerM3 = es;
        if (eg != null) mix.gravelM3PerM3 = eg;
      }
    })();
    var inp = {
      mode: state.mode,
      L: ND.clamp0($('inL').value), B: ND.clamp0($('inB').value), H: ND.clamp0($('inH').value),
      count: Math.max(1, parseInt($('inCount').value, 10) || 1),
      mix: mix, wastePct: ND.clamp0($('inWaste').value),
      masonryVol: ND.clamp0($('inMasVol').value),
      mortarShare: ND.expertVal('mortarShare') != null ? ND.expertVal('mortarShare') : tech.mortarPerM3.mortarShareInMasonry.default,
      sandDensity: ND.expertVal('sandDensity') != null ? ND.expertVal('sandDensity') : tech.densities.sandLoose.default,
      gravelDensity: ND.expertVal('gravelDensity') != null ? ND.expertVal('gravelDensity') : tech.densities.gravelLoose.default,
      cementPrice: ND.priceOf($('pb-cement')).price,
      sandPrice: ND.priceOf($('pb-sand')).price,
      gravelPrice: ND.priceOf($('pb-gravel')).price
    };
    var r = calc(inp);
    var fr = ND.lang === 'fr';
    $('outVolume').textContent = ND.fmtNum(r.volume, 2) + ' m³';
    $('outBags').textContent = ND.fmtInt(r.bags);
    $('outSand').textContent = ND.fmtNum(r.sandM3, 2) + ' m³ (' + ND.fmtNum(r.sandT, 2) + ' t)';
    $('outGravel').textContent = state.mode === 'concrete' ? ND.fmtNum(r.gravelM3, 2) + ' m³ (' + ND.fmtNum(r.gravelT, 2) + ' t)' : '—';
    $('outWater').textContent = state.mode === 'concrete' ? ND.fmtInt(r.waterL) + ' l' : '—';
    $('costCement').textContent = ND.fmtFCFA(r.costs.cement);
    $('costSand').textContent = ND.fmtFCFA(r.costs.sand);
    $('costGravel').textContent = ND.fmtFCFA(r.costs.gravel);
    $('outTotal').innerHTML = ND.fmtInt(r.costs.total) + ' <small>FCFA</small>';
    $('orgCement').innerHTML = ND.originBadge(ND.priceOf($('pb-cement')));
    $('orgSand').innerHTML = ND.originBadge(ND.priceOf($('pb-sand')));
    $('orgGravel').innerHTML = ND.originBadge(ND.priceOf($('pb-gravel')));
    $('zeroHint').style.display = (r.volume === 0) ? 'block' : 'none';
    ND.barChart($('costChart'), [
      { label: fr ? 'Ciment' : 'Cement', value: r.costs.cement, text: ND.fmtFCFA(r.costs.cement) },
      { label: fr ? 'Sable' : 'Sand', value: r.costs.sand, text: ND.fmtFCFA(r.costs.sand) },
      { label: fr ? 'Gravier' : 'Gravel', value: r.costs.gravel, text: ND.fmtFCFA(r.costs.gravel) }
    ]);
    var lines = [
      (state.mode === 'concrete' ? (fr ? 'Béton' : 'Concrete') : (fr ? 'Mortier' : 'Mortar')) + ': ' + ND.fmtNum(r.volume, 2) + ' m³',
      (fr ? 'Ciment' : 'Cement') + ': ' + ND.fmtInt(r.bags) + (fr ? ' sacs' : ' bags'),
      (fr ? 'Sable' : 'Sand') + ': ' + ND.fmtNum(r.sandM3, 2) + ' m³',
      state.mode === 'concrete' ? (fr ? 'Gravier' : 'Gravel') + ': ' + ND.fmtNum(r.gravelM3, 2) + ' m³' : null
    ];
    $('waBtn').href = ND.waLink(fr ? 'béton et mortier' : 'Concrete & Mortar', lines, ND.fmtInt(r.costs.total));
    /* print sheet data */
    $('prInputs').textContent = root.querySelector('.tool-name-print').textContent + ' — ' +
      (state.mode === 'concrete'
        ? 'L ' + inp.L + ' m × B ' + inp.B + ' m × H ' + inp.H + ' m × ' + inp.count
        : (fr ? 'Volume de maçonnerie ' : 'Masonry volume ') + inp.masonryVol + ' m³') +
      ' · ' + $('mixSel').value.replace('mix:', '').replace('dos:', 'Dosage ') + ' · ' +
      (fr ? 'Réserve ' : 'Waste ') + inp.wastePct + ' %';
    $('prResults').innerHTML =
      '<div><span>' + (fr ? 'Volume' : 'Volume') + '</span><b>' + ND.fmtNum(r.volume, 2) + ' m³</b></div>' +
      '<div><span>' + (fr ? 'Ciment' : 'Cement') + '</span><b>' + ND.fmtInt(r.bags) + ' × ' + ND.fmtFCFA(inp.cementPrice) + ' = ' + ND.fmtFCFA(r.costs.cement) + '</b></div>' +
      '<div><span>' + (fr ? 'Sable' : 'Sand') + '</span><b>' + ND.fmtNum(r.sandM3, 2) + ' m³ × ' + ND.fmtFCFA(inp.sandPrice) + ' = ' + ND.fmtFCFA(r.costs.sand) + '</b></div>' +
      (state.mode === 'concrete' ? '<div><span>' + (fr ? 'Gravier' : 'Gravel') + '</span><b>' + ND.fmtNum(r.gravelM3, 2) + ' m³ × ' + ND.fmtFCFA(inp.gravelPrice) + ' = ' + ND.fmtFCFA(r.costs.gravel) + '</b></div>' : '') +
      '<div><span>Total</span><b>' + ND.fmtFCFA(r.costs.total) + '</b></div>';
    $('prSources').innerHTML = ['pb-cement', 'pb-sand', 'pb-gravel'].map(function (id) {
      var info = ND.priceOf($(id));
      return info.sources.map(function (s) { return '<div>' + ND.sourceFullText(s) + (info.usedSource === s ? ' (' + ND.t.used + ')' : '') + '</div>'; }).join('');
    }).join('');
  }

  document.querySelectorAll('[data-mode]').forEach(function (b) {
    b.addEventListener('click', function () {
      state.mode = b.getAttribute('data-mode');
      document.querySelectorAll('[data-mode]').forEach(function (x) { x.classList.toggle('on', x === b); });
      $('concreteInputs').style.display = state.mode === 'concrete' ? '' : 'none';
      $('mortarInputs').style.display = state.mode === 'mortar' ? '' : 'none';
      mixOptions(); update();
    });
  });
  $('regionSel').addEventListener('change', function () { state.region = this.value; renderPrices(); update(); });
  ['inL', 'inB', 'inH', 'inMasVol'].forEach(function (id) { $(id).addEventListener('input', update); });
  ND.bindPair($('rgL'), $('inL'), update); ND.bindPair($('rgB'), $('inB'), update);
  ND.bindPair($('rgH'), $('inH'), update); ND.bindPair($('rgMasVol'), $('inMasVol'), update);
  ND.bindPair($('rgWaste'), $('inWaste'), update);
  $('inCount').addEventListener('input', update);
  $('mixSel').addEventListener('change', update);
  ND.onPrices(function () {
    mixOptions(); renderPrices();
    var fr = ND.lang === 'fr', tech = ND.prices.technical;
    ND.initExpert([
      { key: 'mixBags', label: fr ? 'Sacs de ciment par m³ (mélange choisi)' : 'Cement bags per m³ (selected mix)', unit: '', step: '0.01', get: function () { return currentMix().bagsPerM3; } },
      { key: 'mixSand', label: fr ? 'Sable par m³ (mélange choisi)' : 'Sand per m³ (selected mix)', unit: 'm³', step: '0.01', get: function () { return currentMix().sandM3PerM3; } },
      { key: 'mixGravel', label: fr ? 'Gravier par m³ (mélange choisi)' : 'Gravel per m³ (selected mix)', unit: 'm³', step: '0.01', get: function () { return currentMix().gravelM3PerM3 || 0; } },
      { key: 'mortarShare', label: fr ? 'Part de mortier dans la maçonnerie' : 'Mortar share in masonry', unit: 'm³/m³', step: '0.01', get: function () { return tech.mortarPerM3.mortarShareInMasonry.default; } },
      { key: 'sandDensity', label: fr ? 'Densité du sable meuble' : 'Loose sand density', unit: 'kg/m³', step: '10', get: function () { return tech.densities.sandLoose.default; } },
      { key: 'gravelDensity', label: fr ? 'Densité du gravier meuble' : 'Loose gravel density', unit: 'kg/m³', step: '10', get: function () { return tech.densities.gravelLoose.default; } }
    ], update);
    update();
  });
})();

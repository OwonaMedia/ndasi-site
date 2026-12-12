/* Tool 11 — CSEB vs Concrete Blocks Calculator (Phase 3, Tool 11)
   Fair comparison of the finished-wall cost. D8: CSEB mortar factor 0.5 is a MARKED ASSUMPTION;
   the fair-comparison switch sets it to 1.0 (same basis as parpaing). No invented advantages. */
(function () {
  'use strict';
  function round2(x) { return Math.round((x + 1e-9) * 100) / 100; }
  function money(x) { return Math.round(x + 1e-9); }

  /* inp: {L,H,thickness, netArea, wastePct, csebPrice, parpPrice, csebPerM2, parpPerM2,
           mix:{bagsPerM3,sandM3PerM3}, mortarShare, mortarFactor, cementPrice, sandPrice,
           laborPerM2, transportCseb, transportParp, plasterOn, plaster:{cementKgPerM2,sandM3PerM2}} */
  function calc(inp) {
    var net = Math.max(0, inp.netArea || 0);
    var f = 1 + (inp.wastePct || 0) / 100;
    var wallVol = net * (inp.thickness || 0.15);
    function system(blockPrice, perM2, factor, transport) {
      var blocks = Math.ceil(net * perM2 * f);
      var mortarM3 = wallVol * (inp.mortarShare || 0.25) * factor;
      var bags = Math.ceil(inp.mix.bagsPerM3 * mortarM3);
      var sandM3 = round2(inp.mix.sandM3PerM3 * mortarM3);
      var blockCost = money(blocks * blockPrice);
      var mortarCost = money(bags * (inp.cementPrice || 0)) + money(sandM3 * (inp.sandPrice || 0));
      var labor = money(net * (inp.laborPerM2 || 0));
      var plasterCost = 0, plasterBags = 0, plasterSandM3 = 0;
      if (inp.plasterOn && inp.plaster) {
        var area = net * 2;
        plasterBags = Math.ceil(inp.plaster.cementKgPerM2 * area / 50);
        plasterSandM3 = round2(inp.plaster.sandM3PerM3 || inp.plaster.sandM3PerM2 * area);
        plasterCost = money(plasterBags * (inp.cementPrice || 0)) + money(plasterSandM3 * (inp.sandPrice || 0));
      }
      var total = blockCost + mortarCost + labor + (transport || 0) + plasterCost;
      return { blocks: blocks, mortarM3: round2(mortarM3), bags: bags, sandM3: sandM3,
               blockCost: blockCost, mortarCost: mortarCost, labor: labor, transport: transport || 0,
               plasterCost: plasterCost, plasterBags: plasterBags, plasterSandM3: plasterSandM3,
               total: total, perM2: net > 0 ? money(total / net) : 0 };
    }
    var cseb = system(inp.csebPrice, inp.csebPerM2, inp.mortarFactor, inp.transportCseb);
    var parp = system(inp.parpPrice, inp.parpPerM2, 1, inp.transportParp);
    var diff = cseb.total - parp.total;
    var cheaper = diff < 0 ? 'cseb' : (diff > 0 ? 'parpaing' : 'equal');
    /* Break-even CSEB block price: at or below this price per block, the CSEB
       wall is also cheaper to BUILD (all other current inputs unchanged). */
    var csebNonBlock = cseb.total - cseb.blocks * (inp.csebPrice || 0);
    var breakevenCseb = cseb.blocks > 0 ? Math.floor((parp.total - csebNonBlock) / cseb.blocks) : null;
    return { netArea: round2(net), wallVol: round2(wallVol), cseb: cseb, parpaing: parp,
             diff: diff, diffPct: parp.total > 0 ? Math.round((Math.abs(diff) / parp.total * 100) * 10) / 10 : 0,
             cheaper: cheaper, breakevenCseb: breakevenCseb };
  }
  /* Long-term scenario (Firmin 12.12. 01:41): estimated electricity saving
     from fewer fan / air-conditioning hours in a cooler room. Pure scenario
     math — NO saving percentage is assumed anywhere; the user sets the
     avoided hours, the device watts and the electricity price (the default
     price is a marked estimate, no verified ARSEL/ENEO tariff exists in the
     price research). Result is a scenario, never a promise. */
  function paybackScenario(extraCost, hoursPerDay, watts, pricePerKwh) {
    var kwhYear = Math.max(0, hoursPerDay || 0) * 365 * (Math.max(0, watts || 0) / 1000);
    var savingYear = Math.round((kwhYear * Math.max(0, pricePerKwh || 0)) + 1e-9);
    var years = extraCost > 0 && savingYear > 0 ? Math.round((extraCost / savingYear) * 10) / 10 : null;
    return { kwhYear: round2(kwhYear), savingYear: savingYear, years: years };
  }
  var api = { calc: calc, paybackScenario: paybackScenario };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  var ND = window.NDASI_TOOLS; if (!ND) return;
  ND.calcCseb = api;

  var root = document.querySelector('[data-tool="cseb"]');
  if (!root) return;
  var $ = function (id) { return document.getElementById(id); };
  var state = { region: 'yaounde', openMode: 'pct' };

  function renderPrices() {
    var P = ND.prices;
    ND.renderPriceBox($('pb-cseb'), { label: 'CSEB 300 × 150 × 100', unit: 'FCFA',
      getSources: function () { return P.ndasiProducts.csebBlock300x150x100.sources; }, onChange: update });
    ND.renderPriceBox($('pb-parp'), { label: ND.lang === 'fr' ? 'Parpaing 400 × 150 × 200' : 'Concrete block 400 × 150 × 200', unit: 'FCFA',
      getSources: function () { return P.ndasiProducts.hollowBlock400x150x200.sources; }, onChange: update });
    ND.renderPriceBox($('pb-cement'), { label: ND.lang === 'fr' ? 'Prix du ciment 42.5R' : 'Cement price 42.5R', unit: 'FCFA',
      getSources: function () { return P.materials.cement50kg_42_5.byRegion[state.region].sources; }, onChange: update });
    ND.renderPriceBox($('pb-sand'), { label: ND.lang === 'fr' ? 'Prix du sable (livré)' : 'Sand price (delivered)', unit: 'FCFA/m³',
      getSources: function () { return P.materials.sand.variants.delivered.sources; }, onChange: update });
  }
  function netArea(inp) {
    var gross = inp.L * inp.H;
    if (state.openMode === 'pct') return Math.max(0, gross * (1 - inp.openPct / 100));
    var tech = ND.prices.phase3Constants.paint;
    var winA = ND.expertVal('winArea') != null ? ND.expertVal('winArea') : tech.windowAreaM2.default;
    var doorA = ND.expertVal('doorArea') != null ? ND.expertVal('doorArea') : tech.doorAreaM2.default;
    return Math.max(0, gross - (inp.windows * winA + inp.doors * doorA));
  }
  function update() {
    if (!ND.prices) return;
    var tech = ND.prices.technical, P = ND.prices;
    var mix = tech.mortarPerM3.mixes.filter(function (m) { return m.ratio === $('mixSel').value; })[0];
    var plasterRow = tech.plasterPerM2.rows.filter(function (r) { return r.ratio === '1:5' && r.thicknessMm === 12; })[0];
    var fair = $('fairSwitch').checked;
    var base = {
      L: ND.clamp0($('inL').value), H: ND.clamp0($('inH').value),
      openPct: ND.clamp0($('inOpenPct').value),
      windows: Math.max(0, parseInt($('inWin').value, 10) || 0), doors: Math.max(0, parseInt($('inDoor').value, 10) || 0)
    };
    var inp = {
      L: base.L, H: base.H, thickness: parseFloat($('thickSel').value) || 0.15,
      wastePct: ND.clamp0($('inWaste').value),
      csebPrice: ND.priceOf($('pb-cseb')).price, parpPrice: ND.priceOf($('pb-parp')).price,
      csebPerM2: ND.expertVal('csebPerM2') != null ? ND.expertVal('csebPerM2') : P.ndasiProducts.csebBlock300x150x100.perM2,
      parpPerM2: ND.expertVal('parpPerM2') != null ? ND.expertVal('parpPerM2') : P.ndasiProducts.hollowBlock400x150x200.perM2,
      mix: mix, mortarShare: ND.expertVal('mortarShare') != null ? ND.expertVal('mortarShare') : tech.mortarPerM3.mortarShareInMasonry.default,
      mortarFactor: fair ? 1 : ND.clamp0($('inFactor').value),
      cementPrice: ND.priceOf($('pb-cement')).price, sandPrice: ND.priceOf($('pb-sand')).price,
      laborPerM2: ND.clamp0($('inLabor').value),
      transportCseb: ND.clamp0($('inTransC').value), transportParp: ND.clamp0($('inTransP').value),
      plasterOn: $('plasterSwitch').checked,
      plaster: { cementKgPerM2: ND.expertVal('plasterCement') != null ? ND.expertVal('plasterCement') : plasterRow.cementKgPerM2,
                 sandM3PerM2: ND.expertVal('plasterSand') != null ? ND.expertVal('plasterSand') : plasterRow.sandM3PerM2 }
    };
    inp.netArea = netArea(base);
    var r = calc(inp), fr = ND.lang === 'fr';
    $('outNet').textContent = ND.fmtNum(r.netArea, 1) + ' m²';
    $('factorState').textContent = fair
      ? (fr ? 'Comparaison équitable active : même base de mortier (facteur 1,0) pour les deux murs.' : 'Fair comparison active: same mortar basis (factor 1.0) for both walls.')
      : (fr ? 'Facteur mortier CSEB 0,5 — hypothèse marquée, non prouvée par une source.' : 'CSEB mortar factor 0.5 — marked assumption, not source-proven.');
    function fill(prefix, s) {
      $(prefix + 'Blocks').textContent = ND.fmtInt(s.blocks);
      $(prefix + 'BlockCost').textContent = ND.fmtFCFA(s.blockCost);
      $(prefix + 'Mortar').textContent = ND.fmtNum(s.mortarM3, 2) + ' m³ · ' + ND.fmtInt(s.bags) + ' ' + (fr ? 'sacs' : 'bags') + ' · ' + ND.fmtNum(s.sandM3, 2) + ' m³';
      $(prefix + 'MortarCost').textContent = ND.fmtFCFA(s.mortarCost);
      $(prefix + 'Labor').textContent = ND.fmtFCFA(s.labor);
      $(prefix + 'Transport').textContent = ND.fmtFCFA(s.transport);
      $(prefix + 'Plaster').textContent = ND.fmtFCFA(s.plasterCost);
      $(prefix + 'Total').innerHTML = ND.fmtInt(s.total) + ' <small>FCFA</small>';
      $(prefix + 'PerM2').textContent = ND.fmtFCFA(s.perM2) + ' / m²';
    }
    fill('c', r.cseb); fill('p', r.parpaing);
    $('orgCseb').innerHTML = ND.originBadge(ND.priceOf($('pb-cseb')));
    $('orgParp').innerHTML = ND.originBadge(ND.priceOf($('pb-parp')));
    var diffEl = $('diffBanner');
    if (r.diff === 0) diffEl.textContent = fr ? 'Les deux murs coûtent le même prix.' : 'Both walls cost the same.';
    else {
      var expensive = r.diff > 0 ? 'CSEB' : (fr ? 'Parpaing' : 'Concrete block');
      var cheap = r.diff > 0 ? (fr ? 'Parpaing' : 'Concrete block') : 'CSEB';
      diffEl.textContent = fr
        ? 'Différence : le mur CSEB coûte ' + ND.fmtFCFA(Math.abs(r.diff)) + ' de ' + (r.diff > 0 ? 'plus' : 'moins') + ' que le mur en parpaings (' + ND.fmtNum(r.diffPct, 1) + ' %). Le moins cher ici : ' + cheap + '.'
        : 'Difference: the CSEB wall costs ' + ND.fmtFCFA(Math.abs(r.diff)) + ' ' + (r.diff > 0 ? 'more' : 'less') + ' than the concrete-block wall (' + ND.fmtNum(r.diffPct, 1) + ' %). Cheaper here: ' + cheap + '. (' + expensive + ' is higher.)';
    }
    ND.barChart($('costChart'), [
      { label: 'CSEB', value: r.cseb.total, text: ND.fmtFCFA(r.cseb.total) },
      { label: fr ? 'Parpaing' : 'Concrete block', value: r.parpaing.total, text: ND.fmtFCFA(r.parpaing.total), alt: true }
    ]);
    /* factor 1.0 comparison value in the assumptions block */
    var alt = calc(Object.assign({}, inp, { mortarFactor: 1 }));
    $('factorAlt').textContent = fr
      ? 'Avec le même mortier pour les deux (facteur 1,0) : CSEB ' + ND.fmtFCFA(alt.cseb.total) + ' · Parpaing ' + ND.fmtFCFA(alt.parpaing.total) + '.'
      : 'With the same mortar basis for both (factor 1.0): CSEB ' + ND.fmtFCFA(alt.cseb.total) + ' · Concrete block ' + ND.fmtFCFA(alt.parpaing.total) + '.';
    /* ---- Conclusion block (Firmin 12.12.): honest starting point first ---- */
    if ($('verdictText')) {
      if (r.diff > 0) $('verdictText').textContent = fr
        ? 'Aujourd\u2019hui, le mur CSEB coûte ' + ND.fmtFCFA(r.diff) + ' de plus que le mur en parpaings (environ ' + ND.fmtNum(r.diffPct, 1) + ' % de plus). Nous le montrons tel quel — les avantages ci-dessous sont réels, mais ils ne changent pas ce prix de départ.'
        : 'Today, the CSEB wall costs ' + ND.fmtFCFA(r.diff) + ' more than the concrete-block wall (about ' + ND.fmtNum(r.diffPct, 1) + ' % more). We show that openly — the advantages below are real, but they do not change this starting price.';
      else if (r.diff < 0) $('verdictText').textContent = fr
        ? 'Avec vos chiffres, le mur CSEB est déjà moins cher à construire : ' + ND.fmtFCFA(Math.abs(r.diff)) + ' de moins que le mur en parpaings (environ ' + ND.fmtNum(r.diffPct, 1) + ' % de moins) — avant même tout avantage à long terme.'
        : 'With your numbers, the CSEB wall is already cheaper to build: ' + ND.fmtFCFA(Math.abs(r.diff)) + ' less than the concrete-block wall (about ' + ND.fmtNum(r.diffPct, 1) + ' % less) — before any long-term advantage.';
      else $('verdictText').textContent = fr ? 'Les deux murs coûtent aujourd\u2019hui le même prix.' : 'Both walls cost the same today.';
    }
    if ($('breakevenLine')) {
      if (r.breakevenCseb === null) $('breakevenLine').textContent = '';
      else if (r.breakevenCseb < 0) $('breakevenLine').textContent = fr
        ? 'Point d\u2019équilibre : même à 0 FCFA par bloc, le mur CSEB ne serait pas moins cher à construire avec ces données (le mortier et la main-d\u2019œuvre dominent).'
        : 'Break-even: even at 0 FCFA per block, the CSEB wall would not be cheaper to build with these inputs (mortar and labour dominate).';
      else $('breakevenLine').textContent = fr
        ? 'Point d\u2019équilibre : à partir d\u2019un prix CSEB de ' + ND.fmtInt(r.breakevenCseb) + ' FCFA par bloc ou moins, le mur en terre est aussi moins cher à construire (avec vos données actuelles).'
        : 'Break-even: at a CSEB block price of ' + ND.fmtInt(r.breakevenCseb) + ' FCFA per block or less, the earth wall is also cheaper to build (with your current inputs).';
    }
    /* ---- Long-term scenario (estimate, collapsible in the page) ---- */
    var scen = null;
    if ($('inSaveH')) {
      scen = ND.calcCseb.paybackScenario(r.diff, ND.clamp0($('inSaveH').value), ND.clamp0($('inSaveW').value), ND.clamp0($('inKwh').value));
      $('outKwhYear').textContent = ND.fmtNum(scen.kwhYear, 0) + ' kWh';
      $('outSaveYear').textContent = ND.fmtFCFA(scen.savingYear);
      if (r.diff <= 0) $('outPayback').textContent = fr ? 'Aucun surcoût à rattraper : le mur CSEB est déjà moins cher aujourd\u2019hui.' : 'No extra cost to recover: the CSEB wall is already cheaper today.';
      else if (scen.years === null) $('outPayback').textContent = '—';
      else $('outPayback').textContent = fr
        ? 'Après environ ' + ND.fmtNum(scen.years, 1) + ' ans, le surcoût d\u2019aujourd\u2019hui peut être rattrapé par la baisse de la facture d\u2019électricité — scénario, pas une promesse.'
        : 'After about ' + ND.fmtNum(scen.years, 1) + ' years, today\u2019s extra cost can be recovered through lower electricity use — a scenario, not a promise.';
    }
    var lines = [
      (fr ? 'Mur' : 'Wall') + ': ' + ND.fmtNum(base.L, 1) + ' m × ' + ND.fmtNum(base.H, 1) + ' m (' + ND.fmtNum(r.netArea, 1) + ' m² net)',
      'CSEB: ' + ND.fmtFCFA(r.cseb.total),
      (fr ? 'Parpaing' : 'Concrete block') + ': ' + ND.fmtFCFA(r.parpaing.total),
      (fr ? 'Différence' : 'Difference') + ': ' + ND.fmtFCFA(Math.abs(r.diff))
    ];
    $('waBtn').href = ND.waLink(fr ? 'CSEB contre parpaing' : 'CSEB vs Concrete Blocks', lines, ND.fmtInt(Math.min(r.cseb.total, r.parpaing.total)));
    $('prInputs').textContent = (fr ? 'Mur ' : 'Wall ') + base.L + ' m × ' + base.H + ' m · ' + (fr ? 'épaisseur' : 'thickness') + ' ' + inp.thickness + ' m · ' +
      (fr ? 'facteur mortier CSEB' : 'CSEB mortar factor') + ' ' + inp.mortarFactor + (fair ? ' (' + (fr ? 'comparaison équitable' : 'fair comparison') + ')' : '');
    $('prResults').innerHTML =
      '<div><span>CSEB</span><b>' + ND.fmtInt(r.cseb.blocks) + ' ' + (fr ? 'blocs' : 'blocks') + ' · ' + ND.fmtFCFA(r.cseb.total) + ' (' + ND.fmtFCFA(r.cseb.perM2) + '/m²)</b></div>' +
      '<div><span>' + (fr ? 'Parpaing' : 'Concrete block') + '</span><b>' + ND.fmtInt(r.parpaing.blocks) + ' ' + (fr ? 'blocs' : 'blocks') + ' · ' + ND.fmtFCFA(r.parpaing.total) + ' (' + ND.fmtFCFA(r.parpaing.perM2) + '/m²)</b></div>' +
      '<div><span>' + (fr ? 'Différence' : 'Difference') + '</span><b>' + ND.fmtFCFA(Math.abs(r.diff)) + ' (' + ND.fmtNum(r.diffPct, 1) + ' %)</b></div>' +
      (r.breakevenCseb !== null && r.breakevenCseb >= 0 ? '<div><span>' + (fr ? 'Point d\u2019équilibre CSEB' : 'CSEB break-even') + '</span><b>' + ND.fmtInt(r.breakevenCseb) + ' FCFA / ' + (fr ? 'bloc' : 'block') + '</b></div>' : '') +
      (scen ? '<div><span>' + (fr ? 'Scénario long terme (estimation)' : 'Long-term scenario (estimate)') + '</span><b>' + ND.fmtNum(scen.kwhYear, 0) + ' kWh/' + (fr ? 'an' : 'year') + ' · ' + ND.fmtFCFA(scen.savingYear) + '/' + (fr ? 'an' : 'year') + (scen.years !== null && r.diff > 0 ? ' · ' + (fr ? 'amortissement ~' : 'payback ~') + ND.fmtNum(scen.years, 1) + ' ' + (fr ? 'ans' : 'years') : '') + '</b></div>' : '');
    $('prSources').innerHTML = ['pb-cseb', 'pb-parp', 'pb-cement', 'pb-sand'].map(function (id) {
      var info = ND.priceOf($(id));
      return info.sources.map(function (s) { return '<div>' + ND.sourceFullText(s) + (info.usedSource === s ? ' (' + ND.t.used + ')' : '') + '</div>'; }).join('');
    }).join('');
  }
  document.querySelectorAll('[data-openmode]').forEach(function (b) {
    b.addEventListener('click', function () {
      state.openMode = b.getAttribute('data-openmode');
      document.querySelectorAll('[data-openmode]').forEach(function (x) { x.classList.toggle('on', x === b); });
      $('openPctBox').style.display = state.openMode === 'pct' ? '' : 'none';
      $('openCountBox').style.display = state.openMode === 'count' ? '' : 'none';
      update();
    });
  });
  $('regionSel').addEventListener('change', function () { state.region = this.value; renderPrices(); update(); });
  $('fairSwitch').addEventListener('change', update);
  $('plasterSwitch').addEventListener('change', update);
  $('mixSel').addEventListener('change', update);
  $('thickSel').addEventListener('change', update);
  [['rgL', 'inL'], ['rgH', 'inH'], ['rgOpenPct', 'inOpenPct'], ['rgWaste', 'inWaste'], ['rgFactor', 'inFactor']].forEach(function (p) {
    ND.bindPair($(p[0]), $(p[1]), update); $(p[1]).addEventListener('input', update);
  });
  ['inWin', 'inDoor', 'inLabor', 'inTransC', 'inTransP'].forEach(function (id) { $(id).addEventListener('input', update); });
  if ($('rgSaveH')) { ND.bindPair($('rgSaveH'), $('inSaveH'), update); $('inSaveH').addEventListener('input', update); }
  ['inSaveW', 'inKwh'].forEach(function (id) { if ($(id)) $(id).addEventListener('input', update); });
  ND.onPrices(function () {
    renderPrices();
    var fr = ND.lang === 'fr', tech = ND.prices.technical, P = ND.prices;
    var plasterRow = tech.plasterPerM2.rows.filter(function (r) { return r.ratio === '1:5' && r.thicknessMm === 12; })[0];
    ND.initExpert([
      { key: 'csebPerM2', label: fr ? 'Blocs BTC par m²' : 'CSEB blocks per m²', unit: '/m²', step: '0.01', get: function () { return P.ndasiProducts.csebBlock300x150x100.perM2; } },
      { key: 'parpPerM2', label: fr ? 'Parpaings par m²' : 'Concrete blocks per m²', unit: '/m²', step: '0.01', get: function () { return P.ndasiProducts.hollowBlock400x150x200.perM2; } },
      { key: 'mortarShare', label: fr ? 'Part de mortier dans la maçonnerie' : 'Mortar share in masonry', unit: 'm³/m³', step: '0.01', get: function () { return tech.mortarPerM3.mortarShareInMasonry.default; } },
      { key: 'plasterCement', label: fr ? 'Enduit : ciment par m² (1:5, 12 mm)' : 'Plaster: cement per m² (1:5, 12 mm)', unit: 'kg/m²', step: '0.01', get: function () { return plasterRow.cementKgPerM2; } },
      { key: 'plasterSand', label: fr ? 'Enduit : sable par m² (1:5, 12 mm)' : 'Plaster: sand per m² (1:5, 12 mm)', unit: 'm³/m²', step: '0.001', get: function () { return plasterRow.sandM3PerM2; } },
      { key: 'winArea', label: fr ? 'Surface standard d\u2019une fenêtre' : 'Standard window area', unit: 'm²', step: '0.01', get: function () { return P.phase3Constants.paint.windowAreaM2.default; } },
      { key: 'doorArea', label: fr ? 'Surface standard d\u2019une porte' : 'Standard door area', unit: 'm²', step: '0.01', get: function () { return P.phase3Constants.paint.doorAreaM2.default; } }
    ], update);
    update();
  });
})();

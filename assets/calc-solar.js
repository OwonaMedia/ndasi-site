/* Tool 13 — Solar & Generator Calculator (Phase 3, Tool 13)
   Energy (Wh/day) and peak power (W) are kept strictly separate.
   Inverter list prices exist only for 3 kVA and 5 kVA — other sizes show
   "price on request" and no invented amount. Generator prices are
   orientation ranges (estimates). Appliance presets are marked assumptions. */
(function () {
  'use strict';
  function round1(x) { return Math.round((x + 1e-9) * 10) / 10; }
  function money(x) { return Math.round(x + 1e-9); }

  /* inp: {devices:[{n,w,hours}], autonomyDays, dod, eff, psh, simultaneity, inverterFactor,
           panelWp, panelPricePerWp, batteryUnitWh, batteryPrice,
           genFactor, genPowerFactor, genPerKva, genRangeLo, genRangeHi,
           inverterStepsKva:[..], inverterPrices:{kva:price}} */
  function calc(inp) {
    var energy = 0, peakRaw = 0;
    (inp.devices || []).forEach(function (d) { energy += (d.n || 0) * (d.w || 0) * (d.hours || 0); peakRaw += (d.n || 0) * (d.w || 0); });
    if (energy <= 0) return { empty: true };
    var peakW = peakRaw * (inp.simultaneity || 0);
    var batteryWh = energy * (inp.autonomyDays || 0) / ((inp.dod || 1) * (inp.eff || 1));
    var units = inp.batteryUnitWh > 0 ? Math.ceil(batteryWh / inp.batteryUnitWh) : 0;
    var pvWp = Math.round(energy / ((inp.psh || 1) * (inp.eff || 1)));
    var panels = inp.panelWp > 0 ? Math.ceil(pvWp / inp.panelWp) : 0;
    var installedWp = panels * (inp.panelWp || 0);
    var invVa = peakW * (inp.inverterFactor || 1);
    var step = null;
    (inp.inverterStepsKva || []).forEach(function (s) { if (step == null && s * 1000 >= invVa) step = s; });
    var genKva = Math.ceil(peakW * (inp.genFactor || 1) / (inp.genPowerFactor || 1) / 1000);
    return {
      empty: false, energyWh: money(energy), energyKwh: round1(energy / 1000), peakW: money(peakW),
      batteryWh: money(batteryWh), batteryKwh: round1(batteryWh / 1000), batteryUnits: units,
      batteryCost: money(units * (inp.batteryPrice || 0)),
      pvWp: pvWp, panels: panels, installedWp: installedWp, pvCost: money(installedWp * (inp.panelPricePerWp || 0)),
      inverterVa: money(invVa), inverterStepKva: step,
      inverterPrice: step != null ? (inp.inverterPrices[String(step)] != null ? inp.inverterPrices[String(step)] : null) : null,
      genKva: genKva, genCost: money(genKva * (inp.genPerKva || 0)),
      genRange: [money(genKva * (inp.genRangeLo || 0)), money(genKva * (inp.genRangeHi || 0))]
    };
  }
  var api = { calc: calc };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  var ND = window.NDASI_TOOLS; if (!ND) return;
  ND.calcSolar = api;

  var root = document.querySelector('[data-tool="solar"]');
  if (!root) return;
  var $ = function (id) { return document.getElementById(id); };
  var genKindState = null;
  var PRESETS = [
    { en: 'Fridge', fr: 'Réfrigérateur', n: 1, w: 150, h: 12 },
    { en: 'TV', fr: 'Télévision', n: 1, w: 100, h: 5 },
    { en: 'Lights', fr: 'Éclairage', n: 5, w: 10, h: 6 },
    { en: 'Fans', fr: 'Ventilateurs', n: 2, w: 60, h: 8 }
  ];
  function addDevice(name, n, w, h) {
    var fr = ND.lang === 'fr';
    var wrap = document.createElement('div');
    wrap.className = 'dyn-row dev-row';
    wrap.style.gridTemplateColumns = '1.6fr .7fr .8fr .8fr 34px';
    wrap.innerHTML =
      '<div class="field"><label>' + (fr ? 'Appareil' : 'Appliance') + '</label><input type="text" class="d-name" value="' + name + '"></div>' +
      '<div class="field"><label>' + (fr ? 'Nombre' : 'Count') + '</label><input type="number" class="d-n" step="1" value="' + n + '"></div>' +
      '<div class="field"><label>W</label><input type="number" class="d-w" step="5" value="' + w + '"></div>' +
      '<div class="field"><label>' + (fr ? 'h/jour' : 'h/day') + '</label><input type="number" class="d-h" step="0.5" value="' + h + '"></div>' +
      '<button type="button" class="rm-btn" aria-label="remove">×</button>';
    $('devWrap').appendChild(wrap);
    wrap.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', update); });
    wrap.querySelector('.rm-btn').addEventListener('click', function () { wrap.remove(); update(); });
  }
  function readDevices() {
    var devs = [];
    $('devWrap').querySelectorAll('.dev-row').forEach(function (w) {
      devs.push({ n: ND.clamp0(w.querySelector('.d-n').value), w: ND.clamp0(w.querySelector('.d-w').value), hours: ND.clamp0(w.querySelector('.d-h').value) });
    });
    return devs;
  }
  function psh() {
    var P = ND.prices, region = $('regionSel').value, worst = $('pshMode').value === 'worst';
    var key = region === 'yaounde' ? 'yaounde' : 'douala';
    var entry = P.climate.peakSunHours[key];
    var std = worst ? entry.worstMonth : entry.default;
    var ev = ND.expertVal('psh');
    return { value: ev != null ? ev : std, proxy: region === 'coast' };
  }
  function update() {
    if (!ND.prices) return;
    var P = ND.prices, S = P.solar, G = P.generator, PC = P.phase3Constants.solar, fr = ND.lang === 'fr';
    var type = $('battSel').value;
    var dod = type === 'li'
      ? (ND.expertVal('dodLi') != null ? ND.expertVal('dodLi') : S.designDefaults.dodLiFePO4)
      : (ND.expertVal('dodGel') != null ? ND.expertVal('dodGel') : S.designDefaults.dodGel);
    var genSmall = true; /* decided after genKva is known — two-pass below */
    var base = {
      devices: readDevices(), autonomyDays: ND.clamp0($('inAutonomy').value),
      dod: dod, eff: ND.expertVal('sysEff') != null ? ND.expertVal('sysEff') : S.designDefaults.systemEfficiency,
      psh: psh().value,
      simultaneity: ND.expertVal('simultaneity') != null ? ND.expertVal('simultaneity') : PC.simultaneityFactor.default,
      inverterFactor: ND.expertVal('invFactor') != null ? ND.expertVal('invFactor') : PC.inverterSafetyFactor.default,
      panelWp: ND.expertVal('panelWp') != null ? ND.expertVal('panelWp') : PC.panelWpDefault.default,
      panelPricePerWp: ND.priceOf($('pb-panel')).price || 0,
      batteryUnitWh: type === 'li' ? 5000 : 2400,
      batteryPrice: ND.priceOf($('pb-battery')).price || 0,
      genFactor: ND.expertVal('genFactor') != null ? ND.expertVal('genFactor') : PC.generatorSafetyFactor.default,
      genPowerFactor: ND.expertVal('genPF') != null ? ND.expertVal('genPF') : PC.generatorPowerFactor.default,
      inverterStepsKva: PC.inverterStepsKva,
      inverterPrices: { '3': S.inverterHybrid3kVA.default, '5': S.inverterHybrid5kVA.default }
    };
    var probe = calc(Object.assign({}, base, { genPerKva: 0, genRangeLo: 0, genRangeHi: 0 }));
    genSmall = !probe.empty && probe.genKva <= 3;
    if (!probe.empty && genKindState !== genSmall) {
      genKindState = genSmall;
      $('inGenPrice').value = (genSmall ? G.petrolSmallPerKva : G.dieselLargePerKva).default;
    }
    var genData = genSmall ? G.petrolSmallPerKva : G.dieselLargePerKva;
    var inp = Object.assign({}, base, {
      genPerKva: ND.clamp0($('inGenPrice').value), genRangeLo: genData.range[0], genRangeHi: genData.range[1]
    });
    var r = calc(inp);
    $('genKind').textContent = probe.empty ? '' : (genSmall
      ? (fr ? 'Petit groupe essence (≤ 3 kVA) — prix d\u2019orientation' : 'Small petrol generator (≤ 3 kVA) — orientation price')
      : (fr ? 'Groupe diesel (marque) — prix d\u2019orientation' : 'Diesel generator (branded) — orientation price'));
    if (r.empty) {
      ['outEnergy', 'outPeak', 'outBattery', 'outPv', 'outInverter', 'outGen'].forEach(function (id) { $(id).textContent = '—'; });
      $('outTotal').innerHTML = '—';
      $('zeroHint').style.display = 'block';
      return;
    }
    $('zeroHint').style.display = 'none';
    $('outEnergy').textContent = ND.fmtInt(r.energyWh) + ' Wh (' + ND.fmtNum(r.energyKwh, 2) + ' kWh)';
    $('outPeak').textContent = ND.fmtInt(r.peakW) + ' W';
    $('outBattery').textContent = ND.fmtNum(r.batteryKwh, 1) + ' kWh · ' + ND.fmtInt(r.batteryUnits) + ' × ' + ND.fmtFCFA(r.batteryCost);
    $('outPv').textContent = ND.fmtInt(r.pvWp) + ' Wp · ' + ND.fmtInt(r.panels) + ' ' + (fr ? 'panneaux' : 'panels') + ' · ' + ND.fmtFCFA(r.pvCost);
    $('outInverter').textContent = r.inverterStepKva != null
      ? ND.fmtNum(r.inverterStepKva, 1) + ' kVA · ' + (r.inverterPrice != null ? ND.fmtFCFA(r.inverterPrice) : (fr ? 'prix sur demande' : 'price on request'))
      : '—';
    $('outGen').textContent = ND.fmtInt(r.genKva) + ' kVA · ≈ ' + ND.fmtFCFA(r.genCost) + ' (' + ND.fmtFCFA(r.genRange[0]) + ' – ' + ND.fmtFCFA(r.genRange[1]) + ')';
    var total = r.batteryCost + r.pvCost + (r.inverterPrice || 0);
    $('outTotal').innerHTML = ND.fmtInt(total) + ' <small>FCFA</small>' +
      (r.inverterPrice == null ? ' <small>(' + (fr ? 'sans l\u2019onduleur' : 'excl. inverter') + ')</small>' : '');
    $('pshUsed').textContent = (fr ? 'Heures de soleil utilisées : ' : 'Sun hours used: ') + ND.fmtNum(inp.psh, 2) + ' h/' + (fr ? 'jour' : 'day') +
      (psh().proxy ? (fr ? ' (valeur de Douala, repère pour la côte)' : ' (Douala value, proxy for the coast)') : '');
    ND.barChart($('costChart'), [
      { label: fr ? 'Batterie' : 'Battery', value: r.batteryCost, text: ND.fmtFCFA(r.batteryCost) },
      { label: fr ? 'Panneaux' : 'Panels', value: r.pvCost, text: ND.fmtFCFA(r.pvCost) },
      { label: fr ? 'Onduleur' : 'Inverter', value: r.inverterPrice || 0, text: r.inverterPrice != null ? ND.fmtFCFA(r.inverterPrice) : (fr ? 'sur demande' : 'on request') }
    ]);
    var lines = [
      (fr ? 'Consommation' : 'Daily use') + ': ' + ND.fmtNum(r.energyKwh, 2) + ' kWh',
      (fr ? 'Batterie' : 'Battery') + ': ' + ND.fmtNum(r.batteryKwh, 1) + ' kWh',
      (fr ? 'Panneaux' : 'Panels') + ': ' + ND.fmtInt(r.panels) + ' (' + ND.fmtInt(r.installedWp) + ' Wp)',
      (fr ? 'Onduleur' : 'Inverter') + ': ' + (r.inverterStepKva != null ? ND.fmtNum(r.inverterStepKva, 1) + ' kVA' : '—')
    ];
    $('waBtn').href = ND.waLink(fr ? 'solaire et groupe' : 'Solar & Generator', lines, ND.fmtInt(total));
    $('prInputs').textContent = (fr ? 'Consommation ' : 'Daily use ') + ND.fmtNum(r.energyKwh, 2) + ' kWh · ' + (fr ? 'autonomie' : 'autonomy') + ' ' + inp.autonomyDays + ' ' + (fr ? 'jour(s)' : 'day(s)');
    $('prResults').innerHTML =
      '<div><span>' + (fr ? 'Batterie' : 'Battery') + '</span><b>' + ND.fmtNum(r.batteryKwh, 1) + ' kWh = ' + ND.fmtFCFA(r.batteryCost) + '</b></div>' +
      '<div><span>' + (fr ? 'Panneaux' : 'Panels') + '</span><b>' + ND.fmtInt(r.panels) + ' = ' + ND.fmtFCFA(r.pvCost) + '</b></div>' +
      '<div><span>' + (fr ? 'Onduleur' : 'Inverter') + '</span><b>' + (r.inverterStepKva != null ? ND.fmtNum(r.inverterStepKva, 1) + ' kVA' : '—') + '</b></div>' +
      '<div><span>Total</span><b>' + ND.fmtFCFA(total) + '</b></div>';
    $('prSources').innerHTML = ['pb-panel', 'pb-battery'].map(function (id) {
      var info = ND.priceOf($(id)); if (!info) return '';
      return info.sources.map(function (s) { return '<div>' + ND.sourceFullText(s) + (info.usedSource === s ? ' (' + ND.t.used + ')' : '') + '</div>'; }).join('');
    }).join('');
  }
  function renderPrices() {
    var P = ND.prices, S = P.solar, fr = ND.lang === 'fr';
    ND.renderPriceBox($('pb-panel'), { label: fr ? 'Prix du panneau (par Wp, estimation)' : 'Panel price (per Wp, estimate)', unit: 'FCFA/Wp',
      getSources: function () { return [{ name: S.panelPerWp.source + ' — ' + S.panelPerWp.note, price: S.panelPerWp.default, class: 'estimate', date: '2026-10-17', url: S.panelPerWp.sourceUrl }]; }, onChange: update });
    var type = $('battSel').value;
    ND.renderPriceBox($('pb-battery'), { label: type === 'li' ? (fr ? 'Batterie LiFePO4 5 kWh' : 'LiFePO4 battery 5 kWh') : (fr ? 'Batterie gel 200 Ah / 12 V' : 'Gel battery 200 Ah / 12 V'), unit: 'FCFA',
      getSources: function () {
        var b = type === 'li' ? S.batteryLiFePO4_5kWh : S.batteryGel200Ah12V;
        return [{ name: b.source + ' (' + b.unit + ')', price: b.default, class: b.class, date: '2026-10-17', url: null }];
      }, onChange: update });
  }
  $('addDev').addEventListener('click', function () { addDevice('', 1, 50, 4); update(); });
  $('battSel').addEventListener('change', function () { renderPrices(); update(); });
  $('regionSel').addEventListener('change', update);
  $('pshMode').addEventListener('change', update);
  [['rgAutonomy', 'inAutonomy']].forEach(function (p) { ND.bindPair($(p[0]), $(p[1]), update); $(p[1]).addEventListener('input', update); });
  $('inGenPrice').addEventListener('input', update);
  ND.onPrices(function () {
    var fr = ND.lang === 'fr', P = ND.prices, S = P.solar, PC = P.phase3Constants.solar;
    PRESETS.forEach(function (p) { addDevice(fr ? p.fr : p.en, p.n, p.w, p.h); });
    $('inGenPrice').value = P.generator.petrolSmallPerKva.default;
    renderPrices();
    ND.initExpert([
      { key: 'psh', label: fr ? 'Heures de soleil (région/mode choisis)' : 'Peak sun hours (selected region/mode)', unit: 'h', step: '0.01', get: function () { var e = P.climate.peakSunHours[$('regionSel').value === 'yaounde' ? 'yaounde' : 'douala']; return $('pshMode').value === 'worst' ? e.worstMonth : e.default; } },
      { key: 'dodLi', label: fr ? 'Profondeur de décharge LiFePO4' : 'Depth of discharge LiFePO4', unit: '', step: '0.01', get: function () { return S.designDefaults.dodLiFePO4; } },
      { key: 'dodGel', label: fr ? 'Profondeur de décharge gel' : 'Depth of discharge gel', unit: '', step: '0.01', get: function () { return S.designDefaults.dodGel; } },
      { key: 'sysEff', label: fr ? 'Rendement du système' : 'System efficiency', unit: '', step: '0.01', get: function () { return S.designDefaults.systemEfficiency; } },
      { key: 'simultaneity', label: fr ? 'Facteur de simultanéité' : 'Simultaneity factor', unit: '', step: '0.05', get: function () { return PC.simultaneityFactor.default; } },
      { key: 'invFactor', label: fr ? 'Facteur de sécurité onduleur' : 'Inverter safety factor', unit: '', step: '0.05', get: function () { return PC.inverterSafetyFactor.default; } },
      { key: 'genFactor', label: fr ? 'Facteur de sécurité groupe' : 'Generator safety factor', unit: '', step: '0.05', get: function () { return PC.generatorSafetyFactor.default; } },
      { key: 'genPF', label: fr ? 'Facteur de puissance groupe' : 'Generator power factor', unit: '', step: '0.05', get: function () { return PC.generatorPowerFactor.default; } },
      { key: 'panelWp', label: fr ? 'Puissance d\u2019un panneau' : 'Panel wattage', unit: 'Wp', step: '10', get: function () { return PC.panelWpDefault.default; } }
    ], update);
    update();
  });
})();

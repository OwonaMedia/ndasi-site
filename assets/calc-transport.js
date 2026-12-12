/* Tool 14 — Transport & Truck Calculator (Phase 3, Tool 14)
   Trips from the LIMITING factor (weight or volume). No researched
   per-trip rate without material exists — the trip price is the user's
   own value; the researched Yaoundé totals (incl. material) are shown
   as an information line only, never as a default. */
(function () {
  'use strict';
  function round2(x) { return Math.round((x + 1e-9) * 100) / 100; }
  function round1(x) { return Math.round((x + 1e-9) * 10) / 10; }
  function money(x) { return Math.round(x + 1e-9); }

  /* inp: {mode:'weight'|'volume'|'bags', qty, densityKgM3 (null = unknown), bagKg,
           truckCapT, truckCapM3, tripPrice (null), fuelOn, distanceKm, consumptionL100, dieselPrice} */
  function calc(inp) {
    var qty = Math.max(0, inp.qty || 0);
    var weightT = null, volumeM3 = null;
    if (inp.mode === 'weight') {
      weightT = qty;
      if (inp.densityKgM3 > 0) volumeM3 = qty * 1000 / inp.densityKgM3;
    } else if (inp.mode === 'volume') {
      volumeM3 = qty;
      if (inp.densityKgM3 > 0) weightT = qty * inp.densityKgM3 / 1000;
    } else {
      weightT = qty * (inp.bagKg || 0) / 1000;
      if (inp.densityKgM3 > 0) volumeM3 = weightT * 1000 / inp.densityKgM3;
    }
    var capError = !(inp.truckCapT > 0) || !(inp.truckCapM3 > 0);
    var trips = 0, util = null;
    if (!capError && qty > 0) {
      var rw = weightT != null ? weightT / inp.truckCapT : 0;
      var rv = volumeM3 != null ? volumeM3 / inp.truckCapM3 : 0;
      trips = Math.ceil(Math.max(rw, rv));
      if (trips > 0) {
        var uw = weightT != null ? weightT / (trips * inp.truckCapT) : 0;
        var uv = volumeM3 != null ? volumeM3 / (trips * inp.truckCapM3) : 0;
        util = round1(Math.max(uw, uv) * 100);
      }
    }
    var cost = inp.tripPrice != null ? money(trips * inp.tripPrice) : null;
    var fuelL = 0, fuelCost = 0;
    if (inp.fuelOn && trips > 0) {
      fuelL = round1(trips * 2 * (inp.distanceKm || 0) * (inp.consumptionL100 || 0) / 100);
      fuelCost = money(fuelL * (inp.dieselPrice || 0));
    }
    return {
      weightT: weightT != null ? round2(weightT) : null,
      volumeM3: volumeM3 != null ? round2(volumeM3) : null,
      trips: trips, utilisationPct: util, cost: cost,
      fuelL: fuelL, fuelCost: fuelCost, capError: capError,
      densityMissing: inp.densityKgM3 == null || !(inp.densityKgM3 > 0)
    };
  }
  var api = { calc: calc };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  var ND = window.NDASI_TOOLS; if (!ND) return;
  ND.calcTransport = api;

  var root = document.querySelector('[data-tool="transport"]');
  if (!root) return;
  var $ = function (id) { return document.getElementById(id); };
  var MATERIALS = {
    sand: { densityKey: 'sandLoose' }, gravel: { densityKey: 'gravelLoose' },
    cement: { densityKey: 'cementBulk' }, earth: { density: 1400, assumption: true }, own: { density: null }
  };
  var TRUCKS = {
    truck20t: { capT: 20, capKey: 'truck20t' }, truck6roues: { capTKey: true, capKey: 'truck6roues' }, paquebot: { capT: 25, capKey: 'paquebot' }
  };
  function density() {
    var m = $('matSel').value, P = ND.prices;
    var ev = ND.expertVal('density_' + m);
    if (ev != null) return ev;
    var def = MATERIALS[m];
    if (def.densityKey) return P.technical.densities[def.densityKey].default;
    return def.density;
  }
  function truckCaps() {
    var P = ND.prices, t = $('truckSel').value, V = P.phase3Constants.transport.truckVolumeCapacityM3;
    var capT = t === 'truck6roues' ? P.phase3Constants.transport.truck6rouesCapacityT.default : TRUCKS[t].capT;
    var evT = ND.expertVal('capT_' + t), evV = ND.expertVal('capM3_' + t);
    return { capT: evT != null ? evT : capT, capM3: evV != null ? evV : V[TRUCKS[t].capKey] };
  }
  function update() {
    if (!ND.prices) return;
    var P = ND.prices, fr = ND.lang === 'fr';
    var tripRaw = $('inTripPrice').value;
    var caps = truckCaps();
    var inp = {
      mode: $('modeSel').value, qty: ND.clamp0($('inQty').value),
      densityKgM3: density(), bagKg: 50,
      truckCapT: caps.capT, truckCapM3: caps.capM3,
      tripPrice: tripRaw === '' ? null : ND.clamp0(tripRaw),
      fuelOn: $('fuelOn').checked, distanceKm: ND.clamp0($('inDistance').value),
      consumptionL100: ND.clamp0($('inCons').value), dieselPrice: P.transport.fuel.gasoil.default
    };
    var r = calc(inp);
    $('outWeight').textContent = r.weightT != null ? ND.fmtNum(r.weightT, 2) + ' t' : '—';
    $('outVolume').textContent = r.volumeM3 != null ? ND.fmtNum(r.volumeM3, 2) + ' m³' : '—';
    $('outTrips').textContent = ND.fmtInt(r.trips);
    $('outUtil').textContent = r.utilisationPct != null ? ND.fmtNum(r.utilisationPct, 1) + ' %' : '—';
    $('outCost').textContent = r.cost != null ? ND.fmtFCFA(r.cost) : (fr ? 'prix du voyage manquant' : 'trip price missing');
    $('outFuel').textContent = inp.fuelOn ? ND.fmtNum(r.fuelL, 1) + ' l · ' + ND.fmtFCFA(r.fuelCost) : '—';
    $('capHint').style.display = r.capError ? 'block' : 'none';
    $('densNote').style.display = r.densityMissing ? 'block' : 'none';
    $('earthNote').style.display = $('matSel').value === 'earth' ? 'block' : 'none';
    var total = (r.cost || 0) + (inp.fuelOn ? r.fuelCost : 0);
    $('outTotal').innerHTML = ND.fmtInt(total) + ' <small>FCFA</small>';
    var pt = P.transport.perTripYaounde;
    $('infoLine').textContent = (fr ? 'Repères Yaoundé (matériau + transport, offres recherchées) : sable 20 t ≈ ' : 'Yaoundé reference totals (material + transport, researched offers): sand 20 t ≈ ') +
      ND.fmtFCFA(pt.truck20tSandCarriere.default) + ' · ' + (fr ? 'gravier 20 t ≈ ' : 'gravel 20 t ≈ ') + ND.fmtFCFA(pt.truck20tGravel.default) +
      ' · 6-roues ≈ ' + ND.fmtFCFA(pt.truck6roues.default) + ' · paquebot ≈ ' + ND.fmtFCFA(pt.paquebot.default) +
      (fr ? ' — informations seulement, jamais un prix par défaut.' : ' — information only, never a default price.');
    var lines = [
      (fr ? 'Voyages' : 'Trips') + ': ' + ND.fmtInt(r.trips),
      (fr ? 'Charge' : 'Load') + ': ' + (r.weightT != null ? ND.fmtNum(r.weightT, 2) + ' t' : '') + (r.volumeM3 != null ? ' · ' + ND.fmtNum(r.volumeM3, 2) + ' m³' : '')
    ];
    $('waBtn').href = ND.waLink(fr ? 'transport' : 'Transport', lines, ND.fmtInt(total));
    $('prInputs').textContent = (fr ? 'Quantité ' : 'Quantity ') + inp.qty + ' (' + inp.mode + ') · ' + $('truckSel').value;
    $('prResults').innerHTML =
      '<div><span>' + (fr ? 'Voyages' : 'Trips') + '</span><b>' + ND.fmtInt(r.trips) + '</b></div>' +
      '<div><span>' + (fr ? 'Coût transport' : 'Transport cost') + '</span><b>' + (r.cost != null ? ND.fmtFCFA(r.cost) : '—') + '</b></div>' +
      '<div><span>Total</span><b>' + ND.fmtFCFA(total) + '</b></div>';
    $('prSources').innerHTML = '';
  }
  $('modeSel').addEventListener('change', function () {
    $('qtyUnit').textContent = { weight: 't', volume: 'm³', bags: '× 50 kg' }[this.value];
    update();
  });
  $('matSel').addEventListener('change', update);
  $('truckSel').addEventListener('change', update);
  $('fuelOn').addEventListener('change', function () { $('fuelWrap').style.display = this.checked ? '' : 'none'; update(); });
  [['rgQty', 'inQty'], ['rgDistance', 'inDistance'], ['rgCons', 'inCons']].forEach(function (p) {
    ND.bindPair($(p[0]), $(p[1]), update); $(p[1]).addEventListener('input', update);
  });
  $('inTripPrice').addEventListener('input', update);
  ND.onPrices(function () {
    var P = ND.prices, fr = ND.lang === 'fr', D = P.technical.densities, V = P.phase3Constants.transport.truckVolumeCapacityM3;
    var defs = [
      { key: 'density_sand', label: fr ? 'Densité — sable' : 'Density — sand', unit: 'kg/m³', step: '10', get: function () { return D.sandLoose.default; } },
      { key: 'density_gravel', label: fr ? 'Densité — gravier' : 'Density — gravel', unit: 'kg/m³', step: '10', get: function () { return D.gravelLoose.default; } },
      { key: 'density_cement', label: fr ? 'Densité — ciment en vrac' : 'Density — bulk cement', unit: 'kg/m³', step: '10', get: function () { return D.cementBulk.default; } },
      { key: 'density_earth', label: fr ? 'Densité — terre (hypothèse)' : 'Density — earth (assumption)', unit: 'kg/m³', step: '10', get: function () { return 1400; } }
    ];
    [['truck20t', 20], ['truck6roues', P.phase3Constants.transport.truck6rouesCapacityT.default], ['paquebot', 25]].forEach(function (t) {
      defs.push({ key: 'capT_' + t[0], label: (fr ? 'Capacité (t) — ' : 'Capacity (t) — ') + t[0], unit: 't', step: '0.5', get: function () { return t[1]; } });
      defs.push({ key: 'capM3_' + t[0], label: (fr ? 'Capacité (m³) — ' : 'Capacity (m³) — ') + t[0], unit: 'm³', step: '0.5', get: function () { return V[t[0]]; } });
    });
    ND.initExpert(defs, update);
    update();
  });
})();

/* Tool 9 — Tile Calculator (Phase 3, Tool 9)
   Grout uses the Mapei formula (density 1.6). Cement-bed mode shows a note
   instead of adhesive/grout numbers (mortar belongs to Tool 1). */
(function () {
  'use strict';
  function round2(x) { return Math.round((x + 1e-9) * 100) / 100; }
  function round1(x) { return Math.round((x + 1e-9) * 10) / 10; }
  function money(x) { return Math.round(x + 1e-9); }
  function ceilE(x) { return Math.ceil(x - 1e-9); } /* purchasable units: guard against float dust (e.g. 19.8/0.09 = 220.00000000000003) */

  /* inp: {rooms:[{L,B}], tileLmm, tileWmm, wastePct, tilePrice, mode:'adhesive'|'cement',
           adhesiveKgM2, bagKg, bagPrice, jointMm, depthMm, groutDensity,
           skirtingOn, doorWidthTotal} */
  function calc(inp) {
    var area = 0, perim = 0;
    (inp.rooms || []).forEach(function (r) { area += (r.L || 0) * (r.B || 0); perim += 2 * ((r.L || 0) + (r.B || 0)); });
    area = round2(area);
    var tileArea = (inp.tileLmm / 1000) * (inp.tileWmm / 1000);
    var f = 1 + (inp.wastePct || 0) / 100;
    var tiles = tileArea > 0 ? ceilE(area * f / tileArea) : 0;
    var tileCost = money(area * f * (inp.tilePrice || 0));
    var out = { area: area, perimeter: round2(perim), tiles: tiles, tileCost: tileCost,
      cementMode: inp.mode === 'cement', adhesiveKg: null, bags: null, adhesiveCost: null,
      groutPerM2: null, groutKg: null, skirtingPieces: null, total: tileCost };
    if (inp.mode !== 'cement') {
      var adhKg = area * (inp.adhesiveKgM2 || 0);
      out.adhesiveKg = round1(adhKg);
      out.bags = inp.bagKg > 0 ? ceilE(adhKg / inp.bagKg) : 0;
      out.adhesiveCost = money(out.bags * (inp.bagPrice || 0));
      var per = (inp.tileLmm + inp.tileWmm) / (inp.tileLmm * inp.tileWmm) * (inp.jointMm || 0) * (inp.depthMm || 0) * (inp.groutDensity || 0);
      out.groutPerM2 = round2(per);
      out.groutKg = round1(per * area);
      out.total = tileCost + out.adhesiveCost;
    }
    if (inp.skirtingOn) {
      var net = Math.max(0, perim - (inp.doorWidthTotal || 0));
      out.skirtingPieces = inp.tileLmm > 0 ? ceilE(net / (inp.tileLmm / 1000)) : 0;
    }
    return out;
  }
  var api = { calc: calc };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  var ND = window.NDASI_TOOLS; if (!ND) return;
  ND.calcTiles = api;

  var root = document.querySelector('[data-tool="tiles"]');
  if (!root) return;
  var $ = function (id) { return document.getElementById(id); };

  function addRoom(L, B) {
    var fr = ND.lang === 'fr';
    var wrap = document.createElement('div');
    wrap.className = 'dyn-row room-row';
    wrap.style.gridTemplateColumns = '1fr 1fr 34px';
    wrap.innerHTML =
      '<div class="field"><label>' + (fr ? 'Longueur (m)' : 'Length (m)') + '</label><input type="number" class="r-L" step="0.1" value="' + L + '"></div>' +
      '<div class="field"><label>' + (fr ? 'Largeur (m)' : 'Width (m)') + '</label><input type="number" class="r-B" step="0.1" value="' + B + '"></div>' +
      '<button type="button" class="rm-btn" aria-label="remove">×</button>';
    $('roomsWrap').appendChild(wrap);
    wrap.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', update); });
    wrap.querySelector('.rm-btn').addEventListener('click', function () { wrap.remove(); update(); });
  }
  function readRooms() {
    var rooms = [];
    $('roomsWrap').querySelectorAll('.room-row').forEach(function (w) {
      rooms.push({ L: ND.clamp0(w.querySelector('.r-L').value), B: ND.clamp0(w.querySelector('.r-B').value) });
    });
    return rooms;
  }
  function adhesiveKgM2() {
    var t = $('trowelSel').value, tech = ND.prices.technical.tileAdhesiveConsumption;
    if (t === 'default') {
      var ev = ND.expertVal('adhesiveDefault');
      return ev != null ? ev : tech.default;
    }
    var mm = parseInt(t, 10);
    var row = tech.byTrowel.filter(function (r) { return r.trowelMm === mm; })[0];
    var evT = ND.expertVal('trowel' + mm);
    if (evT != null) return evT;
    return row ? (row.kgPerM2[0] + row.kgPerM2[1]) / 2 : tech.default;
  }
  function renderPrices() {
    var P = ND.prices, fr = ND.lang === 'fr';
    var type = $('typeSel').value, fmt = $('formatSel').value;
    $('tilePriceWrap').style.display = fmt === 'own' ? 'none' : '';
    $('ownPriceWrap').style.display = fmt === 'own' ? '' : 'none';
    if (fmt !== 'own') {
      var data = (type === 'floor' ? P.materials.tilesFloor : P.materials.tilesWall).byFormat[fmt];
      ND.renderPriceBox($('pb-tiles'), { label: fr ? 'Prix des carreaux' : 'Tile price', unit: 'FCFA/m²',
        getSources: function () { return data.sources; }, onChange: update });
    }
    ND.renderPriceBox($('pb-adhesive'), { label: fr ? 'Prix du ciment-colle (sac)' : 'Tile adhesive price (bag)', unit: 'FCFA',
      getSources: function () { return P.materials.tileAdhesiveBag.sources; }, onChange: update });
  }
  function update() {
    if (!ND.prices) return;
    var P = ND.prices, fr = ND.lang === 'fr';
    var fmt = $('formatSel').value, dims = { '30x30': [300, 300], '60x60': [600, 600], '20x30': [200, 300] };
    var Lmm, Wmm;
    if (fmt === 'own') { Lmm = ND.clamp0($('inOwnL').value); Wmm = ND.clamp0($('inOwnW').value); }
    else { Lmm = dims[fmt][0]; Wmm = dims[fmt][1]; }
    var tilePrice = fmt === 'own' ? ND.clamp0($('inOwnPrice').value) : (ND.priceOf($('pb-tiles')).price || 0);
    var doors = Math.max(0, parseInt($('inDoors').value, 10) || 0);
    var inp = {
      rooms: readRooms(), tileLmm: Lmm, tileWmm: Wmm,
      wastePct: ND.clamp0($('inWaste').value), tilePrice: tilePrice,
      mode: $('modeSel').value, adhesiveKgM2: adhesiveKgM2(),
      bagKg: ND.clamp0($('inBagKg').value) || 25, bagPrice: ND.priceOf($('pb-adhesive')).price || 0,
      jointMm: ND.clamp0($('inJoint').value), depthMm: ND.clamp0($('inDepth').value),
      groutDensity: ND.expertVal('groutDensity') != null ? ND.expertVal('groutDensity') : 1.6,
      skirtingOn: $('skirtingOn').checked, doorWidthTotal: doors * 0.9
    };
    var r = calc(inp);
    $('outArea').textContent = ND.fmtNum(r.area, 2) + ' m²';
    $('outTiles').textContent = ND.fmtInt(r.tiles);
    $('outTileCost').textContent = ND.fmtFCFA(r.tileCost);
    $('cementNote').style.display = r.cementMode ? 'block' : 'none';
    $('adhBlock').style.display = r.cementMode ? 'none' : '';
    $('outAdhesive').textContent = r.cementMode ? '—' : ND.fmtNum(r.adhesiveKg, 1) + ' kg · ' + ND.fmtInt(r.bags) + ' ' + (fr ? 'sacs' : 'bags') + ' · ' + ND.fmtFCFA(r.adhesiveCost);
    $('outGrout').textContent = r.cementMode ? '—' : ND.fmtNum(r.groutKg, 1) + ' kg (' + ND.fmtNum(r.groutPerM2, 2) + ' kg/m²)';
    $('outSkirting').textContent = r.skirtingPieces != null ? ND.fmtInt(r.skirtingPieces) + ' ' + (fr ? 'pièces' : 'pcs') : '—';
    $('outTotal').innerHTML = ND.fmtInt(r.total) + ' <small>FCFA</small>';
    $('zeroHint').style.display = (r.area <= 0 || !(Lmm > 0) || !(Wmm > 0)) ? 'block' : 'none';
    var lines = [
      (fr ? 'Surface' : 'Area') + ': ' + ND.fmtNum(r.area, 2) + ' m²',
      (fr ? 'Carreaux' : 'Tiles') + ': ' + ND.fmtInt(r.tiles),
      r.cementMode ? null : ((fr ? 'Colle' : 'Adhesive') + ': ' + ND.fmtInt(r.bags) + ' ' + (fr ? 'sacs' : 'bags'))
    ];
    $('waBtn').href = ND.waLink(fr ? 'carrelage' : 'Tiles', lines, ND.fmtInt(r.total));
    $('prInputs').textContent = r.area + ' m² · ' + Lmm + '×' + Wmm + ' mm · ' + (fr ? 'réserve' : 'waste') + ' ' + inp.wastePct + ' %';
    $('prResults').innerHTML =
      '<div><span>' + (fr ? 'Carreaux' : 'Tiles') + '</span><b>' + ND.fmtInt(r.tiles) + ' = ' + ND.fmtFCFA(r.tileCost) + '</b></div>' +
      (r.cementMode ? '' : '<div><span>' + (fr ? 'Colle' : 'Adhesive') + '</span><b>' + ND.fmtInt(r.bags) + ' = ' + ND.fmtFCFA(r.adhesiveCost) + '</b></div>') +
      '<div><span>Total</span><b>' + ND.fmtFCFA(r.total) + '</b></div>';
    $('prSources').innerHTML = ['pb-tiles', 'pb-adhesive'].map(function (id) {
      var el = $(id); if (!el) return '';
      var info = ND.priceOf(el); if (!info) return '';
      return info.sources.map(function (s) { return '<div>' + ND.sourceFullText(s) + (info.usedSource === s ? ' (' + ND.t.used + ')' : '') + '</div>'; }).join('');
    }).join('');
  }
  $('addRoom').addEventListener('click', function () { addRoom(3, 3); update(); });
  $('typeSel').addEventListener('change', function () {
    var fr = ND.lang === 'fr';
    var sel = $('formatSel');
    sel.innerHTML = this.value === 'floor'
      ? '<option value="30x30">30 × 30 cm</option><option value="60x60">60 × 60 cm</option><option value="own">' + (fr ? 'Format libre' : 'Own format') + '</option>'
      : '<option value="20x30">20 × 30 cm</option><option value="own">' + (fr ? 'Format libre' : 'Own format') + '</option>';
    $('ownWrap').style.display = 'none';
    renderPrices(); update();
  });
  $('formatSel').addEventListener('change', function () {
    $('ownWrap').style.display = this.value === 'own' ? '' : 'none';
    renderPrices(); update();
  });
  $('modeSel').addEventListener('change', update);
  $('trowelSel').addEventListener('change', update);
  $('skirtingOn').addEventListener('change', update);
  [['rgWaste', 'inWaste'], ['rgJoint', 'inJoint'], ['rgDepth', 'inDepth']].forEach(function (p) {
    ND.bindPair($(p[0]), $(p[1]), update); $(p[1]).addEventListener('input', update);
  });
  ['inDoors', 'inBagKg', 'inOwnL', 'inOwnW', 'inOwnPrice'].forEach(function (id) { $(id).addEventListener('input', update); });
  ND.onPrices(function () {
    addRoom(4, 3);
    renderPrices();
    var P = ND.prices, fr = ND.lang === 'fr', tech = P.technical.tileAdhesiveConsumption;
    var defs = [
      { key: 'adhesiveDefault', label: fr ? 'Consommation de colle (standard)' : 'Adhesive consumption (standard)', unit: 'kg/m²', step: '0.1', get: function () { return tech.default; } },
      { key: 'groutDensity', label: fr ? 'Densité du joint ciment' : 'Cement grout density', unit: '', step: '0.05', get: function () { return 1.6; } }
    ];
    tech.byTrowel.forEach(function (r) {
      defs.push({ key: 'trowel' + r.trowelMm, label: (fr ? 'Colle, spatule ' : 'Adhesive, trowel ') + r.trowelMm + ' mm', unit: 'kg/m²', step: '0.05',
        get: function () { return (r.kgPerM2[0] + r.kgPerM2[1]) / 2; } });
    });
    ND.initExpert(defs, update);
    update();
  });
})();

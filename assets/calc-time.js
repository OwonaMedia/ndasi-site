/* Tool 10 — Construction Time & Labour Calculator (Phase 3, Tool 10)
   The daily output has NO stored default — it is a mandatory input
   (Phase 3: no researched reference value exists). Wage/piece defaults
   come from the researched labour section; there is no official BTP wage
   table — SMIG is shown as the legal anchor only. */
(function () {
  'use strict';
  function round1(x) { return Math.round((x + 1e-9) * 10) / 10; }
  function money(x) { return Math.round(x + 1e-9); }

  /* inp: {mode:'day'|'piece', qty, outputPerDay, teams, team:[{count,dayRate}], pieceRate} */
  function calc(inp) {
    var qty = Math.max(0, inp.qty || 0);
    if (inp.mode === 'piece') {
      return { mode: 'piece', pieceCost: money(qty * (inp.pieceRate || 0)) };
    }
    var teamDayCost = (inp.team || []).reduce(function (s, t) { return s + (t.count || 0) * (t.dayRate || 0); }, 0);
    var persons = (inp.team || []).reduce(function (s, t) { return s + (t.count || 0); }, 0);
    var out = { mode: 'day', teamDayCost: teamDayCost, persons: persons, rawDays: null,
      displayDays: null, labourCost: null, perPersonDay: null, noOutput: false, noTeam: persons <= 0 };
    if (!(inp.outputPerDay > 0) || !(inp.teams > 0)) { out.noOutput = !(inp.outputPerDay > 0); return out; }
    var rawDays = qty / (inp.outputPerDay * inp.teams);
    out.rawDays = rawDays;
    out.displayDays = Math.ceil(rawDays * 2) / 2;
    out.labourCost = money(teamDayCost * inp.teams * rawDays);
    out.perPersonDay = persons > 0 && rawDays > 0 ? round1(qty / (persons * rawDays)) : null;
    return out;
  }
  var api = { calc: calc };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  var ND = window.NDASI_TOOLS; if (!ND) return;
  ND.calcTime = api;

  var root = document.querySelector('[data-tool="time"]');
  if (!root) return;
  var $ = function (id) { return document.getElementById(id); };
  var state = { mode: 'day' };
  var TASKS = {
    blocks: { unit: 'pcs', pieceKey: 'blockLaying' },
    formwork: { unit: 'm²', pieceKey: 'formwork' },
    plaster: { unit: 'm²', pieceKey: 'plastering' },
    own: { unit: '', pieceKey: null }
  };
  function labourDefault(key, std) {
    var v = ND.expertVal(key);
    return v != null ? v : std;
  }
  function update() {
    if (!ND.prices) return;
    var L = ND.prices.labor, fr = ND.lang === 'fr';
    var task = TASKS[$('taskSel').value];
    var inp = {
      mode: state.mode, qty: ND.clamp0($('inQty').value),
      outputPerDay: ND.clamp0($('inOutput').value),
      teams: Math.max(1, parseInt($('inTeams').value, 10) || 1),
      team: [
        { count: Math.max(0, parseInt($('inMasons').value, 10) || 0), dayRate: ND.clamp0($('inMasonRate').value) },
        { count: Math.max(0, parseInt($('inHelpers').value, 10) || 0), dayRate: ND.clamp0($('inHelperRate').value) }
      ],
      pieceRate: ND.clamp0($('inPieceRate').value)
    };
    var r = calc(inp);
    $('unitLbl').textContent = task.unit ? '(' + task.unit + ')' : '';
    $('unitLbl2').textContent = task.unit ? task.unit + '/' + (fr ? 'jour' : 'day') : '';
    if (state.mode === 'piece') {
      $('outPieceCost').textContent = ND.fmtFCFA(r.pieceCost);
    } else {
      $('outTeamCost').textContent = ND.fmtFCFA(r.teamDayCost);
      $('outDays').textContent = r.displayDays != null ? ND.fmtNum(r.displayDays, 1) + ' ' + (fr ? 'jours' : 'days') : '—';
      $('outLabour').textContent = r.labourCost != null ? ND.fmtFCFA(r.labourCost) : '—';
      $('outPerPerson').textContent = r.perPersonDay != null ? ND.fmtNum(r.perPersonDay, 1) : '—';
      $('outHint').style.display = (r.noOutput || r.noTeam) ? 'block' : 'none';
    }
    $('smigLine').textContent = (fr ? 'Repères : SMIG (salaire minimum légal) ' : 'Anchors: SMIG (legal minimum wage) ') +
      ND.fmtFCFA(L.smigMonthly.default) + '/' + (fr ? 'mois' : 'month') + ' · ' +
      (fr ? 'chef de chantier ≈ ' : 'foreman ≈ ') + ND.fmtFCFA(L.foremanMonthly.default) + '/' + (fr ? 'mois (estimation, pas de taux journalier prouvé)' : 'month (estimate, no proven day rate)');
    var total = state.mode === 'piece' ? r.pieceCost : (r.labourCost || 0);
    $('outTotal').innerHTML = ND.fmtInt(total) + ' <small>FCFA</small>';
    var lines = state.mode === 'piece' ? [
      (fr ? 'Quantité' : 'Quantity') + ': ' + ND.fmtNum(inp.qty, 1),
      (fr ? 'Coût au forfait' : 'Piece-rate cost') + ': ' + ND.fmtFCFA(r.pieceCost)
    ] : [
      (fr ? 'Durée' : 'Duration') + ': ' + (r.displayDays != null ? ND.fmtNum(r.displayDays, 1) + ' ' + (fr ? 'jours' : 'days') : '—'),
      (fr ? 'Coût de main-d\u2019œuvre' : 'Labour cost') + ': ' + (r.labourCost != null ? ND.fmtFCFA(r.labourCost) : '—')
    ];
    $('waBtn').href = ND.waLink(fr ? 'temps et main-d\u2019œuvre' : 'Time & Labour', lines, ND.fmtInt(total));
    $('prInputs').textContent = (fr ? 'Quantité ' : 'Quantity ') + inp.qty + ' · ' + state.mode;
    $('prResults').innerHTML = '<div><span>' + (fr ? 'Coût de main-d\u2019œuvre' : 'Labour cost') + '</span><b>' + ND.fmtFCFA(total) + '</b></div>';
    $('prSources').innerHTML = '';
  }
  document.querySelectorAll('[data-tmode]').forEach(function (b) {
    b.addEventListener('click', function () {
      state.mode = b.getAttribute('data-tmode');
      document.querySelectorAll('[data-tmode]').forEach(function (x) { x.classList.toggle('on', x === b); });
      $('dayInputs').style.display = state.mode === 'day' ? '' : 'none';
      $('pieceInputs').style.display = state.mode === 'piece' ? '' : 'none';
      $('dayResults').style.display = state.mode === 'day' ? '' : 'none';
      $('pieceResults').style.display = state.mode === 'piece' ? '' : 'none';
      update();
    });
  });
  $('taskSel').addEventListener('change', function () {
    var t = TASKS[this.value], L = ND.prices.labor;
    if (t.pieceKey) $('inPieceRate').value = labourDefault('piece_' + t.pieceKey, L.pieceRates[t.pieceKey].default);
    update();
  });
  ND.bindPair($('rgQty'), $('inQty'), update);
  $('inQty').addEventListener('input', update);
  $('inOutput').addEventListener('input', update);
  ['inTeams', 'inMasons', 'inMasonRate', 'inHelpers', 'inHelperRate', 'inPieceRate'].forEach(function (id) {
    $(id).addEventListener('input', update);
  });
  ND.onPrices(function () {
    var L = ND.prices.labor, fr = ND.lang === 'fr';
    $('inMasonRate').value = L.masonDay.default;
    $('inHelperRate').value = L.helperDay.default;
    $('inPieceRate').value = L.pieceRates.blockLaying.default;
    ND.initExpert([
      { key: 'masonDay', label: fr ? 'Taux journalier standard — maçon' : 'Standard day rate — mason', unit: 'FCFA', step: '100', get: function () { return L.masonDay.default; } },
      { key: 'helperDay', label: fr ? 'Taux journalier standard — aide' : 'Standard day rate — helper', unit: 'FCFA', step: '100', get: function () { return L.helperDay.default; } },
      { key: 'piece_blockLaying', label: fr ? 'Forfait standard — pose de parpaings' : 'Standard piece rate — block laying', unit: 'FCFA', step: '5', get: function () { return L.pieceRates.blockLaying.default; } },
      { key: 'piece_formwork', label: fr ? 'Forfait standard — coffrage' : 'Standard piece rate — formwork', unit: 'FCFA/m²', step: '10', get: function () { return L.pieceRates.formwork.default; } },
      { key: 'piece_plastering', label: fr ? 'Forfait standard — enduit' : 'Standard piece rate — plastering', unit: 'FCFA/m²', step: '10', get: function () { return L.pieceRates.plastering.default; } }
    ], function () {
      /* expert changes rewrite the stored defaults into the rate fields;
         a reset (no override) restores the researched defaults */
      var mv = ND.expertVal('masonDay'); $('inMasonRate').value = mv != null ? mv : L.masonDay.default;
      var hv = ND.expertVal('helperDay'); $('inHelperRate').value = hv != null ? hv : L.helperDay.default;
      var t = TASKS[$('taskSel').value];
      if (t.pieceKey) { var pv = ND.expertVal('piece_' + t.pieceKey); $('inPieceRate').value = pv != null ? pv : L.pieceRates[t.pieceKey].default; }
      update();
    });
    update();
  });
})();

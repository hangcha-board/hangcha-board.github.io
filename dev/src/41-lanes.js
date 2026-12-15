/* ───────── 판: 왼쪽 고객사 목록 + (전체 | 업체 안) + 흐름 띠 ─────────
 * 화면은 둘: 전체(ui.co = '')와 업체 안(ui.co = 업체 id). 업체 안에서는 흐름이 처음부터(끝난 단계 포함) 보임.
 * 띠: 화살표로 이어진 줄들은 같은 가로 줄에 나란히 놓음. 그래서 화살표는 칸 사이 틈에서만 짧게 그려짐.
 * 건 하나 = .crow (왼쪽 이름 칸 .cs + 오른쪽 .lanes). .lanes는 3칸 격자이고, 칸(.cell)은 상자 없이(display:contents) 줄만 격자에 올림 */
var COLS = [['in', 'wait', 'in', '내부 회신 대기'], ['me', 'me', '', '내 차례'], ['cu', 'wait', 'cu', '고객 회신 대기']];

/* 흐름 띠 바탕: 붙은 띠끼리 확 다르게 (파랑 · 초록 · 주황 · 보라 · 청록 · 분홍 · 노랑 · 회청) */
/* 흐름 띠 바탕: Radix Colors 3단계 (blue · grass · orange · plum · cyan · crimson · gold · iris). 서로 다른 색상이되 같은 밝기라 차분함 */
var BAND_COLORS = ['#3451B2', '#C2410C', '#2F7D3A', '#8E3B9B', '#A27A1E', '#B4233C', '#1F6F7A'], BAND_I = 0;
/* 줄마다 놓일 가로 줄 번호를 정함 */
function laneLayout(c, ci, full) {
  var open = { 'in': ci.inn, me: ci.me, cu: ci.cu }, doneBy = { 'in': ci.inDone, me: ci.meDone, cu: ci.cuDone };
  /* 체크한 줄은 늘 그 자리에 (끝난 것으로 안 감). 끝난 것 = 우클릭 '끝'으로 치운 줄(ended)만. 펼치면 흐름 모양 그대로 다시 보임 */
  var showEnded = !!(ui.doneOpen && ui.doneOpen[c.id]), keep = {}, rest = { 'in': [], me: [], cu: [] }, shown = [];
  ci.done.forEach(function (d) { if (!d.ended || showEnded) keep[d.id] = 1; });
  ['in', 'me', 'cu'].forEach(function (k) {
    rest[k] = doneBy[k].filter(function (d) { return d.ended; });
    shown = shown.concat(sortItems(open[k].concat(doneBy[k].filter(function (d) { return keep[d.id]; }))));   // 체크해도 순서 그대로: 끝난 줄을 칸 맨 뒤로 보내지 않음
  });
  rest.all = rest['in'].length + rest.me.length + rest.cu.length; rest.open = showEnded;
  var S = {}; shown.forEach(function (x) { S[x.id] = x; });
  var units = shown.filter(function (x) { var p = parentOf2(x); return !(p && S[p.id]); });   // 하위 일은 윗줄과 한 덩어리
  var U = {}, par = {}, P = {};
  units.forEach(function (u) { U[u.id] = u; par[u.id] = u.id; });
  var find = function (a) { var n = 0; while (par[a] !== a && n++ < 500) a = par[a]; return a; };
  units.forEach(function (u) {
    P[u.id] = predsOf(u).map(function (p) { var q = parentOf2(p); return !U[p.id] && q && U[q.id] ? q : p; }).filter(function (p, i, a) { return U[p.id] && p.id !== u.id && a.indexOf(p) === i; });   // 하위 항목에서 이은 줄은 그 윗줄 블록에 같이
    P[u.id].forEach(function (p) { var a = find(u.id), b = find(p.id); if (a !== b) par[a] = b; });
  });
  var groups = {}, order = [];
  units.forEach(function (u) { var r = find(u.id); if (!groups[r]) { groups[r] = []; order.push(r); } groups[r].push(u); });
  var minC = function (g) { return Math.min.apply(null, g.map(function (u) { return u.c || 0; })); };
  var flows = order.map(function (r) { return groups[r]; }).filter(function (g) { return g.length > 1; }).sort(function (a, b) { return minC(a) - minC(b); });
  /* 블록(흐름 띠) 쌓기: 화살표로 이어진 줄 묶음 = 한 블록, 이어진 데 없는 줄 = 한 줄짜리 블록. 모든 블록이 같은 규칙으로 자기 띠 색을 받음.
   * 블록은 자기가 쓰는 칸만 가로로 차지하고, 칸마다 비어 있는 맨 위 자리부터 채움 (다른 칸 띠 때문에 아래로 밀리지 않음) */
  var CI = { 'in': 0, me: 1, cu: 2 }, row = {}, inBand = {}, bands = [], top = [1, 1, 1];
  var singles = units.filter(function (u) { return !flows.some(function (g) { return g.indexOf(u) >= 0; }); }).map(function (u) { return [u]; });
  /* 블록 순서 = 칸 안 줄 순서(체크·잇기와 무관하게 고정). 줄을 이어도 그 블록이 다른 블록 위로 튀어 오르지 않음 */
  var rank = {}, cnt = { 'in': 0, me: 0, cu: 0 }; units.forEach(function (u) { rank[u.id] = cnt[colKey(u)]++; });
  var key = function (g) {   // 흐름의 첫 줄 자리. 띠를 통째로 끌어 정한 순서(모든 줄에 ord)가 있으면 그 값(칸을 넘어 공통)
    if (g.every(function (u) { return ordOf(u) != null; })) return Math.min.apply(null, g.map(ordOf));
    var r = g.filter(function (u) { return !P[u.id].length; }); return 1e6 + Math.min.apply(null, (r.length ? r : g).map(function (u) { return rank[u.id]; }));
  };
  flows.concat(singles).map(function (g, i) { return [key(g), i, g]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (x) { return x[2]; }).forEach(function (g) {
    var depth = {}, dep = function (u, n) {
      if (depth[u.id] != null) return depth[u.id];
      depth[u.id] = 0; if (n > 60) return 0;
      var m = 0; P[u.id].forEach(function (p) { m = Math.max(m, dep(p, n + 1) + 1); });
      return (depth[u.id] = m);
    };
    g.forEach(function (u) { dep(u, 0); });
    g.sort(function (a, b) { return depth[a.id] - depth[b.id] || (a.c || 0) - (b.c || 0); });
    var occ = {}, loc = {}, h = 0, c0 = 2, c1 = 0;
    g.forEach(function (u) {   // 앞 줄과 칸이 다르면 같은 가로 줄, 같으면(또는 자리가 찼으면) 아래 줄
      var k = colKey(u), r = 0;
      P[u.id].forEach(function (p) { if (loc[p.id] != null) r = Math.max(r, loc[p.id] + (colKey(p) === k ? 1 : 0)); });
      while (occ[r + k]) r++;
      occ[r + k] = 1; loc[u.id] = r; h = Math.max(h, r + 1); c0 = Math.min(c0, CI[k]); c1 = Math.max(c1, CI[k]);
    });
    var at = 1; for (var i = c0; i <= c1; i++) at = Math.max(at, top[i]);
    for (var j = c0; j <= c1; j++) top[j] = at + h;
    g.forEach(function (u) { row[u.id] = at + loc[u.id]; inBand[u.id] = 1; });
    bands.push({ ids: g.map(function (u) { return u.id; }), one: g.length === 1, a: at, b: at + h, c0: c0 + 1, c1: c1 + 2, color: BAND_COLORS[(BAND_I++) % BAND_COLORS.length] });
  });
  var next = Math.max.apply(null, top), nL = 0;
  return { units: units, shown: shown, row: row, inBand: inBand, bands: bands, last: next + nL, rest: rest };
}
function lanesHtml(c, ci, full) {
  var L = laneLayout(c, ci, full), live = !c.closed, LF = ui.linkFrom && IX.item[ui.linkFrom];
  var h = '<div class="lanes" data-id="' + c.id + '">';
  L.bands.forEach(function (b) { h += '<div class="band' + (b.one ? ' one' : '') + '" data-ids="' + b.ids.join(',') + '" style="grid-row:' + b.a + ' / ' + b.b + ';grid-column:' + b.c0 + ' / ' + b.c1 + ';--bb:' + b.color + '">' + (TOUCH ? '' : '<i class="bgrip" title="잡고 끌면 이 흐름(띠)을 통째로 옮겨" aria-hidden="true"></i>') + '</div>'; });
  COLS.forEach(function (d) {
    var col = d[0], side = d[1], name = d[3], WA = ' data-side="' + side + '" data-who="' + d[2] + '"';
    var adding = ui.add && ui.add.caseId === c.id && ui.add.side === side && (side === 'me' || (ui.add.who === 'in' ? 'in' : 'cu') === col);
    h += '<div class="cell c-' + col + '" data-a="addOpen" data-id="' + c.id + '"' + WA + '>';
    L.units.forEach(function (u) {
      if (colKey(u) !== col) return;
      var html = lineHtml(u, 'board');
      if (!u.parent && !subFolded(u)) L.shown.forEach(function (y) { if (y.parent === u.id && parentOf2(y)) html += lineHtml(y, 'board'); });
      if (ui.add && ui.add.parent === u.id && ui.add.caseId === c.id) html += subAddHtml();   // 하위 항목 쓰는 칸: 그 줄의 마지막 하위 바로 아래, └ 가지 자리
      h += '<div class="lu' + (L.inBand[u.id] ? ' inb' : '') + (u.ended ? ' endd' : '') + '" style="grid-row:' + L.row[u.id] + '">' + html + '</div>';
    });
    var R = L.rest;
    h += '<div class="qrow' + (adding && !ui.add.parent ? ' adding' : '') + '" style="grid-row:' + L.last + '">';
    if (adding && !ui.add.parent) h += addBoxHtml();
    else if (live && !ui.linkFrom) h += '<input type="text" class="qline" data-a="noop" data-fk="ql-' + c.id + '-' + col + '" data-case="' + c.id + '"' + WA + ' data-e="qlineSave" placeholder="여기에 입력하고 Enter" aria-label="' + name + ' 바로 쓰기">';
    if (col === 'me' && R.all) h += '<button type="button" class="dmore" data-a="doneMore" data-k="' + c.id + '">' + (R.open ? '끝난 것 접기' : '끝난 것 ' + R.all) + '</button>';
    if (LF && LF.caseId === c.id && side !== colOf(LF)) h += '<button class="lnew" data-a="linkNew"' + WA + '>+ 다음 ' + name + ' 쓰고 바로 잇기</button>';
    h += '</div></div>';
  });
  return h + '</div>';
}
/* 끌어 놓을 칸 찾기: 줄 위면 그 줄의 칸, 빈 자리면 가로 위치로 */
function cellAt(under, x) {
  if (!under || !under.closest) return null;
  var c = under.closest('.cell[data-side]'); if (c) return c;
  var g = under.closest('.lanes'); if (!g) { var row = under.closest('.bd .crow[data-id]'); g = row && row.querySelector('.lanes'); }
  if (!g) return null;
  var cells = g.querySelectorAll('.cell[data-side]'), r = g.getBoundingClientRect();
  if (window.innerWidth <= 900 || !r.width) return null;
  return cells[Math.max(0, Math.min(2, Math.floor((x - r.left) / (r.width / 3))))] || null;
}

function pmBtn(open, a, id, label) { var t = open ? label + ' 접기' : label + ' 펼치기'; return '<button type="button" class="pm" data-a="' + a + '" data-id="' + id + '" aria-expanded="' + open + '" title="' + t + '" aria-label="' + t + '">' + (open ? ICO.pmM : ICO.pmP) + '</button>'; }
function sumText(x) { return '<span class="fsum">내 차례 ' + x.me + ' · 내부 ' + x.inn + ' · 고객 ' + x.cu + '</span>'; }
function meCount(co) { var n = 0; casesOf(co.id, false).forEach(function (c) { n += caseItems(c.id).me.length; }); return n; }
function crowHtml(c, full) {
  var ci = caseItems(c.id), lot = isLot(c) && parentOf(c), kids = !isLot(c) ? lotsOfOrder(c) : [], voy = c.kind === 'voy', folded = isFolded(c), fs = folded ? sumOf([c].concat(kids)) : null;
  var nm = ui.editCase === c.id ? '<textarea rows="1" class="inp cedit autoh' + (ui.newCase === c.id ? ' cnew' : '') + '" data-fk="cedit" data-c="caseRename" data-e="caseRenameDone" data-case="' + c.id + '"' + (ui.newCase === c.id ? '' : ' placeholder="이름을 여기에 입력하고 Enter (예: PO 2412)"') + ' aria-label="이름">' + esc(c.name) + '</textarea>' : '<strong class="nm" title="' + esc(caseTitle(c)) + '">' + esc(c.name) + '</strong>';
  var tools = '';
  if (c.closed) tools = '<span class="ctools on"><button type="button" class="ctool" data-a="caseReopen" data-id="' + c.id + '">다시 열기</button></span>';
  else if (!folded) tools = '<span class="ctools">' +
    (lot ? '' : voy ? '<button type="button" class="ctool" data-a="lotAdd" data-id="' + c.id + '" title="이 건 아래에 하위 항목 한 줄 더하기">' + ICO.plus + '하위 항목 추가</button>' : '<button type="button" class="ctool" data-a="newCaseOpen" data-parent="' + c.id + '" title="이 건 아래에 하위 항목 한 줄 더하기">' + ICO.plus + '하위 항목 추가</button>') +
    '<button type="button" class="ctool" data-a="factOpen" data-case="' + c.id + '" title="메모: ETA · 품번 · 담당자 · END USER처럼 이 건에서 계속 볼 것">메모</button></span>';
  return '<div class="crow' + (ui.sel === c.id ? ' sel' : '') + (lot ? ' lotr' : '') + (folded ? ' cfold' : '') + (c.closed ? ' closed' : '') + '" data-a="select" data-id="' + c.id + '">' +
    '<div class="cs"><div class="c1">' + (kids.length || folded ? pmBtn(!folded, 'fold', c.id, voy ? '이 주문과 회차' : '이 건과 하위 건') : '') +
     nm + (folded ? '<span class="foldtag">접힘</span>' : '') + tools +
    (TOUCH || c.closed ? '' : '<button type="button" class="xdel" data-a="caseDelQuick" data-id="' + c.id + '" title="이 줄 지우기 (Ctrl+Z로 되돌리기)" aria-label="이 줄 지우기">' + ICO.trash + '</button>') + '</div>' +
    (folded ? '' : cinfoHtml(c, kids) + euHtml(c) + factsBoardHtml(c, full)) + '</div>' +
    (fs ? '<div class="fsumw" data-a="fold" data-id="' + c.id + '">' + sumText(fs) + '</div>' : lanesHtml(c, ci, full)) + '</div>';
}
/* 건 정보 두 줄: 이름 아래 회색 이름표 + 진한 값, 그 자리에서 고치기. 빈 값은 숨고 마우스 올리면 흐리게.
 * 일정(출하 → 납기 → 운송)은 하위 항목마다, 하위 항목이 없으면 건에. 장비 · 모델 · 제품번호는 건에 한 번만 */
var EQUIPS = [['chiller', '칠러'], ['scrubber', '스크러버']];
function dateShort(v) { var r = parseRdd(v); return r ? (r.month ? r.m + '월 중' : fmtMDW(r.t)) : ''; }
function cinfoHtml(c, kids) {
  var lot = isLot(c) && parentOf(c), rows = [], id = c.id;
  var F = function (f, lab, inner, empty) { return '<span class="fi' + (empty ? ' empty' : '') + '" data-f="' + f + '"><span class="fk">' + lab + '</span>' + inner + '</span>'; };
  var D = function (f, lab) { var v = c[f] || '', iso = /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : ''; return F(f, lab, '<button type="button" class="fv fdate" data-a="cinfoDate" data-id="' + id + '" data-f="' + f + '">' + (v ? esc(dateShort(v)) : '날짜') + '</button><input type="date" class="fdi" tabindex="-1" aria-label="' + lab + '" data-c="cinfoSet" data-id="' + id + '" data-f="' + f + '" value="' + iso + '">', !v); };
  var T = function (f, lab, opts) { return F(f, lab, '<span class="fseg">' + opts.map(function (o) { return '<button type="button" class="' + (c[f] === o[0] ? 'on' : '') + '" data-a="cinfoPick" data-id="' + id + '" data-f="' + f + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</span>', !c[f]); };
  var I = function (f, lab, ph) { return F(f, lab, '<input class="fv fin" data-c="cinfoSet" data-id="' + id + '" data-f="' + f + '" value="' + esc(c[f] || '') + '" placeholder="' + ph + '" aria-label="' + lab + '">', !c[f]); };
  if (!lot) rows.push(T('equip', '장비', EQUIPS) + I('model', '모델', '모델명') + I('pn', '제품번호', '제품번호'));
  if (lot || !kids.length) rows.push(D('ship', '출하') + D('date', '납기') + T('mode', '운송', [['sea', '해운'], ['air', '항공']]));
  return '<div class="cinfo">' + rows.map(function (r) { return '<div class="cir">' + r + '</div>'; }).join('') + '</div>';
}
ACT.cinfoDate = function (el) { var i = el.parentNode.querySelector('.fdi'); if (!i) return; try { i.showPicker(); } catch (x) { i.focus(); i.click(); } };
ACT.cinfoPick = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), v = el.getAttribute('data-v'); if (!c) return;
  change(function () { c[f] = c[f] === v ? '' : v; if (f === 'mode' && c.shipAuto) { c.ship = ''; autoShip(c, 'date'); } touch('cases', c); });
};
CHG.cinfoSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), v = (el.value || '').replace(/\s+/g, ' ').trim(); if (!c || (c[f] || '') === v) return;
  change(function () { c[f] = v; if (f === 'ship') c.shipAuto = 0; if (f === 'date' && c.shipAuto) { c.ship = ''; autoShip(c, 'date'); } touch('cases', c); });
};
function coToolsHtml(co) {
  var memo = (co.memo || '').trim();
  return '<button type="button" class="coadd" data-a="newCaseOpen" data-co="' + co.id + '" title="' + esc(co.name) + '에 하위 항목 추가" aria-label="' + esc(co.name) + '에 하위 항목 추가">' + ICO.plus + '하위 항목 추가</button>' +
    '<button type="button" class="comemo' + (memo ? ' has' : '') + '" data-a="coMemo" data-id="' + co.id + '" title="' + esc(memo || '이 업체 메모') + '">메모' + (memo ? '<i class="nd"></i>' : '') + '</button>';
}
function coAddBtn(co) { return '<button type="button" class="coadd" data-a="newCaseOpen" data-co="' + co.id + '" title="' + esc(co.name) + '에 하위 항목 추가">' + ICO.plus + '하위 항목 추가</button>'; }
/* 업체 안 제목 아래 정식 이름 · 담당자: 그 자리에서 바로 고치고, 다른 데 누르면 저장 */
CHG.coFieldSet = function (el) {
  var co = IX.company[el.getAttribute('data-id')], f = el.getAttribute('data-f') === 'full' ? 'full' : 'contact'; if (!co) return;
  var v = el.value.replace(/\s+/g, ' ').trim(); if (f === 'contact') v = v.split(/\s*·\s*/).filter(Boolean).join('\n');
  if ((co[f] || '') === v) return;
  change(function () { co[f] = v; touch('companies', co); });
};
function coConHtml(co) {
  var ls = (co.contact || '').split('\n').filter(Boolean);
  return '<button type="button" class="cocon' + (ls.length ? '' : ' empty') + '" data-a="coEdit" data-id="' + co.id + '" title="업체 정보 고치기">' + (ls.length ? '<span class="tx">' + esc(ls.join('  ·  ')) + '</span>' : '+ 정식 이름 · 담당자') + '</button>';
}
function railOpen(id) { return !!(ui.railOpen && ui.railOpen[id]); }
/* 업체 이름 → 작은 색 딱지(첫 글자). 같은 이름은 늘 같은 색 */
var RAIL_HUES = [221, 262, 172, 200, 334, 28, 145, 286];
function coHue(name) { var h = 0; String(name || '').split('').forEach(function (ch) { h = (h * 31 + ch.charCodeAt(0)) >>> 0; }); return RAIL_HUES[h % RAIL_HUES.length]; }
var ICO_FOLD = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fb" d="M3 7.2C3 6 4 5 5.2 5h4.1c.6 0 1.1.2 1.5.6l1.3 1.3c.4.4.9.6 1.5.6h5.2C20 7.5 21 8.5 21 9.7v7.1c0 1.2-1 2.2-2.2 2.2H5.2C4 19 3 18 3 16.8z"/><path class="ff" d="M3 10.2C3 9.5 3.5 9 4.2 9h15.6c.7 0 1.2.5 1.2 1.2v6.6c0 1.2-1 2.2-2.2 2.2H5.2C4 19 3 18 3 16.8z"/></svg>';
var ICO_FOPEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fb" d="M3 7.2C3 6 4 5 5.2 5h4.1c.6 0 1.1.2 1.5.6l1.3 1.3c.4.4.9.6 1.5.6h5.2C20 7.5 21 8.5 21 9.7V11H3z"/><path class="ff" d="M5.1 10.4c.2-.8.9-1.4 1.8-1.4h13.4c1.2 0 2.1 1.2 1.8 2.4l-1.3 5.8c-.3 1-1.1 1.8-2.2 1.8H5.2C4 19 3 18 3 16.8V12z"/></svg>';
function coInit(name) { var m = String(name || '').trim().match(/[0-9A-Za-z가-힣]/); return m ? m[0].toUpperCase() : '·'; }
var ICO_ALL = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1.3"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1.3"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1.3"/><rect x="9" y="9" width="4.5" height="4.5" rx="1.3"/></svg>';
function railHtml(cos) {
  var h = '<nav class="rail" aria-label="고객사"><button type="button" class="ri rall' + (ui.co ? '' : ' on') + '" data-a="goCo" data-id=""><span class="rbadge rb0">' + ICO_ALL + '</span><span class="tx">전체</span></button><div class="rsep" aria-hidden="true"></div>';
  cos.forEach(function (co) {
    var n = meCount(co), here = ui.co === co.id, on = here && !ui.only, op = railOpen(co.id), t = esc(co.name) + (op ? ' 접기' : ' 펼치기'), hue = coHue(co.name);
    var kids = op ? casesOf(co.id, false) : [];
    h += '<div class="rco' + (op ? ' op' : '') + (here ? ' here' : '') + '"><button type="button" class="rtw" data-a="railFold" data-id="' + co.id + '" aria-expanded="' + op + '" title="' + t + '" aria-label="' + t + '"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg></button>' +
      (railEd('co', co.id) ? '<div class="ri redit' + (on ? ' on' : '') + '"><span class="rfold">' + (op ? ICO_FOPEN : ICO_FOLD) + '</span>' + rinHtml('co', co.id, co.name) + '</div></div>' :
      '<button type="button" class="ri' + (on ? ' on' : '') + (here && ui.only ? ' par' : '') + '" data-a="goCo" data-id="' + co.id + '" title="' + esc(co.name) + ' (두 번 누르면 이름 바꾸기)"><span class="rfold" style="--h:' + hue + '">' + (op ? ICO_FOPEN : ICO_FOLD) + '</span><span class="tx">' + esc(co.name) + '</span>' + (n ? '<span class="n" title="내 차례 ' + n + '">' + n + '</span>' : '') + '</button></div>');
    if (kids.length) {   // 트리: 윗 항목 밑에 하위 항목을 한 단계씩 더 들여서, 마지막 항목에서 └ 로 끊김
      var byPar = {}, ids = {}; kids.forEach(function (c) { ids[c.id] = 1; });
      kids.forEach(function (c) { var p = parentOf(c), k = p && ids[p.id] ? p.id : ''; (byPar[k] = byPar[k] || []).push(c); });
      var tree = function (pid, d) {
        var arr = byPar[pid] || []; if (!arr.length) return '';
        return '<div class="rkids d' + d + '">' + arr.map(function (c) {
          var on = here && (ui.only === c.id || (ui.only && ui.sel === c.id && d > 1));
          return '<div class="rk">' + (railEd('case', c.id) ? '<div class="ri k redit' + (d > 1 ? ' k2' : '') + '"><i class="rdot" aria-hidden="true"></i>' + rinHtml('case', c.id, c.name) + '</div>' :
            '<button type="button" class="ri k' + (d > 1 ? ' k2' : '') + (on ? ' cur' : '') + '" data-a="goCase" data-id="' + c.id + '" title="' + esc(caseTitle(c)) + ' (두 번 누르면 이름 바꾸기)"><i class="rdot" aria-hidden="true"></i><span class="tx">' + esc(c.name) + '</span></button>') + tree(c.id, d + 1) + '</div>';
        }).join('') + '</div>';
      };
      h += tree('', 1);
    }
  });
  return h + coAddHtml() + '<div class="rsz" title="끌어서 폭 조절 (두 번 누르면 원래대로)" aria-hidden="true"></div></nav>';
}
/* 이름 그 자리 고치기: 왼쪽 목록은 두 번 누르기(또는 우클릭 · 길게 누르기), 업체 안 제목은 한 번 누르기. Enter · 바깥 클릭 저장, Esc 취소 */
function railEd(k, id) { return ui.railEdit && ui.railEdit.k === k && ui.railEdit.id === id; }
function rinHtml(k, id, v) { return '<input class="rin" data-fk="rin" data-c="nameSet" data-k="' + k + '" data-id="' + id + '" value="' + esc(v) + '" aria-label="이름 바꾸기">'; }
function railEditStart(t) {
  var b = t.closest && t.closest('.rail .ri[data-id]'); if (!b || b.classList.contains('rall')) return false;
  var k = b.getAttribute('data-a') === 'goCase' ? 'case' : 'co', id = b.getAttribute('data-id'); if (!id) return false;
  ui.railEdit = { k: k, id: id }; ui.focus = 'rin'; render();
  var el = document.querySelector('.rin'); if (el) el.select();
  return true;
}
CHG.nameSet = function (el) {
  if (el.getAttribute('data-esc')) return;
  var k = el.getAttribute('data-k'), o = k === 'case' ? IX.cs[el.getAttribute('data-id')] : IX.company[el.getAttribute('data-id')];
  var v = (el.value || '').replace(/\s+/g, ' ').trim(), wasRail = el.classList.contains('rin');
  if (wasRail) ui.railEdit = null;
  if (!o || !v || v === o.name) { if (!v) el.value = o ? o.name : ''; if (wasRail) render(); return; }
  change(function () { o.name = v; touch(k === 'case' ? 'cases' : 'companies', o); });
};
document.addEventListener('dblclick', function (e) { if (railEditStart(e.target)) e.preventDefault(); });
document.addEventListener('contextmenu', function (e) { if (e.target.closest && e.target.closest('.rail .ri[data-id]:not(.rall)') && railEditStart(e.target)) e.preventDefault(); });
document.addEventListener('focusout', function (e) { var el = e.target; if (rendering || !el.classList || !el.classList.contains('rin')) return; setTimeout(function () { if (ui.railEdit && document.activeElement !== document.querySelector('.rin')) { ui.railEdit = null; render(); } }, 0); });
/* 왼쪽 목록: 폴더처럼 여러 업체를 같이 펼침. ▸ 누르면 펼치기/접기만, 이름 누르면 들어가기(이미 들어가 있으면 펼치기/접기) */
ACT.railFold = function (el, e) {
  if (e) e.stopPropagation();
  var id = el.getAttribute('data-id'); ui.railOpen = ui.railOpen || {};
  if (ui.railOpen[id]) delete ui.railOpen[id]; else ui.railOpen[id] = 1;
  saveUi(); render();
};
/* 건 하나(와 그 아래 회차 · 하위 건) = 흰 카드 하나 */
function cardsHtml(arr, full) {
  var ids = {}, h = '', open = false; arr.forEach(function (c) { ids[c.id] = 1; });
  arr.forEach(function (c) {
    var p = parentOf(c);
    if (!(p && ids[p.id] && open)) { h += (open ? '</div>' : '') + '<div class="cgrp">'; open = true; }
    h += crowHtml(c, full);
  });
  return h + (open ? '</div>' : '');
}
function boardHtml() {
  BAND_I = 0;
  var cos = companies(); if (ui.co && !IX.company[ui.co]) ui.co = ''; if (ui.only && !(IX.cs[ui.only] && IX.cs[ui.only].companyId === ui.co)) ui.only = '';
  var full = !!ui.co, list = full ? [IX.company[ui.co]] : cos, body = '', head;
  list.forEach(function (co) {
    var cs = casesOf(co.id, false), coOpen = full || !(ui.coFold && ui.coFold[co.id]);
    body += '<section class="cog" data-co="' + co.id + '">';
    if (!full) {
      var tot = coOpen ? null : sumOf(cs);
      body += '<div class="cohr' + (coOpen ? '' : ' cofold') + '" data-id="' + co.id + '">' + pmBtn(coOpen, 'coFold', co.id, '업체') +
        '<button type="button" class="coname" data-a="goCo" data-id="' + co.id + '" title="' + esc(co.name) + ' 안으로 들어가기"><strong>' + esc(co.name) + '</strong>' + ICO_GO + '</button>' +
        coToolsHtml(co) + (TOUCH ? '' : '<button type="button" class="xdel" data-a="coDelQuick" data-id="' + co.id + '" title="업체 지우기 (Ctrl+Z로 되돌리기)" aria-label="' + esc(co.name) + ' 지우기">' + ICO.trash + '</button>') +
        (tot ? '<span class="foldtag">접힘</span>' + sumText(tot) : '') + '</div>';
    }
    if (coOpen) {
      if (full && ui.only) cs = cs.filter(function (c) { for (var x = c; x; x = parentOf(x)) if (x.id === ui.only) return true; return false; });
      var shown = cs.filter(function (c) { var p = parentOf(c); return !(p && !p.closed === !c.closed && p.companyId === co.id && isFolded(p) && ui.sel !== c.id); });
      body += cs.length ? cardsHtml(shown, full) : '<div class="cgrp none"><button type="button" class="addcase" data-a="newCaseOpen" data-co="' + co.id + '">' + ICO.plus + '하위 항목 추가</button></div>';
      if (full && !ui.only) {
        var closed = casesOf(co.id, true);
        if (closed.length) body += '<button type="button" class="closedb" data-a="toggleClosed" aria-expanded="' + !!ui.showClosed + '">끝난 건 ' + closed.length + '</button>' + (ui.showClosed ? cardsHtml(closed, full) : '');
      }
    }
    body += '</section>';
  });
  if (full) {
    var co = IX.company[ui.co], ONLY = ui.only && IX.cs[ui.only];
    head = '<div class="bhead"><div class="bcrumb"><button type="button" class="lnk" data-a="goCo" data-id="">전체</button><span aria-hidden="true">›</span>' + (ONLY ? '<button type="button" class="lnk" data-a="goCo" data-id="' + co.id + '">' + esc(co.name) + '</button><span aria-hidden="true">›</span><span>' + esc(ONLY.name) + '</span>' : '<span>' + esc(co.name) + '</span>') + '</div>' +
      (ONLY ? '<div class="btitle"><h2 class="big"><input class="bin bttl" data-c="nameSet" data-k="case" data-id="' + ONLY.id + '" value="' + esc(ONLY.name) + '" aria-label="건 이름"></h2></div></div>' :
      '<div class="btop"><div class="bname"><div class="btitle"><h2 class="big"><input class="bin bttl" data-c="nameSet" data-k="co" data-id="' + co.id + '" value="' + esc(co.name) + '" aria-label="업체 이름"></h2>' + coAddBtn(co) + '</div>' +
      '<div class="bsub"><input class="bin bfull" data-c="coFieldSet" data-f="full" data-id="' + co.id + '" value="' + esc(co.full || '') + '" placeholder="정식 이름" aria-label="정식 이름" size="' + Math.max(6, (co.full || '').length + 2) + '"><span class="bdot" aria-hidden="true">·</span>' +
      '<input class="bin bcon" data-c="coFieldSet" data-f="contact" data-id="' + co.id + '" value="' + esc((co.contact || '').split('\n').filter(Boolean).join('  ·  ')) + '" placeholder="담당자" aria-label="담당자"></div></div>' +
      '<textarea class="bmemo autoh" rows="2" data-i="coMemoIn" data-id="' + co.id + '" placeholder="업체 메모" aria-label="업체 메모">' + esc(co.memo || '') + '</textarea></div></div>');
  } else head = '<div class="bhead"><div class="btitle"><h2 class="big">전체</h2></div></div>';
  if (!cos.length) body = '<div class="empty0"><strong>아직 업체와 건이 없어.</strong><span class="mut">건 추가로 업체와 첫 건을 만들거나, 받아 둔 파일이 있으면 가져와.</span><div class="row"><button class="btn pri" data-a="caseNew">건 추가</button><button class="btn" data-a="import">파일에서 가져오기</button></div></div>';
  var colh = cos.length ? '<div class="colh" aria-hidden="true"><div></div><div class="colg"><span class="c-in">' + ICO_L + '내부 회신 대기</span><span class="c-me">내 차례</span><span class="c-cu">고객 회신 대기' + ICO_R + '</span></div></div>' : '';
  var LF = ui.linkFrom && IX.item[ui.linkFrom];
  var banner = LF ? '<div class="linkbar"><span class="cdot on"></span><span class="tx"><b>' + esc(itemText(LF)) + '</b> 다음으로 이어질 줄의 점을 눌러.</span><button class="btn md pri" data-a="linkEnd">완료</button></div>' : '';
  lastCols = 1;
  return '<main class="main board' + (LF ? ' linking' : '') + (full ? ' inco' : '') + '">' + railHtml(cos) +
    '<section class="bpane"><div class="scroll bscroll bd" data-sc="board">' + head + banner + colh + body + '<div class="bend" aria-hidden="true"></div></div></section></main>';
}
var ICO_GO = '<svg class="cgo" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>';
/* 업체 안으로 들어가기 / 전체로 나오기. 브라우저 · 폰의 뒤로 가기로도 나옴 (주소는 안 바꿈) */
ACT.goCo = function (el, e) {
  if (e) e.stopPropagation();
  if (e && e.detail > 1 && el.closest('.rail')) return;   // 두 번 누르기 = 이름 바꾸기, 열고 닫기는 한 번만
  var id = el.getAttribute('data-id') || ''; if (id && !IX.company[id]) id = '';
  if ((ui.co || '') === id) {
    if (id && ui.only) { ui.only = ''; ui.sel = ''; ui.railOpen = ui.railOpen || {}; ui.railOpen[id] = 1; saveUi(); render(); }
    else if (id) ACT.railFold(el);
    return;
  }
  if (id) { ui.railOpen = ui.railOpen || {}; ui.railOpen[id] = 1; saveUi(); }
  closeFloat(); ui.co = id; ui.only = ''; ui.sel = ''; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = '';
  try { if (id) history.pushState({ hcCo: id }, ''); else history.replaceState({ hcCo: '' }, ''); } catch (x) {}
  render();
  var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};
window.addEventListener('popstate', function (e) {
  if (!mode) return;
  var id = (e.state && e.state.hcCo) || ''; ui.co = IX.company[id] ? id : ''; ui.only = (e.state && e.state.hcOnly && IX.cs[e.state.hcOnly]) ? e.state.hcOnly : '';
  closeFloat(); ui.sel = ''; ui.add = null; if (typing()) pendingRender = true; else render();
});
ACT.toggleClosed = function () { ui.showClosed = !ui.showClosed; render(); };
ACT.caseReopen = function (el, e) { if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')]; if (c) change(function () { c.closed = false; touch('cases', c); }, '다시 열었어: ' + c.name); };

/* 왼쪽 목록도 끌어서 순서 바꾸기: 업체 폴더끼리, 같은 업체 안 건끼리 */
var rdg = null, railJustDragged = 0;
document.addEventListener('mousedown', function (e) {
  if (e.button !== 0 || TOUCH || !e.target.closest) return;
  var b = e.target.closest('.rail .rco, .rail .ri.k'); if (!b || e.target.closest('.rtw,.rin')) return;
  var co = b.classList.contains('rco'), id = co ? b.querySelector('[data-a="goCo"]').getAttribute('data-id') : b.getAttribute('data-id');
  rdg = { el: b, co: co, id: id, x: e.clientX, y: e.clientY, on: false };
});
function railSibs() {
  if (rdg.co) return [].slice.call(document.querySelectorAll('.rail .rco'));
  var c = IX.cs[rdg.id], ids = {}; if (!c) return [];
  caseSibs(c).forEach(function (x) { ids[x.id] = 1; });
  return [].filter.call(document.querySelectorAll('.rail .ri.k'), function (x) { return ids[x.getAttribute('data-id')]; });
}
document.addEventListener('mousemove', function (e) {
  if (!rdg) return;
  if (!(e.buttons & 1)) { rdgStop(); return; }
  var z = window.ZM || 1;
  if (!rdg.on) {
    if (Math.abs(e.clientY - rdg.y) + Math.abs(e.clientX - rdg.x) < 5) return;
    rdg.on = true; document.documentElement.classList.add('dragging');
    var blk = rdg.co ? rdg.el : (rdg.el.closest('.rk') || rdg.el); rdg.blk = blk;
    var r0 = blk.getBoundingClientRect(); rdg.r0 = r0; rdg.gy = rdg.y - r0.top; rdg.gx = rdg.x - r0.left;
    var g = dgEl('rghost', 'rghost', ''); g.appendChild(blk.cloneNode(true)); g.style.width = r0.width / z + 'px';
    rdg.sibs = railSibs().map(function (x) { var b = rdg.co ? x : (x.closest('.rk') || x), r = b.getBoundingClientRect(); return { el: x, blk: b, top: r.top, h: r.height, mid: r.top + r.height / 2 }; });
    rdg.i0 = rdg.sibs.map(function (sb) { return sb.el; }).indexOf(rdg.el);
    var nx = rdg.co && rdg.el.nextElementSibling; rdg.extra = nx && nx.classList.contains('rkids') ? nx : null;   // 펼친 업체는 아래 건 목록까지 같이
    rdg.hh = r0.height + (rdg.extra ? rdg.extra.getBoundingClientRect().height : 0) + 2 * z;
    blk.classList.add('rdsrc'); if (rdg.extra) rdg.extra.classList.add('rdsrc');
  }
  e.preventDefault();
  var g2 = document.getElementById('rghost'); if (g2) { g2.style.left = (e.clientX - rdg.gx) / z + 'px'; g2.style.top = (e.clientY - rdg.gy) / z + 'px'; }
  var cy = e.clientY - rdg.gy + rdg.r0.height / 2, down = null, up = null;
  rdg.sibs.forEach(function (sb, k) {
    if (k === rdg.i0) return;
    var d = 0;
    if (k < rdg.i0 && cy < sb.mid) { d = rdg.hh; if (!down || sb.top < down.top) down = sb; }
    if (k > rdg.i0 && cy > sb.mid) { d = -rdg.hh; if (!up || sb.top > up.top) up = sb; }
    var nx2 = rdg.co && sb.blk.nextElementSibling, els = [sb.blk].concat(nx2 && nx2.classList.contains('rkids') ? [nx2] : []);
    els.forEach(function (x) { x.style.transform = d ? 'translateY(' + d / z + 'px)' : ''; });
  });
  rdg.at = down ? { el: down.el, pos: 'before' } : up ? { el: up.el, pos: 'after' } : null;
});
function rdgStop() {
  [].forEach.call(document.querySelectorAll('.rail [style*="translateY"]'), function (x) { x.style.transform = ''; });
  [].forEach.call(document.querySelectorAll('.rail .rdsrc'), function (x) { x.classList.remove('rdsrc'); });
  var g = document.getElementById('rghost'); if (g) g.remove();
  document.documentElement.classList.remove('dragging'); rdg = null;
}
document.addEventListener('mouseup', function () {
  if (!rdg) return;
  var r = rdg; rdgStop(); if (!r.on) return;
  railJustDragged = Date.now();
  if (!r.at) return;
  var tid = r.co ? r.at.el.querySelector('[data-a="goCo"]').getAttribute('data-id') : r.at.el.getAttribute('data-id');
  if (r.co) {
    var list = companies().filter(function (x) { return x.id !== r.id; }), t = IX.company[tid], me = IX.company[r.id], i = list.indexOf(t); if (!me || i < 0) return;
    list.splice(r.at.pos === 'after' ? i + 1 : i, 0, me);
    change(function () { list.forEach(function (x, k) { if (x.order !== k + 1) { x.order = k + 1; touch('companies', x); } }); });
  } else caseDrop({ id: tid, pos: r.at.pos, dr: r.id });
});
document.addEventListener('click', function (e) { if (Date.now() - railJustDragged < 300 && e.target.closest && e.target.closest('.rail')) { e.preventDefault(); e.stopPropagation(); } }, true);

/* 왼쪽 목록 폭: 오른쪽 경계를 잡아 좌우로. 이 기기에 기억 */
function applyRailW() { var w = +lsGet('hc_railw', 0); if (w) document.documentElement.style.setProperty('--rail-w', w + 'px'); else document.documentElement.style.removeProperty('--rail-w'); }
applyRailW();
var rsz = null;
document.addEventListener('mousedown', function (e) { if (e.button !== 0 || !e.target.closest || !e.target.closest('.rsz')) return; e.preventDefault(); var r = document.querySelector('.rail').getBoundingClientRect(); rsz = { x: e.clientX, w: r.width / (window.ZM || 1) }; document.documentElement.classList.add('resizing'); });
document.addEventListener('mousemove', function (e) { if (!rsz) return; e.preventDefault(); var w = Math.round(Math.max(160, Math.min(480, rsz.w + (e.clientX - rsz.x) / (window.ZM || 1)))); rsz.cur = w; document.documentElement.style.setProperty('--rail-w', w + 'px'); });
document.addEventListener('mouseup', function () { if (!rsz) return; if (rsz.cur) lsSet('hc_railw', rsz.cur); rsz = null; document.documentElement.classList.remove('resizing'); railJustDragged = Date.now(); });
document.addEventListener('dblclick', function (e) { if (e.target.closest && e.target.closest('.rsz')) { lsDel('hc_railw'); applyRailW(); } });

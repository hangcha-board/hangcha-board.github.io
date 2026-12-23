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
  /* 하위 항목(빌드 69: 어느 줄 밑에든, 몇 단계든). up = 보이는 윗줄. 윗줄과 같은 칸이면 윗줄 덩어리 안에 └ 로 들여 그리고(nested),
   * 다른 칸이면 자기 칸에 따로 서되(unit) 윗줄과 같은 블록 · 같은 가로 줄에 놓음 */
  var up = {}, nested = {};
  shown.forEach(function (x) { var p = parentOf2(x); if (p && S[p.id]) { up[x.id] = p; if (colKey(p) === colKey(x)) nested[x.id] = 1; } });
  var rootOf = function (x) { var n = 0; while (nested[x.id] && n++ < 40) x = up[x.id]; return x; };
  var units = shown.filter(function (x) { return !nested[x.id]; });
  /* 다른 칸에 하위 항목을 쓰는 중이면: 저장됐을 때 놓일 바로 그 자리에 쓰는 칸 */
  var A = ui.add, AP = A && A.parent && A.caseId === c.id ? S[A.parent] : null;
  if (AP) { var acol = A.side === 'me' ? 'me' : A.who === 'in' ? 'in' : 'cu'; if (colKey(AP) !== acol) { var fk = { id: '__subadd', fake: 1, caseId: c.id, side: A.side, who: A.who, parent: AP.id, text: '', c: 9e15 }; units.push(fk); up[fk.id] = AP; } }
  var U = {}, par = {}, P = {}, mem = {};
  units.forEach(function (u) { U[u.id] = u; par[u.id] = u.id; mem[u.id] = [u]; });
  shown.forEach(function (x) { if (nested[x.id]) { var r = rootOf(x); if (mem[r.id]) mem[r.id].push(x); } });
  var find = function (a) { var n = 0; while (par[a] !== a && n++ < 500) a = par[a]; return a; };
  units.forEach(function (u) {
    var ps = [];
    mem[u.id].forEach(function (m) { if (!m.fake) predsOf(m).forEach(function (p) { if (S[p.id]) ps.push(rootOf(p)); }); });   // 덩어리 안 하위 항목에 이어진 줄도 같은 블록에
    if (up[u.id]) ps.push(rootOf(up[u.id]));                                                                                    // 다른 칸의 윗줄
    P[u.id] = ps.filter(function (p, i, a) { return U[p.id] && p.id !== u.id && a.indexOf(p) === i; });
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
    var real = g.filter(function (u) { return !u.fake; });
    if (real.length) bands.push({ ids: real.map(function (u) { return u.id; }), one: real.length === 1, a: at, b: at + h, c0: c0 + 1, c1: c1 + 2, color: BAND_COLORS[(BAND_I++) % BAND_COLORS.length] });
  });
  var next = Math.max.apply(null, top), nL = 0;
  return { units: units, shown: shown, row: row, inBand: inBand, bands: bands, last: next + nL, tops: top.slice(), rest: rest, up: up, nested: nested };   // tops: 칸마다 비어 있는 첫 가로 줄 = 새 줄 입력칸 자리
}
/* ── 칸 폭 = 내용만큼 (12/18 저녁 사용자 3440 와이드: "좌우 여백 너무 많아. 지금 폭은 최대로, 시작은 훨씬 작게") ──
 * 세 칸(내부 · 내 차례 · 고객) 폭 = 모든 PO 줄에서 그 칸의 가장 긴 줄 길이, 단 예전 폭(판을 셋으로 나눈 폭)을 넘지 않음. 카드 · 칸 머리도 그 합만큼만.
 * 줄마다 따로인 격자라 한 번 재서(.lmeas: 칸 = max-content) 같은 값을 모두에 넣음(.lfit + --lw1~3). PO 정보가 옆에 있는 넓은 배치에서만(좁으면 그대로) */
function laneFit() {
  if (SJ || TOUCH || typeof document === 'undefined') return;
  var bd = document.querySelector('.main.board .bscroll.bd'); if (!bd) return;
  bd.classList.remove('lfit', 'lmeas');
  var L = [].slice.call(bd.querySelectorAll('.crow > .lanes')); if (!L.length) return;
  var row = L[0].parentNode, rc = getComputedStyle(row).gridTemplateColumns.split(' ');
  if (rc.length !== 2) return;   // PO 정보가 위로 올라간 좁은 배치
  var cap = getComputedStyle(L[0]).gridTemplateColumns.split(' ').map(parseFloat);
  if (cap.length !== 3) return;
  bd.classList.add('lmeas');
  var mx = [0, 0, 0];
  L.forEach(function (el) { getComputedStyle(el).gridTemplateColumns.split(' ').map(parseFloat).forEach(function (w, i) { if (i < 3 && w > mx[i]) mx[i] = w; }); });
  bd.classList.remove('lmeas');
  var W = mx.map(function (m, i) { return Math.ceil(Math.min(cap[i], Math.max(m, Math.min(cap[i], 190)))); });
  if (W[0] + W[1] + W[2] >= cap[0] + cap[1] + cap[2] - 1) return;   // 이미 꽉 참 = 예전 그대로
  W.forEach(function (w, i) { bd.style.setProperty('--lw' + (i + 1), w + 'px'); });
  bd.classList.add('lfit');
}
if (!SJ && typeof window !== 'undefined') window.addEventListener('resize', function () { laneFit(); if (typeof drawLinks === 'function') drawLinks(); });
function lanesHtml(c, ci, full) {
  if (SJ) return sjLanesHtml(c, ci, full);
  var L = laneLayout(c, ci, full), live = !c.closed, LF = ui.linkFrom && IX.item[ui.linkFrom];
  var h = '<div class="lanes" data-id="' + c.id + '">';
  /* 칸 홈: 줄이 있는 칸만, 그 칸의 첫 줄부터 마지막 줄까지만 옅은 면으로 감쌈. 빈 칸은 흰 종이 그대로(빈 회색 상자를 그리지 않음) */
  /* 홈 모양: 첫 줄 ~ 마지막 줄 바로 앞까지는 격자 조각(.well), 마지막 줄은 그 줄 자신(.lu.wl)이 자기 키만큼만 칠함 → 옆 칸 줄이 길어도 홈이 헛되이 늘어나지 않음 */
  var WI = { 'in': 0, me: 1, cu: 2 }, W = [null, null, null], WL = {};
  L.units.forEach(function (u) { var i = WI[colKey(u)], r = L.row[u.id]; if (i == null || r == null) return; if (!W[i]) W[i] = [r, r, u.id]; else { W[i][0] = Math.min(W[i][0], r); if (r >= W[i][1]) { W[i][1] = r; W[i][2] = u.id; } } });
  W.forEach(function (w, i) { if (!w) return; WL[w[2]] = w[0] === w[1] ? ' wl w1' : ' wl'; if (w[1] > w[0]) h += '<i class="well" aria-hidden="true" style="grid-column:' + (i + 1) + ';grid-row:' + w[0] + ' / ' + w[1] + '"></i>'; });
  L.bands.forEach(function (b) { h += '<div class="band' + (b.one ? ' one' : '') + '" data-ids="' + b.ids.join(',') + '" style="grid-row:' + b.a + ' / ' + b.b + ';grid-column:' + b.c0 + ' / ' + b.c1 + ';--bb:' + b.color + '">' + (TOUCH ? '' : '<i class="bgrip" title="잡고 끌면 이 흐름(띠)을 통째로 옮겨" aria-hidden="true"></i>') + '</div>'; });
  COLS.forEach(function (d) {
    var col = d[0], side = d[1], name = d[3], WA = ' data-side="' + side + '" data-who="' + d[2] + '"';
    var adding = ui.add && ui.add.caseId === c.id && ui.add.side === side && (side === 'me' || (ui.add.who === 'in' ? 'in' : 'cu') === col);
    h += '<div class="cell c-' + col + '" data-a="addOpen" data-id="' + c.id + '"' + WA + '>';
    L.units.forEach(function (u) {
      if (colKey(u) !== col) return;
      /* 줄 + 그 밑에 들여 그리는 하위 항목(몇 단계든). 하위 항목 쓰는 칸: 누른 줄의 마지막 하위 바로 아래, └ 가지 자리 */
      var tree = function (x, d) {
        var t = lineHtml(x, 'board', { d: d, tie: !d && L.up[x.id] ? L.up[x.id] : null });
        L.shown.forEach(function (y) { if (L.nested[y.id] && L.up[y.id].id === x.id) t += tree(y, d + 1); });
        if (ui.add && ui.add.parent === x.id && ui.add.caseId === c.id && !L.row.__subadd) t += subAddHtml(d + 1);
        return t;
      };
      var html = u.fake ? subAddHtml(0, L.up[u.id]) : tree(u, 0);
      h += '<div class="lu' + (L.inBand[u.id] ? ' inb' : '') + (u.ended ? ' endd' : '') + (u.fake ? ' luadd' : '') + (WL[u.id] || '') + '" style="grid-row:' + L.row[u.id] + '">' + html + '</div>';
    });
    var R = L.rest;
    h += '<div class="qrow' + (adding && !ui.add.parent ? ' adding' : '') + '" style="grid-row:' + L.tops[{ 'in': 0, me: 1, cu: 2 }[col]] + '">';   // 새 줄 입력칸 = 그 칸 마지막 블록 바로 아래 (칸마다 따로)
    if (adding && !ui.add.parent) h += addBoxHtml();
    else if (live && !ui.linkFrom) h += '<span class="qlw"><textarea rows="1" class="qline autoh" data-a="noop" data-fk="ql-' + c.id + '-' + col + '" data-case="' + c.id + '"' + WA + ' data-e="qlineSave" data-nl="1" placeholder="여기에 입력하세요" aria-label="' + name + ' 바로 쓰기"></textarea>' + tplBtnHtml(c, 'ql-' + c.id + '-' + col) + '</span>';   // 모듈 틀 단추는 쓰는 칸 오른쪽 끝(옆 "끝난 것 n" 단추를 안 덮게 칸과 한 상자)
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
  if (winW() <= 900 || !r.width) return null;
  return cells[Math.max(0, Math.min(2, Math.floor((x - r.left) / (r.width / 3))))] || null;
}

function pmBtn(open, a, id, label) { var t = open ? label + ' 접기' : label + ' 펼치기'; return '<button type="button" class="pm" data-a="' + a + '" data-id="' + id + '" aria-expanded="' + open + '" title="' + t + '" aria-label="' + t + '">' + (open ? ICO.pmM : ICO.pmP) + '</button>'; }
function sumText(x) { return '<span class="fsum">내 차례 ' + x.me + ' · 내부 ' + x.inn + ' · 고객 ' + x.cu + '</span>'; }
/* 왼쪽 목록 숫자 = 체크 안 된 줄 수. 칸(내부 · 내 차례 · 고객) · 하위 줄 상관없이 전부 세고, 체크하면 하나 줆 (사용자 12/15).
 * 1차 · 2차 = 자기 줄, PO = 자기 줄 + 그 아래 항차 숫자의 합, 업체 = PO 숫자의 합 */
function openOwn(c) { if (SJ) return sjOpenOwn(c); var n = 0; itemsOf(c.id).forEach(function (it) { if (showSide(it) !== 'done') n++; }); return n; }
function openTree(cases) {
  var ids = {}, kidsOf = {}, tot = {}, all = 0;
  cases.forEach(function (c) { ids[c.id] = 1; });
  cases.forEach(function (c) { var p = parentOf(c), k = p && ids[p.id] ? p.id : ''; (kidsOf[k] = kidsOf[k] || []).push(c); });
  var sum = function (c) { if (tot[c.id] != null) return tot[c.id]; var n = openOwn(c); tot[c.id] = 0; (kidsOf[c.id] || []).forEach(function (k) { n += sum(k); }); return (tot[c.id] = n); };
  (kidsOf[''] || []).forEach(function (c) { all += sum(c); });
  return { tot: tot, all: all };
}
function openCount(co) { return openTree(casesOf(co.id, false)).all; }
/* 고정 메모: '메모'를 누르면 떠 있는 상자 대신 그 자리(정보 칸 아래)가 바로 고치는 줄로 바뀜 */
function factsSpot(c, full) { return ui.pop && ui.pop.type === 'fact' && ui.pop.caseId === c.id ? '<div class="factin" data-a="noop">' + factsEditHtml(c, 'p') + '</div>' : factsBoardHtml(c, full); }
function railNum(n) { n = n || 0; return '<span class="n' + (n ? '' : ' z') + '" title="지금 할 줄 ' + n + '개">' + n + '</span>'; }   // 0도 같은 자리에(숫자 열 고정), 흐리게
function crowHtml(c, full) {
  if (SJ) return sjCrowHtml(c, full);   // 신규 수주: 머리 한 줄 + 이슈 묶음 (44-sjboard.js)
  var ci = caseItems(c.id), lot = isLot(c) && parentOf(c), kids = !isLot(c) ? lotsOfOrder(c) : [], voy = c.kind === 'voy', folded = isFolded(c), fs = folded ? sumOf([c].concat(kids)) : null;
  var nm = ui.editCase === c.id ? '<textarea rows="1" class="inp cedit autoh' + (ui.newCase === c.id ? ' cnew' : '') + '" data-fk="cedit" data-c="caseRename" data-e="caseRenameDone" data-case="' + c.id + '"' + (ui.newCase === c.id ? '' : ' placeholder="' + (SJ ? '이름을 여기에 입력하세요' : '이름을 여기에 입력하세요') + '"') + ' aria-label="이름">' + esc(c.name) + '</textarea>' : '<strong class="nm" title="' + esc(caseTitle(c)) + '">' + esc(c.name) + '</strong>';
  var tools = '';
  if (c.closed) tools = '<span class="ctools on"><button type="button" class="ctool" data-a="caseReopen" data-id="' + c.id + '">다시 열기</button></span>';
  else if (!folded) tools = '<span class="ctools">' +
    (lot ? '' : voy ? '<button type="button" class="ctool" data-a="lotAdd" data-id="' + c.id + '" title="이 PO 아래에 항차 한 줄 더하기">' + ICO.plus + '항차 추가</button>' : '<button type="button" class="ctool" data-a="newCaseOpen" data-parent="' + c.id + '" title="이 PO 아래에 항차 한 줄 더하기">' + ICO.plus + '항차 추가</button>') +
    '<button type="button" class="ctool" data-a="factOpen" data-case="' + c.id + '" title="메모: ETA · 코드 · 담당자 · END USER처럼 이 PO에서 계속 볼 것">메모</button>' +
    (isMini(c) ? '<button type="button" class="ctool" data-a="goMini" title="이 PO는 간단히 보기(작은 카드)에 있어. 누르면 그 화면으로">간단히 보기로</button>' : '') + '</span>';
  var del = TOUCH || c.closed ? '' : '<button type="button" class="xdel" data-a="caseDelQuick" data-id="' + c.id + '" title="삭제하기 (Ctrl+Z로 되돌리기 · 삭제한 것에 7일 보관)" aria-label="삭제하기">' + ICO.x + '</button>';
  var info = !folded && hasInfo(c), cs;
  var ltools = c.closed ? '' : '<button type="button" class="ctool ic" data-a="factOpen" data-case="' + c.id + '" title="메모: ETA · 담당자처럼 이 줄에서 계속 볼 것" aria-label="메모">' + ICO.memo + '</button>' + del;
  var ud = urgDot(urgOfCase(c), lot ? 'lnode' : 'nmd', 'case', c.id, c.closed);
  if (lot) cs = '<div class="cs lcs">' + ud + (info ? lotInfoHtml(c, nm, ltools, c.closed ? tools : '') : '<div class="c1">' + nm + tools + del + '</div>') + euHtml(c) + factsSpot(c, full) + '</div>';
  else cs = '<div class="cs"><div class="c1">' + (kids.length || folded ? pmBtn(!folded, 'fold', c.id, '이 PO와 항차') : '') +
    nm + ud + (folded ? '<span class="foldtag">접힘</span>' : '') + tools + del + '</div>' +
    (info ? orderInfoHtml(c, kids) : '') + (folded ? '' : euHtml(c) + factsSpot(c, full)) + '</div>';
  return '<div class="crow' + (ui.sel === c.id ? ' sel' : '') + (lot ? ' lotr' : '') + (folded ? ' cfold' : '') + (c.closed ? ' closed' : '') + '" data-a="select" data-id="' + c.id + '">' + cs +
    (fs ? '<div class="fsumw" data-a="fold" data-id="' + c.id + '">' + sumText(fs) + '</div>' : lanesHtml(c, ci, full)) + '</div>';
}

/* ───────── 빌드 62: PO · 항차 정보 = 이름표 붙은 고정 칸 ─────────
 * 모든 칸 = 작은 회색 이름표 + 진한 값. 비어 있으면 같은 자리에 "—" + 점선 밑줄(눌러서 쓰는 칸).
 * 칸 자리 · 크기는 보기 · 고치기 · 마우스 올림 모두 같음(마우스를 올리면 값 바탕색만 바뀜). 1차 · 2차 줄끼리 열이 맞음.
 * PO: 이름 / PO 번호 · 장비 · 총 대수 · 조건 / (DAP만) 도착지 · 해운 · 항공 / (항차가 없으면) 모델 · 코드 / 출하 · 도착 · 운송
 * 1차 · 2차: 이름 | 모델 · 대수 · 코드 / 출하 · 도착 · 운송 */
var EQUIPS = [['chiller', '칠러'], ['scrubber', '스크러버']], SHIPMODES = [['sea', '해운'], ['air', '항공']];
function hasInfo(c) { var o = orderOf(c); return !!o && (o.kind === 'voy' || o.kind === 'past'); }
/* PO 전 = 새로 만든 PO(kind voy)의 PO 번호 칸이 비어 있음. 빌드 57 전에 만든 PO는 PO 번호 칸이 없어서(undefined) 딱지를 안 붙임 */
/* 이름에 PO 번호가 있으면(예: "PO 2407") 그게 PO 번호: PO 번호 칸이 비어도 "PO 전"이 아님 */
function namePo(n) { var m = String(n || '').match(/(?:^|[^A-Za-z])P\.?\s?O\.?\s*[-#:]?\s*(\d{3,})/i); return m ? 'PO' + m[1] : ''; }
function poVal(c) { return (c && (c.po || namePo(c.name))) || ''; }
function isPre(c) { return !SJ && !!c && !isLot(c) && c.kind === 'voy' && c.po === '' && !namePo(c.name) && !c.closed; }
var DASH = SJ ? '<span class="iph unk">미확인</span>' : '<span class="iph">—</span>';   // 수주: 빈 정보 칸 = 빨간 "미확인"(사용자 12/17)
function fx(c, f, lab, cls, v, ph) {   // 글자처럼 보이는 입력칸(칸 크기 고정). 비면 "—"
  v = v != null ? v : c[f] || '';
  return '<input class="fx' + (cls ? ' ' + cls : '') + (SJ && !ph ? ' unk' : '') + '" data-c="cinfoSet" data-id="' + c.id + '" data-f="' + f + '" value="' + esc(v) + '" placeholder="' + esc(ph || (SJ ? '미확인' : '—')) + '" aria-label="' + String(lab).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ') + '" spellcheck="false" autocomplete="off"' + (f === 'model' ? ' list="hcModels"' : '') + '>';
}
/* 칸 하나 = 이름표 + 값. empty면 점선 밑줄 */
function fc(f, lab, inner, empty, cls) { return '<span class="ifc' + (empty ? ' empty' : '') + (cls ? ' ' + cls : '') + '" data-f="' + f + '"><span class="ifl">' + lab + '</span>' + inner + '</span>'; }
function ftext(c, f, lab, cls, v) { v = v != null ? v : c[f] || ''; return fc(f, lab, fx(c, f, lab, cls, v), !v); }
function fnum(c, f, lab, unit, v, ph) {   // 숫자 + 단위(대 · 일): 단위는 값 바로 뒤
  v = v != null ? v : c[f] || '';
  return fc(f, lab, '<span class="ifv">' + fx(c, f, lab, 'n', v, ph) + '<span class="u">' + unit + '</span></span>', !v);
}
/* 고르는 칸(장비 · 조건 · 운송): 그 자리에서 누를 때마다 다음 값으로 (칠러 → 스크러버 → — → 칠러). 목록 상자 안 띄움 */
function fseg(c, f, lab, opts) {
  var v = c[f] || ''; if (SJ && f === 'stage') v = sjStageKey(v);
  var on = opts.filter(function (o) { return o[0] === v; })[0];
  var tip = lab + ': 누를 때마다 ' + opts.map(function (o) { return o[1]; }).join(' → ') + ' → 비움';
  return fc(f, lab, '<button type="button" class="fsv" data-a="segNext" data-id="' + c.id + '" data-f="' + f + '" title="' + tip + '" aria-label="' + lab + '">' + (on ? esc(on[1]) : DASH) + '</button>', !on, 'fsw');
}
/* 날짜: "출하 3/2 화". 약속 날짜(FCA 출하 · DAP 도착)만 굵게. 출하일 요일이 주말 · 공휴일이면 요일만 빨강. 비어 있는 출하일은 '늦어도 M/D'(회색, 저장 안 된 값) */
function fdate(c, f, lab, key) {
  var v = f === 'ship' ? shipVal(c) : c[f] || '', r = parseRdd(v), hint = f === 'ship' && !v ? latestShip(c) : '', late = f === 'ship' && v ? shipLate(c) : null;
  var show = function (val, isHint) {
    var q = parseRdd(val); if (!q) return '';
    if (q.month) return (SJ ? new Date(q.t).getFullYear() + '년 ' : '') + q.m + '월 중';
    var d = new Date(q.t), off = f === 'ship' ? dayOff(val) : '';
    return (isHint ? '<em>늦어도</em>' : '') + (SJ ? fmtYMD(q.t) : (d.getMonth() + 1) + '/' + d.getDate()) + ' <span class="wd' + (off ? ' off" title="' + esc(off) : '') + '">' + WD[d.getDay()] + '</span>';
  };
  var txt = r ? show(v) : hint ? show(hint, 1) : '';
  var tip = late ? ' title="' + modeName(c.mode) + ' ' + late.lead + '일이면 도착 ' + esc(fmtMDW(parseRdd(late.exp).t)) + ' · ' + late.days + '일 늦음"' : hint ? ' title="DAP: 도착일 − 운송 일수. 실제 출하일을 넣으면 바뀜"' : '';
  if (ui.dateEdit === c.id + '|' + f) return fc(f, lab, '<input class="fx dt" data-c="cinfoSet" data-id="' + c.id + '" data-f="' + f + '" value="' + esc(dateInText(v, now())) + '" placeholder="날짜" aria-label="' + lab + ' 날짜" spellcheck="false" autocomplete="off">', !r, 'fdate' + (key ? ' key' : ''));
  return fc(f, lab, '<button type="button" class="fdv' + (key && r ? ' key' : '') + (hint ? ' hint' : '') + (late ? ' late' : '') + '" data-a="cinfoDate" data-id="' + c.id + '" data-f="' + f + '"' + (tip || ' title="눌러서 날짜 쓰기"') + '>' + (txt || DASH) + '</button>', !r, 'fdate' + (key ? ' key' : ''));
}
/* 날짜 칸 셋: 출하 · 도착 · 운송 (FCA는 출하, DAP는 도착이 고객 약속) */
function dateCells(c) { var pk = promiseKey(c); return fdate(c, 'ship', '출하', pk === 'ship') + fdate(c, 'date', '도착', pk === 'date') + fseg(c, 'mode', '운송', SHIPMODES); }
/* 항차 이름이 이름 칸(36px)보다 길면(예: "PO 2408 (…)") 이름을 한 줄 다 쓰고 칸들은 그 아래로. 이름 고치는 중에도 */
function nameLong(n) { var w = 0; String(n || '').split('').forEach(function (ch) { w += /[ᄀ-ᇿ㄰-㆏가-힯一-鿿]/.test(ch) ? 15 : 8.5; }); return w > 38; }
function lotInfoHtml(c, nm, tools, closedTools) {
  if (SJ) return sjLotInfoHtml(c, nm, tools, closedTools);
  var lname = nameLong(c.name) || ui.editCase === c.id, qb = qtyBare(c.qty);
  var r1 = ftext(c, 'model', '모델', 'md', lotVal(c, 'model')) + fnum(c, 'qty', '대수', '대', qb) + ftext(c, 'pn', '코드', 'pn', lotVal(c, 'pn'));
  var tl = '<span class="ltools">' + tools + '</span>';
  return '<div class="ifo lg' + (lname ? ' lname' : '') + '"><div class="lno">' + nm + '</div>' +
    r1 + dateCells(c) + tl + (closedTools ? '<div class="lclosed">' + closedTools + '</div>' : '') + '</div>';   // 도구(메모 · ✕)는 늘 맨 오른쪽 열 (40-board.css .lg>.ltools)
}
function orderInfoHtml(c, kids) {
  if (SJ) return sjOrderInfoHtml(c, kids);
  var pre = isPre(c), dap = termOf(c) === 'DAP', qt = kids.length ? orderQtyText(c) : '', qb = qtyBare(c.qty);
  var po = pre && ui.poEdit !== c.id ? fc('po', 'PO 번호', '<button type="button" class="pretag" data-a="poEdit" data-id="' + c.id + '" title="PO 번호를 넣으면 풀려">PO 전</button>', false, 'pre')
    : ftext(c, 'po', 'PO 번호', 'pon', poVal(c));
  var qty = kids.length ? fc('qty', '총 대수', '<span class="ifs" title="1차 · 2차 대수 합계">' + (qt ? esc(qt) : DASH) + '</span>', false, 'ro') : fnum(c, 'qty', '총 대수', '대', qb);
  var h = '<div class="ifo og"><div class="m1">' + po + fseg(c, 'equip', '장비', EQUIPS) + qty + fseg(c, 'term', '조건', TERMS) + '</div>';
  if (dap) h += '<div class="m2">' + ftext(c, 'dest', '도착지', 'ds') +
    fnum(c, 'leadSea', '해운', '일', c.leadSea, String(meta().leadSea || '') || '—') + fnum(c, 'leadAir', '항공', '일', c.leadAir, String(meta().leadAir || '') || '—') + '</div>';
  if (!kids.length)   // 항차 없이 한 번에 보내는 PO: 모델 · 코드 / 출하 · 도착 · 운송을 PO에 바로
    h += '<div class="isolo">' + ftext(c, 'model', '모델', 'md') + ftext(c, 'pn', '코드', 'pn') + dateCells(c) + '</div>';
  return h + '</div>';
}
/* 고르는 칸: 다음 값으로 */
ACT.segNext = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'); if (!c) return;
  var opts = f === 'stage' ? SJ_STAGES : f === 'equip' ? EQUIPS : f === 'term' ? TERMS : SHIPMODES, ks = opts.map(function (o) { return o[0]; }).concat(['']), i = ks.indexOf(SJ && f === 'stage' ? sjStageKey(c[f]) : c[f] || '');
  change(function () { c[f] = ks[(i + 1) % ks.length]; touch('cases', c); });
};
ACT.poEdit = function (el, e) { if (e) e.stopPropagation(); ui.poEdit = el.getAttribute('data-id'); ui.focus = 'po-' + ui.poEdit; render(); var i = document.querySelector('.ifc[data-f="po"] input[data-id="' + ui.poEdit + '"]'); if (i) i.focus(); };
document.addEventListener('focusout', function (e) {
  var el = e.target; if (rendering || !el.classList || !el.classList.contains('fx')) return;
  setTimeout(function () {
    var cs = el.closest && el.closest('.cs'); if (cs && !cs.contains(document.activeElement)) cs.classList.remove('iedit');
    if (ui.dateEdit && el.classList.contains('dt') && !(document.activeElement && document.activeElement.classList && document.activeElement.classList.contains('dt'))) { ui.dateEdit = ''; if (!typing()) render(); }
    if (ui.poEdit && el.getAttribute('data-f') === 'po' && !(document.activeElement && document.activeElement.getAttribute && document.activeElement.getAttribute('data-f') === 'po')) { ui.poEdit = ''; if (!typing()) render(); }
  }, 0);
});
document.addEventListener('keydown', function (e) {
  var el = e.target; if (!el.classList || !el.classList.contains('fx')) return;
  if (SJ && e.key === 'Tab' && !e.isComposing && e.keyCode !== 229) { sjFxTab(el, e.shiftKey ? -1 : 1); e.preventDefault(); return; }
  if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); el.blur(); }
  else if (e.key === 'Escape') { el.value = el.defaultValue; el.blur(); }
});
/* 수주: 정보 칸에서 Tab = 저장하고 같은 카드의 다음 칸(사용자 12/17: Ch2 온도가 "미확인"으로 남음 = Tab 뒤 다시 그리기로 커서가 사라져 친 글이 버려졌음) */
function sjFxKey(x) { var k = x.getAttribute('data-k'); return (x.tagName === 'INPUT' ? 'input.fx' : 'button.fdv') + '[data-id="' + x.getAttribute('data-id') + '"][data-f="' + x.getAttribute('data-f') + '"]' + (k != null ? '[data-k="' + k + '"]' : ''); }
function sjFxTab(el, dir) {   // 저장(다시 그리기)한 뒤의 화면에서 다음 칸을 찾음: Ch 수를 넣으면 생기는 온도 칸으로 바로 감
  var me = sjFxKey(el), cid = (el.closest('.crow') || {}).getAttribute ? el.closest('.crow').getAttribute('data-id') : '';
  el.blur();
  setTimeout(function () {
    var cur = document.querySelector(me), card = cur && cur.closest('.crow') || document.querySelector('.crow[data-id="' + cid + '"]'); if (!card) return;
    var L = [].filter.call(card.querySelectorAll('input.fx, button.fdv'), function (x) { return x.closest('.crow') === card && x.offsetParent !== null; });
    var n = L[L.indexOf(cur) + dir]; if (!n) return;
    n.focus({ preventScroll: true }); if (n.tagName === 'INPUT') { try { n.select(); } catch (er) {} }
  }, 0);
}
ACT.cinfoDate = function (el, e) { if (e) e.stopPropagation(); ui.dateEdit = el.getAttribute('data-id') + '|' + el.getAttribute('data-f'); render(); var i = document.querySelector('.fx.dt'); if (i) { i.focus(); i.select(); } };
ACT.cinfoPick = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), v = el.getAttribute('data-v'); if (!c) return;
  change(function () { c[f] = c[f] === v ? '' : v; touch('cases', c); });
};
CHG.cinfoSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), v = keepText(el.value); if (!c) return;
  if (f === 'story') v = keepText(el.value);   // 지금 상황: 친 그대로
  if (f === 'leadSea' || f === 'leadAir') v = v.replace(/[^\d]/g, '');
  if (f === 'ship' || f === 'date' || f === 'pjMail' || f === 'pjAcc') { var dv = parseDateIn(SJ ? trkNear(c, f, v) : v, now()); if (dv === null) return dateBad(el, true); v = dv; }   // 못 알아본 날짜 = 저장 안 함 + 칸 아래 빨간 글(12/20)
  if ((f === 'pjShip' || f === 'pjEta') && v && !dateOk(v, true)) return dateBad(el, true);   // pj… = 신규 수주 항차 날짜   // 못 알아본 날짜는 그대로 둠
  if (f === 'qty') v = qtyBare(v);
  if (SJ && (f === 'pjShip' || f === 'pjEta')) { var sv = parseDateIn(trkNear(c, f, v), now()); if (sv && parseRdd(sv) && !parseRdd(sv).month) v = fmtYMD(parseRdd(sv).t); }   // 출하일 칸에 날짜만 쓰면(1/30) 연도까지 붙여 둠(사용자 12/17). 글이 섞이면 그대로
  if (f === 'pjCh' || f === 'pjInlet') v = v.replace(/[^\d]/g, '');   // 수주: 채널 · Inlet 수 = 숫자만
  if (f === 'po') v = v.replace(/^p\.?\s*o\.?\s*(?=\d)/i, 'PO').replace(/^(\d)/, 'PO$1');   // 'PO1234' 그대로, 숫자만 쓰면 PO를 붙임
  var cur = f === 'ship' ? shipVal(c) : (f === 'model' || f === 'pn') && isLot(c) ? lotVal(c, f) : c[f] || '';
  var fix = el.tagName === 'INPUT' && v !== keepText(el.value) && !/^(ship|date|pjMail|pjAcc)$/.test(f) ? sjFxKey(el) : '';   // 다듬은 글은 칸에도 바로 (날짜 칸은 저장하면 글자로 돌아감)
  if (cur === v) { showSaved(fix, v); return; }
  change(function () {
    if (SJ && TRK_F.indexOf(f) >= 0) trkPut(c, f, v); else c[f] = v;   // 수주: 약속일 · 출하 · 도착 · 승인은 옛 값을 바뀐 기록으로(53-dates 항차 일정 표와 같음)
    if (typeof pohSpecFromLot === 'function') pohSpecFromLot(c, f, v);
    if (SJ && (f === 'model' || f === 'qty') && !isLot(c) && Array.isArray(c.pjMods) && c.pjMods.length === 1) { var pm = Object.assign({}, c.pjMods[0]); pm[f === 'qty' ? 'q' : 'm'] = v; c.pjMods = [pm]; }   // 모델 줄이 주인(55-pohead pohMods0)
    if (f === 'ship') c.shipAuto = 0;
    if (f === 'model' && v && !lotVal(c, 'pn')) { var pn = pnOfModel(v, c); if (pn) c.pn = pn; }   // 모델마다 품번이 하나: 전에 넣은 품번을 채움
    if (f === 'po' && v) ui.poEdit = '';
    if (f === 'ship' || f === 'date' || f === 'pjMail' || f === 'pjAcc') ui.dateEdit = '';
    if (SJ && f === 'pjPo' && v && !isLot(c) && String(c.name || '').indexOf(v) < 0) { pjNmKeep(c); c.name = 'P\u004f ' + v; }   // 신규 수주: P\u004f가 공식 기준 = 이름이 P\u004f 번호 (12/19 밤: 날짜 뺌)
    touch('cases', c);
  });
  showSaved(fix, v);
};
/* 업체 메모 쓰는 칸: 떠 있는 상자 대신 업체 이름 줄 바로 아래 그 자리. 수주 관리표(52-sjap apCoBand)도 같은 칸 */
function coMemoInHtml(co) { return ui.pop && ui.pop.type === 'coMemo' && ui.pop.id === co.id ? '<div class="comemoin"><span class="mwrap"><textarea class="bmemo autoh" rows="2" data-fk="coMemoTx" data-i="coMemoIn" data-id="' + co.id + '" placeholder="업체 메모 (치는 순간 저장, Ctrl+Enter · Esc 닫기)" aria-label="업체 메모">' + esc(co.memo || '') + '</textarea>' + '<button type="button" class="mx" data-a="coMemoClr" data-id="' + co.id + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="삭제하기">' + ICO.x + '</button>' + '</span></div>' : ''; }
function coToolsHtml(co) {
  var memo = (co.memo || '').trim();
  return (SJ ? '' : '<button type="button" class="coadd" data-a="newCaseOpen" data-co="' + co.id + '" title="' + esc(co.name) + '에 PO 추가" aria-label="' + esc(co.name) + '에 PO 추가">' + ICO.plus + 'PO 추가</button>') +   // 수주: + 단추 없음(사용자 12/19 밤 "이거 빼"), 추가는 우클릭 "+ P\u004f 추가하기"
    '<button type="button" class="comemo' + (memo ? ' has' : '') + '" data-a="coMemo" data-id="' + co.id + '" title="' + esc(memo || '이 업체 메모') + '">메모' + (memo ? '<i class="nd"></i>' : '') + '</button>';
}
function coAddBtn(co) { return '<button type="button" class="coadd" data-a="newCaseOpen" data-co="' + co.id + '" title="' + esc(co.name) + '에 PO 추가">' + ICO.plus + 'PO 추가</button>'; }
/* 업체 안 제목 아래 정식 이름 · 담당자: 그 자리에서 바로 고치고, 다른 데 누르면 저장 */
CHG.coFieldSet = function (el) {
  var co = IX.company[el.getAttribute('data-id')], f = el.getAttribute('data-f') === 'full' ? 'full' : 'contact'; if (!co) return;
  var v = keepText(el.value); if (f === 'contact') v = v.split(/\s*·\s*/).filter(Boolean).join('\n');
  if ((co[f] || '') === v) return;
  change(function () { co[f] = v; touch('companies', co); });
};
function coConHtml(co) {
  var ls = (co.contact || '').split('\n').filter(Boolean);
  return '<button type="button" class="cocon' + (ls.length ? '' : ' empty') + '" data-a="coEdit" data-id="' + co.id + '" title="업체 정보 고치기">' + (ls.length ? '<span class="tx">' + esc(ls.join('  ·  ')) + '</span>' : '+ 정식 이름 · 담당자') + '</button>';
}
function railOpen(id) { return !!(ui.railOpen && ui.railOpen[id]); }
/* 업체 이름 → 작은 색 딱지(첫 글자). 같은 이름은 늘 같은 색 */
/* 신규 수주: 왼쪽 목록 접기 · 펴기 (사용자 12/17 "좌측 리스트 접었다 폈다"). 머리 띠 "목록" 단추 · Ctrl+\, 이 기기에 기억. 원래 앱은 그대로 */
var TNAV = !!SJ && !!window.__tnOn;   // 수주 143(12/21 사용자 "그냥 롤백해서 원래대로 폴더 리스트 … 안되겠다"): 위 두 줄 탭 끔 = 왼쪽 폴더 목록 + 접기 손잡이로 되돌림. 코드는 남김(__tnOn = 검사용)   // 수주 138: 목록을 위 두 줄 탭으로(67-topnav.js). __tnOff = 검사용(예전 왼쪽 목록 — 기존 검사는 예전 배치 기준, 두 줄 탭 검사는 harness tn: true)
if (TNAV) document.documentElement.classList.add('tnav');
/* 새 디자인: 좁은 창 · 태블릿 · 폰 = 왼쪽 목록은 얇은 띠(누르면 판 위에 겹쳐 뜸) → 판이 화면 폭을 다 씀.
 * 168r4(12/22 사용자 아이패드): 기준 900 → 1216. 목록(256)을 펴 둔 채로는 정보 표와 할 일이 옆으로 못 서는 폭(256 + 여백 30 + 할 일 300 + 정보 표 1144 × 0.55)이면 목록부터 띠로 줄임
 *   → 아이패드 가로(1024 ~ 1194)도 PC 와 같은 배치(정보 표 | 할 일). 12/21 사용자 "뭐든 똑같이 보이게 · 할 일을 아래로 내리지 마" */
var RD_RAILW = 1216;
var rdSq = false;   // 수주 172(검사 F111): 목록을 편 채로는 할 일이 정보 표 아래로 내려갈 폭(배율을 키웠거나 목록을 넓게 끌어 둔 PC)이면 목록을 띠로 접어 옆 배치를 지킴(66-tkp.js rdCalc)
function rdNarrow() { return RD && !(typeof presOn === 'function' && presOn()) && (winW() / curZoom() < RD_RAILW || rdSq); }   // 프레젠테이션은 제 목록 띠(접기 · 펴기)를 그대로 씀: 좁은 창에서 목록을 펼 길이 없었음
function railOff() { if (RD && typeof presNarrow === 'function' && presNarrow()) return !ui.presRail; return SJ && !TNAV && (!!lsGet('hc_railoff', 0) || rdNarrow()); }
if (SJ && !lsGet('hc_railfix150', 0)) { lsDel('hc_railoff'); lsSet('hc_railfix150', 1); }   // 수주 150: 맨 위 '목록 펼치기' 단추를 없앤 뒤 접힌 채였던 목록이 안 보였음(사용자 "간단 목록도 안 보인다") → 한 번 펼쳐 둠. 접기 · 펴기는 경계 ‹ › 손잡이 · Ctrl+\
function applyRailOff() { document.documentElement.classList.toggle('railoff', railOff()); }
applyRailOff();
var ICO_RAIL = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.75" y="2.75" width="12.5" height="10.5" rx="2.2"/><path d="M6 3v10"/><path class="rp" d="M2.5 4.2c0-.5.4-.9.9-.9H5.4v9.4H3.4c-.5 0-.9-.4-.9-.9z"/></svg>';
function railTogHtml(inRail) {
  var off = railOff(), t = off ? '목록 펼치기' : '목록 접기';
  if (inRail) return TNAV ? '<span class="rtog rin2" role="button" data-a="railTog" title="목록 닫기 (Ctrl+\\ · Esc)" aria-label="목록 닫기">' + ICO_RAIL + '<span class="tt">닫기</span></span>'
    : '<span class="rtog rin2" role="button" data-a="railTog" title="왼쪽 목록 접기 (Ctrl+\\)" aria-label="왼쪽 목록 접기">' + ICO_RAIL + '<span class="tt">목록 접기</span></span>';   // 12/18 사용자: 목록 접기는 "전체" 줄 오른쪽에
  if (!off) return '<span class="rtog hdph" hidden></span>';   // 펴진 동안 머리 띠엔 없음(접으면 그 자리에 "목록 펴기")
  return '<button type="button" class="rtog' + (off ? ' off' : '') + '" data-a="railTog" aria-pressed="' + off + '" title="왼쪽 목록 ' + (off ? '펼치기' : '접기') + ' (Ctrl+\\)" aria-label="왼쪽 ' + t + '">' + ICO_RAIL + '<span class="tt">' + t + '</span></button>';
}
ACT.railTog = function (el, e) {
  if (e) e.stopPropagation(); if (!SJ) return;
  if (TNAV) { if (tnOn()) tnListSet(!ui.tnList); return; }   // 수주 138: [목록] = 겹친 목록 열고 닫기
  if (rdNarrow()) { var on = !document.documentElement.classList.contains('railpeek'); railPeek(false); if (on) railPeek(true); return; }   // 좁은 화면: 손잡이 = 겹친 목록 열고 닫기(폭 기억은 그대로)
  var de = document.documentElement; if (railOff()) lsDel('hc_railoff'); else lsSet('hc_railoff', 1);
  railPeek(false); railPk.hold = railOff() ? 1 : 0; de.classList.add('railanim'); applyRailOff();   // 수주 173(검사 F150): 손잡이로 접은 직후엔 마우스가 아직 목록 자리에 있어도 겹쳐 띄우지 않음(나갔다 다시 들어오면 뜸)
  var g = document.querySelector('.rail .rgrip'); if (g) g.outerHTML = railGripHtml();
  var b = document.querySelector('.hd .rtog'); if (b) b.outerHTML = railTogHtml();   // 다시 그리지 않음(쓰던 칸 그대로)
  clearTimeout(ACT.railTog.t); ACT.railTog.t = setTimeout(function () {   // 폭이 바뀐 뒤 칸 높이 · 화살표 다시 잼
    de.classList.remove('railanim'); var m = document.querySelector('.main'); if (m) autoHAll(m); if (typeof sjArrows === 'function') sjArrows(); window.dispatchEvent(new Event('resize'));
  }, 240);
};
/* 수주 134 (12/21 사용자 "목록 접기 펼치기 누르기가 좀 불편한데 더 간단하게"): 목록 오른쪽 경계 한가운데 작은 손잡이 ‹ · › = 한 번 누르면 접기 · 펼치기.
 * 접으면 왼쪽에 얇은 띠(18px)만 남고, 띠에 마우스를 올리면 목록이 판 위에 겹쳐 뜸(판은 안 밀림) → 업체 · 항차를 누르거나 마우스가 나가면 다시 숨음.
 * 경계를 끌어 폭 · 누르면 가장 좁은 폭(12/19 사용자 규칙)은 그대로 = 손잡이 밖 경계에서만 */
function railGripHtml() {
  var off = railOff(), t = off ? '목록 펼치기' : '목록 접기';
  return '<button type="button" class="rgrip" data-a="railTog" title="' + t + ' (Ctrl+\\)" aria-label="왼쪽 ' + t + '"><svg viewBox="0 0 8 12" aria-hidden="true"><path d="' + (off ? 'M2.5 2l3.5 4-3.5 4' : 'M5.5 2L2 6l3.5 4') + '"/></svg></button>';
}
var railPk = { t: 0, hold: 0 };
function railPeek(on) {
  var de = document.documentElement; clearTimeout(railPk.t);
  if (!on) { de.classList.remove('railpeek'); de.classList.remove('railcov'); return; }
  if (!railOff() || de.classList.contains('pres') || de.classList.contains('railpeek')) return;
  de.classList.add('railpeek'); de.classList.toggle('railcov', RD && railPT !== 'mouse');   // 수주 172(검사 F085): 손가락으로 연 겹친 목록 = 밖을 덮는 투명 막. 밖을 탭하면 목록만 닫히고 밑의 칸은 안 눌림
}
var railPT = 'mouse';
document.addEventListener('pointerdown', function (e) { railPT = e.pointerType || 'mouse'; }, { capture: true, passive: true });
document.addEventListener('mouseover', function (e) {
  if (!SJ || !railOff() || TOUCH || (e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents)) return;
  var inR = !!(e.target.closest && e.target.closest('.main.board>.rail'));
  clearTimeout(railPk.t);
  if (!inR) { railPk.hold = 0; if (document.documentElement.classList.contains('railpeek')) railPk.t = setTimeout(function () { railPeek(false); }, 220); return; }
  if (railPk.hold) return;
  if (!document.documentElement.classList.contains('railpeek') && !(e.target.closest('.rgrip'))) railPk.t = setTimeout(function () { railPeek(true); }, 120);
});
document.addEventListener('mouseleave', function () { railPk.hold = 0; railPeek(false); });
document.addEventListener('click', function (e) {   // 겹쳐 뜬 목록에서 업체 · PO · 항차를 고르면 다시 숨음(마우스가 나갔다 들어오면 다시 뜸). 손가락 기기 = 띠를 누르면 뜸
  if (!SJ || !railOff() || !e.target.closest) return;
  var de = document.documentElement, rl = e.target.closest('.main.board>.rail');
  if (rl && de.classList.contains('railpeek') && e.target.closest('.ri[data-a], .rco .ri, .rk, .rall')) { railPk.hold = 1; setTimeout(function () { railPeek(false); }, 0); }
  else if (rl && !de.classList.contains('railpeek') && !e.target.closest('.rgrip, [data-a="railTog"]')) railPeek(true);
  else if (!rl && de.classList.contains('railpeek') && !e.target.closest('.ctx, .menu, .modal')) railPeek(false);
});
document.addEventListener('keydown', function (e) {
  if (!SJ || !(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || !(e.code === 'Backslash' || e.key === '\\' || e.key === '\u20a9') || ui.modal) return;
  e.preventDefault(); e.stopPropagation(); ACT.railTog();
}, true);
var RAIL_HUES = [221, 262, 172, 200, 334, 28, 145, 286];
function coHue(name) { var h = 0; String(name || '').split('').forEach(function (ch) { h = (h * 31 + ch.charCodeAt(0)) >>> 0; }); return RAIL_HUES[h % RAIL_HUES.length]; }
var ICO_FOLD = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fb" d="M3 7.2C3 6 4 5 5.2 5h4.1c.6 0 1.1.2 1.5.6l1.3 1.3c.4.4.9.6 1.5.6h5.2C20 7.5 21 8.5 21 9.7v7.1c0 1.2-1 2.2-2.2 2.2H5.2C4 19 3 18 3 16.8z"/><path class="ff" d="M3 10.2C3 9.5 3.5 9 4.2 9h15.6c.7 0 1.2.5 1.2 1.2v6.6c0 1.2-1 2.2-2.2 2.2H5.2C4 19 3 18 3 16.8z"/></svg>';
var ICO_FOPEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fb" d="M3 7.2C3 6 4 5 5.2 5h4.1c.6 0 1.1.2 1.5.6l1.3 1.3c.4.4.9.6 1.5.6h5.2C20 7.5 21 8.5 21 9.7V11H3z"/><path class="ff" d="M5.1 10.4c.2-.8.9-1.4 1.8-1.4h13.4c1.2 0 2.1 1.2 1.8 2.4l-1.3 5.8c-.3 1-1.1 1.8-2.2 1.8H5.2C4 19 3 18 3 16.8V12z"/></svg>';
function coInit(name) { var m = String(name || '').trim().match(/[0-9A-Za-z가-힣]/); return m ? m[0].toUpperCase() : '·'; }
var ICO_ALL = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1.3"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1.3"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1.3"/><rect x="9" y="9" width="4.5" height="4.5" rx="1.3"/></svg>';
function railHtml(cos) {   // 수주 138: 수주는 [목록]을 눌렀을 때만(겹친 목록)
  if (TNAV) return '';   // 수주 138: 겹친 목록은 위 두 줄 탭 안(tnHtml)
  return railHtml0(cos);
}
function railHtml0(cos) {
  var h = '<nav class="rail" data-sc="rail" aria-label="고객사"><button type="button" class="ri rall' + (ui.co || ui.miniView ? '' : ' on') + '" data-a="goCo" data-id=""><span class="rbadge rb0">' + ICO_ALL + '</span><span class="tx">전체</span>' + (SJ ? railTogHtml(true) : '') + '</button><div class="rsep" aria-hidden="true"></div>' + (cos.length ? '<section class="rsec rs-main" data-k="main">' + railSecHead('main', '본 버전 목록', cos.length + '곳') : '') + '<div class="rsecb' + (cos.length && railSecOff('main') ? ' off' : '') + '" data-k="main">';
  cos.forEach(function (co, ci) {
    var OT = openTree(casesOf(co.id, false).filter(function (c) { return !inMini(c); })), n = OT.all, here = ui.co === co.id, on = here && !ui.only, op = railOpen(co.id), t = esc(co.name) + (op ? ' 접기' : ' 펼치기'), hue = coHue(co.name);
    var kids = op ? casesOf(co.id, false).filter(function (c) { return !inMini(c); }) : [];   // 간단 버전 PO는 아래 "간단 버전 목록"에
    h += '<div class="rco' + (op ? ' op' : '') + (here ? ' here' : '') + '"><button type="button" class="rtw" data-a="railFold" data-id="' + co.id + '" aria-expanded="' + op + '" title="' + t + '" aria-label="' + t + '"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg></button>' +
      (railEd('co', co.id) ? '<div class="ri redit' + (on ? ' on' : '') + '"><span class="rfold">' + (op ? ICO_FOPEN : ICO_FOLD) + '</span>' + (SJ ? '<span class="rcon">' + (ci + 1) + '.</span>' : '') + rinHtml('co', co.id, co.name) + '</div></div>' :
      '<button type="button" class="ri' + (on ? ' on' : '') + (here && ui.only ? ' par' : '') + '" data-a="goCo" data-id="' + co.id + '" title="' + esc(co.name) + ' (두 번 누르면 이름 바꾸기 · Delete = 삭제)"><span class="rfold" style="--h:' + hue + '">' + (op ? ICO_FOPEN : ICO_FOLD) + urgDot(urgOfCo(co), '', TOUCH ? '' : 'co', co.id) + '</span>' + (SJ ? '<span class="rcon">' + (ci + 1) + '.</span>' : '') + '<span class="tx">' + esc(co.name) + '</span>' + (TOUCH || SJ ? '' : '<span class="radd" data-a="railAdd" data-id="' + co.id + '" role="button" title="' + esc(co.name) + '에 PO 추가" aria-label="' + esc(co.name) + '에 PO 추가">' + ICO.plus + '</span>') + railNum(n) + '</button></div>');
    if (kids.length) {   // 트리: 윗 항목 밑에 항차를 한 단계씩 더 들여서, 마지막 항목에서 └ 로 끊김
      var byPar = {}, ids = {}; kids.forEach(function (c) { ids[c.id] = 1; });
      kids.forEach(function (c) { var p = parentOf(c), k = p && ids[p.id] ? p.id : ''; (byPar[k] = byPar[k] || []).push(c); });
      var tree = function (pid, d) {
        var arr = byPar[pid] || []; if (!arr.length) return '';
        return '<div class="rkids d' + d + '">' + arr.map(function (c) {
          var sl = ui.sel && IX.cs[ui.sel], slp = sl && parentOf(sl);
          var on = here && ((ui.only === c.id && !(slp && slp.id === c.id)) || (ui.only && ui.sel === c.id && d > 1));   // 고른 줄 하나만 칠함 (하위를 고르면 윗 PO는 안 칠함)
          return '<div class="rk">' + (railEd('case', c.id) ? (SJ && d === 1 ? '<div class="ri k redit sjpo"><span class="rlotn">' + (rfqIs(c) ? '이름' : 'P\u004f No.') + '</span>' + rinHtml('po', c.id, rfqIs(c) ? c.name || '' : sjPoNum(c)) + '</div>' : '<div class="ri k redit' + (d > 1 ? ' k2' : '') + '"><i class="rdot" aria-hidden="true"></i>' + rinHtml('case', c.id, c.name) + '</div>') :
            '<button type="button" class="ri k' + (d > 1 ? ' k2' : '') + (on ? ' cur' : '') + (etaPast(c, now()) ? ' eta' : '') + '" data-a="goCase" data-id="' + c.id + '" title="' + esc(caseTitle(c)) + (etaPast(c, now()) ? ' · ETA ' + etaOf(c, now()) + ' 지남' : '') + (SJ && d > 1 ? ' (Delete = 삭제)' : ' (두 번 누르면 이름 바꾸기 · Delete = 삭제)') + '">' + (urgDot(urgOfCase(c), 'rdot', TOUCH ? '' : 'case', c.id, c.closed) || (SJ ? '' : '<i class="rdot" aria-hidden="true"></i>')) + (SJ ? (d > 1 ? '<span class="rlotn' + pohLotTag(sjRailLot(c)) + '">' + sjRailLot(c) + '</span><span class="tx">' + esc(sjRailName(c)) + '</span>' + sjRailLotDest(c) : sjRailPo(c)) : '<span class="tx">' + esc(c.name) + '</span>') + (d === 1 && !TOUCH && !c.closed && !SJ ? '<span class="radd" data-a="railAddSub" data-id="' + c.id + '" role="button" title="' + esc(c.name) + ' 아래에 항차(1차 · 2차) 추가" aria-label="' + esc(c.name) + ' 아래에 항차 추가">' + ICO.plus + '</span>' : '') + (isPre(c) && !SJ ? '<span class="pretag sm">PO 전</span>' : '') + (SJ ? '' : railNum(OT.tot[c.id])) + '</button>') + tree(c.id, d + 1) + '</div>';   // 수주 앱 = 원래 앱과 같은 모양(12/19 밤 사용자 "디자인은 원래 진행사항이 더 예뻐, 기능은 그대로"), 오른쪽 숫자 없음(사용자 "맨 우측 대수는 그냥 빼줘, 불필요해"). P\u004f 줄 = 가지 선 · 작은 회색 "P\u004f No." · 적은 P\u004f 번호만(비면 확인 필요), 두 번 누르면 P\u004f 번호 고치기(사용자 12/19). \ud56d\ucc28 줄 = 가지 선 · 작은 회색 "n\ud56d\ucc28"(하나면 테 두른 "단일") · CHI/SCR 딱지 · 모델(대수)(사용자 그림)
        }).join('') + '</div>';
      };
      h += tree('', 1);
    }
  });
  return h + coAddHtml() + '</div>'   // 수주 넓은 화면: 맨 아래 단추는 CSS로 숨김("본 버전 목록" 머리 옆 "+ 업체 추가하기"), 머리가 없는 좁은 화면은 그대로
     + (cos.length ? '</section>' + miniRailHtml() : '') + trashHtml() + '<div class="rsz" title="끌어서 폭 조절 · 누르면 글이 안 겹치는 가장 좁은 폭" aria-hidden="true"></div>' + (SJ && !TNAV ? railGripHtml() : '') + '</nav>';
}
/* ───────── 빌드 70: 삭제한 것 = 목록 맨 아래의 접힌 줄. 지운 업체 · PO · 항차를 7일 보관, "되살리기"로 원래 자리에 ─────────
 * 지운 게 없으면 줄 자체가 없음. 늘 접힌 채로 시작(펼침은 저장 안 함). 좁은 화면에서는 아래에서 올라오는 판(30-rail.css) */
function trashLeft(r) { var d = Math.ceil(((r.delAt || 0) + TRASH_DAYS * DAY - now()) / DAY); return d <= 1 ? '오늘까지' : d + '일 남음'; }
function trashHtml() {
  var rs = trashRoots(); if (!rs.length) { ui.trashOpen = false; return ''; }
  var op = !!ui.trashOpen, hot = ui.trashHot && Date.now() - ui.trashHot < 1500;
  var h = '<div class="rtrash' + (op ? ' op' : '') + (hot ? ' hot' : '') + '"><button type="button" class="rth" data-a="trashToggle" aria-expanded="' + op + '" title="지운 업체 · PO · 항차. 7일 동안 되살릴 수 있어">' +
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg><span class="tx">삭제한 것</span><span class="tn">' + rs.length + '</span></button>';
  if (op) h += '<div class="rtl" role="list"><div class="rtlh"><strong>삭제한 것</strong><button type="button" class="btn txt sm" data-a="trashToggle">닫기</button></div>' + rs.map(function (x, xi) {
    var r = x.r, lot = x.k === 'case' && r.kind === 'lot';
    /* 종류 · 남은 날 · 어디 있던 것인지 (좁으면 맨 뒤 '어디'부터 잘림) */
    var meta = x.k === 'case' && x.co.id === TPL_CO ? '모듈 틀 · ' + trashLeft(r) : (x.k === 'co' ? '업체' + (x.n ? ' · PO ' + x.n + '개' : '') : lot ? '항차' : 'PO' + (x.n ? ' · 항차 ' + x.n + '개' : '')) + ' · ' + trashLeft(r) + (x.k === 'co' ? '' : ' · ' + x.co.name + (lot ? ' › ' + x.p.name : ''));
    var at = r.delAt ? (SJ ? fmtYMD(r.delAt) : fmtMD(r.delAt)) + ' ' + fmtHM(r.delAt) : '';   // 지운 날짜 · 시간(12/20 사용자 상시 "웬만한 것은 시간 · 날짜, 넘버링은 기본")
    return '<div class="rte" role="listitem" data-id="' + r.id + '"><span class="rtno" aria-hidden="true">' + (xi + 1) + '</span><div class="rtx"><span class="rtn" title="' + esc(r.name) + '">' + esc(r.name || '(이름 없음)') + '</span>' + (at ? '<span class="rtat" title="지운 때">' + esc(at) + ' 삭제</span>' : '') + '<span class="rtm" title="' + esc(meta) + '">' + esc(meta) + '</span></div>' +
      '<button type="button" class="rtb" data-a="trashRestore" data-k="' + x.k + '" data-id="' + r.id + '" title="원래 자리로 되살리기" aria-label="' + esc(r.name) + ' 되살리기">되살리기</button></div>';
  }).join('') + '<div class="rtnote">지운 지 7일이 지나면 여기서 사라져.</div></div>';
  return h + '</div>';
}
ACT.trashToggle = function () { ui.trashOpen = !ui.trashOpen; ui.trashHot = 0; render(); };
ACT.trashRestore = function (el) {
  var k = el.getAttribute('data-k'), id = el.getAttribute('data-id'), co = k === 'co' ? id : (doc.cases.filter(function (c) { return c.id === id; })[0] || {}).companyId;
  change(function () { trashRestore(k, id); ui.trashHot = 0; if (co) { ui.railOpen = ui.railOpen || {}; ui.railOpen[co] = 1; saveUi(); } }, '되살렸어');
};
/* 이름 그 자리 고치기: 왼쪽 목록은 두 번 누르기(또는 우클릭 · 길게 누르기), 업체 안 제목은 한 번 누르기. Enter · 바깥 클릭 저장, Esc 취소 */
function railEd(k, id) { return ui.railEdit && ui.railEdit.k === k && ui.railEdit.id === id; }
function rinHtml(k, id, v) { var nw = k === 'case' && ui.newCase === id, lot = nw && isLot(IX.cs[id]); return '<input class="rin" data-fk="rin" data-c="nameSet" data-k="' + k + '" data-id="' + id + '" value="' + esc(v) + '"' + (nw ? ' placeholder="' + (lot ? '항차' : 'PO') + ' 이름 쓰고 Enter"' : '') + ' aria-label="' + (nw ? (lot ? '새 항차 이름' : '새 PO 이름') : '이름 바꾸기') + '">'; }
/* 왼쪽 목록 PO 이름 옆 +: 그 PO 맨 아래에 항차(n차) 한 줄 + 목록 그 자리에서 이름("n차"가 골라진 채). Esc = 안 만듦 */
ACT.railAddSub = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var o = IX.cs[el.getAttribute('data-id')], x; if (!o || isLot(o)) return;
  closeFloat(); ui.editItem = ''; ui.editCase = '';
  change(function () {
    var n = lotsOfOrder(o).length;
    x = n ? addLotCase(o, n, '', '', '') : addLotCase(o, 0, o.qty || '', o.date || '', o.ship || '', o.mode || '', o.shipAuto);   // + 항차와 같음: 1차는 지금 날짜 · 대수를 가져감
    o.closed = false; touch('cases', o);
    ui.railOpen = ui.railOpen || {}; ui.railOpen[o.companyId] = 1; if (ui.fold) delete ui.fold[o.id]; if (ui.coFold) delete ui.coFold[o.companyId];
    saveUi();
  });
  newShow(x);
};
/* 목록이 접혀 있는 화면(폰 · 폴드 · 아이패드 · 접어 둔 PC)에서는 만든 P\u004f · 항차가 목록에 안 보임 → 그 카드로 감. 전에는 몇 화면 아래에 생겨 아무 일도 안 일어난 것처럼 보였음(수주 196, 검사 F399). 목록이 펴져 있으면 화면은 그대로(수주 105 "선택할 때 화면 안 움직이게") */
function newShow(x) {
  if (!SJ || !x || !railOff()) return;
  var at = function () { return document.querySelector('.main .apr[data-id="' + x.id + '"], .main .poh .trkr[data-id="' + x.id + '"], .main .poh [data-lot="' + x.id + '"]'); };
  if (!at() && ui.tplView && typeof tplLeave === 'function') { tplLeave(); render(); }
  if (!at() && ACT.goCase) ACT.goCase({ getAttribute: function () { return x.id; }, closest: function () { return null; } });
  var el = at(), sb = document.querySelector('[data-sc="board"]'); if (!el || !sb) return;
  var r = el.getBoundingClientRect(), v = sb.getBoundingClientRect(), z = window.ZM || 1; if (r.top >= v.top && r.bottom <= v.bottom) return;
  sb.scrollTop += (r.top - v.top) / z - (el.classList.contains('apr') ? 8 : v.height / z / 3);
}
/* 왼쪽 목록 업체 이름 옆 +: 그 업체 맨 아래에 PO 한 줄이 바로 생김 (입력칸 없음, 연속으로 눌러도 하나씩) */
ACT.railAdd = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var co = IX.company[el.getAttribute('data-id')], x; if (!co) return;
  var tops = casesOf(co.id, false).filter(function (c) { return !isLot(c); }).sort(function (a, b) { return (b.c || 0) - (a.c || 0); }), kind = tops[0] ? tops[0].kind : 'voy';
  closeFloat(); ui.editItem = ''; ui.editCase = '';
  change(function () {
    x = addTopCase(co.id, kind, newOrderName(co));
    ui.railOpen = ui.railOpen || {}; ui.railOpen[co.id] = 1; if (ui.coFold) delete ui.coFold[co.id];
    saveUi();
  });
  newShow(x); newCell(x);
};
function ttlFit(t) {   // 폰에서 긴 업체 이름이 끝에서 잘리지 않게 글씨만 줄임(검사 F404)
  if (!RD || winW() > 620) return ''; var w = rdTxW(t, 700) * 18 / 13 - String(t || '').length * .3 + 4, room = winW() - 66;   // 실제 글꼴로 잼(한글이 자리가 남는데도 작아졌음, 검사 F451)
  return w > room ? ' style="font-size:' + Math.max(11, Math.floor(180 * room / w) / 10) + 'px"' : '';
}
/* 새 P\u004f 를 만들면 커서가 아무 데도 없었음 → 그 P\u004f 의 No. 칸을 고른 칸으로(수주 199, 검사 F381). 화면 밖이면 화면을 안 옮기고 그대로 둠. 폰 · 아이패드는 자판이 떠서 안 함 */
function newCell(x) {
  if (!RD || !x || pcvTouch() || window.__noFocus) return; var a = document.activeElement; if (a && a !== document.body) return;
  var q = document.querySelector('.main .apr[data-id="' + x.id + '"] .pohd [data-fk="apf-' + x.id + '-pjPo"]'), r = q && q.getBoundingClientRect(); if (!r || !r.width || r.top < 90 || r.bottom > winH() - 8) return;
  focusQuiet(q); pohSelAll(q);
}
/* 빌드 64 (사용자: "새 폴더, 새 폴더(1)처럼 바로, 연속으로 눌러도"): 업체 + = 바로 "새 PO", 있으면 "새 PO (1)" … 이름은 두 번 눌러 고치기 */
function newOrderName(co) {
  var have = {}; casesOf(co.id, false).concat(casesOf(co.id, true)).forEach(function (c) { have[(c.name || '').trim()] = 1; });
  if (!have['새 PO']) return '새 PO';
  for (var i = 1; ; i++) if (!have['새 PO (' + i + ')']) return '새 PO (' + i + ')';
}
function railEditStart(t) {
  var b = t.closest && t.closest('.rail .ri[data-id]'); if (!b || b.classList.contains('rall')) return false;
  var k = b.getAttribute('data-a') === 'goCase' ? 'case' : 'co', id = b.getAttribute('data-id'); if (!id) return false;
  if (SJ && k === 'case' && isLot(IX.cs[id])) return false;   // 수주 \ud56d\ucc28 줄 = 모델(대수)라 고칠 이름 없음(모델 · 대수는 선적 띠에서)
  ui.railEdit = { k: k, id: id }; ui.focus = 'rin'; render();
  var el = document.querySelector('.rin'); if (el) el.select();
  return true;
}
/* 목록의 이름 칸에서 Enter. "+ 새 카드"로 막 만든 간단 카드면 이름을 정하고 그 카드의 할 일 칸으로 이어짐(검사 F196: 커서가 사라져 이어 친 글이 버려졌음, 격자의 "새 항목 추가하기"와 같게) */
function rinEnter(el) {
  var id = el.getAttribute('data-id'), c = SJ && el.getAttribute('data-k') === 'case' && ui.newCase === id && keepLine(el.value).trim() && IX.cs[id];
  el.blur(); if (!c || !isMini(c) || c.del) return;
  var t = document.createElement('i'); t.setAttribute('data-id', id); ACT.railMiniItem(t);
  if (rdNarrow()) railPeek(false);   // 폰: 커서가 카드로 넘어갔으니 겹쳐 뜬 목록은 닫음(검사 F303: 치는 글을 목록이 덮었음)
}
CHG.nameSet = function (el) {
  if (el.getAttribute('data-esc')) return;
  if (el.getAttribute('data-k') === 'po') { sjPoRailSet(el); return; }
  var k = el.getAttribute('data-k'), o = k === 'case' ? IX.cs[el.getAttribute('data-id')] : IX.company[el.getAttribute('data-id')];
  var v = keepLine(el.value), wasRail = el.classList.contains('rin');
  if (wasRail) ui.railEdit = null;
  if (k === 'case' && o && !v && dropNewCase(o)) return;   // 목록 + 로 만든 PO를 이름 없이 나가면 없앰
  if (k === 'case' && o && ui.newCase === o.id) ui.newCase = '';
  if (!o || !v || v === o.name) { if (!v) el.value = o ? o.name : ''; if (wasRail) render(); return; }
  change(function () { o.name = v; touch(k === 'case' ? 'cases' : 'companies', o); });
};
document.addEventListener('dblclick', function (e) { if (e.target.closest && e.target.closest('[data-a="urgCycle"]')) return; if (railEditStart(e.target)) e.preventDefault(); });   // 점을 빨리 두 번 눌러도 이름 바꾸기로 안 넘어감
/* 빌드 66: 목록 우클릭은 이름 바꾸기 · 삭제 메뉴 (40-board.js blkTarget) */
document.addEventListener('focusout', function (e) { var el = e.target; if (rendering || !el.classList || !el.classList.contains('rin')) return; setTimeout(function () { if (ui.railEdit && document.activeElement !== document.querySelector('.rin')) { var nc = ui.railEdit.k === 'case' && IX.cs[ui.railEdit.id]; ui.railEdit = null; if (nc && !(nc.name || '').trim() && dropNewCase(nc)) return; if (nc && ui.newCase === nc.id) ui.newCase = ''; render(); } }, 0); });
/* 왼쪽 목록: 폴더처럼 여러 업체를 같이 펼침. ▸ 누르면 펼치기/접기만, 이름 누르면 들어가기(이미 들어가 있으면 펼치기/접기) */
/* 빌드 65 (사용자 요청): 왼쪽 목록 방향키. 목록을 누른 뒤(또는 목록에 초점) 글 쓰는 중이 아니면
 * ↑↓ = 위 · 아래 줄로 옮겨 가 그 화면 열기, → = 접힌 업체 펼치기 / 펼쳐져 있으면 첫 하위로, ← = 하위면 윗줄로 / 펼친 업체면 접기 */
var railKeys = false;
document.addEventListener('mousedown', function (e) { railKeys = !!(e.target.closest && e.target.closest('.rail')); }, true);
function railRows() { return [].filter.call(document.querySelectorAll('.rail .rall, .rail .rco>.ri[data-a="goCo"], .rail .ri.k'), function (x) { return x.offsetParent !== null; }); }
function railCur(rows) { return rows.filter(function (r) { return r.classList.contains('ri') && r.classList.contains('k') && r.classList.contains('cur'); })[0] || rows.filter(function (r) { return r.classList.contains('on'); })[0] || rows[0]; }
function railGo(r) {
  if (!r) return;
  var id = r.getAttribute('data-id') || '';
  if (r.classList.contains('k')) ACT.goCase(r);
  else if (r.getAttribute('data-a') === 'goMini') { if (!ui.miniView) ACT.goMini(r); }
  else if ((ui.co || '') !== id || ui.only) ACT.goCo(r);   // 지금 업체를 또 누르는 것(접기)과 다르게, 방향키는 고르기만
  var n = railCur(railRows()); if (n) { n.focus({ preventScroll: true }); if (n.scrollIntoView) n.scrollIntoView({ block: 'nearest' }); }
}
document.addEventListener('keydown', function (e) {
  if (!/^Arrow(Up|Down|Left|Right)$/.test(e.key) || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.isComposing) return;
  var a = document.activeElement;
  if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
  if (!railKeys && !(a && a.closest && a.closest('.rail'))) return;
  if (ui.modal || ui.menu || rdg) return;
  var rows = railRows(); if (!rows.length) return;
  var cur = railCur(rows), i = rows.indexOf(cur), k = e.key;
  e.preventDefault();
  if (k === 'ArrowDown') return railGo(rows[Math.min(rows.length - 1, i + 1)]);
  if (k === 'ArrowUp') return railGo(rows[Math.max(0, i - 1)]);
  var isCo = cur.getAttribute('data-a') === 'goCo' && !cur.classList.contains('rall'), id = cur.getAttribute('data-id');
  var c = !isCo && IX.cs[id], nx = rows[i + 1];
  if (k === 'ArrowRight') {
    if (isCo) {
      ui.railOpen = ui.railOpen || {};
      if (!ui.railOpen[id]) { ui.railOpen[id] = 1; saveUi(); render(); var n = railCur(railRows()); if (n) n.focus({ preventScroll: true }); return; }
      if (nx && nx.classList.contains('k')) return railGo(nx);
    } else if (c && !isLot(c) && nx && nx.classList.contains('k2')) return railGo(nx);
    return;
  }
  /* ArrowLeft */
  if (c) { var p = parentOf(c); if (p) return railGo(document.querySelector('.rail .ri.k[data-id="' + p.id + '"]')); return railGo(document.querySelector('.rail .rco>.ri[data-a="goCo"][data-id="' + c.companyId + '"]')); }
  if (isCo && ui.railOpen && ui.railOpen[id]) { delete ui.railOpen[id]; saveUi(); render(); var m = railCur(railRows()); if (m) m.focus({ preventScroll: true }); }
});
/* 빌드 70 (사용자: "방향키로 목록 왔다 갔다 하다가 Delete로 지워지게. 업체든 PO든 항차든"): 목록에서 지금 고른 줄을 지움.
 * 방향키와 같은 조건(목록을 누른 뒤이거나 목록에 초점, 글 쓰는 중 · 창 · 메뉴 · 끌기 중이 아님). "전체"는 못 지움. 키를 누르고 있어도 한 번만.
 * 지운 것은 "삭제한 것"에 7일 보관 + Ctrl+Z. 지운 뒤에는 그 자리의 다음 줄(없으면 윗줄)로 */
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Delete' || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.isComposing) return;
  var a = document.activeElement;
  if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
  if (!railKeys && !(a && a.closest && a.closest('.rail'))) return;
  if (ui.modal || ui.menu || ui.pop || ui.linkFrom || rdg || ui.railEdit) return;
  var rows = railRows(), cur = rows.length ? railCur(rows) : null; if (!cur || cur.classList.contains('rall')) return;
  e.preventDefault(); if (e.repeat) return;
  var id = cur.getAttribute('data-id'), isCo = cur.getAttribute('data-a') === 'goCo', i = rows.indexOf(cur);
  var co = isCo && IX.company[id], c = !isCo && IX.cs[id]; if (!co && !c) return;
  var back = c && (parentOf(c) ? parentOf(c).id : ''), coId = c ? c.companyId : '';
  change(function () { if (co) blkDelCo(co); else blkDelCase(c); }, '지웠어: ' + (co || c).name + ' (Ctrl+Z로 되돌리기)');
  var rs = railRows(), nx = rs[Math.min(i, rs.length - 1)];
  /* PO · 항차를 지웠으면 같은 업체 안에서만 다음 줄로. 그 업체에 남은 줄이 없으면 윗줄(PO → 업체) */
  if (c) { var same = function (r) { var y = r && r.classList.contains('k') && IX.cs[r.getAttribute('data-id')]; return y && y.companyId === coId; };
    if (!same(nx)) nx = same(rs[i - 1]) ? rs[i - 1] : (back && document.querySelector('.rail .ri.k[data-id="' + back + '"]')) || document.querySelector('.rail .rco>.ri[data-a="goCo"][data-id="' + coId + '"]') || nx; }
  railKeys = true; railGo(nx);
});
/* 빌드 73 (사용자: "방향키로 목록 오가다가, 또는 내용 편집할 때 F2 누르면 엑셀처럼 편집 커서"):
 * 목록 = 방향키 · Delete와 같은 조건에서 지금 고른 업체 · PO · 항차 이름을 고치기 시작(커서는 글 끝).
 * 판 = 마우스를 올려 둔 줄이면 그 줄 글, PO 카드 위면 그 PO 이름, 아니면 지금 고른 PO 이름. 글 쓰는 중 · 창 · 메뉴 · 끌기 중이면 안 함 */
var f2Hover = null;
document.addEventListener('mouseover', function (e) { f2Hover = e.target; }, true);
function f2CaretEnd(sel) { var el = document.querySelector(sel); if (el) { el.focus(); try { var n = el.value.length; el.setSelectionRange(n, n); } catch (x) {} } }
document.addEventListener('keydown', function (e) {
  if (e.key !== 'F2' || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.isComposing) return;
  var a = document.activeElement;
  if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
  if (ui.modal || ui.menu || rdg || ui.railEdit || ui.editItem || ui.editCase) return;
  e.preventDefault(); if (e.repeat) return;
  if (railKeys || (a && a.closest && a.closest('.rail'))) {
    var rows = railRows(), cur = rows.length ? railCur(rows) : null;
    if (cur && railEditStart(cur)) f2CaretEnd('.rin');
    return;
  }
  var h = f2Hover && f2Hover.closest ? f2Hover : null;
  var ln = h && h.closest('.bd .ln[data-id]'), it = ln && IX.item[ln.getAttribute('data-id')];
  if (it && !it.del) { closeFloat(); ui.editCase = ''; ui.editItem = it.id; ui.focus = 'tedit'; ui.focusEnd = 1; render(); return; }
  var cr = h && (h.closest('.bd .crow[data-id]') || h.closest('.bd .mcard[data-id]')), c = (cr && IX.cs[cr.getAttribute('data-id')]) || IX.cs[ui.sel];
  if (c && !c.del) { closeFloat(); ui.editItem = ''; ui.editCase = c.id; ui.focus = 'cedit'; selectCase(c.id); f2CaretEnd('[data-fk="cedit"]'); }
});
ACT.railFold = function (el, e) {
  if (e) e.stopPropagation();
  var id = el.getAttribute('data-id'); ui.railOpen = ui.railOpen || {};
  if (ui.railOpen[id]) delete ui.railOpen[id]; else ui.railOpen[id] = 1;
  saveUi(); render();
};
/* 건 하나(와 그 아래 항차 · 항차) = 흰 카드 하나 */
function cardsHtml(arr, full) {
  var ids = {}, h = '', open = false; arr.forEach(function (c) { ids[c.id] = 1; });
  if (SJ) {   // 신규 수주: 카드마다 글 지문(data-hh) = 바뀐 카드만 다시 그림(render 쪽 patchKeep, 12/17 버벅임)
    var G = [];
    arr.forEach(function (c) { var p = parentOf(c); if (!(p && ids[p.id] && G.length)) G.push({ pre: isPre(c), h: '' }); G[G.length - 1].h += crowHtml(c, full); });
    return G.map(function (g) { var inner = g.h; return '<div class="cgrp' + (g.pre ? ' pre' : '') + '" data-hh="' + strHash(inner) + '">' + inner + '</div>'; }).join('');
  }
  arr.forEach(function (c) {
    var p = parentOf(c);
    if (!(p && ids[p.id] && open)) { h += (open ? '</div>' : '') + '<div class="cgrp' + (isPre(c) ? ' pre' : '') + '">'; open = true; }
    h += crowHtml(c, full);
  });
  return h + (open ? '</div>' : '');
}
function boardHtml() {
  BAND_I = 0; if (typeof tkpSet === 'function') tkpSet();   // 할 일 판 배치(TKPM 옆 · 아래 · 없음, 66-tkp.js). 아래 sjMainCls · apRowHtml 이 이 값을 봄
  var cos = companies(); if (ui.co && !IX.company[ui.co]) ui.co = ''; if (ui.only && !(IX.cs[ui.only] && IX.cs[ui.only].companyId === ui.co)) ui.only = '';
  if (!cos.length) ui.miniView = 0;
  if (ui.tplView) return SJ && ui.tplView === 2 ? dutyBoardHtml(cos) : SJ && ui.tplView === 3 ? specBoardHtml(cos) : SJ && ui.tplView === 4 ? pjtBoardHtml(cos) : SJ && ui.tplView === 5 ? chlogBoardHtml(cos) : SJ && ui.tplView === 6 ? wkBoardHtml(cos) : SJ && (ui.tplView === 7 || ui.tplView === 8) ? memoBoardHtml(cos) : SJ && ui.tplView === 9 ? statBoardHtml(cos) : tplBoardHtml(cos);   // 2 = 업무 분장 (56-duty.js)   // 위쪽 탭 "모듈 틀" (54-modtpl.js)
  var full = !!ui.co, list = full ? [IX.company[ui.co]] : ui.miniView ? [] : cos, body = '', head, AP = SJ && cos.length && apOn();   // 신규 수주: 판 = 관리표 메인(52-sjap.js)
  (AP ? [] : list).forEach(function (co) {
    var cs = casesOf(co.id, false), coOpen = full || !(ui.coFold && ui.coFold[co.id]);
    body += '<section class="cog" data-co="' + co.id + '">';
    if (!full) {
      var tot = coOpen ? null : sumOf(cs);
      body += '<div class="cohr' + (coOpen ? '' : ' cofold') + '" data-id="' + co.id + '">' + pmBtn(coOpen, 'coFold', co.id, '업체') +
        '<button type="button" class="coname" data-a="goCo" data-id="' + co.id + '" title="' + esc(co.name) + ' 안으로 들어가기"><strong>' + esc(co.name) + '</strong>' + urgDot(urgOfCo(co), 'cod', 'co', co.id) + ICO_GO + '</button>' +
        coToolsHtml(co) + (TOUCH ? '' : '<button type="button" class="xdel" data-a="coDelQuick" data-id="' + co.id + '" title="삭제하기 (Ctrl+Z로 되돌리기 · 삭제한 것에 7일 보관)" aria-label="' + esc(co.name) + ' 삭제하기">' + ICO.x + '</button>') +
        (tot ? '<span class="foldtag">접힘</span>' + sumText(tot) : '') + '</div>';
      body += coMemoInHtml(co);
    }
    if (SJ && coOpen) body += sjCoBgHtml(co);   // 업체 배경: 무엇을 고르든 그 업체 맨 위에 같은 모양(44-sjboard.js)
    if (coOpen) {
      if (full && ui.only) cs = cs.filter(function (c) { for (var x = c; x; x = parentOf(x)) if (x.id === ui.only) return true; return false; });
      var shown = cs.filter(function (c) { var p = parentOf(c); return !(p && !p.closed === !c.closed && p.companyId === co.id && isFolded(p) && ui.sel !== c.id); });
      var MI = full && ui.only ? [] : minisOf(co.id);   // 간단히 보기 PO(와 그 항차)는 큰 카드에서 빼고 아래 작은 카드로 (46-mini.js). 왼쪽 목록에서 그 PO를 누르면 자세히
      if (MI.length) shown = shown.filter(function (c) { return !inMini(c); });
      if (SJ) shown = shown.filter(pjShow);   // 신규 수주: 상황 합계 · 찾기로 거르기
      body += cs.length ? cardsHtml(shown, full) : '<div class="cgrp none"><button type="button" class="addcase" data-a="newCaseOpen" data-co="' + co.id + '">' + ICO.plus + 'PO 추가</button></div>';
      if (MI.length && full) body += miniGridHtml(MI, co.id, '간단히 보기');
      else if (MI.length && !shown.length) body += '<div class="cgrp none mnote"><button type="button" class="addcase" data-a="goMini">PO ' + MI.length + '개가 모두 간단히 보기에 있어</button></div>';
      if (full && !ui.only) {
        var closed = casesOf(co.id, true);
        if (closed.length) body += '<button type="button" class="closedb" data-a="toggleClosed" aria-expanded="' + !!ui.showClosed + '">끝난 PO ' + closed.length + '</button>' + (ui.showClosed ? cardsHtml(closed, full) : '');
      }
    }
    body += '</section>';
  });
  if (!AP && cos.length && !full) { var ML = miniAll(); if (ui.miniView) body = miniGridHtml(ML, '', ''); else if (ML.length) body += miniGridHtml(ML, '', '간단히 보기'); }
  if (full) {
    var co = IX.company[ui.co], ONLY = ui.only && IX.cs[ui.only];
    head = '<div class="bhead">' + (TNAV ? '<div class="bcrumb" hidden>' : '<div class="bcrumb">') + '<button type="button" class="lnk" data-a="goCo" data-id="">전체</button><span aria-hidden="true">›</span>' + (ONLY ? '<button type="button" class="lnk" data-a="goCo" data-id="' + co.id + '">' + esc(co.name) + '</button><span aria-hidden="true">›</span><span>' + esc(ONLY.name) + '</span>' : '<span class="bcur">' + esc(co.name) + '</span>') + '</div>' +
      (ONLY && !SJ ? '<div class="btitle"><h2 class="big"><input class="bin bttl" data-c="nameSet" data-k="case" data-id="' + ONLY.id + '" value="' + esc(ONLY.name) + '" aria-label="PO 이름"></h2></div></div>' :
      '<div class="btop"><div class="bname"><div class="btitle"><h2 class="big"><input class="bin bttl"' + ttlFit(co.name) + ' data-c="nameSet" data-k="co" data-id="' + co.id + '" value="' + esc(co.name) + '" aria-label="업체 이름"></h2>' + urgDot(urgOfCo(co), 'cod', 'co', co.id) + coAddBtn(co) + '</div>' + (SJ ? '' :   // 수주 142(사용자 "담당자 필요없어 · 칸이나 아껴"): 정식 이름 · 담당자 줄 없앰(저장 값 그대로)
      '<div class="bsub"><input class="bin bfull" data-c="coFieldSet" data-f="full" data-id="' + co.id + '" value="' + esc(co.full || '') + '" placeholder="정식 이름" aria-label="정식 이름" size="' + Math.max(6, (co.full || '').length + 2) + '"><span class="bdot" aria-hidden="true">·</span>' +
      '<input class="bin bcon" data-c="coFieldSet" data-f="contact" data-id="' + co.id + '" value="' + esc((co.contact || '').split('\n').filter(Boolean).join('  ·  ')) + '" placeholder="담당자" aria-label="담당자"></div>') + '</div>' +
      '<span class="mwrap"><textarea class="bmemo autoh" rows="1" data-i="coMemoIn" data-id="' + co.id + '" placeholder="업체 메모" aria-label="업체 메모">' + esc(co.memo || '') + '</textarea>' + '<button type="button" class="mx" data-a="coMemoClr" data-id="' + co.id + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="삭제하기">' + ICO.x + '</button>' + '</span></div></div>');
  } else head = '<div class="bhead"><div class="btitle"><h2 class="big">' + (ui.miniView ? '간단히 보기' : '전체') + '</h2></div></div>';
  if (!SJ && cos.length) head = head.slice(0, -6) + tplTabsHtml() + '</div>';   // 원래 앱: 판 | 모듈 틀 탭 (수주 앱과 같은 자리)   // 신규 수주: 판 위 오른쪽 보기 단추 (.bhead 안 맨 끝)
  if (!cos.length) body = '<div class="empty0"><strong>아직 업체와 PO가 없어.</strong><span class="mut">PO 추가로 업체와 첫 PO를 만들거나, 받아 둔 파일이 있으면 가져와.</span><div class="row"><button class="btn pri" data-a="caseNew">' + ICO.plus + 'PO 추가</button><button class="btn" data-a="import">파일에서 가져오기</button></div></div>';
  var colh = ui.miniView ? '' : cos.length && SJ ? sjColh() : cos.length ? '<div class="colh" aria-hidden="true"><div></div><div class="colg"><span class="c-in">' + ICO_L + '내부 회신 대기</span><span class="c-me">내 차례</span><span class="c-cu">고객 회신 대기' + ICO_R + '</span></div></div>' : '';
  if (AP) { if (ui.miniView) body = miniGridHtml(miniAll(), '', ''); else { body = apBodyHtml(list, full); colh = apHeadHtml(); } }   // 관리표: 업체 띠 > P\u004f 한 줄(펼치면 아래에 원래 판)
  var LF = ui.linkFrom && IX.item[ui.linkFrom];
  var banner = LF ? '<div class="linkbar"><span class="cdot on"></span><span class="tx"><b>' + esc(itemText(LF)) + '</b> ' + (SJ ? '→ 이을 줄을 눌러 (이미 이어진 줄을 누르면 끊김 · Esc 취소)' : '다음으로 이어질 줄의 점을 눌러.') + '</span><button class="btn md pri" data-a="linkEnd">완료</button></div>' : '';
  if (SJ && cos.length) banner += pjTopHtml();   // 신규 수주: 칸 머리 위에 상황 합계 · 챙길 것 · 찾기 (51-sjproj.js)
  lastCols = 1;
  return '<main class="main board' + (SJ ? sjMainCls() : '') + (LF ? ' linking' : '') + (full ? ' inco' : '') + (TKPM ? ' tkpon' + (TKPM === 'd' ? ' tkdock' : '') + '" style="' + tkpStyle() : RDM ? rdCls() + '" style="' + rdStyle() : '') + '">' + railHtml(cos) +
    '<section class="bpane">' + (SJ ? sjTabStrip() : '') + (tnOn() ? tnHtml(cos) : '') + (TKPM ? '<div class="tkps">' : '') + '<div class="scroll bscroll bd" data-sc="board">' + (full ? '<div class="bstick">' + head + banner + colh + '</div>' : head + banner + colh) + body +   // 업체 안: 경로 · 이름 · 메모 · 칸 머리를 한 덩어리로 위에 고정
    pcvBar() + '<div class="bend" aria-hidden="true"></div></div>' + (TKPM ? tkpHtml(list, full) + '</div>' : '') + '</section>' +   // 수주 132: 오른쪽 할 일 판(66-tkp.js)
    '<datalist id="hcModels">' + knownModels().map(function (m) { return '<option value="' + esc(m) + '">'; }).join('') + '</datalist></main>';
}
var ICO_GO = '<svg class="cgo" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>';
/* 업체 안으로 들어가기 / 전체로 나오기. 브라우저 · 폰의 뒤로 가기로도 나옴 (주소는 안 바꿈) */
ACT.goCo = function (el, e) {
  if (e) e.stopPropagation();
  if (e && e.detail > 1 && el.closest('.rail')) return;   // 두 번 누르기 = 이름 바꾸기, 열고 닫기는 한 번만
  var id = el.getAttribute('data-id') || ''; if (id && !IX.company[id]) id = '';
  if ((ui.co || '') === id && !ui.miniView) {
    if (id && ui.only) { ui.only = ''; ui.sel = ''; ui.railOpen = ui.railOpen || {}; ui.railOpen[id] = 1; saveUi(); render(); }
    else if (id) ACT.railFold(el);
    return;
  }
  if (id) { ui.railOpen = ui.railOpen || {}; ui.railOpen[id] = 1; saveUi(); }
  closeFloat(); ui.miniView = 0; ui.miniPick = 0; ui.co = id; ui.only = ''; ui.sel = ''; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = '';
  try { if (id) history.pushState({ hcCo: id }, ''); else history.replaceState({ hcCo: '' }, ''); } catch (x) {}
  render();
  var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};
window.addEventListener('popstate', function (e) {
  if (!mode) return;
  var id = (e.state && e.state.hcCo) || ''; ui.co = IX.company[id] ? id : ''; ui.miniView = !ui.co && e.state && e.state.hcMini ? 1 : 0; ui.only = (e.state && e.state.hcOnly && IX.cs[e.state.hcOnly]) ? e.state.hcOnly : '';
  closeFloat(); ui.sel = ''; ui.add = null; if (typing()) pendingRender = true; else render();
});
ACT.toggleClosed = function () { ui.showClosed = !ui.showClosed; render(); };
ACT.caseReopen = function (el, e) { if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')]; if (c) change(function () { c.closed = false; touch('cases', c); }, '다시 열었어: ' + c.name); };

/* 왼쪽 목록도 끌어서 순서 바꾸기: 업체 폴더끼리, 같은 업체 안 건끼리 */
var rdg = null, railJustDragged = 0;
document.addEventListener('mousedown', function (e) {
  if (e.button !== 0 || TOUCH || !e.target.closest) return;
  var b = e.target.closest('.rail .rco, .rail .ri.k'); if (!b || e.target.closest('.rtw,.rin,[data-a="urgCycle"]')) return;
  var co = b.classList.contains('rco'), id = co ? b.querySelector('[data-a="goCo"]').getAttribute('data-id') : b.getAttribute('data-id');
  rdg = { el: b, co: co, id: id, x: e.clientX, y: e.clientY, on: false };
});
/* 빌드 70 (사용자: "PO · 항차는 딱 그 업체 안에서만 움직이게, 블록이 그 밖으로는 못 나가게"): 놓을 수 있는 자리 = 같은 업체 안의 같은 층.
 * PO는 자기 업체 안에서 순서만, 항차(1차 · 2차)는 같은 업체의 다른 PO 밑으로는 옮길 수 있음. 다른 업체 줄은 밀리지도, 파란 선이 뜨지도 않음 */
function railSibs() {
  if (rdg.co) return [].slice.call(document.querySelectorAll('.rail .rco'));
  var c = IX.cs[rdg.id]; if (!c) return [];
  var lot = isLot(c);
  var sec = rdg.el.closest('.rsecb');
  return [].filter.call(document.querySelectorAll('.rail .ri.k'), function (x) { var y = IX.cs[x.getAttribute('data-id')]; return y && isLot(y) === lot && !!y.closed === !!c.closed && y.companyId === c.companyId && x.closest('.rsecb') === sec; });
}
/* 끌어 놓은 자리가 같은 업체의 다른 PO 밑이면 그쪽으로 옮기고 그 자리 순서에 넣음. 같은 곳이면 순서만. 다른 업체로는 안 옮김 */
function railMove(dr, t, pos) {
  var tp = parentOf(t), dp = parentOf(dr);
  if (t.companyId !== dr.companyId) return;
  if (t.companyId === dr.companyId && (tp ? tp.id : '') === (dp ? dp.id : '')) return caseDrop({ id: t.id, pos: pos, dr: dr.id });
  change(function () {
    var co = t.companyId;
    if (isLot(dr) && tp) dr.parent = tp.id;
    [dr].concat(isLot(dr) ? [] : lotsOfOrder(dr)).forEach(function (x) { x.companyId = co; touch('cases', x); });
    var list = Object.keys(IX.cs).map(function (k) { return IX.cs[k]; }).filter(function (x) { return x.companyId === co && !!x.closed === !!t.closed && x.id !== dr.id && isLot(x) === isLot(dr) && (!tp || x.parent === tp.id); })
      .sort(function (a, b) { return (a.order || 0) - (b.order || 0) || (a.c || 0) - (b.c || 0); });
    var i = list.indexOf(t); list.splice(i < 0 ? list.length : pos === 'after' ? i + 1 : i, 0, dr);
    list.forEach(function (x, k) { if (x.order !== k + 1) { x.order = k + 1; touch('cases', x); } });
    if (ui.railOpen) ui.railOpen[co] = 1;
  }, '옮겼어');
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
    var g = dgEl('rghost', 'rghost', ''), gc = SJ && !rdg.co && IX.cs[rdg.el.getAttribute('data-id')];
    if (gc) { var gt = document.createElement('div'); gt.className = 'gtx'; gt.textContent = isLot(gc) ? sjRailLot(gc) + ' ' + sjRailName(gc) : (rfqIs(gc) ? 'RFQ ' + (gc.name || '') : 'P\u004f ' + (sjPoNum(gc) || gc.name || '')).trim(); g.appendChild(gt); }   // 수주 P\u004f · 항차 줄: 목록 밖에선 두 층 모양이 깨져서(검사 F033) 글만
    else if (SJ && rdg.co) { var gd = document.createElement('div'), gn = blk.matches('[data-id]') ? blk : blk.querySelector('[data-id]'), gm = gn && IX.company[gn.getAttribute('data-id')]; gd.className = 'gtx co'; gd.textContent = gm ? gm.name : blk.textContent.trim(); g.appendChild(gd); }   // 업체 줄도 이름만(r20, 검사 F207: 반투명 줄 그림이 밑의 글과 겹쳐 보였음)
    else g.appendChild(blk.cloneNode(true)); g.style.width = r0.width / z + 'px';
    var gk = function (x) { if (rdg.co) return ''; var y = IX.cs[x.getAttribute('data-id')]; return y ? (isLot(y) ? y.parent : y.companyId) : ''; };   // 같은 묶음(같은 업체 · 같은 PO)
    rdg.g = gk(rdg.el);
    rdg.sibs = railSibs().map(function (x) { var b = rdg.co ? x : (x.closest('.rk') || x), r = b.getBoundingClientRect(); return { el: x, blk: b, top: r.top, h: r.height, mid: r.top + r.height / 2, g: gk(x) }; });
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
    if (sb.g !== rdg.g) d = 0;   // 다른 업체 · 다른 PO 줄은 밀지 않고, 놓을 자리에 파란 선만
    var nx2 = rdg.co && sb.blk.nextElementSibling, els = [sb.blk].concat(nx2 && nx2.classList.contains('rkids') ? [nx2] : []);
    els.forEach(function (x) { x.style.transform = d ? 'translateY(' + d / z + 'px)' : ''; });
  });
  rdg.at = down ? { el: down.el, pos: 'before' } : up ? { el: up.el, pos: 'after' } : null;
  [].forEach.call(document.querySelectorAll('.rail .rdb,.rail .rda'), function (x) { x.classList.remove('rdb', 'rda'); });
  var tg = rdg.at && rdg.sibs.filter(function (sb) { return sb.el === rdg.at.el; })[0];
  if (tg && tg.g !== rdg.g) rdg.at.el.classList.add(rdg.at.pos === 'before' ? 'rdb' : 'rda');
});
function rdgStop() {
  [].forEach.call(document.querySelectorAll('.rail [style*="translateY"]'), function (x) { x.style.transform = ''; });
  [].forEach.call(document.querySelectorAll('.rail .rdsrc'), function (x) { x.classList.remove('rdsrc'); });
  [].forEach.call(document.querySelectorAll('.rail .rdb,.rail .rda'), function (x) { x.classList.remove('rdb', 'rda'); });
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
  } else { var D = IX.cs[r.id], TT = IX.cs[tid]; if (D && TT) railMove(D, TT, r.at.pos); }
});
document.addEventListener('click', function (e) { if (Date.now() - railJustDragged < 300 && e.target.closest && e.target.closest('.rail')) { e.preventDefault(); e.stopPropagation(); } }, true);

/* 왼쪽 목록 폭: 오른쪽 경계를 잡아 좌우로. 이 기기에 기억 */
function applyRailW() { var w = +lsGet('hc_railw', 0), ds = document.documentElement.style; if (w) { ds.setProperty('--rail-w', w + 'px'); ds.setProperty('--rail-wo', w + 'px'); } else { ds.removeProperty('--rail-w'); ds.removeProperty('--rail-wo'); } }
applyRailW();
var rsz = null;
document.addEventListener('mousedown', function (e) { if (e.button !== 0 || !e.target.closest || !e.target.closest('.rsz') || railOff()) return; e.preventDefault(); var r = document.querySelector('.rail').getBoundingClientRect(); rsz = { x: e.clientX, w: r.width / (window.ZM || 1) }; document.documentElement.classList.add('resizing'); });
document.addEventListener('mousemove', function (e) { if (!rsz) return; e.preventDefault(); var w = Math.round(Math.max(160, Math.min(480, rsz.w + (e.clientX - rsz.x) / (window.ZM || 1)))); rsz.cur = w; document.documentElement.style.setProperty('--rail-w', w + 'px'); document.documentElement.style.setProperty('--rail-wo', w + 'px'); });
document.addEventListener('mouseup', function () { if (!rsz) return; var moved = rsz.cur; if (moved) lsSet('hc_railw', rsz.cur); rsz = null; document.documentElement.classList.remove('resizing'); railJustDragged = Date.now(); if (!moved) railFitW(); if (typeof tkpFix === 'function') setTimeout(tkpFix, 0); });   // 목록 폭이 바뀌면 오른쪽 할 일 판 폭 다시(66-tkp.js)
/* 목록 오른쪽 경계를 누르면(끌지 않고) = 글이 안 겹치고 안 잘리는 가장 좁은 폭(엑셀 열 경계 두 번 누르기처럼, 12/19 밤 사용자 "딱 안 겹치는 최소 크기로").
 * 잴 때만 줄 안 칸을 안 줄이고 오른쪽 몰기(margin auto)를 풀어 글 본래 길이를 잼 → 가장 긴 줄 + 오른쪽 숫자 자리 */
function railFitW() {
  var rail = document.querySelector('.rail'); if (!rail) return;
  var Z = window.ZM || 1; rail.classList.add('rmeas');
  var R = rail.getBoundingClientRect(), need = 0;
  [].forEach.call(rail.querySelectorAll('.ri, .rsech, .rhd'), function (ri) {
    if (!ri.offsetWidth) return;
    var b = ri.getBoundingClientRect(), cs = getComputedStyle(ri), last = 0;
    [].forEach.call(ri.children, function (ch) { if (!ch.offsetWidth || getComputedStyle(ch).position === 'absolute') return; var r = ch.getBoundingClientRect(); last = Math.max(last, r.left + Math.max(r.width, ch.scrollWidth * Z)); });
    if (!last) return;
    need = Math.max(need, (last - R.left) + (parseFloat(cs.paddingRight) || 0) * Z + (R.right - b.right) + 6 * Z);
  });
  rail.classList.remove('rmeas');
  if (!need) return;
  var w = Math.round(Math.max(160, Math.min(480, need / Z)));
  lsSet('hc_railw', w); document.documentElement.style.setProperty('--rail-w', w + 'px'); document.documentElement.style.setProperty('--rail-wo', w + 'px');
}
document.addEventListener('dblclick', function (e) { if (e.target.closest && e.target.closest('.rsz') && !railOff()) { railFitW(); if (typeof tkpFix === 'function') setTimeout(tkpFix, 0); } });

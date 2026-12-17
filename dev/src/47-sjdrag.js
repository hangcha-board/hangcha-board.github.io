/* ───────── 신규 수주: 줄 끌기 (SJ에서만. 원래 앱 끌기는 40-board.js 그대로) ─────────
 * 잡은 줄이 반투명하게 손을 따라오고(원래 앱과 같은 규칙), 같은 이슈 · 같은 묶음 안 순서는 다른 줄 · 층이 밀려나며 자리가 열림.
 * 다른 이슈 · 다른 카드 · 하위로 넣기 · 동시에는 놓을 자리에 파란 테 · 이름표.
 *  · 다른 줄 위 가장자리(위 30% · 아래 30%) = 그 앞 · 뒤 새 층(순서 줄) / 그 앞 · 뒤 줄(이슈 없는 줄 · 하위 · 만약)
 *  · 다른 줄 한가운데 = 그 줄의 하위로
 *  · 이슈 안 빈 칸, 다른 층과 같은 높이 = 그 층에 '동시에'(옆으로 끌면 누구 차례만 바뀜)
 *  · 이슈 입력줄 높이 = 그 칸 맨 아래 새 층 · 이슈 머리 = 그 이슈 맨 아래
 *  · 맨 위 묶음 = 이슈 없는 줄 · 다른 PO · 항차 카드 = 그리로 옮김(딸린 하위 · 만약도 같이)
 *  · 이슈 머리(◆ 글)를 잡으면 이슈째: 다른 이슈 앞 · 뒤, 다른 카드로 */
var sg = null, sgAt = null;
/* 밀어내기: 같은 이슈(또는 맨 위 묶음) 안에서 앞 · 뒤로 옮길 때, 들어갈 자리 뒤의 줄 · 층을 잡은 높이만큼 아래로 */
function sjUnpush() { if (sg && sg.pushed) { sg.pushed.forEach(function (x) { x.style.transform = ''; x.classList.remove('sjpush'); if (x !== sg.el && !x.contains(sg.el)) x.classList.remove('dsrc'); }); sg.pushed = null; } }
function sjPush(a) {
  sjUnpush(); if (!sg || !a) return false;
  var z = window.ZM || 1, L = [], d, src = null, sdy = 0;
  if ((a.mode === 'ibefore' || a.mode === 'iafter') && a.sec) {   // 이슈째: 사이 이슈들이 밀려나고, 잡은 이슈 자리(반투명)가 들어갈 자리로
    var body = a.sec.parentNode, all = [].filter.call(body.children, function (x) { return x.classList.contains('sji') && !x.classList.contains('sjbase'); }), ti = all.indexOf(a.sec);
    if (ti < 0) return false;
    var me = sg.el.closest('.sji'), si = all.indexOf(me), ins = a.mode === 'ibefore' ? ti : ti + 1, gap = 10 * z;
    d = (me ? me.getBoundingClientRect().height : 60) + gap;
    if (si < 0) all.slice(ins).forEach(function (x) { L.push(x); });   // 다른 카드에서 옴: 뒤가 밀려 자리만 열림
    else if (ins < si) { all.slice(ins, si).forEach(function (x) { L.push(x); }); src = me; sdy = all[ins].getBoundingClientRect().top - me.getBoundingClientRect().top; }
    else if (ins > si + 1) { all.slice(si + 1, ins).forEach(function (x) { L.push(x); }); d = -d; src = me; sdy = all[ins - 1].getBoundingClientRect().bottom - me.getBoundingClientRect().bottom; }
  } else if ((a.mode === 'before' || a.mode === 'after') && a.ln) {
    var sec = a.ln.closest('.sji'), sme = sg.el.closest('.sji'); if (!sec || sec !== sme) return false;   // 다른 이슈로 갈 땐 파란 선
    var cell = a.ln.closest('.sjcl'), g = cell && cell.parentNode; if (!cell || !g) return false;
    var row = parseInt(getComputedStyle(cell).gridRowStart, 10) || 0, lns = [].slice.call(cell.querySelectorAll('.ln[data-id]')), k = lns.indexOf(a.ln);
    var from = a.mode === 'before' ? k : k + 1, whole = from <= 0;
    var sub = {}; subTree(IX.item[sg.id] || {}).forEach(function (x) { sub[x.id] = 1; });   // 잡은 줄 + 딸린 하위 = 한 덩어리
    var S = [].filter.call(sme.querySelectorAll('.ln[data-id]'), function (x) { return x === sg.el || sub[x.getAttribute('data-id')]; }).map(function (x) { return x.closest('.lu') || x; });
    lns.slice(Math.max(0, from)).forEach(function (x) { if (x !== sg.el && !sub[x.getAttribute('data-id')]) L.push(x.closest('.lu') || x); });
    [].forEach.call(g.children, function (x) { if (x === cell || x.classList.contains('sjbg') || x.classList.contains('sjband')) return; var r = parseInt(getComputedStyle(x).gridRowStart, 10) || 0; if (r > row || (whole && r === row)) L.push(x); });
    [].forEach.call(sec.querySelectorAll('.sjg ~ *'), function (x) { L.push(x); });
    var top = Infinity, bot = -Infinity; S.forEach(function (x) { var q = x.getBoundingClientRect(); top = Math.min(top, q.top); bot = Math.max(bot, q.bottom); });
    d = bot - top + 8 * z;
    var tr = a.ln.getBoundingClientRect(); sdy = (a.mode === 'before' ? tr.top : tr.bottom + 8 * z) - top;
    src = S;   // 잡은 줄(반투명) + 하위는 열린 자리로
  } else return false;
  var SS = src ? [].concat(src) : [];
  L = L.filter(function (x, i2) { return L.indexOf(x) === i2 && SS.indexOf(x) < 0 && !x.contains(sg.el); });
  L.forEach(function (x) { x.classList.add('sjpush'); x.style.transform = 'translateY(' + d / z + 'px)'; });
  if (sdy) SS.forEach(function (x) { var dd = sdy - (L.some(function (y) { return y !== x && y.contains(x); }) ? d : 0); x.classList.add('sjpush', 'dsrc'); x.style.transform = 'translateY(' + dd / z + 'px)'; L.push(x); });
  sg.pushed = L; return true;
}
function sgStop() {
  sjUnpush(); clearDropMarks(); document.documentElement.classList.remove('dragging');
  [].forEach.call(document.querySelectorAll('.dsrc,.sjdrop,.sjib,.sjia'), function (x) { x.classList.remove('dsrc', 'sjdrop', 'sjib', 'sjia'); });
  ['dghost', 'dlabel'].forEach(function (id) { var el = document.getElementById(id); if (el) el.remove(); });
  sg = null; sgAt = null;
}
/* 마우스와 폰(길게 누른 뒤 움직이기, 40-board.js 터치 처리)이 같은 함수를 씀 */
function sgDown(e) {
  if (e.button !== 0 || ui.editItem || ui.editCase || !e.target.closest) return;
  var ln = e.target.closest('.main.sj .ln[data-sdg]'); if (!ln) return;
  if (e.target.closest('input,textarea,select,a') || (e.target.closest('button') && !e.target.closest('.ln .tail button'))) return;
  sg = { id: ln.getAttribute('data-id'), el: ln, x: e.clientX, y: e.clientY, on: false };
}
function sgMove(e) {
  if (!sg) return;
  if (!(e.buttons & 1)) { sgStop(); return; }
  var it = IX.item[sg.id]; if (!it) { sgStop(); return; }
  if (!sg.on) {
    if (Math.abs(e.clientX - sg.x) + Math.abs(e.clientY - sg.y) < 5) return;
    sg.on = true; document.documentElement.classList.add('dragging');
    try { window.getSelection().removeAllRanges(); } catch (x) {}
    var z = window.ZM || 1, r0 = sg.el.getBoundingClientRect(), g = dgEl('dghost', 'dghost2', ''), cl = (sjIsHead(it) ? sg.el.closest('.sjih') : sg.el).cloneNode(true);
    cl.classList.remove('csel'); g.appendChild(cl); g.style.width = Math.min(r0.width, 520) / z + 'px'; sg.gx = sg.x - r0.left; sg.gy = sg.y - r0.top;
    (sjIsHead(it) ? sg.el.closest('.sji') : sg.el).classList.add('dsrc');
  }
  e.preventDefault();
  var z2 = window.ZM || 1, gh = document.getElementById('dghost'); if (gh) { gh.style.left = (e.clientX - sg.gx) / z2 + 'px'; gh.style.top = (e.clientY - sg.gy) / z2 + 'px'; }
  clearDropMarks(); [].forEach.call(document.querySelectorAll('.sjdrop,.sjib,.sjia'), function (x) { x.classList.remove('sjdrop', 'sjib', 'sjia'); });
  var lab = dgEl('dlabel', 'dlabel'); lab.style.display = 'none';
  sjUnpush();   // 밀린 자리 말고 원래 자리로 판단(같은 일 안에서 다시 밀기 때문에 화면은 안 깜빡임)
  sgAt = sjDropAt(it, e.clientX, e.clientY);
  if (!sgAt) return;
  var a = sgAt, r;
  if (sjPush(a)) { var gp = document.getElementById('dghost'); if (gp) gp.classList.remove('gnest'); return; }   // 밀려나며 자리가 열림: 선 · 이름표 없음
  if (a.ln) { a.ln.classList.add(a.mode === 'into' ? 'dinto' : a.mode === 'before' ? 'dbefore' : 'dafter'); r = a.ln.getBoundingClientRect(); }
  else if (a.sec) { a.sec.classList.add(a.mode === 'ibefore' ? 'sjib' : a.mode === 'iafter' ? 'sjia' : 'sjdrop'); r = a.sec.getBoundingClientRect(); }
  if (a.label && r) { lab.textContent = a.label; lab.style.display = ''; lab.style.top = (e.clientY - 11) / z2 + 'px'; lab.style.left = (Math.min(r.right, window.innerWidth - 160) - 8) / z2 + 'px'; }
  var gg = document.getElementById('dghost'); if (gg) gg.classList.toggle('gnest', a.mode === 'into');
}
function sgUp(e) {
  if (!sg) return;
  var on = sg.on, at = sgAt, id = sg.id; sgStop();
  if (!on) return;
  dragJustEnded = Date.now();
  var it = IX.item[id]; if (!it || !at) { render(); return; }
  sjDrop(it, at);
}
if (SJ && !TOUCH) {
  document.addEventListener('mousedown', sgDown);
  document.addEventListener('mousemove', sgMove);
  document.addEventListener('mouseup', sgUp);
  window.addEventListener('blur', function () { if (sg) sgStop(); });
  document.addEventListener('keydown', function (e) { if (sg && e.key === 'Escape') { sgStop(); dragJustEnded = Date.now(); } }, true);
}
/* 격자의 열 경계(화면 x): 배경 | 기둥 | 내부 | 내 차례 | 고객 */
function sjColAt(g, x) {
  var r = g.getBoundingClientRect(), z = window.ZM || 1, w = getComputedStyle(g).gridTemplateColumns.split(' ').map(function (v) { return parseFloat(v) * z; }), acc = r.left, edges = [];
  w.forEach(function (v) { edges.push([acc, acc + v]); acc += v; });
  if (edges.length < 9) return 'me';
  if (edges[6][1] - edges[6][0] < 1) return x < edges[4][0] && x < edges[2][1] ? 's' : '';   // 폰: 칸이 하나 = 누구 차례는 그대로 둠
  if (x < edges[4][0]) return x < edges[2][0] ? 's' : 'in';
  if (x < (edges[5][0] + edges[5][1]) / 2) return 'in';
  if (x < (edges[7][0] + edges[7][1]) / 2) return 'me';
  return 'cu';
}
/* 마우스 자리 → 놓을 자리 */
function sjDropAt(it, x, y) {
  var under = document.elementFromPoint(x, y); if (!under || !under.closest) return null;
  var head = sjIsHead(it), SIDE = function (k) { return SJ_SIDE[k] ? ' · ' + SJ_SIDE[k] : ''; };
  var sec = under.closest('.main.sj .sji'), crow = under.closest('.main.sj .crow.sjr[data-id]');
  if (head) {   // 이슈째: 다른 이슈 앞 · 뒤 · 다른 카드
    if (sec && sec.getAttribute('data-id') && sec.getAttribute('data-id') !== it.id) { var sr = sec.getBoundingClientRect(), bf = y < sr.top + sr.height / 2; return { mode: bf ? 'ibefore' : 'iafter', t: IX.item[sec.getAttribute('data-id')], sec: sec, label: bf ? '이 이슈 앞으로' : '이 이슈 뒤로' }; }
    if (crow && crow.getAttribute('data-id') !== it.caseId) return { mode: 'case', cid: crow.getAttribute('data-id'), sec: crow, label: '이 카드로 옮기기' };
    return null;
  }
  var ln = under.closest('.main.sj .sjbody .ln[data-id]'), t = ln && IX.item[ln.getAttribute('data-id')];
  if (t && (t.id === it.id || isUnder(t, it))) return null;
  if (t) {
    var rr = ln.getBoundingClientRect(), f = (y - rr.top) / Math.max(1, rr.height), tr = sjRole(t);
    if (tr === 'head') return { mode: 'head', h: t, sec: ln.closest('.sji'), label: '이 이슈 맨 아래 새 층으로' };
    if (tr !== 'mid' && sjK(it) !== 'ev' && f >= 0.3 && f <= 0.7 && t.id !== it.id && !isUnder(t, it) && !(it.parent === t.id && sjRole(it) === 'sub')) return { mode: 'into', t: t, ln: ln, label: '하위로 넣기' };
    var bf2 = f < 0.5;
    return { mode: bf2 ? 'before' : 'after', t: t, ln: ln, label: tr === 'seq' ? (bf2 ? '앞에 새 층으로' : '뒤에 새 층으로') : bf2 ? '이 줄 앞으로' : '이 줄 뒤로' };
  }
  if (sec) {
    var g = sec.querySelector('.sjg'), col = g ? sjColAt(g, x) : 'me'; if (col === 's') return null;
    var hid = sec.getAttribute('data-id'), h = hid && IX.item[hid];
    if (!h) { var cid0 = sec.getAttribute('data-case'); return { mode: 'loose', cid: cid0, col: col, sec: sec, label: (cid0 === it.caseId ? '이슈 없는 줄로' : '이 카드 이슈 없는 줄로') + SIDE(col) }; }
    var sp = [].filter.call(sec.querySelectorAll('.sjsp[data-k]'), function (s) { var r = s.getBoundingClientRect(); return y >= r.top && y < r.bottom; })[0];
    var k = sp ? +sp.getAttribute('data-k') : -1;
    if (sp && k >= 0) { var mine = sjState(h).T[k] && sjState(h).T[k].items.indexOf(it) >= 0; if (mine && !col) return null; return { mode: 'join', h: h, k: k, col: col, sec: sec, label: mine ? '누구 차례: ' + SJ_SIDE[col] : (k + 1) + '층에 동시에' + SIDE(col) }; }
    return { mode: 'end', h: h, col: col, sec: sec, label: '맨 아래 새 층' + SIDE(col) };
  }
  if (crow && crow.getAttribute('data-id') !== it.caseId) return { mode: 'case', cid: crow.getAttribute('data-id'), sec: crow, label: '이 카드로 옮기기' };
  return null;
}
/* 줄을 지금 자리에서 뗄 때: 바로 다음 줄이 이 줄과 '동시에'였으면 그 줄이 층 첫 줄이 됨 */
function sjDetach(it) {
  var p = parentOf2(it), sib = p ? sjKids(p) : sjTops(it.caseId), i = sib.indexOf(it), nx = i >= 0 ? sib[i + 1] : null;
  if (nx && nx.par && !it.par) { delete nx.par; touch('items', nx); }
}
/* 다른 카드로: 딸린 하위 · 만약 · 메일 기록도 같이 */
function sjMoveCase(it, cid) {
  if (it.caseId === cid) return;
  [it].concat(subTree(it)).forEach(function (x) {
    x.caseId = cid; x.stepId = ''; touch('items', x);
    doc.logs.forEach(function (l) { if (l.itemId === x.id && !l.del) { l.caseId = cid; l.stepId = ''; l.u = now(); } });
  });
}
/* 층 묶음(동시에로 이어진 줄들): 첫 줄 ~ 마지막 줄 */
function sjGroup(t) {
  var p = parentOf2(t), sib = p ? sjKids(p) : [t], i = sib.indexOf(t), a = i, b = i;
  while (a > 0 && sib[a].par && sjK(sib[a - 1]) !== 'ev') a--;
  while (b + 1 < sib.length && sib[b + 1].par) b++;
  return { first: sib[a], last: sib[b] };
}
function sjDrop(it, at) {
  var msg = '옮겼어';
  change(function () {
    sjDetach(it);
    var m = at.mode;
    if (m === 'ibefore' || m === 'iafter') {   // 이슈째 순서
      sjMoveCase(it, at.t.caseId); it.parent = '';
      var tops = sjTops(at.t.caseId).filter(function (x) { return x.id !== it.id; }), i = tops.indexOf(at.t);
      tops.splice(m === 'ibefore' ? i : i + 1, 0, it); sjRenum(tops); msg = '이슈 순서를 바꿨어'; return;
    }
    if (m === 'case') { sjMoveCase(it, at.cid); it.parent = ''; delete it.par; if (sjRole(it) === 'if' || sjK(it) === 'if') delete it.kind; reindex(); sjAppendO(it, sjTops(at.cid).concat([it])); msg = '다른 카드로 옮겼어'; return; }
    if (m === 'into') {
      sjMoveCase(it, at.t.caseId); it.parent = at.t.id; delete it.par; delete it.kind;   // 하위는 할 일
      reindex(); sjAppendO(it, sjKids(at.t).concat([it])); msg = '하위로 넣었어'; return;
    }
    if (m === 'head' || m === 'end') {
      var h = at.h; sjMoveCase(it, h.caseId); it.parent = h.id; delete it.par; if (sjK(it) === 'if') delete it.kind;
      if (at.col) sjSetCol(it, at.col);
      reindex(); var sb = sjKids(h).filter(function (x) { return x.id !== it.id; }); sb.push(it); sjRenum(sb); msg = '맨 아래 새 층으로 옮겼어'; return;
    }
    if (m === 'join') {
      var h2 = at.h, st = sjState(h2), ly = st.T[at.k]; if (!ly) return;
      var mine = ly.items.indexOf(it) >= 0;
      if (at.col) sjSetCol(it, at.col);
      if (mine) { msg = '누구 차례: ' + SJ_SIDE[at.col]; return; }
      sjMoveCase(it, h2.caseId); it.parent = h2.id; if (sjK(it) === 'if' || sjK(it) === 'ev') delete it.kind;
      var last = ly.items[ly.items.length - 1], sb2 = sjKids(h2).filter(function (x) { return x.id !== it.id; }), j = sb2.indexOf(last);
      sb2.splice(j + 1, 0, it); it.par = 1; sjRenum(sb2); msg = (at.k + 1) + '층에 동시에'; return;
    }
    if (m === 'loose') {
      sjMoveCase(it, at.cid); it.parent = ''; delete it.par; if (sjK(it) === 'if') delete it.kind;
      if (at.col) sjSetCol(it, at.col);
      reindex(); var tp = sjTops(at.cid).filter(function (x) { return x.id !== it.id; }), li = -1; tp.forEach(function (x, q) { if (!sjIsHead(x)) li = q; });
      tp.splice(li + 1, 0, it); sjRenum(tp); msg = '이슈 없는 줄로 옮겼어'; return;
    }
    if (m === 'before' || m === 'after') {
      var t = at.t, tr = sjRole(t), p = parentOf2(t);
      sjMoveCase(it, t.caseId); it.parent = p ? p.id : '';
      if (tr === 'if') it.kind = 'if'; else if (sjK(it) === 'if') delete it.kind;
      delete it.par;
      var anchor = t, after = m === 'after';
      if (tr === 'seq') { var gp = sjGroup(t); anchor = after ? gp.last : gp.first; }
      reindex();
      var sib = (p ? sjKids(p) : sjTops(t.caseId)).filter(function (x) { return x.id !== it.id; }), k2 = sib.indexOf(anchor);
      sib.splice(k2 < 0 ? sib.length : after ? k2 + 1 : k2, 0, it); sjRenum(sib); msg = '순서를 바꿨어';
    }
  }, msg);
}

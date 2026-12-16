/* ───────── 신규 수주: 구상 탭 (순서도, 명세 5-5) — 판과 같은 자료를 이슈마다 순서도로 ─────────
 * 맨 위 = 짙은 남색 '일어난 일' 상자(왼쪽에 배경 쪽지). 아래로 층(번호 동그라미 · ↓), 동시에인 줄은 '동시에' 테 안에 쌓음.
 * 만약 = 오른쪽으로 점선 화살표 + '안 되면'. 여러 개면 아래로 쌓고, 그 밑 만약은 다시 오른쪽으로.
 * 상자 자리는 자동(그린 뒤 높이를 재서 놓음). 상자끼리 · 선과 글이 겹치지 않게 열(만약 깊이)과 줄(층)을 나눔.
 * 키보드: 방향키 = 상자 옮겨 다니기, Enter = 같은 급으로 아래에 하나 더, Tab = 오른쪽에 만약, F2 = 고치기, Delete = 지우기, Shift+Tab = 만약을 윗급으로 */
var SJF = { W: 236, G: 70, FP: 10, FT: 22, VG: 18, LG: 40, NW: 210, NG: 44, CG: 28 };
ui.fsel = ''; ui.fedit = ''; ui.fnew = null;   // fnew: {mode:'seq'|'if', ref:줄 id, h:이슈 id}
var SJFL = {};   // 이슈 id → 그린 나무 (자리 잡기용)
function sjFlowIssues() {
  var out = [];
  sjRepScope().forEach(function (g) { g.cases.forEach(function (c) { sjHeads(c.id, false).forEach(function (h) { out.push({ c: c, h: h }); }); }); });
  return out;
}
/* 나무: 머리 → 층(줄 · 동시에 묶음 · 중간 일어난 일) → 줄마다 만약(오른쪽) */
function sjFlowNode(x, col) {
  var n = { id: x.id, it: x, col: col, ifs: [] };
  sjIfs(x).forEach(function (k) { if (!k.ended) n.ifs.push(sjFlowNode(k, col + 1)); });
  var F = ui.fnew; if (F && F.mode === 'if' && F.ref === x.id) n.ifs.push({ id: '', nw: 1, col: col + 1, ifs: [] });
  if (F && F.mode === 'ifafter') n.ifs.forEach(function (c, i) { if (c.id === F.ref) n.ifs.splice(i + 1, 0, { id: '', nw: 1, col: col + 1, ifs: [] }); });
  return n;
}
function sjFlowTree(h) {
  var st = sjState(h), T = { h: h, st: st, rows: [] }, k = 0, F = ui.fnew;
  var live = sjKids(h).filter(function (x) { return !x.ended; });
  var U = sjUnits(live);
  U.forEach(function (u) {
    if (sjK(u[0]) === 'ev') T.rows.push({ ev: sjFlowNode(u[0], 0) });
    else { var li = -1; st.T.forEach(function (ly, i) { if (ly.items.indexOf(u[0]) >= 0) li = i; }); T.rows.push({ n: ++k, li: li, items: u.map(function (x) { return sjFlowNode(x, 0); }) }); }
    if (F && F.mode === 'seq' && u.some(function (x) { return x.id === F.ref; })) T.rows.push({ n: ++k, li: -1, items: [{ id: '', nw: 1, col: 0, ifs: [] }] });
  });
  if (F && F.mode === 'seq' && F.ref === h.id) T.rows.unshift({ n: 0, li: -1, items: [{ id: '', nw: 1, col: 0, ifs: [] }] });
  var m = 0; T.rows.forEach(function (r) { if (!r.ev) r.n = ++m; });
  return T;
}
function sjFlowBox(n, cls) {
  var W = SJF.W, style = ' style="width:' + W + 'px"';
  if (n.nw) return '<div class="fbx fnew' + (cls || '') + '" data-fx="' + n.col + '"' + style + '><textarea rows="1" class="ftx autoh sjnewf" data-fk="fnew" data-e="fNewSave" data-nl="1" placeholder="여기에 입력하고 Enter" aria-label="새 상자"></textarea></div>';
  var x = n.it, r = sjRole(x), k = colKey(x), p = personOf(x), ed = ui.fedit === x.id, sel = ui.fsel === x.id;
  var c = 'fbx' + (r === 'if' ? ' fk-if fi-' + sjIfState(x) : sjK(x) === 'ev' ? ' fk-ev' : ' fk-seq') + (sjDone(x) ? ' f-dn' : '') + (sjFailed(x) ? ' f-fl' : '') + (n.now ? ' f-now' : '') + (sel ? ' fsel' : '') + (urgOwn(x) ? ' u-' + urgOwn(x) : '') + (cls || '');
  var top = '';
  if (sjK(x) === 'ev') top = '<span class="flab">일어난 일</span><span class="fdate">' + esc(fmtMD((parseRdd(x.at || '') || {}).t || x.c)) + '</span>';
  else {
    top = (r === 'if' ? '<span class="sjifc">' + (sjIfDepth(x) > 1 ? '그것도 안 되면' : '만약') + '</span>' : '') + sjSideChip(x) + (p ? '<span class="fwho">' + esc(p.name) + '</span>' : '');
    if (x.due && !sjDone(x)) { var dd = dayDiff(x.due, now()); top += '<span class="sjdue' + (dd < 0 ? ' late' : dd === 0 ? ' td' : '') + '">' + (dd === 0 ? '오늘' : esc(fmtMD(x.due))) + '</span>'; }   // 판과 같은 기한 딱지
    if (sjDone(x)) top += '<span class="fst ok">✓ 됨</span>'; else if (sjFailed(x)) top += '<span class="fst no">안 됨</span>';
    if (n.now) top += '<span class="fnowl">지금</span>';
  }
  var tx = ed ? '<textarea rows="1" class="ftx fed autoh" data-fk="fedit" data-id="' + x.id + '" data-c="fRename" data-e="fSave" data-nl="1" aria-label="상자 글 고치기">' + esc(x.text) + '</textarea>' : '<div class="ftx">' + esc(x.text) + '</div>';
  var subs = sjSubs(x).filter(function (s) { return !s.ended; }).map(function (s) { return '<div class="fsub' + (sjDone(s) ? ' f-dn' : '') + '">└ ' + esc(s.text) + '</div>'; }).join('');
  return '<div class="' + c + '" data-id="' + x.id + '" data-fx="' + n.col + '"' + style + '><div class="fbt">' + top + '</div>' + tx + subs + '</div>';
}
function sjFlowNodesHtml(n, ns) {
  if (!n.nw && ns[n.id]) n.now = true;
  return sjFlowBox(n) + n.ifs.map(function (c) { return sjFlowNodesHtml(c, ns); }).join('');
}
function sjFlowCanvas(c, h) {
  var T = sjFlowTree(h), st = T.st; SJFL[h.id] = T;
  var p = parentOf(c), nm = (p ? p.name + ' · ' : '') + c.name;
  var bg = sjBg(h), open = !(ui.sjf.fnote && ui.sjf.fnote[h.id]), z = '';
  if (bg.length) z += '<div class="fnote' + (open ? '' : ' fold') + '" data-h="' + h.id + '"><button type="button" class="fntg" data-a="fNote" data-id="' + h.id + '" aria-expanded="' + open + '">배경 ' + bg.length + '<i class="cv" aria-hidden="true"></i></button>' +
    (open ? bg.map(function (x) { return '<div class="fnl' + (urgOwn(x) ? ' f-' + urgOwn(x) : '') + '">' + esc(sjIn(x.t).replace(/\n/g, ' ')) + '</div>'; }).join('') : '') + '</div>';
  z += '<div class="fbx fhead' + (ui.fsel === h.id ? ' fsel' : '') + (urgOwn(h) ? ' u-' + urgOwn(h) : '') + '" data-id="' + h.id + '" data-fx="0" style="width:' + (SJF.W + 2 * SJF.FP) + 'px"><div class="fbt"><span class="fdia" aria-hidden="true"></span><span class="flab">일어난 일</span><span class="fdate">' + esc(fmtMD((parseRdd(h.at || '') || {}).t || h.c)) + '</span>' +
    (st.st === 'blk' ? '<span class="sjblk">막힘</span>' : st.st === 'done' ? '<span class="fok">다 됨</span>' : '') + '</div>' +
    (ui.fedit === h.id ? '<textarea rows="1" class="ftx fed autoh" data-fk="fedit" data-id="' + h.id + '" data-c="fRename" data-e="fSave" data-nl="1" aria-label="일어난 일 고치기">' + esc(h.text) + '</textarea>' : '<div class="ftx">' + esc(h.text) + '</div>') + '</div>';
  T.rows.forEach(function (r, i) {
    if (r.ev) { z += sjFlowNodesHtml(r.ev, st.ns); return; }
    var cls = r.li < 0 ? '' : r.li < st.cur ? ' d' : r.li === st.cur ? (st.st === 'blk' ? ' b' : ' n') : '';
    z += '<span class="fnum sc' + cls + (st.fails[r.li] ? ' fl' : '') + '" data-r="' + i + '">' + (r.li >= 0 && r.li < st.cur ? '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.2 5 8.6 9.6 3.6"/></svg>' : r.n) + '</span>';
    if (r.items.length > 1) z += '<div class="ffr" data-r="' + i + '"><span class="ffl">동시에</span></div>';
    r.items.forEach(function (n) { z += sjFlowNodesHtml(n, st.ns); });
  });
  return '<section class="sjfc" data-h="' + h.id + '"><div class="sjft">' + esc(nm) + '</div><div class="sjfp"><div class="sjfz" data-h="' + h.id + '">' + z + '<svg class="fsvg" aria-hidden="true"></svg></div></div></section>';
}
function sjFlowHtml() {
  var L = sjFlowIssues();
  if (!L.length) return '<div class="sjfw"><p class="sjr0 mut">구상할 이슈가 없어. 판에서 "무슨 일이 생겼는지" 쓰고 Enter로 이슈를 만들어.</p></div>';
  return '<div class="sjfw">' + L.map(function (o) { return sjFlowCanvas(o.c, o.h); }).join('') + '</div>';
}
/* ── 자리 잡기: 그린 뒤 상자 높이를 재서 위치 · 테 · 번호 · 선을 놓음 ── */
function sjFlowLayout() {
  [].forEach.call(document.querySelectorAll('.main.sj.flow .sjfz'), function (z) {
    var T = SJFL[z.getAttribute('data-h')]; if (!T) return;
    var W = SJF.W, G = SJF.G, FP = SJF.FP, note = z.querySelector('.fnote');
    var x0 = note ? (note.classList.contains('fold') ? 92 : SJF.NW) + SJF.NG : SJF.NG, w0 = W + 2 * FP;
    var colX = function (c) { return c === 0 ? x0 + FP : x0 + w0 + G + (c - 1) * (W + G); };
    var box = function (id) { return z.querySelector(id ? '.fbx[data-id="' + id + '"]' : '.fbx.fnew'); };
    var P = [], maxX = x0 + w0, paths = [], labels = [];
    var put = function (el, x, y) { el.style.left = x + 'px'; el.style.top = y + 'px'; var r = { x: x, y: y, w: el.offsetWidth, h: el.offsetHeight }; if (x + r.w > maxX) maxX = x + r.w; return r; };
    var head = z.querySelector('.fhead'), hr = put(head, x0, 0);
    if (note) put(note, 0, 0);
    var place = function (n, y) {   // 상자 + 오른쪽 만약 묶음. 차지한 높이를 돌려줌
      var el = box(n.id); if (!el) return 0;
      var r = put(el, colX(n.col), y), yy = y, ys = [];
      n.ifs.forEach(function (c, i) { if (i) yy += SJF.VG; ys.push(yy); yy += place(c, yy); });
      if (n.ifs.length) {
        var sx = r.x + r.w, tx = colX(n.col + 1), mx = sx + Math.round(G / 2), ay = y + 17;
        paths.push('M' + sx + ' ' + ay + 'H' + (tx - 1));
        if (ys.length > 1) paths.push('M' + mx + ' ' + ay + 'V' + (ys[ys.length - 1] + 17)), ys.slice(1).forEach(function (q) { paths.push('M' + mx + ' ' + (q + 17) + 'H' + (tx - 1)); });
        labels.push({ x: sx + 6, y: ay - 19 });
      }
      return Math.max(r.h, yy - y);
    };
    var y = hr.h + SJF.LG, prevBottom = hr.h, cx = x0 + Math.round(w0 / 2);
    T.rows.forEach(function (r, i) {
      paths.push('M' + cx + ' ' + prevBottom + 'V' + (y - 2) + 'A');   // ↓ (끝에 화살촉)
      if (r.ev) { var e = box(r.ev.id), er = put(e, x0 + FP, y), hh = Math.max(er.h, place(r.ev, y)); prevBottom = y + er.h; y += hh + SJF.LG; return; }
      var num = z.querySelector('.fnum[data-r="' + i + '"]'), fr = z.querySelector('.ffr[data-r="' + i + '"]'), top = y, yy = y + (fr ? SJF.FT : 0), lastBottom = 0;
      r.items.forEach(function (n, j) { if (j) yy += SJF.VG; var h2 = place(n, yy), el = box(n.id); lastBottom = yy + (el ? el.offsetHeight : 0); yy += h2; });
      if (fr) { yy += FP; fr.style.left = x0 + 'px'; fr.style.top = top + 'px'; fr.style.width = w0 + 'px'; fr.style.height = (lastBottom + FP - top) + 'px'; prevBottom = lastBottom + FP; }
      else prevBottom = lastBottom;
      if (num) put(num, x0 - 34, top + (fr ? 2 : 6));
      y = Math.max(yy, prevBottom) + SJF.LG;
    });
    var svgPath = paths.map(function (d) { return d; }).join(' ');
    z.style.width = (maxX + 4) + 'px'; z.style.height = Math.max(y - SJF.LG + 6, note ? note.offsetHeight : 0) + 'px';
    var svg = z.querySelector('.fsvg'); svg.setAttribute('width', maxX + 4); svg.setAttribute('height', z.style.height.replace('px', ''));
    var main = [], dash = [];
    paths.forEach(function (d) { if (/A$/.test(d)) main.push(d.slice(0, -1)); else dash.push(d); });
    svg.innerHTML = '<defs><marker id="fa' + T.h.id + '" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0.5 7 4 0 7.5" fill="none" stroke="var(--s9)" stroke-width="1.4"/></marker>' +
      '<marker id="fb' + T.h.id + '" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0.5 7 4 0 7.5" fill="none" stroke="var(--sj-am)" stroke-width="1.4"/></marker></defs>' +
      main.map(function (d) { return '<path class="fm" d="' + d + '" marker-end="url(#fa' + T.h.id + ')"/>'; }).join('') +
      dash.map(function (d) { return '<path class="fd" d="' + d + '"' + (/H/.test(d) && !/V/.test(d) ? ' marker-end="url(#fb' + T.h.id + ')"' : '') + '/>'; }).join('');
    [].forEach.call(z.querySelectorAll('.fifl'), function (e) { e.remove(); });
    labels.forEach(function (l) { var s = document.createElement('span'); s.className = 'fifl'; s.textContent = '안 되면'; s.style.left = l.x + 'px'; s.style.top = l.y + 'px'; z.appendChild(s); });
  });
  sjFlowHints();
}
/* 고른 상자 옆 희미한 단추: ＋ 다음 할 일 Enter · ＋ 그것도 안 되면 Tab */
function sjFlowHints() {
  [].forEach.call(document.querySelectorAll('.main.sj.flow .fhint'), function (e) { e.remove(); });
  if (!ui.fsel || ui.fedit || ui.fnew) return;
  var b = document.querySelector('.main.sj.flow .fbx[data-id="' + ui.fsel + '"]'), it = IX.item[ui.fsel]; if (!b || !it) return;
  var z = b.closest('.sjfz'), r = sjRole(it), h = '<button type="button" class="lnk" data-a="fAddDown">＋ 다음 할 일 <kbd>Enter</kbd></button>';
  if (r === 'seq' || r === 'if' || r === 'loose') h += '<button type="button" class="lnk" data-a="fAddIf">＋ 그것도 안 되면 <kbd>Tab</kbd></button>';
  var d = document.createElement('div'); d.className = 'fhint'; d.innerHTML = h; d.style.left = b.style.left; d.style.top = (b.offsetTop + b.offsetHeight + 2) + 'px'; z.appendChild(d);
}
if (SJ) {
  var sjRenderF = render;
  render = function () {
    var on = ui.sjf.tab === 'flow', sc = {};
    if (on) [].forEach.call(document.querySelectorAll('[data-sc]'), function (el) { sc[el.getAttribute('data-sc')] = el.scrollTop; });
    var r = sjRenderF.apply(this, arguments);
    if (on && !ptrRender) { sjFlowLayout(); [].forEach.call(document.querySelectorAll('[data-sc]'), function (el) { var k = el.getAttribute('data-sc'); if (sc[k] != null) el.scrollTop = sc[k]; }); }
    return r;
  };
}
ACT.fNote = function (el, e) { if (e) e.stopPropagation(); var id = el.getAttribute('data-id'); ui.sjf.fnote = ui.sjf.fnote || {}; if (ui.sjf.fnote[id]) delete ui.sjf.fnote[id]; else ui.sjf.fnote[id] = 1; render(); };

/* ── 고치기 · 새 상자 ── */
CHG.fRename = function (el) {
  var it = IX.item[el.getAttribute('data-id')], v = lineText(el.value); if (!it || !v || v === it.text) return;
  change(function () { it.text = v; touch('items', it); });
};
ENT.fSave = function (el) { CHG.fRename(el); ui.fedit = ''; render(); };
function sjFlowCreate(text) {
  var F = ui.fnew, ref = F && IX.item[F.ref]; if (!F || !ref) return null;
  var n = null;
  if (F.mode === 'seq') {
    var h = sjIsHead(ref) ? ref : sjHeadOf(ref) || ref, anchor = sjIsHead(ref) ? null : (sjRole(ref) === 'seq' ? sjGroup(ref).last : ref);
    n = sjNew(h.caseId, 'me', text, { parent: h.id, noParse: true }); reindex();
    var sib = sjKids(h).filter(function (x) { return x.id !== n.id; }), i = anchor ? sib.indexOf(anchor) : -1;
    sib.splice(anchor ? i + 1 : 0, 0, n); sjRenum(sib);
  } else if (F.mode === 'if') {
    n = sjNew(ref.caseId, 'me', text, { parent: ref.id, kind: 'if', noParse: true }); reindex(); sjAppendO(n, sjKids(ref));
  } else if (F.mode === 'ifafter') {
    var p = parentOf2(ref); n = sjNew(ref.caseId, 'me', text, { parent: p.id, kind: 'if', noParse: true }); reindex();
    var s2 = sjKids(p).filter(function (x) { return x.id !== n.id; }); s2.splice(s2.indexOf(ref) + 1, 0, n); sjRenum(s2);
  }
  return n;
}
ENT.fNewSave = function (el) {
  var v = lineText(el.value); if (!v) { ui.fnew = null; render(); return; }
  var made = null; ui.focus = '';
  change(function () { made = sjFlowCreate(v); ui.fnew = null; });
  if (made) { ui.fsel = made.id; render(); }
};
document.addEventListener('focusout', function (e) {
  var el = e.target; if (!SJ || rendering || !el.classList || !el.classList.contains('sjnewf')) return;
  setTimeout(function () {
    if (document.activeElement === el || !ui.fnew) return;
    var v = lineText(el.value || ''); if (v) { var made = null; change(function () { made = sjFlowCreate(v); ui.fnew = null; }); if (made) ui.fsel = made.id; render(); } else { ui.fnew = null; render(); }
  }, 0);
});
/* 같은 급 아래에 하나 더: 머리 = 맨 위 층, 순서 줄 = 바로 다음 층, 만약 = 다른 수(아래), 중간 일어난 일 = 그 다음 층 */
function sjFlowAddDown(id) {
  var it = IX.item[id]; if (!it) return;
  var r = sjRole(it);
  ui.fnew = r === 'if' ? { mode: 'ifafter', ref: id } : r === 'head' || r === 'seq' || r === 'mid' ? { mode: 'seq', ref: id } : null;
  if (!ui.fnew) return;
  if (r === 'head') { var ks = sjKids(it).filter(function (x) { return !x.ended; }); if (ks.length) ui.fnew = { mode: 'seq', ref: ks[ks.length - 1].id }; }
  ui.fedit = ''; ui.focus = 'fnew'; render();
}
function sjFlowAddIf(id) { var it = IX.item[id]; if (!it) return; var r = sjRole(it); if (r !== 'seq' && r !== 'if' && r !== 'loose') return; ui.fnew = { mode: 'if', ref: id }; ui.fedit = ''; ui.focus = 'fnew'; render(); }
ACT.fAddDown = function (el, e) { if (e) e.stopPropagation(); sjFlowAddDown(ui.fsel); };
ACT.fAddIf = function (el, e) { if (e) e.stopPropagation(); sjFlowAddIf(ui.fsel); };
/* 만약을 윗급으로: 만약의 만약 → 윗줄의 다음 수, 순서 줄의 만약 → 다음 층 할 일 */
function sjFlowPromote(it) {
  var p = parentOf2(it); if (!p || sjRole(it) !== 'if') return false;
  if (sjRole(p) === 'if') { var gp = parentOf2(p); it.parent = gp.id; reindex(); var s = sjKids(gp).filter(function (x) { return x.id !== it.id; }); s.splice(s.indexOf(p) + 1, 0, it); sjRenum(s); touch('items', it); return true; }
  return sjSetKind(it, '');
}
/* 상자 옮겨 다니기: 화면 자리로 가장 가까운 상자 */
function sjFlowNav(id, key) {
  var cur = document.querySelector('.main.sj.flow .fbx[data-id="' + id + '"]'); if (!cur) return '';
  var a = cur.getBoundingClientRect(), best = null, bd = 1e9;
  [].forEach.call(document.querySelectorAll('.main.sj.flow .fbx[data-id]'), function (b) {
    if (b === cur) return; var r = b.getBoundingClientRect(), dx = (r.left + r.width / 2) - (a.left + a.width / 2), dy = (r.top + r.height / 2) - (a.top + a.height / 2), d;
    if (key === 'ArrowDown') { if (r.top < a.bottom - 2 || b.closest('.sjfz') !== cur.closest('.sjfz')) return; d = (r.top - a.bottom) + Math.abs(dx) * 3; }
    else if (key === 'ArrowUp') { if (r.bottom > a.top + 2 || b.closest('.sjfz') !== cur.closest('.sjfz')) return; d = (a.top - r.bottom) + Math.abs(dx) * 3; }
    else if (key === 'ArrowRight') { if (r.left < a.right - 2) return; d = (r.left - a.right) + Math.abs(dy) * 3 + (b.closest('.sjfz') !== cur.closest('.sjfz') ? 400 : 0); }
    else { if (r.right > a.left + 2) return; d = (a.left - r.right) + Math.abs(dy) * 3 + (b.closest('.sjfz') !== cur.closest('.sjfz') ? 400 : 0); }
    if (d < bd) { bd = d; best = b; }
  });
  return best ? best.getAttribute('data-id') : '';
}
function sjFlowScroll() { var b = ui.fsel && document.querySelector('.main.sj.flow .fbx[data-id="' + ui.fsel + '"]'); if (b && b.scrollIntoView) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
if (SJ) document.addEventListener('keydown', function (e) {
  if (ui.sjf.tab !== 'flow' || ui.modal || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
  var ae = document.activeElement, inTa = ae && ae.tagName === 'TEXTAREA' && ae.closest && ae.closest('.sjfz');
  if (inTa && e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); ui.fedit = ''; ui.fnew = null; ae.blur(); render(); return; }
  if (inTa && e.key === 'Tab' && ae.getAttribute('data-fk') === 'fedit') {   // 고치던 글 저장하고 만약 가지
    e.preventDefault(); e.stopPropagation(); var id0 = ae.getAttribute('data-id'); CHG.fRename(ae); ui.fedit = ''; if (e.shiftKey) { var it0 = IX.item[id0]; if (it0) change(function () { sjFlowPromote(it0); }); } else sjFlowAddIf(id0); return;
  }
  if (inTa && e.key === 'Tab' && ae.getAttribute('data-fk') === 'fnew') { e.preventDefault(); e.stopPropagation(); return; }
  if (ae && (ae.tagName === 'TEXTAREA' || ae.tagName === 'INPUT') || ui.pop || !ui.fsel) return;
  var it = IX.item[ui.fsel]; if (!it) { ui.fsel = ''; return; }
  var k = e.key, stop = function () { e.preventDefault(); e.stopPropagation(); };
  if (/^Arrow(Up|Down|Left|Right)$/.test(k) && !e.shiftKey) { stop(); var nx = sjFlowNav(ui.fsel, k); if (nx) { ui.fsel = nx; render(); sjFlowScroll(); } return; }
  if (k === 'Escape') { stop(); ui.fsel = ''; render(); return; }
  if (k === 'Enter' && !e.shiftKey) { stop(); sjFlowAddDown(ui.fsel); return; }
  if (k === 'Tab') { stop(); if (e.shiftKey) { if (sjRole(it) === 'if') change(function () { sjFlowPromote(it); }); } else sjFlowAddIf(ui.fsel); return; }
  if (k === 'F2') { stop(); ui.fedit = ui.fsel; ui.focus = 'fedit'; ui.focusEnd = 1; render(); return; }
  if (k === 'Delete') {
    stop(); var up = sjFlowNav(ui.fsel, 'ArrowUp') || sjFlowNav(ui.fsel, 'ArrowLeft');
    change(function () { sjRemove(it); }, '지웠어 (Ctrl+Z로 되돌리기)'); ui.fsel = up && IX.item[up] ? up : ''; render(); return;
  }
  if (k.length === 1) {   // 글자 치기 = 고치기 시작(글 끝에 이어서)
    stop(); ui.fedit = ui.fsel; ui.focus = 'fedit'; render();
    var ta = document.querySelector('[data-fk="fedit"]'); if (ta) { ta.setRangeText(k, ta.value.length, ta.value.length, 'end'); ta.dispatchEvent(new Event('input', { bubbles: true })); }
  }
}, true);
/* 누르기: 상자 = 고르기, 글 = 그 자리 고치기(커서는 누른 곳). 차례 딱지 = 내 차례 → 내부 → 고객 */
if (SJ) document.addEventListener('click', function (e) {
  if (ui.sjf.tab !== 'flow' || !e.target.closest) return;
  var b = e.target.closest('.main.sj.flow .fbx[data-id]');
  if (!b) { if (ui.fsel && e.target.closest('.main.sj.flow .sjfw') && !e.target.closest('button,textarea')) { ui.fsel = ''; render(); } return; }
  if (e.target.closest('button,textarea,input')) return;
  var id = b.getAttribute('data-id'), it = IX.item[id]; if (!it) return;
  var t = e.target.closest('.ftx');
  ui.fsel = id; ui.fnew = null;
  if (t) { ui.fedit = id; ui.focus = 'fedit'; ui.focusAt = clickCaret(e, t, it.text); } else ui.fedit = '';
  render();
});
if (SJ) document.addEventListener('contextmenu', function (e) {
  var b = ui.sjf.tab === 'flow' && e.target.closest && e.target.closest('.main.sj.flow .fbx[data-id]'); if (!b || e.target.closest('textarea')) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var lr = b.getBoundingClientRect(); ui.fsel = b.getAttribute('data-id');
  ui.pop = { type: 'item', id: ui.fsel, x: Math.max(8, Math.min(lr.left, window.innerWidth - 280)), y: Math.max(8, lr.bottom + 4), ay: lr.top }; render();
}, true);
/* 끌기: 상자 위 · 아래 30% = 그 앞 · 뒤(같은 급), 가운데 = 그 상자의 만약으로 */
if (SJ && !TOUCH) (function () {
  var D = null;
  document.addEventListener('mousedown', function (e) {
    if (e.button !== 0 || ui.sjf.tab !== 'flow' || !e.target.closest) return;
    var b = e.target.closest('.main.sj.flow .fbx[data-id]:not(.fhead)'); if (!b || e.target.closest('button,textarea,input')) return;
    D = { id: b.getAttribute('data-id'), x: e.clientX, y: e.clientY, on: false, g: null, t: null };
  });
  document.addEventListener('mousemove', function (e) {
    if (!D) return;
    if (!D.on) { if (Math.abs(e.clientX - D.x) + Math.abs(e.clientY - D.y) < 6) return; D.on = true; var src = document.querySelector('.fbx[data-id="' + D.id + '"]'); if (!src) { D = null; return; } D.g = src.cloneNode(true); D.g.className += ' fghost'; document.body.appendChild(D.g); src.classList.add('dsrc'); }
    D.g.style.left = (e.clientX + 8) + 'px'; D.g.style.top = (e.clientY + 8) + 'px';
    [].forEach.call(document.querySelectorAll('.fdrop,.fdrb,.fdra'), function (x) { x.classList.remove('fdrop', 'fdrb', 'fdra'); });
    D.t = null; D.g.style.display = 'none'; var el = document.elementFromPoint(e.clientX, e.clientY); D.g.style.display = '';
    var t = el && el.closest && el.closest('.main.sj.flow .fbx[data-id]'); if (!t) return;
    var tid = t.getAttribute('data-id'), ti = IX.item[tid], me = IX.item[D.id]; if (!ti || !me || tid === D.id || isUnder(ti, me)) return;
    var r = t.getBoundingClientRect(), f = (e.clientY - r.top) / r.height, tr = sjRole(ti);
    var mode = sjIsHead(ti) ? 'end' : f < 0.3 ? 'before' : f > 0.7 ? 'after' : (tr === 'seq' || tr === 'if' || tr === 'loose') ? 'ifof' : f < 0.5 ? 'before' : 'after';
    D.t = { mode: mode, t: ti, h: sjIsHead(ti) ? ti : null };
    t.classList.add(mode === 'before' ? 'fdrb' : mode === 'after' ? 'fdra' : 'fdrop');
  });
  document.addEventListener('mouseup', function () {
    if (!D) return; var d = D; D = null;
    if (d.g) d.g.remove(); [].forEach.call(document.querySelectorAll('.fdrop,.fdrb,.fdra,.dsrc'), function (x) { x.classList.remove('fdrop', 'fdrb', 'fdra', 'dsrc'); });
    if (!d.on || !d.t) return;
    var it = IX.item[d.id]; if (!it) return;
    window.__noClick = true; setTimeout(function () { window.__noClick = false; }, 0);
    if (d.t.mode === 'ifof') { var t = d.t.t; change(function () { sjDetach(it); sjMoveCase(it, t.caseId); it.parent = t.id; it.kind = 'if'; delete it.par; reindex(); sjAppendO(it, sjKids(t)); }, '만약으로 붙였어'); }
    else sjDrop(it, d.t);
    ui.fsel = d.id; render();
  });
  document.addEventListener('click', function (e) { if (window.__noClick) { e.stopPropagation(); e.preventDefault(); } }, true);
})();

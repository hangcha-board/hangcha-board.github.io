/* ───────── 복제 (사용자 12/18 "복제도 없냐"): 두 앱 모든 곳 같은 규칙 ─────────
 * 대상: 업체 · PO · 항차(왼쪽 목록 · 판 · 간단히 보기 카드 · 관리표 줄), 할 일 줄(하위 · 만약까지), 배경 · 경과 줄(딸린 하위 줄까지).
 * 우클릭 메뉴 "복제" + Ctrl+D. 복제본은 원본 바로 아래에, 안의 내용 통째로(줄 · 하위 · 배경 · 정보 칸 · 메일 기록 · 메모).
 * 업체 · PO · 항차 이름 뒤에 " (복사)". 줄 글은 그대로(엑셀 행 복사처럼). 한 번의 Ctrl+Z로 통째 되돌림 */
var DUP_SUF = ' (복사)';
/* 레코드 안 모든 값 중 옛 id와 같은 글을 새 id로 (caseId · parent · ref · also · companyId 등 이름을 몰라도 다 따라감) */
function dupRemap(o, M) {
  if (Array.isArray(o)) return o.map(function (x) { return dupRemap(x, M); });
  if (o && typeof o === 'object') { var r = {}; Object.keys(o).forEach(function (k) { r[k] = dupRemap(o[k], M); }); return r; }
  return typeof o === 'string' && Object.prototype.hasOwnProperty.call(M, o) ? M[o] : o;
}
/* 장비마다 하나뿐인 번호(PLM Code)는 복제본에서 비움 */
function dupUniq(c) { delete c.pjPlm; if (Array.isArray(c.pjMods)) c.pjMods.forEach(function (x) { if (x) delete x.plm; }); }
/* PO · 항차 묶음(cases)과 그 안의 줄 · 기록 · 메모를 새 id로 통째 복사. M = 미리 정한 id 바꿈(업체째 복제 때 업체 id) */
function dupBundle(cases, M) {
  M = M || {}; var S = {};
  cases.forEach(function (c) { M[c.id] = uid(); S[c.id] = 1; });
  var R = {};
  ['items', 'logs', 'notes'].forEach(function (k) { R[k] = (doc[k] || []).filter(function (r) { return !r.del && S[r.caseId]; }); R[k].forEach(function (r) { M[r.id] = uid(); }); });
  var t = now(), out = cases.map(function (c) { var n = dupRemap(clone(c), M); n.c = (c.c || t); dupUniq(n); return n; });
  ['items', 'logs', 'notes'].forEach(function (k) { R[k].forEach(function (r) { put(k, dupRemap(clone(r), M)); }); });
  out.forEach(function (n) { put('cases', n); });
  return out;
}
/* 같은 줄에 놓인 것들 사이에서 원본 바로 뒤로(순서 번호 다시 매김) */
function dupPlace(list, orig, nw, coll) {
  var L = list.filter(function (x) { return x.id !== nw.id; }), i = L.indexOf(orig); if (i < 0) return;
  L.splice(i + 1, 0, nw); L.forEach(function (x, k) { if (x.order !== k + 1) { x.order = k + 1; touch(coll, x); } });
}
function dupCase(c) {
  var lot = isLot(c), N = dupBundle([c].concat(lot ? [] : lotsOfOrder(c))), nc = N[0];
  nc.name = (c.name || '') + DUP_SUF; if (nc.tdone) nc.tdone = 0; touch('cases', nc);   // 복제한 모듈 틀은 다시 고칠 것이라 미완성부터
  var sibs = lot ? lotsOfOrder(parentOf(c)) : Object.keys(IX.cs).map(function (k) { return IX.cs[k]; }).filter(function (x) { var p = parentOf(x); return x.companyId === c.companyId && !(isLot(x) && p && p.companyId === c.companyId); });
  sibs.sort(function (a, b) { return (a.order || 0) - (b.order || 0) || (a.c || 0) - (b.c || 0); });
  dupPlace(sibs, c, nc, 'cases');
  return nc;
}
function dupCo(co) {
  var M = {}; M[co.id] = uid();
  var nco = dupRemap(clone(co), M); nco.name = (co.name || '') + DUP_SUF; put('companies', nco);
  dupBundle(doc.cases.filter(function (x) { return !x.del && x.companyId === co.id; }), M);
  dupPlace(companies(), co, nco, 'companies');
  return nco;
}
/* 줄: 그 줄 + 딸린 줄 전부(하위 · 만약 · 모듈 안 줄). 안끼리 이어진 화살표는 따라가고, 밖으로 이어진 화살표는 안 따라감 */
function dupItem(it) {
  var all = itemsOf(it.caseId).filter(function (x) { return !x.del; }), D = [it], q = [it], n = 0;
  while (q.length && n++ < 3000) { var x = q.shift(); all.forEach(function (y) { if (y.parent === x.id && D.indexOf(y) < 0) { D.push(y); q.push(y); } }); }
  var M = {}, NEW = {}; D.forEach(function (x) { M[x.id] = uid(); NEW[M[x.id]] = 1; });
  var N = D.map(function (x) { var r = dupRemap(clone(x), M), P = predIds(r).filter(function (id) { return NEW[id]; }); r.ref = P[0] || ''; r.also = P.slice(1); r.m = now(); return r; }), top = N[0];
  top.c = (it.c || now()) + 1;   // 하위 줄은 만든 순서로 놓이므로 원본 바로 뒤
  if (ordOf(it) != null) top.ord = it.ord + 0.5;   // 손으로 정한 순서가 있으면 원본과 다음 줄 사이
  if (SJ) {
    var p = parentOf2(it), L = (p ? sjKids(p) : sjTops(it.caseId)).slice(), i = L.indexOf(it);
    delete top.par;
    if (i >= 0) { if (sjRole(it) === 'seq') while (i + 1 < L.length && L[i + 1].par) i++; L.splice(i + 1, 0, top); N.forEach(function (x) { put('items', x); }); sjRenum(L); return top; }
  }
  N.forEach(function (x) { put('items', x); });
  return top;
}
/* 배경 · 경과 줄: 그 줄 + 딸린 하위 줄을 바로 밑에. 돌려주는 값 = 복제본 자리 */
function dupBg(o, i) {
  var L = sjBg(o); if (!L[i]) return -1;
  var n = sjBgSpan(L, i), C = clone(L.slice(i, i + n));
  L.splice.apply(L, [i + n, 0].concat(C)); sjBgSave(o, L); return i + n;
}
function dupRun(T) {
  var nm = '', res = null;
  if (T.k === 'co') { var co = IX.company[T.id]; if (!co) return; nm = co.name; change(function () { res = dupCo(co); }, '복제했어: ' + nm + ' (Ctrl+Z로 되돌리기)'); }
  else if (T.k === 'case') { var c = IX.cs[T.id]; if (!c) return; nm = c.name; change(function () { res = dupCase(c); if (ui.coFold) delete ui.coFold[c.companyId]; }, '복제했어: ' + (nm || '이름 없음') + ' (Ctrl+Z로 되돌리기)'); }
  else if (T.k === 'item') { var it = IX.item[T.id]; if (!it) return; change(function () { res = dupItem(it); if (ui.cur && ui.cur.t === 'i' && ui.cur.id === it.id) ui.cur = { t: 'i', id: res.id }; }, '줄을 복제했어 (Ctrl+Z로 되돌리기)'); }
  else if (T.k === 'bg') { var o = sjOwner(T.cid); if (!o) return; change(function () { var j = dupBg(o, T.i); if (j >= 0 && ui.cur && ui.cur.t === 's' && ui.cur.cid === T.cid) ui.cur = { t: 's', cid: T.cid, i: j }; }, '복제했어 (Ctrl+Z로 되돌리기)'); }
  if (typeof sjMarkCur === 'function') sjMarkCur();
}
function dupBtn(a, id, i) { return '<button data-a="' + a + '" data-id="' + id + '"' + (i != null ? ' data-i="' + i + '"' : '') + '>복제 <span class="mut">Ctrl+D</span></button>'; }
ACT.blkDup = function (el, e) { if (e) e.stopPropagation(); var p = ui.pop; ui.pop = null; if (!p || (p.k !== 'co' && p.k !== 'case')) { render(); return; } dupRun({ k: p.k, id: p.id }); };
ACT.itDup = function (el, e) { if (e) e.stopPropagation(); ui.pop = null; dupRun({ k: 'item', id: el.getAttribute('data-id') }); };
ACT.sjsDup = function (el, e) { if (e) e.stopPropagation(); ui.pop = null; dupRun({ k: 'bg', cid: el.getAttribute('data-id'), i: +el.getAttribute('data-i') }); };
/* Ctrl+D: 열린 우클릭 메뉴의 것 → 고른 칸(줄 · 배경 줄) → 목록에서 고른 줄 → 마우스를 올린 줄 · 카드 · 업체 → 지금 고른 PO. 글 쓰는 중엔 안 함 */
function dupTarget() {
  var P = ui.pop;
  if (P && P.type === 'blk' && (P.k === 'co' || P.k === 'case')) return { k: P.k, id: P.id };
  if (P && P.type === 'item' && IX.item[P.id]) return { k: 'item', id: P.id };
  if (P && P.type === 'sjs') return { k: 'bg', cid: P.cid, i: P.i };
  if (ui.cur && ui.cur.t === 'i' && IX.item[ui.cur.id]) return { k: 'item', id: ui.cur.id };
  if (ui.cur && ui.cur.t === 's') return { k: 'bg', cid: ui.cur.cid, i: ui.cur.i };
  var a = document.activeElement;
  if (railKeys || (a && a.closest && a.closest('.rail'))) {
    var r = railCur(railRows()), id = r && r.getAttribute('data-id');
    if (r && id) return r.getAttribute('data-a') === 'goCo' ? { k: 'co', id: id } : IX.cs[id] ? { k: 'case', id: id } : null;
  }
  var h = f2Hover && f2Hover.closest ? f2Hover : null, b;
  if (h && !h.closest('.rail')) {
    if ((b = h.closest('.bd .ln[data-id]')) && IX.item[b.getAttribute('data-id')]) return { k: 'item', id: b.getAttribute('data-id') };
    if ((b = h.closest('.bd .mcard[data-id], .bd .crow[data-id], .bd .apr[data-id]:not(.apnew):not(.tkpo)')) && IX.cs[b.getAttribute('data-id')]) return { k: 'case', id: b.getAttribute('data-id') };
    if ((b = h.closest('.bd .cohr[data-id], .bd .apco[data-id]')) && IX.company[b.getAttribute('data-id')]) return { k: 'co', id: b.getAttribute('data-id') };
  }
  if (h && (b = h.closest('.rail .ri[data-id]')) && b.getAttribute('data-id')) return b.getAttribute('data-a') === 'goCo' ? { k: 'co', id: b.getAttribute('data-id') } : IX.cs[b.getAttribute('data-id')] ? { k: 'case', id: b.getAttribute('data-id') } : null;
  if (ui.sel && IX.cs[ui.sel]) return { k: 'case', id: ui.sel };
  return null;
}
document.addEventListener('keydown', function (e) {
  if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || e.isComposing || (e.code !== 'KeyD' && String(e.key).toLowerCase() !== 'd')) return;
  e.preventDefault();   // 브라우저 즐겨찾기 창은 안 뜨게
  var a = document.activeElement;
  if (e.repeat || ui.modal || ui.linkFrom || (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)))) return;
  var T = dupTarget(); if (!T) return;
  e.stopImmediatePropagation(); dupRun(T);
}, true);

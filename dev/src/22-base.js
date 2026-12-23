/* ───────── 두 기기에서 따로 고친 것을 칸마다 합치기 (수주 203, 검사 F387 · F388) ─────────
 * 전에는 "같은 P\u004f · 같은 표(Memo · 업무 분장 …)"를 두 기기에서 비슷한 때 고치면 나중에 저장한 쪽이 통째로 남고, 다른 쪽이 고친 다른 칸 · 다른 줄은 말없이 사라졌음.
 * → 두 기기가 마지막으로 같았던 때의 기록(바탕)을 들고 있다가 세 갈래로 합침(21-merge.js merge3): 다른 칸 · 다른 줄 = 둘 다 남음, 같은 칸 = 나중에 고친 것, 한쪽이 지운 P\u004f · 할 일 = 전처럼 나중 것
 * 바탕을 바로 아는 법 = 드라이브 자료 안의 꼬리표(_w)와 그 앞 꼬리표들(_h, 최근 SB_N 개): 저쪽 자료가 "내가 마지막으로 본 판(w1)" 뒤에 만들어졌으면 바탕 = w1, 내가 올린 것을 못 보고 만들었으면(같은 순간에 올림) 바탕 = 내가 올리기 전.
 * 바탕이 없으면(이 판으로 처음 열었는데 못 올린 것이 있음) 합치지 않고 전처럼 나중 것
 *   SB.j = w1 때의 모든 기록(글로), SB.S = 그 앞 판들 [{ w, o }](o = 바로 뒤 판과 달랐던 기록), SB.p = 올리는 중인 것, SB.ok = 올린 것이 남아 있는 것을 다시 봤나, SB.q = 그 뒤로 올린 수. 이 기기에는 w1 과 달라진 것만 적어 둠(hc_base:) */
var SB = null, SB_N = 150;
function sbOn() { return SJ && mode === 'google' && !!auth.sub && !!SB; }
function sbAll(d) { var J = {}; COLLS.forEach(function (c) { (d[c] || []).forEach(function (r) { J[c + ':' + r.id] = JSON.stringify(r); }); }); return J; }
function sbDiff(a, b) { var o = {}; Object.keys(b).concat(Object.keys(a)).forEach(function (k) { if (a[k] !== b[k]) o[k] = b[k] || ''; }); return o; }   // a → b 에서 달라진 것만
function sbMix(a, d) { var o = Object.assign({}, a); Object.keys(d || {}).forEach(function (k) { if (d[k]) o[k] = d[k]; else delete o[k]; }); return o; }
function sbLoad() {
  SB = null; if (!SJ || mode !== 'google' || !auth.sub) return;
  var s = lsGet('hc_base:' + auth.sub, null), J = sbAll(doc);
  if (s && s.w1) { J = sbMix(J, s.m); SB = { w1: s.w1, h: s.h || [s.w1], ok: s.ok || 0, q: s.q || 0, j: J, S: s.S || [], p: null }; if (s.p) SB.p = { w: s.p.w, j: sbMix(J, s.p.d) }; }   // 올리다가 답을 못 받고 꺼짐
  else { var w = syncInfo.dirty ? '' : syncInfo.w || ''; SB = { w1: w, h: w ? [w] : [], ok: 1, q: 0, j: J, S: [], p: null }; }   // 처음 이 판으로 열림: 올릴 것이 없으면 지금 자료가 곧 바탕
}
/* 이 기기에서 바뀐 것의 바탕을 적어 둠(새로 고쳐도 남게). persist · 받은 뒤 · 올린 뒤 */
function sbSave() {
  if (!sbOn()) return; var m = {};
  COLLS.forEach(function (c) { (doc[c] || []).forEach(function (r) { var k = c + ':' + r.id, b = SB.j[k]; if (!b) m[k] = ''; else if (sbU(b) !== (r.u || 0)) m[k] = b; }); });
  if (!lsSet('hc_base:' + auth.sub, { w1: SB.w1, h: SB.h, ok: SB.ok, q: SB.q, m: m, S: SB.S, p: SB.p && { w: SB.p.w, d: sbDiff(SB.j, SB.p.j) } })) lsDel('hc_base:' + auth.sub);   // 못 적었으면 옛 바탕을 남기지 않음(자료와 안 맞는 바탕 = 이 기기 것을 버리게 됨)
}
var sbUs = {};
function sbU(b) { var u = sbUs[b]; if (u == null) { u = JSON.parse(b).u || 0; if (++sbUn > 4000) { sbUs = {}; sbUn = 0; } sbUs[b] = u; } return u; }
var sbUn = 0;
/* 올리는 자료에 같이 다는 앞 꼬리표들 */
function sbTag(w, d) { if (!sbOn()) return null; SB.p = { w: w, j: sbAll(d) }; sbSave(); return [w].concat(SB.h.filter(function (x) { return x !== w; })).slice(0, SB_N).join(' '); }
/* 지금까지의 바탕(w1)을 앞 판들에 넣고 J 로 넘어갈 준비. 내가 받은 판도 남김: 그 판을 못 본 세 번째 기기가 더 앞 판에서 만든 것이 올 수 있음(기기 넷 흉내 5636 번) */
function sbKeep(J) {
  if (SB.w1) SB.S = [{ w: SB.w1, o: sbDiff(J, SB.j) }].concat(SB.S.filter(function (x) { return x.w !== SB.w1; })).slice(0, 12); var n = 0;
  SB.S = SB.S.filter(function (x, i) { Object.keys(x.o).forEach(function (k) { n += x.o[k].length; }); return !i || n < 4e5; });   // 이 기기 저장 칸을 너무 안 쓰게
}
/* 올리기가 끝남(또는 끝난 것을 나중에 앎) → 올린 자료가 새 바탕 */
function sbPush() {
  if (!SB || !SB.p) return; var P = SB.p; sbKeep(P.j); SB.q = SB.ok ? 1 : SB.q + 1; SB.w1 = P.w; SB.j = P.j; SB.h = [P.w].concat(SB.h).slice(0, SB_N); SB.ok = 0; SB.p = null; sbSave();
}
/* 받은 자료(판 rw, 앞 꼬리표 rh)의 바탕을 찾음 → 기록 이름을 주면 바탕 글, 모르면 null */
function sbHist(rw, rh) { var H = String(rh || '').split(' '); return H[0] === rw ? H : rw ? [rw] : []; }   // 옛 판이 올린 것은 앞 꼬리표가 그 판 것이 아님
function sbFind(rw, rh) {
  var H = sbHist(rw, rh), i, at = function (n) { return function (k) { for (var t = n; t >= 0; t--) if (k in SB.S[t].o) return SB.S[t].o[k]; return SB.j[k]; }; };
  if (SB.p && H.indexOf(SB.p.w) >= 0) sbPush();   // 올렸는데 답을 못 받은 것
  SB.fork = false; if (!SB.w1) return null; if (H.indexOf(SB.w1) >= 0) return at(-1);
  for (i = 0; i < SB.S.length; i++) if (H.indexOf(SB.S[i].w) >= 0) { SB.fork = true; return at(i); }   // 내가 올린 것을 못 보고 만든 것
  if (!SB.ok && SB.S.length) { SB.fork = true; return at(Math.min(SB.q || 1, SB.S.length) - 1); }   // 앞 꼬리표가 없는 판(옛 판이 올림) = 내가 올린 것이 남아 있는 것을 마지막으로 본 때부터
  return at(-1);   // 하나도 안 보임 = 오래 떨어져 있어 SB_N 판이 넘음. 그래도 내가 본 판 뒤의 것
}
function sbBare(r) { var o = Object.assign({}, r); delete o.u; return o; }
/* a = 지금 이 기기, b = 받은 것. 양쪽 다 바뀐 기록만 다시 봄 */
function sbMerge(a, b, out, base) { mgBoth = true; try { return sbMerge2(a, b, out, base); } finally { mgBoth = false; } }
function sbMerge2(a, b, out, base) {
  COLLS.forEach(function (c) {
    var A = {}, B = {}; (a[c] || []).forEach(function (r) { A[r.id] = r; }); (b[c] || []).forEach(function (r) { B[r.id] = r; });
    out[c] = out[c].map(function (r) {
      var x = A[r.id], y = B[r.id], xu = x && x.u || 0, yu = y && y.u || 0; if (!x || !y || !x.del !== !y.del) return r;
      var s = base(c + ':' + r.id), o = s ? JSON.parse(s) : c === 'meta' ? { id: r.id, L: [] } : null; if (!o || !o.del !== !x.del) return r;
      var X = sbBare(x), Y0 = sbBare(y), Y = Y0, j = SB.fork && SB.j[c + ':' + r.id], w = j ? JSON.parse(j) : null;
      /* 갈라진 판: 내가 마지막으로 본 판(w)과 받은 것을 먼저 합치고, 그 위에 이 기기에서 고친 것만 얹음. 한 번에 합치면 남이 고친 칸까지 "방금 이 기기가 고친 것"이 되어 더 새것을 이겼음(기기 넷 흉내 30170 번) */
      if (w && !w.del && (w.u || 0) !== xu) { if ((w.u || 0) !== (o.u || 0)) { var W = sbBare(w), wn = (w.u || 0) > yu; Y = yu === (o.u || 0) ? W : merge3(sbBare(o), wn ? W : Y0, wn ? Y0 : W); } o = w; }
      if (xu === yu && ((o.u || 0) === xu || jEq(X, Y))) return r;   // 시계가 어긋난 두 기기에서는 다르게 고친 것도 고친 때(u)가 같을 수 있음 → 바탕보다 새것이고 내용이 다르면 둘 다 고친 것
      var xn = xu > yu || xu === yu && JSON.stringify(X) > JSON.stringify(Y), z = merge3(sbBare(o), xn ? X : Y, xn ? Y : X); if (xu !== yu && jEq(z, xn ? X : Y0)) return r;
      var n = xn ? x : y;
      if (c === 'cases') sbDerive(z, n); z.u = Math.max(xu, yu) + 1; return z;
    });
  });
  return out;
}
/* 모델 줄 · Main Tool 줄이 합쳐졌으면 거기서 나온 값(모델명 한 줄 · 총 수량 · 장비명 한 줄)도 다시 */
function sbDerive(z, n) {
  if (z.pjMv && Array.isArray(z.pjMods) && !jEq(z.pjMods, n.pjMods) && z.pjMods.length > 1) {
    z.model = pohUniq(z.pjMods.map(function (x) { return x.m || ''; })).join(' + ');
    if (z.pjMods.every(function (x) { return !x.q || /^\d+$/.test(x.q); })) { var s = 0; z.pjMods.forEach(function (x) { s += +x.q || 0; }); z.qty = s ? String(s) : ''; }
  }
  if (Array.isArray(z.pjTools) && !jEq(z.pjTools, n.pjTools)) { z.pjTool = z.pjTools.map(function (x) { return x.t; }).filter(Boolean).join(' · '); z.pjProc = pohUniq(z.pjTools.map(function (x) { return x.p; })).join(' · '); }
}
/* 받은 판이 새 바탕. 이 기기에만 있는 것은 곧 올림 */
function sbTake(nr, rw, rh) {
  if (!SB) return; var H = sbHist(rw, rh);
  SB.h = H.slice(0, 1).concat(SB.fork ? [SB.w1].concat(SB.S.map(function (x) { return x.w; })).filter(function (x) { return H.indexOf(x) < 0; }) : [], H.slice(1)).slice(0, SB_N); if (rw !== SB.w1) { var J = sbAll(nr); sbKeep(J); SB.j = J; } SB.w1 = rw || ''; SB.ok = 1; SB.q = 0; SB.p = null;
}

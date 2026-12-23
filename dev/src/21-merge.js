/* ───────── 세 갈래로 합치기 (수주 195, 검사 F351 · F352) ─────────
 * 다른 창 · 다른 기기에서 자료가 들어와도
 *   ① 되돌리기가 살아 있음: 전에는 되돌리기 기록을 통째로 비웠음 → 지운 줄을 되살릴 길이 사라졌음.
 *      이제는 들어온 것을 따로 적어 두고(inQ), 되돌릴 때 "그때 자료"에 합침 = 내가 한 것만 돌아가고 저쪽에서 고친 것은 남음
 *   ② 우클릭 메뉴가 연 그 줄을 따라감: 전에는 "몇째 줄"만 기억해서, 줄이 밀리면 옆줄이 지워졌음 (popPin)
 * o = 바탕, a = 저쪽(들어온 것), b = 이쪽. 둘 다 고친 같은 값은 a 가 이김 */
function jEq(a, b) { return a === b || JSON.stringify(a) === JSON.stringify(b); }
function isObj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
/* A 의 몇째가 B 의 몇째인가(없으면 -1). 차례를 지키며 가장 많이 맞는 짝 */
function seqMap(A, B) {
  var n = A.length, m = B.length, out = A.map(function () { return -1; }), s = 0, e = 0, i, j;
  while (s < n && s < m && A[s] === B[s]) { out[s] = s; s++; }
  while (e < n - s && e < m - s && A[n - 1 - e] === B[m - 1 - e]) { out[n - 1 - e] = m - 1 - e; e++; }
  var N = n - s - e, M = m - s - e; if (!N || !M) return out;
  var T = []; for (i = 0; i <= N; i++) T.push(new Array(M + 1).fill(0));
  for (i = N - 1; i >= 0; i--) for (j = M - 1; j >= 0; j--) T[i][j] = A[s + i] === B[s + j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
  for (i = 0, j = 0; i < N && j < M;) { if (A[s + i] === B[s + j]) { out[s + i] = s + j; i++; j++; } else if (T[i + 1][j] >= T[i][j + 1]) i++; else j++; }
  return out;
}
function seqKey(x) { return isObj(x) && x.id != null ? 'id:' + x.id : 'v:' + (mgBoth ? rowBare(x) : JSON.stringify(x)); }
/* 빈 값('' · 없음 · 빈 목록)과 칸 순서를 뺀 줄 글. 한 줄만 고쳐도 앱이 다른 줄에 빈 칸(in: '')을 채워 넣는데, 그것까지 "고친 줄"로 보면 다른 기기가 지운 줄이 되살아남(수주 203) */
function rowBare(x) {
  if (Array.isArray(x)) return '[' + x.map(rowBare).join() + ']'; if (!isObj(x)) return JSON.stringify(x == null ? '' : x);
  return '{' + Object.keys(x).sort().map(function (k) { var v = rowBare(x[k]); return v === '""' || v === '[]' || v === '{}' ? '' : k + ':' + v; }).filter(Boolean).join() + '}';
}
function rowSame(a, b) { return mgBoth ? rowBare(a) === rowBare(b) : jEq(a, b); }
/* 바탕의 [s, e) 가 r 로 바뀌었다는 조각들 */
function seqHunks(map, n, X) {
  var H = [], i = 0, j = 0, k;
  while (i <= n) {
    k = i; while (k < n && map[k] < 0) k++;
    var to = k < n ? map[k] : X.length;
    if (k > i || to > j) H.push({ s: i, e: k, r: X.slice(j, to) });
    if (k >= n) break; i = k + 1; j = to + 1;
  }
  return H;
}
/* 닮은 것끼리 짝(차례를 지킴): O 의 몇째가 X 의 몇째인가. 글이 바뀐 줄도 절반 넘게 같으면 같은 줄. 개수가 같으면 같은 자리도 짝(기기끼리 합칠 때는 약하게: 앞줄을 지우고 끝에 새로 넣은 쪽과 합칠 때 고친 글이 옆줄로 가던 것, 수주 203) */
function simMap(O, X) {
  var n = O.length, m = X.length, T = [], S = [], i, j, out = [];
  for (i = 0; i < n; i++) { S.push([]); for (j = 0; j < m; j++) { var v = rowSim(O[i], X[j]); S[i][j] = Math.max(v >= .5 ? v : 0, n === m && i === j ? (mgBoth ? .2 : .5) : 0); } out.push(-1); }
  for (i = 0; i <= n; i++) T.push(new Array(m + 1).fill(0));
  for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) T[i][j] = Math.max(T[i + 1][j], T[i][j + 1], S[i][j] ? S[i][j] + T[i + 1][j + 1] : 0);
  for (i = 0, j = 0; i < n && j < m;) { if (S[i][j] && T[i][j] === S[i][j] + T[i + 1][j + 1]) out[i++] = j++; else if (T[i][j] === T[i + 1][j]) i++; else j++; }
  return out;
}
/* 둘 다 바꾼 자리: 짝지은 줄은 칸마다 합치고, 이쪽에서 되살아날 줄 · 저쪽에서 넣은 줄은 다 남김(잃는 것 없게). 한쪽이 지운 줄은 다른 쪽이 고쳤어도 지움 — 단 저쪽이 고친 줄은 남김 */
var mgBoth = false;   // 두 기기 것을 합치는 중(22-base.js) = 한쪽이 지운 줄이라도 다른 쪽이 고쳤으면 남김(수주 203). 되돌리기에서는 끔: 되돌려 없어질 줄이 되살아나면 안 됨
function seqMix(O, A, B, out) {
  var ma = simMap(O, A), mb = simMap(O, B), ia = 0, ib = 0, ka = A.map(seqKey), add = function (v) { if (ka.indexOf(seqKey(v)) < 0) out.push(v); };
  O.forEach(function (v, i) {
    if (ma[i] < 0 && mb[i] < 0) return;
    if (mb[i] >= 0) while (ib < mb[i]) add(B[ib++]);
    if (ma[i] >= 0) while (ia < ma[i]) out.push(A[ia++]);
    if (ma[i] >= 0 && mb[i] >= 0) out.push(merge3(v, A[ia++], B[ib++])); else if (ma[i] >= 0) { if (!rowSame(v, A[ia])) out.push(A[ia]); ia++; } else { if (mgBoth && !rowSame(v, B[ib])) add(B[ib]); ib++; }
  });
  while (ib < B.length) add(B[ib++]); while (ia < A.length) out.push(A[ia++]);
}
/* 같은 이름표(id)의 줄이 둘이면 하나만(양쪽이 서로 다른 자리에 받아 둔 같은 줄, 수주 203). 내용이 다르면 고친 쪽 */
function idOnce(L, o, b) {
  var at = {}, out = [], as = function (X, v) { return X.some(function (x) { return isObj(x) && x.id === v.id && jEq(x, v); }); };
  L.forEach(function (v) {
    if (!isObj(v) || v.id == null) { out.push(v); return; } var i = at['i' + v.id]; if (i == null) { at['i' + v.id] = out.length; out.push(v); return; }
    if (!jEq(out[i], v) && (as(o, out[i]) || !as(o, v) && as(b, out[i]))) out[i] = v;
  });
  return out;
}
function merge3L(o, a, b) {
  var ko = o.map(seqKey), kb = b.map(seqKey), ma = seqMap(ko, a.map(seqKey)), mb = seqMap(ko, kb), HA = seqHunks(ma, o.length, a), HB = seqHunks(mb, o.length, b), out = [], at = 0;
  var keep = function (to) { for (; at < to; at++) out.push(merge3(o[at], ma[at] < 0 ? o[at] : a[ma[at]], mb[at] < 0 ? o[at] : b[mb[at]])); };
  var side = function (map, X, H, s, e) {   // 바탕 [s, e) 자리가 그쪽에서는 무엇인가
    var r = [], i = s; H.forEach(function (h) { for (; i < h.s; i++) r.push(X[map[i]]); r.push.apply(r, h.r); i = h.e; }); for (; i < e; i++) r.push(X[map[i]]); return r;
  };
  while (HA.length || HB.length) {
    var x = HA[0], y = HB[0];
    if (!x || !y || x.e <= y.s && !(x.s === x.e && y.s === y.e && x.s === y.s) || y.e <= x.s && !(x.s === x.e && y.s === y.e && x.s === y.s)) {   // 안 겹침: 앞선 것부터
      var h = !y ? HA.shift() : !x ? HB.shift() : (x.s < y.s || x.s === y.s && x.e <= y.s) ? HA.shift() : HB.shift();
      keep(h.s); out.push.apply(out, h.r); if (mgBoth) for (var t = h.s; t < h.e; t++) { var mo = h === x ? mb : ma, xo = h === x ? b : a; if (mo[t] >= 0 && !rowSame(o[t], xo[mo[t]])) out.push(xo[mo[t]]); } at = h.e; continue;
    }
    var s = Math.min(x.s, y.s), e = Math.max(x.e, y.e), GA = [], GB = [], more = true;
    while (more) { more = false; while (HA[0] && (HA[0].s < e || HA[0].s === s)) { e = Math.max(e, HA[0].e); GA.push(HA.shift()); more = true; } while (HB[0] && (HB[0].s < e || HB[0].s === s)) { e = Math.max(e, HB[0].e); GB.push(HB.shift()); more = true; } }
    keep(s); var O = o.slice(s, e), A = side(ma, a, GA, s, e), B = side(mb, b, GB, s, e);
    seqMix(O, A, B, out); at = e;
  }
  keep(o.length); return idOnce(out, o, b);
}
function merge3(o, a, b) {
  if (jEq(o, a)) return b; if (jEq(o, b) || jEq(a, b)) return a;
  if (Array.isArray(o) && Array.isArray(a) && Array.isArray(b)) return merge3L(o, a, b);
  if (isObj(o) && isObj(a) && isObj(b)) {
    var out = {}; Object.keys(b).concat(Object.keys(a)).forEach(function (k) { if (k in out) return; var v = merge3(o[k], a[k], b[k]); if (v !== undefined) out[k] = v; }); return out;
  }
  if (typeof o === 'string' && typeof a === 'string' && typeof b === 'string' && /\n/.test(o + a + b)) return merge3L(o.split('\n'), a.split('\n'), b.split('\n')).join('\n');   // 여러 줄 글 = 줄마다
  return a;
}

/* ── 되돌리기 기록 ── 기록 글 앞의 _in = 그때까지 들어온 묶음 수. 뒤에 들어온 묶음만 되돌릴 때 합침(기록 글 자체는 안 바꿈: "맨 위 기록이 그대로인가"를 보는 곳이 여럿) */
var inQ = [], inN = 0;
function snapStr() { return '{"_in":' + inN + ',' + JSON.stringify(doc).slice(1); }
function snapIn(s) { var m = /^\{"_in":(\d+),/.exec(s || ''); return m ? +m[1] : 0; }
function undoWipe() { undoStack = []; redoStack = []; inQ = []; if (typeof udSync === 'function') udSync(); }
/* 들어온 자료로 바뀌기 바로 전에 부름: o → n 에서 바뀐 기록만 적어 둠 */
function inTake(o, n) {
  if (!undoStack.length && !redoStack.length) { inQ = []; return; }
  var P = [], last = inQ[inQ.length - 1];
  COLLS.forEach(function (c) {
    var m = {}; (o[c] || []).forEach(function (r) { m[r.id] = r; });
    (n[c] || []).forEach(function (r) {
      var p = m[r.id]; if (p === r || p && (p.u || 0) === (r.u || 0)) return;
      var a = JSON.stringify(r), b = p ? JSON.stringify(p) : ''; if (a === b) return;
      var q = last && last.n > Math.max(snapIn(undoStack[undoStack.length - 1]), snapIn(redoStack[redoStack.length - 1])) && last.P.filter(function (x) { return x[0] === c && x[1] === r.id; })[0];
      if (q && q[3] === b) q[3] = a; else P.push([c, r.id, b, a]);   // 저쪽에서 글자를 이어 치는 동안 오는 것은 하나로
    });
  });
  if (P.length) inQ.push({ n: ++inN, P: P });
  var lo = Math.min(undoStack.length ? snapIn(undoStack[0]) : inN, redoStack.length ? snapIn(redoStack[0]) : inN); inQ = inQ.filter(function (q) { return q.n > lo; });
}
/* 기록 글 → 그때 자료 + 그 뒤에 들어온 것 */
function snapDoc(s) {
  var d = JSON.parse(s), n = d._in || 0; delete d._in; if (!inQ.length || inQ[inQ.length - 1].n <= n) return d;
  var at = {}; COLLS.forEach(function (c) { at[c] = {}; (d[c] = d[c] || []).forEach(function (r, i) { at[c][r.id] = i; }); });
  inQ.forEach(function (q) {
    if (q.n <= n) return;
    q.P.forEach(function (p) {
      var c = p[0], i = at[c][p[1]], nw = JSON.parse(p[3]), od = p[2] ? JSON.parse(p[2]) : null;
      if (i == null) { if (!od) at[c][p[1]] = d[c].push(nw) - 1; return; }   // 내가 그 뒤에 만든 것을 저쪽에서 고친 것 = 만들기를 되돌리면 같이 사라짐
      d[c][i] = od ? merge3(od, nw, d[c][i]) : nw;
    });
  });
  return d;
}

/* ── 줄 번호로 여는 우클릭 메뉴 ── 메뉴를 연 때의 줄들을 적어 두고, 그릴 때 · 누를 때마다 그 줄을 다시 찾음. 못 찾으면 메뉴를 닫음(옆줄을 지우느니 다시 우클릭).
 * 같은 창에서 막 고친 글(우클릭하며 저장된 칸)은 그 자리 그대로면 같은 줄로 봄. 들어온 자료 · 되돌리기 뒤에는 글까지 같아야 함 */
var inTick = 0;   // 들어온 자료 · 되돌리기 때마다 +1
var POP_ROWS = {
  duty: function () { return dutyList(); }, spell: function () { return spellRules(); }, spec: function () { return specList(); }, memo: function () { return memoList(); },
  sjs: function (p) { var o = sjOwner(p.cid); return o ? sjBg(o) : []; },
  pohlot: function (p) { var l = IX.cs[p.id], n = l ? pjN(qtyBare(l.qty)) : 0, S = l && l.pjSets || [], i, out = []; if (p.k < 0) return null; for (i = 0; i < n; i++) out.push(S[i] || {}); return out; }
};
function popFind(A, B, i, strict) {   // A 의 i 째 → B 의 몇째(없으면 -1)
  if (A.join('\u0001') === B.join('\u0001')) return i;
  var M = seqMap(A, B), s = i, e = i; if (i >= A.length) return i - A.length + B.length;   // 끝에 늘 있는 빈 줄
  if (M[i] >= 0 || strict) return M[i];
  while (s > 0 && M[s - 1] < 0) s--; while (e < A.length - 1 && M[e + 1] < 0) e++;
  var s2 = s ? M[s - 1] + 1 : 0, e2 = e < A.length - 1 ? M[e + 1] - 1 : B.length - 1;
  return e2 - s2 === e - s ? s2 + i - s : -1;
}
function popSig(p) {
  if (p.type === 'pjt') { var D = pjtData(); return { rows: D.rows.map(function (R) { return JSON.stringify(R); }), cols: D.cols.map(function (h, c) { return JSON.stringify([h].concat(D.rows.map(function (R) { return R[c]; }))); }), ln: p.k === 'line' ? pjtCellLines(D, p.r, p.c) : [] }; }
  var L = POP_ROWS[p.type] && POP_ROWS[p.type](p); return L && { rows: L.map(seqKey) };
}
function popPin() {
  var p = ui.pop; if (!p || !(p.type === 'pjt' || POP_ROWS[p.type])) return true;
  var g = popSig(p); if (!g) return true;
  var was = p.sg, strict = p.tk !== inTick; p.sg = g; p.tk = inTick; if (!was) return true;
  if (p.type !== 'pjt') { var f = p.type === 'pohlot' ? 'k' : 'i', j = popFind(was.rows, g.rows, p[f], strict); if (j < 0) return false; p[f] = j; return true; }
  if (jEq(was, g)) return true;
  if (p.k === 'col') { var c = was.cols.length === g.cols.length && was.cols.map(pjHead).join('\u0001') === g.cols.map(pjHead).join('\u0001') ? p.c : popFind(was.cols, g.cols, p.c, strict); if (c < 0) return false; p.c = c; return true; }
  if (was.cols.length !== g.cols.length) return false;
  var r = popFind(was.rows, g.rows, p.r, p.k === 'line' ? false : strict); if (r < 0) return false;
  if (p.k === 'line') { g.ln = pjtCellLines(pjtData(), r, p.c); var l = popFind(was.ln, g.ln, p.l, strict); if (l < 0) return false; p.l = l; }
  p.r = r; return true;
}
function pjHead(s) { return JSON.parse(s)[0]; }

/* ── 줄 번호로 이름 붙은 칸 ── 모델 2번 비고(pohm-<id>-1-x)처럼 "몇째 줄"로 저장하는 칸에 글을 치는 동안 다른 창 · 기기가 앞줄을 지우거나 넣으면, 친 글이 옆줄에 저장되고 옆줄 글은 사라졌음(수주 195에서 찾음).
 * → 자료가 바뀌기 바로 전에 그 칸이 어느 줄인지 적어 두고(rowHold), 바뀐 뒤 그 줄을 다시 찾아 칸의 번호를 고침. 줄이 없어졌으면 아무 데도 저장하지 않음(__gone).
 * 새로 줄 번호로 저장하는 칸을 만들면 fkRow 에 한 줄 더할 것 */
var scrOld = false;   // 줄이 밀렸는데 화면은 아직 옛것(한글 조합 중 · 누르는 중) → 그 사이 누른 단추는 안 먹고 새로 그림
function fkRow(fk, el) {
  var m, of = function (id) { return IX.cs[id]; }, one = function (L, i, mk, at, av) { return L ? { D: [L], I: [i], mk: function (J) { return mk(J[0]); }, at: function (J) { var o = {}; o[at] = av ? av(J[0]) : String(J[0]); return o; } } : null; };
  fk = String(fk || '');
  if ((m = /^(pohm|pohq)-(.+?)-(\d+)-(.*)$/.exec(fk))) return one(of(m[2]) && pohMods(of(m[2]), pohLots(of(m[2]))), +m[3], function (j) { return m[1] + '-' + m[2] + '-' + j + '-' + m[4]; }, 'data-k');
  if ((m = /^poplm-(.+)-(\d+)-p(\d+)$/.exec(fk))) return one(of(m[1]) && pohMods(of(m[1]), pohLots(of(m[1]))), +m[3], function (j) { return 'poplm-' + m[1] + '-' + m[2] + '-p' + j; }, 'data-f', function (j) { return 'p' + j; });
  if ((m = /^poht-(.+?)-(\d+)-(.*)$/.exec(fk))) return one(of(m[1]) && pohTools(of(m[1])), +m[2], function (j) { return 'poht-' + m[1] + '-' + j + '-' + m[3]; }, 'data-k');
  if ((m = /^trk-(.+)-(to|nt)(\d+)$/.exec(fk))) return one(of(m[1]) && (of(m[1]).pjSets || []), +m[3], function (j) { return 'trk-' + m[1] + '-' + m[2] + j; }, 'data-k', function (j) { return j + (m[2] === 'nt' ? 'n' : ''); });
  if ((m = /^(suc|sup)-(.+?)-(\d+)-(.+)$/.exec(fk))) return one(of(m[2]) && (m[1] === 'suc' ? sudCrew(of(m[2])) : sudPlan(of(m[2]))), +m[3], function (j) { return m[1] + '-' + m[2] + '-' + j + '-' + m[4]; }, 'data-k');   // Set-up 상세일정 창(수주 196, 검사 F389)
  if ((m = /^sjs-(.+)-(\d+)$/.exec(fk))) return one(sjOwner(m[1]) && sjBg(sjOwner(m[1])), +m[2], function (j) { return 'sjs-' + m[1] + '-' + j; }, 'data-i');
  if ((m = /^duty-(\d+)-(.+)$/.exec(fk))) return one(dutyList(), +m[1], function (j) { return 'duty-' + j + '-' + m[2]; }, 'data-i');
  if ((m = /^spell-(\d+)$/.exec(fk))) return one(spellRules(), +m[1], function (j) { return 'spell-' + j; }, 'data-i');
  if ((m = /^spec-(\d+)-(.+)$/.exec(fk))) return one(specList(), +m[1], function (j) { return 'spec-' + j + '-' + m[2]; }, 'data-i');
  if ((m = /^(memo|memodu|memow)-(\d+)$/.exec(fk))) return one(memoList(), +m[2], function (j) { return m[1] + '-' + j; }, 'data-i');
  if ((m = /^pb-(\d+)$/.exec(fk)) && el && IX.item[el.getAttribute('data-id')]) return one(planbList(IX.item[el.getAttribute('data-id')]), +m[1], function (j) { return 'pb-' + j; }, 'data-i');
  if ((m = /^pjt-(-?\d+)-(\d+)-(\d+)$/.exec(fk))) {
    var D = pjtData(), r = +m[1], c = +m[2], cols = D.cols.map(function (h, i) { return [h].concat(D.rows.map(function (R) { return R[i]; })); });
    return { D: r < 0 ? [cols] : [cols, D.rows, pjtCellLines(D, r, c)], I: r < 0 ? [c] : [c, r, +m[3]], mk: function (J) { return pjtFk(r < 0 ? r : J[1], J[0], r < 0 ? 0 : J[2]); }, at: function (J) { return { 'data-pc': String(J[0]), 'data-pr': String(r < 0 ? r : J[1]), 'data-pk': String(r < 0 ? 0 : J[2]) }; } };
  }
  return null;
}
function rowSim(a, b) {   // 0 ~ 1: 적힌 칸 가운데 같은 칸
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return a === b ? 1 : 0;
  var n = 0, e = 0, z = function (v) { return v == null || v === '' ? '' : JSON.stringify(v); }; Object.keys(Object.assign({}, a, b)).forEach(function (k) { var x = z(a[k]), y = z(b[k]); if (!x && !y) return; n++; if (x === y) e++; }); return n ? e / n : 0;
}
function rowFollow(A, B, i) {
  if (i >= A.length) return B.length + i - A.length;   // 맨 끝 새 줄 칸
  var M = seqMap(A.map(seqKey), B.map(seqKey)); if (M[i] >= 0 || isObj(A[i]) && A[i].id != null) return M[i];
  var s = i, e = i; while (s > 0 && M[s - 1] < 0) s--; while (e < A.length - 1 && M[e + 1] < 0) e++;
  var s2 = s ? M[s - 1] + 1 : 0, e2 = e < A.length - 1 ? M[e + 1] - 1 : B.length - 1, best = -1, bv = .49;
  for (var j = s2; j <= e2; j++) { var v = rowSim(A[i], B[j]); if (v > bv) { bv = v; best = j; } }
  if (best >= 0) return best; if (e2 - s2 === e - s) return s2 + i - s;
  var K = []; for (var q = s2; q <= e2; q++) if (rowGrew(A[i], B[q])) K.push(q); return K.length === 1 ? K[0] : -1;   // 다른 기기가 그 줄 글을 늘리면서 줄도 더함(수주 199, 검사 F427)
}
function rowGrew(a, b) {   // 바뀐 글이 모두 앞 글을 품고 있나(뒤에 덧붙임 · 끝을 지움). 이웃 줄을 잘못 고르느니 못 찾은 것으로 두는 편이 안전해서 좁게 봄
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false; var n = 0, ok = true;
  Object.keys(Object.assign({}, a, b)).forEach(function (k) { var x = a[k] == null ? '' : String(a[k]), y = b[k] == null ? '' : String(b[k]); if (x === y || k === 'at' || k === 'u') return; if (x.length > 1 && y.length > 1 && (x.indexOf(y) >= 0 || y.indexOf(x) >= 0)) n++; else ok = false; });
  return ok && n > 0;
}
function fkMove(h, el) {   // 바뀐 뒤 그 칸의 새 자리. 줄이 없어졌으면 null
  if (!h) return null; var J = [], n;
  for (var d = 0; d < h.I.length; d++) {
    n = d < 2 ? fkRow(h.fk, el) : null; if (d < 2 && !n) return null;
    var B = d < 2 ? n.D[d] : pjtCellLines(pjtData(), J[1], J[0]), j = rowFollow(h.D[d], B, h.I[d]); if (j < 0) return null; J.push(j);
  }
  return { fk: h.mk(J), at: h.at(J), J: J };
}
/* 자료가 바뀌기 전에 부르고, 바뀐 뒤 돌려받은 함수를 부름. how: 'in' = 들어온 자료(커서 둔 칸 · 열어 둔 자리까지), 'undo' = 되돌리기(치던 칸까지), 없음 = 내가 고침(저장을 기다리는 칸 · 누르는 중인 단추만) */
var ROW_BOX = '.memor, .dutyr, .spr, .specr, .pomc, .potl, .posub, .sjsr, .pbr, .sudr, .mpj tr', ptrEl = null, ptrHeld = null;   // ptrEl = 지금 누른 곳(30-core mousedown)
function rowBox(el) { return el && el.closest ? el.closest(ROW_BOX) : null; }
function rowHold(how) {
  var all = how === 'in', a = document.activeElement, E = [], N = [], pr = ptrDown && ptrEl && ptrEl.closest && ptrEl.closest('[data-a]'), pb = pr && rowBox(pr), ph = null;
  if (pr) { ptrHeld = pr; if (pb) [].some.call(pb.querySelectorAll('[data-fk]'), function (x) { var fk = x.getAttribute('data-fk'); ph = fkRow(fk, x); if (ph) ph.fk = fk; return ph; }); }   // 누르는 사이(누름 ~ 뗌)에 줄이 밀림: 누른 ✕ · 체크의 번호도 같이 고침
  [all || how && a && !untouched(a) ? a : null, pendingCommit].forEach(function (el) { var fk = el && el.getAttribute && el.getAttribute('data-fk'), h = fk && !el.__gone && fkRow(fk, el); if (h && !E.some(function (x) { return x.el === el; })) { h.fk = fk; E.push({ el: el, h: h }); } });
  if (all) {
    ['pohOwn', 'pjtEd'].forEach(function (k) { var h = fkRow(ui[k]); if (h) { h.fk = ui[k]; N.push({ h: h, put: function (m) { ui[k] = m ? m.fk : ''; } }); } });
    if (ui.pjtIns) { var hi = fkRow(pjtFk(ui.pjtIns.r, ui.pjtIns.c, ui.pjtIns.k)); if (hi) { hi.fk = pjtFk(ui.pjtIns.r, ui.pjtIns.c, ui.pjtIns.k); N.push({ h: hi, put: function (m) { if (m) ui.pjtIns = { c: m.J[0], r: m.J[1], k: m.J[2] }; } }); } }
    if (ui.cur && ui.cur.t === 's') { var fs = 'sjs-' + ui.cur.cid + '-' + ui.cur.i, hs = fkRow(fs); if (hs) { hs.fk = fs; N.push({ h: hs, put: function (m) { if (m) ui.cur.i = m.J[0]; else ui.cur = null; } }); } }
  }
  return function () {
    if (ph) { var pm = fkMove(ph), i0 = ph.I.length > 1 ? ph.I[1] : ph.I[0], i1 = pm ? (pm.J.length > 1 ? pm.J[1] : pm.J[0]) : -1; if (!pm) pr.__gone = 1; else if (i0 !== i1) ['data-i', 'data-k', 'data-pr'].forEach(function (k) { if (pr.getAttribute(k) === String(i0)) pr.setAttribute(k, String(i1)); }); }
    N.forEach(function (x) { x.put(fkMove(x.h)); });
    E.forEach(function (x) {
      var m = fkMove(x.h, x.el), el = x.el; if (m && m.fk === x.h.fk) return;
      if (!m) { if (all) goneMark(el, x.h.fk); el.__gone = 1; el.setAttribute('data-fk', x.h.fk + '-gone'); return; }
      el.setAttribute('data-fk', m.fk); Object.keys(m.at).forEach(function (k) { if (el.hasAttribute(k)) el.setAttribute(k, m.at[k]); });
    });
  };
}
/* 번호로 세는 줄이 밀렸나(화면의 ✕ · 체크가 옛 번호를 들고 있음) */
var ROW_LISTS = ['pjMods', 'pjTools', 'pjSets', 'suCrew', 'suPlan', 'bgl', 'planb', 'duty', 'spell', 'spec', 'L', 'rows', 'cols'];
function rowsMoved(o, n) {
  return ROW_LISTS.some(function (k) {
    var A = o && o[k], B = n && n[k]; if (!Array.isArray(A) || !Array.isArray(B) || jEq(A, B)) return false;
    return A.length !== B.length || seqMap(A.map(seqKey), B.map(seqKey)).some(function (j, i) { return j >= 0 && j !== i; });
  });
}
/* 다른 창 · 다른 기기의 자료로 바꿈(두 길이 다 여기로: 창 = storage, 구글 = absorb) */
function docIn(nd) {
  var o = {}; COLLS.forEach(function (c) { (doc[c] || []).forEach(function (r) { o[c + r.id] = r; }); });
  if (COLLS.some(function (c) { return (nd[c] || []).some(function (r) { var p = o[c + r.id]; return p && p !== r && (p.u || 0) !== (r.u || 0) && (rowsMoved(p, r) || p.qty !== r.qty && rowsMoved({ rows: p.pjSets || [] }, { rows: r.pjSets || [] })); }); })) { scrOld = true; pohWas = {}; }
  inTake(doc, nd); var h = rowHold('in'), own = [document.activeElement, pendingCommit].map(function (el) { return el && !el.__gone && goneText(el) && { el: el, ids: ownIds(el) }; });
  doc = nd; inTick++; reindex(); h();
  own.forEach(function (x) {   // 줄이 아니라 그 칸의 주인(P\u004f · 항차 · 할 일 · 업체)이 지워짐: 치는 중이라도 바로 새로 그림. 전에는 지워진 P\u004f 가 그대로 보여 계속 쳤고, 친 것은 전부 말없이 버려졌음(검사 F390)
    if (!x || !x.ids.some(function (id) { return !ownHas(id); })) return; scrOld = true; if (x.el.__gone) return;   // 줄 번호 칸은 rowHold 가 이미 표시해 둠 → 새로 그리기만(수주 199, 검사 F426: 지워진 P\u004f 가 Enter 를 누를 때까지 남아 있었음)
    var fk = x.el.getAttribute('data-fk'); goneMark(x.el, fk); x.el.__gone = 1; x.el.setAttribute('data-fk', fk + '-gone');
    if (fk === 'add') ui.add = null; if (fk === 'tedit') ui.editItem = '';
  });
  if (ui.pop && ui.pop.type === 'sud' && !IX.cs[ui.pop.id]) { ui.pop = null; if (!own.some(function (x) { return x && x.el.__lost; })) setTimeout(function () { udSay('다른 곳에서 지워진 항차라 상세일정 창을 닫았어'); }, 0); }   // 치던 글이 있으면 그 알림(goneKeep: Memo 에 남겼어)만. 둘 다 띄우면 이것이 늦게 와서 덮었음(수주 200, 검사 F447)
}
/* ── 치던 글 건지기 ── 글을 치는 중 다른 창 · 기기에서 그 줄(또는 그 P\u004f · 할 일)을 지우면, 친 글이 말없이 사라지고 커서도 없어졌음(수주 196, 검사 F390 F391).
 * → 같은 화면에 새 줄 칸이 있으면(Memo · Scrap Paper · 업무 분장 · 표기 규칙 · 제품 스펙 · 할 일) 글 · 커서를 거기로 옮겨 이어서 치게 하고,
 *   없으면(모델 비고 · PLM · P\u004f 칸 …) Memo 새 줄로 남기고 위쪽에 잠깐 알림. 숫자 · 날짜만 친 것은 알리기만. 현황판은 제 방식(69-stat.js)이 있어 뺌 */
function goneText(el) { return SJ && el && el.getAttribute && el.getAttribute('data-fk') && /^(TEXTAREA|INPUT)$/.test(el.tagName) && !/^(checkbox|radio|file)$/.test(el.type) && !(el.closest && el.closest('.dlg, .stgs')); }
function ownIds(el) { var L = ['data-id', 'data-case', 'data-cid'].map(function (k) { return el.getAttribute(k); }); if (el.getAttribute('data-fk') === 'add' && ui.add) L.push(ui.add.parent, ui.add.caseId); return L.filter(ownHas); }
function ownHas(id) { return !!id && !!(IX.item[id] || IX.cs[id] || IX.company[id]); }
function goneMark(el, fk) { if (goneText(el) && !untouched(el)) el.__lost = { fk: fk, id: fk === 'add' && ui.add && ui.add.parent || el.getAttribute('data-id') || el.getAttribute('data-case') || '', lab: el.getAttribute('aria-label') || '' }; }
function goneNew(L) {
  var m, fk = L.fk, q = null, at = function (k) { return document.querySelector('#app [data-fk="' + k + '"]'); };
  if ((m = /^(memo|memodu|memow|spell)-\d+$/.exec(fk))) q = at(m[1] + '-new');
  else if ((m = /^(duty|spec)-\d+-(.+)$/.exec(fk))) q = at(m[1] + '-new-' + m[2]);
  else if (fk === 'tedit' || fk === 'add') q = L.cid && [].filter.call(document.querySelectorAll('#app textarea[data-e="apAdd"]'), function (x) { var c = IX.cs[L.cid]; return (x.getAttribute('data-case') === L.cid || c && x.getAttribute('data-case') === c.parent) && x.offsetParent; })[0];   // 항차에 딸린 줄도 그 카드의 새 줄로(검사 F428)
  else if ((m = /^sjs-(.+)-\d+$/.exec(fk))) q = at('sjs-' + m[1] + '-n');
  return q && /^(TEXTAREA|INPUT)$/.test(q.tagName) && !q.value ? q : null;
}
function goneWhere(id) {   // 어느 P\u004f 였는지(지워진 것이라 IX 말고 자료에서)
  var one = function (k, i) { return (doc[k] || []).filter(function (r) { return r.id === i; })[0]; }, it = one('items', id), c = one('cases', it ? it.caseId : id); if (!c) return '';
  var p = c.parent && one('cases', c.parent), co = one('companies', c.companyId); return [co && co.name, p && p.name, c.name].filter(Boolean).join(' ');
}
function goneKeep(el, s0, s1) {
  var L = el && el.__lost, v = L ? keepText(el.value) : ''; if (!L) return; el.__lost = null; if (!v.trim()) return;
  if (L.fk === 'tedit' || L.fk === 'add') { var it = (doc.items || []).filter(function (r) { return r.id === L.id; })[0]; L.cid = it ? it.caseId : L.cid || L.id; }
  var q = goneNew(L);
  if (q) {
    q.focus({ preventScroll: true }); if (!document.execCommand('insertText', false, v) || q.value !== v) { q.value = v; q.dispatchEvent(new Event('input', { bubbles: true })); }
    q.__ty = 1; try { if (s0 != null) q.setSelectionRange(s0, s1); } catch (x) {} if (q.classList.contains('autoh')) autoH(q); q.scrollIntoView({ block: 'nearest' }); seeUp(q);
    udSay('다른 곳에서 지워진 줄이라 쓰던 글은 새 줄로 옮겼어'); return;
  }
  if (!/[^\d\s.,:\/()\-~+%]/.test(v)) { udSay('다른 곳에서 지워진 칸이야. 쓰던 값: ' + v.trim()); return; }
  var w = goneWhere(L.id), lab = [w, L.fk === 'tedit' ? '할 일' : L.lab.split(':')[0]].filter(Boolean).join(' · ');
  change(function () { var M = memoList('memo'); M.push({ id: uid(), t: v.trim() + (lab ? '\n(지워진 칸에 쓰던 글: ' + lab + ')' : ''), at: now() }); memoPut(M, 'memo'); });
  udSay('다른 곳에서 지워진 칸이라 쓰던 글은 Memo에 남겼어', 1);
}

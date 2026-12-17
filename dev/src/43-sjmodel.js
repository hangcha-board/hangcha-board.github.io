/* ───────── 신규 수주: 이슈 묶음 자료 · '지금' 계산 (SJ에서만 쓰임) ─────────
 * 줄 종류 it.kind: ''(할 일) · 'ev'(일어난 일) · 'if'(만약). 윗줄은 예전처럼 it.parent, 순서는 it.sjo.
 *  · 이슈 = 윗줄 없는 '일어난 일'(머리줄). 머리줄 바로 밑 줄 = 순서 줄(할 일, 또는 중간에 일어난 일)
 *  · 할 일 밑 kind '' = 하위 줄(└), kind 'if' = 만약. 만약 밑 'if' = 그것도 안 될 때
 *  · it.fail = 안 됨, it.par = 윗줄과 동시에(같은 층), it.at = 일어난 날(YYYY-MM-DD), it.rep = 보고에 꼭(1) · 빼기(-1)
 *  · 윗줄 없는 할 일 = 이슈 없는 줄(옛 자료). 건 · 장비 맨 위에 머리 없이 같은 격자로 */
function sjK(it) { return it && it.kind === 'ev' ? 'ev' : it && it.kind === 'if' ? 'if' : ''; }
function sjDone(it) { return showSide(it) === 'done'; }
function sjFailed(it) { return !!(it && it.fail) && !sjDone(it); }
/* 다시 그릴 때마다(reindex) 윗줄 → 아랫줄 목록을 한 번에 만듦 */
function sjIndex() {
  var K = {}, T = {};
  Object.keys(IX.itemsBy).forEach(function (cid) {
    IX.itemsBy[cid].forEach(function (it) { var p = parentOf2(it); if (p) (K[p.id] = K[p.id] || []).push(it); else (T[cid] = T[cid] || []).push(it); });
  });
  Object.keys(K).forEach(function (k) { K[k].sort(sjCmp); });
  Object.keys(T).forEach(function (k) { T[k].sort(sjCmp); });
  IX.sk = K; IX.st = T; IX.ss = {};
}
function sjKids(it) { return (IX.sk && IX.sk[it.id]) || []; }
function sjTops(cid) { return (IX.st && IX.st[cid]) || []; }
function sjIsHead(it) { return sjK(it) === 'ev' && !parentOf2(it); }
function sjHeadOf(it) { for (var x = it, n = 0; x && n < 40; n++) { var p = parentOf2(x); if (!p) return sjIsHead(x) ? x : null; x = p; } return null; }
/* 줄의 자리: head(이슈 머리) · mid(중간에 일어난 일) · seq(순서 줄) · if(만약) · sub(하위) · loose(이슈 없는 줄) */
function sjRole(it) {
  var p = parentOf2(it), k = sjK(it);
  if (!p) return k === 'ev' ? 'head' : 'loose';
  if (sjIsHead(p)) return k === 'ev' ? 'mid' : 'seq';
  if (k === 'if') { var r = sjRole(p); if (r === 'seq' || r === 'if' || r === 'loose') return 'if'; }
  return 'sub';
}
function sjIfs(x) { return sjKids(x).filter(function (k) { return sjK(k) === 'if' && sjRole(k) === 'if'; }); }
function sjSubs(x) { return sjKids(x).filter(function (k) { return sjRole(k) === 'sub'; }); }
/* 층: 순서 줄을 위에서부터. 중간에 일어난 일은 따로 한 줄(번호 없음, 층을 끊음). '동시에'(par)는 바로 앞 층에 붙음 */
function sjLayers(h) {
  var L = [], cur = null, n = 0;
  sjKids(h).forEach(function (x) {
    if (sjK(x) === 'ev') { cur = null; L.push({ ev: x }); return; }
    if (x.par && cur) { cur.items.push(x); return; }
    cur = { n: ++n, items: [x] }; L.push(cur);
  });
  return L;
}
/* 줄 하나가 해결됐는지 (명세 5-3): 됨 → 해결. 안 됨이 아니면 → 이 줄이 지금. 안 됨이면 만약을 위에서부터 */
function sjSettle(x, d) {
  d = d || 0;
  if (sjDone(x) || x.ended) return { ok: 1, now: [] };
  if (!x.fail) return { ok: 0, now: [x] };
  if (d > 30) return { ok: 0, now: [], blk: 1 };
  var ifs = sjIfs(x);
  for (var i = 0; i < ifs.length; i++) { var r = sjSettle(ifs[i], d + 1); if (r.ok || r.now.length) return r; }
  return { ok: 0, now: [], blk: 1 };
}
function sjAnyFail(x, d) { d = d || 0; if (d > 30) return false; if (x.fail) return true; return sjIfs(x).some(function (y) { return sjAnyFail(y, d + 1); }); }
/* 이슈 상태: L(층 · 중간 일), T(할 일 층만), cur(지금 층 번호, 0부터), now(지금인 줄), st: empty | now | blk(막힘) | done(다 됨) */
function sjState(h) {
  if (IX.ss && IX.ss[h.id]) return IX.ss[h.id];
  var L = sjLayers(h), T = L.filter(function (x) { return !x.ev; }), cur = T.length, now = [], blk = false, fails = {};
  for (var i = 0; i < T.length; i++) {
    var rs = T[i].items.map(function (x) { return sjSettle(x); });
    if (rs.every(function (r) { return r.ok; })) continue;
    cur = i; rs.forEach(function (r) { now = now.concat(r.now); }); blk = !now.length; break;
  }
  T.forEach(function (t, k) { if (t.items.some(function (x) { return sjAnyFail(x); })) fails[k] = 1; });
  var ns = {}; now.forEach(function (x) { ns[x.id] = 1; });
  var s = { L: L, T: T, cur: cur, now: now, ns: ns, st: !T.length ? 'empty' : cur >= T.length ? 'done' : blk ? 'blk' : 'now', fails: fails };
  if (IX.ss) IX.ss[h.id] = s;
  return s;
}
/* 만약 줄 모양: live(윗줄이 안 됨 → 진한 호박색, 지금이 될 수 있음) · moot(윗줄이 됨 → 필요 없음, 흐리게) · wait(아직 → 점선) */
function sjIfState(x, d) { var p = parentOf2(x); if (!p) return 'wait'; if (sjDone(p)) return 'moot'; if (!p.fail) return 'wait'; return sjRole(p) === 'if' && (d || 0) < 30 && sjIfState(p, (d || 0) + 1) !== 'live' ? 'wait' : 'live'; }   // 시안 markLive: 윗줄이 안 됨이고, 윗줄도 만약이면 그것도 살아 있어야
function sjIfDepth(x) { var d = 0; for (var p = x; p && sjRole(p) === 'if' && d < 30; p = parentOf2(p)) d++; return d; }
/* 'N일째': 그 줄이 지금이 된 날부터 달력 날짜 차이 (만든 날 · 차례를 바꾼 날 · 앞 층이 끝난 날 · 윗줄이 안 됨이 된 날 중 늦은 것) */
function sjSince(x) {
  var t = Math.max(x.c || 0, x.m || 0), r = sjRole(x);
  if (r === 'if') { var p = parentOf2(x); if (p) t = Math.max(t, p.failAt || 0); }
  if (r === 'seq') {
    var h = sjHeadOf(x), T = h ? sjState(h).T : [], k = -1;
    T.forEach(function (ly, i) { if (ly.items.indexOf(x) >= 0) k = i; });
    if (k > 0) T[k - 1].items.forEach(function (y) { [y].concat(subTreeIfs(y)).forEach(function (z) { t = Math.max(t, z.doneAt || 0, z.ended || 0); }); });
  }
  return t;
}
function subTreeIfs(y) { var out = [], q = sjIfs(y), n = 0; while (q.length && n++ < 500) { var z = q.shift(); out.push(z); q = q.concat(sjIfs(z)); } return out; }
function sjDayN(t) { if (!t) return 0; var a = new Date(t), b = new Date(now()); a.setHours(0, 0, 0, 0); b.setHours(0, 0, 0, 0); return Math.max(0, Math.round((b - a) / DAY)); }
/* 왼쪽 목록 숫자(수주 앱): 지금인 줄 수 + 이슈 없는 줄 중 체크 안 된 것 */
function sjOpenOwn(c) {
  var n = 0;
  sjTops(c.id).forEach(function (t) {
    if (t.ended) return;
    if (sjIsHead(t)) { n += sjState(t).now.length; return; }
    [t].concat(subTree(t)).forEach(function (x) {
      if (sjDone(x) || x.ended || x.fail) return;
      if (sjRole(x) === 'if' && sjIfState(x) !== 'live') return;
      n++;
    });
  });
  return n;
}

/* ───────── 배경: 세 곳(건 · 장비 · 이슈) 같은 모양 ─────────
 * 건 · 장비 = c.bgl(줄마다 {t, urg, rep}) + c.story(줄바꿈으로 이은 글, 옛 '지금 상황'과 같은 자료라 옛 앱 · 다른 기기와 맞물림).
 * 읽을 땐 bgl과 story가 같으면 bgl, 다르면(옛 앱이 story만 고침) story를 기준으로 다시 만들고 같은 글의 색 · 보고 표시는 살림.
 * 이슈 = 머리줄의 it.bgl. 한 칸 안 줄바꿈은 \u2028 */
function sjStoryLines(c) { return String(c.story || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean); }
function sjStorySave(c, L) { var v = L.join('\n'); if ((c.story || '') === v) return false; c.story = v; touch('cases', c); return true; }
function sjIn(t) { return String(t).replace(/\u2028/g, '\n'); }
function sjOut(v) { return String(v || '').split('\n').map(function (x) { return x.replace(/\s+/g, ' ').trim(); }).filter(Boolean).join('\u2028'); }
function sjIsItem(o) { return !!o && o.caseId != null; }
function sjIsCo(o) { return !!o && IX.company[o.id] === o; }   // 업체 배경(사용자 12/17): 업체 줄의 bgl. story는 PO · 항차에만
function sjOwner(id) { return IX.cs[id] || IX.item[id] || IX.company[id] || null; }
function sjBg(o) {
  var cp = function (x) { var r = { t: String(x.t) }; if (x.urg) r.urg = x.urg; if (x.rep) r.rep = x.rep; if (x.rt) { r.rt = String(x.rt); r.rb = String(x.rb || ''); } if (x.lv > 0) r.lv = Math.min(3, x.lv | 0); return r; };   // rt · rb = 보고용 글 · 고칠 때의 판 글
  var B = Array.isArray(o.bgl) ? o.bgl.filter(function (x) { return x && String(x.t || '').trim(); }) : [];
  if (sjIsItem(o) || sjIsCo(o)) return B.map(cp);
  var S = sjStoryLines(o);
  if (B.map(function (x) { return String(x.t).trim(); }).join('\n') === S.join('\n')) return B.map(cp);
  var used = {};
  return S.map(function (t) { for (var i = 0; i < B.length; i++) if (!used[i] && String(B[i].t).trim() === t) { used[i] = 1; var r = cp(B[i]); r.t = t; return r; } return { t: t }; });
}
/* 배경 줄 하위 항목(사용자 12/17 "모든 곳에 하위 항목"): 줄마다 lv(0~3). 하위 = 바로 뒤에 이어지는 lv가 더 큰 줄들 */
function sjBgSpan(L, i) { var n = 1, lv = (L[i] && L[i].lv) || 0; while (i + n < L.length && ((L[i + n].lv || 0) > lv)) n++; return n; }
function sjBgRemove(L, i) {   // 한 줄만 지움: 딸린 하위는 한 단계 위로(원래 앱 줄 하위 규칙과 같음)
  var n = sjBgSpan(L, i), lv = (L[i] && L[i].lv) || 0;
  for (var k = i + 1; k < i + n; k++) { var v = (L[k].lv || 0) - 1; if (v > 0) L[k].lv = v; else delete L[k].lv; }
  L.splice(i, 1); return lv;
}
function sjBgSave(o, L) {
  var nb = L.filter(function (x) { return x && x.t; }).map(function (x) { var r = { t: x.t }; if (x.urg) r.urg = x.urg; if (x.rep) r.rep = x.rep; if (x.rt) { r.rt = x.rt; r.rb = x.rb || ''; } if (x.lv > 0) r.lv = Math.min(3, x.lv | 0); return r; });
  var st = nb.map(function (x) { return x.t; }).join('\n');
  var noSt = sjIsItem(o) || sjIsCo(o);
  if (JSON.stringify(nb) === JSON.stringify(o.bgl || []) && (noSt || (o.story || '') === st)) return false;
  o.bgl = nb; if (!noSt) o.story = st;
  touch(sjIsItem(o) ? 'items' : sjIsCo(o) ? 'companies' : 'cases', o); return true;
}
/* 급한 정도: 배경 줄의 색도 건 · 장비 점에 올라감 (끝난 이슈는 빼고) */
function sjUrgExtra(c) {
  var eff = '';
  sjBg(c).forEach(function (x) { eff = urgMax(eff, urgOwn(x)); });
  sjTops(c.id).forEach(function (t) { if (!t.ended && sjIsHead(t)) sjBg(t).forEach(function (x) { eff = urgMax(eff, urgOwn(x)); }); });
  return eff;
}
/* 이 건 · 장비의 이슈 (머리줄), 끝난 것 / 안 끝난 것 */
function sjHeads(cid, ended) { return sjTops(cid).filter(function (t) { return sjIsHead(t) && !!t.ended === !!ended; }); }
function sjLoose(cid) { return sjTops(cid).filter(function (t) { return !sjIsHead(t); }); }
/* 이슈 통째로(머리 + 그 아래 전부) */
function sjIssueAll(h) { return [h].concat(subTree(h)); }
function sjToday() { return ymd(now()); }
/* 플랜 B → 만약 줄 (수주 앱만): 옛 it.planb 글을 그 줄의 만약 줄로 옮김(한 자료로). 자료가 바뀌므로 옮기기 전 원래 자료 전체를
 * 'hc_doc_backup_YYYYMMDD'(구글 계정이면 뒤에 :계정)에 그대로 보관 — 그날 첫 것만 남김. 보관을 못 하면 옮기지 않음(옛 모양대로 보임).
 * 새 줄 id는 원래 줄 id + 글로 정해짐 → 두 기기가 따로 옮겨도 같은 줄 하나로 합쳐짐 */
function sjHash(s) { var a = 2166136261, b = 5381; for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); a = Math.imul(a ^ c, 16777619) >>> 0; b = (Math.imul(b, 33) + c) >>> 0; } return a.toString(36) + b.toString(36); }
function sjPlanbRaw(it) { return (it && it.planb || []).filter(function (x) { return x && String(x).trim(); }); }
function sjMigrate() {
  if (!doc || !doc.items) return false;
  var todo = doc.items.filter(function (it) { return !it.del && sjPlanbRaw(it).length; });
  if (!todo.length) return false;
  var w = who(), bk = 'hc_doc_backup_' + ymd(now()).replace(/-/g, '') + (w === 'local' ? '' : ':' + w);
  if (lsGet(bk, null) == null && !lsSet(bk, doc)) return false;
  var ids = {}; doc.items.forEach(function (r) { ids[r.id] = r; });
  todo.forEach(function (it) {
    var seen = {};
    sjPlanbRaw(it).forEach(function (t, k) {
      t = String(t).trim(); seen[t] = (seen[t] || 0) + 1;
      var id = 'pb-' + sjHash(it.id + '\n' + t + '\n' + seen[t]);
      if (ids[id] && !ids[id].del) return;   // 다른 기기에서 이미 옮김
      var x = { id: id, caseId: it.caseId, stepId: '', text: t, side: 'me', who: '', due: 0, day: 0, wk: '', after: '', parent: it.id, kind: 'if', c: (it.c || 0) + k + 1, m: (it.c || 0) + k + 1 };
      if (ids[id]) { var old = ids[id]; Object.keys(old).forEach(function (q) { delete old[q]; }); Object.assign(old, x); put('items', old); } else { put('items', x); ids[id] = x; }
    });
    it.planb = []; put('items', it);
  });
  lsSet(docKey(), doc);
  return true;
}

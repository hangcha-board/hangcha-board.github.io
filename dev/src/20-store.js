/* ───────── 이 기기 저장소 ───────── */
function lsGet(k, def) { try { var v = localStorage.getItem(k); return v == null ? def : JSON.parse(v); } catch (e) { return def; } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }

var mode = lsGet('hc_mode', '');            // 'google' | 'local' | ''
var auth = lsGet('hc_auth', {}) || {};      // {token, exp, email, sub, scope, fail}
var syncInfo = {};                          // {fileId, rev, dirty}
var SY = { state: 'off', at: 0, msg: '' };  // 화면에 보이는 저장 상태
var saveFail = false;
function who() { return mode === 'google' && auth.sub ? auth.sub : 'local'; }
function docKey() { return 'hc_doc:' + who(); }
/* 저장된 자료가 깨져 있으면(수주 186, 검사 F120): 전에는 안내 없이 빈 판으로 열리고, 뭔가 적는 순간 빈 자료로 덮어썼음.
 * → 원본 글자를 따로 남기고(…:bad) 위에 알림 줄. 구글을 쓰면 드라이브 것을 꼭 다시 읽음(rev 를 지움. 안 지우면 "드라이브와 같음"으로 보고 빈 자료를 올렸음) */
var docBad = '';
function loadLocal() {
  var k = docKey(), raw = null, v = null, bad = false; try { raw = localStorage.getItem(k); } catch (e) {}
  if (raw != null) { try { v = JSON.parse(raw); } catch (e) { bad = true; } if (!bad && !(v && (Array.isArray(v.companies) || Array.isArray(v.cases)))) { bad = String(raw).length > 4; v = null; } }
  docBad = ''; if (bad) { docBad = k + ':bad'; try { localStorage.setItem(docBad, raw); } catch (e) { try { localStorage.removeItem(k); localStorage.setItem(docBad, raw); } catch (x) {} } }   // 자리가 모자라면 원래 칸을 비우고 옮김
  doc = normDoc(v);
  syncInfo = mode === 'google' && auth.sub ? (lsGet('hc_sync:' + auth.sub, {}) || {}) : {};
  if (!v && syncInfo.rev) syncInfo.rev = -1;   // 이 PC 자료가 없거나 깨짐 → 드라이브 것을 다시 받음
  reindex(); if (typeof sbLoad === 'function') sbLoad();
}
function saveSyncInfo() { if (mode === 'google' && auth.sub) lsSet('hc_sync:' + auth.sub, syncInfo); }
var mutSeq = 0;
function docPut() { return lsSet(docKey(), doc) || SJ && mode === 'google' && (lsDel('hc_base:' + auth.sub), lsSet(docKey(), doc)); }   // 저장 칸이 꽉 차면 합치기 바탕(22-base.js)을 버리고 자료부터
function persist() {
  mutSeq++;
  saveFail = !docPut();
  if (mode === 'google') { syncInfo.dirty = true; saveSyncInfo(); sbSave(); syncSoon(1500); }
}

/* 글을 치던 중에 새로 고침 · 뒤로 가기 · 탭 닫기(검사 F115) = 다른 곳을 누른 것과 같이 저장하고 나감.
 * 단, 덜 친 채 나가서 뭔가 지워지는 칸(항차 수를 줄이는 중 · 줄 글을 비우는 중)은 치기 전으로 되돌리고 나감(검사 F212: 새로 고치면 되돌리기 기록이 비어 못 살렸음) */
function leaveSafe(a) {
  var c = a.getAttribute('data-c'), v = String(a.value || '').trim(), o = a.defaultValue;
  if (c === 'pohLotN' ? (parseInt(v.replace(/[^\d]/g, ''), 10) || 0) < (parseInt(o, 10) || 1) : /^(memoSet|spellSet)$/.test(c || '') && !v && o) a.value = o;
}
function leaveSave() {
  var a = document.activeElement; if (a && a.getAttribute && a.hasAttribute('data-c')) leaveSafe(a);
  if (!mode || !a || !/^(INPUT|TEXTAREA)$/.test(a.tagName) || /^(checkbox|file|radio)$/.test(a.type) || a.id === 'pjq') return null;
  try { a.blur(); } catch (x) {} if (typeof commitPending === 'function' && !ptrDown) commitPending();   // 나가는 중엔 '조금 뒤 저장'이 안 돌 수 있어 바로
  return a;
}
if (typeof window !== 'undefined') {
  ['beforeunload', 'pagehide'].forEach(function (k) { window.addEventListener(k, leaveSave); });
  /* 폰 · 아이패드: 다른 앱에 간 사이 기기가 이 탭을 꺼 버리면 "나간다"는 신호가 아예 안 옴 → 가려지는 순간 저장해 둠(r20, 검사 F115 나머지). 돌아왔을 때 그대로 살아 있으면 쓰던 칸 · 커서로 되돌림. PC 는 창만 바꿔도 가려지므로 안 함(치던 채로 둠) */
  var hidCell = null;
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { hidCell = null; if (typeof pcvTouch === 'function' && pcvTouch()) hidCell = hidLeave(); }
    else if (hidCell) { var h = hidCell; hidCell = null; setTimeout(function () { hidBack(h); }, 0); }
  });
  document.addEventListener('focusout', function () { if (hidEd) setTimeout(hidDone, 0); });
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && hidEd && hidAt()) { var H = hidEd; hidEd = null; setTimeout(function () { hidEsc(H, 0); }, 0); } }, true);
}
/* 다른 앱에 갔다 오면 쓰던 칸 · 글 · 커서 그대로(수주 196, 검사 F398). 나갈 때 저장한 것은 저장된 채로 두고, 그 줄을 다시 찾아 고치는 중으로만 엶.
 * 196 은 돌아올 때 저장한 것을 되돌렸는데, 되돌리기는 "지금 고친 것"이 되어 그 사이 PC 에서 고친 것을 통째로 이겼고(F422), 앞줄이 밀리면 옆줄에 글을 넣었음(F423) → 돌아올 때는 자료를 절대 안 바꿈(수주 198).
 * 새 줄 칸(할 일 · Memo · 업무 분장 …)은 나갈 때 한 줄이 생기므로 그 줄을 이어 고침. 돌아온 뒤의 Esc = 고치기 전 글(되돌리기 한 걸음, 받아 온 뒤에) */
var HID_UI = ['editCase', 'cur', 'pjtEd', 'pohOwn'], hidEd = null, hidOwn = null;   // hidOwn = 나가며 저장하는 동안 "예전에 적은 값"에 넣을 것(쓰다 만 글이라 바로 안 넣음)
var HID_NEW = { memo: function () { return memoList(); }, memodu: function () { return memoList(); }, memow: function () { return memoList(); }, spell: function () { return spellRules(); }, duty: function () { return dutyList(); }, spec: function () { return specList(); } };
function hidQ(fk) { return document.querySelector('[data-fk="' + fk + '"]'); }
function hidLeave() {
  var a = document.activeElement, fk = a && a.getAttribute && a.getAttribute('data-fk'); if (!fk) { leaveSave(); return null; }
  var P = hidEd && hidAt() ? hidEd : null; hidEd = P ? null : hidEd;   // P = 갔다 와서 고치던 칸에서 또 나감: 되돌릴 걸음을 이어받음(수주 200, 검사 F448: 두 번 갔다 오면 Esc 가 안 먹었음)
  var h = { fk: fk, v: a.value, p: -1, ty: !untouched(a) || !!P, org: a.defaultValue, it: fk === 'tedit' ? ui.editItem : '', ui: {} }, m = /^([a-z]+)-new(-.+)?$/.exec(fk), L = m && HID_NEW[m[1]], had = {}, I = {}, t0 = undoStack[undoStack.length - 1];
  try { h.p = a.selectionStart; } catch (x) {}
  HID_UI.forEach(function (k) { h.ui[k] = ui[k]; }); if (L) L().forEach(function (x) { had[seqKey(x)] = 1; }); doc.items.forEach(function (x) { I[x.id] = 1; });
  hidOwn = []; try { if (!leaveSave()) return null; } finally { h.own = hidOwn; hidOwn = null; }
  if (!SJ || !h.ty) { h.own.forEach(function (f) { f(); }); h.sv = h.v; h.row = fkRow(fk, a); if (h.row) h.row.fk = fk; return h; }
  if (typeof stHid !== 'undefined' && stHid) return h;   // 현황판은 제 방식(69-stat.js stBack)
  if (L) { var N = L(), J = []; N.forEach(function (x, i) { if (!had[seqKey(x)]) J.push(i); }); if (J.length === 1) h.fk = m[1] + '-' + J[0] + (m[2] || ''); }
  else if (!h.it) { var A = doc.items.filter(function (x) { return !I[x.id] && !x.del; }); if (A.length === 1 && String(h.v).indexOf(A[0].text) >= 0) { h.it = A[0].id; h.fk = 'tedit'; } }
  h.top = undoStack[undoStack.length - 1]; h.n = undoStack.length - 1 - undoStack.lastIndexOf(t0); if (P && P.n && P.top === t0) { h.n += P.n; h.own = P.own.concat(h.own); }
  h.row = fkRow(h.fk, a); if (h.row) { h.row.fk = h.fk; h.row.D = h.row.D.map(clone); }
  var q = !h.it && hidQ(h.fk); if (!h.it && !q) { render(); q = hidQ(h.fk); } h.sv = h.it ? IX.item[h.it] && IX.item[h.it].text : q ? q.value : null;
  return h;
}
function hidBack(h) {
  var n = document.activeElement, e, fk = h.fk, m; if (n && n !== document.body && n.getAttribute('data-fk') !== fk) return;
  if (typeof stBack === 'function' && stBack(h)) return;
  if (h.row) { m = fkMove(h.row); if (!m) return; fk = m.fk; }   // 그 사이 줄이 밀렸으면 제 줄로, 없어졌으면 그만둠
  if (h.it) { var x = IX.item[h.it]; if (!x || x.del || x.text !== h.sv && x.text !== h.org) return; ui.editItem = h.it; }
  if (SJ && h.ty) { HID_UI.forEach(function (k) { ui[k] = h.ui[k] === h.fk ? fk : h.ui[k]; }); if (h.it) ui.cur = null; render(); }
  e = hidQ(fk); if (!e || e.value !== h.v && !(SJ && h.ty && (e.value === h.sv || e.value === h.org))) return;   // 그 사이 다른 데서 그 칸을 고쳤으면 그대로 둠
  try {
    if (typeof pohCellOf === 'function' && pohCellOf(e)) pohEdit(e); if (e.classList.contains('mpjin')) { ui.pjtEd = fk; e.classList.remove('pnav'); }   // Major PJT 칸도 고치는 중으로(검사 F284: 고른 칸이 되어 이어 친 한 글자가 앞 글을 지웠음)
    e.focus({ preventScroll: true });
    if (SJ && h.ty) { e.select(); if (!document.execCommand('insertText', false, h.v) || e.value !== h.v) e.value = h.v; e.__ty = 1; if (e.classList.contains('autoh')) autoH(e); hidEd = { fk: fk, v: h.v, top: h.n > 0 ? h.top : null, n: h.n, own: h.own, at: now() }; }
    if (h.p >= 0) e.setSelectionRange(h.p, h.p); e.scrollIntoView({ block: 'nearest' }); if (SJ) seeUp(e);
  } catch (x) {}
}
function hidAt() { var a = document.activeElement; return !!a && !!a.getAttribute && !!hidEd && a.getAttribute('data-fk') === hidEd.fk && a; }
function hidDone() {   // 그 칸에서 나감: 돌아와서 더 안 고쳤으면 그 글이 다 쓴 글 = 이제 "예전에 적은 값"에
  if (!hidEd || hidAt()) return; var H = hidEd; hidEd = null;
  if (H.own.length && undoStack[undoStack.length - 1] === H.top) { H.own.forEach(function (f) { f(); }); persist(); }
}
function hidEsc(H, t) {   // 아직 다른 기기 것을 못 받았으면 조금 기다렸다가(최대 3초) 되돌림
  if (!H.top || undoStack[undoStack.length - 1] !== H.top) return;
  if (mode === 'google' && lastPull < H.at && t < 10 && tokenOk() && navigator.onLine !== false) { if (!syncBusy) syncNow(); setTimeout(function () { hidEsc(H, t + 1); }, 300); return; }
  undoLow = 1; try { for (var i = 0; i < H.n; i++) undo(true); } finally { undoLow = 0; }   // 고친 때 = 나가며 저장한 것 바로 뒤. "지금"으로 적으면 인터넷이 느리거나 끊겨 아직 못 받은 PC 의 고침을 통째로 이김(수주 199)
  if (typeof udHide === 'function') udHide(); render();
}
var undoLow = 0;

/* 화면을 통째로 다시 놓는 동안(폴드를 접음 · 아이패드를 돌림, 30-core.js keepRender) 빠졌다 다시 생기는 칸의 신호를 앱에 안 보냄 = 저장 · 닫기가 저절로 일어나지 않게. 가장 먼저 걸어 둠 */
var evHold = false;
if (typeof window !== 'undefined') ['blur', 'focus', 'focusin', 'focusout', 'beforeinput', 'input', 'change'].forEach(function (k) { window.addEventListener(k, function (e) { if (evHold) e.stopImmediatePropagation(); }, true); });

/* ───────── 되돌리기 ───────── */
var undoStack = [], redoStack = [];
function snapshot() { undoStack.push(snapStr()); if (undoStack.length > 30) undoStack.shift(); redoStack = []; }
/* 치는 순간 저장하는 칸(업체 메모 · 메모 글 · 프레젠테이션 노트)도 되돌리기에 넣음(수주 179, 검사 F215): 칸에 들어와 친 것 전부 = 한 걸음.
 * 전에는 기록이 없어서, 메모를 적고 Ctrl+Z 하면 앞서 한 다른 고침과 메모가 한꺼번에 사라졌음. k = 칸 이름, same = 결국 안 바뀐 채 나감 */
var liveK = '', liveS = null;
function liveSnap(k) { if (liveK === k && liveS && undoStack[undoStack.length - 1] === liveS) return; snapshot(); liveK = k; liveS = undoStack[undoStack.length - 1]; }
function liveEnd(k, same) { if (liveK !== k) return; if (same && liveS && undoStack[undoStack.length - 1] === liveS) undoStack.pop(); liveK = ''; liveS = null; }
function undo(one) { return undoStep(undoStack, redoStack, one); }
function redo() { return undoStep(redoStack, undoStack); }
/* 되돌릴 것이 그 사이 다른 창 · 기기에서 다시 고쳐진 것뿐이면(되돌려도 그대로) 헛누름이 되지 않게 그 앞의 것까지 감. one = 딱 한 걸음 */
function undoStep(from, to, one) {
  for (;;) {
    var s = from.pop(); if (!s) return false;
    var mix = !one && inQ.length > 0 && inQ[inQ.length - 1].n > snapIn(s), cur = snapStr();
    if (restoreDoc(s) || !mix || !from.length) { to.push(cur); return true; }
  }
}
/* 적어 둔 자료로 돌아감(그 뒤 다른 창 · 기기에서 들어온 것은 그대로 둠, 21-merge.js). 바뀐 것이 있으면 true */
function restoreDoc(s) {
  var prev = snapDoc(s), hit = false, held = rowHold('undo'); inTick++;
  COLLS.forEach(function (c) {
    var pm = {}; prev[c].forEach(function (r) { pm[r.id] = r; });
    var cm = {}; doc[c].forEach(function (r) { cm[r.id] = r; });
    var out = prev[c].map(function (r) { var cur = cm[r.id]; if (!cur || JSON.stringify(cur) !== JSON.stringify(r)) { r.u = undoLow ? Math.max(cur && cur.u || 0, r.u || 0) + 1 : uNext(cur, r); if (!/^wk:/.test(r.id)) hit = true; } return r; });
    doc[c].forEach(function (r) { if (!pm[r.id]) { if (!r.del && !/^wk:/.test(r.id)) hit = true; r.del = 1; r.u = undoLow ? (r.u || 0) + 1 : uNext(r); out.push(r); } });
    doc[c] = out;
  });
  reindex(); held(); persist(); if (typeof stFree !== 'undefined') stFree = 1; return hit;
}
/* 자료를 바꾸는 모든 일은 여기로: change(function(){...}, '되돌릴 때 보일 말') */
function change(fn, label) {
  snapshot(); if (typeof plmMove === 'function' && plmMove()) reindex();   // 옛 자리 PLM Code 옮기기(55-pohead)
  var hold = typeof pohChHold === 'function' ? pohChHold() : [], lotHold = typeof pohLotHold === 'function' ? pohLotHold() : [];
  var held = rowHold(); fn();
  reindex(); held(); if (typeof pohAutoFill === 'function' && pohAutoFill()) reindex(); if (hold.length) pohChKeep(hold); if (lotHold.length) pohLotKeep(lotHold);
  if (typeof wkLogAfter === 'function') wkLogAfter(undoStack[undoStack.length - 1]);   // 금주 변경사항(63-wk.js): 바뀌기 전 자료와 견줘 바뀐 칸을 기록(같은 되돌리기 한 번)
  persist();   // 선적 항차 모델 · 수량 자동(55-pohead.js), 같은 되돌리기 한 번에
  if (label) toast(label, true);
  render(); udShow();   // 3초 "뒤로 · 앞으로" (32-undobar.js)
}

/* ───────── 구글 로그인: 팝업(Google Identity Services 토큰 창) ─────────
 * 예전 '주소 이동 + 돌아올 때 주소에 #access_token' 방식은 크롬이 '위험한 사이트'로 막는 일이 생겨 바꿈(12/17).
 * 창이 열리려면 누름(클릭) 안에서 바로 불러야 해서, 구글 스크립트는 앱을 열 때 미리 받아 둠 */
var APP_URL = location.origin + location.pathname.replace(/index\.html$/, '');
var SCOPES = 'https://www.googleapis.com/auth/drive.appdata https://www.googleapis.com/auth/userinfo.email';
var NEED_SCOPE = 'auth/drive.appdata';
function tokenOk() { return !!auth.token && now() < (auth.exp || 0) - 60000; }
function saveAuth() { lsSet('hc_auth', auth); }
function gisReady() { return !!(window.google && google.accounts && google.accounts.oauth2); }
function gisLoad(cb) {
  if (gisReady()) { if (cb) cb(true); return; }
  var s = document.querySelector('script[data-gis]');
  if (!s) { s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.setAttribute('data-gis', '1'); document.head.appendChild(s); }
  if (cb) { s.addEventListener('load', function () { cb(gisReady()); }); s.addEventListener('error', function () { cb(false); }); }
}
function authGo(prompt, hint, mark) {
  var go = function (ok) {
    if (!ok) { authBack({ error: 'network', mark: mark }); return; }
    var o = { client_id: CFG.clientId, scope: SCOPES, include_granted_scopes: true, prompt: prompt || '',
      callback: function (r) { authBack(r && r.access_token ? { access_token: r.access_token, expires_in: r.expires_in, scope: r.scope || '', mark: mark } : { error: (r && r.error) || 'fail', mark: mark }); },
      error_callback: function (e) { var t = e && e.type; authBack({ error: t === 'popup_closed' ? 'access_denied' : t === 'popup_failed_to_open' ? 'popup' : t || 'fail', mark: mark }); } };
    if (hint) o.login_hint = hint;
    try { google.accounts.oauth2.initTokenClient(o).requestAccessToken(); } catch (x) { authBack({ error: 'fail', mark: mark }); }
  };
  if (gisReady()) go(true); else gisLoad(go);
}
function login() { closeFloat(); lsSet('hc_mode_from', mode); authGo('select_account', '', 'login'); }
function relogin() { closeFloat(); authGo(auth.fail === 'scope' ? 'consent' : '', auth.email || '', 'login'); }
/* 구글 토큰은 1시간마다 끝남. 다시 받는 창(팝업)은 사람이 누른 순간에만 열려서, 누름 없이 부르면 막혀 '구글 연결이 끊겼어' 띠가 떴음(12/18 사용자 그림).
 * → 누름 없이 열지 않고(저장 대기로 둠), 끝났거나 10분 안에 끝날 때 다음 클릭(글 쓰는 칸 누름 제외)에서 조용히 다시 받음(prompt none: 고를 것이 없으면 창이 바로 닫힘).
 * 그래도 안 되면(구글이 다시 고르라 함 등) 그때만 띠 + "다시 로그인" */
function renewDue() { return mode === 'google' && !!auth.sub && auth.fail !== 'scope' && (!auth.token || now() > (auth.exp || 0) - 10 * MIN); }
document.addEventListener('pointerdown', function (e) {
  if (!renewDue() || !gisReady() || e.button > 0 || ui.modal) return;
  var t = e.target; if (t && t.closest && t.closest('textarea,input,select,[contenteditable],[data-a="relogin"],[data-a="login"],[data-a="logout"]')) return;
  var last = lsGet('hc_silent_at', 0); if (Date.now() - last < MIN) return;   // 실패해도 1분에 한 번만
  lsSet('hc_silent_at', Date.now()); saveUi();
  authGo('none', auth.email || '', 'none');
}, true);
function logout() {
  var t = auth.token;
  if (auth.sub && !syncInfo.dirty) { lsDel('hc_doc:' + auth.sub); lsDel('hc_sync:' + auth.sub); lsDel('hc_base:' + auth.sub); }
  auth = {}; saveAuth(); mode = ''; lsSet('hc_mode', '');
  if (t) { try { fetch('https://oauth2.googleapis.com/revoke?token=' + encodeURIComponent(t), { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }).catch(function () {}); } catch (e) {} }
  undoWipe(); loadLocal(); ui.sel = ''; SY.state = 'off'; render();
}
/* 예전 주소 이동 방식으로 돌아온 주소(#access_token=…)가 남아 있으면 읽고 바로 지움 */
function authReturn() {
  if (!/(^|[#&])(access_token|error)=/.test(location.hash)) return null;
  var h = {};
  location.hash.slice(1).split('&').forEach(function (p) { var i = p.indexOf('='); if (i > 0) h[decodeURIComponent(p.slice(0, i))] = decodeURIComponent(p.slice(i + 1).replace(/\+/g, ' ')); });
  history.replaceState(null, '', location.pathname + location.search);
  var st = null; try { st = sessionStorage.getItem('hc_state'); sessionStorage.removeItem('hc_state'); } catch (e) {}
  var ost = lsGet('hc_ost', null); lsDel('hc_ost');
  if (ost && !(ost.s && Date.now() - ost.t < 10 * MIN)) ost = null;
  var okState = h.state && ((st && h.state === st) || (ost && h.state === ost.s));
  if (!okState) return { error: 'state' };
  h.mark = ost ? ost.m : '';
  return h;
}
function userinfo() {
  return fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: 'Bearer ' + auth.token } })
    .then(function (r) { if (!r.ok) throw { status: r.status }; return r.json(); });
}

/* ───────── 구글 드라이브 (숨은 앱 폴더의 파일 하나) ───────── */
var FILE_NAME = 'hangcha.json';
var DRIVE = 'https://www.googleapis.com/drive/v3/files';
var UPLOAD = 'https://www.googleapis.com/upload/drive/v3/files';
function gapi(url, opt) {
  opt = opt || {};
  opt.headers = opt.headers || {};
  opt.headers.Authorization = 'Bearer ' + auth.token;
  return fetch(url, opt).then(function (r) {
    if (r.ok) return r.status === 204 ? null : r.json();
    return r.text().then(function (t) {
      var j = null; try { j = JSON.parse(t); } catch (e) {}
      var reason = '', msg = '';
      try { reason = (j.error.errors && j.error.errors[0] && j.error.errors[0].reason) || j.error.status || ''; msg = j.error.message || ''; } catch (e) {}
      throw { status: r.status, reason: reason, msg: msg };
    });
  }, function () { throw { net: true }; });
}
function multipart(metaObj, content) {
  var b = 'hc' + uid();
  return {
    type: 'multipart/related; boundary=' + b,
    body: '--' + b + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + JSON.stringify(metaObj) + '\r\n--' + b + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + content + '\r\n--' + b + '--'
  };
}
function driveList() {
  return gapi(DRIVE + '?spaces=appDataFolder&pageSize=20&orderBy=createdTime&fields=' + encodeURIComponent('files(id,name,appProperties,createdTime)') + '&q=' + encodeURIComponent("name = '" + FILE_NAME + "' and trashed = false"))
    .then(function (j) { return j.files || []; });
}
function driveRead(id) { return gapi(DRIVE + '/' + id + '?alt=media'); }
function driveMeta(id) { return gapi(DRIVE + '/' + id + '?fields=id,appProperties,trashed'); }
/* 판 번호(rev) 옆에 다는 꼬리표 = 이번에 쓴 기기 · 때. 두 기기가 같은 순간에 같은 번호로 올리면 번호만으로는 남의 것이 덮은 줄 몰랐음(수주 196, 검사 F393) → 꼬리표가 내 것이 아니면 다시 읽음 */
function syncTag() { return (syncInfo.w = uid()); }
/* 꼬리표(w)와 앞 꼬리표들(_h, 22-base.js)을 자료 안에도 넣음: 판 번호를 묻고 자료를 받는 사이에 다른 기기가 올리면 꼬리표와 자료가 서로 다른 판이 됨 */
function syncProps(rev) { return { rev: String(rev), w: syncTag() }; }
function syncBody(d, w) { var h = sbTag(w, d); return JSON.stringify(h ? Object.assign({}, d, { _w: w, _h: h }) : d); }
function driveCreate(d, rev) {
  var P = syncProps(rev), m = multipart({ name: FILE_NAME, parents: ['appDataFolder'], appProperties: P }, syncBody(d, P.w));
  return gapi(UPLOAD + '?uploadType=multipart&fields=id,appProperties', { method: 'POST', headers: { 'Content-Type': m.type }, body: m.body });
}
function driveWrite(id, d, rev) {
  var P = syncProps(rev), m = multipart({ appProperties: P }, syncBody(d, P.w));
  return gapi(UPLOAD + '/' + id + '?uploadType=multipart&fields=id,appProperties', { method: 'PATCH', headers: { 'Content-Type': m.type }, body: m.body });
}
function driveDelete(id) { return gapi(DRIVE + '/' + id, { method: 'DELETE' }); }

var syncBusy = false, syncAgain = false, syncTimer = 0, lastPull = 0, backoff = 0;
function syncSoon(ms) { clearTimeout(syncTimer); syncTimer = setTimeout(syncNow, ms == null ? 0 : ms); }
function setSY(state, msg) { var was = SY.state; SY.state = state; SY.msg = msg || ''; if (state === 'ok') SY.at = now(); paintSync(); if (was !== state && (/^(auth|noapi|err)$/.test(state) || /^(auth|noapi|err)$/.test(was))) later(); }   // 위 알림 띠가 바뀌면 화면도 다시 그림
/* 받은 자료를 지금 자료에 합침. 화면이 바뀌면 true */
function absorb(remote, ap) {   // ap = 그 파일의 꼬리표들(딸린 파일이면 없음)
  if (ap && remote && remote._w) ap = { w: remote._w, h: remote._h };   // 자료 안의 꼬리표가 진짜
  var nr = normDoc(remote), merged = mergeDocs(doc, nr), base = ap && sbOn() ? sbFind(ap.w, ap.h) : null; if (base) sbMerge(doc, nr, merged, base); if (ap && sbOn()) sbTake(nr, ap.w, ap.h);
  if (docAhead(merged, nr)) syncInfo.dirty = true;   // 이 기기에만 있는 것(같은 순간에 올리다 덮인 것 포함)은 다시 올림(검사 F393)
  var changed = !sameDoc(merged, doc);
  if (changed) { docIn(merged); docPut(); } if (ap) sbSave();   // 되돌리기 기록은 그대로(21-merge.js, 검사 F352)
  return changed;
}
function syncNow() {
  if (mode !== 'google' || !auth.sub) return;
  if (syncBusy) { syncAgain = true; return; }
  if (!tokenOk()) {
    if (auth.fail && auth.fail !== 'popup') { setSY('auth'); return; }   // 'popup' = 누름 없이 창이 막힌 것(옛 빌드) → 띠 대신 저장 대기, 다음 클릭에 조용히 받음
    setSY(syncInfo.dirty ? 'wait' : SY.state === 'off' ? 'wait' : SY.state);
    return;
  }
  syncBusy = true; syncAgain = false;
  if (syncInfo.dirty) setSY('busy');
  var seq = mutSeq, redraw = false, wrote = false, sub = auth.sub;
  var p = syncInfo.fileId
    ? driveMeta(syncInfo.fileId).then(function (m) { if (m.trashed) throw { status: 404 }; return [m]; })
        .catch(function (e) { if (e.status === 404) { syncInfo.fileId = ''; syncInfo.rev = 0; return driveList(); } throw e; })
    : driveList();
  p.then(function (files) {
    if (auth.sub !== sub) throw { stale: true };
    if (!files.length) {
      purge(doc);
      return driveCreate(doc, 1).then(function (f) { syncInfo.fileId = f.id; syncInfo.rev = 1; wrote = true; sbPush(); });
    }
    var main = files[0], extra = files.slice(1);
    var rrev = Number(main.appProperties && main.appProperties.rev) || 0;
    var rw = main.appProperties && main.appProperties.w || '', needRead = syncInfo.fileId !== main.id || rrev !== syncInfo.rev || rw !== (syncInfo.w || '') || extra.length;
    var chain = Promise.resolve(), seen = rw;
    if (needRead) {
      [main].concat(extra).forEach(function (f) {
        chain = chain.then(function () { return driveRead(f.id); }).then(function (remote) { if (f === main && remote && remote._w) seen = remote._w; if (absorb(remote, f === main && main.appProperties || null)) { redraw = true; if (scrOld) laterNew(); } });   // 줄이 밀렸으면 올리기가 끝나길 안 기다리고 바로 새로 그림(21-merge.js)
      });
      if (extra.length) chain = chain.then(function () { syncInfo.dirty = true; });
    }
    return chain.then(function () {
      if (auth.sub !== sub) throw { stale: true };
      syncInfo.fileId = main.id;
      if (!syncInfo.dirty) { syncInfo.rev = rrev; syncInfo.w = seen; if (SB && SB.w1 === seen && !SB.ok) { SB.ok = 1; sbSave(); } return; }   // 이 기기에만 있는 줄이 있을 때만 올림(absorb 가 dirty 를 켬)
      purge(doc);
      return driveWrite(main.id, doc, rrev + 1).then(function () {
        syncInfo.rev = rrev + 1; wrote = true; sbPush();
        return Promise.all(extra.map(function (f) { return driveDelete(f.id).catch(function () {}); }));
      });
    });
  }).then(function () {
    if (seq === mutSeq) syncInfo.dirty = false;
    saveSyncInfo(); lastPull = now(); backoff = 0;
    syncBusy = false; setSY('ok');
    if (redraw) laterNew();
    if (syncAgain || syncInfo.dirty) syncSoon(800); else if (wrote) syncSoon(2500 + Math.random() * 2500);   // 올린 뒤 한 번 더 봄 = 같은 순간에 올린 다른 기기 것이 덮었으면 다시 받아 합침
    if (lsGet('hc_adopt', 0)) offerAdopt();
  }).catch(function (e) {
    syncBusy = false; saveSyncInfo();
    if (e && e.stale) return;
    if (e && e.net) { setSY('wait', '인터넷 연결을 기다리는 중'); backoff = Math.min((backoff || 15000) * 2, 5 * MIN); syncSoon(backoff); return; }
    if (e && e.status === 401) { auth.token = ''; saveAuth(); setSY('wait'); return; }   // 다음 클릭에 조용히 다시 받음
    if (e && e.status === 403 && /accessNotConfigured|SERVICE_DISABLED/i.test(e.reason + ' ' + e.msg) || (e && /has not been used|is disabled/i.test(e.msg || ''))) { setSY('noapi'); render(); return; }
    if (e && e.status === 403 && /insufficient|scope/i.test(e.reason + ' ' + e.msg)) { auth.fail = 'scope'; saveAuth(); setSY('auth'); render(); return; }
    if (e && (e.status === 429 || e.status >= 500 || e.status === 403)) { setSY('wait', '구글이 잠깐 바빠. 다시 해볼게'); backoff = Math.min((backoff || 15000) * 2, 5 * MIN); syncSoon(backoff); return; }
    setSY('err', '저장 중 문제가 생겼어' + (e && e.status ? ' (' + e.status + ')' : '')); render();
  });
}
/* 로그인 없이 쓰던 자료가 이 기기에 있으면 계정 자료에 합칠지 한 번 물음 */
function offerAdopt() {
  lsDel('hc_adopt');
  var loc = lsGet('hc_doc:local', null);
  if (!loc) return;
  loc = normDoc(loc);
  var n = loc.cases.filter(function (c) { return !c.del; }).length + loc.items.filter(function (c) { return !c.del; }).length;
  if (!n) return;
  ui.modal = { type: 'adopt', n: loc.cases.filter(function (c) { return !c.del; }).length };
  render();
}
function adoptLocal() {
  var loc = normDoc(lsGet('hc_doc:local', null));
  change(function () { doc = mergeDocs(doc, loc); }, '이 PC 자료를 합쳤어');
}

/* ───────── 내보내기 · 가져오기 ───────── */
function exportFile() {
  var d = new Date(now());
  var name = 'hangcha-' + ymd(now()).replace(/-/g, '') + '-' + p2(d.getHours()) + p2(d.getMinutes()) + '.json';
  var m = meta(); m.lastExport = now(); touch('meta', m); persist();
  fileDown(name, JSON.stringify({ app: 'hangcha', exportedAt: now(), doc: doc }, null, 1));
  toast('파일로 내보냈어: ' + name); render();
}
function fileDown(name, text) {
  var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' })); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
function readImport(file, cb) {
  if (!file) return;
  if (file.size > 20 * 1024 * 1024) { cb('파일이 너무 커 (20MB 넘음)'); return; }
  var fr = new FileReader();
  fr.onload = function () {
    try {
      var j = JSON.parse(fr.result), d = j && j.doc ? j.doc : j;
      if (!d || typeof d !== 'object' || !Array.isArray(d.cases) || !Array.isArray(d.companies)) throw 0;
      cb(null, normDoc(d));
    } catch (e) { cb('승훈스 진행사항에서 내보낸 파일이 아니야'); }
  };
  fr.onerror = function () { cb('파일을 못 읽었어'); };
  fr.readAsText(file);
}
function importMerge(d) { WK_SKIP = 1; try { change(function () { doc = mergeDocs(doc, d); }, '가져온 자료를 합쳤어'); } finally { WK_SKIP = 0; } }   // 가져오기는 금주 변경사항에 안 셈
function importReplace(d) {
  if (SJ) lsSet('hc_doc_backup_' + ymd(now()), doc);   // 신규 수주: 통째로 바꾸기 전 자료를 이 PC에 한 벌 남김
  WK_SKIP = 1; try { change(function () {
    COLLS.forEach(function (c) {
      var keep = {}, cm = {}; doc[c].forEach(function (r) { cm[r.id] = r; }); d[c].forEach(function (r) { keep[r.id] = 1; r.u = uNext(cm[r.id]); });
      doc[c].forEach(function (r) { if (!keep[r.id] && !r.del && c !== 'meta') { r.del = 1; r.u = uNext(r); d[c].push(r); } });
    });
    doc = mergeDocs(emptyDoc(), d);
  }, '가져온 자료로 바꿨어'); } finally { WK_SKIP = 0; }   // 가져오기는 금주 변경사항에 안 셈
}

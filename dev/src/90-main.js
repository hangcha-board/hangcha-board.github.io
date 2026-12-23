/* ───────── 시작 ───────── */
function finishLogin(interactive) {
  return userinfo().then(function (u) {
    var changed = auth.sub && auth.sub !== u.sub;
    auth.sub = u.sub; auth.email = u.email || ''; saveAuth();
    var from = lsGet('hc_mode_from', ''); lsDel('hc_mode_from');
    if (interactive && from === 'local') lsSet('hc_adopt', 1);
    mode = 'google'; lsSet('hc_mode', mode);
    if (changed) { undoWipe(); ui.sel = ''; ui.openItem = ''; }
    loadLocal(); ui.busy = ''; render(); syncNow();
  });
}
/* 옛 주소(dankanlab.github.io/hangcha/)에서 넘어올 때: 그쪽 브라우저에만 있던 자료를 주소 뒤 #hcmove= 로 받아 옴.
 * 여기 이미 자료가 있으면 덮지 않음. 받은 뒤 주소에서 바로 지움 */
function takeMoved() {
  var h = location.hash; if (h.indexOf('#hcmove=') !== 0) return;
  history.replaceState(null, '', location.pathname + location.search);
  try {
    var got = JSON.parse(decodeURIComponent(h.slice(8))), mine = lsGet('hc_doc:local', null);
    var has = function (d) { return d && ((d.cases || []).some(function (c) { return !c.del; }) || (d.items || []).some(function (x) { return !x.del; })); };
    if (!has(got)) return;
    if (has(mine)) { toast('옛 주소 자료는 이미 여기 있는 자료가 있어서 안 가져왔어. 옛 주소 더보기 > 파일로 내보내기로 옮겨 줘.'); return; }
    lsSet('hc_doc:local', got); if (!lsGet('hc_mode', '')) { lsSet('hc_mode', 'local'); mode = 'local'; }
    setTimeout(function () { toast('옛 주소에서 쓰던 자료를 옮겨 왔어'); }, 600);
  } catch (e) {}
}
/* 구글 로그인 결과 (팝업 창에서 · 예전 주소 이동에서 같은 처리) */
function authOk(back) {
  var silent = back.mark === 'none';
  auth.token = back.access_token; auth.exp = Date.now() + (Number(back.expires_in) || 3600) * 1000; auth.scope = back.scope || '';
  auth.fail = (' ' + auth.scope + ' ').indexOf(NEED_SCOPE + ' ') < 0 ? 'scope' : '';
  saveAuth();
  if (silent && auth.sub && mode === 'google') { loadLocal(); render(); finishLogin(false).catch(function () { syncNow(); }); }
  else {
    document.getElementById('app').innerHTML = '<div class="login"><div class="bx"><h1>' + esc(document.title) + '</h1><p class="mut">로그인 확인 중…</p></div></div>';
    finishLogin(true).catch(function () { auth.token = ''; saveAuth(); ui.loginErr = '구글 계정을 확인하지 못했어. 인터넷을 확인하고 다시 눌러줘.'; if (mode !== 'google') mode = lsGet('hc_mode', ''); loadLocal(); render(); });
  }
}
function authErr(back) {
  if (back.mark === 'none') { auth.fail = back.error || 'fail'; auth.token = ''; saveAuth(); return; }
  ui.loginErr = back.error === 'state' ? '로그인 확인 값이 안 맞았어. 다시 눌러줘.' : back.error === 'access_denied' ? '로그인을 취소했어.' : back.error === 'popup' ? '로그인 창이 막혔어. 다시 눌러줘.' : back.error === 'network' ? '구글에 연결하지 못했어. 인터넷을 확인하고 다시 눌러줘.' : '로그인이 안 됐어 (' + back.error + ')';
  if (mode === 'google' && !auth.sub) { mode = ''; lsSet('hc_mode', ''); }
  if (ui.loginErr && mode) toast(ui.loginErr);
}
function authBack(back) {   // 앱이 열린 채 팝업에서 돌아옴
  if (back.access_token) { authOk(back); return; }
  authErr(back);
  if (back.mark === 'none') { if (mode === 'google') setSY('auth'); }
  render();
}
/* 다른 기기에서 적고 이 기기로 돌아와 고칠 때 먼저 받아 옴(수주 197, 검사 F387): PC 를 켜 둔 채 폰에서 적고 돌아오면, 창이 가려진 적이 없어 3분까지 안 받았고 그 사이 같은 P\u004f 를 고치면 폰에서 적은 것이 사라졌음.
 * → 화면이 보이는 동안 12초마다 한 번, 그리고 15초 넘게 손을 안 댔다가 처음 움직이거나(마우스 · 손가락 · 글쇠) 창을 누르면 바로 한 번 받음. 판 번호만 물어보는 작은 부름이라 바뀐 게 없으면 자료는 안 받음 */
function pullFirst() {
  var seen = 0, go = function (e) {
    var t = Date.now(), idle = t - seen; seen = t; if (e.type !== 'focus' && idle < 15000) return;
    if (mode === 'google' && !document.hidden && !syncBusy && now() - lastPull > 4000 && SY.state !== 'noapi' && SY.state !== 'err') syncNow();
  };
  ['pointermove', 'pointerdown', 'keydown', 'wheel'].forEach(function (k) { window.addEventListener(k, go, { capture: true, passive: true }); });
  window.addEventListener('focus', function (e) { if (e.target === window) go(e); });
  setInterval(function () { if (mode === 'google' && SY.state === 'ok' && !document.hidden && !syncBusy && !backoff && now() - lastPull > 11000) syncNow(); }, 4000);
}
function init() {
  if (window.top !== window.self) { document.getElementById('app').textContent = '이 화면은 다른 사이트 안에서는 열리지 않아.'; return; }
  takeMoved();
  var back = authReturn();
  if (CFG.clientId) gisLoad();   // 로그인 창을 누르자마자 열 수 있게 미리 받음
  if (back && back.access_token) authOk(back);
  else {
    if (back) authErr(back);
    if (mode === 'google' && !auth.sub) { mode = ''; lsSet('hc_mode', ''); }
    loadLocal(); verBack(); render();
    if (SJ) window.addEventListener('pagehide', verKeep);
    if (mode === 'google') syncNow();
  }
  setInterval(function () {
    if (!mode) return;
    if (!ui.modal) later();
    if (mode === 'google' && !document.hidden && (syncInfo.dirty || now() - lastPull > 3 * MIN) && !syncBusy && SY.state !== 'noapi' && SY.state !== 'err') syncNow();
  }, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && mode) { later(); if (mode === 'google' && now() - lastPull > (SJ ? 4000 : MIN)) syncNow(); } });
  if (SJ) pullFirst();
  window.addEventListener('online', function () { if (mode === 'google') { backoff = 0; syncNow(); } });
  window.addEventListener('storage', function (e) {
    if (e.key === 'hc_auth' || e.key === 'hc_mode') { location.reload(); return; }
    if (e.key === docKey() && e.newValue) { try { docIn(normDoc(JSON.parse(e.newValue))); laterNew(); } catch (x) {} }
  });
  if ('serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js'); } catch (e) {} }
  // 새 빌드 확인: 깃허브가 옛 index.html 을 몇 분 붙잡아 두므로, 주소 뒤에 ?v=빌드 를 붙여 새 파일로 다시 엶
  if (/[?&]v=\d+/.test(location.search) && !location.hash) history.replaceState(null, '', location.pathname);
  verStart();   // 새 버전 알림(68-ver.js): 쓰는 중엔 안 막음, 내역은 열 때 한 번
}
init();

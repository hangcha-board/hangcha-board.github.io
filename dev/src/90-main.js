/* ───────── 시작 ───────── */
function finishLogin(interactive) {
  return userinfo().then(function (u) {
    var changed = auth.sub && auth.sub !== u.sub;
    auth.sub = u.sub; auth.email = u.email || ''; saveAuth();
    var from = lsGet('hc_mode_from', ''); lsDel('hc_mode_from');
    if (interactive && from === 'local') lsSet('hc_adopt', 1);
    mode = 'google'; lsSet('hc_mode', mode);
    if (changed) { undoStack = []; redoStack = []; ui.sel = ''; ui.openItem = ''; }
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
function init() {
  if (window.top !== window.self) { document.getElementById('app').textContent = '이 화면은 다른 사이트 안에서는 열리지 않아.'; return; }
  takeMoved();
  var back = authReturn();
  if (CFG.clientId) gisLoad();   // 로그인 창을 누르자마자 열 수 있게 미리 받음
  if (back && back.access_token) authOk(back);
  else {
    if (back) authErr(back);
    if (mode === 'google' && !auth.sub) { mode = ''; lsSet('hc_mode', ''); }
    loadLocal(); render();
    if (mode === 'google') syncNow();
  }
  setInterval(function () {
    if (!mode) return;
    if (!ui.modal) later();
    if (mode === 'google' && !document.hidden && (syncInfo.dirty || now() - lastPull > 3 * MIN) && !syncBusy && SY.state !== 'noapi' && SY.state !== 'err') syncNow();
  }, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && mode) { later(); if (mode === 'google' && now() - lastPull > MIN) syncNow(); } });
  window.addEventListener('online', function () { if (mode === 'google') { backoff = 0; syncNow(); } });
  window.addEventListener('storage', function (e) {
    if (e.key === 'hc_auth' || e.key === 'hc_mode') { location.reload(); return; }
    if (e.key === docKey() && e.newValue) { try { doc = normDoc(JSON.parse(e.newValue)); reindex(); undoStack = []; redoStack = []; laterNew(); } catch (x) {} }
  });
  if ('serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js'); } catch (e) {} }
  // 새 빌드 확인: 깃허브가 옛 index.html 을 몇 분 붙잡아 두므로, 주소 뒤에 ?v=빌드 를 붙여 새 파일로 다시 엶
  if (/[?&]v=\d+/.test(location.search) && !location.hash) history.replaceState(null, '', location.pathname);
  // 새 빌드가 있으면 화면 전체를 막고 '업데이트' 버튼만 보여줌. 눌러야 넘어감
  function verNotes(N, b, A) {   // 건너뛴 버전까지 버전별로(새 것 위)
    var K = Object.keys(N || {}).map(Number).filter(function (n) { return n > CFG.build && n <= b; }).sort(function (x, y) { return y - x; });
    if (!K.length) return '';
    return '<div class="updn" aria-label="바뀐 내역">' + K.map(function (n) { var L = Array.isArray(N[n]) ? N[n] : []; return '<div class="updv"><b>' + n + (A && A[n] ? '<small class="updat">' + esc(chlogAtTx(A[n])) + '</small>' : '') + '</b><ol>' + L.map(function (t) { return '<li>' + esc(String(t)) + '</li>'; }).join('') + '</ol></div>'; }).join('') + '</div>';
  }
  function verGate(b, N, A, R) {   // R = 새 디자인(suju/new/)만 고친 배포(수주 빌드 번호는 그대로, version.json rd 가 올라감)
    if (document.getElementById('upd')) return;
    var d = document.createElement('div'); d.id = 'upd'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<div class="bx"><strong>새 버전이 나왔어</strong><span>업데이트해야 계속 쓸 수 있어. 써 둔 내용은 그대로 남아.</span>' + (R && !N ? rdNotes(R) : (R ? rdNotes(R) : '') + verNotes(N, b, A)) + '<button class="btn pri" type="button">업데이트</button><span class="mut s14">' + (R ? '새 디자인 ' + CFG.rd + ' → ' + R.rd : '지금 ' + CFG.build + ' → 새 ' + b) + '</span></div>';
    document.body.appendChild(d);
    // 손가락으로 확대해 둔 화면(아이패드 · 폰 PC 버전)에서도 지금 보이는 곳 한가운데에 뜨게: 보이는 영역(visualViewport)에 맞춤 (12/20 사용자 "아이패드에서는 업데이트 창도 안 뜨고")
    var vv = window.visualViewport;
    if (vv) { var fit = function () { if (vv.scale > 1.01 || vv.offsetLeft || vv.offsetTop) { d.style.inset = 'auto'; d.style.left = vv.offsetLeft + 'px'; d.style.top = vv.offsetTop + 'px'; d.style.width = vv.width + 'px'; d.style.height = vv.height + 'px'; } else { d.style.inset = ''; d.style.left = d.style.top = d.style.width = d.style.height = ''; } }; fit(); vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
    // 뒤 화면은 클릭·키보드·포커스 모두 잠금 (업데이트 말고는 아무것도 못 함)
    var app = document.getElementById('app'); try { persist(); } catch (e) {} if (app) { app.setAttribute('inert', ''); app.setAttribute('aria-hidden', 'true'); }
    window.__hcLocked = true;
    document.addEventListener('keydown', function (e) { if (!d.contains(e.target)) { e.preventDefault(); e.stopImmediatePropagation(); btn.focus(); } }, true);
    var btn = d.querySelector('button'); btn.focus();
    btn.onclick = function () { btn.disabled = true; btn.textContent = '여는 중…'; try { persist(); } catch (e) {} setTimeout(function () { location.replace(location.pathname + '?v=' + b + (R ? 'r' + R.rd : '')); }, 300); };
  }
  function rdNotes(R) {   // 새 디자인 번호별 바뀐 내역(새 것 위)
    var N = R.rdNotes || {}, K = Object.keys(N).map(Number).filter(function (n) { return n > CFG.rd && n <= R.rd; }).sort(function (x, y) { return y - x; });
    return K.length ? '<div class="updn" aria-label="바뀐 내역">' + K.map(function (n) { var L = Array.isArray(N[n]) ? N[n] : []; return '<div class="updv"><b>새 디자인 ' + n + '</b><ol>' + L.map(function (t) { return '<li>' + esc(String(t)) + '</li>'; }).join('') + '</ol></div>'; }).join('') + '</div>' : '';
  }
  function checkVer() {
    if (location.protocol !== 'https:' && location.hostname !== '127.0.0.1') return;
    fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (v) {
      if (v && v.build > CFG.build) verGate(v.build, v.notes, v.notesAt, RD && v.rd > CFG.rd ? v : null);   // 수주 빌드와 새 디자인 번호가 같이 오른 배포 = 두 내역 다(전에는 새 디자인 내역이 빠졌음)
      else if (RD && v && v.build === CFG.build && v.rd > CFG.rd) verGate(v.build, null, null, v);
    }).catch(function () {});
  }
  checkVer(); setInterval(checkVer, 2 * MIN); window.addEventListener('focus', checkVer); window.addEventListener('pageshow', checkVer);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) checkVer(); });
}
init();

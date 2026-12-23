/* ───────── 새 버전 알림 (수주 185, 12/23 사용자 "추가로 뭘 시킨 게 없는데 왜 자꾸 업데이트창이 뜨냐? 한번 뜨면 되지?") ─────────
 * 전에는 배포할 때마다 2분 안에 화면을 통째로 막는 창이 떠서, 하루에 여러 번 올리면 일하다 말고 몇 번씩 눌러야 했음.
 *   ① 쓰는 중에 새 버전이 나옴 → 창 없음. "업데이트 내역" 탭에 작은 표시만(원래 앱은 "더보기" 단추). 누르면 [지금 바꾸기].
 *   ② 앱을 다음에 열 때(새로 고침 · 새로 열기 · 1시간 넘게 안 보다가 돌아옴 · 3시간 손 안 댐) 저절로 새 버전. 바뀐 내역은 그때 한 창으로 한 번, 하루에 한 번까지(못 본 것은 다음 날 모아서).
 *   ③ 옛 화면이 새 자료를 망칠 수 있는 배포(ver.json need 가 지금 빌드보다 높음)일 때만 막음. need = dev/config.json need · sujuNeed.
 * ver.json = 이 파일이 보는 것(빌드 · 새 디자인 번호 · need). version.json = 184 까지의 옛 화면이 보는 것 → 거기엔 need 번호만 올려 둠(옛 화면은 번호가 오르면 무조건 막으므로). build.js */
var VN = null, verHid = 0, verAway = 0, verAct = 0, verHand = 0, VER_AWAY = 60 * MIN, VER_IDLE = 180 * MIN;
function verNew() { return !!VN && (VN.build > CFG.build || (RD && VN.build === CFG.build && VN.rd > CFG.rd)); }
function verTag() { return (VN && VN.build || CFG.build) + (RD ? 'r' + (VN && VN.rd || CFG.rd) : ''); }
function verMark() {   // 표시는 다시 그리지 않고 붙임(치던 글 · 커서 그대로). 다음에 그릴 때는 chlogTab · headerHtml 이 같은 모양으로
  var on = verNew(); [].forEach.call(document.querySelectorAll('.ctabs .chlogtab, .hd .btn[data-a="menu"]'), function (b) { b.classList.toggle('hasnew', on); });
}
function verDay() { var d = new Date(now()); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function verDirty() { var a = document.activeElement; return composing || (!!a && /^(INPUT|TEXTAREA)$/.test(a.tagName) && !/^(checkbox|radio|file)$/.test(a.type) && !untouched(a)); }   // 치다 만 글이 있음
/* 새 버전으로: 보던 업체 · PO · 탭 · 굴린 자리를 적어 두고 새로 엶(주소 뒤 ?v= = 깃허브가 붙잡은 옛 index.html 피하기) */
function verSpot() { var b = document.querySelector('[data-sc="board"]'); return { at: Date.now(), co: ui.co || '', only: ui.only || '', sel: ui.sel || '', tv: ui.tplView || 0, mini: ui.miniView || 0, st: b ? b.scrollTop : 0, tp: b && RD && typeof rdTopAt === 'function' ? rdTopAt(b) : null }; }
function verPut(o) { try { sessionStorage.setItem('hc_back', JSON.stringify(o)); } catch (e) {} }
/* 새로 고침 · 홈 화면 앱이 꺼졌다 켜짐 = 보던 탭 · 업체 · PO · 자리 그대로(수주 197, 검사 F060: 어느 탭이든 Dashboard 맨 위로 돌아갔음). 주소를 새로 열면 전처럼 Dashboard 부터 */
var VER_APP = function () { try { return !!navigator.standalone || matchMedia('(display-mode: standalone)').matches; } catch (e) { return false; } };
function verKeep() { if (!mode || verGo.on) return; var o = verSpot(); o.re = 1; verPut(o); if (VER_APP()) lsSet('hc_spot', o); }
function verGo() {
  try { persist(); } catch (e) {}
  var o = verSpot(); if (o.tv === 5) o.tv = o.st = 0; verGo.on = 1; verPut(o);
  setTimeout(function () { location.replace(location.pathname + '?v=' + verTag()); }, 120);
}
ACT.verGo = function (el) { if (el) { el.disabled = true; el.textContent = '바꾸는 중…'; } verGo(); };
function verBack() {   // 첫 그리기 앞: 바꾸기 전에 보던 자리로
  var s = null; try { s = JSON.parse(sessionStorage.getItem('hc_back') || 'null'); sessionStorage.removeItem('hc_back'); } catch (e) {}
  var nav = ''; try { nav = performance.getEntriesByType('navigation')[0].type; } catch (e) {}
  if (s && s.re && !/^(reload|back_forward)$/.test(nav)) s = null;
  if (!s && SJ && VER_APP()) { s = lsGet('hc_spot', null); if (s && !(Date.now() - s.at < 60 * MIN)) s = null; }
  if (!s || !mode || !(Date.now() - s.at < (s.re ? 12 * 60 * MIN : 2 * MIN))) return;
  if (s.co && IX.company[s.co]) { ui.co = s.co; if (s.only && IX.cs[s.only]) ui.only = s.only; try { history.replaceState(ui.only ? { hcCo: ui.co, hcOnly: ui.only } : { hcCo: ui.co }, ''); } catch (e) {} }
  if (s.sel && IX.cs[s.sel]) ui.sel = s.sel; if (s.tv && SJ) ui.tplView = s.tv; if (s.mini) ui.miniView = s.mini;
  if (s.st) setTimeout(function () { var b = document.querySelector('[data-sc="board"]'); if (!b) return; b.scrollTop = s.st; if (s.tp && typeof rdTopGo === 'function') rdTopGo(b, s.tp); }, 60);   // px 만으로는 아직 안 그린 PO 의 어림 높이 때문에 다른 PO 가 나옴 → 맨 위에 걸렸던 PO 로(수주 199, 검사 F430)
}
function verLines(L) { return '<ol>' + L.map(function (t) { return '<li>' + esc(String(t)) + '</li>'; }).join('') + '</ol>'; }
function verVs(N, from, to, A) {   // 건너뛴 버전까지 버전별로, 새 것 위
  return Object.keys(N || {}).map(Number).filter(function (n) { return n > from && n <= to && Array.isArray(N[n]); }).sort(function (x, y) { return y - x; }).map(function (n) {
    var L = N[n].filter(function (t) { return !(SJ ? /^수주 \d+ ?[과와] 같은 고침/ : /화면은? 그대로/).test(t); });   // 원래 앱: "이 앱 화면은 그대로" 뿐인 판 · 새 디자인: "수주 n 과 같은 고침"(바로 밑에 그 내역이 있음)은 알릴 것이 없음
    return L.length ? '<div class="updv"><b>' + (A ? '버전 ' + n + (A[n] ? '<small class="updat">' + esc(chlogAtTx(A[n])) + '</small>' : '') : '새 디자인 ' + n) + '</b>' + verLines(L) + '</div>' : ''; }).join('');
}
function verBox(html, once) {
  var d = document.createElement('div'); d.id = 'upd'; if (once) d.className = 'once'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.innerHTML = '<div class="bx">' + html + '</div>';
  document.body.appendChild(d);
  // 손가락으로 확대해 둔 화면(아이패드 · 폰 PC 버전)에서도 지금 보이는 곳 한가운데에 뜨게: 보이는 영역(visualViewport)에 맞춤 (12/20 사용자 "아이패드에서는 업데이트 창도 안 뜨고")
  var vv = window.visualViewport;
  if (vv) { var fit = function () { if (vv.scale > 1.01 || vv.offsetLeft || vv.offsetTop) { d.style.inset = 'auto'; d.style.left = vv.offsetLeft + 'px'; d.style.top = vv.offsetTop + 'px'; d.style.width = vv.width + 'px'; d.style.height = vv.height + 'px'; } else { d.style.inset = ''; d.style.left = d.style.top = d.style.width = d.style.height = ''; } }; fit(); vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
  return d;
}
/* ② 앱을 열 때 바뀐 내역 한 번. 본 번호 · 본 날 = hc_seen(이 기기). 두 주소(수주 · 새 디자인)가 같이 써서 한쪽에서 봤으면 다른 쪽에서 또 안 뜸 */
function verOnce() {
  var s = lsGet('hc_seen', null), t = verDay(), has = mode && doc && doc.companies.some(function (c) { return !c.del; });
  if (!s || typeof s !== 'object') s = has ? { b: CFG.build - 1, r: RD ? CFG.rd - 1 : 0, d: '' } : { b: CFG.build, r: RD ? CFG.rd : 0, d: '' };
  if (RD && !s.r) s.r = CFG.rd - 1;
  var to = { b: Math.max(s.b || 0, CFG.build), r: RD ? Math.max(s.r || 0, CFG.rd) : s.r || 0, d: s.d || '' }, H = '';
  if (has && s.d === t) return;   // 오늘 이미 한 번 보여 줌 → 다음 날 모아서
  if (has) H = (RD ? verVs(CFG.rdNotes, s.r, CFG.rd) : '') + verVs(HC_CHANGES, s.b, CFG.build, HC_CHANGES_AT || {});
  if (H) to.d = t; lsSet('hc_seen', to); if (!H) return;
  var d = verBox('<strong>새 버전으로 바뀌었어</strong><span>바뀐 것은 한 번만 보여 줄게.' + (SJ ? ' 지난 것은 위쪽 "' + esc(tabLab('chlog')) + '" 탭에 있어.' : '') + '</span><div class="updn" aria-label="바뀐 내역">' + H + '</div><button class="btn pri" type="button">확인</button>', true);
  var app = document.getElementById('app'); if (app) app.setAttribute('inert', '');   // 떠 있는 동안 Tab 으로 뒤 칸에 못 감(검사 F301)
  var off = function () { document.removeEventListener('keydown', key, true); d.remove(); if (app) app.removeAttribute('inert'); }, key = function (e) { if (e.key === 'Escape' || (e.key === 'Enter' && !d.contains(e.target))) { e.preventDefault(); e.stopImmediatePropagation(); off(); } };
  document.addEventListener('keydown', key, true); d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('button')) off(); }); d.querySelector('button').focus();
}
/* ③ 꼭 바꿔야 할 때만: 화면을 막고 [업데이트] */
function verGate() {
  if (document.getElementById('upd') && !document.querySelector('#upd.once')) return;
  if (verDirty() && Date.now() - lastKey < 20000) { clearTimeout(verGate.t); verGate.t = setTimeout(verGate, 5000); return; }   // 글을 치는 중이면 손을 멈춘 뒤에
  fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }).then(function (v) {
    var o = document.getElementById('upd'); if (o && !o.classList.contains('once')) return; if (o) o.remove();
    var H = (RD ? verVs(v.rdNotes, CFG.rd, v.rd || 0) : '') + verVs(v.notes, CFG.build, v.build || 0, v.notesAt || {});
    try { leaveSave(); persist(); } catch (e) {}
    var d = verBox('<strong>새 버전으로 바꿔야 해</strong><span>이번에는 자료를 담는 모양이 바뀌어서, 바꿔야 이어서 쓸 수 있어. 써 둔 내용은 그대로 남아.</span>' + (H ? '<div class="updn" aria-label="바뀐 내역">' + H + '</div>' : '') + '<button class="btn pri" type="button">업데이트</button><span class="mut s14">지금 ' + CFG.build + (RD ? 'r' + CFG.rd : '') + ' → 새 ' + verTag() + '</span>'), btn = d.querySelector('button'), app = document.getElementById('app');
    if (app) { app.setAttribute('inert', ''); app.setAttribute('aria-hidden', 'true'); }
    window.__hcLocked = true;
    document.addEventListener('keydown', function (e) { if (!d.contains(e.target)) { e.preventDefault(); e.stopImmediatePropagation(); btn.focus(); } }, true);
    btn.focus(); btn.onclick = function () { btn.disabled = true; btn.textContent = '여는 중…'; if (H) lsSet('hc_seen', { b: VN.build, r: RD ? VN.rd : (lsGet('hc_seen', {}) || {}).r || 0, d: verDay() }); verGo(); };   // 내역은 여기서 봤으니 열고 나서 또 안 뜸
  });
}
/* 안 보는 사이에 저절로: 1시간 넘게 가려져 있었거나(돌아와서 아직 손대기 전 포함) 3시간 손을 안 댔을 때. 치다 만 글 · 열린 창 · 프레젠테이션이 있으면 안 함 */
function verAuto() {
  if (!verNew() || verDirty() || ui.modal || ui.pop || ui.menu || document.getElementById('upd') || (typeof presOn === 'function' && presOn())) return;
  var t = Date.now(), gone = verHid ? t - verHid : verHand ? 0 : verAway; if (gone >= VER_AWAY || t - verAct >= VER_IDLE) verGo();
}
function checkVer() {
  if (location.protocol !== 'https:' && location.hostname !== '127.0.0.1') return;
  fetch('ver.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (v) {
    if (!v || !(v.build > 0)) return; VN = v;
    if (v.need > CFG.build) verGate(); else { verMark(); verAuto(); }
  }).catch(function () {});
}
function verStart() {
  verAct = Date.now(); verHid = document.hidden ? Date.now() : 0;
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (k) { window.addEventListener(k, function () { verAct = Date.now(); verHand = 1; }, { capture: true, passive: true }); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) verHid = Date.now(); else { verAway = verHid ? Date.now() - verHid : 0; verHid = 0; verHand = 0; checkVer(); } });
  verOnce(); checkVer(); setInterval(checkVer, 2 * MIN); window.addEventListener('focus', checkVer); window.addEventListener('pageshow', checkVer);
}

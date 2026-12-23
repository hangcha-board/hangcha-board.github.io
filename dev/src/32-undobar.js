/* ───────── 작업 뒤 3초 "뒤로 · 앞으로" (사용자 12/19 "핸드폰이든 PC든 작업하고 나면 뒤로 가기 · 앞으로 버튼이 3초간 뜨게" · "되돌리기") ─────────
 * 되돌릴 수 있는 일(change)을 손으로 하면 화면 아래 가운데에 [뒤로][앞으로]가 3초 떴다 사라짐. 뒤로 = 되돌리기(Ctrl+Z), 앞으로 = 다시 하기(Ctrl+Y).
 * 누를 때마다 3초 다시 셈(연달아 여러 번). 단축키로 되돌릴 땐 새로 띄우지 않음(사용자: 단축키 땐 아무 알림 없이), 떠 있으면 단추 상태만 맞춤.
 * 판 위에 떠 있을 뿐 자리 · 크기를 밀지 않고, 단추 말고는 아래를 그대로 누를 수 있음. 쓰던 칸의 커서를 안 뺏음(data-keep).
 * 방금 손댄 곳(누른 자리 · 쓰는 칸)이 화면 맨 아래면 덮지 않게 위(머리 띠 바로 밑)에 띄움 */
var UD_MS = 3000, udMsg = '', udTimer = 0, udHandAt = 0, udHandY = -1, udUp = false;
var UD_ICO = {
  u: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 3.5 2.5 6.5l3 3M3 6.5h6.5a3.5 3.5 0 0 1 0 7H7.5"/></svg>',
  r: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 3.5l3 3-3 3M13 6.5H6.5a3.5 3.5 0 0 0 0 7h2"/></svg>'
};
if (typeof document !== 'undefined') ['pointerdown', 'keydown', 'touchstart'].forEach(function (t) { document.addEventListener(t, function (e) {
  udHandAt = Date.now(); var pt = e.touches && e.touches[0] || e;
  if (t !== 'keydown' && typeof pt.clientY === 'number' && !(e.target && e.target.closest && e.target.closest('#udbar'))) udHandY = pt.clientY;
}, true); });
function udEl() {
  var d = document.getElementById('udbar');
  if (!d) { d = document.createElement('div'); d.id = 'udbar'; d.className = 'udbar'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', '되돌리기 · 다시 하기'); document.body.appendChild(d); }
  return d;
}
function udHtml() {
  return '<button type="button" data-a="udUndo" data-keep="1" title="되돌리기 (Ctrl+Z)"' + (undoStack.length ? '' : ' disabled') + '>' + UD_ICO.u + '<span>뒤로</span></button><i aria-hidden="true"></i>' +
    '<button type="button" data-a="udRedo" data-keep="1" title="다시 하기 (Ctrl+Y)"' + (redoStack.length ? '' : ' disabled') + '><span>앞으로</span>' + UD_ICO.r + '</button>';
}
/* 드물게 꼭 알려야 하는 말(쓰던 줄이 다른 곳에서 지워짐): 같은 알약 모양으로 위쪽에 7초. memo = 옆에 "Memo 열기" */
function udSay(t, memo) {
  if (typeof document === 'undefined' || !document.body || !mode) return;
  var d = udEl(); udMsg = '<span class="udmsg" role="status">' + esc(t) + '</span>' + (memo ? '<i aria-hidden="true"></i><button type="button" data-a="udMemo">Memo 열기</button>' : '');
  d.innerHTML = udMsg; d.classList.add('on', 'say'); udUp = true; udPlace(); clearTimeout(udTimer); udTimer = setTimeout(udHide, 7000);
}
ACT.udMemo = function (el, e) { udHide(); if (typeof ACT.memoView === 'function') ACT.memoView(el, e); };
function udShow(force) {
  if (typeof document === 'undefined' || !document.body || !mode || udMsg && !force) return;
  if (!force && Date.now() - udHandAt > 4000) return;   // 손으로 한 일 뒤에만(불러오기 · 맞추기 같은 저절로 된 변경엔 안 뜸)
  var d = udEl(), on = d.classList.contains('on') && !udMsg; udMsg = ''; d.classList.remove('say'); d.innerHTML = udHtml(); d.classList.add('on');
  if (!force || !on) udUp = udBusyLow();   // 뒤로 · 앞으로를 누르는 동안엔 자리 그대로
  udPlace();
  clearTimeout(udTimer); udTimer = setTimeout(udHide, UD_MS);
}
/* 자리 · 크기 = 지금 눈에 보이는 화면(visualViewport) 아래 가운데, 늘 같은 실제 크기.
 * 폰에서 화면을 벌려 키웠거나 PC 버전으로 작게 볼 때도(고정 자리는 확대 전 화면 기준이라 화면 밖으로 나가거나 아주 작아짐) */
function udBusyLow() {
  var v = window.visualViewport, s = v && v.scale > 0 ? v.scale : 1, vb = v ? v.offsetTop + v.height : winH(), zone = 84 / s;
  var ys = [], a = document.activeElement;
  if (udHandY >= 0) ys.push(udHandY);
  if (a && a !== document.body && a.matches && a.matches('input,textarea,select,[contenteditable="true"]')) { var r = a.getBoundingClientRect(); if (r.height) ys.push(r.bottom); }
  return ys.some(function (y) { return y > vb - zone && y < vb + 4; });
}
function udPlace() {
  var d = document.getElementById('udbar'), v = window.visualViewport; if (!d || !d.classList.contains('on')) return;
  var s = v && v.scale > 0 ? v.scale : 1;
  d.style.fontSize = s !== 1 ? Math.round(1300 / s) / 100 + 'px' : '';
  d.classList.toggle('up', udUp);
  var ox = v ? v.offsetLeft : 0, oy = v ? v.offsetTop : 0, w = v ? v.width : winW(), h = v ? v.height : winH();
  var top = oy + h - 16 / s;
  if (udUp) { var hb = 0; [].forEach.call(document.querySelectorAll('.hd, .bpane>.ctabs, .ctabs'), function (h) { var r = h.getBoundingClientRect(); if (r.height && r.top < 90) hb = Math.max(hb, r.bottom); });   // 머리 띠 · 탭 줄 밑(새 디자인엔 머리 띠가 없어 탭을 덮었음, 검사 F385)
    top = Math.max(oy, hb > 0 ? hb : 0) + 8 / s; }
  d.style.left = Math.round(ox + w / 2) + 'px'; d.style.top = Math.round(top) + 'px'; d.style.bottom = 'auto';
}
if (typeof window !== 'undefined' && window.visualViewport) { window.visualViewport.addEventListener('resize', udPlace); window.visualViewport.addEventListener('scroll', udPlace); }
function udHide() { clearTimeout(udTimer); udMsg = ''; var d = document.getElementById('udbar'); if (d) d.classList.remove('on', 'say'); }
function udSync() { var d = document.getElementById('udbar'); if (d && !udMsg && d.classList.contains('on')) d.innerHTML = udHtml(); }
ACT.udUndo = function () { closeFloat(); if (undo()) render(); udShow(true); };
ACT.udRedo = function () { closeFloat(); if (redo()) render(); udShow(true); };

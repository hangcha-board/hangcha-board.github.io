/* ───────── 수주 146: 떠 있는 동그란 단추 = 업체 목록 팝업 (12/21 사용자 "저런 단추를 하나 만들어. 누르면 업체 리스트가 툭 팝업으로", "드래그하면 위치 바꿀 수 있는 거")
 * 단추는 #app 밖(body)에 한 번만 만들고 그릴 때마다 자리 · 상태만 맞춤. 짧게 누름 = 팝업 열고 닫기, 4px 넘게 끌면 = 자리 옮김(이 기기에 기억 hc_cofab = 화면 비율 x · y).
 * 처음 자리 = 가운데 P\u004f 칸 오른쪽 끝(할 일 판 바로 왼쪽), 화면 세로 가운데. 업체를 고르면 · 밖 누름 · Esc = 닫힘. 프레젠테이션 중엔 숨김 */
var COF = { open: false, drag: null, moved: 0 };
function cofabPos() {
  var p = lsGet('hc_cofab', null), W = window.innerWidth, H = window.innerHeight, z = window.ZM || 1, x, y;
  if (p && p.x != null) { x = p.x * W; y = p.y * H; }
  else {
    var t = document.querySelector('.tkp:not(.dock)'), r = t && t.getBoundingClientRect();
    x = r && r.width ? r.left - 34 * z : W - 60 * z; y = H / 2;   // 147: 잰 자리는 이미 화면 px(배율 곱하지 않음 — 110%에서 할 일 판 위에 겹쳤음)
  }
  return { x: Math.max(26, Math.min(W - 26, x)), y: Math.max(26, Math.min(H - 26, y)) };   // 단추 가운데(화면 px)
}
function cofabPlace() {
  var b = document.getElementById('cofab'); if (!b) return;
  var z = window.ZM || 1, p = cofabPos();
  b.style.left = ((p.x - 22) / z) + 'px'; b.style.top = ((p.y - 22) / z) + 'px';
  var m = document.getElementById('cofabm'); if (!m || !COF.open) return;
  var mw = m.offsetWidth * z, mh = m.offsetHeight * z, W = window.innerWidth, H = window.innerHeight;
  var x = p.x - 30 - mw >= 8 ? p.x - 30 - mw : Math.min(W - mw - 8, p.x + 30);   // 단추 왼쪽에(자리 없으면 오른쪽)
  var y = Math.max(8, Math.min(H - mh - 8, p.y - 22));
  m.style.left = (x / z) + 'px'; m.style.top = (y / z) + 'px';
}
function cofabListHtml() {
  var cos = companies(), all = !ui.co && !ui.miniView;
  return '<div class="cfh">업체 <span>' + cos.length + '곳</span></div><button type="button" class="cfi' + (all ? ' on' : '') + '" data-id=""><span class="cfn"></span><span class="cft">전체</span></button>' +
    cos.map(function (co, i) {
      var n = openTree(casesOf(co.id, false).filter(function (c) { return !inMini(c); })).all;
      return '<button type="button" class="cfi' + (ui.co === co.id && !ui.miniView ? ' on' : '') + '" data-id="' + co.id + '" title="' + esc(co.name) + '"><span class="cfn">' + (i + 1) + '.</span><span class="cft">' + esc(co.name) + '</span>' + (n ? '<span class="cfc">' + n + '</span>' : '') + '</button>';
    }).join('');
}
function cofabSync() {
  if (!SJ || TNAV) return;
  var b = document.getElementById('cofab'), on = !!mode && !document.documentElement.classList.contains('pres');
  if (!on) { if (b) b.hidden = true; cofabClose(); return; }
  if (!b) {
    b = document.createElement('button'); b.type = 'button'; b.id = 'cofab'; b.title = '업체 목록 (끌어서 자리 옮기기)'; b.setAttribute('aria-label', '업체 목록 열기');
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14"/></svg>';
    document.body.appendChild(b);
    b.addEventListener('pointerdown', cofabDown);
  }
  b.hidden = false; b.classList.toggle('on', COF.open); b.setAttribute('aria-expanded', COF.open);
  var m = document.getElementById('cofabm'); if (m && COF.open) m.innerHTML = cofabListHtml();
  cofabPlace();
}
function cofabDown(e) {
  if (e.button) return; e.preventDefault();
  var b = e.currentTarget, p = cofabPos(); COF.drag = { sx: e.clientX, sy: e.clientY, x: p.x, y: p.y, id: e.pointerId }; COF.moved = 0;
  try { b.setPointerCapture(e.pointerId); } catch (x) {}
  var mv = function (ev) {
    var d = COF.drag; if (!d) return; var dx = ev.clientX - d.sx, dy = ev.clientY - d.sy;
    if (!COF.moved && Math.abs(dx) + Math.abs(dy) < 5) return;
    COF.moved = 1; b.classList.add('drg');
    lsSet('hc_cofab', { x: (d.x + dx) / window.innerWidth, y: (d.y + dy) / window.innerHeight }); cofabPlace();
  };
  var up = function () {
    b.removeEventListener('pointermove', mv); b.removeEventListener('pointerup', up); b.removeEventListener('pointercancel', up); b.classList.remove('drg');
    var was = COF.moved; COF.drag = null;
    if (!was) { if (COF.open) cofabClose(); else cofabOpen(); }
  };
  b.addEventListener('pointermove', mv); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
}
function cofabOpen() {
  var m = document.getElementById('cofabm');
  if (!m) {
    m = document.createElement('div'); m.id = 'cofabm'; m.setAttribute('role', 'menu'); document.body.appendChild(m);
    m.addEventListener('click', function (e) {
      var it = e.target.closest('.cfi'); if (!it) return;
      var id = it.getAttribute('data-id') || ''; cofabClose();
      if ((ui.co || '') === id && !ui.miniView) return;   // 지금 업체 = 그냥 닫기(목록 접기 X)
      ACT.goCo(it);
    });
  }
  COF.open = true; m.innerHTML = cofabListHtml(); m.hidden = false; cofabSync();
}
function cofabClose() { COF.open = false; var m = document.getElementById('cofabm'); if (m) m.hidden = true; var b = document.getElementById('cofab'); if (b) { b.classList.remove('on'); b.setAttribute('aria-expanded', 'false'); } }
document.addEventListener('pointerdown', function (e) { if (COF.open && !e.target.closest('#cofabm, #cofab')) cofabClose(); }, true);
document.addEventListener('keydown', function (e) { if (COF.open && e.key === 'Escape') { e.stopPropagation(); cofabClose(); } }, true);
window.addEventListener('resize', function () { if (SJ) cofabPlace(); });
ACT.sjTheme = function (el) { lsSet('hc_sjtheme', el.getAttribute('data-v')); document.documentElement.setAttribute('data-sjt', sjTheme()); render(); };   // 수주 150: 설정 → 화면 색(30-core SJ_THEMES)

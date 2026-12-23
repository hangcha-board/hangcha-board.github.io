/* ───────── 프레젠테이션 (수주 78, 12/20 사용자) ─────────
 * "발표할 때는 딱 한눈에 컴팩트하게 · 수정 불가하게 · 딱 수정 불가입니다 다른 창입니다 느낌 나게 커버를" · "탭 제일 우측에" · "프레젠테이션이라고"
 * 탭 줄 맨 오른쪽(끌어서 옮기는 탭 아님) "프레젠테이션" → 판(Dashboard)을 화면 전체를 덮는 어두운 틀 안 흰 종이로 띄움.
 * 위 띠 = "프레젠테이션 · 읽기 전용" + 닫기(Esc). 안에서는 아무것도 못 고침: 누르기 · 쓰기 · 우클릭 · 끌기 · 붙여 넣기 막음(굴리기는 됨).
 * 적는 칸 테 · 회색 면 · 느낌표 · 고르는 칸 화살표 · "여기에 입력하세요" 줄 · + 단추 · ✕ 숨김, 빈 칸 = 흐린 "—". 자료는 그대로(화면만). */
/* 12/20 사용자 "프레젠테이션 너무 작아서 누르기 힘들어, 잘 안 보이고" · "이런 데(업체 제목 줄) 어딘가" → 탭 줄에서 빼서 Dashboard 제목 줄 맨 오른쪽 또렷한 단추(화면 바꾸기가 아니라 '하는 일'이라 탭이 아님). 전체 · 어느 업체든 같은 자리 */
function presTab() { return ''; }
/* 새 디자인 r19: 프레젠테이션도 그 폭의 Dashboard 배치라(r18) 폴드 · 세로 아이패드에서도 읽힘 → 단추를 어느 폭에서나 보임(전에는 PC 화면을 0.23배로 줄인 꼴이라 숨겼음, 검사 F083 F098).
 * 좁은 화면(1000 밑)에서는 왼쪽 목록이 접힌 채 시작하고, 펴면 종이 위에 겹쳐 뜸 */
function presNarrow() { return RD && presOn() && winW() / curZoom() < RD_RAILW; }   // 평소 화면이 목록을 띠로 접는 폭(66-tkp.js)과 같게: 전에는 1000 이라, 아이패드 가로에서 켜면 목록이 자리를 차지해 표 글씨가 평소보다 작아졌음(13 → 9px, 검사 F255)
/* 화면을 돌리거나 폭이 바뀌면 배치를 재기 전에 먼저 맞춤. 나중에(presPaint) 맞추면 목록이 없던 때의 폭으로 표를 그린 뒤 목록이 살아나 할 일이 화면 밖으로 밀렸음(검사 F261) */
function presNwSync() { if (!RD || !presOn()) return; document.documentElement.classList.toggle('presnw', presNarrow()); applyRailOff(); var b = document.querySelector('.presbar .presrl'); if (b) b.outerHTML = presRailBtn(); }
function presHeadBtn() { return SJ ? '<button type="button" class="ctpres bpres" data-a="presOn" title="발표용: 한눈에 보는 읽기 전용 화면 (Esc로 닫기)"><span class="bpresi" aria-hidden="true"></span>프레젠테이션</button>' : ''; }
function presBar() {
  return '<div class="presbar" role="banner"><span class="presttl">프레젠테이션</span><span class="presro">읽기 전용 · 고칠 수 없음</span>' +
    presRailBtn() + '<button type="button" class="presx" data-a="presOff" title="닫고 판으로 돌아가기">닫기 <kbd>Esc</kbd></button></div>' + presNoteHtml();
}
/* 틀 모양(여백 · 목록 자리)은 그리기 전에 먼저 씌움. 그린 뒤에 씌우면 옛 폭으로 잰 표가 화면보다 넓어짐(192) */
function presCls() { var on = presOn(), k = document.documentElement.classList; k.toggle('pres', on); k.toggle('presnw', presNarrow()); return on; }
ACT.presOn = function (el, e) {
  if (e) e.stopPropagation(); closeFloat(); tplLeave(); ui.pop = null; ui.menu = false; ui.editCase = ''; ui.editItem = ''; ui.add = null; ui.linkFrom = ''; ui.cur = null; ui.pres = 1; ui.presRail = false; if (ui.pj) ui.pj.q = '';   // 찾던 글이 남으면 발표 화면이 비고, 거기선 찾기 칸을 못 지움(검사 F412)
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); if (typeof remHide === 'function') remHide();
  if (typeof applyRailOff === 'function') applyRailOff();   // 좁은 창(새 디자인은 목록이 띠)에서도 프레젠테이션은 제 목록 기억대로
  if (RD) presCls();
  render(); var b = document.querySelector('.bscroll'); if (b) b.scrollTop = 0;
};
/* 왼쪽 목록 접기 · 펴기(12/20 사용자 "좌측 리스트도 프레젠테이션 화면에서 접었다 폈다 할 수 있게"): 띠 단추 · Ctrl+\\, 평소 접기와 같은 기억(hc_railoff) */
function presRailBtn() { var off = typeof railOff === 'function' && railOff(); return '<button type="button" class="presrl' + (off ? ' off' : '') + '" data-a="presRail" aria-pressed="' + off + '" title="왼쪽 목록 ' + (off ? '펼치기' : '접기') + ' (Ctrl+\\)">' + (typeof ICO_RAIL === 'string' ? ICO_RAIL : '') + '<span>' + (off ? '목록 펼치기' : '목록 접기') + '</span></button>'; }
ACT.presRail = function (el, e) { if (e) e.stopPropagation(); if (presNarrow()) { ui.presRail = !ui.presRail; applyRailOff(); } else ACT.railTog(); var b = document.querySelector('.presbar .presrl'); if (b) b.outerHTML = presRailBtn(); };
/* 좁은 화면에서 겹쳐 뜬 목록: 목록에서 하나 고르거나 목록 밖을 누르면 닫힘 */
document.addEventListener('click', function (e) {
  if (!ui.presRail || !presNarrow() || !e.target.closest || e.target.closest('.presrl')) return;
  if (e.target.closest('.rail') && !e.target.closest('.ri[data-a], .rco .ri, .rk, .rall')) return;
  setTimeout(function () { ui.presRail = false; applyRailOff(); var b = document.querySelector('.presbar .presrl'); if (b) b.outerHTML = presRailBtn(); }, 0);
}, true);
ACT.presOff = function (el, e) { if (e) e.stopPropagation(); ui.pres = 0; presZoom(1); if (typeof applyRailOff === 'function') applyRailOff(); if (RD) presCls(); render(); };
function presOn() { return !!(SJ && ui.pres && !ui.tplView && !tkpPrint); }   // 인쇄하는 동안은 꺼짐(66-tkp.js beforeprint): 종이에는 보던 업체 · P\u004f 를 평소 판 모양으로
/* 그린 뒤(30-core render): 칸 모양만 바꿈. 끄면 다음 그리기에서 원래대로 */
function presPaint(root) {
  var on = presCls(); presTouch(on);
  [].forEach.call((root || document).querySelectorAll('.bscroll input, .bscroll textarea, .bscroll select'), function (x) {
    if (on) {
      if (x.tagName === 'SELECT') { if (!x.value) { var op = x.querySelector('option[value=""]'); if (op) { if (!op.hasAttribute('data-t')) op.setAttribute('data-t', op.textContent); op.textContent = '—'; } } }
      else { if (!x.hasAttribute('data-ph0')) x.setAttribute('data-ph0', x.getAttribute('placeholder') || ''); x.setAttribute('placeholder', '—'); }
      x.setAttribute('tabindex', '-1'); x.readOnly = true;
    } else if (x.hasAttribute('data-ph0')) { x.setAttribute('placeholder', x.getAttribute('data-ph0')); x.removeAttribute('data-ph0'); x.removeAttribute('tabindex'); x.readOnly = false; }
  });
  if (on) presTrim(root || document);
  if (!on) [].forEach.call((root || document).querySelectorAll('.bscroll option[data-t]'), function (op) { if (op.textContent === '—' && !(op.parentNode.classList.contains('nb'))) op.textContent = op.getAttribute('data-t'); });
}
/* 막기: 띠(닫기) 밖은 누르기 · 쓰기 · 우클릭 · 끌기 · 붙여 넣기 모두 무시. 굴리기(휠 · 스크롤 막대 · 방향키 · PgUp/PgDn · Space)는 됨 */
/* 앱 밖 창(업데이트 창 등, #app 바깥)은 막지 않음 — 12/20 사용자 "업데이트 버튼 눌러도 안 넘어가" */
function presFree(t) { return !!(t && t.closest && (t.closest('.presbar, .presnote') || (document.getElementById('app') && !t.closest('#app')))); }
if (typeof document !== 'undefined') {
  var presBlock = function (e) {
    if (!presOn() || presFree(e.target)) return;
    if (e.type === 'click' && e.target.closest && e.target.closest('.rail') && !e.target.closest('.radd, .rcoadd, .rmini, .rfold .ud, button.pm')) return;   // 왼쪽 목록 = 고르기 · 업체 접기/펴기(▸) · 구역 접기/펴기만(사용자 "프레젠테이션 리스트는 선택 가능하게" · "접었다 폈다"). 누름(mousedown)은 막아 끌기 · 이름 고치기 · 우클릭은 안 됨
    if (e.type === 'mousedown' || e.type === 'pointerdown') { var sc = e.target && e.target.closest && e.target.closest('.bscroll'); if (sc && e.target === sc && e.offsetX > sc.clientWidth) return; }   // 스크롤 막대 잡기
    e.preventDefault(); e.stopImmediatePropagation();
  };
  ['mousedown', 'pointerdown', 'click', 'dblclick', 'contextmenu', 'dragstart', 'drop', 'paste', 'cut', 'beforeinput', 'input', 'change'].forEach(function (t) { document.addEventListener(t, presBlock, { capture: true, passive: false }); });   // touchstart는 안 막음: 아이패드 · 폰에서 두 손가락 확대 · 축소 · 밀기 되게(사용자 12/20). 손가락 누름은 click에서 막힘
  document.addEventListener('focusin', function (e) { if (presOn() && !presFree(e.target) && e.target.blur) e.target.blur(); }, true);
  window.addEventListener('keydown', function (e) {
    if (!presOn() || window.__hcLocked) return;   // 업데이트 창이 떠 있으면 그 창 규칙대로
    if (e.target && e.target.closest && e.target.closest('.presnote')) return;   // 슬라이드 노트 = 그냥 쓰기(Esc = 노트에서 나오기, 아래)
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); ACT.presOff(); return; }
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && (e.key === 'z' || e.key === 'Z' || e.code === 'KeyZ')) { e.preventDefault(); e.stopImmediatePropagation(); presNoteUndo(); return; }
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.code === 'Backslash' || e.key === '\\' || e.key === '\u20a9')) { e.preventDefault(); e.stopImmediatePropagation(); ACT.presRail(); return; }   // 목록 접기 · 펴기
    var nav = /^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End| )$/.test(e.key) && !e.ctrlKey && !e.altKey && !e.metaKey;
    if (nav) { var b = document.querySelector('.bscroll'); if (b) { e.preventDefault(); var h = b.clientHeight * .9, d = { ArrowUp: -60, ArrowDown: 60, PageUp: -h, PageDown: h, ' ': e.shiftKey ? -h : h }[e.key]; if (e.key === 'Home') b.scrollTop = 0; else if (e.key === 'End') b.scrollTop = b.scrollHeight; else b.scrollTop += d; } }
    else if ((e.ctrlKey || e.metaKey) && /^[-+=0]$/.test(e.key)) { /* 브라우저 확대 · 축소(Ctrl + / -)는 그대로 */ }
    else if (!(e.target.closest && e.target.closest('.presbar') && (e.key === 'Enter' || e.key === 'Tab'))) { e.preventDefault(); }
    e.stopImmediatePropagation();
  }, true);
}
/* 빈 칸 빼기(사용자 "정보 없는 불필요한 칸들은 다 빼고" · "컴팩트하고 불필요한 건 제외"): 값이 없는 칸은 이름표까지 통째로 숨김.
 * 선적 줄 칸은 열을 맞추려고 자리만 비움. 칸이 다 빈 묶음 · 줄 · Task 칸도 숨김 */
var PRES_RDH = { m: '[data-f="m"]', w: '[data-f="w"]', sp: '[data-f="ch"],[data-f="in"]', q: '[data-f="q"]', up: '[data-f="up"]', amt: '.posub', x: '[data-f="x"]', mt: '[data-f="mt"]', chm: '[data-f="chm"]', p: '[data-f="p"]', s: '[data-f="s"]' };   // 모델 표 머리 칸 → 그 칸의 값
var PRES_F = 'input, textarea, select', PRES_CELL = '.poc, .pomdp, .pof, .pomhl, .pomdt, .pobrr, .pomc, .pob, .apgr, .aptk';
/* 보이는 글이 있나 = innerText 와 같은 답, 더 빠르게(12/20 "1초 안으로"): innerText 는 큰 칸(선적 판 등)의 글을 다 모아 만듦 →
 * 글 조각을 차례로 보며 처음 보이는 글에서 멈춤. 입력 칸 안 글은 셈에서 뺌(innerText 처럼). checkVisibility 없는 옛 브라우저는 innerText */
var PRES_SKIP = { TEXTAREA: 1, INPUT: 1, SELECT: 1, OPTION: 1, SCRIPT: 1, STYLE: 1, TEMPLATE: 1 };
function presTxt(g) {
  if (!String(g.textContent || '').trim()) return false;
  if (!g.checkVisibility) return !!String(g.innerText || '').trim();
  var w = document.createTreeWalker(g, 5, { acceptNode: function (n) { return n.nodeType === 1 ? (PRES_SKIP[n.tagName] ? 2 : 3) : (/\S/.test(n.data) ? 1 : 3); } });   // 1 받음 · 2 아래까지 뺌 · 3 건너뜀
  for (var n = w.nextNode(); n; n = w.nextNode()) if (n.parentElement.checkVisibility({ visibilityProperty: true })) return true;
  return false;
}
function presLn(g) { return [].some.call(g.querySelectorAll('.ln[data-id]'), function (l) { return l.checkVisibility ? l.checkVisibility() && !l.querySelector('.qline') && presTxt(l) : String(l.textContent || '').trim() && l.offsetHeight > 0 && !l.querySelector('.qline') && String(l.innerText || '').trim(); }); }   // 보이는 할 일 줄이 있나
function presEmpty(x) { return x.type === 'checkbox' ? !x.checked : x.tagName === 'SELECT' ? !x.value : !String(x.value || '').trim(); }   // 안 고른 체크 칸 = 빈 칸
function presTrim(root) {
  if (root && root.cards) { var CS = root.cards; root = { querySelectorAll: function (q) { var o = []; CS.forEach(function (c) { o.push.apply(o, c.querySelectorAll(q)); }); return o; }, classList: { contains: function (k) { return k === 'apr'; } } }; }   // P\u004f 줄 여럿을 한 번에(읽기 · 숨기기 묶음이 줄 수만큼 화면을 다시 재지 않게)
  var sc = root.querySelector ? (root.querySelector('.bscroll') || root) : root; if (!sc || !sc.querySelectorAll) return;
  /* P\u004f 줄(.apr)은 그 줄 차례에 따로(52-sjap apFitCards → presTrim(줄)). 화면 전체로 부를 땐 아직 안 맞춘 줄 안은 건드리지 않음 */
  if (!(sc.classList && sc.classList.contains('apr'))) { var sc0 = sc; sc = { querySelectorAll: function (q) { return [].filter.call(sc0.querySelectorAll(q), function (e) { var a = e.closest('.aptb .apr'); return !a || a.classList.contains('apfit'); }); } }; }
  var hide = function (e) { if (e) e.classList.add('presh'); };
  if (RDM) presWait(sc, hide);
  /* Set-up 표: 줄이 다 비면 그 줄째, 일부만 비면 자리만 비움(격자 열이 안 어긋나게) */
  [].forEach.call(sc.querySelectorAll('.posu .posur[data-id]'), function (r) { var F = r.querySelectorAll(PRES_F), on = [].some.call(F, function (y) { return !presEmpty(y); });
    [].forEach.call(r.children, function (c) { if (!on) hide(c); else if (c.matches('.posuc') && !c.querySelector('.sudfixed') && ![].some.call(c.querySelectorAll(PRES_F), function (y) { return !presEmpty(y); })) c.classList.add('presv'); });
  });
  [].forEach.call(sc.querySelectorAll('.poh .poplm, .poh .poplmb'), function (r) { var F = [].slice.call(r.querySelectorAll('.poplmi, .poplms')); if (F.length && F.every(presEmpty)) hide(r); else F.forEach(function (y) { if (presEmpty(y)) hide(y.closest('.poplmu')); }); });   // PLM Code: 다 비면 줄째, 일부만 비면 그 칸만
  [].forEach.call(sc.querySelectorAll(PRES_F), function (x) {
    if (!presEmpty(x) || x.matches('.poplmi, .poplms') || x.closest('.apg') || x.closest('.posu')) return;   // Task 카드 안은 줄 단위로만(아래)
    if (x.closest('.trkc')) { var tc = x.closest('.trkc'); if (![].some.call(tc.querySelectorAll(PRES_F), function (y) { return !presEmpty(y); }) && !tc.querySelector('.trkro')) tc.classList.add('presv'); else x.classList.add('presv'); return; }   // 선적 줄 = 열 자리는 둠(같은 칸 안 빈 것 하나만이면 그것만 자리 두고 안 보임)
    var u = x; while (u.parentNode && !u.parentNode.matches(PRES_CELL + ', .pobc, .pocv, .posrow, .pohd') && u.parentNode.querySelectorAll(PRES_F).length === 1) u = u.parentNode;
    hide(u); var k = u.previousElementSibling; if (k && k.classList.contains('pok')) hide(k);
  });
  [].forEach.call(sc.querySelectorAll('.sudfix, .powb'), function (g) { var F = g.querySelectorAll(PRES_F); if (![].some.call(F, function (y) { return !presEmpty(y); })) hide(g); });   // "확정 일정 — ~ —" · 번호 없는 운송장 줄(검사 F256)
  [].forEach.call(sc.querySelectorAll('.posur .sudfix'), function (g) { var q = g.querySelector('.sudfix1'), r = g.closest('.posur'); if (q && presEmpty(q) && r.querySelector('.sudfixed')) hide(g); });   // 시작만 적은 확정 일정: 바로 옆 "✓ 확정 날짜"와 같은 날짜가 두 번 나오고 "~ —"가 남았음(수주 196, 검사 F396)
  /* 안에 칸이 있는데 보이는 값이 하나도 없는 묶음 = 통째로 */
  [].slice.call(sc.querySelectorAll(PRES_CELL + ', .posale, .posite')).reverse().forEach(function (g) {
    var F = g.querySelectorAll(PRES_F); if (!F.length || g.matches('.posuc')) return;
    if (![].some.call(F, function (y) { return !presEmpty(y); }) && !g.querySelector('.trkro, .ln, .pomno')) hide(g);
  });
  /* 모델 줄: 번호만 있고 아무것도 안 적힌 줄은 뺌(적힌 모델이 하나라도 있을 때) */
  [].forEach.call(sc.querySelectorAll('.pomods'), function (g) { var R = [].slice.call(g.querySelectorAll('.pomc')), E = R.map(function (r) { return [].every.call(r.querySelectorAll(PRES_F), presEmpty); }); if (E.indexOf(false) >= 0) R.forEach(function (r, i) { if (E[i]) hide(r); }); });
  /* 판매 구도: 고객사가 비면 구도째 뺌(GST → 빈 칸이 남지 않게). Deliver to: 숨은 칸 옆 › 뺌 */
  [].forEach.call(sc.querySelectorAll('.posale'), function (g) { var a = g.querySelector('.poagc'); if (a && a.classList.contains('presh')) hide(g); });
  [].forEach.call(sc.querySelectorAll('.posite .posep'), function (x) { var pv = false, n = x.previousElementSibling, nx = x.nextElementSibling; for (; n; n = n.previousElementSibling) if (n.classList.contains('poc') && !n.classList.contains('presh')) pv = true; if (!pv || !nx || nx.classList.contains('presh')) hide(x); });
  /* 글이 하나도 안 남은 줄 · 묶음(모델 표 아래 "+ 모델 추가" 줄 등) */
  /* 12/20 사용자 "프레젠테이션 들어가면 느려 · 특히 아이패드": 읽기(innerText · 높이)와 숨기기를 번갈아 하면 숨길 때마다 화면 전체를 다시 잼(관리표가 한 격자라 P\u004f 수만큼 곱절) → 먼저 다 읽고 나서 한꺼번에 숨김 */
  var G0 = [].filter.call(sc.querySelectorAll('.pomft, .pof, .pob'), function (g) { return !g.classList.contains('presh'); }), E0 = G0.map(function (g) { return !presTxt(g); });   // 글이 아예 없으면 innerText(화면 재기) 안 부름
  /* Task: 할 일 줄도 해결할 문제도 없는 칸은 뺌. 이 읽기들도 위 숨기기 전에 한꺼번에(서로 다른 칸이라 답이 같음 — 12/20 "1초 안으로", 숨김 목록 대조로 확인) */
  var AL = [].slice.call(sc.querySelectorAll('.aplot')), ALn = AL.map(presLn);   // 할 일 없는 항차 묶음 머리("단일 할 일" 등)
  var TK = [].slice.call(sc.querySelectorAll('.aptk')), TKn = TK.map(function (t) { return presLn(t) || [].some.call(t.querySelectorAll('textarea'), function (y) { return !presEmpty(y); }); });
  /* Main Tool 쪽이 다 비면: 그 줄 화살표 · (모든 줄이 비면) 머리 띠도 뺌 */
  var MH = [];   // 읽기 먼저 → 숨기기는 끝에 한꺼번에
  [].forEach.call(sc.querySelectorAll('.pombx'), function (bx) { var any = false; [].forEach.call(bx.querySelectorAll('.pomc'), function (r) { var t = r.querySelector(':scope > .pomt'), on = t && presTxt(t) || (t && [].some.call(t.querySelectorAll(PRES_F), function (y) { return !presEmpty(y); })); if (on) any = true; else MH.push(r.querySelector(':scope > .poar')); }); if (!any) MH.push(bx.querySelector('.pomgt.t')); });
  G0.forEach(function (g, i) { if (E0[i]) hide(g); });   // ── 여기부터 숨기기(위에서 다 읽음) ──
  AL.forEach(function (g, i) { if (!ALn[i]) hide(g); });   // 할 일 없는 항차 묶음 머리("단일 할 일" 등)
  TK.forEach(function (t, i) { if (!TKn[i]) hide(t); });
  [].forEach.call(sc.querySelectorAll('.apg textarea[data-f^="pjProb"]'), function (x) { if (presEmpty(x) && x.parentNode.querySelectorAll(PRES_F).length === 1) hide(x.parentNode); });   // 빈 해결할 문제
  MH.forEach(hide);
  [].forEach.call(sc.querySelectorAll('.apg'), function (g) { if (!g.querySelector('.aptk:not(.presh)')) hide(g); });   // Task 칸이 다 비면 Task 카드째
  /* 수주 128: 빈 칸을 뺀 자리에 남던 조각도 같이 뺌 — 채널 온도가 비면 "~ ℃"(모든 채널이 비면 머리 "온도"까지), 운송 · 인코텀즈 한쪽이 비면 사이 "·". 자리(열 폭)는 그대로 */
  [].forEach.call(sc.querySelectorAll('.pocht'), function (t) { if (![].some.call(t.querySelectorAll(PRES_F), function (y) { return !presEmpty(y); })) t.classList.add('presv'); });
  [].forEach.call(sc.querySelectorAll('.pochs'), function (g) { var T = g.querySelectorAll('.pocht'), hd = g.querySelector('.pochh'); if (T.length && hd && hd.children[2] && ![].some.call(T, function (t) { return !t.classList.contains('presv'); })) hd.children[2].classList.add('presv'); });
  /* 새 디자인의 모델 표는 칸 이름이 머리 줄(.rdmh)에 한 번만 있음 → 값이 하나도 없는 칸은 그 이름도 뺌(자리는 그대로), 합계의 "—" 도. 다 비면 ① 기본째(검사 F256, 12/20 사용자 "정보 없는 불필요한 칸들은 다 빼고") */
  if (RDM) [].forEach.call(sc.querySelectorAll('.pomods'), function (g) {
    var hd = g.querySelector('.rdmh'), sum = g.querySelector('.posum'), R = [].slice.call(g.querySelectorAll('.pomc')), any = false; if (!hd) return;
    [].forEach.call(hd.children, function (x) {
      var q = PRES_RDH[(/\bh-(\w+)/.exec(x.className) || [])[1]]; if (!q) return;
      var on = R.some(function (r) { return [].some.call(r.querySelectorAll(q), function (y) { return y.matches(PRES_F) ? !presEmpty(y) : true; }); }); if (on) any = true; else x.classList.add('presv');
    });
    if (sum) { var T = sum.querySelector('.potot'), A = sum.querySelector('.poamt'), tz = T && T.classList.contains('z'), az = A && A.classList.contains('z'); if (tz && az) hide(sum); else { if (tz) T.classList.add('presv'); if (az) A.classList.add('presv'); } }
    if (!any) hide(g.closest('.pob'));
  });
  if (RDM) presHeads(sc, hide);
  [].forEach.call(sc.querySelectorAll('.trkc.pomode'), function (m) { var sep = m.querySelector('.pomsep'); if (sep && [].some.call(m.querySelectorAll('select'), presEmpty)) sep.classList.add('presv'); });
}
/* 새 디자인: 아직 못 정한 값 자리의 안내 글("공정을 선택하세요 →" · "Process 먼저")은 발표에서 뺌. 옆에 켠 체크(세정 가스 포함)가 있으면 안내 글만, 없으면 이름표까지(192, 검사 F256) */
function presWait(sc, hide) {
  [].forEach.call(sc.querySelectorAll('.pogswait, .pogsro.z'), function (w) { var box = w.closest('.pomdp'), on = box && [].some.call(box.querySelectorAll(PRES_F), function (y) { return !presEmpty(y); }); hide(on || !box ? w : box); });
  [].forEach.call(sc.querySelectorAll('.powaitp'), function (w) { hide(w.closest('.poc') || w); });
}
/* 새 디자인: 선적 · Set-up 도 칸 이름이 머리 줄(좁은 폭은 칸 위 이름표)에 따로 있음 → 모든 항차에서 빈 칸은 머리 이름도, 한 항차에서만 빈 칸은 그 이름표만 뺌. 아무것도 안 적힌 선적은 통째로(192, 검사 F256) */
function presHeads(sc, hide) {
  var gone = function (x) { return !x || x.classList.contains('presv') || x.classList.contains('presh'); };
  [].forEach.call(sc.querySelectorAll('.pob2'), function (g) {
    var R = [].slice.call(g.querySelectorAll('.polines > .poln[data-id]')), hd = g.querySelector('.polines > .poh0'), any = false;
    R.forEach(function (r) {
      var q = r.querySelector(':scope > .pomq'), d = r.querySelector(':scope > .podest'), y = r.querySelector(':scope > .podays');
      var F = q ? [].slice.call(q.querySelectorAll(PRES_F)) : []; if (q && (F.length ? F.every(presEmpty) : !/[^\s—]/.test(q.textContent))) q.classList.add('presv');
      if (d && (d.querySelector('.poneed') || !/[^\s—]/.test(d.textContent))) d.classList.add('presv');
      if (y && gone(r.querySelector(':scope > [data-f="pjShip"]')) && gone(r.querySelector(':scope > [data-f="date"]'))) y.classList.add('presv');
    });
    if (hd) ['', '.pomq', '.pomode', '[data-f="pjShip"]', '', '[data-f="date"]', '.podest'].forEach(function (k, i) { if (!k || !hd.children[i]) return; if (R.every(function (r) { return gone(r.querySelector(':scope > ' + k)); })) hd.children[i].classList.add('presv'); else any = true; });
    if (hd && !any && R.length < 2 && !g.querySelector('.popty > .pof:not(.presh)') && !g.querySelector('.poplmro')) hide(g);
  });
  [].forEach.call(sc.querySelectorAll('.posu'), function (g) {
    var R = [].filter.call(g.querySelectorAll('.posur[data-id]'), function (r) { return !gone(r.children[0]); }), hd = g.querySelector('.posuh'); if (!hd || !R.length) return;
    for (var i = 1; i < 5; i++) if (hd.children[i] && R.every(function (r) { return gone(r.children[i]); })) hd.children[i].classList.add('presv');
  });
}
/* 슬라이드 노트(12/20 사용자 "프레젠테이션에서만 슬라이드 노트 하나 넣어 줘 · 아래에다가"): 종이 아래 칸 하나, 여기만 쓸 수 있음.
 * 슬라이드 = 지금 보는 화면(전체 / 업체 / PO)마다 따로 기억 → meta().presNote[열쇠] (새 칸, 더하기만). 쓰는 대로 저장(화면은 안 다시 그림) */
function presKey() { return ui.only ? 'po:' + ui.only : ui.co ? 'co:' + ui.co : 'all'; }
function presSlideName() { var c = ui.only && IX.cs[ui.only], co = ui.co && IX.company[ui.co]; return c ? caseTitle(c) : co ? co.name : '전체'; }
function presNoteHtml() {
  var v = presNoteGet(presKey());
  var nh = presNoteH();
  return '<div class="presnote"' + (nh ? ' style="height:' + nh + 'px"' : '') + '><div class="presng" role="separator" aria-orientation="horizontal" title="끌어서 노트 높이 바꾸기 (두 번 누르면 처음 높이)"></div><div class="presnh"><b>슬라이드 노트</b><span>' + esc(presSlideName()) + '</span><small>여기만 쓸 수 있어 · 이 화면에만 붙음</small></div>' +
    '<textarea class="presnin" data-fk="presnote-' + esc(presKey()) + '" data-k="' + esc(presKey()) + '" spellcheck="false" placeholder="발표할 때 볼 메모를 쓰세요">' + esc(v) + '</textarea></div>';
}
/* 노트 높이(12/20 사용자 "슬라이드 노트는 위아래로 크기 줄일 수 있어야지"): 노트 맨 위 손잡이를 위아래로 끌기(마우스 · 손가락), 두 번 누르면 처음 높이. 이 기기에 기억(hc_presnh) */
var PRES_NH0 = 128;
function presNoteMax() { return Math.max(80, Math.round((winH() || 800) * .7)); }
function presNoteH() { var v = +lsGet('hc_presnh', 0) || 0; return v ? Math.min(Math.max(v, 56), presNoteMax()) : 0; }
var presDrag = null;
function presDragMove(e) { if (!presDrag) return; e.preventDefault(); var h = Math.min(Math.max(presDrag.h0 + (presDrag.y0 - e.clientY), 56), presNoteMax()); presDrag.el.style.height = h + 'px'; presDrag.h = h; }
function presDragEnd() { if (!presDrag) return; var d = presDrag; presDrag = null; document.documentElement.classList.remove('presdrag'); if (d.h != null) lsSet('hc_presnh', Math.round(d.h)); window.removeEventListener('pointermove', presDragMove, true); window.removeEventListener('pointerup', presDragEnd, true); window.removeEventListener('pointercancel', presDragEnd, true); }
var presNoteT = 0, presNoteTop = null;
function presNoteUndo() {   // 노트에서 나온 뒤 발표 화면의 Ctrl+Z = 마지막으로 고친 노트만 되돌림. 다른 값은 발표 중에 안 바뀜(검사 F410)
  if (!presNoteTop || undoStack[undoStack.length - 1] !== presNoteTop) return; presNoteTop = null; undo(true); var q = document.querySelector('.presnin'); if (q) q.value = presNoteGet(q.getAttribute('data-k'));
}
/* 노트는 화면마다 따로 된 기록(doc.meta 안 id 'pn:<열쇠>')에 둠. 여러 기기 동기화는 기록 하나씩 '나중에 고친 쪽'이 이겨서,
 * 공용 meta 기록에 두면 다른 기기(옛 화면)에서 노트를 쓰는 순간 제품 스펙 · 업무 분장 · 탭 순서까지 그 기기 값으로 되돌아감 → 떼어 냄(12/20). 옛 meta().presNote는 읽기만 */
function presNoteRec(k) { for (var i = 0; i < doc.meta.length; i++) if (doc.meta[i].id === 'pn:' + k) return doc.meta[i]; return null; }
function presNoteGet(k) { var r = presNoteRec(k); return r ? (r.del ? '' : r.t || '') : ((meta().presNote || {})[k] || ''); }
function presNoteSave(el) {
  var k = el.getAttribute('data-k'); if (presNoteGet(k) === el.value) return;
  liveSnap('pn-' + k);
  var r = presNoteRec(k) || { id: 'pn:' + k }; r = Object.assign({}, r, { t: el.value }); if (el.value) delete r.del; else r.del = 1;
  touch('meta', r); persist();   // 저장만(화면은 다시 안 그림). 공용 meta 기록은 안 건드림
  presNoteTop = undoStack[undoStack.length - 1];
}
if (typeof document !== 'undefined') {
  ['input', 'change', 'keydown', 'paste', 'cut', 'beforeinput', 'mousedown', 'pointerdown', 'click', 'dblclick', 'contextmenu', 'drop'].forEach(function (t) {
    document.addEventListener(t, function (e) {
      var n = e.target && e.target.closest && e.target.closest('.presnote'); if (!n || !presOn()) return;
      e.stopImmediatePropagation();   // 앱의 다른 단축키 · 칸 규칙은 안 탐(브라우저 기본 쓰기는 그대로)
      if (t === 'keydown' && e.key === 'Escape') { e.preventDefault(); e.target.blur(); }
      if (t === 'pointerdown' && e.target.classList.contains('presng') && (e.button === 0 || e.pointerType !== 'mouse')) {
        e.preventDefault(); presDrag = { el: n, y0: e.clientY, h0: n.getBoundingClientRect().height, h: null }; document.documentElement.classList.add('presdrag');
        window.addEventListener('pointermove', presDragMove, true); window.addEventListener('pointerup', presDragEnd, true); window.addEventListener('pointercancel', presDragEnd, true);
      }
      if (t === 'mousedown' && e.target.classList.contains('presng')) e.preventDefault();   // 끄는 동안 글 고르기 안 됨
      if (t === 'dblclick' && e.target.classList.contains('presng')) { lsDel('hc_presnh'); n.style.height = ''; }
      if (t === 'input' && e.target.classList.contains('presnin')) { clearTimeout(presNoteT); var el = e.target; presNoteT = setTimeout(function () { presNoteSave(el); }, 400); }
      if (t === 'change' && e.target.classList.contains('presnin')) presNoteSave(e.target);
    }, true);
  });
  document.addEventListener('focusout', function (e) { if (e.target && e.target.classList && e.target.classList.contains('presnin')) { clearTimeout(presNoteT); presNoteSave(e.target); liveEnd('pn-' + e.target.getAttribute('data-k')); } }, true);
}

/* 두 손가락 확대 · 축소 = 종이 안만(12/20 사용자 "아이패드 줌인하면 슬라이드 노트가 아예 사라져"). 화면 전체 확대는 막고(touch-action · iOS gesture),
 * 종이 내용만 1~4배로 키움, 두 손가락 가운데가 그 자리에 머물게. 밀기는 종이 안 굴리기. 위 띠 · 노트 · 목록은 늘 그대로 보임. 닫으면 1배 */
function presZoom(z) {
  var de = document.documentElement;
  if (z > 1 && !de.classList.contains('preszm')) { var c = document.querySelector('.bscroll > *'); if (c) de.style.setProperty('--presw', c.getBoundingClientRect().width + 'px'); de.classList.add('preszm'); }   // 1배 때 폭을 재 둠
  if (z === 1) { de.style.removeProperty('--presz'); de.style.removeProperty('--presw'); de.classList.remove('preszm'); } else de.style.setProperty('--presz', String(z));
  presZoom.z = z;
}
presZoom.z = 1;
if (typeof document !== 'undefined') {
  var presPinch = null;
  var pDist = function (t) { return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY) || 1; };
  var pStart = function (e) {
    if (!presOn() || !e.touches || e.touches.length !== 2 || (e.target.closest && e.target.closest('.presnote, .presbar')) || !(e.target.closest && e.target.closest('.main'))) return;
    var b = document.querySelector('.bscroll'); if (!b) return; var r = b.getBoundingClientRect(), z = presZoom.z || 1;
    var mx = (e.touches[0].clientX + e.touches[1].clientX) / 2 - r.left, my = (e.touches[0].clientY + e.touches[1].clientY) / 2 - r.top;
    presPinch = { b: b, d0: pDist(e.touches), z0: z, z: z, cx: (b.scrollLeft + mx) / z, cy: (b.scrollTop + my) / z, r: r, mx0: mx, my0: my, mx: mx, my: my,
      els: [].filter.call(b.children, function (c) { return c.offsetWidth; }).map(function (c) { var q = c.getBoundingClientRect(); return { el: c, ox: (r.left + mx - q.left) / z, oy: (r.top + my - q.top) / z }; }) };
    presPinch.els.forEach(function (o) { o.el.style.transformOrigin = o.ox + 'px ' + o.oy + 'px'; o.el.style.willChange = 'transform'; });
    e.preventDefault();
  };
  var pMove = function (e) {
    if (!presPinch || !e.touches || e.touches.length !== 2) return; e.preventDefault();
    /* 12/20 사용자 "프레젠테이션 느려 · 특히 아이패드": 움직일 때마다 zoom을 바꾸면 종이 전체를 다시 배치(32 PO에서 한 번에 수 초) →
     * 손가락이 움직이는 동안은 그림만 키우고(transform, 다시 배치 X), 손을 뗄 때 한 번만 진짜 확대 */
    var P = presPinch, z = Math.min(4, Math.max(1, P.z0 * pDist(e.touches) / P.d0)); z = Math.round(z * 100) / 100; if (z < 1.03) z = 1;
    var mx = (e.touches[0].clientX + e.touches[1].clientX) / 2 - P.r.left, my = (e.touches[0].clientY + e.touches[1].clientY) / 2 - P.r.top;
    P.z = z; P.mx = mx; P.my = my;
    var tf = 'translate(' + (mx - P.mx0) / P.z0 + 'px,' + (my - P.my0) / P.z0 + 'px) scale(' + z / P.z0 + ')';
    P.els.forEach(function (o) { o.el.style.transform = tf; });
  };
  var pEnd = function (e) {
    if (!presPinch || (e.touches && e.touches.length >= 2)) return;
    var P = presPinch; presPinch = null;
    P.els.forEach(function (o) { o.el.style.transform = o.el.style.transformOrigin = o.el.style.willChange = ''; });
    if (P.z !== presZoom.z) presZoom(P.z);
    P.b.scrollLeft = P.cx * P.z - P.mx; P.b.scrollTop = P.cy * P.z - P.my;   // 두 손가락 가운데가 그 자리에 머물게
  };
  var pGest = function (e) { if (presOn()) e.preventDefault(); };   // 아이패드 사파리: 화면 전체 확대 막기
  /* 수주 161: 프레젠테이션이 켜진 동안에만 담. 늘 달아 두면 평소 화면에서도 두 손가락 확대가 앱 답을 기다림 */
  var presTchOn = false;
  var presTouch = function (on) {
    if (on === presTchOn) return; presTchOn = on; if (!on) presPinch = null;
    var f = on ? 'addEventListener' : 'removeEventListener', o = { capture: true, passive: false };
    document[f]('touchstart', pStart, o); document[f]('touchmove', pMove, o); document[f]('touchend', pEnd, true); document[f]('touchcancel', pEnd, true);
    document[f]('gesturestart', pGest, o); document[f]('gesturechange', pGest, o);
  };
}

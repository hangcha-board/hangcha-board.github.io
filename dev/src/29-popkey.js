/* 뜬 메뉴(우클릭 메뉴 · 톱니 메뉴) 공통: 키보드로 고르기 · 굴리면 닫기 (수주 177, 검사 F024 · F025)
 * ↑ ↓ Home End Tab = 항목 옮기기, Enter = 누름, Esc = 닫기(30-core). 전에는 ↓ 가 메뉴 뒤의 왼쪽 목록을 움직였고, 판을 굴리면 메뉴만 제자리에 남아 어느 줄 것인지 알 수 없었음.
 * 글 칸이 든 창(이름 · 날짜 · 담당자 고르기)은 건드리지 않음 */
function popMenuEl() {
  if (!SJ || ui.modal || !(ui.menu || ui.pop)) return null;
  var L = document.querySelectorAll('.pop,.menu'), b = L[L.length - 1];
  return b && !b.querySelector('input:not([type="checkbox"]),textarea,select') && b.querySelector('button') ? b : null;
}
if (typeof window !== 'undefined') {
  window.addEventListener('keydown', function (e) {
    if (!/^(ArrowUp|ArrowDown|Home|End|Tab|Enter)$/.test(e.key) || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    var b = popMenuEl(); if (!b) return;
    var A = [].filter.call(b.querySelectorAll('button:not([disabled]),a[href]'), function (x) { return x.offsetParent !== null; }), i = A.indexOf(document.activeElement);
    if (e.key === 'Enter') { e.stopImmediatePropagation(); if (i < 0) e.preventDefault(); return; }   // 고른 항목이면 브라우저가 누름, 아니면 뒤에 있는 단추가 안 눌리게
    e.preventDefault(); e.stopImmediatePropagation(); if (!A.length) return;
    var up = e.key === 'ArrowUp' || e.key === 'Tab' && e.shiftKey;
    A[e.key === 'Home' ? 0 : e.key === 'End' ? A.length - 1 : i < 0 ? (up ? A.length - 1 : 0) : (i + (up ? -1 : 1) + A.length) % A.length].focus();
  }, true);
  /* 메뉴가 떠 있는데 글 칸에 치기 시작함 = 메뉴는 볼일이 없음 → 닫음(r19, 검사 F242: 손가락 화면에서 Ctrl+A 로 고르면 뜬 메뉴가 Enter 를 가져가 날짜가 저장이 안 됐음). 다시 그리지 않고 메뉴만 뗌(치던 글 · 한글 조합 그대로) */
  document.addEventListener('input', function (e) {
    var b = ui.pop && !ui.menu ? popMenuEl() : null, t = e.target; if (!b || !t || !/^(INPUT|TEXTAREA)$/.test(t.tagName) || t.type === 'checkbox' || b.contains(t)) return;
    ui.pop = null; b.remove(); if (typeof delMarkClear === 'function') delMarkClear(); [].forEach.call(document.querySelectorAll('.ctxmark'), function (x) { x.classList.remove('ctxmark'); });
  }, true);
  var popTy = null;
  var popScroll = function (t) { var b = popMenuEl(); if (!b || ui.menu || t && t.closest && t.closest('.pop')) return; closeFloat(); render(); };
  document.addEventListener('wheel', function (e) { if (!e.ctrlKey) popScroll(e.target); }, { passive: true });
  document.addEventListener('touchstart', function (e) { popTy = e.touches && e.touches.length === 1 && popMenuEl() ? e.touches[0].clientY : null; }, { passive: true });
  document.addEventListener('touchmove', function (e) { if (popTy === null || !e.touches[0] || Math.abs(e.touches[0].clientY - popTy) < 12) return; popTy = null; popScroll(e.target); }, { passive: true });
}

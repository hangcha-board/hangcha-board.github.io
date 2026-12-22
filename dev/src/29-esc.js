/* ───────── Esc = 쓰던 것 버리고 고치기 전 글로 (수주 165, 12/22 사용자 "내용 입력하다가 막 DELETE 했는데 엔터 안 치고 ESC 누르면 다시 원상복구 하게 해") ─────────
 * 앱의 모든 글 칸 공통. 칸마다 따로 만들지 말 것 — 이 파일이 다른 키 처리보다 먼저 돎(window 잡기 단계, 파일 번호 29).
 * ① 글이 바뀐 칸에서 Esc 한 번 = 고치기 전 글(그린 때 값 defaultValue). 원래 Esc 처리가 있는 칸(줄 고치기 · PO 칸 · Major PJT …)은 그쪽이 하고, 없는 칸은 여기서 되돌리고 커서는 그 칸에 남김
 * ② 안 되돌리는 칸 = 치는 대로 저장되는 긴 메모(원래 앱 업체 메모 · 진행 메모 · 프레젠테이션 노트): Esc = 닫기 · 나가기 그대로(쓴 글이 한 번에 사라지지 않게)
 * ③ 한글 조합 중 Esc = 브라우저가 조합 끝내기로만 써서 두 번 눌러야 했음 → 조합이 끝나면 Esc를 한 번 대신 보냄
 * ④ 고른 칸 · 줄에서 Delete로 바로 지운 직후의 Esc = 되돌리기(이어서 여러 번 지웠으면 다 같이). 다른 키 · 누름이 끼면 확정 = Ctrl+Z 몫 */
function escText(el) { return !!el && (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT' && /^(text|search|number|tel|datetime-local|date)$/.test(el.type)) && !el.readOnly && !el.disabled && !el.matches('[data-i="coMemoIn"], [data-i="noteIn"], .presnin'); }
var escIme = null, escSwal = 0, escDel = null;
/* 원래 Esc 처리가 있는 칸: 글을 버리고 닫거나 고른 상태로 감 */
function escOwn(el) { return el.matches('.tedit, .rin, .cedit, .pjre, .lndin, .ctabin, .bin, .fin, .fx, .apf, .pgi, .trkin, .mpjin') || !!el.closest('.add, .dlg, .pbox, .mbox, .modal, .pop, .factin'); }
function escRevert(el) {
  var v = el.defaultValue; if (el.value === v) return false;
  el.value = v; el.classList.remove('bad');
  el.dispatchEvent(new Event('input', { bubbles: true }));   // 칸 높이 · 맞춤법 표시도 같이
  if (typeof remHide === 'function') remHide();
  try { el.setSelectionRange(v.length, v.length); } catch (x) {}
  return true;
}
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  window.addEventListener('mousedown', function () { escDel = null; }, true);
  window.addEventListener('keydown', function (e) {
    var el = e.target, k = e.key, esc = k === 'Escape' || e.code === 'Escape';
    if (!esc) {
      if ((k === 'Delete' || k === 'Backspace') && !e.ctrlKey && !e.metaKey && !e.altKey) escDelWatch(el); else if (!/^(Shift|Control|Alt|Meta)$/.test(k)) escDel = null;
      return;
    }
    if (e.isComposing || e.keyCode === 229) {   // ③
      e.stopImmediatePropagation();
      if (escText(el) && !escIme) { escIme = el; setTimeout(function () { escImeGo(el); }, 180); }   // 조합 끝 신호가 안 오는 브라우저
      return;
    }
    if (escIme) { clearTimeout(escImeT); escIme = null; } else if (Date.now() - escSwal < 80) { e.preventDefault(); e.stopImmediatePropagation(); return; }   // 대신 보낸 뒤 같은 누름이 한 번 더 온 것
    if (escDel && escDel.n && undoStack.length && !(escText(el) && el.value !== el.defaultValue)) {   // ④
      var d = escDel; escDel = null; e.preventDefault(); e.stopImmediatePropagation(); escAt = Date.now();
      for (var i = 0; i < d.n; i++) undo();
      ui.cur = d.cur; if (d.fk) ui.focus = d.fk; render(); if (d.cur && typeof sjMarkCur === 'function') sjMarkCur();
      if (typeof udSync === 'function') udSync(); return;
    }
    escDel = null;
    if (!escText(el) || el.value === el.defaultValue) return;
    if (escOwn(el)) { if (typeof remHide === 'function') remHide(); return; }   // 예전에 적은 값 목록이 떠 있어도 Esc 한 번에
    if (escRevert(el)) { escAt = Date.now(); pendingCommit = null; e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  var escImeT = 0;
  window.addEventListener('compositionend', function (e) { var el = escIme; if (el && el === e.target) { clearTimeout(escImeT); escImeT = setTimeout(function () { escImeGo(el); }, 0); } }, true);
}
function escImeGo(el) {
  if (escIme !== el) return; escIme = null; if (document.activeElement !== el) return;
  el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true, cancelable: true })); escSwal = Date.now();
}
/* Delete가 자료를 바로 바꿨는지: 처리가 끝난 뒤 되돌리기 기록이 늘었나 봄 */
function escDelWatch(el) {
  var top = undoStack[undoStack.length - 1], len = undoStack.length, fk = el && el.getAttribute && el.getAttribute('data-fk') || '', cur = ui.cur ? Object.assign({}, ui.cur) : null, d = escDel || { n: 0, cur: cur, fk: fk };
  escDel = d;
  setTimeout(function () { if (escDel === d && (undoStack.length !== len || undoStack[undoStack.length - 1] !== top)) d.n++; }, 0);
}

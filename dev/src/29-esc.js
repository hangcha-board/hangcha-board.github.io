/* ───────── Esc = 쓰던 것 버리고 고치기 전 글로 (수주 165, 12/22 사용자 "내용 입력하다가 막 DELETE 했는데 엔터 안 치고 ESC 누르면 다시 원상복구 하게 해") ─────────
 * 앱의 모든 글 칸 공통. 칸마다 따로 만들지 말 것 — 이 파일이 다른 키 처리보다 먼저 돎(window 잡기 단계, 파일 번호 29).
 * ① 글이 바뀐 칸에서 Esc 한 번 = 고치기 전 글(그린 때 값 defaultValue). 원래 Esc 처리가 있는 칸(줄 고치기 · PO 칸 · Major PJT …)은 그쪽이 하고, 없는 칸은 여기서 되돌리고 커서는 그 칸에 남김
 * ② 안 되돌리는 칸 = 치는 대로 저장되는 긴 메모(원래 앱 업체 메모 · 진행 메모 · 프레젠테이션 노트): Esc = 닫기 · 나가기 그대로(쓴 글이 한 번에 사라지지 않게)
 * ③ 한글 조합 중 Esc = 브라우저가 조합 끝내기로만 써서 두 번 눌러야 했음 → 조합이 끝나면 Esc를 한 번 대신 보냄
 * ⑤ 되돌린 뒤 여러 줄 칸은 높이도 그 글에 맞춤(검사 F181: 값은 돌아왔는데 칸이 한 줄로 남아 긴 이름이 첫 줄만 보였음)
 * ⑥ 고르는 칸(▾)을 열어 ↓ ↑ 로 옮겨 보다 Esc = 열기 전 값(검사 F195: 크롬은 옮겨 간 값을 그대로 저장함)
 * ④ 고른 칸 · 줄에서 Delete로 바로 지운 직후의 Esc = 되돌리기(이어서 여러 번 지웠으면 다 같이). 다른 키 · 누름이 끼면 확정 = Ctrl+Z 몫 */
function escText(el) { return !!el && (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT' && /^(text|search|number|tel|datetime-local|date)$/.test(el.type)) && !el.readOnly && !el.disabled && !el.matches('[data-i="coMemoIn"], [data-i="noteIn"], .presnin'); }
var escIme = null, escSwal = 0, escDel = null;
/* 원래 Esc 처리가 있는 칸: 글을 버리고 닫거나 고른 상태로 감 */
function escOwn(el) { return el.matches('.tedit, .rin, .cedit, .pjre, .lndin, .ctabin, .bin, .fin, .fx, .apf, .pgi, .trkin, .mpjin') || !!el.closest('.add, .dlg, .pbox, .mbox, .modal, .pop, .factin'); }
function escRevert(el) {
  var v = el.defaultValue; if (typeof stEscDue === 'function' && stEscDue(el)) return true; if (el.value === v) return false;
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
    if (SJ && (ui.menu || ui.pop) && el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) && !el.closest('.pop, .menu, .factin, .comemoin')) {   // ⑦ 칸에서 우클릭해 뜬 메뉴 · 창(느낌표 · 날짜 · 고객사 관리): 초점이 그 칸에 남아 첫 Esc 를 칸이 먹었음 → 같은 Esc 로 메뉴도 닫음(검사 F009 F045 F046)
      closeFloat(); setTimeout(keepRender, 0);
    }
    if (!escText(el) || el.value === el.defaultValue && !(typeof stOrg !== 'undefined' && stOrg)) return;
    if (escOwn(el)) { if (typeof remHide === 'function') remHide(); return; }   // 예전에 적은 값 목록이 떠 있어도 Esc 한 번에
    if (escRevert(el)) { escAt = Date.now(); pendingCommit = null; e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  var escImeT = 0;
  window.addEventListener('compositionend', function (e) { var el = escIme; if (el && el === e.target) { clearTimeout(escImeT); escImeT = setTimeout(function () { escImeGo(el); }, 0); } }, true);
}
/* ⑤ */
if (typeof window !== 'undefined') window.addEventListener('keydown', function (e) {
  var el = e.target; if (e.key === 'Escape' && el && el.tagName === 'TEXTAREA' && el.classList.contains('autoh')) setTimeout(function () { if (document.contains(el)) autoH(el); }, 0);
}, true);
/* 닫힌 고르는 칸에서 방향키를 눌러도 값이 몰래 바뀌어 저장되지 않게(검사 F002 · F228, 수주). P\u004f 칸(.pgi) · 제품 스펙(.specin)은 제 처리(옆 칸으로)가 있고, 나머지(모듈 틀 순서 번호 …)는 값만 지킴. 고르려면 눌러서 열거나 Space · Alt+↓ */
if (typeof document !== 'undefined') document.addEventListener('keydown', function (e) {
  var el = e.target; if (!SJ || !el || el.tagName !== 'SELECT' || !/^Arrow/.test(e.key) || e.altKey || e.defaultPrevented || !el.hasAttribute('data-c') || el.matches('.pgi, .specin, [data-c="dsel"]') || el.closest('.dlg')) return;
  e.preventDefault();
});
/* 닫힌 고르는 칸에서 글자 · 숫자를 눌러도 값이 안 바뀜(검사 F272: "s" 한 번에 SC-20 → 다른 모델로 바로 저장됐음). 대신 목록을 열어 줌 = 이어서 고르면 됨. "직접 입력"이 있는 칸은 글 칸이 열리므로(55-pohead) 여기 안 옴. 목록이 열려 있을 땐 키가 앱에 안 와서 이어 치는 글자로 찾아가는 것은 그대로 */
if (typeof document !== 'undefined') document.addEventListener('keydown', function (e) {
  var el = e.target; if (!SJ || !el || el.tagName !== 'SELECT' || !e.key || e.key.length !== 1 || e.key === ' ' || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented || el.disabled || !(el.hasAttribute('data-c') || el.matches('.pgi, .specin')) || el.closest('.dlg')) return;
  e.preventDefault(); try { el.showPicker(); } catch (x) {}
});
/* ⑥ 목록이 열려 있는 동안 키는 브라우저 것이라 앱엔 안 옴: Esc 로 닫히면 'change'(옮겨 간 값) 다음에 keyup Escape 만 옴 → 누른 적(keydown) 없는 keyup Escape 바로 앞에 바뀐 것이면 그 한 번을 되돌림.
 * 값을 고른 것(누름 · Enter)은 그 뒤에 누름 · 키가 와서 여기 안 걸림 */
var escSel = null, escKd = 0;
function escSelBack() {
  var s = escSel; escSel = null; if (!s || Date.now() - s.t > 3000) return;
  escAt = Date.now(); var top = undoStack[undoStack.length - 1];
  if (top !== s.top && undo(true)) redoStack.pop();
  else if (ui.pop && ui.pop.type === 'agmgr') ui.pop = null;   // "⚙ 고객사 관리"까지 내려갔다 Esc = 창 안 뜸(r19, 검사 F231)
  else if (ui.pohOwn && ui.pohOwn === s.fk) ui.pohOwn = '';   // "직접 입력"까지 내려갔다 Esc = 글 칸 안 열림
  else { var el = s.fk ? document.querySelector('select[data-fk="' + s.fk + '"]') : s.el; if (el && document.contains(el) && el.value !== s.v) { el.value = s.v; el.dispatchEvent(new Event('change', { bubbles: true })); escSel = null; } return; }
  if (s.fk) ui.focus = s.fk; render(); var tt = document.getElementById('toast'); if (tt) tt.innerHTML = ''; if (typeof udHide === 'function') udHide();
}
if (typeof window !== 'undefined') {
  var escSel0 = null;
  window.addEventListener('pointerdown', function (e) { escSel = null; var t = e.target && e.target.closest && e.target.closest('select'); escSel0 = t ? { el: t, v: t.value } : null; }, true);
  window.addEventListener('click', function () { escSel = null; }, true);
  window.addEventListener('keydown', function (e) { escSel = null; if (e.key === 'Escape') escKd = Date.now(); if (e.target && e.target.tagName === 'SELECT') escSel0 = { el: e.target, v: e.target.value }; }, true);
  window.addEventListener('change', function (e) {
    var el = e.target; if (!e.isTrusted || !el || el.tagName !== 'SELECT' || !escSel0 || escSel0.el !== el) return;
    escSel = { el: el, fk: el.getAttribute('data-fk') || '', v: escSel0.v, t: Date.now(), top: undoStack[undoStack.length - 1] }; escSel0 = null;
  }, true);
  window.addEventListener('keyup', function (e) { if (e.key !== 'Escape') return; var kd = escKd; escKd = 0; if (escSel && kd < escSel.t) escSelBack(); }, true);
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

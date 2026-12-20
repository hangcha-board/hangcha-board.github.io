/* ───────── Major PJT 탭 (수주 12/20 사용자: "탭 하나 만들어서 Major PJT … 그냥 엑셀처럼 만들어놔. 그 탭은") ─────────
 * 위쪽 크롬 탭 (ui.tplView 4). 엑셀 한 장: 맨 위 머리 줄(열 이름도 고쳐 씀) + 왼쪽 줄 번호 + 칸.
 * 자료 = doc.meta 안 따로 된 기록 { id: 'pjt', cols: [열 이름], rows: [[칸 글]], w: [열 폭 px] }.
 *   따로 둔 까닭: 가져오기 파일로 이 표만 합칠 때 다른 설정(meta) 기록과 부딪히지 않게(같은 id면 나중 것 하나만 남음).
 *   기본 내용 없음(공개 저장소라 실제 내용은 사용자 자료 · 가져오기 파일로만). 처음 고칠 때 기록이 생김.
 * 칸 = 엑셀 셀: 누르면 고른 상태(테만, pnav) → 글자를 치면 새로 씀 · F2 · 두 번 누르기 = 글 이어 고치기.
 *   고른 상태: 방향키 · Tab · Enter = 옮기기, Delete · Backspace = 칸 비우기, Ctrl+C · X · V(엑셀에서 여러 칸 붙여 넣기 됨), Ctrl+Z = 되돌리기
 *   쓰는 중: Enter = 저장 + 아래 칸, Tab = 저장 + 오른쪽, Shift+Enter · Alt+Enter = 칸 안 줄바꿈, Esc = 취소, 맨 윗줄 ↑ · 맨 아랫줄 ↓ = 저장 + 옮기기
 *   Ctrl+Enter · Ctrl+Shift+Enter = 아래 · 위 행 추가. 우클릭: 칸 · 줄 번호 = 행 추가 · 삭제하기, 머리 = 열 추가 · 삭제하기(지울 범위 빨간 테 미리 보기)
 *   맨 아래 빈 줄("여기에 입력하세요")에 쓰면 새 줄. 머리 오른쪽 끝을 끌면 열 폭, 두 번 누르면 글에 맞춤. 머리 줄 · 줄 번호 · 첫 열은 굴려도 그 자리 */
var PJT_W0 = 120, PJT_WMIN = 36, PJT_WMAX = 900, PJT_NC0 = 8;
function pjtRec() { for (var i = 0; i < doc.meta.length; i++) if (doc.meta[i].id === 'pjt' && !doc.meta[i].del) return doc.meta[i]; return null; }
function pjtData() {
  var r = pjtRec(), cols = r && Array.isArray(r.cols) && r.cols.length ? r.cols.map(function (x) { return String(x == null ? '' : x); }) : Array.apply(null, Array(PJT_NC0)).map(function () { return ''; });
  var n = cols.length, rows = (r && Array.isArray(r.rows) ? r.rows : []).map(function (R) { R = Array.isArray(R) ? R : []; var o = []; for (var c = 0; c < n; c++) o.push(String(R[c] == null ? '' : R[c])); return o; });
  var w = cols.map(function (x, c) { var v = r && Array.isArray(r.w) ? +r.w[c] : 0; return v >= PJT_WMIN ? Math.min(PJT_WMAX, v) : PJT_W0; });
  return { cols: cols, rows: rows, w: w };
}
function pjtPut(D) {   // 통째로 저장(change 안에서)
  var r = pjtRec() || { id: 'pjt', u: 0 };
  r.cols = D.cols.slice(); r.rows = D.rows.map(function (R) { return R.slice(); }); r.w = D.w.slice();
  touch('meta', r);
}
function pjtLetter(c) { var s = ''; c++; while (c > 0) { var m = (c - 1) % 26; s = String.fromCharCode(65 + m) + s; c = Math.floor((c - 1) / 26); } return s; }
function pjtTab() { return '<button type="button" role="tab" class="ctab mpjtab" data-a="pjView" data-tab="pjt" aria-selected="' + (ui.tplView === 4) + '" title="엑셀처럼 쓰는 표">Major PJT</button>'; }
function pjtCell(r, c, v, D) {
  var fk = 'pjt-' + r + '-' + c, ed = ui.pjtEd === fk, head = r < 0, nw = r >= D.rows.length;
  var lab = head ? pjtLetter(c) + '열 이름' : nw ? '새 줄 ' + (D.cols[c] || pjtLetter(c)) : (r + 1) + '행 ' + (D.cols[c] || pjtLetter(c));
  return '<textarea class="mpjin autoh' + (ed ? '' : ' pnav') + '" rows="1" data-fk="' + fk + '" data-pr="' + r + '" data-pc="' + c + '" data-c="pjtSet" spellcheck="false" autocomplete="off"' +
    (head && !v ? ' placeholder="' + pjtLetter(c) + '"' : nw && c === 0 ? ' placeholder="여기에 입력하세요"' : '') + ' aria-label="' + esc(lab) + '">' + esc(v) + '</textarea>';
}
function pjtSheetHtml() {
  var D = pjtData(), n = D.rows.length, W = 44 + D.w.reduce(function (a, b) { return a + b; }, 0);
  var cg = '<colgroup><col class="pjtcn" style="width:44px">' + D.w.map(function (w, c) { return '<col data-pc="' + c + '" style="width:' + w + 'px">'; }).join('') + '</colgroup>';
  var hr = '<tr class="mpjh">' + '<th class="mpjn mpjcorner" scope="col"></th>' + D.cols.map(function (v, c) { return '<th class="mpjc' + (c === 0 ? ' f1' : '') + '" scope="col" data-pc="' + c + '">' + pjtCell(-1, c, v, D) + '<span class="mpjrz" data-pc="' + c + '" title="끌면 열 폭 · 두 번 누르면 글에 맞춤" aria-hidden="true"></span></th>'; }).join('') + '</tr>';
  var row = function (R, r) {
    var inner = '<td class="mpjn" data-pr="' + r + '">' + (r < n ? r + 1 : '') + '</td>' + R.map(function (v, c) { return '<td class="mpjc' + (c === 0 ? ' f1' : '') + '" data-pc="' + c + '">' + pjtCell(r, c, v, D) + '</td>'; }).join('');
    return '<tr class="mpjr' + (r >= n ? ' mpjnew' : '') + '" data-pr="' + r + '" data-hh="' + strHash(inner + (ui.pjtEd || '')) + '">' + inner + '</tr>';
  };
  var blank = D.cols.map(function () { return ''; });
  return '<div class="mpjw" data-sc="pjt"><table class="mpj" style="width:' + W + 'px" aria-label="Major PJT">' + cg + '<thead data-hh="' + strHash(hr + (ui.pjtEd || '')) + '">' + hr + '</thead><tbody>' + D.rows.map(row).join('') + row(blank, n) + '</tbody></table></div>';
}
function pjtBoardHtml(cos) {
  var head = '<div class="bhead tplh"><div class="btitle"><h2 class="big">Major PJT</h2></div></div>';
  var rail = railHtml(cos).replace(/class="(ri\b[^"]*)"/g, function (m, k) { return 'class="' + k.replace(/ (on|cur|par)\b/g, '') + '"'; });
  return '<main class="main board tplv mpjv' + (SJ ? sjMainCls() : '') + '">' + rail +
    '<section class="bpane">' + (SJ ? sjTabStrip() : '') + '<div class="scroll bscroll bd mpjsc" data-sc="board">' + head + pjtSheetHtml() + pcvBar() + '</div></section></main>';
}
ACT.pjView = function (el, e) {
  if (e) e.stopPropagation();
  closeFloat(); ui.tplView = 4; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = ''; ui.cur = null; ui.tplHot = 0; ui.pjtEd = '';
  render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};
/* ── 칸 옮기기 · 저장 ── */
function pjtAt(el) { return { r: +el.getAttribute('data-pr'), c: +el.getAttribute('data-pc') }; }
function pjtEl(r, c) { return document.querySelector('.mpj [data-fk="pjt-' + r + '-' + c + '"]'); }
function pjtSee(el) {   // 고른 칸이 보이게(굳은 머리 · 첫 열 밑에 숨지 않게)
  var w = el.closest('.mpjw'); if (!w) return;
  var z = window.ZM || 1, td = el.closest('td,th'), r = td.getBoundingClientRect(), b = w.getBoundingClientRect();
  var hd = w.querySelector('thead'), hH = hd ? hd.getBoundingClientRect().height : 0, f1 = w.querySelector('thead .f1'), lW = f1 && !td.classList.contains('f1') ? f1.getBoundingClientRect().right - b.left : 44 * z;
  if (td.tagName === 'TD' && r.top < b.top + hH) w.scrollTop -= (b.top + hH - r.top) / z; else if (r.bottom > b.bottom - 14 * z) w.scrollTop += Math.min(r.top - b.top - hH, r.bottom - b.bottom + 14 * z) / z;
  if (r.left < b.left + lW) w.scrollLeft -= (b.left + lW - r.left) / z; else if (r.right > b.right - 14 * z) w.scrollLeft += (r.right - b.right + 14 * z) / z;
}
function pjtGo(r, c) {
  var D = pjtData(); r = Math.max(-1, Math.min(D.rows.length, r)); c = Math.max(0, Math.min(D.cols.length - 1, c));
  var q = pjtEl(r, c); if (!q) return;
  focusQuiet(q); pjtSee(q);
}
function pjtSel(el) { el.classList.add('pnav'); if (ui.pjtEd === el.getAttribute('data-fk')) ui.pjtEd = ''; }
function pjtEdit(el, keep) {   // 쓰기 시작: keep = 글 이어 고치기(F2 · 두 번 누르기), 아니면 새로 씀(친 글자가 들어감)
  el.classList.remove('pnav'); ui.pjtEd = el.getAttribute('data-fk');
  if (keep) { try { var n = el.value.length; el.setSelectionRange(n, n); } catch (x) {} } else el.value = '';
}
/* 한 칸 저장. 바뀐 게 없으면 false */
function pjtSave(el, to) {
  var a = pjtAt(el), v = keepText(el.value), D = pjtData(), n = D.rows.length;
  var cur = a.r < 0 ? D.cols[a.c] : a.r < n ? (D.rows[a.r] || [])[a.c] : '';
  if (cur == null || cur === v) return false;
  if (!document.contains(el) && cur !== el.defaultValue) return false;   // 자리가 바뀐 뒤 늦게 온 저장은 다른 칸에 안 씀
  if (a.r >= n && !v) return false;
  if (to) ui.focus = to;
  ui.pjtEd = '';
  change(function () {
    if (a.r < 0) D.cols[a.c] = v;
    else { if (a.r >= n) D.rows.push(D.cols.map(function () { return ''; })); D.rows[a.r][a.c] = v; }
    pjtPut(D);
  });
  return true;
}
CHG.pjtSet = function (el) { pjtSave(el); };
function pjtMove(el, dr, dc) {
  var a = pjtAt(el), D = pjtData(), n = D.rows.length;
  var r = a.r + dr, c = a.c + dc;
  if (dc && (c < 0 || c >= D.cols.length)) { c = c < 0 ? D.cols.length - 1 : 0; r += dc; }   // 줄 끝 Tab = 다음 줄 첫 칸
  r = Math.max(-1, Math.min(n + (a.r >= n && dr > 0 ? 1 : 0), r)); c = Math.max(0, Math.min(D.cols.length - 1, c));
  var to = 'pjt-' + r + '-' + c;
  if (a.r >= n && r > n) to = 'pjt-' + (n + 1) + '-' + c;   // 새 줄에 쓰고 Enter = 그 아래 새 줄
  if (!el.classList.contains('pnav') && pjtSave(el, to)) return;
  pjtSel(el); pjtGo(r, c);
}
/* ── 행 · 열 ── */
function pjtAddRow(at) { var D = pjtData(); at = Math.max(0, Math.min(D.rows.length, at)); D.rows.splice(at, 0, D.cols.map(function () { return ''; })); ui.pop = null; ui.focus = 'pjt-' + at + '-0'; change(function () { pjtPut(D); }); }
function pjtDelRow(r) { var D = pjtData(); if (!D.rows[r]) return; D.rows.splice(r, 1); ui.pop = null; ui.focus = 'pjt-' + Math.min(r, D.rows.length) + '-0'; change(function () { pjtPut(D); }, '행을 지웠어 (Ctrl+Z로 되돌리기)'); }
function pjtAddCol(at) { var D = pjtData(); at = Math.max(0, Math.min(D.cols.length, at)); D.cols.splice(at, 0, ''); D.w.splice(at, 0, PJT_W0); D.rows.forEach(function (R) { R.splice(at, 0, ''); }); ui.pop = null; ui.focus = 'pjt--1-' + at; change(function () { pjtPut(D); }); }
function pjtDelCol(c) { var D = pjtData(); if (D.cols.length < 2 || c < 0 || c >= D.cols.length) return; D.cols.splice(c, 1); D.w.splice(c, 1); D.rows.forEach(function (R) { R.splice(c, 1); }); ui.pop = null; ui.focus = 'pjt--1-' + Math.min(c, D.cols.length - 1); change(function () { pjtPut(D); }, '열을 지웠어 (Ctrl+Z로 되돌리기)'); }
ACT.pjtRowUp = function (el, e) { if (e) e.stopPropagation(); if (ui.pop && ui.pop.type === 'pjt') pjtAddRow(ui.pop.r); };
ACT.pjtRowDn = function (el, e) { if (e) e.stopPropagation(); if (ui.pop && ui.pop.type === 'pjt') pjtAddRow(ui.pop.r + 1); };
ACT.pjtColL = function (el, e) { if (e) e.stopPropagation(); if (ui.pop && ui.pop.type === 'pjt') pjtAddCol(ui.pop.c); };
ACT.pjtColR = function (el, e) { if (e) e.stopPropagation(); if (ui.pop && ui.pop.type === 'pjt') pjtAddCol(ui.pop.c + 1); };
ACT.pjtDel = function (el, e) { if (e) e.stopPropagation(); var p = ui.pop; if (!p || p.type !== 'pjt') return; pjtMark(null); if (p.k === 'col') pjtDelCol(p.c); else pjtDelRow(p.r); };
function pjtPopHtml(p) {
  var D = pjtData(), col = p.k === 'col';
  var ph = col ? (D.cols[p.c] || pjtLetter(p.c) + '열') : (p.r + 1) + '행' + (D.rows[p.r] && D.rows[p.r][0] ? ' · ' + D.rows[p.r][0].split('\n')[0] : '');
  var b = col ? '<button data-a="pjtColL">왼쪽에 열 추가</button><button data-a="pjtColR">오른쪽에 열 추가</button>' + (D.cols.length > 1 ? '<button class="pdel" data-a="pjtDel">삭제하기 <span class="mut">(Ctrl+Z)</span></button>' : '')
    : '<button data-a="pjtRowUp">위에 행 추가 <span class="mut">Ctrl+Shift+Enter</span></button><button data-a="pjtRowDn">아래에 행 추가 <span class="mut">Ctrl+Enter</span></button>' + (p.r < D.rows.length ? '<button class="pdel" data-a="pjtDel">삭제하기 <span class="mut">(Ctrl+Z)</span></button>' : '');
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph tx" style="max-width:240px">' + esc(ph) + '</div>' + b + '</div>';
}
/* 삭제하기에 올리면 지워질 행 · 열에 빨간 테 */
function pjtMark(p) {
  [].forEach.call(document.querySelectorAll('.mpj .mpjdel'), function (x) { x.classList.remove('mpjdel'); });
  if (!p) return;
  var sel = p.k === 'col' ? '.mpj th[data-pc="' + p.c + '"], .mpj td[data-pc="' + p.c + '"]' : '.mpj tr[data-pr="' + p.r + '"] > td';
  [].forEach.call(document.querySelectorAll(sel), function (x) { x.classList.add('mpjdel'); });
}
/* ── 붙여 넣기(엑셀에서 여러 칸 = 탭 · 줄로 나뉜 글) ── */
function pjtTsv(t) {
  var out = [[]], cell = '', q = false, i = 0; t = String(t).replace(/\r\n?/g, '\n'); if (/\n$/.test(t)) t = t.slice(0, -1);
  for (; i < t.length; i++) {
    var ch = t[i];
    if (q) { if (ch === '"' && t[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') q = false; else cell += ch; continue; }
    if (ch === '"' && cell === '') { q = true; continue; }
    if (ch === '\t') { out[out.length - 1].push(cell); cell = ''; continue; }
    if (ch === '\n') { out[out.length - 1].push(cell); cell = ''; out.push([]); continue; }
    cell += ch;
  }
  out[out.length - 1].push(cell); return out;
}
function pjtPaste(el, txt) {
  var a = pjtAt(el), D = pjtData(), G = /\t/.test(txt) ? pjtTsv(txt) : [[String(txt).replace(/\r\n?/g, '\n').replace(/\n$/, '')]];
  G.forEach(function (R, i) {
    var r = a.r + i;
    R.forEach(function (v, j) {
      var c = a.c + j; if (c >= D.cols.length) return;   // 열은 늘리지 않음(표 모양 그대로)
      v = keepText(v);
      if (r < 0) { D.cols[c] = v; return; }
      while (D.rows.length <= r) D.rows.push(D.cols.map(function () { return ''; }));
      D.rows[r][c] = v;
    });
  });
  ui.focus = el.getAttribute('data-fk'); ui.pjtEd = '';
  change(function () { pjtPut(D); });
}
function pjtCopyText(v) { return /[\t\n"]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
if (typeof document !== 'undefined') {
  document.addEventListener('copy', function (e) { var el = e.target; if (!el.classList || !el.classList.contains('mpjin') || !el.classList.contains('pnav')) return; e.preventDefault(); e.clipboardData.setData('text/plain', pjtCopyText(el.value)); }, true);
  document.addEventListener('cut', function (e) {
    var el = e.target; if (!el.classList || !el.classList.contains('mpjin') || !el.classList.contains('pnav')) return;
    e.preventDefault(); e.clipboardData.setData('text/plain', pjtCopyText(el.value)); el.value = ''; ui.focus = el.getAttribute('data-fk'); pjtSave(el);
  }, true);
  document.addEventListener('paste', function (e) {
    var el = e.target; if (!el.classList || !el.classList.contains('mpjin')) return;
    var t = e.clipboardData && e.clipboardData.getData('text/plain'); if (t == null) return;
    if (!el.classList.contains('pnav') && !/\t/.test(t)) return;   // 쓰는 중 한 칸 글 = 보통 붙여 넣기
    e.preventDefault(); pjtPaste(el, t);
  }, true);
  /* 고른 칸에 키 누름 없이 글이 들어오는 경우(입력기 · 붙여 넣기 외 도구) = 새로 씀 */
  document.addEventListener('beforeinput', function (e) { var el = e.target; if (el.classList && el.classList.contains('mpjin') && el.classList.contains('pnav') && /^insert(Text|CompositionText|ReplacementText)$/.test(e.inputType || '')) pjtEdit(el, false); }, true);
  /* 고른 상태 ↔ 쓰는 중 */
  document.addEventListener('focusin', function (e) { var el = e.target; if (el.classList && el.classList.contains('mpjin') && ui.pjtEd !== el.getAttribute('data-fk')) el.classList.add('pnav'); }, true);
  document.addEventListener('focusout', function (e) { var el = e.target; if (el.classList && el.classList.contains('mpjin') && !rendering) pjtSel(el); }, true);
  document.addEventListener('dblclick', function (e) {
    var el = e.target; if (el.classList && el.classList.contains('mpjrz')) { pjtFit(+el.getAttribute('data-pc')); return; }
    if (el.classList && el.classList.contains('mpjin') && el.classList.contains('pnav')) { el.classList.remove('pnav'); ui.pjtEd = el.getAttribute('data-fk'); }
  }, true);
  window.addEventListener('keydown', function (e) {
    var el = e.target; if (!el || !el.classList || !el.classList.contains('mpjin') || ui.modal) return;
    var nav = el.classList.contains('pnav'), k = e.key, a = pjtAt(el), D = pjtData();
    var stop = function () { e.preventDefault(); e.stopImmediatePropagation(); };
    if (e.isComposing || e.keyCode === 229) { if (nav) pjtEdit(el, false); return; }   // 한글: 고른 칸에서 치기 시작 = 새로 씀
    if (k === 'Enter' && (e.ctrlKey || e.metaKey)) { stop(); if (!nav) pjtSave(el); if (a.r < 0) return; pjtAddRow(e.shiftKey ? Math.min(a.r, D.rows.length) : Math.min(a.r + 1, D.rows.length)); return; }
    if (nav) {
      if (k === 'ArrowUp' || k === 'ArrowDown' || k === 'ArrowLeft' || k === 'ArrowRight') { if (e.altKey || e.ctrlKey || e.metaKey) return; stop(); pjtMove(el, k === 'ArrowUp' ? -1 : k === 'ArrowDown' ? 1 : 0, k === 'ArrowLeft' ? -1 : k === 'ArrowRight' ? 1 : 0); return; }
      if (k === 'Tab') { stop(); pjtMove(el, 0, e.shiftKey ? -1 : 1); return; }
      if (k === 'Enter') { stop(); pjtMove(el, e.shiftKey ? -1 : 1, 0); return; }
      if (k === 'F2') { stop(); pjtEdit(el, true); return; }
      if (k === 'Delete' || k === 'Backspace') { stop(); if (el.value) { el.value = ''; ui.focus = el.getAttribute('data-fk'); pjtSave(el); } return; }
      if (k === 'Escape') { stop(); return; }
      if (k === 'Home' || k === 'End' || k === 'PageUp' || k === 'PageDown') { stop(); var w = el.closest('.mpjw'); if (k === 'Home') pjtGo(a.r, 0); else if (k === 'End') pjtGo(a.r, D.cols.length - 1); else if (w) { var dn = Math.max(1, Math.floor(w.clientHeight / 60)); pjtGo(a.r + (k === 'PageUp' ? -dn : dn), a.c); } return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;   // Ctrl+Z · C · V 등은 앱 · 브라우저가
      if (k && k.length === 1) { pjtEdit(el, false); e.stopImmediatePropagation(); return; }   // 친 글자가 새 글로 들어감
      return;
    }
    /* 쓰는 중 */
    if (k === 'Enter' && e.altKey) { stop(); el.setRangeText('\n', el.selectionStart, el.selectionEnd, 'end'); el.dispatchEvent(new Event('input', { bubbles: true })); return; }
    if (k === 'Enter' && !e.shiftKey) { stop(); pjtMove(el, 1, 0); return; }
    if (k === 'Enter') { e.stopImmediatePropagation(); return; }   // Shift+Enter = 칸 안 줄바꿈(브라우저 기본)
    if (k === 'Tab') { stop(); pjtMove(el, 0, e.shiftKey ? -1 : 1); return; }
    if (k === 'Escape') { stop(); el.value = el.defaultValue; pjtSel(el); autoH(el); return; }
    if ((k === 'ArrowUp' || k === 'ArrowDown') && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey) {
      var v = el.value, s = el.selectionStart, t = el.selectionEnd;
      if (s !== t || (k === 'ArrowUp' && v.lastIndexOf('\n', s - 1) >= 0) || (k === 'ArrowDown' && v.indexOf('\n', s) >= 0)) { e.stopImmediatePropagation(); return; }
      stop(); pjtMove(el, k === 'ArrowUp' ? -1 : 1, 0); return;
    }
    e.stopImmediatePropagation();   // 쓰는 중 다른 키는 앱 단축키(Ctrl+D · 목록 Delete 등)에 안 넘김
  }, true);
  /* 우클릭 = 행(칸 · 줄 번호) / 열(머리) 메뉴 */
  document.addEventListener('contextmenu', function (e) {
    var td = e.target.closest && e.target.closest('.mpj td, .mpj th'); if (!td || ui.modal) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var a = document.activeElement; if (a && a.classList && a.classList.contains('mpjin') && !a.classList.contains('pnav')) pjtSave(a);
    var th = td.tagName === 'TH', tr = td.parentNode, z = window.ZM || 1;
    if (th && td.classList.contains('mpjn')) return;
    ui.menu = false; ui.pop = { type: 'pjt', k: th ? 'col' : 'row', r: +tr.getAttribute('data-pr'), c: +td.getAttribute('data-pc'), x: Math.max(8, Math.min(e.clientX, window.innerWidth - 240 * z)), y: Math.max(8, Math.min(e.clientY, window.innerHeight - 140 * z)) };
    render();
  }, true);
  document.addEventListener('mouseover', function (e) { var b = e.target.closest && e.target.closest('.pop [data-a="pjtDel"]'); if (b && ui.pop && ui.pop.type === 'pjt') pjtMark(ui.pop); }, true);
  document.addEventListener('mouseout', function (e) { var b = e.target.closest && e.target.closest('.pop [data-a="pjtDel"]'); if (b && !(e.relatedTarget && b.contains(e.relatedTarget))) pjtMark(null); }, true);
  /* 열 폭: 머리 오른쪽 끝 끌기 */
  var pjRz = null;
  document.addEventListener('mousedown', function (e) {
    var h = e.target.closest && e.target.closest('.mpjrz'); if (!h || e.button !== 0) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var c = +h.getAttribute('data-pc'), col = document.querySelector('.mpj col[data-pc="' + c + '"]'), tb = document.querySelector('.mpj'); if (!col || !tb) return;
    pjRz = { c: c, col: col, tb: tb, x: e.clientX, w0: parseFloat(col.style.width) || PJT_W0, t0: parseFloat(tb.style.width) || 0, w: 0 };
    document.documentElement.classList.add('mpjrzing');
  }, true);
  document.addEventListener('mousemove', function (e) {
    if (!pjRz) return;
    var w = Math.round(Math.max(PJT_WMIN, Math.min(PJT_WMAX, pjRz.w0 + (e.clientX - pjRz.x) / (window.ZM || 1)))); pjRz.w = w;
    pjRz.col.style.width = w + 'px'; pjRz.tb.style.width = pjRz.t0 - pjRz.w0 + w + 'px';
  }, true);
  document.addEventListener('mouseup', function () {
    if (!pjRz) return; var R = pjRz; pjRz = null; document.documentElement.classList.remove('mpjrzing');
    if (!R.w || R.w === R.w0) return;
    pjtSetW(R.c, R.w);
  }, true);
}
function pjtSetW(c, w) {
  var D = pjtData(); if (c < 0 || c >= D.w.length || D.w[c] === w) return;
  D.w[c] = w;
  change(function () { pjtPut(D); });
  setTimeout(function () { [].forEach.call(document.querySelectorAll('.mpj textarea[data-pc="' + c + '"]'), autoH); }, 0);   // 그대로 둔 줄도 높이 다시
}
/* 머리 끝 두 번 누르기 = 그 열에서 가장 긴 글줄에 맞춤 */
function pjtFit(c) {
  var L = [].slice.call(document.querySelectorAll('.mpj textarea[data-pc="' + c + '"]')); if (!L.length) return;
  var cs = getComputedStyle(L[L.length - 1]), cv = pjtFit.cv || (pjtFit.cv = document.createElement('canvas')), g = cv.getContext('2d'), m = 0;
  L.forEach(function (el) { g.font = getComputedStyle(el).font || cs.font; (el.value || el.placeholder || '').split('\n').forEach(function (s) { m = Math.max(m, g.measureText(s).width); }); });
  pjtSetW(c, Math.round(Math.max(PJT_WMIN, Math.min(PJT_WMAX, m + 22))));
}

/* ───────── 위쪽 탭 순서: 끌어서 좌우로 (12/20 사용자 "탭들도 내가 좌우로 움직일 수 있게") ─────────
 * 순서 = meta().tabs ['board', 'tpl', 'duty', 'spec', 'pjt'] (모든 기기 같이). 크롬 탭처럼 잡은 탭이 따라오고 다른 탭이 밀려남. Ctrl+Z 됨 */
var TAB_KEYS = ['board', 'tpl', 'duty', 'spec', 'pjt'];
function tabOrder() {
  var m = meta(), o = Array.isArray(m.tabs) ? m.tabs.filter(function (k, i, a) { return TAB_KEYS.indexOf(k) >= 0 && a.indexOf(k) === i; }) : [];
  TAB_KEYS.forEach(function (k) { if (o.indexOf(k) < 0) o.push(k); });
  return o;
}
var tabDg = null, tgJust = 0;
if (typeof document !== 'undefined') {
  document.addEventListener('pointerdown', function (e) {
    var t = e.target.closest && e.target.closest('.ctabs .ctab[data-tab]'); if (!t || e.button !== 0 || !SJ) return;
    var bar = t.parentNode, L = [].slice.call(bar.querySelectorAll('.ctab[data-tab]'));
    tabDg = { t: t, bar: bar, L: L, x: e.clientX, on: false, i: L.indexOf(t), to: L.indexOf(t), R: null };
  }, true);
  document.addEventListener('pointermove', function (e) {
    if (!tabDg) return;
    var z = window.ZM || 1, dx = e.clientX - tabDg.x;
    if (!tabDg.on) { if (Math.abs(dx) < 5) return; tabDg.on = true; tabDg.R = tabDg.L.map(function (x) { return x.getBoundingClientRect(); }); tabDg.t.classList.add('tdrag'); tabDg.bar.classList.add('tdragging'); }
    e.preventDefault();
    var R = tabDg.R, me = R[tabDg.i], lo = R[0].left - me.left, hi = R[R.length - 1].right - me.right;
    dx = Math.max(lo, Math.min(hi, dx));
    tabDg.t.style.transform = 'translateX(' + dx / z + 'px)';
    var cx = (me.left + me.right) / 2 + dx, to = tabDg.i;
    R.forEach(function (r, j) { var mid = (r.left + r.right) / 2; if (j < tabDg.i && cx <= mid) to = Math.min(to, j); if (j > tabDg.i && cx >= mid) to = Math.max(to, j); });
    tabDg.to = to;
    var sh = me.right - me.left + (R.length > 1 ? (tabDg.i > 0 ? me.left - R[tabDg.i - 1].right : R[1].left - me.right) : 0);
    tabDg.L.forEach(function (x, j) { if (j === tabDg.i) return; var s = 0; if (to > tabDg.i && j > tabDg.i && j <= to) s = -sh; if (to < tabDg.i && j < tabDg.i && j >= to) s = sh; x.style.transform = s ? 'translateX(' + s / z + 'px)' : ''; });
  }, true);
  var tgEnd = function () {
    if (!tabDg) return; var T = tabDg; tabDg = null;
    T.L.forEach(function (x) { x.style.transform = ''; x.classList.remove('tdrag'); }); T.bar.classList.remove('tdragging');
    if (!T.on) return;
    tgJust = Date.now();
    if (T.to === T.i) return;
    var o = T.L.map(function (x) { return x.getAttribute('data-tab'); }), k = o.splice(T.i, 1)[0]; o.splice(T.to, 0, k);
    var full = tabOrder().filter(function (x) { return o.indexOf(x) < 0; }); o = o.concat(full);
    change(function () { var m = meta(); m.tabs = o; touch('meta', m); });
  };
  document.addEventListener('pointerup', tgEnd, true);
  document.addEventListener('pointercancel', tgEnd, true);
  document.addEventListener('click', function (e) { if (Date.now() - tgJust < 300 && e.target.closest && e.target.closest('.ctabs')) { e.preventDefault(); e.stopImmediatePropagation(); tgJust = 0; } }, true);   // 끈 뒤 손 뗄 때 그 탭이 눌리지 않게
}

/* ───────── 업무 분장 탭 (수주 12/19 밤 사용자: "탭 하나 추가해. 업무 분장 … 이것도 전부 똑같이 적고 엔터 엔터" · "팀 적는 열이랑 내용 적는 란만 구분해줘") ─────────
 * 위쪽 크롬 탭 판 | 모듈 틀 | 업무 분장 (ui.tplView 2). 표 = 두 열뿐: 왼쪽 좁은 팀 열(색 다른 바탕) · 오른쪽 넓은 내용 열.
 * 자료 = meta().duty [{t: 팀, d: 맡은 일}] (처음엔 기본 세 줄을 보여 주기만, 처음 고칠 때 저장). 덧붙이기만 하는 칸.
 * 칸 규칙은 앱 전체와 같음: Enter = 저장 + 다음 칸(팀 → 내용 → 아래 줄 팀), Shift+Enter · Alt+Enter = 칸 안 줄바꿈, 다른 곳 누르면 저장, Esc = 취소,
 * ↑ ↓ = 위아래 줄(글 맨 앞 · 맨 끝에서), 맨 아래 "여기에 입력하세요" 줄에 쓰면 새 줄, 우클릭 · Ctrl+Enter · Ctrl+Shift+Enter = 위 · 아래 행 추가, 삭제하기, Ctrl+Z */
var DUTY0 = [{ t: '개발 1팀', d: '시스템' }, { t: '개발 2팀', d: '피지컬(몸통 · 장비)' }, { t: '개발 3팀', d: '전장' }];
function dutyList() { var m = meta();   // meta 기록이 없으면 여기서(고치기 전에) 만들어 둠 → Ctrl+Z가 기본 세 줄로 제대로 돌아감
  return (Array.isArray(m.duty) ? m.duty : DUTY0).map(function (x) { return { t: String(x && x.t || ''), d: String(x && x.d || '') }; }); }
function dutyPut(L) { var m = meta(); m.duty = L.map(function (x) { return { t: x.t || '', d: x.d || '' }; }); touch('meta', m); }
function dutyTab() { return '<button type="button" role="tab" class="ctab dutytab" data-a="dtView" data-tab="duty" aria-selected="' + (ui.tplView === 2) + '" title="팀마다 맡은 일">업무 분장</button>'; }
function dutyCell(i, g, v) {
  return '<textarea class="dutyin autoh' + (g === 't' ? ' dutyk' : '') + '" rows="1" data-fk="duty-' + i + '-' + g + '" data-i="' + i + '" data-g="' + g + '" data-c="dutySet" data-e="dutyEnt" data-nl="1" spellcheck="false" aria-label="' + (i + 1) + '번 줄 ' + (g === 't' ? '팀' : '맡은 일') + '">' + esc(v) + '</textarea>';
}
function dutyBoardHtml(cos) {
  var L = dutyList();
  var rows = L.map(function (x, i) { return '<div class="dutyr" role="row" data-i="' + i + '"><div class="dutyc n" role="rowheader">' + (i + 1) + '</div><div class="dutyc k" role="cell">' + dutyCell(i, 't', x.t) + '</div><div class="dutyc" role="cell">' + dutyCell(i, 'd', x.d) + '</div></div>'; }).join('');
  var nw = function (g) { return '<textarea rows="1" class="dutyin dutynewin autoh' + (g === 't' ? ' dutyk' : '') + '" data-fk="duty-new-' + g + '" data-g="' + g + '" data-e="dutyNew" placeholder="여기에 입력하세요" spellcheck="false" autocomplete="off" aria-label="새 줄 ' + (g === 't' ? '팀' : '맡은 일') + '"></textarea>'; };   // 수주 105: 긴 글 줄바꿈
  var body = '<section class="mgw dutyw"><div class="dutyt" role="table" aria-label="업무 분장"><div class="dutyhd" role="row"><div class="dutyh n" role="columnheader">No.</div><div class="dutyh k" role="columnheader">팀</div><div class="dutyh" role="columnheader">맡은 일</div></div>' + rows +   /* 수주 128: 표 머리(다른 표 = 제품 스펙 · Memo와 같이, 처음 보는 사람도 열이 무엇인지 알게) */
    '<div class="dutyr dutynew" role="row"><div class="dutyc n z" aria-hidden="true">' + (L.length + 1) + '</div><div class="dutyc k" role="cell">' + nw('t') + '</div><div class="dutyc" role="cell">' + nw('d') + '</div></div></div></section>' + spellBoxHtml();   // 아래 = 표기 규칙(57-spell.js)
  var head = '<div class="bhead tplh"><div class="btitle"><h2 class="big">' + esc(tabLab('duty')) + '</h2></div></div>';
  var rail = railHtml(cos).replace(/class="(ri\b[^"]*)"/g, function (m, k) { return 'class="' + k.replace(/ (on|cur|par)\b/g, '') + '"'; });
  return '<main class="main board tplv dutyv' + (SJ ? sjMainCls() : '') + '">' + rail +
    '<section class="bpane">' + (SJ ? sjTabStrip() : '') + '<div class="scroll bscroll bd" data-sc="board">' + head + body + pcvBar() + '<div class="bend" aria-hidden="true"></div></div></section></main>';
}
ACT.dtView = function (el, e) {
  if (e) e.stopPropagation();
  closeFloat(); ui.tplView = 2; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = ''; ui.cur = null; ui.tplHot = 0;
  render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};
/* 칸 저장: 같은 글이면 그대로 */
function dutySave(el) {
  var i = +el.getAttribute('data-i'), g = el.getAttribute('data-g'), v = keepText(el.value), L = dutyList();
  if (!L[i] || L[i][g] === v) return false;
  if (!document.contains(el) && L[i][g] !== el.defaultValue) return false;   // 줄이 지워지거나 끼워져 자리가 바뀐 뒤 늦게 온 저장(떠난 칸)은 다른 줄에 안 씀
  change(function () { L[i][g] = v; dutyPut(L); });
  return true;
}
CHG.dutySet = function (el) { if (!dutySave(el)) showSaved('[data-fk="' + el.getAttribute('data-fk') + '"]', dutyList()[+el.getAttribute('data-i')] ? dutyList()[+el.getAttribute('data-i')][el.getAttribute('data-g')] : ''); };
function dutyGo(fk) {
  ui.focus = fk; render(); ui.focus = '';
  var q = document.querySelector('[data-fk="' + fk + '"]'); if (q && document.activeElement !== q) { focusQuiet(q); }
  if (q) try { var n = q.value.length; q.setSelectionRange(n, n); } catch (x) {}
}
ENT.dutyEnt = function (el) {
  var i = +el.getAttribute('data-i'), g = el.getAttribute('data-g'), n = dutyList().length;
  var to = g === 't' ? 'duty-' + i + '-d' : i + 1 < n ? 'duty-' + (i + 1) + '-t' : 'duty-new-t';   // 팀 → 내용 → 아래 줄 팀(맨 아래면 새 줄)
  ui.focus = window.__noFocus ? '' : to;
  if (!dutySave(el) && !window.__noFocus) dutyGo(to);
};
ENT.dutyNew = function (el) {
  var g = el.getAttribute('data-g'), v = keepText(el.value).trim(); if (!v) return;
  var L = dutyList(), x = { t: '', d: '' }; x[g] = v; L.push(x); var i = L.length - 1;
  el.value = '';
  ui.focus = window.__noFocus ? '' : g === 't' ? 'duty-' + i + '-d' : 'duty-new-t';
  /* Tab(한글을 치던 중에도) · 누르기로 새 줄의 옆 칸에 가 있으면 = 방금 만든 그 줄의 옆 칸으로. 안 옮기면 옆 칸이 또 새 줄이라 한 줄이 둘로 갈라졌음(검사 F269) */
  var o = g === 't' ? 'd' : 't', side = window.__noFocus && (document.activeElement || {}).getAttribute && document.activeElement.getAttribute('data-fk') === 'duty-new-' + o;
  if (g === 'd' && tabOut && tabOut.d > 0) tabTo('duty-new-t');
  change(function () { dutyPut(L); }, '업무 분장에 한 줄을 넣었어 (Ctrl+Z로 되돌리기)');
  if (side) setTimeout(function () { var a = document.activeElement, q = document.querySelector('[data-fk="duty-' + i + '-' + o + '"]'); if (!q || !a || a.getAttribute('data-fk') !== 'duty-new-' + o || composing) return; var v2 = a.value; if (v2) { a.value = ''; q.value = v2; } focusQuiet(q); if (v2) try { q.setSelectionRange(v2.length, v2.length); } catch (x) {} }, 0);   // 그 사이 친 글도 같이 옮김
};
function dutyAdd(i, below) {
  var L = dutyList(), at = Math.max(0, Math.min(L.length, below ? i + 1 : i));
  L.splice(at, 0, { t: '', d: '' }); ui.pop = null;
  ui.focus = 'duty-' + at + '-t';
  change(function () { dutyPut(L); });
}
function dutyDel(i) {
  var L = dutyList(); if (!L[i]) return; L.splice(i, 1); ui.pop = null;
  change(function () { dutyPut(L); }, '줄을 지웠어 (Ctrl+Z로 되돌리기)');
}
ACT.dutyAbove = function (el, e) { if (e) e.stopPropagation(); if (ui.pop && ui.pop.type === 'duty') dutyAdd(ui.pop.i, false); };
ACT.dutyBelow = function (el, e) { if (e) e.stopPropagation(); if (ui.pop && ui.pop.type === 'duty') dutyAdd(ui.pop.i, true); };
ACT.dutyDel = function (el, e) { if (e) e.stopPropagation(); if (ui.pop && ui.pop.type === 'duty') dutyDel(ui.pop.i); };
function dutyPopHtml(p) {
  var x = dutyList()[p.i]; if (!x) return '';
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph tx" style="max-width:240px">' + esc(x.t || (p.i + 1) + '번 줄') + '</div>' +
    '<button data-a="dutyAbove">위에 행 추가 <span class="mut">Ctrl+Shift+Enter</span></button><button data-a="dutyBelow">아래에 행 추가 <span class="mut">Ctrl+Enter</span></button>' +
    '<button class="pdel" data-a="dutyDel">삭제하기 <span class="mut">(Ctrl+Z)</span></button></div>';
}
document.addEventListener('contextmenu', function (e) {
  var r = e.target.closest && e.target.closest('.dutyr[data-i]'); if (!r || ui.modal) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var a = document.activeElement; if (a && a.classList && a.classList.contains('dutyin') && a.getAttribute('data-c')) dutySave(a);
  var z = window.ZM || 1;
  ui.menu = false; ui.pop = { type: 'duty', i: +r.getAttribute('data-i'), x: Math.max(8, Math.min(e.clientX, winW() - 240 * z)), y: Math.max(8, Math.min(e.clientY, winH() - 120 * z)) };
  render();
}, true);
/* Ctrl+Enter · Ctrl+Shift+Enter = 아래 · 위 행 추가, ↑ ↓ = 위아래 줄 같은 열(글 맨 앞 · 맨 끝에서) */
document.addEventListener('keydown', function (e) {
  var el = e.target; if (!el || !el.classList || !el.classList.contains('dutyin') || e.isComposing || e.keyCode === 229) return;
  var nw = el.classList.contains('dutynewin'), g = el.getAttribute('data-g'), n = dutyList().length, i = nw ? n : +el.getAttribute('data-i');
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault(); e.stopPropagation();
    if (nw) { if (e.shiftKey && n) { dutyAdd(n - 1, true); } return; }
    dutySave(el); dutyAdd(i, !e.shiftKey); return;
  }
  if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
  var up = e.key === 'ArrowUp', dn = e.key === 'ArrowDown'; if (!up && !dn) return;
  if (txtArrow(el, e) !== 'edge') { e.stopPropagation(); return; }   // 수주 105(사용자 "HOME버튼처럼"): 먼저 글 안 맨 앞 · 맨 끝까지(여러 줄 = 줄 사이), 이미 거기일 때만 위 · 아래 칸
  var j = up ? i - 1 : i + 1; if (j < 0) return;
  var to = j >= n ? (nw ? '' : 'duty-new-' + g) : 'duty-' + j + '-' + g; if (!to) return;
  e.preventDefault(); e.stopPropagation();
  if (!nw) dutySave(el);
  dutyGo(to);
}, true);

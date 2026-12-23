/* ───────── 화면 상태 ───────── */
var ui = { tab: 'board', sel: '', add: null, openItem: '', showDone: false, selStep: '', logFilter: 'all', modal: null, menu: false, pop: null, logAdd: { from: 'memo', text: '' }, showClosed: false };
var uiZoom0 = 0;   // 지금 앱의 배율 기억(새 디자인이 저장할 때 그대로 돌려 적음)
var noKeep = false;   // 켜 두고 그리면 초점 칸의 '쓰던 글'을 새 화면에 안 옮김(자료 값 그대로 보임). 줄을 지우거나 여러 칸에 붙여 넣은 직후
var rendering = false, reRender = false, pendingRender = false, lastKey = 0, composing = false;
(function () { var s = lsGet('hc_ui', null); if (s) { ui.tab = 'board'; ui.sel = s.sel || ''; ui.sideTab = s.sideTab === 'notes' ? 'notes' : 'items'; ui.fold = s.fold && typeof s.fold === 'object' ? s.fold : {}; ui.coFold = s.coFold && typeof s.coFold === 'object' ? s.coFold : {}; ui.railOpen = s.railOpen && typeof s.railOpen === 'object' ? s.railOpen : {}; ui.zoom = +s.zoom || 0; uiZoom0 = ui.zoom; } if (RD) { var rz = lsGet('hcrdzoom', null); ui.zoom = +(rz == null ? s && s.zoom : rz) || 0; } })();   // 새 디자인 배율을 한 번도 안 정했으면 옛 화면에서 키워 둔 배율을 이어 씀(검사 F311)   // 수주 172(검사 F111): 새 디자인은 배율 기억을 따로(지금 앱에서 키워 둔 배율이 새 디자인 배치를 좁은 창 꼴로 바꿨음). 지금 앱의 기억은 건드리지 않음
/* 화면 기억(접힘 · 고른 것 · 배율). 창 둘을 열어 두면 한쪽이 제 기억으로 통째로 덮어 다른 쪽에서 접은 것이 풀렸음(수주 186, 검사 F118) → 이 창에서 바뀐 것만 저장된 것 위에 얹음 */
var uiBase = null;
function uiPack() { return JSON.parse(JSON.stringify({ tab: ui.tab, sel: ui.sel, sideTab: ui.sideTab, fold: ui.fold || {}, coFold: ui.coFold || {}, railOpen: ui.railOpen || {}, zoom: (RD ? uiZoom0 : ui.zoom) || 0 })); }
function uiOver(base, mine, cur) {   // base = 지난번 이 창의 기억, mine = 지금, cur = 저장된 것
  var o = Object.assign({}, cur); Object.keys(Object.assign({}, base, mine)).forEach(function (k) { if (JSON.stringify(base[k]) === JSON.stringify(mine[k])) return; if (k in mine) o[k] = mine[k]; else delete o[k]; }); return o;
}
function saveUi() {
  var m = uiPack(), b = uiBase || {}, c = lsGet('hc_ui', null), o = c && typeof c === 'object' ? uiOver(b, m, c) : m;
  if (c && typeof c === 'object') ['fold', 'coFold', 'railOpen'].forEach(function (k) { o[k] = uiOver(b[k] || {}, m[k], c[k] && typeof c[k] === 'object' ? c[k] : {}); });
  lsSet('hc_ui', o); uiBase = m; if (RD) lsSet('hcrdzoom', ui.zoom || 0);
}
uiBase = uiPack();
function typing() {
  var a = document.activeElement;
  if (!a || !/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.type === 'checkbox') return false;
  return composing || Date.now() - lastKey < 20000;
}
if (typeof document !== 'undefined') document.addEventListener('mousedown', function (e) { if (SJ && e.target && e.target.tagName === 'SELECT') lastKey = Date.now(); }, true);   // 막 펼친 ▾ = 치는 중(수주 199, 검사 F437: 다른 기기 것이 들어오면 펼친 목록이 닫혔음)
function svgIco(d, sz, sw) { return '<svg class="ico" width="' + (sz || 16) + '" height="' + (sz || 16) + '" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
/* 들어가 있기만 하고 아직 안 친 글 칸. 이런 칸의 글은 화면에 그릴 때 값일 뿐 사람이 쓴 것이 아님 → 저장 · 되살리기에 쓰지 않음.
 * (수주 179, 검사 F211: 창 두 개를 열면, 한 창에서 골라만 둔 칸이 다른 창에서 고친 값을 옛 값으로 덮었음) */
/* 되돌리기(Ctrl+Z)가 글자 것인지 앱 것인지: 이 칸에 들어와 한 글자도 안 쳤거나, 친 것을 다 되돌려 처음 글과 같으면 앱 것 */
function notTyped(a) { return !!a && (a.tagName === 'TEXTAREA' || a.tagName === 'INPUT' && !/^(checkbox|radio|file|range|color)$/.test(a.type)) && !composing && (!a.__ty || a.value === a.defaultValue); }
function untouched(a) { return !!a && (a.tagName === 'TEXTAREA' || a.tagName === 'INPUT' && a.type !== 'checkbox' && a.type !== 'radio') && !composing && a.value === a.defaultValue; }
/* 다른 창 · 다른 기기에서 고친 것이 들어왔을 때: 안 친 칸이면 바로 새 값으로 다시 그림(초점 · 커서는 그대로), 치는 중이면 나간 뒤에 */
function laterNew() {
  var a = document.activeElement;
  if (typing() && !untouched(a) && !(scrOld && !composing && a.getAttribute('data-fk') && !a.closest('.dlg'))) pendingRender = true; else keepRender();   // 줄이 밀렸으면 치는 중이라도 바로 새로 그림(치던 글 · 커서 그대로) = 화면의 ✕ · 체크가 옛 번호를 들고 있지 않게(21-merge.js)
}
document.addEventListener('compositionend', function () { setTimeout(function () { if (scrOld && !composing) laterNew(); }, 0); });
/* 글을 치던 칸이 있는 채로 화면을 새로 그릴 때(20초 넘게 쉬는 사이 다른 창의 값이 옴 · 인쇄 · 폴드를 접음 · 아이패드를 돌림): 치던 글 · 커서 그대로, 저장은 사용자가 Enter · 다른 곳을 누를 때.
 * (수주 183, 검사 F243 F247: 새로 생긴 칸이 "글 전체 고름"이 되어 다음 한 글자에 글이 통째로 사라졌고, 인쇄하면 치다 만 글이 저장됐음) */
function keepRender() {
  var k = keepTake(); if (!k) { render(); return; }
  evHold = true;
  try { k.el.blur(); render(); keepPut(k); } finally { evHold = false; }
  if (k.el.__lost) goneKeep(k.el, k.s0, k.s1);   // 치던 줄이 다른 곳에서 지워짐(21-merge.js)
}
/* 글을 치던 칸(값이 바뀐 것만. any = 안 친 칸도)의 자리 · 글 · 커서 */
function keepTake(any) {
  var a = document.activeElement, fk = a && a.getAttribute && a.getAttribute('data-fk'), k;
  if (!a || !/^(INPUT|TEXTAREA)$/.test(a.tagName) || a.type === 'checkbox' || a.type === 'radio' || !any && untouched(a)) return null;
  k = { el: a, sel: fk ? '[data-fk="' + fk + '"]' : focusSel(a), v: a.value, same: untouched(a) }; if (!k.sel) return null;
  try { k.s0 = a.selectionStart; k.s1 = a.selectionEnd; } catch (x) {}
  return k;
}
function keepPut(k) {
  var q = document.querySelector('#app ' + k.sel); if (!q || q.tagName !== k.el.tagName) return false;
  q.focus({ preventScroll: true });
  if (!k.same) { q.select(); if (!document.execCommand('insertText', false, k.v) || q.value !== k.v) q.value = k.v; }   // 손으로 친 것과 같게 넣어야 나중에 다른 곳을 누를 때 저장됨
  q.__ty = k.same ? 0 : 1; if (typeof pohCellOf === 'function' && pohCellOf(q)) pohEdit(q);
  try { if (k.s0 != null) q.setSelectionRange(k.s0, k.s1); } catch (x) {}
  if (q.classList.contains('autoh')) autoH(q); q.scrollIntoView({ block: 'nearest' }); if (SJ) seeUp(q);
  return true;
}
var CLOCK = svgIco('<circle cx="8" cy="8" r="6.25"></circle><path d="M8 4.5V8l2.25 1.5"></path>');
var ICO = {
  plus: svgIco('<path d="M8 3.5v9M3.5 8h9"></path>', 14, 1.7),
  minus: svgIco('<path d="M3.5 8h9"></path>', 14, 1.7),
  x: svgIco('<path d="M4 4l8 8M12 4l-8 8"></path>', 14, 1.6),
  trash: svgIco('<path d="M2.8 4.3h10.4M6.3 4.3V3a.9.9 0 0 1 .9-.9h1.6a.9.9 0 0 1 .9.9v1.3M4.2 4.3l.6 8.4a1.2 1.2 0 0 0 1.2 1.1h4a1.2 1.2 0 0 0 1.2-1.1l.6-8.4M6.7 7v4.2M9.3 7v4.2"></path>', 14, 1.4),
  more: '<svg class="ico" width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="3" cy="8" r="1.4"></circle><circle cx="8" cy="8" r="1.4"></circle><circle cx="13" cy="8" r="1.4"></circle></svg>',
  note: svgIco('<path d="M10.8 2.7l2.5 2.5L6 12.5l-3.2.7.7-3.2z"></path>', 14),
  memo: svgIco('<path d="M3 4.5h10M3 8h10M3 11.5h6"></path>', 14, 1.6),
  sub: svgIco('<path d="M3.5 2.5v6.5h5"></path><path d="M11.5 6.5v5M9 9h5"></path>', 14, 1.6),
  mail: svgIco('<rect x="2" y="3.5" width="12" height="9" rx="1.5"></rect><path d="M2.5 4.5L8 8.8l5.5-4.3"></path>'),
  pmP: '<svg class="ico" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 2.5 8 6l-3.5 3.5"></path></svg>',   // 접힘: ›
  pmM: '<svg class="ico" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"></path></svg>'    // 펼침: ⌄
};
var FROM = { cu: ['고객 → 우리', 'cu'], us: ['우리 → 고객', 'us'], 'in': ['내부', 'in'], memo: ['메모', 'memo'], sys: ['완료 표시', 'line'] };
function fromChip(f, short) { var x = FROM[f] || FROM.memo; return '<span class="chip ' + x[1] + '">' + (short && f === 'cu' ? '고객' : x[0]) + '</span>'; }
function whoChip(w) { return w === 'cu' ? '<span class="chip cu">고객</span>' : w === 'in' ? '<span class="chip in">내부</span>' : ''; }
function chipHtml(c) { return c ? '<span class="chip ' + c.cls + '">' + esc(c.label) + '</span>' : ''; }
function ddText(c) {
  if (c.kind === 'voy' && !isLot(c)) {
    var ls = lotsOfOrder(c).filter(function (x) { return !x.closed && stageState(x) !== 'end'; });
    if (lotsOfOrder(c).length) { if (!ls.length) return '모든 항차 끝'; var nx = ls[0]; var nr = parseRdd(nx.date); if (!nr) return '다음 ' + nx.name + ' 일정 확인 필요'; if (nr.month) return '다음 ' + nx.name + ' ' + nr.m + '월 중'; var nt = nr.t; var nd = dayDiff(nt, now()); return '다음 ' + nx.name + ' ' + (nd > 0 ? 'D-' + nd : nd === 0 ? 'D-day' : -nd + '일 지남'); }
  }
  if (isLot(c)) {
    if (dateClash(c)) return '반입이 출하보다 빠름';
    var rr = parseRdd(c.date); if (!rr) return '일정 확인 필요';
    var lt = rr.t, ld = dayDiff(lt, now());
    if (rr.month) return ld < 0 && stageState(c) !== 'end' ? rr.m + '월 지남' : '';
    return ld > 0 ? 'D-' + ld : ld === 0 ? 'D-day' : arrivedDone(c) ? '도착함' : -ld + '일 지남';
  }
  if (!c.date) return c.kind === 'voy' ? '일정 확인 필요' : '';
  var r0 = parseRdd(c.date); if (!r0) return ''; if (r0.month) return r0.m + '월 중';
  var t = r0.t;
  var n = dayDiff(t, now());
  return n > 0 ? 'D-' + n : n === 0 ? 'D-day' : '도착함';
}

/* ───────── 그리기 ───────── */
/* 초점이 있는 칸을 다시 그린 뒤에도 찾을 수 있게: data-fk가 없으면 그 칸을 가리키는 속성들로 */
function focusSel(a) {
  if (!a || !a.getAttribute || !/^(INPUT|TEXTAREA)$/.test(a.tagName) || a.type === 'checkbox') return '';
  var s = a.tagName.toLowerCase(), n = 0;
  ['data-c', 'data-e', 'data-i', 'data-id', 'data-f', 'data-case', 'data-k', 'data-p'].forEach(function (k) { var v = a.getAttribute(k); if (v != null && !/["\\\]]/.test(v)) { s += '[' + k + '="' + v + '"]'; if (k !== 'data-c' && k !== 'data-e' && k !== 'data-i') n++; } });
  return n ? s : '';
}
/* 초점 줄 때 화면을 끌어당기지 않음. 화면 밖이면 가장 가까운 만큼만 */
/* 고른 칸 · 치는 칸이 위에 붙은 줄(P\u004f 머리 줄 · 폴드의 P\u004f 번호 줄 · 할 일 머리 · 표 머리) 밑이나 판 위로 숨었으면 그만큼만 내려 보임(수주 200, 검사 F449: ↑ 로 올라가면 고른 칸이 머리 줄 밑에 숨은 채라, 치면 안 보이는 칸의 값이 바뀌었음) */
function seeUp(el, ty) {   // ty = 치는 중: 긴 글 칸은 커서가 있는 줄이 보이면 그대로 둠(윗줄이 가렸다고 읽던 줄이 밀리지 않게)
  var bx = RD && el && el.closest && el.closest('.sudet'), br; if (bx) {   // Set-up 상세일정 창 = 창 안을 굴림(수주 201, 검사 F458: ↑ ↓ 로 옮긴 칸이 창 밖에 있었음)
    r = el.getBoundingClientRect(); br = bx.getBoundingClientRect(); if (r.height > br.height - 16) return;
    if (r.top < br.top + 6) bx.scrollTop -= (br.top + 6 - r.top) / (window.ZM || 1); else if (r.bottom > br.bottom - 6) bx.scrollTop += (r.bottom - br.bottom + 6) / (window.ZM || 1); return;
  }
  var sc = RD && el && el.closest && el.closest('.bscroll'), k, r, y, c, q, d, t; if (!sc) return;
  for (k = 0; k < 4; k++) {
    r = el.getBoundingClientRect(); y = sc.getBoundingClientRect().top; t = r.top; if (!r.height) return;
    if (ty && r.height > 60 && el.tagName === 'TEXTAREA' && el.selectionStart != null) { c = txtCaretY(el, el.selectionStart); t += (c.pad + c.y) * r.height / el.offsetHeight; }   // 긴 글 칸 = 커서가 있는 줄로 봄(검사 F457)
    else if (r.height > sc.clientHeight * .7) return;
    if (t >= y) {   // 그 칸(줄) 윗변 자리에 다른 붙박이 줄이 덮여 있나
      c = document.elementFromPoint(Math.max(1, Math.min(winW() - 2, r.left + Math.min(16, r.width / 2))), t + 1); while (c && c !== sc && !c.contains(el) && ((q = getComputedStyle(c)).position !== 'sticky' || q.top === 'auto')) c = c.parentElement;   // 왼쪽에 붙은 칸(top 없음)은 아님
      if (!c || c === sc || c.contains(el) || !sc.contains(c)) return; q = c.getBoundingClientRect(); if (q.bottom <= t + 1) return; y = q.bottom;
    }
    q = el.closest('.tkst'); d = (y + 4 - t) / (window.ZM || 1); if (q && q.scrollTop > 0) { c = Math.min(d, q.scrollTop); q.scrollTop -= c; d -= c; } if (d > 0) { if (sc.scrollTop <= 0) return; sc.scrollTop -= d; }
  }
}
if (typeof document !== 'undefined') document.addEventListener('input', function (e) { if (SJ && e.target === document.activeElement) seeUp(e.target, 1); }, true);   // 반쯤 가린 칸을 눌러 치기 시작해도 친 글이 보이게(누를 때는 화면을 안 옮김)
function focusQuiet(el, stay) {   // stay = 화면을 안 굴림, 0 = 창 밖일 때만(다시 그리며 되살리는 단추 · 체크 칸. 줄이 저절로 옮겨 갈 때 읽던 화면이 그 줄을 따라 튀었음, 검사 F362)
  el.focus({ preventScroll: true }); if (stay) return;
  var er = el.getBoundingClientRect(); if ((er.bottom > winH() || er.top < 0) && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); if (SJ && stay !== 0) seeUp(el);
}
/* Tab 으로 떠난 칸이 저장 → 다시 그리기를 부르면, 브라우저가 옮겨 준 다음 칸이 새 칸으로 바뀌며 커서가 사라졌음(뒤이어 친 글이 아무 데도 안 들어감. 업무 분장 · 표기 규칙 · 제품 스펙 · 현황판, 검사 F305 F306 F320).
 * Tab 을 누른 순간 갈 칸을 적어 두고, 다 그린 뒤 커서가 없으면 그 칸으로. tabTo(칸) = 저장한 쪽이 갈 칸을 직접 정함(새 줄을 만든 뒤) */
var tabOut = null;
function tabStops(root) { return [].filter.call(root.querySelectorAll('input,textarea,select,button,a[href],[tabindex]'), function (x) { return x.tabIndex >= 0 && !x.disabled && x.type !== 'hidden' && x.offsetParent !== null; }); }
function tabMark(x) { if (!x) return null; var r = x && x.closest('[data-id]'), r2 = r === x && x.parentNode.closest ? x.parentNode.closest('[data-id]') : r; return x ? { fk: x.getAttribute('data-fk'), r: r2 && r2 !== x ? r2.getAttribute('data-id') : '', c: x.tagName.toLowerCase() + (x.classList[0] ? '.' + x.classList[0] : '') } : null; }
function tabTo(fk) { if (tabOut && Date.now() - tabOut.at < 600) tabOut.go = fk; }
function tabBack(root) {
  var T = tabOut, a = document.activeElement, q = null; if (Date.now() - T.at > 600 || T.e.defaultPrevented) { tabOut = null; return; }
  if (T.go) q = root.querySelector('[data-fk="' + T.go + '"]');
  if (!q && a && a !== document.body && a !== document.documentElement) return;
  var N = T.to; if (!q && N && N.fk) q = root.querySelector('[data-fk="' + N.fk + '"]');
  if (!q && N && N.r) q = [].filter.call(root.querySelectorAll('[data-id="' + N.r + '"] ' + N.c), function (x) { return x.offsetParent !== null; })[0];
  if (!q) { var f = root.querySelector('[data-fk="' + T.fk + '"]'), L = f && tabStops(root); if (f) q = L[L.indexOf(f) + T.d]; }
  if (!q) return; focusQuiet(q); if (/^(INPUT|TEXTAREA)$/.test(q.tagName) && q.type !== 'checkbox') try { q.select(); } catch (x) {}   // 브라우저의 Tab 처럼 글 전체를 고름
}
document.addEventListener('keydown', function (e) {
  var a = e.target, root = document.getElementById('app'); tabOut = null;
  if (!SJ || e.key !== 'Tab' && e.code !== 'Tab' || e.ctrlKey || e.metaKey || e.altKey || !root || !a.getAttribute || !a.getAttribute('data-fk') || !root.contains(a)) return;
  /* 맨 아래 새 줄에서 Tab = Enter 와 같음(그 자리에서 바로 저장하고 옮김): 조금 뒤에 저장하면 느린 PC 에서 그 사이 친 글이 또 다른 새 줄이 됐음(검사 F269) */
  if (!e.shiftKey && !e.isComposing && e.keyCode !== 229 && /^(duty|spell|spec)-new/.test(a.getAttribute('data-fk')) && ENT[a.getAttribute('data-e')] && String(a.value || '').trim()) { e.preventDefault(); e.stopPropagation(); ENT[a.getAttribute('data-e')](a, e); return; }
  var L = tabStops(root), i = L.indexOf(a), d = e.shiftKey ? -1 : 1; tabOut = { e: e, fk: a.getAttribute('data-fk'), d: d, at: Date.now(), to: i < 0 ? null : tabMark(L[i + d]) };
}, true);
function render() {
  /* 누르는 중(mousedown ~ mouseup)에는 화면을 새로 그리지 않음: 그리면 누른 단추가 새 요소로 바뀌어 그 누름(click)이 통째로 사라짐.
   * (칸에 쓰고 바로 다른 ✕ · 체크 · 목록을 누르면 아무 일도 안 일어나던 원인) 미룬 그리기는 누름이 끝난 직후에 */
  if (ptrDown) { ptrRender = true; return; }
  if (rendering) { reRender = true; return; }   // 수주 172(검사 F102): 화면을 갈아 끼우는 중에 빠지는 칸의 blur · change 가 또 그리기를 부르면, 끼우던 화면이 깨졌음("The node to be removed is no longer a child" 오류 · 초점 사라짐) → 끝난 뒤 한 번 더 그림
  scrOld = false; ptrRender = false; NOWC = {};   // 지금 할 일은 그릴 때마다 다시 셈(40-board.js nowLineId)
  pendingRender = false;
  var root = document.getElementById('app');
  var a = document.activeElement, fk = a && a.getAttribute && a.getAttribute('data-fk'), val, s0, s1;
  var fsel = !fk && a && root.contains(a) ? focusSel(a) : '';
  var aOut = SJ && !!fk && !!a.getClientRects().length && (function (r) { return r.bottom > winH() || r.top < 0; })(a.getBoundingClientRect());   // 그 칸을 화면 밖에 두고 다른 데를 읽는 중이었음 → 다시 그려도 그 칸으로 화면을 안 끌고 감(수주 200)
  var aSel = !!a && a.tagName === 'SELECT';   // 수주 128("rown" 네 번째 = 뿌리): 고르는 칸에 초점이 있는 채 다시 그리면 그 칸 값("직접 입력" 표시 글 \u0001own)이 같은 자리 새 글 칸으로 옮겨 붙었음 → 고르는 칸 값은 글 칸으로 안 옮김
  if ((fk || fsel) && !noKeep && !(a.classList && a.classList.contains('pnav'))) { if (!untouched(a)) val = a.value; try { s0 = a.selectionStart; s1 = a.selectionEnd; } catch (e) {} }   // 고른 상태(pnav, 글 안 치는 중) 칸은 옛 글을 되살리지 않음 = 되돌리기 · 다시 하기 뒤 화면이 자료와 같게(12/20 사용자 "삭제하고 컨트롤지 하는데 복원이 안 되냐")
  var aEd = SJ && !noKeep && a && a.tagName !== 'SELECT' && a === pohEd;   // 고치는 중이던 PO 정보 칸(커서가 글 가운데)은 새로 생긴 칸도 고치는 중으로. 안 이으면 "키로 온 칸"으로 보고 글 전체를 골라, 다음 한 글자에 다 지워졌음(수주 183, 검사 F243)
  var aNav = SJ && a && a.classList && a.classList.contains('pnav') && a.tagName !== 'SELECT' && !!pohCellOf(a);   // 고른 칸(글 전체가 골라진 상태) = 다시 그려도 전체 고름 그대로. 전에는 커서가 글 끝으로 가서, 새 값을 치면 바뀌지 않고 뒤에 붙었음(검사 F250)
  var sc = {};
  [].forEach.call(root.querySelectorAll('[data-sc]'), function (el) { sc[el.getAttribute('data-sc')] = el.scrollTop; if (el.scrollLeft) sc['<' + el.getAttribute('data-sc')] = el.scrollLeft; });
  if (ui.sel && !IX.cs[ui.sel]) ui.sel = '';
  if (ui.openItem && !IX.item[ui.openItem]) ui.openItem = '';
  applyZoom();
  var fl = window.__flipPre || (window.__flip ? flipMeasure(root) : null); window.__flip = false; window.__flipPre = null;
  var html = appHtml(); rendering = true;
  var kept = null;
  try { if (SJ && !TOUCH) kept = patchKeep(root, html); else root.innerHTML = html; lastHtml = html; } finally { rendering = false; }
  /* 12/17 (사용자: "엔터 누를 때마다 화면이 이리 갔다 저리 갔다"): 늘어나는 칸 높이를 먼저 맞춘 뒤 스크롤 자리를 되돌림.
   * 거꾸로 하면 다시 그린 직후 칸이 한 줄 높이라 판이 짧아져 스크롤이 잘리고, 칸이 늘어난 뒤 화면이 튐 */
  if (!SJ && typeof laneFit === 'function') laneFit();   // 원래 앱 세 칸 폭 = 내용만큼 (41-lanes.js). 칸 높이 재기 전에(폭이 바뀌면 줄바꿈도 바뀜)
  if (SJ && typeof presOn === 'function') document.documentElement.classList.toggle('pres', presOn());   // 프레젠테이션 모양을 먼저 켬(판 폭을 프레젠테이션 폭으로 재게 — 61-pres presPaint 도 같은 일)
  if (SJ && typeof apbQ === 'function') apbQ();   // 판 폭 조건 칸 이름(52-sjap.js)
  if (SJ && typeof apLzMark === 'function') apLzMark(root);   // 화면 밖 P\u004f 줄은 나중에(52-sjap.js) — 아직인 줄 자리 높이
  autoHAll(root, kept);   // 12/17 버벅임: 칸마다 재고 쓰기를 번갈아 하면 칸 수만큼 화면 배치를 다시 계산함 → 한 번에 재고 한 번에 씀
  if (SJ && typeof apFitHead === 'function') apFitHead(true);   // 관리표 칸 머리 폭 = 표 칸 폭 (스크롤 되돌리기 전에)
  [].forEach.call(root.querySelectorAll('[data-sc]'), function (el) { var k = el.getAttribute('data-sc'); if (sc[k]) el.scrollTop = sc[k]; if (sc['<' + k]) el.scrollLeft = sc['<' + k]; });   // 가로 = Major PJT 표
  if (SJ) ctabsShow(root);   // 수주 172: 좁은 폭에서 탭 줄이 옆으로 밀릴 때, 고른 탭이 바뀌면 그 탭이 보이게(전에는 다시 그릴 때마다 맨 왼쪽으로 돌아가 어느 탭인지 안 보였음)
  if (SJ && typeof tkpAfter === 'function') tkpAfter();   // 오른쪽 할 일 판: 왼쪽에 보이는 P\u004f 강조 · 실제 판 폭으로 켜짐/꺼짐 다시 봄(66-tkp.js)
  var want = (window.__noFocus ? '' : ui.focus) || fk; ui.focus = '';
  if (want) {
    var el = root.querySelector('[data-fk="' + want + '"]');
    if (!el && reRender && want !== fk) ui.focus = want;   // 곧 한 번 더 그림: 그때 생길 칸이면 초점을 거기로
    if (el) {
      if (want === fk && val != null && !aSel && !el.hasAttribute('data-m') && el.type !== 'checkbox' && el.tagName !== 'SELECT') el.value = val;
      if (aEd && want === fk && el.tagName !== 'SELECT') pohEdit(el);
      focusQuiet(el, want === fk ? el.tagName === 'BUTTON' || el.type === 'checkbox' || aOut || 0 : false);
      var elNav = SJ && el.tagName !== 'SELECT' && el !== pohEd && !!pohCellOf(el);   // 고른 칸 = 곧바로 전체 고름. 나중에(setTimeout) 고르면 그 사이 친 글자가 옛 값 뒤에 붙음(빠르게 3 Enter 5, 검사 F266)
      try { if (elNav) el.select(); else if (want === fk && s0 != null) el.setSelectionRange(s0, s1); else if (want === fk && aNav && el.tagName !== 'SELECT') el.select(); else if (el.value != null && el.setSelectionRange) { var q = ui.focusAt != null ? Math.min(ui.focusAt, el.value.length) : el.value.length; el.setSelectionRange(q, q); } } catch (e) {}
      ui.focusAt = null;
    }
  } else if (fsel && !window.__noFocus) {   // data-fk 없는 칸(PO 정보 칸 등)도 다시 그린 뒤 쓰던 글 · 커서 그대로
    var fe = root.querySelector(fsel);
    if (fe) { if (val != null && !(aSel && fe.tagName !== 'SELECT')) fe.value = val; if (aEd) pohEdit(fe); fe.focus(); try { if (SJ && fe.tagName !== 'SELECT' && fe !== pohEd && pohCellOf(fe)) fe.select(); else if (s0 != null) fe.setSelectionRange(s0, s1); } catch (e) {} }
  }
  if (tabOut) tabBack(root);
  var late = 0; Object.keys(IX.item).forEach(function (k) { if (isLate(IX.item[k]) && !IX.cs[IX.item[k].caseId].closed && !tplIsCase(IX.item[k].caseId)) late++; });
  document.title = (late ? '(' + late + ') ' : '') + '승훈스 진행사항';
  popFit();
  drawLinks();
  if (typeof spellScan === 'function') spellScan(root);
  if (typeof presPaint === 'function' && !presOn()) presPaint(root);   // 프레젠테이션을 닫았으면 칸을 먼저 되돌림(읽기 전용이 남으면 느낌표가 안 붙음)
  if (typeof bangScan === 'function') bangScan(root);
  if (typeof pjHits === 'function') pjHits(root);
  if (typeof tchLines === 'function') tchLines(root);   // 손가락으로 끌 수 있는 줄에만 막는 손가락 신호(40-board.js)
  if (typeof presPaint === 'function') presPaint(root);   // 프레젠테이션(61-pres.js): 읽기 전용 · 빈 칸 숨김
  if (SJ && typeof apLzRun === 'function') apLzRun();   // P\u004f 줄 맞추기: 보이는 줄은 바로, 나머지는 나중에(52-sjap.js)
  [].forEach.call(root.querySelectorAll('select'), function (s) { var o = s.querySelector('option[selected]'); if (o && !o.selected) o.selected = true; });   // 다시 그린 고르는 칸이 옛 선택을 붙잡고 있으면 그린 값으로(새 값이 안 보이던 것)
  delMarkBtn = null; ctxMark();   // 우클릭 메뉴가 열려 있으면 그 대상에 테 (40-board.js)
  if (fl && flipPlay(root, fl)) setTimeout(drawLinks, 230);
  if (reRender) { reRender = false; render(); }   // 스크롤 · 초점을 다 되돌린 뒤에 한 번 더(먼저 그리면 되돌리기 전 자리 0 을 기억해 화면이 맨 위로 튐)
}
/* 떠 있는 메뉴가 화면 아래 · 오른쪽으로 넘치면 안으로. 줄 메뉴(data-ay = 그 줄 윗변)는 아래에 자리가 없으면 줄 위쪽에 띄움(대상 줄을 안 가림) */
function popFit() {
  var z = window.ZM || 1, at = ui.pop && ui.pop.at;
  [].forEach.call(document.querySelectorAll('.pop'), function (p) {
    if (at) { p.style.left = at[0] + 'px'; p.style.top = at[1] + 'px'; }
    var r = p.getBoundingClientRect(), ay = parseFloat(p.getAttribute('data-ay'));
    if (r.bottom > winH() - 8) p.style.top = Math.max(8, ay >= 0 && ay <= winH() && ay - r.height - 4 >= 8 ? ay - r.height - 4 : winH() - 8 - r.height) / z + 'px';
    if (r.right > winW() - 8) p.style.left = Math.max(8, winW() - 8 - r.width) / z + 'px';
  });
}
if (SJ && typeof window !== 'undefined') window.addEventListener('resize', function () { if (ui.pop || ui.menu) popFit(); });   // 창을 줄이면 떠 있던 작은 창도 화면 안으로(검사 F027)
/* 접기 · 펴기 · 옮기기 때 줄들이 순간 이동하지 않고 스르륵 (FLIP: 그리기 전 자리 → 새 자리로 0.2초) */
var FLIP_SEL = '.bd .crow[data-id], .bd .cohr[data-id], .bd .mcard[data-id], .bd .ln[data-id]';
function flipKey(el) { return (el.classList.contains('cohr') ? 'c' : el.classList.contains('crow') ? 'r' : el.classList.contains('mcard') ? 'm' : 'l') + el.getAttribute('data-id'); }
function flipMeasure(root) {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  var m = {}; [].forEach.call(root.querySelectorAll(FLIP_SEL), function (el) { m[flipKey(el)] = el.getBoundingClientRect().top; }); return m;
}
function flipPlay(root, fl) {
  var z = window.ZM || 1, moved = [], trDy = new Map(), vh = innerHeight;
  [].forEach.call(root.querySelectorAll(FLIP_SEL), function (el) {
    var top = el.getBoundingClientRect().top, k = flipKey(el), old = fl[k];
    if (old == null) { if (top < vh + 40 && top > -400) el.classList.add('flin'); return; }
    var dy = old - top, tr = el.classList.contains('ln') ? el.closest('.crow') || el.closest('.mcard') : null;
    if (tr) dy -= trDy.get(tr) || 0; else trDy.set(el, dy);
    if (Math.abs(dy) < 1 || (top > vh + 40 && old > vh + 40)) return;
    el.style.transition = 'none'; el.style.transform = 'translateY(' + dy / z + 'px)'; moved.push(el);
  });
  if (!moved.length) return false;
  void document.body.offsetHeight;
  moved.forEach(function (el) {
    el.style.transition = 'transform .2s cubic-bezier(.2,.7,.2,1)'; el.style.transform = '';
    setTimeout(function () { el.style.transition = ''; }, 240);
  });
  return true;
}
/* 고치는 칸은 글 전체가 줄바꿈돼 한 번에 보이게: 글 길이만큼 높이를 늘림 (옆으로 스크롤 X) */
function autoH(el) { var sc = el.closest && el.closest('[data-sc]'), t = sc ? sc.scrollTop : 0; el.style.height = 'auto'; el.style.height = el.scrollHeight + 2 + 'px'; if (sc && sc.scrollTop !== t) sc.scrollTop = t; }   // 높이를 잠깐 줄였다 늘릴 때 판 스크롤이 튀지 않게
function autoHAll(root, kept) {
  var L = [].slice.call(root.querySelectorAll('textarea.autoh')); if (!L.length) return;
  if (SJ) L = L.filter(function (el) { var a = el.closest('.aptb .apr'); return !a || a.classList.contains('apfit'); });   // 아직 안 맞춘 P\u004f 줄 = 52-sjap apFitCards 가 그 줄 차례에
  if (kept && kept.length) L = L.filter(function (el) { for (var g = el.closest('[data-hh]'); g; g = g.parentNode && g.parentNode.closest ? g.parentNode.closest('[data-hh]') : null) if (kept.indexOf(g) >= 0) return false; return true; });   // 그대로 둔 카드(관리표 줄 포함)는 높이도 그대로
  L.forEach(function (el) { el.style.height = 'auto'; });
  var H = L.map(function (el) { return el.scrollHeight; });   // 화면 배치는 여기서 한 번만
  L.forEach(function (el, i) { el.style.height = H[i] + 2 + 'px'; });
}
/* ───────── 바뀐 카드만 다시 그리기 (신규 수주, 12/17 사용자 "추가하고 지우는데 왜 이리 버벅임") ─────────
 * 새 화면 글을 한 번 읽어 두고, 글 지문(data-hh)이 같은 카드는 원래 요소를 그 자리에 그대로 둠(화면 배치 다시 안 함). 나머지만 바꿔 끼움.
 * 창 폭 · 배율이 바뀌면 통째로 새로 그림(칸 높이를 다시 재야 해서) */
function strHash(s) { var h = 5381, i = s.length; while (i) h = (h * 33) ^ s.charCodeAt(--i); return (h >>> 0).toString(36) + s.length.toString(36); }
var pkSize = '';
function patchKeep(root, html) {
  var size = winW() + 'x' + (window.ZM || 1);
  if (size !== pkSize || !root.querySelector('[data-hh]')) { pkSize = size; root.innerHTML = html; return null; }
  var t = document.createElement('div'); t.innerHTML = html;
  var kept = [];
  try { sync(root, t); } catch (x) { root.innerHTML = html; return null; }   // 지우는 칸의 blur 처리 등으로 꼬이면 통째로
  return kept;
  function sync(o, n) {
    var oc = [].slice.call(o.childNodes), nc = [].slice.call(n.childNodes);
    if (oc.length !== nc.length) { o.replaceChildren.apply(o, nc); return; }
    for (var i = 0; i < nc.length; i++) {
      var a = oc[i], b = nc[i];
      if (a.nodeType !== 1 || b.nodeType !== 1) { if (a.nodeType === b.nodeType && a.nodeType === 3) { if (a.data !== b.data) a.data = b.data; } else o.replaceChild(b, a); continue; }
      var hh = b.getAttribute('data-hh');
      if (hh && a.getAttribute('data-hh') === hh) { kept.push(a); continue; }
      if (!hh && a.tagName === b.tagName && b.querySelector('[data-hh]') && a.querySelector('[data-hh]')) {
        [].slice.call(a.attributes).forEach(function (x) { if (!b.hasAttribute(x.name)) a.removeAttribute(x.name); });
        [].slice.call(b.attributes).forEach(function (x) { if (a.getAttribute(x.name) !== x.value) a.setAttribute(x.name, x.value); });
        sync(a, b);
      } else o.replaceChild(b, a);
    }
  }
}
/* 저장하면서 글을 다듬은 칸(날짜 10/12 → 2026.10.12, Qty 2대 → 2, 1234 → PO1234): 화면 칸도 바로 그 글로 (사용자 12/18 "창 나갔다 들어와야 바뀜").
 * 원인: Enter · Tab으로 저장하면 render가 쓰던 칸의 친 글을 되살리고, 다음엔 저장값이 같아 다시 그리지도 않아서 친 글이 그대로 남았음 */
function showSaved(sel, v) {
  if (!sel) return;
  [].forEach.call(document.querySelectorAll(sel), function (x) {
    x.__ty = 0; if (x.value == null || x.value === v) return;
    var foc = document.activeElement === x; x.value = v; x.defaultValue = v;
    if (x.classList.contains('autoh')) autoH(x);
    if (foc) try { if (SJ && x.tagName !== 'SELECT' && x !== pohEd && pohCellOf(x)) x.select(); else x.setSelectionRange(v.length, v.length); } catch (e) {}   // 고른 칸(Enter 뒤 제자리)은 글 전체를 고른 채. 커서를 끝으로 보내면 느린 PC 에서 바로 이어 친 날짜가 옛 날짜 뒤에 붙었음(수주 194, 검사 F307)
  });
}
function oneLine(v) { return (v || '').replace(/\s*\n\s*/g, ' ').trim(); }
/* 신규 수주: 줄 글은 Shift+Enter로 넣은 줄바꿈을 살림(원래 앱은 한 줄) */
/* 두 앱 공통: 친 글 그대로 저장(사용자 12/18 "스페이싱 저절로 없애지 마"). 앞뒤 공백 · 연속 공백 · 빈 줄 · 줄바꿈 다 살림, 공백뿐이면 빈 글 */
function keepText(v) { v = String(v == null ? '' : v).replace(/\r\n?/g, '\n'); return v.trim() ? v : ''; }
function lineText(v) { return keepText(v); }
function keepLine(v) { return keepText(String(v == null ? '' : v).replace(/\r?\n/g, ' ')); }   // 이름처럼 한 줄 칸: 붙여 넣은 줄바꿈만 공백으로, 나머지 공백은 그대로
function keyHint(h) { return SJ && TOUCH ? h.replace(/\s*<span class="mut">[^<]*(?:Ctrl|Alt\+|Delete)[^<]*<\/span>/g, '') : h; }   // 손가락 기기의 메뉴엔 단축키 글을 안 씀(폰에서는 못 누름, 검사 F108)
function appHtml() { return !mode ? loginHtml() : headerHtml() + barsHtml() + boardHtml() + keyHint((ui.menu ? menuHtml() : '') + (ui.pop ? popHtml() : '')) + (ui.modal ? modalHtml() : ''); }
var lastHtml = '';
/* 시간이 흘러서 다시 그릴 때: 쓰는 중이면 미루고, 바뀐 게 없으면 화면을 건드리지 않음 */
function later() { if (typing()) pendingRender = true; else if (appHtml() !== lastHtml) keepRender(); }

/* ───────── 머리줄 ───────── */
function syncHtml() {
  if (mode === 'local') return '<button class="sync off" data-a="' + (SJ ? 'noop' : 'menu') + '" title="로그인하면 구글 드라이브에도 저장돼"><i></i>이 PC에만 저장</button>';
  var st = SY.state, cls = st === 'ok' ? '' : st === 'err' || st === 'auth' || st === 'noapi' ? 'err' : 'wait';
  var tx = st === 'ok' ? '저장됨 ' + fmtHM(SY.at) : st === 'busy' ? '저장 중' : st === 'auth' ? '구글 연결 끊김' : st === 'noapi' ? '드라이브 저장 꺼짐' : st === 'err' ? '저장 문제' : (syncInfo.dirty ? '저장 대기' : '확인 중');
  return '<button class="sync ' + cls + '" data-a="' + (SJ ? 'noop' : 'menu') + '" title="' + esc(SY.msg || auth.email || '') + '"><i></i>' + tx + '</button>';
}
/* 수주 150: 화면 색 3가지(사용자 "다른 색은 없지.."), 이 기기에 기억. css/69-tone.css */
var SJ_THEMES = [['cool', '청회색', '#cdd2da'], ['warm', '따뜻한 회색', '#d5d1ca'], ['sage', '녹회색', '#cbd4ce']];
function sjTheme() { var v = lsGet('hc_sjtheme', 'cool'); return /^(cool|warm|sage)$/.test(v) ? v : 'cool'; }
/* 수주 153: 디자인 체계(Ant · 97-ant.css) 하나로 통일 → 화면 색 고르기 뺌(data-sjt 안 붙임, 메뉴에서도 뺌) */
var ctabsOn = null;
function ctabsShow(root) {
  var ct = root.querySelector('.ctabs'), on = ct && ct.querySelector('.ctab[aria-selected="true"]'); if (!on) return;
  var k = on.getAttribute('data-tab') || on.className, first = ctabsOn === null; if (k === ctabsOn) return; ctabsOn = k;
  if (ct.scrollWidth <= ct.clientWidth + 1) return;
  var a = ct.getBoundingClientRect(), b = on.getBoundingClientRect(), g = ct.querySelector('.cgear'), gw = g ? g.getBoundingClientRect().width + 14 : 0;
  if (b.left < a.left + 8) ct.scrollLeft += b.left - a.left - 12; else if (b.right > a.right - gw) ct.scrollLeft += b.right - (a.right - gw) + 4;
}
function sjTools() {   // 수주 149: 탭 줄 오른쪽 끝 = 설정(톱니바퀴, 예전 '더보기') 하나만(사용자 "더보기만 설정 톱니바퀴로 바꿔서 살려"). 저장 상태 · 배율은 설정 안. 저장 문제면 톱니에 빨간 점
  var st = SY.state, bad = mode !== 'local' && (st === 'err' || st === 'auth' || st === 'noapi');
  return '<button type="button" class="btn cgear' + (bad ? ' bad' : '') + '" data-a="menu" aria-label="설정" title="설정' + (bad ? ' (저장 문제)' : '') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.6-2-3.4-2.4 1a7.4 7.4 0 0 0-2.6-1.5L14 2.5h-4l-.4 2.5A7.4 7.4 0 0 0 7 6.5l-2.4-1-2 3.4 2 1.6a7.6 7.6 0 0 0 0 3l-2 1.6 2 3.4 2.4-1a7.4 7.4 0 0 0 2.6 1.5l.4 2.5h4l.4-2.5a7.4 7.4 0 0 0 2.6-1.5l2.4 1 2-3.4z"/></svg></button>';
}
function paintSync() { var el = document.getElementById('sync'); if (el) el.innerHTML = syncHtml(); }
/* 수주 앱 그림(12/20 새로): 남보라 바탕 + 할 일 세 줄, 맨 위 = 지금 할 일 주황 점 (아이콘 파일은 dev/icons.js가 같은 그림으로 만듦) */
var LOGO = SJ ? '<svg class="logo" viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="112" fill="#3730AA"/><circle cx="138" cy="164" r="36" fill="#FF7A45"/><rect x="206" y="140" width="204" height="48" rx="24" fill="#fff"/><circle cx="138" cy="256" r="27" fill="none" stroke="#fff" stroke-width="14" opacity=".78"/><rect x="206" y="232" width="158" height="48" rx="24" fill="#fff" opacity=".78"/><circle cx="138" cy="348" r="27" fill="none" stroke="#fff" stroke-width="14" opacity=".5"/><rect x="206" y="324" width="112" height="48" rx="24" fill="#fff" opacity=".5"/></svg>'
  : '<svg class="logo" viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="112" fill="#16115E"/><circle cx="150" cy="176" r="54" fill="#fff"/><circle cx="362" cy="336" r="54" fill="#FF653F"/><path d="M204 176 C270 176 270 336 276 336" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round"/><path d="M244 300 L284 336 L244 372" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function headerHtml() {
  if (SJ) return '';   // 수주 149: 맨 위 띠 없앰(12/21 사용자 "이것도 다 없애 · 공간 최대한 활용 · 수주보드랑 목록펼치기는 없어도 돼") → 저장 상태 · 배율 · 설정(톱니) = 탭 줄 오른쪽 끝(sjTools)
  var n = new Date(now());
  return '<header class="hd"><button class="home" data-a="home" title="처음 화면으로" aria-label="승훈스 진행사항, 처음 화면으로">' + LOGO + '<h1>승훈스 진행사항</h1></button>' + (SJ ? railTogHtml() : '') +
    '<div class="hr"><span id="sync">' + syncHtml() + '</span>' +
    zoomCtl() + '<button class="btn' + (verNew() ? ' hasnew' : '') + '" data-a="menu" aria-label="더보기" title="더보기">더보기</button></div></header>';
}
function barsHtml() {
  var h = '';
  if (saveFail) h += '<div class="bar red"><strong>이 PC에 저장을 못 했어.</strong><span>브라우저 저장 공간이 꽉 찼거나 막혀 있어. 지금 바로 내보내기로 파일을 받아 둬.</span><button class="btn sp" data-a="export">내보내기</button></div>';
  if (docBad) h += '<div class="bar red"><strong>이 PC에 저장된 자료를 못 읽었어.</strong><span>' + (mode === 'google' ? '구글 드라이브에 있는 자료로 다시 채워. ' : '파일로 내보내 둔 것이 있으면 가져오기로 되살릴 수 있어. ') + '못 읽은 원본은 지우지 않고 따로 남겨 뒀어.</span><button class="btn sp" data-a="badGet">원본 받기</button><button class="btn" data-a="badOff">닫기</button></div>';
  if (mode === 'google' && SY.state === 'auth') h += '<div class="bar"><strong>구글 연결이 끊겼어.</strong><span>' + (auth.fail === 'scope' ? '드라이브 저장 권한이 빠져 있어. 다시 로그인할 때 체크해 줘.' : '쓰던 내용은 이 PC에 그대로 있어. 다시 로그인하면 드라이브에도 저장돼.') + '</span><button class="btn sp" data-a="relogin">다시 로그인</button></div>';
  if (mode === 'google' && SY.state === 'noapi') h += '<div class="bar"><strong>구글 드라이브 저장이 아직 꺼져 있어.</strong><span>구글 설정에서 Google Drive API를 켜야 해. 그때까지는 이 PC에만 저장돼.</span><button class="btn sp" data-a="syncRetry">다시 해보기</button></div>';
  if (mode === 'google' && SY.state === 'err') h += '<div class="bar red"><strong>' + esc(SY.msg) + '</strong><span>쓰던 내용은 이 PC에 그대로 있어.</span><button class="btn sp" data-a="syncRetry">다시 해보기</button></div>';
  return h;
}
function menuHtml() {
  var ex = meta().lastExport;
  return '<div class="menu' + (SJ ? ' sjmenu' : '') + '" data-stop="1">' + (SJ ? '<div class="mi mtop"><span id="sync">' + syncHtml() + '</span>' + zoomCtl() + '</div><hr>' : '') + (verNew() ? '<button data-a="verGo">새 버전으로 바꾸기</button><hr>' : '') +
    (mode === 'google' ? '<div class="mi">' + esc(auth.email || '') + ' 로 로그인함</div>' : '<div class="mi">로그인 없이 이 PC에만 저장 중</div>') +
    (mode === 'local' ? '<button data-a="login">구글로 로그인해서 드라이브에도 저장</button>' : '') +
    '<hr>' +
    '<button data-a="caseNew">PO 추가</button>' +
    '<button data-a="coNew">업체 추가</button>' +
    '<button data-a="people">사람 목록</button>' +
    '<button data-a="companies">업체 관리</button>' +
    '<hr><button data-a="export">파일로 내보내기 <span class="mut">' + (ex ? '마지막 ' + fmtMD(ex) : '내보낸 적 없음') + '</span></button>' +
    '<button data-a="import">파일에서 가져오기</button>' +
    '<button data-a="install">앱으로 설치 <span class="mut">주소창 없이 열기</span></button>' + pcvMenu() +
    (mode === 'google' ? '<hr><button data-a="syncRetry">지금 드라이브와 맞추기</button><button data-a="logout">로그아웃</button>' : '') +
    '<hr><div class="mi"><a href="privacy.html" target="_blank" rel="noopener">개인정보 처리방침</a> · <a href="terms.html" target="_blank" rel="noopener">이용약관</a> · 문의 ' + esc(CFG.contact || '') + '<br>버전 ' + esc(CFG.build) + (RD ? ' · 새 디자인 r' + esc(CFG.rd) : '') + '</div></div>';
}
function loginHtml() {
  var err = ui.loginErr ? '<div class="chip red err">' + esc(ui.loginErr) + '</div>' : '';
  return '<div class="login"><div class="bx"><h1>' + LOGO + '승훈스 진행사항</h1>' +
    '<p class="mut">업체별 PO마다 내 차례와 회신 대기를 한 화면에서 챙기는 판이야.</p>' + err +
    '<button class="btn pri" data-a="login">구글로 로그인</button>' +
    '<p class="tip">구글 로그인은 자료 백업용이야. 자료는 네 구글 드라이브의 숨은 앱 폴더와 이 브라우저에만 저장되고, 비밀번호는 받지 않아.</p>' +
    '<p class="tip">처음 로그인할 때 \'확인되지 않은 앱\' 화면이 나오면 고급 → 이동을 누르면 돼. 구글 심사를 안 받은 개인 앱이라 나오는 화면이야.</p>' +
    '<button class="btn" data-a="localMode">로그인 없이 이 PC에만 저장</button>' +
    '<p class="tip"><a href="privacy.html" target="_blank" rel="noopener">개인정보 처리방침</a> · <a href="terms.html" target="_blank" rel="noopener">이용약관</a> · 문의 ' + esc(CFG.contact || '') + '</p></div></div>';
}

/* ───────── 알림 띠 ───────── */
var toastTimer = 0;
function toast(msg, canUndo) {
  return;   // 사용자 규칙(빌드 35~): 아래 알림은 띄우지 않음. 되돌리기는 Ctrl+Z
  var el = document.getElementById('toast');
  el.innerHTML = '<div class="toast" role="status"><span>' + esc(msg) + '</span>' + (canUndo ? '<button data-a="undo">되돌리기</button>' : '') + '</div>';
  clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.innerHTML = ''; }, canUndo ? 7000 : 3500);
}

/* ───────── 누름·입력 처리 ───────── */
var ACT = {}, CHG = {}, ENT = {};
function closeFloat() { var had = ui.menu || ui.pop; ui.menu = false; ui.pop = null; return had; }
/* 빈 채로 만든 새 줄을 글 없이 두고 나가면 그 빈 줄만 없앰 */
function dropBlankEdit() { var it = IX.item[ui.editItem], el = document.querySelector('[data-fk="tedit"]'); if (!it || it.text || it.bl || (el && el.value.trim())) return false; ui.editItem = ''; change(function () { removeLine(it, true); }); return true; }
document.addEventListener('click', function (e) {
  var t = e.target;
  if (window.__lpAt && Date.now() - window.__lpAt < 450) { e.preventDefault(); e.stopPropagation(); return; }   // 길게 누른 뒤 따라오는 클릭은 무시
  if (ui.menu || ui.pop) { if (!t.closest('.menu,.pop,.factin,.comemoin') && !t.closest('[data-a="menu"],[data-a="stepPop"],[data-a="logPop"],[data-a="efOpen"],[data-a="factOpen"],[data-a="newCaseOpen"],[data-a="coMemo"],#toast,#udbar')) { var cm = SJ && ui.pop && ui.pop.type === 'coMemo' && t.closest('[data-a]') || SJ && t.closest('.ctabs .ctab[data-a]:not([aria-selected="true"])'); closeFloat(); if (!cm) { render(); return; } } }   // 업체 메모 칸은 줄 안에 펼친 칸이라, 다른 단추를 누르면 닫으면서 그 단추도 눌림(검사 F023). 위 탭도 한 번에(F026)
  var wasEdit = false;
  if (ui.waitPick && !t.closest('.lwait')) { ui.waitPick = ''; if (!t.closest('[data-a]')) { render(); return; } }
  if (ui.mailIt && !t.closest('.mbox,.lmail')) { ui.mailIt = ''; if (!t.closest('[data-a]')) { render(); return; } }
  if ((ui.pPick || ui.howPick) && !t.closest('.pbox,.pw')) { ui.pPick = ''; ui.howPick = ''; if (!t.closest('[data-a]')) { render(); return; } }
  if (ui.coAdd && !t.closest('.coadd2')) { var ci = document.querySelector('.coinp'); if (ci && ci.value.trim()) { ENT.coAddSave(ci); return; } ui.coAdd = false; if (!t.closest('[data-a]')) { render(); return; } }
  if (ui.editCase && !t.closest('.cedit')) { ui.editCase = ''; wasEdit = true; if (!t.closest('[data-a]')) { render(); return; } }
  if (ui.editItem && !t.closest('.tedit') && !t.closest('input[type=checkbox]') && dropBlankEdit()) return;   // 빌드 72 (사용자: 체크와 칸 만들기는 별개): 체크 칸을 눌렀을 땐 막 만든 빈 줄도 안 없앰
  if (ui.editItem && !t.closest('.tedit')) { ui.editItem = ''; wasEdit = true; if (!t.closest('[data-a]')) { render(); return; } }
  /* 빈 새 줄 쓰는 칸(하위 항목 · 새 줄)이 열린 채 다른 데를 누르면 그 칸은 사라짐. 글이 있으면 위 공통 규칙대로 저장되고 닫힘 */
  if (ui.add && !t.closest('.add,.subadd')) { var ab = document.querySelector('[data-fk="add"]'); if (!ab || !ab.value.trim()) { ui.add = null; if (!t.closest('[data-a]')) { render(); return; } } }
  if (ui.linkFrom && !t.closest('.ln.ltgt,.lnew,.linkbar')) { e.preventDefault(); e.stopPropagation(); ui.linkFrom = ''; render(); return; }   // 연결 모드: 점 말고 다른 데 누르면 바로 끝
  /* 12/17 (사용자: "칠해졌다가도 클릭 한 번 하면 커서로 돌아와야"): 쓰고 있는 칸 안을 누르면 앱은 아무것도 안 함.
   * 바깥 칸(data-a)의 동작이 화면을 다시 그리면 골라 둔 글이 그대로 다시 칠해져 커서가 안 찍혔음 */
  if (!wasEdit && t === document.activeElement && (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && t.type !== 'checkbox'))) return;
  var el = t.closest('[data-a]');
  if (!el) { if (blankHit(t)) clearSel(); return; }   // 빈 자리(판 안·밖 어디든) → 고른 줄 풀기
  if (el.classList.contains('crow') && el.getAttribute('data-a') === 'select') { if (blankHit(t, true)) clearSel(); return; }   // 줄의 빈 자리는 고르지 않고 풀기만 (고르기는 이름을 눌러서)
  if (el.__gone || scrOld && el !== ptrHeld && rowBox(el)) { e.preventDefault(); render(); return; }   // 누르려던 줄이 없어졌거나, 줄이 밀렸는데 화면은 아직 옛것(21-merge.js)
  if (ui.pop && el.closest('.pop')) { var pi0 = JSON.stringify([ui.pop.i, ui.pop.k, ui.pop.r, ui.pop.c, ui.pop.l]); if (!popPin() || JSON.stringify([ui.pop.i, ui.pop.k, ui.pop.r, ui.pop.c, ui.pop.l]) !== pi0) { ui.pop = null; render(); return; } }   // 화면이 아직 옛것인데 줄이 밀렸으면 누르지 않은 것으로(검사 F351)
  var fn = ACT[el.getAttribute('data-a')];
  if (fn) { if (el.tagName === 'A') e.preventDefault(); fn(el, e); }
  if (wasEdit && document.querySelector('.tedit,.cedit')) render();   // 다른 곳을 누르면 고치던 칸은 그대로 확정되고 닫힘
});
document.addEventListener('change', function (e) {
  var el = e.target.closest('[data-c]'); if (!el) return;
  /* 글 칸이 화면에서 빠지는 순간 브라우저가 그 칸에 change 를 한 번 쏨. Esc 직후 다시 그리는 중에 온 것은 사람이 확정한 게 아님
   * (Esc 로 버린 글이 저장되던 원인). Enter 로 닫히는 칸 가운데는 이 change 로 저장하는 것이 있어 Esc 때만 막음 */
  if (Date.now() - escAt < 300 && rendering && (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT' && el.type !== 'checkbox' && el.type !== 'radio')) return;
  if (el.__lost) { goneKeep(el); return; }
  var fn = !el.__gone && CHG[el.getAttribute('data-c')]; if (fn) fn(el, e);   // __gone = 다른 창에서 그 줄을 지움 → 친 글을 옆줄에 안 씀
});
function setPath(path, v) { var p = path.split('.'), o = ui; for (var i = 0; i < p.length - 1; i++) { o = o[p[i]]; if (o == null) return; } o[p[p.length - 1]] = v; }
document.addEventListener('input', function (e) {
  lastKey = Date.now(); e.target.__ty = 1;
  var el = e.target, m = el.getAttribute && el.getAttribute('data-m');
  if (el.classList && el.classList.contains('autoh')) autoH(el);
  if (m) setPath(m, el.type === 'checkbox' ? el.checked : el.value);
  var oi = el.getAttribute && el.getAttribute('data-i'); if (oi && ACT[oi]) ACT[oi](el, e);
});
/* 한글: 마지막 글자를 조합하는 중에 Enter를 치면 브라우저가 그 Enter를 '조합 확정'으로만 넘겨줘(keyCode 229).
 * 그래서 조합이 끝나는 순간에 저장을 대신 실행함. (사파리는 순서가 반대: 조합 끝 → Enter 229) */
/* 앱 전체 규칙: 입력칸에 쓰다가 다른 곳을 누르면(또는 Tab · 창 전환) 그대로 저장 = Enter와 같음. Esc만 취소.
 * 누르는 중에 바로 저장하면 화면이 다시 그려져 누른 단추가 사라지므로, 클릭이 끝난 다음에 저장함. 창(대화상자) 안 칸과 사람 찾기 칸은 제외 */
var pendingCommit = null, escAt = 0, ptrDown = false, ptrRender = false;
function ptrFlush() { if (ptrRender && !ptrDown) render(); }
document.addEventListener('mousedown', function (e) { if (e.button === 0) { ptrDown = true; ptrEl = e.target; ptrHeld = null; } }, true);
document.addEventListener('mouseup', function () { ptrDown = false; setTimeout(function () { commitPending(); ptrFlush(); }, 0); }, true);
/* 창 밖에서 단추를 놓아 mouseup을 못 받은 경우: 단추가 안 눌린 채 움직이거나 창이 초점을 잃으면 풀어 줌 (그리기가 계속 미뤄지지 않게) */
document.addEventListener('mousemove', function (e) { if (ptrDown && !(e.buttons & 1)) { ptrDown = false; ptrFlush(); } }, true);
window.addEventListener('blur', function () { if (ptrDown) { ptrDown = false; setTimeout(ptrFlush, 0); } });
document.addEventListener('focusout', function (e) {
  var el = e.target;
  if (rendering || Date.now() - escAt < 300 || !el.matches || !el.matches('input[data-e],textarea[data-e]')) return;
  if (el.closest('.dlg,.pbox,.mbox') || !(el.value || '').trim()) return;
  var box = el.closest('.add,.pop'); if (box && e.relatedTarget && box.contains(e.relatedTarget)) return;
  pendingCommit = el;
  if (!ptrDown) setTimeout(commitPending, 0);
});
function commitPending() {
  var el = pendingCommit; pendingCommit = null; if (el && el.__lost) goneKeep(el); if (!el || el.__gone) return;
  if (document.contains(el) && document.activeElement === el) return;   // 다시 그 칸으로 돌아옴
  var en = el.getAttribute('data-e'), m = el.getAttribute('data-m'); if (!ENT[en]) return;
  if (m) setPath(m, el.value);
  if (en === 'apFEnter' && untouched(el) && !ui.pohOwn) { if (pendingRender) render(); return; }   // 안 친 칸은 저장하지 않음
  window.__noFocus = true; try { ENT[en](el); } finally { window.__noFocus = false; ui.focus = ''; }
}
var imeEnter = null, imeTimer = 0, imeFire = 0, compEndAt = 0, entAt = 0;
function fireEnter(el, e) {
  if (el && el.__lost) goneKeep(el);
  if (!el || el.__gone || !document.contains(el)) return;
  var en = el.getAttribute('data-e'), m = el.getAttribute('data-m');
  if (!en || !ENT[en]) return;
  if (m) setPath(m, el.value);
  ENT[en](el, e);
}
document.addEventListener('compositionstart', function () { composing = true; });
document.addEventListener('compositionend', function (e) {
  composing = false; compEndAt = Date.now();
  var el = imeEnter; imeEnter = null; clearTimeout(imeTimer);
  if (el && el === e.target) imeFire = setTimeout(function () { entAt = Date.now(); fireEnter(el); }, 0);
});
document.addEventListener('keydown', function (e) {
  lastKey = Date.now();
  var el = e.target;
  if (e.key === 'Enter' && el.classList && (el.classList.contains('bin') || el.classList.contains('rin') || el.classList.contains('fin'))) { e.preventDefault(); if (el.classList.contains('rin')) rinEnter(el); else el.blur(); return; }
  if (e.key === 'Escape' && el.classList && (el.classList.contains('bin') || el.classList.contains('fin'))) { el.value = el.defaultValue; escAt = Date.now(); el.blur(); return; }
  if (e.key === 'Escape' && ui.railEdit) { escAt = Date.now(); if (el.setAttribute) el.setAttribute('data-esc', '1'); var rnc = ui.railEdit.k === 'case' && IX.cs[ui.railEdit.id]; ui.railEdit = null; if (rnc && dropNewCase(rnc)) return; render(); return; }
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && el.classList && el.classList.contains('bmemo') && !el.closest('.comemoin')) { e.preventDefault(); el.blur(); return; }
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && el.closest && el.closest('.pop,.factin,.comemoin')) {   // 메모: Ctrl+Enter = 저장하고 닫기
    e.preventDefault();
    var fe = el.getAttribute && el.getAttribute('data-e'); if (fe && ENT[fe] && (el.value || '').trim()) ENT[fe](el);
    closeFloat(); render(); return;
  }
  if (e.key === 'Escape') {
    escAt = Date.now(); pendingCommit = null;
    if (ui.editItem) { if (dropBlankEdit()) return; ui.editItem = ''; render(); return; }
    if (ui.editCase) { var ec = IX.cs[ui.editCase]; ui.editCase = ''; if (dropNewCase(ec)) return; render(); return; }
    if (ui.coAdd) { ui.coAdd = false; render(); return; }
    if (ui.pPick || ui.howPick) { ui.pPick = ''; ui.howPick = ''; render(); return; }
    if (ui.mailIt) { ui.mailIt = ''; render(); return; }
    if (ui.waitPick) { ui.waitPick = ''; render(); return; }
    if (ui.linkFrom) { ui.linkFrom = ''; render(); return; }
    if (ui.pop && ui.pop.menu) { delete ui.pop.menu; render(); return; }   // 창 위 작은 메뉴(Set-up 상세일정 창 안 느낌표 메뉴)만 먼저
    if (closeFloat()) { render(); return; }
    if (ui.modal) { if (ui.modal.type !== 'tpl' && ui.modal.type !== 'mail') { ui.modal = null; render(); } return; }
    if (ui.add) { ui.add = null; render(); return; }
    if (ui.sel && !(el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) { ui.sel = ''; ui.openItem = ''; ui.drawer = false; saveUi(); render(); return; }
    if (el && el.blur) el.blur();
    return;
  }
  // Ctrl+Z 되돌리기 · Ctrl+Y(또는 Ctrl+Shift+Z) 다시 하기. 글 쓰는 칸 안에서는 브라우저 기본(글자 되돌리기)
  var k = (e.key || '').toLowerCase();
  if ((e.ctrlKey || e.metaKey) && !e.altKey && (k === 'z' || k === 'y') && mode && (!ui.modal || ui.modal.type === 'people')) {   // 사람 목록 창은 누르는 대로 자료가 바뀌므로 연 채로도(검사 F356)
    var tg = el && el.tagName;
    var ebl = SJ && tg === 'TEXTAREA' && el.classList.contains('tedit') && !el.value && k === 'z' && !e.shiftKey && IX.item[ui.editItem]; ebl = ebl && ebl.bl && !ebl.text;   // "같은 계층" 단추로 막 만든 빈 줄에 커서가 있을 때 = 그 줄 만든 것부터 되돌림(수주 159)
    var mz = SJ && !ebl && !e.isComposing && notTyped(el);   // 들어가 있기만 한 칸(아직 안 친 칸 · 친 것을 다 되돌린 칸) = 앱 되돌리기. 칸 종류를 안 가림(검사 F072 F213 F270 F356: 할 일 글 · 모델 · 단가 · 출하일 · 작성일 달력에서는 말없이 안 먹었음)
    if (mz) { var mf = el.getAttribute('data-fk'), te = el.classList.contains('tedit'); if (el === pohEd) pohEd = null; if (te) ui.editItem = ''; el.blur(); if (el.classList.contains('apdpk')) el.remove(); el = null; ui.focus = te ? '' : mf || ''; tg = ''; }
    if (!ebl && (tg === 'INPUT' && el.type !== 'checkbox' || tg === 'TEXTAREA') && !(el.classList && el.classList.contains('pnav'))) return;   // 엑셀식 "고른 상태" 칸(pnav, 글 안 치는 중)에선 앱 되돌리기(사용자 12/19 "+ 누르자마자 Ctrl+Z 안 되잖아")
    e.preventDefault(); if (ebl) { ui.editItem = ''; ui.focus = ''; }
    var isRedo = k === 'y' || e.shiftKey; if (ui.menu || ui.pop && !/^(own|agmgr|prc|sud)$/.test(ui.pop.type) && popMenuEl()) closeFloat();   // 우클릭 메뉴가 떠 있으면 닫음(되돌리며 줄이 밀림, 검사 F351)
    if (isRedo ? redo() : undo()) { render(); var tt = document.getElementById('toast'); if (tt) tt.innerHTML = ''; udSync(); }   // 사용자: 단축키 땐 아무 알림도 띄우지 말 것(떠 있는 뒤로 · 앞으로는 상태만 맞춤)
    return;
  }
  var isEnter = e.key === 'Enter' || e.code === 'Enter' || e.code === 'NumpadEnter';
  if (!isEnter) { imeEnter = null; return; }
  if (!el.getAttribute || !el.getAttribute('data-e')) return;
  if ((e.shiftKey || e.altKey) && el.hasAttribute('data-nl')) {   // data-nl 칸: Shift+Enter · Alt+Enter = 같은 칸 안 줄바꿈 (Enter는 저장)
    imeEnter = null;
    if (e.altKey && !e.isComposing) { e.preventDefault(); el.setRangeText('\n', el.selectionStart, el.selectionEnd, 'end'); el.dispatchEvent(new Event('input', { bubbles: true })); }   // 브라우저는 Alt+Enter로 줄을 안 넣어 줌
    return;
  }
  if (e.isComposing || e.keyCode === 229) {
    if (!e.isComposing && Date.now() - compEndAt < 120) { e.preventDefault(); compEndAt = 0; fireEnter(el, e); return; }   // 조합이 방금 끝난 뒤 온 Enter
    imeEnter = el; clearTimeout(imeTimer); imeTimer = setTimeout(function () { imeEnter = null; }, 700); return;   // 조합이 끝나면 compositionend 에서 저장
  }
  e.preventDefault(); clearTimeout(imeFire);   // 조합 끝 뒤에 진짜 Enter가 한 번 더 오는 브라우저: 이쪽에서 한 번만
  if (Date.now() - entAt < 120) return;   // 조합 확정으로 이미 저장한 바로 그 Enter
  fireEnter(el, e);
});
document.addEventListener('focusout', function () { if (pendingRender) setTimeout(function () { if (pendingRender && !typing()) render(); }, 50); });
/* 고르는 단추를 눌러도 쓰던 칸의 커서가 안 빠지게 */
document.addEventListener('mousedown', function (e) { if (e.target.closest && e.target.closest('[data-keep]')) e.preventDefault(); });

ACT.tab = function (el) { ui.tab = el.getAttribute('data-v'); ui.add = null; closeFloat(); saveUi(); render(); };
ACT.menu = function () { ui.pop = null; ui.menu = !ui.menu; render(); };
ACT.undo = function () { undo(); document.getElementById('toast').innerHTML = ''; render(); };
ACT.export = function () { closeFloat(); exportFile(); };
ACT.badGet = function () { var t = ''; try { t = localStorage.getItem(docBad) || ''; } catch (e) {} if (t) fileDown('못읽은자료-' + ymd(now()).replace(/-/g, '') + '.json', t); };
ACT.badOff = function () { docBad = ''; render(); };
ACT.login = function () { if (!CFG.clientId) { ui.loginErr = '로그인 설정이 아직 없어.'; render(); return; } login(); };
ACT.relogin = function () { relogin(); };
ACT.localMode = function () { mode = 'local'; lsSet('hc_mode', mode); loadLocal(); render(); };
ACT.logout = function () { closeFloat(); ui.modal = { type: 'confirm', title: '로그아웃할까?', body: syncInfo.dirty ? '아직 드라이브에 못 올린 내용이 있어서 이 PC의 사본은 남겨 둘게. 다시 로그인하면 이어서 올라가.' : '이 PC에 있던 사본은 지워. 자료는 구글 드라이브에 그대로 있어서 다시 로그인하면 나와.', ok: '로그아웃', act: 'doLogout' }; render(); };
ACT.doLogout = function () { ui.modal = null; logout(); };
ACT.syncRetry = function () { closeFloat(); backoff = 0; auth.fail = auth.fail === 'scope' ? auth.fail : ''; if (SY.state === 'noapi' || SY.state === 'err') SY.state = 'wait'; lsSet('hc_silent_at', 0); syncNow(); render(); };
ACT.closeModal = function () { ui.modal = null; render(); };
ACT.ovClick = function (el, e) { if (e.target === el && ui.modal && ui.modal.type !== 'tpl' && ui.modal.type !== 'mail') { ui.modal = null; render(); } };
/* 빈 자리 = 단추·입력칸·글자 줄이 아닌 곳. 전체 판일 때만 (건 작업판은 고른 건을 보는 화면이라 안 풂) */
function blankHit(t, inRow) { return !!(ui.sel && ui.tab === 'board' && !ui.modal && !t.closest('input,textarea,select,a,button,label,.menu,.pop,.modal,#toast,#upd') && (inRow || !t.closest('[data-a]'))); }
function clearSel() { ui.sel = ''; ui.openItem = ''; ui.drawer = false; ui.add = null; saveUi(); render(); }
ACT.select = function (el) { var id = el.getAttribute('data-id'); if (ui.sel === id && !ui.editCase) { clearSel(); return; } selectCase(id); };
function selectCase(id, keepItem, noDrawer) {
  ui.drawer = !noDrawer;
  if (ui.sel !== id) { ui.showDone = false; ui.selStep = ''; ui.logAdd.text = ''; if (!keepItem) ui.openItem = ''; }
  ui.sel = id; saveUi(); render();
}

/* 앱으로 설치: 크롬·엣지는 설치 창을 바로 띄우고, 안 되면 방법을 알려줌 */
var bip = null;
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); bip = e; });
ACT.install = function () {
  ui.menu = false;
  var say = function (t, L) { ui.modal = { type: 'info', title: t, lines: L }; render(); };   // 알림 띠(toast)는 안 뜨므로 창으로(검사 F141: 아이패드에서 눌러도 아무 일이 없었음)
  if (window.matchMedia && matchMedia('(display-mode: standalone)').matches || navigator.standalone) { say('이미 앱으로 열려 있어', ['지금 이 화면이 주소창 없는 앱 화면이야.']); return; }
  if (bip) { var e = bip; bip = null; render(); e.prompt(); return; }
  var ua = navigator.userAgent, ios = /iPhone|iPad/i.test(ua) || /Macintosh/i.test(ua) && navigator.maxTouchPoints > 1;   // 아이패드 사파리는 스스로를 맥이라고 함
  say('앱으로 설치하는 법', ios ? ['1. 사파리 주소창 옆 공유 단추(네모에서 위로 나가는 화살표)를 눌러.', '2. "홈 화면에 추가"를 골라.', '3. 홈 화면에 생긴 아이콘으로 열면 주소창 없이 열려.'] :
    /SamsungBrowser/i.test(ua) ? ['1. 아래 ≡ 메뉴를 눌러.', '2. "현재 페이지 추가" → "홈 화면"을 골라.'] :
    /Android/i.test(ua) ? ['1. 크롬 오른쪽 위 ⋮ 를 눌러.', '2. "홈 화면에 추가" → "설치"를 골라.'] :
    ['크롬: 오른쪽 위 ⋮ → "전송, 저장, 공유" → "페이지를 앱으로 설치"', '엣지: 오른쪽 위 … → "앱" → "이 사이트를 앱으로 설치"']);
};

/* 이름(로고)을 누르면 처음 화면: 전체 판, 고른 건·펼친 칸·연결 모드·쓰기 칸 모두 닫음 */
ACT.home = function () {
  closeFloat(); ui.tab = 'board'; ui.co = ''; ui.sel = ''; ui.openItem = ''; ui.drawer = false; ui.add = null; ui.linkFrom = ''; ui.modal = null; ui.sideTab = 'items';
  saveUi(); render();
  var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0; window.scrollTo(0, 0);
};

/* 화면 배율: 0 = 자동(넓은 화면일수록 작게), 나머지는 고른 값 */
/* 빌드 67: 자동 = 늘 100% (본문 11pt 그대로. 넓은 모니터는 글을 줄이는 대신 판이 넓어짐). 크게(110 · 125 · 150%)도 고를 수 있음 */
var ZOOMS = [1.5, 1.25, 1.1, 1, 0.9, 0.8, 0.75, 0.67];
function autoZoom() { return 1; }
function curZoom() { return winW() <= 900 ? 1 : (ui.zoom || autoZoom()); }
function applyZoom() { var z = curZoom(), d = document.documentElement; if (String(d.style.zoom || '1') !== String(z)) { d.style.zoom = z === 1 ? '' : z; d.style.setProperty('--zm', z); } window.ZM = z; }   // --zm = 화면 배율(뜨는 메뉴 최대 높이 계산용)
function zoomCtl() {
  if (winW() <= 900) return '';
  var z = curZoom();
  return '<span class="zm" title="화면 배율 (작게 하면 한 화면에 더 많이 보임)"><button class="btn" data-a="zoomStep" data-d="1" aria-label="작게">' + ICO.minus + '</button><button class="btn zv" data-a="zoomAuto" title="자동으로 되돌리기">' + Math.round(z * 100) + '%' + (ui.zoom ? '' : ' 자동') + '</button><button class="btn" data-a="zoomStep" data-d="-1" aria-label="크게">' + ICO.plus + '</button></span>';
}
ACT.zoomStep = function (el) { var z = curZoom(), d = +el.getAttribute('data-d'), i = 0; ZOOMS.forEach(function (v, k) { if (Math.abs(v - z) < Math.abs(ZOOMS[i] - z)) i = k; }); i = Math.max(0, Math.min(ZOOMS.length - 1, i + d)); ui.zoom = ZOOMS[i]; saveUi(); applyZoom(); render(); };
ACT.zoomAuto = function () { ui.zoom = 0; saveUi(); applyZoom(); render(); };
/* 전체 판을 몇 단으로 나눌지: 넓은 화면(QHD · 4K)은 업체를 2~3단으로 나란히 놓아 한 화면에 더 많이 보이게 */
var COL_MIN = 1320;   // 한 단 = 건 칸 + 고객 답 · 내 차례 · 내부 답 세 칸
function boardCols() {
  return 1;   // 업체를 여러 단으로 나누던 것은 뺌 (왼쪽 목록 + 한 단)
  var w = winW(); if (w <= 1700) return 1;
  var avail = w / curZoom() - 40;   // 오른쪽 창이 없어서 판이 화면 전체 폭을 씀
  return Math.max(1, Math.min(3, Math.floor(avail / COL_MIN)));
}
var lastCols = 0;
window.addEventListener('resize', function () { applyZoom(); if (mode && ui.tab === 'board' && boardCols() !== lastCols) { if (typing()) pendingRender = true; else render(); } });

/* ── 글을 고치는 중 ↑ ↓ = 칸 안에서만(수주 105, 12/20 사용자 "방향키 위 눌렀는데 왜 앞에 칸으로 옮겨짐? 이 텍스트 내에서 제일 앞으로 가야지 HOME버튼처럼") ──
 * 커서가 첫 줄에서 ↑ = 글 맨 앞(Home), 끝 줄에서 ↓ = 글 맨 끝(End). 한 줄 글 = 늘 그 줄. 여러 줄 글 가운데 = 브라우저가 줄 사이로. Shift = 거기까지 고르기.
 * 돌려주는 값: 'move' = 커서를 맨 앞 · 맨 끝으로 옮김(키 막음) / 'in' = 글 안 줄 이동(브라우저에 맡김) / 'edge' = 이미 맨 앞 · 맨 끝.
 * 칸 사이 이동은 고른 칸 상태(엑셀처럼 테만, pnav)에서만. 고른 상태가 없는 칸(스펙 · 업무 분장 · 할 일 줄 등)만 'edge'에서 한 번 더 누르면 옆 칸 */
function txtWrapped(el, at, dir) {   // 칸 폭에서 접힌 줄이 커서 위 · 아래에 더 있는지(커서 자리 높이로 봄)
  if (!el.value || el.tagName !== 'TEXTAREA') return false;
  var C = txtCaretY(el, at); return dir < 0 ? C.y >= C.lh - 2 : C.y + C.lh < el.scrollHeight - C.pad * 2 - 2;
}
function txtCaretY(el, at) {   // 커서가 있는 줄의 자리(안쪽 여백 뒤에서 잰 높이) · 줄 높이
  var cs = getComputedStyle(el), lh = parseFloat(cs.lineHeight) || 20, pad = parseFloat(cs.paddingTop) || 0;
  var m = document.createElement('div');
  m.style.cssText = 'position:absolute;visibility:hidden;white-space:pre-wrap;overflow-wrap:anywhere;word-break:keep-all;box-sizing:border-box;width:' + el.clientWidth + 'px;font:' + cs.font + ';letter-spacing:' + cs.letterSpacing + ';padding:' + cs.padding;
  m.textContent = el.value.slice(0, at); var sp = document.createElement('span'); sp.textContent = '\u200b'; m.appendChild(sp); document.body.appendChild(m);
  var y = sp.offsetTop - pad; document.body.removeChild(m); return { y: y, lh: lh, pad: pad };
}
function txtAtEdge(el, at, up) {   // at 자리가 글의 첫 줄(up) · 끝 줄인지(폭에서 접힌 줄도 셈)
  var v = String(el.value || '');
  return el.tagName !== 'TEXTAREA' || (up ? at === 0 || v.lastIndexOf('\n', at - 1) < 0 && !txtWrapped(el, at, -1) : v.indexOf('\n', at) < 0 && !txtWrapped(el, at, 1));
}
function txtArrow(el, e) {
  var up = e.key === 'ArrowUp'; if (!up && e.key !== 'ArrowDown') return '';
  var s = el.selectionStart, t = el.selectionEnd, v = String(el.value || ''), n = v.length; if (s == null) return 'edge';
  var back = el.selectionDirection === 'backward', head = e.shiftKey ? (back ? s : t) : (up ? s : t);
  if (!txtAtEdge(el, head, up)) return 'in';
  var to = up ? 0 : n; e.preventDefault();
  if (s === to && t === to) return 'edge';
  if (e.shiftKey) { var anc = back ? t : s; el.setSelectionRange(Math.min(anc, to), Math.max(anc, to), to < anc ? 'backward' : 'forward'); }
  else el.setSelectionRange(to, to);
  return 'move';
}

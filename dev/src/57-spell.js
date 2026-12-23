/* ───────── 표기 규칙 (12/19 밤 사용자: 어떤 낱말은 늘 정한 표기로만, 대소문자가 하나라도 다르면 빨간 경고) ─────────
 * 규칙 = 사용자 자료 meta().spell [{w: 바른 표기}] (코드엔 낱말을 안 넣음). 넣는 곳 = 위쪽 탭 "업무 분장" 아래 "표기 규칙" 칸.
 * 검사 = 영문자 경계로 한데 붙은 낱말만(앞뒤가 영문자면 다른 낱말이라 안 봄, 한글 · 숫자 · 기호 옆은 잡음): 대소문자를 빼면 같은데 표기가 다르면
 * 칸에 빨간 테 + (쓰는 중 · 그 칸에 있을 때) 칸 바로 아래 빨간 글 "'alpha'는 소문자입니다!"(소문자 규칙) · "'X'로 적어 주세요"(그 밖).
 * 이미 저장된 글도 같은 빨간 테(그릴 때마다 훑음). 저절로 고치지는 않음, 저장도 막지 않음 */
function spellRules() { var m = meta(); return (Array.isArray(m.spell) ? m.spell : []).map(function (x) { return String(x && x.w || '').trim(); }).filter(Boolean); }
function spellRe(w) { return new RegExp('(^|[^A-Za-z])(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![A-Za-z])', 'gi'); }
function spellHit(v, R) {
  v = String(v || ''); R = R || spellRules(); if (!v || !R.length) return '';
  for (var i = 0; i < R.length; i++) { var re = spellRe(R[i]), m; while ((m = re.exec(v))) { if (m[2] !== R[i]) return R[i]; if (re.lastIndex === m.index) re.lastIndex++; } }
  return '';
}
function spellMsg(w) { return /[a-z]/.test(w) && w === w.toLowerCase() ? "'" + w + "'는 소문자입니다!" : "'" + w + "'로 적어 주세요"; }
var spellCv = null;
function spellWarnFor(el) {   // 빨간 칸에 이유 글, 늘 보임. 쓰는 중 = 칸 바로 밑(12/19 밤 사용자 "경고 문구를 바로 아래에"), 나온 뒤 = 자리가 있으면 칸 안 오른쪽 끝(검사 F062: 표에서 아랫줄 글을 덮었음)
  var n = el.nextElementSibling; if (n && n.classList.contains('spwarn')) n.remove();
  spellGap(el, 0);
  var w = el.classList.contains('spbad') && el.getAttribute('data-spw'); if (!w || !document.contains(el)) return;
  if (RD && (tkpPrint || presOn())) return;   // 경고 글은 쓰는 사람용: 발표 · 종이에서는 뺌(192)
  if (el.classList.contains('tx') && el.closest('.rail')) return;   // 왼쪽 목록 = 물결 밑줄 + 올리면 글(딱지를 띄우면 바로 밑 PO No. 를 덮음)
  var s = document.createElement('span'); s.className = 'spwarn'; s.setAttribute('role', 'note'); s.textContent = spellMsg(w);
  el.insertAdjacentElement('afterend', s);
  var L = el.offsetLeft, T = el.offsetTop + el.offsetHeight + 2;
  var pick = RD && el.tagName === 'SELECT' && !!el.closest('.poh'), arrow = pick ? 18 : 0;   // 고르는 칸도 같은 규칙(192, 검사 F062: 폰에서 고객사 경고가 밑의 End-user 글을 덮었음). 오른쪽 끝 ▾ 자리는 비움
  if ((pick || /^(INPUT|TEXTAREA)$/.test(el.tagName)) && document.activeElement !== el) {
    var cs = getComputedStyle(el), cx = spellCv = spellCv || document.createElement('canvas').getContext('2d'), tw = 0; cx.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    String(pick ? (el.options[el.selectedIndex] || {}).text || '' : el.value).split('\n').forEach(function (x) { tw = Math.max(tw, cx.measureText(x).width); });
    var room = function () { return tw + (parseFloat(cs.paddingLeft) || 0) + s.offsetWidth + 14 + arrow < el.offsetWidth; };
    if (!room()) { s.textContent = '→ ' + w; if (!room()) s.textContent = spellMsg(w); }   // 좁은 칸 = 바른 표기만 짧게
    if (room()) { L += el.offsetWidth - s.offsetWidth - 4 - arrow; T = el.offsetTop + Math.max(0, (Math.min(el.offsetHeight, 32) - s.offsetHeight) / 2); }
    else if (RD && el.closest('.poh') && !el.closest('.pohd') || el.tagName === 'TEXTAREA' && !el.closest('.poh, .ln, .pop, .modal, .mcard')) spellGap(el, s.offsetHeight + 4);   // 두 줄로 꽉 찬 칸(다른 탭의 표): 칸 밑에 자리를 내서 아랫줄 글을 안 덮음(수주 186, 검사 F062)
  }
  s.style.left = L + 'px'; s.style.top = T + 'px';
}
function spellGap(el, h) { if (h) { el.style.marginBottom = h + 'px'; el.setAttribute('data-spg', '1'); } else if (el.getAttribute('data-spg')) { el.style.marginBottom = ''; el.removeAttribute('data-spg'); } }
function spellMark(el, R) {
  var v = el.tagName === 'SELECT' ? (el.options[el.selectedIndex] || {}).text : el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' ? el.value : el.textContent;
  var w = el.classList.contains('spin') ? '' : spellHit(v, R);
  if (w) { el.classList.add('spbad'); el.setAttribute('data-spw', w); if (!el.title || el.getAttribute('data-sptitle')) { el.title = spellMsg(w); el.setAttribute('data-sptitle', '1'); } }
  else if (el.classList.contains('spbad')) { el.classList.remove('spbad'); spellGap(el, 0); el.removeAttribute('data-spw'); if (el.getAttribute('data-sptitle')) { el.removeAttribute('title'); el.removeAttribute('data-sptitle'); } }
  return w;
}
/* 그릴 때마다: 글 칸 · 고르는 칸 · 목록 이름 */
function spellScan(root) {
  var R = spellRules(); if (!R.length && !document.querySelector('.spbad')) return;
  [].forEach.call((root || document).querySelectorAll('input:not([type]),input[type="text"],textarea,select,.rail .ri .tx,.pott'), function (el) { spellMark(el, R); });
  [].forEach.call((root || document).querySelectorAll('.spwarn'), function (x) { var p = x.previousElementSibling; if (!p || !p.classList.contains('spbad')) x.remove(); });
  [].forEach.call((root || document).querySelectorAll('.spbad'), spellWarnFor);
}
if (typeof document !== 'undefined') {
  document.addEventListener('input', function (e) { var el = e.target; if (!el || !/^(INPUT|TEXTAREA)$/.test(el.tagName) || (el.type && !/^(text|search|textarea)$/.test(el.type))) return; spellMark(el); spellWarnFor(el); }, true);
  ['focusin', 'focusout'].forEach(function (t) { document.addEventListener(t, function (e) { var el = e.target; if (el && el.classList && el.classList.contains('spbad')) setTimeout(function () { if (el.isConnected) spellWarnFor(el); }, 0); }); });
   // 수주 108: 글 칸(textarea)도 치는 동안 바로(새 줄 칸을 textarea로 바꾼 뒤 빠지던 것)
}
/* 규칙 칸(업무 분장 탭 아래): 한 줄 = 바른 표기 하나. Enter = 저장 + 다음 줄, 맨 아래 "여기에 입력하세요", 우클릭 삭제하기, Ctrl+Z */
function spellBoxHtml() {
  var L = spellRules();
  return '<section class="mgw spw"><h3 class="sph">표기 규칙 <small>여기 적은 낱말은 앱 어디서든 이 표기 그대로(대소문자가 다르면 빨간 경고)</small></h3><div class="spt" role="list" aria-label="표기 규칙">' +
    L.map(function (w, i) { return '<div class="spr" role="listitem" data-i="' + i + '"><span class="spno" aria-hidden="true">' + (i + 1) + '</span><textarea rows="1" class="spin autoh" data-fk="spell-' + i + '" data-i="' + i + '" data-c="spellSet" data-e="spellEnt" spellcheck="false" autocomplete="off" aria-label="표기 규칙 ' + (i + 1) + '">' + esc(w) + '</textarea></div>'; }).join('') +
    '<div class="spr spnew"><span class="spno z" aria-hidden="true">' + (L.length + 1) + '</span><textarea rows="1" class="spin spnewin autoh" data-fk="spell-new" data-e="spellNew" placeholder="여기에 입력하세요" spellcheck="false" autocomplete="off" aria-label="새 표기 규칙"></textarea></div></div></section>';
}
function spellPut(L) { var m = meta(); m.spell = L.filter(function (w) { return String(w || '').trim(); }).map(function (w) { return { w: String(w).trim() }; }); touch('meta', m); }
function spellSave(el) {
  if (el.__gone) return false;   // 비워서 이미 지운 줄 칸: 화면에서 빠지며 한 번 더 온 저장이 그 자리로 당겨진 아랫줄까지 지우던 것 막음
  var i = +el.getAttribute('data-i'), v = keepLine(el.value).trim(), L = spellRules();
  if (L[i] == null || L[i] === v || (!document.contains(el) && L[i] !== el.defaultValue)) return false;
  if (v) L[i] = v; else { L.splice(i, 1); el.__gone = 1; if (document.activeElement === el) el.blur(); }   // 초점을 먼저 뺌: 그대로 두면 다시 그릴 때 빈 글이 그 자리로 올라온 줄에 옮겨 붙음
  change(function () { spellPut(L); }); return true;
}
CHG.spellSet = function (el) { spellSave(el); };
ENT.spellEnt = function (el) {
  var i = +el.getAttribute('data-i'), n = spellRules().length, k = keepLine(el.value).trim() ? i + 1 : i, to = k < n - (k === i ? 1 : 0) ? 'spell-' + k : 'spell-new';   // 비우고 Enter = 그 자리에 올라온 줄로(검사 F159)
  ui.focus = window.__noFocus ? '' : to; if (!spellSave(el) && !window.__noFocus) { render(); }
};
ENT.spellNew = function (el) {
  var v = keepLine(el.value).trim(); if (!v) return; var L = spellRules(); if (L.indexOf(v) >= 0) { el.value = ''; return; }
  L.push(v); el.value = ''; ui.focus = window.__noFocus ? '' : 'spell-new'; if (tabOut && tabOut.d > 0) tabTo('spell-new');
  change(function () { spellPut(L); }, '표기 규칙: ' + v + ' (Ctrl+Z로 되돌리기)');
};
/* 줄을 비우고 Tab = 지우고 그 자리에 올라온 줄로(Shift+Tab = 윗줄). 브라우저에 맡기면 지우며 화면을 다시 그려 커서가 사라졌음(수주 190) */
if (typeof document !== 'undefined') document.addEventListener('keydown', function (e) {
  var el = e.target; if (!SJ || e.key !== 'Tab' || e.isComposing || e.ctrlKey || e.metaKey || e.altKey || !el || !el.classList || !el.classList.contains('spin') || el.classList.contains('spnewin') || keepLine(el.value).trim()) return;
  var j = +el.getAttribute('data-i') - (e.shiftKey ? 1 : 0); if (j < 0) j = 0;
  e.preventDefault(); e.stopPropagation(); spellSave(el);
  var q = document.querySelector('[data-fk="' + (j >= spellRules().length ? 'spell-new' : 'spell-' + j) + '"]'); if (q) { focusQuiet(q); try { q.setSelectionRange(q.value.length, q.value.length); } catch (x) {} }
}, true);
/* ↑ ↓ = 위 · 아래 줄(업무 분장 표와 같게, 검사 F064) */
if (typeof document !== 'undefined') document.addEventListener('keydown', function (e) {
  var el = e.target; if (!SJ || !el || !el.classList || !el.classList.contains('spin') || !/^Arrow(Up|Down)$/.test(e.key) || e.isComposing || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
  if (txtArrow(el, e) !== 'edge') { e.stopPropagation(); return; }
  var n = spellRules().length, nw = el.classList.contains('spnewin'), j = (nw ? n : +el.getAttribute('data-i')) + (e.key === 'ArrowUp' ? -1 : 1); if (j < 0 || j > n) return;
  e.preventDefault(); e.stopPropagation(); if (!nw) { spellSave(el); if (e.key === 'ArrowDown' && spellRules().length < n) j--; }   // 비운 줄은 지워지며 아랫줄이 그 자리로 올라옴(수주 190)
  var q = document.querySelector('[data-fk="' + (j >= spellRules().length ? 'spell-new' : 'spell-' + j) + '"]'); if (q) { focusQuiet(q); var c = e.key === 'ArrowUp' ? 0 : q.value.length; try { q.setSelectionRange(c, c); } catch (x) {} }   // 이어 누르면 계속 넘어가게 가던 쪽 끝에
}, true);
ACT.spellDel = function (el, e) {
  if (e) e.stopPropagation(); var P = ui.pop; if (!P || P.type !== 'spell') return; var L = spellRules(); if (L[P.i] == null) return;
  L.splice(P.i, 1); ui.pop = null; change(function () { spellPut(L); }, '표기 규칙을 뺐어 (Ctrl+Z로 되돌리기)');
};
function spellPopHtml(p) {
  var w = spellRules()[p.i]; if (w == null) return '';
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph tx" style="max-width:240px">' + esc(w) + '</div><button class="pdel" data-a="spellDel">삭제하기 <span class="mut">(Ctrl+Z)</span></button></div>';
}
if (typeof document !== 'undefined') document.addEventListener('contextmenu', function (e) {
  var r = e.target.closest && e.target.closest('.spr[data-i]'); if (!r || ui.modal) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var z = window.ZM || 1; ui.menu = false; ui.pop = { type: 'spell', i: +r.getAttribute('data-i'), x: Math.max(8, Math.min(e.clientX, winW() - 240 * z)), y: Math.max(8, Math.min(e.clientY, winH() - 100 * z)) };
  render();
}, true);

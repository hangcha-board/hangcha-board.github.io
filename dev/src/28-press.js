/* ───────── 누름 지킴이 (수주 193, 검사 F330 ~ F338) ─────────
 * 자료가 지워지는 누름을 한곳에서 막음. 단추마다 따로 막지 않음:
 *   ① 올려야 뜨는 단추 = 눈에 보인 뒤에만 눌림 → build.js hovWait(모든 :hover 규칙에 0.15초). 막 온 자리의 누름은 밑에 있는 글 칸이 받음. 지우는 단추는 뜨고 나서도 0.25초 더 기다림(올려 두고 바로 누르던 손 = 빈 곳을 누른 것)
 *      그 0.25초 동안은 흐리게(.prswait) 보이고 빨간 테도 없음 = 진하게 보이면 늘 눌림(수주 195, 검사 F354)
 *   ② 이어 누름(0.5초 · 같은 자리) = 처음 누른 바로 그 단추가 아니면 버림. 지우는 단추는 같은 단추여도 버림 → 지운 자리로 올라온 다음 줄 ✕ · 체크, 메뉴가 닫히며 드러난 단추가 안 눌림
 *      단, 처음 누를 때부터 그 자리에 있던 옆 단추는 눌림(손가락으로 촘촘한 줄을 차례로 체크, 수주 195, 검사 F355)
 *   ③ 마우스는 가만히 있는데 밑의 단추가 바뀐 것(다른 창 저장 · 줄이 밀림) = 0.4초 동안 지우는 단추는 안 눌림, 체크 칸은 0.25초(옆줄이 끝나던 것, 검사 F357)
 * 시간은 e.timeStamp(시계를 바꿔도 안 흔들림). 글 칸 두 번 누르기 · 같은 단추를 빠르게 여러 번(급한 정도 점 · 달력 넘기기)은 그대로 */
var PRS_MS = 500, PRS_SHIFT = 400, PRS_CHK = 250, PRS_NEW = 250, prsUp = typeof WeakMap === 'function' ? new WeakMap() : null, prsLast = null, prsEat = false, prsMv = null, prsSh = null, prsRk = null, prsRt = null;
function prsCtl(t) { return t && t.closest ? t.closest('button,a[href],input[type="checkbox"],[data-a]:not(input):not(textarea):not(select),[role="button"],[role="menuitem"]') : null; }
function prsRow(b) {   // 번호만 있는 단추(몇째 줄)는 줄 글까지 봐야 같은 줄인지 앎
  var r = b.closest('.ln, [role="row"], tr, li, .remr, .pomc, .memor'), x = r && r.querySelectorAll('.tx, textarea, input:not([type="checkbox"])');
  return x ? [].slice.call(x, 0, 6).map(function (e) { return e.value != null && e.tagName !== 'SPAN' ? e.value : e.textContent; }).join('|').slice(0, 200) : '';
}
function prsKey(b) { return b ? ['data-a', 'data-id', 'data-k', 'data-i', 'data-f', 'data-fk', 'data-tab', 'data-c'].map(function (a) { return b.getAttribute(a) || ''; }).join('|') + '|' + (b.getAttribute('data-a') ? '' : String(b.textContent || '').trim().slice(0, 40)) + '|' + prsRow(b) : ''; }
function prsDel(b) {   // 지우는 단추: 이름이 …Del · …Delete 이거나, 설명 · 글이 "삭제하기 · 빼기 · 지우기"로 끝나거나 ✕. 새 삭제 단추도 이 셋 가운데 하나면 저절로 걸림
  var W = /(?:삭제하기|빼기|지우기)$/, h = function (x) { return String(x || '').split(' (')[0].trim(); }, s = String(b.textContent || '').trim();
  return /(?:Del(?:ete|Quick)?|Clear)$/.test(b.getAttribute('data-a') || '') || W.test(h(b.getAttribute('title'))) || W.test(h(b.getAttribute('aria-label'))) || W.test(s) || /^[✕×]$/.test(s);
}
/* 누른 둘레에 그때 있던 단추들(가운데와 위 · 아래 · 양옆). 이어 누른 자리에 있는 것이 그때도 바로 거기 있던 것인지 봄 */
function prsAround(e) {
  var R = e.pointerType === 'touch' ? [0, 8, 16, 24] : [0, 8], S = [], out = [];
  R.forEach(function (d) { (d ? [[0, d], [0, -d], [d, 0], [-d, 0]] : [[0, 0]]).forEach(function (v) { var q = document.elementFromPoint(e.clientX + v[0], e.clientY + v[1]), b = prsCtl(q); if (b && S.indexOf(b) < 0) { S.push(b); var r = b.getBoundingClientRect(); out.push({ k: prsKey(b), l: r.left, r: r.right, t: r.top, b: r.bottom }); } }); });
  return out;
}
function prsWasHere(p, k, e) { return p.k !== k && (p.nb || []).some(function (n) { return n.k === k && e.clientX >= n.l - 2 && e.clientX <= n.r + 2 && e.clientY >= n.t - 2 && e.clientY <= n.b + 2; }); }
function prsChk(b) { return !!b && b.matches('input[type="checkbox"], [role="checkbox"]'); }
/* 막 뜬 지우는 단추 = 눌릴 때까지 흐리게. 끝나면 그 밑에 마우스가 그대로 있을 때 "올렸다"고 다시 알려 빨간 테가 뜨게 */
function prsDim(box) {
  var L = [].filter.call([box].concat([].slice.call(box.querySelectorAll('button,[data-a]'))), function (x) { return x.matches('button,[data-a]') && prsDel(x); }); if (!L.length) return;
  L.forEach(function (x) { x.classList.add('prswait'); });
  setTimeout(function () { L.forEach(function (x) { x.classList.remove('prswait'); }); prsPoke(L); }, PRS_NEW);
}
function prsPoke(L) {
  var q = prsMv && document.elementFromPoint(prsMv.x, prsMv.y), b = q && prsCtl(q);
  if (b && L.indexOf(b) >= 0 && getComputedStyle(b).visibility === 'visible') q.dispatchEvent(new MouseEvent('mouseover', { bubbles: true, cancelable: true, view: window, clientX: prsMv.x, clientY: prsMv.y }));
}
function prsFresh(b, t) { for (var x = b, i = 0; prsUp && x && i < 5; i++, x = x.parentElement) { var a = prsUp.get(x); if (a && t - a < PRS_NEW) return true; } return false; }   // 막 뜬 단추(뜨는 규칙이 윗칸에 걸린 것도)
function prsNear(e, p) { var r = e.pointerType === 'touch' ? 24 : 8; return Math.abs(e.clientX - p.x) <= r && Math.abs(e.clientY - p.y) <= r; }
if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('pointerover', function (e) {
    var r = e.target.closest ? e.target.closest('[data-id]') : null, k = (r ? r.getAttribute('data-id') : '') + '|' + (e.target.closest ? prsRow(e.target) : ''), was = prsRk; prsRk = k;
    if (e.target.closest && e.target.closest('.pop,.menu')) return;   // 메뉴 · 작은 창은 사용자가 연 것(줄이 밀린 게 아님). 연 누름에 이어 누른 것은 ②가 막음
    if (e.pointerType === 'touch' || was === null || was === k || !prsMv || Math.abs(e.clientX - prsMv.x) > 1 || Math.abs(e.clientY - prsMv.y) > 1) return;   // 같은 줄이면 올려서 단추가 뜬 것뿐
    prsSh = { at: e.timeStamp, x: e.clientX, y: e.clientY };   // 마우스는 그대로인데 밑의 줄이 바뀜
  }, { capture: true, passive: true });
  window.addEventListener('pointermove', function (e) { prsMv = { x: e.clientX, y: e.clientY }; }, { capture: true, passive: true });
  window.addEventListener('transitionend', function (e) {   // 올려야 뜨는 단추가 이제 막 뜸
    if (e.propertyName !== 'visibility' || !e.target || !e.target.closest) return; if (getComputedStyle(e.target).visibility !== 'visible') return; if (prsUp) prsUp.set(e.target, e.timeStamp);
    prsDim(e.target);   // 가만히 둔 마우스 바로 밑에 뜬 것 = 브라우저가 "올렸다"고 안 알려 줌 → 눌리기 시작할 때 알려서 지워질 것에 빨간 테가 보이게
  }, { capture: true, passive: true });
  window.addEventListener('pointerdown', function (e) {
    prsEat = false; if (!e.isTrusted || e.button !== 0 || e.isPrimary === false) return;
    var t = e.timeStamp, b = prsCtl(e.target), p = prsLast, k = prsKey(b), del = !!b && prsDel(b);
    if (p && t - p.at < PRS_MS && prsNear(e, p) && (p.del || b && p.k !== k) && !prsWasHere(p, k, e)) prsEat = true;
    else if (del && e.pointerType !== 'touch' && prsFresh(b, t)) prsEat = true;
    else if (prsSh && t - prsSh.at < (del ? PRS_SHIFT : prsChk(b) ? PRS_CHK : 0) && prsNear(e, prsSh) && (del || !p || p.k !== k)) prsEat = true;   // 방금 누른 바로 그 체크 칸을 다시 누르는 것(체크 → 풀기)은 줄이 안 밀린 것
    if (prsEat) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    prsLast = { at: t, x: e.clientX, y: e.clientY, k: k, del: del, nb: prsAround(e) };
  }, true);
  var rowTxt = function (r) { return [].map.call(r.querySelectorAll('textarea, input:not([type="checkbox"]), select'), function (x) { return x.value; }).join('|'); };
  var way = function (x, r) { var w = []; for (; x && x !== r; x = x.parentNode) w.unshift([].indexOf.call(x.parentNode.children, x)); return w; }, walk = function (r, w) { return w.reduce(function (x, i) { return x && x.children[i]; }, r); };
  /* 우클릭하는 순간 치던 칸이 저장되며 줄 높이 · 줄 수가 바뀌면(글을 비우면 사라지는 줄, 늘어나 있던 칸), 누른 줄이 아니라 그 자리로 온 옆줄의 메뉴가 떴음 → 누른 바로 그 줄 · 칸의 메뉴를 띄움(수주 195) */
  window.addEventListener('mousedown', function (e) { var r = e.button === 2 && rowBox(e.target); prsRt = r ? { t: rowTxt(r), c: r.className, i: [].indexOf.call(r.parentNode.children, r), w: way(e.target, r) } : null; }, true);
  window.addEventListener('contextmenu', function (e) {
    var p = prsRt, r = p && p.t && rowBox(e.target); prsRt = null; if (!r) return;
    var L = [].filter.call(r.parentNode.children, function (x) { return x.className === p.c && rowTxt(x) === p.t; }).sort(function (a, b) { var i = function (x) { return Math.abs([].indexOf.call(r.parentNode.children, x) - p.i); }; return i(a) - i(b); }), q = L[0] && walk(L[0], p.w);
    if (!L.length || L.indexOf(r) >= 0 && (!q || L[0] === r && way(e.target, r).join() === p.w.join())) return;
    e.preventDefault(); e.stopImmediatePropagation(); if (q) q.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, view: window, button: 2, clientX: e.clientX, clientY: e.clientY }));
  }, true);
  ['contextmenu', 'keydown'].forEach(function (k) { window.addEventListener(k, function () { prsLast = null; }, { capture: true, passive: true }); });   // 사이에 우클릭 · 글쇠가 있으면 "이어 누름"이 아님(지우고 → 우클릭 → 또 삭제하기, 지우고 → Ctrl+Z → 다시)
  ['mousedown', 'pointerup', 'mouseup', 'click', 'dblclick'].forEach(function (k) {
    window.addEventListener(k, function (e) {
      if (!prsEat || !e.isTrusted || e.button || k === 'click' && !e.detail) return;   // 글쇠(Enter · Space)로 누른 것은 그대로
      if (k === 'mousedown' || k === 'click' || k === 'dblclick') e.preventDefault(); e.stopImmediatePropagation();
    }, true);
  });
}

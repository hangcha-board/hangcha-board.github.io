/* ───────── 한 번 적은 값 기억 · 글 칸 드롭다운 (수주 12/19 밤 사용자 "End-user에 AMAT을 한번 적으면 다음부터 어디서든 새로 추가하면 드롭다운에 뜨게") ─────────
 * 대상 = 반복해서 쓰는 이름 칸(End-user · Agent사 · 사이트/도착지 도시·공장·팹 · GST 모델명 · 비고). 고르는 칸(Main Tool · 공정 등)은 "직접 입력" 기억(55-pohead pohOwn)이 따로 함.
 * 목록 = 사용자가 직접 적고 저장한 값만(meta().own[k], 가져오기 파일 · 업체 이름에서 끌어오지 않음). 칸을 자동으로 채우지 않음: 누르면 목록만 뜨고, 고를 때만 들어감.
 * 쓰는 중 글로 걸러짐 · ↓↑ 고르기 · Enter 넣고 저장 · Esc 닫기 · 마우스로 누르기 · 줄 오른쪽 "삭제하기" = 목록에서만 뺌(바로 저장 · Ctrl+Z 됨, 손가락 화면에선 늘 보임). 제품 스펙 탭 모델은 여기서 못 지움 = "제품 스펙"이라고만 적음. */
var REM_F = { pjCountry: 'country', pjEndU: 'cust', pjAgent: 'cust', pjPlace: 'city', destCity: 'city', pjPlant: 'plant', dest: 'plant', pjFab: 'fab', destFab: 'fab' };
var REM_M = { m: 'model', x: 'note' };
function remKind(el) {
  if (!SJ || !el || !el.getAttribute || el.readOnly || el.disabled || !/^(INPUT|TEXTAREA)$/.test(el.tagName)) return '';
  var fk = el.getAttribute('data-fk') || '', f = el.getAttribute('data-f') || '';
  if (/^(apf|trk)-/.test(fk)) return REM_F[f] || '';
  var m = /^pohm-.+-\d+-(m|x)$/.exec(fk); return m ? REM_M[m[1]] : '';
}
function remRec(k, v) {
  v = String(v || '').replace(/\s+/g, ' ').trim(); if (!k || !v) return;
  if (hidOwn) { hidOwn.push(function () { remRec(k, v); }); return; }
  var m = meta(), L = pohOwnList(k); if (L[0] && String(L[0].v) === v) return;
  L = L.filter(function (x) { return String(x.v).toLowerCase() !== v.toLowerCase(); }); L.unshift({ v: v, at: now() });
  m.own = Object.assign({}, m.own || {}); m.own[k] = L.slice(0, 60); touch('meta', m);
}
var remBox = null, remEl = null, remHi = -1, remVals = [], remFixed = {};
/* 수주 176(검사 F155 · F178 · F179): 단추("+ 모델 추가" 등)를 눌러 새로 생긴 칸으로 커서가 옮겨진 것이면 목록을 바로 띄우지 않음 → 목록이 그 단추를 덮어 다음 누름을 가로채지 않음. 그 칸에 치거나 칸을 누르면 뜸.
 * 뜬 목록 위의 누름은 언제나 목록 것(174 에서는 밑에 깔린 단추로 넘겨서, 값을 고르면 값은 안 들어가고 밑의 "상세일정" 창이 떴음) */
var remPtr = { t: 0, btn: 0, fk: '', tp: '' };
if (typeof document !== 'undefined') document.addEventListener('pointerdown', function (e) {
  var t = e.target, f = t && t.closest && t.closest('[data-fk]');
  remPtr = { t: Date.now(), btn: t && t.closest && t.closest('button, [data-a], [role="button"]') ? 1 : 0, fk: f ? f.getAttribute('data-fk') : '', tp: e.pointerType || '' };
}, true);
function remByBtn(el) { return !!remPtr.btn && Date.now() - remPtr.t < 1500 && remPtr.fk !== el.getAttribute('data-fk'); }
function remHide() { if (remBox) remBox.style.display = 'none'; remEl = null; remHi = -1; remVals = []; }
function remShow(el) {
  var k = remKind(el); if (!k || (ui && ui.pop)) return remHide();   // 우클릭 메뉴가 떠 있으면 목록은 안 띄움(창 하나만, 12/20 사용자 그림)
  var q = String(el.value || '').trim().toLowerCase();
  remFixed = {};
  var src = pohOwnList(k).map(function (x) { return String(x.v); }); if (k === 'model' && typeof specList === 'function') { var seen = {}; src = specList().map(function (x) { var v = x.m.trim(); remFixed[v.toLowerCase()] = 1; return v; }).concat(src).filter(function (v) { var l = v.toLowerCase(); if (!v || seen[l]) return false; seen[l] = 1; return true; }); }   // 모델명 = 제품 스펙 탭 모델 먼저
  var L = src.filter(function (v) { var l = v.toLowerCase(); return l !== q && (!q || l.indexOf(q) >= 0); }).slice(0, 10);
  if (!L.length) return remHide();
  if (!remBox) {
    remBox = document.createElement('div'); remBox.className = 'remlist'; remBox.setAttribute('role', 'listbox'); document.body.appendChild(remBox);
    remBox.addEventListener('mousedown', function (e) {
      e.preventDefault(); var b = e.target.closest('.remdel'), r = e.target.closest('.remr'); if (!r || !remEl) return;
      var v = remVals[+r.getAttribute('data-i')]; if (v == null) return;
      if (b && (remPtr.tp !== 'touch' || matchMedia('(hover:none),(pointer:coarse)').matches)) { remDel(remKind(remEl), v); remShow(remEl); return; }   // 손가락인데 "삭제하기" 글이 안 보이는 화면이면 = 그 줄 고르기(검사 F189)
      remPick(remEl, v);
    });
  }
  var fresh = remEl !== el || remBox.style.display === 'none'; remEl = el; remVals = L; if (remHi >= L.length) remHi = -1;
  remBox.innerHTML = '<div class="remh">예전에 적은 값</div>' + L.map(function (v, i) { return '<div class="remr' + (i === remHi ? ' on' : '') + '" role="option" data-i="' + i + '"><span class="remv">' + esc(v) + '</span>' + (remFixed[v.toLowerCase()] ? '<span class="remspec" title="제품 스펙 탭에 적어 둔 모델">제품 스펙</span>' : '<span class="remdel" title="목록에서만 빠짐 (이미 적힌 칸은 그대로) · Ctrl+Z로 되돌리기">삭제하기</span>') + '</div>'; }).join('');
  var r = el.getBoundingClientRect(); remBox.style.display = 'block';
  remBox.style.left = Math.max(4, Math.min(r.left, winW() - remBox.offsetWidth - 4)) + 'px';
  var below = r.bottom + 2, h = remBox.offsetHeight; remBox.style.top = (below + h > winH() && r.top - h - 2 > 0 ? r.top - h - 2 : below) + 'px';
  if (fresh) remBox.scrollTop = 0; var on = remBox.querySelector('.remr.on');   // ↓ ↑ 로 고른 줄이 늘 보이게 굴림(검사 F192)
  if (on) { if (on.offsetTop + on.offsetHeight > remBox.scrollTop + remBox.clientHeight) remBox.scrollTop = on.offsetTop + on.offsetHeight - remBox.clientHeight + 4; else if (on.offsetTop < remBox.scrollTop) remBox.scrollTop = remHi ? on.offsetTop : 0; }
}
/* 목록에서 빼기 = 바로 저장하고 되돌리기에도 남김(검사 F190: 새로 고치면 되살아났음). 열린 칸이 닫히지 않게 화면은 다시 안 그림 */
function remDel(k, v) {
  snapshot(); var m = meta(); m.own = Object.assign({}, m.own || {}); m.own[k] = pohOwnList(k).filter(function (x) { return String(x.v).toLowerCase() !== v.toLowerCase(); }); touch('meta', m); persist(); udShow();
  if (remEl) remUz.push({ el: remEl, v: remEl.value, s: undoStack[undoStack.length - 1] });
}
var remUz = [];   // "삭제하기" 바로 뒤 Ctrl+Z = 그 값 되살리기(검사 F229: 커서가 글 칸 안이라 브라우저 글 되돌리기로 갔음)
function remUndo(el, e) {
  var u = remUz[remUz.length - 1]; if (!u || u.el !== el || el.value !== u.v || u.s !== undoStack[undoStack.length - 1] || !(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey || (e.key || '').toLowerCase() !== 'z') return false;
  e.preventDefault(); e.stopImmediatePropagation(); remUz.pop(); undo(); udSync(); remHi = -1; remShow(el); return true;
}
function remPick(el, v) {
  el.value = v; remHide(); remRec(remKind(el), v);
  el.dispatchEvent(new Event('input', { bubbles: true })); if (el === pohEd) { pohEd = null; el.classList.add('pnav'); try { el.select(); } catch (x) {} }   // 고른 값 = 다 쓴 칸: 바로 Ctrl+Z 로 돌아오고, 이어 치면 새 값(수주 190. 전에는 뒤에 붙었음)
  el.dispatchEvent(new Event('change', { bubbles: true }));   // 고른 값 = 바로 저장(칸 저장 규칙 그대로)
}
if (typeof document !== 'undefined') {
  document.addEventListener('contextmenu', function () { remHide(); }, true);   // 우클릭 = 메뉴만, 예전에 적은 값 목록은 닫음
  document.addEventListener('focusin', function (e) { if (remKind(e.target) && !remByBtn(e.target)) { remHi = -1; remShow(e.target); } else remHide(); if (remUz.length && remUz[0].el !== e.target) remUz = []; });
  document.addEventListener('click', function (e) { var el = e.target; if (el === document.activeElement && remEl !== el && remKind(el)) { remHi = -1; remShow(el); } });   // 단추로 막 생긴 칸(목록 안 뜸)을 누르면 그때 뜸
  document.addEventListener('focusout', function (e) { if (e.target === remEl) setTimeout(function () { if (document.activeElement !== remEl) remHide(); }, 0); });
  document.addEventListener('input', function (e) { if (remKind(e.target)) { remHi = -1; remShow(e.target); } });
  document.addEventListener('scroll', function (e) { if (e.target !== remBox && remEl && remBox && remBox.style.display !== 'none') remShow(remEl); }, true);
  /* 저장할 때 기억: 사용자가 바꾼 값만(칸의 처음 값과 다를 때) */
  var remSave = function (el) { var k = remKind(el); if (k && el.value !== el.defaultValue) remRec(k, el.value); };
  document.addEventListener('change', function (e) { remSave(e.target); }, true);
  window.addEventListener('keydown', function (e) {
    var el = e.target; if (!remKind(el) || e.isComposing) return; if (remUndo(el, e)) return; if (e.ctrlKey || e.metaKey || e.altKey) return;
    var open = remEl === el && remBox && remBox.style.display !== 'none' && remVals.length;
    if (open && e.key === 'ArrowDown') { e.preventDefault(); e.stopImmediatePropagation(); remHi = Math.min(remVals.length - 1, remHi + 1); remShow(el); return; }
    if (open && e.key === 'ArrowUp' && remHi >= 0) { e.preventDefault(); e.stopImmediatePropagation(); remHi--; remShow(el); return; }
    if (open && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); remHide(); return; }
    if (e.key === 'Enter' && !e.shiftKey) { if (open && remHi >= 0) { el.value = remVals[remHi]; } remSave(el); remHide(); }   // 고른 값을 넣고 원래 Enter(저장 + 다음 칸)
  }, true);
}

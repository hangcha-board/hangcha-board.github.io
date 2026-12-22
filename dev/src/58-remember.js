/* ───────── 한 번 적은 값 기억 · 글 칸 드롭다운 (수주 12/19 밤 사용자 "End-user에 AMAT을 한번 적으면 다음부터 어디서든 새로 추가하면 드롭다운에 뜨게") ─────────
 * 대상 = 반복해서 쓰는 이름 칸(End-user · Agent사 · 사이트/도착지 도시·공장·팹 · GST 모델명 · 비고). 고르는 칸(Main Tool · 공정 등)은 "직접 입력" 기억(55-pohead pohOwn)이 따로 함.
 * 목록 = 사용자가 직접 적고 저장한 값만(meta().own[k], 가져오기 파일 · 업체 이름에서 끌어오지 않음). 칸을 자동으로 채우지 않음: 누르면 목록만 뜨고, 고를 때만 들어감.
 * 쓰는 중 글로 걸러짐 · ↓↑ 고르기 · Enter 넣고 저장 · Esc 닫기 · 마우스로 누르기 · 줄 오른쪽 "삭제하기" = 목록에서만 뺌. */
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
  var m = meta(), L = pohOwnList(k); if (L[0] && String(L[0].v) === v) return;
  L = L.filter(function (x) { return String(x.v).toLowerCase() !== v.toLowerCase(); }); L.unshift({ v: v, at: now() });
  m.own = Object.assign({}, m.own || {}); m.own[k] = L.slice(0, 60); touch('meta', m);
}
var remBox = null, remEl = null, remHi = -1, remVals = [];
/* 수주 174(검사 F155): 뜬 목록이 단추("+ 모델 추가" 등)를 덮고 있을 때 그 단추 자리를 누르면 목록을 먼저 치움 → 누름이 단추에 감(전에는 목록의 값이 눌려 새 칸에 옛 이름이 채워졌음) */
if (typeof document !== 'undefined') document.addEventListener('pointerdown', function (e) {
  if (!remBox || remBox.style.display === 'none' || !remBox.contains(e.target) || !document.elementsFromPoint) return;
  var under = document.elementsFromPoint(e.clientX, e.clientY).filter(function (x) { return !remBox.contains(x) && x !== remBox; })[0];
  var btn = under && under.closest && under.closest('button, [data-a], [role="button"]'); if (!btn) return;
  remHide(); remPass = btn; remPassAt = Date.now();
}, true);
var remPass = null, remPassAt = 0;   // 누르기 시작한 곳이 (치운) 목록이라 브라우저가 단추의 click 으로 안 쳐 줌 → 뗄 때 그 단추를 대신 눌러 줌
if (typeof document !== 'undefined') document.addEventListener('click', function (e) {
  var b = remPass; remPass = null; if (!b || Date.now() - remPassAt > 1500 || !e.isTrusted || !document.contains(b) || b.contains(e.target)) return;
  e.preventDefault(); e.stopPropagation(); b.click();
}, true);
function remHide() { if (remBox) remBox.style.display = 'none'; remEl = null; remHi = -1; remVals = []; }
function remShow(el) {
  var k = remKind(el); if (!k || (ui && ui.pop)) return remHide();   // 우클릭 메뉴가 떠 있으면 목록은 안 띄움(창 하나만, 12/20 사용자 그림)
  var q = String(el.value || '').trim().toLowerCase();
  var src = pohOwnList(k).map(function (x) { return String(x.v); }); if (k === 'model' && typeof specList === 'function') { var seen = {}; src = specList().map(function (x) { return x.m.trim(); }).concat(src).filter(function (v) { var l = v.toLowerCase(); if (!v || seen[l]) return false; seen[l] = 1; return true; }); }   // 모델명 = 제품 스펙 탭 모델 먼저
  var L = src.filter(function (v) { var l = v.toLowerCase(); return l !== q && (!q || l.indexOf(q) >= 0); }).slice(0, 10);
  if (!L.length) return remHide();
  if (!remBox) {
    remBox = document.createElement('div'); remBox.className = 'remlist'; remBox.setAttribute('role', 'listbox'); document.body.appendChild(remBox);
    remBox.addEventListener('mousedown', function (e) {
      e.preventDefault(); var b = e.target.closest('.remdel'), r = e.target.closest('.remr'); if (!r || !remEl) return;
      var v = remVals[+r.getAttribute('data-i')]; if (v == null) return;
      if (b) { var m = meta(), kk = remKind(remEl); m.own = Object.assign({}, m.own || {}); m.own[kk] = pohOwnList(kk).filter(function (x) { return String(x.v).toLowerCase() !== v.toLowerCase(); }); touch('meta', m); remShow(remEl); return; }
      remPick(remEl, v);
    });
  }
  remEl = el; remVals = L; if (remHi >= L.length) remHi = -1;
  remBox.innerHTML = '<div class="remh">예전에 적은 값</div>' + L.map(function (v, i) { return '<div class="remr' + (i === remHi ? ' on' : '') + '" role="option" data-i="' + i + '"><span class="remv">' + esc(v) + '</span><span class="remdel" title="목록에서만 빠짐 (이미 적힌 칸은 그대로)">삭제하기</span></div>'; }).join('');
  var r = el.getBoundingClientRect(); remBox.style.display = 'block';
  remBox.style.left = Math.max(4, Math.min(r.left, winW() - 240)) + 'px';
  var below = r.bottom + 2, h = remBox.offsetHeight; remBox.style.top = (below + h > winH() && r.top - h - 2 > 0 ? r.top - h - 2 : below) + 'px';
}
function remPick(el, v) {
  el.value = v; remHide(); remRec(remKind(el), v);
  el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }));   // 고른 값 = 바로 저장(칸 저장 규칙 그대로)
}
if (typeof document !== 'undefined') {
  document.addEventListener('contextmenu', function () { remHide(); }, true);   // 우클릭 = 메뉴만, 예전에 적은 값 목록은 닫음
  document.addEventListener('focusin', function (e) { if (remKind(e.target)) { remHi = -1; remShow(e.target); } else remHide(); });
  document.addEventListener('focusout', function (e) { if (e.target === remEl) setTimeout(function () { if (document.activeElement !== remEl) remHide(); }, 0); });
  document.addEventListener('input', function (e) { if (remKind(e.target)) { remHi = -1; remShow(e.target); } });
  document.addEventListener('scroll', function () { if (remEl && remBox && remBox.style.display !== 'none') remShow(remEl); }, true);
  /* 저장할 때 기억: 사용자가 바꾼 값만(칸의 처음 값과 다를 때) */
  var remSave = function (el) { var k = remKind(el); if (k && el.value !== el.defaultValue) remRec(k, el.value); };
  document.addEventListener('change', function (e) { remSave(e.target); }, true);
  window.addEventListener('keydown', function (e) {
    var el = e.target; if (!remKind(el) || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
    var open = remEl === el && remBox && remBox.style.display !== 'none' && remVals.length;
    if (open && e.key === 'ArrowDown') { e.preventDefault(); e.stopImmediatePropagation(); remHi = Math.min(remVals.length - 1, remHi + 1); remShow(el); return; }
    if (open && e.key === 'ArrowUp' && remHi >= 0) { e.preventDefault(); e.stopImmediatePropagation(); remHi--; remShow(el); return; }
    if (open && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); remHide(); return; }
    if (e.key === 'Enter' && !e.shiftKey) { if (open && remHi >= 0) { el.value = remVals[remHi]; } remSave(el); remHide(); }   // 고른 값을 넣고 원래 Enter(저장 + 다음 칸)
  }, true);
}

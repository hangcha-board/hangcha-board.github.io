/* 떠 있는 창 공통(수주 113, 12/20 사용자 공정 설명 창 그림 "이거 대가리 잡고 움직일 수 있어야지. esc로 꺼지는 건 좋고. 최대화도 돼야 하고"):
 * 창 = .pop[data-win="열쇠"] + 제목 줄 .prch. 창을 여는 html에 winAttr(열쇠, x, y) · 제목 줄 닫기 단추 앞에 winBtns(열쇠)만 넣으면 됨(공정 설명 · 고객사 관리).
 * - 제목 줄 잡고 끌기 = 옮기기(제목 줄이 화면 밖으로 안 나감)
 * - □ 단추 · 제목 줄 두 번 누르기 = 최대화 ↔ 원래 크기
 * - 오른쪽 아래 모서리 끌기 = 크기(css resize)
 * - 자리 · 크기 · 최대화 = 이 기기에 기억(localStorage hc_win, 창 종류마다). Esc · × 닫기는 그대로 */
var WIN_K = 'hc_win';
function winAll() { try { return JSON.parse(localStorage.getItem(WIN_K) || '{}') || {}; } catch (x) { return {}; } }
function winGet(k) { return winAll()[k] || {}; }
function winPut(k, o) { var A = winAll(); A[k] = Object.assign({}, A[k] || {}, o); try { localStorage.setItem(WIN_K, JSON.stringify(A)); } catch (x) {} }
function winClamp(x, y, w) { var W = window.innerWidth, H = window.innerHeight; return [Math.round(Math.max(0, Math.min(x, W - Math.min(w, W)))), Math.round(Math.max(0, Math.min(y, H - 40)))]; }   // 화면 좌표(보이는 px)
function winAttr(k, x, y) {
  var S = winGet(k), z = window.ZM || 1;
  if (S.max) return ' data-win="' + k + '" data-max="1" style="left:' + zx(8) + 'px;top:' + zx(8) + 'px;width:' + zx(window.innerWidth - 16) + 'px;height:' + zx(window.innerHeight - 16) + 'px;max-width:none;max-height:none"';
  var p = S.x != null ? winClamp(S.x, S.y, (S.w || 300) * z) : [x, y];
  return ' data-win="' + k + '" style="left:' + zx(p[0]) + 'px;top:' + zx(p[1]) + 'px' + (S.w ? ';width:' + S.w + 'px' : '') + (S.h ? ';height:' + S.h + 'px;max-height:none' : '') + '"';
}
function winBtns(k) { var m = winGet(k).max; return '<button type="button" class="winmax" data-a="winMax" data-win="' + k + '" aria-label="' + (m ? '원래 크기로' : '최대화') + '" title="' + (m ? '원래 크기로' : '최대화') + ' (제목 줄을 두 번 눌러도 돼)">' + (m ? '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 1.5h7v7M1.5 3.5h7v7h-7z"/></svg>' : '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1.5 1.5h9v9h-9z"/></svg>') + '</button>'; }
function winTog(k) { winPut(k, { max: !winGet(k).max }); render(); }
ACT.winMax = function (el, e) { if (e) e.stopPropagation(); winTog(el.getAttribute('data-win')); };
if (typeof document !== 'undefined') {
  var winDrag = null, winEat = 0;
  document.addEventListener('pointerdown', function (e) {
    var w = e.target && e.target.closest && e.target.closest('.pop[data-win]'); if (!w || e.button !== 0) return;
    var r = w.getBoundingClientRect(), k = w.getAttribute('data-win');
    if (r.right - e.clientX < 18 && r.bottom - e.clientY < 18 && !w.hasAttribute('data-max')) { winDrag = { k: k, el: w, rs: [w.offsetWidth, w.offsetHeight] }; return; }   // 모서리 = 크기 바꾸기(브라우저가 함, 끝나면 기억)
    if (!e.target.closest('.prch') || e.target.closest('button, a, input, select, textarea') || w.hasAttribute('data-max')) return;
    e.preventDefault(); winDrag = { k: k, el: w, dx: e.clientX - r.left, dy: e.clientY - r.top, w: r.width }; w.classList.add('windrag');
  }, true);
  document.addEventListener('pointermove', function (e) {
    var D = winDrag; if (!D || D.rs) return; var p = winClamp(e.clientX - D.dx, e.clientY - D.dy, D.w); D.p = p;
    D.el.style.left = zx(p[0]) + 'px'; D.el.style.top = zx(p[1]) + 'px';
  }, true);
  document.addEventListener('pointerup', function () {
    var D = winDrag; winDrag = null; if (!D) return; D.el.classList.remove('windrag');
    if (D.rs) { if (D.el.offsetWidth !== D.rs[0] || D.el.offsetHeight !== D.rs[1]) { var r = D.el.getBoundingClientRect(); winPut(D.k, { w: D.el.offsetWidth, h: D.el.offsetHeight, x: Math.round(r.left), y: Math.round(r.top) }); } return; }
    if (D.p) { winPut(D.k, { x: D.p[0], y: D.p[1] }); winEat = 1; setTimeout(function () { winEat = 0; }, 0); }   // 끈 뒤 마우스를 창 밖에서 놓으면 생기는 click = 창 밖 누르기로 닫히지 않게 한 번 먹음
  }, true);
  document.addEventListener('click', function (e) { if (winEat) { winEat = 0; e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  document.addEventListener('dblclick', function (e) {
    var h = e.target && e.target.closest && e.target.closest('.pop[data-win] .prch'); if (!h || e.target.closest('button, a, input, select, textarea')) return;
    e.preventDefault(); winTog(h.closest('.pop[data-win]').getAttribute('data-win'));
  }, true);
}

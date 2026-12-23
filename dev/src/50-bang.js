/* ───────── 안 적은 칸 = 빨간 느낌표 (수주 76, 12/20 사용자) ─────────
 * "확인 필요만 써놓은 것들은 니가 하이라이트해놓은 거랑 비교가 안 돼. 내가 해야 할 걸 안 한 거지 … 경각심을 느끼게 빨간 느낌표를 붙여줘"
 * "기본적으로 모든 것들은 내가 기입 안 하면 빨간 느낌표를 뜨게 해주고, 우클릭해서 느낌표 없애기, 느낌표 다시 살리기 이런 버튼만 만들어줘"
 * 대상 = P\u004f 카드(.poh) 안 적는 칸 · 고르는 칸 전부(끝난 P\u004f처럼 못 고치는 칸은 빼고). 비어 있으면 칸 안 왼쪽에 빨간 느낌표(.bang).
 * 없앤 칸 = 그 P\u004f(항차 칸은 그 항차) 자료 pjOk {열쇠: 1}에 기억(저장 칸 더하기만) → 느낌표 없음(.nb), 고르는 칸은 주황 "확인 필요" 대신 흐린 "—".
 * 열쇠 = data-fk에서 P\u004f · 항차 id를 뺀 것(복제해도 따라감). 채널 온도 [낮은] ~ [높은] = 한 짝(느낌표 하나). 모델을 빼면 뒤 모델 열쇠 번호를 당김(bangShift).
 * 값을 적으면 느낌표는 저절로 사라짐(기억은 그대로라, 다시 비워도 없앤 칸은 조용함). 색 = 상태에만: 빨강은 "빠뜨림" 하나 */
var BANG_SEL = '.poh textarea.apf, .poh input.pgi, .poh textarea.pgi, .poh select.pgi, .poh input.trkin';
function bangOwner(el) { var r = el.classList.contains('poneed') ? el.closest('.poln[data-id]') : el, id = r && r.getAttribute('data-id'); return id && IX.cs[id] || null; }
function bangKey(el) {
  if (el.classList.contains('poneed')) return 'dest';
  var fk = el.getAttribute('data-fk') || '', id = el.getAttribute('data-id') || ''; if (!fk || !id) return '';
  if (/^poplm-/.test(fk)) return 'poplm-' + el.getAttribute('data-f');   // PLM Code = 한 줄(항차 · 모델)이 한 열쇠
  return fk.replace('-' + id, '').replace(/-(lo|hi)$/, '-chT');
}
/* PLM Code 칸(12/22 사용자 "PLM은 '채번 전' 우클릭하면"): 번호가 아직 안 나온 장비 = 우클릭 → "채번 전으로 표시" → 빨간 "확인 필요" 대신 회색 "채번 전". 번호를 적으면 그 글은 저절로 사라짐. 저장 = 느낌표 없애기와 같은 pjOk(칸 더 안 만듦) */
function bangPlm(k) { return /^poplm-/.test(k || ''); }
function bangIsOff(o, k) { return !!(o && k && o.pjOk && o.pjOk[k]); }
function bangPaint(el) {
  var on = false, off = false, need = el.classList.contains('poneed');
  if (need || (!el.readOnly && !el.disabled && !el.classList.contains('ponin') && !el.classList.contains('nobang') && !el.closest('.sudet') && !String(el.value || '').trim())) {
    var o = bangOwner(el), k = bangKey(el);
    if (o && k && !o.closed) { if (bangIsOff(o, k)) off = true; else on = true; }
    if (on && /-hi$/.test(el.getAttribute('data-fk') || '')) { var lo = el.parentNode && el.parentNode.querySelector('input[data-f="lo"]'); if (lo && !String(lo.value || '').trim()) on = false; }   // 온도 두 칸이 다 비면 느낌표는 앞 칸 하나
  }
  el.classList.toggle('bang', on); el.classList.toggle('nb', off);
  if (need) el.textContent = off ? '—' : el.getAttribute('data-t') || '확인 필요';   // 도착지 = "↓ 아래 공장명 입력"(수주 105 사용자 "아래 공장명 입력하라고 해놔")
  else if (el.tagName !== 'SELECT') {   // 없앤 칸 = 흐린 "—"만(예시 글 안 띄움, 12/20 사용자 "헷갈려"), 다시 살리면 예시 글 다시
    if (off && !el.hasAttribute('data-bph')) { el.setAttribute('data-bph', el.getAttribute('placeholder') || ''); el.setAttribute('placeholder', bangPlm(bangKey(el)) ? '채번 전' : '—'); }
    else if (!off && el.hasAttribute('data-bph')) { el.setAttribute('placeholder', el.getAttribute('data-bph')); el.removeAttribute('data-bph'); }
  }
  else if (el.tagName === 'SELECT' && !el.value) { var op = el.querySelector('option[value=""]'); if (op) { if (!op.hasAttribute('data-t')) op.setAttribute('data-t', op.textContent); op.textContent = off ? '—' : op.getAttribute('data-t'); } }
}
function bangScan(root) {
  if (!SJ) return;
  [].forEach.call((root || document).querySelectorAll(BANG_SEL + ', .poh .poneed'), bangPaint);
  if (typeof rfqScan === 'function') rfqScan(root);   // RFQ 때 적은 값 딱지 · 대조 필요 느낌표(64-rfq.js)
}
if (SJ && typeof document !== 'undefined') document.addEventListener('input', function (e) {
  var el = e.target; if (!el || !el.matches || !el.matches(BANG_SEL)) return;
  bangPaint(el); var hi = /-lo$/.test(el.getAttribute('data-fk') || '') && el.parentNode.querySelector('input[data-f="hi"]'); if (hi) bangPaint(hi);
});
/* Esc 로 되돌리면 느낌표도 그 값에 맞게(검사 F122 · F001): 되돌리는 쪽 여러 곳이 input 신호 없이 값만 바꿔서, 칸을 비웠다 Esc 하면 느낌표가 남았음 */
if (SJ && typeof window !== 'undefined') window.addEventListener('keydown', function (e) {
  var el = e.target; if (e.key !== 'Escape' || !el || !el.matches || !el.matches(BANG_SEL)) return;
  setTimeout(function () { if (!document.contains(el)) return; bangPaint(el); if (el.classList.contains('autoh')) autoH(el); var s = el.parentNode.querySelector('input[data-f="hi"]'); if (s && s !== el) bangPaint(s); }, 0);
}, true);
function bangShift(c, i) {   // i번 모델을 뺐을 때: 그 모델 열쇠는 지우고 뒤 모델 열쇠는 한 칸씩 당김 (없앤 느낌표 pjOk · RFQ 값 pjRfq 둘 다)
  ['pjOk', 'pjRfq'].forEach(function (f) {
    if (!c[f]) return; var m = {}, M = c[f];
    Object.keys(M).forEach(function (k) { var p = /^poplm-p(\d+)$/.exec(k); if (p) { if (+p[1] !== i) m['poplm-p' + (+p[1] > i ? +p[1] - 1 : +p[1])] = M[k]; return; } var r = /^(pohm|pohq)-(\d+)-(.*)$/.exec(k); if (!r) { m[k] = M[k]; return; } if (+r[2] === i) return; m[r[1] + '-' + (+r[2] > i ? +r[2] - 1 : +r[2]) + '-' + r[3]] = M[k]; });
    c[f] = m;
  });
}
ACT.bangTog = function (el, e) {
  if (e) e.stopPropagation();
  var o = IX.cs[el.getAttribute('data-id')], k = el.getAttribute('data-k'), off = el.getAttribute('data-v') === '1'; if (ui.pop && ui.pop.type === 'sud') delete ui.pop.menu; else ui.pop = null; if (!o || o.closed || !k) { render(); return; }
  change(function () { var m = Object.assign({}, o.pjOk || {}); if (off) m[k] = 1; else delete m[k]; o.pjOk = m; touch('cases', o); }, bangPlm(k) ? (off ? '채번 전으로 표시했어 (Ctrl+Z로 되돌리기)' : '채번 전 표시를 지웠어 (Ctrl+Z로 되돌리기)') : off ? '느낌표를 없앴어 (Ctrl+Z로 되돌리기)' : '느낌표를 다시 살렸어 (Ctrl+Z로 되돌리기)');
};
function bangBtn(B) { return '<button type="button" class="pbang" data-a="bangTog" data-id="' + esc(B.id) + '" data-k="' + esc(B.k) + '" data-v="' + (B.off ? '0' : '1') + '"><i class="pbangi' + (B.off ? '' : ' x') + '" aria-hidden="true"></i>' + (bangPlm(B.k) ? (B.off ? '채번 전 표시 지우기' : '채번 전으로 표시') : B.off ? '느낌표 다시 살리기' : '느낌표 없애기') + '</button>'; }
function bangPopHtml(P) { return '<div class="pop blkpop bangpop" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px">' + bangBtn(P.bang) + '</div>'; }
function bangInject(h, P) { return h ? h.replace(/^(<div class="pop[^>]*>)(<div class="ph[^>]*>[\s\S]*?<\/div>)?/, function (m) { return m + bangBtn(P.bang); }) : bangPopHtml(P); }   // 그 자리의 다른 메뉴(항차 삭제하기 · 직접 입력한 값 · P\u004f 메뉴) 맨 위에 한 줄
/* 우클릭: 빈 칸(느낌표가 있거나 없앤 칸)에서만. 그 자리에 원래 뜨던 메뉴가 있으면 그 맨 위에 한 줄로 끼움 */
if (SJ && typeof document !== 'undefined') document.addEventListener('contextmenu', function (e) {
  var t = e.target; if (!t || !t.closest || ui.modal || ui.linkFrom) return;
  var dn = typeof pohDoneCtx === 'function' ? pohDoneCtx(t) : null;   // 출하일 · 희망 도착일 칸 = "출하 완료로 표시" 등(수주 110)도 같은 메뉴에
  var el = t.closest(BANG_SEL + ', .poh .poneed'); if (!el || !(el.classList.contains('bang') || el.classList.contains('nb'))) {
    var pr = t.closest && t.closest('.poh .pocht'), hi = pr && pr.querySelector('input.bang, input.nb'); if (!hi || !t.matches || !t.matches('input') || String(t.value || '').trim()) { if (dn) pohDoneMenu(e, dn); return; } el = hi;   // 온도 짝의 다른 빈 칸
  }
  var o = bangOwner(el), k = bangKey(el); if (!o || !k || o.closed) return;
  e.preventDefault(); e.stopImmediatePropagation();
  if (el.closest('.sudet') && ui.pop && ui.pop.type === 'sud') { var z0 = window.ZM || 1; ui.pop.menu = { x: Math.max(8, Math.min(e.clientX, winW() - 240 * z0)), y: Math.max(8, Math.min(e.clientY, winH() - 60 * z0)), bang: { id: o.id, k: k, off: el.classList.contains('nb') } }; render(); return; }   // Set-up 상세일정 창 안 = 창은 그대로, 느낌표 메뉴만 위에(65-sud.js)
  var z = window.ZM || 1, base = null, r = el.closest('.poh .poln[data-id]:not(.poh0)'), l = r && IX.cs[r.getAttribute('data-id')], po = l && IX.cs[l.parent], f = el.getAttribute('data-f');
  if (l && po && isLot(l) && !l.del && !po.closed) base = { type: 'pohlot', id: l.id, k: -1 };
  else if (el.tagName === 'SELECT' && el.querySelector('option[value="' + POH_OWN + '"]') && pohOwnList(pohOwnK(f)).length) base = { type: 'own', k: pohOwnK(f) };
  else if (el.tagName === 'SELECT' || el.classList.contains('poneed')) { var b = el.closest('.apr[data-id]:not(.apnew)'); if (b && IX.cs[b.getAttribute('data-id')]) base = { type: 'blk', k: 'case', id: b.getAttribute('data-id'), rail: 0 }; }
  ui.menu = false; ui.pop = Object.assign(base || { type: 'bang' }, { x: Math.max(8, Math.min(e.clientX, winW() - 240 * z)), y: Math.max(8, Math.min(e.clientY, winH() - 160 * z)), bang: { id: o.id, k: k, off: el.classList.contains('nb') }, done: dn });
  render();
}, true);

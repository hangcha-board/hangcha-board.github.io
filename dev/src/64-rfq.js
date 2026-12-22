/* ───────── RFQ 단계 (수주 12/20 사용자) ─────────
 * "이건 어떡해 . P\u004f가 없대"(견적 요청만 온 건) · "R=FQ때 내가 임시로 적은게 실제 P\u004f에서 바뀔 수 있잖아. 그런데 내가 실수로 적어놓고 나중에 안바꾸면 어떻게 하지" → "해줘"
 * P\u004f 카드 머리 맨 앞 [RFQ | P\u004f] 고르기(c.pjStg 'rfq' · 'po', 없으면 P\u004f). RFQ면 P\u004f No. · P\u004f Date 칸 대신 안내 글, 목록엔 번호 대신 RFQ 딱지(빈 번호 느낌표 없음).
 * P\u004f를 받으면 같은 카드에서 단계만 P\u004f로 바꾸고 번호를 적음(이력 그대로).
 * RFQ 단계에서 적은 값 = 기록만(그 P\u004f · 항차 자료 pjRfq {느낌표 열쇠: 1}), 칸엔 표시 없음(12/20 사용자 "RFQ 왜 겹치냐" → 딱지 뺌). RFQ로 바꾸는 순간 이미 적혀 있던 값도 RFQ 값.
 * P\u004f로 바꾸면 RFQ 값 전부 = 빨간 느낌표 "P\u004f와 대조 필요"(pjRfq 열쇠: 2) + 카드 머리 "RFQ 때 적은 값 n개 P\u004f와 대조 안 함" + 목록 P\u004f 줄 느낌표(0개 될 때까지).
 * 풀림 = 그 칸 값을 고침 · 우클릭 "P\u004f와 같음 확인"(금주 변경사항에 한 줄). 열쇠 = 느낌표와 같은 열쇠(bangKey, 모델을 빼면 bangShift가 같이 당김). 저장 칸 더하기만 */
var RFQ_MARK = { 1: 'RFQ 때 적은 값 · P\u004f를 받으면 대조', 2: 'RFQ 때 적은 값 · P\u004f와 대조 필요 (값을 고치거나 우클릭 → P\u004f와 같음 확인)' };
function rfqIs(c) { return !!(c && !isLot(c) && c.pjStg === 'rfq'); }
function rfqPoOf(o) { return o ? (isLot(o) ? IX.cs[o.parent] : o) : null; }
function rfqOwners(c) { return [c].concat(pohLots(c).filter(function (l) { return !l.del; })); }
function rfqLeft(c) {   // P\u004f와 아직 대조 안 한 RFQ 값 수(P\u004f + 항차)
  if (!c || isLot(c) || rfqIs(c)) return 0;
  return rfqOwners(c).reduce(function (n, o) { var m = o.pjRfq || {}; return n + Object.keys(m).filter(function (k) { return m[k] === 2; }).length; }, 0);
}
function rfqSkip(el, k, o) { return !k || k === 'trk-model' || (k === 'trk-qty' && !(o && o.pjQm)) ||   /* 항차 모델 · 자동 수량 = 위 모델 줄에서 따라온 값(모델 줄 쪽에서 셈) */  k === 'pohp-pjStg' || k === 'apf-pjPo' || k === 'pohd' || k === 'pohr' || /^poplm/.test(k) ||   /* 단계 · P\u004f No. · Date = RFQ 값 아님 */  el.readOnly || el.disabled || el.classList.contains('ponin') || !!el.closest('.sudet'); }
function rfqVal(el, live) { if (el.tagName === 'SELECT' && !live) {   /* 그린 직후엔 selected 표시가 맞고, 막 고른 칸(live)은 지금 값 */ var o = el.querySelector('option[selected]'); return o ? o.value : el.value; } return String(el.value || '').trim(); }
/* 지금 이 P\u004f 카드에 적혀 있는 칸들 = [{o, k}] (접힌 카드도 그려서 셈) */
function rfqFilled(c) {
  var box = document.createElement('div'), out = [];
  try { box.innerHTML = pohHtml(c, true, true); } catch (e) { return out; }
  [].forEach.call(box.querySelectorAll(BANG_SEL), function (el) {
    var k = bangKey(el), id = el.getAttribute('data-id'), o = id && IX.cs[id]; if (!o || rfqSkip(el, k, o) || !rfqVal(el)) return;
    out.push({ o: o, k: k });
  });
  return out;
}
function rfqSet(o, k, v) { var m = Object.assign({}, o.pjRfq || {}); if (v) m[k] = v; else delete m[k]; o.pjRfq = m; touch('cases', o); }
/* 단계 고르기(머리 [RFQ | P\u004f]) */
function rfqStgSet(el) {
  var c = IX.cs[el.getAttribute('data-id')], v = el.value === 'rfq' ? 'rfq' : 'po'; if (!c || c.closed || isLot(c)) return false;
  if ((c.pjStg === 'rfq' ? 'rfq' : 'po') === v) return false;
  var F = v === 'rfq' ? rfqFilled(c) : null, n = 0;
  ui.focus = el.getAttribute('data-fk');
  change(function () {
    c.pjStg = v; touch('cases', c);
    if (v === 'rfq') F.forEach(function (x) { rfqSet(x.o, x.k, 1); });
    else rfqOwners(c).forEach(function (o) { var m = o.pjRfq || {}, ks = Object.keys(m).filter(function (k) { return m[k] === 1; }); if (!ks.length) return; var q = Object.assign({}, m); ks.forEach(function (k) { q[k] = 2; n++; }); o.pjRfq = q; touch('cases', o); });
  }, v === 'rfq' ? 'RFQ 단계로: 지금 적힌 값' + (F.length ? ' ' + F.length + '개' : '') + '을 RFQ 값으로 기록 (Ctrl+Z로 되돌리기)' : 'P\u004f 단계로' + (n ? ': RFQ 때 적은 값 ' + n + '개 P\u004f와 대조 필요 (빨간 느낌표)' : '') + ' (Ctrl+Z로 되돌리기)');
  return true;
}
if (typeof CHG !== 'undefined') (function () {
  var base = CHG.pohPick;
  CHG.pohPick = function (el) { return el.getAttribute('data-f') === 'pjStg' ? rfqStgSet(el) : base(el); };
})();
/* 칸을 고친 change() 끝에서(63-wk.js wkLogAfter): RFQ 단계면 RFQ 값으로 표시(비우면 뺌), P\u004f 단계면 대조 필요 표시를 풂 */
function rfqAfterEdit(h) {
  if (!SJ || !h || !h.el || Date.now() - h.t > 3000) return;
  var el = h.el; if (!el.matches || !el.matches(BANG_SEL)) return;
  var o = bangOwner(el), k = bangKey(el), c = rfqPoOf(o); if (!o || !c || o.closed || rfqSkip(el, k, o)) return;
  var m = o.pjRfq || {}, has = !!rfqVal(el, true);
  if (rfqIs(c)) { if (has && m[k] !== 1) rfqSet(o, k, 1); else if (!has && m[k]) rfqSet(o, k, 0); }
  else if (m[k] === 2) rfqSet(o, k, 0);
}
/* 칠하기(30-core render → 50-bang bangScan 끝) */
function rfqPaint(el) {
  var k = bangKey(el), o = k && bangOwner(el), st = o && !o.closed && !rfqSkip(el, k, o) && rfqVal(el) && !el.classList.contains('bang') ? (o.pjRfq || {})[k] || 0 : 0, c = st && rfqPoOf(o);
  if (st && /-hi$/.test(el.getAttribute('data-fk') || '')) { var lo = el.parentNode && el.parentNode.querySelector('input[data-f="lo"]'); if (lo && String(lo.value || '').trim()) st = 0; }   /* 온도 [낮은] ~ [높은] = 한 짝, 느낌표는 앞 칸 하나(빈 칸 느낌표와 같게) */
  if (st && rfqIs(c)) st = 0;   /* RFQ 단계 = 칸엔 표시 없음(12/20 사용자 "겹치냐?" → 딱지 뺌, 카드 머리 단계 RFQ로 앎) */
  else if (st === 1) st = 2;
  el.classList.remove('rfqv'); el.classList.toggle('rfqchk', st === 2);
  if (st) { if (!el.hasAttribute('data-rt0')) el.setAttribute('data-rt0', el.getAttribute('title') || ''); el.setAttribute('title', RFQ_MARK[st]); }
  else if (el.hasAttribute('data-rt0')) { var t = el.getAttribute('data-rt0'); if (t) el.setAttribute('title', t); else el.removeAttribute('title'); el.removeAttribute('data-rt0'); }
}
function rfqScan(root) { if (!SJ) return; if (typeof presOn === 'function' && presOn()) { [].forEach.call((root || document).querySelectorAll('.rfqv, .rfqchk'), function (el) { el.classList.remove('rfqv', 'rfqchk'); }); return; }   /* 프레젠테이션 = 값만 */ [].forEach.call((root || document).querySelectorAll(BANG_SEL), rfqPaint); }
/* RFQ 접수일(12/20 사용자 "rfq도 날짜 적을까 po 전환되면 리셋" → 코디 역제안: P\u004f로 바꾸면 화면에서만 숨고 자료는 남김, P\u004f Date에 마우스 올리면 RFQ → P\u004f 날수) = c.pjRfqD(연도까지, P\u004f Date와 같은 규칙 = 지난 일) */
function rfqDT(c) { var r = parseRdd(parseDateIn(c.pjRfqD || '', now(), true) || ''); return r && !r.month ? r.t : null; }
function rfqDays(a, b) { var x = new Date(a), y = new Date(b); x.setHours(0, 0, 0, 0); y.setHours(0, 0, 0, 0); return Math.round((y - x) / 864e5); }
function rfqDHtml(c, live) {
  var t = rfqDT(c), txt = t != null ? pohWd(t) : c.pjRfqD || '', n = t != null ? rfqDays(t, now()) : null, bad = c.pjRfqD && t == null;
  return '<span class="pof popd porfqd"><span class="pok">RFQ 접수일</span><span class="dcol"><input class="pgi podin' + (txt ? '' : ' z') + '" data-fk="pohr-' + c.id + '" data-id="' + c.id + '" data-c="pohRfqD" value="' + esc(txt) + '" placeholder="확인 필요" title="RFQ 접수일 = 견적 요청(RFQ)을 받은 날 (P\u004f로 바꾸면 숨고 기록으로 남음)" aria-label="RFQ 접수일" spellcheck="false" autocomplete="off"' + pohRO(live) + (bad ? ' aria-invalid="true"' : '') + '>' + dateWarnHtml(bad) + '</span>' +
    (n != null ? '<span class="porfqdn" title="RFQ 받은 지 ' + Math.abs(n) + '일' + (n < 0 ? ' 남음' : '') + '">' + (n < 0 ? 'D' + n : 'D+' + n) + '</span>' : '') + '</span>';
}
CHG.pohRfqD = function (el) {
  var c = IX.cs[el.getAttribute('data-id')]; if (!c || c.closed) return false;
  var raw = keepLine(el.value).trim().replace(/(\d)\s*\(\s*[일월화수목금토]\s*\)/g, '$1'), dv = raw && parseDateIn(raw, now(), true), r = dv && parseRdd(dv), v = r && !r.month ? fmtYMD(r.t) : raw;
  if (raw && !(r && !r.month)) return dateBad(el, true);   /* 날짜로 못 읽으면 저장 안 함(P\u004f Date와 같게) */
  var sel = '[data-fk="pohr-' + c.id + '"]', shown = r && !r.month ? pohWd(r.t) : v;
  if ((c.pjRfqD || '') === v) { showSaved(sel, shown); return false; }
  change(function () { c.pjRfqD = v; touch('cases', c); });
  showSaved(sel, shown); return true;
};
/* P\u004f Date에 마우스: "RFQ 2026.12.10(목) → P\u004f 2026.12.20(일) (10일)" */
function rfqPoDTitle(c, def) {
  if (!c.pjRfqD) return def;
  var t = rfqDT(c), p = parseRdd(parseDateIn(c.pjPoD || '', now(), true) || ''), pt = p && !p.month ? p.t : null;
  return 'RFQ ' + (t != null ? pohWd(t) : c.pjRfqD) + ' → P\u004f ' + (pt != null ? pohWd(pt) + (t != null ? ' (' + rfqDays(t, pt) + '일)' : '') : '아직') + '\n' + def;
}
/* 카드 머리 안내(55-pohead pohTop) */
function rfqHeadHtml(c, live) {
  if (rfqIs(c)) return rfqDHtml(c, live) + '<span class="pof porfqn" title="견적 요청(RFQ)만 온 단계. 여기 적는 값은 RFQ 값으로 기록되고, P\u004f를 받아 단계를 P\u004f로 바꾸면 그 칸들에 P\u004f와 대조하라는 빨간 느낌표가 뜸">P\u004f 받으면 단계를 P\u004f로</span>';
  var n = rfqLeft(c); return n ? '<span class="pof porfqc" title="빨간 느낌표 칸 = RFQ 때 적은 값. P\u004f와 다르면 고치고, 같으면 우클릭 → P\u004f와 같음 확인">RFQ 때 적은 값 ' + n + '개 P\u004f와 대조 안 함</span>' : '';
}
function rfqStgPick(c, live) { return '<span class="pof postg"><span class="pok">단계</span>' + pohPick(c, 'pjStg', rfqIs(c) ? 'rfq' : 'po', [['rfq', 'RFQ'], ['po', 'P\u004f']], 'RFQ / P\u004f 단계', live, true) + '</span>'; }
/* 왼쪽 목록 P\u004f 줄(55-pohead sjRailPo) */
function rfqRailHtml(c) { var n = rfqLeft(c); return n ? '<span class="rlrfqc" title="RFQ 때 적은 값 ' + n + '개 P\u004f와 대조 안 함">대조 ' + n + '</span>' : ''; }
/* 우클릭 "P\u004f와 같음 확인": 빨간 느낌표(대조 필요) 칸에서만. 그 자리 원래 메뉴(항차 · 직접 입력한 값)가 뜨면 그 맨 위에 한 줄, 없으면 이 한 줄만 */
var RFQ_CTX = null;
ACT.rfqOk = function (el, e) {
  if (e) e.stopPropagation();
  var o = IX.cs[el.getAttribute('data-id')], k = el.getAttribute('data-k'), v = el.getAttribute('data-v') || ''; ui.pop = null; if (!o || o.closed || !k || (o.pjRfq || {})[k] !== 2) { render(); return; }
  WK_NOTE = { r: o.id, l: el.getAttribute('data-l') || '값', v: v };
  change(function () { rfqSet(o, k, 0); }, 'P\u004f와 같음 확인 (Ctrl+Z로 되돌리기)');
  WK_NOTE = null;
};
function rfqLab(el) { return (el.getAttribute('aria-label') || el.getAttribute('data-rt0') || '').replace(/ 고르기$/, '').trim(); }
function rfqBtn(R) { return '<button type="button" class="pbang prfq" data-a="rfqOk" data-id="' + esc(R.id) + '" data-k="' + esc(R.k) + '" data-l="' + esc(R.l) + '" data-v="' + esc(R.v) + '"><i class="pbangi" aria-hidden="true"></i>P\u004f와 같음 확인</button>'; }
function rfqPopHtml(P) { return '<div class="pop blkpop bangpop" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px">' + rfqBtn(P.rfq) + '</div>'; }
function rfqInject(h, P) { return h ? h.replace(/^(<div class="pop[^>]*>)(<div class="ph[^>]*>[\s\S]*?<\/div>)?/, function (m) { return m + rfqBtn(P.rfq); }) : rfqPopHtml(P); }
if (SJ && typeof window !== 'undefined') window.addEventListener('contextmenu', function (e) {
  RFQ_CTX = null;
  var t = e.target, el = t && t.closest && t.closest(BANG_SEL); if (!el || !el.classList.contains('rfqchk') || ui.modal || ui.linkFrom) return;
  var o = bangOwner(el), k = bangKey(el); if (!o || !k || o.closed) return;
  var sel = el.tagName === 'SELECT' && el.selectedOptions && el.selectedOptions[0], ctx = RFQ_CTX = { id: o.id, k: k, l: rfqLab(el), v: sel ? sel.textContent : String(el.value || '').trim() }, p0 = ui.pop, z = window.ZM || 1, x = e.clientX, y = e.clientY;
  e.preventDefault();
  setTimeout(function () {   // 다른 우클릭 처리가 다 끝난 뒤(이 이벤트가 끝난 다음): 메뉴가 새로 떴으면 그 맨 위에, 아니면 이 한 줄 메뉴
    if (RFQ_CTX !== ctx) return; RFQ_CTX = null;
    if (ui.pop && ui.pop !== p0) ui.pop.rfq = ctx;
    else { ui.menu = false; ui.pop = { type: 'rfq', x: Math.max(8, Math.min(x, window.innerWidth - 240 * z)), y: Math.max(8, Math.min(y, window.innerHeight - 80 * z)), rfq: ctx }; }
    render();
  }, 0);
}, true);

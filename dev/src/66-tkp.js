/* ───────── 오른쪽 할 일 판 (수주 132, 12/21 사용자: Task 칸이 P\u004f 내용에 밀려 맨 밑으로 가 안 보임 → 시안 A · B · C 중 C) ─────────
 * 왼쪽 목록은 그대로, 판을 [P\u004f 카드 | 할 일 판] 둘로 나눔. 할 일 판 = 늘 펼쳐 둠 · 따로 스크롤.
 *   P\u004f마다 상자(.apr.tkpo): 머리 = 번호 · 제품 딱지 · P\u004f No. · 모델(n대) → 도착 · 남은 n. 누르면 왼쪽 판이 그 P\u004f로.
 *   Task1~4 = 세로로 쌓음(판 폭에 4열이 안 들어감). Task1 은 늘 펼침(해결할 문제 칸 포함), 아무것도 안 적힌 Task2~4 는 맨 아래 한 줄에 나란히(쓰는 칸만 — 한 줄 쓰면 위로 올라와 해결할 문제 칸이 생김).
 *   줄은 판과 같은 함수(apC4 → apList → lineHtml) = 체크 · 우클릭 · 끌기 · 방향키 · Enter 가 그대로. 상자에 .apr[data-id] 를 붙여 기존 처리(closest('.apr'))가 그대로 먹음.
 * 켜지는 때(tkpCalc): 관리표(Dashboard) · 판 자리(.bpane) 폭이 P\u004f 카드 최소 1088 + 할 일 판 최소 520 이상. 좁은 창 · 폰(PC 버전 축소) · 프레젠테이션 · 간단히 보기 = 예전처럼 P\u004f 카드 밑 Task 카드.
 *   할 일 판 폭 = 남는 폭(520~640). 1920 · 목록 256 이면 576. 왼쪽 목록 폭은 안 건드림.
 * window.__tkpOff = 검사용(예전 배치로 — 기존 검사는 예전 배치 기준, 할 일 판 검사는 harness tkp: true) */
var TKP = 0;                       // 이번에 그린 할 일 판 폭(0 = 없음). boardHtml 이 그릴 때마다 정함
var TKP_BOARD = 1088, TKP_MIN = 520, TKP_MAX = 640;
function tkpAvail() {
  var b = document.querySelector('.main.board > .bpane');
  if (b && b.clientWidth && !document.documentElement.classList.contains('pres')) return b.clientWidth;
  var rw = railOff() ? 0 : parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--rail-w')) || 256;   // 처음 그리기 전 · 프레젠테이션에서 나올 때 = 어림(그린 뒤 tkpFix 가 실제 폭으로 다시 봄)
  return window.innerWidth / curZoom() - rw;
}
function tkpCalc() {
  if (!SJ || window.__tkpOff || tkpPrint || !apOn() || ui.miniView || ui.tplView || ui.tab !== 'board' || (typeof presOn === 'function' && presOn())) return 0;
  var a = tkpAvail(); return a >= TKP_BOARD + TKP_MIN ? Math.max(TKP_MIN, Math.min(TKP_MAX, Math.floor(a - TKP_BOARD))) : 0;
}
/* 그린 뒤: 실제 판 폭으로 다시 따져 달라졌으면 한 번 더 그림(목록 접기 · 목록 폭 끌기 · 프레젠테이션 나오기) */
var tkpPrint = 0;   // 인쇄(Ctrl+P)하는 동안 = 예전 배치(P\u004f 카드 밑 Task 카드)로 종이에
if (SJ) { window.addEventListener('beforeprint', function () { if (TKP) { tkpPrint = 1; render(); } }); window.addEventListener('afterprint', function () { if (tkpPrint) { tkpPrint = 0; render(); } }); }
var tkpFixN = 0;
function tkpFix() {
  if (!SJ || !mode || ui.tab !== 'board') return;
  if (tkpCalc() === TKP) { tkpFixN = 0; return; }
  if (++tkpFixN > 2) { tkpFixN = 0; return; }   // 폭이 경계에서 오락가락해도 끝없이 돌지 않게
  if (typing()) pendingRender = true; else render();
}
if (SJ) window.addEventListener('resize', function () { clearTimeout(tkpFix.t); tkpFix.t = setTimeout(tkpFix, 80); });

function tkpPos(co, full) {   // 왼쪽 판(apBodyHtml)과 같은 P\u004f, 같은 순서
  var t = apTops(co, false); if (ui.only) t = t.filter(function (c) { return c.id === ui.only; }); else t = t.filter(function (c) { return !isMini(c); });
  t = t.filter(pjShow);
  if (full && !ui.only && ui.showClosed) t = t.concat(apTops(co, true));
  return t;
}
function tkpLeft(c) { return openTree([c].concat(lotsOfOrder(c).filter(function (l) { return !l.closed === !c.closed; }))).all; }
function tkpSum(c) { var m = /class="rlmd" title="([^"]*)"/.exec(sjRailPo(c)); return m ? m[1] : ''; }   // 왼쪽 목록 P\u004f 줄과 같은 글 "모델(n대) · … → 도착" (이미 esc 된 글)
function tkpBlockHtml(c, i) {
  var live = !c.closed, lots = apLots(c), n = tkpLeft(c), num = sjPoNum(c), fold = !!(ui.fold || {})['tk:' + c.id];
  var T = TKS.map(function (tk, k) { var h = apC4(c, k ? [] : lots, false, live, tk); return { f: !k || /class="apu[ "]/.test(h) || !!String(c['pjProb' + tk] || '').trim() || /class="aplot"/.test(h) || /class="dmore apend"/.test(h), k: k, h: h, tk: tk }; });
  var one = function (x) { return '<div class="aptk k' + (x.k + 1) + (x.f ? ' tkf' : ' tke') + '" data-tk="' + x.tk + '"><span class="aptl">Task' + (x.k + 1) + '</span>' + x.h + '</div>'; };
  var F = T.filter(function (x) { return x.f; }), E = T.filter(function (x) { return !x.f; });
  var inner = '<div class="tkpoh">' + apFoldBtn(c, 'tk', '할 일') +
    '<button type="button" class="tkpgo" data-a="tkpGo" data-id="' + c.id + '" title="왼쪽 화면을 이 P\u004f로 옮기기"><span class="tkpno">' + (i + 1) + '</span>' + sjRailKinds(c) +
    (rfqIs(c) ? '<b>RFQ</b>' : '<span class="tkpk">P\u004f No.</span>' + (num ? '<b>' + esc(num) + '</b>' : '<b class="need' + (bangIsOff(c, 'apf-pjPo') ? ' nb' : ' bang') + '">확인 필요</b>')) + '<span class="tkpsum">' + tkpSum(c) + '</span></button>' +
    '<span class="tkpn' + (n ? '' : ' z') + '" title="체크 안 된 줄 ' + n + '개">남은 ' + n + '</span></div>' +
    (fold ? '' : '<div class="apg tk4 tkst">' + F.map(one).join('') + (E.length ? '<div class="tkes">' + E.map(one).join('') + '</div>' : '') + '</div>');
  return '<section data-hh="' + strHash(inner) + '" class="apr tkpo' + (c.closed ? ' closed' : '') + (fold ? ' ft' : '') + '" data-id="' + c.id + '">' + inner + '</section>';
}
function tkpHtml(list, full) {
  var h = '', tot = 0, cos = companies();
  list.forEach(function (co) {
    var P = tkpPos(co, full), n = 0; P.forEach(function (c) { if (!c.closed) n += tkpLeft(c); }); tot += n;
    if (!P.length && !full) return;
    var shut = !full && !!(ui.coFold && ui.coFold[co.id]);   // 왼쪽에서 접은 업체 = 여기서도 머리만
    h += '<section class="tkco' + (shut ? ' shut' : '') + '" data-co="' + co.id + '">' + (full ? '' : '<div class="tkcoh"><span class="rcon">' + (cos.indexOf(co) + 1) + '.</span><strong>' + esc(co.name) + '</strong><span class="tkcoc">P\u004f ' + P.length + '개 · 남은 할 일 ' + n + '개' + (shut ? ' · 접어 둠' : '') + '</span></div>') +
      (shut ? '' : P.length ? P.map(tkpBlockHtml).join('') : '<p class="tknone">보이는 P\u004f가 없어</p>') + '</section>';
  });
  var name = full ? esc(IX.company[ui.co].name) : '전체';
  return '<aside class="tkp" aria-label="할 일"><header class="tkph"><h3>할 일</h3><span class="tkps1">' + name + '</span><span class="tkpn1">남은 ' + tot + '개</span><span class="tkhint">P\u004f 줄을 누르면 왼쪽이 그 P\u004f로</span></header>' +
    '<div class="scroll tkpb bd" data-sc="tkp">' + h + '<div class="tkend" aria-hidden="true"></div></div></aside>';
}
/* 머리를 누르면 왼쪽 판이 그 P\u004f로 */
ACT.tkpGo = function (el) {
  var id = el.getAttribute('data-id'), sc = document.querySelector('.tkps > .bscroll'), r = sc && sc.querySelector('.aptb .apr[data-id="' + id + '"]'); if (!r) return;
  var st = sc.querySelector('.bstick'), off = st ? st.getBoundingClientRect().height : 0;   // 업체 화면 = 위에 붙박이 머리
  sc.scrollTop += r.getBoundingClientRect().top - sc.getBoundingClientRect().top - off - 12;
  tkpCur(false, id);
  var ph = r.querySelector('.poh') || r; ph.classList.add('tkflash'); setTimeout(function () { ph.classList.remove('tkflash'); }, 1200);
};
/* 왼쪽 판에 보이는 P\u004f = 할 일 판에서 테로 강조. 왼쪽을 스크롤해 P\u004f가 바뀌면 할 일 판도 그 P\u004f 상자로 따라감(할 일 판에서 쓰는 중이면 강조만) */
var tkpLast = '';
function tkpCur(follow, want) {
  var sc = document.querySelector('.tkps > .bscroll'), pb = document.querySelector('.tkp .tkpb'); if (!sc || !pb) return;
  var id = want || '', R = [].slice.call(sc.querySelectorAll('.aptb .apr[data-id]'));
  if (!id) {
    var st = sc.querySelector('.bstick'), top = sc.getBoundingClientRect().top + (st ? st.getBoundingClientRect().height : 0) + 120;
    R.forEach(function (r) { var q = r.getBoundingClientRect(); if (q.top <= top && q.bottom > top - 60) id = r.getAttribute('data-id'); });
    if (!id) R.some(function (r) { if (r.getBoundingClientRect().bottom > top) { id = r.getAttribute('data-id'); return true; } });
  }
  var cur = null;
  [].forEach.call(pb.querySelectorAll('.tkpo'), function (b) { var on = b.getAttribute('data-id') === id; if (b.classList.contains('cur') !== on) b.classList.toggle('cur', on); if (on) cur = b; });
  if (follow && cur && id !== tkpLast && !pb.contains(document.activeElement)) {
    var t = cur.previousElementSibling && cur.previousElementSibling.classList.contains('tkcoh') ? cur.previousElementSibling : cur;
    pb.scrollTop += t.getBoundingClientRect().top - pb.getBoundingClientRect().top - 4;
  }
  tkpLast = id;
}
/* 그린 뒤(30-core render): 보는 곳(전체 · 업체 · P\u004f 하나)이 바뀌었으면 할 일 판도 맨 위로 — 왼쪽 판이 맨 위로 가는 것과 같게 */
var tkpView = '';
function tkpAfter() {
  if (TKP) { var v = (ui.co || '') + '|' + (ui.only || ''), pb = document.querySelector('.tkp .tkpb'); if (pb && v !== tkpView) { pb.scrollTop = 0; tkpLast = ''; } tkpView = v; tkpCur(); }
  tkpFix();
}
if (SJ && typeof document !== 'undefined') document.addEventListener('scroll', function (e) {
  if (!TKP || !e.target || !e.target.classList || !e.target.classList.contains('bscroll')) return;
  if (tkpCur.raf) return; tkpCur.raf = requestAnimationFrame(function () { tkpCur.raf = 0; tkpCur(true); });
}, true);

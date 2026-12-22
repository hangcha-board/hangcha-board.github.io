/* ───────── 오른쪽 할 일 판 (수주 132, 12/21 사용자: Task 칸이 P\u004f 내용에 밀려 맨 밑으로 가 안 보임 → 시안 A · B · C 중 C) ─────────
 * 왼쪽 목록은 그대로, 판을 [P\u004f 카드 | 할 일 판] 둘로 나눔. 할 일 판 = 늘 펼쳐 둠 · 따로 스크롤.
 *   P\u004f마다 상자(.apr.tkpo): 머리 = 번호 · 제품 딱지 · P\u004f No. · 모델(n대) → 도착 · 남은 n. 누르면 왼쪽 판이 그 P\u004f로.
 *   Task1~4 = 세로로 쌓음(판 폭에 4열이 안 들어감). Task1 은 늘 펼침(해결할 문제 칸 포함), 아무것도 안 적힌 Task2~4 는 맨 아래 한 줄에 나란히(쓰는 칸만 — 한 줄 쓰면 위로 올라와 해결할 문제 칸이 생김).
 *   줄은 판과 같은 함수(apC4 → apList → lineHtml) = 체크 · 우클릭 · 끌기 · 방향키 · Enter 가 그대로. 상자에 .apr[data-id] 를 붙여 기존 처리(closest('.apr'))가 그대로 먹음.
 * 켜지는 때(tkpCalc): 관리표(Dashboard) · 판 자리(.bpane) 폭이 P\u004f 카드 최소 1088 + 할 일 판 최소 520 이상. 좁은 창 · 폰(PC 버전 축소) · 프레젠테이션 · 간단히 보기 = 예전처럼 P\u004f 카드 밑 Task 카드.
 *   할 일 판 폭 = 남는 폭(520~640). 1920 · 목록 256 이면 576. 왼쪽 목록 폭은 안 건드림.
 * window.__tkpOff = 검사용(예전 배치로 — 기존 검사는 예전 배치 기준, 할 일 판 검사는 harness tkp: true) */
var TKP = 0, TKPM = '', TKPZ = 1, TKPH = 0;   // 이번에 그린 할 일 판: 폭(옆 판) · 배치('s' 옆 | 'd' 아래 | '' 없음) · P\u004f 카드 쪽 축소 배수 · 높이(아래 판). boardHtml 이 그릴 때마다 tkpSet 으로 정함
/* 수주 133(12/21 사용자 그림 "왜 할일이 안보이냐?" · "그러면 대부분 컴에서 못써" — 배율 110% + 넓힌 목록 + 브라우저 옆 창이면 판 자리가 1400쯤이라 132 의 기준 1608 에 못 미쳤음):
 *   폭 기준으로 켜고 끄지 않음. 판 자리 폭 a 에 따라
 *   ① a ≥ 1088 + 420            = 옆 판(폭 420~640), 카드 그대로
 *   ② 카드를 84% 까지만 줄이면 됨 = 옆 판 420 + P\u004f 카드 쪽만 조금 작게(--tkp-z, 선적 줄이 1068 밑으로는 못 줄어서)
 *   ③ 그보다 좁음(노트북 1280 · 1366 · 1440 · 1536) = 화면 아래에 붙는 판(.tkdock): 높이 --tkp-h, 위 경계를 끌어 조절(이 기기에 기억 hc_tkph), 안은 Task1~4 가로 4열(예전 Task 카드 그대로)
 *   없음 = (수주 136: 손가락 기기도 PC와 같음, 사용자 "뭐든 똑같이") · 판 자리 760 미만 · 높이 380 미만 · 프레젠테이션 · 간단히 보기 · 다른 탭 · 인쇄 */
var TKP_LW = 1144, TKP_NO = 36, TKP_BOARD = TKP_LW + TKP_NO + 14, TKP_MIN = 300, TKP_MAX = 400, TKP_ZMIN = 0.8, TKP_ZLAST = 0.55, TKP_DOCKW = 760, TKP_DOCKH = 380;
function tkpPane() { var b = document.querySelector('.main.board > .bpane'); return b && b.clientWidth && !document.documentElement.classList.contains('pres') ? b : null; }
function tkpAvail() {
  var b = tkpPane(); if (b) return b.clientWidth;
  var rw = TNAV ? 0 : railOff() ? 18 : parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--rail-w')) || 256;   // 처음 그리기 전 · 프레젠테이션에서 나올 때 = 어림(그린 뒤 tkpFix 가 실제 폭으로 다시 봄)
  return window.innerWidth / curZoom() - rw;
}
function tkpAvailH() {   // 탭 줄 아래 높이
  var b = tkpPane(), t = b && b.querySelector('.ctabs'), n = b && b.querySelector('.tn');   // 수주 138: 위 두 줄 탭(.tn)도 뺌
  return b ? b.clientHeight - (t ? t.offsetHeight : 0) - (n ? n.offsetHeight : 0) : window.innerHeight / curZoom() - 74 - 76;
}
/* 옆 판 폭(수주 134, 12/21 사용자 "할일 크기를 직접 조절하고 한번 조절한 사이즈로 고정 · 디폴트를 너무 넓지 않게"): 기본 520, 왼쪽 경계(.tkrw)를 끌면 그 폭을 기억(hc_tkpw).
 * 목록을 접어 자리가 남아도 판은 이 폭 그대로, 남는 폭은 P\u004f 카드 쪽. 자리가 모자라면 420(직접 더 좁혔으면 그 폭)까지 줄고 그다음은 카드 축소 → 아래 판.
 * 직접 끈 폭은 카드를 줄여서라도(0.84배까지) 지킴 */
var TKP_WMIN = 340, TKP_WMAX = 760;
function tkpPref() { var v = +lsGet('hc_tkpw', 0); return v ? Math.max(TKP_WMIN, Math.min(TKP_WMAX, v)) : TKP_MAX; }
function tkpDockH(H) { var sv = +lsGet('hc_tkph', 0) || Math.round(H * 0.42); return Math.max(140, Math.min(H - 200, sv)); }
function tkpCalc() {   // → { m, w, z, h }
  var off = { m: '', w: 0, z: 1, h: 0 };
  if (!SJ || window.__tkpOff || tkpPrint || !apOn() || ui.miniView || ui.tplView || ui.tab !== 'board' || (typeof presOn === 'function' && presOn())) return off;
  var a = tkpAvail(), pref = tkpPref(), w = pref;   // 판 폭 = 정한 폭 그대로(기본 520), 가운데 칸이 0.8배 밑으로 가야 할 때만 판을 420(직접 더 좁혔으면 그 폭)까지 줄임
  if ((a - w) / TKP_BOARD < TKP_ZMIN) w = Math.max(Math.min(TKP_MIN, pref), Math.floor(a - TKP_BOARD * TKP_ZMIN));
  var z = tkpZ(a - w);   // 수주 151: 판 안 여백(20)은 줄지 않으니 많이 줄일 땐 따로 뺌(1366 에서 3px 넘침)
  if (z >= TKP_ZMIN) return { m: 's', w: w, z: z, h: 0 };
  if (z >= TKP_ZLAST) return { m: 's', w: w, z: z, h: 0 };   // 수주 151(12/21 사용자 "할일쪽 폭을 못줄이나? · 자꾸 이런 짓 하지 마" = 아래로 내려간 할 일 판): 판을 300까지 줄이고도 모자라면 가운데 칸을 0.55배까지 더 줄여서라도 늘 오른쪽. 아래 판은 그보다 좁을 때만(최후)
  var H = tkpAvailH(); if (a < TKP_DOCKW || H < TKP_DOCKH) return off;
  return { m: 'd', w: 0, z: tkpZ(a), h: tkpDockH(H) };
}
/* TKP_NO(수주 157) = 카드 왼쪽 P\u004f 번호 자리. 카드 배치 폭(1144)은 그대로 두고 여백에만 자리를 더함 */
function tkpZ(x) { return Math.min(1, Math.floor(Math.min(x / TKP_BOARD, (x - 20) / (TKP_LW + TKP_NO)) * 1000) / 1000); }   // 가운데 칸 자리 x → 축소 배수
function tkpKey(k) { return k.m + '|' + k.w + '|' + k.z + '|' + k.h; }
function tkpSet() { var k = tkpCalc(); TKPM = k.m; TKP = k.w; TKPZ = k.z; TKPH = k.h; return k; }
/* 수주 136 (12/21 사용자 상시 "중간 그 내용 열은 무슨일이 있어도 양옆칸에 밀려서 레이아웃이 바뀌면 싫어 — TEOS Oxide 가 좁히면 아랫줄, 늘리면 다시 올라오는 거"):
 * 가운데 P\u004f 칸은 늘 같은 폭(TKP_LW 1144)으로 배치하고, 자리가 모자라면 통째로 --tkp-z 배 축소만(남으면 가운데). 옆 판 · 아래 판 둘 다 */
function tkpStyle() { return (TKPM === 'd' ? '--tkp-h:' + TKPH + 'px' : '--tkp-w:' + TKP + 'px') + ';--tkp-z:' + TKPZ + ';--tkp-lw:' + TKP_LW + 'px'; }
/* 그린 뒤: 실제 판 폭으로 다시 따져 달라졌으면 한 번 더 그림(목록 접기 · 목록 폭 끌기 · 프레젠테이션 나오기) */
var tkpPrint = 0;   // 인쇄(Ctrl+P)하는 동안 = 예전 배치(P\u004f 카드 밑 Task 카드)로 종이에
if (SJ) { window.addEventListener('beforeprint', function () { if (TKPM) { tkpPrint = 1; render(); } }); window.addEventListener('afterprint', function () { if (tkpPrint) { tkpPrint = 0; render(); } }); }
var tkpFixN = 0;
function tkpFix() {
  if (!SJ || !mode || ui.tab !== 'board') return;
  if (tkpKey(tkpCalc()) === tkpKey({ m: TKPM, w: TKP, z: TKPZ, h: TKPH })) { tkpFixN = 0; return; }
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
var tkpFull = false;   // 업체 안 화면인지(아래 판 상자 머리에 업체 이름을 붙일지)
function tkpBlockHtml(c) {
  var live = !c.closed, lots = apLots(c), n = tkpLeft(c), num = sjPoNum(c), fold = !!(ui.fold || {})['tk:' + c.id];
  var T = TKPM === 'd' || fold ? [] : TKS.map(function (tk, k) { var h = apC4(c, k ? [] : lots, false, live, tk); return { f: !k || /class="apu[ "]/.test(h) || !!String(c['pjProb' + tk] || '').trim() || /class="aplot"/.test(h) || /class="dmore apend"/.test(h), k: k, h: h, tk: tk }; });
  var one = function (x) { return '<div class="aptk k' + (x.k + 1) + (x.f ? ' tkf' : ' tke') + '" data-tk="' + x.tk + '"><span class="aptl">Task' + (x.k + 1) + '</span>' + x.h + '</div>'; };
  var F = T.filter(function (x) { return x.f; }), E = T.filter(function (x) { return !x.f; });
  var inner = '<div class="tkpoh">' + apFoldBtn(c, 'tk', '할 일') +
    '<button type="button" class="tkpgo" data-a="tkpGo" data-id="' + c.id + '" title="' + (TKPM === 'd' ? '위' : '왼쪽') + ' 화면을 이 P\u004f로 옮기기">' + (TKPM === 'd' && !tkpFull && IX.company[c.companyId] ? '<span class="tkpco">' + esc(IX.company[c.companyId].name) + '</span>' : '') + '<span class="tkpno ' + poNoK(poNo(c)) + '">' + poNo(c) + '</span>' + sjRailKinds(c) +
    (rfqIs(c) ? '<b>RFQ</b>' : '<span class="tkpk">P\u004f No.</span>' + (num ? '<b>' + esc(num) + '</b>' : '<b class="need' + (bangIsOff(c, 'apf-pjPo') ? ' nb' : ' bang') + '">확인 필요</b>')) + '<span class="tkpsum">' + tkpSum(c) + '</span></button>' +
    '<span class="tkpn' + (n ? '' : ' z') + '" title="체크 안 된 줄 ' + n + '개">남은 ' + n + '</span></div>' +
    (fold ? '' : TKPM === 'd' ? '<div class="apg tk4">' + apTk4(c, lots, apOpen(c), live) + '</div>'   // 아래 판 = 가로 4열(예전 Task 카드와 같은 것)
      : '<div class="apg tk4 tkst">' + F.map(one).join('') + (E.length ? '<div class="tkes">' + E.map(one).join('') + '</div>' : '') + '</div>');
  return '<section data-hh="' + strHash(inner) + '" class="apr tkpo' + (c.closed ? ' closed' : '') + (fold ? ' ft' : '') + '" data-id="' + c.id + '">' + inner + '</section>';
}
function tkpHtml(list, full) {
  tkpFull = !!full;
  var h = '', tot = 0, cos = companies();
  list.forEach(function (co) {
    var P = tkpPos(co, full), n = 0; P.forEach(function (c) { if (!c.closed) n += tkpLeft(c); }); tot += n;
    if (!P.length && !full) return;
    var shut = !full && !!(ui.coFold && ui.coFold[co.id]);   // 왼쪽에서 접은 업체 = 여기서도 머리만
    h += '<section class="tkco' + (shut ? ' shut' : '') + '" data-co="' + co.id + '">' + (full || (TKPM === 'd' && !shut && P.length) ? '' : '<div class="tkcoh"><span class="rcon">' + (cos.indexOf(co) + 1) + '.</span><strong>' + esc(co.name) + '</strong><span class="tkcoc">P\u004f ' + P.length + '개 · 남은 할 일 ' + n + '개' + (shut ? ' · 접어 둠' : '') + '</span></div>') +
      (shut ? '' : P.length ? P.map(function (c) { return tkpBlockHtml(c); }).join('') : '<p class="tknone">보이는 P\u004f가 없어</p>') + '</section>';
  });
  var name = full ? esc(IX.company[ui.co].name) : '전체';
  return '<aside class="tkp' + (TKPM === 'd' ? ' dock' : TKP < 480 ? ' nar' : '') + '" aria-label="할 일">' + (TKPM === 'd' ? '<div class="tkrz" title="끌어서 높이 조절 · 두 번 누르면 처음 높이" aria-hidden="true"></div>' : '<div class="tkrw" title="끌어서 폭 조절 · 두 번 누르면 처음 폭" aria-hidden="true"></div>') + '<header class="tkph"><h3>할 일</h3><span class="tkps1">' + name + '</span><span class="tkpn1">남은 ' + tot + '개</span><span class="tkhint">P\u004f 줄을 누르면 ' + (TKPM === 'd' ? '위' : '왼쪽') + '가 그 P\u004f로</span></header>' +
    '<div class="scroll tkpb bd" data-sc="tkp">' + h + '<div class="tkend" aria-hidden="true"></div></div></aside>';
}
/* 머리를 누르면 왼쪽 판이 그 P\u004f로 */
ACT.tkpGo = function (el) {
  var id = el.getAttribute('data-id'), sc = document.querySelector('.tkps > .bscroll'), r = sc && sc.querySelector('.aptb .apr[data-id="' + id + '"]'); if (!r) return;
  var st = sc.querySelector('.bstick'), off = st ? st.getBoundingClientRect().height : 0;   // 업체 화면 = 위에 붙박이 머리
  sc.scrollTop += (r.getBoundingClientRect().top - sc.getBoundingClientRect().top - off - 12) / (window.ZM || 1);   // 잰 값 = 화면 픽셀, 스크롤 = 배율 전 픽셀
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
  var ae = document.activeElement, busy = ae && pb.contains(ae) && /^(TEXTAREA|SELECT)$/.test(ae.tagName) || (ae && ae.tagName === 'INPUT' && ae.type !== 'checkbox' && pb.contains(ae));   // 판에서 쓰는 중(글 칸)일 때만 안 따라감 — 머리 단추 · 체크 칸을 누른 뒤엔 따라감
  if (follow && cur && id !== tkpLast && !busy) {
    var t = cur.previousElementSibling && cur.previousElementSibling.classList.contains('tkcoh') ? cur.previousElementSibling : cur;
    var to = pb.scrollTop + (t.getBoundingClientRect().top - pb.getBoundingClientRect().top - 4) / (window.ZM || 1); pb.scrollTop = to < 24 ? 0 : to;   // 첫 상자 = 맨 위로
  }
  tkpLast = id;
}
/* 그린 뒤(30-core render): 보는 곳(전체 · 업체 · P\u004f 하나)이 바뀌었으면 할 일 판도 맨 위로 — 왼쪽 판이 맨 위로 가는 것과 같게 */
var tkpView = '';
function tkpAfter() {
  if (TKPM) { var v = (ui.co || '') + '|' + (ui.only || ''), pb = document.querySelector('.tkp .tkpb'); if (pb && v !== tkpView) { pb.scrollTop = 0; tkpLast = ''; } tkpView = v; tkpCur(); }
  tkpFix();
}
if (SJ && typeof document !== 'undefined') document.addEventListener('scroll', function (e) {
  if (!TKPM || !e.target || !e.target.classList || !e.target.classList.contains('bscroll')) return;
  if (tkpCur.raf) return; tkpCur.raf = requestAnimationFrame(function () { tkpCur.raf = 0; tkpCur(true); });
}, true);

/* 아래 판 위 경계(.tkrz)를 끌어 높이 조절(이 기기에 기억), 두 번 누르면 처음 높이 */
var tkpRz = null;
if (SJ && typeof document !== 'undefined') {
  document.addEventListener('mousedown', function (e) {
    var g = e.target.closest && e.target.closest('.tkrz'); if (!g || e.button !== 0) return;
    var k = document.querySelector('.tkp.dock'); if (!k) return;
    tkpRz = { y: e.clientY, h: k.offsetHeight, H: tkpAvailH(), cur: 0 }; document.documentElement.classList.add('resizing', 'tkrzing'); e.preventDefault();
  });
  document.addEventListener('mousemove', function (e) {
    if (!tkpRz) return;
    var h = Math.round(Math.max(140, Math.min(tkpRz.H - 200, tkpRz.h - (e.clientY - tkpRz.y) / (window.ZM || 1)))), m = document.querySelector('.main.board.tkdock');
    tkpRz.cur = h; if (m) m.style.setProperty('--tkp-h', h + 'px');
  });
  document.addEventListener('mouseup', function () {
    if (!tkpRz) return; var h = tkpRz.cur; tkpRz = null; document.documentElement.classList.remove('resizing', 'tkrzing');
    if (h) { lsSet('hc_tkph', h); TKPH = h; }
  });
  document.addEventListener('dblclick', function (e) { if (e.target.closest && e.target.closest('.tkrz')) { lsSet('hc_tkph', 0); tkpFix(); } });
  /* 옆 판 왼쪽 경계(.tkrw) 끌기 = 판 폭(기억), 두 번 누르면 처음 폭 */
  var tkpRw = null;
  document.addEventListener('mousedown', function (e) {
    var g = e.target.closest && e.target.closest('.tkrw'); if (!g || e.button !== 0) return;
    var k = document.querySelector('.tkp:not(.dock)'); if (!k) return;
    var a = tkpAvail(); tkpRw = { x: e.clientX, w: TKP, a: a, max: Math.min(TKP_WMAX, Math.floor(a - TKP_BOARD * TKP_ZMIN)), cur: 0 };
    document.documentElement.classList.add('resizing', 'tkrwing'); e.preventDefault();
  });
  document.addEventListener('mousemove', function (e) {
    if (!tkpRw) return;
    var w = Math.round(Math.max(TKP_WMIN, Math.min(tkpRw.max, tkpRw.w - (e.clientX - tkpRw.x) / (window.ZM || 1)))), m = document.querySelector('.main.board.tkpon:not(.tkdock)');
    tkpRw.cur = w; if (m) { m.style.setProperty('--tkp-w', w + 'px'); m.style.setProperty('--tkp-z', tkpZ(tkpRw.a - w)); }
  });
  document.addEventListener('mouseup', function () {
    if (!tkpRw) return; var w = tkpRw.cur; tkpRw = null; document.documentElement.classList.remove('resizing', 'tkrwing');
    if (w) { lsSet('hc_tkpw', w); TKP = -1; tkpFixN = 0; tkpFix(); }
  });
  document.addEventListener('dblclick', function (e) { if (e.target.closest && e.target.closest('.tkrw')) { lsSet('hc_tkpw', 0); TKP = -1; tkpFixN = 0; tkpFix(); } });
}

/* ───────── 오른쪽 할 일 판 (수주 132, 12/21 사용자: Task 칸이 P\u004f 내용에 밀려 맨 밑으로 가 안 보임 → 시안 A · B · C 중 C) ─────────
 * 왼쪽 목록은 그대로, 판을 [P\u004f 카드 | 할 일 판] 둘로 나눔. 할 일 판 = 늘 펼쳐 둠 · 따로 스크롤.
 *   P\u004f마다 상자(.apr.tkpo): 머리 = 번호 · 제품 딱지 · P\u004f No. · 모델(n대) → 도착 · 남은 n. 누르면 왼쪽 판이 그 P\u004f로.
 *   안 = 한 장(수주 157, 사용자 "Task 1,2,3,4 쪼개진 거 하나로 합쳐 · 깔끔한 하나의 창처럼 · SCRAP PAPER 느낌"): P\u004f 하나 = 해결할 문제 한 줄 + 할 일 목록 하나 + 쓰는 줄 하나. 상자 · 사이 틈 없이 이어진 종이, P\u004f 는 머리 줄로만 나눔.
 *   줄은 판과 같은 함수(apC4 → apList → lineHtml) = 체크 · 우클릭 · 끌기 · 방향키 · Enter 가 그대로. 상자에 .apr[data-id] 를 붙여 기존 처리(closest('.apr'))가 그대로 먹음.
 * 켜지는 때(tkpCalc): 관리표(Dashboard) · 판 자리(.bpane) 폭이 P\u004f 카드 최소 1088 + 할 일 판 최소 520 이상. 좁은 창 · 폰(PC 버전 축소) · 프레젠테이션 · 간단히 보기 = 예전처럼 P\u004f 카드 밑 Task 카드.
 *   할 일 판 폭 = 남는 폭(520~640). 1920 · 목록 256 이면 576. 왼쪽 목록 폭은 안 건드림.
 * window.__tkpOff = 검사용(예전 배치로 — 기존 검사는 예전 배치 기준, 할 일 판 검사는 harness tkp: true) */
var TKP = 0, TKPM = '', TKPZ = 1, TKPH = 0;   // 이번에 그린 할 일 판: 폭(옆 판) · 배치('s' 옆 | 'd' 아래 | '' 없음) · P\u004f 카드 쪽 축소 배수 · 높이(아래 판). boardHtml 이 그릴 때마다 tkpSet 으로 정함
/* 수주 133(12/21 사용자 그림 "왜 할일이 안보이냐?" · "그러면 대부분 컴에서 못써" — 배율 110% + 넓힌 목록 + 브라우저 옆 창이면 판 자리가 1400쯤이라 132 의 기준 1608 에 못 미쳤음):
 *   폭 기준으로 켜고 끄지 않음. 판 자리 폭 a 에 따라
 *   ① a ≥ 1088 + 420            = 옆 판(폭 420~640), 카드 그대로
 *   ② 카드를 84% 까지만 줄이면 됨 = 옆 판 420 + P\u004f 카드 쪽만 조금 작게(--tkp-z, 선적 줄이 1068 밑으로는 못 줄어서)
 *   ③ 그보다 좁음(노트북 1280 · 1366 · 1440 · 1536) = 화면 아래에 붙는 판(.tkdock): 높이 --tkp-h, 위 경계를 끌어 조절(이 기기에 기억 hc_tkph), 안은 옆 판과 같은 목록
 *   없음 = (수주 136: 손가락 기기도 PC와 같음, 사용자 "뭐든 똑같이") · 판 자리 760 미만 · 높이 380 미만 · 프레젠테이션 · 간단히 보기 · 다른 탭 · 인쇄 */
var TKP_LW = 1144, TKP_NO = 36, TKP_BOARD = TKP_LW + TKP_NO + 14, TKP_MIN = 300, TKP_MAX = 400, TKP_ZMIN = 0.8, TKP_ZLAST = 0.55, TKP_DOCKW = 760, TKP_DOCKH = 380;
function tkpPane() { var b = document.querySelector('.main.board > .bpane'); var pr = document.documentElement.classList.contains('pres'); return b && b.clientWidth && (RD ? pr === (typeof presOn === 'function' && presOn()) : !pr) ? b : null; }   // 새 디자인은 프레젠테이션 판도 실제 폭으로 잼(켜고 끄는 순간만 어림)
function tkpAvail() {
  var b = tkpPane(); if (b) return b.clientWidth;
  var rw = TNAV ? 0 : railOff() ? 18 : parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--rail-w')) || 256;   // 처음 그리기 전 · 프레젠테이션에서 나올 때 = 어림(그린 뒤 tkpFix 가 실제 폭으로 다시 봄)
  if (RD && typeof presOn === 'function' && presOn()) rw = presNarrow() ? 16 : winW() <= 1880 ? (railOff() ? 0 : rw) : railOff() ? 24 : rw + 36;   // 프레젠테이션 틀 여백(rd/60-tiers.css): 좁은 폭 8씩, 노트북 폭 없음, 그 위 12씩 + 목록 사이 12
  return winW() / curZoom() - rw;
}
function tkpAvailH() {   // 탭 줄 아래 높이
  var b = tkpPane(), t = b && b.querySelector('.ctabs'), n = b && b.querySelector('.tn');   // 수주 138: 위 두 줄 탭(.tn)도 뺌
  return b ? b.clientHeight - (t ? t.offsetHeight : 0) - (n ? n.offsetHeight : 0) : winH() / curZoom() - 74 - 76;
}
/* 옆 판 폭(수주 134, 12/21 사용자 "할일 크기를 직접 조절하고 한번 조절한 사이즈로 고정 · 디폴트를 너무 넓지 않게"): 기본 520, 왼쪽 경계(.tkrw)를 끌면 그 폭을 기억(hc_tkpw).
 * 목록을 접어 자리가 남아도 판은 이 폭 그대로, 남는 폭은 P\u004f 카드 쪽. 자리가 모자라면 420(직접 더 좁혔으면 그 폭)까지 줄고 그다음은 카드 축소 → 아래 판.
 * 직접 끈 폭은 카드를 줄여서라도(0.84배까지) 지킴 */
var TKP_WMIN = 340, TKP_WMAX = 760;
function tkpPref() { var v = +lsGet('hc_tkpw', 0); return v ? Math.max(TKP_WMIN, Math.min(TKP_WMAX, v)) : TKP_MAX; }
function tkpDockH(H) { var sv = +lsGet('hc_tkph', 0) || Math.round(H * 0.42); return Math.max(140, Math.min(H - 200, sv)); }
function tkpCalc() {   // → { m, w, z, h }
  var off = { m: '', w: 0, z: 1, h: 0 };
  if (!SJ || RD || window.__tkpOff || tkpPrint || !apOn() || ui.miniView || ui.tplView || ui.tab !== 'board' || (typeof presOn === 'function' && presOn())) return off;   // RD(새 디자인) = 따로 뜬 할 일 판 없음, 할 일은 P\u004f 줄 안(아래 rdCalc)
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
function tkpSet() { var k = tkpCalc(); TKPM = k.m; TKP = k.w; TKPZ = k.z; TKPH = k.h; if (RD) rdSet(); return k; }
/* 수주 136 (12/21 사용자 상시 "중간 그 내용 열은 무슨일이 있어도 양옆칸에 밀려서 레이아웃이 바뀌면 싫어 — TEOS Oxide 가 좁히면 아랫줄, 늘리면 다시 올라오는 거"):
 * 가운데 P\u004f 칸은 늘 같은 폭(TKP_LW 1144)으로 배치하고, 자리가 모자라면 통째로 --tkp-z 배 축소만(남으면 가운데). 옆 판 · 아래 판 둘 다 */
function tkpStyle() { return (TKPM === 'd' ? '--tkp-h:' + TKPH + 'px' : '--tkp-w:' + TKP + 'px') + ';--tkp-z:' + TKPZ + ';--tkp-lw:' + TKP_LW + 'px'; }
/* 그린 뒤: 실제 판 폭으로 다시 따져 달라졌으면 한 번 더 그림(목록 접기 · 목록 폭 끌기 · 프레젠테이션 나오기) */
var tkpPrint = 0;   // 인쇄(Ctrl+P)하는 동안 = 예전 배치(P\u004f 카드 밑 Task 카드)로 종이에
/* 종이(178r16 · 수주 179, 검사 F160 · F016 · F019):
 *   새 디자인 = 화면과 같은 옆 배치(정보 표 | 할 일)를 A3 가로 폭에 딱 맞춰(rdCalc0 의 tkpPrint) — P\u004f 하나가 한 쪽 안에. 전에는 옛 배치(정보 표 밑에 할 일)라 P\u004f 하나가 두세 쪽이었음
 *   프레젠테이션에서 인쇄 = 어두운 틀 없이 보던 업체 · P\u004f 그대로(presOn 이 인쇄하는 동안만 꺼짐)
 *   한 쪽보다 긴 P\u004f 만 쪽을 나눔(.prtall). 안 그러면 통째로 다음 쪽으로 밀려 첫 쪽이 빈 쪽이 됐음 */
var PR_W = 1527;   // A3 가로 안쪽 폭(420 − 16mm). 지금 앱 종이 배치는 창 폭이 아니라 이 폭으로(52-sjap.js apbQ. 검사 F241: 1366 창에서 뽑으면 좁은 배치가 찍히고 왼쪽 PO 번호가 종이 밖으로 잘렸음)
var PR_H = 980;   // A3 가로 한 쪽 안쪽 높이 1062 에서 제목 · 업체 줄 뺀 것
function prHead() { if (RD) rdHeadH([].slice.call(document.querySelectorAll('.aptb .apr.rdb'))); }   // 머리 줄 높이는 종이 폭에서 다시 잼(검사 F249: 창에서 두 줄이던 높이가 종이에 남아 할 일 머리만 두꺼웠음). 끝난 뒤엔 창 폭에서 다시
function prTall() { [].forEach.call(document.querySelectorAll('.aptb .apr'), function (c) { c.classList.toggle('prtall', c.getBoundingClientRect().height / (window.ZM || 1) > PR_H); }); }
/* 여러 쪽에 걸친 P\u004f 는 쪽마다 맨 위에 업체 · P\u004f 번호 한 줄을 되풀이(192, 검사 F251: 둘째 쪽이 "5항차" 부터 시작해 어느 P\u004f 인지 몰랐음). 표 머리(table-header-group)만 쪽마다 되풀이되므로 인쇄하는 동안만 표로 감쌌다가 풂 */
function prRep(on) {
  [].forEach.call(document.querySelectorAll('.prrepw'), function (w) { var c = w.querySelector(':scope > .apr'); if (c) w.parentNode.insertBefore(c, w); w.remove(); });
  if (on && RD) [].forEach.call(document.querySelectorAll('.aptb .apr.prtall'), function (c) {
    var o = IX.cs[c.getAttribute('data-id')], co = o && IX.company[o.companyId]; if (!o) return;
    var w = document.createElement('div'), h = document.createElement('div'); w.className = 'prrepw'; h.className = 'prrep'; h.textContent = (co ? co.name + ' · ' : '') + caseTitle(o);
    c.parentNode.insertBefore(w, c); w.appendChild(h); w.appendChild(c);
  });
}
if (SJ) {
  window.addEventListener('beforeprint', function () { prHit = 1; pjHits(document); });   // 찾은 칸 표시(노란 면 + 먹색 글)는 화면에서만. 면만 지우면 먹색 머리 줄에서 먹색 글이 남아 P\u004f 번호가 안 보였음(검사 F442) → 표시를 통째로 뗐다가 되돌림
  window.addEventListener('afterprint', function () { prHit = 0; pjHits(document); });
  window.addEventListener('beforeprint', function () {
    if (tkpPrint || !document.querySelector('.main.sj.ap .aptb')) return;
    var sync = window.__apSync, b = document.querySelector('.bscroll'), top = b ? b.scrollTop : 0;
    var k = keepTake(true);
    tkpPrint = 1; document.documentElement.classList.add('prn'); window.__apSync = 1; try { keepRender(); } finally { window.__apSync = sync; }
    prKeep = k;   // 종이에 안 나오는 칸(새 디자인의 찾기 칸)은 인쇄하는 동안 초점이 풀림 → 끝난 뒤 되돌림
    prTop = top; prHead(); prTall(); prRep(true);
    var ae = document.activeElement; if (k && ae && ae !== document.body) { evHold = true; try { ae.blur(); } finally { evHold = false; } }   // 고른 칸의 굵은 테 · 커서는 종이에 안 나오게(검사 F252). 저장하지 않고 조용히 풀었다가 끝나면 prKeep 으로 되돌림
  });
  window.addEventListener('afterprint', function () {
    if (!tkpPrint) return; prRep(false); tkpPrint = 0; document.documentElement.classList.remove('prn'); keepRender(); prHead();
    if (prKeep && (!document.activeElement || document.activeElement === document.body)) { evHold = true; try { keepPut(prKeep); } finally { evHold = false; } }
    prKeep = null;
    var b = document.querySelector('.bscroll'); if (b) b.scrollTop = prTop;
  });
}
var prTop = 0, prKeep = null, prHit = 0;
/* 종이 맨 위 제목(검사 F251 F252): Dashboard = 사용자 양식 이름 + 고른 업체 · PO, 다른 탭 = 그 탭 이름. 전에는 어느 탭이든 "프로젝트 관리표 · Action Plan" 이었음 */
if (SJ) window.addEventListener('beforeprint', function () {
  var a = document.activeElement; if (!tkpPrint && a && a !== document.body && a.blur) a.blur();   // 다른 탭: 고른 칸의 굵은 테 · 커서가 종이에 찍히지 않게(검사 F252). 치던 글은 저장
  var t = document.querySelector('.ctabs .ctab[aria-selected="true"]'), k = t && t.getAttribute('data-tab'), s = '프로젝트 관리표 · Action Plan';
  if (ui.tplView === 5) s = tabLab('chlog'); else if (ui.miniView) s = '간단히 보기'; else if (k && k !== 'board') s = tabLab(k);
  else { var co = IX.company[ui.co], o = ui.only && IX.cs[ui.only]; if (co) s += ' · ' + co.name + (o ? ' · ' + caseTitle(o) : ''); }
  document.documentElement.style.setProperty('--pr-t', JSON.stringify(s));
});
var tkpFixN = 0;
function tkpFix() {
  if (!SJ || !mode || ui.tab !== 'board') return;
  if (RD ? rdKey(rdCalc()) === rdKey({ m: RDM, w: RDW, z: RDZ, c: RDC, n: RDN }) : tkpKey(tkpCalc()) === tkpKey({ m: TKPM, w: TKP, z: TKPZ, h: TKPH })) { tkpFixN = 0; return; }
  if (++tkpFixN > 2) { tkpFixN = 0; return; }   // 폭이 경계에서 오락가락해도 끝없이 돌지 않게
  if (composing || typing() && !RD && !untouched(document.activeElement)) pendingRender = true; else keepRender();   // 새 디자인: 칸을 고치던 중에 폴드를 접거나 화면을 돌려도 바로 새 배치로(검사 F107: 할 일 판이 화면 밖에 남았음). 한글 조합 중이면 끝난 뒤에
}
if (SJ) window.addEventListener('resize', function () { clearTimeout(tkpFix.t); tkpFix.t = setTimeout(function () { if (typeof presNwSync === 'function') presNwSync(); tkpFix(); if (RD) { rdTopBack(); rdTabL(); } }, 80); });
/* 새 디자인: 폴드를 접거나 펴고 아이패드를 돌려도 보던 자리 그대로(r21, 검사 F140: 굴린 px 만 남아서, 짧은 배치에서 보던 2번 PO 가 긴 배치에서는 1번 PO 한가운데였음).
 * 굴릴 때마다 맨 위에 보이던 PO · 구역 · 그 안에서의 비율을 적어 두고, 폭이 바뀐 뒤 그 자리로. 폭이 바뀌는 동안 저절로 굴러간 것은 안 적음 */
var rdTop = null, rdTopW = 0, rdTopHold = -1;   // rdTopHold = 폭이 바뀐 뒤 맞춰 놓은 자리. 판 끝이라 더 못 굴려 다른 구역이 맨 위에 보여도, 손으로 굴리기 전까지는 보려던 자리를 기억(다시 펴면 처음 보던 곳)
function rdTopEls(sc) { return ['.pob', '.rdtk', '.pohd'].reduce(function (L, k) { return L.concat([].filter.call(sc.querySelectorAll(k === '.rdtk' ? '.apr.rdb>.rdtk' : '.apr.rdb>.poh>' + k), function (e) { return e.offsetParent !== null; })); }, []); }   // PO 머리 줄은 위에 붙어 있어서 맨 나중에 봄
function rdTopY(sc) { var st = sc.querySelector('.bstick'), y = sc.getBoundingClientRect().top; return st && getComputedStyle(st).position === 'sticky' ? st.getBoundingClientRect().bottom : y; }
function rdTopKey(e) { var r = e.closest('.apr'); return [r.getAttribute('data-id'), (e.className.match(/\b(pob\w+|pohd|rdtk)\b/) || [''])[0]]; }
function rdTopAt(sc) {   // 맨 위에 걸린 P\u004f · 구역 · 그 안에서의 비율. 맨 위면 null
  if (sc.scrollTop < 4) return null;
  var y = rdTopY(sc) + 2, L = rdTopEls(sc), b = null; L.some(function (e) { var r = e.getBoundingClientRect(); if (r.bottom > y && r.top <= y && !b) b = { k: rdTopKey(e), f: (y - r.top) / Math.max(1, r.height) }; return !!b; });
  if (!b) L.forEach(function (e) { var r = e.getBoundingClientRect(); if (r.top > y && (!b || r.top < b.t)) b = { k: rdTopKey(e), f: 0, t: r.top }; });
  return b;
}
function rdTopGo(sc, t, done) {   // 그 P\u004f · 구역으로
  var n = 0;
  (function go() {
    var c = sc.querySelector('.apr.rdb[data-id="' + t.k[0] + '"]'), e = c && ([].filter.call(c.querySelectorAll('.' + (t.k[1] || 'pohd')), function (x) { return x.offsetParent !== null; })[0] || c);
    if (e) { var r = e.getBoundingClientRect(), f = Math.min(t.f, .98); sc.scrollTop += (r.top + r.height * f - rdTopY(sc) - 2) / (window.ZM || 1); }
    if (++n < 3) setTimeout(go, 60); else if (done) done(e);   // 화면 밖이라 아직 안 잰 P\u004f 는 그려지며 높이가 바뀜 → 두 번 더 맞춤
  })();
}
function rdTopSee() {
  var sc = document.querySelector('.main.rdon .bscroll'); if (!sc || tkpPrint) return; if (rdTopW && rdTopW !== winW()) return;
  if (rdTopHold >= 0 && Math.abs(sc.scrollTop - rdTopHold) < 2) return; rdTopHold = -1;
  rdTopW = winW(); rdTop = rdTopAt(sc);
}
function rdTopBack() {
  var sc = document.querySelector('.main.rdon .bscroll'), was = rdTopW; if (!sc || !was || was === winW()) return;
  if (!rdTop) { rdTopW = winW(); return; }
  rdTopGo(sc, rdTop, function (e) { rdTopW = winW(); rdTopHold = sc.scrollTop; var a = document.activeElement; if (e && a && /^(INPUT|TEXTAREA)$/.test(a.tagName) && sc.contains(a)) a.scrollIntoView({ block: 'nearest' }); });
}
if (RD && typeof document !== 'undefined') document.addEventListener('scroll', function (e) { if (e.target.classList && e.target.classList.contains('bscroll')) { clearTimeout(rdTopSee.t); rdTopSee.t = setTimeout(rdTopSee, 60); } }, true);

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
  var inner = '<div class="tkpoh">' + apFoldBtn(c, 'tk', '할 일') +
    '<button type="button" class="tkpgo" data-a="tkpGo" data-id="' + c.id + '" title="' + (TKPM === 'd' ? '위' : '왼쪽') + ' 화면을 이 P\u004f로 옮기기">' + (TKPM === 'd' && !tkpFull && IX.company[c.companyId] ? '<span class="tkpco">' + esc(IX.company[c.companyId].name) + '</span>' : '') + '<span class="tkpno ' + poNoK(poNo(c)) + '">' + poNo(c) + '</span>' + sjRailKinds(c) +
    (rfqIs(c) ? '<b>RFQ</b>' : '<span class="tkpk">P\u004f No.</span>' + (num ? '<b>' + esc(num) + '</b>' : '<b class="need' + (bangIsOff(c, 'apf-pjPo') ? ' nb' : ' bang') + '">확인 필요</b>')) + '<span class="tkpsum">' + tkpSum(c) + '</span></button>' +
    '<span class="tkpn' + (n ? '' : ' z') + '" title="지금 할 줄 ' + n + '개 (하위 · 만약 · 차례가 안 온 줄은 안 셈)">남은 ' + n + '</span></div>' +
    (fold ? '' : '<div class="apg tk4 tkst"><div class="aptk">' + apC4(c, lots, false, live) + '</div></div>');   // 수주 157: PO 하나 = 목록 하나(옆 판 · 아래 판 같게)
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
  tkpFix(); if (RDM) rdAfter();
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

/* ───────── 새 디자인(RD · suju/new/, 12/22): P\u004f 한 줄 = [정보 표(전부 펼침) | 그 P\u004f 할 일] ─────────
 * 사용자 12/22 18:20 "아예 아무것도 없다 생각하고 · 한눈에 웬만한 정보가 보이되 쑤셔 넣지 말고 · 칠러 · 스크러버 파는 사람이라 생각하고".
 * 168r3(12/22 20:37 사용자 "레이아웃만 바꿨네 · 기본정보들이 엄청 중요한건데 접어버리고 · 기본 정보들을 깔끔하면서도 모든 내용 다 담고 싶었던 건데"):
 *   정보 표는 처음부터 전부 펼침. 표 자체를 새로 짬(css/rd/30-sheet.css: 머리 한 줄 + 가지런한 칸). 요약 한 줄은 직접 접은 P\u004f 에만.
 * P\u004f 하나 = 가로 한 줄(.apr.rdb): [정보 표(.poh) | 그 P\u004f 할 일(.rdtk)]. 번호 딱지는 머리 줄 맨 앞.
 * 자리 = 판 자리(.bpane) 폭 a 에서
 *   ① 아주 넓으면(3440 와이드 등) 정보 표를 두 단으로: [1 기본] | [2 선적 · 3 Set-up] | 할 일 → 한 화면에 P\u004f 여러 개가 전부 보임(.rd2)
 *   ② 보통(1920): 정보 표 한 단(TKP_LW) + 할 일 = 남는 폭(300 ~ 460). 끌어서 정했으면(hc_rdtw) 그 폭
 *   ③ 모자라면 할 일을 300까지 먼저 줄이고, 그다음 정보 표만 통째 축소(--rd-z) — 12/21 사용자 "할 일 폭부터 줄이고 그다음 가운데 축소 · 아래로 내리지 마"
 *   ③-1 창 폭 1500 밑(아이패드 가로 · 작은 노트북, 178r15): 통째 축소하면 글씨가 7 ~ 9px 이 됨(검사 F137) → 줄이지 않고 정보 표 칸을 폭에 맞춰 다시 놓음(.rdn = 50-narrow.css 의 .rdv 표 그대로), 할 일은 그대로 옆. 표 폭 · 칸 배치는 창 폭으로만 정하고, 목록 · 할 일 폭을 끌면 그 표를 통째로만 줄임(12/21 사용자 "양옆 폭 때문에 절대 안 바뀜")
 *   ④ 그보다 좁으면(폰 · 폴드 · 태블릿 세로) 아래로 쌓음(.rdv · .rdp): 정보 표 칸을 폭에 맞춰 다시 흘림(글씨 크기 그대로)
 *   종이(인쇄) = ② 를 A3 가로 폭에 맞춘 것
 * 간단히 보기 · 검사(__tkpOff) = 예전 줄(P\u004f 카드 밑 Task 카드) 그대로 */
var RDM = '', RDW = 0, RDZ = 1, RDSUM = false, RDC = 1, RDN = 0;   // RDN = 옆 배치인데 정보 표를 줄이지 않고 다시 놓은 폭(0 = 모니터 배치) · RDM 's' 옆(모니터) | 'v' 넓은 폰(폴드 펼침 · 태블릿 세로 · 좁은 창) | 'p' 폰 | '' 예전 줄(프레젠테이션 · 인쇄 · 검사). RDC = 정보 표 단 수(1 | 2)
var RD_NO = 34, RD_PAD = 30, RD_TMIN = 300, RD_TDEF = 400, RD_TCAP = 460, RD_TCAP2 = 600, RD_TMAX = 760, RD_ZSOFT = 0.9, RD_TWMIN = 240, RD_PW = 620, RD_LW2 = 1144, RD_NW = 1500, RD_NLW = 760, RD_NMIN = 640, RD_NSD = 348, RD_NV = 900, RD_NX = 690, RD_WIDE = 2200, RD_PRW = 1526;   // RD_NW 창 폭이 이보다 좁으면 표를 다시 놓음(.rdn). 그 표 폭 = 창 폭 - 348(목록 띠 18 + 여백 30 + 할 일 300), 640 ~ 760. 남는 자리는 할 일 460 까지 → 그다음 양옆
function rdPref() { var v = +lsGet('hc_rdtw', 0); return v ? Math.max(RD_TWMIN, Math.min(RD_TMAX, v)) : 0; }
function rdFl(z) { return Math.floor(z * 1000) / 1000; }
function rdLw(c) { return c === 2 ? TKP_LW + RD_LW2 : TKP_LW; }   // 정보 표 배치 폭(두 단 = 기본 TKP_LW + 선적 · Set-up RD_LW2, 사이 선은 오른쪽 단 안쪽)
function rdCalc() {
  var k = rdCalc0(); if (tkpPrint || typeof presOn === 'function' && presOn()) return k;   // 프레젠테이션 목록은 제 기억대로(61-pres.js), 여기서 접었다 펴지 않음
  if (!RD || winW() / curZoom() < RD_RAILW || lsGet('hc_railoff', 0)) { if (rdSq) { rdSq = false; applyRailOff(); k = rdCalc0(); } return k; }
  if (!rdSq) { if (k.m === 'v') { rdSq = true; applyRailOff(); k = rdCalc0(); } return k; }
  if (!k.m) return k;   // 다른 탭 · 프레젠테이션: 그대로 둠
  var rw = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--rail-w')) || 256;
  if (tkpAvail() - (rw - 18) >= TKP_LW * TKP_ZLAST + RD_TMIN + RD_PAD + 40) { rdSq = false; applyRailOff(); k = rdCalc0(); if (k.m === 'v') { rdSq = true; applyRailOff(); k = rdCalc0(); } }
  return k;
}
function rdCalc0() {
  var off = { m: '', w: 0, z: 1, c: 1 };
  if (typeof rdPcvSync === 'function') rdPcvSync();
  if (!RD || window.__tkpOff || !apOn() || ui.miniView || ui.tplView || ui.tab !== 'board') return off;   // 프레젠테이션도 같은 배치(r18): 옛 배치는 PO 하나가 화면 두 개를 넘고 칸 사이가 비어 있었음
  if (tkpPrint) return { m: 's', w: RD_PRW - TKP_LW - 2, z: 1, c: 1 };   // 종이: 정보 표 1배 + 할 일 = A3 가로 안쪽 폭(404mm = 1526)
  var a = tkpAvail() - RD_PAD, pref = rdPref(), room = a, w, z, L2 = rdLw(2);
  if (a + RD_PAD < RD_PW) return { m: 'p', w: 0, z: 1, c: 1 };
  if (room - L2 >= Math.max(RD_TDEF, pref)) return { m: 's', w: pref || Math.min(RD_TCAP2, Math.floor(room - L2)), z: 1, c: 2 };   // 두 단: 줄이지 않고 들어갈 때만
  var W = winW() / curZoom(), lw;
  if (W < RD_NW) {
    if (W < RD_NV) return { m: 'v', w: 0, z: 1, c: 1 };   // 창을 반으로 쪼갠 폭(1920 의 반 = 960)도 할 일은 옆(r19, 검사 F052 · 12/21 사용자 "할 일을 아래로 내리지 마"). 그 밑(펼친 폴드 · 세로 아이패드)만 아래로
    lw = Math.min(RD_NLW, Math.max(RD_NMIN, Math.floor(W - RD_NSD)));   // 창 폭으로만 정함
    w = pref || Math.max(RD_TMIN, Math.min(RD_TCAP, Math.floor(room - lw))); z = (room - w) / lw;
    if (z < TKP_ZLAST) { w = Math.max(RD_TMIN, Math.floor(room - lw * TKP_ZLAST)); z = (room - w) / lw; }
    return z >= TKP_ZLAST ? { m: 's', w: w, z: Math.min(1, rdFl(z)), c: 1, n: lw } : { m: 'v', w: 0, z: 1, c: 1 };
  }
  /* 한 단: 남는 자리가 넉넉하면(400 이상) 정보 표 1배 + 할 일 = 남는 만큼(460까지). 모자라면 정보 표를 0.9배까지만 살짝 줄여 할 일 폭(400 → 300)을 지키고, 그다음은 정보 표를 더 줄임 */
  if (pref) { w = pref; z = (room - w) / TKP_LW; if (z < TKP_ZLAST) { w = Math.max(RD_TMIN, Math.floor(room - TKP_LW * TKP_ZLAST)); z = (room - w) / TKP_LW; } }
  else if (room - TKP_LW >= RD_TDEF) { w = Math.min(W >= RD_WIDE ? RD_TCAP2 : RD_TCAP, Math.floor(room - TKP_LW)); z = 1; }   // 460 까지만: 목록을 접어 자리가 남아도 할 일은 안 넓어짐(12/21 사용자 "리스트를 접으면 할일도 같이 너무 늘어나"). 더 넓게는 경계를 끌어서(기억)
  else { w = Math.max(RD_TMIN, Math.min(RD_TDEF, Math.floor(room - TKP_LW * RD_ZSOFT))); z = (room - w) / TKP_LW; }
  if (z >= TKP_ZLAST) return { m: 's', w: w, z: Math.min(1, rdFl(z)), c: 1 };
  return { m: 'v', w: 0, z: 1, c: 1 };
}
function rdKey(k) { return k.m + '|' + k.w + '|' + k.z + '|' + (k.c || 1) + '|' + (k.n || 0) + (rdNoteR(k) ? '|x' : ''); }
function rdNoteR(k) { return !tkpPrint && (k.n ? k.n >= RD_NX : k.m === 'v' && tkpAvail() - RD_PAD >= RD_NX); }   // 다시 놓은 폭이라도 표가 700 쯤이면 비고는 금액 오른쪽(모델마다 한 줄씩 덜 씀, r20, 검사 F240)
function rdSet() { var k = rdCalc(); RDM = k.m; RDW = k.w; RDZ = k.z; RDC = k.c || 1; RDN = k.n || 0; rdTabL(); return k; }
/* 넓은 모니터에서 다른 탭도 Dashboard 카드와 같은 왼쪽 선에서 시작: 지금 창 · 배율 · 할 일 폭이면 Dashboard 카드가 얼마나 넓을지 재서 --rd-bw 로(수주 199, 검사 F415: 브라우저 폭으로만 정해서 배율 120% 면 탭을 넘길 때 500px 뛰었음). css/rd/60-tiers.css */
function rdTabL() {
  if (!RD || !ui.tplView) return; var t = ui.tplView, mv = ui.miniView, k; ui.tplView = 0; ui.miniView = 0; try { k = rdCalc0(); } finally { ui.tplView = t; ui.miniView = mv; }   // 카드로 모아 보기에서 바로 넘어와도 같은 자리(검사 F446)
  document.documentElement.style.setProperty('--rd-bw', (k.m === 's' ? Math.round((k.n || rdLw(k.c)) * k.z) + k.w + 2 : 9999) + 'px');
}
/* rdh2 = 표가 756 보다 좁음: PO 머리 줄은 늘 두 줄(단계 · 번호 · 날짜 / 제품 · 종류). 전에는 폭 1050 ~ 1100 에서 PO 마다 한 줄이거나 "PO 종류"만 혼자 떨어졌음(수주 194, 검사 F298) */
function rdCls() { return ' rdon rd' + RDM + (RDC === 2 ? ' rd2' : '') + (RDN ? ' rdn' + (RDN < 756 ? ' rdh2' : '') : '') + (rdNoteR({ m: RDM, n: RDN }) ? ' rdxr' : ''); }
function rdStyle() { return '--rd-tw:' + RDW + 'px;--rd-z:' + RDZ + ';--rd-lw:' + (RDN || rdLw(RDC)) + 'px;--rd-la:' + TKP_LW + 'px;--rd-lb:' + RD_LW2 + 'px;--rd-no:' + RD_NO + 'px'; }
function rdPos() { var full = !!ui.co, list = full ? [IX.company[ui.co]] : companies(), P = []; list.forEach(function (co) { if (co) P = P.concat(tkpPos(co, full)); }); return P; }

/* 접은 P\u004f 의 한 줄 요약(보여 주기만 · 누르면 펼침): 무엇을 몇 대 · 언제 나가서 언제 닿는지 · 어디로 · 목표.
 * 사용자 12/22 "한눈에 웬만하면 모든 정보 · 너무 많이 쑤셔 넣지는 말고 · 파는 사람이 바로바로 봤을 때" → 다 접으면 P\u004f 가 한 줄씩 대장처럼 보임. 글은 왼쪽 목록 P\u004f 줄(sjRailPo)과 같은 자료 */
function rdDay(v) { var t = pohDayT(v, false) || pjDayOf(v); return t ? fmtYMD(t) : String(v || '').trim(); }
function rdVal(v) { return v ? '<b>' + esc(v) + '</b>' : '<b class="rdgx">확인 필요</b>'; }
function rdDigest(c, ph) {
  var lots = pohLots(c), rows = lots.length ? lots : [c], k = -1, M = [];
  rows.forEach(function (l, i) { if (k < 0 && !l.pjShipDone && (!l.closed || c.closed)) k = i; });
  try { M = pohMods(c, lots).filter(function (x) { return String(x.m || '').trim() || String(x.q || '').trim(); }); } catch (e) { M = []; }
  var ms = M.map(function (x) { var m = String(x.m || '').trim() || '모델 ?', q = qtyBare(x.q); return m + (q ? ' ' + q + '대' : ''); }).join(' · ');
  var nx = rows[k], when = k < 0 ? '<i>출하</i><b>모두 끝남</b>' : (lots.length > 1 ? '<em>' + (k + 1) + '/' + lots.length + ' \ud56d\ucc28</em>' : '') + '<i>출하</i>' + rdVal(rdDay(nx.pjShip)) + '<span class="rdga" aria-hidden="true">→</span><i>도착</i>' + rdVal(rdDay(nx.date));
  var dest = sjRailDestOf(c, String(c.pjPlace || '').trim()), goal = typeof poGoalVal === 'function' ? poGoalVal(c) : c.pjGoal || '', rq = rfqIs(c), pn = ph ? sjPoNum(c) : '';
  var cell = function (cls, lab, v) { return '<span class="rdgc ' + cls + '"><i>' + lab + '</i>' + v + '</span>'; };
  return '<div class="rdg"' + (ph ? '' : ' data-a="apFold" data-k="pc" data-id="' + c.id + '" title="눌러서 정보 표 펼치기"') + '>' +
    (ph && !rq && !(pn && String(c.name || '').indexOf(pn) >= 0) ? cell('rdg-po', 'P\u004f No.', rdVal(pn)) : '') +   // 폰 뼈대: 이름 줄에 P\u004f 번호가 이미 보이면(이름 = 번호가 보통) · RFQ 면(이름 줄 딱지) 다시 안 적음
    cell('rdg-m', '장비', rdVal(ms)) + '<span class="rdgc rdg-w">' + when + '</span>' + cell('rdg-d', '도착지', rdVal(dest)) + cell('rdg-g', '목표', rdVal(String(goal || '').trim())) +
    (ph ? '' : '<span class="rdgc rdg-o" aria-hidden="true">정보 표<svg viewBox="0 0 16 16"><path d="M4 6l4 4 4-4"/></svg></span>') + '</div>';
}
function rdNext(c, n) {   // 접은 할 일 자리 = 지금 할 일 한 줄(체크 안 된 줄 중 맨 위 · 우클릭으로 정한 줄, 40-board nowLineId)
  var id = nowLineId(c.id), it = id && IX.item[id];
  return '<div class="rdnx" data-a="apFold" data-k="tk" data-id="' + c.id + '" title="눌러서 할 일 펼치기"><i>다음</i>' + (it ? '<b>' + esc(itemText(it)) + '</b>' : '<b class="rdgx">' + (n ? '\ud56d\ucc28별 할 일 ' + n + '개' : '남은 할 일 없음') + '</b>') + '</div>';
}
/* 요약 보기의 \ud56d\ucc28 묶음 머리: 그 \ud56d\ucc28가 언제 나가서 언제 닿는지 · 무엇을 몇 대(보여 주기만, 고치는 곳은 정보 표 ② 선적) */
function rdLotFacts(l) {
  var m = String(l.model || '').trim(), q = qtyBare(l.qty), mq = m || q ? (m || '모델 ?') + (q ? ' ' + q + '대' : '') : '';
  var w = l.pjShipDone ? '<i>출하</i><b class="rdok">끝남</b>' : '<i>출하</i>' + rdVal(rdDay(l.pjShip));
  var t = '출하 ' + (l.pjShipDone ? '끝남' : rdDay(l.pjShip) || '확인 필요') + ' → 도착 ' + (rdDay(l.date) || '확인 필요') + (mq ? ' · ' + mq : '');
  return '<span class="rdlf" title="' + esc(t) + '"><span class="rdlw">' + w + '<span class="rdga" aria-hidden="true">→</span><i>도착</i>' + rdVal(rdDay(l.date)) + '</span>' + (mq ? '<span class="rdlm">' + esc(mq) + '</span>' : '') + '</span>';   // 날짜 덩어리(.rdlw) | 모델 · 대수(.rdlm): 묶음이 좁으면 모델이 다음 줄로 내려감(… 로 안 잘림)
}

function rdC4(c, lots, live, fp) { RDSUM = !!fp; try { return apC4(c, lots, false, live); } finally { RDSUM = false; } }
function rdRowHtml(c, open, live, fp, ft) {   // 어느 폭에서나 같은 뼈대: 번호 딱지 · 정보 표 · (접었으면 요약 한 줄) · 할 일. 옆으로 놓을지 아래로 쌓을지는 CSS(.rds · .rdv · .rdp)
  var lots = apLots(c), n = tkpLeft(c);
  var tk = '<div class="rdtk tkp">' + (RDM === 's' ? '<div class="rdrw" title="끌어서 할 일 폭 조절 · 두 번 누르면 처음 폭" aria-hidden="true"></div>' : '') +
    '<div class="tkpoh rdth">' + apFoldBtn(c, 'tk', '할 일') + '<b class="rdtt">할 일</b><span class="rdtp">' + esc(caseTitle(c)) + '</span><span class="tkpn' + (n ? '' : ' z') + '" title="지금 할 줄 ' + n + '개 (하위 · 만약 · 차례가 안 온 줄은 안 셈)">남은 ' + n + '</span></div>' +
    (ft ? rdNext(c, n) : '<div class="apg tk4 tkst"><div class="aptk">' + rdC4(c, lots, live, fp) + '</div></div>') + '</div>';
  return '<div class="apr rdb' + (c.closed ? ' closed' : '') + (fp ? ' fp' : '') + (ft ? ' ft' : '') + '" data-id="' + c.id + '">' + poNoHtml(c) + pohHtml(c, open, live) + (fp ? rdDigest(c) : '') + tk + '</div>';
}
/* 할 일 줄에 올리면 뜨는 단추 묶음(.tail: 담당자 · 하위 · 연결 · ✕)이 글을 덮거나, 글을 누른 손에 대신 눌리는 것 막기(수주 179, 두 앱. 검사 F074 · F221)
 *   ① 글을 덮는 줄(.tlov): 글 위에 있는 동안은 안 뜨고, 글이 끝난 자리나 그 오른쪽(날짜 · 담당자)으로 가면 뜸(.tlon). 뜬 뒤에는 단추까지 가는 동안 그대로
 *   ② 막 뜬 단추가 글을 누르던 손에 대신 눌리는 것은 여기서 안 막음 = 모든 단추에 똑같이 거는 28-press.js · build.js hovWait 가 맡음(수주 193)
 *   덮는지는 줄에 올라올 때 한 번만 재고, 그 뒤는 마우스 자리만 봄 */
if (SJ && typeof document !== 'undefined') (function () {
  var cur = null, id = '', m = null, on = false, was = null, X = 0, Y = 0;
  function measure(ln) {
    var t = ln.querySelector(':scope>.tail'), x = ln.querySelector(':scope>.tx'); if (!t || !x || t.getBoundingClientRect().width > 2) return null;   // 폭 0 자리에서 왼쪽으로 뻗는 묶음만(좁은 화면은 늘 제자리에 보임)
    var l, r, a, b, end = -Infinity, box = ln.closest('.tkp'), z = window.ZM || 1;
    var rect = function () { l = a = Infinity; r = b = -Infinity; [].forEach.call(t.querySelectorAll('button'), function (q) { var k = q.getBoundingClientRect(); if (!k.width) return; l = Math.min(l, k.left); r = Math.max(r, k.right); a = Math.min(a, k.top); b = Math.max(b, k.bottom); }); };
    ln.classList.remove('tltight'); t.style.transform = ''; rect(); if (l === Infinity) return null;
    if (box) {   // 딱지가 많은 줄: 앞쪽 단추가 판 왼쪽 밖으로 나가 안 눌리던 것(수주 186, 검사 F246) → 좁은 단추로(담당자는 옆 PIC 딱지가 같은 일을 함), 그래도 모자라면 판 안으로 당김
      var bl = box.getBoundingClientRect().left + 2; if (l < bl) { ln.classList.add('tltight'); rect(); if (l < bl) { t.style.transform = 'translateX(' + Math.ceil((bl - l) / z) + 'px)'; rect(); } }
    }
    var g = document.createRange(); g.selectNodeContents(x);
    [].forEach.call(g.getClientRects(), function (k) { if (k.width > 1 && k.right > l + 1 && k.left < r - 1 && k.bottom > a + 3 && k.top < b - 3) end = Math.max(end, k.right); });
    return { l: l, r: r, a: a, b: b, cov: end > -Infinity, from: end + 4 < r - 10 ? end + 4 : ln.getBoundingClientRect().right - r > 14 ? r : r - 12 };
  }
  function see(ln, e) {
    if (ln !== cur) {   // 다시 그려져 같은 줄이 새로 생긴 것이면(마우스는 그 자리) 뜬 채로 이어 감
      var k = ln ? ln.getAttribute('data-id') || '' : '', same = !!k && (k === id || !!was && was.id === k && Math.abs(e.clientX - was.x) < 3 && Math.abs(e.clientY - was.y) < 3);
      if (id && !same) was = { id: id, x: X, y: Y, on: on };
      on = same ? k === id ? on : was.on : false; cur = ln; id = k; m = ln ? measure(ln) : null; if (ln) ln.classList.toggle('tlov', !!(m && m.cov));
    }
    X = e.clientX; Y = e.clientY;
    var want = !!m && (!m.cov || X >= (on ? m.l - 8 : m.from));
    on = want; if (ln && m && m.cov) ln.classList.toggle('tlon', on);
  }
  ['mousemove', 'mouseover'].forEach(function (k) { document.addEventListener(k, function (e) { if (e.target.closest) see(e.target.closest('.ln'), e); }, { passive: true }); });
})();

/* 그린 뒤: 업체 화면의 붙박이 머리 높이(--rd-st) = 정보 표 · 할 일 머리가 그 밑에 붙음 */
var rdStOb = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(function () {   // 그린 뒤에 붙박이 머리 높이가 바뀌어도(발표 화면이 켜지며 찾기 · 메모가 숨음, 메모가 길어짐) 밑에 붙는 줄이 따라감: 폴드 발표 화면에서 PO 이름 줄이 64px 아래에 떠 있었음(수주 199)
  var m = document.querySelector('.main.board.rdon'), st = m && m.querySelector('.bscroll>.bstick'); if (!st || !st.offsetHeight) return;
  var v = Math.round(st.getBoundingClientRect().height / (window.ZM || 1)) + 'px'; if (m.style.getPropertyValue('--rd-st') !== v) m.style.setProperty('--rd-st', v);
}) : null;
function rdAfter() {
  var m = document.querySelector('.main.board.rdon'); if (!m) return;
  var st = m.querySelector('.bscroll>.bstick'), h = st ? Math.round(st.getBoundingClientRect().height / (window.ZM || 1)) : 0, v = h + 'px';
  if (m.style.getPropertyValue('--rd-st') !== v) m.style.setProperty('--rd-st', v); if (rdStOb) { rdStOb.disconnect(); if (st) rdStOb.observe(st); }
  var pb = m.querySelector('.bstick>.pjtop>.pjbar'), pw = pb && getComputedStyle(pb).position === 'absolute' ? Math.ceil(pb.offsetWidth) + 14 + 'px' : '0px';   // 수주 174(검사 F096): 머리 줄 오른쪽에 떠 있는 프레젠테이션 · 찾기 폭만큼 머리 줄을 비워 둠(업체 메모 · + PO 추가가 그 밑에 깔렸음)
  if (m.style.getPropertyValue('--rd-pjw') !== pw) m.style.setProperty('--rd-pjw', pw);
  var bm = m.querySelector('.btop .bmemo'); if (bm && bm.scrollHeight > bm.clientHeight + 1) { autoH(bm); if (st) { v = Math.round(st.getBoundingClientRect().height / (window.ZM || 1)) + 'px'; m.style.setProperty('--rd-st', v); } }   // 자리를 비운 뒤 메모 폭이 줄었으면 높이도 다시(아랫줄이 잘렸음)
  var sc = m.querySelector('.bscroll'), vh = sc ? sc.clientHeight + 'px' : '';   // 수주 173(검사 F146): 판 높이 = 키 큰 P\u004f 를 굴려 내려가는 동안 그 P\u004f 할 일이 머리 밑에 붙어 따라오게(높이를 넘으면 할 일만 따로 굴림)
  if (vh && m.style.getPropertyValue('--rd-vh') !== vh) m.style.setProperty('--rd-vh', vh);
}
if (RD && typeof window !== 'undefined') window.addEventListener('resize', function () { if (typeof applyRailOff === 'function') applyRailOff(); rdAfter(); });
if (RD && typeof document !== 'undefined') (function () {
  var g = null;
  document.addEventListener('pointerdown', function (e) {
    var t = e.target.closest && e.target.closest('.rdrw'); if (!t || e.button !== 0 || e.pointerType === 'touch' || RDM !== 's') return;   // 손가락은 안 받음: 손잡이가 바로 옆 체크 칸을 누른 것을 가로챔(r20에서 재 봄)
    var a = tkpAvail() - RD_PAD, lw = RDN || rdLw(RDC); g = { x: e.clientX, w: RDW, a: a, lw: lw, max: Math.min(RD_TMAX, Math.floor(a - lw * (RDC === 2 ? 1 : TKP_ZLAST))), cur: 0 };
    document.documentElement.classList.add('resizing', 'tkrwing');
  });
  document.addEventListener('mousedown', function (e) { if (e.target.closest && e.target.closest('.rdrw')) e.preventDefault(); });   // 글이 골라지지 않게
  document.addEventListener('pointermove', function (e) {
    if (!g || !g.cur && Math.abs(e.clientX - g.x) < 4) return;
    var w = Math.round(Math.max(RD_TWMIN, Math.min(g.max, g.w - (e.clientX - g.x) / (window.ZM || 1)))), m = document.querySelector('.main.board.rdon');
    g.cur = w; if (m) { m.style.setProperty('--rd-tw', w + 'px'); m.style.setProperty('--rd-z', Math.min(1, rdFl((g.a - w) / g.lw))); }
  });
  ['pointerup', 'pointercancel'].forEach(function (k) { document.addEventListener(k, function () {   // 마우스 · 펜. 브라우저가 가져가면(pointercancel) 폭은 그대로
    if (!g) return; var w = g.cur; g = null; document.documentElement.classList.remove('resizing', 'tkrwing');
    if (w && k === 'pointercancel') { RDW = -1; tkpFixN = 0; tkpFix(); } else if (w) { lsSet('hc_rdtw', w); RDW = -1; tkpFixN = 0; tkpFix(); }
  }); });
  document.addEventListener('dblclick', function (e) { if (e.target.closest && e.target.closest('.rdrw')) { lsSet('hc_rdtw', 0); RDW = -1; tkpFixN = 0; tkpFix(); } });
})();

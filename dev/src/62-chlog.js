/* ───────── 업데이트 내역 탭 (수주 12/20 사용자: "탭 하나 만들어서 업데이트 내역 좀 텍스트로 내놔라") ─────────
 * 위쪽 크롬 탭(ui.tplView 5). 늘 맨 오른쪽 고정 · 끌어 옮기는 탭 아님 · 다른 탭과 다른 색(12/20 사용자 "항상 제일 오른쪽 탭으로 고정하고 색깔은 다른 색으로"). 자료 = 빌드 때 dev/changes.json 에서 이 앱 몫을 그대로 묶어 넣은 HC_CHANGES(읽기만, 저장 X).
 * 최신 버전부터, 버전마다 바뀐 것을 번호 줄로(사용자 "웬만하면 넘버링"). 지금 쓰는 버전엔 작은 "지금 버전" 딱지. */
function chlogTab() { return '<button type="button" role="tab" class="ctab chlogtab' + (verNew() ? ' hasnew' : '') + '" data-a="clView" aria-selected="' + (ui.tplView === 5) + '" title="' + (verNew() ? '새 버전이 있어. 다음에 열 때 저절로 바뀌고, 여기를 누르면 지금 바꿀 수 있어' : '버전마다 바뀐 것') + '">업데이트 내역</button>'; }
/* 버전 배포 날짜 · 시간(KST) "2026.12.20 13:23" → "2026.12.20(일) 13:23" (12/20 사용자 "업데이트 내역에 시간도 써, 날짜랑") */
function chlogAtTx(v) {
  var m = /^(\d{4})\.(\d{1,2})\.(\d{1,2}) (\d{1,2}:\d{2})$/.exec(String(v || '')); if (!m) return '';
  return m[1] + '.' + (+m[2]) + '.' + (+m[3]) + '(' + WD[new Date(+m[1], +m[2] - 1, +m[3]).getDay()] + ') ' + m[4];
}
function chlogList() {
  var C = (typeof HC_CHANGES === 'object' && HC_CHANGES) || {}, cur = (window.HC_CONFIG && HC_CONFIG.build) || 0;
  return Object.keys(C).map(Number).filter(function (n) { return n && n <= cur && Array.isArray(C[n]); }).sort(function (a, b) { return b - a; }).map(function (n) { return { n: n, L: C[n].map(String), at: chlogAtTx(typeof HC_CHANGES_AT === 'object' && HC_CHANGES_AT ? HC_CHANGES_AT[n] : '') }; });
}
/* 새 디자인 번호 줄 가운데 "수주 195 와 같은 고침"은 버전 목록에 그대로 있어 뺌(수주 196, 검사 F386: 맨 위가 이 줄들뿐이라 무엇이 바뀌었는지 안 보였음) */
function chlogRn(R) { var o = {}, k = 0; Object.keys(R).forEach(function (n) { var L = Array.isArray(R[n]) ? R[n].filter(function (t) { return !/^수주 \d+ ?[와과] 같은 고침/.test(t); }) : []; if (L.length) { o[n] = L; k++; } }); return k ? o : null; }
function chlogBoardHtml(cos) {
  var V = chlogList(), cur = (window.HC_CONFIG && HC_CONFIG.build) || 0;
  var RN = RD && CFG.rdNotes && typeof CFG.rdNotes === 'object' ? chlogRn(CFG.rdNotes) : null;   // 수주 172(검사 F113): 새 디자인만 고친 내역(r 번호)도 앱 안에서 보이게
  var rdH = RN ? '<div class="chlogv chlogrd"><div class="chlogn">새 디자인 r' + esc(CFG.rd) + '<span class="chlogcur">지금 화면</span></div>' + Object.keys(RN).map(Number).filter(function (n) { return n > 0 && Array.isArray(RN[n]); }).sort(function (a, b) { return b - a; }).map(function (n) { return '<div class="chlogrn">r' + n + '</div><ol class="chlogl" data-r="r' + n + '">' + RN[n].map(function (t) { return '<li>' + esc(String(t)) + '</li>'; }).join('') + '</ol>'; }).join('') + '</div>' : '';
  var nwH = verNew() ? '<div class="chlogv chlognew"><div class="chlogn">새 버전 ' + verTag() + '</div><div class="chlogup"><span>다음에 열 때 저절로 바뀌어. 지금 바꿔도 써 둔 내용은 그대로 남아.</span><button type="button" class="btn pri" data-a="verGo">지금 바꾸기</button></div></div>' : '';
  var body = '<section class="mgw chlogw">' + nwH + (V.length ? V.map(function (v) {
    return '<div class="chlogv"><div class="chlogn">버전 ' + v.n + (v.at ? '<time class="chlogat">' + esc(v.at) + '</time>' : '') + (v.n === cur ? '<span class="chlogcur">지금 버전</span>' : '') + '</div><ol class="chlogl">' +
      v.L.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol></div>';
  }).join('') : '<p class="chlogz">아직 적힌 내역이 없어.</p>') + (rdH || '') + '</section>';
  var head = '<div class="bhead tplh"><div class="btitle"><h2 class="big">' + esc(tabLab('chlog')) + '</h2></div></div>';
  var rail = railHtml(cos).replace(/class="(ri\b[^"]*)"/g, function (m, k) { return 'class="' + k.replace(/ (on|cur|par)\b/g, '') + '"'; });
  return '<main class="main board tplv chlogv0' + (SJ ? sjMainCls() : '') + '">' + rail +
    '<section class="bpane">' + (SJ ? sjTabStrip() : '') + '<div class="scroll bscroll bd" data-sc="board">' + head + body + pcvBar() + '<div class="bend" aria-hidden="true"></div></div></section></main>';
}
ACT.clView = function (el, e) {
  if (e) e.stopPropagation();
  closeFloat(); ui.tplView = 5; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = ''; ui.cur = null; ui.tplHot = 0;
  render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};

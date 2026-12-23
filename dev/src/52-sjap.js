/* ───────── 신규 수주 메인 화면 = 프로젝트 관리표 · Action Plan (12/17 사용자: 올린 관리표 양식 그대로 메인으로, 그 안에서 바로 고치기. SJ에서만) ─────────
 * 업체 색 띠 > P\u004f 한 줄 = [고객 · 사양] [P\u004f · 진행 알약] [배경 · 경과] [해결할 문제 + 번호 붙은 할 일 두 단] [궁극 목표]
 * 할 일 = 그 P\u004f에 바로 달린 줄(머리 없는 줄 + 모듈 ◆ 머리 아래 층). 줄은 판과 같은 함수(lineHtml) = 체크 · 우클릭 · 끌기 · 엑셀 칸 · Enter 다음 칸이 그대로.
 * 펼치면(▾) 그 아래에 원래 판(항차 카드 · 모듈 세 칸 흐름 · 채널 트리)이 열림. 펼친 동안 위 할 일 목록은 그림으로만(같은 줄이 아래 판에 있으니 고치기는 아래에서).
 * 날짜(사용자 12/17 "중요한 곳에 항상 날짜"): 경과 새 줄 = 맨 앞에 오늘 날짜, 할 일 체크 = 끝낸 날, 시점이 빈 할 일 = 빨간 "언제?", 진행 알약을 누르면 그날 날짜.
 * 자료(더하기만): P\u004f에 pjWhy(배경 Goal) · pjProb(해결할 문제) · pjEval · pjRmk · pjPoD(P\u004f 날짜) · pjPoNt(P\u004f 메모) · pjStN(알약 메모 {단계: 글}),
 *   줄에 dept('영업·기술') · when(시점 글) · src('o' 원문 · 'p' 제안 · 'c' 확인) */
var AP_DET = '';   // 펼친 칸 아래 판을 그리는 중인 P\u004f (그 P\u004f 경과는 위 줄에 있으니 아래 판에선 숨김)
var AP_DEPTS = ['영업', '기술', '물류', '생산', '품질'];
var AP_SRC = [['o', '원문'], ['p', '제안'], ['c', '확인']];
var AP_WHEN = ['즉시', 'P\u004f 전', '출하 전', '셋업 전', '회신 직후', '매주'];
var AP_PILLS = [['quote', '견적'], ['won', 'P\u004f'], ['ship', '출하'], ['setup', 'Set-up'], ['eval', '평가']];
var AP_MORE = [['run', '운영 중'], ['mass', '양산'], ['hold', '반품 · 보류']];
var AP_CC = ['#2f62c9', '#d0433f', '#23915a', '#7b52c9', '#cf7a1f', '#1f8f9e'];
var AP_FL = { name: 'RFQ 이름', pjNm: '이름', pjTool: 'Main Tool', pjProc: 'Process', qty: 'Qty.', pjShip: 'Ship Date', pjEval: 'Eval. Period', pjRmk: 'Remarks', pjPlace: 'Place', pjPpl: '담당자', pjPo: 'P\u004f No.', pjPoD: 'P\u004f 날짜', pjFab: '팹명', pjCountry: '국가명', pjPlant: '공장명', pjEndU: 'End-user', pjAgent: '고객사', pjPoNt: 'P\u004f 메모', pjWhy: '배경 (Goal)', pjProb: '해결할 문제', pjGoal: 'P\u004f 목표' };
var AP_LONG = { pjWhy: 1, pjProb: 1, pjGoal: 1, pjRmk: 1, pjPoNt: 1 };
function apOn() { return SJ && !ui.sjf.apOff; }
/* 날짜: 올해면 12.17, 다른 해면 '27.01.30 (관리표 모양) */
function apMD(t) { return fmtYMD(t); }   // 날짜는 어디서나 연도까지 2026.12.17 (사용자 규칙 12/17: 같은 종류는 같은 규칙)
function apMDs(t) { var d = new Date(t); return d.getFullYear() === new Date(now()).getFullYear() ? (d.getMonth() + 1) + '/' + d.getDate() : apMD(t); }   // 수주 151: 할 일 줄 날짜는 짧게(올해면 12/17, 다른 해면 연도까지) — 사용자 "날짜를 저렇게 크게 말고 훨씬 간소화". 긴 날짜는 마우스 올리면
function apToday() { return apMD(now()); }
function apDateTxt(v) { var r = parseRdd(v || ''); return r && !r.month ? apMD(r.t) : String(v || '').replace(/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/g, function (m, y, mo, dd) { return y + '.' + (+mo) + '.' + (+dd); }); }   // 글 속 2026-07-09도 2026.7.9로
var AP_DATE_RE = /^(?:'?\d{2,4}[./-])?\d{1,2}[./]\d{1,2}(?![\d])|^\d{4}-\d{1,2}-\d{1,2}|^\d{1,2}\s*월/;
function apColor(co) { var L = companies(), i = L.indexOf(co); return AP_CC[(i < 0 ? 0 : i) % AP_CC.length]; }
function apTops(co, closed) { return casesOf(co.id, closed).filter(function (c) { var p = parentOf(c); return !(isLot(c) && p && p.companyId === co.id); }); }
function apLots(c) { return isLot(c) ? [] : lotsOfOrder(c).filter(function (l) { return !l.closed === !c.closed; }); }
/* 펼치기 · 접기 단추 없음(사용자 12/19 "이 펼치기 접기는 뭐야? 없애 그냥"): 왼쪽 목록에서 그 P\u004f(나 항차)를 고르면 깊은 내용(항차 카드 · 모듈 흐름 · 채널 트리)이 늘 아래에 보임 */
function apOpen() { return false; }   // 12/19 밤 사용자 "쓸데없는 창 걍 없애, 뭐 이리 복잡해": P\u004f · \ud56d\ucc28를 골라도 아래에 옛 판(P\u004f 띠 · 장비 카드 · 칸 머리)을 안 그림. 고르면 그 P\u004f 상자만(ui.only), \ud56d\ucc28는 선적 띠의 그 줄 강조
function apLotName(l) { var m = /^\s*(\d+\s*차)/.exec(l.name || ''); return (m ? m[1] + ' ' : '') + (l.model || (m ? '' : l.name) || ''); }

/* ── 본문: 업체 띠 + 줄들 + 새 줄 ── */
function apBodyHtml(list, full) {
  var h = '<div class="apw"><div class="aptb">', after = '';   // 12/18 표(.aptb) = 칸 폭이 내용만큼(지금 폭이 최대) + 바깥 테. 칸 머리는 apFitHead가 같은 폭으로 맞춤
  list.forEach(function (co) {
    var open = full || !(ui.coFold && ui.coFold[co.id]), tops = apTops(co, false);
    if (ui.only) tops = tops.filter(function (c) { return c.id === ui.only; });
    var MI = ui.only ? [] : tops.filter(isMini);   // 간단히 보기 P\u004f는 줄에서 빼고 작은 카드로(46-mini.js). 왼쪽 목록에서 누르면(ui.only) 원래 줄
    if (MI.length) tops = tops.filter(function (c) { return !isMini(c); });
    var shown = tops.filter(pjShow);
    h += '<section class="apcog cog' + (full ? ' full' : '') + '" data-co="' + co.id + '" style="--cc:' + apColor(co) + '">' + apCoBand(co, tops.length, open, full);
    if (open) {
      // 업체 "목표" 줄 = 화면에서 뺌(수주 124, 사용자 "PO별로 나눠. PO 목표"). co.bgl 값은 그대로 두고 P\u004f 목표의 처음 값으로만 씀(55-pohead poGoalVal)
      shown.forEach(function (c) { h += apRowWrap(c); });
      if (!tops.length && MI.length) h += '<div class="apnone"><button type="button" class="lnk" data-a="goMini">P\u004f ' + MI.length + '개가 모두 간단히 보기에 있어</button></div>';
      // 사용자 12/19 "헷갈려, 지워": P\u004f가 없을 때 안내 글 · 맨 아래 "새 PO 입력용" 빈 줄 없음. 새 P\u004f = 업체 띠 "+ PO 추가"(다른 곳과 같은 방식)
      if (full && MI.length) after += miniGridHtml(MI, co.id, '간단히 보기');   // 간단 카드는 표 밖(표 아래 회색 바닥)에
      var closed = full && !ui.only ? apTops(co, true) : [];
      if (closed.length) { h += '<button type="button" class="closedb apclosed" data-a="toggleClosed" aria-expanded="' + !!ui.showClosed + '">끝난 PO ' + closed.length + '</button>'; if (ui.showClosed) closed.forEach(function (c) { h += apRowWrap(c); }); }
    }
    h += '</section>';
  });
  if (pjQ() && h.indexOf('<div class="apr') < 0 && h.indexOf('data-hh=') < 0) h += '<p class="apnf">"' + esc(String(ui.pj.q || '').trim()) + '" — 찾는 글이 든 P\u004f 가 없어. 찾기 칸을 비우면 다 보여.</p>';
  var ML = full ? [] : miniAll();
  return h + '</div>' + after + (ML.length ? miniGridHtml(ML, '', '간단히 보기') : '') + '</div>';
}
function apRowWrap(c) { var inner = apRowHtml(c); return inner.replace('<div class="apr', '<div data-hh="' + strHash(inner) + '" class="apr'); }   // 글 지문: 바뀐 줄만 다시 그림(30-core patchKeep)
function apHeadHtml() {
  return '<div class="colh aph0" aria-hidden="true"><span>Task</span></div>';
}
function apCoBand(co, n, open, full) {
  return '<div class="apco" data-id="' + co.id + '">' + (full ? '' : pmBtn(open, 'coFold', co.id, '업체')) +
    '<button type="button" class="apcon" data-a="goCo" data-id="' + co.id + '" title="' + esc(co.name) + ' 안으로 들어가기"><span class="apcono">' + (companies().indexOf(co) + 1) + '.</span><strong>' + esc(co.name) + '</strong>' + (co.full ? '<span class="apcof">(' + esc(co.full) + ')</span>' : '') + '<span class="apcoc">· ' + n + 'PO</span></button>' +
    urgDot(urgOfCo(co), 'cod', 'co', co.id) + coToolsHtml(co) + '</div>' + (full ? '' : coMemoInHtml(co));   // "메모" 단추 = 그 줄 바로 아래 쓰는 칸(전에는 아무것도 안 떴음)
}
/* 업체 배경(사용자 12/17: 무엇을 고르든 업체 맨 위에 같은 모양) = 띠 밑 한 줄 칸 */
function apCoBg(co) { return '<div class="apcobg" data-xcol="s">' + sjBgHtml(co, true, true, '목표', true, true) + '</div>'; }

/* P\u004f 번호(수주 157, 12/22 사용자 "여기에다가 1,2,3, 이렇게 달아줘. PO마다. 아니면 구분이 안돼" · "색깔도 좀 잘보이는 색으로 1,2,3 구분해주고"):
 * 카드 왼쪽 여백에 번호 딱지 + 카드 높이만큼 같은 색 띠. 굴려도 딱지가 따라 내려옴(그 카드 안에서만).
 * 번호 = 그 업체 안 화면 순서(간단히 보기 · 끝난 P\u004f는 그 뒤 번호). P\u004f 하나만 골라 봐도 제 번호 그대로. 옮기거나 지우면 다시 셈. 색 = 다섯 가지를 번호 순서로 돌림(6번 = 1번 색) */
var PONO_K = 5;
function poNo(c) {
  var co = IX.company[c.companyId]; if (!co) return 0;
  var L = apTops(co, false), M = L.filter(function (x) { return !isMini(x); }).concat(L.filter(isMini), apTops(co, true));
  return M.indexOf(c) + 1;
}
function poNoK(n) { return 'pn' + ((n - 1) % PONO_K + 1); }
function poNoHtml(c) { var n = poNo(c); return n ? '<div class="pono ' + poNoK(n) + '"><b title="이 업체의 ' + n + '번째 P\u004f">' + n + '</b></div>' : ''; }

/* ── P\u004f 한 줄 ── */
function apRowHtml(c) {
  var open = apOpen(c), live = !c.closed, lots = apLots(c), t4 = TKPM || RDM ? '' : apTaskHtml(c, lots, open, live);
  var fp = isFold('pc', c.id), ft = isFold('tk', c.id);   // 수주 104 사용자 "태스크랑 저 위에 둘 다 다른 내용이잖아. 화살표 만들어서 접을 수 있게 해, 각각" = P\u004f 카드 · Task 칸 따로 접기(이 기기에 기억)
  if (RDM) return rdRowHtml(c, open, live, fp, ft);   // 새 디자인(suju/new/): P\u004f 한 줄 = 번호 | 정보 표 | 그 P\u004f 할 일(66-tkp.js)
  if (TKPM) return '<div class="apr' + (c.closed ? ' closed' : '') + (fp ? ' fp' : '') + '" data-id="' + c.id + '">' + poNoHtml(c) + pohHtml(c, open, live) + '</div>';   // 수주 132: Task = 오른쪽 할 일 판(66-tkp.js tkpBlockHtml)에
  return '<div class="apr' + (open ? ' open' : '') + (c.closed ? ' closed' : '') + (fp ? ' fp' : '') + (ft ? ' ft' : '') + '" data-id="' + c.id + '">' + poNoHtml(c) + pohHtml(c, open, live) + '<div class="apg tk4">' +   // 맨 위 = P\u004f 머리(55-pohead.js).
    t4 + '</div>' + '</div>';   // 아래 줄 = Task 칸 하나(해결할 문제 + 번호 할 일). 사양 · 평가 · 진행 알약 · 메모 · 배경 · 경과 · 목표는 화면에서 뺌(사용자 12/19 "통째로 없애라 했지 … 해결할 문제 있는 컬럼만 남기자. 대신 헤딩은 Task"). 저장 값 그대로
}
function apKV(lab, v, cls) { return '<div class="apkv' + (cls ? ' ' + cls : '') + '"><span class="apk">' + lab + '</span><span class="apv">' + v + '</span></div>'; }
function apRo(v) { return v ? '<span class="apro">' + esc(v) + '</span>' : DASH; }
/* 칸 = 글처럼 보이는 쓰는 칸. Enter = 저장하고 다음 칸, Shift/Alt+Enter = 칸 안 줄바꿈, Esc = 취소. 비면 빨간 "미확인" */
function apF(c, f, ph, cls) {
  var v = c[f] || '';
  return '<textarea rows="1" class="apf autoh' + (cls ? ' ' + cls : '') + (ph === '—' ? ' soft' : '') + '" data-fk="apf-' + c.id + '-' + f + '" data-id="' + c.id + '" data-f="' + f + '" data-c="apSet" data-e="apFEnter" data-nl="1" placeholder="' + esc(ph || '미확인') + '" aria-label="' + esc(AP_FL[f] || f) + '" spellcheck="false"' + (c.closed ? ' readonly' : '') + '>' + esc(v) + '</textarea>';
}
/* 사양 · 평가: 스펙(항차 · 채널 트리) · Eval. Period · Remarks. P\u004f 번호 · 제품 · 모델 · 수량 · 출하일 · 장소 · 담당자 · Main Tool은 위 P\u004f 머리로 옮김(12/19) */
function apC1(c, lots, open) {
  var h = '<div class="apc1"><div class="apkvs">';
  var spec = lots.length ? lots.map(function (l) { var t = apSpecTxt(l); return t ? '<div class="aplsp"><b>' + esc(apLotName(l)) + '</b> ' + esc(t) + '</div>' : ''; }).join('') : '';
  if (spec) h += apKV('스펙', spec, 'apspec');   // 항차마다 적어 둔 칠러 채널 · 온도만(있을 때). P\u004f 칠러 채널 수 · 온도는 위 P\u004f 머리 Main Tool(12/19), 스크러버 Inlet · Channel · Qty. · 도착지도 머리(같은 자료)
  h += apKV('Eval. Period', apF(c, 'pjEval', '확인 필요')) + apKV('Remarks', apF(c, 'pjRmk', '확인 필요'));
  return h + '</div></div>';
}
/* 항차 사양 한 줄 글(펼치지 않아도 보이게): 칠러 = 채널 수 + 채널별 온도 (스크러버 Inlet · Channel은 위 P\u004f 머리) */
function apSpecTxt(l) {
  if (l.pjKind === 'chi' && l.pjCh) { var t = (l.pjChT || []).slice(0, pjChN(l)).map(function (v, i) { return v ? 'Ch' + (i + 1) + ' ' + v + '°C' : ''; }).filter(Boolean); return 'No. of Channel ' + l.pjCh + (t.length ? ' (' + t.join(' · ') + ')' : ''); }
  return '';
}
/* 진행: 진행 알약(끝남 · 진행 중 · 대기 · 아직) + P\u004f 메모 */
function apC2(c) { return '<div class="apc2">' + apPills(c) + apKV('메모', apF(c, 'pjPoNt', '확인 필요')) + '</div>'; }   // P\u004f No. · 날짜는 위 P\u004f 머리로
function apAutoNote(c, k) {
  if (k === 'won') return c.pjPoD ? apDateTxt(parseDateIn(c.pjPoD, now(), true) || c.pjPoD) : '';
  if (k === 'ship') { var v = c.pjShip, L = apLots(c); if (!v && L.length) { var ds = L.map(function (l) { return l.pjShip || l.date || ''; }).filter(Boolean); v = ds.length ? ds[0] + (ds.length > 1 ? ' ~' : '') : ''; } return v ? apDateTxt(String(v).replace(/ ~$/, '')) + (/ ~$/.test(v) ? ' ~' : '') : ''; }
  if (k === 'eval') return c.pjEval || '';
  return '';
}
function apWaitNow(c) { var k = sjStageKey(c.stage); return (k === 'won' && !c.pjPo && !c.pjPoD) || pjHealth(c).v === 'stop'; }
function apPills(c) {
  var k = sjStageKey(c.stage), ord = PJ_ORD[k] || 0, N = c.pjStN || {}, wait = apWaitNow(c), live = !c.closed, h = '';
  var pill = function (p, sm) {
    var o = PJ_ORD[p[0]], st = !ord ? 'todo' : k === 'hold' ? (p[0] === 'hold' ? 'hold' : 'todo') : o < ord ? 'done' : o === ord ? (wait ? 'wait' : 'now') : 'todo';
    if (p[0] === 'won' && st === 'done' && !c.pjPo && !c.pjPoD) st = 'unk';
    var note = N[p[0]] || apAutoNote(c, p[0]), ed = ui.apPn === c.id + '|' + p[0];
    var nm = { done: '끝남', now: '진행 중', wait: '대기', todo: '아직', unk: '기록 없음', hold: '보류' }[st];
    return '<span class="app s-' + st + (sm ? ' sm' : '') + '">' + '<button type="button" class="appb" data-a="apStage" data-id="' + c.id + '" data-v="' + p[0] + '" aria-pressed="' + (p[0] === k) + '" title="' + p[1] + ': ' + nm + (live ? ' · 누르면 지금 단계로 (그날 날짜가 찍힘)' : '') + '"' + (live ? '' : ' disabled') + '>' + p[1] + (st === 'unk' ? ' ?' : '') + '</button>' +
      (ed ? '<input class="appin" data-fk="appn" data-id="' + c.id + '" data-v="' + p[0] + '" data-c="apPnSet" data-e="blur" value="' + esc(note) + '" placeholder="날짜 · 메모" aria-label="' + p[1] + ' 날짜 · 메모" spellcheck="false" autocomplete="off">'
        : (sm && !note ? '' : '<button type="button" class="appd' + (note ? '' : ' z') + (N[p[0]] ? '' : ' auto') + '" data-a="apPnOpen" data-id="' + c.id + '" data-v="' + p[0] + '" title="' + p[1] + ' 날짜 · 메모 고치기"' + (live ? '' : ' disabled') + '>' + (note ? esc(note) : '+') + '</button>')) + '</span>';
  };
  AP_PILLS.forEach(function (p) { h += pill(p); });
  var more = AP_MORE.map(function (p) { return pill(p, true); }).join('');
  return '<div class="appl" role="group" aria-label="진행">' + h + '</div><div class="appl apm" role="group" aria-label="그 뒤 단계">' + more + '</div>';
}
/* 배경 · 경과: 배경(Goal) 글 + 경과 = 배경 줄 칸(판과 같은 함수: Enter · 방향키 · 끌기 · 우클릭 하위 · ✕). 다 보임 */
function apC3(c, lots, open, live) {
  var h = '<div class="apc3"><div class="apsec"><span class="apl0">배경 (Goal)</span>' + apF(c, 'pjWhy') + '</div><div class="apsec aps" data-xcol="s"><span class="apl0">경과 (Status)<em>새 줄은 맨 앞에 오늘 날짜</em></span>' + sjBgHtml(c, live, false, '경과', true) + '</div>';
  lots.forEach(function (l, i) {   // 항차에만 적힌 경과(옛 판에서만 고치던 것) = 여기서 바로 고침. 없는 항차는 안 그림
    if (!sjBg(l).length) return;
    h += '<div class="apsec aps aplbg" data-xcol="s' + i + '"><span class="apl0">' + esc(pohLotLab(l, i)) + ' 경과</span>' + sjBgHtml(l, live, false, '경과', true) + '</div>';
  });
  return h + '</div>';
}
/* 할 일 카드(할 일 판이 없는 배치 = 프레젠테이션 · 인쇄: P\u004f 카드 밑). 수주 157: Task1~4 네 칸 → 한 장(머리 "할 일" + 해결할 문제 + 할 일 줄 + 쓰는 줄 하나). 옛 자료 합치기 = 10-model.js tkMerge */
function apTaskHtml(c, lots, open, live) { return '<div class="aptk"><span class="aptl">' + apFoldBtn(c, 'tk', '할 일') + '할 일</span>' + apC4(c, lots, open, live) + '</div>'; }
/* 접기 화살표(P\u004f 카드 머리 맨 왼쪽 · Task 머리 맨 왼쪽). 접으면 머리 줄만 남음 */
/* 새 디자인(RD)은 접기 기억을 따로 둠(지금 앱 것을 안 건드림): 열쇠 r3pc · r3tk(있으면 접힘). 예전 줄을 쓰는 화면(프레젠테이션 · 인쇄)은 rx* 로 따로.
 * 168r3: 정보 표도 할 일도 처음엔 다 펼침 — 12/22 사용자 "기본정보들이 엄청 중요한건데 접어버리고"(r1 · r2 는 정보 표를 접어 둔 채 시작했음. 그때 열쇠 rpo · rpp 는 안 읽음) */
function foldK(k, id) { return (!RD ? k : !RDM ? 'rx' + k : 'r3' + k) + ':' + id; }
function isFold(k, id) { return !!(ui.fold || {})[foldK(k, id)]; }
function apFoldBtn(c, k, what) {
  var on = isFold(k, c.id);
  return '<button type="button" class="apfold' + (on ? ' on' : '') + '" data-a="apFold" data-id="' + c.id + '" data-k="' + k + '" aria-expanded="' + !on + '" title="' + what + (on ? ' 펼치기' : ' 접기') + '" aria-label="' + what + (on ? ' 펼치기' : ' 접기') + '"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg></button>';
}
/* 위에 붙어 있던 "할 일 P\u004f …" 줄의 ▾ 로 접으면 그 줄이 판 위로 나가고 다음 P\u004f 가 보였음(수주 199, 검사 F435) → 접은 줄이 맨 위에 보이게 */
function apFoldSee(el) {
  var q = '[data-a="apFold"][data-k="' + el.getAttribute('data-k') + '"][data-id="' + el.getAttribute('data-id') + '"]', sc = document.querySelector('.main.rdon .bscroll'), b = sc && [].filter.call(sc.querySelectorAll(q), function (x) { return x.offsetParent !== null; })[0]; if (!b) return;
  var h = b.closest('.rdtk, .poh') || b; if (h.getBoundingClientRect().top < rdTopY(sc) - 1) rdTopGo(sc, { k: [h.closest('.apr').getAttribute('data-id'), h.classList.contains('rdtk') ? 'rdtk' : 'pohd'], f: 0 });   // 머리 줄은 붙박이라 제자리는 그 묶음(.rdtk)으로 잼
}
ACT.apFold = function (el, e) {
  if (e) e.stopPropagation(); var k = foldK(el.getAttribute('data-k'), el.getAttribute('data-id'));
  ui.fold = ui.fold || {}; if (ui.fold[k]) delete ui.fold[k]; else ui.fold[k] = 1; saveUi(); render(); if (RD && RDM !== 's') apFoldSee(el);
};   // tkf = 할 일이 적힌 칸
/* Action Plan: 해결할 문제 + 번호 붙은 할 일 + 맨 아래 쓰는 줄 */
function apC4(c, lots, open, live) {
  var ek = c.id + ':ap', show = !!ui.sjf.endOpen[ek], R = apUnits(c, show);
  var rd = !!RDM, sum = rd && RDSUM;   // 새 디자인: P\u004f 전체 할 일을 한 묶음(.rdsec)으로 싸서 \ud56d\ucc28 묶음과 같은 급으로. sum = 정보 표를 접은 요약 보기(묶음을 옆으로 나란히 · \ud56d\ucc28 머리에 출하 → 도착)
  var h = '<div class="apc4">' + (rd ? '<div class="rdsec">' : '') + '<div class="approb"><span class="apl0">해결할 문제</span>' + apF(c, 'pjProb') + '</div>' + apList(c, R, live, false);
  if (R.endedN || show) h += '<button type="button" class="dmore apend" data-a="sjEndMore" data-k="' + ek + '">' + (show ? '끝난 것 접기' : '끝난 것 ' + R.endedN) + '</button>';
  if (rd) h += '</div>';
  lots.forEach(function (l, i) {   // 항차에만 있는 할 일 · 모듈(옛 판에서만 고치던 것) = PO 할 일 밑에 "n항차" 묶음으로, 판 줄과 같은 조작. 없는 항차는 안 그림(새 디자인 요약 보기에서는 할 일 없는 항차도 머리 한 줄 = 출하 → 도착)
    var has = sjTops(l.id).length; if (!has && (!sum || (lots.length < 2 && RDM !== 's'))) return;   // 폰 · 넓은 폰: \ud56d\ucc28가 하나뿐이면 출하 → 도착이 요약에 이미 있으니 할 일 없는 빈 묶음은 안 그림(168r2). 모니터('s')는 빈 묶음도 머리 한 줄
    var sh = !!ui.sjf.endOpen[l.id + ':ap'], Q = apUnits(l, sh), lab = '<span class="apl0">' + esc(pohLotLab(l, i)) + ' 할 일</span>';
    h += '<div class="aplot' + (has ? '' : ' rdl0') + '" data-id="' + l.id + '">' + (sum ? '<div class="rdlh">' + lab + rdLotFacts(l) + '</div>' : lab) + apList(l, Q, live, true);
    if (Q.endedN || sh) h += '<button type="button" class="dmore apend" data-a="sjEndMore" data-k="' + l.id + ':ap">' + (sh ? '끝난 것 접기' : '끝난 것 ' + Q.endedN) + '</button>';
    h += '</div>';
  });
  return h + '</div>';
}
function apC5(c) { return '<div class="apc5"><span class="apl0 apgl">목표</span>' + apF(c, 'pjGoal', '미확인', 'apgoal') + '</div>'; }

/* 할 일 단위: 머리 없는 줄(번호) · 모듈 머리(◆) · 모듈 층(번호, 동시에는 같은 번호) · 중간에 일어난 일 · 만약 */
function apUnits(c, show) {
  var U = [], n = 0, endedN = 0;
  var ifs = function (x, d) { sjIfs(x).forEach(function (y) { if (y.ended && !show) { endedN++; return; } U.push({ t: 'if', it: y, d: d }); ifs(y, d + 1); }); };
  sjTops(c.id).forEach(function (t) {
    if (t.ended && !show) { endedN++; return; }
    if (!sjIsHead(t)) { n++; U.push({ t: 'it', it: t, n: n }); ifs(t, 1); return; }
    U.push({ t: 'hd', it: t });
    sjLayers(t).forEach(function (ly) {
      if (ly.ev) { if (ly.ev.ended && !show) { endedN++; return; } U.push({ t: 'mid', it: ly.ev }); return; }
      var vis = ly.items.filter(function (x) { if (x.ended && !show) { endedN++; return false; } return true; });
      if (!vis.length) return; n++;
      vis.forEach(function (x, i) { U.push({ t: 'it', it: x, n: n, par: i > 0 }); ifs(x, 1); });
    });
  });
  /* 지금 할 일 = 체크 안 된 줄 중 제일 위(하위 포함, 우클릭으로 직접 지정 가능) — 40-board.js nowLineId. 번호 줄이면 번호가 주황, 하위면 그 줄 앞 주황 동그라미 */
  var ns = {}, nid = nowLineId(c.id); if (nid) ns[nid] = 1;
  return { U: U, endedN: endedN, ns: ns, n: n };
}
/* 두 단으로 나눌 자리: 글 길이로 반쯤. 만약 · 동시에 줄로 오른쪽 단을 시작하지 않고, 왼쪽 단을 ◆ 머리로 끝내지 않음 */
function apCut(U) {
  if (U.length < 4) return U.length;
  var w = U.map(function (u) { return 1 + String(u.it.text || '').length / 42 + sjSubs(u.it).length * 0.8; }), tot = w.reduce(function (a, b) { return a + b; }, 0), acc = 0, k = 0;
  while (k < U.length && acc + w[k] / 2 < tot / 2) { acc += w[k]; k++; }
  while (k < U.length && (U[k].t === 'if' || U[k].par)) k++;
  while (k > 0 && k < U.length && U[k - 1].t === 'hd') k--;
  return k <= 0 ? U.length : k;
}
function apList(c, R, live, noQ) {   // noQ = 쓰는 줄 없음(항차 할 일 묶음: 줄 우클릭 · Ctrl+Enter로 행 추가, 칸마다 빈 쓰는 줄이 쌓이지 않게). 쓰는 줄 있는 목록 = 한 단
  var U = R.U, n = U.length, cut = noQ ? apCut(U) : n, fk = 'apq-' + c.id;
  var col = function (a, b, k) { var s = ''; for (var i = a; i < b; i++) s += apUnitHtml(U[i], live, R); return '<div class="apcol" data-xcol="a' + k + '">' + s + '</div>'; };
  var h = '<div class="apl' + (cut < n ? ' two' : '') + '" data-case="' + c.id + '">' + (n ? col(0, cut, 1) + (cut < n ? col(cut, n, 2) : '') : '');
  if (live && !noQ) h += '<div class="apqw" data-xcol="ah"><span class="apnum q" aria-hidden="true">' + (R.n + 1) + '</span><textarea rows="1" class="qline autoh apq" data-a="noop" data-fk="' + fk + '" data-case="' + c.id + '" data-e="apAdd" data-nl="1" placeholder="여기에 입력하세요" aria-label="할 일 쓰기: 부서 · 할 일 · (언제)"></textarea>' + tplBtnHtml(c, fk) + '</div>';
  return h + '</div>';
}
function apUnitHtml(u, live, R) {
  var it = u.it, id = it.id;
  if (u.t === 'hd') {
    var edit = ui.editItem === id;
    return '<div class="apu aphd" data-id="' + id + '"><span class="sjdm" aria-hidden="true"></span>' + (ui.sjDate === id ? sjDateIn(it) : sjDateChip(it)) +
      '<div class="ln sjhx aphx' + (edit ? ' editing' : '') + sjLkCls(it) + '" draggable="false" data-sdg="1" data-a="itemOpen" data-id="' + id + '">' +
      (edit ? '<textarea rows="1" class="inp tedit autoh" data-nl="1" data-fk="tedit" data-c="itemRename" data-e="teditDone" data-id="' + id + '" placeholder="무슨 일이 벌어졌는지 쓰고 Enter" aria-label="모듈 머리 고치기">' + esc(it.text) + '</textarea>' : '<span class="tx">' + esc(it.text) + '</span>') +
      (TOUCH || !live || edit ? '' : '<span class="tail"><button type="button" class="xdel" data-a="sjIssueDel" data-id="' + id + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="삭제하기">' + ICO.x + '</button></span>') + '</div></div>';
  }
  if (u.t === 'mid') return '<div class="apu apmid" data-id="' + id + '">' + sjEvHtml(it, live) + '</div>';
  var ap = { n: u.t === 'if' ? '' : u.n, now: !!R.ns[id] };
  return '<div class="apu' + (u.t === 'if' ? ' apif' : '') + (u.par ? ' appar' : '') + '" data-id="' + id + '"' + (u.t === 'if' && u.d > 1 ? ' style="--ifd:' + Math.min(u.d, 3) + '"' : '') + '>' + apTile(it, ap, !!ui.sjf.endOpen[it.caseId + ':ap']) + '</div>';
}
function apTile(x, ap, show) {
  var t = lineHtml(x, 'board', { d: 0, ap: ap });
  var sub = function (y, d) {
    var s = lineHtml(y, 'board', { d: d, ap: {} });
    sjSubs(y).forEach(function (z) { if (!z.ended || show) s += sub(z, d + 1); });
    if (ui.add && ui.add.parent === y.id && ui.add.caseId === y.caseId) s += subAddHtml(d + 1);
    return s;
  };
  sjSubs(x).forEach(function (y) { if (!y.ended || show) t += sub(y, 1); });
  if (ui.add && ui.add.parent === x.id && ui.add.caseId === x.caseId) t += subAddHtml(1);
  return '<div class="lu' + (x.ended ? ' endd' : '') + '">' + t + '</div>';
}
/* 업체마다 맨 아래 빈 줄(관리표 "새 PO 입력용"): 모델 쓰고 Enter = 새 P\u004f 한 줄(위에 P\u004f 머리), 커서는 수량으로 */
function apNewRow(co) {
  return '<div class="apr apnew" data-co="' + co.id + '"><div class="apg"><div class="apc1"><span class="apnl">새 PO 입력용</span><textarea rows="1" class="qline autoh apnq" data-a="noop" data-fk="apn-' + co.id + '" data-co="' + co.id + '" data-e="apNew" data-nl="1" placeholder="여기에 입력하세요" aria-label="새 PO: 모델 쓰기"></textarea>' +
    '<div class="apghost">위에 P\u004f 머리(기본 · 선적 · Main Tool) · 스펙 · Eval. Period · Remarks</div></div>' +
    '<div class="apc2 apghost">진행 · 메모</div><div class="apc3 apghost">배경 (Goal)<br>경과 (Status)</div><div class="apc4 apghost">해결할 문제<br>1 누가 무엇을 하기 (언제)</div><div class="apc5 apghost">목표</div></div></div>';
}

/* ── 줄에 붙는 것 (lineHtml → sjLnPre · sjLnPost가 o.ap일 때 부름) ── */
/* PIC(담당자) = 원래 앱 담당자(it.pids, 사람 목록) 그대로. 정했으면 이름, 안 정했으면 옅은 "PIC" — 눌러서 줄 밑 칸에서 고르기 · 새 이름은 쓰고 Enter */
function apPicHtml(it, ro) {
  if (sjK(it) === 'ev') return '';
  var ps = pidsOf(it), nm = ps.map(function (id) { return IX.person[id].name; });
  if (!ps.length && ro) return '';
  if (!ps.length && (sjDone(it) || it.ended)) return '<span class="apic0" aria-hidden="true"></span>';   // 수주 128: 끝낸 줄도 PIC 자리는 비워 둠(빈 자리) → 끝낸 줄 · 안 끝낸 줄 글이 같은 세로줄에서 시작
  var lab = ps.length ? esc(nm[0]) + (ps.length > 1 ? ' +' + (ps.length - 1) : '') : 'PIC';
  var tt = ps.length ? 'PIC(담당자): ' + ps.map(function (id) { return personLabel(IX.person[id]); }).join(', ') + ' · 눌러서 바꾸기 · 더하기' : 'PIC(담당자) 정하기';
  var pc = ps.length ? pColCls(IX.person[ps[0]]) : '', op = ui.pop && ui.pop.type === 'pic' && ui.pop.id === it.id;
  return ro ? '<span class="appic on' + pc + '">' + lab + '</span>' : '<button type="button" class="appic' + (ps.length ? ' on' : '') + pc + (op ? ' open' : '') + '" data-a="apPic" data-id="' + it.id + '" title="' + esc(tt) + '">' + lab + '</button>';
}
ACT.apPic = function (el, e) {   // 메뉴의 PIC 줄에서 눌러도 창은 그 줄 PIC 딱지 옆에
  var id = el.getAttribute('data-id'), chip = el.classList.contains('appic') ? el : document.querySelector('.apl .ln[data-id="' + id + '"] .appic');
  if (ui.pop && ui.pop.type !== 'pic') ui.pop = null; ACT.pPick(chip || el, e);
};
function apDeptHtml(it, ro) {
  return String(it.dept || '').split('·').filter(Boolean).map(function (d) { var k = AP_DEPTS.indexOf(d); return ro ? '<span class="apdp dp' + (k + 1) + '">' + esc(d) + '</span>' : '<button type="button" class="apdp dp' + (k + 1) + '" data-a="apMenu" data-id="' + it.id + '" title="부서 · 시점 · 출처 고르기">' + esc(d) + '</button>'; }).join('');
}
function apWhenHtml(it, ap, ro) {
  if (sjK(it) === 'ev') return '';
  var tag = ro ? 'span' : 'button', at = ro ? '' : ' type="button" data-a="apMenu" data-id="' + it.id + '"';
  if (it.when) return '<' + tag + at + ' class="apwh" title="시점">' + esc(it.when) + '</' + tag + '>';
  if (it.due) { var dd = dayDiff(it.due, now()), dn = sjDone(it); return '<' + tag + at + ' class="apwh dt' + (!dn && dd < 0 ? ' late' : !dn && dd === 0 ? ' td' : '') + '" title="기한">' + (dd === 0 && !dn ? '오늘' : apMD(it.due)) + '</' + tag + '>'; }
  if (ap && ap.n && !sjDone(it) && !it.ended && !ro && !tplIsCase(it.caseId)) return '<button type="button" class="apwh need" data-a="apMenu" data-id="' + it.id + '" title="언제 할지 정하기 (즉시 · 이번 주 · 날짜)">언제?</button>';
  return '';
}
/* 수주 137 (12/21 사용자 "내가 작성한 날짜(수정 말고)가 딱 박히게 · 날짜 누르면 달력 떠서 바꿀 수 있게" · "일단 생성일을 날짜로, 완료일도 적으면 좋은데"):
 * 줄마다 작성일(it.cday 직접 고친 값 > it.c 만든 시각), 끝냈으면 뒤에 "→ ✓ 완료일"(it.doneAt). 둘 다 누르면 달력 */
function apCDay(it) { return it.cday || it.c || 0; }
function apDoneHtml(it) {
  if (sjK(it) === 'ev') return '';
  var c = apCDay(it), dn = sjDone(it) && it.doneAt, ro = tplIsCase(it.caseId);
  var b = function (k, t, cls, tt) { return ro ? '<span class="' + cls + '" title="' + tt + '">' + t + '</span>' : '<button type="button" class="' + cls + '" data-a="apDate" data-k="' + k + '" data-id="' + it.id + '" title="' + tt + ' (누르면 달력)">' + t + '</button>'; };
  return (c || dn ? '<span class="apdts">' : '') + (c ? b('c', apMDs(c), 'apcd', '작성일 ' + apMD(c)) : '') + (dn ? (c ? '<span class="apdar" aria-hidden="true">→</span>' : '') + b('d', '✓' + apMDs(it.doneAt), 'apdd', '완료일 ' + apMD(it.doneAt)) : '') + (c || dn ? '</span>' : '');
}
function ymdIn(t) { var d = new Date(t); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
ACT.apDate = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')], k = el.getAttribute('data-k'); if (!it) return;
  var cur = k === 'd' ? it.doneAt : apCDay(it), r = el.getBoundingClientRect(), Z = window.ZM || 1;
  var x = document.createElement('input'); x.type = 'date'; x.className = 'apdpk'; x.value = cur ? ymdIn(cur) : '';
  x.style.cssText = 'position:fixed;left:' + Math.round(r.left / Z) + 'px;top:' + Math.round(r.bottom / Z) + 'px;width:1px;height:1px;opacity:0;border:0;padding:0';
  document.body.appendChild(x);
  var done = false, end = function () { if (done) return; done = true; setTimeout(function () { if (x.parentNode) x.parentNode.removeChild(x); }, 0); };
  x.addEventListener('change', function () {
    var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(x.value); end(); if (!m) return;
    var old = new Date(cur || now()), t = new Date(+m[1], +m[2] - 1, +m[3], old.getHours(), old.getMinutes()).getTime();
    change(function () { if (k === 'd') it.doneAt = t; else it.cday = t; touch('items', it); }, k === 'd' ? '완료일' : '작성일');
  });
  x.addEventListener('blur', end);
  try { x.focus(); if (x.showPicker) x.showPicker(); else x.click(); } catch (er) { x.click(); }
};
function apSrcHtml(it) { for (var i = 0; i < AP_SRC.length; i++) if (AP_SRC[i][0] === it.src) return '<span class="apsrc s-' + it.src + '">' + AP_SRC[i][1] + '</span>'; return ''; }
function apPre(it, ap) {
  if (!ap || ap.n == null || ap.n === '') return '';
  var dn = sjDone(it), cls = (dn ? ' d' : sjFailed(it) ? ' f' : ap.now ? ' n' : '');
  return '<b class="apnum' + cls + '" aria-label="' + ap.n + '번">' + ap.n + '</b>';
}
function apPost(it, ap) { return apWhenHtml(it, ap) + apDoneHtml(it) + apSrcHtml(it); }

/* ── 쓰기 ── */
/* 맨 아래 쓰는 줄: "영업 · 기술 고객에게 일정 확인하기 (즉시)" → 부서 딱지 · 할 일 · 시점. 마지막이 모듈이면 그 모듈 맨 아래 층, 아니면 머리 없는 줄 맨 끝 */
var AP_DEPT_RE = /^((?:영업|기술|물류|생산|품질)(?:\s*[·,/]\s*(?:영업|기술|물류|생산|품질))*)\s*[:：]?\s+/;
function apWhenOk(s) { return /^(즉시|ASAP|매주|매일|매달|오늘|내일|이번\s?주|다음\s?주|\S+\s?(전|후|직후|중|내|까지|즉시)|\d{1,2}[/.]\d{1,2}(\s?(까지|전|중))?|\d{1,2}월(\s?(초|중|말|내|중순))?|'?\d{2,4}[./-]\d{1,2}[./-]\d{1,2})$/i.test(String(s).trim()); }
function apParse(t) {
  var o = { text: t, dept: '', when: '', due: 0 }, m = AP_DEPT_RE.exec(o.text);
  if (m) { o.dept = m[1].split(/\s*[·,/]\s*/).join('·'); o.text = o.text.slice(m[0].length); }
  var w = /\s*\(([^()]{1,24})\)\s*$/.exec(o.text);
  if (w && apWhenOk(w[1])) { o.text = o.text.slice(0, w.index); apWhenTo(o, w[1].trim()); }
  if (m || o.text !== t) o.text = o.text.trim() || t;   // 앞 부서 · 뒤 (시점)을 떼어 냈을 때만 그 자리 공백 정리, 아니면 친 그대로
  return o;
}
function apWhenTo(o, v) {   // 날짜면 기한(늦으면 빨강), 아니면 시점 글
  o.when = ''; o.due = 0;
  if (/^('?\d{2,4}[./-])?\d{1,2}[./-]\d{1,2}$/.test(v)) { var s = parseDateIn(v.replace(/^'/, ''), now()), r = s && parseRdd(s); if (r && !r.month) { o.due = r.t; return; } }
  o.when = v;
}
ENT.apAdd = function (el) {
  var cid = el.getAttribute('data-case'), c = IX.cs[cid], raw = lineText(el.value); if (!raw || !c || c.closed) return;
  var P = apParse(raw); el.value = ''; ui.focus = window.__noFocus ? '' : el.getAttribute('data-fk');
  change(function () {
    var tops = sjTops(cid).filter(function (x) { return !x.ended; }), last = tops[tops.length - 1], h = last && sjIsHead(last) ? last : null;
    var sibs = h ? sjKids(h).slice() : sjTops(cid).slice(), it = sjNew(cid, 'me', P.text, { parent: h ? h.id : '', noParse: true });
    if (P.dept) it.dept = P.dept; if (P.when) it.when = P.when; if (P.due) it.due = P.due;
    sjAppendO(it, sibs.concat([it])); touch('items', it);
  });
};
/* 위 · 아래에 새로 넣은 행에 처음 쓴 글: 쓰는 줄과 같이 부서 · (언제)를 알아들음 */
function apFillNew(it) { var P = apParse(it.text); if (!P.text) return; it.text = P.text; if (P.dept && !it.dept) it.dept = P.dept; if (P.when && !it.when) it.when = P.when; if (P.due && !it.due) it.due = P.due; }
/* 새 P\u004f: 모델 글에 칠러 · 스크러버가 있으면 제품 종류로 */
ENT.apNew = function (el) {
  var coId = el.getAttribute('data-co'), raw = keepLine(el.value); if (!raw || !IX.company[coId]) return;
  el.value = ''; var x;
  var kind = /chiller|칠러/i.test(raw) ? 'chi' : /scrubber|스크러버/i.test(raw) ? 'scr' : /\bparts?\b|파츠|부품/i.test(raw) ? 'parts' : '', model = raw.replace(/\b(chiller|scrubber|parts?)\b|칠러|스크러버|파츠|부품/ig, '').replace(/\s+/g, ' ').trim();
  var k0 = 'voy', tops = casesOf(coId, false).filter(function (c) { return !isLot(c); }).sort(function (a, b) { return (b.c || 0) - (a.c || 0); }); if (tops[0]) k0 = tops[0].kind;
  change(function () { x = addTopCase(coId, k0, raw); x.model = model || raw; x.stage = 'quote'; if (kind) x.pjKind = kind; touch('cases', x); if (ui.coFold) delete ui.coFold[coId]; }, '새 PO 한 줄을 만들었어 (Ctrl+Z로 되돌리기)');
  if (x && !window.__noFocus) { ui.focus = 'pohm-' + x.id + '-0-q'; render(); }   // 모델 다음 = 수량
};
CHG.apSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'); if (!c || !AP_FL[f] || c.closed) return;
  var v = AP_LONG[f] ? keepText(el.value) : keepLine(el.value);
  if (f === 'qty') v = qtyBare(v);
  if ((f === 'pjShip' || f === 'pjPoD') && v && !dateOk(v, f === 'pjShip')) return dateBad(el, true);   // 이상한 날짜는 저장 안 함(12/20)
  if (f === 'pjShip' || f === 'pjPoD') { var dv = parseDateIn(f === 'pjShip' ? trkNear(c, f, v) : v, now(), f === 'pjPoD'), r = dv && parseRdd(dv); if (r && !r.month) v = fmtYMD(r.t); }   // 날짜만 쓰면 연도까지(사용자 12/17). 출하일 = 앞으로 올 날, PO 날짜 = 지난 날
  var sel = '[data-fk="apf-' + c.id + '-' + f + '"]';
  if (f === 'pjEndU' && c.pjEuSame && v === (c.pjEndU || '') && (!v || Date.now() - escAt < 300)) { ui.pohOwn = ''; if (!rendering) render(); return; }   // "직접 입력"을 열었다가 안 적고 나옴 · Esc = "고객사와 동일" 그대로(검사 F044: 비워졌음)
  if ((f === 'pjGoal' ? poGoalVal(c) : c[f] || '') === v && !(f === 'pjEndU' && c.pjEuSame)) { showSaved(sel, v); return; }   // P\u004f 목표 = 안 고친 P\u004f는 업체 목표를 보여 주므로 그 값과 비교(비우면 빈 값으로 저장)   // End-user "직접 입력"으로 같은 글을 다시 적어도 동일 표시는 풂
  change(function () {
    if (f === 'pjAgent' && !c.pjEuSame && typeof pjEuSame === 'function' && pjEuSame(c)) c.pjEuSame = '1';   // 예전 자료(End-user 글 = 고객사 글)는 고객사를 고쳐도 계속 "고객사와 동일"(12/20)
    if (f === 'pjEndU' && c.pjEuSame) c.pjEuSame = '';   // 직접 적은 End-user = 고객사와 동일 아님
    c[f] = v; if (f === 'pjEndU') c.pjEndUMe = '1'; if (c.pjDq && c.pjDq[f]) { c.pjDq = Object.assign({}, c.pjDq); delete c.pjDq[f]; }   // 고쳐 쓰면 확인한 것으로
    if (f === 'pjPo' && v && !isLot(c) && (/^P\u004f \S+$/.test(c.name || '') ? c.name !== 'P\u004f ' + v : String(c.name || '').indexOf(v) < 0)) { pjNmKeep(c); c.name = 'P\u004f ' + v; }   // P\u004f가 공식 기준 = 이름이 P\u004f 번호 (날짜는 P\u004f Date 칸에만, 12/19 밤 사용자)
    touch('cases', c);
  });
  showSaved(sel, c[f] || '');
};
/* Enter = 저장하고 같은 줄의 다음 칸 (마지막 칸이면 끝) */
/* 칸마다 저장 함수(data-c): 사이트 = pohSite(지역 · Fab 합침), 나머지 = apSet */
function apSave(el) { var f = CHG[el.getAttribute('data-c')]; return (typeof f === 'function' ? f : CHG.apSet)(el); }
ENT.apFEnter = function (el) {
  var nf = window.__noFocus, row = el.closest('.apr'), L = row ? apNavAll(row, 1) : [], nx = L[L.indexOf(el) + 1], nfk = nx ? nx.getAttribute('data-fk') : '';   // P\u004f 머리 칸(55-pohead)과 이어서
  if (!nfk && el.getAttribute('data-f') === 'pjProb') nfk = 'apq-' + el.getAttribute('data-id');   // 해결할 문제 다음 = 할 일 쓰는 줄(커서가 사라졌음, 수주 196 검사 F405)
  apSave(el);
  if (nf) return;
  var q = nfk && document.querySelector('[data-fk="' + nfk + '"]');
  if (q) { focusQuiet(q); if (pohCellOf(q)) pohSelAll(q); else { var n = q.value.length; try { q.setSelectionRange(n, n); } catch (x) {} } }
  else { var a = document.activeElement; if (a && a.blur) a.blur(); }
};
function apNavAll(row, ent) { var id = row.getAttribute('data-id'), L = []; [].forEach.call(id ? document.querySelectorAll('.apr[data-id="' + id + '"]') : [row], function (r) { L = L.concat(pohNavList(r, ent)); }); return L; }   // 수주 132: P\u004f 카드 칸 → 오른쪽 할 일 판 그 P\u004f 상자 칸(66-tkp.js) 순서로
/* Tab = 저장하고 같은 줄 다음 칸(사양 트리 칸 포함), Shift+Tab = 앞 칸. Esc = 쓰던 것 버리고 원래 값 */
function apTab(el, dir) {
  var row = el.closest('.apr'), rid = row && row.getAttribute('data-id'); if (!rid) return;
  var keyOf = function (x) { return x.getAttribute('data-fk') ? '[data-fk="' + x.getAttribute('data-fk') + '"]' : sjFxKey(x); }, me = keyOf(el);
  window.__noFocus = true; try { if (el.tagName === 'TEXTAREA') apSave(el); } finally { window.__noFocus = false; }
  var a = document.activeElement; if (a && a.blur) a.blur();
  var go = function () {
    var r2 = document.querySelector('.apr[data-id="' + rid + '"]'); if (!r2) return;
    var L = apNavAll(r2), cur = L.filter(function (x) { return x.matches(me); })[0], n = L[L.indexOf(cur) + dir]; if (!n && dir > 0 && cur && cur.getAttribute('data-f') === 'pjProb') n = document.querySelector('[data-fk="apq-' + rid + '"]'); if (!n) return;   // 해결할 문제 다음 = 할 일 쓰는 줄(Enter 와 같음, 검사 F420)
      // 수주 132: 같은 P\u004f 상자가 둘(왼쪽 카드 · 오른쪽 할 일 판) → 이어서 한 줄로
    focusQuiet(n); if (n.tagName === 'INPUT' || pohCellOf(n)) { try { n.select(); } catch (er) {} } else { var q = n.value.length; try { n.setSelectionRange(q, q); } catch (er) {} }
  };
  if (el.tagName === 'TEXTAREA') go(); else setTimeout(go, 0);   // 글 칸은 위에서 이미 저장함 → 바로 옮김(미루면 느린 PC 에서 이어 친 첫 글자가 사라졌음, 수주 186)
}
if (SJ) document.addEventListener('keydown', function (e) {
  var el = e.target; if (!el.classList || !el.closest || !el.closest('.apr')) return;
  if (!el.classList.contains('apf') && !el.classList.contains('fx')) return;
  if (e.key === 'Escape' && el.classList.contains('apf')) { el.value = el.defaultValue; return; }   // 그다음 앱 Esc 처리가 칸을 빠져나감
  if (e.key === 'Tab' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); e.stopImmediatePropagation(); apTab(el, e.shiftKey ? -1 : 1); return; }
  /* 고치는 중 ↑ ↓ = 글 안에서만(수주 105, 12/20 사용자 "이 텍스트 내에서 제일 앞으로 가야지 HOME버튼처럼"): 첫 줄 ↑ = 맨 앞, 끝 줄 ↓ = 맨 끝.
   * 예전(12/17)엔 맨 앞 · 맨 끝에서 위 · 아래 칸으로 나갔음 → 이제 칸 이동은 고른 칸 상태(Enter · Esc 뒤, 55-pohead window 처리)에서만 */
  if ((e.key === 'ArrowUp' || e.key === 'ArrowDown') && !e.altKey && !e.ctrlKey && !e.metaKey && !e.isComposing && e.keyCode !== 229 && el.tagName === 'TEXTAREA' && !el.classList.contains('pnav')) { txtArrow(el, e); e.stopImmediatePropagation(); }
}, true);
function apWrapped(el, at, dir) { return txtWrapped(el, at, dir); }   // 30-core txtWrapped로 옮김
/* 펼치기 · 접기 (하나 · 모두) */
ACT.apOpen = function (el, e) { if (e) e.stopPropagation(); ACT.goCase(el); };   // 항차 이름 등을 누르면 그 P\u004f를 골라 깊은 내용까지(왼쪽 목록에서 고른 것과 같음)
ACT.apAll = function (el, e) { if (e) e.stopPropagation(); window.__flip = true; ui.sjf.apAll = !ui.sjf.apAll; ui.sjf.apOpen = {}; sjSaveUi(); render(); };
/* 진행 알약: 누르면 지금 단계로. 그 단계 메모가 비어 있으면 오늘 날짜를 찍음(출하 · 평가 · P\u004f는 칸 값이 먼저) */
ACT.apStage = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')], v = el.getAttribute('data-v'); if (!c || c.closed || sjStageKey(c.stage) === v) return;
  change(function () { c.stage = v; var N = Object.assign({}, c.pjStN || {}); if (!N[v] && !apAutoNote(c, v)) { N[v] = apToday(); c.pjStN = N; } touch('cases', c); }, '단계: ' + sjStageName(v) + ' (' + apToday() + ', Ctrl+Z로 되돌리기)');
};
ACT.apPnOpen = function (el, e) { if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')]; if (!c || c.closed) return; ui.apPn = c.id + '|' + el.getAttribute('data-v'); ui.focus = 'appn'; render(); var q = document.querySelector('[data-fk="appn"]'); if (q) q.select(); };
CHG.apPnSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], k = el.getAttribute('data-v'), v = keepText(el.value); ui.apPn = '';
  if (!c) { render(); return; }
  v = leadDate(v, (PJ_ORD[k] || 0) <= (PJ_ORD[sjStageKey(c.stage)] || 0));   // 메모 맨 앞 날짜도 연도까지: 끝났거나 지금인 단계 = 지난 날, 아직인 단계 = 앞으로 올 날
  var N = Object.assign({}, c.pjStN || {}), cur = N[k] || apAutoNote(c, k);
  if (v === cur) { render(); return; }
  change(function () { if (!v || v === apAutoNote(c, k)) delete N[k]; else N[k] = v; c.pjStN = N; touch('cases', c); });
};
document.addEventListener('focusout', function (e) { var el = e.target; if (!SJ || rendering || !el.classList || !el.classList.contains('appin')) return; setTimeout(function () { if (document.activeElement === el || !ui.apPn) return; ui.apPn = ''; if (!typing()) render(); }, 0); });

/* ── 줄 메뉴(우클릭 · 딱지 누르기)에 더하는 것: 누구 차례 · 부서 · 출처 · 시점 ── */
ACT.apMenu = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var id = el.getAttribute('data-id'); if (!IX.item[id]) return;
  var lr = el.getBoundingClientRect(); ui.pop = { type: 'item', id: id, ap: 1, chip: 1, x: Math.max(8, Math.min(lr.left, winW() - 300)), y: Math.max(8, lr.bottom + 4), ay: lr.top }; render();
};
function apPopHtml(it, lean) {   // lean = 우클릭 메뉴(수주 128 사용자 "지금 보여준 애들만 다 지워": 부서 · 시점 · 출처 뺌 → 딱지 누를 때만)
  var id = it.id, D = String(it.dept || '').split('·').filter(Boolean);
  var dept = '<div class="psub"><span class="psl">부서</span><span class="pseg">' + AP_DEPTS.map(function (d) { var on = D.indexOf(d) >= 0; return '<button type="button" data-a="apDept" data-id="' + id + '" data-v="' + d + '"' + (on ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + d + '</button>'; }).join('') + '</span></div>';
  var w = it.when || '', wv = w || (it.due ? (new Date(it.due).getMonth() + 1) + '/' + new Date(it.due).getDate() : '');
  var when = '<div class="psub"><span class="psl">시점</span><span class="pseg">' + AP_WHEN.map(function (x) { return '<button type="button" data-a="apWhen" data-id="' + id + '" data-v="' + x + '"' + (w === x ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + x + '</button>'; }).join('') + '</span></div>' +
    '<div class="psub apwi"><span class="psl"></span><input class="apwin" data-fk="apwin" data-id="' + id + '" data-c="apWhenSet" data-e="blur" value="' + esc(wv) + '" placeholder="직접: 12/20 · 1월 중 · 회신 오면 (비우면 없음)" aria-label="시점 직접 쓰기" spellcheck="false" autocomplete="off"></div>';
  var ps = pidsOf(it), pic = '<div class="psub"><span class="psl">PIC</span><span class="pseg"><button type="button" data-a="apPic" data-id="' + id + '"' + (ps.length ? ' class="on"' : '') + '>' + (ps.length ? esc(ps.map(function (x) { return IX.person[x].name; }).join(', ')) + ' · 바꾸기' : '담당자 정하기') + '</button></span></div>';
  return sjSeg('누구 차례', 'sideSet', id, [['in', '← 내부'], ['me', '내 차례'], ['cu', '고객 →']], colKey(it)) + pic + (lean ? '' : dept + when + sjSeg('출처', 'apSrc', id, [['', '없음']].concat(AP_SRC), it.src || ''));
}
ACT.apDept = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')], v = el.getAttribute('data-v'); if (!it || AP_DEPTS.indexOf(v) < 0) return;
  var D = String(it.dept || '').split('·').filter(Boolean), i = D.indexOf(v); if (i >= 0) D.splice(i, 1); else D.push(v);
  D.sort(function (a, b) { return AP_DEPTS.indexOf(a) - AP_DEPTS.indexOf(b); });
  change(function () { if (D.length) it.dept = D.join('·'); else delete it.dept; touch('items', it); });   // 메뉴는 열어 둠(여러 부서)
};
ACT.apSrc = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')], v = el.getAttribute('data-v'); ui.pop = null; if (!it || (it.src || '') === v) { render(); return; } change(function () { if (v) it.src = v; else delete it.src; touch('items', it); }); };
ACT.apWhen = function (el, e) {
  if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')], v = el.getAttribute('data-v'); ui.pop = null; if (!it) { render(); return; }
  change(function () { if (it.when === v) delete it.when; else { it.when = v; it.wa = now(); it.due = 0; } touch('items', it); });   // wa = 시점을 적은 날(현황판이 "이번 주"를 이날 기준으로 읽음)
};
CHG.apWhenSet = function (el) {
  var it = IX.item[el.getAttribute('data-id')], v = keepText(el.value); if (!it) return;
  var o = { when: '', due: 0 }; if (v) apWhenTo(o, v);
  if ((it.when || '') === o.when && (it.due || 0) === o.due) return;
  ui.pop = null;
  change(function () { if (o.when) { it.when = o.when; it.wa = now(); } else { delete it.when; delete it.wa; } it.due = o.due; touch('items', it); });
};

/* ── 경과 새 줄: 맨 앞에 오늘 날짜 (이미 날짜로 시작하면 그대로) ── */
function apStamp(o, v, lv) { return SJ && !lv && o && IX.cs[o.id] === o && v && !AP_DATE_RE.test(v) ? apToday() + ' ' + v : v; }

/* ── 칸 머리 = 표와 같은 칸 폭 (12/18 사용자 "좌우 여백 너무 많아 → 지금 폭은 최대, 시작은 내용만큼") ──
 * 표(.aptb)는 칸마다 fit-content(지금 비율 폭)라 내용이 짧으면 칸이 좁아지고 표 전체도 줄어듦. 칸 머리는 표 밖(업체 안에선 위 고정 띠)에 있어서
 * 표가 실제로 잡은 칸 폭을 읽어 그대로 씀. 다시 그릴 때 · 창 폭 · 표 폭이 바뀔 때(칸에 글을 쓰다 칸이 넓어질 때) 다시 맞춤 */
var apRO = null, apROel = null;
/* 모델 줄 = [우리 장비] → [물리는 Main Tool] 두 상자 나란히(12/20). 상자가 카드 오른쪽 밖으로 나가면 위아래로(.st, 화살표는 아래로) — 12/19 밤 사용자 "안 잘리게 해" */
/* 모델 표: 두 쪽이 나란히 안 들어가면 위아래(.st). P\u004f 합계(.posum)는 표 오른쪽 끝, 표 옆에 안 들어가면 "+ 모델 추가" 줄 오른쪽(.sb, 표가 좁아지지 않게) */
var POH_SUMGAP = 24, POH_SUMMIN = 190, POH_SUMMAX = 300;   // 표 ↔ P\u004f 합계 상자 최소 사이 · 상자 폭(좁으면 .sb)
/* 재는 값(화면 px) → 쓰는 값(CSS px): 앱 확대(ZM) × 프레젠테이션 두 손가락 확대(--presz). 프레젠테이션 확대 중 다시 재면 칸 높이 · 폭이 확대 배수만큼 두 번 커지던 것 고침(12/20) */
function fitZ() { return (window.ZM || 1) * (typeof presZoom === 'function' && document.documentElement.classList.contains('preszm') ? presZoom.z || 1 : 1) * (TKPM ? TKPZ : RDM ? RDZ : 1); }   // 수주 133: 옆 할 일 판 때문에 P\u004f 카드 쪽을 줄인 배수(66-tkp.js --tkp-z)
function apQA(cards, sel) { if (!cards) return [].slice.call(document.querySelectorAll(sel)); var o = []; cards.forEach(function (c) { o.push.apply(o, c.querySelectorAll(sel)); }); return o; }   // 이 P\u004f 줄들 안에서만(없으면 화면 전체)
function pohBrFit(cards) {   // 12/20 "프레젠테이션 느려 · 특히 아이패드": P\u004f 카드마다 쓰기 → 재기를 번갈아 하면 관리표(한 격자) 전체를 카드 수만큼 다시 잼 → 모든 카드를 단계별로 한꺼번에(쓰기 · 읽기 · 쓰기 …)
  var M = apQA(cards, '.poh .pomods'), fz = fitZ(); if (!M.length) return;
  M.forEach(function (m) { m.classList.remove('st'); m.classList.add('sb'); pohFlowClear(m); });   // ① 먼저 합계를 아래로 → 표가 폭을 다 씀
  if (RDM) return;   // 새 디자인: 모델 표 · 합계 줄은 제 격자(css/rd/30-sheet.css) — 재서 옮기지 않음
  var D = M.map(function (m) {   // ② 재기
    var box = m.closest('.pobc'), lim = box ? box.getBoundingClientRect().right - (parseFloat(getComputedStyle(box).paddingRight) || 0) * fz + 1 : 1e9, over = false, right = 0;
    [].forEach.call(m.querySelectorAll('.pomc>.pomt, .pomc>.pohx'), function (t) { var r = t.getBoundingClientRect(); if (r.right > lim) over = true; right = Math.max(right, r.right); });
    if (over) return { k: 'st' };
    var s = m.querySelector(':scope > .posum'); if (!s) return { k: 'nos' };
    [].forEach.call(m.querySelectorAll('.pomhd>.pomgt'), function (t) { right = Math.max(right, t.getBoundingClientRect().right); });
    var free = Math.floor((lim - right) / fz - POH_SUMGAP) - 4;   // 4 = 소수점 폭 여유(표가 1px 모자라 비고가 다음 줄로 꺾이지 않게)
    if (free < POH_SUMMIN) return { k: 'sb' };   // 표 옆에 상자가 안 들어감 → "+ 모델 추가" 줄 오른쪽 한 줄(.sb 그대로)
    return { k: 'side', w: Math.min(POH_SUMMAX, free), s: s };
  });
  var F = [];
  M.forEach(function (m, i) {   // ③ 쓰기
    var d = D[i];
    if (d.k === 'st') m.classList.add('st');
    else if (d.k === 'nos') m.classList.remove('sb');
    else if (d.k === 'side') { if (m.style.getPropertyValue('--posw') !== d.w + 'px') m.style.setProperty('--posw', d.w + 'px'); d.s.classList.toggle('nn', d.w < 250); m.classList.remove('sb'); F.push(m); }   // 좁은 상자 = 모델명 빼고 번호 · 수량 · 금액만
  });
  pohFlowAll(F);
}
/* P\u004f 합계 상자 안 모델 줄 = 왼쪽 그 모델 금액(= $…)과 같은 높이(엑셀 합계처럼 옆으로 읽힘, 앞 빈 칸 .posgap 높이로 맞춤).
 * 수주 97엔 금액 → 줄 화살표가 있었으나 12/20 사용자 "화살표만 없애자, 엑셀처럼 합계 나타내는 느낌이라 이해는 편하네" → 수주 99에서 뺌.
 * 금액이 없는 모델(단가 · 수량 빈 칸)은 단가 칸 높이에. */
function pohFlowClear(m) {
  var s = m.querySelector(':scope > .posum'); if (!s) return;
  [].forEach.call(s.querySelectorAll('.posl > .posgap'), function (g) { if (g.style.height) g.style.height = ''; });
  [].forEach.call(s.querySelectorAll(':scope > .posln'), function (x) { x.remove(); });
}
function pohFlow(m, on) { pohFlowClear(m); if (on) pohFlowAll([m]); }
function pohFlowAll(F) {   // 합계 상자 줄 높이 · 선: 모든 카드 재기 → 쓰기 → 상자 재기 → 선 쓰기
  var z = fitZ();
  var P = F.map(function (m) {   // ④ 재기
    var s = m.querySelector(':scope > .posum'), G = s.querySelectorAll('.posl > .posgap'), rows = m.querySelectorAll(':scope > .pombx > .pomc'), N = s.querySelectorAll('.posl > .posit > .posno');
    var Y = [].map.call(rows, function (row) { var anc = row.querySelector('.pomprw .posub') || row.querySelector('.pomprw'), A = anc && anc.getBoundingClientRect(); if (!A || !A.height) { anc = row.querySelector(':scope > .pomt'); A = anc && anc.getBoundingClientRect(); } return A && A.height ? (A.top + A.bottom) / 2 : null; });   // 단가 칸이 숨으면(프레젠테이션 빈 칸) 모델 줄 높이에 — 안 그러면 선이 글을 긋고 지나감
    var C = [].map.call(G, function (g, k) { var n = N[k]; if (!n) return null; var r = n.getBoundingClientRect(); return (r.top + r.bottom) / 2; });
    return { m: m, s: s, G: G, Y: Y, C: C, T: [].map.call(rows, function (row) { return row.getBoundingClientRect().top; }) };
  });
  P.forEach(function (o) {   // ⑤ 쓰기: 앞 줄부터, 앞 칸을 늘린 만큼 뒤 줄이 내려감(셈으로 따라감)
    var sh = 0; [].forEach.call(o.G, function (g, k) { if (o.Y[k] == null || o.C[k] == null) return; var d = Math.round((o.Y[k] - (o.C[k] + sh)) / z); if (d > 0) { g.style.height = d + 'px'; sh += d * z; } });
  });
  P.forEach(function (o) { o.S = o.s.getBoundingClientRect(); o.bt = parseFloat(getComputedStyle(o.s).borderTopWidth) || 0; });   // ⑥ 상자 재기(한 번)
  /* 수주 104 (12/20 사용자 "좌측에 라인이 있는데 왜 우측 합계에는 라인이 없냐 · 통일성도 기본이다"): 왼쪽 모델 줄 사이 선을 P\u004f 합계 상자에도 같은 높이 · 같은 선으로 */
  P.forEach(function (o) {   // ⑦ 선 쓰기
    o.T.forEach(function (t, k) {
      if (!k || t <= o.S.top || t >= o.S.bottom) return;
      var ln = document.createElement('i'); ln.className = 'posln'; ln.setAttribute('aria-hidden', 'true'); ln.style.top = Math.round((t - o.S.top) / z - o.bt) + 'px'; o.s.appendChild(ln);
    });
  });
}
/* ── 화면 밖 P\u004f 줄은 나중에 (12/20 "프레젠테이션 들어가기 1초 안으로", 사용자 "프레젠테이션 들어가면 느려 · 특히 아이패드") ──
 * 관리표가 요소 3만 개쯤(P\u004f 32개)이라 한 번 다 배치하면 아이패드급(CPU 4배 느리게)에서 2초, 들어갈 때 두 번. →
 * ① 화면 밖 P\u004f 줄(.apr)은 브라우저가 배치 · 그리기를 건너뜀(content-visibility:auto, 62-sjap.css)
 * ② 맞추기(프레젠테이션 빈 칸 숨기기 · 칸 높이 · 합계 상자 · 소요일 · 가지 선)도 보이는 줄만 바로, 나머지는 화면에 가까워질 때(IntersectionObserver) · 쉬는 틈에 한 줄씩
 * ③ 맞춘 줄 높이를 기억해 다음 그리기 때 자리 높이로(스크롤 자리 · 막대가 안 튐). 맞춘 줄 = .apfit. window.__apSync = 검사용(다 바로) */
/* 판 폭 조건(12/20): CSS 의 @container apb (…) 는 build.js 가 html 칸 이름(q-ge1081 · q-le1300 …)으로 바꿔 묶음 → 여기서 판(.bscroll) 안쪽 폭을 재서 켬.
 * 그리기 직후 한 번 + 판 폭이 바뀔 때(ResizeObserver). 판 자체가 크기 질의 그릇이면 판 안 모든 요소 스타일을 배치 중에 다시 세서 느렸음 */
var CQ_TH = /*CQ_TH*/null, apbRO = null, apbEl = null;
function apbQ() {
  var b = document.querySelector('.main.sj.ap .bscroll'), de = document.documentElement; if (!b || !CQ_TH) return;
  if (typeof ResizeObserver === 'function' && apbEl !== b) { if (!apbRO) apbRO = new ResizeObserver(function () { if (apbQ()) apFitHead(); }); if (apbEl) apbRO.unobserve(apbEl); apbRO.observe(b); apbEl = b; }
  var cs = getComputedStyle(b), w = TKPM || RDM ? TKP_LW : tkpPrint ? PR_W : (b.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0)), ch = false;   // 수주 136: 할 일 판이 있으면 가운데 칸은 늘 같은 폭으로 배치(66-tkp.js TKP_LW)   // 카드 쪽을 줄여 그리면(66-tkp.js) 안쪽 폭은 그만큼 넓음
  CQ_TH.ge.forEach(function (n) { var on = w >= n; if (de.classList.contains('q-ge' + n) !== on) { de.classList.toggle('q-ge' + n, on); ch = true; } });
  CQ_TH.le.forEach(function (n) { var on = w <= n; if (de.classList.contains('q-le' + n) !== on) { de.classList.toggle('q-le' + n, on); ch = true; } });
  return ch;
}
var apLz = { io: null, hot: [], t: 0, H: {}, mode: '', w: 0 };
function apLzKey(c) { return (presOn() ? 'p' : 'n') + (c.getAttribute('data-id') || c.getAttribute('data-co') || '') + '@' + winW() + 'x' + (window.ZM || 1); }
function apLzPend() { return [].slice.call(document.querySelectorAll('.aptb .apr:not(.apfit)')); }
function apLzMark(root) {   // 그리기 직후 · 재기 전: 프레젠테이션을 켜고 끄면 모든 줄 다시, 아직인 줄엔 기억한 높이
  var mode = presOn() ? 'p' : 'n', A = [].slice.call(root.querySelectorAll('.aptb .apr'));
  if (apLz.mode !== mode) { apLz.mode = mode; A.forEach(function (c) { c.classList.remove('apfit'); }); }
  var n = 0, sum = 0; Object.keys(apLz.H).forEach(function (k) { if (k.charAt(0) === mode) { n++; sum += apLz.H[k]; } });
  var est = n ? Math.round(sum / n) : 700;
  A.forEach(function (c) { if (!c.classList.contains('apfit')) c.style.containIntrinsicSize = 'auto ' + (apLz.H[apLzKey(c)] || est) + 'px'; });
}
function rdHeadH(cards) {   // 새 디자인: 머리 줄이 두 줄로 꺾인 P\u004f 는 오른쪽 할 일 머리 · 번호 딱지도 같은 높이로(--rd-hh)
  if (RDM !== 's') return;
  var HH = cards.map(function (c) { var hd = c.querySelector('.poh>.pohd'); return hd ? Math.round(hd.getBoundingClientRect().height / (window.ZM || 1)) : 0; });
  cards.forEach(function (c, i) { var v = HH[i] && Math.abs(HH[i] - 34 * RDZ) > 1.5 ? HH[i] + 'px' : ''; if (c.style.getPropertyValue('--rd-hh') !== v) { if (v) c.style.setProperty('--rd-hh', v); else c.style.removeProperty('--rd-hh'); } });
}
function apFitCards(cards) {   // 이 줄들만 맞춤: 빈 칸 숨기기 → 칸 높이 → 합계 상자 · 모드 칸 · 소요일 · 가지 선 (읽기 다 → 쓰기 다)
  cards = cards.filter(function (c) { return c.isConnected; }); if (!cards.length) return;
  cards.forEach(function (c) { c.style.contentVisibility = 'visible'; });   // 맞추는 동안은 건너뛰지 않게(건너뛴 줄은 글 · 크기를 못 읽음 — 빈 칸으로 잘못 숨김)
  if (presOn() && typeof presTrim === 'function') presTrim(cards.length === 1 ? cards[0] : { cards: cards });   // 여러 줄은 한 번에(읽기 → 숨기기 묶음마다 화면 다시 재기 한 번)
  var L = apQA(cards, 'textarea.autoh'); L.forEach(function (el) { el.style.height = 'auto'; });
  var H = L.map(function (el) { return el.scrollHeight; }); L.forEach(function (el, i) { el.style.height = H[i] + 2 + 'px'; });   // = 30-core autoHAll
  pohBrFit(cards); if (typeof pohModeFit === 'function') pohModeFit(cards); if (typeof pohDaysFit === 'function') pohDaysFit(cards); if (typeof pohBrLineFit === 'function') pohBrLineFit(cards);
  rdHeadH(cards);
  if (RD) apQA(cards, '.spbad').forEach(spellWarnFor);   // 표기 경고: 줄 높이가 정해진 뒤 자리를 다시 잡음(전에는 위 칸이 줄면 경고만 남아 아랫글을 덮었음, 192)
  cards.forEach(function (c) { c.classList.add('apfit'); });
  /* 맞춘 높이 기억 · 자리 높이로. 화면 위쪽 밖 줄이 커지면 그만큼 스크롤을 내려 보던 자리 그대로(크롬은 스스로 함 = overflow-anchor) */
  var fz = RDM ? fitZ() / RDZ : fitZ(), sc = document.querySelector('[data-sc="board"]'), top = sc ? sc.getBoundingClientRect().top : 0, anc = window.CSS && CSS.supports && CSS.supports('overflow-anchor', 'auto'), dy = 0;   // 새 디자인: 줄(.apr) 자체는 안 줄이고 그 안 정보 표(.poh)만 줄임
  var h0 = cards.map(function (c) { return parseFloat(String(c.style.containIntrinsicSize).replace(/^auto\s+/, '')) || 0; });   // 맞추기 전 자리 높이
  var M = cards.map(function (c, i) { var b = c.getBoundingClientRect(), q = getComputedStyle(c); return { c: c, h: Math.round((b.height / fz - (c.offsetHeight - c.clientHeight) - (parseFloat(q.paddingTop) || 0) - (parseFloat(q.paddingBottom) || 0)) * 100) / 100, above: b.bottom <= top, h0: h0[i] }; });
  /* 자리 높이(contain-intrinsic-size)는 테 · 안쪽 여백을 뺀 속 높이. 전에는 바깥 높이를 넣어 카드마다 테 2px 씩 크게 잡혔다가 줄을 누를 때 줄어, 아래쪽 P\u004f 가 2 ~ 10px 움직였음(수주 200, 검사 F452) */
  M.forEach(function (o) { apLz.H[apLzKey(o.c)] = o.h; o.c.style.containIntrinsicSize = 'auto ' + o.h + 'px'; o.c.style.contentVisibility = ''; if (o.above && !anc && o.h0) dy += (o.h - o.h0) * fz; });
  if (dy && sc) sc.scrollTop += dy;
  if (typeof pohBrLineFit === 'function') requestAnimationFrame(function () { pohBrLineFit(cards.filter(function (c) { return c.isConnected; })); });
}
function apLzRun() {   // 그리기 끝(스크롤 자리 되돌린 뒤): 보이는 줄(+ 위아래 조금)은 바로, 나머지는 줄 세워 나중에
  var P = apLzPend(), t = document.querySelector('.main.sj.ap .aptb'); if (apLz.io) apLz.io.disconnect(); apLz.hot = [];
  if (t) apLz.w = Math.round(t.getBoundingClientRect().width / fitZ()) || apLz.w;   // 그리기 끝난 표 폭(이 뒤 크기 지켜보기가 "폭 바뀜"으로 다시 맞추지 않게)
  if (!P.length) return;
  var sc = document.querySelector('[data-sc="board"]');
  if (window.__apSync || !sc || typeof IntersectionObserver !== 'function') { apFitCards(P); return; }
  var r = sc.getBoundingClientRect(), now = P.filter(function (c) { var q = c.getBoundingClientRect(); return q.bottom >= r.top - 200 && q.top <= r.bottom + 400; });
  apFitCards(now);
  apLz.io = new IntersectionObserver(function (E) { E.forEach(function (e) { if (e.isIntersecting && !e.target.classList.contains('apfit')) apLz.hot.push(e.target); }); if (apLz.hot.length) apLzStep('io'); }, { root: sc, rootMargin: '1500px 0px' });
  apLzPend().forEach(function (c) { apLz.io.observe(c); });
  apLzPump();
}
function apLzPump() { if (apLz.t) return; apLz.t = window.requestIdleCallback ? requestIdleCallback(apLzStep, { timeout: 300 }) : setTimeout(function () { apLzStep({ timeRemaining: function () { return 8; } }); }, 30); }   // 아이패드 사파리엔 requestIdleCallback 없음
function apLzStep(dl) {
  var io = dl === 'io'; if (!io) apLz.t = 0;   // 'io' = 화면에 가까워진 줄만(쉬는 틈 차례는 그대로)
  if (rendering) { apLzPump(); return; }
  var t0 = Date.now();
  for (;;) {
    apLz.hot = apLz.hot.filter(function (c) { return c.isConnected && !c.classList.contains('apfit'); }); var B = apLz.hot.splice(0, 2);   // 화면에 가까워진 줄(IntersectionObserver)부터 두 줄씩(한 번에 많이 하면 스크롤이 걸림)
    if (!B.length) { if (io) break; B = [].slice.call(document.querySelectorAll('.aptb .apr:not(.apfit)'), 0, 2); if (!B.length) break; }   // 쉬는 틈엔 위에서부터 두 줄씩
    if (apLz.io) B.forEach(function (c) { apLz.io.unobserve(c); });
    apFitCards(B);
    break;   // 한 번에 한 묶음: 사이사이 화면 그리기 · 스크롤이 끼어들게
  }
  if (apLz.hot.length && !apLz.ht) apLz.ht = setTimeout(function () { apLz.ht = 0; apLzStep('io'); }, 0);   // 남은 가까운 줄은 다음 틈에(그 사이 화면이 그려짐)
  if (document.querySelector('.aptb .apr:not(.apfit)')) apLzPump();
}
if (SJ) window.__apFlush = function () { apFitCards(apLzPend()); };   // 검사용: 남은 줄 다 맞춤
function apFitHead(inRender) {
  if (!SJ || typeof document === 'undefined') return;
  var hd = document.querySelector('.main.sj.ap .colh.aph0'), t = document.querySelector('.main.sj.ap .aptb');
  if (t && typeof ResizeObserver === 'function' && apROel !== t) { if (!apRO) apRO = new ResizeObserver(function () { apFitHead(); }); if (apROel) apRO.unobserve(apROel); apRO.observe(t); apROel = t; }
  var w = t ? Math.round(t.getBoundingClientRect().width / fitZ()) : 0;   // 표 폭(확대 배수 뺌 — 두 손가락 확대는 폭이 바뀐 게 아님)이 바뀌면(창 · 목록 접기) 모든 줄 다시 맞춤. 높이만 바뀐 건(줄을 맞추며 자람) 그대로
  if (w && apLz.w && w !== apLz.w && !inRender) { apLz.w = w; [].forEach.call(document.querySelectorAll('.aptb .apr'), function (c) { c.classList.remove('apfit'); }); apLzRun(); }
  apLz.w = w || apLz.w;
  if (!hd) return;
  var cs = t && getComputedStyle(t), on = cs && cs.display === 'grid';
  var cols = on ? cs.gridTemplateColumns : '', hw = on ? Math.round(t.getBoundingClientRect().width * 100) / 100 + 'px' : '';
  if (hd.style.gridTemplateColumns !== cols) hd.style.gridTemplateColumns = cols;
  if (hd.style.width !== hw) hd.style.width = hw;
}
if (SJ && typeof window !== 'undefined') window.addEventListener('resize', function () { apFitHead(); });

/* ── 검사용 (읽기만) ── */
if (SJ) window.__apUnits = function (cid) { var c = IX.cs[cid]; if (!c) return null; var R = apUnits(c, false); return R.U.map(function (u) { return { t: u.t, id: u.it.id, n: u.n || 0 }; }); };
/* 글꼴(Pretendard)이 늦게 오면 먼저 잰 칸 높이가 틀려 글이 잘리거나 빈 줄이 생김 → 글꼴이 다 오면 칸 높이를 다시 잼(값 자르지 말기, 사용자 12/17) */
(function () {
  if (!SJ || typeof document === 'undefined' || !document.fonts) return;
  var t = 0, again = function () { clearTimeout(t); t = setTimeout(function () { if (RDM) rdFitAgain(); var m = document.querySelector('.main'); if (m) autoHAll(m); sjArrows(); [].forEach.call(document.querySelectorAll('.aptb .apr'), function (c) { c.classList.remove('apfit'); }); apLzRun(); }, 30); };   // 줄 자리가 바뀌니 화살표도 다시(P\u004f 합계 화살표 포함)
  if (document.fonts.ready) document.fonts.ready.then(again);
  if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', again);
})();

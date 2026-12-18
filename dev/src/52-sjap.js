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
var AP_FL = { pjTool: 'Main Tool', pjProc: 'Process', qty: 'Qty.', pjShip: 'Ship Date', pjEval: 'Eval. Period', pjRmk: 'Remarks', pjPlace: 'Place', pjPpl: '담당자', pjPo: 'P\u004f No.', pjPoD: 'P\u004f 날짜', pjPoNt: 'P\u004f 메모', pjWhy: '배경 (Goal)', pjProb: '해결할 문제', pjGoal: '궁극 목표' };
var AP_LONG = { pjWhy: 1, pjProb: 1, pjGoal: 1, pjRmk: 1, pjPoNt: 1 };
function apOn() { return SJ && !ui.sjf.apOff && sjTabNow() === 'board'; }
/* 날짜: 올해면 12.17, 다른 해면 '27.01.30 (관리표 모양) */
function apMD(t) { return fmtYMD(t); }   // 날짜는 어디서나 연도까지 2026.12.17 (사용자 규칙 12/17: 같은 종류는 같은 규칙)
function apToday() { return apMD(now()); }
function apDateTxt(v) { var r = parseRdd(v || ''); return r && !r.month ? apMD(r.t) : String(v || '').replace(/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/g, function (m, y, mo, dd) { return y + '.' + (+mo) + '.' + (+dd); }); }   // 글 속 2026-07-09도 2026.7.9로
var AP_DATE_RE = /^(?:'?\d{2,4}[./-])?\d{1,2}[./]\d{1,2}(?![\d])|^\d{4}-\d{1,2}-\d{1,2}|^\d{1,2}\s*월/;
function apColor(co) { var L = companies(), i = L.indexOf(co); return AP_CC[(i < 0 ? 0 : i) % AP_CC.length]; }
function apTops(co, closed) { return casesOf(co.id, closed).filter(function (c) { var p = parentOf(c); return !(isLot(c) && p && p.companyId === co.id); }); }
function apLots(c) { return isLot(c) ? [] : lotsOfOrder(c).filter(function (l) { return !l.closed === !c.closed; }); }
function apOpen(c) {
  if (ui.sjf.apAll || (ui.sjf.apOpen && ui.sjf.apOpen[c.id])) return true;
  var s = ui.sel && IX.cs[ui.sel]; return !!(ui.only === c.id && s && isLot(s) && s.parent === c.id);   // 왼쪽 목록에서 항차를 누르면 그 P\u004f를 펼쳐 보여 줌
}
function apLotName(l) { var m = /^\s*(\d+\s*차)/.exec(l.name || ''); return (m ? m[1] + ' ' : '') + (l.model || (m ? '' : l.name) || ''); }

/* ── 본문: 업체 띠 + 줄들 + 새 줄 ── */
function apBodyHtml(list, full) {
  var h = '<div class="apw"><div class="aptb">' + apLegendHtml(), after = '';   // 12/18 표(.aptb) = 칸 폭이 내용만큼(지금 폭이 최대) + 바깥 테. 칸 머리는 apFitHead가 같은 폭으로 맞춤
  list.forEach(function (co) {
    var open = full || !(ui.coFold && ui.coFold[co.id]), tops = apTops(co, false);
    if (ui.only) tops = tops.filter(function (c) { return c.id === ui.only; });
    var MI = ui.only ? [] : tops.filter(isMini);   // 간단히 보기 P\u004f는 줄에서 빼고 작은 카드로(46-mini.js). 왼쪽 목록에서 누르면(ui.only) 원래 줄
    if (MI.length) tops = tops.filter(function (c) { return !isMini(c); });
    var shown = tops.filter(pjShow);
    h += '<section class="apcog cog" data-co="' + co.id + '" style="--cc:' + apColor(co) + '">' + apCoBand(co, tops.length, open, full);
    if (open) {
      h += apCoBg(co);
      shown.forEach(function (c) { h += apRowWrap(c); });
      if (!tops.length && MI.length) h += '<div class="apnone"><button type="button" class="lnk" data-a="goMini">P\u004f ' + MI.length + '개가 모두 간단히 보기에 있어</button></div>';
      else if (!tops.length) h += '<div class="apnone">아직 P\u004f가 없어. 아래 빈 줄에 모델을 쓰고 Enter</div>';
      if (!ui.only) h += apNewRow(co);
      if (full && MI.length) after += miniGridHtml(MI, co.id, '간단히 보기');   // 간단 카드는 표 밖(표 아래 회색 바닥)에
      var closed = full && !ui.only ? apTops(co, true) : [];
      if (closed.length) { h += '<button type="button" class="closedb apclosed" data-a="toggleClosed" aria-expanded="' + !!ui.showClosed + '">끝난 PO ' + closed.length + '</button>'; if (ui.showClosed) closed.forEach(function (c) { h += apRowWrap(c); }); }
    }
    h += '</section>';
  });
  var ML = full ? [] : miniAll();
  return h + '</div>' + after + (ML.length ? miniGridHtml(ML, '', '간단히 보기') : '') + '</div>';
}
function apRowWrap(c) { var inner = apRowHtml(c); return inner.replace('<div class="apr', '<div data-hh="' + strHash(inner) + '" class="apr'); }   // 글 지문: 바뀐 줄만 다시 그림(30-core patchKeep)
function apLegendHtml() {
  return '<div class="apleg" aria-hidden="true"><span class="aplt">할 일 출처</span><span class="apsrc s-o">원문</span><span class="apll">엑셀에 있던 할 일</span><span class="apsrc s-p">제안</span><span class="apll">새로 넣은 할 일</span><span class="apsrc s-c">확인</span><span class="apll">맞는지 확인할 것</span>' +
    '<span class="aplt">진행</span><span class="app s-done"><b class="appb">끝남</b></span><span class="app s-now"><b class="appb">진행 중</b></span><span class="app s-wait"><b class="appb">대기</b></span><span class="app s-todo"><b class="appb">아직</b></span></div>';
}
function apHeadHtml() {
  return '<div class="colh aph0" aria-hidden="true"><span>고객 · PO</span><span>P\u004f · 진행</span><span>배경 · 경과</span><span>Action Plan<em>1번부터 순서대로 하기</em></span><span>궁극 목표</span></div>';
}
function apCoBand(co, n, open, full) {
  return '<div class="apco" data-id="' + co.id + '">' + (full ? '' : pmBtn(open, 'coFold', co.id, '업체')) +
    '<button type="button" class="apcon" data-a="goCo" data-id="' + co.id + '" title="' + esc(co.name) + ' 안으로 들어가기"><strong>' + esc(co.name) + '</strong>' + (co.full ? '<span class="apcof">(' + esc(co.full) + ')</span>' : '') + '<span class="apcoc">· ' + n + 'PO</span></button>' +
    urgDot(urgOfCo(co), 'cod', 'co', co.id) + coToolsHtml(co) + '</div>';
}
/* 업체 배경(사용자 12/17: 무엇을 고르든 업체 맨 위에 같은 모양) = 띠 밑 한 줄 칸 */
function apCoBg(co) { return '<div class="apcobg" data-xcol="s">' + sjBgHtml(co, true, true, '업체 배경') + '</div>'; }

/* ── P\u004f 한 줄 ── */
function apRowHtml(c) {
  var open = apOpen(c), live = !c.closed, lots = apLots(c);
  return '<div class="apr' + (open ? ' open' : '') + (c.closed ? ' closed' : '') + '" data-id="' + c.id + '"><div class="apg">' +
    apC1(c, lots, open) + apC2(c) + apC3(c, lots, open, live) + apC4(c, lots, open, live) + apC5(c) + '</div>' + apTrkHtml(c, lots, live) + (open ? apDetHtml(c) : '') + '</div>';
}
function apKV(lab, v, cls) { return '<div class="apkv' + (cls ? ' ' + cls : '') + '"><span class="apk">' + lab + '</span><span class="apv">' + v + '</span></div>'; }
function apRo(v) { return v ? '<span class="apro">' + esc(v) + '</span>' : DASH; }
/* 칸 = 글처럼 보이는 쓰는 칸. Enter = 저장하고 다음 칸, Shift/Alt+Enter = 칸 안 줄바꿈, Esc = 취소. 비면 빨간 "미확인" */
function apF(c, f, ph, cls) {
  var v = c[f] || '';
  return '<textarea rows="1" class="apf autoh' + (cls ? ' ' + cls : '') + (ph === '—' ? ' soft' : '') + '" data-fk="apf-' + c.id + '-' + f + '" data-id="' + c.id + '" data-f="' + f + '" data-c="apSet" data-e="apFEnter" data-nl="1" placeholder="' + esc(ph || '미확인') + '" aria-label="' + esc(AP_FL[f] || f) + '" spellcheck="false"' + (c.closed ? ' readonly' : '') + '>' + esc(v) + '</textarea>';
}
function apC1(c, lots, open) {
  var src = lots.length ? lots : [c], kinds = [], models = [];
  src.forEach(function (x) { if (x.pjKind && kinds.indexOf(x.pjKind) < 0) kinds.push(x.pjKind); var m = String(x.model || '').trim(); if (m && models.indexOf(m) < 0) models.push(m); });
  var title = models.length ? models.join(' / ') : c.name || '';
  var nMod = sjHeads(c.id, false).length, more = (lots.length ? '항차 ' + lots.length : '') + (lots.length && nMod ? ' · ' : '') + (nMod ? '모듈 ' + nMod : '');
  var h = '<div class="apc1"><div class="apt">' + kinds.map(function (k) { return pjKindTag({ pjKind: k }); }).join('') + '<strong class="aptn">' + (title ? esc(title) : '<span class="iph unk">모델 미확인</span>') + '</strong>' + urgDot(urgOfCase(c), 'nmd', 'case', c.id, c.closed) +
    '<button type="button" class="apxb" data-a="apOpen" data-id="' + c.id + '" aria-expanded="' + open + '" title="' + (open ? '접기' : '펼치기: 이 아래에 항차 카드 · 모듈 흐름 · 채널 트리') + '">' + (open ? ICO.pmM : ICO.pmP) + '<span>' + (open ? '접기' : '펼치기') + '</span>' + (more ? '<small>' + more + '</small>' : '') + '</button></div>' +
    '<div class="apsub">' + pjPoKindTag(c) + '<span class="apnm" title="이름 (왼쪽 목록에서 고침)">' + esc(c.name || '') + '</span></div><div class="apkvs">';
  h += apKV('Product', lots.length ? apRo(kinds.map(pjKindName).join(' / ')) : pjKindSeg(c));   // 장비 › 칠러 · 스크러버 / 파츠 (51-sjproj.js)
  h += apKV('Main Tool', apF(c, 'pjTool')) + apKV('Process', apF(c, 'pjProc'));
  if (lots.length) {
    h += apKV('Qty.', apRo(orderQtyText(c) + ' (' + lots.map(function (l) { return apLotName(l) + ' ' + (qtyBare(l.qty) || '?'); }).join(' · ') + ')'));
    h += apKV('Ship Date', apRo(lots.map(function (l) { var v = l.pjShip || l.date || ''; return apLotName(l) + ' ' + (v ? apDateTxt(v) : '미확인'); }).join(' · ')));
  } else {
    var q = qtyBare(c.qty);
    h += apKV('Qty.', apF(c, 'qty') + (/^\d+$/.test(q) ? '<span class="apun">대</span>' : ''), 'apq1');
    h += apKV('Ship Date', apF(c, 'pjShip'));
  }
  h += apKV('Eval. Period', apF(c, 'pjEval', '—')) + apKV('Remarks', apF(c, 'pjRmk', '—'));
  var spec = lots.length ? lots.map(function (l) { var t = apSpecTxt(l); return t ? '<div class="aplsp"><b>' + esc(apLotName(l)) + '</b> ' + esc(t) + '</div>' : ''; }).join('') : (pjSpecBox(c) + pjQtyBox(c) + (pjN(qtyBare(c.qty)) >= 2 ? pjSplitSeg(c) : ''));
  if (spec || !src.every(function (x) { return x.pjKind === 'parts'; })) h += apKV('스펙', spec || DASH, 'apspec');   // 파츠는 채널 · Inlet 사양이 없음
  h += apKV('Place', apF(c, 'pjPlace')) + apKV('담당자', apF(c, 'pjPpl'));
  return h + '</div></div>';
}
/* 항차 사양 한 줄 글(펼치지 않아도 보이게): 칠러 = 채널 수 + 채널별 온도, 스크러버 = Inlet · Channel */
function apSpecTxt(l) {
  if (l.pjKind === 'chi' && l.pjCh) { var t = (l.pjChT || []).slice(0, pjChN(l)).map(function (v, i) { return v ? 'Ch' + (i + 1) + ' ' + v + '°C' : ''; }).filter(Boolean); return 'No. of Channel ' + l.pjCh + (t.length ? ' (' + t.join(' · ') + ')' : ''); }
  if (l.pjKind === 'scr' && (l.pjInlet || l.pjCh)) return 'No. of Inlet ' + (l.pjInlet || '?') + ' · No. of Channel ' + (l.pjCh || '?');
  return '';
}
/* P\u004f · 진행: P\u004f No. 크게 · 날짜 · 메모 + 진행 알약(끝남 · 진행 중 · 대기 · 아직) */
function apC2(c) {
  var k = sjStageKey(c.stage), quote = !k || k === 'quote';
  return '<div class="apc2"><div class="appo"><span class="apk">P\u004f No.</span>' + apF(c, 'pjPo', quote ? 'P\u004f 미발행' : '미입력', 'appon') + '</div>' +
    apKV('날짜', apF(c, 'pjPoD', '미입력')) + apKV('메모', apF(c, 'pjPoNt', '—')) + apPills(c) + '</div>';
}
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
  if (!open) lots.forEach(function (l) {
    var L = sjBg(l); if (!L.length) return;
    h += '<div class="aplbg"><button type="button" class="aplbl" data-a="apOpen" data-id="' + c.id + '" title="펼쳐서 고치기">' + esc(apLotName(l)) + '</button>' + L.map(function (x) { return '<div class="aplbx' + (x.urg ? ' u-' + x.urg : '') + (x.lv ? ' lv' : '') + '">' + esc(sjIn(x.t)) + '</div>'; }).join('') + '</div>';
  });
  return h + '</div>';
}
/* Action Plan: 해결할 문제 + 번호 붙은 할 일(두 단) + 맨 아래 쓰는 줄 */
function apC4(c, lots, open, live) {
  var show = !!ui.sjf.endOpen[c.id + ':ap'], R = apUnits(c, show);
  var h = '<div class="apc4"><div class="approb"><span class="apl0">해결할 문제</span>' + apF(c, 'pjProb') + '</div>' + (open ? apMirror(R) : apList(c, R, live));
  if (R.endedN || show) h += '<button type="button" class="dmore apend" data-a="sjEndMore" data-k="' + c.id + ':ap">' + (show ? '끝난 것 접기' : '끝난 것 ' + R.endedN) + '</button>';
  if (!open) h += apLotNow(c, lots);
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
function apList(c, R, live) {
  var U = R.U, n = U.length, cut = apCut(U);
  var col = function (a, b, k) { var s = ''; for (var i = a; i < b; i++) s += apUnitHtml(U[i], live, R); return '<div class="apcol" data-xcol="a' + k + '">' + s + '</div>'; };
  var h = '<div class="apl' + (cut < n ? ' two' : '') + '" data-case="' + c.id + '">' + (n ? col(0, cut, 1) + (cut < n ? col(cut, n, 2) : '') : '');
  if (live) h += '<div class="apqw" data-xcol="ah"><span class="apnum q" aria-hidden="true">' + (R.n + 1) + '</span><textarea rows="1" class="qline autoh apq" data-a="noop" data-fk="apq-' + c.id + '" data-case="' + c.id + '" data-e="apAdd" data-nl="1" placeholder="누가 무엇을 하기 (언제) 쓰고 Enter   예: 영업 고객에게 일정 확인 연락하기 (즉시)" aria-label="할 일 쓰기: 부서 · 할 일 · (언제)"></textarea>' + tplBtnHtml(c, 'apq-' + c.id) + '</div>';
  return h + '</div>';
}
function apUnitHtml(u, live, R) {
  var it = u.it, id = it.id;
  if (u.t === 'hd') {
    var edit = ui.editItem === id;
    return '<div class="apu aphd" data-id="' + id + '"><span class="sjdm" aria-hidden="true"></span>' + (ui.sjDate === id ? sjDateIn(it) : sjDateChip(it)) +
      '<div class="ln sjhx aphx' + (edit ? ' editing' : '') + sjLkCls(it) + '" draggable="false" data-sdg="1" data-a="itemOpen" data-id="' + id + '">' +
      (edit ? '<textarea rows="1" class="inp tedit autoh" data-nl="1" data-fk="tedit" data-c="itemRename" data-e="teditDone" data-id="' + id + '" placeholder="무슨 일이 벌어졌는지 쓰고 Enter" aria-label="모듈 머리 고치기">' + esc(it.text) + '</textarea>' : '<span class="tx">' + esc(it.text) + '</span>') +
      (TOUCH || !live || edit ? '' : '<span class="tail"><button type="button" class="xdel" data-a="sjIssueDel" data-id="' + id + '" title="이 모듈 통째로 지우기 (Ctrl+Z로 되돌리기)" aria-label="이 모듈 지우기">' + ICO.x + '</button></span>') + '</div></div>';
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
/* 펼친 동안: 같은 목록을 그림으로(누르면 아래 판의 그 줄로) */
function apMirror(R) {
  var row = function (u) {
    var it = u.it, dn = sjDone(it);
    if (u.t === 'hd' || u.t === 'mid') return '<div class="apxr hd" data-a="apGo" data-id="' + it.id + '"><span class="sjdm" aria-hidden="true"></span><span class="apxt">' + esc(it.text) + '</span></div>';
    return '<div class="apxr' + (dn ? ' dn' : '') + (u.t === 'if' ? ' if' : '') + (it.src === 'c' ? ' ck' : '') + '" data-a="apGo" data-id="' + it.id + '">' + (u.t === 'if' ? '<span class="sjifc">만약</span>' : '<b class="apnum' + (dn ? ' d' : R.ns[it.id] ? ' n' : '') + '">' + u.n + '</b>') +
      apPicHtml(it, true) + apDeptHtml(it, true) + '<span class="apxt">' + esc(itemText(it)) + '</span>' + apWhenHtml(it, { n: u.n }, true) + apDoneHtml(it) + apSrcHtml(it) + '</div>';
  };
  return '<div class="apl apmir"><div class="apmirn">펼친 동안은 아래 판에서 고쳐 (접으면 여기서 바로)</div><div class="apmc">' + R.U.map(row).join('') + '</div></div>';
}
ACT.apGo = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')]; if (!it) return; var ln = document.querySelector('.apdet .ln[data-id="' + it.id + '"]'); if (!ln) return; if (ln.scrollIntoView) ln.scrollIntoView({ block: 'center' }); ln.classList.add('flash'); setTimeout(function () { ln.classList.remove('flash'); }, 1400); };
/* 펼치지 않았을 때: 항차마다 지금 할 일 한 줄(누르면 펼침) */
function apLotNow(c, lots) {
  if (!lots.length) return '';
  var rows = lots.map(function (l) {
    var nw = [];
    sjTops(l.id).forEach(function (t) { if (t.ended) return; if (sjIsHead(t)) nw = nw.concat(sjState(t).now); else if (!sjDone(t) && !t.fail) nw.push(t); });
    var q = qtyBare(l.qty), d = l.pjShip || l.date || '';
    return '<button type="button" class="aplr" data-a="apOpen" data-id="' + c.id + '"><b>' + esc(apLotName(l)) + (q ? ' ' + esc(q) + '대' : '') + '</b>' + (d ? '<span class="apld">' + esc(apDateTxt(d)) + '</span>' : '') +
      '<span class="aplt2">' + (nw.length ? '지금: ' + esc(itemText(nw[0])) + (nw.length > 1 ? ' 외 ' + (nw.length - 1) : '') : '지금 할 일 없음') + '</span></button>';
  }).join('');
  return '<div class="aplots"><span class="apl0">항차별 지금</span>' + rows + '</div>';
}
/* 펼친 아래 = 원래 판 (그 P\u004f + 항차 카드). 그 P\u004f 경과는 위 줄에 있으니 숨김 */
function apDetHtml(c) {
  var arr = casesOf(c.companyId, !!c.closed).filter(function (x) { return x.id === c.id || x.parent === c.id; });
  arr = arr.filter(function (x) { var p = parentOf(x); return !(p && !p.closed === !x.closed && isFolded(p) && ui.sel !== x.id); }).filter(pjShow);
  AP_DET = c.id; var h;
  try { h = cardsHtml(arr, !!ui.co); } finally { AP_DET = ''; }
  return '<div class="apdet">' + sjColh() + h + '</div>';
}
/* 업체마다 맨 아래 빈 줄(관리표 "새 PO 입력용"): 모델 쓰고 Enter = 새 P\u004f 한 줄, 커서는 Main Tool로 */
function apNewRow(co) {
  return '<div class="apr apnew" data-co="' + co.id + '"><div class="apg"><div class="apc1"><span class="apnl">새 PO 입력용</span><textarea rows="1" class="qline autoh apnq" data-a="noop" data-fk="apn-' + co.id + '" data-co="' + co.id + '" data-e="apNew" data-nl="1" placeholder="모델 쓰고 Enter (예: Chiller ABC-10)" aria-label="새 PO: 모델 쓰기"></textarea>' +
    '<div class="apghost">Product · Main Tool · Process · Qty. · Ship Date · Eval. Period · Remarks · 스펙 · Place · 담당자</div></div>' +
    '<div class="apc2 apghost">P\u004f No. · 날짜 · 진행</div><div class="apc3 apghost">배경 (Goal)<br>경과 (Status)</div><div class="apc4 apghost">해결할 문제<br>1 누가 무엇을 하기 (언제)</div><div class="apc5 apghost">목표</div></div></div>';
}

/* ── 줄에 붙는 것 (lineHtml → sjLnPre · sjLnPost가 o.ap일 때 부름) ── */
/* PIC(담당자) = 원래 앱 담당자(it.pids, 사람 목록) 그대로. 정했으면 이름, 안 정했으면 옅은 "PIC" — 눌러서 줄 밑 칸에서 고르기 · 새 이름은 쓰고 Enter */
function apPicHtml(it, ro) {
  if (sjK(it) === 'ev') return '';
  var ps = pidsOf(it), nm = ps.map(function (id) { return IX.person[id].name; });
  if (!ps.length && (ro || sjDone(it) || it.ended)) return '';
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
function apDoneHtml(it) { return sjDone(it) && it.doneAt ? '<span class="apdd" title="끝낸 날">✓ ' + apMD(it.doneAt) + '</span>' : ''; }
function apSrcHtml(it) { for (var i = 0; i < AP_SRC.length; i++) if (AP_SRC[i][0] === it.src) return '<span class="apsrc s-' + it.src + '">' + AP_SRC[i][1] + '</span>'; return ''; }
function apPre(it, ap) {
  if (!ap || ap.n == null || ap.n === '') return '';
  var dn = sjDone(it), cls = dn ? ' d' : sjFailed(it) ? ' f' : ap.now ? ' n' : '';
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
  if (x && !window.__noFocus) { ui.focus = 'apf-' + x.id + '-pjTool'; render(); }
};
CHG.apSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'); if (!c || !AP_FL[f] || c.closed) return;
  var v = AP_LONG[f] ? keepText(el.value) : keepLine(el.value);
  if (f === 'qty') v = qtyBare(v);
  if (f === 'pjShip' || f === 'pjPoD') { var dv = parseDateIn(v, now(), f === 'pjPoD'), r = dv && parseRdd(dv); if (r && !r.month) v = fmtYMD(r.t); }   // 날짜만 쓰면 연도까지(사용자 12/17). 출하일 = 앞으로 올 날, PO 날짜 = 지난 날
  var sel = '[data-fk="apf-' + c.id + '-' + f + '"]';
  if ((c[f] || '') === v) { showSaved(sel, v); return; }
  change(function () {
    c[f] = v;
    if (f === 'pjPo' && v && !isLot(c) && String(c.name || '').indexOf(v) < 0) { var pd = c.pjPoD && parseDateIn(c.pjPoD, now(), true); if (!c.pjItem && c.name) c.pjItem = c.name; c.name = 'P\u004f ' + v + ' · ' + (pd || ymd(now())); }   // P\u004f가 공식 기준 = 이름이 P\u004f 번호 · 날짜
    touch('cases', c);
  });
  showSaved(sel, c[f] || '');
};
/* Enter = 저장하고 같은 줄의 다음 칸 (마지막 칸이면 끝) */
ENT.apFEnter = function (el) {
  var nf = window.__noFocus, row = el.closest('.apr'), L = row ? [].slice.call(row.querySelectorAll('textarea.apf')) : [], nx = L[L.indexOf(el) + 1], nfk = nx ? nx.getAttribute('data-fk') : '';
  CHG.apSet(el);
  if (nf) return;
  var q = nfk && document.querySelector('[data-fk="' + nfk + '"]');
  if (q) { focusQuiet(q); var n = q.value.length; try { q.setSelectionRange(n, n); } catch (x) {} }
  else { var a = document.activeElement; if (a && a.blur) a.blur(); }
};
/* Tab = 저장하고 같은 줄 다음 칸(사양 트리 칸 포함), Shift+Tab = 앞 칸. Esc = 쓰던 것 버리고 원래 값 */
function apTab(el, dir) {
  var row = el.closest('.apr'), rid = row && row.getAttribute('data-id'); if (!rid) return;
  var keyOf = function (x) { return x.getAttribute('data-fk') ? '[data-fk="' + x.getAttribute('data-fk') + '"]' : sjFxKey(x); }, me = keyOf(el);
  window.__noFocus = true; try { if (el.tagName === 'TEXTAREA') CHG.apSet(el); } finally { window.__noFocus = false; }
  var a = document.activeElement; if (a && a.blur) a.blur();
  setTimeout(function () {
    var r2 = document.querySelector('.apr[data-id="' + rid + '"]'); if (!r2) return;
    var L = [].filter.call(r2.querySelectorAll('textarea.apf, input.fx'), function (x) { return x.offsetParent !== null && !x.closest('.apdet') && !x.readOnly; });
    var cur = r2.querySelector(me), n = L[L.indexOf(cur) + dir]; if (!n) return;
    focusQuiet(n); if (n.tagName === 'INPUT') { try { n.select(); } catch (er) {} } else { var q = n.value.length; try { n.setSelectionRange(q, q); } catch (er) {} }
  }, 0);
}
if (SJ) document.addEventListener('keydown', function (e) {
  var el = e.target; if (!el.classList || !el.closest || !el.closest('.apr')) return;
  if (!el.classList.contains('apf') && !el.classList.contains('fx')) return;
  if (e.key === 'Escape' && el.classList.contains('apf')) { el.value = el.defaultValue; return; }   // 그다음 앱 Esc 처리가 칸을 빠져나감
  if (e.key === 'Tab' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); e.stopImmediatePropagation(); apTab(el, e.shiftKey ? -1 : 1); return; }
  /* 방향키 = 모든 칸(사용자 규칙): 쓰는 중에도 글 맨 앞에서 ↑ = 위 칸, 맨 끝에서 ↓ = 아래 칸 (같은 P\u004f 줄 안 칸 순서) */
  if ((e.key === 'ArrowUp' || e.key === 'ArrowDown') && !e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey && !e.isComposing && e.keyCode !== 229 && el.tagName === 'TEXTAREA') {
    var a0 = el.selectionStart, a1 = el.selectionEnd, n = el.value.length;
    if (a0 !== a1) return;
    if (e.key === 'ArrowUp' ? a0 === 0 || el.value.lastIndexOf('\n', a0 - 1) < 0 && !apWrapped(el, a0, -1) : a0 === n || el.value.indexOf('\n', a0) < 0 && !apWrapped(el, a0, 1)) { e.preventDefault(); e.stopImmediatePropagation(); apTab(el, e.key === 'ArrowUp' ? -1 : 1); }
  }
}, true);
/* 칸 안에서 접힌 줄이 위 · 아래에 더 있는지(맨 윗줄 · 맨 아랫줄에서만 옆 칸으로): 커서 자리 높이로 봄 */
function apWrapped(el, at, dir) {
  if (!el.value) return false;
  var lh = parseFloat(getComputedStyle(el).lineHeight) || 20, pad = parseFloat(getComputedStyle(el).paddingTop) || 0;
  var m = document.createElement('div'), cs = getComputedStyle(el);
  m.style.cssText = 'position:absolute;visibility:hidden;white-space:pre-wrap;overflow-wrap:anywhere;word-break:keep-all;box-sizing:border-box;width:' + el.clientWidth + 'px;font:' + cs.font + ';letter-spacing:' + cs.letterSpacing + ';padding:' + cs.padding;
  m.textContent = el.value.slice(0, at); var sp = document.createElement('span'); sp.textContent = '\u200b'; m.appendChild(sp); document.body.appendChild(m);
  var y = sp.offsetTop - pad, total = el.scrollHeight - pad * 2; document.body.removeChild(m);
  return dir < 0 ? y >= lh - 2 : y + lh < total - 2;
}
/* 펼치기 · 접기 (하나 · 모두) */
ACT.apOpen = function (el, e) {
  if (e) e.stopPropagation();
  var id = el.getAttribute('data-id'); if (!IX.cs[id]) return;
  window.__flip = true; ui.sjf.apOpen = ui.sjf.apOpen || {};
  if (ui.sjf.apAll) { ui.sjf.apAll = false; ui.sjf.apOpen = {}; companies().forEach(function (co) { apTops(co, false).concat(apTops(co, true)).forEach(function (c) { if (c.id !== id) ui.sjf.apOpen[c.id] = 1; }); }); }
  else if (apOpen(IX.cs[id])) { delete ui.sjf.apOpen[id]; if (ui.sel && IX.cs[ui.sel] && IX.cs[ui.sel].parent === id) ui.sel = id; }
  else ui.sjf.apOpen[id] = 1;
  sjSaveUi(); render();
};
ACT.apAll = function (el, e) { if (e) e.stopPropagation(); window.__flip = true; ui.sjf.apAll = !ui.sjf.apAll; ui.sjf.apOpen = {}; sjSaveUi(); render(); };
ACT.apPrint = function (el, e) { if (e) e.stopPropagation(); closeFloat(); render(); setTimeout(function () { window.print(); }, 60); };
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
  var lr = el.getBoundingClientRect(); ui.pop = { type: 'item', id: id, ap: 1, x: Math.max(8, Math.min(lr.left, window.innerWidth - 300)), y: Math.max(8, lr.bottom + 4), ay: lr.top }; render();
};
function apPopHtml(it) {
  var id = it.id, D = String(it.dept || '').split('·').filter(Boolean);
  var dept = '<div class="psub"><span class="psl">부서</span><span class="pseg">' + AP_DEPTS.map(function (d) { var on = D.indexOf(d) >= 0; return '<button type="button" data-a="apDept" data-id="' + id + '" data-v="' + d + '"' + (on ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + d + '</button>'; }).join('') + '</span></div>';
  var w = it.when || '', wv = w || (it.due ? (new Date(it.due).getMonth() + 1) + '/' + new Date(it.due).getDate() : '');
  var when = '<div class="psub"><span class="psl">시점</span><span class="pseg">' + AP_WHEN.map(function (x) { return '<button type="button" data-a="apWhen" data-id="' + id + '" data-v="' + x + '"' + (w === x ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + x + '</button>'; }).join('') + '</span></div>' +
    '<div class="psub apwi"><span class="psl"></span><input class="apwin" data-fk="apwin" data-id="' + id + '" data-c="apWhenSet" data-e="blur" value="' + esc(wv) + '" placeholder="직접: 12/20 · 1월 중 · 회신 오면 (비우면 없음)" aria-label="시점 직접 쓰기" spellcheck="false" autocomplete="off"></div>';
  var ps = pidsOf(it), pic = '<div class="psub"><span class="psl">PIC</span><span class="pseg"><button type="button" data-a="apPic" data-id="' + id + '"' + (ps.length ? ' class="on"' : '') + '>' + (ps.length ? esc(ps.map(function (x) { return IX.person[x].name; }).join(', ')) + ' · 바꾸기' : '담당자 정하기') + '</button></span></div>';
  return sjSeg('누구 차례', 'sideSet', id, [['in', '← 내부'], ['me', '내 차례'], ['cu', '고객 →']], colKey(it)) + pic + dept + when + sjSeg('출처', 'apSrc', id, [['', '없음']].concat(AP_SRC), it.src || '');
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
  change(function () { if (it.when === v) delete it.when; else { it.when = v; it.due = 0; } touch('items', it); });
};
CHG.apWhenSet = function (el) {
  var it = IX.item[el.getAttribute('data-id')], v = keepText(el.value); if (!it) return;
  var o = { when: '', due: 0 }; if (v) apWhenTo(o, v);
  if ((it.when || '') === o.when && (it.due || 0) === o.due) return;
  ui.pop = null;
  change(function () { if (o.when) it.when = o.when; else delete it.when; it.due = o.due; touch('items', it); });
};

/* ── 경과 새 줄: 맨 앞에 오늘 날짜 (이미 날짜로 시작하면 그대로) ── */
function apStamp(o, v, lv) { return SJ && !lv && o && IX.cs[o.id] === o && v && !AP_DATE_RE.test(v) ? apToday() + ' ' + v : v; }

/* ── 칸 머리 = 표와 같은 칸 폭 (12/18 사용자 "좌우 여백 너무 많아 → 지금 폭은 최대, 시작은 내용만큼") ──
 * 표(.aptb)는 칸마다 fit-content(지금 비율 폭)라 내용이 짧으면 칸이 좁아지고 표 전체도 줄어듦. 칸 머리는 표 밖(업체 안에선 위 고정 띠)에 있어서
 * 표가 실제로 잡은 칸 폭을 읽어 그대로 씀. 다시 그릴 때 · 창 폭 · 표 폭이 바뀔 때(칸에 글을 쓰다 칸이 넓어질 때) 다시 맞춤 */
var apRO = null, apROel = null;
function apFitHead() {
  if (!SJ || typeof document === 'undefined') return;
  var hd = document.querySelector('.main.sj.ap .colh.aph0'), t = document.querySelector('.main.sj.ap .aptb');
  if (t && typeof ResizeObserver === 'function' && apROel !== t) { if (!apRO) apRO = new ResizeObserver(function () { apFitHead(); }); if (apROel) apRO.unobserve(apROel); apRO.observe(t); apROel = t; }
  if (!hd) return;
  var cs = t && getComputedStyle(t), on = cs && cs.display === 'grid';
  var cols = on ? cs.gridTemplateColumns : '', w = on ? Math.round(t.getBoundingClientRect().width * 100) / 100 + 'px' : '';
  if (hd.style.gridTemplateColumns !== cols) hd.style.gridTemplateColumns = cols;
  if (hd.style.width !== w) hd.style.width = w;
}
if (SJ && typeof window !== 'undefined') window.addEventListener('resize', function () { apFitHead(); });

/* ── 검사용 (읽기만) ── */
if (SJ) window.__apUnits = function (cid) { var c = IX.cs[cid]; if (!c) return null; var R = apUnits(c, false); return R.U.map(function (u) { return { t: u.t, id: u.it.id, n: u.n || 0 }; }); };
/* 글꼴(Pretendard)이 늦게 오면 먼저 잰 칸 높이가 틀려 글이 잘리거나 빈 줄이 생김 → 글꼴이 다 오면 칸 높이를 다시 잼(값 자르지 말기, 사용자 12/17) */
(function () {
  if (!SJ || typeof document === 'undefined' || !document.fonts) return;
  var t = 0, again = function () { clearTimeout(t); t = setTimeout(function () { var m = document.querySelector('.main'); if (m) autoHAll(m); sjArrows(); }, 30); };   // 줄 자리가 바뀌니 화살표도 다시
  if (document.fonts.ready) document.fonts.ready.then(again);
  if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', again);
})();

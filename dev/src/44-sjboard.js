/* ───────── 신규 수주 판: 이슈 묶음 (SJ에서만) ─────────
 * 칸 머리: 배경 | (순서 기둥) | ← 내부 회신 대기 | 내 차례 | 고객 회신 대기 →
 * PO · 항차 카드 = 머리 한 줄(이름 · 단계 · 대수 · 납기) + 맨 위 묶음(PO · 항차 배경 | 이슈 없는 줄 · ◇ 새 이슈 입력) + 이슈 묶음들.
 * 이슈 묶음 = 옅은 홈 하나: 머리(◆ 일어난 일 · 날짜 · 글 · 진행 막대 · 지금 누구 차례) + 왼쪽 이슈 배경 + 가운데 순서 기둥 + 오른쪽 세 칸.
 * 한 층 = 격자 한 줄, 줄은 자기 칸(누구 차례)에. 만약 = 기둥에서 점선 가지 + 마름모, 그 아래 줄 */
ui.sjf = { fold: {}, bgAll: false, ifHide: false, tab: 'pan', endOpen: {}, bgOpen: {} };
if (SJ) (function () { var s = lsGet('hc_sjui', null); if (s && typeof s === 'object') { ui.sjf.fold = s.fold && typeof s.fold === 'object' ? s.fold : {}; ui.sjf.bgAll = !!s.bgAll; ui.sjf.ifHide = !!s.ifHide; ui.sjf.more = s.more && typeof s.more === 'object' ? s.more : {}; ui.sjf.tab = s.tab === 'flow' || s.tab === 'rep' ? s.tab : 'pan'; ui.sjf.apAll = !!s.apAll; ui.sjf.apOpen = s.apOpen && typeof s.apOpen === 'object' ? s.apOpen : {}; ui.sjf.apOff = !!s.apOff; ui.sjf.mtf = s.mtf && typeof s.mtf === 'object' ? s.mtf : {}; } })();
function sjTabNow() { var t = ui.sjf.tab; return t === 'rep' || t === 'flow' ? t : 'board'; }
function sjSaveUi() { lsSet('hc_sjui', { fold: ui.sjf.fold, bgAll: ui.sjf.bgAll, ifHide: ui.sjf.ifHide, tab: ui.sjf.tab, more: ui.sjf.more || {}, apAll: !!ui.sjf.apAll, apOpen: ui.sjf.apOpen || {}, apOff: !!ui.sjf.apOff, mtf: ui.sjf.mtf || {}, pv: 1 }); }
var SJC = { 'in': 5, me: 7, cu: 9 }, SJ_COLS = ['in', 'me', 'cu'];
/* 창 폭에 따른 판 모양 (명세 5-7): w = 넓음(배경 = 왼쪽 칸) · nb = 1560 이하(배경 = 이슈 머리 밑 가로 띠) · ph = 폰 700 이하(한 줄로 세우기) */
function sjLay() { var w = window.innerWidth; return w <= 700 ? 'ph' : w / curZoom() <= 1560 ? 'nb' : 'w'; }
ui.sjLay = '';
function sjMainCls() { var l = ui.sjLay = sjLay(); return ' sj' + (ui.sjf.tab === 'rep' ? ' rep' : ui.sjf.tab === 'flow' ? ' flow' : '') + (l !== 'w' ? ' nb' : '') + (l === 'ph' ? ' ph' : '') + (apOn() ? ' ap' : ''); }
function sjBgN() { return sjLay() === 'w' ? 3 : 1; }   // 접힌 배경에서 늘 보이는 줄 수 (색 · 보고 표시한 줄은 따로 늘 보임)
if (SJ) window.addEventListener('resize', function () { if (!mode || ui.tab !== 'board' || !ui.sjLay || sjLay() === ui.sjLay) return; if (typing()) pendingRender = true; else render(); });
var SJ_X0 = 13, SJ_XS = 11;   // 순서 기둥: 원 가운데 x, 만약 한 단계마다 오른쪽으로

/* ── 카드 머리 한 줄 ── */
function sjCrowHtml(c, full) {
  var lot = isLot(c) && parentOf(c), kids = !isLot(c) ? lotsOfOrder(c) : [], voy = c.kind === 'voy', folded = isFolded(c);
  var nm = ui.editCase === c.id ? '<textarea rows="1" class="inp cedit autoh' + (ui.newCase === c.id ? ' cnew' : '') + '" data-fk="cedit" data-c="caseRename" data-e="caseRenameDone" data-case="' + c.id + '"' + (ui.newCase === c.id ? '' : ' placeholder="이름을 여기에 입력하고 Enter"') + ' aria-label="이름">' + esc(c.name) + '</textarea>'
    : '<strong class="nm" title="' + esc(caseTitle(c)) + '">' + (c.name ? esc(c.name) : '<span class="iph">—</span>') + '</strong>';
  var tools = '';
  if (c.closed) tools = '<span class="ctools on"><button type="button" class="ctool" data-a="caseReopen" data-id="' + c.id + '">다시 열기</button></span>';
  else if (!folded) tools = '<span class="ctools">' + (lot ? '' : voy ? '<button type="button" class="ctool" data-a="lotAdd" data-id="' + c.id + '" title="이 PO 아래에 항차 한 줄 더하기">' + ICO.plus + '항차 추가</button>' : '<button type="button" class="ctool" data-a="newCaseOpen" data-parent="' + c.id + '" title="이 PO 아래에 항차 한 줄 더하기">' + ICO.plus + '항차 추가</button>') +
    '<button type="button" class="ctool" data-a="factOpen" data-case="' + c.id + '" title="메모: 이 줄에서 계속 볼 것">메모</button></span>';
  var del = '';   // 사용자 12/17: 카드 머리(헤딩)는 판에서 못 지움(✕ · 우클릭 삭제 없음). 지우려면 왼쪽 목록에서(Delete · 우클릭)
  var ud = urgDot(urgOfCase(c), 'nmd', 'case', c.id, c.closed);
  /* 사용자 12/17: 판의 제목 자리는 업체 헤딩. 항차가 있는 P\u004f(묶음)는 판에선 가는 띠만(이름은 왼쪽 목록), P\u004f 번호 · 날짜 · 장소 등은 항차(장비) 카드 머리 칸에 */
  var grp = !lot && kids.length > 0;
  var hd, body;
  if (grp) {
    hd = '<div class="sjhd pjgh">' + pmBtn(!folded, 'fold', c.id, '이 PO와 항차') + '<span class="sjnm">' + nm + '</span>' + pjTotHtml(c) + ud + (folded ? '<span class="foldtag">접힘</span>' : '') +   // 사용자 12/17: 이름 바로 옆 '총 n대'(아래 Qty 자동 합계), 그 옆 종류
      '<span class="pjgi">' + pjPoKindSeg(c) + pjStageSeg(c) + ftext(c, 'pjGoal', '목표', 'pjf') + '</span>' + tools + del + '</div>';
    body = folded ? '<div class="fsumw" data-a="fold" data-id="' + c.id + '">' + sjSumText([c].concat(kids)) + '</div>' : euHtml(c) + factsSpot(c, full) + sjBodyHtml(c) + pjHistHtml(c);
  } else {
    hd = '<div class="sjhd">' + (folded ? pmBtn(false, 'fold', c.id, '이 카드') : '') + pjKindSeg(c) + '<span class="sjnm">' + nm + '</span>' + ud + (folded ? '<span class="foldtag">접힘</span>' : '') +
      '<span class="sjinf">' + pjNeed(fnum(c, 'qty', 'Qty.', '대', qtyBare(c.qty))) + pjSplitSeg(c) + (lot ? '' : pjPoKindSeg(c) + ftext(c, 'pjGoal', '목표', 'pjf')) + '</span>' + tools + del + '</div>' + (folded ? '' : pjTilesHtml(c));
    body = folded ? '<div class="fsumw" data-a="fold" data-id="' + c.id + '">' + sjSumText([c]) + '</div>' : euHtml(c) + factsSpot(c, full) + sjBodyHtml(c) + pjHistHtml(c);
  }
  return '<div class="crow sjr' + (ui.sel === c.id ? ' sel' : '') + (lot ? ' lotr' : '') + (folded ? ' cfold' : '') + (c.closed ? ' closed' : '') + (grp ? ' pjgrp' : '') + '" data-a="select" data-id="' + c.id + '">' + hd + body + '</div>';
}
/* 접힌 카드 요약: 지금인 줄을 누구 차례별로 */
function sjSumText(cs) {
  var o = { me: 0, 'in': 0, cu: 0 };
  cs.forEach(function (c) {
    if (c.closed) return;
    sjTops(c.id).forEach(function (t) {
      if (t.ended) return;
      if (sjIsHead(t)) sjState(t).now.forEach(function (x) { o[colKey(x)]++; });
      else [t].concat(subTree(t)).forEach(function (x) { if (!sjDone(x) && !x.ended && !x.fail && (sjRole(x) !== 'if' || sjIfState(x) === 'live')) o[colKey(x)]++; });
    });
  });
  return '<span class="fsum">내 차례 ' + o.me + ' · 내부 ' + o['in'] + ' · 고객 ' + o.cu + '</span>';
}

/* ── 카드 몸통: 맨 위 묶음 + 이슈들 + 끝난 이슈 ── */
function sjBodyHtml(c) {
  var live = !c.closed, h = '<div class="sjbody">' + sjBaseHtml(c, live);
  sjHeads(c.id, false).forEach(function (hd) { h += sjIssueHtml(hd, live); });
  /* 모듈 추가(사용자 12/17 "모듈도 쉽게 추가하고 헤딩에 적을 수 있게"): 모듈들 아래 늘 보이는 단추 → 새 모듈이 생기고 커서는 바로 머리(무슨 일이 벌어졌나)에. 항차 · 항차 없는 PO에 (항차가 있는 PO는 항차마다) */
  if (live && (isLot(c) || !lotsOfOrder(c).length || sjHeads(c.id, false).length > 0)) h += '<button type="button" class="sjmadd" data-a="sjModAdd" data-id="' + c.id + '" title="새 모듈: 무슨 일이 벌어졌는지(머리)부터 쓰고, 그 아래로 할 일 흐름을 이어 가">' + ICO.plus + '모듈 추가<small>무슨 일이 벌어졌는지부터 쓰기</small></button>';
  var ended = sjHeads(c.id, true);
  if (ended.length) {
    var op = !!ui.sjf.endOpen[c.id];
    h += '<button type="button" class="dmore sjendb" data-a="sjEndMore" data-k="' + c.id + '">' + (op ? '끝난 이슈 접기' : '끝난 이슈 ' + ended.length) + '</button>';
    if (op) ended.forEach(function (hd) { h += sjIssueHtml(hd, false); });
  }
  return h + '</div>';
}
/* 맨 위 묶음: 왼쪽 PO · 항차 배경, 오른쪽 이슈 없는 줄(옛 자료) + ◇ 새 이슈 입력 */
/* 이슈 없는 줄이 없으면 홈 없이 카드 바탕에 바로(시안). ◇ 새 이슈 입력은 항차 · 항차 없는 PO에만 (항차가 있는 PO는 항차마다) */
function sjBaseHtml(c, live) {
  var R = sjLooseRows(c), rows = R.rows, has = rows.length > 0 || R.endedN > 0;
  var bgOn = sjCaseBgOn(c); if (!has && !bgOn) return '';
  var g = sjGridHtml({ owner: c, live: live, rows: rows, st: null, inputs: live && has, key: c.id, dia: '', endedN: R.endedN, endKey: c.id + ':l', noBg: !bgOn });
  /* 머리 없는 묶음(옛 줄)도 모듈 하나: 맨 위 머리 칸에 무슨 일이 벌어졌는지 쓰고 Enter → 그 줄들이 그 머리 아래 흐름(1층 · 2층…)이 됨 */
  var hd = has && live ? '<div class="sjih sjih0" data-xcol="h"><span class="sjfb" aria-hidden="true"></span><span class="sjdm o" aria-hidden="true"></span><span class="sjlab">일어난 일</span><textarea rows="1" class="qline autoh sjwq" data-a="noop" data-fk="sw-' + c.id + '" data-case="' + c.id + '" data-e="sjWrap" data-nl="1" placeholder="이 모듈의 머리: 무슨 일이 벌어졌는지 쓰고 Enter" aria-label="이 모듈의 머리: 무슨 일이 벌어졌는지 쓰기"></textarea></div>' : '';
  return '<div class="sji sjbase' + (has ? ' sjmod0' : ' sjb0') + (bgOn && sjBg(c).length ? '' : ' sjbe') + (bgOn ? '' : ' sjnobg') + '" data-case="' + c.id + '">' + hd + g + '</div>';
}
/* 층별 보임 규칙(사용자 12/17): 업체 제목 · 업체 배경은 무엇을 고르든 판 맨 위에 늘 같은 모양.
 * PO(견적 포함) · 항차의 배경은 왼쪽 목록에서 그 PO(나 그 아래 항차)를 골랐을 때만. 업체 · 전체 화면에는 안 섞임 */
function sjCaseBgOn(c) { if (AP_DET) return !(c && c.id === AP_DET); return !!ui.only; }   // 관리표 메인(12/17 밤): 펼친 아래 판은 항차 배경을 늘 보이고, 그 P\u004f 경과는 위 줄에만
function sjCoBgHtml(co) {
  var g = sjGridHtml({ owner: co, live: true, rows: [], st: null, inputs: false, key: co.id, dia: '', endedN: 0, endKey: co.id + ':l', bgLab: '업체 배경' });
  return '<div class="sjcob" data-co="' + co.id + '"><div class="sjbody"><div class="sji sjbase sjb0 sjcoi' + (sjBg(co).length ? '' : ' sjbe') + '" data-co="' + co.id + '">' + g + '</div></div></div>';
}
function sjLooseRows(c) {
  var rows = [], endedN = 0, show = !!ui.sjf.endOpen[c.id + ':l'];
  sjLoose(c.id).forEach(function (x) {
    if (x.ended && !show) { endedN++; return; }
    var r = { t: 'O', cells: { 'in': [], me: [], cu: [] }, all: [x] }; r.cells[colKey(x)].push(x); rows.push(r);
    sjIfRows(x, 1, rows, -1, show);
  });
  return { rows: rows, endedN: endedN };
}
function sjIfRows(x, d, rows, k, show) {
  sjIfs(x).forEach(function (y) {
    if (ui.sjf.ifHide || (y.ended && !show)) return;
    rows.push({ t: 'if', it: y, d: d, k: k, p: x });
    sjIfRows(y, d + 1, rows, k, show);
  });
}
function sjIssueRows(h, st) {
  var rows = [], endedN = 0, show = !!ui.sjf.endOpen[h.id];
  st.L.forEach(function (ly) {
    if (ly.ev) { if (ly.ev.ended && !show) { endedN++; return; } rows.push({ t: 'ev', it: ly.ev }); return; }
    var k = st.T.indexOf(ly), vis = ly.items.filter(function (x) { if (x.ended && !show) { endedN++; return false; } return true; });
    if (!vis.length) return;
    var r = { t: 'L', k: k, n: ly.n, cells: { 'in': [], me: [], cu: [] }, all: vis };
    vis.forEach(function (x) { r.cells[colKey(x)].push(x); });
    rows.push(r);
    vis.forEach(function (x) { sjIfRows(x, 1, rows, k, show); });
  });
  return { rows: rows, endedN: endedN };
}

/* ── 이슈 묶음 ── */
function sjIssueHtml(h, live) {
  var st = sjState(h), fold = !!ui.sjf.fold[h.id] && !h.ended, cls = 'sji' + (fold ? ' sjfold' : '') + (h.ended ? ' sjdone' : '') + (urgOwn(h) ? ' u-' + h.urg : '') + ' st-' + st.st;
  var out = '<section class="' + cls + '" data-id="' + h.id + '">' + sjHeadHtml(h, st, live, fold);
  if (!fold) {
    var R = sjIssueRows(h, st);
    out += sjGridHtml({ owner: h, live: live, rows: R.rows, st: st, inputs: live, key: h.id, head: h, endedN: R.endedN, endKey: h.id });
  }
  return out + '</section>';
}
function sjDateChip(it, cls) {
  var d = parseRdd(it.at || '') || null, t = d && !d.month ? d.t : it.c;
  return '<button type="button" class="sjdate' + (cls ? ' ' + cls : '') + '" data-a="sjDateOpen" data-id="' + it.id + '" title="일어난 날 · 눌러서 고치기">' + (ui.sjDate === it.id ? '' : SJ && d && d.month ? new Date(d.t).getFullYear() + '.' + d.m + '월' : esc(fmtYMD(t))) + '</button>';
}
function sjDateIn(it) {
  return '<input type="text" class="sjdatein" data-fk="sjd-' + it.id + '" data-id="' + it.id + '" data-c="sjDateSet" data-e="blur" value="' + esc(it.at ? dateInText(it.at, now()) : fmtMD(it.c)) + '" placeholder="예: 3/21" aria-label="일어난 날 (예: 3/21)" spellcheck="false" autocomplete="off">';
}
/* 이슈 머리: ∨ 접기 · ◆ 일어난 일 · 날짜 · 글 · (오른쪽) 진행 막대 · 끝난 층/모든 층 · 지금 누구 차례 */
function sjHeadHtml(h, st, live, fold) {
  var T = st.T, cur = st.cur, edit = ui.editItem === h.id;
  var bar = '<span class="sjpb" aria-hidden="true">' + T.map(function (t, i) { return '<i class="' + (i < cur ? 'd' : i === cur ? (st.st === 'blk' ? 'b' : 'n') : '') + '"></i>'; }).join('') + '</span>';
  var prog = T.length ? '<span class="sjprog" title="끝난 층 ' + Math.min(cur, T.length) + ' / 모든 층 ' + T.length + '">' + bar + '<span class="sjpn">' + Math.min(cur, T.length) + '/' + T.length + '</span></span>' : '';
  var nowH = '';
  if (h.ended) nowH = '<span class="sjst0">끝남</span>';
  else if (st.st === 'blk') nowH = '<span class="sjblk">막힘 · 다음 수 없음</span>';
  else if (st.st === 'done') nowH = '<span class="sjok">다 됨</span>';
  else if (st.st === 'now') {
    var seen = {}, chips = '';
    st.now.forEach(function (x) {
      var k = colKey(x), p = personOf(x), key = k + '|' + (p ? p.id : '');
      if (seen[key]) return; seen[key] = 1;
      chips += '<span class="sjw w-' + k + ' ro">' + SJ_SIDE[k] + '</span>' + (p ? '<span class="sjwho">' + esc(p.name) + '</span>' : '');
    });
    nowH = '<span class="sjnow"><span class="sjnl">지금</span>' + chips + '</span>';
  }
  var tx = edit ? '<textarea rows="1" class="inp tedit autoh" data-nl="1" data-fk="tedit" data-c="itemRename" data-e="teditDone" data-id="' + h.id + '" placeholder="무슨 일이 벌어졌는지 쓰고 Enter" aria-label="일어난 일 고치기">' + esc(h.text) + '</textarea>'
    : '<span class="tx" title="' + esc(h.text) + '">' + esc(h.text) + '</span>';
  return '<div class="sjih" data-xcol="h">' +
    (h.ended ? '<span class="sjfb" aria-hidden="true"></span>' : '<button type="button" class="sjfb" data-a="sjFold" data-id="' + h.id + '" aria-expanded="' + !fold + '" title="' + (fold ? '펼치기' : '머리만 남기고 접기') + '" aria-label="' + (fold ? '펼치기' : '접기') + '">' + (fold ? ICO.pmP : ICO.pmM) + '</button>') +
    '<span class="sjdm" aria-hidden="true"></span><span class="sjlab">일어난 일</span>' + (ui.sjDate === h.id ? sjDateIn(h) : sjDateChip(h)) +
    '<div class="ln sjhx' + (edit ? ' editing' : '') + sjLkCls(h) + '" draggable="false"' + (h.ended ? '' : ' data-sdg="1"') + ' data-a="itemOpen" data-id="' + h.id + '">' + tx + '</div>' +
    '<span class="sjhr">' + prog + nowH + '</span>' +
    (TOUCH || !live || h.ended ? '' : sjLinkBtn(h)) + (TOUCH || !live ? '' : '<button type="button" class="xdel" data-a="sjIssueDel" data-id="' + h.id + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="삭제하기">' + ICO.x + '</button>') + '</div>';
}

/* ── 격자: 배경 칸 + 순서 기둥 + 세 칸 (맨 위 묶음 · 이슈 같은 함수) ── */
function sjGridHtml(o) {
  var rows = o.rows, st = o.st, n = rows.length, ri = n + 1, h = '', lay = sjLay(), ph = lay === 'ph';
  var extra = (o.inputs ? 1 : 0) + (o.dia ? 1 : 0) + (o.endedN ? 1 : 0);
  /* 지금 층 띠 */
  if (st && (st.st === 'now' || st.st === 'blk')) {
    var a = -1, b = -1; rows.forEach(function (r, i) { if (r.k === st.cur && (r.t === 'L' || r.t === 'if')) { if (a < 0) a = i; b = i; } });
    if (a >= 0) h += '<div class="sjband' + (st.st === 'blk' ? ' blk' : '') + '" style="grid-row:' + (a + 1) + ' / ' + (b + 2) + '" aria-hidden="true"><span class="sjbl2">' + (st.st === 'blk' ? '막힘' : '지금') + '</span></div>';
  }
  h += sjSpineHtml(rows, st, !!o.head);
  rows.forEach(function (r, i) {
    var gr = 'grid-row:' + (i + 1);
    if (r.t === 'ev') { h += '<div class="sjevr" data-xcol="h" style="' + gr + '">' + sjEvHtml(r.it, o.live) + '</div>'; return; }
    if (r.t === 'if') { var k = colKey(r.it); h += '<div class="sjcl" data-xcol="' + (ph ? 'me' : k) + '" style="' + gr + ';grid-column:' + (ph ? '5 / 10' + (r.d > 1 ? ';padding-left:' + Math.min(r.d - 1, 3) * 14 + 'px' : '') : SJC[k]) + '">' + sjTileHtml(r.it, r) + '</div>'; return; }
    if (ph) { h += '<div class="sjcl" data-xcol="me" style="' + gr + ';grid-column:5 / 10">' + (r.all || []).map(function (x) { return sjTileHtml(x, r); }).join('') + '</div>'; return; }   // 폰: 층 하나 = 타일들을 한 줄로 (차례는 타일 딱지로)
    SJ_COLS.forEach(function (k) {
      if (!r.cells[k].length) return;
      h += '<div class="sjcl" data-xcol="' + k + '" style="' + gr + ';grid-column:' + SJC[k] + '">' + r.cells[k].map(function (x) { return sjTileHtml(x, r); }).join('') + '</div>';
    });
  });
  if (o.endedN) { h += '<div class="sjemore" style="grid-row:' + ri + '"><button type="button" class="dmore" data-a="sjEndMore" data-k="' + o.endKey + '">' + (ui.sjf.endOpen[o.endKey] ? '끝난 것 접기' : '끝난 것 ' + o.endedN) + '</button></div>'; ri++; }
  else if (ui.sjf.endOpen[o.endKey] && rows.some(function (r) { return (r.it && r.it.ended) || (r.cells && SJ_COLS.some(function (k) { return r.cells[k].some(function (x) { return x.ended; }); })); })) { h += '<div class="sjemore" style="grid-row:' + ri + '"><button type="button" class="dmore" data-a="sjEndMore" data-k="' + o.endKey + '">끝난 것 접기</button></div>'; ri++; extra++; }
  if (o.inputs) {
    (ph ? ['me'] : SJ_COLS).forEach(function (k) {
      h += '<div class="sjqc" data-xcol="' + k + '" style="grid-row:' + ri + ';grid-column:' + (ph ? '5 / 10' : SJC[k]) + '"><textarea rows="1" class="qline autoh sjql" data-a="noop" data-fk="sq-' + o.key + '-' + k + '" data-case="' + (o.head ? o.head.caseId : o.owner.id) + '" data-h="' + (o.head ? o.head.id : '') + '" data-col="' + k + '" data-e="sjqAdd" data-nl="1" placeholder="여기에 입력하고 Enter" aria-label="' + SJ_SIDE[k] + ' 줄 쓰기"></textarea></div>';
    });
    ri++;
  }
  if (o.dia) { h += '<div class="sjdia" data-xcol="h" style="grid-row:' + ri + '"><span class="sjdm o" aria-hidden="true"></span><textarea rows="1" class="qline autoh sjdq" data-a="noop" data-fk="sd-' + o.dia + '" data-case="' + o.dia + '" data-e="sjEvAdd" data-nl="1" placeholder="일어난 일 추가: 무슨 일이 생겼는지 쓰고 Enter" aria-label="일어난 일 추가: 무슨 일이 생겼는지 쓰기"></textarea></div>'; ri++; }
  var nR = Math.max(1, ri - 1);
  if (lay !== 'w') return (o.noBg ? '' : '<div class="sjbgs" data-xcol="s">' + sjBgHtml(o.owner, o.live, true, o.bgLab) + '</div>') + '<div class="sjg" style="grid-template-rows:repeat(' + nR + ',auto)">' + h + '</div>';   // 1560 이하: 배경은 머리 밑 가로 띠
  return '<div class="sjg" style="grid-template-rows:repeat(' + nR + ',auto) minmax(0,1fr)">' +
    (o.noBg ? '' : '<div class="sjbg" data-xcol="s" style="grid-row:1 / span ' + (nR + 1) + '">' + sjBgHtml(o.owner, o.live, false, o.bgLab) + '</div>') + h + '</div>';
}
/* 순서 기둥: 층마다 번호 원(끝남 ✓ 회색 · 지금 남색 · 나중 흰 원 · 안 됨이 있으면 빨간 테), 만약은 점선 가지 + 마름모 */
function sjSpineHtml(rows, st, isIssue) {
  if (!rows.length) return '';
  var seg = rows.map(function () { return {}; }), h = '';
  /* 만약 가지: 윗줄(깊이 d-1)의 가운데에서 내려와 오른쪽으로 꺾여 마름모(깊이 d) */
  rows.forEach(function (r, j) {
    if (r.t !== 'if') return;
    var x = r.d - 1, p = -1;
    for (var i = j - 1; i >= 0; i--) { var q = rows[i]; if (q.t === 'if' ? q.it.id === r.p.id : (q.t === 'L' || q.t === 'O') && SJ_COLS.some(function (k) { return q.cells[k].indexOf(r.p) >= 0; })) { p = i; break; } }
    if (p < 0) return;
    if (x === 0 && isIssue) return;   // 이슈 안 첫 단계 만약은 굵은 기둥에서 바로 꺾임 (세로 점선 없음)
    seg[p][x] = (seg[p][x] || '') + 'b'; for (var m = p + 1; m < j; m++) seg[m][x] = 'f'; seg[j][x] = (seg[j][x] || '') + 't';
  });
  var main0 = -1, main1 = -1;
  if (isIssue) rows.forEach(function (r, i) { if (r.t === 'L' || r.t === 'ev' || (r.t === 'if' && r.d === 1)) { if (main0 < 0) main0 = i; main1 = i; } });
  rows.forEach(function (r, i) {
    var s = '';
    if (isIssue && main0 >= 0 && main1 > main0 && i >= main0 && i <= main1) s += '<i class="sm' + (i === main0 ? ' t' : i === main1 ? ' b' : '') + '"></i>';
    Object.keys(seg[i]).forEach(function (x) { var v = seg[i][x], f = v === 'f' || (v.indexOf('t') >= 0 && v.indexOf('b') >= 0); s += '<i class="sv' + (f ? '' : v.indexOf('t') >= 0 ? ' t' : ' b') + '" style="--x:' + x + '"></i>'; });
    if (r.t === 'L') {
      var cls = r.k < st.cur ? 'd' : r.k === st.cur ? (st.st === 'blk' ? 'b' : 'n') : 'l';
      s += '<b class="sc ' + cls + (st.fails[r.k] ? ' fl' : '') + '">' + (cls === 'd' ? '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.2 5 8.6l4.6-5"/></svg>' : r.n) + '</b>';
    } else if (r.t === 'ev') s += '<b class="sev"></b>';
    else if (r.t === 'O') s += '<b class="so"></b>';
    else if (r.t === 'if') { var d = Math.min(r.d, 3), sx = sjIfState(r.it); s += '<i class="sh" style="--d:' + d + '"></i><b class="sdm ' + sx + (r.it.fail && !sjDone(r.it) ? ' fl' : '') + (sjDone(r.it) ? ' dn' : '') + '" style="--d:' + d + '"></b>'; }
    h += '<div class="sjsp" style="grid-row:' + (i + 1) + '"' + (isIssue && r.k >= 0 && r.t !== 'ev' ? ' data-k="' + r.k + '"' : '') + ' aria-hidden="true">' + s + '</div>';
  });
  return h;
}
/* 타일 하나 = 줄 + 그 아래 하위 줄(└)들 */
function sjTileHtml(x, r) {
  var t = lineHtml(x, 'board', { d: 0 });
  var sub = function (y, d) {
    var s = lineHtml(y, 'board', { d: d });
    sjSubs(y).forEach(function (z) { if (!z.ended || ui.sjf.endOpen[(sjHeadOf(z) || {}).id || z.caseId + ':l']) s += sub(z, d + 1); });
    if (ui.add && ui.add.parent === y.id && ui.add.caseId === y.caseId) s += subAddHtml(d + 1);
    return s;
  };
  sjSubs(x).forEach(function (y) { if (!y.ended || ui.sjf.endOpen[(sjHeadOf(y) || {}).id || y.caseId + ':l']) t += sub(y, 1); });
  if (ui.add && ui.add.parent === x.id && ui.add.caseId === x.caseId) t += subAddHtml(1);
  return '<div class="lu' + (x.ended ? ' endd' : '') + '">' + t + '</div>';
}
/* 중간에 일어난 일: ◆ + 날짜 + 글 (체크 없음, 번호 없음) */
function sjEvHtml(it, live) {
  var edit = ui.editItem === it.id;
  return '<span class="sjlab">일어난 일</span>' + (ui.sjDate === it.id ? sjDateIn(it) : sjDateChip(it)) +
    '<div class="ln sjev' + (urgOwn(it) ? ' u-' + it.urg : '') + (edit ? ' editing' : '') + sjLkCls(it) + '" draggable="false"' + ' data-sdg="1"' + ' data-a="itemOpen" data-id="' + it.id + '">' +
    (edit ? '<textarea rows="1" class="inp tedit autoh" data-nl="1" data-fk="tedit" data-c="itemRename" data-e="teditDone" data-id="' + it.id + '" aria-label="일어난 일 고치기">' + esc(it.text) + '</textarea>' : '<span class="tx">' + esc(it.text) + '</span>') +
    (TOUCH || !live ? '' : '<span class="tail"><span class="tg tflow">' + sjLinkBtn(it) + '</span><span class="tsep" aria-hidden="true"></span><button class="xdel" data-a="itDelete" data-id="' + it.id + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="삭제하기">' + ICO.x + '</button></span><span class="sjlkw">' + sjLinkBtn(it) + '</span>') + '</div>';
}
/* 연결 중: 이을 수 있는 줄 표시(lineHtml의 lkCls와 같은 규칙) = ◆ 머리줄 · 일어난 일 줄에도 */
function sjLkCls(it) { var LF = ui.linkFrom && IX.item[ui.linkFrom]; return LF ? (LF.id === it.id ? ' lsrc' : LF.caseId === it.caseId ? ' ltgt' + (linked(LF, it) ? ' lon' : '') : '') : ''; }
/* lineHtml(40-board.js)이 수주 앱에서 더 붙이는 것: 줄 모양 · 앞 딱지 · 뒤 딱지 */
function sjLnCls(it) {
  var r = sjRole(it), c = '';
  if (r === 'if') c += ' sjif if-' + sjIfState(it) + (sjIfDepth(it) > 1 ? ' if2' : '');
  if (sjFailed(it)) c += ' sjfail';   // 전역 .fl(단추 모양)과 겹치지 않게
  if (r === 'sub') c += ' sjsub';
  if (it.src === 'c') c += ' apck';   // 관리표: 확인할 것 = 옅은 노랑
  return c;
}
function sjLnPre(it, o) {
  var r = sjRole(it), s = '', ap = o && o.ap;
  if (ap) s += apPre(it, ap);   // 관리표: 번호 원
  if (r === 'if') s += '<span class="sjifc">' + (sjIfDepth(it) > 1 ? '그것도 안 되면' : '만약') + '</span>';
  /* 관리표(사용자 12/17 "저 무채색으로 PIC 지정"): 회색 '내 차례' 딱지 자리 = 무채색 PIC(담당자). 누구 차례는 내부 · 고객 대기일 때만 색 딱지, 바꾸기는 메뉴 */
  if (ap) { var p0 = r === 'sub' ? parentOf2(it) : null, k0 = colKey(it); return s + (k0 !== 'me' && !(p0 && colKey(p0) === k0) ? sjSideChip(it) : '') + apPicHtml(it) + apDeptHtml(it); }
  if (r === 'sub') { var p = parentOf2(it); if (p && colKey(p) === colKey(it)) return s; }   // 하위 줄: 윗줄과 차례가 같으면 딱지 없음(시안). 다를 때만
  return s + sjSideChip(it);
}
function sjLnPost(it, o) {
  var s = '', r = sjRole(it), ap = o && o.ap;
  if (sjFailed(it)) s += '<span class="sjfl">안 됨</span>';
  var h = r === 'seq' || r === 'if' ? sjHeadOf(it) : null, isNow = h && !h.ended && sjState(h).ns[it.id];
  if ((isNow || (r === 'loose' && !sjDone(it) && !it.fail)) && colKey(it) !== 'me' && !it.ended) {
    var n = sjDayN(sjSince(it)); if (n >= 1) s += '<span class="sjdn' + (n >= 3 ? ' am' : '') + '" title="이 줄이 지금이 된 지 ' + n + '일">' + n + '일째</span>';
  }
  if (ap) s += apPost(it, ap);   // 관리표: 시점(빈 할 일은 빨간 '언제?') · 끝낸 날 · 출처
  else if (false && it.due && !sjDone(it)) { var dd = dayDiff(it.due, now()); s += '<span class="sjdue' + (dd < 0 ? ' late' : dd === 0 ? ' td' : '') + '" title="기한">' + (dd === 0 ? '오늘' : esc(fmtMD(it.due))) + '</span>'; }
  var nif = ui.sjf.ifHide ? sjIfs(it).length : 0;
  if (nif) s += '<button type="button" class="sjifn" data-a="sjIfShow" title="만약 줄 보이기">만약 ' + nif + '</button>';
  return s;
}

/* ── 배경 칸 (PO · 항차 · 이슈 같은 모양): 한 줄씩 테두리 칸. 3줄 + '+ N줄 더'. 색 · 보고 표시한 줄은 늘 보임 ── */
function sjBgHtml(o, live, strip, lab, full) {
  var L = sjBg(o), id = o.id, nw = ui.sjNew && ui.sjNew.cid === id ? ui.sjNew.at : -1, nlv = nw >= 0 ? ui.sjNew.lv || 0 : 0, N = strip ? 1 : 3;
  var all = full || ui.sjf.bgAll || !!ui.sjf.bgOpen[id], hid = 0;   // full = 관리표 경과(다 보임)
  var vis = L.map(function (x, i) { var v = all || i < N || !!x.urg || x.rep === 1; if (!v) hid++; return v; });
  var ro = live ? '' : ' readonly', h = '<div class="sjst' + (strip ? ' sjsts' : '') + '"><span class="sjbl">' + (lab || '배경') + '</span>' + (strip ? '<div class="sjsb">' : '') + (L.length || nw >= 0 ? '<div class="sjstk">' : '');
  L.forEach(function (x, i) {
    if (live && nw === i) h += sjNewBg(id, i, nlv);
    if (!vis[i]) return;
    h += '<div class="sjsr' + (x.urg ? ' u-' + x.urg : '') + (x.rep === 1 ? ' rp' : '') + (x.lv ? ' sjsub lv' + x.lv : '') + '"' + (x.lv ? ' style="margin-left:' + x.lv * 22 + 'px"' : '') + '><textarea rows="1" class="sjsl autoh" data-fk="sjs-' + id + '-' + i + '" data-id="' + id + '" data-i="' + i + '" data-e="sjsEnter" data-c="sjsSet" data-nl="1" aria-label="배경 ' + (i + 1) + '번째 줄" spellcheck="false"' + ro + '>' + esc(sjIn(x.t)) + '</textarea>' +
      (x.rep === 1 ? '<i class="sjrpm" title="보고에 꼭 넣음" aria-label="보고에 꼭 넣음"></i>' : '') +
      sjsDateBtn(o, i, x, live) + (live && !TOUCH ? '<button type="button" class="xdel sjx" data-a="sjsDel" data-id="' + id + '" data-i="' + i + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="삭제하기">✕</button>' : '') + '</div>';
  });
  if (live && nw === L.length) h += sjNewBg(id, L.length, nlv);
  if (L.length || nw >= 0) h += '</div>';
  if (strip) h += '<div class="sjsf">';   // 띠: '+ N줄 더'와 입력줄을 한 줄에
  if (hid) h += '<button type="button" class="sjmore" data-a="sjBgMore" data-id="' + id + '">+ ' + hid + '줄 더</button>';
  else if (ui.sjf.bgOpen[id] && !ui.sjf.bgAll && L.length > N) h += '<button type="button" class="sjmore" data-a="sjBgMore" data-id="' + id + '">' + N + '줄만</button>';
  if (live) h += '<textarea rows="1" class="qline sjq autoh" data-fk="sjs-' + id + '-n" data-id="' + id + '" data-i="n" data-at="' + L.length + '" data-e="sjsEnter" data-nl="1" placeholder="여기에 입력하고 Enter" aria-label="배경 새 줄" spellcheck="false"></textarea>' +
    (strip ? '' : '<div class="sjadd" data-a="sjsAdd" data-id="' + id + '" aria-hidden="true"></div>');
  return h + (strip ? '</div></div>' : '') + '</div>';
}
function sjNewBg(id, at, lv) { return '<textarea rows="1" class="sjsl sjnew autoh" data-fk="sjs-' + id + '-m" data-id="' + id + '" data-i="n" data-at="' + at + '" data-lv="' + lv + '" data-e="sjsEnter" data-nl="1" placeholder="여기에 입력하고 Enter" aria-label="배경 새 줄" spellcheck="false"' + (lv ? ' style="margin-left:' + lv * 22 + 'px;width:calc(100% - ' + lv * 22 + 'px)"' : '') + '></textarea>'; }
/* 판 위 오른쪽: 배경 3줄만 / 다 보기 · 만약 줄 보임 / 숨김 */
function sjBarHtml() {
  var tab = ui.tplView ? 'tpl' : sjTabNow(), tabs = '<span class="sjtabs" role="tablist">' + [['board', '판', '할 일'], ['flow', '구상', '순서도'], ['rep', '보고', '자동']].map(function (t) { return '<button type="button" role="tab" class="sjtab" data-a="sjTab" data-v="' + t[0] + '" aria-selected="' + (tab === t[0]) + '">' + t[1] + '<small>' + t[2] + '</small></button>'; }).join('') + tplTabBtn() + '</span>';   // 모듈 틀 탭(54-modtpl.js)
  if (tab !== 'board') return '<div class="sjbar">' + tabs + '</div>';
  var apb = apOn() ? '<button type="button" class="sjtg" data-a="apAll" aria-pressed="' + !!ui.sjf.apAll + '" title="모든 P\u004f 아래에 항차 카드 · 모듈 흐름 · 채널 트리를 펼칠지">' + '깊은 내용 <b>' + (ui.sjf.apAll ? '모두 펼침' : '접음') + '</b><i class="cv" aria-hidden="true"></i></button>' +
    '<button type="button" class="sjtg" data-a="apPrint" title="관리표를 그대로 인쇄 · PDF로 (A3 가로)">인쇄</button>' : '';
  return '<div class="sjbar">' + apb +
    '<button type="button" class="sjtg" data-a="sjBgAll" aria-pressed="' + !!ui.sjf.bgAll + '" title="배경 칸을 ' + sjBgN() + '줄만 보일지, 다 보일지">' + '배경 <b>' + (ui.sjf.bgAll ? '다 보기' : sjBgN() + '줄만') + '</b>' + '<i class="cv" aria-hidden="true"></i></button>' +
    '<button type="button" class="sjtg" data-a="sjIfAll" aria-pressed="' + !ui.sjf.ifHide + '" title="만약 줄을 보일지, 숨기고 줄 옆 숫자로만 둘지">' + '만약 줄 <b>' + (ui.sjf.ifHide ? '숨김' : '보임') + '</b>' + '<i class="cv" aria-hidden="true"></i></button>' + tabs + '</div>';
}
ACT.sjBgAll = function (el, e) { if (e) e.stopPropagation(); ui.sjf.bgAll = !ui.sjf.bgAll; ui.sjf.bgOpen = {}; sjSaveUi(); render(); };
ACT.sjIfAll = function (el, e) { if (e) e.stopPropagation(); ui.sjf.ifHide = !ui.sjf.ifHide; sjSaveUi(); render(); };
ACT.sjIfShow = function (el, e) { if (e) { e.stopPropagation(); e.preventDefault(); } ui.sjf.ifHide = false; sjSaveUi(); render(); };
ACT.sjBgMore = function (el, e) { if (e) e.stopPropagation(); var id = el.getAttribute('data-id'); if (ui.sjf.bgOpen[id]) delete ui.sjf.bgOpen[id]; else ui.sjf.bgOpen[id] = 1; render(); };
ACT.sjFold = function (el, e) { if (e) e.stopPropagation(); window.__flip = true; var id = el.getAttribute('data-id'); if (ui.sjf.fold[id]) delete ui.sjf.fold[id]; else ui.sjf.fold[id] = 1; sjSaveUi(); render(); };
ACT.sjEndMore = function (el, e) { if (e) e.stopPropagation(); window.__flip = true; var k = el.getAttribute('data-k'); if (ui.sjf.endOpen[k]) delete ui.sjf.endOpen[k]; else ui.sjf.endOpen[k] = 1; render(); };

/* ── 쓰기 ── */
/* 순서 줄 · 이슈 없는 줄 끝에 붙이기 (순서를 손으로 바꾼 적 있으면 맨 끝 번호) */
function sjAppendO(it, sibs) {
  var mx = null; sibs.forEach(function (x) { if (x.id !== it.id && x.sjo != null) mx = mx == null ? x.sjo : Math.max(mx, x.sjo); });
  if (mx != null) { if (sibs.some(function (x) { return x.id !== it.id && x.sjo == null; })) { sjRenum(sibs.filter(function (x) { return x.id !== it.id; }).concat([it])); return; } it.sjo = mx + 1; } else delete it.sjo;
}
function sjRenum(list) { list.forEach(function (x, k) { if (x.sjo !== k) { x.sjo = k; touch('items', x); } }); }
function sjNew(caseId, col, text, o) {
  o = o || {};
  var it = newItem(caseId, col === 'me' ? 'me' : 'wait', text, { who: col === 'me' ? '' : col, parent: o.parent || '', noParse: !!o.noParse });
  if (o.kind) it.kind = o.kind;
  if (o.at) it.at = o.at;
  if (o.par) it.par = 1;
  touch('items', it);
  return it;
}
/* 이슈 · 맨 위 묶음의 세 칸 입력줄: Enter = 그 칸에 새 층(이슈) / 새 줄(맨 위), 같은 입력줄에서 이어 쓰기 */
ENT.sjqAdd = function (el) {
  var cid = el.getAttribute('data-case'), hid = el.getAttribute('data-h') || '', col = el.getAttribute('data-col'), text = lineText(el.value);
  if (!text || !IX.cs[cid]) return;
  var h = hid && IX.item[hid]; if (hid && !h) return;
  el.value = ''; ui.focus = window.__noFocus ? '' : el.getAttribute('data-fk');
  change(function () {
    var sibs = h ? sjKids(h).slice() : sjTops(cid).slice(), it = sjNew(cid, col, text, { parent: h ? h.id : '' });
    sjAppendO(it, sibs.concat([it]));
  });
};
/* ◇ 무슨 일이 생겼는지: Enter = 새 이슈(머리줄, 오늘 날짜). 커서는 그 이슈의 내 차례 입력줄로 */
ENT.sjEvAdd = function (el) {
  var cid = el.getAttribute('data-case'), text = lineText(el.value); if (!text || !IX.cs[cid]) return;
  el.value = ''; var it;
  change(function () { it = sjNew(cid, 'me', text, { kind: 'ev', at: sjToday(), noParse: true }); sjAppendO(it, sjTops(cid).concat([it])); });
  if (it && !window.__noFocus) { ui.focus = 'sq-' + it.id + '-me'; render(); }
};
/* + 모듈 추가: 빈 머리(오늘 날짜)가 생기고 바로 쓰기. 비운 채 나가면 사라짐 */
ACT.sjModAdd = function (el, e) {
  if (e) e.stopPropagation();
  var cid = el.getAttribute('data-id'); if (!IX.cs[cid] || IX.cs[cid].closed) return;
  closeFloat();
  change(function () { var it = sjNew(cid, 'me', '', { kind: 'ev', at: sjToday(), noParse: true }); sjAppendO(it, sjTops(cid).concat([it])); ui.editItem = it.id; ui.focus = 'tedit'; });
};
/* 머리 없는 묶음의 머리 칸: Enter = 새 머리(오늘 날짜)를 만들고, 그 묶음의 줄들을 순서 그대로 그 아래 층으로. 커서는 그 모듈의 내 차례 입력줄로 */
ENT.sjWrap = function (el) {
  var cid = el.getAttribute('data-case'), text = lineText(el.value); if (!text || !IX.cs[cid]) return;
  el.value = ''; var h;
  change(function () {
    var L = sjLoose(cid).slice(), heads = sjTops(cid).filter(function (x) { return sjIsHead(x); });
    h = sjNew(cid, 'me', text, { kind: 'ev', at: sjToday(), noParse: true });
    sjRenum([h].concat(heads));
    L.forEach(function (x, k) { x.parent = h.id; delete x.par; x.sjo = k; touch('items', x); });
  }, '머리를 달았어 (Ctrl+Z로 되돌리기)');
  if (h && !window.__noFocus) { ui.focus = 'sq-' + h.id + '-me'; render(); }
};
/* 날짜 칩: 누르면 그 자리에서 날짜 쓰기 (예: 3/21) */
ACT.sjDateOpen = function (el, e) { if (e) { e.stopPropagation(); e.preventDefault(); } var id = el.getAttribute('data-id'); if (!IX.item[id]) return; ui.sjDate = id; ui.focus = 'sjd-' + id; render(); var q = document.querySelector('[data-fk="sjd-' + id + '"]'); if (q) q.select(); };
CHG.sjDateSet = function (el) {
  var it = IX.item[el.getAttribute('data-id')]; ui.sjDate = ''; if (!it) { render(); return; }
  var v = (el.value || '').trim(), s = v ? parseDateIn(v, now(), true) : null;   // 일어난 날 = 지난 날(12월에 1/15 → 올해 1월)
  if (!s || s === it.at) { render(); return; }
  change(function () { it.at = s; touch('items', it); }, '날짜: ' + fmtMD(parseRdd(s).t));
};
document.addEventListener('focusout', function (e) { var el = e.target; if (!SJ || rendering || !el.classList || !el.classList.contains('sjdatein')) return; setTimeout(function () { if (document.activeElement === el || ui.sjDate !== el.getAttribute('data-id')) return; CHG.sjDateSet(el); }, 0); });

/* ── 지우기 · 끝 ── */
/* 수주 앱의 줄 지우기 = 그 줄 + 딸린 하위 · 만약 전부 (✕에 올렸을 때 빨간 테 범위와 같음). 머리줄이면 이슈 통째로. Ctrl+Z로 그대로 */
function sjRemove(it) {
  var all = [it].concat(subTree(it));
  all.forEach(function (x) { x.del = 1; touch('items', x); });
  if (ui.openItem === it.id) ui.openItem = ''; ui.pop = null; ui.editItem = '';
}
ACT.sjIssueDel = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')]; if (it) change(function () { sjRemove(it); }, '이슈를 지웠어 (Ctrl+Z로 되돌리기)'); };
if (SJ) {
  ACT.itDelete = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')]; if (it) change(function () { sjRemove(it); }, '줄을 지웠어' + (it.text ? ': ' + it.text : '') + ' (Ctrl+Z로 되돌리기)'); };
  /* 끝: 줄이면 그 줄 + 딸린 것, 머리줄이면 이슈 통째로 '끝난 것'으로 */
  ACT.itEnd = function (el, e) {
    if (e) e.stopPropagation();
    var it = IX.item[el.getAttribute('data-id')]; ui.pop = null; if (!it) { render(); return; }
    var t = now(), go = [it].concat(subTree(it));
    change(function () { go.forEach(function (x) { if (!x.ended) { x.ended = t; touch('items', x); } }); }, sjIsHead(it) ? '이슈를 끝난 것으로 옮겼어' : '끝난 것으로 옮겼어');
  };
  /* 체크: 됨 ↔ 아직. 안 됨인 줄의 체크 칸을 누르면 아직으로 */
  var sjItemDone0 = CHG.itemDone;
  CHG.itemDone = function (el) {
    var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
    if (it.fail && !sjDone(it)) { change(function () { delete it.fail; delete it.failAt; touch('items', it); }, '아직으로 돌렸어'); return; }
    if (el.checked) { change(function () { setSide(it, 'done', '끝'); delete it.fail; delete it.failAt; if (ui.openItem === it.id) ui.openItem = ''; }, '됨: ' + it.text); return; }
    sjItemDone0(el);
  };
  /* 다시 열기(끝난 줄 펼친 뒤 '끝' 풀기): 끝난 것에서 꺼내기 */
}
/* ✕에 올렸을 때 빨간 테: 그 줄 + 딸린 하위 · 만약 (머리줄이면 이슈 묶음째) */
function sjDelEls(id) {
  var it = IX.item[id]; if (!it) return [];
  if (sjIsHead(it)) { var s = document.querySelector('.bd .sji[data-id="' + id + '"]'); return s ? [s] : []; }
  var out = [];
  [it].concat(subTree(it)).forEach(function (x) { [].forEach.call(document.querySelectorAll('.bd .ln[data-id="' + x.id + '"]'), function (ln) { out.push(ln); }); });
  return out;
}
/* 검사용: 이슈 상태를 밖에서 읽기 (읽기만) */
if (SJ) window.__sjState = function (id) { var h = IX.item[id]; if (!h) return null; var s = sjState(h); return { cur: s.cur, st: s.st, n: s.T.length, now: s.now.map(function (x) { return x.id; }) }; };

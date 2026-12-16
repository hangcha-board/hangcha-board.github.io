/* ───────── 신규 수주 관리 (SJ = true 일 때만 쓰임. 묶음: node build.js --suju → ../suju/) ─────────
 * 사용자 12/16: "항차관리 룰은 최대한 살리되 신규 수주 일정을 관리할 것. 좌측 리스트 똑같이, 거의 비슷하게, 선으로 잇지 말고 표 형식으로"
 * 같은 것: 왼쪽 목록 · 업체 > 건 > 장비 묶음 · 줄(체크 · 그 자리 고치기 · 하위 항목 · 담당자 · 방식 · 급한 색 · ✕ · 끝) · 삭제한 것 · 저장
 * 다른 것: 판 오른쪽이 세 칸 + 화살표가 아니라 두 칸 = [지금 상황(문장)] [할 일(한 줄씩, 누구 차례인지는 줄 딱지)] */
var SJ_STAGES = [['ask', '문의'], ['spec', '스펙 협의'], ['quote', '견적'], ['won', '수주'], ['make', '제작'], ['ship', '납품'], ['setup', '설치']];
function sjStageName(v) { for (var i = 0; i < SJ_STAGES.length; i++) if (SJ_STAGES[i][0] === v) return SJ_STAGES[i][1]; return ''; }
function sjColh() {
  return '<div class="colh" aria-hidden="true"><div></div><div class="colg sjg"><span class="c-me">지금 상황</span><span class="c-me">할 일<em>줄 딱지 = 누구 차례</em></span></div></div>';
}
/* 건 정보: 단계 · 대수 · 납기 (+ 장비 줄이 없으면 모델). 선적 칸(PO 번호 · 조건 · 도착지 · 해운 · 항공 · 코드 · 출하 · 운송)은 없음 */
function sjOrderInfoHtml(c, kids) {
  var qt = kids.length ? orderQtyText(c) : '', qb = qtyBare(c.qty);
  var qty = kids.length ? fc('qty', '총 대수', '<span class="ifs" title="장비 줄 대수 합계">' + (qt ? esc(qt) : DASH) + '</span>', false, 'ro') : fnum(c, 'qty', '대수', '대', qb);
  var h = '<div class="ifo og sjo"><div class="m1">' + fseg(c, 'stage', '단계', SJ_STAGES) + qty + fdate(c, 'date', '납기', true) + '</div>';
  if (!kids.length) h += '<div class="isolo">' + ftext(c, 'model', '모델', 'md') + '</div>';
  return h + '</div>';
}
function sjLotInfoHtml(c, nm, tools, closedTools) {
  return '<div class="ifo lg lname sjlot"><div class="lno">' + nm + '</div>' + ftext(c, 'model', '모델', 'md', lotVal(c, 'model')) + fnum(c, 'qty', '대수', '대', qtyBare(c.qty)) + fdate(c, 'date', '납기', true) +
    '<span class="ltools">' + tools + '</span>' + (closedTools ? '<div class="lclosed">' + closedTools + '</div>' : '') + '</div>';
}
/* 줄 딱지: 누구 차례인지. 누를 때마다 내 차례 → 내부 → 고객 */
var SJ_SIDE = { me: '내 차례', 'in': '내부', cu: '고객' };
function sjSideChip(it) {
  var k = colKey(it), done = showSide(it) === 'done';
  return '<button type="button" class="sjw w-' + k + (done ? ' dn' : '') + '" data-a="sideCycle" data-id="' + it.id + '" title="' + (k === 'me' ? '내가 할 일' : k === 'in' ? '회사 안쪽 답을 기다리는 일' : '고객 · 법인 답을 기다리는 일') + ' · 누를 때마다 내 차례 → 내부 → 고객">' + SJ_SIDE[k] + '</button>';
}
function sjSetCol(it, n) {
  if (it.side === 'done') { it.prev = n === 'me' ? 'me' : 'wait'; if (n !== 'me') it.who = n; }
  else { it.side = n === 'me' ? 'me' : 'wait'; if (n !== 'me') it.who = n; it.m = now(); }
  touch('items', it);
}
ACT.sideCycle = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  var k = colKey(it), n = k === 'me' ? 'in' : k === 'in' ? 'cu' : 'me';
  change(function () { sjSetCol(it, n); }, '누구 차례: ' + SJ_SIDE[n]);
};
ACT.sideSet = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')], n = el.getAttribute('data-v'); ui.pop = null;
  if (!it || colKey(it) === n) { render(); return; }
  change(function () { sjSetCol(it, n); }, '누구 차례: ' + SJ_SIDE[n]);
};
/* 줄 우클릭 메뉴: 급한 정도 · 누구 차례 · 하위 항목 · 끝 · 삭제 (연결하기는 없음) */
function sjItemPop(it) {
  var k = colKey(it), B = function (v) { return '<button type="button" data-a="sideSet" data-id="' + it.id + '" data-v="' + v + '"' + (k === v ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + SJ_SIDE[v] + '</button>'; };
  return '<div class="pop ipop" data-ay="' + (ui.pop.ay != null ? ui.pop.ay : -1) + '" style="left:' + zx(ui.pop.x) + 'px;top:' + zx(ui.pop.y) + 'px"><div class="ph tx" style="max-width:260px">' + esc(itemText(it)) + '</div>' + urgRowHtml('item', it.id, urgOwn(it)) +
    '<div class="psub"><span class="psl">누구 차례</span><span class="pseg">' + B('me') + B('in') + B('cu') + '</span></div>' +
    '<button data-a="addSub" data-id="' + it.id + '">하위 항목 추가</button>' +
    '<button data-a="itEnd" data-id="' + it.id + '">끝 (끝난 것으로 치우기)</button>' +
    '<button class="pdel" data-a="itDelete" data-id="' + it.id + '">삭제 <span class="mut">(Ctrl+Z로 되돌리기)</span></button></div>';
}
/* 판 오른쪽: [지금 상황] [할 일]. 줄 순서 = 만든 순서(체크해도 그 자리). 하위 항목은 윗줄 밑에 └ 로. 끝(우클릭)으로 치운 줄만 '끝난 것 N'에 접힘 */
function sjLanesHtml(c, ci, full) {
  var live = !c.closed, showEnded = !!(ui.doneOpen && ui.doneOpen[c.id]);
  var all = itemsOf(c.id).filter(function (x) { return !x.del; }), nEnded = all.filter(function (x) { return x.ended; }).length;
  var shown = all.filter(function (x) { return !x.ended || showEnded; }).sort(function (a, b) { return (a.c || 0) - (b.c || 0); });
  var S = {}, kids = {}, roots = []; shown.forEach(function (x) { S[x.id] = x; });
  shown.forEach(function (x) { var p = parentOf2(x); if (p && S[p.id]) (kids[p.id] = kids[p.id] || []).push(x); else roots.push(x); });
  var tree = function (x, d) {
    var t = lineHtml(x, 'board', { d: d });
    (kids[x.id] || []).forEach(function (y) { t += tree(y, d + 1); });
    if (ui.add && ui.add.parent === x.id && ui.add.caseId === c.id) t += subAddHtml(d + 1);
    return t;
  };
  var adding = ui.add && ui.add.caseId === c.id && !ui.add.parent;
  var h = '<div class="lanes sjl" data-id="' + c.id + '"><div class="sjst"><textarea rows="1" class="fx sjstory autoh" data-c="cinfoSet" data-id="' + c.id + '" data-f="story" placeholder="지금 상황 (누가 · 왜 · 어디까지). Enter = 다음 줄, Ctrl+Enter · Esc = 닫기" aria-label="지금 상황" spellcheck="false"' + (live ? '' : ' readonly') + '>' + esc(c.story || '') + '</textarea></div>';
  h += '<div class="cell c-me sjc" data-a="addOpen" data-id="' + c.id + '" data-side="me" data-who="">';
  if (roots.length) { h += '<div class="sjt">'; roots.forEach(function (x) { h += '<div class="lu' + (x.ended ? ' endd' : '') + '">' + tree(x, 0) + '</div>'; }); h += '</div>'; }
  h += '<div class="qrow' + (adding ? ' adding' : '') + '">';
  if (adding) h += addBoxHtml();
  else if (live) h += '<input type="text" class="qline" data-a="noop" data-fk="ql-' + c.id + '-me" data-case="' + c.id + '" data-side="me" data-who="" data-e="qlineSave" placeholder="여기에 입력하고 Enter" aria-label="할 일 바로 쓰기">';
  if (nEnded) h += '<button type="button" class="dmore" data-a="doneMore" data-k="' + c.id + '">' + (showEnded ? '끝난 것 접기' : '끝난 것 ' + nEnded) + '</button>';
  return h + '</div></div></div>';
}

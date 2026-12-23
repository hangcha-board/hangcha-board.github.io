/* ───────── 신규 수주 관리 (SJ = true 일 때만 쓰임. 묶음: node build.js --suju → ../suju/) ─────────
 * 사용자 12/16: "항차관리 룰은 최대한 살리되 신규 수주 일정을 관리할 것. 좌측 리스트 똑같이, 거의 비슷하게, 선으로 잇지 말고 표 형식으로"
 * 같은 것: 왼쪽 목록 · 업체 > 건 > 장비 묶음 · 줄(체크 · 그 자리 고치기 · 하위 항목 · 담당자 · 방식 · 급한 색 · ✕ · 끝) · 삭제한 것 · 저장
 * 다른 것: 판 오른쪽이 세 칸 + 화살표가 아니라 두 칸 = [지금 상황(문장)] [할 일(한 줄씩, 누구 차례인지는 줄 딱지)] */
/* 12/17 (사용자 엑셀 구조): 진행 단계 = 견적 / P\u004f / 출하 / 셋업 / 평가 / 양산 / 반품 · 보류. 옛 값은 고치지 않고 보일 때만 맞춤(문의 · 스펙 협의 → 견적, 수주 · 제작 → P\u004f, 납품 → 출하, 설치 → 셋업) */
var SJ_STAGES = [['quote', '견적'], ['won', 'P\u004f'], ['ship', '출하'], ['setup', '셋업'], ['eval', '평가'], ['run', '운영 중'], ['mass', '양산'], ['hold', '반품 · 보류']];
var SJ_STAGE_OLD = { ask: 'quote', spec: 'quote', make: 'won' };
function sjStageKey(v) { return SJ_STAGE_OLD[v] || v || ''; }
function sjStageName(v) { v = sjStageKey(v); for (var i = 0; i < SJ_STAGES.length; i++) if (SJ_STAGES[i][0] === v) return SJ_STAGES[i][1]; return ''; }
function sjColh() {   // 판 칸 머리: 배경 | (순서 기둥) | ← 내부 회신 대기 | 내 차례 | 고객 회신 대기 →  (44-sjboard.js 격자와 같은 열)
  return '<div class="colh sjch" aria-hidden="true"><span class="sjc-bg">배경<em>왜 이렇게 됐나 · 누가 뭐라 했나</em></span><span class="c-in">' + ICO_L + '내부 회신 대기</span><span class="c-me">내 차례</span><span class="c-cu">고객 회신 대기' + ICO_R + '</span></div>';
}
/* 건 정보: 단계 · 대수 · 납기 (+ 장비 줄이 없으면 모델). 선적 칸(PO 번호 · 조건 · 도착지 · 해운 · 항공 · 코드 · 출하 · 운송)은 없음 */
function sjOrderInfoHtml(c, kids) {
  var qt = kids.length ? orderQtyText(c) : '', qb = qtyBare(c.qty);
  var qty = kids.length ? fc('qty', '총 Qty.', '<span class="ifs" title="장비 줄 Qty. 합계">' + (qt ? esc(qt) : DASH) + '</span>', false, 'ro') : fnum(c, 'qty', 'Qty.', '', qb);
  var h = '<div class="ifo og sjo"><div class="m1">' + fseg(c, 'stage', '단계', SJ_STAGES) + qty + fdate(c, 'date', '납기', true) + '</div>';
  if (!kids.length) h += '<div class="isolo">' + ftext(c, 'model', '모델', 'md') + '</div>';
  return h + '</div>';
}
function sjLotInfoHtml(c, nm, tools, closedTools) {
  return '<div class="ifo lg lname sjlot"><div class="lno">' + nm + '</div>' + ftext(c, 'model', '모델', 'md', lotVal(c, 'model')) + fnum(c, 'qty', 'Qty.', '', qtyBare(c.qty)) + fdate(c, 'date', '납기', true) +
    '<span class="ltools">' + tools + '</span>' + (closedTools ? '<div class="lclosed">' + closedTools + '</div>' : '') + '</div>';
}
/* 줄 우클릭 메뉴 (수주 앱). 가로 단추 줄: 종류 · 결과 · 누구 차례. 머리줄(이슈)은 급한 정도 · 날짜 · 끝 · 삭제 */
function sjSeg(label, act, id, opts, cur, dis) {
  return '<div class="psub"><span class="psl">' + label + '</span><span class="pseg">' + opts.map(function (o) {
    var off = dis && dis[o[0]];
    return '<button type="button" data-a="' + act + '" data-id="' + id + '" data-v="' + o[0] + '"' + (cur === o[0] ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + (off ? ' disabled title="' + off + '"' : '') + '>' + o[1] + '</button>';
  }).join('') + '</span></div>';
}
function sjItemPop(it) {
  var r = sjRole(it), id = it.id, P = ui.pop;
  /* 수주 128(12/20 23:56 사용자 그림 + "지금 보여준 애들만 다 지워"): 우클릭 메뉴에서 부서 · 시점 · 출처 · 종류 · 결과 · 다음 칸 잇기 · 안 되면(플랜 B) · 끝 · 연결하기 · 모듈 틀로 저장 · 지금 할 일 뺌.
   * 부서 · 시점 · 출처는 줄의 딱지(부서 · 언제?)를 누르면 뜨는 작은 창에서만(P.chip). 이미 이어진 연결 끊기 · 하위 항목 · 행 추가 · 급한 정도 · 삭제하기는 그대로 */
  var lean = SJ && !window.__fullMenu;
  var h = '<div class="pop ipop sjpop" data-ay="' + (P.ay != null ? P.ay : -1) + '" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px"><div class="ph tx" style="max-width:300px">' + esc(itemText(it)) + '</div>' + urgRowHtml('item', id, urgOwn(it));
  var del = '<button class="pdel" data-a="' + (r === 'head' ? 'sjIssueDel' : 'itDelete') + '" data-id="' + id + '">' + '삭제하기 <span class="mut">(Ctrl+Z로 되돌리기)</span></button></div>';   // 사용자 12/18: 대상 이름 없이 그냥 "삭제하기"
  /* 연결하기 · 끊기 = 모든 줄 종류 같은 메뉴(사용자 12/17). 폰은 길게 누르면 이 메뉴 */
  var lk = (lean ? '' : '<button data-a="linkStart" data-id="' + id + '">연결하기 (이을 줄을 눌러)</button>') + (predIds(it).some(function (x) { return IX.item[x] && !IX.item[x].del; }) ? '<button data-a="unlink" data-id="' + id + '">들어오는 연결 끊기</button>' : '') +
    ((IX.kids[id] || []).length ? '<button data-a="unlinkAll" data-id="' + id + '">나가는 연결 모두 끊기</button>' : '');
  del = lk + tplSaveBtn(it) + del;   // 수주 152(12/21 사용자 "이런거나 우클릭해서 '모듈로 추가'"): 저장 단추는 다시 메뉴에(이름 "모듈로 추가")
  if (P.chip && P.ap) return h + apPopHtml(it) + '</div>';   // 딱지 누름 = 누구 차례 · PIC · 부서 · 시점 · 출처만
  var mv = pcvTouch() ? '<button data-a="sjMove" data-id="' + id + '" data-v="-1">위로 옮기기</button><button data-a="sjMove" data-id="' + id + '" data-v="1">아래로 옮기기</button>' : '';   // 손가락 기기에만(마우스는 끌기 · Alt+↑ ↓). 누른 뒤 메뉴가 그대로 떠 있어 이어서 누를 수 있음(검사 F139). ◆ 줄은 딸린 줄까지 통째로(r20)
  if (r === 'head') return h + sjRowBtns('sjRowAdd', id) + mv + '<button data-a="sjDateOpen" data-id="' + id + '">날짜 고치기</button>' +
    (lean ? '' : sjSeg('종류', 'sjKind', id, [['ev', '일어난 일'], ['', '할 일'], ['if', '만약']], 'ev', { 'if': '이슈 머리줄은 만약이 될 수 없어' }) +
    '<button data-a="itEnd" data-id="' + id + '">끝 (이슈 통째로 끝난 것으로)</button>') + del;
  var k = sjK(it), kc = r === 'if' ? 'if' : k === 'ev' ? 'ev' : '', dis = {};
  h += sjRowBtns('sjRowAdd', id) + (lean ? '' : nowMenuHtml(it));   // 지금 할 일로 지정 · 자동으로. 위 · 아래에 행 추가: 모든 줄 종류 맨 위(사용자 12/17 "엑셀처럼")
  if (P.ap && k !== 'ev') h += apPopHtml(it, lean); else if (k !== 'ev') h += lnDateMenuBtn(it);   // 관리표 줄은 시점(apPopHtml)에 날짜가 있음   // 관리표 줄: 누구 차례 · 부서 · 시점 · 출처
  if (kc !== 'if' && !sjIfTarget(it)) dis['if'] = '바로 위에 붙일 할 일이 없어';
  if (!lean) h += sjSeg('종류', 'sjKind', id, [['ev', '일어난 일'], ['', '할 일'], ['if', '만약']], kc, dis);
  if (k !== 'ev' && !lean) {
    var rc = sjDone(it) ? 'done' : it.fail ? 'fail' : '', ck = colKey(it);
    h += sjSeg('결과', 'sjRes', id, [['', '아직'], ['done', '됨'], ['fail', '안 됨']], rc) +
      sjSeg('다음 칸 잇기', 'sjNext', id, [['in', '← 내부'], ['me', '내 차례'], ['cu', '고객 →']], '');   // 사용자 12/17: 칸 순서대로, 누르면 이 줄을 옮기지 않고 그 칸에 화살표로 이은 다음 줄 + 입력칸(원래 앱 itWait · itToMe 규칙, 앞 줄 체크 안 함)
  } else if (k === 'ev') h += '<button data-a="sjDateOpen" data-id="' + id + '">날짜 고치기</button>';
  if (k !== 'ev') h += (r !== 'sub' && !lean ? planbBtn(it) : '') + '<button data-a="addSub" data-id="' + id + '">하위 항목 추가</button>';
  h += mv;
  if (r === 'seq' && k !== 'ev' && (sjParOk(it) || pcvTouch())) h += '<button data-a="sjPar" data-id="' + id + '" aria-pressed="' + !!it.par + '"' + (sjParOk(it) ? '' : ' disabled title="바로 위에 할 일이 없어"') + '>' + (it.par ? '✓ ' : '') + '윗줄과 동시에</button>';   // 손가락 기기에선 안 되는 줄에도 흐리게 둠: 옮기는 동안 메뉴 높이가 바뀌면 같은 자리에 다른 항목이 옴(검사 F218)
  return h + (lean ? '' : '<button data-a="itEnd" data-id="' + id + '">끝 (끝난 것으로 치우기)</button>') + del;
}
/* 만약으로 바꿀 때 붙을 줄: 순서 줄 · 이슈 없는 줄은 바로 위 할 일, 하위 줄은 지금 윗줄 */
function sjIfTarget(it) {
  var r = sjRole(it), p = parentOf2(it);
  if (r === 'if') return p;
  if (r === 'sub') { var pr = p && sjRole(p); return pr === 'seq' || pr === 'if' || pr === 'loose' ? p : null; }
  var sib = r === 'seq' || r === 'mid' ? sjKids(p) : r === 'loose' ? sjLoose(it.caseId) : [], i = sib.indexOf(it), q = null;
  for (var j = i - 1; j >= 0; j--) { if (sjK(sib[j]) !== 'ev') { q = sib[j]; break; } if (r !== 'loose') break; }
  return q;
}
/* 동시에: 바로 위가 같은 이슈의 할 일일 때만 */
function sjParOk(it) { var p = parentOf2(it), sib = p ? sjKids(p) : [], i = sib.indexOf(it); return i > 0 && sjK(sib[i - 1]) !== 'ev'; }
ACT.sjRes = function (el, e) {
  if (e) e.stopPropagation(); ui.pop = null;
  var it = IX.item[el.getAttribute('data-id')], v = el.getAttribute('data-v'); if (!it) { render(); return; }
  change(function () {
    if (v === 'done') { if (!sjDone(it)) setSide(it, 'done', '끝'); delete it.fail; delete it.failAt; }
    else {
      if (sjDone(it)) setSide(it, it.prev === 'wait' ? 'wait' : 'me', '다시 열음');
      if (v === 'fail') { it.fail = 1; it.failAt = now(); } else { delete it.fail; delete it.failAt; }
    }
    touch('items', it);
  }, v === 'done' ? '됨: ' + it.text : v === 'fail' ? '안 됨: ' + it.text : '아직: ' + it.text);
};
ACT.sjPar = function (el, e) {
  if (e) e.stopPropagation(); ui.pop = null;
  var it = IX.item[el.getAttribute('data-id')]; if (!it || !sjParOk(it)) { render(); return; }
  change(function () { if (it.par) delete it.par; else it.par = 1; touch('items', it); }, it.par ? '따로 한 층으로' : '윗줄과 동시에');
};
/* 종류 바꾸기 (명세 5-2): 자료는 kind만 바뀌는 게 기본. 만약 ↔ 할 일은 붙는 자리(윗줄)도 바뀜 */
function sjInsertAfter(it, newParentId, after) {
  var p = newParentId ? IX.item[newParentId] : null, sib = (p ? sjKids(p) : sjTops(it.caseId)).filter(function (x) { return x.id !== it.id; }), i = after ? sib.indexOf(after) : -1;
  it.parent = newParentId || '';
  sib.splice(i < 0 ? sib.length : i + 1, 0, it); sjRenum(sib);
}
function sjSetKind(it, v) {
  var r = sjRole(it), p = parentOf2(it);
  if (v === 'if') {
    var t = sjIfTarget(it); if (!t) return false;
    if (r !== 'if') { delete it.par; it.parent = t.id; sjAppendO(it, sjKids(t).concat([it])); }
    it.kind = 'if';
  } else if (r === 'if') {   // 만약 → 할 일 · 일어난 일: 윗줄 바로 다음 순서로 (윗줄이 순서 줄이면 다음 층, 이슈 없는 줄이면 그 아래 줄)
    var pr = p && sjRole(p);
    if (pr === 'seq') sjInsertAfter(it, p.parent, p);
    else if (pr === 'loose') sjInsertAfter(it, '', p);
    it.kind = v === 'ev' ? 'ev' : '';
    if (it.kind === 'ev' && !it.at) it.at = ymd(it.c || now());
  } else if (v === 'ev' && r === 'sub') {   // 하위 줄 → 새 이슈 (따로 섬)
    sjInsertAfter(it, '', null); it.kind = 'ev'; delete it.par; if (!it.at) it.at = ymd(it.c || now());
  } else {
    it.kind = v === 'ev' ? 'ev' : '';
    if (it.kind === 'ev') { delete it.par; if (!it.at) it.at = ymd(it.c || now()); }
  }
  if (!it.kind) delete it.kind;
  touch('items', it); return true;
}
ACT.sjKind = function (el, e) {
  if (e) e.stopPropagation(); ui.pop = null;
  var it = IX.item[el.getAttribute('data-id')], v = el.getAttribute('data-v'); if (!it) { render(); return; }
  var cur = sjRole(it) === 'if' ? 'if' : sjK(it); if (cur === v || (v === 'if' && !sjIfTarget(it))) { render(); return; }
  change(function () { sjSetKind(it, v); }, '종류: ' + (v === 'ev' ? '일어난 일' : v === 'if' ? '만약' : '할 일'));
};
/* 누구 차례 */
var SJ_SIDE = { me: '내 차례', 'in': '내부', cu: '고객' };
function sjSideChip(it) {
  var k = colKey(it), done = showSide(it) === 'done';
  return '<button type="button" class="sjw w-' + k + (done ? ' dn' : '') + '" data-a="sideCycle" data-id="' + it.id + '" title="' + (k === 'me' ? '내가 할 일' : k === 'in' ? '회사 안쪽 답을 기다리는 일' : '고객 · 법인 답을 기다리는 일') + ' · 누르면 다음 칸 잇기">' + SJ_SIDE[k] + '</button>';
}
function sjSetCol(it, n) {
  if (it.side === 'done') { it.prev = n === 'me' ? 'me' : 'wait'; if (n !== 'me') it.who = n; }
  else { it.side = n === 'me' ? 'me' : 'wait'; if (n !== 'me') it.who = n; it.m = now(); }
  if (SJ) { if (n === 'me') it.tn = 'me'; else delete it.tn; }   // 직접 '내 차례'로 고른 줄 = 현황판(69-stat.js)이 PIC · 글로 어림하지 않음
  touch('items', it);
}
ACT.sideCycle = function (el, e) {   // 사용자 12/17 "누르면 바뀌게 하지 말고 펼쳐 놓고 고르게": 딱지를 누르면 줄 메뉴(다음 칸 잇기 단추 줄)
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  if (SJ) { var lr = el.getBoundingClientRect(); ui.pop = { type: 'item', id: it.id, x: Math.max(8, Math.min(lr.left, winW() - 280)), y: Math.max(8, lr.bottom + 4), ay: lr.top, ap: el.closest('.apl') ? 1 : 0 }; render(); return; }
  var k = colKey(it), n = k === 'me' ? 'in' : k === 'in' ? 'cu' : 'me';
  change(function () { sjSetCol(it, n); }, '누구 차례: ' + SJ_SIDE[n]);
};
/* 다음 칸 잇기: 이 줄 바로 다음 층에 고른 칸의 빈 줄(ref = 이 줄 → 화살표) + 바로 쓰기. 비운 채 나가면 사라짐(원래 앱과 같음) */
ACT.sjNext = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var it = IX.item[el.getAttribute('data-id')], col = el.getAttribute('data-v'), nw; ui.pop = null; if (!it) { render(); return; }
  change(function () { nw = sjNew(it.caseId, col, '', { noParse: true }); nw.ref = it.id; sjInsertAfter(nw, it.parent || '', it); touch('items', nw); ui.editItem = nw.id; ui.focus = 'tedit'; });
};
ACT.sideSet = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')], n = el.getAttribute('data-v'); ui.pop = null;
  if (!it || colKey(it) === n && !(SJ && n === 'me' && !it.tn && it.side === 'me')) { render(); return; }
  change(function () { sjSetCol(it, n); }, '누구 차례: ' + SJ_SIDE[n]);
};

/* ───── 배경 줄 (PO · 항차 · 이슈 세 곳 같은 규칙. 예전 '지금 상황'과 같은 동작) ─────
 * 맨 아래 입력줄에서 Enter = 저장하고 그 입력줄에 그대로(연달아 쓰기). 있는 줄에서 Enter = 저장하고 바로 밑 줄이 골라짐(엑셀 칸).
 * 새 빈 칸에서 쓰고 Enter = 저장. 빈 채 Enter · 밖 누르기 = 그 빈 칸만 사라짐. Shift+Enter · Alt+Enter = 칸 안 줄바꿈.
 * data-id = 배경 주인(PO · 항차 id 또는 이슈 머리줄 id) */
ENT.sjsEnter = function (el) {
  var o = sjOwner(el.getAttribute('data-id')); if (!o) return;
  var i = el.getAttribute('data-i'), v = leadDate(sjOut(el.value), true), L = sjBg(o), nf = window.__noFocus || el.hasAttribute('data-one');   // 한 줄 칸(목표) = 다음 줄로 안 감   // 맨 앞 날짜는 연도까지(경과 = 지난 날, 12/18)
  if (i === 'n') {
    var mid = el.classList.contains('sjnew'), at = Math.min(+el.getAttribute('data-at') || 0, L.length);
    if (!v) { if (mid) { ui.sjNew = null; ui.focus = ''; render(); } return; }   // 빈 칸 Enter: 끼운 칸은 사라짐, 맨 아래 입력줄은 그대로
    el.value = '';
    if (mid) { ui.sjNew = null; if (!nf) sjAfterEnter('s', o.id, at + 1, L.length + 1); }
    else ui.focus = nf ? '' : 'sjs-' + o.id + '-n';
    var lv = +el.getAttribute('data-lv') || 0;
    v = apStamp(o, v, lv);   // 관리표(12/17 사용자 "중요한 곳에 항상 날짜"): P\u004f · 항차 경과 새 줄 맨 앞에 오늘 날짜
    change(function () { var r = { t: v }; if (lv > 0) r.lv = Math.min(3, lv); L.splice(at, 0, r); sjBgSave(o, L); });
    return;
  }
  i = +i;
  if (!nf) sjAfterEnter('s', o.id, v ? i + 1 : i, v ? L.length : L.length - 1);
  var sel = '[data-fk="sjs-' + o.id + '-' + i + '"]';
  if (!L[i] || v === L[i].t) { render(); if (L[i]) showSaved(sel, sjIn(L[i].t)); return; }
  change(function () { if (v) L[i].t = v; else sjBgRemove(L, i); sjBgSave(o, L); });
  if (v && L[i]) showSaved(sel, sjIn(L[i].t));
};
CHG.sjsSet = function (el) {
  var o = sjOwner(el.getAttribute('data-id')); if (!o) return;
  var i = +el.getAttribute('data-i'), v = leadDate(sjOut(el.value), true), L = sjBg(o), sel = '[data-fk="sjs-' + o.id + '-' + i + '"]';
  if (!L[i] || v === L[i].t) { if (L[i]) showSaved(sel, sjIn(L[i].t)); return; }
  change(function () { if (v) L[i].t = v; else sjBgRemove(L, i); sjBgSave(o, L); });
  if (v && L[i]) showSaved(sel, sjIn(L[i].t));
};
/* 배경 줄 지우기: 줄 끝 빨간 ✕(올리면 그 줄에 빨간 테) · 우클릭 메뉴 삭제. 누른 그 줄 하나만, Ctrl+Z */
ACT.sjsDel = function (el, e) {
  if (e) e.stopPropagation();
  var o = sjOwner(el.getAttribute('data-id')), i = +el.getAttribute('data-i'); ui.pop = null; if (!o) { render(); return; }
  var L = sjBg(o); if (i < 0 || i >= L.length) { render(); return; }
  change(function () { sjBgRemove(L, i); sjBgSave(o, L); }, '배경 한 줄을 지웠어 (Ctrl+Z로 되돌리기)');
};
ACT.sjsBelow = function (el, e) { el.setAttribute('data-v', '1'); ACT.sjsRow(el, e); };   // 옛 이름
ACT.sjsRow = function (el, e) {   // 배경 · 경과 줄 위 · 아래에 행 추가(같은 단계). 아래 = 그 줄과 딸린 하위 다음
  if (e) e.stopPropagation();
  var o = sjOwner(el.getAttribute('data-id')), i = +el.getAttribute('data-i'), dir = +el.getAttribute('data-v') || 1; ui.pop = null; if (!o) return;
  sjBgRowAt(o, i, dir); render();
};
function sjBgRowAt(o, i, dir) {
  var L = sjBg(o), lv = (L[i] && L[i].lv) || 0, at = dir < 0 ? i : i + (L[i] ? sjBgSpan(L, i) : 1);
  if (at >= L.length && !lv) { ui.sjNew = null; ui.focus = 'sjs-' + o.id + '-n'; } else { ui.sjNew = { cid: o.id, at: at, lv: lv }; ui.focus = 'sjs-' + o.id + '-m'; if (at >= 3) ui.sjf.bgOpen[o.id] = 1; }
  ui.cur = null;
}
/* 위 · 아래에 행 추가 단추 둘(줄 · 배경 줄 같은 모양, 단축키 함께 보임) */
function sjRowBtns(a, id, i) {
  var at = ' data-id="' + id + '"' + (i != null ? ' data-i="' + i + '"' : '');
  return '<button data-a="' + a + '"' + at + ' data-v="-1">위에 행 추가 <span class="mut">Ctrl+Shift+Enter</span></button><button data-a="' + a + '"' + at + ' data-v="1">아래에 행 추가 <span class="mut">Ctrl+Enter</span></button>' + (a === 'sjsRow' ? dupBtn('sjsDup', id, i) : dupBtn('itDup', id));   // 복제(48-dup.js): 행 추가 바로 밑
}
/* 줄 위 · 아래에 행 추가(사용자 12/17 "위아래 행추가 개념, 하위도 마찬가지, 숫자는 자동"): 같은 자리(같은 윗줄 · 같은 단계 · 같은 칸)에 빈 줄 + 바로 쓰기.
 * 순서 줄은 층째로 봄(동시에 묶음 사이를 가르지 않음). ◆ 머리줄 아래 = 그 모듈 첫 줄. 비운 채 나가면 사라짐. 번호는 순서로 다시 매겨짐 */
function sjRowAdd(it, dir) {
  var r = sjRole(it), p = parentOf2(it), pid = p ? p.id : '', L, at, nw;
  if (r === 'head' && dir > 0) { pid = it.id; L = sjKids(it).slice(); at = 0; }
  else {
    L = (p ? sjKids(p) : sjTops(it.caseId)).slice(); var i = L.indexOf(it); if (i < 0) return null;
    if (r === 'seq') { if (dir < 0) { while (i > 0 && L[i].par) i--; } else { while (i + 1 < L.length && L[i + 1].par) i++; } }
    at = dir < 0 ? i : i + 1;
  }
  var col = colKey(it); if (col !== 'in' && col !== 'cu') col = 'me';
  nw = sjNew(it.caseId, col, '', { noParse: true, parent: pid });
  if (sjK(it) === 'if' && r === 'if') nw.kind = 'if';
  L.splice(at, 0, nw); sjRenum(L); touch('items', nw);
  return nw;
}
ACT.sjRowAdd = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var it = IX.item[el.getAttribute('data-id')], dir = +el.getAttribute('data-v') || 1, nw; ui.pop = null; if (!it) { render(); return; }
  change(function () { nw = sjRowAdd(it, dir); if (nw) { ui.editItem = nw.id; ui.focus = 'tedit'; ui.cur = null; } });
};
/* 수주 157(12/22 사용자 "마우스오버하면 이 계층 복사하기 · 버튼 누를 때마다 같은 계층"): 줄에 올리면 뜨는 단추 = 같은 윗줄 · 같은 단계의 빈 줄을 밑에 하나.
 * 이어 누르면 앞에 만든 줄 다음에 차례로. 빈 줄은 안 쓰고 나가도 남음(it.bl, 글을 쓰면 보통 줄). 첫 빈 줄이 고른 상태(글자 치면 바로 쓰기, Ctrl+Z 하나씩) */
var sjSameAt = { src: '', L: [] };   // 이어 누른 묶음(만든 차례)
function sjSameBtn(it) { return '<button type="button" class="tsame" data-a="sjSame" data-id="' + it.id + '" title="같은 계층 줄 추가 (누를 때마다 하나씩, 이 줄 아래에)" aria-label="같은 계층 줄 추가">' + tlab('same', '같은 계층') + '</button>'; }
ACT.sjSame = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var it = IX.item[el.getAttribute('data-id')]; ui.pop = null; if (!it) { render(); return; }
  var L = (sjSameAt.src === it.id ? sjSameAt.L : []).filter(function (id) { var x = IX.item[id]; return x && x.caseId === it.caseId && !x.ended && parentOf2(x) === parentOf2(it) && sjCmp(it, x) < 0; });
  var base = L.length ? IX.item[L[L.length - 1]] : it, nw;
  change(function () {
    nw = sjRowAdd(base, 1); if (!nw) return; nw.bl = 1; touch('items', nw); L.push(nw.id); sjSameAt = { src: it.id, L: L };
    var first = L.filter(function (id) { return id === nw.id || !IX.item[id].text; })[0];   // 여러 번 눌렀으면 첫 빈 줄에 커서(바로 한글로 쳐도 첫 글자가 안 사라지게 · 쓰고 Enter = 다음 빈 줄)
    ui.editItem = first; ui.focus = 'tedit'; ui.cur = null;
  });
};
ACT.sjsSub = function (el, e) {   // 하위 항목 추가: 그 줄(과 하위) 바로 밑에 한 단계 들여 새 칸
  if (e) e.stopPropagation();
  var o = sjOwner(el.getAttribute('data-id')), i = +el.getAttribute('data-i'); ui.pop = null; if (!o) return;
  var L = sjBg(o); if (!L[i]) { render(); return; }
  var at = i + sjBgSpan(L, i); ui.sjNew = { cid: o.id, at: at, lv: Math.min(3, (L[i].lv || 0) + 1) }; ui.focus = 'sjs-' + o.id + '-m'; ui.sjf.bgOpen[o.id] = 1;
  render();
};
/* 배경 한 줄 → 새 이슈(일어난 일)로 올리기 */
ACT.sjBgUp = function (el, e) {
  if (e) e.stopPropagation(); ui.pop = null;
  var o = sjOwner(el.getAttribute('data-id')), i = +el.getAttribute('data-i'); if (!o || sjIsCo(o)) { render(); return; }
  var L = sjBg(o), x = L[i]; if (!x) { render(); return; }
  var cid = sjIsItem(o) ? o.caseId : o.id, it;
  change(function () { L.splice(i, 1); sjBgSave(o, L); it = sjNew(cid, 'me', sjIn(x.t).replace(/\n/g, ' '), { kind: 'ev', at: sjToday(), noParse: true }); if (x.urg) it.urg = x.urg; sjAppendO(it, sjTops(cid).concat([it])); touch('items', it); }, '일어난 일로 올렸어');
};
function sjsPop() {
  var P = ui.pop, o = sjOwner(P.cid), x = o ? sjBg(o)[P.i] : null, t = x ? sjIn(x.t) : '', k = P.cid + '~' + P.i;
  return '<div class="pop ipop sjpop" data-ay="' + (P.ay != null ? P.ay : -1) + '" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px"><div class="ph tx" style="max-width:300px">' + esc(t) + '</div>' +
    urgRowHtml('bg', k, x ? urgOwn(x) : '') +
    sjRowBtns('sjsRow', P.cid, P.i) +
    '<button data-a="sjsSub" data-id="' + P.cid + '" data-i="' + P.i + '">하위 항목 추가</button>' +
    (o && !sjIsCo(o) ? '<button data-a="sjBgUp" data-id="' + P.cid + '" data-i="' + P.i + '">일어난 일로 올리기</button>' : '') +
    '<button class="pdel" data-a="sjsDel" data-id="' + P.cid + '" data-i="' + P.i + '">삭제하기 <span class="mut">(Ctrl+Z로 되돌리기)</span></button></div>';
}
if (SJ) {
  var sjUrgSet0 = ACT.urgSet;
  ACT.urgSet = function (el, e) {
    if (el.getAttribute('data-k') !== 'bg') return sjUrgSet0(el, e);
    if (e) e.stopPropagation(); ui.pop = null;
    var P = String(el.getAttribute('data-id')).split('~'), o = sjOwner(P[0]), i = +P[1], v = el.getAttribute('data-v') || ''; if (!o) { render(); return; }
    var L = sjBg(o); if (!L[i] || urgOwn(L[i]) === v) { render(); return; }
    change(function () { if (v) L[i].urg = v; else delete L[i].urg; sjBgSave(o, L); }, '급한 정도: ' + urgName(v));
  };
}
document.addEventListener('contextmenu', function (e) {
  var r = SJ && e.target.closest && e.target.closest('.sjsr'); if (!r) return;
  var ta = r.querySelector('textarea'); if (!ta) return;
  if (document.activeElement === ta && ta.selectionStart !== ta.selectionEnd) return;   // 글을 골라 둔 채면 브라우저 메뉴(복사 등)
  if (ta.readOnly) return;
  if (document.activeElement === ta) ta.blur();
  e.preventDefault(); e.stopImmediatePropagation();
  var lr = r.getBoundingClientRect();
  ui.pop = { type: 'sjs', cid: ta.getAttribute('data-id'), i: +ta.getAttribute('data-i'), x: Math.max(8, Math.min(lr.left, winW() - 300)), y: Math.max(8, lr.bottom + 4), ay: lr.top };
  render();
}, true);
/* 빈 새 칸에서 밖을 누르면 칸 닫힘 (글이 있으면 공통 규칙대로 저장) */
document.addEventListener('focusout', function (e) {
  var el = e.target; if (!SJ || rendering || !el.classList || !el.classList.contains('sjnew') || (el.value || '').trim()) return;
  setTimeout(function () { if (document.activeElement === el || !ui.sjNew) return; ui.sjNew = null; render(); }, 0);
});
ACT.sjsAdd = function (el, e) {
  if (e) e.stopPropagation();
  var q = document.querySelector('[data-fk="sjs-' + el.getAttribute('data-id') + '-n"]'); if (q) focusQuiet(q);
};

/* 줄 끌기 (항차관리와 같음: 같은 건 안 순서 바꾸기 · 다른 건 위에 놓으면 그 건으로 · 오른쪽으로 끌면 하위로).
 * 신규 수주는 칸이 하나라 누구 차례(딱지)는 그대로 둠. 순서는 it.sjo (없으면 만든 순서) */
function sjCmp(a, b) {
  return sjoKey(a) - sjoKey(b) || (a.c || 0) - (b.c || 0);
}
/* ───── 엑셀 칸처럼 — 두 앱 공통 (12/17 사용자: "하나 작성하다가 엔터 치면 그 상태에서 방향키로 위아래 모듈들 왔다갔다, F2 누르면 또 재작성. 엑셀의 셀이라고 생각하라고"
 *  + "항차관리 파일은 왜 엔터하고 모듈 방향키로 왔다 갔다 그런 거 다 안 돼 있냐")
 * 칸 = 줄 하나(신규 수주는 지금 상황 한 줄도). 있는 칸을 고치다 Enter = 저장하고 같은 칸(열) 바로 아래 줄이 '골라진' 상태(고치는 중 아님, 남색 테).
 * 골라진 상태: ↑↓ = 같은 열 위아래(카드를 넘어 계속), ←→ = 옆 열(가장 가까운 높이의 줄), F2 · Enter = 고치기(커서 글 끝), 글자 치기 = 고치기 시작,
 * Delete = 그 줄 지우기(Ctrl+Z), Esc = 고르기 풀기. 입력줄에 닿으면 거기서 바로 쓰기. 빈 입력줄에서 방향키 = 옆 칸으로. 마우스로 누르면 고르기 풀림 */
ui.cur = null;   // {t:'s', cid, i} | {t:'i', id}
/* 수주 앱 열: s(배경) · in · me · cu. 이슈 머리 · 중간에 일어난 일 · ◇ 입력줄은 'h' = 모든 열이 위아래로 지나가며 멈추는 칸(가로로 긴 칸) */
var XC_COLS = SJ ? ['s', 'in', 'me', 'cu', 'a1', 'a2'] : ['in', 'me', 'cu'];   // a1 · a2 = 관리표 할 일 두 단(한 단으로 쌓이면 a1 하나)
ui.xcLast = 'me';
function sjAfterEnter(t, cid, nx, n) {
  if (SJ && nx >= sjBgN() && nx < n) ui.sjf.bgOpen[cid] = 1;   // 접혀 안 보이는 줄로 가면 배경을 펼침
  if (nx < n) { ui.cur = { t: 's', cid: cid, i: nx }; ui.focus = ''; var ae = document.activeElement; if (ae && ae.blur && ae.tagName === 'TEXTAREA') { window.__noFocus = true; try { ae.blur(); } finally { window.__noFocus = false; } } }
  else { ui.cur = null; ui.focus = 'sjs-' + cid + '-n'; }
}
function xcCol(el) {
  if (SJ) { var w = el.closest('[data-xcol]'), k = w ? w.getAttribute('data-xcol') : ''; if (k === 'a2' && !apTwo(w.parentNode)) k = 'a1'; return k; }
  if (el.closest('.sjst')) return 's';
  var mc = el.closest('.mcard'); if (mc) return 'm' + mc.getAttribute('data-id');   // 간단히 보기 카드: 카드 안 줄 전부가 한 열(위아래 = 번호 순서, 맨 아래 = 쓰는 줄)
  var c = el.closest('.cell'); if (!c) return '';
  return c.classList.contains('c-in') ? 'in' : c.classList.contains('c-cu') ? 'cu' : 'me';
}
function xcBox(el) { return SJ ? el.closest('.sji') || el.closest('.apr') : el.closest('.lanes') || el.closest('.mcard'); }   // 옆 열로 갈 때 같은 묶음 안에서만 (관리표는 같은 P\u004f 줄 안)
function apTwo(l) { if (!l || !l.classList || !l.classList.contains('two') || l.children.length < 2) return false; return Math.abs(l.children[0].getBoundingClientRect().top - l.children[1].getBoundingClientRect().top) < 2; }   // 할 일 두 단이 옆으로 나란한지(좁으면 위아래로 쌓임)
/* 화면에 보이는 칸 전부, 위에서 아래 순서 (판 칸은 grid-row로 놓여서 글 순서와 화면 순서가 다를 수 있음) */
function sjCells() {
  var q = SJ ? '.main.sj .sjbody .sjsr, .main.sj .sjbody .ln[data-id], .main.sj .sjbody textarea.qline, .main.sj .apw .sjsr, .main.sj .apl .ln[data-id], .main.sj .apl textarea.qline' : '.main .sjsr, .main .sjq, .main .lanes .ln[data-id], .main .lanes textarea.qline, .main .mcard .ln[data-id], .main .mcard textarea.qline';
  var L = [].slice.call(document.querySelectorAll(q)).filter(function (x) { return x.offsetParent !== null; });
  var T = L.map(function (x) { var r = x.getBoundingClientRect(); return { el: x, t: r.top, l: r.left }; });
  T.sort(function (a, b) { return a.t - b.t || a.l - b.l; });
  return T.map(function (x) { return x.el; });
}
function xcVert(el, dir) {   // 같은 열의 위 · 아래 칸
  var col = xcCol(el);
  if (SJ) { if (col === 'h') col = ui.xcLast || 'me'; else if (col === 'ah') col = /^a[12]$/.test(ui.xcLast) ? ui.xcLast : 'a1'; else if (col) ui.xcLast = col; }
  var A = /^a[12]$/.test(col);   // 관리표 할 일 단: 맨 아래 쓰는 줄(ah)에서 멈춤, 모듈 머리(h)는 판에서만
  var mc = el.closest('.mcard'), L = sjCells().filter(function (x) { var k = xcCol(x); return (k === col || (SJ && k === 'h' && !A) || (A && k === 'ah')) && x.closest('.mcard') === mc; }), j = L.indexOf(el);   // 간단히 보기 카드: 위아래는 그 카드 안에서만
  return j < 0 ? null : L[j + dir] || null;
}
function xcSide(el, dir) {   // 옆 열에서 높이가 가장 가까운 칸 (같은 카드 · 같은 묶음 안). 수주 앱은 빈 열을 건너 다음 열로
  var mc = el.closest('.mcard'); if (mc) return xcMiniSide(el, mc, dir);
  var lz = xcBox(el), c0 = xcCol(el); if (!lz || c0 === 'h' || c0 === 'ah') return null;
  var y = el.getBoundingClientRect().top, cells = sjCells();
  for (var k = XC_COLS.indexOf(c0) + dir; k >= 0 && k < XC_COLS.length; k += dir) {
    var col = XC_COLS[k], best = null, bd = 1e9;
    cells.forEach(function (x) { if (xcBox(x) !== lz || xcCol(x) !== col) return; var d = Math.abs(x.getBoundingClientRect().top - y); if (d < bd) { bd = d; best = x; } });
    if (best || !SJ) return best;
  }
  return null;
}
function xcMiniSide(el, mc, dir) {   // 간단히 보기: ← → = 옆 카드에서 높이가 가장 가까운 칸
  var cards = [].slice.call(mc.parentNode.querySelectorAll(':scope > .mcard')), nb = cards[cards.indexOf(mc) + dir]; if (!nb) return null;
  var y = el.getBoundingClientRect().top, best = null, bd = 1e9;
  [].forEach.call(nb.querySelectorAll('.ln[data-id], textarea.qline'), function (x) { if (x.offsetParent === null) return; var d = Math.abs(x.getBoundingClientRect().top - y); if (d < bd) { bd = d; best = x; } });
  return best;
}
function sjCellOf(cur) {
  if (!cur) return null;
  if (cur.t === 's') { var ta = document.querySelector('.main.sj [data-fk="sjs-' + cur.cid + '-' + cur.i + '"]'); return ta && ta.closest('.sjsr'); }
  return SJ ? sjLnEl(cur.id) : document.querySelector('.main .lanes .ln[data-id="' + cur.id + '"], .main .mcard .ln[data-id="' + cur.id + '"]');
}
function sjLnEl(id) { return document.querySelector('.main.sj .sjbody .ln[data-id="' + id + '"]') || document.querySelector('.main.sj .apl .ln[data-id="' + id + '"]'); }   // 판 줄 · 관리표 줄
function sjCurFrom(el) {
  if (!el) return null;
  if (el.classList.contains('sjsr')) { var ta = el.querySelector('textarea'); return { t: 's', cid: ta.getAttribute('data-id'), i: +ta.getAttribute('data-i') }; }
  if (el.classList.contains('ln')) return { t: 'i', id: el.getAttribute('data-id') };
  return null;
}
function sjMarkCur(st) {   // st = 다시 그린 뒤 표시만 되살릴 때: 1 = 화면을 안 옮김, 0 = 창 밖으로 나갔을 때만(수주 201, 검사 F454: 줄을 골라 둔 채 아래를 읽는 중 다른 기기 것이 들어오면 화면이 그 줄로 1,200px 끌려갔음)
  [].forEach.call(document.querySelectorAll('.main .csel'), function (x) { x.classList.remove('csel'); });
  if (!ui.cur) return;
  var el = sjCellOf(ui.cur); if (!el) { ui.cur = null; return; }
  el.classList.add('csel'); if (st) return; if (el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); if (st !== 0) seeUp(el);
}
function sjGo(el) {   // 칸으로 옮겨 가기: 입력줄이면 거기서 쓰기, 줄이면 고르기
  if (!el) return;
  if (el.tagName === 'TEXTAREA') { ui.cur = null; sjMarkCur(); focusQuiet(el); return; }
  ui.cur = sjCurFrom(el); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); sjMarkCur();
}
function sjEditCur() {
  var cur = ui.cur; if (!cur) return;
  if (cur.t === 's') { var el = sjCellOf(cur), ta = el && el.querySelector('textarea'); ui.cur = null; sjMarkCur(); if (ta && !ta.readOnly) { focusQuiet(ta); var n = ta.value.length; try { ta.setSelectionRange(n, n); } catch (x) {} } return; }
  var it = IX.item[cur.id]; ui.cur = null; if (!it) { render(); return; }
  closeFloat(); ui.editItem = it.id; ui.focus = 'tedit'; ui.focusEnd = 1; render();
}
if (!TOUCH) {
  var sjRender0 = render;
  render = function () {
    var m0 = SJ && ui.cur && sjCellOf(ui.cur), m = m0 && m0.classList.contains('csel') ? m0 : null, k = m && JSON.stringify(ui.cur), b = m && m.getBoundingClientRect(), s = m && m.closest('.bscroll'), out = m && (b.bottom > winH() || b.top < (s ? s.getBoundingClientRect().top : 0)) ? 1 : 0;
    var r = sjRender0.apply(this, arguments); sjMarkCur(m && ui.cur && JSON.stringify(ui.cur) === k ? out : undefined); if (SJ) sjArrows(); return r;
  };
  var sjTeditDone0 = ENT.teditDone;
  ENT.teditDone = function (el) {   // 줄 고치다 Enter = 저장하고 같은 열 바로 아래 줄 고르기 (없으면 원래대로 입력줄)
    if (SJ) return sjTeditDone(el);
    var it = IX.item[ui.editItem], nf = window.__noFocus, ln = it && document.querySelector('.main .lanes .ln[data-id="' + it.id + '"], .main .mcard .ln[data-id="' + it.id + '"]');
    var nx = ln ? xcVert(ln, 1) : null; if (nx && (xcBox(nx) !== xcBox(ln) || !nx.classList.contains('ln'))) nx = null;
    var nid = nx && nx.getAttribute('data-id');
    sjTeditDone0(el);
    if (nf || !it) return;
    if (nid && IX.item[nid]) { ui.focus = ''; if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); ui.cur = { t: 'i', id: nid }; sjMarkCur(); }
  };
  /* 다음 줄이 "같은 계층"으로 만든 빈 줄이면 고르지 않고 바로 커서(수주 159: 이어서 한글로 쳐도 첫 글자가 안 사라지게) */
  var sjBlankEd = function (id) { var x = IX.item[id]; if (!x || !x.bl || x.text) return false; ui.cur = null; ui.editItem = id; ui.focus = 'tedit'; render(); return true; };
  /* 수주 앱: 아래 칸이 줄이면 고르고, 입력줄이면 거기서 바로 쓰기 (같은 묶음 안) */
  var sjTeditDone = function (el) {
    var it = IX.item[ui.editItem], nf = window.__noFocus, ln = it && sjLnEl(it.id);
    if (ln && ln.closest('.apl')) {   // 관리표: 다음 번호 할 일(두 단이면 왼쪽 단 끝 → 오른쪽 단 처음), 마지막이면 맨 아래 쓰는 줄
      var AL = [].slice.call(ln.closest('.apl').querySelectorAll('.ln[data-id]')), an = AL[AL.indexOf(ln) + 1], aid = an ? an.getAttribute('data-id') : '';
      var aq = ln.closest('.apl').querySelector('textarea.apq'), afk = aq ? aq.getAttribute('data-fk') : '';
      sjTeditDone0(el);
      if (nf || !it) return;
      if (aid && sjBlankEd(aid)) return;
      if (aid && IX.item[aid]) { ui.focus = ''; if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); ui.cur = { t: 'i', id: aid }; sjMarkCur(); }
      else if (afk) { var aq2 = document.querySelector('[data-fk="' + afk + '"]'); if (aq2) focusQuiet(aq2); }
      return;
    }
    var nx = ln ? xcVert(ln, 1) : null; if (nx && xcBox(nx) !== xcBox(ln)) nx = null;
    var nid = nx && nx.classList.contains('ln') ? nx.getAttribute('data-id') : '', nfk = nx && nx.tagName === 'TEXTAREA' ? nx.getAttribute('data-fk') : '';
    sjTeditDone0(el);
    if (nf || !it) return;
    if (nid && sjBlankEd(nid)) return;
    if (nid && IX.item[nid]) { ui.focus = ''; if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); ui.cur = { t: 'i', id: nid }; sjMarkCur(); }
    else if (nfk) { var q = document.querySelector('[data-fk="' + nfk + '"]'); if (q) focusQuiet(q); }
  };
  document.addEventListener('mousedown', function (e) { if (ui.cur) { ui.cur = null; sjMarkCur(); } }, true);
  document.addEventListener('focusin', function (e) { var t = e.target; if (ui.cur && t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) { ui.cur = null; sjMarkCur(); } }, true);   // 글 칸에 들어가면 고르기 풀림
  document.addEventListener('keydown', function (e) {
    /* 엑셀처럼 행 넣기: Ctrl+Enter = 아래에 행, Ctrl+Shift+Enter = 위에 행 (고른 칸 · 쓰는 줄 · 경과 줄) */
    if (SJ && e.key === 'Enter' && (e.ctrlKey || e.metaKey) && !e.altKey && !e.isComposing && e.keyCode !== 229 && !ui.modal && !ui.menu && !ui.pop && sjRowKey(document.activeElement, e.shiftKey ? -1 : 1)) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey && !(e.key === 'F2' || SJ && e.key === 'Tab') && e.key.length > 1) return;
    var a = document.activeElement, k = e.key, AR = { ArrowUp: 1, ArrowDown: 1, ArrowLeft: 1, ArrowRight: 1 };
    /* 빈 입력줄에서 방향키 = 옆 칸으로 */
    if (AR[k] && a && a.tagName === 'TEXTAREA' && (a.classList.contains('sjq') || (a.classList.contains('qline') && (a.closest('.lanes') || a.closest('.mcard') || (SJ && (a.closest('.sjbody') || a.closest('.apl')))))) && !a.value) {
      var t = k === 'ArrowUp' ? xcVert(a, -1) : k === 'ArrowDown' ? xcVert(a, 1) : xcSide(a, k === 'ArrowLeft' ? -1 : 1);
      if (t) { e.preventDefault(); e.stopImmediatePropagation(); sjGo(t); }
      return;
    }
    /* 쓰는 중인 칸(배경 줄 · 줄 고치기)에서 ↑ = 글 맨 앞(또는 한 줄짜리)이면 저장하고 위 칸, ↓ = 글 맨 끝(또는 한 줄짜리)이면 아래 칸 (사용자 12/17 "방향키로 왔다갔다") */
    var TB = SJ && k === 'Tab';   // Tab · Shift+Tab = 저장하고 아래 · 위 줄(검사 F057 · F076: 고치기만 닫히고 아무 줄도 안 골라졌음)
    if ((k === 'ArrowUp' || k === 'ArrowDown' || TB) && a && a.tagName === 'TEXTAREA' && !ui.modal && !ui.menu && !ui.pop && (a.classList.contains('sjsl') && !a.classList.contains('sjnew') || a.classList.contains('tedit'))) {
      var cell = a.closest('.sjsr') || a.closest('.ln[data-id]'); if (!cell) return;
      /* 수주 105(사용자 "HOME버튼처럼"): 먼저 글 안에서 맨 앞 · 맨 끝까지. 이미 맨 앞(↑) · 맨 끝(↓)일 때만 위 · 아래 칸(이 줄은 엑셀식 고른 칸 상태가 따로 없어서) */
      var up = TB ? e.shiftKey : k === 'ArrowUp'; if (!TB && txtArrow(a, e) !== 'edge') { e.stopImmediatePropagation(); return; }
      var tg = xcVert(cell, up ? -1 : 1) || TB && cell; if (!tg) return;
      e.preventDefault(); e.stopImmediatePropagation();
      var dest = tg.tagName === 'TEXTAREA' ? { fk: tg.getAttribute('data-fk') } : sjCurFrom(tg);
      window.__noFocus = true; try { if (a.classList.contains('tedit') && ENT.teditDone) ENT.teditDone(a); else a.blur(); } finally { window.__noFocus = false; }
      if (document.activeElement === a) a.blur();
      if (dest && dest.fk) { var q = document.querySelector('[data-fk="' + dest.fk + '"]'); if (q) focusQuiet(q); }
      else if (dest) { ui.cur = dest; sjMarkCur(); }
      return;
    }
    /* 맨 아래 쓰는 줄("여기에 입력하세요")에서 Tab = Enter 와 같이 적고 커서는 쓰는 줄에, Shift+Tab = 적고 바로 윗줄을 고름(r20, 검사 F057 · F076 나머지: 글은 저장되는데 커서가 사라졌음). 빈 채 Tab 은 전처럼 옆 단추로 */
    if (TB && a && a.tagName === 'TEXTAREA' && a.classList.contains('qline') && ENT[a.getAttribute('data-e')] && !ui.modal && !ui.menu && !ui.pop && (e.shiftKey || a.value.trim())) {
      var qf = a.getAttribute('data-fk'); if (a.value.trim()) ENT[a.getAttribute('data-e')](a, e);
      var q2 = document.querySelector('[data-fk="' + qf + '"]'), u2 = e.shiftKey && q2 && xcVert(q2, -1); e.preventDefault(); e.stopImmediatePropagation();
      if (u2) { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); sjGo(u2); } else if (q2 && document.activeElement !== q2) focusQuiet(q2);
      return;
    }
    if (!ui.cur || ui.modal || ui.menu || ui.pop) return;
    if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
    var cur = sjCellOf(ui.cur); if (!cur) { ui.cur = null; return; }
    if (AR[k] || TB) {
      e.preventDefault(); e.stopImmediatePropagation();
      if (TB) k = e.shiftKey ? 'ArrowUp' : 'ArrowDown';
      var n = k === 'ArrowUp' ? xcVert(cur, -1) : k === 'ArrowDown' ? xcVert(cur, 1) : xcSide(cur, k === 'ArrowLeft' ? -1 : 1);
      if (n) sjGo(n); return;
    }
    if (k === 'F2' || k === 'Enter') { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) sjEditCur(); return; }
    if (k === 'Escape') { e.stopImmediatePropagation(); ui.cur = null; sjMarkCur(); return; }
    if (k === 'Delete' || k === 'Backspace') {
      e.preventDefault(); e.stopImmediatePropagation(); if (e.repeat) return;
      if (SJ) { sjDelCur(cur); return; }
      var c0 = ui.cur, lz = xcBox(cur), pick = function (x) { return x && x.tagName !== 'TEXTAREA' && xcBox(x) === lz ? x : null; };
      var nb = pick(xcVert(cur, 1)), ab = nb ? null : pick(xcVert(cur, -1));   // 지운 뒤 고를 칸: 아래 줄, 없으면 위 줄
      var bid = (nb || ab) && (nb || ab).classList.contains('ln') ? (nb || ab).getAttribute('data-id') : '';
      var sameS = (nb || ab) && (nb || ab).classList.contains('sjsr') && c0.t === 's', si = nb ? c0.i : c0.i - 1;
      if (c0.t === 's') { var c = IX.cs[c0.cid], SL = c ? sjStoryLines(c) : []; if (!c || c0.i >= SL.length) return; change(function () { SL.splice(c0.i, 1); sjStorySave(c, SL); }, '지금 상황 한 줄을 지웠어 (Ctrl+Z로 되돌리기)'); }
      else { var it = IX.item[c0.id]; if (!it) return; change(function () { removeLine(it); }, '줄을 지웠어 (Ctrl+Z로 되돌리기)'); }
      /* 지운 자리의 다음 칸 고르기 */
      ui.cur = sameS ? { t: 's', cid: c0.cid, i: si } : bid && IX.item[bid] && !IX.item[bid].del ? { t: 'i', id: bid } : null; sjMarkCur();
      return;
    }
    if (k.length === 1 && !e.repeat) { e.stopImmediatePropagation(); sjEditCur(); return; }   // 글자를 치면 그 칸 고치기 시작
  }, true);
}
/* 손가락 기기(아이패드에 키보드를 붙인 것)도 맨 아래 쓰는 줄에서 Tab = 적고 커서는 쓰는 줄에 그대로 */
if (TOUCH && SJ) document.addEventListener('keydown', function (e) {
  var a = e.target; if (e.key !== 'Tab' || e.shiftKey || e.isComposing || !a || a.tagName !== 'TEXTAREA' || !a.classList.contains('qline') || !ENT[a.getAttribute('data-e')] || !a.value.trim()) return;
  var fk = a.getAttribute('data-fk'); e.preventDefault(); e.stopImmediatePropagation(); ENT[a.getAttribute('data-e')](a, e);
  var q = document.querySelector('[data-fk="' + fk + '"]'); if (q && document.activeElement !== q) focusQuiet(q);
}, true);
/* 위 · 아래에 행 추가 단축키: 고른 칸(줄 · 배경 줄)이나 지금 고치는 칸 기준. 고치던 글은 저장하고 새 행으로 */
function sjRowKey(a, dir) {
  if (a && a.tagName === 'TEXTAREA' && a.classList.contains('tedit')) {
    var it = IX.item[a.getAttribute('data-id')]; if (!it) return false;
    window.__noFocus = true; try { CHG.itemRename(a); } finally { window.__noFocus = false; }
    it = IX.item[it.id]; if (!it || it.del) return true;
    var nw; change(function () { nw = sjRowAdd(it, dir); if (nw) { ui.editItem = nw.id; ui.focus = 'tedit'; ui.cur = null; } }); return true;
  }
  if (a && a.tagName === 'TEXTAREA' && a.classList.contains('sjsl') && !a.classList.contains('sjnew') && a.getAttribute('data-i') !== 'n') {
    var o = sjOwner(a.getAttribute('data-id')), i = +a.getAttribute('data-i'); if (!o) return false;
    if (CHG.sjsSet) { window.__noFocus = true; try { CHG.sjsSet(a); } finally { window.__noFocus = false; } }
    sjBgRowAt(o, i, dir); render(); return true;
  }
  if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return false;
  var c = ui.cur; if (!c) return false;
  if (c.t === 's') { var o2 = sjOwner(c.cid); if (!o2) return false; sjBgRowAt(o2, c.i, dir); render(); return true; }
  var it2 = IX.item[c.id]; if (!it2) return false;
  var nw2; change(function () { nw2 = sjRowAdd(it2, dir); if (nw2) { ui.editItem = nw2.id; ui.focus = 'tedit'; ui.cur = null; } }); return true;
}
/* 수주 앱 Delete: 배경 줄은 그 한 줄, 줄은 그 줄 + 딸린 하위 · 만약(머리줄이면 이슈째). 지운 뒤 같은 묶음의 아래(없으면 위) 칸을 고름 */
function sjDelCur(cur) {
  var c0 = ui.cur, box = xcBox(cur), pick = function (x) { return x && x.tagName !== 'TEXTAREA' && xcBox(x) === box ? x : null; };
  var nb = pick(xcVert(cur, 1)), ab = nb ? null : pick(xcVert(cur, -1)), tg = nb || ab;
  var bid = tg && tg.classList.contains('ln') ? tg.getAttribute('data-id') : '';
  var sameS = !!(tg && tg.classList.contains('sjsr') && c0.t === 's' && tg.querySelector('[data-id="' + c0.cid + '"]')), si = nb ? c0.i : c0.i - 1;
  if (c0.t === 's') { var o = sjOwner(c0.cid), BL = o ? sjBg(o) : []; if (!o || c0.i >= BL.length) return; change(function () { sjBgRemove(BL, c0.i); sjBgSave(o, BL); }, '배경 한 줄을 지웠어 (Ctrl+Z로 되돌리기)'); }
  else { var it = IX.item[c0.id]; if (!it) return; change(function () { sjRemove(it); }, (sjIsHead(it) ? '이슈를' : '줄을') + ' 지웠어 (Ctrl+Z로 되돌리기)'); }
  ui.cur = sameS ? { t: 's', cid: c0.cid, i: si } : bid && IX.item[bid] && !IX.item[bid].del ? { t: 'i', id: bid } : null; sjMarkCur();
}

/* 다음 칸 잇기 화살표 (원래 앱 흐름 화살표와 같은 모양: 출발 쪽 점 · 실선 · 도착 쪽에만 화살촉). 줄 ref → 이 줄.
 * 사용자 12/17 "화살표 모양": 칸 사이가 좁아 곡선이 꼬였음 → 칸 사이 한가운데서 한 번 꺾는 선(모서리만 둥글게).
 * 한 줄의 같은 가장자리에서 들어오는 선과 나가는 선이 만나면 위(들어옴) · 아래(나감)로 띄워 한 점에서 안 겹치게. 묶음(.sji)마다 svg 하나 */
function sjArrows() {
  [].forEach.call(document.querySelectorAll('.main.sj svg.sjar'), function (x) { x.remove(); });
  var z = window.ZM || 1, by = {}, E = [], use = {};
  [].forEach.call(document.querySelectorAll('.main.sj .sjbody .ln[data-id], .main.sj .apl:not(.apmir) .ln[data-id]'), function (el) { by[el.getAttribute('data-id')] = el; });   // 관리표 할 일 목록도(연결하기 = 모든 줄)
  [].forEach.call(document.querySelectorAll('.main.sj .sjbody .sjsr[data-bid]'), function (el) { by['bg:' + el.getAttribute('data-bid')] = el; });
  var gr = function (e) { var t = e.classList.contains('sjhx') && e.querySelector('.tx'); if (!t) return e.getBoundingClientRect(); var rg = document.createRange(); rg.selectNodeContents(t); return rg.getBoundingClientRect(); };   // ◆ 머리줄은 줄이 넓어서 글자 자리로
  Object.keys(by).forEach(function (id) {
    var it = IX.item[id], b = by[id]; if (!it) return;
    predIds(it).forEach(function (pid) {   // 앞 줄이 여럿이어도(it.also) 다 그림 (연결하기 · 다음 칸 잇기 같은 자료)
      var a = by[pid]; if (!a || a === b) return;
      var box = b.closest('.sji'); if (!box || a.closest('.sji') !== box) box = b.closest('.crow.sjr') || b.closest('.apl'); if (!box || !box.contains(a)) return;   // 다른 모듈끼리면 카드 위에(관리표는 그 P\u004f 할 일 목록 위에)
      var A = gr(a), B = gr(b), same = Math.abs(A.left - B.left) < 20, right = same || B.left > A.left;
      var e = { pid: pid, id: id, A: A, B: B, box: box, same: same, right: right, ka: pid + (right ? '>R' : '>L'), kb: id + (same ? '<R' : right ? '<L' : '<R') };
      use[e.ka] = 1; use[e.kb] = 1; E.push(e);
    });
  });
  /* 모양(사용자 12/17 "화살표 모양"): 틈 가운데에서 꺾이는 선(직선 + 둥근 모서리), 화살촉은 받는 쪽 하나. 같은 가장자리로 들고 나는 선은 위아래로 5px 띄움. 같은 칸끼리는 오른쪽으로 돌아 들어감 */
  E.forEach(function (e) {
    var R = e.box.getBoundingClientRect(), d = e.right ? 1 : -1, A = e.A, B = e.B, P = function (v) { return Math.round(v / z * 10) / 10; }, p, hd;
    var x1 = (e.right ? A.right : A.left) - R.left, x2 = (e.same ? B.right : e.right ? B.left : B.right) - R.left;
    var y1 = A.top + Math.min(A.height / 2, 16 * z) - R.top, y2 = B.top + Math.min(B.height / 2, 16 * z) - R.top;
    if (use[e.ka.replace('>', '<')]) y1 += 5 * z;   // 그 가장자리로 들어오는 선도 있음: 나가는 선은 조금 아래
    if (use[e.kb.replace('<', '>')]) y2 -= 5 * z;   // 그 가장자리에서 나가는 선도 있음: 들어오는 선은 조금 위
    var lft = RDM && (e.same || A.left < B.right - 20 && B.left < A.right - 20) ? [by[e.pid], by[e.id]].map(function (el) { var u = el.closest('.apu.aphd'), q = u ? u.querySelector('.sjdm') : el.querySelector('input[type="checkbox"]'), r = q && q.getBoundingClientRect(); return r && r.width ? { x: r.left - R.left - 1.5 * z, y: r.top + r.height / 2 - R.top } : null; }) : null; if (lft && !(lft[0] && lft[1])) lft = null;   // 같은 단이면 하위 · 만약 줄도 왼쪽 틈으로(수주 199, 검사 F414: 오른쪽 끝에서 나와 담당자 · 날짜 · 글 위를 그었음)
    if (lft) { x1 = lft[0].x; x2 = lft[1].x; y1 = lft[0].y + (use[e.ka.replace('>', '<')] ? 4 * z : 0); y2 = lft[1].y - (use[e.kb.replace('<', '>')] ? 4 * z : 0); }
    var dy = y2 - y1, s = dy > 0 ? 1 : -1, a6 = 6.5 * z, C = RDM ? '#44433f' : '#3730aa';
    if (lft) {   // 새 디자인: 할 일 줄이 카드 폭을 꽉 채워 오른쪽 바깥에 그리면 카드가 잘랐음(수주 196, 검사 F374) → 체크 칸 왼쪽 빈 틈으로 내려가 받는 줄 체크 칸을 가리킴
      a6 = 5 * z; var ol = 3.2 * z, r1 = Math.max(0, Math.min(3.5 * z, Math.abs(dy) / 2, Math.min(x1, x2) - ol));
      p = 'M' + P(x1) + ' ' + P(y1) + ' H' + P(ol + r1) + ' Q' + P(ol) + ' ' + P(y1) + ' ' + P(ol) + ' ' + P(y1 + r1 * s) + ' V' + P(y2 - r1 * s) + ' Q' + P(ol) + ' ' + P(y2) + ' ' + P(ol + r1) + ' ' + P(y2) + ' H' + P(x2 - a6 + 1 * z);
      hd = 'M' + P(x2) + ' ' + P(y2) + ' L' + P(x2 - a6) + ' ' + P(y2 - a6 * .7) + ' L' + P(x2 - a6) + ' ' + P(y2 + a6 * .7) + ' Z';
    } else if (e.same) {
      var out = Math.max(x1, x2) + 11 * z, xs = x2 + 6 * z, r0 = Math.max(0, Math.min(5 * z, Math.abs(dy) / 2, out - Math.max(x1, xs) - 1));
      p = 'M' + P(x1) + ' ' + P(y1) + ' H' + P(out - r0) + ' Q' + P(out) + ' ' + P(y1) + ' ' + P(out) + ' ' + P(y1 + r0 * s) + ' V' + P(y2 - r0 * s) + ' Q' + P(out) + ' ' + P(y2) + ' ' + P(out - r0) + ' ' + P(y2) + ' H' + P(xs);
      hd = 'M' + P(x2) + ' ' + P(y2) + ' L' + P(x2 + a6) + ' ' + P(y2 - a6 * .6) + ' L' + P(x2 + a6) + ' ' + P(y2 + a6 * .6) + ' Z';
    } else {
      var m = (x1 + x2) / 2 + d * 1.5 * z, xe = x2 - 6 * z * d, r = Math.max(0, Math.min(5 * z, Math.abs(m - x1) - 1, Math.abs(xe - m), Math.abs(dy) / 2));
      if (Math.abs(dy) < 2 || Math.abs(xe - x1) < 4) p = 'M' + P(x1) + ' ' + P(y1) + ' L' + P(xe) + ' ' + P(y2);
      else p = 'M' + P(x1) + ' ' + P(y1) + ' H' + P(m - r * d) + ' Q' + P(m) + ' ' + P(y1) + ' ' + P(m) + ' ' + P(y1 + r * s) + ' V' + P(y2 - r * s) + ' Q' + P(m) + ' ' + P(y2) + ' ' + P(m + r * d) + ' ' + P(y2) + ' H' + P(xe);
      hd = 'M' + P(x2) + ' ' + P(y2) + ' L' + P(x2 - a6 * d) + ' ' + P(y2 - a6 * .6) + ' L' + P(x2 - a6 * d) + ' ' + P(y2 + a6 * .6) + ' Z';
    }
    var sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.setAttribute('class', 'sjar'); sv.setAttribute('aria-hidden', 'true'); sv.setAttribute('data-from', e.pid); sv.setAttribute('data-to', e.id);
    sv.innerHTML = '<path d="' + p + '" fill="none" stroke="' + C + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/><circle cx="' + P(x1) + '" cy="' + P(y1) + '" r="2.2" fill="' + C + '" opacity=".85"/><path d="' + hd + '" fill="' + C + '" opacity=".85"/>';
    e.box.appendChild(sv);
  });
}

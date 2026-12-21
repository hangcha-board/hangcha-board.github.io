/* ───────── 수주 138 (12/21 사용자 "답답하네. 리스트를 위로 올려보자" → 시안 1 "두 줄 탭" 채택) ─────────
 * 왼쪽 목록 자리를 없애고 판 위에 두 줄:
 *   1줄 = [목록] · 전체 · 업체 탭(번호 · 이름 · 남은 수) · + 업체 추가하기 · (오른쪽) 간단 버전 n · 삭제한 것 n
 *   2줄 = 고른 업체의 P\u004f 묶음 [번호 · CHI/SCR · P\u004f No. | 1항차 · 2항차 …] (항차 하나면 모델 요약)
 * 고른 것(사용자 "(업체) 위에서 선택했는데 그 하위도 색깔 똑같이 진하게" · "선택 안 된 업체랑 색깔 같으면 구분이 되겠냐"):
 *   고른 업체 탭 + 2줄 전체 = 같은 진한 남색 한 덩어리(탭 아래 모서리가 2줄로 이어짐). 안 고른 업체 = 회색 바탕 위 글자만.
 *   2줄 안에서 고른 P\u004f · 항차 = 흰 면 + 남색 글.
 * 예전 왼쪽 목록의 관리 기능(간단 버전 목록 · 삭제한 것 되살리기 · 순서 끌기 · 두 번 눌러 이름 바꾸기 · 방향키 · Delete)은 [목록] 단추(Ctrl+\)로 뜨는 겹친 목록에 그대로.
 * 탭 · P\u004f · 항차 우클릭 = 예전 목록 우클릭 메뉴와 같음(40-board.js blkTarget). 원래 앱(!SJ)은 예전 그대로 */
function tnOn() { return TNAV && ui.tab === 'board'; }
function tnPos(co) { return apTops(co, false).filter(function (c) { return !isMini(c) && !c.del; }); }
function tnLots(c) { return lotsOfOrder(c).filter(function (l) { return !l.closed && !l.del; }); }
function tnN(co) { return openTree(casesOf(co.id, false).filter(function (c) { return !inMini(c); })).all; }
function tnSum(c) { var m = /class="rlmd" title="([^"]*)"/.exec(sjRailPo(c)); return m ? m[1] : ''; }   // 이미 esc 된 글
function tnPoLab(c) { var n = sjPoNum(c); return rfqIs(c) ? '<b class="tnrfq">RFQ</b>' : n ? '<b>' + esc(n) + '</b>' : '<b class="tnneed">P\u004f No. 확인 필요</b>'; }
function tnSelOf() { var sl = ui.sel && IX.cs[ui.sel]; return sl && isLot(sl) ? sl.id : ui.only && IX.cs[ui.only] && isLot(IX.cs[ui.only]) ? ui.only : ''; }
function tnCoBtn(co, ci) {
  var on = !ui.miniView && ui.co === co.id;
  return '<button type="button" class="tnco' + (on ? ' on' : '') + '" data-a="goCo" data-id="' + co.id + '" title="' + esc(co.name) + ' (우클릭 = + P\u004f 추가하기 · 이름 바꾸기 · 삭제하기)">' + urgDot(urgOfCo(co), 'tnud') + '<span class="tnci">' + (ci + 1) + '.</span><span class="tx">' + esc(co.name) + '</span>' + railNum(tnN(co)) + '</button>';
}
/* 수주 141 (12/21 사용자 "너무 실망스러운데?" · "업체명 항차명 po명" · "모두 같은 색으로 하는 …"): 2줄 = 단계마다 다른 색 · 앞에 작은 이름표
 *   업체 = 남색(1줄 고른 탭과 같은 색) · P\u004f = 파랑 · 항차 = 청록. 안 고른 것 = 흰 칸 + 그 색 테 · 글, 고른 것 = 그 색으로 꽉 채움 + 흰 글 */
function tnGroup(c, i, lotOn) {
  var L = tnLots(c), poOn = ui.only === c.id && !lotOn, has = poOn || L.some(function (l) { return l.id === lotOn; });
  return '<span class="tng' + (has ? ' has' : '') + '"><button type="button" class="tnpo' + (poOn ? ' on' : '') + '" data-a="goCase" data-id="' + c.id + '" title="' + esc(caseTitle(c)) + ' (이 P\u004f만 보기)">' + urgDot(urgOfCase(c), 'tnud') + '<span class="tncap">P\u004f ' + (i + 1) + '</span>' + sjRailKinds(c) + tnPoLab(c) + (L.length > 1 ? '' : '<span class="tnsm">' + tnSum(c) + '</span>') + '</button>' +
    (L.length > 1 ? '<span class="tnarr" aria-hidden="true">›</span>' + L.map(function (l) { return '<button type="button" class="tnlot' + (l.id === lotOn ? ' on' : '') + '" data-a="goCase" data-id="' + l.id + '" title="' + esc(caseTitle(l)) + '"><span class="tncap">' + esc(sjRailLot(l)) + '</span>' + esc(sjRailName(l)) + '</button>'; }).join('') : '') + '</span>';
}
function tnCoAll(co, n) { return '<button type="button" class="tncoall' + (ui.only ? '' : ' on') + '" data-a="goCo" data-id="' + co.id + '" title="' + esc(co.name) + ' P\u004f 전부 보기"><span class="tncap">업체</span><b>' + esc(co.name) + '</b><span class="tnsm">P\u004f ' + n + '개 전체</span></button>'; }
function tnHtml(cos) {
  var all = !ui.co && !ui.miniView, M = miniAll(), t = trashRoots().length, lotOn = tnSelOf();
  var h = '<nav class="tn' + (ui.miniView ? ' mini' : all ? ' all' : '') + '" aria-label="업체 · P\u004f · \ud56d\ucc28"><div class="tnr1">' +
    '<button type="button" class="tnlist' + (ui.tnList ? ' on' : '') + '" data-a="railTog" aria-expanded="' + !!ui.tnList + '" title="목록 (Ctrl+\\) — 간단 버전 · 삭제한 것 · 순서 끌기 · 이름 바꾸기">' + ICO_RAIL + '<span>목록</span></button>' +
    '<button type="button" class="tnco tnall' + (all ? ' on' : '') + '" data-a="goCo" data-id="">' + ICO_ALL + '<span class="tx">전체</span></button>' +
    cos.map(function (co, ci) { return tnCoBtn(co, ci); }).join('') +
    (ui.coAdd && !ui.tnList ? coAddHtml() : '<button type="button" class="tnadd" data-a="coAddOpen">+ 업체 추가하기</button>') + '<span class="tnfl"></span>' +
    '<button type="button" class="tnco tnmini' + (ui.miniView ? ' on' : '') + '" data-a="goMini" title="간단 버전 P\u004f를 작은 카드로 모아 보기">간단 버전' + railNum(M.length ? miniOpenN(M) : 0) + '</button>' +
    (t ? '<button type="button" class="tnu" data-a="tnTrash" title="지운 업체 · P\u004f · \ud56d\ucc28 (7일 보관, 되살리기)">삭제한 것 <b>' + t + '</b></button>' : '') + '</div>';
  var body = '';
  if (ui.miniView) body = M.map(function (c, i) { var co = IX.company[c.companyId]; return '<span class="tng"><button type="button" class="tnpo" data-a="goCase" data-id="' + c.id + '" title="' + esc(caseTitle(c)) + '"><span class="tncap">' + (i + 1) + '</span><b>' + esc(c.name) + '</b>' + (co ? '<span class="tnsm">' + esc(co.name) + '</span>' : '') + '</button></span>'; }).join('') || '<span class="tnem">간단 버전 카드가 없어</span>';
  else if (ui.co && IX.company[ui.co]) { var P = tnPos(IX.company[ui.co]); body = tnCoAll(IX.company[ui.co], P.length) + (P.map(function (c, i) { return tnGroup(c, i, lotOn); }).join('') || '<span class="tnem">P\u004f 없음 · 업체 탭 우클릭 → + P\u004f 추가하기</span>'); }
  return h + (body ? '<div class="tnr2">' + body + '</div>' : '') + (ui.tnList ? railHtml0(cos).replace('<nav class="rail"', '<div class="rail tnpop"').replace(/<\/nav>$/, '</div>') : '') + '</nav>';
}
/* 겹친 목록(예전 왼쪽 목록 그대로): [목록] · Ctrl+\ 로 열고 닫음. 밖을 누르거나 Esc · 업체 · P\u004f · \ud56d\ucc28를 고르면 닫힘 */
function tnListSet(on) { ui.tnList = !!on; if (!on) ui.railEdit = null; render(); }
ACT.tnTrash = function (el, e) { if (e) e.stopPropagation(); ui.trashOpen = true; ui.tnList = true; render(); var r = document.querySelector('.rail .rtrash'); if (r) r.scrollIntoView({ block: 'nearest' }); };
if (TNAV) {
  document.addEventListener('click', function (e) {
    if (!ui.tnList || !e.target.closest) return;
    var rl = e.target.closest('.tn .rail');
    if (rl) { if (e.target.closest('.ri[data-a="goCo"], .ri[data-a="goCase"], .ri[data-a="goMini"]') && !e.target.closest('.redit')) setTimeout(function () { if (ui.tnList) tnListSet(false); }, 0); return; }
    if (e.target.closest('.tnlist, [data-a="tnTrash"], .pop, .menu, .modal, .dlg, .ctx')) return;
    tnListSet(false);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ui.tnList && !ui.modal && !ui.pop && !ui.railEdit && !(e.target.closest && e.target.closest('input,textarea'))) { e.preventDefault(); tnListSet(false); } }, true);
}

/* ───────── 간단히 보기 (사용자 12/18 손그림: "항차가 얼추 끝나고 간단한 일만 남은 건 자세한 정보 없이, 모니터 한 행에 4개씩 모듈, 밑으로 쭉쭉") ─────────
 * PO마다 c.mini = 1 이면 판의 큰 카드 대신 작은 카드(.mcard)로: 머리 = PO 이름 + 업체 딱지, 몸 = 남은 할 일 번호 목록(1 · 2 · 3), 끝에 쓰는 줄.
 * 사람이 직접 정함(우클릭 "간단히 보기" / "자세히 보기로"). 자동으로 옮기지 않음. 두 앱 다(신규 수주는 카드 몸 = 관리표 할 일 목록 sjMiniList).
 * 줄은 판과 같은 함수(lineHtml) · 같은 칸 묶음(.cell data-side) = 체크 · Enter 다음 칸 · 방향키 · F2 · Delete · 끌기(반투명 + 밀려남) · 우클릭 하위 항목 · 꼬리 단추가 그대로.
 * 칸: 내 차례 줄이 먼저(이름표 없음), 내부 · 고객 회신 대기 줄은 작은 이름표 밑에. 그 PO의 항차(1차 · 2차) 줄은 항차 이름 밑에 이어서. 번호는 카드 안에서 이어짐(하위 항목은 번호 없이 └).
 * 화면: 전체 = 업체별 큰 카드들 아래에 "간단히 보기" 격자(모든 업체), 업체 안 = 그 업체 것만, 왼쪽 목록 "간단히 보기" = 격자만(한 화면 가득).
 * 카드 머리 이름을 누르면 그 PO를 원래 자세한 판으로(왼쪽 목록에서 PO를 누른 것과 같음). 카드 빈 자리 · 머리를 잡고 끌면 같은 업체 안에서 순서 바꾸기 */
function isMini(c) { return !!c && !c.del && !isLot(c) && !!c.mini && !c.closed; }
function inMini(c) { if (!c) return false; var o = isLot(c) ? parentOf(c) : c; return isMini(o); }
function minisOf(coId) { return casesOf(coId, false).filter(isMini); }
function miniAll() { var out = []; companies().forEach(function (co) { out = out.concat(minisOf(co.id)); }); return out; }
function miniOpenN(list) { var n = 0; list.forEach(function (c) { n += openTree([c].concat(lotsOfOrder(c).filter(function (l) { return !l.closed; }))).all; }); return n; }
var ICO_MINI = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.8" width="11" height="2.3" rx="1.1"/><rect x="2.5" y="6.85" width="11" height="2.3" rx="1.1"/><rect x="2.5" y="10.9" width="6.5" height="2.3" rx="1.1"/></svg>';
var MINI_COLS = [['me', 'me', '', ''], ['in', 'wait', 'in', '내부 회신 대기'], ['cu', 'wait', 'cu', '고객 회신 대기']];

/* 한 PO(또는 항차)의 줄: 칸마다 하나의 .cell. 체크한 줄은 그 자리, '끝'으로 치운 줄(ended)은 안 보임 */
function miniLinesHtml(g, no) {
  var ci = caseItems(g.id), open = { 'in': ci.inn, me: ci.me, cu: ci.cu }, doneBy = { 'in': ci.inDone, me: ci.meDone, cu: ci.cuDone };
  var shown = [], S = {};
  MINI_COLS.forEach(function (d) { var k = d[0]; shown = shown.concat(sortItems(open[k].concat(doneBy[k].filter(function (x) { return !x.ended; })))); });
  shown.forEach(function (x) { S[x.id] = x; });
  var up = {}, nested = {};
  shown.forEach(function (x) { var p = parentOf2(x); if (p && S[p.id]) { up[x.id] = p; if (colKey(p) === colKey(x)) nested[x.id] = 1; } });
  var h = '', live = !g.closed;
  var num = function (html) { no.n++; return html.replace('<input type="checkbox"', '<span class="mno" aria-hidden="true">' + no.n + '</span><input type="checkbox"'); };
  var tree = function (x, d) {
    var tie = !d && up[x.id] && !nested[x.id] ? up[x.id] : null, t = lineHtml(x, 'board', { d: d, tie: tie });
    if (!d && !tie) t = num(t);
    shown.forEach(function (y) { if (nested[y.id] && up[y.id].id === x.id) t += tree(y, d + 1); });
    if (ui.add && ui.add.parent === x.id && ui.add.caseId === g.id) t += subAddHtml(d + 1);
    return t;
  };
  MINI_COLS.forEach(function (d) {
    var col = d[0], side = d[1], units = shown.filter(function (x) { return colKey(x) === col && !nested[x.id]; });
    var adding = live && ui.add && !ui.add.parent && ui.add.caseId === g.id && ui.add.side === side && (side === 'me' || (ui.add.who === 'in' ? 'in' : 'cu') === col);
    if (!units.length && !adding) return;
    h += '<div class="cell mcell c-' + col + '" data-side="' + side + '" data-who="' + d[2] + '" data-id="' + g.id + '"' + (d[3] ? ' data-cap="' + d[3] + '"' : '') + '>';
    units.forEach(function (u) { h += '<div class="lu">' + tree(u, 0) + '</div>'; });
    if (adding) h += '<div class="qrow adding">' + addBoxHtml() + '</div>';
    h += '</div>';
  });
  return h;
}
function sjMiniList(c) {
  var R = apUnits(c, false), live = !c.closed, s = R.U.map(function (u) { return apUnitHtml(u, live, R); }).join('');
  var h = '<div class="apl mapl" data-case="' + c.id + '">' + (s ? '<div class="apcol" data-xcol="a1">' + s + '</div>' : '');
  if (live) h += '<div class="apqw" data-xcol="ah"><span class="apnum q" aria-hidden="true">' + (R.n + 1) + '</span><textarea rows="1" class="qline autoh apq" data-a="noop" data-fk="apq-' + c.id + '" data-case="' + c.id + '" data-e="apAdd" data-nl="1" placeholder="여기에 입력하세요" aria-label="할 일 쓰기"></textarea>' + tplBtnHtml(c, 'apq-' + c.id) + '</div>';
  return h + '</div>';
}
function miniLotName(l) { return esc(l.name || '항차') + (l.model ? ' · ' + esc(l.model) : ''); }
function miniCardHtml(c) {
  var co = IX.company[c.companyId], lots = lotsOfOrder(c).filter(function (l) { return !l.closed; }), no = { n: 0 }, body = '';
  if (SJ) body = sjMiniList(c);   // 신규 수주: 관리표의 할 일 목록 그대로(번호 · PIC · 시점 · 위아래 행 추가 · 끌기), 한 단으로
  else {
    [c].concat(lots).forEach(function (g) { var x = miniLinesHtml(g, no); if (g !== c && x) body += '<div class="mlot" data-id="' + g.id + '">' + miniLotName(g) + '</div>'; body += x; });
    if (!body) body = '<div class="mnone">남은 할 일 없음</div>';
  }
  var nm = ui.editCase === c.id ? '<textarea rows="1" class="inp cedit autoh mnmin" data-fk="cedit" data-c="caseRename" data-e="mtNameDone" data-case="' + c.id + '" placeholder="PO 번호를 쓰고 Enter" aria-label="PO 이름">' + esc(c.name) + '</textarea>'
    : '<button type="button" class="mnm" data-a="goCase" data-id="' + c.id + '" title="' + esc(caseTitle(c)) + ' · 누르면 자세히 보기">' + esc(c.name || '이름 없음') + '</button>';
  return '<div class="mcard' + (ui.miniHi === c.id ? ' mhi' : '') + '" data-id="' + c.id + '" data-co="' + c.companyId + '">' +
    '<div class="mhd">' + nm + urgDot(urgOfCase(c), 'nmd', 'case', c.id) + (co ? '<button type="button" class="mco" data-a="coMoveOpen" data-id="' + c.id + '" title="업체: ' + esc(co.name) + ' · 누르면 업체 바꾸기">' + esc(co.name) + '</button>' : '') +
    (TOUCH || SJ ? '' : '<button type="button" class="xdel" data-a="caseDelQuick" data-id="' + c.id + '" title="삭제하기 (Ctrl+Z로 되돌리기 · 삭제한 것에 7일 보관)" aria-label="삭제하기">' + ICO.x + '</button>') + '</div>' +
    '<div class="mkbody">' + body + '</div>' +
    (SJ || ui.linkFrom ? '' : '<div class="mq"><textarea rows="1" class="qline autoh" data-a="noop" data-fk="mq-' + c.id + '" data-case="' + c.id + '" data-side="me" data-who="" data-e="qlineSave" data-nl="1" placeholder="여기에 입력하세요" aria-label="' + esc(c.name) + ' 할 일 쓰기"></textarea>' + tplBtnHtml(c, 'mq-' + c.id) + '</div>') +
    '</div>';
}
/* 격자 + 끝에 "+ 새 항목 추가하기".
 * 12/18 사용자 "왜 회사가 intel로 들어가냐?": 새 카드는 언제나 업체를 직접 고름(업체 안 화면 · 업체가 하나뿐이어도 자동으로 안 넣음).
 * 고르는 줄 = 있는 업체 단추 + "새 업체 이름 쓰고 Enter"(없으면 그 이름으로 업체를 만듦). 격자(g)와 왼쪽 목록(r)이 같은 모양 */
/* 12/18 사용자 그림: "어느 업체에?"에 Intel이 두 번 = 이름이 같은 업체가 둘. 이름이 같으면 단추마다 ① ② + PO 수를 붙여 구분(어느 쪽인지 마우스 올리면 정식 이름).
 * 업체를 합치거나 지우진 않음(사용자 자료). 새 업체 이름 칸은 띄어쓰기 · 대소문자만 다른 이름이면 새로 안 만들고 있는 업체로 */
function coNorm(n) { return String(n || '').replace(/\s+/g, ' ').trim().toLowerCase(); }
function coPickLabel(co) {
  var same = companies().filter(function (x) { return coNorm(x.name) === coNorm(co.name); });
  if (same.length < 2) return esc(co.name);
  var k = same.indexOf(co), n = casesOf(co.id).concat(casesOf(co.id, true)).filter(function (c) { return !isLot(c); }).length;
  return esc(co.name) + '<span class="mnk">' + ('①②③④⑤⑥⑦⑧⑨'.charAt(k) || '#' + (k + 1)) + ' · PO ' + n + '개</span>';
}
function coPickTitle(co) { return esc((co.full || co.name) + ' (' + (casesOf(co.id).concat(casesOf(co.id, true)).filter(function (c) { return !isLot(c); }).length) + ')'); }
function miniPickHtml(where) {
  return '<div class="mpick" data-w="' + where + '"><span class="mnewq">어느 업체에?</span>' + companies().map(function (co) { return '<button type="button" class="mnewco" data-a="miniNew" data-co="' + co.id + '" title="' + coPickTitle(co) + '">' + coPickLabel(co) + '</button>'; }).join('') +
    '<input type="text" class="inp mnewin" data-fk="mnewin" data-e="miniNewCo" placeholder="새 업체 이름 쓰고 Enter" aria-label="새 업체 이름" autocomplete="off" spellcheck="false">' +
    '<button type="button" class="mnewx" data-a="miniPickOff">취소</button></div>';
}
function miniGridHtml(list, coId, title) {
  var h = '<section class="mgw" data-mco="' + (coId || '') + '">' + (title ? '<div class="mgh"><h3>' + title + '</h3><span class="mgn">' + list.length + '</span></div>' : '');
  h += '<div class="mgrid">' + list.map(miniCardHtml).join('') + '</div>';
  h += '<div class="mnew">' + (ui.miniPick === 'g' ? miniPickHtml('g') : '<button type="button" class="mnewb" data-a="miniNew" data-co=""><span class="mplus" aria-hidden="true">' + ICO.plus + '</span>새 항목 추가하기</button>') + '</div>';
  return h + '</section>';
}
/* 카드 만들기: 업체가 정해졌을 때만. 목록(r)에서 만들면 목록 그 자리에서 이름, 격자(g)면 카드 머리에서 이름. 이름을 비운 채 나가면 안 만듦 */
function miniMake(coId, where) {
  var x = addTopCase(coId, 'voy', ''); x.mini = 1; touch('cases', x); ui.newCase = x.id;
  if (where === 'r') { ui.railEdit = { k: 'case', id: x.id }; ui.focus = 'rin'; } else { ui.editCase = x.id; ui.focus = 'cedit'; }
  return x;
}
function miniAfter(where) { var inp = document.querySelector(where === 'r' ? '.rail .rin' : '[data-fk="cedit"]'); if (inp && inp.scrollIntoView) inp.scrollIntoView({ block: 'nearest' }); }
ACT.miniNew = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var coId = el.getAttribute('data-co') || '', pk = el.closest && el.closest('.mpick'), where = pk ? pk.getAttribute('data-w') : el.closest && el.closest('.rail') ? 'r' : 'g';
  closeFloat(); ui.editItem = ''; ui.editCase = '';
  if (where === 'r') { var o = lsGet('hc_railsec', null) || {}; if (o.mini) { delete o.mini; lsSet('hc_railsec', o); } }   // 목록 간단 버전이 접혀 있으면 펴서 보이게
  if (!IX.company[coId]) { ui.miniPick = where; render(); if (where === 'r') { var mp = document.querySelector('.rail .mpick'); if (mp && mp.scrollIntoView) mp.scrollIntoView({ block: 'nearest' }); } return; }   // 수주 185: 이 구역이 목록 맨 아래라 업체가 많으면 고르는 칸이 화면 밑에 열렸음
  ui.miniPick = 0;
  change(function () { miniMake(coId, where); }, '카드를 만들었어 · ' + IX.company[coId].name);
  miniAfter(where);
};
ENT.miniNewCo = function (el) {
  var name = keepLine(el.value).trim(), pk = el.closest('.mpick'), where = pk ? pk.getAttribute('data-w') : 'g'; if (!name) return;
  var ex = companies().filter(function (x) { return coNorm(x.name) === coNorm(name); })[0], last = companies().reduce(function (a, x) { return Math.max(a, x.order || 0); }, 0);
  ui.miniPick = 0; ui.editItem = ''; ui.editCase = '';
  change(function () { var co = ex || put('companies', { id: uid(), name: name, full: '', contact: '', order: last + 1, domains: '' }); miniMake(co.id, where); }, ex ? '카드를 만들었어 · ' + ex.name : '새 업체 ' + name + '에 카드를 만들었어');
  miniAfter(where);
};
ACT.miniPickOff = function (el, e) { if (e) e.stopPropagation(); ui.miniPick = 0; render(); };
/* 업체 바꾸기(우클릭 메뉴 · 간단 카드의 업체 딱지): PO와 그 항차가 통째로 고른 업체 맨 아래로. 줄 · 기록은 PO에 붙은 채 */
function coMoveHtml(p) {
  var c = IX.cs[p.id]; if (!c || isLot(c)) return '';
  if (!p.mv) return '<button data-a="coMoveShow">업체 바꾸기</button>';
  return '<div class="psub pmv"><span class="psl">어느 업체로?</span><span class="pseg pwrap">' + companies().map(function (co) { return '<button type="button" data-a="caseCoMove" data-co="' + co.id + '"' + (co.id === c.companyId ? ' class="on" aria-pressed="true"' : '') + ' title="' + coPickTitle(co) + '">' + coPickLabel(co) + '</button>'; }).join('') + '</span></div>';
}
ACT.coMoveShow = function (el, e) { if (e) e.stopPropagation(); if (ui.pop) { ui.pop.mv = 1; render(); } };
ACT.coMoveOpen = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var c = IX.cs[el.getAttribute('data-id')]; if (!c) return; var r = el.getBoundingClientRect(), z = window.ZM || 1;
  closeFloat(); ui.pop = { type: 'blk', k: 'case', id: c.id, rail: 0, mv: 1, x: Math.max(8, Math.min(r.left / z, winW() / z - 280)), y: r.bottom / z + 4 }; render();
};
ACT.caseCoMove = function (el, e) {
  if (e) e.stopPropagation();
  var p = ui.pop, c = p && IX.cs[p.id], to = IX.company[el.getAttribute('data-co')]; ui.pop = null;
  if (!c || !to || c.companyId === to.id) { render(); return; }
  var from = IX.company[c.companyId], max = 0; doc.cases.forEach(function (x) { if (x.companyId === to.id && !x.del && (x.order || 0) > max) max = x.order; });
  change(function () {
    [c].concat(lotsOfOrder(c)).forEach(function (x) { x.companyId = to.id; touch('cases', x); }); c.order = max + 1; touch('cases', c);
    if (ui.co && ui.co === (from && from.id)) { if (ui.only === c.id) { ui.co = to.id; } }
    if (ui.coFold) delete ui.coFold[to.id];
  }, '업체를 바꿨어: ' + (c.name || '이름 없음') + ' → ' + to.name + ' (Ctrl+Z로 되돌리기)');
};
/* 우클릭 메뉴: 간단히 보기 ↔ 자세히 보기 */
ACT.miniSet = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')], v = el.getAttribute('data-v') === '1' ? 1 : 0; ui.pop = null;
  if (!c || isLot(c) || !!c.mini === !!v) { render(); return; }
  change(function () { if (v) c.mini = 1; else delete c.mini; touch('cases', c); if (!v && ui.miniView) { ui.miniView = 0; ui.co = c.companyId; ui.only = c.id; ui.sel = c.id; } }, v ? '간단히 보기로 옮겼어: ' + c.name : '자세히 보기로 되돌렸어: ' + c.name);
};
function miniMenuBtn(c) {
  if (!c || isLot(c) || c.closed) return '';
  return c.mini ? '<button data-a="miniSet" data-id="' + c.id + '" data-v="0">자세히 보기로 되돌리기</button>' : '<button data-a="miniSet" data-id="' + c.id + '" data-v="1">간단히 보기 (작은 카드로)</button>';
}
/* 왼쪽 목록(12/18 사용자 "리스트 제일 위쪽에 간단 버전 목록, 본 버전 목록 두 섹션으로 나누고 둘 다 접을 수 있게"):
 * 12/23 사용자 "제일 아래로 내려줘" → 차례는 전체 → 본 버전 목록 → 간단 버전 목록 → 삭제한 것 (가운데 화면도 업체 표 아래에 작은 카드).
 * 간단 버전 목록 = "카드로 모아 보기"(격자 화면) + 그 밑에 간단히 보기 PO들(업체 딱지), 본 버전 목록 = 원래 업체 폴더 트리(간단 버전 PO는 빠짐). 접힘은 이 기기에 기억 */
ACT.goMini = function (el, e) {
  if (e) e.stopPropagation();
  closeFloat(); ui.miniView = 1; ui.miniPick = 0; ui.co = ''; ui.only = ''; ui.sel = ''; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = '';
  try { history.pushState({ hcCo: '', hcMini: 1 }, ''); } catch (x) {}
  render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};
function railSecOff(k) { var o = lsGet('hc_railsec', null); return !!(o && o[k]); }
var ICO_SEC = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>';
function railSecHead(k, label, cnt) {
  var off = railSecOff(k);
  return '<button type="button" class="rsech' + (off ? ' off' : '') + '" data-a="railSec" data-k="' + k + '" aria-expanded="' + !off + '" title="' + label + (off ? ' 펼치기' : ' 접기') + '">' + ICO_SEC + '<span class="tx">' + label + '</span>' + (k === 'mini' ? railMiniPlus() : SJ && k === 'main' ? '<span class="rcoadd" data-a="coAddOpen" role="button" title="새 업체 만들기">+ 업체 추가<i class="rx">하기</i></span>' : '') + '<span class="rsecn">' + cnt + '</span></button>';
}
/* 12/18 사용자 "이거 왜 + 안뜨냐고": 간단 버전 목록도 본 버전(업체 줄 +)과 같게.
 * 머리 · "카드로 모아 보기" 줄 + = 새 카드(늘 업체를 고름: 있는 업체 단추 또는 새 업체 이름) → 목록 그 자리에서 이름 쓰기(비운 채 나가면 안 만듦).
 * 카드 줄 +는 없앰(사용자 12/18 "이거 여기 +는 없애라", ACT.railMiniItem은 남겨 둠). 맨 아래 "+ 새 카드"는 늘 보임(폰 포함) */
function railMiniPlus() { return TOUCH || SJ ? '' : '<span class="radd" data-a="miniNew" data-co="" role="button" title="새 간단 카드 만들기 (업체를 고름)" aria-label="새 간단 카드 만들기">' + ICO.plus + '</span>'; }
ACT.railMiniItem = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var c = IX.cs[el.getAttribute('data-id')]; if (!c) return;
  /* 12/18 사용자 "+ 눌러도 뭐 안늘어나?": 커서만 옮기면 티가 안 남 → 그 카드에 번호 붙은 새 줄이 열린 게 보이게(카드 반짝 + 쓰는 동안 파란 테 · 쓰는 줄 = 흰 칸 + 진한 번호). 아래 알림(toast)은 사용자 규칙으로 안 띄움 */
  if (c.closed) { ACT.goMini(el); return; }
  ui.miniPick = 0; ui.miniHi = c.id; ui.focus = (SJ ? 'apq-' : 'mq-') + c.id;
  ACT.goMini(el);
  var t = document.querySelector('.bd .mcard[data-id="' + c.id + '"] [data-fk="' + (SJ ? 'apq-' : 'mq-') + c.id + '"]');
  if (t) { if (document.activeElement !== t) t.focus({ preventScroll: true }); if (t.scrollIntoView) t.scrollIntoView({ block: 'center' }); }
  clearTimeout(ACT.railMiniItem.tm); ACT.railMiniItem.tm = setTimeout(function () { ui.miniHi = ''; var k = document.querySelector('.bd .mcard.mhi'); if (k) k.classList.remove('mhi'); }, 1600);
};
ACT.railSec = function (el, e) {
  if (e) e.stopPropagation();
  var k = el.getAttribute('data-k'), o = lsGet('hc_railsec', null) || {};
  if (o[k]) delete o[k]; else o[k] = 1;
  lsSet('hc_railsec', o); window.__flip = true; render();
};
function miniRailHtml() {
  var L = miniAll(), off = railSecOff('mini');
  var h = '<section class="rsec rs-mini" data-k="mini">' + railSecHead('mini', '간단 버전 목록', L.length + '개') + '<div class="rsecb' + (off ? ' off' : '') + '" data-k="mini">' +
    '<button type="button" class="ri rall rmini' + (ui.miniView ? ' on' : '') + '" data-a="goMini" data-id="" title="간단 버전 PO를 작은 카드로 모아 보기"><span class="rbadge rb0">' + ICO_MINI + '</span><span class="tx">카드로 모아 보기</span>' + railMiniPlus() + (L.length ? railNum(miniOpenN(L)) : '') + '</button>';
  if (L.length) h += '<div class="rkids d1 rminis">' + L.map(function (c) {
    var co = IX.company[c.companyId], on = !ui.miniView && ui.co === c.companyId && ui.only === c.id;
    return '<div class="rk">' + (railEd('case', c.id) ? '<div class="ri k redit"><i class="rdot" aria-hidden="true"></i>' + rinHtml('case', c.id, c.name) + '</div>' :
      '<button type="button" class="ri k' + (on ? ' cur' : '') + '" data-a="goCase" data-id="' + c.id + '" title="' + esc(caseTitle(c)) + ' (두 번 누르면 이름 바꾸기 · Delete = 삭제)">' + (urgDot(urgOfCase(c), 'rdot', TOUCH ? '' : 'case', c.id) || '<i class="rdot" aria-hidden="true"></i>') +
      '<span class="tx"><span class="rmn">' + esc(c.name) + '</span>' + (co ? '<span class="rmco">' + esc(co.name) + '</span>' : '') + '</span>' + railNum(miniOpenN([c])) + '</button>') + '</div>';
  }).join('') + '</div>';
  h += ui.miniPick === 'r' ? miniPickHtml('r') : '<button type="button" class="rmnew" data-a="miniNew" data-co="" title="새 간단 카드 만들기 (업체를 고름)">' + ICO.plus + '새 카드</button>';
  return h + '</div></section>';
}

/* ───────── 카드 끌기: 같은 업체 카드 사이에서만. 잡은 카드는 반투명하게 손을 따라오고, 다른 카드가 밀려나며 자리가 열림 ───────── */
var mdg = null;
function mdgStop() {
  if (!mdg) return;
  if (mdg.el) mdg.el.classList.remove('dsrc');
  var g = document.getElementById('dghost'); if (g) g.remove();
  document.documentElement.classList.remove('dragging'); mdg = null;
}
document.addEventListener('mousedown', function (e) {
  if (TOUCH || e.button !== 0 || ui.linkFrom || ui.editItem || ui.editCase || !e.target.closest) return;
  var card = e.target.closest('.bd .mcard[data-id]'); if (!card || (SJ && !card.classList.contains('tcard'))) return;   // 수주 앱은 모듈 틀 카드만 끌어서 순서
  if (e.target.closest('.ln,.mq,.qrow,.apqw,.apdp,.apwh,textarea,input,select,a,.xdel,.ud')) return;   // 줄은 줄 끌기, 입력줄 · 지우기 · 급한 점은 그대로
  mdg = { el: card, id: card.getAttribute('data-id'), co: card.getAttribute('data-co'), grid: card.parentNode, x: e.clientX, y: e.clientY, on: false };
});
function mdgFlip(grid, fn) {   // 자리 바꿀 때 다른 카드가 스르륵 밀려남
  var cs = [].slice.call(grid.children), r0 = new Map(); cs.forEach(function (x) { r0.set(x, x.getBoundingClientRect()); });
  fn();
  var z = window.ZM || 1;
  cs.forEach(function (x) {
    if (x === mdg.el) return;
    var a = r0.get(x), b = x.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top; if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
    x.style.transition = 'none'; x.style.transform = 'translate(' + dx / z + 'px,' + dy / z + 'px)'; void x.offsetWidth;
    x.style.transition = 'transform .18s cubic-bezier(.2,.7,.2,1)'; x.style.transform = '';
    setTimeout(function () { x.style.transition = ''; }, 220);
  });
}
document.addEventListener('mousemove', function (e) {
  if (!mdg) return;
  if (!(e.buttons & 1)) { mdgStop(); render(); return; }
  var z = window.ZM || 1;
  if (!mdg.on) {
    if (Math.abs(e.clientX - mdg.x) + Math.abs(e.clientY - mdg.y) < 5) return;
    mdg.on = true; document.documentElement.classList.add('dragging');
    try { window.getSelection().removeAllRanges(); } catch (x) {}
    var r = mdg.el.getBoundingClientRect(), gh = dgEl('dghost', 'dghost2 mghost', ''), cl = mdg.el.cloneNode(true);
    cl.removeAttribute('data-id'); gh.appendChild(cl); gh.style.width = r.width / z + 'px';
    mdg.gx = mdg.x - r.left; mdg.gy = mdg.y - r.top; mdg.start = [].indexOf.call(mdg.grid.children, mdg.el);
    mdg.el.classList.add('dsrc');
  }
  e.preventDefault();
  var g = document.getElementById('dghost'); if (g) { g.style.left = (e.clientX - mdg.gx) / z + 'px'; g.style.top = (e.clientY - mdg.gy) / z + 'px'; }
  /* 손 밑(가장 가까운) 같은 업체 카드: 그 카드의 가운데를 넘으면 그 뒤로, 못 넘으면 그 앞으로 */
  var best = null, bd = 1e9;
  [].forEach.call(mdg.grid.children, function (x) {
    if (x === mdg.el || x.getAttribute('data-co') !== mdg.co) return;
    var r = x.getBoundingClientRect(); if (e.clientY < r.top - 12 || e.clientY > r.bottom + 12) return;
    var d = e.clientX < r.left ? r.left - e.clientX : e.clientX > r.right ? e.clientX - r.right : 0; if (d < bd) { bd = d; best = x; }
  });
  if (!best || bd > 40) return;
  var rb = best.getBoundingClientRect(), after = e.clientX > rb.left + rb.width / 2;
  var ref = after ? best.nextSibling : best; if (ref === mdg.el || (after && best.nextSibling === mdg.el) || (!after && best.previousSibling === mdg.el)) return;
  mdgFlip(mdg.grid, function () { mdg.grid.insertBefore(mdg.el, ref); });
  [].forEach.call(mdg.grid.querySelectorAll('.tno'), function (n, k) { n.value = k + 1; });   // 모듈 틀 번호도 끄는 동안 바로 따라 바뀜(수주 168)
});
document.addEventListener('mouseup', function (e) {
  if (!mdg) return;
  var on = mdg.on, el = mdg.el, id = mdg.id, co = mdg.co, start = mdg.start, grid = mdg.grid;
  if (!on) { mdg = null; return; }
  dragJustEnded = Date.now();
  var sib = [].filter.call(grid.children, function (x) { return x.getAttribute('data-co') === co; }), i = sib.indexOf(el), moved = [].indexOf.call(grid.children, el) !== start;
  var at = !moved ? null : sib[i - 1] ? { id: sib[i - 1].getAttribute('data-id'), pos: 'after' } : sib[i + 1] ? { id: sib[i + 1].getAttribute('data-id'), pos: 'before' } : null;
  mdgStop();
  if (at) { at.dr = id; caseDrop(at); } else render();
});
document.addEventListener('keydown', function (e) { if (mdg && e.key === 'Escape') { mdgStop(); dragJustEnded = Date.now(); render(); } }, true);
window.addEventListener('blur', function () { if (mdg) { mdgStop(); render(); } });

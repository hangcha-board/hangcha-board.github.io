/* ───────── 모듈 틀 (사용자 12/18: "하나의 모듈이거든? PO 접수 완료 시 모듈. 그렇게 세트 구성으로 만들어서 저장할 곳" · "아예 딱 그런 섹션을 만드는 거지, 빈 공간에 탭 만들어서 모듈 작성") ─────────
 * 틀 = 자주 쓰는 할 일 묶음(윗줄 + 하위 · 만약 · ◆ 모듈째). 판 위 오른쪽 탭 "모듈 틀"에서 카드로 만들고 고침.
 * 자료: 숨은 업체 TPL_CO(hid = 1) 안의 PO 한 줄 = 틀 하나, 그 안의 줄 = 진짜 줄. 그래서 틀 카드 안 줄 조작은 판과 똑같음
 *   (Enter 다음 칸 · 방향키 · F2 · Delete · 하위 · PIC · 부서 · 시점 · 끌기 반투명 + 밀려남 · 우클릭 위 · 아래 행 추가 · 복제 · Ctrl+Z).
 *   숨은 업체는 companies()가 빼므로 왼쪽 목록 · 판 · 관리표 · 보고 · 찾기 · 챙길 것 어디에도 안 나옴. 다른 기기와는 원래 자료처럼 같이 저장 · 합쳐짐.
 * 넣기: 할 일 쓰는 칸에서 "/mod"(뒤에 글을 치면 이름으로 좁힘) · 칸 오른쪽 "모듈 틀" 단추 · (수주 판) "+ 모듈 추가" 밑 틀 목록.
 *   고르면 그 PO(항차) 할 일 맨 위에 통째로 복사(수주 154, 12/22 사용자 "모듈 틀 추가하면 제일 위쪽에 나오게". 원래 앱은 맨 아래 그대로). 체크 · 끝낸 날 · 날짜 · 급한 색 · 끝 · 안 됨 · 연결 같은 '그 건 값'은 비움. 일어난 일(◆) 날짜 = 넣은 날.
 * 저장: 판의 줄 우클릭 "모듈 틀로 저장" = 그 줄 + 딸린 줄 전부를 새 틀로(그 건 값은 비움, PIC · 부서 · 시점 · 누구 차례 · 순서는 그대로).
 * 틀을 고쳐도 이미 깐 것은 안 바뀜(복사본). 지운 틀은 "삭제한 것"에 7일 */
var TPL_CO = 'modtpl';
var TPL_IN = 'textarea[data-e="apAdd"],textarea[data-e="qlineSave"],textarea[data-e="sjqAdd"],textarea[data-e="sjEvAdd"],textarea[data-e="sjWrap"],[data-fk="add"][data-e="addSave"]';
function tplCo() { return IX.company[TPL_CO] || null; }
function tplIsCase(c) { if (typeof c === 'string') c = IX.cs[c]; return !!c && c.companyId === TPL_CO; }
function tplList() { return tplCo() ? casesOf(TPL_CO, false) : []; }
function tplEnsure() {
  if (tplCo()) return;
  var old = doc.companies.filter(function (r) { return r.id === TPL_CO; })[0];
  if (old) { old.del = 0; old.hid = 1; touch('companies', old); return; }
  put('companies', { id: TPL_CO, name: '모듈 틀', hid: 1, full: '', contact: '', order: 0, domains: '' });
}
/* 그 건에만 맞는 값은 비움 (틀로 저장할 때 · 판에 넣을 때 둘 다) */
function tplClean(r) {
  if (r.side === 'done') r.side = r.prev === 'wait' ? 'wait' : 'me';
  ['prev', 'doneAt', 'ended', 'stay', 'fail', 'failAt', 'urg', 'rep', 'at', 'ord', 'os', 'pjSgd', 'pjFxNo', 'delAt', 'delBy', 'planb'].forEach(function (k) { delete r[k]; });
  r.due = 0; r.day = 0; r.wk = ''; r.stepId = ''; r.del = 0;
  if (Array.isArray(r.bgl)) r.bgl = r.bgl.filter(function (x) { return x && String(x.t || '').trim(); }).map(function (x) { var y = { t: String(x.t) }; if (x.lv > 0) y.lv = x.lv; return y; });
  return r;
}
/* 줄 묶음 S(옛 순서대로)를 다른 PO(toCase)로: 새 id, 안끼리 이은 윗줄 · 화살표만 따라감 */
function tplCopy(S, fromCase, toCase, base) {
  var M = {}, NEW = {}; M[fromCase] = toCase;
  S.forEach(function (x) { M[x.id] = uid(); NEW[M[x.id]] = 1; });
  return S.map(function (x, k) {
    var r = tplClean(dupRemap(clone(x), M)), P = predIds(r).filter(function (id) { return NEW[id]; });
    r.ref = P[0] || ''; r.also = P.slice(1); r.c = base + k; r.m = base; r.caseId = toCase;
    if (r.parent && !NEW[r.parent]) r.parent = '';
    return r;
  });
}
/* 새 틀 = 수주는 맨 끝 번호(수주 168: 정해 둔 흐름 번호 1 · 2 · 3 을 안 밀어냄. 154 의 '맨 앞'은 폐기), 원래 앱은 맨 앞 */
function tplAddCase(name) {
  if (SJ) return addTopCase(TPL_CO, 'misc', name);
  var min = 1; doc.cases.forEach(function (x) { if (x.companyId === TPL_CO && !x.del) min = Math.min(min, x.order || 0); });
  var c = addTopCase(TPL_CO, 'misc', name); c.order = min - 1; return c;
}
function tplBySeq(list) { return list.slice().sort(function (a, b) { return (a.c || 0) - (b.c || 0); }); }
/* 판의 줄 하나 + 딸린 줄(끝으로 치운 것은 빼고) → 새 틀 */
function tplFromItem(it) {
  var all = itemsOf(it.caseId).filter(function (x) { return !x.del; }), D = [it], q = [it], n = 0;
  while (q.length && n++ < 3000) { var x = q.shift(); all.forEach(function (y) { if (y.parent === x.id && !y.ended && D.indexOf(y) < 0) { D.push(y); q.push(y); } }); }
  var name = String(itemText(it) || '').split('\n')[0].trim() || '새 틀';
  tplEnsure();
  var tc = tplAddCase(name), N = tplCopy(tplBySeq(D), it.caseId, tc.id, now());
  N.forEach(function (r) { if (r.id === N[0].id || !r.parent) { r.parent = ''; delete r.par; delete r.sjo; } put('items', r); });
  return tc;
}
/* 틀 → 판: tg = { caseId, replace(빈 새 머리 줄을 이 틀로 바꿈) }. 그 PO 순서의 맨 위에 놓음(어느 길로 넣든 같음). 돌려주는 값 = 새 맨 윗줄 id들 */
function tplApply(tc, tg) {
  var src = itemsOf(tc.id).filter(function (x) { if (x.del) return false; for (var p = x, n = 0; p && n < 40; p = parentOf2(p), n++) if (p.ended) return false; return true; });
  if (!src.length || !IX.cs[tg.caseId]) return [];
  var N = tplCopy(tplBySeq(src), tc.id, tg.caseId, now()), tops = N.filter(function (r) { return !r.parent; }), today = typeof sjToday === 'function' ? sjToday() : ymd(now());
  N.forEach(function (r) { if (r.kind === 'ev') r.at = today; });
  if (SJ) {
    var L = sjTops(tg.caseId).filter(function (x) { return x.id !== tg.replace; });
    var srt = tops.slice().sort(sjCmp); srt.forEach(function (r) { delete r.par; });
    N.forEach(function (r) { put('items', r); }); sjRenum(srt.concat(L));
  } else N.forEach(function (r) { put('items', r); });
  if (tg.replace && IX.item[tg.replace]) { var g = IX.item[tg.replace]; g.del = 1; touch('items', g); if (ui.editItem === g.id) ui.editItem = ''; }
  return tops.map(function (r) { return r.id; });
}

/* ── 위쪽 탭 ── */
function tplTabBtn() {
  var n = tplList().length, hot = ui.tplHot && Date.now() - ui.tplHot < 1600;
  return '<button type="button" role="tab" class="sjtab tpltab' + (hot ? ' hot' : '') + '" data-a="mtView" aria-selected="' + !!ui.tplView + '" title="자주 쓰는 할 일 묶음(모듈 틀) 만들기 · 고치기">모듈 틀<small>' + n + '개</small></button>';
}
function tplTabsHtml() {   // 원래 앱: 판 | 모듈 틀 (수주 앱은 판 위 크롬 탭 sjTabStrip)
  return '<div class="sjbar"><span class="sjtabs" role="tablist"><button type="button" role="tab" class="sjtab" data-a="mtBack" aria-selected="' + !ui.tplView + '">판<small>할 일</small></button>' + tplTabBtn() + '</span></div>';
}
/* 수주 12/19 밤 사용자: 판 위 단추 줄("쓸데없는 거 다 없애 · 모듈만 남겨") → "꼭 필요한 게 있다면 크롬처럼 탭으로". 판 | 모듈 틀 두 탭, 고른 탭은 아래 판과 한 바탕 */
function sjTabStrip() {
  var n = tplList().length, hot = ui.tplHot && Date.now() - ui.tplHot < 1600;
  var T = {   // 순서 = 사용자가 끌어 놓은 대로(59-pjt.js tabOrder)
    board: '<button type="button" role="tab" class="ctab" data-a="mtBack" data-tab="board" aria-selected="' + !ui.tplView + '">Dashboard</button>',
    tpl: '<button type="button" role="tab" class="ctab tpltab' + (hot ? ' hot' : '') + '" data-a="mtView" data-tab="tpl" aria-selected="' + (ui.tplView === 1) + '" title="자주 쓰는 할 일 묶음(모듈 틀) 만들기 · 고치기">모듈 틀<small>' + n + '</small></button>',
    stat: statTab(), duty: dutyTab(), spec: specTab(), pjt: pjtTab(), chg: wkTab(), memo: memoTab(), scrap: scrapTab() };
  if (typeof presOn === 'function' && presOn()) return presBar();   // 프레젠테이션(61-pres.js): 탭 줄 대신 읽기 전용 띠
  return '<div class="ctabs" data-sc="ctabs" role="tablist">' + tabOrder().map(function (k) { return tabWrap(k, T[k] || ''); }).join('') + (typeof presTab === 'function' ? presTab() : '') + (typeof chlogTab === 'function' && SJ ? tabWrap('chlog', chlogTab()) : '') + (SJ ? sjTools() : '') + '</div>';   // 맨 오른쪽 고정 = 업데이트 내역(12/20 사용자 "항상 제일 오른쪽 탭으로 고정")   // 맨 오른쪽 = 프레젠테이션(끌어 옮기는 탭 아님)
}
function tplBoardHtml(cos) {
  var L = tplList();
  var head = '<div class="bhead tplh"><div class="btitle"><h2 class="big">' + esc(SJ ? tabLab('tpl') : '모듈 틀') + '</h2><button type="button" class="coadd tplnew" data-a="mtNew" title="새 틀 만들기">' + ICO.plus + '새 틀 만들기</button></div>' + (SJ ? '' : tplTabsHtml()) + '</div>';
  var body = '<section class="mgw tgw"><div class="tgrid">' + L.map(tplCardHtml).join('') + '</div>' +
    '</section>';   // 수주 128(사용자 "새 틀 만들기를 '모듈 틀' 헤딩 옆에 만들어놔"): 목록 맨 밑 단추 → 제목 옆(업체 제목 옆 "+ PO 추가"와 같은 모양)
  var rail = railHtml(cos).replace(/class="(ri\b[^"]*)"/g, function (m, k) { return 'class="' + k.replace(/ (on|cur|par)\b/g, '') + '"'; });   // 틀 화면에선 목록에 고른 표시 없음(업체가 골라진 것처럼 안 보이게)
  return '<main class="main board tplv' + (SJ ? sjMainCls() : '') + '">' + rail +
    '<section class="bpane">' + (SJ ? sjTabStrip() : '') + '<div class="scroll bscroll bd" data-sc="board">' + head + body + pcvBar() + '<div class="bend" aria-hidden="true"></div></div></section></main>';
}
function tplCardHtml(c) {
  var n = itemsOf(c.id).filter(function (x) { return !x.ended; }).length, body = '';
  if (SJ) body = sjMiniList(c);
  else { body = miniLinesHtml(c, { n: 0 }); }
  var nm = ui.editCase === c.id ? '<textarea rows="1" class="inp cedit autoh mnmin" data-fk="cedit" data-c="caseRename" data-e="mtNameDone" data-case="' + c.id + '" placeholder="틀 이름 쓰고 Enter" aria-label="틀 이름">' + esc(c.name) + '</textarea>'
    : '<button type="button" class="mnm" data-a="mtRename" data-id="' + c.id + '" title="눌러서 이름 바꾸기">' + esc(c.name || '이름 없음') + '</button>';
  var inner = '<div class="mhd">' + (SJ ? tplNoHtml(c) : '') + nm + '<span class="tcn">' + n + '줄</span>' +
    (TOUCH || SJ ? '' : '<button type="button" class="xdel" data-a="caseDelQuick" data-id="' + c.id + '" title="삭제하기 (Ctrl+Z로 되돌리기 · 삭제한 것에 7일 보관)" aria-label="삭제하기">' + ICO.x + '</button>') + (SJ ? tplDoneBtn(c) : '') + '</div>' +
    '<div class="mkbody">' + body + '</div>' +
    (SJ || ui.linkFrom ? '' : '<div class="mq"><textarea rows="1" class="qline autoh" data-a="noop" data-fk="mq-' + c.id + '" data-case="' + c.id + '" data-side="me" data-who="" data-e="qlineSave" data-nl="1" placeholder="여기에 입력하세요" aria-label="' + esc(c.name) + ' 틀에 할 일 쓰기"></textarea></div>');
  /* 글 지문(data-hh): 판처럼 바뀐 카드만 다시 그림. 쓰고 있는 카드 · 칸은 그대로 남아 한글 조합 · 커서 · 높이가 안 흔들림 (12/19 "작성하고 있는데 화면이 위아래로") */
  return '<div class="mcard tcard' + (SJ && c.tdone ? ' tdone' : '') + '" data-id="' + c.id + '" data-co="' + TPL_CO + '" data-hh="' + strHash(inner) + '">' + inner + '</div>';
}
/* 틀 순서 번호(수주 168, 12/22 사용자 "순서를 매길 수 있게 해줘 · 1, 2, 3, 4 · 그것도 다 플로우가 있거든"): 번호 = 늘어선 차례 그대로(따로 저장 안 함, 값은 order 하나).
 * 바꾸기 = 번호를 눌러 고르기 · 카드 끌기(46-mini.js). 하나를 옮기면 나머지는 저절로 다시 매겨짐 */
function tplNoHtml(c) {
  var L = tplList(), i = L.indexOf(c);
  return '<select class="tno" data-c="mtNo" data-id="' + c.id + '" title="순서: 눌러서 번호 고르기 (카드를 끌어도 돼)" aria-label="틀 순서">' + L.map(function (x, k) { return '<option value="' + (k + 1) + '"' + (k === i ? ' selected' : '') + '>' + (k + 1) + '</option>'; }).join('') + '</select>';
}
CHG.mtNo = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], L = tplList(), i = L.indexOf(c), to = +el.value - 1; if (i < 0 || !(to >= 0) || to === i) return;
  L.splice(i, 1); L.splice(to, 0, c); el.blur(); window.__flip = true;
  change(function () { L.forEach(function (x, k) { if (x.order !== k + 1) { x.order = k + 1; touch('cases', x); } }); }, (c.name || '이름 없음') + ' → ' + (to + 1) + '번');
};
/* 완성 표시(수주 167): 틀마다 사용자가 켜고 끔. 값 = 틀(PO 한 줄)의 tdone(켠 시각, 0 = 아직). 깔 때는 줄만 복사하므로 할 일 쪽은 그대로 */
function tplDoneBtn(c) {
  return '<button type="button" class="tdn" data-a="mtDone" data-id="' + c.id + '" aria-pressed="' + !!c.tdone + '" title="' + (c.tdone ? '완성한 틀 · 누르면 미완성으로' : '다 만든 틀이면 눌러서 완성으로 표시') + '"><i aria-hidden="true">' + (c.tdone ? '<svg viewBox="0 0 10 10"><path d="M1.8 5.3 4.1 7.6 8.3 2.8"/></svg>' : '') + '</i>완성</button>';
}
ACT.mtDone = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')]; ui.pop = null; if (!c) { render(); return; }
  var on = !c.tdone;
  change(function () { c.tdone = on ? now() : 0; touch('cases', c); }, (on ? '완성으로 표시했어: ' : '미완성으로 돌렸어: ') + (c.name || '이름 없음'));
};
function tplPopHtml(p) {   // 틀 카드 우클릭
  var c = IX.cs[p.id]; if (!c) return '';
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph tx" style="max-width:240px">' + esc(c.name || '이름 없음') + '</div>' +
    '<button data-a="mtRename" data-id="' + c.id + '">이름 바꾸기</button>' + (SJ ? '<button data-a="mtDone" data-id="' + c.id + '">' + (c.tdone ? '미완성으로 되돌리기' : '완성으로 표시') + '</button>' : '') + '<button data-a="blkDup">복제 <span class="mut">Ctrl+D</span></button>' +
    '<button class="pdel" data-a="blkDel">삭제하기 <span class="mut">(Ctrl+Z · 7일 보관)</span></button></div>';
}
function tplLeave() { var was = !!ui.tplView; ui.tplView = 0; return was; }
ACT.mtView = function (el, e) {
  if (e) e.stopPropagation();
  closeFloat(); ui.tplView = 1; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = ''; ui.cur = null; ui.tplHot = 0;
  render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};
ACT.mtBack = function (el, e) { if (e) e.stopPropagation(); if (!tplLeave()) return; closeFloat(); ui.editCase = ''; ui.cur = null; render(); };
/* 탭 · 목록으로 다른 곳에 가면 틀 화면은 닫힘 */
['goCo', 'goCase', 'goMini', 'railMiniItem'].forEach(function (k) {
  var f = ACT[k]; if (!f) return;
  ACT[k] = function (el, e) { var was = tplLeave(); if (was) ui.cur = null; var r = f.apply(this, arguments); if (was && ui.tplView === 0 && document.querySelector('.main.tplv')) render(); return r; };
});
window.addEventListener('popstate', function () { if (tplLeave()) render(); });
ACT.mtNew = function (el, e) {
  if (e) e.stopPropagation();
  closeFloat(); ui.editItem = '';
  var pend = ui.newCase && IX.cs[ui.newCase];
  if (pend && !pend.del && tplIsCase(pend.id) && tplJunkName(pend.name)) {   // 이름 안 쓴 새 틀이 이미 있으면 새로 안 만들고 그 이름 칸으로 (빨리 두 번 눌러 빈 틀이 둘 남던 것)
    ui.editCase = pend.id; ui.focus = 'cedit'; render();
    var q = document.querySelector('[data-fk="cedit"]'); if (q && q.scrollIntoView) q.scrollIntoView({ block: 'nearest' }); return;
  }
  change(function () { tplEnsure(); var x = tplAddCase(''); ui.newCase = x.id; ui.editCase = x.id; ui.focus = 'cedit'; }, '새 틀을 만들었어');
  var inp = document.querySelector('[data-fk="cedit"]'); if (inp && inp.scrollIntoView) inp.scrollIntoView({ block: 'nearest' });
};
ACT.mtRename = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')]; ui.pop = null; if (!c) { render(); return; }
  ui.editCase = c.id; ui.focus = 'cedit'; render(); var q = document.querySelector('[data-fk="cedit"]'); if (q) q.select();
};
/* 틀 이름이 비었거나 한글 낱자(ㅇ · ㄱ…)만이면 이름이 아님: 막 만든 빈 틀을 이렇게 두고 나가면 그 틀은 사라짐
 * (12/19 실제로 "ㅇ 0줄" 틀이 남음 = 이름 칸에 첫 글자만 치다 다른 곳을 누른 것. 조합 중인 낱자가 그대로 이름으로 저장됐음) */
function tplJunkName(v) { return /^[\s\u3131-\u318E]*$/.test(String(v || '')); }
(function () { var f = CHG.caseRename; CHG.caseRename = function (el) {
  var c = IX.cs[el.getAttribute('data-case')];
  if (c && ui.newCase === c.id && tplIsCase(c.id) && tplJunkName(el.value) && !itemsOf(c.id).length) el.value = '';
  return f.apply(this, arguments);
}; })();
ENT.mtNameDone = function (el) {   // 이름 Enter = 저장하고 그 카드의 할 일 쓰는 칸으로(모듈 틀 · 간단히 보기 카드 같이 씀)
  var id = el.getAttribute('data-case'), nf = window.__noFocus; CHG.caseRename(el);
  if (!nf && IX.cs[id]) { ui.focus = (SJ ? 'apq-' : 'mq-') + id; render(); }
};
/* 판의 줄 우클릭 → "모듈 틀로 저장" */
function tplSaveBtn(it) { return it && !tplIsCase(it.caseId) ? '<button data-a="mtSave" data-id="' + it.id + '">' + (SJ ? '모듈로 추가' : '모듈 틀로 저장') + ' <span class="mut">이 줄 + 딸린 줄</span></button>' : ''; }
ACT.mtSave = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')]; ui.pop = null; if (!it) { render(); return; }
  var tc; ui.tplHot = Date.now();
  change(function () { tc = tplFromItem(it); }, (SJ ? '모듈로 추가했어 (모듈 틀 탭): ' : '모듈 틀로 저장했어: ') + (String(itemText(it) || '').split('\n')[0]));
  setTimeout(function () { if (ui.tplHot && Date.now() - ui.tplHot >= 1600) { ui.tplHot = 0; var t = document.querySelector('.tpltab.hot'); if (t) t.classList.remove('hot'); } }, 1700);
};
/* 할 일 쓰는 칸 오른쪽 "모듈 틀" 단추 (칸이 비었을 때 올리거나 쓰는 중에만 보임) */
/* 모듈 틀 여는 말 = "/mod"(사용자 12/19 밤 "/PO가 아니라 /MOD 이렇게 해서 모듈들 딱 드롭다운으로"), 대소문자 상관없음(한글 자판은 안 봄, 사용자 "대소문자만"). 뒤 글 = 틀 이름 찾기. "/" 하나 · 날짜 "3/15"로는 안 열림 */
var TP_CMD = /^\/mod(?![a-z])\s*/i;
function tpCmd(v) { return TP_CMD.test(String(v || '')) && String(v).indexOf('\n') < 0; }
function tpQ(v) { return String(v || '').replace(TP_CMD, ''); }
function tplBtnHtml(c, fk) { return c && !tplIsCase(c) && !c.closed ? '<button type="button" class="tplb" data-keep="1" data-a="mtPickBtn" data-for="' + fk + '" tabindex="-1" title="모듈 틀 넣기 (칸에 /mod 를 쳐도 돼)">모듈 틀<kbd>/mod</kbd></button>' : ''; }
ACT.mtPickBtn = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var t = document.querySelector('[data-fk="' + el.getAttribute('data-for') + '"]'); if (!t) return;
  t.focus({ preventScroll: true }); t.value = '/mod '; var m = t.getAttribute('data-m'); if (m) setPath(m, '/mod '); autoH(t);
  try { t.setSelectionRange(5, 5); } catch (x) {}
  tpOpen(t, false);
};

/* ── 틀 고르기 창: 칸 바로 밑에 뜸. ↑↓ = 고르기, Enter = 넣기, Esc = 닫고 "/mod" 지움. 마우스로 눌러도 됨 ── */
var TP = null;   // { el, fk, q, i, passive }
function tpTarget(el) {
  if (!el || !el.getAttribute) return null;
  if (el.classList.contains('tedit')) { var h = IX.item[ui.editItem]; return h && !String(h.text || '').trim() && sjK(h) === 'ev' && !parentOf2(h) ? { caseId: h.caseId, replace: h.id } : null; }
  var cid = el.getAttribute('data-e') === 'addSave' ? ui.add && ui.add.caseId : el.getAttribute('data-case'), c = IX.cs[cid];
  return c && !c.closed ? { caseId: c.id } : null;
}
function tpItems() {
  var tg = TP && tpTarget(TP.el), q = TP ? String(TP.q || '').trim().toLowerCase() : '';
  return tplList().filter(function (c) {
    if (tg && c.id === tg.caseId) return false;   // 틀 안에서 자기 자신은 빼기
    if (!q) return true;
    if (String(c.name || '').toLowerCase().indexOf(q) >= 0) return true;
    return itemsOf(c.id).some(function (x) { return String(x.text || '').toLowerCase().indexOf(q) >= 0; });
  });
}
function tpTops(c) { return (SJ ? sjTops(c.id) : tplBySeq(itemsOf(c.id).filter(function (x) { return !parentOf2(x); }))).filter(function (x) { return !x.ended; }); }
function tpDraw() {
  if (!TP) return;
  var box = document.getElementById('tplpk'); if (!box) { box = document.createElement('div'); box.id = 'tplpk'; box.className = 'tplpk'; box.setAttribute('role', 'listbox'); document.body.appendChild(box); }
  var L = tpItems(), all = tplList(); if (TP.i >= L.length) TP.i = L.length - 1; if (TP.i < 0) TP.i = 0;
  var h = '<div class="tpkh"><b>모듈 틀</b>' + (TP.passive ? '<span>골라서 한 번에 깔기 · 그냥 쓰면 새 모듈 머리</span>' : '<span>↑↓ 고르기 · Enter 넣기 · Esc 닫기</span>') + '</div>';
  if (!L.length) h += '<div class="tpke">' + (tplList().length ? '"' + esc(TP.q) + '" 이(가) 든 틀이 없어' : '저장한 틀이 없어. ' + (SJ ? 'Dashboard' : '판') + '의 줄 우클릭 → ' + (SJ ? '모듈로 추가' : '모듈 틀로 저장')) + '</div>';
  h += L.map(function (c, k) {
    var n = itemsOf(c.id).filter(function (x) { return !x.ended; }).length, tops = tpTops(c);
    if (tops.length === 1 && String(itemText(tops[0]) || '').split('\n')[0].trim() === String(c.name || '').trim())   // 머리 줄 = 틀 이름이면 미리 보기는 그 밑 줄들
      tops = itemsOf(c.id).filter(function (x) { return x.parent === tops[0].id && !x.ended; }).sort(function (a, b) { return a.c - b.c; });
    var pv = tops.slice(0, 3).map(function (x) { return String(itemText(x) || '').split('\n')[0]; }).join(' · ') + (tops.length > 3 ? ' …' : '');
    return '<button type="button" class="tpkr' + (k === TP.i ? ' on' : '') + '" role="option" aria-selected="' + (k === TP.i) + '" data-i="' + k + '"><span class="tpkn">' + (SJ ? '<i class="tpkno">' + (all.indexOf(c) + 1) + '</i>' : '') + esc(c.name || '이름 없음') + '</span><span class="tpkc">' + n + '줄</span>' + (pv ? '<span class="tpkp">' + esc(pv) + '</span>' : '') + '</button>';
  }).join('');
  h += '<button type="button" class="tpkf" data-go="1">모듈 틀 탭에서 만들기 · 고치기</button>';
  box.innerHTML = h;
  tpPlace();
}
function tpPlace() {
  var box = document.getElementById('tplpk'); if (!box || !TP || !TP.el) return;
  var z = window.ZM || 1, r = TP.el.getBoundingClientRect(), W = winW(), H = winH();
  var w = Math.min(420, Math.max(300, r.width)) * z, left = Math.max(8, Math.min(r.left, W - w - 8)), bh = box.getBoundingClientRect().height, top = r.bottom + 4;
  if (top + bh > H - 8 && r.top - bh - 4 > 8) top = r.top - bh - 4;
  box.style.width = w / z + 'px'; box.style.left = left / z + 'px'; box.style.top = Math.max(8, top) / z + 'px';
}
function tpOpen(el, passive) {
  if (!el || !tpTarget(el)) return;
  TP = { el: el, fk: el.getAttribute('data-fk') || '', q: passive ? '' : tpQ(el.value), i: 0, passive: !!passive };
  tpDraw();
}
function tpClose(clear) {
  if (!TP) return;
  var el = TP.el; TP = null;
  var box = document.getElementById('tplpk'); if (box) box.remove();
  if (clear && el && tpCmd(el.value)) { el.value = ''; var m = el.getAttribute('data-m'); if (m) setPath(m, ''); autoH(el); }
}
function tpPick(i) {
  if (!TP) return;
  var tc = tpItems()[i], el = TP.el, tg = tpTarget(el), fk = TP.fk;
  tpClose(false);
  if (!tc || !tg) return;
  if (!tg.replace) { el.value = ''; var m = el.getAttribute('data-m'); if (m) setPath(m, ''); autoH(el); }
  var ids = [];
  if (el.getAttribute('data-e') === 'addSave') ui.add = null;
  else if (!tg.replace && fk) ui.focus = fk;   // 넣은 뒤에도 같은 쓰는 칸에 커서 (이어서 쓰기)
  if (tg.replace) ui.editItem = '';
  change(function () { ids = tplApply(tc, tg); }, '모듈 틀을 넣었어: ' + (tc.name || ''));
  ids.forEach(function (id) { var ln = document.querySelector('.bd .ln[data-id="' + id + '"]'); if (ln) { ln.classList.add('flash'); setTimeout(function () { ln.classList.remove('flash'); }, 1400); } });
  var f = ids[0] && document.querySelector('.bd .ln[data-id="' + ids[0] + '"]'); if (f && f.scrollIntoView) {   // 맨 위에 들어간 줄이 스크롤 밖이면 보이게 (판 · 할 일 판 스크롤 칸 기준)
    var rr = f.getBoundingClientRect(), sc = f.closest('.scroll'), sr = sc ? sc.getBoundingClientRect() : { top: 0, bottom: winH() };
    if (rr.top < sr.top || rr.bottom > sr.bottom) f.scrollIntoView({ block: 'center' });
  }
}
/* 다시 그린 뒤: 쓰는 칸이 새로 그려졌으면 그 칸을 다시 잡고, 없어졌으면 닫음 */
function tpSync() {
  if (!TP) return;
  var el = TP.fk ? document.querySelector('[data-fk="' + TP.fk + '"]') : null;
  if (!el || (!TP.passive && !tpCmd(el.value)) || !tpTarget(el)) { tpClose(false); return; }
  TP.el = el; tpDraw();
}
(function () { var r0 = render; render = function () { r0.apply(this, arguments); tpSync(); }; })();
window.addEventListener('input', function (e) {
  var el = e.target; if (!el || !el.matches) return;
  var ok = el.matches(TPL_IN) || (TP && TP.passive && el === TP.el);
  if (!ok) return;
  var v = el.value || '';
  if (tpCmd(v)) { if (!TP || TP.el !== el || TP.passive) tpOpen(el, false); else { TP.q = tpQ(v); TP.i = 0; tpDraw(); } }
  else if (TP && TP.el === el) tpClose(false);
}, true);
window.addEventListener('keydown', function (e) {
  if (!TP || TP.passive || e.target !== TP.el) return;
  var k = e.key, L;
  if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); e.stopImmediatePropagation(); L = tpItems(); if (L.length) { TP.i = (TP.i + (k === 'ArrowDown' ? 1 : -1) + L.length) % L.length; tpDraw(); } return; }
  if ((k === 'Enter' || e.code === 'NumpadEnter') && !e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey) {
    e.preventDefault(); e.stopImmediatePropagation();
    if (e.isComposing || e.keyCode === 229) { TP.soon = 1; return; }   // 한글 조합 중 Enter: 조합이 끝나면 넣기
    tpPick(TP.i); return;
  }
  if (k === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); tpClose(true); return; }
  if (k === 'Tab') tpClose(true);
}, true);
window.addEventListener('compositionend', function (e) { if (TP && TP.soon && e.target === TP.el) { TP.soon = 0; setTimeout(function () { if (TP) tpPick(TP.i); }, 0); } }, true);
window.addEventListener('focusout', function (e) {   // 다른 곳으로 나가면 닫고, 친 "/"는 할 일로 저장되지 않게 지움
  if (!TP || e.target !== TP.el || rendering) return;
  tpClose(!TP.passive);
}, true);
window.addEventListener('mousedown', function (e) { if (e.target.closest && e.target.closest('#tplpk')) e.preventDefault(); }, true);   // 쓰는 칸의 커서가 안 빠지게
window.addEventListener('mouseover', function (e) { var r = TP && e.target.closest && e.target.closest('#tplpk .tpkr'); if (r && +r.getAttribute('data-i') !== TP.i) { TP.i = +r.getAttribute('data-i'); [].forEach.call(document.querySelectorAll('#tplpk .tpkr'), function (b) { var on = b === r; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); }); } });
window.addEventListener('click', function (e) {
  var box = e.target.closest && e.target.closest('#tplpk'); if (!box) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var r = e.target.closest('.tpkr'); if (r) { tpPick(+r.getAttribute('data-i')); return; }
  if (e.target.closest('.tpkf')) { tpClose(true); ACT.mtView(null, null); }
}, true);
window.addEventListener('resize', tpPlace);
document.addEventListener('scroll', tpPlace, true);
/* 수주 판 "+ 모듈 추가": 빈 머리 칸 밑에 틀 목록(누르면 그 틀로 통째로, 그냥 쓰면 원래대로 새 모듈 머리) */
if (ACT.sjModAdd) (function () { var f = ACT.sjModAdd; ACT.sjModAdd = function () { var r = f.apply(this, arguments); if (tplList().length) { var t = document.querySelector('[data-fk="tedit"]'); if (t) tpOpen(t, true); } return r; }; })();

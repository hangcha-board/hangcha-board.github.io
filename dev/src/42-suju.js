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
    planbBtn(it) + '<button data-a="itEnd" data-id="' + it.id + '">끝 (끝난 것으로 치우기)</button>' +
    '<button class="pdel" data-a="itDelete" data-id="' + it.id + '">삭제 <span class="mut">(Ctrl+Z로 되돌리기)</span></button></div>';
}
/* 판 오른쪽: [지금 상황] [할 일]. 줄 순서 = 만든 순서(체크해도 그 자리). 하위 항목은 윗줄 밑에 └ 로. 끝(우클릭)으로 치운 줄만 '끝난 것 N'에 접힘 */
function sjLanesHtml(c, ci, full) {
  var live = !c.closed, showEnded = !!(ui.doneOpen && ui.doneOpen[c.id]);
  var all = itemsOf(c.id).filter(function (x) { return !x.del; }), nEnded = all.filter(function (x) { return x.ended; }).length;
  var shown = all.filter(function (x) { return !x.ended || showEnded; }).sort(sjCmp);
  var S = {}, kids = {}, roots = []; shown.forEach(function (x) { S[x.id] = x; });
  shown.forEach(function (x) { var p = parentOf2(x); if (p && S[p.id]) (kids[p.id] = kids[p.id] || []).push(x); else roots.push(x); });
  var tree = function (x, d) {
    var t = lineHtml(x, 'board', { d: d });
    (kids[x.id] || []).forEach(function (y) { t += tree(y, d + 1); });
    if (ui.add && ui.add.parent === x.id && ui.add.caseId === c.id) t += subAddHtml(d + 1);
    return t;
  };
  var adding = ui.add && ui.add.caseId === c.id && !ui.add.parent;
  var h = '<div class="lanes sjl" data-id="' + c.id + '">' + sjStoryHtml(c, live);
  h += '<div class="cell c-me sjc" data-a="addOpen" data-id="' + c.id + '" data-side="me" data-who="">';
  if (roots.length) { h += '<div class="sjt">'; roots.forEach(function (x) { h += '<div class="lu' + (x.ended ? ' endd' : '') + '">' + tree(x, 0) + '</div>'; }); h += '</div>'; }
  h += '<div class="qrow' + (adding ? ' adding' : '') + '">';
  if (adding) h += addBoxHtml();
  else if (live) h += '<textarea rows="1" class="qline autoh" data-a="noop" data-fk="ql-' + c.id + '-me" data-case="' + c.id + '" data-side="me" data-who="" data-e="qlineSave" data-nl="1" placeholder="여기에 입력하고 Enter" aria-label="할 일 바로 쓰기"></textarea>';
  if (nEnded) h += '<button type="button" class="dmore" data-a="doneMore" data-k="' + c.id + '">' + (showEnded ? '끝난 것 접기' : '끝난 것 ' + nEnded) + '</button>';
  return h + '</div></div></div>';
}

/* 지금 상황 = 한 줄씩 칸 (사용자 12/17: "엔터 한 번 치면 그냥 끝, 두 번 치면 다음 칸까지").
 * 칸에서 Enter 한 번 = 그 줄 저장하고 끝(초점 빠짐). 곧바로 Enter 한 번 더 = 그 아래 새 빈 칸이 열림.
 * 빈 새 칸에서 Enter · 밖 누르기 = 칸 닫힘. 있는 줄을 다 지우고 나가면 그 줄 없어짐. 줄이 하나도 없으면 빈 칸 하나가 늘 보임.
 * 자료는 case.story에 줄바꿈으로 이어서(옛 자료 그대로 읽힘) */
function sjStoryLines(c) { return String(c.story || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean); }
/* 한 칸 안 줄바꿈(Shift+Enter)은 자료에 \u2028로 둠 (칸 구분 \n과 안 섞이게). 칸에 보일 땐 줄바꿈 */
function sjIn(t) { return String(t).replace(/\u2028/g, '\n'); }
function sjOut(v) { return String(v || '').split('\n').map(function (x) { return x.replace(/\s+/g, ' ').trim(); }).filter(Boolean).join('\u2028'); }
function sjStoryHtml(c, live) {
  var L = sjStoryLines(c), ro = live ? '' : ' readonly', nw = ui.sjNew && ui.sjNew.cid === c.id ? ui.sjNew.at : -1;
  var h = '<div class="sjst">' + (L.length || nw >= 0 ? '<div class="sjt sjstk">' : '');
  L.forEach(function (t, i) {
    if (live && nw === i) h += '<textarea rows="1" class="sjsl sjnew autoh" data-fk="sjs-' + c.id + '-m" data-id="' + c.id + '" data-i="n" data-at="' + i + '" data-e="sjsEnter" data-nl="1" placeholder="여기에 입력하고 Enter" aria-label="지금 상황 새 줄" spellcheck="false"></textarea>';
    h += '<div class="sjsr"><textarea rows="1" class="sjsl autoh" data-fk="sjs-' + c.id + '-' + i + '" data-id="' + c.id + '" data-i="' + i + '" data-e="sjsEnter" data-c="sjsSet" data-nl="1" aria-label="지금 상황 ' + (i + 1) + '번째 줄" spellcheck="false"' + ro + '>' + esc(sjIn(t)) + '</textarea>' + (live && !TOUCH ? '<button type="button" class="xdel sjx" data-a="sjsDel" data-id="' + c.id + '" data-i="' + i + '" title="이 줄만 지우기 (Ctrl+Z로 되돌리기)" aria-label="이 줄만 지우기">✕</button>' : '') + '</div>';
  });
  if (L.length || nw >= 0) h += '</div>';   // 줄 칸들은 할 일과 같은 회색 홈 안의 흰 타일
  /* 맨 아래 입력줄은 할 일 칸과 똑같이 늘 있음. 그 아래 빈 곳 어디를 눌러도 이 입력줄로 */
  if (live) h += '<textarea rows="1" class="qline sjq autoh" data-fk="sjs-' + c.id + '-n" data-id="' + c.id + '" data-i="n" data-at="' + L.length + '" data-e="sjsEnter" data-nl="1" placeholder="여기에 입력하고 Enter" aria-label="지금 상황 새 줄" spellcheck="false"></textarea>' +
    '<div class="sjadd" data-a="sjsAdd" data-id="' + c.id + '" aria-hidden="true"></div>';
  return h + '</div>';
}
function sjStorySave(c, L) { var v = L.join('\n'); if ((c.story || '') === v) return false; c.story = v; touch('cases', c); return true; }
/* 12/17 사용자 확정: "엔터 동작은 항차관리 따라가고, 줄바꿈은 이 버전 유지". 항차관리 입력줄 · 하위 항목과 같음:
 * 맨 아래 입력줄에서 Enter = 저장하고 그 입력줄에 그대로(연달아 쓰기). 있는 줄에서 Enter = 저장하고 바로 밑에 빈 칸 + 커서.
 * 새 빈 칸에서 쓰고 Enter = 저장하고 또 밑에 빈 칸. 빈 채 Enter · 밖 누르기 = 그 빈 칸만 사라짐. Shift+Enter · Alt+Enter = 칸 안 줄바꿈 */
ENT.sjsEnter = function (el) {
  var c = IX.cs[el.getAttribute('data-id')]; if (!c) return;
  var i = el.getAttribute('data-i'), v = sjOut(el.value), L = sjStoryLines(c), nf = window.__noFocus;
  if (i === 'n') {
    var mid = el.classList.contains('sjnew'), at = Math.min(+el.getAttribute('data-at') || 0, L.length);
    if (!v) { if (mid) { ui.sjNew = null; ui.focus = ''; render(); } return; }   // 빈 칸 Enter: 끼운 칸은 사라짐, 맨 아래 입력줄은 그대로
    el.value = '';
    if (mid) { ui.sjNew = null; if (!nf) sjAfterEnter('s', c.id, at + 1, L.length + 1); }
    else ui.focus = nf ? '' : 'sjs-' + c.id + '-n';
    change(function () { L.splice(at, 0, v); sjStorySave(c, L); });
    return;
  }
  i = +i;
  if (!nf) sjAfterEnter('s', c.id, v ? i + 1 : i, v ? L.length : L.length - 1);
  if (v === L[i]) { render(); return; }
  change(function () { if (v) L[i] = v; else L.splice(i, 1); sjStorySave(c, L); });
};
CHG.sjsSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')]; if (!c) return;
  var i = +el.getAttribute('data-i'), v = sjOut(el.value), L = sjStoryLines(c);
  if (v === L[i]) return;
  change(function () { if (v) L[i] = v; else L.splice(i, 1); sjStorySave(c, L); });
};
/* 지금 상황 줄 지우기: 줄 끝 빨간 ✕(올리면 그 줄에 빨간 테) · 우클릭 메뉴 삭제. 누른 그 줄 하나만, Ctrl+Z */
ACT.sjsDel = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')], i = +el.getAttribute('data-i'); ui.pop = null; if (!c) { render(); return; }
  var L = sjStoryLines(c); if (i < 0 || i >= L.length) { render(); return; }
  change(function () { L.splice(i, 1); sjStorySave(c, L); }, '지금 상황 한 줄을 지웠어 (Ctrl+Z로 되돌리기)');
};
ACT.sjsBelow = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')], i = +el.getAttribute('data-i'); ui.pop = null; if (!c) return;
  if (i >= sjStoryLines(c).length - 1) { ui.sjNew = null; ui.focus = 'sjs-' + c.id + '-n'; } else { ui.sjNew = { cid: c.id, at: i + 1 }; ui.focus = 'sjs-' + c.id + '-m'; }
  render();
};
function sjsPop() {
  var P = ui.pop, c = IX.cs[P.cid], t = c ? sjIn(sjStoryLines(c)[P.i] || '') : '';
  return '<div class="pop ipop" data-ay="' + (P.ay != null ? P.ay : -1) + '" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px"><div class="ph tx" style="max-width:260px">' + esc(t) + '</div>' +
    '<button data-a="sjsBelow" data-id="' + P.cid + '" data-i="' + P.i + '">아래에 줄 추가</button>' +
    '<button class="pdel" data-a="sjsDel" data-id="' + P.cid + '" data-i="' + P.i + '">삭제 <span class="mut">(Ctrl+Z로 되돌리기)</span></button></div>';
}
document.addEventListener('contextmenu', function (e) {
  var r = SJ && e.target.closest && e.target.closest('.sjsr'); if (!r) return;
  var ta = r.querySelector('textarea'); if (!ta || ta.readOnly) return;
  if (document.activeElement === ta && ta.selectionStart !== ta.selectionEnd) return;   // 글을 골라 둔 채면 브라우저 메뉴(복사 등)
  if (document.activeElement === ta) ta.blur();
  e.preventDefault(); e.stopImmediatePropagation();
  var lr = r.getBoundingClientRect();
  ui.pop = { type: 'sjs', cid: ta.getAttribute('data-id'), i: +ta.getAttribute('data-i'), x: Math.max(8, Math.min(lr.left, window.innerWidth - 280)), y: Math.max(8, lr.bottom + 4), ay: lr.top };
  render();
}, true);
/* 빈 새 칸에서 밖을 누르면 칸 닫힘 (글이 있으면 공통 규칙대로 저장) */
document.addEventListener('focusout', function (e) {
  var el = e.target; if (!SJ || rendering || !el.classList || !el.classList.contains('sjnew') || (el.value || '').trim()) return;
  setTimeout(function () { if (document.activeElement === el || !ui.sjNew) return; ui.sjNew = null; render(); }, 0);
});
ACT.sjsAdd = function (el, e) {
  if (e) e.stopPropagation();
  var q = document.querySelector('[data-fk="sjs-' + el.getAttribute('data-id') + '-n"]'); if (q) q.focus();
};

/* 줄 끌기 (항차관리와 같음: 같은 건 안 순서 바꾸기 · 다른 건 위에 놓으면 그 건으로 · 오른쪽으로 끌면 하위로).
 * 신규 수주는 칸이 하나라 누구 차례(딱지)는 그대로 둠. 순서는 it.sjo (없으면 만든 순서) */
function sjCmp(a, b) {
  var x = a.sjo, y = b.sjo;
  if (x != null && y != null && x !== y) return x - y;
  if ((x != null) !== (y != null)) return x != null ? -1 : 1;
  return (a.c || 0) - (b.c || 0);
}
if (SJ) {
  var sjDropOrig = dropItem;
  dropItem = function (td, it, at) {
    var tgt = at && IX.item[at.id];
    if (tgt && at.pos === 'into') return sjDropOrig(td, it, at);
    var cid = td.getAttribute('data-id'); if (!IX.cs[cid]) { render(); return; }
    var same = it.caseId === cid;
    if (same && !tgt) { render(); return; }
    change(function () {
      if (!same) {
        var kids = subTree(it), set = {}; set[it.id] = 1; kids.forEach(function (x) { set[x.id] = 1; });
        it.ref = ''; it.also = []; it.parent = '';
        [it].concat(kids).forEach(function (x) {
          x.caseId = cid; x.stepId = ''; delete x.sjo;
          if (x !== it && x.ref && !set[x.ref]) x.ref = '';
          touch('items', x);
          doc.logs.forEach(function (l) { if (l.itemId === x.id && !l.del) { l.caseId = cid; l.stepId = ''; l.u = now(); } });
        });
      }
      if (tgt) {
        var tp = nestedIn(tgt);
        if (tp && tp.id !== it.id && !isUnder(tp, it)) it.parent = tp.id; else if (!tp) it.parent = '';
        var list = itemsOf(cid).filter(function (x) { return !x.del && x.id !== it.id; }).sort(sjCmp), i = list.indexOf(tgt);
        list.splice(i < 0 ? list.length : at.pos === 'after' ? i + 1 : i, 0, it);
        list.forEach(function (x, k) { if (x.sjo !== k) { x.sjo = k; touch('items', x); } });
      }
      touch('items', it); ui.sel = cid;
    }, same ? '순서를 바꿨어' : '옮겼어: ' + it.text);
  };
}

/* ───── 엑셀 칸처럼 — 두 앱 공통 (12/17 사용자: "하나 작성하다가 엔터 치면 그 상태에서 방향키로 위아래 모듈들 왔다갔다, F2 누르면 또 재작성. 엑셀의 셀이라고 생각하라고"
 *  + "항차관리 파일은 왜 엔터하고 모듈 방향키로 왔다 갔다 그런 거 다 안 돼 있냐")
 * 칸 = 줄 하나(신규 수주는 지금 상황 한 줄도). 있는 칸을 고치다 Enter = 저장하고 같은 칸(열) 바로 아래 줄이 '골라진' 상태(고치는 중 아님, 남색 테).
 * 골라진 상태: ↑↓ = 같은 열 위아래(카드를 넘어 계속), ←→ = 옆 열(가장 가까운 높이의 줄), F2 · Enter = 고치기(커서 글 끝), 글자 치기 = 고치기 시작,
 * Delete = 그 줄 지우기(Ctrl+Z), Esc = 고르기 풀기. 입력줄에 닿으면 거기서 바로 쓰기. 빈 입력줄에서 방향키 = 옆 칸으로. 마우스로 누르면 고르기 풀림 */
ui.cur = null;   // {t:'s', cid, i} | {t:'i', id}
var XC_COLS = SJ ? ['s', 'me'] : ['in', 'me', 'cu'];
function sjAfterEnter(t, cid, nx, n) {
  if (nx < n) { ui.cur = { t: 's', cid: cid, i: nx }; ui.focus = ''; var ae = document.activeElement; if (ae && ae.blur && ae.tagName === 'TEXTAREA') { window.__noFocus = true; try { ae.blur(); } finally { window.__noFocus = false; } } }
  else { ui.cur = null; ui.focus = 'sjs-' + cid + '-n'; }
}
function xcCol(el) {
  if (el.closest('.sjst')) return 's';
  var c = el.closest('.cell'); if (!c) return '';
  return c.classList.contains('c-in') ? 'in' : c.classList.contains('c-cu') ? 'cu' : 'me';
}
/* 화면에 보이는 칸 전부, 위에서 아래 순서 (판 칸은 grid-row로 놓여서 글 순서와 화면 순서가 다를 수 있음) */
function sjCells() {
  var L = [].slice.call(document.querySelectorAll('.main .sjsr, .main .sjq, .main .lanes .ln[data-id], .main .lanes textarea.qline')).filter(function (x) { return x.offsetParent !== null; });
  var T = L.map(function (x) { var r = x.getBoundingClientRect(); return { el: x, t: r.top, l: r.left }; });
  T.sort(function (a, b) { return a.t - b.t || a.l - b.l; });
  return T.map(function (x) { return x.el; });
}
function xcVert(el, dir) {   // 같은 열의 위 · 아래 칸
  var col = xcCol(el), L = sjCells().filter(function (x) { return xcCol(x) === col; }), j = L.indexOf(el);
  return j < 0 ? null : L[j + dir] || null;
}
function xcSide(el, dir) {   // 옆 열에서 높이가 가장 가까운 칸 (같은 카드 안)
  var lz = el.closest('.lanes'), k = XC_COLS.indexOf(xcCol(el)), col = XC_COLS[k + dir]; if (!lz || k < 0 || !col) return null;
  var y = el.getBoundingClientRect().top, best = null, bd = 1e9;
  sjCells().forEach(function (x) { if (x.closest('.lanes') !== lz || xcCol(x) !== col) return; var d = Math.abs(x.getBoundingClientRect().top - y); if (d < bd) { bd = d; best = x; } });
  return best;
}
function sjCellOf(cur) {
  if (!cur) return null;
  if (cur.t === 's') { var ta = document.querySelector('.main.sj [data-fk="sjs-' + cur.cid + '-' + cur.i + '"]'); return ta && ta.closest('.sjsr'); }
  return document.querySelector('.main .lanes .ln[data-id="' + cur.id + '"]');
}
function sjCurFrom(el) {
  if (!el) return null;
  if (el.classList.contains('sjsr')) { var ta = el.querySelector('textarea'); return { t: 's', cid: ta.getAttribute('data-id'), i: +ta.getAttribute('data-i') }; }
  if (el.classList.contains('ln')) return { t: 'i', id: el.getAttribute('data-id') };
  return null;
}
function sjMarkCur() {
  [].forEach.call(document.querySelectorAll('.main .csel'), function (x) { x.classList.remove('csel'); });
  if (!ui.cur) return;
  var el = sjCellOf(ui.cur); if (!el) { ui.cur = null; return; }
  el.classList.add('csel'); if (el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
}
function sjGo(el) {   // 칸으로 옮겨 가기: 입력줄이면 거기서 쓰기, 줄이면 고르기
  if (!el) return;
  if (el.tagName === 'TEXTAREA') { ui.cur = null; sjMarkCur(); el.focus(); return; }
  ui.cur = sjCurFrom(el); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); sjMarkCur();
}
function sjEditCur() {
  var cur = ui.cur; if (!cur) return;
  if (cur.t === 's') { var el = sjCellOf(cur), ta = el && el.querySelector('textarea'); ui.cur = null; sjMarkCur(); if (ta && !ta.readOnly) { ta.focus(); var n = ta.value.length; try { ta.setSelectionRange(n, n); } catch (x) {} } return; }
  var it = IX.item[cur.id]; ui.cur = null; if (!it) { render(); return; }
  closeFloat(); ui.editItem = it.id; ui.focus = 'tedit'; ui.focusEnd = 1; render();
}
if (!TOUCH) {
  var sjRender0 = render;
  render = function () { var r = sjRender0.apply(this, arguments); sjMarkCur(); return r; };
  var sjTeditDone0 = ENT.teditDone;
  ENT.teditDone = function (el) {   // 줄 고치다 Enter = 저장하고 같은 열 바로 아래 줄 고르기 (없으면 원래대로 입력줄)
    var it = IX.item[ui.editItem], nf = window.__noFocus, ln = it && document.querySelector('.main .lanes .ln[data-id="' + it.id + '"]');
    var nx = ln ? xcVert(ln, 1) : null; if (nx && (nx.closest('.lanes') !== ln.closest('.lanes') || !nx.classList.contains('ln'))) nx = null;
    var nid = nx && nx.getAttribute('data-id');
    sjTeditDone0(el);
    if (nf || !it) return;
    if (nid && IX.item[nid]) { ui.focus = ''; if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); ui.cur = { t: 'i', id: nid }; sjMarkCur(); }
  };
  document.addEventListener('mousedown', function (e) { if (ui.cur) { ui.cur = null; sjMarkCur(); } }, true);
  document.addEventListener('focusin', function (e) { var t = e.target; if (ui.cur && t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) { ui.cur = null; sjMarkCur(); } }, true);   // 글 칸에 들어가면 고르기 풀림
  document.addEventListener('keydown', function (e) {
    if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey && !/^(F2)$/.test(e.key) && e.key.length > 1) return;
    var a = document.activeElement, k = e.key, AR = { ArrowUp: 1, ArrowDown: 1, ArrowLeft: 1, ArrowRight: 1 };
    /* 빈 입력줄에서 방향키 = 옆 칸으로 */
    if (AR[k] && a && a.tagName === 'TEXTAREA' && (a.classList.contains('sjq') || (a.classList.contains('qline') && a.closest('.lanes'))) && !a.value) {
      var t = k === 'ArrowUp' ? xcVert(a, -1) : k === 'ArrowDown' ? xcVert(a, 1) : xcSide(a, k === 'ArrowLeft' ? -1 : 1);
      if (t) { e.preventDefault(); e.stopImmediatePropagation(); sjGo(t); }
      return;
    }
    if (!ui.cur || ui.modal || ui.menu || ui.pop) return;
    if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
    var cur = sjCellOf(ui.cur); if (!cur) { ui.cur = null; return; }
    if (AR[k]) {
      e.preventDefault(); e.stopImmediatePropagation();
      var n = k === 'ArrowUp' ? xcVert(cur, -1) : k === 'ArrowDown' ? xcVert(cur, 1) : xcSide(cur, k === 'ArrowLeft' ? -1 : 1);
      if (n) sjGo(n); return;
    }
    if (k === 'F2' || k === 'Enter') { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) sjEditCur(); return; }
    if (k === 'Escape') { e.stopImmediatePropagation(); ui.cur = null; sjMarkCur(); return; }
    if (k === 'Delete' || k === 'Backspace') {
      e.preventDefault(); e.stopImmediatePropagation(); if (e.repeat) return;
      var c0 = ui.cur, lz = cur.closest('.lanes'), pick = function (x) { return x && x.tagName !== 'TEXTAREA' && x.closest('.lanes') === lz ? x : null; };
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

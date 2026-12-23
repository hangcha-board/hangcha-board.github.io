/* ───────── 전체 판 (처음 E안) ───────── */
function caseBadge(c, ci) {
  var st = stageState(c), cur = curStep(c), late = ci.me.concat(ci.wait).some(isLate);
  if (st === 'doing') return '<span class="pn' + (late ? ' late' : '') + '">' + esc(cur.no) + '</span>';
  if (st === 'none') return '<span class="pn flat' + (late ? ' late' : '') + '">–</span>';
  if (st === 'end') return '<span class="pn end">✓</span>';
  return '<span class="pn none" aria-hidden="true"></span>';
}
function hasShipDates(c) { return isLot(c) || (c.kind === 'voy' && !lotsOfOrder(c).length); }
/* 전체 판에서 바로 눌러 고치는 칸: 대수 · 운송 · 출하 · 반입 */
function efsHtml(c) {
  if (c.kind !== 'voy' && !isLot(c)) return '';
  var B = function (k, label, cls, tip) { return '<button type="button" class="ef' + (cls ? ' ' + cls : '') + '" data-a="efOpen" data-case="' + c.id + '" data-k="' + k + '" title="' + tip + ' · 눌러서 바로 고치기">' + label + '</button>'; };
  var sub = isSubCase(c);   // 항차(PO 줄 등)은 대수 · 운송을 값이 있을 때만 보임
  var h = sub && !c.qty ? '' : B('qty', c.qty ? (isLot(c) ? '' : '총 ') + esc(c.qty) + '대' : '대수 ?', c.qty ? '' : 'q', '대수');
  if (hasShipDates(c)) {
    if (!sub || c.mode) h += B('mode', c.mode ? modeName(c.mode) : '운송 ?', c.mode ? '' : 'q', '운송 방식');
    h += B('ship', '출하 ' + (c.ship ? esc(rddLabel(c.ship, 1)) : '?'), (c.ship ? 'in' : 'q') + (dateClash(c) ? ' bad' : ''), '출하일 (우리)' + (c.shipAuto ? ' · 자동' : ''));
    h += B('date', '반입 ' + (c.date ? esc(rddLabel(c.date, 1)) : '?'), (c.date ? 'cu' : 'q') + (dateClash(c) ? ' bad' : ''), '반입일 (고객사)');
  }
  return '<span class="efs">' + h + '</span>';
}
ACT.efOpen = function (el, e) {
  if (e) e.stopPropagation();
  var r = el.getBoundingClientRect(), k = el.getAttribute('data-k'), cid = el.getAttribute('data-case');
  if (ui.pop && ui.pop.type === 'ef' && ui.pop.caseId === cid && ui.pop.k === k) { ui.pop = null; render(); return; }
  ui.menu = false;
  var z = window.ZM || 1, pw = (k === 'note' ? 600 : k === 'stage' ? 560 : 340) * z, ph = (k === 'note' ? 330 : 200) * z, cc = IX.cs[cid], cu0 = cc && curStep(cc);
  ui.pop = { type: 'ef', caseId: cid, k: k, x: Math.max(8, Math.min(r.left, winW() - pw)), y: Math.max(8, Math.min(r.bottom + 6, winH() - ph)), step: cu0 ? cu0.id : '' };
  ui.focus = k === 'qty' || k === 'name' ? 'efIn' : k === 'note' ? 'nt-p-us' : ''; render();
};
function efPopHtml(p) {
  var c = IX.cs[p.caseId]; if (!c) return '';
  var k = p.k, t = caseTitle(c), body;
  if (k === 'qty') body = '<div class="pb"><input type="number" min="0" inputmode="numeric" class="inp" style="width:110px" data-fk="efIn" data-c="efQty" data-e="efDone" data-case="' + c.id + '" value="' + esc(c.qty || '') + '"><span class="mut s14">대</span></div>';
  else if (k === 'name') body = '<div class="pb"><input type="text" class="inp" style="width:260px" data-fk="efIn" data-c="efName" data-e="efDone" data-case="' + c.id + '" value="' + esc(c.name) + '"></div>';
  else if (k === 'mode') body = '<div class="pb c">' + modeBtns(c.mode, 'data-case="' + c.id + '"') + leadHint(c.mode) + '</div>';
  else if (k === 'stage') body = '<div class="pb c stgp">' + dotsHtml(c) + stepLineHtml(c) + '<div class="row"><span class="hint tx">숫자를 누르면 그 단계의 상태를 정할 수 있어.</span><button class="btn sm" data-a="caseSteps" data-id="' + c.id + '" title="이 PO의 단계만 바꿔. 틀은 그대로야">단계 수정</button></div></div>';
  else if (k === 'note') {
    var cur = curStep(c), sid = p.step && stepById(c, p.step) ? p.step : '', st = sid ? stepById(c, sid) : null;
    var others = (c.steps || []).filter(function (x) { return x.id !== (cur && cur.id) && hasNote(c, x.id); });
    var T = function (id, lab) { return '<button type="button" class="flt' + (sid === id ? ' on' : '') + '" data-a="notePick" data-id="' + id + '">' + lab + (hasNote(c, id) ? '<i class="nd"></i>' : '') + '</button>'; };
    body = '<div class="pb c ntp"><div class="row wrap" style="gap:6px">' + (cur ? T(cur.id, '지금 단계 (' + esc(cur.no) + ' ' + esc(cur.name) + ')') : '') + T('', 'PO 전체') + others.map(function (x) { return T(x.id, esc(x.no) + ' ' + esc(x.name)); }).join('') + '</div>' +
      noteBoxHtml(c, sid, 'p') + '<small class="hint">' + (st ? esc(st.no + ' ' + st.name) + ' 단계의 노트야.' : '단계와 상관없이 이 PO 전체에 대한 노트야.') + ' 쓰는 대로 저장돼. 다른 단계 노트는 자세히에서.</small></div>';
  }
  else body = '<div class="pb c" style="width:320px">' + dateSelHtml(c[k], 'data-case="' + c.id + '" data-k="' + k + '"') + (k === 'ship' && c.shipAuto ? '<small class="hint">지금은 반입일에서 자동으로 계산한 값이야. 고르면 그 값으로 고정돼.</small>' : '') + (dateClash(c) ? '<small class="hint" style="color:var(--red-t)">반입이 출하보다 빠르거나 같아.</small>' : '') + '</div>';
  var lab = { qty: '대수', name: '이름', mode: '운송 방식', ship: '출하일 (우리)', date: '반입일 (고객사)', stage: '단계', note: '노트' }[k];
  return '<div class="pop efp" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph">' + esc(t) + ' · ' + lab + '</div>' + body + '</div>';
}
CHG.efQty = function (el) { var c = IX.cs[el.getAttribute('data-case')]; if (!c) return; var v = el.value.replace(/[^\d]/g, ''); if (v === (c.qty || '')) return; change(function () { c.qty = v; touch('cases', c); }, '대수를 바꿨어'); };
CHG.efName = function (el) { var c = IX.cs[el.getAttribute('data-case')]; if (!c) return; var v = keepLine(el.value); if (!v || v === c.name) return; change(function () { c.name = v; touch('cases', c); }, '이름을 바꿨어'); };
ENT.efDone = function (el) { var f = CHG[el.getAttribute('data-c')]; if (f) f(el); ui.pop = null; render(); };
function caseSub(c, noDates, noStage) {
  var st = stageState(c), cur = curStep(c), a = [];
  if (c.kind === 'voy') { var ks = lotsOfOrder(c); if (ks.length && noDates) { /* 전체 판: 이름 옆 '항차 n'이 이미 말해 줌 */ } else if (ks.length) a.push((c.qty && !noDates ? c.qty + '대 · ' : '') + (ks.length > 1 ? ks.length + '번 나눠 납품' : '한 번에 납품')); else if (c.qty && !noDates) a.push(c.qty + '대'); }
  if (!noDates && hasShipDates(c)) { a.push((isLot(c) && c.qty ? c.qty + '대 · ' : '') + (c.mode ? modeName(c.mode) + ' · ' : '') + '출하 ' + (c.ship ? rddLabel(c.ship, 1) : '확인 필요') + ' · 반입 ' + (c.date ? rddLabel(c.date, 1) : '확인 필요')); }
  if (c.kind === 'past') a.push('지난 납품 PO'); else if (c.kind === 'misc') a.push('종합'); else if (c.kind === 'new') a.push('신규 업체 준비');
  if (noStage) { /* 단계는 옆의 단계 단추가 말해 줌 */ } else if (st === 'doing') a.push(cur.name); else if (st === 'unknown') a.push(isLot(c) ? '시작 전' : '단계 확인 필요'); else if (st === 'next') a.push('다음 단계 고르기'); else if (st === 'end') a.push('모든 단계 끝');
  var dd = ddText(c); if (dd && !(isLot(c) && dd === '일정 확인 필요')) a.push(dd);
  return a.join(' · ');
}
/* 주문 접기: 접으면 항차 줄이 숨고, 주문 줄에 항차들 숫자를 모아 보여줌 */
function isFolded(c) { return !!(ui.fold && ui.fold[c.id]); }
ACT.fold = function (el, e) { if (e) e.stopPropagation(); window.__flip = true; var id = el.getAttribute('data-id'); ui.fold = ui.fold || {}; if (ui.fold[id]) delete ui.fold[id]; else ui.fold[id] = 1; saveUi(); render(); };
ACT.coFold = function (el, e) { if (e) e.stopPropagation(); window.__flip = true; var id = el.getAttribute('data-id'); ui.coFold = ui.coFold || {}; if (ui.coFold[id]) delete ui.coFold[id]; else ui.coFold[id] = 1; saveUi(); render(); };
/* 접은 줄에 남길 숫자 */
function sumOf(cs) {
  var o = { me: 0, wait: 0, cu: 0, inn: 0, late: 0, soon: 0 }, n = now();
  cs.forEach(function (x) { if (x.closed) return; var ci = caseItems(x.id); o.me += ci.me.length; o.wait += ci.wait.length; o.cu += ci.cu.length; o.inn += ci.inn.length; ci.me.concat(ci.wait).forEach(function (it) { if (isLate(it)) o.late++; else if (it.due && (dayDiff(it.due, n) <= 0 || it.due - n < 3 * HOUR)) o.soon++; }); });
  return o;
}

/* ───────── 하위 항목: it.parent = 윗줄 id ─────────
 * 빌드 69 (사용자: "하위 항목은 모든 모듈에 필요"): 어떤 줄이든(칸 · 체크 · 흐름 · 하위 여부와 상관없이) 하위 항목을 가질 수 있고,
 * 하위마다 자기 칸(내부 회신 대기 · 내 차례 · 고객 회신 대기)과 자기 흐름(넘기기 · 잇기 · 끝)을 따로 가짐.
 * 윗줄과 같은 칸이면 윗줄 바로 밑에 └ 가지로 들여 그리고, 다른 칸이면 그 칸에 놓고 "└ 윗줄 글" 꼬리표 + 점선으로 윗줄과 이음.
 * 윗줄과 따로 체크하고 따로 지움(윗줄을 지우면 하위는 한 단계 위로 올라감) */
function parentOf2(it) {
  var p = it && it.parent && IX.item[it.parent];
  if (!p || p.del || p.caseId !== it.caseId || p.id === it.id) return null;
  for (var x = p, n = 0; x && n < 40; n++) {   // 서로가 서로의 윗줄(고리)이면 윗줄 없는 것으로
    if (x.id === it.id) return null;
    x = x.parent ? IX.item[x.parent] : null; if (x && (x.del || x.caseId !== it.caseId)) x = null;
  }
  return p;
}
function subsOf(it) { return itemsOf(it.caseId).filter(function (x) { return x.parent === it.id && !x.del && !!parentOf2(x); }).sort(function (a, b) { return (a.c || 0) - (b.c || 0); }); }
/* 그 줄 아래 전부(하위의 하위까지) */
function subTree(it) { var out = [], q = subsOf(it), n = 0; while (q.length && n++ < 3000) { var x = q.shift(); out.push(x); q = q.concat(subsOf(x)); } return out; }
function isUnder(x, top) { for (var p = parentOf2(x), n = 0; p && n < 40; p = parentOf2(p), n++) if (p.id === top.id) return true; return false; }
/* 윗줄 바로 밑에 붙어 그려지는 하위(= 윗줄과 같은 칸)의 윗줄 */
function nestedIn(x) { var p = parentOf2(x); return p && colKey(p) === colKey(x) ? p : null; }
/* 그 줄 밑에 붙어 그려지는 하위 전부(같은 칸으로만 이어진 것) */
function nestTree(it) { var out = [], q = [it], n = 0; while (q.length && n++ < 3000) { var u = q.shift(); subsOf(u).forEach(function (s) { if (colKey(s) === colKey(u)) { out.push(s); q.push(s); } }); } return out; }
function subFolded(it) { return false; }
/* 부모 바로 밑에 하위를 붙여서 순서 정리 */
function nestItems(list) {
  var ids = {}; list.forEach(function (x) { ids[x.id] = 1; });
  var out = [];
  list.forEach(function (x) {
    var p = parentOf2(x); if (p && ids[p.id]) return;   // 부모 밑에서 나옴
    out.push(x);
    if (!x.parent && !subFolded(x)) list.forEach(function (y) { if (y.parent === x.id && parentOf2(y)) out.push(y); });
  });
  return out;
}
ACT.subFold = function (el, e) { if (e) e.stopPropagation(); window.__flip = true; var id = el.getAttribute('data-id'); ui.subFold = ui.subFold || {}; if (ui.subFold[id]) delete ui.subFold[id]; else ui.subFold[id] = 1; render(); };
/* 하위 항목 달기: 줄 꼬리의 "+ 하위 항목 추가"(그 줄과 같은 칸) · 우클릭 메뉴(칸을 골라서). data-col = 'in' | 'me' | 'cu' */
ACT.addSub = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  var col = el.getAttribute('data-col') || colKey(it); if (col !== 'in' && col !== 'cu') col = 'me';
  ui.pop = null; ui.editItem = '';
  ui.add = { caseId: it.caseId, side: col === 'me' ? 'me' : 'wait', ref: '', parent: it.id, text: '', who: col === 'me' ? '' : col, until: '', after: '', afterText: '', noParse: false };
  ui.focus = 'add'; selectCase(it.caseId, true, true);
};
ACT.addNoParent = function () { if (ui.add) { ui.add.parent = ''; ui.focus = 'add'; render(); } };
ACT.unSub = function (el) { var it = IX.item[el.getAttribute('data-id')]; if (it) change(function () { it.parent = ''; touch('items', it); }, '하위에서 뺐어'); };
var ICO_L = '<svg class="harr" viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H3m4-4L3 8l4 4"/></svg>', ICO_R = '<svg class="harr" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
/* o = { d: 윗줄 밑에 몇 단계 들여 그릴지(0 = 따로 선 줄), tie: 다른 칸에 있는 윗줄(있으면 "└ 윗줄 글" 꼬리표) }. 판(41-lanes.js)이 넘겨 줌 */
/* ── 지금 할 일 (사용자 12/18 "체크 안 된 것 중 제일 위가 지금 할 일", 두 앱 · P/O(카드)마다 하나) ──
 * 순서 = 화면 순서(윗줄 → 그 하위 → 다음 윗줄, 모듈은 층 순서, 만약 · 끝낸 · 안 됨 줄은 건너뜀). 체크 안 된 첫 줄이 지금.
 * 틀리면 우클릭 "지금 할 일로 지정"(c.nowIt, 그 줄을 체크하면 저절로 풀림) · "자동으로 되돌리기". 표시 = 주황 동그라미(번호 줄은 번호가 주황) */
var NOWC = {};
/* 직접 지정한 줄: c.nowIt. 옛 Task2~4 지정(c.nowItTk)은 그 뒤 차례(수주 157: Task 칸 하나로 합침). 새로 지정하거나 자동으로 되돌리면 옛 것은 지움 */
function nowPins(c) { var m = (c && c.nowItTk) || {}; return c ? [c.nowIt, m['2'], m['3'], m['4']].filter(Boolean) : []; }
function nowPinSet(c, id) { if (id) c.nowIt = id; else delete c.nowIt; delete c.nowItTk; }
function nowOrder(cid) {
  var out = [];
  if (SJ) {
    var walk = function (x) { if (x.ended || sjK(x) === 'ev') return; out.push(x); sjSubs(x).forEach(walk); };
    sjTops(cid).forEach(function (t) {
      if (t.ended) return;
      if (!sjIsHead(t)) { walk(t); return; }
      sjLayers(t).forEach(function (ly) { if (ly.items) ly.items.forEach(walk); });
    });
    return out;
  }
  var ci = caseItems(cid);
  [ci.me, ci.inn, ci.cu].forEach(function (L) { nestItems(L).forEach(function (x) { if (!x.ended) out.push(x); }); });
  return out;
}
function nowOpen(x) { return x && !x.del && !x.ended && !(SJ && !x.text) && showSide(x) !== 'done' && !(SJ && (sjDone(x) || x.fail || sjRole(x) === 'if')); }
function nowLineId(cid) {
  if (!cid || tplIsCase(cid)) return '';   // 모듈 틀(54-modtpl.js) 안은 '지금 할 일' 칠하지 않음
  if (NOWC[cid] != null) return NOWC[cid];
  var id = nowPins(IX.cs[cid]).filter(function (p) { var x = IX.item[p]; return x && x.caseId === cid && nowOpen(x); })[0] || '';
  if (!id) { var L = nowOrder(cid); for (var i = 0; i < L.length; i++) if (nowOpen(L[i])) { id = L[i].id; break; } }
  return (NOWC[cid] = id);
}
function nowPinned(it) { var c = it && IX.cs[it.caseId]; return !!(c && nowPins(c).indexOf(it.id) >= 0 && nowLineId(c.id) === it.id); }
ACT.nowSet = function (el, e) {
  if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')], c = it && IX.cs[it.caseId]; ui.pop = null; if (!it || !c || !nowOpen(it)) { render(); return; }
  change(function () { nowPinSet(c, it.id); touch('cases', c); }, '지금 할 일로 지정했어 (Ctrl+Z로 되돌리기)');
};
ACT.nowAuto = function (el, e) {
  if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')], c = it && IX.cs[it.caseId]; ui.pop = null; if (!c || !nowPins(c).length) { render(); return; }
  change(function () { nowPinSet(c, ''); touch('cases', c); }, '지금 할 일을 자동으로 되돌렸어');
};
function nowMenuHtml(it) {
  if (!nowOpen(it)) return '';
  var c = IX.cs[it.caseId], on = nowLineId(it.caseId) === it.id;
  return '<div class="psub"><span class="psl">지금 할 일</span><span class="pseg">' +
    '<button type="button" data-a="nowSet" data-id="' + it.id + '"' + (on ? ' class="on" aria-pressed="true"' : '') + '>' + (on ? '지금 할 일' + (nowPinned(it) ? ' (직접 지정)' : ' (자동)') : '이 줄을 지금 할 일로 지정') + '</button>' +
    (c && nowPins(c).length ? '<button type="button" data-a="nowAuto" data-id="' + it.id + '">자동으로 되돌리기</button>' : '') + '</span></div>';
}
function lineHtml(it, where, o) {
  var s = showSide(it), late = isLate(it), open = ui.openItem === it.id && where === 'board';
  var nestD = o && typeof o === 'object' ? (o.d || 0) : (parentOf2(it) ? 1 : 0), tie = o && typeof o === 'object' && o.tie ? o.tie : null, isSub = nestD > 0;
  var hideUrg = '';
  var chips = '';
  var txt = esc(itemText(it));
  var LF = ui.linkFrom && IX.item[ui.linkFrom], lkCls = LF ? (LF.id === it.id ? ' lsrc' : LF.caseId === it.caseId ? ' ltgt' + (linked(LF, it) ? ' lon' : '') : '') : '';
  var past = where === 'board' && (IX.kids[it.id] || []).some(function (k) { var x = IX.item[k]; return x && !x.del; });
  var lcc = SJ ? '' : linkColor(it), ht = lcc ? chainHeight(it) : 0;
  var sty = (lcc ? '--lc:' + lcc + ';' : '') + (nestD > 1 ? '--sd:' + Math.min(nestD, 3) + ';' : '');
  var isNow = where === 'board' && nowLineId(it.caseId) === it.id;
  var h = '<div class="ln' + (isNow ? ' isnow' : '') + (lcc ? ' inch t' + (ht === 0 ? 3 : ht <= 2 ? 2 : 1) : '') + (isSub ? ' subl' : '') + (tie ? ' subx' : '') + (!(SJ && o && o.ap) && pwHtml(it) ? ' haspw' : '') + (hideUrg ? ' ' + hideUrg : '') + (past ? ' cpast' : '') + (late ? ' late' : '') + (SJ && !it.text ? ' blankln' : '') + (s === 'done' ? ' done' : urgOwn(it) ? ' u-' + it.urg : '') + (open ? ' open' : '') + lkCls + (SJ ? sjLnCls(it) : '') + '"' + (sty ? ' style="' + sty + '"' : '') + ' draggable="false"' + (SJ ? ' data-sdg="1"' : ' data-dg="1"') + ' data-a="itemOpen" data-id="' + it.id + '"' + (tie ? ' data-up="' + tie.id + '"' : '') + '>';
  if (tie) h += suprHtml(tie);   // 다른 칸에 있는 윗줄 이름 (하위 항목이라는 표시)
  if (lkCls.indexOf('ltgt') >= 0) { var opp = colOf(LF) !== colOf(it); if (!opp) h = h.replace('class="ln', 'class="ln lsame'); h += '<span class="cdot' + (opp ? '' : ' sm') + '" aria-label="여기에 연결"></span>'; }
  if (isNow && !(SJ && o && o.ap && o.ap.n)) h += '<i class="nowdot" title="지금 할 일' + (nowPinned(it) ? ' (직접 지정)' : '') + '" aria-label="지금 할 일"></i>';   // 번호 줄은 번호가 주황
  h += '<input type="checkbox" data-c="itemDone" data-id="' + it.id + '"' + (s === 'done' ? ' checked' : '') + ' aria-label="' + (s === 'done' ? '다시 열기' : s === 'wait' ? '회신 받음' : '끝으로 표시') + '">';   // 회신 대기 줄도 체크 = 회신 받음
  // 하위 줄은 늘 윗줄 밑에 보이고, 끝난 하위는 끝난 줄 규칙대로 접힘 (숫자 딱지 없음)
  /* 고치는 줄 = 글 자리만 쓰는 칸으로 바뀜. 앞뒤 딱지(번호 · PIC · 날짜 · 시점 · 사람)는 그대로 둬서 글 폭 · 줄바꿈 · 높이가 안 바뀜
   * (12/19 사용자 "작성하고 있는데 화면이 위아래로 왔다갔다": 딱지가 빠지며 글 폭이 달라져 줄 수가 바뀌고, 아래 줄들이 들썩였음) */
  if (ui.editItem === it.id) return h + (SJ ? sjLnPre(it, o) : '') + lnDateHtml(it, o) + '<textarea rows="1" class="inp tedit autoh" data-nl="1" data-fk="tedit" data-c="itemRename" data-e="teditDone" data-id="' + it.id + '" aria-label="안건 고치기">' + esc(it.text) + '</textarea>' + (SJ ? sjLnPost(it, o) : '') + planbChip(it) + (SJ && o && o.ap ? '' : pwHtml(it)) + '</div>';
  if (s === 'wait' || (s === 'done' && it.prev === 'wait')) txt = txt.replace(/^\[답변대기\]\s*/, '');
  /* 누구 답인지 안 정한 옛 줄: 어림한 칸에 두고, 고객 / 내부 단추로 확정 */
  var wtag = '';   // 칸(왼쪽 내부 / 오른쪽 고객)이 곧 구분이라 따로 묻지 않음
  h += (SJ ? sjLnPre(it, o) : '') + lnDateHtml(it, o) + '<span class="tx" title="' + txt + '">' + txt + '</span>' + wtag + (SJ ? sjLnPost(it, o) : '') + planbChip(it) + (SJ && o && o.ap ? '' : pwHtml(it));   // 관리표 줄: 담당자는 앞 PIC 딱지로. SJ: 체크 칸 바로 옆에 누구 차례 딱지
  var hasWait = liveKids(it).some(function (k) { return showSide(IX.item[k]) === 'wait'; });
  /* 내 차례 → 답 기다림으로 넘기기: 방향이 곧 칸 (왼쪽 = 고객 칸, 오른쪽 = 내부 칸). 이 일은 끝으로, 그 칸에 화살표로 이어진 줄이 생김 */
  var toMeB = colKey(it) === 'me' || TOUCH ? '' : colKey(it) === 'in' ? '<button type="button" class="lwait me hov" data-a="itToMe" data-id="' + it.id + '" title="이 회신을 받고 할 일을 가운데 내 차례에 화살표로 이어 만들어" aria-label="내 차례로">' + tlab('r', '내 차례 →') + '</button>' : '<button type="button" class="lwait me hov" data-a="itToMe" data-id="' + it.id + '" title="이 회신을 받고 할 일을 가운데 내 차례에 화살표로 이어 만들어" aria-label="내 차례로">' + tlab('l', '← 내 차례') + '</button>';   // 회신 대기 줄 → 내 차례 (끝난 줄도, 몇 번이든)
  var toW = ''; if (colKey(it) === 'me' && !TOUCH) toW = '<button type="button" class="lwait in hov" data-a="itWait" data-who="in" data-id="' + it.id + '" title="회사 내부 답을 기다리는 줄을 왼쪽 칸에 화살표로 이어 만들어" aria-label="내부 답 기다리기">' + tlab('l', '← 내부') + '</button><button type="button" class="lwait cu hov" data-a="itWait" data-who="cu" data-id="' + it.id + '" title="고객 답을 기다리는 줄을 오른쪽 칸에 화살표로 이어 만들어" aria-label="고객 답 기다리기">' + tlab('r', '고객 →') + '</button>';
  /* 줄에 올리면 딱지 자리에 뜨는 단추. 자리를 미리 잡아 둬서 글을 가리거나 밀지 않음 */
  var Q = function (a, label, tip, ic) { return '<button data-a="' + a + '" data-id="' + it.id + '" title="' + tip + '"' + (ic ? ' aria-label="' + label.replace(/^\+ /, '') + '">' + tlab(ic, label) : '>' + label) + '</button>'; }, qa = '';
  /* "종료"는 뺌: 체크(끝냄)·우클릭 "끝"과 같은 일이라 겹침 */
  /* 꼬리 첫 묶음은 모든 줄 같은 함수: + 담당자 + 방식 + 하위 항목 추가.
   * 빌드 69: 하위 항목 추가는 모든 줄에 (칸 · 체크 · 흐름 · 하위 줄 가리지 않음). 누르면 그 줄 바로 밑(같은 칸)에 쓰는 칸. 다른 칸에 달려면 줄 우클릭 메뉴 */
  qa += pwQa(it) + lnDateQa(it, o);   // + 날짜 (12/18 "모든 항목에 날짜를 적을 수 있어야 해")
  if (SJ && !TOUCH) qa += sjSameBtn(it);
  qa += '<button class="tsub" data-a="addSub" data-id="' + it.id + '" title="이 줄 밑에 하위 항목 달기 (다른 칸에 달려면 줄을 우클릭)" aria-label="하위 항목 추가">' + tlab('sub', '+ 하위 항목 추가') + '</button>';

  /* 줄에 올렸을 때만 뜨는 단추들: 글 위에 겹쳐서 뜨므로 글 자리를 안 먹음.
   * 묶음 셋을 칸막이로 나눔: [이 줄 정보·구조: 회색 작은 글씨] | [흐름 이어 가기: 강조색] | [지우기] */
  var SEP = '<span class="tsep" aria-hidden="true"></span>', grp = [];
  if (qa) grp.push('<span class="tg tinfo">' + qa + '</span>');
  if (SJ) { toMeB = ''; toW = TOUCH ? '' : sjLinkBtn(it); }
  if (toMeB + toW) grp.push('<span class="tg tflow">' + toMeB + toW + '</span>');
  if (!TOUCH) grp.push('<button class="xdel" data-a="itDelete" data-id="' + it.id + '" title="' + (SJ ? '삭제하기' : '삭제하기') + ' (Ctrl+Z로 되돌리기)" aria-label="' + (SJ ? '삭제하기' : '삭제하기') + '">' + ICO.x + '</button>');
  var tail = grp.join(SEP);
  return h + (tail ? '<span class="tail">' + tail + '</span>' : '') + (SJ && !TOUCH ? '<span class="sjlkw">' + sjSameBtn(it) + sjLinkBtn(it) + '</span>' : '') + '</div>' + pwBoxHtml(it);
}
/* 다른 칸에 있는 윗줄 이름: 하위 줄 맨 위에 작게 "└ 윗줄 글" */
function suprHtml(p) { var t = esc(itemText(p)); return '<span class="supr" title="윗줄: ' + t + '">' + t + '</span>'; }
/* ───────── 안건마다 메일 붙이기: 줄의 ✉ 단추 → 줄 바로 밑에 붙여넣는 칸 (창 없음). 붙여넣는 순간 저장 ───────── */
function itemMails(it) { return logsOf(it.caseId).filter(function (l) { return l.itemId === it.id && l.from !== 'sys' && !l.del; }).sort(function (a, b) { return a.t - b.t; }); }
var FROM_WORD = { us: '보냄', cu: '받음', in: '내부', memo: '메모' };
function mailBoxHtml(it) {
  var ms = itemMails(it);
  return '<div class="mbox" data-a="noop">' +
    (ms.length ? '<div class="mlist">' + ms.map(function (l) { return '<div class="mrow"><span class="mt">' + fmtMD(l.t) + ' ' + fmtHM(l.t) + '</span><span class="chip ' + (l.from === 'cu' ? 'cu' : l.from === 'us' ? 'us' : '') + '">' + (FROM_WORD[l.from] || '메모') + '</span><span class="tx">' + esc(l.text) + '</span>' + bodyBtn(l) + '</div>' + bodyBlock(l); }).join('') + '</div>' : '') +
    '<textarea class="inp mpaste" data-fk="mbox" data-mbox="' + it.id + '" rows="3" placeholder="이 일에서 보낸 메일을 여기에 통째로 붙여넣어 (Ctrl+V). 붙여넣는 순간 저장되고 위에 바로 보여" aria-label="메일 붙여넣기"></textarea>' +
    '<div class="row"><span class="sp"></span><button type="button" class="btn sm" data-a="itMailClose">닫기</button></div></div>';
}
ACT.itMail = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var id = el.getAttribute('data-id'); ui.mailIt = ui.mailIt === id ? '' : id; ui.editItem = ''; ui.add = null;
  if (ui.mailIt) ui.focus = 'mbox'; render();
};
ACT.itMailClose = function (el, e) { if (e) e.stopPropagation(); ui.mailIt = ''; render(); };
/* 제목이 없으면 본문에서 인사말(Dear … / Hi … / 안녕하세요)을 건너뛴 첫 줄 */
function mailTitle(raw) {
  var ls = String(raw || '').split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
  var g = /^(dear|hi|hello|hey|good (morning|afternoon|evening)|to|cc|안녕|수신|참조)\b|^(dear|hi|hello)|^.{0,40}(님|께|team|팀)\s*[,，]?$|[,，]$/i;
  var s = ls.filter(function (x) { return !g.test(x); })[0] || ls[0] || '(제목 없음)';
  return s.length > 90 ? s.slice(0, 90) + '…' : s;
}
function itMailSave(it, raw) {
  raw = String(raw || ''); if (!raw.trim() || !it) return;
  var rows = parseMails(raw, it.caseId), out;
  if (rows.length) out = rows.map(function (r) { var t = new Date(r.t).getTime(); return { t: isNaN(t) ? now() : t, from: r.unsure && r.unsure.from ? 'us' : r.from, text: (r.title || '').trim() || mailTitle(r.body), body: (r.body || '').trim() }; });
  else out = [{ t: now(), from: 'us', text: mailTitle(raw), body: raw.trim() }];
  ui.logOpen = ui.logOpen || {};
  change(function () {
    out.forEach(function (o) { var l = put('logs', { id: uid(), caseId: it.caseId, stepId: it.stepId || '', itemId: it.id, t: o.t, from: o.from, text: o.text, body: o.body, sum: '', shared: o.from === 'cu' ? 'n' : '' }); if (l && out.length === 1) ui.logOpen[l.id] = 1; });
    it.m = now(); touch('items', it);
  }, '메일 ' + out.length + '통을 붙였어: ' + itemText(it));
}
document.addEventListener('paste', function (e) {
  var ta = e.target && e.target.closest && e.target.closest('textarea[data-mbox]'); if (!ta) return;
  setTimeout(function () { var v = ta.value; ta.value = ''; itMailSave(IX.item[ta.getAttribute('data-mbox')], v); }, 0);
});
document.addEventListener('keydown', function (e) {
  var ta = e.target && e.target.closest && e.target.closest('textarea[data-mbox]'); if (!ta) return;
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); var v = ta.value; ta.value = ''; itMailSave(IX.item[ta.getAttribute('data-mbox')], v); }
});
function pickRow(label, key, opts, val, act, id) {
  return '<div class="pick"><span class="pl">' + label + '</span>' + opts.map(function (o) {
    return '<button type="button" class="fl ' + (o[2] || '') + (val === o[0] ? ' on' : '') + '" data-keep="1" data-a="' + act + '" data-k="' + key + '" data-v="' + o[0] + '"' + (id ? ' data-id="' + id + '"' : '') + '>' + o[1] + '</button>';
  }).join('') + '</div>';
}
var WHO_OPTS = [['cu', '고객', 'cu'], ['in', '내부', 'in']];
var UNTIL_WAIT = [['1h', '1시간'], ['today', '오늘 안'], ['tomorrow', '내일'], ['3d', '3일'], ['', '없음']];
var UNTIL_ME = [['today', '오늘'], ['tomorrow', '내일'], ['3d', '3일'], ['', '없음']];
var AFTER_OPTS = [['mail', '재촉 메일'], ['call', '전화'], ['custom', '직접 쓰기']];
function addPreview() {
  var a = ui.add; if (!a || a.until || a.noParse) return a && a.noParse ? '<span class="hint">날짜로 안 읽고 글자 그대로 넣어.</span>' : '';
  var p = parseDue(a.text || ''); if (!p) return '';
  return '<button type="button" class="chip amber" data-keep="1" data-a="addNoParse" title="누르면 날짜로 안 읽어">' + esc(dueLabel(p.due, p.day)) + (a.side === 'wait' ? '까지' : '') + '로 잡힘 ✕</button>';
}
function addBoxHtml() {
  var a = ui.add, h = '<div class="add" data-a="noop">', par = a.ref && IX.item[a.ref];
  var pa = a.parent && IX.item[a.parent];
  if (pa) h += '<div class="row addref"><span class="tx">└ ' + esc(itemText(pa)) + '의 하위로</span><button type="button" class="lnk" data-keep="1" data-a="addNoParent">따로 쓰기</button></div>';
  if (par) h += '<div class="row addref"><i class="lk" style="background:' + (linkColor(par) || LINK_COLORS[0]) + '"></i><span class="tx">↳ ' + esc(itemText(par)) + '에 이어서</span><button type="button" class="lnk" data-keep="1" data-a="addNoRef" aria-label="잇지 않기">✕</button></div>';
  h += '<input type="text" data-fk="add" data-m="add.text" data-e="addSave" value="' + esc(a.text) + '" placeholder="여기에 입력하세요" aria-label="' + (a.side === 'wait' ? '답 기다리는 것 쓰기' : '내 차례 쓰기') + '">';
  return h + '</div>';
}
/* 하위 항목 쓰는 칸: 상자 · 안내 없이 긴 밑줄 하나. Enter = 저장하고 다음 줄, 바깥 클릭 = 저장(빈 채면 사라짐), Esc = 취소 */
/* d = 들여 그릴 단계(윗줄과 같은 칸), tie = 다른 칸에 있는 윗줄(그 칸에 따로 선 자리 + 윗줄 이름) */
function subAddHtml(d, tie) {
  return '<div class="ln ' + (tie ? 'subx' : 'subl') + ' subadd" data-a="noop"' + (!tie && d > 1 ? ' style="--sd:' + Math.min(d, 3) + '"' : '') + (tie ? ' data-up="' + tie.id + '"' : '') + '>' + (tie ? suprHtml(tie) : '') +
    '<textarea rows="1" class="subin autoh" data-fk="add" data-m="add.text" data-e="addSave" data-nl="1" aria-label="하위 항목 쓰기">' + esc(ui.add.text || '') + '</textarea></div>';
}
function unfoldTo(c) { if (!c) return; if (ui.coFold) delete ui.coFold[c.companyId]; var p = parentOf(c); if (ui.fold) { delete ui.fold[c.id]; if (p) delete ui.fold[p.id]; } }
ACT.goCase = function (el, e) {
  if (e && e.detail > 1 && el.closest('.rail')) return;
  var c = IX.cs[el.getAttribute('data-id')]; if (!c || !IX.company[c.companyId]) return;
  // 왼쪽 목록에서 건을 누르면 그 건(과 그 아래 항차 · 항차)만 크게
  closeFloat(); ui.miniView = 0; ui.miniPick = 0; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = '';
  var top = c; while (parentOf(top) && parentOf(top).companyId === c.companyId) top = parentOf(top);
  var moved = ui.co !== c.companyId || ui.only !== top.id;
  ui.co = c.companyId; ui.only = top.id; ui.railOpen = ui.railOpen || {}; ui.railOpen[c.companyId] = 1;
  if (moved) { try { history.pushState({ hcCo: c.companyId, hcOnly: top.id }, ''); } catch (x) {} }
  unfoldTo(c); ui.sel = c.id; saveUi(); render();
  if (SJ && c === top) { var sb = document.querySelector('[data-sc="board"]'); if (sb) sb.scrollTop = 0; return; }   // 수주 앱: 고른 PO의 머리 · 업체 배경이 맨 위에 보이게
  var tr = document.querySelector('.bd .crow[data-id="' + c.id + '"]') || (SJ && document.querySelector('.poh .trkr[data-id="' + c.id + '"]')); if (tr && tr.scrollIntoView) { var sbx = SJ && document.querySelector('[data-sc="board"]'), R = tr.getBoundingClientRect(), V = sbx ? sbx.getBoundingClientRect() : { top: 0, bottom: winH() }; if (!SJ || R.top < V.top || R.bottom > V.bottom) tr.scrollIntoView({ block: SJ ? 'nearest' : 'center' }); }   // 수주 105 사용자 "선택할 때 화면 안 움직이게": 보이는 줄이면 그대로   // 수주: \ud56d\ucc28 = P\u004f 머리 선적 띠의 그 줄(12/19 밤, 아래 옛 판 없음)
};
ACT.caseWork = function (el, e) { if (e) e.stopPropagation(); var id = el.getAttribute('data-id'); if (!IX.cs[id]) return; closeFloat(); ui.sel = id; ui.selStep = ''; ui.tab = 'work'; ui.add = null; saveUi(); render(); };
/* 건 칸의 단계 단추: 누르면 그 자리에서 단계를 정하는 작은 칸이 열림 */
function stageBtn(c) {
  var st = stageState(c), cur = curStep(c); if (st === 'none') return '';
  var lab = st === 'doing' ? esc(cur.name) : st === 'unknown' ? (isLot(c) ? '시작 전' : '단계 확인 필요') : st === 'next' ? '다음 단계 고르기' : '모든 단계 끝';
  return '<button type="button" class="stg ' + st + '" data-a="efOpen" data-case="' + c.id + '" data-k="stage" title="' + (st === 'doing' ? esc(cur.no + ' ' + cur.name) + ' 진행 중' : lab) + ' · 눌러서 바로 단계 정하기">' + lab + '<span class="car" aria-hidden="true">▾</span></button>';
}
function anyNote(c) { return hasNote(c, '') || (c.steps || []).some(function (s) { return hasNote(c, s.id); }); }
/* END USER: 고정 메모의 'END USER: 이름'을 눈에 띄는 딱지로. 적혀 있으면 이 건에서 업체는 AGENT */
function euHtml(c) {
  var eu = euOf(c); if (!eu) return '';
  var co = IX.company[c.companyId];
  return '<div class="eur"><button type="button" class="euc" data-a="factOpen" data-case="' + c.id + '" title="END USER(최종 고객) · 눌러서 고치기"><b>END USER</b>' + esc(eu) + '</button><span class="agt" title="이 PO는 ' + esc(co.name) + '을(를) 거쳐서 END USER에게 가">' + esc(co.name) + ' = AGENT</span></div>';
}
/* 노트: 건 전체 / 단계마다. 우리 쪽 · 고객 쪽 칸. 쓰는 대로 저장 */
function noteBoxHtml(c, sid, w) {
  var n = noteOf(c, sid) || {}, A = function (k) { return 'data-fk="nt-' + w + '-' + k + '" data-i="noteIn" data-a="noop" data-case="' + c.id + '" data-step="' + (sid || '') + '" data-k="' + k + '"'; };
  return '<div class="notes"><div class="col"><span class="chip us">우리</span><textarea class="inp note" ' + A('us') + ' aria-label="우리 쪽 노트" placeholder="우리가 할 일 · 준비 · 규칙">' + esc(n.us || '') + '</textarea></div>' +
    '<div class="col"><span class="chip cu">고객</span><textarea class="inp note" ' + A('cu') + ' aria-label="고객 쪽 노트" placeholder="고객이 할 일 · 고객 반응">' + esc(n.cu || '') + '</textarea></div></div>';
}
ACT.noteIn = function (el) {
  var c = IX.cs[el.getAttribute('data-case')]; if (!c) return;
  var sid = el.getAttribute('data-step') || '', id = c.id + '|' + sid, k = el.getAttribute('data-k') === 'cu' ? 'cu' : 'us';
  var n = IX.note[id] || { id: id, caseId: c.id, stepId: sid, us: '', cu: '' };
  if ((n[k] || '') === el.value) return; liveSnap('note-' + id + k);
  n[k] = el.value; put('notes', n); IX.note[id] = n; persist();
};
ACT.notePick = function (el) { if (ui.pop && ui.pop.type === 'ef') { ui.pop.step = el.getAttribute('data-id') || ''; ui.focus = 'nt-p-us'; render(); } };

/* ───────── 오른쪽: 고른 건 ───────── */
function logRowHtml(l, c, short) {
  var t = short ? (dayDiff(l.t, now()) === 0 ? fmtHM(l.t) : fmtMD(l.t)) : (dayDiff(l.t, now()) === 0 ? '오늘 ' + fmtHM(l.t) : fmtMDW(l.t) + ' ' + fmtHM(l.t));
  var share = l.shared === 'n' ? '<button class="chip amber" data-a="logShare" data-id="' + l.id + '" title="누르면 공유함으로">' + (l.from === 'cu' ? '내부 공유 안 함' : '고객 회신 안 함') + '</button>' : l.shared === 'y' ? '<button class="chip" data-a="logShare" data-id="' + l.id + '">' + (l.from === 'cu' ? '내부 공유함' : '고객 회신함') + '</button>' : '';
  if (l.from === 'sys') return '<div class="rc' + (short ? ' short' : '') + '"><span class="tm' + (short ? ' short' : '') + '">' + t + '</span>' + (short ? '' : fromChip('sys')) + '<span class="tx mut">' + esc(l.text) + '</span></div>';
  return '<div class="rc lg-row' + (short ? ' short' : '') + '" data-a="logEdit" data-id="' + l.id + '"><span class="tm' + (short ? ' short' : '') + '">' + t + '</span>' + fromChip(l.from) + '<span class="tx" title="' + esc(l.text + (l.sum ? ' · ' + l.sum : '')) + '">' + esc(l.text) + (l.sum ? ' <span class="mut">· ' + esc(l.sum) + '</span>' : '') + '</span>' + share + bodyBtn(l) + '</div>' + bodyBlock(l);
}
/* 메일 본문: 줄의 "본문 보기"를 누르면 그 밑에 펼침 */
function bodyBtn(l) { return l.body ? '<button type="button" class="bodyb' + (ui.logOpen && ui.logOpen[l.id] ? ' on' : '') + '" data-a="logBody" data-id="' + l.id + '">' + (ui.logOpen && ui.logOpen[l.id] ? '본문 접기 ▴' : '본문 보기 ▾') + '</button>' : ''; }
function bodyBlock(l) { return l.body && ui.logOpen && ui.logOpen[l.id] ? '<div class="mbody" data-a="noop">' + esc(l.body) + '</div>' : ''; }
ACT.logBody = function (el, e) { if (e) { e.stopPropagation(); e.preventDefault(); } var id = el.getAttribute('data-id'); ui.logOpen = ui.logOpen || {}; if (ui.logOpen[id]) delete ui.logOpen[id]; else ui.logOpen[id] = 1; render(); };
var LOG_FROM = [['memo', '메모', ''], ['cu', '고객 → 우리', 'cu'], ['us', '우리 → 고객', 'us'], ['in', '내부', 'in']];
function logAddHtml(key, ph) {
  var st = ui[key];
  return '<div class="row wrap" style="gap:6px">' + LOG_FROM.map(function (o) { return '<button type="button" class="fl ' + o[2] + (st.from === o[0] ? ' on' : '') + '" data-keep="1" data-a="logFrom" data-key="' + key + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>' +
    '<input type="text" class="qline" data-fk="' + key + '" data-m="' + key + '.text" data-e="logSave" data-key="' + key + '" value="' + esc(st.text) + '" placeholder="' + ph + '" aria-label="메일이나 메모 한 줄 쓰기">';
}
function itemCardHtml(it, c) {
  var s = showSide(it), esc_ = isEsc(it), late = isLate(it);
  var logs = logsOf(c.id).filter(function (l) { return l.itemId === it.id; }).sort(function (a, b) { return a.t - b.t; });
  var h = '<div class="card' + (late ? ' late' : '') + '" data-a="noop" data-card="' + it.id + '">';
  h += '<div class="row"><input type="text" class="inp ttl" style="flex:1" data-fk="ttl-' + it.id + '" data-c="itemRename" data-e="blur" data-id="' + it.id + '" value="' + esc(it.text) + '" aria-label="안건 이름">' + (it.side === 'wait' ? whoChip(it.who) : '') + chipHtml(esc_ ? { label: '답 없음 ' + dueChip(it).label, cls: 'red' } : dueChip(it)) + '<button class="btn txt sm" data-a="itemClose">접기</button></div>';
  if (esc_) h += '<div class="rc short"><span class="tm short">' + fmtHM(it.due) + '</span><span class="tx" style="color:var(--red-t)">답 없음. 내 차례로 넘어옴: ' + esc(afterWord(it)) + '</span></div>';
  var lcol = linkColor(it) || LINK_COLORS[0], chipOf = function (o, unlinkId) { return '<span class="chip line" style="gap:4px;max-width:100%"><i class="lk" style="background:' + lcol + '"></i><span class="tx">' + esc(itemText(o)) + '</span><button class="lnk" style="color:var(--t3);text-decoration:none" data-a="unlink" data-id="' + unlinkId + '" aria-label="끊기">✕</button></span>'; };
  var nexts = (IX.kids[it.id] || []).map(function (k) { return IX.item[k]; }).filter(Boolean);
  var cands = itemsOf(c.id).filter(function (x) { return x.id !== it.id && !x.del && !isAncestor(it, x); });
  var curRef = predOf(it) ? it.ref : '';
  h += '<div class="pick"><span class="pl">앞 줄</span><select class="inp sel" style="flex:1;min-width:0" data-c="itemRef" data-id="' + it.id + '" aria-label="이 줄 바로 앞 줄"><option value="">없음 (흐름의 시작)</option>' + cands.map(function (x) { return '<option value="' + x.id + '"' + (x.id === curRef ? ' selected' : '') + '>' + (colOf(x) === 'wait' ? (whoOf(x) === 'in' ? '[내부 답] ' : '[고객 답] ') : '[내 차례] ') + esc(itemText(x)) + '</option>'; }).join('') + '</select></div>';
  if (parentOf2(it)) h += '<div class="row wrap" style="gap:6px"><span class="pl">하위</span><span class="tx">' + esc(itemText(parentOf2(it))) + '의 하위</span><button class="btn sm" data-a="unSub" data-id="' + it.id + '">하위에서 빼기</button></div>';
  if (nexts.length) h += '<div class="row wrap" style="gap:6px"><span class="pl">다음 줄</span>' + nexts.map(function (o) { return chipOf(o, o.id); }).join('') + '</div>';
  h += logs.map(function (l) { return logRowHtml(l, c, true); }).join('');
  if (it.side === 'wait') {
    var aft = it.after === 'call' || it.after === 'mail' || !it.after ? it.after : 'custom';
    h += pickRow('누구 답', 'who', WHO_OPTS, it.who, 'itPick', it.id) +
      '<div class="pick"><span class="pl">언제까지</span>' + UNTIL_WAIT.map(function (o) { return '<button type="button" class="fl' + ((it.due ? it.wk : '') === o[0] && (o[0] || !it.due) ? ' on' : '') + '" data-a="itPick" data-k="until" data-v="' + o[0] + '" data-id="' + it.id + '">' + o[1] + '</button>'; }).join('') + dueInput(it) + '</div>' +
      pickRow('지나면', 'after', AFTER_OPTS, aft || '', 'itPick', it.id);
    if (aft === 'custom') h += '<input type="text" class="inp" data-fk="aft-' + it.id + '" data-c="itemAfter" data-e="blur" data-id="' + it.id + '" value="' + esc(it.after === 'custom' ? '' : it.after) + '" placeholder="기한이 지나면 할 일" aria-label="지나면 할 일">';
  } else if (it.side === 'me') {
    h += '<div class="pick"><span class="pl">언제까지</span>' + UNTIL_ME.map(function (o) { return '<button type="button" class="fl' + ((it.due ? it.wk : '') === o[0] && (o[0] || !it.due) ? ' on' : '') + '" data-a="itPick" data-k="until" data-v="' + o[0] + '" data-id="' + it.id + '">' + o[1] + '</button>'; }).join('') + dueInput(it) + '</div>';
  }
  h += '<div class="row wrap">';
  var B = function (a, t, cls) { return '<button class="btn md ' + (cls || '') + '" data-a="' + a + '" data-id="' + it.id + '">' + t + '</button>'; };
  if (esc_) h += B('itReply', '회신 필요') + B('itRetry', retryWord(it)) + B('itDone', '종료');
  else if (s === 'wait') h += B('itReply', '회신 필요', 'edit') + B('itDone', '종료') + B('itToMe', '내 차례로');
  else if (s === 'me') h += B('itDone', '끝') + '<button class="btn md edit" data-a="itAsk" data-who="cu" data-id="' + it.id + '">+ 고객 회신 대기</button><button class="btn md edit" data-a="itAsk" data-who="in" data-id="' + it.id + '">+ 내부 회신 대기</button>' + (it.parent ? '' : B('addSub', '+ 하위'));
  else h += B('itReopen', '다시 열기');
  if (s !== 'done') h += '<button class="btn md" data-a="linkStart" data-id="' + it.id + '">연결하기</button>';
  h += '<button class="btn md txt danger sp" data-a="itDelete" data-id="' + it.id + '">삭제하기</button></div>';
  if (s !== 'done') h += logAddHtml('itLog', '여기에 입력하세요');
  return h + '</div>';
}
function dueInput(it) {
  return '<input type="datetime-local" class="inp due" data-c="itemDue" data-id="' + it.id + '" value="' + (it.due ? toLocalInput(it.due) : '') + '" aria-label="날짜와 시간 직접 고르기">';
}
/* 안건 번호: 열린 줄 1, 2, 3 … / 하위 일 1-1, 1-2 … (끝난 줄은 번호 없음) */
function itemNums(ordered) {
  var out = {}, n = 0, k = {};
  ordered.forEach(function (it) { if (showSide(it) === 'done') return; var p = parentOf2(it); if (p && out[p.id]) { k[p.id] = (k[p.id] || 0) + 1; out[it.id] = out[p.id] + '-' + k[p.id]; } else out[it.id] = String(++n); });
  return out;
}
function sideListHtml(list, c) {
  var ordered = nestItems(list), nums = itemNums(ordered);
  return ordered.map(function (it) { return lineHtml(it, 'side', nums[it.id]); }).join('');
}
function stepLineHtml(c) {
  var st = stageState(c), cur = curStep(c);
  if (st === 'none') return '';
  if (st === 'doing') {
    var nx = nextTodo(c, cur);
    return '<div class="stepln"><span class="pn">' + esc(cur.no) + '</span><strong class="tx" title="' + esc(cur.name + (cur.note ? ' · ' + cur.note : '')) + '">' + esc(cur.name) + '</strong><span class="chip blue">진행 중</span>' +
      '<button class="btn md pri" data-a="stepDone" data-id="' + c.id + '">' + (nx ? '완료하고 ' + esc(nx.no) + '번으로' : '완료') + '</button><button class="btn md" data-a="stepSkip" data-id="' + c.id + '">건너뜀</button></div>';
  }
  if (st === 'end') return '<div class="stepln"><span class="pn end">✓</span><strong class="tx">모든 단계가 끝났어</strong><button class="btn md" data-a="caseClose" data-id="' + c.id + '">끝난 PO로 접기</button></div>';
  return '<div class="stepln"><strong class="nw">' + (st === 'unknown' ? '지금 단계 확인 필요' : '다음 단계를 골라줘') + '</strong><span class="hint tx">위 숫자를 눌러 지금 단계로 정해.</span></div>';
}
function dotsHtml(c) {
  if (!(c.steps || []).length) return '';
  return '<div class="dots">' + c.steps.map(function (s) {
    return '<button class="d ' + (s.st === 'done' ? 'done' : s.st === 'doing' ? 'now' : s.st === 'skip' ? 'skip' : '') + '" data-a="stepPop" data-case="' + c.id + '" data-id="' + s.id + '" title="' + esc(s.no + ' ' + s.name) + '" aria-label="' + esc(s.no + ' ' + s.name) + '">' + esc(s.no) + '</button>';
  }).join('') + '</div>';
}
function caseHeadHtml(c, big) {
  var co = IX.company[c.companyId], tpl = IX.tpl[c.tplId], dd = ddText(c), t = parseYmd(c.date);
  var info = [t ? fmtFull(t).replace(/^(\d+)\.(\d+)\.(\d+)/, '$1.$2.$3') + (c.kind === 'voy' ? ' 납품' : '') : '', c.desc || '', c.ref || ''].filter(Boolean).join(' · ');
  var par = parentOf(c);
  var kn = par ? co.name + ' · ' + par.name + ' 의 항차' : co.name + ' · ' + kindName(c.kind) + (tpl ? ' · ' + tpl.name : '');
  if (par || c.kind === 'voy') info = [c.qty ? c.qty + '대' : '', par || (c.kind === 'voy' && !lotsOfOrder(c).length) ? '출하 ' + (c.ship ? rddLabel(c.ship) : '확인 필요') + ' · 반입 ' + (c.date ? rddLabel(c.date) : '확인 필요') : '', c.desc || ''].filter(Boolean).join(' · ');
  return '<div class="chead"><div class="crumb"><span class="tx" title="' + esc(kn) + '">' + esc(kn) + '</span>' +
    (par ? '<button class="btn sm" data-a="select" data-id="' + par.id + '">' + (par.kind === 'voy' ? 'PO 보기' : '윗 항목 보기') + '</button>' : '') + (big ? '' : '<button class="btn sm" data-a="tab" data-v="work" title="PO 작업판에서 크게 보기">크게 보기</button>') +
    '<button class="btn sm" data-a="caseSteps" data-id="' + c.id + '" title="이 PO의 단계만 바꿔. 틀은 그대로야">단계 수정</button>' +
    '<button class="btn sm edit" data-a="caseEdit" data-id="' + c.id + '" title="PO 이름 · 종류 · 날짜 · 설명">수정</button></div>' +
    '<div class="ctitle"><h2>' + esc(c.name) + '</h2>' + (dd ? '<span class="chip' + (/지남|빠름/.test(dd) ? ' red' : '') + '">' + dd + '</span>' : '') + '</div>' +
    (info ? '<div class="cinfo">' + esc(info) + '</div>' : '') + '</div>';
}
function doneTail(list, c) { return list.slice(0, 30).map(function (it) { return lineHtml(it, 'side'); }).join(''); }
function itemsSecHtml(c, ci, lg) {
  var S = function (col, name, list, done, tip, first) {
    return '<div class="sh shc-' + col + '"' + (first ? '' : ' style="margin-top:8px"') + '><span>' + name + '</span><span class="n">' + list.length + '</span></div>' + sideListHtml(list, c) + doneTail(done, c) +
      '<input type="text" class="qline' + (lg ? ' lg' : '') + '" data-fk="qa-' + col + '" data-m="qadd.' + col + '" data-e="quickAdd" data-col="' + col + '" value="' + esc(ui.qadd[col] || '') + '" placeholder="여기에 입력하세요" title="' + tip + '을 쓰고 Enter" aria-label="' + name + ' 쓰기">';
  };
  return S('me', '내 차례', ci.me, ci.meDone, '내가 할 일', 1) + S('cu', '고객 회신 대기', ci.cu, ci.cuDone, '고객에게서 기다리는 답') + S('in', '내부 회신 대기', ci.inn, ci.inDone, '회사 내부에서 기다리는 답');
}
function noteOf(c, stepId) { return IX.note[c.id + '|' + (stepId || '')] || null; }
function hasNote(c, stepId) { var n = noteOf(c, stepId); return !!(n && ((n.us || '').trim() || (n.cu || '').trim())); }
/* 납품 항차: 한 줄에 하나. 대수 · 운송 · 출하 · 반입은 전체 판과 같은 딱지를 눌러 그 자리에서 고침 */
function lotListHtml(o) {
  if (isLot(o)) return '';
  var ks = lotsOfOrder(o), sum = ks.reduce(function (a, x) { return a + (parseInt(x.qty, 10) || 0); }, 0);
  var rowOf = function (x) {
    var ci = caseItems(x.id), st = stageState(x), cur = curStep(x), dd = ddText(x), late = /지남/.test(dd) && st !== 'end';
    return '<div class="lr" data-a="select" data-id="' + x.id + '" title="' + esc(x.name + (st === 'none' ? '' : ' · ' + (st === 'end' ? '끝' : cur ? cur.name : '시작 전')) + (dd ? ' · ' + dd : '')) + '">' + caseBadge(x, ci) + '<strong class="lrn">' + esc(x.name) + '</strong>' + efsHtml(x) +
      (dateClash(x) ? '<span class="chip red nw">반입이 출하보다 빠름</span>' : late ? '<span class="chip red nw">' + esc(dd) + '</span>' : '') +
      '<span class="lrc">' + [ci.me.length ? '내 ' + ci.me.length : '', ci.wait.length ? '기다림 ' + ci.wait.length : ''].filter(Boolean).join(' · ') + '</span></div>';
  };
  if (o.kind !== 'voy') {   // 항차: PO처럼 메일 · 메모 · 단계를 따로 굴릴 것마다 한 줄
    return '<div class="sec" style="gap:2px"><div class="sh"><span>항차</span><span class="n">' + ks.length + '</span></div>' + ks.map(rowOf).join('') +
      '<input type="text" class="qline" data-fk="sub-' + o.id + '" data-id="' + o.id + '" data-e="subAdd" placeholder="여기에 입력하세요" title="따로 챙길 항차마다 한 줄. 전체 판에서 이 PO 아래에 줄이 생겨" aria-label="항차 추가"></div>';
  }
  var h = '<div class="sec" style="gap:2px"><div class="row" style="margin-bottom:4px"><div class="sh"><span>납품 항차</span><span class="n">' + (o.qty ? '총 ' + esc(o.qty) + '대' + (sum && sum !== +o.qty ? ' · 항차 합 ' + sum + '대' : '') : ks.length ? '항차 합 ' + sum + '대' : '') + '</span></div><button class="btn sm sp" data-a="lotAdd" data-id="' + o.id + '">' + ICO.plus + '항차</button></div>';
  if (!ks.length) return h + '<span class="hint">한 번에 보내는 PO야. 나눠 보내게 되면 + 항차를 눌러. 누를 때마다 한 줄씩(1차, 2차 …) 생기고, 1차는 지금 날짜 · 대수를 그대로 가져가.</span></div>';
  return h + ks.map(rowOf).join('') + '</div>';
}
function x0msg(o) { if (SJ) return '장비 줄을 더했어'; return lotsOfOrder(o).length ? lotNo(lotsOfOrder(o).length) + '를 더했어' : '1차를 만들었어. 나눠 보내면 + 항차를 한 번 더'; }
ACT.lotAdd = function (el) {
  var o = IX.cs[el.getAttribute('data-id')]; if (!o) return;
  var x; change(function () {
    var n = lotsOfOrder(o).length;
    /* 한 번 누르면 딱 한 줄. 처음엔 지금 날짜 · 대수를 그대로 가진 1차, 그다음부터 2차 · 3차 … */
    x = n ? addLotCase(o, n, '', '', '') : addLotCase(o, 0, o.qty || '', o.date || '', o.ship || '', o.mode || '', o.shipAuto);
    if (SJ) { x.name = ''; touch('cases', x); }   // 장비 이름은 사람이 씀 (1차 · 2차 아님)
    o.closed = false; touch('cases', o);
  }, x0msg(o));
  if (x) { if (ui.fold) delete ui.fold[o.id]; ui.editCase = x.id; ui.newCase = x.id; ui.focus = 'cedit'; selectCase(x.id, false, true); var inp = document.querySelector('[data-fk="cedit"]'); if (inp) inp.select(); }   // 새 항차 줄 이름칸에 바로 커서 (n차 선택된 채)
};

/* ───────── 안건 동작 ───────── */
ui.qadd = { me: '', cu: '', 'in': '' }; ui.itLog = { from: 'memo', text: '' };
ACT.noop = function () {};
ACT.addOpen = function (el, e) {
  if (el.classList.contains('cell') && el.querySelector('.qline')) { if (ui.sel && ui.tab === 'board') clearSel(); return; }   // 입력줄이 늘 있는 칸의 빈 자리 = 빈 자리: 고르지 않고 풀기만
  var id = el.getAttribute('data-id'), side = el.getAttribute('data-side'), who = side === 'wait' ? (el.getAttribute('data-who') === 'in' ? 'in' : 'cu') : '';
  if (ui.add && ui.add.caseId === id && ui.add.side === side && (ui.add.who || '') === who) return;
  ui.add = { caseId: id, side: side, text: '', who: who, until: '', after: '', afterText: '', noParse: false };
  ui.focus = 'add';
  selectCase(id, true, true);
};
ACT.addPick = function (el) {
  var k = el.getAttribute('data-k'), v = el.getAttribute('data-v'), a = ui.add; if (!a) return;
  a[k] = a[k] === v && k !== 'who' ? '' : v;
  ui.focus = k === 'after' && a.after === 'custom' ? 'addAfter' : 'add';
  render();
};
ACT.addPrev = function () { var el = document.getElementById('addPrev'); if (el) el.innerHTML = addPreview(); };
ACT.addNoParse = function () { if (ui.add) { ui.add.noParse = true; ui.focus = 'add'; render(); } };
function newItem(caseId, side, text, o) {
  var c = IX.cs[caseId], cur = c && curStep(c), stepId = (o && o.stepId) || (cur ? cur.id : '');
  var due = 0, day = 0, wk = (o && o.until) || '';
  if (wk) { var d = dueFromKind(wk); due = d.due; day = d.day; }
  else if (!(o && o.noParse)) { var p = parseDue(text); if (p) { text = p.text; due = p.due; day = p.day; } }
  var it = { id: uid(), caseId: caseId, stepId: stepId, text: text, side: side, who: side === 'wait' ? ((o && o.who) === 'in' ? 'in' : 'cu') : '', due: due, day: day, wk: wk, after: side === 'wait' ? (o && o.after) || '' : '', c: now(), m: now() };
  var par = o && o.ref && IX.item[o.ref];
  if (par && par.caseId === caseId) { it.ref = par.id; if (par.stepId && !(o && o.stepId)) it.stepId = par.stepId; }
  var pp = o && o.parent && IX.item[o.parent];
  if (pp && !pp.del && pp.caseId === caseId) it.parent = pp.id;   // 빌드 69: 하위 항목은 어느 줄 밑에든, 어느 칸으로든
  put('items', it);
  return it;
}
ENT.addSave = function () {
  var a = ui.add; if (!a) return;
  var text = lineText(a.text); if (!text) return;
  var after = a.after === 'custom' ? (a.afterText || '').trim() : a.after;
  /* 다른 곳을 눌러 저장된 거면(초점 빠짐) 쓰는 칸은 닫음. Enter로 저장했을 때만 바로 다음 빈 칸 (12/17 사용자: "빈 공간 클릭하면 그냥 없어지게") */
  ui.add = window.__noFocus ? null : { caseId: a.caseId, side: a.side, ref: a.ref || '', parent: a.parent || '', text: '', who: a.who || '', until: '', after: '', afterText: '', noParse: false };
  ui.focus = ui.add ? 'add' : '';
  change(function () { newItem(a.caseId, a.side, text, { who: a.who, until: a.until, after: after, noParse: a.noParse, ref: a.ref, parent: a.parent }); });
};
ENT.quickAdd = function (el) {
  var col = el.getAttribute('data-col'), side = col === 'me' ? 'me' : 'wait', text = (ui.qadd[col] || '').trim(); if (!text || !IX.cs[ui.sel]) return;
  ui.qadd[col] = ''; ui.focus = 'qa-' + col;
  change(function () { newItem(ui.sel, side, text, { stepId: ui.tab === 'work' ? ui.selStep : '', who: col }); });
};
ENT.blur = function (el) { el.blur(); };
/* 12/17 (사용자: "커서를 저기 두고 클릭하면 저기에 커서가 생겨야지"): 줄 글을 누른 글자 자리 = 고치기 시작할 때 커서 자리. 글 밖(빈 곳)을 누르면 글 끝 */
function clickCaret(e, tx, full) {
  if (!e || !tx || !tx.contains(e.target)) return null;
  var node, off;
  if (document.caretRangeFromPoint) { var r = document.caretRangeFromPoint(e.clientX, e.clientY); if (r) { node = r.startContainer; off = r.startOffset; } }
  else if (document.caretPositionFromPoint) { var q = document.caretPositionFromPoint(e.clientX, e.clientY); if (q) { node = q.offsetNode; off = q.offset; } }
  if (!node || !tx.contains(node)) return null;
  var n = 0, w = document.createTreeWalker(tx, NodeFilter.SHOW_TEXT), t;
  while ((t = w.nextNode())) { if (t === node) { n += off; break; } n += t.nodeValue.length; }
  var shown = tx.textContent, lead = (full || '').length - shown.length;   // 앞에 떼어 보인 말이 있으면 그만큼 밀기
  return Math.max(0, Math.min((full || '').length, n + (lead > 0 && full.slice(lead) === shown ? lead : 0)));
}
ACT.itemOpen = function (el, e) {
  if (ui.linkFrom) { e.preventDefault(); linkClick(el.getAttribute('data-id')); return; }
  if (e.target.tagName === 'INPUT') return;
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  if (el.classList.contains('ln')) {   // 줄을 누르면 그 자리에서 바로 글 고치기 (펼쳐지는 상자 없음)
    ui.editItem = it.id; ui.focus = 'tedit'; ui.focusAt = clickCaret(e, el.querySelector('.tx'), it.text); render(); return;
  }
  goItem(it);   // 챙길 것 목록 등에서 누르면 그 줄로 가서 잠깐 반짝
};
ENT.teditDone = function (el) { var it = IX.item[ui.editItem]; CHG.itemRename(el); ui.editItem = ''; if (it && it.side !== 'done' && ui.tab === 'board') ui.focus = 'ql-' + it.caseId + '-' + (SJ ? 'me' : colKey(it)); render(); };
function goItem(it) {
  var c = IX.cs[it.caseId]; if (!c) return;
  if (ui.tab === 'board') unfoldTo(c);
  if (it.side === 'done') { ui.doneOpen = ui.doneOpen || {}; ui.doneOpen[c.id + ':' + colKey(it)] = 1; }
  ui.sel = c.id; saveUi(); render();
  var ln = document.querySelector('.ln[data-id="' + it.id + '"]'); if (!ln) return;
  if (ln.scrollIntoView) ln.scrollIntoView({ block: 'center' });
  ln.classList.add('flash'); setTimeout(function () { ln.classList.remove('flash'); }, 1400);
}
ACT.itemClose = function () { ui.openItem = ''; render(); };
function itemLog(it, text) { put('logs', { id: uid(), caseId: it.caseId, stepId: it.stepId || '', itemId: it.id, t: now(), from: 'sys', text: text }); }
function setSide(it, side, note) {
  it.prev = it.side === 'done' ? it.prev : showSide(it); it.side = side; it.m = now(); delete it.stay; delete it.ended;
  if (side === 'done') { it.doneAt = now(); var nc = IX.cs[it.caseId], nm = nc && nc.nowItTk; if (nc && nowPins(nc).indexOf(it.id) >= 0) { if (nc.nowIt === it.id) delete nc.nowIt; if (nm) Object.keys(nm).forEach(function (k) { if (nm[k] === it.id) delete nm[k]; }); touch('cases', nc); } }   // 지금 할 일로 직접 지정한 줄을 끝내면 다시 자동
  if (note) itemLog(it, note);
  touch('items', it);
}
function doneItem(id) { var it = IX.item[id]; if (!it) return; change(function () { setSide(it, 'done', '끝'); if (ui.openItem === id) ui.openItem = ''; }, '끝으로 옮겼어: ' + it.text); }
CHG.itemDone = function (el) {
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  if (el.checked) doneItem(it.id);
  else change(function () { setSide(it, it.prev === 'wait' ? 'wait' : 'me', '다시 열음'); }, '다시 열었어: ' + it.text);
};
ACT.itDone = function (el) { doneItem(el.getAttribute('data-id')); };
ACT.itReopen = function (el) { var it = IX.item[el.getAttribute('data-id')]; if (it) change(function () { setSide(it, it.prev === 'wait' ? 'wait' : 'me', '다시 열음'); }); };
ACT.itAnswered = function (el) {
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  change(function () { it.due = 0; it.day = 0; it.wk = ''; setSide(it, 'me', '답 옴. 내 차례로'); }, '답 옴으로 표시했어. 내 차례로 넘어왔어');
};
ACT.itRetry = function (el) {
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  change(function () {
    var d = dueFromKind(it.wk || '1h'); it.due = d.due; it.day = d.day; it.wk = it.wk || '1h'; it.m = now();
    itemLog(it, (it.after === 'call' ? '전화함' : it.after === 'mail' ? '재촉 메일 보냄' : '다시 확인함') + '. ' + dueLabel(it.due, it.day) + '까지 다시 기다림'); touch('items', it);
  }, dueLabel(dueFromKind(it.wk || '1h').due, dueFromKind(it.wk || '1h').day) + '까지 다시 기다려');
};
ACT.itToWait = function (el) {
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  ui.openItem = it.id; ui.sel = it.caseId;
  change(function () { it.due = 0; it.day = 0; it.wk = ''; setSide(it, 'wait', '답 기다림으로'); });
};
ACT.itToMe = function (el) { var it = IX.item[el.getAttribute('data-id')]; if (it) change(function () { it.due = 0; it.day = 0; it.wk = ''; setSide(it, 'me', '내 차례로'); }); };
/* 지우기 = 누른 그 줄 하나만. 이어진 앞뒤 줄은 화살표만 끊기고 그대로 남음. 이 줄을 만들면서 자동으로 끝낸 앞 줄은 원래대로 되돌림 */
function removeLine(it, undoMake) {
  var preds = predsOf(it), up = parentOf2(it);
  subsOf(it).forEach(function (x) { x.parent = up ? up.id : ''; touch('items', x); });   // 하위 항목은 안 지워지고 한 단계 위로 (누른 줄 하나만 지움)
  it.del = 1; it.ref = ''; it.also = []; touch('items', it);
  itemsOf(it.caseId).forEach(function (x) { if (x.id !== it.id && (x.ref === it.id || (x.also || []).indexOf(it.id) >= 0)) { dropPred(x, it.id); touch('items', x); } });
  preds.forEach(function (pv) {
    if (!pv || pv.del) return;
    if (undoMake && pv.id === it.reopen && showSide(pv) === 'done') { setSide(pv, pv.prev === 'wait' ? 'wait' : 'me', '다시 기다림'); return; }   // 막 만들다 그만둔 빈 줄: 누르기 전 그대로
    if (showSide(pv) === 'done') { pv.stay = 1; touch('items', pv); }   // 앞 줄은 체크 · 자리 · 글 그대로 보이게 (화살표만 끊김)
  });
  if (ui.openItem === it.id) ui.openItem = ''; ui.pop = null; ui.editItem = '';
}
ACT.itDelete = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')]; if (it) change(function () { removeLine(it); }, '줄을 지웠어' + (it.text ? ': ' + it.text : '')); };
ACT.itPick = function (el) {
  var it = IX.item[el.getAttribute('data-id')], k = el.getAttribute('data-k'), v = el.getAttribute('data-v'); if (!it) return;
  change(function () {
    if (k === 'who') it.who = v === 'in' ? 'in' : 'cu';   // 누구 답 = 어느 칸. 끄는 건 없고 바꾸기만
    else if (k === 'until') { var d = dueFromKind(v); it.due = d.due; it.day = d.day; it.wk = v; if (it.side === 'wait') it.m = now(); }
    else if (k === 'after') { var cur = it.after === 'call' || it.after === 'mail' || !it.after ? it.after : 'custom'; it.after = cur === v ? '' : v; if (it.after === 'custom') ui.focus = 'aft-' + it.id; }
    touch('items', it);
  });
};
CHG.itemDue = function (el) {
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  var t = el.value ? new Date(el.value).getTime() : 0; if (el.value && isNaN(t)) return;
  change(function () { it.due = t || 0; it.day = 0; it.wk = ''; touch('items', it); });
};
CHG.itemRename = function (el) {
  if (el.classList.contains('tedit')) ui.editItem = '';   // 그 자리 고치기는 저장하면서 끝
  var it = IX.item[el.getAttribute('data-id')], v = lineText(el.value);
  if (it && !v && !it.text && it.bl) { render(); return; }   // "같은 계층 줄" 단추로 만든 빈 줄은 남김
  if (it && !v && !it.text) { change(function () { removeLine(it, true); }); return; }   // 빈 채로 두고 나가면 그 빈 줄만 없앰
  if (!it || !v || v === it.text || el.value === el.defaultValue) { render(); return; }   // 안 친 줄은 저장하지 않음(다른 창에서 고친 글을 옛 글로 덮지 않게)
  change(function () { var blank = !it.text; it.text = v; delete it.bl; if (SJ && blank && apOn()) { apFillNew(it); el.value = it.text; } touch('items', it); });   // 수주 관리표: 새로 넣은 행도 "부서 할 일 (언제)"를 알아들음
};
CHG.itemAfter = function (el) { var it = IX.item[el.getAttribute('data-id')]; if (it) change(function () { it.after = el.value.trim() || 'custom'; touch('items', it); }); };
ACT.toggleDone = function () { ui.showDone = !ui.showDone; render(); };
ACT.showDone = function (el) { ui.showDone = true; selectCase(el.getAttribute('data-id')); };

/* 끌어서 옮기기: 다른 칸·다른 건으로 옮기기 + 같은 칸 안에서 순서 바꾸기(줄의 위/아래 가장자리에 놓기) + 하위로 넣기(내 차례 줄 가운데에 놓기)
 * 브라우저 기본 끌기는 커서·표시를 못 바꿔서 마우스로 직접 처리함: 누르고 5px 넘게 움직이면 끌기 시작(주먹 커서 + 따라오는 줄 + 놓을 자리 표시) */
var dg = null, dropAt = null, dragJustEnded = 0;
function clearDropMarks(keepTd) {
  [].forEach.call(document.querySelectorAll('.cell.drop'), function (x) { if (x !== keepTd) x.classList.remove('drop'); });
  [].forEach.call(document.querySelectorAll('.ln.dbefore,.ln.dafter,.ln.dinto'), function (x) { x.classList.remove('dbefore', 'dafter', 'dinto'); });
}
/* 줄을 다른 줄의 하위로 넣기: 어느 칸이든, 하위가 달린 줄이든. 자기 자신 · 자기 아래 줄 밑으로는 못 넣음 */
function canNest(dr, tgt) { return !!(tgt && dr && tgt.id !== dr.id && tgt.caseId === dr.caseId && !isUnder(tgt, dr) && !(dr.parent === tgt.id && parentOf2(dr))); }
function dgEl(id, cls, html) { var el = document.getElementById(id); if (!el) { el = document.createElement('div'); el.id = id; el.className = cls; el.setAttribute('aria-hidden', 'true'); document.body.appendChild(el); } if (html != null) el.innerHTML = html; return el; }
function dgStop() {
  clearDropMarks(); document.documentElement.classList.remove('dragging');
  [].forEach.call(document.querySelectorAll('.cbefore,.cafter'), function (x) { x.classList.remove('cbefore', 'cafter'); });
  [].forEach.call(document.querySelectorAll('.dsrc,.dsib'), function (x) { x.classList.remove('dsrc', 'dsib'); x.style.transform = ''; });
  [].forEach.call(document.querySelectorAll('.lanes.ldrop'), function (x) { x.classList.remove('ldrop'); });
  ['dghost', 'dlabel'].forEach(function (id) { var el = document.getElementById(id); if (el) el.remove(); });
  dg = null; dropAt = null;
}
/* 마우스와 폰(길게 누른 뒤 움직이기, 아래 터치 처리)이 같은 함수를 씀 */
function dgDown(e) {
  if (e.button !== 0 || ui.linkFrom || ui.editItem || ui.editCase || (TOUCH && !e.fromTouch)) return;
  if (!e.target.closest) return;
  /* PO 정보 칸(모델 · 날짜 · 해운처럼 글자로 보이는 칸)도 카드의 일부: 잡고 끌면 카드째, 그냥 누르면 그 칸 고치기 */
  var fxIn = e.target.closest('.ifo .fx'), inInfo = e.target.closest('.ifo button,.ln .tail button') || (fxIn && fxIn !== document.activeElement);   // 꼬리 단추를 잡고 끌어도 줄째
  if (e.target.closest('input,button,textarea,select,a') && !inInfo) return;
  var bg = e.target.closest('.bgrip');   // 띠 왼쪽 색 막대 = 흐름 통째로 끌기
  if (bg) { var bd = bg.parentNode, lz = bd.closest('.lanes'); dg = { band: 1, id: bd.getAttribute('data-ids'), ids: bd.getAttribute('data-ids').split(','), cid: lz.getAttribute('data-id'), el: bd, x: e.clientX, y: e.clientY, on: false }; e.preventDefault(); return; }
  var ln = e.target.closest('.ln[data-dg]');
  if (ln) { dg = { id: ln.getAttribute('data-id'), el: ln, x: e.clientX, y: e.clientY, on: false }; return; }
  var tr0 = e.target.closest('.bd .crow[data-id]') || (SJ && e.target.closest('.apr[data-id]:not(.tkpo)'));   // 건 카드의 빈 자리 어디든 잡으면 카드째 순서 바꾸기 (줄 · 입력칸은 제외). 수주 관리표: P\u004f 한 줄의 빈 자리
  if (tr0 && !e.target.closest('.qrow,.ln,.band,.sji,.apl,.sjsr,.apdet,.appl,.apcobg')) { var tr = tr0; dg = { id: tr.getAttribute('data-id'), el: tr, x: e.clientX, y: e.clientY, on: false, cs: 1 }; if (fxIn && inInfo) { e.preventDefault(); dg.focus = fxIn; } }
}
document.addEventListener('mousedown', dgDown);
/* PO · 항차끼리 순서: 같은 업체 · 같은 단계(PO끼리, 같은 PO의 아래 줄끼리)만 */
function caseSibs(c) { var p = parentOf(c); return casesOf(c.companyId, !!c.closed).filter(function (x) { var q = parentOf(x); return (q ? q.id : '') === (p ? p.id : ''); }); }
function caseDrop(at) {
  var dr = IX.cs[dg ? dg.id : ''] || IX.cs[at && at.dr], t = at && IX.cs[at.id]; if (!dr || !t) return;
  var list = caseSibs(dr).filter(function (x) { return x.id !== dr.id; }), i = list.indexOf(t); if (i < 0) return;
  list.splice(at.pos === 'after' ? i + 1 : i, 0, dr);
  change(function () { list.forEach(function (x, k) { if (x.order !== k + 1) { x.order = k + 1; touch('cases', x); } }); }, '순서를 바꿨어');
}
/* 끌기 = 정렬 목록처럼: 잡은 줄이 반투명하게 손을 따라오고, 같은 칸(건이면 같은 업체)의 다른 줄들이 위아래로 밀려나며 들어갈 자리가 열림.
 * 다른 칸 · 다른 건으로 옮길 땐 놓을 자리에 파란 선. 다른 줄 한가운데에 겹치면 그 줄의 하위로 넣기 */
function caseBlockRows(tr, id) {
  var rows = [tr], n = tr.nextElementSibling;
  while (n && n.matches('.crow[data-id]')) { var x = IX.cs[n.getAttribute('data-id')], q = x, inside = false; while (q && (q = parentOf(q))) if (q.id === id) { inside = true; break; } if (!inside) break; rows.push(n); n = n.nextElementSibling; }
  var g = tr.parentNode;   // 건과 그 아래 줄이 카드 하나를 다 채우면 카드째로 움직임
  if (g && g.classList.contains('cgrp') && g.firstElementChild === tr && g.children.length === rows.length) return [g];
  return rows;
}
function dgSetup(e) {
  var z = window.ZM || 1, r0 = dg.el.getBoundingClientRect(), g = dgEl('dghost', 'dghost2', '');
  dg.gx = dg.x - r0.left; dg.gy = dg.y - r0.top; dg.r0 = r0;
  if (dg.band) {
    var lz = dg.el.closest('.lanes'), bandEls = function (b) { var ids = b.getAttribute('data-ids').split(','); return [b].concat(ids.map(function (id) { var l = lz.querySelector('.ln[data-id="' + id + '"]'); return l && l.closest('.lu'); }).filter(Boolean)); };
    dg.rows = bandEls(dg.el); dg.h = r0.height + 10 * z;
    var gb = document.createElement('div'); gb.className = 'band gband'; gb.style.cssText = dg.el.getAttribute('style') + ';position:absolute;left:0;top:0;width:100%;height:100%;margin:0';
    g.appendChild(gb); g.style.width = r0.width / z + 'px'; g.style.height = r0.height / z + 'px'; g.classList.add('gbandw');
    dg.rows.slice(1).forEach(function (lu) { var r = lu.getBoundingClientRect(), cl = lu.cloneNode(true); cl.style.cssText = 'position:absolute;left:' + (r.left - r0.left) / z + 'px;top:' + (r.top - r0.top) / z + 'px;width:' + r.width / z + 'px;margin:0'; g.appendChild(cl); });
    dg.sibs = [].filter.call(lz.querySelectorAll('.band[data-ids]'), function (b) { return b !== dg.el; }).map(function (b) { var r = b.getBoundingClientRect(); return { id: b.getAttribute('data-ids'), els: bandEls(b), top: r.top, h: r.height + 10 * z, mid: r.top + r.height / 2 }; });
    dg.rows.forEach(function (x) { x.classList.add('dsrc', 'dsib'); });
  } else if (dg.cs) {
    dg.rows = caseBlockRows(dg.el, dg.id);
    var tb = document.createElement('div'); tb.className = 'bd dgt';
    if (dg.el.classList.contains('apr')) { var c1 = dg.el.querySelector('.apt'), t1 = document.createElement('div'); t1.className = 'apdgt'; t1.textContent = c1 ? c1.textContent.replace(/\s+/g, ' ').trim() : ''; tb.appendChild(t1); g.appendChild(tb); g.style.width = 'auto'; }   // 관리표 한 줄: 모델 이름표가 따라옴
    else { dg.rows.forEach(function (tr) { var cl = tr.cloneNode(true); cl.removeAttribute('data-id'); [].forEach.call(cl.querySelectorAll('.crow[data-id]'), function (x) { x.removeAttribute('data-id'); }); tb.appendChild(cl); });
    g.appendChild(tb); g.style.width = r0.width / z + 'px'; }
    var first = dg.rows[0].getBoundingClientRect(), last = dg.rows[dg.rows.length - 1].getBoundingClientRect(), gap = dg.rows[0].classList.contains('cgrp') ? 8 * z : 0; dg.h = last.bottom - first.top + gap;
    var dr = IX.cs[dg.id], sib = caseSibs(dr).filter(function (x) { return x.id !== dr.id; });
    dg.sibs = sib.map(function (x) { var tr = document.querySelector('.bd .crow[data-id="' + x.id + '"]') || (SJ && document.querySelector('.apr[data-id="' + x.id + '"]')); if (!tr) return null; var rows = caseBlockRows(tr, x.id), a = rows[0].getBoundingClientRect(), b = rows[rows.length - 1].getBoundingClientRect(); return { id: x.id, els: rows, top: a.top, h: b.bottom - a.top + gap, mid: (a.top + b.bottom) / 2 }; }).filter(Boolean);
    dg.rows.forEach(function (x) { x.classList.add('dsrc', 'dsib'); });
  } else {
    var cl = dg.el.cloneNode(true); cl.classList.remove('sel'); g.appendChild(cl); g.style.width = r0.width / z + 'px';
    dg.td = dg.el.closest('.cell'); dg.h = r0.height;
    var all = [].filter.call(dg.td.querySelectorAll('.ln[data-dg]'), function (x) { return x.closest('.cell') === dg.td && !x.classList.contains('done'); }), i0 = all.indexOf(dg.el);
    var nb = all[i0 + 1] || all[i0 - 1]; if (nb) { var rb = nb.getBoundingClientRect(); dg.h += nb === all[i0 + 1] ? rb.top - r0.bottom : r0.top - rb.bottom; }
    dg.sibs = all.filter(function (x) { return x !== dg.el; }).map(function (x) { var r = x.getBoundingClientRect(); return { id: x.getAttribute('data-id'), els: [x], top: r.top, h: r.height, mid: r.top + r.height / 2, el: x }; });
    dg.el.classList.add('dsrc', 'dsib');
  }
  dg.sibs.forEach(function (sb) { sb.above = sb.mid < dg.r0.top + dg.r0.height / 2; sb.els.forEach(function (x) { x.classList.add('dsib'); }); });
  dgGhost(e);
}
function dgGhost(e) { var g = document.getElementById('dghost'), z = window.ZM || 1; if (g) { g.style.left = (e.clientX - dg.gx) / z + 'px'; g.style.top = (e.clientY - dg.gy) / z + 'px'; } }
function dgShift(cy) {   // cy = 잡은 블록의 가운데(화면 좌표). null이면 전부 제자리
  var z = window.ZM || 1, srcDy = 0, down = null, up = null;
  dg.sibs.forEach(function (sb) {
    var d = 0;
    if (cy != null) {   // 마우스가 옆 블록 안으로 조금(최대 48px)만 들어가도 밀려남: 키 큰 PO 카드도 끝까지 안 끌어도 됨
      var k = Math.min(sb.h / 2, 48);
      if (sb.above && cy < sb.top + sb.h - k) d = dg.h; else if (!sb.above && cy > sb.top + k) d = -dg.h;
    }
    var blk = dg.cs || dg.band;
    if (d > 0) { srcDy -= sb.h + (blk ? 0 : dg.h - dg.r0.height); if (!down || sb.top < down.top) down = sb; }
    if (d < 0) { srcDy += sb.h + (blk ? 0 : dg.h - dg.r0.height); if (!up || sb.top > up.top) up = sb; }
    sb.els.forEach(function (x) { x.style.transform = d ? 'translateY(' + d / z + 'px)' : ''; });
  });
  (dg.cs || dg.band ? dg.rows : [dg.el]).forEach(function (x) { x.style.transform = srcDy ? 'translateY(' + srcDy / z + 'px)' : ''; });
  return down ? { id: down.id, pos: 'before', sort: 1 } : up ? { id: up.id, pos: 'after', sort: 1 } : null;
}
function dgMove(e) {
  if (!dg) return;
  if (!(e.buttons & 1)) { dgStop(); return; }
  if (!dg.on) {
    if (Math.abs(e.clientX - dg.x) + Math.abs(e.clientY - dg.y) < 5) return;
    var it0 = dg.band ? IX.cs[dg.cid] : dg.cs ? IX.cs[dg.id] : IX.item[dg.id]; if (!it0) { dgStop(); return; }
    dg.on = true; document.documentElement.classList.add('dragging');
    try { window.getSelection().removeAllRanges(); } catch (x) {}
    dgSetup(e);
  }
  e.preventDefault(); dgGhost(e);
  var z = window.ZM || 1, lab = dgEl('dlabel', 'dlabel'), cy = dg.cs || dg.band ? e.clientY : e.clientY - dg.gy + dg.r0.height / 2;
  clearDropMarks(); dropAt = null; lab.style.display = 'none';
  var under = document.elementFromPoint(e.clientX, e.clientY);
  [].forEach.call(document.querySelectorAll('.lanes.ldrop'), function (x) { x.classList.remove('ldrop'); });
  if (dg.band) {   // 흐름 띠: 같은 PO 안이면 다른 띠가 밀려나고, 다른 PO 위면 그 PO로 옮김
    var lz2 = under && under.closest && (under.closest('.lanes') || (under.closest('.bd .crow[data-id]') && under.closest('.bd .crow[data-id]').querySelector('.lanes')));
    if (lz2 && lz2.getAttribute('data-id') === dg.cid) { var a2 = dgShift(cy); dropAt = a2 ? { ids: a2.id, pos: a2.pos, cid: dg.cid } : null; return; }
    dgShift(null);
    if (lz2 && IX.cs[lz2.getAttribute('data-id')]) {
      lz2.classList.add('ldrop'); var bu = under.closest('.band[data-ids]'), br = bu && bu.getBoundingClientRect();
      dropAt = { cid: lz2.getAttribute('data-id'), ids: bu ? bu.getAttribute('data-ids') : '', pos: br && e.clientY < br.top + br.height / 2 ? 'before' : 'after' };
      var lr = lz2.getBoundingClientRect(); lab.textContent = '이 PO로 옮기기'; lab.style.display = ''; lab.style.top = (e.clientY - 11) / z + 'px'; lab.style.left = (lr.right - 8) / z + 'px';
    }
    return;
  }
  if (dg.cs) {   // 건: 같은 업체 · 같은 층 안에서만
    var tr = under && under.closest && (under.closest('.bd .crow[data-id]') || (SJ && under.closest('.apr[data-id]:not(.tkpo)'))), t = tr && IX.cs[tr.getAttribute('data-id')];
    var inGroup = t ? (t.id === dg.id || dg.rows.some(function (x) { return x.contains(tr); }) || dg.sibs.some(function (sb) { return sb.els.some(function (x) { return x.contains(tr); }); })) : !!(under && under.closest && under.closest('.cog') && under.closest('.cog') === dg.el.closest('.cog'));
    dropAt = dgShift(inGroup ? cy : null); return;
  }
  var td = cellAt(under, e.clientX);
  if (td === dg.td) {
    var ln = under.closest('.ln[data-id]'), tgt = ln && IX.item[ln.getAttribute('data-id')], dr = IX.item[dg.id];
    /* 12/17 (사용자: "끌어서 다른 블록에 겹치는 듯하면 그 밑으로 휙 들어가게, 안팎으로도 빼게"): 마우스가 다른 줄 한가운데(위아래 30~70%)에 오면 = 그 줄의 하위로.
     * 자리는 끌기 시작할 때 잰 원래 자리로 봄(밀려난 모양에 휘둘리지 않게). 그 밖은 전처럼 순서 바꾸기 · 하위를 밖으로 빼기 */
    var my = e.clientY, nz = null; dg.sibs.forEach(function (sb) { if (my >= sb.top + sb.h * 0.3 && my <= sb.top + sb.h * 0.7) nz = sb; });   // 마우스 자리로 봄(가장자리 = 순서 바꾸기)
    if (nz && nz.el && canNest(dr, IX.item[nz.id])) { ln = nz.el; tgt = IX.item[nz.id]; }
    else tgt = null;   // (옛 '오른쪽으로 48px 끌면 하위'는 없앰: 옆으로 끌다 뜻밖에 하위로 들어가서)
    var gh = document.getElementById('dghost'); if (gh) gh.classList.toggle('gnest', !!(tgt && canNest(dr, tgt)));
    if (tgt && canNest(dr, tgt)) { dgShift(null); ln.classList.add('dinto'); dropAt = { id: tgt.id, pos: 'into' }; var rr = ln.getBoundingClientRect(); lab.textContent = '하위로 넣기'; lab.style.display = ''; lab.style.top = (rr.top + rr.height / 2 - 11) / z + 'px'; lab.style.left = (rr.right - 4) / z + 'px'; return; }
    dropAt = dgShift(cy); return;
  }
  dgShift(null);
  if (!td) return;
  td.classList.add('drop');
  var dr2 = IX.item[dg.id], ln2 = under.closest('.ln[data-id]'), tg2 = ln2 && IX.item[ln2.getAttribute('data-id')], side = td.getAttribute('data-side'), r, txt;
  if (tg2 && dr2 && tg2.id !== dr2.id && showSide(tg2) !== 'done') {
    r = ln2.getBoundingClientRect(); var pos = (e.clientY - r.top) / Math.max(1, r.height) < .5 ? 'before' : 'after';
    ln2.classList.add('d' + pos); dropAt = { id: tg2.id, pos: pos };
    txt = (side === 'wait' ? '회신 대기로' : '내 차례로') + ' 이동';
    lab.style.top = ((pos === 'before' ? r.top : r.bottom) - 11) / z + 'px'; lab.style.left = (r.right - 4) / z + 'px';
  } else {
    r = td.getBoundingClientRect(); txt = (side === 'wait' ? '회신 대기' : '내 차례') + ' 맨 아래로 이동';
    lab.style.top = (e.clientY - 11) / z + 'px'; lab.style.left = (r.right - 8) / z + 'px';
  }
  lab.textContent = txt; lab.style.display = '';
}
document.addEventListener('mousemove', dgMove);
function dgUp(e) {
  if (!dg) return;
  var on = dg.on, at = dropAt, cs = dg.cs, id = dg.id, srcTd = dg.td, band = dg.band, bandIds = dg.ids, bandCid = dg.cid;
  if (!on) { var f = dg.focus; dgStop(); if (f && f.isConnected) { f.focus(); try { f.setSelectionRange(f.value.length, f.value.length); } catch (x) {} } return; }
  dragJustEnded = Date.now();
  var under = document.elementFromPoint(e.clientX, e.clientY), td = at && at.sort ? srcTd : cellAt(under, e.clientX);
  [].forEach.call(document.querySelectorAll('.dghost2'), function (x) { x.remove(); });
  if (at) window.__flipPre = flipMeasure(document.getElementById('app'));   // 밀려난 자리 그대로에서 새 자리로 스르륵
  dgStop();
  if (cs) { if (at) { at.dr = id; caseDrop(at); } else render(); return; }
  if (band) { if (at) bandDrop(bandIds, bandCid, at); else render(); return; }
  var it = IX.item[id];
  if (td && it) dropItem(td, it, at); else render();
}
document.addEventListener('mouseup', dgUp);
/* 끌기를 놓은 자리에 따라오는 클릭은 무시 (줄이 열리거나 글 고치기가 켜지지 않게) */
document.addEventListener('click', function (e) { if (Date.now() - dragJustEnded < 300) { e.preventDefault(); e.stopPropagation(); } }, true);
window.addEventListener('blur', function () { if (dg) dgStop(); });
document.addEventListener('keydown', function (e) { if (dg && e.key === 'Escape') { dgStop(); dragJustEnded = Date.now(); } }, true);
/* 흐름 띠 통째로 놓기: 띠 순서 = 화면의 띠 순서. 놓은 뒤 그 PO의 모든 줄에 띠 순서대로 번호(ord = 띠 번호×100 + 띠 안 순서)를 매김.
 * 다른 PO로 옮기면 띠의 줄(과 하위 줄 · 메일)을 그 PO로 옮기고, 띠 안 화살표는 그대로 */
function bandDrop(ids, srcCid, at) {
  var cid = at.cid, tc = IX.cs[cid]; if (!tc) { render(); return; }
  var mv = ids.map(function (id) { return IX.item[id]; }).filter(Boolean); if (!mv.length) { render(); return; }
  var lz = document.querySelector('.bd .lanes[data-id="' + cid + '"]');
  var blocks = lz ? [].map.call(lz.querySelectorAll('.band[data-ids]'), function (b) { return b.getAttribute('data-ids'); }) : [];
  var me = ids.join(','); blocks = blocks.filter(function (x) { return x !== me; });
  var i = at.ids ? blocks.indexOf(at.ids) : -1;
  blocks.splice(i < 0 ? blocks.length : at.pos === 'after' ? i + 1 : i, 0, me);
  change(function () {
    if (cid !== srcCid) {
      var set = {}, all = [];
      mv.forEach(function (it) { [it].concat(subTree(it)).forEach(function (x) { if (all.indexOf(x) < 0) all.push(x); }); });   // 하위 항목(그 아래 전부)도 같이
      all.forEach(function (it) { set[it.id] = 1; });
      var cur = curStep(tc);
      all.forEach(function (it) {
        it.caseId = cid; it.stepId = cur ? cur.id : '';
        if (it.ref && !set[it.ref]) it.ref = '';
        if (it.also) it.also = it.also.filter(function (x) { return set[x]; });
        if (it.parent && !set[it.parent]) it.parent = '';
        touch('items', it);
        doc.logs.forEach(function (l) { if (l.itemId === it.id && !l.del) { l.caseId = cid; l.stepId = it.stepId; l.u = uNext(l); } });
      });
    }
    blocks.forEach(function (b, k) {
      var its = b.split(',').map(function (id) { return IX.item[id]; }).filter(Boolean);
      its.forEach(function (x, j) { var col = colKey(x), o = k * 100 + j; if (x.ord !== o || x.os !== col) { x.ord = o; x.os = col; touch('items', x); } });
    });
    ui.sel = cid;
  }, cid !== srcCid ? '흐름을 다른 PO로 옮겼어' : '흐름 순서를 바꿨어');
}
/* 줄 놓기. 하위 항목 규칙(빌드 69):
 *  · 다른 칸으로 옮겨도 윗줄은 그대로(하위마다 내 차례 · 내부 · 고객을 끌어서 정함)
 *  · 윗줄 밑에 들여 그려진 하위 사이에 놓으면 그 윗줄의 하위가 됨. 들여 그려진 하위를 밖(따로 선 줄 옆)으로 끌어내면 하위에서 빠짐
 *  · 다른 PO · 항차로 옮기면 그 줄에 딸린 하위(그 아래 전부)도 같이 감 */
function dropItem(td, it, at) {
  var tgt = at && IX.item[at.id];
  if (tgt && at.pos === 'into' && canNest(it, tgt)) {
    change(function () { it.parent = tgt.id; touch('items', it); if (ui.subFold) delete ui.subFold[tgt.id]; }, '하위로 넣었어: ' + it.text); return;
  }
  var side = td.getAttribute('data-side'), who = side === 'wait' ? (td.getAttribute('data-who') === 'in' ? 'in' : 'cu') : '', col = who || 'me', cid = td.getAttribute('data-id'), same = colKey(it) === col && it.caseId === cid;
  if (same && !tgt) { render(); return; }
  change(function () {
    var wasNested = !!nestedIn(it);
    if (it.caseId !== cid) {
      var cur = curStep(IX.cs[cid]), kids = subTree(it), set = {}; set[it.id] = 1; kids.forEach(function (x) { set[x.id] = 1; });
      it.ref = ''; it.also = []; it.parent = '';
      [it].concat(kids).forEach(function (x) {
        x.caseId = cid; x.stepId = cur ? cur.id : '';
        if (x !== it) { if (x.ref && !set[x.ref]) x.ref = ''; if (x.also) x.also = x.also.filter(function (y) { return set[y]; }); touch('items', x); }
        doc.logs.forEach(function (l) { if (l.itemId === x.id && !l.del) { l.caseId = cid; l.stepId = x.stepId; l.u = uNext(l); } });
      });
      wasNested = false;
    }
    if (showSide(it) === 'done' && colKey(it) === col) { if (who) it.who = who; touch('items', it); }   // 끝난 줄은 같은 칸이면 끝난 채로 옮김
    else if (showSide(it) !== side) { it.due = 0; it.day = 0; it.wk = ''; if (who) it.who = who; setSide(it, side, side === 'wait' ? (who === 'in' ? '내부 회신 대기으로' : '고객 회신 대기으로') : '내 차례로'); }
    else { if (who) it.who = who; touch('items', it); }
    if (tgt) {   // 놓은 자리에 끼워 넣고 그 칸의 순번을 다시 매김
      var tp = nestedIn(tgt);
      if (tp && tp.id !== it.id && !isUnder(tp, it)) it.parent = tp.id;                 // 들여 그려진 하위 사이 → 같은 윗줄의 하위
      else if (!tp && (wasNested || (it.parent && IX.item[it.parent] && colKey(IX.item[it.parent]) === col))) it.parent = '';   // 따로 선 줄 옆 → 놓은 자리에 따로 섬
      reindex();
      var CI2 = caseItems(cid), list = sortItems(CI2[col === 'in' ? 'inn' : col].concat(CI2[col === 'in' ? 'inDone' : col === 'cu' ? 'cuDone' : 'meDone'])).filter(function (x) { return x.id !== it.id; }), i = list.indexOf(tgt);
      list.splice(i < 0 ? list.length : at.pos === 'after' ? i + 1 : i, 0, it);
      list.forEach(function (x, k) { if (x.ord !== k || x.os !== col) { x.ord = k; x.os = col; touch('items', x); } });
    } else { delete it.ord; delete it.os; }
    ui.sel = cid;
  }, same ? '순서를 바꿨어' : '옮겼어: ' + it.text);
}

/* ───────── 기록 ───────── */
ACT.logFrom = function (el) { var k = el.getAttribute('data-key'); ui[k].from = el.getAttribute('data-v'); ui.focus = k; render(); };
ENT.logSave = function (el) {
  var k = el.getAttribute('data-key'), st = ui[k], text = (st.text || '').trim(), c = IX.cs[ui.sel]; if (!text || !c) return;
  var it = k === 'itLog' ? IX.item[ui.openItem] : null;
  var stepId = it ? it.stepId || '' : (ui.tab === 'work' && ui.selStep ? ui.selStep : (curStep(c) || {}).id || '');
  var from = st.from; st.text = ''; ui.focus = k;
  change(function () { put('logs', { id: uid(), caseId: c.id, stepId: stepId, itemId: it ? it.id : '', t: now(), from: from, text: text, sum: '', shared: from === 'cu' ? 'n' : '' }); if (it && it.side === 'wait') { it.m = now(); touch('items', it); } });
};
ACT.logShare = function (el, e) {
  var l = doc.logs.filter(function (x) { return x.id === el.getAttribute('data-id'); })[0]; if (!l) return;
  change(function () { l.shared = l.shared === 'n' ? 'y' : 'n'; touch('logs', l); });
};
ACT.logEdit = function (el, e) {
  if (e.target.closest('[data-a="logShare"]')) return;
  var l = doc.logs.filter(function (x) { return x.id === el.getAttribute('data-id'); })[0]; if (!l) return;
  ui.modal = { type: 'log', id: l.id, t: toLocalInput(l.t), from: l.from, text: l.text, sum: l.sum || '', stepId: l.stepId || '', shared: l.shared || '', body: l.body || '' };
  render();
};

/* ───────── 단계 동작 ───────── */
ACT.stepDone = function (el) { advance(el.getAttribute('data-id'), 'done'); };
ACT.stepSkip = function (el) { advance(el.getAttribute('data-id'), 'skip'); };
function advance(caseId, how) {
  var c = IX.cs[caseId], cur = c && curStep(c); if (!cur) return;
  var nx = nextTodo(c, cur);
  change(function () {
    cur.st = how;
    if (nx) setStep(c, nx, 'doing'); else touch('cases', c);
    sysLog(c, cur, cur.no + '번 ' + (how === 'done' ? '완료' : '건너뜀') + (nx ? ', ' + nx.no + '번 시작' : ''));
    if (ui.selStep === cur.id && nx) ui.selStep = nx.id;
  }, cur.no + '번 ' + (how === 'done' ? '완료' : '건너뜀') + (nx ? ' → ' + nx.no + '번 ' + nx.name : ''));
}
ACT.stepPop = function (el, e) {
  var r = el.getBoundingClientRect();
  ui.menu = false;
  ui.pop = { type: 'step', caseId: el.getAttribute('data-case'), stepId: el.getAttribute('data-id'), x: Math.min(r.left, winW() - 250), y: r.bottom + 6 };
  if (ui.tab === 'work') ui.selStep = ui.pop.stepId;
  render();
};
function popHtml() {
  if (!popPin()) { ui.pop = null; return ''; }   // 메뉴를 연 줄이 그 사이 없어졌거나 어디로 갔는지 모름 = 닫음(21-merge.js, 검사 F351)
  // 빈 칸 우클릭(50-bang.js): 느낌표 없애기 · 다시 살리기 한 줄을 그 자리 메뉴 맨 위에
  if (ui.pop.type === 'bang') { var hb = bangPopHtml(ui.pop); return ui.pop.done ? pohDoneInject(hb, ui.pop) : hb; }
  if (ui.pop.type === 'done') return pohDoneInject('', ui.pop);   // 출하 · 도착 완료 표시만(수주 110)
  if (ui.pop.type === 'rfq') return rfqPopHtml(ui.pop);   // RFQ 때 적은 값 "P\u004f와 같음 확인"(64-rfq.js)
  var h = ui.pop.bang ? bangInject(popHtml0(), ui.pop) : popHtml0();
  if (ui.pop.done && typeof pohDoneInject === 'function') h = pohDoneInject(h, ui.pop);   // 출하 · 도착 완료 표시 한 줄(수주 110) = 그 자리 메뉴 맨 위
  return ui.pop.rfq ? rfqInject(h, ui.pop) : h;
}
function popHtml0() {
  if (ui.pop.type === 'ef') return efPopHtml(ui.pop);
  if (ui.pop.type === 'coMemo' || ui.pop.type === 'fact') return '';   // 빌드 62: 업체 메모 · 고정 메모는 떠 있는 상자 없이 그 자리에서 (41-lanes.js factsSpot · comemoin)
  if (ui.pop.type === 'newcase') return newCasePopHtml(ui.pop);
  if (ui.pop.type === 'blk') return blkPopHtml(ui.pop);
  if (ui.pop.type === 'duty') return dutyPopHtml(ui.pop);
  if (ui.pop.type === 'memo') return memoPopHtml(ui.pop);   // Memo 줄 우클릭 · 탭 우클릭 이름 바꾸기 (63-wk.js)
  if (ui.pop.type === 'tabn') return tabPopHtml(ui.pop);
  if (ui.pop.type === 'stat') return statPopHtml(ui.pop);   // 현황판 줄 우클릭 (69-stat.js)
  if (ui.pop.type === 'spec') return specPopHtml(ui.pop);
  if (ui.pop.type === 'pjt') return pjtPopHtml(ui.pop);   // Major PJT 표 우클릭 (59-pjt.js)
  if (ui.pop.type === 'own') return pohOwnPopHtml(ui.pop);
  if (ui.pop.type === 'prc') return pohPrcPopHtml(ui.pop);
  if (ui.pop.type === 'agmgr') return pohAgMgrHtml(ui.pop);
  if (ui.pop.type === 'sud') return sudPopHtml(ui.pop);   // Set-up 상세일정(65-sud.js, 수주 114)
  if (ui.pop.type === 'sudctx') return sudCtxHtml(ui.pop);   // 고객사 관리(55-pohead.js, 수주 105)   // 공정 설명(55-pohead.js, 수주 105)
  if (ui.pop.type === 'spell') return spellPopHtml(ui.pop);   // 표기 규칙 줄(57-spell.js)   // 직접 입력한 값 목록(55-pohead.js)   // 업무 분장 줄 우클릭 (56-duty.js)
  if (ui.pop.type === 'sjs') return sjsPop();
  if (ui.pop.type === 'pjpokind') return pjPoKindPop();
  if (ui.pop.type === 'pohlot') return pohLotPop(ui.pop);
  if (ui.pop.type === 'planb') return planbPopHtml();
  if (ui.pop.type === 'pic') return picPopHtml();
  if (ui.pop.type === 'item') {
    var it = IX.item[ui.pop.id]; if (!it) return '';
    if (SJ) return sjItemPop(it);
    var g = groupIds(it).length, own = colKey(it);
    /* 빌드 69: 하위 항목 추가 = 모든 줄의 메뉴에. 놓을 칸을 판과 같은 자리(왼쪽 내부 · 가운데 내 차례 · 오른쪽 고객)의 단추로 고름 */
    var SB = function (col, lab, tip) { return '<button type="button" data-a="addSub" data-col="' + col + '" data-id="' + it.id + '" title="하위 항목을 ' + tip + ' 칸에 달기"' + (own === col ? ' class="own"' : '') + '>' + lab + '</button>'; };
    return '<div class="pop ipop" data-ay="' + (ui.pop.ay != null ? ui.pop.ay : -1) + '" style="left:' + zx(ui.pop.x) + 'px;top:' + zx(ui.pop.y) + 'px"><div class="ph tx" style="max-width:260px">' + esc(itemText(it)) + '</div>' + urgRowHtml('item', it.id, urgOwn(it)) +   // 급한 정도는 블록 메뉴와 같은 자리(이름 바로 밑): 줄을 우클릭하면 색 단추가 손 바로 밑에
      (showSide(it) === 'done' ? '' : it.side === 'me' ? '<button data-a="itWait" data-who="in" data-id="' + it.id + '">← 내부 회신 대기로 넘기기</button><button data-a="itWait" data-who="cu" data-id="' + it.id + '">고객 회신 대기로 넘기기 →</button>' : '<button data-a="itToMe" data-id="' + it.id + '">내 차례로 잇기</button>') +
      '<div class="psub"><span class="psl">하위 항목 추가</span><span class="pseg">' + SB('in', '← 내부', '내부 회신 대기') + SB('me', '내 차례', '내 차례') + SB('cu', '고객 →', '고객 회신 대기') + '</span></div>' +
      nowMenuHtml(it) + lnDateMenuBtn(it) + planbBtn(it) + '<button data-a="itEnd" data-id="' + it.id + '">끝 (이 흐름을 끝난 것으로)</button>' +
      '<button data-a="linkStart" data-id="' + it.id + '">연결하기</button>' +
      (it.ref && IX.item[it.ref] ? '<button data-a="unlink" data-id="' + it.id + '">연결 끊기</button>' : g ? '<button data-a="unlinkAll" data-id="' + it.id + '">이 줄에 이어진 것 모두 끊기</button>' : '') + tplSaveBtn(it) + dupBtn('itDup', it.id) + '<button class="pdel" data-a="itDelete" data-id="' + it.id + '">삭제하기 <span class="mut">(Ctrl+Z로 되돌리기)</span></button></div>';
  }
  var p = ui.pop, c = IX.cs[p.caseId], s = c && stepById(c, p.stepId); if (!s) return '';
  var B = function (v, t) { return '<button data-a="stepSet" data-v="' + v + '">' + t + '</button>'; };
  return '<div class="pop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph">' + esc(s.no + ' ' + s.name) + (s.orphan ? ' · 틀에서 빠짐' : '') + '</div>' +
    (s.note ? '<div class="ph" style="font-weight:400;padding-top:0">' + esc(s.note) + '</div>' : '') +
    B('now', '여기가 지금 단계 (앞은 완료로)') + (s.st !== 'doing' ? B('doing', '진행 중으로만') : '') + (s.st !== 'done' ? B('done', '완료로') : '') + (s.st !== 'skip' ? B('skip', '건너뜀으로') : '') + (s.st !== 'todo' ? B('todo', '안 함으로') : '') + '</div>';
}
ACT.stepSet = function (el) {
  var p = ui.pop, c = p && IX.cs[p.caseId], s = c && stepById(c, p.stepId), v = el.getAttribute('data-v'); ui.pop = null; if (!s) { render(); return; }
  change(function () {
    if (v === 'now') {
      var i = c.steps.indexOf(s);
      c.steps.forEach(function (x, j) { if (j < i && (x.st === 'todo' || x.st === 'doing')) x.st = 'done'; if (j > i && x.st === 'doing') x.st = 'todo'; });
      setStep(c, s, 'doing'); sysLog(c, s, s.no + '번을 지금 단계로 정함');
    } else setStep(c, s, v);
  }, s.no + '번 ' + s.name + ': ' + ({ now: '지금 단계', doing: '진행 중', done: '완료', skip: '건너뜀', todo: '안 함' })[v]);
};
ACT.caseClose = function (el) { var c = IX.cs[el.getAttribute('data-id')]; if (c) change(function () { c.closed = true; touch('cases', c); if (ui.sel === c.id) ui.sel = ''; }, '끝난 PO로 접었어: ' + c.name); };

/* ───────── 안건 잇기 (내가 한 것 하나 ↔ 기다리는 답 여러 개) ─────────
 * 자식 안건의 ref 가 부모 안건 id. 선은 평소엔 안 그리고, 줄에 마우스를 올리거나 펼쳤을 때 그 묶음만 그림 → 안 꼬임.
 * 평소에는 줄 앞의 색 점으로 묶음만 표시. */
// 흐름 색: 의미 색(고객 보라·우리 파랑·내부 청록·메모 회색)과 겹치지 않게
/* 갈래 색 (줄 왼쪽 막대 = 화살표): Radix Colors 11단계 blue · orange · grass · plum · teal · amber · iris · crimson. 빨강(지우기 · 늦음)과 강조색(고른 것)은 피함 */
var LINK_COLORS = ['#3730AA', '#008573', '#AB6400', '#953EA3', '#0D74CE', '#2A7E3B', '#CC4E00', '#CB1D63'];   // 갈래 색: 남보라를 앞에, 깊고 차분한 색만. 주황(FF653F)은 'PO 전' 신호에만 써서 여기엔 없음
/* 흐름(체인): it.ref = 바로 앞 줄. 앞 → 뒤로 화살표. 한 줄 뒤에 여러 줄이 올 수 있음 */
function predOf(it) { var p = it && it.ref && IX.item[it.ref]; return p && !p.del && p.caseId === it.caseId ? p : null; }
function topOf(it) { var x = it, n = 0, p; while ((p = predOf(x)) && n++ < 60) x = p; return x; }
function predsOf(it) { return predIds(it).map(function (id) { return IX.item[id]; }).filter(function (p) { return p && !p.del && p.caseId === it.caseId; }); }
function linkRoot(it) { if (!predsOf(it).length && !IX.kids[it.id]) return null; return topOf(it); }
/* 이 줄 뒤로 몇 줄이 더 이어지는지(0 = 흐름의 맨 끝, 지금 차례) */
function chainHeight(it, n) { n = n || 0; if (n > 60) return 0; var m = -1; (IX.kids[it.id] || []).forEach(function (k) { var x = IX.item[k]; if (x && !x.del) m = Math.max(m, chainHeight(x, n + 1)); }); return m + 1; }
function isAncestor(a, b) { var q = predsOf(b), seen = {}, n = 0; while (q.length && n++ < 300) { var x = q.shift(); if (x.id === a.id) return true; if (seen[x.id]) continue; seen[x.id] = 1; q = q.concat(predsOf(x)); } return false; }
function colOf(x) { var v = showSide(x); return v === 'done' ? (x.prev === 'wait' ? 'wait' : 'me') : v; }
function liveKids(it) { return (IX.kids[it.id] || []).filter(function (k) { var x = IX.item[k]; return x && !x.del; }); }
/* 갈래의 머리: 한 줄 뒤에 줄이 둘 이상 이어지면(내부 담당자 / 고객처럼 갈라짐) 거기서부터 갈래마다 색이 따로 */
function isHead(x) { var p = predOf(x); return p ? liveKids(p).length > 1 : liveKids(x).length > 0; }
function branchHead(it) { var x = it, n = 0, p; while ((p = predOf(x)) && n++ < 60) { if (liveKids(p).length > 1) return x; x = p; } return x; }
var lcMemo = { at: null, m: {} };
/* 줄기: 앞 줄 없이 바로 둘 이상으로 갈라지는 첫 줄. 어느 갈래에도 안 속하므로 색 대신 회색 (빌드 67: 화살표와 짝이 없는 색 막대가 생기던 것) */
var LINK_TRUNK = '#80838D';
function isTrunk(x) { return !predOf(x) && liveKids(x).length > 1; }
function linkColor(it) {
  if (!linkRoot(it)) return '';
  if (lcMemo.at !== IX) lcMemo = { at: IX, m: {} };
  var bh = branchHead(it); if (isTrunk(bh)) return LINK_TRUNK;
  var hs = lcMemo.m[it.caseId] || (lcMemo.m[it.caseId] = itemsOf(it.caseId).filter(function (x) { return !x.del && isHead(x) && !isTrunk(x); }).sort(function (a, b) { return (a.c || 0) - (b.c || 0); }).map(function (x) { return x.id; }));
  return LINK_COLORS[Math.max(0, hs.indexOf(bh.id)) % LINK_COLORS.length];
}
function linked(a, b) { return hasPred(b, a.id) || hasPred(a, b.id); }
function linkClick(id) {
  var src = IX.item[ui.linkFrom], t = IX.item[id];
  if (!src || !t || t.id === src.id) { ui.linkFrom = ''; render(); return; }
  if (t.caseId !== src.caseId) { toast('같은 PO 안의 안건끼리만 이을 수 있어'); return; }
  if (!linked(src, t) && isAncestor(t, src)) { toast('그 줄은 이미 이 흐름의 앞쪽이야'); return; }
  ui.linkFrom = '';   // 하나 이으면 바로 끝 (완료 안 눌러도 됨)
  change(function () {
    if (hasPred(t, src.id)) { dropPred(t, src.id); touch('items', t); return; }
    if (hasPred(src, t.id)) { dropPred(src, t.id); touch('items', src); return; }
    addPred(t, src.id); touch('items', t);   // 고른 줄(앞) → 누른 줄(뒤). 이미 앞 줄이 있으면 하나 더 모임
  });
}
ACT.linkStart = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')]; ui.pop = null; if (!it) { render(); return; } ui.linkFrom = it.id; ui.add = null; ui.openItem = ''; render(); };
ACT.linkEnd = function () { ui.linkFrom = ''; render(); };
ACT.unlink = function (el) { var it = IX.item[el.getAttribute('data-id')]; ui.pop = null; if (it) change(function () { it.ref = ''; it.also = []; touch('items', it); }, '연결을 끊었어'); else render(); };
ACT.unlinkAll = function (el) { var it = IX.item[el.getAttribute('data-id')]; ui.pop = null; if (!it) { render(); return; } change(function () { (IX.kids[it.id] || []).forEach(function (k) { var x = IX.item[k]; if (x) { dropPred(x, it.id); touch('items', x); } }); }, '연결을 모두 끊었어'); };
/* 우클릭 '끝': 이 줄과 같은 색 화살표(같은 갈래)로 이어진 줄을 끝난 것으로 보냄. 다른 색 화살표로 아직 열린 다른 갈래에 이어진 줄은 남김.
 * 끝난 것을 펼치면 줄 배치와 화살표가 원래 모양 그대로 보임. 체크로는 절대 끝난 것에 안 들어감 */
function endBranch(it) {
  var bh = linkRoot(it) ? branchHead(it).id : '', S = bh ? itemsOf(it.caseId).filter(function (x) { return !x.del && linkRoot(x) && branchHead(x).id === bh; }) : [it], inS = {};
  S.forEach(function (x) { inS[x.id] = 1; });
  return S.filter(function (x) { return !liveKids(x).some(function (k) { var y = IX.item[k]; return y && !inS[y.id] && !y.ended; }); });
}
/* 빌드 69: 끝나는 줄에 딸린 하위 항목 중 '다 체크한 흐름'은 같이 끝난 것으로. 아직 안 끝난 하위는 판에 그대로 남음(열린 일은 안 치움) */
function endSet(it) {
  var out = endBranch(it), seen = {}; out.forEach(function (x) { seen[x.id] = 1; });
  for (var i = 0; i < out.length && i < 3000; i++) subsOf(out[i]).forEach(function (sb) {
    if (seen[sb.id] || sb.ended) return;
    var es = endBranch(sb); if (es.indexOf(sb) < 0 || !es.every(function (y) { return showSide(y) === 'done'; })) return;
    es.forEach(function (y) { if (!seen[y.id]) { seen[y.id] = 1; out.push(y); } });
  });
  return out;
}
ACT.itEnd = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')]; ui.pop = null; if (!it) { render(); return; }
  var go = endSet(it);
  if (!go.length) { render(); return; }
  var t = now();
  change(function () { go.forEach(function (x) { if (showSide(x) !== 'done') setSide(x, 'done', '끝'); x.ended = t; touch('items', x); }); });
};
/* 줄 우클릭(폰은 길게 누르기) → 연결하기 메뉴 */
document.addEventListener('contextmenu', function (e) {
  var ln = e.target.closest && e.target.closest('.ln[data-id]'); if (!ln || ui.linkFrom) return;
  if (e.target.closest('input,textarea')) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var lr = ln.getBoundingClientRect();   // 메뉴는 누른 점이 아니라 늘 그 줄 바로 밑 왼쪽에
  ui.pop = { type: 'item', id: ln.getAttribute('data-id'), x: Math.max(8, Math.min(lr.left, winW() - 280)), y: Math.max(8, lr.bottom + 4), ay: lr.top, ap: SJ && ln.closest('.apl') ? 1 : 0 };   // ap = 관리표 줄(부서 · 시점 · 출처 · 누구 차례 고르기). 아래에 자리가 없으면 그린 뒤 줄 위로 옮김(30-core.js popFit)
  render();
});
/* 빌드 66 (사용자 요청): 블록 우클릭 → 삭제. 업체 · PO · 항차(왼쪽 목록 · 판 둘 다) · 흐름 띠.
 * 묻지 않고 누른 블록만 지움(Ctrl+Z로 그대로). 목록에선 '이름 바꾸기'도 같이 (예전 우클릭 = 이름 바꾸기) */
function blkDelCo(co) {
  var t = now(); trashMark('companies', co, co.id, t);
  doc.cases.forEach(function (c) { if (c.companyId === co.id && !c.del) trashMark('cases', c, co.id, t); });
  if (ui.sel && (IX.cs[ui.sel] || {}).companyId === co.id) ui.sel = ''; if (ui.co === co.id) { ui.co = ''; ui.only = ''; } ui.trashHot = Date.now();
}
function blkDelCase(c) {
  var t = now(), kids = !isLot(c) ? lotsOfOrder(c) : [];
  trashMark('cases', c, c.id, t); kids.forEach(function (x) { trashMark('cases', x, c.id, t); });
  if (ui.sel === c.id || kids.some(function (x) { return x.id === ui.sel; })) ui.sel = '';
  if (ui.only === c.id || kids.some(function (x) { return x.id === ui.only; })) ui.only = '';
  ui.editCase = ''; ui.trashHot = Date.now();
}
function blkTarget(t) {
  if (!t.closest || t.closest('input,textarea,.pop,.menu,.dlg')) return null;
  var b;
  if ((b = t.closest('.band[data-ids]'))) return { k: 'band', id: b.getAttribute('data-ids'), el: b };
  if ((b = t.closest('.tn [data-id]:is([data-a="goCo"],[data-a="goCase"])')) && b.getAttribute('data-id')) return { k: b.getAttribute('data-a') === 'goCase' ? 'case' : 'co', id: b.getAttribute('data-id'), el: b, rail: 1 };   // 수주 138 위 두 줄 탭 = 예전 목록과 같은 메뉴
  if ((b = t.closest('.rail .ri[data-id]:not(.rall)'))) return { k: b.getAttribute('data-a') === 'goCase' ? 'case' : 'co', id: b.getAttribute('data-id'), el: b, rail: 1 };
  if ((b = t.closest('.crow[data-id]'))) return { k: 'case', id: b.getAttribute('data-id'), el: b.querySelector('.cs') || b };
  if ((b = t.closest('.bd .mcard[data-id]'))) return { k: 'case', id: b.getAttribute('data-id'), el: b };   // 간단히 보기 카드(줄 밖 자리)
  if (SJ && (b = t.closest('.apr[data-id]:not(.apnew)')) && (RD && t.closest('.pono, .pohd>.apfold') || t.closest('.poh') && !t.closest('button,.ln'))) return { k: 'case', id: b.getAttribute('data-id'), el: b };   // 수주 관리표: P\u004f 한 줄의 머리 · 사양 · 진행 칸(간단히 보기로 보내기 · 삭제 등)
  if ((b = t.closest('.cohr[data-id]'))) return { k: 'co', id: b.getAttribute('data-id'), el: b };
  return null;
}
document.addEventListener('contextmenu', function (e) {
  if (ui.linkFrom || ui.modal) return;
  var T = blkTarget(e.target); if (!T) return;
  var ok = T.k === 'co' ? IX.company[T.id] : T.k === 'case' ? IX.cs[T.id] : T.id; if (!ok) return;
  e.preventDefault();
  var z = window.ZM || 1, mx = Math.max(8, Math.min(e.clientX, winW() - 240 * z)), my = Math.max(8, Math.min(e.clientY, winH() - 120 * z));
  ui.menu = false; ui.pop = { type: 'blk', k: T.k, id: T.id, rail: T.rail ? 1 : 0, x: mx, y: my };
  render();
});
function blkPopHtml(p) {
  if (p.k === 'case' && tplIsCase(p.id)) return tplPopHtml(p);   // 모듈 틀 카드: 이름 바꾸기 · 복제 · 틀 삭제
  var name = '', what = '', urg = '';
  if (p.k === 'co') { var co = IX.company[p.id]; if (!co) return ''; name = co.name; what = '업체'; urg = urgRowHtml('co', co.id, urgOwn(co)); }
  else if (p.k === 'case') { var c = IX.cs[p.id]; if (!c) return ''; name = c.name; what = isLot(c) ? '항차' : 'PO'; urg = urgRowHtml('case', c.id, urgOwn(c)); }
  else { var n = bandLines(p.id).length; if (!n) return ''; name = '흐름 띠 (줄 ' + n + '개)'; what = '흐름'; }
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph tx" style="max-width:240px">' + esc(name) + '</div>' +
    (SJ && p.rail && p.k === 'case' && !isLot(IX.cs[p.id]) && !IX.cs[p.id].closed ? '<button data-a="railAddSub" data-id="' + p.id + '">+ \ud56d\ucc28 추가하기</button>' : '') +
    (SJ && p.k === 'co' ? '<button data-a="railAdd" data-id="' + p.id + '">+ P\u004f 추가하기</button>' : '') + urg +   // 수주 업체(목록 · 판 업체 띠) 우클릭 첫 줄(사용자 12/19 밤 "+ 없애라, 우클릭해서 추가하게")   // 수주 목록 P\u004f 줄(사용자 12/19 "+ 없애자 · 우클릭하면 첫 번째를 + 항차 추가하기")
    (p.rail && !(SJ && p.k === 'case' && isLot(IX.cs[p.id])) ? '<button data-a="blkRename">이름 바꾸기</button>' : '') + (p.k === 'case' ? miniMenuBtn(IX.cs[p.id]) + coMoveHtml(p) : '') + (p.k !== 'band' ? '<button data-a="blkDup">복제 <span class="mut">Ctrl+D</span></button>' : '') +
    (SJ && !p.rail && p.k !== 'band' ? '' : '<button class="pdel" data-a="blkDel">삭제하기 <span class="mut">(' + (p.k === 'band' ? 'Ctrl+Z' : 'Ctrl+Z · 7일 보관') + ')</span></button>') + '</div>';   // 수주 앱(사용자 12/17): 판의 머리(업체 · PO · 항차 헤딩)는 못 지움. 지우기는 왼쪽 목록에서
}
/* 빌드 71: 급한 정도 고르기 (줄 · 항차 · PO · 업체 공통). 같은 값을 다시 고르면 그대로 닫힘 */
ACT.urgSet = function (el, e) {
  if (e) e.stopPropagation();
  var k = el.getAttribute('data-k'), id = el.getAttribute('data-id'), v = el.getAttribute('data-v') || '';
  var x = k === 'item' ? IX.item[id] : k === 'case' ? IX.cs[id] : IX.company[id]; ui.pop = null;
  if (!x || urgOwn(x) === v) { render(); return; }
  change(function () { x.urg = v; touch(k === 'item' ? 'items' : k === 'case' ? 'cases' : 'companies', x); }, '급한 정도: ' + urgName(v));
};
/* 빌드 72: 점을 누르면 빨강 → 노랑 → 초록 → 없음 (그 블록 자기 표시만 바꿈. 목록 이동 · PO 고르기 · 이름 바꾸기는 안 함). Ctrl+Z로 한 단계씩 */
ACT.urgCycle = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var k = el.getAttribute('data-k'), id = el.getAttribute('data-id'), x = k === 'case' ? IX.cs[id] : IX.company[id]; if (!x) return;
  var v = URG_NEXT[urgOwn(x)] || '';
  change(function () { x.urg = v; touch(k === 'case' ? 'cases' : 'companies', x); }, '급한 정도: ' + urgName(v));
};
ACT.blkRename = function () {
  var p = ui.pop; ui.pop = null; if (!p) { render(); return; }
  if (TNAV && !ui.tnList) { ui.tnList = true; render(); }   // 수주 138: 이름 바꾸기는 겹친 목록에서(두 번 눌러 고치기와 같은 칸)
  var el = document.querySelector('.rail .ri[data-id="' + p.id + '"]'); if (!el || !railEditStart(el)) render();
};
ACT.blkDel = function () {
  var p = ui.pop; ui.pop = null; if (!p) { render(); return; }
  if (p.k === 'co') { var co = IX.company[p.id]; if (co) change(function () { blkDelCo(co); }, '지웠어: ' + co.name + ' (Ctrl+Z로 되돌리기)'); else render(); return; }
  if (p.k === 'case') { var c = IX.cs[p.id]; if (c) change(function () { blkDelCase(c); }, '지웠어: ' + c.name + ' (Ctrl+Z로 되돌리기)'); else render(); return; }
  var its = bandLines(p.id);
  if (!its.length) { render(); return; }
  change(function () { its.forEach(function (it) { it.del = 1; it.ref = ''; it.also = []; touch('items', it); }); if (ui.openItem && its.some(function (it) { return it.id === ui.openItem; })) ui.openItem = ''; }, '흐름 띠를 지웠어 (Ctrl+Z로 되돌리기)');
};
/* ───────── 빌드 67: 지울 범위 미리 보기 ─────────
 * 사용자: "✕를 누르면 바로 앞의 것이 지워질 줄 알았는데 엉뚱한 게 지워졌다. 마우스를 올리면 뭐가 지워질지 테두리라도 보여 줘."
 * ✕ · 메뉴의 "삭제" · "끝"에 마우스를 올리면 실제로 지워질(치워질) 것 전부에 빨간 테(.delmark). 판과 왼쪽 목록 둘 다.
 * 우클릭 메뉴가 떠 있는 동안에는 그 메뉴가 가리키는 대상에 회색 테(.ctxmark). 지우는 코드와 같은 규칙으로 대상을 셈 */
/* 흐름 띠에 든 줄 전부: 띠의 줄 + 그 밑에 들여 그려진 하위 항목 (띠 안에 보이는 것 = 지워지는 것) */
function bandLines(ids) {
  var out = [];
  String(ids).split(',').forEach(function (x) { var it = IX.item[x]; if (!it || it.del) return; [it].concat(nestTree(it)).forEach(function (y) { if (out.indexOf(y) < 0) out.push(y); }); });
  return out;
}
function markEls(kind, id) {
  var q = function (sel) { return [].slice.call(document.querySelectorAll(sel)); }, out = [];
  if (kind === 'item') out = q('.bd .ln[data-id="' + id + '"]');
  else if (kind === 'items') String(id).split(',').forEach(function (x) { out = out.concat(q('.bd .ln[data-id="' + x + '"]')); });
  else if (kind === 'band') { out = q('.bd .band[data-ids="' + id + '"]'); bandLines(id).forEach(function (x) { out = out.concat(q('.bd .ln[data-id="' + x.id + '"]')); }); }
  else if (kind === 'case') {
    var c = IX.cs[id]; if (!c) return [];
    var ids = [c.id].concat(isLot(c) ? [] : lotsOfOrder(c).map(function (x) { return x.id; })), rows = [];
    ids.forEach(function (x) { rows = rows.concat(q('.bd .crow[data-id="' + x + '"]')); out = out.concat(q('.rail .ri[data-id="' + x + '"]')); });
    out = out.concat(q('.bd .mcard[data-id="' + c.id + '"]'));   // 간단히 보기 카드째
    if (SJ && apOn() && !ui.miniView) { if (!isLot(c)) out = out.concat(q('.bd .apr[data-id="' + c.id + '"]')); else out = out.concat(pohLotEls(c.id)); }   // 가운데 판의 P\u004f 카드째 · 항차 줄(r19, 검사 F225: 목록에서 지울 때 판에는 테가 없었음)
    var g = rows[0] && rows[0].parentNode;   // 카드 안의 줄이 전부 지워지면 카드째로 표시
    if (g && g.classList.contains('cgrp') && g.querySelectorAll('.crow').length === rows.length && rows.every(function (r) { return r.parentNode === g; })) out.push(g); else out = out.concat(rows);
  }
  else if (kind === 'co') {   // 판: 업체 구역 전체. 목록: 업체 줄 + 그 아래 PO · 항차 줄 전부
    out = q('.bd .cog[data-co="' + id + '"]').concat(q('.rail .ri[data-a="goCo"][data-id="' + id + '"]'));
    doc.cases.forEach(function (c) { if (c.companyId === id && !c.del) out = out.concat(q('.rail .ri[data-id="' + c.id + '"]')); });
  }
  return out;
}
/* 이 단추를 누르면 지워질 것들 */
function delTargets(b) {
  var a = b.getAttribute('data-a'), id = b.getAttribute('data-id'), it;
  if (SJ && (a === 'itDelete' || a === 'sjIssueDel' || a === 'itEnd')) return sjDelEls(id);   // 수주 앱: 그 줄 + 딸린 하위 · 만약 (머리줄이면 이슈째)
  if (a === 'itDelete') return markEls('item', id);
  if (a === 'sjsDel') { var sr = b.closest('.sjsr') || document.querySelector('.sjsr [data-id="' + id + '"][data-i="' + b.getAttribute('data-i') + '"]'); return sr ? [sr.closest('.sjsr') || sr] : []; }
  if (a === 'pohLotDel') return pohLotDelEls(id, parseInt(b.getAttribute('data-k'), 10));
  if (a === 'caseDelQuick') return markEls('case', id);
  if (a === 'coDelQuick') return markEls('co', id);
  if (/^(duty|spell|spec)Del$/.test(a) && ui.pop && ui.pop.type === a.slice(0, -3)) { var tr = document.querySelector({ dutyDel: '.dutyr', spellDel: '.spr', specDel: '.specr' }[a] + '[data-i="' + ui.pop.i + '"]'); return tr ? getComputedStyle(tr).display === 'contents' ? [].slice.call(tr.children) : [tr] : []; }   // 업무 분장 · 표기 규칙 · 제품 스펙(검사 F063)
  if (a === 'blkDel' && ui.pop && ui.pop.type === 'blk') return markEls(ui.pop.k, ui.pop.id);
  if (a === 'itEnd' && (it = IX.item[id])) return markEls('items', endSet(it).map(function (x) { return x.id; }).join(','));   // '끝' = 같은 갈래(같은 색 화살표) 줄 + 거기 딸린 다 끝난 하위
  if (a === 'pOut') { var w = b.closest('.whow'); return w ? [w] : []; }
  if (a === 'factDel') { var fr = b.closest('.fr'); return fr ? [fr] : []; }
  if (a === 'pDel') { var pw = b.closest('.popw'); return pw ? [pw] : []; }
  if (a === 'coMemoClr') { var mw = b.closest('.mwrap'); return mw ? [mw.querySelector('.bmemo') || mw] : []; }
  return [];
}
var delMarkBtn = null;
function delMarkClear() { delMarkBtn = null; [].forEach.call(document.querySelectorAll('.delmark'), function (x) { x.classList.remove('delmark'); }); }
function delMarkAt(t) {
  var b = t && t.closest ? t.closest('[data-a="sjsDel"],[data-a="sjIssueDel"],[data-a="itDelete"],[data-a="caseDelQuick"],[data-a="coDelQuick"],[data-a="blkDel"],[data-a="pohLotDel"],.pop [data-a="itEnd"],[data-a="pOut"],[data-a="factDel"],[data-a="pDel"],[data-a="coMemoClr"],.pop [data-a="dutyDel"],.pop [data-a="spellDel"],.pop [data-a="specDel"]') : null;
  if (b && b.classList.contains('prswait')) b = null;   // 아직 안 눌리는 막 뜬 ✕(28-press.js)
  if (b === delMarkBtn) return;
  delMarkClear(); if (!b) return;
  delMarkBtn = b; delTargets(b).forEach(function (x) { x.classList.add('delmark'); });
}
document.addEventListener('mouseover', function (e) { delMarkAt(e.target); });
document.addEventListener('focusin', function (e) { delMarkAt(e.target); });
document.addEventListener('mouseleave', delMarkClear);
/* 우클릭 메뉴가 가리키는 대상 표시 (그릴 때마다) */
function ctxMark() {
  var p = ui.pop; if (p && p.type === 'pohlot') { pohLotDelEls(p.id, p.k).forEach(function (x) { x.classList.add('ctxmark'); }); return; }
  var p = ui.pop; if (!p || (p.type !== 'blk' && p.type !== 'item')) return;
  (p.type === 'item' ? markEls('item', p.id) : markEls(p.k, p.id)).forEach(function (x) { x.classList.add('ctxmark'); });
}
var hoverGroup = '';
function groupIds(it) { var r = linkRoot(it); if (!r) return []; var out = [], q = [r.id], seen = {}; while (q.length) { var k = q.shift(); if (seen[k] || !IX.item[k]) continue; seen[k] = 1; out.push(k); (IX.kids[k] || []).forEach(function (c) { q.push(c); }); predsOf(IX.item[k]).forEach(function (p) { q.push(p.id); }); } return out; }
function drawLinks() {
  if (SJ) return;
  var box = document.querySelector('[data-sc="board"]'); if (!box) return;
  var svg = box.querySelector('svg.links');
  if (!svg) { svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'links'); svg.setAttribute('aria-hidden', 'true'); box.appendChild(svg); }
  // 이어진 선은 항상 그림. 마우스를 올렸거나 펼친(또는 연결 중인) 묶음만 진하게
  var gid = hoverGroup || (ui.linkFrom && IX.item[ui.linkFrom] ? (linkRoot(IX.item[ui.linkFrom]) || IX.item[ui.linkFrom]).id : '') || (ui.openItem && IX.item[ui.openItem] && linkRoot(IX.item[ui.openItem]) ? linkRoot(IX.item[ui.openItem]).id : '');
  svg.innerHTML = '';
  [].forEach.call(box.querySelectorAll('.ln.hl'), function (x) { x.classList.remove('hl'); });
  var B = zr(box), ox = box.scrollLeft - B.left, oy = box.scrollTop - B.top;
  svg.setAttribute('width', box.scrollWidth); svg.setAttribute('height', box.scrollHeight);
  var lo = '', hi = '';
  Object.keys(IX.kids).forEach(function (rid) {
    var root = IX.item[rid]; if (!root || root.del) return;
    var pEl = box.querySelector('.ln[data-id="' + rid + '"]'); if (!pEl || pEl.closest('.mcard')) return;   // 간단히 보기 카드 안은 화살표 없이(번호 목록)
    var on = topOf(root).id === gid, pcol = linkColor(root), P = zr(pEl), html = '';
    if (on) pEl.classList.add('hl');
    IX.kids[rid].forEach(function (k) {
      var cEl = box.querySelector('.ln[data-id="' + k + '"]'); if (!cEl || cEl.closest('.mcard')) return; if (on) cEl.classList.add('hl');
      var C = zr(cEl), sameCol = Math.abs(C.left - P.left) < 4, col = linkColor(IX.item[k]) || pcol;   // 화살표는 뒤 줄(갈래) 색
      var x1, y1 = P.top + P.height / 2 + oy, x2, y2 = C.top + C.height / 2 + oy, d, dir = 1;
      if (sameCol) { x1 = P.left + ox + 2; x2 = C.left + ox + 2; var bx = x1 - 16; d = 'M' + x1 + ' ' + y1 + ' C' + bx + ' ' + y1 + ' ' + bx + ' ' + y2 + ' ' + (x2 - 6) + ' ' + y2; }
      else { var lr = C.left > P.left; dir = lr ? 1 : -1; x1 = (lr ? P.right : P.left) + ox; x2 = (lr ? C.left : C.right) + ox; var m = (x1 + x2) / 2; d = 'M' + x1 + ' ' + y1 + ' C' + m + ' ' + y1 + ' ' + m + ' ' + y2 + ' ' + (x2 - 6 * dir) + ' ' + y2; }
      var op = on ? 1 : .8, a = on ? 7 : 6;   // 화살촉: 뒤 줄 쪽
      html += '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + (on ? 2.4 : 1.8) + '" stroke-linecap="round" opacity="' + op + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + (on ? 3 : 2.2) + '" fill="' + col + '" opacity="' + op + '"/>' +
        '<path d="M' + x2 + ' ' + y2 + ' L' + (x2 - a * dir) + ' ' + (y2 - a * .6) + ' L' + (x2 - a * dir) + ' ' + (y2 + a * .6) + ' Z" fill="' + col + '" opacity="' + op + '"/>';
    });
    if (on) hi += html; else lo += html;
  });
  /* 빌드 69: 다른 칸에 놓인 하위 항목 ↔ 윗줄 = 화살촉 없는 회색 점선(흐름 화살표 = 색 실선 + 화살촉 과 구분). 화살표보다 조금 아래를 지나 겹치지 않음.
   * 줄에 올리면 그 줄의 윗줄 · 하위 항목에 테(.fam), 그 점선만 진하게 */
  [].forEach.call(box.querySelectorAll('.ln.fam'), function (x) { x.classList.remove('fam'); });
  var HV = hoverFam && IX.item[hoverFam], famIds = {};
  if (HV) { var hp = parentOf2(HV); if (hp) famIds[hp.id] = 1; subsOf(HV).forEach(function (x) { famIds[x.id] = 1; }); if (hp || Object.keys(famIds).length) famIds[HV.id] = 1; }
  Object.keys(famIds).forEach(function (id) { var el = box.querySelector('.ln[data-id="' + id + '"]'); if (el) el.classList.add('fam'); });
  var tlo = '', thi = '';
  [].forEach.call(box.querySelectorAll('.ln.subx[data-up]'), function (cEl) {
    var pEl = box.querySelector('.ln[data-id="' + cEl.getAttribute('data-up') + '"]'); if (!pEl || cEl.closest('.mcard')) return;
    var P = zr(pEl), C = zr(cEl), cid = cEl.getAttribute('data-id'), on = !!(HV && (HV.id === cid || HV.id === cEl.getAttribute('data-up')));
    if (Math.abs(C.left - P.left) < 4) return;
    var lr = C.left > P.left, x1 = (lr ? P.right : P.left) + ox, x2 = (lr ? C.left : C.right) + ox, y1 = P.top + Math.min(P.height - 7, P.height / 2 + 8) + oy, y2 = C.top + 13 + oy, m = (x1 + x2) / 2;
    var seg = '<path class="tie" d="M' + x1 + ' ' + y1 + ' C' + m + ' ' + y1 + ' ' + m + ' ' + y2 + ' ' + x2 + ' ' + y2 + '" fill="none" stroke="' + (on ? '#60646C' : '#8B8D98') + '" stroke-width="' + (on ? 1.8 : 1.4) + '" stroke-dasharray="2 4" stroke-linecap="round"/>';
    if (on) thi += seg; else tlo += seg;
  });
  svg.innerHTML = tlo + lo + thi + hi;
}
var hoverFam = '';
document.addEventListener('mouseover', function (e) {
  var ln = e.target.closest && e.target.closest('[data-sc="board"] .ln'); var it = ln && IX.item[ln.getAttribute('data-id')];
  var g = it && linkRoot(it) ? linkRoot(it).id : '', f = it && (parentOf2(it) || subsOf(it).length) ? it.id : '';
  if (g !== hoverGroup || f !== hoverFam) { hoverGroup = g; hoverFam = f; drawLinks(); }
});
window.addEventListener('resize', function () { drawLinks(); });

/* 칸에서 다른 데를 누르면(포커스가 빠지면) 쓰던 안건을 바로 저장 */
function quietChange(fn) { snapshot(); fn(); reindex(); if (typeof wkLogAfter === 'function') wkLogAfter(undoStack[undoStack.length - 1]); persist(); setTimeout(function () { if (!typing()) render(); else pendingRender = true; }, 250); }
document.addEventListener('focusout', function (e) {
  if (rendering) return;   // 화면을 다시 그리느라 빠진 것은 무시
  var el = e.target, fk = el.getAttribute && el.getAttribute('data-fk'), to = e.relatedTarget;
  if (fk === 'cedit' && ui.newCase && !(el.value || '').trim()) {   // 새 항차를 빈 채로 나가면 그 줄은 사라짐
    var nc = IX.cs[el.getAttribute('data-case')];
    setTimeout(function () {
      var ae = document.activeElement;   // 같은 이름 칸이 다시 그려져 커서가 그대로 거기 있으면 나간 게 아님
      if (ae === el || (ae && ae.getAttribute && ae.getAttribute('data-fk') === 'cedit' && ae.getAttribute('data-case') === el.getAttribute('data-case'))) return;
      ui.editCase = ''; if (!dropNewCase(nc)) render();
    }, 0);
    return;
  }
  if (fk === 'add' || fk === 'addAfter') {
    var a = ui.add; if (!a) return;
    if (to && to.closest && to.closest('.add')) return;          // 같은 상자 안 (지나면 직접 쓰기 칸 등)
    var text = (a.text || '').trim(); ui.add = null;
    if (!text) { setTimeout(function () { if (!typing()) render(); }, 250); return; }
    var after = a.after === 'custom' ? (a.afterText || '').trim() : a.after;
    quietChange(function () { newItem(a.caseId, a.side, text, { who: a.who, until: a.until, after: after, noParse: a.noParse, ref: a.ref, parent: a.parent }); });
    toast('저장했어: ' + text, true);
  } else if (fk === 'qa-me' || fk === 'qa-cu' || fk === 'qa-in') {
    var col = fk.slice(3), t = (ui.qadd[col] || '').trim(); if (!t || !IX.cs[ui.sel]) return;
    ui.qadd[col] = ''; var sel = ui.sel, st = ui.tab === 'work' ? ui.selStep : '';
    quietChange(function () { newItem(sel, col === 'me' ? 'me' : 'wait', t, { stepId: st, who: col }); });
    toast('저장했어: ' + t, true);
  }
});

/* 빌드 72 (사용자: "다음 단계로 넘길 때 자동으로 체크 완료 되지 않게. 미리 전체 플로우 그리려고"): 다음 줄을 만들어도 앞 줄은 그대로. 체크는 사람이 직접.
 * 답 기다림 → 회신 필요: 내 차례 맨 아래에 "회신:" 안건을 새로 만들어 선으로 이음 */
ACT.itReply = function (el) {
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  var nw;
  change(function () {
    nw = newItem(it.caseId, 'me', '회신: ' + it.text.replace(/^(회신|확인 요청): /, '').replace(/\s*(회신|답변|답)$/, ''), { stepId: it.stepId, noParse: true });
    nw.ref = it.id; nw.c = now() + 1; touch('items', nw);
    if (ui.openItem === it.id) ui.openItem = '';
  }, '내 차례에 회신 안건을 넣었어');
};
ACT.itAnswered = ACT.itReply;
/* 내 차례 → 물어보기: 내부(또는 다른 곳)에 새로 묻는 답 기다림을 만들어 선으로 이음. 이름은 바로 고칠 수 있게 펼침 */
ACT.itAsk = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  var nw;
  change(function () {
    nw = newItem(it.caseId, 'wait', it.text.replace(/^(회신|확인 요청): /, '') + ' 답', { stepId: it.stepId, noParse: true, who: el.getAttribute('data-who') || 'cu' });
    nw.ref = it.id; touch('items', nw);
    ui.sel = it.caseId; ui.openItem = nw.id; ui.focus = 'ttl-' + nw.id;
  }, '답 기다림에 넣고 이었어. 이름 · 누구 답 · 기한을 바로 고쳐');
};

/* 내 차례 줄의 "→ 답 대기": 답 기다림 칸에(앞 줄은 그대로, 빌드 72) 같은 내용을 화살표로 이어 만들고, 바로 이름을 고칠 수 있게 */
ACT.waitPick = function (el, e) { if (e) { e.stopPropagation(); e.preventDefault(); } var id = el.getAttribute('data-id'); ui.waitPick = ui.waitPick === id ? '' : id; render(); };
ACT.whoSet = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var it = IX.item[el.getAttribute('data-id')], w = el.getAttribute('data-who') === 'in' ? 'in' : 'cu'; if (!it) return;
  change(function () { it.who = w; touch('items', it); });
};
ACT.whoCycle = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  change(function () { it.who = it.who === 'cu' ? 'in' : 'cu'; it.m = now(); touch('items', it); });
};
ACT.itWait = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var it = IX.item[el.getAttribute('data-id')], nw; if (!it) return; ui.waitPick = ''; ui.pop = null;
  change(function () {
    nw = newItem(it.caseId, 'wait', '', { stepId: it.stepId, noParse: true, ref: it.id, who: el.getAttribute('data-who') || '' });   // 빈 줄로 만들고 바로 입력. 앞 줄은 체크하지 않음(빌드 72)
    ui.editItem = nw.id; ui.focus = 'tedit';
  }, '회신 대기로 넘겼어: ' + it.text);
};
/* 내 차례 줄의 "+ 답 기다림": 같은 건의 답 기다림 칸에 쓰기 상자를 열고, 쓰는 것마다 이 줄에 자동으로 이음 (여러 개 연달아 가능) */
ACT.addReply = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  ui.add = { caseId: it.caseId, side: 'wait', ref: it.id, text: '', who: 'cu', until: '', after: '', afterText: '', noParse: false };   // 고객 칸에 열림. 상자의 '누구 답'에서 내부를 고르면 내부 칸으로 옮겨 감
  ui.focus = 'add';
  selectCase(it.caseId, true, true);
};
ACT.addNoRef = function () { if (ui.add) { ui.add.ref = ''; ui.focus = 'add'; render(); } };
CHG.itemRef = function (el) {
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return; var v = el.value, p = v && IX.item[v];
  if (p && isAncestor(it, p)) { toast('그 줄은 이 줄 뒤에 있어서 앞으로 둘 수 없어'); render(); return; }
  change(function () { it.ref = p ? p.id : ''; touch('items', it); }, p ? '이었어' : '이음을 풀었어');
};

/* 폰·폴드: 길게 누르면 연결하기 메뉴. 손을 떼지 않고 그대로 움직이면 메뉴가 닫히고 끌기(PC 마우스 끌기와 같은 함수:
 * 다른 칸 · 순서 · 하위로 넣기 · 다른 카드). 끄는 동안 화면은 안 움직이고, 손가락이 위 · 아래 끝에 가면 저절로 넘어감 */
var lpT = 0, lpX = 0, lpY = 0, lpId = '', tdg = null;
function tdEv(x, y, el) { return { button: 0, buttons: 1, clientX: x, clientY: y, target: el || document.elementFromPoint(x, y) || document.body, fromTouch: 1, preventDefault: function () {} }; }
function tdMove(x, y) { tdg.x = x; tdg.y = y; var ev = tdEv(x, y); if (tdg.sj) sgMove(ev); else dgMove(ev); }
function tdScroller(el) {
  for (var p = el && el.parentElement; p && p !== document.body; p = p.parentElement) { var o = getComputedStyle(p).overflowY; if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight + 1) return p; }
  return document.scrollingElement || document.documentElement;
}
function tdTick() {
  if (!tdg) return;
  var y = tdg.y, H = winH(), sc = tdg.sc, d = y < 70 ? -Math.ceil((70 - y) / 5) : y > H - 70 ? Math.ceil((y - (H - 70)) / 5) : 0;
  if (d) {
    var b0 = sc.scrollTop; sc.scrollTop = b0 + d; var dy = sc.scrollTop - b0;
    if (dy) { if (dg && dg.sibs) dg.sibs.forEach(function (sb) { sb.top -= dy; sb.mid -= dy; }); tdMove(tdg.x, y); }
  }
  tdg.raf = requestAnimationFrame(tdTick);
}
function tdStart(x, y) {
  var el = document.querySelector('.ln[data-id="' + lpId + '"][data-dg],.ln[data-id="' + lpId + '"][data-sdg]'); if (!el) return false;
  var r = el.getBoundingClientRect(), px = Math.max(r.left + 2, Math.min(lpX, r.right - 2)), py = Math.max(r.top + 2, Math.min(lpY, r.bottom - 2));
  var sj = SJ && el.hasAttribute('data-sdg'), ev = tdEv(px, py, el);
  if (sj) sgDown(ev); else dgDown(ev);
  if (!(sj ? sg : dg)) return false;
  tdg = { sj: sj, x: x, y: y, sc: tdScroller(el) };
  tdMove(x, y); tdg.raf = requestAnimationFrame(tdTick);
  return true;
}
function tdEnd(cancel) {
  if (!tdg) return; var t = tdg; tdg = null; cancelAnimationFrame(t.raf);
  if (cancel) { if (t.sj) sgStop(); else dgStop(); dragJustEnded = Date.now(); render(); return; }
  var ev = tdEv(t.x, t.y); if (t.sj) sgUp(ev); else dgUp(ev);
}
/* 메뉴를 그리면 누른 줄이 새로 그려져서, 그 뒤 손가락 이벤트는 문서까지 안 올라옴 → 누른 자리(옛 줄)에 직접 붙여 받음 */
function lpMove(e) {
  var t = e.touches[0]; if (!t) return;
  if (tdg) { if (e.cancelable) e.preventDefault(); tdMove(t.clientX, t.clientY); return; }
  var far = Math.abs(t.clientX - lpX) > 8 || Math.abs(t.clientY - lpY) > 8;
  if (lpT > 0 && far) { clearTimeout(lpT); lpT = 0; return; }
  if (lpT === -1 && far && e.touches.length === 1 && !ui.editItem && !ui.editCase) {   // 길게 누른 뒤 움직임 = 끌기
    if (e.cancelable) e.preventDefault();
    ui.pop = null; render(); lpT = 0; tdStart(t.clientX, t.clientY);
  }
}
function lpEnd(e) {
  lpOff();
  if (tdg) { if (e.cancelable) e.preventDefault(); window.__lpAt = Date.now(); tdEnd(e.type === 'touchcancel'); return; }
  if (lpT === -1 && e.type === 'touchend') { window.__lpAt = Date.now(); if (e.cancelable) e.preventDefault(); lpT = 0; return; }
  clearTimeout(lpT); lpT = 0;
}
var lpEl = null;
function lpOff() { if (!lpEl) return; lpEl.removeEventListener('touchmove', lpMove); lpEl.removeEventListener('touchend', lpEnd); lpEl.removeEventListener('touchcancel', lpEnd); lpEl = null; }
document.addEventListener('touchstart', function (e) {
  if (tdg) return;
  lpOff(); clearTimeout(lpT); lpT = 0;
  var ln = e.target.closest && e.target.closest('.ln[data-id]');
  if (!ln || ui.linkFrom || e.touches.length > 1 || e.target.closest('input,textarea,select,a,.pop')) return;   // 줄 안 딱지 · 단추 위를 길게 눌러도 그 줄
  var t = e.touches[0]; lpX = t.clientX; lpY = t.clientY; lpId = ln.getAttribute('data-id');
  lpEl = e.target; lpEl.addEventListener('touchmove', lpMove, { passive: false }); lpEl.addEventListener('touchend', lpEnd); lpEl.addEventListener('touchcancel', lpEnd);
  lpT = setTimeout(function () {
    var lr = ln.getBoundingClientRect();
    ui.pop = { type: 'item', id: lpId, x: Math.max(8, Math.min(lr.left, winW() - 280)), y: Math.max(8, lr.bottom + 4), ay: lr.top, ap: SJ && ln.closest('.apl') ? 1 : 0 };   // ap = 우클릭 메뉴와 같은 항목(누구 차례 · 담당자)
    lpT = -1; window.__lpAt = Date.now(); render();
  }, 550);
}, { passive: true });
/* 손가락으로 길게 누르기 = 우클릭 메뉴(할 일 줄 말고 나머지 전부: 목록 줄 · PO 칸 · 항차 줄 · 느낌표 · 탭 · 표 줄).
 * 아이패드 사파리는 길게 눌러도 contextmenu 를 안 보내서 손가락으로는 삭제하기 · 느낌표 없애기에 닿을 길이 없었음.
 * 브라우저가 스스로 보내는 기기(안드로이드)는 그쪽이 먼저 오므로 두 번 뜨지 않게 함. 움직이면(밀기 · 확대) 취소. 듣개는 passive 라 확대 · 밀기를 안 막음 */
var lpcT = 0, lpcX = 0, lpcY = 0, lpcNat = 0, lpcAt = 0, lpcHold = 0;
document.addEventListener('contextmenu', function (e) { if (e.isTrusted) lpcNat = Date.now(); }, true);
document.addEventListener('touchstart', function (e) {
  clearTimeout(lpcT); lpcT = 0; lpcHold = 0; lpcAt = 0; window.__lpAt = 0;   // 새로 누름 = 앞의 길게 누르기는 끝난 것(메뉴가 뜬 뒤 0.7초 안에 누른 항목이 씹히던 것도)
  var t0 = e.target; if (!SJ || !t0 || !t0.closest || !e.touches || e.touches.length !== 1 || tdg || ui.linkFrom) return;
  if (t0.closest('.ln[data-id]') && !t0.closest('.pop') || t0.closest('.pop,.dlg,.mbox') || t0 === document.activeElement && /^(INPUT|TEXTAREA)$/.test(t0.tagName)) return;   // 할 일 줄은 위에서 · 쓰는 중인 칸은 글 고르기 그대로
  var t = e.touches[0], at = Date.now(); lpcX = t.clientX; lpcY = t.clientY;
  lpcT = setTimeout(function () {
    lpcT = 0; if (lpcNat >= at) return;
    if (!document.contains(t0)) t0 = document.elementFromPoint(lpcX, lpcY); if (!t0) return;   // 누르는 사이 화면이 다시 그려졌으면 그 자리의 새 요소
    var ev = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, view: window, clientX: lpcX, clientY: lpcY, button: 2 });
    if (!t0.dispatchEvent(ev)) lpcHold = 1;   // 메뉴가 떴으면 손을 뗄 때 오는 누름은 버림
  }, 600);
}, { passive: true, capture: true });
document.addEventListener('touchmove', function (e) { var TT = e.touches || [], t = TT[0]; if (lpcT && (TT.length > 1 || !t || Math.abs(t.clientX - lpcX) > 8 || Math.abs(t.clientY - lpcY) > 8)) { clearTimeout(lpcT); lpcT = 0; } }, { passive: true, capture: true });
document.addEventListener('touchend', function () { clearTimeout(lpcT); lpcT = 0; if (lpcHold) { lpcHold = 0; lpcAt = Date.now(); window.__lpAt = lpcAt; } }, { passive: true, capture: true });
document.addEventListener('touchcancel', function () { clearTimeout(lpcT); lpcT = 0; lpcHold = 0; }, { passive: true, capture: true });
document.addEventListener('click', function (e) { if (lpcHold || lpcAt && Date.now() - lpcAt < 700) { lpcHold = 0;   /* 메뉴가 뜨며 누르던 요소가 사라지면 touchend 가 안 옴 → 뗄 때 오는 첫 누름을 버림 */   /* 메뉴가 손가락 밑에 떴어도 뗄 때 그 항목이 눌리지 않게 */ e.preventDefault(); e.stopPropagation(); lpcAt = 0; } }, true);
/* 손가락(검사 F170): 줄에 올려야 보이는 단추(담당자 · 하위 · 연결 · ✕)가 손가락이 닿는 순간 나타나 글 끝을 누르면 그 단추가 눌렸음
 * → 누르기 시작한 것이 그 단추가 아니면 처음 누른 글을 누른 것으로. 단추가 보인 다음 다시 누르면 그 단추 */
var tapEl = null, tapAt = 0;
document.addEventListener('touchstart', function (e) { tapEl = e.touches && e.touches.length === 1 ? e.target : null; tapAt = Date.now(); }, { passive: true, capture: true });
document.addEventListener('click', function (e) {
  var t0 = tapEl; if (!SJ || !t0 || !e.isTrusted || e.defaultPrevented || Date.now() - tapAt > 1500 || !e.target.closest) return;
  var b = e.target.closest('.ln .tail,.ln>.sjlkw,.ln>.xdel'); if (!b || b.contains(t0) || !document.contains(t0) || !t0.closest('.ln[data-id]') || t0.closest('.ln[data-id]') !== b.closest('.ln[data-id]')) return;
  tapEl = null; e.preventDefault(); e.stopPropagation();
  t0.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window, clientX: e.clientX, clientY: e.clientY }));
}, true);
/* 줄 위에서 시작한 손가락 움직임을 막을 수 있게 빈 처리를 미리 달아 둠(실제 처리는 lpMove).
 * 수주 161: 예전엔 화면 전체(document)에 달아서, 두 손가락 확대 · 밀기마다 브라우저가 앱 답을 기다려야 했음(자료가 많아 바쁘면 확대가 안 먹음) → 끌 수 있는 줄에만 */
var tchNo = function () {};
var tchTab = function (e) { if (typeof tabDg !== 'undefined' && tabDg && tabDg.hold && e.cancelable) e.preventDefault(); };   // 탭을 잡아 끄는 동안만 탭 줄이 안 밀리게(59-pjt.js)
function tchLines(root) { if (pcvTouch()) { [].forEach.call(root.querySelectorAll('.ln[data-id]'), function (l) { l.addEventListener('touchmove', tchNo, { passive: false }); }); [].forEach.call(root.querySelectorAll('.ctabs'), function (l) { l.addEventListener('touchmove', tchTab, { passive: false }); }); } }   // 같은 함수라 두 번 달리지 않음

/* 연결 모드에서 반대쪽 칸이 비었거나 맞는 줄이 없을 때: 그 자리에서 새로 쓰고 바로 이음 */
ACT.linkNew = function (el, e) {
  if (e) e.stopPropagation();
  var src = IX.item[ui.linkFrom]; if (!src) return;
  var side = el.getAttribute('data-side');
  ui.linkFrom = '';
  ui.add = { caseId: src.caseId, side: side, ref: src.id, text: '', who: side === 'wait' ? (el.getAttribute('data-who') === 'in' ? 'in' : 'cu') : '', until: '', after: '', afterText: '', noParse: false };
  ui.focus = 'add';
  selectCase(src.caseId, true, true);
};
/* 이름은 한 번 누르면 그 줄을 고르면서 그 자리에서 바로 고침 (창 없이). 누른 글자 자리에 커서 */
document.addEventListener('click', function (e) {
  var nm = e.target.closest && e.target.closest('.bd .crow[data-id] .nm'); if (!nm || ui.linkFrom || TOUCH || winW() <= 700) return;
  if (dragJustEnded && Date.now() - dragJustEnded < 300) return;
  var id = nm.closest('.crow[data-id]').getAttribute('data-id'), c = IX.cs[id]; if (!c) return;
  e.preventDefault(); e.stopPropagation();
  var at = c.name.length;
  try { var rg = document.caretRangeFromPoint && document.caretRangeFromPoint(e.clientX, e.clientY); if (rg && nm.contains(rg.startContainer)) at = rg.startOffset; } catch (x) {}
  closeFloat(); ui.editItem = ''; ui.editCase = c.id; ui.focus = 'cedit';
  selectCase(c.id);
  var inp = document.querySelector('[data-fk="cedit"]'); if (inp) { inp.focus(); try { inp.setSelectionRange(at, at); } catch (x) {} }
}, true);

ACT.doneMore = function (el, e) { if (e) e.stopPropagation(); window.__flip = true; var k = el.getAttribute('data-k'); ui.doneOpen = ui.doneOpen || {}; if (ui.doneOpen[k]) delete ui.doneOpen[k]; else ui.doneOpen[k] = 1; render(); };

/* 화면 배율(zoom) 보정: 화면 좌표 → 배율 안 좌표 */
function zx(v) { return Math.round(v / (window.ZM || 1)); }
function zr(el) { var r = el.getBoundingClientRect(), z = window.ZM || 1; return { left: r.left / z, right: r.right / z, top: r.top / z, bottom: r.bottom / z, width: r.width / z, height: r.height / z }; }

ENT.qlineSave = function (el) {
  var text = lineText(el.value), cid = el.getAttribute('data-case'), side = el.getAttribute('data-side'); if (!text || !IX.cs[cid]) return;
  el.value = ''; ui.focus = el.getAttribute('data-fk');
  change(function () { newItem(cid, side, text, { who: el.getAttribute('data-who') || '' }); });
};

/* ───────── 고정 메모 (건마다 '이름: 값') ───────── */
function factsBoardHtml(c, full) {
  var fs = factsOf(c).filter(function (f) { return !(isEuKey(f.k) && (f.v || '').trim()); }); if (!fs.length) return '';
  var show = full ? fs : fs.length > 3 ? fs.slice(0, 2) : fs;
  return '<button type="button" class="fxs" data-a="factOpen" data-case="' + c.id + '" title="고정 메모 · 눌러서 고치기">' + show.map(function (f) {
    return (f.k ? '<span class="fk">' + esc(f.k) + '</span>' : '') + '<span class="fv' + (f.k ? '' : ' solo') + '">' + esc(f.v || '') + '</span>';
  }).join('') + (!full && fs.length > 3 ? '<span class="fmore">메모 ' + (fs.length - 2) + '개 더</span>' : '') + '</button>';
}
function factsEditHtml(c, w) {
  var fs = factsOf(c), fa = 'fa-' + w + '-' + c.id;
  var A = function (f, k) { return 'data-fk="f' + k + '-' + w + '-' + f.id + '" data-c="factSet" data-e="blur" data-k="' + k + '" data-case="' + c.id + '" data-id="' + f.id + '"'; };
  return '<div class="fed" data-a="noop">' + fs.map(function (f) {
    return '<div class="fr"><input type="text" class="fki" ' + A(f, 'k') + ' value="' + esc(f.k || '') + '" placeholder="이름" aria-label="메모 이름"><input type="text" class="fvi" ' + A(f, 'v') + ' value="' + esc(f.v || '') + '" placeholder="내용" aria-label="' + esc(f.k || '메모') + ' 내용">' +
      '<button type="button" class="qi fdel" data-a="factDel" data-case="' + c.id + '" data-id="' + f.id + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="삭제하기">' + ICO.x + '</button></div>';
  }).join('') +
    (SJ ? '<textarea rows="1" class="qline autoh" data-fk="' + fa + '" data-case="' + c.id + '" data-e="factAdd" placeholder="여기에 입력하세요" title="이름: 내용 으로 쓰고 Enter" aria-label="고정 메모 더하기"></textarea>' :
    '<input type="text" class="qline" data-fk="' + fa + '" data-case="' + c.id + '" data-e="factAdd" placeholder="여기에 입력하세요" title="이름: 내용 으로 쓰고 Enter" aria-label="고정 메모 더하기">') +
    '<div class="flabs">' + factLabels().map(function (l) { return '<button type="button" class="fl" data-keep="1" data-a="factLabel" data-t="' + fa + '" data-v="' + esc(l) + '">' + esc(l) + '</button>'; }).join('') + '</div></div>';
}
function factsSecHtml(c) {
  return '<div class="sec fsec"><div class="row"><div class="sh"><span>고정 메모</span><span class="n">' + factsOf(c).length + '</span></div><span class="hint tx">이 PO에서 계속 볼 것. 전체 판의 PO 이름 아래에도 보여.</span></div>' + factsEditHtml(c, 's') + '</div>';
}
function factPopHtml(p) {
  var c = IX.cs[p.caseId]; if (!c) return '';
  return '<div class="pop factp" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph">' + esc(caseTitle(c)) + ' · 고정 메모</div><div class="pb c">' + factsEditHtml(c, 'p') + '<div class="pkey">Ctrl+Enter 저장</div></div></div>';
}
ACT.factOpen = function (el, e) {
  if (e) e.stopPropagation();
  var cid = el.getAttribute('data-case'), r = el.getBoundingClientRect();
  if (ui.pop && ui.pop.type === 'fact' && ui.pop.caseId === cid) { ui.pop = null; render(); return; }
  ui.menu = false;
  ui.pop = { type: 'fact', caseId: cid, x: Math.max(8, Math.min(r.left, winW() - 400 * (window.ZM || 1))), y: Math.max(8, Math.min(r.bottom + 6, winH() - 330 * (window.ZM || 1))) };
  ui.focus = 'fa-p-' + cid; render();
};
ENT.factAdd = function (el) {
  var c = IX.cs[el.getAttribute('data-case')], f = parseFact(el.value); if (!c || !f) return;
  el.value = ''; ui.focus = el.getAttribute('data-fk');
  change(function () { c.facts = factsOf(c).concat([{ id: uid(), k: f.k, v: f.v }]); touch('cases', c); });
};
CHG.factSet = function (el) {
  var c = IX.cs[el.getAttribute('data-case')], id = el.getAttribute('data-id'), k = el.getAttribute('data-k') === 'k' ? 'k' : 'v'; if (!c) return;
  var f = factsOf(c).filter(function (x) { return x.id === id; })[0], v = keepText(el.value); if (!f || (f[k] || '') === v) return;
  quietChange(function () { f[k] = v; c.facts = factsOf(c); touch('cases', c); });   // 둘 다 비우면 그 줄은 사라짐
};
ACT.factDel = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-case')], id = el.getAttribute('data-id'); if (!c) return;
  change(function () { c.facts = factsOf(c).filter(function (x) { return x.id !== id; }); touch('cases', c); }, '메모를 지웠어');
};
ACT.factLabel = function (el) {
  var inp = document.querySelector('[data-fk="' + el.getAttribute('data-t') + '"]'); if (!inp) return;
  var rest = (parseFact(inp.value) || { v: '' }).v; inp.value = el.getAttribute('data-v') + ': ' + rest; inp.focus();
  try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (x) {}
};

/* ───────── 건 빨리 만들기: 이름만 쓰고 Enter (업체 줄의 + 건 추가, 건 줄의 + 항차) ───────── */
function addSubCase(p, name) {
  var tplId = p.kind === 'voy' ? 'tpl-lot' : (p.tplId && IX.tpl[p.tplId] ? p.tplId : '');
  return put('cases', { id: uid(), companyId: p.companyId, kind: 'lot', parent: p.id, tplId: tplId, name: name, qty: '', date: '', ship: '', mode: '', shipAuto: 0, desc: '', ref: '', order: lotsOfOrder(p).length + 1, closed: false, steps: stepsFromTpl(IX.tpl[tplId]), c: now() });
}
function addTopCase(coId, kind, name) {
  var K = KINDS.filter(function (x) { return x.k === kind && !x.hide; })[0] || KINDS[0], tplId = K.k === 'voy' ? 'tpl-voyage' : K.tpl || '';
  if (!IX.tpl[tplId]) tplId = K.k === 'voy' && IX.tpl['tpl-order'] ? 'tpl-order' : '';
  var max = 0; doc.cases.forEach(function (x) { if (x.companyId === coId && !x.del && (x.order || 0) > max) max = x.order; });
  return put('cases', { id: uid(), companyId: coId, kind: K.k, tplId: tplId, name: name, po: '', qty: '', date: '', ship: '', mode: '', shipAuto: 0, desc: '', ref: '', order: max + 1, closed: false, steps: stepsFromTpl(IX.tpl[tplId]), c: now() });
}
/* + 건 추가 / + 하위: 누르면 바로 빈 줄이 생기고 그 자리에서 이름을 씀 (안 써도 줄은 남음, Ctrl+Z로 취소) */
ACT.newCaseOpen = function (el, e) {
  if (e) e.stopPropagation();
  var co = el.getAttribute('data-co') || '', par = IX.cs[el.getAttribute('data-parent') || ''], x;
  if (!par && !IX.company[co]) return;
  var kind = 'voy';
  if (co) { var tops = casesOf(co, false).filter(function (c) { return !isLot(c); }).sort(function (a, b) { return (b.c || 0) - (a.c || 0); }); if (tops[0]) kind = tops[0].kind; }
  closeFloat(); ui.editItem = '';
  change(function () {
    if (par) { x = addSubCase(par, ''); ui.newCase = x.id; if (par.closed) { par.closed = false; touch('cases', par); } if (ui.fold) delete ui.fold[par.id]; if (ui.coFold) delete ui.coFold[par.companyId]; }
    else { x = addTopCase(co, kind, '새 PO'); if (ui.coFold) delete ui.coFold[co]; }
    ui.editCase = x.id; ui.focus = 'cedit'; saveUi();
  }, par ? '항차를 한 줄 만들었어' : 'PO를 한 줄 만들었어');
  var inp = document.querySelector('[data-fk="cedit"]'); if (inp) { inp.select(); if (inp.scrollIntoView) inp.scrollIntoView({ block: 'nearest' }); }
};
/* 방금 만든 항차: 이름칸을 비운 채 나가거나 Esc면 그 줄은 없앰 */
function dropNewCase(c) {
  var nw = ui.newCase; ui.newCase = '';
  if (!c || c.id !== nw) return false;
  var top = undoStack[undoStack.length - 1], just = SJ && top && top.indexOf('"' + c.id + '"') < 0;   // 만든 것이 바로 앞 한 걸음
  change(function () { c.del = 1; touch('cases', c); if (ui.sel === c.id) ui.sel = ''; });
  if (just) { undoStack.pop(); undoStack.pop(); if (typeof udHide === 'function') udHide(); }   // 만들고 바로 버린 것은 되돌리기에 안 남김(검사 F059: Ctrl+Z 마다 "이름 없음" 빈 틀이 되살아났음)
  return true;
}
CHG.caseRename = function (el) {
  var c = IX.cs[el.getAttribute('data-case')], v = keepLine(el.value); ui.editCase = '';
  if (c && !v && dropNewCase(c)) return;
  ui.newCase = '';
  if (!c || !v || v === c.name) { render(); return; }
  change(function () { c.name = v; touch('cases', c); });
};
ENT.caseRenameDone = function (el) { CHG.caseRename(el); };
function newCasePopHtml(p) {
  var par = IX.cs[p.parent], co = IX.company[p.co]; if (!par && !co) return '';
  var h = '<div class="pop ncp" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph">' + esc(par ? caseTitle(par) + ' · 항차 추가' : co.name + ' · PO 추가') + '</div><div class="pb c">';
  if (!par) h += '<div class="row wrap" style="gap:6px">' + KINDS.filter(function (k) { return !k.hide; }).map(function (k) { return '<button type="button" class="fl' + (p.kind === k.k ? ' on' : '') + '" data-keep="1" data-a="ncKind" data-v="' + k.k + '" title="' + esc(k.hint) + '">' + k.name + '</button>'; }).join('') + '</div>';
  h += '<input type="text" class="inp" data-fk="ncIn" data-e="ncSave" placeholder="이름 쓰고 Enter' + '' + '" aria-label="' + (par ? '항차 이름' : 'PO 이름') + '">' +
    '<div class="row"><span class="hint tx">' + (par ? '따로 챙길 것마다 한 줄. Enter로 연달아 만들 수 있어.' : 'Enter로 연달아 만들 수 있어.') + '</span>' + (par || SJ ? '' : '<button type="button" class="lnk" data-a="caseNew" data-co="' + p.co + '" title="항차 나누기 · 날짜 · 설명까지 한 번에 쓰기">자세히 쓰기</button>') + '</div>';
  return h + '</div></div>';
}
ACT.ncKind = function (el) { if (ui.pop && ui.pop.type === 'newcase') { var inp = document.querySelector('[data-fk="ncIn"]'); ui.pop.kind = el.getAttribute('data-v'); ui.pop.keep = inp ? inp.value : ''; ui.focus = 'ncIn'; render(); var n = document.querySelector('[data-fk="ncIn"]'); if (n && ui.pop.keep) n.value = ui.pop.keep; } };
ENT.ncSave = function (el) {
  var p = ui.pop, name = keepLine(el.value); if (!p || p.type !== 'newcase' || !name) return;
  var par = IX.cs[p.parent]; if (!par && !IX.company[p.co]) return;
  el.value = ''; ui.focus = 'ncIn';
  change(function () {
    if (par) { addSubCase(par, name); if (par.closed) { par.closed = false; touch('cases', par); } if (ui.fold) delete ui.fold[par.id]; if (ui.coFold) delete ui.coFold[par.companyId]; }
    else { addTopCase(p.co, p.kind, name); if (ui.coFold) delete ui.coFold[p.co]; }
    saveUi();
  }, (par ? '항차를 만들었어: ' : 'PO를 만들었어: ') + name);
};
ENT.subAdd = function (el) {
  var par = IX.cs[el.getAttribute('data-id')], name = keepLine(el.value); if (!par || isLot(par) || !name) return;
  el.value = ''; ui.focus = el.getAttribute('data-fk');
  change(function () { addSubCase(par, name); if (ui.fold) delete ui.fold[par.id]; saveUi(); }, '항차를 만들었어: ' + name);
};

/* 업체 추가: 판 왼쪽 위(칸 머리의 건 칸)에서 바로. 누르면 그 자리가 입력칸이 되고 Enter로 맨 위에 업체가 생김 (창 없음) */
function coAddHtml() {
  if (ui.coAdd) return '<span class="coadd2"><input class="inp coinp" data-fk="coAddName" data-e="coAddSave" placeholder="업체 이름을 입력하세요" aria-label="새 업체 이름"></span>';
  return '<button type="button" class="coplus" data-a="coAddOpen" title="업체 추가">' + ICO.plus + '업체</button>';
}
ACT.coAddOpen = function (el, e) { if (e) e.stopPropagation(); closeFloat(); ui.coAdd = true; if (SJ && railSecOff('main')) { var so = lsGet('hc_railsec', null) || {}; delete so.main; lsSet('hc_railsec', so); }   // 접힌 본 버전 목록이면 펴서 이름 칸 보이게
  ui.focus = 'coAddName'; render(); };
ENT.coAddSave = function (el) {
  var name = keepLine(el.value);
  if (!name) { ui.coAdd = false; render(); return; }
  var ex = companies().filter(function (x) { return x.name.toLowerCase() === name.toLowerCase(); })[0];
  if (ex) { toast('이미 있는 업체야: ' + ex.name); return; }
  ui.coAdd = false;
  var last = companies().reduce(function (a, x) { return Math.max(a, x.order || 0); }, 0);   // 사용자 12/17: 새 업체는 맨 아래(건 · 항차 추가와 같은 규칙)
  change(function () { put('companies', { id: uid(), name: name, full: '', contact: '', order: last + 1, domains: '' }); }, '업체를 만들었어: ' + name);
  setTimeout(function () { var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = b.scrollHeight; }, 50);
};

/* 업체 머리줄 ✕: 묻지 않고 업체째 지움(건 · 안건도 같이 안 보임). Ctrl+Z로 그대로 살아남 */
ACT.coDelQuick = function (el, e) {
  if (e) e.stopPropagation();
  var co = IX.company[el.getAttribute('data-id')]; if (!co) return;
  change(function () { blkDelCo(co); }, '지웠어: ' + co.name + ' (Ctrl+Z로 되돌리기)');
};

/* 업체 메모: 업체 이름 줄의 '메모' → 작은 창. 치는 즉시 저장, ✕ · Esc로 닫힘 */
ACT.coMemo = function (el, e) {
  if (e) e.stopPropagation();
  var id = el.getAttribute('data-id'); if (ui.pop && ui.pop.type === 'coMemo' && ui.pop.id === id) { closeFloat(); render(); return; }
  var r = el.getBoundingClientRect(), z = window.ZM || 1;
  closeFloat(); ui.pop = { type: 'coMemo', id: id, x: Math.max(8, Math.min(r.left, winW() - 420 * z)), y: Math.max(8, Math.min(r.bottom + 6, winH() - 300 * z)) };
  ui.focus = 'coMemoTx'; render();
};
function coMemoPopHtml(p) {
  var co = IX.company[p.id]; if (!co) return '';
  return '<div class="pop cmpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="cmh"><b>' + esc(co.name) + ' 메모</b><span class="mut" id="cmSaved"></span><span class="sp"></span><button type="button" class="qi" data-a="popClose" aria-label="닫기" title="닫기 (Esc)">' + ICO.x + '</button></div>' +
    '<textarea class="inp cmtx" data-fk="coMemoTx" data-i="coMemoIn" data-id="' + co.id + '" rows="9" placeholder="여기에 입력. 치는 순간 저장돼" aria-label="업체 메모">' + esc(co.memo || '') + '</textarea><div class="pkey">Ctrl+Enter 저장</div></div>';
}
/* 수주 174(검사 F158): 업체 메모는 치는 순간 저장이라 Esc 가 버린 글을 못 되돌렸음 → 칸에 들어올 때 글을 기억했다가 Esc 면 그 글로 되돌려 저장("모든 글 칸 Esc = 원상복구") */
if (typeof document !== 'undefined') {
  /* memoV0 = 들어올 때 글. 칸이 아니라 업체로 기억함: 쓰던 중 폴드를 접거나 다른 창 것이 들어와 화면을 다시 그리면 칸이 새로 생겨서, 칸에 적어 두면 그때까지 친 글이 '처음 글'이 됐음(검사 F259) */
  var memoV0 = null, memoT = function (t) { return !!(t && t.matches && t.matches('[data-i="coMemoIn"]')); };
  document.addEventListener('focusin', function (e) { var t = e.target; if (!memoT(t)) { memoV0 = null; return; } var id = t.getAttribute('data-id'); if (!memoV0 || memoV0.id !== id) memoV0 = { id: id, v: t.value }; });
  document.addEventListener('focusout', function (e) { var t = e.target; if (!memoT(t) || evHold || rendering || !memoV0) return; liveEnd('memo-' + t.getAttribute('data-id'), t.value === memoV0.v); memoV0 = null; });
  document.addEventListener('click', function (e) { if (memoV0 && !memoT(document.activeElement)) memoV0 = null; }, true);
  document.addEventListener('keydown', function (e) {
    var t = e.target; if (e.key !== 'Escape' || !memoT(t) || !memoV0 || memoV0.id !== t.getAttribute('data-id') || t.value === memoV0.v) return;
    t.value = memoV0.v; ACT.coMemoIn(t);
  }, true);
}
ACT.coMemoIn = function (el) {
  var co = IX.company[el.getAttribute('data-id')]; if (!co) return;
  if ((co.memo || '') === el.value) return; liveSnap('memo-' + co.id);
  co.memo = el.value; touch('companies', co); persist();
  var s = document.getElementById('cmSaved'); if (s) s.textContent = '저장됨';
  var b = document.querySelector('.comemo[data-id="' + co.id + '"]'); if (b) { var has = !!el.value.trim(); b.classList.toggle('has', has); if (has && !b.querySelector('.nd')) b.insertAdjacentHTML('beforeend', '<i class="nd"></i>'); if (!has) { var d = b.querySelector('.nd'); if (d) d.remove(); } }
};
/* 업체 메모 지우기 (빌드 64): 메모 칸에 마우스를 올리면 오른쪽 위에 빨간 ✕, 누르면 메모를 비움(Ctrl+Z로 되돌리기) */
ACT.coMemoClr = function (el, e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  var co = IX.company[el.getAttribute('data-id')]; if (!co || !co.memo) return;
  change(function () { co.memo = ''; touch('companies', co); }, '업체 메모를 지웠어');
};
ACT.popClose = ACT.popClose || function (el, e) { if (e) e.stopPropagation(); closeFloat(); render(); };

/* 회신 대기 줄 → 내 차례: 내 차례에 화살표로 이어진 줄이 생기고(앞 줄은 그대로, 빌드 72) 바로 이름을 고침. 끝난 줄에서도 몇 번이든 */
ACT.itToMe = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var it = IX.item[el.getAttribute('data-id')], nw; if (!it) return; ui.pop = null;
  change(function () {
    nw = newItem(it.caseId, 'me', '', { stepId: it.stepId, noParse: true, ref: it.id });   // 빈 줄로 만들고 바로 입력. 앞 줄은 체크하지 않음(빌드 72)
    nw.c = now() + 1; touch('items', nw);
    ui.editItem = nw.id; ui.focus = 'tedit';
  }, '내 차례로 이었어: ' + it.text);
};

/* ───────── 안 되면 (플랜 B) — 두 앱 공통 (12/17 사용자: "만일 불발되거나 문제가 안 풀리면 ~~ 하겠다, 그런 거 브레인스토밍 가능한 창도 만들자. 우클릭해서")
 * 줄마다 대안 여러 개(it.planb = 글 목록). 줄 우클릭 → "안 되면 (플랜 B)" 창: 대안 쓰고 Enter(연달아), 고치기, ✕, "할 일로" = 그 줄의 하위 항목으로 바꿈.
 * 대안이 있으면 줄 글 뒤에 "플랜 B n" 딱지 → 누르면 같은 창 */
function planbList(it) { return (it && it.planb || []).filter(function (x) { return x && String(x).trim(); }); }
function planbBtn(it) { var n = planbList(it).length; return '<button data-a="planbOpen" data-id="' + it.id + '">안 되면 (플랜 B)' + (n ? ' <span class="mut">' + n + '</span>' : '') + '</button>'; }
function planbChip(it) { var n = planbList(it).length; return n ? '<button type="button" class="pbchip" data-a="planbOpen" data-id="' + it.id + '" title="안 되면 할 대안 ' + n + '개 보기 · 쓰기">플랜 B ' + n + '</button>' : ''; }
ACT.planbOpen = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var id = el.getAttribute('data-id'), it = IX.item[id]; if (!it) return;
  var ln = document.querySelector(SJ ? '.main.sj .sjbody .ln[data-id="' + id + '"]' : '.lanes .ln[data-id="' + id + '"], .mcard .ln[data-id="' + id + '"]'), r = ln ? ln.getBoundingClientRect() : { left: (ui.pop && ui.pop.x) || 200, bottom: (ui.pop && ui.pop.y) || 200, top: 0 };
  closeFloat(); ui.editItem = '';
  ui.pop = { type: 'planb', id: id, x: Math.max(8, Math.min(r.left, winW() - 470)), y: Math.max(8, r.bottom + 4), ay: r.top };
  ui.focus = 'pb-n'; render();
};
function planbPopHtml() {
  var P = ui.pop, it = IX.item[P.id]; if (!it) return '';
  var L = planbList(it), h = '<div class="pop pbpop" data-ay="' + (P.ay != null ? P.ay : -1) + '" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px">' +
    '<div class="ph"><b>안 되면 (플랜 B)</b><span class="tx">' + esc(itemText(it)) + '</span></div><div class="pbl">';
  L.forEach(function (x, i) {
    h += '<div class="pbr"><span class="pbn">' + (i + 1) + '</span><textarea rows="1" class="pbt autoh" data-fk="pb-' + i + '" data-id="' + it.id + '" data-i="' + i + '" data-c="planbSet" data-e="blur" data-nl="1" aria-label="대안 ' + (i + 1) + '">' + esc(x) + '</textarea>' +
      '<button type="button" class="lnk pbto" data-a="planbToItem" data-id="' + it.id + '" data-i="' + i + '" title="이 대안을 이 줄의 하위 할 일로 바꾸기">할 일로</button>' +
      '<button type="button" class="xdel pbx" data-a="planbDel" data-id="' + it.id + '" data-i="' + i + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="삭제하기">' + ICO.x + '</button></div>';
  });
  return h + '</div><textarea rows="1" class="qline pbq autoh" data-fk="pb-n" data-id="' + it.id + '" data-e="planbAdd" data-nl="1" placeholder="여기에 입력하세요" aria-label="대안 쓰기"></textarea></div>';
}
ENT.planbAdd = function (el) {
  var it = IX.item[el.getAttribute('data-id')], v = lineText(el.value); if (!it || !v) return;
  el.value = ''; ui.focus = window.__noFocus ? '' : 'pb-n';
  change(function () { it.planb = planbList(it).concat([v]); touch('items', it); }, '플랜 B를 적었어');
};
CHG.planbSet = function (el) {
  var it = IX.item[el.getAttribute('data-id')], i = +el.getAttribute('data-i'), v = lineText(el.value), L = planbList(it); if (!it || i >= L.length || L[i] === v) return;
  change(function () { if (v) L[i] = v; else L.splice(i, 1); it.planb = L; touch('items', it); });
};
ACT.planbDel = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')], i = +el.getAttribute('data-i'), L = planbList(it); if (!it || i >= L.length) return;
  change(function () { L.splice(i, 1); it.planb = L; touch('items', it); }, '플랜 B 하나를 지웠어 (Ctrl+Z로 되돌리기)');
};
ACT.planbToItem = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')], i = +el.getAttribute('data-i'), L = planbList(it); if (!it || i >= L.length) return;
  var t = L[i], side = showSide(it) === 'done' ? (it.prev === 'wait' ? 'wait' : 'me') : it.side;
  change(function () { L.splice(i, 1); it.planb = L; touch('items', it); newItem(it.caseId, side, t, { who: side === 'wait' ? it.who : '', parent: it.id }); if (ui.subFold) delete ui.subFold[it.id]; }, '할 일로 바꿨어: ' + t);
};

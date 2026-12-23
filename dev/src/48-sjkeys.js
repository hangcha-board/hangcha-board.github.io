/* ───────── 신규 수주 판: "안 되면 (플랜 B)" 창 = 만약 줄을 빨리 적고 고치는 창 · Alt+방향키 (명세 5-2 · 5-4) ─────────
 * 수주 앱에서 플랜 B 항목 = 그 줄의 만약 줄(kind 'if', parent = 그 줄). 창에서 적은 것이 판의 점선 줄과 같은 자료.
 * 원래 앱(항차관리)의 플랜 B는 그대로(40-board.js). */
if (SJ) {
  planbList = function (it) { return it ? sjIfs(it).map(function (x) { return x.text; }) : []; };
  planbBtn = function (it) { var n = it ? sjIfs(it).length : 0; return '<button data-a="planbOpen" data-id="' + it.id + '">안 되면 (플랜 B)' + (n ? ' <span class="mut">' + n + '</span>' : '') + '</button>'; };
  planbChip = function () { return ''; };   // 판에 만약 줄이 바로 보임(숨기면 '만약 N' 딱지)
  var sjPbAt = function (el) { var it = IX.item[el.getAttribute('data-id')], i = +el.getAttribute('data-i'), L = it ? sjIfs(it) : []; return { it: it, x: L[i] || null }; };
  var sjPbKeep = function (fn) { var P = ui.pop; fn(); if (P && P.type === 'planb' && IX.item[P.id] && !IX.item[P.id].del) ui.pop = P; };
  ENT.planbAdd = function (el) {
    var it = IX.item[el.getAttribute('data-id')], v = lineText(el.value); if (!it || !v) return;
    el.value = ''; ui.focus = window.__noFocus ? '' : 'pb-n';
    change(function () { var n = sjNew(it.caseId, 'me', v, { parent: it.id, kind: 'if', noParse: true }); reindex(); sjAppendO(n, sjKids(it)); }, '만약 줄을 적었어');
  };
  CHG.planbSet = function (el) {
    var a = sjPbAt(el), v = lineText(el.value); if (!a.x || a.x.text === v) return;
    change(function () { sjPbKeep(function () { if (v) { a.x.text = v; touch('items', a.x); } else sjRemove(a.x); }); });
  };
  ACT.planbDel = function (el, e) {
    if (e) e.stopPropagation();
    var a = sjPbAt(el); if (!a.x) return;
    change(function () { sjPbKeep(function () { sjRemove(a.x); }); }, '만약 줄을 지웠어 (Ctrl+Z로 되돌리기)');
  };
  ACT.planbToItem = function (el, e) {   // 할 일로 = 종류를 할 일로 (윗줄 바로 다음 순서로)
    if (e) e.stopPropagation();
    var a = sjPbAt(el); if (!a.x) return;
    change(function () { sjPbKeep(function () { sjSetKind(a.x, ''); }); }, '할 일로 바꿨어: ' + a.x.text);
  };
}

/* Alt+←→ = 누구 차례(내부 ← 내 차례 → 고객), Alt+↑↓ = 순서(끌기와 같은 결과). 골라진 칸이나 고치는 중인 줄에서 */
var SJ_COLS3 = ['in', 'me', 'cu'];
function sjUnits(list) {   // 순서 줄 목록 → 층 묶음(동시에로 이어진 줄들) · 중간에 일어난 일은 따로
  var U = [];
  list.forEach(function (x) { if (x.par && sjK(x) !== 'ev' && U.length && sjK(U[U.length - 1][0]) !== 'ev') U[U.length - 1].push(x); else U.push([x]); });
  return U;
}
function sjMoveStep(it, dir) {   // dir -1 위 · +1 아래. 바뀌었으면 true
  var r = sjRole(it), p = parentOf2(it), all, pool;
  if (r === 'head' || r === 'loose') { all = sjTops(it.caseId); pool = all.filter(function (x) { return !x.ended && sjIsHead(x) === (r === 'head'); }); }
  else if (r === 'if') { all = sjKids(p); pool = sjIfs(p).filter(function (x) { return !x.ended; }); }
  else if (r === 'sub') { all = sjKids(p); pool = sjSubs(p).filter(function (x) { return !x.ended; }); }
  else {   // 순서 줄 · 중간에 일어난 일: 층 단위로
    all = sjKids(p);
    var live = all.filter(function (x) { return !x.ended && (sjK(x) === 'ev' || (sjRole(x) === 'seq')); });
    var U = sjUnits(live), ui0 = -1;
    U.forEach(function (u, k) { if (u.indexOf(it) >= 0) ui0 = k; });
    if (ui0 < 0) return false;
    var u = U[ui0], seq = all.filter(function (x) { return x.id !== it.id; }), anchor;
    if (u.length > 1) anchor = dir < 0 ? u[0] === it ? null : u[0] : u[u.length - 1] === it ? null : u[u.length - 1];   // 동시에 묶음에서 빼서 바로 위 · 아래 따로 한 층
    else { var nb = U[ui0 + dir]; if (!nb) return false; anchor = dir < 0 ? nb[0] : nb[nb.length - 1]; }
    if (u.length > 1 && !anchor) {   // 묶음 맨 위 줄을 위로(또는 맨 아래 줄을 아래로) = 묶음에서 빠져 따로 한 층
      if (dir < 0) { var nx = u[1]; delete nx.par; touch('items', nx); }
      delete it.par; touch('items', it); return true;
    }
    sjDetach(it); delete it.par;
    var j = seq.indexOf(anchor); seq.splice(dir < 0 ? j : j + 1, 0, it); sjRenum(seq); touch('items', it); return true;
  }
  var i = pool.indexOf(it), nb2 = pool[i + dir]; if (i < 0 || !nb2) return false;
  var rest = all.filter(function (x) { return x.id !== it.id; }), k2 = rest.indexOf(nb2);
  rest.splice(dir < 0 ? k2 : k2 + 1, 0, it); sjRenum(rest); return true;
}
ACT.sjMove = function (el, e) {   // 줄 메뉴 "위로 · 아래로 옮기기"
  if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')], P = ui.pop; if (!it) return;
  var pe = P && el.closest('.pop'); if (pe) P.at = [parseFloat(pe.style.left) || 0, parseFloat(pe.style.top) || 0];   // 이어서 누를 수 있게 메뉴는 처음 뜬 자리에 그대로(검사 F218: 줄을 따라 위 ↔ 아래로 뛰어, 두 번째 누름이 다른 항목 · 메뉴 밖에 걸렸음)
  var dir = +el.getAttribute('data-v'), did = false, t0 = undoStack[undoStack.length - 1], ub = document.getElementById('udbar'), ud0 = !!ub && ub.classList.contains('on');
  change(function () { did = sjMoveStep(it, dir); ui.pop = P; }, '순서를 바꿨어');
  if (!did) { if (undoStack[undoStack.length - 1] !== t0) undoStack.pop(); if (ud0) udSync(); else if (typeof udHide === 'function') udHide(); }   // 앞서 옮긴 것의 "뒤로" 단추가 떠 있었으면 그대로 둠(검사 F271). 더 옮길 데가 없으면 되돌리기 칸도 안 쌓임(r19, 검사 F219: "뒤로"를 한 번 헛누르게 됐음)
};
if (SJ) document.addEventListener('keydown', function (e) {
  if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.isComposing || !/^Arrow(Up|Down|Left|Right)$/.test(e.key) || ui.modal || ui.tab !== 'board') return;
  var ae = document.activeElement, ed = ae && ae.classList && ae.classList.contains('tedit') ? ae : null;
  var id = ed ? ed.getAttribute('data-id') : ui.cur && ui.cur.t === 'i' ? ui.cur.id : ''; var it = id && IX.item[id]; if (!it) return;
  e.preventDefault(); e.stopPropagation();
  var vert = e.key === 'ArrowUp' || e.key === 'ArrowDown', dir = e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 1;
  if (!vert) {
    if (sjK(it) === 'ev') return;
    var k = SJ_COLS3.indexOf(colKey(it)), n = SJ_COLS3[k + dir]; if (!n) return;
  }
  var pos = ed ? ed.selectionStart : 0, txt = ed ? ed.value : null, moved = false;
  change(function () {
    if (ed && lineText(txt) && lineText(txt) !== it.text) { it.text = lineText(txt); touch('items', it); }
    moved = vert ? sjMoveStep(it, dir) : (sjSetCol(it, n), true);
  }, vert ? '순서를 바꿨어' : '누구 차례: ' + (n ? SJ_SIDE[n] : ''));
  if (ed) { ui.editItem = it.id; ui.focus = 'tedit'; ui.focusAt = pos; render(); }
}, true);

/* ───────── Major PJT 탭 (수주 12/20 사용자: "탭 하나 만들어서 Major PJT … 그냥 엑셀처럼 만들어놔. 그 탭은") ─────────
 * 위쪽 크롬 탭 (ui.tplView 4). 엑셀 한 장: 맨 위 머리 줄(열 이름도 고쳐 씀) + 왼쪽 줄 번호 + 칸.
 * 자료 = doc.meta 안 따로 된 기록 { id: 'pjt', cols: [열 이름], rows: [[칸 글]], w: [열 폭 px] }. 칸 글의 줄(\n) 하나 = 항목 하나.
 *   따로 둔 까닭: 가져오기 파일로 이 표만 합칠 때 다른 설정(meta) 기록과 부딪히지 않게(같은 id면 나중 것 하나만 남음).
 *   기본 내용 없음(공개 저장소라 실제 내용은 사용자 자료 · 가져오기 파일로만). 처음 고칠 때 기록이 생김.
 * 12/20 사용자 "안에 세부 내용들을 한 내용마다 전부 하나의 task 내용처럼, 엔터 치고 넘기고 한 것처럼" · "앞으로도 그 방식으로 추가할 거니까 여기에 입력하세요 나타나게":
 *   칸 = 항목 줄 목록(할 일 줄처럼 줄마다 따로) + 맨 아래 "여기에 입력하세요" 새 줄 칸(칸 폭 끝까지 밑줄, 늘 보임). ":"로 시작하는 줄 = 윗 항목의 하위 줄(들여 씀, 글은 그대로).
 *   12/20 (80) 사용자 "pjt에 한해서 여기에 입력하세요 숨기자. 너무 구분 안 된다 선들이" → 줄 사이 선 없음, 새 줄 칸은 평소 숨김 → "마우스 오버할 때 입력할 수 있게 나타나는 거" = 칸에 마우스를 올리거나 칸 안을 고르면 "여기에 입력하세요" + 밑줄.
 * 12/20 사용자 "customer, product, maintool, process, item, qty 제외한 모든 열의 모든 요소에 날짜를 전부 붙여놔. 지금 있는 건 오늘 날짜로":
 *   그 6개 열(이름으로 가림) 빼고 줄마다 날짜 = 줄 글 앞에 숨은 표시 PJT_DM + YYYY-MM-DD + PJT_DM(줄과 같이 움직임: 줄 · 행 · 열 추가/삭제 · 붙여 넣기 · Ctrl+Z).
 *   화면 = 줄 앞 회색 날짜 딱지(할 일 줄 날짜 딱지 .lnd 모양, 연도까지). 새로 쓰는 줄 = 쓴 날 자동. 날짜 없던 옛 자료(dv 없음) = 2026.12.20으로 읽음(사용자가 정한 날). 글 안 날짜는 안 건드림.
 * 조작(엑셀 셀 + 할 일 줄): 누르면 고른 상태(테만, pnav) → 글자를 치면 새로 씀 · F2 · 두 번 누르기 = 이어 씀.
 *   고른 상태: ↑↓ = 위아래 줄(칸 끝이면 위아래 행), ← → · Tab = 옆 칸, Enter = 아래 줄, Delete · Backspace = 그 줄 지움, Ctrl+C · X · V(엑셀 여러 칸 붙여 넣기), Ctrl+Z
 *   쓰는 중: Enter = 저장 + 다음 줄(새 줄 칸이면 저장하고 그 자리 연달아, 빈 채 Enter = 아래 행), Tab = 저장 + 오른쪽, Esc = 취소, ↑↓ = 저장 + 옮기기
 *   Ctrl+Enter · Ctrl+Shift+Enter = 아래 · 위 행 추가. 우클릭: 줄 = 위/아래 줄 추가 · 하위 줄로 · 삭제하기, 줄 번호 = 행, 머리 = 열(지울 범위 빨간 테 미리 보기)
 *   맨 아래 빈 행에 쓰면 새 행. 머리 오른쪽 끝을 끌면 열 폭, 두 번 누르면 글에 맞춤. 머리 줄 · 줄 번호 · 첫 열은 굴려도 그 자리 */
var PJT_W0 = 120, PJT_WMIN = 36, PJT_WMAX = 900, PJT_NC0 = 8;
function pjtRec() { for (var i = 0; i < doc.meta.length; i++) if (doc.meta[i].id === 'pjt' && !doc.meta[i].del) return doc.meta[i]; return null; }
function pjtData() {
  var r = pjtRec(), cols = r && Array.isArray(r.cols) && r.cols.length ? r.cols.map(function (x) { return String(x == null ? '' : x); }) : Array.apply(null, Array(PJT_NC0)).map(function () { return ''; });
  var n = cols.length, rows = (r && Array.isArray(r.rows) ? r.rows : []).map(function (R) { R = Array.isArray(R) ? R : []; var o = []; for (var c = 0; c < n; c++) o.push(String(R[c] == null ? '' : R[c])); return o; });
  var w = cols.map(function (x, c) { var v = r && Array.isArray(r.w) ? +r.w[c] : 0; return v >= PJT_WMIN ? Math.min(PJT_WMAX, v) : PJT_W0; });
  if (!(r && r.dw)) w = w.map(function (x, c) { return pjtDated(cols, c) ? Math.min(PJT_WMAX, x + PJT_DW) : x; });   // 날짜 딱지가 붙은 열 = 딱지 폭만큼 한 번 넓힘(글 칸 폭은 그대로, 12/20 사용자 "무조건 좌측으로")
  if (!(r && r.dv)) rows.forEach(function (R) { R.forEach(function (v, c) { if (v && pjtDated(cols, c)) R[c] = pjtLines(v).map(function (x) { return x && !pjtLn(x).d ? pjtLnMk(PJT_D0, x) : x; }).join('\n'); }); });   // 날짜 붙기 전 자료 = 사용자가 정한 날(12/20)
  return { cols: cols, rows: rows, w: w };
}
/* 줄 날짜: 숨은 표시로 줄 글 앞에. 6개 열(이름)은 날짜 없음 */
var PJT_DM = '\uE000', PJT_D0 = '2026-12-20', PJT_DW = 72, PJT_NODATE = /^(customer|product|main\s*tool|process|item|qty\.?)$/i;
function pjtDated(cols, c) { return !PJT_NODATE.test(String(cols[c] || '').trim()); }
function pjtLn(x) { var m = /^\uE000(\d{4}-\d{2}-\d{2})\uE000([\s\S]*)$/.exec(String(x)); return m ? { d: m[1], t: m[2] } : { d: '', t: String(x) }; }
function pjtLnMk(d, t) { return d ? PJT_DM + d + PJT_DM + t : t; }
function pjtToday() { return ymd(now()); }
function pjtLnDate(d) { var a = d.split('-'); return fmtYMD(new Date(+a[0], +a[1] - 1, +a[2]).getTime()); }
function pjtPut(D) {   // 통째로 저장(change 안에서). u는 늘 앞으로만(가져오기 파일 시각이 지금보다 뒤여도 고친 것이 이김)
  var r = pjtRec() || { id: 'pjt', u: 0 }, u0 = r.u || 0;
  r.cols = D.cols.slice(); r.rows = D.rows.map(function (R) { return R.slice(); }); r.w = D.w.slice();
  r.dv = 1; r.dw = 1; touch('meta', r); if (r.u <= u0) r.u = u0 + 1;
}
function pjtLines(v) { return v ? String(v).split('\n') : []; }
function pjtJoin(L) { L = L.filter(function (x) { return x !== ''; }); return L.join('\n'); }
function pjtLetter(c) { var s = ''; c++; while (c > 0) { var m = (c - 1) % 26; s = String.fromCharCode(65 + m) + s; c = Math.floor((c - 1) / 26); } return s; }
function pjtTab() { return '<button type="button" role="tab" class="ctab mpjtab" data-a="pjView" data-tab="pjt" aria-selected="' + (ui.tplView === 4) + '" title="엑셀처럼 쓰는 표">Major PJT</button>'; }
function pjtFk(r, c, k) { return 'pjt-' + r + '-' + c + '-' + k; }
function pjtIn(r, c, k, v, lab, nw) {
  var fk = pjtFk(r, c, k), ed = ui.pjtEd === fk;
  var a = ' class="mpjin autoh' + (nw ? ' mpjnewin' : '') + (ed ? '' : ' pnav') + '" data-fk="' + fk + '" data-pr="' + r + '" data-pc="' + c + '" data-pk="' + k + '"' + (nw ? ' data-new="1"' : ' data-c="pjtSet"') + ' spellcheck="false" autocomplete="off" aria-label="' + esc(lab) + '"';
  return nw ? '<textarea' + a + ' rows="1" placeholder="여기에 입력하세요"></textarea>' : '<textarea' + a + ' rows="1"' + (r < 0 && !v ? ' placeholder="' + pjtLetter(c) + '"' : '') + '>' + esc(v) + '</textarea>';
}
function pjtInsHtml(r, c, k) { return '<textarea rows="1" class="mpjin mpjnewin autoh" data-fk="pjt-ins" data-pr="' + r + '" data-pc="' + c + '" data-pk="' + k + '" data-ins="1" spellcheck="false" autocomplete="off" placeholder="넣을 줄" aria-label="넣을 줄"></textarea>'; }   // 수주 105: 새 줄 · 넣을 줄 칸도 줄바꿈 글 칸(긴 글 "…" 잘림 없게)
function pjtCellHtml(r, c, v, D) {
  var name = D.cols[c] || pjtLetter(c), L = pjtLines(v);
  var I = ui.pjtIns && ui.pjtIns.r === r && ui.pjtIns.c === c ? ui.pjtIns : null;
  var ins = function (k) { return I && I.k === k ? '<div class="mpjl mpjins">' + pjtInsHtml(r, c, k) + '</div>' : ''; };
  var dt = pjtDated(D.cols, c);
  return '<div class="mpjls">' + L.map(function (x, k) { var o = pjtLn(x), t = o.t; return ins(k) + '<div class="mpjl' + (/^\s*:/.test(t) ? ' sub' : '') + '" data-pk="' + k + '">' + (dt && o.d ? '<span class="lnd mpjd" title="쓴 날">' + esc(pjtLnDate(o.d)) + '</span>' : '') + pjtIn(r, c, k, t, (r + 1) + '행 ' + name + ' ' + (k + 1) + '번째 줄') + '</div>'; }).join('') + ins(L.length) +
    '<div class="mpjl mpjnl" data-pk="' + L.length + '">' + pjtIn(r, c, L.length, '', (r + 1) + '행 ' + name + ' 새 줄', true) + '</div></div>';
}
function pjtSheetHtml() {
  var D = pjtData(), n = D.rows.length, W = 44 + D.w.reduce(function (a, b) { return a + b; }, 0);
  var cg = '<colgroup><col style="width:44px">' + D.w.map(function (w, c) { return '<col data-pc="' + c + '" style="width:' + w + 'px">'; }).join('') + '</colgroup>';
  var hr = '<tr class="mpjh">' + '<th class="mpjn mpjcorner" scope="col"></th>' + D.cols.map(function (v, c) { return '<th class="mpjc' + (c === 0 ? ' f1' : '') + '" scope="col" data-pc="' + c + '">' + pjtIn(-1, c, 0, v, pjtLetter(c) + '열 이름') + '<span class="mpjrz" data-pc="' + c + '" title="끌면 열 폭 · 두 번 누르면 글에 맞춤" aria-hidden="true"></span></th>'; }).join('') + '</tr>';
  var row = function (R, r) {
    var inner = '<td class="mpjn" data-pr="' + r + '">' + (r < n ? r + 1 : '') + '</td>' + R.map(function (v, c) { return '<td class="mpjc' + (c === 0 ? ' f1' : '') + '" data-pc="' + c + '">' + pjtCellHtml(r, c, v, D) + '</td>'; }).join('');
    return '<tr class="mpjr' + (r >= n ? ' mpjnew' : '') + '" data-pr="' + r + '" data-hh="' + strHash(inner + (ui.pjtEd || '') + JSON.stringify(ui.pjtIns || '')) + '">' + inner + '</tr>';
  };
  var blank = D.cols.map(function () { return ''; });
  return '<div class="mpjw" data-sc="pjt"><table class="mpj" style="width:' + W + 'px;--mpj-pz:' + Math.min(1, Math.floor(1520 / W * 1000) / 1000) + '" aria-label="Major PJT">' + cg + '<thead data-hh="' + strHash(hr + (ui.pjtEd || '')) + '">' + hr + '</thead><tbody>' + D.rows.map(row).join('') + row(blank, n) + '</tbody></table></div>';
}
function pjtBoardHtml(cos) {
  var head = '<div class="bhead tplh"><div class="btitle"><h2 class="big">' + esc(tabLab('pjt')) + '</h2></div></div>';
  var rail = railHtml(cos).replace(/class="(ri\b[^"]*)"/g, function (m, k) { return 'class="' + k.replace(/ (on|cur|par)\b/g, '') + '"'; });
  return '<main class="main board tplv mpjv' + (SJ ? sjMainCls() : '') + '">' + rail +
    '<section class="bpane">' + (SJ ? sjTabStrip() : '') + '<div class="scroll bscroll bd mpjsc" data-sc="board">' + head + pjtSheetHtml() + pcvBar() + '</div></section></main>';
}
ACT.pjView = function (el, e) {
  if (e) e.stopPropagation();
  closeFloat(); ui.tplView = 4; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = ''; ui.cur = null; ui.tplHot = 0; ui.pjtEd = '';
  render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};
/* ── 자리 · 옮기기 ── */
function pjtAt(el) { return { r: +el.getAttribute('data-pr'), c: +el.getAttribute('data-pc'), k: +el.getAttribute('data-pk') || 0, nw: el.hasAttribute('data-new'), ins: el.hasAttribute('data-ins') }; }
function pjtCellLines(D, r, c) { return r < 0 ? [D.cols[c]] : pjtLines(r < D.rows.length ? D.rows[r][c] : ''); }
function pjtEl(r, c, k) { return document.querySelector('.mpj [data-fk="' + pjtFk(r, c, k) + '"]'); }
function pjtSee(el) {   // 고른 칸이 보이게(굳은 머리 · 첫 열 밑에 숨지 않게)
  var w = el.closest('.mpjw'); if (!w) return;
  var z = window.ZM || 1, td = el.closest('.mpjl') || el.closest('td,th'), cell = el.closest('td,th'), r = td.getBoundingClientRect(), b = w.getBoundingClientRect();
  var hd = w.querySelector('thead'), hH = hd ? hd.getBoundingClientRect().height : 0, f1 = w.querySelector('thead .f1'), lW = f1 && !cell.classList.contains('f1') ? f1.getBoundingClientRect().right - b.left : 44 * z;
  if (cell.tagName === 'TD' && r.top < b.top + hH) w.scrollTop -= (b.top + hH - r.top) / z; else if (r.bottom > b.bottom - 14 * z) w.scrollTop += Math.min(r.top - b.top - hH, r.bottom - b.bottom + 14 * z) / z;
  var cr = cell.getBoundingClientRect();
  if (cr.left < b.left + lW) w.scrollLeft -= (b.left + lW - cr.left) / z; else if (cr.right > b.right - 14 * z) w.scrollLeft += Math.min(cr.left - b.left - lW, cr.right - b.right + 14 * z) / z;
}
/* 목표 자리 계산: k = -1 이면 그 칸 마지막(새 줄 칸) */
function pjtTarget(D, r, c, k) {
  var n = D.rows.length; r = Math.max(-1, Math.min(n, r)); c = Math.max(0, Math.min(D.cols.length - 1, c));
  if (r < 0) return pjtFk(-1, c, 0);
  var len = pjtCellLines(D, r, c).length; if (k < 0 || k > len) k = len;
  return pjtFk(r, c, k);
}
function pjtNext(D, a, dir) {   // dir: 'up' | 'dn' | 'lt' | 'rt'
  if (dir === 'lt' || dir === 'rt') { var c = a.c + (dir === 'lt' ? -1 : 1), r = a.r; if (c < 0) { c = D.cols.length - 1; r--; } else if (c >= D.cols.length) { c = 0; r++; } return pjtTarget(D, r, c, 0); }
  var len = a.r < 0 ? 0 : pjtCellLines(D, a.r, a.c).length;   // 줄 목록 = 0..len (len = 새 줄 칸)
  if (dir === 'up') { if (a.r >= 0 && a.k > 0) return pjtFk(a.r, a.c, a.k - 1); return a.r < 0 ? pjtFk(-1, a.c, 0) : a.r === 0 ? pjtFk(-1, a.c, 0) : pjtTarget(D, a.r - 1, a.c, -1); }
  if (a.r >= 0 && a.k < len) return pjtFk(a.r, a.c, a.k + 1);
  return pjtTarget(D, a.r + 1, a.c, 0);
}
function pjtGoFk(fk) { var q = document.querySelector('.mpj [data-fk="' + fk + '"]'); if (!q) return; focusQuiet(q); pjtSee(q); }
function pjtSel(el) { el.classList.add('pnav'); if (ui.pjtEd === el.getAttribute('data-fk')) ui.pjtEd = ''; }
function pjtEdit(el, keep) {   // 쓰기 시작: keep = 글 이어 고치기(F2 · 두 번 누르기), 아니면 새로 씀(친 글자가 들어감)
  el.classList.remove('pnav'); ui.pjtEd = el.getAttribute('data-fk');
  if (keep) { try { var n = el.value.length; el.setSelectionRange(n, n); } catch (x) {} } else el.value = '';
}
/* 한 줄 저장(새 줄 칸이면 끝에 더함). to = 저장 뒤 갈 칸 fk, toEd = 그 칸을 쓰는 중으로. 바뀐 게 없으면 false */
function pjtSave(el, to, toEd) {
  var a = pjtAt(el), D = pjtData(), n = D.rows.length, raw = String(el.value || '').replace(/\r\n?/g, '\n');
  if (a.r < 0) {
    var hv = keepLine(raw); if (D.cols[a.c] === hv) return false;
    if (!document.contains(el) && D.cols[a.c] !== el.defaultValue) return false;
    if (to) ui.focus = to; ui.pjtEd = toEd ? to : '';
    change(function () { D.cols[a.c] = hv; pjtPut(D); }); return true;
  }
  var L = pjtCellLines(D, a.r, a.c), parts = raw.split('\n').map(function (s) { return keepText(s); }).filter(function (s) { return s !== ''; });
  var td = pjtDated(D.cols, a.c) ? pjtToday() : '', mk = function (d) { return function (t) { return pjtLnMk(d, t); }; };   // 새 줄 = 쓴 날
  if (a.ins) { ui.pjtIns = null; if (!parts.length) { if (to) ui.focus = to; render(); return true; } L.splice.apply(L, [Math.min(a.k, L.length), 0].concat(parts.map(mk(td)))); }
  else if (a.nw) { if (!parts.length) return false; L = L.concat(parts.map(mk(td))); }
  else {
    if (L[a.k] == null) return false;
    var o = pjtLn(L[a.k]);
    if (!document.contains(el) && o.t !== el.defaultValue) return false;   // 자리가 바뀐 뒤 늦게 온 저장은 다른 줄에 안 씀
    if (parts.length === 1 && parts[0] === o.t) return false;
    L.splice.apply(L, [a.k, 1].concat(parts.map(function (t, i) { return pjtLnMk(i ? td : (o.d || td), t); })));   // 고친 줄 = 날짜 그대로, 빈 글 = 그 줄 지움
  }
  if (to) ui.focus = to; ui.pjtEd = toEd ? to : '';
  change(function () { if (a.r >= n) D.rows.push(D.cols.map(function () { return ''; })); D.rows[a.r][a.c] = pjtJoin(L); pjtPut(D); });
  return true;
}
CHG.pjtSet = function (el) { pjtSave(el); };
function pjtMove(el, dir, ed) {
  var a = pjtAt(el), D = pjtData(), to = pjtNext(D, a, dir);
  if (!el.classList.contains('pnav') || a.nw) {
    var v = String(el.value || '').trim();
    if (!a.nw && a.r >= 0 && dir === 'dn' && !v) { var t = pjtNext(D, a, 'dn'); to = t === pjtFk(a.r, a.c, a.k + 1) ? pjtFk(a.r, a.c, a.k) : t; }   // 비워서 지운 줄 다음 = 같은 번호 자리
    if (pjtSave(el, to, ed)) return;
  }
  pjtSel(el); pjtGoFk(to); if (ed) { var q = document.activeElement; if (q && q.getAttribute('data-fk') === to) pjtEdit(q, true); }
}
/* ── 줄 · 행 · 열 ── */
function pjtSetCell(D, r, c, L) { while (D.rows.length <= r) D.rows.push(D.cols.map(function () { return ''; })); D.rows[r][c] = pjtJoin(L); }
function pjtLnDel(r, c, k) { var D = pjtData(), L = pjtCellLines(D, r, c); if (L[k] == null) return; L.splice(k, 1); ui.pop = null; ui.focus = pjtFk(r, c, Math.min(k, L.length)); change(function () { pjtSetCell(D, r, c, L); pjtPut(D); }); }
function pjtLnAdd(r, c, k) {   // 그 자리에 빈 줄 대신 새 줄 칸으로 가서 쓰게(빈 줄을 자료에 남기지 않음): 위 = 그 줄 앞에 넣을 글을 받는 작은 칸
  ui.pop = null; ui.pjtIns = { r: r, c: c, k: k }; ui.pjtEd = 'pjt-ins'; ui.focus = 'pjt-ins'; render();
}
function pjtLnSub(r, c, k) { var D = pjtData(), L = pjtCellLines(D, r, c); if (L[k] == null) return; var o = pjtLn(L[k]); L[k] = pjtLnMk(o.d, /^\s*:/.test(o.t) ? o.t.replace(/^\s*:\s?/, '') : ': ' + o.t); ui.pop = null; ui.focus = pjtFk(r, c, k); change(function () { pjtSetCell(D, r, c, L); pjtPut(D); }); }
function pjtAddRow(at) { var D = pjtData(); at = Math.max(0, Math.min(D.rows.length, at)); D.rows.splice(at, 0, D.cols.map(function () { return ''; })); ui.pop = null; ui.focus = pjtFk(at, 0, 0); change(function () { pjtPut(D); }); }
function pjtDelRow(r) { var D = pjtData(); if (!D.rows[r]) return; D.rows.splice(r, 1); ui.pop = null; ui.focus = pjtFk(Math.min(r, D.rows.length), 0, 0); change(function () { pjtPut(D); }, '행을 지웠어 (Ctrl+Z로 되돌리기)'); }
function pjtAddCol(at) { var D = pjtData(); at = Math.max(0, Math.min(D.cols.length, at)); D.cols.splice(at, 0, ''); D.w.splice(at, 0, PJT_W0 + PJT_DW); D.rows.forEach(function (R) { R.splice(at, 0, ''); }); ui.pop = null; ui.focus = pjtFk(-1, at, 0); change(function () { pjtPut(D); }); }
function pjtDelCol(c) { var D = pjtData(); if (D.cols.length < 2 || c < 0 || c >= D.cols.length) return; D.cols.splice(c, 1); D.w.splice(c, 1); D.rows.forEach(function (R) { R.splice(c, 1); }); ui.pop = null; ui.focus = pjtFk(-1, Math.min(c, D.cols.length - 1), 0); change(function () { pjtPut(D); }, '열을 지웠어 (Ctrl+Z로 되돌리기)'); }
var PJP = function () { return ui.pop && ui.pop.type === 'pjt' ? ui.pop : null; };
ACT.pjtRowUp = function (el, e) { if (e) e.stopPropagation(); var p = PJP(); if (p) pjtAddRow(p.r); };
ACT.pjtRowDn = function (el, e) { if (e) e.stopPropagation(); var p = PJP(); if (p) pjtAddRow(p.r + 1); };
ACT.pjtColL = function (el, e) { if (e) e.stopPropagation(); var p = PJP(); if (p) pjtAddCol(p.c); };
ACT.pjtColR = function (el, e) { if (e) e.stopPropagation(); var p = PJP(); if (p) pjtAddCol(p.c + 1); };
ACT.pjtLnUp = function (el, e) { if (e) e.stopPropagation(); var p = PJP(); if (p) pjtLnAdd(p.r, p.c, p.l); };
ACT.pjtLnDn = function (el, e) { if (e) e.stopPropagation(); var p = PJP(); if (p) pjtLnAdd(p.r, p.c, p.l + 1); };
ACT.pjtLnSub = function (el, e) { if (e) e.stopPropagation(); var p = PJP(); if (p) pjtLnSub(p.r, p.c, p.l); };
ACT.pjtDel = function (el, e) { if (e) e.stopPropagation(); var p = PJP(); if (!p) return; pjtMark(null); if (p.k === 'col') pjtDelCol(p.c); else if (p.k === 'line') pjtLnDel(p.r, p.c, p.l); else pjtDelRow(p.r); };
function pjtPopHtml(p) {
  var D = pjtData(), b, ph;
  if (p.k === 'col') { ph = D.cols[p.c] || pjtLetter(p.c) + '열'; b = '<button data-a="pjtColL">왼쪽에 열 추가</button><button data-a="pjtColR">오른쪽에 열 추가</button>' + (D.cols.length > 1 ? '<button class="pdel" data-a="pjtDel">삭제하기 <span class="mut">(Ctrl+Z)</span></button>' : ''); }
  else if (p.k === 'line') {
    var t = pjtLn(pjtCellLines(D, p.r, p.c)[p.l] || '').t; ph = t;
    b = '<button data-a="pjtLnUp">위에 줄 추가</button><button data-a="pjtLnDn">아래에 줄 추가</button><button data-a="pjtLnSub">' + (/^\s*:/.test(t) ? '하위 풀기' : '하위 줄로') + '</button>' +
      '<button class="pdel" data-a="pjtDel">삭제하기 <span class="mut">Delete</span></button>';
  } else { ph = (p.r + 1) + '행' + (D.rows[p.r] && D.rows[p.r][0] ? ' · ' + pjtLn(D.rows[p.r][0].split('\n')[0]).t : ''); b = '<button data-a="pjtRowUp">위에 행 추가 <span class="mut">Ctrl+Shift+Enter</span></button><button data-a="pjtRowDn">아래에 행 추가 <span class="mut">Ctrl+Enter</span></button>' + (p.r < D.rows.length ? '<button class="pdel" data-a="pjtDel">삭제하기 <span class="mut">(Ctrl+Z)</span></button>' : ''); }
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph tx" style="max-width:260px">' + esc(ph) + '</div>' + b + '</div>';
}
/* 삭제하기에 올리면 지워질 줄 · 행 · 열에 빨간 테 */
function pjtMark(p) {
  [].forEach.call(document.querySelectorAll('.mpj .mpjdel'), function (x) { x.classList.remove('mpjdel'); });
  if (!p) return;
  var sel = p.k === 'col' ? '.mpj th[data-pc="' + p.c + '"], .mpj td[data-pc="' + p.c + '"]' : p.k === 'line' ? '.mpj tr[data-pr="' + p.r + '"] > td[data-pc="' + p.c + '"] .mpjl[data-pk="' + p.l + '"]' : '.mpj tr[data-pr="' + p.r + '"] > td';
  [].forEach.call(document.querySelectorAll(sel), function (x) { x.classList.add('mpjdel'); });
}
/* ── 붙여 넣기(엑셀에서 여러 칸 = 탭 · 줄로 나뉜 글) ── */
function pjtTsv(t) {
  var out = [[]], cell = '', q = false, i = 0; t = String(t).replace(/\r\n?/g, '\n'); if (/\n$/.test(t)) t = t.slice(0, -1);
  for (; i < t.length; i++) {
    var ch = t[i];
    if (q) { if (ch === '"' && t[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') q = false; else cell += ch; continue; }
    if (ch === '"' && cell === '') { q = true; continue; }
    if (ch === '\t') { out[out.length - 1].push(cell); cell = ''; continue; }
    if (ch === '\n') { out[out.length - 1].push(cell); cell = ''; out.push([]); continue; }
    cell += ch;
  }
  out[out.length - 1].push(cell); return out;
}
function pjtPasteGrid(el, txt) {   // 탭이 든 글 = 칸 여러 개(칸 하나 = 줄 목록 통째로)
  var a = pjtAt(el), D = pjtData(), G = pjtTsv(txt);
  G.forEach(function (R, i) {
    var r = a.r + i;
    R.forEach(function (v, j) {
      var c = a.c + j; if (c >= D.cols.length) return;   // 열은 늘리지 않음(표 모양 그대로)
      if (r < 0) { D.cols[c] = keepLine(v); return; }
      var td = pjtDated(D.cols, c) ? pjtToday() : '';
      pjtSetCell(D, r, c, String(v).replace(/\r\n?/g, '\n').split('\n').map(keepText).filter(function (x) { return x !== ''; }).map(function (x) { return pjtLnMk(td, x); }));
    });
  });
  ui.focus = el.getAttribute('data-fk'); ui.pjtEd = '';
  change(function () { pjtPut(D); });
}
function pjtCopyText(v) { return /[\t\n"]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
var isPj = function (el) { return el && el.classList && el.classList.contains('mpjin'); };
if (typeof document !== 'undefined') {
  document.addEventListener('copy', function (e) { var el = e.target; if (!isPj(el) || !el.classList.contains('pnav')) return; e.preventDefault(); e.clipboardData.setData('text/plain', pjtCopyText(el.value)); }, true);
  document.addEventListener('cut', function (e) {
    var el = e.target; if (!isPj(el) || !el.classList.contains('pnav') || !el.value) return;
    e.preventDefault(); e.clipboardData.setData('text/plain', pjtCopyText(el.value)); var a = pjtAt(el); el.value = ''; pjtSave(el, pjtFk(a.r, a.c, a.k));
  }, true);
  document.addEventListener('paste', function (e) {
    var el = e.target; if (!isPj(el)) return;
    var t = e.clipboardData && e.clipboardData.getData('text/plain'); if (t == null) return;
    if (/\t/.test(t)) { e.preventDefault(); pjtPasteGrid(el, t); return; }
    if (!el.classList.contains('pnav') && !/\n/.test(t)) return;   // 쓰는 중 한 줄 글 = 보통 붙여 넣기
    e.preventDefault(); var a = pjtAt(el);   // 고른 줄에 붙여 넣기 = 그 줄을 바꿈, 여러 줄이면 줄마다 항목
    if (el.classList.contains('pnav')) el.value = t; else el.setRangeText(t, el.selectionStart, el.selectionEnd, 'end');
    pjtSave(el, a.nw ? pjtFk(a.r, a.c, -1) : pjtFk(a.r, a.c, a.k), a.nw);
    if (a.nw) ui.focus = pjtTarget(pjtData(), a.r, a.c, -1);
  }, true);
  /* 고른 상태 ↔ 쓰는 중 */
  document.addEventListener('beforeinput', function (e) { var el = e.target; if (isPj(el) && el.classList.contains('pnav') && /^insert(Text|CompositionText|ReplacementText)$/.test(e.inputType || '')) pjtEdit(el, false); }, true);
  document.addEventListener('focusin', function (e) { var el = e.target; if (isPj(el) && ui.pjtEd !== el.getAttribute('data-fk')) el.classList.add('pnav'); }, true);
  document.addEventListener('focusout', function (e) {
    var el = e.target; if (!isPj(el) || rendering) return;
    var a = pjtAt(el);
    if (a.ins) { if (String(el.value).trim()) pjtSave(el); else { ui.pjtIns = null; ui.pjtEd = ''; setTimeout(render, 0); } return; }
    if (a.nw && String(el.value).trim()) { var nx = e.relatedTarget && e.relatedTarget.getAttribute && e.relatedTarget.getAttribute('data-fk'); pjtSave(el, nx || ''); return; }   // 새 줄 칸에 쓰다 딴 데 누름 = 더함
    pjtSel(el);
  }, true);
  document.addEventListener('dblclick', function (e) {
    var el = e.target; if (el.classList && el.classList.contains('mpjrz')) { pjtFit(+el.getAttribute('data-pc')); return; }
    if (isPj(el) && el.classList.contains('pnav')) { el.classList.remove('pnav'); ui.pjtEd = el.getAttribute('data-fk'); }
  }, true);
  window.addEventListener('keydown', function (e) {
    var el = e.target; if (!isPj(el) || ui.modal) return;
    var nav = el.classList.contains('pnav'), k = e.key, a = pjtAt(el), D = pjtData();
    var stop = function () { e.preventDefault(); e.stopImmediatePropagation(); };
    if (e.isComposing || e.keyCode === 229) { if (nav) pjtEdit(el, false); return; }   // 한글: 고른 줄에서 치기 시작 = 새로 씀
    if (k === 'Enter' && (e.ctrlKey || e.metaKey)) { stop(); if (!nav) pjtSave(el); if (a.r < 0) return; pjtAddRow(e.shiftKey ? Math.min(a.r, D.rows.length) : Math.min(a.r + 1, D.rows.length)); return; }
    if (a.ins) {   // 줄 사이에 넣는 칸
      if (k === 'Enter') { stop(); pjtSave(el, pjtFk(a.r, a.c, a.k + 1)); return; }
      if (k === 'Escape') { stop(); ui.pjtIns = null; ui.pjtEd = ''; ui.focus = pjtFk(a.r, a.c, a.k); render(); return; }
      e.stopImmediatePropagation(); return;
    }
    if (nav) {
      var dir = k === 'ArrowUp' ? 'up' : k === 'ArrowDown' ? 'dn' : k === 'ArrowLeft' ? 'lt' : k === 'ArrowRight' ? 'rt' : '';
      if (dir) { if (e.altKey || e.ctrlKey || e.metaKey) return; stop(); pjtMove(el, dir); return; }
      if (k === 'Tab') { stop(); pjtMove(el, e.shiftKey ? 'lt' : 'rt'); return; }
      if (k === 'Enter') { stop(); pjtMove(el, e.shiftKey ? 'up' : 'dn'); return; }
      if (k === 'F2') { stop(); pjtEdit(el, true); return; }
      if (k === 'Delete' || k === 'Backspace') { stop(); if (e.repeat) return; if (a.r < 0) { if (el.value) { el.value = ''; pjtSave(el, el.getAttribute('data-fk')); } return; } if (!a.nw) pjtLnDel(a.r, a.c, a.k); return; }
      if (k === 'Escape') { stop(); if (closeFloat()) render(); return; }   // 우클릭 메뉴가 떠 있으면 그것부터 닫음(검사 F066)
      if (k === 'Home' || k === 'End') { stop(); pjtGoFk(pjtTarget(D, a.r, k === 'Home' ? 0 : D.cols.length - 1, 0)); return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;   // Ctrl+Z · C · V 등은 앱 · 브라우저가
      if (k && k.length === 1) { pjtEdit(el, false); e.stopImmediatePropagation(); return; }   // 친 글자가 새 글로 들어감
      return;
    }
    /* 쓰는 중 */
    if ((e.ctrlKey || e.metaKey) && !e.altKey && /^[zy]$/i.test(k) && String(el.value) === (a.nw || a.ins ? '' : el.defaultValue)) { if (a.ins) { ui.pjtIns = null; ui.pjtEd = ''; } pjtSel(el); return; }   // 아직 안 고친 칸에서 Ctrl+Z · Y = 앱 되돌리기 · 다시 하기(방금 Enter로 더한 줄 등, 12/20 사용자 "컨트롤지 하는데 바로")
    if (k === 'Enter') {
      stop();
      if (a.r < 0) { pjtMove(el, 'dn'); return; }
      if (a.nw) { if (String(el.value).trim()) { var to = pjtFk(a.r, a.c, pjtCellLines(D, a.r, a.c).length + 1); pjtSave(el, to, true); } else pjtMove(el, 'dn'); return; }   // 새 줄 칸: 저장하고 그 자리 연달아(새 줄 칸은 한 칸 아래로), 빈 채 Enter = 아래 행
      pjtMove(el, 'dn'); return;   // 있던 줄 고침: 저장 + 다음 줄
    }
    if (k === 'Tab') { stop(); pjtMove(el, e.shiftKey ? 'lt' : 'rt'); return; }
    if (k === 'Escape') { stop(); el.value = a.nw ? '' : el.defaultValue; pjtSel(el); if (!a.nw) autoH(el); return; }
    if ((k === 'ArrowUp' || k === 'ArrowDown') && !e.ctrlKey && !e.altKey && !e.metaKey) { txtArrow(el, e); e.stopImmediatePropagation(); return; }   // 수주 105(사용자 "HOME버튼처럼"): 쓰는 중 ↑ ↓ = 글 안에서만(맨 앞 · 맨 끝). 칸 이동은 Enter · Esc 뒤 고른 칸에서
    if ((k === 'ArrowLeft' || k === 'ArrowRight') && a.nw && !el.value) { stop(); pjtMove(el, k === 'ArrowLeft' ? 'lt' : 'rt'); return; }   // 빈 새 줄 칸에선 옆 칸으로
    e.stopImmediatePropagation();   // 쓰는 중 다른 키는 앱 단축키(Ctrl+D · 목록 Delete 등)에 안 넘김
  }, true);
  document.addEventListener('mousedown', function (e) {   // 줄이 많아 키가 커진 행에서 칸의 빈 자리를 눌러도 그 칸이 골라지게(검사 F067): 글이 있으면 맨 아래 새 줄 칸. 누르는 순간에(click 은 쓰던 칸이 저장되며 표가 다시 그려져 안 옴)
    var td = e.button === 0 && e.target.closest && e.target.closest('.mpj tbody td[data-pc]'); if (!td || ui.modal || e.target.closest('.mpjin,button,a,.mpjrz')) return;
    var L = td.querySelectorAll('.mpjin'), q = L[L.length - 1], fk = q && q.getAttribute('data-fk'); if (!q) return;
    e.preventDefault(); q.focus(); if (document.activeElement !== q && fk) pjtGoFk(fk);
  });
  /* 우클릭 = 줄(칸 안 항목) / 행(줄 번호 · 빈 자리) / 열(머리) 메뉴 */
  document.addEventListener('contextmenu', function (e) {
    var td = e.target.closest && e.target.closest('.mpj td, .mpj th'); if (!td || ui.modal) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var act = document.activeElement; if (isPj(act) && !act.classList.contains('pnav')) pjtSave(act);
    var th = td.tagName === 'TH', tr = td.parentNode, z = window.ZM || 1, ln = e.target.closest('.mpjl[data-pk]:not(.mpjnl)');
    if (th && td.classList.contains('mpjn')) return;
    var r = +tr.getAttribute('data-pr'), D = pjtData();
    var kind = th ? 'col' : ln && r < D.rows.length ? 'line' : 'row';
    ui.menu = false; ui.pop = { type: 'pjt', k: kind, r: r, c: +td.getAttribute('data-pc'), l: ln ? +ln.getAttribute('data-pk') : 0, x: Math.max(8, Math.min(e.clientX, winW() - 260 * z)), y: Math.max(8, Math.min(e.clientY, winH() - 160 * z)) };
    if (kind === 'line') { var q = ln.querySelector('.mpjin'); if (q) { q.focus(); } }
    render();
  }, true);
  document.addEventListener('mouseover', function (e) { var b = e.target.closest && e.target.closest('.pop [data-a="pjtDel"]'); if (b && ui.pop && ui.pop.type === 'pjt') pjtMark(ui.pop); }, true);
  document.addEventListener('mouseout', function (e) { var b = e.target.closest && e.target.closest('.pop [data-a="pjtDel"]'); if (b && !(e.relatedTarget && b.contains(e.relatedTarget))) pjtMark(null); }, true);
  /* 열 폭: 머리 오른쪽 끝 끌기 */
  var pjRz = null;
  document.addEventListener('mousedown', function (e) {
    var h = e.target.closest && e.target.closest('.mpjrz'); if (!h || e.button !== 0) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var c = +h.getAttribute('data-pc'), col = document.querySelector('.mpj col[data-pc="' + c + '"]'), tb = document.querySelector('.mpj'); if (!col || !tb) return;
    pjRz = { c: c, col: col, tb: tb, x: e.clientX, w0: parseFloat(col.style.width) || PJT_W0, t0: parseFloat(tb.style.width) || 0, w: 0 };
    document.documentElement.classList.add('mpjrzing');
  }, true);
  document.addEventListener('mousemove', function (e) {
    if (!pjRz) return;
    var w = Math.round(Math.max(PJT_WMIN, Math.min(PJT_WMAX, pjRz.w0 + (e.clientX - pjRz.x) / (window.ZM || 1)))); pjRz.w = w;
    pjRz.col.style.width = w + 'px'; pjRz.tb.style.width = pjRz.t0 - pjRz.w0 + w + 'px';
  }, true);
  document.addEventListener('mouseup', function () {
    if (!pjRz) return; var R = pjRz; pjRz = null; document.documentElement.classList.remove('mpjrzing');
    if (!R.w || R.w === R.w0) return;
    pjtSetW(R.c, R.w);
  }, true);
}
function pjtSetW(c, w) {
  var D = pjtData(); if (c < 0 || c >= D.w.length || D.w[c] === w) return;
  D.w[c] = w;
  change(function () { pjtPut(D); });
  setTimeout(function () { [].forEach.call(document.querySelectorAll('.mpj textarea[data-pc="' + c + '"]'), autoH); }, 0);   // 그대로 둔 줄도 높이 다시
}
/* 머리 끝 두 번 누르기 = 그 열에서 가장 긴 글줄에 맞춤 */
function pjtFit(c) {
  var L = [].slice.call(document.querySelectorAll('.mpj [data-pc="' + c + '"].mpjin')); if (!L.length) return;
  var cv = pjtFit.cv || (pjtFit.cv = document.createElement('canvas')), g = cv.getContext('2d'), m = 0;
  L.forEach(function (el) { var cs = getComputedStyle(el); g.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; var pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight); String(el.value || (el.tagName === 'TEXTAREA' ? el.placeholder : '') || '').split('\n').forEach(function (s) { m = Math.max(m, g.measureText(s).width + pad + (el.previousElementSibling && el.previousElementSibling.classList.contains('mpjd') ? el.offsetLeft : 0)); }); });
  pjtSetW(c, Math.round(Math.max(PJT_WMIN, Math.min(PJT_WMAX, m + 6))));
}

/* ───────── 위쪽 탭 순서: 끌어서 좌우로 (12/20 사용자 "탭들도 내가 좌우로 움직일 수 있게") ─────────
 * 순서 = meta().tabs ['board', 'tpl', 'duty', 'spec', 'pjt'] (모든 기기 같이). 크롬 탭처럼 잡은 탭이 따라오고 다른 탭이 밀려남. Ctrl+Z 됨 */
var TAB_KEYS = ['board', 'stat', 'tpl', 'duty', 'spec', 'pjt', 'chg', 'memo', 'scrap'];   // scrap = Scrap Paper(수주 139)   // chg = 금주 변경사항 · memo = Memo(63-wk.js, 12/20). 새 탭은 기억된 순서 맨 끝에 붙음   // 업데이트 내역(62-chlog.js)은 끄는 탭 아님 = 늘 맨 오른쪽
function tabOrder() {
  var m = meta(), o = Array.isArray(m.tabs) ? m.tabs.filter(function (k, i, a) { return TAB_KEYS.indexOf(k) >= 0 && a.indexOf(k) === i; }) : [];
  TAB_KEYS.forEach(function (k) { if (o.indexOf(k) < 0) { if (k === 'stat') o.splice(o.indexOf('board') + 1, 0, k); else o.push(k); } });   // 현황판(수주 189)은 옛 순서에도 Dashboard 바로 옆에
  return o;
}
var tabDg = null, tgJust = 0;
if (typeof document !== 'undefined') {
  document.addEventListener('pointerdown', function (e) {
    var t = e.target.closest && e.target.closest('.ctabs .ctab[data-tab]'); if (!t || e.button !== 0 || !SJ) return;
    var bar = t.parentNode, L = [].slice.call(bar.querySelectorAll('.ctab[data-tab]'));
    if (tabDg) clearTimeout(tabDg.tm);
    tabDg = { t: t, bar: bar, L: L, x: e.clientX, y: e.clientY, on: false, i: L.indexOf(t), to: L.indexOf(t), R: null, hold: e.pointerType !== 'touch', tm: 0 };
    /* 손가락: 0.35초 눌러 잡은 뒤에만 끌림(r20, 검사 F139). 그냥 밀면 탭 줄이 밀림 — 전에는 밀기만 해도 순서가 바뀌어 저장됐음 */
    if (!tabDg.hold) { var T0 = tabDg; T0.tm = setTimeout(function () { if (tabDg === T0) { T0.hold = true; T0.t.classList.add('tdrag'); } }, 350); }
  }, true);
  document.addEventListener('contextmenu', function () { if (tabDg && !tabDg.on) tgEnd(null, true); }, true);   // 더 누르고 있어 메뉴가 뜨면 끌기는 그만
  document.addEventListener('pointermove', function (e) {
    if (!tabDg) return;
    var z = window.ZM || 1, dx = e.clientX - tabDg.x;
    if (!tabDg.hold) { if (Math.abs(dx) + Math.abs(e.clientY - tabDg.y) > 8) tgEnd(null, true); return; }
    if (!tabDg.on) { if (Math.abs(dx) < 5) return; tabDg.on = true; tabDg.R = tabDg.L.map(function (x) { return x.getBoundingClientRect(); }); tabDg.t.classList.add('tdrag'); tabDg.bar.classList.add('tdragging'); }
    e.preventDefault();
    var R = tabDg.R, me = R[tabDg.i], lo = R[0].left - me.left, hi = R[R.length - 1].right - me.right;
    dx = Math.max(lo, Math.min(hi, dx));
    tabDg.t.style.transform = 'translateX(' + dx / z + 'px)';
    var cx = (me.left + me.right) / 2 + dx, to = tabDg.i;
    R.forEach(function (r, j) { var mid = (r.left + r.right) / 2; if (j < tabDg.i && cx <= mid) to = Math.min(to, j); if (j > tabDg.i && cx >= mid) to = Math.max(to, j); });
    tabDg.to = to;
    var sh = me.right - me.left + (R.length > 1 ? (tabDg.i > 0 ? me.left - R[tabDg.i - 1].right : R[1].left - me.right) : 0);
    tabDg.L.forEach(function (x, j) { if (j === tabDg.i) return; var s = 0; if (to > tabDg.i && j > tabDg.i && j <= to) s = -sh; if (to < tabDg.i && j < tabDg.i && j >= to) s = sh; x.style.transform = s ? 'translateX(' + s / z + 'px)' : ''; });
  }, true);
  var tgEnd = function (e, off) {
    if (!tabDg) return; var T = tabDg; tabDg = null; clearTimeout(T.tm); if (off || e && e.type === 'pointercancel') T.to = T.i;   // 브라우저가 밀기로 가져가면(pointercancel) 순서는 그대로
    T.L.forEach(function (x) { x.style.transform = ''; x.classList.remove('tdrag'); }); T.bar.classList.remove('tdragging');
    if (!T.on) return;
    tgJust = Date.now();
    if (T.to === T.i) return;
    var o = T.L.map(function (x) { return x.getAttribute('data-tab'); }), k = o.splice(T.i, 1)[0]; o.splice(T.to, 0, k);
    var full = tabOrder().filter(function (x) { return o.indexOf(x) < 0; }); o = o.concat(full);
    change(function () { var m = meta(); m.tabs = o; touch('meta', m); });
  };
  document.addEventListener('pointerup', tgEnd, true);
  document.addEventListener('pointercancel', tgEnd, true);
  document.addEventListener('click', function (e) { if (Date.now() - tgJust < 300 && e.target.closest && e.target.closest('.ctabs')) { e.preventDefault(); e.stopImmediatePropagation(); tgJust = 0; } }, true);   // 끈 뒤 손 뗄 때 그 탭이 눌리지 않게
}

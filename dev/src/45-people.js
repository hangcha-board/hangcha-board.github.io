/* ───────── 사람 목록 · 회신 대기 줄의 '누구' · '방식' ─────────
 * 사람은 한 번만 적어 둠: people = { id, name, dept, side('in' 우리 회사 | 'cu' 고객), companyId(고객일 때), last(마지막으로 고른 시각) }
 * 회신 대기 줄은 it.pids(사람 여러 명, 옛 자료는 it.pid) · it.how(방식)만 가짐. 부서를 고치면 모든 줄에 같이 바뀜.
 * 고르기는 줄 바로 밑 작은 칸(창 없음): 치는 순간 목록이 좁혀지고, 최근에 고른 사람이 맨 위. 없는 이름은 Enter로 바로 추가. */
var HOWS = [{ k: 'mail', t: '메일' }, { k: 'pum', t: '품의' }, { k: 'call', t: '전화' }, { k: 'meet', t: '회의' }, { k: 'etc', t: '기타' }];
function howName(k) { for (var i = 0; i < HOWS.length; i++) if (HOWS[i].k === k) return HOWS[i].t; return ''; }
/* 한 줄에 담당자 여러 명: it.pids = [id…]. 옛 자료 it.pid(한 명)도 그대로 읽음 */
function pidsOf(it) { if (!it) return []; var a = it.pids && it.pids.length ? it.pids : it.pid ? [it.pid] : []; return a.filter(function (id) { return IX.person[id]; }); }
function setPids(it, a) { var u = []; a.forEach(function (id) { if (u.indexOf(id) < 0) u.push(id); }); if (u.length) it.pids = u; else delete it.pids; delete it.pid; touch('items', it); }
function personOf(it) { var a = pidsOf(it); return a.length ? IX.person[a[0]] : null; }
function personLabel(p) { return p ? p.name + (p.dept ? ' · ' + p.dept : '') : ''; }
/* 담당자 · 방식은 모든 줄에 같게 (내부 · 내 차례 · 고객, 띠 안 · 독립 · 하위 · 체크된 줄). 사람 고르는 범위만 칸 따라: 내부 칸 = 우리, 고객 칸 = 그 업체, 내 차례 = 둘 다 */
function pSide(it) { var k = colKey(it); return k === 'in' || k === 'cu' ? k : ''; }
function isWaitLine(it) { var s = showSide(it); return s === 'wait' || (s === 'done' && it.prev === 'wait'); }
/* 이 줄에 맞는 사람들: 내부 칸이면 우리 회사, 고객 칸이면 그 업체. 최근에 고른 순 */
function peopleFor(it) {
  var c = IX.cs[it.caseId], side = pSide(it);
  return Object.keys(IX.person).map(function (k) { return IX.person[k]; }).filter(function (p) {
    var cuOk = p.side === 'cu' && (!c || p.companyId === c.companyId);
    return side === 'in' ? p.side === 'in' : side === 'cu' ? cuOk : p.side === 'in' || cuOk;   // 내 차례 줄: 내부 + 이 업체 사람 모두
  }).sort(function (a, b) { return (b.last || 0) - (a.last || 0) || a.name.localeCompare(b.name); });
}
function pMatch(p, q) { q = q.replace(/\s+/g, '').toLowerCase(); return !q || (p.name + (p.dept || '')).replace(/\s+/g, '').toLowerCase().indexOf(q) >= 0; }
/* 줄 글 옆에 붙는 딱지 두 개. 정한 건 늘 보이고, 안 정한 건 줄에 올렸을 때만 (지저분하지 않게) */
function pwHtml(it) {
  var ps = pidsOf(it), h = howName(it.how), done = showSide(it) === 'done';
  if (!ps.length && !h) return '';
  var shown = ps.length > 3 ? ps.slice(0, 2) : ps, more = ps.length - shown.length;
  return '<span class="pw">' +
    (h ? '<button type="button" class="how on" data-a="howPick" data-id="' + it.id + '" title="회신 방식 바꾸기">' + h + '</button>' : '') +
    shown.map(function (pid) { var p = IX.person[pid]; return '<span class="whow"><button type="button" class="who on' + pColCls(p) + '" data-a="pPick" data-id="' + it.id + '" title="' + esc(personLabel(p)) + ' · 눌러서 담당자 더하기 · 바꾸기">' + esc(personLabel(p)) + '</button>' + (done ? '' : '<button type="button" class="wx" data-a="pOut" data-id="' + it.id + '" data-p="' + pid + '" title="이 줄에서만 빼기" aria-label="' + esc(p.name) + ' 이 줄에서 빼기">✕</button>') + '</span>'; }).join('') +
    (more ? '<button type="button" class="who on more" data-a="pPick" data-id="' + it.id + '" title="' + esc(ps.slice(2).map(function (x) { return personLabel(IX.person[x]); }).join(', ')) + '">+' + more + '</button>' : '') +
    '</span>';
}
/* 줄 밑에 열리는 칸 */
function pwBoxHtml(it) {
  if (ui.howPick === it.id) {
    return '<div class="pbox hbox" data-a="noop">' + HOWS.map(function (o) { return '<button type="button" class="hopt' + (it.how === o.k ? ' on' : '') + '" data-a="howSet" data-id="' + it.id + '" data-v="' + o.k + '">' + o.t + '</button>'; }).join('') +
      (it.how ? '<button type="button" class="hopt clr" data-a="howSet" data-id="' + it.id + '" data-v="">빼기</button>' : '') + '</div>';
  }
  if (ui.pPick !== it.id) return '';
  var side = whoOf(it), c = IX.cs[it.caseId], co = c && IX.company[c.companyId];
  return '<div class="pbox" data-a="noop">' +
    '<input class="inp pq" data-fk="pq" data-i="pFilter" data-e="pEnter" data-id="' + it.id + '" autocomplete="off" placeholder="이름 직급 / 팀" title="여러 명은 쉼표로 (이름 직급 / 팀, 이름 …)" aria-label="담당자 이름">' +
    '<div class="plist" id="plist">' + pListHtml(it, '') + '</div>' +
    (pidsOf(it).length ? '<div class="prow"><button type="button" class="btn sm" data-a="pClear" data-id="' + it.id + '">담당자 모두 빼기</button></div>' : '') + '</div>';
}
function pListHtml(it, q) {
  var ps = peopleFor(it).filter(function (p) { return pMatch(p, q); }).slice(0, 8);
  var mine = pidsOf(it);
  if (q.indexOf(',') >= 0) return '<div class="pnone">+ ' + q.split(',').map(function (x) { var r = pParse(x); return r.name ? esc(r.name) + (r.dept ? ' · ' + esc(r.dept) : '') : ''; }).filter(Boolean).join(', ') + '</div>';
  if (!ps.length) return q ? '<div class="pnone">+ ' + esc(pParse(q).name) + (pParse(q).dept ? ' · ' + esc(pParse(q).dept) : '') + '</div>' : '';
  return ps.map(function (p, i) { return '<div class="popw"><button type="button" class="popt' + (i === 0 && q ? ' top' : '') + (mine.indexOf(p.id) >= 0 ? ' on' : '') + '" data-a="pSet" data-id="' + it.id + '" data-p="' + p.id + '"><b>' + esc(p.name) + '</b>' + (p.dept ? '<span>' + esc(p.dept) + '</span>' : '') + '</button>' +
    '<button type="button" class="pdx" data-a="pDel" data-id="' + it.id + '" data-p="' + p.id + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="' + esc(p.name) + ' 삭제하기">✕</button></div>'; }).join('');
}
/* "김철수 과장 / 구매팀", "김철수 · 구매팀" → 이름 + 팀. 쉼표는 여러 사람 */
function pParse(q) { var m = String(q).trim().split(/\s*[\/·]\s*/); return { name: (m[0] || '').trim(), dept: m.slice(1).join(' ').trim() }; }
/* PIC · 담당자 고르기 = 딱지 옆에 뜨는 작은 창. 두 앱 같은 창.
 * 이름을 누르면 바로 저장되고 닫힘(12/22 사용자 "클릭하면 바로 선택되게. 색깔 고르게 한번 더 말고"). 없는 이름은 쓰고 Enter 또는 "+ 새 이름" 줄 누르기, 쉼표 = 여러 명.
 * 색은 사람마다 기억(people.color) → 같은 이름은 어디서나 같은 색. 새 이름은 색이 저절로 정해짐(pAutoCol). 바꾸는 줄은 이미 정한 딱지를 눌렀을 때만 맨 아래에, 누르면 바로 바뀜 */
var PCOLS = [['', '무채색'], ['red', '빨강'], ['orange', '주황'], ['yellow', '노랑'], ['green', '초록'], ['teal', '청록'], ['blue', '파랑'], ['violet', '보라'], ['pink', '분홍']];
function pColCls(p) { return p && p.color && PCOLS.some(function (o) { return o[0] === p.color; }) ? ' pcx pc-' + p.color : ''; }
/* 새 이름의 색: 같은 이름이 이미 있으면 그 색 그대로, 없으면 덜 쓴 색부터. 빨강(급함) · 파랑(앱에서 안 쓰는 색)은 저절로는 안 씀 */
var PAUTO = ['teal', 'violet', 'pink', 'green', 'orange', 'yellow'];
function pAutoCol(name, made) {
  var key = function (x) { return String(x).replace(/\s+/g, ''); }, all = Object.keys(IX.person).map(function (k) { return IX.person[k]; }).concat(made || []);
  var same = all.filter(function (p) { return key(p.name) === key(name); });
  if (same.length) return (same.filter(function (p) { return p.color; })[0] || {}).color || '';
  var n = function (c) { return all.filter(function (p) { return p.color === c; }).length; };
  return PAUTO.reduce(function (a, c) { return n(c) < n(a) ? c : a; });
}
function pPrefill(it) { return pidsOf(it).map(function (id) { var p = IX.person[id]; return p.name + (p.dept ? ' / ' + p.dept : ''); }).join(', '); }
ACT.pPick = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')]; if (!it) return;
  if (ui.pop && ui.pop.type === 'pic' && ui.pop.id === it.id) { ui.pop = null; render(); return; }
  ui.howPick = ''; ui.mailIt = ''; ui.editItem = ''; ui.pPick = '';
  var r = el.getBoundingClientRect(), W = 320;
  var x = r.right + 8 + W < window.innerWidth ? r.right + 8 : Math.max(8, r.left - W - 8);   // 딱지 옆(오른쪽, 자리가 없으면 왼쪽)
  ui.pop = { type: 'pic', id: it.id, x: x, y: Math.max(8, r.top - 8), ay: r.top, q: pPrefill(it), typed: false };
  ui.focus = 'pcin'; render();
  var q = document.querySelector('.picpop [data-fk="pcin"]'); if (q) q.select();   // 바로 치면 바꾸기, End 뒤 쉼표 = 더하기
};
function picPopHtml() {
  var P = ui.pop, it = IX.item[P.id]; if (!it) return '';
  var lab = SJ ? 'PIC' : '담당자', p0 = personOf(it);
  var sw = function (o) { var on = (p0.color || '') === o[0]; return '<button type="button" class="pcs' + (o[0] ? ' pcx pc-' + o[0] : ' pc0') + (on ? ' on' : '') + '" data-a="picCol" data-id="' + it.id + '" data-v="' + o[0] + '" aria-pressed="' + on + '" title="' + o[1] + '" aria-label="' + o[1] + '"></button>'; };
  return '<div class="pop picpop" data-ay="' + (P.ay != null ? P.ay : -1) + '" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px">' +
    '<div class="ph"><b>' + lab + '</b><span class="tx">' + esc(itemText(it)) + '</span></div>' +
    '<div class="pcr"><span class="pcl">이름</span><input class="inp pcin" data-fk="pcin" data-i="picQ" data-e="picSave" data-id="' + it.id + '" value="' + esc(P.q || '') + '" autocomplete="off" spellcheck="false" placeholder="이름 직급 / 팀 (여러 명은 쉼표)" aria-label="' + lab + ' 이름"></div>' +
    '<div class="plist pclist" id="plist">' + picListHtml(it, P.typed ? P.q : '') + '</div>' +
    (p0 ? '<div class="pcr pcfoot"><span class="pcl">색</span><span class="pcsw" role="group" aria-label="' + esc(p0.name) + ' 색 바꾸기" title="' + esc(p0.name) + ' 색 바꾸기">' + PCOLS.map(sw).join('') + '</span></div>' +
      '<div class="pcact"><button type="button" class="btn sm" data-a="picClear" data-id="' + it.id + '">' + lab + ' 빼기</button></div>' : '') + '</div>';
}
function picSeg(q) { var a = String(q || '').split(','); return a[a.length - 1].trim(); }
function picListHtml(it, q) {   // 막 열었을 때(q = '')는 고를 수 있는 사람 전부, 치면 좁혀짐
  var seg = picSeg(q), mine = pidsOf(it), ps = peopleFor(it).filter(function (p) { return pMatch(p, seg); });
  if (!ps.length) return seg ? '<button type="button" class="popt top" data-a="picSave" data-id="' + it.id + '"><b>+ 새 이름: ' + esc(pParse(seg).name) + '</b>' + (pParse(seg).dept ? '<span>' + esc(pParse(seg).dept) + '</span>' : '') + '</button>' : '';
  return ps.map(function (p, i) { return '<button type="button" class="popt' + (i === 0 && seg ? ' top' : '') + (mine.indexOf(p.id) >= 0 ? ' on' : '') + '" data-a="picPick" data-id="' + it.id + '" data-p="' + p.id + '"><i class="pcd' + (p.color ? ' pcx pc-' + p.color : ' pc0') + '" aria-hidden="true"></i><b>' + esc(p.name) + '</b>' + (p.dept ? '<span>' + esc(p.dept) + '</span>' : '') + '</button>'; }).join('');
}
function picInput() { return document.querySelector('.picpop [data-fk="pcin"]'); }
ACT.picQ = function (el) { var P = ui.pop, it = P && IX.item[P.id]; if (!it) return; P.q = el.value; P.typed = true; var b = document.getElementById('plist'); if (b) b.innerHTML = picListHtml(it, el.value); };
/* 색 = 이 딱지에 보이는 사람(맨 앞) 색. 누르면 바로 바뀌고 닫힘 */
ACT.picCol = function (el, e) {
  if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')], p = it && personOf(it), v = el.getAttribute('data-v') || ''; ui.pop = null;
  if (!p || (p.color || '') === v) { render(); return; }
  change(function () { if (v) p.color = v; else delete p.color; touch('people', p); }, p.name + ' 색을 바꿨어');
};
/* 이름 누르기 = 바로 저장. 쉼표로 앞에 쓴 사람이 있으면 같이, 아니면 그 사람 하나로 바꿈 */
ACT.picPick = function (el, e) {
  if (e) e.stopPropagation(); var P = ui.pop, it = P && P.type === 'pic' && IX.item[P.id], p = IX.person[el.getAttribute('data-p')]; if (!it || !p) return;
  var R = pResolve(it, P.typed ? String(P.q || '').split(',').slice(0, -1).join(',') : '');
  if (R.add.indexOf(p) < 0) R.add.push(p);
  picCommit(it, R);
};
/* "김철수 / 구매팀, 이영희" → 사람들(없으면 새로). 이름이 같으면(띄어쓰기 무시) 그 사람, 한 사람만 쓰고 딱 맞는 이름이 없으면 가장 비슷한 사람 */
function pResolve(it, q) {
  var all = peopleFor(it), c = IX.cs[it.caseId], side = pSide(it) || 'in', add = [], made = [], fixed = [];
  var parts = String(q || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean);
  parts.forEach(function (x) {
    var pr = pParse(x); if (!pr.name) return;
    var same = all.filter(function (p) { return p.name.replace(/\s+/g, '') === pr.name.replace(/\s+/g, '') && (!pr.dept || !p.dept || p.dept === pr.dept); })[0];
    var hit = same || (pr.dept || parts.length > 1 ? null : all.filter(function (p) { return pMatch(p, x); })[0]);
    if (hit) { if (pr.dept && !hit.dept) fixed.push([hit, pr.dept]); if (add.indexOf(hit) < 0) add.push(hit); return; }
    var p = { id: uid(), name: pr.name, dept: pr.dept, side: side, companyId: side === 'cu' && c ? c.companyId : '', last: 0 };
    made.push(p); add.push(p);
  });
  return { add: add, made: made, fixed: fixed };
}
function picCommit(it, R) {
  var ids = R.add.map(function (p) { return p.id; }), lab = SJ ? 'PIC' : '담당자'; ui.pop = null;
  if (!R.made.length && !R.fixed.length && ids.join() === pidsOf(it).join()) { render(); return; }   // 그대로면 기록 안 남김
  R.made.forEach(function (p, i) { var c = pAutoCol(p.name, R.made.slice(0, i)); if (c) p.color = c; });
  change(function () {
    R.made.forEach(function (p) { put('people', p); });
    R.fixed.forEach(function (f) { f[0].dept = f[1]; touch('people', f[0]); });
    R.add.forEach(function (p) { p.last = now(); touch('people', p); });
    setPids(it, ids);
  }, ids.length ? lab + ': ' + R.add.map(personLabel).join(', ') : lab + '를 뺐어');
}
ACT.picSave = function (el, e) {
  if (e) e.stopPropagation(); var P = ui.pop, it = P && P.type === 'pic' && IX.item[P.id], q = picInput(); if (!it) return;
  picCommit(it, pResolve(it, q ? q.value : P.q));
};
ENT.picSave = function (el) { ACT.picSave(el); };
ACT.picClear = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')]; ui.pop = null; if (!it) { render(); return; } change(function () { setPids(it, []); }, SJ ? 'PIC를 뺐어' : '담당자를 뺐어'); };
ACT.howPick = function (el, e) { if (e) e.stopPropagation(); var id = el.getAttribute('data-id'); ui.pPick = ''; ui.mailIt = ''; ui.editItem = ''; ui.howPick = ui.howPick === id ? '' : id; render(); };
ACT.pClose = function (el, e) { if (e) e.stopPropagation(); ui.pPick = ''; render(); };
ACT.pFilter = function (el) { var it = IX.item[el.getAttribute('data-id')], b = document.getElementById('plist'); if (it && b) b.innerHTML = pListHtml(it, el.value || ''); };
function pAssign(it, p) {
  ui.pPick = '';
  change(function () { setPids(it, pidsOf(it).concat([p.id])); p.last = now(); touch('people', p); }, '담당자: ' + personLabel(p));
}
ACT.pSet = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')], p = IX.person[el.getAttribute('data-p')]; if (it && p) pAssign(it, p); };
ACT.pOut = function (el, e) { if (e) { e.stopPropagation(); e.preventDefault(); } var it = IX.item[el.getAttribute('data-id')], pid = el.getAttribute('data-p'); if (!it) return; change(function () { setPids(it, pidsOf(it).filter(function (x) { return x !== pid; })); }); };
ACT.pClear = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')]; if (!it) return; ui.pPick = ''; change(function () { setPids(it, []); }, '담당자를 뺐어'); };
ENT.pEnter = function (el) {
  var it = IX.item[el.getAttribute('data-id')], q = (el.value || '').trim(); if (!it) return;
  if (!q) { ui.pPick = ''; render(); return; }
  var all = peopleFor(it), c = IX.cs[it.caseId], side = pSide(it) || 'in', add = [], made = [], fixed = [];
  var parts = q.split(',').map(function (x) { return x.trim(); }).filter(Boolean);
  parts.forEach(function (x) {
    var pr = pParse(x); if (!pr.name) return;
    var same = all.filter(function (p) { return p.name.replace(/\s+/g, '') === pr.name.replace(/\s+/g, '') && (!pr.dept || !p.dept || p.dept === pr.dept); })[0];
    var hit = same || (pr.dept || parts.length > 1 ? null : all.filter(function (p) { return pMatch(p, x); })[0]);
    if (hit) { if (pr.dept && !hit.dept) fixed.push([hit, pr.dept]); add.push(hit); return; }
    var p = { id: uid(), name: pr.name, dept: pr.dept, side: side, companyId: side === 'cu' && c ? c.companyId : '', last: 0 };
    made.push(p); add.push(p);
  });
  if (!add.length) return;
  ui.pPick = '';
  change(function () {
    made.forEach(function (p) { put('people', p); });
    fixed.forEach(function (f) { f[0].dept = f[1]; touch('people', f[0]); });
    add.forEach(function (p) { p.last = now(); touch('people', p); });
    setPids(it, pidsOf(it).concat(add.map(function (p) { return p.id; })));
  }, '담당자: ' + add.map(personLabel).join(', '));
};
ACT.howSet = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')], v = el.getAttribute('data-v'); if (!it) return;
  ui.howPick = '';
  change(function () { if (v) it.how = v; else delete it.how; touch('items', it); }, v ? '방식: ' + howName(v) : '방식을 뺐어');
};
/* 더보기 › 사람 목록: 이름 · 부서를 한 번에 고침 (고치면 모든 줄에 같이 바뀜) */
ACT.people = function () { closeFloat(); ui.modal = { type: 'people' }; render(); };
function peopleDlgHtml() {
  var ps = Object.keys(IX.person).map(function (k) { return IX.person[k]; });
  var grp = [{ k: 'in', t: '우리 회사' }].concat(companies().map(function (co) { return { k: co.id, t: co.name }; }));
  var body = grp.map(function (g) {
    var xs = ps.filter(function (p) { return g.k === 'in' ? p.side === 'in' : p.side === 'cu' && p.companyId === g.k; }).sort(function (a, b) { return a.name.localeCompare(b.name); });
    if (!xs.length) return '';
    return '<div class="pgrp"><div class="sh">' + esc(g.t) + '</div>' + xs.map(function (p) {
      var n = doc.items.filter(function (it) { return !it.del && pidsOf(it).indexOf(p.id) >= 0; }).length;
      return '<div class="pedit"><input class="inp" data-c="pName" data-p="' + p.id + '" value="' + esc(p.name) + '" aria-label="이름"><input class="inp" data-c="pDept" data-p="' + p.id + '" value="' + esc(p.dept || '') + '" placeholder="부서" aria-label="부서"><span class="mut">줄 ' + n + '</span><button type="button" class="btn sm" data-a="pDel" data-p="' + p.id + '" aria-label="삭제하기">삭제하기</button></div>';
    }).join('') + '</div>';
  }).join('');
  return dlg('사람 목록', body || '', '<span class="sp"></span><button class="btn pri" data-a="closeModal">닫기</button>');
}
CHG.pName = function (el) { var p = IX.person[el.getAttribute('data-p')], v = keepLine(el.value); if (!p || !v || v === p.name) return; change(function () { p.name = v; touch('people', p); }, '이름을 바꿨어'); };
CHG.pDept = function (el) { var p = IX.person[el.getAttribute('data-p')], v = keepLine(el.value); if (!p || v === (p.dept || '')) return; change(function () { p.dept = v; touch('people', p); }, '부서를 바꿨어'); };
/* 사람 지우기: 사람 목록 창 · 담당자 고르는 칸의 ✕ 둘 다. 묻지 않음 (Ctrl+Z). 고르는 칸은 열린 채 */
ACT.pDel = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var p = IX.person[el.getAttribute('data-p')]; if (!p) return;
  if (ui.pPick) ui.focus = 'pq';
  change(function () { p.del = 1; touch('people', p); doc.items.forEach(function (it) { if (pidsOf(it).indexOf(p.id) >= 0 || it.pid === p.id) setPids(it, pidsOf(it).filter(function (x) { return x !== p.id; })); }); }, '지웠어: ' + p.name + ' (Ctrl+Z로 되돌리기)');
};
/* 안 정한 '방식' · '담당자'는 줄에 올렸을 때 뜨는 단추 자리에 (평소엔 자리도 안 차지함) */
/* 꼬리 단추 = 그림(좁은 줄) + 글(넓은 줄). 어느 쪽을 보일지는 줄 폭이 정함(app.css @container) — 자리 · 크기는 마우스와 상관없이 고정 */
var TI = {
  who: '<i class="ti" aria-hidden="true"><svg viewBox="0 0 16 16"><circle cx="8" cy="5.4" r="2.6"/><path d="M2.8 13.6c.9-2.5 2.8-3.7 5.2-3.7s4.3 1.2 5.2 3.7"/></svg></i>',
  how: '<i class="ti" aria-hidden="true"><svg viewBox="0 0 16 16"><rect x="2.3" y="3.8" width="11.4" height="8.6" rx="1.6"/><path d="M2.8 4.6 8 8.6l5.2-4"/></svg></i>',
  same: '<i class="ti" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M2.6 4.2h10.8"/><path d="M2.6 11h4.6"/><path d="M11.2 8.4v5.2M8.6 11h5.2"/></svg></i>',
  sub: '<i class="ti" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 2.8v4.6c0 1.2.9 2.1 2.1 2.1H10"/><path d="M8 7.3l2.2 2.2L8 11.7"/><path d="M12.6 2.6v4M10.6 4.6h4"/></svg></i>',
  l: '<i class="ti" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M13 8H3m4-4L3 8l4 4"/></svg></i>',
  r: '<i class="ti" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4"/></svg></i>',
  cal: '<i class="ti" aria-hidden="true"><svg viewBox="0 0 16 16"><rect x="2.5" y="3.5" width="11" height="10" rx="1.6"/><path d="M2.5 6.6h11M5.5 2v3M10.5 2v3"/></svg></i>',
  link: '<i class="ti" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M6.6 9.4l2.8-2.8"/><path d="M7.4 4.6l1.2-1.2a2.6 2.6 0 013.7 3.7l-1.2 1.2"/><path d="M8.6 11.4l-1.2 1.2a2.6 2.6 0 01-3.7-3.7l1.2-1.2"/></svg></i>'
};
/* 수주: 줄에 올리면 뜨는 "연결하기"(사용자 12/17 "연결 버튼 어딨냐 · 직접 잇게"). 누르고 → 이을 줄을 누르면 화살표(원래 앱 linkStart · linkClick 그대로) */
function sjLinkBtn(it) { return '<button type="button" class="lwait sjlk hov" data-a="linkStart" data-id="' + it.id + '" title="연결하기: 누른 다음 이을 줄을 눌러 (이 줄 → 그 줄 화살표 · 이어진 줄을 다시 누르면 끊김 · Esc 취소)" aria-label="연결하기">' + tlab('link', '연결하기') + '</button>'; }
function tlab(ic, t) { return TI[ic] + '<span class="tt">' + t + '</span>'; }
function pwQa(it) {
  return '<button type="button" class="who" data-a="pPick" data-id="' + it.id + '" title="담당자 (여러 명 가능)" aria-label="담당자">' + tlab('who', '+ 담당자') + '</button>' +
    (it.how ? '' : '<button type="button" class="how" data-a="howPick" data-id="' + it.id + '" title="방식: 메일 · 품의 · 전화 · 회의" aria-label="방식">' + tlab('how', '+ 방식') + '</button>');
}

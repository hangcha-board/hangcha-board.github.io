/* ───────── 신규 수주: 프로젝트 표 (12/17, 사용자가 쓰던 엑셀을 대체 · SJ에서만) ─────────
 * 1행 = 1프로젝트 = 목록의 맨 끝 칸(항차가 있으면 항차마다, 없으면 PO 하나). 업체 = 고객사.
 * 칸: 프로젝트 | 제품 | 고정 정보(메인 장비 · 공정 · 모델 · 수량 · 장소 · 담당자) | 목표 | 단계 · 상황 · 다음 할 일 · 기한 · 출하 | 지금 상태 | 지난달 … (월별 칸은 이력에서 자동)
 * 자료(더하기만): PO · 항차 줄에 pjProd · pjTool · pjProc · pjItem · pjPlace · pjPpl · pjGoal · pjNext · pjDue · pjShip · pjHl, 단계는 원래 있던 stage.
 * 이력 = 새 모음 doc.hist { id, u, c, caseId, at('YYYY-MM-DD' | 'YYYY-MM'), tx, ty } — 하나씩, 날짜 · 내용 · 종류. 월별 보기는 at으로 묶어서 그림.
 * 조작은 판과 같은 엑셀 칸 규칙: 누르면 쓰기, Enter = 저장하고 아래 칸, Shift/Alt+Enter = 칸 안 줄바꿈, 방향키 = 칸 이동, F2 · Enter · 글자 = 쓰기, Delete = 칸 비우기, Esc = 취소 */
if (SJ) {
  COLLS.push('hist');
  var emptyDoc0 = emptyDoc; emptyDoc = function () { var d = emptyDoc0(); d.hist = []; return d; };
  if (!doc.hist) doc.hist = [];
  var reindex0 = reindex; reindex = function () { if (!doc.hist) doc.hist = []; reindex0(); pjIndex(); };
  /* 표는 가로로도 넓어서 다시 그릴 때 가로 스크롤 자리도 되살림 */
  var render0 = render; render = function () { var w = document.querySelector('.pjwrap'), sl = w ? w.scrollLeft : 0, st = w ? w.scrollTop : 0; render0(); var w2 = document.querySelector('.pjwrap'); if (w2 && w) { w2.scrollLeft = sl; w2.scrollTop = st; } pjAfter(); };
}
ui.pj = { cur: null, ed: null, pick: null, q: '', hl: '', ty: '' };
(function () { var s = SJ && lsGet('hc_pjui', null); ui.pj.view = s && s.view === 'log' ? 'log' : 'grid'; ui.pj.fix = !!(s && s.fix); })();
function pjSaveUi() { lsSet('hc_pjui', { view: ui.pj.view, fix: ui.pj.fix }); }

/* ── 자료 ── */
var PJ_TY = [['ship', '출하'], ['setup', '셋업'], ['eval', '평가'], ['meet', '미팅'], ['issue', '이슈'], ['contact', '연락'], ['quote', '견적'], ['po', 'P\u004f'], ['etc', '기타']];
var PJ_HL = [['bad', '문제'], ['stop', '멈춤'], ['ok', '잘 진행 중']];
function pjTyName(v) { for (var i = 0; i < PJ_TY.length; i++) if (PJ_TY[i][0] === v) return PJ_TY[i][1]; return '기타'; }
function pjHlName(v) { for (var i = 0; i < PJ_HL.length; i++) if (PJ_HL[i][0] === v) return PJ_HL[i][1]; return ''; }
function pjIndex() {
  var H = {};
  (doc.hist || []).forEach(function (r) { if (!r.del && IX.cs[r.caseId]) (H[r.caseId] = H[r.caseId] || []).push(r); });
  Object.keys(H).forEach(function (k) { H[k].sort(pjCmp); });
  IX.hb = H;
}
function pjCmp(a, b) { var x = pjAtKey(b.at), y = pjAtKey(a.at); return x < y ? -1 : x > y ? 1 : (b.c || 0) - (a.c || 0); }   // 최근이 위
function pjAtKey(at) { return at ? (at.length === 7 ? at + '-00' : at) : '0000'; }
function pjHist(c) { return (IX.hb && IX.hb[c.id]) || []; }
/* 행 = 끝 칸 (항차가 있는 PO는 행이 아니라 항차들이 행) */
function pjLeaf(c) { return isLot(c) || !lotsOfOrder(c).some(function (l) { return !l.closed; }); }
function pjScope() {
  var cos = companies(), full = !!(ui.co && IX.company[ui.co]), list = full ? [IX.company[ui.co]] : cos;
  return list.map(function (co) {
    var cs = casesOf(co.id, false);
    if (full && ui.only) cs = cs.filter(function (c) { for (var x = c; x; x = parentOf(x)) if (x.id === ui.only) return true; return false; });
    return { co: co, rows: cs.filter(pjLeaf) };
  });
}
function pjProd(c) { var v = (c.pjProd || '').trim(); if (v) return { v: v, auto: false }; var p = parentOf(c); return { v: p ? p.name : '', auto: !!p }; }

/* ── 날짜: 섞인 표기 모두 (12/10 · 26/7/9 · 2026-05 · '27년 1/9 · 8월 20일 · 2026.5.3 · 12월) ──
 * mode 'past' = 이력(연도가 없으면 오늘 + 45일 안에서 가장 가까운 지난 날) · 'due' = 기한(오늘 90일 전부터 앞으로) */
function pjYear(m, d, mode, ref) {
  var y = new Date(ref).getFullYear(), best = null;
  [y + 1, y, y - 1].forEach(function (yy) {
    var t = new Date(yy, m - 1, d || 1).getTime();
    if (mode === 'due') { if (best == null && t >= ref - 90 * DAY && t <= ref + 275 * DAY) best = yy; }
    else if (best == null && t <= ref + 45 * DAY) best = yy;
  });
  return best == null ? y : best;
}
function pjParse(v, mode, ref) {
  ref = ref || now();
  var s = String(v || '').trim().replace(/[’‘`]/g, "'").replace(/^\((.*)\)$/, '$1').trim(); if (!s) return '';
  s = s.replace(/^'/, '').replace(/(\d+)\s*년\s*/, '$1/').replace(/(\d+)\s*월\s*(\d+)\s*일?/, '$1/$2').replace(/(\d+)\s*월$/, '$1월').replace(/\s+/g, '').replace(/\.$/, '');
  var ok = function (y, m, d) { if (m < 1 || m > 12) return null; if (d == null) return y + '-' + p2(m); var t = new Date(y, m - 1, d); return t.getMonth() === m - 1 && t.getDate() === d ? y + '-' + p2(m) + '-' + p2(d) : null; };
  var Y = function (n) { return n.length === 2 ? 2000 + +n : +n; }, x;
  if ((x = /^(\d{4}|\d{2})[-./](\d{1,2})[-./](\d{1,2})$/.exec(s))) return ok(Y(x[1]), +x[2], +x[3]);
  if ((x = /^(\d{4})[-./](\d{1,2})$/.exec(s))) return ok(+x[1], +x[2]);
  if ((x = /^(\d{2})[-./](\d{1,2})$/.exec(s)) && +x[1] > 12) return ok(Y(x[1]), +x[2]);
  if ((x = /^(\d{1,2})[-./](\d{1,2})$/.exec(s))) return ok(pjYear(+x[1], +x[2], mode, ref), +x[1], +x[2]);
  if ((x = /^(\d{4}|\d{2})\/(\d{1,2})월$/.exec(s))) return ok(Y(x[1]), +x[2]);
  if ((x = /^(\d{1,2})월$/.exec(s))) return ok(pjYear(+x[1], 0, mode, ref), +x[1]);
  return null;
}
/* 이력 한 줄 글에서 날짜 떼기: 끝의 "(8/20)" 또는 앞의 "8/20 " · "'27년 1/9 " · "2026-05 " */
var PJ_DT = "'?\\d{2,4}\\s*년\\s*\\d{1,2}(?:\\s*월(?:\\s*\\d{1,2}\\s*일)?|[/.]\\d{1,2})?|\\d{1,2}\\s*월(?:\\s*\\d{1,2}\\s*일)?|\\d{2,4}[-./]\\d{1,2}(?:[-./]\\d{1,2})?|\\d{1,2}[/.]\\d{1,2}";
function pjSplit(text, ref) {
  var t = String(text || '').trim(), m, at;
  if ((m = new RegExp('\\s*\\((' + PJ_DT + ')\\)\\s*$').exec(t)) && (at = pjParse(m[1], 'past', ref))) return { at: at, tx: t.slice(0, m.index).trim() };
  if ((m = new RegExp('^\\(?(' + PJ_DT + ')\\)?\\s*[:·\\-]?\\s+').exec(t)) && (at = pjParse(m[1], 'past', ref))) return { at: at, tx: t.slice(m[0].length).trim() };
  return { at: '', tx: t };
}
/* 종류는 글로 짐작(나중에 눌러서 바꿈). 순서 = 이슈가 먼저(출하 지연 = 이슈) */
var PJ_GUESS = [['issue', /이슈|문제|불량|고장|반품|클레임|지연|보류|취소|무응답|회신 ?없|불만|화남|에러|알람/i], ['po', /\bP[O]\b|발주|수주/], ['quote', /견적|RFQ|사양서|스펙|spec|quot/i], ['ship', /출하|선적|입항|도착|배송|통관|ship/i],
  ['setup', /셋업|설치|set ?up|turn-?on|가동|시운전/i], ['eval', /평가|데모|demo|테스트|시험|eval|양산 ?판정/i], ['meet', /미팅|회의|방문|meeting|콜|call|화상/i], ['contact', /회신|연락|담당자|메일|답장|응답|문의/i]];
function pjGuess(t) { for (var i = 0; i < PJ_GUESS.length; i++) if (PJ_GUESS[i][1].test(t || '')) return PJ_GUESS[i][0]; return 'etc'; }
function pjAtText(at, short) { var r = parseRdd(at); if (!r) return ''; if (r.month) return r.m + '월'; var d = new Date(r.t); return short ? String(d.getDate()) : (d.getMonth() + 1) + '/' + d.getDate(); }
function pjYm(t) { var d = new Date(t); return d.getFullYear() + '-' + p2(d.getMonth() + 1); }
function pjYmAdd(ym, n) { var y = +ym.slice(0, 4), m = +ym.slice(5, 7) - 1 + n; return pjYm(new Date(y, m, 1).getTime()); }

/* ── 상황: 문제 · 멈춤 · 잘 진행 중. 사람이 고르면 그 값, 아니면 자동 (이유는 마우스 올리면) ── */
function pjNowLines(c) {
  var out = [];
  sjTops(c.id).forEach(function (x) {
    if (x.ended) return;
    if (sjIsHead(x)) { var s = sjState(x); if (s.st === 'now') out = out.concat(s.now); }
    else if (sjRole(x) === 'loose' && !sjDone(x)) out.push(x);
  });
  return out;
}
function pjBlocked(c) { return sjTops(c.id).some(function (x) { return !x.ended && sjIsHead(x) && sjState(x).st === 'blk'; }); }
function pjDueT(c) { var r = parseRdd(c.pjDue || ''); return r ? r.t : 0; }
function pjLastT(c) { var h = pjHist(c)[0], r = h && parseRdd(h.at); return Math.max(c.c || 0, r ? r.t : 0, h ? h.c || 0 : 0); }
function pjHealth(c) {
  if (c.pjHl && pjHlName(c.pjHl)) return { v: c.pjHl, auto: false, why: '직접 고름' };
  if (sjStageKey(c.stage) === 'hold') return { v: 'stop', auto: true, why: '단계가 반품 · 보류' };
  var due = pjDueT(c); if (due && dayDiff(due, now()) < 0) return { v: 'bad', auto: true, why: '기한 지남' };
  if (pjBlocked(c)) return { v: 'bad', auto: true, why: '판에 막힌 이슈가 있음' };
  if (urgOfCase(c).eff === 'r') return { v: 'bad', auto: true, why: '빨강(급함) 표시가 있음' };
  if (now() - pjLastT(c) > 30 * DAY) return { v: 'stop', auto: true, why: '30일 넘게 새 기록 없음' };
  return { v: 'ok', auto: true, why: '기한 안 넘음 · 막힌 것 없음 · 최근 기록 있음' };
}

/* ── 칸 ── */
var PJ_FIX = [['tool', '메인 장비', 'pjTool'], ['proc', '공정', 'pjProc'], ['item', '모델 · 수량', 'pjItem'], ['place', '장소', 'pjPlace'], ['ppl', '담당자', 'pjPpl']];
var PJ_TXT = { name: 'name', prod: 'pjProd', tool: 'pjTool', proc: 'pjProc', item: 'pjItem', place: 'pjPlace', ppl: 'pjPpl', goal: 'pjGoal', next: 'pjNext', due: 'pjDue', ship: 'pjShip' };
var PJ_LAB = { name: '프로젝트', prod: '제품', info: '장비 · 공정 · 모델 · 장소 · 담당자', goal: '목표', stage: '단계', hl: '상황', next: '다음 할 일', due: '기한', ship: '출하', now: '지금 상태' };
PJ_FIX.forEach(function (f) { PJ_LAB[f[0]] = f[1]; });
function pjMonths(G) {
  var cur = pjYm(now()), old = cur;
  G.forEach(function (g) { g.rows.forEach(function (c) { pjHist(c).forEach(function (h) { var k = (h.at || '').slice(0, 7); if (k && k < old) old = k; }); }); });
  var out = [], ym = pjYmAdd(cur, -1);
  for (var i = 0; i < 12 && (i < 3 || ym >= old); i++) { out.push(ym); ym = pjYmAdd(ym, -1); }
  return out;
}
function pjCols(G) {
  var k = ['name', 'prod'].concat(ui.pj.fix ? PJ_FIX.map(function (f) { return f[0]; }) : ['info']).concat(['goal', 'stage', 'hl', 'next', 'due', 'ship', 'now']);
  return k.concat(pjMonths(G).map(function (m) { return 'm:' + m; }));
}
function pjColLab(k) { if (k.indexOf('m:') === 0) { var y = +k.slice(2, 6), m = +k.slice(7, 9); return m + '월' + (y !== new Date(now()).getFullYear() ? ' <small>' + String(y).slice(2) + '년</small>' : ''); } return PJ_LAB[k]; }
function pjIsHist(k) { return k === 'now' || k.indexOf('m:') === 0; }
function pjHistIn(c, k) {
  var cur = pjYm(now());
  return pjHist(c).filter(function (h) { var m = (h.at || pjYm(h.c || now())).slice(0, 7); return k === 'now' ? m >= cur : m === k.slice(2); });
}

/* ── 찾기 · 거르기 ── */
function pjMatchText(c) { var a = [c.name, pjProd(c).v, c.pjGoal, c.pjNext, c.pjShip, sjStageName(c.stage)]; PJ_FIX.forEach(function (f) { a.push(c[f[2]]); }); pjHist(c).forEach(function (h) { a.push(h.tx); }); return a.join('\n').toLowerCase(); }
function pjQ() { return (ui.pj.q || '').trim().toLowerCase(); }
function pjFiltered(G) {
  var q = pjQ(), hl = ui.pj.hl;
  return G.map(function (g) {
    var cn = g.co.name.toLowerCase();
    return { co: g.co, all: g.rows, rows: g.rows.filter(function (c) { return (!hl || pjHealth(c).v === hl) && (!q || cn.indexOf(q) >= 0 || pjMatchText(c).indexOf(q) >= 0); }) };
  });
}
function pjMark(t) { var q = pjQ(), s = esc(t); if (!q) return s; var i = String(t).toLowerCase().indexOf(q); if (i < 0) return s; return esc(String(t).slice(0, i)) + '<mark>' + esc(String(t).slice(i, i + q.length)) + '</mark>' + esc(String(t).slice(i + q.length)); }
function pjNl(t) { return pjMark(t).replace(/\n/g, '<br>'); }

/* ── 그리기 ── */
function pjHtml() {
  var G0 = pjScope(), G = pjFiltered(G0), N = { bad: 0, stop: 0, ok: 0 }, tot = 0;
  G0.forEach(function (g) { g.rows.forEach(function (c) { N[pjHealth(c).v]++; tot++; }); });
  var bar = '<div class="pjbar">' + PJ_HL.map(function (h) { return '<button type="button" class="pjsum s-' + h[0] + '" data-a="pjHl" data-v="' + h[0] + '" aria-pressed="' + (ui.pj.hl === h[0]) + '"><i></i>' + h[1] + '<b>' + N[h[0]] + '</b></button>'; }).join('') +
    '<span class="pjtot">프로젝트 ' + tot + '</span>' +
    '<span class="pjsp"></span><label class="pjfind">' + svgIco('<circle cx="7" cy="7" r="4.5"></circle><path d="M10.5 10.5 14 14"></path>', 14) + '<input type="search" class="pjq" data-fk="pjq" data-i="pjFind" value="' + esc(ui.pj.q) + '" placeholder="찾기 (이력 글까지)" aria-label="찾기"></label>' +
    '<span class="sjtabs pjv" role="tablist"><button type="button" role="tab" class="pjvt" data-a="pjView" data-v="grid" aria-selected="' + (ui.pj.view !== 'log') + '">프로젝트별</button><button type="button" role="tab" class="pjvt" data-a="pjView" data-v="log" aria-selected="' + (ui.pj.view === 'log') + '">이력 시간순</button></span></div>';
  if (!tot) return bar + '<div class="pj0"><strong>아직 프로젝트가 없어.</strong><span class="mut">업체 이름 줄의 입력칸에 프로젝트 이름을 쓰고 Enter.</span></div>' + pjGroupsEmpty(G0);
  if (ui.pj.view === 'log') return bar + pjLogHtml(G);
  if (sjLay() === 'ph') return bar + pjCardsHtml(G);
  var cols = pjCols(G), colg = cols.map(function (k) { return '<col class="w-' + (k.indexOf('m:') === 0 ? 'm' : k) + '">'; }).join('');
  var nFix = ui.pj.fix ? PJ_FIX.length : 1, nM = cols.length - (8 + nFix);
  var g1 = '<tr class="pjg"><th class="pjstk" colspan="2"></th><th colspan="' + nFix + '"><button type="button" class="pjfx" data-a="pjFix" aria-expanded="' + ui.pj.fix + '" title="고정 정보 칸을 ' + (ui.pj.fix ? '하나로 접기' : '펼치기') + '">고정 정보 <i class="cv" aria-hidden="true"></i></button></th><th></th><th colspan="5">현재 상태</th><th colspan="' + (nM + 1) + '">이력 <small>지난 달은 월별로 자동</small></th></tr>';
  var hd = '<tr class="pjh0">' + cols.map(function (k) { return '<th class="h-' + (k.indexOf('m:') === 0 ? 'm' : k) + (k === 'name' ? ' pjstk' : '') + '">' + pjColLab(k) + '</th>'; }).join('') + '</tr>';
  var body = '';
  G.forEach(function (g) {
    var hid = g.all.length - g.rows.length;
    body += '<tr class="pjco" data-co="' + g.co.id + '"><th class="pjstk" colspan="2"><span class="pjcon">' + esc(g.co.name) + '</span><span class="pjcn">' + g.rows.length + (hid ? ' / ' + g.all.length : '') + '</span></th><td colspan="' + (cols.length - 2) + '"></td></tr>';
    g.rows.forEach(function (c) { body += pjRowHtml(c, cols); });
    if (!pjQ() && !ui.pj.hl) body += '<tr class="pjadd"><td class="pjstk" colspan="2"><textarea rows="1" class="pjnew autoh" data-fk="pjn-' + g.co.id + '" data-co="' + g.co.id + '" data-e="pjNew" placeholder="+ 프로젝트 (이름 쓰고 Enter)" aria-label="' + esc(g.co.name) + '에 새 프로젝트" spellcheck="false"></textarea></td><td colspan="' + (cols.length - 2) + '"></td></tr>';
  });
  return bar + '<div class="pjwrap" data-sc="pj"><table class="pjt"><colgroup>' + colg + '</colgroup><thead>' + g1 + hd + '</thead><tbody>' + body + '</tbody></table></div>';
}
function pjGroupsEmpty(G) { return G.map(function (g) { return '<div class="pjaddw"><b>' + esc(g.co.name) + '</b><textarea rows="1" class="pjnew autoh" data-fk="pjn-' + g.co.id + '" data-co="' + g.co.id + '" data-e="pjNew" placeholder="+ 프로젝트 (이름 쓰고 Enter)" aria-label="새 프로젝트"></textarea></div>'; }).join(''); }
function pjRowHtml(c, cols) {
  var hl = pjHealth(c);
  return '<tr class="pjr hl-' + hl.v + '" data-id="' + c.id + '">' + cols.map(function (k) { return pjCellHtml(c, k); }).join('') + '</tr>';
}
function pjSel(c, k) { return ui.pj.cur && ui.pj.cur.r === c.id && ui.pj.cur.k === k; }
function pjEd(c, k) { return ui.pj.ed && ui.pj.ed.r === c.id && ui.pj.ed.k === k ? ui.pj.ed : null; }
function pjTa(c, k, val, ph, h) { return '<textarea rows="1" class="pjin autoh" data-fk="pjed" data-r="' + c.id + '" data-k="' + k + '"' + (h ? ' data-h="' + h + '"' : '') + ' data-e="pjSave" data-nl="1" placeholder="' + esc(ph || '') + '" aria-label="' + esc(PJ_LAB[k] || '이력') + '" spellcheck="false">' + esc(val || '') + '</textarea>'; }
function pjCellHtml(c, k, lab) {
  var cls = 'pjc c-' + (k.indexOf('m:') === 0 ? 'm' : k) + (k === 'name' ? ' pjstk' : '') + (pjSel(c, k) ? ' pjsel' : ''), E = pjEd(c, k), inner = '';
  if (pjIsHist(k)) inner = pjHistCell(c, k, E);
  else if (k === 'stage' || k === 'hl') inner = pjPickCell(c, k);
  else if (k === 'info') inner = pjInfoCell(c);
  else if (E) inner = pjTa(c, k, k === 'due' ? pjDueEditText(c) : c[PJ_TXT[k]], k === 'due' ? '예: 1/9' : k === 'next' ? '다음 할 일' : '');
  else inner = pjTextCell(c, k);
  if (E) cls += ' pjed';
  return '<td class="' + cls + '" data-a="pjCell" data-r="' + c.id + '" data-k="' + k + '"' + (lab ? ' data-l="' + esc(lab) + '"' : '') + '>' + inner + '</td>';
}
function pjTextCell(c, k) {
  var v = c[PJ_TXT[k]] || '';
  if (k === 'name') {
    var nl = pjNowLines(c).length, p = parentOf(c);
    return '<div class="pjnm"><span class="pjv">' + (v ? pjMark(v) : '<span class="pjph">이름</span>') + '</span>' + (p && !(c.pjProd || '').trim() ? '' : '') +
      '<button type="button" class="pjgo" data-a="pjGo" data-id="' + c.id + '" title="판(할 일)에서 이 프로젝트 보기">판' + (nl ? ' <b>' + nl + '</b>' : '') + '</button></div>';
  }
  if (k === 'prod') { var pr = pjProd(c); return pr.v ? '<span class="pjv' + (pr.auto ? ' pjauto' : '') + '">' + pjMark(pr.v) + '</span>' : ''; }
  if (k === 'due') {
    if (!v) return '';
    var t = pjDueT(c); if (!t) return '<span class="pjv">' + esc(v) + '</span>';
    var n = dayDiff(t, now());
    return '<span class="pjv">' + esc(fmtMDW(t)) + '</span><small class="pjdd' + (n < 0 ? ' late' : n <= 3 ? ' soon' : '') + '">' + (n > 0 ? 'D-' + n : n === 0 ? '오늘' : -n + '일 지남') + '</small>';
  }
  if (k === 'next' && !v.trim()) {
    var L = pjNowLines(c); if (!L.length) return '';
    return '<span class="pjv pjauto" title="비워 두면 판에서 지금 할 일을 보여 줘">판: ' + esc(sjRT(L[0])) + (L.length > 1 ? ' 외 ' + (L.length - 1) : '') + '</span>';
  }
  return v ? '<span class="pjv">' + pjNl(v) + '</span>' : '';
}
function pjDueEditText(c) { var v = c.pjDue || ''; return parseRdd(v) ? dateInText(v, now()) : v; }
function pjInfoCell(c) {
  var a = [c.pjTool, c.pjProc].filter(function (x) { return (x || '').trim(); }).join(' · '), b = [c.pjItem, c.pjPlace].filter(function (x) { return (x || '').trim(); }).map(function (x) { return x.replace(/\n/g, ', '); }).join(' · '), p = (c.pjPpl || '').replace(/\n/g, ', ');
  if (!a && !b && !p) return '<span class="pjph">누르면 펼쳐서 쓰기</span>';
  return (a ? '<div class="pji1">' + pjMark(a) + '</div>' : '') + (b ? '<div class="pji2">' + pjMark(b) + '</div>' : '') + (p ? '<div class="pji2">' + pjMark(p) + '</div>' : '');
}
function pjPickCell(c, k) {
  var h = '';
  if (k === 'stage') { var sk = sjStageKey(c.stage), i = -1; SJ_STAGES.forEach(function (s, j) { if (s[0] === sk) i = j; });
    h = i < 0 ? '<span class="pjph">고르기</span>' : '<span class="pjst st-' + sk + '">' + esc(SJ_STAGES[i][1]) + '</span><span class="pjsteps" aria-hidden="true">' + SJ_STAGES.slice(0, 6).map(function (s, j) { return '<i' + (sk !== 'hold' && j <= i ? ' class="on"' : '') + '></i>'; }).join('') + '</span>'; }
  else { var hl = pjHealth(c); h = '<span class="pjhl hl-' + hl.v + (hl.auto ? ' auto' : '') + '" title="' + esc((hl.auto ? '자동: ' : '') + hl.why) + '"><i></i>' + pjHlName(hl.v) + '</span>'; }
  if (ui.pj.pick && ui.pj.pick.r === c.id && ui.pj.pick.k === k) h += pjPickHtml(c, k);
  return h;
}
function pjPickOpts(k) { return k === 'stage' ? SJ_STAGES.concat([['', '비우기']]) : k === 'ty' ? PJ_TY : [['', '자동']].concat(PJ_HL); }
function pjPickHtml(c, k, hid) {
  var P = ui.pj.pick, O = pjPickOpts(k), cur = k === 'stage' ? sjStageKey(c.stage) : k === 'hl' ? c.pjHl || '' : (IX.hm[hid] || {}).ty;
  return '<div class="pjpick" role="listbox" data-stop="1">' + O.map(function (o, j) {
    return '<button type="button" role="option" class="pjo' + (j === P.i ? ' on' : '') + (o[0] === cur ? ' cur' : '') + '" data-a="pjPickSet" data-v="' + o[0] + '"><span class="pjok">' + (j < 9 ? j + 1 : '') + '</span>' +
      (k === 'hl' && o[0] ? '<span class="pjhl hl-' + o[0] + '"><i></i>' + o[1] + '</span>' : k === 'ty' ? '<span class="pjty t-' + o[0] + '">' + o[1] + '</span>' : k === 'hl' ? '<span>자동 <small>' + esc(pjHealthAuto(c)) + '</small></span>' : '<span>' + esc(o[1]) + '</span>') + '</button>';
  }).join('') + '</div>';
}
function pjHealthAuto(c) { var v = c.pjHl; c.pjHl = ''; var h = pjHealth(c); c.pjHl = v; return pjHlName(h.v) + ' · ' + h.why; }
function pjHistCell(c, k, E) {
  var L = pjHistIn(c, k), h = '';
  L.forEach(function (r) {
    if (E && E.h === r.id) { h += '<div class="pjhe">' + pjTa(c, k, (r.at ? pjAtText(r.at) + ' ' : '') + r.tx, '날짜 내용', r.id) + '</div>'; return; }
    var pk = ui.pj.pick && ui.pj.pick.h === r.id;
    h += '<div class="pjhr" data-a="pjHistEd" data-id="' + r.id + '" data-r="' + c.id + '" data-k="' + k + '"><span class="pjd">' + esc(pjAtText(r.at, k !== 'now') || '') + '</span>' +
      '<button type="button" class="pjty t-' + (r.ty || 'etc') + '" data-a="pjTyOpen" data-id="' + r.id + '" title="종류 바꾸기">' + pjTyName(r.ty) + '</button><span class="pjtx">' + pjNl(r.tx) + '</span>' +
      (TOUCH ? '' : '<button type="button" class="pjx" data-a="pjHistDel" data-id="' + r.id + '" title="이 기록 지우기 (Ctrl+Z로 되돌리기)" aria-label="이 기록 지우기">' + ICO.x + '</button>') + (pk ? pjPickHtml(c, 'ty', r.id) : '') + '</div>';
  });
  if (E && E.h === 'new') h += '<div class="pjhe">' + pjTa(c, k, '', k === 'now' ? '새 소식 (날짜 없으면 오늘, 예: PO 발행 확인 (8/20))' : '날짜 내용 (날짜 없으면 이 달)', 'new') + '</div>';
  else if (k === 'now') h += '<div class="pjhadd" data-a="pjHistNew" data-r="' + c.id + '" data-k="' + k + '">새 소식 Enter</div>';
  return h;
}

/* ── 폰: 프로젝트마다 카드 (같은 칸을 위아래로) ── */
function pjCardsHtml(G) {
  var h = '';
  G.forEach(function (g) {
    h += '<h4 class="pjcoh">' + esc(g.co.name) + '<span>' + g.rows.length + '</span></h4>';
    g.rows.forEach(function (c) {
      var hl = pjHealth(c), more = ui.pj.more && ui.pj.more[c.id];
      var row = function (k) { return '<tr><th>' + (k.indexOf('m:') === 0 ? pjColLab(k) : PJ_LAB[k]) + '</th>' + pjCellHtml(c, k) + '</tr>'; };
      var has = function (k) { return more || k === 'stage' || k === 'hl' || k === 'next' || (k === 'prod' ? pjProd(c).v : (c[PJ_TXT[k]] || '').trim()) || pjEd(c, k); };   // 폰: 빈 칸은 '더 보기' 안에
      var ks = ['stage', 'hl', 'next', 'due', 'ship', 'goal', 'prod'].concat(PJ_FIX.map(function (f) { return f[0]; })).filter(has).concat(['now']);
      var ms = pjMonths([{ rows: [c] }]).filter(function (m) { return pjHistIn(c, 'm:' + m).length; });
      if (more) ks = ks.concat(ms.map(function (m) { return 'm:' + m; }));
      h += '<div class="pjcard hl-' + hl.v + '" data-id="' + c.id + '"><table class="pjt pjct"><tbody><tr class="pjcn0"><th>프로젝트</th>' + pjCellHtml(c, 'name') + '</tr>' + ks.map(row).join('') + '</tbody></table>' +
        '<button type="button" class="pjmore" data-a="pjMore" data-id="' + c.id + '">' + (more ? '접기' : '빈 칸' + (ms.length ? ' · 지난 이력 ' + ms.reduce(function (a, m) { return a + pjHistIn(c, 'm:' + m).length; }, 0) : '') + ' 더 보기') + '</button></div>';
    });
    if (!pjQ() && !ui.pj.hl) h += '<div class="pjaddw"><textarea rows="1" class="pjnew autoh" data-fk="pjn-' + g.co.id + '" data-co="' + g.co.id + '" data-e="pjNew" placeholder="+ 프로젝트 (이름 쓰고 Enter)" aria-label="새 프로젝트"></textarea></div>';
  });
  return '<div class="pjcards">' + h + '</div>';
}
ACT.pjMore = function (el, e) { if (e) e.stopPropagation(); var id = el.getAttribute('data-id'); ui.pj.more = ui.pj.more || {}; if (ui.pj.more[id]) delete ui.pj.more[id]; else ui.pj.more[id] = 1; render(); };

/* ── 이력 시간순 (모든 프로젝트의 기록을 날짜순으로 · 종류로 거르기) ── */
function pjLogHtml(G) {
  var all = [];
  G.forEach(function (g) { g.rows.forEach(function (c) { pjHist(c).forEach(function (r) { if (!ui.pj.ty || r.ty === ui.pj.ty) all.push({ r: r, c: c, co: g.co }); }); }); });
  var q = pjQ(); if (q) all = all.filter(function (x) { return (x.r.tx || '').toLowerCase().indexOf(q) >= 0 || (x.c.name || '').toLowerCase().indexOf(q) >= 0 || x.co.name.toLowerCase().indexOf(q) >= 0; });
  all.sort(function (a, b) { return pjCmp(a.r, b.r); });
  var tys = '<div class="pjtys"><button type="button" class="pjtf" data-a="pjTyF" data-v="" aria-pressed="' + !ui.pj.ty + '">전체</button>' + PJ_TY.map(function (t) { return '<button type="button" class="pjtf" data-a="pjTyF" data-v="' + t[0] + '" aria-pressed="' + (ui.pj.ty === t[0]) + '"><span class="pjty t-' + t[0] + '">' + t[1] + '</span></button>'; }).join('') + '</div>';
  if (!all.length) return tys + '<p class="pj0 mut">기록이 없어.</p>';
  var h = '', ym = '';
  all.forEach(function (x) {
    var m = (x.r.at || pjYm(x.r.c || now())).slice(0, 7);
    if (m !== ym) { h += (ym ? '</div>' : '') + '<h4 class="pjlm">' + (+m.slice(0, 4)) + '년 ' + (+m.slice(5, 7)) + '월</h4><div class="pjll">'; ym = m; }
    var p = parentOf(x.c);
    h += '<div class="pjl"><span class="pjd">' + esc(pjAtText(x.r.at) || '') + '</span><span class="pjty t-' + (x.r.ty || 'etc') + '">' + pjTyName(x.r.ty) + '</span>' +
      '<button type="button" class="pjlp" data-a="pjJump" data-id="' + x.c.id + '">' + esc(x.co.name) + ' · ' + (p ? esc(p.name) + ' · ' : '') + esc(x.c.name || '') + '</button><span class="pjtx">' + pjNl(x.r.tx) + '</span></div>';
  });
  return tys + '<div class="pjlog">' + h + '</div></div>';
}

/* ── 누르기 ── */
function pjAfter() {
  if (!SJ || ui.sjf.tab !== 'pj') return;
  var w = document.querySelector('.pjwrap,.pjlog'), z = window.ZM || 1;
  if (w && sjLay() !== 'ph') { var m = document.querySelector('.main.sj'); if (m) m.style.setProperty('--pjtop', Math.round(w.getBoundingClientRect().top / z + 16 + (w.classList.contains('pjlog') ? -40 : 0)) + 'px'); }   // 표 위 머리 높이만큼 빼고 화면 끝까지
  var s = document.querySelector('.pjc.pjsel'), a = document.activeElement;
  if (s && ui.pj.scroll) { ui.pj.scroll = false; s.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
  if (a && a.classList && a.classList.contains('pjin') && ui.pj.caret != null) { try { a.setSelectionRange(ui.pj.caret, ui.pj.caret); } catch (x) {} ui.pj.caret = null; }
}
function pjEditStart(r, k, h, caret) {
  ui.cur = null; ui.pj.pick = null; ui.pj.cur = { r: r, k: k }; ui.pj.ed = { r: r, k: k, h: h || '' }; ui.focus = 'pjed'; ui.pj.caret = caret == null ? null : caret; render();
}
ACT.pjCell = function (el, e) {
  var r = el.getAttribute('data-r'), k = el.getAttribute('data-k'), c = IX.cs[r]; if (!c) return;
  if (e && e.target.closest && e.target.closest('.pjpick')) return;
  if (ui.pj.ed && ui.pj.ed.r === r && ui.pj.ed.k === k) return;
  if (k === 'stage' || k === 'hl') { var was = ui.pj.pick && ui.pj.pick.r === r && ui.pj.pick.k === k; ui.pj.cur = { r: r, k: k }; ui.pj.ed = null; ui.pj.pick = was ? null : pjPickNew(c, k); render(); return; }
  if (k === 'info') { ui.pj.fix = true; pjSaveUi(); ui.pj.cur = { r: r, k: 'tool' }; ui.pj.scroll = true; render(); return; }
  if (pjIsHist(k)) { pjEditStart(r, k, 'new'); return; }
  var tx = el.querySelector('.pjv'), full = k === 'due' ? pjDueEditText(c) : c[PJ_TXT[k]] || '';
  pjEditStart(r, k, '', tx && !tx.classList.contains('pjauto') && typeof clickCaret === 'function' ? clickCaret(e, tx, full) : null);
};
function pjPickNew(c, k, hid) { var O = pjPickOpts(k), v = k === 'stage' ? sjStageKey(c.stage) : k === 'hl' ? c.pjHl || '' : (IX.hm[hid] || {}).ty || 'etc', i = 0; O.forEach(function (o, j) { if (o[0] === v) i = j; }); return { r: c.id, k: k, i: i, h: hid || '' }; }
ACT.pjHistEd = function (el, e) {
  if (e && e.target.closest && e.target.closest('.pjpick,.pjty,.pjx')) return;
  if (e) e.stopPropagation();
  var id = el.getAttribute('data-id'), x = IX.hm[id]; if (!x) return;
  var tx = el.querySelector('.pjtx'), pre = x.at ? pjAtText(x.at) + ' ' : '', cc = tx && typeof clickCaret === 'function' ? clickCaret(e, tx, x.tx) : null;
  pjEditStart(el.getAttribute('data-r'), el.getAttribute('data-k'), id, cc == null ? null : cc + pre.length);
};
ACT.pjHistNew = function (el, e) { if (e) e.stopPropagation(); pjEditStart(el.getAttribute('data-r'), el.getAttribute('data-k'), 'new'); };
ACT.pjTyOpen = function (el, e) {
  if (e) e.stopPropagation();
  var x = IX.hm[el.getAttribute('data-id')]; if (!x) return; var c = IX.cs[x.caseId]; if (!c) return;
  var was = ui.pj.pick && ui.pj.pick.h === x.id; ui.pj.ed = null; ui.pj.pick = was ? null : pjPickNew(c, 'ty', x.id); render();
};
ACT.pjPickSet = function (el, e) { if (e) e.stopPropagation(); pjPickApply(el.getAttribute('data-v')); };
function pjPickApply(v) {
  var P = ui.pj.pick; ui.pj.pick = null; if (!P) { render(); return; }
  var c = IX.cs[P.r]; if (!c) { render(); return; }
  if (P.k === 'ty') { var x = IX.hm[P.h]; if (!x || x.ty === v) { render(); return; } change(function () { x.ty = v; touch('hist', x); }); return; }
  var f = P.k === 'stage' ? 'stage' : 'pjHl', old = P.k === 'stage' ? sjStageKey(c.stage) : c.pjHl || '';
  if (old === v) { render(); return; }
  change(function () { c[f] = v; touch('cases', c); });
}
ACT.pjHistDel = function (el, e) { if (e) e.stopPropagation(); var x = IX.hm[el.getAttribute('data-id')]; if (!x) return; ui.pj.ed = null; change(function () { x.del = 1; touch('hist', x); }, '기록을 지웠어 (Ctrl+Z로 되돌리기)'); };
ACT.pjHl = function (el, e) { if (e) e.stopPropagation(); var v = el.getAttribute('data-v'); ui.pj.hl = ui.pj.hl === v ? '' : v; ui.pj.cur = null; render(); };
ACT.pjView = function (el, e) { if (e) e.stopPropagation(); ui.pj.view = el.getAttribute('data-v') === 'log' ? 'log' : 'grid'; ui.pj.ed = null; ui.pj.pick = null; pjSaveUi(); render(); };
ACT.pjFix = function (el, e) { if (e) e.stopPropagation(); ui.pj.fix = !ui.pj.fix; if (ui.pj.cur && (ui.pj.cur.k === 'info' || PJ_FIX.some(function (f) { return f[0] === ui.pj.cur.k; }))) ui.pj.cur.k = ui.pj.fix ? 'tool' : 'info'; pjSaveUi(); render(); };
ACT.pjTyF = function (el, e) { if (e) e.stopPropagation(); ui.pj.ty = el.getAttribute('data-v') || ''; render(); };
ACT.pjFind = function (el) { ui.pj.q = el.value; ui.pj.cur = null; ui.focus = 'pjq'; render(); };
ACT.pjJump = function (el, e) { if (e) e.stopPropagation(); var id = el.getAttribute('data-id'); ui.pj.view = 'grid'; pjSaveUi(); ui.pj.cur = { r: id, k: 'now' }; ui.pj.scroll = true; render(); };
/* 판으로: 그 업체 · 그 PO만 보이게 */
ACT.pjGo = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')]; if (!c) return;
  ui.co = c.companyId; ui.only = (parentOf(c) || c).id; ui.sjf.tab = 'board'; ui.pj.ed = null; ui.pj.pick = null; sjSaveUi(); selectCase(c.id, false, true);
};

/* ── 저장 ── */
function pjNextRow(r, d) {
  var rows = [].map.call(document.querySelectorAll('.pjt .pjr[data-id], .pjcard[data-id]'), function (x) { return x.getAttribute('data-id'); }), i = rows.indexOf(r);
  return i < 0 ? r : rows[Math.max(0, Math.min(rows.length - 1, i + d))];
}
ENT.pjSave = function (el) {
  var r = el.getAttribute('data-r'), k = el.getAttribute('data-k'), h = el.getAttribute('data-h') || '', c = IX.cs[r], v = lineText(el.value), blur = !!window.__noFocus;
  if (!c) return;
  var mine = !!(ui.pj.ed && ui.pj.ed.r === r && ui.pj.ed.k === k && (ui.pj.ed.h || '') === h);   // 다른 칸을 눌러 넘어간 뒤 저장될 때는 새 칸 상태를 그대로 둠
  if (!mine && !blur) return;
  if (pjIsHist(k)) {
    if (h === 'new') {
      if (!v) { if (mine) ui.pj.ed = null; render(); return; }
      var sp = pjSplit(v), at = sp.at || (k === 'now' ? sjToday() : k.slice(2)), tx = sp.tx || v;
      el.value = '';
      if (mine) { ui.pj.ed = blur ? null : { r: r, k: k, h: 'new' }; ui.focus = blur ? '' : 'pjed'; }
      change(function () { put('hist', { id: uid(), caseId: c.id, at: at, tx: tx, ty: pjGuess(tx), c: now() }); });
      return;
    }
    var x = IX.hm[h]; if (mine) ui.pj.ed = null;
    if (!x || !v) { render(); return; }
    var s2 = pjSplit(v), at2 = s2.at || x.at, tx2 = s2.tx || v;
    if (at2 === x.at && tx2 === x.tx) { render(); return; }
    change(function () { x.at = at2; x.tx = tx2; touch('hist', x); });
    return;
  }
  var f = PJ_TXT[k]; if (!f) return;
  var nv = k === 'name' ? v.replace(/\s+/g, ' ').trim() : v;
  if (k === 'due' && nv) { var dd = parseDateIn(nv, now()) || pjParse(nv, 'due'); if (dd) nv = dd; }
  if (mine) ui.pj.ed = null;
  if (mine && !blur) { ui.pj.cur = { r: pjNextRow(r, 1), k: k }; ui.pj.scroll = true; }
  if (k === 'name' && !nv) { render(); return; }
  if ((c[f] || '') === nv) { render(); return; }
  change(function () { c[f] = nv; touch('cases', c); });
};
/* 빈 칸으로 고치고 밖을 누르면(공통 규칙은 빈 칸을 저장 안 함) 그 칸 비우기 · 새 기록 칸은 그냥 닫힘 */
document.addEventListener('focusout', function (e) {
  var el = e.target; if (!SJ || rendering || !el.classList || !el.classList.contains('pjin') || (el.value || '').trim() || Date.now() - escAt < 300) return;
  setTimeout(function () {
    if (document.activeElement === el || !ui.pj.ed) return;
    var r = el.getAttribute('data-r'), k = el.getAttribute('data-k'), h = el.getAttribute('data-h'), c = IX.cs[r];
    if (ui.pj.ed.r !== r || ui.pj.ed.k !== k) return;
    ui.pj.ed = null;
    if (!c || h || pjIsHist(k) || k === 'name' || !(c[PJ_TXT[k]] || '')) { render(); return; }
    change(function () { c[PJ_TXT[k]] = ''; touch('cases', c); });
  }, 0);
});
ENT.pjNew = function (el) {
  var co = IX.company[el.getAttribute('data-co')], name = (el.value || '').replace(/\s+/g, ' ').trim(); if (!co || !name) return;
  el.value = ''; ui.focus = window.__noFocus ? '' : el.getAttribute('data-fk');
  change(function () { addTopCase(co.id, 'voy', name); });
};
/* 판 자료처럼 이력도 찾기 */
var pjIndex0 = pjIndex; pjIndex = function () { pjIndex0(); IX.hm = {}; (doc.hist || []).forEach(function (r) { if (!r.del) IX.hm[r.id] = r; }); };
if (SJ) document.addEventListener('mousedown', function (e) {
  if (!ui.pj.pick || (e.target.closest && e.target.closest('.pjpick,.pjty,.c-stage,.c-hl'))) return;
  ui.pj.pick = null; render();
}, true);
if (SJ) document.addEventListener('mousedown', function (e) { if (ui.pj.cur && !(e.target.closest && e.target.closest('.pjt,.pjpick'))) { ui.pj.cur = null; var s = document.querySelector('.pjc.pjsel'); if (s) s.classList.remove('pjsel'); } }, true);

/* ── 키보드: 엑셀 칸 ── */
if (SJ) document.addEventListener('keydown', function (e) {
  if (ui.sjf.tab !== 'pj' || ui.modal || ui.menu || e.isComposing || e.keyCode === 229) return;
  var a = document.activeElement, k = e.key;
  if (a && a.classList && a.classList.contains('pjin')) {
    if (k === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); escAt = Date.now(); pendingCommit = null; ui.pj.ed = null; render(); }
    return;
  }
  if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
  var stop = function () { e.preventDefault(); e.stopImmediatePropagation(); };
  var P = ui.pj.pick;
  if (P) {
    var O = pjPickOpts(P.k);
    if (k === 'ArrowDown' || k === 'ArrowUp') { stop(); P.i = (P.i + (k === 'ArrowDown' ? 1 : O.length - 1)) % O.length; render(); return; }
    if (k === 'Enter') { stop(); pjPickApply(O[P.i][0]); return; }
    if (k === 'Escape') { stop(); ui.pj.pick = null; render(); return; }
    if (/^[1-9]$/.test(k) && O[+k - 1]) { stop(); pjPickApply(O[+k - 1][0]); return; }
    if (k === 'Tab') { stop(); return; }
  }
  if (!ui.pj.cur || e.ctrlKey || e.metaKey || e.altKey) return;
  var cur = ui.pj.cur, c = IX.cs[cur.r]; if (!c) { ui.pj.cur = null; return; }
  var AR = { ArrowUp: 1, ArrowDown: 1, ArrowLeft: 1, ArrowRight: 1 };
  if (AR[k]) {
    stop();
    if (k === 'ArrowUp' || k === 'ArrowDown') { cur.r = pjNextRow(cur.r, k === 'ArrowUp' ? -1 : 1); }
    else { var cols = pjCols(pjFiltered(pjScope())), i = cols.indexOf(cur.k); if (i < 0) i = 0; cur.k = cols[Math.max(0, Math.min(cols.length - 1, i + (k === 'ArrowLeft' ? -1 : 1)))]; }
    ui.pj.scroll = true; render(); return;
  }
  if (k === 'Escape') { stop(); ui.pj.cur = null; render(); return; }
  if (k === 'F2' || k === 'Enter') {
    stop(); if (e.repeat) return;
    if (cur.k === 'stage' || cur.k === 'hl') { ui.pj.pick = pjPickNew(c, cur.k); render(); return; }
    if (cur.k === 'info') { ui.pj.fix = true; pjSaveUi(); cur.k = 'tool'; ui.pj.scroll = true; render(); return; }
    pjEditStart(cur.r, cur.k, pjIsHist(cur.k) ? 'new' : ''); return;
  }
  if (k === 'Delete' || k === 'Backspace') {
    stop(); if (e.repeat) return;
    if (cur.k === 'stage' && c.stage) { change(function () { c.stage = ''; touch('cases', c); }); return; }
    if (cur.k === 'hl' && c.pjHl) { change(function () { c.pjHl = ''; touch('cases', c); }); return; }
    var f = PJ_TXT[cur.k]; if (!f || cur.k === 'name' || !(c[f] || '')) return;
    change(function () { c[f] = ''; touch('cases', c); }, '칸을 비웠어 (Ctrl+Z로 되돌리기)'); return;
  }
  if ((cur.k === 'stage' || cur.k === 'hl') && /^[1-9]$/.test(k)) { var O2 = pjPickOpts(cur.k); if (O2[+k - 1]) { stop(); ui.pj.pick = { r: c.id, k: cur.k, i: 0 }; pjPickApply(O2[+k - 1][0]); } return; }
  if (k.length === 1 && !e.repeat && cur.k !== 'stage' && cur.k !== 'hl' && cur.k !== 'info') { e.stopImmediatePropagation(); pjEditStart(cur.r, cur.k, pjIsHist(cur.k) ? 'new' : ''); }   // 글자를 치면 그 칸 쓰기 시작(커서 끝)
}, true);

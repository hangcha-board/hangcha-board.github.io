/* ───────── 도구 ───────── */
var CFG = window.HC_CONFIG || {};
var SJ = CFG.variant === 'suju';   // 신규 수주 관리(../suju/): 같은 틀, 판만 '지금 상황 + 할 일' 두 칸 (연결선 · 선적 칸 없음). 42-suju.js
if (SJ && typeof document !== 'undefined') document.documentElement.classList.add('sj');   // 수주 앱만의 디자인 체계(00-tokens.css html.sj) · 뜨는 것(메뉴 · 창)까지 같은 색
/* 새 디자인(12/22 사용자 "디자인과 레이아웃은 완전히 처음부터 다시 · 컴포넌트는 전부 유지") = 수주 묶음을 한 벌 더(../suju/new/, build.js). 같은 자료 · 같은 기능 · 같은 저장 키,
 * 배치(P\u004f 한 줄 = 색 번호 | 머리 줄 → 요약 한 줄 → 할 일, 정보 표는 펼치면 왼쪽 · 할 일은 오른쪽 — 66-tkp.js rdCalc · rdRowHtml)와 겉모양(css/rd/)만 다름. RD 가 아니면 아래 갈림은 하나도 안 탐 */
var RD = SJ && !!CFG.rd;
if (RD && typeof document !== 'undefined') document.documentElement.classList.add('rd');
var TOUCH = !!(window.matchMedia && matchMedia('(hover: none)').matches);
var DAY = 86400000, HOUR = 3600000, MIN = 60000;
var WD = '일월화수목금토';
function now() { return Date.now(); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function uid() { return now().toString(36) + Math.random().toString(36).slice(2, 8); }
function p2(n) { return (n < 10 ? '0' : '') + n; }
function d0(t) { var d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }
function dayDiff(a, b) { return Math.round((d0(a) - d0(b)) / DAY); }
function endOfDay(t) { var d = new Date(t); d.setHours(23, 59, 59, 0); return d.getTime(); }
function ymd(t) { var d = new Date(t); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
function parseYmd(s) { var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]).getTime() : 0; }
function fmtHM(t) { var d = new Date(t); return p2(d.getHours()) + ':' + p2(d.getMinutes()); }
function fmtMD(t) { var d = new Date(t); return (d.getMonth() + 1) + '/' + d.getDate(); }
function fmtYMD(t) { var d = new Date(t); return d.getFullYear() + '.' + (d.getMonth() + 1) + '.' + d.getDate(); }   // 수주 앱: 날짜는 연도까지 (사용자 12/17)
function fmtMDW(t) { var d = new Date(t); return (d.getMonth() + 1) + '/' + d.getDate() + ' (' + WD[d.getDay()] + ')'; }
function fmtFull(t) { var d = new Date(t); return d.getFullYear() + '.' + (d.getMonth() + 1) + '.' + d.getDate() + ' (' + WD[d.getDay()] + ')'; }
function dayWord(t) { var n = dayDiff(t, now()); return n === 0 ? '오늘' : n === 1 ? '내일' : n === -1 ? '어제' : fmtMDW(t); }
function fmtWhen(t) { return dayWord(t) + ' ' + fmtHM(t); }
function toLocalInput(t) { var d = new Date(t); return ymd(t) + 'T' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
function agoText(ms) {
  if (ms < HOUR) return Math.max(1, Math.floor(ms / MIN)) + '분';
  if (ms < DAY) { var h = Math.floor(ms / HOUR), m = Math.floor((ms % HOUR) / MIN); return h + '시간' + (m && h < 6 ? ' ' + m + '분' : ''); }
  return Math.floor(ms / DAY) + '일';
}
function clone(o) { return JSON.parse(JSON.stringify(o)); }

/* ───────── 자료 구조 ─────────
 * doc = { v, companies[], templates[], cases[], items[], logs[], meta[] }
 * 모든 줄(record)은 id, u(고친 시각), del(지움 표시)을 가져. 기기끼리 합칠 때 줄마다 u가 큰 쪽이 이겨. */
var COLLS = ['companies', 'templates', 'cases', 'items', 'logs', 'notes', 'meta', 'people'];
var KINDS = [
  { k: 'voy', name: 'PO', hint: '스팟 PO. 몇 번에 나눠 보낼지 쓰면 항차마다 따로 줄이 생겨 (항차마다 안건 · 단계 · 기록 따로)', tpl: 'tpl-order' },
  { k: 'past', name: '지난 납품 PO', hint: '이미 납품한 것의 수리 · 부품 · 보증', tpl: '' },
  { k: 'new', name: '신규 업체 준비', hint: '처음 거래하는 곳', tpl: 'tpl-new' },
  { k: 'misc', name: '종합', hint: '어느 PO에도 안 묶이는 일', tpl: '' },
  { k: 'lot', name: '항차', hint: 'PO를 나눠 보내는 한 번', tpl: 'tpl-lot', hide: 1 }
];
if (SJ) KINDS.forEach(function (k) { if (k.k !== 'voy') k.hide = 1; });
function kindName(k) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i].k === k) return KINDS[i].name; return ''; }

function S(no, name, phase, star, note, defs) { return { id: 's' + no, no: String(no), name: name, phase: phase, star: star || '', note: note || '', defs: defs || [] }; }
function defaultTemplates() {
  var A = '팔기 전', B = '주문 받기', C = '보내기', D = '돈 받기', E = '판 다음';
  var all = [
    S(1, '잠재고객 등록', A), S(2, '영업기회', A), S(3, '사양 협의', A), S(4, '제안서', A), S(5, '원가 계산', A), S(6, '견적서 제출', A), S(7, '가격 협상', A),
    S(8, 'PO 접수', B, 'PO 접수'), S(9, '수주검토위원회', B, '', '신규 사양만 · 기존 모델이면 건너뜀'), S(10, 'SO 생성 · 수주보고', B, '수주보고'),
    S(11, '출하 준비', C), S(12, '수출 서류 (CI · P/L)', C), S(13, '선적', C, 'B/L 선적일'), S(14, '도착 · 통관 · 인수', C, 'POD'),
    S(15, '매출 확정', D, '매출 확정'), S(16, '입금 · 반제', D, '입금'),
    S(17, '설치 · 가동', E, 'FAT'), S(18, '수리 · 부품 · 재주문', E)
  ];
  function pick(a, b) { return clone(all.filter(function (s) { return +s.no >= a && +s.no <= b; })); }
  return [
    { id: 'tpl-order', u: 0, name: '주문 받기까지', order: 1, steps: pick(3, 10) },
    { id: 'tpl-lot', u: 0, name: '항차', order: 2, steps: pick(11, 17) },
    { id: 'tpl-voyage', u: 0, name: '장비 납품 전체 (한 줄로)', order: 3, steps: pick(3, 18) },
    { id: 'tpl-po', u: 0, name: '유상 부품 PO', order: 2, steps: pick(6, 16) },
    { id: 'tpl-warranty', u: 0, name: '무상 보증 고장', order: 3, steps: pick(18, 18) },
    { id: 'tpl-new', u: 0, name: '신규 업체 준비', order: 4, steps: pick(1, 2) }
  ];
}
function emptyDoc() {
  return { v: 1, companies: [], templates: defaultTemplates(), cases: [], items: [], logs: [], notes: [], meta: [{ id: 'meta', u: 0, ownDomains: '', lastExport: 0 }], people: [] };
}
function normDoc(d) {
  var o = { v: 1 };
  COLLS.forEach(function (c) { o[c] = Array.isArray(d && d[c]) ? d[c].filter(function (r) { return r && typeof r.id === 'string'; }) : []; });
  var out = mergeDocs(emptyDoc(), o);
  out.templates.forEach(function (t) { if (t.name === '항차 (장비 납품)' || t.name === '주문 (장비 납품)') t.name = '장비 납품 전체 (한 줄로)'; });
  if (SJ) tkMerge(out);
  if (SJ) { var CN = {}; out.companies.forEach(function (x) { CN[x.id] = String(x.name || '').trim().toLowerCase(); });
    var ownFix = function (o, d) { if (!o || typeof o !== 'object' || d > 4) return; Object.keys(o).forEach(function (k) { var v = o[k]; if (typeof v === 'string') { if (v.indexOf('\u0001') >= 0) o[k] = v.replace(/\u0001own/g, '').replace(/\u0001/g, ''); } else if (v && typeof v === 'object') ownFix(v, d + 1); }); };   /* 수주 128: 글 칸에 옮겨 붙어 저장된 "직접 입력" 표시 글(화면엔 "▯own" · "rown"처럼 보임) = 지움. 모델 · Main Tool · Set-up 인원 줄 안까지 */
    out.cases.forEach(function (c) { ownFix(c, 0); });
    (out.meta || []).forEach(function (m) { if (m && m.own) ownFix(m.own, 0); });
    out.cases.forEach(function (c) { sjNameFix(c); Object.keys(c).forEach(function (k) { if (/^pj/.test(k) && c[k] === 'rown') c[k] = ''; });   /* 수주 104: 첫 글자가 사라진 채 저장된 "rown"(직접 입력 칸 바로 치기 버그, 55-pohead.js) = 빈 칸으로(빨간 느낌표 → 다시 적기) */
      if (c.pjEndU && !c.pjEndUMe && CN[c.companyId] && String(c.pjEndU).trim().toLowerCase() === CN[c.companyId]) c.pjEndU = ''; }); }   // 예전에 업체 이름을 End-user 칸에 저절로 넣었던 값은 비움(사용자가 직접 적은 값 = pjEndUMe)
  return out;
}
/* 수주 12/19 밤 사용자: "제목에 날짜는 지우고 P\u004f No.만" · "우측에 대수 있는데 왜 필요해? 지워" → 자동 이름에서 날짜 · n대를 뺌(사람이 붙인 이름은 그대로) */
function sjNameFix(c) {
  var nm = String(c.name || ''), m;
  if (c.pjPo && (m = /^P\u004f (.+?) · \d[\d.\-\/ ]*$/.exec(nm)) && m[1] === String(c.pjPo).trim()) c.name = 'P\u004f ' + m[1];
  else if ((m = /^(\d+\s*차(?: .+?)?) (\d+(?:\.\d+)?)대$/.exec(nm)) && String(c.qty || '').replace(/[^0-9.]/g, '') === m[2]) c.name = m[1];
}
/* 수주 157(12/22 사용자 "TASK 1,2,3,4 쪼개진 거 하나로 합쳐 · 내용들도 합쳐"): 옛 Task1~4 자료를 읽을 때마다 할 일 목록 하나로.
 *  · 맨 윗줄 it.tk('2' · '3' · '4') → 순서 번호 it.sjo 를 칸마다 100만씩 뒤로 밀고 tk 를 지움 = Task1 줄들 → Task2 → 3 → 4, 칸 안 순서는 그대로
 *  · 해결할 문제 pjProb2~4 → pjProb 한 칸에 줄로 이어 붙임(둘 이상이면 앞에 1. 2. 번호)
 *  · c.nowItTk(칸마다 직접 지정한 지금 할 일)는 그대로 두고 nowPins(40-board.js)가 차례로 봄
 * 기록 하나만 보고 정해지는 값이고 u(고친 때)를 안 바꿈 → 어느 기기에서 언제 읽어도 같은 답, 옛 빌드가 쓴 tk 가 다시 들어와도 또 합쳐짐 */
var TK_STEP = 1e6;
function sjoKey(x) { return x.sjo != null ? x.sjo : TK_STEP / 2 + (x.c || 0) / 1e10; }   // 순서 번호 없는 줄 = 그 칸 번호 있는 줄들 뒤, 만든 순서
function tkMerge(d) {
  var by = {}; d.items.forEach(function (x) { by[x.id] = x; });
  d.items.forEach(function (x) {
    if (x.tk == null) return;
    var n = +x.tk, p = x.parent && by[x.parent], sub = p && !p.del && p.caseId === x.caseId;   // 하위 줄은 윗줄을 따라감
    if (n >= 2 && n <= 4 && !sub) x.sjo = sjoKey(x) + (n - 1) * TK_STEP;
    delete x.tk;
  });
  d.cases.forEach(function (c) {
    var K = ['pjProb', 'pjProb2', 'pjProb3', 'pjProb4']; if (!K.slice(1).some(function (k) { return k in c; })) return;
    var A = []; K.forEach(function (k) { var v = String(c[k] || '').trim(); if (v && A.indexOf(v) < 0) A.push(v); });
    var n = 0;
    if (A.length) c.pjProb = A.length < 2 ? A[0] : A.map(function (v) { var m = v.match(/^\d+\. /gm); if (m) { n += m.length; return v; } return (++n) + '. ' + v; }).join('\n');
    K.slice(1).forEach(function (k) { delete c[k]; });
  });
}
/* 줄 단위로 합치기: 같은 id면 u가 큰 쪽. 같으면 a(이 기기) 것. */
function mergeDocs(a, b) {
  var out = { v: 1 };
  COLLS.forEach(function (c) {
    var m = {}, order = [];
    (a[c] || []).forEach(function (r) { m[r.id] = r; order.push(r.id); });
    (b[c] || []).forEach(function (r) {
      if (!m[r.id]) { m[r.id] = r; order.push(r.id); }
      else if ((r.u || 0) > (m[r.id].u || 0)) m[r.id] = r;
    });
    out[c] = order.map(function (id) { return m[id]; });
  });
  return out;
}
function sameDoc(a, b) {
  return COLLS.every(function (c) {
    if ((a[c] || []).length !== (b[c] || []).length) return false;
    var m = {}; (b[c] || []).forEach(function (r) { m[r.id] = r.u || 0; });
    return (a[c] || []).every(function (r) { return m[r.id] === (r.u || 0); });
  });
}
/* a 에만 있거나 a 쪽이 더 새 줄이 있나 = 올릴 것이 남았나(수주 196). 오래된 것은 저쪽이 이미 치운(purge) 것일 수 있어 안 봄 */
function docAhead(a, b) {
  var lim = now() - 60 * DAY;
  return COLLS.some(function (c) { var m = {}; (b[c] || []).forEach(function (r) { m[r.id] = r.u || 0; }); return (a[c] || []).some(function (r) { var u = r.u || 0; return u > lim && !(m[r.id] >= u); }); });
}
/* 지운 지 90일 넘은 줄은 치움 */
function purge(d) {
  var lim = now() - 90 * DAY;
  COLLS.forEach(function (c) { d[c] = d[c].filter(function (r) { return !(r.del && (r.u || 0) < lim); }); });
}

/* ───────── 지금 자료 + 찾기 ───────── */
var doc = emptyDoc();
/* ───────── 빌드 70: 지운 업체 · PO · 항차는 7일 동안 "삭제한 것"에 보관 (사용자: "실수할 수 있으니 접혀 있는 삭제 탭에 7일간만 보관") ─────────
 * 지울 때 del = 1 + delAt(지운 때) + delBy(같이 지워진 묶음의 맨 윗것 id). 되살리기 = 그 묶음 전부의 del을 풂(원래 업체 · 원래 순서 그대로).
 * 줄(안건) · 기록은 건드리지 않음: 윗 PO가 지워지면 안 보이다가 되살리면 그대로 돌아옴.
 * 7일은 목록에 보이는 기간. 자료에서 실제로 빼는 것은 예전처럼 90일 뒤(purge: 다른 기기와 합칠 때 되살아나지 않게) */
var TRASH_DAYS = 7;
/* ───────── 빌드 71: 급한 정도 (사용자: "목록이나 메인 창에서 urgent한 거 표기하게. 빨강 노랑 초록") ─────────
 * 줄 · 항차 · PO · 업체에 urg = 'r'(빨강) | 'y'(노랑) | 'g'(초록) | ''(없음). 기한으로 자동 판정하지 않고 사람이 고름(우클릭 메뉴).
 * 윗단(항차 → PO → 업체)은 own = 자기 표시, eff = 자기 표시와 그 안의 열린 것 중 가장 급한 색. 체크한 줄 · 끝난 줄 · 끝난 PO는 세지 않음.
 * 화면: 꽉 찬 점 = 자기 표시, 테만 있는 점 = 안에 그 색 표시가 있음 */
var URGS = [['r', '빨강', '급함'], ['y', '노랑', '챙길 것'], ['g', '초록', '여유']];
function urgRank(v) { return v === 'r' ? 3 : v === 'y' ? 2 : v === 'g' ? 1 : 0; }
function urgMax(a, b) { return urgRank(b) > urgRank(a) ? b : a; }
function urgOwn(x) { return x && urgRank(x.urg) ? x.urg : ''; }
function urgName(v) { return v === 'r' ? '빨강' : v === 'y' ? '노랑' : v === 'g' ? '초록' : '없음'; }
function urgOfCase(c) {
  var own = urgOwn(c), eff = own;
  (IX.itemsBy[c.id] || []).forEach(function (it) { if (it.side !== 'done' && !it.ended) eff = urgMax(eff, urgOwn(it)); });
  if (!isLot(c)) lotsOfOrder(c).forEach(function (l) { if (!l.closed) eff = urgMax(eff, urgOfCase(l).eff); });
  if (SJ) eff = urgMax(eff, sjUrgExtra(c));   // 신규 수주: 배경 줄 색도
  return { own: own, eff: eff };
}
function urgOfCo(co) { var own = urgOwn(co), eff = own; casesOf(co.id, false).forEach(function (c) { if (!isLot(c)) eff = urgMax(eff, urgOfCase(c).eff); }); return { own: own, eff: eff }; }
/* 점 하나. u = { own, eff } */
/* 급한 정도 점. k · id를 주면 누를 수 있는 점(빌드 72, 사용자: "옆에 원 눌러서도 빨강 노랑 초록 없음 로테이트")
 * 표시가 없으면 빈 원(.u-0) 자리만 잡아 두고 마우스를 올렸을 때 보임 (자리는 늘 같아서 흔들리지 않음). 끝난 PO는 빈 원 없음 */
var URG_NEXT = { '': 'r', r: 'y', y: 'g', g: '' };
function urgDot(u, cls, k, id, noEmpty) {
  var eff = u && u.eff;
  if (!eff && (!k || noEmpty)) return '';
  var inh = !!eff && u.own !== eff, t = !eff ? '급한 정도 없음' : inh ? '안에 ' + urgName(eff) + ' 표시가 있어' : urgName(eff) + ' 표시';
  var c = 'ud u-' + (eff || '0') + (inh ? ' inh' : '') + (cls ? ' ' + cls : '');
  if (!k) return '<i class="' + c + '" role="img" title="' + t + '" aria-label="' + t + '"></i>';
  t += ' · 누르면 ' + urgName(URG_NEXT[u.own || ''] || '');
  return '<span class="' + c + '" role="button" data-a="urgCycle" data-k="' + k + '" data-id="' + id + '" title="' + t + ' (빨강 → 노랑 → 초록 → 없음)" aria-label="' + t + '"></span>';
}
/* 메뉴 안의 고르는 줄: 빨강 · 노랑 · 초록 · 없음 (줄 · 항차 · PO · 업체 메뉴가 모두 같은 줄을 씀) */
function urgRowHtml(k, id, cur) {
  var B = function (v, lab, tip) { return '<button type="button" data-a="urgSet" data-k="' + k + '" data-id="' + id + '" data-v="' + v + '" title="' + tip + '"' + (cur === v ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + (v ? '<i class="ud u-' + v + '" aria-hidden="true"></i>' : '') + lab + '</button>'; };
  return '<div class="psub purg"><span class="psl">급한 정도</span><span class="pseg">' + URGS.map(function (u) { return B(u[0], u[1], u[1] + ' = ' + u[2]); }).join('') + B('', '없음', '표시 지우기') + '</span></div>';
}
function trashMark(coll, r, root, t) { r.del = 1; r.delAt = t; r.delBy = root; touch(coll, r); }
function trashRoots() {
  var lim = now() - TRASH_DAYS * DAY, co = {}, cs = {}, out = [];
  doc.companies.forEach(function (r) { co[r.id] = r; }); doc.cases.forEach(function (r) { cs[r.id] = r; });
  doc.companies.forEach(function (r) { if (r.del && r.delBy === r.id && (r.delAt || 0) > lim) out.push({ k: 'co', r: r, n: doc.cases.filter(function (c) { return c.del && c.delBy === r.id && c.kind !== 'lot'; }).length }); });
  doc.cases.forEach(function (r) {
    if (!(r.del && r.delBy === r.id && (r.delAt || 0) > lim)) return;
    var c = co[r.companyId], lot = r.kind === 'lot', p = lot ? cs[r.parent] : null;
    if (!c || c.del || (lot && (!p || p.del))) return;   // 윗것(업체 · PO)이 지워져 있으면 윗것을 되살린 뒤에 보임
    out.push({ k: 'case', r: r, co: c, p: p, n: doc.cases.filter(function (x) { return x.del && x.delBy === r.id && x.id !== r.id; }).length });
  });
  return out.sort(function (a, b) { return (b.r.delAt || 0) - (a.r.delAt || 0); });
}
function trashRestore(k, id) {
  var un = function (coll, r) { r.del = 0; r.delAt = 0; r.delBy = ''; touch(coll, r); };
  if (k === 'co') doc.companies.forEach(function (r) { if (r.id === id && r.del) un('companies', r); });
  doc.cases.forEach(function (r) { if (r.del && r.delBy === id) un('cases', r); });
}
var IX = {};
function reindex() {
  if (SJ) sjMigrate();   // 신규 수주: 옛 플랜 B 글 → 만약 줄 (43-sjmodel.js, 원래 자료는 먼저 따로 보관)
  IX = { company: {}, tpl: {}, cs: {}, item: {}, itemsBy: {}, logsBy: {}, note: {}, person: {} };
  (doc.people || []).forEach(function (r) { if (!r.del) IX.person[r.id] = r; });
  doc.companies.forEach(function (r) { if (!r.del) IX.company[r.id] = r; });
  doc.templates.forEach(function (r) { if (!r.del) IX.tpl[r.id] = r; });
  doc.cases.forEach(function (r) { if (!r.del && IX.company[r.companyId]) IX.cs[r.id] = r; });
  doc.items.forEach(function (r) { if (!r.del && IX.cs[r.caseId]) { IX.item[r.id] = r; (IX.itemsBy[r.caseId] = IX.itemsBy[r.caseId] || []).push(r); } });
  doc.logs.forEach(function (r) { if (!r.del && IX.cs[r.caseId]) (IX.logsBy[r.caseId] = IX.logsBy[r.caseId] || []).push(r); });
  IX.kids = {};
  doc.items.forEach(function (r) { if (IX.item[r.id]) predIds(r).forEach(function (pid) { if (IX.item[pid] && IX.item[pid].caseId === r.caseId) (IX.kids[pid] = IX.kids[pid] || []).push(r.id); }); });
  doc.notes.forEach(function (r) { if (!r.del && IX.cs[r.caseId]) IX.note[r.id] = r; });
  if (SJ) sjIndex();   // 신규 수주: 이슈 묶음 목록 (43-sjmodel.js)
}
/* 앞 줄: it.ref(첫 앞 줄) + it.also(같은 줄로 모이는 다른 앞 줄들). 내 차례 여러 개 → 답 기다림 하나 가능 */
function predIds(it) { var a = []; if (it.ref) a.push(it.ref); (Array.isArray(it.also) ? it.also : []).forEach(function (x) { if (x && a.indexOf(x) < 0) a.push(x); }); return a; }
function hasPred(it, id) { return predIds(it).indexOf(id) >= 0; }
function dropPred(it, id) { if (it.ref === id) { var al = Array.isArray(it.also) ? it.also.filter(function (x) { return x !== id; }) : []; it.ref = al.shift() || ''; it.also = al; } else if (Array.isArray(it.also)) it.also = it.also.filter(function (x) { return x !== id; }); }
function addPred(it, id) { if (hasPred(it, id)) return; if (!it.ref) it.ref = id; else it.also = (Array.isArray(it.also) ? it.also : []).concat([id]); }
function meta() { return doc.meta.filter(function (r) { return r.id === 'meta'; })[0] || (doc.meta.push({ id: 'meta', u: 0, ownDomains: '', lastExport: 0 }), doc.meta[doc.meta.length - 1]); }
function companies() { return Object.keys(IX.company).map(function (k) { return IX.company[k]; }).filter(function (r) { return !r.hid; }).sort(function (a, b) { return (a.order || 0) - (b.order || 0) || a.name.localeCompare(b.name); }); }
function templates() { return Object.keys(IX.tpl).map(function (k) { return IX.tpl[k]; }).sort(function (a, b) { return (a.order || 0) - (b.order || 0); }); }
var KORD = { voy: 0, lot: 0, 'new': 1, past: 2, misc: 3 };
function casesOf(companyId, closed) {
  var all = Object.keys(IX.cs).map(function (k) { return IX.cs[k]; }).filter(function (c) { return c.companyId === companyId && !!c.closed === !!closed; });
  var srt = function (a, b) { return (a.order || 0) - (b.order || 0) || (a.c || 0) - (b.c || 0); };   // 손으로 끌어 정한 순서(order) 그대로
  var tops = all.filter(function (c) { return !isLot(c) || !parentOf(c) || parentOf(c).companyId !== companyId; }).sort(srt), out = [];
  tops.forEach(function (c) { out.push(c); all.filter(function (x) { return isLot(x) && x.parent === c.id && tops.indexOf(x) < 0; }).sort(srt).forEach(function (x) { out.push(x); }); });
  all.forEach(function (x) { if (out.indexOf(x) < 0) out.push(x); });   // 주문은 접혔는데 항차만 열려 있는 경우 등
  return out;
}
function allCases(closed) { var out = []; companies().forEach(function (co) { out = out.concat(casesOf(co.id, closed)); }); return out; }
function itemsOf(caseId) { return IX.itemsBy[caseId] || []; }
function logsOf(caseId) { return IX.logsBy[caseId] || []; }
/* 고친 때 = 지금. 단 받은 줄의 고친 때가 이 기기 시계보다 뒤면(다른 기기 시계가 빠르거나 이 기기가 느림) 그보다 1 뒤 = 나중에 고친 것이 늘 이김(수주 196, 검사 F392: 시계가 5분 느린 기기에서 고친 것이 다른 기기에 안 가고 나중에 사라졌음) */
function uNext() { var t = now(); for (var i = 0; i < arguments.length; i++) t = Math.max(t, (arguments[i] && arguments[i].u || 0) + 1); return t - now() > 1000 ? t + Math.floor(Math.random() * 900) : t; }   // 시계가 빠른 기기가 앞서 고친 줄: 두 기기가 똑같이 "그것 + 1"을 적으면 때는 같은데 내용이 달라 영영 안 맞춰졌음 → 조금씩 다르게(수주 199, 검사 F424)
function put(coll, rec) {
  var arr = doc[coll];
  for (var i = 0; i < arr.length; i++) if (arr[i].id === rec.id) { rec.u = uNext(rec, arr[i]); arr[i] = rec; return rec; }
  rec.u = uNext(rec); arr.push(rec); return rec;
}
function touch(coll, rec) { return put(coll, rec); }

/* ───────── 단계 ───────── */
function curStep(c) { var s = c.steps || []; for (var i = 0; i < s.length; i++) if (s[i].st === 'doing') return s[i]; return null; }
function stepById(c, id) { var s = c.steps || []; for (var i = 0; i < s.length; i++) if (s[i].id === id) return s[i]; return null; }
function nextTodo(c, from) {
  var s = c.steps || [], i = from ? s.indexOf(from) + 1 : 0;
  for (; i < s.length; i++) if (s[i].st === 'todo') return s[i];
  return null;
}
function stageState(c) {   // 'none'(단계 없음) | 'doing' | 'unknown'(시작 전·확인 필요) | 'next'(다음 고르기) | 'end'
  var s = c.steps || [];
  if (!s.length) return 'none';
  if (curStep(c)) return 'doing';
  var any = s.some(function (x) { return x.st === 'done' || x.st === 'skip'; });
  if (!any) return 'unknown';
  return s.every(function (x) { return x.st === 'done' || x.st === 'skip'; }) ? 'end' : 'next';
}
function stepsFromTpl(tpl) {
  return (tpl ? tpl.steps : []).map(function (t) { return { id: uid(), tid: t.id, no: t.no, name: t.name, phase: t.phase, star: t.star, note: t.note, st: 'todo' }; });
}
/* 단계가 '진행 중'이 될 때 틀의 기본 안건을 한 번만 넣음 */
function seedDefaults(c, st) {
  if (st.seeded) return;
  st.seeded = 1;
  var tpl = IX.tpl[c.tplId]; if (!tpl) return;
  var t = tpl.steps.filter(function (x) { return x.id === st.tid; })[0];
  (t && t.defs || []).forEach(function (d) {
    put('items', { id: uid(), caseId: c.id, stepId: st.id, text: d.text, side: d.side === 'wait' ? 'wait' : 'me', who: d.who || '', due: 0, c: now(), m: now() });
  });
}
function setStep(c, st, status) {
  st.st = status;
  if (status === 'doing') seedDefaults(c, st);
  touch('cases', c);
}
function sysLog(c, st, text) { put('logs', { id: uid(), caseId: c.id, stepId: st ? st.id : '', itemId: '', t: now(), from: 'sys', text: text }); }

/* ───────── 주문 · 분할 납품 항차 ─────────
 * 주문 = kind 'voy' 건. 항차 = kind 'lot' 건(parent = 주문 id, name '1차', qty 대수, date 희망 도착일).
 * 항차는 동시에 굴러가고 메일이 많아서 전체 판에서 자기 줄(안건 · 단계 · 기록 · 노트)을 따로 가짐. */
function lotNo(i) { return (i + 1) + '차'; }
function isLot(c) { return c && c.kind === 'lot'; }
function parentOf(c) { return isLot(c) ? IX.cs[c.parent] || null : null; }
function lotsOfOrder(o) { return Object.keys(IX.cs).map(function (k) { return IX.cs[k]; }).filter(function (c) { return c.parent === o.id && isLot(c); }).sort(function (a, b) { return (a.order || 0) - (b.order || 0) || (a.c || 0) - (b.c || 0); }); }
function hasKids(c) { return !isLot(c) && lotsOfOrder(c).length > 0; }
/* 항차: 주문 아래 항차와 같은 방식(kind 'lot' + parent)인데 윗 PO가 주문이 아닌 것. 이름은 자유(예: PO 2412) */
function isSubCase(c) { var p = parentOf(c); return !!(p && p.kind !== 'voy'); }
/* 항차는 자기 이름(PO 번호 등)을 앞에: 좁은 자리에서 잘려도 어느 줄인지 보이게 */
function caseTitle(c) { var p = parentOf(c); return !p ? c.name : p.kind === 'voy' ? p.name + ' ' + c.name : c.name + ' · ' + p.name; }
/* 희망 도착일: '' = 일정 확인 필요, 'YYYY-MM' = 그 달 중, 'YYYY-MM-DD' */
function parseRdd(v) {
  var m = /^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?$/.exec(v || ''); if (!m) return null;
  if (m[3]) return { t: new Date(+m[1], +m[2] - 1, +m[3]).getTime(), month: false };
  return { t: new Date(+m[1], +m[2], 0).getTime(), month: true, m: +m[2] };
}
/* 칸에 쓴 날짜 → 'YYYY-MM-DD'. "3/21", "3.21", "3월 21일", "27-3-21", "2027-03-21" 모두. 연도가 없으면 오늘 90일 전부터 앞으로 9개월 안의 날짜로 봄.
 * 못 알아보면 null (칸 값 그대로 둠), 빈 칸은 '' */
/* 연도 없이 쓴 날짜(10/12)의 연도 (사용자 12/18 "그 년도는 어떻게 책정돼?"):
 * 앞으로 올 날 칸(출하일 · 희망 도착일 · 할 일 기한 · 승인 기한) = 올해, 그 날이 석 달(90일)보다 더 지났으면 내년. 막 지난 날(이미 출하한 날 등)은 올해로 남김
 * 지난 일 칸(past: PO 날짜 · 경과 · ◆ 일어난 날 · 끝난 단계 메모) = 올해, 그 날이 오늘보다 7일 넘게 뒤면 작년(12월에 1/15 → 올해 1월). 연도까지 쓰면 그대로 */
function parseDateIn(v, today, past) {
  v = String(v || '').trim().replace(/\s*(월|일)\s*/g, function (x, k) { return k === '월' ? '/' : ''; }).replace(/\s+/g, '');
  if (!v) return '';
  var p2 = function (n) { return (n < 10 ? '0' : '') + n; }, mk = function (y, m, d) { var t = new Date(y, m - 1, d); return t.getFullYear() === y && t.getMonth() === m - 1 && t.getDate() === d ? y + '-' + p2(m) + '-' + p2(d) : null; };
  var m = /^(\d{4}|\d{2})[-.\/](\d{1,2})[-.\/](\d{1,2})\.?$/.exec(v);
  if (m) return mk(m[1].length === 2 ? 2000 + +m[1] : +m[1], +m[2], +m[3]);
  m = /^(\d{1,2})[-.\/](\d{1,2})\.?$/.exec(v); if (!m) return null;
  var t0 = today || Date.now(), y = new Date(t0).getFullYear(), r = mk(y, +m[1], +m[2]); if (!r) return null;
  var at = new Date(y, +m[1] - 1, +m[2]).getTime();
  if (past) { if (at > t0 + 7 * 864e5) r = mk(y - 1, +m[1], +m[2]); }
  else if (at < t0 - 90 * 864e5) r = mk(y + 1, +m[1], +m[2]);
  else if (new Date(y - 1, +m[1] - 1, +m[2]).getTime() >= t0 - 90 * 864e5) r = mk(y - 1, +m[1], +m[2]) || r;   // 1월에 적은 "12/28" = 지난주(수주 193, 검사 F342. 전에는 열한 달 뒤로 갔음)
  return r;
}
/* 글 맨 앞 날짜(10/12 · 10.12 · 26.10.12 · 2026-10-12, 뒤가 띄어쓰기나 끝)를 연도까지 2026.10.12로. 날짜가 아니면 그대로 */
function leadDate(v, past) {
  return String(v || '').replace(/^\s*('?\d{2,4}[.\/-])?\d{1,2}[.\/-]\d{1,2}\.?(?=\s|$)/, function (x) {
    var s = parseDateIn(x.trim().replace(/^'/, ''), now(), past), r = s && parseRdd(s);
    return r && !r.month ? x.match(/^\s*/)[0] + fmtYMD(r.t) : x;
  });
}
/* 고치는 칸에 넣어 둘 글: 날짜 범위 안이면 "M/D", 아니면 전체 */
function dateInText(v, today) {
  var r = parseRdd(v); if (!r || r.month) return v || '';
  var d = new Date(r.t), t0 = today || Date.now(), md = (d.getMonth() + 1) + '/' + d.getDate();
  return parseDateIn(md, t0) === v ? md : v;
}
/* 출하일(우리, c.ship)과 반입일(고객사, c.date). 반입이 출하보다 빠르거나 같으면 날짜가 꼬인 것 */
function dateClash(c) { var a = parseRdd(c.ship), b = parseRdd(c.date); return !!(a && b && !a.month && !b.month && d0(b.t) <= d0(a.t)); }
function passedStep(c, no) { var cur = curStep(c); return stageState(c) === 'end' || !!(cur && +cur.no > no) || (c.steps || []).some(function (s) { return s.no === String(no) && s.st === 'done'; }); }
function shipDone(c) { return passedStep(c, 13); }      // 선적 끝
function arrivedDone(c) { return passedStep(c, 14); }   // 도착 · 인수 끝
/* 운송 방식: c.mode 'air'(항공) | 'sea'(해운) | ''. 반입일은 고객이 정한 고정값, 출하일은 방식마다 걸리는 날(설정)만큼 앞으로.
 * 출하일을 손으로 고치면 shipAuto=0 이 되어 그 값을 지킴. dk = 반입일 키('date' 또는 대화창의 'rdd') */
var MODES = [['air', '항공'], ['sea', '해운']];
function modeName(m) { return m === 'air' ? '항공' : m === 'sea' ? '해운' : ''; }
/* PO = 업체 바로 아래 항목(kind voy · past …). 1차 · 2차 같은 항차(kind lot)은 윗 PO의 조건 · 운송 일수를 따름 */
function orderOf(c) { return (c && parentOf(c)) || c; }
/* 인코텀즈: 'FCA' = 출하(인도)일이 고객 약속, 'DAP' = 도착일이 고객 약속. 빈 값 = 아직 모름(둘 다 그냥 보여 줌) */
var TERMS = [['FCA', 'FCA'], ['DAP', 'DAP']];
function termOf(c) { var o = orderOf(c); return (o && o.term) || ''; }
function promiseKey(c) { var t = termOf(c); return t === 'FCA' ? 'ship' : t === 'DAP' ? 'date' : ''; }
/* 운송 일수: PO에 적은 값(목적지마다 다름)이 먼저, 없으면 설정값 */
function leadOwn(c, mode) { var o = orderOf(c), v = !o ? '' : mode === 'air' ? o.leadAir : mode === 'sea' ? o.leadSea : ''; v = parseInt(v, 10); return v >= 0 ? v : null; }
function leadDays(mode, c) { var own = c ? leadOwn(c, mode) : null; if (own != null) return own; var m = meta(), v = mode === 'air' ? m.leadAir : mode === 'sea' ? m.leadSea : ''; v = parseInt(v, 10); return v >= 0 ? v : null; }
/* 모델 · 코드는 항차마다. 항차에 없으면 윗 PO 값을 그대로 보여 줌(빌드 56에서 PO에 적어 둔 값) */
function lotVal(c, f) { var p = parentOf(c); return (c && c[f]) || (p && p[f]) || ''; }
/* PO 총 대수: 항차가 있으면 그 합, 없으면 PO에 적은 대수 */
function qtyNum(v) { var m = String(v || '').match(/\d+/); return m ? +m[0] : null; }
function qtyBare(v) { return String(v || '').replace(/\s+/g, ' ').trim().replace(/\s*대$/, ''); }   // '6대' → '6', '약 6' 그대로
function orderQty(o) { var ks = lotsOfOrder(o), n = 0; if (!ks.length) return qtyNum(o.qty) || 0; ks.forEach(function (k) { n += qtyNum(k.qty) || 0; }); return n; }
/* PO 줄에 보일 총 대수 글자: 항차 합(하나라도 '약 3'처럼 어림이면 '약'), 항차가 없으면 PO에 적은 글자 그대로 */
function orderQtyText(o) {
  var ks = lotsOfOrder(o);
  if (!ks.length) { var b = qtyBare(o.qty); return b ? b + '대' : ''; }
  var n = 0, any = false, approx = false;
  ks.forEach(function (k) { var b = qtyBare(k.qty), x = qtyNum(b); if (!b) return; if (x == null || !/^\d+$/.test(b)) approx = true; if (x != null) { n += x; any = true; } });
  return any ? (approx ? '약 ' : '') + n + '대' : '';
}
/* 한국 공휴일(대체공휴일 · 선거일 포함, 2026–2030). 출하일이 주말 · 공휴일이면 알려 주려고 씀 */
var HOLI_KR = {'260101':'신정','260216':'설날 전날','260217':'설날','260218':'설날 다음날','260301':'삼일절','260302':'삼일절 대체공휴일','260501':'노동절','260505':'어린이날','260524':'부처님오신날','260525':'부처님오신날 대체공휴일','260603':'지방선거일','260606':'현충일','260717':'제헌절','260815':'광복절','260817':'광복절 대체공휴일','260924':'추석 전날','260925':'추석','260926':'추석 다음날','261003':'개천절','261005':'개천절 대체공휴일','261009':'한글날','261225':'성탄절','270101':'신정','270206':'설날 전날','270207':'설날','270208':'설날 다음날','270209':'설날 대체공휴일','270301':'삼일절','270501':'노동절','270503':'노동절 대체공휴일','270505':'어린이날','270513':'부처님오신날','270606':'현충일','270717':'제헌절','270719':'제헌절 대체공휴일','270815':'광복절','270816':'광복절 대체공휴일','270914':'추석 전날','270915':'추석','270916':'추석 다음날','271003':'개천절','271004':'개천절 대체공휴일','271009':'한글날','271011':'한글날 대체공휴일','271225':'성탄절','271227':'성탄절 대체공휴일','280101':'신정','280126':'설날 전날','280127':'설날','280128':'설날 다음날','280301':'삼일절','280412':'국회의원 선거일','280501':'노동절','280502':'부처님오신날','280505':'어린이날','280606':'현충일','280717':'제헌절','280815':'광복절','281002':'추석 전날','281003':'개천절·추석','281004':'추석 다음날','281005':'추석 대체공휴일','281009':'한글날','281225':'성탄절','290101':'신정','290212':'설날 전날','290213':'설날','290214':'설날 다음날','290301':'삼일절','290501':'노동절','290505':'어린이날','290507':'어린이날 대체공휴일','290520':'부처님오신날','290521':'부처님오신날 대체공휴일','290606':'현충일','290717':'제헌절','290815':'광복절','290921':'추석 전날','290922':'추석','290923':'추석 다음날','290924':'추석 대체공휴일','291003':'개천절','291009':'한글날','291225':'성탄절','300101':'신정','300202':'설날 전날','300203':'설날','300204':'설날 다음날','300205':'설날 대체공휴일','300301':'삼일절','300327':'대통령 선거일','300501':'노동절','300505':'어린이날','300506':'어린이날 대체공휴일','300509':'부처님오신날','300606':'현충일','300612':'지방선거일','300717':'제헌절','300815':'광복절','300911':'추석 전날','300912':'추석','300913':'추석 다음날','301003':'개천절','301009':'한글날','301225':'성탄절'};
function dayOff(v) {
  var r = parseRdd(v); if (!r || r.month) return '';
  var d = new Date(r.t), k = String(d.getFullYear()).slice(2) + p2(d.getMonth() + 1) + p2(d.getDate());
  return HOLI_KR[k] || (d.getDay() === 0 ? '일요일' : d.getDay() === 6 ? '토요일' : '');
}
function autoShip(o, dk) {
  if (o.ship && !o.shipAuto) return false;
  if (termOf(o) === 'FCA') return false;   // FCA는 출하일이 고객이 정한 날이라 거꾸로 계산하지 않음
  var L = leadDays(o.mode, o), r = parseRdd(o[dk]);
  if (L == null || !r || r.month) return false;
  var t = r.t - L * DAY; o.ship = ymd(t); o.shipAuto = 1; return true;
}
/* 출하일 (빌드 57): 손으로 넣은 값만 진짜 출하일. 예전 자동 계산 값(shipAuto)은 없는 것으로 봄.
 * 비어 있으면 '늦어도 M/D'(도착 − 운송 일수)를 안내만 하고, 넣은 출하일 + 운송 일수가 도착을 넘으면 늦음 */
function shipVal(c) { return c && c.ship && !c.shipAuto ? c.ship : ''; }
function arrVal(c) { return termOf(c) === 'FCA' ? '' : (c && c.date) || ''; }
function latestShip(c) {
  if (shipVal(c) || termOf(c) === 'FCA') return '';
  var L = leadDays(c.mode, c), r = parseRdd(c.date); if (L == null || !r || r.month) return '';
  return ymd(r.t - L * DAY);
}
function shipLate(c) {
  if (termOf(c) === 'FCA') return null;
  var L = leadDays(c.mode, c), a = parseRdd(shipVal(c)), b = parseRdd(c.date); if (L == null || !a || !b || a.month || b.month) return null;
  var exp = a.t + L * DAY; return d0(exp) > d0(b.t) ? { exp: ymd(exp), lead: L, days: Math.round((d0(exp) - d0(b.t)) / DAY) } : null;
}
/* 모델 → 품번: 모델마다 품번이 하나라, 전에 같은 모델에 넣은 품번을 찾아 줌 */
function pnOfModel(model, except) {
  var k = String(model || '').trim().toUpperCase(), best = null; if (!k) return '';
  Object.keys(IX.cs).forEach(function (id) { var x = IX.cs[id]; if (x === except || x.del || !x.pn || String(x.model || '').trim().toUpperCase() !== k) return; if (!best || (x.u || 0) > (best.u || 0)) best = x; });
  return best ? best.pn : '';
}
function knownModels() { var seen = {}, out = []; Object.keys(IX.cs).forEach(function (id) { var m = String(IX.cs[id].model || '').trim(); if (m && !IX.cs[id].del && !seen[m.toUpperCase()]) { seen[m.toUpperCase()] = 1; out.push(m); } }); return out.sort(); }
function rddLabel(v, short) { var r = parseRdd(v); if (!r) return '일정 확인 필요'; return r.month ? r.m + '월 중' : short ? fmtMD(r.t) : fmtFull(r.t); }
/* 날짜 드롭다운(년 · 월 · 일). 월에서 '일정 확인 필요'를 고르면 날짜가 비어. key는 CHG.dsel이 값을 넣을 곳 */
function dateSelHtml(v, attrs, big) {
  var m = /^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?$/.exec(v || ''), y = m ? +m[1] : 0, mo = m ? +m[2] : 0, d = m && m[3] ? +m[3] : 0;
  var ny = new Date().getFullYear(), ys = []; for (var i = ny - 1; i <= ny + 3; i++) ys.push(i); if (y && ys.indexOf(y) < 0) ys.push(y);
  var dim = mo ? new Date(y || ny, mo, 0).getDate() : 31, cls = 'inp sel' + (big ? ' lg' : '');
  var S = function (part, opts, val, lab) { return '<select class="' + cls + ' ds-' + part + '" data-c="dsel" data-part="' + part + '" aria-label="' + lab + '"' + (!mo && part !== 'm' ? ' disabled' : '') + '>' + opts.map(function (o) { return '<option value="' + o[0] + '"' + (String(val) === String(o[0]) ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>'; };
  var mos = [['', '일정 확인 필요']]; for (var k = 1; k <= 12; k++) mos.push([k, k + '월']);
  var ds = [['', '일 미정']]; for (var j = 1; j <= dim; j++) ds.push([j, j + '일']);
  return '<span class="dsel" data-a="noop" ' + attrs + '>' + S('y', ys.map(function (x) { return [x, x + '년']; }), y || ny, '년') + S('m', mos, mo || '', '월') + S('d', ds, d || '', '일') + '</span>';
}
function dselValue(box) {
  var g = function (p) { var e = box.querySelector('.ds-' + p); return e ? e.value : ''; };
  var mo = +g('m'); if (!mo) return '';
  var y = +g('y') || new Date().getFullYear(), d = +g('d'), dim = new Date(y, mo, 0).getDate(); if (d > dim) d = dim;
  return y + '-' + p2(mo) + (d ? '-' + p2(d) : '');
}
function splitQty(total, n) {
  total = Math.max(0, parseInt(total, 10) || 0); n = Math.max(1, Math.min(20, parseInt(n, 10) || 1));
  var b = Math.floor(total / n), r = total - b * n, out = [];
  for (var i = 0; i < n; i++) out.push(total ? b + (i < r ? 1 : 0) : '');
  return out;
}

/* ───────── 안건 ───────── */
function isEsc(it) { return false; }   // 후속 알림(기한 지나면 내 차례로)은 뺌. 옛 자료의 due는 그대로 두고 안 씀
function isEscOld(it) { return it.side === 'wait' && it.due && now() > it.due; }          // 기다리던 답이 기한을 넘김 → 내 차례로 넘어옴
function isLate(it) { return false; }
function showSide(it) { return it.side === 'done' ? 'done' : (it.side === 'me' || isEsc(it)) ? 'me' : 'wait'; }
/* 칸: 'me'(내 차례) | 'cu'(고객 회신 대기) | 'in'(내부 회신 대기).
 * 누구 답인지 안 정한 옛 줄(it.who 빔)은 글을 보고 어림함: '내부'나 직함이 있으면 내부, 아니면 고객. 줄의 고객 / 내부 단추로 확정 */
function guessWho(it) { return /내부|차장|부장|과장|대리(?!점)|팀장|주임|상무|전무|실장|본부장/.test(it.text || '') ? 'in' : 'cu'; }
function whoOf(it) { return it.who === 'in' || it.who === 'cu' ? it.who : guessWho(it); }
function colKey(it) { var s = showSide(it); if (s === 'done') return it.prev === 'wait' ? whoOf(it) : 'me'; return s === 'me' ? 'me' : whoOf(it); }
function afterWord(it) { return it.after === 'call' ? '전화하기' : it.after === 'mail' ? '재촉 메일 보내기' : it.after ? it.after : '확인하기'; }
function retryWord(it) { return it.after === 'call' ? '전화함, 다시 기다림' : it.after === 'mail' ? '재촉함, 다시 기다림' : '다시 기다림'; }
function itemText(it) { return isEsc(it) ? afterWord(it) + ' · ' + it.text + ' 답 없음' : it.text; }
function dueFromKind(k) {
  var n = now();
  if (k === '1h') return { due: n + HOUR, day: 0 };
  if (k === 'today') return { due: endOfDay(n), day: 1 };
  if (k === 'tomorrow') return { due: endOfDay(n + DAY), day: 1 };
  if (k === '3d') return { due: endOfDay(n + 3 * DAY), day: 1 };
  return { due: 0, day: 0 };
}
/* 기한 딱지: {label, cls} 또는 null */
function dueChip(it) {
  return null;
  var n = now();
  if (it.side === 'done') return null;
  if (!it.due) {
    if (it.side === 'wait') { var q = Math.floor((n - (it.m || it.c || n)) / DAY); if (q >= 3) return { label: q + '일째 조용함', cls: '' }; }
    return null;
  }
  var wait = it.side === 'wait';
  if (n > it.due) return { label: (it.day ? dayDiff(n, it.due) + '일' : agoText(n - it.due)) + ' 지남', cls: 'red' };
  var dd = dayDiff(it.due, n), tm = it.day ? '' : ' ' + fmtHM(it.due), suf = wait ? '까지' : '';
  if (dd === 0) return { label: '오늘' + tm + suf, cls: 'amber' };
  if (dd === 1) return { label: '내일' + tm + suf, cls: wait ? 'line' : 'amber' };
  return { label: fmtMD(it.due) + tm + suf, cls: 'line' };
}
/* 손으로 끌어 정한 순서: it.ord(그 칸 안 순번) + it.os(그 순번을 정한 칸). 칸이 바뀌면 순번은 안 씀 */
function ordOf(it) { var k = colKey(it); return it.ord != null && (it.os === k || (it.os === 'wait' && k !== 'me' && showSide(it) === 'wait')) ? it.ord : null; }   // os 'wait' = 칸을 나누기 전에 정한 순서
function sortItems(a) {
  return a.slice().sort(function (x, y) {
    var ox = ordOf(x), oy = ordOf(y);
    if (ox != null && oy != null && ox !== oy) return ox - oy;
    if ((ox != null) !== (oy != null)) return ox != null ? -1 : 1;
    var lx = isLate(x) ? 0 : 1, ly = isLate(y) ? 0 : 1;
    if (lx !== ly) return lx - ly;
    var dx = x.due || 9e15, dy = y.due || 9e15;
    if (dx !== dy) return dx - dy;
    return (x.c || 0) - (y.c || 0);
  });
}
function caseItems(caseId) {
  var me = [], wait = [], done = [];
  itemsOf(caseId).forEach(function (it) { var s = showSide(it); (s === 'me' ? me : s === 'wait' ? wait : done).push(it); });
  done.sort(function (a, b) { return (b.doneAt || 0) - (a.doneAt || 0); });
  var W = function (a, k) { return a.filter(function (i) { return whoOf(i) === k; }); };
  var o = { me: sortItems(me), wait: sortItems(wait), done: done, meDone: done.filter(function (i) { return i.prev !== 'wait'; }), waitDone: done.filter(function (i) { return i.prev === 'wait'; }) };
  o.cu = W(o.wait, 'cu'); o.inn = W(o.wait, 'in'); o.cuDone = W(o.waitDone, 'cu'); o.inDone = W(o.waitDone, 'in');
  return o;
}
/* ───────── 고정 메모: 건마다 '이름: 값' 줄 (ETA · 코드 · 담당자처럼 종류가 그때그때 다른 것). c.facts = [{id, k, v}] ───────── */
function factsOf(c) { return Array.isArray(c && c.facts) ? c.facts.filter(function (f) { return f && f.id && ((f.k || '').trim() || (f.v || '').trim()); }) : []; }
var FACT_DEF = ['ETA', '코드', '담당자', 'END USER'];
/* 빌드 64 (사용자: "ETA 날짜가 지나면 왼쪽 목록에서 노란 음영"): 메모 이름이 ETA인 칸의 글에서 날짜를 읽음.
 * 260118 · 20260118 · 2026-01-18 · 26.1.18 · 1/18 · 1월 18일. 날짜가 여럿이면 마지막(가장 최근에 고친 값). 없으면 '' */
function etaOf(c, today) {
  var f = factsOf(c).filter(function (x) { return /^\s*eta\s*$/i.test(x.k || ''); }).pop(); if (!f) return '';
  var v = String(f.v || ''), out = '', m, re = /(\d{4}[-.\/]\d{1,2}[-.\/]\d{1,2}|\d{2}[-.\/]\d{1,2}[-.\/]\d{1,2}|\d{1,2}\s*월\s*\d{1,2}\s*일?|\d{1,2}\/\d{1,2}|\d{8}|\d{6})/g;
  var p2 = function (n) { return (n < 10 ? '0' : '') + n; }, ok = function (y, mo, d) { var t = new Date(y, mo - 1, d); return t.getFullYear() === y && t.getMonth() === mo - 1 && t.getDate() === d ? y + '-' + p2(mo) + '-' + p2(d) : ''; };
  while ((m = re.exec(v))) {
    var x = m[1], r = '', pre = v.charAt(m.index - 1), post = v.charAt(m.index + x.length);
    if (/\d/.test(pre) || /\d/.test(post)) continue;
    if (/^\d{8}$/.test(x)) r = ok(+x.slice(0, 4), +x.slice(4, 6), +x.slice(6));
    else if (/^\d{6}$/.test(x)) r = ok(2000 + +x.slice(0, 2), +x.slice(2, 4), +x.slice(4));
    else r = parseDateIn(x, today) || '';
    if (r) out = r;
  }
  return out;
}
function etaPast(c, today) { var e = etaOf(c, today); if (!e) return false; var t = new Date(today || Date.now()); return e < t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2); }
/* END USER: 고정 메모에 'END USER: 이름'으로 적은 것. 적혀 있으면 그 건에서 업체는 AGENT(중간 상대)라는 뜻 */
function isEuKey(k) { return /^(end[\s-]*user|엔드\s*유저|최종\s*고객)$/i.test((k || '').trim()); }
function euOf(c) { var f = factsOf(c).filter(function (x) { return isEuKey(x.k) && (x.v || '').trim(); })[0]; return f ? f.v.trim() : ''; }
function factLabels() {
  var n = {}, out;
  Object.keys(IX.cs).forEach(function (k) { factsOf(IX.cs[k]).forEach(function (f) { var kk = (f.k || '').trim(); if (kk) n[kk] = (n[kk] || 0) + 1; }); });
  out = Object.keys(n).sort(function (a, b) { return n[b] - n[a] || a.localeCompare(b); });
  FACT_DEF.forEach(function (d) { if (out.indexOf(d) < 0) out.push(d); });
  return out.slice(0, 6);
}
/* "ETA: 1/18" → {k:'ETA', v:'1/18'}. 써 본 이름으로 시작하면 콜론 없이도 나눔. 못 나누면 이름 없는 메모 */
function parseFact(t) {
  t = keepText(t); if (!t) return null;
  var m = /^([^:：]{1,16})[:：]\s*(.*)$/.exec(t);
  if (m && !/^\d+$/.test(m[1].trim()) && !/^\/\//.test(m[2])) return { k: m[1].trim(), v: m[2].trim() };
  var ls = factLabels().sort(function (a, b) { return b.length - a.length; });
  for (var i = 0; i < ls.length; i++) if (t.length > ls[i].length + 1 && t.slice(0, ls[i].length).toLowerCase() === ls[i].toLowerCase() && t.charAt(ls[i].length) === ' ') return { k: ls[i], v: t.slice(ls[i].length + 1).trim() };
  return { k: '', v: t };
}
function isDim(c, ci) { return false; }

/* 글에서 날짜·시간 읽기: "수주검토 회의 내일 10:30" → {text:'수주검토 회의', due, day} */
function parseDue(text) {
  return null;   // 글에서 날짜를 읽어 기한으로 잡던 것: 기한을 빼면서 끔
  var n = now(), t = text, date = null, time = null, m;
  m = /(^|\s)(오늘|내일|모레)(?=\s|$)/.exec(t);
  if (m) { date = d0(n) + { '오늘': 0, '내일': 1, '모레': 2 }[m[2]] * DAY; t = t.replace(m[0], ' '); }
  else {
    m = /(^|\s)(\d{1,2})\/(\d{1,2})(?=\s|$)/.exec(t) || /(^|\s)(\d{1,2})월\s?(\d{1,2})일(?=\s|$)/.exec(t);
    if (m && +m[2] >= 1 && +m[2] <= 12 && +m[3] >= 1 && +m[3] <= 31) {
      var d = new Date(n); d.setHours(0, 0, 0, 0); d.setMonth(+m[2] - 1, +m[3]);
      if (d.getTime() < d0(n) - 180 * DAY) d.setFullYear(d.getFullYear() + 1);
      date = d.getTime(); t = t.replace(m[0], ' ');
    }
  }
  m = /(^|\s)(오전|오후)?\s?(\d{1,2}):(\d{2})(?=\s|$)/.exec(t) || /(^|\s)(오전|오후)?\s?(\d{1,2})시(?:\s?(\d{1,2})분)?(?=\s|$)/.exec(t);
  if (m && +m[3] <= 24 && (+m[4] || 0) < 60) {
    var h = +m[3]; if (m[2] === '오후' && h < 12) h += 12; if (m[2] === '오전' && h === 12) h = 0;
    time = h * HOUR + (+m[4] || 0) * MIN; t = t.replace(m[0], ' ');
  }
  if (date == null && time == null) return null;
  t = t.replace(/\s+/g, ' ').trim();
  if (!t) return null;
  if (time == null) return { text: t, due: endOfDay(date), day: 1 };
  return { text: t, due: (date == null ? d0(n) : date) + time, day: 0 };
}
function dueLabel(due, day) { return day ? dayWord(due) : fmtWhen(due); }

/* ───────── 틀을 고쳤을 때 건에 반영 ───────── */
function usedRecords(c, stepId) {
  return itemsOf(c.id).some(function (i) { return i.stepId === stepId; }) || logsOf(c.id).some(function (l) { return l.stepId === stepId && l.from !== 'sys'; });
}
function applyTemplate(tpl, oldSteps) {
  var oldIds = {}; oldSteps.forEach(function (s) { oldIds[s.id] = 1; });
  var newIdx = {}; tpl.steps.forEach(function (s, i) { newIdx[s.id] = i; });
  Object.keys(IX.cs).forEach(function (k) {
    var c = IX.cs[k]; if (c.tplId !== tpl.id) return;
    var by = {}; c.steps.forEach(function (s) { if (s.tid) by[s.tid] = s; });
    // 틀 순서에서 가장 뒤에 있는 '지나간' 단계 위치
    var passed = -1; tpl.steps.forEach(function (t, i) { var s = by[t.id]; if (s && (s.st === 'done' || s.st === 'doing')) passed = i; });
    var out = tpl.steps.map(function (t, i) {
      var s = by[t.id];
      if (s) { if (!s.own) { s.no = t.no; s.name = t.name; s.phase = t.phase; s.star = t.star; s.note = t.note; } delete s.orphan; return s; }
      var st = 'todo';
      if (t.splitFrom && by[t.splitFrom]) { var o = by[t.splitFrom].st; st = (o === 'done' || o === 'skip') ? o : 'todo'; }
      else if (i < passed) st = 'skip';
      return { id: uid(), tid: t.id, no: t.no, name: t.name, phase: t.phase, star: t.star, note: t.note, st: st };
    });
    // 이 건에만 있던 단계와, 틀에서 빠졌지만 기록이 붙은 단계는 앞 이웃 뒤에 남김
    var prev = null;
    c.steps.forEach(function (s) {
      var linked = s.tid && newIdx[s.tid] != null;
      if (linked) { prev = s; return; }
      var gone = s.tid && oldIds[s.tid];
      if (gone) { if (!(usedRecords(c, s.id) || s.st === 'done' || s.st === 'doing')) return; s.orphan = 1; }
      var at = prev ? out.indexOf(prev) + 1 : 0;
      out.splice(at, 0, s); prev = s;
    });
    c.steps = out; touch('cases', c);
  });
}

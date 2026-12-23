/* ───────── 금주 변경사항 탭 (수주 12/20 사용자: "금주 변경사항 탭을 하나 만들어서, 내가 이번주에 대시보드에서 내용 바꾼걸 업체별, PO별, 항차별 다 기입해놔 …
 *   접었다 폈다 이런거 말고 … 단가를 36600에서 40000불 이런식으로. 값이 바뀐 것들. 바뀐 히스토리도 보이게 다 히스토리 남겨놔줘 …
 *   매주 목요일에 … 주요한 내용들을 골라내서 이번주 MAJOR PJT 시트를 새로 업데이트할거야") ─────────
 * 위쪽 크롬 탭(ui.tplView 6). 한 주 = 목요일 0시 ~ 수요일 끝(사용자 12/20 "ㅇㅇ" = 목~수, 목요일에 정리하니까). ‹ › 로 지난 주.
 * 기록 = 자료를 바꾸는 모든 일(change · quietChange, 20-store.js)이 끝날 때 바뀌기 전 자료(되돌리기 칸에 쌓인 것)와 견줘서
 *   업체 · P\u004f · 항차 · 할 일 줄의 칸마다 "옛 값 → 새 값 + 날짜 · 시간"을 한 줄씩. 자료 = doc.meta 안 따로 된 기록 { id: 'wk:…' } 한 줄 = 바뀐 것 하나
 *   (기록마다 따로라 여러 기기에서 써도 안 섞이고 안 덮임). Ctrl+Z로 되돌리면 그 기록도 같이 빠짐(같은 되돌리기 한 번).
 * 같은 칸을 30초 안에 또 고치면(오타 고침) 한 줄로 합침. 칸마다 이번 주 흐름 전부: 36,600 → 40,000 (12.18 14:20) → 42,000 (12.19 09:10).
 * 보이는 것: 업체 > P\u004f > 항차(> 할 일 줄) 묶음, 늘 펼쳐 둔 글(접기 없음), 위에서부터 번호. 가져오기 · 모듈 틀은 기록 안 함. 12주 지난 기록은 치움 */
var WK_KEEP = 12, WK_MERGE = 30000, WK_SKIP = 0, WK_HINT = null, WK_NOTE = null;
/* 지금 고친 칸(바꿈 이벤트가 난 칸): 모델 줄 · Main Tool 카드를 처음 저장할 때 화면에만 보이던 값(기본 인렛 4, 스펙 탭 값, 옛 자리 값)이 같이 저장되는데, 그건 사람이 바꾼 게 아니라서 뺄 때 씀 */
if (typeof window !== 'undefined') window.addEventListener('change', function (e) {
  var el = e.target && e.target.closest && e.target.closest('[data-c]'); if (!el) return;
  wkHintSet(el);
}, true);
function wkHintSet(el) { WK_HINT = { id: el.getAttribute('data-id') || '', k: el.getAttribute('data-k'), f: el.getAttribute('data-f') || '', j: el.getAttribute('data-j'), t: Date.now(), el: el }; }
if (typeof window !== 'undefined') window.addEventListener('keydown', function (e) {   // Enter · Tab으로 저장하는 칸(바꿈 이벤트보다 저장이 먼저, 저장 처리보다 먼저 듣게 window)
  if ((e.key !== 'Enter' && e.key !== 'Tab') || e.isComposing) return;
  var el = e.target && e.target.closest && e.target.closest('[data-c]'); if (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) wkHintSet(el);
}, true);
function wkHintAt(id, i, f, j) {   // 이 칸이 지금 고친 칸인가(힌트 없으면 모름 = 참)
  var h = WK_HINT; if (!h || h.id !== id || Date.now() - h.t > 3000) return null;
  var hf = h.f === 'lo' || h.f === 'hi' ? 'chT' : h.f;
  return String(h.k) === String(i) && hf === f && (j == null || h.j == null || String(h.j) === String(j));
}
var WK_CASE = {
  name: '이름', pjStg: 'RFQ / P\u004f 단계', pjRfqD: 'RFQ 접수일', pjPo: 'P\u004f No.', pjPoD: 'P\u004f 날짜', pjPoKind: 'P\u004f 종류', pjKind: '제품', qty: '수량', model: '모델',
  date: '희망 도착일', pjShip: '공장(GST) 예상 출하일', pjEta: '도착 예정', pjMail: '메일 일정', pjAcc: '30% 승인', pjPay1: '70% 대금', pjPay2: '30% 대금',
  mode: '운송', pjInco: '인코텀즈', pjSplit: '도착지', pjSets: '항차 수', pjAgent: '고객사', pjEndU: 'End-user', pjEuSame: 'End-user', pjCuT: '고객 구분',
  pjCountry: '국가명', pjPlace: '도시명', pjPlant: '공장명', pjFab: '팹명', pjTool: 'Main Tool', pjProc: 'Process', pjCh: '채널 수', pjInlet: '인렛 수',
  pjGoal: 'P\u004f 목표', pjWhy: '배경 (Goal)', pjProb: '해결할 문제', pjProb2: '해결할 문제', pjProb3: '해결할 문제', pjProb4: '해결할 문제',
  pjPoNt: 'P\u004f 메모', pjRmk: 'Remarks', pjEval: 'Eval. Period', pjPpl: '담당자', pjPay: '결제 조건', pjShipTo: '배송지', pjItem: '모델 · 수량', pjNm: '이름', pjHl: '상황',
  stage: '단계', closed: '닫기', desc: '설명', ref: '참고', urg: '급한 정도', memo: '메모',
  pjShipDone: '출하 상태', pjArrDone: '도착 상태', suWhen: 'Set-up 시기', suTeam: 'Set-up 지원 팀', suPpl: 'Set-up 인원', suSt: 'Set-up 상태',   // 수주 110
  suRep: 'Set-up 고객사향 일정 컨펌 메일 발송', suSentAt: 'Set-up 메일 보낸 날짜', suRepAt: 'Set-up 회신 받은 날짜', suBook: 'Set-up 항공권 · 호텔 예약', suFix0: 'Set-up 확정 일정 시작', suFix1: 'Set-up 확정 일정 끝',   // 수주 114 상세일정(65-sud.js)
  pjCarr: '운송사(선사)', pjMawb: 'MAWB', pjHawb: 'HAWB', pjBl: 'B/L 번호'   // 수주 113 운송장
};
var WK_ITEM = { text: '내용', side: '상태', who: '누구 답', due: '날짜', pids: '담당', urg: '급한 정도', fail: '안 됨', kind: '종류', dept: '부서', when: '언제', at: '일어난 날', par: '윗줄과 동시에', ended: '끝냄' };
var WK_CO = { name: '업체 이름', memo: '업체 메모' };
var WK_MOD = { m: '모델명', q: '판매 수량', up: '단가', plm: 'PLM Code', mt: '물리는 Main Tool', w: '방식', cap: '최대 처리 용량', gs: '처리 가스', nf: '세정 가스(NF3)', slm: '총 배기량', 'in': '인렛 수', ch: '채널 수', x: '비고', u: '기타 수', cn: '칠러 연결', chQ: '확인 필요', chT: '온도', chL: '위치', chM: '제어', chW: 'Switching' };
var WK_SUC = { t: '팀', n: '인원', nm: '이름', lv: '세부' };   // Set-up 출장 인원 줄(65-sud.js suCrew)
var WK_SUP = { t: '내용', ok: '체크', lv: '하위' };   // Set-up 현장 대응 계획 줄(suPlan)
var WK_TOOL = { t: '장비명', chm: '사용 챔버 수', p: 'Process', s: '공정', sp: '공정', ch: '채널 수', inl: '인렛 수', cn: '연결', slm: '총 배기량', chQ: '확인 필요', chT: '온도', chL: '위치', chM: '제어', chW: 'Switching' };
var WK_VAL = {
  side: { me: '내 차례', wait: '기다림', done: '끝냄' }, who: { 'in': '내부', cu: '고객' }, urg: { r: '빨강', y: '노랑', g: '초록' },
  mode: { sea: '해운', air: '항공' }, pjSplit: { '1': '상이' }, pjEuSame: { '1': '고객사와 동일' }, pjCuT: { end: 'End-user', agent: 'Agent' }, nf: { '1': '포함' },
  pjShipDone: { '1': '출하 완료' }, pjArrDone: { '1': '도착 완료' }, suSt: { plan: '예정', done: '완료' },
  suRep: { wait: '발송완료(회신 대기중)', sent: '발송완료(회신 대기중)', got: '회신 받음' }, suBook: { '1': '예약 끝' }, ok: { '1': '끝냄' }
};
function wkWeek0(t) { var d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() - 4 + 7) % 7); return d.getTime(); }   // 그 주 목요일 0시
function wkAdd(t, n) { var d = new Date(t); d.setDate(d.getDate() + n); return d.getTime(); }
function wkDay(t) { var d = new Date(t); return d.getFullYear() + '.' + (d.getMonth() + 1) + '.' + d.getDate() + '(' + WD[d.getDay()] + ')'; }
function wkWhen(t) { return wkDay(t) + ' ' + fmtHM(t); }
function wkZ0(v) { return v === '1970.1.1(목)' ? '' : v; }   // 191 전에 잘못 적힌 "날짜 없음"
function wkEsc(v) { return v === '' ? '<span class="wkz">(빈 칸)</span>' : esc(v); }
/* 값 → 보이는 글 */
function wkFmt(k, v, cn) {
  if (k === 'pjStg' && cn === 'cases') return v === 'rfq' ? 'RFQ' : 'P\u004f';   // 없으면 P\u004f
  if (v == null || v === '' || v === false) return '';
  if (Array.isArray(v)) return cn === 'items' && k === 'pids' ? v.map(function (id) { var p = IX.person && IX.person[id]; return p ? p.name : ''; }).filter(Boolean).join(', ') : v.filter(function (x) { return x !== '' && x != null && typeof x !== 'object'; }).join(', ');
  if (typeof v === 'object') return '';
  var s = String(v), M = WK_VAL[k];
  if (cn === 'items' && k === 'kind') return s === 'ev' ? '일어난 일' : s === 'if' ? '만약' : '할 일';
  if (M && M[s]) return M[s];
  if (k === 'pjKind' && typeof pjKindName === 'function') return pjKindName(s) || s;
  if (k === 'pjPoKind' && typeof PJ_POKIND !== 'undefined') { var o = PJ_POKIND.filter(function (x) { return x[0] === s; })[0]; if (o) return o[1]; }
  if ((k === 'pjPay1' || k === 'pjPay2') && typeof PJ_PAY_O !== 'undefined') { var q = PJ_PAY_O.filter(function (x) { return x[0] === s; })[0]; if (q) return q[1]; }
  if (k === 'stage' && typeof sjStageName === 'function') return sjStageName(s) || s;
  if (k === 'pjHl' && typeof pjHlName === 'function') return pjHlName(s) || s;
  if (/^\d+$/.test(s)) { if (k === 'ch' || k === 'pjCh') return s + '채널'; if (k === 'in' || k === 'inl' || k === 'pjInlet') return s + '인렛'; if (k === 'chm') return s + '챔버'; }   // 수주 128: 화면 칸과 같은 글(2 → 2채널)
  if (k === 'up') { var n = typeof pohNum === 'function' ? pohNum(s) : +s; return n == null || isNaN(n) ? s : '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 }); }
  if (!v && /^(due|ended|doneAt|cday|at)$/.test(k)) return '';   // 0 = 날짜 없음("1970.1.1(목) → …"로 적혔음, 검사 F319)
  if (k === 'due' || k === 'ended' || (typeof v === 'number' && v > 1e12)) return wkDay(+v);
  if (/^\d{4}[-.]\d{1,2}[-.]\d{1,2}$/.test(s)) { var a = s.split(/[-.]/); return wkDay(new Date(+a[0], +a[1] - 1, +a[2]).getTime()); }   // 날짜 = 연도 · 요일까지
  if (v === true || s === '1' && /^(fail|par|closed)$/.test(k)) return '예';
  return s.replace(/\s*\n\s*/g, ' / ');
}
/* 한 기록(업체 · P\u004f/항차 · 할 일 줄)의 칸들 견주기 → [{p, l, a, b}] */
function wkFields(cn, o, r) {
  var out = [], D = cn === 'cases' ? WK_CASE : cn === 'items' ? WK_ITEM : WK_CO;
  var keys = Object.keys(Object.assign({}, o, r));
  keys.forEach(function (k) {
    var lab = D[k] || (cn === 'cases' && /^dest\d*$/.test(k) ? '도착지' + (k === 'dest' ? '' : ' #' + (+k.slice(4) + 1)) : '');
    if (cn === 'cases' && (k === 'pjMods' || k === 'pjTools' || k === 'pjChT' || k === 'pjPlm')) return;
    if (!lab) return;
    var a = wkFmt(k, o[k], cn), b = wkFmt(k, r[k], cn); if (a !== b) out.push({ p: k, l: lab, a: a, b: b });
  });
  if (cn === 'cases' && String(o.pjEuSame || '') !== String(r.pjEuSame || '')) {   // End-user 는 값 둘(고객사와 동일 | 직접 적은 이름)이 한 칸 → 한 줄로(r20, 검사 F044: "고객사와 동일 → (빈 칸)", "(빈 칸) → 이름" 두 줄로 적혔음)
    var eu = function (x) { return String(x.pjEuSame || '') === '1' ? '고객사와 동일' : wkFmt('pjEndU', x.pjEndU, cn); }, ea = eu(o), eb = eu(r);
    out = out.filter(function (x) { return x.p !== 'pjEuSame' && x.p !== 'pjEndU'; }); if (ea !== eb) out.push({ p: 'pjEndU', l: D.pjEndU, a: ea, b: eb });
  }
  if (cn === 'cases') {
    wkList(wkTake(o.pjMods, r.pjMods, o.pjTools), r.pjMods, 'pjMods', '모델', WK_MOD, out, !Array.isArray(o.pjMods), r.id);
    wkList(o.pjTools, r.pjTools, 'pjTools', 'Main Tool', WK_TOOL, out, false, r.id);
    if (o.suCrew || r.suCrew) wkList(Array.isArray(o.suCrew) ? o.suCrew : o.suTeam || o.suPpl ? [{ t: String(o.suTeam || ''), n: String(o.suPpl || '') }] : [], r.suCrew, 'suCrew', 'Set-up 출장 인원', WK_SUC, out, false, r.id);   // 옛 판 값(지원 팀 · 인원) = 첫 줄로 견줌(옮겨진 것은 바뀐 게 아님)
    if (o.suPlan || r.suPlan) wkList(o.suPlan, r.suPlan, 'suPlan', 'Set-up 현장 대응 계획', WK_SUP, out, false, r.id);
    var A = o.pjChT || [], B = r.pjChT || [];
    for (var j = 0; j < Math.max(A.length, B.length); j++) { var a = wkFmt('chT', A[j]), b = wkFmt('chT', B[j]); if (a !== b) out.push({ p: 'pjChT.' + j, l: 'Ch' + (j + 1) + ' 온도', a: a, b: b }); }
  }
  return out;
}
/* 모델 줄 칠러 채널 · 스크러버 사양을 처음 고칠 때 옛 자리(Main Tool 카드) 값이 모델 줄로 옮겨짐(55-pohead pohMChTake · pohMScSave) → 옮겨진 값은 바뀐 게 아님: 옛 자리 값을 '전'으로 */
function wkTake(A, B, T) {
  if (!Array.isArray(A) || !Array.isArray(B)) return A;
  T = Array.isArray(T) ? T : [];
  return A.map(function (x, i) {
    var y = B[i]; if (!x || !y) return x;
    var t = T.filter(function (z) { return String(z.t || '').trim() && String(z.t || '').trim() === String(x.mt || '').trim(); })[0] || (A.length === 1 && !String(x.mt || '').trim() ? T[0] : null) || {}, o = Object.assign({}, x);
    if (!x.chs && y.chs) ['cn', 'chT', 'chL', 'chM', 'chW', 'chQ'].forEach(function (f) { if (t[f] != null && t[f] !== '') o[f] = t[f]; });
    if (!x.scs && y.scs) { o.gs = t.s || ''; o.nf = t.nf3 ? '1' : ''; o.slm = t.slm || ''; }
    return o;
  });
}
/* 모델 줄 · Main Tool 카드: 줄 하나 더함 / 뺌은 한 줄로, 나머지는 줄마다 칸마다. first = 처음 저장(그 전엔 화면에서 모아 보여 주던 모델 · 수량)이면 모델명 · 수량은 안 셈 */
function wkList(A, B, key, nm, D, out, first, rid) {
  A = Array.isArray(A) ? A : []; B = Array.isArray(B) ? B : [];
  var J = function (x) { return JSON.stringify(x || {}); }, name = function (x) { return String((x && (x.m || x.t)) || '').trim(); };
  if (B.length === A.length + 1 && A.every(function (x, i) { return J(x) === J(B[i]); }) && !first) { var n = B[B.length - 1]; out.push({ p: key + '.' + A.length, l: nm + ' ' + B.length + ' 추가', a: '', b: name(n) || '추가됨', ev: 'add' }); return; }
  if (A.length === B.length + 1) for (var j = 0; j < A.length; j++) { var R = A.slice(0, j).concat(A.slice(j + 1)); if (R.every(function (x, i) { return J(x) === J(B[i]); })) { out.push({ p: key + '.' + j, l: nm + ' ' + (j + 1) + ' 삭제함', a: name(A[j]) || '(이름 없음)', b: '', ev: 'del' }); return; } }
  for (var i = 0; i < Math.max(A.length, B.length); i++) {
    var x = A[i] || {}, y = B[i] || {}, who = nm + ' ' + (i + 1) + (name(y) || name(x) ? ' ' + (name(y) || name(x)) : '');
    Object.keys(Object.assign({}, x, y)).forEach(function (k) {
      if (!D[k] || (first && (k === 'm' || k === 'q'))) return;
      if (Array.isArray(x[k]) || Array.isArray(y[k])) {
        var P = x[k] || [], Q = y[k] || [];
        for (var c = 0; c < Math.max(P.length, Q.length); c++) { var a1 = wkFmt(k, P[c]), b1 = wkFmt(k, Q[c]); if (a1 !== b1 && !(k === 'plm' && !a1 && plmWas(b1)) && !(k !== 'plm' && a1 === '' && wkHintAt(rid, i, k, c) === false)) out.push({ p: key + '.' + i + '.' + k + '.' + c, l: who + (k === 'plm' ? ' · PLM Code ' + (c + 1) : ' · Ch' + (c + 1) + ' ' + D[k]), a: a1, b: b1 }); }
        return;
      }
      var a = wkFmt(k, x[k]), b = wkFmt(k, y[k]); if (a !== b && !(a === '' && wkHintAt(rid, i, k) === false)) out.push({ p: key + '.' + i + '.' + k, l: who + ' · ' + D[k], a: a, b: b });
    });
  }
}
/* 이 기록이 어디 것인지(업체 · P\u004f · 항차) + 그때 이름 */
function wkWhere(cn, r) {
  var o = { co: '', po: '', lot: '', coN: '', poN: '', lotN: '', it: '' }, c = null;
  if (cn === 'companies') { o.co = r.id; o.coN = r.name || ''; return o; }
  if (cn === 'items') { c = IX.cs[r.caseId] || (doc.cases.filter(function (x) { return x.id === r.caseId; })[0]); o.it = r.id; o.itN = oneLine(r.text || ''); if (!c) return null; }
  else c = r;
  var lot = isLot(c) ? c : null, po = lot ? (IX.cs[c.parent] || doc.cases.filter(function (x) { return x.id === c.parent; })[0]) : c;
  if (!po) return null;
  o.co = po.companyId || c.companyId || ''; o.po = po.id; o.poN = wkPoName(po);
  if (lot) { o.lot = lot.id; o.lotN = wkLotName(lot); }
  var co = IX.company[o.co]; o.coN = co ? co.name : '';
  return o;
}
function wkPoName(c) { var n = typeof sjPoNum === 'function' ? sjPoNum(c) : ''; return n ? 'P\u004f No. ' + n : (c.name || 'P\u004f'); }
function wkLotName(l) { var p = IX.cs[l.parent]; if (p && typeof pohLotLab === 'function') { var L = lotsOfOrder(p), i = L.indexOf(l); if (i >= 0) return pohLotLab(l, i); } return l.name || '항차'; }
function wkSkipCase(c) { return !c || c.companyId === (typeof TPL_CO !== 'undefined' ? TPL_CO : '') || (IX.company[c.companyId] && IX.company[c.companyId].hid); }
/* change() 끝에서: before = 바꾸기 전 자료(JSON 글) */
function wkLogAfter(before) {
  if (!SJ || WK_SKIP || !before) return;
  try { if (typeof rfqAfterEdit === 'function') rfqAfterEdit(WK_HINT); } catch (e) {}   // RFQ 값 표시 · 대조 풀기(64-rfq.js)
  try { wkDiff(snapDoc(before)); } catch (e) {}
  if (WK_NOTE) { var c = IX.cs[WK_NOTE.r], w = c && !wkSkipCase(isLot(c) ? IX.cs[c.parent] : c) && wkWhere('cases', c); if (w) { var t = now(); wkPut(Object.assign({ k: 'cases', r: c.id, p: '', l: WK_NOTE.l + ' · P\u004f와 같음 확인', a: WK_NOTE.v, b: WK_NOTE.v, ev: 'ok' }, w), t); } WK_NOTE = null; }   // 우클릭 "P\u004f와 같음 확인"(값은 그대로라 견줘서는 안 나옴)
  WK_HINT = null;
}
function wkDiff(P) {
  var t = now(), E = [], poMod = {}, hidCo = {}, PC = {};
  doc.companies.forEach(function (x) { if (x.hid) hidCo[x.id] = 1; });
  (P.cases || []).forEach(function (x) { PC[x.id] = x; });
  var caseOk = function (c) { return c && !hidCo[c.companyId] && c.companyId !== (typeof TPL_CO !== 'undefined' ? TPL_CO : ''); };
  var added = { cases: 0, items: 0 }, addIt = [];
  ['companies', 'cases', 'items'].forEach(function (cn) {
    var pm = {}; (P[cn] || []).forEach(function (r) { pm[r.id] = r; });
    doc[cn].forEach(function (r) {
      var o = pm[r.id];
      if (cn === 'companies' && r.hid) return;
      if (cn === 'cases' && !caseOk(r)) return;
      if (cn === 'items') { var ic = IX.cs[r.caseId] || PC[r.caseId]; if (!caseOk(ic)) return; }
      if (o && JSON.stringify(o) === JSON.stringify(r)) return;
      var w = wkWhere(cn, r); if (!w) return;
      var nmOf = cn === 'companies' ? '업체' : cn === 'items' ? '줄' : isLot(r) ? '항차' : 'P\u004f';
      if (!o || (o.del && !r.del)) { if (r.del) return; if (cn === 'items') { addIt.push([r, w]); return; } added[cn] = (added[cn] || 0) + 1; E.push(Object.assign({ k: cn, r: r.id, p: '', l: nmOf + (o ? ' 되살림' : ' 추가'), a: '', b: cn === 'companies' ? r.name || '' : cn === 'cases' ? (isLot(r) ? w.lotN : w.poN) : '', ev: o ? 'res' : 'add' }, w)); return; }
      if (r.del && !o.del) { if (cn === 'items' && !IX.cs[r.caseId] || cn === 'cases' && isLot(r) && !IX.cs[r.parent]) return; E.push(Object.assign({ k: cn, r: r.id, p: '', l: nmOf + ' 삭제함', a: cn === 'items' ? oneLine(r.text || '') : cn === 'companies' ? r.name || '' : isLot(r) ? w.lotN : w.poN, b: '', ev: 'del' }, w)); return; }
      if (r.del) return;
      if (cn === 'cases' && r.pjMv && !o.pjMv && Array.isArray(o.pjMods)) { var L0 = (P.cases || []).filter(function (l) { return l.parent === o.id && isLot(l) && !l.del; }).sort(function (a, b) { return (a.order || 0) - (b.order || 0) || (a.c || 0) - (b.c || 0); }); o.pjMods = o.pjMods.map(function (x) { return Object.assign({}, x); }); pohChRead(o, L0, o.pjMods); }   // 옛 자료를 처음 적을 때 모델 줄에 옮겨 적힌 채널 수(화면은 그대로)는 바뀐 게 아님
      var F = wkFields(cn, o, r);
      if (cn === 'cases' && !isLot(r) && !pohLots(r).length && (P.cases || []).some(function (l) { return l.parent === r.id && isLot(l) && !l.del; })) F = F.filter(function (f) { return !/^(pjMods|model$|qty$|pjKind$)/.test(f.p); });   // 마지막 항차가 빠질 때 P/O 에 옮겨 적은 모델 · 수량 · 제품(55-pohead pohLotKeep, 화면은 그대로)은 바뀐 게 아님
      if (cn === 'cases' && !isLot(r) && F.some(function (f) { return /^pjMods/.test(f.p); })) poMod[r.id] = 1;
      F.forEach(function (f) { E.push(Object.assign({ k: cn, r: r.id, p: f.p, l: f.l, a: f.a, b: f.b, ev: f.ev || '' }, w)); });
    });
  });
  /* 따라 바뀐 값(모델 줄을 고치면 P\u004f 모델 · 수량 · 항차 모델 · 수량 · 이름이 저절로) · 이름표에서 고친 P\u004f No.에 따라 바뀐 이름은 빼고 사람이 고친 것만 */
  var poNo = {}; E.forEach(function (e) { if (e.k === 'cases' && e.p === 'pjPo') poNo[e.r] = 1; });
  E = E.filter(function (e) {
    if (e.k !== 'cases' || e.ev) return true;
    var c = IX.cs[e.r]; if (!c) return true;
    if (!isLot(c) && poMod[c.id] && /^(model|qty|pjItem|pjTool|pjProc|pjCh|pjInlet)$/.test(e.p)) return false;
    if (!isLot(c) && /^(pjTool|pjProc)$/.test(e.p) && Array.isArray(c.pjTools)) return false;
    if (/^(pjItem|pjNm)$/.test(e.p) && poNo[e.r] && !e.a && PC[e.r] && e.b === String(PC[e.r].name || '').trim()) return false;   // PO No. 를 적으며 이름이 "이름" 칸으로 옮겨진 것 = 바뀐 게 아님(검사 F371)
    if (e.p === 'name' && (poNo[e.r] || isLot(c) && E.some(function (x) { return x.r === e.r && x.p !== 'name'; }) || isLot(c) && poMod[c.parent])) return false;
    if (isLot(c) && poMod[c.parent] && /^(model|qty|pjCh|pjInlet|pjKind|name)$/.test(e.p)) return false;
    if (isLot(c) && E.some(function (x) { return x.r === c.parent && x.p === e.p && x.b === e.b; })) return false;   // PO에서 고른 값이 항차로 따라감(제품 등) = PO 한 줄만
    return true;
  });
  /* 줄 추가: 한 번에 여럿(복제 · 틀 깔기)이면 묶어서 한 줄 */
  if (addIt.length > 4) { var g = {}; addIt.forEach(function (x) { var k = x[1].lot || x[1].po; (g[k] = g[k] || []).push(x); }); Object.keys(g).forEach(function (k) { var L = g[k], w = L[0][1]; E.push(Object.assign({ k: 'items', r: 'n:' + k + ':' + t, p: '', l: '줄 ' + L.length + '개 추가', a: '', b: L.slice(0, 3).map(function (x) { return oneLine(x[0].text || ''); }).filter(Boolean).join(', ') + (L.length > 3 ? ' …' : ''), ev: 'add' }, w, { it: '', itN: '' })); }); }
  else addIt.forEach(function (x) { E.push(Object.assign({ k: 'items', r: x[0].id, p: '', l: '줄 추가', a: '', b: oneLine(x[0].text || ''), ev: 'add' }, x[1])); });
  if (!E.length) return;
  E.forEach(function (e) { wkPut(e, t); });
  wkTrim(t);
}
function wkRecs() { return doc.meta.filter(function (r) { return !r.del && typeof r.id === 'string' && r.id.indexOf('wk:') === 0 && r.at; }); }
function wkPut(e, t) {
  if (!e.ev && e.k === 'items' && e.p === 'text') for (var j = doc.meta.length - 1; j >= 0; j--) {   // 막 만든 줄을 30초 안에 이어 씀(다른 앱에 갔다 와서 마저 침) = "줄 추가" 한 줄로
    var y = doc.meta[j]; if (!y || y.del || typeof y.id !== 'string' || y.id.indexOf('wk:') !== 0) continue; if (t - y.at > WK_MERGE) break;
    if (y.r === e.r && y.ev === 'add' && !y.a && oneLine(String(e.a || '')) === y.b) { y.b = oneLine(String(e.b || '')); y.at = t; touch('meta', y); return; }
  }
  if (!e.ev && e.p) {   // 같은 칸을 30초 안에 또 고침(오타 고침) = 한 줄로
    for (var i = doc.meta.length - 1; i >= 0; i--) {
      var x = doc.meta[i]; if (!x || x.del || typeof x.id !== 'string' || x.id.indexOf('wk:') !== 0) continue;
      if (t - x.at > WK_MERGE) break;
      if (x.r === e.r && x.p === e.p && !x.ev && x.b === e.a) {
        x.b = e.b; x.at = t; x.l = e.l;
        if (x.a === x.b) x.del = 1;
        touch('meta', x); return;
      }
    }
  }
  var r = Object.assign({ id: 'wk:' + uid(), at: t }, e); delete r.u;
  put('meta', r);
}
function wkTrim(t) { var lim = wkAdd(wkWeek0(t), -7 * WK_KEEP); doc.meta.forEach(function (x) { if (!x.del && typeof x.id === 'string' && x.id.indexOf('wk:') === 0 && (x.at || 0) < lim) { x.del = 1; touch('meta', x); } }); }

/* ───── 화면 ───── */
function wkTab() { return '<button type="button" role="tab" class="ctab wktab" data-a="wkView" data-tab="chg" aria-selected="' + (ui.tplView === 6) + '" title="이번 주(목~수)에 Dashboard에서 바꾼 값 · 흐름">' + esc(tabLab('chg', '금주 변경사항')) + '</button>'; }
/* 한 주 기록 → 업체 > P\u004f > 항차 묶음 [{co, coN, P:[{po, poN, rows, L:[{lot, lotN, rows}]}]}], 칸마다 흐름 */
function wkTree(w0) {
  var w1 = wkAdd(w0, 7), R = wkRecs().filter(function (x) { return x.at >= w0 && x.at < w1; }).sort(function (a, b) { return a.at - b.at; });
  var C = {}, co = [], cos = companies(), cOrd = {}; cos.forEach(function (x, i) { cOrd[x.id] = i; });
  var row = function (arr, x) {
    var k = x.ev ? x.id : x.r + '|' + x.p, f = arr.filter(function (y) { return y.k === k; })[0];
    if (!f) { f = { k: k, l: x.l, it: x.it ? x.itN : '', itId: x.it || '', ev: x.ev, v0: wkZ0(x.a), S: [], at: x.at }; arr.push(f); }
    f.S.push({ v: wkZ0(x.b), at: x.at, a: wkZ0(x.a) }); f.l = x.l; if (x.it) f.it = x.itN;
  };
  R.forEach(function (x) {
    var cid = x.co || '?';
    var g = C[cid]; if (!g) { g = C[cid] = { co: cid, coN: (IX.company[cid] || {}).name || x.coN || '(업체 없음)', rows: [], P: {}, PL: [] }; co.push(g); }
    if (!x.po) { row(g.rows, x); return; }
    var p = g.P[x.po]; if (!p) { var pc = IX.cs[x.po]; p = g.P[x.po] = { po: x.po, poN: pc ? wkPoName(pc) : x.poN, gone: !pc, rows: [], L: {}, LL: [], ord: pc ? pc.order || 0 : 1e9 }; g.PL.push(p); }
    if (!x.lot) { row(p.rows, x); return; }
    var l = p.L[x.lot]; if (!l) { var lc = IX.cs[x.lot]; l = p.L[x.lot] = { lot: x.lot, lotN: lc ? wkLotName(lc) : x.lotN, gone: !lc, rows: [], ord: lc && IX.cs[x.po] ? lotsOfOrder(IX.cs[x.po]).indexOf(lc) : 1e9 }; p.LL.push(l); }
    row(l.rows, x);
  });
  co.sort(function (a, b) { return (a.co in cOrd ? cOrd[a.co] : 1e9) - (b.co in cOrd ? cOrd[b.co] : 1e9); });
  co.forEach(function (g) { g.PL.sort(function (a, b) { return a.ord - b.ord; }); g.PL.forEach(function (p) { p.LL.sort(function (a, b) { return a.ord - b.ord; }); }); });
  var nr = 0; co.forEach(function (g) { nr += g.rows.length; g.PL.forEach(function (p) { nr += p.rows.length; p.LL.forEach(function (l) { nr += l.rows.length; }); }); });
  return { G: co, n: R.length, nr: nr };
}
/* 칸 하나의 이번 주 흐름: 처음 값 → 값 (날짜 · 시간) → … 마지막 값이 진하게 */
function wkFlowHtml(f) {
  if (f.ev) { var s = f.S[f.S.length - 1]; return '<span class="wkev wk-' + f.ev + '">' + (f.ev === 'del' ? wkEsc(s.a) : wkEsc(s.v)) + '</span> <time class="wkt">' + wkWhen(s.at) + '</time>'; }
  var h = '<span class="wkv0">' + wkEsc(f.v0) + '</span>', n = f.S.length;
  f.S.forEach(function (s, i) {
    if (i && s.a !== f.S[i - 1].v) h += ' <span class="wkar">·</span> <span class="wkv0" title="다른 기기에서 바뀐 값">' + wkEsc(s.a) + '</span>';
    h += ' <span class="wkar">→</span> <span class="' + (i === n - 1 ? 'wkv1' : 'wkv0') + '">' + wkEsc(s.v) + '</span> <time class="wkt">' + wkWhen(s.at) + '</time>';   // 글 사이 띄어쓰기 = 끌어서 복사해도 읽히게
  });
  return h;
}
function wkRowsHtml(rows, no) {
  return rows.map(function (f) {
    var lab = (f.it ? '<span class="wkit" title="할 일 줄">「' + esc(f.it.length > 40 ? f.it.slice(0, 40) + '…' : f.it) + '」</span> ' : '') + esc(f.l);
    return '<li class="wkr"><span class="wkn">' + (++no.n) + '</span><span class="wkl">' + lab + '</span><span class="wkf">' + wkFlowHtml(f) + '</span></li>';
  }).join('');
}
function wkBoardHtml(cos) {
  var off = Math.max(0, ui.wkOff || 0), w0 = wkAdd(wkWeek0(now()), -7 * off), w1 = wkAdd(w0, 6), T = wkTree(w0), no = { n: 0 };
  var nav = '<div class="wknav"><button type="button" class="wkb" data-a="wkPrev"' + (off >= WK_KEEP ? ' disabled' : '') + ' title="지난 주">‹</button>' +
    '<span class="wkrng">' + wkDay(w0) + ' ~ ' + wkDay(w1) + (off ? '' : '<span class="wknow">이번 주</span>') + '</span>' +
    '<button type="button" class="wkb" data-a="wkNext"' + (off ? '' : ' disabled') + ' title="다음 주">›</button>' + (off ? '<button type="button" class="wkb wkthis" data-a="wkThis">이번 주로</button>' : '') +
    '<span class="wkcnt">' + (T.n ? T.nr + '줄 · 바꾼 횟수 ' + T.n + '번' : '') + '</span>' + (T.n ? '<button type="button" class="wkb wkcopy" data-a="wkCopy" title="이 주 내용을 글로 복사 (Major PJT에 붙여 넣기)">글로 복사</button>' : '') + '</div>';
  var body = T.G.length ? T.G.map(function (g, gi) {
    var h = '<section class="wkco"><h3 class="wkcoh"><span class="wkcon">' + (gi + 1) + '.</span>' + esc(g.coN) + '</h3>';
    if (g.rows.length) h += '<ol class="wkl0">' + wkRowsHtml(g.rows, no) + '</ol>';
    g.PL.forEach(function (p) {
      h += '<div class="wkpo"><h4 class="wkpoh">' + esc(p.poN) + (p.gone ? '<span class="wkgone">삭제됨</span>' : '') + '</h4>';
      if (p.rows.length) h += '<ol class="wkl0">' + wkRowsHtml(p.rows, no) + '</ol>';
      p.LL.forEach(function (l) { h += '<div class="wklot"><h5 class="wkloth">' + esc(l.lotN) + (l.gone ? '<span class="wkgone">삭제됨</span>' : '') + '</h5><ol class="wkl0">' + wkRowsHtml(l.rows, no) + '</ol></div>'; });
      h += '</div>';
    });
    return h + '</section>';
  }).join('') : '<p class="wkzero">' + (off ? '이 주에 바뀐 값이 없어.' : '이번 주에 바뀐 값이 아직 없어. Dashboard에서 값을 바꾸면 여기에 날짜 · 시간과 함께 쌓여.') + '</p>';
  var head = '<div class="bhead tplh"><div class="btitle"><h2 class="big">' + esc(tabLab('chg', '금주 변경사항')) + '</h2></div></div>';
  var rail = railHtml(cos).replace(/class="(ri\b[^"]*)"/g, function (m, k) { return 'class="' + k.replace(/ (on|cur|par)\b/g, '') + '"'; });
  return '<main class="main board tplv wkv' + (SJ ? sjMainCls() : '') + '">' + rail +
    '<section class="bpane">' + (SJ ? sjTabStrip() : '') + '<div class="scroll bscroll bd" data-sc="board">' + head + '<section class="mgw wkw">' + nav + '<div class="wkbody">' + body + '</div></section>' + pcvBar() + '<div class="bend" aria-hidden="true"></div></div></section></main>';
}
function wkGo(el, e, v) { if (e) e.stopPropagation(); closeFloat(); ui.tplView = 6; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = ''; ui.cur = null; ui.tplHot = 0; if (v != null) ui.wkOff = v; render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0; }
ACT.wkView = function (el, e) { wkGo(el, e, ui.tplView === 6 ? ui.wkOff : 0); };
ACT.wkPrev = function (el, e) { wkGo(el, e, Math.min(WK_KEEP, (ui.wkOff || 0) + 1)); };
ACT.wkNext = function (el, e) { wkGo(el, e, Math.max(0, (ui.wkOff || 0) - 1)); };
ACT.wkThis = function (el, e) { wkGo(el, e, 0); };
/* 글로 복사: 번호 · 업체 > P\u004f > 항차 · 칸: 처음 → 끝 (날짜 · 시간) */
function wkText() {
  var off = Math.max(0, ui.wkOff || 0), w0 = wkAdd(wkWeek0(now()), -7 * off), T = wkTree(w0), n = 0, L = ['금주 변경사항 ' + wkDay(w0) + ' ~ ' + wkDay(wkAdd(w0, 6))];
  var rows = function (R, ind) { R.forEach(function (f) { var s = f.S[f.S.length - 1], v = f.ev ? (f.ev === 'del' ? s.a : s.v) : [f.v0 || '(빈 칸)'].concat(f.S.map(function (x) { return (x.v || '(빈 칸)') + ' (' + wkWhen(x.at) + ')'; })).join(' → '); L.push(ind + (++n) + '. ' + (f.it ? '「' + f.it + '」 ' : '') + f.l + ': ' + v + (f.ev ? ' (' + wkWhen(s.at) + ')' : '')); }); };
  T.G.forEach(function (g, gi) { L.push(''); L.push((gi + 1) + '. ' + g.coN); rows(g.rows, '  '); g.PL.forEach(function (p) { L.push('  ' + p.poN); rows(p.rows, '    '); p.LL.forEach(function (l) { L.push('    ' + l.lotN); rows(l.rows, '      '); }); }); });
  return L.join('\n');
}
ACT.wkCopy = function (el, e) {
  if (e) e.stopPropagation();
  var t = wkText(), ok = function () { var b = document.querySelector('.wkcopy'); if (b) { var b0 = b.textContent; b.textContent = '✓ 복사했어'; b.classList.add('done'); setTimeout(function () { if (b.isConnected && b.classList.contains('done')) { b.textContent = b0; b.classList.remove('done'); } }, 1800); } toast('이 주 내용을 글로 복사했어 (' + t.split('\n').length + '줄)'); };
  try { navigator.clipboard.writeText(t).then(ok, function () { wkCopyOld(t); ok(); }); } catch (x) { wkCopyOld(t); ok(); }
};
function wkCopyOld(t) { var a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (x) {} a.remove(); }

/* ───────── Memo 탭 (수주 12/20 사용자: "아무거나 적을 수 있게 한줄한줄 하는 방식으로 Memo 탭 하나 만들어줘") ─────────
 * 위쪽 크롬 탭(ui.tplView 7). 줄마다 번호 · 쓴 날짜 · 시간(상시 "일잘러는 웬만한 건 시간 · 날짜, 넘버링은 기본") · 글.
 * 맨 아래 "여기에 입력하세요"에 쓰고 Enter = 한 줄 더하고 그 칸에 그대로(연달아 씀). 줄을 누르면 고침(Enter 저장, Shift+Enter · Alt+Enter 줄바꿈, Esc 취소), 고쳐도 쓴 날짜 그대로.
 * 우클릭 = 삭제하기(올리면 지울 줄 빨간 테), Ctrl+Z. 자료 = doc.meta 안 따로 된 기록 { id: 'memo', L: [{id, t, at}] }(공용 meta 기록과 안 섞이게) */
/* 수주 139 (12/21 사용자 "탭 하나만 더 추가해줘. Scrap Paper 이라고 이름 적고 빨간색 탭" · "지금 있는 memo처럼 막 적는 거"): Memo 와 같은 줄 방식, 자료만 따로 { id: 'scrap' }, 화면 = ui.tplView 8 */
function memoK() { return ui.tplView === 8 ? 'scrap' : 'memo'; }
function memoDef() { return memoK() === 'scrap' ? 'Scrap Paper' : 'Memo'; }
function memoRec(k) { k = k || memoK(); for (var i = 0; i < doc.meta.length; i++) if (doc.meta[i].id === k && !doc.meta[i].del) return doc.meta[i]; return null; }
function memoList(k) { var r = memoRec(k); return (r && Array.isArray(r.L) ? r.L : []).map(function (x) { return { id: String(x.id || ''), t: String(x.t || ''), at: +x.at || 0, ed: +x.ed || 0, dn: +x.dn || 0, w: String(x.w || ''), du: String(x.du || '') }; }); }
function memoPut(L, k) { var r = memoRec(k) || { id: k || memoK(), u: 0 }, u0 = r.u || 0; r.L = L.map(function (x) { var o = { id: x.id, t: x.t, at: x.at }; if (x.ed) o.ed = x.ed; if (x.dn) o.dn = x.dn; if (x.w) o.w = x.w; if (x.du) o.du = x.du; return o; });   /* ed = 마지막 업데이트 시각(12/20 사용자 "수정하면 최근 수정시각으로 떠야지") */ touch('meta', r); if (r.u <= u0) r.u = u0 + 1; }
function memoTab() { return '<button type="button" role="tab" class="ctab memotab" data-a="memoView" data-tab="memo" aria-selected="' + (ui.tplView === 7) + '" title="아무거나 한 줄씩 적는 곳">' + esc(tabLab(memoK(), memoDef())) + '</button>'; }
function scrapTab() { return '<button type="button" role="tab" class="ctab memotab scraptab" data-a="scrapView" data-tab="scrap" aria-selected="' + (ui.tplView === 8) + '" title="아무거나 막 적는 곳 (Memo 와 따로)">' + esc(tabLab('scrap', 'Scrap Paper')) + '</button>'; }
ACT.scrapView = function (el, e) { ACT.memoView(el, e, 8); };
/* 수주 163(12/22 사용자 "체크 하면 SCRAP PAPER은 밑에 그냥 완료로 어디 안보이게 접어놔줘"): Scrap Paper 만 — 체크한 줄은 입력 줄 밑 "완료 n"(늘 접힌 채 시작, ui.scrapOpen)으로. 저장 순서는 안 바꿔서 체크를 풀면 제자리.
 * data-i = 저장 자리, 보이는 번호는 묶음마다 1부터. ↑ ↓ · Enter 는 보이는 차례(memoOrd)로만.
 * 담당자 칸(같은 날 사용자 "SCRAP PAPER 우측에 담당자 란 하나 · 그냥 내가 쓰게") = 자료 w, 고르는 목록 · 색 딱지 · 느낌표 없이 글로만 */
function memoFold() { return memoK() === 'scrap'; }
function memoSplit(L) { var o = [], d = [], f = memoFold(); L.forEach(function (x, i) { (f && x.dn ? d : o).push(i); }); return { open: o, done: d }; }
function memoOrd(L) { var s = memoSplit(L); return s.open.concat(['new'], ui.scrapOpen ? s.done : []); }
/* 칸: d = Due Date(수주 165, 12/22 사용자 "맨 앞에도 열 하나 · 12/23 이런 식으로 적을 거니까 · Due Date라고 명명") · t = 메모 · w = 담당자. Memo 는 t 하나 */
var MEMO_C = { d: ['memodu-', 'du', 'Due Date'], t: ['memo-', 't', '메모'], w: ['memow-', 'w', '담당자'] };
function memoCols() { return memoFold() ? ['d', 't', 'w'] : ['t']; }
function memoFk(to, gone, c) { return MEMO_C[c || 't'][0] + (to !== 'new' && gone >= 0 && to > gone ? to - 1 : to); }   // gone = 비워서 지워질 줄(그 뒤 자리는 하나씩 당겨짐)
function memoCol(el) { return el.getAttribute('data-g') || 't'; }
function memoIdx(el) { return el.classList.contains('memonewin') ? 'new' : +el.getAttribute('data-i'); }
function memoGone(el, L) { var i = memoIdx(el), x = L[i]; return x && memoCol(el) === 't' && !keepText(el.value) && !x.w && !x.du ? i : -1; }   // 메모를 비우면 줄이 지워짐. Due Date · 담당자가 적혀 있으면 줄은 남음
/* Due Date: 12/23 · 12.23 · 12월 23일 → 저장은 연도까지(가까운 앞날), 보이기는 늘 12/23. 날짜가 아닌 글은 쓴 그대로 */
function memoDueIn(v) { v = keepLine(v).trim(); var r = v && parseRdd(parseDateIn(v, now()) || ''); return r && !r.month ? parseDateIn(v, now()) : v; }
function memoDue(v) { var m = /^\d{4}-(\d\d)-(\d\d)$/.exec(v || ''); return m ? +m[1] + '/' + +m[2] : v || ''; }
function memoVal(x, c) { return c === 'd' ? memoDue(x.du) : x[MEMO_C[c][1]]; }
function memoTa(c, i, no, x) {
  var nw = i === 'new';
  return '<textarea class="memoin memoin-' + c + (nw ? ' memonewin' : '') + ' autoh" rows="1" data-g="' + c + '" data-fk="' + MEMO_C[c][0] + i + '"' + (nw ? ' data-c="memoNewC" data-e="memoNew"' + (c === 't' ? ' placeholder="여기에 입력하세요"' : '') : ' data-i="' + i + '" data-c="memoSet" data-e="memoEnt"') +
    ' data-nl="1" spellcheck="false" autocomplete="off" aria-label="' + (nw ? '새 줄 ' : no + '번 ') + MEMO_C[c][2] + '"' + (c === 'd' && x && /^\d{4}-/.test(x.du) ? ' title="' + x.du.replace(/-0?/g, '.') + '"' : '') + '>' + esc(x ? memoVal(x, c) : '') + '</textarea>';
}
ACT.scrapFold = function (el, e) { if (e) e.stopPropagation(); var a = document.activeElement; if (a && a.classList && a.classList.contains('memoin') && a.getAttribute('data-c')) a.blur(); ui.scrapOpen = !ui.scrapOpen; memoGo('scrap-fold'); };
/* 담당자 칸 폭(수주 165, 12/22 사용자 "담당자 칸 내가 직접 크기 움직이게"): 메모와 담당자 사이 경계를 끌면 폭(이 PC에 기억), 두 번 누르면 처음 폭. 늘어난 만큼 메모 칸이 줄어 표 폭은 그대로 */
var MEMO_RZ = '<i class="memorz" title="끌어서 담당자 칸 폭 조절 · 두 번 누르면 처음 폭" aria-hidden="true"></i>', MEMO_WHO = 150, memoRw = null;
function memoWho() { return Math.max(70, +lsGet('hc_scrapw', 0) || MEMO_WHO); }
function memoCells(fn, role, cls) { return memoCols().map(function (c) { return '<div class="memoc' + (c === 't' ? '' : ' memo' + (c === 'w' ? 'w' : 'du') + 'c') + (cls || '') + '" role="' + (role || 'cell') + '">' + (c === 'w' ? MEMO_RZ : '') + fn(c) + '</div>'; }).join(''); }
function memoBoardHtml(cos) {
  var L = memoList(), sp = memoSplit(L);
  var row = function (i, k) {
    var x = L[i], no = k + 1;
    return '<div class="memor' + (x.dn ? ' dn' : '') + '" role="row" data-i="' + i + '"><div class="memoc n" role="rowheader">' + no + '</div>' +
      '<div class="memoc memokc" role="cell"><input type="checkbox" class="memock" data-a="memoChk" data-i="' + i + '"' + (x.dn ? ' checked' : '') + ' title="' + (x.dn ? '끝냄 ' + wkWhen(x.dn) + ' · 누르면 체크 풀기' : '끝냈으면 체크') + '" aria-label="' + no + '번 끝냄"></div>' +   // 수주 140(사용자 "체크표시 넣어줘야지")
      memoCells(function (c) { return memoTa(c, i, no, x); }) +
      '<div class="memoc memodc" role="cell">' + memoWhenHtml(x) + '</div></div>';   // 쓴 시각 = 맨 뒤 작은 회색 글(12/20 사용자 "헷갈리자나 날짜 열 뭔데 · 뒤로 보내")
  };
  var body = '<section class="mgw memow"><div class="memot"' + (memoFold() ? ' style="--mw:' + memoWho() + 'px"' : '') + ' role="table" aria-label="' + esc(tabLab(memoK(), memoDef())) + '">' +
    '<div class="memor memoh" role="row"><div class="memoc n" role="columnheader">No.</div><div class="memoc memokc" role="columnheader" aria-label="끝냄">✓</div>' + memoCells(function (c) { return MEMO_C[c][2]; }, 'columnheader', ' memohc') + '<div class="memoc memodc memohc" role="columnheader">마지막 업데이트 시각</div></div>' + sp.open.map(row).join('') +
    '<div class="memor memonew" role="row"><div class="memoc n z" aria-hidden="true">' + (sp.open.length + 1) + '</div><div class="memoc memokc" role="cell"></div>' + memoCells(function (c) { return memoTa(c, 'new'); }) + '<div class="memoc memodc" role="cell"></div></div>' +
    (sp.done.length ? '<div class="memor memofold" role="row"><div class="memoc" role="cell"><button type="button" class="memofb" data-a="scrapFold" data-fk="scrap-fold" aria-expanded="' + !!ui.scrapOpen + '">완료 ' + sp.done.length + '</button></div></div>' + (ui.scrapOpen ? sp.done.map(row).join('') : '') : '') +
    '</div></section>';
  var head = '<div class="bhead tplh"><div class="btitle"><h2 class="big">' + esc(tabLab(memoK(), memoDef())) + '</h2></div></div>';
  var rail = railHtml(cos).replace(/class="(ri\b[^"]*)"/g, function (m, k) { return 'class="' + k.replace(/ (on|cur|par)\b/g, '') + '"'; });
  return '<main class="main board tplv memov' + (memoK() === 'scrap' ? ' scrapv' : '') + (SJ ? sjMainCls() : '') + '">' + rail +
    '<section class="bpane">' + (SJ ? sjTabStrip() : '') + '<div class="scroll bscroll bd" data-sc="board">' + head + body + pcvBar() + '<div class="bend" aria-hidden="true"></div></div></section></main>';
}
/* 시각 칸 = 최근 수정 시각. 고친 줄은 앞에 작게 "수정", 처음 쓴 시각은 마우스를 올리면 */
function memoWhenHtml(x) {
  var t = x.ed || x.at; if (!t) return '';
  return '<time class="memod" title="' + (x.at ? '처음 쓴 시각 ' + wkWhen(x.at) : '') + (x.ed ? (x.at ? ' · ' : '') + '마지막 업데이트 ' + wkWhen(x.ed) : '') + '">' + (x.ed ? '<span class="memoed">수정</span>' : '') + wkWhen(t) + '</time>';
}
/* 수주 140: 줄 체크 = 끝냄(dn = 체크한 시각). 체크한 줄은 글을 흐리게(취소선 X). Ctrl+Z */
ACT.memoChk = function (el, e) {
  if (e) e.stopPropagation();
  var L = memoList(), i = +el.getAttribute('data-i'); if (!L[i]) { render(); return; } var id = L[i].id;
  var a = document.activeElement; if (a && a.classList && a.classList.contains('memoin') && a.getAttribute('data-c')) memoSave(a);
  L = memoList(); i = L.findIndex(function (x) { return x.id === id; }); if (i < 0) { render(); return; }   // 쓰던 줄이 비어 지워졌어도 누른 줄 그대로
  change(function () { L[i].dn = L[i].dn ? 0 : now(); memoPut(L); }, L[i].dn ? '체크 풀었어' : '체크했어 (Ctrl+Z로 되돌리기)');
};
ACT.memoView = function (el, e, v) {
  if (e) e.stopPropagation();
  closeFloat(); ui.tplView = v === 8 ? 8 : 7; ui.scrapOpen = false; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = ''; ui.cur = null; ui.tplHot = 0;
  render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};
function memoSave(el) {
  if (el.__gone) return false;   // 비워서 이미 지운 줄 칸: 화면에서 빠지며 한 번 더 온 저장이 그 자리로 당겨진 다음 줄까지 지우던 것 막음
  var i = +el.getAttribute('data-i'), v = keepText(el.value), L = memoList();
  var c = memoCol(el), f = MEMO_C[c][1];
  if (c !== 't') {   // Due Date · 담당자: 비워도 줄은 그대로. 방금 쓴 줄에 처음 채우는 건 "수정"으로 안 침
    if (!L[i] || !document.contains(el) && memoVal(L[i], c) !== el.defaultValue || c === 'd' && v === memoVal(L[i], c)) return false;
    if (c === 'd') v = memoDueIn(v);
    if (L[i][f] === v) return false;
    change(function () { if (L[i][f] || now() - (L[i].ed || L[i].at) > 300000) L[i].ed = now(); L[i][f] = v; memoPut(L); });
    return true;
  }
  if (!L[i] || L[i].t === v) return false;
  if (!document.contains(el) && L[i].t !== el.defaultValue) return false;   // 자리가 바뀐 뒤 늦게 온 저장은 다른 줄에 안 씀
  if (memoGone(el, L) >= 0) { el.__gone = 1; L.splice(i, 1); noKeep = true; try { change(function () { memoPut(L); }, '빈 줄은 지웠어 (Ctrl+Z로 되돌리기)'); } finally { noKeep = false; } return true; }   // noKeep: 지운 줄의 빈 글이 그 자리로 당겨진 다음 줄 칸에 옮겨 붙지 않게
  change(function () { if (L[i].t || now() - (L[i].ed || L[i].at) > 300000) L[i].ed = now(); L[i].t = v; if (!L[i].at) L[i].at = L[i].ed; memoPut(L); });   // 날짜부터 쓴 새 줄에 메모를 처음 채우는 것도 "수정" 아님
  return true;
}
CHG.memoSet = function (el) { if (!memoSave(el)) { var x = memoList()[+el.getAttribute('data-i')]; showSaved('[data-fk="' + el.getAttribute('data-fk') + '"]', x ? memoVal(x, memoCol(el)) : ''); } };
function memoGo(fk) {
  ui.focus = fk; render(); ui.focus = '';
  var q = document.querySelector('[data-fk="' + fk + '"]') || document.querySelector('[data-fk="memo-new"]'); if (q && document.activeElement !== q) focusQuiet(q);
  if (q) try { var n = q.value.length; q.setSelectionRange(n, n); } catch (x) {}
}
ENT.memoEnt = function (el) {
  var i = memoIdx(el), L = memoList(), o = memoOrd(L), nx = o[o.indexOf(i) + 1], end = nx === undefined || nx === 'new', to = memoFk(end ? 'new' : nx, memoGone(el, L), end ? 't' : memoCol(el));   // 끝 줄 다음 = 새 줄 메모
  ui.focus = window.__noFocus ? '' : to;
  if (!memoSave(el) && !window.__noFocus) memoGo(to);
};
/* 새 줄 칸에 쓰고 Enter 없이 다른 데 눌러도 줄로 남김(글 안 잃게). 같은 새 줄의 다른 칸을 눌러 떠난 거면 방금 생긴 그 줄의 그 칸으로 */
var memoHit = null;
CHG.memoNewC = function (el) {
  if (!keepText(el.value)) return;
  var hit = memoHit; window.__noFocus = 1; try { ENT.memoNew(el); } finally { window.__noFocus = 0; }
  if (hit && Date.now() - hit.at < 400) { ui.focus = memoFk(memoList().length - 1, -1, hit.c); if (!ptrDown) memoGo(ui.focus); }
};
ENT.memoNew = function (el) {
  var v = keepText(el.value), c = memoCol(el), nf = window.__noFocus; if (!v) { if (!nf && c !== 't') memoGo('memo-new'); return; }
  var L = memoList(), x = { id: uid(), t: '', at: now() }; x[MEMO_C[c][1]] = c === 'd' ? memoDueIn(v) : v; L.push(x);
  el.value = ''; ui.focus = nf ? '' : c === 't' ? 'memo-new' : memoFk(L.length - 1, -1, 't');   // Due Date · 담당자부터 쓰면 이어서 그 줄 메모로
  change(function () { memoPut(L); });
};
function memoPopHtml(p) {
  var x = memoList()[p.i]; if (!x) return '';
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph tx" style="max-width:240px">' + esc(oneLine(x.t || x.w || memoVal(x, 'd')) || (p.i + 1) + '번 줄') + '</div><button class="pdel" data-a="memoDel">삭제하기 <span class="mut">(Ctrl+Z)</span></button></div>';
}
ACT.memoDel = function (el, e) {
  if (e) e.stopPropagation(); if (!ui.pop || ui.pop.type !== 'memo') return;
  var L = memoList(), i = ui.pop.i; ui.pop = null; if (!L[i]) { render(); return; }
  L.splice(i, 1); change(function () { memoPut(L); });
};
if (typeof document !== 'undefined') {
  document.addEventListener('mousedown', function (e) { var t = e.target; memoHit = t && t.classList && t.classList.contains('memonewin') && document.activeElement !== t ? { c: memoCol(t), at: Date.now() } : null; }, true);
  document.addEventListener('mousedown', function (e) {
    var g = e.target.closest && e.target.closest('.memorz'); if (!g || e.button !== 0) return;
    var t = g.closest('.memot'), w = g.parentNode.offsetWidth; memoRw = { t: t, x: e.clientX, w: w, k: w / g.parentNode.getBoundingClientRect().width, max: Math.floor(t.offsetWidth / 2), cur: 0 };
    document.documentElement.classList.add('resizing'); e.preventDefault();
  });
  document.addEventListener('mousemove', function (e) {
    if (!memoRw || !(e.buttons & 1) || e.clientX === memoRw.x && !memoRw.cur) return;
    memoRw.cur = Math.round(Math.max(70, Math.min(memoRw.max, memoRw.w - (e.clientX - memoRw.x) * memoRw.k))); memoRw.t.style.setProperty('--mw', memoRw.cur + 'px');
  });
  document.addEventListener('mouseup', function () {
    if (!memoRw) return; var w = memoRw.cur; memoRw = null; document.documentElement.classList.remove('resizing');
    if (w) { lsSet('hc_scrapw', w); render(); }   // 폭이 바뀌면 글 줄바꿈도 바뀜 → 칸 높이 다시
  });
  document.addEventListener('dblclick', function (e) { if (e.target.closest && e.target.closest('.memorz')) { lsSet('hc_scrapw', 0); render(); } });
  document.addEventListener('contextmenu', function (e) {
    var r = e.target.closest && e.target.closest('.memor[data-i]'); if (!r || ui.modal) return;
    e.preventDefault(); e.stopImmediatePropagation(); var i = +r.getAttribute('data-i'), id = (memoList()[i] || {}).id;
    var a = document.activeElement; if (a && a.classList && a.classList.contains('memoin') && a.getAttribute('data-c')) memoSave(a);
    i = memoList().findIndex(function (x) { return x.id === id; }); if (i < 0) return;
    var z = window.ZM || 1;
    ui.menu = false; ui.pop = { type: 'memo', i: i, x: Math.max(8, Math.min(e.clientX, winW() - 264 * z)), y: Math.max(8, Math.min(e.clientY, winH() - 90 * z)) };
    render();
  }, true);
  document.addEventListener('mouseover', function (e) {   // 삭제하기에 올리면 지울 줄 빨간 테
    var b = e.target.closest && e.target.closest('[data-a="memoDel"]');
    [].forEach.call(document.querySelectorAll('.memor.delhint'), function (x) { x.classList.remove('delhint'); });
    if (b && ui.pop && ui.pop.type === 'memo') { var r = document.querySelector('.memor[data-i="' + ui.pop.i + '"]'); if (r) r.classList.add('delhint'); }
  });
  /* ↑ ↓ = 한 번에 위 · 아래 줄(수주 156, 12/22 사용자 "화살표로 바로바로 안 움직여져 · 두 번 눌러야 올라가"): 커서가 글 어디에 있든 첫 줄에서 ↑ = 윗줄, 끝 줄에서 ↓ = 아랫줄.
   * 한 칸 글이 여러 줄이면 그 안에서 먼저 줄 사이로. 더 갈 줄이 없을 때만 글 맨 앞 · 맨 끝(txtArrow). 관리표 칸 규칙(수주 105)과는 따로 */
  var memoIme = null, memoImeAt = 0;   // 한글 조합 중에 누른 ↑ ↓
  function memoStep(el, up) {   // 옆 줄로 갔으면 true
    var L = memoList(), o = memoOrd(L), i = memoIdx(el), at = o.indexOf(i), to = o[at + (up ? -1 : 1)];
    if (at < 0 || to === undefined || !txtAtEdge(el, up ? el.selectionStart : el.selectionEnd, up)) return false;
    memoLeave(el, memoFk(to, memoGone(el, L), memoCol(el))); return true;   // 저장하면 칸 글이 바뀔 수 있어 갈 곳을 먼저 셈
  }
  function memoLeave(el, fk) { if (memoIdx(el) === 'new') CHG.memoNewC(el); else memoSave(el); memoGo(fk); }
  /* 옆 칸(Scrap Paper): Tab · Shift+Tab, 글 끝 → · 글 맨 앞 ← . 줄 끝에서 Tab = 아랫줄 첫 칸. 새 줄에 쓰고 Tab = 줄로 남기고 그 줄 옆 칸 */
  function memoSide(el, dir, tab) {
    var C = memoCols(); if (C.length < 2 && !tab) return false;
    var L = memoList(), i = memoIdx(el), o = memoOrd(L), gone = memoGone(el, L), c = gone < 0 && C[C.indexOf(memoCol(el)) + dir], to = i;   // 비운 메모(줄이 지워짐)에서 Tab = 옆 줄로
    if (!c) { if (!tab) return false; to = o[o.indexOf(i) + dir];
      if (to === undefined) { if (i === 'new' && keepText(el.value)) to = 'new'; else if (i !== 'new' && el.value !== el.defaultValue) { memoLeave(el, memoFk(i, gone, memoCol(el))); return true; } else return false; }   // 쓰던 줄에서 Tab = 저장하고 이어 쓰기. 브라우저에 맡기면 저장하며 화면을 다시 그려 커서가 사라졌음(수주 190). 갈 줄이 없으면 저장만 하고 그 자리
      c = C[dir > 0 ? 0 : C.length - 1]; }
    else if (i === 'new' && keepText(el.value)) to = L.length;
    memoLeave(el, memoFk(to, gone, c)); return true;
  }
  document.addEventListener('keydown', function (e) {
    var el = e.target; if (!el || !el.classList || !el.classList.contains('memoin') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Tab' && !e.isComposing) { if (memoSide(el, e.shiftKey ? -1 : 1, true)) { e.preventDefault(); e.stopPropagation(); } return; }
    if (e.shiftKey) return;
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !e.isComposing && el.selectionStart === el.selectionEnd && el.selectionStart === (e.key === 'ArrowLeft' ? 0 : el.value.length) && memoSide(el, e.key === 'ArrowLeft' ? -1 : 1)) { e.preventDefault(); e.stopPropagation(); return; }
    var k = /^Arrow(Up|Down)$/.test(e.key) ? e.key : e.code; if (k !== 'ArrowUp' && k !== 'ArrowDown') { memoIme = null; return; }
    if (e.isComposing || e.keyCode === 229) { memoIme = { el: el, up: k === 'ArrowUp' }; return; }   // 조합이 끝나면 아래 compositionend 에서 옮김
    memoIme = null;
    if (Date.now() - memoImeAt < 80) { memoImeAt = 0; e.preventDefault(); e.stopPropagation(); return; }   // 같은 누름이 조합 끝난 뒤 한 번 더 온 것(두 줄 건너뜀 막음)
    if (memoStep(el, k === 'ArrowUp')) e.preventDefault(); else txtArrow(el, e);
    e.stopPropagation();
  }, true);
  document.addEventListener('compositionend', function (e) {
    var m = memoIme; if (!m || m.el !== e.target) return;
    setTimeout(function () {
      if (memoIme !== m) return;   // 진짜 ↑ ↓ 가 뒤따라 와서 이미 옮김
      memoIme = null; if (document.activeElement !== m.el) return;
      memoImeAt = Date.now();
      if (!memoStep(m.el, m.up)) try { window.getSelection().modify('move', m.up ? 'backward' : 'forward', 'line'); } catch (x) {}
    }, 20);
  }, true);
}

/* ───────── 위쪽 탭 이름 바꾸기 (수주 12/20 사용자: "탭명은 내가 바꾸게 · 우클릭해서 이름바꾸기") ─────────
 * 모든 탭(업데이트 내역 포함) 우클릭 → "이름 바꾸기"(바꾼 탭은 "원래 이름으로"도). 그 자리 탭이 글 칸이 됨: Enter · 다른 곳 누름 = 저장, Esc = 취소, 비우면 원래 이름.
 * 저장 = meta().tabN { 열쇠: 이름 } (안의 열쇠 · 순서 · 고정 자리는 그대로). Ctrl+Z 됨 */
var TAB_DEF = { board: 'Dashboard', stat: '현황판', tpl: '모듈 틀', duty: '업무 분장', spec: '제품 스펙', pjt: 'Major PJT', chg: '금주 변경사항', memo: 'Memo', scrap: 'Scrap Paper', chlog: '업데이트 내역' };
function tabLab(k, def) { var m = meta(), N = m.tabN && typeof m.tabN === 'object' ? m.tabN : {}, v = String(N[k] || '').trim(); return v || def || TAB_DEF[k] || k; }
/* 탭 단추 글을 바꾼 이름으로(글 뒤 작은 숫자 등은 그대로) + 우클릭 열쇠 data-tn. 고치는 중이면 그 자리 글 칸 */
function tabWrap(k, h) {
  if (!h) return h;
  if (ui.tabEd === k) {
    var sel = /aria-selected="true"/.test(h), cls = (/class="([^"]*)"/.exec(h) || [0, 'ctab'])[1];
    return '<div class="' + cls + ' ctabed" role="tab" aria-selected="' + sel + '" data-tn="' + k + '"><input class="ctabin" data-fk="tabname" data-tn="' + k + '" value="' + esc(tabLab(k)) + '" placeholder="' + esc(TAB_DEF[k] || '') + '" spellcheck="false" autocomplete="off" aria-label="탭 이름 (Enter 저장 · Esc 취소 · 비우면 원래 이름)"></div>';
  }
  h = h.replace(/^<button /, '<button data-tn="' + k + '" ');
  return h.replace(/^(<button[^>]*>)([^<]*)/, function (m, a) { return a + esc(tabLab(k)); });
}
function tabPopHtml(p) {
  var k = p.k, m = meta(), on = m.tabN && m.tabN[k];
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><button data-a="tabRename">이름 바꾸기</button>' + (on ? '<button data-a="tabReset">원래 이름으로 <span class="mut">' + esc(TAB_DEF[k] || '') + '</span></button>' : '') + '</div>';
}
function tabSetName(k, v) {
  var def = TAB_DEF[k] || k; v = String(v || '').replace(/\s+/g, ' ').trim(); if (v === def) v = '';
  var m = meta(), cur = m.tabN && m.tabN[k] || '';
  ui.tabEd = '';
  if (cur === v) { render(); return; }
  change(function () { var mm = meta(), N = Object.assign({}, mm.tabN || {}); if (v) N[k] = v; else delete N[k]; mm.tabN = N; touch('meta', mm); });
}
ACT.tabRename = function (el, e) {
  if (e) e.stopPropagation(); if (!ui.pop || ui.pop.type !== 'tabn') return;
  ui.tabEd = ui.pop.k; ui.pop = null; ui.focus = 'tabname'; render();
  var q = document.querySelector('[data-fk="tabname"]'); if (q) { focusQuiet(q); try { q.select(); } catch (x) {} }
};
ACT.tabReset = function (el, e) { if (e) e.stopPropagation(); if (!ui.pop || ui.pop.type !== 'tabn') return; var k = ui.pop.k; ui.pop = null; tabSetName(k, ''); };
if (typeof document !== 'undefined') {
  document.addEventListener('contextmenu', function (e) {
    var t = e.target.closest && e.target.closest('.ctabs [data-tn]'); if (!t || !SJ || ui.modal || (typeof presOn === 'function' && presOn())) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var z = window.ZM || 1, r = t.getBoundingClientRect();
    ui.menu = false; ui.pop = { type: 'tabn', k: t.getAttribute('data-tn'), x: Math.max(8, Math.min(e.clientX, winW() - 220 * z)), y: Math.max(8, Math.min(Math.max(e.clientY, r.bottom + 2), winH() - 90 * z)) };
    render();
  }, true);
  document.addEventListener('keydown', function (e) {
    var el = e.target; if (!el || !el.classList || !el.classList.contains('ctabin') || e.isComposing || e.keyCode === 229) return;
    if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); tabSetName(el.getAttribute('data-tn'), el.value); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); ui.tabEd = ''; render(); }
    else e.stopPropagation();   // 탭 이름 칸에선 앱 단축키(Ctrl+Z 등) 대신 글 칸 그대로
  }, true);
  document.addEventListener('focusout', function (e) {
    var el = e.target; if (!el || !el.classList || !el.classList.contains('ctabin')) return;
    var k = el.getAttribute('data-tn'), v = el.value;
    setTimeout(function () { var n = document.activeElement; if (n && n.classList && n.classList.contains('ctabin') && n.getAttribute('data-tn') === k) return; if (ui.tabEd === k) tabSetName(k, v); }, 0);   // 창 폭 · 인쇄로 화면을 다시 그린 것이면 새 칸에 커서가 그대로 있음 = 닫지 않음(검사 F287)
  }, true);
}

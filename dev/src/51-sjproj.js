/* ───────── 신규 수주: 판에 엑셀 장점 녹이기 (12/17, SJ에서만) ─────────
 * 엑셀에서 실제로 적던 것: "PO 발행 확인 (8/20)" · "셋업 대기" · "회신 없음" · "담당자 변경" · "반품 결정" 같은 날짜 붙은 소식 한 줄,
 * 고정 정보(메인 장비 · 공정 · 모델 · 장소 · 담당자) · 목표, 지난 일은 매달 월별 칸으로 손으로 옮김. 문제는 소식이 글 속에 묻혀 단계 · 후속 조치를 놓침.
 * 판에서는:
 *  1) 카드마다 '소식' 한 줄 입력 → 날짜 · 종류를 읽고, 단계를 알아서 옮기고(되돌리기 Ctrl+Z), 놓치기 쉬운 후속 할 일을 바로 아래에 제안(누르면 판 줄이 됨)
 *  2) 이력 = 소식 + 판에서 끝낸 줄 · ◆ 일어난 일 · 안 됨이 날짜순으로 저절로 쌓임. 이번 달 · 지난달은 펼침, 그 전 달은 월별로 접힘
 *  3) 카드 머리 = 단계 · 상황(문제 · 멈춤 · 진행 중, 이유는 마우스 올리면) · 출하, 그 밑 한 줄 = 목표 · 고정 정보
 *  4) 판 위 '챙길 것' = 기한 지난 줄 · 3일 넘게 답 없는 줄 · 30일 넘게 소식 없는 프로젝트 · 아직 안 고른 제안. 누르면 그 카드로
 * 자료(더하기만): PO · 항차 줄에 pjGoal · pjTool · pjProc · pjItem · pjPlace · pjPpl · pjShip · pjHl. 소식 = 새 모음 doc.hist { caseId, at, tx, ty, fx(단계 바꿈), sg(제안), sgd(고른 · 지운 제안) } */
if (SJ) {
  COLLS.push('hist');
  var emptyDoc0 = emptyDoc; emptyDoc = function () { var d = emptyDoc0(); d.hist = []; return d; };
  if (!doc.hist) doc.hist = [];
  var reindex0 = reindex; reindex = function () { if (!doc.hist) doc.hist = []; reindex0(); pjIndex(); };
}
ui.pj = { hl: '', q: '', top: '', mo: {}, info: {}, ed: '' };
(function () { var s = SJ && lsGet('hc_pjui', null); if (s && typeof s === 'object') ui.pj.top = s.top || ''; })();
function pjSaveUi() { lsSet('hc_pjui', { top: ui.pj.top }); }

/* ── 자료 ── */
var PJ_TY = [['ship', '출하'], ['setup', '셋업'], ['eval', '평가'], ['meet', '미팅'], ['issue', '이슈'], ['contact', '연락'], ['quote', '견적'], ['po', 'P\u004f'], ['etc', '기타']];
var PJ_HL = [['bad', '문제'], ['stop', '멈춤'], ['ok', '진행 중']];
function pjTyName(v) { for (var i = 0; i < PJ_TY.length; i++) if (PJ_TY[i][0] === v) return PJ_TY[i][1]; return '기타'; }
function pjHlName(v) { for (var i = 0; i < PJ_HL.length; i++) if (PJ_HL[i][0] === v) return PJ_HL[i][1]; return ''; }
function pjIndex() {
  var H = {}; IX.hm = {};
  (doc.hist || []).forEach(function (r) { if (r.del || !IX.cs[r.caseId]) return; IX.hm[r.id] = r; (H[r.caseId] = H[r.caseId] || []).push(r); });
  IX.hb = H;
}
function pjAtKey(at) { return at ? (at.length === 7 ? at + '-00' : at) : '0000'; }
function pjNews(c) { return (IX.hb && IX.hb[c.id]) || []; }
/* 이력 = 소식(직접) + 판에서 생긴 것(끝낸 줄 · ◆ 일어난 일 · 안 됨). 최근이 위 */
function pjLog(c) {
  var L = pjNews(c).map(function (r) { return { k: 'n', r: r, at: r.at || ymd(r.c || now()), t: r.c || 0, tx: r.tx, ty: r.ty || 'etc' }; });
  itemsOf(c.id).forEach(function (it) {
    if (sjK(it) === 'ev') L.push({ k: 'ev', it: it, at: it.at || ymd(it.c || now()), t: it.c || 0, tx: it.text, ty: pjGuess(it.text, 'issue') });
    if (sjDone(it) && it.doneAt) L.push({ k: 'done', it: it, at: ymd(it.doneAt), t: it.doneAt, tx: it.text, ty: pjGuess(it.text, 'etc') });
    else if (it.fail && it.failAt) L.push({ k: 'fail', it: it, at: ymd(it.failAt), t: it.failAt, tx: it.text, ty: 'issue' });
  });
  return L.sort(function (a, b) { var x = pjAtKey(a.at), y = pjAtKey(b.at); return x < y ? 1 : x > y ? -1 : (b.t || 0) - (a.t || 0); });
}

/* ── 날짜: 섞인 표기 모두 (12/10 · 26/7/9 · 2026-05 · '27년 1/9 · 8월 20일 · 2026.5.3 · 12월). 연도 없으면 오늘 + 45일 안의 가장 가까운 지난 날 ── */
function pjYear(m, d, ref) { var y = new Date(ref).getFullYear(); for (var yy = y + 1; yy >= y - 1; yy--) if (new Date(yy, m - 1, d || 1).getTime() <= ref + 45 * DAY) return yy; return y; }
function pjParse(v, ref) {
  ref = ref || now();
  var s = String(v || '').trim().replace(/[’‘`]/g, "'").replace(/^\((.*)\)$/, '$1').trim(); if (!s) return '';
  s = s.replace(/^'/, '').replace(/(\d+)\s*년\s*/, '$1/').replace(/(\d+)\s*월\s*(\d+)\s*일?/, '$1/$2').replace(/(\d+)\s*월$/, '$1월').replace(/\s+/g, '').replace(/\.$/, '');
  var ok = function (y, m, d) { if (m < 1 || m > 12) return null; if (d == null) return y + '-' + p2(m); var t = new Date(y, m - 1, d); return t.getMonth() === m - 1 && t.getDate() === d ? y + '-' + p2(m) + '-' + p2(d) : null; };
  var Y = function (n) { return n.length === 2 ? 2000 + +n : +n; }, x;
  if ((x = /^(\d{4}|\d{2})[-./](\d{1,2})[-./](\d{1,2})$/.exec(s))) return ok(Y(x[1]), +x[2], +x[3]);
  if ((x = /^(\d{4})[-./](\d{1,2})$/.exec(s))) return ok(+x[1], +x[2]);
  if ((x = /^(\d{2})[-./](\d{1,2})$/.exec(s)) && +x[1] > 12) return ok(Y(x[1]), +x[2]);
  if ((x = /^(\d{1,2})[-./](\d{1,2})$/.exec(s))) return ok(pjYear(+x[1], +x[2], ref), +x[1], +x[2]);
  if ((x = /^(\d{4}|\d{2})\/(\d{1,2})월$/.exec(s))) return ok(Y(x[1]), +x[2]);
  if ((x = /^(\d{1,2})월$/.exec(s))) return ok(pjYear(+x[1], 0, ref), +x[1]);
  return null;
}
var PJ_DT = "'?\\d{2,4}\\s*년\\s*\\d{1,2}(?:\\s*월(?:\\s*\\d{1,2}\\s*일)?|[/.]\\d{1,2})?|\\d{1,2}\\s*월(?:\\s*\\d{1,2}\\s*일)?|\\d{2,4}[-./]\\d{1,2}(?:[-./]\\d{1,2})?|\\d{1,2}[/.]\\d{1,2}";
function pjSplit(text, ref) {
  var t = String(text || '').trim(), m, at;
  if ((m = new RegExp('\\s*\\((' + PJ_DT + ')\\)\\s*$').exec(t)) && (at = pjParse(m[1], ref))) return { at: at, tx: t.slice(0, m.index).trim() };
  if ((m = new RegExp('^\\(?(' + PJ_DT + ')\\)?\\s*[:·\\-]?\\s+').exec(t)) && (at = pjParse(m[1], ref))) return { at: at, tx: t.slice(m[0].length).trim() };
  return { at: '', tx: t };
}
var PJ_GUESS = [['issue', /이슈|문제|불량|고장|반품|클레임|지연|보류|취소|무응답|회신 ?없|답 ?없|불만|화남|컴플레인|에러|알람/i], ['po', /\bP[O]\b|발주|수주/], ['quote', /견적|RFQ|사양서|스펙|spec|quot/i], ['ship', /출하|선적|입항|도착|배송|통관|ship/i],
  ['setup', /셋업|설치|set ?up|turn-?on|가동|시운전/i], ['eval', /평가|데모|demo|테스트|시험|eval|양산 ?판정/i], ['meet', /미팅|회의|방문|meeting|콜|call|화상/i], ['contact', /회신|연락|담당자|메일|답장|응답|문의/i]];
function pjGuess(t, def) { for (var i = 0; i < PJ_GUESS.length; i++) if (PJ_GUESS[i][1].test(t || '')) return PJ_GUESS[i][0]; return def || 'etc'; }
/* ── 소식 → 단계 · 후속 할 일 (엑셀에서 글 속에 묻혀 놓치던 것). 위에서부터 처음 맞는 것 하나. 할 일 = [글, 칸(me · cu · in), 며칠 뒤 기한] ── */
var PJ_RULES = [
  [/반품/, 'hold', [['반품 절차 · 회수 일정 확인', 'me', 2]]],
  [/보류|중단|취소|pending/i, 'hold', [['재개 시점 확인', 'cu', 30]]],
  [/회신 ?없|답 ?없|무응답|응답 ?없|연락 ?없/, '', [['회신 재촉 (메일 · 전화)', 'me', 0]]],
  [/담당자.{0,6}(변경|바뀜|바뀌|교체|퇴사)/, '', [['새 담당자 확인하고 담당자 칸 고치기', 'me', 0], ['새 담당자에게 현황 공유', 'me', 3]]],
  [/양산.{0,8}(수주|확정|P[O]|발주)/, 'mass', [['양산 납기 · 수량 확정', 'me', 7]]],
  [/정상 ?(운영|가동)|운영 ?중/, 'run', []],
  [/(평가|데모|demo|evaluation).{0,8}(시작|착수|들어감|중)/i, 'eval', [['평가 중간 점검', 'cu', 90], ['평가 결과 · 양산 판정 확인', 'cu', 180]]],
  [/(셋업|설치|set ?-?up|turn ?-?on).{0,8}(끝|완료|마침|됨)|가동 ?(시작|완료)/i, 'eval', [['데모 평가 시작 확인', 'cu', 7]]],
  [/(셋업|설치|set ?-?up).{0,6}(시작|착수|들어감|진행)/i, 'setup', [['셋업 끝나는 날 확인', 'me', 7]]],
  [/(도착|입항|통관|수령)(?!\s*(후|하면|되면))/, 'ship', [['셋업 일정 잡기', 'me', 3]]],
  [/(출하|선적|발송|ship).{0,6}(완료|했|함|됨|끝)|shipped/i, 'ship', [['도착 확인', 'cu', 14]]],
  [/P[O]\s*(접수|발행|받|수령|들어)|발주\s*(접수|받)/, 'won', [['출하 일정 확정', 'me', 3]]],
  [/수주\s*(확정|통보|결정)|낙찰|award/i, '', [['P\u004f 발행 일정 확인', 'me', 7]]],
  [/(견적|사양서|스펙|spec).{0,8}(제출|송부|보냄|발송|전달)/i, 'quote', [['견적 회신 받기', 'cu', 7]]],
  [/RFQ|견적.{0,4}(요청|문의).{0,4}(받|접수|옴|들어)/i, 'quote', [['견적 · 사양서 내기', 'me', 5]]]
];
/* "…하기로 함 · 예정 · 계획" = 아직 안 일어난 일 → 단계 · 제안 규칙을 적용 안 함 */
var PJ_NOTYET = /예정|계획|하기로|할 것|전 서류|전에/;
function pjRule(t) { if (PJ_NOTYET.test(t || '')) return null; for (var i = 0; i < PJ_RULES.length; i++) if (PJ_RULES[i][0].test(t || '')) return PJ_RULES[i]; return null; }
var PJ_ORD = { quote: 1, won: 2, ship: 3, setup: 4, eval: 5, run: 5.5, mass: 6, hold: 9 };

/* ── 상황: 문제 · 멈춤 · 진행 중. 사람이 고르면 그 값(꽉 찬 점), 아니면 판 자료로 자동(빈 점) ── */
function pjOverdue(c) { return itemsOf(c.id).filter(function (it) { return it.due && !sjDone(it) && !it.ended && dayDiff(it.due, now()) < 0; }); }
function pjNoReply(c) {
  var out = [];
  sjTops(c.id).forEach(function (x) { if (x.ended) return; var L = sjIsHead(x) ? (sjState(x).st === 'now' ? sjState(x).now : []) : sjRole(x) === 'loose' && !sjDone(x) ? [x] : []; L.forEach(function (y) { if (colKey(y) !== 'me' && sjDayN(sjSince(y)) >= 3) out.push(y); }); });
  return out;
}
function pjBlocked(c) { return sjTops(c.id).some(function (x) { return !x.ended && sjIsHead(x) && sjState(x).st === 'blk'; }); }
function pjLastT(c) { var t = c.c || 0; pjLog(c).slice(0, 1).forEach(function (x) { var r = parseRdd(x.at); t = Math.max(t, r ? r.t : 0, x.t || 0); }); itemsOf(c.id).forEach(function (it) { t = Math.max(t, it.c || 0); }); return t; }
function pjQuietD(c) { var k = sjStageKey(c.stage); return k === 'setup' || k === 'eval' || k === 'ship' ? 14 : k === 'run' || k === 'mass' ? 90 : 30; }
function pjQuiet(c) { return pjLeaf(c) && !c.closed && sjStageKey(c.stage) !== 'hold' && now() - pjLastT(c) > pjQuietD(c) * DAY; }
/* ◆ 일어난 일(판 줄)도 소식과 같은 규칙: 단계 제안 · 후속 할 일 제안. 고른 · 지운 것은 it.pjSgd, 단계 제안 지움은 it.pjFxNo */
/* 제안이 이미 판에 있는 줄과 같으면(낱말 60% 넘게 겹치면) 안 보임 */
function pjWords(t) { return String(t || '').toLowerCase().replace(/[()·,.\-:/]/g, ' ').split(/\s+/).filter(function (w) { return w.length > 1; }); }
function pjMatch(cid, t, skip) {
  var W = pjWords(t); if (!W.length) return null;
  return itemsOf(cid).filter(function (it) { if ((skip || []).indexOf(it.id) >= 0 || it.ended || sjK(it) === 'ev' || sjDone(it)) return false; var X = pjWords(it.text).join(' '); return W.filter(function (w) { return X.indexOf(w) >= 0; }).length / W.length >= 0.6; })[0] || null;
}
function pjHave(cid, s) { return !s[3] && !s[4] && !!pjMatch(cid, s[0]); }
function pjEvSug(c, it) {
  var r = pjRule(it.text), at = it.at || ymd(it.c || now()); if (!r || (sjIsHead(it) && sjState(it).st === 'done') || pjAtKey(at) < ymd(now() - 30 * DAY)) return { fx: '', sg: [] };
  var st = r[1], cur = sjStageKey(c.stage), fx = st && !it.pjFxNo && st !== cur && (st === 'hold' || !cur || cur === 'hold' || (PJ_ORD[st] || 0) > (PJ_ORD[cur] || 0)) ? st : '';
  if (pjLotOfPo(c) && sjKids(it).length) return { fx: fx, sg: [] };   // 항차에 이미 흐름(층)이 있으면 후속 할 일 제안은 겹침
  return { fx: fx, sg: (r[2] || []).map(function (s, i) { return (it.pjSgd || []).indexOf(i) < 0 && !pjHave(c.id, s) ? { s: s, i: i } : null; }).filter(Boolean) };
}
function pjLeaf(c) { return isLot(c) || !lotsOfOrder(c).some(function (l) { return !l.closed; }); }
function pjHealth(c) {
  if (c.pjHl && pjHlName(c.pjHl)) return { v: c.pjHl, auto: false, why: '직접 고름' };
  if (sjStageKey(c.stage) === 'hold') return { v: 'stop', auto: true, why: '단계가 반품 · 보류' };
  var od = pjOverdue(c).length; if (od) return { v: 'bad', auto: true, why: '기한 지난 줄 ' + od };
  if (pjLotOfPo(c) && !pjDelivered(c) && pjDayOf(c.date) && dayDiff(pjDayOf(c.date), now()) < 0) return { v: 'bad', auto: true, why: '약속일 지났는데 아직 도착 전' };
  if (pjBlocked(c)) return { v: 'bad', auto: true, why: '막힌 이슈가 있음(다음 수를 정해야 함)' };
  if (urgOwn(c) === 'r') return { v: 'bad', auto: true, why: '빨강 표시' };
  var nr = pjNoReply(c).filter(function (y) { return sjDayN(sjSince(y)) >= 7; }); if (nr.length) return { v: 'bad', auto: true, why: '7일 넘게 답 없는 줄 ' + nr.length };
  if (pjQuiet(c)) return { v: 'stop', auto: true, why: pjQuietD(c) + '일 넘게 새 소식 · 줄 없음' };
  return { v: 'ok', auto: true, why: '기한 지난 줄 · 막힌 이슈 · 오래 답 없는 줄 없음' };
}
function pjHlChip(c) {
  var h = pjHealth(c);
  return '<span class="ifc pjhlw"><span class="ifl">상황</span><button type="button" class="pjhl hl-' + h.v + (h.auto ? ' auto' : '') + '" data-a="pjHlNext" data-id="' + c.id + '" title="' + esc((h.auto ? '자동: ' : '직접 고름 · ') + h.why + ' · 누를 때마다 문제 → 멈춤 → 진행 중 → 자동') + '"><i></i>' + pjHlName(h.v) + '</button></span>';
}
var PJ_HL_NEXT = { '': 'bad', bad: 'stop', stop: 'ok', ok: '' };
ACT.pjHlNext = function (el, e) { if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')]; if (!c) return; var v = PJ_HL_NEXT[c.pjHl || ''] ; change(function () { c.pjHl = v; touch('cases', c); }); };
ACT.pjTyOpen = function (el, e) { if (e) e.stopPropagation(); var id = el.getAttribute('data-id'); ui.pj.tyOpen = ui.pj.tyOpen === id ? '' : id; render(); };   // 종류: 누르면 전부 펼쳐 놓고 고름(사용자 12/17)
ACT.pjTySet = function (el, e) { if (e) e.stopPropagation(); var x = IX.hm[el.getAttribute('data-id')], v = el.getAttribute('data-v'); ui.pj.tyOpen = ''; if (!x || x.ty === v) { render(); return; } change(function () { x.ty = v; touch('hist', x); }); };
ACT.pjTyNext = function (el, e) { if (e) e.stopPropagation(); var x = IX.hm[el.getAttribute('data-id')]; if (!x) return; var i = 0; PJ_TY.forEach(function (t, k) { if (t[0] === x.ty) i = k; }); change(function () { x.ty = PJ_TY[(i + 1) % PJ_TY.length][0]; touch('hist', x); }); };

/* ── 카드 머리 밑 한 줄: 목표 · 고정 정보 (빈 칸도 늘 "—"로 보임) ── */
var PJ_INFO = [['pjGoal', '목표', 'pjf'], ['pjTool', '메인 장비', 'pjf'], ['pjProc', 'Process', 'pjf'], ['pjItem', '모델 · 수량', 'pjf'], ['pjPlace', '장소', 'pjf'], ['pjPpl', '담당자', 'pjf']];
function pjInfoHtml(c) { return '<div class="pjinfo">' + PJ_INFO.filter(function (x) { return !pjLotOfPo(c) || x[0] === 'pjTool' || x[0] === 'pjItem'; }).map(function (x) { return ftext(c, x[0], x[1], x[2]); }).join('') + '</div>'; }   // 빈 칸도 숨기지 않고 같은 자리에 "—" (사용자 규칙)

/* ── P\u004f 받은 건 = P\u004f 카드(번호 · 인코텀즈 · 결제 · 배송지). 그 아래 항차(배송 차수)는 시기가 달라 항차마다 따로 챙김 ── */
function pjIsPo(c) { if (!c || isLot(c)) return false; var k = sjStageKey(c.stage); return !!c.pjPo || (PJ_ORD[k] >= 2 && k !== 'hold'); }
function pjLotOfPo(c) { var p = isLot(c) && parentOf(c); return !!(p && pjIsPo(p)); }
var PJ_PAY = { '': '아직', bill: '청구함', paid: '받음' }, PJ_PAY_NEXT = { '': 'bill', bill: 'paid', paid: '' };
function pjPayChip(c, f, lab) { var v = c[f] || ''; return '<span class="ifc pjpayw"><span class="ifl">' + lab + '</span><button type="button" class="pjpay pay-' + (v || 'no') + '" data-a="pjPayNext" data-id="' + c.id + '" data-f="' + f + '" title="누를 때마다 아직 → 청구함 → 받음">' + PJ_PAY[v] + '</button></span>'; }
ACT.pjPayNext = function (el, e) { if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'); if (!c || !/^pjPay[12]$/.test(f)) return; change(function () { c[f] = PJ_PAY_NEXT[c[f] || '']; touch('cases', c); }); };
function pjDayOf(v) { var r = parseRdd(v || ''); return r && !r.month ? r.t : 0; }
/* 약속일(P\u004f)과 메일로 받은 일정이 다르면 며칠 차이인지 */
function pjDateDiff(c) { var a = pjDayOf(c.date), b = pjDayOf(c.pjMail); return a && b ? dayDiff(b, a) : 0; }
function pjDelivered(c) { return (PJ_ORD[sjStageKey(c.stage)] || 0) >= PJ_ORD.setup && sjStageKey(c.stage) !== 'hold'; }
var PJ_FLOW = [['생산 완료 확인', 'me'], ['출하 (선적)', 'me'], ['현지 도착 확인', 'me', 'date'], ['셋업 · 시운전', 'me'], ['고객 승인 받기', 'cu', 'pjAcc']];
/* ── 장비(항차) 카드 머리 칸 (사용자 12/17) ──
 * 늘 보임 = P\u004f 번호 · 출하일 · 도착일 · 장비명 · 대수 · 장소 · 담당자: 이름표 위 · 값 아래 타일, 날짜엔 D-day.
 * 아랫줄(접힘, 카드마다 기억) = 메인 장비 · 인코텀즈 · 결제 조건 · 배송지 · 공정 · 모델 · 수량 (목표는 P\u004f 띠 · 카드 머리에, 사용자 12/17) (+ P\u004f 받은 항차: 메일 일정 · 승인 기한 · 대금).
 * P\u004f 것(번호 · 인코텀즈 · 결제 · 배송지 · 공정)은 위 P\u004f 칸을 고침 = 같은 P\u004f 항차끼리 같이 바뀜. 장비 · 장소 · 담당자는 항차 칸(비면 P\u004f 값) */
function pjOwner(c) { return (isLot(c) && parentOf(c)) || c; }
function pjOwn(c, f) { return isLot(c) ? lotVal(c, f) : c[f] || ''; }
function pjDd(t) {
  if (!t) return '';
  var d = dayDiff(t, now());
  return '<span class="pjdd' + (d < 0 ? ' past' : d <= 14 ? ' near' : '') + '">' + (d > 0 ? 'D-' + d : d === 0 ? '오늘' : -d + '일 지남') + '</span>';
}
function pjAdd(h, x) { return h.slice(0, -7) + x + '</span>'; }   // 칸(fc) 끝에 덧붙이기
function pjGrp(lab, h, cls) { return '<div class="pjgb' + (cls ? ' ' + cls : '') + '" data-g="' + lab + '"><div class="pjgc">' + h + '</div></div>'; }   // 성격별 묶음(사용자 12/17: 다른 종류를 한 줄에 섞지 말 것). 묶음 제목은 안 씀("칸 아깝게") = 간격 · 테로만 구분
function pjHealthAuto(c) { var s = c.pjHl; c.pjHl = ''; var h = pjHealth(c); c.pjHl = s; return h.v; }
/* 고르는 칸 = 값 전부를 펼쳐 둔 단추 줄(사용자 12/17 "누르면 바뀌게 하지 말고 한번에 쫙 펼쳐놔"). 지금 값만 칠함 */
function pjSeg(c, f, lab, opts, cur) {
  return '<span class="ifc pjsegw" data-f="' + f + '"><span class="ifl">' + lab + '</span><span class="pjseg" role="group" aria-label="' + lab + '">' + opts.map(function (o) {
    return '<button type="button" class="pjsb' + (o[0] === cur ? ' on' : '') + (o[2] ? ' ' + o[2] : '') + '" data-a="pjSegSet" data-id="' + c.id + '" data-f="' + f + '" data-v="' + o[0] + '" aria-pressed="' + (o[0] === cur) + '">' + o[1] + '</button>';
  }).join('') + '</span></span>';
}
ACT.pjSegSet = function (el, e) {
  if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), v = el.getAttribute('data-v'); if (!c || !/^(stage|pjHl|pjPay1|pjPay2|pjKind|pjPoKind|pjSplit)$/.test(f)) return;
  var cur = f === 'stage' ? sjStageKey(c.stage) : c[f] || '', inPop = !!el.getAttribute('data-x'); if (inPop) ui.pop = null;
  if (cur === v) { if (!/^pj(Po)?Kind$/.test(f) || inPop || !v) { if (inPop) render(); return; } v = ''; }   // 종류(P\u004f 종류 · 제품 종류): 판에서 같은 값을 또 누르면 비움
  change(function () { c[f] = v; touch('cases', c); });
};
/* P\u004f 종류(사용자 12/17): 왼쪽 목록 P\u004f 줄 딱지(누르면 전부 펼친 고르기) + 판 P\u004f 머리의 펼친 단추 줄. 종류마다 색. 같은 값을 또 누르면 비움 */
var PJ_POKIND = [['demo', 'Demo'], ['mass', '양산'], ['add', '추가 발주'], ['spare', 'Spare'], ['free', '무상 교체']];
function pjPoKindName(v) { for (var i = 0; i < PJ_POKIND.length; i++) if (PJ_POKIND[i][0] === v) return PJ_POKIND[i][1]; return ''; }
function pjPoKindSeg(c) { return pjSeg(c, 'pjPoKind', '종류', PJ_POKIND.map(function (o) { return [o[0], o[1], 'kd-' + o[0]]; }), pjPoKindName(c.pjPoKind) ? c.pjPoKind : ''); }
function pjPoKindTag(c) {   // 왼쪽 목록 딱지
  var v = pjPoKindName(c.pjPoKind) ? c.pjPoKind : '';
  return '<span class="rkd' + (v ? ' kd-' + v : ' none') + '" data-a="pjPoKindPick" data-id="' + c.id + '" role="button" title="P\u004f 종류 고르기">' + (v ? pjPoKindName(v) : '종류') + '</span>';
}
ACT.pjPoKindPick = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var id = el.getAttribute('data-id'); if (!IX.cs[id]) return;
  if (ui.pop && ui.pop.type === 'pjpokind' && ui.pop.id === id) { ui.pop = null; render(); return; }
  var r = el.getBoundingClientRect(); closeFloat(); ui.pop = { type: 'pjpokind', id: id, x: Math.max(8, Math.min(r.left, window.innerWidth - 300)), y: r.bottom + 4, ay: r.top }; render();
};
function pjPoKindPop() {
  var P = ui.pop, c = IX.cs[P.id]; if (!c) return '';
  var cur = pjPoKindName(c.pjPoKind) ? c.pjPoKind : '';
  return '<div class="pop ipop sjpop pjkpop" data-ay="' + (P.ay != null ? P.ay : -1) + '" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px"><div class="ph tx" style="max-width:300px">' + esc(c.name || '') + '</div><div class="psub"><span class="psl">종류</span><span class="pseg pjkseg">' +
    PJ_POKIND.concat([['', '없음']]).map(function (o) { return '<button type="button" class="' + (o[0] ? 'kd-' + o[0] : 'kd-0') + (cur === o[0] ? ' on' : '') + '" data-a="pjSegSet" data-id="' + c.id + '" data-f="pjPoKind" data-v="' + o[0] + '" data-x="1" aria-pressed="' + (cur === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</span></div></div>';
}
/* 총 Qty: 아래 항차 Qty를 저절로 더함(항차가 없으면 자기 Qty). 판 P\u004f 이름 바로 옆 · 왼쪽 목록 */
function pjTotHtml(c) { var t = orderQtyText(c); return '<span class="pjtot' + (t ? '' : ' z') + '" title="아래 항차 Qty 합계 (자동)">총 <b>' + (t ? esc(t.replace(/대$/, '')) : '—') + '</b>' + (t ? '대' : '') + '</span>'; }
function pjRailQty(c, top) {
  var t = top ? orderQtyText(c) : (qtyBare(c.qty) ? qtyBare(c.qty) + '대' : '');
  return '<span class="n rq' + (t ? '' : ' z') + '" title="' + (top ? '아래 항차 Qty 합계 (자동)' : 'Qty') + '">' + (t ? (top ? '총 ' : '') + esc(t) : '—') + '</span>';
}
/* 항차 카드의 P\u004f 번호 칸(사용자 12/17): 여기선 못 씀. 위 P\u004f 이름 칸에 쓰면 저절로 뜸. 누르면 위 칸으로 */
function pjPoShow(o) { var po = String(o.pjPo || '').trim(), nm = String(o.name || '').trim(); if (/^새 PO( \(\d+\))?$/.test(nm)) nm = ''; return po && nm.indexOf(po) >= 0 ? po : nm || po; }
/* PO 번호 칸 = "PO No." · 비면 빨간 "미입력"(사용자 12/17 현황표 요청: "신규" 말고 "PO No. 미입력") */
function pjPoNo(o) { return ftext(o, 'pjPo', 'P\u004f No.', 'pjf').replace('placeholder="미확인"', 'placeholder="미입력"'); }
function pjPoRo(o) {
  var v = pjPoShow(o);
  return fc('pjPo', 'P\u004f No.', '<button type="button" class="pjporo' + (v ? '' : ' none') + '" data-a="pjPoUp" data-id="' + o.id + '" title="여기선 못 써. 위 P\u004f 이름 칸에 쓰면 저절로 떠 (누르면 그 칸으로)">' + (v ? esc(v) : '미입력') + '</button>', !v, v ? 'ro' : 'ro need');
}
ACT.pjPoUp = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')]; if (!c || c.closed) return;
  closeFloat(); ui.editItem = ''; if (ui.fold) delete ui.fold[c.id]; ui.editCase = c.id; ui.focus = 'cedit'; ui.focusEnd = 1; render();
  var q = document.querySelector('.bd .crow[data-id="' + c.id + '"] .cedit'); if (q && q.scrollIntoView) q.scrollIntoView({ block: 'center' });
};
/* 중요 칸(P\u004f 번호 · 출하일 · 도착 희망일 · Qty · 장소 · 담당자)이 비면 class need(빈 칸 글은 다른 빈 칸과 같은 빨간 '미확인'). 판 위 챙길 것 '빈 칸'에도 모임. 칸 어디를 눌러도 바로 씀(이 파일 끝) */
function pjNeed(h) { return h.indexOf('class="ifc empty') < 0 ? h : h.replace('class="ifc empty', 'class="ifc empty need'); }
function pjBlanks(c) {
  if (c.closed || !pjLeaf(c)) return [];
  var o = pjOwner(c), B = [];
  if (isLot(c) && o !== c ? !pjPoShow(o) : pjIsPo(c) && !c.pjPo) B.push(['pjPo', 'P\u004f 번호']);
  if (!String(c.pjShip || '').trim()) B.push(['pjShip', '출하일']);
  if (!parseRdd(c.date || '')) B.push(['date', '도착 희망일']);
  if (!qtyBare(c.qty)) B.push(['qty', 'Qty']);
  if (!pjOwn(c, 'pjPlace')) B.push(['pjPlace', '장소']);
  if (!pjOwn(c, 'pjPpl')) B.push(['pjPpl', '담당자']);
  return B;
}
/* 제품 구분(사용자 12/18 "프로덕트는 칠러 스크러버가 아니고, 장비 또는 파츠로 나뉘어. 장비일 경우는 칠러, 스크러버고, 파츠는 그냥 파츠야"):
 * 1단 [장비 | 파츠] → 장비면 바로 옆 2단 [칠러 | 스크러버]. 관리표 Product · 장비 카드 제목 왼쪽 · 왼쪽 목록 딱지(CHI · SCR · PARTS) 모두 같음.
 * 자료 c.pjKind: 'chi' · 'scr'(= 장비, 옛 자료 그대로 장비로) · 'eq'(장비, 종류 아직) · 'parts' · ''. 칠러 = Ch(채널 수) · 스크러버 = Inlet 수, 파츠는 사양 트리 없음 */
var PJ_KIND = [['chi', '장비 · 칠러', 'CHI'], ['scr', '장비 · 스크러버', 'SCR'], ['parts', '파츠', 'PARTS']];
function pjIsEq(k) { return k === 'eq' || k === 'chi' || k === 'scr'; }
function pjKindName(k) { return k === 'eq' ? '장비' : (PJ_KIND.filter(function (o) { return o[0] === k; })[0] || [0, ''])[1]; }
function pjKindSeg(c) {
  var cur = c.pjKind || '', eq = pjIsEq(cur);
  var b = function (v, t, on, tip) { return '<button type="button" class="pjsb k-' + v + (on ? ' on' : '') + '" data-a="pjKindSet" data-id="' + c.id + '" data-v="' + v + '" aria-pressed="' + on + '" title="' + tip + (on ? ' (다시 누르면 ' + (v === 'chi' || v === 'scr' ? '장비만 남김' : '비움') + ')' : '') + '">' + t + '</button>'; };
  return '<span class="pjkw"><span class="pjseg pjkind" role="group" aria-label="제품 구분">' + b('eq', '장비', eq, '제품: 장비 (칠러 · 스크러버)') + b('parts', '파츠', cur === 'parts', '제품: 파츠') + '</span>' +
    (eq ? '<span class="pjk2w"><span class="pjkar" aria-hidden="true">›</span><span class="pjseg pjkind pjk2" role="group" aria-label="장비 종류">' + b('chi', '칠러', cur === 'chi', '장비 종류: 칠러') + b('scr', '스크러버', cur === 'scr', '장비 종류: 스크러버') + '</span></span>' : '') + '</span>';   // 줄이 좁으면 › 째로 다음 줄
}
ACT.pjKindSet = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')], v = el.getAttribute('data-v'), cur, n; if (!c || c.closed || !/^(eq|parts|chi|scr)$/.test(v)) return;
  cur = c.pjKind || '';
  n = v === 'eq' ? (pjIsEq(cur) ? '' : 'eq') : v === 'parts' ? (cur === 'parts' ? '' : 'parts') : (cur === v ? 'eq' : v);   // 장비 · 파츠를 또 누르면 비움, 칠러 · 스크러버를 또 누르면 장비만
  change(function () { c.pjKind = n; touch('cases', c); }, '제품: ' + (pjKindName(n) || '비움'));
};
/* 사양 트리 박스(사용자 12/17 현황표 수정 요청): 장비 카드 정보 줄에 테두리 박스 하나.
 *  칠러:    No. of Channel [n]  → ├ Ch1 [20~70] °C … └ ChN   (채널마다 온도 범위)
 *  스크러버: No. of Inlet [n] / No. of Channel [m] → ├ Ch1 ← Inlet 1 … (장비 챔버 → 배관 → Inlet → Channel, 보통 같은 수)
 *  비면 빨간 "미확인". 자료 c.pjCh(채널 수, 두 종류 같은 칸) · c.pjInlet · c.pjChT ['20~70', …] */
var PJ_CH_MAX = 12;
function pjN(v) { var n = parseInt(v, 10) || 0; return Math.min(Math.max(n, 0), PJ_CH_MAX); }
function pjChN(c) { return pjN(c.pjCh); }
var PJ_UNK = '<span class="iph unk">미확인</span>';
function pjTrRow(lab, body) { return '<div class="pjtr"><span class="pjtl">' + lab + '</span>' + body + '</div>'; }
function pjSpecBox(c) {
  if (c.pjKind !== 'chi' && c.pjKind !== 'scr') return '';
  var head, rows = '', n, i;
  if (c.pjKind === 'chi') {
    head = fnum(c, 'pjCh', 'No. of Channel', '', c.pjCh || '');
    n = pjChN(c); var t = c.pjChT || [];
    for (i = 0; i < n; i++) { var v = t[i] || '';
      rows += pjTrRow('Ch' + (i + 1), '<span class="ifv' + (v ? '' : ' empty') + '"><input class="fx n unk" data-c="pjChTSet" data-id="' + c.id + '" data-f="pjChT" data-k="' + i + '" value="' + esc(v) + '" placeholder="미확인" aria-label="Ch' + (i + 1) + ' 온도 범위 (예: 20 70)" title="온도 범위: 숫자 둘 (예: 20 70 → 20~70°C)" spellcheck="false" autocomplete="off"><span class="u">°C</span></span>'); }
  } else {
    head = fnum(c, 'pjInlet', 'No. of Inlet', '', c.pjInlet || '') + '<span class="pjsl" aria-hidden="true">/</span>' + fnum(c, 'pjCh', 'No. of Channel', '', c.pjCh || '');
    var ni = pjN(c.pjInlet), nc = pjChN(c); n = Math.max(ni, nc);
    for (i = 0; i < n; i++) rows += pjTrRow(i < nc ? 'Ch' + (i + 1) : PJ_UNK, '<span class="pjarr" aria-hidden="true">←</span><span class="pjtv">' + (i < ni ? 'Inlet ' + (i + 1) : PJ_UNK) + '</span>');
  }
  return '<div class="pjgb pjtree k-' + c.pjKind + '"><div class="pjth">' + head + '</div>' + (rows ? '<div class="pjtrs">' + rows + '</div>' : '') + '</div>';
}
/* Qty. 2 이상 + 도착지가 다르면 한 대(set)씩 트리: ├ #1 → [도착지] [따로 적을 것(출하일 · 상태)]. 같으면 한 줄(나누지 않음). 자료 c.pjSplit ('1'|'') · c.pjSets [{to, nt}] */
function pjQtyBox(c) {
  var q = pjN(qtyBare(c.qty)); if (q < 2 || c.pjSplit !== '1') return '';   // 도착지 같으면 박스 없음(머리 Qty. 옆 고르기만)
  return pjQtyTree(c, q, c.pjSets || [], '');
}
function pjSplitSeg(c) {
  if (pjN(qtyBare(c.qty)) < 2) return '';
  return '<span class="pjseg pjsplit" role="group" aria-label="도착지">' + [['', '도착지 동일'], ['1', '도착지 상이']].map(function (o) {
    return '<button type="button" class="pjsb' + ((c.pjSplit || '') === o[0] ? ' on' : '') + '" data-a="pjSegSet" data-id="' + c.id + '" data-f="pjSplit" data-v="' + o[0] + '" aria-pressed="' + ((c.pjSplit || '') === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</span>';
}
function pjQtyTree(c, q, S, seg) {
  var rows = '';
  for (var i = 0; i < q; i++) { var x = S[i] || {};
    rows += pjTrRow('#' + (i + 1), '<span class="pjarr" aria-hidden="true">→</span>' +
      '<input class="fx pjto unk" data-c="pjSetSet" data-id="' + c.id + '" data-f="pjSets" data-k="' + i + '" data-g="to" value="' + esc(x.to || '') + '" placeholder="미확인" aria-label="#' + (i + 1) + ' 도착지" spellcheck="false" autocomplete="off">' +
      '<input class="fx pjnt" data-c="pjSetSet" data-id="' + c.id + '" data-f="pjSets" data-k="' + i + 'n" data-g="nt" value="' + esc(x.nt || '') + '" placeholder="출하일 · 상태가 다르면" aria-label="#' + (i + 1) + ' 따로 적을 것 (출하일 · 상태)" spellcheck="false" autocomplete="off">'); }
  return '<div class="pjgb pjtree pjqty"><div class="pjth"><span class="ifc ro" data-f="qty"><span class="ifl">Qty.</span><span class="ifs">' + q + '</span></span>' + seg + '</div>' + (rows ? '<div class="pjtrs">' + rows + '</div>' : '') + '</div>';
}
CHG.pjSetSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10), g = el.getAttribute('data-g') === 'nt' ? 'nt' : 'to'; if (!c || !(i >= 0 && i < PJ_CH_MAX)) return;
  var v = keepText(el.value), S = (c.pjSets || []).map(function (x) { return Object.assign({}, x); }); if (((S[i] || {})[g] || '') === v) return;
  change(function () { while (S.length <= i) S.push({ to: '', nt: '' }); S[i][g] = v; c.pjSets = S; touch('cases', c); });
};
function pjTempIn(v) {
  var m = String(v || '').replace(/[〜∼～]/g, '~').match(/-?\d+(?:\.\d+)?/g) || [];
  if (/^\s*\d/.test(v) && /\d\s*-\s*\d/.test(v) && m.length === 2 && m[1] < 0) m[1] = String(-m[1]);   // "20-70" = 20~70 (뒤 숫자 앞 - 는 이음표)
  return m.length >= 2 ? m[0] + '~' + m[1] : m[0] || '';
}
CHG.pjChTSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], i = +el.getAttribute('data-k'); if (!c || !(i >= 0 && i < PJ_CH_MAX)) return;
  var v = pjTempIn(el.value), t = (c.pjChT || []).slice(); if ((t[i] || '') === v) { el.value = v; return; }
  change(function () { while (t.length <= i) t.push(''); t[i] = v; c.pjChT = t; touch('cases', c); });
};
function pjKindTag(c) { var k = PJ_KIND.filter(function (o) { return o[0] === c.pjKind; })[0]; return k ? '<span class="pjktag k-' + k[0] + '" title="' + k[1] + '">' + k[2] + '</span>' : ''; }   // 장비(종류 아직)는 딱지 없음
function pjStageSeg(c) { return pjSeg(c, 'stage', '단계', SJ_STAGES, sjStageKey(c.stage)); }
function pjHlSeg(c) { var h = pjHealth(c); return pjSeg(c, 'pjHl', '상황', [['', '자동 · ' + pjHlName(h.auto ? h.v : pjHealthAuto(c)), 'hl-a'], ['bad', '문제', 'hl-bad'], ['stop', '멈춤', 'hl-stop'], ['ok', '진행 중', 'hl-ok']], c.pjHl || ''); }
/* 장비(항차) 카드 머리 (사용자 12/17): 제목 + Qty / 바로 밑 크게 출하일(Shipping Date) · 도착 희망일 / 묶음 칸 [P\u004f] [장비] [현장] / 자세히(진행 · 조건 · 대금 · 장비 상세) */
function pjDatesHtml(c) {
  var po = pjLotOfPo(c) || pjIsPo(c), df = po ? pjDateDiff(c) : 0, sd = pjDayOf(pjAnyDate(c.pjShip || '')), dl = pjDelivered(c);
  var qn = pjN(qtyBare(c.qty)), same = c.pjSplit === '1' && qn >= 2 && !(c.pjSets || []).some(function (x) { return x && x.nt; }) ? '<span class="pjdd pjsame" title="도착지 상이로 나눈 장비의 출하일이 모두 같음 (다르면 Qty. 트리의 그 줄에 적기)">' + qn + '대 동일</span>' : '';
  var prom = pjDayOf(c.date), tx = function (f) { return trkOldHtml(c, f) + trkBadges(c, f, prom, false, true).h; };   // 53-dates 항차 일정 표와 같은 자료 · 같은 딱지(옛 값 취소선 · 늦음 · 확인)
  return '<div class="pjdates">' + pjAdd(pjNeed(ftext(c, 'pjShip', '출하일 <small>Shipping Date</small>', 'pjf')), pjDd(sd && !dl ? sd : 0) + same + tx('pjShip')) +
    (po ? pjAdd(pjNeed(ftext(c, 'pjEta', '도착 <small>예정</small>', 'pjf')), (dl ? '' : pjDd(pjDayOf(pjAnyDate(c.pjEta || '')))) + tx('pjEta')) : '') +
    pjAdd(pjNeed(fdate(c, 'date', '도착 희망일', true)), (dl ? '' : pjDd(prom)) + tx('date') + (df ? '<span class="pjdiff" title="P\u004f 약속일과 메일 일정이 다름: 어느 쪽이 맞는지 고객에 확인">메일 ' + Math.abs(df) + '일 다름</span>' : '')) + '</div>';
}
function pjTilesHtml(c) {
  var o = pjOwner(c), po = pjLotOfPo(c) || pjIsPo(c), more = pjMoreOn(c);
  var empty = po && isLot(c) && !c.closed && !itemsOf(c.id).some(function (it) { return !it.del && !it.ended; });
  var h = pjDatesHtml(c) + '<div class="pjtiles">' + pjGrp('P\u004f', isLot(c) && o !== c ? pjPoRo(o) : pjIsPo(c) ? pjNeed(pjPoNo(o)) : pjPoNo(o)) + pjGrp('장비', ftext(c, 'model', '장비명', 'md', pjOwn(c, 'model'))) + pjSpecBox(c) + pjQtyBox(c) +
    pjGrp('현장', pjNeed(ftext(c, 'pjPlace', '장소', 'pjf', pjOwn(c, 'pjPlace'))) + pjNeed(ftext(c, 'pjPpl', '담당자', 'pjf', pjOwn(c, 'pjPpl')))) +
    '<span class="pjtend">' + (empty ? '<button type="button" class="pjflow" data-a="pjFlow" data-id="' + c.id + '" title="' + PJ_FLOW.map(function (x) { return x[0]; }).join(' → ') + '">+ 기본 흐름</button>' : '') +
    '<button type="button" class="pjmore" data-a="pjMore" data-id="' + c.id + '" aria-expanded="' + (more ? 'true' : 'false') + '" title="단계 · 상황 · 인코텀즈 · 결제 조건 · 배송지 · 메일 일정 · 승인 기한 · 대금 · 메인 장비 · 공정 · 모델 · 수량">' + (more ? '접기' : '자세히') + '</button></span></div>';
  if (more) h += '<div class="pjtiles pjsub">' + pjGrp('진행', pjStageSeg(c) + pjHlSeg(c), 'pjgseg') +
      pjGrp('조건' + (po ? ' · 대금' : ''), ftext(o, 'pjInco', '인코텀즈', 'pjf') + ftext(o, 'pjPay', '결제 조건', 'pjf') + ftext(o, 'pjShipTo', '배송지', 'pjf') +
      (po ? fdate(c, 'pjMail', '메일 일정') + fdate(c, 'pjAcc', '승인 기한') + pjSeg(c, 'pjPay1', '납품 대금', PJ_PAY_O, c.pjPay1 || '') + pjSeg(c, 'pjPay2', '승인 대금', PJ_PAY_O, c.pjPay2 || '') : '')) +
    pjGrp('장비 상세', ftext(c, 'pjTool', '메인 장비', 'pjf', pjOwn(c, 'pjTool')) + ftext(o, 'pjProc', 'Process', 'pjf') + ftext(c, 'pjItem', '모델 · 수량', 'pjf')) + '</div>';
  return h;
}
var PJ_PAY_O = [['', '아직'], ['bill', '청구함', 'pay-bill'], ['paid', '받음', 'pay-paid']];
function pjMoreOn(c) { return !!(ui.sjf.more && ui.sjf.more[c.id]); }
ACT.pjMore = function (el, e) { if (e) e.stopPropagation(); var id = el.getAttribute('data-id'); ui.sjf.more = ui.sjf.more || {}; if (ui.sjf.more[id]) delete ui.sjf.more[id]; else ui.sjf.more[id] = 1; sjSaveUi(); render(); };
/* 항차 기본 흐름: ◆ P\u004f 받음 아래 층 다섯(위 → 아래 순서). 도착은 약속일, 승인은 승인 기한을 기한으로 */
ACT.pjFlow = function (el, e) {
  if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')], p = c && parentOf(c); if (!c) return;
  change(function () {
    var h = sjNew(c.id, 'me', 'P\u004f 받음' + (p && p.pjPo ? ' ' + p.pjPo : ''), { kind: 'ev', at: sjToday(), noParse: true }); sjAppendO(h, sjTops(c.id).concat([h]));
    var kids = [];
    PJ_FLOW.forEach(function (x) { var it = sjNew(c.id, x[1], x[0], { parent: h.id, noParse: true }), t = x[2] && pjDayOf(c[x[2]]); if (t) { it.due = endOfDay(t); it.day = 1; } kids.push(it); });
    sjRenum(kids);
  });
};

/* ── 이력 띠: 소식 입력 + 월별 (이번 달 · 지난달 펼침, 그 전은 접힘) ── */
function pjMonthName(ym) { var y = +ym.slice(0, 4), m = +ym.slice(5, 7); return m + '월' + (y !== new Date(now()).getFullYear() ? ' \u2019' + String(y).slice(2) : ''); }
function pjAtText(at) { var r = parseRdd(at); if (!r) return ''; if (r.month) return ''; var d = new Date(r.t); return (d.getMonth() + 1) + '/' + d.getDate(); }
var PJ_HIST_ON = false;   // 사용자 12/17 "빼 이딴거": 판에서 소식 · 이력 띠를 없앰. 자료(doc.hist)는 그대로 두고 저장 · 찾기에만 씀
function pjHistHtml(c) {
  if (!PJ_HIST_ON) return '';
  var L = pjLog(c), cur = ymd(now()).slice(0, 7), prev = ymd(new Date(+cur.slice(0, 4), +cur.slice(5, 7) - 2, 1).getTime()).slice(0, 7), G = [], gm = {};
  L.forEach(function (x) { var m = x.at.slice(0, 7); if (m > cur) m = cur; if (!gm[m]) { gm[m] = { m: m, L: [] }; G.push(gm[m]); } gm[m].L.push(x); });
  var h = '<div class="pjhb" data-id="' + c.id + '"><div class="pjhh"><span class="pjhl0">소식 · 이력</span>' +
    '<textarea rows="1" class="pjnin autoh" data-fk="pjn-' + c.id + '" data-id="' + c.id + '" data-e="pjNews" data-nl="1" placeholder="' + (sjLay() === 'ph' ? '새 소식 + Enter' : '소식 한 줄 + Enter (예: 견적 제출 (12/10) · 고객 회신 없음 · 담당자 변경)') + '" aria-label="새 소식" spellcheck="false"></textarea></div>';
  var old = [];
  G.forEach(function (g) {
    var open = g.m >= prev || ui.pj.mo[c.id + g.m] || g === G[0];   // 가장 최근 달은 늘 펼침(오래 조용한 카드도 마지막 소식이 보이게)
    if (!open) { old.push(g); return; }
    h += '<div class="pjmo"><button type="button" class="pjmn" data-a="pjMo" data-k="' + c.id + g.m + '"' + (g.m >= prev || g === G[0] ? ' disabled' : '') + '>' + pjMonthName(g.m) + '</button><div class="pjml">' + g.L.map(function (x) { return pjRecHtml(c, x); }).join('') + '</div></div>';
  });
  if (old.length) h += '<div class="pjold">' + old.map(function (g) { return '<button type="button" class="pjmc" data-a="pjMo" data-k="' + c.id + g.m + '">' + pjMonthName(g.m) + ' <b>' + g.L.length + '</b></button>'; }).join('') + '</div>';
  return h + '</div>';
}
var PJ_MARK = { ev: '◆', done: '✓', fail: '✕' };
function pjRecHtml(c, x) {
  var r = x.r, d = pjAtText(x.at);
  if (x.k !== 'n') {
    var a = '<div class="pjr pjauto k-' + x.k + '" title="판에서: ' + (x.k === 'ev' ? '일어난 일' : x.k === 'done' ? '끝낸 줄' : '안 됨') + '"><span class="pjd">' + esc(d) + '</span><span class="pjk">' + PJ_MARK[x.k] + '</span><span class="pjtx">' + pjMark(x.tx) + '</span></div>';
    if (x.k !== 'ev' || x.it.ended || c.closed) return a;
    var g = pjEvSug(c, x.it), id = x.it.id;
    if (!g.fx && !g.sg.length) return a;
    return a + '<div class="pjsg">' + (g.fx ? '<span class="pjs"><button type="button" class="pjsa" data-a="pjEvFx" data-id="' + id + '" title="이 카드 단계 바꾸기">단계 → ' + esc(sjStageName(g.fx)) + '</button><button type="button" class="pjsx" data-a="pjEvFxNo" data-id="' + id + '" title="필요 없음" aria-label="필요 없음">' + ICO.x + '</button></span>' : '') +
      g.sg.map(function (o) { return pjSugBtn('pjEvSug', 'pjEvNo', id, o.i, o.s); }).join('') + '</div>';
  }
  if (ui.pj.ed === r.id) return '<div class="pjr pjedr"><textarea rows="1" class="pjnin pjre autoh" data-fk="pjre" data-id="' + r.id + '" data-e="pjNewsEdit" data-nl="1" aria-label="소식 고치기">' + esc((d ? d + ' ' : '') + r.tx) + '</textarea></div>';
  var sgOk = function (s, i) { return (r.sgd || []).indexOf(i) < 0 && !pjHave(r.caseId, s); }, sg = (r.sg || []).filter(sgOk);
  return '<div class="pjr" data-id="' + r.id + '"><span class="pjd">' + esc(d) + '</span>' + (ui.pj.tyOpen === r.id ? '<span class="pjseg pjtys" role="group" aria-label="종류">' + PJ_TY.map(function (t) { return '<button type="button" class="pjsb' + (t[0] === (r.ty || 'etc') ? ' on' : '') + '" data-a="pjTySet" data-id="' + r.id + '" data-v="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</span>'
      : '<button type="button" class="pjty t-' + (r.ty || 'etc') + '" data-a="pjTyOpen" data-id="' + r.id + '" title="눌러서 종류 고르기">' + pjTyName(r.ty) + '</button>') +
    '<span class="pjtx" data-a="pjNewsEd" data-id="' + r.id + '">' + pjMark(r.tx) + (r.fx ? ' <span class="pjfx">단계 → ' + esc(sjStageName(r.fx[1])) + '</span>' : '') + '</span>' +
    (TOUCH ? '' : '<button type="button" class="pjx" data-a="pjNewsDel" data-id="' + r.id + '" title="삭제하기 (Ctrl+Z로 되돌리기)" aria-label="삭제하기">' + ICO.x + '</button>') + '</div>' +
    (sg.length || pjDnList(r).length ? '<div class="pjsg">' + pjDnList(r).map(function (id) { return '<span class="pjs pjsd"><button type="button" class="pjsa" data-a="pjDn" data-id="' + r.id + '" data-it="' + id + '" title="이 소식으로 판의 그 줄을 끝내기">✓ ' + esc(IX.item[id].text) + ' <small>끝내기</small></button><button type="button" class="pjsx" data-a="pjDnNo" data-id="' + r.id + '" data-it="' + id + '" title="필요 없음" aria-label="필요 없음">' + ICO.x + '</button></span>'; }).join('') + (r.sg || []).map(function (s, i) { return !sgOk(s, i) ? '' : pjSugBtn('pjSugAdd', 'pjSugNo', r.id, i, s); }).join('') + '</div>' : '');
}
var PJ_COLN = { me: '내 차례', 'in': '내부', cu: '고객' };
function pjSugBtn(a, no, id, i, s) {
  if (s[3]) return '<span class="pjs"><button type="button" class="pjsa" data-a="' + a + '" data-id="' + id + '" data-i="' + i + '" title="판의 그 줄에 기한 넣기">기한 ' + esc(fmtMD(now() + s[2] * DAY)) + ' → ' + esc(s[0]) + '</button><button type="button" class="pjsx" data-a="' + no + '" data-id="' + id + '" data-i="' + i + '" title="필요 없음" aria-label="필요 없음">' + ICO.x + '</button></span>';
  return '<span class="pjs"><button type="button" class="pjsa" data-a="' + a + '" data-id="' + id + '" data-i="' + i + '" title="판에 할 일로 넣기 (' + PJ_COLN[s[1]] + ' 칸)">+ ' + esc(s[0]) + ' <small>' + PJ_COLN[s[1]] + ' · ' + (s[2] ? esc(fmtMD(now() + s[2] * DAY)) : '오늘') + '</small></button><button type="button" class="pjsx" data-a="' + no + '" data-id="' + id + '" data-i="' + i + '" title="필요 없음" aria-label="필요 없음">' + ICO.x + '</button></span>';
}
function pjAddTask(cid, s) { var ex = s[3] && IX.item[s[3]]; if (ex) { ex.due = endOfDay(now() + s[2] * DAY); ex.day = 1; touch('items', ex); return ex; } var it = sjNew(cid, s[1], s[0], { noParse: true }); it.due = endOfDay(now() + s[2] * DAY); it.day = 1; sjAppendO(it, sjTops(cid).concat([it])); touch('items', it); return it; }
ACT.pjEvSug = function (el, e) {
  if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')], i = +el.getAttribute('data-i'), c = it && IX.cs[it.caseId], r = it && pjRule(it.text), s = r && r[2] && r[2][i]; if (!s || !c) return;
  change(function () { pjAddTask(c.id, s); it.pjSgd = (it.pjSgd || []).concat([i]); touch('items', it); });
};
ACT.pjEvNo = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')], i = +el.getAttribute('data-i'); if (!it) return; change(function () { it.pjSgd = (it.pjSgd || []).concat([i]); touch('items', it); }); };
ACT.pjEvFx = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')], c = it && IX.cs[it.caseId]; if (!c) return; var g = pjEvSug(c, it); if (!g.fx) return; change(function () { c.stage = g.fx; touch('cases', c); it.pjFxNo = 1; touch('items', it); }, '단계: ' + sjStageName(g.fx)); };
ACT.pjEvFxNo = function (el, e) { if (e) e.stopPropagation(); var it = IX.item[el.getAttribute('data-id')]; if (!it) return; change(function () { it.pjFxNo = 1; touch('items', it); }); };
ACT.pjMo = function (el, e) { if (e) e.stopPropagation(); var k = el.getAttribute('data-k'); if (ui.pj.mo[k]) delete ui.pj.mo[k]; else ui.pj.mo[k] = 1; render(); };
/* 소식 저장: 날짜 · 종류 읽기 → 단계 옮기기(그 소식이 가장 최근이고 앞 단계로 갈 때만, 반품 · 보류는 언제든) → 후속 할 일 제안 */
ENT.pjNews = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], v = lineText(el.value); if (!c || !v) return;
  var sp = pjSplit(v), at = sp.at || sjToday(), tx = sp.tx || v, rule = pjRule(tx), plan = pjPlan(v, sp.at || pjAnyDate(tx)), rec = { id: uid(), caseId: c.id, at: plan ? sjToday() : at, tx: tx, ty: pjGuess(tx), c: now() };
  var latest = !pjNews(c).some(function (r) { return pjAtKey(r.at) > pjAtKey(at); }), st = rule && rule[1], cur = sjStageKey(c.stage);
  if (st && latest && st !== cur && (st === 'hold' || !cur || cur === 'hold' || (PJ_ORD[st] || 0) > (PJ_ORD[cur] || 0))) rec.fx = [cur, st];
  var dn = pjCloses(c, tx); if (dn.length) rec.dn = dn;
  if (plan) { rule = null; rec.fx = null; var pt = (tx.replace(/^[^:：]{0,24}[:：]\s*/, '').replace(new RegExp('\\s*\\(?(' + PJ_DT + ')\\)?', 'g'), '').replace(/\s*(예정|계획)(이야|임|됨)?\s*$/, '').trim() || tx) + ' 확인', pm = pjMatch(c.id, pt, dn), pd = Math.max(0, Math.round((parseRdd(plan).t - new Date(new Date(now()).toDateString()).getTime()) / DAY));
    rec.sg = [pm ? [pm.text, 'me', pd, pm.id] : [pt, 'me', pd, '', 'plan']]; }   // 같은 일이 이미 판에 있으면 새 줄 대신 그 줄에 기한만   // "…예정 (2/17)" = 앞으로 할 일: 이력엔 오늘 소식으로, 그 날짜 기한의 할 일 제안
  else if (rule && rule[2] && pjAtKey(at) >= ymd(now() - 30 * DAY)) rec.sg = rule[2].map(function (s) { return s.slice(); });   // 30일 넘은 옛 소식은 제안 없이 기록만
  el.value = ''; ui.focus = window.__noFocus ? '' : el.getAttribute('data-fk');
  change(function () { put('hist', rec); if (rec.fx) { c.stage = rec.fx[1]; touch('cases', c); } });
};
/* 소식이 "회신 · 답 · 받음 · 확인 · 완료"이고 기다리는 줄 · 내 차례 줄과 낱말이 겹치면 → 그 줄 끝내기 제안 */
function pjCloses(c, tx) {
  if (!/회신|답|받음|받았|확인|완료|끝|됨|해결/.test(tx) || /없|안 ?(옴|왔|됨)|미회신|못|(회신|답|확인) ?예정|아직/.test(tx)) return [];
  var W = pjWords(tx);
  return itemsOf(c.id).filter(function (it) {
    if (it.ended || sjDone(it) || it.fail || sjK(it) === 'ev') return false;
    var X = pjWords(it.text); return X.some(function (w) { return w.length > 1 && !/^(확인|회신|답|받기|진행|일정|고객|고객사|내부)$/.test(w) && W.some(function (v) { return v.indexOf(w) >= 0 || w.indexOf(v) >= 0 && v.length > 2; }); });
  }).map(function (it) { return it.id; }).slice(0, 3);
}
ACT.pjDn = function (el, e) {
  if (e) e.stopPropagation(); var x = IX.hm[el.getAttribute('data-id')], iid = el.getAttribute('data-it'), it = IX.item[iid]; if (!x || !it) return;
  change(function () { setSide(it, 'done', '끝'); x.dnd = (x.dnd || []).concat([iid]); touch('hist', x); }, '끝으로 옮겼어: ' + it.text);
};
ACT.pjDnNo = function (el, e) { if (e) e.stopPropagation(); var x = IX.hm[el.getAttribute('data-id')]; if (!x) return; change(function () { x.dnd = (x.dnd || []).concat([el.getAttribute('data-it')]); touch('hist', x); }); };
function pjDnList(r) { return (r.dn || []).filter(function (id) { var it = IX.item[id]; return it && !it.del && !sjDone(it) && (r.dnd || []).indexOf(id) < 0; }); }
/* 앞으로 있을 일: "예정 · 계획"이 들어 있고 날짜가 있으면, 연도 없는 날짜는 오늘 뒤 가장 가까운 날로 */
function pjAnyDate(t) { var m = new RegExp('(?:^|[\\s(])(' + PJ_DT + ')(?=$|[\\s),])').exec(t || ''); return m ? pjParse(m[1]) || '' : ''; }
function pjPlan(tx, at) {
  if (!at || at.length !== 10 || !/예정|계획/.test(tx)) return '';
  var t = parseRdd(at).t, T = new Date(now()); T.setHours(0, 0, 0, 0);
  if (t < T.getTime() && !/\d{2,4}\s*[년\-./]\s*\d{1,2}\s*[-./월]/.test(tx)) { var d = new Date(t); d.setFullYear(d.getFullYear() + 1); if (d.getTime() >= T.getTime() && d.getTime() - T.getTime() < 300 * DAY) t = d.getTime(); }
  return t >= T.getTime() ? ymd(t) : '';
}
ACT.pjNewsEd = function (el, e) { if (e) e.stopPropagation(); var id = el.getAttribute('data-id'); if (!IX.hm[id]) return; ui.pj.ed = id; ui.focus = 'pjre'; render(); };
ENT.pjNewsEdit = function (el) {
  var x = IX.hm[el.getAttribute('data-id')], v = lineText(el.value); if (ui.pj.ed === el.getAttribute('data-id')) ui.pj.ed = '';
  if (!x || !v) { render(); return; }
  var sp = pjSplit(v), at = sp.at || x.at, tx = sp.tx || v; if (at === x.at && tx === x.tx) { render(); return; }
  change(function () { x.at = at; x.tx = tx; touch('hist', x); });
};
document.addEventListener('focusout', function (e) { var el = e.target; if (!SJ || rendering || !el.classList || !el.classList.contains('pjre')) return; setTimeout(function () { if (document.activeElement !== el && ui.pj.ed === el.getAttribute('data-id') && !(el.value || '').trim()) { ui.pj.ed = ''; render(); } }, 0); });
if (SJ) document.addEventListener('keydown', function (e) { var el = e.target; if (e.key !== 'Escape' || !el.classList || !el.classList.contains('pjre')) return; e.preventDefault(); e.stopPropagation(); escAt = Date.now(); pendingCommit = null; ui.pj.ed = ''; render(); }, true);
ACT.pjNewsDel = function (el, e) { if (e) e.stopPropagation(); var x = IX.hm[el.getAttribute('data-id')]; if (!x) return; change(function () { x.del = 1; touch('hist', x); }, '소식을 지웠어 (Ctrl+Z로 되돌리기)'); };
ACT.pjSugAdd = function (el, e) {
  if (e) e.stopPropagation();
  var x = IX.hm[el.getAttribute('data-id')], i = +el.getAttribute('data-i'), s = x && x.sg && x.sg[i]; if (!s) return;
  change(function () {
    pjAddTask(x.caseId, s);
    x.sgd = (x.sgd || []).concat([i]); touch('hist', x);
  });
};
ACT.pjSugNo = function (el, e) { if (e) e.stopPropagation(); var x = IX.hm[el.getAttribute('data-id')], i = +el.getAttribute('data-i'); if (!x) return; change(function () { x.sgd = (x.sgd || []).concat([i]); touch('hist', x); }); };

/* ── 판 위: 상황 합계(거르기) · 챙길 것 · 찾기 ── */
function pjQ() { return (ui.pj.q || '').trim().toLowerCase(); }
function pjMark(t) { var q = pjQ(), s = String(t || ''); var i = q ? s.toLowerCase().indexOf(q) : -1; if (i < 0) return esc(s).replace(/\n/g, '<br>'); return esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length)); }
function pjText(c) {
  var a = [c.name, sjStageName(c.stage), c.pjShip, c.story]; PJ_INFO.forEach(function (x) { a.push(c[x[0]]); });
  pjLog(c).forEach(function (x) { a.push(x.tx); }); itemsOf(c.id).forEach(function (it) { a.push(it.text); }); (Array.isArray(c.bgl) ? c.bgl : []).forEach(function (b) { a.push(b && b.t); });
  return a.join('\n').toLowerCase();
}
function pjOne(c) { var q = pjQ(), co = IX.company[c.companyId]; return (!ui.pj.hl || pjHealth(c).v === ui.pj.hl) && (!q || pjText(c).indexOf(q) >= 0 || (co && co.name.toLowerCase().indexOf(q) >= 0)); }
function pjShow(c) { if (!ui.pj.hl && !pjQ()) return true; if (pjOne(c)) return true; if (isLot(c)) { var p = parentOf(c); return !!(p && pjQ() && !ui.pj.hl && pjOne(p)); } return lotsOfOrder(c).some(function (l) { return !l.closed && pjOne(l); }); }
function pjScopeCases() {
  var cos = ui.co && IX.company[ui.co] ? [IX.company[ui.co]] : companies(), out = [];
  cos.forEach(function (co) { casesOf(co.id, false).forEach(function (c) { if (!ui.only || c.id === ui.only || c.parent === ui.only) out.push(c); }); });
  return out;
}
function pjWatch() {
  var W = { lot: [], pay: [], diff: [], late: [], wait: [], quiet: [], sug: [], blank: [] }, N = { bad: 0, stop: 0, ok: 0 };
  pjScopeCases().forEach(function (c) {
    var leaf = pjLeaf(c); if (leaf) N[pjHealth(c).v]++;
    var bl = pjBlanks(c); if (bl.length) W.blank.push({ c: c, f: bl[0][0], t: '빈 칸: ' + bl.map(function (x) { return x[1]; }).join(' · '), s: '눌러서 채우기' });
    if (pjLotOfPo(c) && !c.closed) {   // 항차마다: 약속일 · 승인 기한 · 대금 · 일정 다름
      var pd = pjDayOf(c.date), ad = pjDayOf(c.pjAcc), dd = pd ? dayDiff(pd, now()) : null, df = pjDateDiff(c);
      if (dd != null && !pjDelivered(c) && dd <= PJ_SOON) W.lot.push({ c: c, t: '약속일 ' + fmtMD(pd) + (dd < 0 ? ' · ' + (-dd) + '일 지남' : ' · ' + dd + '일 남음'), s: (sjStageName(c.stage) || '단계 —') + ' · 아직 도착 전' });
      if (ad && dayDiff(ad, now()) < 0 && !/^(run|mass)$/.test(sjStageKey(c.stage))) W.lot.push({ c: c, t: '승인 기한 ' + fmtMD(ad) + ' 지남', s: '고객 승인 아직' });
      if (pjDelivered(c) && c.pjPay1 !== 'paid') W.pay.push({ c: c, t: '납품 대금 ' + PJ_PAY[c.pjPay1 || ''], s: '도착 · 셋업 단계인데 아직 못 받음' });
      if ((/^(run|mass)$/.test(sjStageKey(c.stage)) || (ad && dayDiff(ad, now()) < 0)) && c.pjPay2 !== 'paid') W.pay.push({ c: c, t: '승인 대금 ' + PJ_PAY[c.pjPay2 || ''], s: '승인 뒤 대금 아직' });
      if (df) W.diff.push({ c: c, t: 'P\u004f 약속일 ' + fmtMD(pjDayOf(c.date)) + ' ≠ 메일 일정 ' + fmtMD(pjDayOf(c.pjMail)), s: Math.abs(df) + '일 차이 · 어느 쪽인지 확인' });
    }
    pjOverdue(c).forEach(function (it) { W.late.push({ c: c, it: it, t: it.text, s: (-dayDiff(it.due, now())) + '일 지남' }); });
    pjNoReply(c).forEach(function (it) { W.wait.push({ c: c, it: it, t: it.text, s: sjDayN(sjSince(it)) + '일째 ' + (colKey(it) === 'in' ? '내부' : '고객') + ' 답 없음' }); });
    if (pjQuiet(c) && !pjNoReply(c).length) W.quiet.push({ c: c, t: (sjStageName(c.stage) || '') + ' 확인 필요 · ' + pjQuietD(c) + '일 넘게 조용함', s: '마지막 ' + fmtMD(pjLastT(c)) });
    pjNews(c).forEach(function (r) { (r.sg || []).forEach(function (s, i) { if ((r.sgd || []).indexOf(i) < 0 && !pjHave(c.id, s)) W.sug.push({ c: c, t: s[0], s: '소식: ' + r.tx }); }); });
    itemsOf(c.id).forEach(function (it) { if (sjK(it) !== 'ev' || it.ended) return; var g = pjEvSug(c, it); g.sg.forEach(function (o) { W.sug.push({ c: c, it: it, t: o.s[0], s: '◆ ' + it.text }); }); if (g.fx) W.sug.push({ c: c, it: it, t: '단계 → ' + sjStageName(g.fx), s: '◆ ' + it.text }); });
  });
  return { W: W, N: N };
}
var PJ_SOON = 45;   // 항차 약속일 45일 안(배로 가면 출하가 이미 급함)
var PJ_W = [['lot', '납품 약속일'], ['diff', '일정 다름 · 확인'], ['pay', '대금'], ['late', '기한 지남'], ['wait', '답 기다림 3일+'], ['quiet', '조용함 · 확인 필요'], ['blank', '빈 칸 · 미확인']].concat(PJ_HIST_ON ? [['sug', '안 고른 후속 할 일']] : []);   // 제안 단추는 이력 띠에 있었음 → 띠를 없애며 같이 뺌
function pjTopHtml() {
  var X = pjWatch(), W = X.W, N = X.N, tot = PJ_W.reduce(function (a, k) { return a + W[k[0]].length; }, 0);
  var h = '<div class="pjtop"><div class="pjbar">' + PJ_HL.map(function (x) { return '<button type="button" class="pjsum s-' + x[0] + '" data-a="pjHl" data-v="' + x[0] + '" aria-pressed="' + (ui.pj.hl === x[0]) + '" title="이 상황인 프로젝트만 보기"><i></i>' + x[1] + '<b>' + N[x[0]] + '</b></button>'; }).join('') +
    '<span class="pjsep" aria-hidden="true"></span><span class="pjwl">챙길 것</span>' + (tot ? PJ_W.map(function (k) { var n = W[k[0]].length; return n ? '<button type="button" class="pjw w-' + k[0] + '" data-a="pjTop" data-v="' + k[0] + '" aria-expanded="' + (ui.pj.top === k[0]) + '">' + k[1] + ' <b>' + n + '</b></button>' : ''; }).join('') : '<span class="pjw0">없음</span>') +
    '<span class="pjsp"></span><label class="pjfind">' + svgIco('<circle cx="7" cy="7" r="4.5"></circle><path d="M10.5 10.5 14 14"></path>', 14) + '<input type="search" class="pjq" data-fk="pjq" data-i="pjFind" value="' + esc(ui.pj.q) + '" placeholder="찾기 (줄 · 배경까지)" aria-label="찾기"></label></div>';
  var L = ui.pj.top && W[ui.pj.top];
  if (L && L.length) h += '<div class="pjwlist">' + L.map(function (x) { var p = parentOf(x.c), co = IX.company[x.c.companyId]; return '<button type="button" class="pjwi" data-a="pjGo" data-id="' + x.c.id + '"' + (x.it ? ' data-it="' + x.it.id + '"' : '') + (x.f ? ' data-f="' + x.f + '"' : '') + '><span class="pjwc">' + esc((co ? co.name + ' · ' : '') + (p ? p.name + ' · ' : '') + (x.c.name || '')) + '</span><span class="pjwt">' + esc(x.t) + '</span><small>' + esc(x.s) + '</small></button>'; }).join('') + '</div>';
  return h + '</div>';
}
ACT.pjHl = function (el, e) { if (e) e.stopPropagation(); var v = el.getAttribute('data-v'); ui.pj.hl = ui.pj.hl === v ? '' : v; render(); };
ACT.pjTop = function (el, e) { if (e) e.stopPropagation(); var v = el.getAttribute('data-v'); ui.pj.top = ui.pj.top === v ? '' : v; pjSaveUi(); render(); };
ACT.pjFind = function (el) { ui.pj.q = el.value; ui.focus = 'pjq'; render(); };
/* 챙길 것 → 그 카드(줄이 있으면 그 줄)로 */
ACT.pjGo = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')], iid = el.getAttribute('data-it'); if (!c) return;
  var p = parentOf(c); ui.pj.hl = '';
  if (ui.fold) { if (p) delete ui.fold[p.id]; delete ui.fold[c.id]; }
  if (ui.coFold) delete ui.coFold[c.companyId];
  selectCase(c.id, false, true);
  var t = (iid && document.querySelector('.bd .ln[data-id="' + iid + '"]')) || document.querySelector('.bd .crow[data-id="' + c.id + '"]');
  if (t) { t.scrollIntoView({ block: 'center' }); if (iid && IX.item[iid] && typeof sjMarkCur === 'function') { ui.cur = { t: 'i', id: iid }; sjMarkCur(); } }
  var f = el.getAttribute('data-f'), q = f && document.querySelector('.bd .crow[data-id="' + c.id + '"] > .sjhd .ifc[data-f="' + f + '"], .bd .crow[data-id="' + c.id + '"] > .pjdates .ifc[data-f="' + f + '"], .bd .crow[data-id="' + c.id + '"] > .pjtiles .ifc[data-f="' + f + '"]');   // 빈 칸: 그 칸에서 바로 쓰기
  if (q) { var b = q.querySelector('input.fx, button'); if (b && b.tagName === 'INPUT') b.focus(); else if (b) b.click(); }
};
/* 칸(이름표 + 값) 어디를 눌러도 그 칸을 바로 씀: 값이 작게 보이는 빈 칸("미확인")도 칸 전체가 누르는 자리 (사용자 12/17: 빈 칸으로 두면 고치기 어려움) */
if (SJ) document.addEventListener('click', function (e) {
  var t = e.target; if (!t.closest || t.closest('input,textarea,button,select')) return;
  var c = t.closest('.ifc[data-f]'); if (!c) return;   // 앞선 클릭 처리에서 판을 다시 그렸으면 t는 이미 떨어진 노드 → 아래에서 id로 다시 찾음
  var act = t.closest('[data-a]'); if (act && c.contains(act)) return;
  var crow = c.closest('.crow[data-id]'), cid = crow && crow.getAttribute('data-id'), f = c.getAttribute('data-f'), sub = !!c.closest('.pjsub');
  setTimeout(function () {
    var q = c.isConnected ? c : cid && document.querySelector('.bd .crow[data-id="' + cid + '"] ' + (sub ? '.pjsub ' : '') + '.ifc[data-f="' + f + '"]'); if (!q) return;
    var i = q.querySelector('input.fx, textarea'), b = q.querySelector('button');
    if (i && !i.readOnly) { focusQuiet(i); try { var n = i.value.length; i.setSelectionRange(n, n); } catch (x) {} } else if (b) b.click();
  }, 0);
});

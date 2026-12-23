/* ───────── 현황판 탭 (수주 189, 12/23 사용자: 종이 메모 사진 "이런 식으로 지금 챙기고 있거든 · 원래 디테일은 챙기되 이런 것들을 어떻게 해야 눈에 잘 띄게 실시간으로 여러 항목을 타다닥 관리할까" → "한 번 구현 부탁해") ─────────
 * 위쪽 크롬 탭(ui.tplView 9, Dashboard 바로 옆). 모든 업체 · P\u004f 의 할 일에서 "이슈"만 한 줄씩 모아 봄. 자료는 P\u004f 할 일 그대로(따로 저장하는 목록 없음) — 여기서 고치면 P\u004f 할 일이 바뀜.
 * 이슈 하나 = 할 일 목록의 맨 윗줄 하나(◆ 모듈은 모듈 하나) + 딸린 줄. 윗줄을 체크했어도 딸린 줄이 남았으면 아직 이슈.
 *  · 다음 할 일(cur)  = 딸린 줄 중 안 끝난 첫 줄. 없으면 윗줄 자신
 *  · 지금 상황(sit)   = 끝낸 줄 · "누구: 말" · "… 완료" 같은 기록 줄 중 가장 최근. 여기서 쓰면 다음 할 일 바로 위에 끝낸 줄로 쌓임(it.sit = 1)
 *  · 차례(turn)       = 줄의 칸(내부 · 고객) → 여기서 누른 값(it.tn) → PIC 이름 → 글("개발팀 회신 대기중")
 *  · 기한(due)        = 줄 날짜 → 글 속 "12/24까지" → 시점 글("출하 전")
 * 다 올리면 또 긴 목록 → 올라오는 줄: 이야기가 시작된 것(기록 · 딸린 줄 있음) · 남의 차례 · P\u004f 마다 지금 할 일 · 14일 안 기한 · 빨강 · 노랑 · 직접 올린 것(it.bd = 1). 나머지는 "그다음 할 일 n"(접힘)
 * 순서 = 급한 순. 고치는 동안엔 줄이 안 튀게 그대로(ST_HOLD), 1분 손을 떼면 다시 급한 순. 체크한 줄은 그 자리에 흐리게 */
var ST_NEAR = 14, ST_HOLD = 60000;
var stF = null, stAt = 0, stTm = 0;   // stF = 지난번에 보인 차례 { me: [id], wait: [id], day }, stAt = 마지막으로 고친 때

/* ── 글 읽기 ── */
var ST_WD = '일월화수목금토';
function stBare(t) { return String(t || '').replace(/\s*[(\[][^()\[\]]*[)\]]\s*$/, '').replace(/[\s.!~]+$/, ''); }   // 끝의 (기한 12/24) · 마침표 뺌
var ST_OPEN = /(기|필요(함)?|예정|까지|중|할\s?것|야\s?(함|됨|해|돼|한다|된다|할\s?듯)|기다림|급함|(요망|부탁|바람)(함|드림)?|(안|못|미)\s?(옴|왔음|받음|함|했음|됨|됐음|보냄|보냈음)|\?)$/;   // 앞으로 할 일 · 기다리는 말 · 아직 안 된 말
var ST_ACT = /(기|필요(함)?|예정|까지|중|것|야\s?(함|됨|해|돼)|기다림|확인|요청|작성|발송|송부|회신|준비|검토|문의|전달|등록|접수|제출|보고|정리|수정|업데이트|체크|미팅|회의|메일|전화|공유|협의|조율|독촉|재촉|\?)$/;
/* "누구: 말"의 누구인지. 1 = 틀림없는 사람 · 부서 · 업체, 0 = 모름, -1 = 사람이 아닌 말머리("긴급: 견적서 재발송") */
var ST_TAG = /^(긴급|급함?|중요|필수|우선|주의|참고|확인|요청|추가|다음|할\s?일|메모|비고|기한|납기|마감|목표|일정|견적서?|발주서?|도면|사양서?|자료|서류|선적|출하|입금|대금|품질|todo|to\s?do|p\u004f|rfq|plm|fat|sat|\S*\d\S*)$/i;
var ST_ORG = /(고객|업체|포워더|법인|대리점|에이전트|agent|벤더|협력사|운송사|선사|관세사|본사|지사|담당자?|님|씨|측)$/i;
function stWho(h) {
  h = String(h || '').trim(); var k = h.replace(/\s+/g, '').toLowerCase(); if (!k) return 0;
  if (ST_US.test(h) || ST_ORG.test(h) || /고객/.test(h)) return 1;
  if ((doc.people || []).some(function (p) { return !p.del && String(p.name || '').replace(/\s+/g, '').toLowerCase() === k; })) return 1;
  if (k.length > 1 && companies().some(function (c) { return String(c.name || '').replace(/\s+/g, '').toLowerCase().indexOf(k) === 0; })) return 1;
  return ST_TAG.test(h) ? -1 : ST_IN.test(h) ? 1 : 0;
}
/* "누구: 말"의 누구. 시각의 ":"("고객 미팅 1/7 14:00")과 주소("https:")는 말머리가 아님(수주 193, 검사 F344) */
function stSay(s) { var m = /^\s*([^\s\d:：][^:：\n]{0,11}?)\s*[:：]\s*\S/.exec(String(s || '')); return m && !/https?$/i.test(m[1]) && !(/\d$/.test(m[1]) && /[:：]\d$/.test(m[0])) ? m[1] : ''; }
/* 하위로 적은 "일어난 일": "개발: 현실적으로 어려움" · "사양서 발송 완료". 헷갈리면 할 일로 봄(할 일이 상황 칸에 숨는 것이 더 나쁨, 검사 F314 "도면 받아야함" · "긴급: 견적서 재발송") */
function stIsLog(t) {
  var s = stBare(t); if (!s || ST_OPEN.test(s)) return false;
  var m = stSay(s);
  if (m) { var w = stWho(m); if (w > 0 || !w && !ST_ACT.test(s)) return true; }
  return /(완료(함|됨)?|받음|왔음|보냄|보냈음|했음|됐음|[가-힣]\s?(함|됨|옴))$/.test(s);
}
/* 글 속 기한: "12/24까지" · "(기한 12/24)" · "24일까지" · "다음 주 월요일까지" · "이번 주 중으로". 상대 날짜는 적은 날(base) 기준. 여러 개면 안 지난 것 중 가장 이른 것 */
var ST_HM = '(?:\\s*(?:오전|오후|저녁|아침|밤))?(?:\\s*\\d{1,2}\\s?(?:시(?:\\s?(?:\\d{1,2}\\s?분|반))?|:\\d{2}))?(?:\\s*(?:이전|전))?';
var ST_TAIL0 = '(?:\\s*\\([' + ST_WD + ']\\))?(?:\\s*[' + ST_WD + ']요일)?' + ST_HM, ST_TAIL = ST_TAIL0 + '(?:\\s*(?:중|안|내))?\\s*(?:까지|이내|마감|안에|내로|중으로|목표)';
var ST_MD = '((?:\\d{4}[./-])?\\d{1,2}\\s?[./]\\s?\\d{1,2}|\\d{1,2}월\\s?\\d{1,2}일)', ST_MDX = ST_MD + '(?!\\d|\\s?(?:개월|달|주|배|%|억|만|천|년|일|시간))';   // "납기 1.5개월 단축"은 날짜가 아님
var ST_RX = [new RegExp(ST_MD + ST_TAIL, 'g'), new RegExp('(?:기한|마감|납기|목표|due|by|until)\\s*[:：]?\\s*' + ST_MDX, 'gi'), new RegExp('(?:^|[\\s(,])~\\s*' + ST_MDX, 'g')];
var ST_RD = new RegExp('(?:^|[^\\d월/.])(\\d{1,2})일' + ST_TAIL0 + '(?:\\s*중)?\\s*(?:까지|마감|중으로|목표)', 'g');
var ST_RN = /(\d{1,3}|일)\s?(일|주일|주|시간)\s*(?:안에|안으로|이내(?:에|로)?|내로|내에|내(?![가-힣]))/g;   // "3일 안에" = 적은 날부터 3일(3일 날이 아님, 검사 F316)
/* "설치 후 2주 이내" · "납기 4주 이내로 단축" · "응답시간 24시간 이내 조건" = 언제부터인지 모르는 조건이지 오늘부터 센 기한이 아님(수주 194, 검사 F347) */
var ST_CND = /(?:후|뒤|이후|납기|유효\s?기간|기간|보증|응답(?:\s?시간)?|대응(?:\s?시간)?|주기|조건|기준|운송|배송|제작|생산|(?:접수|발생|요청|고장|주문|발주|도착|설치|입고|출고|계약|통보|문의|필요|이상)\s?시|리드\s?타임|L\/?T|[가-힣](?:고|면|부터))(?:은|는|이|가|을|를)?\s*[:：]?\s*$/i, ST_CND2 = /^\s*(?:(?:단축|조건|표기|보장|유지|기준|가능)|[가-힣]{1,6}\s(?:조건|보장|기준)(?:$|[\s은는이가을를]))/;
var ST_RE = /(연말|월말|이달\s?말|이번\s?달\s?말|이번\s?달|이달|금월|올해|연)\s*(?:까지|이내|안에|내(?:로|에)?(?![가-힣])|중으로|목표)/g, ST_RMO = /(?:^|[^\d./])(\d{1,2})월\s*(말|중순|초)?\s*까지/g;
var ST_RW = new RegExp('(오늘|금일|EOD|내일|명일|익일|모레|글피|이번\\s?주|다다음\\s?주|다음\\s?주|차주|금주)?\\s*(?:([' + ST_WD + '])요일)?' + ST_HM + '(?:(?:\\s*(?:중|안|내))?\\s*(?:까지|이내|안에|내로|중으로)|\\s*내(?![가-힣]))', 'g');
function stDayAt(base, n) { var x = new Date(d0(base)); x.setDate(x.getDate() + n); return x.getTime(); }
function stSpan(n, u, base) { if (n === '일') { if (u !== '주일' && u !== '주') return 0; n = 1; } return stDayAt(base, u === '일' ? +n : u === '시간' ? Math.ceil(n / 24) : n * 7); }
function stEnd(w, base) { var b = new Date(d0(base)); return (/^(연|올해)/.test(w) ? new Date(b.getFullYear(), 11, 31) : new Date(b.getFullYear(), b.getMonth() + 1, 0)).getTime(); }
function stMon(n, w, base) { if (n < 1 || n > 12) return 0; var b = new Date(d0(base)), y = b.getFullYear() + (new Date(b.getFullYear(), n, 0).getTime() < d0(base) - 90 * DAY ? 1 : 0); return (w === '초' ? new Date(y, n - 1, 10) : w === '중순' ? new Date(y, n - 1, 20) : new Date(y, n, 0)).getTime(); }   // "1월까지" = 그 달 끝날
function stNth(n, base) { var b = new Date(d0(base)); if (n < 1 || n > 31) return 0; var x = new Date(b.getFullYear(), b.getMonth(), n); if (x.getTime() < b.getTime()) x = new Date(b.getFullYear(), b.getMonth() + 1, n); return x.getDate() === +n ? x.getTime() : 0; }
function stWord(w, d, base) {   // 오늘 · 내일 · 이번 주 (금) · 다음 주 월
  w = String(w || '').replace(/\s/g, ''); var dow = new Date(d0(base)).getDay(), at = function (n) { return stDayAt(base, n); };
  if (w === '오늘' || w === '금일' || w === 'EOD') return at(0); if (/^(내일|명일|익일)$/.test(w)) return at(1); if (w === '모레') return at(2); if (w === '글피') return at(3);
  var k = d ? ST_WD.indexOf(d) : -1; if (!w && k < 0) return 0;
  var mon = -((dow + 6) % 7), off = k < 0 ? 4 : (k + 6) % 7;   // 한 주 = 월 ~ 일, 요일이 없으면 금요일
  if (/^(이번주|금주)$/.test(w)) return at(mon + off < 0 ? mon + 7 + off : mon + off);   // 주말에 쓴 "이번 주까지" = 다가오는 주(쓰자마자 지난 날이 되지 않게)
  if (/^(다음주|차주)$/.test(w)) return at(mon + 7 + off);
  if (w === '다다음주') return at(mon + 14 + off);
  return at((k - dow + 7) % 7);
}
function stTxtDues(t, base) {
  var out = [], m, put = function (x) { if (x) out.push(x); }; t = String(t || ''); if (!/까지|이내|마감|안에|안으로|[일주간월달연]\s?내|내에|중으로|목표|기한|납기|due|by|~/i.test(t)) return out;
  ST_RX.forEach(function (R) { R.lastIndex = 0; while ((m = R.exec(t))) { var s = parseDateIn(m[1], base), r = s && parseRdd(s); if (r && !r.month) put(r.t); } });
  t = t.replace(new RegExp(ST_MD, 'g'), ' · ');   // "12월 24일까지"의 24일을 이번 달 24일로 또 읽지 않게
  ST_RD.lastIndex = 0; while ((m = ST_RD.exec(t))) put(stNth(+m[1], base));
  ST_RN.lastIndex = 0; while ((m = ST_RN.exec(t))) if (!ST_CND.test(t.slice(0, m.index)) && !ST_CND2.test(t.slice(ST_RN.lastIndex))) put(stSpan(m[1] === '일' ? m[1] : +m[1], m[2], base));
  ST_RMO.lastIndex = 0; while ((m = ST_RMO.exec(t))) put(stMon(+m[1], m[2], base));
  ST_RE.lastIndex = 0; while ((m = ST_RE.exec(t))) put(stEnd(m[1], base));
  ST_RW.lastIndex = 0; while ((m = ST_RW.exec(t))) { if (m[1] || m[2]) put(stWord(m[1], m[2], base)); if (!m[0]) ST_RW.lastIndex++; }
  return out;
}
function stPick(L) { var t = d0(now()), f = L.filter(function (x) { return x >= t; }); return f.length ? Math.min.apply(null, f) : L.length ? Math.max.apply(null, L) : 0; }
/* 누구 차례 */
/* 기다리는 줄 = 글이 "…대기" · "…기다림" · "회신 없음"으로 끝날 때만. "견적 받기" · "회신 없음 → 전화하기" · "고객 미회신 건 재촉하기"는 내가 움직일 일(검사 F317) */
var ST_WAIT = /(대기(\s?중)?|기다림|기다리(기|는\s?중)|미회신|미수신|(회신|답변?|답장|연락|소식)\s?(없음|안\s?(옴|왔음)|못\s?받음)|(회신|답변?|답장|승인|컨펌|confirm|입금|자료|샘플|견적|서류|결과|메일)\S{0,3}\s*(오면|올\s?때(까지)?|받으면)|(회신|답변?|승인|컨펌|입고|받을)\s?예정)$/i;
function stWaits(t) {
  var P = [], s = String(t || '').replace(new RegExp(ST_MD + ST_TAIL + '|~\\s*' + ST_MDX, 'g'), ' ').replace(/[(\[]([^()\[\]]*)[)\]]/g, function (x, k) { P.push(k); return ' '; }), L = s.split(/\s*(?:→|->|=>|[,;\n]|\s[-–—·]\s)\s*/).filter(function (x) { return x.trim(); });
  if (L.length) P.push(L[L.length - 1]);
  return P.some(function (x) { return ST_WAIT.test(x.replace(/[\s.!~]+$/, '').trim()); });
}
var ST_US = /^(나|저|본인|우리|당사|영업팀?|해외\s?마케팅\S*|해마\S*|마케팅\S*)$/;
var ST_IN = /내부|팀|개발|설계|생산|품질|물류|자재|구매|기술|재무|법무|품의|연구소|공장|차장|부장|과장|대리(?!점)|주임|상무|전무|실장|본부장/;
function stTurnTxt(t) {
  var s = String(t || ''), m = stSay(s);
  if (m) { if (ST_US.test(m)) return 'me'; return ST_IN.test(m) ? 'in' : stWaits(s) || /고객/.test(m) ? 'cu' : ''; }
  if (!stWaits(s)) return '';
  var a = s.search(ST_IN), b = s.search(/고객/); return a >= 0 && (b < 0 || a < b) ? 'in' : 'cu';
}
function stTurnPic(it, co) {
  var ps = pidsOf(it); if (!ps.length) return '';
  var p = IX.person[ps[0]], n = String(p.name || '').replace(/\s+/g, ''), cn = String(co && co.name || '').replace(/\s+/g, '').toLowerCase();
  if (ST_US.test(n)) return 'me';
  if (p.side === 'cu' || /고객/.test(n) || cn.length > 1 && (n.toLowerCase().indexOf(cn) >= 0 || n.length > 1 && cn.indexOf(n.toLowerCase()) === 0)) return 'cu';
  return 'in';
}
function stTurn(it, co) {
  if (!it) return 'me';
  if (showSide(it) === 'wait') return whoOf(it);
  if (it.tn === 'me') return 'me';
  for (var p = parentOf2(it), n = 0; p && n < 20; p = parentOf2(p), n++) if (showSide(p) === 'wait' && (p.m || 0) > (it.c || 0)) return whoOf(p);   // 윗줄을 더 나중에 남의 차례로 넘겼으면 그것
  return stTurnPic(it, co) || stTurnTxt(it.text) || 'me';
}

/* ── 이슈 모으기 ── */
function stLive(x) { return !!x.text && !x.ended && !sjDone(x) && !x.fail; }
function stIssue(t, c, co) {
  if (t.ended) return null;
  var S = [], hd = sjIsHead(t), R = { id: t.id, t: t, c: c, co: co, hd: hd }, J = stJustOf(t.id), ji = J && J.it ? IX.item[J.it] : null; if (ji && (ji.del || !sjDone(ji))) ji = null;
  var walk = function (x) { sjKids(x).forEach(function (y) { if (y.ended || sjK(y) === 'if') return; S.push(y); walk(y); }); }; walk(t);
  var open = S.filter(function (x) { return sjK(x) !== 'ev' && stLive(x); }), cur = null;
  if (hd) { var st = sjState(t); cur = ji || st.now[0] || open[0] || null;
    if (!cur) { if (stDone[t.id]) return stFin(R, S, null); if (st.st === 'done' || sjDone(t) || t.fail || !t.text) return null; R.nm = 1; }   // 할 일이 아직 없거나 "안 됨"으로 막힌 모듈도 올라옴(다음 할 일은 빈 칸, 검사 F318)
  }
  else {
    if (!t.text) return null;
    cur = ji || open.filter(function (x) { return !stIsLog(x.text); })[0] || null;
    if (ji) R.nm = J.nm;
    else if (!cur && stLive(t)) { cur = t; if (S.some(function (x) { return !x.sit; }) && !ST_ACT.test(stBare(t.text))) R.nm = 1; }   // 윗줄이 "MTS" 같은 이름뿐 = 이슈 이름, 다음 할 일은 비어 있음
    if (!cur && open.length) cur = null;
    else if (!cur) return stDone[t.id] ? stFin(R, S, null) : null;
  }
  if (ji) { R.just = 1; R.nx = (hd ? sjState(t).now[0] || open[0] : open.filter(function (x) { return !stIsLog(x.text); })[0]) || null; }   // 끝낸 글이 줄 그어진 채 보이는 동안 누른 차례 · 기한 = 다음 할 일 것(수주 194, 검사 F346. 전에는 방금 끝낸 줄에 들어갔음)
  R.more = open.filter(function (x) { return x !== cur && !(x.id === t.id) && !stIsLog(x.text); }).length;
  return stFin(R, S, cur);
}
function stFin(R, S, cur) {
  var t = R.t, c = R.c, tm = function (x) { return x.fail && x.failAt || sjDone(x) && x.doneAt || x.cday || x.c || 0; }, F = stDone[t.id], J = stJustOf(t.id);
  R.S = S; R.cur = cur;
  R.fin = !cur && !S.some(function (x) { return stLive(x); }) && !!F && (R.hd || sjDone(t));
  R.fi = R.fin && IX.item[F.it] || null; R.chk = cur || R.fi || t;   // 다 끝낸 줄은 끝낸 글이 그 칸에 그대로(검사 F328)
  R.title = R.hd || !(cur || R.fi) || (cur || R.fi).id !== t.id || R.nm || R.fin && F.nm ? t.text || '' : '';
  R.next = cur && !R.nm ? cur : null;
  var L = S.filter(function (x) { return x !== cur && x.text && (sjDone(x) || x.fail || sjK(x) === 'ev' || stIsLog(x.text)); }), sit = null;
  L.forEach(function (x) { if (!sit || tm(x) >= tm(sit)) sit = x; });
  R.sit = sit; R.sitAt = sit ? tm(sit) : 0;
  R.turn = R.just && J.tu || stTurn(cur || (!R.hd && stLive(t) ? t : null), R.co); R.g = stHeld(t.id) || (R.turn === 'me' ? 'me' : 'wait');
  /* 기한 */
  var b = function (x) { return x.cday || x.c || now(); }, live = S.concat(R.hd ? [] : [t]).filter(function (x) { return stLive(x) || R.just && x === cur; }), dl = cur && cur.due ? [cur.due] : live.filter(function (x) { return x.due; }).map(function (x) { return x.due; }), due = dl.length ? Math.min.apply(null, dl) : 0;
  R.dueOwn = !!due; R.dueBy = due && !(cur && cur.due) ? live.filter(function (x) { return x.due === due; })[0] : null;   // 다른 딸린 줄의 기한(지우면 그 줄에서 빠짐, 검사 F361)
  var tx = [cur, sit, t].concat(live).filter(Boolean), i, D;
  for (i = 0; !due && i < tx.length; i++) { D = stTxtDues(tx[i].text, b(tx[i])); due = D.length ? stPick(D) : 0; if (due && due < d0(now()) && tx[i] !== cur) due = 0; }   // 지난 날짜는 다음 할 일에 적힌 것만
  R.when = cur && cur.when || '';
  if (R.when && !(cur && cur.due)) {   // 시점 글("이번 주" · "12/24(목) 오후 3시")은 그 글을 적은 날 기준
    D = stHeadDay(R.when, cur.wa || b(cur)); D = D ? [D] : stTxtDues(R.when + (/까지|이내|마감/.test(R.when) ? '' : '까지'), cur.wa || b(cur)); if (D.length) { due = stPick(D); R.dueOwn = true; } else if (!R.dueOwn) due = 0;
  }
  R.due = due; R.dd = due ? dayDiff(due, now()) : null;
  /* 며칠째 = 마지막으로 무엇이든 바뀐 날부터 */
  R.last = Math.max.apply(null, [t].concat(S).map(function (x) { return Math.max(x.c || 0, x.m || 0, x.doneAt || 0); }));
  R.days = Math.max(0, sjDayN(R.last));
  R.urg = urgMax(urgOwn(t), cur ? urgOwn(cur) : '');
  R.rank = R.fin ? 9 : R.dd != null && R.dd <= 1 || R.urg === 'r' ? 0 : R.dd != null && R.dd <= 7 || R.urg === 'y' || /^(즉시|ASAP|급함?)$/i.test(R.when) ? 1 : R.due ? 2 : R.when ? 3 : 4;
  return R;
}
var stDone = {};   // 이번에 현황판에서 끝낸 것 { 이슈: { it: 끝낸 줄, al: [같이 끝낸 줄], nm: 이름뿐인 윗줄 } } — 다 끝난 이슈는 탭을 나갈 때까지 제자리에 흐리게
/* 누른 직후 잠깐(ST_JUST)은 끝낸 글이 줄 그어진 채 그 자리에, 그다음에 다음 할 일. 다른 묶음으로 옮겨 가는 것은 손을 멈춘 뒤(ST_MOVE 동안 안 누르고, 쓰는 칸도 없을 때) 한꺼번에.
 * 바로바로 바뀌면 이어 누른 것이 안 누른 줄에 먹어서 다른 할 일이 끝났음(검사 F312) */
var ST_JUST = 900, ST_MOVE = 2500, ST_STAY = 8000, ST_FING = 5000, stJust = {}, stJustT = 0, stJustAt = 0, stIn = false, stFing = false, stTch = 0, stY = 0;   // stTch = 표에 손가락이 마지막으로 닿은 때, stY = 마우스 · 손가락이 마지막에 있던 높이, stJustAt = 마지막 누름, stIn = 마우스가 표 안에 있음, stFing = 마지막 누름이 손가락
function stJustOf(id) { var J = stJust[id]; return J && J.it && !J.off && (now() - stJustAt < ST_JUST || J.hold && stStill()) ? J : null; }   // 여러 줄을 이어 체크하는 동안은 마지막 누름부터 셈(줄 키가 바뀌며 밑의 줄이 밀리지 않게, 수주 194)
function stTyping() { var a = document.activeElement; return !!(a && a.closest && a.closest('.stv') && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== 'checkbox'); }
/* 줄을 다른 묶음으로 안 옮길 때: 막 고쳤음 · 쓰는 중 · 마우스가 표 안에 있음(움직인 지 8초까지. 표 밖으로 나가면 바로 옮김). 전에는 2.5초에 옮겨서, 3초에 하나쯤 체크하면 두 번에 한 번은 안 먹었음(검사 F345) */
function stStill() { return now() - stAt < ST_MOVE || stFing && now() - Math.max(stAt, stTch) < ST_FING || stIn && now() - stPtr < ST_STAY || stTyping(); }
function stHeld(id) { var J = stJust[id]; return J && J.g && (now() - stJustAt < ST_JUST || stStill()) ? J.g : ''; }
function stJustSet(id, o) {
  stJustAt = now(); if (stJust[id] && stJust[id].g) o.g = stJust[id].g; stJust[id] = o; clearTimeout(stJustT);
  var wait = function () { if (ui.tplView !== 9) return; if (composing || stStill()) { stJustT = setTimeout(wait, 400); return; } stJust = {}; stAuto(); };
  stJustT = setTimeout(function first() { if (ui.tplView !== 9) return; if (composing) { stJustT = setTimeout(first, 300); return; } stSwap(); stAuto(); wait(); }, ST_JUST + 20);
}
/* 끝낸 글 → 다음 할 일로 바꿀 때 줄 높이가 달라지면 밑의 줄이 밀림: 그 줄은 손을 뗄 때까지 끝낸 글 그대로 둠(이어 체크하던 것이 옆줄에 먹거나 버려졌음, 검사 F366) */
function stSwap() {
  Object.keys(stJust).forEach(function (id) {
    var J = stJust[id], r = document.querySelector('.stv .str[data-id="' + id + '"]'), R, d, h; if (!J.it || J.hold || !r) return;
    J.off = 1; R = stFind(id); if (R) { d = document.createElement('div'); d.innerHTML = stRow(R, 1, !!r.closest('.q-rest')); d = d.firstChild; d.style.cssText = 'position:absolute;visibility:hidden;left:0;right:0'; r.parentNode.insertBefore(d, r); d.style.width = r.getBoundingClientRect().width / (window.ZM || 1) + 'px'; d.style.right = 'auto'; [].forEach.call(d.querySelectorAll('.autoh'), autoH); h = d.offsetHeight; d.remove(); }
    delete J.off; if (R && Math.abs(h - r.offsetHeight) > 1) J.hold = 1;
  });
}
/* 저절로 다시 그림(누른 것 없이 줄이 옮겨 가거나 바뀜): 보던 줄이 화면에서 제자리에 있게 굴린 자리를 맞춤(검사 F362) */
function stAuto() {
  var q = function () { return document.querySelector('.stv [data-sc="board"]'); }, s = q(), A = [], b, y, seq = function () { return [].map.call(s.querySelectorAll('.stgs .str[data-id]'), function (r) { var g = r.closest('.stq'); return (g ? g.className : '') + r.getAttribute('data-id'); }); }, S0 = s ? seq() : [], S1, ok = {};
  if (s && s.scrollTop > 4) { b = s.getBoundingClientRect(); y = stY > b.top && stY < b.bottom ? stY : b.top + 60; [].forEach.call(s.querySelectorAll('.stgs .str[data-id]'), function (r) { var c = r.getBoundingClientRect(); if (c.bottom > y && c.top < b.bottom && !stJust[r.getAttribute('data-id')]) A.push([r.getAttribute('data-id'), c.top]); }); }
  render(); s = q(); if (!s) return;
  S1 = seq(); seqMap(S0, S1).forEach(function (j) { if (j >= 0) ok[s.querySelectorAll('.stgs .str[data-id]')[j].getAttribute('data-id')] = 1; });   // 기준 줄 = 앞뒤 차례가 그대로인 줄만. 옮겨 간 줄을 기준으로 잡으면 화면이 그 줄을 따라 한 화면 넘게 튀었음(검사 F394)
  A.some(function (p) { if (!ok[p[0]]) return false; var r = s.querySelector('.stgs .str[data-id="' + p[0] + '"]'), d; if (!r) return false; d = (r.getBoundingClientRect().top - p[1]) / (window.ZM || 1); if (Math.abs(d) > 1) s.scrollTop += d; return true; });
}
function stAll() {
  var up = [], rest = [], n = 0;
  companies().forEach(function (co) {
    casesOf(co.id, false).forEach(function (c) {
      if (tplIsCase(c.id) || isLot(c) && parentOf(c) && parentOf(c).closed) return;
      var nid = nowLineId(c.id), me = false;
      sjTops(c.id).forEach(function (t) {
        var R = stIssue(t, c, co); if (!R) return; R.ord = n++;
        var hot = R.t.bd === 1 || R.hd || R.fin || !!R.sit || !!R.title || R.turn !== 'me' || R.dd != null && R.dd <= ST_NEAR || R.rank <= 1 ||
          nid && (R.t.id === nid || R.S.some(function (x) { return x.id === nid; })) || !me;
        if (R.turn === 'me' && !R.fin) me = true;
        if (R.t.bd === -1) hot = false;
        (hot ? up : rest).push(R);
      });
    });
  });
  return { up: up, rest: rest };
}
function stCmp(a, b) { return a.rank - b.rank || (a.due || 9e15) - (b.due || 9e15) || a.ord - b.ord; }
/* 고치는 동안엔 보이던 차례 그대로, 새로 들어온 줄만 제 급한 자리에 끼움 */
function stOrder(L, old) {
  L = L.slice().sort(stCmp); if (!old) return L;
  var pos = {}; old.forEach(function (id, i) { pos[id] = i; });
  var K = L.filter(function (x) { return x.id in pos; }).sort(function (a, b) { return pos[a.id] - pos[b.id]; });
  L.forEach(function (x) { if (x.id in pos) return; var i = 0; while (i < K.length && (K[i].fin || stCmp(K[i], x) <= 0)) i++; K.splice(i, 0, x); });
  return K;
}
function stBusy() { return now() - stAt < ST_HOLD || stStill(); }
function stTouch() { stAt = now(); stArm(ST_HOLD + 500); }
function stArm(ms) { clearTimeout(stTm); stTm = setTimeout(function () { if (ui.tplView !== 9) return; if (stTyping()) { stTouch(); return; } if (composing || stBusy()) { stArm(1000); return; } stAuto(); }, ms); }
/* 손대는 동안(stStill)은 표를 통째로 얼림(수주 195, 검사 F360): 보이던 줄은 보이던 묶음 · 차례에 그대로, 새로 올라올 줄("그다음 할 일"에 있던 다음 줄 · 다른 창에서 온 줄)은 손을 뗀 뒤 한꺼번에.
 * 누르자마자 숨은 줄이 바로 밑에 끼어들면, 미리 봐 둔 자리를 이어 누른 것이 그 새 줄에 먹었음. 바로 보이는 것 = 여기서 내가 적거나 올린 줄(stNew) · 되돌린 줄(stFree) */
var stNew = {}, stFree = 0, stLateT = 0;
function stLate() { if (stLateT) return; stLateT = setTimeout(function () { stLateT = 0; if (ui.tplView !== 9) return; if (composing || stStill()) { stLate(); return; } stAuto(); }, 400); }
function stData() {
  stPosPut();
  var A = stAll(), day = ymd(now()), F = stF && stF.day === day && stBusy() ? stF : null, was = {}, ice = F && stStill(), late = 0;
  if (F) { F.me.forEach(function (id) { was[id] = 'me'; }); F.wait.forEach(function (id) { was[id] = 'wait'; }); }
  if (F && !stFree) A.rest = A.rest.filter(function (x) { if (!was[x.id] || x.t.bd === -1) return true; A.up.push(x); return false; });   // 보이던 줄은 고치는 동안 접힌 데로 안 숨음
  if (ice) {
    A.up = A.up.filter(function (x) {
      if (was[x.id]) { if (x.g !== was[x.id]) { x.g = was[x.id]; late = 1; } return true; }
      if (stNew[x.id] || stFree) return true; late = 1; A.rest.push(x); return false;
    });
    A.rest.sort(function (a, b) { return a.ord - b.ord; });
  } else stNew = {};
  stFree = 0; if (late) stLate();
  var me = stOrder(A.up.filter(function (x) { return x.g === 'me'; }), F && F.me), wait = stOrder(A.up.filter(function (x) { return x.g !== 'me'; }), F && F.wait);
  var id = function (x) { return x.id; }; stF = { me: me.map(id), wait: wait.map(id), day: day };
  return { me: me, wait: wait, rest: A.rest };
}
/* 여기서 막 적거나 올린 줄이 몇 번에 들어갔는지(급한 순이라 화면 밖으로 갈 수 있음, 검사 F364): 적은 것은 새 줄 칸에, 올린 것은 "그다음 할 일" 머리에 20초 */
var stSaid = null, stSaidT = '', stRestN = 0;
function stSay2(D) {
  var S = stSaid, i, g; stSaidT = ''; if (!S || now() - S.at > 20000) { stSaid = null; return; }
  g = ['me', 'wait'].filter(function (k) { return D[k].some(function (x, n) { if (x.id === S.id) i = n + 1; return x.id === S.id; }); })[0];
  if (g) stSaidT = (g === 'me' ? '내 차례 ' : '남의 차례 ') + i + '번에 ' + (S.up ? '올렸어' : '넣었어');
}

/* ── 화면 ── */
function statTab() { return '<button type="button" role="tab" class="ctab statab" data-a="stView" data-tab="stat" aria-selected="' + (ui.tplView === 9) + '" title="모든 업체 이슈를 한 줄씩: 지금 상황 · 다음 할 일 · 차례 · 기한">현황판</button>'; }
function stPoLab(c) {   // 4500012345 · 1항차 · RS(4대)
  var p = isLot(c) ? parentOf(c) || c : c, no = rfqIs(p) ? 'RFQ ' + (p.name || '') : sjPoNum(p), M = [], L = [];
  try { M = isLot(c) ? [{ m: c.model, q: c.qty }] : pohMods(p, pohLots(p)); } catch (e) { M = []; }
  M = M.filter(function (x) { return String(x.m || '').trim(); }).map(function (x) { var q = qtyBare(x.q); return String(x.m).trim() + (q ? '(' + q + '대)' : ''); });
  if (no.trim()) L.push(no.trim()); if (c !== p) L.push(pohLotLab(c, lotsOfOrder(p).indexOf(c)));
  if (M.length) L.push(M[0] + (M.length > 1 ? ' 외\u00a0' + (M.length - 1) : ''));
  return L.join(' · ') || p.name || 'P\u004f';
}
function stDueTxt(R) { if (!R.due || !R.cur.due && /^['\d]/.test(R.when)) return R.when; var d = new Date(R.due), y = d.getFullYear() === new Date(now()).getFullYear() ? '' : d.getFullYear() + '.'; return y + (d.getMonth() + 1) + (y ? '.' : '/') + d.getDate() + '(' + WD[d.getDay()] + ')'; }
function stDn(dd) { return dd === 0 ? '오늘' : dd === 1 ? '내일' : dd > 0 ? 'D-' + dd : -dd + '일 지남'; }
function stTxtW(t) { var w = 0, i, c; t = String(t || ''); for (i = 0; i < t.length; i++) { c = t.charCodeAt(i); w += c > 0x2000 ? 12.4 : /[.,()\/: ]/.test(t[i]) ? 4.4 : 8; } return Math.ceil(w); }   // 13px 글 폭 어림
function stLns(t, w) { var n = 1, x = 0; String(t || '').split(' ').forEach(function (q) { var d = stTxtW(q); if (x && x + 4 + d > w) { n++; x = 0; } x += (x ? 4 : 0) + d; while (x > w) { n++; x -= w; } }); return n; }   // 폭 w 에 몇 줄(낱말 단위로 넘김)
function stRow(R, n, sub) {
  var c = R.c, id = R.id, cur = R.next, go = cur ? cur.id : R.t.id, o = '', k, tu = R.turn, ed = ui.stEd === id && IX.item[ui.stEdI], end = R.fin || R.just, act = R.just ? R.nx || R.chk : R.chk, off = R.fin || R.just && !R.nx, cs = '" data-id="' + id + '" data-cs="' + c.id;
  var dt = stDueTxt(R), red = R.dd != null && R.dd <= 1, dn = R.dd != null && !R.fin ? stDn(R.dd) : '', dw = stTxtW(dt || '기한 없음') + 14, y2 = dn && dw + stTxtW(dn) + 12 > 146, dl = stLns(dt || (R.fin ? '' : '기한 없음'), 136) + (y2 ? 1 : 0);   // y2 = 날짜와 D-n 이 한 줄에 안 들어감(해가 붙은 날 · 시각까지 적은 날) → 두 줄. dl = 기한 상자 줄 수(폰에서 그만큼 업체 이름 밑을 비움, 검사 F324)
  o += '<span class="stn">' + n + (R.urg ? '<i class="ud u-' + R.urg + '" title="' + urgName(R.urg) + ' 표시"></i>' : '') + '</span>';
  o += '<button type="button" class="stw" data-a="stGo" data-id="' + go + '" title="' + esc(R.co.name + ' · ' + caseTitle(c)) + ' 할 일로 가기"><span class="stw1"><b' + (dl > 1 ? ' style="--dl:' + dl + '"' : '') + '>' + esc(R.co.name) + '</b><span class="stpo">' + esc(stPoLab(c)) + '</span></span>' + (R.title ? '<span class="stt">' + esc(R.title) + '</span>' : '') + '</button>';
  o += '<div class="sts' + (R.sit ? '' : ' z') + '"><textarea rows="1" class="stin stsit autoh" data-fk="sts-' + id + cs + '" data-e="stSit" data-nl="1" placeholder=" " spellcheck="false" aria-label="' + esc(R.co.name) + ' 지금 상황 적기"' + (R.sit ? ' title="쓰고 Enter = 새 상황 · 두 번 누르기(F2) = 고치기(여기서 쓴 상황은 비우고 Enter = 지워짐)"' : '') + '>' + (ed ? esc(ed.text) : '') + '</textarea>' +
    '<span class="stsx">' + (R.sit ? (R.sitAt ? '<time>' + (R.sit.fail ? '✗ ' : sjDone(R.sit) && !R.sit.sit && !stIsLog(R.sit.text) ? '✓ ' : '') + apMDs(R.sitAt) + '</time>' : '') + esc(R.sit.text) : '<span class="stph">상황 적기</span>') + '</span></div>';
  var nl = cur ? '이 할 일 끝냄' : R.fi ? '다시 열기' : '이 이슈 끝냄';
  o += '<div class="stx' + (end ? ' dn' : '') + '"><label class="stcl"><input type="checkbox" class="stck" data-fk="stk-' + id + '" data-c="stCheck" data-id="' + R.chk.id + '" data-t="' + id + '"' + (end ? ' checked' : '') + ' aria-label="' + nl + '" title="' + (end ? '다시 누르면 다시 열림' : cur ? '끝냄' : '이슈 끝냄') + '"></label>' +
    (cur || R.fin || R.just ? (cur && pidsOf(cur).length ? apPicHtml(cur) : '') + '<button type="button" class="stgo" data-a="stGo" data-id="' + go + '" title="' + esc(cur ? cur.text : '') + '">' + esc(cur ? cur.text : R.fi && R.fi.text !== R.title ? R.fi.text : '끝냄') + '</button>' + (R.more && !R.fin ? '<span class="stmr" title="이 이슈에 남은 할 일 ' + R.more + '개 더">+' + R.more + '</span>' : '')
      : '<textarea rows="1" class="stin stnx autoh" data-fk="stx-' + id + cs + '" data-e="stNext" data-nl="1" placeholder="다음 할 일 적기" aria-label="다음 할 일 적기">' + esc(stDraft().nx[id] || '') + '</textarea>') + '</div>';
  o += '<div class="sttn" role="group" aria-label="누구 차례" title="누르면 넘어감 · 글쇠는 ← → 로 옮기고 Enter">' + [['me', '나'], ['in', '내부'], ['cu', '고객']].map(function (s) { k = tu === s[0] && !R.fin; return '<button type="button"' + (k ? '' : ' tabindex="-1"') + ' class="stb b-' + s[0] + (k ? ' on' : '') + '" data-a="stTurnSet" data-fk="stt-' + id + '-' + s[0] + '" data-id="' + act.id + '" data-v="' + s[0] + '" aria-pressed="' + k + '"' + (off ? ' disabled' : '') + '>' + s[1] + '</button>'; }).join('') + '</div>';
  o += '<div class="std' + (R.fin ? '' : red ? ' red' : R.dd != null && R.dd <= 7 || !R.due && R.rank === 1 ? ' near' : dt ? '' : ' no') + (y2 ? ' y2' : '') + '"><textarea rows="1" class="stdue autoh" style="flex-basis:' + Math.max(40, dw) + 'px" data-fk="std-' + id + '" data-id="' + act.id + '" data-c="stDue" data-e="stDueE" placeholder="' + (R.fin ? '' : '기한 없음') + '" spellcheck="false" autocomplete="off" aria-label="기한" title="' + (dt && !R.dueOwn && R.due ? '글에 적힌 날짜 · ' : dt && R.dueBy ? esc('"' + R.dueBy.text + '" 줄의 기한(지우면 그 줄에서 빠져) · ') : '') + '12/24 · 내일 · 12/24 오후 3시 · 출하 전"' + (off ? ' disabled' : '') + '>' + esc(R.fin ? '' : dt) + '</textarea>' + (dn ? '<span class="stdn">' + dn + '</span>' : '') + '</div>';
  o += sub ? '<button type="button" class="stup" data-a="stBd" data-id="' + id + '" data-v="1" title="현황판에 올리기">올리기</button>'
    : '<span class="stda' + (R.days >= 7 && !R.fin ? ' old' : '') + '" title="할 일 · 상황이 마지막으로 바뀐 날 ' + fmtYMD(R.last) + '">' + (R.days ? R.days + '일째' : '오늘') + '</span>';
  return '<div class="str' + (R.fin ? ' fin' : red ? ' r0' : '') + (R.just ? ' just' : '') + (stSaid && stSaid.id === id && now() - stSaid.at < 1500 ? ' stnew' : '') + '" data-id="' + id + '" data-hh="' + strHash(o) + '">' + o + '</div>';
}
function stHead(k) { return '<div class="str sth" aria-hidden="true"><span class="stn">No.</span><span class="stw">업체 · 이슈</span><span class="sts">지금 상황</span><span class="stx">' + (k === 'wait' ? '기다리는 것' : '다음 할 일') + '</span><span class="sttn">차례</span><span class="std">기한</span><span class="stda">' + (k ? '며칠째' : '') + '</span></div>'; }
function stGroup(k, lab, L) {
  var live = L.filter(function (x) { return !x.fin; }), late = live.filter(function (x) { return x.dd != null && x.dd < 0; }).length, soon = live.filter(function (x) { return x.dd != null && x.dd >= 0 && x.dd <= 1; }).length, n = 0;
  return '<section class="stq q-' + k + '"><h3 class="sthd">' + lab + ' <span class="stc">' + live.length + '</span>' + (late ? '<span class="stcr">지남 ' + late + '</span>' : '') + (soon ? '<span class="stcr">내일까지 ' + soon + '</span>' : '') + '</h3>' +
    stHead(k) + L.map(function (R) { return stRow(R, ++n); }).join('') + (k === 'me' ? stAddRow() : L.length ? '' : '<p class="stz">없음</p>') + '</section>';
}
function stAddRow() {
  stDraft(); if (ui.stAddC && !ui.stAddT && ui.stAddAt && now() - ui.stAddAt > 120000) ui.stAddC = '';   // 고른 P\u004f 는 이어 적는 동안 그대로(수주 196, 검사 F380). 2분 쉬면 비움 = 한참 뒤 다른 할 일이 엉뚱한 P\u004f 로 안 들어가게
  var v = ui.stAddC && IX.cs[ui.stAddC] && !IX.cs[ui.stAddC].closed ? ui.stAddC : '';
  return '<div class="str stadd' + (ui.stAddBad ? ' bad' : '') + '"><span class="stn">+</span><select class="stsel" data-fk="stadc" data-c="stAddC" aria-label="업체 · P\u004f 고르기"><option value="">업체 · P\u004f 고르기</option>' +
    companies().map(function (co) { var L = casesOf(co.id, false).filter(function (c) { return !tplIsCase(c.id); }); return L.length ? '<optgroup label="' + esc(co.name) + '">' + L.map(function (c) { return '<option value="' + c.id + '"' + (c.id === v ? ' selected' : '') + '>' + (c.id === v ? esc(co.name) + ' · ' : isLot(c) ? '\u00a0\u00a0' : '') + esc(stPoLab(c)) + '</option>'; }).join('') + '</optgroup>' : ''; }).join('') + '</select>' +
    '<textarea rows="1" class="stin staddt autoh" data-fk="stadt" data-m="stAddT" data-e="stAdd" data-nl="1" placeholder="' + (stSaidT && !(stSaid.up && stRestN) ? stSaidT + ' · 이어서 적기' : '여기에 입력하세요') + '" aria-label="할 일 쓰기">' + esc(ui.stAddT || '') + '</textarea></div>';
}
function statBoardHtml(cos) {
  var D = stData(), n = 0, op = !!ui.stMore; stSay2(D); stRestN = D.rest.length;
  var rail = railHtml(cos).replace(/class="(ri\b[^"]*)"/g, function (m, k) { return 'class="' + k.replace(/ (on|cur|par)\b/g, '') + '"'; });
  var body = '<div class="bhead tplh"><div class="btitle"><h2 class="big">' + esc(tabLab('stat')) + '</h2></div></div><div class="stgs">' + stGroup('me', '내 차례', D.me) + stGroup('wait', '남의 차례', D.wait) +
    (D.rest.length ? '<section class="stq q-rest"><button type="button" class="stfold" data-a="stMore" aria-expanded="' + op + '" title="P\u004f 마다 지금 할 일이 끝나면 차례로 올라와">그다음 할 일 <span class="stc">' + D.rest.length + '</span>' + (stSaidT && stSaid.up ? '<span class="stsaid">' + stSaidT + '</span>' : '') + '</button>' + (op ? stHead('') + D.rest.map(function (R) { return stRow(R, ++n, true); }).join('') : '') + '</section>' : '') + '</div>';
  return '<main class="main board tplv stv' + sjMainCls() + '">' + rail + '<section class="bpane">' + sjTabStrip() + '<div class="scroll bscroll bd" data-sc="board">' + body + pcvBar() + '<div class="bend" aria-hidden="true"></div></div></section></main>';
}

/* ── 누르기 ── */
ACT.stView = function (el, e) {
  if (e) e.stopPropagation();
  closeFloat(); ui.tplView = 9; ui.add = null; ui.editCase = ''; ui.editItem = ''; ui.linkFrom = ''; ui.cur = null; ui.tplHot = 0; stF = null; stAt = 0; stDone = {}; stJust = {}; stPos = []; stEdEnd();
  render(); var b = document.querySelector('[data-sc="board"]'); if (b) b.scrollTop = 0;
};
ACT.stMore = function (el, e) { if (e) e.stopPropagation(); ui.stMore = !ui.stMore; render(); };
/* 줄 → 그 P\u004f 할 일 자리. 뒤로 가기 = 현황판의 보던 자리 */
ACT.stGo = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')], c = it && IX.cs[it.caseId]; if (!c) return;
  var b = document.querySelector('[data-sc="board"]'), x = document.createElement('i'); x.setAttribute('data-id', c.id);
  try { history.replaceState(Object.assign({}, history.state || {}, { hcStat: 1, st: b ? b.scrollTop : 0 }), ''); } catch (z) {}
  stLeave(); ACT.goCase(x); goItem(it);
};
function stLeave() { stF = null; stDone = {}; stJust = {}; stPos = []; stEdEnd(); ui.stAddBad = 0; ui.tplView = 0; }
window.addEventListener('popstate', function (e) {
  if (!SJ || !e.state || !e.state.hcStat || !mode) return;
  closeFloat(); ui.tplView = 9; stF = null; stAt = 0; render(); var b = document.querySelector('.stv [data-sc="board"]'); if (b) b.scrollTop = e.state.st || 0;
});
ACT.stTurnSet = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')], n = el.getAttribute('data-v'), c = it && IX.cs[it.caseId]; if (!it || !c || stTurn(it, IX.company[c.companyId]) === n) return;
  var r = el.closest('.str'), J = r && stFind(r.getAttribute('data-id')); if (J) stJustSet(J.id, { g: r.closest('.q-wait') ? 'wait' : 'me' });   // 누른 줄은 손을 멈출 때까지 그 자리에(검사 F312)
  stTouch(); change(function () { sjSetCol(it, n); }, '누구 차례: ' + SJ_SIDE[n]);
};
ACT.stBd = function (el, e) {
  if (e) e.stopPropagation();
  var it = IX.item[el.getAttribute('data-id')], v = +el.getAttribute('data-v'); ui.pop = null; if (!it) { render(); return; }
  if (v > 0) { stNew[it.id] = 1; stSaid = { id: it.id, at: now(), up: 1 }; }
  stTouch(); change(function () { it.bd = v; touch('items', it); }, v > 0 ? '현황판에 올렸어' : '그다음 할 일로 내렸어');
};
CHG.stCheck = function (el) {
  var it = IX.item[el.getAttribute('data-id')], tid = el.getAttribute('data-t'), R = stFind(tid), F = stDone[tid]; if (!it) return;
  stTouch();
  if (el.checked) {
    var X = sjDone(it) ? [] : [it], al = it.id === tid && R ? R.S.filter(function (x) { return x !== it && sjK(x) !== 'ev' && stLive(x); }) : [];   // 이슈째 끝냄 = 남은 기록 줄도 같이(안 그러면 몇 번을 눌러도 안 없어짐, 검사 F314)
    stDone[tid] = { it: it.id, al: al.map(function (x) { return x.id; }), nm: R && R.nm ? 1 : 0 };
    stJustSet(tid, { it: it.id, nm: R && R.nm ? 1 : 0, tu: R ? R.turn : 'me', g: el.closest('.q-wait') ? 'wait' : 'me' });
    change(function () { X.concat(al).forEach(function (x) { setSide(x, 'done', '끝'); }); }, '끝냈어: ' + it.text);
  } else {
    var B = [it].concat((F && F.it === it.id ? F.al : []).map(function (k) { return IX.item[k]; })).filter(function (x) { return x && sjDone(x); }); delete stDone[tid]; delete stJust[tid];
    change(function () { B.forEach(function (x) { setSide(x, x.prev === 'wait' ? 'wait' : 'me', '다시 열음'); }); }, '다시 열었어: ' + it.text);
  }
};
/* 줄이 막 옮겨 간 자리(0.2초 = 사람이 보고 손을 멈출 수 없는 동안)의 누름과, 같은 단추를 이어 누른 것은 버림. 버린 것은 그 칸이 잠깐 번쩍여 알 수 있게. 다른 줄로 돌려보내지는 않음(엉뚱한 줄이 끝날 수 있음) */
var ST_GUARD = 200, ST_GUARD2 = 500, ST_TWICE = 600, stPos = [], stHit = null, stPtr = 0, stPrs = 0;   // stPrs = 어디든 마지막으로 누른 때
function stOf(r, k) { var e = r && r.querySelector(k); return e ? e.getAttribute('data-id') : ''; }   // 그 줄 체크 · 차례가 가리키는 할 일(끝낸 글이 줄 그어진 동안엔 둘이 다름)
function stPosPut() {
  var L = [], b = typeof document !== 'undefined' && document.querySelector('.stv .stgs'), t = now(); stPos = stPos.filter(function (p) { return t - p.at < p.g; }); if (!b) return;
  var o = b.getBoundingClientRect(); [].forEach.call(b.querySelectorAll('.str[data-id]'), function (r) { var q = r.getBoundingClientRect(); L.push([r.getAttribute('data-id'), q.left - o.left, q.top - o.top, q.right - o.left, q.bottom - o.top, stOf(r, '.stck'), stOf(r, '.stb')]); });
  var P = { at: t, L: L, g: t - Math.max(stAt, stPrs) < 250 ? ST_GUARD : ST_GUARD2 };   // 누른 것 없이 저절로 바뀐 것은 사람이 보고 멈출 때까지 0.5초
   stPos.push(P); if (typeof requestAnimationFrame === 'function') requestAnimationFrame(function () { requestAnimationFrame(function () { P.at = now(); }); });   // 0.2초는 새 자리가 눈에 보인 때부터(느린 PC 는 그리는 데만 0.2초가 걸림)
}
function stMoved(e, r, n) {   // 조금 전 그 자리에 있던 것과 다른가. n = 누른 단추가 볼 칸(5 체크 · 6 차례)
  var b = r.closest('.stgs'), o = b && b.getBoundingClientRect(), t = now(), id = r.getAttribute('data-id'), k = stOf(r, n === 6 ? '.stb' : '.stck'); if (!o || !e.clientX && !e.clientY) return false;
  var x = e.clientX - o.left, y = e.clientY - o.top;
  return stPos.some(function (p) { if (t - p.at >= p.g) return false; var h = p.L.filter(function (q) { return x >= q[1] && x <= q[3] && y >= q[2] && y < q[4]; })[0]; return !h || h[0] !== id || h[n] !== k; });
}
if (SJ && typeof document !== 'undefined') {
  document.addEventListener('click', function (e) {
    if (!e.isTrusted) return; var r = e.target.closest && e.target.closest('.stv .str[data-id]'), b = r && e.target.closest('.stck,.stb,.stup'); if (!b) return;
    var id = r.getAttribute('data-id'), k = b.className.split(' ').slice(0, 2).join(' '), t = now(), two = stHit && t - stHit.at < ST_TWICE && stHit.id === id && stHit.k === k;
    if (two || stMoved(e, r, b.classList.contains('stb') ? 6 : 5)) { e.preventDefault(); e.stopImmediatePropagation(); if (r.animate) try { r.animate([{ backgroundColor: 'rgba(27,26,23,.2)' }, { backgroundColor: 'transparent' }], 600); } catch (z) {} return; }   // 줄 전체가 회색으로 잠깐(빨간 네모는 오류처럼 보였음, 검사 F365)
    stHit = { id: id, k: k, at: t };
  }, true);
  document.addEventListener('pointerdown', function (e) { stFing = e.pointerType === 'touch'; stPrs = now(); if (ui.tplView === 9) stY = e.clientY; }, { capture: true, passive: true });
  ['touchstart', 'touchmove'].forEach(function (k) { document.addEventListener(k, function (e) { if (ui.tplView !== 9) return; stFing = true; stTch = now(); if (e.touches[0]) stY = e.touches[0].clientY; }, { capture: true, passive: true }); });
  document.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse' || ui.tplView !== 9) return; stIn = !!(e.target.closest && e.target.closest('.stv .stgs')); if (stIn) { stPtr = now(); stY = e.clientY; } }, { passive: true });
  document.addEventListener('mouseleave', function () { stIn = false; });
}

/* ── 쓰기 ── */
function stFind(id) { var t = IX.item[id], c = t && IX.cs[t.caseId]; return c ? stIssue(t, c, IX.company[c.companyId]) : null; }
function stStep(el, d) {   // 위 · 아래 줄의 같은 칸
  var k = el.classList.contains('stsit') ? '.stsit' : el.classList.contains('stdue') ? '.stdue:not(:disabled)' : '.stnx', L = [].slice.call(document.querySelectorAll('.stv ' + k)), q = L[L.indexOf(el) + d];
  return q ? q.getAttribute('data-fk') : '';
}
function stFocus(fk) { var q = fk && document.querySelector('.stv [data-fk="' + fk + '"]'); if (!q) return; if (document.activeElement !== q) focusQuiet(q); if (q.classList.contains('stdue')) try { q.select(); } catch (x) {} }
/* 고치는 중인 상황 = 줄 번호로 기억(ui.stEdI). 그때그때 "가장 최근 상황"을 찾으면 다른 창에서 들어온 새 상황을 덮어 없앴음(검사 F313). stEdN = 화면이 가려지며 저장해 둔 덜 쓴 상황 */
function stEdEnd() { ui.stEd = ''; ui.stEdI = ''; ui.stEdN = 0; }
function stEdOpen(id, x, nw) { ui.stEd = id; ui.stEdI = x.id; ui.stEdN = nw ? 1 : 0; ui.focus = 'sts-' + id; render(); var q = document.querySelector('.stv [data-fk="sts-' + id + '"]'); if (q) try { q.setSelectionRange(q.value.length, q.value.length); } catch (z) {} return q; }
var stHid = null;   // 폰 · 아이패드: 다른 앱에 간 사이 저장한 상황 { id: 이슈, it: 줄, v: 글 } → 돌아오면 이어 쓰기
function stBack(h) {   // 20-store.js 가 돌아왔을 때 부름
  var H = stHid, x = H && IX.item[H.it]; stHid = null;
  if (H && H.due) {   // 기한도 치던 데서 이어 쓰기(그새 덜 친 "12/2"가 저장돼 있어도 마저 쳐서 Enter 하면 바뀜. 수주 194, 검사 F348)
    var d = ui.tplView === 9 && h.fk === 'std-' + H.due && h.v === H.v && document.querySelector('.stv [data-fk="' + h.fk + '"]'); if (!d) return false;
    focusQuiet(d); d.value = H.v; autoH(d); try { d.setSelectionRange(h.p >= 0 ? h.p : H.v.length, h.p >= 0 ? h.p : H.v.length); } catch (z) {} return true;
  } if (!x || ui.tplView !== 9 || h.fk !== 'sts-' + H.id || h.v !== H.v) return false;
  var q = stEdOpen(H.id, x, H.nw); if (q && h.p >= 0) try { q.setSelectionRange(h.p, h.p); } catch (z) {} return true;
}
/* 아직 안 넣은 글(맨 아래 새 줄 · 다음 할 일)은 이 기기에 적어 둠: 새로 고침 · 다른 앱에 갔다 와도 남게(검사 F326) */
var stDr = null, stDrT = 0;
function stDraft() { if (!stDr) { stDr = lsGet('hc_stdraft', null) || {}; stDr.nx = stDr.nx || {}; if (ui.stAddT == null) { ui.stAddT = stDr.t || ''; ui.stAddC = stDr.c || ''; } } return stDr; }
function stDraftPut() { clearTimeout(stDrT); stDraft(); stDr.t = ui.stAddT || ''; stDr.c = stDr.t && ui.stAddC || ''; Object.keys(stDr.nx).forEach(function (k) { if (!stDr.nx[k] || !IX.item[k]) delete stDr.nx[k]; }); lsSet('hc_stdraft', stDr); }
/* 줄이 다른 창 · 기기에서 지워졌으면 친 글은 맨 아래 새 줄로(말없이 버리지 않음, 검사 F327) */
function stToAdd(el, v) { var c = IX.cs[el.getAttribute('data-cs')]; ui.stAddT = (ui.stAddT ? ui.stAddT + '\n' : '') + v; if (c && !c.closed) ui.stAddC = c.id; el.value = el.defaultValue = ''; ui.focus = 'stadt'; stDraftPut(); render(); return true; }
function stSitSave(el, ent) {   // 쓴 상황 = 다음 할 일 바로 위의 끝낸 줄(날짜가 찍힘). 고치기(두 번 누름 · F2)면 그 줄 글만 바꿈
  var v = keepText(el.value), id = el.getAttribute('data-id'), ed = ui.stEd === id, x = ed && IX.item[ui.stEdI] || null, nw = ed && ui.stEdN; if (ed) stEdEnd();
  if (!v) {
    el.value = ''; if (!ed) return false;
    if (x && x.sit && ent && el.defaultValue) { stTouch(); el.defaultValue = ''; change(function () { x.del = 1; touch('items', x); }, '상황을 지웠어 (Ctrl+Z로 되돌리기)'); } else { el.defaultValue = ''; render(); }
    return true;
  }
  var raw = el.value; stTouch(); el.value = el.defaultValue = '';
  if (x) { if (document.hidden) stHid = { id: id, it: x.id, v: raw, nw: nw }; if (x.text === v) { render(); return true; } change(function () { x.text = v; touch('items', x); }); return true; }
  var R = stFind(id) || stFindAny(id); if (!R) return stToAdd(el, v);
  if (sjDone(R.t) && !stDone[id] && !stFind(id)) stDone[id] = { it: id, al: [], nm: 0 };   // 다른 창에서 막 끝낸 줄: 쓴 상황이 보이게 제자리에 흐리게
  change(function () {
    var cur = R.next, par = R.hd ? cur || R.t : cur && cur.id !== R.t.id ? parentOf2(cur) || R.t : R.t, it = sjNew(R.c.id, 'me', v, { parent: par.id, noParse: true });
    it.side = 'done'; it.prev = 'me'; it.doneAt = now(); it.sit = 1; if (document.hidden) stHid = { id: id, it: it.id, v: raw, nw: 1 };
    var L = sjKids(par).filter(function (x) { return x.id !== it.id; }), i = cur && cur.id !== par.id ? L.indexOf(cur) : -1;
    if (i < 0) { i = L.length; while (i > 0 && stLive(L[i - 1]) && !stIsLog(L[i - 1].text)) i--; }
    L.splice(i, 0, it); sjRenum(L); touch('items', it);
  });
  return true;
}
ENT.stSit = function (el) { var to = window.__noFocus ? '' : stStep(el, 1) || el.getAttribute('data-fk'); ui.focus = to; var gone = !window.__noFocus && keepText(el.value) && !IX.item[el.getAttribute('data-id')]; if (!stSitSave(el, !window.__noFocus)) ui.focus = ''; if (to && !gone) stFocus(to); };
ENT.stNext = function (el) {
  var v = keepText(el.value), id = el.getAttribute('data-id'), R = stFind(id) || stFindAny(id); if (!v) return;
  if (document.hidden) { stDraft().nx[id] = el.value; stDraftPut(); return; }   // 다른 앱에 간 사이엔 글만 적어 두고 칸은 그대로
  delete stDraft().nx[id]; stDraftPut(); if (!R) { stToAdd(el, v); return; }
  stTouch(); el.value = el.defaultValue = ''; ui.focus = window.__noFocus ? '' : 'sts-' + R.id;
  change(function () { var it = sjNew(R.c.id, 'me', v, { parent: R.t.id, noParse: true }); apFillNew(it); sjAppendO(it, sjKids(R.t).concat([it])); touch('items', it); });
};
function stFindAny(id) { var t = IX.item[id], c = t && IX.cs[t.caseId]; return c ? { id: id, t: t, c: c } : null; }
CHG.stAddC = function (el) { ui.stAddC = el.value; ui.stAddAt = now(); ui.stAddBad = 0; stDraftPut(); ui.focus = 'stadt'; render(); };
ENT.stAdd = function (el) {
  var v = keepText(el.value), c = IX.cs[ui.stAddC]; if (!v) return;
  if (document.hidden || !c || c.closed) { ui.stAddT = el.value; stDraftPut(); if (window.__noFocus) return; ui.stAddBad = 1; ui.focus = 'stadc'; render(); return; }   // P\u004f 를 안 골랐으면 글은 그대로, 고르는 칸으로
  stTouch(); el.value = el.defaultValue = ''; ui.stAddT = ''; stDraftPut(); ui.stAddAt = now(); ui.focus = window.__noFocus ? '' : 'stadt';
  change(function () { var it = sjNew(c.id, 'me', v, { noParse: true }); apFillNew(it); it.bd = 1; stNew[it.id] = 1; stSaid = { id: it.id, at: now() }; sjAppendO(it, sjTops(c.id).concat([it])); touch('items', it); });
};
/* 기한: 12/24 · 2027.1.5 · 내일 · 금요일 · 다음 주 · 3일 안에 = 날짜. 시각까지 적으면("내일 오후 3시") 그날 + 적은 말, 그 밖(출하 전 · 즉시)은 시점 글 그대로. 비우면 뺌.
 * "내일" · "다음 주"는 적은 날 기준으로 바로 날짜로 바꿈: 글로 두면 줄을 만든 날 기준으로 읽혀 쓰자마자 "2일 지남"이었음(검사 F315) */
var ST_DAY0 = "((?:'?\\d{2,4}\\s?[./-]\\s?)?\\d{1,2}\\s?[./-]\\s?\\d{1,2}|(?:\\d{4}년\\s?)?\\d{1,2}월\\s?\\d{1,2}일)(?![\\d/-])\\.?\\s*(?:\\(\\s*[" + ST_WD + "]?(?:요일)?\\s*\\)?|[" + ST_WD + "](?:요일)?(?=\\s|$))?\\s*";
var ST_TM = /^(?:(?:오전|오후|저녁|아침|점심|밤|정오|퇴근|자정)\s*)?(?:\d{1,2}\s?시(?:\s?(?:\d{1,2}\s?분|반))?\s*|\d{1,2}:\d{2}\s*)?(?:쯤|이전|전|초|중(?:으로)?)?\s*(?:까지|안에)?$/;
function stHeadDay(v, base) {   // 글 맨 앞 날짜
  var m = new RegExp('^' + ST_DAY0).exec(String(v || '')); if (!m) return 0;
  var s = parseDateIn(m[1].replace(/^'/, '').replace(/^(\d{4})년\s?(\d{1,2})월\s?(\d{1,2})일$/, '$1.$2.$3'), base), r = s && parseRdd(s); return r && !r.month ? r.t : 0;
}
function stDueIn(v) {
  v = String(v || '').replace(/\s+/g, ' ').trim(); if (!v) return { due: 0, when: '' }; if (/^\D*(?:[01]?\d|2[0-4])\s?[:시]/.test(v) && ST_TM.test(v)) v = '오늘 ' + v;   // "14:00" 만 적음 = 오늘
  var N = now(), t = 0, rest = '', m, txt = { due: 0, when: v };
  if ((m = new RegExp('^' + ST_DAY0 + '(.*)$').exec(v))) { t = stHeadDay(v, N); rest = m[2]; if (!t) return rest && !ST_TM.test(rest) ? txt : null; }
  else if (/^[\d\s./()'-]+$/.test(v)) return null;
  else if ((m = /^(\d{1,3})\s?(일|주일|주|시간)\s*(?:안에?|안으로|이내|내|내로|내에|뒤|후)(?:\s*까지)?$/.exec(v))) t = stSpan(+m[1], m[2], N);
  else if ((m = /^(\d{1,2})일\s*(.*)$/.exec(v))) { t = stNth(+m[1], N); rest = m[2]; }
  else if ((m = /^(연말|월말|이달\s?말|이번\s?달\s?말|이번\s?달|이달|금월|올해|연(?=\s?(?:내|안)))\s*(?:안에?|내(?:로|에)?|중(?:으로)?)?(?:\s*까지)?$/.exec(v))) t = stEnd(m[1], N);
  else if ((m = /^(\d{1,2})월\s*(말|중순|초)?(?:\s*까지)?$/.exec(v))) t = stMon(+m[1], m[2], N);
  else if ((m = new RegExp('^(오늘|금일|EOD|내일|명일|익일|모레|글피|이번\\s?주|다음\\s?주|다다음\\s?주|차주|금주)?\\s*(?:([' + ST_WD + '])(?:요일)?(?=\\s|$|까지))?\\s*(.*)$').exec(v)) && (m[1] || m[2])) {
    rest = m[3]; if (/주$/.test(m[1] || '') && !m[2]) { if (!/^(?:중|안|내|말)?(?:에|으로|로)?\s*(?:까지)?$/.test(rest)) return txt; rest = ''; }
    t = stWord(m[1], m[2], N);
  }
  if (!t || !ST_TM.test(rest)) return txt;
  if (/^(?:중(?:으로)?)?\s*(?:까지|안에)?$/.test(rest)) return { due: endOfDay(t), when: '' };
  var d = new Date(t), y = d.getFullYear() === new Date(N).getFullYear() ? '' : d.getFullYear() + '.';
  return { due: 0, when: y + (d.getMonth() + 1) + (y ? '.' : '/') + d.getDate() + '(' + WD[d.getDay()] + ') ' + rest };
}
function stDueSave(el) {   // true = 바뀜, null = 날짜로 못 읽음
  var fk = String(el.getAttribute('data-fk')).slice(4); if (document.hidden && (!stHid || stHid.due !== fk || el.value !== el.defaultValue)) stHid = { due: fk, v: el.value };   // 다른 앱에 가는 중 → 돌아오면 치던 데서(stBack)
  if (el.value === el.defaultValue) return false;
  var it = IX.item[el.getAttribute('data-id')], o = stDueIn(el.value); if (!it) return el.value.trim() ? stToAdd(el, '기한 ' + el.value.trim()) : false; if (!o) return null;
  if (!o.due && !o.when && !it.due && !it.when) { var R = stFind(fk), by = R && R.dueBy; if (by) it = by; }   // 보이던 날짜가 다른 딸린 줄 것이면 그 줄에서 뺌(전에는 지워도 말없이 되살아났음, 검사 F361)
  if (d0(it.due || 0) === d0(o.due || 0) && (it.when || '') === o.when) { el.value = el.defaultValue; return false; }
  if (document.hidden) { if (!stOrg || stOrg.fk !== fk) stOrg = { fk: fk, id: it.id, due: it.due, day: it.day, wk: it.wk, when: it.when, wa: it.wa }; } else stOrg = null;
  stTouch(); el.defaultValue = el.value;
  change(function () { it.due = o.due; it.day = o.due ? 1 : 0; it.wk = ''; if (o.when) { it.when = o.when; it.wa = now(); } else { delete it.when; delete it.wa; } touch('items', it); }, o.due ? '기한: ' + fmtYMD(o.due) : o.when ? '기한: ' + o.when : '기한을 뺐어');
  return true;
}
/* 다른 앱에 간 사이 덜 친 기한이 저장돼 있던 칸: 돌아와서 Esc = 치기 전 기한으로(검사 F368) */
var stOrg = null;
function stEscDue(el) {
  var O = stOrg, it = O && IX.item[O.id]; if (!it || el.getAttribute('data-fk') !== 'std-' + O.fk) return false; stOrg = null; ui.focus = 'std-' + O.fk;
  stTouch(); el.value = el.defaultValue; change(function () { ['due', 'day', 'wk', 'when', 'wa'].forEach(function (k) { if (O[k] === undefined) delete it[k]; else it[k] = O[k]; }); touch('items', it); }); return true;
}
CHG.stDue = function (el) { if (document.contains(el) && stDueSave(el) === null && !document.hidden) dateBad(el, true); };
ENT.stDueE = function (el) {
  if (window.__noFocus) { if (stDueSave(el) === null) { el.value = el.defaultValue; } return; }
  var to = stStep(el, 1) || el.getAttribute('data-fk'), r; ui.focus = to; r = stDueSave(el); if (r === null) { ui.focus = ''; dateBad(el, true); return; } if (!r) ui.focus = ''; stFocus(to);
};
/* 우클릭: 접힌 줄로 내리기 · 올리기 */
function statPopHtml(p) {
  var t = IX.item[p.id]; if (!t) return '';
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><button data-a="stBd" data-id="' + t.id + '" data-v="' + (p.sub ? 1 : -1) + '">' + (p.sub ? '현황판에 올리기' : '그다음 할 일로 내리기') + '</button></div>';
}
if (SJ && typeof document !== 'undefined') {
  document.addEventListener('contextmenu', function (e) {
    var r = e.target.closest && e.target.closest('.stv .str[data-id]'); if (!r || ui.modal || e.target.closest('input:not([type=checkbox]),textarea,select')) return;
    e.preventDefault(); e.stopImmediatePropagation(); var z = window.ZM || 1;
    ui.menu = false; ui.pop = { type: 'stat', id: r.getAttribute('data-id'), sub: !!r.closest('.q-rest'), x: Math.max(8, Math.min(e.clientX, winW() - 200 * z)), y: Math.max(8, Math.min(e.clientY, winH() - 60 * z)) }; render();
  }, true);
  document.addEventListener('focusin', function (e) { var el = e.target; if (el.classList && el.classList.contains('stdue') && !rendering) try { el.select(); } catch (x) {} });
  document.addEventListener('mouseup', function (e) { var el = e.target; if (el.classList && el.classList.contains('stdue') && document.activeElement === el && el.selectionStart === el.selectionEnd && stDueM !== el) { el.select(); } stDueM = document.activeElement; }, true);
  /* 상황 고치기: 두 번 누르기 · F2 = 지금 상황 글이 칸에 들어옴 */
  var stEdit = function (el) { var id = el.getAttribute('data-id'), R = !el.value && stFind(id); if (R && R.sit) stEdOpen(id, R.sit); };
  document.addEventListener('dblclick', function (e) { var el = e.target.closest && e.target.closest('.stv .stsit'); if (el) stEdit(el); });
  document.addEventListener('focusout', function (e) { var el = e.target; if (rendering || !ui.stEd || !el.classList || !el.classList.contains('stsit')) return; setTimeout(function () { var a = document.activeElement; if (ui.stEd && !(a && a.getAttribute && a.getAttribute('data-fk') === 'sts-' + ui.stEd)) { stEdEnd(); render(); } }, 60); });
  /* ↑ ↓ = 위 · 아래 줄의 같은 칸(글이 여러 줄이면 그 안에서 먼저). 쓰던 글은 저장하고 옮김 */
  /* 차례 단추: ← → 로 옮기고 Enter · 스페이스로 누름 */
  document.addEventListener('keydown', function (e) { var el = e.target; if (!el.classList || !el.classList.contains('stb') || !/^Arrow(Left|Right)$/.test(e.key) || e.ctrlKey || e.metaKey || e.altKey) return; var q = e.key === 'ArrowLeft' ? el.previousElementSibling : el.nextElementSibling; e.preventDefault(); e.stopPropagation(); if (q) q.focus(); }, true);
  document.addEventListener('input', function (e) { var el = e.target; if (!el.classList || !(el.classList.contains('staddt') || el.classList.contains('stnx'))) return; if (el.classList.contains('stnx')) stDraft().nx[el.getAttribute('data-id')] = el.value; else { stDraft(); ui.stAddT = el.value; } clearTimeout(stDrT); stDrT = setTimeout(stDraftPut, 250); });
  var stIme = null, stGoKey = function (el, up) {
    if (el.tagName === 'TEXTAREA') { var h = el.style.height; el.style.minHeight = el.style.height = '0'; var edge = txtAtEdge(el, up ? el.selectionStart : el.selectionEnd, up); el.style.minHeight = ''; el.style.height = h; if (!edge) return false; }   // 칸은 줄 높이만큼 늘어나 있어서(min-height 100%) 재는 동안만 글 높이로
    var to = stStep(el, up ? -1 : 1); if (!to) return false;
    if (el.classList.contains('stsit')) { ui.focus = to; if (!stSitSave(el, true)) ui.focus = ''; if (ui.stAddT && document.activeElement && document.activeElement.classList.contains('staddt')) return true; }
    else if (el.classList.contains('stnx')) { window.__noFocus = true; try { ENT.stNext(el); } finally { window.__noFocus = false; } }
    else { ui.focus = to; var r = stDueSave(el); if (!r) ui.focus = ''; if (r === null) { dateBad(el, true); return true; } }
    stFocus(to); return true;
  };
  document.addEventListener('keydown', function (e) {
    var el = e.target; if (!el || !el.classList || !(el.classList.contains('stsit') || el.classList.contains('stdue') || el.classList.contains('stnx'))) return;
    if (e.key === 'F2' && el.classList.contains('stsit')) { e.preventDefault(); stEdit(el); return; }
    if (e.key === 'Escape' && ui.stEd && el.classList.contains('stsit')) { e.preventDefault(); e.stopPropagation(); escAt = Date.now(); var hx = ui.stEdN && IX.item[ui.stEdI]; stEdEnd(); el.value = el.defaultValue = ''; if (hx) change(function () { hx.del = 1; touch('items', hx); }); else render(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    var k = /^Arrow(Up|Down)$/.test(e.key) ? e.key : e.code; if (k !== 'ArrowUp' && k !== 'ArrowDown') { stIme = null; return; }
    if (e.isComposing || e.keyCode === 229) { stIme = { el: el, up: k === 'ArrowUp' }; return; }   // 한글 조합이 끝나면 옮김(Memo 와 같음)
    stIme = null; if (stGoKey(el, k === 'ArrowUp')) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  document.addEventListener('compositionend', function (e) { var m = stIme; if (!m || m.el !== e.target) return; setTimeout(function () { if (stIme !== m) return; stIme = null; if (document.activeElement === m.el) stGoKey(m.el, m.up); }, 20); }, true);
}
var stDueM = null;
if (SJ && typeof document !== 'undefined') document.addEventListener('focusout', function (e) { if (stOrg && !document.hidden && !rendering && e.target.classList && e.target.classList.contains('stdue')) stOrg = null; });

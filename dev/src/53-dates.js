/* ───────── 줄마다 날짜 (사용자 12/18 "모든 항목에 날짜를 적을 수 있어야 해", 두 앱) ─────────
 * 모든 할 일 줄(하위 · 만약 · 간단히 보기 카드 줄 포함)에 날짜 = it.due(기한, 하루 단위 day=1). 있으면 글 앞 날짜 딱지(경과 · 일어난 일처럼 날짜가 맨 앞, 누르면 그 자리에서 고침),
 * 없으면 줄에 올렸을 때 꼬리에 "+ 날짜". 관리표 줄은 원래 시점 딱지(언제? · 날짜)가 그 자리라 번호 없는 줄만 "+ 날짜".
 * 쓰는 법: 12/20 · 2027.1.5 · 1/15(연도 규칙 = 앞으로 올 날) 쓰고 Enter, 비우고 Enter = 날짜 빼기, Esc = 그대로.
 * 배경 · 경과 줄은 글 맨 앞 날짜가 그 줄 날짜(줄에 올리면 "날짜" 단추 = 오늘 날짜를 맨 앞에 넣고 바로 고칠 수 있게 골라 둠). ◆ 일어난 일은 원래 날짜 딱지 */
function lnDateTxt(it) { var dd = dayDiff(it.due, now()); return dd === 0 ? '오늘' + (it.day ? '' : ' ' + fmtHM(it.due)) : fmtYMD(it.due); }
function lnDateHtml(it, o) {
  if (ui.lnDate === it.id) return '<input class="inp lndin" data-fk="lnd-' + it.id + '" data-id="' + it.id + '" data-c="lnDateSet" data-e="lnDateSet" value="' + esc(it.due ? fmtYMD(it.due) : '') + '" placeholder="12/20" spellcheck="false" autocomplete="off" aria-label="날짜 (비우면 빼기)">';
  if (!it.due || (SJ && o && o.ap)) return '';   // 관리표 줄은 시점 딱지(apWhenHtml)가 날짜를 보여 줌
  var dd = dayDiff(it.due, now()), dn = showSide(it) === 'done';
  return '<button type="button" class="lnd' + (!dn && dd < 0 ? ' late' : !dn && dd === 0 ? ' td' : '') + '" data-a="lnDateOpen" data-id="' + it.id + '" title="날짜 · 눌러서 고치기">' + esc(lnDateTxt(it)) + '</button>';
}
/* 꼬리 "+ 날짜": 날짜 딱지(또는 관리표 시점 딱지)가 없는 줄만 */
function lnDateQa(it, o) {
  if (it.due || ui.lnDate === it.id || it.ended) return '';
  if (SJ && (sjK(it) === 'ev' || (o && o.ap && (it.when || (o.ap.n != null && o.ap.n !== ''))))) return '';
  return '<button type="button" class="tdate" data-a="lnDateOpen" data-id="' + it.id + '" title="이 줄에 날짜 적기 (12/20 · 2027.1.5)" aria-label="날짜 적기">' + tlab('cal', '+ 날짜') + '</button>';
}
/* 우클릭 메뉴: 모든 줄 같은 단추 */
function lnDateMenuBtn(it) { return it.ended ? '' : '<button type="button" data-a="lnDateOpen" data-id="' + it.id + '">' + (it.due ? '날짜 고치기 <span class="mut">(' + esc(fmtYMD(it.due)) + ')</span>' : '날짜 적기') + '</button>'; }
ACT.lnDateOpen = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var id = el.getAttribute('data-id'); if (!IX.item[id]) return;
  ui.pop = null; ui.lnDate = id; ui.focus = 'lnd-' + id; render();
  var q = document.querySelector('[data-fk="lnd-' + id + '"]'); if (q) { focusQuiet(q); try { q.select(); } catch (x) {} }
};
CHG.lnDateSet = function (el) {
  var id = el.getAttribute('data-id'), it = IX.item[id];
  var v = String(el.value || '').trim(), s = v ? parseDateIn(v, now()) : '', r = s && parseRdd(s);
  if (it && v && !(r && !r.month) && document.activeElement === el) { dateBad(el); return; }   // Enter인데 날짜로 못 읽음: 칸 그대로 빨간 테 + 글 골라 둠(고쳐 쓰거나 Esc)
  if (ui.lnDate === id) ui.lnDate = '';
  if (!it || (v && !(r && !r.month))) { render(); return; }   // 밖을 눌러 떠났는데 못 읽음 = 그대로 둠
  var due = r ? endOfDay(r.t) : 0;
  if ((it.due || 0) === due && (!due || it.day)) { render(); return; }
  change(function () { it.due = due; it.day = due ? 1 : 0; it.wk = ''; it.m = now(); touch('items', it); }, due ? '날짜: ' + fmtYMD(due) + ' (Ctrl+Z로 되돌리기)' : '날짜를 뺐어 (Ctrl+Z로 되돌리기)');
};
ENT.lnDateSet = function (el) { CHG.lnDateSet(el); };
document.addEventListener('keydown', function (e) {
  var el = e.target; if (e.key !== 'Escape' || !el.classList || !el.classList.contains('lndin')) return;
  e.preventDefault(); e.stopPropagation(); escAt = Date.now(); ui.lnDate = ''; render();
}, true);
document.addEventListener('focusout', function (e) {   // 아무것도 안 바꾸고 밖을 누르면 칸만 닫힘
  var el = e.target; if (rendering || !el.classList || !el.classList.contains('lndin')) return;
  setTimeout(function () { if (document.activeElement === el || ui.lnDate !== el.getAttribute('data-id')) return; ui.lnDate = ''; if (!typing()) render(); }, 0);
});
/* 배경 · 경과 줄: 날짜가 없으면 올렸을 때 "날짜" 단추 → 오늘 날짜를 맨 앞에 넣고 그 날짜를 골라 둠(바로 다른 날짜를 치면 바뀜) */
function sjsDateBtn(o, i, x, live) {
  if (!live || TOUCH || AP_DATE_RE.test(sjIn(x.t || ''))) return '';
  return '<button type="button" class="sjsdt" data-a="sjsDate" data-id="' + o.id + '" data-i="' + i + '" title="이 줄 맨 앞에 날짜 넣기 (오늘 날짜가 들어가고, 바로 다른 날짜를 쳐도 됨)" aria-label="날짜 넣기">' + ICO_CAL + '</button>';
}
ACT.sjsDate = function (el, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  var o = sjOwner(el.getAttribute('data-id')), i = +el.getAttribute('data-i'); if (!o) return;
  var L = sjBg(o); if (!L[i]) return;
  var d = fmtYMD(now()), fk = 'sjs-' + o.id + '-' + i;
  change(function () { L[i].t = d + ' ' + L[i].t; sjBgSave(o, L); }, '날짜를 넣었어 (Ctrl+Z로 되돌리기)');
  var q = document.querySelector('[data-fk="' + fk + '"]'); if (q) { focusQuiet(q); try { q.setSelectionRange(0, d.length); } catch (x) {} }
};
var ICO_CAL = '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2.5" y="3.5" width="11" height="10" rx="1.6"/><path d="M2.5 6.6h11M5.5 2v3M10.5 2v3"/></svg>';

/* ───────── 항차 일정 표 (사용자 12/18 손그림: "항차마다 출하 · 도착도 트래킹해야 한다는 걸 보여 주는 것", 신규 수주 관리표) ─────────
 * 관리표 P\u004f 줄 아래 전체 폭 작은 표: 행 = 항차(1차 · 2차 …, 모델 · Qty), 열 = P\u004f 약속일(Supplier Commitment = 70% 납품) · 공장 출하 · 도착 · 70% 납품 대금 · 30% 승인(날짜 · 대금).
 * 자료는 펼친 판 항차 카드와 같음: date(P\u004f 약속일 = 카드 '희망 도착일') · pjShip(출하일) · pjEta(도착, 새 칸) · pjAcc(승인 기한) · pjPay1 · pjPay2.
 * 날짜를 바꾸면 옛 값은 c.pjDh[f] = [{v, at}]에 기록만 남음(화면엔 안 보임, 사용자 12/19). 확인 딱지 = c.pjDq[f](누르면 확인함).
 * 칸 = 글처럼 보이는 쓰는 칸: Enter = 저장하고 아래 항차, Shift+Enter · ↑ = 위, ↓ = 아래, Tab · Shift+Tab = 옆 칸, Esc = 원래 값, F2 = 글 끝으로.
 * "5월 초"처럼 대략 쓴 값도 그대로(늦음은 가장 이른 날로 따짐). 빈 칸 = 빨간 "미확인". 약속일보다 늦으면 빨강 + 며칠, 14일 안이면 D-n */
var TRK_F = ['date', 'pjShip', 'pjEta', 'pjAcc'];
var TRK_LAB = { date: 'P\u004f 약속일', pjShip: '공장(GST) 예상 출하일', pjEta: '도착', pjAcc: '30% 승인' };
/* 연도 없이 쓴 날짜("1/5")의 해 = 오늘과 짝 날짜에 가장 어울리는 해(수주 190 · 193). 오늘만 보면 출하 2027.12.20 뒤 도착 "1/20" 이 2027.1.20(출하보다 11달 앞)으로, 짝만 보면 도착 2027.3.10 인 출하 "7/1" 이 지난여름으로 감.
 * 먼저, 오늘보다 석 달 넘게 지난 해는 뺌(앞으로 올 날 칸이라: 도착 2027.1.11 인 출하를 "7/10"으로 미루면 2027.7.10, 검사 F358). 짝이 한 달 넘게 지난 날이면(지난 항차를 뒤늦게 적음) 짝 둘레까지는 봐 줌.
 * 남은 해 가운데 "어긋난 날 수"가 가장 작은 해: 오늘과 짝 가운데 뒤쪽에서 아홉 달 안(검사 F359), after(이 날 뒤에 올 날: 출하 → 도착, 시작 → 끝) 여섯 달 안, before(이 날 앞에 올 날: 도착 → 출하) 여섯 달 안. 짝을 조금 어긴 날(출하 2027.1.5, 도착 "12/28")은 그 해 그대로 = 경고로 보임(검사 F339).
 * 연도를 쓴 글 · 날짜가 아닌 글은 친 그대로 돌려줌 */
function dayNear(v, after, before) {
  var x = String(v || '').replace(TRK_WD_RE, '$1').trim(), N = now(), s = parseDateIn(x, N); if (!s || s === parseDateIn(x, N + 1500 * DAY)) return v; if (!after && !before) return s;
  var lo = Math.min(N - 90 * DAY, after && after < N - 30 * DAY ? after - 90 * DAY : N, before && before < N - 30 * DAY ? before - 180 * DAY : N), hi = Math.max(N, after || 0, before || 0) + 275 * DAY;
  var out = function (t, a, b) { return t < a ? a - t : t > b ? t - b : 0; }, Y = [N, after || N, before || N].map(function (t) { return new Date(t).getFullYear(); }), best = s, min = Infinity;
  for (var y = Math.min.apply(null, Y) - 1; y <= Math.max.apply(null, Y) + 1; y++) {
    var n = parseDateIn(y + s.slice(4), N), r = n && parseRdd(n); if (!r || r.month || r.t < lo) continue;
    var c = out(r.t, lo, hi) + (after ? out(r.t, after, after + 180 * DAY) : 0) + (before ? out(r.t, before - 180 * DAY, before) : 0); if (c < min) { min = c; best = n; }
  }
  return best;
}
/* 항차 날짜 칸의 짝: 도착 = 출하 뒤, 승인 = 도착 뒤, 출하 = 도착 앞. "1월"처럼 달만 써도 같은 해 */
function trkNear(c, f, v) {
  var T = function (k) { var r = c && c[k] ? trkLoose(c[k]) : null; return r ? r.t : 0; }, A = f === 'date' || f === 'pjEta' ? T('pjShip') : f === 'pjAcc' ? T('date') || T('pjEta') : 0, B = f === 'pjShip' ? T('date') || T('pjEta') : 0;
  var m = trkIso(f) && /^(\d{1,2})\s*월(\s*중)?$/.exec(String(v || '').trim());
  if (m && A && +m[1] >= 1 && +m[1] <= 12) return dayNear(m[1] + '/15', A).slice(0, 7);
  return dayNear(v, A, B);
}
function trkIso(f) { return f === 'date' || f === 'pjAcc'; }
/* 칸 글 → { t: 가장 이른 날, ap: 대략인지 } */
var TRK_WD_RE = /(\d)\s*\(\s*[일월화수목금토]\s*\)/g;   // "2027.3.15(월)"의 요일은 읽을 때 뗌(요일은 그릴 때 자동으로 붙임)
function trkLoose(v) {
  v = String(v || '').replace(TRK_WD_RE, '$1').trim(); if (!v) return null;
  var r = parseRdd(v); if (r) return r.month ? { t: new Date(new Date(r.t).getFullYear(), r.m - 1, 1).getTime(), ap: true } : { t: r.t, ap: false };
  var m = /^(\d{4})[.\-\/](\d{1,2})[.\-\/](\d{1,2})/.exec(v); if (m) return { t: new Date(+m[1], +m[2] - 1, +m[3]).getTime(), ap: false };
  var s = parseDateIn(v.split(/[\s(]/)[0], now()); r = s && parseRdd(s); if (r && !r.month) return { t: r.t, ap: false };
  m = /(?:(\d{4})\s*년\s*)?(\d{1,2})\s*월\s*(초순|초|중순|중|하순|말|내|안|경)?/.exec(v);
  if (!m || +m[2] < 1 || +m[2] > 12) return null;
  var mo = +m[2], y = m[1] ? +m[1] : new Date(now()).getFullYear();
  if (!m[1]) { if (new Date(y, mo, 0).getTime() < now() - 90 * DAY) y++; else if (new Date(y - 1, mo, 0).getTime() >= now() - 90 * DAY) y--; }   // 오늘 석 달 앞 ~ 아홉 달 뒤(10-model parseDateIn과 같음). 1월에 보는 "12월 말" = 지난달
  var d = /^중/.test(m[3] || '') ? 11 : /^(말|하순)$/.test(m[3] || '') ? 21 : 1;
  return { t: new Date(y, mo - 1, d).getTime(), ap: true };
}
/* 보이는 글: 날짜면 요일까지 자동(사용자 12/19 "3/15(월)"), 달이면 '2027년 5월', 나머지("5월 초")는 친 그대로 */
function trkTxt(v, f) {
  var r = trkIso(f) && parseRdd(v || ''); if (r) return r.month ? new Date(r.t).getFullYear() + '년 ' + r.m + '월' : pohWd(r.t);
  var m = /^(\d{4})[.\-\/](\d{1,2})[.\-\/](\d{1,2})$/.exec(String(v || '').trim()); return m ? pohWd(new Date(+m[1], +m[2] - 1, +m[3]).getTime()) : String(v || '');   // 가져온 자료의 '2027-02-10' · '2027/2/10'도 같은 꼴 '2027.2.10(수)'로 (같은 종류 칸 = 같은 모양)
}
/* 저장할 값. 약속일 · 승인은 카드 날짜 칸과 같은 모양이어야 해서 날짜('2027-04-07')나 달('2027-05')만, 못 읽으면 null(저장 안 함) */
function trkNorm(f, v) {
  v = keepLine(v).replace(TRK_WD_RE, '$1').trim(); if (!v) return '';
  var s = parseDateIn(v, now()), r = s && parseRdd(s);
  if (r && !r.month) return trkIso(f) ? s : fmtYMD(r.t);   // 날짜만 쓰면: 약속일 · 승인 = 카드와 같은 2027-04-07, 출하 · 도착 = 2027.4.7
  if (!trkIso(f)) return v;   // "5월 초" · "12월 내 ASAP (항공)" 등은 친 그대로
  if (/^\d{4}-\d{1,2}$/.test(v) && parseRdd(v)) return v;
  var lo = trkLoose(v); if (lo && /^(\d{4}\s*년\s*)?\d{1,2}\s*월(\s*중)?$/.test(v)) { var d = new Date(lo.t); return d.getFullYear() + '-' + p2(d.getMonth() + 1); }
  return null;
}
function trkPut(c, f, v) {
  var old = c[f] || ''; if (old === v) return false;
  var a = trkLoose(old), b = trkLoose(v), same = a && b && !a.ap && !b.ap && a.t === b.t;
  if (old && !same && TRK_F.indexOf(f) >= 0) { c.pjDh = Object.assign({}, c.pjDh || {}); var H = (c.pjDh[f] || []).slice(); H.push({ v: old, at: now() }); c.pjDh[f] = H.slice(-12); }
  if (c.pjDq && c.pjDq[f]) { c.pjDq = Object.assign({}, c.pjDq); delete c.pjDq[f]; }   // 고쳐 쓰면 확인한 것으로
  c[f] = v; if (f === 'pjShip') c.shipAuto = 0;
  return true;
}
function trkOldHtml(l, f) { return ''; }   // 옛 값 취소선 · 바뀐 기록은 화면 어디에도 안 보임(사용자 12/19 "지워진 표시 있는 이상한 거 그냥 다 없애" · "내가 실수 많은 인간이라고 홍보하냐"). 기록(c.pjDh)만 남음
function trkDd(t) { var dd = dayDiff(t, now()); return dd >= 0 && dd <= 14 ? '<span class="trkb dd" title="' + fmtYMD(t) + '까지 ' + dd + '일">' + (dd === 0 ? 'D-day' : 'D-' + dd) + '</span>' : ''; }
/* 칸 뒤 딱지: 약속일보다 늦음(+n일) · D-n · 지남 · 확인. 표와 펼친 판 항차 카드가 같이 씀 */
function trkBadges(l, f, prom, dd, card) {
  var lo = trkLoose(l[f] || ''), late = 0, b = '';
  if (card && lo && !lo.ap) { var wd = new Date(lo.t).getDay(); b += '<span class="trkwd' + (f === 'pjShip' && wd !== 1 && wd !== 2 ? ' bad' : '') + '"' + (f === 'pjShip' && wd !== 1 && wd !== 2 ? ' title="' + POH_SHIPW + '"' : '') + '>(' + WD[wd] + ')</span>'; }   // 펼친 카드: 날짜 뒤 요일(출하일이 월 · 화가 아니면 빨강)
  if ((f === 'pjShip' || f === 'pjEta') && prom && lo && lo.t > prom) late = dayDiff(lo.t, prom);
  if (late) b += '<span class="trkb late" title="P\u004f 약속일 ' + fmtYMD(prom) + '보다 ' + (lo.ap ? '적어도 ' : '') + late + '일 늦음">+' + (lo.ap ? '약 ' : '') + late + '일</span>';
  else if (dd && lo && !lo.ap) b += trkDd(lo.t);
  if (f === 'date' && lo && !lo.ap && dayDiff(lo.t, now()) < 0 && !pjDelivered(l) && !l.pjArrDone && !(l.pjEta && trkLoose(l.pjEta))) b += '<span class="trkb late" title="약속일이 지났는데 도착 기록 없음">지남</span>';
  if (l.pjDq && l.pjDq[f]) b += '<button type="button" class="trkb chk" data-a="trkOk" data-id="' + l.id + '" data-f="' + f + '" title="확인이 필요한 값(손글씨 등) · 누르면 확인함">확인</button>';
  return { h: b, late: late };
}
function trkCell(l, f, live, prom) {
  var v = l[f] || '', bb = trkBadges(l, f, prom, true), late = bb.late, b = bb.h;
  return '<div class="trkc' + (late ? ' late' : '') + (v ? '' : ' empty') + '" data-f="' + f + '">' + trkOldHtml(l, f) +
    '<input class="trkin" data-fk="trk-' + l.id + '-' + f + '" data-id="' + l.id + '" data-f="' + f + '" data-c="trkSet" value="' + esc(trkTxt(v, f)) + '" size="' + Math.max(4, trkTxt(v, f).length + 1) + '" placeholder="미확인" spellcheck="false" autocomplete="off" aria-label="' + esc(apLotName(l) + ' ' + TRK_LAB[f]) + '"' + (live ? '' : ' readonly') + (v && !dateOk(v, true) ? ' aria-invalid="true" title="' + DATE_BAD + '"' : '') + '>' + dateWarnHtml(v && !dateOk(v, true)) + b + '</div>';
}
function trkPay(l, f, live) {
  var cur = l[f] || '';
  return '<span class="trkseg" role="group" aria-label="' + (f === 'pjPay1' ? '70% 납품 대금' : '30% 승인 대금') + '">' + PJ_PAY_O.map(function (o) {
    var on = cur === o[0]; return '<button type="button" class="' + (on ? 'on ' + (o[2] || 'pay-no') : '') + '" data-a="trkPay" data-id="' + l.id + '" data-f="' + f + '" data-v="' + o[0] + '" aria-pressed="' + on + '"' + (live ? '' : ' disabled') + '>' + o[1] + '</button>';
  }).join('') + '</span>';
}
CHG.trkSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'); if (!c || TRK_F.indexOf(f) < 0 || c.closed) return false;
  var v = trkNorm(f, trkNear(c, f, el.value)), sel = '[data-fk="trk-' + c.id + '-' + f + '"]';
  if (v === null || !dateOk(el.value, true)) return dateBad(el, true);   // 날짜로 못 읽으면 저장 안 함, 커서 그대로(12/20)   // 약속일 · 승인은 날짜(예: 4/7 · 2027.4.7 · 5월)만
  if ((c[f] || '') === v) { showSaved(sel, trkTxt(v, f)); return false; }
  var noY = !/\d{4}/.test(el.value) && /^\s*\d{1,2}\s*[.\/\-월]/.test(el.value);   // 연도 안 쓰고 적음 → 올해가 아닌 해로 읽었으면 칸 밑에 "연도 확인"(12/19 밤 사용자 "희망일 지났네")
  change(function () { if (trkPut(c, f, v)) { var lo = trkLoose(v), y = lo && !lo.ap ? new Date(lo.t).getFullYear() : 0; c.pjDy = Object.assign({}, c.pjDy || {}); if (noY && y && y !== new Date(now()).getFullYear()) c.pjDy[f] = y; else delete c.pjDy[f]; touch('cases', c); } }, apLotName(c) + ' ' + TRK_LAB[f] + ': ' + (trkTxt(v, f) || '비움') + ' (Ctrl+Z로 되돌리기)');
  showSaved(sel, trkTxt(c[f], f));
  return true;
};
ACT.trkPay = function (el, e) {
  if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), v = el.getAttribute('data-v') || ''; if (!c || !/^pjPay[12]$/.test(f) || c.closed) return;
  if ((c[f] || '') === v) return;
  change(function () { c[f] = v; touch('cases', c); }, (f === 'pjPay1' ? '70% 납품 대금: ' : '30% 승인 대금: ') + PJ_PAY[v]);
};
ACT.trkOk = function (el, e) {
  if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'); if (!c || !c.pjDq || !c.pjDq[f]) return;
  change(function () { c.pjDq = Object.assign({}, c.pjDq); delete c.pjDq[f]; touch('cases', c); }, '확인함 (Ctrl+Z로 되돌리기)');
};
/* 날짜로 못 읽은 칸: 빨간 테 + 글을 골라 둠. 다시 치면 테가 사라짐 (알림 창은 안 띄우는 규칙) */
/* 12/20 사용자 "날짜 이상하면 입력 안 되게 해 · 경고창 · 경고 문구 아래에 빨갛게": 모든 날짜 칸 공통.
 * 날짜로 못 읽는 값(21/11 · 2/31 · 글자 섞임)은 저장 안 함 → 칸에 빨간 테 + 칸 바로 아래 빨간 글(팝업 없음), 커서는 그 칸 그대로. Esc = 원래 값.
 * 이미 저장된 이상한 값은 지우지 않고 빨간 테 + 같은 글(그릴 때 dateWarnHtml). approx = 출하 · 도착 칸처럼 "5월 초"도 받는 칸 */
var DATE_BAD = '날짜를 확인하세요 (3/15 · 2026-03-15 꼴)', DATE_SHORT = '날짜 확인 (3/15 꼴)';   // 수주 148: 화면 글은 어디서나 짧게(칸 옆 한 줄), 긴 글은 마우스 올리면
function dateOk(v, approx) {
  v = String(v == null ? '' : v).replace(/(\d)\s*\(\s*[일월화수목금토]\s*\)/g, '$1').trim(); if (!v) return true;
  if (parseDateIn(v, now())) return true;
  var m = /^(\d{4})-(\d{1,2})$/.exec(v); if (m) return +m[2] >= 1 && +m[2] <= 12;
  if (!approx || /\d\s*[.\/\-]\s*\d|\d\s*일/.test(v)) return false;
  return !!trkLoose(v);
}
function dateWarnHtml(bad) { return bad ? '<span class="dwarn" role="alert" title="' + DATE_BAD + '">' + DATE_SHORT + '</span>' : ''; }   // sh = P\u004f 머리 띠: 칸 오른쪽 한 줄(수주 147, 사용자 "여기도 이렇게 늘어나지 않게")
function dateClear(el) {
  if (!el || !el.classList) return;
  var n = el.nextElementSibling; if (n && n.classList.contains('dwarn')) n.remove();
  if (el.classList.contains('bad') || el.getAttribute('aria-invalid')) { el.classList.remove('bad'); el.removeAttribute('aria-invalid'); if (el.title === DATE_BAD) el.removeAttribute('title'); }
}
function dateBad(el, back) {
  if (!el || !document.contains(el)) return false;
  dateClear(el); el.classList.add('bad'); el.setAttribute('aria-invalid', 'true'); el.title = DATE_BAD;
  var w = document.createElement('span'); w.className = 'dwarn'; w.setAttribute('role', 'alert'); w.textContent = DATE_SHORT; w.title = DATE_BAD;
  el.insertAdjacentElement('afterend', w);
  w.style.left = el.offsetLeft + 'px'; w.style.top = (el.offsetTop + el.offsetHeight + 2) + 'px';
  var sel = function () { try { el.select(); } catch (x) {} };
  if (back && document.activeElement !== el) { pendingCommit = null; setTimeout(function () { if (document.contains(el)) { focusQuiet(el); sel(); } }, 0); } else sel();   // 다른 곳을 눌러 떠나도 커서는 그 칸에
  return false;
}
function trkBad(el) { dateBad(el); }
document.addEventListener('input', function (e) { var el = e.target; if (el && el.classList && (el.classList.contains('bad') || el.getAttribute('aria-invalid'))) dateClear(el); }, true);
/* 칸의 빈 자리를 눌러도 그 칸에 쓰기 */
document.addEventListener('mousedown', function (e) {
  var c = e.target && e.target.classList && (e.target.classList.contains('trkc') || e.target.classList.contains('trkc2')) ? e.target : null; if (!c) return;
  var q = c.querySelector('input.trkin:not([readonly])'); if (!q) return;
  e.preventDefault(); focusQuiet(q); try { var n = q.value.length; q.setSelectionRange(n, n); } catch (x) {}
});
/* 칸의 저장된 값(Esc로 되돌릴 글): 날짜 칸 · 모델 · 수량 · 도착지 · 대별 도착지 */
function trkVal(el) {
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'); if (!c) return el.value;
  if (f === 'qty') return qtyBare(c.qty);
  if (f === 'model' || f === 'dest') return String(c[f] || '');
  if (f === 'pjSets') { var x = (c.pjSets || [])[parseInt(el.getAttribute('data-k'), 10)] || {}; return x[el.getAttribute('data-g') === 'nt' ? 'nt' : 'to'] || ''; }
  return trkTxt(c[f], f);
}
/* 엑셀처럼: 칸 사이 이동 */
function trkGo(el, dr, dc) {
  var row = el.closest('.trkr'), tb = el.closest('.trk'); if (!row || !tb) return '';
  var R = [].slice.call(tb.querySelectorAll('.trkr[data-id]:not(.powb)')), cells = function (r) { return [].filter.call(r.querySelectorAll('input.trkin'), function (x) { return !x.readOnly; }); };
  var ri = R.indexOf(row), ci = cells(row).indexOf(el);
  if (dc) { ci += dc; if (ci < 0) { ri--; ci = 99; } else if (ci >= cells(row).length) { ri++; ci = 0; } }
  else ri += dr;
  var r = R[ri]; if (!r) return ''; var L = cells(r), t = L[Math.min(ci, L.length - 1)];
  return t ? t.getAttribute('data-fk') : '';
}
if (SJ) document.addEventListener('keydown', function (e) {
  var el = e.target; if (!el || !el.classList || !el.classList.contains('trkin') || e.isComposing || e.keyCode === 229 || e.ctrlKey || e.metaKey || e.altKey) return;
  var k = e.key, dr = 0, dc = 0;
  if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); escAt = Date.now(); el.value = trkVal(el); dateClear(el); el.blur(); return; }
  if (k === 'F2') { e.preventDefault(); e.stopPropagation(); var n = el.value.length; el.setSelectionRange(n, n); return; }
  if ((k === 'ArrowUp' || k === 'ArrowDown') && !el.classList.contains('pnav')) {   // 수주 105(사용자 "HOME버튼처럼"): 고치는 중 = 먼저 글 맨 앞 · 맨 끝. P\u004f 카드 칸은 칸 이동을 고른 칸 상태에서만, 고른 상태가 없는 칸(카드 밖)은 이미 맨 앞 · 맨 끝일 때 한 번 더 = 위 · 아래 줄
    var ta = txtArrow(el, e); if (ta !== 'edge' || el.closest('.poh')) { e.stopPropagation(); return; }
  }
  if (k === 'Enter') dr = e.shiftKey ? -1 : 1; else if (k === 'ArrowDown') dr = 1; else if (k === 'ArrowUp') dr = -1; else if (k === 'Tab') dc = e.shiftKey ? -1 : 1; else return;
  e.preventDefault(); e.stopPropagation();
  var to = trkGo(el, dr, dc);
  if (!to && dc && el.closest('.apr') && typeof apNavAll === 'function') { var AL = apNavAll(el.closest('.apr')), nx = AL[AL.indexOf(el) + dc]; to = nx && nx.getAttribute('data-fk') || ''; }   // 선적 첫 칸 · 마지막 칸에서 Tab = 그 P\u004f 의 앞 · 다음 칸(판매 구도 …). 전에는 갈 데가 없다고 제자리에 남아, 이어 친 글이 방금 적은 날짜를 덮었음(수주 201, 검사 F455)
  var dc = el.getAttribute('data-c') || 'trkSet';
  if (dc === 'trkSet' && (trkNorm(el.getAttribute('data-f'), el.value) === null || !dateOk(el.value, true))) { dateBad(el); return; }   // 날짜로 못 읽으면 그 칸에 그대로(빨간 테, Esc = 원래 값)
  if (el === pohEd) pohEd = null;   // Enter · Tab = 다 쓴 칸. 마지막 줄이라 제자리에 남아도 '고른 칸'으로: 이어 치면 새 값, ↑ · Ctrl+Z · Delete 도 됨(수주 186, 검사 F266 — '3' Enter '5' Enter 가 35 로 저장됐음)
  ui.focus = to; var did = CHG[dc] ? CHG[dc](el) : false; ui.focus = '';
  var q = to && document.querySelector('[data-fk="' + to + '"]');
  if (q) { focusQuiet(q); try { q.select(); } catch (x) {} } else if (k === 'Enter' && !did && document.contains(el) && typeof pohCellOf === 'function' && pohCellOf(el)) { el.value = el.defaultValue; pohNavTo(el); }   // 마지막 줄에서 안 바꾸고 Enter = 그 칸이 고른 칸으로 남음(바꾸고 Enter 했을 때와 같게. 커서가 사라져 이어 친 글이 버려졌음, 검사 F381)
  else if (!did || document.activeElement === el) el.blur();
}, true);
/* 날짜 칸의 요일: 보여 줄 땐 "2027.3.2(화)". 칸을 누르거나 고르기만 해서는 글이 안 바뀜(12/22 사용자 "클릭하니 갑자기 요일 사라지고").
 * 글자를 치기 시작하는 순간에만 요일을 떼어 "2027.3.2" 로(12/20 사용자 "요일은 빼고, 아니면 벙찌니까" = 고치는 중엔 요일이 틀린 채 남지 않게). 안 고치고 나오면 원래 글 그대로(저장 안 함). 앱의 모든 날짜 칸 같은 규칙 */
var DATE_WD_ONLY = /^(\d{4}\.\d{1,2}\.\d{1,2})\s*\(\s*[일월화수목금토]\s*\)$/;
function dateEditStrip(el) {
  if (!SJ || !el || el.tagName !== 'INPUT' || el.readOnly || el.hasAttribute('data-wd0')) return;
  var m = DATE_WD_ONLY.exec(String(el.value || '').trim()); if (!m) return;
  var a = null, b = null, all = false; try { a = el.selectionStart; b = el.selectionEnd; all = a === 0 && b === el.value.length; } catch (x) {}
  el.setAttribute('data-wd0', el.value); el.value = m[1];
  try { if (a != null) { var n = el.value.length; if (all) el.setSelectionRange(0, n); else el.setSelectionRange(Math.min(a, n), Math.min(b, n)); } } catch (x) {}   // 커서 · 고른 범위는 그 자리(요일 안이었으면 날짜 끝)
}
if (typeof document !== 'undefined') {
  document.addEventListener('beforeinput', function (e) {   // 치기 · 지우기 · 붙여 넣기 직전
    var el = e.target; if (!SJ || !el || el.tagName !== 'INPUT' || el.readOnly) return;
    dateEditStrip(el);
  }, true);
  /* 나갈 때: 글이 "요일만 뗀 원래 날짜"면 원래 글로. 적어 둔 표시(data-wd0)에 기대지 않고 칸의 처음 값(defaultValue)과 견줌
   * = 고치는 중에 화면이 다시 그려져 칸이 새것으로 바뀌었거나, 창이 초점을 잃었다 돌아와도 요일이 돌아옴 */
  var dateWdBack = function (el) {
    if (!el || el.tagName !== 'INPUT' || !document.contains(el) || document.activeElement === el && document.hasFocus()) return;
    var m = DATE_WD_ONLY.exec(String(el.defaultValue || '').trim()); el.removeAttribute('data-wd0');
    if (m && String(el.value || '').trim() === m[1]) el.value = el.defaultValue;
  };
  document.addEventListener('focusout', function (e) { var el = e.target; if (!SJ || !el || el.tagName !== 'INPUT') return; setTimeout(function () { dateWdBack(el); }, 0); }, true);
}

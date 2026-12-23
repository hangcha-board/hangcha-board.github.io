/* ───────── Set-up 상세일정 창 (수주 114, 12/20 사용자 "이 내용 다 적어야 하는데" + 실제 메일 '설치 대응 인력 준비' 그림 → "너무 복잡해지니까. 저기에 작은 글씨로 '상세일정'으로 넣자") ─────────
 * Set-up 판(55-pohead pohSetupHtml)은 항차마다 한 줄 그대로, 줄 끝 작은 글씨 "상세일정" → 떠 있는 창(33-win.js 공통: 옮기기 · 최대화 · 크기 · 기억 · Esc).
 * 창 = 세 덩어리(번호):
 *   1 출장 일정 = 시기(판과 같은 칸 suWhen) · 메일 · 회신 [미발송 | 발송 + 보낸 날 | 회신 받음 + 받은 날](수주 118) · 받음이면 하위 줄 "항공권 · 호텔 예약" 체크.
 *     회신 대기(또는 안 고름)인데 시기가 2주 안 · 지났으면 빨간 "회신 대기 · D-n".
 *   2 출장 인원 = 팀 줄 여러 개(번호 · 팀 = 글로벌CS팀 · 직접 적은 팀(기억) · 직접 입력 · 인원 · 이름(선택, 쉼표 · "외 n명")) + 팀 밑 세부 줄(예: 시스템 2 · 전장 1).
 *     세부 인원을 적으면 팀 인원 칸이 비어도 세부 합으로 셈, 직접 적은 팀 인원과 세부 합이 다르면 빨간 "세부 합 n". 맨 아래 합계 = 굵은 선 + 굵은 숫자(상시 "합계는 굵게").
 *   3 현장 대응 계획 = 번호 붙은 할 일 줄(체크 · 하위 줄). 처음엔 빈 목록, "틀 깔기" = 저장한 틀(없으면 기본 4줄, 일반 문구만)을 한 번에. "지금 목록을 틀로 저장" = 다음부터 이 목록.
 * 판 줄: 팀이 하나 · 세부 없음 · 이름 없음이면 판의 지원 팀 · 인원 칸 = 창 첫 줄과 같은 자료(고치면 같이). 그보다 많으면 판엔 "글로벌CS팀 외 1팀" · "5명"(읽기만, 누르면 창).
 * 저장 = 항차(단일이면 P\u004f) 칸 더하기만: suRep('wait' | 'got') · suRepAt · suBook('1') · suCrew [{t, n, nm, lv}] · suPlan [{t, ok, lv}]. 옛 suTeam · suPpl = 상세 첫 줄로 보여 줌(지우지 않음).
 * 틀 = meta().suPlanTpl [{t, lv}]. 금주 변경사항 = 63-wk WK_SUC · WK_SUP · WK_CASE */
var SUD_DEF = ['설비 설치 상태 및 Hook-up 점검', '초기 Turn-On 및 정상 가동 확인', 'Main Tool Interface 연동 및 운전 상태 확인', '초기 가동 중 특이사항 대응 및 설비 안정화'];   // 기본 틀(일반 설치 문구, 회사 · 고객 이름 없음)
var SUD_REP = [['sent', '발송완료(회신 대기중)'], ['got', '회신 받음']];   // 수주 118: 메일 · 회신 3단계 = 미발송('') → 발송(sent) → 회신 받음(got). 옛 'wait'(대기) = 발송으로 읽음(자료는 안 고침)
function sudN(v) { var m = /\d+/.exec(String(v == null ? '' : v)); return m ? +m[0] : null; }
function sudCrew(l) {   // 보이는 인원 줄(읽기): 저장한 줄 → 없으면 옛 판 값(지원 팀 · 인원) 한 줄 → 그것도 없으면 빈 줄 하나
  if (Array.isArray(l.suCrew)) return l.suCrew.length ? l.suCrew : [{ t: '', n: '' }];
  return [{ t: String(l.suTeam || ''), n: String(l.suPpl || '') }];
}
function sudCrewW(l) { return sudCrew(l).map(function (x) { return Object.assign({}, x); }); }   // 고칠 사본(처음 고칠 때 옛 값이 첫 줄로 들어감)
function sudGroups(C) { var G = []; C.forEach(function (x, i) { if (x.lv && G.length) G[G.length - 1].subs.push({ r: x, i: i }); else G.push({ r: x, i: i, subs: [] }); }); return G; }
function sudGN(g) {   // 팀 인원 = 적은 값, 없으면 세부 합
  var typed = sudN(g.r.n), sum = 0, any = false; g.subs.forEach(function (s) { var n = sudN(s.r.n); if (n != null) { sum += n; any = true; } });
  return { typed: typed, sum: sum, anySub: any, eff: typed != null ? typed : any ? sum : 0, has: typed != null || any };
}
function sudTotal(l) { var t = 0, has = false; sudGroups(sudCrew(l)).forEach(function (g) { var n = sudGN(g); if (n.has) { t += n.eff; has = true; } }); return has ? t : null; }
function sudPlan(l) { return Array.isArray(l.suPlan) ? l.suPlan : []; }
function sudSimple(l) { var C = sudCrew(l); return C.length <= 1 && !C.some(function (x) { return x.lv || String(x.nm || '').trim(); }); }
/* 시기 글 → 날짜(대략): "2027.1.12" · "1/12" = 그날, "1월 초" = 1일 · "1월 중순" = 11일 · "1월 말" = 21일 · "1월 둘째 주" = 8일 · "1월" = 1일. 연도 없으면 앞으로 올 날(석 달보다 더 지났으면 내년) */
function sudWhenT(v, arr) {   // arr = 도착(없으면 출하) 날: 설치는 그 뒤에 올 날
  v = String(v || '').trim(); if (!v) return null; var b0 = Math.max(now(), arr || 0);
  var d = typeof parseDateIn === 'function' ? parseDateIn(v.replace(/\([^)]*\)/g, ''), b0) : null, r = d && parseRdd(d);
  if (r && !r.month) return r.t;
  var m = /(?:(\d{4})\s*[.\-\/년]\s*)?(\d{1,2})\s*월\s*(초|상순|중순|중|하순|말)?/.exec(v); if (!m) return null;
  var mo = +m[2], day = !m[3] || /초|상순/.test(m[3]) ? 1 : /중/.test(m[3]) ? 11 : 21; if (mo < 1 || mo > 12) return null;
  var wk = /(첫|둘|셋|넷|다섯|[1-5])\s*(?:째|번째)?\s*주/.exec(v.slice(m.index + m[0].length));   // 수주 128: "4월 둘째 주" = 8일쯤(예전엔 1일로 읽어 "≈ 4.1"이 떴음)
  if (wk && !m[3]) day = ({ '첫': 0, '둘': 1, '셋': 2, '넷': 3, '다섯': 4 }[wk[1]] != null ? { '첫': 0, '둘': 1, '셋': 2, '넷': 3, '다섯': 4 }[wk[1]] : +wk[1] - 1) * 7 + 1;
  var t0 = new Date(b0); t0.setHours(0, 0, 0, 0); var y = m[1] ? +m[1] : t0.getFullYear(), t = new Date(y, mo - 1, day).getTime();
  if (!m[1] && t < t0.getTime() - 90 * 864e5) t = new Date(y + 1, mo - 1, day).getTime();
  return t;
}
function sudDays(t) { var a = new Date(now()); a.setHours(0, 0, 0, 0); return Math.round((t - a.getTime()) / 864e5); }
function sudLate(l) {   // (확정 = 회신 받음이라 늘 null)   // 회신 대기(안 고른 것 포함)인데 시기가 2주 안 · 이미 지남 → 남은 날, 아니면 null
  if (sudRepV(l) === 'got' || l.suSt === 'done') return null;
  var t = sudWhenT(l.suWhen, sudArrT(l)); if (t == null) return null; var n = sudDays(t); return n <= 14 ? n : null;
}
function sudDn(n) { return n > 0 ? 'D-' + n : n === 0 ? 'D-day' : 'D+' + -n; }
function sudRepAtShow(v) { var r = /^\d{4}-\d{2}-\d{2}$/.test(v || '') && parseRdd(v); return r ? pohWd(r.t) : String(v || ''); }

/* 고객 회신 [대기 | 받음] = 판 Set-up 줄 · 상세일정 창 같은 자료 suRep(수주 117, 사용자 "그것도 여튼 회신이 필요한 사항인거야" · "거기 공간도 많으니까").
 * 보이는 글: 대기 = "대기 · D+n"(대기로 바꾼 날부터 지난 날, suRepWt), 받음 = "받음 · 받은 날"(창에 적은 날 suRepAt, 없으면 받음으로 바꾼 날 suRepGt). 대기 = 주황 글, 빨간 느낌표 없음 */
/* 수주 118(12/20 사용자 "내가 메일 보냈는지 체크하고 그 다음 회신 왔는지를 하는 게 맞겠다"): 한 칸 "메일 · 회신" 3단계.
 * ① 미발송(회색) → ② 발송(주황) → ③ 회신 받음(초록, 확정 일정 칸 열림). 옆 날짜 칸(보낸 날 suSentAt · 받은 날 suRepAt)은 직접 적음(수주 122: 자동 채움 · D+n 뺌).
 * 옛 자료: 'wait' = 발송, 보낸 날 = 대기로 바꾼 때(suRepWt). 옛 받음 날 = suRepAt 없으면 suRepGt. 칸은 더하기만 */
function sudRepV(l) { return l.suRep === 'got' ? 'got' : l.suRep === 'sent' || l.suRep === 'wait' ? 'sent' : ''; }
function sudDayT(v, ms) { var r = /^\d{4}-\d{2}-\d{2}$/.test(v || '') && parseRdd(v); return r ? r.t : ms ? +ms : null; }
function sudSentT(l) { return sudDayT(l.suSentAt); }   // 수주 122: 날짜는 직접 적은 것만(자동 채움 · 옛 대기/받음 고른 때 안 씀, 사용자 "날짜는 직접 적게. D+ 부분은 빼")
function sudMd(t) { return t == null ? '' : (new Date(t).getMonth() + 1) + '/' + new Date(t).getDate(); }
function sudGotT(l) { return sudDayT(l.suRepAt); }
function sudRepLab(l, v) { return v === 'sent' ? '발송완료(회신 대기중)' : v === 'got' ? '회신 받음' : v; }   // 수주 123: 사용자 "그냥 발송완료(회신 대기중) · 회신 받음 · 끝" = 날짜 · 확인 필요 글 없이 세 개만
function sudNn(v) { return /^\d+$/.test(String(v || '').trim()) ? ' nn' : ''; }   // 숫자만 적은 인원: 합계 "14명"의 숫자와 오른쪽 끝이 맞게 "명" 자리만큼 비움(검사 F378)
function sudRepSel(l, live, pre, lab) {
  var rep = sudRepV(l);
  return pohSel(l, 0, 'suRep', rep, SUD_REP.map(function (x) { return x[0]; }), '', 'sudrep nobang' + (rep ? ' ' + rep : ''), lab, 'sudSet', pre, live, false, function (v) { return sudRepLab(l, v); }).replace(/>확인 필요<\/option>/g, '>미발송</option>')
    .replace('<select', '<select title="고객사향 일정 컨펌 메일 발송: 미발송 → 발송완료(회신 대기중) → 회신 받음. 보낸 날 · 받은 날은 상세일정 창에서 (적고 싶을 때만)"');
}
/* 확정 일정(수주 117, 사용자 "이럴까?" → 회신 받으면 확정 날짜까지): 회신 = 받음이면 [시작] ~ [끝] 날짜 칸(판 · 창 같은 칸, suFix0 · suFix1 'YYYY-MM-DD').
 * 시작을 적으면 판 시기 칸 = 확정 날짜 + 초록 ✓ "확정"(출하 완료와 같은 모양). 옛 시기 글(suWhen, 예: 1월 초)은 지우지 않음(창에 "처음 시기"로, 금주 변경사항에 기록) */
function sudFixed(l) { return sudRepV(l) === 'got' && /^\d{4}-\d{2}-\d{2}$/.test(l.suFix0 || ''); }
function sudFixT(v) { var r = /^\d{4}-\d{2}-\d{2}$/.test(v || '') && parseRdd(v); return r ? r.t : null; }
/* 확정 일정에 연도 없이 쓴 날("1/5"): 끝 = 시작 뒤, 시작 = 도착(없으면 출하) 뒤 · 끝 앞(수주 190) */
function sudFixNear(l, f, v) {
  if (f === 'suFix1') return dayNear(v, sudFixT(l.suFix0) || sudArrT(l));
  return dayNear(v, sudArrT(l), sudFixT(l.suFix1));
}
function sudArrT(l) { var r = trkLoose(l.date || '') || trkLoose(l.pjEta || '') || trkLoose(l.pjShip || ''); return r ? r.t : 0; }
function sudFixTxt(l) {
  var a = sudFixT(l.suFix0), b = sudFixT(l.suFix1); if (a == null) return '';
  if (b == null || b === a) return pohWd(a);
  var A = new Date(a), B = new Date(b); return pohWd(a) + ' ~ ' + (A.getFullYear() === B.getFullYear() ? (B.getMonth() + 1) + '.' + B.getDate() + '(' + WD[B.getDay()] + ')' : pohWd(b));
}
function sudFixRev(l) { var a = sudFixT(l.suFix0), b = sudFixT(l.suFix1); return a != null && b != null && b < a; }   // 끝이 시작보다 앞(수주 193, 검사 F340): 초록 "확정" 대신 빨간 글, 판의 날짜 칸도 남겨 그 자리에서 고침
function sudFixDone(l) { return sudFixed(l) && /^\d{4}-\d{2}-\d{2}$/.test(l.suFix1 || '') && !sudFixRev(l); }   // 시작 · 끝 다 적음 = 판에선 확정 칸 숨김(시기 칸이 보여 줌)
function sudFixShow(l, board) { var rv = sudFixRev(l); return '<span class="sudfixed' + (rv ? ' rev' : '') + '"' + (board ? ' data-a="suOpen" data-id="' + l.id + '" role="button"' : '') + ' title="고객 회신으로 확정된 Set-up 일정' + (String(l.suWhen || '').trim() ? ' (처음 적은 시기: ' + esc(l.suWhen) + ')' : '') + (board ? ' · 누르면 상세일정에서 고침' : '') + '">' + (rv ? '<b class="sudrev">끝이 시작보다 앞</b>' : '<span class="podone"><i aria-hidden="true">✓</i>확정</span>') + esc(sudFixTxt(l)) + '</span>'; }
/* 수주 130(12/20 23:58 사용자 "기입하는 형식을 알려줘야지 예: 1/1"): 날짜를 직접 적는 칸(확정 일정 · 보낸 날 · 받은 날)은 빈 칸 흐린 글 = 적는 꼴(.fmtph). 드롭다운 목록 안 "예:"는 여전히 금지 */
function sudFixIn(l, live, pre, L) {
  if (sudRepV(l) !== 'got' || (pre === 'posu' && sudFixDone(l))) return '';
  var v = function (f) { var t = sudFixT(l[f]); return t != null ? pohWd(t) : String(l[f] || ''); };
  return '<span class="sudfix"><small>확정 일정</small>' + pohIn(l, 0, 'suFix0', v('suFix0'), '예: 1/1', 'sudfix0 nobang fmtph', L('확정 일정 시작'), 'sudSet', pre, live) + '<small>~</small>' + pohIn(l, 0, 'suFix1', v('suFix1'), '1/5', 'sudfix1 nobang fmtph', L('확정 일정 끝'), 'sudSet', pre, live) + '</span>';
}
/* ── 판 줄(55-pohead pohSetupHtml이 부름) ── */
function sudBoardPpl(l, lv, L) {
  if (!sudSimple(l)) { var t = sudTotal(l); return sudRoCell(l, t == null ? '' : t + '명', L('인원')); }
  return pohTa(l, 0, 'suPpl', String(sudCrew(l)[0].n || ''), '확인 필요', 'posup', L('인원'), 'pohSuSet', 'posu', lv);
}
function sudRoCell(l, v, lab) {   // 상세에서 모은 값 = 읽기만(누르면 창). 프레젠테이션에도 값으로 보이게 칸 모양
  return '<input class="pgi sudro nobang" readonly value="' + esc(v) + '" size="' + Math.max(2, String(v).replace(/[\u2e80-\uffff]/g, 'xx').length + 1) + '" data-a="suOpen" data-id="' + l.id + '" aria-label="' + esc(lab + ' (상세일정에서 고침)') + '" title="상세일정에서 고침 (누르면 열림)" tabindex="-1">';
}
function sudBoardLink(l) {
  var t = sudTotal(l), P = sudPlan(l).filter(function (x) { return String(x.t || '').trim(); }), late = sudLate(l), S = [];
  if (t != null) S.push(t + '명'); if (P.length) S.push('계획 ' + P.length + '개');
  return '<button type="button" class="posud" data-a="suOpen" data-id="' + l.id + '" title="지원 팀 · 출장 일정 · 출장 인원 · 현장 대응 계획">상세일정</button>' +   // 12/20 사용자 "설치 상세일정은 느낌표 없어도 돼" → 링크에 빨간 ! 안 붙임
    (S.length ? '<small class="posuds">' + esc(S.join(' · ')) + '</small>' : '');
}
ACT.suOpen = function (el, e) {
  if (e) e.stopPropagation(); var id = el.getAttribute('data-id'); if (!IX.cs[id]) return;
  if (ui.pop && ui.pop.type === 'sud' && ui.pop.id === id && !el.closest('.pop')) { closeFloat(); render(); return; }
  closeFloat(); var r = el.getBoundingClientRect(), z = window.ZM || 1, w = 640 * z, h = Math.min(winH() - 16, 680 * z);
  ui.menu = false; ui.pop = { type: 'sud', id: id, x: Math.max(8, Math.min(r.left, winW() - w - 8)), y: Math.max(8, Math.min(r.bottom + 4, winH() - h - 8)) }; render();
};

/* ── 창 ── */
function sudOwner(l) { return isLot(l) ? IX.cs[l.parent] : l; }
function sudLab(l) { var po = sudOwner(l); if (!po || po === l) return '단일'; return pohLotLab(l, lotsOfOrder(po).indexOf(l)); }
function sudPopHtml(p) {
  var l = IX.cs[p.id]; if (!l || l.del) { if (ui.pop === p) ui.pop = null; return ''; }   // 지워진 항차 = 창을 정말 닫음(되살리면 창이 저절로 다시 떴음, 검사 F429)
  var po = sudOwner(l), live = !l.closed && !(po && po.closed) && !(typeof presOn === 'function' && presOn()), lab = sudLab(l), pono = po ? String(po.pjPo || po.name || '').trim() : '';
  var L = function (n) { return lab + ' Set-up ' + n; };
  return '<div class="pop sudpop" role="dialog" aria-label="Set-up 상세일정"' + winAttr('sud', p.x, p.y) + '>' +
    '<div class="prch"><b>Set-up 상세일정<small>' + esc((po && po.pjPo ? 'P\u004f ' + String(po.pjPo).trim() + ' · ' : pono ? pono + ' · ' : '') + lab) + '</small></b><span class="winbs">' + winBtns('sud') + '<button type="button" class="prcx" data-a="prcClose" aria-label="닫기">' + ICO.x + '</button></span></div>' +
    '<div class="prcb poh sudet" data-sc="sud-' + l.id + '" data-id="' + l.id + '">' + (sudSec1(l, live, L) + sudSec2(l, live, L) + sudSec3(l, live, L)).replace(/>확인 필요<\/option>/g, '>선택</option>') + '</div>' +   // 창 안 = 느낌표 · "확인 필요" 없이(사용자 "상세일정은 느낌표 없어도 돼", 50-bang 이 .sudet 건너뜀)
  '</div>' + (p.menu ? bangPopHtml(p.menu) : '');
}
function sudHead(n, t, sub) { return '<h4 class="sudh"><b class="sudn">' + n + '</b>' + t + (sub ? '<small>' + sub + '</small>' : '') + '</h4>'; }
function sudSec1(l, live, L) {
  var rep = sudRepV(l), late = sudLate(l), t = sudWhenT(l.suWhen, sudArrT(l));
  var hint = t != null ? '<small class="sudhint">' + (/^\d/.test(String(l.suWhen || '').trim()) && !/월/.test(l.suWhen) ? '' : '≈ ' + pohWd(t) + ' · ') + sudDn(sudDays(t)) + '</small>' : '';
  var repSel = sudRepSel(l, live, 'sud', L('고객사향 일정 컨펌 메일 발송'));
  var h = '<section class="sudsec">' + sudHead(1, '출장 일정') + '<div class="sudkv">' +
    (sudFixed(l) ? '<div class="sudr1"><span class="sudk">Set-up 시기</span><span class="sudv">' + sudFixShow(l) + '<small class="sudhint">' + sudDn(sudDays(sudFixT(l.suFix0))) + '</small></span></div>' +
      '<div class="sudr1 sub"><span class="sudk"><i class="sudbr" aria-hidden="true"></i>처음 적은 시기</span><span class="sudv">' + pohTa(l, 0, 'suWhen', l.suWhen || '', '', 'sudwhen', L('처음 적은 시기'), 'sudSet', 'sud', live) + '</span></div>'
    : '<div class="sudr1"><span class="sudk">Set-up 시기</span><span class="sudv">' + pohTa(l, 0, 'suWhen', l.suWhen || '', '', 'sudwhen', L('시기'), 'sudSet', 'sud', live) + hint + '</span></div>') +
    '<div class="sudr1"><span class="sudk">고객사향 일정 컨펌 메일 발송</span><span class="sudv">' + repSel +
      (rep ? '<span class="sudfix"><small>보낸 날</small>' + pohIn(l, 0, 'suSentAt', sudRepAtShow(l.suSentAt), '예: 12/20', 'sudrepat nobang fmtph', L('메일 보낸 날짜'), 'sudSet', 'sud', live) + '</span>' : '') +
      (rep === 'got' ? '<span class="sudfix"><small>받은 날</small>' + pohIn(l, 0, 'suRepAt', sudRepAtShow(l.suRepAt), '예: 12/20', 'sudrepat nobang fmtph', L('회신 받은 날짜'), 'sudSet', 'sud', live) + '</span>' + sudFixIn(l, live, 'sud', L) : '') +
      (late != null ? '<span class="sudwarn" title="고객사 일정 회신이 아직 없는데 Set-up 시기가 2주 안이야">' + (rep ? '회신 대기' : '메일 미발송') + ' · Set-up ' + sudDn(late) + '</span>' : '') + '</span></div>';   // 회색 글만(빨간 느낌표 X, 사용자 "상세일정은 느낌표 없어도 돼")
  if (rep === 'got') h += '<div class="sudr1 sub"><span class="sudk"><i class="sudbr" aria-hidden="true"></i>항공권 · 호텔 예약</span><span class="sudv"><label class="pochk' + (l.suBook ? ' on' : '') + '"><input type="checkbox" class="pgchk" data-fk="sud-' + l.id + '-0-suBook" data-id="' + l.id + '" data-k="0" data-f="suBook" data-c="sudSet"' + (l.suBook ? ' checked' : '') + (live ? '' : ' disabled') + '>예약 끝</label></span></div>';
  return h + '</div></section>';
}
function sudSec2(l, live, L) {
  var C = sudCrew(l), G = sudGroups(C), T = pohSuTeams(), tot = sudTotal(l);
  var h = '<section class="sudsec">' + sudHead(2, '출장 인원') + '<div class="sudt sudcrew" role="table" aria-label="출장 인원">' +
    '<div class="sudr sudhd" role="row"><span>No.</span><span>팀</span><span>인원</span><span>이름 <small>(선택)</small></span><span></span></div>';
  G.forEach(function (g, gi) {
    var i = g.i, x = g.r, N = sudGN(g), fk = 'suc-' + l.id + '-' + i + '-t', LL = function (n) { return L((gi + 1) + '번 팀 ' + n); };
    var team = live && ui.pohOwn === fk ? pohTa(l, i, 't', x.t || '', '팀 이름', 'sudteam', LL('팀'), 'sudCrewSet', 'suc', live) : pohSel(l, i, 't', x.t || '', T, '', 'sudteam', LL('팀'), 'sudCrewSet', 'suc', live, true);
    var nIn = pohIn(l, i, 'n', x.n || '', N.anySub ? String(N.sum) : '', 'sudnum' + sudNn(x.n) + (N.anySub && N.typed == null ? ' nobang' : ''), LL('인원'), 'sudCrewSet', 'suc', live);
    var mis = N.anySub && N.typed != null && N.typed !== N.sum ? '<span class="sudmis" title="팀 인원(' + N.typed + ')과 세부 인원 합(' + N.sum + ')이 달라">세부 합 ' + N.sum + '</span>' : '';
    h += '<div class="sudgrp"><div class="sudr" role="row" data-k="' + i + '" data-pgr="sudc"><span class="sudno">' + (gi + 1) + '</span><span class="sudc">' + team + '</span><span class="sudc">' + nIn + mis + '</span>' +
      '<span class="sudc">' + pohTa(l, i, 'nm', x.nm || '', '', 'sudnm nobang', LL('이름'), 'sudCrewSet', 'suc', live) + '</span>' +
      sudActs(l, 'crew', i, live, true) + '</div>';
    g.subs.forEach(function (s, si) {
      var LS = function (n) { return L((gi + 1) + '-' + (si + 1) + ' 세부 ' + n); };
      h += '<div class="sudr sub" role="row" data-k="' + s.i + '" data-pgr="sudc"><span class="sudno">' + (gi + 1) + '-' + (si + 1) + '</span>' +
        '<span class="sudc"><i class="sudbr" aria-hidden="true"></i>' + pohIn(l, s.i, 't', s.r.t || '', '', 'sudsubt', LS('이름'), 'sudCrewSet', 'suc', live) + '</span>' +
        '<span class="sudc">' + pohIn(l, s.i, 'n', s.r.n || '', '', 'sudnum' + sudNn(s.r.n), LS('인원'), 'sudCrewSet', 'suc', live) + '</span><span class="sudc"></span>' + sudActs(l, 'crew', s.i, live, false) + '</div>';
    });
    h += '</div>';
  });
  if (live) h += '<div class="sudadd"><button type="button" class="sudab" data-a="sudAdd" data-id="' + l.id + '" data-g="crew">+ 팀 추가</button></div>';
  h += '<div class="sudr sudtot" role="row"><span></span><span class="sudtk">합계</span><span class="sudtv">' + (tot == null ? '—' : tot + '<i class="sudtu">명</i>') + '</span><span></span><span></span></div>';
  return h + '</div></section>';
}
function sudActs(l, g, i, live, top) {
  if (!live) return '<span class="sudact"></span>';
  return '<span class="sudact">' + (top ? '<button type="button" class="sudsb" data-a="sudSub" data-id="' + l.id + '" data-g="' + g + '" data-k="' + i + '" title="이 줄 밑에 하위 줄 더하기" tabindex="-1">+ ' + (g === 'crew' ? '세부' : '하위') + '</button>' : '') +
    '<button type="button" class="sudx" data-a="sudDel" data-id="' + l.id + '" data-g="' + g + '" data-k="' + i + '" title="' + (top ? '이 줄(딸린 하위 줄까지) 삭제하기' : '이 줄 삭제하기') + ' (Ctrl+Z로 되돌리기)" aria-label="삭제하기" tabindex="-1">' + ICO.x + '</button></span>';
}
function sudTpl() { var T = meta().suPlanTpl; return Array.isArray(T) && T.length ? T : SUD_DEF.map(function (t) { return { t: t }; }); }
function sudSec3(l, live, L) {
  var P = sudPlan(l), n = 0, sn = 0;
  var h = '<section class="sudsec">' + sudHead(3, '현장 대응 계획') + '<div class="sudt sudplan" role="table" aria-label="현장 대응 계획">';
  P.forEach(function (x, i) {
    var sub = !!x.lv && i > 0; if (sub) sn++; else { if (n) h += '</div>'; n++; sn = 0; h += '<div class="sudgrp">'; }
    var no = sub ? n + '-' + sn : String(n), LL = function (k) { return L('계획 ' + no + ' ' + k); };
    h += '<div class="sudr' + (sub ? ' sub' : '') + (x.ok ? ' ok' : '') + '" role="row" data-k="' + i + '" data-pgr="sudp"><span class="sudno">' + no + '</span>' +
      '<span class="sudc sudck">' + (sub ? '<i class="sudbr" aria-hidden="true"></i>' : '') + '<input type="checkbox" class="pgchk" data-fk="sup-' + l.id + '-' + i + '-ok" data-id="' + l.id + '" data-k="' + i + '" data-f="ok" data-c="sudPlanSet" aria-label="' + esc(LL('끝냄')) + '" title="끝내면 체크"' + (x.ok ? ' checked' : '') + (live ? '' : ' disabled') + '></span>' +
      '<span class="sudc">' + pohTa(l, i, 't', x.t || '', '할 일', 'sudpt', LL('내용'), 'sudPlanSet', 'sup', live) + '</span>' + sudActs(l, 'plan', i, live, !sub) + '</div>';
  });
  if (n) h += '</div>';
  if (!P.length) h += '<p class="sudz">아직 없어. 아래 "틀 깔기"로 기본 줄을 한 번에 넣거나 줄을 하나씩 더해.</p>';
  if (live) {
    var T = sudTpl();
    h += '<div class="sudadd"><button type="button" class="sudab" data-a="sudAdd" data-id="' + l.id + '" data-g="plan">+ 줄 추가</button>' +
      (P.length ? '<button type="button" class="sudab sudtb" data-a="sudTplSave" data-id="' + l.id + '" title="다음부터 \'틀 깔기\'로 이 목록이 들어감 (다른 항차 · P\u004f에도)">지금 목록을 틀로 저장</button>'
        : '<button type="button" class="sudab sudtb" data-a="sudTpl" data-id="' + l.id + '" title="' + esc(T.map(function (x, i) { return (x.lv ? '   └ ' : (i + 1) + '. ') + x.t; }).join('\n')) + '">틀 깔기 (' + T.length + '줄)</button>') + '</div>';
  }
  return h + '</div></section>';
}

/* ── 저장 ── 초점은 여기서 안 정함(정보 표와 같음): 다시 그릴 때 render 가 지금 있는 칸을 잇고, Enter · Tab 은 갈 칸을 미리 정해 둠.
 * 전엔 셋 다 '방금 고친 칸'으로 되돌려서, 고치고 곧바로 다른 칸을 누르면 이어 친 글이 앞 칸을 덮었음(수주 202, 검사 F459) */
CHG.sudSet = function (el) {
  var o = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), fk = el.getAttribute('data-fk'); if (!o || o.closed || !/^(suWhen|suRep|suRepAt|suSentAt|suBook|suFix0|suFix1)$/.test(f)) return false;
  var v = f === 'suBook' ? (el.checked ? '1' : '') : keepLine(el.value).trim();
  if (f === 'suRep' && v && !/^(sent|got)$/.test(v)) v = '';
  if ((f === 'suFix0' || f === 'suFix1') && v) { var dx = parseDateIn(sudFixNear(o, f, v.replace(/\([^)]*\)/g, '').trim()), now()); if (dx) v = dx; else { el.classList.add('bad'); toast('날짜로 못 읽었어 (1/5 · 2027.1.5 꼴로)'); return false; } }   // 확정 일정 = 앞으로 올 날
  if ((f === 'suRepAt' || f === 'suSentAt') && v) { var d = parseDateIn(v.replace(/\([^)]*\)/g, ''), now(), true); if (d) v = d; }   // 받은 날 = 지난 일(연도 규칙 past)
  if (String(o[f] || '') === v) { if (f === 'suRepAt' || f === 'suSentAt') el.value = sudRepAtShow(v); if ((f === 'suFix0' || f === 'suFix1') && v) { var tv = sudFixT(v); if (tv != null) el.value = pohWd(tv); } showSaved('[data-fk="' + fk + '"]', v); return false; }
  change(function () { if (v) o[f] = v; else delete o[f]; touch('cases', o); });   // 날짜는 자동으로 안 채움(수주 122)
  var sv = v; if ((f === 'suRepAt' || f === 'suSentAt') && v) sv = sudRepAtShow(v); if ((f === 'suFix0' || f === 'suFix1') && v) { var tv2 = sudFixT(v); if (tv2 != null) sv = pohWd(tv2); }   // 칸엔 보이는 모양(요일까지)
  showSaved('[data-fk="' + fk + '"]', sv); return true;
};
CHG.sudCrewSet = function (el) {
  var o = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), k = parseInt(el.getAttribute('data-k'), 10), fk = el.getAttribute('data-fk'); if (!o || o.closed || !/^(t|n|nm)$/.test(f) || isNaN(k)) return false;
  if (el.value === POH_OWN) { pohOwnOpen(fk); return false; }
  var v = keepLine(el.value).trim(), wasOwn = ui.pohOwn === fk && el.tagName !== 'SELECT'; if (wasOwn) { ui.pohOwn = ''; if (v) pohOwnRec('suTeam', v); }   // 직접 적은 팀 = 판의 지원 팀과 같은 기억 목록
  var C = sudCrewW(o); if (!C[k]) { if (wasOwn) render(); return false; }
  if (String(C[k][f] || '') === v) { if (wasOwn) render(); showSaved('[data-fk="' + fk + '"]', v); return false; }
  change(function () { C[k] = Object.assign({}, C[k]); if (v) C[k][f] = v; else delete C[k][f]; o.suCrew = C; touch('cases', o); });
  showSaved('[data-fk="' + fk + '"]', v); return true;
};
CHG.sudPlanSet = function (el) {
  var o = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), k = parseInt(el.getAttribute('data-k'), 10), fk = el.getAttribute('data-fk'), more = sudMore === fk; sudMore = ''; if (!o || o.closed || !/^(t|ok)$/.test(f) || isNaN(k)) return false;
  var P = sudPlan(o).map(function (x) { return Object.assign({}, x); }); if (!P[k]) return false;
  var v = f === 'ok' ? (el.checked ? '1' : '') : keepText(String(el.value || '')).trim();
  if (String(P[k][f] || '') === v) { showSaved('[data-fk="' + fk + '"]', v); return false; }
  change(function () { if (v) P[k][f] = v; else delete P[k][f]; if (more) { P.push(P[k].lv ? { t: '', lv: 1 } : { t: '' }); sudAuto = o.id; } o.suPlan = P; touch('cases', o); });
  showSaved('[data-fk="' + fk + '"]', v); return true;
};
/* 비어 있던 계획 맨 아랫줄에 쓰고 Enter · Tab = 저장하고 바로 밑에 같은 단계의 새 줄(규칙 "맨 아래 입력줄 Enter = 저장하고 그 자리 연달아"). 이미 글이 있던 줄을 고친 것이면 저장만.
 * 전엔 갈 칸이 없어 그 칸을 고른 채 남아서, 이어 친 글이 방금 쓴 줄을 덮었음(수주 202). 이렇게 생긴 줄은 비운 채 나가면 사라짐("+ 줄 추가"로 만든 줄은 그대로) */
var sudMore = '', sudAuto = '';
function sudMoreFk(el) {
  var o = IX.cs[el.getAttribute('data-id')], k = parseInt(el.getAttribute('data-k'), 10), P = o ? sudPlan(o) : [], v = keepText(el.value).trim(); sudMore = '';
  if (!o || o.closed || el.getAttribute('data-c') !== 'sudPlanSet' || el.getAttribute('data-f') !== 't' || k !== P.length - 1 || !v || String(P[k].t || '').trim()) return '';
  sudMore = el.getAttribute('data-fk'); return 'sup-' + o.id + '-' + (k + 1) + '-t';
}
function sudAutoDrop(id, end) {
  var o = IX.cs[id], P = o ? sudPlan(o) : [], k = P.length - 1, a = document.activeElement; if (sudAuto !== id || (!end && a && a.getAttribute && a.getAttribute('data-fk') === 'sup-' + id + '-' + k + '-t')) return;   // 다시 그려졌을 뿐 그 칸에 그대로
  sudAuto = ''; if (k < 0 || o.closed || String(P[k].t || '').trim() || P[k].ok) return;
  o.suPlan = P.slice(0, k); touch('cases', o); reindex(); persist(); if (!end) render();   // 새 되돌리기 걸음은 안 만듦(글을 쓴 걸음 하나로 되돌아감)
}
if (SJ && typeof document !== 'undefined') document.addEventListener('focusout', function (e) {
  var id = sudAuto, r = e.target && e.target.closest && e.target.closest('.sudet .sudplan .sudr'); if (!id || !r || e.target.getAttribute('data-id') !== id || document.hidden || !document.hasFocus()) return;   // 다른 앱 · 다른 창에 갔다 오는 것 = 나간 것이 아님
  if (ptrDown && ptrEl && r.contains(ptrEl)) { sudAuto = ''; return; }   // 그 줄의 체크 · 단추를 누르는 중 = 쓰는 줄
  setTimeout(function () { sudAutoDrop(id); }, 0);
});
if (SJ && typeof window !== 'undefined') window.addEventListener('pagehide', function () { if (sudAuto) sudAutoDrop(sudAuto, 1); });   // 커서를 둔 채 탭을 닫아도 빈 줄이 안 남게
function sudArr(o, g) { return g === 'crew' ? sudCrewW(o) : sudPlan(o).map(function (x) { return Object.assign({}, x); }); }
function sudPut(o, g, A) { if (g === 'crew') o.suCrew = A; else o.suPlan = A; touch('cases', o); }
function sudFocusNew(o, g, k) { ui.focus = (g === 'crew' ? 'suc-' : 'sup-') + o.id + '-' + k + '-t'; }
ACT.sudAdd = function (el, e) {
  if (e) e.stopPropagation(); var o = IX.cs[el.getAttribute('data-id')], g = el.getAttribute('data-g'); if (!o || o.closed) return;
  var A = sudArr(o, g), z = A[A.length - 1]; if (g === 'plan' && sudAuto === o.id && z && !String(z.t || '').trim() && !z.ok) A.pop();   // 저절로 생긴 빈 새 줄 = 그 줄을 씀(손가락은 누름과 click 이 한꺼번에 와서 그 줄이 아직 안 사라졌음, 수주 203, 검사 F461)
  if (g === 'plan') sudAuto = ''; A.push(g === 'crew' ? { t: '', n: '' } : { t: '' }); sudFocusNew(o, g, A.length - 1);
  change(function () { sudPut(o, g, A); }); sudEditFocus();
};
ACT.sudSub = function (el, e) {
  if (e) e.stopPropagation(); var o = IX.cs[el.getAttribute('data-id')], g = el.getAttribute('data-g'), k = parseInt(el.getAttribute('data-k'), 10); if (!o || o.closed) return;
  var A = sudArr(o, g); if (!A[k]) return; var at = k + 1; while (A[at] && A[at].lv) at++;
  A.splice(at, 0, g === 'crew' ? { t: '', n: '', lv: 1 } : { t: '', lv: 1 }); sudFocusNew(o, g, at);
  change(function () { sudPut(o, g, A); }); sudEditFocus();
};
ACT.sudDel = function (el, e) {
  if (e) e.stopPropagation(); var o = IX.cs[el.getAttribute('data-id')], g = el.getAttribute('data-g'), k = parseInt(el.getAttribute('data-k'), 10); if (!o || o.closed) return;
  var A = sudArr(o, g); if (!A[k]) return; var n = 1; if (!A[k].lv) while (A[k + n] && A[k + n].lv) n++;
  A.splice(k, n); if (A[0] && A[0].lv) delete A[0].lv;
  change(function () { sudPut(o, g, A); }, '삭제했어' + (n > 1 ? ' (하위 ' + (n - 1) + '줄 포함)' : '') + ' (Ctrl+Z로 되돌리기)');
};
function sudEditFocus() { setTimeout(function () { var q = ui.focus && document.querySelector('[data-fk="' + ui.focus + '"]'); if (q && document.activeElement !== q) { try { q.focus(); } catch (x) {} } if (q && typeof pohEdit === 'function') pohEdit(q); }, 0); }
ACT.sudTpl = function (el, e) {
  if (e) e.stopPropagation(); var o = IX.cs[el.getAttribute('data-id')]; if (!o || o.closed) return;
  var T = sudTpl().map(function (x) { var y = { t: String(x.t || '') }; if (x.lv) y.lv = 1; return y; });
  change(function () { o.suPlan = sudPlan(o).map(function (x) { return Object.assign({}, x); }).concat(T); touch('cases', o); }, '틀을 깔았어: ' + T.length + '줄 (Ctrl+Z로 되돌리기)');
};
ACT.sudTplSave = function (el, e) {
  if (e) e.stopPropagation(); var o = IX.cs[el.getAttribute('data-id')]; if (!o) return;
  var T = sudPlan(o).filter(function (x) { return String(x.t || '').trim(); }).map(function (x) { var y = { t: String(x.t).trim() }; if (x.lv) y.lv = 1; return y; }); if (!T.length) { toast('적힌 줄이 없어'); return; }
  change(function () { var m = meta(); m.suPlanTpl = T; touch('meta', m); }, '틀로 저장했어: ' + T.length + '줄 (다음부터 "틀 깔기"로 이 목록)');
};

/* 수주 118: "Set-up 안내 복사"(메일 글 복사) 전부 뺌 — 12/20 사용자 "안내 복사 이거 전체에서 다 빼. 아무것도 필요 없어" */
/* 판 Set-up 줄 우클릭 = 상세일정 열기 (빈 칸 우클릭 = 느낌표 메뉴가 먼저) */
if (SJ && typeof document !== 'undefined') document.addEventListener('contextmenu', function (e) {
  var r = e.target && e.target.closest && e.target.closest('.poh .posur[data-id]'); if (!r || ui.modal || ui.linkFrom || e.defaultPrevented) return;
  var t = e.target; if ((t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') && t.selectionStart !== t.selectionEnd && !t.readOnly) return;   // 글을 골라 둔 칸 = 브라우저 메뉴(복사)
  var o = IX.cs[r.getAttribute('data-id')]; if (!o || o.del) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var z = window.ZM || 1; ui.menu = false; ui.pop = { type: 'sudctx', id: o.id, x: Math.max(8, Math.min(e.clientX, winW() - 220 * z)), y: Math.max(8, Math.min(e.clientY, winH() - 100 * z)) }; render();
}, true);
function sudCtxHtml(p) {
  var o = IX.cs[p.id]; if (!o) return '';
  return '<div class="pop blkpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph tx">' + esc(sudLab(o)) + ' Set-up</div>' +
    '<button type="button" data-a="suOpen" data-id="' + o.id + '">상세일정 열기</button></div>';
}
/* 창 안 빈 칸 우클릭 = 느낌표 메뉴를 창 위에 따로(창은 그대로). 다른 데를 누르면 그 메뉴만 닫힘 */
if (typeof document !== 'undefined') document.addEventListener('click', function (e) {
  if (!ui.pop || ui.pop.type !== 'sud' || !ui.pop.menu || (e.target.closest && e.target.closest('.bangpop'))) return;
  delete ui.pop.menu; if (!(e.target.closest && e.target.closest('[data-a]'))) render();
}, true);

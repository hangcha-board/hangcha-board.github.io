/* ───────── P\u004f 머리 (사용자 12/19 손그림 세 장 + 말: "PO 정보가 이렇게 깔끔하게 뜨게") — 신규 수주 관리표 P\u004f 줄 맨 위 ─────────
 * 맨 위 한 줄: (이름) · P\u004f No. · 날짜(요일) · 제품 [장비 | 파츠] › [칠러 | 스크러버] · (P\u004f 종류 · 급함 · 펼치기)
 * 왼쪽: [End-user | Agent] 고객 상자(+ 고객 담당자) / 현장 상자(지역 · Fab) / Main Tool 정보 표(장비명 · Process · 공정, + 장비)
 * 오른쪽: 모델 표(모델 · Qty + 사양: 왼쪽 묶음 = 모델 × 판매 수량 · 칠러 채널 수 / 스크러버 인렛 수 → 오른쪽 묶음 = 물리는 Main Tool. Main Tool 쪽엔 인렛 말을 안 씀)
 *   → 몇 항차? [n] 항차 → 항차 줄(묶음 선) = 항차 · 모델 · Qty · 출하일 · 희망 도착일 · 도착지 · 도착 예정 · 70% · 30% 승인 · 대금
 *   날짜 = 요일까지 자동(2027.3.15(월)). 출하일은 월 · 화만(사용자 12/19) → 아니면 그 줄 밑 빨간 경고. 도착지가 대마다 다르면 항차 안에서 나눔(#1 → 도착지), 원하면 다른 항차로 떼기.
 *   맨 아래 경고: 빨강 = 모델별 항차 합 ≠ P\u004f 대수 · 항차 모델이 P\u004f에 없음, 노랑 = 출하 순서가 항차 순서와 뒤집힘
 * 자료(더하기만): P\u004f c.pjMods [{m, q, in, ch, u, x}] · c.pjFab · c.pjTools [{t, p, s}] · c.pjCuT('end'|'agent') · c.pjEndU · c.pjEuSame(End-user = 고객사와 동일, 12/20) · c.pjAgent(고객사), 항차 l.dest(도착지), 사양 이름 meta().pohLab.
 *   항차가 없는 P\u004f = 자기 자신이 1차 한 줄. 모델을 고치면 c.model(이름 + 이름) · c.qty(합)도 같이. 항차가 있으면 c.pjMods(없으면 항차에서 모아 보여 줌).
 *   Main Tool 표를 고치면 c.pjTool · c.pjProc도 같이(펼친 카드 · 보고 그대로). 예전 칸(Product · Main Tool · Process · Qty. · Ship Date · Place · 담당자 · P\u004f No. · 날짜)은 여기로 옮김 */
var POH_SHIPW = '매주 수·목만 선적 가능 (공휴일?)';
var POH_LAB0 = { 'in': 'No. of Inlet', ch: 'No. of Channel', u: '모르겠다 수', x: '특이사양' };   // 12/19 밤 사용자 "이거 뭐냐고 기타" → 특이사양
function pohLab(k) { var L = meta().pohLab || {}; return L[k] || POH_LAB0[k] || k; }
function pohSpecKeys(kind) { return kind === 'chi' ? ['ch'] : kind === 'scr' ? ['in'] : []; }   // 모델 줄 왼쪽 묶음 사양 = 칠러 채널 수 · 스크러버 인렛 수(사용자 12/19 밤 "GST 스크러버 모델명 · 판매 수량 · 인렛 수 하나의 테두리")
var POH_SPLAB = { ch: '채널 수', 'in': '인렛 수' };
function pohToolOf(c, t) { t = String(t || '').trim(); return t ? pohTools(c).filter(function (y) { return String(y.t || '').trim() === t; })[0] || null : null; }
/* 모델 줄 사양 값 = 모델(항차 pjCh · pjInlet와 같은 자료) → 없으면 물린 Main Tool 카드에 예전에 적은 값 → 스크러버는 처음 4 */
function pohModSpecV(c, x, k) {
  var v = String(x[k] || ''); if (!v && typeof specVal === 'function') v = specVal(x, k); if (!v) { var T = pohToolOf(c, x.mt); if (T) v = String(k === 'ch' ? T.ch || '' : T.inl != null ? T.inl : ''); }
  return v || (k === 'in' ? POH_INL0 : '');
}
function pohSplit(v) { return String(v || '').split(/\s*(?:·|,|\n)\s*/).map(function (s) { return s.trim(); }).filter(Boolean); }
function pohUniq(a) { var o = []; a.forEach(function (x) { if (x && o.indexOf(x) < 0) o.push(x); }); return o; }
function pohKey(m) { return String(m || '').toUpperCase().replace(/[^0-9A-Z가-힣]/g, ''); }
function pohLots(c) { return isLot(c) ? [] : lotsOfOrder(c); }
function pohLotLab(l, i) { var p = l && isLot(l) && IX.cs[l.parent]; return p && lotsOfOrder(p).length > 1 ? (i + 1) + '\ud56d\ucc28' : '단일'; }   // \ud56d\ucc28가 하나뿐이면 "단일" + 작은 테(사용자 12/19 "그냥 단일만 적자, 약간 테두리 하나 해주고")   // 순서대로 번호(이름에 같은 "1차"가 둘이어도 1\ud56d\ucc28 · 2\ud56d\ucc28, 머리 "몇 \ud56d\ucc28" 수와 같음)   // "1\ud56d\ucc28 2\ud56d\ucc28"(12/19 밤 사용자 "이것도 \ud56d\ucc28로 바꿔")
function pohLotAuto(i, model) { return lotNo(i) + (model ? ' ' + model : ''); }   // 대수는 목록 오른쪽 숫자로 (12/19 밤 사용자: 오른쪽에 대수 있으니 지워)
function pohLotWasAuto(nm, k, o) { return nm === pohLotAuto(k, o.model) || nm === pohLotAuto(k, o.model) + (o.qty ? ' ' + o.qty + '대' : ''); }
/* 왼쪽 목록 이름(12/19 밤 사용자 "상위는 P\u004f No., 그 밑에는 1\ud56d\ucc28 2\ud56d\ucc28 3\ud56d\ucc28"): 보이는 글만, 저장 이름은 그대로(두 번 눌러 고치면 원래 이름) */
function sjRailLot(c) { var p = parentOf(c); return pohLotLab(c, p ? lotsOfOrder(p).indexOf(c) : 0); }
function pohLotTag(t) { return t === '단일' ? ' one' : ''; }   // "단일" = 작은 테 딱지   // 왼쪽 목록 항차 줄 앞 작은 회색 "1항차"(가지 선 바로 뒤, 사용자 12/19 밤 그림)
function sjPoNum(c) { return String(c.pjPo || '').trim().replace(/^p\.?\s*o(?![a-z가-힣])\.?\s*(?:no(?![a-z가-힣])\.?)?\s*[:#.]?\s*/i, ''); }   // 적은 P\u004f 번호(앞에 "P\u004f" · "P\u004f No."를 붙여 적었으면 뺌). 12/20 사용자 "왜 잘리는데 글씨": "Power Supply"의 Po를 떼던 것 → 뒤에 글자가 이어지면 안 뗌
function sjRailPo(c) {   // 왼쪽 목록 P\u004f 줄 = [제품 딱지] 번호, 그 밑 연한 작은 글 "모델(n대) · 모델(n대) → 도착(도시)" (길면 줄바꿈)
  /* 수주 112: 사용자 "PO 번호 밑으로 · 조금 작은 글씨로 모델명 · (모델)(2대) -> (고객사)(도시)" → 번호 밑 줄.
   * 수주 114(12/20 사용자 "너무 지저분하고 너무 글씨가 많은데"): "P\u004f No." 이름표 뺌(번호만, 빈 번호 "확인 필요"는 그대로) · 밑 줄 = 한 줄 · 한 단계 연한 회색 ·
   * 도착 = 최종 받는 곳만(3자 무역 중간 단계 뺌), 업체 이름과 같으면(대소문자 무시) 도시만 */
  var n = sjPoNum(c), A = String(c.pjAgent || '').trim(), E = pjEuName(c), city = String(c.pjPlace || '').trim(), lots = [];
  try { lots = lotsOfOrder(c) || []; } catch (e) { lots = []; }
  /* 수주 119(12/20 사용자 "이건 뭐야 어디로 파는지 왜 안 적어"): 항차 있는 PO도 번호 밑에 도착만 "→ 도착(도시)"(모델은 항차 줄에). 항차마다 도착이 다르면 PO 밑 대신 항차 줄 끝(sjRailLotDest). 비면 "→ 도착지 확인 필요" */
  var dest = sjRailDestOf(c, city) || '도착지 확인 필요', split = lots.length > 1 && sjRailLotSplit(c, lots);
  /* 수주 124(12/20 사용자 "이것도 그냥 적으라고 어떤 걸 보내는지" · "(모델)(2대) 이런 식으로"): 항차가 있어도 P\u004f 모델 줄 전체 = "모델(n대)". 항차마다 도착이 다르면 모델만(도착은 항차 줄 끝) */
  var M = []; try { M = pohMods(c, lots).filter(function (x) { return String(x.m || '').trim() || String(x.q || '').trim(); }); } catch (e) { M = []; }
  var ms = M.map(function (x) { var m = String(x.m || '').trim() || '모델 ?', q = qtyBare(x.q); return m + (q ? '(' + q + '대)' : ''); }).join(' · ');
  var s = split ? ms : ms + (ms ? ' → ' : '→ ') + dest;
  var seg = function (t) { return '<span class="rlsg">' + esc(t) + '</span>'; };   // 좁은 목록 = 덩어리(모델 하나 · 도착) 사이에서만 줄바꿈("도착/지"처럼 낱말 중간에서 안 꺾임)
  var sub = s ? '<span class="rlmd" title="' + esc(s) + '">' + M.map(function (x, k) { var m = String(x.m || '').trim() || '모델 ?', q = qtyBare(x.q); return seg(m + (q ? '(' + q + '대)' : '') + (k < M.length - 1 ? ' ·' : '')); }).join(' ') + (split ? '' : (ms ? ' ' : '') + seg('→ ' + dest)) + '</span>' : '';
  var nm = String(c.name || '').trim();
  var top = rfqIs(c) ? '<span class="rlrfq" title="견적 요청(RFQ) 단계 · P\u004f 전">RFQ</span>' + (nm ? '<span class="tx" title="' + esc(nm) + '">' + esc(nm) + '</span>' : '<span class="tx need' + (bangIsOff(c, 'apf-name') ? ' nb' : ' bang') + '" title="RFQ 이름을 아직 안 적음 (카드 머리 줄의 이름 칸)">확인 필요</span>') : (n ? '<span class="tx" title="P\u004f No. ' + esc(n) + '">' + esc(n) + '</span>' : '<span class="tx need' + (bangIsOff(c, 'apf-pjPo') ? ' nb' : ' bang') + '">확인 필요</span>') + rfqRailHtml(c);
  return sjRailKinds(c) + (sub ? '<span class="rlpo"><span class="rlpo1">' + top + '</span><span class="rlmods">' + sub + '</span></span>' : top);
}
function sjRailDestOf(c, city) {   // 최종 받는 곳(3자 무역 중간 뺌) + (도시). 업체 이름과 같으면 도시만
  var A = String(c.pjAgent || '').trim(), E = pjEuName(c), co = IX.company && IX.company[c.companyId], cn = co ? String(co.name || '').trim().toLowerCase() : '', who = E || A;
  if (who && who.toLowerCase() === cn) who = '';
  return who ? who + (city ? '(' + city + ')' : '') : city;
}
function sjRailLotCity(l, po) { return String(l.pjPlace || '').trim() || String(po.pjPlace || '').trim(); }   // 항차에 따로 적힌 도시가 있으면 그것(지금 화면은 PO Deliver to 하나)
function sjRailLotSplit(po, lots) { var S = {}; lots.forEach(function (l) { S[sjRailLotCity(l, po).toLowerCase()] = 1; }); return Object.keys(S).length > 1; }
function sjRailLotDest(l) {   // 항차 줄 끝 "→ 도시" = 같은 PO 항차끼리 도착이 다를 때만
  var po = IX.cs[l.parent]; if (!po || !isLot(l)) return ''; var lots = []; try { lots = lotsOfOrder(po) || []; } catch (e) { lots = []; }
  if (lots.length < 2 || !sjRailLotSplit(po, lots)) return '';
  var d = sjRailDestOf(po, sjRailLotCity(l, po)) || '도착지 확인 필요'; return '<span class="rldst" title="' + esc('→ ' + d) + '">→ ' + esc(d) + '</span>';
}
/* 목록 P\u004f 줄 두 번 눌러 고치기 = P\u004f 번호(머리 P\u004f No. 칸과 같은 자료, 이름도 따라감). 비우면 번호만 지움 */
function sjPoRailSet(el) {
  var c = IX.cs[el.getAttribute('data-id')]; ui.railEdit = null; if (!c || isLot(c)) { render(); return; }
  if (rfqIs(c)) {   // RFQ 단계 = 번호가 아직 없고 이름으로 부름 → 줄에 보이는 이름을 고침(검사 F162: 빈 PO No. 칸이 열리고 이름이 "P\u004f …"로 바뀌었음)
    var rn = keepLine(el.value).trim(); if (!rn && dropNewCase(c)) return; if (ui.newCase === c.id) ui.newCase = '';
    if (!rn || rn === c.name) { render(); return; }
    change(function () { c.name = rn; touch('cases', c); }); return;
  }
  var v = keepLine(el.value).replace(/^p\.?\s*o(?![a-z가-힣])\.?\s*(?:no(?![a-z가-힣])\.?)?\s*[:#.]?\s*/i, '');
  if (!v && dropNewCase(c)) return;
  if (ui.newCase === c.id) ui.newCase = '';
  if (v === sjPoNum(c)) { render(); return; }
  change(function () {
    c.pjPo = v; if (c.pjDq && c.pjDq.pjPo) { c.pjDq = Object.assign({}, c.pjDq); delete c.pjDq.pjPo; }
    if (v && (/^P\u004f \S+$/.test(c.name || '') ? c.name !== 'P\u004f ' + v : String(c.name || '').indexOf(v) < 0)) { pjNmKeep(c); c.name = 'P\u004f ' + v; }   // 머리 칸(apSet)과 같은 규칙
    touch('cases', c);
  });
}
function sjRailName(c) {
  if (isLot(c)) { var m = String(c.model || '').trim() || String(c.name || '').replace(/^\s*\d+\s*차\s*/, '').replace(/\s*\d+(?:\.\d+)?대$/, ''), q = qtyBare(c.qty); return m + (q ? '(' + q + '대)' : ''); }   // 모델(대수) = 사용자 12/19 밤 "CHI 다음에 M-10(4대)"
  var po = String(c.pjPo || '').trim(); return po ? 'P\u004f ' + po : c.name || '';
}
/* 왼쪽 목록 P\u004f 줄 맨 앞 CHI/SCR 딱지(12/19 밤 사용자 "이건 왜 칠러 스크러버 안 뜨냐?" → "\ud56d\ucc28가 아니라 P\u004f에 뜨게"). \ud56d\ucc28 종류가 섞였으면 둘 다, \ud56d\ucc28 줄엔 딱지 없음 */
function sjRailKinds(c) {
  var L = lotsOfOrder(c), K = pohUniq((L.length ? L : [c]).map(function (l) { return l.pjKind || ''; }));
  if (!K.length && c.pjKind) K = [c.pjKind];
  return K.map(function (k) { var o = PJ_KIND.filter(function (x) { return x[0] === k; })[0]; return o ? '<span class="pjktag k-' + o[0] + '" title="' + o[1] + '">' + o[2] + '</span>' : ''; }).join('');
}
function pohWd(t) { return fmtYMD(t) + '(' + WD[new Date(t).getDay()] + ')'; }
function pohRO(live) { return live ? '' : ' readonly'; }
function pohChk(c, f) {
  var q = c.pjDq && c.pjDq[f]; if (!q) return '';
  return '<button type="button" class="trkb chk" data-a="trkOk" data-id="' + c.id + '" data-f="' + f + '" title="' + esc((typeof q === 'string' ? q : '확인이 필요한 값') + ' · 누르면 확인함') + '">확인</button>';
}
function pohDqOff(c, f) { if (c.pjDq && c.pjDq[f]) { c.pjDq = Object.assign({}, c.pjDq); delete c.pjDq[f]; } }

/* ── 모델 줄 ── */
/* 스크러버 No. of Inlet · No. of Channel = 펼친 카드 사양 트리와 같은 자료(pjInlet · pjCh). 모델마다 그 모델 항차들(항차 없으면 PO 하나)에서 읽고 쓴다 */
var POH_SPECF = { 'in': 'pjInlet', ch: 'pjCh' };
function pohSpecSrc(c, lots, M, i) { return lots.length ? lots.filter(function (l) { return pohKey(l.model) === pohKey(M[i].m); }) : M.length === 1 ? [c] : []; }
function pohMods(c, lots) {
  var M = pohMods0(c, lots); plmFold(c, lots, M);   // 옛 항차 PLM Code도 모델 줄 것으로 읽음(수주 164)
  pohChRead(c, lots, M);
  return M;
}
/* 채널 · 인렛 수 읽기. 모델 줄에 적힌 값(빈 값으로 적힌 것도)이 주인: 항차는 이름으로만 묶여서, 이름을 잘못 적었다 바로잡거나 두 이름을 맞바꾸면 옆 모델 것이 섞였음(검사 F156 · F187 · F188).
 * 177 까지는 항차 값을 화면에 보여 줬고, 모델 줄에는 틀린 값이 숨어 있을 수 있음(검사 F227: 178 이 그 값을 꺼내 멀쩡하던 채널 수가 바뀌어 보였음)
 *   → 180 이 아직 안 적은 P/O(c.pjMv 없음)는 177 이 보여 주던 대로 항차 값으로 읽음. 178 뒤에 그 줄을 직접 고친 기록이 있으면 모델 줄 그대로.
 *   → 무엇이든 그 P/O 를 적는 순간(pohModsPut · pohChKeep) 보이던 값 그대로 모델 줄에 적고 pjMv 를 표시 = 그 뒤로는 모델 줄이 주인 */
var POH_T178 = Date.UTC(2026, 11, 23, 0, 15);
function pohChRead(c, lots, M) {
  var has = M.map(function (x) { return { 'in': 'in' in x, ch: 'ch' in x }; }), old = Array.isArray(c.pjMods) && !c.pjMv;
  M.forEach(function (x, i) { Object.keys(POH_SPECF).forEach(function (k) {
    if (has[i][k] && !old || !has[i][k] && M.some(function (y, j) { return j !== i && has[j][k] && pohKey(y.m) === pohKey(x.m); })) return;
    var v = ''; pohSpecSrc(c, lots, M, i).forEach(function (l) { if (!v && l[POH_SPECF[k]]) v = String(l[POH_SPECF[k]]); }); if (!v || v === String(x[k] || '')) return;
    if (has[i][k] && (x[k] && M.some(function (y, j) { return j !== i && pohKey(y.m) === pohKey(x.m); }) || pohChMine(c, lots, i, k))) return;
    x[k] = v;
  }); });
}
function pohChMine(c, lots, i, k) {   // 178 ~ 179 에서 이 줄의 채널 · 인렛 수나 모델 이름을 직접 고쳤나(금주 변경사항 기록)
  var ids = {}, row = 'pjMods.' + i + '.' + k; lots.forEach(function (l) { ids[l.id] = 1; });
  return doc.meta.some(function (w) { return w && !w.del && typeof w.id === 'string' && w.id.indexOf('wk:') === 0 && w.at >= POH_T178 && (w.r === c.id ? w.p === row || /^pjMods\.\d+\.m$/.test(w.p || '') : ids[w.r] && /^(model|pjCh|pjInlet)$/.test(w.p || '')); });
}
/* 항차 모델 · 채널 수만 고칠 때(모델 줄은 안 적히는 일)도 그 P/O 모델 줄은 고치기 전에 보이던 값으로 남김. change() 가 앞(pohChHold) · 뒤(pohChKeep)에 부름 */
function pohChSig(lots) { return lots.map(function (l) { return [l.id, l.model, l.pjCh, l.pjInlet].join('|'); }).join('\n'); }
function pohChHold() {
  if (!SJ) return []; var R = [];
  doc.cases.forEach(function (c) { if (c.del || c.pjMv || isLot(c) || !Array.isArray(c.pjMods)) return; var lots = pohLots(c); if (lots.length) R.push({ id: c.id, sig: pohChSig(lots), M: pohMods(c, lots) }); });
  return R;
}
function pohChKeep(R) {
  R.forEach(function (h) {
    var c = IX.cs[h.id]; if (!c || c.del || c.pjMv || !Array.isArray(c.pjMods) || c.pjMods.length !== h.M.length || pohChSig(pohLots(c)) === h.sig) return;
    c.pjMods = c.pjMods.map(function (x, i) { var o = Object.assign({}, x); Object.keys(POH_SPECF).forEach(function (k) { o[k] = String(h.M[i][k] || ''); }); return o; }); c.pjMv = 1; touch('cases', c);
  });
}
/* 마지막 항차가 빠져도(삭제하기 · 항차 수 줄이기 · 다른 P/O 로 옮기기) ① 기본의 모델명 · 판매 수량 · 채널 수 · 제품은 보이던 그대로 P/O 에 남김. 지운 것은 항차뿐(수주 186, 검사 F265).
 * change() 가 앞(pohLotHold) · 뒤(pohLotKeep)에 부름 */
function pohLotHold() {
  if (!SJ) return []; var by = {};
  doc.cases.forEach(function (l) { if (!l.del && l.parent && isLot(l)) (by[l.parent] = by[l.parent] || []).push(l); });
  return Object.keys(by).map(function (id) { var c = IX.cs[id]; if (!c || c.del || isLot(c)) return null; var L = pohLots(c); return L.length ? { id: id, M: pohMods(c, L), kind: pohKindCur(c, L) } : null; }).filter(Boolean);
}
function pohLotKeep(R) {
  R.forEach(function (h) {
    var c = IX.cs[h.id]; if (!c || c.del || isLot(c) || pohLots(c).length) return;
    if (h.M.some(function (x) { return x.m || x.q; })) pohModsPut(c, [], h.M);
    if (h.kind && h.kind !== 'mix') c.pjKind = h.kind;
    touch('cases', c);
  });
}
function pohMods0(c, lots) {
  var P = Array.isArray(c.pjMods) ? c.pjMods : null, cp = function (x) { return Object.assign({ m: '', q: '' }, x); };
  if (lots.length) {
    if (P && P.length) return P.map(cp);
    var M = [], by = {};
    lots.forEach(function (l) {
      var m = String(l.model || '').trim(), k = pohKey(m), q = qtyBare(l.qty); if (!m) return;
      if (!by[k]) { by[k] = { m: m, n: 0, ok: true, auto: 1 }; M.push(by[k]); }
      if (/^\d+$/.test(q)) by[k].n += +q; else by[k].ok = false;
    });
    if (!M.length && SJ) return [{ m: '', q: '', auto: 1 }];   // 모델을 적기 전에 항차부터 늘려도 빈 모델 줄 하나는 그대로(수주 199, 검사 F417: 줄이 통째로 사라져 모델명을 적을 칸이 없었음)
    return M.map(function (x) { return { m: x.m, q: x.ok && x.n ? String(x.n) : '', auto: 1 }; });
  }
  if (P && P.length > 1) return P.map(cp);
  /* 모델 줄(pjMods)이 주인. 항차가 있는 동안 고친 이름 · 수량은 여기에만 있음 → 항차를 다 지운 뒤 c.model · c.qty 를 읽으면 옛 값이나 빈 칸이 됐음(수주 186, 검사 F265) */
  var p0 = P && P[0] || {};
  return [Object.assign({}, p0, { m: String(p0.m || c.model || '').trim(), q: qtyBare(p0.q || c.qty) })];
}
function pohModsPut(c, lots, M) {
  M = M.map(function (x) { var o = Object.assign({}, x); delete o.auto; o.m = keepLine(o.m || '').trim(); o.q = qtyBare(o.q || ''); if (lots.length || M.length > 1) Object.keys(POH_SPECF).forEach(function (k) { if (!(k in o)) o[k] = ''; }); return o; });   // 안 적은 채널 · 인렛 수도 '빈 값'으로 적어 둠 = 다음에 항차 것을 끌어오지 않게
  c.pjMods = M; c.pjMv = 1;   // pjMv = 모델 줄이 채널 · 인렛 수의 주인(pohChRead)
  if (!lots.length) {
    c.model = pohUniq(M.map(function (x) { return x.m; })).join(' + ');
    if (M.length === 1) c.qty = M[0].q;
    else if (M.every(function (x) { return !x.q || /^\d+$/.test(x.q); })) { var s = 0; M.forEach(function (x) { s += +x.q || 0; }); c.qty = s ? String(s) : ''; }
  }
  pohDqOff(c, 'pjMods');
}
function pohTotal(M) {
  var n = 0, any = false, ap = false;
  M.forEach(function (x) { var q = qtyBare(x.q); if (!q) return; if (/^\d+$/.test(q)) { n += +q; any = true; } else { ap = true; var k = qtyNum(q); if (k != null) { n += k; any = true; } } });
  return any ? (ap ? '약 ' : '') + n + '대' : '';
}
/* 항차 카드의 사양 칸(No. of Channel · Inlet)을 고치면 그 모델 줄도 같은 값으로(모델 줄이 주인이라) */
function pohSpecFromLot(l, f, v) {
  var k = f === 'pjCh' ? 'ch' : f === 'pjInlet' ? 'in' : '', c = k && isLot(l) && IX.cs[l.parent]; if (!c || !Array.isArray(c.pjMods)) return;
  if (!c.pjMv) { var L0 = pohLots(c); pohModsPut(c, L0, pohMods(c, L0)); }
  var H = c.pjMods.filter(function (x) { return pohKey(x.m) === pohKey(l.model); }); if (H.length !== 1 || !(k in H[0])) return;
  c.pjMods = c.pjMods.map(function (x) { if (x !== H[0]) return x; var o = Object.assign({}, x); o[k] = v; return o; }); touch('cases', c);
}
/* 제품 구분: 항차가 있으면 항차 것(모두 같으면 그 값), 고르면 P\u004f와 항차 모두 */
function pohKindCur(c, lots) {
  if (!lots.length) return c.pjKind || '';
  var K = pohUniq(lots.map(function (l) { return l.pjKind || ''; }));
  return K.length === 1 ? K[0] : K.length ? 'mix' : c.pjKind || '';
}
/* 고르는 칸 = 드롭다운(사용자 12/19 밤 "가로로 나오는 게 싫어, 하나 고르면 다른 건 없어지고 다시 누르면 드롭다운"): 고른 값 하나만 보이고 누르면 세로 목록.
 * 안 골랐으면 잘 보이는 색 "확인 필요"(목록 안엔 없음). noEmpty = 늘 값 하나(동일 | 상이). 저장 = CHG.pohPick */
function pohPick(o, f, v, opts, lab, live, noEmpty) {
  return '<select class="pgi pgsel pohpk' + (v || noEmpty ? '' : ' need') + '" data-fk="pohp-' + o.id + '-' + f + '" data-id="' + o.id + '" data-f="' + f + '" data-c="pohPick" aria-label="' + esc(lab) + '" title="' + esc(lab + ' 고르기') + '"' + (live ? '' : ' disabled tabindex="-1"') + '>' +
    (noEmpty ? '' : v ? '<option value="">확인 필요</option>' : '<option value="" selected hidden>확인 필요</option>') +
    opts.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === v ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join('') + '</select>';
}
ACT.pohSplitTog = function (el) {
  var l = IX.cs[el.getAttribute('data-id')], v = el.getAttribute('data-v') || ''; if (!l || l.closed || (l.pjSplit || '') === v) return;
  change(function () { l.pjSplit = v; touch('cases', l); }, v ? '도착지 두 곳 이상' : '도착지 한 곳');
};
CHG.pohPick = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), v = el.value, fk = el.getAttribute('data-fk'); if (!c || c.closed) return false;
  if (f === 'k1' || f === 'k2') {   // 제품: [장비 | 파츠] › [칠러 | 스크러버], \ud56d\ucc28까지 같이
    var lots = pohLots(c), cur = pohKindCur(c, lots), n = f === 'k2' ? (v === 'chi' || v === 'scr' ? v : 'eq') : v === 'parts' ? 'parts' : v === 'eq' ? (pjIsEq(cur) || cur === 'mix' ? null : 'eq') : '';
    if (n === null || n === cur) return false;
    ui.focus = fk; change(function () { c.pjKind = n; touch('cases', c); lots.forEach(function (l) { if (!l.closed) { l.pjKind = n; touch('cases', l); } }); }, '제품: ' + (pjKindName(n) || '비움'));
    return true;
  }
  if (!/^(pjCuT|pjSplit|pjPoKind|mode|pjInco)$/.test(f) || (c[f] || '') === v) return false;   // mode = \ud56d\ucc28 운송 방식(해운 | 항공, 원래 앱과 같은 칸 c.mode)
  ui.focus = fk; change(function () { c[f] = v; touch('cases', c); });   // 사용자가 안 적은 값은 어떤 칸에도 넣지 않음(12/19 밤 "엔드유저는 왜 니 멋대로 적어?")
  return true;
};
function pohKindSeg(c, cur, live) {
  var eq = pjIsEq(cur) || cur === 'mix';
  return '<span class="pjkw">' + pohPick(c, 'k1', cur === 'parts' ? 'parts' : eq ? 'eq' : '', [['eq', 'Equip.'], ['parts', 'Parts']], '제품', live) +
    '<span class="pjk2w' + (eq ? '' : ' off') + '"' + (eq ? '' : ' aria-hidden="true"') + '><span class="pjkar" aria-hidden="true">›</span>' + pohPick(c, 'k2', cur === 'chi' || cur === 'scr' ? cur : '', [['chi', '칠러'], ['scr', '스크러버']], '장비 종류', live && eq) + (cur === 'mix' ? '<small class="pohmix">\ud56d\ucc28마다 다름</small>' : '') + '</span></span>';   // 파츠여도 자리는 그대로(옆 칸이 안 움직이게, 사용자 12/19)
}
ACT.pohKind = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')], v = el.getAttribute('data-v'); if (!c || c.closed || !/^(eq|parts|chi|scr)$/.test(v)) return;
  var lots = pohLots(c), cur = pohKindCur(c, lots); if (cur === 'mix') cur = 'eq';
  var n = v === 'eq' ? (pjIsEq(cur) ? '' : 'eq') : v === 'parts' ? (cur === 'parts' ? '' : 'parts') : (cur === v ? 'eq' : v);   // 장비 · 파츠를 또 누르면 비움, 칠러 · 스크러버를 또 누르면 장비만 (51-sjproj pjKindSet과 같은 규칙)
  change(function () { c.pjKind = n; touch('cases', c); lots.forEach(function (l) { if (!l.closed) { l.pjKind = n; touch('cases', l); } }); }, '제품: ' + (pjKindName(n) || '비움'));
};
/* 비우기 전 모델 이름(P\u004f · 줄마다). 비웠다가 새로 적으면 그 이름으로 나가던 항차만 따라감. 다른 이름(지운 모델 등)이 적힌 항차는 그대로 = 빨간 "모델명 불일치"(수주 183, 검사 F245: 지운 모델 항차까지 새 모델 0대로 바뀌었음) */
var pohWas = {};
CHG.pohModSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10), f = el.getAttribute('data-f'); if (!c || c.closed || isLot(c) || !(i >= 0) || !/^(m|q|in|ch|u|x|mt|up|cap|w)$/.test(f)) return false;
  var lots = pohLots(c), M = pohMods(c, lots), v = keepLine(el.value).trim(); if (f === 'q') v = qtyBare(v); if (f === 'cap') v = v.replace(/\s*slm$/i, '').replace(/[^\d.,]/g, '');   // 최대 처리 용량 = 숫자만(SLM)
  if (f === 'up') { var un = pohNum(v); v = un == null ? '' : String(un); }   // 단가 = 숫자만 저장, 화면엔 쉼표 if (f === 'in' || f === 'ch' || f === 'u') v = v.replace(/\s*개$/, '');
  var fk = 'pohm-' + c.id + '-' + i + '-' + f, sel = '[data-fk="' + fk + '"]';
  if (el.value === POH_OWN) { pohOwnOpen(fk); return false; }   // 물리는 Main Tool "직접 입력"
  if (ui.pohOwn === fk && el.tagName !== 'SELECT') { ui.pohOwn = ''; pohOwnRec(f, v); if (((M[i] || {})[f] || '') === v) { render(); return false; } }
  if (!M[i] || (M[i][f] || '') === v) { showSaved(sel, f === 'up' ? pohMoney((M[i] || {})[f]) : (M[i] || {})[f] || ''); return false; }
  var oldMt = String(M[i].mt || '').trim(), oldM = String(M[i].m || '').trim();
  change(function () {
    /* 모델명을 고치면(오타 수정) 그 이름으로 나가던 항차도 새 이름으로. 같은 이름 모델 줄이 또 있으면 그대로 둠. 새 이름이 이미 다른 모델 줄의 이름일 때도 안 옮김(수주 174 검사 F156: 잘못 적었다 되돌리면 항차가 그 다른 모델 것으로 남고 채널 수까지 섞였음) */
    if (f === 'm') {
      var wk = c.id + '|' + i, from = oldM || pohWas[wk] || ''; if (!v) pohWas[wk] = oldM; else delete pohWas[wk];
      if (v && from && pohKey(from) !== pohKey(v) && !M.some(function (m, j) { return j !== i && (pohKey(m.m) === pohKey(from) || pohKey(m.m) === pohKey(v)); })) lots.forEach(function (l) { if (!l.closed && pohKey(l.model) === pohKey(from)) { l.model = v; touch('cases', l); } });
      if (v && !oldM && M.length === 1) lots.forEach(function (l) { if (!l.closed && !pohKey(l.model)) { l.model = v; touch('cases', l); } });   // 하나뿐인 모델 = 비어 있던 항차도 그 이름으로
    }
    M[i][f] = v; pohModsPut(c, lots, M); touch('cases', c);
    if (POH_SPECF[f]) pohSpecSrc(c, lots, M, i).forEach(function (l) { if (l.closed && l !== c) return; l[POH_SPECF[f]] = v; touch('cases', l); });
    if ((f === 'ch' || f === 'in') && M[i].mt) { var T1 = pohTools(c), t1 = String(M[i].mt).trim(); T1.forEach(function (x, j) { if (String(x.t || '').trim() === t1) { if (f === 'ch') { x.ch = v; if (j === 0 && pohKindOf(c) === 'chi') c.pjCh = v; } else x.inl = v; } }); pohToolsPut(c, T1); }   // 물린 Main Tool 카드도 같은 수(카드는 따라만 감)
    var own = el.tagName !== 'SELECT', oT = pohTools(c), oi = oT.findIndex(function (x) { return String(x.t || '').trim() === oldMt; });
    if (f === 'mt' && v && own && oldMt && oi >= 0 && !oT.some(function (x) { return String(x.t || '').trim() === v; }) && !M.some(function (m, j) { return j !== i && String(m.mt || '').trim() === oldMt; })) { oT[oi].t = v; pohToolsPut(c, oT); }   // 직접 입력으로 이름을 고치면 = 그 카드 이름도(카드 장비명은 읽기만, 12/19 밤 사용자 "위에서 장비명 쓰면 밑에는 수정 안 되게")
    else if (f === 'mt' && v) {   // 물리는 Main Tool에 새 이름 = Main Tool 띠에 그 이름 카드가 저절로(사용자 12/19 밤 "기본에 적으면 아래에 안 적어도 되는 거 아니야?"). 이름 없는 카드가 있으면 그 칸에
      var T = pohTools(c); if (!T.some(function (x) { return String(x.t || '').trim() === v; })) { var e0 = T.filter(function (x) { return !String(x.t || '').trim(); })[0]; if (e0) e0.t = v; else T.push({ t: v, p: '', s: '', ch: '' }); pohToolsPut(c, T); }
    }
  });
  showSaved(sel, f === 'up' ? pohMoney(v) : v); return true;
};
ACT.pohModAdd = function (el, e) {
  if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')]; if (!c || c.closed) return;
  var lots = pohLots(c), M = pohMods(c, lots); M.push({ m: '', q: '' });
  ui.focus = 'pohm-' + c.id + '-' + (M.length - 1) + '-m';
  change(function () { pohModsPut(c, lots, M); touch('cases', c); });
};
ACT.pohModDel = function (el, e) {
  if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10); if (!c || c.closed) return;
  var lots = pohLots(c), M = pohMods(c, lots); if (!M[i] || M.length < 2) return;
  Object.keys(pohWas).forEach(function (k) { if (k.indexOf(c.id + '|') === 0) delete pohWas[k]; });   // 줄 번호가 당겨지므로
  change(function () { M.splice(i, 1); pohModsPut(c, lots, M); bangShift(c, i); touch('cases', c); }, '모델 줄을 뺐어 (Ctrl+Z로 되돌리기)');
};
/* 사양 칸 이름: 누르면 그 자리에서 고침(모든 P\u004f에 같이). 비우면 원래 이름 */
ACT.pohLabOpen = function (el, e) { if (e) e.stopPropagation(); ui.pohLab = el.getAttribute('data-k') + '|' + (el.getAttribute('data-t') || ''); ui.focus = 'pohlab'; render(); var q = document.querySelector('[data-fk="pohlab"]'); if (q) try { q.select(); } catch (x) {} };
CHG.pohLabSet = function (el) {
  var k = el.getAttribute('data-k'), v = keepLine(el.value).trim(); ui.pohLab = ''; if (!POH_LAB0[k]) { render(); return; }
  var m = meta(), L = Object.assign({}, m.pohLab || {}); if (!v || v === POH_LAB0[k]) delete L[k]; else L[k] = v;
  if ((m.pohLab || {})[k] === L[k]) { render(); return; }
  change(function () { m.pohLab = L; touch('meta', m); });
};
document.addEventListener('keydown', function (e) {
  var el = e.target; if (!el.classList || !el.classList.contains('pohlabin') || e.isComposing || e.keyCode === 229) return;
  if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); CHG.pohLabSet(el); }
  else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); escAt = Date.now(); ui.pohLab = ''; render(); }
}, true);

/* ── 고객 · 현장 · Main Tool ── */
function pohTools(c) {
  var T = Array.isArray(c.pjTools) ? c.pjTools : null, names = pohSplit(c.pjTool), procs = pohSplit(c.pjProc), rows;
  if (T && T.map(function (x) { return x.t; }).filter(Boolean).join(' · ') === names.join(' · ')) rows = T.map(function (x) { return Object.assign({ t: '', p: '', s: '', ch: '' }, x); });
  else rows = names.map(function (t, i) { return { t: t, p: T && T[i] ? T[i].p || '' : '', s: T && T[i] ? T[i].s || '' : '', ch: T && T[i] ? T[i].ch || '' : '' }; });   // 펼친 카드에서 메인 장비 글을 바꿨으면 그 이름들로(같은 자리 Process · 공정은 그대로)
  if (pohUniq(rows.map(function (x) { return x.p; })).join(' · ') !== procs.join(' · ')) {
    if (procs.length === rows.length) rows.forEach(function (x, i) { x.p = procs[i]; });
    else if (procs.length === 1) rows.forEach(function (x) { x.p = procs[0]; });
    else if (!rows.length && procs.length) rows = [{ t: '', p: procs.join(' · '), s: '', ch: '' }];
  }
  if (pohKindOf(c) === 'scr') rows.forEach(function (x) { if (x.inl == null) x.inl = POH_INL0; });
  if ((c.pjCh || (c.pjChT || []).some(Boolean)) && pohKindOf(c) === 'chi') {   // 칠러: 첫 장비 줄 채널 = P\u004f pjCh · pjChT
    if (!rows.length) rows = [{ t: '', p: '', s: '', ch: '' }];
    if (!rows[0].ch && !(rows[0].chT || []).some(Boolean)) { rows[0].ch = c.pjCh || ''; rows[0].chT = (c.pjChT || []).slice(); }
  }
  return rows;
}
function pohToolsPut(c, T) {
  T = T.map(function (x) { var o = { t: keepLine(x.t || '').trim(), p: keepLine(x.p || '').trim(), s: keepLine(x.s || '').trim() }, ch = keepLine(x.ch || '').trim(); if (ch) o.ch = ch; if ((x.chT || []).some(Boolean)) o.chT = x.chT.slice(); if (x.inl != null) o.inl = keepLine(String(x.inl)).trim(); if (x.cn) o.cn = keepLine(x.cn).trim(); ['chL', 'chM', 'chW'].forEach(function (f) { if ((x[f] || []).some(Boolean)) o[f] = x[f].slice(); }); if (x.chQ) o.chQ = keepLine(x.chQ).trim(); if (x.nf3) o.nf3 = '1'; if (x.sp) o.sp = keepLine(String(x.sp)).trim(); if (x.slm) o.slm = keepLine(String(x.slm)).trim(); if (x.chm) o.chm = keepLine(String(x.chm)).trim(); return o; });   // chm = 사용 챔버 수(수주 182: 여기 빠져 있어 고르면 화면에만 보이고 저장이 안 됐음, 다른 칸을 고쳐도 지워졌음)
  c.pjTools = T; c.pjTool = T.map(function (x) { return x.t; }).filter(Boolean).join(' · '); c.pjProc = pohUniq(T.map(function (x) { return x.p; })).join(' · ');
  pohDqOff(c, 'pjTools');
}
CHG.pohToolSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10), f = el.getAttribute('data-f'); if (!c || c.closed || !(i >= 0) || !/^(t|p|s|sp|ch|inl|cn|slm|chQ|chm)$/.test(f)) return false;
  var T = pohTools(c), v = keepLine(el.value).trim(), fk = 'poht-' + c.id + '-' + i + '-' + f, sel = '[data-fk="' + fk + '"]';
  if (el.value === POH_OWN) { pohOwnOpen(fk); return false; }   // 직접 입력 → 그 자리 글 칸(적힌 값 골라 둠 = 치면 바뀜)
  if (f === 'ch') v = v.replace(/\s*(ch|채널|개)$/i, '');
  if (f === 'inl') v = v.replace(/\s*(inlet|인렛|개)$/i, '');
  if (f === 'chm') v = v.replace(/\s*(chamber|챔버|개)$/i, '');
  if (f === 'slm') v = v.replace(/\s*slm$/i, '').replace(/[^\d.,]/g, '');   // 총 배기량 = 숫자만(사용자 12/19)
  if (ui.pohOwn === fk && el.tagName !== 'SELECT') { ui.pohOwn = ''; pohOwnRec(f, v); if (((T[i] || {})[f] || '') === v) { render(); return false; } }
  while (T.length <= i) T.push({ t: '', p: '', s: '', ch: '' });
  var mt0 = String(el.getAttribute('data-mt') || '').trim(); if (mt0 && !String(T[i].t || '').trim()) T[i].t = mt0;   // 기본 띠에서 고른 장비에 카드 자료가 아직 없으면 그 이름으로
  if ((T[i][f] || '') === v) { showSaved(sel, v); return false; }
  var old = String(T[i][f] || '').trim();
  change(function () {
    T[i][f] = v; pohToolsPut(c, T); if (f === 'ch' && i === 0 && pohKindOf(c) === 'chi') c.pjCh = v;
    if (f === 't' && old && v) { var lots = pohLots(c), M = pohMods(c, lots), hit = 0; M.forEach(function (m) { if (String(m.mt || '').trim() === old) { m.mt = v; hit = 1; } }); if (hit) pohModsPut(c, lots, M); }   // 장비명 = 한 자료: 카드에서 고치면 기본 띠 "→ 물리는 Main Tool"도 같이
    touch('cases', c);
  });
  showSaved(sel, v); return true;
};
/* 칠러 채널별 위치 · 제어 · Switching (12/19 밤 사용자 "A안": Main Tool 칠러 카드 채널 줄마다. 비면 "확인 필요") = pjTools[i].chL · chM · chW 배열(chT와 같은 자리) */
var POH_CHL = ['Top', 'Bottom(ESC)'], POH_CHM = ['Remote', 'Local'], POH_CHW = ['있음', '없음'];   // 비운 칸 = "확인 필요"(목록 맨 위)
/* 새 디자인: "직접 입력" 글 칸은 어느 칸이나 칸 안에서 줄바꿈(r19, 검사 F185: 장비명 · 고객사만 줄바꿈이고 채널 위치 · 공정 · 방식 · 운송사는 치는 동안 앞이 안 보였음) */
function pohOwnWrap(h) { return RDM ? h.replace(/^<input class="pgi ([^"]*)"(.*?) value="([^"]*)"(.*)>$/, '<textarea rows="1" class="pgi pota autoh $1"$2$4>$3</textarea>') : h; }
function pohChSel(c, i, j, f, v, opts, lab, live, own) {
  var fk = 'pohc-' + c.id + '-' + i + '-' + j + '-' + f, need = !v || v === '확인 필요';
  if (own && live && ui.pohOwn === fk) return pohOwnWrap('<input class="pgi poch' + f + '" data-fk="' + fk + '" data-id="' + c.id + '" data-k="' + i + '" data-j="' + j + '" data-f="' + f + '" data-c="pohChSet" value="' + esc(v || '') + '" placeholder="확인 필요" aria-label="' + esc(lab) + '" spellcheck="false" autocomplete="off">');
  return pohSel(c, i, f, v, opts, '확인 필요', 'poch' + f + (need ? ' need' : ''), lab, 'pohChSet', 'pohc', live, own).replace('data-fk="pohc-' + c.id + '-' + i + '-' + f + '"', 'data-fk="' + fk + '" data-j="' + j + '"').replace('>비우기</option>', '>확인 필요</option>').replace('<option value="" selected hidden>확인 필요</option>', '<option value="" selected>확인 필요</option>');   // 비우기 = 확인 필요로 되돌림, 비면 닫힌 칸 = 확인 필요
}
CHG.pohChSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10), j = parseInt(el.getAttribute('data-j'), 10), f = el.getAttribute('data-f');
  if (!c || c.closed || !(i >= 0) || !(j >= 0) || !/^(chL|chM|chW)$/.test(f)) return false;
  var T = pohTools(c), fk = 'pohc-' + c.id + '-' + i + '-' + j + '-' + f, sel = '[data-fk="' + fk + '"]', v = keepLine(el.value).trim();
  if (el.value === POH_OWN) { pohOwnOpen(fk); return false; }
  while (T.length <= i) T.push({ t: '', p: '', s: '', ch: '' });
  var A = (T[i][f] || []).slice();
  if (ui.pohOwn === fk && el.tagName !== 'SELECT') { ui.pohOwn = ''; pohOwnRec(f, v); if ((A[j] || '') === v) { render(); return false; } }
  if ((A[j] || '') === v) { showSaved(sel, v); return false; }
  while (A.length <= j) A.push(''); A[j] = v;
  change(function () { T[i][f] = A; pohToolsPut(c, T); touch('cases', c); });
  showSaved(sel, v); return true;
};
/* 칠러 채널 온도 [lo] ~ [hi] ℃ */
CHG.pohChTSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10), j = parseInt(el.getAttribute('data-j'), 10), f = el.getAttribute('data-f');
  if (!c || c.closed || !(i >= 0) || !(j >= 0) || !/^(lo|hi)$/.test(f)) return false;
  var T = pohTools(c), sel = '[data-fk="pohc-' + c.id + '-' + i + '-' + j + '-' + f + '"]', v = keepLine(el.value).trim().replace(/\s*(℃|°C|°|도)$/i, '');
  while (T.length <= i) T.push({ t: '', p: '', s: '', ch: '' });
  var A = (T[i].chT || []).slice(), cur = pohChSplit(A[j]);
  if (cur[f] === v) { showSaved(sel, v); return false; }
  cur[f] = v; while (A.length <= j) A.push(''); A[j] = cur.lo || cur.hi ? cur.lo + '~' + cur.hi : '';
  change(function () { T[i].chT = A; pohToolsPut(c, T); if (i === 0 && pohKindOf(c) === 'chi') c.pjChT = A.slice(); touch('cases', c); });
  showSaved(sel, v); return true;
};
function pohChIn(c, i, j, f, v, live) {
  return '<input class="pgi pochi' + (v ? '' : ' z') + '" data-fk="pohc-' + c.id + '-' + i + '-' + j + '-' + f + '" data-id="' + c.id + '" data-k="' + i + '" data-j="' + j + '" data-f="' + f + '" data-c="pohChTSet" value="' + esc(v || '') + '" size="2" inputmode="decimal" aria-label="Main Tool ' + (i + 1) + ' 채널 ' + (j + 1) + (f === 'lo' ? ' 낮은' : ' 높은') + ' 온도" spellcheck="false" autocomplete="off"' + pohRO(live) + '>';
}
ACT.pohToolAdd = function (el, e) {
  if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')]; if (!c || c.closed) return;
  var T = pohTools(c); if (!T.length) T.push({ t: '', p: '', s: '', ch: '' }); T.push({ t: '', p: '', s: '', ch: '' });
  ui.focus = 'poht-' + c.id + '-' + (T.length - 1) + '-p'; if (ui.sjf.mtf) delete ui.sjf.mtf[c.id + ':' + (T.length - 1)];
  change(function () { pohToolsPut(c, T); touch('cases', c); });
};
ACT.pohToolDel = function (el, e) {
  if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10); if (!c || c.closed) return;
  var T = pohTools(c); if (!T[i]) return;
  pohFoldShift(c, i); change(function () { T.splice(i, 1); pohToolsPut(c, T); touch('cases', c); }, 'Main Tool 하나를 뺐어 (Ctrl+Z로 되돌리기)');
};
var POH_CUT = [['end', 'End-user', '최종 사용자'], ['agent', 'Agent', '대리점 · 에이전트']];
ACT.pohCuT = function (el, e) {
  if (e) e.stopPropagation(); var c = IX.cs[el.getAttribute('data-id')], v = el.getAttribute('data-v'); if (!c || c.closed || !/^(end|agent)$/.test(v)) return;
  var n = c.pjCuT === v ? '' : v;   // 또 누르면 비움
  change(function () { c.pjCuT = n; touch('cases', c); });
};
/* ── 몇 항차? + 항차 표 ── */
function pohLotBusy(l) {
  return itemsOf(l.id).some(function (x) { return !x.del; }) || sjBg(l).length > 0 || ['pjShip', 'date', 'pjEta', 'pjAcc', 'dest', 'pjPay1', 'pjPay2'].some(function (f) { return String(l[f] || '').trim(); }) || (l.pjSets || []).some(function (x) { return x && (x.to || x.nt); });
}
/* "몇 [2] 항차" = 한두 자리 개수라 누르면 숫자가 통째로 골라짐: 2 를 눌러 3 을 치면 3(전에는 커서만 놓여 23항차가 되며 빈 줄이 스물한 개 생겼음, 수주 196, 검사 F370) */
if (SJ && typeof document !== 'undefined') (function () {
  var dn = null; document.addEventListener('mousedown', function (e) { var q = e.target; dn = q && q.classList && q.classList.contains('ponin') && (document.activeElement !== q || q.classList.contains('pnav')) ? q : null; if (dn && document.activeElement === dn) e.preventDefault(); }, true);   // 이미 고른 칸을 누르면 브라우저가 누름이 끝난 뒤에 커서만 놓음 → 그것만 막음(수주 199)
  document.addEventListener('click', function (e) { var q = dn; dn = null; if (q && e.target === q && !q.readOnly) q.select(); });
})();
CHG.pohLotN = function (el) {
  var c = IX.cs[el.getAttribute('data-id')]; if (!c || c.closed || isLot(c)) return false;
  var lots = pohLots(c), n0 = lots.length, cur = Math.max(1, n0), raw = String(el.value || '').replace(/[^\d]/g, ''), N = raw ? Math.min(30, Math.max(1, parseInt(raw, 10) || 1)) : cur, sel = '[data-fk="pohn-' + c.id + '"]';
  if (ui.pohMsg && ui.pohMsg.id === c.id) ui.pohMsg = null;
  if (N === cur) { showSaved(sel, String(cur)); return false; }
  if (N < cur) {
    var cut = lots.slice(N);   // 사용자 12/19 "실수로 지워도 삭제한 것 일주일 보관되잖아": 적힌 게 있어도 뒤에서부터 그냥 빼고 삭제한 것에 7일 보관
    change(function () { var t = now(); cut.forEach(function (l) { trashMark('cases', l, l.id, t); if (ui.sel === l.id) ui.sel = ''; if (ui.only === l.id) ui.only = ''; }); ui.trashHot = Date.now(); }, (cur - N) + '개 \ud56d\ucc28를 뺐어 (Ctrl+Z로 되돌리기 · 7일 보관)');
    return true;
  }
  var M = pohMods(c, lots).filter(function (x) { return x.m || x.q; }), kind = pohKindCur(c, lots), one = M.length === 1 ? M[0] : null;
  change(function () {
    if (!n0 && M.length && !Array.isArray(c.pjMods)) pohModsPut(c, [c], M);   // 처음 나눌 때: 지금 모델 · 대수를 P\u004f 것으로 남김(항차 합과 맞춰 봄)
    var top = 0; lots.forEach(function (l) { top = Math.max(top, +l.order || 0); });
    for (var i = n0; i < N; i++) {
      var x = addLotCase(c, i, '', '', '', '', 0);
      x.order = top + (i - n0) + 1;   // 늘 맨 뒤 (옛 항차 order가 1 · 2 …가 아니어도)
      x.model = one ? one.m : '';
      if (!n0 && i === 0) {   // 1차 = 지금까지 P\u004f에 적은 날짜 · 도착지 · 대금을 그대로 가져감
        ['date', 'pjShip', 'pjEta', 'pjAcc', 'pjPay1', 'pjPay2', 'dest'].forEach(function (f) { if (c[f]) { x[f] = c[f]; c[f] = ''; } });
        if (c.pjDh) { x.pjDh = c.pjDh; delete c.pjDh; }
        if (c.pjDq) TRK_F.forEach(function (f) { if (c.pjDq[f]) { x.pjDq = Object.assign({}, x.pjDq || {}); x.pjDq[f] = c.pjDq[f]; c.pjDq = Object.assign({}, c.pjDq); delete c.pjDq[f]; } });
      }
      if (kind && kind !== 'mix') x.pjKind = kind;
      x.name = pohLotAuto(i, x.model);
      touch('cases', x);
    }
    c.closed = false; touch('cases', c);
  }, (N - cur) + '개 \ud56d\ucc28를 더했어 (Ctrl+Z로 되돌리기)');
  return true;
};
/* 항차 이름이 자동 모양(1차 · 1차 모델 n대)이면 모델 · 대수를 따라 바꿈. 사람이 따로 붙인 이름은 그대로 */
function pohLotRename(l, i, old) {
  var nm = String(l.name || '').trim(), m = /^(\d+)\s*차/.exec(nm), k = m ? +m[1] - 1 : i;
  if (!nm || /^\d+\s*차$/.test(nm) || pohLotWasAuto(nm, k, old)) l.name = pohLotAuto(k, String(l.model || '').trim());
}
CHG.pohLotSet = function (el) {
  var l = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'); if (!l || l.closed || !/^(model|qty|dest|destFab|destCity)$/.test(f) || (!/^dest/.test(f) && !isLot(l))) return false;
  var v = keepLine(el.value).trim(); if (f === 'qty') v = qtyBare(v);
  var sel = '[data-fk="trk-' + l.id + '-' + f + '"]', E0 = (pohLotEff(IX.cs[l.parent])[l.id]) || {}, cur = f === 'qty' ? (E0.q != null ? E0.q : qtyBare(l.qty)) : f === 'model' && E0.m != null ? E0.m : String(l[f] || '').trim();
  if (cur === v) { showSaved(sel, v); return false; }
  var o = IX.cs[l.parent], L = o ? lotsOfOrder(o) : [l], old = { model: String(l.model || '').trim(), qty: qtyBare(l.qty) };
  change(function () { l[f] = v; if (f === 'qty') { if (v) l.pjQm = 1; else delete l.pjQm; } if (!/^dest/.test(f)) pohLotRename(l, L.indexOf(l), old); touch('cases', l); });   // 수량을 직접 고친 항차 = 그 값 그대로(pjQm), 비우면 다시 자동
  showSaved(sel, v); return true;
};
/* 대별 도착지 중 하나를 다른 항차로 떼기: 같은 도착지인 대를 모두 모아 바로 아래 새 항차(같은 날짜들, 도착지 그 값), 원래 항차는 그만큼 대수가 줄어듦. 뒤 항차 번호는 하나씩 밀림 */
ACT.pohLotCut = function (el, e) {
  if (e) e.stopPropagation();
  var l = IX.cs[el.getAttribute('data-id')], k = parseInt(el.getAttribute('data-k'), 10), o = l && IX.cs[l.parent]; if (!l || !o || l.closed || !isLot(l)) return;
  var q = pjN(qtyBare(l.qty)), S = (l.pjSets || []).slice(0, q), to = ((S[k] || {}).to || '').trim(); if (!to || q < 2) return;
  var keep = [], move = []; for (var i = 0; i < q; i++) { var x = S[i] || { to: '', nt: '' }; (String(x.to || '').trim() === to ? move : keep).push(x); }
  if (!keep.length) return;   // 다 같은 도착지면 뗄 것 없음
  var L = lotsOfOrder(o), at = L.indexOf(l);
  change(function () {
    var old = { model: String(l.model || '').trim(), qty: qtyBare(l.qty) };
    l.qty = String(keep.length); l.pjSets = keep.map(function (x) { return Object.assign({}, x); }); if (keep.length < 2) { l.pjSplit = ''; if (keep[0] && keep[0].to) l.dest = keep[0].to; }
    pohLotRename(l, at, old);
    var x = addLotCase(o, at + 1, '', '', '', '', 0);
    ['date', 'pjShip', 'pjEta', 'pjAcc', 'model', 'pjKind'].forEach(function (f) { if (l[f]) x[f] = l[f]; });
    x.qty = String(move.length); x.dest = to; if (move.length >= 2) { x.pjSets = move.map(function (y) { return Object.assign({}, y); }); }
    L.splice(at + 1, 0, x);
    L.forEach(function (y, j) {   // 번호 다시: 순서 · 자동 이름(1차 · 2차 …)
      var od = { model: String(y.model || '').trim(), qty: qtyBare(y.qty) }, nm = String(y.name || '').trim(), m = /^(\d+)\s*차(.*)$/.exec(nm);
      y.order = j + 1; if (y === x) y.name = pohLotAuto(j, y.model); else if (m && +m[1] - 1 !== j) y.name = (j + 1) + '차' + m[2]; else if (!nm) y.name = pohLotAuto(j, od.model);
      touch('cases', y);
    });
  }, to + ' ' + move.length + '대를 다른 \ud56d\ucc28로 뗐어 (Ctrl+Z로 되돌리기)');
};
/* 항차 줄 밑 경고(사용자 12/19: 출하일은 월 · 화만 → 빨강. 희망 도착일엔 없음) + 날짜 순서 */
function pohRowWarn(l, i, prevShip) {   // 짧게(사용자 12/19 "무슨 말이 많냐"), 자세한 건 올리면(title). [짧은 글, 자세한 글]
  var sb = false, R = [], Y = [], s = trkLoose(l.pjShip), d = trkLoose(l.date), e = null;   // 도착 예정 칸은 화면에서 뺌(사용자 12/19 "빼") → 그 값으로 경고도 안 띄움
  if (s && !s.ap) {
    var wd = new Date(s.t).getDay(), off = dayOff(ymd(s.t));
    if (wd !== 1 && wd !== 2) { R.push([POH_SHIPW, '출하일은 월 · 화만 (배가 수 · 목에 떠남)']); sb = true; }   // 사용자 12/19: 배는 수 · 목에만 떠나서 공장 출하는 월 · 화(문구는 사용자가 정한 그대로)
    else if (off) Y.push([off + '?', '출하일이 ' + off + ' · ' + POH_SHIPW]);
    if (d && !d.ap && s.t > d.t) R.push(['희망일 뒤 출하', '출하일이 희망 도착일 ' + pohWd(d.t) + '보다 늦음']);
    if (e && !e.ap && e.t < s.t) Y.push(['출하 전 도착?', '도착 예정 ' + pohWd(e.t) + '이 출하일보다 빠름']);
    if (prevShip && s.t < prevShip.t) Y.push(['앞 \ud56d\ucc28보다 빠름', '출하일이 앞 \ud56d\ucc28(' + pohWd(prevShip.t) + ')보다 빠름: 순서 확인']);
  }
  if (e && d && !d.ap && e.t > d.t) { var n = dayDiff(e.t, d.t); R.push([n + '일' + (e.ap ? '+' : '') + ' 늦음', '도착 예정이 희망 도착일보다 ' + (e.ap ? '적어도 ' : '') + n + '일 늦음']); }
  return { R: R, Y: Y, sb: sb, s: s && !s.ap ? s : prevShip };
}
function pohShipWarn(W) {   // 출하일 칸 바로 밑 한 줄: 빨강 · 노랑 이유 글(자세한 건 올리면)
  if (!W.R.length && !W.Y.length) return '';
  var pill = function (t, k) { return '<span class="pown ' + k + '" title="' + esc(t[1]) + '">' + esc(t[0]) + '</span>'; };
  return '<span class="powu" role="note">' + W.R.map(function (t) { return pill(t, 'r'); }).join('') + W.Y.map(function (t) { return pill(t, 'y'); }).join('') + '</span>';
}
function pohWarnCell(W) {   // 경고 = 그 줄 맨 끝에 짧게(줄 밑에 길게 늘어놓지 않음)
  var pill = function (t, k) { return '<span class="pown ' + k + '" title="' + esc(t[1]) + '">' + esc(t[0]) + '</span>'; };
  return '<span class="powc">' + W.R.map(function (t) { return pill(t, 'r'); }).join('') + W.Y.map(function (t) { return pill(t, 'y'); }).join('') + '</span>';
}
/* ───── 그리기: 세 띠(사용자 12/19 "보자마자 뭔지": 기본 · 선적 · Main Tool). 값은 칩 · 한 줄, 빈 칸은 흐리게, 색은 경고만 ───── */
function pohIn(c, i, f, v, ph, cls, lab, dc, pre, live) {
  return '<input' + (f === 'q' ? ' inputmode="numeric"' : f === 'up' ? ' inputmode="decimal"' : '') + ' class="pgi' + (cls ? ' ' + cls : '') + (v ? '' : ' z') + '" data-fk="' + pre + '-' + c.id + '-' + i + '-' + f + '" data-id="' + c.id + '" data-k="' + i + '" data-f="' + f + '" data-c="' + dc + '" value="' + esc(v || '') + '" size="' + Math.max(2, String(v || ph).replace(/[\u2e80-\uffff]/g, 'xx').length + 1) + '" placeholder="' + esc(ph) + '" aria-label="' + esc(lab) + '" spellcheck="false" autocomplete="off"' + pohRO(live) + '>';
}
/* 글을 쓰는 칸(비고): 칸 폭(최대 320px)에서 줄을 바꿔 다 보이고 높이가 늘어남(12/20 사용자 그림 "…구성 확"에서 잘림 "???", 상시 규칙 "어떤 폭에서도 칸 안 잘리게").
 * 키(Enter · Tab = 저장하고 다음 칸, Esc, F2, 방향키) · 느낌표 · 엑셀 칸 고르기는 input.pgi와 같음. cols = field-sizing을 모르는 브라우저에서 처음 폭 */
function pohTa(c, i, f, v, ph, cls, lab, dc, pre, live) {
  var n = Math.max(6, Math.min(40, String(v || ph).replace(/[\u2e80-\uffff]/g, 'xx').length + 1));
  return '<textarea rows="1" cols="' + n + '" class="pgi pota autoh' + (cls ? ' ' + cls : '') + (v ? '' : ' z') + '" data-fk="' + pre + '-' + c.id + '-' + i + '-' + f + '" data-id="' + c.id + '" data-k="' + i + '" data-f="' + f + '" data-c="' + dc + '" placeholder="' + esc(ph) + '" aria-label="' + esc(lab) + '" spellcheck="false" autocomplete="off"' + pohRO(live) + '>' + esc(v || '') + '</textarea>';
}
/* 고르는 칸(사용자 12/19 "Main Tool Process는 드롭다운, CVD · Etch" · "공정도 드롭다운, 고른 Process에 따라 가스 목록"):
 * 목록 밖 값이 이미 적혀 있으면 그 값도 목록에 넣어 그대로 보여 줌(바꾸지 않음). 비었을 땐 이름(흐리게), 골라 둔 뒤엔 맨 위가 "비우기".
 * 공정 목록 = Process에 따라(CVD · Etch, 비었거나 다른 Process면 둘 다 묶어서), 맨 끝 "직접 입력" = 그 자리 글 칸으로 바뀌어 적음.
 * 엑셀 목록 칸처럼 ↑↓ = 위 · 아래 줄, Enter · Tab = 다음 칸, 펼치기 = 누르기 · Space · Alt+↓ */
var POH_PROC = ['CVD', 'Etch'], POH_GAS = { CVD: ['TEOS', 'SiH4', 'DCS', 'WF6', 'TiCl4', 'TMA', 'NH3'], Etch: ['CF4', 'C4F8', 'NF3', 'SF6', 'CHF3', 'Cl2', 'HBr', 'BCl3'] }, POH_OWN = '\u0001own';
/* Process 순서 = 제품 따라(사용자 12/19): 칠러는 Etch 맨 위(주로 식각), 스크러버는 CVD 맨 위. 미리 골라 두지는 않음.
 * Process 다음 = 칠러는 채널 수(1~4 + 직접 입력) → 2개 이상이면 연결(같은 챔버 / 같은 장비 다른 챔버 / 다른 장비, 비워 둬도 됨) → 바로 옆에 "채널 1" "채널 2" … 줄이 위아래로, 줄마다 [ ] ~ [ ] ℃ (사용자가 적음).
 *   채널 수 = pjTools[i].ch, 온도 = pjTools[i].chT ['20~70', …](펼친 카드 칠러 채널 온도와 같은 꼴). 첫 장비 줄은 P\u004f의 pjCh · pjChT(예전 '스펙' 칸)와 같은 자료.
 * 스크러버는 가스(위 목록 + 직접 입력, Process CVD면 옆에 "세정 가스(NF3) 포함" 체크) → 인렛 수(1~6, 처음 4 = pjTools[i].inl, 안 적은 줄은 4로 보고 그 P\u004f Main Tool을 고칠 때 같이 저장, 비우면 ''), 그 밖(장비만 · 파츠 · 안 고름)은 공정 글 칸. 가스 · 공정 = pjTools[i].s — 제품을 바꿔도 적힌 값은 그대로(목록 밖 값으로 보임, 칠러에선 적힌 값이 있을 때만 글 칸) */
var POH_CN = ['같은 챔버', '같은 장비 다른 챔버', '다른 장비'];   // 칠러 채널 2개 이상일 때만 "연결"(비워 둬도 됨, 사용자 12/19) = pjTools[i].cn
var POH_CHN = ['1', '2', '3', '4'], POH_INL = ['1', '2', '3', '4', '5', '6'], POH_INL0 = '4';   // 스크러버 인렛 수: 처음 값 4(우리 스크러버 기본, 사용자 12/19)
function pohChTxt(v) { return /^\d+$/.test(v) ? v + '채널' : v; }
/* 칠러 채널 · 스크러버 인렛 = 숫자만(모양 그림은 12/19 밤 사용자 "케이크 같아"로 없앰). 인렛은 스크러버(우리 제품) 말, Main Tool 쪽엔 안 씀 */
function pohInlTxt(v) { return /^\d+$/.test(v) ? v + '인렛' : v; }
function pohChSplit(v) { v = String(v || ''); var k = v.indexOf('~'); return k < 0 ? { lo: v.trim(), hi: '' } : { lo: v.slice(0, k).trim(), hi: v.slice(k + 1).trim() }; }
function pohKindOf(c) { return c ? pohKindCur(c, pohLots(c)) : ''; }
function pohProcOrd(c) { return pohKindOf(c) === 'chi' ? ['Etch', 'CVD'] : POH_PROC.slice(); }
function pohGasEx(p, c) { return (POH_GAS[p] || POH_GAS[pohProcOrd(c)[0]])[0]; }
/* 공정(사용자 12/19 "가장 많이 쓰이는 거 몇 개 추천해서 드롭다운"): Process별 흔한 공정 + 맨 끝 직접 입력. Process 비면 둘 다(그 P\u004f 제품 쪽 Process 먼저) */
/* 공정 설명(수주 105 → 112). 12/20 사용자 "설명 안에 참고 실제 사진들 몇 장 넣으면서 설명 붙여 주면 훨씬 좋고. 지금은 이해가 아예 안 되네":
 * 처음 보는 사람 기준 쉬운 말 = [한 줄로] [어디에 쓰나] [배기 · 우리 장비] + 웨이퍼 단면 그림(전 → 후, 직접 그림) + 실제 사진 2장(위키미디어 공용, 공개 라이선스, 출처 · 라이선스 글).
 * 일반적인 반도체 공정 지식만(회사 · 고객 자료 아님). 사진 파일 = suju/prc/*.jpg (원본에서 줄임). 처리 가스 = 그 공정에서 스크러버가 받는 대표 원료 가스(POH_PRC_GAS) */
var POH_PRC_FAM = {
  CVD: { t: 'CVD (증착) = 막을 "쌓는" 공정', d: '가스를 밀폐된 방(챔버)에 넣으면 가스끼리 반응해 생긴 고체가 웨이퍼 위에 눈처럼 얇게 내려앉음. 반응하고 남은 가스 · 가루는 배기관으로 나감.' },
  Etch: { t: 'Etch (식각) = 막을 "깎는" 공정', d: '남길 곳은 감광막(마스크)으로 가리고, 플라즈마(전기로 쪼갠 가스)로 드러난 곳만 깎아 원하는 모양을 만듦. 깎는 데 쓴 가스와 깎여 나온 찌꺼기는 배기관으로 나감.' }
};
var POH_PRC_PIC = {
  'cvd-tube': { f: 'cvd-tube.jpg', c: '열 CVD 장비(연구용 예): 유리관(챔버)을 뜨겁게 달구고 원료 가스를 흘려 막을 쌓음. TEOS 산화막을 이런 관(로)에서 열로 쌓는 방식(LPCVD)도 있음', s: 'NASA, 퍼블릭 도메인', u: 'https://commons.wikimedia.org/wiki/File:CVD_Reaction_Chamber_-_GPN-2000-001466.jpg' },
  'cvd-plasma': { f: 'cvd-plasma.jpg', c: '플라즈마 CVD 챔버 안(연구용): 오른쪽 = 실레인(SiH4)을 플라즈마로 쪼개 막을 쌓는 중. SiN도 같은 방식으로 SiH4 + NH3를 플라즈마로 반응시켜 쌓음 (사진 속 막은 실리콘)', s: 'Barzandr, CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:LEPECVD_plasma.png' },
  'etch-tool': { f: 'etch-tool.jpg', c: '반응성 이온 식각(RIE) 장비(연구실 예): 가운데 둥근 통이 챔버. 산화막 식각이 이런 장비에서 불소 가스(CF4 등) 플라즈마로 깎는 대표 공정', s: 'AlabamaUSA, CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Reactive_Ion_Etcher.JPG' }
};
/* 사진 = 공정마다 그 공정을 보여 주는 것 하나(12/20 사용자 "사진이 지금 다 똑같아도 되는 거야? 공정마다?"). 같은 사진을 두 공정에 쓰지 않음, 맞는 공개 사진이 없으면 그림만(검사 "수주 113: 공정 사진") */
var POH_PRC_PICOF = { 'TEOS Oxide': 'cvd-tube', SiN: 'cvd-plasma', Oxide: 'etch-tool' };
/* g = 그림 종류(웨이퍼 단면 전 → 후), one = 한 줄로, use = 어디에 쓰나, ex = 배기에 나오는 것(우리 스크러버가 처리할 것) */
var POH_PRC_INFO = {
  'TEOS Oxide': { f: 'CVD', g: 'gap', one: 'TEOS라는 액체 원료를 기체로 바꿔 넣고 산소 · 오존과 반응시켜, 유리 같은 산화막(SiO2)을 쌓음', use: '배선과 배선 사이에 넣어 전기가 새지 않게 막는 절연막, 좁은 틈을 메울 때', ex: '남은 TEOS와 흰 SiO2 가루가 나옴 → 가루가 배관에 쌓이기 쉬움' },
  'SiN': { f: 'CVD', g: 'film', one: '실레인(SiH4)과 암모니아(NH3)를 반응시켜 단단한 질화막(SiN)을 쌓음', use: '칩을 덮는 보호막, 식각할 때 그 아래는 안 깎이게 막는 "멈춤막"', ex: 'SiH4는 공기에 닿으면 불이 붙을 수 있는 가스 → 태워서 처리' },
  'W': { f: 'CVD', g: 'plug', one: 'WF6(텅스텐 원료 가스)를 수소 등으로 반응시켜 텅스텐 금속을 쌓음', use: '위아래 층을 잇는 작은 구멍(콘택 · 비아)을 금속으로 꽉 채울 때 ("W 플러그")', ex: '불소가 들어 있어 HF 같은 독한 산성 가스가 나옴 → 물로 씻어 처리' },
  'TiN': { f: 'CVD', g: 'liner', one: 'TiCl4(또는 유기 원료)와 NH3를 반응시켜 아주 얇은 질화티타늄 막을 쌓음', use: '금속을 채우기 전에 구멍 안쪽에 바르는 얇은 막. 금속이 옆으로 번지지 않게 막고 잘 붙게 함', ex: '염소가 들어 있어 HCl 같은 산성 가스가 나옴' },
  'ALD': { f: 'CVD', g: 'ald', one: '원료 가스와 반응 가스를 번갈아 넣어 원자 한 겹씩 쌓는, 아주 정밀한 증착', use: '아주 얇고 고르게 덮어야 할 때 (최신 트랜지스터 · 메모리)', ex: '막 종류마다 원료가 달라 처리 가스는 고객에게 확인 (Al2O3 = TMA + H2O 등)' },
  'Poly': { f: 'Etch', g: 'line', one: '폴리실리콘(실리콘 막)을 깎아 트랜지스터의 "게이트"(전기를 켜고 끄는 손잡이) 모양을 만듦', use: '트랜지스터 만들 때 가장 먼저 하는 정밀한 식각', ex: 'Cl2 · HBr 같은 염소 · 브롬 가스 → 독성 · 부식성이라 처리 필요' },
  'Oxide': { f: 'Etch', g: 'hole', one: '산화막(SiO2)을 깎음', use: '절연막에 구멍이나 홈을 낼 때', ex: 'CF4 · C4F8 · CHF3 같은 불화탄소 가스 → 온실 효과가 아주 커서 태워 분해함' },
  'Nitride': { f: 'Etch', g: 'line', one: '질화막(SiN)을 깎음', use: '보호막 · 멈춤막을 원하는 모양으로 남길 때', ex: 'CF4 · CHF3 같은 불화탄소 가스 → 태워 분해함' },
  'Metal': { f: 'Etch', g: 'metal', one: '알루미늄 같은 금속 막을 깎아 전선(배선) 모양을 만듦', use: '칩 안 금속 배선을 만들 때', ex: 'Cl2 · BCl3 같은 염소 가스 → 부식성이 강해 처리 필요' },
  'Contact/Via': { f: 'Etch', g: 'hole', one: '절연막에 위아래 층을 잇는 작은 구멍을 뚫음 (콘택 = 트랜지스터 ↔ 금속선, 비아 = 금속선 ↔ 금속선)', use: '뚫은 구멍은 다음에 W(텅스텐) CVD로 채움', ex: 'C4F8 · CF4 같은 불화탄소 가스 → 태워 분해함' },
  'HARC': { f: 'Etch', g: 'deep', one: 'High Aspect Ratio Contact = 폭보다 깊이가 수십 배인 아주 깊고 좁은 구멍을 뚫음', use: '메모리 칩(D램 · 낸드)처럼 층이 높게 쌓인 칩', ex: 'C4F8 · C4F6를 세게 · 오래 씀 → 배기 가스 양이 많음' }
};
var POH_PRC_GAS = { 'TEOS Oxide': 'TEOS', 'SiN': 'SiH4 · NH3', 'W': 'WF6', 'TiN': 'TiCl4 · NH3', 'Poly': 'Cl2 · HBr', 'Oxide': 'CF4 · C4F8 · CHF3', 'Nitride': 'CF4 · CHF3', 'Metal': 'Cl2 · BCl3', 'Contact/Via': 'C4F8 · CF4', 'HARC': 'C4F8' };
/* 웨이퍼 단면 그림(전 → 후). 회색 = 실리콘 웨이퍼, 연파랑 = 산화막, 연초록 = 질화막, 주황 = 금속, 노랑 = 감광막(가림막), 빗금 없음 · 글 없음(아래 범례) */
function pohPrcSvg(g) {
  var W = 120, H = 64, base = function (x) { return '<rect x="' + x + '" y="50" width="' + W + '" height="14" fill="#c4c9d4"/>'; }, r = function (x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>'; };
  var OX = '#bcd8f5', NI = '#bfe5c8', ME = '#f2b37a', MK = '#f6d66b', a = '', b = '';
  var trench = function (x, c) { return r(x, 30, 40, 20, c) + r(x + 80, 30, 40, 20, c); };   // 가운데 홈이 있는 막
  if (g === 'gap') { a = trench(0, OX) + r(40, 30, 40, 20, '#fff'); b = r(W + 40, 22, W, 28, OX) + trench(W + 40, '#9cc4ee'); }
  else if (g === 'film') { a = trench(0, OX); b = trench(W + 40, OX) + '<path d="M' + (W + 40) + ' 30h40v20h40v-20h40" fill="none" stroke="#5fae75" stroke-width="5"/>'; }
  else if (g === 'plug') { a = trench(0, OX); b = trench(W + 40, OX) + r(W + 80, 30, 40, 20, ME); }
  else if (g === 'liner') { a = trench(0, OX); b = trench(W + 40, OX) + '<path d="M' + (W + 80) + ' 30v19h40v-19" fill="none" stroke="#8a6d4f" stroke-width="3"/>'; }
  else if (g === 'ald') { a = r(0, 40, W, 10, OX); b = r(W + 40, 40, W, 10, OX) + r(W + 40, 36, W, 4, '#7fa7d6') + r(W + 40, 32, W, 4, '#a9c6e6') + r(W + 40, 28, W, 4, '#7fa7d6'); }
  else if (g === 'line' || g === 'metal') { var c = g === 'metal' ? ME : NI; a = r(0, 34, W, 16, c) + r(44, 26, 32, 8, MK); b = r(W + 84, 34, 32, 16, c) + r(W + 84, 26, 32, 8, MK); }
  else if (g === 'hole') { a = r(0, 30, W, 20, OX) + r(0, 22, 46, 8, MK) + r(74, 22, 46, 8, MK); b = r(W + 40, 30, 46, 20, OX) + r(W + 114, 30, 46, 20, OX) + r(W + 40, 22, 46, 8, MK) + r(W + 114, 22, 46, 8, MK); }
  else if (g === 'deep') { a = r(0, 4, W, 46, OX) + r(0, 0, 52, 4, MK) + r(68, 0, 52, 4, MK); b = r(W + 40, 4, 52, 46, OX) + r(W + 108, 4, 52, 46, OX) + r(W + 40, 0, 52, 4, MK) + r(W + 108, 0, 52, 4, MK); }
  return '<svg class="prcsvg" viewBox="0 0 ' + (W * 2 + 40) + ' ' + H + '" width="' + (W * 2 + 40) + '" height="' + H + '" aria-hidden="true">' + base(0) + a + '<path d="M' + (W + 8) + ' 40h22m-6-5 6 5-6 5" fill="none" stroke="#687080" stroke-width="1.6"/>' + base(W + 40) + b + '</svg>';
}
var POH_PRC_LEG = { gap: [['#bcd8f5', '산화막']], film: [['#bcd8f5', '산화막'], ['#5fae75', '새로 쌓인 질화막']], plug: [['#bcd8f5', '산화막'], ['#f2b37a', '텅스텐(금속)']], liner: [['#bcd8f5', '산화막'], ['#8a6d4f', '얇은 TiN 막']], ald: [['#7fa7d6', '한 겹씩 쌓인 막']], line: [['#bfe5c8', '깎을 막'], ['#f6d66b', '가림막(감광막)']], metal: [['#f2b37a', '금속 막'], ['#f6d66b', '가림막(감광막)']], hole: [['#bcd8f5', '산화막'], ['#f6d66b', '가림막(감광막)']], deep: [['#bcd8f5', '두꺼운 막'], ['#f6d66b', '가림막(감광막)']] };
function pohPrcQ(v) { v = String(v || '').trim(); return POH_PRC_INFO[v] ? '<button type="button" class="poprcq" data-a="prcInfo" data-v="' + esc(v) + '" tabindex="-1" title="' + esc(v) + ' 공정 설명 보기 (그림 · 사진)">' + esc(v) + ' 공정이란?</button>' : ''; }
ACT.prcInfo = function (el, e) {
  if (e) e.stopPropagation(); var v = el.getAttribute('data-v'); if (ui.pop && ui.pop.type === 'prc' && ui.pop.v === v) { closeFloat(); render(); return; }
  closeFloat(); var r = el.getBoundingClientRect(), z = window.ZM || 1, ph = Math.min(winH() - 16, 620 * z);
  ui.menu = false; ui.pop = { type: 'prc', v: v, x: Math.max(8, Math.min(r.left, winW() - 470 * z)), y: Math.max(8, Math.min(r.bottom + 4, winH() - ph - 8)) }; render();
};
function pohPrcPopHtml(p) {
  var I = POH_PRC_INFO[p.v]; if (!I) return ''; var F = POH_PRC_FAM[I.f] || {};
  var row = function (n, k, t) { return '<li><b class="prcn">' + n + '</b><span class="prck">' + k + '</span><span class="prct">' + esc(t) + '</span></li>'; };
  var leg = (POH_PRC_LEG[I.g] || []).map(function (x) { return '<span><i style="background:' + x[0] + '"></i>' + esc(x[1]) + '</span>'; }).join('');
  var pics = (POH_PRC_PICOF[p.v] ? [POH_PRC_PICOF[p.v]] : []).map(function (k, i) { var P = POH_PRC_PIC[k]; return '<figure class="prcfig"><img src="prc/' + P.f + '" alt="' + esc(P.c) + '" loading="lazy" decoding="async"><figcaption><b>사진 ' + (i + 1) + '.</b> ' + esc(P.c) + '<small>출처: <a href="' + P.u + '" target="_blank" rel="noopener">위키미디어 공용</a> · ' + esc(P.s) + '</small></figcaption></figure>'; }).join('');
  return '<div class="pop prcpop" role="dialog" aria-label="' + esc(p.v) + ' 공정이란?"' + winAttr('prc', p.x, p.y) + '>' +   // 옮기기 · 최대화 · 크기 = 33-win.js
    '<div class="prch"><b>' + esc(p.v) + ' 공정이란?</b><span class="winbs">' + winBtns('prc') + '<button type="button" class="prcx" data-a="prcClose" aria-label="닫기">' + ICO.x + '</button></span></div>' +
    '<div class="prcb"><p class="prcfam"><b>' + esc(F.t || I.f) + '</b>' + esc(F.d || '') + '</p>' +
    '<ol class="prcl">' + row(1, '한 줄로', I.one) + row(2, '어디에 쓰나', I.use) + row(3, '배기 (스크러버)', I.ex + (POH_PRC_GAS[p.v] ? ' · 대표 가스 ' + POH_PRC_GAS[p.v] : '')) + '</ol>' +
    '<figure class="prcfig prcdg">' + pohPrcSvg(I.g) + '<figcaption><b>그림.</b> 웨이퍼 단면 (자른 면) — 왼쪽 = 공정 전, 오른쪽 = 공정 후<span class="prcleg"><span><i style="background:#c4c9d4"></i>실리콘 웨이퍼</span>' + leg + '</span></figcaption></figure>' +
    pics + '</div></div>';
}
ACT.prcClose = function (el, e) { if (e) e.stopPropagation(); closeFloat(); render(); };
var POH_PRC = { Etch: ['Poly', 'Oxide', 'Nitride', 'Metal', 'Contact/Via', 'HARC'], CVD: ['TEOS Oxide', 'SiN', 'W', 'TiN', 'ALD'] };
function pohPrcOpts(p, c) { return POH_PRC[p] ? POH_PRC[p].slice() : []; }   // 12/19 밤 사용자 "CVD 에칭 고르고 그다음 선택하게": Process 안 고르면 목록 없음(섞어 보여 주지 않음)
/* Process(CVD | Etch)에 따라 거르는 칸(공정 · 처리 가스) = Process 안 골랐고 값도 없으면 흐린 "Process 먼저"(고를 수 없음). 이미 적힌 값은 그대로 보여 줌 */
function pohWaitP(v) { return !v; }
function pohWaitHtml(lab) { return '<span class="powaitp" role="note" title="Process (CVD | Etch)를 먼저 고르세요" aria-label="' + esc(lab + ': Process 먼저') + '">Process 먼저</span>'; }
/* 기본 띠 [물리는 Main Tool] 테두리 안 = 장비명 뒤 Process · 공정(그 장비 카드 자료 pjTools[k].p · s/sp 그대로). 같은 장비를 두 모델이 물면 첫 줄에서만 고름 */
function pohToolIdx(T, tool) { if (!tool) return -1; var n = String(tool.t || '').trim(), k = T.indexOf(tool); if (k < 0) for (var j = 0; j < T.length; j++) if (String(T[j].t || '').trim() === n) { k = j; break; } return k; }   // pohTools가 새 배열을 줘서 이름으로 찾음
function pohPair(cls, lab, tip, vcls, vattr, body) { return '<span class="pomdp' + (cls ? ' ' + cls : '') + '"><span class="pomck"' + (tip ? ' title="' + tip + '"' : '') + '>' + lab + '</span><span class="pomcv' + (vcls ? ' ' + vcls : '') + '"' + (vattr || '') + '>' + body + '</span></span>'; }   // 아래 줄 한 짝 = 이름표 + 값(옆으로 흐르다 좁으면 다음 줄)
function pohCell(cls, lab, body, tip) { return '<span class="poc' + (cls ? ' ' + cls : '') + '"><span class="pok"' + (tip ? ' title="' + tip + '"' : '') + '>' + lab + '</span><span class="pocv">' + body + '</span></span>'; }   // 상자 첫 줄 칸 = 이름표(위) + 값(아래)
function pohMtPrc(c, M, i, live, seen) {
  var x = M[i] || {}, mt = String(x.mt || '').trim(), T = pohTools(c), tool = pohMTool(c, M, i), k = pohToolIdx(T, tool), kd = pohKindOf(c);
  if (!tool && !mt) return '';
  if (k < 0) k = T.length;
  var t = tool || { t: mt, p: '', s: '', sp: '' }, L = function (n) { return 'Main Tool ' + (mt || k + 1) + ' ' + n; }, own = function (f) { return live && ui.pohOwn === 'poht-' + c.id + '-' + k + '-' + f; };
  if (seen[k]) { var ro = [t.p, kd === 'scr' ? t.sp : t.s].filter(Boolean).join(' · '); return ro ? pohCell('pomtq', 'Process · 공정', '<span class="pomtp ro" title="같은 Main Tool = 위 줄에서 고침">' + esc(ro) + '</span>') : ''; }
  seen[k] = 1;
  var tag = function (h) { return h.replace(/ data-c="pohToolSet"/g, ' data-mt="' + esc(mt) + '" data-c="pohToolSet"'); };
  var prc = kd === 'scr' ? (own('sp') ? (RDM ? pohTa : pohIn)(c, k, 'sp', t.sp, '공정 이름', 'pots', L('공정'), 'pohToolSet', 'poht', live) : !t.p && !t.sp ? pohWaitHtml(L('공정')) : pohSel(c, k, 'sp', t.sp || '', pohPrcOpts(t.p, c), '', 'pots', L('공정'), 'pohToolSet', 'poht', live, true)) : pohPrcCell(c, k, t, L, own, live);
  /* 수주 105 사용자 "스크러버 골랐을 때 우리 장비가 4 인렛이잖아. 메인툴에서 사용 챔버 수도 하나 선택할 수 있으면 좋겠다. 장비명 다음에" = 스크러버일 때만, 1~6 + 직접 입력, 자동으로 안 채움(빈 칸 = 빨간 느낌표). 저장 pjTools[k].chm(새 칸) */
  var chm = kd === 'scr' ? pohCell('pomtq pochm', '사용 챔버 수', own('chm') ? pohIn(c, k, 'chm', t.chm, '확인 필요', 'pochmi', L('사용 챔버 수'), 'pohToolSet', 'poht', live) : pohSel(c, k, 'chm', t.chm || '', ['1', '2', '3', '4', '5', '6'], '', 'pochms', L('사용 챔버 수'), 'pohToolSet', 'poht', live, true, function (x) { return x + '챔버'; }), 'Main Tool에서 우리 스크러버에 물리는 챔버 수') : '';
  return tag('<span class="pomtp">' + chm + pohCell('pomtq', 'Process', pohSel(c, k, 'p', t.p, pohProcOrd(c), '확인 필요', 'potp', L('Process'), 'pohToolSet', 'poht', live)) + pohCell('pomtq pomtqs', '공정', prc + pohPrcQ(kd === 'scr' ? t.sp : t.s)) + '</span>');   // "○○ 공정이란?" = 공정 드롭다운 바로 아래(12/20 사용자 "이것은 아래에 띄워 줘, 좀 더 쨍한 파란색")   // Process(CVD | Etch) 한 곳 = 여기. 공정 · 처리 가스는 이 값을 따름(12/19 밤 사용자 "CVD 에칭 고르고 그다음 선택")
}
function pohPrcCell(c, i, x, L, own, live) { return own('s') ? (RDM ? pohTa : pohIn)(c, i, 's', x.s, '공정 이름', 'pots', L('공정'), 'pohToolSet', 'poht', live) : !x.p && !x.s ? pohWaitHtml(L('공정')) : pohSel(c, i, 's', x.s, pohPrcOpts(x.p, c), '', 'pots', L('공정'), 'pohToolSet', 'poht', live, true); }
function pohGasOpts(p, c) { return POH_GAS[p] ? POH_GAS[p].slice() : []; }
function pohSel(c, i, f, v, opts, ph, cls, lab, dc, pre, live, own, show) {
  var flat = [], oh = function (x) { return '<option value="' + esc(x) + '"' + (x === v ? ' selected' : '') + '>' + esc(show ? show(x) : x) + '</option>'; };
  opts.forEach(function (x) { if (x && x.g) flat = flat.concat(x.o); else flat.push(x); });
  return '<select class="pgi pgsel' + (cls ? ' ' + cls : '') + (v ? '' : ' need') + '" data-fk="' + pre + '-' + c.id + '-' + i + '-' + f + '" data-id="' + c.id + '" data-k="' + i + '" data-f="' + f + '" data-c="' + dc + '" aria-label="' + esc(lab) + '" title="' + esc(lab + ' 고르기') + '"' + (live ? '' : ' disabled') + '>' +
    (v ? '<option value="">확인 필요</option>' : '<option value="" selected hidden>확인 필요</option>') +   // 목록 안엔 "예:" 없음(사용자 12/19 밤 "왜 드롭다운에 예:가 있어?"), 안 골랐으면 닫힌 칸에만 잘 보이는 색 "확인 필요"("잘 보이는 색으로 확인 필요!")
    opts.map(function (x) { return x && x.g ? '<optgroup label="' + esc(x.g) + '">' + x.o.map(oh).join('') + '</optgroup>' : oh(x); }).join('') +
    pohOwnOpts(own, f, flat, v, oh) + (own ? '<option value="' + POH_OWN + '">직접 입력</option>' : '') + '</select>';
}
/* 직접 입력한 값 기억(사용자 12/19 밤 "한 번이라도 직접 입력한 툴이나 내용들은 다음번에 동일 선택지 드롭다운 누르면 보이게 해줘 밑에"):
 * 칸 종류마다 따로(업체 · PO가 달라도 같은 종류 칸이면 같은 목록) meta().own[종류] = [{v, at}], 최근 것이 위. 대소문자만 다르면 같은 값.
 * 목록 = 기본 선택지 → 가는 구분선 → 내가 적은 값. 지우기 = 그 칸 우클릭 "직접 입력한 값" 메뉴의 삭제하기(목록에서만 빠짐, 이미 저장된 자료는 그대로) */
var POH_OWNK = { t: 'suTeam', mt: 'mt', s: 'prc', sp: 'prc', gs: 'gas', 'in': 'in', ch: 'ch', p: 'proc', cn: 'cn', chL: 'chL', chM: 'chM', chW: 'chW', inl: 'in' };
var POH_OWNLAB = { suTeam: 'Set-up 지원 팀', mt: '물리는 Main Tool', prc: '공정', gas: '처리 가스', 'in': '인렛 수', ch: '채널 수', proc: 'Process', cn: '채널 연결', chL: '채널 위치', chM: '제어', chW: 'Switching' };
/* "직접 입력" 칸 열기 = 한 곳(수주 112). 12/20 사용자 그림 지원 팀 "rown"(세 번째): 고르는 칸에서 "직접 입력"을 고르면 다시 그리면서 고르는 칸이 사라지는데,
 * 브라우저(맥 · 사파리 등)가 목록을 닫으며 초점을 사라진 칸 → 화면 바닥으로 돌려 첫 글자가 허공으로 감 → "Brown" → "rown".
 * 그래서 열 때 글 칸에 초점 · 고치기 상태를 직접 주고, 아래 pohOwnKey가 초점이 글 칸 밖(바닥 · 고르는 칸)에 있을 때 친 글자를 그 칸으로 보냄 */
var pohOwnFresh = '';   // 연 뒤 아직 안 친 직접 입력 칸(초점이 바닥에 떨어져도 첫 글자 = 적힌 값 바꿈, 열 때 골라 둔 것처럼)
function pohOwnOpen(fk) {
  pohOwnFresh = fk; ui.pohOwn = fk; ui.focus = fk; render();
  var q = document.querySelector('[data-fk="' + fk + '"]'); if (!q || (q.tagName !== 'INPUT' && q.tagName !== 'TEXTAREA')) return;
  if (String(q.value).indexOf('\u0001') >= 0) q.value = String(q.defaultValue || '').indexOf('\u0001') >= 0 ? '' : q.defaultValue;   // 표시 글이 글 칸에 보이면 안 됨(수주 128, 한 번 더 막음)
  try { q.focus(); } catch (x) {} if (typeof pohEdit === 'function') pohEdit(q); try { q.select(); } catch (x) {}
}
function pohOwnKey(e) {
  if (!ui.pohOwn || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || !e.key || e.key.length !== 1 || e.isComposing || e.keyCode === 229) return;
  var q = document.querySelector('[data-fk="' + ui.pohOwn + '"]'), a = document.activeElement; if (!q || (q.tagName !== 'INPUT' && q.tagName !== 'TEXTAREA') || a === q) return;
  if (a && a !== document.body && a !== document.documentElement) return;   // 초점이 바닥에 떨어졌을 때만(다른 칸 · 창을 쓰는 중이면 그대로)
  e.preventDefault(); e.stopPropagation();
  try { q.focus(); } catch (x) {} if (typeof pohEdit === 'function') pohEdit(q);
  var fr = pohOwnFresh === ui.pohOwn, s0 = fr ? 0 : q.selectionStart != null ? q.selectionStart : q.value.length, s1 = fr ? q.value.length : q.selectionEnd != null ? q.selectionEnd : q.value.length;
  q.value = q.value.slice(0, s0) + e.key + q.value.slice(s1); try { q.setSelectionRange(s0 + 1, s0 + 1); } catch (x) {}
  q.dispatchEvent(new Event('input', { bubbles: true }));
}
if (typeof window !== 'undefined') window.addEventListener('keydown', pohOwnKey, true);
if (typeof document !== 'undefined') document.addEventListener('input', function (e) { if (e.target && e.target.getAttribute && e.target.getAttribute('data-fk') === pohOwnFresh) pohOwnFresh = ''; }, true);
function pohOwnK(f) { return POH_OWNK[f] || f; }
function pohOwnList(k) { var o = (meta().own || {})[k]; return Array.isArray(o) ? o.filter(function (x) { return x && x.v; }) : []; }
function pohOwnRec(f, v) {
  v = String(v || '').trim(); if (!v) return;
  if (hidOwn) { hidOwn.push(function () { pohOwnRec(f, v); }); return; }   // 다른 앱에 가며 저장하는 쓰다 만 글(20-store.js)
  var k = pohOwnK(f), m = meta(), L = pohOwnList(k).filter(function (x) { return String(x.v).toLowerCase() !== v.toLowerCase(); });
  L.unshift({ v: v, at: now() }); m.own = Object.assign({}, m.own || {}); m.own[k] = L.slice(0, 40); touch('meta', m);
}
function pohOwnOpts(own, f, flat, v, oh) {
  var lo = function (x) { return String(x).toLowerCase(); }, F = flat.map(lo), seen = {}, R = [];
  if (own) pohOwnList(pohOwnK(f)).forEach(function (x) { var k = lo(x.v); if (F.indexOf(k) < 0 && !seen[k]) { seen[k] = 1; R.push(x.v); } });
  if (v && F.indexOf(lo(v)) < 0 && !seen[lo(v)]) R.unshift(v);   // 지금 칸 값(목록 밖)도 그대로 보임
  return R.length ? '<option disabled class="ownsep">──────────</option>' + R.map(oh).join('') : '';
}
if (typeof document !== 'undefined') document.addEventListener('contextmenu', function (e) {
  var el = e.target && e.target.closest && e.target.closest('select.pgsel[data-f]'); if (!el || ui.modal || el.closest('.sudet') || !el.querySelector('option[value="' + POH_OWN + '"]')) return;   // 상세일정 창 안 = 창이 닫히지 않게 이 메뉴는 안 띄움
  var k = pohOwnK(el.getAttribute('data-f')); if (!pohOwnList(k).length) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var z = window.ZM || 1; ui.menu = false; ui.pop = { type: 'own', k: k, x: Math.max(8, Math.min(e.clientX, winW() - 260 * z)), y: Math.max(8, Math.min(e.clientY, winH() - 200 * z)) };
  render();
}, true);
function pohOwnPopHtml(p) {
  var L = pohOwnList(p.k); if (!L.length) return '';
  return '<div class="pop blkpop ownpop" style="left:' + zx(p.x) + 'px;top:' + zx(p.y) + 'px"><div class="ph tx" style="max-width:260px">직접 입력한 값 · ' + esc(POH_OWNLAB[p.k] || p.k) + '</div>' +
    L.map(function (x) { return '<div class="ownr"><span class="ownv">' + esc(x.v) + '</span><button class="pdel" data-a="pohOwnDel" data-v="' + esc(x.v) + '" title="목록에서만 빠짐 (이미 적힌 칸은 그대로)">삭제하기</button></div>'; }).join('') + '</div>';
}
ACT.pohOwnDel = function (el, e) {
  if (e) e.stopPropagation(); var P = ui.pop; if (!P || P.type !== 'own') return;
  var v = String(el.getAttribute('data-v') || '').toLowerCase(), m = meta();
  change(function () { m.own = Object.assign({}, m.own || {}); m.own[P.k] = pohOwnList(P.k).filter(function (x) { return String(x.v).toLowerCase() !== v; }); touch('meta', m); if (!m.own[P.k].length) ui.pop = null; }, '목록에서 뺐어 (Ctrl+Z로 되돌리기)');
};
/* "직접 입력"을 고른 칸 = 그 자리 글 칸(ui.pohOwn). 저장하거나 나가면 다시 고르는 칸(적은 값은 목록에 보임) */
if (typeof document !== 'undefined') document.addEventListener('focusout', function (e) {
  var el = e.target; if (rendering || !ui.pohOwn || !el.getAttribute || el.getAttribute('data-fk') !== ui.pohOwn || !el.isConnected) return;   // 다시 그리느라 빠진 칸(초점이 바닥으로)은 나간 게 아님 → 첫 글자는 pohOwnKey가 새 칸으로(아래 setTimeout도 같은 판단: 옛 칸이 빠지고 새 칸이 있고 초점이 바닥이면 그대로 둠)
  setTimeout(function () { var q = document.querySelector('[data-fk="' + ui.pohOwn + '"]'); var A = document.activeElement; if (!ui.pohOwn || (q && A === q) || (q && q !== el && !el.isConnected && (!A || A === document.body))) return; if (q && (q.tagName === 'INPUT' || q.tagName === 'TEXTAREA') && (CHG[q.getAttribute('data-c')] || CHG.pohToolSet)(q)) return; ui.pohOwn = ''; render(); }, 0);
});
/* GST 모델명 · 판매 수량(사용자 12/19 "위아래로 써. 헷갈리니까" · "GST 모델명" · "판매 수량" · "수량은 총 수량으로"):
 * 작은 표 = 머리 줄(이름표: GST 모델명 · 판매 수량 · 사양 이름, 사양 이름은 눌러서 바꿈) + 모델마다 한 줄(위아래, 칸 맞춤 subgrid) + 맨 아래 [+] · 총 수량
 * 사양: 기타 = 모델별 사양 메모(예: 전면 액세스) */
/* 모델 이름표 = 위에서 고른 제품 따라(사용자 12/19 "GST 칠러 모델명, GST 스크러버 모델명 이렇게") */
/* 칠러 채널 사양 = 칠러 모델 줄 밑(사용자 12/19 밤 "엄밀히 따지면 온도 제어하는 건 메인툴이 아니라 칠러 아님?"):
 * 연결 · 채널별 위치 · 온도 · 제어 · Switching · 확인 필요 = pjMods[i].cn · chT · chL · chM · chW · chQ (chs '1' = 모델 줄에 적은 적 있음).
 * 옛 자료(Main Tool 카드 pjTools[k]에 적던 것)는 그 모델이 물린 카드(없고 모델 하나면 첫 카드)에서 읽음. 옛 칸은 지우지 않음 */
var POH_MCH = ['cn', 'chT', 'chL', 'chM', 'chW', 'chQ'];
function pohMChOf(c, M, i) {
  var x = M[i] || {}; if (x.chs) return x;
  var T = pohToolOf(c, x.mt) || (M.length === 1 && !String(x.mt || '').trim() ? pohTools(c)[0] : null), o = {};
  if (T) POH_MCH.forEach(function (f) { if (T[f] != null && T[f] !== '') o[f] = Array.isArray(T[f]) ? T[f].slice() : T[f]; });
  return o;
}
function pohMChTake(c, M, i) {   // 고치기 전: 옛 자리 값을 모델 줄로 옮겨 놓음
  var x = M[i], S = pohMChOf(c, M, i); if (x.chs) return x;
  POH_MCH.forEach(function (f) { if (S[f] != null) x[f] = Array.isArray(S[f]) ? S[f].slice() : S[f]; }); x.chs = '1'; return x;
}
function pohMChSave(c, el, f, j, v) {
  var lots = pohLots(c), M = pohMods(c, lots), i = parseInt(el.getAttribute('data-k'), 10); if (!M[i]) return false;
  var S = pohMChOf(c, M, i), cur = j == null ? String(S[f] || '') : String((S[f] || [])[j] || '');
  if (f === 'chT') { var lh = pohChSplit(cur), k = el.getAttribute('data-f'); if (lh[k] === v) return false; lh[k] = v; v = lh.lo || lh.hi ? lh.lo + '~' + lh.hi : ''; }
  if (cur === v) return false;
  change(function () { var x = pohMChTake(c, M, i); if (j == null) x[f] = v; else { var A = (x[f] || []).slice(); while (A.length <= j) A.push(''); A[j] = v; x[f] = A; } pohModsPut(c, lots, M); touch('cases', c); });
  return true;
}
CHG.pohMChSet = function (el) {   // 연결(cn) · 확인 필요(chQ) · 채널 위치(chL) · 제어(chM) · Switching(chW)
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), jj = el.getAttribute('data-j'), j = jj == null ? null : parseInt(jj, 10); if (!c || c.closed || !/^(cn|chQ|chL|chM|chW)$/.test(f)) return false;
  var fk = el.getAttribute('data-fk'), sel = '[data-fk="' + fk + '"]', v = keepLine(el.value).trim();
  if (el.value === POH_OWN) { pohOwnOpen(fk); return false; }
  if (ui.pohOwn === fk && el.tagName !== 'SELECT') { ui.pohOwn = ''; pohOwnRec(f, v); }
  var ok = pohMChSave(c, el, f, j, v); if (!ok && ui.pohOwn === '' && el.tagName !== 'SELECT') render(); showSaved(sel, v); return ok;
};
CHG.pohMChTSet = function (el) {   // 채널 온도 [lo] ~ [hi] ℃
  var c = IX.cs[el.getAttribute('data-id')], j = parseInt(el.getAttribute('data-j'), 10); if (!c || c.closed || !(j >= 0) || !/^(lo|hi)$/.test(el.getAttribute('data-f'))) return false;
  var v = keepLine(el.value).trim().replace(/\s*(℃|°C|°|도)$/i, ''), ok = pohMChSave(c, el, 'chT', j, v); showSaved('[data-fk="' + el.getAttribute('data-fk') + '"]', v); return ok;
};
function pohMSel(c, i, j, f, v, opts, ph, lab, live, own) {   // 모델 줄 채널 고르는 칸(비면 "확인 필요")
  var fk = 'pohq-' + c.id + '-' + i + '-' + (j == null ? '' : j) + '-' + f;
  if (own && live && ui.pohOwn === fk) return pohOwnWrap('<input class="pgi poch' + f + '" data-fk="' + fk + '" data-id="' + c.id + '" data-k="' + i + '"' + (j == null ? '' : ' data-j="' + j + '"') + ' data-f="' + f + '" data-c="pohMChSet" value="' + esc(v || '') + '" placeholder="확인 필요" aria-label="' + esc(lab) + '" spellcheck="false" autocomplete="off">');
  return pohSel(c, i, f, v, opts, ph, 'poch' + f, lab, 'pohMChSet', 'pohq', live, own).replace('data-fk="pohq-' + c.id + '-' + i + '-' + f + '"', 'data-fk="' + fk + '"' + (j == null ? '' : ' data-j="' + j + '"')).replace('>비우기</option>', '>확인 필요</option>').replace('<option value="" selected hidden>확인 필요</option>', '<option value="" selected>확인 필요</option>');
}
function pohMIn(c, i, j, f, v, live) {
  return '<input class="pgi pochi' + (v ? '' : ' z') + '" data-fk="pohq-' + c.id + '-' + i + '-' + j + '-' + f + '" data-id="' + c.id + '" data-k="' + i + '" data-j="' + j + '" data-f="' + f + '" data-c="pohMChTSet" value="' + esc(v || '') + '" size="2" inputmode="decimal" aria-label="GST 모델명 ' + (i + 1) + ' 채널 ' + (j + 1) + (f === 'lo' ? ' 낮은' : ' 높은') + ' 온도" spellcheck="false" autocomplete="off"' + pohRO(live) + '>';
}
/* 모델 줄 바로 밑: (2채널 이상) 연결 → 채널 줄 위아래 · 맨 아래 확인 필요. 채널 수를 안 골랐으면 안 그림 */
function pohMChHtml(c, M, i, live) {
  var x = M[i], nC = Math.min(parseInt(pohModSpecV(c, x, 'ch'), 10) || 0, 12); if (!nC) return '';
  var S = pohMChOf(c, M, i), A = S.chT || [], L = function (n) { return 'GST 모델명 ' + (i + 1) + ' ' + n; }, st = '', h = '';
  h += '<span class="pomdl pobrr">'; if (nC >= 2) h += pohPair('', '연결', '채널들이 어디에 물리는지', '', ' data-mr', pohMSel(c, i, null, 'cn', S.cn || '', POH_CN, '', L('채널 연결'), live));
  h += pohPair('w', RD ? '더 확인할 것' : '확인 필요', '채널 사양에서 아직 확인할 것 (메모)', '', ' data-mr', '<textarea rows="1" class="pgi potq pota autoh' + (S.chQ ? '' : ' z') + '" data-fk="pohq-' + c.id + '-' + i + '--chQ" data-id="' + c.id + '" data-k="' + i + '" data-f="chQ" data-c="pohMChSet" placeholder="확인 필요" aria-label="' + esc(L('확인 필요')) + '" spellcheck="false" autocomplete="off"' + pohRO(live) + '>' + esc(S.chQ || '') + '</textarea>');   // 수주 105: 메모 = 줄바꿈 글 칸(12/20 사용자 "…기술팀 확인..." 잘림 그림 "아씨", 99 비고와 같게)
  h += '</span>';   // 12/20 사용자 "너무 세로로 길다" → 연결 · 확인 필요 메모를 한 줄에, 그 아래 채널별 표
  for (var j = 0; j < nC; j++) {
    var lh = pohChSplit(A[j]), LJ = function (n) { return L('채널 ' + (j + 1) + ' ' + n); };
    st += '<span class="pochr" data-mr><span class="pochl">채널 ' + (j + 1) + '</span>' + pohMSel(c, i, j, 'chL', (S.chL || [])[j] || '', POH_CHL, '확인 필요', LJ('위치'), live, true) +
      '<span class="pocht">' + pohMIn(c, i, j, 'lo', lh.lo, live) + '<span class="potil" aria-hidden="true">~</span>' + pohMIn(c, i, j, 'hi', lh.hi, live) + '<span class="pou">℃</span></span>' +
      (RDM ? '<i class="rdcl" aria-hidden="true">제어</i>' : '') + pohMSel(c, i, j, 'chM', (S.chM || [])[j] || '', POH_CHM, '확인 필요', LJ('제어'), live) + (RDM ? '<i class="rdcl" aria-hidden="true">Switching</i>' : '') + pohMSel(c, i, j, 'chW', (S.chW || [])[j] || '', POH_CHW, '확인 필요', LJ('Switching'), live) + '</span>';   // .rdcl = 새 디자인 폰 배치(한 채널 두 줄)에서 둘째 줄 칸 앞 이름표. 그 밖에서는 안 보임
  }
  h += '<span class="pobrr pochw">' + '<span class="pochs" role="group" aria-label="' + esc(L('채널별 위치 · 온도 · 제어 · Switching')) + '"><span class="pochh" aria-hidden="true"><span class="pochk0">채널별</span><span>위치</span><span>온도</span><span>제어</span><span>Switching</span></span>' + st + '</span></span>';   // 12/20 사용자 "BRANCH 써서 안으로 밀어 넣고 · 밑에놈답게": "채널별"은 표 머리 첫 칸, 채널 1 · 2는 그 밑 가지로 한 단계 더
  return '<span class="pomch" role="group" aria-label="' + esc((x.m || L('')) + ' 채널 사양') + '">' + h + '</span>';
}
/* 스크러버 사양 = 스크러버 모델 줄 오른쪽 가지(사용자 12/19 밤 "인렛은 스크러버에 인렛이 있는 거 아님?", 칠러와 같은 규칙):
 * 처리 가스 pjMods[i].gs · 세정 가스(NF3) 포함 nf · 인렛 수 in(모델 줄 그 값, 하나) · 총 배기량 slm. scs '1' = 모델 줄에 적은 적 있음.
 * 옛 자료(Main Tool 카드 pjTools[k].s · nf3 · slm)는 그 모델이 물린 카드(없고 모델 하나면 첫 카드)에서 읽음. 옛 칸은 지우지 않음 */
function pohMTool(c, M, i) { var x = M[i] || {}; return pohToolOf(c, x.mt) || (M.length === 1 && !String(x.mt || '').trim() ? pohTools(c)[0] : null); }
function pohMScOf(c, M, i) {
  var x = M[i] || {}; if (x.scs) return { gs: x.gs || '', nf: x.nf || '', slm: x.slm || '' };
  var T = pohMTool(c, M, i) || {}; return { gs: T.s || '', nf: T.nf3 ? '1' : '', slm: T.slm || '' };
}
function pohMScSave(c, i, f, v) {
  var lots = pohLots(c), M = pohMods(c, lots); if (!M[i]) return false;
  var S = pohMScOf(c, M, i); if (String(S[f] || '') === v) return false;
  change(function () { var x = M[i]; if (!x.scs) { x.gs = S.gs; x.nf = S.nf; x.slm = S.slm; x.scs = '1'; } x[f] = v; pohModsPut(c, lots, M); touch('cases', c); });
  return true;
}
CHG.pohMScSet = function (el) {   // 처리 가스(gs) · 총 배기량(slm)
  var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10), f = el.getAttribute('data-f'); if (!c || c.closed || !(i >= 0) || !/^(gs|slm)$/.test(f)) return false;
  var fk = el.getAttribute('data-fk'), sel = '[data-fk="' + fk + '"]', v = keepLine(el.value).trim();
  if (el.value === POH_OWN) { pohOwnOpen(fk); return false; }
  if (f === 'slm') v = v.replace(/\s*slm$/i, '').replace(/[^\d.,]/g, '');   // 숫자만
  if (ui.pohOwn === fk && el.tagName !== 'SELECT') { ui.pohOwn = ''; pohOwnRec(f, v); }
  var ok = pohMScSave(c, i, f, v); if (!ok && el.tagName !== 'SELECT') render(); showSaved(sel, v); return ok;
};
CHG.pohMScChk = function (el) { var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10); if (!c || c.closed || !(i >= 0)) return false; return pohMScSave(c, i, 'nf', el.checked ? '1' : ''); };
/* 최대 처리 용량(SLM, pjMods[i].cap): 총 배기량이 있고 용량 < 총 배기량 × 1.2면 칸 바로 밑 빨간 글(12/19 밤 사용자, 문구는 코디가 뜻 맞게 고친 것) */
var POH_CAPW = '최대 처리 용량 여유가 총 배기량 대비 20% 미만입니다';
/* 스크러버 방식(사용자 12/19 밤 "모델명 옆 괄호 열고 작은 글씨로 burn-wet · wet · plasma 드롭다운"): pjMods[i].w, 비면 스펙 탭 값, 안 골랐으면 흐린 (방식) */
function pohWSel(c, i, x, L, live) {   // 12/20 사용자 "어떤 방식의 스크러버인지 한눈에" → 모델명 바로 옆 제 칸(이름표 "방식"), 안 골랐으면 다른 고르는 칸처럼 "확인 필요"
  var fk = 'pohm-' + c.id + '-' + i + '-w', v = String(x.w || '') || specVal(x, 'w'), lab = L + ' 스크러버 방식';
  if (live && ui.pohOwn === fk) return '<span class="pomw">' + (RDM ? pohTa : pohIn)(c, i, 'w', x.w, '방식 이름', 'pomwin', lab, 'pohModSet', 'pohm', live) + '</span>';
  return '<span class="pomw' + (v ? '' : ' z') + '"><select class="pgi pgsel pomwsel' + (v ? '' : ' need') + '" data-fk="' + fk + '" data-id="' + c.id + '" data-k="' + i + '" data-f="w" data-c="pohModSet" aria-label="' + esc(lab) + '" title="' + esc(lab + ' 고르기') + '"' + (live ? '' : ' disabled') + '><option value="" hidden' + (v ? '' : ' selected') + '>확인 필요</option>' + (v ? '<option value="">확인 필요</option>' : '') +
    specWOpts(v).map(function (o) { return '<option value="' + esc(o) + '"' + (v === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '<option value="' + POH_OWN + '">직접 입력</option></select>' + specDot(x, 'w') + '</span>';
}
function pohCapCell(c, M, i, x, L, live) {   // 아래 줄(이름표 | 값) 한 줄
  var cap = x.cap || specVal(x, 'cap'), cv = pohNum(cap), sv = pohNum(pohMScOf(c, M, i).slm), low = cv != null && sv != null && cv < sv * 1.2;
  var inp = pohIn(c, i, 'cap', cap, '확인 필요', 'pomcap', L + ' 최대 처리 용량 (SLM)', 'pohModSet', 'pohm', live).replace('class="pgi', 'inputmode="decimal" class="pgi');
  if (low) inp = inp.replace('<input ', '<input aria-invalid="true" ');
  return pohPair('', '최대 처리 용량', '파는 스크러버 최대 처리 용량', 'pocap', '', '<span class="dcol"><span class="poslm">' + inp + '<span class="pou">SLM</span>' + specDot(x, 'cap') + '</span>' + (low ? '<span class="dwarn" role="note">' + POH_CAPW + '</span>' : '') + '</span>');
}
/* 총 배기량(slm) = Main Tool 쪽 값(챔버 모두 합친 배기량, 12/19 밤 사용자) → [물리는 Main Tool] 테두리 안. 저장은 예전 그대로 pjMods[i].slm. 최대 처리 용량보다 크면 칸 밑 빨간 글 */
function pohMSlm(c, M, i, live) {   // [물리는 Main Tool] 상자 아래 줄(이름표 | 값)
  var x = M[i] || {}, S = pohMScOf(c, M, i), L = function (n) { return 'GST 모델명 ' + (i + 1) + ' ' + n; };
  return pohPair('', '총 배기량', 'Main Tool 챔버를 모두 합친 배기량', 'poslmw', '', '<span class="poslm"><input class="pgi potslm' + (S.slm ? '' : ' z') + '" data-fk="pohq-' + c.id + '-' + i + '--slm" data-id="' + c.id + '" data-k="' + i + '" data-f="slm" data-c="pohMScSet" value="' + esc(S.slm) + '" size="' + Math.max(3, String(S.slm || '').length) + '" placeholder="확인 필요" inputmode="decimal" aria-label="' + esc(L('Main Tool 총 배기량 (slm)')) + '" spellcheck="false" autocomplete="off"' + pohRO(live) + '><span class="pou">SLM</span></span>');
}
function pohMScHtml(c, M, i, live) {
  var x = M[i], S = pohMScOf(c, M, i), tool = pohMTool(c, M, i), T = tool || {}, p = T.p || '', L = function (n) { return 'GST 모델명 ' + (i + 1) + ' ' + n; }, h = '';
  var TT = pohTools(c), k = pohToolIdx(TT, tool); if (k < 0) k = TT.length; var mt = String(x.mt || '').trim(), dup = false; for (var j = 0; j < i; j++) if (tool && pohToolIdx(TT, pohMTool(c, M, j)) === k) dup = true;
  var proc = '';   // Process(CVD | Etch)는 [물리는 Main Tool] 테두리 안 한 곳에서만 고름(12/19 밤 사용자), 처리 가스는 그 값을 따름
  var gfk = 'pohq-' + c.id + '-' + i + '--gs';
  var gas = live && ui.pohOwn === gfk ? pohOwnWrap('<input class="pgi pomgs" data-fk="' + gfk + '" data-id="' + c.id + '" data-k="' + i + '" data-f="gs" data-c="pohMScSet" value="' + esc(S.gs) + '" placeholder="확인 필요" aria-label="' + esc(L('처리 가스')) + '" spellcheck="false" autocomplete="off">') :
    !p && !S.gs ? pohWaitHtml(L('처리 가스')) : pohSel(c, i, 'gs', S.gs, pohGasOpts(p, c), '', 'pomgs', L('처리 가스'), 'pohMScSet', 'pohq', live, true).replace('data-fk="pohq-' + c.id + '-' + i + '-gs"', 'data-fk="' + gfk + '"');
  /* 수주 105 (사용자 "처리 가스는 장비명 · 공정 입력하면 되는 거 아니야? 공정 선택하라고 하고, 공정을 — 해 버리면 얘도 — · 세정 가스 포함인지만 살려 둬"):
   * 처리 가스 = Main Tool 공정을 따라 읽기만(POH_PRC_GAS). 공정 없음 = "공정을 선택하세요 →", 공정 느낌표 없앰 = "—". 가스를 정할 수 없는 공정(ALD · 직접 입력)은 예전처럼 고르는 칸. 옛 S.gs 저장 값은 그대로 둠 */
  var spv = String(T.sp || '').trim(), gfix = POH_PRC_GAS[spv];
  if (!(live && ui.pohOwn === gfk)) {
    if (gfix) gas = '<span class="pogsro" title="Main Tool 공정(' + esc(spv) + ')에 따라 정해짐 · 공정을 바꾸면 따라 바뀜">' + esc(gfix) + '</span>';
    else if (!spv) gas = tool && k < TT.length && bangIsOff(c, 'poht-' + k + '-sp') ? '<span class="pogsro z">—</span>' : '<span class="pogswait" title="처리 가스는 Main Tool 공정에 따라 정해짐">공정을 선택하세요 →</span>';
  }
  h += pohPair('', '처리 가스', '스크러버가 처리하는 가스 (Main Tool 공정에 따라)', '', ' data-mr', proc + gas +
    (p === 'CVD' || S.nf ? '<label class="pochk' + (S.nf ? ' on' : '') + '"><input type="checkbox" class="pgchk" data-fk="pohq-' + c.id + '-' + i + '--nf" data-id="' + c.id + '" data-k="' + i + '" data-f="nf" data-c="pohMScChk"' + (S.nf ? ' checked' : '') + (live ? '' : ' disabled') + '>세정 가스(NF3) 포함</label>' : ''));
  return '<span class="pomch pomsc" role="group" aria-label="' + esc((x.m || L('')) + ' 스크러버 사양') + '">' + h + '</span>';
}
/* 가격(사용자 12/19 밤 "단가 넣을 테니까 수량이랑 같이 해서 총계는 나타나게"): 모델 줄마다 단가 pjMods[i].up(USD, 숫자만 저장) → 금액 = 단가 × 판매 수량, 맨 아래 총액 */
function pohNum(v) { var s = String(v == null ? '' : v).replace(/[^\d.]/g, ''); return s && !isNaN(+s) ? +s : null; }
function pohMoney(v) { var n = pohNum(v); return n == null ? '' : n.toLocaleString('en-US', { maximumFractionDigits: 2 }); }
function pohSub(x) { var u = pohNum(x.up), q = qtyBare(x.q); return u == null || !/^\d+$/.test(q) ? null : u * +q; }
/* P\u004f 합계(12/20 사용자 "아예 우측 넓은 데로 빼든가"): 모델 표 오른쪽 빈 곳에 요약 칸 = 머리 띠 "P\u004f 합계" + 총 수량 · 총 금액(USD).
 * 처음 보는 사람도 P\u004f 전체 합인 게 보이게 띠 작은 글 = "모델 1~n번 합". 값이 없으면 "—"(칸 자리는 그대로). 단가 · 수량이 빈 모델은 빼고 더하고 번호로 알림.
 * 자리 = 표 오른쪽 끝(카드 머리 P\u004f 종류와 같은 세로줄), 나란히 안 들어가면 "+ 모델 추가" 줄 오른쪽(52-sjap.js pohBrFit .sb)
 * 수주 97(12/20 사용자 "칸에 맞는 사이즈로 늘려 · 조금 더 구분되게 · 밑에 단가 있지 좌측에? 화살표 쭉 이어서 일로 이어진다 느낌으로"):
 *   테 두른 상자가 기본 칸 오른쪽 높이 전체(표 머리 띠 ~ "+ 모델 추가" 줄). 안 = 모델마다 한 줄(번호 · 모델명 · 수량 · 금액)을 왼쪽 그 모델 금액과 같은 높이에(엑셀 합계처럼 옆으로 읽힘).
 *   맨 아래 가는 선 밑 합계(수량 · 금액 같은 세로줄). 금액 → 줄 화살표는 사용자 "화살표만 없애자"로 수주 99에서 뺌(줄 높이 맞춤은 그대로). 좁아서 .sb면 한 줄 요약만 */
function pohSumHtml(M) {
  var tot = pohTotal(M), sum = 0, any = 0, miss = [], why = {};
  M.forEach(function (x, i) { var v = pohSub(x); if (v == null) { if (x.m || x.q) { miss.push(i + 1); why[pohNum(x.up) == null ? 'u' : 'q'] = 1; } } else { any = 1; sum += v; } });
  var n = M.length, W = why.u && why.q ? '단가 · 수량' : why.q ? '수량' : '단가';
  var it = M.map(function (x, i) {   // 모델 한 줄 = 번호 · 모델명 · 수량 · 금액. 자리(높이)는 52-sjap.js pohFlow가 왼쪽 그 모델 금액 높이에 맞춤
    var v = pohSub(x), has = !!(x.m || x.q), q = qtyBare(x.q), a = v != null ? '$' + pohMoney(v) : !has ? '—' : pohNum(x.up) == null ? '단가 없음' : '수량 없음';
    return '<i class="posgap" aria-hidden="true"></i><span class="posit' + (v != null ? '' : has ? ' miss' : ' z') + '" data-i="' + i + '"><b class="posno">' + (i + 1) + '</b><span class="posnm">' + esc(String(x.m || '').trim() || '—') + '</span>' +
      '<span class="posq">' + (q ? esc(q) + '대' : '—') + '</span><span class="posa">' + a + '</span></span>';
  }).join('');
  return '<span class="posum" role="group" aria-label="P\u004f 합계">' +
    '<span class="pobnd"><b>P\u004f 합계</b><small>' + (n > 1 ? '모델 1~' + n + '번 합' : '모델 1번') + '</small></span>' +
    '<span class="posl">' + it + '</span>' +
    '<span class="post"><span class="posr potot' + (tot ? '' : ' z') + '"><span class="posk">합계</span><b class="posv">' + (tot || '—') + '</b></span>' +
    '<span class="posr poamt' + (any ? '' : ' z') + '" title="모델마다 단가 × 판매 수량을 더한 값"><b class="posv">' + (any ? 'USD ' + pohMoney(sum) : '—') + '</b></span>' +
    (any && miss.length ? '<small class="poamtm">' + miss.join(' · ') + '번 모델 빠짐 (' + W + ' 없음)</small>' : '') + '</span></span>';
}
function pohModLab(kind) { return kind === 'chi' ? 'GST 칠러 모델명' : kind === 'scr' ? 'GST 스크러버 모델명' : kind === 'parts' ? 'GST 파츠명' : 'GST 모델명'; }
var POH_EX = { m: '확인 필요', q: '확인 필요', 'in': '확인 필요', ch: '확인 필요', u: '확인 필요', x: '확인 필요' };
/* 모델 표(12/20 사용자, 수주 73 → 74):
 * 73 "여기까지가 우리 장비, 여기까지가 Main Tool 이게 딱 안 보여 · 아무것도 모르는 사람이 봐도" → 우리 장비 ↔ Main Tool을 가름.
 * 74 "이런 식으로 할 거면 차라리 하나의 큰 박스로 묶어"(손그림: 제목 한 번, 안에 1 · 2 번호 줄 + 화살표, 줄 사이 가로 선) · "박스 안 그리고도 구분만 되면 안 쓰는 게 더 나아" ·
 *    "세상 모든 건 웬만하면 넘버링" · "Main Tool도 높이 같게" · "너무 세로로 길다, 비고는 옆으로 옮겨, 단가만 내리고":
 *   표 하나 = 머리 띠 둘(왼쪽 "우리 장비 · GST가 파는 …" / 오른쪽 "물리는 Main Tool · 우리 장비가 연결되는 공정 장비", 제목은 한 번만) + 모델마다 한 줄, 줄 사이 가는 선.
 *   한 줄 = [번호] [우리 장비 칸] ──연결──→ [Main Tool 칸]. 두 쪽은 같은 줄이라 높이가 같음. 안쪽 상자 테는 없음(머리 띠 폭 + 화살표가 경계).
 *   우리 장비 쪽: 첫 줄(크게, 이름표 위 · 값 아래) = 모델명 · 방식 · 인렛(채널) 수 × 판매 수량 · 비고 / 다음 줄 = 사양(옆으로 흐름) / 맨 아래 = 단가(= 금액)만.
 *   Main Tool 쪽: 장비명 · Process · 공정 / 총 배기량.
 * 12/19 규칙 그대로: 단가 · 금액은 우리 장비 쪽("메인툴 단가야?") · 금액은 단가 칸 바로 밑 작게 · 챔버 수 칸 없음 · 칠러 채널 사양 / 스크러버 처리 가스는 우리 장비 쪽.
 * 아주 좁아서 두 쪽이 나란히 안 들어가면 위아래로(.st = 52-sjap.js pohBrFit), 화살표는 아래로 */
/* 새 디자인(suju/new/ 168r3): 모델 표 = 진짜 표 — 칸 이름은 줄마다 되풀이하지 않고 머리 줄에 한 번(.rdmh). 칸 자리는 css/rd/30-sheet.css 의 격자 이름(h-m · h-q …)과 짝 */
function rdModHead(kind, K) {
  var c = function (k, t) { return '<i class="h-' + k + '">' + t + '</i>'; };
  return '<span class="rdmh" aria-hidden="true">' + c('no', 'No.') + c('m', pohModLab(kind)) + (kind === 'scr' ? c('w', '방식') : '') + K.map(function (k) { return c('sp', POH_SPLAB[k]); }).join('') + c('q', '판매 수량') + c('up', '단가 (USD)') + c('amt', '금액') + c('x', '비고') +
    c('ar', '') + c('mt', '장비명') + (kind === 'scr' ? c('chm', '사용 챔버 수') : '') + c('p', 'Process') + c('s', '공정') + '</span>';
}
/* 새 디자인(168r3): 표의 칸 폭은 정해 둔 값이 기본(P\u004f 끼리 세로줄이 맞음). 이름이 긴 P\u004f 만 그 표의 모델명 · 장비명 · PLM Code 칸을 글 길이만큼 넓힘 — 값이 잘려 안 보이지 않게(12/17 "값 자르지 말기").
 * 넓힌 만큼 비고 칸이 줄어듦. 비고가 100 밑으로 좁아질 만큼 길면(.rdx) 비고를 모델마다 맨 아래 한 줄로 내리고 그 자리를 다 씀. ② 선적은 모델 고르는 칸만 넓힘(도착지 칸이 줄어듦).
 * 글 폭은 캔버스로 잼(화면을 다시 재지 않음). 칸 숫자는 폭이 같은 숫자(tabular-nums)라 0 으로 바꿔 잼. 글꼴이 늦게 오면 rdFitAgain 이 다시 맞춤.
 * 넓힐 자리도 모자라면 칸 안에서 줄을 바꿔 끝까지 보임(174r10): 모델명 · 장비명 직접 입력 = 글 칸(pohTa), 고르는 칸 = css/rd/30-sheet.css select.pgi */
var RD_CV, RD_FF, RD_TXC = {}, RD_FIT = { chi: [150, 136, 142, 96, 104], scr: [130, 112, 104, 84, 94], etc: [150, 140, 208, 96, 104] };   // [모델명 칸 · 장비명 칸 · 비고 칸(정보 표 1144 일 때) · 단가 칸 · 금액 칸] = css/rd/30-sheet.css --gm 과 짝
function rdTxW(s, wt) {
  s = String(s == null ? '' : s).trim().replace(/\d/g, '0'); if (!s || typeof document === 'undefined') return 0;
  var k = wt + s; if (RD_TXC[k] != null) return RD_TXC[k];
  if (!RD_CV) RD_CV = document.createElement('canvas').getContext('2d');
  if (!RD_FF) RD_FF = (document.body && getComputedStyle(document.body).fontFamily) || 'sans-serif';
  RD_CV.font = wt + ' 13px ' + RD_FF;
  return (RD_TXC[k] = RD_CV.measureText(s).width);
}
function rdFit(c, lots, el) {   // el = 지금 치고 있는 칸(그 글도 같이 잼)
  var B = RD_FIT[pohKindOf(c)] || RD_FIT.etc, mw = 0, tw = 0, pw = 0, uw = 0, aw = 0, ef = el ? el.getAttribute('data-f') || '' : '', ei = el ? +el.getAttribute('data-k') : -1;
  if (ef === 'm') mw = rdTxW(el.value, 600); else if (ef === 'mt') tw = rdTxW(el.value, 600); else if (/^p\d+$/.test(ef)) pw = rdTxW(el.value, 500);
  pohMods(c, lots).forEach(function (x, i) {
    var up = ei === i && ef === 'up' ? el.value : x.up, a = pohSub({ up: up, q: ei === i && ef === 'q' ? el.value : x.q }); uw = Math.max(uw, rdTxW(pohMoney(up), 500)); if (a != null) aw = Math.max(aw, rdTxW('= $' + pohMoney(a), 600));   // 단가 · 금액은 늘 한 줄로 다 보임(r20, 검사 F237: 끝자리가 잘려 다른 금액으로 읽혔음)
    mw = Math.max(mw, rdTxW(x.m, 600)); tw = Math.max(tw, rdTxW(x.mt, 600));
    (Array.isArray(x.plm) ? x.plm : []).forEach(function (v) { pw = Math.max(pw, rdTxW(v, 500)); });
  });
  var ex = Math.max(0, Math.ceil(mw) + 21 - B[0]), et = Math.max(0, Math.ceil(tw) + 33 - B[1]), eu = Math.max(0, Math.ceil(uw) + 21 - B[3]), ea = Math.max(0, Math.ceil(aw) + 18 - B[4]), sum = ex + et, wide = sum + eu + ea > B[2] - 100, room = Math.max(0, (wide ? B[2] : B[2] - 100) - eu - ea);   // 모델명: 좌우 여백 14 · 테 2 · 칸 여백 2 · 여유 3 / 장비명(고르는 칸): ▾ 자리 12 더
  if (sum > room) { ex = Math.floor(ex * room / sum); et = Math.floor(et * room / sum); }
  return { x: wide, ml: mw > 150, mx: ex, tx: et, ux: eu, ax: ea, lx: Math.min(90, Math.max(0, Math.ceil(mw) + 31 - 114)), pw: Math.min(200, Math.ceil(pw) + 20) };   // ml = 폰 배치에서 모델명이 채널 수 옆에 못 들어갈 만큼 긺(.rdml → 모델명이 한 줄을 다 씀)   // ② 선적의 모델 고르는 칸(기본 114) · PLM Code 칸(기본 96)
}
function rdFitCss(f) { return (f.mx ? '--rd-mx:' + f.mx + 'px;' : '') + (f.tx ? '--rd-tx:' + f.tx + 'px;' : '') + (f.ux ? '--rd-ux:' + f.ux + 'px;' : '') + (f.ax ? '--rd-ax:' + f.ax + 'px;' : '') + (f.lx ? '--rd-lx:' + f.lx + 'px;' : '') + (f.pw > 96 ? '--rd-pw:' + f.pw + 'px;' : ''); }
function rdFitAgain() {   // 글꼴(Pretendard)이 온 뒤: 먼저 잰 폭은 임시 글꼴 것이라 다시 재서 그 자리에서 고침(다시 그리지 않음)
  if (!RDM || typeof document === 'undefined') return;
  RD_TXC = {}; RD_FF = '';
  [].forEach.call(document.querySelectorAll('.main.rdon .poh[data-id]'), function (el) { rdFitEl(el); });
}
function rdFitEl(el, ta) {
  var c = IX.cs[el.getAttribute('data-id')]; if (!c) return;
  var f = rdFit(c, pohLots(c), ta), st = rdFitCss(f); if ((el.getAttribute('style') || '') === st && el.classList.contains('rdx') === f.x) return false;
  if (st) el.setAttribute('style', st); else el.removeAttribute('style');
  el.classList.toggle('rdx', f.x); el.classList.toggle('rdml', f.ml); el.classList.toggle('rdul', !!(f.ux + f.ax)); return true;
}
/* 모델명 · 장비명 · PLM Code · 단가 · 수량을 치는 동안에도 칸이 글 길이만큼 바로 넓어짐(r19, 검사 F184: 치는 동안엔 좁은 칸에 대여섯 줄로 쌓이다가 Enter 하면 표가 한꺼번에 움직였음). 그만두면(Esc) 저장된 값대로 */
if (RD && typeof document !== 'undefined') (function () {
  function hit(e) { var t = e.target; return RDM && !rendering && t && /^(TEXTAREA|INPUT)$/.test(t.tagName) && t.matches('.pomm,.pommt,.poplmi,.pomup,.pomq') ? t : null; }
  function go(t, live) { var p = t.closest('.poh[data-id]'); if (p && rdFitEl(p, live ? t : null)) [].forEach.call(p.querySelectorAll('textarea.autoh'), function (x) { autoH(x); }); }
  document.addEventListener('input', function (e) { var t = hit(e); if (t) go(t, true); });
  document.addEventListener('keyup', function (e) { if (e.key !== 'Escape') return; var t = hit(e); if (t) go(t, true); });
  document.addEventListener('focusout', function (e) { var t = hit(e); if (t) setTimeout(function () { if (t.isConnected && document.activeElement !== t) go(t, false); }, 0); });
})();
function pohModsHtml(c, lots, kind, live) {
  var M = pohMods(c, lots), del = live && M.length > 1, TN = pohUniq(pohTools(c).map(function (x) { return String(x.t || '').trim(); }));   // 물리는 Main Tool 목록 = 아래 카드 장비명
  var K = pohSpecKeys(kind), thing = kind === 'parts' ? '파츠' : '장비', kn = kind === 'chi' ? '칠러' : kind === 'scr' ? '스크러버' : thing;
  var h = '<span class="pomods' + (kind === 'chi' ? ' chi' : kind === 'scr' ? ' scr' : '') + '" role="group" aria-label="GST 모델명 · 판매 수량"><span class="pombx">' +
    '<span class="pomhd"><span class="pomgt g"><b>우리 ' + thing + '</b><small>GST가 파는 ' + kn + '</small></span><span class="pomgt t"><b>물리는 Main Tool</b><small>우리 ' + thing + '가 연결되는 공정 장비</small></span></span>' + (RDM ? rdModHead(kind, K) : ''), seenT = {};
  M.forEach(function (x, i) {
    var L = 'GST 모델명 ' + (i + 1), mfk = 'pohm-' + c.id + '-' + i + '-mt';
    var spec = K.map(function (k) {
      var v = pohModSpecV(c, x, k), fk = 'pohm-' + c.id + '-' + i + '-' + k, lab = L + ' ' + POH_SPLAB[k];
      return pohCell('posp', POH_SPLAB[k], (live && ui.pohOwn === fk ? pohIn(c, i, k, v, k === 'ch' ? '확인 필요' : '확인 필요', 'posn', lab, 'pohModSet', 'pohm', live) : pohSel(c, i, k, v, k === 'ch' ? POH_CHN : POH_INL, '', 'posn', lab, 'pohModSet', 'pohm', live, true, k === 'ch' ? pohChTxt : pohInlTxt)) + specDot(x, k), '파는 장비 사양');   // 그림 없음(사용자 12/19 밤 "그림이 영 아니다, 케이크 같아"), 숫자만
    }).join('');
    var det = (kind === 'scr' ? pohCapCell(c, M, i, x, L, live) : '') + (kind === 'chi' ? pohMChHtml(c, M, i, live) : kind === 'scr' ? pohMScHtml(c, M, i, live) : '');   // 칠러 채널 사양 · 스크러버 최대 처리 용량 · 처리 가스 = 우리 장비 쪽
    var note = pohCell('pomxc', '비고', pohTa(c, i, 'x', x.x || specVal(x, 'x'), '확인 필요', 'pomx', L + ' 비고', 'pohModSet', 'pohm', live) + specDot(x, 'x'), '모델별 메모');   // 비고 = 예전 특이사양 칸 pjMods[i].x 그대로. 12/20 사용자 "비고는 옆으로 옮겨"
    var price = pohPair('pompr', '단가 (USD)', 'GST 모델 한 대 값 (USD)', 'popr', '', pohIn(c, i, 'up', pohMoney(x.up), '확인 필요', 'pomup', L + ' 단가 (USD)', 'pohModSet', 'pohm', live) +
      (pohSub(x) != null ? '<span class="posub" title="판매 수량 × 단가">= $' + pohMoney(pohSub(x)) + '</span>' : ''));   // 금액 = 단가 칸 한 칸 아래 작게(12/19 밤 사용자 "한 칸 아랫줄"), 수량 1이어도 늘 보임. 12/20 "단가만 내리고"
    h += '<span class="pomc' + (x.m || x.q ? '' : ' z') + '" data-pgr="m">' +
      '<span class="pomg" role="group" aria-label="우리 ' + thing + ' ' + (i + 1) + '"><b class="pomno" title="' + (i + 1) + '번 모델">' + (i + 1) + '</b><span class="pombd">' +
        '<span class="pomhl">' + pohCell('pomcl', pohModLab(kind), (RDM ? pohTa : pohIn)(c, i, 'm', x.m, POH_EX.m, 'pomm', L, 'pohModSet', 'pohm', live)) +
          (kind === 'scr' ? pohCell('pomwc', '방식', pohWSel(c, i, x, L, live), '스크러버 방식 (Burn-Wet · Plasma-Wet …)') : '') + spec +
          pohCell('pomcl pomqc', '판매 수량', pohIn(c, i, 'q', x.q, POH_EX.q, 'pomq', L + ' 판매 수량', 'pohModSet', 'pohm', live) + '<span class="pou pomqu">대</span>') + note + '</span>' +
        (det ? '<span class="pomdt pombr">' + (kind === 'chi' ? det : '<span class="pobrr">' + det + '</span>') + '</span>' : '') + pohPlmBase(c, x, i, live, L) + '<span class="pomdt pomprw">' + price + '</span></span></span>' +
      '<span class="poar" aria-hidden="true"><small>연결</small><svg width="46" height="12" viewBox="0 0 46 12"><path d="M1 6h42M37 1.5 43.5 6 37 10.5"/></svg><em>물리는 Main Tool</em></span>' +
      '<span class="pomt" role="group" aria-label="' + esc(L) + ' 물리는 Main Tool">' +
        '<span class="pomhl">' + pohCell('pomtn', '장비명', live && ui.pohOwn === mfk ? (RDM ? pohTa : pohIn)(c, i, 'mt', x.mt, '확인 필요', 'pommt', L + ' 물리는 Main Tool', 'pohModSet', 'pohm', live) : pohSel(c, i, 'mt', x.mt || '', TN, '', 'pommt', L + ' 물리는 Main Tool', 'pohModSet', 'pohm', live, true), '이 모델이 물리는 Main Tool 이름') + pohMtPrc(c, M, i, live, seenT) + '</span>' +
        (kind === 'scr' ? '<span class="pomdt pombr"><span class="pobrr">' + pohMSlm(c, M, i, live) + '</span></span>' : '') + '</span>' +
      (del ? '<button type="button" class="pohx" data-a="pohModDel" data-id="' + c.id + '" data-k="' + i + '" title="이 모델 빼기" aria-label="' + L + ' 빼기" tabindex="-1">' + ICO.x + '</button>' : '') + '</span>';
  });
  var ft = (live ? '<button type="button" class="poadd" data-a="pohModAdd" data-id="' + c.id + '" title="GST 모델 하나 더 (아래 줄에)" aria-label="GST 모델 더하기">+ 모델 추가</button>' : '') + pohChk(c, 'pjMods');   // 표 바로 밑 = "+ 모델 추가"만
  return h + '</span>' + pohSumHtml(M) + (ft ? '<span class="pomft">' + ft + '</span>' : '') + '</span>';
}
var POH_DEX = { pjShip: '확인 필요', date: '확인 필요', pjEta: '확인 필요' };   // 선적 줄 날짜 칸 흐린 예시(사용자 12/19 "예: ~~~ 이런 식으로 연하게")
/* 판매 구도 · Deliver to = 선적 칸 맨 아래(12/20 사용자 "기본이 아니라 선적 제일 아랫부분에" · "딜리버랑 고객사 명확히 영역 구분 · 애매하게 붙어 있어서 가독성 떨어져" ·
 *   "GST → 고객사 이렇게 딱 판매 구도 드러나게 · 고객사가 엔드유저와 일치하지 않을 수 있으니 엔드유저는 동일 또는 직접 입력, 드롭다운 · 중요한 건 화살표로 구도가 드러나는 것").
 * 두 영역 = 머리 띠 둘(판매 구도 | Deliver to, 모델 표 머리 띠와 같은 모양) + 띠 아래 칸 한 줄.
 * 판매 구도: [GST] ─판매→ 고객사 [ ] · End-user [고객사와 동일 ▾]  →  다르면 [GST] ─판매→ 고객사 [ ] ─재판매→ End-user [이름 ▾] (머리 띠 작은 글 = 직접 판매 / 3자 무역).
 * End-user = 고객사와 동일(c.pjEuSame '1', 새 칸) | 직접 입력(c.pjEndU). 예전 자료는 그대로 읽음: End-user가 고객사와 같으면(대소문자 무시) 동일, 다르면 직접 입력. 안 고르면 확인 필요 + 느낌표.
 * Deliver to: 국가명 › 도시명 › 공장명 › 팹명(큰 곳 → 작은 곳). "고객사" 이름표 금지 · 안 적은 값 자동으로 안 채움 그대로 */
function pjEuSame(c) { var A = String(c.pjAgent || '').trim(), E = String(c.pjEndU || '').trim(); return c.pjEuSame === '1' || !!(A && E && A.toLowerCase() === E.toLowerCase()); }
function pjEuName(c) { return pjEuSame(c) ? String(c.pjAgent || '').trim() : String(c.pjEndU || '').trim(); }   // 실제 End-user 이름(동일이면 고객사)
function pjTri(c) { return !pjEuSame(c) && !!String(c.pjAgent || '').trim() && !!String(c.pjEndU || '').trim(); }   // 3자 무역 = 고객사 ≠ End-user
/* 수주 105 고객사 = 드롭다운(사용자 "고객사 이런 거 누르면 드롭다운으로 뜨게 하자. 맨 아래에 고객사 관리(톱니바퀴) 누르면 작게 팝업 떠서 더하고 빼고"):
 * 목록 = 따로 기록 meta 'ag'(L: 이름 배열, 'meta' 한 기록을 덮어쓰는 옛 기기 문제를 피해 따로). 처음엔 모든 P\u004f에 적힌 고객사로 채워 보여 줌(관리 창에서 고치는 순간 저장).
 * [확인 필요] [이름들] [직접 입력] [⚙ 고객사 관리]. 직접 입력한 새 이름은 목록에 더해짐. 지금 값이 목록에 없으면 그 값도 보임(지우지 않음) */
var POH_AGMGR = '\u0001mgr';
function pohAgRec() { return doc.meta.filter(function (r) { return r.id === 'ag'; })[0] || null; }
function pohAgList() {
  var r = pohAgRec(); if (r && Array.isArray(r.L)) return r.L.slice();
  var seen = {}, out = []; Object.keys(IX.cs).forEach(function (id) { var v = String(IX.cs[id].pjAgent || '').trim(); if (v && !seen[v.toLowerCase()]) { seen[v.toLowerCase()] = 1; out.push(v); } });
  return out.sort(function (a, b) { return a.localeCompare(b); });
}
function pohAgSave(L) { var r = pohAgRec(); if (!r) { r = { id: 'ag', u: 0, L: [] }; doc.meta.push(r); } r.L = L; touch('meta', r); }
function pohAgSel(c, live) {
  var fk = 'apf-' + c.id + '-pjAgent', v = String(c.pjAgent || '').trim();
  if (live && ui.pohOwn === fk) return apF(c, 'pjAgent', '확인 필요', 'poag').replace('data-c="apSet"', 'data-c="pohAg"');
  var L = pohAgList(); if (v && !L.some(function (x) { return x.toLowerCase() === v.toLowerCase(); })) L.unshift(v);
  return '<select class="pgi pgsel poags' + (v ? '' : ' need') + '" data-fk="' + fk + '" data-id="' + c.id + '" data-f="pjAgent" data-c="pohAg" aria-label="고객사" title="고객사 고르기"' + (live ? '' : ' disabled tabindex="-1"') + '>' +
    (v ? '<option value="">확인 필요</option>' : '<option value="" selected hidden>확인 필요</option>') +
    L.map(function (x) { return '<option value="' + esc(x) + '"' + (x.toLowerCase() === v.toLowerCase() ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') +
    '<option value="' + POH_OWN + '">직접 입력</option><option value="' + POH_AGMGR + '">⚙ 고객사 관리</option></select>';
}
CHG.pohAg = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], fk = el.getAttribute('data-fk'); if (!c || c.closed) return false;
  if (el.tagName !== 'SELECT') {   // 직접 입력 글 칸 → 저장 + 목록에 더함
    var nv = keepLine(el.value).trim(); ui.pohOwn = '';
    if (nv) { var L0 = pohAgList(); if (!L0.some(function (x) { return x.toLowerCase() === nv.toLowerCase(); })) { L0.push(nv); pohAgSave(L0); } }
    if (String(c.pjAgent || '').trim() === nv) { render(); return false; }
    return CHG.apSet(el);
  }
  var v = el.value;
  if (v === POH_OWN) { pohOwnOpen(fk); return false; }
  if (v === POH_AGMGR) { var r = el.getBoundingClientRect(), z = window.ZM || 1; closeFloat(); ui.pop = { type: 'agmgr', x: Math.max(8, Math.min(r.left, winW() - 300 * z)), y: Math.min(r.bottom + 4, winH() - 320 * z) }; render(); return false; }
  if ((c.pjAgent || '') === v) return false;
  ui.focus = fk; change(function () { c.pjAgent = v; touch('cases', c); }, v ? '고객사: ' + v : '고객사 비움'); return true;
};
function pohAgMgrHtml(p) {
  var L = pohAgList();
  return '<div class="pop agmgr" role="dialog" aria-label="고객사 관리"' + winAttr('agmgr', p.x, p.y) + '><div class="prch"><b>⚙ 고객사 관리</b><span class="winbs">' + winBtns('agmgr') + '<button type="button" class="prcx" data-a="prcClose" aria-label="닫기">' + ICO.x + '</button></span></div>' +
    '<div class="agl" data-sc="agl" role="list">' + L.map(function (x, i) { return '<div class="agr" role="listitem"><span class="agno">' + (i + 1) + '</span><span class="agn" title="' + esc(x) + '">' + esc(x) + '</span><button type="button" class="agdel" data-a="pohAgDel" data-v="' + esc(x) + '" title="목록에서만 빠짐 (이미 적힌 P\u004f는 그대로)">삭제하기</button></div>'; }).join('') + '</div>' +
    (L.length ? '' : '<p class="agz">아직 없어. 아래에 더해.</p>') +
    '<div class="agadd"><input class="agin" data-fk="agadd" data-e="pohAgAdd" placeholder="새 고객사 이름" spellcheck="false" autocomplete="off" aria-label="새 고객사 이름"><button type="button" class="btn sm" data-a="pohAgAddBtn">더하기</button></div></div>';
}
ACT.pohAgDel = function (el, e) { if (e) e.stopPropagation(); var v = String(el.getAttribute('data-v') || '').toLowerCase(); change(function () { pohAgSave(pohAgList().filter(function (x) { return x.toLowerCase() !== v; })); }, '고객사 목록에서 뺐어 (Ctrl+Z로 되돌리기)'); };
function pohAgAddDo() {
  var q = document.querySelector('.agmgr .agin'), v = q ? keepLine(q.value).trim() : ''; if (!v) { if (q) q.focus(); return; }
  var L = pohAgList(); if (L.some(function (x) { return x.toLowerCase() === v.toLowerCase(); })) { q.value = ''; q.focus(); return; }
  q.value = ''; L.push(v); change(function () { pohAgSave(L); }, '고객사 더했어: ' + v); setTimeout(function () { var n = document.querySelector('.agmgr .agin'); if (n) n.focus(); }, 0);
}
ENT.pohAgAdd = function () { pohAgAddDo(); };
ACT.pohAgAddBtn = function (el, e) { if (e) e.stopPropagation(); pohAgAddDo(); };
function pohEuSel(c, live) {
  var fk = 'apf-' + c.id + '-pjEndU', same = pjEuSame(c), E = String(c.pjEndU || '').trim(), v = same ? 'same' : E ? 'cur' : '';   // cur = 직접 적은 이름
  if (live && ui.pohOwn === fk) return apF(c, 'pjEndU', '확인 필요', 'poeuin');   // "직접 입력" = 그 자리 글 칸(예전에 적은 값 목록도 뜸)
  return '<select class="pgi pgsel poeu' + (v ? '' : ' need') + '" data-fk="' + fk + '" data-id="' + c.id + '" data-f="pjEndU" data-c="pohEu" aria-label="End-user" title="End-user 고르기"' + (live ? '' : ' disabled tabindex="-1"') + '>' +
    (v ? '<option value="">확인 필요</option>' : '<option value="" selected hidden>확인 필요</option>') +   // 드롭다운 "비우기" 대신 "확인 필요"(수주 91 사용자)
    '<option value="same"' + (same ? ' selected' : '') + '>고객사와 동일</option>' + (v === 'cur' ? '<option value="cur" selected>' + esc(E) + '</option>' : '') + '<option value="' + POH_OWN + '">직접 입력</option></select>';
}
CHG.pohEu = function (el) {
  if (el.tagName !== 'SELECT') return CHG.apSet(el);
  var c = IX.cs[el.getAttribute('data-id')], v = el.value, fk = el.getAttribute('data-fk'); if (!c || c.closed) return false;
  if (v === POH_OWN) { pohOwnOpen(fk); return false; }
  if (v === 'same') { if (c.pjEuSame === '1') return false; ui.focus = fk; change(function () { c.pjEuSame = '1'; pohDqOff(c, 'pjEndU'); touch('cases', c); }, 'End-user: 고객사와 동일'); return true; }   // 적어 둔 End-user 글은 지우지 않음(다시 직접 입력하면 그대로 보임)
  if (v === '' && (pjEuSame(c) || String(c.pjEndU || '').trim())) { ui.focus = fk; change(function () { c.pjEuSame = ''; c.pjEndU = ''; touch('cases', c); }, 'End-user 비움'); return true; }
  return false;
};
function pohArr(t) { return '<span class="poar posar" aria-hidden="true"><small>' + t + '</small><svg width="40" height="12" viewBox="0 0 40 12"><path d="M1 6h36M31 1.5 37.5 6 31 10.5"/></svg></span>'; }
function pohCust(c, live) {
  var same = pjEuSame(c), own = !same && !!String(c.pjEndU || '').trim(), kind = same ? '직접 판매' : own ? '3자 무역' : RD ? '고객사 미정' : 'GST가 누구에게 파는지';
  return '<div class="popty">' +
    '<div class="pof posale' + (own ? ' tri' : '') + '" role="group" aria-label="판매 구도">' +
      '<span class="pobnd"><b>판매 구도</b><small>' + kind + '</small></span>' +
      '<span class="posrow">' + pohCell('pogstc', '우리 회사', '<b class="pogst" title="파는 쪽 = GST">GST</b>') + pohArr('판매') + pohCell('poagc', '고객사', pohAgSel(c, live), 'GST에서 사는 회사 (P\u004f 낸 회사)') +
        (own ? pohArr('재판매') : '<span class="poeusp"></span>') + pohCell('poeuc', 'End-user', pohEuSel(c, live), '장비를 실제로 쓰는 회사') + '</span></div>' +
    '<div class="pof posite" role="group" aria-label="Deliver to">' +
      '<span class="pobnd"><b>Deliver to</b><small>장비가 도착하는 곳</small></span>' +
      '<span class="posrow">' + pohSite4(c) + pohChk(c, 'pjPlace') + '</span></div>' +
  '</div>';
}
/* 사이트 · 도착지 = 팹명 → 공장명 → 도시명 세 칸(사용자 12/19 "처음에 팹명, 그다음 공장명, 그다음 도시명 이렇게 적을 수 있게").
 * P\u004f: 팹명 c.pjFab · 공장명 c.pjPlant(새) · 도시명 c.pjPlace(예전 "지역"). 항차 도착지: l.destFab(새) · l.dest(공장명, 예전 도착지 글) · l.destCity(새), 비면 P\u004f 사이트를 흐리지 않은 회색으로 물려받아 보여 줌 */
var POH_SITE = [['pjCountry', '국가명', '확인 필요'], ['pjPlace', '도시명', '확인 필요'], ['pjPlant', '공장명', '확인 필요'], ['pjFab', '팹명', '확인 필요']];   // 12/19 밤 사용자 "국가명 · 도시명 · 공장명 · 팹명"(pjCountry 새 칸, 옛 값은 나누지 않음)   // 순서 도시 → 공장 → 팹(사용자 12/19 밤)
var POH_DEST = [['destCity', 'pjPlace', '확인 필요'], ['dest', 'pjPlant', '확인 필요'], ['destFab', 'pjFab', '확인 필요']];
function pohSite4(c) { return POH_SITE.map(function (x, i) { return (i ? '<span class="posep" aria-hidden="true">›</span>' : '') + pohCell('posc', x[1], apF(c, x[0], x[2])); }).join(''); }
/* 수주 124 (12/20 사용자 "야 이거 목표. PO별로 나눠. PO 목표"): 업체마다 하나이던 "목표"(co.bgl) → P\u004f마다 "P\u004f 목표"(c.pjGoal, 카드 머리 바로 밑 줄바꿈 칸).
 * 안 고친 P\u004f(pjGoal 칸 자체가 없음) = 그 업체 목표를 처음 값으로 보여 줌(자료는 고칠 때 그 P\u004f에만 저장, co.bgl은 그대로). 비우면 빈 값 저장 + 빨간 느낌표 */
function poGoalVal(c) {
  if (Object.prototype.hasOwnProperty.call(c, 'pjGoal')) return String(c.pjGoal || '');
  var co = IX.company && IX.company[c.companyId]; return co && typeof sjBg === 'function' ? sjBg(co).map(function (x) { return String(x.t || '').trim(); }).filter(Boolean).join(' / ') : '';
}
function poGoalHtml(c) {
  var v = poGoalVal(c);
  return '<div class="pogoal"><span class="pok">P\u004f 목표</span><textarea rows="1" class="apf autoh pogli" data-fk="apf-' + c.id + '-pjGoal" data-id="' + c.id + '" data-f="pjGoal" data-c="apSet" data-e="apFEnter" data-nl="1" placeholder="확인 필요" aria-label="P\u004f 목표" spellcheck="false"' + (c.closed ? ' readonly' : '') + '>' + esc(v) + '</textarea></div>';
}
/* 이름을 먼저 적고 P\u004f No. 를 나중에 적으면 이름이 "P\u004f 번호"로 바뀜 → 적어 둔 이름은 pjNm 에 남겨 머리 줄 앞에 계속 보임(수주 196, 검사 F371: 화면에서 사라졌음). "새 P\u004f" 같은 저절로 붙은 이름은 뺌 */
function pjNmKeep(c) { var n = String(c.name || '').trim(); if (n && !c.pjNm && !/^P\u004f \S+$/.test(n) && !/^새 P\u004f(?: \(\d+\))?$/.test(n)) c.pjNm = n; }
function pohTop(c, lots, open, live) {
  var showNm = !c.pjPo || String(c.name || '').indexOf(c.pjPo) < 0, kind = pohKindCur(c, lots);
  var pd = parseDateIn(c.pjPoD || '', now(), true), pod = pd && parseRdd(pd), podTxt = pod && !pod.month ? pohWd(pod.t) : c.pjPoD || '';
  /* 카드 머리(12/20 디자인 다시): P\u004f 이름 · No. · Date · 제품 · 종류 = 이 카드가 무엇인지. 그 아래 "기본"(모델 표 · P\u004f 합계) · "선적"(항차 줄 · 판매 구도 · Deliver to) */
  var rq = rfqIs(c);   // RFQ 단계 = P\u004f No. 가 아직 없으니 이름을 적는 칸이 머리 줄에(12/22 사용자 "RFQ도 이름은 좀 나오게 해라"). P\u004f 로 바뀐 뒤엔 그 이름이 전처럼 머리 줄 앞 · 목록에는 P\u004f No.
  return '<div class="pohd">' + apFoldBtn(c, 'pc', 'P\u004f 카드') + (showNm && !rq ? '<strong class="aptn" title="이름 (왼쪽 목록에서 고침)">' + esc(c.name || '') + '</strong>' : '') +
    (!showNm && !rq && c.pjNm ? '<span class="pof popo porfqnm"><span class="pok">이름</span>' + apF(c, 'pjNm', '', 'popon') + '</span>' : '') +
    rfqStgPick(c, live) + (rq ? '<span class="pof popo porfqnm"><span class="pok">이름</span>' + apF(c, 'name', '확인 필요', 'popon') + '</span>' + rfqHeadHtml(c, live) : '<span class="pof popo"><span class="pok">P\u004f No.</span>' + apF(c, 'pjPo', '확인 필요', 'popon') + '</span>' +
    '<span class="pof popd"><span class="pok">P\u004f Date</span><span class="dcol"><input class="pgi podin' + (podTxt ? '' : ' z') + '" data-fk="pohd-' + c.id + '" data-id="' + c.id + '" data-c="pohPoD" value="' + esc(podTxt) + '" placeholder="확인 필요" title="' + esc(rfqPoDTitle(c, 'P\u004f Date = P\u004f 문서에 적힌 날짜 (P\u004f 이름에도 붙음)')) + '" aria-label="P\u004f Date" spellcheck="false" autocomplete="off"' + pohRO(live) + (c.pjPoD && !dateOk(c.pjPoD) ? ' aria-invalid="true" title="' + DATE_BAD + '"' : '') + '>' + dateWarnHtml(c.pjPoD && !dateOk(c.pjPoD)) + '</span></span>' + rfqHeadHtml(c, live)) +   // RFQ면 P\u004f No. · Date 대신 안내, P\u004f면 대조 안 한 RFQ 값 수
    '<span class="pof pokind"><span class="pok">제품</span>' + pohKindSeg(c, kind, live) + '</span>' +
    '<span class="pohend"><span class="pok">P\u004f 종류</span>' + pohPick(c, 'pjPoKind', pjPoKindName(c.pjPoKind) ? c.pjPoKind : '', PJ_POKIND, 'P\u004f 종류', live) + urgDot(urgOfCase(c), 'nmd', 'case', c.id, c.closed) + '</span>' +   // 펼치기 단추 없음(사용자 12/19 "없애 그냥")
    '</div>' + poGoalHtml(c) + '<div class="pob pob1"><span class="pobl"><b class="pobn">1</b>기본<small>장비 · 금액</small></span><div class="pobc"><span class="pof pomodf">' + pohModsHtml(c, lots, kind === 'mix' ? '' : kind, live) + '</span></div></div>';   // 기본 = 모델 표 + P\u004f 합계. 고객사 · Deliver to는 선적 맨 아래(12/20 사용자)
}
CHG.pohPoD = function (el) {
  var c = IX.cs[el.getAttribute('data-id')]; if (!c || c.closed) return false;
  var raw = keepLine(el.value).trim().replace(/(\d)\s*\(\s*[일월화수목금토]\s*\)/g, '$1'), dv = raw && parseDateIn(raw, now(), true), r = dv && parseRdd(dv), v = r && !r.month ? fmtYMD(r.t) : raw;
  if (raw && !(r && !r.month)) return dateBad(el, true);   // 날짜로 못 읽으면(21/11 등) 저장 안 함, 칸 아래 빨간 글(사용자 12/20)
  var sel = '[data-fk="pohd-' + c.id + '"]', shown = r && !r.month ? pohWd(r.t) : v;
  if ((c.pjPoD || '') === v) { showSaved(sel, shown); return false; }
  change(function () {
    c.pjPoD = v;
    sjNameFix(c);   // 옛 자동 이름(P\u004f 번호 · 날짜)이면 번호만 (12/19 밤 사용자 "제목에 날짜는 지우고 P\u004f No.만")
    touch('cases', c);
  });
  showSaved(sel, shown); return true;
};

/* 선적 항차의 모델 · 수량 = 위 모델 줄에서(12/20 사용자 "위에서 정한 값은 아래에서 다시 치게 하지 마 · 고르게만", "반드시 기억해")
 * 모델: 모델 줄 모델 중에서만 고름. 모델이 하나뿐이면 빈 항차에 그 모델이 들어감.
 * 수량: 그 모델의 항차가 하나면 판매 수량 그대로, 여럿이면 마지막 항차 = 판매 수량 − 앞 항차 합(앞을 바꾸면 따라 바뀜).
 *       사용자가 그 칸을 직접 고치면(l.pjQm) 그 값을 그대로 둠, 합이 안 맞으면 아래 빨간 경고. 저장은 change 끝에(pohAutoFill → 되돌리기 한 번에 같이) */
function pohLotEff(o) {
  var R = {}; if (!o || isLot(o) || !Array.isArray(o.pjMods)) return R;
  var L = lotsOfOrder(o); if (!L.length) return R;
  var M = [], by = {}; o.pjMods.forEach(function (x) { var m = String(x && x.m || '').trim(), k = pohKey(m); if (!k) return; if (!by[k]) { by[k] = { m: m, q: 0, ok: true }; M.push(k); } var q = qtyBare(x.q); if (/^\d+$/.test(q)) by[k].q += +q; else by[k].ok = false; });
  L.forEach(function (l) { var k = pohKey(l.model); R[l.id] = { m: by[k] ? by[k].m : !k && M.length === 1 && o.pjMods.length === 1 ? by[M[0]].m : String(l.model || '').trim(),   /* 모델 줄이 하나뿐이면 모델이 빈 항차에 그 모델이 들어감. 이미 모델이 적힌 항차는 안 바꿈(수주 179, 검사 F220: 모델 둘 중 하나를 지우면 그 모델로 나가던 항차가 남은 모델 0대로 조용히 바뀌고 "맞음"이 떴음) → 아래 빨간 "모델명 불일치" */ q: qtyBare(l.qty) }; });
  M.forEach(function (k) {
    var G = L.filter(function (l) { return pohKey(R[l.id].m) === k; }), x = by[k]; if (!G.length || !x.ok) return;
    var last = G[G.length - 1]; if (last.pjQm || last.closed) return;
    var s = 0, ok = true; G.slice(0, -1).forEach(function (l) { var q = R[l.id].q; if (/^\d+$/.test(q)) s += +q; else ok = false; });
    if (ok && x.q - s >= 0) R[last.id].q = String(x.q - s);
  });
  return R;
}
function pohAutoFill() {
  if (!SJ) return false; var any = false;
  doc.cases.forEach(function (o) {
    if (o.del || o.closed || isLot(o) || !Array.isArray(o.pjMods)) return; var R = pohLotEff(o);
    Object.keys(R).forEach(function (id) { var l = IX.cs[id]; if (!l || l.del || l.closed) return; var e = R[id], ch = false;
      if (e.m && String(l.model || '').trim() !== e.m) { l.model = e.m; ch = true; }
      if (e.q !== qtyBare(l.qty)) { l.qty = e.q; ch = true; }
      if (ch) { touch('cases', l); any = true; } });
  });
  return any;
}
/* 선적 띠: [n] 항차 ┬ 항차마다 한 줄 = 항차 · 모델 × 수량 · 운송(해운 | 항공) · D-n 출하일(요일) ─ +소요일 → 희망 도착일 · 도착지 (도착 예정은 12/19 사용자 "빼", 저장 값 pjEta 그대로) */
function pohLotCell(l, f, live, ph) {
  var v = f === 'qty' ? qtyBare(l.qty) : String(l[f] || '');
  return '<input' + (f === 'qty' ? ' inputmode="numeric"' : '') + ' class="trkin' + (v ? '' : ' z') + '" data-fk="trk-' + l.id + '-' + f + '" data-id="' + l.id + '" data-f="' + f + '" data-c="pohLotSet" value="' + esc(v) + '" size="' + Math.max(2, String(v || ph).replace(/[\u2e80-\uffff]/g, 'xx').length + 1) + '" placeholder="' + esc(ph) + '" spellcheck="false" autocomplete="off" aria-label="' + esc(apLotName(l) + ' ' + ({ model: 'GST 모델명', qty: '수량', destFab: '도착지 팹명', dest: '도착지 공장명', destCity: '도착지 도시명' })[f]) + '"' + pohRO(live) + '>';
}
function pohMtOf(M, model) { var k = pohKey(model), x = k && M.filter(function (y) { return pohKey(y.m) === k; })[0]; return x && x.mt ? String(x.mt) : ''; }
function pohMtTag(t) { return t ? '<span class="pomtt" title="물리는 Main Tool (기본 띠에서 고름)"><span class="pjarr" aria-hidden="true">→</span>' + esc(t) + '</span>' : ''; }
/* 소요일(비행기/배 +n일 + 화살표) = 출하일 글 끝 ~ 희망 도착일 사이 한가운데(12/20 사용자 "이걸 중간으로").
 * 출하일 열은 카드끼리 세로줄을 맞추려고 최소 폭이 있어 글 뒤가 비는데, 그 빈 곳까지 화살표 칸을 왼쪽으로 늘림(줄마다 잼) */
/* 수주 103 (12/20 사용자 "왜 이리 띄우는 거야? 이유 없어"): 운송 · 인코텀즈 고른 값 = 글 길이만큼만(드롭다운은 원래 가장 긴 보기 "확인 필요" 폭을 차지함) → "해운 · DAP" 한 덩어리. ▾는 마우스 올림 · 고를 때 글 바로 옆에 겹쳐 나옴(옆 글은 안 움직임, 69-chlog.css) */
var POH_MCV;
function pohModeFit(cards) {
  if (RDM) return;   // 새 디자인: 운송 · 인코텀즈는 표의 제 칸
  var A = apQA(cards, '.poh .pomode select.pgsel'); if (!A.length) return;
  var x = POH_MCV || (POH_MCV = document.createElement('canvas').getContext('2d'));
  var W = [].map.call(A, function (el) {   // 읽기(글꼴) 먼저 다 → 쓰기는 뒤에 한꺼번에(번갈아 하면 칸마다 화면 전체를 다시 계산 — 12/20 "프레젠테이션 느려")
    if (el.classList.contains('need')) return null;
    var cs = getComputedStyle(el), o = el.options[el.selectedIndex]; x.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    return Math.ceil(x.measureText(o ? o.text : '').width + 6 + 2 + 1) + 'px';   // 좌우 여백 3 + 3(69-chlog.css) · 테 1 + 1
  });
  [].forEach.call(A, function (el, i) { if (W[i] == null) el.style.removeProperty('--pmw'); else if (el.style.getPropertyValue('--pmw') !== W[i]) el.style.setProperty('--pmw', W[i]); });
}
/* 하위 가지 세로 선 = 바로 위 칸(그 x 자리에서 가장 아래 칸) 밑에서 시작(12/20 사용자 "BRANCH로 밑에 매달아"). 위 줄 높이가 칸마다 달라도(공정 밑 "○○ 공정이란?" 등) 선이 떠 보이지 않게 줄마다 잼 */
function pohBrLineFit(cards) {
  if (RDM) return;   // 새 디자인: 가지 선 없음(표 줄로 가름)
  var z = fitZ(), B = apQA(cards, '.poh .pomdt.pombr'), V = [];
  [].forEach.call(B, function (b) { b.style.removeProperty('--brt'); });   // --brt = 가지 선(::before)만 움직임 → 다 지우고 · 다 재고 · 다 씀(번갈아 하면 줄마다 화면 다시 잼)
  [].forEach.call(B, function (b) {
    var f = b.querySelector('.pobrr'), side = b.parentNode, hl = side && side.querySelector(':scope > .pomhl'); if (!f || !hl || !f.offsetWidth) return;
    var x = f.getBoundingClientRect().left + 1, top = f.getBoundingClientRect().top, bot = 0;
    [].forEach.call(hl.querySelectorAll('.poc'), function (c) { var r = c.getBoundingClientRect(), q = c.querySelector('.poprcq'), b2 = q && q.offsetWidth ? Math.max(r.bottom, q.getBoundingClientRect().bottom) : r.bottom; if (r.width && r.left <= x + 2 && r.right >= x && b2 <= top + 1) bot = Math.max(bot, b2); });   // 칸 밑 "○○ 공정이란?"까지
    if (bot) V.push([b, -Math.max(4, Math.round((top - bot) / z) - 2) + 'px']);
  });
  V.forEach(function (v) { v[0].style.setProperty('--brt', v[1]); });
}
function pohDaysFit(cards) {   // 지우기 · 재기 · 쓰기를 한꺼번에(번갈아 하면 줄마다 화면 다시 잼). 폭 + 왼쪽 여백(-) = 바깥 크기 그대로라 다른 줄에 영향 없음
  if (RDM) return;   // 새 디자인: 소요일 칸은 표의 한 칸(폭 고정)
  var A = apQA(cards, '.poh .poln .podays'), V = [], z = fitZ();
  [].forEach.call(apQA(cards, '.poh .polines'), function (t) {   /* 수주 150: 경고 글은 칸 옆 한 줄이 기본, 그러면 카드 밖으로 나가는 표만 예전처럼 칸 밑(좁은 창) */
    t.classList.remove('wbelow'); var c = t.closest('.poh'); if (!c) return;
    var cr = c.getBoundingClientRect().right, over = false; [].forEach.call(t.querySelectorAll('.poln>*'), function (x) { if (x.offsetWidth && x.getBoundingClientRect().right > cr + 1) over = true; });
    if (over && t.querySelector('.poln .trkc>.dwarn, .poln .trkc>.powu')) t.classList.add('wbelow');
  });
  [].forEach.call(A, function (d) { d.style.marginLeft = ''; d.style.width = ''; });
  [].forEach.call(A, function (d) {
    var s = d.previousElementSibling; if (!s || !s.offsetWidth) return;
    var R = 0; [].forEach.call(s.children, function (c) { if (!c.offsetWidth) return; /* 수주 148: 경고 글도 칸 옆 한 줄이라 화살표는 그 뒤에서 시작 */ R = Math.max(R, c.getBoundingClientRect().right); });
    var gap = (s.getBoundingClientRect().right - R) / z; if (R && gap > 1) { gap = Math.floor(gap); V.push([d, (d.getBoundingClientRect().width / z + gap) + 'px', -gap + 'px']); }
  });
  V.forEach(function (v) { v[0].style.width = v[1]; v[0].style.marginLeft = v[2]; });
}
function pohMQ(l, live, self, M) {
  if (self) { var t = M.filter(function (x) { return x.m || x.q; }).map(function (x) { return esc(x.m || '?') + '(' + esc(x.q || '?') + '대)' + pohMtTag(x.mt); }).join(' + '); return '<div class="trkc pomq ro" data-f="model">' + (t || '<span class="z">—</span>') + '</div>'; }
  var o = IX.cs[l.parent], E = (pohLotEff(o)[l.id]) || { m: String(l.model || '').trim(), q: qtyBare(l.qty) }, ks = pohUniq(M.map(function (x) { return String(x.m || '').trim(); }).filter(Boolean));
  var opts = ks.map(function (m) { return [m, m]; }); if (E.m && !ks.some(function (m) { return pohKey(m) === pohKey(E.m); })) opts.push([E.m, E.m]);   // 위 목록에 없는 옛 값은 그대로 보여 줌(아래 경고)
  var mod = ks.length === 1 && pohKey(E.m) === pohKey(ks[0]) ? '<span class="trkro pomro" title="위 모델 줄의 모델 (하나뿐이라 그대로)">' + esc(E.m) + '</span>' :
    pohPick(l, 'model', E.m, opts, apLotName(l) + ' GST 모델명 (위 모델 줄에서 고르기)', live).replace('data-c="pohPick"', 'data-c="pohLotSet"').replace('data-fk="pohp-' + l.id + '-model"', 'data-fk="trk-' + l.id + '-model"');
  var lq = l.qty, qc; l.qty = E.q; qc = pohLotCell(l, 'qty', live, POH_EX.q); l.qty = lq;
  return '<div class="trkc pomq" data-f="model">' + mod + qc + '<span class="pou">대</span>' + pohMtTag(pohMtOf(M, E.m)) + '</div>';   // 수주 124: "모델 × n" → "모델 [n]대"(사용자 "(모델)(2대) 이런 식으로")
}
function pohDestCell(l, c, live) {   // 항차 도착지 = 위 Deliver to 값을 그대로 보여 주기만(12/19 밤 사용자 "선적 도착지는 딜리버 투에서 그대로 불러와서 출력만"). 예전 항차 도착지 값(l.dest 등) · 대별 도착지(pjSplit/pjSets)는 저장만 남김
  var P = c || {}, V = POH_SITE.map(function (x) { return String(P[x[0]] || '').trim(); }).filter(Boolean);
  return '<div class="trkc podest ro" data-f="dest" title="아래 Deliver to 값 (거기서 고침)">' + (V.length ? '<span class="trkro">' + esc(V.join(' · ')) + '</span>' : '<button type="button" class="podgo poneed" data-t="↓ 공장명 입력" data-a="pohDestGo" data-id="' + P.id + '" title="이 칸은 아래 Deliver to 값을 보여 주기만 해. 누르면 Deliver to 공장명 칸으로">↓ 공장명 입력</button>') + '</div>';   // 수주 105 사용자 "여기는 확인 필요 떠 있는데 내가 수정이 불가하잖아. 아래 공장명 입력하라고 해놔"
}
ACT.pohDestGo = function (el, e) {
  if (e) e.stopPropagation(); var id = el.getAttribute('data-id'), q = document.querySelector('[data-fk="apf-' + id + '-pjPlant"]'); if (!q) return;
  if (q.scrollIntoView) q.scrollIntoView({ block: 'nearest' }); seeUp(q); q.focus(); if (typeof pohEdit === 'function') pohEdit(q);
};
function pohSplitRows(l, live, tail) {
  return '';   // 대별 도착지 줄 = 화면에서 뺌(도착지는 Deliver to 하나, 12/19 밤)
  var q = Math.min(pjN(qtyBare(l.qty)), PJ_CH_MAX); if (l.pjSplit !== '1' || q < 2) return '';
  var S = l.pjSets || [], h = '', ro = pohRO(live);
  for (var i = 0; i < q; i++) {
    var x = S[i] || {};
    h += '<div class="trkr poln posub' + tail + '" role="row" data-id="' + l.id + '" data-k="' + i + '"><span class="potr"><span class="posn">#' + (i + 1) + '</span></span><div class="posc">' +
      '<span class="pjarr" aria-hidden="true">→</span><input class="trkin poto' + (x.to ? '' : ' z') + '" data-fk="trk-' + l.id + '-to' + i + '" data-id="' + l.id + '" data-f="pjSets" data-k="' + i + '" data-g="to" data-c="pjSetSet" value="' + esc(x.to || '') + '" placeholder="확인 필요" spellcheck="false" autocomplete="off" aria-label="' + esc(apLotName(l)) + ' #' + (i + 1) + ' 도착지"' + ro + '>' +
      '<input class="trkin pont' + (x.nt ? '' : ' z') + '" data-fk="trk-' + l.id + '-nt' + i + '" data-id="' + l.id + '" data-f="pjSets" data-k="' + i + 'n" data-g="nt" data-c="pjSetSet" value="' + esc(x.nt || '') + '" placeholder="확인 필요" title="메모 (출하일 · 상태가 다르면)" spellcheck="false" autocomplete="off" aria-label="' + esc(apLotName(l)) + ' #' + (i + 1) + ' 메모"' + ro + '>' +
      (live && (x.to || '').trim() ? '<button type="button" class="pocut" data-a="pohLotCut" data-id="' + l.id + '" data-k="' + i + '" title="도착지가 ' + esc(x.to) + '인 대를 모두 다른 \ud56d\ucc28로 떼기 (같은 날짜를 가져감)" tabindex="-1">다른 \ud56d\ucc28로 떼기</button>' : '') + '</div></div>';
  }
  return h;
}
var POH_INCO = [['DAP', 'DAP'], ['FCA', 'FCA']];
function pohIncoOf(l, c) { var m = /^\s*(DAP|FCA)\b/i.exec(l.pjInco || (l !== c ? c.pjInco : '') || ''); return m ? m[1].toUpperCase() : ''; }   // 안 골랐으면 P\u004f에 적힌 조건(예: "DAP (South Korea)")의 앞말   // 인코텀즈(사용자 12/19 밤 "운송 옆에 인코텀즈 넣자. dap 또는 fca") = \ud56d\ucc28마다 l.pjInco, 안 고르면 주황 "확인 필요"
/* 수주 120 (12/20 사용자 출하 완료 칸 그림 "이거 …"): 완료면 이름표에서 "예상" · "희망"을 뺌. 표 머리는 항차 줄 전체가 같이 쓰니
 * 모든 줄이 완료 = 완료 이름, 하나도 아님 = 예상 이름, 섞임 = "완료 이름 (예상 · 완료)" */
function pohDoneLab(rows, k, est, done) {
  var n = rows.filter(function (l) { return l[k]; }).length;
  return !n ? est : n === rows.length ? done : done + ' <i class="podlx">(예상 · 완료)</i>';
}
/* 새 디자인 좁은 배치(.rdv · .rdp): 항차 줄이 여러 줄로 꺾여 머리 줄 하나로는 칸 이름을 못 댐 → 칸마다 위에 이름표(::before). 글은 머리 줄과 같은 것을 CSS 변수로 넘김 */
function rdLotLabs(c, lots, rows) {
  var t = function (v) { return String(v).replace(/<[^>]*>/g, '').replace(/['"\\<>&]/g, '').trim(); };
  return "--lb-mq:'" + t(pohModLab(pohKindCur(c, lots)) + ' · 대수') + "';--lb-sh:'" + t(pohDoneLab(rows, 'pjShipDone', '공장(GST) 예상 출하일', '공장(GST) 출하일')) + "';--lb-dt:'" + t(pohDoneLab(rows, 'pjArrDone', '희망 도착일', '도착일')) + "'";
}
function pohShipHtml(c, lots, live) {
  var self = !lots.length, rows = self ? [c] : lots, prev = null, M = pohMods(c, lots), n = Math.max(1, lots.length);
  var h = '<div class="pob pob2"><span class="pobl"><b class="pobn">2</b>선적<small>항차 · 배송</small></span><div class="pobc"><div class="polots"><span class="pon"><input class="pgi ponin" data-fk="pohn-' + c.id + '" data-id="' + c.id + '" data-c="pohLotN" value="' + n + '" inputmode="numeric" maxlength="2" aria-label="몇 \ud56d\ucc28 (숫자를 바꾸면 \ud56d\ucc28 줄이 생기거나 빠짐)" title="몇 \ud56d\ucc28? 숫자를 바꾸면 아래 \ud56d\ucc28 줄이 생기거나 뒤에서부터 빠짐 (빠진 \ud56d\ucc28는 삭제한 것에 7일 보관)" spellcheck="false" autocomplete="off"' + pohRO(live) + '><span>\ud56d\ucc28</span></span>' +
    '<div class="trk polines" role="table" aria-label="\ud56d\ucc28 일정"' + (RDM ? ' style="' + rdLotLabs(c, lots, rows) + '"' : '') + '><div class="poln poh0" role="row"><span></span><span>' + pohModLab(pohKindCur(c, lots)) + ' · 대수</span><span title="운송 해운 | 항공 · 인코텀즈(무역 조건) DAP | FCA (사용자 12/19 \ud56d\ucc28별로 고름)">운송 · 인코텀즈</span><span title="Shipping Date · 우리 공장(GST)에서 내보내는 날">' + pohDoneLab(rows, 'pjShipDone', '공장(GST) 예상 출하일', '공장(GST) 출하일') + '</span><span title="출하일부터 희망 도착일까지 (자동)"></span><span title="P\u004f 약속일 · Supplier Commitment Date">' + pohDoneLab(rows, 'pjArrDone', '희망 도착일', '도착일') + '</span><span>도착지 <small>국가명 · 도시명 · 공장명 · 팹명</small></span></div>';
  var anyDd = rows.some(function (l) { return !!pohShipLeft(l); });
  rows.forEach(function (l, i) {
    var prom = pjDayOf(l.date), lv = live && !l.closed, W = pohRowWarn(l, i, prev), last = i === rows.length - 1, tail = last ? ' tl' : ''; prev = W.s;
    var cell = function (f) {
      var x = trkCell(l, f, lv, prom).replace('placeholder="미확인"', 'placeholder="' + POH_DEX[f] + '"').replace('class="trkin"', 'class="trkin' + (l[f] ? '' : ' z') + '"');
      if (f === 'pjShip') { x = x.replace(/<span class="trkb dd"[^>]*>[^<]*<\/span>/, '').replace('data-f="pjShip">', 'data-f="pjShip">' + (pohShipLeft(l) || (anyDd ? '<span class="podd podd0" aria-hidden="true"></span>' : '')));   /* 수주 128: 다른 줄에 D-n이 있으면 D-n 없는 줄(출하 완료 · 대략 날짜)도 같은 폭 빈 자리 → 날짜 칸이 줄마다 같은 세로줄 */ var wh = l.pjShipDone ? '' : pohShipWarn(W); if (wh) x = x.replace(/<\/div>\s*$/, wh + '</div>').replace('class="trkc', 'class="trkc haswarn'); }   // 경고 = 출하일 칸 바로 아래(12/19 밤 사용자 "왜 빨간 글씨? 경고 문구를 바로 아래에")   // 수주 110: 출하 완료면 요일 · 순서 경고는 끝난 일
      if (l[(POH_DONE[f] || [])[0]]) x = x.replace('class="trkin', 'class="trkin podn').replace(/(<input class="trkin podn[^>]*?) title="[^"]*"/, '$1').replace('<input class="trkin podn', '<input title="' + POH_DONE[f][1] + ' (우클릭 → 예상으로 되돌리기)" class="trkin podn').replace(/<\/div>\s*$/, '<span class="powu podnl" role="note">' + POH_DONE[f][1] + '</span></div>').replace(/class="trkc(?! haswarn)/, 'class="trkc haswarn');   // 완료 = 초록 칸 + ✓ (칸 폭 그대로) + 칸 바로 밑 초록 글 "출하 완료"(12/20 사용자 "출하완료 글씨도 적어줘")
      if (f === 'date' && !l.pjArrDone) { var nt = pohDateNote(l, f); if (nt) x = x.replace(/<span class="trkb late" title="약속일이 지났는데[^"]*">지남<\/span>/, '').replace(/<\/div>\s*$/, nt + '</div>').replace(/class="trkc(?! haswarn)/, 'class="trkc haswarn'); }
      return x;   // 출하일 앞 남은 날(D-n), 늘 하나만. 뒤는 소요일 화살표
    };
    var SH = l.closed || l.pjShipDone ? null : pohShipTone(l);   // 출하 완료 = 남은 날 색 없음
    h += '<div class="trkr poln' + (i === 0 ? ' f' : '') + (last ? ' l' : '') + (l.closed && !c.closed ? ' closed' : '') + (W.sb && !l.pjShipDone ? ' shipbad' : '') + (l.pjShipDone ? ' shipdone' : '') + (SH ? ' sh-' + SH.k : '') + (ui.sel === l.id ? ' cur' : '') + '" role="row" data-id="' + l.id + '"' + (SH ? ' title="' + SH.t + '"' : '') + '>' +
      '<span class="potr"><button type="button" class="trkn' + pohLotTag(self ? '단일' : pohLotLab(l, i)) + '" data-a="goCase" data-id="' + (self ? c.id : l.id) + '" title="' + (self ? '\ud56d\ucc28를 나누지 않은 P\u004f (한 번에 출하)' : '이 \ud56d\ucc28 고르기 (왼쪽 목록과 같음)') + '" tabindex="-1">' + esc(self ? '단일' : pohLotLab(l, i)) + '</button></span>' +
      pohMQ(l, lv, self, M) + '<div class="trkc pomode" data-f="mode">' + pohPick(l, 'mode', l.mode || '', SHIPMODES, (self ? '' : pohLotLab(l, i) + ' ') + '운송 방식', lv) + '<span class="pomsep" aria-hidden="true">·</span>' + pohPick(l, 'pjInco', pohIncoOf(l, c), POH_INCO, (self ? '' : pohLotLab(l, i) + ' ') + '인코텀즈', lv) + '</div>' + cell('pjShip') + pohDaysCell(l, lv) + cell('date') + pohDestCell(l, c, lv) + '<span class="powc"></span></div>' +
      pohPlmRows(l, self, M, lv, self ? '' : pohLotLab(l, i) + ' ') +   // 기본에 적은 PLM Code 보여 주기 · 고르기(수주 164)
      (l.pjShipDone ? pohTkRow(l, lv, self ? '' : pohLotLab(l, i) + ' ') : '') + pohSplitRows(l, lv, tail);   // 출하 완료 = 바로 밑 하위 줄 "운송장"(수주 113)
  });
  return h + '</div></div>' + pohWarnHtml(c, lots) + pohCust(c, live) + '</div></div>' + pohSetupHtml(c, lots, live);   // Set-up = 3번 판(수주 110). 맨 아래 = 판매 구도 | Deliver to (12/20 사용자 "선적 제일 아랫부분에")
}
/* 출하일 남은 날 → 항차 행 색(사용자 12/19 "90~60일 초록, 60~30일 노랑, 30일 미만 빨강, 지나면 짙은 회색" · "그 행을 전부"):
 * 행 전체 아주 옅게 + 출하일 칸 한 단계 진하게 + 행 왼쪽 막대. 90일 넘게 남았거나 날짜를 못 읽으면 색 없음 */
/* 출하일까지 남은 기간(사용자 12/19 "출하일까지 남은 기간 어떻게 나타내 보자") = 출하일 바로 앞 "D-73"(오늘 기준, 당일 D-day, 지나면 D+5). 색 = 줄 색(90 · 60 · 30일)과 같은 계열 */
function pohShipLeft(l) {
  if (l.pjShipDone) return '';   // 완료 = D-n 대신 칸 자체가 초록 ✓(수주 110)
  var t = pohDayT(l.pjShip, false); if (!t || l.closed) return ''; var d = dayDiff(t, now());
  return '<span class="podd" title="' + (d < 0 ? '예상 출하일 ' + (-d) + '일 지남 · 출하했으면 우클릭 → 출하 완료로 표시' : '출하까지 ' + d + '일') + '">' + (d > 0 ? 'D-' + d : d === 0 ? 'D-day' : 'D+' + (-d)) + '</span>';
}
function pohShipTone(l) {
  var t = pohDayT(l.pjShip, false); if (!t) return null; var d = dayDiff(t, now());
  if (d < 0) return { k: 'p', t: '출하일 지남 (' + (-d) + '일 전)' };
  if (d < 30) return { k: 'r', t: '출하까지 ' + d + '일 (30일 미만)' };
  if (d <= 60) return { k: 'y', t: '출하까지 ' + d + '일 (60~30일)' };
  if (d <= 90) return { k: 'g', t: '출하까지 ' + d + '일 (90~60일)' };
  return null;
}
/* 소요일(사용자 12/19 "총 소요일 자동으로 우측에, 저 일정이면 소요일이 얼마인지") = 희망 도착일 − 출하일. 날짜를 못 읽으면 빈칸 */
/* 희망 도착일 칸 밑 이유 글(12/19 밤 사용자 "희망일 지났네"): 이미 지난 날 = 빨간 "지난 날짜 D+n", 연도 안 쓰고 적어 다른 해로 읽었으면 노란 "연도 확인: 2027로 읽음" */
function pohDateNote(l, f) {
  var lo = trkLoose(l[f] || ''), h = '';
  if (lo && !lo.ap && !(f === 'date' && l.pjArrDone)) { var dd = dayDiff(lo.t, now()); if (dd < 0) h += '<span class="pown r" title="' + fmtYMD(lo.t) + ' = 오늘보다 ' + (-dd) + '일 전">지난 날짜 D+' + (-dd) + '</span>'; }
  // 수주 120: 노란 "연도 확인: 2027로 읽음" 안내 뺌(사용자 "이딴거 빼"). 연도는 규칙대로 조용히 정하고, 칸에 연도까지 보임
  return h ? '<span class="powu" role="note">' + h + '</span>' : '';
}
function pohDayT(v, past) { if (!v) return 0; var dv = parseDateIn(String(v), now(), past), r = dv && parseRdd(dv); return r && !r.month ? r.t : 0; }
function pohDays(l) {
  var s = pohDayT(l.pjShip, false), e = pohDayT(l.date, false), src = 'date';   // 도착 예정 칸 뺌(사용자 12/19) → 희망 도착일 − 출하일
  if (!s || !e) return null; return { n: dayDiff(e, s), src: src };
}
/* 소요일 = 출하일 칸과 희망 도착일 칸 사이 가는 화살표 위 작은 "+42일"(사용자 12/19 "저따구로 적지 말고 예쁘게, 사이에 화살표 그어서 작게 +42일"). 날짜 없으면 화살표만 흐리게 */
var POH_MODEICO = {   // 소요일 위 작은 그림(12/20 사용자 "항공은 비행기, 해상은 배 그림, 색깔도 어울리게 슬쩍")
  air: '<svg class="poico" viewBox="0 0 16 16" aria-hidden="true"><path d="M14.2 7.1 9.4 6.6 6.9 2.2H5.6l1.2 4.3-3.2-.3L2.4 4.6H1.5l.6 3.4-.6 3.4h.9l1.2-1.6 3.2-.3-1.2 4.3h1.3l2.5-4.4 4.8-.5c.6-.1.9-.4.9-.9s-.3-.8-.9-.9z"/></svg>',
  sea: '<svg class="poico" viewBox="0 0 16 16" aria-hidden="true"><path d="M7.4 1.8h1.2v1.6h2.2l.6 3 1.9.6-1.6 4.4H4.3L2.7 7l1.9-.6.6-3h2.2zM6.3 4.6l-.3 1.5L8 5.5l2 .6-.3-1.5z"/><path d="M1.5 13.2c1 0 1.5-.6 2.2-.6s1.2.6 2.2.6 1.5-.6 2.1-.6 1.2.6 2.2.6 1.5-.6 2.1-.6 1.2.6 2.2.6" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/></svg>'
};
function pohDaysCell(l, live) {   // 수주 120: 그림은 운송을 고르면 늘(날짜가 비어도), 안 고르면 같은 자리에 느낌표 + "운송 확인 필요"(사용자 "왜 어떤 P\u004f는 비행기 배 그림 있고 어떤 것은 없냐?")
  var D = pohDays(l), md = l.mode === 'air' || l.mode === 'sea' ? l.mode : '', dn = !!l.pjShipDone;
  var need = !md && live && !l.closed ? (bangIsOff(l, 'pohp-mode') ? '' : '<span class="pomdq" title="운송(해운 | 항공)을 아직 안 골랐어. 왼쪽 운송 칸에서 고름"><i class="pomdb" aria-hidden="true"></i>운송 확인 필요</span>') : '';   // 좁은 창 = 같은 글을 화살표 밑으로(위는 소요일만, 열이 안 넓어짐)
  return '<div class="trkc podays' + (md ? ' m-' + md : '') + (dn ? ' dn' : '') + (need ? ' pond' : '') + (D ? (D.n < 0 ? ' bad' : '') : ' z') + '" data-f="days" title="' + (D ? '출하일 → 희망 도착일 ' + D.n + '일' : '출하일과 희망 도착일을 날짜로 적으면 자동') + '"><span class="poarl">' + (md ? POH_MODEICO[md] : need) + (D ? (D.n >= 0 ? '+' : '') + D.n + '일' : '') + '</span><span class="poarw" aria-hidden="true"></span>' + (need ? '<span class="pomdq2">' + need + '</span>' : '') + '</div>';
}
/* P\u004f 전체 경고(선적 띠 아래): 모델별 항차 합 ≠ P\u004f 수량 · 항차 모델이 P\u004f에 없음(빨강), 맞으면 흐린 ✓ */
function pohWarnHtml(c, lots) {
  var R = [], ok = '';
  if (ui.pohMsg && ui.pohMsg.id === c.id) R.push(ui.pohMsg.t);
  if (lots.length && Array.isArray(c.pjMods) && c.pjMods.length) {
    var by = {}, ord = [], tp = 0, tl = 0, all = true;
    c.pjMods.forEach(function (x) { var k = pohKey(x.m), q = qtyBare(x.q); if (!k) return; if (!by[k]) { by[k] = { m: x.m, po: 0, poOk: true, lt: 0, ltOk: true, n: 0 }; ord.push(k); } if (/^\d+$/.test(q)) by[k].po += +q; else by[k].poOk = false; });
    var odd = [];   // 위 모델 목록에 없는 항차 모델
    lots.forEach(function (l, i) {
      var k = pohKey(l.model), q = qtyBare(l.qty); if (!k) return;
      if (!by[k]) { odd.push(pohLotLab(l, i) + ' ' + String(l.model).trim()); all = false; return; }
      by[k].n++; if (/^\d+$/.test(q)) by[k].lt += +q; else by[k].ltOk = false;
    });
    /* 문구(사용자 12/19 "무슨 말이야" → "워딩만 바꿔줘"): 같은 원인(이름이 다름)은 한 줄 "모델명 불일치: 3차 X ↔ 위 Y" */
    var lone = ord.filter(function (k) { return !by[k].n; });
    odd.forEach(function (t, j) { var k = lone[j]; R.push('모델명 불일치: ' + t + (k ? ' ↔ 위 ' + by[k].m : ' (위 모델 목록에 없음)')); });
    lone.slice(odd.length).forEach(function (k) { var x = by[k]; R.push(x.m + '(' + (x.poOk ? x.po : '?') + '대): \ud56d\ucc28 줄이 없음'); all = false; });
    if (lone.length) all = false;
    ord.forEach(function (k) {
      var x = by[k];
      if (!x.n) { /* 위에서 씀 */ }
      else if (x.poOk && x.ltOk && x.po !== x.lt) { R.push(x.m + ': \ud56d\ucc28 합 ' + x.lt + '대 ≠ 판매 수량 ' + x.po + '대'); all = false; }
      else if (!x.poOk || !x.ltOk) all = false;
      tp += x.po; tl += x.lt;
    });
    if (all && ord.length) ok = '\ud56d\ucc28 합 ' + tl + '대 = 판매 수량 ' + tp + '대';
  }
  if (!R.length && !ok) return '';
  return '<div class="pow">' + R.map(function (t) { return '<span class="pown r">' + esc(t) + '</span>'; }).join('') + (ok ? '<span class="pown ok">✓ ' + esc(ok) + '</span>' : '') + '</div>';
}
/* Main Tool 띠 = 장비마다 작은 카드(사용자 12/19 "한 줄로 쭉 늘어놓으면 한눈에 안 들어와, 위아래로 섞어서 · 열 땐 열고 접을 땐 접게, 늘 접혀 있는 건 싫어 · 화면 끝까지 길게 X").
 * 카드 머리 한 줄 = [접기 ›] 장비명 · Process (접기 없음), 몸 = 이름표 | 값 두 열(가스 · 인렛 · 총 배기량 / 채널 · 연결 · 온도).
 * 기본은 펼침, 접은 카드만 이 기기에 기억(ui.sjf.mtf['P\u004f id:줄']). 카드 폭 = 내용만큼, 여러 개면 옆으로 놓다가 넘치면 다음 줄로. ↑↓ = 카드 안 위 · 아래 줄 */
var ICO_MTF = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>';
function pohFoldOn() { return false; }   // 접기 없음(사용자 12/19 "펼치기 접기 없애"). 내용은 늘 보임
ACT.pohToolFold = function (el, e) {
  if (e) e.stopPropagation(); var id = el.getAttribute('data-id'), k = id + ':' + el.getAttribute('data-k'); ui.sjf.mtf = ui.sjf.mtf || {};
  if (ui.sjf.mtf[k]) delete ui.sjf.mtf[k]; else ui.sjf.mtf[k] = 1; sjSaveUi(); render();
};
function pohFoldShift(c, i) {   // i번 카드를 뺐을 때 뒤 카드들의 접힘 기억을 한 칸씩 당김
  var F = ui.sjf.mtf; if (!F) return; var n = 0, k; for (k in F) { var m = k.indexOf(':'); if (k.slice(0, m) === c.id) n = Math.max(n, +k.slice(m + 1) + 1); }
  for (var j = i; j < n; j++) { if (F[c.id + ':' + (j + 1)]) F[c.id + ':' + j] = 1; else delete F[c.id + ':' + j]; }
  delete F[c.id + ':' + n]; sjSaveUi();
}
function pohToolSum(x, kd) {
  var a = [];
  if (kd === 'scr') { if (x.sp) a.push(x.sp); }   // 스크러버 사양은 모델 줄로 옮김
  else if (kd === 'chi') {
    var n = parseInt(x.ch, 10) || 0, T = (x.chT || []).slice(0, n || 12).filter(Boolean).map(function (v) { var lh = pohChSplit(v); return (lh.lo || '?') + '~' + (lh.hi || '?'); });
    if (x.s) a.push(x.s);   // 채널 사양은 칠러 모델 줄로 옮김
  } else if (x.s) a.push(x.s);
  return a.join(' · ');
}
function pohToolsHtml(c, live) {
  var T = pohTools(c), rows = T.length ? T : [{ t: '', p: '', s: '', ch: '' }], kd = pohKindOf(c), MM = pohMods(c, pohLots(c));
  var LK = rows.map(function (x) { var t = String(x.t || '').trim(); return t ? MM.filter(function (m) { return m.m && String(m.mt || '').trim() === t; }).map(function (m) { return m.m + (m.q ? '(' + m.q + '대)' : ''); }).join(', ') : ''; });   // 물리는 GST 모델(기본 띠에서 고른 것)
  var h = '<div class="pob pob3"><span class="pobl">Main Tool</span><div class="pobc"><div class="potools" role="list" aria-label="Main Tool">';
  rows.forEach(function (x, i) {
    var L = function (n) { return 'Main Tool ' + (i + 1) + ' ' + n; }, own = function (f) { return live && ui.pohOwn === 'poht-' + c.id + '-' + i + '-' + f; };
    var fold = pohFoldOn(c, i), B = [], row = function (k, v, top) { B.push('<span class="potk' + (top ? ' top' : '') + '">' + k + '</span><span class="potv"' + (top ? '' : ' data-mr') + '>' + v + '</span>'); };
    if (kd === 'chi') {   // 칠러: Main Tool 카드 = 장비명 · Process · 공정만. 채널 수 · 연결 · 채널별 위치 · 온도 · 제어 · Switching · 확인 필요는 기본 띠 칠러 모델 줄 밑(사용자 12/19 밤 "온도 제어는 메인툴이 아니라 칠러")
      row('공정', pohPrcCell(c, i, x, L, own, live));
    } else if (kd === 'scr') {   // 스크러버 카드 = 장비명 · Process · 공정만(12/19 밤 사용자 "인렛은 스크러버에 있는 거 아님?" → 가스 · NF3 · 인렛 · 배기량은 기본 띠 스크러버 모델 줄 오른쪽). 공정 = 새 칸 sp(옛 s는 가스였음 → 모델 줄 처리 가스로 읽힘)
      row('공정', own('sp') ? (RDM ? pohTa : pohIn)(c, i, 'sp', x.sp, '공정 이름', 'pots', L('공정'), 'pohToolSet', 'poht', live) : !x.p && !x.sp ? pohWaitHtml(L('공정')) : pohSel(c, i, 'sp', x.sp || '', pohPrcOpts(x.p, c), '', 'pots', L('공정'), 'pohToolSet', 'poht', live, true));
    } else row('공정', pohPrcCell(c, i, x, L, own, live));
    var sum = fold ? pohToolSum(x, kd) : '', empty = !(x.t || x.p || (kd === 'scr' ? x.sp : x.s) || (kd === 'chi' && x.ch));
    h += '<div class="potl' + (empty ? ' z' : '') + (fold ? ' fold' : '') + '" role="listitem" aria-label="' + esc(x.t || 'Main Tool ' + (i + 1)) + '">' +
      '<div class="potch" data-mr>' +
      '<span class="pott pottro' + (String(x.t || '').trim() ? '' : ' need') + '" title="장비명은 위 기본 띠 &quot;→ 물리는 Main Tool&quot;에서만 고침" aria-label="' + esc(L('장비명')) + '">' + esc(String(x.t || '').trim() || '확인 필요') + '</span>' + pohSel(c, i, 'p', x.p, pohProcOrd(c), '확인 필요', 'potp', L('Process'), 'pohToolSet', 'poht', live) +
      (LK[i] ? '<span class="potln" title="이 장비에 물리는 GST 모델 (기본 띠에서 고름)"><span class="pjarr" aria-hidden="true">←</span>' + esc(LK[i]) + '</span>' : '') +
      (fold ? '<button type="button" class="potsum' + (sum ? '' : ' z') + '" data-a="pohToolFold" data-id="' + c.id + '" data-k="' + i + '" title="펼치기" tabindex="-1">' + esc(sum || '펼쳐서 적기') + '</button>' : '') +
      (live && T.length ? '<button type="button" class="pohx" data-a="pohToolDel" data-id="' + c.id + '" data-k="' + i + '" title="이 장비 빼기" aria-label="Main Tool ' + (i + 1) + ' 빼기" tabindex="-1">' + ICO.x + '</button>' : '') + '</div>' +
      (fold ? '' : '<div class="potcb">' + B.join('') + '</div>') + '</div>';
  });
  return h + (live ? '<button type="button" class="poadd" data-a="pohToolAdd" data-id="' + c.id + '" title="Main Tool 하나 더" aria-label="Main Tool 더하기">+</button>' : '') + pohChk(c, 'pjTools') + '</div></div></div>';
}
/* 폰 · 폴드: 정보 표(1,200 ~ 2,000px)를 굴리는 동안 어느 P\u004f 것인지 위에 얇은 줄로 남음(수주 199, 검사 F094). 머리 줄 밑에 숨어 있다가 머리 줄이 지나가면 보임. PC 는 머리 줄이 통째로 붙어 있음 */
function rdPin(c) {
  if (!RDM || RDM === 's') return ''; var n = poNo(c), co = IX.company[c.companyId];
  return '<div class="rdpin" aria-hidden="true">' + (n ? '<b class="' + poNoK(n) + '">' + n + '</b>' : '') + '<span class="rdpn">' + esc(caseTitle(c)) + '</span>' + (co && !ui.co ? '<span class="rdpc">' + esc(co.name) + '</span>' : '') + '</div>';
}
function pohHtml(c, open, live) {
  var lots = pohLots(c);
  var f = RDM ? rdFit(c, lots) : null, st = f ? rdFitCss(f) : '';
  return '<div class="poh' + (f && f.x ? ' rdx' : '') + (f && f.ml ? ' rdml' : '') + (f && f.ux + f.ax ? ' rdul' : '') + '" data-id="' + c.id + '"' + (st ? ' style="' + st + '"' : '') + '>' + rdPin(c) + pohTop(c, lots, open, live) + pohShipHtml(c, lots, live) + '</div>';   // Main Tool 띠 없앰(12/19 밤 사용자 "메인툴 내용 위에 다 쓰는데 이거 밑에 왜 있는 거지?") → Process · 공정은 기본 띠 [물리는 Main Tool] 테두리 안
}

/* ── 키: 머리 안 칸(.pgi) = Enter · Tab 다음 칸, Shift = 앞 칸, ↑↓ = 같은 표 위 · 아래 줄, Esc = 원래 값. 순서 = 머리 → 줄 칸(textarea.apf)과 이어짐 ── */
/* ent = Enter 로 옮김: 체크 칸에는 안 섬(Tab 은 섬). 체크 칸에 서면 이어 친 글이 아무 데도 안 적히고 띄어쓰기가 체크를 바꿨음(수주 202, 검사 F460) */
function pohNavList(row, ent) { var L = [].filter.call(row.querySelectorAll('textarea.apf, input.pgi, textarea.pgi, select.pgi, ' + (ent ? '' : 'input.pgchk, ') + 'input.fx, input.trkin'), function (x) { return x.offsetParent !== null && !x.closest('.apdet') && !x.readOnly && !x.disabled; }); return RDM ? rdNavSort(L) : L; }
/* 새 디자인(168r3): 모델 표는 요소 순서(모델명 · 수량 · 비고 · 사양 · PLM Code · 단가 · Main Tool)와 보이는 순서가 다름 → Enter · Tab 은 보이는 순서로(12/20 "키 순서 = 읽는 순서"):
 * 윗줄(모델명 → 방식 → 채널 · 인렛 수 → 판매 수량 → 단가 → 비고 → 장비명 → 사용 챔버 수 → Process → 공정) → 아랫줄 왼쪽(채널별 · 최대 처리 용량 · 처리 가스) → 아랫줄 오른쪽(연결 · 확인 필요 · 총 배기량) → PLM Code (→ 비고: 이름이 긴 표 .rdx 는 비고가 맨 아래 줄) */
function rdNavRank(x) {
  if (RDM !== 's' || RDN) {   // 좁은 배치(168r4): 윗줄 → 단가 → 비고 → 사양(채널별 · 최대 처리 용량 · 처리 가스) → PLM Code → Main Tool(장비명 · 사용 챔버 수 · Process · 공정 · 총 배기량) → 연결 · 확인 필요
    if (x.closest('.poplmb')) return 50;
    if (x.closest('.pomt')) return x.closest('.pomdt') ? 65 : 60;
    if (x.closest('.pomdl')) return 70;
    if (x.closest('.pomprw')) return 14;
    if (x.closest('.pomxc')) return 15;
    if (x.closest('.pomhl')) return 10;
    return 40;
  }
  if (x.closest('.poplmb')) return 80;
  if (x.closest('.pomt')) return x.closest('.pomdt') ? 60 : 20;
  if (x.closest('.pomdl')) return 60;
  if (x.closest('.pomprw')) return 14;
  if (x.closest('.pomxc')) return x.closest('.poh.rdx') ? 90 : 15;
  if (x.closest('.pomhl')) return 10;
  return 40;
}
function rdNavSort(L) {
  var out = [], i = 0;
  while (i < L.length) {
    var mc = L[i].closest('.pomc'); if (!mc) { out.push(L[i++]); continue; }
    var run = []; while (i < L.length && L[i].closest('.pomc') === mc) run.push(L[i++]);
    run.map(function (x, k) { return [rdNavRank(x), k, x]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).forEach(function (t) { out.push(t[2]); });
  }
  return out;
}
function rdNavSide(x) { return RDM !== 's' || RDN ? '' : x.closest('.pomt, .pomdl') ? 'R' : x.closest('.pombx') ? 'L' : ''; }   // 모델 표 안: 우리 장비 쪽 | Main Tool 쪽
function pohKeyOf(x) { return x.getAttribute('data-fk') ? '[data-fk="' + x.getAttribute('data-fk') + '"]' : sjFxKey(x); }
function pohVal(el) {
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), k = parseInt(el.getAttribute('data-k'), 10), dc = el.getAttribute('data-c'); if (!c) return el.value;
  if (dc === 'pohModSet') { var mx = pohMods(c, pohLots(c))[k] || {}; return f === 'in' || f === 'ch' ? pohModSpecV(c, mx, f) : mx[f] || (/^(w|cap|x)$/.test(f) && typeof specVal === 'function' ? specVal(mx, f) : '') || ''; }   // Esc = 화면에 보이던 값(스펙 탭에서 따라온 값 포함)으로
  if (dc === 'pohToolSet') return ((pohTools(c)[k] || {})[f]) || '';
  if (dc === 'pohChSet') return ((pohTools(c)[k] || {})[f] || [])[parseInt(el.getAttribute('data-j'), 10)] || '';
  if (dc === 'pohChTSet') return pohChSplit(((pohTools(c)[k] || {}).chT || [])[parseInt(el.getAttribute('data-j'), 10)])[f] || '';
  if (dc === 'pohLotN') return String(Math.max(1, pohLots(c).length));
  if (dc === 'pohPoD') { var r = parseRdd(parseDateIn(c.pjPoD || '', now(), true) || ''); return r && !r.month ? pohWd(r.t) : c.pjPoD || ''; }
  if (dc === 'pohRfqD') { var rq = parseRdd(parseDateIn(c.pjRfqD || '', now(), true) || ''); return rq && !rq.month ? pohWd(rq.t) : c.pjRfqD || ''; }   // RFQ 접수일(64-rfq.js)
  if (el.tagName === 'SELECT') { var o0 = el.querySelector('option[selected]'); return o0 ? o0.value : ''; }   // 고르는 칸 Esc = 그린 때 고른 값(select엔 defaultValue가 없어 빈 칸으로 보이던 것)
  return el.defaultValue;
}
function pohVert(el, d) {
  if (RDM && (RDM !== 's' || RDN)) return '';   // 새 디자인에서 칸을 다시 놓은 폭(아이패드 · 작은 노트북 · 폰): 적힌 차례와 화면 차례가 다름 → 늘 화면에서 바로 위 · 아래 칸(pohGeo). 검사 F216: ↑ 를 눌렀는데 86px 아래 칸으로 갔음
  var card = el.closest('.potl') || el.closest('.pomch'), f = el.getAttribute('data-f');
  if (card && RDM === 's' && rdNavSide(el)) return '';   // 새 디자인 옆 배치(검사 F003): 연결 · 확인 필요가 오른쪽 Main Tool 쪽으로 갔으니 적힌 차례 말고 화면에서 바로 위 · 아래 칸(pohGeo, 같은 쪽끼리)으로
  if (card) {   // Main Tool 카드: 카드 안 위 · 아래 줄(같은 칸이 있으면 그 칸, 없으면 그 줄 첫 칸)
    var m = el.closest('[data-mr]'), M = [].slice.call(card.querySelectorAll('[data-mr]')), nm = m && M[M.indexOf(m) + d], qm = nm && (nm.querySelector('.pgi[data-f="' + f + '"]') || nm.querySelector('.pgi'));
    return qm ? qm.getAttribute('data-fk') : '';
  }
  var r = el.closest('[data-pgr]'); if (!r || RDM === 's' && r.getAttribute('data-pgr') === 'm' && rdNavSide(el)) return '';   // 새 디자인: 모델 줄에서 ↓ = 그 모델의 채널 줄 · PLM Code 먼저
  var R = [].slice.call((r.closest('.sudt') || r.parentNode).querySelectorAll('[data-pgr="' + r.getAttribute('data-pgr') + '"]')), n = R[R.indexOf(r) + d], q = n && n.querySelector('.pgi[data-f="' + f + '"]');
  return q ? q.getAttribute('data-fk') : '';
}
if (SJ) document.addEventListener('keydown', function (e) {
  var el = e.target; if (!el || !el.classList || !el.classList.contains('pgi') || e.isComposing || e.keyCode === 229) return;
  var k = e.key;
  var isSel = el.tagName === 'SELECT';
  if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); escAt = Date.now(); el.value = pohVal(el); dateClear(el); el.blur(); return; }
  if (isSel && (k === 'ArrowUp' || k === 'ArrowDown') && !e.altKey && !pohVert(el, k === 'ArrowUp' ? -1 : 1)) { e.preventDefault(); if (RDM) pohNavTo(pohGeo(el, k === 'ArrowUp' ? 'u' : 'd')); return; }   // 끝 줄에서 값이 몰래 바뀌지 않게
  if (!isSel && (k === 'ArrowUp' || k === 'ArrowDown') && !e.ctrlKey && !e.metaKey && !e.altKey) { txtArrow(el, e); e.stopPropagation(); return; }   // 고치는 중 ↑ ↓ = 글 안에서만(맨 앞 · 맨 끝, 수주 105 사용자 "HOME버튼처럼"). 칸 이동은 고른 칸 상태(위 window 처리)에서만
  if (k === 'F2') { if (isSel) return; e.preventDefault(); var n0 = el.value.length; try { el.setSelectionRange(n0, n0); } catch (x) {} return; }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  var row = el.closest('.apr') || el.closest('.sudet'), to = '', go = 0;   // Set-up 상세일정 창(65-sud.js) 안 = 창 안 칸 순서
  if (k === 'Enter' || k === 'Tab') go = e.shiftKey ? -1 : 1;
  else if (k === 'ArrowUp' || k === 'ArrowDown') { to = pohVert(el, k === 'ArrowUp' ? -1 : 1); if (!to) return; }
  else return;
  e.preventDefault(); e.stopPropagation();
  if (go && row) { var L = row.classList.contains('apr') && typeof apNavAll === 'function' ? apNavAll(row, k === 'Enter') : pohNavList(row, k === 'Enter'), nx = L[L.indexOf(el) + go]; to = nx ? pohKeyOf(nx) : ''; } else if (to) to = '[data-fk="' + to + '"]';
  var sd = !!row && row.classList.contains('sudet'); if (sd && go > 0 && !to && (to = sudMoreFk(el))) to = '[data-fk="' + to + '"]';   // 상세일정 창 계획 맨 아랫줄 = 밑에 새 줄(65-sud.js)
  var fk = to && /^\[data-fk="([^"]+)"\]$/.exec(to), fn = CHG[el.getAttribute('data-c')];
  if (el === pohEd) pohEd = null;   // Enter · Tab = 다 쓴 칸. 갈 칸이 없어 제자리에 남아도 '고른 칸'으로(30-core render 의 aEd 가 '고치는 중'으로 잇지 않게, 검사 F266)
  ui.focus = fk ? fk[1] : ''; try { if (fn) fn(el); } finally { ui.focus = ''; }
  var q = to && document.querySelector(to);
  if (!q && fk && go && document.activeElement === document.body && row.getAttribute('data-id')) {   // 갈 칸이 저장하면서 다른 칸으로 바뀜(새 PO 의 "몇 항차" = 단일 줄이 항차 줄들로) → 새로 그린 데서 이 칸 다음 칸(수주 199, 검사 F381)
    var r2 = document.querySelector('.apr[data-id="' + row.getAttribute('data-id') + '"]'), L2 = r2 ? apNavAll(r2, k === 'Enter') : [], me = pohKeyOf(el), i2 = L2.findIndex(function (x) { return x.matches(me); }); q = i2 >= 0 ? L2[i2 + go] : null;
  }
  if (q && q !== el) { focusQuiet(q); pohSelAll(q); }
  else if (!q && document.activeElement === el) el.blur();
  else if (!q && sd && go && document.activeElement && document.activeElement.getAttribute('data-fk') === el.getAttribute('data-fk')) document.activeElement.blur();   // 창의 맨 끝 · 맨 앞 칸: 고른 채 남으면 이어 친 글이 방금 쓴 글을 덮음(수주 202)
}, true);

/* 선적 띠 항차 줄 · #k 줄 우클릭 = 삭제하기(사용자 12/19 "우클릭 삭제 모르냐", 다른 곳과 같은 규칙).
 * 항차 = 삭제한 것에 7일 보관 + 뒤 번호 당김(1차 · 2차 …), #k = 그 대 하나를 빼고(대수 −1) #번호 당김. 둘 다 Ctrl+Z */
function pohRenum(L) {
  L.forEach(function (y, j) { var nm = String(y.name || '').trim(), m = /^(\d+)\s*차(.*)$/.exec(nm); y.order = j + 1; if (m && +m[1] - 1 !== j) y.name = (j + 1) + '차' + m[2]; touch('cases', y); });
}
if (SJ && typeof document !== 'undefined') document.addEventListener('contextmenu', function (e) {
  var r = e.target && e.target.closest && e.target.closest('.poh .poln[data-id]:not(.poh0)'); if (!r || ui.linkFrom || ui.modal) return;
  var l = IX.cs[r.getAttribute('data-id')], o = l && IX.cs[l.parent]; if (!l || !o || !isLot(l) || l.del || o.closed) return;   // 항차를 안 나눈 P\u004f 줄 = P\u004f 메뉴 그대로
  var t = e.target; if ((t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') && t.selectionStart !== t.selectionEnd) return;   // 글을 골라 둔 칸은 브라우저 메뉴(복사 등)
  e.preventDefault(); e.stopPropagation();
  var k = r.classList.contains('posub') ? parseInt(r.getAttribute('data-k'), 10) : -1, z = window.ZM || 1;
  ui.menu = false; ui.pop = { type: 'pohlot', id: l.id, k: k >= 0 ? k : -1, x: Math.max(8, Math.min(e.clientX, winW() - 240 * z)), y: Math.max(8, Math.min(e.clientY, winH() - 80 * z)) };
  render();
}, true);
function pohLotPop(P) {
  var l = IX.cs[P.id], o = l && IX.cs[l.parent]; if (!l || !o) return '';
  var i = lotsOfOrder(o).indexOf(l), nm = pohLotLab(l, i) + (P.k >= 0 ? ' #' + (P.k + 1) : ' ' + String(l.model || '').trim());
  return '<div class="pop blkpop" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px"><div class="ph tx" style="max-width:240px">' + esc(nm.trim()) + '</div>' +
    '<button class="pdel" data-a="pohLotDel" data-id="' + l.id + '" data-k="' + P.k + '">삭제하기 <span class="mut">(' + (P.k >= 0 ? 'Ctrl+Z' : 'Ctrl+Z · 7일 보관') + ')</span></button></div>';
}
function pohLotDelEls(id, k) {
  var q = function (sel) { return [].slice.call(document.querySelectorAll(sel)); };
  if (k >= 0) return q('.poh .posub[data-id="' + id + '"][data-k="' + k + '"]');
  return pohLotEls(id).concat(q('.rail .ri[data-id="' + id + '"]'), q('.bd .crow[data-id="' + id + '"]'));
}
/* 항차를 지우면 판에서 같이 사라지는 것 = ② 선적 줄 · ③ Set-up 줄 · 그 항차 할 일 묶음(검사 F273: 선적 줄에만 테가 있어 할 일까지 지워지는 걸 몰랐음). 새 디자인 Set-up 줄은 제 상자가 없어(display:contents) 그 안 칸들 */
function pohLotEls(id) {
  var out = []; [].forEach.call(document.querySelectorAll('.poh .poln[data-id="' + id + '"], .poh .posur[data-id="' + id + '"], .aplot[data-id="' + id + '"]'), function (e) { if (getComputedStyle(e).display === 'contents') out.push.apply(out, e.children); else out.push(e); }); return out;
}
ACT.pohLotDel = function (el, e) {
  if (e) e.stopPropagation(); ui.pop = null;
  var l = IX.cs[el.getAttribute('data-id')], k = parseInt(el.getAttribute('data-k'), 10), o = l && IX.cs[l.parent]; if (!l || !o || !isLot(l) || l.del) { render(); return; }
  var L = lotsOfOrder(o), i = L.indexOf(l), lab = pohLotLab(l, i);
  if (k >= 0) {
    var q = pjN(qtyBare(l.qty)); if (k >= q) { render(); return; }
    change(function () {
      var old = { model: String(l.model || '').trim(), qty: qtyBare(l.qty) }, S = (l.pjSets || []).slice(0, q); while (S.length < q) S.push({ to: '', nt: '' });
      S.splice(k, 1); l.qty = String(q - 1); l.pjSets = S.map(function (x) { return Object.assign({}, x); });
      if (q - 1 < 2) { l.pjSplit = ''; if (S[0] && String(S[0].to || '').trim()) l.dest = String(S[0].to).trim(); }
      pohLotRename(l, i, old); touch('cases', l);
    }, '지웠어: ' + lab + ' #' + (k + 1) + ' (Ctrl+Z로 되돌리기)');
    return;
  }
  change(function () {
    trashMark('cases', l, l.id, now()); pohRenum(L.filter(function (x) { return x !== l; }));
    if (ui.sel === l.id) ui.sel = ''; if (ui.only === l.id) ui.only = ''; ui.trashHot = Date.now();
  }, '지웠어: ' + lab + ' (Ctrl+Z로 되돌리기 · 7일 보관)');
};

/* ── 엑셀 칸처럼(사용자 12/19 "클릭 안 하고 내용 안 적을 때는 방향키로 이 칸 저 칸 왔다 갔다" · "다 쓰고 Enter 누르면 다시 방향키로" · "엑셀 셀들처럼") ──
 * P/O 머리 칸은 두 상태: 고르기(키로 옴 · Enter · Tab 뒤) = ←→↑↓로 옆 · 위아래 칸(화면에 보이는 자리 기준), 글을 치면 그 칸에 씀(고르기 땐 글 전체가 골라져 있어 바로 바뀜)
 * 고치기(마우스로 누름 · F2 · 글 치는 중) = 방향키는 글 안에서, Enter = 저장하고 다음 칸(고르기), Esc = 쓰던 것 버리고 그 칸 고르기. 고르기 상태 칸 = 띠 색 두꺼운 테 */
var pohEd = null;
function pohCellOf(t) { return t && t.closest && t.closest('.poh') && t.matches && t.matches('input.pgi, textarea.pgi, select.pgi, input.trkin, textarea.apf') ? t : null; }
function pohEdit(el) { pohEd = el; if (el && el.classList) el.classList.remove('pnav'); }   // 고치기 시작 = 날짜 칸은 요일 빼고(53-dates)
function pohGeo(el, d) {
  var box = el.closest('.poh'); if (!box) return null;
  var L = [].filter.call(box.querySelectorAll('textarea.apf, input.pgi, textarea.pgi, select.pgi, input.trkin'), function (x) { return x !== el && x.offsetParent !== null && !x.readOnly && !x.disabled; });
  /* 위에 붙은 머리 줄의 칸은 원래 자리(카드 맨 위)로 셈(수주 200, 검사 F449): 굴린 채 ↑ 하면 바로 위 칸 말고 머리 줄 칸으로 튀었고, 머리 줄에서 ↑ 하면 그 밑에 숨은 칸으로 갔음. 머리 줄에서 ↓ 만 보이는 대로(바로 아래 보이는 칸) */
  var hd = RD && box.querySelector('.pohd'), hs = 0; if (hd && hd.nextElementSibling && !(d === 'd' && hd.contains(el))) hs = Math.max(0, hd.getBoundingClientRect().bottom - hd.nextElementSibling.getBoundingClientRect().top);
  function gR(x) { var b = x.getBoundingClientRect(); return hs > 2 && hd.contains(x) ? { left: b.left, right: b.right, width: b.width, height: b.height, top: b.top - hs, bottom: b.bottom - hs } : b; }
  var r = gR(el), best = null, bs = Infinity, sd = RDM ? rdNavSide(el) : '', sx, bx = RDM ? el.closest('.pob') : null, bl = bx ? bx.getBoundingClientRect().left : 0;
  L.forEach(function (x) {
    var b = gR(x), s;
    if (d === 'l' || d === 'r') {
      var ov = Math.min(r.bottom, b.bottom) - Math.max(r.top, b.top); if (ov < Math.min(r.height, b.height) * 0.5) return;
      var dx = d === 'r' ? b.left - r.right : r.left - b.right; if (dx < -2) return; s = dx;
    } else {
      if (x.classList.contains('ponin') && el.closest('.poplm')) return;   // PLM Code 칸에서 ↑ ↓ = 항차 줄 사이(왼쪽 가운데 [n] 항차 칸으로 안 샘)
      if (RDM && x.classList.contains('ponin') && Math.abs(b.left - r.left) > 240) return;   // 새 디자인: "몇 [n] 항차" 칸은 선적 머리 줄 오른쪽 끝 → 왼쪽 칸에서 ↑ ↓ 로 거기까지 건너뛰지 않게
      if (RDM && sd && (sx = rdNavSide(x)) && sx !== sd) return;   // 새 디자인: 모델 표 안에서 ↑ ↓ 는 같은 쪽(우리 장비 | Main Tool)끼리 — 옆쪽 칸이 세로로 더 가깝다고 그리로 건너뛰지 않게
      if (bx && (sx = x.closest('.pob')) && sx !== bx && Math.abs(sx.getBoundingClientRect().left - bl) > 40) return;   // 새 디자인 세 단(와이드): ↑ ↓ 는 같은 단 안에서만(검사 F214: ① 모델명에서 ↓ 하면 오른쪽 ② 선적으로 튀었음)
      if (RDM && !bx && d === 'd' && (sx = x.closest('.pob')) && sx.getBoundingClientRect().left - box.getBoundingClientRect().left > 200) return;   // PO 목표에서 ↓ = 맨 왼쪽 단(① 기본)으로
      var dy = d === 'd' ? b.top - r.bottom : r.top - b.bottom; if (dy < -2) return;
      s = Math.round(dy / 8) * 100000 + Math.abs(b.left - r.left);   // 가장 가까운 줄 → 그 줄에서 왼쪽 끝이 가장 가까운 칸(같은 칸 줄)
    }
    if (s < bs) { bs = s; best = x; }
  });
  if (!best && (d === 'l' || d === 'r')) {   // 그 줄 끝이면 앞 · 다음 칸(다음 줄로 이어짐)
    var A = [].filter.call(box.querySelectorAll('textarea.apf, input.pgi, textarea.pgi, select.pgi, input.trkin'), function (x) { return x.offsetParent !== null && !x.readOnly && !x.disabled; });
    if (RDM) A = rdNavSort(A);
    best = A[A.indexOf(el) + (d === 'r' ? 1 : -1)] || null;
  }
  return best;
}
/* 옮겨 간 칸 = 곧바로 글 전체 고름. 뒤(setTimeout)로 미루면 느린 PC 에서 바로 이어 친 글자가 옛 글 뒤에 붙음(수주 186) */
function pohSelAll(q) { try { if (q.tagName !== 'SELECT') q.select(); } catch (x) {} }
function pohNavTo(q) {
  if (!q) return; focusQuiet(q); q.classList.add('pnav');
  try { if (q.tagName !== 'SELECT') q.select(); } catch (x) {}
}
if (SJ && typeof window !== 'undefined') {
  document.addEventListener('mousedown', function (e) { var t = pohCellOf(e.target); if (t) pohEdit(t); }, true);
  document.addEventListener('input', function (e) { var t = pohCellOf(e.target); if (t && t.tagName !== 'SELECT') pohEdit(t); }, true);
  document.addEventListener('focusin', function (e) {   // 키로 온 칸 = 고르기: 글 전체를 골라 둠(치면 바로 바뀜). 다른 처리가 커서를 끝으로 옮겨도 뒤에서 다시 고름
    var t = pohCellOf(e.target); if (!t || t === pohEd) return; t.classList.add('pnav');
    if (t.tagName !== 'SELECT') setTimeout(function () { if (document.activeElement === t && t !== pohEd) try { t.select(); } catch (x) {} }, 0);
  });
  document.addEventListener('focusout', function (e) { var t = pohCellOf(e.target); if (t) { t.classList.remove('pnav'); if (t === pohEd) pohEd = null; } });
  window.addEventListener('keydown', function (e) {
    var el = pohCellOf(e.target); if (!el || e.isComposing || e.keyCode === 229) return;
    if (e.key === 'F2' && el.tagName !== 'SELECT') { e.preventDefault(); e.stopPropagation(); pohEdit(el); var n = el.value.length; try { el.setSelectionRange(n, n); } catch (x) {} return; }   // F2 = 고치기(글 끝에 커서)
    if (e.key === 'Escape' && el === pohEd && el.tagName !== 'SELECT') {   // 고치다 Esc = 쓰던 것 버리고 그 칸 고르기 상태로(엑셀처럼). 고르기 상태에서 Esc = 칸에서 나감
      e.preventDefault(); e.stopPropagation(); el.value = el.defaultValue; dateClear(el); pohEd = null; el.classList.add('pnav'); try { el.select(); } catch (x) {} return;
    }
    /* "직접 입력"이 있는 고르는 칸에서 글자를 치면 = 그 글자부터 바로 글 칸(엑셀처럼, 첫 글자가 사라지지 않게) */
    if (el.tagName === 'SELECT' && e.key && e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey && el.querySelector('option[value="' + POH_OWN + '"]')) {
      e.preventDefault(); e.stopPropagation(); var ch = e.key, fk = el.getAttribute('data-fk');
      el.value = POH_OWN; el.dispatchEvent(new Event('change', { bubbles: true }));
      var q = document.querySelector('[data-fk="' + fk + '"]');
      /* 수주 104: 글 칸이 TEXTAREA(End-user · 고객사 등 apF)인 칸도 = 첫 글자 그대로. 예전엔 INPUT만 받아서 "Brown" → "rown"(12/20 사용자 "다시 한 번만 더 보이면… 그 어떤 칸에서든") */
      if (q && (q.tagName === 'INPUT' || q.tagName === 'TEXTAREA')) { if (document.activeElement !== q) q.focus(); q.value = ch; pohEdit(q); try { q.setSelectionRange(1, 1); } catch (x) {} q.dispatchEvent(new Event('input', { bubbles: true })); }
      return;
    }
    /* 고르는 칸은 마우스로 눌러 연 뒤에도 ← → = 옆 칸으로(닫힌 고르는 칸에서 브라우저가 ← → 로 값을 바꿔 저장하던 것 막음) */
    var selLR = el.tagName === 'SELECT' && /^Arrow(?:Left|Right|Up|Down)$/.test(e.key);   // ↑ ↓ 도: 마우스로 눌렀던 ▾ 에서 위 · 아래 항차의 같은 칸으로(수주 194, 검사 F308)
    if (el === pohEd && !selLR || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    var d = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd' }[e.key]; if (!d) return;
    e.preventDefault(); e.stopPropagation();
    var v = (d === 'u' || d === 'd') && el.classList.contains('pgi') ? pohVert(el, d === 'u' ? -1 : 1) : '', vq = v && document.querySelector('[data-fk="' + v + '"]');   // 모델 줄 · Main Tool 카드 = 같은 칸 위 · 아래 줄(전과 같음)
    var lsel = el.tagName === 'SELECT' && !!el.closest('.trkr');   // 고르는 칸(모델 · 운송 · 인코텀즈)도 같은 규칙(검사 F308)
    if ((!vq || lsel) && (d === 'u' || d === 'd') && (lsel || el.classList.contains('trkin'))) {   // 선적 항차 줄: ↑ ↓ = 위 · 아래 항차의 같은 칸(지금 앱에서 출하일 칸이 5px 낮아 2항차 출하일 ↑ 가 "몇 [n] 항차"로 튀었음)
      var tr = el.closest('.trkr'), tb = el.closest('.trk'), TR = tr && tb ? [].filter.call(tb.querySelectorAll('.trkr[data-id]'), function (x) { return !x.classList.contains('powb'); }) : [], tn = TR[TR.indexOf(tr) + (d === 'u' ? -1 : 1)];
      vq = tn && [].filter.call(tn.querySelectorAll((lsel ? 'select' : 'input.trkin') + '[data-f="' + el.getAttribute('data-f') + '"]'), function (x) { return x.offsetParent !== null && !x.readOnly && !x.disabled; })[0] || vq || null;
    }
    pohNavTo(vq || pohGeo(el, d));
  }, true);
}
/* 칸 폭 = 글만큼: field-sizing을 모르는 브라우저(사파리 · 파이어폭스 등)에서도 쓰는 동안 칸이 늘어 글이 안 잘림(12/19 밤 사용자 그림 "rown" 잘림) */
if (typeof document !== 'undefined' && !(window.CSS && CSS.supports && CSS.supports('field-sizing', 'content'))) document.addEventListener('input', function (e) {
  var el = e.target; if (el && el.tagName === 'INPUT' && el.classList.contains('pgi') && el.type !== 'checkbox') el.size = Math.max(2, (el.value || el.placeholder || '').length + 1);
  else if (el && el.tagName === 'TEXTAREA' && el.classList.contains('pota')) el.cols = Math.max(6, Math.min(40, (el.value || el.placeholder || '').length + 1));
}, true);
/* 쓰는 동안 글 칸이 글보다 좁아 앞 글이 잘려 보이던 것(12/19 밤 사용자 그림 "rown") = field-sizing을 못 쓰는 브라우저에서도 칸이 글만큼 늘어남 */
document.addEventListener('input', function (e) {
  var t = e.target; if (!t || t.tagName !== 'INPUT' || !t.hasAttribute('size') || !t.closest || !t.closest('.poh')) return;
  var w = 0; String(t.value || t.placeholder || '').split('').forEach(function (ch) { w += ch.charCodeAt(0) > 0x2e80 ? 2 : 1; });
  t.size = Math.max(2, w + 1);
}, true);

/* ── 출하 · 도착 = 예상 | 완료 (수주 110, 12/20 사용자 "이런 건 예상 출하일이 아니라 컨펌됐어 출하가 · 다르게 구분 · 출하일도 예상 출하일로 · 그리고 희망 도착일") ──
 * 이름표 = "공장(GST) 예상 출하일" · "희망 도착일". 칸 우클릭 "출하 완료로 표시" / "도착 완료로 표시" ↔ "예상으로 되돌리기"(저절로 완료 처리 안 함).
 * 완료 = 날짜 앞 초록 ✓ 딱지(D-n 대신), 남은 날 색 · 요일 경고 · 지난 날짜 경고 없음. 저장 = l.pjShipDone · l.pjArrDone ('1', 더하기만) */
var POH_DONE = { pjShip: ['pjShipDone', '출하 완료'], date: ['pjArrDone', '도착 완료'] };
function pohDoneChip(f) { var D = POH_DONE[f]; return '<span class="podone" title="' + D[1] + ' (우클릭 → 예상으로 되돌리기)"><i aria-hidden="true">✓</i>' + D[1] + '</span>'; }
function pohDoneCtx(t) {
  var cell = t && t.closest && t.closest('.poh .poln[data-id]:not(.poh0) .trkc[data-f="pjShip"], .poh .poln[data-id]:not(.poh0) .trkc[data-f="date"]'); if (!cell) return null;
  var r = cell.closest('.poln[data-id]'), o = r && IX.cs[r.getAttribute('data-id')], f = cell.getAttribute('data-f'); if (!o || o.closed || o.del) return null;
  var on = !!o[POH_DONE[f][0]]; if (!on && !String(o[f] || '').trim()) return null;   // 날짜가 비면 완료 표시 안 띄움(빈 칸 = 느낌표 메뉴만)
  return { id: o.id, f: f, on: on };
}
function pohDoneBtn(D) { var L = POH_DONE[D.f]; return '<button type="button" class="pdone' + (D.on ? '' : ' on') + '" data-a="pohDone" data-id="' + esc(D.id) + '" data-f="' + D.f + '" data-v="' + (D.on ? '0' : '1') + '">' + (D.on ? '예상으로 되돌리기' : '<i aria-hidden="true">✓</i>' + L[1] + '로 표시') + '</button>'; }
function pohDoneInject(h, P) { return h ? h.replace(/^(<div class="pop[^>]*>)(<div class="ph[^>]*>[\s\S]*?<\/div>)?/, function (m) { return m + pohDoneBtn(P.done); }) : '<div class="pop blkpop donepop" style="left:' + zx(P.x) + 'px;top:' + zx(P.y) + 'px">' + pohDoneBtn(P.done) + '</div>'; }
function pohDoneMenu(e, D) {   // 50-bang 우클릭(빈 칸 느낌표)이 먼저 봄 → 날짜가 적힌 칸은 여기로. 항차 줄이면 그 줄 삭제하기 메뉴 맨 위에 한 줄
  e.preventDefault(); e.stopImmediatePropagation();
  var o = IX.cs[D.id], po = o && IX.cs[o.parent], z = window.ZM || 1, base = o && po && isLot(o) && !po.closed ? { type: 'pohlot', id: o.id, k: -1 } : { type: 'done' };
  ui.menu = false; ui.pop = Object.assign(base, { x: Math.max(8, Math.min(e.clientX, winW() - 240 * z)), y: Math.max(8, Math.min(e.clientY, winH() - 120 * z)), done: D });
  render();
}
ACT.pohDone = function (el, e) {
  if (e) e.stopPropagation(); ui.pop = null;
  var o = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), D = POH_DONE[f], on = el.getAttribute('data-v') === '1'; if (!o || o.closed || !D) { render(); return; }
  change(function () { if (on) o[D[0]] = '1'; else delete o[D[0]]; touch('cases', o); }, (on ? D[1] + '로 표시했어' : '예상으로 되돌렸어') + ' (Ctrl+Z로 되돌리기)');
};

/* ── 3 Set-up (수주 110, 12/20 사용자 "1월 초에 누구 출장 셋업 있다잖아. 그것도 추가해 봐") ──
 * 장비가 도착한 다음 = 현장 설치 지원. 선적 줄 끝에 칸을 더하면 1280에서 넘쳐서(이미 꽉 참) 기본 · 선적 다음 3번 판으로 따로: 항차마다 한 줄
 * [n항차] 시기(날짜든 "1월 초"든 글 그대로) · 지원 팀(글로벌CS팀 · 예전에 직접 적은 팀 · 직접 입력, 수주 112) · 인원(글) · 상태(예정 | 완료). 빈 칸 = 빨간 느낌표. 값은 사용자가 적음(자동으로 안 채움)
 * 저장 = 항차(없으면 P\u004f) l.suWhen · suTeam · suPpl · suSt (더하기만) */
var POH_SUST = [['plan', '예정'], ['done', '완료']];
function pohSuTeams() { return ['글로벌CS팀']; }   // 12/20 사용자 "지원팀은 글로벌CS팀 직접입력 넣어" → 글로벌CS팀 + 직접 입력한 팀(기억, pohOwnOpts) + 직접 입력. 업무 분장 팀은 안 씀
function pohSetupHtml(c, lots, live) {
  var self = !lots.length, rows = self ? [c] : lots, T = pohSuTeams();
  var h = '<div class="pob pobsu"><span class="pobl"><b class="pobn">3</b>Set-up<small>현장 설치 지원</small></span><div class="pobc"><div class="trk posu" role="table" aria-label="Set-up">' +
    '<div class="posur posuh" role="row"><span></span><span>시기</span><span>인원</span><span>상태</span><span>고객사향 일정 컨펌 메일 발송</span><span></span></div>';   // 12/20 사용자 "시기 인원 상태만 띄우고 나머진 다 상세일정으로" → 지원 팀은 상세일정 창 안
  rows.forEach(function (l, i) {
    var lv = live && !l.closed, lab = self ? '단일' : pohLotLab(l, i), L = function (n) { return lab + ' Set-up ' + n; }, fk = function (f) { return 'posu-' + l.id + '-0-' + f; };
    var inp = function (f, ph, cls) { return pohTa(l, 0, f, l[f] || '', ph, cls, L(cls === 'posuw' ? '시기' : cls === 'posut' ? '지원 팀' : '인원'), 'pohSuSet', 'posu', lv); };   // 글 칸 = 줄바꿈 칸(긴 글 안 잘림, 12/20 상시)
    var st = pohSel(l, 0, 'suSt', l.suSt || '', POH_SUST.map(function (x) { return x[0]; }), '', 'posus' + (l.suSt === 'done' ? ' done' : ''), L('상태'), 'pohSuSet', 'posu', lv, false, function (v) { return (POH_SUST.filter(function (x) { return x[0] === v; })[0] || [v, v])[1]; });
    h += '<div class="posur' + (l.suSt === 'done' ? ' done' : '') + '" role="row" data-id="' + l.id + '"><span class="posun">' + esc(lab) + '</span>' +
      '<span class="posuc">' + (sudFixed(l) ? sudFixShow(l, true) : inp('suWhen', '확인 필요', 'posuw')) + '</span><span class="posuc">' + sudBoardPpl(l, lv, L) + '</span><span class="posuc">' + st + '</span>' +
      '<span class="posuc posurep">' + sudRepSel(l, lv, 'posu', L('고객사향 일정 컨펌 메일 발송')) + sudFixIn(l, lv, 'posu', L) + '</span><span class="posuc posudc">' + sudBoardLink(l) + '</span></div>';
  });
  return h + '</div></div></div>';
}
/* ── 운송장 · 트래킹(수주 113, 12/20 사용자 "확정되면 트래킹 번호 공유해야 되나 봐 · 어디다 적지", 고객 메일 그림 = MAWB · HAWB · 추적 링크) ──
 * 출하 완료로 표시한 항차 바로 밑 하위 줄(가지 선 · 한 단계 작은 글씨). 항공 = 운송사 · MAWB · HAWB, 해운 = 선사 · B/L 번호. 운송 방식을 안 골랐으면 안내 글만.
 * 번호를 적으면 옆에 "추적 ↗"(운송사별 주소 틀 POH_TRK, 틀이 없는 운송사는 검색), (수주 120: "안내 복사"는 앱 전체에서 뺌, 사용자 "아무것도 필요 없어"). 빈 칸 = 빨간 느낌표(50-bang 그대로).
 * 저장 = 항차(단일이면 P\u004f) l.pjCarr · pjMawb · pjHawb · pjBl (더하기만). 금주 변경사항 = 63-wk WK_CASE */
var POH_CARR = { air: ['DHL', 'FedEx', 'UPS'], sea: ['Maersk', 'MSC'] };
var POH_TRK = {   // 운송사 이름 → 추적 주소 틀({n} = 번호). 회사 · 고객 이름은 넣지 않음
  dhl: 'https://www.dhl.com/kr-ko/home/tracking.html?tracking-id={n}&submit=1',
  fedex: 'https://www.fedex.com/fedextrack/?trknbr={n}',
  ups: 'https://www.ups.com/track?tracknum={n}',
  maersk: 'https://www.maersk.com/tracking/{n}',
  msc: 'https://www.msc.com/en/track-a-shipment?trackingNumber={n}'
};
function pohTkInfo(l) {   // { mode, carr, no(추적에 쓸 번호), url, known(틀 있음), lines(안내 글) }
  var md = l.mode === 'sea' || l.mode === 'air' ? l.mode : '', carr = String(l.pjCarr || '').trim(), m = String(l.pjMawb || '').trim(), hb = String(l.pjHawb || '').trim(), bl = String(l.pjBl || '').trim();
  var no = md === 'sea' ? bl : (hb || m), t = POH_TRK[carr.toLowerCase().replace(/[^a-z]/g, '')];
  var url = !no ? '' : t ? t.replace('{n}', encodeURIComponent(no.replace(/\s+/g, ''))) : 'https://www.google.com/search?q=' + encodeURIComponent((carr ? carr + ' ' : '') + 'tracking ' + no);
  var L = [];
  if (md === 'air' && (m || hb)) L.push((m ? 'MAWB ' + m : '') + (hb ? (m ? ' (HAWB ' + hb + ')' : 'HAWB ' + hb) : ''));
  if (md === 'sea' && bl) L.push('B/L ' + bl);
  if (L.length && t) L.push('추적 - ' + carr + ': ' + url);
  return { mode: md, carr: carr, no: no, url: url, known: !!t, lines: L };
}
function pohTkRow(l, live, pre) {
  var md = l.mode === 'sea' || l.mode === 'air' ? l.mode : '', I = pohTkInfo(l), L = function (n) { return pre + n; };
  var cell = function (lab, html) { return '<span class="potkf"><span class="potkl">' + lab + '</span>' + html + '</span>'; };
  var h = '<div class="trkr poln powb" role="row" data-id="' + l.id + '"><span class="potr"></span><div class="powbc"><span class="powbt">운송장</span>';
  if (!md) h += '<span class="powbh">운송 방식(해운 | 항공)을 먼저 고르세요 ↑</span>';
  else {
    var cl = md === 'air' ? '운송사' : '선사';
    /* 수주 120 (12/20 사용자 "추적 버튼 좋은데 배송 추적으로 · 조금 더 hawb에 가까이 · 값 적힌 박스 bottom line 맞추라고 · 우측에"): 마지막 번호 칸(HAWB | B/L) 바로 오른쪽, 글 아랫선 = 칸 아래 테. "안내 복사"는 단추 · 우클릭 다 뺌(사용자 "이거 없애" · "안내 복사 전체에서 다 빼") */
    var trk = I.no ? '<a class="potrk" href="' + esc(I.url) + '" target="_blank" rel="noopener noreferrer" title="' + esc(I.known ? I.carr + ' 추적 페이지 (새 창)' : '이 운송사 추적 주소는 앱에 없어서 검색으로 (새 창)') + '">배송 추적' + (I.known ? '' : '(검색)') + ' ↗</a>' : '';
    h += cell(cl, live && ui.pohOwn === 'potk-' + l.id + '-0-pjCarr' ? (RDM ? pohTa : pohIn)(l, 0, 'pjCarr', l.pjCarr || '', cl + ' 이름', 'potkn', L(cl), 'pohTkSet', 'potk', live) : pohSel(l, 0, 'pjCarr', I.carr, POH_CARR[md], '', 'potkc', L(cl), 'pohTkSet', 'potk', live, true));   // "직접 입력"을 고르면 그 자리 글 칸(목록에 없는 운송사)
    if (md === 'air') h += cell('MAWB', pohIn(l, 0, 'pjMawb', l.pjMawb || '', '확인 필요', 'potkn', L('MAWB'), 'pohTkSet', 'potk', live)) + cell('HAWB', pohIn(l, 0, 'pjHawb', l.pjHawb || '', '확인 필요', 'potkn', L('HAWB'), 'pohTkSet', 'potk', live) + trk);
    else h += cell('B/L 번호', pohIn(l, 0, 'pjBl', l.pjBl || '', '확인 필요', 'potkn', L('B/L 번호'), 'pohTkSet', 'potk', live) + trk);
  }
  return h + '</div></div>';
}
CHG.pohTkSet = function (el) {
  var o = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), fk = el.getAttribute('data-fk'); if (!o || o.closed || !/^(pjCarr|pjMawb|pjHawb|pjBl)$/.test(f)) return false;
  if (el.value === POH_OWN) { pohOwnOpen(fk); return false; }
  var v = keepLine(el.value).trim();
  var wasOwn = ui.pohOwn === fk && el.tagName !== 'SELECT'; if (wasOwn) { ui.pohOwn = ''; if (v) pohOwnRec(f, v); }
  if (String(o[f] || '') === v) { if (wasOwn) render(); showSaved('[data-fk="' + fk + '"]', v); return false; }
  change(function () { if (v) o[f] = v; else delete o[f]; touch('cases', o); });
  showSaved('[data-fk="' + fk + '"]', v); return true;
};
CHG.pohSuSet = function (el) {
  var o = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), fk = el.getAttribute('data-fk'); if (!o || o.closed || !/^(suWhen|suTeam|suPpl|suSt)$/.test(f)) return false;
  if (el.value === POH_OWN) { pohOwnOpen(fk); return false; }
  var v = keepLine(el.value).trim(); if (f === 'suSt' && v && !/^(plan|done)$/.test(v)) v = '';
  var wasOwn = ui.pohOwn === fk && el.tagName !== 'SELECT'; if (wasOwn) { ui.pohOwn = ''; if (v) pohOwnRec(f, v); }   // 지원 팀 직접 입력 칸 = 줄바꿈 글 칸(TEXTAREA)이라 INPUT만 보면 기억이 안 됐음
  if ((f === 'suTeam' || f === 'suPpl') && Array.isArray(o.suCrew)) {   // 상세일정 줄이 있으면 판 칸 = 상세 첫 줄(같은 자료, 65-sud.js)
    var C = sudCrewW(o), cf = f === 'suTeam' ? 't' : 'n'; if (String(C[0][cf] || '') === v) { if (wasOwn) render(); showSaved('[data-fk="' + fk + '"]', v); return false; }
    change(function () { C[0] = Object.assign({}, C[0]); if (v) C[0][cf] = v; else delete C[0][cf]; o.suCrew = C; touch('cases', o); });
    showSaved('[data-fk="' + fk + '"]', v); return true;
  }
  if (String(o[f] || '') === v) { if (wasOwn) render(); showSaved('[data-fk="' + fk + '"]', v); return false; }
  change(function () { if (v) o[f] = v; else delete o[f]; touch('cases', o); });
  showSaved('[data-fk="' + fk + '"]', v); return true;
};

/* ── PLM Code = 장비마다 고유 번호(수주 158, 12/22 사용자 "장비마다 고유 번호가 있어. 그걸 적을 수 있게" · "PLM Code 라고 적어줘") ──
 * 수주 164 (12/22 사용자 "기본에 쓰고 싶은데"): 적는 곳 = ① 기본의 모델 줄 밑 하나뿐. 칸 수 = 그 모델 판매 수량, 2대부터 앞에 번호. 대수를 모르거나 파츠면 한 칸(적으면 하나 더).
 *   엑셀 등에서 여러 개를 붙여 넣으면 그 칸부터 차례로. 대수를 줄여도 적힌 코드는 안 숨김 → "수량보다 n개 많음". 느낌표는 빈 칸마다, 우클릭으로 없애면 그 모델 줄 전부. 복제하면 비움(48-dup).
 * ② 선적 = 다시 안 적음: 적은 코드를 보여 주기만(코드가 없으면 줄도 없음, 느낌표 없음). 같은 모델이 여러 항차로 나가면 1항차부터 대수만큼 차례로 나눠 보이고, 고르는 칸에서 다른 코드를 고르면 둘이 자리를 맞바꿈.
 * 저장 = pjMods[i].plm 하나. 수주 158~161에서 항차에 적은 l.pjPlm은 읽을 때 그 항차 자리에 끼워 보이고(plmFold), 다음에 무엇이든 고칠 때 옮겨 적음(plmMove, change 맨 앞). 항차 모델을 몰라 못 옮기는 코드는 항차에 그대로 두고 보여 줌 */
var PLM_MAX = 60, PLM_OLD = { t: 0, m: {} };
function plmTrim(A) { var L = (Array.isArray(A) ? A : []).map(function (x) { return String(x || '').trim(); }); while (L.length && !L[L.length - 1]) L.pop(); return L; }
function plmFold(c, lots, M) {   // 항차에 적힌 옛 코드를 모델 줄 M에 끼움(M만 바꿈). 돌려주는 값 = 끼운 항차들
  var out = [], E, at = {}; if (!lots.some(function (l) { return plmTrim(l.pjPlm).length; })) return out;
  E = pohLotEff(c);
  lots.forEach(function (l) {
    var e = E[l.id] || { m: l.model, q: qtyBare(l.qty) }, k = pohKey(e.m), x = k && M.filter(function (y) { return pohKey(y.m) === k; })[0], A = plmTrim(l.pjPlm), q = /^\d+$/.test(e.q) ? +e.q : A.length, a0 = at[k] || 0; at[k] = a0 + q;
    if (!x || !A.length) return;
    var B = plmTrim(x.plm), rest = [];
    A.forEach(function (v, j) { if (!v) return; if (j < q && !B[a0 + j]) { while (B.length < a0 + j) B.push(''); B[a0 + j] = v; } else rest.push(v); });
    x.plm = B; out.push(l); if (rest.length) (x.plmR = x.plmR || []).push.apply(x.plmR, rest);
  });
  M.forEach(function (x) { if (x.plmR) { x.plm = x.plm.concat(x.plmR); delete x.plmR; } });   // 자리가 없던 것은 맨 뒤(하나도 안 버림)
  return out;
}
function plmMove() {   // change() 맨 앞(20-store): 옛 항차 코드를 기본으로 옮겨 적음
  if (!SJ) return false; var any = false;
  doc.cases.forEach(function (o) {
    if (o.del || isLot(o)) return; var lots = pohLots(o); if (!lots.some(function (l) { return plmTrim(l.pjPlm).length; })) return;
    var M = pohMods0(o, lots), L = plmFold(o, lots, M); if (!L.length) return;
    var ks = {}; lots.forEach(function (l) { var k = pohKey(l.model); if (ks[k] !== false) ks[k] = bangIsOff(l, 'poplm-p0'); });
    var ok = Object.assign({}, o.pjOk || {}); M.forEach(function (x, i) { if (ks[pohKey(x.m)]) ok['poplm-p' + i] = 1; }); if (Object.keys(ok).length) o.pjOk = ok;   // 선적에서 없앤 느낌표도 따라감
    if (Date.now() - PLM_OLD.t > 3000) PLM_OLD.m = {}; PLM_OLD.t = Date.now();
    L.forEach(function (l) { plmTrim(l.pjPlm).forEach(function (v) { PLM_OLD.m[v] = 1; }); delete l.pjPlm; touch('cases', l); });
    pohModsPut(o, lots, M); touch('cases', o); any = true;
  });
  return any;
}
function plmWas(v) { return !!PLM_OLD.m[v] && Date.now() - PLM_OLD.t < 3000; }   // 금주 변경사항: 자리만 옮긴 코드는 바뀐 게 아님
function plmGet(o, m) { return plmTrim((pohMods(o, pohLots(o))[m] || {}).plm); }
function plmPut(o, m, A) {   // change() 안에서
  A = plmTrim(A); var lots = pohLots(o), M = pohMods(o, lots); if (!M[m]) return;
  if (A.length) M[m].plm = A; else delete M[m].plm; pohModsPut(o, lots, M); touch('cases', o);
}
function plmQ(c, q) { return pohKindOf(c) !== 'parts' && /^\d+$/.test(qtyBare(q)) ? +qtyBare(q) : 0; }   // 0 = 모름 · 파츠
/* ① 기본: 모델 줄 밑 가지 줄(적는 칸) */
function pohPlmBase(c, x, m, live, lab) {
  var A = plmTrim(x.plm), n0 = plmQ(c, x.q), known = n0 > 0, n = known ? Math.min(n0, PLM_MAX) : 1, N = Math.max(n, known ? A.length : A.length + 1), over = known ? A.length - n : 0, h = '';
  for (var j = 0; j < N; j++) {
    var more = !known && j === A.length && j > 0;   // 대수를 모를 때 끝에 하나 더 = 꼭 채울 칸이 아니라 느낌표 없음
    h += '<span class="poplmu">' + (N > 1 ? '<span class="poplmn">' + (j + 1) + '</span>' : '') + pohTa(c, j, 'p' + m, A[j] || '', more ? '더 있으면' : '확인 필요', 'poplmi' + (more ? ' nobang' : '') + (over > 0 && j >= n ? ' over' : ''), lab + ' PLM Code' + (N > 1 ? ' ' + (j + 1) : ''), 'pohPlmSet', 'poplm', live) + '</span>';
  }
  return '<span class="pomdt pombr poplmb"><span class="pobrr">' + pohPair('poplmp', 'PLM Code', '장비마다 하나씩인 고유 번호', 'poplmc', '', h + (over > 0 ? '<span class="pown r">수량(' + n + '대)보다 ' + over + '개 많음</span>' : '')) + '</span></span>';
}
/* ② 선적: 보여 주기 · 어느 장비가 나가는지 고르기 */
function plmShip(c, lots, M) {   // { 항차 id: { S: [{i, j}] 그 항차 자리, U: 그 모델 전체 자리, n: 같은 모델 항차 수 } }
  var R = {}, E = pohLotEff(c), G = {}, parts = pohKindOf(c) === 'parts';
  lots.forEach(function (l) {
    var e = E[l.id] || { m: l.model, q: qtyBare(l.qty) }, k = pohKey(e.m); if (!k) return;
    var g = G[k] || (G[k] = { U: [], at: 0, L: [] });
    if (!g.L.length) M.forEach(function (x, i) { if (pohKey(x.m) !== k) return; for (var j = 0, n = Math.max(plmQ(c, x.q), plmTrim(x.plm).length); j < n; j++) g.U.push({ i: i, j: j }); });
    g.L.push({ l: l, q: /^\d+$/.test(e.q) ? +e.q : null });
  });
  Object.keys(G).forEach(function (k) {
    var g = G[k], one = parts || g.L.length === 1;
    g.L.forEach(function (y) { if (one) { R[y.l.id] = { S: g.U, U: g.U, n: 1 }; return; } if (y.q == null) g.at = null; if (g.at == null) return; R[y.l.id] = { S: g.U.slice(g.at, g.at + y.q), U: g.U, n: g.L.length }; g.at += y.q; });   // 앞 항차 대수를 모르면 그 뒤는 못 나눔 → 안 보임(기본엔 그대로)
  });
  return R;
}
function pohPlmLine(o, name, h) {
  return '<div class="trkr poln powb poplm" role="row" data-id="' + o.id + '" title="① 기본에 적은 PLM Code (거기서 고침)"><span class="potr"></span><div class="powbc"><span class="powbt">PLM Code</span>' + (name ? '<span class="poplmm">' + esc(name) + '</span>' : '') + '<span class="poplmc">' + h + '</span></div></div>';
}
function plmNo(n, N) { return N > 1 ? '<span class="poplmn">' + n + '</span>' : ''; }
function pohPlmRows(l, self, M, live, pre) {
  var txt = function (A) { return A.map(function (v, j) { return v ? '<span class="poplmu">' + plmNo(j + 1, A.length) + '<span class="poplmt">' + esc(v) + '</span></span>' : ''; }).join(''); };
  if (self) return M.map(function (x, m) { var A = plmTrim(x.plm); return A.length ? pohPlmLine(l, M.length > 1 ? x.m || '모델 ' + (m + 1) : '', txt(A)) : ''; }).join('');
  var c = IX.cs[l.parent], lots = pohLots(c), SH = plmShip(c, lots, M), r = SH[l.id], V = function (u) { return plmTrim((M[u.i] || {}).plm)[u.j] || ''; };
  if (!r) { var old = plmTrim(l.pjPlm); return old.length && !M.some(function (x) { return pohKey(x.m) && pohKey(x.m) === pohKey(l.model); }) ? pohPlmLine(l, '', txt(old)) : ''; }   // 모델을 안 고른 항차에 적혀 있던 옛 코드
  if (!r.S.some(V)) return '';
  if (r.n < 2 || !live) return pohPlmLine(l, '', txt(r.S.map(V)));
  var where = {}; lots.forEach(function (y, i) { var z = SH[y.id]; if (z) z.S.forEach(function (u) { where[u.i + '_' + u.j] = pohLotLab(y, i); }); });
  return pohPlmLine(l, '', r.S.map(function (u, j) {
    var me = u.i + '_' + u.j, v = V(u);
    return '<span class="poplmu">' + plmNo(j + 1, r.S.length) + '<select class="pgi pgsel poplms nobang" data-fk="poplms-' + l.id + '-' + j + '" data-id="' + l.id + '" data-k="' + me + '" data-c="pohPlmPick" aria-label="' + esc(pre) + 'PLM Code ' + (j + 1) + '" title="이 항차로 나가는 장비. 다른 코드를 고르면 서로 자리를 바꿈">' + (v ? '' : '<option value="" selected>—</option>') +
      r.U.map(function (w) { var t = V(w), k = w.i + '_' + w.j; return t ? '<option value="' + k + '"' + (k === me ? ' selected' : '') + '>' + esc(t) + (k !== me && where[k] && where[k] !== where[me] ? ' (' + where[k] + ')' : '') + '</option>' : ''; }).join('') + '</select></span>';
  }).join(''));
}
CHG.pohPlmPick = function (el) {
  var l = IX.cs[el.getAttribute('data-id')], o = l && IX.cs[l.parent], a = String(el.getAttribute('data-k')).split('_').map(Number), b = String(el.value).split('_').map(Number); if (!o || o.closed || l.closed || b.length !== 2 || a.join() === b.join()) return false;
  var A = plmGet(o, a[0]), B = a[0] === b[0] ? A : plmGet(o, b[0]), va = A[a[1]] || '', vb = B[b[1]] || ''; ui.focus = el.getAttribute('data-fk');
  change(function () { while (A.length <= a[1]) A.push(''); while (B.length <= b[1]) B.push(''); A[a[1]] = vb; B[b[1]] = va; plmPut(o, a[0], A); if (B !== A) plmPut(o, b[0], B); });
  return true;
};
function plmAt(el) { var o = IX.cs[el.getAttribute('data-id')], r = /^p(\d+)$/.exec(el.getAttribute('data-f') || ''); return o && !o.closed && r ? { o: o, m: +r[1], j: parseInt(el.getAttribute('data-k'), 10) } : null; }
CHG.pohPlmSet = function (el) {
  var T = plmAt(el); if (!T) return false;
  var v = keepLine(el.value).trim(), sel = '[data-fk="' + el.getAttribute('data-fk') + '"]', A = plmGet(T.o, T.m); if ((A[T.j] || '') === v) { showSaved(sel, v); return false; }
  change(function () { while (A.length <= T.j) A.push(''); A[T.j] = v; plmPut(T.o, T.m, A); });
  showSaved(sel, v); return true;
};
/* 붙여 넣은 글 → 코드들. "모델 = 번호" 꼴이면 번호만(5자리 넘는 숫자가 있으면 그것만), 아니면 줄 · 칸(탭) · 쉼표로 나눔 */
function plmSplit(t) {
  var W = String(t || '').split(/[\s,;=]+/).filter(Boolean), D = W.filter(function (x) { return /^\d{5,}$/.test(x); });
  return D.length ? D : String(t || '').split(/[\r\n\t,;]+/).map(function (x) { return x.trim(); }).filter(Boolean);
}
if (SJ && typeof document !== 'undefined') document.addEventListener('paste', function (e) {
  var el = e.target; if (!el || !el.classList || !el.classList.contains('poplmi') || el.readOnly) return;
  var t = e.clipboardData && e.clipboardData.getData('text') || '', L = plmSplit(t), T = plmAt(el); if (!T || !L.length || L.length === 1 && L[0] === t) return;   // 코드 하나 = 보통 붙여 넣기
  e.preventDefault();
  if (L.length === 1) { el.setRangeText(L[0], el.selectionStart, el.selectionEnd, 'end'); el.dispatchEvent(new Event('input', { bubbles: true })); return; }
  var A = plmGet(T.o, T.m), fk = el.getAttribute('data-fk'); el.value = el.defaultValue; ui.focus = fk;
  noKeep = true; try { change(function () { while (A.length < T.j) A.push(''); L.forEach(function (x, i) { A[T.j + i] = x; }); plmPut(T.o, T.m, A); }); } finally { noKeep = false; }   // 붙인 첫 값이 옛 글에 덮이지 않게
  ui.focus = ''; var q = document.querySelector('[data-fk="' + fk + '"]'); if (q) { pohEd = null; pohNavTo(q); }
});

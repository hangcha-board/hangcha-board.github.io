/* ───────── P\u004f 머리 (사용자 12/19 손그림 세 장 + 말: "PO 정보가 이렇게 깔끔하게 뜨게") — 신규 수주 관리표 P\u004f 줄 맨 위 ─────────
 * 맨 위 한 줄: (이름) · P\u004f No. · 날짜(요일) · 제품 [장비 | 파츠] › [칠러 | 스크러버] · (P\u004f 종류 · 급함 · 펼치기)
 * 왼쪽: [End-user | Agent] 고객 상자(+ 고객 담당자) / 현장 상자(지역 · Fab) / Main Tool 정보 표(장비명 · Process · 공정, + 장비)
 * 오른쪽: 모델 표(모델 · Qty + 사양: 스크러버 = No. of Channel · 기타(인렛 수는 Main Tool), 칠러 = 모르겠다 수 · 기타. 사양 이름은 눌러서 바꿈)
 *   → 몇 항차? [n] 항차 → 항차 줄(묶음 선) = 항차 · 모델 · Qty · 출하일 · 도착 희망일 · 도착지 · 도착 예정 · 70% · 30% 승인 · 대금
 *   날짜 = 요일까지 자동(2027.3.15(월)). 출하일은 월 · 화만(사용자 12/19) → 아니면 그 줄 밑 빨간 경고. 도착지가 대마다 다르면 항차 안에서 나눔(#1 → 도착지), 원하면 다른 항차로 떼기.
 *   맨 아래 경고: 빨강 = 모델별 항차 합 ≠ P\u004f 대수 · 항차 모델이 P\u004f에 없음, 노랑 = 출하 순서가 항차 순서와 뒤집힘
 * 자료(더하기만): P\u004f c.pjMods [{m, q, in, ch, u, x}] · c.pjFab · c.pjTools [{t, p, s}] · c.pjCuT('end'|'agent') · c.pjEndU · c.pjAgent(Agent사), 항차 l.dest(도착지), 사양 이름 meta().pohLab.
 *   항차가 없는 P\u004f = 자기 자신이 1차 한 줄. 모델을 고치면 c.model(이름 + 이름) · c.qty(합)도 같이. 항차가 있으면 c.pjMods(없으면 항차에서 모아 보여 줌).
 *   Main Tool 표를 고치면 c.pjTool · c.pjProc도 같이(펼친 카드 · 보고 그대로). 예전 칸(Product · Main Tool · Process · Qty. · Ship Date · Place · 담당자 · P\u004f No. · 날짜)은 여기로 옮김 */
var POH_SHIPW = '매주 수·목만 선적 가능 (공휴일?)';
var POH_LAB0 = { 'in': 'No. of Inlet', ch: 'No. of Channel', u: '모르겠다 수', x: '특이사양' };   // 12/19 밤 사용자 "이거 뭐냐고 기타" → 특이사양
function pohLab(k) { var L = meta().pohLab || {}; return L[k] || POH_LAB0[k] || k; }
function pohSpecKeys(kind) { return kind === 'chi' ? ['ch'] : kind === 'scr' ? ['in'] : []; }   // 모델 줄 사양 = 파는 장비 사양(12/19 사용자 "내가 파는 장비가 몇 채널인지 · 인렛 몇 개인지 안 나오잖아"): 칠러 채널 수 · 스크러버 인렛 수 드롭다운. Main Tool 카드는 물린 모델의 그 수를 따라감. 특이사양(x) · 모르겠다 수(u)는 뺌(저장 값 그대로)
var POH_SPLAB = { ch: '채널 수', 'in': '인렛 수' };
function pohToolOf(c, t) { t = String(t || '').trim(); return t ? pohTools(c).filter(function (y) { return String(y.t || '').trim() === t; })[0] || null : null; }
/* 모델 줄 사양 값 = 모델(항차 pjCh · pjInlet와 같은 자료) → 없으면 물린 Main Tool 카드에 예전에 적은 값 → 스크러버는 처음 4 */
function pohModSpecV(c, x, k) {
  var v = String(x[k] || ''); if (!v) { var T = pohToolOf(c, x.mt); if (T) v = String(k === 'ch' ? T.ch || '' : T.inl != null ? T.inl : ''); }
  return v || (k === 'in' ? POH_INL0 : '');
}
/* Main Tool 카드의 채널 수 · 인렛 수 = 그 카드에 물린 모델 줄 값(없으면 카드에 예전에 적은 값) */
function pohToolSpecN(c, x, kd, MM) {
  var k = kd === 'chi' ? 'ch' : 'in', t = String(x.t || '').trim(), v = '';
  if (t) MM.forEach(function (m) { if (!v && String(m.mt || '').trim() === t && m[k]) v = String(m[k]); });
  if (!v) v = String(kd === 'chi' ? x.ch || '' : x.inl != null ? x.inl : '');
  return v || (kd === 'scr' ? POH_INL0 : '');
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
function sjPoNum(c) { return String(c.pjPo || '').trim().replace(/^p\.?\s*o\.?\s*(?:no\.?)?\s*[:#.]?\s*/i, ''); }   // 적은 P\u004f 번호(앞에 "P\u004f" · "P\u004f No."를 붙여 적었으면 뺌)
function sjRailPo(c) { var n = sjPoNum(c); return '<span class="rlotn">P\u004f No.</span>' + (n ? '<span class="tx">' + esc(n) + '</span>' : '<span class="tx need">확인 필요</span>'); }   // 왼쪽 목록 P\u004f 줄(사용자 12/19 "branch 바로 옆에 회색으로 P\u004f No. 자동, 내가 기입하는 번호가 숫자로만 리스트 내용으로")
/* 목록 P\u004f 줄 두 번 눌러 고치기 = P\u004f 번호(머리 P\u004f No. 칸과 같은 자료, 이름도 따라감). 비우면 번호만 지움 */
function sjPoRailSet(el) {
  var c = IX.cs[el.getAttribute('data-id')]; ui.railEdit = null; if (!c || isLot(c)) { render(); return; }
  var v = keepLine(el.value).replace(/^p\.?\s*o\.?\s*(?:no\.?)?\s*[:#.]?\s*/i, '');
  if (!v && dropNewCase(c)) return;
  if (ui.newCase === c.id) ui.newCase = '';
  if (v === sjPoNum(c)) { render(); return; }
  change(function () {
    c.pjPo = v; if (c.pjDq && c.pjDq.pjPo) { c.pjDq = Object.assign({}, c.pjDq); delete c.pjDq.pjPo; }
    if (v && (/^P\u004f \S+$/.test(c.name || '') ? c.name !== 'P\u004f ' + v : String(c.name || '').indexOf(v) < 0)) { if (!c.pjItem && c.name && !/^P\u004f \S+$/.test(c.name)) c.pjItem = c.name; c.name = 'P\u004f ' + v; }   // 머리 칸(apSet)과 같은 규칙
    touch('cases', c);
  });
}
function sjRailName(c) {
  if (isLot(c)) { var m = String(c.model || '').trim() || String(c.name || '').replace(/^\s*\d+\s*차\s*/, '').replace(/\s*\d+(?:\.\d+)?대$/, ''), q = qtyBare(c.qty); return m + (q ? '(' + q + '대)' : ''); }   // 모델(대수) = 사용자 12/19 밤 "CHI 다음에 M-10(4대)"
  var po = String(c.pjPo || '').trim(); return po ? 'P\u004f ' + po : c.name || '';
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
  var M = pohMods0(c, lots);
  M.forEach(function (x, i) { Object.keys(POH_SPECF).forEach(function (k) { var v = ''; pohSpecSrc(c, lots, M, i).forEach(function (l) { if (!v && l[POH_SPECF[k]]) v = String(l[POH_SPECF[k]]); }); if (v) x[k] = v; }); });
  return M;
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
    return M.map(function (x) { return { m: x.m, q: x.ok && x.n ? String(x.n) : '', auto: 1 }; });
  }
  if (P && P.length > 1) return P.map(cp);
  return [Object.assign({}, P && P[0] || {}, { m: String(c.model || '').trim(), q: qtyBare(c.qty) })];
}
function pohModsPut(c, lots, M) {
  M = M.map(function (x) { var o = Object.assign({}, x); delete o.auto; o.m = keepLine(o.m || '').trim(); o.q = qtyBare(o.q || ''); return o; });
  c.pjMods = M;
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
    (noEmpty ? '' : v ? '<option value="">비우기</option>' : '<option value="" selected hidden>확인 필요</option>') +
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
  if (!/^(pjCuT|pjSplit|pjPoKind|mode)$/.test(f) || (c[f] || '') === v) return false;   // mode = \ud56d\ucc28 운송 방식(해운 | 항공, 원래 앱과 같은 칸 c.mode)
  ui.focus = fk; change(function () { c[f] = v; if (f === 'pjCuT' && v === 'agent' && !c.pjEndU) c.pjEndU = (IX.company[c.companyId] || {}).name || ''; touch('cases', c); });   // Agent = End-user 칸 기본값은 업체 이름(고칠 수 있음)
  return true;
};
function pohKindSeg(c, cur, live) {
  var eq = pjIsEq(cur) || cur === 'mix';
  return '<span class="pjkw">' + pohPick(c, 'k1', cur === 'parts' ? 'parts' : eq ? 'eq' : '', [['eq', '장비'], ['parts', '파츠']], '제품', live) +
    '<span class="pjk2w' + (eq ? '' : ' off') + '"' + (eq ? '' : ' aria-hidden="true"') + '><span class="pjkar" aria-hidden="true">›</span>' + pohPick(c, 'k2', cur === 'chi' || cur === 'scr' ? cur : '', [['chi', '칠러'], ['scr', '스크러버']], '장비 종류', live && eq) + (cur === 'mix' ? '<small class="pohmix">\ud56d\ucc28마다 다름</small>' : '') + '</span></span>';   // 파츠여도 자리는 그대로(옆 칸이 안 움직이게, 사용자 12/19)
}
ACT.pohKind = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')], v = el.getAttribute('data-v'); if (!c || c.closed || !/^(eq|parts|chi|scr)$/.test(v)) return;
  var lots = pohLots(c), cur = pohKindCur(c, lots); if (cur === 'mix') cur = 'eq';
  var n = v === 'eq' ? (pjIsEq(cur) ? '' : 'eq') : v === 'parts' ? (cur === 'parts' ? '' : 'parts') : (cur === v ? 'eq' : v);   // 장비 · 파츠를 또 누르면 비움, 칠러 · 스크러버를 또 누르면 장비만 (51-sjproj pjKindSet과 같은 규칙)
  change(function () { c.pjKind = n; touch('cases', c); lots.forEach(function (l) { if (!l.closed) { l.pjKind = n; touch('cases', l); } }); }, '제품: ' + (pjKindName(n) || '비움'));
};
CHG.pohModSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10), f = el.getAttribute('data-f'); if (!c || c.closed || isLot(c) || !(i >= 0) || !/^(m|q|in|ch|u|x|mt)$/.test(f)) return false;
  var lots = pohLots(c), M = pohMods(c, lots), v = keepLine(el.value).trim(); if (f === 'q') v = qtyBare(v); if (f === 'in' || f === 'ch' || f === 'u') v = v.replace(/\s*개$/, '');
  var fk = 'pohm-' + c.id + '-' + i + '-' + f, sel = '[data-fk="' + fk + '"]';
  if (el.value === POH_OWN) { ui.pohOwn = fk; ui.focus = fk; render(); var q0 = document.querySelector(sel); if (q0 && q0.select) q0.select(); return false; }   // 물리는 Main Tool "직접 입력"
  if (ui.pohOwn === fk && el.tagName === 'INPUT') { ui.pohOwn = ''; if (((M[i] || {})[f] || '') === v) { render(); return false; } }
  if (!M[i] || (M[i][f] || '') === v) { showSaved(sel, (M[i] || {})[f] || ''); return false; }
  change(function () {
    M[i][f] = v; pohModsPut(c, lots, M); touch('cases', c);
    if (POH_SPECF[f]) pohSpecSrc(c, lots, M, i).forEach(function (l) { if (l.closed && l !== c) return; l[POH_SPECF[f]] = v; touch('cases', l); });
    if ((f === 'ch' || f === 'in') && M[i].mt) { var T1 = pohTools(c), t1 = String(M[i].mt).trim(); T1.forEach(function (x, j) { if (String(x.t || '').trim() === t1) { if (f === 'ch') { x.ch = v; if (j === 0 && pohKindOf(c) === 'chi') c.pjCh = v; } else x.inl = v; } }); pohToolsPut(c, T1); }   // 물린 Main Tool 카드도 같은 수(카드는 따라만 감)
    if (f === 'mt' && v) {   // 물리는 Main Tool에 새 이름 = Main Tool 띠에 그 이름 카드가 저절로(사용자 12/19 밤 "기본에 적으면 아래에 안 적어도 되는 거 아니야?"). 이름 없는 카드가 있으면 그 칸에
      var T = pohTools(c); if (!T.some(function (x) { return String(x.t || '').trim() === v; })) { var e0 = T.filter(function (x) { return !String(x.t || '').trim(); })[0]; if (e0) e0.t = v; else T.push({ t: v, p: '', s: '', ch: '' }); pohToolsPut(c, T); }
    }
  });
  showSaved(sel, v); return true;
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
  change(function () { M.splice(i, 1); pohModsPut(c, lots, M); touch('cases', c); }, '모델 줄을 뺐어 (Ctrl+Z로 되돌리기)');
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
  T = T.map(function (x) { var o = { t: keepLine(x.t || '').trim(), p: keepLine(x.p || '').trim(), s: keepLine(x.s || '').trim() }, ch = keepLine(x.ch || '').trim(); if (ch) o.ch = ch; if ((x.chT || []).some(Boolean)) o.chT = x.chT.slice(); if (x.inl != null) o.inl = keepLine(String(x.inl)).trim(); if (x.cn) o.cn = keepLine(x.cn).trim(); ['chL', 'chM', 'chW'].forEach(function (f) { if ((x[f] || []).some(Boolean)) o[f] = x[f].slice(); }); if (x.chQ) o.chQ = keepLine(x.chQ).trim(); if (x.nf3) o.nf3 = '1'; if (x.slm) o.slm = keepLine(String(x.slm)).trim(); return o; });
  c.pjTools = T; c.pjTool = T.map(function (x) { return x.t; }).filter(Boolean).join(' · '); c.pjProc = pohUniq(T.map(function (x) { return x.p; })).join(' · ');
  pohDqOff(c, 'pjTools');
}
CHG.pohToolSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10), f = el.getAttribute('data-f'); if (!c || c.closed || !(i >= 0) || !/^(t|p|s|ch|inl|cn|slm|chQ)$/.test(f)) return false;
  var T = pohTools(c), v = keepLine(el.value).trim(), fk = 'poht-' + c.id + '-' + i + '-' + f, sel = '[data-fk="' + fk + '"]';
  if (el.value === POH_OWN) { ui.pohOwn = fk; ui.focus = fk; render(); var q = document.querySelector(sel); if (q && q.select) q.select(); return false; }   // 직접 입력 → 그 자리 글 칸(적힌 값 골라 둠 = 치면 바뀜)
  if (f === 'ch') v = v.replace(/\s*(ch|채널|개)$/i, '');
  if (f === 'inl') v = v.replace(/\s*(inlet|인렛|개)$/i, '');
  if (f === 'slm') v = v.replace(/\s*slm$/i, '').replace(/[^\d.,]/g, '');   // 총 배기량 = 숫자만(사용자 12/19)
  if (ui.pohOwn === fk && el.tagName === 'INPUT') { ui.pohOwn = ''; if (((T[i] || {})[f] || '') === v) { render(); return false; } }
  while (T.length <= i) T.push({ t: '', p: '', s: '', ch: '' });
  if ((T[i][f] || '') === v) { showSaved(sel, v); return false; }
  var old = String(T[i][f] || '').trim();
  change(function () {
    T[i][f] = v; pohToolsPut(c, T); if (f === 'ch' && i === 0 && pohKindOf(c) === 'chi') c.pjCh = v;
    if (f === 't' && old && v) { var lots = pohLots(c), M = pohMods(c, lots), hit = 0; M.forEach(function (m) { if (String(m.mt || '').trim() === old) { m.mt = v; hit = 1; } }); if (hit) pohModsPut(c, lots, M); }   // 장비명 = 한 자료: 카드에서 고치면 기본 띠 "→ 물리는 Main Tool"도 같이
    touch('cases', c);
  });
  showSaved(sel, v); return true;
};
/* 스크러버 CVD: "세정 가스(NF3) 포함" 체크(사용자 12/19, 가스는 하나만 고르고 세정 가스는 따로) = pjTools[i].nf3 '1' */
CHG.pohToolChk = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10); if (!c || c.closed || !(i >= 0)) return false;
  var T = pohTools(c), v = el.checked ? '1' : ''; while (T.length <= i) T.push({ t: '', p: '', s: '', ch: '' });
  if ((T[i].nf3 || '') === v) return false;
  change(function () { T[i].nf3 = v; pohToolsPut(c, T); touch('cases', c); });
  return true;
};
/* 칠러 채널별 위치 · 제어 · Switching (12/19 밤 사용자 "A안": Main Tool 칠러 카드 채널 줄마다. 비면 "확인 필요") = pjTools[i].chL · chM · chW 배열(chT와 같은 자리) */
var POH_CHL = ['Top', 'Bottom(ESC)'], POH_CHM = ['Remote', 'Local'], POH_CHW = ['있음', '없음'];   // 비운 칸 = "확인 필요"(목록 맨 위)
function pohChSel(c, i, j, f, v, opts, lab, live, own) {
  var fk = 'pohc-' + c.id + '-' + i + '-' + j + '-' + f, need = !v || v === '확인 필요';
  if (own && live && ui.pohOwn === fk) return '<input class="pgi poch' + f + '" data-fk="' + fk + '" data-id="' + c.id + '" data-k="' + i + '" data-j="' + j + '" data-f="' + f + '" data-c="pohChSet" value="' + esc(v || '') + '" placeholder="예: Middle" aria-label="' + esc(lab) + '" spellcheck="false" autocomplete="off">';
  return pohSel(c, i, f, v, opts, '확인 필요', 'poch' + f + (need ? ' need' : ''), lab, 'pohChSet', 'pohc', live, own).replace('data-fk="pohc-' + c.id + '-' + i + '-' + f + '"', 'data-fk="' + fk + '" data-j="' + j + '"').replace('>비우기</option>', '>확인 필요</option>').replace('<option value="" selected hidden>확인 필요</option>', '<option value="" selected>확인 필요</option>');   // 비우기 = 확인 필요로 되돌림, 비면 닫힌 칸 = 확인 필요
}
CHG.pohChSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10), j = parseInt(el.getAttribute('data-j'), 10), f = el.getAttribute('data-f');
  if (!c || c.closed || !(i >= 0) || !(j >= 0) || !/^(chL|chM|chW)$/.test(f)) return false;
  var T = pohTools(c), fk = 'pohc-' + c.id + '-' + i + '-' + j + '-' + f, sel = '[data-fk="' + fk + '"]', v = keepLine(el.value).trim();
  if (el.value === POH_OWN) { ui.pohOwn = fk; ui.focus = fk; render(); var q = document.querySelector(sel); if (q && q.select) q.select(); return false; }
  while (T.length <= i) T.push({ t: '', p: '', s: '', ch: '' });
  var A = (T[i][f] || []).slice();
  if (ui.pohOwn === fk && el.tagName === 'INPUT') { ui.pohOwn = ''; if ((A[j] || '') === v) { render(); return false; } }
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
  ui.focus = 'poht-' + c.id + '-' + (T.length - 1) + '-t'; if (ui.sjf.mtf) delete ui.sjf.mtf[c.id + ':' + (T.length - 1)];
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
  var sel = '[data-fk="trk-' + l.id + '-' + f + '"]', cur = f === 'qty' ? qtyBare(l.qty) : String(l[f] || '').trim();
  if (cur === v) { showSaved(sel, v); return false; }
  var o = IX.cs[l.parent], L = o ? lotsOfOrder(o) : [l], old = { model: String(l.model || '').trim(), qty: qtyBare(l.qty) };
  change(function () { l[f] = v; if (!/^dest/.test(f)) pohLotRename(l, L.indexOf(l), old); touch('cases', l); });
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
/* 항차 줄 밑 경고(사용자 12/19: 출하일은 월 · 화만 → 빨강. 도착 희망일엔 없음) + 날짜 순서 */
function pohRowWarn(l, i, prevShip) {   // 짧게(사용자 12/19 "무슨 말이 많냐"), 자세한 건 올리면(title). [짧은 글, 자세한 글]
  var sb = false, R = [], Y = [], s = trkLoose(l.pjShip), d = trkLoose(l.date), e = null;   // 도착 예정 칸은 화면에서 뺌(사용자 12/19 "빼") → 그 값으로 경고도 안 띄움
  if (s && !s.ap) {
    var wd = new Date(s.t).getDay(), off = dayOff(ymd(s.t));
    if (wd !== 1 && wd !== 2) { R.push([POH_SHIPW, '출하일은 월 · 화만 (배가 수 · 목에 떠남)']); sb = true; }   // 사용자 12/19: 배는 수 · 목에만 떠나서 공장 출하는 월 · 화(문구는 사용자가 정한 그대로)
    else if (off) Y.push([off + '?', '출하일이 ' + off + ' · ' + POH_SHIPW]);
    if (d && !d.ap && s.t > d.t) R.push(['희망일 뒤 출하', '출하일이 도착 희망일 ' + pohWd(d.t) + '보다 늦음']);
    if (e && !e.ap && e.t < s.t) Y.push(['출하 전 도착?', '도착 예정 ' + pohWd(e.t) + '이 출하일보다 빠름']);
    if (prevShip && s.t < prevShip.t) Y.push(['앞 \ud56d\ucc28보다 빠름', '출하일이 앞 \ud56d\ucc28(' + pohWd(prevShip.t) + ')보다 빠름: 순서 확인']);
  }
  if (e && d && !d.ap && e.t > d.t) { var n = dayDiff(e.t, d.t); R.push([n + '일' + (e.ap ? '+' : '') + ' 늦음', '도착 예정이 도착 희망일보다 ' + (e.ap ? '적어도 ' : '') + n + '일 늦음']); }
  return { R: R, Y: Y, sb: sb, s: s && !s.ap ? s : prevShip };
}
function pohWarnCell(W) {   // 경고 = 그 줄 맨 끝에 짧게(줄 밑에 길게 늘어놓지 않음)
  var pill = function (t, k) { return '<span class="pown ' + k + '" title="' + esc(t[1]) + '">' + esc(t[0]) + '</span>'; };
  return '<span class="powc">' + W.R.map(function (t) { return pill(t, 'r'); }).join('') + W.Y.map(function (t) { return pill(t, 'y'); }).join('') + '</span>';
}
/* ───── 그리기: 세 띠(사용자 12/19 "보자마자 뭔지": 기본 · 선적 · Main Tool). 값은 칩 · 한 줄, 빈 칸은 흐리게, 색은 경고만 ───── */
function pohIn(c, i, f, v, ph, cls, lab, dc, pre, live) {
  return '<input class="pgi' + (cls ? ' ' + cls : '') + (v ? '' : ' z') + '" data-fk="' + pre + '-' + c.id + '-' + i + '-' + f + '" data-id="' + c.id + '" data-k="' + i + '" data-f="' + f + '" data-c="' + dc + '" value="' + esc(v || '') + '" size="' + Math.max(2, String(v || ph).length) + '" placeholder="' + esc(ph) + '" aria-label="' + esc(lab) + '" spellcheck="false" autocomplete="off"' + pohRO(live) + '>';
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
/* 칠러 채널 · 스크러버 인렛 차이를 모양으로(사용자 12/19): 칠러 = 채널마다 따로 상자(모듈 = 펌프 · 온도 조절 한 세트) "모듈 ×n",
 * 스크러버 = 처리부(반응기) 상자 하나에 입구 n개. 글 설명 없이 작게(설명은 올렸을 때만) */
function pohGlyChi(n) {
  if (!(n > 0)) return ''; var k = Math.min(n, 8), w = k * 10 - 2, r = '';
  for (var j = 0; j < k; j++) r += '<rect x="' + (j * 10 + 0.5) + '" y="2.5" width="7" height="9" rx="1.5"/>';
  var t = '채널 1개 = 모듈(펌프 · 온도 조절) 1세트 → 모듈 ' + n + '개';
  return '<span class="pogl" role="img" aria-label="' + t + '" title="' + t + '"><svg width="' + w + '" height="14" viewBox="0 0 ' + w + ' 14" aria-hidden="true">' + r + '</svg><span class="poglt">모듈 ×' + n + '</span></span>';
}
function pohGlyScr(n) {
  if (!(n > 0)) return ''; var k = Math.min(n, 8), w = Math.max(16, k * 5 + 5), r = '<rect x="0.5" y="6.5" width="' + (w - 1) + '" height="7" rx="1.5"/>';
  for (var j = 0; j < k; j++) { var x = k === 1 ? w / 2 : 3 + j * (w - 6) / (k - 1); r += '<path d="M' + x.toFixed(1) + ' 1v5.5"/>'; }
  var t = '처리부(반응기) 1개 + 입구 ' + n + '개';
  return '<span class="pogl" role="img" aria-label="' + t + '" title="' + t + '"><svg width="' + w + '" height="14" viewBox="0 0 ' + w + ' 14" aria-hidden="true">' + r + '</svg></span>';
}
function pohInlTxt(v) { return /^\d+$/.test(v) ? v + '인렛' : v; }
function pohChSplit(v) { v = String(v || ''); var k = v.indexOf('~'); return k < 0 ? { lo: v.trim(), hi: '' } : { lo: v.slice(0, k).trim(), hi: v.slice(k + 1).trim() }; }
function pohKindOf(c) { return c ? pohKindCur(c, pohLots(c)) : ''; }
function pohProcOrd(c) { return pohKindOf(c) === 'chi' ? ['Etch', 'CVD'] : POH_PROC.slice(); }
function pohGasEx(p, c) { return (POH_GAS[p] || POH_GAS[pohProcOrd(c)[0]])[0]; }
/* 공정(사용자 12/19 "가장 많이 쓰이는 거 몇 개 추천해서 드롭다운"): Process별 흔한 공정 + 맨 끝 직접 입력. Process 비면 둘 다(그 P\u004f 제품 쪽 Process 먼저) */
var POH_PRC = { Etch: ['Poly', 'Oxide', 'Nitride', 'Metal', 'Contact/Via', 'HARC'], CVD: ['TEOS Oxide', 'SiN', 'W', 'TiN', 'ALD'] };
function pohPrcOpts(p, c) { return POH_PRC[p] ? POH_PRC[p].slice() : pohProcOrd(c).map(function (k) { return { g: k, o: POH_PRC[k] }; }); }
function pohPrcCell(c, i, x, L, own, live) { return own('s') ? pohIn(c, i, 's', x.s, '공정 이름', 'pots', L('공정'), 'pohToolSet', 'poht', live) : pohSel(c, i, 's', x.s, pohPrcOpts(x.p, c), '', 'pots', L('공정'), 'pohToolSet', 'poht', live, true); }
function pohGasOpts(p, c) { return POH_GAS[p] ? POH_GAS[p].slice() : pohProcOrd(c).map(function (k) { return { g: k, o: POH_GAS[k] }; }); }
function pohSel(c, i, f, v, opts, ph, cls, lab, dc, pre, live, own, show) {
  var flat = [], oh = function (x) { return '<option value="' + esc(x) + '"' + (x === v ? ' selected' : '') + '>' + esc(show ? show(x) : x) + '</option>'; };
  opts.forEach(function (x) { if (x && x.g) flat = flat.concat(x.o); else flat.push(x); });
  return '<select class="pgi pgsel' + (cls ? ' ' + cls : '') + (v ? '' : ' need') + '" data-fk="' + pre + '-' + c.id + '-' + i + '-' + f + '" data-id="' + c.id + '" data-k="' + i + '" data-f="' + f + '" data-c="' + dc + '" aria-label="' + esc(lab) + '" title="' + esc(lab + ' 고르기') + '"' + (live ? '' : ' disabled') + '>' +
    (v ? '<option value="">비우기</option>' : '<option value="" selected hidden>확인 필요</option>') +   // 목록 안엔 "예:" 없음(사용자 12/19 밤 "왜 드롭다운에 예:가 있어?"), 안 골랐으면 닫힌 칸에만 잘 보이는 색 "확인 필요"("잘 보이는 색으로 확인 필요!")
    opts.map(function (x) { return x && x.g ? '<optgroup label="' + esc(x.g) + '">' + x.o.map(oh).join('') + '</optgroup>' : oh(x); }).join('') +
    (v && flat.indexOf(v) < 0 ? oh(v) : '') + (own ? '<option value="' + POH_OWN + '">직접 입력</option>' : '') + '</select>';
}
/* "직접 입력"을 고른 칸 = 그 자리 글 칸(ui.pohOwn). 저장하거나 나가면 다시 고르는 칸(적은 값은 목록에 보임) */
if (typeof document !== 'undefined') document.addEventListener('focusout', function (e) {
  var el = e.target; if (rendering || !ui.pohOwn || !el.getAttribute || el.getAttribute('data-fk') !== ui.pohOwn) return;
  setTimeout(function () { var q = document.querySelector('[data-fk="' + ui.pohOwn + '"]'); if (!ui.pohOwn || (q && document.activeElement === q)) return; if (q && q.tagName === 'INPUT' && (CHG[q.getAttribute('data-c')] || CHG.pohToolSet)(q)) return; ui.pohOwn = ''; render(); }, 0);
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
  if (el.value === POH_OWN) { ui.pohOwn = fk; ui.focus = fk; render(); var q = document.querySelector(sel); if (q && q.select) q.select(); return false; }
  if (ui.pohOwn === fk && el.tagName === 'INPUT') ui.pohOwn = '';
  var ok = pohMChSave(c, el, f, j, v); if (!ok && ui.pohOwn === '' && el.tagName === 'INPUT') render(); showSaved(sel, v); return ok;
};
CHG.pohMChTSet = function (el) {   // 채널 온도 [lo] ~ [hi] ℃
  var c = IX.cs[el.getAttribute('data-id')], j = parseInt(el.getAttribute('data-j'), 10); if (!c || c.closed || !(j >= 0) || !/^(lo|hi)$/.test(el.getAttribute('data-f'))) return false;
  var v = keepLine(el.value).trim().replace(/\s*(℃|°C|°|도)$/i, ''), ok = pohMChSave(c, el, 'chT', j, v); showSaved('[data-fk="' + el.getAttribute('data-fk') + '"]', v); return ok;
};
function pohMSel(c, i, j, f, v, opts, ph, lab, live, own) {   // 모델 줄 채널 고르는 칸(비면 "확인 필요")
  var fk = 'pohq-' + c.id + '-' + i + '-' + (j == null ? '' : j) + '-' + f;
  if (own && live && ui.pohOwn === fk) return '<input class="pgi poch' + f + '" data-fk="' + fk + '" data-id="' + c.id + '" data-k="' + i + '"' + (j == null ? '' : ' data-j="' + j + '"') + ' data-f="' + f + '" data-c="pohMChSet" value="' + esc(v || '') + '" placeholder="예: Middle" aria-label="' + esc(lab) + '" spellcheck="false" autocomplete="off">';
  return pohSel(c, i, f, v, opts, ph, 'poch' + f, lab, 'pohMChSet', 'pohq', live, own).replace('data-fk="pohq-' + c.id + '-' + i + '-' + f + '"', 'data-fk="' + fk + '"' + (j == null ? '' : ' data-j="' + j + '"')).replace('>비우기</option>', '>확인 필요</option>').replace('<option value="" selected hidden>확인 필요</option>', '<option value="" selected>확인 필요</option>');
}
function pohMIn(c, i, j, f, v, live) {
  return '<input class="pgi pochi' + (v ? '' : ' z') + '" data-fk="pohq-' + c.id + '-' + i + '-' + j + '-' + f + '" data-id="' + c.id + '" data-k="' + i + '" data-j="' + j + '" data-f="' + f + '" data-c="pohMChTSet" value="' + esc(v || '') + '" size="2" inputmode="decimal" aria-label="GST 모델명 ' + (i + 1) + ' 채널 ' + (j + 1) + (f === 'lo' ? ' 낮은' : ' 높은') + ' 온도" spellcheck="false" autocomplete="off"' + pohRO(live) + '>';
}
/* 모델 줄 바로 밑: (2채널 이상) 연결 → 채널 줄 위아래 · 맨 아래 확인 필요. 채널 수를 안 골랐으면 안 그림 */
function pohMChHtml(c, M, i, live) {
  var x = M[i], nC = Math.min(parseInt(pohModSpecV(c, x, 'ch'), 10) || 0, 12); if (!nC) return '';
  var S = pohMChOf(c, M, i), A = S.chT || [], L = function (n) { return 'GST 모델명 ' + (i + 1) + ' ' + n; }, st = '', h = '';
  if (nC >= 2) h += '<span class="pomck">연결</span><span class="pomcv" data-mr>' + pohMSel(c, i, null, 'cn', S.cn || '', POH_CN, '', L('채널 연결'), live) + '</span>';
  for (var j = 0; j < nC; j++) {
    var lh = pohChSplit(A[j]), LJ = function (n) { return L('채널 ' + (j + 1) + ' ' + n); };
    st += '<span class="pochr" data-mr><span class="pochl">채널 ' + (j + 1) + '</span>' + pohMSel(c, i, j, 'chL', (S.chL || [])[j] || '', POH_CHL, '확인 필요', LJ('위치'), live, true) +
      '<span class="pocht">' + pohMIn(c, i, j, 'lo', lh.lo, live) + '<span class="potil" aria-hidden="true">~</span>' + pohMIn(c, i, j, 'hi', lh.hi, live) + '<span class="pou">℃</span></span>' +
      pohMSel(c, i, j, 'chM', (S.chM || [])[j] || '', POH_CHM, '확인 필요', LJ('제어'), live) + pohMSel(c, i, j, 'chW', (S.chW || [])[j] || '', POH_CHW, '확인 필요', LJ('Switching'), live) + '</span>';
  }
  h += '<span class="pomck top">채널별</span><span class="pomcv"><span class="pochs" role="group" aria-label="' + esc(L('채널별 위치 · 온도 · 제어 · Switching')) + '"><span class="pochh" aria-hidden="true"><span></span><span>위치</span><span>온도</span><span>제어</span><span>Switching</span></span>' + st + '</span></span>';
  h += '<span class="pomck">확인 필요</span><span class="pomcv" data-mr><input class="pgi potq' + (S.chQ ? '' : ' z') + '" data-fk="pohq-' + c.id + '-' + i + '--chQ" data-id="' + c.id + '" data-k="' + i + '" data-f="chQ" data-c="pohMChSet" value="' + esc(S.chQ || '') + '" placeholder="예: 전환 대상(온도 설정 / 물길) 기술팀 확인" aria-label="' + esc(L('확인 필요')) + '" spellcheck="false" autocomplete="off"' + pohRO(live) + '></span>';
  return '<span class="pomch" role="group" aria-label="' + esc((x.m || L('')) + ' 채널 사양') + '">' + h + '</span>';
}
function pohModLab(kind) { return kind === 'chi' ? 'GST 칠러 모델명' : kind === 'scr' ? 'GST 스크러버 모델명' : kind === 'parts' ? 'GST 파츠명' : 'GST 모델명'; }
var POH_EX = { m: '예: M-10', q: '예: 4', 'in': '예: 4', ch: '예: 4', u: '예: 2', x: '예: 전면 액세스' };
function pohModsHtml(c, lots, kind, live) {
  var M = pohMods(c, lots), del = live && M.length > 1, TN = pohUniq(pohTools(c).map(function (x) { return String(x.t || '').trim(); }));   // 물리는 Main Tool 목록 = 아래 카드 장비명
  var K = pohSpecKeys(kind);
  var h = '<span class="pomods' + (kind === 'chi' ? ' chi' : '') + '" role="group" aria-label="GST 모델명 · 판매 수량" style="--pomn:' + (4 + K.length + (del ? 1 : 0)) + '">' +
    '<span class="pomh"><span class="pok">' + pohModLab(kind) + '</span><span></span><span class="pok">판매 수량</span><span class="pok" title="이 모델이 물리는 Main Tool (아래 Main Tool 카드 이름에서 고름)">→ 물리는 Main Tool</span>' +
    K.map(function (k) { return '<span class="pok posph" title="파는 장비 사양">' + POH_SPLAB[k] + '</span>'; }).join('') + (del ? '<span></span>' : '') + '</span>';
  M.forEach(function (x, i) {
    h += '<span class="pomc' + (x.m || x.q ? '' : ' z') + '" data-pgr="m">' + pohIn(c, i, 'm', x.m, POH_EX.m, 'pomm', 'GST 모델명 ' + (i + 1), 'pohModSet', 'pohm', live) +
      '<span class="pox" aria-hidden="true">×</span>' + pohIn(c, i, 'q', x.q, POH_EX.q, 'pomq', 'GST 모델명 ' + (i + 1) + ' 판매 수량', 'pohModSet', 'pohm', live) +
      '<span class="pomt"><span class="pjarr" aria-hidden="true">→</span>' + (live && ui.pohOwn === 'pohm-' + c.id + '-' + i + '-mt' ? pohIn(c, i, 'mt', x.mt, '예: Tool A', 'pommt', 'GST 모델명 ' + (i + 1) + ' 물리는 Main Tool', 'pohModSet', 'pohm', live) : pohSel(c, i, 'mt', x.mt || '', TN, TN.length ? '예: ' + TN[0] : '예: Tool A (직접 입력)', 'pommt', 'GST 모델명 ' + (i + 1) + ' 물리는 Main Tool', 'pohModSet', 'pohm', live, true)) + '</span>' +
      K.map(function (k) {
        var v = pohModSpecV(c, x, k), fk = 'pohm-' + c.id + '-' + i + '-' + k, lab = 'GST 모델명 ' + (i + 1) + ' ' + POH_SPLAB[k];
        return '<span class="posp">' + (live && ui.pohOwn === fk ? pohIn(c, i, k, v, k === 'ch' ? '예: 2' : '예: 4', 'posn', lab, 'pohModSet', 'pohm', live) : pohSel(c, i, k, v, k === 'ch' ? POH_CHN : POH_INL, '', 'posn', lab, 'pohModSet', 'pohm', live, true, k === 'ch' ? pohChTxt : pohInlTxt)) + '</span>';
      }).join('') +
      (del ? '<button type="button" class="pohx" data-a="pohModDel" data-id="' + c.id + '" data-k="' + i + '" title="이 모델 빼기" aria-label="GST 모델명 ' + (i + 1) + ' 빼기" tabindex="-1">' + ICO.x + '</button>' : '') + '</span>' +
      (kind === 'chi' ? pohMChHtml(c, M, i, live) : '');   // 칠러 채널 사양 = 그 모델 줄 바로 밑
  });
  var tot = pohTotal(M), ft = (live ? '<button type="button" class="poadd" data-a="pohModAdd" data-id="' + c.id + '" title="GST 모델 하나 더 (아래 줄에)" aria-label="GST 모델 더하기">+</button>' : '') + (tot && M.length > 1 ? '<span class="potot">총 수량 <b>' + tot + '</b></span>' : '') + pohChk(c, 'pjMods');
  return h + (ft ? '<span class="pomft">' + ft + '</span>' : '') + '</span>';
}
/* 둘째 줄 = 고객사 · 담당 · 사이트 (+ Agent면 맨 끝 End-user). 사용자 12/19 "End-user / Agent 누르면 다음 줄로 넘어감" → 줄을 나눠 고정, 눌러도 아무것도 안 움직임 */
var POH_DEX = { pjShip: '예: 3/2', date: '예: 4/7', pjEta: '예: 4/20' };   // 선적 줄 날짜 칸 흐린 예시(사용자 12/19 "예: ~~~ 이런 식으로 연하게")
function pohCust(c, live) {
  var co = IX.company[c.companyId] || {}, t = c.pjCuT || '', dis = live ? '' : ' disabled', ag = t === 'agent';
  var seg = '<span class="pohcut">' + pohPick(c, 'pjCuT', t, POH_CUT, 'End-user / Agent', live) + '</span>';
  return '<span class="pobr" aria-hidden="true"></span><span class="pof pocu"><span class="pok">고객사</span>' + seg + (ag ? apF(c, 'pjAgent', '예: 대리점 이름', 'poag') : '<b class="poco">' + esc(co.name || '') + '</b>') + '</span>' +   // Agent면 옆 = Agent사 이름 칸(업체 이름 아님, 사용자 12/19 밤 "Agent 고르면 옆에 (업체 이름)가 아니거든요?"), 업체 이름은 End-user 칸 기본값
    '<span class="pof popp"><span class="pok">담당</span>' + apF(c, 'pjPpl', '예: 홍길동') + '</span>' +
    '<span class="pof posite"><span class="pok">사이트</span>' + pohSite3(c) + pohChk(c, 'pjPlace') + pohChk(c, 'pjFab') + '</span>' +
    (ag ? '<span class="pof poeu"><span class="pok">End-user</span>' + apF(c, 'pjEndU', '예: 최종 고객사') + '</span>' : '');   // Agent일 때만, 줄 맨 끝(나타나도 다른 칸이 안 움직임)
}
/* 사이트 · 도착지 = 팹명 → 공장명 → 도시명 세 칸(사용자 12/19 "처음에 팹명, 그다음 공장명, 그다음 도시명 이렇게 적을 수 있게").
 * P\u004f: 팹명 c.pjFab · 공장명 c.pjPlant(새) · 도시명 c.pjPlace(예전 "지역"). 항차 도착지: l.destFab(새) · l.dest(공장명, 예전 도착지 글) · l.destCity(새), 비면 P\u004f 사이트를 흐리지 않은 회색으로 물려받아 보여 줌 */
var POH_SITE = [['pjFab', '팹명', '예: Fab 2'], ['pjPlant', '공장명', '예: Plant North'], ['pjPlace', '도시명', '예: Austin, TX']];
var POH_DEST = [['destFab', 'pjFab', '예: Fab 2'], ['dest', 'pjPlant', '예: Plant North'], ['destCity', 'pjPlace', '예: Austin, TX']];
function pohSite3(c) { return POH_SITE.map(function (x) { return '<span class="pok sub">' + x[1] + '</span>' + apF(c, x[0], x[2]); }).join(''); }
function pohTop(c, lots, open, live) {
  var showNm = !c.pjPo || String(c.name || '').indexOf(c.pjPo) < 0, kind = pohKindCur(c, lots);
  var pd = parseDateIn(c.pjPoD || '', now(), true), pod = pd && parseRdd(pd), podTxt = pod && !pod.month ? pohWd(pod.t) : c.pjPoD || '';
  return '<div class="pob pob1"><span class="pobl">기본</span><div class="pobc">' + (showNm ? '<strong class="aptn" title="이름 (왼쪽 목록에서 고침)">' + esc(c.name || '') + '</strong>' : '') +
    '<span class="pof popo"><span class="pok">P\u004f No.</span>' + apF(c, 'pjPo', '예: 4500012345', 'popon') + '</span>' +
    '<span class="pof popd"><span class="pok">P\u004f Date</span><input class="pgi podin' + (podTxt ? '' : ' z') + '" data-fk="pohd-' + c.id + '" data-id="' + c.id + '" data-c="pohPoD" value="' + esc(podTxt) + '" placeholder="예: 12/15" title="P\u004f Date = P\u004f 문서에 적힌 날짜 (P\u004f 이름에도 붙음)" aria-label="P\u004f Date" spellcheck="false" autocomplete="off"' + pohRO(live) + '></span>' +
    '<span class="pof pokind"><span class="pok">제품</span>' + pohKindSeg(c, kind, live) + '</span>' +
    '<span class="pohend"><span class="pok">P\u004f 종류</span>' + pohPick(c, 'pjPoKind', pjPoKindName(c.pjPoKind) ? c.pjPoKind : '', PJ_POKIND, 'P\u004f 종류', live) + urgDot(urgOfCase(c), 'nmd', 'case', c.id, c.closed) + '</span>' +   // 펼치기 단추 없음(사용자 12/19 "없애 그냥")
    '<span class="pobr" aria-hidden="true"></span><span class="pof pomodf">' + pohModsHtml(c, lots, kind === 'mix' ? '' : kind, live) + '</span>' + pohCust(c, live) + '</div></div>';   // 줄 셋: P\u004f · 제품 / 장비 모델명 / 고객사 · 담당 · 사이트 (칩을 눌러 칸이 늘어도 다른 줄로 안 넘어감)
}
CHG.pohPoD = function (el) {
  var c = IX.cs[el.getAttribute('data-id')]; if (!c || c.closed) return false;
  var raw = keepLine(el.value).trim().replace(/(\d)\s*\(\s*[일월화수목금토]\s*\)/g, '$1'), dv = raw && parseDateIn(raw, now(), true), r = dv && parseRdd(dv), v = r && !r.month ? fmtYMD(r.t) : raw;
  var sel = '[data-fk="pohd-' + c.id + '"]', shown = r && !r.month ? pohWd(r.t) : v;
  if ((c.pjPoD || '') === v) { showSaved(sel, shown); return false; }
  change(function () {
    c.pjPoD = v;
    sjNameFix(c);   // 옛 자동 이름(P\u004f 번호 · 날짜)이면 번호만 (12/19 밤 사용자 "제목에 날짜는 지우고 P\u004f No.만")
    touch('cases', c);
  });
  showSaved(sel, shown); return true;
};

/* 선적 띠: [n] 항차 ┬ 항차마다 한 줄 = 항차 · 모델 × 수량 · 운송(해운 | 항공) · D-n 출하일(요일) ─ +소요일 → 도착 희망일 · 도착지 (도착 예정은 12/19 사용자 "빼", 저장 값 pjEta 그대로) */
function pohLotCell(l, f, live, ph) {
  var v = f === 'qty' ? qtyBare(l.qty) : String(l[f] || '');
  return '<input class="trkin' + (v ? '' : ' z') + '" data-fk="trk-' + l.id + '-' + f + '" data-id="' + l.id + '" data-f="' + f + '" data-c="pohLotSet" value="' + esc(v) + '" size="' + Math.max(2, String(v || ph).length) + '" placeholder="' + esc(ph) + '" spellcheck="false" autocomplete="off" aria-label="' + esc(apLotName(l) + ' ' + ({ model: 'GST 모델명', qty: '수량', destFab: '도착지 팹명', dest: '도착지 공장명', destCity: '도착지 도시명' })[f]) + '"' + pohRO(live) + '>';
}
function pohMtOf(M, model) { var k = pohKey(model), x = k && M.filter(function (y) { return pohKey(y.m) === k; })[0]; return x && x.mt ? String(x.mt) : ''; }
function pohMtTag(t) { return t ? '<span class="pomtt" title="물리는 Main Tool (기본 띠에서 고름)"><span class="pjarr" aria-hidden="true">→</span>' + esc(t) + '</span>' : ''; }
function pohMQ(l, live, self, M) {
  if (self) { var t = M.filter(function (x) { return x.m || x.q; }).map(function (x) { return esc(x.m || '?') + ' <span class="pox">×</span>' + esc(x.q || '?') + pohMtTag(x.mt); }).join(' + '); return '<div class="trkc pomq ro" data-f="model">' + (t || '<span class="z">—</span>') + '</div>'; }
  return '<div class="trkc pomq" data-f="model">' + pohLotCell(l, 'model', live, POH_EX.m) + '<span class="pox" aria-hidden="true">×</span>' + pohLotCell(l, 'qty', live, POH_EX.q) + pohMtTag(pohMtOf(M, l.model)) + '</div>';
}
function pohDestCell(l, c, live) {
  var q = pjN(qtyBare(l.qty)), split = l.pjSplit === '1' && q >= 2, dis = live ? '' : ' disabled';
  var seg = q >= 2 && live ? '<span class="pohsp"><button type="button" class="pohsplk" data-a="pohSplitTog" data-id="' + l.id + '" data-v="' + (split ? '' : '1') + '" tabindex="-1" title="' + (split ? '도착지를 한 곳으로 (대별 도착지는 지움 아님, 다시 누르면 그대로)' : '한 대씩 도착지가 다르면 누름 (아래에 #1 · #2)') + '">' + (split ? '한 곳으로 합치기' : '도착지가 두 곳 이상이신가요?') + '</button></span>' : '';   // 기본 = 도착지 동일, 다를 때만 누름(사용자 12/19 "동일 상이 꼴 보기 싫다, 칸 우측에 작게 파란 글씨로" · 문구 "도착지가 두 곳 이상이신가요?")
  if (split) {
    var S = l.pjSets || [], by = {}, ord = [];
    for (var i = 0; i < q; i++) { var k = ((S[i] || {}).to || '').trim() || '—'; if (!by[k]) { by[k] = 0; ord.push(k); } by[k]++; }
    return '<div class="trkc podest split" data-f="dest"><span class="trkro">' + ord.map(function (k) { return (k === '—' ? '<span class="z">미정</span>' : esc(k)) + ' <span class="pox">×</span>' + by[k]; }).join(' · ') + '</span>' + seg + '</div>';
  }
  return '<div class="trkc podest" data-f="dest">' + POH_DEST.map(function (x) {
    return '<span class="podx">' + pohLotCell(l, x[0], live, x[2]) + '</span>';   // 빈 칸 = 예시만(위 사이트 값을 흐리게 물려 보여 주지 않음, 사용자 12/19 "예시야 니가 적은 거야")
  }).join('') + seg + '</div>';
}
function pohSplitRows(l, live, tail) {
  var q = Math.min(pjN(qtyBare(l.qty)), PJ_CH_MAX); if (l.pjSplit !== '1' || q < 2) return '';
  var S = l.pjSets || [], h = '', ro = pohRO(live);
  for (var i = 0; i < q; i++) {
    var x = S[i] || {};
    h += '<div class="trkr poln posub' + tail + '" role="row" data-id="' + l.id + '" data-k="' + i + '"><span class="potr"><span class="posn">#' + (i + 1) + '</span></span><div class="posc">' +
      '<span class="pjarr" aria-hidden="true">→</span><input class="trkin poto' + (x.to ? '' : ' z') + '" data-fk="trk-' + l.id + '-to' + i + '" data-id="' + l.id + '" data-f="pjSets" data-k="' + i + '" data-g="to" data-c="pjSetSet" value="' + esc(x.to || '') + '" placeholder="예: Texas" spellcheck="false" autocomplete="off" aria-label="' + esc(apLotName(l)) + ' #' + (i + 1) + ' 도착지"' + ro + '>' +
      '<input class="trkin pont' + (x.nt ? '' : ' z') + '" data-fk="trk-' + l.id + '-nt' + i + '" data-id="' + l.id + '" data-f="pjSets" data-k="' + i + 'n" data-g="nt" data-c="pjSetSet" value="' + esc(x.nt || '') + '" placeholder="예: 이 대만 출하 1주 늦음" title="메모 (출하일 · 상태가 다르면)" spellcheck="false" autocomplete="off" aria-label="' + esc(apLotName(l)) + ' #' + (i + 1) + ' 메모"' + ro + '>' +
      (live && (x.to || '').trim() ? '<button type="button" class="pocut" data-a="pohLotCut" data-id="' + l.id + '" data-k="' + i + '" title="도착지가 ' + esc(x.to) + '인 대를 모두 다른 \ud56d\ucc28로 떼기 (같은 날짜를 가져감)" tabindex="-1">다른 \ud56d\ucc28로 떼기</button>' : '') + '</div></div>';
  }
  return h;
}
function pohShipHtml(c, lots, live) {
  var self = !lots.length, rows = self ? [c] : lots, prev = null, M = pohMods(c, lots), n = Math.max(1, lots.length);
  var h = '<div class="pob pob2"><span class="pobl">선적</span><div class="pobc"><div class="polots"><span class="pon"><input class="pgi ponin" data-fk="pohn-' + c.id + '" data-id="' + c.id + '" data-c="pohLotN" value="' + n + '" inputmode="numeric" maxlength="2" aria-label="몇 \ud56d\ucc28 (숫자를 바꾸면 \ud56d\ucc28 줄이 생기거나 빠짐)" title="몇 \ud56d\ucc28? 숫자를 바꾸면 아래 \ud56d\ucc28 줄이 생기거나 뒤에서부터 빠짐 (빠진 \ud56d\ucc28는 삭제한 것에 7일 보관)" spellcheck="false" autocomplete="off"' + pohRO(live) + '><span>\ud56d\ucc28</span></span>' +
    '<div class="trk polines" role="table" aria-label="\ud56d\ucc28 일정"><div class="poln poh0" role="row"><span></span><span>' + pohModLab(pohKindCur(c, lots)) + ' × 수량</span><span title="해운 | 항공 (사용자 12/19 \ud56d\ucc28별로 고름)">운송</span><span title="Shipping Date · 공장 출하">출하일</span><span title="출하일부터 도착 희망일까지 (자동)"></span><span title="P\u004f 약속일 · Supplier Commitment Date">도착 희망일</span><span>도착지 <small>팹명 · 공장명 · 도시명</small></span></div>';
  rows.forEach(function (l, i) {
    var prom = pjDayOf(l.date), lv = live && !l.closed, W = pohRowWarn(l, i, prev), last = i === rows.length - 1, tail = last ? ' tl' : ''; prev = W.s;
    var cell = function (f) {
      var x = trkCell(l, f, lv, prom).replace('placeholder="미확인"', 'placeholder="' + POH_DEX[f] + '"').replace('class="trkin"', 'class="trkin' + (l[f] ? '' : ' z') + '"');
      return f === 'pjShip' ? x.replace(/<span class="trkb dd"[^>]*>[^<]*<\/span>/, '').replace('data-f="pjShip">', 'data-f="pjShip">' + pohShipLeft(l)) : x;   // 출하일 앞 남은 날(D-n), 늘 하나만. 뒤는 소요일 화살표
    };
    var SH = l.closed ? null : pohShipTone(l);
    h += '<div class="trkr poln' + (i === 0 ? ' f' : '') + (last ? ' l' : '') + (l.closed && !c.closed ? ' closed' : '') + (W.sb ? ' shipbad' : '') + (SH ? ' sh-' + SH.k : '') + (ui.sel === l.id ? ' cur' : '') + '" role="row" data-id="' + l.id + '"' + (SH ? ' title="' + SH.t + '"' : '') + '>' +
      '<span class="potr"><button type="button" class="trkn' + pohLotTag(self ? '단일' : pohLotLab(l, i)) + '" data-a="goCase" data-id="' + (self ? c.id : l.id) + '" title="' + (self ? '\ud56d\ucc28를 나누지 않은 P\u004f (한 번에 출하)' : '이 \ud56d\ucc28 고르기 (왼쪽 목록과 같음)') + '" tabindex="-1">' + esc(self ? '단일' : pohLotLab(l, i)) + '</button></span>' +
      pohMQ(l, lv, self, M) + '<div class="trkc pomode" data-f="mode">' + pohPick(l, 'mode', l.mode || '', SHIPMODES, (self ? '' : pohLotLab(l, i) + ' ') + '운송 방식', lv) + '</div>' + cell('pjShip') + pohDaysCell(l) + cell('date') + pohDestCell(l, c, lv) + pohWarnCell(W) + '</div>' +
      pohSplitRows(l, lv, tail);
  });
  return h + '</div></div>' + pohWarnHtml(c, lots) + '</div></div>';
}
/* 출하일 남은 날 → 항차 행 색(사용자 12/19 "90~60일 초록, 60~30일 노랑, 30일 미만 빨강, 지나면 짙은 회색" · "그 행을 전부"):
 * 행 전체 아주 옅게 + 출하일 칸 한 단계 진하게 + 행 왼쪽 막대. 90일 넘게 남았거나 날짜를 못 읽으면 색 없음 */
/* 출하일까지 남은 기간(사용자 12/19 "출하일까지 남은 기간 어떻게 나타내 보자") = 출하일 바로 앞 "D-73"(오늘 기준, 당일 D-day, 지나면 D+5). 색 = 줄 색(90 · 60 · 30일)과 같은 계열 */
function pohShipLeft(l) {
  var t = pohDayT(l.pjShip, false); if (!t || l.closed) return ''; var d = dayDiff(t, now());
  return '<span class="podd" title="' + (d < 0 ? '출하일 ' + (-d) + '일 지남' : '출하까지 ' + d + '일') + '">' + (d > 0 ? 'D-' + d : d === 0 ? 'D-day' : 'D+' + (-d)) + '</span>';
}
function pohShipTone(l) {
  var t = pohDayT(l.pjShip, false); if (!t) return null; var d = dayDiff(t, now());
  if (d < 0) return { k: 'p', t: '출하일 지남 (' + (-d) + '일 전)' };
  if (d < 30) return { k: 'r', t: '출하까지 ' + d + '일 (30일 미만)' };
  if (d <= 60) return { k: 'y', t: '출하까지 ' + d + '일 (60~30일)' };
  if (d <= 90) return { k: 'g', t: '출하까지 ' + d + '일 (90~60일)' };
  return null;
}
/* 소요일(사용자 12/19 "총 소요일 자동으로 우측에, 저 일정이면 소요일이 얼마인지") = 도착 희망일 − 출하일. 날짜를 못 읽으면 빈칸 */
function pohDayT(v, past) { if (!v) return 0; var dv = parseDateIn(String(v), now(), past), r = dv && parseRdd(dv); return r && !r.month ? r.t : 0; }
function pohDays(l) {
  var s = pohDayT(l.pjShip, false), e = pohDayT(l.date, false), src = 'date';   // 도착 예정 칸 뺌(사용자 12/19) → 도착 희망일 − 출하일
  if (!s || !e) return null; return { n: dayDiff(e, s), src: src };
}
/* 소요일 = 출하일 칸과 도착 희망일 칸 사이 가는 화살표 위 작은 "+42일"(사용자 12/19 "저따구로 적지 말고 예쁘게, 사이에 화살표 그어서 작게 +42일"). 날짜 없으면 화살표만 흐리게 */
function pohDaysCell(l) {
  var D = pohDays(l);
  return '<div class="trkc podays' + (D ? (D.n < 0 ? ' bad' : '') : ' z') + '" data-f="days" title="' + (D ? '출하일 → 도착 희망일 ' + D.n + '일' : '출하일과 도착 희망일을 날짜로 적으면 자동') + '"><span class="poarl">' + (D ? (D.n >= 0 ? '+' : '') + D.n + '일' : '') + '</span><span class="poarw" aria-hidden="true"></span></div>';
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
    lone.slice(odd.length).forEach(function (k) { var x = by[k]; R.push(x.m + ' ×' + (x.poOk ? x.po : '?') + ': \ud56d\ucc28 줄이 없음'); all = false; });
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
 * 카드 머리 한 줄 = [접기 ›] 장비명 · Process (접으면 옆에 요약 "TEOS · NF3 세정 · 4인렛 · 1,500 slm"), 몸 = 이름표 | 값 두 열(가스 · 인렛 · 총 배기량 / 채널 · 연결 · 온도).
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
  if (kd === 'scr') { var inl = x.inl == null ? POH_INL0 : x.inl; if (x.s) a.push(x.s); if (x.nf3 && x.p === 'CVD') a.push('NF3 세정'); if (inl) a.push(pohInlTxt(inl)); if (x.slm) a.push(x.slm + ' slm'); }
  else if (kd === 'chi') {
    var n = parseInt(x.ch, 10) || 0, T = (x.chT || []).slice(0, n || 12).filter(Boolean).map(function (v) { var lh = pohChSplit(v); return (lh.lo || '?') + '~' + (lh.hi || '?'); });
    if (x.s) a.push(x.s);   // 채널 사양은 칠러 모델 줄로 옮김
  } else if (x.s) a.push(x.s);
  return a.join(' · ');
}
function pohToolsHtml(c, live) {
  var T = pohTools(c), rows = T.length ? T : [{ t: '', p: '', s: '', ch: '' }], kd = pohKindOf(c), MM = pohMods(c, pohLots(c));
  var LK = rows.map(function (x) { var t = String(x.t || '').trim(); return t ? MM.filter(function (m) { return m.m && String(m.mt || '').trim() === t; }).map(function (m) { return m.m + (m.q ? ' ×' + m.q : ''); }).join(', ') : ''; });   // 물리는 GST 모델(기본 띠에서 고른 것)
  var h = '<div class="pob pob3"><span class="pobl">Main Tool</span><div class="pobc"><div class="potools" role="list" aria-label="Main Tool">';
  rows.forEach(function (x, i) {
    var L = function (n) { return 'Main Tool ' + (i + 1) + ' ' + n; }, own = function (f) { return live && ui.pohOwn === 'poht-' + c.id + '-' + i + '-' + f; };
    var fold = pohFoldOn(c, i), B = [], row = function (k, v, top) { B.push('<span class="potk' + (top ? ' top' : '') + '">' + k + '</span><span class="potv"' + (top ? '' : ' data-mr') + '>' + v + '</span>'); };
    if (kd === 'chi') {   // 칠러: Main Tool 카드 = 장비명 · Process · 공정만. 채널 수 · 연결 · 채널별 위치 · 온도 · 제어 · Switching · 확인 필요는 기본 띠 칠러 모델 줄 밑(사용자 12/19 밤 "온도 제어는 메인툴이 아니라 칠러")
      row('공정', pohPrcCell(c, i, x, L, own, live));
    } else if (kd === 'scr') {   // 스크러버: 가스(+ CVD면 세정 가스 체크) → 인렛 수(1~6, 처음 4) → 총 배기량 slm
      row('가스', (own('s') ? pohIn(c, i, 's', x.s, '예: ' + pohGasEx(x.p, c), 'pots', L('가스'), 'pohToolSet', 'poht', live) : pohSel(c, i, 's', x.s, pohGasOpts(x.p, c), '예: ' + pohGasEx(x.p, c), 'pots', L('가스'), 'pohToolSet', 'poht', live, true)) +
        (x.p === 'CVD' ? '<label class="pochk' + (x.nf3 ? ' on' : '') + '"><input type="checkbox" class="pgchk" data-fk="poht-' + c.id + '-' + i + '-nf3" data-id="' + c.id + '" data-k="' + i + '" data-f="nf3" data-c="pohToolChk"' + (x.nf3 ? ' checked' : '') + (live ? '' : ' disabled') + '>세정 가스(NF3) 포함</label>' : ''));
      var inl = pohToolSpecN(c, x, 'scr', MM);
      row('인렛', '<span class="potro" title="위 기본 띠 모델 줄 인렛 수를 따라감 (거기서 고름)">' + esc(pohInlTxt(inl)) + '</span>' + pohGlyScr(parseInt(inl, 10) || 0));   // 인렛 수 = 물린 모델 줄
      row('총 배기량', '<span class="poslm">' + pohIn(c, i, 'slm', x.slm || '', '예: 300', 'potslm', L('총 배기량 (slm)'), 'pohToolSet', 'poht', live) + '<span class="pou">slm</span></span>');   // 숫자만, 비워 둬도 됨
    } else row('공정', pohPrcCell(c, i, x, L, own, live));
    var sum = fold ? pohToolSum(x, kd) : '', empty = !(x.t || x.p || x.s || (kd === 'chi' && x.ch) || x.slm);
    h += '<div class="potl' + (empty ? ' z' : '') + (fold ? ' fold' : '') + '" role="listitem" aria-label="' + esc(x.t || 'Main Tool ' + (i + 1)) + '">' +
      '<div class="potch" data-mr>' +
      pohIn(c, i, 't', x.t, '예: ABC-300', 'pott', L('장비명'), 'pohToolSet', 'poht', live) + pohSel(c, i, 'p', x.p, pohProcOrd(c), '예: ' + pohProcOrd(c)[0], 'potp', L('Process'), 'pohToolSet', 'poht', live) +
      (LK[i] ? '<span class="potln" title="이 장비에 물리는 GST 모델 (기본 띠에서 고름)"><span class="pjarr" aria-hidden="true">←</span>' + esc(LK[i]) + '</span>' : '') +
      (fold ? '<button type="button" class="potsum' + (sum ? '' : ' z') + '" data-a="pohToolFold" data-id="' + c.id + '" data-k="' + i + '" title="펼치기" tabindex="-1">' + esc(sum || '펼쳐서 적기') + '</button>' : '') +
      (live && T.length ? '<button type="button" class="pohx" data-a="pohToolDel" data-id="' + c.id + '" data-k="' + i + '" title="이 장비 빼기" aria-label="Main Tool ' + (i + 1) + ' 빼기" tabindex="-1">' + ICO.x + '</button>' : '') + '</div>' +
      (fold ? '' : '<div class="potcb">' + B.join('') + '</div>') + '</div>';
  });
  return h + (live ? '<button type="button" class="poadd" data-a="pohToolAdd" data-id="' + c.id + '" title="Main Tool 하나 더" aria-label="Main Tool 더하기">+</button>' : '') + pohChk(c, 'pjTools') + '</div></div></div>';
}
function pohHtml(c, open, live) {
  var lots = pohLots(c);
  return '<div class="poh" data-id="' + c.id + '">' + pohTop(c, lots, open, live) + pohShipHtml(c, lots, live) + pohToolsHtml(c, live) + '</div>';
}

/* ── 키: 머리 안 칸(.pgi) = Enter · Tab 다음 칸, Shift = 앞 칸, ↑↓ = 같은 표 위 · 아래 줄, Esc = 원래 값. 순서 = 머리 → 줄 칸(textarea.apf)과 이어짐 ── */
function pohNavList(row) { return [].filter.call(row.querySelectorAll('textarea.apf, input.pgi, select.pgi, input.pgchk, input.fx, input.trkin'), function (x) { return x.offsetParent !== null && !x.closest('.apdet') && !x.readOnly && !x.disabled; }); }
function pohKeyOf(x) { return x.getAttribute('data-fk') ? '[data-fk="' + x.getAttribute('data-fk') + '"]' : sjFxKey(x); }
function pohVal(el) {
  var c = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'), k = parseInt(el.getAttribute('data-k'), 10), dc = el.getAttribute('data-c'); if (!c) return el.value;
  if (dc === 'pohModSet') return ((pohMods(c, pohLots(c))[k] || {})[f]) || '';
  if (dc === 'pohToolSet') return ((pohTools(c)[k] || {})[f]) || '';
  if (dc === 'pohChSet') return ((pohTools(c)[k] || {})[f] || [])[parseInt(el.getAttribute('data-j'), 10)] || '';
  if (dc === 'pohChTSet') return pohChSplit(((pohTools(c)[k] || {}).chT || [])[parseInt(el.getAttribute('data-j'), 10)])[f] || '';
  if (dc === 'pohLotN') return String(Math.max(1, pohLots(c).length));
  if (dc === 'pohPoD') { var r = parseRdd(parseDateIn(c.pjPoD || '', now(), true) || ''); return r && !r.month ? pohWd(r.t) : c.pjPoD || ''; }
  return el.defaultValue;
}
function pohVert(el, d) {
  var card = el.closest('.potl') || el.closest('.pomch'), f = el.getAttribute('data-f');
  if (card) {   // Main Tool 카드: 카드 안 위 · 아래 줄(같은 칸이 있으면 그 칸, 없으면 그 줄 첫 칸)
    var m = el.closest('[data-mr]'), M = [].slice.call(card.querySelectorAll('[data-mr]')), nm = m && M[M.indexOf(m) + d], qm = nm && (nm.querySelector('.pgi[data-f="' + f + '"]') || nm.querySelector('.pgi'));
    return qm ? qm.getAttribute('data-fk') : '';
  }
  var r = el.closest('[data-pgr]'); if (!r) return '';
  var R = [].slice.call(r.parentNode.querySelectorAll('[data-pgr="' + r.getAttribute('data-pgr') + '"]')), n = R[R.indexOf(r) + d], q = n && n.querySelector('.pgi[data-f="' + f + '"]');
  return q ? q.getAttribute('data-fk') : '';
}
if (SJ) document.addEventListener('keydown', function (e) {
  var el = e.target; if (!el || !el.classList || !el.classList.contains('pgi') || e.isComposing || e.keyCode === 229) return;
  var k = e.key;
  var isSel = el.tagName === 'SELECT';
  if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); escAt = Date.now(); el.value = pohVal(el); el.classList.remove('bad'); el.blur(); return; }
  if (isSel && (k === 'ArrowUp' || k === 'ArrowDown') && !e.altKey && !pohVert(el, k === 'ArrowUp' ? -1 : 1)) { e.preventDefault(); return; }   // 끝 줄에서 값이 몰래 바뀌지 않게
  if (k === 'F2') { if (isSel) return; e.preventDefault(); var n0 = el.value.length; try { el.setSelectionRange(n0, n0); } catch (x) {} return; }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  var row = el.closest('.apr'), to = '', go = 0;
  if (k === 'Enter' || k === 'Tab') go = e.shiftKey ? -1 : 1;
  else if (k === 'ArrowUp' || k === 'ArrowDown') { to = pohVert(el, k === 'ArrowUp' ? -1 : 1); if (!to) return; }
  else return;
  e.preventDefault(); e.stopPropagation();
  if (go && row) { var L = pohNavList(row), nx = L[L.indexOf(el) + go]; to = nx ? pohKeyOf(nx) : ''; } else if (to) to = '[data-fk="' + to + '"]';
  var fk = to && /^\[data-fk="([^"]+)"\]$/.exec(to), fn = CHG[el.getAttribute('data-c')];
  ui.focus = fk ? fk[1] : ''; try { if (fn) fn(el); } finally { ui.focus = ''; }
  var q = to && document.querySelector(to);
  if (q && q !== el) { focusQuiet(q); try { if (q.tagName === 'INPUT') q.select(); else { var n = q.value.length; q.setSelectionRange(n, n); } } catch (x) {} }
  else if (!q && document.activeElement === el) el.blur();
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
  ui.menu = false; ui.pop = { type: 'pohlot', id: l.id, k: k >= 0 ? k : -1, x: Math.max(8, Math.min(e.clientX, window.innerWidth - 240 * z)), y: Math.max(8, Math.min(e.clientY, window.innerHeight - 80 * z)) };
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
  return q('.poh .poln[data-id="' + id + '"]').concat(q('.rail .ri[data-id="' + id + '"]'), q('.bd .crow[data-id="' + id + '"]'));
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
function pohCellOf(t) { return t && t.closest && t.closest('.poh') && t.matches && t.matches('input.pgi, select.pgi, input.trkin, textarea.apf') ? t : null; }
function pohEdit(el) { pohEd = el; if (el && el.classList) el.classList.remove('pnav'); }
function pohGeo(el, d) {
  var box = el.closest('.poh'); if (!box) return null;
  var L = [].filter.call(box.querySelectorAll('textarea.apf, input.pgi, select.pgi, input.trkin'), function (x) { return x !== el && x.offsetParent !== null && !x.readOnly && !x.disabled; });
  var r = el.getBoundingClientRect(), best = null, bs = Infinity;
  L.forEach(function (x) {
    var b = x.getBoundingClientRect(), s;
    if (d === 'l' || d === 'r') {
      var ov = Math.min(r.bottom, b.bottom) - Math.max(r.top, b.top); if (ov < Math.min(r.height, b.height) * 0.5) return;
      var dx = d === 'r' ? b.left - r.right : r.left - b.right; if (dx < -2) return; s = dx;
    } else {
      var dy = d === 'd' ? b.top - r.bottom : r.top - b.bottom; if (dy < -2) return;
      s = Math.round(dy / 8) * 100000 + Math.abs(b.left - r.left);   // 가장 가까운 줄 → 그 줄에서 왼쪽 끝이 가장 가까운 칸(같은 칸 줄)
    }
    if (s < bs) { bs = s; best = x; }
  });
  if (!best && (d === 'l' || d === 'r')) {   // 그 줄 끝이면 앞 · 다음 칸(다음 줄로 이어짐)
    var A = [].filter.call(box.querySelectorAll('textarea.apf, input.pgi, select.pgi, input.trkin'), function (x) { return x.offsetParent !== null && !x.readOnly && !x.disabled; });
    best = A[A.indexOf(el) + (d === 'r' ? 1 : -1)] || null;
  }
  return best;
}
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
      e.preventDefault(); e.stopPropagation(); el.value = el.defaultValue; el.classList.remove('bad'); pohEd = null; el.classList.add('pnav'); try { el.select(); } catch (x) {} return;
    }
    if (el === pohEd || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    var d = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd' }[e.key]; if (!d) return;
    e.preventDefault(); e.stopPropagation();
    var v = (d === 'u' || d === 'd') && el.classList.contains('pgi') ? pohVert(el, d === 'u' ? -1 : 1) : '', vq = v && document.querySelector('[data-fk="' + v + '"]');   // 모델 줄 · Main Tool 카드 = 같은 칸 위 · 아래 줄(전과 같음)
    pohNavTo(vq || pohGeo(el, d));
  }, true);
}

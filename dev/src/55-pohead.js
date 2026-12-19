/* ───────── P\u004f 머리 (사용자 12/19 손그림 세 장 + 말: "PO 정보가 이렇게 깔끔하게 뜨게") — 신규 수주 관리표 P\u004f 줄 맨 위 ─────────
 * 맨 위 한 줄: (이름) · P\u004f No. · 날짜(요일) · 제품 [장비 | 파츠] › [칠러 | 스크러버] · (P\u004f 종류 · 급함 · 펼치기)
 * 왼쪽: [End-user | Agent] 고객 상자(+ 고객 담당자) / 현장 상자(지역 · Fab) / Main Tool 정보 표(장비명 · Process · 공정, + 장비)
 * 오른쪽: 모델 표(모델 · Qty + 사양: 스크러버 = No. of Channel · 기타(인렛 수는 Main Tool), 칠러 = 모르겠다 수 · 기타. 사양 이름은 눌러서 바꿈)
 *   → 몇 항차? [n] 항차 → 항차 줄(묶음 선) = 항차 · 모델 · Qty · 출하일 · 도착 희망일 · 도착지 · 도착 예정 · 70% · 30% 승인 · 대금
 *   날짜 = 요일까지 자동(2027.3.15(월)). 출하일은 월 · 화만(사용자 12/19) → 아니면 그 줄 밑 빨간 경고. 도착지가 대마다 다르면 항차 안에서 나눔(#1 → 도착지), 원하면 다른 항차로 떼기.
 *   맨 아래 경고: 빨강 = 모델별 항차 합 ≠ P\u004f 대수 · 항차 모델이 P\u004f에 없음, 노랑 = 출하 순서가 항차 순서와 뒤집힘
 * 자료(더하기만): P\u004f c.pjMods [{m, q, in, ch, u, x}] · c.pjFab · c.pjTools [{t, p, s}] · c.pjCuT('end'|'agent') · c.pjEndU, 항차 l.dest(도착지), 사양 이름 meta().pohLab.
 *   항차가 없는 P\u004f = 자기 자신이 1차 한 줄. 모델을 고치면 c.model(이름 + 이름) · c.qty(합)도 같이. 항차가 있으면 c.pjMods(없으면 항차에서 모아 보여 줌).
 *   Main Tool 표를 고치면 c.pjTool · c.pjProc도 같이(펼친 카드 · 보고 그대로). 예전 칸(Product · Main Tool · Process · Qty. · Ship Date · Place · 담당자 · P\u004f No. · 날짜)은 여기로 옮김 */
var POH_SHIPW = '매주 수·목만 선적 가능 (공휴일?)';
var POH_LAB0 = { 'in': 'No. of Inlet', ch: 'No. of Channel', u: '모르겠다 수', x: '기타' };
function pohLab(k) { var L = meta().pohLab || {}; return L[k] || POH_LAB0[k] || k; }
function pohSpecKeys(kind) { return kind === 'scr' ? ['ch', 'x'] : kind === 'chi' ? ['u', 'x'] : ['x']; }   // 칠러 u("모르겠다 수")는 적힌 값이 있을 때만 보임(12/19 Main Tool 채널 수가 대신함). 스크러버 No. of Inlet은 Main Tool 인렛 수만(12/19 사용자, 저장 값 pjInlet은 그대로)
function pohSplit(v) { return String(v || '').split(/\s*(?:·|,|\n)\s*/).map(function (s) { return s.trim(); }).filter(Boolean); }
function pohUniq(a) { var o = []; a.forEach(function (x) { if (x && o.indexOf(x) < 0) o.push(x); }); return o; }
function pohKey(m) { return String(m || '').toUpperCase().replace(/[^0-9A-Z가-힣]/g, ''); }
function pohLots(c) { return isLot(c) ? [] : lotsOfOrder(c); }
function pohLotLab(l, i) { var m = /^\s*(\d+)\s*차/.exec(l.name || ''); return m ? m[1] + '차' : lotNo(i); }
function pohLotAuto(i, model, qty) { return lotNo(i) + (model ? ' ' + model : '') + (qty ? ' ' + qty + '대' : ''); }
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
function pohKindSeg(c, cur, live) {
  var eq = pjIsEq(cur) || cur === 'mix', dis = live ? '' : ' disabled';
  var b = function (v, t, on, tip) { return '<button type="button" class="pjsb k-' + v + (on ? ' on' : '') + '" data-a="pohKind" data-id="' + c.id + '" data-v="' + v + '" aria-pressed="' + on + '" title="' + tip + '"' + dis + '>' + t + '</button>'; };
  return '<span class="pjkw"><span class="pjseg pjkind" role="group" aria-label="제품 구분">' + b('eq', '장비', eq, '제품: 장비 (칠러 · 스크러버)') + b('parts', '파츠', cur === 'parts', '제품: 파츠') + '</span>' +
    (eq ? '<span class="pjk2w"><span class="pjkar" aria-hidden="true">›</span><span class="pjseg pjkind pjk2" role="group" aria-label="장비 종류">' + b('chi', '칠러', cur === 'chi', '장비 종류: 칠러') + b('scr', '스크러버', cur === 'scr', '장비 종류: 스크러버') + '</span>' + (cur === 'mix' ? '<small class="pohmix">\ud56d\ucc28마다 다름</small>' : '') + '</span>' : '') + '</span>';
}
ACT.pohKind = function (el, e) {
  if (e) e.stopPropagation();
  var c = IX.cs[el.getAttribute('data-id')], v = el.getAttribute('data-v'); if (!c || c.closed || !/^(eq|parts|chi|scr)$/.test(v)) return;
  var lots = pohLots(c), cur = pohKindCur(c, lots); if (cur === 'mix') cur = 'eq';
  var n = v === 'eq' ? (pjIsEq(cur) ? '' : 'eq') : v === 'parts' ? (cur === 'parts' ? '' : 'parts') : (cur === v ? 'eq' : v);   // 장비 · 파츠를 또 누르면 비움, 칠러 · 스크러버를 또 누르면 장비만 (51-sjproj pjKindSet과 같은 규칙)
  change(function () { c.pjKind = n; touch('cases', c); lots.forEach(function (l) { if (!l.closed) { l.pjKind = n; touch('cases', l); } }); }, '제품: ' + (pjKindName(n) || '비움'));
};
CHG.pohModSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10), f = el.getAttribute('data-f'); if (!c || c.closed || isLot(c) || !(i >= 0) || !/^(m|q|in|ch|u|x)$/.test(f)) return false;
  var lots = pohLots(c), M = pohMods(c, lots), v = keepLine(el.value).trim(); if (f === 'q') v = qtyBare(v); if (f === 'in' || f === 'ch' || f === 'u') v = v.replace(/\s*개$/, '');
  var sel = '[data-fk="pohm-' + c.id + '-' + i + '-' + f + '"]';
  if (!M[i] || (M[i][f] || '') === v) { showSaved(sel, (M[i] || {})[f] || ''); return false; }
  change(function () {
    M[i][f] = v; pohModsPut(c, lots, M); touch('cases', c);
    if (POH_SPECF[f]) pohSpecSrc(c, lots, M, i).forEach(function (l) { if (l.closed && l !== c) return; l[POH_SPECF[f]] = v; touch('cases', l); });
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
  T = T.map(function (x) { var o = { t: keepLine(x.t || '').trim(), p: keepLine(x.p || '').trim(), s: keepLine(x.s || '').trim() }, ch = keepLine(x.ch || '').trim(); if (ch) o.ch = ch; if ((x.chT || []).some(Boolean)) o.chT = x.chT.slice(); if (x.inl != null) o.inl = keepLine(String(x.inl)).trim(); if (x.cn) o.cn = keepLine(x.cn).trim(); if (x.nf3) o.nf3 = '1'; if (x.slm) o.slm = keepLine(String(x.slm)).trim(); return o; });
  c.pjTools = T; c.pjTool = T.map(function (x) { return x.t; }).filter(Boolean).join(' · '); c.pjProc = pohUniq(T.map(function (x) { return x.p; })).join(' · ');
  pohDqOff(c, 'pjTools');
}
CHG.pohToolSet = function (el) {
  var c = IX.cs[el.getAttribute('data-id')], i = parseInt(el.getAttribute('data-k'), 10), f = el.getAttribute('data-f'); if (!c || c.closed || !(i >= 0) || !/^(t|p|s|ch|inl|cn|slm)$/.test(f)) return false;
  var T = pohTools(c), v = keepLine(el.value).trim(), fk = 'poht-' + c.id + '-' + i + '-' + f, sel = '[data-fk="' + fk + '"]';
  if (el.value === POH_OWN) { ui.pohOwn = fk; ui.focus = fk; render(); var q = document.querySelector(sel); if (q && q.select) q.select(); return false; }   // 직접 입력 → 그 자리 글 칸(적힌 값 골라 둠 = 치면 바뀜)
  if (f === 'ch') v = v.replace(/\s*(ch|채널|개)$/i, '');
  if (f === 'inl') v = v.replace(/\s*(inlet|인렛|개)$/i, '');
  if (f === 'slm') v = v.replace(/\s*slm$/i, '').replace(/[^\d.,]/g, '');   // 총 배기량 = 숫자만(사용자 12/19)
  if (ui.pohOwn === fk && el.tagName === 'INPUT') { ui.pohOwn = ''; if (((T[i] || {})[f] || '') === v) { render(); return false; } }
  while (T.length <= i) T.push({ t: '', p: '', s: '', ch: '' });
  if ((T[i][f] || '') === v) { showSaved(sel, v); return false; }
  change(function () { T[i][f] = v; pohToolsPut(c, T); if (f === 'ch' && i === 0 && pohKindOf(c) === 'chi') c.pjCh = v; touch('cases', c); });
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
  if (n === 'agent') ui.focus = 'apf-' + c.id + '-pjEndU';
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
    var cut = lots.slice(N), busy = cut.filter(pohLotBusy);
    if (busy.length) { ui.pohMsg = { id: c.id, t: busy.map(function (l) { return pohLotLab(l, lots.indexOf(l)); }).join(' · ') + '에 날짜 · 도착지 · 할 일이 적혀 있어서 ' + N + '\ud56d\ucc28로 못 줄였어. 그 \ud56d\ucc28는 펼쳐서 카드를 직접 지워 줘' }; showSaved(sel, String(cur)); render(); return false; }
    change(function () { var t = now(); cut.forEach(function (l) { trashMark('cases', l, l.id, t); }); }, (cur - N) + '개 \ud56d\ucc28를 뺐어 (Ctrl+Z로 되돌리기 · 7일 보관)');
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
      x.name = pohLotAuto(i, x.model, '');
      touch('cases', x);
    }
    c.closed = false; touch('cases', c);
  }, (N - cur) + '개 \ud56d\ucc28를 더했어 (Ctrl+Z로 되돌리기)');
  return true;
};
/* 항차 이름이 자동 모양(1차 · 1차 모델 n대)이면 모델 · 대수를 따라 바꿈. 사람이 따로 붙인 이름은 그대로 */
function pohLotRename(l, i, old) {
  var nm = String(l.name || '').trim(), m = /^(\d+)\s*차/.exec(nm), k = m ? +m[1] - 1 : i;
  if (!nm || /^\d+\s*차$/.test(nm) || nm === pohLotAuto(k, old.model, old.qty)) l.name = pohLotAuto(k, String(l.model || '').trim(), qtyBare(l.qty));
}
CHG.pohLotSet = function (el) {
  var l = IX.cs[el.getAttribute('data-id')], f = el.getAttribute('data-f'); if (!l || l.closed || !/^(model|qty|dest)$/.test(f) || (f !== 'dest' && !isLot(l))) return false;
  var v = keepLine(el.value).trim(); if (f === 'qty') v = qtyBare(v);
  var sel = '[data-fk="trk-' + l.id + '-' + f + '"]', cur = f === 'qty' ? qtyBare(l.qty) : String(l[f] || '').trim();
  if (cur === v) { showSaved(sel, v); return false; }
  var o = IX.cs[l.parent], L = o ? lotsOfOrder(o) : [l], old = { model: String(l.model || '').trim(), qty: qtyBare(l.qty) };
  change(function () { l[f] = v; if (f !== 'dest') pohLotRename(l, L.indexOf(l), old); touch('cases', l); });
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
      y.order = j + 1; if (y === x) y.name = pohLotAuto(j, y.model, qtyBare(y.qty)); else if (m && +m[1] - 1 !== j) y.name = (j + 1) + '차' + m[2]; else if (!nm) y.name = pohLotAuto(j, od.model, od.qty);
      touch('cases', y);
    });
  }, to + ' ' + move.length + '대를 다른 \ud56d\ucc28로 뗐어 (Ctrl+Z로 되돌리기)');
};
/* 항차 줄 밑 경고(사용자 12/19: 출하일은 월 · 화만 → 빨강. 도착 희망일엔 없음) + 날짜 순서 */
function pohRowWarn(l, i, prevShip) {
  var sb = false, R = [], Y = [], s = trkLoose(l.pjShip), d = trkLoose(l.date), e = trkLoose(l.pjEta);
  if (s && !s.ap) {
    var wd = new Date(s.t).getDay(), off = dayOff(ymd(s.t));
    if (wd !== 1 && wd !== 2) { R.push(POH_SHIPW); sb = true; }   // 사용자 12/19: 배는 수 · 목에만 떠나서 공장 출하는 월 · 화(문구는 사용자가 정한 그대로)
    else if (off) Y.push('출하일이 ' + off + ' · ' + POH_SHIPW);
    if (d && !d.ap && s.t > d.t) R.push('출하일이 도착 희망일 ' + pohWd(d.t) + '보다 늦음');
    if (e && !e.ap && e.t < s.t) Y.push('도착 예정 ' + pohWd(e.t) + '이 출하일보다 빠름');
    if (prevShip && s.t < prevShip.t) Y.push('출하일이 앞 \ud56d\ucc28(' + pohWd(prevShip.t) + ')보다 빠름: 순서 확인');
  }
  if (e && d && !d.ap && e.t > d.t) R.push('도착 예정이 도착 희망일보다 ' + (e.ap ? '적어도 ' : '') + dayDiff(e.t, d.t) + '일 늦음');
  return { R: R, Y: Y, sb: sb, s: s && !s.ap ? s : prevShip };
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
function pohGasOpts(p, c) { return POH_GAS[p] ? POH_GAS[p].slice() : pohProcOrd(c).map(function (k) { return { g: k, o: POH_GAS[k] }; }); }
function pohSel(c, i, f, v, opts, ph, cls, lab, dc, pre, live, own, show) {
  var flat = [], oh = function (x) { return '<option value="' + esc(x) + '"' + (x === v ? ' selected' : '') + '>' + esc(show ? show(x) : x) + '</option>'; };
  opts.forEach(function (x) { if (x && x.g) flat = flat.concat(x.o); else flat.push(x); });
  return '<select class="pgi pgsel' + (cls ? ' ' + cls : '') + (v ? '' : ' z') + '" data-fk="' + pre + '-' + c.id + '-' + i + '-' + f + '" data-id="' + c.id + '" data-k="' + i + '" data-f="' + f + '" data-c="' + dc + '" aria-label="' + esc(lab) + '" title="' + esc(lab + ' 고르기') + '"' + (live ? '' : ' disabled') + '>' +
    '<option value=""' + (v ? '' : ' selected') + '>' + (v ? '비우기' : esc(ph)) + '</option>' +
    opts.map(function (x) { return x && x.g ? '<optgroup label="' + esc(x.g) + '">' + x.o.map(oh).join('') + '</optgroup>' : oh(x); }).join('') +
    (v && flat.indexOf(v) < 0 ? oh(v) : '') + (own ? '<option value="' + POH_OWN + '">직접 입력</option>' : '') + '</select>';
}
/* "직접 입력"을 고른 칸 = 그 자리 글 칸(ui.pohOwn). 저장하거나 나가면 다시 고르는 칸(적은 값은 목록에 보임) */
if (typeof document !== 'undefined') document.addEventListener('focusout', function (e) {
  var el = e.target; if (rendering || !ui.pohOwn || !el.getAttribute || el.getAttribute('data-fk') !== ui.pohOwn) return;
  setTimeout(function () { var q = document.querySelector('[data-fk="' + ui.pohOwn + '"]'); if (!ui.pohOwn || (q && document.activeElement === q)) return; if (q && q.tagName === 'INPUT' && CHG.pohToolSet(q)) return; ui.pohOwn = ''; render(); }, 0);
});
/* 모델 칩: "M-10 ×4" + 사양(빈 칸은 흐리게) */
function pohModsHtml(c, lots, kind, live) {
  var M = pohMods(c, lots), K = pohSpecKeys(kind), h = '<span class="pomods" role="group" aria-label="모델 · 수량">';
  M.forEach(function (x, i) {
    h += (i ? '<b class="poplus" aria-hidden="true">+</b>' : '') + '<span class="pomc' + (x.m || x.q ? '' : ' z') + '" data-pgr="m">' + pohIn(c, i, 'm', x.m, '모델', 'pomm', '모델 ' + (i + 1), 'pohModSet', 'pohm', live) +
      '<span class="pox" aria-hidden="true">×</span>' + pohIn(c, i, 'q', x.q, '수량', 'pomq', '모델 ' + (i + 1) + ' 수량', 'pohModSet', 'pohm', live) +
      K.filter(function (k) { return !(kind === 'chi' && k === 'u' && !x.u); }).map(function (k) {
        var v = x[k] || '', t = c.id + ':' + i, ed = ui.pohLab === k + '|' + t;
        return '<span class="posp' + (v ? '' : ' z') + '">' + (ed ? '<input class="pohlabin" data-fk="pohlab" data-k="' + k + '" data-c="pohLabSet" data-e="blur" value="' + esc(pohLab(k)) + '" aria-label="칸 이름 바꾸기 (모든 P\u004f에 같이)" spellcheck="false" autocomplete="off">' : '<button type="button" class="pohlab" data-a="pohLabOpen" data-k="' + k + '" data-t="' + t + '" title="눌러서 칸 이름 바꾸기 (모든 P\u004f에 같이)" tabindex="-1">' + esc(pohLab(k)) + '</button>') +
          pohIn(c, i, k, v, '—', k === 'x' ? 'posx' : 'posn', '모델 ' + (i + 1) + ' ' + pohLab(k), 'pohModSet', 'pohm', live) + '</span>';
      }).join('') +
      (live && M.length > 1 ? '<button type="button" class="pohx" data-a="pohModDel" data-id="' + c.id + '" data-k="' + i + '" title="이 모델 빼기" aria-label="모델 ' + (i + 1) + ' 빼기" tabindex="-1">' + ICO.x + '</button>' : '') + '</span>';
  });
  var tot = pohTotal(M);
  return h + (live ? '<button type="button" class="poadd" data-a="pohModAdd" data-id="' + c.id + '" title="모델 하나 더 (예: M-10 ×4 + M-20 ×6)" aria-label="모델 더하기">+</button>' : '') + (tot && M.length > 1 ? '<span class="potot">= ' + tot + '</span>' : '') + pohChk(c, 'pjMods') + '</span>';
}
function pohCust(c, live) {
  var co = IX.company[c.companyId] || {}, t = c.pjCuT || '', dis = live ? '' : ' disabled';
  var seg = '<span class="pjseg pohcut" role="group" aria-label="고객 구분">' + POH_CUT.map(function (o) { var on = t === o[0]; return '<button type="button" class="pjsb' + (on ? ' on' : '') + '" data-a="pohCuT" data-id="' + c.id + '" data-v="' + o[0] + '" aria-pressed="' + on + '" title="' + o[2] + (on ? ' (다시 누르면 비움)' : '') + '"' + dis + '>' + o[1] + '</button>'; }).join('') + '</span>';
  return '<span class="pof pocu"><span class="pok">고객</span>' + seg + '<b class="poco">' + esc(co.name || '') + '</b>' +
    (t === 'agent' ? '<span class="pok">End-user</span>' + apF(c, 'pjEndU', 'End-user') : '') + '<span class="pok">담당</span>' + apF(c, 'pjPpl', '담당자') + '</span>' +
    '<span class="pof posite"><span class="pok">사이트</span>' + apF(c, 'pjPlace', '지역') + '<span class="podot" aria-hidden="true">·</span>' + apF(c, 'pjFab', 'Fab') + pohChk(c, 'pjPlace') + pohChk(c, 'pjFab') + '</span>';
}
function pohTop(c, lots, open, live) {
  var k = sjStageKey(c.stage), quote = !k || k === 'quote', showNm = !c.pjPo || String(c.name || '').indexOf(c.pjPo) < 0, kind = pohKindCur(c, lots);
  var nMod = sjHeads(c.id, false).length, more = (lots.length ? '\ud56d\ucc28 ' + lots.length : '') + (lots.length && nMod ? ' · ' : '') + (nMod ? '모듈 ' + nMod : '');
  var pd = parseDateIn(c.pjPoD || '', now(), true), pod = pd && parseRdd(pd), podTxt = pod && !pod.month ? pohWd(pod.t) : c.pjPoD || '';
  return '<div class="pob pob1"><span class="pobl">기본</span><div class="pobc">' + (showNm ? '<strong class="aptn" title="이름 (왼쪽 목록에서 고침)">' + esc(c.name || '') + '</strong>' : '') +
    '<span class="pof popo"><span class="pok">P\u004f</span>' + apF(c, 'pjPo', quote ? 'P\u004f 미발행' : 'P\u004f No.', 'popon') +
    '<input class="pgi podin' + (podTxt ? '' : ' z') + '" data-fk="pohd-' + c.id + '" data-id="' + c.id + '" data-c="pohPoD" value="' + esc(podTxt) + '" placeholder="날짜" aria-label="P\u004f 날짜" spellcheck="false" autocomplete="off"' + pohRO(live) + '></span>' +
    '<span class="pof pokind">' + pohKindSeg(c, kind, live) + '</span>' +
    '<span class="pof">' + pohModsHtml(c, lots, kind === 'mix' ? '' : kind, live) + '</span>' + pohCust(c, live) +
    '<span class="pohend">' + pjPoKindTag(c) + urgDot(urgOfCase(c), 'nmd', 'case', c.id, c.closed) +
    '<button type="button" class="apxb" data-a="apOpen" data-id="' + c.id + '" aria-expanded="' + open + '" title="' + (open ? '접기' : '펼치기: 이 아래에 \ud56d\ucc28 카드 · 모듈 흐름 · 채널 트리') + '">' + (open ? ICO.pmM : ICO.pmP) + '<span>' + (open ? '접기' : '펼치기') + '</span>' + (more ? '<small>' + more + '</small>' : '') + '</button></span></div></div>';
}
CHG.pohPoD = function (el) {
  var c = IX.cs[el.getAttribute('data-id')]; if (!c || c.closed) return false;
  var raw = keepLine(el.value).trim().replace(/(\d)\s*\(\s*[일월화수목금토]\s*\)/g, '$1'), dv = raw && parseDateIn(raw, now(), true), r = dv && parseRdd(dv), v = r && !r.month ? fmtYMD(r.t) : raw;
  var sel = '[data-fk="pohd-' + c.id + '"]', shown = r && !r.month ? pohWd(r.t) : v;
  if ((c.pjPoD || '') === v) { showSaved(sel, shown); return false; }
  change(function () {
    c.pjPoD = v;
    if (c.pjPo && !isLot(c) && /^P\u004f /.test(c.name || '') && dv) c.name = 'P\u004f ' + c.pjPo + ' · ' + v;   // 이름이 자동(P\u004f 번호 · 날짜)이면 같이
    touch('cases', c);
  });
  showSaved(sel, shown); return true;
};

/* 선적 띠: [n] 항차 ┬ 항차마다 한 줄 = 항차 · 모델 × 수량 · 출하일(요일) · 도착 희망일 · 도착 예정 · 도착지 */
function pohLotCell(l, f, live, ph) {
  var v = f === 'qty' ? qtyBare(l.qty) : String(l[f] || '');
  return '<input class="trkin' + (v ? '' : ' z') + '" data-fk="trk-' + l.id + '-' + f + '" data-id="' + l.id + '" data-f="' + f + '" data-c="pohLotSet" value="' + esc(v) + '" size="' + Math.max(2, String(v || ph).length) + '" placeholder="' + esc(ph) + '" spellcheck="false" autocomplete="off" aria-label="' + esc(apLotName(l) + ' ' + ({ model: '모델', qty: '수량', dest: '도착지' })[f]) + '"' + pohRO(live) + '>';
}
function pohMQ(l, live, self, M) {
  if (self) { var t = M.filter(function (x) { return x.m || x.q; }).map(function (x) { return esc(x.m || '모델') + ' <span class="pox">×</span>' + esc(x.q || '?'); }).join(' + '); return '<div class="trkc pomq ro" data-f="model">' + (t || '<span class="z">—</span>') + '</div>'; }
  return '<div class="trkc pomq" data-f="model">' + pohLotCell(l, 'model', live, '모델') + '<span class="pox" aria-hidden="true">×</span>' + pohLotCell(l, 'qty', live, '수량') + '</div>';
}
function pohDestCell(l, c, live) {
  var q = pjN(qtyBare(l.qty)), split = l.pjSplit === '1' && q >= 2, dis = live ? '' : ' disabled', inh = !l.dest && c.pjShipTo ? c.pjShipTo : '';
  var seg = q >= 2 ? '<span class="trkseg pohsp" role="group" aria-label="도착지">' + [['', '동일', '도착지 동일: 이 \ud56d\ucc28 ' + q + '대 도착지가 모두 같음'], ['1', '상이', '도착지 상이: 한 대씩 도착지가 다름 (아래에 #1 · #2 …)']].map(function (o) {
    var on = (split ? '1' : '') === o[0]; return '<button type="button" class="' + (on ? 'on' : '') + '" data-a="pjSegSet" data-id="' + l.id + '" data-f="pjSplit" data-v="' + o[0] + '" aria-pressed="' + on + '" title="' + o[2] + '"' + dis + ' tabindex="-1">' + o[1] + '</button>'; }).join('') + '</span>' : '';
  if (split) {
    var S = l.pjSets || [], by = {}, ord = [];
    for (var i = 0; i < q; i++) { var k = ((S[i] || {}).to || '').trim() || '—'; if (!by[k]) { by[k] = 0; ord.push(k); } by[k]++; }
    return '<div class="trkc podest split" data-f="dest"><span class="trkro">' + ord.map(function (k) { return (k === '—' ? '<span class="z">미정</span>' : esc(k)) + ' <span class="pox">×</span>' + by[k]; }).join(' · ') + '</span>' + seg + '</div>';
  }
  return '<div class="trkc podest" data-f="dest">' + pohLotCell(l, 'dest', live, inh || '—') + seg + '</div>';
}
function pohSplitRows(l, live, tail) {
  var q = Math.min(pjN(qtyBare(l.qty)), PJ_CH_MAX); if (l.pjSplit !== '1' || q < 2) return '';
  var S = l.pjSets || [], h = '', ro = pohRO(live);
  for (var i = 0; i < q; i++) {
    var x = S[i] || {};
    h += '<div class="trkr poln posub' + tail + '" role="row" data-id="' + l.id + '"><span class="potr"><span class="posn">#' + (i + 1) + '</span></span><div class="posc">' +
      '<span class="pjarr" aria-hidden="true">→</span><input class="trkin poto' + (x.to ? '' : ' z') + '" data-fk="trk-' + l.id + '-to' + i + '" data-id="' + l.id + '" data-f="pjSets" data-k="' + i + '" data-g="to" data-c="pjSetSet" value="' + esc(x.to || '') + '" placeholder="도착지" spellcheck="false" autocomplete="off" aria-label="' + esc(apLotName(l)) + ' #' + (i + 1) + ' 도착지"' + ro + '>' +
      '<input class="trkin pont' + (x.nt ? '' : ' z') + '" data-fk="trk-' + l.id + '-nt' + i + '" data-id="' + l.id + '" data-f="pjSets" data-k="' + i + 'n" data-g="nt" data-c="pjSetSet" value="' + esc(x.nt || '') + '" placeholder="메모 (출하일 · 상태가 다르면)" spellcheck="false" autocomplete="off" aria-label="' + esc(apLotName(l)) + ' #' + (i + 1) + ' 메모"' + ro + '>' +
      (live && (x.to || '').trim() ? '<button type="button" class="pocut" data-a="pohLotCut" data-id="' + l.id + '" data-k="' + i + '" title="도착지가 ' + esc(x.to) + '인 대를 모두 다른 \ud56d\ucc28로 떼기 (같은 날짜를 가져감)" tabindex="-1">다른 \ud56d\ucc28로 떼기</button>' : '') + '</div></div>';
  }
  return h;
}
function pohShipHtml(c, lots, live) {
  var self = !lots.length, rows = self ? [c] : lots, prev = null, M = pohMods(c, lots), n = Math.max(1, lots.length);
  var h = '<div class="pob pob2"><span class="pobl">선적</span><div class="pobc"><div class="polots"><span class="pon"><input class="pgi ponin" data-fk="pohn-' + c.id + '" data-id="' + c.id + '" data-c="pohLotN" value="' + n + '" inputmode="numeric" maxlength="2" aria-label="몇 \ud56d\ucc28 (숫자를 바꾸면 \ud56d\ucc28 줄이 생기거나 빠짐)" title="몇 \ud56d\ucc28? 숫자를 바꾸면 아래 \ud56d\ucc28 줄이 생기거나 빠짐 (빈 \ud56d\ucc28만 뺄 수 있음)" spellcheck="false" autocomplete="off"' + pohRO(live) + '><span>\ud56d\ucc28</span></span>' +
    '<div class="trk polines" role="table" aria-label="\ud56d\ucc28 일정"><div class="poln poh0" role="row"><span></span><span>모델 × 수량</span><span title="Shipping Date · 공장 출하">출하일</span><span title="P\u004f 약속일 · Supplier Commitment Date">도착 희망일</span><span>도착 예정</span><span>도착지</span></div>';
  rows.forEach(function (l, i) {
    var prom = pjDayOf(l.date), lv = live && !l.closed, W = pohRowWarn(l, i, prev), last = i === rows.length - 1, tail = last ? ' tl' : ''; prev = W.s;
    var cell = function (f) { return trkCell(l, f, lv, prom).replace('placeholder="미확인"', 'placeholder="—"').replace('class="trkin"', 'class="trkin' + (l[f] ? '' : ' z') + '"'); };
    h += '<div class="trkr poln' + (i === 0 ? ' f' : '') + (last ? ' l' : '') + (l.closed && !c.closed ? ' closed' : '') + (W.sb ? ' shipbad' : '') + '" role="row" data-id="' + l.id + '">' +
      '<span class="potr"><button type="button" class="trkn" data-a="apOpen" data-id="' + c.id + '" title="' + (self ? '\ud56d\ucc28를 나누지 않은 P\u004f (한 번에 출하) · ' : '') + '펼쳐서 이 \ud56d\ucc28 카드 보기" tabindex="-1">' + esc(self ? '1차' : pohLotLab(l, i)) + '</button></span>' +
      pohMQ(l, lv, self, M) + cell('pjShip') + cell('date') + cell('pjEta') + pohDestCell(l, c, lv) + '</div>' +
      pohSplitRows(l, lv, tail) +
      (W.R.length || W.Y.length ? '<div class="poln pow1' + tail + '" role="row" data-w="' + l.id + '"><span class="potr"></span><span class="powm">' + W.R.map(function (t) { return '<span class="pown r">' + esc(t) + '</span>'; }).join('') + W.Y.map(function (t) { return '<span class="pown y">' + esc(t) + '</span>'; }).join('') + '</span></div>' : '');
  });
  return h + '</div></div>' + pohWarnHtml(c, lots) + '</div></div>';
}
/* P\u004f 전체 경고(선적 띠 아래): 모델별 항차 합 ≠ P\u004f 수량 · 항차 모델이 P\u004f에 없음(빨강), 맞으면 흐린 ✓ */
function pohWarnHtml(c, lots) {
  var R = [], ok = '';
  if (ui.pohMsg && ui.pohMsg.id === c.id) R.push(ui.pohMsg.t);
  if (lots.length && Array.isArray(c.pjMods) && c.pjMods.length) {
    var by = {}, ord = [], tp = 0, tl = 0, all = true;
    c.pjMods.forEach(function (x) { var k = pohKey(x.m), q = qtyBare(x.q); if (!k) return; if (!by[k]) { by[k] = { m: x.m, po: 0, poOk: true, lt: 0, ltOk: true, n: 0 }; ord.push(k); } if (/^\d+$/.test(q)) by[k].po += +q; else by[k].poOk = false; });
    lots.forEach(function (l, i) {
      var k = pohKey(l.model), q = qtyBare(l.qty); if (!k) return;
      if (!by[k]) { R.push(pohLotLab(l, i) + ' 모델 ' + String(l.model).trim() + '은 P\u004f 모델에 없음'); all = false; return; }
      by[k].n++; if (/^\d+$/.test(q)) by[k].lt += +q; else by[k].ltOk = false;
    });
    ord.forEach(function (k) {
      var x = by[k];
      if (!x.n) { R.push(x.m + ': \ud56d\ucc28에 없음 (P\u004f ×' + (x.poOk ? x.po : '?') + ')'); all = false; }
      else if (x.poOk && x.ltOk && x.po !== x.lt) { R.push(x.m + ': \ud56d\ucc28 합 ×' + x.lt + ' ≠ P\u004f ×' + x.po); all = false; }
      else if (!x.poOk || !x.ltOk) all = false;
      tp += x.po; tl += x.lt;
    });
    if (all && ord.length) ok = '\ud56d\ucc28 합 ' + tl + '대 = P\u004f ' + tp + '대';
  }
  if (!R.length && !ok) return '';
  return '<div class="pow">' + R.map(function (t) { return '<span class="pown r">' + esc(t) + '</span>'; }).join('') + (ok ? '<span class="pown ok">✓ ' + esc(ok) + '</span>' : '') + '</div>';
}
/* Main Tool 띠 = 장비마다 작은 카드(사용자 12/19 "한 줄로 쭉 늘어놓으면 한눈에 안 들어와, 위아래로 섞어서 · 열 땐 열고 접을 땐 접게, 늘 접혀 있는 건 싫어 · 화면 끝까지 길게 X").
 * 카드 머리 한 줄 = [접기 ›] 장비명 · Process (접으면 옆에 요약 "TEOS · NF3 세정 · 4인렛 · 1,500 slm"), 몸 = 이름표 | 값 두 열(가스 · 인렛 · 총 배기량 / 채널 · 연결 · 온도).
 * 기본은 펼침, 접은 카드만 이 기기에 기억(ui.sjf.mtf['P\u004f id:줄']). 카드 폭 = 내용만큼, 여러 개면 옆으로 놓다가 넘치면 다음 줄로. ↑↓ = 카드 안 위 · 아래 줄 */
var ICO_MTF = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>';
function pohFoldOn(c, i) { return !!(ui.sjf.mtf && ui.sjf.mtf[c.id + ':' + i]); }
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
    if (x.ch) a.push(pohChTxt(x.ch)); if (x.cn && n >= 2) a.push(x.cn); if (T.length) a.push(T.join(' / ') + '℃'); if (x.s) a.push(x.s);
  } else if (x.s) a.push(x.s);
  return a.join(' · ');
}
function pohToolsHtml(c, live) {
  var T = pohTools(c), rows = T.length ? T : [{ t: '', p: '', s: '', ch: '' }], kd = pohKindOf(c);
  var h = '<div class="pob pob3"><span class="pobl">Main Tool</span><div class="pobc"><div class="potools" role="list" aria-label="Main Tool">';
  rows.forEach(function (x, i) {
    var L = function (n) { return 'Main Tool ' + (i + 1) + ' ' + n; }, own = function (f) { return live && ui.pohOwn === 'poht-' + c.id + '-' + i + '-' + f; };
    var fold = pohFoldOn(c, i), B = [], row = function (k, v, top) { B.push('<span class="potk' + (top ? ' top' : '') + '">' + k + '</span><span class="potv"' + (top ? '' : ' data-mr') + '>' + v + '</span>'); };
    if (kd === 'chi') {   // 칠러: 채널 수 → (2개 이상) 연결 → 채널 줄 위아래 [ ] ~ [ ] ℃ (사용자 12/19, 채널 수가 옛 "모르겠다 수" 칸을 대신함)
      var nC = Math.min(parseInt(x.ch, 10) || 0, 12), A = x.chT || [], st = '';
      row('채널', (own('ch') ? pohIn(c, i, 'ch', x.ch, '채널 수', 'potch', L('채널 수'), 'pohToolSet', 'poht', live) : pohSel(c, i, 'ch', x.ch, POH_CHN, '채널 수', 'potch', L('채널 수'), 'pohToolSet', 'poht', live, true, pohChTxt)) + pohGlyChi(nC));
      if (nC >= 2) row('연결', pohSel(c, i, 'cn', x.cn || '', POH_CN, '연결', 'potcn', L('채널 연결'), 'pohToolSet', 'poht', live));
      for (var j = 0; j < nC; j++) { var lh = pohChSplit(A[j]); st += '<span class="pochr" data-mr><span class="pochl">채널 ' + (j + 1) + '</span>' + pohChIn(c, i, j, 'lo', lh.lo, live) + '<span class="potil" aria-hidden="true">~</span>' + pohChIn(c, i, j, 'hi', lh.hi, live) + '<span class="pou">℃</span></span>'; }
      if (st) row('온도', '<span class="pochs" role="group" aria-label="' + esc(L('채널별 온도')) + '">' + st + '</span>', true);
      if (x.s) row('공정', pohIn(c, i, 's', x.s, '공정', 'pots', L('공정'), 'pohToolSet', 'poht', live));   // 예전에 적은 공정만
    } else if (kd === 'scr') {   // 스크러버: 가스(+ CVD면 세정 가스 체크) → 인렛 수(1~6, 처음 4) → 총 배기량 slm
      row('가스', (own('s') ? pohIn(c, i, 's', x.s, '가스', 'pots', L('가스'), 'pohToolSet', 'poht', live) : pohSel(c, i, 's', x.s, pohGasOpts(x.p, c), '가스', 'pots', L('가스'), 'pohToolSet', 'poht', live, true)) +
        (x.p === 'CVD' ? '<label class="pochk' + (x.nf3 ? ' on' : '') + '"><input type="checkbox" class="pgchk" data-fk="poht-' + c.id + '-' + i + '-nf3" data-id="' + c.id + '" data-k="' + i + '" data-f="nf3" data-c="pohToolChk"' + (x.nf3 ? ' checked' : '') + (live ? '' : ' disabled') + '>세정 가스(NF3) 포함</label>' : ''));
      var inl = x.inl == null ? POH_INL0 : x.inl;
      row('인렛', (own('inl') ? pohIn(c, i, 'inl', inl, '인렛 수', 'potin', L('인렛 수'), 'pohToolSet', 'poht', live) : pohSel(c, i, 'inl', inl, POH_INL, '인렛 수', 'potin', L('인렛 수'), 'pohToolSet', 'poht', live, true, pohInlTxt)) + pohGlyScr(parseInt(inl, 10) || 0));
      row('총 배기량', '<span class="poslm">' + pohIn(c, i, 'slm', x.slm || '', '', 'potslm', L('총 배기량 (slm)'), 'pohToolSet', 'poht', live) + '<span class="pou">slm</span></span>');   // 숫자만, 비워 둬도 됨
    } else row('공정', pohIn(c, i, 's', x.s, '공정', 'pots', L('공정'), 'pohToolSet', 'poht', live));
    var sum = fold ? pohToolSum(x, kd) : '', empty = !(x.t || x.p || x.s || (kd === 'chi' && x.ch) || x.slm);
    h += '<div class="potl' + (empty ? ' z' : '') + (fold ? ' fold' : '') + '" role="listitem" aria-label="' + esc(x.t || 'Main Tool ' + (i + 1)) + '">' +
      '<div class="potch" data-mr><button type="button" class="potfo" data-a="pohToolFold" data-id="' + c.id + '" data-k="' + i + '" aria-expanded="' + !fold + '" title="' + (fold ? '펼치기' : '접기 (요약 한 줄만)') + '" tabindex="-1">' + ICO_MTF + '</button>' +
      pohIn(c, i, 't', x.t, '장비명', 'pott', L('장비명'), 'pohToolSet', 'poht', live) + pohSel(c, i, 'p', x.p, pohProcOrd(c), 'Process', 'potp', L('Process'), 'pohToolSet', 'poht', live) +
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
  if (dc === 'pohChTSet') return pohChSplit(((pohTools(c)[k] || {}).chT || [])[parseInt(el.getAttribute('data-j'), 10)])[f] || '';
  if (dc === 'pohLotN') return String(Math.max(1, pohLots(c).length));
  if (dc === 'pohPoD') { var r = parseRdd(parseDateIn(c.pjPoD || '', now(), true) || ''); return r && !r.month ? pohWd(r.t) : c.pjPoD || ''; }
  return el.defaultValue;
}
function pohVert(el, d) {
  var card = el.closest('.potl'), f = el.getAttribute('data-f');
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

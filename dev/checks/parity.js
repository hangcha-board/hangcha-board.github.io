/* 원래 앱(승훈스 진행사항) 조작 ↔ 신규 수주 판 블록 종류별 대조표.
 *   node checks/parity.js [결과 폴더] [조작 이름 일부]
 * 조작마다 실제로 눌러 보고(마우스 · 키 · 손가락) 자료와 화면이 기대대로 바뀌는지 본다. 표의 칸 = ✓(됨) · ✗(안 됨) · —(해당 없음 + 이유).
 * test.js의 '대조표' 검사가 run()을 불러 ✗가 하나라도 있으면 실패시킨다. 예시 이름은 모두 지어낸 것 */
process.env.TZ = 'Asia/Seoul';
const H = require('../harness'), seed = require('../seed'), fs = require('fs'), path = require('path');
const NOW = '2026-12-14T14:50:00+09:00', T0 = new Date(NOW).getTime(), D = 864e5;
const ymd = (t) => { const x = new Date(t); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };

/* ── 예시 자료 ── */
function origDoc() {
  const d = seed('board', T0), by = (t) => d.items.find(x => x.text === t);
  const ren = (t, id) => { const x = by(t), old = x.id; x.id = id; d.items.forEach(y => { if (y.parent === old) y.parent = id; if (y.ref === old) y.ref = id; }); };
  ren('선적 일정표 초안', 'R1'); ren('이걸 토대로 고객에 보내주기?', 'R0'); ren('희망 도착일 회신', 'RW');
  d.items.push({ id: 'R2', u: 1, caseId: 'a1', stepId: '', text: '포워더 견적 비교', side: 'me', who: '', due: 0, day: 0, wk: '', after: '', c: T0 - D, m: T0 - D });
  d.items.push({ id: 'RW2', u: 1, caseId: 'a1', stepId: '', text: '도착지 주소 확인', side: 'wait', who: 'cu', due: 0, day: 0, wk: '', after: '', c: T0 - D + 5, m: T0 - D });
  return d;
}
function sjDoc() {
  const d = seed('sj', T0), by = (t) => d.items.find(x => x.text === t), C = (id) => d.cases.find(c => c.id === id);
  const ren = (t, id) => { const x = by(t), old = x.id; x.id = id; d.items.forEach(y => { if (y.parent === old) y.parent = id; if (y.ref === old) y.ref = id; }); return x; };
  ren('고객이 사양 변경 요청', 'H'); ren('변경 사양 정리해서 기술팀에 전달', 'L1'); ren('기술팀 검토 회신', 'L2a'); d.items.filter(x => x.text === '고객 도면 회신')[0].id = 'L2b';
  ren('수정 견적서 발송', 'L3'); ren('원가 다시 계산', 'S1'); ren('견적이 늦어지면 임시 가격 안내', 'F1');
  ren('샘플 발송 일정 확인', 'O1'); ren('통관 코드 확인', 'O2'); ren('작년 코드 찾기', 'O2s'); ren('포장 규격 문의 들어옴', 'HB');
  const add = (o) => d.items.push(Object.assign({ u: 1, caseId: 'a1', stepId: '', side: 'me', who: '', due: 0, day: 0, wk: '', after: '', c: T0 - D, m: T0 - D }, o));
  add({ id: 'M', parent: 'H', kind: 'ev', text: '고객이 도면을 다시 보냄', at: ymd(T0 - 3 * D) });
  add({ id: 'L4', parent: 'H', text: '수주 확정 회의 잡기' });
  add({ id: 'S2', parent: 'L3', text: '환율 확인' });
  add({ id: 'F2', parent: 'L3', kind: 'if', text: '그래도 늦으면 전화로 설명' });
  add({ id: 'O3', caseId: 'a1l0', text: '설치 일정 문의' }); add({ id: 'O9', text: '고객사 조직도 받기' });
  add({ id: 'H2', kind: 'ev', text: '고객이 납기 단축 문의', at: ymd(T0 - D) }); add({ id: 'H2a', parent: 'H2', text: '생산 일정 확인' });
  const so = (ids) => ids.forEach((id, k) => { d.items.find(x => x.id === id).sjo = k; });
  so(['L1', 'L2a', 'L2b', 'M', 'L3', 'L4']); so(['S1', 'S2', 'F1', 'F2']); so(['O9', 'H', 'H2']); so(['HB', 'O1', 'O3', 'O2']);
  C('a1').bgl[1].lv = 1;
  C('a1l0').story = '포장은 고객 규격\n통관은 현지 법인이 맡음\n설치는 2월 예정'; C('a1l0').bgl = [{ t: '포장은 고객 규격' }, { t: '통관은 현지 법인이 맡음' }, { t: '설치는 2월 예정' }];
  d.items.find(x => x.id === 'H').bgl.push({ t: '도면은 기술팀이 보관' });
  d.cases.push(Object.assign({}, C('a1'), { id: 'a2', name: '스크러버 교체 문의', order: 9, story: '', bgl: [] }));
  return d;
}

/* ── 블록 ── */
const LN = (id, name, o) => Object.assign({ key: 'i:' + id, id, name, kind: 'ln', sel: '.bd .ln[data-id="' + id + '"]' }, o);
const BG = (cid, i, name, o) => Object.assign({ key: 's:' + cid + ':' + i, cid, i, name, kind: 'bg', sel: '.bd .sjsr:has(textarea[data-fk="sjs-' + cid + '-' + i + '"])' }, o);
const ORIG = [
  LN('R1', '원래 앱 · 내 차례 줄', { col: 'me', sib: 'R0', nest: 'R0', colTo: '.crow[data-id="a1"] .cell.c-cu .qline', colWant: 'cu', next: ['itWait:cu', 'cu'] }),
  LN('RW', '원래 앱 · 회신 대기 줄', { col: 'cu', sib: 'RW2', sibPos: 0.9, nest: 'RW2', colTo: '.crow[data-id="a1"] .cell.c-me .qline', colWant: 'me', next: ['itToMe', 'me'] }),
];
const SJB = [
  LN('L3', '순서 줄(내 차례)', { col: 'me', role: 'seq', sib: 'L2a', sibPos: 0.1, nest: 'L4', colTo: '.sji[data-id="H"] .sjqc[data-xcol="cu"]', colRow: 1, colWant: 'cu', next: ['cu', 'cu'] }),
  LN('L2a', '순서 줄(회신 대기)', { col: 'in', role: 'seq', sib: 'L3', sibPos: 0.9, nest: 'L4', colTo: '.sji[data-id="H"] .sjqc[data-xcol="me"]', colRow: 1, colWant: 'me', next: ['me', 'me'] }),
  LN('O1', '이슈 없는 줄', { col: 'me', role: 'loose', sib: 'O3', sibPos: 0.9, nest: 'O3', colTo: '.sji.sjbase[data-case="a1l0"] .sjqc[data-xcol="cu"]', colWant: 'cu', next: ['in', 'in'] }),
  LN('S1', '하위 줄', { col: 'me', role: 'sub', sib: 'S2', sibPos: 0.9, nest: 'S2', colTo: '.sji[data-id="H"] .sjqc[data-xcol="cu"]', colRow: 1, colWant: 'cu', next: ['cu', 'cu'] }),
  LN('F1', '만약 줄', { col: 'me', role: 'if', sib: 'F2', sibPos: 0.9, nest: 'S1', colTo: '.sji[data-id="H"] .sjqc[data-xcol="cu"]', colRow: 1, colWant: 'cu', next: ['in', 'in'] }),
  LN('H', '◆ 이슈 머리', { col: 'h', role: 'head', sib: 'H2', sibSel: '.bd .sji[data-id="H2"]', sibPos: 0.8, next: ['cu', 'cu'] }),
  LN('M', '◆ 중간에 일어난 일', { col: 'h', role: 'mid', sib: 'L2a', sibPos: 0.1, next: ['me', 'me'] }),
  BG('a1', 2, '배경 줄(P/O)', { sibI: 4, nestI: 3, other: 'H' }),
  BG('a1l0', 0, '배경 줄(장비)', { sibI: 2, nestI: 1, other: 'HB' }),
  BG('H', 0, '배경 줄(이슈)', { sibI: 2, nestI: 1, other: 'a1' }),
  BG('a1', 1, '배경 하위 줄', { sibI: 3, nestI: 3, other: 'H', sub: 1 }),
];
const isBg = (B) => B.kind === 'bg', flat = (B) => B.role === 'head' || B.role === 'mid';

/* ── 도구 ── */
class NA extends Error {}
const na = (why) => { throw new NA(why); };
const ok = (c, msg) => { if (!c) throw new Error(msg); };
const itemOf = (d, id) => d.items.find(x => x.id === id);
const ownerOf = (d, cid) => d.cases.find(c => c.id === cid) || itemOf(d, cid);
const bgOf = (d, cid) => (ownerOf(d, cid).bgl || []).map(x => x.t);
const live = (d) => d.items.filter(x => !x.del).length;
const colOf = (x) => (x.side === 'done' ? x.prev : x.side) === 'wait' ? (x.who === 'in' ? 'in' : 'cu') : 'me';
async function reset(X) {
  const p = X.p;
  await p.evaluate(([P, doc, sj]) => { localStorage.setItem(P + 'doc:local', JSON.stringify(doc)); localStorage.removeItem(P + 'ui'); if (sj) localStorage.setItem('sj_sjui', JSON.stringify({ bgAll: true, pv: 1 })); }, [X.sj ? 'sj_' : 'hc_', X.doc0, X.sj]);
  await p.reload(); await p.waitForSelector('.bd'); await p.mouse.move(3, 3); await p.waitForTimeout(60);
}
const act = (p, sel) => p.evaluate((sel) => { const a = document.activeElement, b = document.querySelector(sel); return { tag: a ? a.tagName : '', cls: a ? String(a.className) : '', fk: a && a.getAttribute ? a.getAttribute('data-fk') || '' : '', v: a && a.value != null ? a.value : '', s: a ? a.selectionStart : -1, e: a ? a.selectionEnd : -1, inB: !!(a && b && b.contains(a) && a !== document.body) }; }, sel);
const curKey = (p) => p.evaluate(() => { const e = document.querySelector('.main .csel'); if (!e) return ''; if (e.classList.contains('sjsr')) { const t = e.querySelector('textarea'); return 's:' + t.dataset.id + ':' + t.dataset.i; } return 'i:' + e.dataset.id; });
const box = async (p, sel) => { const l = p.locator(sel).first(); await l.scrollIntoViewIfNeeded(); const b = await l.boundingBox(); ok(b, '화면에 없음: ' + sel); return b; };
const txSel = (B) => isBg(B) ? B.sel + ' textarea' : B.sel + ' .tx';
async function startEdit(X) {
  const p = X.p, B = X.B, b = await box(p, txSel(B));
  await p.mouse.click(b.x + Math.min(30, b.width / 2), b.y + Math.min(12, b.height / 2)); await p.waitForTimeout(90);
  const a = await act(p, B.sel); ok(a.tag === 'TEXTAREA' && a.inB, '글을 눌러도 쓰는 칸이 안 열림');
  return a;
}
async function toEnd(p) { await p.keyboard.press('Control+End'); }
async function selectB(X) {   // 고치다 Enter → 아래 칸, ↑ = 이 칸이 골라짐
  const p = X.p; await startEdit(X); await p.keyboard.press('Enter'); await p.waitForTimeout(120); await p.keyboard.press('ArrowUp'); await p.waitForTimeout(80);
  ok(await curKey(p) === X.B.key, 'Enter → ↑ 로 이 칸이 안 골라짐 (골라진 칸: ' + (await curKey(p) || '없음') + ')');
}
async function tailOn(p, sel) { const b = await box(p, sel); await p.mouse.move(b.x + b.width / 2, b.y + 14); await p.mouse.move(b.x + b.width - 17, b.y + 17); await p.waitForTimeout(40); }
async function rclick(X) { const b = await box(X.p, txSel(X.B)); await X.p.mouse.click(b.x + Math.min(40, b.width / 2), b.y + Math.min(12, b.height / 2), { button: 'right' }); await X.p.waitForTimeout(120); ok(await X.p.locator('.pop').count() === 1, '우클릭 메뉴가 안 뜸'); }
const text = (X, d) => isBg(X.B) ? bgOf(d, X.B.cid)[X.B.i] : itemOf(d, X.B.id).text;
const gone = (X, d) => isBg(X.B) ? bgOf(d, X.B.cid).indexOf(X.t0) < 0 : !!itemOf(d, X.B.id).del;
const marked = (p) => p.evaluate(() => { const ids = []; document.querySelectorAll('.bd .ln[data-id]').forEach(l => { if (l.closest('.delmark')) ids.push(l.dataset.id); }); const bg = []; document.querySelectorAll('.bd .sjsr.delmark textarea').forEach(t => bg.push(t.value)); return { ids: [...new Set(ids)].sort(), bg }; });
const dragState = (p) => p.evaluate(() => { const g = document.getElementById('dghost'), l = document.getElementById('dlabel'), src = document.querySelector('.dsrc'); const r = g ? g.getBoundingClientRect() : null;
  return { ghost: !!(r && r.width > 20 && r.height > 8), gx: r ? r.left : 0, gy: r ? r.top : 0, gOp: g ? +getComputedStyle(g).opacity : 1, sOp: src ? +getComputedStyle(src).opacity : 1, moved: [...document.querySelectorAll('.bd *')].filter(e => /translateY\(-?[1-9]/.test(e.style.transform || '') && !e.classList.contains('dsrc')).length, label: l && l.style.display !== 'none' ? l.textContent : '' }; });
async function mdrag(X, from, to) {   // 사람처럼: 누르고, 조금 움직이고, 천천히 가서, 놓기 전에 화면을 봄
  const p = X.p; await p.mouse.move(from.x, from.y); await p.mouse.down(); await p.mouse.move(from.x + 4, from.y + 6, { steps: 2 });
  await p.mouse.move(to.x, to.y, { steps: 12 }); await p.mouse.move(to.x + 1, to.y, { steps: 2 }); await p.waitForTimeout(60);
  const st = await dragState(p); st.near = Math.abs(st.gy - to.y) < 80;
  await p.mouse.up(); await p.waitForTimeout(250); return st;
}
const grabPt = async (X) => { const b = await box(X.p, txSel(X.B)); return { x: b.x + Math.min(24, b.width / 3), y: b.y + Math.min(12, b.height / 2) }; };
const lnBox = (p, id) => box(p, '.bd .ln[data-id="' + id + '"]');
const bgSel = (cid, i) => '.bd .sjsr:has(textarea[data-fk="sjs-' + cid + '-' + i + '"])';
const translucent = (st) => st.ghost && st.near && (st.gOp < 1 || st.sOp < 1);

/* ── 조작 (줄 · 칸) ── */
const OPS = [];
const op = (grp, name, fn, o) => OPS.push(Object.assign({ grp, name, fn }, o || {}));

op('쓰기', '글을 누르면 그 자리에서 고치기(누른 자리에 커서)', async (X) => { const a = await startEdit(X); ok(a.s === a.e, '글이 통째로 칠해짐'); });
op('쓰기', 'Enter = 저장하고 아래 칸으로', async (X) => {
  const p = X.p; await startEdit(X); await toEnd(p); await p.keyboard.type(' ㅋ'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  ok(/ ㅋ$/.test(text(X, await X.h.doc())), '저장 안 됨');
  const k = await curKey(p), a = await act(p, X.B.sel); ok(!a.inB, '아직 이 칸을 쓰는 중');
  ok((k && k !== X.B.key) || (a.tag === 'TEXTAREA' && /qline|sjq/.test(a.cls)), '아래 칸이 골라지지도, 입력줄로 가지도 않음');
});
op('쓰기', 'Shift+Enter · Alt+Enter = 칸 안 줄바꿈', async (X) => {
  const p = X.p; await startEdit(X); await toEnd(p); await p.keyboard.press('Shift+Enter'); await p.keyboard.type('둘째'); await p.keyboard.press('Alt+Enter'); await p.keyboard.type('셋째'); await p.waitForTimeout(60);
  const a = await act(p, X.B.sel); ok(a.inB && a.v.split('\n').length >= 3, '칸 안에서 줄이 안 바뀜');
  await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  ok(text(X, await X.h.doc()).split(/[\n\u2028]/).length >= 3, '줄바꿈이 저장 안 됨');
});
op('쓰기', '쓰다가 다른 곳을 누르면 저장', async (X) => {
  const p = X.p; await startEdit(X); await toEnd(p); await p.keyboard.type(' ㅍ'); const b = await box(p, '.main h1, .main .mh, .hd'); await p.mouse.click(b.x + 4, b.y + 4); await p.waitForTimeout(450);
  ok(/ ㅍ$/.test(text(X, await X.h.doc())), '저장 안 됨');
});
op('쓰기', '쓰다가 ↑ · ↓ = 저장하고 위 · 아래 칸', async (X) => {
  const p = X.p; await startEdit(X); await toEnd(p); await p.keyboard.type(' ㅌ'); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(150);
  ok(/ ㅌ$/.test(text(X, await X.h.doc())), '저장 안 됨'); const a = await act(p, X.B.sel), k = await curKey(p);
  ok(!a.inB && ((k && k !== X.B.key) || a.tag === 'TEXTAREA'), '아래 칸으로 안 감');
});
op('엑셀 칸', '↑ ↓ = 위 · 아래 칸', async (X) => {
  const p = X.p; await selectB(X); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(60);
  const k = await curKey(p), a = await act(p, X.B.sel); ok((k && k !== X.B.key) || a.tag === 'TEXTAREA', '↓ 로 안 움직임');
  await p.keyboard.press('ArrowUp'); await p.waitForTimeout(60); ok(await curKey(p) === X.B.key, '↑ 로 안 돌아옴');
});
op('엑셀 칸', '← → = 옆 칸', async (X) => {
  if (flat(X.B)) na('가로로 긴 칸이라 옆 칸이 없음');
  const p = X.p; let moved = 0;
  for (const key of ['ArrowLeft', 'ArrowRight']) { await reset(X); await selectB(X); await p.keyboard.press(key); await p.waitForTimeout(60); const k = await curKey(p), a = await act(p, X.B.sel); if ((k && k !== X.B.key) || (a.tag === 'TEXTAREA' && !a.inB)) moved++; }
  ok(moved >= 1, '← → 어느 쪽으로도 안 움직임');
});
op('엑셀 칸', 'F2 = 쓰기 시작(커서 글 끝)', async (X) => { const p = X.p; await selectB(X); await p.keyboard.press('F2'); await p.waitForTimeout(100); const a = await act(p, X.B.sel); ok(a.inB && a.tag === 'TEXTAREA', '쓰는 칸이 안 열림'); ok(a.s === a.v.length && a.e === a.v.length, '커서가 글 끝이 아님'); });
op('엑셀 칸', '글자를 치면 쓰기 시작', async (X) => { const p = X.p; await selectB(X); await p.keyboard.press('x'); await p.waitForTimeout(100); const a = await act(p, X.B.sel); ok(a.inB && a.tag === 'TEXTAREA', '쓰는 칸이 안 열림'); });
op('엑셀 칸', 'Delete = 지움, Ctrl+Z = 되돌림', async (X) => {
  const p = X.p; await selectB(X); await p.keyboard.press('Delete'); await p.waitForTimeout(150); ok(gone(X, await X.h.doc()), '안 지워짐');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(150); ok(!gone(X, await X.h.doc()), 'Ctrl+Z로 안 돌아옴');
});
op('엑셀 칸', 'Esc = 고르기 풂', async (X) => { const p = X.p; await selectB(X); await p.keyboard.press('Escape'); await p.waitForTimeout(60); ok(await curKey(p) === '', '골라진 채로 남음'); });
op('엑셀 칸', 'F2 = 마우스 올린 줄 바로 쓰기', async (X) => {
  const p = X.p, b = await box(p, txSel(X.B)); await p.mouse.move(b.x + 20, b.y + 10); await p.waitForTimeout(40); await p.keyboard.press('F2'); await p.waitForTimeout(120);
  const a = await act(p, X.B.sel); ok(a.inB && a.tag === 'TEXTAREA', '쓰는 칸이 안 열림 (열린 칸: ' + (a.fk || a.cls || '없음') + ')'); ok(a.s === a.v.length, '커서가 글 끝이 아님');
});
op('체크', '체크해도 줄은 그 자리, 칸을 만들거나 없애지 않음', async (X) => {
  if (isBg(X.B)) na('배경은 할 일이 아니라 체크 칸이 없음'); if (flat(X.B)) na('일어난 일(사실)은 체크 칸이 없음');
  const p = X.p, d0 = await X.h.doc(), n0 = live(d0), b0 = await box(p, X.B.sel);
  await p.locator(X.B.sel + ' > input[type=checkbox]').click(); await p.waitForTimeout(200);
  let d = await X.h.doc(); ok(itemOf(d, X.B.id).side === 'done', '체크 안 됨'); ok(live(d) === n0, '줄 수가 바뀜');
  ok(await p.locator(X.B.sel).count() === 1, '줄이 사라짐'); const b1 = await box(p, X.B.sel); ok(Math.abs(b1.x - b0.x) < 3, '다른 칸으로 감');
  await p.locator(X.B.sel + ' > input[type=checkbox]').click(); await p.waitForTimeout(200); d = await X.h.doc(); ok(itemOf(d, X.B.id).side !== 'done' && live(d) === n0, '체크 풀기');
});
op('줄 단추(⋯)', '담당자 · 방식', async (X) => {
  if (isBg(X.B)) na('배경은 할 일이 아니라 담당자 · 방식이 없음'); if (flat(X.B)) na('일어난 일(사실)은 담당자 · 방식이 없음');
  const p = X.p; await tailOn(p, X.B.sel); ok(await p.locator(X.B.sel + ' .tail [data-a="pPick"]').isVisible(), '담당자 단추 없음'); ok(await p.locator(X.B.sel + ' .tail [data-a="howPick"]').isVisible(), '방식 단추 없음');
  await p.locator(X.B.sel + ' .tail [data-a="howPick"]').click(); await p.waitForTimeout(100); await p.locator('.hbox [data-a="howSet"]').first().click(); await p.waitForTimeout(120);
  ok(itemOf(await X.h.doc(), X.B.id).how, '방식이 안 붙음');
});
op('줄 단추(⋯)', '+ 하위 항목 추가', async (X) => {
  const p = X.p, B = X.B; if (flat(B)) na('이슈 머리 밑은 순서 층(다음 칸 잇기로 만듦)');
  if (isBg(B)) { const b = await box(p, B.sel); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.waitForTimeout(40); const btn = p.locator(B.sel + ' [data-a="sjsSub"]'); ok(await btn.count() === 1 && await btn.isVisible(), '줄에 올려도 하위 항목 단추가 없음'); await btn.click(); }
  else { await tailOn(p, B.sel); await p.locator(B.sel + ' .tail [data-a="addSub"]').click(); }
  await p.waitForTimeout(120); await p.keyboard.type('하위 ㄱ'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  const d = await X.h.doc();
  if (isBg(B)) { const L = ownerOf(d, B.cid).bgl, k = L.findIndex(x => x.t === '하위 ㄱ'); ok(k > B.i && (L[k].lv || 0) === (L[B.i].lv || 0) + 1, '하위로 안 들어감'); }
  else { const n = d.items.find(x => x.text === '하위 ㄱ' && !x.del); ok(n && n.parent === B.id, '하위로 안 들어감'); }
});
op('줄 단추(⋯)', '다음 칸 잇기(← 내부 · 내 차례 · 고객 →): 화살표로 이은 새 칸, 앞 줄 체크 안 함', (X) => nextOp(X, 'tail'));
op('줄 단추(⋯)', '빨간 ✕: 올리면 지워질 범위에 빨간 테, 누르면 그것만, Ctrl+Z', async (X) => {
  const p = X.p, B = X.B, d0 = await X.h.doc();
  let x;
  if (isBg(B)) { const b = await box(p, B.sel); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); x = p.locator(B.sel + ' [data-a="sjsDel"]'); }
  else if (B.role === 'head') { const b = await box(p, B.sel); await p.mouse.move(b.x + 30, b.y + 10); x = p.locator('.sji[data-id="' + B.id + '"] > .sjih [data-a="sjIssueDel"]'); }
  else { await tailOn(p, B.sel); x = p.locator(B.sel + ' .tail [data-a="itDelete"]'); }
  ok(await x.count() === 1 && await x.isVisible(), '✕가 안 보임'); await x.hover(); await p.waitForTimeout(60);
  const m = await marked(p); await x.click(); await p.waitForTimeout(200); const d1 = await X.h.doc();
  if (isBg(B)) { ok(m.bg.length === 1 && m.bg[0].replace(/\n/g, '\u2028') === X.t0, '빨간 테가 그 줄 하나가 아님'); ok(bgOf(d1, B.cid).length === bgOf(d0, B.cid).length - 1 && gone(X, d1), '그 줄 하나만 지워지지 않음'); }
  else {
    const del = d1.items.filter(x2 => x2.del && !itemOf(d0, x2.id).del).map(x2 => x2.id).sort(); ok(del.indexOf(B.id) >= 0, '안 지워짐');
    const vis = del.filter(id => m.ids.indexOf(id) >= 0); ok(m.ids.join() === vis.join() && m.ids.length > 0, '빨간 테(' + m.ids.join(',') + ') ≠ 지워진 것(' + del.join(',') + ')');
    ok(del.every(id => m.ids.indexOf(id) >= 0 || !X.vis0[id]), '테 없이 지워진 줄이 있음: ' + del.filter(id => m.ids.indexOf(id) < 0).join(','));
  }
  await p.keyboard.press('Control+z'); await p.waitForTimeout(150); ok(!gone(X, await X.h.doc()), 'Ctrl+Z로 안 돌아옴');
});
op('우클릭 메뉴', '메뉴가 뜬 동안 대상에 테', async (X) => { await rclick(X); ok(await X.p.evaluate((sel) => { const b = document.querySelector(sel); return !!(b && (b.classList.contains('ctxmark') || b.closest('.ctxmark'))); }, X.B.sel), '대상 테 없음'); });
op('우클릭 메뉴', '급한 정도 빨강 · 노랑 · 초록 · 없음', async (X) => {
  const p = X.p, B = X.B; await rclick(X); ok(await p.locator('.pop [data-a="urgSet"]').count() === 4, '색 단추 넷이 아님');
  await p.locator('.pop [data-a="urgSet"][data-v="y"]').click(); await p.waitForTimeout(150); const d = await X.h.doc();
  ok((isBg(B) ? ownerOf(d, B.cid).bgl[B.i].urg : itemOf(d, B.id).urg) === 'y', '저장 안 됨');
  ok(await p.evaluate((sel) => { const b = document.querySelector(sel); return !!(b && (b.classList.contains('u-y') || b.closest('.u-y'))); }, B.sel), '색이 안 보임');
});
op('우클릭 메뉴', '하위 항목 추가(칸 고르기 ← 내부 · 내 차례 · 고객 →)', async (X) => {
  const p = X.p, B = X.B; if (flat(B)) na('이슈 머리 밑은 순서 층(다음 칸 잇기로 만듦)');
  await rclick(X);
  if (isBg(B)) { await p.locator('.pop [data-a="sjsSub"]').click(); }
  else { ok((await p.$$eval('.pop [data-a="addSub"]', a => a.map(e => e.getAttribute('data-col')))).join() === 'in,me,cu', '칸 고르는 단추 셋(내부 · 내 차례 · 고객)이 아님'); await p.locator('.pop [data-a="addSub"][data-col="cu"]').click(); }
  await p.waitForTimeout(120); await p.keyboard.type('하위 ㄴ'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  const d = await X.h.doc();
  if (isBg(B)) { const L = ownerOf(d, B.cid).bgl, k = L.findIndex(x => x.t === '하위 ㄴ'); ok(k > B.i && (L[k].lv || 0) === (L[B.i].lv || 0) + 1, '하위로 안 들어감'); }
  else { const n = d.items.find(x => x.text === '하위 ㄴ' && !x.del); ok(n && n.parent === B.id, '하위로 안 들어감'); ok(colOf(n) === 'cu', '고른 칸(고객)이 아님: ' + colOf(n)); ok(await p.locator('.bd .ln[data-id="' + n.id + '"]').count() === 1, '화면에 안 보임'); }
});
op('우클릭 메뉴', '다음 칸 잇기(회신 대기로 넘기기 · 내 차례로 잇기)', (X) => nextOp(X, 'menu'));
op('우클릭 메뉴', '끝(끝난 것으로 치우기) · 올리면 치워질 범위 테', async (X) => {
  const p = X.p, B = X.B; if (isBg(B)) na('배경은 끝이 없음(지우기만)');
  await rclick(X); const b = p.locator('.pop [data-a="itEnd"]'); ok(await b.count() === 1, '끝 단추 없음'); await b.hover(); await p.waitForTimeout(60);
  const m = await marked(p); ok(m.ids.indexOf(B.id) >= 0, '치워질 범위 테 없음'); await b.click(); await p.waitForTimeout(150); ok(itemOf(await X.h.doc(), B.id).ended, '끝 안 됨');
});
op('우클릭 메뉴', '삭제', async (X) => { const p = X.p; await rclick(X); await p.locator('.pop .pdel').click(); await p.waitForTimeout(150); ok(gone(X, await X.h.doc()), '안 지워짐'); await p.keyboard.press('Control+z'); await p.waitForTimeout(120); ok(!gone(X, await X.h.doc()), 'Ctrl+Z'); });
op('끌기', '반투명하게 따라오고 다른 블록이 밀려남 → 순서 바뀜', async (X) => {
  const p = X.p, B = X.B, from = await grabPt(X); let st, d;
  if (isBg(B)) {
    const t = await box(p, bgSel(B.cid, B.sibI)); st = await mdrag(X, from, { x: t.x + 60, y: t.y + t.height * 0.9 }); d = await X.h.doc();
    const L = bgOf(d, B.cid); ok(L.indexOf(X.t0) > L.indexOf(X.bg0[B.sibI]), '순서 안 바뀜');
  } else {
    const t = B.sibSel ? await box(p, B.sibSel) : await lnBox(p, B.sib), fr = B.sibPos != null ? B.sibPos : 0.1; st = await mdrag(X, from, { x: t.x + Math.min(60, t.width / 2), y: t.y + t.height * fr }); d = await X.h.doc();
    const ord = X.order(d, B.id, B.sib); ok(fr < 0.5 ? ord < 0 : ord > 0, '순서 안 바뀜');
  }
  ok(st.ghost, '따라오는 블록이 없음'); ok(translucent(st), '반투명이 아님'); ok(st.moved > 0, '다른 블록이 안 밀려남(선만 뜸: ' + (st.label || '표시 없음') + ')');
});
op('끌기', '다른 줄 한가운데 = 하위로', async (X) => {
  const p = X.p, B = X.B; if (flat(B)) na('이슈 · 일어난 일은 다른 줄 밑으로 들어가지 않음');
  const from = await grabPt(X); let st, d;
  if (isBg(B)) { const t = await box(p, bgSel(B.cid, B.nestI)); st = await mdrag(X, from, { x: t.x + 60, y: t.y + t.height * 0.5 }); d = await X.h.doc(); const L = ownerOf(d, B.cid).bgl, k = L.findIndex(x => x.t === X.t0), pk = L.findIndex(x => x.t === X.bg0[B.nestI]); ok(k === pk + 1 && (L[k].lv || 0) === (L[pk].lv || 0) + 1, '하위로 안 들어감'); }
  else { const t = await lnBox(p, B.nest); st = await mdrag(X, from, { x: t.x + Math.min(60, t.width / 2), y: t.y + t.height * 0.5 }); d = await X.h.doc(); ok(itemOf(d, B.id).parent === B.nest, '하위로 안 들어감'); }
  ok(/하위/.test(st.label), '놓기 전에 "하위로" 표시가 없음');
});
op('끌기', '다른 칸으로(누구 차례 · 다른 배경)', async (X) => {
  const p = X.p, B = X.B; if (flat(B)) na('가로로 긴 칸이라 칸이 없음');
  const from = await grabPt(X);
  if (isBg(B)) { const t = await box(p, '.bd .sjst:has(textarea[data-fk="sjs-' + B.other + '-n"])'); await mdrag(X, from, { x: t.x + 60, y: t.y + t.height - 14 }); const d = await X.h.doc(); ok(bgOf(d, B.other).indexOf(X.t0) >= 0 && bgOf(d, B.cid).indexOf(X.t0) < 0, '다른 배경 칸으로 안 감'); return; }
  const t = await box(p, B.colTo), me = await lnBox(p, B.id);
  await mdrag(X, from, { x: t.x + t.width / 2, y: B.colRow ? me.y + me.height / 2 : t.y + Math.min(20, t.height / 2) });
  ok(colOf(itemOf(await X.h.doc(), B.id)) === B.colWant, '칸이 안 바뀜');
});
op('모양', '마우스를 올려도 크기 · 자리가 안 바뀜', async (X) => {
  const p = X.p, r = () => p.evaluate((sel) => { const b = document.querySelector(sel), n = b.closest('.lu,.sjsr,.sjih,.sjevr') || b; const a = b.getBoundingClientRect(), c = (n.nextElementSibling || n.parentElement).getBoundingClientRect(); return [a.left, a.top, a.width, a.height, c.top].map(Math.round).join(); }, X.B.sel);
  await box(p, X.B.sel); await p.mouse.move(3, 3); await p.waitForTimeout(60); const a = await r(), b = await box(p, X.B.sel); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.waitForTimeout(120); ok(await r() === a, '올리면 움직임: ' + a + ' → ' + await r());
});
op('폰', '길게 누르면 메뉴', async (X) => { const r = await touch(X, null); ok(r.menu === 1, '메뉴가 안 뜸'); }, { phone: 1 });
op('폰', '길게 누른 뒤 움직이면 끌기(반투명 · 순서 바뀜)', async (X) => {
  const B = X.B, r = await touch(X, isBg(B) ? { sel: bgSel(B.cid, B.sibI), f: 0.9 } : { sel: B.sibSel || '.bd .ln[data-id="' + B.sib + '"]', f: B.sibPos != null ? B.sibPos : 0.1 }), d = await X.h.doc();
  ok(r.menu === 1, '길게 눌러도 메뉴가 안 뜸'); ok(r.st.ghost, '따라오는 블록이 없음');
  if (isBg(B)) { const L = bgOf(d, B.cid); ok(L.indexOf(X.t0) > L.indexOf(X.bg0[B.sibI]), '순서 안 바뀜'); }
  else { const ord = X.order(d, B.id, B.sib), fr = B.sibPos != null ? B.sibPos : 0.1; ok(fr < 0.5 ? ord < 0 : ord > 0, '순서 안 바뀜'); }
}, { phone: 1 });

/* 다음 칸 잇기: 줄 단추 · 우클릭 메뉴 둘 다 같은 결과 */
async function nextOp(X, via) {
  const p = X.p, B = X.B, n0 = live(await X.h.doc()), want = B.next[1];
  if (via === 'tail') {
    if (isBg(B)) { const b = await box(p, B.sel); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.waitForTimeout(40); }
    else if (B.role === 'head') { const b = await box(p, B.sel); await p.mouse.move(b.x + 30, b.y + 10); await tailOn(p, B.sel); }
    else await tailOn(p, B.sel);
    const q = X.sj ? B.sel + ' [data-a="' + (isBg(B) ? 'sjsNext' : 'sjNext') + '"][data-v="' + B.next[0] + '"]' : B.sel + ' .tail [data-a="' + B.next[0].split(':')[0] + '"]' + (B.next[0].indexOf(':') > 0 ? '[data-who="' + B.next[0].split(':')[1] + '"]' : '');
    const btn = p.locator(q); ok(await btn.count() === 1 && await btn.isVisible(), '줄에 올려도 다음 칸 단추가 없음'); await btn.click();
  } else {
    await rclick(X);
    const q = X.sj ? '.pop [data-a="' + (isBg(B) ? 'sjsNext' : 'sjNext') + '"][data-v="' + B.next[0] + '"]' : '.pop [data-a="' + B.next[0].split(':')[0] + '"]' + (B.next[0].indexOf(':') > 0 ? '[data-who="' + B.next[0].split(':')[1] + '"]' : '');
    if (X.sj) ok((await p.$$eval('.pop [data-a="' + (isBg(B) ? 'sjsNext' : 'sjNext') + '"]', a => a.map(e => e.textContent.trim()))).join('|') === '← 내부|내 차례|고객 →', '칸 순서(← 내부 · 내 차례 · 고객 →) 단추 셋이 아님');
    const btn = p.locator(q); ok(await btn.count() === 1, '메뉴에 다음 칸 단추가 없음'); await btn.click();
  }
  await p.waitForTimeout(150); const a = await act(p, 'body'); ok(a.tag === 'TEXTAREA' && /tedit/.test(a.cls), '새 칸이 바로 쓰는 상태가 아님');
  await p.keyboard.type('다음 ㄷ'); await p.keyboard.press('Enter'); await p.waitForTimeout(180);
  const d = await X.h.doc(), n = d.items.find(x => x.text === '다음 ㄷ' && !x.del); ok(n && live(d) === n0 + 1, '새 줄이 안 생김'); ok(colOf(n) === want, '고른 칸이 아님: ' + colOf(n));
  if (!isBg(B)) { const me = itemOf(d, B.id); ok(me.side === X.side0, '앞 줄이 저절로 체크되거나 옮겨짐'); }
  ok(n.ref && (isBg(B) ? /^bg:/.test(n.ref) : n.ref === B.id), '앞 블록에 안 이어짐');
  const arrows = await p.evaluate(() => document.querySelectorAll('svg.sjar path, svg.links path, .links path, svg.lk path').length);
  if (!(flat(B))) ok(arrows > 0, '화살표가 안 보임');
}
/* 폰: 길게 누르기(+ 움직이면 끌기). to = null이면 누르고 떼기만 */
async function touch(X, to) {
  const p = X.p, cdp = X.cdp, B = X.B, T = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  await p.evaluate((sel) => { const l = document.querySelector(sel); if (l) window.scrollBy(0, l.getBoundingClientRect().top - 260); }, B.sel); await p.waitForTimeout(150);
  const rect = (sel) => p.evaluate((sel) => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); let dy = 0; for (let q = e; q; q = q.parentElement) { const m = /translateY\(([-\d.]+)px\)/.exec(q.style.transform || ''); if (m) dy += +m[1]; } return { x: r.left, y: r.top - dy, w: r.width, h: r.height }; }, sel);
  const a = await rect(txSel(B)); ok(a, '화면에 없음'); const x0 = a.x + Math.min(24, a.w / 3), y0 = a.y + Math.min(12, a.h / 2);
  await T('touchStart', x0, y0); await p.waitForTimeout(700); const menu = await p.locator('.pop').count();
  if (!to) { await T('touchEnd'); await p.waitForTimeout(300); return { menu }; }
  let b = await rect(to.sel); ok(b, '놓을 자리가 화면에 없음'); let tx = Math.min(360, b.x + Math.min(120, b.w / 2)), ty = Math.max(8, Math.min(770, b.y + b.h * to.f));
  for (let i = 1; i <= 10; i++) { await T('touchMove', x0 + (tx - x0) * i / 10, y0 + (ty - y0) * i / 10); await p.waitForTimeout(25); }
  for (let k = 0; k < 60; k++) { b = await rect(to.sel); const ny = b.y + b.h * to.f; if (Math.abs(ny - ty) < 2) break; ty = Math.max(8, Math.min(770, ny)); await T('touchMove', tx, ty); await p.waitForTimeout(40); }
  const st = await dragState(p); await T('touchEnd'); await p.waitForTimeout(320); return { menu, st };
}

/* ── 카드 · 목록 ── */
const COPS = [];
const cop = (name, fn) => COPS.push({ name, fn });
const caseOf = (d, id) => d.cases.find(c => c.id === id);
cop('이름을 누르면 그 자리에서 고치기 · Enter 저장', async (X) => {
  const p = X.p, C = X.C; if (C.co) na('업체 이름은 왼쪽 목록에서 고침(F2 · 두 번 누르기)');
  const nm = p.locator(C.sel + ' .nm').first(); await nm.scrollIntoViewIfNeeded(); await nm.click(); await p.waitForTimeout(120);
  const a = await act(p, C.sel); ok(a.tag === 'TEXTAREA' && /cedit/.test(a.cls), '이름 칸이 안 열림'); await toEnd(p); await p.keyboard.type('ㅈ'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  ok(/ㅈ$/.test(caseOf(await X.h.doc(), C.id).name), '저장 안 됨');
});
cop('빨간 ✕: 올리면 지워질 범위 테 → 지움 → "삭제한 것"에서 되살리기', async (X) => {
  const p = X.p, C = X.C, hd = p.locator(C.hover).first(); await hd.scrollIntoViewIfNeeded(); await hd.hover(); await p.waitForTimeout(60);
  const x = p.locator(C.sel + ' [data-a="' + (C.co ? 'coDelQuick' : 'caseDelQuick') + '"][data-id="' + C.id + '"]').first(); ok(await x.count() === 1 && await x.isVisible(), '✕가 안 보임');
  await x.hover(); await p.waitForTimeout(60); ok(await p.locator('.delmark').count() > 0, '빨간 테 없음');
  const mk = await p.evaluate((sel) => { const b = document.querySelector(sel); return !!(b && (b.classList.contains('delmark') || b.closest('.delmark') || b.querySelector('.delmark'))); }, C.sel); ok(mk, '빨간 테가 이 블록이 아님');
  await x.click(); await p.waitForTimeout(200); let d = await X.h.doc(); ok((C.co ? d.companies.find(c => c.id === C.id) : caseOf(d, C.id)).del, '안 지워짐');
  ok(await p.locator('.rail [data-a="trashToggle"]').count() === 1, '"삭제한 것"이 안 생김'); if (!await p.locator('.rail [data-a="trashRestore"]').count()) await p.locator('.rail [data-a="trashToggle"]').click();
  await p.locator('.rail [data-a="trashRestore"]').first().click(); await p.waitForTimeout(200); d = await X.h.doc(); ok(!(C.co ? d.companies.find(c => c.id === C.id) : caseOf(d, C.id)).del, '되살리기 안 됨');
});
cop('급한 점: 누를 때마다 빨강 → 노랑 → 초록 → 없음', async (X) => {
  const p = X.p, C = X.C, hd = p.locator(C.hover).first(); await hd.scrollIntoViewIfNeeded(); await hd.hover(); const seq = [];
  for (let i = 0; i < 4; i++) { await p.locator(C.sel + ' [data-a="urgCycle"][data-id="' + C.id + '"]').first().click(); await p.waitForTimeout(120); const d = await X.h.doc(); seq.push((C.co ? d.companies.find(c => c.id === C.id) : caseOf(d, C.id)).urg || '-'); }
  ok(seq.join('') === C.urgSeq, '순서가 다름: ' + seq.join(' → '));
});
cop('우클릭 메뉴: 급한 정도 · 삭제(Ctrl+Z)', async (X) => {
  const p = X.p, C = X.C, hd = p.locator(C.hover).first(); await hd.scrollIntoViewIfNeeded(); const b = await hd.boundingBox(); await p.mouse.click(b.x + C.rx, b.y + b.height / 2, { button: 'right' }); await p.waitForTimeout(120);
  ok(await p.locator('.pop.blkpop [data-a="urgSet"]').count() === 4, '급한 정도 단추 없음'); await p.locator('.pop.blkpop .pdel').click(); await p.waitForTimeout(150);
  let d = await X.h.doc(); ok((C.co ? d.companies.find(c => c.id === C.id) : caseOf(d, C.id)).del, '안 지워짐'); await p.keyboard.press('Control+z'); await p.waitForTimeout(150); d = await X.h.doc(); ok(!(C.co ? d.companies.find(c => c.id === C.id) : caseOf(d, C.id)).del, 'Ctrl+Z');
});
cop('끌기: 반투명하게 따라오고 다른 카드가 밀려남 → 순서 바뀜', async (X) => {
  const p = X.p, C = X.C; if (C.co) na('업체 순서는 왼쪽 목록에서 끌어 바꿈(아래 줄)');
  const hd = p.locator(C.hover).first(); await hd.scrollIntoViewIfNeeded(); const a = await hd.boundingBox(), t = await p.locator(C.sibSel).first().boundingBox();
  const st = await mdrag(X, { x: a.x + C.gx, y: a.y + Math.min(C.gy || 10, a.height / 2) }, { x: a.x + C.gx, y: t.y + t.height * 0.75 });
  ok(st.ghost, '따라오는 블록이 없음'); ok(st.gOp < 1 || st.sOp < 1, '반투명이 아님'); ok(st.moved > 0, '다른 카드가 안 밀려남');
  const d = await X.h.doc(); ok(caseOf(d, C.id).order > caseOf(d, C.sib).order, '순서 안 바뀜');
});
cop('접기 · 펼치기', async (X) => {
  const p = X.p, C = X.C, q = C.co ? '[data-a="coFold"][data-id="' + C.id + '"]' : C.sel + ' [data-a="fold"][data-id="' + C.id + '"]'; if (!await p.locator(q).count()) na('접을 것이 없는 카드(항차가 없는 PO · 항차)');
  const n0 = await p.locator('.bd .ln[data-id], .bd .sjsr').count(); await p.locator(q).first().click(); await p.waitForTimeout(200); const n1 = await p.locator('.bd .ln[data-id], .bd .sjsr').count(); ok(n1 < n0, '안 접힘');
  await p.locator(C.co ? q : '.crow[data-id="' + C.id + '"] [data-a="fold"]').first().click(); await p.waitForTimeout(200); ok(await p.locator('.bd .ln[data-id], .bd .sjsr').count() === n0, '안 펼쳐짐');
});
cop('왼쪽 목록: 방향키 이동 · F2 이름 고치기 · Delete 삭제(Ctrl+Z)', async (X) => {
  const p = X.p, C = X.C; const open = p.locator('.rail [data-a="railFold"]'); for (let i = 0; i < await open.count(); i++) { if (await open.nth(i).getAttribute('aria-expanded') === 'false') await open.nth(i).click(); }
  await p.waitForTimeout(100); const row = p.locator('.rail .ri[data-id="' + C.id + '"]').first(); ok(await row.count() === 1, '목록에 없음'); await row.click(); await p.waitForTimeout(150);
  await p.keyboard.press('ArrowDown'); await p.waitForTimeout(80); await p.keyboard.press('ArrowUp'); await p.waitForTimeout(80);
  await p.keyboard.press('F2'); await p.waitForTimeout(120); const a = await act(p, '.rail'); ok(a.inB && /rin/.test(a.cls), 'F2로 이름 칸이 안 열림'); await p.keyboard.press('Escape'); await p.waitForTimeout(120);
  await p.keyboard.press('Delete'); await p.waitForTimeout(200); let d = await X.h.doc(); ok((C.co ? d.companies.find(c => c.id === C.id) : caseOf(d, C.id)).del, 'Delete로 안 지워짐');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(150); d = await X.h.doc(); ok(!(C.co ? d.companies.find(c => c.id === C.id) : caseOf(d, C.id)).del, 'Ctrl+Z');
});
cop('왼쪽 목록: 끌어서 순서 바꾸기(밀려남)', async (X) => {
  const p = X.p, C = X.C; const open = p.locator('.rail [data-a="railFold"]'); for (let i = 0; i < await open.count(); i++) { if (await open.nth(i).getAttribute('aria-expanded') === 'false') await open.nth(i).click(); }
  await p.waitForTimeout(100); const a = await p.locator('.rail .ri[data-id="' + C.id + '"]').first().boundingBox(), t = await p.locator('.rail .ri[data-id="' + C.sib + '"]').first().boundingBox(); ok(a && t, '목록에 없음');
  await p.mouse.move(a.x + 60, a.y + a.height / 2); await p.mouse.down(); await p.mouse.move(a.x + 62, a.y + a.height / 2 + 6, { steps: 2 }); await p.mouse.move(t.x + 60, t.y + t.height * 0.8, { steps: 10 }); await p.waitForTimeout(60);
  const moved = await p.evaluate(() => [...document.querySelectorAll('.rail *')].filter(e => /translateY\(-?[1-9]/.test(e.style.transform || '')).length + document.querySelectorAll('.rail .rdsrc, .rail .dsrc, #rghost, .rghost').length);
  await p.mouse.up(); await p.waitForTimeout(250); const d = await X.h.doc(), o = (id) => (C.co ? d.companies.find(c => c.id === id) : caseOf(d, id)).order;
  ok(o(C.id) > o(C.sib), '순서 안 바뀜'); ok(moved > 0, '끄는 동안 밀려나는 표시가 없음');
});
const CARDS_ORIG = [
  { name: '원래 앱 · 업체', co: 1, id: 'cc', sib: 'ca', sel: '.cog[data-co="cc"]', hover: '.cohr[data-id="cc"]', rx: 60, urgSeq: 'ryg-' },
  { name: '원래 앱 · PO', id: 'c0', sib: 'c1', sel: '.crow[data-id="c0"]', hover: '.crow[data-id="c0"] > .cs', sibSel: '.crow[data-id="c1"]', gx: 300, gy: 12, rx: 300, urgSeq: 'ryg-' },
  { name: '원래 앱 · 항차', id: 'a1l0', sib: 'a1l1', sel: '.crow[data-id="a1l0"]', hover: '.crow[data-id="a1l0"] > .cs', sibSel: '.crow[data-id="a1l1"]', gx: 300, gy: 12, rx: 300, urgSeq: 'ryg-' },
];
const CARDS_SJ = [
  { name: '업체', co: 1, id: 'ca', sib: 'cb', sel: '.cog[data-co="ca"]', hover: '.cohr[data-id="ca"]', rx: 60, urgSeq: 'ryg-' },
  { name: 'P/O 띠(건)', id: 'a1', sib: 'a2', sel: '.crow[data-id="a1"]', hover: '.crow[data-id="a1"] > .sjhd', sibSel: '.crow[data-id="a2"]', gx: 700, gy: 12, rx: 700, urgSeq: 'ryg-' },
  { name: '장비 카드(항차)', id: 'a1l0', sib: 'a1l1', sel: '.crow[data-id="a1l0"]', hover: '.crow[data-id="a1l0"] > .sjhd', sibSel: '.crow[data-id="a1l1"]', gx: 500, gy: 12, rx: 500, urgSeq: 'ryg-' },
];

/* ── 돌리기 ── */
async function run(o) {
  o = o || {}; const only = o.only || '', R = { ops: [], cards: [], fails: [] };
  const mk = async (sj, phone) => {
    const doc0 = sj ? sjDoc() : origDoc();
    const h = await H.open({ doc: doc0, now: NOW, suju: sj, viewport: phone ? { width: 390, height: 800 } : { width: 1920, height: 1080 }, touch: !!phone });
    const X = { h, p: h.page, sj, doc0, phone }; if (phone) X.cdp = await h.ctx.newCDPSession(h.page);
    X.order = (d, a, b) => {   // a가 b보다 앞이면 음수
      if (!sj) { const A = itemOf(d, a), B2 = itemOf(d, b); return (A.ord != null ? A.ord : 1e6 + A.c) - (B2.ord != null ? B2.ord : 1e6 + B2.c); }
      const A = itemOf(d, a), B2 = itemOf(d, b); if ((A.parent || '') !== (B2.parent || '')) return A.parent === b ? 1 : 0; return (A.sjo != null ? A.sjo : 1e6) - (B2.sjo != null ? B2.sjo : 1e6);
    };
    return X;
  };
  const cell = async (X, B, O) => {
    X.B = B; await reset(X); const d = await X.h.doc();
    X.t0 = isBg(B) ? bgOf(d, B.cid)[B.i] : itemOf(d, B.id).text; X.bg0 = isBg(B) ? bgOf(d, B.cid) : null; X.side0 = isBg(B) ? '' : itemOf(d, B.id).side;
    X.vis0 = await X.p.evaluate(() => { const o2 = {}; document.querySelectorAll('.bd .ln[data-id]').forEach(l => { o2[l.dataset.id] = 1; }); return o2; });
    const e0 = X.h.errors.length;
    try { await O.fn(X); if (X.h.errors.length > e0) throw new Error('콘솔 오류: ' + X.h.errors.slice(e0).join(' / ').slice(0, 160)); return { v: '✓' }; }
    catch (e) { if (e instanceof NA) return { v: '—', why: e.message }; if (process.env.PAR_SHOT) await X.p.screenshot({ path: path.join(process.env.PAR_SHOT, (X.sj ? 'sj-' : 'or-') + B.key.replace(/:/g, '_') + '-' + OPS.indexOf(O) + '.png') }).catch(() => {}); return { v: '✗', why: String(e.message || e).split('\n')[0].slice(0, 200) }; }
    finally { try { await X.p.mouse.up(); if (X.cdp) await X.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); } catch (x) {} }
  };
  const S = { od: await mk(false), sd: await mk(true), op: await mk(false, true), sp: await mk(true, true) };
  try {
    for (const O of OPS) {
      if (only && O.name.indexOf(only) < 0 && O.grp.indexOf(only) < 0) continue;
      const row = { grp: O.grp, name: O.name, cells: [] };
      const bf = (B) => !o.block || B.name.indexOf(o.block) >= 0;
      for (const B of ORIG.filter(bf)) row.cells.push(Object.assign({ b: B.name, ref: 1 }, await cell(O.phone ? S.op : S.od, B, O)));
      for (const B of SJB.filter(bf)) row.cells.push(Object.assign({ b: B.name }, await cell(O.phone ? S.sp : S.sd, B, O)));
      R.ops.push(row); if (o.log) console.log(row.cells.map(c => c.v).join(' '), O.grp, '·', O.name);
    }
    for (const O of COPS) {
      if (only && O.name.indexOf(only) < 0 && '카드'.indexOf(only) < 0) continue;
      const row = { name: O.name, cells: [] };
      for (const [X, L] of [[S.od, CARDS_ORIG], [S.sd, CARDS_SJ]]) for (const C of L) {
        X.C = C; X.B = { sel: C.sel }; await reset(X); const e0 = X.h.errors.length; let r;
        try { await O.fn(X); if (X.h.errors.length > e0) throw new Error('콘솔 오류: ' + X.h.errors.slice(e0).join(' / ').slice(0, 160)); r = { v: '✓' }; } catch (e) { r = e instanceof NA ? { v: '—', why: e.message } : { v: '✗', why: String(e.message || e).split('\n')[0].slice(0, 200) }; }
        finally { try { await X.p.mouse.up(); } catch (x) {} }
        row.cells.push(Object.assign({ b: C.name, ref: X === S.od ? 1 : 0 }, r));
      }
      R.cards.push(row); if (o.log) console.log(row.cells.map(c => c.v).join(' '), '카드 ·', O.name);
    }
  } finally { for (const k of Object.keys(S)) await S[k].h.close(); }
  R.ops.concat(R.cards).forEach(r => r.cells.forEach(c => { if (c.v === '✗') R.fails.push((c.ref ? '[원래 앱] ' : '[수주] ') + c.b + ' · ' + r.name + ' → ' + c.why); }));
  R.md = toMd(R); return R;
}
function toMd(R) {
  const tbl = (rows, grp) => {
    if (!rows.length) return ''; const hd = rows[0].cells.map(c => c.b), notes = []; let s = '| ' + (grp ? '묶음 | ' : '') + '조작 | ' + hd.join(' | ') + ' |\n|' + (grp ? '---|' : '') + '---|' + hd.map(() => ':-:').join('|') + '|\n';
    rows.forEach(r => { s += '| ' + (grp ? r.grp + ' | ' : '') + r.name + ' | ' + r.cells.map(c => { if (c.v === '✓') return '✓'; let k = notes.indexOf(c.why); if (k < 0) { notes.push(c.why); k = notes.length - 1; } return c.v + ' ' + (k + 1) + ')'; }).join(' | ') + ' |\n'; });
    return s + (notes.length ? '\n' + notes.map((n, k) => (k + 1) + ') ' + n).join('  \n') + '\n' : '');
  };
  const all = R.ops.concat(R.cards).reduce((a, r) => a.concat(r.cells), []), n = (v) => all.filter(c => c.v === v).length;
  return '# 원래 앱 조작 ↔ 신규 수주 판 대조표\n\n자동 검사(dev/checks/parity.js)가 조작마다 실제로 눌러 본 결과. ✓ = 됨 · ✗ = 안 됨 · — = 해당 없음(아래 번호에 이유). 화면 1920×1080, 폰 줄은 390×800 손가락.\n\n' +
    '합계: ✓ ' + n('✓') + ' · ✗ ' + n('✗') + ' · — ' + n('—') + '\n\n## 줄 · 칸\n\n' + tbl(R.ops, 1) + '\n## 카드 · 목록\n\n' + tbl(R.cards, 0);
}
module.exports = { run, sjDoc, origDoc, NOW };
if (require.main === module) (async () => {
  const out = process.argv[2] || path.join(__dirname, '..', 'shots'), R = await run({ only: process.argv[3] || '', block: process.argv[4] || '', log: 1 });
  fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(path.join(out, 'parity.md'), R.md); fs.writeFileSync(path.join(out, 'parity.json'), JSON.stringify(R, null, 1));
  console.log(R.fails.length ? R.fails.join('\n') + '\n✗ ' + R.fails.length + '개' : '모두 ✓'); process.exit(R.fails.length ? 1 : 0);
})();

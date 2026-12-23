/* 모든 삭제 단추 · 체크를 한 바퀴 도는 검사(수주 193, 검사 F330 ~ F338). test.js 가 씀.
 *   ① 숨어 있던 단추 자리를 곧바로 · 0.23초 뒤 누름(마우스가 막 온 순간) → 자료가 그대로여야 함
 *   ② 보인 뒤 한 번 누름                                   → 바뀌어야 하고, Ctrl+Z 한 번에 처음대로
 *   ③ 보인 뒤 이어서 두 번(0.3초 사이) · 세 번(0.1초 사이) 누름 → 한 번 누른 것과 똑같아야 함(체크는 그 줄만)
 *   ④ 가만히 둔 화면에서 안 보이는데 눌리는 단추             → 하나도 없어야 함
 * 삭제 단추는 화면에서 직접 찾음(이름 …Del, 설명 · 글이 "삭제하기 · 빼기 · 지우기", ✕) = 새로 만든 삭제 단추도 저절로 걸림. 가짜 자료만 */
const SEED = (d) => {
  const at = 1700000000000, L = (a) => a.map((t, i) => ({ id: 's' + i, t, at: at + i })); let m = (d.meta = d.meta || []).find(x => x.id === 'meta'); if (!m) d.meta.push(m = { id: 'meta', u: 1 });
  m.spell = [{ w: 'ALPHAX' }, { w: 'BETAX' }, { w: 'GAMMAX' }]; m.duty = [{ t: '가팀', d: '일1' }, { t: '나팀', d: '일2' }, { t: '다팀', d: '일3' }]; m.spec = [{ k: 'chi', m: 'M-1' }, { k: 'chi', m: 'M-2' }, { k: 'scr', m: 'M-3' }];
  d.meta = d.meta.filter(x => !/^(scrap|memo|pjt)$/.test(x.id)).concat([{ id: 'scrap', u: 1, L: L(['스크랩 하나', '스크랩 둘', '스크랩 셋']) }, { id: 'memo', u: 1, L: L(['메모 하나', '메모 둘', '메모 셋']) }, { id: 'pjt', u: 1, cols: ['Customer', 'Note'], rows: [['A-1', '- a1\n- a2\n- a3'], ['B-2', '- b1'], ['C-3', '- c1']], w: [100, 260] }]);
  const po = d.cases.find(c => c.id === 'a1' && !c.parent) || d.cases.find(c => !c.parent && !c.tpl); if (po) { po.pjMods = ['SC-20', 'SC-30', 'SC-40', 'SC-50'].map((x, i) => ({ m: x, q: String(i + 1), x: '비고 ' + i })); po.pjMv = 1; po.model = 'SC-20'; po.pjKind = 'chi'; }
  const o2 = d.cases.find(c => c.id === 'a2'), l0 = d.cases.find(c => c.id === 'a2l0'), cp = (o, x) => Object.assign(JSON.parse(JSON.stringify(o)), x);
  if (l0) { d.cases.push(cp(l0, { id: 'a2l1', name: '2항차', order: 4 }), cp(l0, { id: 'a2l2', name: '3항차', order: 5 }), cp(l0, { id: 'a2l3', name: '4항차', order: 6 })); d.cases.push(cp(o2, { id: 'a3', name: 'PO 77', pjPo: '77', order: 9, mini: 1 }), cp(o2, { id: 'a4', name: 'PO 78', pjPo: '78', order: 10, mini: 1 })); d.items.push(...['작은 카드 일 1', '작은 카드 일 2', '작은 카드 일 3'].map((t, i) => cp(d.items[0], { id: 'k' + i, caseId: 'a3', text: t, sjo: 20 + i }))); }
  (d.companies || []).forEach(c => { c.memo = c.memo || '업체 메모 한 줄'; });
  d.people = ['김가', '이나', '박다'].map((n, i) => ({ id: 'p' + i, u: 1, name: n, dept: '영업', side: 'in', last: at - i })); d.meta.push({ id: 'ag', u: 1, L: ['가나', '다라', '마바'] });
  return d;
};
const FIND = () => {   // 지금 화면에 있는 삭제 단추 · 체크: 종류마다 하나
  const H = x => String(x || '').split(' (')[0].trim(), W = /(?:삭제하기|빼기|지우기)$/;
  const del = b => { if (b.getAttribute('data-a') === 'urgSet') return false; const s = (b.textContent || '').trim(); return /(?:Del(?:ete|Quick)?|Clear)$/.test(b.getAttribute('data-a') || '') || W.test(H(b.title)) || W.test(H(b.getAttribute('aria-label'))) || W.test(H(s)) || /^[✕×]$/.test(s); };
  const n = {}, o = [], pop = document.querySelector('.pop, .modal, .sudpop, .dlg');
  document.querySelectorAll('button,[data-a],input[type="checkbox"]').forEach(b => {
    const ck = b.type === 'checkbox'; if (!ck && !del(b) || b.disabled) return; const r = b.getBoundingClientRect(); if (r.width < 4 || r.top < 44 || r.bottom > innerHeight - 4 || r.left < 0 || r.right > innerWidth) return;
    const ln = b.closest('.ln'), k = (b.getAttribute('data-a') || b.getAttribute('data-c') || b.className || b.type) + (ln ? '/' + (ln.classList.contains('ev') ? 'ev' : ln.classList.contains('subl') ? 'sub' : 'ln') : '') + (b.closest('.mcard') ? '/카드' : b.closest('.rail') ? '/목록' : b.closest('.pop') ? '/메뉴' : ''); if (n[k]) return;
    const x = r.left + r.width / 2, y = r.top + r.height / 2, hid = getComputedStyle(b).visibility === 'hidden', e = document.elementFromPoint(x, y); if (!e) return;
    if (!hid && !(b === e || b.contains(e) || e.contains(b) && e.tagName === 'LABEL')) return;   // 창 뒤에 깔린 것
    if (pop && !pop.contains(b)) return;   // 창이 떠 있으면 그 안의 것만(밖을 누르면 창이 닫힐 뿐)
    n[k] = 1; o.push({ k, x, y, hid, ck });
  }); return o;
};
const GHOST = () => {   // 안 보이는데 눌리는 단추(점 격자)
  const vis = e => { let o = 1; for (let x = e; x && x !== document.documentElement; x = x.parentElement) { const s = getComputedStyle(x); if (x === e && s.visibility === 'hidden') return 0; o *= +s.opacity; } return o; };
  const C = 'button,a[href],input[type="checkbox"],[data-a]:not(input):not(textarea):not(select)', seen = new Map(), bad = new Set();
  for (let y = 3; y < innerHeight; y += 6) for (let x = 3; x < innerWidth; x += 6) { const e = document.elementFromPoint(x, y), c = e && e.closest && e.closest(C); if (!c) continue; if (!seen.has(c)) seen.set(c, vis(c)); if (seen.get(c) < .15) bad.add((c.getAttribute('data-a') || c.className) + ' (' + x + ',' + y + ')'); }
  return [...bad].slice(0, 5);
};
const norm = (d) => JSON.stringify(Object.keys(d).filter(c => Array.isArray(d[c]) && c !== 'logs').sort().map(c => [c, d[c].filter(r => !r.del && !(c === 'meta' && String(r.id).startsWith('wk:'))).map(r => { const o = Object.assign({}, r); ['u', 'm', 'delAt', 'delBy', 'last', 'own'].forEach(k => delete o[k]); return o; }).sort((a, b) => String(a.id).localeCompare(String(b.id)))]), (k, v) => typeof v === 'number' && v > 1.75e12 ? 0 : v);
const nItems = (a, b) => { const f = s => Object.fromEntries((JSON.parse(s).find(x => x[0] === 'items') || [0, []])[1].map(x => [x.id, JSON.stringify(x)])), A = f(a), B = f(b); return Object.keys(Object.assign({}, A, B)).filter(k => A[k] !== B[k]).length; };

/* 화면들: [이름, 여는 법]. 우클릭 메뉴는 매번 다시 엶 */
const tab = (t) => async (p, Z) => { await p.evaluate(t => { const e = document.querySelector('.ctab[data-tab="' + t + '"]'); if (e) e.click(); }, t); await Z(350); };
const menu = (sel, before) => async (p, Z) => {
  if (before) await before(p, Z); const find = () => p.evaluate(s => { const e = [...document.querySelectorAll(s)].map(e => e.getBoundingClientRect().width ? e : e.children[1] || e).find(e => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4; }); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.left + Math.min(r.width / 2, 60), y: r.top + r.height / 2 }; }, sel);
  let at = await find(); if (!at) return false; await Z(160); at = await find(); if (!at) return false; await Z(60);   // 화면 밖이던 카드가 그려지며 자리가 밀릴 수 있어 한 번 더 잼
  await p.mouse.click(at.x, at.y, { button: 'right' }); await Z(300);
};
const home = async (p, Z) => { await tab('board')(p, Z); await p.evaluate(() => { const e = document.querySelector('.rail [data-a="goCo"][data-id="ca"]'); if (e && !e.classList.contains('on')) e.click(); if (document.documentElement.classList.contains('railpeek')) document.querySelector('.bscroll').click(); }); await Z(350); };   // 좁은 폭: 목록을 누르면 겹쳐 뜨니 닫고 시작
const roll = (sel) => async (p, Z) => { await home(p, Z); await p.evaluate(s => { const e = document.querySelector(s), b = document.querySelector('.bscroll'); if (e && b) { e.scrollIntoView({ block: 'start' }); b.scrollTop -= 90; } }, sel); await Z(300); };
const SCENES = [
  ['업체 화면', roll('.apr')], ['업체 화면 2', roll('.apr:nth-of-type(2), .apr[data-id="a2"]')],
  ['전체', async (p, Z) => { await tab('board')(p, Z); await p.evaluate(() => { const e = document.querySelector('.rail [data-a="goCo"]'); if (e) e.click(); }); await Z(400); }],
  ['간단 버전', async (p, Z) => { await tab('board')(p, Z); await p.evaluate(() => { const e = document.querySelector('.rail [data-a="goMini"]'); if (e) e.click(); }); await Z(400); }],
  ['현황판', tab('stat')], ['모듈 틀', tab('tpl')], ['Major PJT', tab('pjt')], ['Memo', tab('memo')], ['Scrap Paper', tab('scrap')],
  ['업체 우클릭', menu('.rail [data-a="goCo"][data-id="ca"]', home)], ['PO 우클릭', menu('.rail .ri[data-a="goCase"] .tx', home)], ['PO 머리 우클릭', menu('.apr[data-id="a1"] .poh .phn, .apr[data-id="a1"] .poh', roll('.apr'))], ['항차 우클릭', menu('.apr[data-id="a2"] .poh .poln[data-id]:not(.poh0)', roll('.apr[data-id="a2"]'))], ['Set-up 우클릭', menu('.apr[data-id="a2"] .poh .posur[data-id]', roll('.apr[data-id="a2"]'))], ['직접 쓴 값 우클릭', menu('.poh select.pgsel[data-f="pjAgent"], .poh select.pgsel[data-f]', roll('.apr'))],
  ['할 일 우클릭', menu('.ln:not(.ev) .tx', roll('.apr'))], ['이슈 우클릭', menu('.ln.ev .tx', roll('.apr'))],
  ['업무 분장 우클릭', menu('.dutyr[data-i] .n', tab('duty'))], ['표기 규칙 우클릭', menu('.spr[data-i]', tab('duty'))], ['제품 스펙 우클릭', menu('.specr[data-i] .specno', tab('spec'))], ['Major PJT 우클릭', menu('.mpj td:not(.mpjn)', tab('pjt'))], ['Major PJT 줄 우클릭', menu('.mpjl[data-pk]:not(.mpjnl)', tab('pjt'))], ['Memo 우클릭', menu('.memor[data-i]', tab('memo'))], ['Scrap Paper 우클릭', menu('.memor[data-i]', tab('scrap'))],
  ['담당자 창', async (p, Z) => { await roll('.apr')(p, Z); const at = await p.evaluate(() => { const b = document.querySelector('.ln [data-a="pPick"]'); if (!b) return false; b.click(); return true; }); if (!at) return false; await Z(350); }],
  ['Set-up 상세일정', async (p, Z) => { await roll('.apr')(p, Z); await p.evaluate(() => { const b = document.querySelector('[data-a="suOpen"]'); if (b) b.click(); }); await Z(400); }],
  ['고객사 관리', async (p, Z) => { await roll('.apr')(p, Z); await p.evaluate(() => { const s = [...document.querySelectorAll('.apr .poags')].find(s => [...s.options].some(o => /관리/.test(o.text))); if (!s) return; s.value = [...s.options].find(o => /관리/.test(o.text)).value; s.dispatchEvent(new Event('change', { bubbles: true })); }); await Z(400); }]
];
/* h = 연 창, o = { touch, only } → { seen: 돈 단추 이름들, bad: 잘못된 것 } */
async function tour(h, o) {
  o = o || {}; const p = h.page, Z = (n) => p.waitForTimeout(n), S = async () => { await Z(260); return norm(await h.doc()); }, bad = [], seen = new Map(); let base = '';
  const away = async () => { if (!o.touch) await p.mouse.move(3, 3); await p.evaluate(() => { const a = document.activeElement; if (a && a !== document.body) a.blur(); }); };
  const press = async (b, n, gap) => { for (let j = 0; j < n; j++) { if (o.touch) await p.touchscreen.tap(b.x, b.y); else { await p.mouse.down({ clickCount: j + 1 }); await p.mouse.up({ clickCount: j + 1 }); } if (j < n - 1) await Z(gap); } };
  const back = async (what) => { for (let i = 0; i < 4; i++) { await p.keyboard.press('Escape'); await Z(60); } await away(); if (await S() === base) return 0; if (process.env.TDBG && !globalThis.__d) globalThis.__d = await S(); for (let i = 1; i <= 6; i++) { await p.keyboard.press('Control+z'); if (await S() === base) return i; } bad.push(what + ': Ctrl+Z 로 처음대로 안 돌아옴'); return -1; };
  await p.evaluate(() => { const b = document.querySelector('.ln input[type="checkbox"]'); if (b) b.click(); }); await Z(400); await p.keyboard.press('Control+z'); base = await S();   // 처음 저장하면서 앱이 채우는 것(이름 · 틀)까지 끝난 자료 = 견줄 처음
  for (const [name, go] of SCENES) {
    if (o.only && !o.only.test(name) || o.touch && /^(업체|PO) 우클릭/.test(name)) continue; const reach = async () => { await p.keyboard.press('Escape'); await Z(40); await p.keyboard.press('Escape'); await away(); if (await go(p, Z) === false) return null; if (!/우클릭|창|일정|관리/.test(name)) await away(); await Z(560); return p.evaluate(FIND); };
    const L = await reach(); if (process.env.DBG) console.log((p.viewportSize() || {}).width, name, L ? L.map(x => x.k + (x.hid ? '*' : '')).join(' ') : '(없음)', L && /우클릭/.test(name) ? await p.evaluate(() => (document.querySelector('.pop') || { textContent: '메뉴 안 뜸' }).textContent.slice(0, 90)) : ''); if (!L || process.env.LIST) continue; const G = await p.evaluate(GHOST); if (G.length) bad.push(name + ': 안 보이는데 눌림 ' + G.join(' · '));
    for (const c of L) {
      if (seen.has(c.k)) continue; const id = name + ' · ' + c.k, get = async () => { const b = (await reach() || []).find(x => x.k === c.k); if (!b) bad.push(id + ': 다시 열었더니 없음'); return b; }; seen.set(c.k, name);
      let b; if (c.hid) for (const wait of o.touch ? [0] : [0, 230]) {   // ① 막 온 자리 · 이제 막 뜬 자리(0.23초)
        if (!(b = await get())) break; if (!o.touch) await p.mouse.move(b.x, b.y); if (wait) await Z(wait); await press(b, 1); if (await S() !== base) bad.push(id + ': ' + (wait ? '이제 막 뜬' : '안 보이던') + ' 단추가 곧바로 눌림'); await back(id);
      }
      if (c.hid && o.touch) continue;
      const res = []; for (const n of o.n || [1, 2, 3]) {
        if (!(b = await get())) break; if (!o.touch) { await p.mouse.move(b.x - 3, b.y); await Z(60); await p.mouse.move(b.x, b.y); await Z(460); }
        await press(b, n, n === 2 ? 300 : 90); const s = await S(); if (n === 1 && s === base) bad.push(id + ': 보인 뒤 눌러도 아무 일 없음'); if (c.ck && nItems(base, s) > 1) bad.push(id + ': ' + n + '번 눌렀는데 여러 줄이 바뀜');
        res.push(s); const k = await back(id + ' ' + n + '번'); if (n > 1 && !c.ck && s !== res[0]) bad.push(id + ': ' + n + '번 이어 누르면 더 지워짐(되돌리기 ' + k + '번)');
      }
    }
  }
  return { seen: [...seen].map(([k, n]) => k + '(' + n + ')'), bad };
}
module.exports = { tour, SEED, GHOST };

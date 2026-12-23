// node test-rd.js  → 새 디자인(suju/new/, 168r3) 핵심 동작 확인. 가짜 자료(seed 'sj')만 씀. 실패는 ✗ 로 적고 끝에 개수.
// r3 = 정보 표를 접지 않고 전부 펼친 표(칸 이름은 머리 줄에 한 번) + 먹색 · 종이색. 보기 단추("한 줄로 · 할 일까지 · 정보 표까지") 없음.
const H = require('./harness.js');
let bad = 0; const ok = (c, m, x) => { console.log((c ? '✓ ' : '✗ ') + m + (c || x === undefined ? '' : '  → ' + JSON.stringify(x))); if (!c) bad++; };
const NOW = '2026-12-22T18:30:00+09:00';
const OPEN = (o) => H.open(Object.assign({ suju: true, rd: true, seed: 'sj', now: NOW, ap: true, tkp: true, fullMenu: false }, o));
(async () => {
  let h = await OPEN({ viewport: { width: 1920, height: 1080 } });
  let p = h.page; const Z = (n) => p.waitForTimeout(n || 350); await Z(900);
  const E = (f, a) => p.evaluate(f, a);

  // ── 처음 모양: 정보 표 · 할 일 모두 펼침, 보기 단추 없음 ──
  const st = await E(() => { const m = document.querySelector('.main.board'), R = [...document.querySelectorAll('.apr.rdb')], sc = document.querySelector('.bscroll'); return { cls: m.className, rows: R.length, open: R.every(r => !r.classList.contains('fp') && !r.classList.contains('ft')), vb: document.querySelectorAll('.rdvb').length, sw: sc.scrollWidth - sc.clientWidth, over: document.documentElement.scrollWidth - innerWidth }; });
  ok(/rdon rds/.test(st.cls) && !/rd2/.test(st.cls) && st.rows > 0 && st.open && st.vb === 0, '1920 처음 모양 = 정보 표 · 할 일 모두 펼침(P/O 줄 ' + st.rows + '개) · 보기 단추 없음', st);
  ok(st.sw <= 1 && st.over <= 0, '1920: 옆으로 안 넘침', st);
  // 한 줄 = 정보 표 | 할 일, 번호는 머리 줄 안, 머리 높이 같음
  const g = await E(() => { const r = document.querySelector('.apr.rdb'), b = (s) => { const e = s === ':scope' ? r : r.querySelector(s); const x = e.getBoundingClientRect(); return [Math.round(x.left), Math.round(x.top), Math.round(x.width), Math.round(x.height)]; }; return { row: b(':scope'), no: b('.pono'), poh: b('.poh'), hd: b('.poh>.pohd'), tk: b('.rdtk'), th: b('.rdtk>.rdth') }; });
  ok(g.no[1] === g.hd[1] && g.hd[1] === g.th[1] && Math.abs(g.hd[3] - g.th[3]) <= 1 && g.no[0] >= g.hd[0] && g.no[0] + g.no[2] <= g.hd[0] + 60, '번호(머리 줄 안) · 정보 표 머리 · 할 일 머리가 한 줄(같은 높이)', g);
  ok(g.poh[2] === 1144 && g.tk[0] >= g.poh[0] + g.poh[2] - 1 && g.tk[2] >= 400 && g.tk[2] <= 461, '1920: 정보 표 1144(줄이지 않음) + 오른쪽 할 일 ' + g.tk[2], g);

  // ── 정보 표: 세 구역이 다 보이고, 칸 이름은 머리 줄에 한 번 ──
  const sh = await E(() => {
    const r = document.querySelector('.apr.rdb'), P = r.querySelector('.poh'), vis = (s) => { const e = P.querySelector(s); return !!(e && e.offsetParent && e.getBoundingClientRect().height > 0); }, pb = P.getBoundingClientRect();
    const L = (e) => Math.round(e.getBoundingClientRect().left), R = (e) => Math.round(e.getBoundingClientRect().right), q = (s) => P.querySelector(s);
    const mh = q('.rdmh'), c = q('.pomc'), labs = [...mh.children].map(e => e.textContent).filter(Boolean);
    const rowLab = [...c.querySelectorAll('.pomhl>.poc>.pok, .pomtp>.poc>.pok')].filter(e => e.offsetParent && getComputedStyle(e).display !== 'none').length;
    const outside = [...P.querySelectorAll('*')].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0 && (b.right > pb.right + 1.5 || b.left < pb.left - 1.5) && getComputedStyle(e).visibility !== 'hidden' && !e.closest('.pohx'); }).map(e => e.className).slice(0, 5);
    const cols = { up: [L(mh.querySelector('.h-up')), L(c.querySelector('input.pomup')) - 1, R(mh.querySelector('.h-up')), R(c.querySelector('input.pomup')) + 1], mt: [L(mh.querySelector('.h-mt')), L(c.querySelector('.pomtn'))], q: [L(mh.querySelector('.h-q')), L(c.querySelector('.pomqc'))] };
    const sum = q('.posum'), tq = sum.querySelector('.potot>.posv'), ta = sum.querySelector('.poamt>.posv'), sub = c.querySelector('.posub');
    return { secs: [vis('.pob1'), vis('.pob2'), vis('.pobsu'), vis('.pogoal'), vis('.popty .posale'), vis('.popty .posite')], labs: labs, rowLab: rowLab, outside: outside, cols: cols,
      tot: { q: [R(tq), R(c.querySelector('.pomqc'))], amt: sub ? [R(ta), R(sub)] : null, h: Math.round(sum.getBoundingClientRect().height) }, r1: getComputedStyle(c).gridTemplateRows.split(' ')[0],
      h0: [...P.querySelectorAll('.poln.poh0>span')].map(e => e.textContent.trim()).filter(Boolean).length, su: [...P.querySelectorAll('.posuh>span')].map(e => e.textContent.trim()).filter(Boolean).length };
  });
  ok(sh.secs.every(Boolean), '정보 표: PO 목표 · ① 기본 · ② 선적 · 판매 구도 · Deliver to · ③ Set-up 이 접힘 없이 다 보임', sh.secs);
  ok(sh.labs.length >= 8 && sh.rowLab === 0 && sh.h0 >= 5 && sh.su >= 4, '칸 이름은 머리 줄에 한 번만(' + sh.labs.join(' · ') + '), 모델 줄마다 되풀이 없음', sh);
  ok(Math.abs(sh.cols.up[0] - sh.cols.up[1]) <= 1 && Math.abs(sh.cols.up[2] - sh.cols.up[3]) <= 1 && Math.abs(sh.cols.mt[0] - sh.cols.mt[1]) <= 1 && Math.abs(sh.cols.q[0] - sh.cols.q[1]) <= 1, '머리 줄 칸 이름과 값 칸의 세로 줄이 맞음(판매 수량 · 단가 · 장비명)', sh.cols);
  ok(Math.abs(sh.tot.q[0] - sh.tot.q[1]) <= 2 && (!sh.tot.amt || Math.abs(sh.tot.amt[0] - sh.tot.amt[1]) <= 2) && sh.tot.h <= 32, 'PO 합계 = 표 맨 아래 합계 줄: 수량 합은 판매 수량 칸 아래, 금액 합은 금액 칸 아래', sh.tot);
  ok(sh.outside.length === 0, '정보 표 밖으로 나간 칸 없음', sh.outside);
  ok(parseFloat(sh.r1) <= 30, '모델 첫 줄 높이 ' + sh.r1 + '(한 줄)', sh.r1);
  // 화면에 보이는 모든 P/O: 밖으로 나간 칸 · 잘린 고르는 칸 글 없음
  const all = await E(() => { const o = []; document.querySelectorAll('.apr.rdb').forEach(r => { const P = r.querySelector('.poh'), pb = P.getBoundingClientRect(); [...P.querySelectorAll('*')].forEach(e => { const b = e.getBoundingClientRect(); if (b.width > 0 && b.height > 0 && (b.right > pb.right + 1.5 || b.left < pb.left - 1.5) && !e.closest('.pohx')) o.push(r.dataset.id + ':' + String(e.className).slice(0, 30)); }); }); return o.slice(0, 6); });
  ok(all.length === 0, '모든 P/O: 정보 표 밖으로 나간 칸 없음', all);

  // ── 색: 남색 없음, 머리 줄 = 먹색 ──
  const col = await E(() => { const cs = (s, pr) => getComputedStyle(document.querySelector(s))[pr]; const navy = /rgb\(0, 33, 64\)|rgb\(0, 21, 41\)|rgb\(37, 50, 92\)/, hit = []; document.querySelectorAll('.main.board *, .ctabs, .ctabs *').forEach(e => { const c = getComputedStyle(e); if (navy.test(c.backgroundColor + c.color + c.borderTopColor + c.backgroundImage)) hit.push(String(e.className).slice(0, 24)); }); return { row: cs('.apr.rdb', 'backgroundImage'), th: cs('.rdtk>.rdth', 'backgroundColor'), rail: cs('.main.board>.rail', 'backgroundColor'), floor: cs('.bscroll', 'backgroundColor') + '|' + cs('body', 'backgroundColor'), navy: hit.slice(0, 5) }; });
  ok(/rgb\(71, 70, 66\)/.test(col.row) && /71, 70, 66/.test(col.th) && col.navy.length === 0, '색: P/O 머리 줄 · 할 일 머리 = 계층 2 진한 회색, 남색 쓰인 곳 0', col);

  // ── 헤딩 계층(177r13, 12/23 사용자 "높은 계층이 많이 진하고 점점 낮추는 거 그라데이션으로" + 177r12 를 보고 "이게 디자인이 이게 맞냐?"):
  //    목록 = 업체 먹색 → P/O 옅은 면 · 굵은 글 → 항차 흰 바탕 · 보통 글(어두운 줄은 업체뿐), 가운데 = 업체 → P/O 머리 → 구역 → 칸 이름. 갈색기 없음. 고른 줄 = 흰 면 + 굵은 먹색 테 ──
  for (let i = 0; i < 9; i++) { const c = p.locator('.rail .rtw[aria-expanded="false"]'); if (!(await c.count())) break; await c.first().click(); await Z(120); }
  const tier = await E(() => { const N = c => c.match(/[\d.]+/g).map(Number), L = m => m[0] * .2126 + m[1] * .7152 + m[2] * .0722, face = e => { while (e) { const m = N(getComputedStyle(e).backgroundColor); if (m.length < 4 || m[3] > .5) return m; e = e.parentElement; } return [255, 255, 255]; }, one = s => { const e = document.querySelector(s); return e ? face(e) : null; }, bg = s => { const m = one(s); return m ? Math.round(L(m)) : -1; }, hue = s => { const m = one(s); return m ? Math.max(m[0], m[1], m[2]) - Math.min(m[0], m[1], m[2]) : 99; }, fw = s => +getComputedStyle(document.querySelector(s)).fontWeight;
    const g = document.querySelector('.rail .rgrip').getBoundingClientRect(), over = [...document.querySelectorAll('.rail .ri')].filter(e => e.getBoundingClientRect().right > g.left + .5).length;
    return { co: bg('.rail .rco>.ri:not(.on)'), po: bg('.rail .ri.k:not(.k2):not(.cur)'), lot: bg('.rail .ri.k.k2:not(.cur)'), wpo: fw('.rail .ri.k:not(.k2):not(.cur) .tx'), wlot: fw('.rail .ri.k.k2:not(.cur) .tx'), mco: bg('.main .apco'), mpo: bg('.rdtk>.rdth'), sec: bg('.poh .pomhd'), sec2: bg('.poh .poh0'), sec3: bg('.poh .posuh>span'), col: bg('.poh .rdmh'), hue: Math.max(...['.rail .rco>.ri:not(.on)', '.rail .ri.k:not(.k2):not(.cur)', '.rdtk>.rdth', '.poh .pomhd', '.poh .rdmh'].map(hue)), over }; });
  ok(tier.co >= 0 && tier.co < 60 && tier.po > 215 && tier.po + 10 < tier.lot && tier.wpo >= 700 && tier.wlot <= 500, '계층: 목록 업체(먹색) → P/O(옅은 면 · 굵은 글) → 항차(흰 바탕 · 보통 글)', tier);
  ok(tier.mco === tier.co && tier.mco + 20 < tier.mpo && tier.mpo + 80 < tier.sec && tier.sec2 === tier.sec && tier.sec3 === tier.sec && tier.sec + 15 < tier.col, '계층: 가운데 업체 줄 → P/O 머리 → 구역 머리(세 곳 같음) → 칸 이름 줄로 갈수록 옅음', tier);
  ok(tier.hue <= 8, '계층 면에 갈색기 없음(가장 센 색기 ' + tier.hue + ')', tier);
  ok(tier.over === 0, '목록 접기 손잡이가 줄 오른쪽 끝을 안 덮음', tier);
  for (const [s, n] of [['.rail .rco>.ri[data-id]', '업체'], ['.rail .ri.k:not(.k2)', 'P/O'], ['.rail .ri.k.k2', '항차']]) {
    await p.locator(s).first().click(); await Z(400);
    const g = await E(() => { const e = document.querySelector('.rail .ri.on, .rail .ri.k.cur'), c = getComputedStyle(e); return [c.backgroundColor, c.boxShadow, getComputedStyle(e.querySelector('.tx')).color]; });
    ok(g[0] === 'rgb(255, 255, 255)' && /27, 26, 23.*2px inset/.test(g[1]) && /5px 0px 0px 0px inset/.test(g[1]) && g[2] === 'rgb(27, 26, 23)', '고른 ' + n + ' 줄 = 흰 면 + 굵은 먹색 테 + 왼쪽 막대', g);
  }
  await p.locator('.rail .rall').first().click(); await Z(400);

  // ── 칸에 쓰고 Enter = 저장 + 다음 칸 ──
  const goal = p.locator('.apr.rdb textarea.pogli').first(); await goal.click(); await p.keyboard.press('Control+a'); await p.keyboard.type('스모크 목표'); await p.keyboard.press('Enter'); await Z();
  const a1 = await E(() => ({ v: document.querySelector('.apr.rdb textarea.pogli').value, fk: document.activeElement && document.activeElement.getAttribute('data-fk') }));
  ok(a1.v === '스모크 목표' && a1.fk && !/pjGoal/.test(a1.fk), 'PO 목표: Enter = 저장하고 다음 칸', a1);
  await p.keyboard.press('Escape'); await Z(150);
  // 모델 줄 칸 고치기 → 합계 줄이 따라 바뀜
  const up = p.locator('.apr.rdb .pomc input.pomup').first(); const tot0 = await E(() => document.querySelector('.apr.rdb .posum .poamt .posv').textContent);
  await up.click(); await p.keyboard.press('Control+a'); await p.keyboard.type('12345'); await p.keyboard.press('Enter'); await Z(500);
  const tot1 = await E(() => ({ t: document.querySelector('.apr.rdb .posum .poamt .posv').textContent, v: document.querySelector('.apr.rdb .pomc input.pomup').value }));
  ok(tot1.t !== tot0 && /12,345/.test(tot1.v), '단가를 고치면 합계 줄 금액이 바뀜(' + tot0 + ' → ' + tot1.t + ')', tot1);
  await p.keyboard.press('Escape'); await p.keyboard.press('Control+z'); await Z(500);
  ok(await E(() => document.querySelector('.apr.rdb .posum .poamt .posv').textContent) === tot0, 'Ctrl+Z 로 단가 되돌림');

  // ── 긴 이름: 표의 칸 폭은 정해 둔 값이지만 이름이 긴 P/O 는 그 칸만 넓어져 값이 안 잘림(55-pohead.js rdFit) ──
  const fit = () => E(() => { const r = document.querySelector('.apr.rdb'), P = r.querySelector('.poh'), m = r.querySelector('.pomc .pomm'), x = r.querySelector('.pomc .pomxc'), plm = r.querySelector('.pomc .poplmb'), B = (e) => e ? e.getBoundingClientRect() : { top: 0, bottom: 0, left: 0, right: 0, width: 0 };
    return { v: m.value, clip: Math.max(m.scrollWidth - m.clientWidth, m.scrollHeight - m.clientHeight), mw: Math.round(B(m).width), rdx: P.classList.contains('rdx'), st: P.getAttribute('style') || '', xw: Math.round(B(x).width), xBelow: !!plm && B(x).top >= B(plm).bottom - 1, over: P.scrollWidth - P.clientWidth, lot: (() => { const s = r.querySelector('.poln .pomq select.pgi'); if (!s) return null; const c = document.createElement('canvas').getContext('2d'), cs = getComputedStyle(s); c.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; const o = s.options[s.selectedIndex]; return [Math.round(B(s).width), Math.ceil(c.measureText(o ? o.text.replace(/\d/g, '0') : '').width) + 28]; })() }; });
  const f0 = await fit();
  ok(f0.clip <= 0 && !f0.rdx && !/--rd-mx|--rd-tx/.test(f0.st) && f0.mw >= 140 && f0.mw <= 150 && f0.xw >= 130, '보통 이름: 모델명 칸 기본 폭(' + f0.mw + ') · 비고는 윗줄 칸(' + f0.xw + ')', f0);
  const mm = p.locator('.apr.rdb .pomc .pomm').first(), setM = async (v) => { await mm.click(); await p.keyboard.press('Control+a'); await p.keyboard.type(v); await p.keyboard.press('Enter'); await Z(450); await p.keyboard.press('Escape'); await Z(150); };
  await setM('MX-100HT-DUAL-EXT'); const f1 = await fit();
  ok(f1.v === 'MX-100HT-DUAL-EXT' && f1.clip <= 0 && f1.mw > f0.mw && !f1.rdx && f1.xw >= 100 && f1.over <= 0, '조금 긴 모델명(17자): 모델명 칸만 넓어져 다 보임(' + f0.mw + ' → ' + f1.mw + '), 비고는 윗줄 그대로(' + f1.xw + ')', f1);
  ok(!f1.lot || f1.lot[0] >= f1.lot[1], '② 선적의 모델 고르는 칸도 이름이 다 보이게 넓어짐', f1.lot);
  await setM('MX-100HT-DUAL-EXT-CRYO-2000-PLUS'); const f2 = await fit();
  ok(f2.clip <= 0 && f2.rdx && f2.xBelow && f2.over <= 0, '아주 긴 모델명(32자): 그래도 다 보이고(' + f2.mw + '), 비고는 모델 맨 아래 한 줄로 내려감 · 표가 옆으로 안 넘침', f2);
  await setM('MX-100HT-DUAL-EXT-CRYO-2000-PLUS-0123456789-ABCDEFGHIJ-KLMNOP'); const f4 = await fit(), sw = await E(() => { const s = document.querySelector('.apr.rdb .poln .pomq select.pgi'); return s ? [s.offsetHeight, getComputedStyle(s).whiteSpace] : [99, 'normal']; });
  ok(f4.clip <= 1 && f4.over <= 0 && sw[0] > 40 && sw[1] === 'normal', '60자 모델명: 칸 안에서 줄을 바꿔 끝까지 보임(② 선적의 고르는 칸도 ' + sw[0] + '), 표는 옆으로 안 넘침', { f4, sw });
  await p.keyboard.press('Control+z'); await Z(400);
  await p.keyboard.press('Control+z'); await Z(400); await p.keyboard.press('Control+z'); await Z(500); const f3 = await fit();
  ok(f3.v === f0.v && f3.mw === f0.mw && !f3.rdx && f3.st === f0.st, 'Ctrl+Z 두 번 = 원래 이름 · 원래 칸 폭', f3);
  // ── 키 순서 = 보이는 순서(12/20 "키 순서 = 읽는 순서"): 모델명 → … → 판매 수량 → 단가 → 비고 → 장비명 → … ──
  const seq = async (key, n) => { await p.locator('.apr.rdb .pomc .pomm').first().click(); await p.keyboard.press('Escape'); await Z(150); const o = []; for (let i = 0; i <= n; i++) { o.push(await E(() => { const e = document.activeElement; return e && e.closest('.poh') ? (e.getAttribute('data-f') || '?') + (e.closest('.pomt') ? '@T' : '') : 'out'; })); await p.keyboard.press(key); await Z(110); } await p.keyboard.press('Escape'); await Z(100); return o; };
  const sE = await seq('Enter', 9), iq = sE.indexOf('q');
  ok(sE[0] === 'm' && iq > 0 && sE[iq + 1] === 'up' && sE[iq + 2] === 'x' && /@T$/.test(sE[iq + 3] || ''), 'Enter 순서 = 보이는 순서: 판매 수량 → 단가 → 비고 → 장비명(Main Tool 쪽)', sE);
  const sR = await seq('ArrowRight', 9), jq = sR.indexOf('q');
  ok(sR[0] === 'm' && sR[jq + 1] === 'up' && sR[jq + 2] === 'x' && /@T$/.test(sR[jq + 3] || ''), '→ 도 같은 순서(같은 줄 옆 칸)', sR);
  // 키로 고른 칸: 글이 제 색 그대로 보임(끌어 고른 글 = 흰색을 물려받지 않음)
  await p.locator('.apr.rdb .pomc .pomm').first().click(); await p.keyboard.press('Escape'); await Z(200);
  const nav = await E(() => { const e = document.querySelector('.apr.rdb .pomc .pomm'), c = getComputedStyle(e), s = getComputedStyle(e, '::selection'); return { cls: e.className, color: c.color, sel: s.color, bg: s.backgroundColor, ring: c.boxShadow }; });
  ok(/pnav/.test(nav.cls) && nav.sel === nav.color && /0px 0px 0px 2px/.test(nav.ring), '키로 고른 칸: 두꺼운 테 + 글은 제 색(' + nav.sel + ')', nav);
  await p.keyboard.press('Escape'); await Z(150);

  // ── 체크 · 되돌리기 · 줄 추가 ──
  const left = () => E(() => parseInt(document.querySelector('.apr.rdb .rdth .tkpn').textContent.replace(/\D/g, ''), 10));
  const n0 = await left(); await p.locator('.apr.rdb .rdtk .ln:not(.done) input[type=checkbox]').first().click(); await Z(); const n1 = await left();
  ok(n1 === n0 - 1, '할 일 체크 → 남은 수 ' + n0 + ' → ' + n1); await p.keyboard.press('Control+z'); await Z(); ok(await left() === n0, 'Ctrl+Z 로 체크 되돌림');
  const ln0 = await E(() => document.querySelectorAll('.apr.rdb .rdtk .ln').length);
  const q = p.locator('.apr.rdb .rdtk .apqw textarea.apq').first(); await q.click(); await p.keyboard.type('스모크 새 줄'); await p.keyboard.press('Enter'); await Z();
  const ad = await E(() => ({ ln: document.querySelectorAll('.apr.rdb .rdtk .ln').length, has: [...document.querySelectorAll('.apr.rdb .rdtk .ln')].some(e => /스모크 새 줄/.test(e.textContent + [...e.querySelectorAll('textarea,input')].map(x => x.value).join(' '))), act: document.activeElement ? document.activeElement.className : '' }));
  ok(ad.ln === ln0 + 1 && ad.has && /apq/.test(ad.act), '쓰는 줄에서 Enter = 새 할 일 줄이 생기고 커서는 쓰는 줄에 그대로(줄 ' + ln0 + ' → ' + ad.ln + ')', ad);
  await p.keyboard.press('Escape'); await Z(150);

  // ── 접기(P/O 마다 ▾): 정보 표 → 한 줄 요약, 할 일 → 다음 할 일. 기억은 새 디자인 것만 ──
  await p.locator('.apr.rdb .poh>.pohd .apfold').first().click(); await Z();
  let f = await E(() => { const r = document.querySelector('.apr.rdb'); return { fp: r.classList.contains('fp'), g: !!r.querySelector('.rdg'), txt: (r.querySelector('.rdg') || {}).textContent, body: [...r.querySelectorAll('.poh>.pob, .poh>.pogoal')].some(e => e.offsetParent) }; });
  ok(f.fp && f.g && !f.body, '정보 표 접기 → 한 줄 요약: ' + (f.txt || '').slice(0, 60), f);
  await p.locator('.apr.rdb .rdth .apfold').first().click(); await Z();
  f = await E(() => { const r = document.querySelector('.apr.rdb'); return { ft: r.classList.contains('ft'), nx: (r.querySelector('.rdnx') || {}).textContent, h: Math.round(r.getBoundingClientRect().height), keys: Object.keys((JSON.parse(localStorage.getItem('sj_ui') || '{}').fold) || {}) }; });
  ok(f.ft && f.nx && f.h < 80, '할 일 접기 → 다음 할 일 한 줄(줄 높이 ' + f.h + '): ' + (f.nx || '').slice(0, 50), f);
  ok(f.keys.length === 2 && f.keys.every(k => /^r3(pc|tk):/.test(k)), '접기 기억은 새 디자인 것만(' + f.keys.join(' · ') + ')', f.keys);
  await p.locator('.apr.rdb .rdg').first().click(); await Z(); await p.locator('.apr.rdb .rdnx').first().click(); await Z();
  ok(await E(() => { const r = document.querySelector('.apr.rdb'); return !r.classList.contains('fp') && !r.classList.contains('ft'); }), '요약 줄 · 다음 할 일 줄을 누르면 다시 펼침');

  // ── 할 일 폭 끌기 ──
  const tw0 = await E(() => parseFloat(document.querySelector('.main.board').style.getPropertyValue('--rd-tw')));
  const bx = await p.locator('.apr.rdb .rdrw').first().boundingBox(); await p.mouse.move(bx.x + 4, bx.y + 20); await p.mouse.down(); await p.mouse.move(bx.x - 96, bx.y + 30, { steps: 5 }); await p.mouse.up(); await Z(500);
  const tw1 = await E(() => ({ w: parseFloat(document.querySelector('.main.board').style.getPropertyValue('--rd-tw')), ls: localStorage.getItem('sj_rdtw'), sw: document.querySelector('.bscroll').scrollWidth - document.querySelector('.bscroll').clientWidth }));
  ok(tw1.w > tw0 + 80 && tw1.ls && tw1.sw <= 1, '할 일 경계 끌기: ' + tw0 + ' → ' + tw1.w + ' (기억 ' + tw1.ls + ' · 안 넘침)', tw1);
  await p.locator('.apr.rdb .rdrw').first().dblclick(); await Z(500);
  ok(await E(() => parseFloat(document.querySelector('.main.board').style.getPropertyValue('--rd-tw'))) === tw0, '경계 두 번 누르기 = 처음 폭');

  // ── 느낌표 없애기 · 다시 살리기 ──
  const bang = p.locator('.apr.rdb .poh .pgi.bang').first(); const fk = await bang.getAttribute('data-fk'); await bang.click({ button: 'right' }); await Z();
  const mi = p.locator('.pop, .menu, .ctx').locator('text=느낌표 없애기').first(); const hasM = await mi.count();
  if (hasM) { await mi.click(); await Z(); }
  ok(hasM && await E((k) => { const e = document.querySelector('[data-fk="' + k + '"]'); return e && !e.classList.contains('bang'); }, fk), '빈 칸 우클릭 "느낌표 없애기"');
  if (hasM) { await p.locator('[data-fk="' + fk + '"]').click({ button: 'right' }); await Z(); const m2 = p.locator('text=느낌표 다시 살리기').first(); const h2 = await m2.count(); if (h2) { await m2.click(); await Z(); } ok(h2 && await E((k) => document.querySelector('[data-fk="' + k + '"]').classList.contains('bang'), fk), '"느낌표 다시 살리기"'); }
  await p.keyboard.press('Escape');

  // ── 긴 모델명 고치다 Esc = 칸 높이도 그대로(178r14, 검사 F181) · 체크 칸 한 모양(F126 · F183) ──
  const mk = await E(() => document.querySelector('.apr.rdb [data-fk^="pohm-"][data-f="m"]').getAttribute('data-fk')), mq = p.locator('[data-fk="' + mk + '"]').first(), mh = () => E((k) => { const e = document.querySelector('[data-fk="' + k + '"]'); return [e.offsetHeight, e.scrollHeight <= e.clientHeight + 2, e.value]; }, mk), mv0 = (await mh())[2];
  const put = async (v) => { await mq.click(); await p.keyboard.press('Control+a'); await p.keyboard.type(v); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await Z(150); };
  await put('Alpha test chiller dual channel remote box long model name 60'); const mb = await mh(); await mq.click(); await p.keyboard.press('Control+a'); await p.keyboard.type('A'); await Z(100); await p.keyboard.press('Escape'); await Z(150); const ma = await mh();
  ok(mb[0] > 36 && ma[0] === mb[0] && ma[1] && ma[2] === mb[2], '긴 모델명 고치다 Esc = 두 줄 다 보임', [mb, ma]); await p.keyboard.press('Escape'); await put(mv0);
  const ck = async (s) => E((s) => [...new Set([...document.querySelectorAll(s)].filter(e => e.offsetParent && !e.closest('.isnow,.sjfail')).map(e => { const c = getComputedStyle(e); return e.offsetWidth + 'x' + e.offsetHeight + ' ' + c.borderTopColor + (e.checked ? ' on' : ''); }))].sort(), s);
  const c1 = (await ck('.apl .ln>input[type=checkbox]')).filter(x => !/ on$/.test(x)); await p.locator('.ctab', { hasText: 'Memo' }).first().click(); await Z(); const mt = p.locator('.bscroll textarea').first(); await mt.click(); await p.keyboard.type('메모 줄'); await p.keyboard.press('Enter'); await Z(); const c2 = await ck('.memock');
  ok(c1.length === 1 && c2.length === 1 && c1[0] === c2[0], '안 끝낸 체크 칸 = 할 일 · Memo 같은 크기 · 같은 색', [c1, c2]); await p.keyboard.press('Escape'); await p.locator('.ctab', { hasText: 'Dashboard' }).first().click(); await Z();

  // ── 업체 화면 · 탭 · 프레젠테이션 ──
  await p.locator('.rail [data-a="goCo"][data-id]:not([data-id=""])').first().click(); await Z(600);
  const co = await E(() => { const m = document.querySelector('.main.board'), s = m.querySelector('.bstick'); return { st: m.style.getPropertyValue('--rd-st'), h: s ? Math.round(s.getBoundingClientRect().height) : 0, rows: document.querySelectorAll('.apr.rdb').length }; });
  ok(co.rows > 0 && parseFloat(co.st) === co.h && co.h > 0, '업체 화면: 붙박이 머리 높이(' + co.st + ')만큼 아래에 붙음', co);
  await p.locator('.rail [data-a="goCo"][data-id=""]').first().click(); await Z(500);
  for (const t of ['현황판', '모듈 틀', '업무 분장', '제품 스펙', 'Major PJT', '금주 변경사항', 'Memo', 'Scrap Paper', 'Dashboard']) { await p.locator('.ctab', { hasText: t }).first().click(); await Z(300); }
  ok(await E(() => document.querySelectorAll('.apr.rdb').length) > 0, '탭 7개를 돌고 Dashboard 로 돌아옴');
  const gr = await E(() => { const a = document.querySelector('.chlogtab').getBoundingClientRect(), b = document.querySelector('.ctabs .cgear').getBoundingClientRect(); return [Math.round(b.left - a.right), Math.round(innerWidth - b.right)]; }); ok(gr[0] >= 0 && gr[0] < 16 && gr[1] < 16, '업데이트 내역 · 설정 단추 = 탭 줄 오른쪽 끝에 나란히', gr);
  await p.locator('.pjbar .bpres').first().click(); await Z(700); const pr = await E(() => document.documentElement.classList.contains('pres')); await p.keyboard.press('Escape'); await Z(700);
  ok(pr && await E(() => !document.documentElement.classList.contains('pres') && document.querySelectorAll('.apr.rdb').length > 0), '프레젠테이션 들어갔다 Esc 로 나오면 새 배치 그대로');
  ok(h.errors.length === 0, '콘솔 오류 없음(모니터)', h.errors.slice(0, 3)); await h.close();

  // ── 폭마다 ──
  for (const [w, hh, want, two] of [[3440, 1440, 'rds', 1], [2560, 1440, 'rds', 0], [1740, 795, 'rds', 0], [1536, 864, 'rds', 0], [1366, 768, 'rds', 0], [1280, 720, 'rds', 0], [1194, 834, 'rds', 0], [1024, 768, 'rds', 0], [820, 1180, 'rdv', 0], [768, 1024, 'rdv', 0]]) {   // 168r4: 1216 밑은 왼쪽 목록이 띠 → 아이패드 가로(1194 · 1024)도 옆 배치
    h = await OPEN({ viewport: { width: w, height: hh } }); p = h.page; await p.waitForTimeout(900);
    const s = await p.evaluate(() => { const m = document.querySelector('.main.board'), sc = document.querySelector('.bscroll'), r = document.querySelector('.apr.rdb'), B = (q) => { const e = r.querySelector(q); const x = e.getBoundingClientRect(); return [Math.round(x.left), Math.round(x.top), Math.round(x.width), Math.round(x.height)]; }, pb = sc.getBoundingClientRect(), rb = r.getBoundingClientRect(), P = r.querySelector('.poh');
      return { cls: m.className.replace(/main board sj nb ap /, ''), z: m.style.getPropertyValue('--rd-z'), over: Math.max(sc.scrollWidth - sc.clientWidth, document.documentElement.scrollWidth - innerWidth), tk: B('.rdtk'), poh: B('.poh'), b1: B('.pob1'), b2: B('.pob2'), b3: B('.pobsu'), left: Math.round(rb.left - pb.left), right: Math.round(pb.right - rb.right), open: !r.classList.contains('fp') && !r.classList.contains('ft'), inner: [P.scrollWidth, P.clientWidth] }; });
    const side = /rds/.test(want);
    ok(new RegExp(want).test(s.cls) && (!!two === /rd2/.test(s.cls)) && s.over <= 1 && s.open, w + '×' + hh + ': ' + s.cls + ' · 정보 표 ' + s.z + '배 · 좌우 여백 ' + s.left + '/' + s.right + ' · 전부 펼침 · 안 넘침', s);
    if (two) ok(s.poh[2] === 2288 && s.b2[0] >= s.b1[0] + s.b1[2] - 1 && s.b2[1] === s.b1[1] && s.b3[0] === s.b2[0] && s.b3[1] >= s.b2[1] + s.b2[3] - 1 && s.tk[0] >= s.poh[0] + s.poh[2] - 1 && s.tk[2] >= 400, w + ': 두 단 = ① 기본 | ② 선적 · ③ Set-up(아래) | 할 일 ' + s.tk[2], s);
    else if (side) ok(s.b2[1] >= s.b1[1] + s.b1[3] - 2 && s.tk[0] >= s.poh[0] + s.poh[2] * parseFloat(s.z) - 2 && s.tk[2] >= 300, w + ': 한 단(① → ② → ③) + 오른쪽 할 일 ' + s.tk[2], s);
    else ok(s.tk[1] >= s.poh[1] + s.poh[3] - 1 && s.inner[0] <= s.inner[1] + 1, w + ': 정보 표 아래에 할 일 · 정보 표는 폭에 맞음(옆으로 미는 곳 없음 ' + s.inner[0] + ' / ' + s.inner[1] + ')', s);
    if (w < 1216) { const rl = await p.evaluate(() => ({ off: document.documentElement.classList.contains('railoff'), w: Math.round(document.querySelector('.main.board>.rail').getBoundingClientRect().width) })); ok(rl.off && rl.w <= 24, w + ': 왼쪽 목록 = 얇은 띠(' + rl.w + ')', rl); }
    ok(h.errors.length === 0, w + ': 콘솔 오류 없음', h.errors.slice(0, 2)); await h.close();
  }
  // ── 아이패드 가로(손가락 · 1194×834): 기기 폭 그대로 · 옆 배치 · 띠를 누르면 목록이 겹쳐 뜸 ──
  h = await OPEN({ viewport: { width: 1194, height: 834 }, touch: true, dsf: 2 }); p = h.page; await p.waitForTimeout(900);
  { const a0 = await p.evaluate(() => ({ cls: document.querySelector('.main.board').className, vp: document.querySelector('meta[name=viewport]').content, over: document.documentElement.scrollWidth - innerWidth, tk: Math.round(document.querySelector('.apr.rdb>.rdtk').getBoundingClientRect().width) }));
    ok(/rds/.test(a0.cls) && /device-width/.test(a0.vp) && a0.over <= 0 && a0.tk >= 300, '아이패드 가로: 기기 폭 그대로 · 정보 표 | 할 일 ' + a0.tk + ' · 안 넘침', a0);
    await p.locator('.main.board>.rail .rgrip').first().tap(); await p.waitForTimeout(500);
    const a1 = await p.evaluate(() => ({ peek: document.documentElement.classList.contains('railpeek'), w: Math.round(document.querySelector('.main.board>.rail').getBoundingClientRect().width) }));
    ok(a1.peek && a1.w > 200, '아이패드 가로: 띠를 누르면 목록이 겹쳐 뜸(' + a1.w + ')', a1);
    ok(h.errors.length === 0, '아이패드 가로: 콘솔 오류 없음', h.errors.slice(0, 2)); await h.close(); }
  // ── 178r15 옆 배치 · 창 1500 밑(.rdn): 정보 표를 줄이지 않고 칸을 다시 놓음(검사 F137) ──
  const rdnSig = () => { const m = document.querySelector('.main.board'), P = document.querySelector('.apr.rdb .poh'), z = parseFloat(m.style.getPropertyValue('--rd-z')) || 1, o = P.getBoundingClientRect(); return [...P.querySelectorAll('.pof,.poc,.pomdt,.pomdp,.trkc,.poln,.pobl')].filter(e => e.offsetParent).map(e => { const r = e.getBoundingClientRect(); return [Math.round((r.left - o.left) / z), Math.round((r.top - o.top) / z)]; }); };
  const sigEq = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x[0] - b[i][0]) <= 10 && Math.abs(x[1] - b[i][1]) <= 6);   // 칸 자리(배율 뺀 값)가 같은지. 줄인 글자의 반올림 몇 px 는 봐줌, 줄이 바뀌면(26) 걸림
  const rdnM = () => { const m = document.querySelector('.main.board'), R = document.querySelector('.apr.rdb'), P = R.querySelector('.poh'), z = parseFloat(m.style.getPropertyValue('--rd-z')), b = document.querySelector('.bscroll'), rows = [...document.querySelectorAll('.apr.rdb')].map(e => Math.round(e.getBoundingClientRect().width)); let mn = 99; P.querySelectorAll('*').forEach(e => { if (!e.offsetParent || !(e.value || [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()))) return; const f = parseFloat(getComputedStyle(e).fontSize) * z; if (f && f < mn) mn = f; }); return { cls: m.className.replace(/main board sj nb ap /, ''), z, lw: Math.round(P.getBoundingClientRect().width), tk: Math.round(R.querySelector('.rdtk').getBoundingClientRect().width), min: mn, over: b.scrollWidth - b.clientWidth, same: new Set(rows).size === 1, rows, pcv: document.querySelectorAll('.pcvbar').length }; };
  for (const [w, hh] of [[1194, 834], [1080, 810], [1024, 1366], [1366, 1024]]) {
    h = await OPEN({ viewport: { width: w, height: hh }, touch: true, dsf: 2 }); p = h.page; await p.waitForTimeout(900); const a = await p.evaluate(rdnM);
    ok(/rdn/.test(a.cls) && a.z === 1 && a.min >= 11 && a.tk >= 300 && a.over <= 0 && a.same, '아이패드 ' + w + '×' + hh + ': 정보 표 ' + a.lw + ' 그대로(1배, 가장 작은 글 ' + a.min + 'px) | 할 일 ' + a.tk + ' · 줄 폭 모두 같음 · 안 넘침', a);
    if (w > hh) ok(a.pcv === 0, '아이패드 ' + w + '×' + hh + ': 이미 PC 꼴이라 "PC 화면으로 보기" 단추 없음(F136)', a);
    ok(h.errors.length === 0, '아이패드 ' + w + ': 콘솔 오류 없음', h.errors.slice(0, 2)); await h.close();
  }
  h = await OPEN({ viewport: { width: 1366, height: 768 } }); p = h.page; await p.waitForTimeout(900);
  { const g0 = await p.evaluate(rdnSig), m0 = await p.evaluate(rdnM), b = await p.evaluate(() => { const r = document.querySelector('.rdrw').getBoundingClientRect(); return [r.left + r.width / 2, Math.max(r.top + 60, 200)]; });
    await p.mouse.move(b[0], b[1]); await p.mouse.down(); await p.mouse.move(b[0] - 60, b[1], { steps: 4 }); await p.mouse.move(b[0] - 120, b[1], { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(600);
    const g1 = await p.evaluate(rdnSig), m1 = await p.evaluate(rdnM);
    ok(m1.tk > m0.tk + 80 && m1.z < m0.z && sigEq(g0, g1), '1366: 할 일 폭을 끌어 넓혀도(' + m0.tk + ' → ' + m1.tk + ') 정보 표 칸 배치 그대로(통째 ' + m1.z + '배)', { m0, m1, same: sigEq(g0, g1) });
    await p.locator('.rdrw').first().dblclick(); await p.waitForTimeout(500); const m2 = await p.evaluate(rdnM); ok(m2.tk === m0.tk && m2.z === 1, '1366: 경계 두 번 누름 = 처음 폭', m2);
    await p.locator('.main.board>.rail .rgrip').first().click(); await p.waitForTimeout(700); const g3 = await p.evaluate(rdnSig), m3 = await p.evaluate(rdnM);
    ok(sigEq(g0, g3) && m3.lw === m0.lw && m3.tk > m0.tk && m3.tk <= 460, '1366: 왼쪽 목록을 접어도 정보 표 칸 배치 그대로 · 할 일 ' + m3.tk + '(460 까지)', { m3, same: sigEq(g0, g3) });
    ok(h.errors.length === 0, '1366: 콘솔 오류 없음', h.errors.slice(0, 2)); await h.close(); }
  h = await OPEN({ viewport: { width: 1194, height: 834 } }); p = h.page; await p.waitForTimeout(900);
  { await p.locator('.apr.rdb .poh textarea.pomm, .apr.rdb .poh .pomm').first().click(); const seq = []; for (let i = 0; i < 12; i++) { seq.push(await p.evaluate(() => { const r = document.activeElement.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), document.activeElement.tagName]; })); await p.keyboard.press('Tab'); await p.waitForTimeout(60); }
    let back = 0; for (let i = 1; i < seq.length; i++) if (seq[i][1] < seq[i - 1][1] - 14) back++;
    ok(back === 0 && new Set(seq.map(String)).size === seq.length, '1194: Tab = 보이는 순서(위에서 아래로만)', seq); ok(h.errors.length === 0, '1194: 콘솔 오류 없음', h.errors.slice(0, 2)); await h.close(); }

  // ── 179r16 인쇄(검사 F160 · F016 · F019): 화면과 같은 옆 배치 · A3 가로 폭 안 · PO 하나 = 한 쪽 ──
  const pdfN = async () => { const b = (await p.pdf({ preferCSSPageSize: true, printBackground: true })).toString('latin1'); return (b.match(/\/Type\s*\/Page\b(?!s)/g) || []).length; };
  for (const w of [1920, 1194]) {
    h = await OPEN({ viewport: { width: w, height: 1000 } }); p = h.page; await p.waitForTimeout(900);
    const c0 = await p.evaluate(() => document.querySelector('.main.board').className), n1 = await pdfN();
    await p.evaluate(() => window.dispatchEvent(new Event('beforeprint'))); await p.emulateMedia({ media: 'print' }); await p.waitForTimeout(400);
    const q = await p.evaluate(() => { const A = [...document.querySelectorAll('.apr.rdb')]; return { n: A.length, w: A.map(e => Math.round(e.getBoundingClientRect().width)), h: A.map(e => Math.round(e.getBoundingClientRect().height)), tall: document.querySelectorAll('.prtall').length, side: A.every(e => { const a = e.querySelector('.poh').getBoundingClientRect(), b = e.querySelector('.rdtk').getBoundingClientRect(); return b.left >= a.right - 1 && Math.abs(a.top - b.top) < 2; }), bg: getComputedStyle(document.querySelector('.bscroll')).backgroundColor, cb: [...document.querySelectorAll('.rdtk .ln>input[type=checkbox]')].every(e => getComputedStyle(e).display !== 'none') }; });
    await p.emulateMedia({ media: null }); await p.evaluate(() => window.dispatchEvent(new Event('afterprint'))); await p.waitForTimeout(400);
    const c1 = await p.evaluate(() => [document.querySelector('.main.board').className, document.documentElement.classList.contains('prn')]);
    ok(q.w.every(x => x <= 1527) && q.side && q.bg === 'rgb(255, 255, 255)' && q.cb && n1 <= q.n + 1 && c1[0] === c0 && !c1[1], '인쇄(' + w + '): 정보 표 | 할 일 옆으로 · 폭 ' + q.w[0] + ' · 흰 종이 · 체크 칸 · PO ' + q.n + '개 = ' + n1 + '쪽 · 끝나면 화면 그대로', { q, n1, c0, c1 });
    await p.locator('button:has-text("프레젠테이션")').first().click(); await p.waitForTimeout(700); const n2 = await pdfN(), pr2 = await p.evaluate(() => document.documentElement.classList.contains('pres'));
    ok(n2 === n1 && pr2, '인쇄(' + w + ' · 프레젠테이션에서): 같은 ' + n2 + '쪽 · 끝나면 프레젠테이션 그대로', { n1, n2, pr2 });
    ok(h.errors.length === 0, '인쇄(' + w + '): 콘솔 오류 없음', h.errors.slice(0, 2)); await h.close();
  }
  // ── 179r16 올림 단추(검사 F074): 글 위에 있는 동안은 글을 안 덮고, 글 오른쪽으로 가면 뜸 ──
  h = await OPEN({ viewport: { width: 1536, height: 1000 } }); p = h.page; await p.waitForTimeout(900);
  { const vis = (l) => l.evaluate(e => { const x = e.querySelector(':scope>.tx'), g = document.createRange(); g.selectNodeContents(x); const B = [...e.querySelectorAll(':scope>.tail button')].filter(b => b.getBoundingClientRect().width && getComputedStyle(b).visibility === 'visible').map(b => b.getBoundingClientRect()); return { n: B.length, cov: B.some(b => [...g.getClientRects()].some(q => q.right > b.left + 2 && q.left < b.right - 2 && q.bottom > b.top + 3 && q.top < b.bottom - 3)) }; });
    const ids = await p.evaluate(() => [...document.querySelectorAll('.rdtk .ln[data-id]')].slice(0, 14).map(e => e.getAttribute('data-id'))); let cov = 0, back = 0, tot = 0;
    for (const id of ids) { const l = p.locator('.rdtk .ln[data-id="' + id + '"]').first(); await l.scrollIntoViewIfNeeded(); const g = await l.evaluate(e => { const x = e.querySelector(':scope>.tx'), B = [...e.querySelectorAll(':scope>.tail button')].filter(b => b.getBoundingClientRect().width); if (!x || !B.length) return null; const r = x.getBoundingClientRect(), b = B[B.length - 1].getBoundingClientRect(); return [r.left + 8, r.top + 9, b.right - 8, (b.top + b.bottom) / 2]; }); if (!g) continue; tot++;
      await p.mouse.move(2, 2); await p.mouse.move(g[0], g[1]); await p.waitForTimeout(230); if ((await vis(l)).cov) cov++; await p.mouse.move(g[2] + 12, g[3], { steps: 4 }); await p.mouse.move(g[2], g[3], { steps: 3 }); await p.waitForTimeout(230); if ((await vis(l)).n) back++; }
    ok(tot > 3 && cov === 0 && back === tot, '올림 단추: 글 위에선 글을 덮는 줄 0 / ' + tot + ', 오른쪽 끝으로 가면 전부 뜸(' + back + ')'); const bg = await p.evaluate(() => [...document.querySelectorAll('.apr.rdb select.pgsel.bang')].filter(e => e.offsetParent && !/^\d+px/.test(getComputedStyle(e).backgroundPosition)).map(e => e.className)); ok(bg.length === 0, '고르는 칸의 느낌표는 늘 글 왼쪽(옆 칸 것으로 안 보임)', bg); ok(h.errors.length === 0, '올림 단추: 콘솔 오류 없음', h.errors.slice(0, 2)); await h.close(); }

  // ── 179r16 칸 이동(검사 F214 · F216): ↑ ↓ = 화면에서 정말 위 · 아래 칸, 세 단이면 같은 단 안에서만 ──
  for (const w of [3440, 1366]) { h = await OPEN({ viewport: { width: w, height: 1000 } }); p = h.page; await p.waitForTimeout(900);
    const bad = [], n = await p.evaluate(() => { const b = document.querySelector('.apr.rdb .poh .pob1'); window.__C = [...b.querySelectorAll('textarea.apf,input.pgi,textarea.pgi,select.pgi')].filter(x => x.offsetParent && !x.readOnly && !x.disabled); return Math.min(26, __C.length); }); let mv = 0;
    for (let i = 0; i < n; i++) for (const k of ['ArrowDown', 'ArrowUp']) { await p.evaluate(i => { const x = window.__x = __C[i], a = document.activeElement; if (a && a !== x) a.blur(); x.scrollIntoView({ block: 'center' }); x.focus({ preventScroll: true }); }, i); await p.keyboard.press(k);
      const r = await p.evaluate(dn => { const x = __x, y = document.activeElement, a = x.getBoundingClientRect(), b = y.getBoundingClientRect(), pl = e => { const q = e.closest('.pob'); return q ? q.getBoundingClientRect().left : 0; }; if (y === x || y === document.body) return ''; return (dn ? b.top < a.bottom - 2 : b.bottom > a.top + 2) || pl(y) && Math.abs(pl(y) - pl(x)) > 40 ? x.getAttribute('data-fk') + ' → ' + y.getAttribute('data-fk') : 1; }, k === 'ArrowDown'); if (r === 1) mv++; else if (r) bad.push(k + ' ' + r); }
    ok(mv > n && bad.length === 0, '칸 이동(' + w + '): 기본 칸 ' + n + '개에서 ↑ ↓ = 바로 위 · 아래 칸, 옆 단으로 안 튐', bad.slice(0, 5)); ok(h.errors.length === 0, '칸 이동(' + w + '): 콘솔 오류 없음', h.errors.slice(0, 2)); await h.close(); }

  // ── 181r18 프레젠테이션 = Dashboard 와 같은 배치(검사 F200) · 다른 탭 머리 줄(F198) · 금주 변경사항 계층(F204) ──
  for (const [w, hh] of [[1920, 1000], [1194, 834]]) { h = await OPEN({ viewport: { width: w, height: hh }, touch: w < 1300 }); p = h.page; await p.waitForTimeout(900); await p.locator('button:has-text("프레젠테이션"):visible').first().click(); await p.waitForTimeout(700);
    const M = () => p.evaluate(() => { const b = document.querySelector('.bscroll'), r = document.querySelector('.apr.rdb'), bg = q => { const e = r.querySelector(q); return e ? getComputedStyle(e).backgroundColor : ''; }; return { cls: document.querySelector('.main').className, over: b.scrollWidth - b.clientWidth, w: Math.round(r.getBoundingClientRect().width), side: r.querySelector('.rdtk').getBoundingClientRect().left >= r.querySelector('.poh').getBoundingClientRect().right - 2, lot: bg('.aplot>.apl0'), hd: bg('.pomhd'), ro: [...r.querySelectorAll('input:not([type=checkbox]),textarea')].every(e => e.readOnly), add: [...r.querySelectorAll('.apq,.poadd,.pohx')].some(e => e.offsetParent), pow: [...r.querySelectorAll('.pow')].some(e => e.offsetHeight) }; });
    const a = await M(); ok(/rdon rds/.test(a.cls) && a.over <= 1 && a.side && a.lot === 'rgb(215, 214, 212)' && a.hd === a.lot && a.ro && !a.add && !a.pow, '프레젠테이션(' + w + '): 정보 표 | 할 일 옆으로 · 같은 헤딩 계층 · 읽기 전용 · 넘침 없음', a);
    const bar = await p.evaluate(() => [Math.round(innerWidth - document.querySelector('.presbar .presx').getBoundingClientRect().right), Math.round(document.querySelector('.presbar .presttl').getBoundingClientRect().left), document.documentElement.classList.contains('presnw') ? 8 : 12]); ok(bar[0] === bar[2] && bar[1] < 20, '프레젠테이션(' + w + '): 위쪽 줄 = 아래 종이 양쪽 끝에 맞음', bar);
    await p.locator('.presrl').click(); await p.waitForTimeout(600); const b = await M(); await p.locator('.presrl').click(); await p.waitForTimeout(600); const c = await M(); ok(b.w >= a.w && b.over <= 1 && c.w === a.w && c.over <= 1, '프레젠테이션(' + w + '): 목록을 접었다 펴도 표가 화면 안', [a.w, b, c]);
    ok(h.errors.length === 0, '프레젠테이션(' + w + '): 콘솔 오류 없음', h.errors.slice(0, 2)); await h.close(); }
  for (const w of [1920, 360]) { h = await OPEN({ viewport: { width: w, height: 760 }, touch: w < 400 }); p = h.page; await p.waitForTimeout(900); const g = p.locator('.apr .pogoal textarea').first(); await g.click(); await p.keyboard.press('End'); await p.keyboard.type(' 더'); await p.keyboard.press('Enter'); await p.waitForTimeout(300); await p.keyboard.press('Escape'); await p.keyboard.press('Escape');
    const T = {}; for (const t of ['duty', 'spec', 'pjt', 'memo', 'chg']) { await p.evaluate(t => document.querySelector('.ctabs .ctab[data-tab="' + t + '"]').click(), t); await p.waitForTimeout(300); T[t] = await p.evaluate(() => [...document.querySelectorAll('.dutyh,.spech>.specc,.mpjh>*,.memoh>.memoc,.wkcoh,.wkpoh')].filter(e => e.offsetParent).map(e => getComputedStyle(e).backgroundColor).filter((x, i, a) => a.indexOf(x) === i).join(' ')); }
    const ink = 'rgb(36, 35, 31)', l3 = 'rgb(215, 214, 212)', f = await p.evaluate(() => [...document.querySelectorAll('.wkf')].map(e => Math.round(e.getBoundingClientRect().width)));
    ok(T.duty === ink && T.pjt === l3 && T.chg === ink + ' ' + l3 && (w < 700 || T.spec === ink && T.memo === ink), '탭 표 머리(' + w + '): 업무 분장 · 제품 스펙 · Memo = 먹색, Major PJT 열 이름 = 옅은 머리, 금주 변경사항 = 업체 먹색 → PO 옅은 면', T); ok(f.length && f.every(x => x > 150), '금주 변경사항(' + w + '): 값 칸이 세로로 안 섬', f);
    ok(h.errors.length === 0, '탭 표 머리(' + w + '): 콘솔 오류 없음', h.errors.slice(0, 2)); await h.close(); }

  // ── 181r18 칸을 고치던 중 폴드를 접거나 화면을 돌려도 바로 새 배치 · 치던 글 그대로(검사 F107) / 고칠 때 글 칸이 안 좁아짐(F222) ──
  for (const [w, hh, w2, h2, want] of [[752, 835, 360, 740, 'rdp'], [1194, 834, 834, 1194, 'rdv']]) for (const what of ['.apr .pogoal textarea', '.rdtk .ln[data-id] .tx']) { h = await OPEN({ viewport: { width: w, height: hh }, touch: true }); p = h.page; await p.waitForTimeout(900); await p.locator(what).nth(1).tap(); await p.waitForTimeout(250); await p.keyboard.press('End'); await p.keyboard.type(' 치던글'); await p.setViewportSize({ width: w2, height: h2 }); await p.waitForTimeout(600);
    const r = await p.evaluate(() => { const a = document.activeElement; return [document.querySelector('.main').className, a.value || '', a.selectionStart, Math.round(document.querySelector('.rdtk').getBoundingClientRect().right) <= innerWidth + 1]; }); await p.keyboard.type('더'); await p.locator('.ctabs').first().tap({ position: { x: 2, y: 2 } }).catch(() => {}); await p.evaluate(() => document.activeElement.blur()); await p.waitForTimeout(300);
    ok(r[0].includes(want) && /치던글$/.test(r[1]) && r[2] === r[1].length && r[3] && /치던글더/.test(JSON.stringify(await h.doc())), w + ' → ' + w2 + ': ' + (/tx/.test(what) ? '할 일' : 'PO 목표') + '를 치던 중에도 새 배치 · 글 · 커서 그대로 · 저장됨', r); ok(h.errors.length === 0, w + ' → ' + w2 + ': 콘솔 오류 없음', h.errors.slice(0, 2)); await h.close(); }

  // ── 182r19 크기마다: 창을 반으로 쪼개도(960) 할 일은 옆 · 번호 딱지도 같이 줄어듦 · 2560 은 할 일 600 · 할 일이 길면 표 아래 빈 자리는 종이가 아님(검사 F047 F048 F051 F052) ──
  for (const [w, want, tk] of [[960, 'rds', 300], [900, 'rds', 300], [1920, 'rds', 460], [2560, 'rds', 600], [3440, 'rd2', 600]]) { h = await OPEN({ viewport: { width: w, height: 1000 } }); p = h.page; await p.waitForTimeout(900);
    const r = await p.evaluate(() => { const m = document.querySelector('.main.board'), s = document.querySelector('.bscroll'), a = document.querySelector('.apr.rdb'), q = a.querySelector('.poh'), t = a.querySelector('.rdtk'), b = a.querySelector('.pono b').getBoundingClientRect(), hd = a.querySelector('.pohd').getBoundingClientRect(); return { cls: m.className, over: s.scrollWidth - s.clientWidth, cut: q.scrollWidth - q.clientWidth, side: t.getBoundingClientRect().left >= q.getBoundingClientRect().right - 2, tk: Math.round(t.getBoundingClientRect().width), no: b.top >= hd.top && b.bottom <= hd.bottom, bg: [getComputedStyle(a).backgroundColor, getComputedStyle(q).backgroundColor] }; });
    ok(r.cls.includes(want) && r.over <= 1 && r.cut <= 1 && r.side && Math.abs(r.tk - tk) <= 1 && r.no && r.bg[0] !== r.bg[1] && r.bg[1] === 'rgb(255, 255, 255)', '창 ' + w + ': 정보 표 | 할 일(' + r.tk + ') 옆으로 · 안 잘림 · 번호 딱지 = 머리 줄 안', r); ok(h.errors.length === 0, '창 ' + w + ': 콘솔 오류 없음', h.errors.slice(0, 2)); await h.close(); }
  // ── 182r19 프레젠테이션 = 폴드 · 세로 아이패드에서도(검사 F083 F098): 읽히는 크기 · 목록은 겹쳐 뜨고 고르면 닫힘 ──
  for (const [w, hh] of [[752, 835], [360, 740], [834, 1194]]) { h = await OPEN({ viewport: { width: w, height: hh }, touch: true }); p = h.page; await p.waitForTimeout(900); await p.locator('button:has-text("프레젠테이션"):visible').first().tap(); await p.waitForTimeout(700);
    const M = () => p.evaluate(() => { const s = document.querySelector('.bscroll'), R = document.querySelector('.main>.rail'), x = document.querySelector('.presx').getBoundingClientRect(); return { iw: innerWidth, over: s.scrollWidth - s.clientWidth, row: Math.round(document.querySelector('.apr.rdb').getBoundingClientRect().width), rail: getComputedStyle(R).display !== 'none' && R.getBoundingClientRect().width > 100, x: [Math.round(x.width), Math.round(x.height), x.right <= innerWidth] }; });
    const a = await M(); await p.locator('.presrl').tap(); await p.waitForTimeout(300); const b = await M(); await p.locator('.rail .rco .ri').nth(1).tap(); await p.waitForTimeout(500); const c = await M(); await p.locator('.presx').tap(); await p.waitForTimeout(500);
    ok(a.iw === w && a.over <= 1 && a.row > w * .88 && !a.rail && a.x[1] >= 30 && a.x[2] && b.rail && b.row === a.row && !c.rail && await p.evaluate(() => !document.documentElement.classList.contains('pres')), '프레젠테이션(' + w + '): 기기 폭 그대로 · 목록은 겹쳐 떴다 고르면 닫힘 · 닫기 ' + a.x[0] + '×' + a.x[1], [a, b, c]); ok(h.errors.length === 0, '프레젠테이션(' + w + '): 콘솔 오류 없음', h.errors.slice(0, 2)); await h.close(); }
  // ── 182r19 긴 이름을 치는 동안 칸이 바로 넓어짐(F184) · "직접 입력" 글 칸은 어느 칸이나 줄바꿈(F185) ──
  h = await OPEN({ viewport: { width: 1920, height: 1000 } }); p = h.page; await p.waitForTimeout(900);
  { const m = p.locator('.poh .pomm').first(), W = () => m.evaluate(e => [Math.round(e.getBoundingClientRect().width), Math.round(e.getBoundingClientRect().height)]), w0 = await W(); await m.click(); await p.keyboard.press('Control+a'); await p.keyboard.type('Alpha test chiller dual channel remote box long name'); await p.waitForTimeout(80); const w1 = await W(); await p.keyboard.press('Escape'); await p.waitForTimeout(150); const w2 = await W(); await p.keyboard.press('Escape'); await m.click(); await p.keyboard.press('Control+a'); await p.keyboard.type('Alpha test chiller dual channel remote box long name'); await p.keyboard.press('Enter'); await p.waitForTimeout(250); const w3 = await W();
    ok(w1[0] > w0[0] + 40 && w2[0] === w0[0] && w3[0] === w1[0] && w3[1] === w1[1], '긴 모델명: 치는 동안 = 저장한 뒤 같은 폭 · Esc 면 원래 폭', [w0, w1, w2, w3]); await p.keyboard.press('Escape'); await p.keyboard.press('Escape');
    const d = await h.doc(), co = d.companies.find(x => !x.del).id, base = { u: 1, companyId: co, kind: 'voy', tplId: 'tpl-order', stage: 'won', date: '', desc: '', ref: '', order: 90, closed: false, steps: [] }; await h.close();
    d.cases.push(Object.assign({}, base, { id: 'own1', name: '4500077001', pjPo: '4500077001', pjKind: 'chi', pjMods: [{ m: 'MX-1', q: '1', ch: '2', mt: 'Tool A', chL: ['Top', 'Bottom(ESC)'] }], pjTool: 'Tool A', pjTools: [{ t: 'Tool A', p: 'CVD', s: 'TEOS Oxide' }], pjProc: 'CVD' }), Object.assign({}, base, { id: 'own1l0', kind: 'lot', tplId: 'tpl-lot', parent: 'own1', name: '1차', model: 'MX-1', qty: '1', pjShip: '2026-12-02', pjShipDone: '1', pjInco: 'DAP', mode: 'sea', order: 91 }), Object.assign({}, base, { id: 'own2', name: '4500077002', pjPo: '4500077002', pjKind: 'scr', pjMods: [{ m: 'SC-1', q: '1', mt: 'Tool B' }], pjTool: 'Tool B', pjTools: [{ t: 'Tool B', p: 'CVD', s: '', sp: 'TEOS Oxide' }], pjProc: 'CVD', order: 92 }));
    h = await OPEN({ doc: d, viewport: { width: 1920, height: 1000 } }); p = h.page; await p.waitForTimeout(900);
    const bad = []; for (const c of ['pots', 'pochchL', 'potkc', 'pomwsel']) { const q = p.locator('.poh select.' + c).first(); if (!await q.count()) { bad.push(c + ' 없음'); continue; } const fk = await q.getAttribute('data-fk'); await q.selectOption({ label: '직접 입력' }); await p.waitForTimeout(200); await p.keyboard.type('Zeta long value that should wrap inside'); await p.waitForTimeout(80); const r = await p.locator('[data-fk="' + fk + '"]').evaluate(e => [e.tagName, e.scrollWidth - e.clientWidth, e.scrollHeight - e.clientHeight]); await p.keyboard.press('Enter'); await p.waitForTimeout(250); const s = await p.locator('[data-fk="' + fk + '"]').evaluate(e => [e.tagName, e.value]); await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); if (r[0] !== 'TEXTAREA' || r[1] > 2 || r[2] > 2 || s[0] !== 'SELECT' || !/^Zeta long/.test(s[1])) bad.push([c, r, s]); }
    ok(!bad.length, '직접 입력(공정 · 채널 위치 · 운송사 · 방식): 치는 동안 다 보임 · Enter = 저장하고 고르는 칸으로', bad); ok(h.errors.length === 0, '직접 입력: 콘솔 오류 없음', h.errors.slice(0, 2)); await h.close(); }

  // ── 183r20 긴 단가(F237): 어느 폭에서나 단가 · 금액이 한 줄로 다 보이고 비고와 안 겹침 · 아이패드 · 펼친 폴드는 비고가 금액 오른쪽(F240) · 체크 칸 옆을 눌러도 체크(F138) ──
  for (const [w, hh, t] of [[1920, 1000, 0], [1194, 834, 1], [960, 900, 0], [752, 835, 1], [360, 740, 1]]) {
    h = await OPEN({ viewport: { width: w, height: hh }, touch: !!t }); p = h.page; await p.waitForTimeout(900);
    const pos = () => p.evaluate(() => { const P = [...document.querySelectorAll('.poh')].find(x => x.querySelector('.pomup') && !x.classList.contains('rdx')), m = P.querySelector('.pomc'), a = m.querySelector('.pomm').getBoundingClientRect(), x = m.querySelector('.pomx').getBoundingClientRect(), e = m.querySelector('.poar'), l = P.querySelector('.rdmh .h-x'); return { note: x.top < a.bottom && x.left > a.right, lab: !!(l && l.checkVisibility()), bg: getComputedStyle(e).backgroundColor, gh: getComputedStyle(P.querySelector('.pomhd')).backgroundColor }; });
    const n0 = await pos(); if (w !== 1920) ok(n0.note === (w >= 700 && w !== 960) && n0.lab === n0.note && n0.bg === n0.gh, w + ': 비고 자리 = ' + (n0.note ? '금액 오른쪽' : '아랫줄') + ' · "물리는 Main Tool" 머리 면 = 우리 장비와 같음', n0);
    const u = p.locator('.poh .pomup').first(), fk = await u.getAttribute('data-fk'); await u.scrollIntoViewIfNeeded(); await u.click(); await p.keyboard.press('Control+a'); await p.keyboard.type('1234567.89'); await p.keyboard.press('Enter'); await p.waitForTimeout(350);
    const r = await p.evaluate(fk => { const e = document.querySelector('[data-fk="' + fk + '"]'), P = e.closest('.poh'), m = e.closest('.pomc'), s = m.querySelector('.posub'), c = document.createRange(); c.selectNodeContents(s); const b = c.getBoundingClientRect(), x = m.querySelector('.pomx').getBoundingClientRect(), pb = P.getBoundingClientRect(), ub = e.getBoundingClientRect(), sc = document.querySelector('.bscroll'); return { v: e.value, cut: e.scrollWidth - e.clientWidth, amt: s.textContent, inside: b.right <= pb.right, sub: ub.right <= b.left + 1, hit: Math.min(b.right, x.right) - Math.max(b.left, x.left) > 1 && Math.min(b.bottom, x.bottom) - Math.max(b.top, x.top) > 3, over: sc.scrollWidth - sc.clientWidth }; }, fk);
    ok(r.v === '1,234,567.89' && r.cut <= 1 && r.inside && r.sub && !r.hit && r.over <= 0, w + ': 긴 단가 · 금액 한 줄로 다 보임(' + r.amt + ')', r);
    if (t) { const c = p.locator('.ln[data-id]>input[type=checkbox]:not(:checked)').nth(1); await c.scrollIntoViewIfNeeded(); await p.waitForTimeout(150); const b = await c.boundingBox(), n = () => p.locator('.ln[data-id]>input[type=checkbox]:checked').count(), k0 = await n(); await p.touchscreen.tap(b.x - 4, b.y + 15); await p.waitForTimeout(500); ok(await n() === k0 + 1 && await p.locator('.tedit').count() === 0, w + ': 체크 칸 살짝 옆을 눌러도 체크'); }
    ok(!h.errors.length, w + ' 긴 단가: 콘솔 오류 없음', h.errors); await h.close();
  }

  // ── 홈 화면에 추가: 새 주소는 제 manifest(시작 주소 = 새 주소) ──
  for (const [d, ic] of [['', /^icon-/], ['new', /^\.\.\/icon-/]]) { const fs2 = require('fs'), path2 = require('path'), nd = path2.join(__dirname, '..', 'suju', d), mf = JSON.parse(fs2.readFileSync(path2.join(nd, 'manifest.webmanifest'), 'utf8')), ix = fs2.readFileSync(path2.join(nd, 'index.html'), 'utf8'), sw = fs2.readFileSync(path2.join(nd, 'sw.js'), 'utf8');
    ok(mf.start_url === './' && mf.scope === './' && mf.name === '수주 보드' && mf.icons.every(i => ic.test(i.src)) && /href="manifest\.webmanifest"/.test(ix) && !/\.\.\/manifest/.test(ix + sw), '홈 화면에 추가: suju/' + d + ' 의 manifest = 제 것(시작 주소 ./)', mf); }

  // ── 넓은 폰(.rdv): 폴드 펼친 폭 ──
  for (const [w, hh] of [[752, 835], [690, 829]]) {
    h = await OPEN({ viewport: { width: w, height: hh }, touch: true, dsf: 2 }); p = h.page; await p.waitForTimeout(900);
    const v0 = await p.evaluate(() => { const m = document.querySelector('.main.board'), r = document.querySelector('.apr.rdb'), P = r.querySelector('.poh'), fs = (e) => e ? getComputedStyle(e).fontSize : ''; return { cls: m.className.replace(/main board sj nb ap /, ''), over: document.documentElement.scrollWidth - innerWidth, vp: document.querySelector('meta[name=viewport]').content, no: fs(r.querySelector('.pohd textarea.popon, .pohd .aptn')), val: fs(r.querySelector('.pomc .pomm')), task: fs(r.querySelector('.rdtk .ln .tx')), open: !r.classList.contains('fp'), inner: [P.scrollWidth, P.clientWidth] }; });
    ok(/rdv/.test(v0.cls) && /device-width/.test(v0.vp) && v0.over <= 0 && v0.val === '13px' && v0.task === '13px' && v0.open && v0.inner[0] <= v0.inner[1] + 1, '넓은 폰 ' + w + ': 글씨 그대로(값 ' + v0.val + ' · 할 일 ' + v0.task + ') · 정보 표 펼침 · 옆으로 미는 곳 없음 · 화면은 안 넘침', v0);
    ok(h.errors.length === 0, '넓은 폰 ' + w + ': 콘솔 오류 없음', h.errors.slice(0, 2)); await h.close();
  }

  // ── 폰 ──
  h = await OPEN({ viewport: { width: 360, height: 780 }, touch: true, dsf: 3 }); p = h.page; await p.waitForTimeout(1000);
  const P = (f, a) => p.evaluate(f, a);
  let ph = await P(() => { const r = document.querySelector('.apr.rdb'), S = r.querySelector('.poh'), hd = r.querySelector('.pohd').getBoundingClientRect(); return { cls: document.querySelector('.main.board').className, vp: document.querySelector('meta[name=viewport]').content, over: document.documentElement.scrollWidth - innerWidth, fs: getComputedStyle(document.querySelector('.rdtk .ln .tx')).fontSize, open: !r.classList.contains('fp'), tasks: document.querySelectorAll('.apr.rdb .rdtk .ln').length, inner: [S.scrollWidth, S.clientWidth], hd: [Math.round(hd.left), Math.round(hd.width)],
    thin: [...document.querySelectorAll('.apr.rdb .rdtk .ln .tx')].filter(e => e.offsetParent && e.getBoundingClientRect().width < 80).length }; });
  ok(/rdp/.test(ph.cls) && /device-width/.test(ph.vp) && ph.over <= 0 && ph.fs === '13px' && ph.open && ph.tasks > 0, '폰 360: 폰 배치 · 기기 폭 그대로 · 옆으로 안 넘침 · 할 일 글씨 ' + ph.fs + ' · 정보 표 펼침', ph);
  ok(ph.inner[0] <= ph.inner[1] + 1 && ph.hd[1] <= ph.inner[1] + 1 && ph.thin === 0, '폰 360: 정보 표가 폭에 맞음(옆으로 미는 곳 없음 ' + ph.inner[0] + ' / ' + ph.inner[1] + ') · 머리 줄은 화면 폭 · 찌그러진 할 일 줄 없음', ph);
  const out = await P(() => { const o = []; document.querySelectorAll('.apr.rdb>.poh').forEach((poh) => { const pb = poh.getBoundingClientRect(); poh.querySelectorAll('*').forEach((e) => { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.display === 'contents' || cs.visibility === 'hidden' || e.closest('svg')) return; const r = e.getBoundingClientRect(); if (r.width && r.height && (r.right > pb.right + 0.6 || r.left < pb.left - 0.6)) o.push(e.className + ' ' + Math.round(r.left - pb.left) + '~' + Math.round(r.right - pb.left) + '/' + Math.round(pb.width)); }); }); return o.slice(0, 6); });
  ok(out.length === 0, '폰 360: 정보 표의 모든 칸이 카드 안(밖으로 나간 칸 없음)', out);
  const lab = await P(() => { const r = document.querySelector('.apr.rdb'), g = (q, ps) => { const e = r.querySelector(q); return e ? getComputedStyle(e, ps || null) : null; }; const k = g('.pomc .pomhl>.poc.pomcl>.pok'), l1 = g('.poln:not(.poh0)>.trkc[data-f="pjShip"]', '::before'), mh = g('.rdmh'), mt = g('.pomc>.poar>em'); return { k: k && k.display, lot: l1 && l1.content, mh: mh && mh.display, mt: mt && mt.display }; });
  ok(lab.k === 'block' && /출하일/.test(lab.lot || '') && lab.mh === 'none' && lab.mt === 'block', '폰: 칸마다 이름표(모델명 위 · 항차 칸 위 · "물리는 Main Tool")', lab);
  const cdp = await p.context().newCDPSession(p), S = () => P(() => visualViewport.scale);
  const blk = async () => { const { result } = await cdp.send('Runtime.evaluate', { expression: 'document' }); const { listeners } = await cdp.send('DOMDebugger.getEventListeners', { objectId: result.objectId }); return listeners.filter(l => /^(touch(start|move)|gesture)/.test(l.type) && !l.passive).map(l => l.type); };
  const bl = await blk(); ok(bl.length === 0, '폰: 확대를 막는 손가락 처리 없음', bl);
  const F = async (t, d) => { const s = await S(); await cdp.send('Input.dispatchTouchEvent', { type: t, touchPoints: d ? [{ x: 180 / s, y: (400 - d) / s, id: 0 }, { x: 180 / s, y: (400 + d) / s, id: 1 }] : [] }); };
  await F('touchStart', 30); for (let d = 40; d <= 150; d += 10) await F('touchMove', d); await F('touchEnd', 0); await p.waitForTimeout(400);
  const sc1 = await S(); ok(sc1 > 1.5, '폰: 두 손가락 확대 됨(' + sc1.toFixed(2) + '배)');
  const V = () => P(() => [visualViewport.offsetLeft, visualViewport.offsetTop]), D = async (t, x, y) => cdp.send('Input.dispatchTouchEvent', { type: t, touchPoints: x ? [{ x: x / sc1, y: y / sc1, id: 0 }] : [] });
  const pan = async () => { await D('touchStart', 300, 150); for (let i = 1; i <= 10; i++) await D('touchMove', 300 - i * 20, 150); await D('touchEnd'); await p.waitForTimeout(400); };
  const sl = () => P(() => document.querySelector('.apr.rdb .poh').scrollLeft);
  const v0 = await V(), s0 = await sl(); await pan(); const v1 = await V(), s1 = await sl();
  ok(v1[0] > v0[0] + 40 || s1 > s0 + 40, '폰: 키운 채 한 손가락으로 옆으로 밀림(화면 ' + v0.map(Math.round) + ' → ' + v1.map(Math.round) + ' · 정보 표 ' + Math.round(s0) + ' → ' + Math.round(s1) + ')');
  await F('touchStart', 150); for (let d = 140; d >= 20; d -= 10) await F('touchMove', d); await F('touchEnd', 0); await p.waitForTimeout(400);
  ok(await S() < sc1 - 0.5, '폰: 두 손가락으로 다시 줄어듦(' + (await S()).toFixed(2) + ')');
  await F('touchStart', 150); for (let d = 140; d >= 20; d -= 10) await F('touchMove', d); await F('touchEnd', 0); await p.waitForTimeout(400);
  await p.locator('.main.board>.rail .rgrip').first().tap(); await p.waitForTimeout(500);
  ok(await P(() => document.documentElement.classList.contains('railpeek') && document.querySelector('.rail .ri') && document.querySelector('.rail').getBoundingClientRect().width > 200), '폰: 왼쪽 띠를 누르면 목록이 겹쳐 뜸');
  await p.locator('.rail [data-a="goCo"][data-id]:not([data-id=""])').first().tap(); await p.waitForTimeout(600);
  ok(await P(() => !document.documentElement.classList.contains('railpeek') && !!document.querySelector('.bstick')), '폰: 업체를 고르면 목록이 닫히고 그 업체 화면');
  await p.locator('.ctab', { hasText: 'Memo' }).first().tap(); await p.waitForTimeout(900);
  const mmo = await P(() => { const t = document.querySelector('.memot'), b = t && t.getBoundingClientRect(); return { vp: document.querySelector('meta[name=viewport]').content, w: b && Math.round(b.right), iw: innerWidth, over: document.documentElement.scrollWidth - innerWidth, h2: Math.round(document.querySelector('.btitle>h2.big').getBoundingClientRect().height) }; });
  ok(/device-width/.test(mmo.vp) && mmo.w <= mmo.iw && mmo.over <= 0 && mmo.h2 < 40, '폰: 다른 탭(Memo)도 기기 폭 그대로(PC 화면으로 줄이지 않음) · 표가 화면 안 · 제목 한 줄', mmo);
  await P(() => { localStorage.setItem('hcpcv', '1'); }); await p.reload(); await p.waitForTimeout(1200);
  const pv = await P(() => ({ vp: document.querySelector('meta[name=viewport]').content, iw: innerWidth, cls: (document.querySelector('.main') || {}).className })); await P(() => { localStorage.setItem('hcpcv', '0'); });
  ok(/device-width/.test(pv.vp) && pv.iw < 500, '폰: 옛 앱에서 켠 "PC 버전" 기억(hcpcv 1)이 있어도 새 디자인은 폰 폭 그대로 열림', pv);
  await p.locator('.ctab', { hasText: 'Dashboard' }).first().tap(); await p.waitForTimeout(900);
  ok(/device-width/.test(await P(() => document.querySelector('meta[name=viewport]').content)) && await P(() => /rdp/.test(document.querySelector('.main.board').className)), '폰: Dashboard 로 돌아오면 다시 폰 배치');
  const pb = p.locator('.pcvbar.rdpcv button'); ok(await pb.count() === 1, '폰: 맨 아래 "PC 화면으로 보기" 있음');
  if (await pb.count()) { await pb.scrollIntoViewIfNeeded(); await pb.tap(); await p.waitForTimeout(900); ok(/width=1536/.test(await P(() => document.querySelector('meta[name=viewport]').content)) && await P(() => /rds/.test(document.querySelector('.main.board').className)), '폰: "PC 화면으로 보기" = 모니터 배치를 줄여서'); }
  ok(h.errors.length === 0, '콘솔 오류 없음(폰)', h.errors.slice(0, 3)); await h.close();
  console.log(bad ? '\n실패 ' + bad + '개' : '\n모두 통과');
})().catch(e => { console.log('✗ 스크립트 오류', String(e && e.stack || e).slice(0, 600)); process.exit(1); });

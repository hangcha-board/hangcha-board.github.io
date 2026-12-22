// node test-rd.js  → 새 디자인(suju/new/) 핵심 동작 확인. 가짜 자료(seed 'sj')만 씀. 실패는 ✗ 로 적고 끝에 개수.
const H = require('./harness.js');
let bad = 0; const ok = (c, m, x) => { console.log((c ? '✓ ' : '✗ ') + m + (c || x === undefined ? '' : '  → ' + JSON.stringify(x))); if (!c) bad++; };
const NOW = '2026-12-22T18:30:00+09:00';
(async () => {
  let h = await H.open({ suju: true, rd: true, seed: 'sj', now: NOW, ap: true, tkp: true, fullMenu: false, viewport: { width: 1920, height: 1080 } });
  let p = h.page; const Z = (n) => p.waitForTimeout(n || 350); await Z(900);
  const E = (f, a) => p.evaluate(f, a);
  const st = await E(() => { const m = document.querySelector('.main.board'), R = [...document.querySelectorAll('.apr.rdb')]; return { cls: m.className, rows: R.length, sum: R.every(r => r.classList.contains('fp') && !r.classList.contains('ft')), tw: m.style.getPropertyValue('--rd-tw'), z: m.style.getPropertyValue('--rd-z'), sw: document.querySelector('.bscroll').scrollWidth - document.querySelector('.bscroll').clientWidth, on: [...document.querySelectorAll('.rdvb.on')].map(b => b.getAttribute('data-v')).join() }; });
  ok(/rdon rds/.test(st.cls) && st.rows > 0 && st.sum && st.on === '2', '1920 처음 모양 = 요약 보기(정보 표 접힘 · 할 일 펼침, P/O 줄 ' + st.rows + '개 · "할 일까지" 단추 켜짐)', st);
  ok(st.sw <= 1, '1920: 옆으로 안 넘침', st.sw);
  // 요약 보기: 머리 → 요약 한 줄 → 할 일 묶음(P/O 전체 | 항차)이 옆으로 나란히, 항차 머리에 출하 → 도착
  const sm = await E(() => { const r = document.querySelector('.apr.rdb'), b = (e) => { const x = e.getBoundingClientRect(); return [Math.round(x.left), Math.round(x.top), Math.round(x.width), Math.round(x.height)]; }, S = [...r.querySelectorAll('.apc4>.rdsec, .apc4>.aplot')]; return { g: !!r.querySelector('.rdg'), body: [...r.querySelectorAll('.poh>.pob')].some(e => e.offsetParent), secs: S.map(b), dig: b(r.querySelector('.rdg')), row: b(r), facts: (r.querySelector('.aplot .rdlh .rdlf') || {}).textContent || '', h0: b(r.querySelector('.approb'))[3], h1: b(r.querySelector('.rdlh'))[3], hint: (r.querySelector('.rdg .rdg-o') || {}).textContent || '' }; });
  ok(sm.g && !sm.body && sm.secs.length >= 2 && sm.secs.every(x => x[1] === sm.secs[0][1]) && sm.secs[1][0] > sm.secs[0][0] && sm.secs.every(x => x[2] >= 340), '요약 보기: 할 일 묶음 ' + sm.secs.length + '개가 옆으로 나란히(폭 ' + sm.secs.map(x => x[2]).join(' · ') + ')', sm.secs);
  ok(/출하/.test(sm.facts) && /도착/.test(sm.facts) && sm.h0 === sm.h1 && /정보 표/.test(sm.hint), '요약 보기: 항차 머리에 출하 → 도착(' + sm.facts.slice(0, 40) + ') · 머리 높이 같음 · 요약 줄 끝 "정보 표"', sm);
  ok(sm.row[3] < 420, '요약 보기: P/O 한 줄 높이 ' + sm.row[3] + '(화면 절반 아래)');
  await p.locator('.rdvb[data-v="0"]').click(); await Z(500);
  ok(await E(() => [...document.querySelectorAll('.apr.rdb')].every(r => !r.classList.contains('fp') && !r.classList.contains('ft')) && !!document.querySelector('.rdvb[data-v="0"].on')), '"정보 표까지" = 모든 P/O 의 정보 표 · 할 일 펼침');
  // 한 줄에 번호 · 정보 표 · 할 일이 나란히 + 머리 높이 같음
  const g = await E(() => { const r = document.querySelector('.apr.rdb'), b = (s) => { const e = s === ':scope' ? r : r.querySelector(s); const x = e.getBoundingClientRect(); return [Math.round(x.left), Math.round(x.top), Math.round(x.width), Math.round(x.height)]; }; return { no: b('.pono b'), hd: b('.poh>.pohd'), th: b('.rdtk>.rdth'), row: b(':scope') }; });
  ok(g.no[1] === g.hd[1] && g.hd[1] === g.th[1] && Math.abs(g.hd[3] - g.th[3]) <= 1 && Math.abs(g.no[3] - g.hd[3]) <= 1, '번호 · 정보 표 머리 · 할 일 머리가 한 줄(같은 높이)', g);
  // 칸에 쓰고 Enter = 저장 + 다음 칸
  const goal = p.locator('.apr.rdb textarea.pogli').first(); await goal.click(); await p.keyboard.press('Control+a'); await p.keyboard.type('스모크 목표'); await p.keyboard.press('Enter'); await Z();
  const a1 = await E(() => ({ v: document.querySelector('.apr.rdb textarea.pogli').value, fk: document.activeElement && document.activeElement.getAttribute('data-fk') }));
  ok(a1.v === '스모크 목표' && a1.fk && !/pjGoal/.test(a1.fk), 'PO 목표: Enter = 저장하고 다음 칸', a1);
  await p.keyboard.press('Escape'); await Z(150);
  // 체크 · 되돌리기
  const left = () => E(() => parseInt(document.querySelector('.apr.rdb .rdth .tkpn').textContent.replace(/\D/g, ''), 10));
  const n0 = await left(); await p.locator('.apr.rdb .rdtk .ln:not(.done) input[type=checkbox]').first().click(); await Z(); const n1 = await left();
  ok(n1 === n0 - 1, '할 일 체크 → 남은 수 ' + n0 + ' → ' + n1); await p.keyboard.press('Control+z'); await Z(); ok(await left() === n0, 'Ctrl+Z 로 체크 되돌림');
  // 줄 추가
  const ln0 = await E(() => document.querySelectorAll('.apr.rdb .rdtk .ln').length);
  const q = p.locator('.apr.rdb .rdtk .apqw textarea.apq').first(); await q.click(); await p.keyboard.type('스모크 새 줄'); await p.keyboard.press('Enter'); await Z();
  const ad = await E(() => ({ ln: document.querySelectorAll('.apr.rdb .rdtk .ln').length, has: [...document.querySelectorAll('.apr.rdb .rdtk .ln')].some(e => /스모크 새 줄/.test(e.textContent + [...e.querySelectorAll('textarea,input')].map(x => x.value).join(' '))), act: document.activeElement && document.activeElement.className }));
  ok(ad.ln === ln0 + 1 && ad.has && /apq/.test(ad.act), '쓰는 줄에서 Enter = 새 할 일 줄이 생기고 커서는 쓰는 줄에 그대로(줄 ' + ln0 + ' → ' + ad.ln + ')', ad);
  await p.keyboard.press('Escape'); await Z(150);
  // 접기
  await p.locator('.apr.rdb .poh>.pohd .apfold').first().click(); await Z();
  let f = await E(() => { const r = document.querySelector('.apr.rdb'); return { fp: r.classList.contains('fp'), g: !!r.querySelector('.rdg'), txt: (r.querySelector('.rdg') || {}).textContent, body: [...r.querySelectorAll('.poh>.pob')].some(e => e.offsetParent) }; });
  ok(f.fp && f.g && !f.body, '정보 표 접기 → 한 줄 요약: ' + (f.txt || '').slice(0, 60), f);
  await p.locator('.apr.rdb .rdth .apfold').first().click(); await Z();
  f = await E(() => { const r = document.querySelector('.apr.rdb'); return { ft: r.classList.contains('ft'), nx: (r.querySelector('.rdnx') || {}).textContent, h: Math.round(r.getBoundingClientRect().height) }; });
  ok(f.ft && f.nx && f.h < 80, '할 일 접기 → 다음 할 일 한 줄(줄 높이 ' + f.h + '): ' + (f.nx || '').slice(0, 50), f);
  await p.locator('.apr.rdb .rdg').first().click(); await Z(); await p.locator('.apr.rdb .rdnx').first().click(); await Z();
  ok(await E(() => { const r = document.querySelector('.apr.rdb'); return !r.classList.contains('fp') && !r.classList.contains('ft'); }), '요약 줄 · 다음 할 일 줄을 누르면 다시 펼침');
  await p.locator('.rdvb[data-v="1"]').click(); await Z(500);
  f = await E(() => ({ all: [...document.querySelectorAll('.apr.rdb')].every(r => r.classList.contains('fp') && r.classList.contains('ft')), keys: Object.keys((JSON.parse(localStorage.getItem('sj_ui') || '{}').fold) || {}) }));
  ok(f.all && f.keys.length && f.keys.every(k => /^r(po|tk|pp):/.test(k)), '"한 줄로" = 모두 접힘 · 접기 기억은 새 디자인 것만(' + f.keys.length + '개, 지금 앱 것 0개)', f.keys.slice(0, 4));
  await p.locator('.rdvb[data-v="2"]').click(); await Z(500);
  ok(await E(() => [...document.querySelectorAll('.apr.rdb')].every(r => r.classList.contains('fp') && !r.classList.contains('ft'))), '"할 일까지" = 요약 한 줄 + 할 일');
  await p.locator('.rdvb[data-v="0"]').click(); await Z(500);
  ok(await E(() => [...document.querySelectorAll('.apr.rdb')].every(r => !r.classList.contains('fp') && !r.classList.contains('ft'))), '"정보 표까지" = 모두 펼침');
  // 폭 끌기
  const tw0 = await E(() => parseFloat(document.querySelector('.main.board').style.getPropertyValue('--rd-tw')));
  const bx = await p.locator('.apr.rdb .rdrw').first().boundingBox(); await p.mouse.move(bx.x + 4, bx.y + 20); await p.mouse.down(); await p.mouse.move(bx.x - 96, bx.y + 30, { steps: 5 }); await p.mouse.up(); await Z(500);
  const tw1 = await E(() => ({ w: parseFloat(document.querySelector('.main.board').style.getPropertyValue('--rd-tw')), ls: localStorage.getItem('sj_rdtw'), sw: document.querySelector('.bscroll').scrollWidth - document.querySelector('.bscroll').clientWidth }));
  ok(tw1.w > tw0 + 80 && tw1.ls && tw1.sw <= 1, '할 일 경계 끌기: ' + tw0 + ' → ' + tw1.w + ' (기억 ' + tw1.ls + ' · 안 넘침)', tw1);
  await p.locator('.apr.rdb .rdrw').first().dblclick(); await Z(500);
  ok(await E(() => parseFloat(document.querySelector('.main.board').style.getPropertyValue('--rd-tw'))) === tw0, '경계 두 번 누르기 = 처음 폭');
  // 느낌표 없애기 · 다시 살리기
  const bang = p.locator('.apr.rdb .poh .pgi.bang').first(); const fk = await bang.getAttribute('data-fk'); await bang.click({ button: 'right' }); await Z();
  const mi = p.locator('.pop, .menu, .ctx').locator('text=느낌표 없애기').first(); const hasM = await mi.count();
  if (hasM) { await mi.click(); await Z(); }
  ok(hasM && await E((k) => { const e = document.querySelector('[data-fk="' + k + '"]'); return e && !e.classList.contains('bang'); }, fk), '빈 칸 우클릭 "느낌표 없애기"');
  if (hasM) { await p.locator('[data-fk="' + fk + '"]').click({ button: 'right' }); await Z(); const m2 = p.locator('text=느낌표 다시 살리기').first(); const h2 = await m2.count(); if (h2) { await m2.click(); await Z(); } ok(h2 && await E((k) => document.querySelector('[data-fk="' + k + '"]').classList.contains('bang'), fk), '"느낌표 다시 살리기"'); }
  await p.keyboard.press('Escape');
  // 업체 화면 = 붙박이 머리 밑에 붙음
  await p.locator('.rail [data-a="goCo"][data-id]:not([data-id=""])').first().click(); await Z(600);
  const co = await E(() => { const m = document.querySelector('.main.board'), s = m.querySelector('.bstick'); return { st: m.style.getPropertyValue('--rd-st'), h: s ? Math.round(s.getBoundingClientRect().height) : 0, rows: document.querySelectorAll('.apr.rdb').length }; });
  ok(co.rows > 0 && parseFloat(co.st) === co.h && co.h > 0, '업체 화면: 붙박이 머리 높이(' + co.st + ')만큼 아래에 붙음', co);
  await p.locator('.rail [data-a="goCo"][data-id=""]').first().click(); await Z(500);
  // 탭 오가기
  for (const t of ['모듈 틀', '업무 분장', '제품 스펙', 'Major PJT', '금주 변경사항', 'Memo', 'Scrap Paper', 'Dashboard']) { await p.locator('.ctab', { hasText: t }).first().click(); await Z(300); }
  ok(await E(() => document.querySelectorAll('.apr.rdb').length) > 0, '탭 7개를 돌고 Dashboard 로 돌아옴');
  // 프레젠테이션 들어갔다 나오기
  await p.locator('.pjbar .bpres').first().click(); await Z(700); const pr = await E(() => document.documentElement.classList.contains('pres')); await p.keyboard.press('Escape'); await Z(700);
  ok(pr && await E(() => !document.documentElement.classList.contains('pres') && document.querySelectorAll('.apr.rdb').length > 0), '프레젠테이션 들어갔다 Esc 로 나오면 새 배치 그대로');
  ok(h.errors.length === 0, '콘솔 오류 없음(모니터)', h.errors.slice(0, 3)); await h.close();

  // ── 폭마다 ──
  for (const [w, hh, want] of [[1740, 795, 'rds'], [1536, 864, 'rds'], [1366, 768, 'rds'], [1280, 720, 'rds'], [1024, 768, 'rdv'], [820, 1180, 'rdv'], [768, 1024, 'rdv'], [3440, 1440, 'rds'], [2560, 1440, 'rds']]) {
    h = await H.open({ suju: true, rd: true, seed: 'sj', now: NOW, ap: true, tkp: true, fullMenu: false, viewport: { width: w, height: hh } }); p = h.page; await p.waitForTimeout(900);
    const q = () => p.evaluate(() => { const m = document.querySelector('.main.board'), sc = document.querySelector('.bscroll'), r = document.querySelector('.apr.rdb'), t = r && r.querySelector('.rdtk'), b = r && r.getBoundingClientRect(), pb = sc.getBoundingClientRect(), S = [...r.querySelectorAll('.apc4>.rdsec, .apc4>.aplot')].map(e => Math.round(e.getBoundingClientRect().width)), dg = [...r.querySelectorAll('.rdg .rdgc>b')].every(e => e.scrollWidth <= e.clientWidth + 1 || e.closest('.rdg-d, .rdg-g, .rdg-m')); return { cls: m.className.replace(/main board sj nb ap /, ''), tw: m.style.getPropertyValue('--rd-tw'), z: m.style.getPropertyValue('--rd-z'), over: sc.scrollWidth - sc.clientWidth, tk: t ? Math.round(t.getBoundingClientRect().width) : 0, left: Math.round(b.left - pb.left), right: Math.round(pb.right - b.right), secs: S, dates: dg }; });
    const s0 = await q();
    ok(new RegExp(want).test(s0.cls) && s0.over <= 1 && s0.secs.length >= 2 && s0.secs.every(x => x >= 340) && s0.dates, w + '×' + hh + ' 요약 보기: ' + s0.cls + ' · 묶음 폭 ' + s0.secs.join(' · ') + ' · 날짜 안 잘림 · 안 넘침', s0);
    await p.locator('.rdvb[data-v="0"]').click(); await p.waitForTimeout(500);
    const s = await q();
    ok(new RegExp(want).test(s.cls) && s.over <= 1 && s.tk >= 300, w + '×' + hh + ' 정보 표까지: 할 일 ' + s.tk + ' · 정보 표 ' + s.z + '배 · 좌우 여백 ' + s.left + '/' + s.right + ' · 안 넘침', s);
    ok(h.errors.length === 0, w + ': 콘솔 오류 없음', h.errors.slice(0, 2)); await h.close();
  }

  // ── 넓은 폰(.rdv): 폴드 펼친 폭 · 태블릿 세로. 168r2 — 폰과 같은 뼈대(이름 줄 큰 글씨 → 요약 → 할 일 → 정보 표), 머리 줄을 통째로 줄이지 않음 ──
  for (const [w, hh] of [[752, 835], [690, 829], [820, 1180]]) {
    h = await H.open({ suju: true, rd: true, seed: 'sj', now: NOW, ap: true, tkp: true, fullMenu: false, viewport: { width: w, height: hh }, touch: true, dsf: 2 }); p = h.page; await p.waitForTimeout(900);
    const q = () => p.evaluate(() => { const m = document.querySelector('.main.board'), r = document.querySelector('.apr.rdb'), n = r.querySelector('.rdph .rdpn'), sh = r.querySelector('.rdsh'), fs = (e) => e ? getComputedStyle(e).fontSize : '';
      return { cls: m.className.replace(/main board sj nb ap /, ''), z: m.style.getPropertyValue('--rd-z'), over: document.documentElement.scrollWidth - innerWidth, name: fs(n), nameTxt: n ? n.textContent : '', pono: !!r.querySelector('.pono'), dig: fs(r.querySelector('.rdg .rdgc>b')), task: fs(r.querySelector('.rdtk .ln .tx')), secs: [...r.querySelectorAll('.apc4>.rdsec, .apc4>.aplot')].map(e => Math.round(e.getBoundingClientRect().width)),
        cut: [...document.querySelectorAll('.rdg .rdgc>b, .rdlw>b, .rdlm')].filter(e => e.scrollWidth > e.clientWidth + 1).length, fp: r.classList.contains('fp'), shVis: !!(sh && sh.offsetParent), shOver: sh ? sh.scrollWidth - sh.clientWidth : -1, vp: document.querySelector('meta[name=viewport]').content }; });
    const v0 = await q();
    ok(/rdv/.test(v0.cls) && /device-width/.test(v0.vp) && v0.over <= 0 && v0.name === '14px' && !!v0.nameTxt && !v0.pono && v0.dig === '13px' && v0.task === '13px' && v0.fp && !v0.shVis, '넓은 폰 ' + w + ': 이름 줄 ' + v0.name + '("' + v0.nameTxt + '") · 요약 ' + v0.dig + ' · 할 일 ' + v0.task + ' · 정보 표는 접힌 채 · 안 넘침', v0);
    ok(v0.secs.length >= 2 && v0.secs.every(x => x >= 320) && v0.cut === 0, '넓은 폰 ' + w + ': 할 일 묶음 옆으로 나란히(' + v0.secs.join(' · ') + ') · 요약 · 항차 머리 글 안 잘림', v0);
    await p.locator('.apr.rdb .rdshb').first().tap(); await p.waitForTimeout(500);
    const v1 = await q();
    ok(!v1.fp && v1.shVis && v1.shOver <= 1 && v1.over <= 0 && v1.secs.join() === v0.secs.join(), '넓은 폰 ' + w + ': "정보 표" 누르면 그 자리에서 펼쳐짐 · 화면 폭에 맞음(' + v1.z + '배, 옆으로 안 밀어도 됨) · 할 일 묶음은 그대로', v1);
    await p.locator('.apr.rdb .rdshb').first().tap(); await p.waitForTimeout(400);
    ok((await q()).fp && h.errors.length === 0, '넓은 폰 ' + w + ': 다시 누르면 접힘 · 콘솔 오류 없음', h.errors.slice(0, 2)); await h.close();
  }

  // ── 폰 ──
  h = await H.open({ suju: true, rd: true, seed: 'sj', now: NOW, ap: true, tkp: true, fullMenu: false, viewport: { width: 360, height: 780 }, touch: true, dsf: 3 }); p = h.page; await p.waitForTimeout(1000);
  const P = (f, a) => p.evaluate(f, a);
  let ph = await P(() => ({ cls: document.querySelector('.main.board').className, vp: document.querySelector('meta[name=viewport]').content, over: document.documentElement.scrollWidth - innerWidth, fs: getComputedStyle(document.querySelector('.rdtk .ln .tx')).fontSize, fp: document.querySelector('.apr.rdb').classList.contains('fp'), tasks: document.querySelectorAll('.apr.rdb .rdtk .ln').length, cut: [...document.querySelectorAll('.rdg .rdgc>b, .rdlw>b, .rdlm')].filter(e => e.scrollWidth > e.clientWidth + 1).length, thin: [...document.querySelectorAll('.rdtk .apl .ln>.tx')].filter(e => e.getBoundingClientRect().width < 80).length }));
  ok(/rdp/.test(ph.cls) && /device-width/.test(ph.vp) && ph.over <= 0 && ph.fs === '13px' && ph.fp && ph.tasks > 0, '폰 360: 폰 배치 · 기기 폭 그대로 · 옆으로 안 넘침 · 할 일 글씨 ' + ph.fs + ' · 정보 표는 접힌 채', ph);
  ok(ph.cut === 0 && ph.thin === 0, '폰 360: 요약 · 항차 머리 글 안 잘림 · 글 자리가 80 밑으로 좁아진 할 일 줄 없음(딱지 · 날짜가 다음 줄로)', ph);
  await p.locator('.apr.rdb .rdshb').first().tap(); await p.waitForTimeout(500);
  ph = await P(() => { const s = document.querySelector('.apr.rdb .rdsh'); return { open: !!s.offsetParent, sw: s.scrollWidth, cw: s.clientWidth, over: document.documentElement.scrollWidth - innerWidth }; });
  ok(ph.open && ph.sw > ph.cw + 100 && ph.over <= 0, '폰: "정보 표" 누르면 펼쳐지고 그 안에서만 옆으로 밀림(' + ph.cw + ' 중 ' + ph.sw + ')', ph);
  const cdp = await p.context().newCDPSession(p), S = () => P(() => visualViewport.scale);
  const blk = async () => { const { result } = await cdp.send('Runtime.evaluate', { expression: 'document' }); const { listeners } = await cdp.send('DOMDebugger.getEventListeners', { objectId: result.objectId }); return listeners.filter(l => /^(touch(start|move)|gesture)/.test(l.type) && !l.passive).map(l => l.type); };
  const bl = await blk(); ok(bl.length === 0, '폰: 확대를 막는 손가락 처리 없음', bl);
  const F = async (t, d) => { const s = await S(); await cdp.send('Input.dispatchTouchEvent', { type: t, touchPoints: d ? [{ x: 180 / s, y: (400 - d) / s, id: 0 }, { x: 180 / s, y: (400 + d) / s, id: 1 }] : [] }); };
  await F('touchStart', 30); for (let d = 40; d <= 150; d += 10) await F('touchMove', d); await F('touchEnd', 0); await p.waitForTimeout(400);
  const sc1 = await S(); ok(sc1 > 1.5, '폰: 두 손가락 확대 됨(' + sc1.toFixed(2) + '배)');
  const V = () => P(() => [visualViewport.offsetLeft, visualViewport.offsetTop]), v0 = await V(), D = async (t, x, y) => cdp.send('Input.dispatchTouchEvent', { type: t, touchPoints: x ? [{ x: x / sc1, y: y / sc1, id: 0 }] : [] });
  await D('touchStart', 300, 150); for (let i = 1; i <= 10; i++) await D('touchMove', 300 - i * 20, 150); await D('touchEnd'); await p.waitForTimeout(400);
  const v1 = await V(); ok(v1[0] > v0[0] + 40, '폰: 키운 채 한 손가락으로 옆으로 밀림(' + v0.map(Math.round) + ' → ' + v1.map(Math.round) + ')');
  await F('touchStart', 150); for (let d = 140; d >= 20; d -= 10) await F('touchMove', d); await F('touchEnd', 0); await p.waitForTimeout(400);
  ok(await S() < sc1 - 0.5, '폰: 두 손가락으로 다시 줄어듦(' + (await S()).toFixed(2) + ')');
  await F('touchStart', 150); for (let d = 140; d >= 20; d -= 10) await F('touchMove', d); await F('touchEnd', 0); await p.waitForTimeout(400);
  await p.locator('.main.board>.rail .rgrip').first().tap(); await p.waitForTimeout(500);
  ok(await P(() => document.documentElement.classList.contains('railpeek') && document.querySelector('.rail .ri') && document.querySelector('.rail').getBoundingClientRect().width > 200), '폰: 왼쪽 띠를 누르면 목록이 겹쳐 뜸');
  await p.locator('.rail [data-a="goCo"][data-id]:not([data-id=""])').first().tap(); await p.waitForTimeout(600);
  ok(await P(() => !document.documentElement.classList.contains('railpeek') && !!document.querySelector('.bstick')), '폰: 업체를 고르면 목록이 닫히고 그 업체 화면');
  await p.locator('.ctab', { hasText: 'Memo' }).first().tap(); await p.waitForTimeout(900);
  ok(/width=1536/.test(await P(() => document.querySelector('meta[name=viewport]').content)), '폰: 다른 탭(Memo)은 예전처럼 PC 화면(1536)');
  await p.locator('.ctab', { hasText: 'Dashboard' }).first().tap(); await p.waitForTimeout(900);
  ok(/device-width/.test(await P(() => document.querySelector('meta[name=viewport]').content)) && await P(() => /rdp/.test(document.querySelector('.main.board').className)), '폰: Dashboard 로 돌아오면 다시 폰 배치');
  const pb = p.locator('.pcvbar.rdpcv button'); ok(await pb.count() === 1, '폰: 맨 아래 "PC 화면으로 보기" 있음');
  if (await pb.count()) { await pb.scrollIntoViewIfNeeded(); await pb.tap(); await p.waitForTimeout(900); ok(/width=1536/.test(await P(() => document.querySelector('meta[name=viewport]').content)) && await P(() => /rds/.test(document.querySelector('.main.board').className)), '폰: "PC 화면으로 보기" = 모니터 배치를 줄여서'); }
  ok(h.errors.length === 0, '콘솔 오류 없음(폰)', h.errors.slice(0, 3)); await h.close();
  console.log(bad ? '\n실패 ' + bad + '개' : '\n모두 통과');
})().catch(e => { console.log('✗ 스크립트 오류', String(e && e.stack || e).slice(0, 600)); process.exit(1); });

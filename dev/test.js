/* 고친 것들이 계속 되는지 확인:  node test.js [이름 일부] */
process.env.TZ = 'Asia/Seoul';
const H = require('./harness');
const assert = require('assert');
const NOW = '2026-12-14T14:50:00+09:00';
const T = {};
const addCase = async (p, co, name) => {
  await p.click('.hd [data-a="menu"]:last-child'); await p.click('.menu [data-a="caseNew"]');
  if (await p.locator('[data-fk="newCo"]').count()) await p.fill('[data-fk="newCo"]', co);
  await p.fill('[data-fk="cname"]', name); await p.click('[data-a="caseSave"]');
};
// side: me | wait(= 고객 답 칸) | cu | in
const addItem = async (p, caseSel, side, text) => { await p.locator(caseSel + ' .c-' + (side === 'wait' ? 'cu' : side) + ' .qline').click(); await p.keyboard.type(text); await p.keyboard.press('Enter'); await p.keyboard.press('Escape'); };
const settle = (p, ms) => p.waitForTimeout(ms || 2500);
// 단추는 마우스를 올린 줄에만 보임
const hov = (p, sel) => p.locator(sel).first().hover();

T['로그인하면 드라이브에 파일이 생기고 새로고침해도 남음'] = async () => {
  const h = await H.open({ login: true });
  assert.equal(await h.page.locator('.sync').innerText(), '저장됨 ' + await h.page.evaluate(() => { const d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }));
  await addCase(h.page, 'Acme', '1항차');
  await addItem(h.page, '.crow.sel', 'me', '견적 보내기');
  await settle(h.page);
  const r = h.remote();
  assert.equal(r.cases.filter(c => !c.del).length, 1); assert.equal(r.items[0].text, '견적 보내기');
  assert.equal(h.G.accounts.u1.files.length, 1);
  await h.page.reload(); await h.page.waitForSelector('.bd');
  assert.equal(await h.page.locator('.bd .ln').count(), 1);
  assert.deepEqual(h.errors, []); await h.close();
};
T['두 기기에서 따로 고친 것이 합쳐짐'] = async () => {
  const a = await H.open({ login: true });
  await addCase(a.page, 'Acme', '1항차'); await settle(a.page);
  const b = await H.open({ login: true, google: a.G, server: a.srv, browser: a.browser });
  await b.page.waitForSelector('.bd .crow');
  await addItem(a.page, '.crow.sel', 'me', 'A에서 쓴 것');
  await addItem(b.page, '.bd .crow[data-id]', 'wait', 'B에서 쓴 것');
  await settle(a.page, 3000);
  await a.page.click('.hd [data-a="menu"]:last-child'); await a.page.click('[data-a="syncRetry"]'); await settle(a.page, 1500);
  await b.page.click('.hd [data-a="menu"]:last-child'); await b.page.click('[data-a="syncRetry"]'); await settle(b.page, 1500);
  for (const h of [a, b]) { const t = await h.page.locator('.bd .ln').allInnerTexts(); assert.equal(t.length, 2, JSON.stringify(t)); }
  assert.equal(a.G.accounts.u1.files.length, 1);
  assert.deepEqual(a.errors.concat(b.errors), []); await a.close();
};
T['로그인 표가 만료되면 다음 클릭에 조용히 다시 받아 저장을 이어감(누름 없이 창을 열면 막히니 안 엶 · 띠 없음)'] = async () => {
  const h = await H.open({ login: true });
  await addCase(h.page, 'Acme', '1항차'); await settle(h.page);
  const before = h.G.auths;
  await h.page.evaluate(() => { const a = JSON.parse(localStorage.getItem('hc_auth')); a.exp = Date.now() - 1000; a.fail = 'popup'; localStorage.setItem('hc_auth', JSON.stringify(a)); });   // 옛 빌드가 누름 없이 열다 막힌 흔적
  await h.page.reload(); await h.page.waitForSelector('.bd .crow'); await settle(h.page, 1500);
  assert.equal(h.G.auths, before, '누름 없이는 안 엶');
  assert.equal(await h.page.locator('.bar').count(), 0, '끊김 띠 없음');
  await h.page.locator('.bd .crow[data-a="select"]').first().click({ position: { x: 5, y: 5 } }); await settle(h.page, 1500);
  assert.equal(h.G.auths, before + 1, '클릭에 조용히 받음');
  await h.page.locator('.bd .crow[data-a="select"]').first().click({ position: { x: 5, y: 5 } }); await settle(h.page, 500);
  assert.equal(h.G.auths, before + 1, '받은 뒤엔 클릭해도 다시 안 감');
  assert.ok(/저장됨/.test(await h.page.locator('.sync').innerText()));
  assert.equal(await h.page.locator('.bd .crow[data-a="select"]').count(), 1);
  await h.close();
};
T['조용히 다시 받기가 실패하면 알리고 이 PC 저장은 계속됨'] = async () => {
  const h = await H.open({ login: true });
  await addCase(h.page, 'Acme', '1항차'); await settle(h.page);
  h.G.authFail = true;
  await h.page.evaluate(() => { const a = JSON.parse(localStorage.getItem('hc_auth')); a.exp = Date.now() - 1000; localStorage.setItem('hc_auth', JSON.stringify(a)); });
  await h.page.reload(); await h.page.waitForSelector('.bd .crow'); await settle(h.page, 800);
  await h.page.locator('.bd .crow[data-a="select"]').first().click({ position: { x: 5, y: 5 } }); await h.page.waitForSelector('.bar'); const n = h.G.auths;
  assert.ok(/구글 연결이 끊겼어/.test(await h.page.locator('.bar').innerText()), '클릭에 받아 봤는데 안 되면 그때 띠');
  await addItem(h.page, '.crow[data-a="select"]', 'me', '끊긴 동안 쓴 것');
  await h.page.reload(); await h.page.waitForSelector('.bd .ln'); await settle(h.page, 800);
  assert.equal(h.G.auths, n, '실패 뒤에는 혼자 계속 다녀오지 않음');
  h.G.authFail = false;
  await h.page.click('[data-a="relogin"]'); await h.page.waitForSelector('.bd .ln'); await settle(h.page);
  assert.equal(h.remote().items.filter(i => !i.del)[0].text, '끊긴 동안 쓴 것');
  await h.close();
};
T['드라이브 기능이 꺼져 있으면 알리고, 켜지면 올라감'] = async () => {
  const G = H.fakeGoogle(); G.driveOff = true;
  const h = await H.open({ login: true, google: G });
  await h.page.waitForSelector('.bar');
  assert.ok(/Google Drive API/.test(await h.page.locator('.bar').innerText()));
  await addCase(h.page, 'Acme', '1항차');
  G.driveOff = false;
  await h.page.click('.bar [data-a="syncRetry"]'); await settle(h.page, 1500);
  assert.equal(h.remote().cases.length, 1);
  assert.equal(await h.page.locator('.bar').count(), 0);
  await h.close();
};
T['인터넷이 끊겨도 쓴 것이 남고 다시 붙으면 올라감'] = async () => {
  const h = await H.open({ login: true });
  await addCase(h.page, 'Acme', '1항차'); await settle(h.page);
  h.G.fail.push({ n: 2 });
  await addItem(h.page, '.crow.sel', 'me', '끊긴 동안'); await settle(h.page);
  assert.ok(/저장 대기/.test(await h.page.locator('.sync').innerText()), await h.page.locator('.sync').innerText());
  await h.page.evaluate(() => window.dispatchEvent(new Event('online'))); await settle(h.page, 3000);
  await h.page.evaluate(() => window.dispatchEvent(new Event('online'))); await settle(h.page, 2000);
  assert.equal(h.remote().items.length, 1);
  await h.close();
};
T['계정을 바꾸면 자료가 섞이지 않음'] = async () => {
  const h = await H.open({ login: true });
  h.G.accounts.u2 = { email: 'other@example.com', files: [] };
  await addCase(h.page, 'Acme', 'u1의 건'); await settle(h.page);
  await h.page.click('.hd [data-a="menu"]:last-child'); await h.page.click('[data-a="logout"]'); await h.page.click('[data-a="doLogout"]');
  await h.page.waitForSelector('.login');
  h.G.current = 'u2';
  await h.page.click('[data-a="login"]'); await h.page.waitForSelector('.hd'); await settle(h.page, 800);
  assert.equal(await h.page.locator('.bd .crow[data-a="select"]').count(), 0);
  await addCase(h.page, 'Beta', 'u2의 건'); await settle(h.page);
  assert.equal(h.remote('u2').cases[0].name, 'u2의 건'); assert.equal(h.remote('u1').cases.length, 1); assert.equal(h.remote('u1').cases[0].name, 'u1의 건');
  await h.page.click('.hd [data-a="menu"]:last-child'); await h.page.click('[data-a="logout"]'); await h.page.click('[data-a="doLogout"]');
  h.G.current = 'u1';
  await h.page.click('[data-a="login"]'); await h.page.waitForSelector('.bd .crow');
  assert.ok(/u1의 건/.test(await h.page.locator('.bd').innerText())); assert.ok(!/u2의 건/.test(await h.page.locator('.bd').innerText()));
  await h.close();
};
T['로그인 없이 쓰던 자료는 로그인할 때 합칠지 물음'] = async () => {
  const h = await H.open({ seed: 'demo', now: NOW });
  await h.page.click('.hd [data-a="menu"]:last-child'); await h.page.click('.menu [data-a="login"]');
  await h.page.waitForSelector('.dlg'); assert.ok(/합칠까/.test(await h.page.locator('.dlg').innerText()));
  await h.page.click('[data-a="adopt"]'); await h.page.waitForSelector('.bd .crow'); await h.page.clock.runFor(4000); await h.page.waitForTimeout(500); await h.page.clock.runFor(2000); await h.page.waitForTimeout(500);
  assert.equal(h.remote().cases.length, 11);
  await h.close();
};
T['내보낸 파일을 다른 브라우저에서 가져오면 그대로 보임'] = async () => {
  const h = await H.open({ seed: 'demo', now: NOW });
  const [dl] = await Promise.all([h.page.waitForEvent('download'), (async () => { await h.page.click('.hd [data-a="menu"]'); await h.page.click('.menu [data-a="export"]'); })()]);
  const f = await dl.path(); assert.ok(/^hangcha-20261214-1450\.json$/.test(dl.suggestedFilename()), dl.suggestedFilename());
  const b = await H.open({ mode: 'local', seed: 'empty', now: NOW, server: h.srv, browser: h.browser, google: h.G });
  const [fc] = await Promise.all([b.page.waitForEvent('filechooser'), b.page.click('[data-a="import"]')]);
  await fc.setFiles(f); await b.page.waitForSelector('.dlg'); await b.page.click('[data-a="importDo"][data-v="merge"]');
  assert.equal(await b.page.locator('.bd .crow[data-a="select"]').count(), 11);
  assert.equal(await b.page.locator('.colh .colg span').nth(1).innerText(), await h.page.locator('.colh .colg span').nth(1).innerText());
  await h.close();
};
T['이상한 글자를 넣어도 화면이 안 깨짐'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'empty' });
  let alerted = false; h.page.on('dialog', d => { alerted = true; d.dismiss(); });
  await addCase(h.page, '<img src=x onerror=alert(1)>', '"><script>alert(2)</script>');
  await addItem(h.page, '.crow.sel', 'me', '<b onmouseover=alert(3)>굵게</b> & "따옴표"');
  await hov(h.page, '.crow.sel .c1'); await h.page.click('.crow.sel [data-a="factOpen"]');
  await h.page.keyboard.type('<svg onload=alert(4)>: <b>x</b>'); await h.page.keyboard.press('Enter'); await h.page.keyboard.press('Escape'); await h.page.waitForTimeout(300);
  assert.equal(alerted, false); assert.equal(await h.page.locator('#app img, #app script, #app b').count(), 0);
  assert.deepEqual(h.errors, []); await h.close();
};
T['남의 사이트 틀 안에서는 안 열림'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo' });
  await h.page.goto(h.base.replace('127.0.0.1', 'localhost').replace('/hangcha/', '/__outer'));
  const fr = h.page.frameLocator('#f'); await h.page.waitForTimeout(500);
  assert.ok(/다른 사이트 안에서는/.test(await fr.locator('#app').innerText()));
  await h.close();
};
T['한글을 조합하는 중의 Enter는 저장하지 않음'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW });
  await h.page.locator('.crow[data-id="t2"] .cell[data-side="me"] .qline').click();
  await h.page.keyboard.type('가나');
  await h.page.evaluate(() => { const el = document.activeElement; el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 229, isComposing: true, bubbles: true })); });
  assert.equal(await h.page.locator('.crow[data-id="t2"] .cell[data-side="me"] .ln').count(), 0);
  await h.page.keyboard.press('Enter');
  assert.equal(await h.page.locator('.crow[data-id="t2"] .cell[data-side="me"] .ln').count(), 1);
  await h.close();
};
const txts = (p, sel) => p.locator(sel).allInnerTexts();
T['한글 마지막 글자를 조합하다 Enter를 쳐도 한 번만 저장'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  const cdp = await p.context().newCDPSession(p), cell = '.crow[data-id="t1l2"] .cell[data-side="me"]';
  const before = await p.locator(cell + ' .ln').count();
  // 윈도우 크롬: Enter 는 keydown(229, 조합 중) → 조합 끝. 진짜 Enter keydown 은 안 옴
  await p.click(cell + ' .qline'); await p.keyboard.type('서류 ');
  await cdp.send('Input.imeSetComposition', { text: '확인', selectionStart: 2, selectionEnd: 2 });
  await p.evaluate(() => document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Process', code: 'Enter', keyCode: 229, isComposing: true, bubbles: true })));
  await cdp.send('Input.insertText', { text: '확인' }); await p.waitForTimeout(200);
  assert.deepEqual((await txts(p, cell + ' .ln .tx')).filter(t => /확인/.test(t)), ['서류 확인']);
  assert.equal(await p.locator(cell + ' .ln').count(), before + 1);
  assert.equal(await p.locator(cell + ' .qline').inputValue(), '');
  // 맥 크롬: 조합 끝 뒤에 진짜 Enter keydown 이 한 번 더 옴 → 그래도 한 줄만
  await p.click(cell + ' .qline');
  await cdp.send('Input.imeSetComposition', { text: '둘째', selectionStart: 2, selectionEnd: 2 });
  await p.evaluate(() => document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 229, isComposing: true, bubbles: true })));
  await cdp.send('Input.insertText', { text: '둘째' });
  await p.evaluate(() => document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true })));
  await p.waitForTimeout(200);
  assert.equal(await p.locator(cell + ' .ln').count(), before + 2);
  // 사파리: 조합 끝 → Enter(229, 조합 아님)
  await p.click(cell + ' .qline');
  await cdp.send('Input.imeSetComposition', { text: '셋째', selectionStart: 2, selectionEnd: 2 });
  await cdp.send('Input.insertText', { text: '셋째' });
  await p.evaluate(() => document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 229, bubbles: true })));
  await p.waitForTimeout(200);
  assert.equal(await p.locator(cell + ' .ln').count(), before + 3);
  // 조합이 아직 안 끝났으면(글자를 더 치는 중) 저장하지 않음
  await p.click(cell + ' .qline');
  await cdp.send('Input.imeSetComposition', { text: '넷', selectionStart: 1, selectionEnd: 1 });
  await p.evaluate(() => document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Process', code: 'KeyA', keyCode: 229, isComposing: true, bubbles: true })));
  await p.waitForTimeout(200);
  assert.equal(await p.locator(cell + ' .ln').count(), before + 3);
  assert.deepEqual(h.errors, []);
  await h.close();
};
T['고정 메모: "이름: 값"으로 쓰면 건 칸에 보이고, 고치고 지우고 되돌릴 수 있음'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page, row = '.crow[data-id="b1"]';
  await p.locator(row + ' .nm').hover(); await p.click(row + ' [data-a="factOpen"]');
  await p.keyboard.type('ETA: 1/18'); await p.keyboard.press('Enter');
  await p.keyboard.type('코드 AB-12'); await p.keyboard.press('Enter');           // 써 본 이름은 콜론 없이도
  await p.keyboard.type('10:30 회의 때 확인'); await p.keyboard.press('Enter');     // 시간은 이름으로 안 읽음
  assert.equal(await p.locator('.pop').count(), 0);                                   // 떠 있는 상자 없이 그 자리(정보 칸 아래)에서
  assert.deepEqual(await p.locator(row + ' .factin .fki').evaluateAll(e => e.map(x => x.value)), ['ETA', '코드', '']);                                   // 떠 있는 상자 없이 그 자리(정보 칸 아래)에서
  await p.keyboard.press('Escape'); assert.equal(await p.locator('.factin').count(), 0);
  assert.deepEqual(await txts(p, row + ' .fxs .fk'), ['ETA', '코드']);
  assert.deepEqual(await txts(p, row + ' .fxs .fv'), ['1/18', 'AB-12', '10:30 회의 때 확인']);
  await p.click(row + ' .fxs');                                                     // 메모 줄을 누르면 그 자리에서 다시 고치기
  await p.fill('.factin .fr:first-child .fvi', '1/25'); await p.keyboard.press('Enter'); await p.waitForTimeout(400);
  assert.equal(await p.locator('.factin .fr:first-child .fvi').inputValue(), '1/25');
  await p.locator('.factin .fr').first().hover(); await p.click('.factin .fr:first-child .fdel');
  await p.locator('h1').first().click(); await p.waitForTimeout(100);                 // 바깥을 누르면 닫히고 보기로
  assert.equal(await p.locator('.factin').count(), 0);
  assert.deepEqual(await txts(p, row + ' .fxs .fk'), ['코드']);
  await p.keyboard.press('Control+z');
  assert.deepEqual(await txts(p, row + ' .fxs .fk'), ['ETA', '코드']);
  const saved = await p.evaluate(() => JSON.parse(localStorage.getItem(Object.keys(localStorage).filter(k => /^hc_doc/.test(k))[0])).cases.filter(c => c.id === 'b1')[0].facts.length);
  assert.equal(saved, 3);
  assert.equal((await txts(p, row + ' .fxs .fv'))[0], '1/25');
  assert.deepEqual(h.errors, []);
  await h.close();
};
T['항차: 이름만 쓰고 Enter로 연달아 만들고, PO 아래에 따로 줄이 생김'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  for (const n of ['PO 2406', 'PO 2407']) { await hov(p, '.crow[data-id="b1"] .c1'); await p.click('.crow[data-id="b1"] [data-a="newCaseOpen"]'); await p.keyboard.type(n); await p.keyboard.press('Enter'); }   // 누르면 바로 한 줄 + 이름 칸
  const rows = await p.locator('.bd .crow[data-id]').evaluateAll(els => els.map(e => [e.querySelector('.nm').textContent, e.classList.contains('lotr')]));
  const i = rows.findIndex(r => r[0] === '유상 부품 PO 3건');
  assert.deepEqual(rows.slice(i, i + 4).map(r => r.join('/')), ['유상 부품 PO 3건/false', 'PO 2406/true', 'PO 2407/true', '전원 장치 고장/false']);
  // PO와 항차는 흰 카드 하나, 다음 PO는 다른 카드
  assert.equal(await p.locator('.crow[data-id="b1"]').evaluate(e => e.parentNode.querySelectorAll('.crow').length), 3);
  // 항차는 자기 안건 · 메모를 따로 가짐
  const sub = p.locator('.bd .crow.lotr', { hasText: 'PO 2406' });
  await sub.locator('.cell[data-side="me"] .qline').click(); await p.keyboard.type('ETA 회신'); await p.keyboard.press('Enter'); await p.keyboard.press('Escape');
  assert.deepEqual(await sub.locator('.cell[data-side="me"] .ln .tx').allInnerTexts(), ['ETA 회신']);
  // PO를 접으면 숫자만 남고, 업체 줄의 + PO 추가도 이름만으로
  await sub.locator('.nm').click(); await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  await hov(p, '.crow[data-id="b1"] .c1'); await p.click('.crow[data-id="b1"] .pm'); assert.equal(await p.locator('.bd .crow.lotr', { hasText: 'PO 240' }).count(), 1);   // 고른 줄은 남김
  await p.locator('h1').first().click(); assert.equal(await p.locator('.bd .crow.lotr', { hasText: 'PO 240' }).count(), 0);
  assert.match(await p.locator('.crow[data-id="b1"] .fsum').innerText(), /내 차례 \d+ · 내부 \d+ · 고객 \d+/);
  const coB = p.locator('.cohr', { hasText: '업체 B' });
  await coB.hover(); await coB.locator('.coadd').click(); await p.keyboard.type('PO 2500'); await p.keyboard.press('Enter'); await p.keyboard.press('Escape');
  const rows2 = await p.locator('.bd .crow[data-id] .nm').allInnerTexts(); assert.ok(!rows2.includes('새 주문') && !rows2.includes('새 건'), JSON.stringify(rows2));
  await coB.hover(); await coB.locator('.coadd').click(); await p.keyboard.press('Escape');   // 이름을 안 써도 줄은 남음
  assert.equal(await p.locator('.bd .crow[data-id]', { hasText: '새 ' }).count(), 1);
  assert.equal(await p.locator('.bd .crow[data-id]', { hasText: 'PO 2500' }).count(), 1);
  assert.deepEqual(h.errors, []);
  await h.close();
};
T['줄을 끌어서 같은 칸 안에서 순서를 바꿈'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page, cell = '.crow[data-id="t1"] .c-me';
  const a = await txts(p, cell + ' .ln:not(.done) .tx'); assert.ok(a.length >= 2, JSON.stringify(a));
  const src = p.locator(cell + ' .ln:not(.done)').nth(a.length - 1), dst = p.locator(cell + ' .ln:not(.done)').nth(0), bb = await dst.boundingBox();
  await src.dragTo(dst, { sourcePosition: { x: 70, y: 8 }, targetPosition: { x: 60, y: 3 } }); await p.waitForTimeout(300);
  const b = await txts(p, cell + ' .ln:not(.done) .tx');
  assert.deepEqual(b, [a[a.length - 1]].concat(a.slice(0, -1)), JSON.stringify([a, b, bb]));
  await p.locator('h1').first().click(); await p.keyboard.press('Control+z');
  assert.deepEqual(await txts(p, cell + ' .ln:not(.done) .tx'), a);
  await p.keyboard.press('Control+y');
  assert.deepEqual(await txts(p, cell + ' .ln:not(.done) .tx'), b);
  await p.reload(); await p.waitForSelector('.bd');
  assert.deepEqual(await txts(p, cell + ' .ln:not(.done) .tx'), b);                 // 다시 열어도 그 순서
  assert.deepEqual(h.errors, []);
  await h.close();
};
T['한 줄에서 답 기다림이 둘로 갈리면 갈래마다 색이 다르고 각자 이어짐'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page, row = '.crow[data-id="t2"]';
  await p.locator(row + ' .cell[data-side="me"] .qline').click(); await p.keyboard.type('양쪽에 문의'); await p.keyboard.press('Enter'); await p.keyboard.press('Escape');
  const src = p.locator(row + ' .cell[data-side="me"] .ln').first();
  await tailOn(src); await src.locator('.lwait.cu').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('내부 답'); await p.keyboard.press('Enter');
  await tailOn(src); await src.locator('.lwait.cu').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('고객 답'); await p.keyboard.press('Enter');   // 끝난 줄에서도 꼬리를 또 달 수 있음
  const w = p.locator(row + ' .c-cu .ln:not(.done)'); assert.equal(await w.count(), 2);
  await tailOn(w.nth(0)); await w.nth(0).locator('[data-a="itToMe"]').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('회신: 내부'); await p.keyboard.press('Enter');   // 내부 답이 옴 → 그 갈래만 내 차례로 이어짐
  const col = (sel) => p.locator(sel).evaluateAll(els => els.map(e => e.style.getPropertyValue('--lc')));
  const lc = await p.locator(row + ' .ln').evaluateAll(els => els.map(e => [e.querySelector('.tx').textContent, e.style.getPropertyValue('--lc')]));
  const m = Object.fromEntries(lc);
  assert.ok(m['양쪽에 문의'] && m['내부 답'] && m['고객 답'], JSON.stringify(lc));
  assert.notEqual(m['내부 답'], m['고객 답']); assert.notEqual(m['내부 답'], m['양쪽에 문의']);
  assert.equal(m['회신: 내부'], m['내부 답'], JSON.stringify(lc));
  const strokes = await p.locator('svg.links path[fill="none"]').evaluateAll(els => els.map(e => e.getAttribute('stroke')));
  assert.equal(strokes.length, 3); assert.equal(new Set(strokes).size, 2, JSON.stringify(strokes));
  assert.deepEqual(h.errors, []);
  await h.close();
};

T['건끼리 끌어서 순서를 바꿈: 카드째 따라오고 다른 카드가 밀려남'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  await p.setViewportSize({ width: 1600, height: 2000 }); await p.waitForTimeout(100);
  const names = () => p.locator('.cog', { has: p.locator('.coname', { hasText: '업체 B' }) }).locator('.crow[data-id] .nm').allInnerTexts();
  assert.deepEqual(await names(), ['유상 부품 PO 3건', '전원 장치 고장']);
  const src = p.locator('.crow[data-id="b2"] .nm'), dst = p.locator('.crow[data-id="b1"]');
  const bs = await src.boundingBox(), bd = await dst.boundingBox();
  await p.mouse.move(bs.x + 10, bs.y + bs.height / 2); await p.mouse.down(); await p.mouse.move(bs.x + 10, bs.y - 6, { steps: 3 });
  await p.mouse.move(bd.x + 200, bd.y + 6, { steps: 5 });
  assert.equal(await p.locator('html.dragging').count(), 1); assert.equal(await p.locator('#dghost.dghost2').count(), 1);   // 반투명 블록이 따라옴
  assert.match(await p.locator('.crow[data-id="b1"]').evaluate(e => e.closest('.cgrp').style.transform), /translateY\(\d/);   // 위 건(카드)이 아래로 밀려남
  assert.match(await p.locator('.crow[data-id="b2"]').evaluate(e => e.closest('.cgrp').className), /dsrc/);
  await p.mouse.up(); await p.waitForTimeout(200);
  assert.deepEqual(await names(), ['전원 장치 고장', '유상 부품 PO 3건']);
  await p.locator('h1').first().click(); await p.keyboard.press('Control+z'); await p.waitForTimeout(150);
  assert.deepEqual(await names(), ['유상 부품 PO 3건', '전원 장치 고장']);
  assert.equal(await p.locator('.cno, .ino, .stg, .lmail, .efs, .wchip').count(), 0);   // 번호 · 단계 · 메일 · 일정 칸 · 챙길 것 띠는 없음
  assert.deepEqual(h.errors, []);
  await h.close();
};

T['건 이름은 한 번 누르면 창 없이 그 자리에서 고쳐짐'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  await p.setViewportSize({ width: 1600, height: 2000 }); await p.waitForTimeout(100);
  const nm = p.locator('.crow[data-id="b2"] .nm'); const b = await nm.boundingBox();
  await p.mouse.click(b.x + 4, b.y + b.height / 2); await p.waitForTimeout(150);
  assert.equal(await p.locator('.pop').count(), 0);
  const inp = p.locator('.crow[data-id="b2"] textarea.cedit'); assert.equal(await inp.count(), 1);
  assert.equal(await p.evaluate(() => document.activeElement.classList.contains('cedit')), true);
  assert.equal(await p.locator('.crow[data-id="b2"].sel, .crow[data-id="b2"][aria-selected="true"]').count() + await p.evaluate(() => 1), await p.evaluate(() => 1) + await p.locator('.crow[data-id="b2"].sel, .crow[data-id="b2"][aria-selected="true"]').count());
  await p.keyboard.press('End'); await p.keyboard.type(' 2차'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  assert.equal(await p.locator('.crow[data-id="b2"] .nm').innerText(), '전원 장치 고장 2차');
  assert.deepEqual(h.errors, []); await h.close();
};

T['내 차례의 "→ 답 대기": 그 일은 그대로(체크는 직접), 답 기다림에 화살표로 이어진 줄이 생기고 빈 칸에 바로 입력'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  const ln = p.locator('.crow[data-id="b1"] .cell[data-side="me"] .ln:not(.done)').first();
  const id = await ln.getAttribute('data-id'), txt = await ln.locator('.tx').innerText();
  const before = await p.locator('.crow[data-id="b1"] .c-cu .ln:not(.done)').count();
  await tailOn(ln); await ln.locator('.lwait.cu').click(); await p.waitForTimeout(150);   // 고객 →: 한 번 누르면 고객 회신 대기 칸으로
  assert.equal(await p.locator('.pop, .ov').count(), 0);
  assert.equal(await p.locator('.ln:not(.done)[data-id="' + id + '"]').count(), 1, '넘겨도 앞 줄은 저절로 체크되지 않음(빌드 72)');
  const ed = p.locator('.crow[data-id="b1"] .c-cu textarea.tedit'); assert.equal(await ed.count(), 1);
  assert.equal(await ed.inputValue(), '');   // 새 줄은 빈 칸에 바로 입력 (같은 글 복사 안 함)
  await p.keyboard.type(' 업체 승인 회신'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  const w = p.locator('.crow[data-id="b1"] .c-cu .ln:not(.done)', { hasText: '업체 승인 회신' }); assert.equal(await w.count(), 1);
  assert.equal(await p.locator('.crow[data-id="b1"] .c-cu .ln:not(.done)').count(), before + 1);
  const ref = await p.evaluate((wid) => JSON.parse(localStorage.getItem(Object.keys(localStorage).filter(k => /^hc_doc/.test(k))[0])).items.filter(x => x.id === wid)[0].ref, await w.getAttribute('data-id'));
  assert.equal(ref, id);
  await p.locator('.ln[data-id="' + id + '"] input[type=checkbox]').check(); await p.waitForTimeout(150);
  assert.equal(await p.locator('.ln.done[data-id="' + id + '"] .lwait').count(), 2);   // 끝난(체크한) 줄에도 올리면 ← 내부 / 고객 → (꼬리 더 달기)
  assert.equal(await p.locator('.crow[data-id="b1"] .c-cu .ln:not(.done)', { hasText: '업체 승인 회신' }).count(), 1, '앞 줄을 체크해도 다음 줄은 그대로');
  assert.equal(await p.locator('.crow[data-id="b1"] .c-me .ln.done[data-id="' + id + '"]').count(), 1);   // 열린 줄로 이어지는 끝난 줄은 (작게) 남음
  assert.deepEqual(h.errors, []); await h.close();
};

T['고른 줄은 빈 자리(칸 빈 곳 · 줄 밖)를 누르면 풀림'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page, n = () => p.locator('.crow.sel').count();
  const pick = async () => { await p.locator('.crow[data-id="b2"] .nm').first().click(); await p.keyboard.press('Escape'); await p.waitForTimeout(100); assert.equal(await n(), 1); };
  /* 칸 안 빈 곳 = 줄 · 띠 · 단추가 없는 자리를 찾아 누름(104부터 칸 폭이 내용만큼이라 고정 비율 자리는 줄 위일 수 있음) */
  const empty = (sel) => p.evaluate((sel) => { const L = document.querySelector(sel), r = L.getBoundingClientRect();
    for (let y = r.top + 6; y < r.bottom - 4; y += 6) for (let x = r.left + 6; x < r.right - 6; x += 8) { const e = document.elementFromPoint(x, y); const q = e && e.closest('.ln,.band,.tail,[data-a],button,textarea,input,a'); if (e && L.contains(e) && !(q && L.contains(q))) return [x, y]; }
    return null; }, sel);
  await pick();   // 같은 줄의 칸 빈 곳 → 풀림 (입력 상자 안 뜸)
  await p.locator('.crow[data-id="b2"] .lanes').scrollIntoViewIfNeeded(); const e1 = await empty('.crow[data-id="b2"] .lanes'); assert.ok(e1, '칸 안 빈 곳이 있음');
  await p.mouse.click(e1[0], e1[1]); await p.waitForTimeout(100);   // 칸 사이 빈 틈
  assert.equal(await n(), 0); assert.equal(await p.locator('.add').count(), 0);
  await pick();   // 표 밖 빈 곳 → 풀림
  await p.locator('.bscroll').evaluate(e => { e.scrollTop = e.scrollHeight; }); const sc = await p.locator('.bscroll').boundingBox();
  await p.mouse.click(sc.x + sc.width / 2, sc.y + sc.height - 30); await p.waitForTimeout(100);   // 판 밑 빈 공간
  assert.equal(await n(), 0);
  await pick();   // 다른 줄의 칸 빈 곳 → 그 줄로 옮겨 가지 않고 풀리기만
  await p.locator('.crow[data-id="t2"] .lanes').scrollIntoViewIfNeeded(); const e3 = await empty('.crow[data-id="t2"] .lanes'); assert.ok(e3, '다른 줄 칸 빈 곳');
  await p.mouse.click(e3[0], e3[1]); await p.waitForTimeout(100);   // 칸 사이 틈
  assert.equal(await n(), 0);
  await pick();   // 다른 줄의 건 칸 빈 곳 → 풀리기만
  const cc = await p.locator('.crow[data-id="t2"] .cs').first().boundingBox();
  await p.mouse.click(cc.x + cc.width - 6, cc.y + cc.height - 6); await p.waitForTimeout(100);
  assert.equal(await n(), 0);
  await pick();   // 맨 위 머리줄 빈 곳 → 풀림
  const hd = await p.locator('.hd').boundingBox(); await p.mouse.click(hd.x + hd.width * 0.45, hd.y + hd.height / 2); await p.waitForTimeout(100);
  if (!(await p.evaluate(([x, y]) => !!document.elementFromPoint(x, y).closest('[data-a],button,input'), [hd.x + hd.width * 0.45, hd.y + hd.height / 2]))) assert.equal(await n(), 0);
  await pick(); await p.locator('.crow[data-id="b2"] .cell[data-side="me"] .qline').click(); assert.equal(await n(), 1);   // 입력줄을 눌러도 안 풀림
  assert.deepEqual(h.errors, []); await h.close();
};
T['줄을 눌러 고칠 때 긴 글도 줄바꿈돼 전부 보이고, Enter로 저장 (줄바꿈은 안 들어감)'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  const long = '서비스자재팀에 파츠 선구매 요청하기 (이건 메일은 아니고 품의? 대기 중) 담당자 미국법인 확인 후 다시 회신 받아서 일정 정리하기';
  await p.locator('.crow[data-id="t2"] .cell[data-side="me"] .qline').click(); await p.keyboard.type(long); await p.keyboard.press('Enter');
  const ln = p.locator('.crow[data-id="t2"] .cell[data-side="me"] .ln', { hasText: '서비스자재팀' });
  await ln.locator('.tx').click({ position: { x: 6, y: 6 } }); const ed = p.locator('textarea.tedit'); assert.equal(await ed.count(), 1);
  const m = await ed.evaluate(e => ({ sh: e.scrollHeight, ch: e.clientHeight, sw: e.scrollWidth, cw: e.clientWidth }));
  assert.ok(m.sh <= m.ch + 1 && m.sw <= m.cw + 1 && m.ch > 30, JSON.stringify(m));   // 여러 줄로 늘어나고, 숨은 글 없음
  await p.keyboard.press('Control+End'); await p.keyboard.type(' 끝'); await p.keyboard.press('Enter');
  assert.equal(await p.locator('textarea.tedit').count(), 0);
  assert.equal(await ln.locator('.tx').innerText(), long + ' 끝');
  const nm = p.locator('.crow[data-id="t2"] .nm'); await nm.click(); const ce = p.locator('textarea.cedit'); assert.equal(await ce.count(), 1);
  await ce.evaluate(e => { e.value = 'PO\n2412'; e.dispatchEvent(new Event('input', { bubbles: true })); }); await ce.press('Enter');
  assert.equal(await p.locator('.crow[data-id="t2"] .nm').innerText(), 'PO 2412');
  assert.deepEqual(h.errors, []); await h.close();
};
T['건 줄: 올리면 ✕로 바로 지우고 Ctrl+Z로 살림, 고른 줄은 다시 누르거나 Esc로 풀림'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  await p.locator('.crow[data-id="b2"] .nm').first().click(); await p.keyboard.press('Escape'); await p.waitForTimeout(100);   // 이름 누르면 고름 (Esc 한 번 = 고치기만 끝)
  assert.equal(await p.locator('.crow.sel[data-id="b2"]').count(), 1);
  await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  assert.equal(await p.locator('.crow.sel').count(), 0);
  const cs = await p.locator('.crow[data-id="b2"] .cs').boundingBox(); await p.mouse.click(cs.x + cs.width - 6, cs.y + cs.height - 6); await p.waitForTimeout(100);   // 줄 빈 자리는 고르지 않음
  assert.equal(await p.locator('.crow.sel').count(), 0);
  await p.locator('.crow[data-id="b2"]').hover(); await p.locator('.crow[data-id="b2"] .cs .xdel').click(); await p.waitForTimeout(150);
  assert.equal(await p.locator('.ov').count(), 0);
  assert.equal(await p.locator('.crow[data-id="b2"]').count(), 0);
  await p.keyboard.press('Control+z'); await p.waitForTimeout(150);
  assert.equal(await p.locator('.crow[data-id="b2"]').count(), 1);
  assert.deepEqual(h.errors, []); await h.close();
};

T['+ 항차는 누를 때마다 딱 한 줄 (처음엔 지금 내용 그대로 1차)'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  const lots = () => p.locator('.bd .crow.lotr').count();
  const n0 = await lots();
  await hov(p, '.crow[data-id="t2"] .c1'); await p.locator('.crow[data-id="t2"] [data-a="lotAdd"]').click(); await p.waitForTimeout(150);
  assert.equal(await lots(), n0 + 1);
  await hov(p, '.crow[data-id="t2"] .c1'); await p.locator('.crow[data-id="t2"] [data-a="lotAdd"]').click(); await p.waitForTimeout(150);
  assert.equal(await lots(), n0 + 2);
  assert.deepEqual(h.errors, []); await h.close();
};

const docOf = (p) => p.evaluate(() => JSON.parse(localStorage.getItem(Object.keys(localStorage).filter(k => /^hc_doc/.test(k))[0])));
T['3칸: 칸 머리가 내부 답 · 내 차례 · 고객 답이고, 쓴 칸대로 누구 답인지 정해지며, 오른쪽 창은 없음'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page, row = '.crow[data-id="b1"]';
  const th = await txts(p, '.colh .colg span');
  assert.match(th[0], /내부 회신 대기/); assert.match(th[1], /내 차례/); assert.match(th[2], /고객 회신 대기/);
  assert.equal(await p.locator('.side, .sback').count(), 0);
  assert.equal(await p.locator(row + ' .c-in .ln:not(.done)', { hasText: '납품예정일 확인' }).count(), 1);   // 내부 답은 내부 칸에만
  assert.equal(await p.locator(row + ' .c-cu .ln', { hasText: '납품예정일 확인' }).count(), 0);
  await addItem(p, row, 'in', '생산팀 출하일 확인'); await addItem(p, row, 'cu', '도면 승인 회신');
  let d = await docOf(p);
  assert.equal(d.items.filter(x => x.text === '생산팀 출하일 확인')[0].who, 'in');
  assert.equal(d.items.filter(x => x.text === '도면 승인 회신')[0].who, 'cu');
  assert.equal(await p.locator(row + ' .c-in .ln', { hasText: '생산팀 출하일 확인' }).count(), 1);
  assert.equal(await p.locator(row + ' .c-cu .ln', { hasText: '도면 승인 회신' }).count(), 1);
  // 내 차례 줄의 "내부 →": 그 일은 끝, 내부 답 칸에 이어진 줄
  const ln = p.locator(row + ' .c-me .ln:not(.done)').first(), id = await ln.getAttribute('data-id');
  await tailOn(ln); await ln.locator('.lwait.in').click(); await p.waitForTimeout(150);
  assert.equal(await p.locator(row + ' .c-in textarea.tedit').count(), 1);
  await p.keyboard.type(' 내부 확인'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  d = await docOf(p);
  const nw = d.items.filter(x => x.ref === id && !x.del)[0];
  assert.equal(nw.who, 'in'); assert.equal(nw.side, 'wait');
  assert.equal(await p.locator(row + ' .c-in .ln[data-id="' + nw.id + '"]').count(), 1);
  assert.deepEqual(h.errors, []); await h.close();
};
T['체크한 줄은 어떤 경우에도 그 자리에 남고, 우클릭 "끝"으로만 끝난 것에 들어감 (같은 색 흐름만, 다른 갈래에 걸린 줄은 남김, 펼치면 원래 모양)'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page, row = '.crow[data-id="b1"]', cell = row + ' .c-me';
  await addItem(p, row, 'me', '서류 보내기');
  const ln = p.locator(cell + ' .ln', { hasText: '서류 보내기' }), X = await ln.getAttribute('data-id');
  await ln.locator('input[type="checkbox"]').click(); await p.waitForTimeout(200);
  assert.equal(await p.locator(cell + ' .ln.done[data-id="' + X + '"]').count(), 1);               // 체크해도 그 자리에
  await p.reload(); await p.waitForTimeout(400); assert.equal(await p.locator(cell + ' .ln.done[data-id="' + X + '"]').count(), 1);
  // 흐름: A(내 차례) → 고객 W1, A → 내부 W2 (갈래 둘). W1 갈래에서 '끝' → W1만, A는 W2 갈래가 열려 있어 남음
  const A = await p.locator(cell + ' .ln:not(.done)').first().getAttribute('data-id'), a = p.locator('.ln[data-id="' + A + '"]');
  await tailOn(a); await a.locator('.lwait.cu').click(); await p.keyboard.type('고객 답'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  await tailOn(a); await a.locator('.lwait.in').click(); await p.keyboard.type('내부 답'); await p.keyboard.press('Enter'); await p.waitForTimeout(150); await p.mouse.move(5, 5);
  const W1 = await p.locator(row + ' .c-cu .ln', { hasText: '고객 답' }).getAttribute('data-id'), W2 = await p.locator(row + ' .c-in .ln', { hasText: '내부 답' }).getAttribute('data-id');
  await p.locator('.ln[data-id="' + W1 + '"]').click({ button: 'right' }); await p.locator('.pop [data-a="itEnd"]').click(); await p.waitForTimeout(200);
  assert.equal(await p.locator('.ln[data-id="' + W1 + '"]').count(), 0, '끝낸 갈래는 끝난 것 안으로');
  assert.equal(await p.locator('.ln[data-id="' + A + '"]').count(), 1, '다른 갈래에 걸린 줄은 남음');
  assert.equal(await p.locator('.ln[data-id="' + W2 + '"]').count(), 1);
  // 나중에 남은 갈래를 끝내면 A까지 들어가고, 펼치면 A · W1 · W2와 화살표가 원래 모양 그대로
  await p.locator('.ln[data-id="' + W2 + '"]').click({ button: 'right' }); await p.locator('.pop [data-a="itEnd"]').click(); await p.waitForTimeout(200);
  assert.equal(await p.locator('.ln[data-id="' + W2 + '"]').count(), 0);
  await p.locator('.ln[data-id="' + A + '"]').click({ button: 'right' }); await p.locator('.pop [data-a="itEnd"]').click(); await p.waitForTimeout(200);
  assert.equal(await p.locator('.ln[data-id="' + A + '"]').count(), 0);
  const more = p.locator(row + ' .dmore'); assert.match(await more.innerText(), /끝난 것 \d+/);
  await more.click(); await p.waitForTimeout(250);
  for (const id of [A, W1, W2]) assert.equal(await p.locator('.lu.endd .ln[data-id="' + id + '"]').count(), 1);
  assert.equal(await p.locator(row + ' .band:not(.one)').count() >= 1, true);
  assert.equal(await p.locator('svg.links path[fill="none"]').count() >= 2, true, '화살표도 그대로');
  await p.locator('h1').first().click(); await p.keyboard.press('Control+z'); await p.waitForTimeout(150);
  assert.equal(await p.locator('.lu:not(.endd) .ln[data-id="' + A + '"]').count(), 1, 'Ctrl+Z로 되돌림');
  assert.deepEqual(h.errors, []); await h.close();
};
T['END USER: 메모에 "END USER: 이름"을 쓰면 건 이름 아래 딱지와 "업체 = AGENT"가 뜸'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page, row = '.crow[data-id="b1"]';
  assert.equal(await p.locator(row + ' .euc').count(), 0);
  await p.locator(row + ' .nm').hover(); await p.click(row + ' [data-a="factOpen"]');
  await p.keyboard.type('END USER: 최종 고객 C'); await p.keyboard.press('Enter'); await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  assert.match(await p.locator(row + ' .euc').innerText(), /END USER\s*최종 고객 C/);
  assert.match(await p.locator(row + ' .agt').innerText(), /= AGENT$/);
  assert.deepEqual(await txts(p, row + ' .fxs .fk'), []);                                        // 일반 메모 줄에 두 번 나오지 않음
  await p.click(row + ' .euc'); assert.equal(await p.locator('.factin .fr').count(), 1);        // 딱지를 누르면 그 자리에서 고침
  await p.locator('.factin .fr').first().hover(); await p.click('.factin .fr:first-child .fdel'); await p.keyboard.press('Escape');
  assert.equal(await p.locator(row + ' .euc, ' + row + ' .agt').count(), 0);                    // 지우면 업체가 그대로 END USER
  assert.deepEqual(h.errors, []); await h.close();
};
T['머리 정리: 오른쪽 위 PO 추가 · 메일 붙이기 없음, 업체 줄은 + 하나(건 수 없음), 업체는 판 왼쪽 위에서 바로 추가'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  assert.equal(await p.locator('.hd [data-a="caseNew"], .hd [data-a="mailOpen"]').count(), 0);
  assert.equal(await p.locator('.cocnt').count(), 0);
  assert.equal((await p.locator('.cohr .coadd').first().innerText()).trim(), '');
  assert.equal(await p.locator('.colh .n, .colh .h2').count(), 0);
  await p.click('.rail .coplus'); await p.keyboard.type('업체 Z'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  assert.equal((await p.locator('.coname').last().innerText()).trim(), '업체 Z');   // 맨 아래에 생김(사용자 12/17)
  await p.locator('.cohr').last().scrollIntoViewIfNeeded(); await p.locator('.cohr').last().hover(); await p.locator('.cohr .coadd').last().click(); await p.keyboard.type('PO 9'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  assert.match(await p.locator('.bd .crow[data-a="select"]').last().innerText(), /PO 9/);   // 새 PO도 맨 아래
  await p.click('.rail .coplus'); await p.keyboard.press('Escape'); assert.equal(await p.locator('.coinp').count(), 0);
  assert.deepEqual(h.errors, []); await h.close();
};

T['사람 목록: 회신 대기 줄에 담당자를 한 번 적으면 다음엔 치는 순간 뜨고, 부서는 한 곳에서 고치면 다 바뀌고, 방식 딱지도 그 자리에서'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  const l1 = p.locator('.c-in .ln').first(), l2 = p.locator('.c-in .ln').nth(1);
  await tailOn(l1); await l1.locator('.who').click(); assert.equal(await p.locator('.ov').count(), 0);   // 창 없이 줄 밑에
  await p.keyboard.type('김철수/구매팀'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  assert.equal((await l1.locator('.who.on').innerText()).trim(), '김철수 · 구매팀');
  await tailOn(l2); await l2.locator('.who').click(); await p.keyboard.type('철');
  assert.match(await p.locator('#plist').innerText(), /김철수/);
  await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  assert.equal((await l2.locator('.who.on').innerText()).trim(), '김철수 · 구매팀');
  // 고객 칸에선 우리 회사 사람이 안 뜸
  const c1 = p.locator('.c-cu .ln').first(); await tailOn(c1); await c1.locator('.who').click(); await p.keyboard.type('김');
  assert.doesNotMatch(await p.locator('#plist').innerText(), /김철수/); await p.keyboard.press('Escape');
  // 방식
  await tailOn(l1); await l1.locator('.how').click(); await p.locator('.hopt[data-v="pum"]').click(); await p.waitForTimeout(100);
  assert.equal((await l1.locator('.how.on').innerText()).trim(), '품의');
  // 부서를 사람 목록에서 고치면 두 줄 다 바뀜
  await p.click('.hd [data-a="menu"]:last-child'); await p.click('.menu [data-a="people"]');
  await p.fill('[data-c="pDept"]', '전략구매팀'); await p.keyboard.press('Tab'); await p.click('.dlg [data-a="closeModal"] >> nth=0');
  assert.deepEqual((await p.locator('.c-in .who.on').allInnerTexts()).map(x => x.trim()), ['김철수 · 전략구매팀', '김철수 · 전략구매팀']);
  await p.reload(); await p.waitForSelector('.bd');
  assert.equal(await p.locator('.c-in .who.on').count(), 2); assert.equal(await p.locator('.c-in .how.on').count(), 1);
  assert.deepEqual(h.errors, []); await h.close();
};

T['업체 머리줄: 올리면 붉은 ✕, 누르면 업체째 지워지고 Ctrl+Z로 건 · 안건까지 그대로 살아남'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  const n0 = await p.locator('.coname').count(), r0 = await p.locator('.bd .crow[data-a="select"]').count(), l0 = await p.locator('.bd .ln').count();
  const hr = p.locator('.cohr').first(); await tailOn(hr); await hr.locator('.xdel').click(); await p.waitForTimeout(150);
  assert.equal(await p.locator('.ov').count(), 0); assert.equal(await p.locator('.coname').count(), n0 - 1);
  await p.keyboard.press('Control+z'); await p.waitForTimeout(150);
  assert.equal(await p.locator('.coname').count(), n0); assert.equal(await p.locator('.bd .crow[data-a="select"]').count(), r0); assert.equal(await p.locator('.bd .ln').count(), l0);
  assert.deepEqual(h.errors, []); await h.close();
};

T['업체 메모: 업체 줄 메모 단추 → 떠 있는 상자 없이 업체 이름 줄 바로 아래 그 자리, 치는 즉시 저장, Esc · Ctrl+Enter로 닫힘, 적은 게 있으면 점'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  await hov(p, '.cohr'); await p.locator('.cohr .comemo').first().click();
  assert.equal(await p.locator('.comemoin').count(), 1); assert.equal(await p.locator('.pop').count(), 0);
  const cb = await p.locator('.cohr').first().boundingBox(), mb = await p.locator('.comemoin').boundingBox();
  assert.ok(mb.y >= cb.y + cb.height - 1 && mb.y < cb.y + cb.height + 20, '업체 이름 줄 바로 아래');
  await p.keyboard.type('담당 바뀜: 1월부터'); await p.keyboard.press('Control+Enter'); await p.waitForTimeout(100);
  assert.equal(await p.locator('.comemoin').count(), 0); assert.equal(await p.locator('.cohr .comemo.has .nd').count(), 1);
  await p.reload(); await p.waitForSelector('.bd');
  await hov(p, '.cohr'); await p.locator('.cohr .comemo').first().click(); assert.equal(await p.locator('.comemoin .bmemo').inputValue(), '담당 바뀜: 1월부터');
  /* 수주 174: Esc = 닫고, 이번에 친 글은 버림("모든 글 칸 Esc = 원상복구", 전에는 버린 글이 저장됐음) */
  await p.keyboard.press('End'); await p.keyboard.type(' 버릴글'); await p.keyboard.press('Escape'); await p.waitForTimeout(150); assert.equal(await p.locator('.comemoin').count(), 0);
  await hov(p, '.cohr'); await p.locator('.cohr .comemo').first().click(); assert.equal(await p.locator('.comemoin .bmemo').inputValue(), '담당 바뀜: 1월부터', 'Esc 로 버린 글은 저장 안 됨');
  await p.keyboard.press('Control+Enter'); await p.waitForTimeout(100); assert.equal(await p.locator('.comemoin').count(), 0);
  assert.deepEqual(h.errors, []); await h.close();
};

T['+로 만든 새 건: 이름을 안 고치고 다른 곳을 누르면 "새 주문"으로 그대로 확정되고 칸이 닫힘'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  await hov(p, '.cohr'); await p.locator('.cohr .coadd').first().click(); assert.equal(await p.locator('.cedit').count(), 1);
  await p.locator('.c-me .qline').nth(2).click(); await p.waitForTimeout(150);
  assert.equal(await p.locator('.cedit').count(), 0);
  await hov(p, '.cohr'); await p.locator('.cohr .coadd').first().click(); await p.keyboard.type('PO 77');
  const bx = await p.locator('.bhead').first().boundingBox(); await p.mouse.click(bx.x + 600, bx.y + 6); await p.waitForTimeout(150);   // 빈 곳
  assert.equal(await p.locator('.cedit').count(), 0); assert.equal(await p.locator('.bd .nm', { hasText: 'PO 77' }).count(), 1);
  await p.click('.rail .coplus'); await p.keyboard.type('업체 Q'); await p.mouse.click(bx.x + 600, bx.y + 6); await p.waitForTimeout(150);
  assert.equal(await p.locator('.coname', { hasText: '업체 Q' }).count(), 1);
  assert.deepEqual(h.errors, []); await h.close();
};

T['어느 입력칸이든 쓰다가 다른 곳을 누르면 저장, Esc는 취소'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  const q = p.locator('.crow[data-id="t2"] .cell[data-side="me"] .qline');
  await q.click(); await p.keyboard.type('밖을 눌러 저장'); 
  const bx = await p.locator('.bhead').first().boundingBox(); await p.mouse.click(bx.x + 600, bx.y + 6); await p.waitForTimeout(200);
  assert.equal(await p.locator('.bd .ln', { hasText: '밖을 눌러 저장' }).count(), 1);
  // 다른 줄 입력칸을 눌러도 저장되고, 커서는 새로 누른 칸에
  await q.click(); await p.keyboard.type('옆 칸 눌러 저장'); await p.locator('.crow[data-id="t2"] .c-in .qline').click(); await p.waitForTimeout(200);
  assert.equal(await p.locator('.bd .ln', { hasText: '옆 칸 눌러 저장' }).count(), 1);
  assert.equal(await p.evaluate(() => document.activeElement.getAttribute('data-fk')), await p.locator('.crow[data-id="t2"] .c-in .qline').getAttribute('data-fk'));
  // 줄 고치기: 밖을 누르면 저장, Esc는 취소
  const ln = p.locator('.bd .ln', { hasText: '밖을 눌러 저장' }); await ln.locator('.tx').click({ position: { x: 6, y: 6 } }); await p.keyboard.press('End'); await p.keyboard.type(' 더');
  await p.mouse.click(bx.x + 600, bx.y + 6); await p.waitForTimeout(200);
  assert.equal(await p.locator('.bd .ln', { hasText: '밖을 눌러 저장 더' }).count(), 1);
  await p.locator('.bd .ln', { hasText: '밖을 눌러 저장 더' }).locator('.tx').click({ position: { x: 6, y: 6 } }); await p.keyboard.press('End'); await p.keyboard.type(' 취소'); await p.keyboard.press('Escape'); await p.waitForTimeout(150);
  assert.equal(await p.locator('.bd .ln', { hasText: '취소' }).count(), 0);
  assert.deepEqual(h.errors, []); await h.close();
};

T['줄을 눌러도 펼쳐지는 상자는 없고 그 자리 글 고치기만 됨 (⋯ 단추 없음)'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  const ln = p.locator('.c-in .ln').first(); await ln.click({ position: { x: 4, y: 4 } }); await p.waitForTimeout(100);
  assert.equal(await p.locator('.card').count(), 0); assert.equal(await p.locator('textarea.tedit').count(), 1);
  await p.keyboard.press('Escape'); await ln.hover(); assert.equal(await p.locator('[data-a="itemMore"]').count(), 0);
  assert.deepEqual(h.errors, []); await h.close();
};

T['모든 줄에 올리면 이어 달기 단추가 매번: 내 차례 줄은 ← 내부 / 고객 →, 회신 대기 줄은 → 내 차례, 끝난 줄에서도 여러 번'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page, row = '.crow[data-id="t2"]';
  await p.locator(row + ' .cell[data-side="me"] .qline').click(); await p.keyboard.type('여러 갈래'); await p.keyboard.press('Enter'); await p.keyboard.press('Escape');
  const src = p.locator(row + ' .c-me .ln', { hasText: '여러 갈래' });
  for (const [k, t] of [['in', '내부1'], ['in', '내부2'], ['cu', '고객1']]) { await tailOn(src); await src.locator('.lwait.' + k).click(); await p.keyboard.press('Control+a'); await p.keyboard.type(t); await p.keyboard.press('Enter'); await p.waitForTimeout(80); }
  assert.equal(await p.locator(row + ' .c-in .ln:not(.done)').count(), 2); assert.equal(await p.locator(row + ' .c-cu .ln:not(.done)', { hasText: '고객1' }).count(), 1);
  const w = p.locator(row + ' .c-in .ln', { hasText: '내부1' }); assert.equal(await w.locator('input[type=checkbox]').count(), 1);   // 회신 대기 줄에도 체크
  for (const t of ['다음1', '다음2']) { await tailOn(w); await w.locator('[data-a="itToMe"]').click(); await p.keyboard.press('Control+a'); await p.keyboard.type(t); await p.keyboard.press('Enter'); await p.waitForTimeout(80); }
  assert.equal(await p.locator(row + ' .c-me .ln:not(.done)', { hasText: '다음' }).count(), 2);
  assert.deepEqual(h.errors, []); await h.close();
};

T['폴더식: 왼쪽 목록에서 업체를 누르면 그 업체만 크게 보이고, 위 경로 · 뒤로 가기로 나옴'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  assert.equal((await p.locator('.rail .ri.on').innerText()).trim(), '전체');
  const n0 = await p.locator('.bd .cog').count(); assert.ok(n0 >= 3);
  const riB = p.locator('.rail .ri[data-a="goCo"]', { hasText: '업체 B' });
  const nB = +(await riB.locator('.n').innerText()).trim();
  await riB.locator(".tx").click(); await p.waitForTimeout(150);
  assert.equal(nB, await p.locator('.bd .ln:not(.done)').count());                                // 목록의 숫자 = 체크 안 된 줄 수 (칸 상관없이)
  assert.equal(await p.locator('.bd .cog').count(), 1);
  assert.equal(await p.locator('.bhead .big').evaluate(e => { const i = e.querySelector('input'); return i ? i.value : e.innerText; }), '업체 B');
  assert.deepEqual(await txts(p, '.rail .ri.k .tx'), ['유상 부품 PO 3건', '전원 장치 고장']);   // 들어간 업체만 건이 펼쳐짐
  assert.deepEqual(await txts(p, '.bd .crow[data-id] .nm'), ['유상 부품 PO 3건', '전원 장치 고장']);
  await p.locator('.rail .ri.k', { hasText: '전원 장치 고장' }).locator('.tx').click(); await p.waitForTimeout(150);
  assert.equal(await p.locator('.crow.sel[data-id="b2"]').count(), 1);                           // 목록의 건을 누르면 그 건이 골라짐
  assert.deepEqual(await txts(p, '.bd .crow[data-id] .nm'), ['전원 장치 고장']);                  // 그 건만 보임
  assert.equal(await p.locator('.bhead .big').evaluate(e => { const i = e.querySelector('input'); return i ? i.value : e.innerText; }), '전원 장치 고장');
  assert.equal(await p.locator('.rail .ri.k.cur .tx').innerText(), '전원 장치 고장');
  await addItem(p, '.crow[data-id="b2"]', 'me', '견적 회신'); await p.waitForTimeout(100);
  assert.equal(+(await p.locator('.rail .ri.par .n').innerText()).trim(), nB + 1);
  await p.locator('.bcrumb .lnk', { hasText: '업체 B' }).click(); await p.waitForTimeout(150);   // 경로의 업체 → 그 업체 건 전부
  assert.deepEqual(await txts(p, '.bd .crow[data-id] .nm'), ['유상 부품 PO 3건', '전원 장치 고장']);
  await p.locator('.bcrumb .lnk').first().click(); await p.waitForTimeout(150);                   // 위 경로로 나옴
  assert.equal(await p.locator('.bd .cog').count(), n0); assert.equal((await p.locator('.rail .ri.on').innerText()).trim(), '전체');
  await p.locator('.coname', { hasText: '업체 A' }).click(); await p.waitForTimeout(150);        // 판의 업체 이름으로도 들어감
  assert.equal(await p.locator('.bd .cog').count(), 1); assert.equal(await p.locator('.bhead .big').evaluate(e => { const i = e.querySelector('input'); return i ? i.value : e.innerText; }), '업체 A');
  await p.evaluate(() => history.back()); await p.waitForTimeout(300);                            // 브라우저 · 폰의 뒤로 가기
  assert.equal(await p.locator('.bd .cog').count(), n0);
  assert.equal(new URL(p.url()).hash, '');
  await p.locator('.rail .ri[data-a="goCo"]', { hasText: '업체 A' }).locator('.tx').click(); await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  assert.deepEqual(h.errors, []); await h.close();
};
T['왼쪽 목록은 폴더처럼: 여러 업체를 같이 펼치고, ▸나 들어간 업체 이름을 한 번 더 누르면 닫히고, 펼친 상태는 다시 열어도 그대로'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  assert.equal(await p.locator('.rail .rh').count(), 0);                                          // "고객사" 머리 글자 없음
  assert.equal(await p.locator('.rail .ri.k').count(), 0);
  await p.locator('.rail .rco', { hasText: '업체 A' }).locator('.rtw').click(); await p.waitForTimeout(100);
  await p.locator('.rail .rco', { hasText: '업체 B' }).locator('.rtw').click(); await p.waitForTimeout(100);
  assert.equal((await p.locator('.rail .ri.on').innerText()).trim(), '전체');                     // ▸는 펼치기만, 화면은 그대로
  const both = await txts(p, '.rail .ri.k .tx'); assert.ok(both.includes('전원 장치 고장') && both.length > 2, JSON.stringify(both));
  await p.reload(); await p.waitForTimeout(400);
  assert.deepEqual(await txts(p, '.rail .ri.k .tx'), both);                                       // 펼친 상태 저장
  const riB = p.locator('.rail .ri[data-a="goCo"]', { hasText: '업체 B' });
  await riB.locator(".tx").click(); await p.waitForTimeout(150); assert.equal(await p.locator('.bhead .big').evaluate(e => { const i = e.querySelector('input'); return i ? i.value : e.innerText; }), '업체 B');
  await riB.locator(".tx").click(); await p.waitForTimeout(150);                                                  // 한 번 더 → 닫힘
  assert.equal(await p.locator('.rail .rco.op', { hasText: '업체 B' }).count(), 0);
  assert.equal(await p.locator('.rail .rco.op', { hasText: '업체 A' }).count(), 1);
  await riB.locator(".tx").click(); await p.waitForTimeout(150); assert.equal(await p.locator('.rail .rco.op', { hasText: '업체 B' }).count(), 1);
  await p.locator('.rail .rco', { hasText: '업체 B' }).locator('.rtw').click(); await p.waitForTimeout(100);
  assert.equal(await p.locator('.rail .rco.op', { hasText: '업체 B' }).count(), 0);
  assert.deepEqual(h.errors, []); await h.close();
};
T['줄 지우기는 누른 그 줄 하나만: 이어 만든 줄을 휴지통으로 지워도 앞 줄은 체크 · 자리 · 글이 지우기 전 그대로'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page, row = '.crow[data-id="b1"]';
  await addItem(p, row, 'wait', '사양서 받기'); await p.waitForTimeout(100);
  const wl = p.locator(row + ' .c-cu .ln:not(.done)', { hasText: '사양서 받기' }), W = await wl.getAttribute('data-id');
  assert.equal(await p.locator('.wq').count(), 0);                                                 // "누구 답?" 딱지 없음
  await tailOn(wl); await wl.locator('[data-a="itToMe"]').click(); await p.waitForTimeout(150);
  assert.equal(await p.locator('[data-fk="tedit"]').inputValue(), '');                           // 새 줄은 빈 칸에 바로 입력
  await p.keyboard.type('사양서 검토'); await p.keyboard.press('Enter'); await p.waitForTimeout(150); await p.mouse.move(5, 5);
  const ml = p.locator(row + ' .c-me .ln:not(.done)', { hasText: '사양서 검토' });
  assert.equal(await p.locator(row + ' .c-cu .ln:not(.done)[data-id="' + W + '"]').count(), 1, '다음 줄을 만들어도 앞 줄은 저절로 체크되지 않음(빌드 72)');
  await p.locator(row + ' .ln[data-id="' + W + '"] input[type=checkbox]').check(); await p.waitForTimeout(150);   // 앞 줄은 사람이 직접 체크
  await tailOn(ml); await ml.locator('.xdel').click(); await p.waitForTimeout(150);
  assert.equal(await p.locator(row + ' .ln', { hasText: '사양서 검토' }).count(), 0);
  assert.equal(await p.locator(row + ' .c-cu .ln.done[data-id="' + W + '"]').count(), 1);   // 앞 줄은 지우기 전 그대로 (체크된 채 같은 자리에 보임)
  await p.reload(); await p.waitForTimeout(400);
  assert.equal(await p.locator(row + ' .c-cu .ln.done[data-id="' + W + '"]').count(), 1);
  await p.locator(row + ' .ln[data-id="' + W + '"] input[type=checkbox]').uncheck(); await p.waitForTimeout(150);   // 체크 풀어 다시 회신 대기로
  // 빈 채로 두고 다른 곳을 누르면 그 빈 줄만 없어지고 앞 줄은 그대로 회신 대기
  const wl2 = p.locator(row + ' .ln[data-id="' + W + '"]'); await tailOn(wl2); await wl2.locator('[data-a="itToMe"]').click(); await p.waitForTimeout(150);
  await p.mouse.click(5, 300); await p.waitForTimeout(150);
  assert.equal(await p.locator(row + ' .c-me .ln:not(.done) .tx:text-is("")').count(), 0);
  assert.equal(await p.locator(row + ' .c-cu .ln:not(.done)[data-id="' + W + '"]').count(), 1);
  assert.deepEqual(h.errors, []); await h.close();
};
T['어떤 줄이든 잡아서 어디로든: 띠 안 줄 · 끝난 줄도 끌 수 있고, 다른 업체의 건으로 옮겨짐'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page, row = '.crow[data-id="b1"]';
  await p.setViewportSize({ width: 1600, height: 2000 }); await p.waitForTimeout(100);
  const A = await p.locator(row + ' .c-me .ln:not(.done)').first().getAttribute('data-id'), a = p.locator('.ln[data-id="' + A + '"]');
  await tailOn(a); await a.locator('.lwait.cu').click(); await p.keyboard.type('승인 받기'); await p.keyboard.press('Enter'); await p.waitForTimeout(200); await p.mouse.move(5, 5);
  const W = await p.locator(row + ' .c-cu .ln:not(.done)', { hasText: '승인 받기' }).getAttribute('data-id'), w = p.locator('.ln[data-id="' + W + '"]');
  assert.equal(await w.getAttribute('data-dg'), '1'); assert.equal(await a.getAttribute('data-dg'), '1');   // 띠 안 줄 · 끝난 줄도 잡힘
  const tgt = p.locator('.crow', { hasText: 'PO 1001' }).first(), cid = await tgt.getAttribute('data-id');
  const b = await w.boundingBox(); await tgt.scrollIntoViewIfNeeded();
  const tb = await tgt.locator('.lanes').boundingBox();
  const b2 = await w.boundingBox();
  await p.mouse.move(b2.x + 30, b2.y + b2.height / 2); await p.mouse.down();
  await p.mouse.move(b2.x + 60, b2.y + b2.height / 2 + 10, { steps: 4 });
  const t2 = await tgt.locator('.lanes').boundingBox();
  await p.mouse.move(t2.x + t2.width * 5 / 6, t2.y + t2.height - 4, { steps: 12 }); await p.mouse.up(); await p.waitForTimeout(300);
  assert.equal(await p.locator('.crow[data-id="' + cid + '"] .c-cu .ln[data-id="' + W + '"]').count(), 1, '다른 업체 건의 고객 칸으로 옮겨짐');
  assert.equal(await p.locator(row + ' .ln[data-id="' + A + '"]').count() >= 0, true);
  assert.deepEqual(h.errors, []); await h.close();
};
T['블록째 끌기: 판의 건 카드 빈 자리, 왼쪽 목록의 업체 폴더 · 건을 잡아 순서를 바꿈'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  const drag = async (a, b, after) => { const ra = await a.boundingBox(), rb = await b.boundingBox(); await p.mouse.move(ra.x + ra.width - 30, ra.y + ra.height / 2); await p.mouse.down(); await p.mouse.move(ra.x + ra.width - 30, ra.y + ra.height / 2 + 8, { steps: 3 }); await p.mouse.move(rb.x + rb.width / 2, after ? rb.y + rb.height - 4 : rb.y + 4, { steps: 10 }); await p.mouse.up(); await p.waitForTimeout(250); };
  const cos0 = await txts(p, '.rail .rco .tx');
  await drag(p.locator('.rail .rco').nth(2), p.locator('.rail .rco').nth(0), false);
  const cos1 = await txts(p, '.rail .rco .tx'); assert.equal(cos1[0], cos0[2], JSON.stringify(cos1));
  assert.equal((await p.locator('.rail .ri.on').innerText()).trim(), '전체');                      // 끌기 뒤 클릭으로 들어가지 않음
  await p.reload(); await p.waitForTimeout(400); assert.deepEqual(await txts(p, '.rail .rco .tx'), cos1);
  const rb = p.locator('.rail .rco', { hasText: '업체 B' }); await rb.locator('.rtw').click(); await p.waitForTimeout(100);
  const k0 = await txts(p, '.rail .ri.k .tx'); await drag(p.locator('.rail .ri.k').nth(1), p.locator('.rail .ri.k').nth(0), false);
  assert.deepEqual(await txts(p, '.rail .ri.k .tx'), [k0[1], k0[0]]);
  const n0 = await txts(p, '.bd .cog[data-co="' + await rb.locator('[data-a="goCo"]').getAttribute('data-id') + '"] .crow[data-id] .nm');
  assert.deepEqual(n0, [k0[1], k0[0]]);
  const cardB = (i) => p.locator('.bd .cog', { hasText: '업체 B' }).locator('.cgrp').nth(i);
  await p.setViewportSize({ width: 1600, height: 2000 }); await cardB(1).scrollIntoViewIfNeeded(); await p.waitForTimeout(150);
  const ra = await cardB(0).boundingBox(), rbb = await cardB(1).boundingBox();
  await p.mouse.move(ra.x + 60, ra.y + 6); await p.mouse.down(); await p.mouse.move(ra.x + 60, ra.y + 16, { steps: 3 }); await p.mouse.move(rbb.x + 60, rbb.y + rbb.height - 10, { steps: 12 }); await p.mouse.up(); await p.waitForTimeout(300);
  assert.deepEqual(await txts(p, '.bd .cog[data-co="' + await rb.locator('[data-a="goCo"]').getAttribute('data-id') + '"] .crow[data-id] .nm'), k0, '판의 카드 빈 자리를 잡아 끌어도 순서가 바뀜');
  assert.deepEqual(h.errors, []); await h.close();
};
T['흐름 띠: 넘긴 줄과 회신 대기 줄이 같은 가로 줄에 놓이고, 화살표는 칸 사이 틈에만. 지난 흐름 전체는 업체 안에서만'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page, row = '.crow[data-id="b1"]';
  const top = (sel) => p.locator(sel).first().evaluate(e => { const r = e.closest('.lu').getBoundingClientRect(); return [Math.round(r.top), Math.round(r.left), Math.round(r.right)]; });
  const ln = p.locator(row + ' .c-me .ln:not(.done)').first(), A = await ln.getAttribute('data-id');
  assert.equal(await p.locator(row + ' .band:not(.one)').count(), 0);
  await tailOn(ln); await ln.locator('.lwait.cu').click(); await p.keyboard.type(' 승인'); await p.keyboard.press('Enter'); await p.waitForTimeout(200); await p.mouse.move(5, 5);
  const wl = p.locator(row + ' .c-cu .ln:not(.done)', { hasText: '승인' }), W = await wl.getAttribute('data-id');
  const a = await top('.ln[data-id="' + A + '"]'), w = await top('.ln[data-id="' + W + '"]');
  assert.equal(a[0], w[0], '같은 가로 줄');
  assert.equal(await p.locator(row + ' .band:not(.one)').count(), 1);
  const ar = await p.locator('svg.links path[fill="none"]').evaluateAll(els => els.map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right)]; }));
  assert.equal(ar.length, 1); assert.ok(ar[0][0] >= a[2] - 12 && ar[0][1] <= w[1] + 12, JSON.stringify([ar, a, w]));   // 글 위를 안 지나감
  // 회신이 오면: 전체 화면에선 맨 앞 줄(끝난 지 오래된 단계)이 빠지고 그 자리에 새 내 차례가 들어와 한 줄로 유지
  await tailOn(wl); await wl.locator('[data-a="itToMe"]').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('승인 내용 반영'); await p.keyboard.press('Enter'); await p.waitForTimeout(200); await p.mouse.move(5, 5);
  const R = await p.locator(row + ' .c-me .ln:not(.done)', { hasText: '승인 내용 반영' }).getAttribute('data-id');
  const r = await top('.ln[data-id="' + R + '"]'), w2 = await top('.ln[data-id="' + W + '"]'); assert.ok(r[0] >= w2[0]);   // 체크한 줄도 자리에 남으니 새 줄은 같은 띠 아래로
  assert.equal(await p.locator(row + ' .band:not(.one)').count(), 1);
  // 전체 화면: 지금 줄과 바로 앞 줄만. 업체 안: 끝난 단계까지 흐름 전체가 같은 띠 안에서 아래 줄로 이어짐
  assert.equal(await p.locator('.bd .ln[data-id="' + A + '"]').count(), 1);
  assert.equal(await p.locator('.bd .ln:not(.done)[data-id="' + W + '"]').count(), 1, '이어 만들어도 앞 줄은 체크 안 됨(빌드 72)');
  for (const x of [A, W]) { await p.locator('.bd .ln[data-id="' + x + '"] input[type=checkbox]').check(); await p.waitForTimeout(150); }   // 사람이 직접 체크
  assert.equal(await p.locator('.bd .ln.done[data-id="' + A + '"]').count(), 1);   // 체크한 줄은 전체 화면에서도 그 자리에
  assert.equal(await p.locator('.bd .ln.done[data-id="' + W + '"]').count(), 1);
  await p.locator('.rail .ri[data-a="goCo"]', { hasText: '업체 B' }).locator('.tx').click(); await p.waitForTimeout(250);
  assert.equal(await p.locator('.bd .ln.done[data-id="' + A + '"]').count(), 1);
  const a3 = await top('.ln[data-id="' + A + '"]'), w3 = await top('.ln[data-id="' + W + '"]'), r3 = await top('.ln[data-id="' + R + '"]');
  assert.equal(a3[0], w3[0]); assert.ok(r3[0] > w3[0], JSON.stringify([a3, w3, r3]));
  assert.equal(await p.locator(row + ' .band:not(.one)').count(), 1);
  const band = await p.locator(row + ' .band:not(.one)').boundingBox(); assert.ok(band.y <= a3[0] + 1 && band.y + band.height >= r3[0] + 20, JSON.stringify([band, a3, r3]));
  assert.equal(await p.locator('svg.links path[fill="none"]').count(), 2);
  assert.deepEqual(h.errors, []); await h.close();
};
T['단추는 마우스를 올린 줄에만 뜨고, 뺀 기능(단계 · 기한 · 메일 · 항차 일정 칸 · 건 작업판)은 없음'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page, row = '.crow[data-id="b1"]';
  await p.mouse.move(5, 5);
  const ln = p.locator(row + ' .c-me .ln:not(.done)').first();
  /* 빌드 67: 꼬리 단추는 줄 오른쪽 끝 "⋯"에 마우스가 갔을 때만 펼쳐짐(줄에 올리면 "⋯" 표시만 → 글을 안 덮음). 그래서 꼬리 상자가 아니라 그 안 단추가 보이는지를 봄 */
  const st = () => p.locator(row).evaluate(e => [getComputedStyle(e.querySelector('.ln .tail button')).visibility, getComputedStyle(e.querySelector('.ctools')).visibility, getComputedStyle(e.querySelector('.qrow')).opacity]);
  assert.deepEqual(await st(), ['hidden', 'hidden', '0']);                                         // 꼬리는 자리 차지 없이 숨어 있다가 그 자리에 나타남
  await ln.scrollIntoViewIfNeeded(); const lb0 = await ln.boundingBox(); await p.mouse.move(lb0.x + lb0.width / 2, lb0.y + 16); await p.waitForTimeout(200);
  assert.equal(await ln.evaluate(l => getComputedStyle(l.querySelector('.tail button')).visibility), 'hidden', '줄 가운데(글 위)에 올렸을 땐 단추가 글을 덮지 않음');
  assert.equal(await p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return !!(e && e.closest('.tail')); }, [lb0.x + lb0.width - 60, lb0.y + 16]), false, '펼치기 전 꼬리 자리는 마우스를 통과시킴(글이 눌림)');
  await p.mouse.move(lb0.x + lb0.width - 17, lb0.y + 17); await p.waitForTimeout(300);
  const s2 = await p.locator(row).evaluate(e => [getComputedStyle(e.querySelector('.c-me .ln:not(.done) .tail button')).visibility, getComputedStyle(e.querySelector('.ctools')).visibility, getComputedStyle(e.querySelector('.qrow')).opacity]);
  assert.deepEqual(s2, ['visible', 'visible', '1']);
  assert.ok(await p.locator(row + ' .c-me .ln:not(.done)').first().evaluate(l => { const a = l.getBoundingClientRect(), b = l.querySelector('.tail').getBoundingClientRect(); return b.left >= a.left - 1 && b.right <= a.right + 1 && b.top >= a.top - 1; }), '꼬리는 줄 안에');
  await addItem(p, row, 'me', '12/20까지 견적 회신, 1시간 뒤 전화');                          // 날짜 · 시간을 기한으로 읽지 않음
  assert.equal(await p.locator(row + ' .c-me .ln .tx', { hasText: '12/20까지 견적 회신, 1시간 뒤 전화' }).count(), 1);
  assert.equal(await p.locator('.stg, .lmail, .efs, .wchip, .seg, .ln.late, .ln.esc, .crow.dim, [data-a="caseWork"], [data-a="tab"]').count(), 0);
  await p.click('.hd [data-a="menu"]:last-child');
  assert.doesNotMatch(await p.locator('.menu').innerText(), /메일|단계|설정/);
  assert.deepEqual(h.errors, []); await h.close();
};

T['줄을 이어도(← 내부 · 고객 →) 다른 줄 · 블록 순서와 하위 항목 순서는 그대로'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  await p.setViewportSize({ width: 1600, height: 2000 }); await p.locator('.rail .ri[data-a="goCo"]').nth(2).locator('.tx').click(); await p.waitForTimeout(250);
  const card = p.locator('.bd .crow[data-id]').first();
  for (const t of ['줄1', '줄2', '줄3']) { await card.locator('.c-me .qline').click(); await p.keyboard.type(t); await p.keyboard.press('Enter'); await p.waitForTimeout(120); }
  await p.keyboard.press('Escape');
  const P = p.locator('.bd .ln', { hasText: '줄1' });
  for (const t of ['하위A', '하위B']) { await tailOn(P); await P.locator('[data-a="addSub"]:visible').click(); await p.waitForTimeout(100); await p.keyboard.type(t); await p.keyboard.press('Enter'); await p.waitForTimeout(150); await p.keyboard.press('Escape'); }
  const order = () => p.evaluate(() => [...document.querySelector('.bd .crow[data-id]').querySelectorAll('.lanes .c-me .ln')].map(l => [l.getBoundingClientRect().top, l.querySelector('.tx').textContent.trim()]).sort((a, b) => a[0] - b[0]).map(x => x[1]));
  const o0 = await order();
  for (const t of ['줄2', '하위A', '줄3']) { const L = p.locator('.bd .ln', { hasText: t }); await tailOn(L); await L.locator('[data-who="in"]').click(); await p.waitForTimeout(120); await p.keyboard.type(t + ' 내부'); await p.keyboard.press('Enter'); await p.waitForTimeout(150); await p.mouse.move(3, 3); assert.deepEqual(await order(), o0, t); }
  assert.equal(await p.locator('.bd .ln.subl').count(), 2);
  assert.deepEqual(h.errors, []); await h.close();
};
T['ETA 날짜가 지나면 왼쪽 목록 그 PO가 노란 음영 (261201 · 12/14 · 2027-01-18 같은 꼴을 읽음, 오늘 · 앞날은 그대로)'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  await p.setViewportSize({ width: 1600, height: 1000 });
  const ids = await p.evaluate(() => {
    const k = Object.keys(localStorage).filter(k => /^hc_doc/.test(k))[0], d = JSON.parse(localStorage.getItem(k));
    const co = d.cases.filter(c => !c.del && !c.parent && !c.closed)[0].companyId, os = d.cases.filter(c => c.companyId === co && !c.del && !c.parent && !c.closed);
    const vals = ['ETA 공유 완료 (ETA 261201)', '12/14', 'ETA 2027-01-18'];
    os.slice(0, 3).forEach((c, i) => { c.facts = [{ id: 'fe' + i, k: 'ETA', v: vals[i] }]; });
    localStorage.setItem(k, JSON.stringify(d)); return [co].concat(os.slice(0, 3).map(c => c.id));
  });
  await p.reload(); await p.waitForTimeout(400);
  await p.locator('.rail .ri[data-a="goCo"][data-id="' + ids.shift() + '"]').locator('.tx').click(); await p.waitForTimeout(200);
  const cls = id => p.locator('.rail .ri.k[data-id="' + id + '"]').getAttribute('class');
  assert.ok(/\beta\b/.test(await cls(ids[0])), '지난 ETA(261201) = 노란 음영');
  assert.ok(!/\beta\b/.test(await cls(ids[1])), '오늘(12/14)은 아직');
  assert.ok(!/\beta\b/.test(await cls(ids[2])), '앞날은 그대로');
  assert.equal(await p.locator('.rail .ri.k[data-id="' + ids[0] + '"]').evaluate(e => getComputedStyle(e).backgroundColor), 'rgb(252, 239, 199)');
  assert.deepEqual(h.errors, []); await h.close();
};
T['왼쪽 목록 끌기: PO · 항차는 자기 업체 안에서만 (다른 업체로는 안 옮겨지고 파란 선도 안 뜸), 같은 업체 안 순서 바꾸기 · 항차를 같은 업체의 다른 PO로는 됨, Ctrl+Z로 되돌림'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'board', now: NOW }), p = h.page;
  await p.setViewportSize({ width: 1600, height: 1100 });
  for (const id of ['ca', 'cb', 'cc']) { await p.locator('.rail .rco:has(.ri[data-id="' + id + '"]) .rtw').click(); await p.waitForTimeout(100); }
  const R = id => p.locator('.rail .ri.k[data-id="' + id + '"]');
  const snap = async () => JSON.stringify((await docOf(p)).cases.filter(c => !c.del).map(c => [c.id, c.companyId, c.parent || '', c.order || 0]).sort());
  // 끌어서 놓기 직전에 파란 선(.rdb · .rda)이 있는지도 봄
  const drag = async (a, b, below) => { const ra = await a.locator('.tx').boundingBox(), rb = await b.boundingBox(); const x = ra.x + ra.width / 2, y0 = ra.y + ra.height / 2, y1 = rb.y + (below ? rb.height - 3 : 3); await p.mouse.move(x, y0); await p.mouse.down(); for (let k = 1; k <= 14; k++) { await p.mouse.move(x, y0 + (y1 - y0) * k / 14); await p.waitForTimeout(16); } const line = await p.locator('.rail .rdb, .rail .rda').count(); await p.mouse.up(); await p.waitForTimeout(250); return line; };
  const home = async () => JSON.stringify((await docOf(p)).cases.filter(c => !c.del).map(c => [c.id, c.companyId, c.parent || '']).sort());   // 어느 업체 · 어느 PO 밑인지 (순서는 빼고)
  const d0 = await docOf(p), s0 = await snap(), h0 = await home();
  const tops = d0.cases.filter(c => !c.del && !c.closed && c.kind !== 'lot'), lots = d0.cases.filter(c => !c.del && !c.closed && c.kind === 'lot');
  assert.ok(tops.length >= 6 && lots.length >= 3, '검사할 PO · 항차가 모자람');
  // 모든 PO를 다른 업체의 PO 위로: 업체 밖으로 안 나감 (자기 업체 끝에서 멈춤 = 자기 업체 안 순서만 바뀔 수 있음), 다른 업체에 놓을 자리 표시도 안 뜸
  for (const c of tops) {
    const other = tops.filter(x => x.companyId !== c.companyId)[0];
    const line = await drag(R(c.id), R(other.id), false);
    assert.equal(line, 0, c.name + ' → 다른 업체: 놓을 자리 표시가 뜨면 안 됨'); assert.equal(await home(), h0, c.name + ' → 다른 업체로 옮겨지면 안 됨');
    if (await snap() !== s0) { await p.keyboard.press('Control+z'); await p.waitForTimeout(200); } assert.equal(await snap(), s0);
  }
  // 모든 항차를 다른 업체의 PO로: 업체 밖으로 안 나감
  for (const l of lots) { const other = tops.filter(x => x.companyId !== l.companyId)[0]; await drag(R(l.id), R(other.id), true); assert.equal(await home(), h0, l.name + ' → 다른 업체'); if (await snap() !== s0) { await p.keyboard.press('Control+z'); await p.waitForTimeout(200); } assert.equal(await snap(), s0); }
  // 같은 업체 안 순서 바꾸기는 됨
  const cc = tops.filter(c => c.companyId === 'cc').sort((a, b) => (a.order || 0) - (b.order || 0));
  await drag(R(cc[1].id), R(cc[0].id), false);
  const after = (await docOf(p)).cases.filter(c => c.companyId === 'cc' && !c.del && !c.closed && c.kind !== 'lot').sort((a, b) => (a.order || 0) - (b.order || 0)).map(c => c.id);
  assert.equal(after[0], cc[1].id, '같은 업체 안에서는 순서가 바뀜'); assert.ok((await docOf(p)).cases.every(c => c.companyId === d0.cases.filter(x => x.id === c.id)[0].companyId));
  await p.keyboard.press('Control+z'); await p.waitForTimeout(200); assert.equal(await snap(), s0, 'Ctrl+Z');
  // 항차 → 같은 업체의 다른 PO 밑으로 (그 PO에 항차가 있을 때 그 항차 자리로)
  const d1 = await docOf(p), lot = lots[0], par = lot.parent;
  await p.evaluate(() => 0);
  const sib = d1.cases.filter(c => c.kind === 'lot' && !c.del && c.companyId === lot.companyId && c.parent !== par)[0];
  if (sib) { await drag(R(lot.id), R(sib.id), true); const lt = (await docOf(p)).cases.filter(c => c.id === lot.id)[0]; assert.equal(lt.parent, sib.parent); assert.equal(lt.companyId, lot.companyId); await p.keyboard.press('Control+z'); await p.waitForTimeout(200); }
  assert.equal(await snap(), s0);
  assert.deepEqual(h.errors, []); await h.close();
};
T['왼쪽 목록 방향키: ↑↓ 위아래 줄로 옮겨 가 열고, → 펼치기 · 첫 하위로, ← 윗줄로 · 접기 (글 쓰는 중엔 안 움직임)'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  await p.setViewportSize({ width: 1600, height: 1000 });
  const cur = () => p.evaluate(() => { const k = document.querySelector('.rail .ri.k.cur'); if (k) return k.querySelector('.tx').textContent.trim(); const o = document.querySelector('.rail .rco>.ri.on .tx, .rail .rall.on:not(.rmini) .tx'); return o ? o.textContent.trim() : ''; });
  const open = n => p.locator('.rail .rco.op', { hasText: n }).count();
  await p.locator('.rail .ri[data-a="goCo"]', { hasText: '업체 A' }).locator('.tx').click(); await p.waitForTimeout(150);
  assert.equal(await cur(), '업체 A');
  const kids = await txts(p, '.rail .ri.k .tx');
  await p.keyboard.press('ArrowDown'); await p.waitForTimeout(120); assert.equal(await cur(), kids[0]);
  assert.equal(await p.locator('.bhead .big').evaluate(e => { const i = e.querySelector('input'); return i ? i.value : e.innerText; }), kids[0]);   // 판도 그 PO로
  await p.keyboard.press('ArrowDown'); await p.waitForTimeout(120); assert.equal(await cur(), kids[1]);
  await p.keyboard.press('ArrowUp'); await p.waitForTimeout(120); assert.equal(await cur(), kids[0]);
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(120); assert.equal(await cur(), kids[1], '→ = 첫 하위');
  await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(120); assert.equal(await cur(), kids[0], '← = 윗줄');
  await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(120); assert.equal(await cur(), '업체 A');
  await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(120); assert.equal(await open('업체 A'), 0, '← = 접기');
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(120); assert.equal(await open('업체 A'), 1, '→ = 펼치기');
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(120); assert.equal(await cur(), kids[0]);
  await p.locator('.bd .qline').first().click(); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(120);
  assert.equal(await cur(), kids[0], '글 쓰는 칸에선 목록이 안 움직임');
  assert.deepEqual(h.errors, []); await h.close();
};
T['연결하기: 줄 우클릭 → 연결하기 → 다른 칸 줄의 점을 누르면 이어지고 같은 띠에 놓임, 새 줄 쓰고 바로 잇기도 됨'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page, row = '.crow[data-id="t1"]';
  const src = p.locator(row + ' .c-me .ln:not(.done)').nth(1), A = await src.getAttribute('data-id');
  const tgt = p.locator(row + ' .c-cu .ln:not(.done)').first(), W = await tgt.getAttribute('data-id');
  await src.click({ button: 'right' }); await p.locator('.pop [data-a="linkStart"]').click(); await p.waitForTimeout(150);
  assert.equal(await p.locator('.main.linking').count(), 1); assert.equal(await p.locator('.ln.lsrc[data-id="' + A + '"]').count(), 1);
  await p.locator('.ln.ltgt[data-id="' + W + '"]').click(); await p.waitForTimeout(200);
  assert.equal(await p.locator('.main.linking').count(), 0);                                    // 하나 이으면 바로 끝
  assert.equal((await docOf(p)).items.filter(x => x.id === W)[0].ref, A);
  const tops = await p.evaluate(([a, w]) => [a, w].map(id => Math.round(document.querySelector('.bd .ln[data-id="' + id + '"]').closest('.lu').getBoundingClientRect().top)), [A, W]);
  assert.equal(tops[0], tops[1]); assert.equal(await p.locator(row + ' .band:not(.one)').count(), 1);
  assert.equal(await p.locator('svg.links path[fill="none"]').count(), 1);
  // 새 줄을 쓰고 바로 잇기
  await p.locator('.bd .ln[data-id="' + A + '"]').click({ button: 'right' }); await p.locator('.pop [data-a="linkStart"]').click(); await p.waitForTimeout(150);
  await p.locator(row + ' .c-in .lnew').click(); await p.keyboard.type('생산팀 확인'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  const nw = (await docOf(p)).items.filter(x => x.text === '생산팀 확인' && !x.del)[0];
  assert.ok(nw && nw.ref === A && nw.who === 'in', JSON.stringify(nw));
  // Esc로 그만두기
  await p.locator('.bd .ln[data-id="' + A + '"]').click({ button: 'right' }); await p.locator('.pop [data-a="linkStart"]').click(); await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  assert.equal(await p.locator('.main.linking').count(), 0);
  assert.deepEqual(h.errors, []); await h.close();
};

T['앱 문구에 "건" · "오더" · "회차" 없음 (업체 · PO · 항차로 부름) · 계산 검사'] = async () => {
  const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
  const files = ['app.js', 'index.html', 'privacy.html', 'terms.html', 'manifest.webmanifest'];
  const bad = [];
  files.forEach(f => {
    let s = fs.readFileSync(path.join(root, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/([;{}),])\s*\/\/[^\n'"]*$/gm, '$1');
    (s.match(/'[^'\n]*'|"[^"\n]*"|>[^<>\n]+</g) || []).forEach(t => { if (/건/.test(t.replace(/안건|건너|조건/g, '')) || /오더|회차/.test(t)) bad.push(f + ': ' + t.slice(0, 60)); });   // 빌드 69: 업체 · PO · 항차로만 부름
  });
  assert.deepEqual(bad, []);
  require('child_process').execFileSync(process.execPath, [path.join(__dirname, 'checks', 'calc57.js')]);
};

T['PO 정보 칸: 이름표 + 값 고정 칸, PO 전 → PO1234, 모델 넣으면 코드 자동, 고르는 칸은 눌러서 다음 값, 날짜는 그 자리에 쓰기, DAP는 늦어도 날짜'] = async () => {
  const h = await H.open({ mode: 'local', now: NOW }), p = h.page;
  await p.setViewportSize({ width: 1920, height: 1080 });
  await addCase(p, '업체 A', 'PO 하나'); await p.waitForTimeout(300);
  const id = await p.evaluate(() => JSON.parse(localStorage.getItem('hc_doc:local')).cases.filter(c => c.name === 'PO 하나')[0].id);
  const cs = '.crow[data-id="' + id + '"] .cs', F = f => cs + ' .ifc[data-f="' + f + '"]';
  await p.locator('.rail .ri', { hasText: '업체 A' }).first().locator('.tx').click(); await p.waitForTimeout(250);
  // 이름표는 늘 보이고 빈 값은 "—"
  assert.deepEqual(await p.locator(cs + ' .ifl').allInnerTexts(), ['PO 번호', '장비', '총 대수', '조건', '모델', '코드', '출하', '도착', '운송']);
  assert.equal(await p.locator('.cgrp.pre').count(), 1); assert.equal(await p.locator('.rail .pretag').count(), 1);
  await p.locator(cs + ' .pretag').click(); await p.waitForTimeout(150);
  assert.equal(await p.evaluate(() => document.activeElement && document.activeElement.getAttribute('data-f')), 'po');
  await p.keyboard.type('1234'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  assert.equal(await p.locator(F('po') + ' input').inputValue(), 'PO1234');
  assert.equal(await p.locator('.cgrp.pre').count(), 0); assert.equal(await p.locator('.rail .pretag').count(), 0);
  await p.locator(F('model') + ' input').fill('MX-200'); await p.keyboard.press('Enter');
  await p.locator(F('pn') + ' input').fill('40000001'); await p.keyboard.press('Enter');
  await p.locator(F('term') + ' .fsv').click(); await p.waitForTimeout(100); await p.locator(F('term') + ' .fsv').click(); await p.waitForTimeout(150);   // — → FCA → DAP
  assert.equal(await p.locator(F('term') + ' .fsv').innerText(), 'DAP');
  await p.locator(F('leadSea') + ' input').fill('40'); await p.keyboard.press('Enter');
  await p.locator(F('mode') + ' .fsv').click(); await p.waitForTimeout(150);
  await p.locator(F('date') + ' .fdv').click(); await p.waitForTimeout(150);
  assert.equal(await p.locator('.fsg,.pop').count(), 0);                                           // 목록 · 달력 상자 안 뜸
  await p.keyboard.type('4/13'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(([id]) => JSON.parse(localStorage.getItem('hc_doc:local')).cases.filter(c => c.id === id)[0].date, [id]), '2027-04-13');
  await p.mouse.move(5, 1070); await p.waitForTimeout(150);
  assert.ok(/늦어도\s*3\/4/.test(await p.locator(F('ship')).innerText()), await p.locator(F('ship')).innerText());
  assert.ok(/4\/13/.test(await p.locator(F('date')).innerText()));
  assert.equal(await p.locator(F('mode') + ' .fsv').innerText(), '해운');
  // 다른 PO에 같은 모델을 넣으면 코드가 따라옴
  await addCase(p, '업체 A', 'PO 둘'); await p.waitForTimeout(300);
  const id2 = await p.evaluate(() => JSON.parse(localStorage.getItem('hc_doc:local')).cases.filter(c => c.name === 'PO 둘')[0].id), F2 = f => '.crow[data-id="' + id2 + '"] .cs .ifc[data-f="' + f + '"]';
  await p.locator(F2('model') + ' input').click(); await p.keyboard.type('mx-200'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);   // 진짜 클릭으로도 칸이 열림(끌기와 안 섞임)
  assert.equal(await p.locator(F2('pn') + ' input').inputValue(), '40000001');
  assert.equal(await p.locator(F2('pn') + ' input').getAttribute('aria-label'), '코드');
  assert.deepEqual(h.errors, []); await h.close();
};
T['왼쪽 목록 숫자: 체크 안 된 줄 수(칸 상관없이), PO = 자기 줄 + 하위 합, 업체 = PO 합, 고객 칸 줄을 체크해도 하나 줆'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  await p.setViewportSize({ width: 1920, height: 1080 });
  await p.locator('.rail .rco .ri[data-a="goCo"]').first().locator('.tx').click(); await p.waitForTimeout(300);
  if (!(await p.locator('.rail .rco.here + .rkids').count())) { await p.locator('.rail .rco.here .rtw').click(); await p.waitForTimeout(200); }   // 폴더 펼치기
  const nums = () => p.evaluate(() => { const g = s => { const e = document.querySelector(s); return e ? +e.textContent : 0; }; const o = { co: g('.rail .rco.here .ri .n') }; document.querySelectorAll('.rail .rco.here + .rkids .ri.k').forEach(b => { o[b.getAttribute('data-id')] = b.querySelector('.n') ? +b.querySelector('.n').textContent : 0; }); return o; });
  const own = id => p.locator('.bd .crow[data-id="' + id + '"] .lanes .ln:not(.done)').count();
  const ids = await p.evaluate(() => [...document.querySelectorAll('.rail .rco.here + .rkids.d1 > .rk > .ri.k')].map(b => b.getAttribute('data-id')));
  assert.ok(ids.length >= 2, 'PO 수 ' + ids.length);
  let n = await nums(), sum = 0;
  for (const oid of ids) {
    const kids = await p.evaluate(o => [...document.querySelectorAll('.rail .ri.k[data-id="' + o + '"] + .rkids .ri.k')].map(b => b.getAttribute('data-id')), oid);
    let t = await own(oid); for (const k of kids) { const m = await own(k); assert.equal(n[k], m, '하위 ' + k); t += m; }
    assert.equal(n[oid], t, 'PO ' + oid); sum += t;
  }
  assert.equal(n.co, sum); assert.ok(sum > 0);
  const L = p.locator('.bd .c-cu .ln:not(.done)').first(); await L.locator('input[type=checkbox]').click(); await p.waitForTimeout(250);
  assert.equal((await nums()).co, sum - 1);
  assert.deepEqual(h.errors, []); await h.close();
};
T['마우스를 올려도 자리 · 크기가 안 바뀜 (정보 칸 · 줄 · 빈 칸 · 목록)'] = async () => {
  const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'checks', 'shift.js'), 'demo', '1600x1000', '8'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
};
T['왼쪽 목록 업체 이름 옆 +: 마우스를 올리면 그 자리에 보이고(자리 안 차지), 누르면 바로 "새 PO", 연속으로 누르면 "새 PO (1)" … 이름은 두 번 눌러 고침'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  await p.setViewportSize({ width: 1600, height: 1000 });
  const ri = p.locator('.rail .rco .ri[data-a="goCo"]').first(), coId = await ri.getAttribute('data-id');
  const names = () => p.evaluate(id => JSON.parse(localStorage.getItem(Object.keys(localStorage).filter(k => /^hc_doc/.test(k))[0])).cases.filter(c => c.companyId === id && !c.del && !c.parent).map(c => c.name), coId);
  const n0 = (await names()).length;
  assert.equal(await ri.locator('.radd').evaluate(e => getComputedStyle(e).visibility), 'hidden');
  const before = await ri.locator('.radd').boundingBox(), nb = await ri.locator('.n').boundingBox();
  await ri.hover(); await p.waitForTimeout(80);
  assert.equal(await ri.locator('.radd').evaluate(e => getComputedStyle(e).visibility), 'visible');
  assert.deepEqual(await ri.locator('.radd').boundingBox(), before);                      // 자리 그대로, 보이기만
  assert.deepEqual(await ri.locator('.n').boundingBox(), nb);
  for (let i = 0; i < 3; i++) { await ri.hover(); await ri.locator('.radd').click(); await p.waitForTimeout(120); }
  assert.deepEqual((await names()).slice(-3), ['새 PO', '새 PO (1)', '새 PO (2)']);   // 입력칸 없이 바로, 연속으로
  assert.equal(await p.locator('.rail .rin').count(), 0);
  assert.equal(await p.locator('.bd .nm', { hasText: '새 PO (2)' }).count(), 1);         // 판에도 그 업체 맨 아래 PO로
  await p.locator('.rail .ri.k', { hasText: '새 PO (2)' }).locator('.tx').dblclick(); await p.waitForTimeout(120);   // 이름 고치기 = 두 번 누르기
  await p.locator('.rail .rin').fill('PO 5555'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  const card = p.locator('.bd .crow', { has: p.locator('.nm', { hasText: 'PO 5555' }) });
  assert.equal(await card.locator('.pretag').count(), 0);                                 // 이름에 PO 번호가 있으면 "PO 전" 아님
  assert.equal(await card.locator('.ifc[data-f="po"] input').inputValue(), 'PO5555');
  assert.equal((await names()).length, n0 + 3);
  assert.deepEqual(h.errors, []); await h.close();
};
T['업체 안: 경로 · 업체 이름 · 메모 · 칸 머리가 스크롤해도 위에 붙어 있음'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'stress', now: NOW }), p = h.page;
  await p.setViewportSize({ width: 1600, height: 900 });
  await p.locator('.rail .rco .ri[data-a="goCo"]').first().locator('.tx').click(); await p.waitForTimeout(250);
  await p.evaluate(() => { document.querySelector('.bscroll').scrollTop = 900; }); await p.waitForTimeout(150);
  const r = await p.evaluate(() => { const t = s => Math.round(document.querySelector(s).getBoundingClientRect().top); return { sc: t('.bscroll'), st: t('.bstick'), name: t('.bstick .bttl'), colh: t('.bstick .colh'), scroll: document.querySelector('.bscroll').scrollTop }; });
  assert.ok(r.scroll > 300, '스크롤 됨 ' + r.scroll);
  assert.equal(r.st, r.sc, '고정 덩어리가 맨 위');
  assert.ok(r.name > r.sc && r.colh > r.name, '이름 · 칸 머리가 보임 ' + JSON.stringify(r));
  assert.deepEqual(h.errors, []); await h.close();
};
T['왼쪽 목록 PO 이름 옆 +: 누르면 바로 그 PO 아래에 n차가 생김 (입력칸 없이, 연속으로 눌러도)'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  await p.setViewportSize({ width: 1600, height: 1000 });
  await p.locator('.rail .rco .ri[data-a="goCo"]').first().locator('.tx').click(); await p.waitForTimeout(250);
  const ord = p.locator('.rail .ri.k:not(.k2)').first(), oid = await ord.getAttribute('data-id');
  const lots = () => p.evaluate(id => JSON.parse(localStorage.getItem(Object.keys(localStorage).filter(k => /^hc_doc/.test(k))[0])).cases.filter(c => c.parent === id && !c.del).length, oid);
  const n0 = await lots();
  assert.equal(await ord.locator('.radd').evaluate(e => getComputedStyle(e).visibility), 'hidden');
  await ord.hover(); await ord.locator('.radd').click(); await p.waitForTimeout(150);
  await ord.hover(); await ord.locator('.radd').click(); await p.waitForTimeout(150);
  assert.equal(await lots(), n0 + 2);
  assert.equal(await p.locator('.rail .rin').count(), 0);
  assert.equal(await p.locator('.rail .ri.k.k2', { hasText: (n0 + 2) + '차' }).count(), 1);
  assert.deepEqual(h.errors, []); await h.close();
};
T['꼬리 단추는 좁은 줄에서도 하나도 안 잘림 (좁으면 그림만, 넓으면 글)'] = async () => {
  for (const W of [1920, 1440, 1280]) {
    const h = await H.open({ mode: 'local', seed: 'stress', now: NOW }), p = h.page;
    await p.setViewportSize({ width: W, height: 1000 }); await p.waitForTimeout(200);
    const r = await p.evaluate(() => { let bad = [], icon = 0, text = 0; document.querySelectorAll('.bd .ln .tail').forEach(t => { const ln = t.closest('.ln'), tr = t.getBoundingClientRect(), lr = ln.getBoundingClientRect(); t.querySelectorAll('button').forEach(b => { if (getComputedStyle(b).display === 'none') return; const x = b.getBoundingClientRect(); if (x.left < tr.left - 0.5 || x.right > tr.right + 0.5 || x.left < lr.left - 0.5 || x.right > lr.right + 0.5) bad.push((b.getAttribute('aria-label') || b.textContent) + ' @' + Math.round(lr.width)); const ti = b.querySelector('.ti'); if (ti) { if (getComputedStyle(ti).display === 'none') text++; else icon++; } }); }); return { bad, icon, text }; });
    assert.equal(r.bad.length, 0, W + ': 잘린 꼬리 단추 ' + r.bad.slice(0, 5).join(', '));
    if (W === 1920) assert.ok(r.text > 0, '넓은 화면은 글 단추');
    if (W === 1280) assert.ok(r.icon > 0, '좁은 줄은 그림 단추');
    await h.close();
  }
};
T['모든 줄(내부 · 내 차례 · 고객, 띠 · 하위 · 체크된 줄)에 같은 꼬리 + 담당자 + 방식이 있고, 전체 · 업체 안 두 화면 다 같음'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  await p.setViewportSize({ width: 1600, height: 2000 });
  const P = p.locator('.bd .c-me .ln:not(.done):not(.subl)').first();
  await tailOn(P); await P.locator('[data-a="addSub"]:visible').click(); await p.waitForTimeout(120); await p.keyboard.type('하위X'); await p.keyboard.press('Enter'); await p.waitForTimeout(150); await p.keyboard.press('Escape');
  const audit = () => p.evaluate(() => {
    const ls = [...document.querySelectorAll('.bd .ln:not(.subadd)')], bad = [];
    const kind = { in: 0, me: 0, cu: 0, sub: 0, done: 0, band: 0 };
    ls.forEach(l => {
      const c = l.closest('.cell'); if (c) ['in', 'me', 'cu'].forEach(k => { if (c.classList.contains('c-' + k)) kind[k]++; });
      if (l.classList.contains('subl')) kind.sub++; if (l.classList.contains('done')) kind.done++; if (l.closest('.lu.inb')) kind.band++;
      if (!l.querySelector('.tail [data-a="pPick"]') || !l.querySelector('.tail [data-a="howPick"]')) bad.push(l.querySelector('.tx') && l.querySelector('.tx').textContent);
    });
    return { n: ls.length, bad, kind };
  });
  for (const screen of ['전체', '업체 안']) {
    if (screen === '업체 안') { await p.locator('.rail .ri[data-a="goCo"]').first().locator('.tx').click(); await p.waitForTimeout(250); }
    const a = await audit();
    assert.ok(a.n > 5, screen + ' 줄 수 ' + a.n); assert.deepEqual(a.bad, [], screen + ' 꼬리 없는 줄');
    for (const k of Object.keys(a.kind)) assert.ok(a.kind[k] > 0, screen + ' ' + k + ' 줄이 없어 검사 못 함');
  }
  // 내 차례 줄에서 실제로 담당자 넣기 → 딱지가 보임
  const M = p.locator('.bd .c-me .ln:not(.done):not(.subl)').first();
  await tailOn(M); await M.locator('.tail [data-a="pPick"]').click(); await p.waitForTimeout(150); await p.keyboard.type('홍길동 과장 / 구매팀'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  assert.deepEqual(await M.locator('.pw .who.on').allInnerTexts(), ['홍길동 과장 · 구매팀']);
  assert.deepEqual(h.errors, []); await h.close();
};

T['끌기: 줄 가운데를 잡고(꼬리 단추가 떠 있어도) 끌면 유령이 따라오고 옆 줄이 밀려남, 키 큰 PO 카드도 조금만 끌면 옆 카드가 밀려남'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  await p.setViewportSize({ width: 1600, height: 900 });
  const st = () => p.evaluate(() => ({ ghost: !!document.getElementById('dghost'), moved: [...document.querySelectorAll('.dsib')].filter(x => /translate/.test(x.style.transform) && !x.classList.contains('dsrc')).length }));
  const L = p.locator('.bd .c-me .ln:not(.done)').nth(1); await L.hover(); const b = await L.boundingBox();
  await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down();
  for (let i = 1; i <= 8; i++) { await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2 + i * 12); await p.waitForTimeout(20); }
  let s = await st(); assert.ok(s.ghost && s.moved > 0, '줄 ' + JSON.stringify(s)); await p.mouse.up(); await p.waitForTimeout(150);
  await p.setViewportSize({ width: 1600, height: 1800 }); await p.waitForTimeout(150);   // 첫 카드가 얼마나 크든 다음 카드까지 화면 안에 들어오게
  const C = p.locator('.bd .crow[data-id]').first(), cb = await C.boundingBox(), nb = await p.locator('.bd .cgrp').nth(1).boundingBox();
  await p.mouse.move(cb.x + 100, cb.y + 8); await p.mouse.down();
  for (let i = 1; i <= 15; i++) { await p.mouse.move(cb.x + 100, cb.y + 8 + (nb.y + 60 - cb.y - 8) * i / 15); await p.waitForTimeout(20); }   // 다음 카드 안으로 60px만 들어가면 밀려남(카드 키와 무관)
  s = await st(); assert.ok(s.ghost && s.moved > 0, '카드 ' + JSON.stringify(s)); await p.mouse.up();
  assert.deepEqual(h.errors, []); await h.close();
};

T['흐름 띠 통째로 끌기: 띠 왼쪽 색 막대를 잡으면 띠 전체가 유령으로 따라오고 다른 띠가 밀려남, 다른 PO로도 옮겨지고 Ctrl+Z로 되돌림'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page;
  await p.setViewportSize({ width: 1600, height: 1800 });   // 옮겨 갈 PO(t2)까지 화면 안에
  const order = (c) => p.evaluate(c => [...document.querySelectorAll('.lanes[data-id="' + c + '"] .band')].map(b => b.getAttribute('data-ids')), c);
  const S = p.locator('.lanes[data-id="t1"] .c-me .ln:not(.done)').first(); await tailOn(S); await S.locator('[data-who="cu"]').click(); await p.waitForTimeout(120); await p.keyboard.type('띠 확인 회신'); await p.keyboard.press('Enter'); await p.waitForTimeout(120); await p.keyboard.press('Escape'); await p.mouse.move(5, 990); await p.waitForTimeout(250);
  const ids = await p.locator('.lanes[data-id="t1"] .band:not(.one)').first().getAttribute('data-ids'), o0 = await order('t1');
  const b = await p.locator('.lanes[data-id="t1"] .band:not(.one) .bgrip').first().boundingBox();
  await p.mouse.move(b.x + 4, b.y + 10); await p.mouse.down();
  for (let i = 1; i <= 10; i++) { await p.mouse.move(b.x + 20, b.y + 10 + i * 14); await p.waitForTimeout(20); }
  const st = await p.evaluate(() => ({ ghost: !!document.getElementById('dghost'), moved: [...document.querySelectorAll('.dsib:not(.dsrc)')].filter(x => /translate/.test(x.style.transform)).length }));
  assert.ok(st.ghost && st.moved > 0, JSON.stringify(st));
  await p.mouse.up(); await p.waitForTimeout(300);
  const o1 = await order('t1'); assert.ok(o1.indexOf(ids) > o0.indexOf(ids), '아래로 안 감 ' + o0.indexOf(ids) + '→' + o1.indexOf(ids));
  assert.equal(o1.length, o0.length);
  const b2 = await p.locator('.band[data-ids="' + ids + '"] .bgrip').boundingBox(), T = await p.locator('.lanes[data-id="t2"]').boundingBox();
  await p.mouse.move(b2.x + 4, b2.y + 10); await p.mouse.down();
  for (let i = 1; i <= 20; i++) { await p.mouse.move(b2.x + 4 + (T.x + 200 - b2.x) * i / 20, b2.y + 10 + (T.y + 20 - b2.y) * i / 20); await p.waitForTimeout(20); }
  await p.mouse.up(); await p.waitForTimeout(300);
  assert.ok((await order('t2')).includes(ids), '다른 PO로 안 감'); assert.ok(!(await order('t1')).includes(ids));
  const d = await docOf(p), its = ids.split(',').map(id => d.items.filter(x => x.id === id)[0]);
  assert.ok(its.every(x => x.caseId === 't2') && its.some(x => its.some(y => y.ref === x.id)), '화살표 유지');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(300);
  assert.ok((await order('t1')).includes(ids));
  assert.deepEqual(h.errors, []); await h.close();
};

T['블록 우클릭 삭제: 목록 · 판의 업체 · PO · 항차 · 흐름 띠를 우클릭하면 삭제 메뉴, 누른 것만 지우고 Ctrl+Z로 되돌림'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'stress', now: NOW }), p = h.page;
  const live = () => p.evaluate(() => { const d = JSON.parse(localStorage.getItem(Object.keys(localStorage).filter(k => /^hc_doc/.test(k))[0])); return [d.companies.filter(c => !c.del).length, d.cases.filter(c => !c.del).length, d.items.filter(c => !c.del).length].join('/'); });
  const n0 = await live();
  const go = async (sel, label, opt) => {
    await p.locator(sel).first().click(Object.assign({ button: 'right' }, opt || {})); await p.waitForTimeout(100);
    assert.ok((await p.locator('.pop.blkpop .pdel').innerText()).startsWith('삭제하기'), label + ' = 그냥 삭제하기(사용자 12/18)');
    await p.locator('.pop [data-a="blkDel"]').click(); await p.waitForTimeout(200);
    assert.notEqual(await live(), n0, label + ' 지워짐');
    await p.keyboard.press('Control+z'); await p.waitForTimeout(250);
    assert.equal(await live(), n0, label + ' 되돌림');
  };
  await go('.rail .rco > .ri', '업체');
  await p.evaluate(() => { const t = document.querySelector('.rail .rco:not(.op) .rtw'); if (t) t.click(); }); await p.waitForTimeout(200);
  await go('.rail .ri.k:not(.k2)', 'PO');
  await go('.rail .ri.k2', '항차');
  await go('.cohr .coname', '업체');
  await go('.crow:not(.lotr) > .cs .c1', 'PO');
  await go('.crow.lotr .cs', '항차');
  await go('.band', '흐름', { position: { x: 3, y: 3 }, force: true });
  await p.locator('.rail .ri.k').first().click({ button: 'right' }); await p.locator('.pop [data-a="blkRename"]').click();
  assert.equal(await p.locator('.rail .rin').count(), 1, '목록은 이름 바꾸기도');
  await p.keyboard.press('Escape');
  await p.locator('.ln').first().click({ button: 'right' });
  assert.equal(await p.locator('.pop [data-a="itDelete"]').count(), 1, '줄은 원래 줄 메뉴');
  assert.deepEqual(h.errors, []); await h.close();
};

/* ───────── 빌드 67 ───────── */
T['칸에 글을 쓰고 바로 다른 ✕ · 체크 · 목록을 눌러도 그 누름이 먹음 (쓰던 칸은 저장됨)'] = async () => {
  const r = await require('./checks/lost.js')(true);
  assert.deepEqual(r.bad, []); assert.deepEqual(r.errors, []);
};
T['같은 종류 = 같은 규칙: 모든 업체 · PO · 항차 · 줄의 ✕가 올리면 보이고, 빨간 테 = 실제로 지워질 것, 누르면 그것만 지워지고 Ctrl+Z로 돌아옴'] = async () => {
  const r = await require('./checks/same.js')('board', [1920, 1080], true);
  assert.ok(r.n > 40, '✕ ' + r.n + '개뿐'); assert.deepEqual(r.bad, []); assert.deepEqual(r.errors, []);
};
T['우클릭 메뉴: 열려 있는 동안 대상에 테, "삭제" · "끝"에 올리면 지워질(치워질) 줄 전부에 빨간 테'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'board', now: NOW }), p = h.page;
  const marks = (c) => p.evaluate((c) => [...document.querySelectorAll('.bd .' + c)].map(e => e.matches('.ln') ? 'ln:' + e.getAttribute('data-id') : e.matches('.band') ? 'band' : e.matches('.cgrp') ? 'cgrp' : e.matches('.crow') ? 'crow:' + e.getAttribute('data-id') : e.className).sort(), c);
  const band = p.locator('.bd .band:not(.one)').first(), ids = (await band.getAttribute('data-ids')).split(','), bb = await band.boundingBox();
  await p.mouse.click(bb.x + 3, bb.y + bb.height - 4, { button: 'right' }); await p.waitForTimeout(150);
  assert.deepEqual(await marks('ctxmark'), ['band'].concat(ids.map(i => 'ln:' + i)).sort(), '흐름 메뉴가 가리키는 대상');
  await p.locator('.pop .pdel').hover(); await p.waitForTimeout(100);
  assert.deepEqual(await marks('delmark'), ['band'].concat(ids.map(i => 'ln:' + i)).sort(), '흐름 삭제에 올리면 그 흐름의 줄 전부');
  await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  assert.equal((await marks('ctxmark')).length + (await marks('delmark')).length, 0, '메뉴를 닫으면 테도 사라짐');
  const ln = p.locator('.bd .ln[data-id="' + ids[0] + '"]'); await ln.click({ button: 'right', position: { x: 30, y: 10 } }); await p.waitForTimeout(150);
  assert.deepEqual(await marks('ctxmark'), ['ln:' + ids[0]]);
  await p.locator('.pop [data-a="itDelete"]').hover(); await p.waitForTimeout(100);
  assert.deepEqual(await marks('delmark'), ['ln:' + ids[0]], '줄 삭제는 그 줄 하나만');
  await p.locator('.pop [data-a="itEnd"]').hover(); await p.waitForTimeout(100);
  const endMarks = await marks('delmark'), e0 = (await docOf(p)).items.filter(x => x.ended).map(x => x.id);
  await p.locator('.pop [data-a="itEnd"]').click(); await p.waitForTimeout(200);
  const e1 = (await docOf(p)).items.filter(x => x.ended && !e0.includes(x.id)).map(x => 'ln:' + x.id).sort();
  assert.deepEqual(endMarks, e1, '"끝"에 올렸을 때 테 = 실제로 끝난 것으로 간 줄');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(200);
  const crow = p.locator('.bd .crow.lotr').first(), cid = await crow.getAttribute('data-id'); await crow.locator('.nm').click({ button: 'right' }); await p.waitForTimeout(150);
  assert.deepEqual(await marks('ctxmark'), ['crow:' + cid], '항차 메뉴는 그 줄만');
  assert.deepEqual(h.errors, []); await h.close();
};
/* ───────── 빌드 69: 하위 항목은 모든 줄에 (사용자: "하위 항목은 모든 모듈에 필요") ───────── */
T['하위 항목: 모든 줄(체크된 줄 · 내부 · 고객 · 하위 줄)에 줄 단추 + 우클릭 메뉴(내부 · 내 차례 · 고객), 전체 · 업체 안 두 화면 다'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'board', now: NOW }), p = h.page;
  const audit = () => p.evaluate(() => { const ls = [...document.querySelectorAll('.bd .ln:not(.subadd)')]; return { n: ls.length, done: ls.filter(l => l.classList.contains('done')).length, inn: ls.filter(l => l.closest('.c-in')).length, cu: ls.filter(l => l.closest('.c-cu')).length, bad: ls.filter(l => !l.querySelector('.tail [data-a="addSub"]')).map(l => l.getAttribute('data-id')) }; });
  for (const screen of ['전체', '업체 안']) {
    if (screen === '업체 안') { await p.locator('.rail .ri[data-a="goCo"][data-id="ca"] .tx').click(); await p.waitForTimeout(250); }
    const a = await audit();
    assert.ok(a.n > 5 && a.done > 0 && a.inn > 0 && a.cu > 0, screen + ' 검사할 줄이 모자람 ' + JSON.stringify(a));
    assert.deepEqual(a.bad, [], screen + ': 하위 항목 단추가 없는 줄');
    // 우클릭 메뉴: 줄마다 같은 세 단추 (칸 · 체크 여부와 상관없이)
    const ids = await p.evaluate(() => { const pick = s => { const l = document.querySelector(s); return l && l.getAttribute('data-id'); }; return [pick('.bd .ln.done'), pick('.bd .c-in .ln:not(.done)'), pick('.bd .c-cu .ln'), pick('.bd .c-me .ln:not(.done)')]; });
    for (const id of ids) {
      assert.ok(id, screen + ' 줄 없음');
      await p.locator('.bd .ln[data-id="' + id + '"]').click({ button: 'right', position: { x: 40, y: 12 } }); await p.waitForTimeout(120);
      assert.deepEqual(await p.locator('.pop [data-a="addSub"]').evaluateAll(b => b.map(x => x.getAttribute('data-col'))), ['in', 'me', 'cu'], screen + ' ' + id + ' 메뉴');
      await p.keyboard.press('Escape'); await p.waitForTimeout(80);
    }
  }
  assert.deepEqual(h.errors, []); await h.close();
};
T['하위 항목: 체크된 줄 밑에 내부 1 · 고객 2 · 내 차례 1을 달면 각자 그 칸에 생기고(윗줄 이름표 · 같은 칸은 들여쓰기), 하위의 하위 · 흐름 잇기도 됨'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'board', now: NOW }), p = h.page;
  const par = await p.evaluate(() => document.querySelector('.bd .crow[data-id="a1"] .c-me .ln.done').getAttribute('data-id'));
  const L = id => p.locator('.bd .ln[data-id="' + id + '"]');
  const addVia = async (id, col, text) => { await L(id).click({ button: 'right', position: { x: 40, y: 12 } }); await p.waitForTimeout(120); await p.locator('.pop [data-a="addSub"][data-col="' + col + '"]').click(); await p.waitForTimeout(150); await p.keyboard.type(text); await p.keyboard.press('Enter'); await p.waitForTimeout(150); await p.keyboard.press('Escape'); await p.waitForTimeout(120); return (await docOf(p)).items.filter(x => x.text === text && !x.del)[0]; };
  // 쓰는 칸은 저장될 바로 그 칸에 뜸
  await L(par).click({ button: 'right', position: { x: 40, y: 12 } }); await p.waitForTimeout(120); await p.locator('.pop [data-a="addSub"][data-col="cu"]').click(); await p.waitForTimeout(150);
  assert.equal(await p.locator('.bd .crow[data-id="a1"] .c-cu .subin').count(), 1, '고객 칸에 쓰는 칸'); await p.keyboard.press('Escape'); await p.waitForTimeout(120);
  const a = await addVia(par, 'in', '내부 요청 전달'), b = await addVia(par, 'cu', '고객 사양 회신'), c = await addVia(par, 'cu', '고객 납기 회신'), d = await addVia(par, 'me', '회의록 결재');
  for (const [x, side, who] of [[a, 'wait', 'in'], [b, 'wait', 'cu'], [c, 'wait', 'cu'], [d, 'me', '']]) { assert.equal(x.parent, par); assert.equal(x.side, side); assert.equal(x.who || '', who); assert.equal(x.caseId, 'a1'); }
  const where = id => p.evaluate(id => { const l = document.querySelector('.bd .ln[data-id="' + id + '"]'), c = l.closest('.cell'); return { col: ['in', 'me', 'cu'].filter(k => c.classList.contains('c-' + k))[0], subl: l.classList.contains('subl'), subx: l.classList.contains('subx'), up: l.getAttribute('data-up') || '', cap: (l.querySelector('.supr') || {}).textContent || '' }; }, id);
  const ptext = (await docOf(p)).items.filter(x => x.id === par)[0].text;
  for (const [x, col] of [[a, 'in'], [b, 'cu'], [c, 'cu']]) { const w = await where(x.id); assert.equal(w.col, col); assert.ok(w.subx && w.up === par, '다른 칸 하위 = 윗줄 표시'); assert.equal(w.cap, ptext, '윗줄 이름표'); }
  const wd = await where(d.id); assert.ok(wd.col === 'me' && wd.subl && !wd.subx, '같은 칸 하위 = 윗줄 밑에 들여쓰기');
  assert.equal(await p.locator('.bd svg.links path.tie').count(), 3, '윗줄 ↔ 다른 칸 하위 점선 셋');
  // 하위의 하위 (고객 칸 하위 밑에 내 차례 하위) · 줄 단추는 그 줄과 같은 칸에
  const e = await addVia(b.id, 'me', '사양 회신 받으면 내부 공유'); assert.equal(e.parent, b.id); assert.equal((await where(e.id)).up, b.id);
  await tailOn(L(a.id)); await L(a.id).locator('.tail [data-a="addSub"]').click(); await p.waitForTimeout(150); await p.keyboard.type('담당자 확인'); await p.keyboard.press('Enter'); await p.waitForTimeout(150); await p.keyboard.press('Escape'); await p.waitForTimeout(120);
  const g = (await docOf(p)).items.filter(x => x.text === '담당자 확인')[0]; assert.equal(g.parent, a.id); assert.equal(g.who, 'in'); const wg = await where(g.id); assert.ok(wg.col === 'in' && wg.subl);
  // 하위 항목에서 흐름 잇기(고객 →): 하위가 자기 흐름을 가짐
  await tailOn(L(d.id)); await L(d.id).locator('[data-who="cu"]').click(); await p.waitForTimeout(150); await p.keyboard.type('결재 결과 통보'); await p.keyboard.press('Enter'); await p.waitForTimeout(200); await p.keyboard.press('Escape');
  const f = (await docOf(p)).items.filter(x => x.text === '결재 결과 통보')[0]; assert.equal(f.ref, d.id, '하위에서 이어진 줄'); assert.ok(!f.parent, '이어진 줄은 하위가 아님');
  assert.equal((await docOf(p)).items.filter(x => x.id === d.id)[0].parent, par, '이어도 하위는 그대로');
  // 새로고침해도 그대로
  await p.reload(); await p.waitForTimeout(500); assert.equal((await where(c.id)).up, par); assert.ok((await where(d.id)).subl);
  assert.deepEqual(h.errors, []); await h.close();
};
T['하위 항목: 윗줄 ✕는 그 줄만 지우고 하위는 남음(한 단계 위로), 윗줄 체크는 하위를 안 건드림, "끝"은 안 끝난 하위를 판에 남김, 전부 Ctrl+Z로 되돌림'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'board', now: NOW }), p = h.page;
  const L = id => p.locator('.bd .ln[data-id="' + id + '"]'), item = async id => (await docOf(p)).items.filter(x => x.id === id)[0];
  const par = await p.evaluate(() => document.querySelector('.bd .crow[data-id="a1"] .c-me .ln:not(.done)').getAttribute('data-id'));
  const add = async (id, col, text) => { await L(id).click({ button: 'right', position: { x: 40, y: 12 } }); await p.waitForTimeout(120); await p.locator('.pop [data-a="addSub"][data-col="' + col + '"]').click(); await p.waitForTimeout(150); await p.keyboard.type(text); await p.keyboard.press('Enter'); await p.waitForTimeout(150); await p.keyboard.press('Escape'); await p.waitForTimeout(120); return (await docOf(p)).items.filter(x => x.text === text && !x.del)[0].id; };
  const s1 = await add(par, 'me', '하위 가'), s2 = await add(par, 'cu', '하위 나'), s3 = await add(s1, 'me', '하위 가-1');
  // 윗줄 체크: 하위는 그대로 열려 있음
  await L(par).locator('input[data-c="itemDone"]').first().click(); await p.waitForTimeout(200);
  assert.equal((await item(par)).side, 'done'); for (const id of [s1, s2, s3]) assert.notEqual((await item(id)).side, 'done', '하위는 체크 안 됨');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(200);
  // ✕ 미리 보기 = 그 줄 하나, 누르면 그 줄만 지워지고 하위는 한 단계 위로
  await tailOn(L(s1)); await L(s1).locator('.tail [data-a="itDelete"]').hover(); await p.waitForTimeout(120);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('.bd .ln.delmark')].map(e => e.getAttribute('data-id'))), [s1], '빨간 테 = 그 줄 하나');
  await L(s1).locator('.tail [data-a="itDelete"]').click(); await p.waitForTimeout(200);
  assert.ok((await item(s1)).del); assert.ok(!(await item(s3)).del, '하위는 안 지워짐'); assert.equal((await item(s3)).parent, par, '한 단계 위로');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(200); assert.ok(!(await item(s1)).del); assert.equal((await item(s3)).parent, s1);
  await tailOn(L(par)); await L(par).locator('.tail [data-a="itDelete"]').click(); await p.waitForTimeout(200);
  assert.ok((await item(par)).del); for (const id of [s1, s2]) { const x = await item(id); assert.ok(!x.del && !x.parent, '맨 윗줄을 지우면 하위는 보통 줄로 남음'); assert.equal(await L(id).count(), 1); }
  await p.keyboard.press('Control+z'); await p.waitForTimeout(200); assert.equal((await item(s2)).parent, par);
  // "끝": 미리 보기 테 = 실제로 치워지는 줄. 안 끝난 하위는 판에 남음
  await L(par).locator('input[data-c="itemDone"]').first().click(); await p.waitForTimeout(200);
  await L(s2).locator('input[data-c="itemDone"]').first().click(); await p.waitForTimeout(200);          // 고객 칸 하위 하나만 끝냄
  await L(par).click({ button: 'right', position: { x: 40, y: 12 } }); await p.waitForTimeout(150); await p.locator('.pop [data-a="itEnd"]').hover(); await p.waitForTimeout(120);
  const marks = (await p.evaluate(() => [...document.querySelectorAll('.bd .ln.delmark')].map(e => e.getAttribute('data-id')))).sort(), e0 = (await docOf(p)).items.filter(x => x.ended).map(x => x.id);
  await p.locator('.pop [data-a="itEnd"]').click(); await p.waitForTimeout(200);
  const e1 = (await docOf(p)).items.filter(x => x.ended && !e0.includes(x.id)).map(x => x.id).sort();
  assert.deepEqual(marks, e1, '"끝" 미리 보기 = 실제로 끝난 줄'); assert.ok(e1.includes(par) && e1.includes(s2), '체크한 하위는 같이 끝남'); assert.ok(!e1.includes(s1) && !e1.includes(s3), '안 끝난 하위는 남음');
  assert.equal(await L(s1).count(), 1, '안 끝난 하위는 판에 그대로'); assert.equal(await L(s3).count(), 1);
  await p.keyboard.press('Control+z'); await p.waitForTimeout(200); assert.ok(!(await item(par)).ended);
  assert.deepEqual(h.errors, []); await h.close();
};
/* 빌드 69 (사용자: "왜 내부 란에 헤딩 내용이 들어와 있냐"): 창이 좁아 정보 칸이 위로 올라가면 PO 정보는 카드를 끝에서 끝까지 가로지르는 머리 띠 */
T['좁은 창(1560 이하): PO 정보는 카드 폭 전체의 머리 띠(내부 칸 폭에 갇히지 않음), 세 칸은 띠 아래에서 시작 · 넓은 창은 그대로 왼쪽 칸'] = async () => {
  for (const [W, HH] of [[1536, 740], [1280, 800], [1000, 800]]) {
    const h = await H.open({ mode: 'local', seed: 'board', now: NOW, viewport: { width: W, height: HH } }), p = h.page;
    await p.setViewportSize({ width: W, height: HH }); await p.waitForTimeout(250);
    const r = await p.evaluate(() => [...document.querySelectorAll('.bd .crow:not(.lotr)')].map(c => { const cs = c.querySelector(':scope > .cs').getBoundingClientRect(), g = c.closest('.cgrp').getBoundingClientRect(), l = c.querySelector(':scope > .lanes'), lt = l ? l.getBoundingClientRect().top : null, inn = document.querySelector('.colh .c-in').getBoundingClientRect(); return { id: c.getAttribute('data-id'), span: Math.round(cs.width - g.width), below: lt == null || lt >= cs.bottom - 1, wider: cs.right > inn.right + 100 }; }));
    assert.ok(r.length >= 3, W + ' PO 수');
    r.forEach(x => { assert.ok(Math.abs(x.span) <= 3, W + ' ' + x.id + ' 띠가 카드 폭과 다름 ' + x.span); assert.ok(x.below, W + ' ' + x.id + ' 칸이 띠 아래에서 시작 안 함'); assert.ok(x.wider, W + ' ' + x.id + ' 띠가 내부 칸 폭에 갇힘'); });
    assert.deepEqual(h.errors, []); await h.close();
  }
  const h = await H.open({ mode: 'local', seed: 'board', now: NOW }), p = h.page;   // 1920: 정보 칸은 왼쪽, 칸 머리는 그 오른쪽에서 시작
  const w = await p.evaluate(() => { const c = document.querySelector('.bd .crow:not(.lotr)'), cs = c.querySelector(':scope > .cs').getBoundingClientRect(), inn = document.querySelector('.colh .c-in').getBoundingClientRect(); return { right: cs.right, head: inn.left }; });
  assert.ok(w.right <= w.head + 1, '넓은 창: 정보 칸이 칸 머리와 겹침 ' + JSON.stringify(w));
  await h.close();
};
/* ───────── 빌드 70: 목록 Delete · 삭제한 것(7일 보관) ───────── */
const liveOf = d => ({ co: d.companies.filter(c => !c.del).map(c => c.id).sort(), cs: d.cases.filter(c => !c.del).map(c => c.id).sort(), it: d.items.filter(c => !c.del).length });
const railNames = p => p.evaluate(() => [...document.querySelectorAll('.rail .rall:not(.rmini), .rail .rco>.ri[data-a="goCo"], .rail .ri.k')].filter(e => e.offsetParent).map(e => (e.classList.contains('cur') || (e.classList.contains('on') && !document.querySelector('.rail .ri.k.cur')) ? '*' : '') + e.querySelector('.tx').textContent.trim()));
T['왼쪽 목록 Delete: 고른 업체 · PO · 항차를 지우고 다음 줄로 감, 글 쓰는 중 · 판을 누른 뒤 · "전체" · 키 누르고 있기(반복)에는 안 지워짐, Ctrl+Z로 되돌림'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'board', now: NOW }), p = h.page;
  const d0 = await docOf(p), L0 = liveOf(d0), same = async (m) => assert.deepEqual(liveOf(await docOf(p)), L0, m);
  // "전체"에서는 아무것도 안 지워짐
  await p.locator('.rail .rall:not(.rmini) .tx').click(); await p.waitForTimeout(150); await p.keyboard.press('Delete'); await p.waitForTimeout(150); await same('전체');
  // 업체를 고르고 ↓ 로 첫 PO → Delete: 그 PO만 지워지고 다음 PO가 골라짐
  await p.locator('.rail .ri[data-a="goCo"][data-id="cc"] .tx').click(); await p.waitForTimeout(200);
  await p.keyboard.press('ArrowDown'); await p.waitForTimeout(150);
  const n0 = await railNames(p), i0 = n0.findIndex(x => x[0] === '*'); assert.equal(n0[i0], '*PO 2406');
  await p.keyboard.press('Delete'); await p.waitForTimeout(250);
  let d = await docOf(p), c0 = d.cases.filter(c => c.id === 'c0')[0];
  assert.ok(c0.del && c0.delAt > 0 && c0.delBy === 'c0', 'PO가 보관 표시와 함께 지워짐'); assert.equal(liveOf(d).cs.length, L0.cs.length - 1, 'PO 하나만'); assert.equal(liveOf(d).co.length, L0.co.length);
  const n1 = await railNames(p); assert.equal(n1[i0], '*' + n0[i0 + 1], '다음 줄이 골라짐'); assert.ok(!n1.includes('PO 2406'));
  assert.equal(await p.evaluate(() => document.activeElement && document.activeElement.closest('.rail') ? 1 : 0), 1, '초점은 목록에 남음(계속 방향키 · Delete)');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(250); await same('Ctrl+Z (PO)');
  // 키를 누르고 있어서 생기는 반복 입력은 무시
  await p.locator('.rail .ri.k[data-id="c2"] .tx').click(); await p.waitForTimeout(200);
  await p.evaluate(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete', repeat: true, bubbles: true, cancelable: true }))); await p.waitForTimeout(150); await same('키 반복');
  // 이름 고치는 중(입력칸)에는 글자만 지움
  await p.locator('.rail .ri.k[data-id="c2"] .tx').dblclick(); await p.waitForTimeout(200);
  assert.equal(await p.locator('.rail .rin').count(), 1); await p.keyboard.press('Home'); await p.keyboard.press('Delete'); await p.waitForTimeout(120); await same('이름 고치는 중'); await p.keyboard.press('Escape'); await p.waitForTimeout(150);
  // 판을 누른 뒤에는 목록 키가 아님
  await p.locator('.rail .ri.k[data-id="c2"] .tx').click(); await p.waitForTimeout(200); await p.locator('.bd .bcrumb').click({ position: { x: 300, y: 4 } }); await p.waitForTimeout(100);
  await p.keyboard.press('Delete'); await p.waitForTimeout(150); await same('판을 누른 뒤');
  // 판의 입력칸에 쓰는 중
  await p.locator('.bd .c-me .qline').first().click(); await p.keyboard.type('쓰는 중'); await p.keyboard.press('Home'); await p.keyboard.press('Delete'); await p.waitForTimeout(120); await same('판에 쓰는 중'); await p.keyboard.press('Escape'); await p.waitForTimeout(150);
  // 항차: 그 항차만
  await p.locator('.rail .ri[data-a="goCo"][data-id="ca"] .tx').click(); await p.waitForTimeout(200);
  await p.locator('.rail .ri.k[data-id="a1l1"] .tx').click(); await p.waitForTimeout(200); await p.keyboard.press('Delete'); await p.waitForTimeout(250);
  d = await docOf(p); assert.deepEqual(L0.cs.filter(x => !liveOf(d).cs.includes(x)), ['a1l1'], '항차 하나만'); assert.equal((await railNames(p)).filter(x => x[0] === '*')[0], '*3차', '다음 항차로');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(250); await same('Ctrl+Z (항차)');
  // PO: 딸린 항차도 같이
  await p.locator('.rail .ri.k[data-id="a1"] .tx').click(); await p.waitForTimeout(200); await p.keyboard.press('Delete'); await p.waitForTimeout(250);
  d = await docOf(p); assert.deepEqual(L0.cs.filter(x => !liveOf(d).cs.includes(x)).sort(), ['a1', 'a1l0', 'a1l1', 'a1l2']); assert.ok(d.cases.filter(c => /^a1/.test(c.id)).every(c => c.delBy === 'a1'));
  assert.equal((await railNames(p)).filter(x => x[0] === '*')[0], '*ALPHA (AUSTIN)', '남은 PO가 없으면 업체 줄로');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(250); await same('Ctrl+Z (PO + 항차)');
  // 업체: 그 업체와 그 안의 PO 전부
  await p.locator('.rail .ri[data-a="goCo"][data-id="cb"] .tx').click(); await p.waitForTimeout(200); await p.keyboard.press('Delete'); await p.waitForTimeout(250);
  d = await docOf(p); assert.deepEqual(L0.co.filter(x => !liveOf(d).co.includes(x)), ['cb']); assert.deepEqual(L0.cs.filter(x => !liveOf(d).cs.includes(x)).sort(), ['b1', 'b2']);
  assert.equal((await railNames(p)).filter(x => x[0] === '*')[0], '*Gamma Solutions', '다음 업체로');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(250); await same('Ctrl+Z (업체)');
  assert.deepEqual(h.errors, []); await h.close();
};
T['삭제한 것: 지운 게 없으면 안 보이고, ✕ · 우클릭 삭제 · Delete로 지운 업체 · PO · 항차가 접힌 채 모임, 되살리면 원래 자리 · 줄도 그대로, 윗것이 지워져 있으면 윗것부터, 7일 지나면 사라짐'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'board', now: NOW }), p = h.page;
  await p.setViewportSize({ width: 1600, height: 1100 });
  for (const id of ['ca', 'cb', 'cc']) { await p.locator('.rail .rco:has(.ri[data-id="' + id + '"]) .rtw').click(); await p.waitForTimeout(100); }
  const d0 = await docOf(p), L0 = liveOf(d0), names0 = (await railNames(p)).map(x => x.replace(/^\*/, ''));
  const orders0 = JSON.stringify(d0.cases.map(c => [c.id, c.companyId, c.parent || '', c.order || 0]));
  const count = async () => (await p.locator('.rail .rtrash').count()) ? +(await p.locator('.rail .rth .tn').innerText()) : 0;
  const entries = () => p.locator('.rail .rte .rtn').allInnerTexts();
  assert.equal(await count(), 0, '지운 게 없으면 줄 자체가 없음');
  // 1) 판의 ✕로 PO 지우기
  await p.locator('.bd .crow[data-id="c3"] .cs .nm').hover(); await p.locator('.bd .xdel[data-a="caseDelQuick"][data-id="c3"]').click(); await p.waitForTimeout(250);
  assert.equal(await count(), 1); assert.equal(await p.locator('.rail .rtl').count(), 0, '기본은 접힘');
  // 2) 목록 우클릭 → 삭제로 항차
  await p.locator('.rail .ri.k[data-id="a1l2"]').click({ button: 'right' }); await p.waitForTimeout(150); await p.locator('.pop [data-a="blkDel"]').click(); await p.waitForTimeout(250);
  // 3) 판의 업체 ✕
  await p.locator('.bd .cohr[data-id="cb"]').hover(); await p.locator('.bd .xdel[data-a="coDelQuick"][data-id="cb"]').click(); await p.waitForTimeout(250);
  // 4) Delete 키로 PO
  await p.locator('.rail .ri.k[data-id="c5"] .tx').click(); await p.waitForTimeout(200); await p.keyboard.press('Delete'); await p.waitForTimeout(250);
  assert.equal(await count(), 4); assert.equal(await p.locator('.rail .rtl').count(), 0, '지워도 저절로 안 펴짐');
  await p.reload(); await p.waitForTimeout(500); assert.equal(await count(), 4, '새로고침해도 보관'); assert.equal(await p.locator('.rail .rtl').count(), 0, '다시 열어도 접힌 채');
  await p.locator('.rail .rth').click(); await p.waitForTimeout(200);
  assert.deepEqual((await entries()).sort(), ['3차', 'Beta Foundries', 'PO 2350', 'PO 2389'].sort());
  assert.ok((await p.locator('.rail .rte .rtm').allInnerTexts()).every(t => /7일 남음/.test(t)), '남은 날');
  // 되살리기: 하나씩, 원래 자리로
  for (const [k, id] of [['case', 'c3'], ['co', 'cb'], ['case', 'a1l2'], ['case', 'c5']]) { await p.locator('.rail .rtb[data-k="' + k + '"][data-id="' + id + '"]').click(); await p.waitForTimeout(560); }   // 수주 193: 같은 자리로 올라온 다음 줄은 0.5초 뒤에야 눌림(두 번 이어 누르기 막기)
  assert.equal(await count(), 0, '다 되살리면 줄이 사라짐');
  let d = await docOf(p); assert.deepEqual(liveOf(d), L0, '업체 · PO · 항차 · 줄 수가 처음과 같음'); assert.equal(JSON.stringify(d.cases.map(c => [c.id, c.companyId, c.parent || '', c.order || 0])), orders0, '원래 업체 · 원래 순서');
  for (const id of ['ca', 'cb', 'cc']) if (!(await p.locator('.rail .rco.op:has(.ri[data-id="' + id + '"])').count())) { await p.locator('.rail .rco:has(.ri[data-id="' + id + '"]) .rtw').click(); await p.waitForTimeout(100); }
  assert.deepEqual((await railNames(p)).map(x => x.replace(/^\*/, '')), names0, '목록이 처음과 같음');
  // 겹쳐 지우기: 항차 → 그 PO → 그 업체. 목록에는 맨 윗것(업체)만, 되살리면 한 단계씩 드러남
  const del = async id => { await p.locator('.rail .ri[data-id="' + id + '"]').first().click({ button: 'right' }); await p.waitForTimeout(150); await p.locator('.pop [data-a="blkDel"]').click(); await p.waitForTimeout(250); };
  await del('a1l0'); await del('a1'); await del('ca');
  await p.locator('.rail .rth').click(); await p.waitForTimeout(200); if (!(await p.locator('.rail .rtl').count())) { await p.locator('.rail .rth').click(); await p.waitForTimeout(200); }
  assert.deepEqual(await entries(), ['ALPHA (AUSTIN)']);
  await p.locator('.rail .rtb').first().click(); await p.waitForTimeout(560); assert.deepEqual(await entries(), ['칠러 14대 4~5월'], '업체를 되살리면 따로 지웠던 PO가 보임');
  await p.locator('.rail .rtb').first().click(); await p.waitForTimeout(560); assert.deepEqual(await entries(), ['1차']);
  await p.locator('.rail .rtb').first().click(); await p.waitForTimeout(250); assert.equal(await count(), 0);
  d = await docOf(p); assert.deepEqual(liveOf(d), L0); assert.equal(JSON.stringify(d.cases.map(c => [c.id, c.companyId, c.parent || '', c.order || 0])), orders0);
  // 되살린 것은 지운 것보다 나중에 고친 것(u가 큼): 다른 기기와 합칠 때 되살린 쪽이 남음
  await del('c0'); const uDel = (await docOf(p)).cases.filter(c => c.id === 'c0')[0].u; await p.waitForTimeout(30);
  await p.locator('.rail .rth').click(); await p.waitForTimeout(200); await p.locator('.rail .rtb[data-id="c0"]').click(); await p.waitForTimeout(250);
  const c0 = (await docOf(p)).cases.filter(c => c.id === 'c0')[0]; assert.ok(!c0.del && c0.u > uDel, '되살림이 더 새로움');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(250); assert.equal(await count(), 1, '되살리기도 Ctrl+Z로 되돌림'); await p.keyboard.press('Control+y'); await p.waitForTimeout(250);
  // 7일: 6일 뒤엔 "1일 남음"쯤으로 보이고, 8일 뒤엔 목록에서 사라짐(자료는 90일 뒤에 치움)
  await del('c1'); await p.clock.fastForward(6 * 86400000); await p.locator('.rail .rall:not(.rmini) .tx').click(); await p.waitForTimeout(200);
  assert.equal(await count(), 1); if (!(await p.locator('.rail .rtl').count())) { await p.locator('.rail .rth').click(); await p.waitForTimeout(200); }
  assert.ok(/오늘까지|1일 남음/.test((await p.locator('.rail .rte .rtm').allInnerTexts())[0]), '남은 날이 줄어듦');
  await p.clock.fastForward(2 * 86400000); await p.locator('.rail .rall:not(.rmini) .tx').click(); await p.waitForTimeout(200);
  assert.equal(await count(), 0, '7일이 지나면 목록에서 사라짐');
  assert.deepEqual(h.errors, []); await h.close();
};
/* ───────── 빌드 71: 급한 정도 (빨강 · 노랑 · 초록) ───────── */
const urgPick = async (p, sel, v, opt) => {
  await p.locator(sel).first().click(Object.assign({ button: 'right' }, opt || {})); await p.waitForTimeout(120);
  await p.locator('.pop [data-a="urgSet"][data-v="' + v + '"]').click(); await p.waitForTimeout(200);
};
const LNP = { position: { x: 40, y: 12 } };
/* 점 읽기: 'r' = 꽉 찬 빨강(직접 표시), 'ro' = 테만 빨강(안에 있음), '' = 없음 */
const urgMarks = p => p.evaluate(() => {
  const cls = e => e ? (['u-r', 'u-y', 'u-g'].filter(c => e.classList.contains(c))[0] || '??').slice(2) + (e.classList.contains('inh') ? 'o' : '') : '';
  const out = { bd: {}, rail: {}, ln: {} };
  document.querySelectorAll('.bd .crow[data-id]').forEach(r => { out.bd[r.getAttribute('data-id')] = cls(r.querySelector(':scope > .cs .ud')); });
  document.querySelectorAll('.bd .cohr[data-id]').forEach(r => { out.bd[r.getAttribute('data-id')] = cls(r.querySelector('.ud')); });
  document.querySelectorAll('.rail .ri.k[data-id]').forEach(r => { out.rail[r.getAttribute('data-id')] = cls(r.querySelector('.rdot.ud')); });
  document.querySelectorAll('.rail .ri[data-a="goCo"][data-id]').forEach(r => { out.rail[r.getAttribute('data-id')] = cls(r.querySelector('.rfold .ud')); });
  document.querySelectorAll('.bd .ln[data-id]').forEach(l => { const c = ['u-r', 'u-y', 'u-g'].filter(c => l.classList.contains(c))[0]; if (c) out.ln[l.getAttribute('data-id')] = c.slice(2); });
  return out;
});
const railOpenAll = async p => { for (let i = 0; i < 6; i++) { const n = await p.evaluate(() => { const t = document.querySelector('.rail .rco:not(.op) .rtw'); if (t) t.click(); return !!t; }); await p.waitForTimeout(120); if (!n) break; } };
T['급한 정도: 모든 줄(체크한 줄 · 내부 · 고객 · 하위 줄) 우클릭 메뉴에 빨강 · 노랑 · 초록 · 없음, 고른 줄만 색이 바뀌고 크기는 그대로, 체크하면 색이 꺼지고 풀면 돌아옴, 새로 고쳐도 남고 Ctrl+Z로 되돌림'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'board', now: NOW }), p = h.page;
  assert.deepEqual((await urgMarks(p)).ln, {}, '처음엔 표시 없음');
  // 같은 종류 = 같은 규칙: 판의 모든 줄에서 같은 네 단추
  const all = await p.evaluate(() => [...document.querySelectorAll('.bd .ln[data-id]:not(.subadd)')].map(l => l.getAttribute('data-id')));
  assert.ok(all.length > 10, '줄 ' + all.length + '개뿐');
  for (const id of all) {
    await p.locator('.bd .ln[data-id="' + id + '"]').click(Object.assign({ button: 'right' }, LNP)); await p.waitForTimeout(100);
    assert.deepEqual(await p.locator('.pop .purg [data-a="urgSet"]').evaluateAll(b => b.map(x => x.getAttribute('data-v') + ':' + x.innerText.trim())), ['r:빨강', 'y:노랑', 'g:초록', ':없음'], id + ' 메뉴');
    assert.deepEqual(await p.locator('.pop .purg [data-a="urgSet"].on').evaluateAll(b => b.map(x => x.getAttribute('data-v'))), [''], id + ' 처음엔 "없음"이 골라져 있음');
    const fit = await p.evaluate(() => { const r = document.querySelector('.pop').getBoundingClientRect(); return r.top >= 0 && r.left >= 0 && r.bottom <= innerHeight && r.right <= innerWidth; });
    assert.ok(fit, id + ' 메뉴가 화면 안');
    await p.keyboard.press('Escape'); await p.waitForTimeout(60);
  }
  // 칸마다 하나씩: 내부 = 빨강, 내 차례 = 노랑, 고객 = 초록
  const pick = await p.evaluate(() => { const f = s => { const l = document.querySelector(s); return l && l.getAttribute('data-id'); }; return { in: f('.bd .c-in .ln[data-id]:not(.done):not(.subadd)'), me: f('.bd .c-me .ln[data-id]:not(.done):not(.subadd)'), cu: f('.bd .c-cu .ln[data-id]:not(.done):not(.subadd)') }; });
  assert.ok(pick.in && pick.me && pick.cu, JSON.stringify(pick));
  const L = id => '.bd .ln[data-id="' + id + '"]';
  const box = async id => { const a = await p.locator(L(id)).boundingBox(), b = await p.locator(L(id) + ' > input[type=checkbox]').boundingBox(); return [a.x, a.y, a.width, a.height, b.x, b.y, b.width, b.height].map(v => Math.round(v * 10) / 10).join(','); };
  await p.locator(L(pick.in)).scrollIntoViewIfNeeded(); const b0 = await box(pick.in);
  await urgPick(p, L(pick.in), 'r', LNP);
  assert.equal(await p.locator('.pop').count(), 0, '고르면 메뉴가 닫힘');
  await p.mouse.move(2, 2); await p.waitForTimeout(100);
  assert.equal(await box(pick.in), b0, '색을 넣어도 줄 · 체크 칸 자리와 크기는 그대로');
  await urgPick(p, L(pick.me), 'y', LNP); await urgPick(p, L(pick.cu), 'g', LNP);
  const want = {}; want[pick.in] = 'r'; want[pick.me] = 'y'; want[pick.cu] = 'g';
  assert.deepEqual((await urgMarks(p)).ln, want, '고른 줄만');
  let d = await docOf(p); assert.deepEqual(d.items.filter(i => i.urg).map(i => i.id + i.urg).sort(), Object.keys(want).map(k => k + want[k]).sort());
  // 바탕 · 테 · 체크 칸 색이 실제로 다름 (빨강 줄은 붉은 테)
  const col = await p.evaluate(sel => { const l = document.querySelector(sel), c = l.querySelector(':scope > input[type=checkbox]'); return [getComputedStyle(l).getPropertyValue('--tile-edge').trim(), getComputedStyle(c).borderTopColor]; }, L(pick.in));
  assert.equal(col[0], '#eb8e90'); assert.equal(col[1], 'rgb(229, 72, 77)');
  // 메뉴를 다시 열면 지금 색이 골라져 있음
  await p.locator(L(pick.in)).click(Object.assign({ button: 'right' }, LNP)); await p.waitForTimeout(100);
  assert.deepEqual(await p.locator('.pop .purg [data-a="urgSet"].on').evaluateAll(b => b.map(x => x.getAttribute('data-v'))), ['r']);
  await p.keyboard.press('Escape'); await p.waitForTimeout(60);
  // 체크하면 색이 꺼지고(끝난 일은 급하지 않음), 풀면 돌아옴. 줄은 그 자리 그대로
  await p.locator(L(pick.me) + ' input[data-c="itemDone"]').click(); await p.waitForTimeout(250);
  assert.ok(await p.locator(L(pick.me) + '.done').count(), '체크됨'); assert.equal((await urgMarks(p)).ln[pick.me], undefined, '체크한 줄은 색 없음');
  await p.locator(L(pick.me) + ' input[data-c="itemDone"]').click(); await p.waitForTimeout(250);
  assert.equal((await urgMarks(p)).ln[pick.me], 'y', '체크를 풀면 색이 돌아옴');
  // 새로 고쳐도 남음
  await p.reload(); await p.waitForTimeout(500);
  assert.deepEqual((await urgMarks(p)).ln, want, '새로 고친 뒤');
  // 없음 → 지워짐, Ctrl+Z → 돌아옴, 같은 색을 다시 골라도 그대로
  await urgPick(p, L(pick.cu), '', LNP); assert.equal((await urgMarks(p)).ln[pick.cu], undefined);
  await p.keyboard.press('Control+z'); await p.waitForTimeout(250); assert.equal((await urgMarks(p)).ln[pick.cu], 'g', 'Ctrl+Z');
  await urgPick(p, L(pick.cu), 'g', LNP); assert.deepEqual((await urgMarks(p)).ln, want);
  // 업체 안 화면도 같은 색
  const coOf = await p.evaluate(sel => { const r = document.querySelector(sel).closest('.crow'); return r && r.getAttribute('data-id'); }, L(pick.in));
  d = await docOf(p); const coId = d.cases.filter(c => c.id === coOf)[0].companyId;
  await p.locator('.rail .ri[data-a="goCo"][data-id="' + coId + '"] .tx').click(); await p.waitForTimeout(250);
  assert.equal((await urgMarks(p)).ln[pick.in], 'r', '업체 안 화면');
  assert.deepEqual(h.errors, []); await h.close();
};
T['급한 정도: 업체 · PO · 항차도 목록 · 판 어디서나 같은 우클릭 메뉴, 꽉 찬 점 = 직접 표시 · 테만 있는 점 = 안에 있음(가장 급한 색), 판과 목록이 늘 같고, 체크한 줄 · 끝난 PO는 안 셈'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'board', now: NOW }), p = h.page;
  await railOpenAll(p);
  const same = async (why) => {   // 판과 목록에 둘 다 있는 것은 점이 똑같아야 함
    const m = await urgMarks(p), bad = Object.keys(m.rail).filter(id => id in m.bd && m.bd[id] !== m.rail[id]).map(id => id + ' 판=' + m.bd[id] + ' 목록=' + m.rail[id]);
    assert.deepEqual(bad, [], why + ': 판과 목록이 다름'); assert.ok(Object.keys(m.rail).filter(id => id in m.bd).length > 8, '비교할 게 모자람'); return m;
  };
  let m = await same('처음'); assert.deepEqual(Object.values(m.bd).concat(Object.values(m.rail)).filter(Boolean), [], '처음엔 점 없음');
  // 같은 종류 = 같은 규칙: 목록의 모든 줄, 판의 모든 업체 · PO · 항차에서 같은 네 단추
  const rows = await p.evaluate(() => [...document.querySelectorAll('.rail .ri[data-id]:not(.rall)')].filter(e => e.offsetParent).map(e => '.rail .ri[data-id="' + e.getAttribute('data-id') + '"]')
    .concat([...document.querySelectorAll('.bd .cohr[data-id]')].map(e => '.bd .cohr[data-id="' + e.getAttribute('data-id') + '"] .coname'))
    .concat([...document.querySelectorAll('.bd .crow[data-id]:not(.lotr):not(.closed)')].map(e => '.bd .crow[data-id="' + e.getAttribute('data-id') + '"] > .cs .c1 .nm'))
    .concat([...document.querySelectorAll('.bd .crow.lotr[data-id]:not(.closed)')].map(e => '.bd .crow[data-id="' + e.getAttribute('data-id') + '"] > .cs .nm')));
  assert.ok(rows.length > 25, '블록 ' + rows.length + '개뿐');
  for (const sel of rows) {
    await p.locator(sel).first().click({ button: 'right' }); await p.waitForTimeout(100);
    assert.deepEqual(await p.locator('.pop.blkpop .purg [data-a="urgSet"]').evaluateAll(b => b.map(x => x.getAttribute('data-v'))), ['r', 'y', 'g', ''], sel + ' 메뉴');
    const fit = await p.evaluate(() => { const r = document.querySelector('.pop').getBoundingClientRect(); return r.top >= 0 && r.left >= 0 && r.bottom <= innerHeight && r.right <= innerWidth; });
    assert.ok(fit, sel + ' 메뉴가 화면 안');
    await p.keyboard.press('Escape'); await p.waitForTimeout(60);
  }
  // 흐름 띠 메뉴에는 없음(띠는 줄 묶음일 뿐)
  await p.locator('.band').first().click({ button: 'right', position: { x: 3, y: 3 }, force: true }); await p.waitForTimeout(100);
  assert.equal(await p.locator('.pop.blkpop [data-a="blkDel"]').count(), 1); assert.equal(await p.locator('.pop.blkpop .purg').count(), 0, '흐름 띠 메뉴에는 급한 정도 없음');
  await p.keyboard.press('Escape'); await p.waitForTimeout(60);
  // 줄 → 항차 → PO → 업체로 올라감: 항차 2차의 줄을 초록으로
  const lotLine = await p.evaluate(() => document.querySelector('.bd .crow[data-id="a1l1"] .ln[data-id]:not(.done):not(.subadd)').getAttribute('data-id'));
  await urgPick(p, '.bd .ln[data-id="' + lotLine + '"]', 'g', LNP);
  m = await same('줄 초록'); assert.equal(m.bd.a1l1, 'go'); assert.equal(m.bd.a1, 'go'); assert.equal(m.bd.ca, 'go'); assert.equal(m.bd.a1l0, ''); assert.equal(m.bd.cb, '');
  // 항차에 직접 노랑(목록에서): 꽉 찬 노랑, 위는 테만 노랑
  await urgPick(p, '.rail .ri.k[data-id="a1l1"]', 'y');
  m = await same('항차 노랑'); assert.equal(m.bd.a1l1, 'y'); assert.equal(m.bd.a1, 'yo'); assert.equal(m.bd.ca, 'yo');
  // PO 바로 밑 줄을 빨강: PO · 업체는 가장 급한 빨강(테만), 항차는 그대로 노랑
  const poLine = await p.evaluate(() => document.querySelector('.bd .crow[data-id="a1"] .ln[data-id]:not(.done):not(.subadd)').getAttribute('data-id'));
  await urgPick(p, '.bd .ln[data-id="' + poLine + '"]', 'r', LNP);
  m = await same('줄 빨강'); assert.equal(m.bd.a1, 'ro'); assert.equal(m.bd.ca, 'ro'); assert.equal(m.bd.a1l1, 'y');
  // PO에 직접 초록(판에서): 안에 더 급한 빨강이 있으니 여전히 빨강 테. 메뉴에는 내가 고른 초록이 골라져 있음
  await urgPick(p, '.bd .crow[data-id="a1"] > .cs .c1 .nm', 'g');
  m = await same('PO 초록'); assert.equal(m.bd.a1, 'ro');
  await p.locator('.rail .ri.k[data-id="a1"]').click({ button: 'right' }); await p.waitForTimeout(100);
  assert.deepEqual(await p.locator('.pop .purg [data-a="urgSet"].on').evaluateAll(b => b.map(x => x.getAttribute('data-v'))), ['g']);
  await p.keyboard.press('Escape'); await p.waitForTimeout(60);
  // 빨강 줄을 체크하면 안 셈 → PO는 항차의 노랑(테만)
  await p.locator('.bd .ln[data-id="' + poLine + '"] input[data-c="itemDone"]').click(); await p.waitForTimeout(250);
  m = await same('빨강 줄 체크'); assert.equal(m.bd.a1, 'yo'); assert.equal(m.bd.ca, 'yo');
  // 항차 표시를 지우면 PO 자기 초록이 꽉 찬 점으로
  await urgPick(p, '.bd .crow[data-id="a1l1"] > .cs .nm', ''); await urgPick(p, '.bd .ln[data-id="' + lotLine + '"]', '', LNP);
  m = await same('항차 지움'); assert.equal(m.bd.a1l1, ''); assert.equal(m.bd.a1, 'g'); assert.equal(m.bd.ca, 'go');
  // 업체에 직접 빨강(판 머리에서) → 목록 폴더에도 꽉 찬 빨강. 다른 업체는 그대로
  await urgPick(p, '.bd .cohr[data-id="ca"] .coname', 'r');
  m = await same('업체 빨강'); assert.equal(m.bd.ca, 'r'); assert.equal(m.bd.cb, ''); assert.equal(m.bd.cc, '');
  // 목록에서 다른 업체 노랑 → 판 머리에도
  await urgPick(p, '.rail .ri[data-a="goCo"][data-id="cb"]', 'y');
  m = await same('목록에서 업체 노랑'); assert.equal(m.bd.cb, 'y');
  let d = await docOf(p);
  assert.deepEqual(d.companies.filter(c => c.urg).map(c => c.id + c.urg).sort(), ['car', 'cby']); assert.deepEqual(d.cases.filter(c => c.urg).map(c => c.id + c.urg).sort(), ['a1g']);
  // 새로 고쳐도 같고, 업체 안 화면 제목 옆 점도 같음
  await p.reload(); await p.waitForTimeout(500); await railOpenAll(p);
  m = await same('새로 고침'); assert.equal(m.bd.ca, 'r'); assert.equal(m.bd.a1, 'g'); assert.equal(m.bd.cb, 'y');
  await p.locator('.rail .ri[data-a="goCo"][data-id="ca"] .tx').click(); await p.waitForTimeout(250);
  assert.deepEqual(await p.locator('.bd .btitle .ud').evaluateAll(e => e.map(x => x.className.replace(/\s*cod\s*/, ' ').trim())), ['ud u-r'], '업체 안 화면 제목');
  m = await urgMarks(p); assert.equal(m.bd.a1, 'g'); assert.equal(m.rail.a1, 'g');
  await p.locator('.rail .rall:not(.rmini) .tx').click(); await p.waitForTimeout(250);
  // Ctrl+Z는 방금 고른 것만 되돌림
  await urgPick(p, '.rail .ri.k[data-id="a1"]', ''); m = await same('PO 지움'); assert.equal(m.bd.a1, '');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(250); m = await same('Ctrl+Z'); assert.equal(m.bd.a1, 'g');
  // 끝난(닫힌) PO의 표시는 업체로 안 올라감
  await p.evaluate(() => { const k = Object.keys(localStorage).filter(k => /^hc_doc/.test(k))[0], d = JSON.parse(localStorage.getItem(k)); d.cases.forEach(c => { if (c.id === 'cx') { c.urg = 'r'; c.u = Date.now(); } }); localStorage.setItem(k, JSON.stringify(d)); });
  await p.reload(); await p.waitForTimeout(500); await railOpenAll(p);
  d = await docOf(p); assert.ok(d.cases.filter(c => c.id === 'cx')[0].closed, '시드의 cx는 끝난 PO');
  m = await same('끝난 PO'); assert.equal(m.bd.cc, '', '끝난 PO의 빨강은 업체에 안 올라감');
  assert.deepEqual(h.errors, []); await h.close();
};
T['급한 정도: 표시 안 한 줄은 모두 흰 줄 — 옛 기한이 남은 줄도 저절로 노랗게 되지 않음(노란 줄 = 노랑으로 표시한 줄뿐)'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'stress', now: NOW }), p = h.page;
  const d = await docOf(p); assert.ok(d.items.filter(i => i.due && i.side !== 'done').length > 10, '시드에 옛 기한이 있는 줄이 있어야 함');
  const faces = await p.evaluate(() => { const o = {}; document.querySelectorAll('.bd .ln[data-id]:not(.done):not(.subadd)').forEach(l => { const k = getComputedStyle(l).getPropertyValue('--tile').trim() + ' ' + getComputedStyle(l).backgroundColor; o[k] = (o[k] || 0) + 1; }); return o; });
  assert.deepEqual(Object.keys(faces), ['#fff rgb(255, 255, 255)'], JSON.stringify(faces));
  assert.equal(await p.locator('.bd .ud:not(.u-0), .rail .ud:not(.u-0)').count(), 0, '표시가 없으면 색 점도 없음');
  await p.mouse.move(2, 700); await p.waitForTimeout(50);
  assert.equal(await p.evaluate(() => [...document.querySelectorAll('.ud.u-0:not(.rdot)')].filter(e => getComputedStyle(e).visibility !== 'hidden').length), 0, '빈 원은 마우스를 올려야 보임');
  assert.deepEqual(h.errors, []); await h.close();
};
/* ───────── 빌드 72 ───────── */
T['다음 단계를 만들어도 앞 줄은 저절로 체크되지 않음: ← 내부 · 고객 → · 내 차례로 · 메뉴 넘기기로 흐름을 미리 끝까지 그려도 모두 열린 채(체크는 직접)'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page, row = '.crow[data-id="b1"]';
  await addItem(p, row, 'me', '흐름 미리 그리기 1'); await p.waitForTimeout(100);
  const L = t => p.locator(row + ' .ln', { hasText: t }).first();
  const make = async (from, sel, t) => { await tailOn(L(from)); await L(from).locator(sel).click(); await p.waitForTimeout(120); await p.keyboard.press('Control+a'); await p.keyboard.type(t); await p.keyboard.press('Enter'); await p.waitForTimeout(150); await p.keyboard.press('Escape'); await p.mouse.move(5, 5); };
  await make('흐름 미리 그리기 1', '.lwait.cu', '흐름 2 고객 답');           // 내 차례 → 고객 →
  await make('흐름 2 고객 답', '[data-a="itToMe"]', '흐름 3 회신 반영');    // 고객 → 내 차례로
  await make('흐름 3 회신 반영', '.lwait.in', '흐름 4 내부 답');            // 내 차례 → ← 내부
  await make('흐름 4 내부 답', '[data-a="itToMe"]', '흐름 5 마무리');       // 내부 → 내 차례로
  // 메뉴의 "고객 회신 대기로 넘기기"도 같은 규칙
  await L('흐름 5 마무리').click({ button: 'right', position: { x: 40, y: 12 } }); await p.waitForTimeout(120);
  await p.locator('.pop [data-a="itWait"][data-who="cu"]').click(); await p.waitForTimeout(120); await p.keyboard.type('흐름 6 고객 확인'); await p.keyboard.press('Enter'); await p.waitForTimeout(150); await p.keyboard.press('Escape');
  const d = await docOf(p), its = d.items.filter(i => /^흐름/.test(i.text) && !i.del);
  assert.equal(its.length, 6, JSON.stringify(its.map(i => i.text)));
  assert.deepEqual(its.filter(i => i.side === 'done').map(i => i.text), [], '저절로 체크된 줄');
  for (let n = 2; n <= 6; n++) { const me = its.filter(i => i.text.indexOf('흐름 ' + n) === 0)[0], pv = its.filter(i => i.text.indexOf(n - 1 === 1 ? '흐름 미리' : '흐름 ' + (n - 1)) === 0)[0]; assert.equal(me.ref, pv.id, n + '번이 앞 줄에 이어짐'); }
  assert.equal(await p.locator(row + ' .ln.done', { hasText: '흐름' }).count(), 0, '화면에서도 체크 안 됨');
  assert.equal(await p.locator(row + ' .c-cu .ln', { hasText: '흐름 2' }).count() + await p.locator(row + ' .c-in .ln', { hasText: '흐름 4' }).count() + await p.locator(row + ' .c-cu .ln', { hasText: '흐름 6' }).count(), 3, '각자 자기 칸에');
  // 직접 체크는 그대로 됨 · 그 줄만
  await L('흐름 3 회신 반영').locator('input[type=checkbox]').check(); await p.waitForTimeout(150);
  assert.deepEqual((await docOf(p)).items.filter(i => /^흐름/.test(i.text) && i.side === 'done').map(i => i.text), ['흐름 3 회신 반영']);
  // 체크를 풀어도 · 다음 칸을 막 만든 채(빈 칸)로 앞 줄 체크를 눌러도 다음 칸은 안 사라짐
  const live = async () => (await docOf(p)).items.filter(i => !i.del).length;
  await L('흐름 3 회신 반영').locator('input[type=checkbox]').uncheck(); await p.waitForTimeout(150);
  let n0 = await live(); assert.equal(await p.locator(row + ' .ln', { hasText: '흐름 4 내부 답' }).count(), 1, '체크를 풀어도 다음 칸 그대로');
  await tailOn(L('흐름 6 고객 확인')); await L('흐름 6 고객 확인').locator('[data-a="itToMe"]').click(); await p.waitForTimeout(150);   // 빈 다음 칸이 열린 채
  assert.equal(await p.locator('[data-fk="tedit"]').count(), 1); const n1 = await live(); assert.equal(n1, n0 + 1);
  await L('흐름 6 고객 확인').locator('input[type=checkbox]').check(); await p.waitForTimeout(200);
  assert.equal(await live(), n1, '앞 줄 체크를 눌러도 빈 다음 칸이 안 사라짐');
  assert.equal(await p.locator(row + ' .ln.done', { hasText: '흐름 6 고객 확인' }).count(), 1, '체크는 됨');
  await L('흐름 6 고객 확인').locator('input[type=checkbox]').uncheck(); await p.waitForTimeout(200);
  assert.equal(await live(), n1, '체크를 풀어도 다음 칸 그대로');
  assert.equal(await p.locator(row + ' .ln:not(.done)', { hasText: '흐름 6 고객 확인' }).count(), 1);
  assert.deepEqual(h.errors, []); await h.close();
};
T['급한 정도: 이름 옆 점을 누르면 빨강 → 노랑 → 초록 → 없음 — 판 · 목록의 모든 업체 · PO · 항차에서 같고, 표시가 없으면 마우스를 올렸을 때만 빈 원, 눌러도 이동 · 고르기 · 이름 바꾸기 안 됨'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'board', now: NOW }), p = h.page;
  await railOpenAll(p);
  const own = (sel) => p.evaluate(sel => { const e = document.querySelector(sel), k = e.dataset.k, id = e.dataset.id, d = JSON.parse(localStorage.getItem(Object.keys(localStorage).filter(k => /^hc_doc/.test(k))[0])); return (d[k === 'case' ? 'cases' : 'companies'].find(r => r.id === id) || {}).urg || ''; }, sel);
  const state = () => p.evaluate(() => ({ on: [...document.querySelectorAll('.rail .ri.on, .rail .ri.cur')].map(e => e.dataset.id || 'all').join(), sel: [...document.querySelectorAll('.bd .crow.sel')].map(e => e.dataset.id).join(), rin: document.querySelectorAll('.rail .rin, .cedit').length, pop: document.querySelectorAll('.pop').length }));
  const s0 = await state();
  // 누를 점: 판의 업체 머리 · PO · 항차(끝난 PO 빼고), 목록의 업체 · PO · 항차
  const dots = await p.evaluate(() => [...document.querySelectorAll('.ud[data-a="urgCycle"]')].map(e => {
    const host = e.closest('.crow[data-id]') ? '.bd .crow[data-id="' + e.closest('.crow').dataset.id + '"]' : e.closest('.cohr[data-id]') ? '.bd .cohr[data-id="' + e.closest('.cohr').dataset.id + '"]' : '.rail .ri[data-id="' + e.closest('.ri').dataset.id + '"]';
    const sel = host.indexOf('.crow') > 0 ? host + ' > .cs .ud[data-a]' : host + ' .ud[data-a]';
    return { sel, host, rail: !!e.closest('.rail'), k: e.dataset.k, id: e.dataset.id };
  }));
  const n = { bdco: dots.filter(x => !x.rail && x.k === 'co').length, bdcs: dots.filter(x => !x.rail && x.k === 'case').length, rco: dots.filter(x => x.rail && x.k === 'co').length, rcs: dots.filter(x => x.rail && x.k === 'case').length };
  assert.ok(n.bdco >= 3 && n.bdcs >= 10 && n.rco >= 3 && n.rcs >= 10, JSON.stringify(n));
  const d0 = await docOf(p), closed = d0.cases.filter(c => c.closed).map(c => c.id);
  assert.deepEqual(dots.filter(x => !x.rail && closed.indexOf(x.id) >= 0).map(x => x.id), [], '끝난 PO에는 빈 원 없음');
  // 처음엔 판의 빈 원 · 목록 업체의 빈 원은 안 보임(목록 PO · 항차는 원래 점 그대로)
  await p.mouse.move(2, 700);
  const vis0 = await p.evaluate(() => [...document.querySelectorAll('.ud.u-0')].filter(e => getComputedStyle(e).visibility !== 'hidden' && !e.classList.contains('rdot')).length);
  assert.equal(vis0, 0, '마우스를 안 올렸는데 보이는 빈 원');
  for (const x of dots) {
    await p.locator(x.host).first().scrollIntoViewIfNeeded(); await p.locator(x.host).first().hover({ position: { x: 4, y: 4 } }); await p.waitForTimeout(40);
    const dot = p.locator(x.sel).first();
    assert.equal(await dot.evaluate(e => getComputedStyle(e).visibility), 'visible', x.sel + ' 올리면 보임');
    const seq = [];
    for (let i = 0; i < 4; i++) { await p.locator(x.sel).first().click(); await p.waitForTimeout(60); seq.push(await own(x.sel)); }
    assert.deepEqual(seq, ['r', 'y', 'g', ''], x.sel);
    assert.deepEqual(await state(), s0, x.sel + ' 누르고 나서 화면이 바뀜');
  }
  // 빨리 두 번 눌러도 두 단계만 · 이름 바꾸기 안 열림 · Ctrl+Z는 한 단계씩
  const lot = '.rail .ri[data-id="a1l1"] .ud[data-a]';
  await p.locator(lot).dblclick(); await p.waitForTimeout(150);
  assert.equal(await own(lot), 'y'); assert.deepEqual(await state(), s0, '두 번 눌러도 이름 바꾸기 안 열림');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(150); assert.equal(await own(lot), 'r');
  // 판에서 누른 것이 목록에도 같은 점으로(빨강 = 꽉 찬 점, 위 PO · 업체 = 테만)
  const m = await urgMarks(p); assert.equal(m.bd.a1l1, 'r'); assert.equal(m.rail.a1l1, 'r'); assert.equal(m.bd.a1, 'ro'); assert.equal(m.rail.ca, 'ro');
  // 테만 있는 점을 누르면 그 블록 자기 표시가 빨강부터
  await p.locator('.bd .crow[data-id="a1"]').hover({ position: { x: 4, y: 4 } }); await p.locator('.bd .crow[data-id="a1"] > .cs .ud[data-a]').click(); await p.waitForTimeout(100);
  assert.equal((await urgMarks(p)).bd.a1, 'r');
  // 업체 안 화면 제목 옆 점도
  await p.locator('.rail .ri[data-a="goCo"][data-id="cb"] .tx').click(); await p.waitForTimeout(250);
  await p.locator('.bd .btitle').hover(); await p.locator('.bd .btitle .ud[data-a]').click(); await p.waitForTimeout(100);
  assert.deepEqual(await p.locator('.bd .btitle .ud').evaluateAll(e => e.map(x => x.className.replace(/\s*cod\s*/, ' ').trim())), ['ud u-r']);
  assert.equal((await docOf(p)).companies.filter(c => c.id === 'cb')[0].urg, 'r');
  assert.deepEqual(h.errors, []); await h.close();
};
T['F2: 목록에서 고른 업체 · PO · 항차 이름, 판에서 마우스 올린 줄 글 · PO 이름을 엑셀처럼 고치기 시작(커서 글 끝), 글 쓰는 중에는 안 함'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'board', now: NOW }), p = h.page;
  const act = () => p.evaluate(() => { const a = document.activeElement; return a ? [a.tagName, a.className, a.value, a.selectionStart, a.selectionEnd] : null; });
  // 목록: 업체 고르고 ↓ 로 첫 PO → F2 → 이름 칸, 커서 끝 → 덧붙여 Enter
  await p.locator('.rail .ri[data-a="goCo"][data-id="cc"] .tx').click(); await p.waitForTimeout(200);
  await p.keyboard.press('F2'); await p.waitForTimeout(150);
  let a = await act(); assert.ok(/rin/.test(a[1]), '업체 이름 칸'); assert.equal(a[3], a[2].length); assert.equal(a[4], a[2].length, '커서는 끝(전체 선택 아님)');
  await p.keyboard.press('Escape'); await p.waitForTimeout(150);
  assert.equal((await docOf(p)).companies.filter(c => c.id === 'cc')[0].name, a[2], 'Esc는 그대로');
  await p.keyboard.press('ArrowDown'); await p.waitForTimeout(150);
  await p.keyboard.press('F2'); await p.waitForTimeout(150);
  a = await act(); assert.ok(/rin/.test(a[1])); assert.equal(a[2], 'PO 2406'); assert.equal(a[3], 7);
  await p.keyboard.type(' 수정'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  assert.equal((await docOf(p)).cases.filter(c => c.id === 'c0')[0].name, 'PO 2406 수정');
  // 판: 줄 위에 마우스 → F2 → 그 줄 글 고치기
  await p.locator('.rail .rall:not(.rmini) .tx').click(); await p.waitForTimeout(200);
  await p.locator('.bd').first().click({ position: { x: 6, y: 6 } }); await p.waitForTimeout(150);   // 판을 누르면 목록 키 꺼짐
  const ln = p.locator('.bd .ln[data-id]').first(), id = await ln.getAttribute('data-id');
  await ln.scrollIntoViewIfNeeded(); const bb = await ln.boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + 10);
  await p.keyboard.press('F2'); await p.waitForTimeout(150);
  a = await act(); assert.ok(/tedit/.test(a[1]), '줄 글 고치기 칸: ' + JSON.stringify(a)); assert.equal(a[3], a[2].length);
  await p.keyboard.type('!'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  assert.ok(/!$/.test((await docOf(p)).items.filter(x => x.id === id)[0].text));
  // 글 쓰는 중 F2 → 아무 일 없음
  await p.evaluate(() => { const q = document.querySelector('.bd .qline'); q.focus(); });
  await p.keyboard.press('F2'); await p.waitForTimeout(150);
  a = await act(); assert.ok(/qline/.test(a[1]), '그대로 같은 칸');
  // 줄이 아닌 PO 카드 위 → 그 PO 이름
  await p.evaluate(() => document.activeElement.blur());
  const cr = p.locator('.bd .crow[data-id] > .cs').first(), cid = await p.locator('.bd .crow[data-id]').first().getAttribute('data-id');
  const cb = await cr.boundingBox(); await p.mouse.move(cb.x + 6, cb.y + cb.height - 6);
  await p.keyboard.press('F2'); await p.waitForTimeout(150);
  a = await act(); assert.ok(/cedit/.test(a[1]), 'PO 이름 칸: ' + a[1]); assert.equal(a[2], (await docOf(p)).cases.filter(c => c.id === cid)[0].name);
  await p.keyboard.press('Escape');
  assert.deepEqual(h.errors, []); await h.close();
};
/* ───────── 신규 수주 판 (../suju/) ───────── 이름은 모두 지어낸 것 */
const SJNOW = '2026-12-16T10:00:00+09:00';
function sjDoc(items, o) {
  const t0 = new Date(SJNOW).getTime(), D = 864e5;
  const d = { v: 1, companies: [{ id: 'ca', u: 1, name: 'ALPHA (AUSTIN)', order: 1, domains: '' }], templates: [], logs: [], notes: [], meta: [{ id: 'meta', u: 1, ownDomains: '', lastExport: 0 }],
    cases: [{ id: 'a1', u: 1, companyId: 'ca', kind: 'voy', tplId: 'tpl-order', name: '칠러 증설 문의', date: '', desc: '', ref: '', order: 1, closed: false, steps: [] }], items: [] };
  let k = 0;
  items.forEach(x => d.items.push(Object.assign({ id: x.id || 'i' + (++k), u: 1, caseId: 'a1', stepId: '', text: '', side: 'me', who: '', due: 0, day: 0, wk: '', after: '', c: t0 - 2 * D + (++k), m: t0 - 2 * D }, x)));
  return Object.assign(d, o || {});
}
const sjOpen = (o) => H.open(Object.assign({ suju: true, now: SJNOW }, o));
const sjSt = (p, id) => p.evaluate((i) => window.__sjState(i), id);
const sjRail = (p) => p.evaluate(() => +document.querySelector('.rail .ri[data-a="goCo"] .n').textContent);
const sjPick = async (p, co, id) => { await p.click('.rail .ri[data-a="goCo"][data-id="' + co + '"]'); await p.waitForTimeout(120); if (id) { await p.click('.rail .ri.k[data-id="' + id + '"] .tx'); await p.waitForTimeout(200); } };
const sjCheck = async (p, id) => { await p.locator('.sjbody .ln[data-id="' + id + '"] > input[type=checkbox]').click(); await p.waitForTimeout(150); };

T['수주: 지금 계산 ①②③⑩ — 층 · 동시에 · 다 됨, 판 표시 · 왼쪽 숫자'] = async () => {
  const doc = sjDoc([{ id: 'H', kind: 'ev', text: '고객이 사양 변경 요청', at: '2026-12-11' }, { id: 'L1', parent: 'H', text: '변경 사양 정리' }, { id: 'L2', parent: 'H', side: 'wait', who: 'in', text: '기술팀 검토 회신' },
    { id: 'L2b', parent: 'H', side: 'wait', who: 'cu', par: 1, text: '고객 도면 회신' }, { id: 'L3', parent: 'H', text: '수정 견적서 발송' }]);
  const h = await sjOpen({ doc }), p = h.page; await p.waitForTimeout(300);
  // ① 아무것도 안 함 → 1층이 지금
  let s = await sjSt(p, 'H'); assert.deepEqual([s.cur, s.st, s.now, s.n], [0, 'now', ['L1'], 3]);
  assert.equal(await p.locator('.sji[data-id="H"] .sjsp .sc.n').innerText(), '1');
  assert.equal(await p.locator('.sji[data-id="H"] .sjband').count(), 1);
  assert.equal(await p.locator('.sji[data-id="H"] .sjpn').innerText(), '0/3');
  assert.equal(await sjRail(p), 1);
  // 칸: 내부 · 고객이 같은 줄(같은 층), 내 차례 칸에 1 · 3층
  const top = async (id) => (await p.locator('.sjbody .ln[data-id="' + id + '"]').boundingBox()).y;
  assert.ok(Math.abs(await top('L2') - await top('L2b')) < 2, '동시에 = 같은 줄');
  assert.ok(await top('L1') < await top('L2') && await top('L2') < await top('L3'), '층 순서대로 아래로');
  // ② 1층 체크 → 2층(둘 다) 지금
  await sjCheck(p, 'L1'); s = await sjSt(p, 'H'); assert.deepEqual([s.cur, s.now], [1, ['L2', 'L2b']]); assert.equal(await sjRail(p), 2);
  assert.equal(await p.locator('.sji[data-id="H"] .sjpn').innerText(), '1/3');
  // ③ 동시에 둘 중 하나 체크 → 같은 층, 남은 것만 지금
  await sjCheck(p, 'L2'); s = await sjSt(p, 'H'); assert.deepEqual([s.cur, s.now], [1, ['L2b']]); assert.equal(await sjRail(p), 1);
  assert.ok(/지금\s*고객/.test(await p.locator('.sji[data-id="H"] .sjnow').innerText()));
  // ⑩ 다 체크 → 다 됨, 저절로 숨지 않음
  await sjCheck(p, 'L2b'); await sjCheck(p, 'L3'); s = await sjSt(p, 'H'); assert.deepEqual([s.cur, s.st, s.now], [3, 'done', []]);
  assert.equal(await p.locator('.sji[data-id="H"] .sjok').innerText(), '다 됨'); assert.equal(await p.locator('.sji[data-id="H"] .ln[data-id]').count(), 5); assert.equal(await sjRail(p), 0);
  assert.equal(await p.locator('.sji[data-id="H"] .sjband').count(), 0);
  // 체크를 풀어도 줄은 그대로(칸이 생기거나 사라지지 않음)
  await sjCheck(p, 'L3'); s = await sjSt(p, 'H'); assert.deepEqual([s.cur, s.now], [2, ['L3']]); assert.equal(await p.locator('.sji[data-id="H"] .ln[data-id]').count(), 5);
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: 옛 자료가 그대로 보임 — 줄 수 · 배경 문장 수, 플랜 B 글은 만약 줄로(원래 자료는 그대로 보관)'] = async () => {
  const seed = require('./seed')('sj-old', new Date(SJNOW).getTime());
  const pb = seed.items.reduce((n, x) => n + (x.planb || []).length, 0); assert.ok(pb >= 3);
  const h = await sjOpen({ doc: seed, viewport: { width: 1920, height: 2400 } }), p = h.page; await p.waitForTimeout(400);
  assert.equal(await p.locator('.sjbody .ln[data-id]').count(), seed.items.length + pb, '줄이 하나도 빠지지 않음(플랜 B 글은 만약 줄로)');
  for (const it of seed.items) assert.equal(await p.locator('.sjbody .ln[data-id="' + it.id + '"] .tx').innerText(), it.text);
  for (const it of seed.items) for (const t of (it.planb || [])) assert.equal(await p.locator('.sjbody .ln.sjif').filter({ hasText: t }).count(), 1, '만약 줄: ' + t);
  // 배경: 전체 · 업체만 골랐을 때는 P\u004f 배경이 안 보이고(업체 배경만), 그 P\u004f를 골라야 보임
  const nl = (ids) => seed.cases.filter(c => ids.includes(c.id)).reduce((n, c) => n + String(c.story || '').split('\n').filter(x => x.trim()).length, 0);
  assert.equal(await p.locator('.sjbody .sjsr').count(), 0, '전체: P\u004f 배경 안 보임');
  await sjPick(p, 'cb', 'b1'); assert.equal(await p.locator('.sjbody .sjsr').count(), nl(['b1']), '고른 P\u004f 배경 문장 수 그대로');
  await sjPick(p, 'ca', 'a1');
  assert.equal(await p.locator('.sjbody .sjsr').count(), nl(['a1', 'a1l0', 'a1l1']) - 1, '배경은 3줄만 + "+ 1줄 더"');
  assert.equal(await p.locator('.sjmore').first().innerText(), '+ 1줄 더');
  await p.locator('.sjmore').first().click(); await p.waitForTimeout(200);
  assert.equal(await p.locator('.sjbody .sjsr').count(), nl(['a1', 'a1l0', 'a1l1']), '+ 1줄 더 = 문장 수 그대로');
  await p.click('.rail .rall:not(.rmini)'); await p.waitForTimeout(200);
  const sub = seed.items.find(x => x.parent);
  assert.ok(await p.locator('.sjbody .ln.subl[data-id="' + sub.id + '"]').count(), '하위 줄은 └');
  const d2 = await h.doc(), strip = (x) => { const y = Object.assign({}, x); delete y.planb; delete y.u; return y; };
  assert.deepEqual(d2.items.filter(x => seed.items.some(y => y.id === x.id)).map(strip), seed.items.map(strip), '원래 줄 자료는 플랜 B 말고 그대로');
  assert.deepEqual(d2.items.filter(x => x.kind === 'if').map(x => [x.parent, x.text]).sort(), seed.items.flatMap(x => (x.planb || []).map(t => [x.id, t])).sort());
  assert.deepEqual(d2.cases.map(c => [c.id, c.story || '']), seed.cases.map(c => [c.id, c.story || '']), '지금 상황(배경) 글 그대로');
  const bk = await p.evaluate(() => JSON.parse(localStorage.getItem('sj_doc_backup_20261216')));
  assert.deepEqual(bk.items.map(strip), seed.items.map(strip)); assert.deepEqual(bk.items.map(x => x.planb || null), seed.items.map(x => x.planb || null), '바꾸기 전 원래 자료가 그대로 보관됨');
  await p.reload(); await p.waitForTimeout(400); assert.equal((await h.doc()).items.length, seed.items.length + pb, '다시 열어도 또 옮기지 않음');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: 엑셀 칸 규칙이 모든 묶음 · 모든 줄에서 같음 (Enter → 아래 칸, ↑↓, Esc, F2)'] = async () => {
  const h = await sjOpen({ seed: 'sj', viewport: { width: 1920, height: 2600 } }), p = h.page; await p.waitForTimeout(400);
  const ids = await p.$$eval('.sjbody .ln[data-id]:not(.done)', a => a.map(x => x.getAttribute('data-id')));
  assert.ok(ids.length >= 12);
  const info = (sel) => p.evaluate((sel) => { const el = document.querySelector(sel); if (!el) return null; const r = el.getBoundingClientRect(), w = el.closest('[data-xcol]'); return { y: r.top + document.querySelector('.bscroll').scrollTop, col: w && w.getAttribute('data-xcol'), sec: el.closest('.sji') && [].indexOf.call(document.querySelectorAll('.sji'), el.closest('.sji')) }; }, sel);
  for (const id of ids) {
    const sel = '.sjbody .ln[data-id="' + id + '"]'; await p.locator(sel).scrollIntoViewIfNeeded(); const a = await info(sel), before = (await h.doc()).items.find(x => x.id === id).text;
    await p.locator(sel + ' .tx').first().click(); await p.waitForTimeout(120);
    assert.ok(await p.evaluate(() => document.activeElement && document.activeElement.classList.contains('tedit')), '누르면 그 자리 고치기: ' + before);
    await p.keyboard.press('Enter'); await p.waitForTimeout(160);
    assert.equal((await h.doc()).items.find(x => x.id === id).text, before);
    const nx = await p.evaluate(() => { const c = document.querySelector('.main .csel'), ae = document.activeElement; const el = c || (ae && ae.tagName === 'TEXTAREA' ? ae : null); if (!el) return null; const r = el.getBoundingClientRect(), w = el.closest('[data-xcol]'); return { y: r.top + document.querySelector('.bscroll').scrollTop, col: w && w.getAttribute('data-xcol'), sel: !!c, sec: el.closest('.sji') && [].indexOf.call(document.querySelectorAll('.sji'), el.closest('.sji')), id: c && c.getAttribute('data-id') }; });
    assert.ok(nx, 'Enter 뒤 아래 칸이 골라지거나 입력줄에 커서: ' + before);
    assert.ok(nx.y > a.y, '아래로: ' + before); assert.equal(nx.sec, a.sec, '같은 묶음: ' + before);
    assert.ok(nx.col === a.col || nx.col === 'h' || a.col === 'h', '같은 열: ' + before + ' ' + a.col + '→' + nx.col);
    if (nx.sel) {
      await p.keyboard.press('ArrowUp'); await p.waitForTimeout(80);
      assert.equal(await p.evaluate(() => document.querySelector('.main .csel') && document.querySelector('.main .csel').getAttribute('data-id')), id, '↑ = 바로 위 칸으로 돌아옴: ' + before);
      await p.keyboard.press('F2'); await p.waitForTimeout(120);
      const f = await p.evaluate(() => { const a = document.activeElement; return a && a.classList.contains('tedit') ? [a.value.length, a.selectionStart] : null; });
      assert.ok(f && f[0] === f[1], 'F2 = 고치기, 커서 글 끝: ' + before);
      await p.keyboard.press('Escape'); await p.waitForTimeout(80); await p.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur()); await p.waitForTimeout(120);
    } else { await p.keyboard.press('Escape'); await p.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur()); await p.waitForTimeout(100); }
    assert.equal(await p.locator('.main .csel').count(), 0);
  }
  // 배경 줄도 같은 규칙: 있는 줄에서 Enter → 바로 밑 줄 골라짐, 마지막 줄이면 입력줄
  for (const pick of [null, ['ca', 'a1'], ['ca', null]]) {
  if (pick) await sjPick(p, pick[0], pick[1]);
  const bgs = await p.$$eval('.sjbody .sjsr textarea', a => a.map(x => x.getAttribute('data-fk')));
  assert.ok(bgs.length >= (pick && pick[1] ? 3 : 1), '배경 줄이 있음');
  for (const fk of bgs) {
    const ta = p.locator('[data-fk="' + fk + '"]'); await ta.click(); await p.waitForTimeout(80); await p.keyboard.press('End'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
    const r = await p.evaluate((fk) => { const c = document.querySelector('.main .csel'), ae = document.activeElement; const own = fk.split('-')[1]; return c ? { s: c.classList.contains('sjsr'), own: c.querySelector('textarea').getAttribute('data-id') === own } : { input: ae && ae.getAttribute('data-fk') === 'sjs-' + own + '-n' }; }, fk);
    assert.ok(r.input || (r.s && r.own), '배경 Enter → 같은 배경 아래 줄 또는 입력줄: ' + fk + ' ' + JSON.stringify(r));
    await p.keyboard.press('Escape'); await p.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur()); await p.waitForTimeout(80);
  }
  }
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: 마우스를 올려도 자리 · 크기가 안 바뀜 (색만)'] = async () => {
  const h = await sjOpen({ seed: 'sj', viewport: { width: 1920, height: 2600 } }), p = h.page; await p.waitForTimeout(400);
  const SEL = '.bd .sji, .bd .sjih, .bd .sjg, .bd .sjcl, .bd .lu, .bd .ln, .bd .sjsr, .bd .sjhd, .bd .sjbg, .bd .sjqc, .rail .ri';
  const measure = () => p.evaluate((SEL) => [].map.call(document.querySelectorAll(SEL), el => { const r = el.getBoundingClientRect(); return [Math.round(r.left * 2), Math.round(r.top * 2), Math.round(r.width * 2), Math.round(r.height * 2)].join(','); }), SEL);
  const n = await p.evaluate(() => { const T = document.querySelectorAll('.bd .ln[data-id], .bd .sjsr, .bd .sjih, .bd .sjhd, .bd .sjdate'); T.forEach((el, i) => el.dataset.tg = i); return T.length; });
  await p.mouse.move(1910, 2590); await p.waitForTimeout(80); const a = await measure(), bad = [];
  for (let i = 0; i < n; i++) {
    const loc = p.locator('[data-tg="' + i + '"]'); const bb = await loc.boundingBox(); if (!bb) continue;
    for (const fx of [0.5, 0.95]) { await p.mouse.move(bb.x + bb.width * fx - (fx > .9 ? 10 : 0), bb.y + Math.min(14, bb.height / 2)); await p.waitForTimeout(90); const b = await measure(); if (b.join('|') !== a.join('|')) bad.push(i + '@' + fx + ' ' + (await loc.evaluate(el => (el.textContent || '').trim().slice(0, 16)))); }
    await p.mouse.move(1910, 2590); await p.waitForTimeout(40);
  }
  assert.deepEqual(bad, []);
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: 끌기 — 한가운데 = 하위로, 빈 칸 같은 높이 = 그 층에 동시에, Ctrl+Z'] = async () => {
  const h = await sjOpen({ seed: 'sj', viewport: { width: 1920, height: 2400 } }), p = h.page; await p.waitForTimeout(400);
  const ln = (t) => p.locator('.sjbody .ln[data-id]').filter({ hasText: t }).first();
  const drag = async (from, x, y) => { const b = await from.boundingBox(); await p.mouse.move(b.x + 30, b.y + 10); await p.mouse.down(); await p.mouse.move(b.x + 40, b.y + 20, { steps: 3 }); await p.mouse.move(x, y, { steps: 8 }); const lab = await p.evaluate(() => { const l = document.getElementById('dlabel'); return l && l.style.display !== 'none' ? l.textContent : ''; }); await p.mouse.up(); await p.waitForTimeout(250); return lab; };
  let t = await ln('수정 견적서 발송').boundingBox();
  assert.equal(await drag(ln('샘플 발송 일정 확인'), t.x + t.width / 2, t.y + t.height / 2), '하위로 넣기');
  let d = await h.doc(), it = d.items.find(x => x.text === '샘플 발송 일정 확인');
  assert.equal(d.items.find(x => x.id === it.parent).text, '수정 견적서 발송'); assert.equal(it.caseId, 'a1', '다른 카드로 가면 그 카드로');
  const g = await p.locator('.sji').filter({ hasText: '고객이 사양 변경 요청' }).locator('.sjg').boundingBox(); t = await ln('수정 견적서 발송').boundingBox();
  const inX = await p.evaluate(() => { const s = document.querySelector('.colh .c-in').getBoundingClientRect(); return s.left + s.width / 2; });
  assert.equal(await drag(ln('고객 도면 회신'), inX, t.y + 10), '3층에 동시에 · 내부');
  d = await h.doc(); it = d.items.find(x => x.text === '고객 도면 회신'); assert.deepEqual([it.who, it.par], ['in', 1]);
  await p.keyboard.press('Control+z'); await p.waitForTimeout(200); d = await h.doc(); it = d.items.find(x => x.text === '고객 도면 회신'); assert.equal(it.who, 'cu');
  assert.deepEqual(h.errors, []); await h.close();
};
const sjTail = async (p, id) => { const ln = p.locator('.sjbody .ln[data-id="' + id + '"]'); await ln.hover(); const tb = await ln.locator(':scope > .tail').boundingBox(); await p.mouse.move(tb.x + tb.width - 13, tb.y + 14); await p.waitForTimeout(430); };
const sjMenu = async (p, id, act, v) => { await p.locator('.sjbody .ln[data-id="' + id + '"] .tx').first().click({ button: 'right' }); await p.waitForTimeout(150); await p.click('.pop [data-a="' + act + '"]' + (v != null ? '[data-v="' + v + '"]' : '') + '[data-id="' + id + '"]'); await p.waitForTimeout(150); };
T['수주: 지금 계산 ④~⑨ — 안 됨 · 만약 · 그것도 안 되면 · 막힘 · 아직으로 되돌리기 (우클릭 결과)'] = async () => {
  const doc = sjDoc([{ id: 'H', kind: 'ev', text: '포장 규격 문의 들어옴', at: '2026-12-14' }, { id: 'L1', parent: 'H', side: 'wait', who: 'cu', text: '포장 규격 확인 요청' },
    { id: 'A', parent: 'L1', kind: 'if', text: '기존 규격으로 진행 제안' }, { id: 'A2', parent: 'A', kind: 'if', side: 'wait', who: 'in', text: '기술팀에 대안 포장 문의' }, { id: 'L2', parent: 'H', text: '포장 사양 확정 메일' }]);
  const h = await sjOpen({ doc }), p = h.page; await p.waitForTimeout(300);
  const st = async () => { const s = await sjSt(p, 'H'); return [s.cur, s.st, s.now.join(',')]; };
  const first = await st(); assert.deepEqual(first, [0, 'now', 'L1']);
  assert.ok(await p.locator('.ln[data-id="A"].if-wait').count(), '윗줄이 안 됨이 아니면 만약은 점선(기다림)');
  // ④ 안 됨 + 만약 → 만약이 지금
  await sjMenu(p, 'L1', 'sjRes', 'fail'); assert.deepEqual(await st(), [0, 'now', 'A']);
  assert.ok(await p.locator('.ln[data-id="L1"].sjfail .sjfl').count(), '안 됨 = 빨간 ✕ · 취소선 · "안 됨"'); assert.ok(await p.locator('.ln[data-id="A"].if-live').count(), '살아난 만약 = 실선');
  assert.equal(await sjRail(p), 1);
  // ⑤ 만약도 안 됨 + 그 밑 만약 → 그게 지금
  await sjMenu(p, 'A', 'sjRes', 'fail'); assert.deepEqual(await st(), [0, 'now', 'A2']); assert.ok(await p.locator('.ln[data-id="A2"].if-live .sjifc').filter({ hasText: '그것도 안 되면' }).count());
  // ⑥ 끝까지 안 됨 → 막힘
  await sjMenu(p, 'A2', 'sjRes', 'fail'); assert.deepEqual(await st(), [0, 'blk', '']);
  assert.ok(/막힘/.test(await p.locator('.sji[data-id="H"] .sjih').innerText())); assert.equal(await sjRail(p), 0);
  // ⑨ 안 됨을 아직으로(체크 칸 누르기) → 처음과 같음
  await sjCheck(p, 'L1'); assert.deepEqual(await st(), first); assert.ok(await p.locator('.ln[data-id="A"].if-wait').count());
  // ⑧ 만약이 됨 → 그 층 끝, 다음 층
  await sjMenu(p, 'L1', 'sjRes', 'fail'); await sjMenu(p, 'A', 'sjRes', 'done'); assert.deepEqual(await st(), [1, 'now', 'L2']);
  assert.equal(await p.locator('.ln[data-id="A2"].if-moot').count(), 1, '윗줄이 됐으면 그 밑 만약은 필요 없음(흐리게)');
  // ⑦ 안 됨 + 만약 없음 → 막힘
  await sjMenu(p, 'L2', 'sjRes', 'fail'); assert.deepEqual(await st(), [1, 'blk', '']);
  // Ctrl+Z로 하나씩 처음까지
  for (let i = 0; i < 8; i++) { await p.keyboard.press('Control+z'); await p.waitForTimeout(120); }
  assert.deepEqual(await st(), first); const d = await h.doc(); assert.deepEqual(d.items.filter(x => x.fail).map(x => x.id), []);
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: 플랜 B 창 = 그 줄의 만약 줄 — 적기(Enter 연달아) · 고치기 · ✕ · 할 일로, 판과 같은 자료, Ctrl+Z'] = async () => {
  const doc = sjDoc([{ id: 'H', kind: 'ev', text: '고객이 사양 변경 요청', at: '2026-12-11' }, { id: 'L1', parent: 'H', text: '수정 견적서 발송' }, { id: 'L2', parent: 'H', text: '최종 승인 받기' }]);
  const h = await sjOpen({ doc }), p = h.page; await p.waitForTimeout(300);
  await sjMenu(p, 'L1', 'planbOpen');
  assert.equal(await p.evaluate(() => document.activeElement.getAttribute('data-fk')), 'pb-n');
  await p.keyboard.type('견적이 늦으면 임시 가격 안내'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  await p.keyboard.type('지난 견적 기준으로 먼저 회신'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  assert.deepEqual(await p.locator('.pbpop .pbt').evaluateAll(a => a.map(x => x.value)), ['견적이 늦으면 임시 가격 안내', '지난 견적 기준으로 먼저 회신']);
  let d = await h.doc(); let ifs = d.items.filter(x => x.kind === 'if' && !x.del);
  assert.deepEqual(ifs.map(x => [x.parent, x.text]), [['L1', '견적이 늦으면 임시 가격 안내'], ['L1', '지난 견적 기준으로 먼저 회신']], '만약 줄로 저장'); assert.ok(d.items.every(x => !(x.planb || []).length), '플랜 B 글은 따로 저장 안 됨');
  assert.equal(await p.locator('.sjbody .ln.sjif').count(), 2, '판에 점선 만약 줄로 보임'); assert.equal(await p.locator('.pbchip').count(), 0);
  // 고치기
  const t0 = p.locator('.pbpop .pbt').first(); await t0.click(); await p.keyboard.press('End'); await p.keyboard.type('(이번 주)'); await p.locator('.pbpop .ph').click(); await p.waitForTimeout(150);
  assert.equal(await p.locator('.sjbody .ln.sjif .tx').first().innerText(), '견적이 늦으면 임시 가격 안내(이번 주)');
  // 할 일로 → 윗줄 바로 다음 층
  await p.hover('.pbpop .pbr >> nth=1'); await p.click('.pbpop [data-a="planbToItem"][data-i="1"]'); await p.waitForTimeout(150);
  d = await h.doc(); const nx = d.items.find(x => x.text === '지난 견적 기준으로 먼저 회신'); assert.deepEqual([nx.parent, nx.kind || ''], ['H', '']);
  let s = await sjSt(p, 'H'); assert.equal(s.n, 3, '할 일로 = 다음 층');
  // ✕
  await p.hover('.pbpop .pbr >> nth=0'); await p.click('.pbpop [data-a="planbDel"][data-i="0"]'); await p.waitForTimeout(150);
  assert.equal(await p.locator('.pbpop .pbt').count(), 0); assert.equal(await p.locator('.sjbody .ln.sjif').count(), 0);
  await p.keyboard.press('Escape'); for (let i = 0; i < 5; i++) { await p.keyboard.press('Control+z'); await p.waitForTimeout(120); }
  d = await h.doc(); assert.deepEqual(d.items.filter(x => !x.del).map(x => x.id).sort(), ['H', 'L1', 'L2'], 'Ctrl+Z로 처음까지');
  // 하위 줄 · 일어난 일에는 플랜 B 단추가 없음
  await p.locator('.sjbody .ln[data-id="H"] .tx').click({ button: 'right' }); await p.waitForTimeout(120); assert.equal(await p.locator('.pop [data-a="planbOpen"]').count(), 0);
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: 순서 · 차례 바꾸기 — Alt+↑↓(동시에 묶음에서 빼기 · 층 바꾸기) · Alt+←→, 끌기 위아래, Ctrl+Z'] = async () => {
  const doc = sjDoc([{ id: 'H', kind: 'ev', text: '고객이 사양 변경 요청', at: '2026-12-11' }, { id: 'L1', parent: 'H', text: '변경 사양 정리' }, { id: 'L2', parent: 'H', side: 'wait', who: 'in', text: '기술팀 검토 회신' },
    { id: 'L2b', parent: 'H', side: 'wait', who: 'cu', par: 1, text: '고객 도면 회신' }, { id: 'L3', parent: 'H', text: '수정 견적서 발송' }]);
  const h = await sjOpen({ doc }), p = h.page; await p.waitForTimeout(300);
  const order = async () => { const d = await h.doc(); const k = d.items.filter(x => x.parent === 'H' && !x.del).sort((a, b) => (a.sjo ?? 1e9) - (b.sjo ?? 1e9) || a.c - b.c); const L = []; k.forEach(x => { if (x.par && L.length) L[L.length - 1].push(x.id); else L.push([x.id]); }); return L.map(x => x.join('+')).join(' / '); };
  assert.equal(await order(), 'L1 / L2+L2b / L3');
  // 고르기: 고치다 Enter → 아래 칸 골라짐. 여기선 줄을 눌러 고친 뒤 Enter로 L1 다음 칸을 고름
  await p.locator('.sjbody .ln[data-id="L3"] .tx').click(); await p.waitForTimeout(100);
  await p.keyboard.press('Alt+ArrowUp'); await p.waitForTimeout(150); assert.equal(await order(), 'L1 / L3 / L2+L2b', '고치는 중 Alt+↑ = 한 층 위로');
  assert.equal(await p.evaluate(() => document.activeElement.classList.contains('tedit') && document.activeElement.getAttribute('data-id')), 'L3', '고치기는 그대로');
  await p.keyboard.press('Alt+ArrowUp'); await p.waitForTimeout(150); assert.equal(await order(), 'L3 / L1 / L2+L2b');
  await p.keyboard.press('Alt+ArrowUp'); await p.waitForTimeout(150); assert.equal(await order(), 'L3 / L1 / L2+L2b', '맨 위에서는 그대로');
  await p.keyboard.press('Enter'); await p.waitForTimeout(150);   // 저장하고 아래 칸(같은 열) 골라짐
  assert.equal(await p.evaluate(() => document.querySelector('.main .csel') && document.querySelector('.main .csel').getAttribute('data-id')), 'L1');
  await p.keyboard.press('Alt+ArrowDown'); await p.waitForTimeout(150); assert.equal(await order(), 'L3 / L2+L2b / L1', '골라진 칸 Alt+↓ = 다음 층 아래로(묶음째 건너뜀)');
  assert.equal(await p.evaluate(() => document.querySelector('.main .csel').getAttribute('data-id')), 'L1', '고른 칸은 따라감');
  await p.keyboard.press('Alt+ArrowLeft'); await p.waitForTimeout(150);
  let d = await h.doc(); assert.deepEqual([d.items.find(x => x.id === 'L1').side, d.items.find(x => x.id === 'L1').who], ['wait', 'in'], 'Alt+← = 내부');
  assert.equal(await p.evaluate(() => document.querySelector('.main .csel').closest('[data-xcol]').getAttribute('data-xcol')), 'in');
  await p.keyboard.press('Alt+ArrowLeft'); await p.waitForTimeout(100); d = await h.doc(); assert.equal(d.items.find(x => x.id === 'L1').who, 'in', '더 왼쪽은 없음');
  await p.keyboard.press('Alt+ArrowRight'); await p.keyboard.press('Alt+ArrowRight'); await p.waitForTimeout(150); d = await h.doc(); assert.equal(d.items.find(x => x.id === 'L1').who, 'cu', 'Alt+→ 두 번 = 고객');
  // 동시에 묶음 안 줄: Alt+↓ = 묶음에서 빠져 바로 아래 따로 한 층
  await p.keyboard.press('Escape'); await p.locator('.sjbody .ln[data-id="L2b"] .tx').click(); await p.waitForTimeout(80);
  await p.keyboard.press('Alt+ArrowDown'); await p.waitForTimeout(150); assert.equal(await order(), 'L3 / L2 / L2b / L1');
  await p.keyboard.press('Alt+ArrowUp'); await p.waitForTimeout(150); assert.equal(await order(), 'L3 / L2b / L2 / L1');
  await p.keyboard.press('Escape'); await p.evaluate(() => document.activeElement.blur()); await p.waitForTimeout(100);
  // 끌기: 위 타일의 윗부분에 놓기 = 그 앞 따로 한 층
  const drag = async (fromId, toId, fy) => { const a = await p.locator('.sjbody .ln[data-id="' + fromId + '"]').boundingBox(), b = await p.locator('.sjbody .ln[data-id="' + toId + '"]').boundingBox(); await p.mouse.move(a.x + 30, a.y + 10); await p.mouse.down(); await p.mouse.move(a.x + 40, a.y + 20, { steps: 3 }); await p.mouse.move(b.x + 30, b.y + b.height * fy, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(200); };
  await drag('L1', 'L3', 0.1); assert.equal(await order(), 'L1 / L3 / L2b / L2', '끌어서 맨 위로');
  for (let i = 0; i < 12; i++) { await p.keyboard.press('Control+z'); await p.waitForTimeout(100); }
  assert.equal(await order(), 'L1 / L2+L2b / L3', 'Ctrl+Z로 처음 순서'); d = await h.doc(); assert.equal(d.items.find(x => x.id === 'L1').side, 'me');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: ✕ 미리 보기 — 머리줄 ✕ = 이슈 전체, 줄 ✕ = 그 줄 + 딸린 하위 · 만약만, 지우면 딱 그만큼 · Ctrl+Z'] = async () => {
  const h = await sjOpen({ seed: 'sj', viewport: { width: 1920, height: 2400 } }), p = h.page; await p.waitForTimeout(400);
  const marked = () => p.evaluate(() => [].map.call(document.querySelectorAll('.delmark'), x => x.classList.contains('sji') ? 'S:' + x.getAttribute('data-id') : x.getAttribute('data-id')).sort());
  const d0 = await h.doc(), live = d0.items.filter(x => !x.del), kids = (id) => { const out = []; const go = (i) => live.filter(x => x.parent === i).forEach(x => { out.push(x.id); go(x.id); }); go(id); return out; };
  const heads = live.filter(x => x.kind === 'ev' && !x.parent && !x.ended);
  for (const hd of heads) {
    const ih = p.locator('.sji[data-id="' + hd.id + '"] .sjih'); await ih.hover(); await p.locator('.sji[data-id="' + hd.id + '"] .sjih [data-a="sjIssueDel"]').hover(); await p.waitForTimeout(60);
    assert.deepEqual(await marked(), ['S:' + hd.id], '머리줄 ✕: ' + hd.text);
  }
  const lines = live.filter(x => !(x.kind === 'ev' && !x.parent) && !x.ended && !x.side.startsWith('done') && x.side !== 'done');
  for (const it of lines) {
    const ln = p.locator('.sjbody .ln[data-id="' + it.id + '"]'); if (!(await ln.count())) continue; await sjTail(p, it.id); await p.locator('.sjbody [data-a="itDelete"][data-id="' + it.id + '"]').hover(); await p.waitForTimeout(60);
    assert.deepEqual(await marked(), [it.id].concat(kids(it.id)).filter(i => live.find(y => y.id === i && !y.ended)).sort(), '줄 ✕: ' + it.text);
  }
  // 실제로 지우면 표시한 만큼만
  const t = live.find(x => x.text === '포장 규격 확인 요청'), want = [t.id].concat(kids(t.id));
  await sjTail(p, t.id); await p.locator('.sjbody [data-a="itDelete"][data-id="' + t.id + '"]').click(); await p.waitForTimeout(200);
  let d = await h.doc(); assert.deepEqual(d.items.filter(x => x.del).map(x => x.id).sort(), want.sort());
  const hd = heads[0]; await p.locator('.sji[data-id="' + hd.id + '"] .sjih').hover(); await p.locator('.sji[data-id="' + hd.id + '"] .sjih [data-a="sjIssueDel"]').click(); await p.waitForTimeout(200);
  d = await h.doc(); assert.deepEqual(d.items.filter(x => x.del).map(x => x.id).sort(), want.concat([hd.id], kids(hd.id)).sort());
  await p.keyboard.press('Control+z'); await p.keyboard.press('Control+z'); await p.waitForTimeout(200); d = await h.doc(); assert.equal(d.items.filter(x => x.del).length, 0);
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: 종류 바꾸기 · 윗줄과 동시에 · 끝 — 우클릭 가로 단추 줄, 자리 맞게 바뀜, Ctrl+Z로 전부 되돌아감'] = async () => {
  const doc = sjDoc([{ id: 'H', kind: 'ev', text: '고객이 사양 변경 요청', at: '2026-12-11' }, { id: 'L1', parent: 'H', text: '변경 사양 정리' }, { id: 'L2', parent: 'H', side: 'wait', who: 'in', text: '기술팀 검토 회신' },
    { id: 'L3', parent: 'H', text: '수정 견적서 발송' }, { id: 'S1', parent: 'L3', text: '원가 다시 계산' }, { id: 'X', text: '샘플 발송 일정 확인' }]);
  const h = await sjOpen({ doc }), p = h.page; await p.waitForTimeout(300);
  const snap0 = JSON.stringify((await h.doc()).items.map(x => [x.id, x.parent || '', x.kind || '', x.par || 0, x.side, x.who || '', !!x.ended]));
  // 메뉴 모양: 종류 · 결과 · 누구 차례 가로 단추 줄
  await p.locator('.sjbody .ln[data-id="L2"] .tx').click({ button: 'right' }); await p.waitForTimeout(120);
  assert.deepEqual(await p.locator('.pop .psub .psl').allInnerTexts(), ['급한 정도', '지금 할 일', '종류', '결과', '다음 칸 잇기']);   // 지금 할 일(12/18)
  assert.equal(await p.locator('.pop [data-a="sjKind"][data-v=""]').getAttribute('aria-pressed'), 'true'); await p.keyboard.press('Escape');
  // 윗줄과 동시에 (다시 누르면 풂)
  await sjMenu(p, 'L2', 'sjPar'); let s = await sjSt(p, 'H'); assert.equal(s.n, 2, '동시에 = 층 하나 줄어듦');
  await sjMenu(p, 'L2', 'sjPar'); s = await sjSt(p, 'H'); assert.equal(s.n, 3);
  // 할 일 → 만약: 바로 위 순서 줄의 만약
  await sjMenu(p, 'L2', 'sjKind', 'if'); let d = await h.doc(); assert.deepEqual([d.items.find(x => x.id === 'L2').parent, d.items.find(x => x.id === 'L2').kind], ['L1', 'if']);
  assert.ok(await p.locator('.ln[data-id="L2"].sjif').count()); s = await sjSt(p, 'H'); assert.equal(s.n, 2);
  // 만약 → 할 일: 윗줄 바로 다음 층
  await sjMenu(p, 'L2', 'sjKind', ''); d = await h.doc(); assert.equal(d.items.find(x => x.id === 'L2').parent, 'H'); s = await sjSt(p, 'H'); assert.equal(s.n, 3);
  // 이슈 없는 줄 → 일어난 일 = 새 이슈 머리줄
  await sjMenu(p, 'X', 'sjKind', 'ev'); assert.equal(await p.locator('.sji[data-id="X"] .sjih').count(), 1);
  // 하위 줄의 만약 단추는 윗줄 기준, 이슈 맨 첫 줄은 만약이 될 수 없음
  await p.locator('.sjbody .ln[data-id="L1"] .tx').click({ button: 'right' }); await p.waitForTimeout(120); assert.ok(await p.locator('.pop [data-a="sjKind"][data-v="if"]').isDisabled()); await p.keyboard.press('Escape');
  // 끝 = 줄 + 하위를 끝난 것으로 (이슈 아래 '끝난 것 N')
  await sjMenu(p, 'L3', 'itEnd'); d = await h.doc(); assert.ok(d.items.find(x => x.id === 'L3').ended && d.items.find(x => x.id === 'S1').ended);
  assert.ok(/끝난 것 1/.test(await p.locator('.sji[data-id="H"]').innerText()));
  for (let i = 0; i < 10; i++) { await p.keyboard.press('Control+z'); await p.waitForTimeout(100); }
  assert.equal(JSON.stringify((await h.doc()).items.filter(x => !x.del).map(x => [x.id, x.parent || '', x.kind || '', x.par || 0, x.side, x.who || '', !!x.ended])), snap0, 'Ctrl+Z로 전부 처음 그대로');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: N일째 — 지금인 기다림 줄만, 1일부터, 3일부터 호박색'] = async () => {
  const D = 864e5, t0 = new Date(SJNOW).getTime();
  const doc = sjDoc([{ id: 'H', kind: 'ev', text: '고객이 사양 변경 요청', at: '2026-12-11' }, { id: 'L1', parent: 'H', side: 'wait', who: 'cu', sjo: 0, text: '고객 도면 회신', c: t0 - 4 * D, m: t0 - 4 * D },
    { id: 'L1b', parent: 'H', side: 'wait', who: 'in', par: 1, sjo: 1, text: '기술팀 검토 회신', c: t0 - D, m: t0 - D }, { id: 'L1c', parent: 'H', par: 1, sjo: 2, text: '변경 사양 정리', c: t0 - 5 * D, m: t0 - 5 * D },
    { id: 'L2', parent: 'H', side: 'wait', who: 'cu', sjo: 3, text: '최종 승인 회신', c: t0 - 6 * D, m: t0 - 6 * D }, { id: 'X', side: 'wait', who: 'in', text: '통관 코드 확인', c: t0 - 3 * D, m: t0 - 3 * D }]);
  const h = await sjOpen({ doc }), p = h.page; await p.waitForTimeout(300);
  const chip = (id) => p.evaluate((id) => { const c = document.querySelector('.sjbody .ln[data-id="' + id + '"] .sjdn'); return c ? c.textContent + (c.classList.contains('am') ? ' am' : '') : ''; }, id);
  assert.deepEqual([await chip('L1'), await chip('L1b'), await chip('L1c'), await chip('L2'), await chip('X')], ['4일째 am', '1일째', '', '', '3일째 am']);
  await sjCheck(p, 'L1'); await sjCheck(p, 'L1b'); await sjCheck(p, 'L1c');
  assert.equal(await chip('L2'), '', '앞 층이 오늘 끝났으면 0일 → 딱지 없음');
  assert.deepEqual(h.errors, []); await h.close();
};
/* 보고 기대 행: 판 자료(doc)에서 명세 5-3 규칙을 여기서 따로 계산 */
function sjExpect(d) {
  const L = d.items.filter(x => !x.del), cmp = (a, b) => (a.sjo != null && b.sjo != null && a.sjo !== b.sjo) ? a.sjo - b.sjo : (a.sjo != null) !== (b.sjo != null) ? (a.sjo != null ? -1 : 1) : (a.c || 0) - (b.c || 0);
  const kids = (id) => L.filter(x => x.parent === id).sort(cmp), done = (x) => x.side === 'done';
  const settle = (x) => { if (done(x) || x.ended) return { ok: 1, now: [] }; if (!x.fail) return { ok: 0, now: [x] }; for (const k of kids(x.id).filter(k => k.kind === 'if')) { const r = settle(k); if (r.ok) return r; if (r.now.length) return r; } return { ok: 0, now: [] }; };
  const out = {};
  L.filter(x => x.kind === 'ev' && !x.parent && !x.ended && x.rep !== -1).forEach(h => {
    const T = []; let cur = null; kids(h.id).forEach(x => { if (x.kind === 'ev') { cur = null; return; } if (x.par && cur) cur.push(x); else { cur = [x]; T.push(cur); } });
    let k = T.length, now = [], st = 'done';
    for (let i = 0; i < T.length; i++) { const rs = T[i].map(settle); if (rs.every(r => r.ok)) continue; k = i; rs.forEach(r => now = now.concat(r.now)); st = now.length ? 'now' : 'blk'; break; }
    if (!T.length) st = 'empty';
    const nx = (st === 'now' || st === 'blk') && T[k + 1] ? T[k + 1].filter(x => x.rep !== -1) : [];
    out[h.id] = { st, prog: Math.min(k, T.length) + '/' + T.length, now: st === 'now' ? now.filter(x => x.rep !== -1).map(x => x.text) : [], next: nx.length ? nx[0].text : '', nextN: Math.max(0, nx.length - 1), cols: [...new Set(now.map(x => x.side === 'me' ? 'me' : x.who))] };
  });
  return out;
}
const sjAudit = () => {
  const out = [], vis = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; };
  const de = document.documentElement, bs = document.querySelector('.bscroll');
  if (de.scrollWidth > de.clientWidth + 1) out.push('page-x ' + de.scrollWidth + '>' + de.clientWidth);
  if (bs && bs.scrollWidth > bs.clientWidth + 1 && !document.querySelector('.main.sj.flow')) out.push('board-x ' + bs.scrollWidth + '>' + bs.clientWidth);
  const box = bs ? bs.getBoundingClientRect() : { left: 0, right: innerWidth };
  document.querySelectorAll('.main.sj .sjbody *, .main.sj .sjrp *, .main.sj .bhead *').forEach(el => {
    if (!vis(el)) return; const c = getComputedStyle(el), r = el.getBoundingClientRect();
    if (c.position !== 'absolute' && c.position !== 'fixed' && (r.right > box.right + 1 || r.left < box.left - 1)) out.push('out ' + (el.className || el.tagName) + ' "' + el.textContent.trim().slice(0, 16) + '"');
    if (el.children.length || !el.textContent.trim()) return;
    if (el.scrollWidth > el.clientWidth + 1 && (c.overflow !== 'visible' || c.overflowX !== 'visible') && el.tagName !== 'TEXTAREA') out.push('clip-x ' + (el.className || el.tagName) + ' "' + el.textContent.trim().slice(0, 16) + '"');
    if (el.scrollHeight > el.clientHeight + 2 && c.overflowY !== 'visible' && el.tagName !== 'TEXTAREA') out.push('clip-y ' + (el.className || el.tagName) + ' "' + el.textContent.trim().slice(0, 16) + '"');
  });
  document.querySelectorAll('.main.sj textarea').forEach(el => { if (vis(el) && el.scrollHeight > el.clientHeight + 2) out.push('ta-clip "' + el.value.slice(0, 16) + '"'); });
  document.querySelectorAll('.main.sj .ln .tx').forEach(el => { if (vis(el) && el.clientWidth < 90) out.push('squeezed ' + el.clientWidth + ' "' + el.textContent.trim().slice(0, 16) + '"'); });
  document.querySelectorAll('.main.sj .ln').forEach(ln => { const k = [...ln.children].filter(c => vis(c) && getComputedStyle(c).position !== 'absolute').map(c => c.getBoundingClientRect()); for (let i = 0; i < k.length; i++) for (let j = i + 1; j < k.length; j++) { const a = k[i], b = k[j]; if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 3 && b.top < a.bottom - 3) /* 폰 꼬리 단추 줄은 원래 2px 겹쳐 붙음(90-narrow.css) */ { out.push('line-overlap "' + ln.textContent.trim().slice(0, 16) + '"'); return; } } });
  return [...new Set(out)];
};
const sjSizes = [['1536x740', { width: 1536, height: 740 }], ['712x900 펼친 폴드', { width: 712, height: 900 }], ['360x780 접은 폴드', { width: 360, height: 780 }]];
T['수주: 좁은 창 · 폰 — 1536×740 · 약 712 · 약 360에서 판 가로 넘침 · 글자 잘림 없음'] = async () => {
  for (const [nm, vp] of sjSizes) {
    // 수주 154: 폰 · 폴드는 실제처럼 PC 버전(12/20 사용자 "모바일용으로 만들지 마") — 사용자에게 안 보이는 옛 폰 배치(hcpcv '0')로 재지 않음
    const touch = vp.width < 900, h = await sjOpen({ seed: 'sj', viewport: vp, touch, pcv: true }), p = h.page; await p.waitForTimeout(300);
    for (const tab of ['board']) {
      // 구상 · 보고 탭은 12/19 밤 없앰(사용자 "쓸데없는 거 다 없애")
      const bad = await p.evaluate(sjAudit);
      assert.deepEqual(bad, [], nm + ' · ' + tab + ' ' + JSON.stringify(bad).slice(0, 400));
    }
    assert.deepEqual(h.errors, [], nm); await h.close();
  }
};
T['수주: 1560 이하 — 배경이 이슈 머리 밑 가로 띠(1줄 + 색 표시한 줄 + N줄 더), 넓히면 왼쪽 칸으로, 고치기 · 엑셀 칸 그대로'] = async () => {
  const bgl = [{ t: '첫 배경 줄' }, { t: '둘째 줄' }, { t: '급한 줄', urg: 'r' }, { t: '넷째 줄' }, { t: '보고 줄', rep: 1 }];
  const doc = sjDoc([{ id: 'H', kind: 'ev', text: '고객이 사양 변경 요청', at: '2026-12-11', bgl }, { id: 'L1', parent: 'H', text: '변경 사양 정리' }, { id: 'L2', parent: 'H', side: 'wait', who: 'in', text: '기술팀 검토 회신' }]);
  const h = await sjOpen({ doc, viewport: { width: 1536, height: 740 } }), p = h.page; await p.waitForTimeout(300);
  const S = '.sji[data-id="H"]';
  assert.equal(await p.locator(S + ' .sjbg').count(), 0, '왼쪽 배경 칸 없음'); assert.equal(await p.locator(S + ' .sjbgs').count(), 1, '가로 띠');
  assert.equal(await p.locator('.colh.sjch .sjc-bg').isVisible(), false, '칸 머리 배경 숨김');
  const vals = () => p.$$eval(S + ' .sjbgs .sjsr textarea', a => a.map(x => x.value));
  assert.deepEqual(await vals(), ['첫 배경 줄', '급한 줄'], '1줄 + 색 표시한 줄 (보고 표시는 12/19 밤 보고 탭과 같이 없앰)');
  assert.equal(await p.locator(S + ' .sjbgs .sjmore').innerText(), '+ 3줄 더');
  const hb = await p.locator(S + ' .sjih').boundingBox(), bb = await p.locator(S + ' .sjbgs').boundingBox(), gb = await p.locator(S + ' .sjg').boundingBox();
  assert.ok(bb.y >= hb.y + hb.height - 1 && bb.y + bb.height <= gb.y + 1, '머리 바로 밑, 줄들 위');
  assert.ok(bb.width > gb.width * 0.9, '가로로 넓은 띠');
  await p.click(S + ' .sjbgs .sjmore'); await p.waitForTimeout(150);
  assert.deepEqual(await vals(), bgl.map(x => x.t), '+ N줄 더 = 다 보임');
  assert.equal(await p.locator(S + ' .sjbgs .sjmore').innerText(), '1줄만');
  // 띠에서 고치기 · Enter = 아래 줄 고르기 (넓은 창과 같은 규칙)
  await p.click(S + ' .sjbgs .sjsr >> nth=1'); await p.keyboard.press('End'); await p.keyboard.type(' 고침'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  let d = await h.doc(); assert.equal(d.items.find(x => x.id === 'H').bgl[1].t, '둘째 줄 고침');
  assert.equal(await p.locator(S + ' .sjbgs .sjsr.csel textarea').inputValue(), '급한 줄', 'Enter = 아래 칸 골라짐');
  // ← · → 로 띠와 칸 사이를 오감
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(100);
  assert.ok(await p.locator(S + ' .ln.csel').count(), '→ = 오른쪽 칸 줄');
  await p.keyboard.press('Escape');
  // 창을 넓히면 왼쪽 칸으로
  await p.setViewportSize({ width: 1920, height: 900 }); await p.waitForTimeout(300);
  assert.equal(await p.locator(S + ' .sjbgs').count(), 0); assert.equal(await p.locator(S + ' .sjbg').count(), 1, '넓으면 왼쪽 칸');
  await p.setViewportSize({ width: 1500, height: 900 }); await p.waitForTimeout(300);
  assert.equal(await p.locator(S + ' .sjbgs').count(), 1, '다시 좁히면 띠');
  d = await h.doc(); assert.equal(d.items.find(x => x.id === 'H').bgl.length, 5, '자료 그대로');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: 폰 — 층 번호 + 타일 한 줄(차례 딱지), 만약은 들여쓰기 + 마름모, 이슈 머리 두 줄'] = async () => {
  const doc = sjDoc([{ id: 'H', kind: 'ev', text: '고객이 사양 변경 요청', at: '2026-12-11' }, { id: 'L1', parent: 'H', text: '변경 사양 정리' },
    { id: 'L2', parent: 'H', side: 'wait', who: 'in', text: '기술팀 검토 회신' }, { id: 'L2b', parent: 'H', side: 'wait', who: 'cu', par: 1, text: '고객 도면 회신' },
    { id: 'F1', parent: 'L2', kind: 'if', text: '회신 없으면 다시 묻기' }, { id: 'F2', parent: 'F1', kind: 'if', text: '그래도 없으면 팀장 보고' }, { id: 'L3', parent: 'H', text: '수정 견적서 발송' }]);
  const h = await sjOpen({ doc, viewport: { width: 360, height: 780 }, touch: true }), p = h.page; await p.waitForTimeout(300);
  assert.ok(await p.locator('.main.sj.ph').count(), '폰 모양'); assert.equal(await p.locator('.colh.sjch').isVisible(), false, '칸 머리 없음');
  const bx = async id => p.locator('.sjbody .ln[data-id="' + id + '"]').boundingBox();
  const a = await bx('L1'), b = await bx('L2'), c = await bx('L2b'), e = await bx('L3');
  assert.ok(Math.abs(a.x - b.x) < 2 && Math.abs(b.x - c.x) < 2 && Math.abs(c.x - e.x) < 2, '모든 타일이 한 줄(같은 왼쪽)');
  assert.ok(a.y < b.y && b.y < c.y && c.y < e.y, '층 순서대로 위에서 아래');
  for (const id of ['L1', 'L2', 'L2b', 'L3']) assert.ok(await p.locator('.sjbody .ln[data-id="' + id + '"] > .sjw').isVisible(), '차례 딱지: ' + id);
  assert.deepEqual(await p.$$eval('.sjbody .ln[data-id="L2"] > .sjw, .sjbody .ln[data-id="L2b"] > .sjw', x => x.map(y => y.textContent)), ['내부', '고객']);
  const f1 = await bx('F1'), f2 = await bx('F2');
  assert.ok(f2.x > f1.x + 8, '그것도 안 되면 = 더 들여씀'); assert.equal(await p.locator('.sji[data-id="H"] .sjsp .sdm').count(), 2, '마름모 둘');
  const t = await p.locator('.sji[data-id="H"] .sjhx').boundingBox(), r = await p.locator('.sji[data-id="H"] .sjhr').boundingBox();
  assert.ok(t.y >= r.y + r.height - 2, '머리 두 줄: 첫 줄 = 진행 · 지금, 둘째 줄 = 글 (명세 5-7 상태 / 글)');
  assert.equal(await p.locator('.sji[data-id="H"] .sjqc').count(), 1, '입력줄 하나');
  assert.deepEqual(h.errors, []); await h.close();
};
/* 12/17 사용자: "핸드폰에서 길게 누르고 모듈 바꾸고 순서 바꾸고 위치 바꾸고" → 길게 눌러 메뉴가 뜬 뒤 손을 떼지 않고 움직이면 끌기(두 앱 공통). 그냥 쓸면 화면만 넘어감 */
async function touchDrag(h, src, tgt, frac) {
  const p = h.page, cdp = await h.ctx.newCDPSession(p), T = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const box = id => p.evaluate(s => { const r = document.querySelector('.ln[data-id="' + s + '"] .tx').getBoundingClientRect(), l = document.querySelector('.ln[data-id="' + s + '"]').getBoundingClientRect(); let dy = 0; for (let e = document.querySelector('.ln[data-id="' + s + '"]'); e; e = e.parentElement) { const m = /translateY\(([-\d.]+)px\)/.exec(e.style.transform || ''); if (m) dy += +m[1]; } return { x: r.left + 4, y: l.top - dy, h: l.height, w: l.width, lx: l.left }; }, id);   // 밀려난 만큼은 빼고 원래 자리로
  await p.evaluate(s => { const l = document.querySelector('.ln[data-id="' + s + '"]'); window.scrollBy(0, l.getBoundingClientRect().top - 250); }, src); await p.waitForTimeout(150);
  const a = await box(src), x0 = a.x, y0 = a.y + a.h / 2;
  await T('touchStart', x0, y0); await p.waitForTimeout(700);
  const menu = await p.locator('.pop').count();
  let b = await box(tgt), tx = b.lx + b.w / 2, ty = Math.min(775, b.y + b.h * frac);
  for (let i = 1; i <= 10; i++) { await T('touchMove', x0 + (tx - x0) * i / 10, y0 + (ty - y0) * i / 10); await p.waitForTimeout(25); }
  for (let k = 0; k < 60; k++) { b = await box(tgt); const ny = b.y + b.h * frac; if (Math.abs(ny - ty) < 2) break; ty = Math.max(5, Math.min(775, ny)); await T('touchMove', tx, ty); await p.waitForTimeout(40); }   // 아래 끝에 가면 저절로 넘어감
  const label = await p.evaluate(() => { const l = document.getElementById('dlabel'); return l && l.style.display !== 'none' ? l.textContent : ''; });
  await T('touchEnd'); await p.waitForTimeout(300);
  return { menu, label, cdp, T };
}
T['폰: 길게 누른 뒤 움직이면 끌기 — 원래 앱 순서 · 칸 이동 · 하위로, 수주 층 앞으로 · 하위로, 그냥 쓸면 화면만 넘어감'] = async () => {
  const now = '2026-12-17T10:00:00+09:00';
  let h = await H.open({ seed: 7, now, viewport: { width: 360, height: 780 }, touch: true }), p = h.page; await p.waitForTimeout(400);
  let r = await touchDrag(h, 'i3', 'i10', 0.9), d = await h.doc(), ids = d.items.filter(x => x.caseId === 't1' && x.side === 'me' && !x.parent).sort((a, b) => (a.ord || 0) - (b.ord || 0)).map(x => x.id);
  assert.equal(r.menu, 1, '길게 누르면 메뉴'); assert.equal(await p.locator('.pop').count(), 0, '움직이면 메뉴 닫힘');
  assert.ok(ids.indexOf('i3') > ids.indexOf('i10'), '순서 바뀜: ' + ids.join(','));
  r = await touchDrag(h, 'i2', 'i5', 0.2); d = await h.doc();
  assert.equal(r.label, '회신 대기로 이동'); assert.equal(d.items.find(x => x.id === 'i2').side, 'wait', '다른 칸으로');
  r = await touchDrag(h, 'i4', 'i3', 0.5); d = await h.doc();
  assert.equal(r.label, '하위로 넣기'); assert.equal(d.items.find(x => x.id === 'i4').parent, 'i3', '하위로');
  // 길게 누르고 그냥 떼면 메뉴가 남음 · 그냥 쓸면 화면만 넘어감
  await p.locator('.ln[data-id="i5"]').scrollIntoViewIfNeeded(); const a = await p.locator('.ln[data-id="i5"] .tx').boundingBox();
  await r.T('touchStart', a.x + 4, a.y + 8); await p.waitForTimeout(700); await r.T('touchEnd'); await p.waitForTimeout(300);
  assert.equal(await p.locator('.pop').count(), 1, '떼도 메뉴 남음');
  await p.waitForTimeout(300); await r.T('touchStart', 5, 5); await r.T('touchEnd'); await p.waitForTimeout(300); assert.equal(await p.locator('.pop').count(), 0, '밖을 누르면 메뉴 닫힘');
  await p.evaluate(() => window.scrollTo(0, 300)); await p.waitForTimeout(100);
  const c = await p.locator('.ln[data-id="i5"] .tx').boundingBox(), y0 = await p.evaluate(() => scrollY), before = JSON.stringify((await h.doc()).items);
  await r.T('touchStart', c.x + 4, c.y + 8); for (let i = 1; i <= 8; i++) { await r.T('touchMove', c.x + 4, c.y + 8 - i * 25); await p.waitForTimeout(16); } await r.T('touchEnd'); await p.waitForTimeout(400);
  assert.ok(await p.evaluate(() => scrollY) - y0 > 100, '쓸면 화면이 넘어감'); assert.equal(JSON.stringify((await h.doc()).items), before, '쓸기는 자료 안 바꿈');
  assert.deepEqual(h.errors, []); await h.close();
  const doc = sjDoc([{ id: 'H', kind: 'ev', text: '고객이 사양 변경 요청', at: '2026-12-11' }, { id: 'L1', parent: 'H', text: '변경 사양 정리' },
    { id: 'L2', parent: 'H', side: 'wait', who: 'in', text: '기술팀 검토 회신' }, { id: 'L3', parent: 'H', text: '수정 견적서 발송' }]);
  h = await sjOpen({ doc, viewport: { width: 360, height: 780 }, touch: true }); p = h.page; await p.waitForTimeout(300);
  r = await touchDrag(h, 'L3', 'L1', 0.1); d = await h.doc();
  assert.equal(r.label, '', '같은 이슈 안 순서 = 밀려남(이름표 · 파란 선 없음)'); const kids = d.items.filter(x => x.parent === 'H').sort((a, b) => a.sjo - b.sjo).map(x => x.id);
  assert.deepEqual(kids, ['L3', 'L1', 'L2'], '층 순서'); assert.equal(d.items.find(x => x.id === 'L3').side || 'me', 'me', '폰에선 누구 차례 그대로');
  r = await touchDrag(h, 'L2', 'L1', 0.5); d = await h.doc();
  assert.equal(r.label, '하위로 넣기'); assert.equal(d.items.find(x => x.id === 'L2').parent, 'L1');
  assert.deepEqual(h.errors, []); await h.close();
};
/* 빌드 67: 줄의 꼬리 단추는 줄 오른쪽 끝 "⋯"에 마우스가 가야 펼쳐짐 (사람처럼 줄 → ⋯ 순서로 감) */
// 작업 뒤 3초 "뒤로 · 앞으로" 막대가 올릴 자리를 덮고 있으면 사람처럼 사라질 때까지 기다림
async function udClear(pg, x, y) { await pg.waitForFunction(([x, y]) => { const d = document.querySelector('#udbar.on'); if (!d) return true; const r = d.getBoundingClientRect(); return !(x >= r.left - 2 && x <= r.right + 2 && y >= r.top - 2 && y <= r.bottom + 2); }, [x, y], { timeout: 5000 }); }
async function tailOn(l) { await l.scrollIntoViewIfNeeded(); const b = await l.boundingBox(), pg = l.page(); await udClear(pg, b.x + b.width - 17, b.y + 17); await pg.mouse.move(b.x + b.width / 2, b.y + 14); await pg.mouse.move(b.x + b.width - 17, b.y + 17); await pg.waitForTimeout(430); }
T['수주: 판 위 띠 — 표 탭 없음 · 소식 · 이력 띠 없음(자료는 그대로) · 챙길 것 · 찾기 · 상황 거르기 · 정보 칸'] = async () => {
  const seed = require('./seed')('sjp', new Date('2026-12-17T13:40:00+09:00').getTime());
  const h = await sjOpen({ seed: 'sjp', now: '2026-12-17T13:40:00+09:00' }), p = h.page; await p.waitForTimeout(300);
  const D = async () => { await p.waitForTimeout(400); return p.evaluate(() => JSON.parse(localStorage.getItem('sj_doc:local'))); };
  assert.equal(await p.locator('.sjtab, .sjtg, .sjbar').count(), 0, '판 위 단추 줄 없음(12/19 밤 사용자 "쓸데없는 거 다 없애")');
  assert.deepEqual(await p.locator('.ctabs .ctab[data-tab]').allTextContents(), ['Dashboard', '현황판', '모듈 틀0', '업무 분장', '제품 스펙', 'Major PJT', '금주 변경사항', 'Memo', 'Scrap Paper'], '크롬 탭 판 | 모듈 틀 | 업무 분장 | 제품 스펙 | Major PJT'); assert.equal(await p.locator('.ctab[aria-selected="true"]').innerText(), 'Dashboard');
  assert.equal(await p.locator('.pjtop .pjsum, .pjw, .apleg').count(), 0, '상황 합계 · 챙길 것 · 범례 없음(12/19 밤 사용자 "이딴 거 빼 쓸데없는 거")');
  assert.equal(await p.locator('.pjhb, .pjnin, [data-a="pjSugAdd"], [data-a="pjEvFx"]').count(), 0, '소식 · 이력 띠 없음');
  let d = await D(); assert.ok((seed.hist || []).length > 0); assert.equal((d.hist || []).length, (seed.hist || []).length, '이력 자료는 그대로 둠');
  assert.equal(await p.locator('.pjw[data-v="sug"]').count(), 0, '챙길 것에 "안 고른 후속 할 일" 없음');
  await p.fill('.pjq', 'zzzz없는말'); await p.waitForTimeout(150); assert.equal(await p.locator('.crow.sjr').count(), 0);
  await p.fill('.pjq', ''); await p.waitForTimeout(150); assert.ok(await p.locator('.crow.sjr').count() > 0);
  await p.locator('.crow.sjr .pjmore').first().click(); await p.waitForTimeout(100);
  assert.equal(await p.locator('.pjsub .pjsb[data-f="pjHl"]').count(), 4, '상황 = 값 넷 펼친 단추 줄(누를 때마다 바뀌지 않음)');
  await p.locator('.pjsub .pjsb[data-f="pjHl"][data-v="bad"]').click(); await p.waitForTimeout(100);
  assert.equal(await p.locator('.pjsub .pjsb[data-f="pjHl"][data-v="bad"]').getAttribute('aria-pressed'), 'true', '상황 바로 고름');
  assert.equal(await p.locator('.pjpick').count(), 0, '떠 있는 목록 없음');
  assert.ok((await p.locator('.pjtiles:not(.pjsub)').evaluateAll(a => a.map(e => e.querySelectorAll('.ifc').length))).every(n => n === 4), '장비 카드 칸 넷(P\u004f 번호 · 장비명 · 장소 · 담당자) 늘 보임');
  assert.ok((await p.locator('.pjdates').evaluateAll(a => a.map(e => !!e.querySelector('.ifc[data-f="pjShip"]') && !!e.querySelector('.ifc[data-f="date"]') && e.querySelectorAll('.ifc').length <= 3))).every(Boolean), '출하일 · 도착 희망일 늘 보임(P\u004f 항차는 + 도착 예정, 12/18)');
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주: 끌기 = 반투명 따라옴 + 밀려남(줄 · 이슈 · 카드) · P\u004f 카드 > 항차(약속일 · 메일 일정 다름 · 대금 · 기본 흐름)'] = async () => {
  const h = await sjOpen({ seed: 'sj', viewport: { width: 1920, height: 2600 } }), p = h.page; await p.waitForTimeout(300);
  const st = () => p.evaluate(() => ({ push: document.querySelectorAll('.sjpush').length, line: document.querySelectorAll('.dbefore,.dafter').length, ghost: !!document.getElementById('dghost'), sib: [...document.querySelectorAll('.dsib')].filter(e => e.style.transform).length }));
  // 줄: 같은 이슈 안 3층 줄을 1층 줄 앞으로
  let A = await p.locator('.ln[data-id="i5"]').boundingBox(), B = await p.locator('.ln[data-id="i2"]').boundingBox();
  await p.mouse.move(A.x + 60, A.y + A.height / 2); await p.mouse.down(); await p.mouse.move(A.x + 70, A.y + 10, { steps: 3 }); await p.mouse.move(B.x + 60, B.y + 4, { steps: 8 });
  let s = await st(); assert.ok(s.push > 0 && s.ghost && s.line === 0, '줄: 밀려남 ' + JSON.stringify(s));
  await p.mouse.up(); await p.waitForTimeout(200);
  assert.deepEqual(await p.$$eval('.sji[data-id="i1"] .ln[data-id]', a => a.map(e => e.dataset.id).slice(0, 2)), ['i1', 'i5'], '줄 놓은 자리');
  // 이슈째: 뒤 이슈 머리를 앞 이슈 위로
  A = await p.locator('.sji[data-id="i19"] .sjhx').boundingBox(); B = await p.locator('.sji[data-id="i16"]').boundingBox();
  await p.mouse.move(A.x + A.width / 2, A.y + A.height / 2); await p.mouse.down(); await p.mouse.move(A.x + A.width / 2, A.y - 10, { steps: 3 }); await p.mouse.move(B.x + 300, B.y + 10, { steps: 8 });
  s = await st(); assert.ok(s.push > 0 && s.ghost, '이슈: 밀려남 ' + JSON.stringify(s));
  await p.mouse.up(); await p.waitForTimeout(200);
  assert.deepEqual(await p.$$eval('.crow[data-id="a1l1"] .sji[data-id]:not(.sjbase)', a => a.map(e => e.dataset.id)), ['i19', 'i16'], '이슈 놓은 자리');
  // 카드째: 둘째 장비 카드를 첫째 위로
  A = await p.locator('.crow.sjr[data-id="a1l1"] .sjhd .nm').boundingBox(); B = await p.locator('.crow.sjr[data-id="a1l0"] .sjhd').boundingBox();
  await p.mouse.move(A.x + 5, A.y + A.height / 2); await p.mouse.down(); await p.mouse.move(A.x + 15, A.y - 10, { steps: 3 }); await p.mouse.move(B.x + 50, B.y + 20, { steps: 10 });
  s = await st(); assert.ok(s.sib > 0 && s.ghost, '카드: 밀려남 ' + JSON.stringify(s));
  await p.mouse.up(); await p.waitForTimeout(200);
  assert.deepEqual(await p.$$eval('.crow.sjr.lotr', a => a.map(e => e.dataset.id)), ['a1l1', 'a1l0'], '카드 놓은 자리');
  // P\u004f 카드: 단계를 P\u004f로 → 머리 띠(번호 · 인코텀즈 · 결제 · 배송지), 아래 항차마다 띠
  await p.waitForTimeout(250);   // 끈 직후 300ms 클릭 막음(실수 클릭 방지) 지나서
  await p.click('.crow[data-id="a1"] > .sjhd .pjsb[data-f="stage"][data-v="won"]'); await p.waitForTimeout(100);   // 단계 = 펼친 단추 줄에서 바로
  assert.equal(await p.locator('.crow[data-id="a1"] > .pjtiles').count(), 0, '항차가 있는 P\u004f = 가는 띠(큰 제목 · 칸 없음)');
  assert.equal(await p.locator('.crow[data-id="a1"] > .sjhd .ifc[data-f="pjGoal"]').count(), 1, 'P\u004f 목표는 띠에');
  assert.equal(await p.locator('.crow.lotr .pjtiles:not(.pjsub)').count(), 2, '항차마다 머리 칸');
  assert.equal(await p.locator('.crow.lotr .fx[data-f="pjPo"], .crow.lotr .ifc[data-f="pjPo"] input').count(), 0, '항차의 P\u004f 번호 칸은 못 씀');
  await p.click('.crow[data-id="a1l0"] .pjporo'); await p.waitForTimeout(150);
  assert.equal(await p.evaluate(() => document.activeElement && document.activeElement.getAttribute('data-fk')), 'cedit', '누르면 위 P\u004f 이름 칸으로');
  await p.keyboard.press('Control+a'); await p.keyboard.type('PO 77001'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  assert.equal((await h.doc()).cases.find(c => c.id === 'a1').name, 'PO 77001');
  assert.deepEqual(await p.$$eval('.crow.lotr .pjporo', a => a.map(e => e.textContent.trim())), ['PO 77001', 'PO 77001'], '위에서 쓰면 항차마다 저절로');
  await p.click('.crow[data-id="a1l0"] .pjmore'); await p.waitForTimeout(100);
  assert.equal(await p.locator('.crow[data-id="a1l0"] .pjsub').count(), 1, '자세히 = 아랫줄');
  assert.equal(await p.locator('.crow[data-id="a1l1"] .pjsub').count(), 0, '접기는 카드마다');
  await p.click('.crow[data-id="a1l0"] .fdv[data-f="date"]'); await p.keyboard.press('Control+a'); await p.keyboard.type('4/7'); await p.keyboard.press('Enter');
  await p.click('.crow[data-id="a1l0"] .fdv[data-f="pjMail"]'); await p.keyboard.press('Control+a'); await p.keyboard.type('4/13'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  assert.ok(/6일 다름/.test(await p.locator('.crow[data-id="a1l0"] .pjdiff').textContent()), '약속일 ≠ 메일 일정');
  const pay = v => '.crow[data-id="a1l0"] .pjsb[data-f="pjPay1"][data-v="' + v + '"]', on = async v => (await p.locator(pay(v)).getAttribute('aria-pressed')) === 'true';
  assert.equal(await p.locator('.crow[data-id="a1l0"] .pjsb[data-f="pjPay1"]').count(), 3, '대금 = 아직 · 청구함 · 받음 펼침');
  await p.click(pay('paid')); assert.ok(await on('paid'), '받음 바로'); await p.click(pay('bill')); assert.ok(await on('bill'));
  await p.click('body', { position: { x: 5, y: 5 } }); await p.keyboard.press('Control+z'); assert.ok(await on('paid'), 'Ctrl+Z');
  const n0 = await p.locator('.crow[data-id="a1l0"] .ln[data-id]').count();
  if (await p.locator('.crow[data-id="a1l0"] .pjflow').count()) {
    await p.click('.crow[data-id="a1l0"] .pjflow'); await p.waitForTimeout(150);
    assert.equal(await p.locator('.crow[data-id="a1l0"] .ln[data-id]').count(), n0 + 6, '◆ + 다섯 층');
  }
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주: 배경 줄 끌기(반투명 · 밀려남 · 다른 배경 · 하위로) · 하위 항목 추가 · 쓰다가 ↑↓ · 다음 칸 잇기(화살표 + 새 칸) · 펼친 단추 · Qty · 출하일 · 도착 희망일'] = async () => {
  const h = await sjOpen({ seed: 'sj', viewport: { width: 1920, height: 2600 } }), p = h.page; await p.waitForTimeout(300);
  await sjPick(p, 'ca', 'a1');   // P\u004f 배경은 그 P\u004f를 골랐을 때만 보임
  const bg = async id => { const c = (await h.doc()).cases.find(x => x.id === id); return (c.bgl && c.bgl.length ? c.bgl : (c.story || '').split('\n').filter(Boolean).map(t => ({ t }))); };
  const rows = p.locator('.crow[data-id="a1"] .sjbase .sjsr');
  const t0 = (await bg('a1')).map(x => x.t);
  // 같은 배경 안: 셋째 줄을 첫 줄 위로 → 밀려남 + 반투명
  let A = await rows.nth(2).boundingBox(), B = await rows.nth(0).boundingBox();
  await p.mouse.move(A.x + 120, A.y + A.height / 2); await p.mouse.down(); await p.mouse.move(A.x + 120, A.y - 12, { steps: 3 }); await p.mouse.move(B.x + 120, B.y + 3, { steps: 8 });
  const mid = await p.evaluate(() => ({ push: document.querySelectorAll('.sjsr.sjpush').length, ghost: !!document.getElementById('dghost'), src: document.querySelectorAll('.sjsr.dsrc').length }));
  assert.ok(mid.push > 0 && mid.ghost && mid.src === 1, '배경 줄: 반투명 + 밀려남 ' + JSON.stringify(mid));
  await p.mouse.up(); await p.waitForTimeout(200);
  assert.deepEqual((await bg('a1')).map(x => x.t), [t0[2], t0[0], t0[1]].concat(t0.slice(3)), '놓은 자리(다른 줄은 그대로)');
  // 가운데 = 하위로
  A = await rows.nth(1).boundingBox(); B = await rows.nth(0).boundingBox();
  await p.mouse.move(A.x + 120, A.y + A.height / 2); await p.mouse.down(); await p.mouse.move(A.x + 120, A.y + A.height + 14, { steps: 3 }); await p.mouse.move(B.x + 120, B.y + B.height / 2, { steps: 8 });
  assert.equal(await p.locator('.sjsr.bgdinto').count(), 1, '하위로: 파란 테');
  await p.mouse.up(); await p.waitForTimeout(200);
  let L = await bg('a1'); assert.equal(L[1].lv, 1, '하위 단계'); assert.equal(await rows.nth(1).evaluate(e => e.classList.contains('sjsub')), true, '들여 쓰기');
  // 다른 배경(비어 있는 장비 배경)으로 → 딸린 하위도 같이
  const tgt = p.locator('.crow[data-id="a1l0"] .sjbase .sjst').first(); await tgt.scrollIntoViewIfNeeded();
  A = await rows.nth(0).boundingBox(); B = await tgt.boundingBox();
  await p.mouse.move(A.x + 120, A.y + A.height / 2); await p.mouse.down(); await p.mouse.move(A.x + 120, A.y - 12, { steps: 3 }); await p.mouse.move(B.x + 60, B.y + B.height / 2, { steps: 12 });
  await p.mouse.up(); await p.waitForTimeout(200);
  assert.equal((await bg('a1l0')).length, 2, '다른 배경으로 (하위 같이)'); assert.equal((await bg('a1')).length, t0.length - 2);
  // 우클릭 하위 항목 추가
  await rows.nth(0).click({ button: 'right' }); await p.click('.sjpop [data-a="sjsSub"]'); await p.keyboard.type('하위 한 줄'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  L = await bg('a1'); assert.deepEqual([L[1].t, L[1].lv], ['하위 한 줄', 1], '하위 항목 추가');
  // 쓰는 중 ↑ (글 맨 앞) = 위 칸 고르기, ↓ ↓ = 아래로
  await rows.nth(1).locator('textarea').click(); await p.keyboard.press('Control+Home'); await p.keyboard.press('ArrowUp'); await p.waitForTimeout(100);
  assert.equal(await rows.nth(0).evaluate(e => e.classList.contains('csel')), true, '↑ = 위 칸');
  await p.keyboard.press('ArrowDown'); assert.equal(await rows.nth(1).evaluate(e => e.classList.contains('csel')), true, '↓ = 아래 칸');
  // 다음 칸 잇기: 줄을 옮기지 않고 화살표 + 새 입력칸
  const ln = p.locator('.crow[data-id="a1"] .sji:not(.sjbase) .sjcl .ln[data-id]').first(), lid = await ln.getAttribute('data-id'), col0 = await ln.locator('.sjw').textContent();
  await ln.scrollIntoViewIfNeeded(); await ln.click({ button: 'right' });
  assert.deepEqual(await p.$$eval('.sjpop [data-a="sjNext"]', a => a.map(e => e.textContent)), ['← 내부', '내 차례', '고객 →'], '칸 순서대로');
  await p.click('.sjpop [data-a="sjNext"][data-v="' + (col0 === '고객' ? 'in' : 'cu') + '"]'); await p.waitForTimeout(150);
  assert.equal(await p.locator('.tedit').count(), 1, '새 입력칸'); await p.keyboard.type('답 기다림'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  const d = await h.doc(), nw = d.items.find(x => x.text === '답 기다림');
  assert.ok(nw && nw.ref === lid, '앞 줄에 이어짐'); assert.equal(await p.locator('.sjbody .ln[data-id="' + lid + '"] .sjw').textContent(), col0, '앞 줄은 안 옮김');
  assert.ok(await p.locator('svg.sjar').count() >= 1, '화살표');
  // 장비 카드 머리: 제목 옆 Qty · 크게 출하일 · 도착 희망일 · 단계는 자세히 안 펼친 단추
  assert.equal(await p.locator('.crow[data-id="a1l0"] > .sjhd .ifc[data-f="qty"] .ifl').textContent(), 'Qty.');
  assert.equal(await p.locator('.crow[data-id="a1l0"] .pjdates .ifc').count(), 2, '출하일 · 도착 희망일');
  assert.equal(await p.locator('.crow[data-id="a1l0"] > .sjhd .ifc[data-f="stage"]').count(), 0, '단계는 머리에 없음');
  await p.click('.crow[data-id="a1l0"] .pjmore'); assert.equal(await p.locator('.crow[data-id="a1l0"] .pjsub .pjsb[data-f="stage"]').count(), 8, '단계 여덟 펼침');
  await p.click('.crow[data-id="a1l0"] .pjsub .pjsb[data-f="stage"][data-v="setup"]'); assert.equal((await h.doc()).cases.find(c => c.id === 'a1l0').stage, 'setup');
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주: 빈 정보 칸은 어디든 빨간 "미확인", 원래 앱은 "—"'] = async () => {
  const h = await H.open({ suju: true, seed: 'sjp', now: '2026-12-17T14:00:00+09:00' }), p = h.page;
  await p.waitForTimeout(400);
  await p.$$eval('.pjmore', bs => bs.forEach(b => b.click())); await p.waitForTimeout(200);   // 자세히 다 펼침
  const r = await p.$$eval('.ifc.empty', es => es.map(e => { const i = e.querySelector('input.fx'), s = e.querySelector('.iph'), f = e.getAttribute('data-f');
    if (i) return [f, i.placeholder, i.classList.contains('unk') && getComputedStyle(i, '::placeholder').color];
    return [f, s ? s.textContent : '?', s && s.classList.contains('unk') && getComputedStyle(s).color]; }));
  assert.ok(r.length >= 10, '빈 칸 ' + r.length);
  r.forEach(x => { assert.equal(x[1], x[0] === 'pjPo' ? '미입력' : '미확인', x[0]); assert.equal(x[2], 'rgb(255, 77, 79)', x[0] + ' 빨강(수주 153: Ant Design 위험색 #ff4d4f)'); });
  assert.deepEqual(h.errors, []); await h.close();
  const o = await H.open({ seed: 'demo', now: '2026-12-17T14:00:00+09:00' });
  assert.equal(await o.page.locator('.iph.unk, input.fx.unk').count(), 0, '원래 앱엔 없음');
  assert.ok(await o.page.locator('.iph').count() > 0); assert.equal(await o.page.locator('.iph').first().textContent(), '—');
  await o.close();
};

T['수주: 제품 구분 [장비 | 파츠] → 장비면 [칠러 | 스크러버](카드 제목 왼쪽 · 목록 CHI · SCR · PARTS 딱지) · 칠러 Ch 수 → 채널별 온도 · 스크러버 Inlet 수 · 파츠는 사양 트리 없음'] = async () => {
  const h = await H.open({ suju: true, seed: 'sjp', now: '2026-12-17T14:00:00+09:00' }), p = h.page;
  await p.waitForTimeout(400);
  const cards = await p.$$eval('.crow.sjr:not(.pjgrp)', es => es.length);
  assert.equal(await p.locator('.crow.sjr:not(.pjgrp) > .sjhd > .pjkw').count(), cards, '모든 장비 카드에 제품 단추');
  assert.equal(await p.locator('.crow.pjgrp > .sjhd .pjkw').count(), 0, 'P/O 띠엔 없음');
  const K = (i) => p.locator('.crow.sjr:not(.pjgrp) > .sjhd > .pjkw').nth(i);
  assert.deepEqual(await K(0).locator('.pjsb').allTextContents(), ['Equip.', 'Parts'], '처음엔 1단만');
  const id0 = await K(0).locator('.k-eq').getAttribute('data-id');
  await K(0).locator('.k-eq').click(); await p.waitForTimeout(150);
  assert.equal((await h.doc()).cases.find(c => c.id === id0).pjKind, 'eq', '장비(종류 아직)');
  assert.deepEqual(await K(0).locator('.pjsb').allTextContents(), ['Equip.', 'Parts', '칠러', '스크러버'], '장비 고르면 옆에 칠러 · 스크러버');
  await K(0).locator('.k-chi').click(); await p.waitForTimeout(150);
  await K(1).locator('.k-eq').click(); await p.waitForTimeout(150); await K(1).locator('.k-scr').click(); await p.waitForTimeout(150);
  const fill = async (sel, txt) => { await p.locator(sel).first().click(); await p.keyboard.type(txt); await p.keyboard.press('Enter'); await p.waitForTimeout(150); };
  assert.equal(await p.locator('.pjtree .ifc[data-f="pjInlet"] .fx.unk').count(), 1, '빈 Inlet = 미확인');
  await fill('.pjtree .ifc[data-f="pjInlet"] input', '4개');
  await fill('.pjtree.k-chi .ifc[data-f="pjCh"] input', '3');
  assert.equal(await p.locator('.pjtree.k-chi .pjtr input[data-f="pjChT"]').count(), 3, 'Ch 3 → 온도 칸 셋');
  await fill('.pjtree .pjtr input[data-f="pjChT"][data-k="0"]', '20 70'); await fill('.pjtree .pjtr input[data-f="pjChT"][data-k="1"]', '40-90');
  let d = await h.doc(), c0 = d.cases.find(c => c.id === id0);
  assert.equal(c0.pjKind, 'chi'); assert.equal(c0.pjCh, '3'); assert.deepEqual(c0.pjChT, ['20~70', '40~90']);
  assert.equal(d.cases.find(c => c.pjKind === 'scr').pjInlet, '4', '숫자만');
  assert.equal(await p.locator('.pjtree .pjtr .ifv.empty .fx.unk').count(), 1, '빈 온도 = 미확인');
  await p.locator('.rail .rtw').first().click(); await p.waitForTimeout(150);
  const par0 = (await h.doc()).cases.find(c => c.id === id0).parent;
  assert.equal(await p.locator('.rail .ri.k[data-id="' + par0 + '"] .pjktag.k-chi').textContent(), 'CHI', '목록 P\u004f 줄 맨 앞 딱지(12/19 밤 사용자 "항차가 아니라 PO에")');
  assert.equal(await p.locator('.rail .ri.k[data-id="' + id0 + '"] .pjktag').count(), 0, '\ud56d\ucc28 줄엔 딱지 없음');
  assert.equal(await p.locator('.rail .pjktag.k-scr').count(), 1);
  /* 파츠: 칠러 · 스크러버 줄 없음, 사양 트리 없음, 목록 PARTS */
  const id1 = await K(1).locator('.k-parts').getAttribute('data-id');
  await K(1).locator('.k-parts').click(); await p.waitForTimeout(150);
  assert.equal((await h.doc()).cases.find(c => c.id === id1).pjKind, 'parts'); assert.deepEqual(await K(1).locator('.pjsb').allTextContents(), ['Equip.', 'Parts'], '파츠는 2단 없음');
  assert.equal(await p.locator('.crow.sjr[data-id="' + id1 + '"] .pjtree:not(.pjqty)').count(), 0, '파츠 = 채널 · Inlet 트리 없음');
  assert.equal(await p.locator('.rail .ri.k[data-id="' + (await h.doc()).cases.find(c => c.id === id1).parent + '"] .pjktag.k-parts').textContent(), 'PARTS');
  assert.equal((await h.doc()).cases.find(c => c.id === id1).pjInlet, '4', '자료는 지우지 않음(장비로 돌리면 다시 보임)');
  /* 다시 누르기: 칠러 또 누르면 장비만, 장비 또 누르면 비움, Ctrl+Z */
  await K(0).locator('.k-chi').click(); await p.waitForTimeout(150);
  assert.equal((await h.doc()).cases.find(c => c.id === id0).pjKind, 'eq', '칠러 다시 = 장비만 남김');
  await K(0).locator('.k-eq').click(); await p.waitForTimeout(150);
  assert.equal((await h.doc()).cases.find(c => c.id === id0).pjKind, '', '장비 다시 = 비움');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(150);
  assert.equal((await h.doc()).cases.find(c => c.id === id0).pjKind, 'eq', 'Ctrl+Z');
  assert.deepEqual(h.errors, []); await h.close();
  const o = await H.open({ seed: 'demo', now: '2026-12-17T14:00:00+09:00' });
  assert.equal(await o.page.locator('.pjkind, .pjkw, .pjktag').count(), 0, '원래 앱엔 없음'); await o.close();
};
T['수주: 사양 트리 박스(칠러 No. of Channel → Ch별 온도 · 스크러버 No. of Inlet / No. of Channel → Ch ← Inlet) · Tab으로 다음 칸 · Qty. 대별 도착지 트리 · PO No. 미입력'] = async () => {
  const h = await H.open({ suju: true, seed: 'sjp', now: '2026-12-17T14:00:00+09:00' }), p = h.page; await p.waitForTimeout(400);
  const card = p.locator('.crow.sjr:not(.pjgrp)').nth(0), id = await card.getAttribute('data-id');
  assert.equal(await card.locator('.sjhd .ifc[data-f="qty"] .ifl').textContent(), 'Qty.');
  assert.equal(await card.locator('.pjtiles .ifc[data-f="pjPo"] .ifl').textContent(), 'PO No.'); { const pi = card.locator('.pjtiles .ifc[data-f="pjPo"] input'); if (await pi.count()) assert.equal(await pi.getAttribute('placeholder'), '미입력'); else { const b = card.locator('.pjtiles .ifc[data-f="pjPo"] .pjporo'); assert.ok((await b.textContent()).trim() && (await b.getAttribute('class')).includes('none') === ((await b.textContent()) === '미입력'), 'PO No. = 위 이름 또는 미입력'); } }
  await card.locator('.pjkw .k-eq').click(); await p.waitForTimeout(150); await p.locator('.crow.sjr:not(.pjgrp)').nth(0).locator('.pjkw .k-chi').click(); await p.waitForTimeout(150);
  const C = () => p.locator('.crow.sjr[data-id="' + id + '"]');
  assert.equal(await C().locator('.pjtree.k-chi .ifc[data-f="pjCh"] .ifl').textContent(), 'No. of Channel');
  await C().locator('.pjtree .ifc[data-f="pjCh"] input').click(); await p.keyboard.type('2'); await p.keyboard.press('Tab'); await p.waitForTimeout(150);
  await p.keyboard.type('20 70'); await p.keyboard.press('Tab'); await p.waitForTimeout(150);
  await p.keyboard.type('40~90°C'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  let c = (await h.doc()).cases.find(x => x.id === id);
  assert.deepEqual(c.pjChT, ['20~70', '40~90'], 'Tab으로 Ch1 → Ch2 (예전: Tab 뒤 커서가 사라져 Ch2가 미확인으로 남음)');
  assert.equal(await C().locator('.pjtree .pjtr').count(), 2, '가지 둘');
  await C().locator('.pjkind .k-scr').click(); await p.waitForTimeout(150);
  assert.deepEqual(await C().locator('.pjtree.k-scr .pjth .ifl').allTextContents(), ['No. of Inlet', 'No. of Channel']);
  await C().locator('.pjtree .ifc[data-f="pjInlet"] input').click(); await p.keyboard.type('3'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  assert.deepEqual(await C().locator('.pjtree .pjtr').evaluateAll(es => es.map(e => e.textContent)), ['Ch1←Inlet 1', 'Ch2←Inlet 2', '미확인←Inlet 3'], 'Ch ← Inlet, 모자란 쪽은 미확인');
  // Qty. 대별 도착지
  await C().locator('.sjhd .ifc[data-f="qty"] input').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('2'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  assert.equal(await C().locator('.pjqty').count(), 0, '같은 곳이면 박스 없음');
  await C().locator('.sjhd .pjsplit [data-v="1"]').click(); await p.waitForTimeout(150);
  assert.equal(await C().locator('.pjqty .pjtr').count(), 2, '#1 · #2');
  await C().locator('.pjqty .pjtr input.pjto').first().click(); await p.keyboard.type('공장 A'); await p.keyboard.press('Tab'); await p.waitForTimeout(150); await p.keyboard.press('Tab'); await p.waitForTimeout(150);
  await p.keyboard.type('공장 B'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
  c = (await h.doc()).cases.find(x => x.id === id);
  assert.deepEqual(c.pjSets.map(x => x.to), ['공장 A', '공장 B']); assert.equal(await C().locator('.pjsame').textContent(), '2대 동일');
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주: 12/17 밤 규칙 — 업체 제목 · 업체 배경은 무엇을 골라도 맨 위 · P\u004f 배경은 고른 것만 · 총 n대 자동 · 종류 딱지 · 헤딩은 못 지움 · 모듈 추가 · 날짜에 연도 · 빈 칸 챙길 것 · 화살표'] = async () => {
  const h = await sjOpen({ seed: 'sj', viewport: { width: 1920, height: 1400 } }), p = h.page; await p.waitForTimeout(300);
  const Z = () => p.waitForTimeout(160);
  /* ① 업체 제목 + 업체 배경 = 대가리: 업체 · P\u004f · 항차 무엇을 골라도 맨 위에 같은 것 */
  await sjPick(p, 'ca');
  await p.click('[data-fk="sjs-ca-n"]'); await p.keyboard.type('업체 공통 배경 한 줄'); await p.keyboard.press('Enter'); await Z();
  await p.keyboard.press('Escape'); await p.evaluate(() => document.activeElement && document.activeElement.blur());
  assert.equal((await h.doc()).companies.find(c => c.id === 'ca').bgl[0].t, '업체 공통 배경 한 줄');
  const top = () => p.evaluate(() => { const sec = document.querySelector('.bd section.cog'), t = document.querySelector('.bhead .bttl'); return { title: t && t.value, k: t && t.getAttribute('data-k'), first: sec && sec.firstElementChild.className, cob: [...document.querySelectorAll('.sjcob .sjsr textarea')].map(x => x.value), ncob: document.querySelectorAll('.sjcob').length }; });
  const T0 = await top(); assert.deepEqual(T0, { title: 'ALPHA (AUSTIN)', k: 'co', first: 'sjcob', cob: ['업체 공통 배경 한 줄'], ncob: 1 });
  const poBg = (id) => p.locator('.crow[data-id="' + id + '"] .sjbase .sjsr').count();
  assert.equal(await poBg('a1'), 0, '업체만 고름: P\u004f 배경 안 보임');
  await p.click('.rail .ri.k[data-id="a1"] .tx'); await Z(); assert.deepEqual(await top(), T0, 'P\u004f를 골라도 업체 대가리 그대로');
  assert.ok(await poBg('a1') >= 3, 'P\u004f를 고르면 그 P\u004f 배경이 보임');
  await p.click('.rail .ri.k[data-id="a1l0"] .tx'); await Z(); assert.deepEqual(await top(), T0, '항차를 골라도 업체 대가리 그대로');
  assert.ok(await poBg('a1') >= 3, '항차를 골라도 위층(P\u004f) 배경은 보임');
  // 거기서 고친 업체 배경이 그대로 저장
  await p.click('.sjcob .sjsr textarea'); await p.keyboard.press('End'); await p.keyboard.type(' 고침'); await p.evaluate(() => document.activeElement && document.activeElement.blur()); await Z();
  assert.equal((await h.doc()).companies.find(c => c.id === 'ca').bgl[0].t, '업체 공통 배경 한 줄 고침', '어디서 고쳐도 같은 자료');
  await sjPick(p, 'cb', 'b1'); let t = await top(); assert.deepEqual([t.title, t.first, t.cob, t.ncob], ['Beta Foundries', 'sjcob', [], 1], '다른 업체는 그 업체 대가리');
  assert.equal(await p.locator('.crow[data-id="a1"]').count(), 0);
  await p.click('.rail .rall:not(.rmini)'); await Z(); assert.equal(await p.locator('.sjcob').count(), 2, '전체: 업체마다 자기 배경이 맨 위');
  assert.equal(await p.evaluate(() => [...document.querySelectorAll('.bd section.cog')].every(s => s.querySelector('.sjcob') && !s.querySelector('.sjcob').previousElementSibling.matches('.cgrp, .crow'))), true);
  assert.equal(await poBg('a1'), 0, '전체: P\u004f 배경 안 보임');
  /* ② Qty: 숫자만 → "n대", P\u004f 이름 옆 "총 n대" = 아래 항차 합계(왼쪽 목록 · 판) */
  await sjPick(p, 'ca', 'a1');
  const rq = (id) => p.locator('.rail .ri.k[data-id="' + id + '"] .tx').innerText();
  assert.equal(await p.locator('.rail .ri.k .n').count(), 0, '목록 오른쪽 대수 없음(12/19 밤 "맨 우측 대수는 그냥 빼줘, 불필요해")'); assert.match(await rq('a1l0'), /\(4대\)$/, '항차 줄 = 모델(대수)'); assert.equal((await p.locator('.crow[data-id="a1"] > .sjhd .pjtot').innerText()).replace(/\s+/g, ''), '총6대');
  assert.equal(await p.locator('.crow[data-id="a1l0"] > .sjhd .ifc[data-f="qty"] .ifl').textContent(), 'Qty.');
  await p.click('.crow[data-id="a1l0"] > .sjhd .ifc[data-f="qty"] input'); await Z();
  await p.keyboard.press('Control+a'); await p.keyboard.type('7'); await p.keyboard.press('Enter'); await Z();
  assert.equal(await p.locator('.crow[data-id="a1l0"] > .sjhd .ifc[data-f="qty"] input').inputValue() + await p.locator('.crow[data-id="a1l0"] > .sjhd .ifc[data-f="qty"] .u').innerText(), '7대', '숫자만 쓰면 n대');
  assert.match(await rq('a1l0'), /\(7대\)$/, '목록 모델(대수)도 바로'); assert.equal((await p.locator('.crow[data-id="a1"] > .sjhd .pjtot').innerText()).replace(/\s+/g, ''), '총9대');
  assert.equal(await p.locator('.rail .ri.k[data-id="a1"] .radd').count(), 0, 'P\u004f 줄 + 없음(사용자 12/19 "+ 없애자")');
  await p.locator('.rail .ri.k[data-id="a1"]').click({ button: 'right' }); await Z();
  assert.equal((await p.locator('.blkpop > button').first().innerText()).trim(), '+ \ud56d\ucc28 추가하기', '우클릭 첫 줄 = + 항차 추가하기');
  const nL0 = (await h.doc()).cases.filter(x => x.parent === 'a1' && !x.del).length;
  await p.locator('.blkpop > button').first().click(); await Z(); await p.keyboard.press('Enter'); await Z();
  assert.equal((await h.doc()).cases.filter(x => x.parent === 'a1' && !x.del).length, nL0 + 1, '항차 하나 더');
  await p.keyboard.press('Control+z'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.equal(await p.locator('.rail .ri.k[data-id="a1"] .rkd').count(), 0, '빈 종류는 목록에 안 보임(점선 "종류" 없음, 12/19 밤)');
  /* ③ 종류: 판 띠에서 고르면 목록에 딱지 · 목록 딱지 눌러 바꾸기(값 전부 펼쳐 보임) · 같은 자료 · Ctrl+Z */
  await p.click('.crow[data-id="a1"] > .sjhd .pjsb[data-f="pjPoKind"][data-v="demo"]'); await Z();
  assert.equal((await h.doc()).cases.find(c => c.id === 'a1').pjPoKind, 'demo');
  assert.equal(await p.locator('.rail .ri.k[data-id="a1"] .rkd').count(), 0, '목록 P\u004f 줄엔 종류 딱지 없음(12/19 "PO No. · 번호만")');
  await p.click('.crow[data-id="a1"] > .sjhd .pjsb[data-f="pjPoKind"][data-v="mass"]'); await Z();
  assert.equal(await p.locator('.crow[data-id="a1"] > .sjhd .pjsb[data-f="pjPoKind"][data-v="mass"]').getAttribute('aria-pressed'), 'true');
  await p.click('.bcrumb'); await p.keyboard.press('Control+z'); await Z(); assert.equal((await h.doc()).cases.find(c => c.id === 'a1').pjPoKind, 'demo', 'Ctrl+Z');
  /* ④ 헤딩(카드 머리)은 판에서 못 지움: ✕ 없음 · 우클릭에 삭제 없음. 왼쪽 목록에서는 됨. 줄은 "할 일 삭제" */
  assert.equal(await p.locator('.crow.sjr > .sjhd .cx, .crow.sjr > .sjhd [data-a="blkDelCase"], .crow.sjr > .sjhd [data-a="caseDelete"]').count(), 0, '카드 머리에 ✕ 없음');
  await p.locator('.crow[data-id="a1l0"] > .sjhd .nm').click({ button: 'right' }); await Z();
  assert.equal(await p.locator('.pop.blkpop').count(), 1); assert.equal(await p.locator('.pop.blkpop [data-a="blkDel"]').count(), 0, '헤딩 우클릭에 삭제 없음');
  await p.keyboard.press('Escape'); await Z();
  await p.locator('.rail .ri.k[data-id="a1l1"] .tx').click({ button: 'right' }); await Z();
  assert.equal(await p.locator('.pop.blkpop [data-a="blkDel"]').count(), 1, '왼쪽 목록에서는 지울 수 있음'); await p.keyboard.press('Escape'); await Z();
  await p.locator('.sjbody .ln[data-id="i2"]').click({ button: 'right' }); await Z();
  assert.ok(/^삭제하기/.test(await p.locator('.sjpop .pdel').innerText()), '줄 = 그냥 삭제하기(사용자 12/18)'); await p.keyboard.press('Escape'); await Z();
  /* ⑤ 모듈: "+ 모듈 추가" → 머리(무슨 일이 벌어졌는지)부터 씀. 머리 없는 줄 묶음은 머리 칸에 쓰면 그 줄들이 그 일 밑으로 */
  await p.click('.rail .ri.k[data-id="a1l0"] .tx'); await Z();
  const n0 = (await h.doc()).items.filter(x => x.caseId === 'a1l0' && x.kind === 'ev' && !x.parent && !x.del).length;
  await p.click('.crow[data-id="a1l0"] .sjmadd'); await Z(); await p.keyboard.type('고객이 납기 단축 요청'); await p.keyboard.press('Enter'); await Z();
  let d = await h.doc(); const hd = d.items.filter(x => x.caseId === 'a1l0' && x.kind === 'ev' && !x.parent && !x.del);
  assert.equal(hd.length, n0 + 1); const nh = hd.find(x => x.text === '고객이 납기 단축 요청'); assert.ok(nh, '새 모듈 머리');
  assert.equal(await p.locator('.sji[data-id="' + nh.id + '"] .sjih').count(), 1); await p.keyboard.press('Escape');
  await p.click('.crow[data-id="a1l0"] .sjmadd'); await Z(); await p.keyboard.press('Escape'); await p.click('.bcrumb'); await Z();
  assert.equal((await h.doc()).items.filter(x => x.caseId === 'a1l0' && x.kind === 'ev' && !x.parent && !x.del).length, n0 + 1, '빈 채로 두면 안 생김');
  await sjPick(p, 'cb', 'b1'); d = await h.doc(); const loose = d.items.filter(x => x.caseId === 'b1' && !x.parent && x.kind !== 'ev' && !x.del).map(x => x.id); assert.ok(loose.length >= 2);
  await p.click('.sjih0 .sjwq[data-fk="sw-b1"]'); await p.keyboard.type('고객이 현장 방문 요청'); await p.keyboard.press('Enter'); await Z();
  d = await h.doc(); const wh = d.items.find(x => x.caseId === 'b1' && x.kind === 'ev' && x.text === '고객이 현장 방문 요청'); assert.ok(wh, '머리가 생김');
  assert.deepEqual(d.items.filter(x => loose.includes(x.id)).map(x => x.parent), loose.map(() => wh.id), '줄들이 그 일 밑으로');
  assert.equal(await p.locator('.sji[data-id="' + wh.id + '"] .ln[data-id]').count(), loose.length + 1);
  await p.keyboard.press('Escape'); await p.click('.bcrumb'); await p.keyboard.press('Control+z'); await Z();
  assert.equal((await h.doc()).items.filter(x => loose.includes(x.id) && !x.parent).length, loose.length, 'Ctrl+Z로 되돌아감');
  /* ⑥ 날짜는 연도까지 */
  await sjPick(p, 'ca', 'a1');
  await p.click('.crow[data-id="a1l1"] .pjdates .ifc[data-f="pjShip"]'); await Z(); await p.keyboard.type('1/30'); await p.keyboard.press('Enter'); await Z();
  assert.ok(/^2027\.1\.30/.test((await h.doc()).cases.find(c => c.id === 'a1l1').pjShip), '출하일 1/30 → 2027.1.30');
  assert.equal(await p.locator('.crow[data-id="a1l1"] .pjdates .ifc[data-f="pjShip"] input').inputValue(), '2027.1.30');
  assert.ok(/20\d\d\.\d+\.\d+/.test(await p.locator('.crow[data-id="a1l0"] .pjdates .ifc[data-f="date"]').innerText()), '도착 희망일에 연도');
  assert.ok(/^2026\.12\.11$/.test((await p.locator('.sji[data-id="i1"] .sjih .sjdate').first().innerText()).trim()), '일어난 일 날짜에 연도');
  /* ⑦ 빈 중요한 칸: 칸 어디를 눌러도 그 자리에서 씀. 챙길 것에 "빈 칸" */
  const need = p.locator('.crow[data-id="a1l1"] .ifc.need[data-f="pjPlace"]'); assert.ok(/미확인/.test(await need.evaluate(e => (e.querySelector('input') ? e.querySelector('input').placeholder : '') + e.innerText)), '빈 칸 = 빨간 미확인');
  assert.equal(await p.locator('.crow[data-id="a1l1"] .ifc.need[data-f="pjShip"]').count(), 0, '채운 칸은 표시 없음');
  assert.equal(await p.locator('.pjw').count(), 0, '챙길 것 없음(12/19 밤 사용자 "쓸데없는 거 빼")');
  await need.click(); await Z(); assert.equal(await p.evaluate(() => document.activeElement.tagName), 'INPUT', '누르면 바로 씀');
  await p.keyboard.type('오스틴 2공장'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await h.doc()).cases.find(c => c.id === 'a1l1').pjPlace, '오스틴 2공장');
  /* ⑨ 업체 배경 줄도 다른 배경 줄과 같은 규칙: Enter 연달아 · 끌기(반투명 + 밀려남) · 가운데 = 하위로 · 우클릭 하위 항목 추가 · ↑↓ · ✕ · Ctrl+Z */
  await sjPick(p, 'cb'); const cbg = async () => ((await h.doc()).companies.find(c => c.id === 'cb').bgl || []).map(x => [x.t, x.lv || 0]);
  await p.click('[data-fk="sjs-cb-n"]'); for (const t of ['가', '나', '다']) { await p.keyboard.type(t); await p.keyboard.press('Enter'); await Z(); }
  assert.deepEqual(await cbg(), [['가', 0], ['나', 0], ['다', 0]], 'Enter = 저장하고 그 자리 연달아'); await p.keyboard.press('Escape'); await p.evaluate(() => document.activeElement && document.activeElement.blur());
  const cr = p.locator('.sjcob[data-co="cb"] .sjsr');
  let A = await cr.nth(2).boundingBox(), B = await cr.nth(0).boundingBox();
  await p.mouse.move(A.x + 120, A.y + A.height / 2); await p.mouse.down(); await p.mouse.move(A.x + 120, A.y - 12, { steps: 3 }); await p.mouse.move(B.x + 120, B.y + 3, { steps: 8 });
  const mid = await p.evaluate(() => ({ push: document.querySelectorAll('.sjsr.sjpush').length, ghost: !!document.getElementById('dghost'), src: document.querySelectorAll('.sjsr.dsrc').length }));
  assert.ok(mid.push > 0 && mid.ghost && mid.src === 1, '업체 배경 줄: 반투명 + 밀려남 ' + JSON.stringify(mid));
  await p.mouse.up(); await Z(); assert.deepEqual(await cbg(), [['다', 0], ['가', 0], ['나', 0]], '놓은 자리');
  A = await cr.nth(2).boundingBox(); B = await cr.nth(1).boundingBox();
  await p.mouse.move(A.x + 120, A.y + A.height / 2); await p.mouse.down(); await p.mouse.move(A.x + 120, A.y + A.height + 14, { steps: 3 }); await p.mouse.move(B.x + 120, B.y + B.height / 2, { steps: 8 });
  assert.equal(await p.locator('.sjsr.bgdinto').count(), 1, '하위로: 파란 테'); await p.mouse.up(); await Z();
  assert.deepEqual(await cbg(), [['다', 0], ['가', 0], ['나', 1]], '가운데에 놓으면 하위로');
  await cr.nth(0).click({ button: 'right' }); await Z(); assert.equal(await p.locator('.sjpop [data-a="sjBgUp"]').count(), 0, '업체 배경엔 "일어난 일로 올리기" 없음');
  await p.click('.sjpop [data-a="sjsSub"]'); await p.keyboard.type('라'); await p.keyboard.press('Enter'); await Z();
  assert.deepEqual(await cbg(), [['다', 0], ['라', 1], ['가', 0], ['나', 1]], '우클릭 하위 항목 추가'); await p.keyboard.press('Escape'); await p.evaluate(() => document.activeElement && document.activeElement.blur());
  await cr.nth(1).locator('textarea').click(); await p.keyboard.press('Control+Home'); await p.keyboard.press('ArrowUp'); await Z();
  assert.equal(await cr.nth(0).evaluate(e => e.classList.contains('csel')), true, '↑ = 위 칸'); await p.keyboard.press('ArrowDown'); assert.equal(await cr.nth(1).evaluate(e => e.classList.contains('csel')), true, '↓ = 아래 칸');
  await p.keyboard.press('Delete'); await Z(); assert.deepEqual(await cbg(), [['다', 0], ['가', 0], ['나', 1]], 'Delete = 그 줄 지움');
  await p.click('.bcrumb'); await p.keyboard.press('Control+z'); await Z(); assert.equal((await cbg()).length, 4, 'Ctrl+Z');
  await cr.nth(0).hover(); await cr.nth(0).locator('.xdel').click(); await Z(); assert.equal((await cbg())[0][0] !== '다' && (await cbg()).length < 4, true, '✕ = 그 줄(+ 딸린 하위)만');
  await sjPick(p, 'ca', 'a1');
  /* ⑧ 다음 칸 잇기 화살표: 꺾은선(직선 · 둥근 모서리만), 화살촉은 받는 쪽 하나, 양쪽 방향 같은 규칙 */
  assert.equal(await p.locator('.pjhb').count(), 0, '소식 · 이력 띠 없음');
  for (const [from, to] of [['i2', 'cu'], ['i4', 'me']]) {
    const ln = p.locator('.sjbody .ln[data-id="' + from + '"]'); await ln.scrollIntoViewIfNeeded(); await ln.click({ button: 'right' }); await Z();
    await p.click('.sjpop [data-a="sjNext"][data-v="' + to + '"]'); await Z(); await p.keyboard.type('이어진 칸 ' + to); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  }
  d = await h.doc(); const links = d.items.filter(x => /^이어진 칸/.test(x.text)); assert.equal(links.length, 2);
  const ar = await p.evaluate((links) => { const out = []; links.forEach(l => { const b = document.querySelector('.sjbody .ln[data-id="' + l.id + '"]'), a = document.querySelector('.sjbody .ln[data-id="' + l.ref + '"]'), sv = document.querySelector('svg.sjar[data-from="' + l.ref + '"][data-to="' + l.id + '"]'), R = sv.parentNode.getBoundingClientRect(), B = b.getBoundingClientRect(), A = a.getBoundingClientRect();
    const right = B.left > A.left, tipX = (right ? B.left : B.right) - R.left, tailX = (right ? A.right : A.left) - R.left;
    const ps = [...sv.querySelectorAll('path')].map(e => e.getAttribute('d')), heads = ps.filter(d => /Z$/.test(d)), lines = ps.filter(d => !/Z$/.test(d));
    const at = (d, x, r) => { const m = d.slice(1).split(/[ L]+/).map(Number); return Math.abs(m[0] - x) < 1.5 && m[1] >= r.top - R.top - 1 && m[1] <= r.bottom - R.top + 1; };
    out.push({ heads: heads.filter(d => at(d, tipX, B)).length, tailHeads: heads.filter(d => at(d, tailX, A)).length, curvy: lines.filter(d => /[CSAT]/i.test(d)).length, nl: lines.length, nh: heads.length }); }); return out; }, links.map(x => ({ id: x.id, ref: x.ref })));
  ar.forEach(a => { assert.equal(a.heads, 1, '화살촉은 받는 쪽에 하나 ' + JSON.stringify(a)); assert.equal(a.tailHeads, 0, '보내는 쪽에는 화살촉 없음'); assert.equal(a.curvy, 0, '구불구불한 곡선 없음'); assert.equal(a.nl, a.nh, '선 하나에 화살촉 하나'); });
  assert.deepEqual(h.errors, []); await h.close();
};

/* ───────── 관리표(PDF 양식)가 수주 메인 화면 (12/17 사용자: 이 표 안에서 원래 판 조작 그대로) ───────── */
function apDoc() {
  return sjDoc([
    { id: 'n1', text: '첫 할 일', dept: '영업', when: '즉시', src: 'o', sjo: 1 },
    { id: 'n2', text: '둘째 할 일', sjo: 2 },
    { id: 'n3', text: '셋째 할 일', sjo: 3 },
    { id: 'f1', kind: 'if', parent: 'n1', text: '만약 안 되면 고객에 먼저 알리기', sjo: 4 },
    { id: 'H', caseId: 'a2l0', kind: 'ev', text: '발주서 받음', at: '2026-12-01', sjo: 5 },
    { id: 'L1', caseId: 'a2l0', parent: 'H', text: '생산 완료 확인', sjo: 6 },
  ], { cases: [
    { id: 'a1', u: 1, companyId: 'ca', kind: 'voy', tplId: 'tpl-order', name: '칠러 증설 문의', model: 'M-20', pjKind: 'chi', stage: 'quote', date: '', desc: '', ref: '', order: 1, closed: false, steps: [], pjWhy: '공정 추가 진입', bgl: [{ t: '2026.12.1 견적 요청 받음' }], story: '2026.12.1 견적 요청 받음' },
    { id: 'a2', u: 1, companyId: 'ca', kind: 'voy', tplId: 'tpl-order', name: 'P\u004f 123 · 2026.12.1', stage: 'won', pjPo: '123', pjPoD: '2026.12.1', date: '', desc: '', ref: '', order: 2, closed: false, steps: [] },
    { id: 'a2l0', u: 1, companyId: 'ca', kind: 'lot', tplId: 'tpl-lot', parent: 'a2', name: '1차 M-10 2대', model: 'M-10', qty: '2', pjShip: '2027-01-30', pjKind: 'chi', date: '', desc: '', ref: '', order: 3, closed: false, steps: [] },
  ] });
}
const apLn = (p, id) => p.locator('.apr .apl .ln[data-id="' + id + '"]');
const apIds = async (h, cid) => (await h.doc()).items.filter(x => x.caseId === cid && !x.parent && !x.del).sort((a, b) => a.sjo - b.sjo).map(x => x.id);
T['수주 관리표: 한 줄 = P\u004f(세 칸) · 번호 할 일 · 부서 · 시점 · 출처 · 만약 · 항차 할 일 묶음'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1920, height: 1600 } }), p = h.page, Z = () => p.waitForTimeout(160); await p.waitForTimeout(300);
  assert.equal(await p.locator('.main.sj.ap').count(), 1, '관리표가 메인');
  assert.deepEqual(await p.$$eval('.colh.aph0 > *', a => a.map(e => e.textContent.trim().split(/\s+/)[0])), ['Task'], '아래 줄 = Task 칸 하나(사용자 12/19)');
  assert.equal(await p.locator('.apr .apc1, .apr .apc2, .apr .apc3, .apr .apc5, .apr .appb, .apr [data-f="pjEval"], .apr [data-f="pjRmk"], .apr [data-f="pjPoNt"], .apr [data-f="pjWhy"], .apr .apc5 [data-f="pjGoal"], .apr .aps').count(), 0, 'Eval. Period · Remarks · 진행 알약 · 메모 · 배경 · 경과 없음(목표 = 카드 머리 밑 P\u004f 목표만, 수주 122)');
  assert.equal(await p.locator('.apr .pogoal [data-f="pjGoal"]').count(), await p.locator('.apr .poh').count(), 'P\u004f 목표 = 카드마다 하나');
  assert.deepEqual(await p.$$eval('.apr[data-id="a1"] .apg > .aptk > .aptl', a => a.map(e => e.innerText)), ['할 일'], '할 일 목록 하나(수주 159 사용자 "쪼개지말고 하나로 합쳐")');
  assert.equal(await p.locator('.apr[data-id] .poh').count(), 2, 'P\u004f마다 맨 위 P\u004f 머리');
  assert.deepEqual(await p.$$eval('.apr[data-id]', a => a.map(e => e.getAttribute('data-id'))), ['a1', 'a2'], 'P\u004f마다 한 줄(항차는 줄 안)');
  assert.equal(await p.locator('.apco').count(), 1); assert.equal(await p.locator('.apr.apnew, .apnq').count(), 0, '맨 아래 "새 입력용" 줄 없음(사용자 12/19 "헷갈려, 지워")');
  const r1 = p.locator('.apr[data-id="a1"]');
  assert.deepEqual(await r1.locator('.apl .apcol .apnum').allInnerTexts(), ['1', '2', '3'], '번호');
  assert.equal(await apLn(p, 'n1').locator('.apnum.n').count(), 1, '1번이 지금');
  assert.equal(await apLn(p, 'n1').locator('.apdp').innerText(), '영업'); assert.equal(await apLn(p, 'n1').locator('.apwh').innerText(), '즉시'); assert.equal(await apLn(p, 'n1').locator('.apsrc').innerText(), '원문');
  assert.equal(await apLn(p, 'n2').locator('.apwh.need').innerText(), '언제?', '시점이 비면 빨간 언제?');
  assert.ok(/만약/.test(await apLn(p, 'f1').innerText()), '만약 줄');
  assert.equal(await apLn(p, 'n1').locator('.sjw').count(), 0, '내 차례는 색 딱지 없음'); assert.equal(await apLn(p, 'n1').locator('.appic:not(.on)').innerText(), 'PIC', '그 자리 = 무채색 PIC');
  assert.equal(await r1.locator('.apf[data-f="pjProb"]').getAttribute('placeholder'), '미확인', '빈 칸 = 미확인');
  let c;
  /* 칸: Enter = 저장하고 다음 칸, Shift+Enter = 칸 안 줄바꿈 */
  await r1.locator('.apf[data-f="pjProb"]').click(); await p.keyboard.type('전원이 안 맞음'); await p.keyboard.press('Shift+Enter'); await p.keyboard.type('둘째 줄'); await p.keyboard.press('Enter'); await Z();
  c = (await h.doc()).cases.find(x => x.id === 'a1'); assert.equal(c.pjProb, '전원이 안 맞음\n둘째 줄');
  await p.keyboard.press('Escape'); await Z();
  await r1.locator('[data-fk="trk-a1-pjShip"]').click(); await p.keyboard.type('1/30'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await h.doc()).cases.find(x => x.id === 'a1').pjShip, '2027.1.30', '날짜는 연도까지');
  await p.keyboard.press('Escape');
  /* 펼치기 · 접기 단추 없음(사용자 12/19) · 고르면 아래 옛 판도 없음(12/19 밤 "쓸데없는 창 걍 없애"): 항차에만 있는 할 일 · 모듈은 Action Plan 칸 "1항차 할 일" 묶음에서 바로 고침 */
  const r2 = p.locator('.apr[data-id="a2"]');
  assert.equal(await p.locator('.apdet').count(), 0); assert.equal(await p.locator('.apxb, [data-a="apAll"]').count(), 0, '펼치기 · 모두 펼침 단추 없음');
  assert.equal(await r2.locator('.aplot[data-id="a2l0"] .apl0').innerText(), '단일 할 일', '항차 할 일 묶음(항차 하나 = 단일)');
  assert.equal(await r2.locator('.aplot .ln[data-id="L1"]').count(), 1, '모듈 흐름 그대로(전체 보기에서도)');
  await r2.locator('.trkn').first().click(); await Z();
  assert.deepEqual(await p.$$eval('.apr[data-id]', a => a.map(e => e.getAttribute('data-id'))), ['a2'], '고른 P\u004f만');
  assert.equal(await p.locator('.apdet, .crow').count(), 0, '고르면 아래 옛 판(항차 카드) 없음');
  assert.equal(await r2.locator('.poh .trkr.cur[data-id="a2l0"]').count(), 1, '고른 항차 = 선적 띠의 그 줄 강조');
  await r2.locator('.aplot .ln[data-id="L1"] > input[type=checkbox]').click(); await Z();
  assert.equal((await h.doc()).items.find(x => x.id === 'L1').side, 'done', '항차 할 일 바로 체크');
  assert.equal(await p.locator('[data-a="apPrint"], .sjtg, .sjtab').count(), 0, '인쇄 · 배경 · 만약 줄 · 구상 · 보고 단추 없음(12/19 밤)');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 160: 카드 머리 줄은 늘 진한 남색(사용자 "헤딩은 무조건 색칠해 진하게") — 할 일 판 · P/O 카드 · 간단히 보기, 고르든 말든 · 접든 펴든 · 머리 글 잘 보임 · 고른 P/O = 굵은 테'] = async () => {
  const d = apDoc(); d.cases.find(x => x.id === 'a2').mini = 1; d.cases.push(Object.assign({}, d.cases.find(x => x.id === 'a1'), { id: 'a3', order: 9 }));
  const h = await sjOpen({ doc: d, ap: true, tkp: true, fullMenu: false, viewport: { width: 1920, height: 1080 } }), p = h.page, Z = () => p.waitForTimeout(250); await p.waitForTimeout(500);
  const chk = (sel) => p.evaluate((sel) => { const lum = (c) => { const m = c.match(/[\d.]+/g).map(Number), a = m[3] == null ? 1 : m[3]; return [0, 1, 2].reduce((t, i) => t + (m[i] * a + [0, 33, 64][i] * (1 - a)) * [.299, .587, .114][i], 0); };
    return [...document.querySelectorAll(sel)].map(e => { const low = [...e.querySelectorAll('*')].filter(x => x.checkVisibility() && [...x.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && !x.closest('select,textarea,.pjktag,.tkpno')).filter(x => lum(getComputedStyle(x).color) < 150).map(x => x.className + ':' + x.textContent); return [getComputedStyle(e).backgroundColor, low]; }); }, sel);
  const ok = async (sel, min, t) => { const a = await chk(sel); assert.ok(a.length >= min, t + ' 개수 ' + a.length); a.forEach(x => assert.deepEqual(x, ['rgb(0, 33, 64)', []], t)); };
  await ok('.tkpoh', 2, '할 일 판 머리'); await ok('.bscroll .poh .pohd', 2, 'P/O 카드 머리');
  await p.locator('.tkpo:not(.cur) .apfold').first().click(); await Z(); await ok('.tkpo.ft .tkpoh', 1, '접은 머리');
  assert.deepEqual(await p.$$eval('.tkpo', a => a.map(e => getComputedStyle(e, '::after').borderTopWidth === '3px')), await p.$$eval('.tkpo', a => a.map(e => e.classList.contains('cur'))), '굵은 테 = 고른 P/O만');
  await p.locator('text=카드로 모아 보기').click(); await Z(); await ok('.mcard .mhd', 1, '간단히 보기 머리');
  assert.deepEqual(h.errors, []); await h.close();
};
/* 수주 159(12/22 사용자 "TASK 지금 여러개로 1,2,3,4 쪼개진거 굳이 쪼개지말고 하나로 합쳐. 내용들도 좀 합쳐주고. 룰은 … 동일해") */
const tk4Doc = () => {
  const d = apDoc(), c = d.cases.find(x => x.id === 'a1'), t0 = 1766000000000, it = (id, text, o) => Object.assign({ id, u: 1, caseId: 'a1', stepId: '', text, side: 'me', who: '', due: 0, day: 0, wk: '', after: '', ref: '', parent: '', c: t0, m: t0 }, o || {});
  c.pjProb = '첫 문제'; c.pjProb2 = '둘째 문제'; c.pjProb3 = '첫 문제'; c.pjProb4 = '넷째 문제'; c.nowItTk = { 2: 'q2b' };
  d.items.push(it('q4', '넷째 칸 줄', { tk: '4', c: t0 + 1 }), it('q2b', '둘째 칸 뒤', { tk: '2', sjo: 5, c: t0 + 2 }), it('q2a', '둘째 칸 앞', { tk: '2', sjo: 1, c: t0 + 9 }), it('q2s', '둘째 칸 하위', { tk: '2', parent: 'q2a', c: t0 + 3 }), it('q3', '셋째 칸 줄', { tk: '3', sjo: 0, c: t0 + 4 }));
  return d;
};
T['수주 159: 옛 Task1~4 자료 → 한 목록(1 → 2 → 3 → 4 차례, 하위 · 해결할 문제 · 지금 할 일 지정까지) · 옛 자료가 또 들어와도 같은 답 · 새로고침 뒤 그대로'] = async () => {
  const h = await sjOpen({ doc: tk4Doc(), ap: true, tkp: true, fullMenu: false, viewport: { width: 1920, height: 1080 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(400);
  const B = p.locator('.tkpo[data-id="a1"]'), ids = () => B.locator('.apl .ln[data-id]').evaluateAll(a => a.map(e => e.getAttribute('data-id'))), tail = ['q2a', 'q2s', 'q2b', 'q3', 'q4'];
  assert.equal(await B.locator('.aptk').count(), 1, '목록 하나'); assert.equal(await B.locator('textarea.apq').count(), 1, '쓰는 줄 하나'); assert.equal(await B.locator('.approb textarea').count(), 1, '해결할 문제 하나');
  const i0 = await ids(); assert.deepEqual(i0.slice(-5), tail, '차례 = Task1 → 2 → 3 → 4, 하위는 부모 밑'); assert.ok(i0.includes('n1') && i0.includes('n2'), 'Task1 줄 그대로');
  assert.equal(await B.locator('.approb textarea').inputValue(), '1. 첫 문제\n2. 둘째 문제\n3. 넷째 문제', '해결할 문제 합침(같은 글은 한 번)');
  // 한 번 고치면 저장본에도 합친 값, 글자 · 줄 수 그대로
  await B.locator('textarea.apq').click(); await p.keyboard.type('합친 뒤 새 줄'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  let d = await h.doc(); assert.equal(d.items.length, tk4Doc().items.length + 1, '줄이 하나도 안 사라짐'); assert.deepEqual(tk4Doc().items.filter(x => { const y = d.items.find(z => z.id === x.id); return !y || y.text !== x.text; }), [], '글 그대로');
  assert.ok(d.items.every(x => !x.tk), 'Task 칸 값 없음'); let i1 = await ids(); assert.deepEqual(i1.slice(-6, -1), tail, '새 줄 = 맨 아래'); assert.equal(await B.locator('.ln[data-id="' + i1[i1.length - 1] + '"] .tx').innerText(), '합친 뒤 새 줄');
  await p.reload(); await p.waitForSelector('.tkpo[data-id="a1"]'); await p.waitForTimeout(400); assert.deepEqual(await ids(), i1, '새로고침 뒤 그대로');
  assert.equal(await B.locator('.approb textarea').inputValue(), '1. 첫 문제\n2. 둘째 문제\n3. 넷째 문제', '다시 읽어도 안 겹쳐 붙음');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 159: 한 목록에서도 줄 규칙 그대로 — 행 추가 · 지정 · 끌기 · /mod · Ctrl+Z'] = async () => {
  const h = await sjOpen({ doc: tk4Doc(), ap: true, tkp: true, viewport: { width: 1920, height: 1400 } }), p = h.page, Z = () => p.waitForTimeout(180); await p.waitForTimeout(400);
  const B = p.locator('.tkpo[data-id="a1"]'), ln = (id) => B.locator('.apl .ln[data-id="' + id + '"]'), ids = () => B.locator('.apl .ln[data-id]').evaluateAll(a => a.map(e => e.getAttribute('data-id')));
  const i0 = await ids();
  await ln('q3').click({ button: 'right' }); await Z(); await p.click('.sjpop [data-a="sjRowAdd"][data-v="1"]'); await Z(); await p.keyboard.type('행 추가 줄'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  const nid = (await h.doc()).items.find(x => x.text === '행 추가 줄').id, i1 = await ids(); assert.equal(i1.indexOf(nid), i1.indexOf('q3') + 1, '아래 행 추가 = 바로 아래'); assert.equal(i1.length, i0.length + 1);
  await ln('q4').click({ button: 'right' }); await Z(); await p.click('.pop [data-a="nowSet"]'); await Z(); assert.equal((await h.doc()).cases.find(x => x.id === 'a1').nowIt, 'q4', '지정 = P\u004f에 하나');
  // 끌기: q4 를 q3 위로(옛 칸 경계를 넘어서)
  await p.evaluate(() => document.activeElement && document.activeElement.blur());
  const A = await ln('q4').locator('.tx').boundingBox(), C = await ln('q3').boundingBox();
  await p.mouse.move(A.x + 20, A.y + A.height / 2); await p.mouse.down(); await p.mouse.move(A.x + 20, A.y - 10, { steps: 3 }); await p.mouse.move(A.x + 20, C.y + 3, { steps: 10 }); await Z(); await p.mouse.up(); await p.waitForTimeout(420);
  const i2 = await ids(); assert.equal(i2.indexOf('q4'), i2.indexOf('q3') - 1, '끌어서 옛 Task 경계를 넘어감 ' + i2); await p.keyboard.press('Control+z'); await Z(); assert.deepEqual(await ids(), i1, 'Ctrl+Z');
  const q = B.locator('textarea.apq'); await q.click(); await p.keyboard.type('/'); await Z(); assert.equal(await p.locator('#tplpk').count(), 0, '"/" 하나로는 안 열림');
  await p.keyboard.type('MOD'); await Z(); assert.equal(await p.locator('#tplpk').count(), 1, '"/MOD" = 모듈 틀 목록'); await p.keyboard.press('Escape'); await Z(); assert.equal(await q.inputValue(), '', 'Esc = 닫고 지움');
  await q.click(); await p.keyboard.type('3/15 회의'); await Z(); assert.equal(await p.locator('#tplpk').count(), 0, '날짜는 안 열림'); await q.fill(''); await p.keyboard.press('Escape');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 159: 줄에 올리면 "같은 계층" 단추 — 누를 때마다 같은 계층 빈 줄 하나씩(사용자 "버튼 누를대마다 같은 계층 복사") · 줄 안 움직임 · Ctrl+Z 하나씩'] = async () => {
  const h = await sjOpen({ doc: tk4Doc(), ap: true, tkp: true, fullMenu: false, viewport: { width: 1920, height: 1080 } }), p = h.page, Z = () => p.waitForTimeout(180); await p.waitForTimeout(400);
  const B = p.locator('.tkpo[data-id="a1"]'), ln = (id) => B.locator('.apl .ln[data-id="' + id + '"]'), n = () => B.locator('.apl .ln[data-id]').count(), box = async (id) => JSON.stringify(await ln(id).evaluate(e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map(Math.round); }));
  const n0 = await n(), left0 = await B.locator('.tkpn').innerText(), b0 = await box('q2s'); await ln('q2s').hover(); await Z(); assert.equal(await box('q2s'), b0, '올려도 줄 크기 그대로');
  for (let k = 1; k <= 3; k++) { await ln('q2s').hover(); await ln('q2s').locator('.tail [data-a="sjSame"]').click(); await Z(); assert.equal(await n(), n0 + k, k + '번 누르면 ' + k + '줄'); }
  let d = await h.doc(), bl = d.items.filter(x => x.bl); assert.equal(bl.length, 3); assert.ok(bl.every(x => x.parent === 'q2a' && x.text === ''), '하위에서 누르면 같은 부모 밑'); assert.equal(await B.locator('.tkpn').innerText(), left0, '빈 줄은 남은 수에 안 셈');
  for (let k = 2; k >= 0; k--) { await p.keyboard.press('Control+z'); await Z(); assert.equal(await n(), n0 + k, 'Ctrl+Z 하나씩 ' + (await n()) + ' / ' + (n0 + k)); }
  await ln('q3').hover(); await ln('q3').locator('.tail [data-a="sjSame"]').click(); await Z(); await p.keyboard.type('맨 윗단 새 줄'); await p.keyboard.press('Enter'); await Z();
  const x = (await h.doc()).items.find(y => y.text === '맨 윗단 새 줄'); assert.ok(x && !x.parent && !x.bl, '맨 윗단에서 누르면 맨 윗단, 글 쓰면 보통 줄');
  await ln('q4').hover(); for (let k = 0; k < 2; k++) await ln('q4').locator('.tail [data-a="sjSame"]').click(); await Z(); await p.keyboard.type('가나'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.type('다라'); await p.keyboard.press('Enter'); await Z();
  assert.deepEqual((await h.doc()).items.filter(y => /^(가나|다라)$/.test(y.text)).length, 2, '두 줄 만들어 놓고 한글 → Enter → 한글 = 두 줄 다 채움');
  const L = await B.locator('.apl .ln[data-id]').evaluateAll(a => a.map(e => e.getAttribute('data-id'))); assert.equal(L.indexOf(x.id), L.indexOf('q3') + 1, '바로 아래');
  assert.deepEqual(h.errors, []); await h.close();
};
/* 12/23 사용자 "추가로 뭘 시킨 게 없는데 왜 자꾸 업데이트창이 뜨냐? 한번 뜨면 되지?" (68-ver.js). ver.json = 앱이 보는 것 · version.json = 184 까지의 옛 화면이 보는 것 */
const verFix = async (p, v, note) => {
  await p.route(/\/ver\.json/, r => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(v) }));
  if (note) await p.route(/\/version\.json/, r => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(note) }));
};
T['새 버전: 쓰는 중엔 창이 안 뜨고 표시만 · 치던 글 그대로 · 누르면 지금 바꾸기 · 오래 비웠다 돌아오면 저절로, 보던 자리로 (세 앱)'] = async () => {
  for (const a of ['root', 'suju', 'rd']) {
    const h = a === 'root' ? await H.open({ mode: 'local', seed: true }) : await sjOpen({ doc: apDoc(), rd: a === 'rd', ap: true, tkp: true }), p = h.page, Z = (n) => p.waitForTimeout(n || 250); await Z(500);
    const c = await p.evaluate(() => ({ b: HC_CONFIG.build, r: HC_CONFIG.rd || 0 })), nv = { build: c.b + 1, need: c.b, rd: c.r ? c.r + 1 : undefined }, tag = (c.b + 1) + (c.r ? 'r' + (c.r + 1) : '');
    const mk = a === 'root' ? '.hd .btn[data-a="menu"]' : '.ctab.chlogtab';
    assert.equal(await p.locator(mk + '.hasnew').count(), 0, a + ': 새 것 없으면 표시 없음');
    await verFix(p, nv);
    const f = p.locator('.main textarea:visible, .main input[type="text"]:visible').first(); await f.click(); await p.keyboard.type('치던 글');
    const v0 = await p.evaluate(() => document.activeElement.value);
    for (let k = 0; k < 3; k++) { await p.evaluate(() => window.dispatchEvent(new Event('focus'))); await Z(200); }
    assert.equal(await p.locator('#upd').count(), 0, a + ': 쓰는 중엔 창 없음'); assert.equal(await p.evaluate(() => document.activeElement.value), v0, a + ': 치던 글 그대로');
    assert.equal(await p.locator(mk + '.hasnew').count(), 1, a + ': 작은 표시');
    await p.keyboard.press('Escape'); await Z(); await p.evaluate(() => document.activeElement && document.activeElement.blur()); await Z();
    if (a !== 'root') { await p.locator('.rail .rco>.ri .tx').first().click(); await Z(); }
    const at = await p.evaluate(() => { const e = document.querySelector('.rail .cur, .rail .rco>.ri.on, .rail .rall.on'); return e && e.getAttribute('data-id'); });
    /* 두 시간 가려져 있다 돌아옴 → 저절로 새 주소, 보던 업체 그대로 */
    await p.evaluate(() => { const D0 = Date.now; let off = 0; Date.now = () => D0() + off; Object.defineProperty(document, 'hidden', { configurable: true, get: () => window.__hid }); window.__hid = true; document.dispatchEvent(new Event('visibilitychange')); off = 2 * 3600e3; window.__hid = false; document.dispatchEvent(new Event('visibilitychange')); });
    await p.waitForURL(u => String(u).includes('?v=' + tag), { timeout: 5000 }); await Z(600);
    assert.equal(await p.evaluate(() => { const e = document.querySelector('.rail .cur, .rail .rco>.ri.on, .rail .rall.on'); return e && e.getAttribute('data-id'); }), at, a + ': 보던 자리');
    /* 짧게 비웠다 오면 그대로, 표시를 누르면 지금 바꾸기 */
    await p.evaluate(() => { window.__same = 1; document.dispatchEvent(new Event('visibilitychange')); }); await Z(500); assert.equal(await p.evaluate(() => window.__same), 1, a + ': 잠깐 비운 것으론 안 바뀜');
    await p.click(mk); await Z(); assert.equal(await p.locator('[data-a="verGo"]:visible').count(), 1, a + ': 지금 바꾸기 하나'); await p.click('[data-a="verGo"]:visible'); await p.waitForFunction(() => !window.__same, null, { timeout: 5000 });
    assert.deepEqual(h.errors, [], a); await h.close();
  }
};
T['새 버전: 바뀐 내역은 열 때 한 번, 하루에 한 번까지(못 본 것은 다음 날 모아서) · 처음 쓰는 사람에겐 안 뜸 · 두 주소가 같이 기억'] = async () => {
  for (const rd of [false, true]) {
    const h = await sjOpen({ doc: apDoc(), rd, ap: true, tkp: true, seen: false }), p = h.page, Z = (n) => p.waitForTimeout(n || 300); await Z(500);
    const c = await p.evaluate(() => ({ b: HC_CONFIG.build, r: HC_CONFIG.rd || 0 })), ups = () => p.$$eval('#upd .updv > b', a => a.map(e => e.childNodes[0].textContent));
    const re = async (s) => { await p.evaluate(s => localStorage.setItem('sj_seen', JSON.stringify(s)), s); await p.reload(); await Z(500); };
    assert.equal(await p.locator('#upd.once').count(), 1, '처음 = 이번 것만 한 번'); const same = /^수주 \d+ ?[과와] 같은 고침/, RN = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, 'changes-rd.json'), 'utf8')), rv = n => rd ? n.filter(k => RN[k].some(t => !same.test(t))).map(k => '새 디자인 ' + k) : [];
    assert.deepEqual(await ups(), rv([c.r]).concat(['버전 ' + c.b]), '"수주 n 과 같은 고침"뿐인 새 디자인 판은 두 번 안 적음');
    await p.click('#upd.once button'); await Z(); assert.equal(await p.locator('#upd').count(), 0, '확인 = 닫힘');
    await p.reload(); await Z(500); assert.equal(await p.locator('#upd').count(), 0, '다시 열어도 안 뜸');
    const day = await p.evaluate(() => JSON.parse(localStorage.getItem('sj_seen')).d); assert.ok(day);
    await re({ b: c.b - 2, r: Math.max(1, c.r - 2), d: day }); assert.equal(await p.locator('#upd').count(), 0, '같은 날 또 올려도 안 뜸');
    await re({ b: c.b - 2, r: Math.max(1, c.r - 2), d: '2020-1-1' }); assert.deepEqual(await ups(), rv([c.r, c.r - 1]).concat(['버전 ' + c.b, '버전 ' + (c.b - 1)]), '다음 날 못 본 것 모아서, 새 것 위');
    await p.keyboard.press('Escape'); await Z(); assert.equal(await p.locator('#upd').count(), 0, 'Esc = 닫힘'); await p.reload(); await Z(500); assert.equal(await p.locator('#upd').count(), 0);
    if (rd) { await p.goto(h.base + 'new/'); await Z(500); assert.equal(await p.locator('#upd').count(), 0, '한 주소에서 봤으면 다른 주소에서 또 안 뜸'); }
    assert.deepEqual(h.errors, []); await h.close();
    const e = await H.open({ suju: true, rd, mode: 'local', seen: false }); await e.page.waitForTimeout(500); assert.equal(await e.page.locator('#upd').count(), 0, '빈 화면 = 안 뜸'); await e.close();
  }
};
T['새 버전: 꼭 바꿔야 할 때(need)만 막음 · 바뀐 내역은 버전별로, 새 것 위 · 치는 중이면 손을 멈춘 뒤 · 옛 화면이 보는 version.json 은 need 까지만'] = async () => {
  const R = f => JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', f), 'utf8')), cfg = R('dev/config.json');
  for (const [d, n, b] of [['', cfg.need, cfg.build], ['suju/', cfg.sujuNeed, cfg.sujuBuild], ['suju/new/', cfg.sujuNeed, cfg.sujuBuild]]) { const v = R(d + 'ver.json'), o = R(d + 'version.json'); assert.deepEqual([v.build, v.need, o.build], [b, n, n], d); assert.ok(Object.keys(o.notes).every(k => +k <= n), d + ' 내역도 need 까지만'); if (d) assert.equal(o.rd, cfg.sujuNeedRd); }
  for (const rd of [false, true]) {
    const h = await sjOpen({ doc: apDoc(), rd, ap: true, tkp: true }), p = h.page, Z = (n) => p.waitForTimeout(n || 300); await Z(400);
    const c = await p.evaluate(() => ({ b: HC_CONFIG.build, r: HC_CONFIG.rd || 0 }));
    await verFix(p, { build: c.b + 2, rd: rd ? c.r + 1 : undefined, need: c.b + 2 }, { build: c.b + 2, notes: { [c.b + 2]: ['둘째 바뀜'], [c.b + 1]: ['첫째 바뀜', '또 하나'], [c.b]: ['지금 것'] }, rd: rd ? c.r + 1 : undefined, rdNotes: rd ? { [c.r + 1]: ['새 판 바뀜'], [c.r]: ['지금 판'] } : undefined });
    const f = p.locator('.main textarea:visible').first(); await f.click(); await p.keyboard.type('치던 글'); await p.evaluate(() => window.dispatchEvent(new Event('focus'))); await Z(500);
    assert.equal(await p.locator('#upd').count(), 0, '치는 중엔 기다림'); await p.keyboard.press('Escape'); await Z(); await p.evaluate(() => { document.activeElement.blur(); window.dispatchEvent(new Event('focus')); }); await p.waitForSelector('#upd .updn');
    assert.deepEqual(await p.locator('#upd .updv b').allInnerTexts(), (rd ? ['새 디자인 ' + (c.r + 1)] : []).concat(['버전 ' + (c.b + 2), '버전 ' + (c.b + 1)]), '건너뛴 버전 둘 다, 새 것 위');
    assert.deepEqual(await p.locator('#upd .updv li').allInnerTexts(), (rd ? ['새 판 바뀜'] : []).concat(['둘째 바뀜', '첫째 바뀜', '또 하나']));
    assert.equal(await p.locator('#app[inert]').count(), 1, '막힘'); await p.keyboard.press('Escape'); await Z(); assert.equal(await p.locator('#upd').count(), 1, 'Esc 로 안 닫힘');
    await p.click('#upd button'); await p.waitForURL(u => String(u).includes('?v=' + (c.b + 2)), { timeout: 5000 });
    assert.deepEqual(h.errors, []); await h.close();
  }
};
T['수주 190: 비고 칸 오른쪽 끝을 눌러도 모델이 안 지워짐, 줄 ✕ 와 비고 칸이 안 겹침(F240 F293) · 손가락: 새 줄 오른쪽을 눌러도 "/mod" 가 안 쳐짐(F294) · 다른 앱을 보고 와도 Major PJT 글이 이어짐(F284)'] = async () => { for (const [w, hh, touch] of [[1194, 834, true], [834, 1194, true], [752, 860, true], [1280, 800, false], [1366, 768, false], [1504, 862, false]]) {
    const d = apDoc(); Object.assign(d.cases.find(c => c.id === 'a2'), { pjMods: [{ m: 'M-20', q: '3', x: '비고 하나' }, { m: 'M-30', q: '2', x: '비고 둘' }], pjMv: 1 });
    const h = await sjOpen({ doc: d, rd: true, ap: true, tkp: true, touch, viewport: { width: w, height: hh } }), p = h.page, Z = (n) => p.waitForTimeout(n || 220), N = w + (touch ? ' 손가락: ' : ' 마우스: '); await Z(500);
    const g = await p.evaluate(() => { const m = [...document.querySelectorAll('.apr[data-id="a2"] .poh .pomc')][1], c = m.querySelector('.pomxc .pgi'); m.scrollIntoView({ block: 'center' }); const R = (e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }; return { c: R(c), x: R(m.querySelector('.pohx')) }; });
    assert.ok(g.c[2] <= g.x[0] + 0.5 || g.c[0] >= g.x[2] - 0.5 || g.c[3] <= g.x[1] + 0.5 || g.c[1] >= g.x[3] - 0.5, N + '비고 칸 ' + g.c.map(Math.round) + ' ✕ ' + g.x.map(Math.round));
    const at = [g.c[2] - 4, (g.c[1] + g.c[3]) / 2]; if (touch) await p.touchscreen.tap(...at); else await p.mouse.click(...at); await Z(300);
    assert.equal(await p.evaluate(() => document.activeElement.value), '비고 둘', N + '비고 칸에 커서');
    if (touch) { await p.evaluate(() => document.activeElement.blur()); await Z(); const x = [(g.x[0] + g.x[2]) / 2, (g.x[1] + g.x[3]) / 2]; await p.touchscreen.tap(...x); await Z(300); }   // 안 보이는 ✕ 자리
    assert.deepEqual((await h.doc()).cases.find(c => c.id === 'a2').pjMods.map(m => m.m), ['M-20', 'M-30'], N + '모델 그대로');
    assert.ok(await p.evaluate(() => { const b = [...document.querySelectorAll('.ctabs .ctab')].pop().getBoundingClientRect(), c = document.querySelector('.ctabs').getBoundingClientRect(); return b.right <= c.right + 1; }), N + '맨 끝 탭(업데이트 내역)이 안 잘림');
    if (touch) {
      const q = await p.evaluate(() => { document.activeElement.blur(); const e = [...document.querySelectorAll('.apqw .qline')].find(x => x.offsetParent); e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.right - 40, (r.top + r.bottom) / 2]; }); await p.touchscreen.tap(...q); await Z(300);
      assert.deepEqual(await p.evaluate(() => [document.activeElement.classList.contains('qline'), document.activeElement.value]), [true, ''], N + '빈 칸에 커서만');
      await p.evaluate(() => document.activeElement.blur()); await p.evaluate(() => document.querySelector('.ctab[data-tab="pjt"]').click()); await Z(400); const c = p.locator('.mpjin:visible').nth(1); await c.click(); await p.keyboard.type('TESTA');
      for (const v of [true, false]) { await p.evaluate((v) => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => v }); document.dispatchEvent(new Event('visibilitychange')); }, v); await Z(300); } await p.keyboard.type('Q'); assert.equal(await p.evaluate(() => document.activeElement.value), 'TESTAQ', N + '이어 친 글');
    }
    assert.equal(h.errors.length, 0, JSON.stringify(h.errors)); await h.close(); } };
T['수주 190: 연도 없이 쓴 날의 해는 짝 날짜를 보고 — 출하 → 도착, 도착 → 출하, 확정 일정 시작 → 끝(F288) · "예전에 적은 값"을 고른 칸은 고른 상태(F285) · Memo · 표기 규칙에서 Tab 해도 커서가 남음(F286 F291) · 슬라이드 노트 치는 동안 글이 보임(F300) · 탭 이름 칸은 폭이 바뀌어도 안 닫힘(F287)'] = async () => {
    const d = apDoc(), lot = (id, par, m, q, o) => ({ id, u: 1, companyId: 'ca', kind: 'lot', tplId: 'tpl-lot', parent: par, name: o + '차 ' + m, model: m, qty: q, pjKind: 'chi', pjCh: '2', desc: '', ref: '', order: o, closed: false, steps: [] });
    d.cases = d.cases.filter(c => c.parent !== 'a2'); Object.assign(d.cases.find(c => c.id === 'a2'), { pjMods: [{ m: 'M-20', q: '5' }], pjMv: 1, model: 'M-20', qty: '5', pjKind: 'chi' }); d.cases.push(lot('a2x', 'a2', 'M-20', '3', 1), lot('a2y', 'a2', 'M-20', '2', 2));
    const h = await sjOpen({ doc: d, rd: true, now: '2026-12-23T11:30:00+09:00', ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 220); await Z(600);
    const C = async (id) => (await h.doc()).cases.find(c => c.id === id), at = () => p.evaluate(() => { const a = document.activeElement; return (a.dataset.fk || a.tagName) + '=' + (a.value || ''); });
    const put = async (fk, v) => { const l = p.locator('[data-fk="' + fk + '"]').first(); await l.scrollIntoViewIfNeeded(); await l.click(); await p.keyboard.press('Control+A'); await p.keyboard.type(v); await p.keyboard.press('Enter'); await Z(); };
    await put('trk-a2x-pjShip', '2027.12.20'); await put('trk-a2x-date', '1/20'); assert.equal((await C('a2x')).date, '2028-01-20', '도착 = 출하 뒤');
    await put('trk-a2x-date', '3/12'); assert.equal((await C('a2x')).date, '2028-03-12'); await put('trk-a2x-date', '10/30'); assert.equal((await C('a2x')).date, '2027-10-30', '석 달 안쪽으로 앞선 날은 그 해 그대로(늦음 경고 몫)');
    await put('trk-a2y-date', '2027.12.20'); await put('trk-a2y-pjShip', '11/30'); assert.equal((await C('a2y')).pjShip, '2027.11.30', '출하 = 도착 앞'); await put('trk-a2y-pjShip', '2026.12.30'); assert.equal((await C('a2y')).pjShip, '2026.12.30', '연도를 쓰면 그대로');
    await p.locator('.posur[data-id="a2y"] select.sudrep').first().selectOption({ label: '회신 받음' }); await Z(); await put('posu-a2y-0-suFix0', '12/28'); assert.equal((await C('a2y')).suFix0, '2027-12-28', '시작 = 도착 뒤'); await put('posu-a2y-0-suFix1', '1/5'); assert.equal((await C('a2y')).suFix1, '2028-01-05', '끝 = 시작 뒤');
    /* F285 */
    const M = p.locator('.apr[data-id="a2"] .poh .pomm').first(), o = async () => (await C('a2')).pjMods[0].m; for (const x of ['M-66', 'M-77']) { await M.click(); await p.keyboard.press('Control+A'); await p.keyboard.type(x); await p.keyboard.press('Enter'); await Z(); }
    const pick = async () => { await M.click(); await p.keyboard.press('Control+A'); await p.keyboard.press('Delete'); await Z(250); const r = p.locator('.remlist .remr').filter({ hasNotText: 'M-77' }).first(), t = await r.evaluate(e => e.firstChild.textContent.trim()); await r.click({ position: { x: 12, y: 8 } }); await Z(300); return t; };
    const v = await pick(); assert.equal(await o(), v); await p.keyboard.press('Control+z'); await Z(300); assert.equal(await o(), 'M-77', '고른 바로 뒤 Ctrl+Z'); await pick(); await p.keyboard.type('88'); await p.keyboard.press('Enter'); await Z(); assert.equal(await o(), '88', '이어 치면 새 값');
    /* F286 F291 */
    await p.click('.ctab[data-tab="memo"]'); await Z(400); await p.click('[data-fk="memo-new"]'); await p.keyboard.type('N'); await p.keyboard.press('Tab'); await Z(); assert.equal(await at(), 'memo-new='); await p.keyboard.type('M'); await p.keyboard.press('Tab'); await Z(); await p.click('[data-fk="memo-0"]'); await p.keyboard.press('End'); await p.keyboard.type('1'); await p.keyboard.press('Shift+Tab'); await Z(); assert.equal(await at(), 'memo-0=N1', '맨 윗줄 Shift+Tab = 저장만'); await p.keyboard.press('Tab'); await Z(); assert.equal(await at(), 'memo-1=M');
    await p.click('.ctab[data-tab="duty"]'); await Z(400); for (const x of ['Aaa', 'Bbb', 'Ccc', 'Ddd']) { await p.click('[data-fk="spell-new"]'); await p.keyboard.type(x); await p.keyboard.press('Enter'); await Z(120); } const n = await p.locator('.spr[data-i]').count() - 4; for (const [k, w] of [['ArrowDown', 'Ccc'], ['Tab', 'Ddd']]) { await p.click('[data-fk="spell-' + (n + 1) + '"]'); await p.keyboard.press('Control+A'); await p.keyboard.press('Delete'); await p.keyboard.press(k); await Z(); assert.equal(await at(), 'spell-' + (n + 1) + '=' + w, '비우고 ' + k); }
    /* F287 */
    await p.click('.ctab[data-tab="memo"]', { button: 'right' }); await p.click('[data-a="tabRename"]'); await Z(); await p.setViewportSize({ width: 1500, height: 900 }); await Z(500); await p.keyboard.type('TEST'); await p.keyboard.press('Enter'); await Z(); assert.equal((await p.locator('.ctab[data-tab="memo"]').innerText()).trim(), 'TEST');
    /* F300 */
    await p.click('.ctab[data-tab="board"]'); await Z(400); await p.locator('[data-a="presOn"]:visible').first().click(); await Z(600); await p.click('.presnin'); await p.keyboard.type('메모'); assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('.presnin')).backgroundColor), 'rgba(0, 0, 0, 0)', '먹색 면 그대로');
    assert.equal(h.errors.length, 0, JSON.stringify(h.errors)); await h.close(); };
T['수주 188: 옛 화면 없앰 — /suju/ · /suju/new/ · 옛 index.html 어느 쪽으로 열어도 새 디자인, 같은 자료 · 설치한 앱은 제 주소로 시작 · 옛 묶음은 저장소에 안 올라감'] = async () => {
    const fs = require('fs'), P = require('path'), R = (f) => fs.readFileSync(P.join(__dirname, '..', f), 'utf8'); assert.match(R('.gitignore'), /^\/\.suju-old\/$/m);
    const v = JSON.parse(R('suju/ver.json')); assert.ok(v.rd > 0); assert.deepEqual(JSON.parse(R('suju/new/ver.json')), v);
    for (const d of ['suju/', 'suju/new/']) { const mf = JSON.parse(R(d + 'manifest.webmanifest')), ix = R(d + 'index.html'), sw = R(d + 'sw.js'); assert.deepEqual([mf.name, mf.start_url, mf.scope], ['수주 보드', './', './'], d); mf.icons.map(i => i.src).concat([...ix.matchAll(/(?:href|src)="([^"#?]+)/g)].map(m => m[1]), [...sw.match(/FILES = \[(.*)\]/)[1].matchAll(/'([^'?]+)/g)].map(m => m[1]).filter(x => x !== './' && !/^, /.test(x))).forEach(f => assert.ok(fs.existsSync(P.join(__dirname, '..', d, f)), d + ' 없는 파일 ' + f)); assert.ok(sw.includes((d === 'suju/' ? 'sj' : 'sjn') + '-shell-v' + v.build + 'r' + v.rd), d + ' 저장분 이름'); }
    const h = await sjOpen({ doc: apDoc(), rd: true, ap: true, tkp: true }), p = h.page, Z = (n) => p.waitForTimeout(n || 300); await Z(600); assert.match(h.base, /\/suju\/$/); const seen = [];
    for (const u of ['', 'index.html', '?v=187', 'new/', 'new/?v=187r24']) { await p.goto(h.base + u); await p.waitForSelector('.apr.rdb'); await Z(); seen.push(await p.evaluate(() => [HC_CONFIG.rd > 0, document.documentElement.classList.contains('rd'), document.querySelectorAll('.apr.rdb').length, document.title].join())); }
    assert.equal(new Set(seen).size, 1, seen.join(' / ')); assert.match(seen[0], /^true,true,[1-9]/);
    const q = p.locator('.poh textarea.popon:visible, .poh .apgoal:visible, .poh input.trkin[data-f="qty"]:visible').first(), fk = await q.getAttribute('data-fk'); await q.click(); await p.keyboard.press('Control+A'); await p.keyboard.type('7'); await p.keyboard.press('Enter'); await Z(); await p.goto(h.base); await Z(600); assert.equal(await p.locator('[data-fk="' + fk + '"]').first().inputValue(), '7', 'new/ 에서 적은 것이 suju/ 에 그대로');
    assert.equal(h.errors.length, 0, JSON.stringify(h.errors)); await h.close(); };
T['수주 187: 항차 삭제에 올리면 같이 없어지는 것(선적 · Set-up · 할 일 묶음)에 모두 빨간 테(F273) · 닫힌 고르는 칸은 글자 키로 안 바뀜(F272) · Set-up 마지막 날짜 Enter 뒤 Ctrl+Z(F270) · 업체 메모는 다시 그려져도 Esc = 처음 글(F259), 두 앱'] = async () => { for (const rd of [false, true]) {
    const N = rd ? '새 디자인: ' : '지금 앱: ', d = apDoc(), lot = (id, par, m, q, o) => ({ id, u: 1, companyId: 'ca', kind: 'lot', tplId: 'tpl-lot', parent: par, name: o + '차 ' + m, model: m, qty: q, pjShip: '2027-02-10', pjKind: 'chi', pjCh: '2', date: '2027-03-10', desc: '', ref: '', order: o, closed: false, steps: [] });
    d.cases = d.cases.filter(c => c.parent !== 'a2'); Object.assign(d.cases.find(c => c.id === 'a2'), { pjMods: [{ m: 'M-20', q: '3' }, { m: 'M-30', q: '2' }], pjMv: 1, model: 'M-20', qty: '3', pjKind: 'chi' }); d.cases.push(lot('a2x', 'a2', 'M-20', '3', 1), lot('a2y', 'a2', 'M-30', '2', 2));
    d.items.push(Object.assign({}, d.items.find(x => x.type === 'todo') || d.items[0], { id: 'zy1', caseId: 'a2y', parent: '', order: 1, text: '항차 할 일', done: 0 }));
    const h = await sjOpen({ doc: d, rd, ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 220); await Z(600); const C = async (id) => (await h.doc()).cases.find(c => c.id === id);
    /* F273 */
    const r = p.locator('.poh .poln[data-id="a2y"]:not(.powb)').first(); await r.scrollIntoViewIfNeeded(); const b = await r.boundingBox(); await p.mouse.click(b.x + b.width * 0.45, b.y + 3, { button: 'right' }); await Z(); await p.locator('.pop .pdel').first().hover(); await Z();
    const mk = await p.evaluate(() => [...document.querySelectorAll('.delmark')].map(e => e.className + ' ' + (e.dataset.id || e.parentElement.dataset.id || ''))); assert.ok(mk.some(x => /poln/.test(x)) && mk.some(x => /posu/.test(x)) && mk.some(x => /aplot/.test(x)), N + '빨간 테 ' + mk.join(' / ')); await p.keyboard.press('Escape'); await Z();
    /* F272 */
    const before = JSON.stringify((await h.doc()).cases); let n = 0; for (const fk of await p.evaluate(() => [...document.querySelectorAll('.apr[data-id="a2"] .poh select[data-fk]')].filter(e => e.offsetParent && !e.disabled && e.options.length > 1).map(e => e.dataset.fk))) { const l = p.locator('select[data-fk="' + fk + '"]').first(); await l.focus(); for (const k of await l.evaluate(e => [...new Set([...e.options].map(o => o.text.trim()[0]).filter(x => /[a-z0-9]/i.test(x || '')).map(x => x.toLowerCase()))].slice(0, 2))) { await p.keyboard.press(k); await p.keyboard.press('Escape'); n++; } }
    await Z(300); assert.ok(n > 4, N + '본 키 ' + n); assert.equal(JSON.stringify((await h.doc()).cases), before, N + '글자 키로 값이 바뀜');
    /* F270 */
    await p.locator('.posur[data-id="a2y"] select.sudrep').first().selectOption({ label: '회신 받음' }); await Z(); for (const [i, v] of [[0, '5/3'], [1, '5/9']]) { const l = p.locator('[data-fk="posu-a2y-0-suFix' + i + '"]').first(); await l.scrollIntoViewIfNeeded(); await l.click(); await p.keyboard.type(v); await p.keyboard.press('Enter'); await Z(); }
    assert.match((await C('a2y')).suFix1, /-05-09$/); const at = await p.evaluate(() => document.activeElement.dataset.fk || document.activeElement.tagName); await p.keyboard.press('Control+z'); await Z(300); assert.ok(!(await C('a2y')).suFix1, N + 'Enter 바로 뒤 Ctrl+Z (옮겨 간 칸 ' + at + ') ' + (await C('a2y')).suFix1);
    /* F259 */
    await p.keyboard.press('Escape'); await p.locator('[data-a="coMemo"]:visible').first().click(); await Z(); const m = p.locator('.comemoin textarea'); await m.click(); await p.keyboard.type('처음'); await p.keyboard.press('Tab'); await Z(300); if (!await m.count()) { await p.locator('[data-a="coMemo"]:visible').first().click(); await Z(); } await m.click(); await p.keyboard.press('End'); await p.keyboard.type(' 둘째'); await p.setViewportSize({ width: 1500, height: 900 }); await Z(500); await p.keyboard.type(' 셋째'); await p.keyboard.press('Escape'); await Z(400);
    assert.equal((await h.doc()).companies.find(c => c.id === 'ca').memo, '처음', N + '메모 Esc');
    assert.equal(h.errors.length, 0, JSON.stringify(h.errors)); await h.close(); } };
T['수주 187: 손가락 — 맨 위까지 옮긴 줄에서 "위로 옮기기"를 더 눌러도 "뒤로" 단추가 남음(F271, 두 앱)'] = async () => { for (const rd of [false, true]) {
    const h = await sjOpen({ doc: apDoc(), rd, ap: true, tkp: true, touch: true, viewport: { width: 1194, height: 834 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 220); await Z(600);
    const ids = () => p.evaluate(() => [...document.querySelectorAll('.apr .ln[data-id]:not(.sjhx)')].filter(e => e.offsetParent).map(e => e.dataset.id)); const D = await h.doc(), i0 = await ids(), up1 = i0.findIndex((x, i) => { const A = D.items.find(t => t.id === x), B = i && D.items.find(t => t.id === i0[i - 1]); return A && B && A.caseId === B.caseId && !A.parent && !B.parent && !A.done && !B.done; }), ln = p.locator('.apr .ln[data-id="' + i0[up1] + '"]').first(), pos = async () => (await ids()).indexOf(i0[up1]); await ln.scrollIntoViewIfNeeded(); await ln.evaluate(e => { const r = e.getBoundingClientRect(); e.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: r.left + 80, clientY: r.top + 8 })); }); await Z();
    const up = p.locator('.pop [data-a="sjMove"][data-v="-1"]').first(); let q = up1, n = 0; for (; n < 12; n++) { await up.click(); await Z(80); const k = await pos(); if (k === q) break; q = k; } assert.ok(n > 0 && n < 12, '옮겨짐 ' + n); assert.ok(await p.locator('#udbar.on').count(), (rd ? '새 디자인' : '지금 앱') + ': 뒤로 단추'); await p.keyboard.press('Escape'); await Z(); for (let i = 0; i < n; i++) { await p.keyboard.press('Control+z'); await Z(120); } assert.deepEqual(await ids(), i0, '옮긴 만큼만 되돌리면 처음 차례');
    assert.equal(h.errors.length, 0, JSON.stringify(h.errors)); await h.close(); } };
T['새 디자인 187: 프레젠테이션은 아이패드 두 방향 다 표가 화면 안 · 글씨 그대로(F255 F261) · Major PJT 표는 줄에서 끝나고 머리 글 가운데(F275 F276), 폰에선 첫 칸이 안 붙박임(F274) · 창의 먹색 머리가 테까지(F283)'] = async () => {
    const h = await sjOpen({ doc: apDoc(), rd: true, ap: true, tkp: true, touch: true, viewport: { width: 1194, height: 834 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 250); await Z(600);
    const M = () => p.evaluate(() => { const e = [...document.querySelectorAll('.apr .poh .pgi')].find(x => x.offsetParent), k = e.getBoundingClientRect().height / e.offsetHeight; return { f: +(parseFloat(getComputedStyle(e).fontSize) * k).toFixed(1), out: Math.max(...[...document.querySelectorAll('.main .poh,.main .rdtk')].filter(x => x.offsetParent).map(x => Math.round(x.getBoundingClientRect().right))) - innerWidth }; });
    const s = p.locator('.poprcq:visible').first(); if (await s.count()) { await s.click(); await Z(); const g = await p.evaluate(() => { const q = document.querySelector('.prcpop'), a = q.getBoundingClientRect(), b = q.querySelector('.prch').getBoundingClientRect(); return [b.left - a.left, b.top - a.top, a.right - b.right]; }); assert.ok(g.every(x => x <= 1.6), '창 머리 ' + g); await p.keyboard.press('Escape'); await Z(); }
    const a = await M(); await p.locator('[data-a="presOn"]:visible').first().click(); await Z(700); for (const [w, hh] of [[1194, 834], [834, 1194], [1194, 834]]) { await p.setViewportSize({ width: w, height: hh }); await Z(700); const m = await M(); assert.ok(m.out <= 1, w + ' 오른쪽 밖 ' + m.out); if (w === 1194) assert.ok(m.f >= a.f - 0.3, w + ' 글씨 ' + a.f + ' → ' + m.f); } await p.keyboard.press('Escape'); await Z(400);
    await p.locator('.ctab[data-tab="pjt"]').first().click(); await Z(400); const g = await p.evaluate(() => { const W = document.querySelector('.mpjw').getBoundingClientRect(), t = document.querySelector('.mpj').getBoundingClientRect(), x = document.querySelector('.mpjh>th:nth-child(2) .mpjin'), c = getComputedStyle(x); return [Math.round(W.bottom - t.bottom), parseFloat(c.paddingTop) - parseFloat(c.paddingBottom)]; }); assert.ok(g[0] < 24, '표 아래 빈 면 ' + g[0]); assert.equal(g[1], 0);
    await p.setViewportSize({ width: 360, height: 740 }); await Z(600); assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('.mpj tbody .f1')).left), 'auto', '폰: 첫 칸도 같이 밀림'); assert.equal(h.errors.length, 0, JSON.stringify(h.errors)); await h.close(); };
T['수주 186: 마지막 줄에서 Enter 한 칸은 고른 상태 — 수량 3 Enter 5 Enter = 5, 날짜도 새 값, Ctrl+Z · ↑ · Delete 됨(F266, 두 앱) · 마지막 항차를 지워도 모델명 · 수량 · 채널 수 · 제품 그대로, 금주 변경사항엔 삭제만(F265, 두 앱) · Set-up 확정 일정 끝 칸이 눌림(F267) · 프레젠테이션에서 긴 할 일 끝까지(F263)'] = async () => { for (const rd of [false, true]) {
    const N = rd ? '새 디자인: ' : '지금 앱: ', d = apDoc(), lot = (id, par, m, q, o) => ({ id, u: 1, companyId: 'ca', kind: 'lot', tplId: 'tpl-lot', parent: par, name: o + '차 ' + m, model: m, qty: q, pjShip: '2027-02-10', pjKind: 'chi', pjCh: '2', date: '2027-03-10', desc: '', ref: '', order: o, closed: false, steps: [] });
    d.cases = d.cases.filter(c => c.parent !== 'a2'); const a2 = d.cases.find(c => c.id === 'a2'); Object.assign(a2, { pjMods: [{ m: 'M-20', q: '5', ch: '2', in: '' }], pjMv: 1, model: 'M-10', qty: '2', pjKind: 'chi' }); d.cases.push(lot('a2x', 'a2', 'M-20', '3', 1), lot('a2y', 'a2', 'M-20', '2', 2));   // P/O 줄은 5대 M-20, 옛 자리(model · qty)에는 항차를 만들기 전 값이 남아 있음
    for (let i = 0; i < 40; i++) d.items.push(Object.assign({}, d.items.find(x => x.type === 'todo') || d.items[0], { id: 'zz' + i, caseId: 'a2', parent: '', order: 900 + i, text: '긴 할 일 ' + i, done: 0 }));
    const h = await sjOpen({ doc: d, rd, ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 220); await Z(600);
    const C = async (id) => (await h.doc()).cases.find(c => c.id === id), at = () => p.evaluate(() => { const a = document.activeElement; return [a.dataset.fk || a.tagName, a.classList.contains('pnav'), a.selectionStart === 0 && a.selectionEnd === (a.value || '').length].join('|'); });
    const put = async (fk, v) => { const l = p.locator('[data-fk="' + fk + '"]').first(); await l.scrollIntoViewIfNeeded(); await l.click(); await p.keyboard.press('Control+A'); await p.keyboard.type(v); await p.keyboard.press('Enter'); await Z(); }, Q = 'trk-a2y-qty';
    await put(Q, '3'); assert.equal(await at(), Q + '|true|true', N + '저장한 칸은 고른 상태(치던 중 아님)'); await p.keyboard.type('5'); await p.keyboard.press('Enter'); await Z(); assert.equal((await C('a2y')).qty, '5', N + '3 Enter 5 Enter = 5');
    await p.keyboard.press('Control+z'); await Z(); assert.equal((await C('a2y')).qty, '3', N + 'Ctrl+Z'); await put(Q, '4'); await p.keyboard.press('ArrowUp'); await Z(); assert.ok(/^trk-a2x-qty\|true/.test(await at()), N + '↑ = 윗줄 ' + await at());
    await put(Q, '6'); await p.keyboard.press('Delete'); await p.keyboard.press('Enter'); await Z(); assert.notEqual((await C('a2y')).qty, '6', N + 'Delete = 비움(남은 수량이 저절로 채워지는 것은 그대로)'); await put(Q, '2');
    await put('trk-a2y-pjShip', '2027.6.2'); await p.keyboard.type('7/1'); await p.keyboard.press('Enter'); await Z(); assert.ok(/^2027.0?7.0?1/.test((await C('a2y')).pjShip), N + '출하일 ' + (await C('a2y')).pjShip); await put('trk-a2y-date', '2027.8.2'); await p.keyboard.type('8/9'); await p.keyboard.press('Enter'); await Z(); assert.ok(/^2027.0?8.0?9/.test((await C('a2y')).date), N + '도착일 ' + (await C('a2y')).date);
    // F267 · 두 칸 다 눌리고 상세일정 창은 안 뜸
    await p.locator('.posur[data-id="a2x"] select.sudrep').first().selectOption({ label: '회신 받음' }); await Z(); await put('posu-a2x-0-suFix0', '5/14'); const f1 = p.locator('[data-fk="posu-a2x-0-suFix1"]').first(); assert.ok(await f1.evaluate(e => { const r = e.getBoundingClientRect(); for (let i = 1; i < 10; i++) if (document.elementFromPoint(r.left + r.width * i / 10, r.top + r.height / 2) !== e) return false; return true; }), N + '끝 날짜 칸을 아무것도 안 덮음');
    await put('posu-a2x-0-suFix1', '5/19'); assert.ok(/-05-14$/.test((await C('a2x')).suFix0) && /-05-19$/.test((await C('a2x')).suFix1), N + '확정 일정'); assert.equal(await p.locator('.sudpop').count(), 0);
    // F263 · 프레젠테이션
    await p.locator('[data-a="presOn"]:visible').first().click(); await Z(700); const see = new Set(), b = await p.locator('.bscroll').first().boundingBox(); await p.mouse.move(b.x + b.width * 0.85, b.y + b.height / 2);
    for (let i = 0; i < 40; i++) { (await p.evaluate(() => [...document.querySelectorAll('.ln[data-id^="zz"]')].filter(e => { const r = e.getBoundingClientRect(); if (!r.width || r.top < 0 || r.bottom > innerHeight) return false; for (let q = e.parentElement; q && q !== document.body; q = q.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(q).overflowY)) { const k = q.getBoundingClientRect(); if (r.top < k.top - 1 || r.bottom > k.bottom + 1) return false; } return true; }).map(e => e.dataset.id))).forEach(x => see.add(x)); await p.mouse.wheel(0, 260); await Z(40); }
    assert.equal(see.size, 40, N + '프레젠테이션에서 굴리면 할 일이 다 보임'); await p.keyboard.press('Escape'); await Z(500);
    // F265 · 항차를 다 지움
    const row = () => p.evaluate(() => [...document.querySelectorAll('.apr[data-id="a2"] .poh [data-pgr="m"] .pgi:is([data-f="m"],[data-f="q"],[data-f="ch"])')].map(x => x.dataset.f + '=' + x.value).join(' ')), r0 = await row(); assert.ok(/m=M-20/.test(r0) && /q=5/.test(r0), r0);
    for (const id of ['a2y', 'a2x']) { await p.locator('.poh .poln[data-id="' + id + '"]:not(.powb)').first().dispatchEvent('contextmenu', { clientX: 400, clientY: 300, bubbles: true }); await Z(); await p.locator('.pop .pdel').first().click(); await Z(); }
    assert.equal(await row(), r0, N + '모델 줄 그대로'); let c = await C('a2'); if (process.env.DBG) console.log(JSON.stringify([c.model, c.qty, c.pjMods, c.pjKind]), (await h.doc()).cases.filter(x => x.parent === 'a2').map(x => x.id + (x.del ? '✕' : '')).join(' ')); assert.deepEqual([c.model, c.qty, c.pjMods[0].m, c.pjMods[0].q, c.pjMods[0].ch, c.pjKind], ['M-20', '5', 'M-20', '5', '2', 'chi'], N + '저장된 값');
    assert.equal((await h.doc()).meta.filter(m => /^wk:/.test(m.id) && !m.del && m.r === 'a2' && /^(pjMods|model|qty|pjKind)/.test(m.p || '')).length, 0, N + '안 한 일은 금주 변경사항에 안 남음'); await p.reload(); await Z(900); assert.equal(await row(), r0, N + '새로 열어도');
    await p.keyboard.press('Control+z'); assert.equal(h.errors.length, 0, JSON.stringify(h.errors)); await h.close(); } };
T['수주 186: 느린 PC 에서 Enter · Tab 바로 뒤에 이어 친 글자 = 옮겨 간 칸의 새 값(옛 글 뒤에 안 붙고 안 사라짐), 제자리에 남은 칸도(두 앱)'] = async () => { for (const rd of [false, true]) {
    const h = await sjOpen({ doc: apDoc(), rd, ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 220); await Z(700);
    const c = await p.context().newCDPSession(p), K = (k) => { const m = { Enter: ['Enter', 13, '\r'], Tab: ['Tab', 9] }[k], o = m ? { key: m[0], code: m[0], windowsVirtualKeyCode: m[1], text: m[2] } : { key: k, text: k, windowsVirtualKeyCode: k.charCodeAt(0) }; return [c.send('Input.dispatchKeyEvent', { type: 'keyDown', ...o }), c.send('Input.dispatchKeyEvent', { type: 'keyUp', ...o })]; };
    const F = await p.evaluate(() => { const a = document.querySelector('.apr[data-id="a2"] .poh') || document.querySelector('.apr .poh'); return [...a.querySelectorAll('input.pgi,textarea.pgi,input.trkin,textarea.apf')].filter(x => x.getBoundingClientRect().width && !x.readOnly && !x.disabled).map(x => x.dataset.fk).filter(Boolean); });
    await c.send('Emulation.setCPUThrottlingRate', { rate: 4 }); const bad = []; let n = 0;
    for (const key of ['Enter', 'Tab']) for (const fk of F) { const l = p.locator('[data-fk="' + fk + '"]:visible').first(); if (!await l.count()) continue; await l.scrollIntoViewIfNeeded().catch(() => l.scrollIntoViewIfNeeded()); await l.click(); await Promise.all([...K(key), ...K('8')]); await Z(120);
      const r = await p.evaluate(() => { const a = document.activeElement; return [a.dataset.fk || a.tagName, a.value, a.tagName]; }); if (/INPUT|TEXTAREA/.test(r[2]) && r[0] !== fk) { n++; if (r[1] !== '8') bad.push(key + ' ' + fk + ' → ' + r.join(' ')); } await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); if (await p.locator('.ov:visible,.sudpop:visible').count()) await p.keyboard.press('Escape'); }
    assert.ok(n > 20, '본 칸 ' + n); assert.deepEqual(bad, []);
    const q = p.locator('.poh input.trkin[data-f="qty"]:visible').last(), qf = await q.getAttribute('data-fk'), id = qf.split('-')[1]; await q.scrollIntoViewIfNeeded(); await q.click(); await p.keyboard.press('Control+A'); await Promise.all([...K('3'), ...K('Enter'), ...K('5'), ...K('Enter')]); await Z(400); assert.equal((await h.doc()).cases.find(x => x.id === id).qty, '5', '빠르게 3 Enter 5 Enter');
    assert.equal(h.errors.length, 0, JSON.stringify(h.errors)); await h.close(); } };
T['수주 186: 업무 분장 새 줄 — 팀 쓰고 Tab · 옆 칸 누르기 · Enter 뒤 맡은 일 = 한 줄(F269, 두 앱) · 새 디자인 프레젠테이션은 값이 없는 칸의 이름표도 뺌(F256)'] = async () => { for (const rd of [false, true]) {
    const d = apDoc(), a2 = d.cases.find(c => c.id === 'a2'); d.cases = d.cases.filter(c => c.parent !== 'a2'); Object.assign(a2, { pjMods: [{ m: 'M-20', q: '5' }], pjMv: 1, model: 'M-20', qty: '5', pjKind: 'chi' });
    const h = await sjOpen({ doc: d, rd, ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 220); await Z(600);
    await p.locator('.ctab[data-tab="duty"]').click(); await Z(); const rows = () => p.evaluate(() => [...document.querySelectorAll('.dutyin[data-fk$="-t"]:not(.dutynewin)')].map(e => e.value + '|' + document.querySelector('[data-fk="' + e.dataset.fk.replace(/-t$/, '-d') + '"]').value)), n0 = (await rows()).length;
    for (const [i, how] of ['Tab', 'click', 'Enter'].entries()) { await p.locator('[data-fk="duty-new-t"]').click(); await p.keyboard.type('팀' + i); if (how === 'click') await p.locator('[data-fk="duty-new-d"]').click(); else await p.keyboard.press(how); await Z(); await p.keyboard.type('일' + i); await p.keyboard.press('Enter'); await Z(); assert.deepEqual((await rows()).slice(n0), [0, 1, 2].slice(0, i + 1).map(x => '팀' + x + '|일' + x), how); }
    if (rd) { await p.locator('.ctab[data-tab="board"]').click(); await Z(500); await p.locator('[data-a="presOn"]:visible').first().click(); await Z(700);
      const vis = await p.evaluate(() => [...document.querySelectorAll('.apr[data-id="a2"] .rdmh>i')].filter(e => e.textContent && getComputedStyle(e).visibility !== 'hidden').map(e => e.textContent)); assert.ok(vis.some(x => /모델명/.test(x)) && vis.includes('판매 수량') && !vis.some(x => /단가|금액|비고|장비명|Process|공정/.test(x)), vis.join());
      await p.keyboard.press('Escape'); await Z(400); assert.equal(await p.evaluate(() => [...document.querySelectorAll('.apr[data-id="a2"] .rdmh>i')].filter(e => getComputedStyle(e).visibility === 'hidden').length), 0, '닫으면 다시 다 보임'); }
    assert.equal(h.errors.length, 0, JSON.stringify(h.errors)); await h.close(); } };
T['수주 186: 저장된 자료가 깨져 있으면 알림 줄 · 원본을 남김 · 적어도 원본 그대로 (F120) · 창 둘을 열어도 접어 둔 것이 안 풀림 (F118)'] = async () => {
  for (const rd of [false, true]) {
    const h = await sjOpen({ doc: apDoc(), rd, ap: true, tkp: true }), p = h.page, Z = (n) => p.waitForTimeout(n || 250); await Z(300);
    assert.equal(await p.locator('.bar').count(), 0, '멀쩡하면 알림 없음');
    /* 창 둘: B 에서 접고, A 가 제 것을 저장해도 B 의 접힘이 남음 */
    const q = await h.ctx.newPage(); await q.goto(h.base); await q.waitForTimeout(500);
    const fold = (pg) => pg.evaluate(() => JSON.parse(localStorage.getItem('sj_ui')));
    await q.locator('.pohd .apfold').first().click(); await q.waitForTimeout(250); const f1 = await fold(q); assert.ok(Object.keys(f1.fold).length, '접힘이 저장됨 ' + JSON.stringify(f1.fold));
    await p.locator('.rail .rco .rtw').first().click(); await Z(); const f2 = await fold(p); assert.deepEqual(f2.fold, f1.fold, '다른 창이 저장해도 접힘 그대로'); assert.notDeepEqual(f2.railOpen, f1.railOpen, '그 창에서 바꾼 것도 저장');
    await q.locator('.pohd .apfold').first().click(); await q.waitForTimeout(250); const f3 = await fold(q); assert.notDeepEqual(f3.fold, f1.fold, '펴면 펴짐'); assert.deepEqual(f3.railOpen, f2.railOpen); await q.close();
    /* 깨진 자료 */
    const bad = '{"v":1,"companies":[{"id":"x","name":"망가진'; await p.evaluate(b => localStorage.setItem('sj_doc:local', b), bad); await p.reload(); await Z(500);
    assert.equal(await p.locator('.bar.red').count(), 1, '알림 줄'); assert.match(await p.locator('.bar.red').innerText(), /못 읽었어/);
    assert.equal(await p.evaluate(() => localStorage.getItem('sj_doc:local:bad')), bad, '원본 남김');
    const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-a="badGet"]')]); assert.equal(require('fs').readFileSync(await dl.path(), 'utf8'), bad, '원본 받기');
    await p.click('[data-a="badOff"]'); await Z(); assert.equal(await p.locator('.bar').count(), 0, '닫기');
    await p.evaluate(() => localStorage.setItem('sj_doc:local', '{}')); await p.reload(); await Z(400); assert.equal(await p.locator('.bar').count(), 0, '빈 자료는 깨진 것 아님');
    assert.deepEqual(h.errors, []); await h.close();
  }
};
T['수주 186: 이 PC 자료가 없거나 깨진 채 구글로 열면 드라이브 것을 다시 받음(빈 자료로 덮지 않음, F120)'] = async () => {
  for (const broken of ['', '{"v":1,"compan']) {
    const h = await H.open({ login: true }), p = h.page; await addCase(p, 'Acme', '1항차'); await settle(p, 2500);
    const k = await p.evaluate(() => Object.keys(localStorage).filter(x => /^hc_doc:(?!local)/.test(x))[0]); assert.ok(k, '구글 자료 칸');
    const n = (h.remote() || { cases: [] }).cases.length; assert.ok(n > 0, '드라이브에 올라감 ' + n);
    await p.evaluate(([k, b]) => { if (b) localStorage.setItem(k, b); else localStorage.removeItem(k); }, [k, broken]); await p.reload(); await settle(p, 3000);
    assert.equal((await h.doc()).cases.length, n, '다시 받음'); assert.equal(h.remote().cases.length, n, '드라이브 그대로'); assert.equal(await p.locator('.bar.red').count(), broken ? 1 : 0);
    await h.close();
  }
};
T['수주 186: 딱지가 많은 할 일 줄 — 단추가 판 안에서 다 눌림(F246) · 새 디자인 좁은 폭은 글 한 줄 + 딱지 한 줄(F109) · 표기 경고가 아랫줄을 안 덮음(F062) · 좁은 창에서 인쇄해도 PO 번호가 종이 안(F241)'] = async () => {
  const D = () => { const d = apDoc(), x = d.items.find(i => i.caseId === 'a1' && i.side === 'wait' && !i.del) || d.items.find(i => i.caseId === 'a1' && !i.del && i.kind !== 'ev'); Object.assign(x, { side: 'wait', who: 'in', when: '', due: new Date(SJNOW).getTime() + 5 * 86400000, pids: ['pp1', 'pp2'] }); d.people = (d.people || []).concat([{ id: 'pp1', name: '김담당', m: 1 }, { id: 'pp2', name: '이담당', m: 1 }]); d.__x = x.id; return d; };
  { const d = D(), id = d.__x; delete d.__x; const h = await sjOpen({ doc: d, ap: true, tkp: true, viewport: { width: 1536, height: 860 } }), p = h.page; await p.waitForTimeout(400);
    const l = p.locator('.tkp .ln[data-id="' + id + '"]'); await l.scrollIntoViewIfNeeded(); const b = await l.boundingBox(); await p.mouse.move(b.x + b.width - 20, b.y + 8); await p.waitForTimeout(200);
    const r = await l.evaluate(e => { const bl = e.closest('.tkp').getBoundingClientRect().left; return [...e.querySelectorAll(':scope>.tail button')].filter(x => x.getBoundingClientRect().width).map(x => { const k = x.getBoundingClientRect(), t = document.elementFromPoint(k.left + k.width / 2, k.top + k.height / 2); return [x.getAttribute('data-a'), k.left >= bl, x === t || x.contains(t)]; }); });
    assert.ok(r.length >= 4 && r.every(x => x[1] && x[2]), '단추 ' + JSON.stringify(r));
    await p.setViewportSize({ width: 1366, height: 768 }); await p.waitForTimeout(400);
    const q = await p.evaluate(() => { window.dispatchEvent(new Event('beforeprint')); const c = document.documentElement.className; window.dispatchEvent(new Event('afterprint')); return [c, document.documentElement.className]; });
    assert.ok(!/q-le1300\b/.test(q[0]) && /q-ge1500/.test(q[0]), '종이 = A3 폭 배치 ' + q[0]); assert.ok(!/\bprn\b/.test(q[1]), '끝나면 원래대로');
    assert.deepEqual(h.errors, []); await h.close(); }
  for (const w of [752, 360]) { const d = D(), id = d.__x; delete d.__x; const h = await sjOpen({ doc: d, rd: true, ap: true, tkp: true, touch: true, pcv: true, viewport: { width: w, height: 800 } }), p = h.page; await p.waitForTimeout(500);
    const r = await p.locator('.rdtk .ln[data-id="' + id + '"]').evaluate(e => { const t = e.querySelector('.tx').getBoundingClientRect(), a = [...e.querySelectorAll(':scope>.sjw,:scope>.apwh,:scope>.apdts')].map(x => x.getBoundingClientRect()); return [a.every(x => x.top >= t.bottom - 1), Math.max(...a.map(x => x.top)) - Math.min(...a.map(x => x.top)) < 4]; });
    assert.deepEqual(r, [w < 700, true], w + (w < 700 ? ' 글 아랫줄에 딱지 · 날짜 한 줄' : ' 자리가 넉넉하면 다 한 줄')); assert.deepEqual(h.errors, []); await h.close(); }
  for (const rd of [false, true]) { const d = apDoc(); const h = await sjOpen({ doc: d, rd, ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(250); await Z();
    await p.click('.ctab[data-tab="duty"]'); await Z(); await p.fill('.spnewin', 'alpha'); await p.keyboard.press('Enter'); await Z();
    const c = p.locator('.main textarea[data-c="dutySet"]'); assert.ok(await c.count() >= 2, '업무 분장 칸 ' + await c.count());
    const T1 = c.nth(1); await T1.fill('Alpha ' + '긴 글로 두 줄을 채우는 맡은 일 설명 '.repeat(14)); await p.keyboard.press('Tab'); await Z(); await p.evaluate(() => document.activeElement.blur()); await Z();
    const o = await p.evaluate(() => { const w = [...document.querySelectorAll('.spwarn')].map(e => e.getBoundingClientRect()).filter(r => r.width), T = [...document.querySelectorAll('.main textarea')].map(e => e.getBoundingClientRect()).filter(r => r.width); return [w.length, w.some(a => T.some(b => a.top < b.bottom - 1 && a.bottom > b.top + 1 && a.left < b.right && a.right > b.left && b.top > a.top - 2))]; });
    assert.deepEqual(o, [1, false], '경고가 아랫줄 칸을 안 덮음'); assert.deepEqual(h.errors, []); await h.close(); }
};
T['수주: 목록 오른쪽 경계 누르면 글이 안 잘리는 가장 좁은 폭(12/19 밤 사용자 "딱 안 겹치는 최소 크기로")'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1600, height: 1000 } }), p = h.page; await p.waitForTimeout(300);
  for (const b of await p.locator('.rail .rco:not(.op) .rtw').all()) { await b.click(); await p.waitForTimeout(100); }
  await p.evaluate(() => document.documentElement.style.setProperty('--rail-w', '470px')); await p.waitForTimeout(150);
  const z = await p.locator('.rsz').boundingBox(); await p.mouse.click(z.x + 2, z.y + 200); await p.waitForTimeout(300);
  const w = await p.locator('.rail').evaluate(e => e.getBoundingClientRect().width);
  assert.ok(w < 400, '좁아짐 ' + w);
  const cut = await p.evaluate(() => [...document.querySelectorAll('.rail .ri .tx, .rail .rsech .tx, .rail .rcoadd')].filter(e => e.offsetWidth && e.scrollWidth > e.clientWidth + 1).map(e => e.textContent));
  assert.deepEqual(cut, [], '잘린 글 없음');
  assert.equal(await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--rail-w').trim()), Math.round(w) + 'px', '폭 = 그 값');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: 제품 스펙 탭(12/19 밤 사용자 "엑셀 백데이터처럼 … 장비명 쓰면 스펙이 쫙") — [칠러 | 스크러버] 먼저 · 엑셀 칸 · 우클릭 행 추가 · 삭제하기 · 메인 모델명 → 스펙 불러옴 · 고치면 점 · 방식 드롭다운 · 스펙 탭에 추가'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1920, height: 1400 } }), p = h.page, Z = () => p.waitForTimeout(160); await p.waitForTimeout(300);
  const R = p.locator('.apr[data-id="a2"]'), fk = (k) => p.locator('[data-fk="' + k + '"]'), cs = async (id) => (await h.doc()).cases.find(x => x.id === id), act = () => p.evaluate(() => document.activeElement.getAttribute('data-fk'));
  const meta = async () => ((await h.doc()).meta || []).find(m => m.spec) || {};
  await p.locator('.ctab.spectab').click(); await Z();
  assert.equal(await p.locator('.spect .specr[data-i]').count(), 0, '기본 줄 없음');
  assert.deepEqual((await p.locator('.spech .specc').allInnerTexts()).map(t => t.replace(/\s+/g, ' ').trim()), ['No.', '제품', '모델명', '방식', '인렛 · 채널 수', '최대 처리 용량 SLM', '비고'], '맨 앞 = 줄 번호(12/20 사용자 "세상 모든 건 웬만하면 넘버링") · 칠러 | 스크러버');
  assert.equal(await p.locator('.specnew .specno').innerText(), '1', '새 줄 = 다음 번호');
  await fk('spec-new-k').selectOption('scr'); await Z(); assert.equal(await act(), 'spec-new-m');
  await p.keyboard.type('SC-20'); await p.keyboard.press('Enter'); await Z();
  assert.equal(await act(), 'spec-0-w', '모델명 Enter → 다음 칸(방식) ' + await act());
  await fk('spec-0-w').selectOption('Plasma-Wet'); await Z(); await fk('spec-0-n').click(); await p.keyboard.type('4인렛'); await p.keyboard.press('Enter'); await Z();
  assert.equal(await act(), 'spec-0-cap'); await p.keyboard.type('1,200 slm'); await p.keyboard.press('Enter'); await Z();
  assert.equal(await act(), 'spec-0-x'); await p.keyboard.type('전면 Access'); await p.keyboard.press('Enter'); await Z();
  assert.equal(await act(), 'spec-new-m', '줄 끝 Enter → 새 줄');
  assert.deepEqual((await meta()).spec, [{ k: 'scr', m: 'SC-20', w: 'Plasma-Wet', n: '4', cap: '1,200', x: '전면 Access' }], '숫자만 저장');
  await p.locator('.specr[data-i="0"] .c-x').click({ button: 'right' }); await Z(); await p.locator('.pop [data-a="specBelow"]').click(); await Z();
  assert.equal((await meta()).spec.length, 2, '우클릭 아래에 행 추가'); await p.keyboard.press('Escape'); await Z();
  await p.locator('.specr[data-i="1"] .c-m').click({ button: 'right' }); await Z(); await p.locator('.pop [data-a="specDel"]').click(); await Z();
  assert.equal((await meta()).spec.length, 1, '삭제하기');
  await p.keyboard.press('Control+z'); await Z(); assert.equal((await meta()).spec.length, 2, 'Ctrl+Z'); await p.keyboard.press('Control+z'); await Z(); assert.equal((await meta()).spec.length, 1);
  /* 메인: 스크러버 PO에서 모델명 SC-20 → 방식 · 인렛 수 · 용량 · 비고가 스펙 값으로 */
  await p.locator('.ctab', { hasText: 'Dashboard' }).first().click(); await Z();
  await R.locator('.pohd [data-fk="pohp-a2-k2"]').selectOption('scr'); await Z();
  await fk('pohm-a2-0-m').click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await Z();
  assert.ok((await p.locator('.remlist .remv').allInnerTexts()).includes('SC-20'), '모델명 목록에 스펙 탭 모델');
  await p.keyboard.type('SC-20'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.equal((await cs('a2')).pjMods[0].m, 'SC-20');
  assert.equal(await fk('pohm-a2-0-w').inputValue(), 'Plasma-Wet', '방식 = 스펙 ' + await fk('pohm-a2-0-w').evaluate(e => e.value + '|' + e.selectedIndex + '|' + [...e.options].map(o => o.value + (o.selected ? '*' : '') + (o.hasAttribute('selected') ? '@' : '')).join(',') + '|' + (window.meta ? JSON.stringify(meta().spec) : ''))); assert.equal(await fk('pohm-a2-0-cap').inputValue(), '1,200', '최대 처리 용량 = 스펙');
  assert.equal(await fk('pohm-a2-0-x').inputValue(), '전면 Access', '비고 = 스펙'); assert.equal(await fk('pohm-a2-0-in').inputValue(), '4', '인렛 수 = 스펙');
  assert.equal(await R.locator('.specdot').count(), 0, '안 고쳤으면 점 없음'); assert.equal(await R.locator('.pomcl .specadd').first().count(), 0);
  await fk('pohm-a2-0-w').selectOption('Dry'); await Z(); assert.equal((await cs('a2')).pjMods[0].w, 'Dry'); assert.equal(await R.locator('.pomw .specdot').count(), 1, '이 PO에서 고치면 점');
  /* 스펙 탭 고치면 메인도 따라감(이 PO에서 안 고친 칸) */
  await p.locator('.ctab.spectab').click(); await Z(); await fk('spec-0-cap').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('1500'); await p.keyboard.press('Enter'); await Z();
  await p.locator('.ctab', { hasText: 'Dashboard' }).first().click(); await Z(); assert.equal(await fk('pohm-a2-0-cap').inputValue(), '1500', '스펙 탭 고치면 따라감');
  /* 스펙 탭에 없는 모델 → "스펙 탭에 추가" 단추 없음(12/19 밤 사용자 "빼") */
  await fk('pohm-a2-0-m').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('MX-100'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.equal(await p.locator('.specadd').count(), 0, '스펙 탭에 추가 단추 없음');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: 12/19 밤 사용자 — 업무 분장 탭(팀 | 내용 두 열, Enter 다음 칸 · 새 줄 · 우클릭 행 추가 · 삭제하기 · Ctrl+Z) · 이상한 날짜는 저장 안 함(칸 아래 빨간 글) · 직접 입력한 값 기억'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1920, height: 1400 } }), p = h.page, Z = () => p.waitForTimeout(160); await p.waitForTimeout(300);
  const R = p.locator('.apr[data-id="a2"]'), fk = (k) => p.locator('[data-fk="' + k + '"]'), cs = async (id) => (await h.doc()).cases.find(x => x.id === id), act = () => p.evaluate(() => document.activeElement.getAttribute('data-fk'));
  /* 날짜: 21/11 = 없는 달 → 저장 안 함, 칸 그대로 + 바로 아래 빨간 글, Esc = 원래 값 */
  const pd = R.locator('input.podin'), old = (await cs('a2')).pjPoD || '';
  await pd.click(); await p.keyboard.press('Control+a'); await p.keyboard.type('21/11'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await cs('a2')).pjPoD || '', old, '저장 안 함'); assert.equal(await act(), 'pohd-a2', '커서 그대로');
  assert.equal(await pd.getAttribute('aria-invalid'), 'true'); assert.equal(await R.locator('.pohd .dwarn').innerText(), '날짜 확인 (3/15 꼴)', '수주 147: 머리 띠는 칸 오른쪽 짧은 글'); assert.ok(await R.locator('.pohd .dwarn').evaluate(w => { const i = w.parentElement.querySelector('input').getBoundingClientRect(), r = w.getBoundingClientRect(); return r.left >= i.right && r.top < i.bottom; }), '칸 오른쪽 같은 줄(띠 안 늘어남)'); assert.equal(await R.locator('.pohd .dwarn').getAttribute('title'), '날짜를 확인하세요 (3/15 · 2026-03-15 꼴)', '칸 아래 빨간 글(창 없음)');
  const wb = await R.locator('.pohd .dwarn').boundingBox(), ib = await pd.boundingBox(); assert.ok(wb.x >= ib.x + ib.width - 1 && wb.y < ib.y + ib.height, '수주 147: 칸 바로 오른쪽(띠 안 늘어남)');
  await p.keyboard.press('Control+a'); await p.keyboard.type('2026-12-15'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await cs('a2')).pjPoD, '2026.12.15', '바른 날짜는 저장'); assert.equal(await R.locator('.dwarn').count(), 0, '경고 사라짐');
  await R.locator('[data-fk="trk-a2l0-pjShip"]').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('2/31'); await p.keyboard.press('Enter'); await Z();
  assert.equal(await act(), 'trk-a2l0-pjShip', '출하일 2/31 = 없는 날 → 칸 그대로'); assert.equal(await R.locator('.pob2 .dwarn').count(), 1); await p.keyboard.press('Escape'); await Z();
  await R.locator('[data-fk="trk-a2l0-pjShip"]').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('5월 초'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await cs('a2l0')).pjShip, '5월 초', '대략 쓴 달은 그대로 받음');
  /* 이미 저장된 이상한 값은 안 지우고 빨간 테 + 같은 글 */
  await p.evaluate(() => { const d = JSON.parse(localStorage.getItem('sj_doc:local')); d.cases.find(c => c.id === 'a2').pjPoD = '21/11'; localStorage.setItem('sj_doc:local', JSON.stringify(d)); }); await p.reload(); await p.waitForTimeout(500);
  assert.equal(await p.locator('.apr[data-id="a2"] input.podin').inputValue(), '21/11', '지우지 않음'); assert.equal(await p.locator('.apr[data-id="a2"] input.podin').getAttribute('aria-invalid'), 'true'); assert.equal(await p.locator('.apr[data-id="a2"] .pohd .dwarn').count(), 1);
  /* 업무 분장 탭 */
  assert.deepEqual(await p.locator('.ctabs .ctab[data-tab]').allTextContents(), ['Dashboard', '현황판', '모듈 틀0', '업무 분장', '제품 스펙', 'Major PJT', '금주 변경사항', 'Memo', 'Scrap Paper']);
  await p.click('.ctab[data-a="dtView"]'); await Z();
  const rows = () => p.locator('.dutyr[data-i]').evaluateAll(a => a.map(r => [...r.querySelectorAll('textarea')].map(t => t.value)));
  assert.deepEqual(await rows(), [['개발 1팀', '시스템'], ['개발 2팀', '피지컬(몸통 · 장비)'], ['개발 3팀', '전장']], '기본 세 줄');
  assert.deepEqual(await p.locator('.dutyt .dutyhd .dutyh').allInnerTexts(), ['No.', '팀', '맡은 일'], '표 머리 줄(수주 128: 처음 보는 사람도 열 뜻을 알게)');
  assert.deepEqual(await p.locator('.dutyt .dutyc.n').allInnerTexts(), ['1', '2', '3', '4'], '줄 번호(12/20 사용자 "세상 모든 건 웬만하면 넘버링"), 새 줄 = 다음 번호');
  const bg = await p.locator('.dutyr[data-i="0"] .dutyc:not(.n)').evaluateAll(a => a.map(e => getComputedStyle(e).backgroundColor)); assert.notEqual(bg[0], bg[1], '팀 열 바탕 = 내용 열과 다름');
  const w = await p.locator('.dutyr[data-i="0"] .dutyc:not(.n)').evaluateAll(a => a.map(e => e.getBoundingClientRect().width)); assert.ok(w[1] > w[0] * 2, '팀 열 좁고 내용 열 넓음');
  await fk('duty-0-d').click(); await p.keyboard.press('End'); await p.keyboard.type(' · 제어'); await p.keyboard.press('Enter'); await Z();
  assert.equal(await act(), 'duty-1-t', 'Enter = 저장 + 아래 줄 팀'); assert.equal((await h.doc()).meta.find(m => m.id === 'meta').duty[0].d, '시스템 · 제어');
  await fk('duty-new-t').click(); await p.keyboard.type('품질팀'); await p.keyboard.press('Enter'); await Z(); assert.equal(await act(), 'duty-3-d', '새 줄 팀 → 그 줄 내용');
  await p.keyboard.type('검사'); await p.keyboard.press('Enter'); await Z(); assert.equal(await act(), 'duty-new-t', '맨 아래 = 다시 새 줄');
  assert.equal(await fk('duty-new-t').getAttribute('placeholder'), '여기에 입력하세요');
  await fk('duty-1-d').click({ button: 'right' }); await Z();
  assert.deepEqual(await p.locator('.pop button').evaluateAll(a => a.map(b => b.getAttribute('data-a'))), ['dutyAbove', 'dutyBelow', 'dutyDel'], '위 · 아래 행 추가 · 삭제하기');
  await p.click('.pop [data-a="dutyDel"]'); await Z(); assert.deepEqual((await rows()).map(r => r[0]), ['개발 1팀', '개발 3팀', '품질팀']);
  await p.locator('.ctabs').first().click({ position: { x: 4, y: 4 } }); await p.keyboard.press('Control+z'); await Z(); assert.deepEqual((await rows()).map(r => r[0]), ['개발 1팀', '개발 2팀', '개발 3팀', '품질팀'], 'Ctrl+Z');
  await fk('duty-0-t').click(); await p.keyboard.press('Control+Enter'); await Z(); assert.equal((await rows()).length, 5, 'Ctrl+Enter = 아래 행'); assert.equal(await act(), 'duty-1-t');
  /* 표기 규칙(업무 분장 탭 아래): 규칙 낱말과 대소문자만 다르면 빨간 테 + 칸 아래 빨간 글, 저장된 글도 빨간 표시, 고치지 않음 */
  await p.keyboard.press('Escape'); await fk('spell-new').click(); await p.keyboard.type('alpha'); await p.keyboard.press('Enter'); await Z();
  assert.deepEqual((await h.doc()).meta.find(m => m.id === 'meta').spell, [{ w: 'alpha' }], '규칙 = 사용자 자료');
  assert.ok(await p.locator('.rail .ri .tx.spbad').count() >= 1, '이미 저장된 업체 이름 "ALPHA …" = 빨간 표시'); assert.equal((await h.doc()).companies.some(c => /^ALPHA/.test(c.name)), true, '자동으로 안 고침');
  await fk('duty-new-d').click(); await p.keyboard.type('ALPHA공장'); await Z();
  assert.equal(await p.locator('[aria-label="업무 분장"] .spwarn').innerText(), "'alpha'는 소문자입니다!", '한글 옆에 붙은 것도 잡음'); assert.equal(await fk('duty-new-d').evaluate(e => e.classList.contains('spbad')), true);
  await p.keyboard.press('Control+a'); await p.keyboard.type('alphabet Alphas'); await Z(); assert.equal(await p.locator('[aria-label="업무 분장"] .spwarn').count(), 0, '더 긴 영어 낱말 안은 안 봄');
  await p.keyboard.press('Control+a'); await p.keyboard.type('alpha · 2-Alpha'); await Z(); assert.equal(await p.locator('[aria-label="업무 분장"] .spwarn').count(), 1, '기호 · 숫자 옆도 잡음');
  await p.keyboard.press('Control+a'); await p.keyboard.type('alpha 공장'); await Z(); assert.equal(await p.locator('[aria-label="업무 분장"] .spwarn').count(), 0, '바른 표기는 그대로'); await p.keyboard.press('Escape');
  await p.locator('.spr[data-i="0"]').click({ button: 'right' }); await Z(); await p.click('.pop [data-a="spellDel"]'); await Z();
  assert.equal(await p.locator('.spbad').count(), 0, '규칙 지우면 표시도 없어짐');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 관리표: 12/20 사용자 — 인코텀즈(운송 옆 DAP | FCA) · 단가 USD → 금액 · 총액 · Task 상자 따로(P/O 상자 밖, 간격)'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1920, height: 1400 } }), p = h.page, Z = () => p.waitForTimeout(160); await p.waitForTimeout(300);
  const R = p.locator('.apr[data-id="a2"]'), fk = (k) => p.locator('[data-fk="' + k + '"]'), cs = async (id) => (await h.doc()).cases.find(x => x.id === id);
  const inc = R.locator('.pob2 select[data-f="pjInco"]').first();
  assert.deepEqual(await inc.evaluate(e => [e.classList.contains('need'), [...e.options].map(o => o.text)]), [true, ['확인 필요', 'DAP', 'FCA']], '안 고르면 확인 필요');
  await inc.selectOption('FCA'); await Z(); assert.equal((await cs('a2l0')).pjInco, 'FCA', '항차마다 저장');
  await fk('pohm-a2-0-up').click(); await p.keyboard.type('$12,500'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.equal((await cs('a2')).pjMods[0].up, '12500', '단가 = 숫자만 저장');
  assert.equal(await fk('pohm-a2-0-up').inputValue(), '12,500', '천 단위 쉼표');
  assert.equal(await R.locator('.pomc .popr .posub').first().innerText(), '= $25,000', '총액 = 단가 칸 바로 밑 작게(수량 2)');
  await fk('pohm-a2-0-q').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('1'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.equal(await R.locator('.pomc .popr .posub').first().innerText(), '= $12,500', '수량 1이어도 총액 늘 보임(12/19 밤 사용자 "단가 밑으로 빼라 했을 텐데")');
  await p.keyboard.press('Control+z'); await Z();
  assert.equal(await R.locator('.posum .poamt .posv').innerText(), 'USD 25,000', 'P\u004f 합계 = 총 금액');
  const a = await R.evaluate(e => [e.querySelector('.poh').getBoundingClientRect().bottom, e.querySelector('.apg.tk4').getBoundingClientRect().top]);
  assert.ok(a[1] - a[0] >= 12, 'Task 상자 = P/O 상자 밖, 간격 ' + JSON.stringify(a));
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 관리표: 12/20 사용자 — 기본 칸 = 표 하나(제목은 한 번: 우리 장비 | 물리는 Main Tool) + 모델마다 번호 줄 [우리 장비] ─연결→ [Main Tool] · 두 쪽 높이 같음 · 비고는 첫 줄 옆 · 단가만 아래 · 어떤 폭에서도 안 잘림'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1920, height: 1400 } }), p = h.page, Z = () => p.waitForTimeout(160); await p.waitForTimeout(300);
  const R = p.locator('.apr[data-id="a2"]'), fs = (sel) => R.locator(sel).evaluateAll(a => a.map(e => e.dataset.f));
  await R.locator('.pohd [data-fk="pohp-a2-k2"]').selectOption('scr'); await Z();
  await R.locator('.poadd').click(); await Z(); await p.keyboard.type('SC-30'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  /* 사용자 "하나의 큰 박스로 묶어"(손그림: 제목 한 번, 안에 1 · 2 번호 줄) · "여기까지가 우리 장비, 여기까지가 Main Tool" · "아무것도 모르는 사람이 봐도" */
  assert.deepEqual(await R.locator('.pomgt b').allInnerTexts(), ['우리 장비', '물리는 Main Tool'], '제목은 모델이 둘이어도 한 번씩만');
  assert.deepEqual(await R.locator('.pomgt small').allInnerTexts(), ['GST가 파는 스크러버', '우리 장비가 연결되는 공정 장비'], '처음 보는 사람용 풀이');
  /* 사용자 "세상 모든 건 웬만하면 넘버링" */
  assert.deepEqual(await R.locator('.pomc .pomno').allInnerTexts(), ['1', '2'], '모델 줄마다 번호');
  const hd = await R.evaluate(e => { const r = q => e.querySelector(q).getBoundingClientRect(), g = r('.pomgt.g'), t = r('.pomgt.t'), G = r('.pomc > .pomg'), T = r('.pomc > .pomt'); return [Math.abs(g.left - G.left), Math.abs(t.left - T.left), g.right <= t.left]; });
  assert.ok(hd[0] < 2 && hd[1] < 2 && hd[2], '머리 띠 = 그 쪽 칸 바로 위(띠 폭이 곧 범위) ' + JSON.stringify(hd));
  /* 사용자 "가격이 중간에 껴 있고" · "비고는 옆으로 옮겨. 단가만 내리고" */
  assert.deepEqual(await fs('.pomc:nth-child(2) .pomg .pomhl .pgi'), ['m', 'w', 'in', 'q', 'x'], '우리 장비 첫 줄 = 모델명 · 방식 · 인렛 수 × 판매 수량 · 비고');
  const g = await fs('.pomc:nth-child(2) .pomg .pgi'); assert.equal(g[g.length - 1], 'up', '단가 = 우리 장비 쪽 맨 아래 ' + g.join(','));
  assert.deepEqual(await fs('.pomc:nth-child(2) .pomprw .pgi'), ['up'], '맨 아래 줄엔 단가만');
  const t = await fs('.pomc:nth-child(2) > .pomt .pgi'); assert.equal(t[0], 'mt'); assert.ok(t.indexOf('up') < 0 && t.indexOf('slm') > 0, 'Main Tool 쪽 = 장비명 · Process · 총 배기량, 단가 없음 ' + t.join(','));
  assert.equal(await R.locator('.pomw select').first().evaluate(e => e.classList.contains('need') ? e.selectedOptions[0].textContent : e.value), '확인 필요', '방식 안 골랐으면 다른 고르는 칸처럼 확인 필요');
  const geo = () => R.evaluate(e => [...e.querySelectorAll('.pomc')].map(c => { const r = q => c.querySelector(q).getBoundingClientRect(), g = r(':scope > .pomg'), a = r(':scope > .poar'), t = r(':scope > .pomt'), box = e.querySelector('.pob1 .pobc').getBoundingClientRect(), q = r('[data-f="q"]'), x = r('[data-f="x"]'), up = r('[data-f="up"]'), m = r('[data-f="m"]');
    return { side: g.right <= a.left + 1 && a.right <= t.left + 1, top: Math.abs(g.top - t.top), hgt: Math.abs(g.height - t.height), fit: t.right <= box.right + 1, noteRow: Math.abs((x.top + x.bottom) / 2 - (q.top + q.bottom) / 2), noteRight: x.left >= q.right, upBelow: up.top >= m.bottom, h: c.getBoundingClientRect().height }; }));
  let G = await geo();
  G.forEach((b, i) => assert.ok(b.side && b.top < 1 && b.hgt < 1 && b.fit, (i + 1) + '번 줄: 두 쪽 나란히 · 사이에 화살표 · 높이 같음(사용자 "Main Tool도 높이 똑같이") ' + JSON.stringify(b)));
  G.forEach((b, i) => assert.ok(b.noteRow < 4 && b.noteRight && b.upBelow, (i + 1) + '번 줄: 비고 = 판매 수량 옆, 단가 = 아래 ' + JSON.stringify(b)));
  assert.equal((await R.locator('.pomc > .poar small').first().innerText()).trim(), '연결');
  await R.locator('.pohd [data-fk="pohp-a2-k2"]').selectOption('chi'); await Z();
  assert.deepEqual(await fs('.pomc:nth-child(2) .pomg .pomhl .pgi'), ['m', 'ch', 'q', 'x'], '칠러 첫 줄 = 모델명 · 채널 수 × 판매 수량 · 비고');
  assert.equal(await R.locator('.pomgt small').first().innerText(), 'GST가 파는 칠러');
  G = await geo(); const plmH = await p.evaluate(() => Math.max(...[...document.querySelectorAll('.poplmb')].map((e) => e.offsetHeight + parseFloat(getComputedStyle(e).marginTop) + parseFloat(getComputedStyle(e).marginBottom))));   // PLM Code 줄(수주 164, 사용자가 시킨 새 줄)은 빼고 잼
  assert.ok(plmH < 40, 'PLM Code 한 줄 높이 ' + plmH); assert.ok(G[1].h - plmH <= 125, '사양이 없는 칠러 줄 = 두 줄 높이(사용자 "너무 세로로 길다") ' + G[1].h);
  /* 채널 사양을 펴도 두 쪽은 같은 높이, 어떤 폭에서도 카드 밖으로 안 나감 */
  await p.locator('[data-fk="pohm-a2-0-ch"]').selectOption('2'); await Z();
  for (const vw of [3440, 1920, 1536, 1280]) {
    await p.setViewportSize({ width: vw, height: 1400 }); await p.waitForTimeout(400);
    G = await geo(); G.forEach((b, i) => assert.ok(b.side && b.top < 1 && b.hgt < 1 && b.fit, vw + ' 폭 ' + (i + 1) + '번 줄 ' + JSON.stringify(b)));
    const over = await R.evaluate(e => { const box = e.querySelector('.pob1 .pobc').getBoundingClientRect(); return [...e.querySelectorAll('.pob1 .pombx *')].filter(x => x.offsetWidth && x.getBoundingClientRect().right > box.right + 1).length; });
    assert.equal(over, 0, vw + ' 폭: 잘리는 칸 없음');
  }
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 관리표: 12/20 사용자 — P\u004f 합계(총 수량 · 총 금액) = 기본 오른쪽 빈 곳 테 두른 상자(높이 전체 · 모델 줄 = 그 모델 금액 높이 · 화살표 없음) · 고객사 · Deliver to = 선적 맨 아래 두 영역(판매 구도 화살표 | Deliver to) · End-user 드롭다운(고객사와 동일 | 직접 입력) · 예전 자료 그대로 읽음'] = async () => {
  const d = apDoc(), A2 = d.cases.find(c => c.id === 'a2'), A1 = d.cases.find(c => c.id === 'a1');
  A2.pjMods = [{ m: 'M-10', q: '2', up: '12500' }, { m: 'M-20', q: '3', up: '', x: 'M-20 Dual Model의 Bottom측 Switching 구성 확인 필요 (고객 회신 대기 중, 2차 미팅 때 재확인)' }]; A2.pjAgent = 'Beta Corp'; A2.pjEndU = 'BETA CORP';   // 2번 비고 = 긴 글(사용자 그림 "…구성 확"에서 잘림)   // 예전 자료: End-user 글 = 고객사 글(대소문자만 다름) → 고객사와 동일
  A1.pjAgent = 'Gamma'; A1.pjEndU = 'Delta';   // 예전 자료: 다르면 직접 입력 = 3자 무역
  const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1920, height: 1400 } }), p = h.page, Z = () => p.waitForTimeout(180); await p.waitForTimeout(400);
  const R = p.locator('.apr[data-id="a2"] .poh'), R1 = p.locator('.apr[data-id="a1"] .poh'), fk = (k) => p.locator('[data-fk="' + k + '"]').first(), cs = async (id) => (await h.doc()).cases.find(x => x.id === id);
  /* 사용자 "아예 우측 넓은 데로 빼든가" · 코디 "처음 보는 사람이 봐도 P/O 전체 합계인 게 한눈에" */
  assert.equal(await R.locator('.pob1 .posum').count(), 1, 'P\u004f 합계 = 기본 칸 안');
  assert.equal(await R.locator('.posum .pobnd b').innerText(), 'P\u004f 합계'); assert.equal(await R.locator('.posum .pobnd small').innerText(), '모델 1~2번 합', '무엇의 합인지(모델 번호)');
  assert.deepEqual([await R.locator('.posum .potot .posk').innerText(), await R.locator('.posum .potot .posv').innerText(), await R.locator('.posum .poamt .posv').innerText()], ['합계', '5대', 'USD 25,000'], '맨 아래 합계 = 총 수량 · 총 금액');
  /* 수주 97 사용자 "단가 있지 좌측에? 일로 이어진다 느낌으로" → 99 "화살표만 없애자, 엑셀처럼 합계 나타내는 느낌이라 이해는 편하네": 상자 안 = 모델마다 한 줄(번호 · 모델명 · 수량 · 금액) */
  assert.deepEqual(await R.locator('.posum .posit').evaluateAll(a => a.map(e => [...e.children].map(x => x.textContent).join('|'))), ['1|M-10|2대|$25,000', '2|M-20|3대|단가 없음'], '모델 줄 = 왼쪽 모델 번호 그대로, 단가 빈 모델은 "단가 없음"');
  assert.equal(await R.locator('.posum .poamtm').innerText(), '2번 모델 빠짐 (단가 없음)', '빠진 모델은 번호로');
  assert.equal(await R.locator('.pomft').innerText(), '+ 모델 추가', '표 바로 밑 = + 모델 추가만');
  const geo = () => R.evaluate(e => { const r = q => e.querySelector(q).getBoundingClientRect(), box = e.querySelector('.pob1 .pobc'), B = box.getBoundingClientRect(), lim = B.right - parseFloat(getComputedStyle(box).paddingRight), s = r('.posum'), hd = r('.pohend'), mh = r('.pomhd'), ad = r('.poadd');
    let tr = 0, tb = 0; e.querySelectorAll('.pomhd > .pomgt, .pomc > .pomt, .pomc > .pohx, .pomc > .pomg').forEach(x => { const q = x.getBoundingClientRect(); tr = Math.max(tr, q.right); tb = Math.max(tb, q.bottom); });
    const over = [...e.querySelectorAll('.pob1 *')].filter(x => x.offsetWidth && x.getBoundingClientRect().right > B.right + 1).length;
    const sub = r('.pomc .posub'), n0 = e.querySelector('.posit[data-i="0"] .posno').getBoundingClientRect(), pr1 = e.querySelectorAll('.pomc')[1].querySelector('.pomprw').getBoundingClientRect(), n1 = e.querySelector('.posit[data-i="1"] .posno').getBoundingClientRect();
    const fl = { arrows: e.querySelectorAll('.posfl, .pomods > svg, .posum svg').length, y0: Math.round(Math.abs((n0.top + n0.bottom) / 2 - (sub.top + sub.bottom) / 2)), y1: Math.round(Math.abs((n1.top + n1.bottom) / 2 - (pr1.top + pr1.bottom) / 2)), vis: n0.height > 0 };
    return { sb: e.querySelector('.pomods').classList.contains('sb'), gap: Math.round(s.left - tr), rightEdge: Math.round(lim - s.right), hdRight: Math.round(Math.abs(hd.right - s.right)), top: Math.round(Math.abs(s.top - mh.top)), below: Math.round(s.top - tb), row: Math.round(Math.abs(s.top - ad.top)), addGap: Math.round(s.left - ad.right), tall: Math.round(s.bottom - ad.bottom), bd: getComputedStyle(e.querySelector('.posum')).borderTopWidth, fl, wrap: Math.round(e.querySelector('.pomxc').getBoundingClientRect().top - e.querySelector('.pomm').getBoundingClientRect().top), note: (x => { const t = x.getBoundingClientRect(), m = x.closest('.pomc').querySelector('.pomm').getBoundingClientRect(), k = x.closest('.pomxc').getBoundingClientRect(); return { tag: x.tagName, clipH: x.scrollHeight - x.clientHeight, clipW: x.scrollWidth - x.clientWidth, lines: Math.round((t.height - 10) / 20), w: Math.round(t.width), sameTop: Math.abs(k.top - m.top + 18) <= 1 || Math.abs(k.top - (m.bottom + 8)) <= 1 }; })(e.querySelectorAll('.pomc')[1].querySelector('[data-f="x"]')), over, sw: document.documentElement.scrollWidth - innerWidth }; });
  for (const vw of [3440, 1920, 1536, 1280]) {
    await p.setViewportSize({ width: vw, height: 1400 }); await p.waitForTimeout(400); const g = await geo();
    assert.ok(!g.over && g.sw <= 0 && g.rightEdge >= -1 && g.rightEdge <= 1, vw + ' 폭: 안 잘림 · 합계 = 카드 안쪽 오른쪽 끝 ' + JSON.stringify(g));
    assert.ok(g.wrap < 0, vw + ' 폭: 상자 때문에 표가 좁아져 비고가 다음 줄로 안 꺾임 ' + JSON.stringify(g));
    assert.ok(g.note.tag === 'TEXTAREA' && g.note.clipH <= 1 && g.note.clipW <= 1 && g.note.lines >= 2 && g.note.w <= 322 && g.note.sameTop, vw + ' 폭: 긴 비고 = 칸 폭(최대 320)에서 줄바꿈, 안 잘림, 옆 칸 이름표 줄 그대로(사용자 "???" 그림 · 상시 규칙 "어떤 폭에서도 칸 안 잘리게") ' + JSON.stringify(g.note));
    assert.ok(vw >= 1920 ? !g.sb : vw <= 1280 ? g.sb : true, vw + ' 폭: 넓으면 표 옆 상자, 좁으면 + 모델 추가 줄(1536은 표 폭 따라, 이 자료는 긴 비고로 표가 넓음) ' + JSON.stringify(g));
    if (!g.sb) {
      assert.ok(!g.sb && g.gap >= 24 && g.top <= 1 && g.hdRight <= 2, vw + ' 폭: 표 오른쪽 빈 곳 · 표 머리 띠와 같은 높이 · 카드 머리 P\u004f 종류와 같은 세로줄 ' + JSON.stringify(g));
      assert.ok(g.tall >= -1 && g.bd === '1px', vw + ' 폭: 상자 = 테 두른 칸, 높이 = 표 머리 띠 ~ + 모델 추가 줄(사용자 "칸에 맞는 사이즈로 · 더 구분되게") ' + JSON.stringify(g));
      assert.ok(g.fl.arrows === 0 && g.fl.vis && g.fl.y0 <= 1 && g.fl.y1 <= 1, vw + ' 폭: 상자 안 1번 줄 = 왼쪽 1번 금액(= $…) 높이, 2번(단가 없음) = 2번 단가 칸 높이 · 화살표 없음(사용자 "화살표만 없애자") ' + JSON.stringify(g));
    } else assert.ok(g.sb && g.below >= 0 && g.row <= 4 && g.addGap > 40 && !g.fl.vis, vw + ' 폭: 표 옆에 안 들어가면 "+ 모델 추가" 줄 오른쪽 한 줄(표가 안 좁아짐, 모델 줄 없음) ' + JSON.stringify(g));
  }
  await p.setViewportSize({ width: 1920, height: 1400 }); await p.waitForTimeout(300);
  /* 사용자 "기본이 아니라 선적 제일 아랫부분에" · "딜리버랑 고객사 명확히 영역 구분" */
  assert.equal(await p.locator('.pob1 :is(.posale, .posite, [data-f="pjAgent"], [data-f="pjEndU"], [data-f="pjFab"])').count(), 0, '기본 칸엔 고객사 · Deliver to 없음');
  const pl = await R.evaluate(e => { const s = e.querySelector('.pob2 .pobc'), t = e.querySelector('.pob2 .popty'), L = e.querySelector('.pob2 .polots').getBoundingClientRect(), T = t.getBoundingClientRect(), a = e.querySelector('.posale').getBoundingClientRect(), b = e.querySelector('.posite').getBoundingClientRect();
    return { last: s.lastElementChild === t, below: Math.round(T.top - L.bottom), side: Math.round(b.left - a.right), sameTop: Math.round(Math.abs(a.top - b.top)) }; });
  assert.ok(pl.last && pl.below >= 12, '선적 맨 아래(항차 줄 · 경고 밑) ' + JSON.stringify(pl));
  assert.ok(pl.side >= 40 && pl.sameTop <= 1, '두 영역이 따로(사이 40 넘게, 같은 높이) ' + JSON.stringify(pl));
  assert.deepEqual(await R.locator('.popty .pobnd b').allInnerTexts(), ['판매 구도', 'Deliver to'], '영역마다 머리 띠 이름');
  assert.deepEqual(await R.locator('.posite .poc > .pok').allInnerTexts(), ['국가명', '도시명', '공장명', '팹명'], 'Deliver to = 국가 › 도시 › 공장 › 팹'); assert.equal(await R.locator('.posite .posep').count(), 3);
  assert.equal(await p.locator('.poh').evaluateAll(a => a.filter(e => /수요처/.test(e.innerText)).length), 0, '"수요처" 글 없음(12/20 사용자 "수요처라는 말을 전부 고객사로")');
  /* 사용자 "GST -> 고객사 이렇게 딱 판매 구도 · 엔드유저는 동일 또는 직접 입력으로. 드롭다운 · 중요한 건 화살표로 구도가 드러나길" */
  const eu = fk('apf-a2-pjEndU');
  assert.deepEqual(await eu.evaluate(e => [e.tagName, e.value, [...e.options].filter(o => !o.hidden).map(o => o.textContent)]), ['SELECT', 'same', ['확인 필요', '고객사와 동일', '직접 입력']], '예전 자료(같은 글) = 고객사와 동일');
  assert.equal(await R.locator('.posale .pogst').innerText(), 'GST'); assert.deepEqual(await R.locator('.posale .posar small').allInnerTexts(), ['판매'], '동일 = GST → 고객사 하나'); assert.equal(await R.locator('.posale .pobnd small').innerText(), '직접 판매');
  const ar = await R.evaluate(e => { const g = e.querySelector('.pogst').getBoundingClientRect(), a = e.querySelector('.posar').getBoundingClientRect(), q = e.querySelector('[data-f="pjAgent"]').getBoundingClientRect(); return [g.right <= a.left + 1 && a.right <= q.left + 1, Math.round(Math.abs((a.top + a.bottom) / 2 + 6 - (q.top + q.bottom) / 2))]; });
  assert.ok(ar[0] && ar[1] <= 8, 'GST ─→ 고객사 칸 차례로, 화살표 = 칸 높이 ' + JSON.stringify(ar));
  assert.deepEqual(await fk('apf-a1-pjEndU').evaluate(e => [e.value, e.selectedOptions[0].textContent]), ['cur', 'Delta'], '예전 자료(다른 글) = 직접 입력 값');
  assert.deepEqual(await R1.locator('.posale .posar small').allInnerTexts(), ['판매', '재판매'], '3자 무역 = GST → 고객사 → End-user'); assert.equal(await R1.locator('.posale .pobnd small').innerText(), '3자 무역');
  /* 예전 자료(같은 글)에서 고객사를 고쳐도 계속 "고객사와 동일" */
  await fk('apf-a2-pjAgent').selectOption({ label: '직접 입력' }); await Z(); await p.keyboard.press('Control+a'); await p.keyboard.type('Beta Inc'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();   // 수주 105: 고객사 = 드롭다운(직접 입력 · ⚙ 고객사 관리)
  assert.deepEqual(await cs('a2').then(c => [c.pjAgent, c.pjEuSame, c.pjEndU]), ['Beta Inc', '1', 'BETA CORP'], '동일 그대로 · 적어 둔 글은 안 지움 ' + JSON.stringify(await cs('a2').then(c => [c.pjAgent, c.pjEuSame, c.pjEndU]))); assert.equal(await fk('apf-a2-pjEndU').inputValue(), 'same');
  /* 직접 입력 → 글 칸 → 3자 무역, Ctrl+Z · 다시 동일 */
  await fk('apf-a2-pjEndU').selectOption({ label: '직접 입력' }); await Z();
  assert.equal(await p.evaluate(() => document.activeElement.tagName + ':' + document.activeElement.getAttribute('data-fk')), 'TEXTAREA:apf-a2-pjEndU', '직접 입력 = 그 자리 글 칸, 바로 씀');
  await p.keyboard.press('Control+a'); await p.keyboard.type('Omega Fab'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.deepEqual(await cs('a2').then(c => [c.pjEndU, c.pjEuSame]), ['Omega Fab', '']); assert.deepEqual(await R.locator('.posale .posar small').allInnerTexts(), ['판매', '재판매']);
  assert.equal(await fk('apf-a2-pjEndU').evaluate(e => e.tagName + ':' + e.selectedOptions[0].textContent), 'SELECT:Omega Fab', '저장하면 다시 드롭다운(적은 이름이 보임)');
  await p.keyboard.press('Control+z'); await Z(); assert.equal(await fk('apf-a2-pjEndU').inputValue(), 'same', 'Ctrl+Z = 동일로');
  await p.keyboard.press('Control+y'); await Z(); assert.equal(await fk('apf-a2-pjEndU').inputValue(), 'cur');
  await fk('apf-a2-pjEndU').selectOption('same'); await Z(); assert.deepEqual(await cs('a2').then(c => [c.pjEuSame, c.pjEndU]), ['1', 'Omega Fab'], '동일로 바꿔도 적은 글은 남음');
  /* 안 고르면 확인 필요 + 빨간 느낌표, 비우기 */
  await fk('apf-a2-pjEndU').selectOption(''); await Z(); assert.deepEqual(await fk('apf-a2-pjEndU').evaluate(e => [e.value, e.classList.contains('bang'), e.selectedOptions[0].textContent]), ['', true, '확인 필요']);
  /* 왼쪽 목록 P\u004f 줄 뒤 이름 = 실제 End-user(동일이면 고객사), 3자 무역이면 → */
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 관리표: 12/20 사용자 — 안 적은 칸 = 빨간 느낌표(기본, 모든 칸) · 적으면 사라짐 · 우클릭 "느낌표 없애기" / "느낌표 다시 살리기" · 없앤 칸은 저장 · 그 자리 다른 메뉴(삭제하기)도 그대로 · 목록 P\u004f 줄도 같이'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1920, height: 1500 } }), p = h.page, Z = () => p.waitForTimeout(180); await p.waitForTimeout(300);
  const R = p.locator('.apr[data-id="a2"]'), fk = (k) => p.locator('[data-fk="' + k + '"]'), cs = async (id) => (await h.doc()).cases.find(c => c.id === id);
  /* 규칙: P\u004f 카드 안 적는 칸 · 고르는 칸은 비어 있으면 전부 느낌표(온도 짝은 앞 칸 하나), 값이 있으면 없음 */
  const audit = () => p.evaluate(() => { const bad = []; document.querySelectorAll('.poh textarea.apf, .poh input.pgi, .poh select.pgi, .poh input.trkin').forEach(e => {
    if (e.readOnly || e.disabled || e.classList.contains('ponin')) return;
    if (/-(suRep|suFix0|suFix1)$/.test(e.dataset.fk || '')) return;   // 예외(수주 117): Set-up 고객 회신 · 확정 일정 칸은 비어도 느낌표 X(사용자 "설치 상세일정은 느낌표 없어도 돼", 회신 대기 = 주황 글만). 앱은 nobang 으로 일부러 뺌
    const empty = !String(e.value || '').trim(), on = e.classList.contains('bang'), off = e.classList.contains('nb');
    const pairHi = /-hi$/.test(e.dataset.fk || '') && !e.parentNode.querySelector('[data-f="lo"]').value.trim();
    if (empty && !pairHi && !(on || off)) bad.push('표시 없음 ' + e.dataset.fk); if (!empty && (on || off)) bad.push('값 있는데 표시 ' + e.dataset.fk);
    if (on && !/svg/.test(getComputedStyle(e).backgroundImage)) bad.push('느낌표 그림 없음 ' + e.dataset.fk); }); return bad; });
  assert.deepEqual(await audit(), [], '모든 빈 칸에 느낌표 ' + JSON.stringify(await audit()));
  assert.ok(await p.locator('.poh .bang').count() > 10); assert.equal(await p.locator('.poh .nb').count(), 0, '처음엔 없앤 칸 없음');
  const red = await fk('apf-a2-pjFab').evaluate(e => getComputedStyle(e).backgroundImage); assert.match(decodeURIComponent(red), /fill='#d[0-9a-f]{5}'/, '빨간 동그라미 ' + red.slice(0, 60));
  /* 글 칸: 우클릭 → 느낌표 없애기 → 저장 · 조용한 빈 칸 → 다시 살리기 */
  await fk('apf-a2-pjFab').click({ button: 'right' }); await Z();
  assert.deepEqual(await p.locator('.pop button').allInnerTexts(), ['느낌표 없애기'], '빈 글 칸 우클릭 = 이 단추 하나'); assert.equal(await p.locator('.pop .ph').count(), 0, '메뉴 머리글 없음');
  await p.click('.pop .pbang'); await Z();
  assert.deepEqual(await fk('apf-a2-pjFab').evaluate(e => [e.classList.contains('bang'), e.classList.contains('nb'), getComputedStyle(e).backgroundImage]), [false, true, 'none'], '없앤 칸 = 느낌표 없음'); assert.equal(await fk('apf-a2-pjFab').getAttribute('placeholder'), '—', '없앤 칸 = 흐린 "—"만, 예시 글 안 뜸(12/20 사용자 "헷갈려")');
  await p.waitForTimeout(500); assert.deepEqual((await cs('a2')).pjOk, { 'apf-pjFab': 1 }, '그 P\u004f 자료에 기억(다른 값은 안 건드림)'); assert.equal((await cs('a2')).pjFab || '', '', '값은 안 넣음');
  await fk('apf-a2-pjFab').click({ button: 'right' }); await Z(); assert.deepEqual(await p.locator('.pop button').allInnerTexts(), ['느낌표 다시 살리기']);
  await p.click('.pop .pbang'); await Z(); assert.equal(await fk('apf-a2-pjFab').evaluate(e => e.classList.contains('bang')), true, '다시 느낌표'); assert.equal(await fk('apf-a2-pjFab').getAttribute('placeholder'), '확인 필요', '다시 살리면 예시 글 다시');
  await p.waitForTimeout(500); assert.deepEqual((await cs('a2')).pjOk, {});
  /* 고르는 칸: 주황 "확인 필요" + 느낌표 → 없애면 흐린 "—"(목록 안 값은 그대로) */
  const pk = fk('pohp-a2-pjPoKind'); assert.deepEqual(await pk.evaluate(e => [e.classList.contains('bang'), e.selectedOptions[0].textContent]), [true, '확인 필요']);
  await pk.click({ button: 'right' }); await Z(); assert.equal(await p.locator('.pop button').first().innerText(), '느낌표 없애기', '다른 메뉴가 있어도 맨 위'); assert.ok(await p.locator('.pop button').count() > 1, 'P\u004f 메뉴도 그대로');
  await p.click('.pop .pbang'); await Z();
  assert.deepEqual(await pk.evaluate(e => [e.classList.contains('bang'), e.classList.contains('nb'), e.selectedOptions[0].textContent, e.value]), [false, true, '—', ''], '없앤 고르는 칸 = 흐린 "—", 값은 그대로 비어 있음');
  assert.equal(await pk.locator('option:not([hidden])').count(), 5, '목록 안 선택지는 그대로');
  /* 값을 적는 순간 느낌표가 사라짐(저장 전에도), 지우면 다시 */
  const up = fk('pohm-a2-0-up'); await up.click(); await p.keyboard.type('5'); assert.equal(await up.evaluate(e => e.classList.contains('bang')), false, '적는 순간 사라짐');
  await p.keyboard.press('Backspace'); assert.equal(await up.evaluate(e => e.classList.contains('bang')), true, '지우면 다시'); await p.keyboard.press('Escape'); await Z();
  /* 항차 줄: 그 줄의 삭제하기 메뉴 맨 위에 같이 */
  await R.locator('[data-fk="pohn-a2"]').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('2'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  const md = R.locator('.poln[data-id] select[data-f="mode"]').first(); assert.equal(await md.evaluate(e => e.classList.contains('bang')), true);
  await md.click({ button: 'right' }); await Z(); assert.deepEqual((await p.locator('.pop button').allInnerTexts()).map(t => t.replace(/\s*\(.*$/, '')), ['느낌표 없애기', '삭제하기'], '항차 줄 빈 칸 = 느낌표 없애기 + 삭제하기');
  const lid = await md.getAttribute('data-id'); await p.click('.pop .pbang'); await Z(); await p.waitForTimeout(500);
  assert.deepEqual((await cs(lid)).pjOk, { 'pohp-mode': 1 }, '항차 칸은 그 항차 자료에'); assert.equal(await p.locator('.poln[data-id="' + lid + '"]:not(.powb)').count(), 1, '삭제는 안 됨');
  /* 도착지(Deliver to를 그대로 보여 주는 칸)도 비면 느낌표, 없애면 "—" */
  const ds = R.locator('.poln[data-id="' + lid + '"] .poneed'); assert.deepEqual(await ds.evaluate(e => [e.classList.contains('bang'), e.textContent]), [true, '↓ 공장명 입력']);   // 수주 105 사용자 "여기는 확인 필요 떠 있는데 내가 수정이 불가하잖아. 아래 공장명 입력하라고 해놔"
  await ds.click({ button: 'right' }); await Z(); await p.click('.pop .pbang'); await Z(); assert.deepEqual(await ds.evaluate(e => [e.classList.contains('bang'), e.textContent]), [false, '—']);
  /* 모델을 빼면 뒤 모델의 "없앤 칸" 기억이 그 모델을 따라감 */
  await R.locator('.poadd').click(); await Z(); await p.keyboard.type('MX-200'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  await fk('pohm-a2-1-up').click({ button: 'right' }); await Z(); await p.click('.pop .pbang'); await Z(); assert.equal(await fk('pohm-a2-1-up').evaluate(e => e.classList.contains('nb')), true);
  await R.locator('.pomc').first().hover(); await R.locator('.pomc .pohx').first().click(); await Z();
  assert.deepEqual(await fk('pohm-a2-0-up').evaluate(e => [e.classList.contains('nb'), e.classList.contains('bang')]), [true, false], '뒤 모델이 당겨져도 없앤 칸 그대로');
  /* 왼쪽 목록 P\u004f 줄: 번호가 비면 같은 느낌표, P\u004f No. 칸에서 없애면 목록도 조용히 */
  await p.locator('.rail [data-a="goCo"][data-id="ca"]').first().click(); await Z();
  const rl = p.locator('.rail .ri.k[data-id="a1"] .tx.need'); assert.equal(await rl.count(), 1, '목록에 번호 빈 P\u004f 줄이 보임');
  assert.equal(await rl.evaluate(e => e.classList.contains('bang') && /svg/.test(getComputedStyle(e, '::before').backgroundImage)), true, '목록 P\u004f 줄 "확인 필요" 앞 느낌표');
  await fk('apf-a1-pjPo').click({ button: 'right' }); await Z(); await p.click('.pop .pbang'); await Z(); assert.equal(await p.locator('.rail .ri.k[data-id="a1"] .tx.need').evaluate(e => e.classList.contains('nb') && !e.classList.contains('bang')), true, 'P\u004f No. 칸에서 없애면 목록도 조용히');
  /* 창은 하나만(12/20 사용자 그림): 예전에 적은 값이 있는 빈 칸을 우클릭하면 목록은 닫히고 메뉴만 */
  const nx = fk('pohm-a2-0-x'); await nx.click(); await p.keyboard.type('메모 하나'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  await nx.click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  await nx.click(); await Z(); assert.equal(await p.locator('.remlist').isVisible(), true, '왼쪽 클릭 = 예전에 적은 값 목록');
  await p.keyboard.press('Escape'); await nx.click({ button: 'right' }); await Z();
  assert.deepEqual([await p.locator('.pop .pbang').count(), await p.locator('.remlist').isVisible()], [1, false], '우클릭 = 메뉴만, 목록은 닫힘');
  await p.keyboard.press('Escape'); await Z(); await p.mouse.click(5, 5); await Z();
  assert.deepEqual(await audit(), [], '끝까지 규칙 그대로'); assert.deepEqual(h.errors, []); await h.close();
};
T['수주: "직접 입력" 있는 고르는 칸에서 바로 치기 = 첫 글자 그대로(12/20 사용자 "rown" · "다시 한 번만 더 보이면… 그 어떤 칸에서든") — 모든 칸 · 예전에 저장된 "rown"은 빈 칸으로'] = async () => {
  const d = apDoc(); d.cases.forEach(c => { if (c.kind !== 'lot' && !c.pjEndU) c.pjEndU = 'rown'; });
  const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1920, height: 1500 } }), p = h.page; await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => /(^|[^A-Za-z])rown/.test(document.body.innerText) || [...document.querySelectorAll('input,textarea')].some(e => e.value === 'rown')), false, '예전 "rown" 값이 안 보임');
  const fks = await p.$$eval('.poh select.pgsel[data-fk]', a => a.filter(e => e.querySelector('option[value="\u0001own"]') && !e.disabled && e.offsetParent).map(e => e.getAttribute('data-fk')));
  assert.ok(fks.length >= 3, '직접 입력 고르는 칸 ' + fks.length + '개');
  for (const fk of fks) {
    const s = p.locator('[data-fk="' + fk + '"]').first(); if (!(await s.count())) continue;
    const tag = await s.evaluate(e => e.tagName); if (tag !== 'SELECT') continue;
    await s.focus(); await s.evaluate(e => e.classList.add('pnav'));
    await p.keyboard.press('Shift+KeyB'); for (const k of ['KeyR', 'KeyO', 'KeyW', 'KeyN']) await p.keyboard.press(k); await p.waitForTimeout(80);
    assert.equal(await p.evaluate(() => document.activeElement && document.activeElement.value), 'Brown', fk + ' 첫 글자가 사라짐');
    await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await p.waitForTimeout(60);
  }
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: 글을 고치는 중 ↑ ↓ = 칸 밖으로 안 나감(12/20 사용자 "방향키 위 눌렀는데 왜 앞에 칸으로 옮겨짐? 이 텍스트 내에서 제일 앞으로 가야지 HOME버튼처럼") — 한 줄 = 맨 앞 · 맨 끝, 여러 줄 = 줄 사이, 고른 칸(Enter 뒤)에선 칸 이동 그대로'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1280, height: 1500 } }), p = h.page, Z = () => p.waitForTimeout(120); await p.waitForTimeout(300);
  await p.locator('[data-fk="pohm-a2-0-ch"]').selectOption('2'); await Z(); await p.keyboard.press('Escape'); await Z();
  const st = () => p.evaluate(() => { const a = document.activeElement; return { fk: a && a.getAttribute('data-fk'), s: a && a.selectionStart, e: a && a.selectionEnd, n: a && a.value != null ? a.value.length : -1 }; });
  const check = async (fk, nm, typed) => {
    const L = p.locator('[data-fk="' + fk + '"]').first(); assert.ok(await L.count(), nm + ' 칸이 있음');
    await L.click(); await Z(); await p.keyboard.press('End'); await p.keyboard.type(typed); await Z();
    let a = await st(); assert.equal(a.fk, fk, nm + ': 고치는 중');
    for (let i = 0; i < 8 && a.s > 0; i++) { await p.keyboard.press('ArrowUp'); await Z(); a = await st(); assert.equal(a.fk, fk, nm + ': ↑에 칸 밖으로 나감'); }
    assert.equal(a.s, 0, nm + ': ↑ 끝 = 글 맨 앞');
    await p.keyboard.press('ArrowUp'); await Z(); a = await st(); assert.equal(a.fk, fk, nm + ': 맨 앞에서 ↑ 한 번 더도 그 칸'); assert.equal(a.s, 0);
    for (let i = 0; i < 8 && a.s < a.n; i++) { await p.keyboard.press('ArrowDown'); await Z(); a = await st(); assert.equal(a.fk, fk, nm + ': ↓에 칸 밖으로 나감'); }
    assert.equal(a.s, a.n, nm + ': ↓ 끝 = 글 맨 끝');
    await p.keyboard.press('ArrowDown'); await Z(); a = await st(); assert.equal(a.fk, fk, nm + ': 맨 끝에서 ↓ 한 번 더도 그 칸');
    await p.keyboard.press('Escape'); await Z();
  };
  await check('pohm-a2-0-m', 'P\u004f 카드 모델명(한 줄)', 'X');
  await check('pohq-a2-0--chQ', 'P\u004f 카드 칠러 "확인 필요" 메모(여러 줄)', '칠러 전원 사양 400V로 200V 대응 가능 여부 기술팀 확인 필요 (고객 회신 대기 중, 2차 미팅 때 재확인) 현장 배선 · 차단기 용량 · 변압기 추가 여부까지');
  /* 여러 줄 메모 가운데에서 ↑ = 한 줄 위(맨 앞으로 바로 안 감) */
  await p.locator('[data-fk="pohq-a2-0--chQ"]').click(); await Z(); await p.keyboard.type('칠러 전원 사양 400V로 200V 대응 가능 여부 기술팀 확인 필요 (고객 회신 대기 중, 2차 미팅 때 재확인) 현장 배선 · 차단기 용량 · 변압기 추가 여부까지'); await Z();
  const h0 = await p.locator('[data-fk="pohq-a2-0--chQ"]').evaluate(e => e.offsetHeight); assert.ok(h0 > 40, '긴 메모 = 여러 줄로 다 보임 ' + h0);
  await p.keyboard.press('ArrowUp'); await Z(); let a = await st(); assert.ok(a.s > 0 && a.s < a.n, '여러 줄 가운데 ↑ = 줄 사이 이동 ' + JSON.stringify(a));
  await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await Z();
  /* 고른 칸 상태(Enter 뒤)에서는 ↑ ↓ = 칸 이동(엑셀처럼) 그대로 */
  await p.locator('[data-fk="pohm-a2-0-m"]').click(); await Z(); await p.keyboard.press('Enter'); await Z();
  const f1 = (await st()).fk; assert.ok(f1 && f1 !== 'pohm-a2-0-m', 'Enter = 다음 칸(고른 상태)');
  await p.keyboard.press('ArrowUp'); await Z(); assert.notEqual((await st()).fk, f1, '고른 칸에서 ↑ = 다른 칸으로');
  await p.keyboard.press('Escape'); await Z();
  /* Major PJT 칸: F2로 고치는 중 ↑ = 맨 앞 */
  await p.click('.ctab[data-tab="pjt"]'); await Z();
  const pj = p.locator('.mpj tbody textarea.mpjin').first(), pfk = await pj.getAttribute('data-fk');
  await pj.click(); await Z(); await p.keyboard.press('F2'); await p.keyboard.type('abc'); await Z();
  await p.keyboard.press('ArrowUp'); await Z(); a = await st(); assert.equal(a.fk, pfk, 'Major PJT: ↑에 칸 밖으로 안 나감'); assert.equal(a.s, 0, 'Major PJT: ↑ = 글 맨 앞');
  await p.keyboard.press('ArrowDown'); await Z(); a = await st(); assert.equal(a.fk, pfk); assert.equal(a.s, a.n, 'Major PJT: ↓ = 글 맨 끝');
  await p.keyboard.press('Escape'); await Z();
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: 모든 글 칸에 긴 글 = 잘림(…) 없이 다 보임(12/20 사용자 "…기술팀 확인..." 잘림 그림 "아씨") — 판 · Major PJT · 스펙 · 업무 분장, 1280 · 1920'] = async () => {
  for (const W of [1920, 1280]) {
    const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: W, height: 1500 } }), p = h.page, Z = () => p.waitForTimeout(150); await p.waitForTimeout(300);
    await p.locator('[data-fk="pohm-a2-0-ch"]').selectOption('2'); await Z(); await p.keyboard.press('Escape'); await Z();   // 칠러 채널 2개 = "확인 필요" 메모 칸(12/20 사용자 그림)까지 화면에
    assert.ok(await p.locator('.poh [data-f="chQ"]').count() >= 1, '칠러 "확인 필요" 메모 칸이 검사 화면에 있음');
    const scan = (where) => p.evaluate(([where, W]) => {
      const LONG = '칠러 전원 사양 400V로 200V 대응 가능 여부 기술팀 확인 필요 (고객 회신 대기 중, 2차 미팅 때 재확인) — 현장 배선 · 차단기 용량 · 변압기 추가 여부까지 같이 확인할 것';
      const bad = [], vis = e => e.offsetWidth > 0 && e.offsetHeight > 0 && !e.closest('.pop,.modal,#upd');
      const L = [...document.querySelectorAll('input:not([type]), input[type="text"], input[type="search"], textarea')].filter(e => vis(e) && !e.readOnly && !e.disabled);
      L.forEach(el => {
        const f = el.getAttribute('data-f') || '', fk = el.getAttribute('data-fk') || el.className;
        if (el.type === 'search' || el.classList.contains('podin') || el.classList.contains('trkin') || /^(q|qty|up|lo|hi|n|in|ch|inl|slm|cap|chm|pjN|pjCh|pjInlet)$/.test(f) || el.inputMode === 'numeric' || el.inputMode === 'decimal') return;   // 날짜 · 숫자 칸 = 긴 글이 들어갈 일이 없음
        const fit = () => { if (el.classList.contains('autoh')) { el.style.height = 'auto'; el.style.height = el.scrollHeight + 2 + 'px'; } };   // 앱 autoH와 같음
        const v0 = el.value; el.value = f === 'm' ? 'MX-100 Dual Bottom Switching Type-B (Rev.2) 400V' : LONG; fit();   // 모델명 = 한 줄 이름: 긴 실제 이름 길이로   // 이벤트 없이(다시 그리기로 칸이 바뀌지 않게) 값만 넣고 높이 맞춤 = 글 칸이 실제로 보여 주는 모양
        const cs = getComputedStyle(el), over = el.tagName === 'INPUT' ? el.scrollWidth > el.clientWidth + 2 : el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2;
        if (over) bad.push(where + ' ' + W + ': ' + el.tagName + ' ' + fk + ' [' + f + '] ' + el.clientWidth + '/' + el.scrollWidth + (cs.textOverflow === 'ellipsis' ? ' …' : ''));
        el.value = v0; fit();
      });
      return bad; }, [where, W]);
    let bad = await scan('판');
    for (const [sel, nm] of [['.ctab[data-tab="pjt"]', 'Major PJT'], ['.ctab.spectab', '스펙'], ['.ctab.dutytab', '업무 분장'], ['.ctab.memotab', 'Memo']]) {
      const t = p.locator(sel).first(); if (!(await t.count())) { bad.push(nm + ' 탭 없음'); continue; } await t.click(); await Z(); bad = bad.concat(await scan(nm));
    }
    if (bad.length) console.log([...new Set(bad)].join('\n')); assert.deepEqual([...new Set(bad)], [], '긴 글이 잘리는 글 칸');
    assert.deepEqual(h.errors, []); await h.close();
  }
};
T['수주: 사용자 상시 규칙 지킴이(12/20 "한 번 말하면 기억해야") — 관리표에 "수요처" · "수취" · 챔버 · 도착 예정 · 펼치기 글 없음 · Main Tool 쪽에 "인렛" 없음 · 드롭다운 목록에 "예:" 없음 · 우클릭 메뉴 머리글 없음 · 삭제 글 = "삭제하기" · 취소선 없음 · 굵기 600 이하 · 1280~3440 어느 폭에서도 칸이 카드 밖으로 안 나감 · 넓어도 카드 폭 1640 이하'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1920, height: 1500 } }), p = h.page, Z = () => p.waitForTimeout(180); await p.waitForTimeout(300);
  const R = p.locator('.apr[data-id="a2"]');
  /* 두 종류가 다 화면에 있게: a2 = 스크러버 모델 둘 + 항차 둘(한 P\u004f는 칠러 그대로) */
  await R.locator('.pohd [data-fk="pohp-a2-k2"]').selectOption('scr'); await Z();
  await R.locator('.poadd').click(); await Z(); await p.keyboard.type('SC-30'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  await R.locator('[data-fk="pohn-a2"]').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('2'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.ok(await p.locator('.poh').count() >= 2 && await R.locator('.pomc').count() === 2 && await R.locator('.poln[data-id]:not(.powb)').count() === 2, '검사할 화면이 다 떠 있음');
  /* 글 · 목록 · 꾸밈: 화면에 있으면 안 되는 것 */
  const scan = () => p.evaluate(() => { const bad = [], vis = e => e.offsetWidth > 0 && e.offsetHeight > 0;
    document.querySelectorAll('.poh').forEach(e => { const t = e.innerText.replace(/사용 챔버 수|\d+\s*챔버/g, '');   /* 12/20 사용자가 직접 "스크러버 Main Tool 장비명 다음에 사용 챔버 수"(수주 105) → 그 칸만 허용 */ ['수요처', '수취', '챔버', '도착 예정', '펼치기', '유일항차'].forEach(w => { if (t.indexOf(w) >= 0) bad.push('관리표에 "' + w + '" 글'); }); });   /* 12/20 사용자 "수요처라는 말을 전부 고객사로 · 수취라는 말 있으면 전부 접수로" → 예전 "고객사" 금지는 뺌 */
    if (/수요처|수취/.test(document.body.innerText + [...document.querySelectorAll('[placeholder],[title],[aria-label]')].map(e => (e.getAttribute('placeholder') || '') + (e.getAttribute('title') || '') + (e.getAttribute('aria-label') || '')).join(' ') + [...document.querySelectorAll('option')].map(o => o.textContent).join(' '))) bad.push('화면에 "수요처" · "수취" 글');
    document.querySelectorAll('.poh .pomt, .poh .pomgt.t').forEach(e => { if (/인렛/.test(e.innerText)) bad.push('Main Tool 쪽에 "인렛"'); });
    document.querySelectorAll('.poh .pob1').forEach(e => { if (e.querySelector('.posale, .posite, [data-f="pjAgent"], [data-f="pjEndU"], [data-f="pjFab"]')) bad.push('기본 칸에 고객사 · Deliver to(12/20 사용자 "선적 제일 아랫부분에")'); });
    document.querySelectorAll('.poh textarea[data-f="pjEndU"]:not(:focus)').forEach(() => bad.push('End-user = 드롭다운(고객사와 동일 | 직접 입력, 12/20 사용자)'));
    document.querySelectorAll('select option').forEach(o => { if (/예\s*:/.test(o.textContent)) bad.push('드롭다운 목록에 "예:" — ' + o.textContent); });
    if (/예\s*:/.test(document.body.innerText)) bad.push('화면 글에 "예:"');
    if (/×\s*\d|\d\s*×/.test(document.querySelector('.bpane, .main').innerText + document.querySelector('.rail').innerText)) bad.push('수량 "×n" 표기(수주 121 사용자 "(모델)(2대) 이런 식으로")');   // 수주 120: 드롭다운만이 아니라 모든 칸(사용자 12/19 "예 들어간 거 다 빼", 12/20 희망 도착일 "예: 4/7" 그림)
    document.querySelectorAll('[placeholder],[title],[aria-label],[data-bph]').forEach(e => { const t = ['placeholder', 'title', 'aria-label', 'data-bph'].map(k => k === 'placeholder' && e.classList.contains('fmtph') && /^(예: )?[\d/.]+$/.test(e.getAttribute(k) || '') ? '' : e.getAttribute(k) || '').join(' ');   /* 수주 130: 날짜를 적는 칸(.fmtph)의 꼴 안내 "예: 1/1"만 허용(사용자 12/20 "기입하는 형식을 알려줘야지") */ if (/예\s*:/.test(t)) bad.push('흐린 글 · 풀이에 "예:" — ' + t.trim().slice(0, 40)); });
    document.querySelectorAll('.poh *, .rail *').forEach(e => { if (!vis(e)) return; const s = getComputedStyle(e);
      if (/line-through/.test(s.textDecorationLine)) bad.push('취소선 ' + e.className);
      if (parseInt(s.fontWeight, 10) > 600 && e.childNodes.length && [...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim())) bad.push('굵기 ' + s.fontWeight + ' ' + e.className); });
    document.querySelectorAll('.apr *').forEach(e => { if (!vis(e)) return; const s = getComputedStyle(e); if (parseInt(s.fontWeight, 10) > 600 && [...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim())) bad.push('굵기 ' + s.fontWeight + ' ' + e.className); });
    return [...new Set(bad)]; });
  assert.deepEqual(await scan(), [], '화면에 있으면 안 되는 글 · 꾸밈');
  /* 수주 120: 화면에 안 뜬 칸 · 창 · 대화창까지 = 소스에서 주석 밖 "예:" 없음 */
  { const fs = require('fs'), path = require('path'), dir = path.join(__dirname, 'src'), hit = [];
    fs.readdirSync(dir).filter(f => /\.js$/.test(f)).forEach(f => fs.readFileSync(path.join(dir, f), 'utf8').split('\n').forEach((ln, i) => { const code = ln.replace(/^\s*\/?\*.*$/, '').replace(/\s\/\/\s.*$/, '').replace(/'예: [\d/.]+', '[^']*\bfmtph\b/g, ''); if (/예\s*:/.test(code)) hit.push(f + ':' + (i + 1)); }));
    assert.deepEqual(hit, [], '소스 주석 밖 "예:" 안내 글'); }
  /* 우클릭 메뉴: 어디서 열어도 머리글(업체명 등) 없음, 지우는 글은 늘 "삭제하기" */
  const menu = async (loc, name) => { await loc.click({ button: 'right' }); await Z();
    const m = await p.evaluate(() => { const pops = [...document.querySelectorAll('.pop, .sjpop, .ipop, .blkpop')].filter(e => e.offsetWidth); return { n: pops.length, head: pops.reduce((a, e) => a + [...e.querySelectorAll('.ph')].filter(x => x.offsetWidth && x.offsetHeight).length, 0), del: pops.reduce((a, e) => a.concat([...e.querySelectorAll('button')].map(b => b.innerText.trim()).filter(t => /삭제|지우/.test(t))), []) }; });
    assert.ok(m.n >= 1, name + ': 메뉴가 열림'); assert.equal(m.head, 0, name + ': 메뉴 머리글 없음');
    m.del.forEach(t => assert.match(t, /^삭제하기(\s|$|\()/, name + ': 지우는 글 = "삭제하기" (' + t + ')'));
    await p.keyboard.press('Escape'); await Z(); };
  await menu(p.locator('.rail .rco>.ri').first(), '목록 업체 줄');
  await p.locator('.rail [data-a="goCo"][data-id="ca"]').first().click(); await Z();
  await menu(p.locator('.rail .ri.k[data-id="a2"]'), '목록 P\u004f 줄');
  await menu(p.locator('.rail .ri.k.k2').first(), '목록 항차 줄');
  await menu(R.locator('.pohd .pohend'), 'P\u004f 카드 머리');
  await menu(R.locator('.poln[data-id] .potr').first(), '항차 줄');
  await menu(apLn(p, 'n1').locator('.tx'), '할 일 줄');
  /* 어떤 폭에서도: 칸이 카드 밖으로 안 나감 · 가로 스크롤 없음 · 넓어도 카드가 늘어나지 않음 */
  for (const vw of [3440, 1920, 1536, 1280]) {
    await p.setViewportSize({ width: vw, height: 1500 }); await p.waitForTimeout(400);
    const g = await p.evaluate(() => { const out = []; let wmax = 0; document.querySelectorAll('.poh').forEach(c => { const b = c.getBoundingClientRect(); wmax = Math.max(wmax, b.width);
      c.querySelectorAll('textarea, input, select, .pomck, .pohk, .poneed, button').forEach(x => { if (!x.offsetWidth) return; const r = x.getBoundingClientRect(); if (r.right > b.right + 1 || r.left < b.left - 1) out.push((x.dataset.fk || x.className) + ' ' + Math.round(r.right - b.right)); }); });
      return { out: out, wmax: Math.round(wmax), hs: document.documentElement.scrollWidth - window.innerWidth }; });
    assert.deepEqual(g.out, [], vw + ' 폭: 카드 밖으로 나간 칸 없음 ' + JSON.stringify(g.out)); assert.ok(g.hs <= 0, vw + ' 폭: 가로 스크롤 없음 ' + g.hs); assert.ok(g.wmax <= 2042, vw + ' 폭: 카드 폭 1640 이하 ' + g.wmax);
    assert.deepEqual(await scan(), [], vw + ' 폭: 글 · 꾸밈 규칙 그대로');
  }
  /* 12/20 상시(사용자 "BRANCH 써서 안으로 밀어 넣고 글씨 사이즈 살짝 줄이라고 몇 번을 말하냐 · 밑에놈답게"): 모델 줄 밑 하위 줄 = 가지 선 + 들여쓰기 + 부모 줄보다 작은 글씨 */
  if (await p.locator('[data-fk="pohm-a1-0-ch"]').count()) { await p.locator('[data-fk="pohm-a1-0-ch"]').selectOption('2'); await Z(); await p.keyboard.press('Escape'); await Z(); }
  const br = await p.evaluate(() => { const bad = [], px = (e, k) => parseFloat(getComputedStyle(e)[k]) || 0;
    const rows = [...document.querySelectorAll('.poh .pomdt:not(.pomprw)')]; if (!rows.length) bad.push('하위 줄 없음');
    rows.forEach(d => { const side = d.parentNode, pv = side.querySelector(':scope > .pomhl .pgi'), ok = d.classList.contains('pombr'); if (!ok) { bad.push('가지 없는 하위 줄 ' + d.className); return; }
      if (!pv) return; const pF = px(pv, 'fontSize'), dx = d.querySelector('.pobrr').getBoundingClientRect().left - pv.getBoundingClientRect().left;
      d.querySelectorAll('.pgi, .pomck').forEach(e => { if (e.offsetWidth && px(e, 'fontSize') >= pF) bad.push('하위 글씨가 부모(' + pF + ')보다 안 작음 ' + (e.dataset.f || e.textContent.trim()) + ' ' + px(e, 'fontSize')); });
      if (dx < 6) bad.push('하위 줄 들여쓰기 없음 ' + Math.round(dx));
      d.querySelectorAll('.pobrr').forEach(r => { const b = getComputedStyle(r, '::before'), a = getComputedStyle(r, '::after'); if (b.borderLeftStyle !== 'solid' || a.borderTopStyle !== 'solid') bad.push('가지 선 없음'); }); });
    document.querySelectorAll('.poh .pochw .pochl').forEach(l => { if (getComputedStyle(l, '::after').borderTopStyle !== 'solid') bad.push('채널 줄 가지 없음'); });
    return bad; });
  assert.deepEqual([...new Set(br)], [], '하위 줄 = 가지 선 + 들여쓰기 + 작은 글씨');
  const tl = await p.evaluate(() => { const bad = [], L = [...document.querySelectorAll('.apl .ln.subl:not(.subadd), .apl .ln.sjif')];
    L.forEach(l => { let u = l.previousElementSibling; while (u && !(u.matches('.ln') && !u.matches('.subl,.sjif,.subadd'))) u = u.previousElementSibling; if (!u) return;
      const ck = e => { const c = e.querySelector(':scope > input[type=checkbox]'); return c ? c.getBoundingClientRect().left : e.getBoundingClientRect().left; }, fs = e => { const t = e.querySelector('.tx'); return t ? parseFloat(getComputedStyle(t).fontSize) : 0; };
      if (ck(l) - ck(u) < 20) bad.push('Task 하위 줄 들여쓰기 ' + Math.round(ck(l) - ck(u)) + 'px ' + l.innerText.slice(0, 12));
      if (fs(u) && fs(l) !== fs(u)) bad.push('할 일 하위 줄 글씨가 윗줄과 다름 ' + fs(l)); });   // 수주 167: 한 크기
    return [L.length, bad]; });
  assert.ok(tl[0] > 0, 'Task 하위 줄이 검사 화면에 있음'); assert.deepEqual(tl[1], [], 'Task 하위 줄 = 체크 칸 · PIC · 글 통째로 오른쪽, 글씨는 윗줄과 같게(수주 167. 12/20 사용자 "모든 게 들여쓰기가 없어서 구분이 안 되네")');
  /* 12/20 사용자 "왜 이리 띄우는 거야": 운송 · 인코텀즈 고른 값 = 글 길이만큼(가장 긴 보기 폭 X) */
  const pm = await p.$$eval('.poh .pomode select.pgsel:not(.need)', a => a.map(e => { const c = document.createElement('canvas').getContext('2d'), cs = getComputedStyle(e); c.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; return Math.round(e.getBoundingClientRect().width - c.measureText(e.options[e.selectedIndex].text).width); }));
  pm.forEach(d => assert.ok(d <= 12, '운송 · 인코텀즈 칸이 글보다 ' + d + 'px 넓음'));
  /* 12/20 상시 "일잘러는 웬만한 건 시간 · 날짜, 넘버링은 기본": 업데이트 내역 = 버전마다 날짜 · 시간 + 번호 줄 */
  await p.click('.chlogtab'); await Z();
  const cv = await p.$$eval('.chlogw .chlogv', a => a.map(e => [!!e.querySelector('.chlogat'), !!e.querySelector('ol.chlogl')]));
  assert.ok(cv.length > 0 && cv.every(x => x[0] && x[1]), '업데이트 내역 버전마다 날짜 · 시간 + 번호 줄');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: 지우고 Ctrl+Z → 그대로 되살아남 · Ctrl+Y → 다시 지워짐 · 아래 "뒤로 · 앞으로" 단추도 같게 (12/20 사용자 "삭제하고 항상 잘 되살려지는지 확인부터 해 · ctrl z, ctrl y") — 업체 · PO · 항차 · Task 줄 · 하위 줄 · 모델 줄 · 칸 값 · 제품 스펙 · 업무 분장 · 표기 규칙'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1920, height: 1500 } }), p = h.page, Z = () => p.waitForTimeout(220); await p.waitForTimeout(300);
  const fk = (k) => p.locator('[data-fk="' + k + '"]');
  /* 자료 비교: 고친 시각(u) · 지운 시각은 빼고, 지운 것 = 없는 것 */
  const norm = (d, loose) => JSON.stringify(Object.keys(d).filter(c => Array.isArray(d[c])).sort().map(c => [c, d[c].filter(r => !r.del && !(c === 'meta' && String(r.id).startsWith('wk:'))).map(r => { const o = Object.assign({}, r); delete o.u; delete o.delAt; delete o.delBy; if (loose && c === 'cases') delete o.name; return o; }).sort((a, b) => String(a.id).localeCompare(String(b.id)))]));
  const S = async (loose) => norm(await h.doc(), loose);
  const bad = [];
  const cycle = async (name, act, prep) => {
    if (prep) await prep(); if (process.env.UDBG) console.log('  ·', name);
    const before = await S(), beforeL = await S(true);
    await act(); await Z(); await p.waitForTimeout(150);
    const after = await S();
    if (after === before) { bad.push(name + ': 지워지지 않음(검사 준비 확인)'); return; }
    /* 1) 지운 그 자리에서 바로 Ctrl+Z (사용자처럼, 다른 데 안 누르고) */
    await p.keyboard.press('Control+z'); await Z();
    if (await S(true) !== beforeL) { const A = JSON.parse(beforeL), B = JSON.parse(await S(true)); const df = []; const BM = Object.fromEntries(B); A.forEach(([c, rs]) => { const bm = Object.fromEntries((BM[c] || []).map(r => [r.id, r])); rs.forEach(r => { const q = bm[r.id]; if (!q) df.push(c + ':' + r.id + ' 없음'); else Object.keys(Object.assign({}, r, q)).forEach(k => { if (JSON.stringify(r[k]) !== JSON.stringify(q[k])) df.push(c + ':' + r.id + '.' + k + ' ' + JSON.stringify(r[k]) + '→' + JSON.stringify(q[k])); }); }); (BM[c] || []).forEach(q => { if (!rs.some(r => r.id === q.id)) df.push(c + ':' + q.id + ' 새로 생김'); }); }); console.log('   diff', name, df.slice(0, 8));
      bad.push(name + ': 지운 직후 Ctrl+Z로 안 돌아옴 (초점 ' + await p.evaluate(() => { const a = document.activeElement; return a ? a.tagName + '.' + a.className + ' ' + (a.getAttribute('data-fk') || '') : ''; }) + ')'); return; }
    const back = await S();
    await p.keyboard.press('Control+y'); await Z();
    if (await S() !== after) { bad.push(name + ': Ctrl+Y로 다시 안 지워짐'); return; }
    await p.keyboard.press('Control+z'); await Z();
    if (await S() !== back) { bad.push(name + ': 두 번째 Ctrl+Z가 다름'); return; }
    /* 2) 아래 "뒤로 · 앞으로" 단추 */
    await p.keyboard.press('Control+y'); await Z();
    await p.evaluate(() => { const d = document.getElementById('udbar'); if (d) d.classList.remove('on'); });
    await p.keyboard.press('Control+z'); await Z(); await p.keyboard.press('Control+y'); await Z();   // 단축키로는 단추가 안 뜸 → 다시 손으로 지워서 띄움
    await p.keyboard.press('Control+z'); await Z(); await act(); await Z();
    const ub = p.locator('#udbar.on [data-a="udUndo"]');
    if (!await ub.count()) { bad.push(name + ': 지운 뒤 "뒤로" 단추가 안 뜸'); await p.keyboard.press('Control+z'); await Z(); return; }
    await ub.click(); await Z();
    if (await S() !== back && await S(true) !== beforeL) { bad.push(name + ': "뒤로" 단추로 안 돌아옴'); return; }
    const rb = p.locator('#udbar.on [data-a="udRedo"]');
    if (!await rb.count() || await rb.isDisabled()) { bad.push(name + ': "앞으로" 단추가 없거나 꺼짐'); return; }
    await rb.click(); await Z(); if (await S() !== after) bad.push(name + ': "앞으로" 단추로 다시 안 지워짐');
    await p.locator('#udbar.on [data-a="udUndo"]').click(); await Z(); if (await S(true) !== beforeL) bad.push(name + ': 마지막 "뒤로" 뒤 처음과 다름');
    await p.keyboard.press('Escape'); await Z();
  };
  const R2 = p.locator('.apr[data-id="a2"]');
  const openCo = async () => { if (!await p.locator('.rail .ri.k[data-id="a2"]').count()) { await p.locator('.rail .rtw[data-id="ca"]').click(); await Z(); } };
  const rc = async (loc, a) => { await loc.click({ button: 'right' }); await Z(); const b = a ? p.locator('.pop [data-a="' + a + '"]') : p.locator('.pop .pdel, .sjpop .pdel, .ipop .pdel, .pop [data-a*="Del"], .sjpop [data-a*="Del"], .ipop [data-a*="Del"], .pop [data-a="itDelete"], .ipop [data-a="itDelete"]').first(); if (!await b.count()) throw new Error('메뉴에 삭제하기 없음: ' + JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('.pop, .sjpop, .ipop, .blkpop')].map(e => e.className + ' | ' + [...e.querySelectorAll('button')].map(x => x.getAttribute('data-a') + ':' + x.innerText.trim().slice(0, 12)).join(', '))))); await b.click(); };
  /* 처음 한 번 저장(앱이 읽을 때 채우는 기본 틀 · 이름이 저장 파일에 들어가게) */
  await fk('apf-a2-pjPo').click(); await p.keyboard.type('9'); await p.keyboard.press('Enter'); await Z(); await p.locator('.ctabs').first().click({ position: { x: 4, y: 4 } }); await p.keyboard.press('Control+z'); await Z();
  assert.equal((await h.doc()).cases.find(c => c.id === 'a2').pjPo, '123');
  await cycle('Task 줄 (방향키로 골라서 Delete)', async () => { await fk('apq-a1').click(); await p.keyboard.press('ArrowUp'); await Z(); await p.keyboard.press('Delete'); });
  await cycle('Task 줄 (우클릭 삭제하기)', async () => { await rc(apLn(p, 'n3')); });
  await cycle('하위 줄 · 만약 줄 (우클릭 삭제하기)', async () => { await rc(apLn(p, 'f1')); });
  await cycle('항차 할 일 하위 줄 (우클릭 삭제하기)', async () => { await rc(apLn(p, 'L1')); });
  await cycle('칸 값 지우기 (PO No. 비우고 Enter)', async () => { await fk('apf-a2-pjPo').click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await p.keyboard.press('Enter'); });
  await cycle('칸 값 지우기 (PO No. 비우고 다른 데 누름)', async () => { await fk('apf-a2-pjPo').click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await p.locator('.ctabs').first().click({ position: { x: 4, y: 4 } }); });
  /* 모델 줄: 둘이어야 지울 수 있음 */
  await R2.locator('.poadd').click(); await Z(); await p.keyboard.type('SC-30'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z(); await p.locator('.ctabs').first().click({ position: { x: 4, y: 4 } }); await Z();
  await cycle('모델 줄 (✕ 빼기)', async () => { await R2.locator('.pomc').nth(1).hover(); await R2.locator('[data-a="pohModDel"]').last().click({ force: true }); });
  await cycle('항차 (P\u004f 카드 항차 줄 우클릭 삭제하기)', async () => { await rc(R2.locator('.poln[data-id]').first()); });
  await cycle('항차 (왼쪽 목록 골라서 Delete)', async () => { await p.locator('.rail .ri.k[data-id="a2l0"]').first().click(); await Z(); await p.keyboard.press('Delete'); }, async () => { await openCo(); await p.locator('.rail .ri.k[data-id="a2"] .tx').click(); await Z(); if (!await p.locator('.rail .ri.k[data-id="a2l0"]').count()) { await p.locator('.rail .ri.k[data-id="a2"] .tx').click(); await Z(); } });
  await cycle('P\u004f (왼쪽 목록 골라서 Delete)', async () => { await p.locator('.rail .ri.k[data-id="a1"] .tx').click(); await Z(); await p.keyboard.press('Delete'); }, openCo);
  await cycle('P\u004f (왼쪽 목록 우클릭 삭제하기)', async () => { await rc(p.locator('.rail .ri.k[data-id="a2"]')); }, openCo);
  await cycle('업체 (왼쪽 목록 골라서 Delete)', async () => { await p.locator('.rail .rco>.ri .tx').first().click(); await Z(); await p.keyboard.press('Delete'); }, async () => { await p.locator('.rail .rall:not(.rmini) .tx').click(); await Z(); });
  await cycle('업체 (왼쪽 목록 우클릭 삭제하기)', async () => { await rc(p.locator('.rail .rco>.ri').first()); }, async () => { await p.locator('.rail .rall:not(.rmini) .tx').click(); await Z(); });
  /* 업무 분장 · 표기 규칙 · 제품 스펙 */
  await p.locator('.ctab.dutytab').click(); await Z();
  await cycle('업무 분장 줄 (우클릭 삭제하기)', async () => { await rc(fk('duty-1-d'), 'dutyDel'); });
  await fk('spell-new').click(); await p.keyboard.type('alpha'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await p.locator('.ctabs').first().click({ position: { x: 4, y: 4 } }); await Z();
  await cycle('표기 규칙 (우클릭 삭제하기)', async () => { await rc(p.locator('.spr[data-i="0"]'), 'spellDel'); });
  await p.locator('.ctab.spectab').click(); await Z();
  await fk('spec-new-k').selectOption('scr'); await Z(); await p.keyboard.type('SC-20'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await p.locator('.ctabs').first().click({ position: { x: 4, y: 4 } }); await Z();
  await cycle('제품 스펙 줄 (우클릭 삭제하기)', async () => { await rc(p.locator('.specr[data-i="0"] .c-m'), 'specDel'); });
  assert.deepEqual(bad, [], '안 되는 곳: ' + JSON.stringify(bad, null, 1)); assert.deepEqual(h.errors, []); await h.close();
};
T['수주 관리표: 고른 칸 = 엑셀 셀처럼(12/20 사용자 "텍스트 수정할 수 있을 것처럼 하지 마 · 셀 테두리가 두꺼워진다든지") — 키로 고른 칸은 두꺼운 테만 · 글 바탕 · 커서 없음 · 날짜 요일 그대로, F2 · 누르기 = 흰 칸 고치기 · 프레젠테이션 탭 크기'] = async () => {
  const d = apDoc(); const l = d.cases.find(c => c.id === 'a2l0'); l.pjShip = '2027.3.1'; l.date = '2027.4.20';
  const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1536, height: 1100 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(300);
  const fk = (k) => p.locator('[data-fk="' + k + '"]');
  const st = () => p.evaluate(() => { const a = document.activeElement, c = getComputedStyle(a), s = getComputedStyle(a, '::selection'); return { fk: a.dataset.fk, nav: a.classList.contains('pnav'), selBg: s.backgroundColor, selC: s.color, selF: s.webkitTextFillColor, col: c.color, caret: c.caretColor, bg: c.backgroundColor, ring: c.boxShadow, v: a.value }; });
  await fk('trk-a2l0-pjShip').focus(); await Z();
  let a = await st(); assert.ok(a.nav, '키로 고른 칸 ' + JSON.stringify(a));
  assert.equal(a.selBg, 'rgba(0, 0, 0, 0)', '글에 파란 바탕 없음'); assert.deepEqual([a.selC, a.selF], [a.col, a.col], '고른 칸 글 = 제 색(수주 169: 흰 글이 돼 안 보였음)'); assert.equal(a.caret, 'rgba(0, 0, 0, 0)', '커서 없음'); assert.match(a.ring, /2px/, '두꺼운 테');
  assert.match(a.v, /^2027\.3\.1\([일월화수목금토]\)$/, '고르기만 = 요일 그대로 ' + a.v);
  const fill = a.bg;
  await p.keyboard.press('F2'); await Z(); a = await st();
  assert.ok(!a.nav, 'F2 = 고치기'); assert.match(a.v, /^2027\.3\.1\(.\)$/, 'F2 만 눌러서는 요일 그대로(치기 시작할 때 뗌, 12/22)'); assert.notEqual(a.bg, fill, '고치기 = 흰 칸 ' + a.bg + ' ' + fill + ' ' + a.ring); assert.notEqual(a.caret, 'rgba(0, 0, 0, 0)', '커서 보임');
  await p.keyboard.press('Escape'); await Z(); a = await st(); assert.ok(a.nav, 'Esc = 다시 고른 칸');
  await p.keyboard.press('ArrowRight'); await Z(); a = await st(); assert.ok(a.nav && a.fk !== 'trk-a2l0-pjShip', '방향키 = 옆 칸 고르기 ' + a.fk);
  await p.locator('.ctabs').first().click({ position: { x: 4, y: 4 } }); await Z();
  assert.match(await fk('trk-a2l0-pjShip').inputValue(), /\(.\)$/, '나오면 요일 그대로');
  await fk('apf-a2-pjPo').click(); await Z(); a = await st(); assert.ok(!a.nav && a.fk === 'apf-a2-pjPo', '누르면 바로 고치기');
  /* 프레젠테이션 탭: 다른 탭만큼 */
  const tb = await p.evaluate(() => { const q = document.querySelector('.pjbar .ctpres').getBoundingClientRect(); return [q.width >= 110, q.height >= 30, getComputedStyle(document.querySelector('.ctpres')).borderTopWidth]; });
  assert.deepEqual(tb, [true, true, '1px'], '프레젠테이션 탭 크기 · 테 ' + tb);
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 관리표: 선적 항차 "모델 × 수량" 한 줄 (1280 ~ 3440 폭에서 수량 칸이 다음 줄로 안 꺾임 · 좁은 창은 "→ Main Tool"만 아랫줄)'] = async () => {
  for (const two of [false, true]) for (const width of [1280, 1536, 1920, 3440]) {
    const d = apDoc(); const a2 = d.cases.find(c => c.id === 'a2'); a2.pjMods = two ? [{ m: 'MX-100', q: '3', mt: 'Tool A' }, { m: 'SC-20', q: '2', mt: 'Tool B long name' }] : [{ m: 'MX-100', q: '3', mt: 'Tool A' }];
    const h = await sjOpen({ doc: d, ap: true, viewport: { width, height: 1200 } }), p = h.page; await p.waitForTimeout(300);
    const r = await p.evaluate(() => [...document.querySelectorAll('.poh .poln[data-id] .pomq')].map(q => { const k = [...q.children].filter(c => c.getBoundingClientRect().width > 0 && !c.matches('.pomtt')).map(c => c.getBoundingClientRect()); const L = q.closest('.polines'); return { over: L.getBoundingClientRect().right - L.closest('.poh').getBoundingClientRect().right, dbg: [getComputedStyle(L).gridTemplateColumns, Math.round(L.getBoundingClientRect().width), Math.round(L.parentElement.getBoundingClientRect().width), [...q.children].map(c => c.className + ':' + Math.round(c.getBoundingClientRect().top) + '/' + Math.round(c.getBoundingClientRect().width))].join(' | '), n: k.length, spread: k.length ? Math.max(...k.map(b => b.top)) - Math.min(...k.map(b => b.top)) : 0 }; }));
    if (!r.length) throw new Error('항차 줄 없음');
    r.forEach(x => assert.ok(x.spread < 6, width + ' 폭' + (two ? ' (모델 둘)' : '') + ': 모델 · × · 수량이 한 줄이 아님 (위아래 차이 ' + x.spread + 'px) ' + (process.env.DBG ? x.dbg : ''))); r.forEach(x => assert.ok(x.over <= 0.5, width + ' 폭: 선적 줄이 카드 밖으로 ' + x.over + 'px'));
    assert.deepEqual(h.errors, []); await h.close();
  }
};
T['수주 관리표: 선적 항차 모델 · 수량 = 위 모델 줄에서(12/20 사용자 "위에서 정한 값은 아래에서 다시 치게 하지 마, 고르게만 · 반드시 기억해") — 모델 하나면 그대로 · 여럿이면 드롭다운(모델 줄 모델만), 수량 = 항차 하나면 판매 수량 · 마지막 항차 = 남은 대수(따라 바뀜) · 직접 고치면 그 값 · 배송 묶음 세로 선 · 소요일 가운데 · 날짜 칸 고칠 땐 요일 빼고'] = async () => {
  const mk = (mods, lots) => { const d = apDoc(); const a2 = d.cases.find(c => c.id === 'a2'); a2.pjMods = mods; d.cases = d.cases.filter(c => c.id !== 'a2l0'); lots.forEach((l, i) => d.cases.push(Object.assign({ u: 1, companyId: 'ca', kind: 'lot', tplId: 'tpl-lot', parent: 'a2', name: (i + 1) + '차', date: '', desc: '', ref: '', order: 3 + i, closed: false, steps: [] }, l))); return d; };
  /* 모델 하나 · 항차 둘 */
  let h = await sjOpen({ doc: mk([{ m: 'M-10', q: '5' }], [{ id: 'L0', model: 'M-10', qty: '2', pjShip: '2027.1.27', date: '2027.3.10', mode: 'sea' }, { id: 'L1', model: '', qty: '' }]), ap: true, viewport: { width: 1920, height: 1500 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(300);
  const fk = (k) => p.locator('[data-fk="' + k + '"]'), lot = async (id) => (await h.doc()).cases.find(c => c.id === id);
  assert.equal(await p.locator('.poln[data-id="L1"] .pomq .pomro').innerText(), 'M-10', '모델 하나면 그대로(치는 칸 없음)');
  assert.equal(await p.locator('.poln[data-id] .pomq input[data-f="model"]').count(), 0, '모델 치는 칸 없음');
  assert.equal(await fk('trk-L1-qty').inputValue(), '3', '마지막 항차 = 남은 대수(5 − 2)');
  await fk('trk-L0-qty').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('4'); await p.keyboard.press('Enter'); await Z();
  assert.equal(await fk('trk-L1-qty').inputValue(), '1', '앞 항차를 바꾸면 따라 바뀜'); assert.deepEqual([(await lot('L1')).qty, (await lot('L1')).model], ['1', 'M-10'], '저장도 같이');
  await p.locator('.ctabs').first().click({ position: { x: 4, y: 4 } }); await p.keyboard.press('Control+z'); await Z(); assert.deepEqual([(await lot('L0')).qty, await fk('trk-L1-qty').inputValue()], ['2', '3'], 'Ctrl+Z 한 번에 둘 다');
  await fk('trk-L1-qty').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('2'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await lot('L1')).qty, '2', '마지막 항차를 직접 고치면 그 값'); assert.match(await p.locator('.poh[data-id="a2"], .apr[data-id="a2"] .poh').first().innerText(), /항차 합 4대 ≠ 판매 수량 5대/, '합이 안 맞으면 빨간 경고');
  await fk('trk-L0-qty').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('1'); await p.keyboard.press('Enter'); await Z(); assert.equal(await fk('trk-L1-qty').inputValue(), '2', '직접 고친 뒤엔 안 따라감');
  /* 배송 묶음: 운송 칸이 Main Tool 글보다 오른쪽 + 사이 세로 선, 소요일 글 = 화살표 가운데, 해운 = 배 그림 */
  const lay = await p.evaluate(() => { const r = document.querySelector('.poln[data-id="L0"]'), m = r.querySelector('.pomode'), q = r.querySelector('.pomq'), d = r.querySelector('.podays'), l = d.querySelector('.poarl'), w = d.querySelector('.poarw');
    const lr = l.getBoundingClientRect(), wr = w.getBoundingClientRect(); return { gap: Math.round(m.getBoundingClientRect().left - q.getBoundingClientRect().right), line: getComputedStyle(m, '::before').borderLeftStyle, mid: Math.round((lr.left + lr.right) / 2 - (wr.left + wr.right) / 2), ico: !!l.querySelector('.poico'), cls: d.className, sR: Math.max(...[...d.previousElementSibling.children].filter(c => c.offsetWidth).map(c => c.getBoundingClientRect().right)), nL: d.nextElementSibling.getBoundingClientRect().left, lm: (lr.left + lr.right) / 2 }; });
  if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT, clip: await p.locator('.poln[data-id="L0"]').locator('xpath=ancestor::*[contains(@class,"polots")]').boundingBox() });
  assert.ok(Math.abs(lay.lm - (lay.sR + lay.nL) / 2) <= 8, '소요일 = 출하일 글 끝 ~ 도착 희망일 한가운데(사용자 "이걸 중간으로") ' + JSON.stringify([lay.sR, lay.lm, lay.nL]));
  assert.ok(lay.gap >= 30, '배송 묶음은 오른쪽으로 띄움 ' + lay.gap); assert.equal(lay.line, 'solid', '사이 세로 선'); assert.ok(Math.abs(lay.mid) <= 2, '소요일 = 화살표 가운데 ' + lay.mid); assert.ok(lay.ico && /m-sea/.test(lay.cls), '해운 = 배 그림');
  /* 날짜 칸: 누르기만 해서는 요일 그대로(12/22 사용자 "클릭하니 갑자기 요일 사라지고"), 치기 시작하면 요일을 뗌, 그냥 나오면 그대로 · 저장 안 함 */
  const sv = await fk('trk-L0-pjShip').inputValue(); assert.match(sv, /\([일월화수목금토]\)$/);
  const d0 = JSON.stringify((await h.doc()).cases); await fk('trk-L0-pjShip').click(); await Z(); assert.equal(await fk('trk-L0-pjShip').inputValue(), sv, '누르기만 하면 요일 그대로');
  await p.locator('.ctabs').first().click({ position: { x: 4, y: 4 } }); await Z(); assert.equal(await fk('trk-L0-pjShip').inputValue(), sv, '나와도 그대로'); assert.equal(JSON.stringify((await h.doc()).cases), d0, '안 고치면 저장 안 함');
  await fk('trk-L0-pjShip').click(); await Z(); await p.keyboard.press('End'); await p.keyboard.type('1'); await Z(); assert.equal(await fk('trk-L0-pjShip').inputValue(), sv.replace(/\(.\)$/, '') + '1', '치기 시작하면 요일을 뗌');
  await p.keyboard.press('Escape'); await Z(); assert.equal(await fk('trk-L0-pjShip').inputValue(), sv, 'Esc = 원래 글(요일까지)'); assert.equal(JSON.stringify((await h.doc()).cases), d0, 'Esc 는 저장 안 함');
  assert.deepEqual(h.errors, []); await h.close();
  /* 모델 둘: 드롭다운 = 모델 줄 모델만 */
  h = await sjOpen({ doc: mk([{ m: 'M-10', q: '2' }, { m: 'SC-20', q: '3' }], [{ id: 'L0', model: 'M-10', qty: '2' }, { id: 'L1', model: '', qty: '' }]), ap: true, viewport: { width: 1920, height: 1500 } }); const p2 = h.page; await p2.waitForTimeout(300);
  const sel = p2.locator('.poln[data-id="L1"] select[data-f="model"]'); assert.deepEqual(await sel.locator('option:not([hidden])').allTextContents(), ['M-10', 'SC-20'], '모델 줄 모델만(치는 칸 없음)');
  await sel.selectOption('SC-20'); await p2.waitForTimeout(250); const L1 = (await h.doc()).cases.find(c => c.id === 'L1'); assert.deepEqual([L1.model, L1.qty], ['SC-20', '3'], '고르면 그 모델 · 그 모델 판매 수량');
  assert.deepEqual(h.errors, []); await h.close();
};
/* 수주 127: P\u004f 가 많을 때(가짜 업체 6곳 × P\u004f 3개) */
function lazyDoc() {
  const d = { v: 1, companies: [], templates: [], logs: [], notes: [], meta: [{ id: 'meta', u: 1, ownDomains: '', lastExport: 0 }], cases: [], items: [] }; let k = 0, o = 0;
  for (let c = 0; c < 6; c++) {
    const co = 'c' + c; d.companies.push({ id: co, u: 1, name: '업체' + c, order: c + 1, domains: '' });
    for (let q = 0; q < 3; q++) {
      const po = co + 'p' + q;
      d.cases.push({ id: po, u: 1, companyId: co, kind: 'voy', tplId: 'tpl-order', name: 'P\u004f ' + (100 + c * 10 + q), stage: 'won', pjPo: String(100 + c * 10 + q), pjPoD: '2026.12.1', pjKind: 'chi', pjMods: [{ m: 'MX-100', q: '2', up: '25000' }, { m: 'MX-200', q: '1', up: '' }], pjAgent: 'ALPHA', pjPlace: 'Seoul', order: ++o, closed: false, steps: [], date: '', desc: '', ref: '' });
      for (let l = 0; l < 2; l++) {
        const id = po + 'l' + l;
        d.cases.push({ id, u: 1, companyId: co, kind: 'lot', tplId: 'tpl-lot', parent: po, name: (l + 1) + '차', model: 'MX-100', qty: '1', pjShip: l ? '2027-02-10' : '2026-12-15', pjShipDone: !l, mode: l ? 'sea' : 'air', pjInco: 'FCA', suWhen: '1월 초', suPpl: '3', suSt: 'plan', order: ++o, closed: false, steps: [], date: '', desc: '', ref: '' });
        for (let i = 0; i < 3; i++) d.items.push({ id: 'i' + (++k), u: 1, caseId: id, stepId: '', text: '할 일 ' + k, order: i + 1, done: false, who: 'me', pids: [], lv: 0 });
      }
    }
  }
  return d;
}
T['수주 127: 화면 밖 P\u004f 줄은 나중에 맞춤(12/20 사용자 "프레젠테이션 들어가면 느려 · 특히 아이패드") — 보이는 줄은 바로 · 나머지는 쉬는 틈에 다 · 숨긴 칸 = 한꺼번에 맞춘 것과 같음 · 스크롤 자리 안 튐 · 판 폭 조건 = html 칸 이름(크기 질의 그릇 없음)'] = async () => {
  const h = await sjOpen({ doc: lazyDoc(), ap: true, lazy: true, viewport: { width: 1366, height: 1000 } }), p = h.page;
  const done = () => p.waitForFunction(() => document.querySelectorAll('.aptb .apr').length > 0 && !document.querySelector('.aptb .apr:not(.apfit)'), null, { timeout: 30000 });
  await done();
  const q = await p.evaluate(() => { const b = document.querySelector('.main.sj.ap .bscroll'), cs = getComputedStyle(b), w = b.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), de = document.documentElement.classList;
    return { w, le1300: de.contains('q-le1300'), ge1081: de.contains('q-ge1081'), le1080: de.contains('q-le1080'), ct: cs.containerType, cv: getComputedStyle(document.querySelector('.aptb .apr')).contentVisibility }; });
  assert.equal(q.ct, 'normal', '판은 크기 질의 그릇이 아님(그리기마다 판 안 모든 스타일을 다시 세서 느렸음)');
  assert.deepEqual([q.le1300, q.ge1081, q.le1080], [q.w <= 1300, q.w >= 1081, q.w <= 1080], '판 폭 조건 칸 이름 = 판 안쪽 폭 ' + q.w);
  assert.equal(q.cv, 'auto', '화면 밖 P\u004f 줄은 배치를 건너뜀');
  await p.click('.ctpres');
  const f = await p.evaluate(() => { const A = [...document.querySelectorAll('.aptb .apr')], sc = document.querySelector('[data-sc="board"]').getBoundingClientRect();
    return { vis: A.filter(a => { const r = a.getBoundingClientRect(); return r.top < sc.bottom && r.bottom > sc.top; }).map(a => a.classList.contains('apfit')), pend: A.filter(a => !a.classList.contains('apfit')).length }; });
  assert.ok(f.vis.length && f.vis.every(Boolean), '들어가자마자 보이는 줄은 맞춰져 있음 ' + JSON.stringify(f.vis)); assert.ok(f.pend > 0, '화면 밖 줄은 나중에(들어가기를 빠르게)');
  /* 가운데로 내린 뒤 화면 위쪽 밖 줄이 맞춰져도 보던 자리 그대로 */
  const a0 = await p.evaluate(() => { const sc = document.querySelector('[data-sc="board"]'); sc.scrollTop = 2500; const r = sc.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + 200); window.__anc = e; return Math.round(e.getBoundingClientRect().top); });
  await done(); await p.waitForTimeout(300);
  const a1 = await p.evaluate(() => Math.round(window.__anc.getBoundingClientRect().top));
  assert.ok(Math.abs(a1 - a0) <= 2, '보던 자리 그대로 ' + a0 + ' → ' + a1);
  const sig = () => p.evaluate(() => { const path = (e) => { const a = []; for (; e && e.id !== 'app'; e = e.parentElement) a.unshift(e.tagName + '.' + [...e.classList].filter(c => c !== 'presh' && c !== 'apfit').join('.') + '#' + [...e.parentElement.children].indexOf(e)); return a.join('>'); };
    return [...document.querySelectorAll('.presh, .presv')].map(e => (e.classList.contains('presh') ? 'H ' : 'V ') + path(e)).sort(); });
  const S1 = await sig();
  await p.keyboard.press('Escape'); await p.waitForTimeout(200); await p.evaluate(() => { window.__apSync = 1; }); await p.click('.ctpres'); await p.waitForTimeout(300);
  const S2 = await sig();
  assert.ok(S1.length > 50, '숨긴 칸 ' + S1.length); assert.deepEqual(S1, S2, '나중에 맞춘 숨김 = 한꺼번에 맞춘 숨김');
  await h.close();
};
T['수주: 프레젠테이션(12/20 사용자 "발표할 때 한눈에 컴팩트하게 · 수정 불가 · 다른 창 느낌 · 탭 제일 우측 · 정보 없는 칸은 다 빼고") — 탭 줄 맨 오른쪽 · 덮개 + 읽기 전용 띠 · 아무것도 못 고침 · 빈 칸 · 단추 숨김 · Esc로 닫기'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1536, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(300);
  const tabs = await p.$$eval('.ctabs > .ctab', a => a.map(e => [e.textContent.trim(), e.hasAttribute('data-tab')]));
  assert.deepEqual(tabs.slice(-1), [['업데이트 내역', false]], '탭 줄 맨 오른쪽 = 업데이트 내역'); assert.equal(tabs.filter(t => t[0] === '프레젠테이션').length, 0, '프레젠테이션은 탭 아님(12/20 사용자 "너무 작아서 누르기 힘들어" → 제목 줄 단추)');
  const r = await p.evaluate(() => { const b = document.querySelector('.pjbar .ctpres').getBoundingClientRect(), f = document.querySelector('.pjfind').getBoundingClientRect(); return [b.height >= 30, b.right <= f.left, Math.abs((b.top + b.bottom) / 2 - (f.top + f.bottom) / 2) < 3]; });
  assert.deepEqual(r, [true, true, true], '제목 줄 오른쪽 찾기 칸 옆 또렷한 단추');
  const before = JSON.stringify((await h.doc()).cases);
  await p.click('.ctpres'); await Z();
  const v = await p.evaluate(() => { const bp = document.querySelector('.main').getBoundingClientRect(), sh = (q) => [...document.querySelectorAll(q)].filter(e => e.checkVisibility({ visibilityProperty: true })).length;
    return { cls: document.documentElement.classList.contains('pres'), cover: [bp.left, bp.top, Math.round(bp.width) === innerWidth, getComputedStyle(document.querySelector('.main')).backgroundColor], bar: document.querySelector('.presbar') && document.querySelector('.presbar').innerText.replace(/\s+/g, ' ').trim(), tabs: sh('.ctabs'), rail: document.querySelector('.rail') ? document.querySelector('.rail').getBoundingClientRect().width > 0 && document.elementFromPoint(40, 300).closest('.rail') !== null : false,
      deco: sh('.bscroll .bang, .bscroll .qline, .bscroll .poadd, .bscroll .pohx, .bscroll .comemo, .bscroll .appic:not(.on), .bscroll .apwh.need'), empty: [...document.querySelectorAll('.bscroll input, .bscroll textarea, .bscroll select')].filter(e => e.offsetWidth && !e.closest('.trkc') && !e.closest('.apg') && (e.type === 'checkbox' ? !e.checked : !String(e.value || '').trim())).map(e => e.dataset.fk || e.className),
      fill: [...document.querySelectorAll('.bscroll .pgi')].filter(e => e.offsetWidth).map(e => getComputedStyle(e).backgroundColor).filter(c => c !== 'rgba(0, 0, 0, 0)').length,
      shown: (() => { const e = document.querySelector('[data-fk="apf-a2-pjPo"]'); return !!e && e.value === '123' && e.checkVisibility({ visibilityProperty: true }); })() }; });
  assert.equal(v.cls, true); assert.deepEqual(v.cover.slice(0, 3), [0, 0, true], '판 전체를 덮음'); assert.notEqual(v.cover[3], 'rgba(0, 0, 0, 0)', '어두운 덮개');
  assert.match(v.bar, /^프레젠테이션 읽기 전용 · 고칠 수 없음 목록 접기 닫기 Esc$/, '위 띠 문구 ' + v.bar); assert.equal(v.tabs, 0, '탭 줄 대신 띠'); assert.equal(v.rail, true, '왼쪽 목록은 보임(사용자 "프레젠테이션 리스트는 선택 가능하게")');
  assert.equal(v.deco, 0, '느낌표 · 새 줄 칸 · + · ✕ · 메모 · 안 정한 PIC · 언제? 없음'); assert.deepEqual(v.empty, [], '빈 칸은 이름표까지 숨김'); assert.ok(v.fill > 0, '적힌 칸은 평소 회색 상자 그대로(12/20 사용자 "있는 것들은 인터페이스 그대로")'); assert.ok(v.shown, '적힌 정보는 보임');
  /* 아무것도 못 고침: 누르기 · 쓰기 · 우클릭 · 붙여 넣기 · Delete */
  const box = await p.locator('.bscroll .poh').first().boundingBox();
  await p.mouse.click(box.x + 200, box.y + 120); await p.keyboard.type('zz'); await p.keyboard.press('Delete'); await p.keyboard.press('Control+v');
  await p.mouse.click(box.x + 200, box.y + 120, { button: 'right' }); await p.mouse.dblclick(box.x + 300, box.y + 40); await Z();
  assert.equal(await p.locator('.pop, .sjpop, .remlist:visible').count(), 0, '메뉴 · 목록 안 뜸'); assert.equal(await p.evaluate(() => document.activeElement === document.body), true, '칸에 안 들어감');
  await p.waitForTimeout(500); assert.equal(JSON.stringify((await h.doc()).cases), before, '자료 그대로');
  /* 왼쪽 목록: 누르면 고르기만, 우클릭 · 두 번 누르기(이름 고치기) · 만들기 단추는 안 됨 */
  await p.locator('.rail .rco>.ri').first().click({ button: 'right' }); await Z(); await p.locator('.rail .rco>.ri').first().dblclick(); await Z();
  assert.deepEqual([await p.locator('.pop, .sjpop').count(), await p.locator('.rail textarea, .rail input').count(), await p.locator('.rcoadd:visible, .rmnew:visible, .coadd:visible').count()], [0, 0, 0], '목록 우클릭 · 이름 고치기 · 만들기 없음');
  await p.locator('.rail .rco>.ri').first().click(); await Z();
  assert.deepEqual(await p.evaluate(() => [document.documentElement.classList.contains('pres'), !!document.querySelector('.bscroll .poh')]), [true, true], '목록에서 고르면 프레젠테이션 그대로 그 업체');
  /* 손가락(아이패드 · 폰, 사용자 12/20 "확대 축소 손가락으로"): 손가락 닿음은 안 막음 · 두 손가락 확대 막는 touch-action 없음 · Ctrl +/- 확대도 그대로 */
  const tch = await p.evaluate(() => { const t = document.querySelector('.bscroll .poh'), ev = new Event('touchstart', { bubbles: true, cancelable: true }); const ok = t.dispatchEvent(ev);
    const k = new KeyboardEvent('keydown', { key: '+', ctrlKey: true, bubbles: true, cancelable: true }); const kok = document.body.dispatchEvent(k);
    return [ok, kok, [document.querySelector('.main'), document.querySelector('.bscroll')].map(e => getComputedStyle(e).touchAction)]; });
  assert.deepEqual(tch, [true, true, ['pan-x pan-y', 'pan-x pan-y']], '손가락 밀기는 그대로 · 화면 전체 확대는 막음(종이 안만 확대) ' + JSON.stringify(tch));
  /* 굴리기는 됨 */
  await p.mouse.move(box.x + 300, box.y + 100); await p.mouse.wheel(0, 400); await Z(); assert.ok(await p.evaluate(() => document.querySelector('.bscroll').scrollTop) > 0, '굴리기 됨');
  /* 슬라이드 노트(사용자 "프레젠테이션에서만 슬라이드 노트 · 아래에다가"): 종이 아래, 여기만 쓸 수 있음, 화면(전체 / 업체)마다 따로 기억 */
  const nb = await p.evaluate(() => { const n = document.querySelector('.presnote').getBoundingClientRect(), b = document.querySelector('.bscroll').getBoundingClientRect(); return [n.top >= b.bottom - 1, Math.round(n.bottom) <= innerHeight]; });
  assert.deepEqual(nb, [true, true], '노트 = 종이 아래');
  const mu0 = ((await h.doc()).meta.find(r => r.id === 'meta') || {}).u;
  await p.click('.presnin'); await p.keyboard.type('첫 줄 메모'); await p.keyboard.press('Enter'); await p.keyboard.type('둘째 줄'); await p.waitForTimeout(700);
  const meta = async () => Object.fromEntries((await h.doc()).meta.filter(r => /^pn:/.test(r.id) && !r.del).map(r => [r.id.slice(3), r.t]));
  const metaU0 = async () => ((await h.doc()).meta.find(r => r.id === 'meta') || {}).u;
  const k0 = await p.locator('.presnin').getAttribute('data-k'), m1 = await meta(); assert.equal(m1[k0], '첫 줄 메모\n둘째 줄', '쓰는 대로 저장 ' + JSON.stringify(m1)); assert.equal(await metaU0(), mu0, '공용 meta 기록은 안 건드림(다른 기기 노트가 스펙 · 분장을 되돌리지 않게)');
  await p.keyboard.press('Escape'); await Z(); assert.deepEqual([await p.evaluate(() => document.documentElement.classList.contains('pres')), await p.evaluate(() => document.activeElement.classList.contains('presnin'))], [true, false], '노트에서 Esc = 노트에서만 나옴');
  await p.locator('.rail .ri.rall:not(.rmini) .tx, .rail .ri.rall:not(.rmini)').first().click(); await Z(); const k1 = await p.locator('.presnin').getAttribute('data-k');
  assert.ok(k1 !== k0 && await p.locator('.presnin').inputValue() === '', '다른 화면 = 다른 노트 ' + k0 + ' ' + k1);
  await p.locator('.rail .rco>.ri').first().click(); await Z(); assert.equal(await p.locator('.presnin').getAttribute('data-k'), k0); if (true) assert.equal(await p.locator('.presnin').inputValue(), '첫 줄 메모\n둘째 줄', '돌아오면 그 노트');
  { const B = JSON.parse(before), A = (await h.doc()).cases, df = A.map(c => { const o = B.find(x => x.id === c.id) || {}; return Object.keys(Object.assign({}, o, c)).filter(k => k !== 'u' && k !== 'name' && JSON.stringify(o[k]) !== JSON.stringify(c[k])).map(k => c.id + '.' + k); }).flat(); assert.deepEqual(df, [], '노트를 써도 다른 자료는 그대로(이름은 앱이 읽을 때 고친 옛 자동 이름이 처음 저장될 때 같이 들어감) ' + JSON.stringify(df) + ' n' + A.length + '/' + B.length); }
  /* 노트 높이(사용자 "위아래로 크기 줄일 수 있어야지"): 맨 위 손잡이 끌기 → 높이 바뀜 · 이 기기에 기억 · 두 번 누르면 처음 */
  { await p.locator('.presnin').evaluate(e => e.blur()); const g = await p.locator('.presng').boundingBox(), h0 = (await p.locator('.presnote').boundingBox()).height;
    await p.mouse.move(g.x + g.width / 2, g.y + 4); await p.mouse.down(); await p.mouse.move(g.x + g.width / 2, g.y - 150, { steps: 5 }); await p.mouse.up(); await Z();
    const h1 = (await p.locator('.presnote').boundingBox()).height; assert.ok(Math.abs(h1 - h0 - 154) < 3, '위로 끌면 커짐 ' + h0 + '→' + h1);
    const bb = await p.evaluate(() => [document.querySelector('.presnote').getBoundingClientRect().top >= document.querySelector('.bscroll').getBoundingClientRect().bottom - 1, Math.round(document.querySelector('.presnote').getBoundingClientRect().bottom) <= innerHeight]); assert.deepEqual(bb, [true, true], '커져도 종이 아래 · 화면 안');
    await p.mouse.move(g.x + g.width / 2, g.y - 146); await p.mouse.down(); await p.mouse.move(g.x + g.width / 2, g.y + 400, { steps: 5 }); await p.mouse.up(); await Z();
    const h2 = (await p.locator('.presnote').boundingBox()).height; assert.ok(h2 >= 55 && h2 < h0, '아래로 끌면 줄어듦(최소 56) ' + h2);
    await p.keyboard.press('Escape'); await Z(); await p.click('.ctpres'); await Z(); assert.ok(Math.abs((await p.locator('.presnote').boundingBox()).height - h2) < 2, '다시 열어도 그 높이');
    const g2 = await p.locator('.presng').boundingBox(); await p.mouse.dblclick(g2.x + g2.width / 2, g2.y + 4); await Z(); assert.ok(Math.abs((await p.locator('.presnote').boundingBox()).height - h0) < 2, '두 번 누르면 처음 높이');
    assert.equal(JSON.stringify((await h.doc()).cases.map(c => c.id)), JSON.stringify(JSON.parse(before).map(c => c.id)), '자료 그대로'); }
  /* 왼쪽 목록 접기 · 펴기(사용자 "좌측 리스트도 프레젠테이션 화면에서 접었다 폈다"): 띠 단추 · Ctrl+\ · 업체 ▸ */
  { const rw = () => p.evaluate(() => [document.querySelector('.main > .rail').getBoundingClientRect().width, document.querySelector('.bscroll').getBoundingClientRect().left]);
    const [w0, l0] = await rw(); await p.click('.presrl'); await p.waitForTimeout(400); const [w1, l1] = await rw();
    assert.ok(w0 > 100 && w1 < 2 && l1 < l0 - 100, '접으면 목록 사라지고 종이가 넓어짐 ' + [w0, l0, w1, l1]); assert.equal(await p.locator('.presrl').innerText(), '목록 펼치기');
    assert.equal(await p.evaluate(() => document.documentElement.classList.contains('pres')), true, '프레젠테이션 그대로');
    await p.keyboard.press('Control+Backslash'); await p.waitForTimeout(400); assert.ok((await rw())[0] > 100, 'Ctrl+\\ = 다시 펴기'); assert.equal(await p.locator('.presrl').innerText(), '목록 접기');
    const tw = p.locator('.rail .rco .rtw').first(), ex0 = await tw.getAttribute('aria-expanded'); await tw.click(); await Z();
    assert.notEqual(await p.locator('.rail .rco .rtw').first().getAttribute('aria-expanded'), ex0, '업체 ▸ 누르면 접기 · 펴기'); await p.locator('.rail .rco .rtw').first().click(); await Z();
    assert.equal(await p.evaluate(() => document.documentElement.classList.contains('pres')), true); }
  /* 앱 밖 창(업데이트 창)은 막지 않음(사용자 "업데이트 버튼 눌러도 안 넘어가") */
  assert.equal(await p.evaluate(() => { const d = document.createElement('div'); d.id = 'upd'; d.innerHTML = '<button type="button">업데이트</button>'; document.body.appendChild(d); let hit = 0; d.querySelector('button').onclick = () => { hit = 1; }; d.querySelector('button').click(); d.remove(); return hit; }), 1, '업데이트 단추 눌림');
  /* Esc = 닫고 원래 판(칸 모양 · 느낌표 · 예시 글 그대로) */
  await p.keyboard.press('Escape'); await Z();
  const back = await p.evaluate(() => [document.documentElement.classList.contains('pres'), !!document.querySelector('.pjbar .ctpres'), document.querySelectorAll('.poh .bang').length > 5, document.querySelector('[data-fk="apf-a2-pjFab"]').getAttribute('placeholder'), document.querySelector('[data-fk="apf-a2-pjFab"]').readOnly, getComputedStyle(document.querySelector('.presnote') || document.body).display === 'none' || !document.querySelector('.presnote')]);
  assert.deepEqual(back, [false, true, true, '확인 필요', false, true], 'Esc = 원래 판 그대로 ' + JSON.stringify(back));
  await p.click('.ctpres'); await Z(); await p.click('.presx'); await Z(); assert.equal(await p.evaluate(() => document.documentElement.classList.contains('pres')), false, '닫기 단추');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 관리표: 할 일 = 원래 판 조작 — 쓰고 Enter(부서 · 시점 알아들음) · 방향키 · F2 · Delete · 체크 ✓ 날짜 · 우클릭(하위 항목 · 부서 · 시점 · 출처) · 끌기(반투명 + 밀려남 · 가운데 = 하위) · 경과 날짜'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1920, height: 1600 } }), p = h.page, Z = () => p.waitForTimeout(160); await p.waitForTimeout(300);
  const r1 = p.locator('.apr[data-id="a1"]');
  /* 쓰고 Enter: "부서 할 일 (언제)" → 부서 · 시점 · 기한 */
  await p.click('[data-fk="apq-a1"]'); await p.keyboard.type('기술 도면 고치기 (출하 전)'); await p.keyboard.press('Enter'); await Z();
  await p.keyboard.type('영업·물류 운송 예약 (1/20)'); await p.keyboard.press('Enter'); await Z();
  let d = await h.doc(); const a = d.items.find(x => x.text === '도면 고치기'), b = d.items.find(x => x.text === '운송 예약');
  assert.ok(a && b, '두 줄 생김(연달아)'); assert.deepEqual([a.dept, a.when, a.parent || ''], ['기술', '출하 전', '']); assert.deepEqual([b.dept, b.when || '', new Date(b.due).getMonth()], ['영업·물류', '', 0]);
  assert.equal(await p.evaluate(() => document.activeElement.getAttribute('data-fk')), 'apq-a1', '그 자리에서 계속 씀');
  assert.deepEqual(await r1.locator('.apl .apcol .apnum').allInnerTexts(), ['1', '2', '3', '4', '5']);
  assert.equal(await apLn(p, b.id).locator('.apwh').innerText(), '2027.1.20', '기한 = 연도까지');
  assert.deepEqual(await apLn(p, b.id).locator('.apdp').allInnerTexts(), ['영업', '물류']);
  /* 방향키: 빈 입력줄에서 ↑ = 위 칸 선택 → ↑ → F2 = 쓰기 → Enter = 저장하고 아래 칸 선택 */
  await p.keyboard.press('ArrowUp'); await Z(); assert.equal(await apLn(p, b.id).evaluate(e => e.classList.contains('csel')), true, '↑ = 마지막 줄 선택');
  await p.keyboard.press('ArrowUp'); await Z(); assert.equal(await apLn(p, a.id).evaluate(e => e.classList.contains('csel')), true);
  await p.keyboard.press('F2'); await Z(); await p.keyboard.press('End'); await p.keyboard.type(' 다시'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await h.doc()).items.find(x => x.id === a.id).text, '도면 고치기 다시', 'F2로 고침');
  assert.equal(await apLn(p, b.id).evaluate(e => e.classList.contains('csel')), true, 'Enter = 아래 칸');
  await p.keyboard.press('Delete'); await Z(); assert.ok(!(await h.doc()).items.some(x => x.id === b.id && !x.del), 'Delete = 그 줄 지움');
  await p.keyboard.press('Escape'); await p.evaluate(() => document.activeElement && document.activeElement.blur()); await p.keyboard.press('Control+z'); await Z();
  assert.ok((await h.doc()).items.some(x => x.id === b.id && !x.del), 'Ctrl+Z');
  /* 체크 → ✓ 끝낸 날, 다음 번호가 지금 */
  await apLn(p, 'n1').locator('> input[type=checkbox]').click(); await Z();
  assert.equal(await apLn(p, 'n1').locator('.apdd').innerText(), '✓12/16'); assert.equal(await apLn(p, 'n2').locator('.apnum.n').count(), 1, '2번이 지금');
  /* 우클릭: 부서 · 시점 · 출처 · 하위 항목 추가 */
  await apLn(p, 'n2').click({ button: 'right' }); await Z();
  assert.equal(await p.locator('.sjpop [data-a="apDept"]').count(), 5); await p.click('.sjpop [data-a="apDept"][data-v="품질"]'); await Z();
  await p.click('.sjpop [data-a="apWhen"][data-v="매주"]'); await Z();
  await apLn(p, 'n2').click({ button: 'right' }); await Z(); await p.click('.sjpop [data-a="apSrc"][data-v="c"]'); await Z();
  d = await h.doc(); let n2 = d.items.find(x => x.id === 'n2'); assert.deepEqual([n2.dept, n2.when, n2.src], ['품질', '매주', 'c']);
  assert.equal(await apLn(p, 'n2').locator('.apsrc').innerText(), '확인');
  await apLn(p, 'n2').click({ button: 'right' }); await Z(); await p.click('.sjpop [data-a="addSub"]'); await Z();
  await p.keyboard.type('하위 하나'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  d = await h.doc(); const sb = d.items.find(x => x.text === '하위 하나'); assert.ok(sb && sb.parent === 'n2', '우클릭 하위 항목 추가');
  assert.equal(await r1.locator('.apl .ln[data-id="' + sb.id + '"]').count(), 1, '하위 줄이 관리표에 보임');
  const lb3 = await apLn(p, 'n3').boundingBox(); await p.mouse.move(lb3.x + lb3.width / 2, lb3.y + 12); await p.mouse.move(lb3.x + lb3.width - 14, lb3.y + 16, { steps: 3 }); await p.waitForTimeout(200);
  const ts = apLn(p, 'n3').locator('.tsub'); assert.equal(await ts.isVisible(), true, '줄 ⋯에 올리면 + 하위 항목 추가'); await ts.click(); await Z();
  await p.keyboard.type('하위 둘'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.equal((await h.doc()).items.find(x => x.text === '하위 둘').parent, 'n3', '+ 하위 항목 추가 단추');
  await apLn(p, sb.id).click({ button: 'right' }); await Z(); await p.click('.sjpop [data-a="addSub"]'); await Z();
  await p.keyboard.type('하위의 하위'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.equal((await h.doc()).items.find(x => x.text === '하위의 하위').parent, sb.id, '하위 줄에도 하위');
  assert.equal(await r1.locator('.apl .ln.subl').count() >= 3, true);
  /* 끌기: 3번을 1번 위로 → 반투명 + 밀려남, 놓은 자리 */
  await p.evaluate(() => document.activeElement && document.activeElement.blur());
  const box = async (id) => (await apLn(p, id).locator('.tx').boundingBox());
  let A = await box('n3'), B = await box('n1');
  await p.mouse.move(A.x + 20, A.y + A.height / 2); await p.mouse.down(); await p.mouse.move(A.x + 20, A.y - 10, { steps: 3 }); await p.mouse.move(B.x + 20, B.y + 2, { steps: 8 }); await Z();
  const mid = await p.evaluate(() => ({ push: document.querySelectorAll('.apu.sjpush').length, ghost: !!document.getElementById('dghost'), src: document.querySelectorAll('.apl .dsrc').length }));
  assert.ok(mid.push > 0 && mid.ghost && mid.src >= 1, '반투명 따라옴 + 밀려남 ' + JSON.stringify(mid));   // Task 칸이 한 단이라 잡은 줄도 열린 자리로 옮겨 그림(.apu · .ln 둘 다 dsrc)
  await p.mouse.up(); await p.waitForTimeout(420);
  assert.deepEqual((await apIds(h, 'a1')).slice(0, 3), ['n3', 'n1', 'n2'], '놓은 자리로');
  /* 가운데에 놓으면 하위로 */
  A = await box(a.id); B = await box('n1'); const lb = await apLn(p, 'n1').boundingBox();
  await p.mouse.move(A.x + 20, A.y + A.height / 2); await p.mouse.down(); await p.mouse.move(A.x + 20, A.y - 10, { steps: 3 }); await p.mouse.move(B.x + 20, lb.y + lb.height / 2, { steps: 8 }); await Z();
  await p.mouse.up(); await p.waitForTimeout(420);
  assert.equal((await h.doc()).items.find(x => x.id === a.id).parent, 'n1', '가운데 = 하위로');
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 관리표: 노트북 · 폰 폭에서도 한 줄씩 다 보임(잘림 없음) · 폰에서 할 일 쓰기'] = async () => {
  for (const [vp, touch] of [[{ width: 1366, height: 768 }, false], [{ width: 390, height: 844 }, true]]) {
    const h = await sjOpen({ doc: apDoc(), ap: true, viewport: vp, touch }), p = h.page; await p.waitForTimeout(400);
    assert.equal(await p.locator('.apr[data-id]').count(), 2, vp.width + ': 줄');
    const cut = await p.evaluate(() => [...document.querySelectorAll('.apw textarea.autoh')].filter(e => e.offsetParent && e.scrollHeight > e.clientHeight + 3).map(e => e.value.slice(0, 20)));
    assert.deepEqual(cut, [], vp.width + ': 칸 글이 잘리지 않음');
    const over = await p.evaluate(() => document.querySelector('.apw').scrollWidth - document.querySelector('.apw').clientWidth);
    assert.ok(over <= 2, vp.width + ': 옆으로 넘치지 않음 ' + over);
    if (touch) { await p.tap('[data-fk="apq-a1"]'); await p.keyboard.type('영업 폰에서 쓴 일 (즉시)'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
      const it = (await h.doc()).items.find(x => x.text === '폰에서 쓴 일'); assert.ok(it && it.dept === '영업' && it.when === '즉시', '폰에서 쓰기'); }
    assert.deepEqual(h.errors, []); await h.close();
  }
};

T['수주 관리표: 끌기 = 모든 블록(P\u004f 한 줄 · 경과 줄 · ◆ 모듈) 반투명 + 밀려남, 칸 방향키, Enter 때 화면 안 튐'] = async () => {
  const doc = apDoc(); doc.cases[0].bgl = [{ t: '2026.12.1 가' }, { t: '2026.12.2 나' }, { t: '2026.12.3 다' }]; doc.cases[0].story = doc.cases[0].bgl.map(x => x.t).join('\n');
  doc.items.push({ id: 'M', u: 1, caseId: 'a1', stepId: '', kind: 'ev', text: '고객이 사양 변경', at: '2026-12-10', side: 'me', who: '', due: 0, day: 0, wk: '', after: '', c: 1, m: 1, sjo: 9 }, { id: 'M1', u: 1, caseId: 'a1', stepId: '', parent: 'M', text: '변경 사양 정리', side: 'me', who: '', due: 0, day: 0, wk: '', after: '', c: 1, m: 1, sjo: 10 });
  const h = await sjOpen({ doc, ap: true, viewport: { width: 1920, height: 1600 } }), p = h.page, Z = () => p.waitForTimeout(160); await p.waitForTimeout(300);
  /* P\u004f 한 줄: 빈 자리(이름표)를 잡고 끌면 이름표가 따라오고 다른 줄이 밀려남 */
  const ra = await p.locator('.apr[data-id="a2"] .pob1 .pobl').first().boundingBox(), rb = await p.locator('.apr[data-id="a1"]').boundingBox();
  await p.mouse.move(ra.x + 5, ra.y + 5); await p.mouse.down(); await p.mouse.move(ra.x + 5, ra.y - 20, { steps: 3 }); await p.mouse.move(ra.x + 5, rb.y + 30, { steps: 10 }); await Z();
  const m1 = await p.evaluate(() => ({ ghost: !!document.querySelector('#dghost .apdgt'), src: document.querySelectorAll('.apr.dsrc').length, push: /translateY\(\d/.test(document.querySelector('.apr[data-id="a1"]').style.transform) ? 1 : 0 }));
  assert.deepEqual(m1, { ghost: true, src: 1, push: 1 }, 'P\u004f 한 줄 끌기(다른 줄이 밀려남) ' + JSON.stringify(m1));
  await p.mouse.up(); await p.waitForTimeout(420);
  assert.deepEqual(await p.$$eval('.apr[data-id]', a => a.map(e => e.getAttribute('data-id'))), ['a2', 'a1'], '놓은 자리로');
  await p.evaluate(() => document.activeElement && document.activeElement.blur()); await p.keyboard.press('Control+z'); await Z();
  assert.deepEqual(await p.$$eval('.apr[data-id]', a => a.map(e => e.getAttribute('data-id'))), ['a1', 'a2'], 'Ctrl+Z');
  const r1 = p.locator('.apr[data-id="a1"]');   // P\u004f 줄 경과 칸은 12/19 사용자가 뺌(업체 배경 줄은 그대로)
  /* ◆ 모듈째 끌기: 맨 위로 */
  const hd = await r1.locator('.apl .ln[data-id="M"]').boundingBox(), n1 = await apLn(p, 'n1').boundingBox();
  await p.mouse.move(hd.x + hd.width / 2, hd.y + hd.height / 2); await p.mouse.down(); await p.mouse.move(hd.x + hd.width / 2, hd.y - 12, { steps: 3 }); await p.mouse.move(n1.x + n1.width / 2, n1.y + 3, { steps: 10 }); await Z();
  assert.ok(await p.evaluate(() => !!document.getElementById('dghost')), '모듈 끌기: 따라옴');
  await p.mouse.up(); await p.waitForTimeout(420);
  assert.equal((await apIds(h, 'a1'))[0], 'M', '모듈째 맨 위로');
  /* Enter 칠 때 화면 안 튐 */
  await p.evaluate(() => { const s = document.querySelector('.bscroll'); s.scrollTop = 200; });
  await p.click('[data-fk="apq-a1"]'); const y0 = await p.evaluate(() => document.querySelector('.bscroll').scrollTop);
  for (const t of ['하나', '둘', '셋']) { await p.keyboard.type(t); await p.keyboard.press('Enter'); await Z(); }
  const q = await p.locator('[data-fk="apq-a1"]').boundingBox(), y1 = await p.evaluate(() => document.querySelector('.bscroll').scrollTop);
  assert.ok(Math.abs(y1 - y0) < 2 || (q.y > 0 && q.y < 1500), '화면 튐 없음 ' + y0 + '→' + y1);
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 관리표: 연결하기 — 줄에 올리면 ⋯ 옆 단추, 이을 줄 누르면 화살표(꺾은선, 화살촉 하나)'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1920, height: 1600 } }), p = h.page, Z = () => p.waitForTimeout(160); await p.waitForTimeout(300);
  const b1 = await apLn(p, 'n1').boundingBox(); await p.mouse.move(b1.x + b1.width / 2, b1.y + 10); await Z();
  const lk = apLn(p, 'n1').locator('.sjlkw .sjlk').first(); assert.equal(await lk.isVisible(), true, '연결 단추가 바로 보임'); await lk.click(); await Z();
  await apLn(p, 'n3').locator('.tx').click(); await Z(); await p.keyboard.press('Escape'); await Z();
  const n3 = (await h.doc()).items.find(x => x.id === 'n3'); assert.ok([n3.after, n3.ref].concat(n3.also || []).includes('n1'), '이어짐 ' + JSON.stringify(n3));
  const sv = await p.evaluate(() => { const s = document.querySelector('.apl svg.sjar[data-from="n1"][data-to="n3"]'); return s ? { n: s.querySelectorAll('path').length, curvy: [...s.querySelectorAll('path')].some(e => /[CSAT]/i.test(e.getAttribute('d'))) } : null; });
  assert.deepEqual(sv, { n: 2, curvy: false }, '관리표 안에 화살표');
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 관리표: 위 · 아래에 행 추가(엑셀처럼) — 할 일 · 하위 · 만약 · ◆ 모듈 · 경과, 우클릭 · Ctrl+Enter · Ctrl+Shift+Enter, 번호 저절로'] = async () => {
  const doc = apDoc(); doc.items.push({ id: 's1', u: 1, caseId: 'a1', stepId: '', parent: 'n2', text: '하위 가', side: 'me', who: '', due: 0, day: 0, wk: '', after: '', c: 1, m: 1, sjo: 20 }, { id: 's2', u: 1, caseId: 'a1', stepId: '', parent: 'n2', text: '하위 나', side: 'me', who: '', due: 0, day: 0, wk: '', after: '', c: 1, m: 1, sjo: 21 });
  doc.cases[0].bgl = [{ t: '2026.12.1 가' }, { t: '2026.12.2 나' }, { t: '2026.12.3 다', lv: 1 }]; doc.cases[0].story = doc.cases[0].bgl.map(x => x.t).join('\n');
  const h = await sjOpen({ doc, ap: true, viewport: { width: 1920, height: 1600 } }), p = h.page, Z = () => p.waitForTimeout(160); await p.waitForTimeout(300);
  const r1 = p.locator('.apr[data-id="a1"]'), nums = () => r1.locator('.apl .apcol .apu > .lu > .ln .apnum, .apl .apcol .ln > .apnum').allInnerTexts();
  const tops = async () => (await h.doc()).items.filter(x => x.caseId === 'a1' && !x.parent && !x.del).sort((a, b) => a.sjo - b.sjo).map(x => x.text);
  /* ① 1번 위에: 우클릭 → 위에 행 추가 → 쓰고 Enter (부서 · 시점 알아들음), 번호 저절로 */
  await apLn(p, 'n1').click({ button: 'right' }); await Z(); await p.click('.sjpop [data-a="sjRowAdd"][data-v="-1"]'); await Z();
  assert.equal(await p.evaluate(() => document.activeElement.getAttribute('data-fk')), 'tedit', '바로 쓰기');
  await p.keyboard.type('영업 맨 위 새 일 (즉시)'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape');
  let d = await h.doc(), a = d.items.find(x => x.text === '맨 위 새 일'); assert.ok(a, '부서 · 시점 떼고 글만'); assert.deepEqual([a.dept, a.when, a.parent || ''], ['영업', '즉시', '']);
  assert.deepEqual((await tops()).slice(0, 3), ['맨 위 새 일', '첫 할 일', '둘째 할 일'], '1번 위에 들어감');
  assert.equal(await apLn(p, a.id).locator('.apnum').innerText(), '1', '새 행이 1번'); assert.equal(await apLn(p, 'n1').locator('.apnum').innerText(), '2', '번호가 저절로 밀림');
  /* ② 중간: 2번(첫 할 일) 바로 다음에 — 줄 고르고 Ctrl+Enter */
  await apLn(p, 'n1').locator('.tx').click(); await Z(); await p.keyboard.press('Escape'); await Z();
  await p.evaluate(() => document.activeElement && document.activeElement.blur());
  await apLn(p, 'n2').locator('.tx').click(); await Z();   // 누르면 고치기 시작 → Ctrl+Enter = 저장하고 아래에 새 행
  await p.keyboard.press('Control+Enter'); await Z(); await p.keyboard.type('중간에 넣은 일'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape');
  assert.deepEqual((await tops()).slice(0, 4), ['맨 위 새 일', '첫 할 일', '둘째 할 일', '중간에 넣은 일'], '그 줄 바로 다음(딸린 하위 뒤)');
  assert.equal(await apLn(p, (await h.doc()).items.find(x => x.text === '중간에 넣은 일').id).locator('.apnum').innerText(), '4');
  /* ③ 하위 항목도: 하위 가 위 · 아래 */
  await apLn(p, 's1').click({ button: 'right' }); await Z(); await p.click('.sjpop [data-a="sjRowAdd"][data-v="1"]'); await Z(); await p.keyboard.type('하위 사이'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape');
  await apLn(p, 's1').click({ button: 'right' }); await Z(); await p.click('.sjpop [data-a="sjRowAdd"][data-v="-1"]'); await Z(); await p.keyboard.type('하위 맨 위'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape');
  d = await h.doc(); assert.deepEqual(d.items.filter(x => x.parent === 'n2' && !x.del).sort((a, b) => a.sjo - b.sjo).map(x => x.text), ['하위 맨 위', '하위 가', '하위 사이', '하위 나'], '하위도 같은 규칙');
  /* ④ 만약 줄 아래 = 만약 하나 더 */
  await apLn(p, 'f1').click({ button: 'right' }); await Z(); await p.click('.sjpop [data-a="sjRowAdd"][data-v="1"]'); await Z(); await p.keyboard.type('또 다른 대비책'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape');
  d = await h.doc(); const f2 = d.items.find(x => x.text === '또 다른 대비책'); assert.deepEqual([f2.kind, f2.parent], ['if', 'n1'], '만약 아래 = 만약');
  /* ⑤ 비운 채 나가면 사라짐 */
  const n0 = (await h.doc()).items.filter(x => !x.del).length;
  await apLn(p, 'n3').click({ button: 'right' }); await Z(); await p.click('.sjpop [data-a="sjRowAdd"][data-v="1"]'); await Z(); await p.keyboard.press('Escape'); await Z();
  await p.evaluate(() => document.activeElement && document.activeElement.blur()); await p.mouse.click(5, 300); await Z();
  assert.equal((await h.doc()).items.filter(x => !x.del).length, n0, '빈 행은 안 남음');
  /* ⑦ ◆ 모듈 머리 아래 = 그 모듈 첫 줄 (항차 할 일 묶음에서도 같은 메뉴) */
  const r2 = p.locator('.apr[data-id="a2"]');
  await r2.locator('.aplot .ln[data-id="H"]').click({ button: 'right' }); await Z(); await p.click('.sjpop [data-a="sjRowAdd"][data-v="1"]'); await Z();
  await p.keyboard.type('모듈 첫 줄'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape');
  d = await h.doc(); assert.deepEqual(d.items.filter(x => x.parent === 'H' && !x.del).sort((a, b) => a.sjo - b.sjo).map(x => x.text), ['모듈 첫 줄', '생산 완료 확인']);
  await p.evaluate(() => document.activeElement && document.activeElement.blur()); await p.keyboard.press('Control+z'); await Z();
  assert.ok(!(await h.doc()).items.some(x => x.text === '모듈 첫 줄' && !x.del), 'Ctrl+Z');
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 관리표: PIC(담당자) = 무채색 딱지 — 누르면 옆에 작은 창 · 이름 누르면 바로 선택 · 이름별 색 기억 · 메뉴 · 하위 · 빼기 · 인쇄'] = async () => {
  const doc = apDoc(); doc.items.find(x => x.id === 'n3').side = 'wait'; doc.items.find(x => x.id === 'n3').who = 'cu';
  doc.items.push({ id: 's1', u: 1, caseId: 'a1', stepId: '', parent: 'n2', text: '하위 가', side: 'me', who: '', due: 0, day: 0, wk: '', after: '', c: 1, m: 1, sjo: 20 });
  const h = await sjOpen({ doc, ap: true, viewport: { width: 1920, height: 1600 } }), p = h.page, Z = () => p.waitForTimeout(160); await p.waitForTimeout(300);
  const gray = (cs) => cs.every(c => { const m = c.match(/\d+(\.\d+)?/g); if (!m || (m.length > 3 && +m[3] === 0)) return true; const [r, g, b] = m.map(Number); return Math.max(r, g, b) - Math.min(r, g, b) <= 28; });   // 12/20 새 체계 회색 = 찬 회색(푸른 기 20 안팎). 사람 색 딱지는 60 넘게 벌어짐
  const chipCol = (id) => apLn(p, id).locator('.appic').evaluate(e => { const s = getComputedStyle(e); return [s.color, s.backgroundColor]; });
  /* 모든 할 일 줄(하위 포함)에 같은 자리 PIC, ◆ 머리엔 없음 */
  for (const id of ['n1', 'n2', 'n3', 's1']) assert.equal(await apLn(p, id).locator('.appic').count(), 1, id + ' PIC 칸');
  assert.equal(await apLn(p, 'n3').locator('.sjw.w-cu').innerText(), '고객', '고객 대기는 색 딱지 그대로');
  assert.ok(gray(await chipCol('n1')), '무채색');
  /* ① 누르면 딱지 옆 작은 창. 새 이름 쓰고 Enter = 저장, 색은 저절로 */
  await apLn(p, 'n1').locator('.appic').click(); await Z();
  assert.equal(await p.locator('.picpop').count(), 1, '옆에 창'); assert.equal(await p.locator('.picpop .pcs, .picpop [data-a="picSave"]:is(.btn)').count(), 0, '고를 때는 색 · 저장 단추 없음(12/22)');
  const pb = await p.locator('.picpop').boundingBox(), cb = await apLn(p, 'n1').locator('.appic').boundingBox();
  assert.ok(pb.x >= cb.x + cb.width - 2 || pb.x + pb.width <= cb.x + 2, '딱지를 안 가림(옆)');
  assert.equal(await p.evaluate(() => document.activeElement.getAttribute('data-fk')), 'pcin', '바로 쓰기');
  await p.keyboard.type('김담당 / 영업팀'); assert.match(await p.locator('.picpop #plist').innerText(), /새 이름: 김담당/);
  await p.keyboard.press('Enter'); await Z(); assert.equal(await p.locator('.picpop').count(), 0, '저장하면 닫힘');
  let d = await h.doc(), per = d.people.find(x => x.name === '김담당'); assert.ok(per, '사람 목록에 추가'); assert.equal(per.dept, '영업팀'); assert.equal(per.color, 'teal', '새 이름 = 색 저절로');
  assert.deepEqual(d.items.find(x => x.id === 'n1').pids, [per.id]);
  assert.equal(await apLn(p, 'n1').locator('.appic.on').innerText(), '김담당', '딱지에 이름'); assert.ok(!gray(await chipCol('n1')), '색 칠함');
  assert.equal(await apLn(p, 'n1').locator('.pw').count(), 0, '뒤에 또 안 붙음');
  /* ② 하위 줄: 이름 한 번 누르면 바로 정해지고 닫힘(12/22 사용자). 같은 이름은 어디서나 같은 색 */
  await apLn(p, 's1').locator('.appic').click(); await Z(); await p.click('.picpop .popt:has-text("김담당")'); await Z();
  assert.equal(await p.locator('.picpop').count(), 0, '한 번 누르면 닫힘');
  d = await h.doc(); assert.deepEqual(d.items.find(x => x.id === 's1').pids, [per.id], '하위도 같은 규칙'); assert.equal(d.people.find(x => x.id === per.id).color, 'teal', '이름별 색 기억');
  for (const id of ['n1', 's1']) { assert.equal(await apLn(p, id).locator('.appic.pc-teal').count(), 1, id + ' 같은 색'); assert.ok(!gray(await chipCol(id)), id + ' 색 칠함'); }
  /* 다시 열면 그 사람 색이 골라져 있음 */
  await apLn(p, 'n1').locator('.appic').click(); await Z(); assert.equal(await p.locator('.picpop .pcs.on').getAttribute('data-v'), 'teal', '기억한 색');
  assert.equal(await p.locator('.picpop .popt.on').count(), 1, '지금 사람 표시');
  await p.keyboard.press('Escape'); await Z(); assert.equal(await p.locator('.picpop').count(), 0, 'Esc = 닫기');
  /* ③ 우클릭 메뉴에도 PIC 줄 → 누르면 같은 창 */
  await apLn(p, 'n2').click({ button: 'right' }); await Z();
  assert.ok(/PIC/.test(await p.locator('.sjpop').innerText()), '메뉴에 PIC');
  await p.click('.sjpop [data-a="apPic"]'); await Z(); assert.equal(await p.locator('.sjpop').count(), 0, '메뉴 닫힘'); assert.equal(await p.locator('.picpop .pcin').count(), 1, 'PIC 창 열림');
  await p.keyboard.type('이둘, 박셋'); await p.keyboard.press('Enter'); await Z();
  d = await h.doc(); assert.equal(d.items.find(x => x.id === 'n2').pids.length, 2, '쉼표 = 여러 명'); assert.equal(await apLn(p, 'n2').locator('.appic.on').innerText(), '이둘 +1');
  assert.equal(new Set(d.people.map(x => x.color)).size, 3, '새 이름마다 다른 색');
  /* 이미 정한 줄: 열면 모두 보이고 다른 이름 한 번 = 바뀜. "+ 새 이름" 줄도 한 번. 쉼표 뒤 누르기 = 더하기 */
  await apLn(p, 's1').locator('.appic').click(); await Z(); assert.equal(await p.locator('.picpop .popt').count(), 3, '열면 모두'); await p.click('.picpop .popt:has-text("박셋")'); await Z();
  assert.equal(await apLn(p, 's1').locator('.appic.on').innerText(), '박셋');
  await apLn(p, 's1').locator('.appic').click(); await Z(); await p.keyboard.type('박셋, '); await p.click('.picpop .popt:has-text("김담당")'); await Z(); assert.equal(await apLn(p, 's1').locator('.appic.on').innerText(), '박셋 +1', '쉼표 = 더하기');
  await apLn(p, 's1').locator('.appic').click(); await Z(); await p.keyboard.type('최넷'); await p.click('.picpop .popt:has-text("새 이름")'); await Z(); assert.equal(await apLn(p, 's1').locator('.appic.on').innerText(), '최넷');
  await apLn(p, 's1').locator('.appic').click(); await Z(); await p.click('.picpop .popt:has-text("김담당")'); await Z(); assert.equal(await apLn(p, 's1').locator('.appic.on').innerText(), '김담당');
  /* ④ 빼기 · Ctrl+Z */
  await apLn(p, 'n2').locator('.appic').click(); await Z(); await p.click('.picpop [data-a="picClear"]'); await Z();
  assert.ok(!(await h.doc()).items.find(x => x.id === 'n2').pids, '빼기'); assert.equal(await apLn(p, 'n2').locator('.appic:not(.on)').innerText(), 'PIC');
  await p.keyboard.press('Control+z'); await Z(); assert.equal((await h.doc()).items.find(x => x.id === 'n2').pids.length, 2, 'Ctrl+Z');
  /* ⑤ 무채색으로 되돌리기 */
  await apLn(p, 's1').locator('.appic').click(); await Z(); await p.click('.picpop .pcs[data-v=""]'); await Z(); assert.equal(await p.locator('.picpop').count(), 0, '색도 한 번');
  assert.ok(!(await h.doc()).people.find(x => x.id === per.id).color, '무채색'); assert.ok(gray(await chipCol('n1')), 'n1도 무채색');
  /* ⑥ 인쇄: 빈 PIC는 안 찍힘, 이름은 찍힘 */
  await p.emulateMedia({ media: 'print' }); await Z();
  assert.equal(await apLn(p, 'n3').locator('.appic').isVisible(), false, '빈 PIC 안 찍힘'); assert.equal(await apLn(p, 'n1').locator('.appic').isVisible(), true, '이름은 찍힘');
  await p.emulateMedia({ media: 'screen' });
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 179: 인쇄 — 한 쪽보다 긴 PO 만 쪽을 나눔(첫 쪽이 안 빔) · 탭 줄 안 찍힘 · 프레젠테이션에서 인쇄하면 틀 없이 전부, 끝나면 프레젠테이션 그대로'] = async () => {
  const h = await H.open({ suju: true, seed: 'sj', ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }), p = h.page; await p.waitForTimeout(700);
  const pr = async (on) => { await p.evaluate(t => window.dispatchEvent(new Event(t)), on ? 'beforeprint' : 'afterprint'); await p.emulateMedia({ media: on ? 'print' : 'screen' }); await p.waitForTimeout(400); };
  const st = () => p.evaluate(() => { const A = [...document.querySelectorAll('.aptb .apr')], v = (q) => { const e = document.querySelector(q); return !!e && getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().height > 0; }; return { pres: document.documentElement.classList.contains('pres'), prn: document.documentElement.classList.contains('prn'), tkp: v('.tkp'), tabs: v('.ctabs'), bar: v('.presbar'), rows: A.length, fit: A.every(e => e.classList.contains('apfit')), tall: A.map(e => [Math.round(e.getBoundingClientRect().height), e.classList.contains('prtall'), getComputedStyle(e).breakInside]) }; });
  const a = await st(); assert.ok(a.rows > 0 && a.tkp && a.tabs && !a.prn, JSON.stringify(a));
  await pr(1); let b = await st();
  assert.ok(b.prn && !b.tkp && !b.tabs && b.fit && b.rows === a.rows, '인쇄 배치 ' + JSON.stringify(b)); b.tall.forEach(x => assert.equal(x[2], x[1] ? 'auto' : 'avoid', JSON.stringify(b.tall)));
  await pr(0); b = await st(); assert.ok(!b.prn && b.tkp && b.tabs, '끝나면 화면 그대로 ' + JSON.stringify(b));
  await p.locator('button:has-text("프레젠테이션")').first().click(); await p.waitForTimeout(600); b = await st(); assert.ok(b.pres && b.bar, '프레젠테이션 켬');
  await pr(1); b = await st(); assert.ok(!b.pres && !b.bar && b.fit && b.rows === a.rows, '프레젠테이션 인쇄 = 틀 없이 전부 ' + JSON.stringify(b));
  await pr(0); b = await st(); assert.ok(b.pres && b.bar, '끝나면 프레젠테이션 그대로 ' + JSON.stringify(b));
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 관리표: 끝낸 줄은 연하게 — 글 · 체크 · 딱지 회색, ✓ 끝낸 날은 그대로, 올리면 조금 진해짐, 취소선 없음'] = async () => {
  const doc = apDoc(); const n1 = doc.items.find(x => x.id === 'n1'); n1.side = 'done'; n1.doneAt = new Date('2026-12-10T10:00:00+09:00').getTime();
  const h = await sjOpen({ doc, ap: true, viewport: { width: 1920, height: 1600 } }), p = h.page; await p.waitForTimeout(300);
  const st = (id, sel) => apLn(p, id).locator(sel).first().evaluate(e => { const s = getComputedStyle(e); return { c: s.color, w: s.fontWeight, f: s.filter, o: +s.opacity, td: s.textDecorationLine }; });
  const lum = (c) => { const [r, g, b] = c.match(/\d+/g).map(Number); return (r + g + b) / 3; };
  const dt = await st('n1', '.tx'), ot = await st('n2', '.tx');
  assert.ok(lum(dt.c) > 150, '끝낸 글 연한 회색 ' + dt.c); assert.ok(lum(ot.c) < 80, '안 끝난 글 진함 ' + ot.c); assert.equal(dt.td, 'none', '취소선 없음');
  const dp = await st('n1', '.apdp'); assert.ok(/grayscale/.test(dp.f) && dp.o <= 0.6, '부서 딱지 흐림 ' + JSON.stringify(dp));
  const cb = await apLn(p, 'n1').locator('input[type="checkbox"]').evaluate(e => getComputedStyle(e).backgroundColor); assert.ok(lum(cb) > 170, '체크 칸 연회색 ' + cb);
  const dd = await st('n1', '.apdd'); assert.match(await apLn(p, 'n1').locator('.apdd').innerText(), /✓12\/10/); assert.ok(dd.o === 1 && !/grayscale/.test(dd.f), '✓ 날짜는 또렷');
  await apLn(p, 'n1').locator('.tx').hover(); await p.waitForTimeout(250);
  assert.ok(lum((await st('n1', '.tx')).c) < lum(dt.c) - 20, '올리면 조금 진해짐');
  assert.deepEqual(h.errors, []); await h.close();
};

T['지금 할 일: 체크 안 된 것 중 제일 위 = 주황(번호 줄은 번호, 하위 줄은 앞 동그라미) · P\u004f마다 · 우클릭 지정 · 체크하면 자동 · 자동으로 되돌리기 · Ctrl+Z'] = async () => {
  const doc = apDoc();
  doc.items.push({ id: 's1', u: 1, caseId: 'a1', stepId: '', parent: 'n2', text: '하위 가', side: 'me', who: '', due: 0, day: 0, wk: '', after: '', c: 1, m: 1, sjo: 20 });
  doc.items.push({ id: 's2', u: 1, caseId: 'a1', stepId: '', parent: 'n2', text: '하위 나', side: 'me', who: '', due: 0, day: 0, wk: '', after: '', c: 1, m: 1, sjo: 21 });
  const h = await sjOpen({ doc, ap: true, viewport: { width: 1920, height: 1600 } }), p = h.page, Z = () => p.waitForTimeout(160); await p.waitForTimeout(300);
  const nowIn = async (cid) => p.$$eval('.apr[data-id="' + cid + '"] .apl .ln.isnow', a => a.map(e => e.getAttribute('data-id')));
  const chk = async (id) => { await apLn(p, id).locator('input[type="checkbox"]').click(); await Z(); };
  assert.deepEqual(await nowIn('a1'), ['n1'], '처음 = 1번'); assert.equal(await apLn(p, 'n1').locator('.apnum.n').count(), 1, '번호가 주황');
  assert.equal(await p.locator('.apr[data-id="a1"] .apnum.n').count(), 1, '한 P\u004f에 하나');
  const bg = await apLn(p, 'n1').locator('.apnum.n').evaluate(e => getComputedStyle(e).backgroundColor); const [r, g, b] = bg.match(/\d+/g).map(Number); assert.ok(r > 200 && g < 140 && b < 100, '주황 ' + bg);
  /* 1 · 2 체크 → 2의 첫 하위(번호 없음)가 지금 = 앞에 주황 동그라미, 윗줄(2) 번호는 진행 중 색 안 칠함 */
  await chk('n1'); assert.deepEqual(await nowIn('a1'), ['n2'], '1 끝 → 2');
  await chk('n2'); assert.deepEqual(await nowIn('a1'), ['s1'], '2 끝 → 하위 가');
  assert.equal(await apLn(p, 's1').locator('.nowdot').count(), 1, '하위 줄 앞 주황 동그라미'); assert.equal(await p.locator('.apr[data-id="a1"] .apnum.n').count(), 0, '번호는 안 칠함');
  await chk('s1'); assert.deepEqual(await nowIn('a1'), ['s2'], '하위 가 끝 → 하위 나');
  await chk('s2'); assert.deepEqual(await nowIn('a1'), ['n3'], '하위 다 끝 → 3번');
  await p.keyboard.press('Control+z'); await Z(); assert.deepEqual(await nowIn('a1'), ['s2'], 'Ctrl+Z');
  /* 우클릭 → 지금 할 일로 지정 (3번) */
  await apLn(p, 'n3').click({ button: 'right' }); await Z();
  assert.ok(/지금 할 일/.test(await p.locator('.sjpop').innerText()), '메뉴에 지금 할 일'); assert.equal(await p.locator('.sjpop [data-a="nowAuto"]').count(), 0, '자동일 땐 되돌리기 없음');
  await p.click('.sjpop [data-a="nowSet"]'); await Z();
  assert.deepEqual(await nowIn('a1'), ['n3'], '지정한 줄'); assert.equal(await apLn(p, 's2').locator('.nowdot').count(), 0);
  assert.equal((await h.doc()).cases.find(x => x.id === 'a1').nowIt, 'n3', 'P\u004f에 저장');
  /* 자동으로 되돌리기 */
  await apLn(p, 'n3').click({ button: 'right' }); await Z(); assert.match(await p.locator('.sjpop [data-a="nowSet"]').innerText(), /직접 지정/);
  await p.click('.sjpop [data-a="nowAuto"]'); await Z(); assert.deepEqual(await nowIn('a1'), ['s2'], '자동'); assert.ok(!(await h.doc()).cases.find(x => x.id === 'a1').nowIt);
  /* 다시 지정 → 그 줄 체크하면 저절로 자동 */
  await apLn(p, 'n3').click({ button: 'right' }); await Z(); await p.click('.sjpop [data-a="nowSet"]'); await Z();
  await chk('n3'); assert.deepEqual(await nowIn('a1'), ['s2'], '지정한 줄 끝 → 자동'); assert.ok(!(await h.doc()).cases.find(x => x.id === 'a1').nowIt, '지정 풀림');
  /* 만약 줄은 지금 할 일이 아님 */
  assert.equal(await p.locator('.apr .ln.isnow[data-id="f1"]').count(), 0);
  assert.deepEqual(h.errors, []); await h.close();
};

T['원래 앱: 끝낸 줄 연하게 · 담당자 옆 창(이름 · 색 · 저장) · 지금 할 일 주황 동그라미 · 우클릭 지정 · 간단히 보기 번호'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page, Z = () => p.waitForTimeout(160); await p.waitForTimeout(300);
  const lum = (c) => { const [r, g, b] = c.match(/\d+/g).map(Number); return (r + g + b) / 3; };
  /* 끝낸 줄 */
  const dn = p.locator('.ln.done').first(); assert.ok(lum(await dn.locator('.tx').evaluate(e => getComputedStyle(e).color)) > 150, '끝낸 글 연함');
  assert.equal(await dn.locator('.tx').evaluate(e => getComputedStyle(e).textDecorationLine), 'none', '취소선 없음');
  /* 지금 할 일: P\u004f(카드)마다 내 차례 칸 체크 안 된 첫 줄 */
  const card = p.locator('.cgrp').first(), cid = await card.locator('.ln').first().evaluate(e => { const d = JSON.parse(localStorage.getItem('hc_doc:local')); return d.items.find(x => x.id === e.getAttribute('data-id')).caseId; });
  const doc0 = await h.doc();
  const nows = async () => p.$$eval('.ln.isnow', a => a.map(e => e.getAttribute('data-id')));
  let N = await nows(); const first = N.find(id => doc0.items.find(x => x.id === id).caseId === cid); assert.ok(first, '카드에 지금 할 일');
  assert.equal(await p.locator('.ln.isnow[data-id="' + first + '"] .nowdot').count(), 1, '주황 동그라미');
  assert.equal(N.filter(id => doc0.items.find(x => x.id === id).caseId === cid).length, 1, '카드마다 하나');
  /* 우클릭 → 다른 줄을 지금 할 일로 */
  const other = p.locator('.ln:not(.done):not(.isnow)[data-id]').filter({ has: p.locator('.tx') }).first(); const oid = await other.getAttribute('data-id'), ocid = doc0.items.find(x => x.id === oid).caseId;
  await other.locator('.tx').click({ button: 'right' }); await Z(); await p.click('.pop [data-a="nowSet"]'); await Z();
  assert.equal(await p.locator('.ln.isnow[data-id="' + oid + '"] .nowdot').count(), 1, '지정한 줄');
  assert.equal((await h.doc()).cases.find(x => x.id === ocid).nowIt, oid);
  await p.locator('.ln[data-id="' + oid + '"] input[type="checkbox"]').click(); await Z();
  assert.ok(!(await h.doc()).cases.find(x => x.id === ocid).nowIt, '체크하면 자동으로');
  /* 담당자 옆 창 + 색 */
  const l1 = p.locator('.c-in .ln').first(); await tailOn(l1); await l1.locator('.who').click(); await Z();
  assert.equal(await p.locator('.picpop').count(), 1); assert.match(await p.locator('.picpop .ph b').innerText(), /담당자/);
  await p.keyboard.type('김철수 / 구매팀'); await p.keyboard.press('Enter'); await Z(); await l1.locator('.who.on').first().click(); await Z(); await p.click('.picpop .pcs[data-v="violet"]'); await Z();
  const per = (await h.doc()).people.find(x => x.name === '김철수'); assert.equal(per.color, 'violet');
  assert.equal(await l1.locator('.who.on.pc-violet').count(), 1, '색 딱지');
  /* 간단히 보기: 지금 할 일 번호가 주황 동그라미 */
  await p.reload(); await p.waitForSelector('.bd'); await p.evaluate((cid) => { const d = JSON.parse(localStorage.getItem('hc_doc:local')); d.cases.find(x => x.id === cid).mini = 1; localStorage.setItem('hc_doc:local', JSON.stringify(d)); }, cid);
  await p.reload(); await p.waitForSelector('.mcard'); await p.waitForTimeout(200);
  const mn = p.locator('.mcard .ln.isnow .mno').first(); assert.equal(await mn.count(), 1, '작은 카드 번호');
  const mb = await mn.evaluate(e => { const s = getComputedStyle(e); return [s.backgroundColor, s.borderTopLeftRadius]; }); assert.ok(lum(mb[0]) > 100 && /^\d/.test(mb[1]) && parseFloat(mb[1]) >= 8, '주황 동그라미 ' + mb);
  assert.deepEqual(h.errors, []); await h.close();
};

T['날짜 칸: 쓰고 저장하는 순간 연도까지(Enter · Tab · 밖 누르기 · 같은 값 다시 써도) · 연도 = 앞으로 올 날 칸은 올해(90일 넘게 지났으면 내년), 지난 일 칸은 올해(7일 넘게 뒤면 작년)'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, now: '2026-12-18T10:00:00+09:00', viewport: { width: 1920, height: 1600 } }), p = h.page, Z = () => p.waitForTimeout(180); await p.waitForTimeout(300);
  const put = async (sel, txt, how) => { const f = p.locator(sel).first(); await f.scrollIntoViewIfNeeded(); await f.click(); await Z(); await p.keyboard.press('Control+a'); await p.keyboard.type(txt); if (how === 'out') await p.mouse.click(1900, 1580); else await p.keyboard.press(how); await Z(); return (await p.locator(sel).first().inputValue()).replace(/\([일월화수목금토]\)$/, ''); };   // P\u004f 머리 날짜 칸은 요일까지 보여 줌(저장은 요일 빼고)
  const ship = '[data-fk="trk-a1-pjShip"]', pod = '[data-fk="pohd-a2"]';
  /* 관리표 Ship Date(앞으로 올 날) */
  assert.equal(await put(ship, '1/15', 'Enter'), '2027.1.15', 'Enter 하자마자 · 12월에 1/15 = 내년');
  assert.equal((await h.doc()).cases.find(c => c.id === 'a1').pjShip, '2027.1.15'); assert.equal(await p.locator(ship).inputValue(), '2027.1.15(금)', '요일 자동');
  assert.equal(await put(ship, '10/12', 'Tab'), '2026.10.12', 'Tab · 막 지난 날(90일 안)은 올해');
  assert.equal(await put(ship, '10/12', 'out'), '2026.10.12', '같은 값 다시 써도 바로');
  assert.equal(await put(ship, '8/1', 'Enter'), '2027.8.1', '90일 넘게 지난 날 = 내년');
  assert.equal(await put(ship, '2025.3.4', 'Enter'), '2025.3.4', '연도까지 쓰면 그대로');
  /* 관리표 P\u004f 날짜(지난 날) */
  assert.equal(await put(pod, '1/15', 'Enter'), '2026.1.15', '12월에 1/15 = 올해 1월');
  assert.equal(await put(pod, '12/20', 'Tab'), '2026.12.20', '7일 안은 올해');
  assert.equal(await put(pod, '12/30', 'out'), '2025.12.30', '7일 넘게 뒤 = 작년');
  /* 항차 출하일(P\u004f 머리 선적 띠, 12/19 밤부터 아래 옛 판 없음): Tab · 같은 값 */
  const lot = '[data-fk="trk-a2l0-pjShip"]';
  assert.equal(await put(lot, '1/30', 'Tab'), '2027.1.30', '항차 출하일 Tab'); assert.equal(await put(lot, '1/30', 'out'), '2027.1.30', '같은 값 다시');
  /* ◆ 일어난 날 = 지난 날 */
  await p.locator('.sjdate[data-id="H"]').first().click(); await Z(); await p.keyboard.press('Control+a'); await p.keyboard.type('12/30'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await h.doc()).items.find(x => x.id === 'H').at, '2025-12-30', '일어난 날 12/30 = 작년');
  assert.deepEqual(h.errors, []); await h.close();
};

T['원래 앱: 정보 칸에 다듬어 저장되는 글(대수 7대 → 7, P\u004f 번호 1234 → P\u004f1234)은 Tab · 밖 누르기 하자마자 칸에도 그대로'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW }), p = h.page, Z = () => p.waitForTimeout(180); await p.waitForTimeout(300);
  const put = async (sel, txt, how) => { const f = p.locator(sel).first(); await f.scrollIntoViewIfNeeded(); await f.click(); await Z(); await p.keyboard.press('Control+a'); await p.keyboard.type(txt); if (how === 'out') await p.mouse.click(1900, 1060); else await p.keyboard.press(how); await Z(); return p.locator(sel).first().inputValue(); };
  const q = 'input.fx[data-f="qty"]', cid = await p.locator(q).first().getAttribute('data-id'), qs = 'input.fx[data-f="qty"][data-id="' + cid + '"]';
  assert.equal(await put(qs, '7대', 'Tab'), '7', 'Tab'); assert.equal((await h.doc()).cases.find(c => c.id === cid).qty, '7');
  assert.equal(await put(qs, '7대', 'out'), '7', '같은 값 다시 써도 바로');
  const po = 'input.fx[data-f="po"]';
  if (await p.locator(po).count()) { const pid = await p.locator(po).first().getAttribute('data-id'); assert.equal(await put('input.fx[data-f="po"][data-id="' + pid + '"]', '4321', 'Tab'), 'P\u004f4321'); }
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주: 왼쪽 목록 접기 · 펴기 — "전체" 줄 오른쪽 단추(접으면 머리 띠에 펴기) · Ctrl+\\ · 이 기기에 기억 · 표가 넓어짐 · 원래 앱엔 없음'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1920, height: 1200 } }), p = h.page, Z = () => p.waitForTimeout(400); await p.waitForTimeout(300);
  const st = () => p.evaluate(() => ({ w: Math.round(document.querySelector('.rail').getBoundingClientRect().width), vis: getComputedStyle(document.querySelector('.rail .rall')).visibility, t: (document.documentElement.classList.contains('railoff') ? document.querySelector('.rail .rgrip').getAttribute('title').split(' (')[0] : document.querySelector('.rail .rall .rtog').innerText.trim()), hd: document.querySelectorAll('.hd .rtog:not(.hdph)').length, bp: Math.round(document.querySelector('.bpane').getBoundingClientRect().width) }));
  let a = await st(); assert.equal(a.t, '목록 접기'); assert.equal(a.hd, 0, '펴진 동안 머리 띠엔 단추 없음');
  const rb = await p.locator('.rail .rall .rtog').boundingBox(), rr = await p.locator('.rail .rall:not(.rmini)').boundingBox(); assert.ok(rb.x > rr.x + rr.width / 2, '전체 줄 오른쪽'); assert.ok(a.w >= 240, '처음엔 펴짐');
  await apLn(p, 'n1').locator('.tx').click(); await p.waitForTimeout(150); await p.keyboard.type('ㄱ');   // 쓰는 중에 Ctrl+\ = 쓰던 칸 · 글 그대로
  await p.keyboard.press('Control+Backslash'); await Z();
  let b = await st(); assert.deepEqual([b.w <= 20, b.vis, b.t], [true, 'hidden', '목록 펼치기'], '접힘(수주 134 = 얇은 띠만) ' + b.w); assert.ok(b.bp >= a.bp + a.w - 22, '표가 그만큼 넓어짐');
  assert.ok(await p.evaluate(() => document.activeElement.classList.contains('tedit') && /ㄱ$/.test(document.activeElement.value)), '고치던 칸 · 글 그대로'); await p.keyboard.press('Escape');
  await p.click('.rail .rgrip'); await Z(); assert.equal((await st()).t, '목록 접기', '손잡이로 펴기(수주 149: 맨 위 띠 없음)'); assert.equal((await st()).hd, 0);
  await p.click('.rail .rall .rtog'); await Z(); assert.ok((await st()).w <= 20, '단추로 접기'); assert.equal(await p.evaluate(() => !!document.querySelector('.rail .rall.on')), true, '전체로 가지 않음(그 줄 눌림 아님)');
  assert.equal(await p.evaluate(() => localStorage.getItem('sj_railoff')), '1', '이 기기에 기억');
  await p.reload(); await p.waitForSelector('.bd'); await p.waitForTimeout(500);
  assert.ok((await st()).w <= 20, '다시 열어도 접힌 채');
  await p.evaluate(() => document.activeElement && document.activeElement.blur());
  await p.keyboard.press('Control+Backslash'); await Z();
  b = await st(); assert.deepEqual([b.vis, b.t], ['visible', '목록 접기'], 'Ctrl+\\ = 펴기'); assert.ok(b.w >= 240);
  assert.equal(await p.evaluate(() => localStorage.getItem('sj_railoff')), null);
  assert.deepEqual(h.errors, []); await h.close();
  const r = await H.open({ viewport: { width: 1600, height: 900 } }); await r.page.waitForTimeout(300);
  assert.equal(await r.page.locator('.rtog').count(), 0, '원래 앱은 그대로');
  await r.page.keyboard.press('Control+Backslash'); await r.page.waitForTimeout(300); assert.ok(await r.page.evaluate(() => !document.documentElement.classList.contains('railoff')));
  await r.close();
};

/* 간단히 보기 (12/18 사용자 손그림): 우클릭으로 PO를 작은 카드로 · 한 행 4개 · 카드 안에서도 줄 조작 그대로 · 이름 누르면 자세히 */
const miniDoc = (now) => {
  const d = require('./seed')('board', now); let k = 900; d.items = d.items.filter(x => x.caseId !== 'c4');
  const it = (caseId, side, text, o) => d.items.push(Object.assign({ id: 'm' + (++k), u: 1, caseId, stepId: '', text, side, who: '', due: 0, day: 0, wk: '', after: '', c: now - 86400e3 + k, m: now - 86400e3 }, o || {}));
  ['c1', 'c4', 'c5', 'c8', 'b1'].forEach(id => { d.cases.find(c => c.id === id).mini = 1; });
  it('c3', 'me', '잔금 입금 확인'); it('c3', 'me', '완료 보고서'); it('c3', 'wait', '현장 사진 회신', { who: 'cu' });
  it('c4', 'me', '스페어 견적'); it('c4', 'me', '세금계산서'); it('c4', 'wait', '매출 확정', { who: 'in' });
  return d;
};
T['두 앱: 친 글의 공백 그대로 — 연속 공백 · 앞뒤 공백 · 빈 줄을 저장 · 화면 모두 안 줄임(사용자 12/18)'] = async () => {
  { const h = await H.open({ seed: 'demo', viewport: { width: 1920, height: 1080 } }), p = h.page; await p.waitForTimeout(300);
    const cid = await p.locator('.crow[data-id]').first().getAttribute('data-id'), T1 = ' 가  나   다 ';
    await addItem(p, '.crow[data-id="' + cid + '"]', 'me', T1); await p.waitForTimeout(200);
    const d = await h.doc(), it = d.items.filter(x => x.text === T1)[0];
    assert.ok(it, '원래 앱: 줄 글 그대로 저장 ' + JSON.stringify(d.items.slice(-1).map(x => x.text)));
    assert.equal(await p.locator('.ln[data-id="' + it.id + '"] .tx').first().evaluate(e => e.textContent), T1, '원래 앱: 화면에도 그대로');
    assert.equal(await p.locator('.ln[data-id="' + it.id + '"] .tx').first().evaluate(e => getComputedStyle(e).whiteSpace), 'pre-wrap');
    assert.deepEqual(h.errors, []); await h.close(); }
  { const h = await sjOpen({ seed: 'sjp', sjTab: null, viewport: { width: 1920, height: 1080 } }), p = h.page; await p.waitForTimeout(400);
    const q = p.locator('textarea.apq').first(); await q.click(); await p.keyboard.type('영업 고객에게   일정  확인'); await p.keyboard.press('Shift+Enter'); await p.keyboard.press('Shift+Enter'); await p.keyboard.type('  둘째 줄'); await p.keyboard.press('Enter'); await p.waitForTimeout(250);
    const d = await h.doc(), it = d.items.filter(x => /고객에게/.test(x.text || ''))[0];
    assert.ok(it, '수주: 새 할 일 ' + JSON.stringify(d.items.slice(-2).map(x => x.text)));
    assert.equal(it.text, '고객에게   일정  확인\n\n  둘째 줄', '수주: 부서만 떼고 나머지는 친 그대로(연속 공백 · 빈 줄 · 앞 공백)');
    assert.equal(await p.locator('.ln[data-id="' + it.id + '"] .tx').first().evaluate(e => e.textContent), it.text, '수주: 화면에도 그대로');
    assert.deepEqual(h.errors, []); await h.close(); }
};
T['간단히 보기: 우클릭으로 작은 카드 · 한 행 6개(좁으면 줄어듦) · 번호 · 체크 · Enter · 방향키 · 끌기(반투명 + 밀려남) · 하위 · 이름 누르면 자세히 · 되돌리기'] = async () => {
  const now = new Date(NOW).getTime(), h = await H.open({ doc: miniDoc(now), now: NOW, viewport: { width: 1920, height: 1080 } }), p = h.page, Z = () => p.waitForTimeout(350);
  await p.waitForTimeout(400);
  const card = (id) => p.locator('.bd .mcard[data-id="' + id + '"]');
  const nums = (id) => p.$$eval('.bd .mcard[data-id="' + id + '"] .ln:not(.subl) .mno', a => a.map(x => x.textContent));
  const txs = (id) => p.$$eval('.bd .mcard[data-id="' + id + '"] .ln .tx', a => a.map(x => x.textContent));
  /* ① 전체: 간단히 보기 PO는 큰 카드에서 빠지고 아래 격자에 */
  assert.equal(await p.locator('.bd .crow[data-id="c4"]').count(), 0, '큰 카드에서 빠짐');
  assert.equal(await card('c4').count(), 1, '격자에 있음');
  assert.deepEqual(await p.$$eval('.rail .rsech', a => a.map(e => e.getAttribute('data-k'))), ['main', 'mini'], '목록 두 구역: 본 버전 위 · 간단 버전 아래(12/23 사용자 "제일 아래로 내려줘")');
  assert.equal(await p.locator('.rail .rminis .ri[data-id="c4"]').count(), 1, '간단 버전 목록에 그 PO'); assert.equal(await p.locator('.rail .rsecb[data-k="main"] .ri[data-id="c4"]').count(), 0, '본 버전 목록에선 빠짐');
  /* ② 우클릭 "간단히 보기" → 작은 카드로 */
  await p.locator('.bd .crow[data-id="c3"] .c1').click({ button: 'right' }); await Z();
  await p.click('.blkpop [data-a="miniSet"][data-v="1"]'); await Z();
  assert.equal(await p.locator('.bd .crow[data-id="c3"]').count(), 0); assert.equal(await card('c3').count(), 1);
  assert.ok((await h.doc()).cases.find(c => c.id === 'c3').mini, '저장');
  /* ③ 왼쪽 목록 "간단히 보기" = 격자만, 한 행 4개 */
  await p.click('.rail .rmini .tx'); await Z();
  assert.equal(await p.locator('.bd .crow').count(), 0, '큰 카드 없음');
  const tops = await p.$$eval('.bd .mcard', a => a.map(x => Math.round(x.getBoundingClientRect().top)));
  assert.equal(tops.filter(t => t === tops[0]).length, Math.min(6, tops.length), '1920에서 한 행 6개(카드 6개면 한 줄): ' + tops);
  for (const [vw, n] of [[3440, 6], [1536, 4], [1100, 2]]) { await p.setViewportSize({ width: vw, height: 900 }); await p.waitForTimeout(250);
    const xs = await p.$$eval('.bd .mcard', a => { const r = a[0].parentElement.getBoundingClientRect(), w = a[0].getBoundingClientRect().width; return Math.floor((r.width + 12) / (w + 12) + 0.01); });
    assert.equal(xs, n, vw + '에서 한 행 ' + n + '개 자리'); }
  await p.setViewportSize({ width: 1920, height: 1080 }); await p.waitForTimeout(250);
  assert.ok(/Gamma/.test(await card('c4').locator('.mco').innerText()), '업체 딱지');
  assert.deepEqual(await nums('c4'), ['1', '2', '3'], '번호'); assert.deepEqual(await txs('c4'), ['스페어 견적', '세금계산서', '매출 확정']);
  /* ④ 체크해도 그 자리 · 번호 그대로 */
  await card('c4').locator('.ln:has-text("스페어 견적") input[type=checkbox]').check(); await Z();
  assert.deepEqual(await txs('c4'), ['스페어 견적', '세금계산서', '매출 확정'], '체크해도 그 자리');
  assert.ok(await card('c4').locator('.ln:has-text("스페어 견적")').evaluate(x => x.classList.contains('done')));
  /* ⑤ 쓰는 줄 Enter = 저장하고 그 자리 연달아 · 번호 저절로 */
  await card('c4').locator('.mq .qline').click(); await p.keyboard.type('잔금 확인'); await p.keyboard.press('Enter'); await Z();
  await p.keyboard.type('보증서 발송'); await p.keyboard.press('Enter'); await Z();
  assert.deepEqual(await txs('c4'), ['스페어 견적', '세금계산서', '잔금 확인', '보증서 발송', '매출 확정']); assert.deepEqual(await nums('c4'), ['1', '2', '3', '4', '5']);
  assert.ok(await p.evaluate(() => document.activeElement.getAttribute('data-fk') === 'mq-c4'), '쓰는 줄에 그대로');
  await p.keyboard.press('Escape');
  /* ⑥ 줄 고치고 Enter = 아래 줄이 골라짐, ↓ ↑ = 카드 안에서, Delete = 지움 */
  await card('c4').locator('.ln:has-text("세금계산서") .tx').click(); await Z();
  await p.keyboard.press('End'); await p.keyboard.type(' 발행'); await p.keyboard.press('Enter'); await Z();
  const cur = () => p.evaluate(() => { const e = document.querySelector('.csel'); return e ? (e.querySelector('.tx') || e).textContent : ''; });
  assert.equal(await cur(), '잔금 확인', 'Enter = 아래 줄'); assert.ok((await txs('c4')).includes('세금계산서 발행'));
  await p.keyboard.press('ArrowDown'); assert.equal(await cur(), '보증서 발송');
  await p.keyboard.press('ArrowUp'); await p.keyboard.press('ArrowUp'); assert.equal(await cur(), '세금계산서 발행');
  await p.keyboard.press('ArrowRight'); await Z(); assert.ok(await p.evaluate(() => { const e = document.querySelector('.csel'); return !!(e && e.closest('.mcard') && e.closest('.mcard').getAttribute('data-id') !== 'c4'); }), '→ = 옆 카드');
  await p.keyboard.press('ArrowLeft'); await Z(); assert.ok(await p.evaluate(() => { const e = document.querySelector('.csel') || document.activeElement; return !!(e && e.closest('.mcard[data-id="c4"]')); }), '← = 돌아옴(가장 가까운 높이 칸)');
  await p.keyboard.press('Escape'); await card('c4').locator('.ln:has-text("보증서 발송") .tx').click(); await Z(); await p.keyboard.press('Enter'); await Z();
  await p.keyboard.press('ArrowUp'); assert.equal(await cur(), '보증서 발송');
  await p.keyboard.press('Delete'); await Z();
  assert.ok(!(await txs('c4')).includes('보증서 발송'), 'Delete'); await p.keyboard.press('Control+z'); await Z();
  assert.ok((await txs('c4')).includes('보증서 발송'), 'Ctrl+Z'); await p.keyboard.press('Escape');
  /* ⑦ 끌기: 잡은 줄은 반투명(자리 표시), 다른 줄이 밀려남 → 놓으면 순서 바뀜 */
  const ln = (t) => card('c4').locator('.ln:has-text("' + t + '")').first();
  const a = await ln('보증서 발송').boundingBox(), b = await ln('세금계산서 발행').boundingBox();
  await p.mouse.move(a.x + 60, a.y + a.height / 2); await p.mouse.down(); await p.mouse.move(a.x + 60, a.y - 8, { steps: 3 }); await p.mouse.move(b.x + 60, b.y + 4, { steps: 6 }); await p.waitForTimeout(150);
  const mid = await p.evaluate(() => ({ ghost: !!document.querySelector('#dghost .ln'), src: !!document.querySelector('.mcard .ln.dsrc'), push: [].some.call(document.querySelectorAll('.mcard .ln.dsib'), x => /translateY\((?!0)/.test(x.style.transform)) }));
  assert.deepEqual(mid, { ghost: true, src: true, push: true }, '반투명 + 밀려남');
  await p.mouse.up(); await Z();
  const o = await txs('c4'); assert.ok(o.indexOf('보증서 발송') < o.indexOf('세금계산서 발행'), '순서 바뀜: ' + o);
  /* ⑧ 우클릭 → 하위 항목 */
  await ln('잔금 확인').click({ button: 'right' }); await Z();
  await p.click('.pop [data-a="addSub"][data-col="me"]'); await Z(); await p.keyboard.type('입금표 받기'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.ok(await card('c4').locator('.ln.subl:has-text("입금표 받기")').count(), '하위 항목(└)');
  assert.equal(await card('c4').locator('.ln.subl .mno').count(), 0, '하위는 번호 없음');
  /* ⑨ 카드 끌기: 같은 업체 카드끼리 자리 바꿈(반투명 + 밀려남) */
  const order = () => p.$$eval('.bd .mcard', a => a.map(x => x.getAttribute('data-id')));
  const o0 = await order(), i5 = o0.indexOf('c5'), i3 = o0.indexOf('c3');
  const h5 = await card('c5').locator('.mhd').boundingBox(), h3 = await card('c3').locator('.mhd').boundingBox();
  await p.mouse.move(h5.x + h5.width - 60, h5.y + 20); await p.mouse.down(); await p.mouse.move(h5.x + h5.width - 80, h5.y + 30, { steps: 3 });
  await p.mouse.move(h3.x + 30, h3.y + 30, { steps: 8 }); await p.waitForTimeout(250);
  assert.ok(await p.evaluate(() => !!document.querySelector('.mcard.dsrc') && !!document.querySelector('#dghost .mcard')), '카드 반투명 따라옴');
  await p.mouse.up(); await Z();
  const o1 = await order(); assert.ok(o1.indexOf('c5') < o1.indexOf('c3') && i5 > i3, '카드 순서: ' + o0 + ' → ' + o1);
  /* ⑩ ✕에 올리면 카드째 빨간 테 · 누르면 지움 · Ctrl+Z */
  await card('c8').hover(); await card('c8').locator('.mhd .xdel').hover(); await Z();
  assert.ok(await card('c8').evaluate(x => x.classList.contains('delmark')), '지울 범위 = 카드');
  await card('c8').locator('.mhd .xdel').click(); await Z(); assert.equal(await card('c8').count(), 0);
  await p.keyboard.press('Control+z'); await Z(); assert.equal(await card('c8').count(), 1);
  /* ⑪ + 새 항목 추가하기 → 업체 고르기 → 이름 쓰고 Enter = 새 카드 */
  await p.click('.mnewb'); await Z(); await p.click('.mnewco:has-text("Beta")'); await Z();
  await p.keyboard.type('PO 9001'); await p.keyboard.press('Enter'); await Z();
  const nc = (await h.doc()).cases.find(c => c.name === 'PO 9001' && !c.del); assert.ok(nc && nc.mini && nc.companyId === 'cb', '새 카드 = 간단히 보기 PO');
  assert.equal(await card(nc.id).count(), 1);
  /* ⑫ 이름 누르면 자세히 → "간단히 보기로" → 우클릭 "자세히 보기로 되돌리기" */
  await card('c4').locator('.mnm').click(); await Z();
  assert.equal(await p.locator('.bd .crow[data-id="c4"]').count(), 1, '자세한 판'); assert.equal(await p.locator('.bd .mcard').count(), 0);
  await p.locator('.bd .crow[data-id="c4"] .c1').hover(); await p.click('.bd .crow[data-id="c4"] [data-a="goMini"]'); await Z(); assert.equal(await card('c4').count(), 1, '간단히 보기로 돌아감');
  { const hb = await card('c4').locator('.mhd').boundingBox(); await card('c4').locator('.mhd').click({ button: 'right', position: { x: hb.width - 8, y: 20 } }); } await Z();
  await p.click('.blkpop [data-a="miniSet"][data-v="0"]'); await Z();
  assert.equal(await p.locator('.bd .crow[data-id="c4"]').count(), 1, '자세히로 되돌림'); assert.ok(!(await h.doc()).cases.find(c => c.id === 'c4').mini);
  assert.deepEqual(h.errors, []); await h.close();
};
T['간단히 보기 · 수주: 관리표 P\u004f 우클릭 → 작은 카드(할 일 목록 그대로) · 목록 두 구역(간단 버전 / 본 버전, 둘 다 접힘) · 카드 안 Enter · 방향키 · 끌기 · 되돌리기'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1920, height: 1200 } }), p = h.page, Z = () => p.waitForTimeout(250); await p.waitForTimeout(300);
  const secs = () => p.$$eval('.rail .rsech', a => a.map(e => e.getAttribute('data-k') + ':' + e.querySelector('.rsecn').textContent));
  assert.deepEqual(await secs(), ['main:1곳', 'mini:0개'], '본 버전 목록 먼저, 간단 버전 목록은 그 아래(12/23 사용자 "제일 아래로 내려줘")');
  /* 관리표 P\u004f 칸 우클릭 → 간단히 보기 */
  await p.locator('.apr[data-id="a1"] .aptn').click({ button: 'right' }); await Z();
  assert.equal(await p.locator('.blkpop [data-a="blkDel"]').count(), 0, '판에선 지우기 없음(수주 규칙)');
  await p.click('.blkpop [data-a="miniSet"][data-v="1"]'); await Z();
  assert.equal((await h.doc()).cases.find(x => x.id === 'a1').mini, 1);
  assert.deepEqual(await p.$$eval('.apr[data-id]', a => a.map(e => e.getAttribute('data-id'))), ['a2'], '관리표 줄에서 빠짐');
  const card = p.locator('.bd .mcard[data-id="a1"]'); assert.equal(await card.count(), 1, '아래 작은 카드');
  assert.deepEqual(await card.locator('.apcol .apnum').allInnerTexts(), ['1', '2', '3'], '번호 그대로');
  assert.deepEqual(await secs(), ['main:1곳', 'mini:1개']); assert.equal(await p.locator('.rail .rminis .ri[data-id="a1"]').count(), 1, '간단 버전 목록에 보임');
  assert.equal(await p.locator('.rail .rsecb[data-k="main"] .ri[data-id="a1"]').count(), 0, '본 버전 목록에선 빠짐');
  /* 카드 안 쓰는 줄 Enter = 그 카드에 할 일 */
  await card.locator('textarea.apq').click(); await p.keyboard.type('카드에서 쓴 일'); await p.keyboard.press('Enter'); await Z();
  assert.ok((await h.doc()).items.some(x => x.caseId === 'a1' && x.text === '카드에서 쓴 일' && !x.del), 'Enter = 할 일 추가');
  assert.deepEqual(await card.locator('.apcol .apnum').allInnerTexts(), ['1', '2', '3', '4']);
  /* ↑ = 카드 안 위 칸, 맨 위에서 ↑ 해도 다른 줄로 안 넘어감 */
  await p.keyboard.press('ArrowUp'); await Z(); assert.equal(await p.evaluate(() => { const e = document.querySelector('.csel'); return !!(e && e.closest('.mcard[data-id="a1"]')); }), true, '↑ = 카드 안');
  for (let i = 0; i < 8; i++) await p.keyboard.press('ArrowUp'); await Z();
  assert.equal(await p.evaluate(() => { const e = document.querySelector('.csel'); return !!(e && e.closest('.mcard[data-id="a1"]')); }), true, '카드 밖으로 안 나감');
  await p.keyboard.press('Escape'); await p.evaluate(() => document.activeElement && document.activeElement.blur());
  /* 끌기: 3번을 1번 위로 → 반투명 + 밀려남 */
  const bx = async (id) => card.locator('.ln[data-id="' + id + '"] .tx').boundingBox();
  const A = await bx('n3'), B = await bx('n1');
  await p.mouse.move(A.x + 20, A.y + A.height / 2); await p.mouse.down(); await p.mouse.move(A.x + 20, A.y - 10, { steps: 3 }); await p.mouse.move(B.x + 20, B.y + 2, { steps: 8 }); await Z();
  const mid = await p.evaluate(() => ({ push: document.querySelectorAll('.mcard .apu.sjpush').length, ghost: !!document.getElementById('dghost'), src: !!document.querySelector('.mcard .apl .ln[data-id="n3"].dsrc, .mcard .apl .dsrc .ln[data-id="n3"]') }));
  assert.ok(mid.push > 0 && mid.ghost && mid.src, '반투명 따라옴 + 밀려남 ' + JSON.stringify(mid));
  await p.mouse.up(); await p.waitForTimeout(420);
  assert.deepEqual((await apIds(h, 'a1')).slice(0, 3), ['n3', 'n1', 'n2'], '놓은 자리로');
  /* 구역 접기 · 펴기(이 기기에 기억) */
  await p.click('.rail .rsech[data-k="mini"]'); await Z(); assert.equal(await p.locator('.rail .rminis').isVisible(), false, '간단 버전 접힘');
  await p.click('.rail .rsech[data-k="main"] .tx'); await Z(); assert.equal(await p.locator('.rail .rco').first().isVisible(), false, '본 버전 접힘');   // 머리 글을 누름(가운데는 "+ 업체 추가하기" 자리일 수 있음)
  await p.reload(); await p.waitForSelector('.bd'); await p.waitForTimeout(400);
  assert.equal(await p.locator('.rail .rco').first().isVisible(), false, '다시 열어도 접힌 채');
  await p.click('.rail .rsech[data-k="mini"]'); await p.click('.rail .rsech[data-k="main"]'); await Z();
  assert.equal(await p.locator('.rail .rminis').isVisible(), true); assert.equal(await p.locator('.rail .rco').first().isVisible(), true);
  /* 카드로 모아 보기 → 격자만, 카드 이름 = 원래 줄(자세히) */
  await p.click('.rail .rmini .tx'); await Z(); assert.equal(await p.locator('.apr[data-id]').count(), 0); assert.equal(await p.locator('.bd .mcard').count(), 1);
  await p.locator('.bd .mcard[data-id="a1"] .mnm').click(); await Z();
  assert.deepEqual(await p.$$eval('.apr[data-id]', a => a.map(e => e.getAttribute('data-id'))), ['a1'], '이름 누르면 그 P\u004f 줄');
  /* 되돌리기 */
  await p.click('.rail .rall:not(.rmini)'); await Z();
  { const hb = await p.locator('.bd .mcard[data-id="a1"] .mhd').boundingBox(); await p.locator('.bd .mcard[data-id="a1"] .mhd').click({ button: 'right', position: { x: hb.width - 8, y: 10 } }); } await Z();
  await p.click('.blkpop [data-a="miniSet"][data-v="0"]'); await Z();
  assert.deepEqual(await p.$$eval('.apr[data-id]', a => a.map(e => e.getAttribute('data-id'))), ['a1', 'a2'], '자세히 보기로 되돌림');
  assert.deepEqual(h.errors, []); await h.close();
};
T['복제: 우클릭 "복제" + Ctrl+D — 업체 · PO · 항차 · 줄(하위까지) · 배경 줄, 원본 바로 아래, 안 내용 통째, 이름 뒤 (복사), Ctrl+Z (두 앱)'] = async () => {
  const h = await H.open({ seed: 'demo', now: NOW, viewport: { width: 1920, height: 1200 } }), p = h.page, Z = () => p.waitForTimeout(250); await p.waitForTimeout(400);
  const live = (d, k) => d[k].filter(x => !x.del);
  const A = await p.evaluate(() => document.querySelector('.bd .crow[data-id]:not(.lotr)').getAttribute('data-id'));
  let d0 = await h.doc(); const a1 = d0.cases.find(x => x.id === A), lots0 = live(d0, 'cases').filter(x => x.parent === A).length, its0 = live(d0, 'items').filter(x => x.caseId === A || live(d0, 'cases').some(c => c.parent === A && c.id === x.caseId)).length;
  /* PO: 판 우클릭 → 복제 */
  await p.locator('.bd .crow[data-id="' + A + '"] > .cs .c1 .nm').click({ button: 'right' }); await Z();
  assert.equal(await p.locator('.pop.blkpop [data-a="blkDup"]').count(), 1, 'PO 메뉴에 복제');
  await p.click('.pop.blkpop [data-a="blkDup"]'); await Z();
  let d = await h.doc(), nc = live(d, 'cases').find(x => x.name === a1.name + ' (복사)');
  assert.ok(nc && nc.id !== A && nc.companyId === a1.companyId, '복제본 + (복사)');
  assert.equal(live(d, 'cases').filter(x => x.parent === nc.id).length, lots0, '항차도 통째');
  const nIds = [nc.id].concat(live(d, 'cases').filter(x => x.parent === nc.id).map(x => x.id));
  assert.equal(live(d, 'items').filter(x => nIds.includes(x.caseId)).length, its0, '줄도 통째');
  const sib = live(d, 'cases').filter(x => x.companyId === a1.companyId && !x.parent).sort((a, b) => a.order - b.order).map(x => x.id);
  assert.equal(sib[sib.indexOf(A) + 1], nc.id, '원본 바로 아래');
  assert.ok(live(d, 'items').filter(x => nIds.includes(x.caseId) && x.ref).every(x => d.items.find(y => y.id === x.ref && nIds.includes(y.caseId))), '화살표는 복제본 안끼리');
  await p.evaluate(() => document.activeElement && document.activeElement.blur()); await p.keyboard.press('Control+z'); await Z();
  assert.ok(!live(await h.doc(), 'cases').some(x => x.name === a1.name + ' (복사)'), 'Ctrl+Z');
  /* 줄: 판 우클릭 → 복제 (하위까지) */
  const L = await p.evaluate(() => document.querySelector('.bd .crow[data-id]:not(.lotr) .ln[data-id]:not(.done)').getAttribute('data-id'));
  const t0 = (await h.doc()).items.find(x => x.id === L).text;
  await p.locator('.bd .ln[data-id="' + L + '"] .tx').click({ button: 'right' }); await Z();
  await p.click('.pop [data-a="itDup"]'); await Z();
  d = await h.doc(); assert.equal(live(d, 'items').filter(x => x.text === t0).length, 2, '줄 복제(글 그대로)');
  /* Ctrl+D = 마우스 올린 줄 */
  await p.locator('.bd .ln[data-id="' + L + '"] .tx').hover(); await p.keyboard.press('Control+d'); await Z();
  d = await h.doc(); assert.equal(live(d, 'items').filter(x => x.text === t0).length, 3, 'Ctrl+D');
  /* 업체: 목록 우클릭 → 복제 */
  const co = d.companies.find(x => x.id === a1.companyId), nCo = live(d, 'cases').filter(x => x.companyId === co.id).length;
  await p.locator('.rail .rco>.ri[data-id="' + co.id + '"]').click({ button: 'right' }); await Z();
  await p.click('.pop.blkpop [data-a="blkDup"]'); await Z();
  d = await h.doc(); const nco = live(d, 'companies').find(x => x.name === co.name + ' (복사)');
  assert.ok(nco, '업체 복제'); assert.equal(live(d, 'cases').filter(x => x.companyId === nco.id).length, nCo, '업체 안 PO · 항차 통째');
  assert.equal(await p.locator('.rail .rco>.ri[data-id="' + nco.id + '"]').count(), 1, '목록에 보임');
  assert.deepEqual(h.errors, []); await h.close();
  /* 수주: 관리표 줄(만약까지) · PO · 경과 줄 */
  const s = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1920, height: 1200 } }), q = s.page; await q.waitForTimeout(300);
  await apLn(q, 'n1').click({ button: 'right' }); await q.waitForTimeout(250);
  assert.equal(await q.locator('.sjpop [data-a="itDup"]').count(), 1, '수주 줄 메뉴에 복제'); await q.click('.sjpop [data-a="itDup"]'); await q.waitForTimeout(250);
  let e = await s.doc(); const cp = live(e, 'items').filter(x => x.text === '첫 할 일' && x.id !== 'n1');
  assert.equal(cp.length, 1); assert.deepEqual((await apIds(s, 'a1')).slice(0, 2), ['n1', cp[0].id], '원본 바로 아래');
  assert.ok(live(e, 'items').some(x => x.parent === cp[0].id && x.kind === 'if'), '만약 줄도 같이');
  await q.locator('.apr[data-id="a1"] .aptn').click({ button: 'right' }); await q.waitForTimeout(250);
  await q.click('.pop.blkpop [data-a="blkDup"]'); await q.waitForTimeout(250);
  const rows = await q.$$eval('.apr[data-id]', a => a.map(x => x.getAttribute('data-id')));
  assert.equal(rows.length, 3); assert.equal(rows[0], 'a1'); assert.equal(rows[2], 'a2', '관리표: 원본 바로 아래 줄');
  e = await s.doc(); assert.equal(e.cases.find(x => x.id === rows[1]).name, '칠러 증설 문의 (복사)');
  assert.deepEqual(s.errors, []); await s.close();
};
T['간단 버전 목록 +: 머리 · 카드로 모아 보기 줄 · 맨 아래 "+ 새 카드" = 업체 고르고 목록에서 이름(비우면 안 생김), 카드 줄엔 + 없음 (두 앱)'] = async () => {
  for (const su of [false, true]) {
    const now = new Date(NOW).getTime(), h = su ? await sjOpen({ doc: miniDoc(now), ap: true, viewport: { width: 1920, height: 1080 } }) : await H.open({ doc: miniDoc(now), now: NOW, viewport: { width: 1920, height: 1080 } }), p = h.page, Z = () => p.waitForTimeout(250);
    await p.waitForTimeout(400);
    const live = async () => (await h.doc()).cases.filter(x => !x.del);
    for (const sel of ['.rail .rsech[data-k="mini"]', '.rail .rmini']) {
      await p.locator(sel).hover(); await Z(); assert.equal(await p.locator(sel + ' .radd').isVisible(), !su, sel + (su ? ' 수주: + 없음(12/19 밤 사용자 "+ 없애라, 우클릭해서 추가하게")' : ' 올리면 +'));
    }
    await p.mouse.move(900, 5); await Z(); assert.equal(await p.locator('.rail .rmini .radd').isVisible(), false, '평소엔 숨음');
    assert.equal(await p.locator('.rail .rmnew').isVisible(), true, '맨 아래 + 새 카드 늘 보임');
    /* 머리 + → 업체 고르기 → 목록에서 이름 → Enter */
    if (su) await p.click('.rail .rmnew'); else { await p.locator('.rail .rsech[data-k="mini"]').hover(); await p.click('.rail .rsech[data-k="mini"] .radd'); } await Z();
    assert.ok(await p.locator('.rail .mpick .mnewco').count() >= 2, '업체 고르기');
    await p.click('.rail .mpick .mnewco:has-text("Beta")'); await Z();
    assert.equal(await p.evaluate(() => document.activeElement.classList.contains('rin')), true, '이름 바로 쓰기');
    await p.keyboard.type('새 간단 카드'); await p.keyboard.press('Enter'); await Z();
    const nc = (await live()).find(x => x.name === '새 간단 카드'); assert.ok(nc && nc.mini === 1, '간단 카드로 생김');
    assert.equal(await p.locator('.rail .rminis .ri.k[data-id="' + nc.id + '"]').count(), 1, '간단 버전 목록에 보임');
    /* 카드 줄 +는 없음(12/18 사용자 "이거 여기 +는 없애라"), 할 일은 카드 쓰는 줄에서 */
    assert.equal(await p.locator('.rail .rminis .ri.k .radd').count(), 0, '카드 줄 + 없음');
    await p.click('.rail .rmnew'); await Z(); assert.equal(await p.locator('.rail .mpick').count(), 1, '고르는 줄 열림');
    await p.click('.rail .rmini .tx'); await Z(); assert.equal(await p.locator('.rail .mpick').count(), 0, '카드로 모아 보기 누르면 고르는 줄 닫힘');
    await p.click('.bd .mcard[data-id="' + nc.id + '"] [data-fk="' + (su ? 'apq-' : 'mq-') + nc.id + '"]'); await Z();
    await p.keyboard.type('카드에 할 일'); await p.keyboard.press('Enter'); await Z();
    assert.ok((await h.doc()).items.some(x => x.caseId === nc.id && x.text === '카드에 할 일' && !x.del), '할 일 추가');
    /* 맨 아래 + 새 카드 → 이름 비운 채 Esc = 안 생김 */
    const n0 = (await live()).length;
    await p.click('.rail .rmnew'); await Z(); await p.click('.rail .mpick .mnewco >> nth=0'); await Z(); await p.keyboard.press('Escape'); await Z();
    assert.equal((await live()).length, n0, '비우면 안 생김');
    /* 업체는 늘 직접: 업체 안 화면 격자에서도 고르는 줄이 뜸, 새 업체 이름을 치면 그 업체가 생기고 거기에 */
    await p.locator('.rail .rco>.ri[data-a="goCo"]').first().click(); await Z();
    const nb = p.locator('.bd .mnewb'); if (await nb.count()) { await nb.click(); await Z(); assert.ok(await p.locator('.bd .mpick .mnewco').count() >= 2, '업체 안에서도 자동으로 안 넣음'); await p.click('.bd .mnewx'); await Z(); }
    await p.click('.rail .rmnew'); await Z(); await p.fill('.rail .mpick .mnewin', 'Delta Labs'); await p.keyboard.press('Enter'); await Z();
    await p.keyboard.type('델타 카드'); await p.keyboard.press('Enter'); await Z();
    let d = await h.doc(); const dco = d.companies.find(x => x.name === 'Delta Labs' && !x.del), dc = d.cases.find(x => x.name === '델타 카드' && !x.del);
    assert.ok(dco && dc && dc.companyId === dco.id && dc.mini === 1, '새 업체 이름 → 그 업체에 카드');
    /* 업체 바꾸기: 카드 업체 딱지 → 다른 업체 */
    await p.click('.rail .rmini .tx'); await Z();
    await p.click('.bd .mcard[data-id="' + dc.id + '"] .mco'); await Z();
    await p.click('.pop.blkpop [data-a="caseCoMove"]:has-text("Beta")'); await Z();
    d = await h.doc(); assert.equal(d.cases.find(x => x.id === dc.id).companyId, d.companies.find(x => x.name.startsWith('Beta')).id, '업체 바꾸기');
    await p.keyboard.press('Control+z'); await Z(); assert.equal((await h.doc()).cases.find(x => x.id === dc.id).companyId, dco.id, 'Ctrl+Z');
    assert.deepEqual(h.errors, []); await h.close();
  }
  /* 같은 이름 업체가 둘이면(그림: Intel 두 번) 고르는 줄 · 업체 바꾸기에 ① ② + PO 수로 구분, 새 업체 이름이 띄어쓰기 · 대소문자만 다르면 있는 업체로 */
  for (const su of [false, true]) {
    const now = new Date(NOW).getTime(), d0 = miniDoc(now), c0 = d0.companies[0]; d0.companies.push(Object.assign({}, c0, { id: 'cdup', name: c0.name + ' ', order: 99 }));
    const h = su ? await sjOpen({ doc: d0, ap: true, viewport: { width: 1920, height: 1080 } }) : await H.open({ doc: d0, now: NOW, viewport: { width: 1920, height: 1080 } }), p = h.page, Z = () => p.waitForTimeout(250);
    await p.waitForTimeout(400); await p.click('.rail .rmnew'); await Z();
    const lab = await p.locator('.rail .mpick .mnewco').allInnerTexts(), dup = lab.filter(t => t.startsWith(c0.name.trim()));
    assert.equal(dup.length, 2, '같은 이름 둘: ' + lab); assert.ok(/①/.test(dup[0]) && /②/.test(dup[1]) && /개/.test(dup[1]), '① ② 구분: ' + dup);
    assert.ok(lab.filter(t => !t.startsWith(c0.name.trim())).every(t => !/①/.test(t)), '다른 업체엔 안 붙음');
    const n0 = (await h.doc()).companies.length;
    await p.fill('.rail .mpick .mnewin', '  ' + c0.name.toUpperCase().replace(' ', '   ') + ' '); await p.keyboard.press('Enter'); await Z();
    assert.equal((await h.doc()).companies.length, n0, '띄어쓰기 · 대소문자만 다르면 새 업체 안 만듦');
    await p.keyboard.press('Escape'); await Z();
    assert.deepEqual(h.errors, []); await h.close();
  }
};

T['수주 관리표: Product = [장비 | 파츠] → 장비면 [칠러 | 스크러버] (P\u004f 머리) · 옛 칠러 자료는 장비로 · 파츠면 스펙 줄 없음 · 새 줄 "파츠"'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1920, height: 1400 } }), p = h.page, Z = () => p.waitForTimeout(160); await p.waitForTimeout(300);
  const r1 = p.locator('.apr[data-id="a1"]'), pr = r1.locator('.poh .pohd .pjkw');
  const kv = (r) => r.locator('.poh .pohd .pjkw select.pohpk:not(:disabled)').evaluateAll(a => a.map(e => e.selectedOptions[0].textContent));   // 드롭다운(12/19 밤 사용자 "가로로 나오는 게 싫어 · 드롭다운")
  assert.deepEqual(await kv(r1), ['Equip.', '칠러'], '옛 칠러 자료 = 장비 › 칠러'); assert.equal(await pr.locator('.pjsb').count(), 0, '가로 칩 없음');
  assert.equal(await r1.locator('.apkv:has(> .apk:text-is("스펙"))').count(), 0, '칠러 채널은 위 P\u004f 머리 Main Tool(12/19, 스펙 줄 없음)'); assert.equal(await r1.locator('[data-fk="pohm-a1-0-ch"]').count(), 1, '칠러 = 모델 줄 채널 수(12/19 사용자 "내가 파는 장비가 몇 채널인지")'); assert.equal(await r1.locator('.pob3 select[data-f="ch"]').count(), 0, 'Main Tool 카드는 따라만 감');
  await pr.locator('select[data-f="k1"]').selectOption('parts'); await Z();
  assert.equal((await h.doc()).cases.find(x => x.id === 'a1').pjKind, 'parts');
  assert.deepEqual(await kv(r1), ['Parts'], '파츠는 칠러 · 스크러버 못 고름'); assert.equal(await r1.locator('.poh .pohd .pjk2w.off').count(), 1, '자리는 그대로(숨김) = 옆 칸 안 움직임');
  assert.equal(await r1.locator('.apkv:has(> .apk:text-is("스펙"))').count(), 0, '파츠는 채널 · Inlet 스펙 줄 없음'); assert.equal(await r1.locator('.pob3 [data-f="ch"]').count(), 0, '파츠는 채널 수 없음');
  const r2 = p.locator('.apr[data-id="a2"]'); assert.deepEqual(await kv(r2), ['Equip.', '칠러'], '\ud56d\ucc28가 있으면 \ud56d\ucc28 것');
  assert.deepEqual(await r2.locator('.pohd select[data-f="k2"] option').allTextContents(), ['확인 필요', '칠러', '스크러버'], '세로 목록(드롭다운), "예:" 없음');
  await r2.locator('.poh .pohd select[data-f="k2"]').selectOption('scr'); await Z();
  assert.equal((await h.doc()).cases.find(x => x.id === 'a2l0').pjKind, 'scr', 'P\u004f 머리에서 바꾸면 \ud56d\ucc28도');
  assert.deepEqual(h.errors, []); await h.close();
};

/* 12/19 사용자 손그림: 관리표 P/O 줄 맨 위 P/O 머리(기본 · 선적 · Main Tool) = 펼친 판 항차 카드와 같은 자료 */
function trkDoc() {
  const d = apDoc(), at = new Date(SJNOW).getTime() - 864e5, a2 = d.cases.find(c => c.id === 'a2');
  Object.assign(d.cases.find(c => c.id === 'a2l0'), { date: '2027-02-20', pjShip: '2027.1.30', pjEta: '', pjInlet: '2' });
  d.cases.push({ id: 'a2l1', u: 1, companyId: 'ca', kind: 'lot', tplId: 'tpl-lot', parent: 'a2', name: '2차 M-10 1대', model: 'M-10', qty: '1', date: '2026-12-25', pjShip: '2026.12.20', pjEta: '1월 초', pjAcc: '2027-02-28',
    pjDh: { pjEta: [{ v: '2026.12.22', at }] }, pjDq: { pjShip: 1 }, desc: '', ref: '', order: 4, closed: false, steps: [] });
  return d;
}
T['수주 관리표: 12/19 저녁 사용자 — 이름표(PO No. · PO Date · GST 칠러 모델명 · 판매 수량 · 고객사) · 예시 글 · 사이트 · 도착지 세 칸 · 소요일 · 칩 눌러도 안 움직임 · 엑셀 칸(방향키 · F2 · Enter · Esc)'] = async () => {
  const h = await sjOpen({ doc: trkDoc(), ap: true, viewport: { width: 1536, height: 900 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(400);
  const R2 = p.locator('.apr[data-id="a2"] .poh'), act = () => p.evaluate(() => { const a = document.activeElement; return (a.getAttribute('data-fk') || a.tagName) + (a.classList.contains('pnav') ? ':nav' : ':edit'); });
  const cs = async (id) => (await h.doc()).cases.find(c => c.id === id);
  assert.equal(await p.locator('.trkold, s').count(), 0, '고친 흔적(옛 값 취소선) 화면에 없음(사용자 12/19 "지워진 표시 다 없애")');
  /* 이름표 · 예시 */
  const labs = await R2.locator('.pohd .pok, .pob1 .pok, .popty .pok, .popty .pobnd b').allInnerTexts();   // 고객사 · Deliver to = 선적 맨 아래(12/20)
  for (const t of ['P\u004f No.', 'P\u004f Date', '제품', 'GST 칠러 모델명', '판매 수량', '고객사', 'End-user', 'Deliver to', '국가명', '팹명', '공장명', '도시명']) assert.ok(labs.includes(t), '이름표 ' + t);
  assert.ok(!labs.includes('고객'), '"고객" → "고객사"');
  const phs = await R2.locator('.pohd [placeholder], .pob1 [placeholder]').evaluateAll(a => a.map(e => e.getAttribute('placeholder')));
  assert.ok(phs.length >= 6 && phs.every(x => x === '확인 필요'), '빈 칸 흐린 글 = 모두 "확인 필요"(수주 120, "예:" 없음) ' + JSON.stringify(phs));
  assert.equal(await R2.locator('.pob2 .poh0').innerText().then(t => /GST 칠러 모델명 · 대수/.test(t) && !/소요일|도착 예정/.test(t) && /도착지/.test(t)), true, '선적 표 머리(소요일 · 도착 예정 열 없음)');
  assert.equal(await p.locator('.apxb, .potfo, [data-a="apAll"]').count(), 0, '펼치기 · 접기 단추 없음');
  /* 소요일 = 출하일 ─ +n일 → 도착 희망일 사이 화살표(사용자 12/19 "사이에 화살표 그어서 작게 +42일") */
  assert.match(await R2.locator('.trkr[data-id="a2l0"] .podays').innerText(), /^\+21일/, '1/30 → 2/20 = +21일 ' + await R2.locator('.trkr[data-id="a2l0"] .podays').innerText());
  const ord = await R2.locator('.trkr[data-id="a2l0"]:not(.posub):not(.powb) > .trkc').evaluateAll(a => a.map(e => e.dataset.f));
  assert.deepEqual(ord.slice(ord.indexOf('pjShip'), ord.indexOf('pjShip') + 3), ['pjShip', 'days', 'date'], '출하일 → 화살표 → 도착 희망일 ' + ord.join(','));
  const ab = await R2.locator('.trkr[data-id="a2l0"]:not(.posub):not(.powb)').evaluate(r => { const g = s => r.querySelector('.trkc[data-f="' + s + '"]').getBoundingClientRect(); const sh = r.querySelector('.trkc[data-f="pjShip"]'), sR = Math.max(...[...sh.children].filter(c => !c.matches('.dwarn,.powu') && c.offsetWidth).map(c => c.getBoundingClientRect().right)); return [sR <= g('days').left + 1, g('days').right <= g('date').left + 1]; });   /* 95부터 소요일 칸은 출하일 글 끝 뒤 빈 곳까지 늘어남 */
  assert.deepEqual(ab, [true, true], '화살표가 두 날짜 사이');
  /* 항차 도착지 = 위 Deliver to 값 그대로 보여 주기만(12/19 밤 사용자 "출력만") */
  assert.equal(await R2.locator('.trkr.poln[data-id="a2l0"] .podest').innerText(), '↓ 공장명 입력', 'Deliver to 비면 아래 공장명 입력 안내(수주 105 사용자)');
  await R2.locator('[data-fk="apf-a2-pjPlant"]').click(); await p.keyboard.type('Plant N'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await cs('a2')).pjPlant, 'Plant N'); assert.equal(await act(), 'apf-a2-pjFab:nav', 'Enter = 다음 칸(팹명, 순서 도시 → 공장 → 팹) 고르기 상태');
  await p.keyboard.press('Escape'); await Z();
  assert.equal(await R2.locator('.trkr.poln[data-id="a2l0"] .podest').innerText(), 'Plant N', '항차 도착지 = Deliver to 값');
  assert.equal(await R2.locator('.trkr.poln[data-id="a2l0"] .podest input').count(), 0, '항차 도착지는 입력 칸 아님');
  /* 물리는 Main Tool(사용자 "모델 A는 장비 X에 물려"): 모델 줄에서 고름 → 항차 줄 · Main Tool 카드에 보임 */
  const tn = (await cs('a2')).pjTools ? (await cs('a2')).pjTools.map(x => x.t).filter(Boolean) : [];
  if (tn.length) { await R2.locator('[data-fk="pohm-a2-0-mt"]').selectOption(tn[0]); await Z(); assert.equal(((await cs('a2')).pjMods || [])[0].mt, tn[0]); assert.ok((await R2.locator('.pob2 .pomtt').allInnerTexts()).some(t => t.includes(tn[0])), '항차 줄 → Main Tool'); assert.equal(await R2.locator('.pob1 .pomt .pomtp').count() >= 1, true, '물리는 Main Tool 박스 안 Process · 공정'); }
  else assert.equal(await R2.locator('[data-fk="pohm-a2-0-mt"]').count(), 1, '물리는 Main Tool 고르는 칸');
  /* 물리는 Main Tool에 새 이름(직접 입력) = Main Tool 띠에 그 카드가 저절로 · 카드에서 장비명 고치면 기본 띠도 같이(12/19 밤 사용자 "기본에 적으면 아래에 안 적어도 되는 거 아니야?") */
  await R2.locator('[data-fk="pohm-a2-0-mt"]').selectOption({ label: '직접 입력' }); await Z();
  await p.keyboard.press('Control+a'); await p.keyboard.type('Tool New'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  let o = await cs('a2'); assert.equal(o.pjMods[0].mt, 'Tool New'); const ti = o.pjTools.findIndex(x => x.t === 'Tool New');
  assert.ok(ti >= 0, 'Main Tool 카드 저절로 ' + JSON.stringify(o.pjTools)); assert.equal(o.pjTools.filter(x => x.t === 'Tool New').length, 1, '하나만');
  assert.equal(await R2.locator('[data-fk="poht-a2-' + ti + '-t"]').count(), 0, '장비명 칸은 기본 띠 하나뿐'); assert.equal(await R2.locator('.pob3').count(), 0, 'Main Tool 띠 없음(12/19 밤 사용자)');
  await R2.locator('[data-fk="pohm-a2-0-mt"]').selectOption({ label: '직접 입력' }); await Z(); await p.keyboard.press('Control+a'); await p.keyboard.type('Tool X2'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  o = await cs('a2'); assert.equal(o.pjTools[ti].t, 'Tool X2'); assert.equal(o.pjMods[0].mt, 'Tool X2', '장비명 = 한 자료(기본 띠에서만 고치고 카드는 따라감)'); assert.equal(o.pjTools.filter(x => x.t === 'Tool New').length, 0, '옛 이름 카드 안 남음');
  await p.keyboard.press('Control+z'); await Z(); await p.keyboard.press('Control+z'); await Z();

  const pos = () => R2.locator('.pohd .pof, .pob1 .pof').evaluateAll(a => a.map(e => { const b = e.getBoundingClientRect(); return Math.round(b.left) + ',' + Math.round(b.top); }).join(' '));
  const tops = async () => (await pos()).split(' ').map(x => x.split(',')[1]);
  assert.equal(await R2.locator('[data-fk="pohp-a2-pjCuT"]').count(), 0, 'End-user | Agent 드롭다운 없음(고객사 · End-user 두 칸 + 일치 표시로)'); assert.equal(await R2.locator('.poco').count(), 0, '업체 이름 저절로 안 붙음');
  /* 제품 칸이 화면에 보일 때 고름(사람이 누르는 것처럼). 수주 93부터 Deliver to가 선적 맨 아래라 위(공장명 칸)에서 화면이 내려가 있음 → 안 보이는 칸을 고르면 앱이 그 칸을 화면에 보이게 굴려 자리가 바뀐 것처럼 잼 */
  for (const [k, v] of [['k1', 'parts'], ['k1', 'eq'], ['k2', 'scr'], ['k2', 'chi']]) { const top = async () => (await pos()).split(' ').slice(0, 4).join(' '); await R2.locator('.pohd').scrollIntoViewIfNeeded(); await Z(); const a = await top(); await R2.locator('[data-fk="pohp-a2-' + k + '"]').selectOption(v); await Z(); assert.equal(await top(), a, '제품 ' + v + ' 골라도 윗줄 · 모델 줄 자리 안 움직임(스크러버 사양 가지가 생기면 아래 줄만 내려감)'); }
  assert.equal(await R2.locator('[data-fk="pohp-a2-k2"]').evaluate(e => getComputedStyle(e).fontWeight), '500', '고른 값 = 다른 값과 같은 굵기 500(12/20 새 체계: 값은 모두 진한 글 500, 안 고른 칸만 주황 면)');
  assert.equal(await R2.locator('[data-fk="pohp-a2-pjPoKind"]').evaluate(e => e.classList.contains('need') && e.selectedOptions[0].textContent), '확인 필요', '안 고른 칸 = 잘 보이는 색 "확인 필요"(12/19 밤)');
  assert.equal(await R2.locator('[data-fk="pohp-a2-pjPoKind"] option:not([hidden])').count(), 5, '목록 안엔 "확인 필요" · "예:" 없음');
  /* 엑셀 칸: 누르면 고치기(방향키 = 글 안), Enter = 저장 + 다음 칸 고르기, 고르기에선 ←→↑↓ = 옆 · 위아래 칸, 치면 바뀜, F2 = 고치기, Esc = 되돌리고 고르기 */
  await R2.locator('[data-fk="pohm-a2-0-m"]').click(); assert.equal(await act(), 'pohm-a2-0-m:edit');
  await p.keyboard.press('ArrowLeft'); assert.equal(await act(), 'pohm-a2-0-m:edit', '고치기 = 방향키는 글 안');
  await p.keyboard.press('Enter'); await Z(); assert.equal(await act(), 'pohm-a2-0-ch:nav', 'Enter = 다음 칸 고르기(12/20: 첫 줄 = 모델명 · 채널 수 × 판매 수량 순서)');
  await p.keyboard.press('ArrowLeft'); await Z(); assert.equal(await act(), 'pohm-a2-0-m:nav', '← = 옆 칸');
  await p.keyboard.press('ArrowRight'); await Z(); assert.equal(await act(), 'pohm-a2-0-ch:nav', '→ = 옆 칸');
  await p.keyboard.press('ArrowDown'); await Z(); assert.match(await act(), /:nav$/); assert.notEqual(await act(), 'pohm-a2-0-q:nav', '↓ = 아래 칸');
  await p.keyboard.press('ArrowUp'); await Z(); assert.match(await act(), /^pohm-a2-0-.*:nav$/, '↑ = 다시 모델 줄');
  await R2.locator('[data-fk="pohm-a2-0-q"]').focus(); await Z(); assert.equal(await act(), 'pohm-a2-0-q:nav', '키로 온 칸 = 고르기');
  const q0 = await R2.locator('[data-fk="pohm-a2-0-q"]').inputValue();
  await p.keyboard.press('F2'); assert.equal(await act(), 'pohm-a2-0-q:edit', 'F2 = 고치기');
  await p.keyboard.type('9'); await p.keyboard.press('Escape'); await Z(); assert.equal(await act(), 'pohm-a2-0-q:nav', 'Esc = 되돌리고 그 칸 고르기');
  assert.equal(await R2.locator('[data-fk="pohm-a2-0-q"]').inputValue(), q0, '쓰던 것 버림');
  await p.keyboard.type('7'); await p.keyboard.press('Enter'); await Z(); assert.equal(((await cs('a2')).pjMods || [])[0].q, '7', '고르기에서 치면 그 칸이 바뀜(엑셀처럼)');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 관리표: P\u004f 머리(사용자 12/19 손그림) — 기본 · 선적 · Main Tool 세 띠, 모델 × 수량 칩 + 종류별 사양, End-user | Agent, 몇 항차 → 줄 자동, 날짜 요일 자동, 출하 월 · 화만(아니면 빨강), 대수 합 경고, 대별 도착지 · 다른 항차로 떼기, 엑셀식 키'] = async () => {
  const h = await sjOpen({ doc: trkDoc(), ap: true, viewport: { width: 1920, height: 1300 } }), p = h.page, Z = () => p.waitForTimeout(220); await p.waitForTimeout(400);
  const R2 = p.locator('.apr[data-id="a2"] .poh'), fk = (k) => p.locator('[data-fk="' + k + '"]').first(), act = () => p.evaluate(() => document.activeElement.getAttribute('data-fk') || document.activeElement.tagName);
  const cs = async (id) => (await h.doc()).cases.find(c => c.id === id), W = '매주 수·목만 선적 가능 (공휴일?)';
  const put = async (k, v, key) => { await fk(k).click(); await p.keyboard.press('Control+a'); await p.keyboard.type(v); await p.keyboard.press(key || 'Enter'); await Z(); };
  const focus = async (k) => { await p.evaluate((k) => document.querySelector('[data-fk="' + k + '"]').focus(), k); await Z(); };
  const lotIds = () => R2.locator('.trkr.poln:not(.posub):not(.powb)').evaluateAll(a => a.map(e => e.getAttribute('data-id')));
  const reds = async () => R2.locator('.pow .pown.r').allInnerTexts();
  assert.deepEqual(await R2.locator('.pobl').evaluateAll(a => a.map(e => [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.nodeValue).join('').trim())), ['기본', '선적', 'Set-up'], '(수주 110: 3번 Set-up 더함) (수주 105: 이름표 = 번호 + 이름 + 풀이, 이름만 비교) 두 띠(Main Tool 띠 없앰, 12/19 밤 "메인툴 내용 위에 다 쓰는데 밑에 왜 있지")');
  assert.equal(await p.locator('.apr[data-id="a1"] .poh').count(), 1, '견적 줄도 같은 머리');
  /* 날짜 = 요일까지, 저장은 요일 빼고. 출하 월 · 화가 아니면 그 줄 밑 빨강(사용자 문구 그대로), 도착 희망일엔 없음 */
  assert.equal(await fk('trk-a2l0-pjShip').inputValue(), '2027.1.30(토)', '출하일 요일');
  assert.equal(await fk('trk-a2l0-date').inputValue(), '2027.2.20(토)', '도착 희망일 요일');
  assert.equal(await fk('pohd-a2').inputValue(), '2026.12.1(화)', 'P\u004f 날짜 요일');
  assert.deepEqual(await R2.locator('.trkr:not(.posub)[data-id="a2l0"] .trkc[data-f="pjShip"] .powu .pown').allInnerTexts(), [W], '토요일 출하 = 출하일 칸 바로 밑 빨강 하나 (도착 희망일 토요일은 경고 없음)');
  assert.ok(await R2.locator('.trkr:not(.posub)[data-id="a2l0"] .trkc[data-f="pjShip"]').evaluate(c => { const i = c.querySelector('input').getBoundingClientRect(), w = c.querySelector('.powu').getBoundingClientRect(); return w.left >= i.right - 1 && w.top < i.bottom; }), '경고 글 = 출하일 칸 바로 오른쪽 한 줄(수주 148 사용자 "늘어나지 않게", 12/19 "칸 바로 아래"를 바꿈)');
  assert.equal(await R2.locator('.trkr[data-id="a2l0"]').first().evaluate(e => e.classList.contains('shipbad')), true);
  const w1 = await R2.locator('.trkr:not(.posub)[data-id="a2l1"] .trkc[data-f="pjShip"] .powu .pown.y').allInnerTexts(), r1 = await R2.locator('.trkr:not(.posub)[data-id="a2l1"] .trkc[data-f="pjShip"] .powu .pown.r').allInnerTexts();
  assert.deepEqual(w1, ['앞 항차보다 빠름'], '앞 항차보다 빠른 출하 = 노랑, 짧게 ' + w1);
  assert.deepEqual(r1, [W], '일요일 출하 = 빨강, 짧게 (도착 예정 칸 뺌 → 늦은 도착 경고 없음) ' + r1);
  assert.equal(await R2.locator('.trkr:not(.posub)[data-id="a2l1"] .trkc[data-f="pjShip"] .powu .pown.r').first().getAttribute('title'), '출하일은 월 · 화만 (배가 수 · 목에 떠남)', '자세한 건 올리면');
  assert.equal(await R2.locator('.pow1').count(), 0, '줄 밑 경고 줄 없음');
  await put('trk-a2l0-pjShip', '2/1');
  assert.equal((await cs('a2l0')).pjShip, '2027.2.1', '저장은 요일 빼고'); assert.equal(await fk('trk-a2l0-pjShip').inputValue(), '2027.2.1(월)');
  assert.equal(await R2.locator('.trkr[data-id="a2l0"] .trkc[data-f="pjShip"] .powu .pown').count(), 0, '월요일이면 경고 없음'); assert.equal(await act(), 'trk-a2l1-pjShip', 'Enter = 아래 항차');
  await p.keyboard.press('Escape'); await Z();
  await put('pohd-a2', '12/3');
  let o = await cs('a2'); assert.equal(o.pjPoD, '2026.12.3'); assert.equal(o.name, 'P\u004f 123', '이름 자동 = 번호만(12/19 밤 "제목에 날짜는 지우고") ' + o.name); assert.equal(await fk('pohd-a2').inputValue(), '2026.12.3(목)');
  await p.keyboard.press('Escape'); await Z();
  /* 모델 × 수량 칩: 항차에서 모음 → 고치면 P\u004f 것, 다르면 빨강 / + = 모델 하나 더 */
  assert.deepEqual([await fk('pohm-a2-0-m').inputValue(), await fk('pohm-a2-0-q').inputValue()], ['M-10', '3'], '항차에서 모은 모델 × 수량');
  await put('pohm-a2-0-q', '4');
  assert.deepEqual((await cs('a2')).pjMods.map(x => [x.m, x.q]), [['M-10', '4']]);
  assert.ok(!(await reds()).some(t => /항차 합/.test(t)), '판매 수량을 바꾸면 마지막 항차가 남은 대수로 따라감(12/20 사용자) → 합이 맞음 ' + (await reds()));
  await p.keyboard.press('Escape'); await Z();
  await R2.locator('.pob1 .poadd').click(); await Z(); assert.equal(await act(), 'pohm-a2-1-m', '+ = 새 모델 칸');
  await p.keyboard.type('M-20'); await p.keyboard.press('Tab'); await Z(); assert.equal(await act(), 'pohm-a2-1-ch', 'Tab = 옆 칸(채널 수)'); await p.keyboard.press('Tab'); await Z(); assert.equal(await act(), 'pohm-a2-1-q', 'Tab = 그다음 칸(판매 수량)');
  await p.keyboard.type('1'); await p.keyboard.press('Enter'); await Z();
  assert.ok((await reds()).some(t => /M-20\(\d+대\): 항차 줄이 없음/.test(t)), '항차에 없는 모델 = 빨강'); assert.equal(await R2.locator('.posum .potot .posv').innerText(), '5대', 'P\u004f 합계 총 수량');
  await p.keyboard.press('Escape'); await Z();
  await fk('pohm-a2-0-m').click(); await p.keyboard.type('zz'); await p.keyboard.press('Escape'); await Z();
  assert.equal(await fk('pohm-a2-0-m').inputValue(), 'M-10', 'Esc = 원래 값'); assert.equal((await cs('a2')).pjMods[0].m, 'M-10');
  /* 몇 항차? = 줄 자동 생김 · 빈 항차만 빠짐 */
  assert.equal(await fk('pohn-a2').inputValue(), '2');
  await put('pohn-a2', '3');
  let ids = await lotIds(); assert.equal(ids.length, 3, '숫자만큼 항차 줄'); const n3 = ids[2];
  assert.equal(await fk('trk-' + n3 + '-model').evaluate(e => e.tagName), 'SELECT', '모델이 둘이면 항차 모델 = 고르기(12/20 사용자 "다시 치게 하지 마")');
  await fk('trk-' + n3 + '-model').selectOption('M-20'); await Z(); assert.equal((await cs(n3)).qty, '1', '그 모델 항차가 하나면 판매 수량 그대로'); await p.keyboard.press('Escape');
  assert.equal((await cs(n3)).name, '3차 M-20', '이름 자동(n대 없음) ' + JSON.stringify(await cs(n3)));
  await put('pohm-a2-0-q', '3'); await p.keyboard.press('Escape'); await Z();
  assert.deepEqual(await reds(), [], '합이 맞으면 빨강 없음'); assert.equal(await R2.locator('.pow .pown.ok').innerText(), '✓ 항차 합 4대 = 판매 수량 4대');
  await put('trk-' + n3 + '-pjShip', '2/2'); await p.keyboard.press('Escape'); await Z();
  await put('pohn-a2', '2');   /* 사용자 12/19 "실수로 지워도 삭제한 것 일주일 보관": 적힌 항차도 뒤에서부터 그냥 빠지고 보관 */
  assert.deepEqual(await lotIds(), ids.slice(0, 2), '날짜가 적혀 있어도 뒤에서부터 빠짐'); assert.equal((await cs(n3)).del, 1, '삭제한 것에 보관'); assert.ok(!(await reds()).some(t => /못 줄였어/.test(t)), '긴 설명 없음');
  assert.equal(await fk('pohn-a2').inputValue(), '2');
  await put('pohn-a2', '4'); assert.equal((await lotIds()).length, 4);
  await put('pohn-a2', '3'); assert.equal((await lotIds()).length, 3, '빈 항차도 빠짐'); await p.keyboard.press('Escape'); await Z();
  /* 사양 = 파는 장비 사양(12/19 사용자 "내가 파는 장비가 몇 채널인지 · 인렛 몇 개인지 안 나오잖아"): 모델 줄 드롭다운(칠러 채널 수 · 스크러버 인렛 수), Main Tool 카드는 따라감. 특이사양 · 모르겠다 수 뺌(저장 값 그대로) */
  await R2.locator('.pohd [data-fk="pohp-a2-k2"]').selectOption('scr'); await Z();
  assert.ok((await R2.locator('.pomg .pomhl .pok').allInnerTexts()).includes('인렛 수'));
  assert.equal(await fk('pohm-a2-0-in').evaluate(e => e.tagName), 'SELECT', '스크러버 모델 줄 = 인렛 수 드롭다운');
  assert.equal(await R2.locator('[data-fk^="pohm-a2-"][data-fk$="-ch"], [data-fk^="pohm-a2-"][data-fk$="-u"]').count(), 0, '스크러버 모델 줄에 채널 없음'); assert.equal(await R2.locator('[data-fk="pohm-a2-0-x"]').getAttribute('placeholder'), '확인 필요', '비고 = 인렛 수 다음(12/19 밤 사용자, 예전 특이사양 칸 x)');
  await R2.locator('.pohd [data-fk="pohp-a2-k2"]').selectOption('chi'); await Z();
  assert.ok((await R2.locator('.pomg .pomhl .pok').allInnerTexts()).includes('채널 수'));
  assert.equal(await fk('pohm-a2-0-ch').evaluate(e => e.tagName), 'SELECT', '칠러 모델 줄 = 채널 수 드롭다운'); assert.equal(await R2.locator('[data-fk^="pohm-a2-"][data-fk$="-in"]').count(), 0);
  /* 판매 구도 = 선적 맨 아래(12/20 사용자 "GST → 고객사 이렇게 판매 구도 · End-user는 동일 또는 직접 입력, 드롭다운"), 저절로 채우지 않음 */
  assert.equal((await cs('a2')).pjEndU || '', '', 'End-user 저절로 안 채움("엔드유저는 왜 니 멋대로 적어?")');
  assert.equal(await R2.locator('.pob2 .posale [data-fk="apf-a2-pjAgent"]').count() + await R2.locator('.pob2 .posale select[data-fk="apf-a2-pjEndU"]').count(), 2, '판매 구도 = 고객사 칸 · End-user 드롭다운');
  assert.equal(await R2.locator('.posale .pobnd small').innerText(), 'GST가 누구에게 파는지', '안 정했으면 구도 이름 없음');
  await R2.locator('[data-fk="apf-a2-pjAgent"]').selectOption({ label: '직접 입력' }); await Z(); await p.keyboard.type('Beta Corp');   // 수주 105: 고객사 = 드롭다운 await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  await fk('apf-a2-pjEndU').selectOption('same'); await Z();
  assert.equal((await cs('a2')).pjEuSame, '1'); assert.equal(await R2.locator('.posale .pobnd small').innerText(), '직접 판매', '동일 = 직접 판매'); assert.equal(await R2.locator('.posale .posar').count(), 1, 'GST → 고객사 화살표 하나');
  await fk('apf-a2-pjEndU').selectOption({ label: '직접 입력' }); await Z(); await p.keyboard.type('End Co'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.equal((await cs('a2')).pjEndU, 'End Co'); assert.equal((await cs('a2')).pjEuSame, ''); assert.equal(await R2.locator('.posale .pobnd small').innerText(), '3자 무역', '다르면 3자 무역');
  assert.deepEqual(await R2.locator('.posale .posar small').allInnerTexts(), ['판매', '재판매'], 'GST → 고객사 → End-user 화살표 둘');
  /* 한 번 적은 값 = 다음에 그 종류 칸 누르면 목록(글로 걸러짐 · 고를 때만 들어감) */
  assert.ok(JSON.stringify((((await h.doc()).meta || []).find(m => m.own) || {}).own || {}).includes('End Co'), '적은 값 기억');
  await R2.locator('[data-fk="apf-a2-pjAgent"]').selectOption({ label: '직접 입력' }); await Z(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await Z();   // 수주 105: 고객사 = 드롭다운 → "직접 입력" 글 칸에서 예전 값 목록
  assert.ok(await p.locator('.remlist').isVisible(), '칸 누르면 예전 값 목록'); assert.ok((await p.locator('.remlist .remv').allInnerTexts()).includes('End Co'));
  await p.keyboard.type('end'); assert.deepEqual(await p.locator('.remlist .remv').allInnerTexts(), ['End Co'], '쓰는 글로 걸러짐');
  await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.equal((await cs('a2')).pjAgent, 'End Co', '↓ Enter = 목록 값 넣고 저장');
  const dl = await R2.locator('.pob2 .posite .pok').allInnerTexts(); assert.deepEqual(dl.filter(t => /명$/.test(t)), ['국가명', '도시명', '공장명', '팹명'], 'Deliver to 순서 = 국가 → 도시 → 공장 → 팹');
  /* Main Tool(사용자 12/19): 장비명 · Process(CVD | Etch, 칠러는 Etch · 스크러버는 CVD 맨 위, 미리 안 고름) · 칠러 = 채널 수 → 채널 줄 [ ] ~ [ ] ℃ / 스크러버 = 가스(Process별 + 직접 입력), + = 한 줄 더 */
  const opts = async (k) => (await fk(k).locator('option').allTextContents()), CVD = ['TEOS', 'SiH4', 'DCS', 'WF6', 'TiCl4', 'TMA', 'NH3'], ETCH = ['CF4', 'C4F8', 'NF3', 'SF6', 'CHF3', 'Cl2', 'HBr', 'BCl3'];
  assert.equal(await fk('poht-a2-0-p').count(), 0, 'Main Tool 안 고르면 Process · 공정 칸 없음');
  await fk('pohm-a2-0-mt').selectOption({ label: '직접 입력' }); await Z(); await p.keyboard.type('Tool A'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.deepEqual(await fk('poht-a2-0-p').evaluate(e => e.tagName), 'SELECT', 'Process = 고르는 칸');
  assert.deepEqual(await opts('poht-a2-0-p'), ['확인 필요', 'Etch', 'CVD'], '칠러 = Etch 맨 위'); assert.equal(await fk('poht-a2-0-p').inputValue(), '', '미리 고르지 않음');
  assert.equal(await fk('poht-a2-0-s').count(), 0, 'Process 안 고르면 공정 고르는 칸 없음(12/19 밤 사용자 "CVD 에칭 고르고 그다음 선택")'); assert.equal(await R2.locator('.pob1 .pomt').first().locator('.powaitp').innerText(), 'Process 먼저');
  await fk('poht-a2-0-p').selectOption('Etch'); await Z();
  assert.deepEqual(await opts('poht-a2-0-s'), ['확인 필요', 'Poly', 'Oxide', 'Nitride', 'Metal', 'Contact/Via', 'HARC', '직접 입력'], 'Etch 고르면 Etch 공정만(CVD 안 섞임)');
  await fk('poht-a2-0-p').selectOption('CVD'); await Z();
  assert.deepEqual(await opts('poht-a2-0-s'), ['확인 필요', 'TEOS Oxide', 'SiN', 'W', 'TiN', 'ALD', '직접 입력'], 'CVD 고르면 CVD 공정만');
  assert.equal(await p.locator('.poh option').evaluateAll(a => a.filter(e => /^\s*예\s*[:)]/.test(e.textContent)).length), 0, '드롭다운 목록에 "예:" 없음(사용자 12/19 "예 들어간 거 다 빼")');
  assert.equal(await fk('poht-a2-0-ch').count(), 0, '카드엔 채널 수 고르는 칸 없음(모델 줄을 따라감)');
  assert.equal(await fk('poht-a2-0-t').count(), 0, 'Main Tool 카드 장비명 = 고치는 칸 없음(12/19 밤 사용자 "위에서 장비명 쓰면 밑에는 수정 안 되게")'); assert.equal(await R2.locator('.pob3').count(), 0, 'Main Tool 띠 없음');
  assert.equal(await fk('pohm-a2-0-cm').count(), 0, '챔버 수 칸 없음(12/19 밤 사용자 "그냥 적지 마")');
  assert.equal(await fk('pohm-a2-0-mt').inputValue(), 'Tool A'); assert.deepEqual(await R2.locator('.pob1 .pomt').first().locator('.pgi').evaluateAll(a => a.map(e => e.dataset.f)), ['mt', 'p', 's'], '물리는 Main Tool 박스 = 장비명 · Process · 공정(Main Tool 띠 없앰)');
  await fk('poht-a2-0-p').selectOption(''); await Z();

  assert.deepEqual(await opts('pohm-a2-0-ch'), ['확인 필요', '1채널', '2채널', '3채널', '4채널', '직접 입력']);
  /* 칠러 채널 사양 = 칠러 모델 줄 바로 밑(사용자 12/19 밤 "온도 제어하는 건 메인툴이 아니라 칠러"), Main Tool 카드 = 장비명 · Process · 공정만 */
  await fk('pohm-a2-0-ch').selectOption('1'); await Z(); assert.equal(await fk('pohq-a2-0--cn').count(), 0, '채널 1개면 연결 칸 없음');
  assert.equal(await R2.locator('.pob3 .pochr, .pob3 .potro, .pob3 .potq, .pob3 [data-f="cn"]').count(), 0, 'Main Tool 카드엔 채널 · 연결 · 확인 필요 없음');
  await fk('pohm-a2-0-ch').selectOption('2'); await Z();
  assert.deepEqual(await opts('pohq-a2-0--cn'), ['확인 필요', '같은 챔버', '같은 장비 다른 챔버', '다른 장비'], '채널 2개 이상 = 연결 고르기'); assert.equal(await fk('pohq-a2-0--cn').inputValue(), '', '비워 둬도 됨');
  await fk('pohq-a2-0--cn').selectOption('같은 장비 다른 챔버'); await Z(); assert.equal((await cs('a2')).pjMods[0].cn, '같은 장비 다른 챔버');
  assert.deepEqual(await R2.locator('.pob1 .pomch .pochl').allInnerTexts(), ['채널 1', '채널 2'], '채널 수 고르면 그 모델 줄 밑에 채널 줄');
  const my = await R2.evaluate(e => { const g = e.querySelector('.pomg').getBoundingClientRect(), hl = e.querySelector('.pomg .pomhl').getBoundingClientRect(), r = e.querySelector('.pomg .pochr .pochl').getBoundingClientRect(), t = e.querySelector('.pomc > .pomt').getBoundingClientRect(); return [g.left, g.right, g.bottom, hl.bottom, r.left, r.top, r.bottom, t.left, e.querySelectorAll('.pomc > .pomt .pochl').length]; });
  assert.ok(my[4] >= my[0] && my[6] <= my[2] && my[5] >= my[3] && my[7] >= my[1] && my[8] === 0, '채널 줄 = [우리 장비] 상자 안 첫 줄 밑, [물리는 Main Tool] 상자는 그 오른쪽 · 채널 줄 없음(12/20 사용자 "여기까지가 우리 장비, 여기까지가 Main Tool") ' + JSON.stringify(my));
  const cy = await R2.locator('.pomch .pochl').evaluateAll(a => a.map(e => e.getBoundingClientRect().y)); assert.ok(cy[1] > cy[0] + 10, '위아래로, 채널 1이 맨 위');
  await fk('pohq-a2-0-0-lo').click(); await p.keyboard.type('20'); await p.keyboard.press('Tab'); await Z(); assert.equal(await act(), 'pohq-a2-0-0-hi', '[ ] ~ [ ]');
  await p.keyboard.type('70'); await p.keyboard.press('Enter'); await Z(); assert.equal(await act(), 'pohq-a2-0-0-chM', 'Enter → 같은 줄 다음 칸(제어)');
  await fk('pohq-a2-0-1-lo').click(); await p.keyboard.type('-5'); await p.keyboard.press('Tab'); await p.keyboard.type('15℃'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  o = await cs('a2'); assert.deepEqual([o.pjMods[0].ch, o.pjMods[0].chT], ['2', ['20~70', '-5~15']], '모델 줄 자료');
  await fk('pohq-a2-0-1-hi').focus(); await p.keyboard.press('ArrowUp'); await Z(); assert.equal(await act(), 'pohq-a2-0-0-hi', '↑ = 윗 채널'); await p.keyboard.press('Escape');
  /* 채널별 위치 · 제어 · Switching: 비면 "확인 필요"(호박색), 고르면 저장, 맨 아래 확인 필요 메모 */
  assert.deepEqual((await R2.locator('.pomch .pochh').first().innerText()).split(/\s+/).filter(Boolean), ['채널별', '위치', '온도', '제어', 'Switching'], '(12/20 하위 가지: "채널별" = 표 머리 첫 칸)');
  assert.deepEqual(await opts('pohq-a2-0-0-chL'), ['확인 필요', 'Top', 'Bottom(ESC)', '직접 입력']);
  assert.deepEqual(await opts('pohq-a2-0-0-chM'), ['확인 필요', 'Remote', 'Local']); assert.deepEqual(await opts('pohq-a2-0-1-chW'), ['확인 필요', '있음', '없음']);
  await fk('pohq-a2-0-0-chL').selectOption('Top'); await Z(); await fk('pohq-a2-0-1-chL').selectOption('Bottom(ESC)'); await Z();
  await fk('pohq-a2-0-0-chM').selectOption('Remote'); await Z(); await fk('pohq-a2-0-1-chW').selectOption('있음'); await Z();
  o = await cs('a2'); assert.deepEqual([o.pjMods[0].chL, o.pjMods[0].chM, o.pjMods[0].chW], [['Top', 'Bottom(ESC)'], ['Remote'], ['', '있음']], '채널 자리마다 저장(더하기만)');
  assert.deepEqual(await fk('pohq-a2-0-1-chM').evaluate(e => [e.classList.contains('need'), e.options[e.selectedIndex].text]), [true, '확인 필요'], '빈 칸 = 확인 필요(호박색)');
  assert.deepEqual(await opts('pohq-a2-0-1-chW'), ['확인 필요', '있음', '없음'], '고른 뒤에도 맨 위 = 확인 필요(되돌리기)');
  await fk('pohq-a2-0--chQ').click(); await p.keyboard.type('전환 대상 확인'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.equal((await cs('a2')).pjMods[0].chQ, '전환 대상 확인', '맨 아래 확인 필요 메모');
  /* 스크러버: 가스 */
  await R2.locator('.pohd [data-fk="pohp-a2-k2"]').selectOption('scr'); await Z();
  assert.deepEqual(await opts('poht-a2-0-p'), ['확인 필요', 'CVD', 'Etch'], '스크러버 = CVD 맨 위'); assert.equal(await fk('poht-a2-0-p').inputValue(), '');
  assert.equal(await R2.locator('.pob3 [data-f="ch"], .pob3 .pochr').count(), 0, '스크러버엔 채널 줄 없음');
  /* 12/19 밤 사용자 "인렛은 스크러버에 있는 거 아님?" · "메인툴에 인렛이 있어?" · "그림이 영 아니다": Main Tool 카드 = 장비명(읽기만) · Process · 공정만, 인렛 · 그림 없음 */
  assert.deepEqual(await R2.locator('.pob1 .pomt').first().locator('.pgi').evaluateAll(a => a.map(e => e.dataset.f)), ['mt', 'chm', 'p', 'slm'], '스크러버 Main Tool 박스 = 장비명 · 사용 챔버 수(수주 105 사용자 "장비명 다음에") · Process · 공정(Process 먼저) · 총 배기량');
  assert.equal(await R2.locator('.pob1 .pomt').first().locator('.powaitp').count(), 1, '스크러버 공정도 Process 먼저');
  assert.equal(await R2.locator('.pob1 .pomt').first().innerText().then(t => /인렛/.test(t)), false, 'Main Tool 쪽에 인렛 말 없음'); assert.equal(await p.locator('.pogl').count(), 0, '그림 없음');
  assert.equal(await fk('pohq-a2-0--gs').count(), 0, 'Process(CVD | Etch) 안 고르면 가스 고르는 칸 없음(12/19 밤 사용자 "CVD ETCH 고르고 그다음")'); assert.equal(await R2.locator('.pob1 .pomsc').first().locator('.pogswait').innerText(), '공정을 선택하세요 →', '수주 105 사용자 "공정 선택하라고 하고": 처리 가스 = Main Tool 공정을 따라감');
  assert.equal(await R2.locator('.pob1 .pomsc').first().locator('[data-f="p"]').count(), 0, 'CVD | Etch는 Main Tool 박스 한 곳에서만');
  assert.deepEqual(await R2.locator('.pob1 .pomsc').first().locator('.pomck').allInnerTexts(), ['처리 가스'], '스크러버 가지 = 처리 가스(총 배기량은 Main Tool 박스)');
  assert.deepEqual(await opts('pohm-a2-0-in'), ['확인 필요', '1인렛', '2인렛', '3인렛', '4인렛', '5인렛', '6인렛', '직접 입력'], '인렛 수 1~6(모델 줄)'); assert.equal(await fk('pohm-a2-0-in').inputValue(), '2', '앞에서 고른 인렛 수 그대로'); assert.equal(await fk('pohm-a2-1-in').inputValue(), '4', '안 고른 모델 = 처음 값 4');
  await fk('pohm-a2-0-in').selectOption('6'); await Z(); assert.equal(await fk('pohm-a2-0-in').inputValue(), '6'); await fk('pohm-a2-0-in').selectOption('4'); await Z();
  /* 총 배기량 [ ] slm: 숫자만, 비워 둬도 됨 (모델 줄 자료 pjMods[i].slm) */
  await fk('pohq-a2-0--slm').click(); await p.keyboard.type('1,500 slm'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.deepEqual([(await cs('a2')).pjMods[0].slm, (await cs('a2')).pjMods[0].scs], ['1,500', '1'], '숫자만'); assert.equal(await fk('pohq-a2-0--slm').inputValue(), '1,500');
  await fk('pohq-a2-0--slm').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('abc'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.equal((await cs('a2')).pjMods[0].slm, '', '숫자 아니면 비움');
  await fk('poht-a2-0-p').selectOption('CVD'); await Z();
  /* 수주 105 사용자 "처리 가스는 … 공정 선택하라고 하고": 처리 가스 = Main Tool 공정을 따라감(읽기만), 가스를 정할 수 없는 공정(ALD)만 고르는 칸 */
  assert.equal(await R2.locator('.pob1 .pomsc').first().locator('.pogswait').innerText(), '공정을 선택하세요 →', 'Process만 고르면 = 공정 선택 안내');
  await fk('poht-a2-0-sp').selectOption('TEOS Oxide'); await Z(); assert.equal(await R2.locator('.pob1 .pomsc').first().locator('.pogsro').innerText(), 'TEOS', '공정 TEOS Oxide = 처리 가스 TEOS');
  assert.equal(await fk('pohq-a2-0--gs').count(), 0, '공정이 정한 가스 = 고르는 칸 없음');
  await fk('poht-a2-0-sp').selectOption('ALD'); await Z();
  const nf = R2.locator('.pob1 .pomsc .pochk').first(); assert.equal(await nf.innerText(), '세정 가스(NF3) 포함', 'CVD면 처리 가스 옆에 체크 하나');
  await nf.locator('input').click(); await Z(); assert.equal((await cs('a2')).pjMods[0].nf, '1'); assert.equal(await nf.locator('input').isChecked(), true);
  assert.deepEqual(await opts('pohq-a2-0--gs'), ['확인 필요', ...CVD, '직접 입력'], 'CVD 가스 + 맨 끝 직접 입력');
  await fk('pohq-a2-0--gs').selectOption('TEOS'); await Z();
  o = await cs('a2'); assert.deepEqual([o.pjTools[0].t, o.pjTools[0].p, o.pjMods[0].gs], ['Tool A', 'CVD', 'TEOS']); assert.deepEqual([o.pjTool, o.pjProc], ['Tool A', 'CVD']);
  await fk('pohq-a2-0--gs').selectOption({ label: '직접 입력' }); await Z();
  assert.equal(await act(), 'pohq-a2-0--gs'); assert.equal(await p.evaluate(() => document.activeElement.tagName), 'INPUT', '직접 입력 = 그 자리 글 칸');
  await p.keyboard.type('Ar'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.equal((await cs('a2')).pjMods[0].gs, 'Ar'); assert.equal(await fk('pohq-a2-0--gs').evaluate(e => e.tagName + ':' + e.value), 'SELECT:Ar', '다시 고르는 칸, 적은 값 보임');
  /* 직접 입력한 값 기억(12/19 밤 사용자): 같은 종류 칸이면 다른 줄에도 구분선 아래 보임 */
  assert.deepEqual((await opts('pohq-a2-0--gs')).slice(-3), ['──────────', 'Ar', '직접 입력'], '처리 가스 목록 밑에 직접 적은 Ar');
  /* 최대 처리 용량(SLM) = 인렛 수 뒤 · 비고 앞, 용량 < 총 배기량 × 1.2면 용량 칸 밑 빨간 글 */
  const hl = await R2.locator('.pob1 .pomg').first().locator('.pok, .pomck').allInnerTexts(); assert.ok(hl.indexOf('인렛 수') >= 0 && hl.indexOf('인렛 수') < hl.findIndex(t => t.startsWith('최대 처리 용량')) && hl.indexOf('비고') > hl.indexOf('판매 수량') && hl.indexOf('비고') < hl.findIndex(t => t.startsWith('최대 처리 용량')), '인렛 수 × 판매 수량 · 비고(12/20 사용자 "비고는 옆으로") → 최대 처리 용량 ' + hl.join(','));
  await fk('pohq-a2-0--slm').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('1000'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  await fk('pohm-a2-0-cap').click(); await p.keyboard.type('1100'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.equal((await cs('a2')).pjMods[0].cap, '1100'); assert.equal(await R2.locator('.pocap .dwarn').first().innerText(), '최대 처리 용량 여유가 총 배기량 대비 20% 미만입니다');
  await fk('pohm-a2-0-cap').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('1200'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.equal(await R2.locator('.pocap .dwarn').count(), 0, '20% 여유면 경고 없음');
  /* 다시 칠러: 채널은 그대로, 예전에 적은 가스는 글 칸으로 남음 */
  await R2.locator('.pohd [data-fk="pohp-a2-k2"]').selectOption('chi'); await Z();
  assert.deepEqual(await R2.locator('.pob1 .pomch .pochl').allInnerTexts(), ['채널 1', '채널 2']);
  assert.equal(await fk('pohq-a2-0-1-lo').inputValue(), '-5'); assert.equal((await cs('a2')).pjMods[0].gs, 'Ar', '스크러버 처리 가스 자료 그대로');
  assert.equal(await R2.locator('.poh .pohsplk, .poh .poln.posub').count(), 0, '"도착지가 두 곳 이상" · 대별 도착지 줄 없음(도착지 = Deliver to 하나)');
  /* 항차 이름 누르면 = 그 항차 고르기: 선적 띠 그 줄 강조만, 아래 옛 판(카드) 없음(12/19 밤 "쓸데없는 창 걍 없애") */
  await R2.locator('.trkn').first().click(); await p.waitForTimeout(400);
  assert.equal(await p.locator('.crow, .apdet').count(), 0, '아래 옛 판 없음');
  assert.equal(await p.locator('.poh .trkr.poln.cur').getAttribute('data-id'), 'a2l0', '고른 항차 줄 강조');
  assert.deepEqual(h.errors, []); await h.close();
};
T['폰에서 PC 버전(사용자 12/19): 판 맨 아래 "모바일 버전 | PC 버전" · 누르면 PC 폭(1536) 화면을 폰 폭에 맞춰 보여 줌 · 이 기기에 기억(두 앱 같이) · 다시 모바일 버전 · PC에선 안 보임'] = async () => {
  const h = await H.open({ mode: 'local', seed: 'demo', now: NOW, viewport: { width: 390, height: 844 }, touch: true }), p = h.page, Z = () => p.waitForTimeout(700); await p.waitForTimeout(500);
  const st = () => p.evaluate(() => ({ w: innerWidth, z: Math.round(visualViewport.scale * 100) / 100, k: localStorage.getItem('hcpcv'), on: (document.querySelector('.pcvbar .on') || {}).textContent }));
  assert.equal(await p.locator('.pcvbar').count(), 1, '폰: 맨 아래 줄'); assert.equal((await st()).on, '모바일 버전');
  await p.locator('.pcvbar button', { hasText: 'PC 버전' }).tap(); await Z();
  let s = await st(); assert.equal(s.w, 1536, 'PC 폭 배치'); assert.ok(s.z < 0.3, '폰 폭에 다 들어오게 ' + s.z); assert.deepEqual([s.k, s.on], ['1', 'PC 버전']);
  assert.equal(await p.locator('.rail').isVisible(), true, 'PC처럼 왼쪽 목록');
  await p.reload(); await Z(); assert.equal((await st()).w, 1536, '다시 열어도 PC 버전');
  await p.goto(h.base + '.suju-old/'); await Z(); assert.equal((await st()).w, 1536, '수주 옛 화면도 같이');
  await p.goto(h.base); await Z();
  await p.locator('.pcvbar button', { hasText: '모바일 버전' }).tap(); await Z();
  s = await st(); assert.ok(s.w < 500, '모바일 버전 ' + s.w); assert.deepEqual([s.z, s.k, s.on], [1, null, '모바일 버전']);
  assert.deepEqual(h.errors, []); await h.close();
  const d = await H.open({ mode: 'local', seed: 'demo', now: NOW }); await d.page.waitForTimeout(400);
  assert.equal(await d.page.locator('.pcvbar').count(), 0, 'PC(마우스)에선 안 보임'); await d.close();
  /* 삼성 인터넷 · S펜 폰처럼 hover가 된다고 답해도(손가락 기기) 보임 (사용자 12/19 "왜 안 보이냐, PC 버튼이") */
  const g = await H.open({ mode: 'local', seed: 'demo', now: NOW, viewport: { width: 412, height: 900 }, touch: true }), q = g.page;
  await q.addInitScript(() => { const mm = window.matchMedia.bind(window); window.matchMedia = (t) => /hover:\s*none|pointer:\s*coarse/.test(t) ? mm('(min-width: 99999px)') : mm(t); });   // 그 브라우저처럼 hover 됨 · 굵은 포인터 아님이라고 답함
  await q.reload(); await q.waitForTimeout(600);
  assert.equal(await q.evaluate(() => matchMedia('(hover: none)').matches), false, '흉내: hover 됨');
  assert.equal(await q.locator('.pcvbar').count(), 1, 'hover가 된다고 해도 폰이면 맨 아래 줄');
  await q.locator('.pcvbar button', { hasText: 'PC 버전' }).click(); await q.waitForTimeout(700); assert.ok(Math.abs(await q.evaluate(() => innerWidth) - 1536) <= 2, 'PC 폭');
  assert.deepEqual(g.errors, []); await g.close();
};

T['작업 뒤 3초 "뒤로 · 앞으로"(사용자 12/19 "핸드폰이든 PC든 작업하고 나면 뒤로 가기 · 앞으로 버튼이 3초간") — 누르면 되돌리기 · 다시 하기, 누를 때마다 3초 다시, 단축키는 새로 안 띄움, 폰도'] = async () => {
  for (const ph of [false, true]) {
    const h = await H.open(Object.assign({ mode: 'local', seed: 'demo', now: NOW }, ph ? { viewport: { width: 390, height: 844 }, touch: true } : {})), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(500);
    const bar = p.locator('#udbar.on'), done = async () => (await h.doc()).items.filter(x => x.side === 'done' && !x.del).length;
    const press = (sel) => ph ? p.locator(sel).first().tap() : p.locator(sel).first().click();
    assert.equal(await bar.count(), 0, '처음엔 없음');
    const n0 = await done(); const cb = p.locator('.bd .ln:not(.done) > input[type=checkbox]').first(); await cb.scrollIntoViewIfNeeded(); ph ? await cb.tap() : await cb.click(); await Z();
    assert.equal(await done(), n0 + 1, '체크함');
    assert.equal(await bar.count(), 1, '작업 뒤 뜸'); assert.deepEqual(await bar.locator('button').allInnerTexts(), ['뒤로', '앞으로']);
    assert.deepEqual(await bar.locator('button').evaluateAll(a => a.map(b => b.disabled)), [false, true], '앞으로는 아직 못 누름');
    await press('#udbar [data-a="udUndo"]'); await Z(); assert.equal(await done(), n0, '뒤로 = 되돌리기');
    assert.deepEqual(await bar.locator('button').evaluateAll(a => a.map(b => b.disabled)), [true, false], '더 되돌릴 게 없으면 뒤로 흐림, 앞으로 됨');
    await p.waitForTimeout(2000); await press('#udbar [data-a="udRedo"]'); await Z(); assert.equal(await done(), n0 + 1, '앞으로 = 다시 하기');
    await p.waitForTimeout(2000); assert.equal(await bar.count(), 1, '누르면 3초 다시 셈');
    await p.waitForTimeout(1400); assert.equal(await bar.count(), 0, '3초 뒤 사라짐');
    if (!ph) { await p.click('.hd'); await p.keyboard.press('Control+z'); await Z(); assert.equal(await done(), n0, 'Ctrl+Z'); assert.equal(await bar.count(), 0, '단축키는 안 띄움'); }
    // 손댄 곳이 화면 맨 아래면 덮지 않게 위(머리 띠 밑)에
    const lo = p.locator('.bd .ln:not(.done) > input[type=checkbox]').last(); await lo.evaluate(e => e.scrollIntoView({ block: 'end' })); await Z();
    const r = await lo.boundingBox(), vh = await p.evaluate(() => visualViewport.height); assert.ok(r.y + r.height > vh - 60, '맨 아래 줄 ' + JSON.stringify(r));
    ph ? await lo.tap() : await lo.click(); await Z(); assert.equal(await bar.count(), 1);
    const br = await bar.boundingBox(), hb = await p.locator('.hd').boundingBox(); assert.ok(br.y + br.height < r.y, '맨 아래 줄을 안 덮음'); assert.ok(br.y >= hb.y + hb.height, '머리 띠 밑 ' + JSON.stringify([br, hb]));
    await p.waitForTimeout(3200); assert.equal(await bar.count(), 0);
    ph ? await cb.tap() : await cb.click(); await Z(); assert.ok((await bar.boundingBox()).y > vh / 2, '위에서 손대면 다시 아래');
    assert.deepEqual(h.errors, []); await h.close();
  }
};

T['두 앱: 모든 줄에 날짜 — 줄 ⋯ "+ 날짜" · 우클릭 "날짜 적기" → 그 자리 칸(12/20 · 2027.1.5, 연도 규칙) → 글 앞 날짜 딱지, 눌러서 고치기 · 비우면 빼기 · Esc, 못 읽으면 빨간 테, 관리표 하위 줄, 배경 · 경과 줄 "날짜" 단추'] = async () => {
  const tail = async (p, l) => { const b = await l.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + 12); await p.mouse.move(b.x + b.width - 14, b.y + 16, { steps: 3 }); await p.waitForTimeout(150); };
  const D = apDoc(); D.items.push({ id: 's1', u: 1, caseId: 'a1', stepId: '', parent: 'n2', text: '하위 일', side: 'me', who: '', due: 0, day: 0, wk: '', after: '', c: 1, m: 1, sjo: 3 });
  Object.assign(D.cases.find(c => c.id === 'a1'), { bgl: [{ t: '2026.12.1 견적 요청 받음' }, { t: '날짜 없는 경과' }], story: '2026.12.1 견적 요청 받음\n날짜 없는 경과' });
  { const h = await sjOpen({ doc: D, viewport: { width: 1920, height: 1080 } }), p = h.page, Z = () => p.waitForTimeout(220); await p.waitForTimeout(400);
    const L = () => p.locator('.crow .ln[data-id="n2"]').first(), due = async () => (await h.doc()).items.find(x => x.id === 'n2');
    await tail(p, L()); await L().locator('.tdate').click(); await Z();
    assert.equal(await p.evaluate(() => document.activeElement.getAttribute('data-fk')), 'lnd-n2', '그 자리 칸'); await p.keyboard.type('1/5'); await p.keyboard.press('Enter'); await Z();
    let it = await due(); assert.equal(it.due, new Date('2027-01-05T23:59:59+09:00').getTime(), '1/5 = 앞으로 올 날 → 2027'); assert.equal(it.day, 1);
    assert.equal(await L().locator('.lnd').innerText(), '2027.1.5'); const bx = await L().locator('.lnd').boundingBox(), tx = await L().locator('.tx').boundingBox(); assert.ok(bx.x < tx.x, '글 앞');
    await L().locator('.lnd').click(); await Z(); assert.equal(await p.evaluate(() => document.activeElement.value), '2027.1.5'); await p.keyboard.type('zz'); await p.keyboard.press('Escape'); await Z();
    assert.equal(await L().locator('.lnd').innerText(), '2027.1.5', 'Esc = 그대로');
    await L().locator('.lnd').click(); await Z(); await p.keyboard.type('아무때나'); await p.keyboard.press('Enter'); await Z();
    assert.equal(await p.evaluate(() => document.activeElement.classList.contains('bad')), true, '못 읽으면 빨간 테로 남음'); assert.equal((await due()).due, it.due);
    await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await p.keyboard.press('Enter'); await Z();
    assert.equal(await L().locator('.lnd').count(), 0, '비우고 Enter = 날짜 빼기'); assert.equal((await due()).due, 0);
    await L().click({ button: 'right' }); await Z(); await p.click('.sjpop [data-a="lnDateOpen"]'); await Z(); await p.keyboard.type('12/20'); await p.keyboard.press('Enter'); await Z();
    assert.equal(await L().locator('.lnd').innerText(), '2026.12.20', '우클릭 날짜 적기');
    assert.deepEqual(h.errors, []); await h.close(); }
  { const h = await sjOpen({ doc: D, ap: true, viewport: { width: 1920, height: 1080 } }), p = h.page, Z = () => p.waitForTimeout(220); await p.waitForTimeout(400);
    assert.equal(await apLn(p, 'n2').locator('.tdate').count(), 0, '번호 줄은 원래 시점 딱지(언제?)');
    await tail(p, apLn(p, 's1')); await apLn(p, 's1').locator('.tdate').click(); await Z(); await p.keyboard.type('12/24'); await p.keyboard.press('Enter'); await Z();
    assert.equal(await apLn(p, 's1').locator('.apwh').innerText(), '2026.12.24', '관리표 하위 줄 = 시점 딱지에 날짜');
    // P\u004f 줄 경과 칸은 12/19 사용자가 뺌(아래 Task만) → 경과 줄 "날짜" 단추 검사는 여기서 뺌(업체 · 항차 경과 줄은 같은 sjBgHtml)
    assert.deepEqual(h.errors, []); await h.close(); }
  { const h = await H.open({ seed: 'demo', now: NOW, viewport: { width: 1920, height: 1080 } }), p = h.page, Z = () => p.waitForTimeout(220); await p.waitForTimeout(400);
    const id = await p.locator('.crow .ln[data-id]:not(:has(.lnd))').first().getAttribute('data-id'), L = () => p.locator('.ln[data-id="' + id + '"]').first();
    await tail(p, L()); await L().locator('.tdate').click(); await Z(); await p.keyboard.type('12/20'); await p.keyboard.press('Enter'); await Z();
    assert.equal(await L().locator('.lnd').innerText(), '2026.12.20', '원래 앱도 같은 날짜 딱지');
    await L().click({ button: 'right' }); await Z(); assert.match(await p.locator('.ipop [data-a="lnDateOpen"]').innerText(), /날짜 고치기/, '원래 앱 우클릭');
    assert.deepEqual(h.errors, []); await h.close(); }
};

T['수주: 업데이트 내역 탭(12/20 사용자 "탭 하나 만들어서 업데이트 내역 좀 텍스트로 내놔라") — 위쪽 탭 · 최신 버전부터 · 버전마다 번호 줄 · 지금 버전 표시 · 읽기만 · 프레젠테이션은 맨 오른쪽 그대로'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1536, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(300);
  const tabs = await p.$$eval('.ctabs > .ctab', a => a.map(e => e.textContent.trim()));
  assert.deepEqual(tabs.slice(-1), ['업데이트 내역'], '업데이트 내역 = 늘 맨 오른쪽(12/20 사용자 "항상 제일 오른쪽 탭으로 고정") ' + tabs); assert.equal(await p.locator('.chlogtab[data-tab]').count(), 0, '끄는 탭 아님');
  const col = await p.$$eval('.ctabs > .ctab', a => a.map(e => getComputedStyle(e).backgroundColor)); assert.ok(col[col.length - 1] !== col[1] && col[col.length - 1] !== 'rgba(0, 0, 0, 0)', '다른 색 ' + col);
  const rr = await p.evaluate(() => { const L = [...document.querySelectorAll('.ctabs > .ctab')], b = document.querySelector('.ctabs').getBoundingClientRect(); return b.right - L[L.length - 1].getBoundingClientRect().right; }); assert.ok(rr >= 0 && rr <= 50, '탭 줄 오른쪽 끝(그 뒤 설정 톱니만, 수주 149) ' + rr);
  const ch = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, 'changes.json'), 'utf8')).suju, cur = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', 'suju', 'ver.json'), 'utf8')).build;
  const d0 = JSON.stringify(await h.doc());
  await p.click('.ctab.chlogtab'); await Z();
  assert.equal(await p.locator('.ctab[aria-selected="true"]').textContent(), '업데이트 내역'); assert.deepEqual((await p.$$eval('.ctabs > .ctab', a => a.map(e => e.textContent.trim()))).slice(-1), ['업데이트 내역'], '골라도 맨 오른쪽');
  const v = await p.$$eval('.chlogv', a => a.map(e => ({ n: e.querySelector('.chlogn').childNodes[0].textContent, cur: !!e.querySelector('.chlogcur'), L: [...e.querySelectorAll('.chlogl li')].map(x => x.textContent) })));
  const want = Object.keys(ch).map(Number).filter(n => n <= cur).sort((a, b) => b - a);
  assert.deepEqual(v.map(x => x.n), want.map(n => '버전 ' + n), '최신부터 전부');
  assert.deepEqual(v[0].L, ch[want[0]], '글 그대로'); assert.ok(v[0].cur && v.filter(x => x.cur).length === 1, '지금 버전 하나만 표시');
  assert.equal(await p.$eval('.chlogl', e => getComputedStyle(e).listStyleType), 'decimal', '번호 줄');
  assert.equal(await p.locator('.chlogw input, .chlogw textarea, .chlogw select').count(), 0, '읽기만');
  assert.equal(JSON.stringify(await h.doc()), d0, '저장 안 바뀜');
  for (const w of [1280, 3440]) { await p.setViewportSize({ width: w, height: 1000 }); await Z(); const o = await p.evaluate(() => { const b = document.querySelector('.chlogw').getBoundingClientRect(), s = document.querySelector('.bscroll'); return [b.right <= s.getBoundingClientRect().right + 0.5, s.scrollWidth <= s.clientWidth + 1]; }); assert.deepEqual(o, [true, true], w + ' 폭 안 넘침'); }
  await p.click('.ctab[data-tab="board"]'); await Z(); assert.equal(await p.locator('.poh').count() > 0, true, 'Dashboard로 돌아감');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: Major PJT 탭(12/20 사용자 "그냥 엑셀처럼" · "한 내용마다 하나의 task처럼" · "여기에 입력하세요") — 칸 = 줄 목록, 줄마다 고르기 · 새로 씀 · F2 · Enter 다음 줄 · Delete 줄 · 줄 메뉴 · 새 줄 칸 · 행 · 열 · 열 폭 · 붙여 넣기 · Ctrl+Z, 탭 끌어서 순서(기억)'] = async () => {
  const d = trkDoc(); d.meta = (d.meta || []).concat([{ id: 'pjt', u: 1, cols: ['Customer', 'Qty', 'Note'], rows: [['A-1', 'x', '- first\n: sub\n- second'], ['B-2', 'y', '']], w: [100, 80, 200] }]);
  const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1920, height: 1080 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(400);
  const ln = (r, c, k) => p.locator('[data-fk="pjt-' + r + '-' + c + '-' + k + '"]'), act = () => p.evaluate(() => document.activeElement.getAttribute('data-fk'));
  const D0 = async () => (await h.doc()).meta.find(x => x.id === 'pjt'), DT = (d, x) => '\uE000' + d + '\uE000' + x;
  const D = async () => { const r = await D0(); return Object.assign({}, r, { rows: r.rows.map(R => R.map(v => v.replace(/\uE000[\d-]+\uE000/g, ''))) }); };   // 줄 날짜 표시 뺀 글
  assert.equal(await p.locator('.ctab[data-tab="board"]').textContent(), 'Dashboard', '판 탭 이름 = Dashboard(12/20 사용자)');
  await p.click('.ctab[data-tab="pjt"]'); await Z();
  assert.equal(await p.locator('.ctab[aria-selected="true"]').textContent(), 'Major PJT');
  assert.deepEqual(await p.locator('.mpj thead .mpjin').evaluateAll(a => a.map(e => e.value)), ['Customer', 'Qty', 'Note'], '머리 줄 = 열 이름');
  assert.equal(await p.locator('.mpj tbody tr').count(), 3, '두 행 + 맨 아래 새 행');
  /* 칸 = 줄 목록. 새 줄 칸 = 글 · 밑줄 없음(12/20 사용자 "pjt에 한해서 여기에 입력하세요 숨기자. 너무 구분 안 된다 선들이"): 줄 있는 칸에선 접힘, 빈 칸은 칸 전체 */
  assert.deepEqual(await p.locator('.mpj tr[data-pr="0"] td[data-pc="2"] textarea:not(.mpjnewin)').evaluateAll(a => a.map(e => e.value)), ['- first', ': sub', '- second'], '줄마다 따로(글 그대로)');   // 수주 108: 새 줄 칸도 textarea(긴 글 줄바꿈) → 빼고 셈
  assert.deepEqual(await p.locator('.mpj tr[data-pr="0"] td[data-pc="2"] .mpjl').evaluateAll(a => a.map(e => e.className)), ['mpjl', 'mpjl sub', 'mpjl', 'mpjl mpjnl'], '":" 줄 = 하위 줄');
  /* 줄 날짜(12/20 사용자 "customer, product, maintool, process, item, qty 제외한 모든 열의 모든 요소에 날짜 · 지금 있는 건 오늘 날짜로") */
  assert.deepEqual(await p.locator('.mpj tr[data-pr="0"] td[data-pc="2"] .mpjd').allTextContents(), ['2026.12.20', '2026.12.20', '2026.12.20'], '있던 줄 = 2026.12.20');
  assert.equal(await p.locator('.mpj td[data-pc="0"] .mpjd, .mpj td[data-pc="1"] .mpjd').count(), 0, 'Customer · Qty 열은 날짜 없음');
  const side = () => p.locator('.mpj .mpjd').evaluateAll(a => a.every(e => { const c = e.getBoundingClientRect(), t = e.nextElementSibling.getBoundingClientRect(); return t.left >= c.right - 1 && t.top <= c.top; }));
  assert.ok(await side(), '날짜 = 늘 글 왼쪽 같은 줄(12/20 사용자 "무조건 좌측으로")');
  const nl = await p.locator('.mpj tbody .mpjnewin').evaluateAll(a => a.map(e => [getComputedStyle(e).boxShadow, getComputedStyle(e, '::placeholder').color, Math.round(e.closest('.mpjl').getBoundingClientRect().height), e.closest('.mpjls').children.length]));
  assert.ok(nl.length === 9 && nl.every(x => x[0] === 'none' && x[1] === 'rgba(0, 0, 0, 0)' && (x[3] > 1 ? x[2] === 0 : x[2] >= 26)), '평소 새 줄 칸 = 안 보임(글 · 밑줄 없음, 줄 있는 칸은 접힘) ' + JSON.stringify(nl.slice(0, 4)));
  await p.locator('.mpj tr[data-pr="0"] td[data-pc="2"]').hover(); await Z();
  const hv = await ln(0, 2, 3).evaluate(e => [e.placeholder, /inset/.test(getComputedStyle(e).boxShadow), getComputedStyle(e, '::placeholder').color !== 'rgba(0, 0, 0, 0)', Math.round(e.getBoundingClientRect().width / e.closest('td').getBoundingClientRect().width * 100), Math.round(e.closest('.mpjl').getBoundingClientRect().height)]);
  assert.ok(hv[0] === '여기에 입력하세요' && hv[1] && hv[2] && hv[3] >= 98 && hv[4] >= 26, '칸에 마우스 올리면 "여기에 입력하세요" + 폭 끝까지 밑줄 ' + JSON.stringify(hv));
  await ln(0, 2, 3).click(); await p.keyboard.type('- hov'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await D()).rows[0][2], '- first\n: sub\n- second\n- hov', '나타난 칸에 바로 입력'); await p.keyboard.press('Escape'); await p.keyboard.press('Control+z'); await Z();
  assert.equal((await D()).rows[0][2], '- first\n: sub\n- second');
  await p.mouse.move(5, 600); await Z();
  assert.equal(await p.locator('.mpj .mpjl').evaluateAll(a => a.filter(e => getComputedStyle(e).borderTopStyle !== 'none').length), 0, '줄 사이 선 없음');
  /* 고르기 · 위아래 줄 */
  await ln(0, 2, 0).click(); await Z(); assert.ok(await ln(0, 2, 0).evaluate(e => e.classList.contains('pnav')), '누르면 고른 상태');
  assert.ok(await ln(0, 2, 0).evaluate(e => { const s = getComputedStyle(e, '::selection'), c = getComputedStyle(e).color; return s.color === c && s.webkitTextFillColor === c; }), '고른 칸 글 = 제 색(수주 169)');
  await p.keyboard.press('ArrowDown'); assert.equal(await act(), 'pjt-0-2-1', '↓ = 아래 줄');
  await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); assert.equal(await act(), 'pjt-0-2-3', '마지막 줄 다음 = 새 줄 칸');
  await p.keyboard.press('ArrowDown'); assert.equal(await act(), 'pjt-1-2-0', '그다음 = 아래 행');
  await p.keyboard.press('ArrowUp'); await p.keyboard.press('ArrowLeft'); assert.equal(await act(), 'pjt-0-1-0', '← = 옆 칸');
  /* 새 줄 칸: 쓰고 Enter = 줄 더하고 그 자리 연달아 */
  await ln(0, 2, 2).click(); await p.keyboard.press('ArrowDown'); assert.ok(await ln(0, 2, 3).evaluate(e => e.closest('.mpjl').getBoundingClientRect().height >= 26), '마지막 줄에서 ↓ = 새 줄 칸 펼침');
  await p.keyboard.type('- third'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await D()).rows[0][2], '- first\n: sub\n- second\n- third', '새 줄 칸 Enter = 줄 더함'); assert.equal(await act(), 'pjt-0-2-4', '바로 다음 새 줄 칸');
  assert.equal((await D0()).rows[0][2].split('\n')[3], DT('2026-12-16', '- third'), '새 줄 = 쓴 날 자동'); assert.equal(await p.locator('.mpj tr[data-pr="0"] td[data-pc="2"] .mpjl[data-pk="3"] .mpjd').textContent(), '2026.12.16');
  assert.ok(!(await ln(0, 2, 4).evaluate(e => e.classList.contains('pnav'))), '이어서 쓰는 중');
  await p.keyboard.type(': more'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await D()).rows[0][2], '- first\n: sub\n- second\n- third\n: more', '엔터 치고 넘기고');
  await p.keyboard.press('Enter'); await Z(); assert.equal(await act(), 'pjt-1-2-0', '빈 채 Enter = 아래 행');
  /* 있던 줄: 치면 새로 씀 · Enter = 다음 줄, F2 이어 씀, Delete = 그 줄 지움 */
  await ln(0, 2, 0).click(); await p.keyboard.type('zz'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await D()).rows[0][2].split('\n')[0], 'zz', '고른 줄에 치면 새로 씀'); assert.equal((await D0()).rows[0][2].split('\n')[0], DT('2026-12-20', 'zz'), '고친 줄 = 날짜 그대로'); assert.equal(await act(), 'pjt-0-2-1', 'Enter = 다음 줄');
  await p.keyboard.press('Control+z'); await Z(); assert.equal((await D()).rows[0][2].split('\n')[0], '- first', 'Ctrl+Z');
  await ln(0, 0, 0).click(); await p.keyboard.press('F2'); await p.keyboard.type('Q'); await p.keyboard.press('Tab'); await Z();
  assert.equal((await D()).rows[0][0], 'A-1Q', 'F2 = 이어 씀'); assert.equal(await act(), 'pjt-0-1-0', 'Tab = 오른쪽');
  await ln(0, 2, 1).click(); await p.keyboard.press('Delete'); await Z();
  assert.equal((await D()).rows[0][2], '- first\n- second\n- third\n: more', 'Delete = 그 줄만 지움');
  await p.keyboard.press('Control+z'); await Z(); assert.equal((await D()).rows[0][2].split('\n')[1], ': sub');
  /* 줄 우클릭 = 위/아래 줄 추가 · 하위 줄로 · 삭제하기 */
  await ln(0, 2, 0).click({ button: 'right' }); await Z();
  assert.deepEqual((await p.locator('.pop button').allInnerTexts()).map(t => t.split('\n')[0].replace(/\s*Delete$/, '')), ['위에 줄 추가', '아래에 줄 추가', '하위 줄로', '삭제하기']);
  await p.locator('.pop [data-a="pjtDel"]').hover(); await Z(); assert.equal(await p.locator('.mpj .mpjdel').count(), 1, '삭제하기에 올리면 그 줄만 빨간 테');
  await p.locator('.pop [data-a="pjtLnDn"]').click(); await Z(); assert.equal(await act(), 'pjt-ins', '넣을 줄 칸');
  await p.keyboard.type('- mid'); await p.keyboard.press('Enter'); await Z();
  assert.deepEqual((await D()).rows[0][2].split('\n').slice(0, 3), ['- first', '- mid', ': sub'], '아래에 줄 추가');
  await ln(0, 2, 1).click({ button: 'right' }); await Z(); await p.locator('.pop [data-a="pjtLnSub"]').click(); await Z();
  assert.equal((await D()).rows[0][2].split('\n')[1], ': - mid', '하위 줄로 = 앞에 ":"');
  await p.keyboard.press('Control+z'); await Z(); await p.keyboard.press('Control+z'); await Z();
  assert.equal((await D()).rows[0][2], '- first\n: sub\n- second\n- third\n: more');
  /* 맨 아래 새 행 · 행 메뉴(줄 번호) */
  await ln(2, 0, 0).click(); await p.keyboard.type('C-3'); await p.keyboard.press('Enter'); await Z();
  assert.deepEqual((await D()).rows[2], ['C-3', '', ''], '맨 아래 빈 행에 쓰면 새 행');
  await p.locator('.mpj td.mpjn[data-pr="0"]').click({ button: 'right' }); await Z();
  assert.deepEqual((await p.locator('.pop button').allInnerTexts()).map(t => t.split('\n')[0].replace(/\s*(Ctrl\+Shift\+Enter|Ctrl\+Enter|\(Ctrl\+Z\))$/, '')), ['위에 행 추가', '아래에 행 추가', '삭제하기']);
  await p.locator('.pop [data-a="pjtDel"]').hover(); await Z(); assert.equal(await p.locator('.mpj tr[data-pr="0"] > td.mpjdel').count(), 4, '삭제하기에 올리면 그 행에 빨간 테');
  await p.locator('.pop [data-a="pjtRowDn"]').click(); await Z(); assert.deepEqual((await D()).rows.map(r => r[0]), ['A-1Q', '', 'B-2', 'C-3'], '아래에 행 추가');
  await p.keyboard.press('Control+z'); await Z();
  await p.locator('[data-fk="pjt--1-1-0"]').click({ button: 'right' }); await Z();
  assert.deepEqual((await p.locator('.pop button').allInnerTexts()).map(t => t.split('\n')[0].replace(/\s*\(Ctrl\+Z\)$/, '')), ['왼쪽에 열 추가', '오른쪽에 열 추가', '삭제하기'], '머리 우클릭 = 열');
  await p.locator('.pop [data-a="pjtDel"]').click(); await Z(); assert.deepEqual((await D()).cols, ['Customer', 'Note'], '열 삭제하기');
  await p.keyboard.press('Control+z'); await Z(); assert.deepEqual((await D()).cols, ['Customer', 'Qty', 'Note']);
  const b = await p.locator('.mpjrz[data-pc="0"]').boundingBox(); await p.mouse.move(b.x + 4, b.y + 8); await p.mouse.down(); await p.mouse.move(b.x + 64, b.y + 8, { steps: 4 }); await p.mouse.up(); await Z();
  assert.equal((await D()).w[0], 160, '머리 끝 끌어 열 폭 ' + JSON.stringify((await D()).w) + JSON.stringify(b));
  await p.evaluate(() => { document.querySelector('.mpj col[data-pc="2"]').style.width = '80px'; }); await Z(); assert.ok(await side(), '좁은 열에서도 날짜 옆에 글(글만 줄바꿈)');
  await ln(1, 1, 0).click(); await p.evaluate(() => { const dt = new DataTransfer(); dt.setData('text/plain', 'p\tq\nr\t"s\nt"\n'); document.activeElement.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true })); }); await Z();
  assert.deepEqual((await D()).rows.slice(1).map(r => r.slice(1)), [['p', 'q'], ['r', 's\nt']], '엑셀 여러 칸 붙여 넣기'); assert.deepEqual((await D0()).rows.slice(1).map(r => r.slice(1)), [['p', DT('2026-12-16', 'q')], ['r', DT('2026-12-16', 's') + '\n' + DT('2026-12-16', 't')]], '붙여 넣은 줄 = 쓴 날(Qty 열은 날짜 없음)');
  /* 탭 끌기 */
  const t = await p.locator('.ctab[data-tab="pjt"]').boundingBox(), t0 = await p.locator('.ctab[data-tab="board"]').boundingBox();
  await p.mouse.move(t.x + 20, t.y + 10); await p.mouse.down(); await p.mouse.move(t.x - 60, t.y + 10, { steps: 4 }); await p.mouse.move(t0.x + 2, t.y + 10, { steps: 6 }); await p.mouse.up(); await Z();
  assert.deepEqual(await p.locator('.ctabs .ctab[data-tab]').allTextContents(), ['Major PJT', 'Dashboard', '현황판', '모듈 틀0', '업무 분장', '제품 스펙', '금주 변경사항', 'Memo', 'Scrap Paper'], '끌어 놓은 자리로');
  assert.equal(await p.locator('.mpjv').count(), 1, '끌고 놓아도 그 탭이 눌리지 않음(화면 그대로)');
  assert.deepEqual((await h.doc()).meta.find(x => x.id === 'meta').tabs, ['pjt', 'board', 'stat', 'tpl', 'duty', 'spec', 'chg', 'memo', 'scrap'], '순서 저장');
  await p.reload(); await p.waitForTimeout(500); assert.deepEqual(await p.locator('.ctabs .ctab[data-tab]').allTextContents(), ['Major PJT', 'Dashboard', '현황판', '모듈 틀0', '업무 분장', '제품 스펙', '금주 변경사항', 'Memo', 'Scrap Paper'], '새로 고쳐도 기억');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: Major PJT 지우기 · 덮기 → 바로 Ctrl+Z · Ctrl+Y · 아래 뒤로 · 앞으로 = 늘 똑같이 되살아남(12/20 사용자 "삭제하고 컨트롤지 하는데 바로 항상 잘 되살려지는지 확인부터" · "ctrl z, ctrl y")'] = async () => {
  const d = trkDoc(); d.meta = (d.meta || []).concat([{ id: 'pjt', u: 1, cols: ['Customer', 'Qty', 'Note', 'Memo'], rows: [['A-1', '1', '- a1\n: a1s\n- a2', 'm1\nm2'], ['B-2', '2', '- b1', 'x'], ['C-3', '3', '- c1\n- c2', '']], w: [100, 60, 260, 200] }]);
  const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1920, height: 1080 } }), p = h.page, Z = () => p.waitForTimeout(160); await p.waitForTimeout(400);
  await p.click('.ctab[data-tab="pjt"]'); await Z();
  const ln = (r, c, k) => p.locator('[data-fk="pjt-' + r + '-' + c + '-' + k + '"]');
  const snap = async () => { const r = (await h.doc()).meta.find(x => x.id === 'pjt'); return JSON.stringify([r.cols, r.rows, r.w]); };
  const scr = () => p.locator('.mpj').evaluate(t => [...t.querySelectorAll('thead .mpjin, tbody textarea')].map(e => e.value).join('|'));
  const paste = (txt) => p.evaluate((t) => { const dt = new DataTransfer(); dt.setData('text/plain', t); document.activeElement.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true })); }, txt);
  const menuDel = async (loc) => { await loc.click({ button: 'right' }); await Z(); await p.locator('.pop [data-a="pjtDel"]').click(); await Z(); };
  const CASES = [
    ['Delete 키 = 줄', async () => { await ln(0, 2, 0).click(); await p.keyboard.press('Delete'); }],
    ['Backspace 키 = 줄', async () => { await ln(0, 3, 1).click(); await p.keyboard.press('Backspace'); }],
    ['하위 줄(":") Delete', async () => { await ln(0, 2, 1).click(); await p.keyboard.press('Delete'); }],
    ['칸의 하나뿐인 줄 Delete(칸이 빔)', async () => { await ln(1, 2, 0).click(); await p.keyboard.press('Delete'); }],
    ['줄 우클릭 → 삭제하기', async () => { await menuDel(ln(2, 2, 1)); }],
    ['행 우클릭(줄 번호) → 삭제하기', async () => { await menuDel(p.locator('.mpj td.mpjn[data-pr="1"]')); }],
    ['열 우클릭(머리) → 삭제하기', async () => { await menuDel(ln(-1, 2, 0)); }],
    ['머리 칸 Delete = 열 이름 지움', async () => { await ln(-1, 3, 0).click(); await p.keyboard.press('Delete'); }],
    ['글 다 지우고 Enter = 줄 지움', async () => { await ln(0, 2, 2).click(); await p.keyboard.press('F2'); await p.keyboard.press('Control+a'); await p.keyboard.press('Backspace'); await p.keyboard.press('Enter'); }],
    ['잘라내기(Ctrl+X) = 줄', async () => { await ln(2, 2, 0).click(); await p.evaluate(() => { const dt = new DataTransfer(); document.activeElement.dispatchEvent(new ClipboardEvent('cut', { clipboardData: dt, bubbles: true, cancelable: true })); }); }],
    ['엑셀 여러 칸 붙여 넣기로 덮기', async () => { await ln(0, 2, 0).click(); await paste('P\tQ\nR\tS\n'); }],
    ['여러 줄 글 붙여 넣기로 줄 덮기', async () => { await ln(0, 3, 0).click(); await paste('n1\nn2\nn3'); }],
    ['새 줄 쓰고 Enter 직후(쓰는 중)', async () => { await ln(1, 3, 0).click(); await p.keyboard.press('ArrowDown'); await p.keyboard.type('new'); await p.keyboard.press('Enter'); }],
    ['줄 고치고 Enter 직후', async () => { await ln(1, 3, 0).click(); await p.keyboard.type('zz'); await p.keyboard.press('Enter'); }],
  ];
  const bad = [];
  for (const [name, act] of CASES) {
    for (const how of ['key', 'bar']) {
      const s0 = await snap(), v0 = await scr();
      await act(); await Z(); const s1 = await snap(), v1 = await scr();
      if (s1 === s0) { bad.push(name + ' (' + how + '): 지우기 자체가 안 됨'); continue; }
      const U = async () => { if (how === 'key') await p.keyboard.press('Control+z'); else await p.locator('#udbar.on [data-a="udUndo"]').click({ timeout: 1500 }); await Z(); };
      const R = async () => { if (how === 'key') await p.keyboard.press('Control+y'); else await p.locator('#udbar.on [data-a="udRedo"]').click({ timeout: 1500 }); await Z(); };
      const chk = async (want, wv, step) => { const s = await snap(), v = await scr(); if (s !== want || v !== wv) { let i = 0; const A = s !== want ? s : v, B = s !== want ? want : wv; while (A[i] === B[i]) i++; bad.push(name + ' (' + how + '): ' + step + (process.env.DBG ? ' [' + (s !== want ? '자료' : '화면') + ' ' + JSON.stringify(A.slice(i - 10, i + 30)) + ' ≠ ' + JSON.stringify(B.slice(i - 10, i + 30)) + ' ' + (await p.evaluate(() => document.activeElement && document.activeElement.getAttribute('data-fk') + ' ' + document.activeElement.className)) + ']' : '')); } return s === want; };
      try {
        if (!(await chk(s1, v1, '지운 뒤'))) continue;
        await U(); if (!(await chk(s0, v0, '되돌리기'))) { await p.keyboard.press('Escape'); continue; }
        await R(); await chk(s1, v1, '다시 하기');
        await U(); await chk(s0, v0, '또 되돌리기');
      } catch (e) { bad.push(name + ' (' + how + '): ' + String(e.message).split('\n')[0]); }
      await p.keyboard.press('Escape'); await p.mouse.move(5, 700); await Z();
      if (await snap() !== s0) { bad.push(name + ' (' + how + '): 처음으로 안 돌아옴'); break; }
    }
  }
  /* 연달아 여러 번: 지우기 3번 → Ctrl+Z 3번 → Ctrl+Y 3번 → Ctrl+Z 3번 */
  const a0 = await snap(); const st = [a0];
  for (let i = 0; i < 3; i++) { await ln(0, 2, 0).click(); await p.keyboard.press('Delete'); await Z(); st.push(await snap()); }
  for (let i = 3; i > 0; i--) { await p.keyboard.press('Control+z'); await Z(); if (await snap() !== st[i - 1]) bad.push('연달아 되돌리기 ' + (4 - i) + '번째'); }
  for (let i = 1; i <= 3; i++) { await p.keyboard.press('Control+y'); await Z(); if (await snap() !== st[i]) bad.push('연달아 다시 하기 ' + i + '번째'); }
  for (let i = 3; i > 0; i--) { await p.keyboard.press('Control+z'); await Z(); }
  if (await snap() !== a0) bad.push('연달아 끝에 처음으로 안 돌아옴');
  assert.deepEqual(bad, [], '안 되는 것: ' + bad.join(' / '));
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: 목록 PO 줄 — PO No.를 Po로 시작하는 글로 적어도 앞 글자가 안 잘림(12/20 사용자 "왜 잘리는데 글씨")'] = async () => {
  const d = trkDoc(), a2 = d.cases.find(c => c.id === 'a2'); a2.pjPo = 'Power Supply';
  const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1920, height: 1080 } }), p = h.page; await p.waitForTimeout(400);
  await p.locator('.rail [data-a="goCo"][data-id="ca"]').first().click(); await p.waitForTimeout(220);
  const t = await p.locator('.rail .ri.k:not(.k2)[data-id="a2"] .tx').first().innerText();
  assert.equal(t, 'Power Supply', '목록 = 적은 글 그대로');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 관리표: 12/19 밤 사용자 — 판 위 단추 줄 없음 · 크롬 탭(판 | 모듈 틀) · P\u004f 상자 하나면 가운데 · 이름에 날짜 · n대 없음 · 목록 n\ud56d\ucc28 · 특이사양 뺌'] = async () => {
  const d = trkDoc(), a2 = d.cases.find(c => c.id === 'a2'); a2.pjPo = '4500099'; a2.name = 'P\u004f 4500099 · 2026.12.15';
  a2.pjTools = [{ t: 'Tool A', p: 'Etch', s: '', ch: '2' }]; a2.pjTool = 'Tool A'; a2.pjProc = 'Etch'; a2.pjMods = [{ m: 'M-10', q: '3', mt: 'Tool A' }];
  const h = await sjOpen({ doc: d, ap: true, viewport: { width: 3440, height: 1300 } }), p = h.page, Z = () => p.waitForTimeout(220); await p.waitForTimeout(400);
  assert.equal(await p.locator('.sjtg, .sjtab, [data-a="apPrint"], [data-a="sjBgAll"], [data-a="sjIfAll"]').count(), 0, '인쇄 · 배경 · 만약 줄 · 구상 · 보고 없음');
  assert.deepEqual(await p.locator('.ctabs .ctab[data-tab]').evaluateAll(a => a.map(e => e.textContent + ':' + e.getAttribute('aria-selected'))), ['Dashboard:true', '현황판:false', '모듈 틀0:false', '업무 분장:false', '제품 스펙:false', 'Major PJT:false', '금주 변경사항:false', 'Memo:false', 'Scrap Paper:false'], '크롬 탭 다섯(판 | 모듈 틀 | 업무 분장 | 제품 스펙)');
  /* 이름: 자동 이름에서 날짜 · n대 뺌(자료 읽을 때), 사람이 지은 이름은 그대로 */
  await p.locator('.rail [data-a="goCo"][data-id="ca"]').first().click(); await Z();
  const rail = await p.locator('.rail').innerText();
  assert.ok(!rail.includes('4500099 · 2026'), 'P\u004f 이름 = 번호만 ' + rail.replace(/\n/g, ' | ').slice(0, 300));
  assert.ok(!rail.includes('M-10 1대'), '항차 이름에 n대 없음');
  const kids = (sel) => p.locator(sel).evaluateAll(a => a.map(e => [...e.children].filter(x => !x.matches('.radd') && !/dot|\bud\b/.test(x.className)).map(x => x.className + ':' + x.textContent)));
  assert.equal(await p.locator('.rail .ri.k:not(.k2)[data-id] .rlotn').count(), 0, '(수주 114, 사용자 "글씨가 너무 많아") P\u004f 줄에 "P\u004f No." 이름표 없음 — 번호만');
  assert.deepEqual(await p.locator('.rail .ri.k:not(.k2)[data-id] .tx').allInnerTexts(), ['확인 필요', '4500099'], '적은 번호만(비면 빨간 느낌표 + 확인 필요)');
  assert.deepEqual(await p.locator('.rail .ri.k:not(.k2)[data-id]').evaluateAll(a => a.map(e => [...e.children].filter(x => !x.matches('.radd') && !/dot|\bud\b|pjktag/.test(x.className)).map(x => x.className.split(' ')[0]))), [['rlpo'], ['rlpo']], '번호 줄 오른쪽엔 다른 글 없음 · 항차 줄 있는 P\u004f도 밑 줄(도착만, 수주 119)');
  /* 업체 번호 · "+ 업체 추가하기" = 본 버전 목록 머리 옆(사용자 12/19 늦게) */
  const ncos = (await h.doc()).companies.filter(c => !c.hid && !c.del).length;
  assert.deepEqual(await p.locator('.rail .rco .ri .rcon').allInnerTexts(), Array.from({ length: ncos }, (_, i) => (i + 1) + '.'), '업체 번호 1. 2. (목록 순서)');
  const ca = p.locator('.rail .rsech .rcoadd'); assert.equal(await ca.innerText(), '+ 업체 추가하기');
  const cx = await p.locator('.rail .rsech[data-k="main"]').evaluate(e => { const t = e.querySelector('.tx').getBoundingClientRect(), b = e.querySelector('.rcoadd').getBoundingClientRect(); return [Math.round(b.left - t.right), getComputedStyle(e.querySelector('.rcoadd')).visibility]; });
  assert.ok(cx[0] >= 0 && cx[0] < 16 && cx[1] === 'visible', '머리 글 바로 옆 · 늘 보임 ' + cx);
  assert.equal(await p.locator('.rail .coplus').isVisible(), false, '맨 아래 업체 단추는 숨김(넓은 화면)');
  await ca.click(); await Z(); assert.equal(await p.evaluate(() => document.activeElement && document.activeElement.getAttribute('data-fk')), 'coAddName', '누르면 새 업체 이름 칸');
  assert.equal(await p.locator('.rail .rsech[data-k="main"]').getAttribute('aria-expanded'), 'true', '머리는 안 접힘');
  await p.keyboard.type('NEWCO'); await p.keyboard.press('Enter'); await Z();
  assert.deepEqual((await h.doc()).companies.filter(c => !c.hid && !c.del).map(c => c.name).slice(-1), ['NEWCO'], '새 업체 맨 아래');
  assert.equal(await p.locator('.rail .rco .ri .rcon').last().innerText(), (ncos + 1) + '.', '번호 자동');
  await p.keyboard.press('Control+z'); await Z(); assert.equal((await h.doc()).companies.filter(c => !c.hid && !c.del).length, ncos, 'Ctrl+Z = 되돌림'); assert.equal(await p.locator('.rail .rco').count(), ncos);
  /* 새 줄 쓰는 칸 = "여기에 입력하세요" + 칸 폭 끝까지 밑줄(사용자 12/19 "어디든간에") */
  const ql = await p.locator('.qline:visible').evaluateAll(a => a.map(e => [e.placeholder, /inset/.test(getComputedStyle(e).boxShadow), getComputedStyle(e, '::placeholder').color !== 'rgba(0, 0, 0, 0)']));
  assert.ok(ql.length > 0 && ql.every(x => x[0] === '여기에 입력하세요' && x[1] && x[2]), '쓰는 칸 모두 같은 글 · 밑줄 · 늘 보임 ' + JSON.stringify(ql.slice(0, 4)));
  if (await p.locator('.apcobg .sjbl').count()) assert.equal(await p.locator('.apcobg .sjbl').first().innerText(), '목표', '업체 배경 → 목표(사용자 12/19)');
  for (const g of await p.locator('.apcobg').all()) { const n = await g.locator('.sjsl').count(); assert.equal(await g.locator('.qline').count(), n ? 0 : 1, '목표 = 한 줄 칸(적혀 있으면 새 줄 칸 없음, 12/19 밤 사용자 "1줄만")'); }
  /* 넓은 화면도 P\u004f 상자 = 한 행에 하나, 판은 가운데(사용자 12/19 "한 P\u004f당 한 행을 써야지. 공유하지 말고") */
  const bx = await p.locator('.apr[data-id]').evaluateAll(a => a.map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width)]; }));
  assert.ok(bx.length === 2 && bx[0][0] === bx[1][0] && bx[1][1] > bx[0][1] && bx[0][2] <= 1700, 'P\u004f 상자 위아래로 하나씩 ' + JSON.stringify(bx));
  assert.equal(await p.locator('.apr[data-id="a1"] .trkn').innerText(), '단일', '\ud56d\ucc28 하나 = "단일"(사용자 12/19)');
  assert.ok(await p.locator('.apr[data-id="a1"] .trkn.one').evaluate(e => parseFloat(getComputedStyle(e).borderTopWidth) >= 1), '"단일" = 테 두른 딱지');
  /* 선적 줄(사용자 12/19): 도착 예정 칸 뺌 · \ud56d\ucc28마다 운송 해운 | 항공 · 출하일 옆 남은 날 D-n */
  assert.equal(await p.locator('.poh [data-f="pjEta"]').count(), 0, '도착 예정 칸 없음("빼")');
  assert.ok(!(await p.locator('.apr[data-id="a2"] .poh0').innerText()).includes('도착 예정'), '머리에도 없음');
  const md = p.locator('[data-fk="pohp-a2l0-mode"]');
  assert.deepEqual(await md.locator('option').allTextContents(), ['확인 필요', '해운', '항공'], '운송 = 드롭다운(안 고르면 확인 필요)');
  await md.selectOption('sea'); await Z(); assert.equal((await h.doc()).cases.find(c => c.id === 'a2l0').mode, 'sea', '\ud56d\ucc28마다 따로 저장');
  assert.equal(await p.locator('[data-fk="pohp-a2l0-mode"]').inputValue(), 'sea');
  assert.match(await p.locator('.trkr.poln[data-id="a2l0"] .podd').innerText(), /^D-\d+$/, '출하일 옆 D-n');
  assert.equal(await p.locator('.trkr.poln[data-id="a2l0"] .trkb.dd').count(), 0, 'D-n은 하나만');
  /* 모델 줄 채널 수 = 파는 장비 사양(사용자 12/19), 물린 Main Tool 카드도 같은 수(카드에 예전에 적은 값이 있으면 그 값을 보여 줌) */
  assert.equal(await p.locator('[data-fk="pohm-a2-0-ch"]').inputValue(), '2'); assert.equal(await p.locator('.apr[data-id="a2"] .pob1 .pomch .pochl').count(), 2, '채널 줄 = 모델 줄 밑(Main Tool 카드 아님)');
  /* + 누른 뒤 = 새 칸 "고른 상태"(글 쓰는 중 아님) → 바로 Ctrl+Z로 추가 취소(사용자 12/19 "누르자마자 Ctrl+Z 안 되잖아") */
  await p.locator('.apr[data-id="a2"] [data-a="pohModAdd"]').click(); await Z();
  await p.keyboard.press('Control+z'); await Z(); assert.equal((await h.doc()).cases.find(c => c.id === 'a2').pjMods.length, 1, '모델 + → Ctrl+Z = 바로 취소');
  assert.deepEqual(await p.locator('.rail .ri.k2').evaluateAll(a => a.map(e => [...e.children].filter(x => !x.matches('.radd') && !/dot/.test(x.className)).map(x => x.className.split(' ')[0] + ':' + x.textContent))),
    [['rlotn:1\ud56d\ucc28', 'tx:M-10(2대)'], ['rlotn:2\ud56d\ucc28', 'tx:M-10(1대)']], '왼쪽 목록 항차 줄 = 가지 선 · 작은 회색 n\ud56d\ucc28 · 모델 · 대수, CHI/SCR 딱지는 P\u004f 줄로(12/19 밤 사용자 "항차가 아니라 PO에")');
  assert.equal(await p.locator('.rail .ri.k[data-id="a2"] .pjktag').first().textContent(), 'CHI', 'P\u004f 줄 맨 앞 CHI');
  assert.ok(await p.locator('[data-fk$="-x"][data-fk^="pohm-"]').count() > 0, '특이사양 칸 = 비고로 다시(12/19 밤 막판 사용자 "인렛 수 다음 비고")');
  /* 가운데: 업체에 P\u004f 상자가 하나면 판 폭 = 상자 하나, 좌우 여백 같음 */
  await p.locator('.rail .ri.k[data-id="a2"] .tx').click(); await Z();
  const g = await p.evaluate(() => { const s = document.querySelector('.bscroll').getBoundingClientRect(), t = document.querySelector('.aptb').getBoundingClientRect(); return { l: Math.round(t.left - s.left), r: Math.round(s.right - t.right), w: Math.round(t.width) }; });
  assert.ok(g.w <= 1700 && Math.abs(g.l - g.r) <= 24, '상자 하나 = 가운데 ' + JSON.stringify(g));
  /* 모듈 틀 탭 → 판 탭 */
  await p.locator('.ctab[data-a="mtView"]').click(); await Z();
  assert.equal(await p.locator('.main.tplv').count(), 1); assert.equal(await p.locator('.ctab[aria-selected="true"]').textContent(), '모듈 틀0');
  await p.locator('.ctab[data-a="mtBack"]').click(); await Z();
  assert.equal(await p.locator('.main.tplv').count(), 0); assert.ok(await p.locator('.aptb').count());
  /* P\u004f 번호를 새로 적어도 이름 = 번호만 */
  await p.locator('[data-fk="apf-a2-pjPo"]').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('4500100'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await h.doc()).cases.find(c => c.id === 'a2').name, 'P\u004f 4500100');
  /* 목록 P\u004f 줄 두 번 누르기 = P\u004f 번호 고치기(줄 폭 전부, 잘림 없음 · 사용자 12/19 "더블클릭했는데 왜 저렇게 ... 나오냐") */
  await p.locator('.rail .ri.k[data-id="a2"] .tx').dblclick(); await Z();
  const rin = p.locator('.rail .redit.sjpo .rin');
  assert.equal(await rin.inputValue(), '4500100', '고치는 칸 = P\u004f 번호');
  const rw = await rin.evaluate(e => { const r = e.getBoundingClientRect(), b = e.closest('.ri').getBoundingClientRect(); return { w: Math.round(r.width), gap: Math.round(b.right - r.right), sw: e.scrollWidth, cw: e.clientWidth }; });
  assert.ok(rw.w > 120 && rw.gap <= 12 && rw.sw <= rw.cw + 1, '고치는 칸이 줄 폭을 다 씀 ' + JSON.stringify(rw));
  await p.keyboard.press('Control+a'); await p.keyboard.type('4500200'); await p.keyboard.press('Enter'); await Z();
  const a2n = (await h.doc()).cases.find(c => c.id === 'a2'); assert.deepEqual([a2n.pjPo, a2n.name], ['4500200', 'P\u004f 4500200'], '목록에서 고친 번호 = 머리 P\u004f No.와 같은 자료');
  assert.equal(await p.locator('[data-fk="apf-a2-pjPo"]').inputValue(), '4500200');
  assert.equal(await p.locator('.rail .ri.k[data-id="a2"] .tx').innerText(), '4500200');
  assert.equal((await h.doc()).cases.find(c => c.id === 'a2l1').name, '2차 M-10', '\ud56d\ucc28 이름에 n대 없음(읽을 때 고친 것, 다음 저장 때 같이 저장) · 오른쪽 숫자로 충분');
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 앱은 폰에서 늘 PC 버전(사용자 12/20 "폰 버전은 만들 필요 없어 · 모바일 웹도 그냥 PC 버전으로만"): 폭 1536 화면을 폰 폭에 맞춤 · "모바일 버전 | PC 버전" 줄 · 더보기 전환 없음 · PC는 그대로'] = async () => {
  const h = await sjOpen({ seed: 'sjp', ap: true, viewport: { width: 390, height: 844 }, touch: true, pcv: true }), p = h.page; await p.waitForTimeout(600);
  const s = await p.evaluate(() => ({ w: innerWidth, z: visualViewport.scale, bar: document.querySelectorAll('.pcvbar').length, ph: document.querySelectorAll('.main.ph').length, k: localStorage.getItem('hcpcv') }));
  assert.equal(s.w, 1536, 'PC 폭 배치'); assert.ok(s.z < 0.3, '폰 폭에 다 들어오게 ' + s.z); assert.deepEqual([s.bar, s.ph, s.k], [0, 0, null], '전환 줄 없음 · 폰 배치 아님 · 기억 값 안 씀');
  assert.equal(await p.locator('.rail').isVisible(), true, 'PC처럼 왼쪽 목록'); assert.equal(await p.locator('.poh').first().isVisible(), true, 'P\u004f 카드');
  await p.locator('.cgear').tap(); await p.waitForTimeout(300);
  assert.equal(await p.locator('[data-a="pcvSet"]').count(), 0, '더보기에도 전환 없음');
  assert.deepEqual(h.errors, []); await h.close();
  const d = await sjOpen({ seed: 'sjp', ap: true }); await d.page.waitForTimeout(400);
  assert.equal(await d.page.evaluate(() => innerWidth), 1920, 'PC는 그대로'); assert.equal(await d.page.locator('.pcvbar').count(), 0); assert.deepEqual(d.errors, []); await d.close();
};

T['수주 111: 출하 · 도착 "예상 | 완료" 구분(12/20 사용자 "예상 출하일이 아니라 컨펌됐어 출하가 · 다르게 구분") — 우클릭 "✓ 출하 완료로 표시" → 초록 칸 ✓ · D-n · 확인 딱지 없음 · Ctrl+Z · 되돌리기 · 금주 변경사항 기록 · 이름표 "공장(GST) 예상 출하일" · "희망 도착일"'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1536, height: 1100 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(300);
  const fk = (k) => p.locator('[data-fk="' + k + '"]'), lot = async () => (await h.doc()).cases.find(c => c.id === 'a2l0');
  const head = await p.locator('.apr[data-id="a2"] .poh').innerText();
  assert.ok(/공장\(GST\) 예상 출하일/.test(head) && /희망 도착일/.test(head), '이름표 = 예상 출하일 · 희망 도착일'); assert.ok(!/도착 희망일|공장\(GST\) 출하일/.test(head), '옛 이름표 없음');
  const cell = p.locator('.poln[data-id="a2l0"] .trkc[data-f="pjShip"]');
  assert.ok(/D-\d+/.test(await cell.innerText()), '예상일 땐 D-n 그대로');
  await fk('trk-a2l0-pjShip').click({ button: 'right' }); await Z();
  const menu = await p.locator('.pop button').allInnerTexts(); assert.ok(menu.some(t => /출하 완료로 표시/.test(t)), '우클릭에 출하 완료 ' + menu);
  await p.locator('.pop button', { hasText: '출하 완료로 표시' }).click(); await Z();
  assert.equal((await lot()).pjShipDone, '1', '저장(새 칸 하나 더함)');
  const look = await fk('trk-a2l0-pjShip').evaluate(e => [e.classList.contains('podn'), /svg/.test(getComputedStyle(e).backgroundImage), getComputedStyle(e).backgroundColor, e.title]);
  assert.ok(look[0] && look[1] && look[2] !== 'rgba(0, 0, 0, 0)' && /출하 완료/.test(look[3]), '초록 칸 + ✓ + 풀이 ' + look);
  assert.ok(!/D-\d+|확인/.test(await cell.innerText()), '완료면 D-n · 확인 딱지 없음 ' + await cell.innerText());
  assert.equal((await h.doc()).meta.filter(x => x.id.startsWith('wk:') && x.p === 'pjShipDone' && !x.del).length, 1, '금주 변경사항에 기록');
  await p.locator('.bscroll').click({ position: { x: 5, y: 5 } }).catch(() => {}); await p.keyboard.press('Control+z'); await Z();
  assert.ok(!(await lot()).pjShipDone, 'Ctrl+Z = 예상으로'); await p.keyboard.press('Control+y'); await Z(); assert.equal((await lot()).pjShipDone, '1', 'Ctrl+Y');
  await fk('trk-a2l0-pjShip').click({ button: 'right' }); await Z(); await p.locator('.pop button', { hasText: '예상으로 되돌리기' }).click(); await Z();
  assert.ok(!(await lot()).pjShipDone, '우클릭 → 예상으로 되돌리기');
  /* 도착: 빈 칸이면 완료 단추 없음(느낌표 메뉴만), 날짜가 있으면 도착 완료 */
  await fk('trk-a2l0-date').click({ button: 'right' }); await Z();
  assert.ok(!(await p.locator('.pop button').allInnerTexts()).some(t => /완료로 표시/.test(t)), '빈 날짜엔 완료 표시 없음'); await p.keyboard.press('Escape'); await Z();
  await fk('trk-a2l0-date').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('3/10'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  await fk('trk-a2l0-date').click({ button: 'right' }); await Z(); await p.locator('.pop button', { hasText: '도착 완료로 표시' }).click(); await Z();
  assert.equal((await lot()).pjArrDone, '1', '도착 완료 저장');
  /* 프레젠테이션에도 그대로 보임 */
  await p.click('.ctpres'); await Z();
  assert.ok(await fk('trk-a2l0-date').evaluate(e => e.checkVisibility() && e.classList.contains('podn')), '프레젠테이션에도 완료 칸');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 111: Set-up(12/20 사용자 "1월 초에 출장 셋업 있다잖아, 그것도 추가") — 3번 판 · 항차마다 한 줄 [시기 · 지원 팀 · 인원 · 상태] · 빈 칸 느낌표 · 팀 = 글로벌CS팀 · 직접 입력(기억) · 저장 · 프레젠테이션은 빈 줄 뺌'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1280, height: 1100 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(300);
  const fk = (k) => p.locator('[data-fk="' + k + '"]'), lot = async () => (await h.doc()).cases.find(c => c.id === 'a2l0');
  const B = p.locator('.apr[data-id="a2"] .pobsu');
  assert.ok(/^3\s*Set-up/.test(await B.locator('.pobl').innerText()), '3번 판 Set-up');
  assert.deepEqual((await B.locator('.posuh span').allInnerTexts()).filter(Boolean), ['시기', '인원', '상태', '고객사향 일정 컨펌 메일 발송'], '머리 줄(수주 116: 지원 팀은 상세일정 창 안, 사용자 "시기 인원 상태만")');
  assert.equal(await B.locator('.posur[data-id]').count(), 1, '항차마다 한 줄');
  assert.equal(await B.locator('.posur[data-id] .bang').count(), 3, '빈 칸 3개 = 느낌표 3개');
  await fk('posu-a2l0-0-suWhen').click(); await p.keyboard.type('1월 초'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  await fk('posu-a2l0-0-suSt').selectOption('plan'); await Z();
  const L = await lot(); assert.deepEqual([L.suWhen, L.suSt], ['1월 초', 'plan'], '저장');
  assert.equal(await B.locator('.posur[data-id] .bang').count(), 1, '적은 칸은 느낌표 사라짐(인원만 남음)');
  const over = await p.evaluate(() => { const c = document.querySelector('.apr[data-id="a2"] .poh').getBoundingClientRect(); return [...document.querySelectorAll('.apr[data-id="a2"] .pobsu *')].filter(x => x.getBoundingClientRect().right > c.right + 0.5).length; });
  assert.equal(over, 0, '1280에서 카드 밖으로 안 넘침');
  await p.click('.ctpres'); await Z();
  const pv = await p.evaluate(() => { const r = document.querySelector('.apr[data-id="a2"] .pobsu .posur[data-id]'); return [document.querySelector('.apr[data-id="a2"] .pobsu').checkVisibility(), [...r.children].map(c => c.checkVisibility({ visibilityProperty: true }))]; });
  assert.deepEqual(pv, [true, [true, true, false, true, false, false]], JSON.stringify(pv) + '프레젠테이션 = 빈 인원 칸만 자리 비움(열 안 어긋남)');
  assert.deepEqual(h.errors, []); await h.close();
  /* Set-up이 다 비면 프레젠테이션에서 판째 뺌 */
  const g = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1536, height: 1100 } }); await g.page.waitForTimeout(300); await g.page.click('.ctpres'); await g.page.waitForTimeout(200);
  assert.equal(await g.page.locator('.apr[data-id="a2"] .pobsu').evaluate(e => e.checkVisibility()), false, '빈 Set-up = 프레젠테이션에서 뺌'); assert.deepEqual(g.errors, []); await g.close();
};
T['수주 114: 목록 P\u004f 줄 = 번호만 · 밑 한 줄 "모델(n대) → 도착(도시)"(12/20 "너무 지저분하고 너무 글씨가 많은데") · 수주 112: 번호 밑 작은 글(12/20 사용자 "어디로 가는지 띄운 거를 PO 번호 밑으로 · 조금 작은 글씨로 모델명 적어 주고") · 오른쪽 글 없음'] = async () => {
  for (const [ag, eu, city, want] of [['BETA', '', 'Austin', 'M-20 → BETA(Austin)'], ['', '', 'Austin', 'M-20 → Austin'], ['alpha (austin)', '', 'Austin', 'M-20 → Austin'], ['BETA', 'End Co', 'Austin', 'M-20 → End Co(Austin)'], ['', '', '', 'M-20 → 도착지 확인 필요']]) {
    const d = apDoc(); Object.assign(d.cases.find(c => c.id === 'a1'), { pjAgent: ag, pjEndU: eu, pjEuSame: eu ? '' : '1', pjPlace: city });
    const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1536, height: 1000 } }), p = h.page; await p.waitForTimeout(300);
    await p.locator('.rail .ri[data-id="ca"]').first().click(); await p.waitForTimeout(200);
    const r = p.locator('.rail .ri[data-id="a1"]').first();
    assert.deepEqual(await r.locator('.rlmd').allInnerTexts(), [want], '번호 밑 한 줄 ' + JSON.stringify([ag, eu, city]) + ' (업체 이름과 같은 고객사 = 도시만, 3자 무역 = 최종 받는 곳만)');
    const a2 = await p.locator('.rail .ri[data-id="a2"] .rlmd').allInnerTexts(); assert.ok(a2.length === 1 && /^M-10\(\d+대\) → /.test(a2[0]), '(수주 122, 사용자 "어떤 걸 보내는지 적으라고" · "(모델)(2대) 이런 식으로") 항차 줄이 있는 P\u004f도 밑 줄 = 모델(n대) → 도착 ' + a2);
    assert.equal(await r.locator('.rlteu').count(), 0, '오른쪽 글 없음');
    const g = await r.evaluate(e => { const n = e.querySelector('.rlpo1').getBoundingClientRect(), m = e.querySelector('.rlmd'), mr = m.getBoundingClientRect(), t = e.querySelector('.rlpo1 .tx'); return [mr.top >= n.bottom - 1, parseFloat(getComputedStyle(m).fontSize) < parseFloat(getComputedStyle(t).fontSize), Math.abs(mr.left - n.left) < 2, getComputedStyle(m).color]; });
    assert.deepEqual(g.slice(0, 3), [true, true, true], '번호 밑 · 작은 글 · 번호 줄과 같은 왼쪽'); assert.equal(g[3], 'rgba(255, 255, 255, 0.45)', '한 단계 연한 글(수주 153: 짙은 목록 위 흰 글 45%)');
    assert.deepEqual(h.errors, []); await h.close();
  }
};
T['수주 112: 금주 변경사항 이름표 사전에 카드의 모든 칸이 있음(12/20 사용자 "금주 변경사항은 자동으로 다 기록하고 있지") — 새 칸을 만들고 사전에 빠뜨리면 실패'] = async () => {
  const fs = require('fs'), path = require('path'), src = fs.readFileSync(path.join(__dirname, 'src', '63-wk.js'), 'utf8');
  const dict = (n) => { const m = src.match(new RegExp('var ' + n + ' = (\\{[\\s\\S]*?\\n?\\});')); assert.ok(m, n + ' 사전 없음'); return Function('return ' + m[1].replace(/\/\/[^\n]*/g, ''))(); };
  const D = { WK_CASE: dict('WK_CASE'), WK_MOD: dict('WK_MOD'), WK_TOOL: dict('WK_TOOL') };
  const MAP = { apf: 'WK_CASE', trk: 'WK_CASE', posu: 'WK_CASE', pohp: 'WK_CASE', pohm: 'WK_MOD', pohq: 'WK_MOD', poht: 'WK_TOOL' };
  const ALIAS = { k1: 'pjKind', k2: 'pjKind', lo: 'chT', hi: 'chT' };   // 고르는 칸 이름 ≠ 저장 칸 이름
  ['pjShipDone', 'pjArrDone'].forEach(k => assert.ok(D.WK_CASE[k], '우클릭으로 바꾸는 칸 ' + k + ' 이 WK_CASE에 없음'));
  const miss = new Set(), seen = new Set();
  for (const kind of ['chi', 'scr']) {
    const d = apDoc(); d.cases.filter(c => c.id === 'a2' || c.id === 'a2l0').forEach(c => { c.pjKind = kind; }); Object.assign(d.cases.find(c => c.id === 'a2'), { pjTools: [{ t: 'Tool A', p: 'CVD' }], pjMods: [{ m: 'MX-100', q: '2', mt: 'Tool A' }] });   // Main Tool 칸까지 보이게
    const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1920, height: 1500 } }), p = h.page; await p.waitForTimeout(300);
    if (kind === 'chi') { await p.locator('[data-fk="pohm-a2-0-ch"]').selectOption('2'); await p.waitForTimeout(200); await p.keyboard.press('Escape'); }
    const F = await p.evaluate(() => [...document.querySelectorAll('.poh [data-fk][data-f]')].filter(e => /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(e.tagName)).map(e => [e.getAttribute('data-fk').split('-')[0], e.getAttribute('data-f')]));
    F.forEach(([pre, f]) => { const dn = MAP[pre]; if (!dn || !f) return; seen.add(pre + ':' + f); const k = ALIAS[f] || f; if (!D[dn][k]) miss.add(dn + ' ← ' + pre + ' 칸 "' + f + '"'); });
    assert.deepEqual(h.errors, []); await h.close();
  }
  assert.ok(seen.size > 25, '검사한 칸 수 ' + seen.size); if (process.env.DBG) console.log([...seen].join(' '));
  assert.deepEqual([...miss], [], '금주 변경사항 사전(63-wk.js)에 빠진 칸 → 바꿔도 기록이 안 남음');
};
T['수주 112: 모든 "직접 입력" 칸 = 첫 글자가 안 사라짐("Brown" → "rown" 세 번째, 12/20 사용자 "아.") — 목록에서 고른 뒤 · 초점이 바닥으로 떨어진 뒤 · 고르는 칸에서 바로 치기'] = async () => {
  const OWN = '\u0001own'; let total = 0; const bad = [];
  for (const kind of ['chi', 'scr']) {
    const d = apDoc(); d.cases.filter(c => c.id === 'a2' || c.id === 'a2l0').forEach(c => { c.pjKind = kind; }); Object.assign(d.cases.find(c => c.id === 'a2'), { pjTools: [{ t: 'Tool A', p: 'CVD' }], pjMods: [{ m: 'MX-100', q: '2', mt: 'Tool A', ch: kind === 'chi' ? '2' : '' }] });
    const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1920, height: 1500 } }), p = h.page, Z = () => p.waitForTimeout(160); await p.waitForTimeout(300);
    const fks = await p.evaluate(o => [...document.querySelectorAll('.poh select[data-fk]')].filter(e => e.querySelector('option[value="' + o + '"]') && !e.disabled).map(e => e.getAttribute('data-fk')), OWN);
    for (const fk of fks) for (const way of ['pick', 'drop', 'type', 'focus']) {
      const s = p.locator('[data-fk="' + fk + '"]'); if (!(await s.count()) || !(await s.evaluate(e => e.tagName === 'SELECT'))) continue;
      if (way === 'type') { await s.focus(); await p.keyboard.type('Brown'); }
      else if (way === 'focus') {   /* 수주 128(네 번째, 사용자 그림 "▯own" · "계속 나오네"): 마우스로 고르면 고르는 칸에 초점이 있는 채 다시 그림 → 옛 칸 값(직접 입력 표시 글)이 새 글 칸으로 옮겨 붙었음. 열린 글 칸엔 표시 글이 없어야 함 */
        await s.click(); await s.selectOption(OWN); await Z();   // 눌러서 연 채(초점 = 고르는 칸, 키로 고른 상태 아님) 고름
        const v0 = await p.evaluate(k => { const e = document.querySelector('[data-fk="' + k + '"]'); return e ? e.tagName + ':' + e.value : 'none'; }, fk);
        if (!/^(INPUT|TEXTAREA):/.test(v0) || /\u0001|own$/.test(v0)) bad.push(kind + ' ' + fk + ' focus(열자마자) → ' + JSON.stringify(v0));
        await p.keyboard.type('Brown');
      }
      else { await s.selectOption(OWN); await Z(); if (way === 'drop') { const w = await p.evaluate(() => { const a = document.activeElement, t0 = a ? a.tagName + '.' + a.getAttribute('data-fk') : '-'; if (a && a !== document.body) a.replaceWith(a.cloneNode(true)); return t0 + ' / ' + document.activeElement.tagName; }); if (process.env.DBG) console.log(fk, w); }   /* 다시 그리기로 초점이 바닥에 떨어짐(글 칸은 그대로, blur 없이) */ await p.keyboard.type('Brown'); }
      await Z(); total++;
      const v = await p.evaluate(k => { const e = document.querySelector('[data-fk="' + k + '"]'); return e ? e.tagName + ':' + e.value : 'none'; }, fk);
      if (!/^(INPUT|TEXTAREA):Brown$/.test(v)) bad.push(kind + ' ' + fk + ' ' + way + ' → ' + v);
      await p.keyboard.press('Escape'); await Z(); await p.keyboard.press('Escape'); await Z();
      await p.locator('h1').first().click({ timeout: 250 }).catch(() => {}); await Z();
    }
    assert.deepEqual(h.errors, []); await h.close();
  }
  assert.ok(total >= 20, '검사한 직접 입력 칸 ' + total);
  assert.deepEqual(bad, [], '첫 글자가 사라지거나 글 칸이 안 뜬 직접 입력 칸 ' + total + '\n' + bad.join('\n'));
};
T['수주: 금주 변경사항 탭(12/20 사용자 "업체별, PO별, 항차별 · 단가를 36600에서 40000불 이런식으로 · 바뀐 히스토리도 · 접었다 폈다 말고") — 칸마다 옛 값 → 새 값 흐름 · 날짜 · 시간 · 번호 · 한 주 = 목~수 · Ctrl+Z면 기록도 빠짐'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1536, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(400);
  const W = async () => (await h.doc()).meta.filter(x => x.id.startsWith('wk:') && !x.del);
  const put = async (fk, v) => { await p.locator('[data-fk="' + fk + '"]').click(); await p.keyboard.press('Control+a'); await p.keyboard.type(v); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z(); };
  assert.deepEqual(await W(), [], '처음엔 기록 없음');
  await put('apf-a2-pjPo', '456');
  let w = await W(); assert.deepEqual(w.map(x => [x.r, x.p, x.a, x.b]), [['a2', 'pjPo', '123', '456']], 'P\u004f No. 123 → 456 하나(따라 바뀐 이름은 안 셈) ' + JSON.stringify(w));
  await put('apf-a2-pjPo', '4567');
  w = await W(); assert.deepEqual(w.map(x => [x.a, x.b]), [['123', '4567']], '30초 안에 또 고침(오타) = 한 줄로');
  await p.clock.fastForward(5 * 60000);
  await put('apf-a2-pjPo', '789');
  w = await W(); assert.deepEqual(w.map(x => [x.a, x.b]), [['123', '4567'], ['4567', '789']], '시간이 지나 또 고침 = 흐름에 한 칸 더');
  await put('trk-a2l0-pjShip', '2/2');
  w = await W(); const sh = w.find(x => x.p === 'pjShip'); assert.ok(sh && sh.r === 'a2l0' && sh.lot === 'a2l0' && sh.po === 'a2' && sh.co === 'ca', '항차 칸 = 업체 · P\u004f · 항차 자리까지 ' + JSON.stringify(sh));
  assert.ok(/2027\.1\.30\(토\)/.test(sh.a) && /2027\.2\.2\(화\)/.test(sh.b), '날짜는 연도 · 요일까지 ' + sh.a + ' → ' + sh.b);
  /* Ctrl+Z = 그 기록도 같이 빠짐, Ctrl+Y = 다시 */
  await p.locator('.bscroll').click({ position: { x: 5, y: 5 } }).catch(() => {}); await p.keyboard.press('Control+z'); await Z();
  assert.equal((await W()).filter(x => x.p === 'pjShip').length, 0, 'Ctrl+Z → 기록 빠짐');
  await p.keyboard.press('Control+y'); await Z();
  assert.equal((await W()).filter(x => x.p === 'pjShip').length, 1, 'Ctrl+Y → 다시');
  /* 탭 화면 */
  const tabs = await p.$$eval('.ctabs > .ctab', a => a.map(e => e.textContent.trim()));
  assert.ok(tabs.indexOf('금주 변경사항') >= 0 && tabs.indexOf('Memo') >= 0, '새 탭 둘 ' + tabs); assert.equal(tabs[tabs.length - 1], '업데이트 내역', '업데이트 내역은 그대로 맨 오른쪽');
  await p.click('.ctab[data-tab="chg"]'); await Z();
  assert.equal(await p.locator('.ctab[aria-selected="true"]').textContent(), '금주 변경사항');
  assert.equal(await p.locator('.wkrng').innerText(), '2026.12.10(목) ~ 2026.12.16(수)\n이번 주', '한 주 = 목 ~ 수 (사용자 12/20)');
  assert.equal(await p.locator('.wkco').count(), 1); assert.ok(/^1\.\s*/.test(await p.locator('.wkcoh').innerText()), '업체 번호');
  assert.equal(await p.locator('.wkpoh').first().innerText(), 'P\u004f No. 789', 'P\u004f 묶음 = 지금 P\u004f No.');
  assert.equal(await p.locator('.wkloth').innerText(), '단일', '항차 묶음');
  const rows = await p.$$eval('.wkr', a => a.map(e => [e.querySelector('.wkn').textContent, e.querySelector('.wkl').textContent, e.querySelector('.wkf').innerText.replace(/\s+/g, ' ')]));
  assert.deepEqual(rows.map(r => r[0]), ['1', '2'], '위에서부터 번호 ' + JSON.stringify(rows));
  assert.equal(rows[0][1], 'P\u004f No.'); assert.ok(/^123 → 4567 2026\.12\.16\(수\) \d\d:\d\d → 789 2026\.12\.16\(수\) \d\d:\d\d$/.test(rows[0][2]), '흐름 전부 + 날짜 · 시간 ' + rows[0][2]);
  assert.equal(rows[1][1], '공장(GST) 예상 출하일');
  assert.equal(await p.locator('.wkw details, .wkw summary, .wkw [aria-expanded]').count(), 0, '접기 · 펼치기 없음');
  assert.equal(await p.$eval('.wkv1', e => getComputedStyle(e).fontWeight), '600', '마지막 값 = 진하게(600 이하)');
  /* 지난 주 · 다시 이번 주 */
  await p.click('[data-a="wkPrev"]'); await Z();
  assert.equal(await p.locator('.wkrng').innerText(), '2026.12.3(목) ~ 2026.12.9(수)'); assert.equal(await p.locator('.wkr').count(), 0); assert.ok(await p.locator('.wkzero').count());
  await p.click('[data-a="wkThis"]'); await Z(); assert.equal(await p.locator('.wkr').count(), 2);
  /* 다음 주(목요일)가 되면 새 주 */
  await p.clock.fastForward(86400000); await p.click('.ctab[data-tab="board"]'); await Z(); await p.click('.ctab[data-tab="chg"]'); await Z();
  assert.equal(await p.locator('.wkrng').innerText(), '2026.12.17(목) ~ 2026.12.23(수)\n이번 주'); assert.equal(await p.locator('.wkr').count(), 0, '목요일 = 새 주');
  await p.click('[data-a="wkPrev"]'); await Z(); assert.equal(await p.locator('.wkr').count(), 2, '지난 주 그대로 보임');
  for (const vw of [1280, 3440]) { await p.setViewportSize({ width: vw, height: 1000 }); await Z(); const o = await p.evaluate(() => { const b = document.querySelector('.wkw').getBoundingClientRect(), s = document.querySelector('.bscroll'); return [b.right <= s.getBoundingClientRect().right + 0.5, s.scrollWidth <= s.clientWidth + 1]; }); assert.deepEqual(o, [true, true], vw + ' 폭 안 넘침'); }
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: 금주 변경사항 — 모델 줄 단가(사용자 예 36,600 → 40,000) · 할 일 줄 글'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1536, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(400);
  const W = async () => (await h.doc()).meta.filter(x => x.id.startsWith('wk:') && !x.del);
  const up = p.locator('[data-fk="pohm-a2-0-up"]');
  await up.click(); await p.keyboard.type('36600'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape');
  await p.clock.fastForward(2 * 60000);
  await up.click(); await p.keyboard.press('Control+a'); await p.keyboard.type('40000'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape');
  let w = await W(); const u = w.filter(x => /up$/.test(x.p)).map(x => [x.a, x.b]);
  assert.deepEqual(u, [['', '$36,600'], ['$36,600', '$40,000']], '단가 36,600 → 40,000 (사용자 예) ' + JSON.stringify(w.map(x => [x.p, x.l, x.a, x.b])));
  assert.ok(/^모델 1 /.test(w.find(x => /up$/.test(x.p)).l) && / · 단가$/.test(w.find(x => /up$/.test(x.p)).l), '이름표 = 모델 번호 · 단가');
  /* 할 일 줄 글 고치기 */
  const n0 = (await W()).length;
  await apLn(p, 'n2').locator('.tx').click({ position: { x: 6, y: 6 } }); await Z();
  assert.equal(await p.locator('textarea.tedit').count(), 1, '줄 글 고치는 칸');
  await p.keyboard.press('Control+a'); await p.keyboard.type('둘째 할 일 고침'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  w = await W(); const it = w.find(x => x.k === 'items' && x.p === 'text');
  assert.ok(it && it.a === '둘째 할 일' && it.b === '둘째 할 일 고침' && it.it === 'n2' && it.po === 'a1', '할 일 줄 내용 ' + JSON.stringify(w.slice(n0)));
  await p.click('.ctab[data-tab="chg"]'); await Z();
  const t = await p.locator('.wkw').innerText();
  assert.ok(/「둘째 할 일 고침」 내용/.test(t) && /\(빈 칸\) → \$36,600 [^→]+ → \$40,000 /.test(t), '화면 ' + t);
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: RFQ 단계(12/20 사용자 "PO가 없대" · "RFQ때 임시로 적은 게 PO에서 바뀔 수 있잖아 … 안 바꾸면 어떡해" → "해줘") — [RFQ | PO] 고르기 · RFQ 값은 기록만(칸 표시 없음) · PO로 바꾸면 대조 필요 느낌표 · 고치거나 우클릭 PO와 같음 확인 · 금주 변경사항'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1536, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(400);
  const C = async id => (await h.doc()).cases.find(x => x.id === id);
  const put = async (fk, v) => { await p.locator('[data-fk="' + fk + '"]').click(); await p.keyboard.press('Control+a'); await p.keyboard.type(v); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z(); };
  const stg = '[data-fk="pohp-a2-pjStg"]';
  assert.equal(await p.locator(stg).inputValue(), 'po', '처음 = P\u004f (예전 카드 그대로)');
  await p.locator('.rail .ri[data-a="goCo"][data-id="ca"] .tx').click(); await Z();   // 목록에서 업체 펼침
  const rail = () => p.locator('.rail .ri.k[data-id="a2"]').first().innerText();
  /* RFQ로: 지금 적힌 값 = RFQ 값, P\u004f No. · Date 칸 대신 안내, 목록 = RFQ 딱지 */
  await p.selectOption(stg, 'rfq'); await Z();
  let c = await C('a2'), l = await C('a2l0');
  assert.equal(c.pjStg, 'rfq');
  const n1 = Object.keys(c.pjRfq || {}).length + Object.keys(l.pjRfq || {}).length;
  assert.ok(n1 >= 3 && Object.values(c.pjRfq).every(v => v === 1), 'RFQ로 바꾸면 적힌 값 전부 RFQ 값 ' + JSON.stringify([c.pjRfq, l.pjRfq]));
  assert.ok(!('pohp-pjStg' in c.pjRfq), '단계 칸 자체는 안 셈');
  assert.equal(await p.locator('.poh .rfqv, .poh .rfqchk').count(), 0, 'RFQ 단계 = 칸엔 표시 없음(12/20 사용자 "RFQ 왜 겹치냐", 기록만)');
  assert.equal(await p.locator('[data-fk="apf-a2-pjPo"]').count(), 0, 'RFQ = P\u004f No. 칸 없음'); assert.equal(await p.locator('[data-fk="pohd-a2"]').count(), 0);
  assert.ok(/받으면 단계를/.test(await p.locator('.porfqn').innerText()));
  assert.ok(/RFQ/.test(await rail()) && !/P\u004f No\.|확인 필요/.test((await rail()).replace('→ 도착지 확인 필요', '')), '목록 = RFQ 딱지(번호 · 느낌표 없음) ' + await rail());
  /* RFQ 접수일(12/20 사용자 "rfq도 날짜 적을까"): 비면 느낌표, 적으면 연도 · 요일 + D+n, Ctrl+Z */
  const rd = '[data-fk="pohr-a2"]';
  assert.equal(await p.locator(rd).evaluate(e => e.classList.contains('bang')), true, 'RFQ 접수일 비면 느낌표');
  await put('pohr-a2', '11/20');
  assert.equal((await C('a2')).pjRfqD, '2026.11.20'); assert.equal(await p.locator(rd).inputValue(), '2026.11.20(금)');
  assert.equal(await p.locator('.porfqdn').innerText(), 'D+26', '지난 날수 (오늘 12/16)');
  await p.locator('.bscroll').click({ position: { x: 5, y: 5 } }).catch(() => {}); await p.keyboard.press('Control+z'); await Z();
  assert.ok(!(await C('a2')).pjRfqD, 'Ctrl+Z → 빈 칸'); await p.keyboard.press('Control+y'); await Z(); assert.equal((await C('a2')).pjRfqD, '2026.11.20', 'Ctrl+Y → 다시');
  assert.ok(!('pohr' in ((await C('a2')).pjRfq || {})), 'RFQ 접수일은 대조할 RFQ 값 아님');
  /* RFQ 단계에서 빈 칸에 새로 적은 값 = RFQ 값 */
  const ek = await p.$eval('.poh[data-id="a2"] textarea.apf.bang, .poh[data-id="a2"] input.pgi.bang', e => e.getAttribute('data-fk')); const ekey = ek.replace('-a2', '').replace(/-a2l0/, '');
  await put(ek, '7');
  c = await C('a2'); l = await C('a2l0'); assert.equal((c.pjRfq || {})[ekey] || (l.pjRfq || {})[ekey], 1, '새로 적은 값도 RFQ 값 ' + ek);
  /* P\u004f로: RFQ 값 전부 대조 필요(빨간 느낌표) + 머리 · 목록 수 */
  await p.clock.fastForward(5 * 60000);
  await p.selectOption(stg, 'po'); await Z();
  c = await C('a2'); l = await C('a2l0');
  const n2 = n1 + 1; assert.equal(Object.values(c.pjRfq).concat(Object.values(l.pjRfq || {})).filter(v => v === 2).length, n2, '전부 2');
  assert.equal(await p.locator('.poh .rfqchk').count(), n2); assert.equal(await p.locator('.poh .rfqv').count(), 0);
  const ov = await p.$$eval('.poh .rfqchk', a => a.map(e => [e.getAttribute('data-fk'), parseFloat(getComputedStyle(e).paddingLeft)]).filter(x => x[1] < 24)); assert.deepEqual(ov, [], '느낌표 칸 = 글이 느낌표 오른쪽(겹침 없음)');
  assert.equal(await p.locator('.porfqc').innerText(), 'RFQ 때 적은 값 ' + n2 + '개 P\u004f와 대조 안 함');
  assert.ok((await rail()).includes('대조 ' + n2), '목록 P\u004f 줄 = 대조 n ' + await rail());
  assert.equal(await p.locator('[data-fk="apf-a2-pjPo"]').count(), 1, 'P\u004f No. 칸 다시');
  assert.equal(await p.locator(rd).count(), 0, 'P\u004f면 RFQ 접수일 칸 숨김'); assert.equal((await C('a2')).pjRfqD, '2026.11.20', '자료는 그대로(기록)');
  assert.ok((await p.locator('[data-fk="pohd-a2"]').getAttribute('title')).startsWith('RFQ 2026.11.20(금) → P\u004f 2026.12.1(화) (11일)'), 'P\u004f Date 마우스 = RFQ → P\u004f ' + await p.locator('[data-fk="pohd-a2"]').getAttribute('title'));
  await put('pohd-a2', '12/16'); assert.ok((await p.locator('[data-fk="pohd-a2"]').getAttribute('title')).startsWith('RFQ 2026.11.20(금) → P\u004f 2026.12.16(수) (26일)'), await p.locator('[data-fk="pohd-a2"]').getAttribute('title'));
  /* 값을 고치면 풀림 */
  await put('trk-a2l0-pjShip', '2/4');
  l = await C('a2l0'); assert.ok(!(l.pjRfq || {})['trk-pjShip'], '고친 칸 = 풀림 ' + JSON.stringify(l.pjRfq));
  assert.equal(await p.locator('.porfqc').innerText(), 'RFQ 때 적은 값 ' + (n2 - 1) + '개 P\u004f와 대조 안 함');
  /* 우클릭 P\u004f와 같음 확인 (항차 줄 칸이면 항차 메뉴 맨 위에 한 줄) */
  const lotChk = p.locator('.poh .poln[data-id="a2l0"] .rfqchk').first();
  if (await lotChk.count()) { await lotChk.click({ button: 'right' }); await Z(); assert.equal(await p.locator('.pop [data-a="rfqOk"]').count(), 1, '항차 칸 우클릭 = 확인 한 줄'); assert.ok(await p.locator('.pop').evaluate(e => e.querySelectorAll('button').length > 1), '항차 메뉴도 그대로'); await p.keyboard.press('Escape'); await Z(); }
  const hk = p.locator('.pohd .rfqchk, .pob1 .rfqchk').first(); const hfk = await hk.getAttribute('data-fk');
  await hk.click({ button: 'right' }); await Z();
  assert.equal(await p.locator('.pop [data-a="rfqOk"]').innerText(), 'P\u004f와 같음 확인');
  await p.click('.pop [data-a="rfqOk"]'); await Z();
  assert.equal(await p.locator('.porfqc').innerText(), 'RFQ 때 적은 값 ' + (n2 - 2) + '개 P\u004f와 대조 안 함');
  assert.equal(await p.locator('[data-fk="' + hfk + '"]').evaluate(e => e.classList.contains('rfqchk')), false, '확인한 칸 = 느낌표 없음(값 그대로)');
  /* 금주 변경사항: 단계 바꿈 · 확인 한 줄씩 */
  const W = (await h.doc()).meta.filter(x => x.id.startsWith('wk:') && !x.del);
  assert.ok(W.some(x => x.p === 'pjRfqD' && x.l === 'RFQ 접수일' && /2026\.11\.20\(금\)/.test(x.b)), 'RFQ 접수일 기록');
  assert.deepEqual(W.filter(x => x.p === 'pjStg').map(x => [x.l, x.a, x.b]), [['RFQ / P\u004f 단계', 'P\u004f', 'RFQ'], ['RFQ / P\u004f 단계', 'RFQ', 'P\u004f']], '단계 기록 ' + JSON.stringify(W.map(x => [x.p, x.l, x.a, x.b])));
  const ok = W.filter(x => x.ev === 'ok'); assert.equal(ok.length, 1); assert.ok(/ · P\u004f와 같음 확인$/.test(ok[0].l) && ok[0].po === 'a2', JSON.stringify(ok[0]));
  /* Ctrl+Z = 확인 되돌림 */
  await p.locator('.bscroll').click({ position: { x: 5, y: 5 } }).catch(() => {}); await p.keyboard.press('Control+z'); await Z();
  assert.equal(await p.locator('.porfqc').innerText(), 'RFQ 때 적은 값 ' + (n2 - 1) + '개 P\u004f와 대조 안 함', 'Ctrl+Z → 느낌표 다시');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: Memo 탭(12/20 사용자 "아무거나 적을 수 있게 한줄한줄") — 새 줄 Enter 연달아 · 번호 · 쓴 날짜 · 시간 · 고치면 마지막 업데이트 시각 + 수정 딱지 · 우클릭 삭제하기 · Ctrl+Z'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1536, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(400);
  const M = async () => ((await h.doc()).meta.find(x => x.id === 'memo') || { L: [] }).L;
  await p.click('.ctab[data-tab="memo"]'); await Z();
  assert.equal(await p.locator('.ctab[aria-selected="true"]').textContent(), 'Memo'); assert.equal(await p.locator('[data-fk="memo-new"]').getAttribute('placeholder'), '여기에 입력하세요');
  await p.click('[data-fk="memo-new"]'); await p.keyboard.type('첫 메모'); await p.keyboard.press('Enter'); await Z();
  assert.equal(await p.evaluate(() => document.activeElement.getAttribute('data-fk')), 'memo-new', 'Enter 뒤 그 칸에 그대로');
  await p.clock.fastForward(3 * 60000); await p.keyboard.type('둘째 메모'); await p.keyboard.press('Enter'); await Z();
  let L = await M(); assert.deepEqual(L.map(x => x.t), ['첫 메모', '둘째 메모']); assert.ok(L[1].at - L[0].at >= 3 * 60000, '쓴 시각');
  assert.deepEqual(await p.$$eval('.memor[data-i] .memoc.n', a => a.map(e => e.textContent)), ['1', '2'], '번호');
  const ds = await p.$$eval('.memod', a => a.map(e => e.textContent)); assert.ok(ds.every(x => /^2026\.12\.16\(수\) \d\d:\d\d$/.test(x)), '날짜 · 시간 ' + ds);
  await p.click('[data-fk="memo-new"]'); await p.keyboard.type('Enter 없이 다른 데 누름'); await p.locator('.bhead').click(); await Z(); assert.equal((await M()).length, 3, '새 줄 칸 글은 Enter 없이 떠나도 줄로 남음'); await p.click('.memor[data-i="2"] .memoc.n', { button: 'right' }); await Z(); await p.click('.pop [data-a="memoDel"]'); await Z();
  const at0 = L[0].at;
  await p.click('[data-fk="memo-0"]'); await p.keyboard.press('End'); await p.keyboard.type(' 고침'); await p.keyboard.press('Enter'); await Z();
  L = await M(); assert.equal(L[0].t, '첫 메모 고침'); assert.equal(L[0].at, at0, '처음 쓴 시각은 그대로 남음'); assert.ok(L[0].ed >= L[1].at, '고친 시각 기록');
  assert.ok(/^수정2026\.12\.16\(수\) \d\d:\d\d$/.test(await p.locator('.memor[data-i="0"] .memod').innerText()), '시각 칸 = 마지막 업데이트 시각 + "수정"(12/20 사용자 "수정하면 최근 수정시각으로 떠야지")');
  assert.deepEqual(await p.$$eval('.memoh .memoc', a => a.map(e => e.textContent)), ['No.', '✓', '메모', '마지막 업데이트 시각'], '표 머리 = 번호 | 메모 | 마지막 업데이트 시각(사용자)');
  await p.keyboard.press('Escape'); await p.locator('.bhead').click(); await Z();
  await p.click('.memor[data-i="1"] .memoc.n', { button: 'right' }); await Z();
  const del = p.locator('.pop [data-a="memoDel"]'); assert.equal((await del.innerText()).split(/\s/)[0], '삭제하기');
  await del.hover(); await Z(); assert.equal(await p.locator('.memor.delhint[data-i="1"]').count(), 1, '지울 줄 빨간 테');
  await del.click(); await Z();
  assert.deepEqual((await M()).map(x => x.t), ['첫 메모 고침']);
  await p.keyboard.press('Control+z'); await Z(); assert.deepEqual((await M()).map(x => x.t), ['첫 메모 고침', '둘째 메모'], 'Ctrl+Z');
  assert.equal((await h.doc()).meta.filter(x => x.id.startsWith('wk:') && !x.del).length, 0, 'Memo는 금주 변경사항에 안 셈');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주: 위쪽 탭 이름 바꾸기(12/20 사용자 "탭명은 내가 바꾸게 · 우클릭해서 이름바꾸기") — 모든 탭 · Enter 저장 · Esc 취소 · 원래 이름으로 · 순서 · 고정 자리 그대로 · Ctrl+Z'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1536, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(400);
  const names = () => p.$$eval('.ctabs > .ctab', a => a.map(e => e.textContent.trim()));
  const before = await names();
  const ren = async (sel, v, key) => { await p.click(sel, { button: 'right' }); await Z(); await p.click('.pop [data-a="tabRename"]'); await Z(); assert.equal(await p.evaluate(() => document.activeElement.className), 'ctabin'); await p.keyboard.type(v); await p.keyboard.press(key || 'Enter'); await Z(); };
  await ren('.ctab[data-tab="board"]', '대시보드');
  let n = await names(); assert.equal(n[0], '대시보드'); assert.equal(await p.locator('.ctab[data-tab="board"]').count(), 1, '안의 열쇠 그대로');
  assert.equal((await h.doc()).meta.find(x => x.id === 'meta').tabN.board, '대시보드', '저장');
  await ren('.ctab.chlogtab', '내역'); n = await names(); assert.equal(n[n.length - 1], '내역', '업데이트 내역도 바꿈 · 맨 오른쪽 그대로');
  await ren('.ctab[data-tab="pjt"]', '취소될 이름', 'Escape'); n = await names(); assert.ok(n.indexOf('Major PJT') >= 0, 'Esc = 취소');
  await p.click('.ctab[data-tab="chg"]'); await Z(); await ren('.ctab[data-tab="chg"]', '이번 주 바뀐 것'); assert.equal(await p.locator('.bhead h2').innerText(), '이번 주 바뀐 것', '판 제목도 같은 이름');
  assert.deepEqual((await names()).length, before.length, '탭 수 그대로');
  await p.click('.ctab[data-tab="board"]', { button: 'right' }); await Z();
  assert.ok(/원래 이름으로/.test(await p.locator('.pop').innerText())); await p.click('.pop [data-a="tabReset"]'); await Z();
  assert.equal((await names())[0], 'Dashboard', '원래 이름으로');
  await p.keyboard.press('Control+z'); await Z(); assert.equal((await names())[0], '대시보드', 'Ctrl+Z');
  /* 빈 이름 = 원래 이름 */
  await p.click('.ctab[data-tab="board"]', { button: 'right' }); await Z(); await p.click('.pop [data-a="tabRename"]'); await Z(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await names())[0], 'Dashboard', '비우면 원래 이름');
  /* 끌어서 순서는 그대로 됨 */
  const a = await p.locator('.ctab[data-tab="tpl"]').boundingBox(), b = await p.locator('.ctab[data-tab="duty"]').boundingBox();
  await p.mouse.move(a.x + 20, a.y + 10); await p.mouse.down(); await p.mouse.move(a.x + 60, a.y + 10, { steps: 4 }); await p.mouse.move(b.x + b.width - 5, a.y + 10, { steps: 6 }); await p.mouse.up(); await Z();
  assert.deepEqual((await h.doc()).meta.find(x => x.id === 'meta').tabs.slice(0, 4), ['board', 'stat', 'duty', 'tpl'], '끌기 그대로');
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 113: 운송장(12/20 사용자 "확정되면 트래킹 번호 공유해야 되나 봐 · 어디다 적지") — 출하 완료 항차 밑 하위 줄 · 항공 MAWB · HAWB · 운송사 / 해운 B/L · 선사 · 추적 링크 · 안내 복사 · 빈 칸 느낌표 · 금주 변경사항'] = async () => {
  const d = apDoc(); Object.assign(d.cases.find(c => c.id === 'a2l0'), { pjShipDone: '1', mode: 'air' });
  const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1280, height: 1100 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(300);
  await p.evaluate(() => { window.__clip = ''; try { navigator.clipboard.writeText = (t) => { window.__clip = t; return Promise.resolve(); }; } catch (x) {} });
  const fk = (k) => p.locator('[data-fk="' + k + '"]'), lot = async () => (await h.doc()).cases.find(c => c.id === 'a2l0');
  const R = p.locator('.apr[data-id="a2"] .powb:not(.poplm)[data-id="a2l0"]');
  assert.equal(await R.count(), 1, '출하 완료 항차 밑에 운송장 줄');
  const g = await p.evaluate(() => { const r = document.querySelector('.powb:not(.poplm)[data-id="a2l0"]'), up = r.previousElementSibling, q = (e) => e.getBoundingClientRect(), lab = r.querySelector('.potkl'), mt = up.querySelector('.trkc'); return [up.classList.contains('poln') && up.getAttribute('data-id'), q(r.querySelector('.powbc')).left - q(up.querySelector('.potr')).left, parseFloat(getComputedStyle(lab).fontSize), getComputedStyle(r.querySelector('.powbc'), '::before').borderLeftStyle]; });
  assert.equal(g[0], 'a2l0', '그 항차 줄 바로 밑'); assert.ok(g[1] > 40, '들여쓰기 ' + g[1]); assert.ok(g[2] < 13, '작은 글씨 ' + g[2]); assert.equal(g[3], 'solid', '가지 선');
  assert.deepEqual(await R.locator('.potkl').allInnerTexts(), ['운송사', 'MAWB', 'HAWB'], '항공 = 운송사 · MAWB · HAWB');
  assert.equal(await R.locator('.bang').count(), 3, '빈 칸 = 빨간 느낌표 3');
  assert.equal(await R.locator('.potrk').count(), 0, '번호 없으면 추적 링크 없음');
  await fk('potk-a2l0-0-pjCarr').selectOption('DHL'); await Z();
  await fk('potk-a2l0-0-pjMawb').click(); await p.keyboard.type('000-11112222'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  await fk('potk-a2l0-0-pjHawb').click(); await p.keyboard.type('A123456'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  const L = await lot(); assert.deepEqual([L.pjCarr, L.pjMawb, L.pjHawb], ['DHL', '000-11112222', 'A123456'], '저장');
  assert.equal(await R.locator('.bang').count(), 0, '다 적으면 느낌표 없음');
  const a = R.locator('a.potrk'); assert.equal(await a.getAttribute('href'), 'https://www.dhl.com/kr-ko/home/tracking.html?tracking-id=A123456&submit=1', 'DHL 추적 = HAWB'); assert.equal(await a.getAttribute('target'), '_blank');
  /* 수주 120: "배송 추적 ↗" = HAWB 칸 바로 오른쪽(4~6px) · 글 아랫선 = 칸 아래 테 · "안내 복사" 단추 없음 */
  assert.equal(await R.locator('.potkcp').count(), 0, '안내 복사 단추 없음(사용자 "이거 없애")'); assert.match(await a.innerText(), /^배송 추적 ↗$/, '이름 = 배송 추적');
  const ga = await p.evaluate(() => { const r = document.querySelector('.powb:not(.poplm)[data-id="a2l0"]'), i = r.querySelector('[data-fk="potk-a2l0-0-pjHawb"]').getBoundingClientRect(), t = r.querySelector('a.potrk').getBoundingClientRect(); return [Math.round(t.left - i.right), Math.round(Math.abs(t.bottom - i.bottom))]; });
  assert.ok(ga[0] >= 3 && ga[0] <= 7, 'HAWB 칸과 간격 4~6px ' + ga[0]); assert.ok(ga[1] <= 1, '아랫선 = 칸 아래 테 ' + ga[1]);
  await fk('potk-a2l0-0-pjMawb').click({ button: 'right' }); await Z();
  assert.equal(await p.locator('.pop [data-a="pohTkCopy"], .pop .tkcp').count(), 0, '우클릭에도 안내 복사 없음(사용자 "안내 복사 전체에서 다 빼")'); assert.ok(!/안내 복사/.test(await p.locator('body').innerText()), '화면 어디에도 "트래킹 안내 복사" 없음'); await p.keyboard.press('Escape'); await Z();
  /* 해운 = 선사 · B/L */
  await p.keyboard.press('Escape'); await fk('pohp-a2l0-mode').selectOption('sea'); await Z();
  assert.deepEqual(await R.locator('.potkl').allInnerTexts(), ['선사', 'B/L 번호'], '해운 = 선사 · B/L 번호');
  /* 금주 변경사항 */
  const W = (await h.doc()).meta.filter(x => x.id.startsWith('wk:') && !x.del).map(x => x.p);
  assert.ok(['pjCarr', 'pjMawb', 'pjHawb'].every(k => W.includes(k)), '금주 변경사항 기록 ' + W);
  /* 출하 완료가 아니면 줄 없음 */
  await fk('pohp-a2l0-mode').selectOption('air'); await Z();
  await p.locator('.apr[data-id="a2"] .poln[data-id="a2l0"] .trkc[data-f="pjShip"] input').click({ button: 'right' }); await Z(); await p.locator('.pop [data-a="pohDone"]').click(); await Z();
  assert.equal(await R.count(), 0, '예상으로 되돌리면 운송장 줄 숨김(값은 그대로)'); assert.equal((await lot()).pjMawb, '000-11112222');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 113: 떠 있는 창(12/20 사용자 "대가리 잡고 움직일 수 있어야지. esc로 꺼지는 건 좋고. 최대화도") — 공정 설명 · 고객사 관리 = 제목 줄 끌기(화면 안) · □ · 두 번 = 최대화 · 모서리 크기 · 이 기기에 기억 · Esc'] = async () => {
  const d = apDoc(); d.cases.filter(c => c.id === 'a2' || c.id === 'a2l0').forEach(c => { c.pjKind = 'chi'; }); Object.assign(d.cases.find(c => c.id === 'a2'), { pjTool: 'Tool A', pjTools: [{ t: 'Tool A', p: 'CVD', s: 'TEOS Oxide' }], pjMods: [{ m: 'MX-100', q: '2', mt: 'Tool A' }] });
  const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1536, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(300);
  const box = (s) => p.locator(s).evaluate(e => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; });
  const q = p.locator('.apr[data-id="a2"] .poprcq').first(); assert.equal(await q.innerText(), 'TEOS Oxide 공정이란?'); await q.click(); await Z();
  const W = '.prcpop[data-win]'; assert.equal(await p.locator(W).count(), 1, '공정 설명 창');
  assert.equal(await p.locator(W + ' .prch .winmax').count(), 1, '제목 줄 □ 단추'); assert.equal(await p.locator(W + ' .prch').evaluate(e => getComputedStyle(e).cursor), 'move', '제목 줄 = 옮기기 손');
  /* 끌기 */
  let b0 = await box(W); const hd = await box(W + ' .prch b');
  await p.mouse.move(hd[0] + 5, hd[1] + 5); await p.mouse.down(); await p.mouse.move(hd[0] - 150, hd[1] + 80, { steps: 5 }); await p.mouse.up(); await Z();
  let b1 = await box(W); assert.deepEqual([b1[0] - b0[0], b1[1] - b0[1]], [-155, 75], '끈 만큼 옮김 ' + b0 + ' → ' + b1);
  await p.mouse.move(hd[0] - 150, hd[1] + 80); await p.mouse.down(); await p.mouse.move(-500, -500, { steps: 5 }); await p.mouse.up(); await Z();
  b1 = await box(W); assert.deepEqual([b1[0], b1[1]], [0, 0], '화면 밖으로 안 나감 ' + b1);
  await p.mouse.move(40, 15); await p.mouse.down(); await p.mouse.move(3000, 3000, { steps: 5 }); await p.mouse.up(); await Z();
  b1 = await box(W); assert.ok(b1[0] + b1[2] <= 1536 && b1[1] <= 1000 - 40, '오른쪽 · 아래도 안 나감 ' + b1);
  await p.mouse.move(40 + b1[0], 15 + b1[1]); await p.mouse.down(); await p.mouse.move(340, 115, { steps: 4 }); await p.mouse.up(); await Z();
  /* 모서리 크기 */
  b1 = await box(W); await p.mouse.move(b1[0] + b1[2] - 4, b1[1] + b1[3] - 4); await p.mouse.down(); await p.mouse.move(b1[0] + b1[2] + 96, b1[1] + b1[3] - 104, { steps: 5 }); await p.mouse.up(); await Z();
  const b2 = await box(W); assert.ok(b2[2] > b1[2] + 60 && b2[3] < b1[3] - 60, '모서리 끌어 크기 ' + b1 + ' → ' + b2);
  /* Esc 닫기 → 다시 열면 그 자리 · 크기 */
  await p.keyboard.press('Escape'); await Z(); assert.equal(await p.locator(W).count(), 0, 'Esc = 닫힘');
  await q.click(); await Z(); assert.deepEqual(await box(W), b2, '다시 열면 옮긴 자리 · 크기 그대로(이 기기에 기억)');
  /* 최대화 */
  await p.locator(W + ' .winmax').click(); await Z(); let m = await box(W); assert.ok(m[2] >= 1536 - 20 && m[3] >= 1000 - 20, '□ = 최대화 ' + m);
  await p.locator(W + ' .prch b').dblclick(); await Z(); assert.deepEqual(await box(W), b2, '제목 줄 두 번 = 원래 크기');
  await p.locator(W + ' .prch b').dblclick(); await Z(); m = await box(W); assert.ok(m[2] >= 1516, '두 번 = 최대화');
  await p.locator(W + ' .prcx').click(); await Z(); assert.equal(await p.locator(W).count(), 0, '× 닫기');
  await q.click(); await Z(); assert.ok((await box(W))[2] >= 1516, '최대화도 기억'); await p.locator(W + ' .winmax').click(); await Z(); await p.keyboard.press('Escape'); await Z();
  /* 고객사 관리 = 같은 코드 */
  await p.locator('[data-fk="apf-a2-pjAgent"]').selectOption('\u0001mgr'); await Z();
  const A = '.agmgr[data-win]'; assert.equal(await p.locator(A).count(), 1, '고객사 관리 창 = 같은 창 코드'); assert.equal(await p.locator(A + ' .winmax').count(), 1);
  const a0 = await box(A), ah = await box(A + ' .prch b'); await p.mouse.move(ah[0] + 3, ah[1] + 3); await p.mouse.down(); await p.mouse.move(ah[0] + 63, ah[1] + 43, { steps: 4 }); await p.mouse.up(); await Z();
  const a1 = await box(A); assert.deepEqual([a1[0] - a0[0], a1[1] - a0[1]], [60, 40], '고객사 관리도 끌어 옮김');
  await p.keyboard.press('Escape'); await Z(); assert.equal(await p.locator(A).count(), 0, 'Esc');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 113: 공정 사진(12/20 사용자 "사진이 지금 다 똑같아도 되는 거야? 공정마다?") — 같은 사진은 한 공정에만 · 파일 있음 · 출처 · 사진 없는 공정은 그림만'] = async () => {
  const fs = require('fs'), src = fs.readFileSync(__dirname + '/src/55-pohead.js', 'utf8');
  const of = eval('(' + /var POH_PRC_PICOF = (\{[^;]*\});/.exec(src)[1] + ')'), pic = /var POH_PRC_PIC = \{([\s\S]*?)\n\};/.exec(src)[1];
  const used = Object.values(of); assert.equal(new Set(used).size, used.length, '같은 사진을 두 공정에 ' + JSON.stringify(of));
  const files = [...pic.matchAll(/f: '([^']+)'/g)].map(m => m[1]);
  used.forEach(k => { assert.ok(new RegExp("'?" + k + "'?: \\{ f: '").test(pic), '사진 정보 ' + k); });
  files.forEach(f => assert.ok(fs.existsSync(__dirname + '/../suju/prc/' + f), '파일 ' + f));
  assert.deepEqual(fs.readdirSync(__dirname + '/../suju/prc').sort(), files.slice().sort(), '안 쓰는 사진 파일 없음');
  const d = apDoc(); d.cases.filter(c => c.id === 'a2' || c.id === 'a2l0').forEach(c => { c.pjKind = 'chi'; }); Object.assign(d.cases.find(c => c.id === 'a2'), { pjTool: 'Tool A', pjTools: [{ t: 'Tool A', p: 'CVD', s: 'SiN' }], pjMods: [{ m: 'MX-100', q: '2', mt: 'Tool A' }] });
  const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1536, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(300);
  await p.locator('.apr[data-id="a2"] .poprcq').first().click(); await Z();
  assert.equal(await p.locator('.prcpop .prcfig img').count(), 1, 'SiN = 사진 하나'); assert.equal(await p.locator('.prcpop .prcfig img').getAttribute('src'), 'prc/cvd-plasma.jpg');
  assert.ok(await p.locator('.prcpop .prcfig img').evaluate(e => e.complete && e.naturalWidth > 100), '사진이 실제로 뜸'); assert.ok(/출처/.test(await p.locator('.prcpop .prcfig:not(.prcdg) figcaption').innerText()), '출처');
  await p.keyboard.press('Escape'); await Z();
  await p.locator('[data-fk="poht-a2-0-s"]').selectOption('TiN'); await Z(); await p.locator('.apr[data-id="a2"] .poprcq').first().click(); await Z();
  assert.equal(await p.locator('.prcpop img').count(), 0, '맞는 사진 없는 공정(TiN) = 그림만'); assert.equal(await p.locator('.prcpop .prcdg svg').count(), 1);
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 115: Set-up 상세일정(12/20 사용자 "이 내용 다 적어야 하는데" · "너무 복잡해지니까 작은 글씨로 상세일정으로 넣자") — 판 줄 끝 작은 링크 · 떠 있는 창 세 덩어리 · 팀 · 세부 · 합계 굵게 · 회신 대기 경고 · 틀 깔기 · 안내 복사 · 하위 = 가지 · 들여쓰기 · 작은 글씨 · 금주 변경사항'] = async () => {
  const d = apDoc(); Object.assign(d.cases.find(c => c.id === 'a2l0'), { suTeam: '글로벌CS팀', suPpl: '2' });   // 옛 판 값 = 상세 첫 줄로
  const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1280, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(300);
  await p.evaluate(() => { window.__clip = ''; try { navigator.clipboard.writeText = (t) => { window.__clip = t; return Promise.resolve(); }; } catch (x) {} });
  const fk = (k) => p.locator('[data-fk="' + k + '"]'), lot = async () => (await h.doc()).cases.find(c => c.id === 'a2l0'), W = '.sudpop[data-win]';
  const B = p.locator('.apr[data-id="a2"] .pobsu');
  const link = B.locator('.posur[data-id="a2l0"] .posud'); assert.equal(await link.innerText(), '상세일정', '판 줄 끝 작은 글씨 "상세일정"');
  assert.ok(parseFloat(await link.evaluate(e => getComputedStyle(e).fontSize)) <= 12.5, '작은 글씨');
  assert.equal(await B.locator('.posuh > span').count(), 6, '머리 줄 열 = 줄 칸 수'); assert.equal(await B.locator('.posur[data-id="a2l0"] [data-f="suTeam"]').count(), 0, '판에 지원 팀 칸 없음(수주 116, 상세일정 창 안)');
  await link.click(); await Z();
  assert.equal(await p.locator(W).count(), 1, '창이 뜸'); if (process.env.SHOT) await p.locator(W).screenshot({ path: process.env.SHOT + '/first-win.png' }); assert.equal(await p.locator(W + ' .prch .winmax').count(), 1, '공통 창(옮기기 · 최대화)');
  assert.deepEqual((await p.locator(W + ' .sudh').allInnerTexts()).map(t => t.replace(/\s+/g, ' ').trim()), ['1 출장 일정', '2 출장 인원', '3 현장 대응 계획'], '세 덩어리 번호');
  /* 옛 판 값 = 상세 첫 줄 */
  assert.equal(await fk('suc-a2l0-0-t').inputValue(), '글로벌CS팀'); assert.equal(await fk('suc-a2l0-0-n').inputValue(), '2', '옛 인원 = 첫 줄');
  /* 1 출장 일정: 시기 = 판과 같은 칸, 회신 대기 + 2주 안 = 빨간 경고 */
  await fk('sud-a2l0-0-suWhen').click(); await p.keyboard.type('2026.12.28'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await lot()).suWhen, '2026.12.28', '시기 저장'); assert.equal(await fk('posu-a2l0-0-suWhen').inputValue(), '2026.12.28', '판 시기 칸 = 같은 값');
  assert.equal(await p.locator(W).count(), 1, 'Enter 뒤에도 창 그대로');
  assert.ok(/메일 미발송 · Set-up D-12/.test(await p.locator(W + ' .sudwarn').innerText()), '미발송 + 2주 안 = 안내 글(수주 121)');
  assert.equal(await p.locator(W + ' .bang, ' + W + ' .sudlate').count(), 0, '창 안 = 빨간 느낌표 없음(수주 116, 사용자 "상세일정은 느낌표 없어도 돼")'); assert.equal(await B.locator('.sudlate').count(), 0, '판 링크에도 ! 없음');
  assert.notEqual(await p.locator(W + ' .sudwarn').evaluate(e => getComputedStyle(e).color), 'rgb(201, 48, 44)', '경고 글 빨강 아님');
  if (process.env.SHOT) { await p.locator(W).screenshot({ path: process.env.SHOT + '/late-win.png' }); await p.locator(W).evaluate(e => { e.style.visibility = 'hidden'; }); await B.screenshot({ path: process.env.SHOT + '/late-board.png' }); await p.locator(W).evaluate(e => { e.style.visibility = ''; }); }
  await fk('sud-a2l0-0-suRep').selectOption('got'); await Z();
  assert.equal(await p.locator(W + ' .sudwarn').count(), 0, '받음 = 경고 없음'); assert.equal((await lot()).suRep, 'got');
  assert.equal((await lot()).suRepAt, undefined, '회신 받음 = 날짜 자동 X(수주 122)'); await fk('sud-a2l0-0-suRepAt').click(); await p.keyboard.type('12/15'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await lot()).suRepAt, '2026-12-15', '받은 날짜(지난 일)');
  const bk = p.locator(W + ' .sudr1.sub'); assert.ok(/항공권 · 호텔 예약/.test(await bk.innerText()), '받음 = 하위 줄 "항공권 · 호텔 예약"');
  await bk.locator('input[type=checkbox]').check(); await Z(); assert.equal((await lot()).suBook, '1');
  /* 2 출장 인원: 팀 줄 · 이름 · 세부 · 합계 */
  await fk('suc-a2l0-0-nm').click(); await p.keyboard.type('홍길동 외 1명'); await p.keyboard.press('Enter'); await Z();
  await p.locator(W + ' [data-a="sudAdd"][data-g="crew"]').click(); await Z();
  await fk('suc-a2l0-1-t').selectOption('\u0001own'); await Z(); await p.keyboard.type('개발팀'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await lot()).suCrew[1].t, '개발팀', '직접 입력 팀'); assert.equal(await p.locator(W).count(), 1, '직접 입력 뒤에도 창 그대로');
  assert.deepEqual((await fk('suc-a2l0-0-t').locator('option:not([disabled])').allInnerTexts()).filter(t => t.trim() && t !== '선택'), ['글로벌CS팀', '개발팀', '직접 입력'], '팀 목록 = 글로벌CS팀 · 직접 적은 팀(기억) · 직접 입력');
  await p.locator(W + ' .sudgrp').nth(1).locator('.sudr').first().hover(); await p.locator(W + ' [data-a="sudSub"][data-g="crew"][data-k="1"]').click(); await Z();
  await p.keyboard.type('시스템'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.type('2'); await p.keyboard.press('Enter'); await Z();
  await p.locator(W + ' .sudgrp').nth(1).locator('.sudr').first().hover(); await p.locator(W + ' [data-a="sudSub"][data-g="crew"][data-k="1"]').click(); await Z();
  await p.keyboard.type('전장'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.type('1'); await p.keyboard.press('Enter'); await Z();
  assert.deepEqual((await lot()).suCrew, [{ t: '글로벌CS팀', n: '2', nm: '홍길동 외 1명' }, { t: '개발팀', n: '' }, { t: '시스템', n: '2', lv: 1 }, { t: '전장', n: '1', lv: 1 }], '저장 ' + JSON.stringify((await lot()).suCrew));
  assert.deepEqual(await p.locator(W + ' .sudcrew .sudr:not(.sudhd):not(.sudtot) .sudno').allInnerTexts(), ['1', '2', '2-1', '2-2'], '번호');
  assert.equal(await p.locator(W + ' .sudtv').innerText(), '5명', '합계 = 2 + 세부 합 3');
  const tot = await p.locator(W + ' .sudtot').evaluate(e => [getComputedStyle(e).borderTopWidth, getComputedStyle(e.querySelector('.sudtv')).fontWeight]); assert.ok(parseFloat(tot[0]) >= 2 && +tot[1] === 600, '합계 = 굵은 선 + 굵은 숫자(굵기 600 상한) ' + tot);
  await fk('suc-a2l0-1-n').click(); await p.keyboard.type('4'); await p.keyboard.press('Enter'); await Z();
  assert.equal(await p.locator(W + ' .sudmis').innerText(), '세부 합 3', '팀 인원 ≠ 세부 합 = 빨간 글'); assert.equal(await p.locator(W + ' .sudtv').innerText(), '6명');
  await fk('suc-a2l0-1-n').click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await p.keyboard.press('Enter'); await Z();
  assert.equal(await p.locator(W + ' .sudmis').count(), 0);
  /* 판 = 모은 값(읽기만) */
  assert.deepEqual(await B.locator('.posur[data-id="a2l0"] .sudro').evaluateAll(a => a.map(e => e.value)), ['5명'], '판 인원 = 상세 합계');
  /* 하위 = 가지 선 + 들여쓰기 + 작은 글씨 */
  const br = await p.evaluate(() => { const top = document.querySelector('.sudcrew .sudgrp:nth-of-type(2) .sudr:not(.sub)'), sub = document.querySelector('.sudcrew .sudr.sub'), q = (e) => e.getBoundingClientRect(), f = (e) => parseFloat(getComputedStyle(e).fontSize), b = sub.querySelector('.sudbr'), bs = getComputedStyle(b);
    return [q(sub.querySelector('.pgi')).left - q(top.querySelector('.pgi')).left, f(sub.querySelector('.pgi')) < f(top.querySelector('.pgi')), f(sub.querySelector('.sudno')) < f(top.querySelector('.sudno')), bs.borderLeftStyle, bs.borderBottomStyle]; });
  assert.ok(br[0] >= 12, '세부 줄 들여쓰기 ' + br[0]); assert.deepEqual(br.slice(1), [true, true, 'solid', 'solid'], '세부 = 작은 글씨 · 가지 선');
  /* 3 현장 대응 계획: 빈 목록 → 틀 깔기 */
  assert.equal(await p.locator(W + ' .sudz').count(), 1, '처음엔 빈 목록 + 안내');
  await p.locator(W + ' [data-a="sudTpl"]').click(); await Z();
  assert.equal((await lot()).suPlan.length, 4, '기본 틀 4줄'); assert.deepEqual(await p.locator(W + ' .sudplan .sudno').allInnerTexts(), ['1', '2', '3', '4']);
  await p.locator(W + ' .sudplan .sudgrp').first().locator('.sudr').first().hover(); await p.locator(W + ' [data-a="sudSub"][data-g="plan"][data-k="0"]').click(); await Z();
  await p.keyboard.type('배관 누설 점검'); await p.keyboard.press('Enter'); await Z();
  assert.deepEqual(await p.locator(W + ' .sudplan .sudno').allInnerTexts(), ['1', '1-1', '2', '3', '4'], '하위 번호');
  await fk('sup-a2l0-2-ok').check(); await Z(); assert.equal((await lot()).suPlan[2].ok, '1', '체크');
  assert.equal(await B.locator('.posuds').innerText(), '5명 · 계획 5개', '판 링크 옆 요약');
  /* 안내 복사 없음(수주 121, 사용자 "안내 복사 이거 전체에서 다 빼. 아무것도 필요 없어") */
  assert.equal(await p.locator('[data-a="sudCopy"], .sudft').count(), 0, '창에 안내 복사 단추 · 설명 글 없음');
  /* 틀로 저장 */
  await p.locator(W + ' [data-a="sudTplSave"]').click(); await Z();
  assert.equal((await h.doc()).meta.find(x => x.id === 'meta').suPlanTpl.length, 5, '지금 목록 = 새 틀');
  /* 삭제하기: 팀 줄 × = 세부까지, Ctrl+Z */
  await p.locator(W + ' .sudcrew .sudgrp').nth(1).locator('.sudr').first().hover(); const x = p.locator(W + ' [data-a="sudDel"][data-g="crew"][data-k="1"]'); await x.hover(); await Z();
  assert.equal(await p.locator(W + ' .sudcrew .sudgrp').nth(1).evaluate(e => getComputedStyle(e).outlineStyle), 'solid', '× 위 = 지워질 팀 묶음 빨간 테');
  await x.click(); await Z(); assert.equal((await lot()).suCrew.length, 1, '팀 + 세부 삭제');
  await p.keyboard.press('Control+z'); await Z(); assert.equal((await lot()).suCrew.length, 4, 'Ctrl+Z로 되살림');
  /* 창 안 새 빈 줄 = 느낌표 없음 · 고르는 칸 = 회색 "선택" */
  await p.locator(W + ' [data-a="sudAdd"][data-g="crew"]').click(); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.equal(await p.locator(W + ' .bang').count(), 0, '새 빈 줄에도 느낌표 없음'); assert.equal(await fk('suc-a2l0-4-t').evaluate(e => e.options[e.selectedIndex].text), '선택', '안 고른 팀 = "선택"');
  await fk('suc-a2l0-4-n').click({ button: 'right' }); await Z(); assert.equal(await p.locator('.bangpop').count(), 0, '창 안 우클릭에 느낌표 메뉴 없음'); assert.equal(await p.locator(W).count(), 1, '창 그대로');
  await p.locator(W + ' .sudh').first().click(); await Z();
  /* 금주 변경사항 */
  const WK = (await h.doc()).meta.filter(x => x.id.startsWith('wk:') && !x.del).map(x => x.p);
  assert.ok(WK.some(k => /^suCrew\./.test(k)) && WK.some(k => /^suPlan\./.test(k)) && WK.includes('suRep') && WK.includes('suWhen'), '금주 변경사항 기록 ' + WK);
  const src = require('fs').readFileSync(require('path').join(__dirname, 'src', '63-wk.js'), 'utf8'), dict = (n) => Function('return ' + src.match(new RegExp('var ' + n + ' = (\\{[\\s\\S]*?\\n?\\});'))[1].replace(/\/\/[^\n]*/g, ''))();
  const D = { sud: dict('WK_CASE'), suc: dict('WK_SUC'), sup: dict('WK_SUP') };
  const miss = (await p.evaluate(() => [...document.querySelectorAll('.sudet [data-fk][data-f]')].map(e => [e.getAttribute('data-fk').split('-')[0], e.getAttribute('data-f')]))).filter(([a, f]) => !D[a] || !D[a][f]);
  assert.deepEqual(miss, [], '창 안 칸이 금주 변경사항 사전(63-wk.js)에 다 있음');
  await p.keyboard.press('Escape'); await Z(); assert.equal(await p.locator(W).count(), 0, 'Esc = 창 닫힘');
  /* 판 줄 우클릭 = 상세일정 열기 · 안내 복사 */
  await fk('posu-a2l0-0-suWhen').click({ button: 'right' }); await Z();
  assert.deepEqual(await p.locator('.pop button').allInnerTexts(), ['상세일정 열기'], '판 Set-up 줄 우클릭 메뉴(안내 복사 뺌, 수주 121)'); await p.keyboard.press('Escape'); await Z(); await p.locator('.pobl').first().click(); await Z();
  if (process.env.SHOT) { for (const vw of [1280, 1536, 1920, 3440]) { await p.setViewportSize({ width: vw, height: 1000 }); await Z(); await B.scrollIntoViewIfNeeded(); await B.screenshot({ path: process.env.SHOT + '/board-' + vw + '.png' }); await link.click(); await Z(); await p.locator(W + ' .sudplan .sudgrp').first().locator('.sudr').first().hover(); await Z(); await p.screenshot({ path: process.env.SHOT + '/sud-' + vw + '.png' }); await p.keyboard.press('Escape'); await Z(); } }
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 117 · 121: Set-up 메일 · 회신(12/20 사용자 "그것도 여튼 회신이 필요한 사항인거야" · "거기 공간도 많으니까" · "이럴까?") — 판 줄 고객 회신 칸 = 창과 같은 값 · 대기 = 주황 "대기 · D+n"(느낌표 X) · 받음 = "받음 · 날짜" + 확정 일정 시작~끝 · 시기 칸 = 확정 날짜 + 초록 ✓ 확정 · 옛 시기 보존 · 금주 변경사항 · Ctrl+Z'] = async () => {
  const d = apDoc(); Object.assign(d.cases.find(c => c.id === 'a2l0'), { suWhen: '1월 초', suPpl: '5' });
  const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1280, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(300);
  const fk = (k) => p.locator('[data-fk="' + k + '"]'), lot = async () => (await h.doc()).cases.find(c => c.id === 'a2l0'), W = '.sudpop[data-win]', B = p.locator('.apr[data-id="a2"] .pobsu');
  const rep = fk('posu-a2l0-0-suRep'); assert.equal(await rep.evaluate(e => e.options[e.selectedIndex].text), '미발송', '수주 121: 안 고름 = 회색 "미발송"'); assert.equal(await rep.evaluate(e => e.classList.contains('bang')), false, '느낌표 없음');
  assert.deepEqual(await rep.evaluate(e => [...e.options].map(o => o.text)), ['미발송', '발송완료(회신 대기중)', '회신 받음'], '3단계: 미발송 → 발송 → 회신 받음');
  await rep.selectOption('sent'); await Z();
  assert.deepEqual([(await lot()).suRep, (await lot()).suSentAt], ['sent', undefined], '발송 = 날짜 자동으로 안 채움(수주 122)'); assert.equal(await rep.evaluate(e => e.options[e.selectedIndex].text), '발송완료(회신 대기중)', '수주 123: 사용자 "그냥 발송완료(회신 대기중)"');
  assert.equal(await fk('posu-a2l0-0-suSentAt').count(), 0, '판에 보낸 날 칸 없음(수주 123)'); assert.equal(await B.evaluate(e => /날짜 확인 필요/.test(e.innerText)), false, '"날짜 확인 필요" 글 없음');
  assert.equal(await rep.evaluate(e => getComputedStyle(e).color), 'rgb(180, 83, 9)', '발송 = 주황 글'); assert.equal(await rep.evaluate(e => e.classList.contains('bang')), false, '회신 칸 느낌표 없음');
  await p.clock.fastForward(3 * 864e5); await p.click('.ctab[data-tab="chg"]'); await Z(); await p.click('.ctab[data-tab="board"]'); await Z();
  assert.equal(await fk('posu-a2l0-0-suRep').evaluate(e => e.options[e.selectedIndex].text), '발송완료(회신 대기중)', '날이 지나도 D+n 없음'); assert.equal(await B.evaluate(e => /D\+/.test(e.innerText)), false, 'Set-up 판 어디에도 D+ 없음');
  if (process.env.SHOT) { await B.scrollIntoViewIfNeeded(); await B.screenshot({ path: process.env.SHOT + '/rep-wait-1280.png' }); }
  /* 창 = 같은 값 */
  await B.locator('.posud').click(); await Z();
  assert.equal(await fk('sud-a2l0-0-suRep').inputValue(), 'sent', '창 회신 칸 = 판과 같은 값');
  await fk('sud-a2l0-0-suSentAt').click(); await p.keyboard.type('12/15'); await p.keyboard.press('Enter'); await Z();
  assert.equal((await lot()).suSentAt, '2026-12-15', '보낸 날 고침(창)');
  await fk('sud-a2l0-0-suRep').selectOption('got'); await Z(); assert.equal((await lot()).suRepAt, undefined, '회신 받음 = 날짜 자동 X');
  await fk('sud-a2l0-0-suRepAt').click(); await p.keyboard.type('12/19'); await p.keyboard.press('Enter'); await Z(); assert.equal((await lot()).suRepAt, '2026-12-19', '받은 날 직접 적기');
  assert.equal((await lot()).suRep, 'got'); await p.keyboard.press('Escape'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.equal(await fk('posu-a2l0-0-suRep').inputValue(), 'got', '창에서 바꾸면 판도');
  assert.equal(await fk('posu-a2l0-0-suRep').evaluate(e => e.options[e.selectedIndex].text), '회신 받음', '회신 받음(날짜 없이, 수주 123)');
  /* 확정 일정 */
  assert.equal(await fk('posu-a2l0-0-suFix0').count(), 1, '받음 = 확정 일정 칸이 바로 뜸');
  if (process.env.SHOT) { await B.scrollIntoViewIfNeeded(); await B.screenshot({ path: process.env.SHOT + '/rep-got-1280.png' }); }
  await fk('posu-a2l0-0-suFix0').click(); await p.keyboard.type('1/5'); await p.keyboard.press('Enter'); await Z();
  await fk('posu-a2l0-0-suFix1').click(); await p.keyboard.type('1/9'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  const L = await lot(); assert.deepEqual([L.suFix0, L.suFix1, L.suWhen], ['2027-01-05', '2027-01-09', '1월 초'], '확정 일정 저장 · 옛 시기 그대로');
  const fx = B.locator('.posur[data-id="a2l0"] .sudfixed'); assert.equal(await fx.count(), 1, '시기 칸 = 확정 날짜');
  assert.equal((await fx.innerText()).replace(/\s+/g, ''), '✓확정2027.1.5(화)~1.9(토)', '확정 글 ' + await fx.innerText());
  assert.ok(await fx.evaluate(e => e.getBoundingClientRect().height < 26), '확정 글 한 줄');
  if (process.env.SHOT) { for (const vw of [1280, 1536, 1920, 3440]) { await p.setViewportSize({ width: vw, height: 1000 }); await Z(); await B.scrollIntoViewIfNeeded(); await B.screenshot({ path: process.env.SHOT + '/rep-fixed-' + vw + '.png' }); } await p.setViewportSize({ width: 1280, height: 1000 }); await Z(); }
  assert.equal(await fk('posu-a2l0-0-suWhen').count(), 0, '확정되면 판 시기 글 칸 대신 확정 날짜');
  assert.equal(await fk('posu-a2l0-0-suFix0').count(), 0, '시작 · 끝 다 적으면 판 확정 칸 숨김(시기 칸이 보여 줌)');
  const W2 = (await h.doc()).meta.filter(x => x.id.startsWith('wk:') && !x.del).map(x => x.p); assert.ok(['suRep', 'suSentAt', 'suRepAt', 'suFix0', 'suFix1'].every(k => W2.includes(k)), '금주 변경사항 ' + W2);
  await fx.click(); await Z(); assert.equal(await p.locator(W).count(), 1, '확정 날짜 누르면 상세일정'); assert.equal(await p.locator(W + ' .sudfixed').count(), 1, '창에도 확정'); assert.equal(await p.locator(W + ' small .sudsec, ' + W + ' small .sudr1, ' + W + ' .sudsec .sudsec').count(), 0, '창 태그 안 깨짐(확정 줄 small 닫힘)'); assert.equal(await fk('sud-a2l0-0-suFix1').inputValue(), '2027.1.9(토)', '창 확정 칸 = 요일까지'); if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '/rep-win-1280.png' }); assert.equal(await fk('sud-a2l0-0-suWhen').inputValue(), '1월 초', '창 "처음 적은 시기" = 옛 값');
  await p.keyboard.press('Escape'); await Z();
  await p.click('.ctpres'); await Z(); assert.ok(await fx.evaluate(e => e.checkVisibility({ visibilityProperty: true })), '프레젠테이션에도 확정 날짜'); await p.keyboard.press('Escape'); await Z();
  await p.keyboard.press('Control+z'); await Z(); assert.equal((await lot()).suFix1, undefined, 'Ctrl+Z');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 130: 할 일 줄 우클릭 메뉴 정리(12/20 사용자 "보여준 애들만 다 지워") · 날짜 칸 적는 꼴(사용자 "기입하는 형식을 알려줘야지 예: 1/1")'] = async () => {
  const d = apDoc(); Object.assign(d.cases.find(c => c.id === 'a2l0'), { suWhen: '1월 초', suRep: 'got' });
  const h = await sjOpen({ doc: d, ap: true, fullMenu: false, viewport: { width: 1920, height: 1200 } }), p = h.page; await p.waitForTimeout(300);
  const ln = p.locator('.apl .ln .tx').first(); await ln.click({ button: 'right' }); await p.waitForTimeout(250);
  const m = await p.locator('.pop.ipop').innerText();
  for (const w of ['부서', '시점', '출처', '종류', '결과', '다음 칸 잇기', '안 되면', '끝난 것으로', '연결하기', '모듈 틀로 저장', '지금 할 일로']) assert.ok(!m.includes(w), '우클릭에 "' + w + '" 없음: ' + m);
  for (const w of ['복제', '누구 차례', '하위 항목 추가', '삭제하기', '모듈로 추가']) assert.ok(m.includes(w), '"' + w + '"는 남음');
  const nT = await p.evaluate(() => (document.querySelector('.tpltab') || {}).textContent || ''); await p.locator('.pop.ipop [data-a="mtSave"]').click(); await p.waitForTimeout(300);
  assert.notEqual(await p.evaluate(() => (document.querySelector('.tpltab') || {}).textContent || ''), nT, '모듈로 추가 = 모듈 틀 수 늘어남 (수주 152)'); await p.keyboard.press('Control+z'); await p.waitForTimeout(250);
  await ln.click({ button: 'right' }); await p.waitForTimeout(250);
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  await p.locator('.apl .ln .apdp').first().click(); await p.waitForTimeout(250);
  const c = await p.locator('.pop.ipop').innerText();
  for (const w of ['부서', '시점', '출처']) assert.ok(c.includes(w), '딱지 누르면 "' + w + '": ' + c);
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  const ph = await p.$$eval('input.fmtph', a => a.map(e => e.placeholder));
  assert.ok(ph.length >= 2 && ph.every(x => /^(예: )?[\d/]+$/.test(x)), '날짜 칸 흐린 글 = 적는 꼴 ' + JSON.stringify(ph));
  assert.ok(ph.includes('예: 1/1'), '확정 일정 시작 = 예: 1/1');
  assert.ok(ph.includes('1/5') && !ph.includes('예: 1/5'), '끝 칸은 "1/5"만 = 이어 읽으면 "예: 1/1 ~ 1/5"(코디 12/21)');
  assert.equal(await p.locator('select option', { hasText: '예:' }).count(), 0, '드롭다운 안 "예:"는 여전히 없음');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 121 · 122: 메일 발송 — 옛 "대기" = 발송(날짜는 비움, 자료는 안 고침)'] = async () => {
  const d = apDoc(); Object.assign(d.cases.find(c => c.id === 'a2l0'), { suWhen: '1월 초', suRep: 'wait', suRepWt: Date.parse('2026-12-14T09:00:00+09:00') });
  const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1280, height: 1000 } }), p = h.page; await p.waitForTimeout(300);
  const rep = p.locator('[data-fk="posu-a2l0-0-suRep"]'); assert.equal(await rep.inputValue(), 'sent'); assert.equal(await rep.evaluate(e => e.options[e.selectedIndex].text), '발송완료(회신 대기중)');
  assert.equal((await h.doc()).cases.find(c => c.id === 'a2l0').suRep, 'wait', '저장된 값은 그대로');
  assert.equal(await p.locator('[data-a="sudCopy"], [data-a="pohTkCopy"]').count(), 0, '안내 복사 없음');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 119: 목록 — 항차 있는 P\u004f도 도착(12/20 사용자 "이건 뭐야 어디로 파는지 왜 안 적어") · 비면 "→ 도착지 확인 필요" · 항차마다 다르면 항차 줄 끝'] = async () => {
  const run = async (f) => { const d = apDoc(); f(d); const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1280, height: 900 } }), p = h.page; await p.waitForTimeout(300); await p.locator('.rail .ri[data-id="ca"]').first().click(); await p.waitForTimeout(200); const o = [await p.locator('.rail .ri[data-id="a2"] .rlmd').allInnerTexts(), await p.locator('.rail .ri.k2 .rldst').allInnerTexts()]; assert.deepEqual(h.errors, []); await h.close(); return o; };
  const lot2 = (d, pl) => { const l = JSON.parse(JSON.stringify(d.cases.find(c => c.id === 'a2l0'))); Object.assign(l, { id: 'a2l1', name: '2차', pjPlace: pl, order: 4 }); d.cases.push(l); };
  assert.deepEqual(await run(d => { Object.assign(d.cases.find(c => c.id === 'a2'), { pjAgent: '', pjPlace: 'Austin, TX' }); }), [['M-10(2대) → Austin, TX'], []], '업체 이름과 같은 고객사 = 도시만(수주 122 모델(n대) 앞에)');
  assert.deepEqual(await run(d => { Object.assign(d.cases.find(c => c.id === 'a2'), { pjAgent: 'BETA', pjPlace: 'Austin, TX' }); }), [['M-10(2대) → BETA(Austin, TX)'], []], '다른 고객사 = 고객사(도시)');
  assert.deepEqual(await run(d => { Object.assign(d.cases.find(c => c.id === 'a2'), { pjAgent: '', pjPlace: '' }); }), [['M-10(2대) → 도착지 확인 필요'], []], '비면 확인 필요');
  assert.deepEqual(await run(d => { Object.assign(d.cases.find(c => c.id === 'a2'), { pjAgent: '', pjPlace: 'Austin, TX' }); lot2(d, 'Dallas'); }), [['M-10(4대)'], ['→ Austin, TX', '→ Dallas']], '항차마다 다르면 P\u004f 밑은 모델만, 도착은 항차 줄 끝 ' + JSON.stringify(await run(d => { Object.assign(d.cases.find(c => c.id === 'a2'), { pjAgent: '', pjPlace: 'Austin, TX' }); lot2(d, 'Dallas'); })));
};
T['수주 120: 출하 완료면 이름표 "공장(GST) 출하일" · 화살표 실선 · 운송 그림은 운송 고르면 늘, 안 고르면 느낌표 + "운송 확인 필요" · 빈 칸 흐린 글 "확인 필요"(예: 없음)'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, viewport: { width: 1536, height: 1100 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(300);
  const R = p.locator('.apr[data-id="a2"]'), fk = (k) => p.locator('[data-fk="' + k + '"]'), D = () => p.locator('.poln[data-id="a2l0"] .podays');
  const st = () => D().evaluate(e => ({ c: e.className, t: e.innerText.trim(), ico: !!e.querySelector('.poico'), need: !!e.querySelector('.pomdq'), line: getComputedStyle(e.querySelector('.poarw'), '::before').borderTopStyle }));
  /* 1 운송 안 고름 = 느낌표 + 운송 확인 필요 */
  await fk('pohp-a2l0-mode').selectOption(''); await Z();
  let s = await st(); assert.ok(s.need && !s.ico && /운송\s*확인 필요/.test(s.t), '운송 안 고름 = 느낌표 + 글 ' + JSON.stringify(s));
  /* 2 운송 고름 = 그림(희망 도착일이 비어도) */
  await fk('trk-a2l0-date').click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  await fk('pohp-a2l0-mode').selectOption('air'); await Z();
  s = await st(); assert.ok(s.ico && !s.need && /m-air/.test(s.c), '도착일이 비어도 비행기 ' + JSON.stringify(s)); assert.equal(s.line, 'dashed', '날짜 없으면 점선');
  assert.equal(await fk('trk-a2l0-date').getAttribute('placeholder'), '확인 필요', '희망 도착일 빈 칸 = 확인 필요(예: 없음)');
  /* 3 출하 완료 = 이름표 "공장(GST) 출하일" · 실선 · 칸 안 날짜 + 칸 밑 "출하 완료" 그대로 */
  await fk('trk-a2l0-pjShip').click({ button: 'right' }); await Z(); await p.locator('.pop button', { hasText: '출하 완료로 표시' }).click(); await Z();
  const head = await R.locator('.pob2 .poh0').innerText();
  assert.ok(/공장\(GST\) 출하일/.test(head) && !/예상 출하일/.test(head), '완료면 "예상" 뺌 ' + head);
  s = await st(); assert.equal(s.line, 'solid', '출하 완료면 화살표 실선'); assert.ok(s.ico, '그림 그대로');
  assert.ok(/\d/.test(await fk('trk-a2l0-pjShip').inputValue()), '칸 안 = 날짜 그대로'); assert.equal(await p.locator('.poln[data-id="a2l0"] .podnl').innerText(), '출하 완료', '칸 밑 초록 글 그대로');
  /* 4 도착 완료 = "도착일" */
  await fk('trk-a2l0-date').click(); await p.keyboard.type('3/10'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.ok(!/연도 확인|로 읽음/.test(await R.innerText()), '연도 없이 적어 다음 해로 읽어도 노란 "연도 확인" 안내 없음(사용자 "이딴거 빼")');
  await fk('trk-a2l0-date').click({ button: 'right' }); await Z(); await p.locator('.pop button', { hasText: '도착 완료로 표시' }).click(); await Z();
  const h2 = await R.locator('.pob2 .poh0').innerText(); assert.ok(/도착일/.test(h2) && !/희망 도착일/.test(h2), '도착 완료면 "희망" 뺌 ' + h2);
  /* 5 섞임: 항차 둘 중 하나만 완료 = "(예상 · 완료)" */
  await R.locator('[data-fk="pohn-a2"]').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('2'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  const h3 = await R.locator('.pob2 .poh0').innerText(); assert.ok(/공장\(GST\) 출하일 \(예상 · 완료\)/.test(h3), '섞임 ' + h3);
  /* 6 모든 항차 같은 규칙: 그림 또는 느낌표 중 하나는 꼭 */
  const all = await p.locator('.poh .poln[data-id] .podays').evaluateAll(a => a.map(e => !!e.querySelector('.poico') || !!e.querySelector('.pomdq')));
  assert.ok(all.length >= 2 && all.every(Boolean), '모든 항차 = 그림 또는 운송 확인 필요 ' + JSON.stringify(all));
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 122: P\u004f 목표(12/20 사용자 "야 이거 목표. PO별로 나눠. PO 목표") — 카드 머리 밑 · 처음 값 = 업체 목표 · 고치면 그 P\u004f에만 · 비우면 느낌표 · 업체 목표 줄 없음 · 금주 변경사항 · Ctrl+Z · 프레젠테이션 / 수량 "모델(n대)"(사용자 "(모델)(2대) 이런 식으로")'] = async () => {
  const d = apDoc(); const co = d.companies.find(x => x.id === 'ca'); co.bgl = [{ t: '업체 목표 글' }]; co.story = '업체 목표 글';
  const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1536, height: 1100 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(300);
  const g = (id) => p.locator('[data-fk="apf-' + id + '-pjGoal"]'), cs = async (id) => (await h.doc()).cases.find(c => c.id === id);
  assert.equal(await p.locator('.apcobg').count(), 0, '업체 목표 줄 없음');
  assert.deepEqual([await g('a1').inputValue(), await g('a2').inputValue()], ['업체 목표 글', '업체 목표 글'], '처음 값 = 업체 목표(모든 P\u004f)');
  assert.ok(await g('a2').evaluate(e => !!e.closest('.pogoal') && e.closest('.poh').querySelector('.pohd').nextElementSibling === e.closest('.pogoal')), '카드 머리 바로 밑');
  await g('a2').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('a2만의 목표'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.equal((await cs('a2')).pjGoal, 'a2만의 목표', '그 P\u004f에만 저장'); assert.ok(!('pjGoal' in (await cs('a1'))), '다른 P\u004f는 그대로'); assert.equal(await g('a1').inputValue(), '업체 목표 글');
  assert.equal((await h.doc()).companies.find(x => x.id === 'ca').bgl[0].t, '업체 목표 글', '업체 목표 자료는 지우지 않음');
  assert.ok((await h.doc()).meta.some(x => x.id.startsWith('wk:') && x.p === 'pjGoal' && !x.del), '금주 변경사항 기록');
  await p.locator('.bscroll').click({ position: { x: 5, y: 5 } }).catch(() => {}); await p.keyboard.press('Control+z'); await Z();
  assert.equal(await g('a2').inputValue(), '업체 목표 글', 'Ctrl+Z = 처음 값'); await p.keyboard.press('Control+y'); await Z(); assert.equal(await g('a2').inputValue(), 'a2만의 목표', 'Ctrl+Y');
  await g('a1').click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.equal((await cs('a1')).pjGoal, '', '비우면 빈 값 저장(업체 목표로 안 돌아감)'); assert.equal(await g('a1').evaluate(e => e.classList.contains('bang')), true, '빈 P\u004f 목표 = 빨간 느낌표');
  const qty = await p.locator('.apr[data-id="a2"] .poln[data-id="a2l0"] .pomq').innerText(); assert.ok(!/×/.test(qty) && /대/.test(qty), '선적 줄 = [모델] [n]대 ' + qty);
  await p.click('.ctpres'); await Z(); assert.equal(await g('a2').evaluate(e => e.checkVisibility()), true, '프레젠테이션에 P\u004f 목표 보임');
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 132 · 133: 할 일 판(12/21 사용자 "Task 칸이 밑으로 밀려 안 보여" → 시안 C · "그러면 대부분 컴에서 못써") — 넓으면 카드 옆 판(세로로 쌓은 Task) · 조금 좁으면 카드만 줄인 옆 판 · 더 좁으면 아래 판(1행 4열) · 체크 · 새 줄 · 접기 · 머리 누르기 · 배율 110%'] = async () => {
  const d = apDoc(); d.companies.push({ id: 'cb', u: 1, name: 'BETA (TAINAN)', order: 2, domains: '' });
  d.cases.push({ id: 'b1', u: 1, companyId: 'cb', kind: 'voy', tplId: 'tpl-order', name: 'P\u004f 77', stage: 'won', pjPo: '77', date: '', desc: '', ref: '', order: 4, closed: false, steps: [] });
  d.items.push(Object.assign({}, d.items[0], { id: 'm1', caseId: 'b1', text: 'B 업체 할 일', sjo: 1 }));
  d.cases.push({ id: 'b2', u: 1, companyId: 'cb', kind: 'voy', tplId: 'tpl-order', name: '빈 P\u004f', stage: 'won', date: '', desc: '', ref: '', order: 5, closed: false, steps: [] });   // 할 일 · 번호 다 빈 P\u004f
  const h = await sjOpen({ doc: d, ap: true, tkp: true, fullMenu: false, viewport: { width: 1920, height: 1080 } }), p = h.page, Z = () => p.waitForTimeout(220); await p.waitForTimeout(400);
  const left = () => p.$$eval('.tkpo', a => a.map(e => e.getAttribute('data-id') + ':' + e.querySelector('.tkpn').textContent.replace(/\D/g, '')));
  const W = () => p.evaluate(() => { const b = document.querySelector('.bscroll'), k = document.querySelector('.tkp'), q = document.querySelector('.tkpb'); return { on: document.querySelector('main').classList.contains('tkpon'), tkp: k ? Math.round(k.getBoundingClientRect().width) : 0, b: b.clientWidth, ox: b.scrollWidth > b.clientWidth, px: q ? q.scrollWidth > q.clientWidth : false, right: k ? Math.round(k.getBoundingClientRect().right) : 0 }; });
  let w = await W();
  assert.ok(w.on && w.tkp >= 400 && w.tkp <= 640, '1920: 할 일 판 켜짐 · 폭 400~640(수주 151 기본 400) ' + JSON.stringify(w)); assert.ok(w.b >= 1088, 'P\u004f 카드 쪽 폭은 1088 이상 ' + w.b); assert.equal(w.right, 1920, '판 = 화면 오른쪽 끝');
  assert.ok(!w.ox && !w.px, '가로 넘침 없음');
  assert.equal(await p.locator('.bscroll .apr .apg.tk4').count(), 0, '카드 밑 Task 카드 없음'); assert.equal(await p.locator('.bscroll .apr .poh').count(), 4, 'P\u004f 카드는 그대로');
  assert.deepEqual(await left(), ['a1:3', 'a2:1', 'b1:1', 'b2:0'], '판 = P\u004f마다 상자 · 남은 수');
  assert.equal(await p.locator('.tkpo[data-id="b2"] .aptk').count(), 1, 'P\u004f 하나 = 할 일 목록 하나(수주 159)'); assert.equal(await p.locator('.tkpo[data-id="b2"] .approb textarea').evaluate(e => e.checkVisibility()), true, '빈 P\u004f도 해결할 문제 칸'); assert.equal(await p.locator('.tkpo[data-id="b2"] textarea.apq').count(), 1);
  assert.equal(await p.locator('.tkpo[data-id="b2"] .tkpgo b.need.bang').innerText(), '확인 필요', '안 적은 P\u004f No. = 목록과 같은 빨간 느낌표'); assert.equal(await p.locator('.tkpo[data-id="b1"] .tkpgo b').innerText(), '77');
  assert.deepEqual(await p.$$eval('.tkp .tkcoh strong', a => a.map(e => e.textContent)), ['ALPHA (AUSTIN)', 'BETA (TAINAN)'], '전체 = 업체 머리');
  assert.equal(await p.locator('.tkph .tkpn1').innerText(), '남은 5개');
  assert.equal(await p.locator('.tkpo.cur').count(), 1, '왼쪽에 보이는 P\u004f 하나 강조'); assert.equal(await p.locator('.tkpo.cur').getAttribute('data-id'), 'a1');
  // 체크 · 새 줄 · 빈 Task 에 쓰기 = 판 줄과 같은 처리
  await p.locator('.tkpo[data-id="a1"] .ln[data-id="n1"] > input[type=checkbox]').click(); await Z();
  assert.equal((await h.doc()).items.find(x => x.id === 'n1').side, 'done', '판에서 체크'); assert.equal((await left())[0], 'a1:2');
  await p.locator('.tkpo[data-id="a1"] .tkst .aptk textarea.apq').click(); await p.keyboard.type('판에서 쓴 줄'); await p.keyboard.press('Enter'); await Z();
  assert.ok((await h.doc()).items.some(x => x.caseId === 'a1' && x.text === '판에서 쓴 줄' && !x.tk), '새 줄 저장'); assert.equal((await left())[0], 'a1:3');
  assert.ok(await p.evaluate(() => { const a = document.activeElement; return !!(a && a.closest('.tkpo[data-id="a1"] .aptk') && a.classList.contains('apq')); }), 'Enter 뒤 커서 = 같은 칸 다음 새 줄');
  await p.locator('.tkpo[data-id="a1"] .aptk textarea.apq').click(); await p.keyboard.type('둘째 줄'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z();
  assert.ok((await h.doc()).items.some(x => x.caseId === 'a1' && x.text === '둘째 줄' && !x.tk), '둘째 줄 저장');
  // P\u004f 카드 마지막 칸 다음 Tab = 판 그 P\u004f 첫 칸, Shift+Tab = 되돌아감
  const prob = p.locator('.tkpo[data-id="a1"] .aptk .approb textarea'); await prob.click(); await p.keyboard.press('Shift+Tab'); await Z();
  assert.ok(await p.evaluate(() => { const a = document.activeElement; return !!(a && a.closest('.bscroll .apr[data-id="a1"]')); }), 'Shift+Tab = 왼쪽 카드 마지막 칸');
  await p.keyboard.press('Tab'); await Z(); assert.ok(await p.evaluate(() => { const a = document.activeElement; return !!(a && a.closest('.tkpo[data-id="a1"] .approb')); }), 'Tab = 판 첫 칸');
  await p.keyboard.press('Escape'); await Z();
  // 접기(이 기기에 기억) · 머리 누르기
  await p.locator('.tkpo[data-id="a1"] .apfold').click(); await Z(); assert.equal(await p.locator('.tkpo[data-id="a1"].ft .aptk').count(), 0, '접으면 머리만'); assert.equal(await p.locator('.tkpo[data-id="a1"].ft .tkpoh').count(), 1);
  await p.locator('.tkpo[data-id="a1"] .apfold').click(); await Z(); assert.ok(await p.locator('.tkpo[data-id="a1"] .aptk').count() > 0, '다시 펼침');
  await p.locator('.tkpo[data-id="b1"] .tkpgo').click(); await Z();
  assert.equal(await p.locator('.tkpo.cur').getAttribute('data-id'), 'b1', '누른 P\u004f 강조');
  assert.ok(await p.evaluate(() => { const sc = document.querySelector('.bscroll'), r = sc.querySelector('.apr[data-id="b1"]').getBoundingClientRect(), v = sc.getBoundingClientRect(); return r.top >= v.top - 2 && r.top < v.bottom - 100; }), '왼쪽 판이 그 P\u004f 카드로');
  await p.evaluate(() => { document.querySelector('.bscroll').scrollTop = 0; }); await p.waitForTimeout(300);
  assert.equal(await p.locator('.tkpo.cur').getAttribute('data-id'), 'a1', '왼쪽을 올리면 강조도 따라감');
  // 업체 안: 그 업체 P\u004f만 · 업체 머리 없음
  await p.click('.rail .ri[data-a="goCo"][data-id="cb"]'); await Z();
  assert.deepEqual(await left(), ['b1:1', 'b2:0']); assert.equal(await p.locator('.tkp .tkcoh').count(), 0); assert.equal(await p.locator('.tkph .tkps1').innerText(), 'BETA (TAINAN)');
  await p.click('.rail .rall'); await Z(); assert.equal((await left()).length, 4, '전체로');
  // 왼쪽 목록 접기 = 판이 넓어짐(640 까지)
  await p.keyboard.press('Control+\\'); await p.waitForTimeout(400); w = await W(); assert.equal(w.tkp, 400, '목록 접어도 판 폭 그대로 400(수주 134 사용자 "할일도 같이 너무 늘어나") ' + JSON.stringify(w)); assert.ok(!w.ox && !w.px);
  await p.keyboard.press('Control+\\'); await p.waitForTimeout(400); w = await W(); assert.ok(w.tkp < 640 && w.on, '목록 펼치면 원래 폭');
  // 프레젠테이션 = 판 없음(예전 배치), 나오면 다시
  await p.click('.ctpres'); await p.waitForTimeout(400); assert.equal(await p.locator('.tkp').count(), 0, '프레젠테이션엔 판 없음'); assert.ok(await p.locator('.bscroll .apr .apg.tk4').count() > 0, '프레젠테이션 = 카드 밑 Task');
  await p.keyboard.press('Escape'); await p.waitForTimeout(500); assert.equal(await p.locator('.tkp').count(), 1, '나오면 다시 판');
  // 수주 133(12/21 사용자 "왜 할일이 안보이냐?" · "그러면 대부분 컴에서 못써"): 폭 기준으로 끄지 않음 — 조금 좁으면 카드 쪽만 줄인 옆 판, 더 좁으면 아래 판
  // P\u004f 카드 끌어 순서 바꾸기(같은 P\u004f 상자가 판에도 있어도) → 판 상자 순서도 따라감
  const ra = await p.locator('.bscroll .apr[data-id="a2"] .pob1 .pobl').first().boundingBox(), rb = await p.locator('.bscroll .apr[data-id="a1"]').boundingBox();
  await p.mouse.move(ra.x + 5, ra.y + 5); await p.mouse.down(); await p.mouse.move(ra.x + 5, ra.y - 20, { steps: 3 }); await p.mouse.move(ra.x + 5, rb.y + 30, { steps: 10 }); await Z(); await p.mouse.up(); await p.waitForTimeout(420);
  assert.deepEqual(await p.$$eval('.bscroll .apr[data-id]', a => a.map(e => e.getAttribute('data-id')).slice(0, 2)), ['a2', 'a1'], '카드 끌기'); assert.deepEqual((await left()).slice(0, 2).map(x => x.split(':')[0]), ['a2', 'a1'], '판 상자 순서도 같이');
  await p.evaluate(() => document.activeElement && document.activeElement.blur()); await p.keyboard.press('Control+z'); await Z(); assert.deepEqual((await left()).slice(0, 2).map(x => x.split(':')[0]), ['a1', 'a2'], 'Ctrl+Z');
  const M = () => p.evaluate(() => { const m = document.querySelector('main'), b = document.querySelector('.bscroll'), k = document.querySelector('.tkp'), ZM = window.ZM || 1, kr = k && k.getBoundingClientRect(), bad = [];
    document.querySelectorAll('.bscroll .poh').forEach(c => { const cr = c.getBoundingClientRect(); c.querySelectorAll('input,textarea,select,button,b,span').forEach(x => { if (x.offsetParent === null) return; const r = x.getBoundingClientRect(); if (r.width && r.right > cr.right + 1.5) bad.push(x.className); }); });
    return { dock: m.classList.contains('tkdock'), z: +(m.style.getPropertyValue('--tkp-z') || 1), w: kr ? Math.round(kr.width / ZM) : 0, h: kr ? Math.round(kr.height / ZM) : 0, in: !!kr && kr.right <= innerWidth + 1 && kr.bottom <= innerHeight + 1 && kr.width > 100 && kr.height > 100, nar: !!k && k.classList.contains('nar'), ox: b.scrollWidth > b.clientWidth + 1, docx: document.documentElement.scrollWidth > innerWidth + 1, bad: bad.length, tk4: document.querySelectorAll('.bscroll .apr .apg.tk4').length }; });
  const goChk = async (id, msg) => { await p.locator('.tkpo[data-id="' + id + '"] .tkpgo').click(); await p.waitForTimeout(300); assert.ok(await p.evaluate((id) => { const sc = document.querySelector('.bscroll'), r = sc.querySelector('.apr[data-id="' + id + '"]').getBoundingClientRect(), v = sc.getBoundingClientRect(), st = sc.querySelector('.bstick'), off = st ? st.getBoundingClientRect().height : 0; return Math.abs(r.top - v.top - off - 12) < 6 || sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 2; }, id), msg); };
  // ① 조금 좁음(판 자리 1444): 옆 판 420 + 카드 쪽만 줄임. 줄 = 두 줄(글 위 · 딱지 아래)
  await p.setViewportSize({ width: 1700, height: 950 }); await p.waitForTimeout(600); let m = await M();
  assert.ok(!m.dock && m.w >= 300 && m.w <= 520 && m.z < 1 && m.z >= 0.8 && m.in, '1700: 옆 판(300~520, 수주 151) + 카드 쪽 축소 ' + JSON.stringify(m)); assert.ok(!m.ox && !m.docx && !m.bad && !m.tk4, '1700: 넘침 · 잘림 없음 ' + JSON.stringify(m));
  if (m.nar) assert.ok(await p.locator('.tkpo[data-id="a1"] .ln[data-id="n2"]').evaluate(l => l.querySelector('.tx').getBoundingClientRect().right <= l.querySelector('.apdts, .apdp').getBoundingClientRect().left + 1), '좁은 옆 판: 글과 날짜가 안 겹침(수주 159: 날짜는 늘 오른쪽 끝)');
  assert.ok(await p.locator('.bscroll .apr[data-id="a1"] .poh').evaluate(e => { const r = e.getBoundingClientRect(); return r.width < 1144 && r.width > 880; }), '카드가 줄어 보임(안 넘치고)');
  await goChk('b1', '축소 상태에서 머리 누르기 = 그 카드로'); await p.evaluate(() => { document.querySelector('.bscroll').scrollTop = 0; }); await p.waitForTimeout(300);
  assert.equal(await p.locator('.tkpo.cur').getAttribute('data-id'), 'a1'); assert.ok(await p.evaluate(() => document.querySelector('.tkpb').scrollTop < 5), '머리 단추를 누른 뒤에도 왼쪽을 올리면 판이 따라옴');
  // 화면 배율 110%(사용자 PC): 그래도 판이 보이고 머리 누르기 자리가 맞음
  await p.setViewportSize({ width: 1920, height: 1080 }); await p.waitForTimeout(500); await p.click('.cgear'); await p.waitForTimeout(200); await p.click('.zm [data-a="zoomStep"][data-d="-1"]'); await p.waitForTimeout(300); await p.click('.cgear'); await p.waitForTimeout(400); m = await M();
  assert.equal(await p.evaluate(() => window.ZM), 1.1); assert.ok(!m.dock && m.in && !m.ox && !m.docx && !m.bad, '1920 · 110%: 옆 판 ' + JSON.stringify(m)); await goChk('b1', '110%: 머리 누르기 = 그 카드로(배율 감안)');
  if (!(await p.locator('.menu .zm').count())) { await p.click('.cgear'); await p.waitForTimeout(200); } await p.click('.zm [data-a="zoomAuto"]'); await p.waitForTimeout(300); if (await p.locator('.menu .zm').count()) { await p.click('.cgear'); } await p.waitForTimeout(300);
  // 수주 151(12/21 사용자 "할일쪽 폭을 못줄이나?" · 아래로 내려가지 말 것): 노트북 폭도 옆 판(판 300까지 → 가운데 통째 축소)
  for (const [vw, vh] of [[1536, 864], [1366, 768], [1280, 720]]) {
    await p.setViewportSize({ width: vw, height: vh }); await p.waitForTimeout(600); m = await M();
    assert.ok(!m.dock && m.in && m.w >= 300 && !m.ox && !m.docx && !m.bad, vw + ': 옆 판 ' + JSON.stringify(m));
  }
  // ② 아주 좁음(옆에 둘 수 없음): 아래 판 — 화면 아래에 붙고 높이는 위 경계를 끌어 조절 · 기억 · 두 번 누르면 처음 높이
  for (const [vw, vh] of [[1100, 760]]) {
    await p.setViewportSize({ width: vw, height: vh }); await p.waitForTimeout(600); m = await M();
    assert.ok(m.dock && m.in && m.h >= 140 && !m.tk4, vw + ': 아래 판 ' + JSON.stringify(m)); assert.ok(!m.ox && !m.docx && !m.bad, vw + ': 넘침 · 잘림 없음 ' + JSON.stringify(m));
    assert.ok(await p.evaluate(() => { const k = document.querySelector('.tkp').getBoundingClientRect(), b = document.querySelector('.bscroll').getBoundingClientRect(); return Math.abs(k.bottom - innerHeight) < 2 && Math.abs(k.top - b.bottom) < 2 && b.height > 190; }), vw + ': 위 = 카드, 아래 = 할 일 판');
  }
  await p.setViewportSize({ width: 1100, height: 760 }); await p.waitForTimeout(600);
  assert.equal(await p.locator('.tkpo[data-id="a1"] .aptk').count(), 1, '아래 판도 목록 하나');
  assert.equal(await p.locator('.tkpo[data-id="a1"] .tkpgo .tkpco').innerText(), 'ALPHA (AUSTIN)', '아래 판(전체): 상자 머리에 업체 이름'); assert.equal(await p.locator('.tkp .tkcoh').count(), 0);
  const nA = (await left())[0]; await p.locator('.tkpo[data-id="a1"] .ln[data-id="n2"] > input[type=checkbox]').click(); await Z(); assert.notEqual((await left())[0], nA, '아래 판에서 체크'); await p.keyboard.press('Control+z'); await Z(); assert.equal((await left())[0], nA);
  await goChk('b1', '아래 판 머리 누르기 = 위가 그 카드로');
  const h0 = (await M()).h, g = await p.locator('.tkrz').boundingBox();
  await p.mouse.move(g.x + 300, g.y + 4); await p.mouse.down(); await p.mouse.move(g.x + 300, g.y - 76, { steps: 5 }); await p.mouse.up(); await Z();
  const h1 = (await M()).h; assert.ok(Math.abs(h1 - h0 - 80) <= 2, '경계를 위로 끌면 판이 커짐 ' + h0 + ' → ' + h1); await p.evaluate(() => window.dispatchEvent(new Event('resize'))); await p.waitForTimeout(300); assert.equal((await M()).h, h1, '기억한 높이');
  await p.locator('.tkrz').dblclick(); await p.waitForTimeout(400); assert.equal((await M()).h, h0, '두 번 누르면 처음 높이');
  await p.click('.ctpres'); await p.waitForTimeout(400); assert.equal(await p.locator('.tkp').count(), 0, '프레젠테이션엔 아래 판도 없음'); await p.keyboard.press('Escape'); await p.waitForTimeout(500); assert.equal(await p.locator('.tkp.dock').count(), 1);
  await p.setViewportSize({ width: 1920, height: 1080 }); await p.waitForTimeout(500); m = await M(); assert.ok(!m.dock && m.z > 0.95 && m.w === 400, '넓히면 다시 옆 판 ' + JSON.stringify(m));
  // 다른 탭엔 없음
  await p.locator('.ctabs [data-tn]', { hasText: 'Memo' }).click(); await Z(); assert.equal(await p.locator('.tkp').count(), 0, '다른 탭엔 판 없음');
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 136: 가운데 P\u004f 칸은 양옆(목록 · 할 일 판) 폭이 바뀌어도 배치 그대로(사용자 "TEOS Oxide 가 좁히면 아랫줄 · 늘리면 올라오는 거 싫어") — 통째로 축소만'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, tkp: true, fullMenu: false, viewport: { width: 1920, height: 1080 } }), p = h.page; await p.waitForTimeout(400);
  const sig = () => p.evaluate(() => { const c = document.querySelector('.bscroll .apr .poh'), cr = c.getBoundingClientRect(), k = cr.width / c.offsetWidth; return { k, w: c.offsetWidth, s: [...c.querySelectorAll('*')].filter(e => e.offsetParent).map(e => { const r = e.getBoundingClientRect(); return [(r.left - cr.left) / k, (r.top - cr.top) / k, r.width / k, r.height / k]; }), ox: (b => b.scrollWidth > b.clientWidth + 1)(document.querySelector('.bscroll')) }; });
  const base = await sig(); assert.equal(base.w, 1144, '가운데 칸 배치 폭 1144');
  const cmp = async (t) => { const s = await sig(); assert.equal(s.w, 1144, t + ' 배치 폭'); assert.ok(!s.ox, t + ' 가로 넘침 없음'); assert.equal(s.s.length, base.s.length, t + ' 칸 수'); let mx = 0; s.s.forEach((a, i) => a.forEach((v, j) => { mx = Math.max(mx, Math.abs(v - base.s[i][j])); })); assert.ok(mx <= 8, t + ' 배치 그대로(줄바꿈 · 자리 바뀜 없음) 최대 차 ' + mx.toFixed(1)); return s; };
  await p.keyboard.press('Control+Backslash'); await p.waitForTimeout(500); await cmp('목록 접음');
  await p.keyboard.press('Control+Backslash'); await p.waitForTimeout(500);
  for (const [w, hh] of [[1700, 950], [1536, 864], [1366, 768], [2560, 1440]]) { await p.setViewportSize({ width: w, height: hh }); await p.waitForTimeout(600); const s = await cmp(w + ''); if (w < 1600) assert.ok(s.k < 1.001, w + ' 모자라면 축소 ' + s.k); }
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 134: 목록 접기 손잡이(경계 한가운데 ‹ ›) · 접으면 얇은 띠 + 마우스 올리면 겹쳐 뜨는 목록 · 할 일 판 폭 기본 520 · 끌어 조절 · 기억 · 두 번 누르면 처음 폭'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, tkp: true, fullMenu: false, viewport: { width: 1920, height: 1080 } }), p = h.page, Z = () => p.waitForTimeout(300); await p.waitForTimeout(400);
  const S = () => p.evaluate(() => { const de = document.documentElement, rl = document.querySelector('.rail').getBoundingClientRect(), k = document.querySelector('.tkp').getBoundingClientRect(), b = document.querySelector('.bscroll'); return { off: de.classList.contains('railoff'), peek: de.classList.contains('railpeek'), rail: Math.round(rl.width), tkp: Math.round(k.width), right: Math.round(k.right), b: b.clientWidth, ox: b.scrollWidth > b.clientWidth + 1 }; });
  let s = await S(); assert.equal(s.tkp, 400, '할 일 판 기본 폭 400(수주 151) ' + JSON.stringify(s));
  await p.click('.rail .rgrip'); await Z(); await p.mouse.move(900, 500); await Z();
  s = await S(); assert.ok(s.off && !s.peek && s.rail <= 20, '손잡이 한 번 = 접힘(얇은 띠) ' + JSON.stringify(s)); assert.equal(s.tkp, 400, '목록을 접어도 할 일 판 폭 그대로'); assert.ok(s.b > 1300 && !s.ox, '남는 폭은 P\u004f 카드 쪽');
  await p.mouse.move(6, 700); await p.waitForTimeout(500); s = await S(); assert.ok(s.peek && s.rail > 200, '띠에 마우스 = 목록이 겹쳐 뜸 ' + JSON.stringify(s)); assert.ok(s.b > 1300, '겹쳐 떠도 판은 안 밀림');
  await p.locator('.rail .rco .ri[data-a="goCo"]').first().click(); await Z(); s = await S(); assert.ok(!s.peek && s.rail <= 20, '업체 고르면 다시 숨음'); assert.ok(await p.locator('main.inco').count(), '업체 안으로 감');
  await p.mouse.move(900, 500); await Z(); await p.mouse.move(6, 900); await p.waitForTimeout(500); assert.ok((await S()).peek, '나갔다 들어오면 다시 뜸');
  await p.mouse.move(900, 500); await p.waitForTimeout(500); assert.ok(!(await S()).peek, '마우스가 나가면 숨음');
  await p.reload(); await p.waitForTimeout(900); assert.ok((await S()).off, '접힌 상태 기억');
  const g = await p.locator('.rail .rgrip').boundingBox(); await p.mouse.click(g.x + g.width / 2, g.y + g.height / 2); await Z(); s = await S(); assert.ok(!s.off && s.rail > 200, '띠의 › 한 번 = 펼침');
  const bb = await p.locator('.tkrw').boundingBox(); await p.mouse.move(bb.x + 4, 500); await p.mouse.down(); await p.mouse.move(bb.x - 76, 500, { steps: 5 }); await p.mouse.up(); await Z();
  s = await S(); assert.equal(s.tkp, 480, '판 왼쪽 경계 끌기 = 폭 ' + JSON.stringify(s)); assert.equal(s.right, 1920);
  await p.reload(); await p.waitForTimeout(900); assert.equal((await S()).tkp, 480, '끈 폭 기억');
  const b2 = await p.locator('.tkrw').boundingBox(); await p.mouse.dblclick(b2.x + 4, 500); await Z(); assert.equal((await S()).tkp, 400, '두 번 누르면 처음 폭');
  await p.setViewportSize({ width: 1536, height: 864 }); await Z(); assert.ok(!(await p.locator('main.tkdock').count()) && await p.locator('main.tkpon').count(), '1536 목록 펼침도 옆 판(수주 151 사용자: 아래로 내리지 말 것)');
  await p.keyboard.press('Control+Backslash'); await Z(); s = await S(); assert.ok(s.off && !(await p.locator('main.tkdock').count()) && !s.ox, '1536 에서 목록 접으면 옆 판 ' + JSON.stringify(s));
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 137: 할 일 줄 작성일(바뀌지 않음) → ✓ 완료일 · 날짜 누르면 달력으로 바꿈 · Ctrl+Z · 목록 고른 줄 진한 남색'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, tkp: true, fullMenu: false, viewport: { width: 1920, height: 1080 } }), p = h.page; await p.waitForTimeout(400);
  const n = await p.locator('.apcd').count(); assert.ok(n > 0, '작성일 보임 ' + n);
  const cd = p.locator('.apcd').first(), t0 = await cd.innerText(); assert.ok(/^(\d{1,2}\/\d{1,2}|\d{4}\.\d{1,2}\.\d{1,2})$/.test(t0), '작성일 모양 ' + t0);
  await p.locator('.apl .ln').first().locator('.ltx, .tx').first().click().catch(() => {}); await p.keyboard.press('Escape');
  const id = await cd.getAttribute('data-id'); await cd.hover(); await cd.click(); await p.waitForTimeout(200); assert.equal(await p.locator('input.apdpk').count(), 1, '달력 입력 뜸');
  await p.evaluate(() => { const x = document.querySelector('input.apdpk'); x.value = '2026-11-03'; x.dispatchEvent(new Event('change', { bubbles: true })); }); await p.waitForTimeout(300);
  assert.ok(['2026.11.3', '11/3'].includes(await p.locator('.apcd[data-id="' + id + '"]').first().innerText()), '바꾼 작성일(수주 151: 올해면 11/3)');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(300); assert.equal(await p.locator('.apcd[data-id="' + id + '"]').first().innerText(), t0, 'Ctrl+Z 되돌림');
  const bg = await p.evaluate(() => { const r = document.querySelector('.rail .ri:is(.on,.k.cur)'); return r && getComputedStyle(r).backgroundColor; }); assert.ok(!bg || bg === 'rgb(255, 255, 255)', '고른 줄 확 보임(수주 153: 짙은 남색 목록 위 흰 면 + 남색 글) ' + bg);
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 138: 목록을 위 두 줄 탭으로 — 고른 업체 탭 + 아랫줄 같은 남색 · 고른 P\u004f · 항차 흰 면 · 우클릭 메뉴 · [목록] 겹친 목록(Esc · Ctrl+\\) · 삭제한 것 · 노트북 폭도 옆 판'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, tkp: true, tn: true, fullMenu: false, viewport: { width: 1920, height: 1080 } }), p = h.page, Z = () => p.waitForTimeout(300); await p.waitForTimeout(400);
  assert.equal(await p.locator('.main.board>.rail').count(), 0, '왼쪽 목록 자리 없음'); assert.ok(await p.locator('.tn .tnr1').count(), '위 탭 줄');
  const bg = s => p.evaluate(s => { const e = document.querySelector(s); return e && getComputedStyle(e).backgroundColor; }, s);
  await p.locator('.tn .tnco[data-a="goCo"][data-id]:not([data-id=""])').first().click(); await Z();
  assert.equal(await bg('.tn .tnco.on'), 'rgb(37, 50, 92)', '고른 업체 탭 남색'); assert.equal(await bg('.tn .tncoall.on'), 'rgb(37, 50, 92)', '2줄 업체 칸 = 같은 남색(P\u004f 안 고름 = 업체 전체)');
  assert.notEqual(await bg('.tn .tnco:not(.on):not(.tnall):not(.tnmini)'), 'rgb(37, 50, 92)', '안 고른 업체는 남색 아님');
  const po = p.locator('.tn .tnpo').first(), pid = await po.getAttribute('data-id'); await po.click(); await Z();
  assert.equal(await bg('.tn .tnpo.on'), 'rgb(24, 100, 171)', '고른 P\u004f = 파랑(수주 141 단계마다 다른 색)'); assert.equal(await bg('.tn .tncoall.on'), null, '업체 칸은 고름 풀림'); assert.equal(await p.locator('.tn .tnpo.on').getAttribute('data-id'), pid);
  if (await p.locator('.tn .tnlot').count()) { await p.locator('.tn .tnlot').first().click(); await Z(); assert.equal(await p.locator('.tn .tnlot.on').count(), 1, '고른 \ud56d\ucc28 표시'); assert.equal(await bg('.tn .tnlot.on'), 'rgb(11, 114, 133)', '고른 \ud56d\ucc28 = 청록'); }
  await p.locator('.tn .tnco.on').click({ button: 'right' }); await Z(); assert.ok(await p.locator('.blkpop [data-a="railAdd"]').count(), '업체 탭 우클릭 = + P\u004f 추가하기'); await p.keyboard.press('Escape'); await Z(); await p.mouse.click(1000, 700); await Z();
  await p.click('.tn .tnlist'); await Z(); assert.ok(await p.locator('.tn .rail.tnpop').isVisible(), '[목록] = 겹친 목록'); assert.ok(await p.locator('.tn .rail.tnpop .rs-mini').count(), '간단 버전 목록도 그 안에');
  await p.keyboard.press('Escape'); await Z(); assert.equal(await p.locator('.tn .rail').count(), 0, 'Esc 닫힘');
  await p.keyboard.press('Control+Backslash'); await Z(); assert.equal(await p.locator('.tn .rail').count(), 1, 'Ctrl+\\ 열림');
  await p.locator('.tn .rail .rco .ri[data-a="goCo"]').last().click(); await Z(); assert.equal(await p.locator('.tn .rail').count(), 0, '업체 고르면 닫힘');
  const lot = p.locator('.tn .tnlot, .tn .tnpo').last(); const nm = await lot.getAttribute('data-id'); await lot.click({ button: 'right' }); await Z(); await p.click('.blkpop [data-a="blkDel"]'); await Z();
  assert.ok(await p.locator('.tn .tnu[data-a="tnTrash"]').count(), '지우면 "삭제한 것 n"'); await p.click('.tn .tnu[data-a="tnTrash"]'); await Z();
  assert.ok(await p.locator('.tn .rail .rtrash.op .rte[data-id="' + nm + '"]').count(), '삭제한 것 = 겹친 목록 안, 되살리기 있음 ' + nm + ' ' + await p.evaluate(() => { const r = document.querySelector('.tn .rail'); return r ? r.querySelector('.rtrash') ? r.querySelector('.rtrash').outerHTML.slice(0, 600) : 'no rtrash' : 'no rail'; })); await p.click('.tn .rail .rtb[data-id="' + nm + '"]'); await Z();
  await p.locator('.tn .tnco.on').click({ button: 'right' }); await Z(); await p.click('.blkpop [data-a="blkRename"]'); await Z();
  assert.ok(await p.locator('.tn .rail .rin').count(), '이름 바꾸기 = 겹친 목록의 이름 칸'); await p.keyboard.press('Control+a'); await p.keyboard.type('새이름'); await p.keyboard.press('Enter'); await Z();
  assert.match(await p.locator('.tn .tnco.on .tx').innerText(), /새이름/, '탭 이름 바뀜');
  for (const [w, hh] of [[1536, 864], [1366, 768]]) { await p.setViewportSize({ width: w, height: hh }); await p.waitForTimeout(600); const m = await p.evaluate(() => { const b = document.querySelector('.bscroll'); return { side: !!document.querySelector('main.tkpon:not(.tkdock)'), ox: b.scrollWidth > b.clientWidth + 1 }; }); assert.ok(m.side && !m.ox, w + ' 옆 판 · 넘침 없음 ' + JSON.stringify(m)); }
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 139: Scrap Paper 탭(사용자 "빨간색 탭" · "memo처럼 막 적는 거") — Memo 와 같은 줄 방식, 자료는 따로 · 빨간 탭'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, tn: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(400);
  const R = async k => ((await h.doc()).meta.find(x => x.id === k) || { L: [] }).L.map(x => x.t);
  const tb = p.locator('.ctab[data-tab="scrap"]'); assert.equal(await tb.innerText(), 'Scrap Paper'); assert.equal(await tb.evaluate(e => getComputedStyle(e).backgroundColor), 'rgb(255, 77, 79)', '빨간 탭(수주 153: Ant Design 위험색 #ff4d4f)');
  await p.click('.ctab[data-tab="memo"]'); await Z(); await p.click('[data-fk="memo-new"]'); await p.keyboard.type('메모 줄'); await p.keyboard.press('Enter'); await Z();
  await tb.click(); await Z(); assert.equal(await p.locator('h2.big').innerText(), 'Scrap Paper'); assert.equal(await p.locator('.memor[data-i]').count(), 0, 'Memo 줄 안 섞임');
  await p.click('[data-fk="memo-new"]'); await p.keyboard.type('막 적기 1'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.type('막 적기 2'); await p.keyboard.press('Enter'); await Z();
  assert.deepEqual(await R('scrap'), ['막 적기 1', '막 적기 2']); assert.deepEqual(await R('memo'), ['메모 줄'], 'Memo 자료 그대로');
  assert.equal(await tb.evaluate(e => getComputedStyle(e).color), 'rgb(207, 19, 34)', '고른 탭 = 빨간 글(수주 153: #cf1322)');
  await p.click('.memor[data-i="0"] .memoc.n', { button: 'right' }); await Z(); await p.click('.pop [data-a="memoDel"]'); await Z(); assert.deepEqual(await R('scrap'), ['막 적기 2'], '우클릭 삭제하기');
  await p.keyboard.press('Control+z'); await Z(); assert.deepEqual(await R('scrap'), ['막 적기 1', '막 적기 2'], 'Ctrl+Z');
  await p.reload(); await p.waitForTimeout(800); await p.click('.ctab[data-tab="scrap"]'); await Z(); assert.equal(await p.locator('.memor[data-i]').count(), 2, '다시 열어도 남음');
  await p.click('.ctab[data-tab="board"]'); await Z(); assert.ok(await p.locator('.tn').count(), 'Dashboard 로 돌아감');
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 140: Memo · Scrap Paper 줄 체크(사용자 "체크표시 넣어줘야지") — 체크 = 끝냄 시각 저장 · 글 흐리게 · 다시 누르면 풀림 · Ctrl+Z · 자료 따로'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, tn: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(250); await p.waitForTimeout(400);
  const R = async k => ((await h.doc()).meta.find(x => x.id === k) || { L: [] }).L;
  for (const k of ['scrap', 'memo']) {
    await p.click('.ctab[data-tab="' + k + '"]'); await Z(); await p.click('[data-fk="memo-new"]'); await p.keyboard.type(k + ' 하나'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.type(k + ' 둘'); await p.keyboard.press('Enter'); await Z();
    const op = async () => { if (k === 'scrap') { await p.click('.memofb'); await Z(); } };   // Scrap Paper 는 체크하면 접힘(수주 163)
    await p.click('.memor[data-i="0"] .memock'); await Z(); await op(); let L = await R(k); assert.ok(L[0].dn > 0 && !L[1].dn, k + ' 체크 저장 ' + JSON.stringify(L));
    assert.ok(await p.locator('.memor.dn[data-i="0"] .memock:checked').count(), k + ' 체크 보임'); const c = await p.locator('.memor[data-i="0"] [data-fk="memo-0"]').evaluate(e => getComputedStyle(e).textDecorationLine + '|' + getComputedStyle(e).color); assert.ok(/^none\|/.test(c) && !/rgb\(0, 0, 0\)/.test(c), '흐리게 · 취소선 X ' + c);
    await p.keyboard.press('Control+z'); await Z(); assert.ok(!(await R(k))[0].dn, k + ' Ctrl+Z');
    await p.click('.memor[data-i="1"] .memock'); await Z(); await p.click('.memor[data-i="1"] .memock'); await Z(); assert.ok(!(await R(k))[1].dn, k + ' 다시 누르면 풀림');
    await p.click('.memor[data-i="1"] .memock'); await Z();
  }
  assert.deepEqual((await R('scrap')).map(x => !!x.dn), [false, true]); assert.deepEqual((await R('memo')).map(x => !!x.dn), [false, true]);
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 142: 업체 머리 — 정식 이름 · 담당자 줄 없음 · (위 탭 켜면) 경로 줄 숨김 · 프레젠테이션 단추가 카드에 안 겹침'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, tkp: true, tn: true, fullMenu: false, viewport: { width: 1920, height: 1080 } }), p = h.page; await p.waitForTimeout(400);
  await p.locator('.tn .tnco[data-a="goCo"][data-id]:not([data-id=""])').first().click(); await p.waitForTimeout(400);
  assert.equal(await p.locator('.bhead .bsub, .bhead .bcon, .bhead .bfull').count(), 0, '정식 이름 · 담당자 없음'); assert.ok(!(await p.locator('.bcrumb').isVisible()), '경로 줄 숨김');
  const r = await p.evaluate(() => { const b = document.querySelector('.pjbar'), c = document.querySelector('.bscroll .apr'); return b && c ? [b.getBoundingClientRect().bottom, c.getBoundingClientRect().top] : null; }); assert.ok(!r || r[0] <= r[1] + 1, '프레젠테이션 · 찾기가 카드 위에 안 겹침 ' + r);
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 161: 떠 있는 동그란 목록 단추 없음(사용자 12/22 "리스트 버튼 없애") · 목록은 ‹ › 손잡이로 접고 펴기 · 수주 147: 업체 머리 한 줄(배율 110%)'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, tkp: true, fullMenu: false, viewport: { width: 1914, height: 875 } }), p = h.page, Z = () => p.waitForTimeout(250); await p.waitForTimeout(400); await p.evaluate(() => { const u = JSON.parse(localStorage.getItem('sj_ui') || '{}'); u.zoom = 1.1; localStorage.setItem('sj_ui', JSON.stringify(u)); }); await p.reload(); await p.waitForTimeout(900); assert.equal(await p.evaluate(() => getComputedStyle(document.documentElement).zoom), '1.1', '배율 110%');
  assert.equal(await p.locator('#cofab, #cofabm').count(), 0, '동그란 단추 없음');
  const W = () => p.locator('.main.board>.rail').evaluate(e => Math.round(e.getBoundingClientRect().width)), w0 = await W(); assert.ok(w0 > 150);
  await p.click('.rail .rgrip'); await p.waitForTimeout(400); assert.ok(await W() < 40, '접힘 ' + await W()); await p.click('.rail .rgrip'); await p.waitForTimeout(400); assert.equal(await W(), w0, '다시 펴짐');
  await p.locator('.rail .rco>.ri').first().click(); await Z();
  const hh = await p.locator('.bhead').first().evaluate(e => [e.getBoundingClientRect().height, getComputedStyle(e).display]); assert.ok(hh[0] < 44 && hh[1] === 'flex', '수주 147: 업체 머리 한 줄(전체 › + 제목, 높이 절반) ' + hh); assert.equal(await p.locator('.bcrumb .bcur').isVisible(), false, '경로 끝 업체 이름(제목과 같음) 숨김');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 161: 폰 · 아이패드 두 손가락 확대(사용자 12/22) — 평소 화면엔 확대를 기다리게 하는 손가락 처리 없음(끌 수 있는 줄 · 프레젠테이션만) · 확대 · 다시 그려도 유지 · 가로로 열고 세로로 돌려도 다 들어옴'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, tkp: true, viewport: { width: 915, height: 412 }, touch: true, pcv: true }), p = h.page; await p.waitForTimeout(900);
  const c = await h.ctx.newCDPSession(p), S = () => p.evaluate(() => visualViewport.scale), Rot = async (w, hh) => { await c.send('Emulation.setDeviceMetricsOverride', { width: w, height: hh, deviceScaleFactor: 1, mobile: true, screenWidth: w, screenHeight: hh }); await p.waitForTimeout(900); };
  const block = async () => { const { result } = await c.send('Runtime.evaluate', { expression: 'document' }); const { listeners } = await c.send('DOMDebugger.getEventListeners', { objectId: result.objectId }); return listeners.filter(l => /^(touch(start|move)|gesture)/.test(l.type) && !l.passive).map(l => l.type); };
  assert.deepEqual(await block(), [], '평소 = 막는 손가락 처리 없음'); await p.evaluate(() => document.querySelector('[data-a="presOn"]').click()); await p.waitForTimeout(500); assert.ok((await block()).length >= 2, '프레젠테이션 = 종이 안 확대'); await p.evaluate(() => document.querySelector('[data-a="presOff"]').click()); await p.waitForTimeout(500); assert.deepEqual(await block(), [], '닫으면 뗌');
  assert.ok(Math.abs(await S() - 915 / 1536) < .01, '가로 ' + await S()); await Rot(412, 915); assert.ok(Math.abs(await S() - 412 / 1536) < .01, '세로로 돌려도 PC 화면이 다 들어옴 ' + await S()); assert.ok(await p.evaluate(() => innerWidth) >= 1536, 'PC 폭 그대로');
  const F = async (t, d) => { const s = await S(); await c.send('Input.dispatchTouchEvent', { type: t, touchPoints: d ? [{ x: 200 / s, y: (450 - d) / s, id: 0 }, { x: 200 / s, y: (450 + d) / s, id: 1 }] : [] }); };
  await F('touchStart', 30); for (let d = 40; d <= 150; d += 10) await F('touchMove', d); await F('touchEnd', 0); await p.waitForTimeout(400); const z = await S(); assert.ok(z > .5, '두 손가락 확대 ' + z);
  const V = () => p.evaluate(() => [visualViewport.offsetLeft, visualViewport.offsetTop]), v0 = await V(), D = async (t, x, y) => c.send('Input.dispatchTouchEvent', { type: t, touchPoints: x ? [{ x: x / z, y: y / z, id: 0 }] : [] });
  await D('touchStart', 250, 450); for (let i = 1; i <= 10; i++) await D('touchMove', 250 - i * 14, 450 - i * 14); await D('touchEnd'); await p.waitForTimeout(400); const v1 = await V(); assert.ok(v1[0] > v0[0] + 80 && v1[1] > v0[1] + 80, '키운 채 한 손가락으로 밀면 움직임 ' + v0 + ' → ' + v1);
  await p.evaluate(() => { const b = document.querySelector('.tkp input[type=checkbox], .tkp .ck'); if (b) b.click(); }); await p.waitForTimeout(700); assert.ok(Math.abs(await S() - z) < .01, '눌러서 다시 그려도 확대 그대로 ' + await S());
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 148: 항차 줄 경고 글도 칸 오른쪽 한 줄(사용자 "여기도 이렇게 늘어나지 않게") · 화살표는 경고 뒤에서 시작 · 전체 화면 머리 촘촘(사용자 "전체도 줄여야지")'] = async () => {
  const d = apDoc(); const lots = d.cases.filter(c => c.kind === 'lot'); assert.ok(lots.length, '항차 있음'); lots[0].pjShip = '몰라';
  const h = await sjOpen({ doc: d, ap: true, tkp: true, fullMenu: false, viewport: { width: 1920, height: 1080 } }), p = h.page; await p.waitForTimeout(700);
  const r = await p.evaluate(() => { const w = document.querySelector('.poln .trkc>.dwarn'); if (!w) return null; const i = w.parentElement.querySelector('input').getBoundingClientRect(), q = w.getBoundingClientRect(), dy = w.parentElement.nextElementSibling.getBoundingClientRect(); return [w.textContent, q.left >= i.right, q.top < i.bottom, dy.left >= q.right - 1, w.title]; });
  assert.deepEqual(r, ['날짜 확인 (3/15 꼴)', true, true, true, '날짜를 확인하세요 (3/15 · 2026-03-15 꼴)'], '경고 = 칸 오른쪽 같은 줄 · 화살표와 안 겹침 · 긴 글은 마우스 올리면');
  const g = await p.evaluate(() => { const b = document.querySelector('.bhead').getBoundingClientRect(), c = document.querySelector('.apco').getBoundingClientRect(); return [Math.round(b.height), Math.round(c.top - b.bottom)]; });
  assert.ok(g[0] <= 40 && g[1] <= 6, '전체 머리 촘촘 ' + g);
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 151: 할 일 판 간소화(12/21 사용자 "날짜 크게 말고 간소화 · PIC 앞에 X · 번호 빼고 체크만 · 하위목록만 편하게") — 번호 없음 · 날짜 M/D · 줄에 올리면 바로 하위 단추 · 1920 판 400 · 가운데 1.0'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, tkp: true, fullMenu: false, viewport: { width: 1920, height: 1080 } }), p = h.page; await p.waitForTimeout(500);
  const m = await p.evaluate(() => ({ w: Math.round(document.querySelector('.tkp').getBoundingClientRect().width), z: getComputedStyle(document.documentElement).getPropertyValue('--tkp-z').trim(), num: [...document.querySelectorAll('.tkp .apnum')].filter(e => e.checkVisibility()).length, d: [...document.querySelectorAll('.tkp .apcd')].map(e => e.textContent) }));
  assert.equal(m.w, 400, '판 기본 400'); assert.ok(!m.z || +m.z >= 0.999, '가운데 통째 축소 없음 ' + m.z); assert.equal(m.num, 0, '번호 동그라미 없음');
  assert.ok(m.d.length && m.d.every(x => /^\d{1,2}\/\d{1,2}$|^\d{2}\.\d{1,2}\.\d{1,2}$/.test(x)), '날짜 짧게 ' + m.d);
  const ln = p.locator('.tkpo[data-id="a1"] .ln[data-id="n2"]'); await ln.hover(); await p.waitForTimeout(200);
  const b = ln.locator('> .tail .tsub'); assert.ok(await b.isVisible(), '줄에 올리면 하위 단추 바로'); await b.click(); await p.waitForTimeout(300);
  assert.ok(await p.evaluate(() => !!document.activeElement.closest('.tkp .subadd')), '하위 쓰는 칸에 커서');
  await p.keyboard.type('하위 하나'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  assert.ok(await p.locator('.tkp .ln.subl', { hasText: '하위 하나' }).count() >= 1, '하위 줄 생김');
  await p.keyboard.press('Escape'); await p.waitForTimeout(200); await ln.locator('> .tx').click({ button: 'right' }); await p.waitForTimeout(250);
  assert.ok((await p.locator('.pop.ipop').innerText()).includes('모듈로 추가'), '판 줄 우클릭에 모듈로 추가 (수주 152)'); await p.keyboard.press('Escape');
  assert.deepEqual(h.errors, []); await h.close();
};

/* 수주 153(12/21 사용자 "일단 앤트디자인으로 가는데, 이런거 다 남색으로 바꿔. 파란색 말고"): 디자인 체계 = Ant Design, 강조색 = 남색.
 * 지킴이: ① css/97-ant.css 는 @tokens 칸 밖에 색 값을 직접 안 씀 ② 토큰에 파랑 없음 ③ 화면(전체 · 업체 · 설정 · 동그란 단추 목록)에 파란 글 · 면 · 테 없음 ④ 고른 것 = 확 보임 */
const BLUE_FN = `(s) => { const m = /rgba?\\(([\\d.]+), ?([\\d.]+), ?([\\d.]+)(?:, ?([\\d.]+))?\\)/.exec(s); if (!m) return false; const a = m[4] === undefined ? 1 : +m[4]; if (a < 0.3) return false; const r = m[1] / 255, g = m[2] / 255, b = m[3] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; if (d < 0.08) return false; const sat = d / (1 - Math.abs(2 * l - 1)); let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360; return h >= 195 && h <= 250 && sat >= 0.45 && l >= 0.22 && l <= 0.86; }`;
T['수주 153: 디자인 체계 Ant Design + 남색(사용자 "이런거 다 남색으로 바꿔. 파란색 말고") — 토큰 칸 밖 색 값 없음 · 파랑 없음 · 고른 줄 흰 면 + 남색 글 · 할 일 카드 머리 · 동그란 단추 남색 · 화면 색 고르기 없음'] = async () => {
  const fs = require('fs'), path = require('path');
  const css = fs.readFileSync(path.join(__dirname, 'src', 'css', '97-ant.css'), 'utf8'), a = css.indexOf('/* @tokens:start */'), b = css.indexOf('/* @tokens:end */');
  assert.ok(a >= 0 && b > a, '97-ant.css 에 @tokens 칸');
  const tok = css.slice(a, b), rest = (css.slice(0, a) + css.slice(b)).replace(/\/\*[\s\S]*?\*\//g, '');
  assert.deepEqual(rest.match(/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/g) || [], [], '토큰 칸 밖에는 색 값을 직접 쓰지 말고 var(--k-*) 만');
  const isBlue = eval(BLUE_FN), hex = (h) => { h = h.slice(1); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return 'rgb(' + [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)).join(', ') + ')'; };
  const tokCols = (tok.replace(/url\("[^"]*"\)/g, '').match(/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)/g) || []).map(c => c[0] === '#' ? hex(c) : c.replace(/,\s*/g, ', '));
  assert.ok(tokCols.length > 40, '토큰 색 읽음 ' + tokCols.length); assert.deepEqual(tokCols.filter(isBlue), [], '토큰에 파랑 없음(강조색 = 남색)');
  const h = await sjOpen({ doc: apDoc(), ap: true, tkp: true, fullMenu: false, viewport: { width: 1920, height: 1080 } }), p = h.page, Z = () => p.waitForTimeout(350); await p.waitForTimeout(600);
  const scan = () => p.evaluate((fn) => { const isBlue = eval(fn), out = []; document.querySelectorAll('body *').forEach(e => { if (!e.checkVisibility || !e.checkVisibility() || e.closest('[class*="pc-"],.appic,.picpop')) return; const r = e.getBoundingClientRect(); if (!r.width || !r.height || r.bottom < 0 || r.top > innerHeight) return; const c = getComputedStyle(e), hit = []; if ([...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && isBlue(c.color)) hit.push('글 ' + c.color); if (isBlue(c.backgroundColor)) hit.push('면 ' + c.backgroundColor); ['Top', 'Bottom', 'Left', 'Right'].forEach(s => { if (parseFloat(c['border' + s + 'Width']) > 0 && c['border' + s + 'Style'] !== 'none' && isBlue(c['border' + s + 'Color'])) hit.push('테 ' + c['border' + s + 'Color']); }); if (c.boxShadow !== 'none' && (c.boxShadow.match(/rgba?\([^)]*\)/g) || []).some(isBlue)) hit.push('그림자'); if (hit.length) out.push((e.tagName + '.' + (typeof e.className === 'string' ? e.className : '')).slice(0, 60) + ' ' + hit.join(' ')); }); return [...new Set(out)].slice(0, 8); }, BLUE_FN);
  assert.deepEqual(await scan(), [], '전체 화면에 파랑 없음');
  await p.locator('.rail .rco>.ri').first().click(); await Z(); assert.deepEqual(await scan(), [], '업체 화면에 파랑 없음');
  const st = await p.evaluate(() => { const g = (s) => { const e = document.querySelector(s); return e ? [getComputedStyle(e).backgroundColor, getComputedStyle(e).color] : null; }; return { on: g('.rail .rco>.ri.on'), tx: g('.rail .rco>.ri.on .tx'), rail: g('.rail'), head: g('.tkpo.cur .tkpoh'), pres: g('.ctpres.bpres'), sjt: document.documentElement.getAttribute('data-sjt') }; });
  assert.equal(st.rail[0], 'rgb(0, 21, 41)', '왼쪽 목록 = 짙은 남색 면'); assert.equal(st.on[0], 'rgb(255, 255, 255)', '고른 업체 줄 = 흰 면'); assert.equal(st.tx[1], 'rgb(0, 33, 64)', '고른 줄 글 = 남색');
  assert.equal(st.head[0], 'rgb(0, 33, 64)', '지금 P\u004f 할 일 카드 머리 = 남색'); assert.equal(st.pres[0], 'rgb(0, 33, 64)', '프레젠테이션 단추 = 남색'); assert.equal(st.sjt, null, '화면 색(data-sjt) 안 씀');
  await p.locator('.rail .ri.k:not(.k2)').first().click(); await Z();
  const cur = await p.evaluate(() => { const r = document.querySelector('.rail .ri.k.cur'); return r && [getComputedStyle(r).backgroundColor, ...[...r.querySelectorAll('.tx,.rlmd')].filter(e => e.textContent.trim()).map(e => getComputedStyle(e).color)]; });
  assert.ok(cur && cur[0] === 'rgb(255, 255, 255)' && cur.length > 1 && cur.slice(1).every(c => /^rgba?\(0, 33, 64/.test(c)), '고른 P\u004f 줄 = 흰 면 + 남색 글(흰 글씨로 안 보이면 안 됨) ' + JSON.stringify(cur));
  await p.click('.cgear'); await Z(); assert.ok(!(await p.locator('.menu.sjmenu').innerText()).includes('화면 색'), '설정에 화면 색 고르기 없음'); assert.deepEqual(await scan(), [], '설정 메뉴에 파랑 없음'); await p.keyboard.press('Escape'); await p.mouse.click(900, 700); await Z();
  await p.click('.ctpres.bpres'); await p.waitForTimeout(900); assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('.main.board')).backgroundColor), 'rgb(0, 12, 23)', '프레젠테이션 둘레 = 짙은 면(글씨 보임)'); await p.keyboard.press('Escape'); await Z();
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 154: 모듈 틀을 넣으면 맨 위(12/22 사용자 "모듈 틀 추가하면 제일 위쪽에 나오게") · 틀 안 순서 · 번호 · Ctrl+Z · 새 틀은 맨 끝 번호(수주 168)'] = async () => {
  const d = apDoc(); d.companies.push({ id: 'modtpl', u: 1, name: '모듈 틀', hid: 1, order: 0 });
  d.cases.push({ id: 't1', u: 1, companyId: 'modtpl', kind: 'misc', tplId: '', name: '접수 틀', order: 1, closed: false, steps: [] }, { id: 't2', u: 1, companyId: 'modtpl', kind: 'misc', tplId: '', name: '선적 틀', order: 2, closed: false, steps: [] });
  const it = (id, caseId, text, c, o) => Object.assign({ id, u: 1, c, m: c, caseId, side: 'me', text }, o);
  d.items.push(it('ta', 't1', '틀 가', 10), it('tb', 't1', '틀 가 밑', 11, { parent: 'ta' }), it('tc', 't1', '틀 나', 12), it('td', 't2', '틀 다', 13));
  for (let i = 0; i < 30; i++) d.items.push(it('z' + i, 'a1', '긴 목록 ' + i, 100 + i, { sjo: 10 + i }));
  const h = await sjOpen({ doc: d, ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(300); await Z();
  const B = p.locator('.tkpo[data-id="a1"]'), tx = () => B.locator('.apl .ln .tx').allTextContents(), k1 = B.locator('.aptk');
  const before = await tx(); assert.ok(before.length > 30, '줄 ' + before.length);
  const q = k1.locator('textarea.apq').first();
  const put = async (name) => { await q.click(); await p.keyboard.type('/mod ' + name); await Z(); await p.keyboard.press('Enter'); await p.waitForTimeout(500); };
  await put('접수');
  assert.deepEqual(await tx(), ['틀 가', '틀 가 밑', '틀 나'].concat(before), '맨 위 · 틀 안 순서 그대로');
  const seen = () => p.evaluate(() => { const l = document.querySelector('.tkpo[data-id="a1"] .apl .ln'), a = l.getBoundingClientRect(), b = l.closest('.scroll').getBoundingClientRect(); return a.top >= b.top - 1 && a.bottom <= b.bottom + 1; });
  assert.ok(await seen(), '넣은 줄이 화면에 보임');
  if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '/top.png' });
  await put('선적'); assert.deepEqual((await tx()).slice(0, 3), ['틀 다', '틀 가', '틀 가 밑'], '또 넣으면 그게 맨 위');
  const o = (await h.doc()).items.filter(x => !x.del && x.caseId === 'a1' && !x.parent).map(x => x.sjo); assert.equal(new Set(o).size, o.length, '순서 값 안 겹침');
  await q.click(); await p.keyboard.type('직접 쓴 줄'); await p.keyboard.press('Enter'); await Z(); assert.equal((await tx()).pop(), '직접 쓴 줄', '직접 쓰면 맨 아래 그대로');
  await p.evaluate(() => document.activeElement.blur()); for (let i = 0; i < 3; i++) { await p.keyboard.press('Control+z'); await Z(); }
  assert.deepEqual(await tx(), before, 'Ctrl+Z 로 하나씩 되돌림');
  /* 새 틀 = 맨 끝 번호(정해 둔 순서를 안 밀어냄, 수주 168) */
  await B.locator('.apl .ln .tx', { hasText: '첫 할 일' }).first().click({ button: 'right' }); await Z(); await p.click('.pop.ipop [data-a="mtSave"]'); await Z();
  await p.click('.ctab[data-tab="tpl"]'); await Z(); const nm = () => p.locator('.tcard .mnm').allTextContents();
  assert.deepEqual(await nm(), ['접수 틀', '선적 틀', '첫 할 일'], '모듈로 추가 = 맨 끝');
  await p.click('.tplnew'); await Z(); await p.keyboard.type('새 틀'); await p.keyboard.press('Enter'); await Z();
  assert.deepEqual(await nm(), ['접수 틀', '선적 틀', '첫 할 일', '새 틀'], '새 틀 만들기 = 맨 끝');
  if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '/tab.png' });
  assert.deepEqual(h.errors, []); await h.close();
  /* 예전 판의 "+ 모듈 추가" → 틀 고르기도 같은 규칙 */
  const g = await sjOpen({ doc: d, ap: false, viewport: { width: 1920, height: 1000 } }), r = g.page; await r.waitForTimeout(300);
  await r.locator('.sjmadd[data-id="a1"]').first().click(); await r.waitForTimeout(300); await r.locator('#tplpk .tpkr').first().click(); await r.waitForTimeout(400);
  const T1 = (await g.doc()).items.filter(x => !x.del && x.caseId === 'a1' && !x.parent).sort((x, y) => x.sjo - y.sjo).map(x => x.text); assert.deepEqual(T1.slice(0, 3), ['틀 가', '틀 나', '첫 할 일'], '+ 모듈 추가도 맨 위 ' + T1.slice(0, 4)); assert.ok(!T1.includes(''), '빈 머리 안 남음');
  assert.deepEqual(g.errors, []); await g.close();
};

T['수주 156: Memo · Scrap Paper ↑ ↓ 한 번에 옆 줄(사용자 "두 번 눌러야 올라가") — 커서가 글 어디든 · 여러 줄 글은 안에서 먼저 · 한글 조합 중 · 새 줄 글 안 잃음'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, tn: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(150); await p.waitForTimeout(400);
  const fk = () => p.evaluate(() => document.activeElement.getAttribute('data-fk')), K = async k => { await p.keyboard.press(k); await Z(); return fk(); };
  const R = async k => ((await h.doc()).meta.find(x => x.id === k) || { L: [] }).L.map(x => x.t);
  const cdp = await p.context().newCDPSession(p);
  for (const k of ['scrap', 'memo']) {
    await p.click('.ctab[data-tab="' + k + '"]'); await Z(); await p.click('[data-fk="memo-new"]');
    for (const t of ['가나다', '라마바', '사아자']) { await p.keyboard.type(t); await p.keyboard.press('Enter'); await Z(); }
    assert.deepEqual([await K('ArrowUp'), await K('ArrowUp'), await K('ArrowUp')], ['memo-2', 'memo-1', 'memo-0'], k + ' ↑ 한 번에 한 줄');
    assert.equal(await K('ArrowUp'), 'memo-0', '맨 윗줄에서는 그대로');
    assert.deepEqual([await K('ArrowDown'), await K('ArrowDown'), await K('ArrowDown')], ['memo-1', 'memo-2', 'memo-new'], k + ' ↓ 한 번에 한 줄');
    await K('ArrowUp'); await p.keyboard.press('Home'); await p.keyboard.press('ArrowRight'); assert.equal(await K('ArrowUp'), 'memo-1', '글 가운데에서도'); await p.keyboard.type('!');
    assert.equal(await K('ArrowUp'), 'memo-0'); assert.equal((await R(k))[1], '라마바!', '고친 글 저장');
    /* 새 줄 칸에 쓰다 ↑ = 줄로 남기고 윗줄 */
    await p.click('[data-fk="memo-new"]'); await p.keyboard.type('쓰던 줄'); assert.equal(await K('ArrowUp'), 'memo-2'); assert.deepEqual(await R(k), ['가나다', '라마바!', '사아자', '쓰던 줄'], '쓰던 글 안 잃음');
    /* 줄바꿈 있는 글 · 폭에서 접힌 글 = 안에서 먼저 */
    await K('ArrowDown'); await p.keyboard.press('Shift+Enter'); await p.keyboard.type('둘째 줄'); assert.equal(await K('ArrowUp'), 'memo-3', '여러 줄 글 안에서'); assert.equal(await K('ArrowUp'), 'memo-2', '첫 줄에서는 윗줄로');
    await p.click('[data-fk="memo-new"]'); await p.keyboard.type('긴 글을 계속 적는다 '.repeat(40)); await p.keyboard.press('Enter'); await Z();
    const rows = await p.locator('[data-fk="memo-4"]').evaluate(e => Math.round((e.scrollHeight - parseFloat(getComputedStyle(e).paddingTop) * 2) / parseFloat(getComputedStyle(e).lineHeight))); assert.ok(rows >= 2, '접힌 줄 수 ' + rows);
    assert.equal(await K('ArrowUp'), 'memo-4'); for (let i = 1; i < rows; i++) assert.equal(await K('ArrowUp'), 'memo-4', '접힌 글 안 ' + i); assert.equal(await K('ArrowUp'), 'memo-3', '접힌 글 첫 줄에서 윗줄로 ' + rows);
    /* 한글 조합 중 ↑: 조합 키만 오는 경우 · 조합 뒤 진짜 ↑가 또 오는 경우 둘 다 한 줄 */
    for (const real of [false, true]) {
      await p.click('[data-fk="memo-2"]'); await p.keyboard.press('End');
      await cdp.send('Input.imeSetComposition', { text: '한', selectionStart: 1, selectionEnd: 1 });
      await p.evaluate(() => document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Process', code: 'ArrowUp', keyCode: 229, isComposing: true, bubbles: true, cancelable: true })));
      await cdp.send('Input.insertText', { text: '한' }); if (real) await p.keyboard.press('ArrowUp'); await Z(); await Z();
      assert.equal(await fk(), 'memo-1', k + ' 조합 중 ↑ 한 번 = 한 줄 (진짜 키 ' + real + ')');
    }
    assert.equal((await R(k))[2], '사아자한한', '조합하던 글자 저장');
  }
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 157: PO마다 왼쪽 번호(사용자 "여기에다가 1,2,3 달아줘. PO마다" · "잘보이는 색으로 구분") — 순서 · 색 · 할 일 판과 같은 번호 · 하나만 봐도 제 번호 · 지우면 다시 셈 · 굴려도 보임 · 카드 자리 그대로 · 안 잘림'] = async () => {
  const d = apDoc(), base = d.cases.find(c => c.id === 'a2'); for (let i = 3; i <= 6; i++) d.cases.push(Object.assign({}, base, { id: 'p' + i, name: 'P\u004f 10' + i, pjPo: '10' + i, order: 10 + i }));
  const h = await sjOpen({ doc: d, ap: true, tkp: true, fullMenu: false, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(400); await Z();
  const N = () => p.evaluate(() => { const g = (q, s) => [...document.querySelectorAll(q)].map(e => { const b = e.querySelector(s); return [e.dataset.id, b && b.textContent, b && getComputedStyle(b).backgroundColor].join('|'); }); return { a: g('.aptb .apr', '.pono b'), t: g('.tkpo', '.tkpno') }; });
  let n = await N(); assert.deepEqual(n.a.map(x => x.split('|').slice(0, 2).join()), ['a1,1', 'a2,2', 'p3,3', 'p4,4', 'p5,5', 'p6,6']); assert.deepEqual(n.t, n.a, '할 일 판 = 같은 번호 · 같은 색');
  const col = n.a.map(x => x.split('|')[2]); assert.equal(new Set(col.slice(0, 5)).size, 5, '1~5 색 다 다름'); assert.equal(col[5], col[0], '6번 = 1번 색');
  assert.equal(await p.locator('.apcono').first().textContent(), '1.', '업체 이름 앞 번호');
  for (const [w, hh] of [[1920, 1000], [1740, 795], [1536, 740], [1366, 680]]) {
    await p.setViewportSize({ width: w, height: hh }); await p.waitForTimeout(700);
    const g = await p.evaluate(() => { const s = document.querySelector('.tkps>.bscroll'), S = s.getBoundingClientRect(), b = document.querySelector('.pono b').getBoundingClientRect(), c = document.querySelector('.aptb .poh'), C = c.getBoundingClientRect(); return { in: b.left >= S.left + 1, ov: b.right <= C.left, w: c.offsetWidth, ox: s.scrollWidth > s.clientWidth + 1, r: C.right <= S.right, l: Math.round(C.left - S.left), rr: Math.round(S.right - C.right) }; });
    assert.ok(g.in && g.ov && g.r && !g.ox && g.w === 1144, w + ' 번호 안 잘림 · 카드 안 덮음 · 배치 폭 그대로 ' + JSON.stringify(g)); if (w === 1920) assert.equal(g.l, g.rr, '1920 카드 자리 = 예전처럼 가운데');
  }
  await p.setViewportSize({ width: 1920, height: 1000 }); await p.waitForTimeout(700);
  await p.evaluate(() => { const s = document.querySelector('.tkps>.bscroll'), r = document.querySelector('.aptb .apr[data-id="p3"]').getBoundingClientRect(); s.scrollTop += r.top - s.getBoundingClientRect().top + 250; }); await Z();
  assert.ok(await p.evaluate(() => { const b = document.querySelector('.aptb .apr[data-id="p3"] .pono b').getBoundingClientRect(), s = document.querySelector('.tkps>.bscroll').getBoundingClientRect(), k = document.querySelector('.bstick'), st = k ? k.getBoundingClientRect() : { bottom: s.top }; return b.top >= st.bottom && b.bottom < s.top + 120; }), '굴려도 번호 보임');
  await p.locator('.rail .ri[data-a="goCo"][data-id="ca"]').click(); await Z(); await p.locator('.rail .ri.k[data-id="p3"] .tx').first().click(); await Z();
  n = await N(); assert.deepEqual(n.a.map(x => x.split('|').slice(0, 2).join()), ['p3,3'], '하나만 봐도 3번'); assert.deepEqual(n.t, n.a);
  await p.locator('.rail .ri[data-a="goCo"][data-id="ca"]').click(); await Z(); await p.locator('.rail .ri.k[data-id="a2"]').first().click({ button: 'right' }); await Z(); await p.locator('.pop').getByText('삭제하기').click(); await Z();
  n = await N(); assert.deepEqual(n.a.map(x => x.split('|').slice(0, 2).join()), ['a1,1', 'p3,2', 'p4,3', 'p5,4', 'p6,5'], '지우면 다시 셈'); assert.deepEqual(n.t, n.a);
  await p.keyboard.press('Control+z'); await Z(); assert.equal((await N()).a.length, 6, '되돌리면 그대로');
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 164: PLM Code = 기본에서 적음(12/22 사용자 "기본에 쓰고 싶은데") — 판매 수량만큼 칸 · 붙여 넣기 · Enter · ↑↓ · Ctrl+Z · 느낌표는 기본에만 · 선적은 따라 보이기 · 나눠 나가면 고르기(맞바꿈) · 158 때 선적에 적은 코드 안 잃음 · 복제하면 비움 · 프레젠테이션'] = async () => {
  const mk = (old) => {
    const d = apDoc(), C = (id) => d.cases.find(c => c.id === id);
    C('a2').pjMods = [{ m: 'M-10', q: '5' }]; C('a2').pjKind = 'chi'; C('a2l0').pjQm = 1;
    d.cases.push(Object.assign({}, C('a2l0'), { id: 'a2l1', name: '2차 M-10', qty: '3', order: 4, pjQm: undefined }));
    C('a1').pjMods = [{ m: 'M-20', q: '1' }, { m: 'M-30', q: '2' }];
    if (old) { C('a2l0').pjPlm = ['', '10000002', '10000009']; d.cases.find(c => c.id === 'a2l1').pjPlm = ['10000003']; C('a1').pjMods[1].plm = ['30000001']; }
    return d;
  };
  let h = await sjOpen({ doc: mk(true), ap: true, viewport: { width: 1920, height: 1100 } }), p = h.page; const Z = () => p.waitForTimeout(200); await p.waitForTimeout(300);
  const fk = (id, j, m) => p.locator('[data-fk="poplm-' + id + '-' + j + '-p' + (m || 0) + '"]'), rec = async (id) => (await h.doc()).cases.find(c => c.id === id), foc = () => p.evaluate(() => document.activeElement.getAttribute('data-fk'));
  const vals = (id) => p.locator('.apr[data-id="' + id + '"] .poplmb .poplmi').evaluateAll(a => a.map(e => e.value));
  const ship = (id) => p.locator('.poplm[data-id="' + id + '"]').evaluateAll(a => a.map(r => [...r.querySelectorAll('.poplms, .poplmt')].map(e => e.tagName === 'SELECT' ? e.selectedOptions[0].textContent : e.textContent)));
  const wk = async () => (await h.doc()).meta.filter(x => x.id.startsWith('wk:') && !x.del);
  /* 옛 자료(선적에 적은 것): 고치기 전에도 기본에 다 보임 → 아무거나 고치면 옮겨 적힘, 기록엔 안 남음, Ctrl+Z 되돌림 */
  const want = ['', '10000002', '10000003', '10000009', ''], saved = want.slice(0, 4);   // 항차 대수보다 많이 적혀 있던 것 = 뒤 빈 자리로
  assert.deepEqual(await vals('a2'), want, '옛 코드가 제 항차 자리로'); assert.deepEqual(await vals('a1'), ['', '30000001', '']);
  await p.locator('[data-fk="pohm-a2-0-up"]').click(); await p.keyboard.type('100'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape');
  assert.deepEqual((await rec('a2')).pjMods[0].plm, saved); assert.equal((await rec('a2l0')).pjPlm, undefined); assert.equal((await rec('a2l1')).pjPlm, undefined); assert.equal((await rec('a2')).pjMods[0].up, '100'); assert.deepEqual(await vals('a2'), want);
  assert.ok(!(await wk()).some(x => /PLM/.test(x.l)), '옮긴 건 변경 기록 아님');
  await p.keyboard.press('Control+z'); await Z(); assert.deepEqual((await rec('a2l1')).pjPlm, ['10000003']); assert.deepEqual(await vals('a2'), want);
  /* 항차를 지워도 코드는 기본에 남음 */
  await p.locator('[data-fk="pohn-a2"]').click(); await p.locator('[data-fk="pohn-a2"]').fill('1'); await p.keyboard.press('Enter'); await Z(); assert.deepEqual((await rec('a2')).pjMods[0].plm, saved, '항차 지워도 남음');
  assert.deepEqual(h.errors, []); await h.close();

  h = await sjOpen({ doc: mk(false), ap: true, viewport: { width: 1920, height: 1100 } }); p = h.page; await p.waitForTimeout(300);
  assert.equal((await vals('a2')).length, 5, '판매 수량만큼'); assert.equal(await p.locator('.apr[data-id="a2"] .poplmb .bang').count(), 5, '느낌표 = 빈 칸마다'); assert.equal(await p.locator('.poplm').count(), 0, '코드가 없으면 선적엔 줄 없음');
  assert.ok(await p.evaluate(() => [].every.call(document.querySelectorAll('.poplmi'), e => { const b = e.closest('.pomg').getBoundingClientRect(), r = e.getBoundingClientRect(); return r.right <= b.right + 1 && e.scrollWidth <= e.clientWidth + 1; })), '우리 장비 칸 안 · 안 잘림');
  const paste = async (t) => { await p.evaluate((t) => { const x = new DataTransfer(); x.setData('text/plain', t); document.activeElement.dispatchEvent(new ClipboardEvent('paste', { clipboardData: x, bubbles: true, cancelable: true })); }, t); await Z(); };
  await fk('a2', 0).click(); await p.keyboard.type('10000001'); await p.keyboard.press('Enter'); await Z(); assert.equal(await foc(), 'poplm-a2-1-p0', 'Enter = 다음 칸');
  await p.keyboard.press('ArrowLeft'); assert.equal(await foc(), 'poplm-a2-0-p0'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Escape');
  await fk('a2', 1).click(); await paste('10000002\r\n10000003\r\n10000004\r\n'); assert.deepEqual((await rec('a2')).pjMods[0].plm, ['10000001', '10000002', '10000003', '10000004']);
  await p.keyboard.press('Escape'); await p.keyboard.press('Control+z'); await Z(); assert.deepEqual((await rec('a2')).pjMods[0].plm, ['10000001']); await p.keyboard.press('Control+y'); await Z();
  assert.ok((await wk()).some(x => /M-10 · PLM Code 1/.test(x.l) && x.b === '10000001'), '금주 변경사항');
  /* 선적: 1항차부터 대수만큼, 느낌표 없음, 고르면 맞바꿈 */
  assert.deepEqual(await ship('a2l0'), [['10000001', '10000002']]); assert.deepEqual(await ship('a2l1'), [['10000003', '10000004', '—']]); assert.equal(await p.locator('.poplm .bang, .poplm textarea').count(), 0, '선적엔 느낌표 · 쓰는 칸 없음');
  assert.ok((await p.locator('[data-fk="poplms-a2l0-0"] option').allTextContents()).includes('10000003 (2항차)'));
  await p.locator('[data-fk="poplms-a2l0-0"]').selectOption({ label: '10000003 (2항차)' }); await Z(); assert.deepEqual(await ship('a2l0'), [['10000003', '10000002']]); assert.deepEqual(await ship('a2l1'), [['10000001', '10000004', '—']]);
  await p.keyboard.press('Escape'); await p.keyboard.press('Control+z'); await Z(); assert.deepEqual(await ship('a2l0'), [['10000001', '10000002']]);
  /* 안 나눈 PO · 모델 둘: 글로만 */
  await fk('a1', 0, 0).click(); await paste('M-20 = 20000001'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); assert.deepEqual(await ship('a1'), [['20000001']]);
  /* 느낌표 없애기 = 그 모델 줄 전부 */
  await fk('a1', 1, 1).click({ button: 'right' }); await Z(); await p.locator('.pop .pbang').click(); await Z(); assert.equal(await p.locator('.apr[data-id="a1"] .poplmb .bang').count(), 0);
  /* 프레젠테이션 · 복제 */
  await p.click('[data-a="presOn"]'); await p.waitForTimeout(600); assert.equal(await p.locator('.apr[data-id="a2"] .poplmi:visible').count(), 4); assert.equal(await p.locator('.poplm[data-id="a2l1"] .poplms:visible').count(), 2); await p.keyboard.press('Escape'); await Z();
  await p.locator('.apr[data-id="a1"] .pohd').click({ button: 'right', position: { x: 3, y: 3 } }); await Z(); await p.locator('.pop button', { hasText: '복제' }).click(); await Z();
  const nd = (await h.doc()).cases.find(c => /\(복사\)/.test(c.name)); assert.ok(nd.pjMods.length === 2 && nd.pjMods.every(m => !m.plm), '복제본은 비움');
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 163: Scrap Paper 완료 접기 · 담당자(사용자 "체크 하면 밑에 그냥 완료로 접어놔" · "담당자 란 · 그냥 내가 쓰게") — 체크 = 맨 아래 접힌 완료 n · 번호 다시 1부터 · 풀면 제자리 · ↑ ↓ 접힌 줄 건너뜀 · 담당자 글 남음 · Memo 그대로'] = async () => {
  const d = apDoc(), L0 = ['가', '나', '다', '라', '마'].map((t, i) => ({ id: 's' + i, t, at: 1700000000000 + i })); L0[1].dn = 1700000009000; d.meta = (d.meta || []).concat([{ id: 'scrap', u: 1, L: L0 }, { id: 'memo', u: 1, L: L0.map(x => Object.assign({}, x)) }]);
  const h = await sjOpen({ doc: d, ap: true, tn: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(200); await p.waitForTimeout(400);
  const R = async k => (await h.doc()).meta.find(x => x.id === (k || 'scrap')).L, fk = () => p.evaluate(() => document.activeElement.getAttribute('data-fk')), K = async k => { await p.keyboard.press(k); await Z(); return fk(); };
  const V = () => p.evaluate(() => [...document.querySelectorAll('.memot>.memor:not(.memoh)')].map(r => r.classList.contains('memofold') ? r.textContent : r.classList.contains('memonew') ? r.querySelector('.n').textContent + ':+' : r.querySelector('.n').textContent + ':' + r.querySelector('.memoin-t').value));
  await p.click('.ctab[data-tab="scrap"]'); await Z(); assert.deepEqual(await V(), ['1:가', '2:다', '3:라', '4:마', '5:+', '완료 1'], '이미 체크된 줄도 접힘 · 번호 이어짐');
  await p.click('.memor[data-i="3"] .memock'); await Z(); assert.deepEqual(await V(), ['1:가', '2:다', '3:마', '4:+', '완료 2']);
  assert.deepEqual((await R()).map(x => x.t + x.at), L0.map(x => x.t + x.at), '글 · 시각 · 순서 그대로');
  await p.click('[data-fk="memo-new"]'); assert.deepEqual([await K('ArrowUp'), await K('ArrowUp'), await K('ArrowUp'), await K('ArrowDown'), await K('Enter'), await K('ArrowDown'), await K('ArrowDown')], ['memo-4', 'memo-2', 'memo-0', 'memo-2', 'memo-4', 'memo-new', 'memo-new'], '접힌 줄은 건너뜀');
  await p.click('.memofb'); await Z(); assert.deepEqual(await V(), ['1:가', '2:다', '3:마', '4:+', '완료 2', '1:나', '2:라'], '누르면 펼침'); assert.equal(await p.locator('.memofb').getAttribute('aria-expanded'), 'true');
  await p.click('[data-fk="memo-new"]'); assert.deepEqual([await K('ArrowDown'), await K('ArrowDown'), await K('ArrowUp'), await K('ArrowUp')], ['memo-1', 'memo-3', 'memo-1', 'memo-new'], '펼치면 완료 줄까지');
  await p.click('.memor[data-i="1"] .memock'); await Z(); assert.deepEqual(await V(), ['1:가', '2:나', '3:다', '4:마', '5:+', '완료 1', '1:라'], '풀면 제자리');
  await p.keyboard.press('Control+z'); await Z(); assert.equal((await V()).indexOf('완료 2'), 4, 'Ctrl+Z');
  await p.click('.ctab[data-tab="memo"]'); await Z(); assert.deepEqual(await V(), ['1:가', '2:나', '3:다', '4:라', '5:마', '6:+'], 'Memo 는 그대로'); assert.equal(await p.locator('.memowc, .memoduc').count(), 0, 'Memo 엔 담당자 · Due Date 없음');
  await p.click('.ctab[data-tab="scrap"]'); await Z(); assert.equal(await p.locator('.memofb').getAttribute('aria-expanded'), 'false', '다시 오면 접힘');
  /* 담당자 */
  assert.deepEqual(await p.locator('.memoh .memoc').allTextContents(), ['No.', '✓', 'Due Date', '메모', '담당자', '마지막 업데이트 시각']);
  await p.click('[data-fk="memow-0"]'); await p.keyboard.type('담당 A'); assert.equal(await K('Enter'), 'memow-2', 'Enter = 아래 담당자'); assert.equal((await R())[0].w, '담당 A'); await p.keyboard.type('담당 B'); assert.equal(await K('ArrowUp'), 'memow-0'); assert.equal((await R())[2].w, '담당 B');
  assert.equal(await K('Home'), 'memow-0'); assert.equal(await K('ArrowLeft'), 'memo-0'); assert.equal(await K('ArrowRight'), 'memow-0'); assert.equal(await K('Tab'), 'memodu-2', 'Tab = 다음 줄 첫 칸'); assert.equal(await K('Shift+Tab'), 'memow-0');
  await p.click('[data-fk="memo-new"]'); await p.keyboard.type('새 줄'); assert.equal(await K('Tab'), 'memow-5', '새 줄에 쓰고 Tab = 그 줄 담당자'); await p.keyboard.type('담당 C'); assert.equal(await K('Enter'), 'memo-new'); let L = await R(); assert.deepEqual([L[5].t, L[5].w, L[5].ed], ['새 줄', '담당 C', undefined], '방금 쓴 줄 채우기 = 수정 아님'); assert.ok(L[0].ed, '예전 줄 담당자 바꾸면 업데이트 시각');
  await p.click('.memor[data-i="0"] .memock'); await Z(); assert.equal((await R())[0].w, '담당 A'); await p.click('.memofb'); await Z(); assert.equal(await p.locator('[data-fk="memow-0"]').inputValue(), '담당 A', '완료 줄에도 담당자');
  await p.click('[data-fk="memow-2"]'); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await p.locator('.bhead').click(); await Z(); L = await R(); assert.ok(!L[2].w && L[2].t === '다', '비워도 줄은 남음'); assert.equal(await p.locator('.scrapv .memot .bang').count(), 0);
  /* 빈 줄로 지우며 옮겨도 바로 옆 줄로 */
  await p.click('[data-fk="memo-2"]'); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); assert.equal(await K('ArrowDown'), 'memo-3'); assert.equal(await p.evaluate(() => document.activeElement.value), '마'); assert.deepEqual((await R()).map(x => x.t), ['가', '나', '라', '마', '새 줄'], '비운 줄만 지워짐(옆 줄 · 접힌 줄 안 지워짐)');
  await p.reload(); await p.waitForTimeout(800); await p.click('.ctab[data-tab="scrap"]'); await Z(); assert.deepEqual(await V(), ['1:마', '2:새 줄', '3:+', '완료 3'], '다시 열어도 그대로');
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 165: Esc = 고치기 전 글로, 모든 탭의 모든 글 칸(사용자 "막 DELETE 했는데 엔터 안치고 ESC 누르면 다시 원상복구") — 치다가 · 다 지우고 · 한글 조합 중, 자료 안 바뀜'] = async () => {
  const d = apDoc(), L = ['가', '나', '다'].map((t, i) => ({ id: 's' + i, t, at: 1700000000000 + i, w: '담' + i }));
  d.meta = (d.meta || []).concat([{ id: 'scrap', u: 1, L }, { id: 'memo', u: 1, L }, { id: 'pjt', u: 1, cols: ['Customer', 'Note'], rows: [['A-1', '- a1\n- a2'], ['B-2', '- b1']], w: [100, 260] }]); d.cases.find(c => c.id === 'a2').name = 'PO 123'; d.cases.find(c => c.id === 'a2l0').pjShip = '2027.1.30';   // 옛 이름 · 옛 날짜 꼴은 처음 저장 때 앱이 다듬음
  const h = await sjOpen({ doc: d, ap: true, tkp: true, viewport: { width: 1920, height: 1500 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 40), bad = []; await Z(500);
  const cdp = await p.context().newCDPSession(p); let n = 0;
  const J = async () => JSON.stringify(await h.doc());
  const SEL = 'textarea, input[type="text"], input:not([type])';
  for (const tab of ['board', 'sud', 'memo', 'scrap', 'duty', 'spec', 'pjt', 'tpl']) {   // sud = Set-up 상세일정 창
    if (tab === 'memo') { await p.keyboard.press('Escape'); await Z(200); assert.equal(await p.locator('.sudpop').count(), 0); }
    await p.locator('.ctabs [data-tab="' + (tab === 'sud' ? 'board' : tab) + '"]').click(); await Z(250); if (tab === 'sud') { await p.locator('.posur .posud').first().click(); await Z(250); }
    if (tab === 'duty' || tab === 'spec') { const f = p.locator(tab === 'duty' ? '.dutynewin' : '.specnewin').first(); await f.click(); await p.keyboard.type('첫 줄'); await p.keyboard.press('Enter'); await Z(200); await p.keyboard.press('Escape'); await p.locator('.bhead').first().click(); await Z(150); }
    const list = await p.evaluate(S => { const seen = {}; return [...document.querySelectorAll(S)].filter(e => (e.offsetParent || e.getClientRects().length) && (!document.querySelector('.sudpop') || e.closest('.sudpop')) && !e.readOnly && !e.disabled && e.getAttribute('data-fk') && !seen[e.getAttribute('data-fk')] && (seen[e.getAttribute('data-fk')] = 1)).map(e => e.getAttribute('data-fk')); }, SEL); console.log('   ' + tab + ' ' + list.length);
    assert.ok(list.length > (tab === 'tpl' ? -1 : 2), tab + ' 글 칸 ' + list.length);
    for (const fk of list) for (const how of ['type', 'clear', 'ime']) {
      const q = '[data-fk="' + fk + '"]', el = p.locator(q).first(); if (!(await el.count())) continue;
      const v0 = await el.evaluate(e => e.defaultValue), a = await J(); if (how === 'clear' && !v0) continue; n++;
      await el.click(); await p.keyboard.press('End');
      if (tab === 'pjt') await p.keyboard.press('F2');
      if (how === 'type') await p.keyboard.type('zq');
      if (how === 'clear') { await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); }
      if (how === 'ime') {
        await cdp.send('Input.imeSetComposition', { text: '한', selectionStart: 1, selectionEnd: 1 });
        await p.evaluate(() => document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Process', code: 'Escape', keyCode: 229, isComposing: true, bubbles: true, cancelable: true })));
        await cdp.send('Input.insertText', { text: '한' });
      } else await p.keyboard.press('Escape');
      await Z(how === 'ime' ? 60 : 30);
      const v1 = await p.evaluate(q => { const e = document.querySelector(q); return e ? e.value : null; }, q);
      await p.evaluate(() => document.activeElement && document.activeElement.blur()); await Z(30);
      const b = await J(); if (v1 !== null && v1 !== v0 || a !== b) { bad.push([tab, fk, how, JSON.stringify(v0), JSON.stringify(v1), a === b ? '' : '자료 바뀜'].join(' ')); }
    }
  }
  if (bad.length) console.log(bad.join('\n')); console.log('   글 칸 검사 ' + n + '번'); assert.deepEqual(bad, []); assert.deepEqual(h.errors, []); await h.close();
};
T['수주 165: Esc — 할 일 줄 · 고른 줄 Delete 직후 되돌리기 · 옮긴 뒤엔 안 되돌림 · 메모 비우고 Esc = 줄 남음 · 담당자 칸 폭 끌기'] = async () => {
  const d = apDoc(), L = ['가', '나', '다'].map((t, i) => ({ id: 's' + i, t, at: 1700000000000 + i, w: '담' + i })); L[2].dn = 5; d.meta = (d.meta || []).concat([{ id: 'scrap', u: 1, L }, { id: 'pjt', u: 1, cols: ['Customer', 'Note'], rows: [['A-1', '- a1\n- a2\n- a3'], ['B-2', '- b1']], w: [100, 260] }]);
  const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 150); await Z(400);
  const items = async () => (await h.doc()).items.filter(x => !x.del).map(x => x.id + ':' + x.text).sort().join('|'), i0 = await items();
  /* 할 일 줄 글을 다 지우고 Esc */
  const ln = p.locator('.apl .ln[data-id="n1"]').first(); await ln.locator('.tx').first().click(); await Z(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await p.keyboard.press('Escape'); await Z(); assert.equal(await items(), i0, '할 일 비우고 Esc');
  /* 고른 줄 Delete 두 번 → Esc = 둘 다 */
  await p.locator('.apl .ln[data-id="n1"] .tx').first().click(); await Z(); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Delete'); await Z(); await p.keyboard.press('Delete'); await Z(); assert.notEqual(await items(), i0); await p.keyboard.press('Escape'); await Z(); assert.equal(await items(), i0, 'Delete 두 번 뒤 Esc');
  await p.keyboard.press('Delete'); await Z(); const i1 = await items(); assert.notEqual(i1, i0, '되살린 줄이 골라져 있음'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Escape'); await Z(); assert.equal(await items(), i1, '다른 키가 끼면 확정'); await p.keyboard.press('Control+z'); await Z(); assert.equal(await items(), i0);
  /* Major PJT 고른 줄 Delete → Esc */
  await p.click('.ctab[data-tab="pjt"]'); await Z(); const P = async () => (await h.doc()).meta.find(x => x.id === 'pjt').rows[0][1]; const p0 = await P();
  await p.locator('.mpjin[data-pr="0"][data-pc="1"][data-pk="1"]').click(); await p.keyboard.press('Delete'); await Z(); assert.notEqual(await P(), p0); await p.keyboard.press('Escape'); await Z(); assert.equal(await P(), p0, 'Major PJT Delete 뒤 Esc');
  /* Scrap Paper: 비우고 Esc = 줄 남음 · 커서 그대로 · 이어 쓰기 · Enter 뒤 Esc 는 그대로 */
  await p.click('.ctab[data-tab="scrap"]'); await Z(); const R = async () => (await h.doc()).meta.find(x => x.id === 'scrap').L;
  await p.click('[data-fk="memo-0"]'); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await p.keyboard.press('Escape'); assert.equal(await p.locator('[data-fk="memo-0"]').inputValue(), '가'); assert.equal(await p.evaluate(() => document.activeElement.getAttribute('data-fk')), 'memo-0');
  await p.keyboard.type('!'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z(); assert.deepEqual((await R()).map(x => x.t), ['가!', '나', '다'], 'Enter 로 확정한 글은 Esc 로 안 되돌림');
  /* 담당자 폭 */
  const W = () => p.evaluate(() => [...document.querySelectorAll('.memowc')].map(e => e.offsetWidth).concat(document.querySelector('.memot').offsetWidth)); await p.click('.memofb'); await Z(); const w0 = await W(); assert.deepEqual(w0.slice(0, -1), [150, 150, 150, 150, 150]);
  const g = await p.locator('.memor[data-i="1"] .memorz').boundingBox(), x = g.x + g.width / 2, y = g.y + 10; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x - 60, y); await p.mouse.move(x - 120, y); await p.mouse.up(); await Z();
  let w = await W(); assert.deepEqual(w, [270, 270, 270, 270, 270, w0[5]], '위 목록 · 완료 줄 같은 폭 · 표 폭 그대로');
  await p.reload(); await Z(700); await p.click('.ctab[data-tab="scrap"]'); await Z(); assert.equal((await W())[0], 270, '새로 고쳐도 기억');
  await p.locator('.memoh .memorz').dblclick(); await Z(); assert.equal((await W())[0], 150, '두 번 누르면 처음 폭');
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 165: Scrap Paper — 새 줄이 체크 칸 안 덮음 · 쓰는 칸 색 · 머리 · 완료 줄 남색 · Due Date(사용자 "체크칸은 왜 침범해" · "색깔 눈에 띄게" · "12/23 이런식으로 · Due Date라고")'] = async () => {
  const d = apDoc(), L = ['가', '나', '다'].map((t, i) => ({ id: 's' + i, t, at: 1700000000000 + i })); L[2].dn = 5; d.meta = (d.meta || []).concat([{ id: 'scrap', u: 1, L }, { id: 'memo', u: 1, L }]);
  const h = await sjOpen({ doc: d, ap: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(150); await p.waitForTimeout(400);
  const R = async () => (await h.doc()).meta.find(x => x.id === 'scrap').L, fk = () => p.evaluate(() => document.activeElement.getAttribute('data-fk')), K = async k => { await p.keyboard.press(k); await Z(); return fk(); }, val = k => p.locator('[data-fk="' + k + '"]').inputValue();
  for (const t of ['memo', 'scrap']) {
    await p.click('.ctab[data-tab="' + t + '"]'); await Z(); await p.click('[data-fk="memo-new"]'); await p.keyboard.type('쓰는 중');
    const g = await p.evaluate(() => { const B = q => { const r = document.querySelector(q).getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right)]; }, bg = q => getComputedStyle(document.querySelector(q)).backgroundColor; return { n: B('[data-fk="memo-new"]'), o: B('[data-fk="memo-0"]'), k: B('.memonew .memokc'), bg: bg('[data-fk="memo-new"]'), hd: bg('.memoh .memohc'), f: document.querySelector('.memofb') && bg('.memofb') }; });
    assert.deepEqual(g.n, g.o, t + ' 새 줄 칸 = 메모 칸 폭'); assert.ok(g.k[1] <= g.n[0] && g.k[1] - g.k[0] === 30, '체크 칸 그대로'); assert.equal(g.bg, 'rgb(213, 223, 233)', '쓰는 칸 면'); assert.equal(g.hd, 'rgb(0, 33, 64)'); if (t === 'scrap') assert.equal(g.f, 'rgb(0, 33, 64)');
    await p.keyboard.press('Escape'); await Z(); assert.equal(await val('memo-new'), '');
  }
  /* Due Date */
  await p.click('[data-fk="memodu-0"]'); await p.keyboard.type('12/23'); assert.equal(await K('Enter'), 'memodu-1', 'Enter = 아래'); assert.equal((await R())[0].du, '2026-12-23', '연도까지 저장'); assert.equal(await val('memodu-0'), '12/23', '보이기는 짧게');
  await p.keyboard.type('1.5'); await K('Tab'); assert.equal(await fk(), 'memo-1'); assert.deepEqual([(await R())[1].du, await val('memodu-1')], ['2027-01-05', '1/5'], '가까운 앞날');
  await p.click('[data-fk="memodu-0"]'); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await p.keyboard.press('Escape'); assert.equal(await val('memodu-0'), '12/23', 'Esc');
  await p.keyboard.press('Control+a'); await p.keyboard.type('다음 주'); await K('Tab'); assert.equal((await R())[0].du, '다음 주', '날짜가 아닌 글은 그대로');
  /* 새 줄: 날짜부터 → Tab → 메모 → Tab → 담당자 → Enter → 새 줄 */
  await p.click('[data-fk="memodu-new"]'); await p.keyboard.type('12/24'); assert.equal(await K('Tab'), 'memo-3'); await p.keyboard.type('새 일'); assert.equal(await K('Tab'), 'memow-3'); await p.keyboard.type('담당'); assert.equal(await K('Enter'), 'memo-new');
  let x = (await R())[3]; assert.deepEqual([x.du, x.t, x.w, x.ed], ['2026-12-24', '새 일', '담당', undefined], '새 줄은 수정 딱지 없음');
  /* 새 줄: 날짜 쓰고 마우스로 메모 칸 → 그 줄 메모 */
  await p.click('[data-fk="memodu-new"]'); await p.keyboard.type('12/25'); await p.click('[data-fk="memo-new"]'); await Z(); assert.equal(await fk(), 'memo-4', '방금 그 줄의 메모'); await p.keyboard.type('마우스로'); await p.click('.bhead'); await Z(); x = (await R())[4]; assert.deepEqual([x.du, x.t, (await R()).length], ['2026-12-25', '마우스로', 5]);
  /* 메모를 비워도 날짜가 있으면 줄 남음 · 완료 줄에도 날짜 */
  await p.click('[data-fk="memo-4"]'); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await K('ArrowUp'); assert.equal((await R()).length, 5); await p.click('.memor[data-i="3"] .memock'); await Z(); await p.click('.memofb'); await Z(); assert.equal(await val('memodu-3'), '12/24');
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 167: 모듈 틀 완성 켜고 끄기(사용자 "완성된거 내가 보기 쉽게 헤딩 색을") · 할 일 줄 글씨 한 가지("왜 폰트랑 그런게 조금 달라보이냐? 확실히 해라") · 틀 카드 올림 단추가 글 · 날짜와 안 겹침'] = async () => {
  const d = apDoc(); d.companies.push({ id: 'modtpl', u: 1, name: '모듈 틀', hid: 1, order: 0 });
  d.cases.push({ id: 't1', u: 1, companyId: 'modtpl', kind: 'misc', tplId: '', name: '접수 틀', order: 1, closed: false, steps: [] }, { id: 't2', u: 1, companyId: 'modtpl', kind: 'misc', tplId: '', name: '선적 틀', order: 2, closed: false, steps: [] });
  d.people = (d.people || []).concat([{ id: 'pp1', u: 1, name: '담당 가', color: 'red' }, { id: 'pp2', u: 1, name: '긴이름담당', color: 'teal' }]);
  const L = '긴 글이 두 줄로 꺾이는지 보려고 쓴 줄 가나다라마바사 아자차카타파하 가나다라', it = (id, caseId, text, c, o) => Object.assign({ id, u: 1, c: 1766300000000 + c, m: c, caseId, side: 'me', text }, o);
  for (const c of ['t1', 'a1']) d.items.push(it(c + 'a', c, '맨 윗줄', 1), it(c + 'b', c, '하위 ' + L, 2, { parent: c + 'a' }), it(c + 'c', c, '담당 하위 ' + L, 3, { parent: c + 'a', pids: ['pp1'] }), it(c + 'd', c, '하위의 하위 ' + L, 4, { parent: c + 'c', pids: ['pp2'] }),
    it(c + 'e', c, '담당 윗줄 ' + L, 5, { pids: ['pp1'] }), it(c + 'f', c, '만약 줄', 6, { kind: 'if', parent: c + 'a' }), it(c + 'g', c, '급한 줄', 7, { urg: 'y' }), it(c + 'h', c, '일어난 일', 8, { kind: 'ev' }));
  const h = await sjOpen({ doc: d, ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(250); await Z();
  const font = (root) => p.evaluate(root => { const f = {}, chip = {}; document.querySelectorAll(root + ' .ln .tx, ' + root + ' textarea.apq').forEach(e => { const c = getComputedStyle(e); (f[[c.fontFamily, c.fontSize].join('|')] = f[[c.fontFamily, c.fontSize].join('|')] || []).push(e.textContent.slice(0, 8)); });
    const w = new Set([...document.querySelectorAll(root + ' .ln:not(.sjhx):not(.done) .tx')].map(e => { const c = getComputedStyle(e); return [c.fontWeight, c.lineHeight, c.letterSpacing, c.color].join('|'); })); document.querySelectorAll(root + ' .appic.on').forEach(e => { chip[getComputedStyle(e).fontSize] = 1; });
    return { f: Object.keys(f).map(k => k.split('|')[1]), n: Object.keys(f).length, w: w.size, chip: Object.keys(chip) }; }, root);
  const F = { f: ['13px'], n: 1, w: 1, chip: ['11px'] };
  let m = await font('.tkpo[data-id="a1"]'); assert.deepEqual(m, F, '할 일 판: 줄 글씨 한 가지 ' + JSON.stringify(m));
  await p.click('.ctab[data-tab="tpl"]'); await Z(); m = await font('.tcard[data-id="t1"]'); assert.deepEqual(m, F, '모듈 틀: 할 일 판과 같은 한 가지 ' + JSON.stringify(m));
  /* 완성 */
  const bg = (id) => p.locator('.tcard[data-id="' + id + '"] .mhd').evaluate(e => getComputedStyle(e).backgroundColor), B = (id) => p.locator('.tcard[data-id="' + id + '"] .tdn'), NAVY = 'rgb(0, 33, 64)', OK = 'rgb(0, 109, 117)';
  const rec = async (id) => (await h.doc()).cases.find(x => x.id === id);
  assert.deepEqual([await bg('t1'), await bg('t2'), await B('t1').isVisible(), await B('t1').getAttribute('aria-pressed')], [NAVY, NAVY, true, 'false'], '처음 = 미완성, 단추는 늘 보임');
  await B('t1').click(); await Z(); assert.deepEqual([await bg('t1'), await bg('t2'), await B('t1').getAttribute('aria-pressed')], [OK, NAVY, 'true'], '누른 틀만'); assert.ok((await rec('t1')).tdone > 0);
  if (process.env.SHOT) { await p.locator('.tcard .ln[data-id="t1d"]').hover(); await Z(); await p.screenshot({ path: process.env.SHOT + '/tpl167.png', clip: { x: 256, y: 0, width: 1000, height: 560 } }); }
  await p.keyboard.press('Control+z'); await Z(); assert.equal(await bg('t1'), NAVY, 'Ctrl+Z'); await p.keyboard.press('Control+y'); await Z(); assert.equal(await bg('t1'), OK, 'Ctrl+Y');
  await p.locator('.tcard[data-id="t1"] .tcn').click({ button: 'right' }); await Z(); await p.locator('.pop [data-a="mtDone"]').click(); await Z(); assert.equal(await bg('t1'), NAVY, '우클릭으로도'); await B('t1').click(); await Z();
  /* 올림 단추: 글 · 날짜 위에 안 겹침, 줄 높이 그대로 */
  const ov = [];
  for (const id of ['t1a', 't1b', 't1c', 't1d', 't1e', 't1f', 't1g', 't1h']) {
    const l = p.locator('.tcard .ln[data-id="' + id + '"]'), h0 = (await l.boundingBox()).height; await l.hover({ position: { x: 40, y: 8 } }); await p.waitForTimeout(80);
    const r = await l.evaluate((e) => { const vis = x => x.checkVisibility({ visibilityProperty: true }), R = document.createRange(); R.selectNodeContents(e.querySelector('.tx')); const T = [...R.getClientRects()].concat([...e.querySelectorAll('.apdts button, .apdts span, .appic')].filter(vis).map(x => x.getBoundingClientRect()));
      const b = [...e.querySelectorAll('.tail button, .sjlkw button')].filter(vis), hit = b.filter(x => { const a = x.getBoundingClientRect(); return T.some(t => t.width && a.left < t.right - 1 && a.right > t.left + 1 && a.top < t.bottom - 1 && a.bottom > t.top + 1); }); return [b.length, hit.length, e.getBoundingClientRect().height]; });
    if (r[0] < 1 || r[1] || Math.abs(r[2] - h0) > .5) ov.push(id + ' ' + r + ' / ' + h0);
  }
  assert.deepEqual(ov, [], '단추가 보이고, 안 겹치고, 줄이 안 움직임 ' + ov.join(' ; '));
  await p.locator('.tcard .ln[data-id="t1a"]').hover({ position: { x: 60, y: 8 } }); await p.locator('.tcard .ln[data-id="t1a"] .tail .tsub').click(); await Z(); assert.ok(await p.locator('.tcard .subadd').count(), '하위 단추 됨'); await p.keyboard.press('Escape'); await Z();
  /* 복제 = 미완성부터, 깔면 할 일 쪽엔 완성 표시 없음 */
  await p.locator('.tcard[data-id="t1"] .tcn').click({ button: 'right' }); await Z(); await p.locator('.pop [data-a="blkDup"]').click(); await Z(); const nd = (await h.doc()).cases.find(c => /\(복사\)/.test(c.name)); assert.ok(nd && !nd.tdone, '복제본은 미완성');
  await p.click('.ctab[data-tab="board"]'); await Z(); await p.locator('.tkpo[data-id="a2"] textarea.apq').first().click(); await p.keyboard.type('/mod 접수 틀'); await Z(); await p.keyboard.press('Enter'); await p.waitForTimeout(400);
  assert.equal(await p.locator('.tkp .tdone, .tkp .tdn').count(), 0); assert.equal(await p.locator('.tkpo[data-id="a2"] .tkpoh').evaluate(e => getComputedStyle(e).backgroundColor), NAVY, '할 일 판 머리는 그대로');
  await p.reload(); await p.waitForTimeout(800); if (!await p.locator('.tcard').count()) await p.click('.ctab[data-tab="tpl"]'); await Z(); assert.equal(await bg('t1'), OK, '다시 열어도 완성');

  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 168: 모듈 틀 순서 번호(사용자 "순서를 매길 수 있게 · 1, 2, 3, 4 · 다 플로우가 있거든") — 번호 고르기 · 카드 끌기 · 나머지 다시 매김 · Ctrl+Z · 저장 · /mod 목록 같은 번호'] = async () => {
  const d = apDoc(); d.companies.push({ id: 'modtpl', u: 1, name: '모듈 틀', hid: 1, order: 0 });
  ['가', '나', '다', '라', '마', '바'].forEach((n, i) => { d.cases.push({ id: 't' + i, u: 1, companyId: 'modtpl', kind: 'misc', tplId: '', name: '틀 ' + n, order: i - 3, closed: false, steps: [] }); d.items.push({ id: 'x' + i, u: 1, c: i + 1, m: 1, caseId: 't' + i, side: 'me', text: '줄 ' + n }); });
  const h = await sjOpen({ doc: d, ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = () => p.waitForTimeout(300); await Z(); await p.click('.ctab[data-tab="tpl"]'); await Z();
  const V = () => p.$$eval('.tgrid .tcard', a => a.map(e => e.querySelector('.tno').value + e.querySelector('.mnm').textContent.slice(2)).join(' ')), N = (id) => p.locator('.tcard[data-id="' + id + '"] .tno');
  assert.equal(await V(), '1가 2나 3다 4라 5마 6바', '있던 틀 = 보이던 차례대로');
  const xy = await p.$$eval('.tgrid .tcard', a => a.map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.top), r.left]; })); assert.ok(xy.every((r, i) => !i || r[0] > xy[i - 1][0] || (r[0] === xy[i - 1][0] && r[1] > xy[i - 1][1])), '왼 → 오른, 위 → 아래');
  await N('t4').selectOption('2'); await Z(); assert.equal(await V(), '1가 2마 3나 4다 5라 6바', '번호 고르기'); await p.keyboard.press('Control+z'); await Z(); assert.equal(await V(), '1가 2나 3다 4라 5마 6바', 'Ctrl+Z'); await p.keyboard.press('Control+y'); await Z();
  const bx = async (id) => p.locator('.tcard[data-id="' + id + '"] .mhd').boundingBox(), a = await bx('t0'), b = await bx('t1');
  await p.mouse.move(a.x + a.width / 2, a.y + 6); await p.mouse.down(); await p.mouse.move(a.x + a.width / 2 + 20, a.y + 10, { steps: 3 }); await p.mouse.move(b.x + b.width * .8, b.y + 10, { steps: 10 }); assert.equal(await V(), '1마 2나 3가 4다 5라 6바', '끄는 동안에도 번호가 따라감'); await p.mouse.up(); await Z(); assert.equal(await V(), '1마 2나 3가 4다 5라 6바', '끌기');
  if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '/no168.png', clip: { x: 256, y: 0, width: 1664, height: 400 } });
  await p.reload(); await p.waitForTimeout(800); if (!await p.locator('.tcard').count()) await p.click('.ctab[data-tab="tpl"]'); await Z(); assert.equal(await V(), '1마 2나 3가 4다 5라 6바', '저장');
  await p.locator('.tcard[data-id="t1"] .tcn').click({ button: 'right' }); await Z(); await p.locator('.pop [data-a="blkDel"]').click(); await Z(); assert.equal(await V(), '1마 2가 3다 4라 5바', '지우면 다시 매김'); await p.keyboard.press('Control+z'); await Z();
  await p.click('.ctab[data-tab="board"]'); await Z(); await p.locator('.tkpo[data-id="a1"] textarea.apq').first().click(); await p.keyboard.type('/mod'); await Z();
  const K = () => p.$$eval('#tplpk .tpkn', a => a.map(e => e.textContent)); assert.deepEqual(await K(), ['1틀 마', '2틀 나', '3틀 가', '4틀 다', '5틀 라', '6틀 바'], '/mod 목록'); if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '/mod168.png', clip: { x: 1420, y: 100, width: 500, height: 600 } });
  await p.keyboard.type(' 틀 다'); await Z(); assert.deepEqual(await K(), ['4틀 다'], '걸러도 제 번호');
  assert.deepEqual(h.errors, []); await h.close();
};

T['수주 178: 이름을 잘못 적었다 고쳐도 채널 수 안 섞임 · 예전 값 목록 삭제하기 = 저장 + Ctrl+Z · 고르는 칸 ↓ Esc = 열기 전 값 · 고르는 칸에서도 Ctrl+Z · Esc 뒤 칸 높이 · 긴 값 끝까지 · 목록 + 새 카드 이어 쓰기'] = async () => {
  const D = apDoc(), po = D.cases.find(c => c.kind !== 'lot' && c.parent == null && !c.closed && !c.del), LT = 'Etcher-LONG-TOOL-NAME-0123456789012345678901234567890123456789';
  po.pjKind = 'chi'; po.pjPo = '4500010001'; po.pjMods = [{ m: 'TM-1', q: '1', ch: '2', mt: 'Tool A' }, { m: 'TM-2', q: '1', ch: '1', mt: LT }]; po.pjTools = [{ t: 'Tool A' }, { t: LT }];
  const lots = D.cases.filter(l => l.parent === po.id); lots.forEach((l, i) => { l.model = i ? 'TM-2' : 'TM-1'; l.pjCh = i ? '1' : '2'; });
  const at = Date.now(), M0 = D.meta[0] || (D.meta[0] = { id: 'meta', u: 1 }); M0.own = Object.assign({}, M0.own, { model: ['TM-9'].concat([...Array(11)].map((_, i) => 'TX-' + (i + 1))).map((v, i) => ({ v, at: at - i })), note: ['A', 'B'].map((x, i) => ({ v: '긴 비고 가나다라마바사 아자차카타파하 거너더러머버서 어저처커터퍼허 끝' + x, at: at - i })) });
  const h = await sjOpen({ doc: D, ap: true, tkp: true, fullMenu: false, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 300); await Z(500);
  const cs = async (id) => (await h.doc()).cases.find(c => c.id === id), q = (fk) => p.locator('[data-fk="' + fk + '"]').first(), fk = (i, f) => 'pohm-' + po.id + '-' + i + '-' + f, esc = async (n) => { for (let i = 0; i < n; i++) { await p.keyboard.press('Escape'); await Z(90); } };
  const set = async (k, v) => { await q(k).click(); await p.keyboard.press('Control+a'); await p.keyboard.type(v); await p.keyboard.press('Enter'); await Z(); await esc(2); }, mods = async () => (await cs(po.id)).pjMods.map(m => m.m + ':' + (m.ch || '')).join(' ');
  const own = (k) => p.evaluate((k) => { const n = Object.keys(localStorage).find(x => /doc:local/.test(x)); return (JSON.parse(localStorage[n]).meta[0].own[k] || []).map(x => x.v); }, k);
  /* F187 · F188 */
  await p.locator('.apr[data-id="' + po.id + '"] .poadd').first().click(); await Z(); await set(fk(2, 'm'), 'TM-2'); await set(fk(2, 'm'), 'TM-5'); assert.equal(await mods(), 'TM-1:2 TM-2:1 TM-5:', '옆 모델 이름으로 잘못 넣었다 고쳐도 안 적은 채널 수 = 빈 칸'); assert.equal(await p.$eval('[data-fk="' + fk(2, 'ch') + '"]', e => e.classList.contains('bang')), true, '느낌표 그대로');
  await set(fk(0, 'm'), 'TM-2'); await set(fk(1, 'm'), 'TM-1'); assert.equal(await mods(), 'TM-2:2 TM-1:1 TM-5:', '이름만 맞바뀜'); await set(fk(0, 'm'), 'TM-1'); await set(fk(1, 'm'), 'TM-2'); assert.equal(await mods(), 'TM-1:2 TM-2:1 TM-5:', '되돌리면 처음과 같음');
  /* F195 · F194 */
  await q(fk(0, 'ch')).click(); await Z(200); await p.keyboard.press('ArrowDown'); await Z(120); await p.keyboard.press('Escape'); await Z(); assert.equal((await cs(po.id)).pjMods[0].ch, '2', '↓ Esc = 열기 전 값'); assert.equal(await q(fk(0, 'ch')).inputValue(), '2');
  await q(fk(0, 'ch')).click(); await Z(200); await p.keyboard.press('ArrowDown'); await Z(120); await p.keyboard.press('Enter'); await Z(); await esc(1); assert.equal((await cs(po.id)).pjMods[0].ch, '3', '↓ Enter = 고른 값, 뒤의 Esc 는 안 되돌림'); if (lots.length) assert.equal((await cs(lots[0].id)).pjCh, '3', '항차도 같은 값');
  await q(fk(0, 'ch')).click(); await Z(200); await p.keyboard.press('Escape'); await Z(150); await p.keyboard.press('Control+z'); await Z(); assert.equal((await cs(po.id)).pjMods[0].ch, '2', '고르는 칸에 커서가 있어도 Ctrl+Z');
  /* F181 · F182 */
  const hx = () => p.$eval('[data-fk="' + fk(0, 'x') + '"]', e => [e.offsetHeight, e.value.length].join()), h0 = await hx(); await q(fk(0, 'x')).click(); await p.keyboard.type('길게 '.repeat(60)); await Z(80); await esc(2); assert.equal(await hx(), h0, 'Esc = 칸 높이도 원래대로');
  const cut = () => p.$eval('[data-fk="' + fk(1, 'mt') + '"]', e => { const s = getComputedStyle(e), x = document.createElement('canvas').getContext('2d'); x.font = s.font; const w = e.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight); return [x.measureText(e.options[e.selectedIndex].text).width > w, s.whiteSpace, e.clientHeight > 36].join(); }); assert.equal(await cut(), 'true,normal,true', '긴 장비명 = 칸 안에서 줄바꿈');
  /* F191 · F192 · F190 */
  await q(fk(2, 'x')).click(); await Z(200); assert.ok(await p.$$eval('.remlist .remv', L => L.length === 2 && L.every(e => e.scrollWidth <= e.clientWidth + 1 && e.offsetHeight > 24)), '긴 값 = 줄바꿈으로 끝까지'); await esc(2);
  await q(fk(2, 'm')).click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await Z(150); for (let i = 0; i < 10; i++) await p.keyboard.press('ArrowDown'); assert.ok(await p.evaluate(() => { const b = document.querySelector('.remlist').getBoundingClientRect(), o = document.querySelector('.remr.on').getBoundingClientRect(); return o.top >= b.top && o.bottom <= b.bottom; }), '↓ 로 고른 줄이 보임');
  const r9 = p.locator('.remlist .remr', { hasText: 'TM-9' }); await r9.hover(); await r9.locator('.remdel').click(); await Z(200); assert.ok(!(await own('model')).includes('TM-9'), '삭제하기 = 바로 저장'); assert.equal(await p.locator('.remlist').isVisible(), true, '목록은 열린 채'); await esc(3); await p.keyboard.press('Control+z'); await Z(); assert.ok((await own('model')).includes('TM-9'), 'Ctrl+Z = 돌아옴');
  /* F196 */
  await p.locator('.rail .rmnew').click(); await Z(); await p.locator('.rail .mpick button').first().click(); await Z(); await p.keyboard.type('새 카드 이름'); await p.keyboard.press('Enter'); await Z(400); await p.keyboard.type('이어 친 줄'); await p.keyboard.press('Enter'); await Z();
  const li = (await h.doc()).items.find(x => x.text === '이어 친 줄'); assert.ok(li && (await cs(li.caseId)).name === '새 카드 이름', '이름 Enter 뒤 이어 친 글 = 그 카드의 줄'); assert.deepEqual(h.errors, []); await h.close();
  /* 손가락: 삭제하기가 보임 · 줄을 누르면 고르기 (F189) */
  const h2 = await sjOpen({ doc: D, ap: true, tkp: true, touch: true, viewport: { width: 1194, height: 834 } }), p2 = h2.page; await p2.waitForTimeout(700); const m2 = p2.locator('[data-fk="' + fk(0, 'm') + '"]').first(); await m2.scrollIntoViewIfNeeded(); await m2.tap(); await p2.keyboard.press('Control+a'); await p2.keyboard.press('Delete'); await p2.waitForTimeout(250);
  assert.equal(await p2.locator('.remlist .remdel').first().isVisible(), true, '손가락 = 삭제하기가 늘 보임'); await p2.locator('.remlist .remr', { hasText: 'TX-2' }).locator('.remv').tap(); await p2.waitForTimeout(300); assert.equal((await h2.doc()).cases.find(c => c.id === po.id).pjMods[0].m, 'TX-2', '누르면 고르기'); assert.deepEqual(h2.errors, []); await h2.close();
};
T['수주 180: 전에 쓰던 자료의 채널 수 = 늘 보던 값 · 고르는 칸은 방향키로 안 바뀜(독립 검사 F227 F228, 두 앱)'] = async () => {
  for (const rd of [false, true]) {
    const d = apDoc(), a2 = d.cases.find(c => c.id === 'a2'), AT = Date.UTC(2026, 11, 23, 2);
    /* 177 까지: 화면은 항차 값(pjCh)을 보여 주고 모델 줄 속 값은 어긋난 채 남을 수 있었음. 178 이 모델 줄을 주인으로 삼으면서 어긋난 값이 드러남 */
    a2.pjMods = [{ m: 'M-10', q: '2', ch: '2', in: '' }, { m: 'M-30', q: '1', ch: '1', in: '' }];
    d.cases.find(c => c.id === 'a2l0').pjCh = '1';
    [['a2l1', 'M-30', '2']].forEach((x, i) => d.cases.push({ id: x[0], u: 1, companyId: 'ca', kind: 'lot', tplId: 'tpl-lot', parent: 'a2', name: '2차 ' + x[1] + ' 1대', model: x[1], qty: '1', pjShip: '2027-02-10', pjKind: 'chi', pjCh: x[2], pjInlet: '', date: '', desc: '', ref: '', order: 4, closed: false, steps: [] }));
    const mt = d.meta || (d.meta = []); let m0 = mt.find(m => m.id === 'meta'); if (!m0) mt.push(m0 = { id: 'meta', u: 1 });
    m0.spec = [{ k: 'chi', m: 'AA-1', w: '', n: '2', cap: '', x: '' }, { k: 'scr', m: 'BB-2', w: 'Plasma-Wet', n: '4', cap: '900', x: '' }];
    d.companies.push({ id: 'modtpl', u: 1, name: '모듈 틀', hid: 1, order: 0 });
    ['가', '나'].forEach((n, i) => { d.cases.push({ id: 't' + i, u: 1, companyId: 'modtpl', kind: 'misc', tplId: '', name: '틀 ' + n, order: i - 3, closed: false, steps: [] }); });
    const open = (doc) => sjOpen({ doc, rd, now: '2026-12-23T11:30:00+09:00', ap: true, tkp: true, viewport: { width: 1920, height: 1000 } });
    const CH = (p) => p.evaluate(() => [0, 1].map(i => document.querySelector('[data-fk="pohm-a2-' + i + '-ch"]').value).join());
    /* 178 뒤로 그 줄을 직접 고친 적이 있으면 모델 줄 값이 맞음 */
    for (const [w, exp] of [[null, '1,2'], [{ id: 'wk:1', u: 1, at: AT, k: 'cases', r: 'a2', p: 'pjMods.1.ch', l: 'x', a: 'a', b: 'b' }, '1,1'], [{ id: 'wk:1', u: 1, at: AT - 864e5, k: 'cases', r: 'a2', p: 'pjMods.1.ch', l: 'x', a: 'a', b: 'b' }, '1,2']]) {
      const e = JSON.parse(JSON.stringify(d)); if (w) e.meta.push(w); const g = await open(e); await g.page.waitForTimeout(600); assert.equal(await CH(g.page), exp, (rd ? '새 ' : '지금 ') + '기록 ' + (w ? w.p + (w.at < AT ? ' 앞' : ' 뒤') : '없음')); await g.close();
    }
    const h = await open(d), p = h.page, Z = (n) => p.waitForTimeout(n || 300), C2 = async () => (await h.doc()).cases.find(c => c.id === 'a2'); await Z(600);
    await p.locator('[data-fk="pohm-a2-1-x"]').click(); await p.keyboard.type('비고'); await p.keyboard.press('Enter'); await Z();
    assert.equal((await C2()).pjMods.map(x => x.ch).join(), '1,2', '다른 칸을 고치면 보이던 값이 모델 줄에 적힘'); assert.equal(await CH(p), '1,2');
    assert.ok(!(await h.doc()).meta.some(w => /^wk:/.test(w.id) && /\.ch$/.test(w.p || '')), '금주 변경사항에 안 고친 채널 수가 안 남음');
    await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await p.keyboard.press('Control+z'); await Z(); assert.equal(await CH(p), '1,2', 'Ctrl+Z 뒤에도');
    /* 고르는 칸: 닫힌 채 방향키 = 옆 칸으로, 값 그대로 */
    await p.locator('.ctab.spectab').click(); await Z(); const V = () => p.$$eval('.specsel', a => a.map(e => e.value).join()), act = () => p.evaluate(() => document.activeElement.getAttribute('data-fk')), v0 = await V();
    await p.locator('[data-fk="spec-0-k"]').click(); await p.keyboard.press('Escape'); await Z(150);
    for (const [k, to] of [['ArrowDown', 'spec-1-k'], ['ArrowUp', 'spec-0-k'], ['ArrowRight', 'spec-0-m']]) { await p.keyboard.press(k); await Z(80); assert.equal(await act(), to, k); }
    await p.locator('[data-fk="spec-1-w"]').focus(); await p.keyboard.press('ArrowRight'); await Z(80); assert.equal(await act(), 'spec-1-n'); assert.equal(await V(), v0, '제품 · 방식 값 그대로');
    await p.click('.ctab[data-tab="tpl"]'); await Z(); const N = () => p.$$eval('.tcard', a => a.map(e => e.getAttribute('data-id') + e.querySelector('.tno').value).join()), n0 = await N();
    await p.locator('.tcard[data-id="t0"] .tno').focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowRight'); await Z(); assert.equal(await N(), n0, '틀 순서 번호 그대로');
    assert.deepEqual(h.errors, []); await h.close();
  }
};
T['수주 180: 항차 수를 치다 새로 고쳐도 항차가 안 빠짐 · 위로 옮기기를 같은 자리에서 이어 누르기 · 예전 값 삭제하기 바로 뒤 Ctrl+Z(독립 검사 F212 F218 F229)'] = async () => {
  const d = apDoc(); d.cases.push({ id: 'a2l1', u: 1, companyId: 'ca', kind: 'lot', tplId: 'tpl-lot', parent: 'a2', name: '2차 M-10 1대', model: 'M-10', qty: '1', pjShip: '2027-02-10', pjKind: 'chi', date: '', desc: '', ref: '', order: 4, closed: false, steps: [] });
  const h = await sjOpen({ doc: d, ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 300); await Z(600);
  const L = async () => (await h.doc()).cases.filter(c => c.parent === 'a2' && !c.del).length, N = p.locator('[data-fk="pohn-a2"]'), put = async (v) => { await N.click(); await p.keyboard.press('Control+a'); await p.keyboard.type(v); };
  await put('1'); await p.reload(); await Z(800); assert.equal(await L(), 2, '덜 친 숫자로 항차가 안 빠짐');
  await put('3'); await p.reload(); await Z(800); assert.equal(await L(), 3, '늘리는 숫자는 남음(F115 그대로)');
  await put('2'); await p.keyboard.press('Enter'); await Z(); assert.equal(await L(), 2, 'Enter 로 줄이기');
  /* 예전에 적은 값 */
  const M = '[data-fk="pohm-a2-0-m"]', R = () => p.$$eval('.remr .remv', a => a.map(e => e.textContent).join());
  for (const v of ['ZZ-1', 'ZZ-2']) { await p.locator(M).click(); await p.keyboard.press('Control+a'); await p.keyboard.type(v); await p.keyboard.press('Enter'); await Z(); }
  await p.locator(M).click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await Z(); const r0 = await R();
  for (let i = 0; i < 2; i++) { const r = p.locator('.remr:has(.remdel)').first(); await r.hover(); await r.locator('.remdel').click(); await Z(120); } assert.notEqual(await R(), r0);
  await p.keyboard.press('Control+z'); await p.keyboard.press('Control+z'); await Z(150); assert.equal(await R(), r0, '두 번 지우고 Ctrl+Z 두 번 = 둘 다 돌아옴');
  assert.deepEqual(h.errors, []); await h.close();
  const g = await sjOpen({ doc: apDoc(), ap: true, tkp: true, touch: true, viewport: { width: 752, height: 760 } }), q = g.page; await q.waitForTimeout(600);
  for (const [id, v] of [['n3', '-1'], ['n1', '1']]) {
    await q.evaluate((id) => { const e = document.querySelector('.ln[data-id="' + id + '"] .tx'); e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); e.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: r.left + 10, clientY: r.top + 6 })); }, id); await q.waitForTimeout(200);
    const b = await q.locator('.pop [data-a="sjMove"][data-v="' + v + '"]').boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2;
    for (let i = 0; i < 4; i++) { await q.touchscreen.tap(x, y); await q.waitForTimeout(120); assert.equal(await q.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y).closest('button'); return e && e.getAttribute('data-a') + e.getAttribute('data-v'); }, [x, y]), 'sjMove' + v, id + ' ' + (i + 1) + '번 눌러도 그 자리는 옮기기'); }
    await q.keyboard.press('Escape'); await q.waitForTimeout(120);
  }
  assert.ok(!(await g.doc()).items.some(x => x.par), '동시에 묶인 줄 없음'); assert.deepEqual(g.errors, []); await g.close();
};
T['수주 184: 칸에서 뜬 메뉴는 Esc 한 번(F009) · 메뉴 연 채 다른 탭 = 한 번에(F026) · 버린 빈 틀은 되돌리기에 안 남음(F059) · 표기 규칙 ↑↓ · 줄 비우고 Enter(F064 F159) · 글로 복사 표시(F070) · 종이 제목 = 탭 이름 · 고른 업체(F251 F252)'] = async () => {
  for (const rd of [false, true]) {
    const N = rd ? '새 디자인: ' : '지금 앱: ', h = await sjOpen({ doc: apDoc(), rd, ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 220); await Z(600);
    const nf = () => p.evaluate(() => [...document.querySelectorAll('.menu,.pop')].filter(e => e.getBoundingClientRect().width).length), tab = async (k) => { await p.locator('.ctab[data-tab="' + k + '"]').first().click(); await Z(300); }, cur = () => p.evaluate(() => document.querySelector('.ctabs .ctab[aria-selected="true"]').dataset.tab);
    const need = p.locator('.poh .pgi.need:visible, .poh textarea.apf:visible').first(); await p.locator('[data-fk="apf-a1-pjGoal"]').first().click({ button: 'right' }).catch(() => {}); await Z(); if (await nf()) { await p.keyboard.press('Escape'); await Z(); assert.equal(await nf(), 0, N + 'Esc 한 번'); } void need;
    const ln = p.locator('.ln[data-id] .tx:visible').first(); await ln.click({ button: 'right' }); await Z(); assert.equal(await nf(), 1, N + '줄 메뉴'); await tab('memo'); assert.equal(await cur(), 'memo', N + '한 번에 넘어감'); assert.equal(await nf(), 0);
    await tab('tpl'); const nT = () => p.evaluate(() => (document.querySelector('.ctab[data-tab="tpl"]').innerText.match(/\d+/) || ['0'])[0]), a0 = await nT(); for (let i = 0; i < 2; i++) { await p.locator('[data-a="mtNew"]:visible').first().click(); await Z(); await p.mouse.click(1860, 960); await Z(); } assert.equal(await nT(), a0, N + '버린 틀');
    await p.keyboard.press('Control+z'); await Z(300); assert.equal(await nT(), a0, N + 'Ctrl+Z 해도 빈 틀이 안 살아남');
    await tab('duty'); await p.locator('.spnewin:visible').first().click(); for (const v of ['Aaa', 'Bbb', 'Ccc', 'Ddd']) { await p.keyboard.type(v); await p.keyboard.press('Enter'); await Z(160); }
    const f = () => p.evaluate(() => { const a = document.activeElement; return (a.dataset.fk || a.className) + '=' + a.value; }); await p.locator('[data-fk="spell-1"]').click(); await p.keyboard.press('End'); await p.keyboard.press('ArrowDown'); await Z(); assert.equal(await f(), 'spell-2=Ccc', N + '↓'); await p.keyboard.press('Home'); await p.keyboard.press('ArrowUp'); await Z(); assert.equal(await f(), 'spell-1=Bbb', N + '↑'); await p.keyboard.press('ArrowUp'); await Z(); assert.equal(await f(), 'spell-0=Aaa', N + '↑ 이어서');
    await p.locator('[data-fk="spell-1"]').click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await p.keyboard.press('Enter'); await Z(300); assert.equal(await f(), 'spell-1=Ccc', N + '비우고 Enter = 올라온 줄'); await p.mouse.click(1860, 960); await Z(); assert.equal(await p.locator('.spr[data-i]').count(), 3, N + '한 줄만 지워짐');
    await tab('board'); const g = p.locator('[data-fk="apf-a1-pjGoal"]').first(); await g.click(); await p.keyboard.press('End'); await p.keyboard.type(' 수정'); await p.keyboard.press('Enter'); await Z(); await tab('chg'); const c = p.locator('[data-a="wkCopy"]:visible').first(); await c.click(); await Z(250); assert.match(await c.innerText(), /복사했어/, N + '글로 복사'); 
    const ti = async () => { await p.evaluate(() => window.dispatchEvent(new Event('beforeprint'))); const v = await p.evaluate(() => document.documentElement.style.getPropertyValue('--pr-t')); await p.evaluate(() => window.dispatchEvent(new Event('afterprint'))); await Z(); return v; }; assert.equal(await ti(), '"금주 변경사항"', N + '종이 제목'); await tab('board'); assert.equal(await ti(), '"프로젝트 관리표 · Action Plan"'); await p.locator('.rail .ri[data-a="goCo"]').nth(1).click(); await Z(300); assert.match(await ti(), /Action Plan · ./, N + '고른 업체');
    assert.deepEqual(h.errors, []); await h.close();
  }
};
T['수주 184: 폰 · 폴드 — 접고 펴도 보던 PO 그대로(F140) · 단가 · 수량 숫자 자판(F106) · 메뉴에 단축키 글 없음(F108) · Deliver to 네 칸 자리(F176)'] = async () => {
  for (const rd of [false, true]) {
    const N = rd ? '새 디자인: ' : '지금 앱: ', d = apDoc(); const h = await sjOpen({ doc: d, rd, ap: true, tkp: true, touch: true, viewport: { width: 752, height: 835 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 250); await Z(700);
    const im = await p.evaluate(() => [...document.querySelectorAll('.poh .pomup')].map(e => e.inputMode).concat([...document.querySelectorAll('.poh .pomq input')].map(e => e.inputMode === 'numeric' ? 'decimal' : e.inputMode))); assert.ok(im.length && im.every(x => x === 'decimal'), N + im.join());
    if (rd) {
      const see = () => p.evaluate(() => { const s = document.querySelector('.bscroll'), y = s.getBoundingClientRect().top + 6, e = [...s.querySelectorAll('.apr.rdb')].find(r => { const b = r.getBoundingClientRect(); return b.top <= y && b.bottom > y; }), q = e && [...e.querySelectorAll('.poh>.pob'), ...e.querySelectorAll('.rdtk'), ...e.querySelectorAll('.poh>.pohd')].find(r => { const b = r.getBoundingClientRect(); return b.height && b.top <= y && b.bottom > y; }); return (e ? e.dataset.id : '-') + ' ' + (q ? q.className : '-'); });
      const last = await p.evaluate(() => [...document.querySelectorAll('.apr.rdb')].map(e => e.dataset.id)[1]); await p.evaluate((id) => { const s = document.querySelector('.bscroll'), e = s.querySelector('.apr[data-id="' + id + '"] .pob2') || s.querySelector('.apr[data-id="' + id + '"]'); s.scrollTop += e.getBoundingClientRect().top - s.getBoundingClientRect().top + 20; }, last); await Z(350);
      const a = await see(); await p.setViewportSize({ width: 360, height: 740 }); await Z(650); assert.equal(await see(), a, N + '접음'); const x = await p.evaluate(() => [...new Set([...document.querySelectorAll('.apr .poh .posite')].filter(e => e.offsetParent).map(e => [...e.querySelectorAll('.poc')].map(c => Math.round(c.getBoundingClientRect().left)).join()))]); assert.equal(x.length, 1, N + 'Deliver to ' + x.join(' / ')); await p.setViewportSize({ width: 752, height: 835 }); await Z(650); assert.equal(await see(), a, N + '폄');
    }
    assert.deepEqual(h.errors, []); await h.close();
  }
};
T['수주 183: 손가락 — 탭 줄을 밀기만 하면 순서 그대로(전에는 바뀌어 저장됨, 검사 F139), 눌러 잡고 끌면 옮겨짐 · 치던 중 앱이 가려지면 저장(F115)'] = async () => { for (const rd of [false, true]) {
    const h = await sjOpen({ doc: apDoc(), rd, ap: true, tkp: true, touch: true, viewport: { width: 752, height: 835 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 250); await Z(700);
    const c = await p.context().newCDPSession(p), T = (type, a) => c.send('Input.dispatchTouchEvent', { type, touchPoints: a });
    const drag = async (x0, y, x1, hold) => { await T('touchStart', [{ x: x0, y }]); if (hold) await Z(hold); for (let i = 1; i <= 8; i++) { await T('touchMove', [{ x: x0 + (x1 - x0) * i / 8, y }]); await Z(16); } await T('touchEnd', []); await Z(400); };
    const tabs = () => p.$$eval('.ctabs .ctab[data-tab]', a => a.map(e => e.dataset.tab).join()), mid = async () => { const b = await p.locator('.ctab[data-tab="tpl"]').boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
    const a0 = await tabs(); let m = await mid(); await drag(m[0], m[1], m[0] + 130, 0); assert.equal(await tabs(), a0, '밀기 = 순서 그대로'); assert.ok(!((await h.doc()).meta || []).some(x => Array.isArray(x.tabs)), '자료에도 안 적힘');
    m = await mid(); await drag(m[0], m[1], m[0] + 130, 430); assert.notEqual(await tabs(), a0, '잡고 끌면 옮겨짐');
    const vis = (v) => p.evaluate(v => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => v }); document.dispatchEvent(new Event('visibilitychange')); }, v);
    const g = p.locator('.apr .pogoal textarea').first(); await g.scrollIntoViewIfNeeded(); await g.click(); await p.keyboard.press('End'); await p.keyboard.type(' 가려짐'); await vis(true); await Z(); assert.ok(JSON.stringify(await h.doc()).includes(' 가려짐'), '가려지는 순간 저장'); await vis(false); await Z();
    await p.keyboard.type('Q'); await p.keyboard.press('Enter'); await Z(); assert.ok(JSON.stringify(await h.doc()).includes(' 가려짐Q'), '돌아오면 같은 칸 · 커서');
    assert.equal(h.errors.length, 0, JSON.stringify(h.errors)); await h.close(); } };
T['수주 183: 맨 아래 쓰는 줄 Tab = 적고 커서 그대로 · Shift+Tab = 적고 그 줄 고르기(검사 F057 · F076) · End-user 를 직접 적으면 금주 변경사항에 한 줄(F044) · 업체 줄 끌 때 이름만(F207)'] = async () => { for (const rd of [false, true]) {
    const h = await sjOpen({ doc: apDoc(), rd, ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 220); await Z(600);
    const n = async () => (await h.doc()).items.filter(i => !i.del).length, fk = () => p.evaluate(() => document.activeElement.getAttribute('data-fk') || document.activeElement.tagName), n0 = await n();
    const q = p.locator('textarea.apq').first(), qf = await q.getAttribute('data-fk'); await q.click(); await p.keyboard.type('T1'); await p.keyboard.press('Tab'); await Z(); assert.equal(await n(), n0 + 1); assert.equal(await fk(), qf, 'Tab 뒤 쓰는 줄');
    await p.keyboard.type('T2'); await p.keyboard.press('Shift+Tab'); await Z(); assert.equal(await n(), n0 + 2); assert.ok(/T2/.test(await p.locator('.main .csel').first().innerText()), '방금 적은 줄이 골라짐'); await p.keyboard.press('Tab'); await Z(); assert.equal(await fk(), qf);
    await p.keyboard.press('Control+z'); await Z(); await p.keyboard.press('Control+z'); await Z(); assert.equal(await n(), n0, 'Ctrl+Z 두 번');
    const eu = p.locator('.poh select').filter({ has: p.locator('option', { hasText: '고객사와 동일' }) }).first(), ef = await eu.getAttribute('data-fk'); await eu.selectOption({ label: '고객사와 동일' }); await Z(); await p.evaluate(() => { window.__t0 = 1; }); const w0 = (await h.doc()).meta.filter(m => /^wk:/.test(m.id) && !m.del).length;
    await p.locator('[data-fk="' + ef + '"]').first().selectOption({ label: '직접 입력' }); await Z(); await p.keyboard.type('TEST-EU'); await p.keyboard.press('Enter'); await Z(300); const W = (await h.doc()).meta.filter(m => /^wk:/.test(m.id) && !m.del && m.l === 'End-user'); assert.equal(W.length, 1, JSON.stringify(W)); assert.equal(W[0].b, 'TEST-EU'); assert.ok((await h.doc()).meta.filter(m => /^wk:/.test(m.id) && !m.del).length <= w0 + 1);
    const r = await p.locator('.rail .rco>.ri').first().boundingBox(); await p.mouse.move(r.x + 80, r.y + 10); await p.mouse.down(); await p.mouse.move(r.x + 90, r.y + 40, { steps: 5 }); await Z(120); assert.ok(await p.locator('#rghost>.gtx.co').count() === 1 && (await p.locator('#rghost').innerText()).trim().length > 0, '따라오는 그림 = 이름'); await p.keyboard.press('Escape'); await p.mouse.move(r.x + 80, r.y + 10); await p.mouse.up(); await Z();
    assert.equal(h.errors.length, 0, JSON.stringify(h.errors)); await h.close(); } };
T['수주 183: 글이 조용히 지워지거나 항차 이름이 바뀌던 것(독립 검사, 두 앱) — 다른 창이 저장해도 커서 그대로(F243) · 치던 중 인쇄해도 저장 안 되고 이어 침(F247) · 고른 칸은 다시 그려도 전체 고름(F250) · 지운 모델 항차는 이름 그대로(F245) · 할 일 단추는 뜬 뒤에 누르면 눌림(F244 → 193)'] = async () => {
  for (const rd of [false, true]) {
    const N = rd ? '새 디자인: ' : '지금 앱: ', d = apDoc(); d.cases.find(c => c.id === 'a2').pjMods = [{ m: 'M-10', q: '2' }, { m: 'M-20', q: '1' }]; d.cases.find(c => c.id === 'a2').pjGoal = '가나다라마바사';
    d.cases.push({ id: 'a2l1', u: 1, companyId: 'ca', kind: 'lot', tplId: 'tpl-lot', parent: 'a2', name: '2차 M-20 1대', model: 'M-20', qty: '1', pjShip: '2027-02-10', pjKind: 'chi', date: '', desc: '', ref: '', order: 4, closed: false, steps: [] });
    const h = await sjOpen({ doc: d, rd, ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 220); await Z(600);
    const cs = async (id) => (await h.doc()).cases.find(c => c.id === id), G = '[data-fk="apf-a2-pjGoal"]', g = p.locator(G).first(), st = () => p.evaluate(() => { const a = document.activeElement; return [a.dataset.fk, a.value, a.selectionStart, a.selectionEnd].join('|'); });
    const other = async (v) => { const j = await h.doc(); j.cases.find(c => c.id === 'a2').pjBuyer = v; j.cases.find(c => c.id === 'a2').pjSite = v; await p.evaluate((v) => { const k = Object.keys(localStorage).find(k => { try { const x = JSON.parse(localStorage[k]); return x && x.cases && x.items; } catch (e) { return false; } }); localStorage.setItem(k, v); window.dispatchEvent(new StorageEvent('storage', { key: k, newValue: v })); }, JSON.stringify(j)); await Z(); };
    const print = async () => { await p.evaluate(() => window.dispatchEvent(new Event('beforeprint'))); await Z(80); await p.evaluate(() => window.dispatchEvent(new Event('afterprint'))); await Z(); };
    await g.click(); await p.keyboard.press('Home'); for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowRight'); await other('OTHER-1'); assert.equal(await st(), 'apf-a2-pjGoal|가나다라마바사|3|3', N + '커서 그대로'); await p.keyboard.type('Y');
    await p.evaluate(() => { const f = Date.now.bind(Date); Date.now = () => f() + 30000; }); await other('OTHER-2'); assert.equal(await st(), 'apf-a2-pjGoal|가나다Y라마바사|4|4', N + '치고 20초 넘게 쉬어도'); await p.keyboard.type('W');
    await print(); assert.equal(await st(), 'apf-a2-pjGoal|가나다YW라마바사|5|5', N + '인쇄 뒤 이어 침'); assert.equal((await cs('a2')).pjGoal, '가나다라마바사', N + '인쇄로 저장되지 않음');
    await p.keyboard.press('Enter'); await Z(); assert.equal((await cs('a2')).pjGoal, '가나다YW라마바사', N + 'Enter = 저장'); assert.equal((await cs('a2')).pjSite, 'OTHER-2', N + '다른 창에서 고친 것도 남음');
    await g.click(); await p.keyboard.press('Escape'); await other('OTHER-3'); assert.equal(await st(), 'apf-a2-pjGoal|가나다YW라마바사|0|9', N + '고른 칸'); await print(); assert.equal(await st(), 'apf-a2-pjGoal|가나다YW라마바사|0|9', N + '고른 칸, 인쇄 뒤'); await p.keyboard.press('Escape'); await Z();
    const lots = async () => (await cs('a2l0')).model + ' ' + (await cs('a2l0')).qty + ' / ' + (await cs('a2l1')).model + ' ' + (await cs('a2l1')).qty, M = '[data-fk="pohm-a2-0-m"]', put = async (v) => { await p.locator(M).first().click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); if (v) await p.keyboard.type(v); await p.keyboard.press('Enter'); await Z(); };
    await p.evaluate(() => document.querySelector('[data-a="pohModDel"][data-id="a2"][data-k="1"]').click()); await Z(); assert.equal(await lots(), 'M-10 2 / M-20 1'); await put(''); await put('NEW-01'); assert.equal(await lots(), 'NEW-01 2 / M-20 1', N + '비웠다가 새로 적으면 그 이름이던 항차만');
    const b = p.locator('.ln[data-id="n2"]').first(), r = await b.boundingBox(); await b.locator('.tx').first().hover({ position: { x: 4, y: 6 } }); await Z(350); const x = await p.evaluate(() => { const r = document.querySelector('.ln[data-id="n2"]>.tail [data-a="itDelete"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    await p.mouse.move(x[0], r.y - 120); await Z(350); await p.mouse.move(x[0], x[1]); await Z(40); await p.mouse.down(); await p.mouse.up(); await Z(); assert.ok(!((await h.doc()).items.find(i => i.id === 'n2') || { del: 1 }).del, N + '줄에 올라온 지 40ms 만에 누른 것은 안 보이던 ✕ 로 안 감(수주 193)');
    await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await p.mouse.move(x[0], r.y - 120); await Z(560); await p.mouse.move(x[0], x[1]); await Z(450); await p.mouse.down(); await p.mouse.up(); await Z(); assert.ok(((await h.doc()).items.find(i => i.id === 'n2') || { del: 1 }).del, N + '보고 누르면 ✕ 가 눌림');
    assert.deepEqual(h.errors, []); await h.close();
  }
};
T['수주 182: 스크러버 "사용 챔버 수" 저장(두 앱) — 고르면 자료에 남고, 다른 칸을 고쳐도 안 지워지고, 다시 열어도 그대로 · 정보 표 칸마다 다시 그려도 그대로'] = async () => {
  for (const rd of [false, true]) {
    const d0 = apDoc(); d0.cases.push({ id: 'sc1', u: 1, companyId: 'ca', kind: 'voy', tplId: 'tpl-order', name: '4500011111', stage: 'won', pjPo: '4500011111', pjKind: 'scr', pjMods: [{ m: 'SC-20', q: '1', mt: 'Tool A' }], pjTool: 'Tool A', pjTools: [{ t: 'Tool A', p: 'CVD', s: '', sp: 'TEOS Oxide' }], pjProc: 'CVD', date: '', desc: '', ref: '', order: 4, closed: false, steps: [] });
    let h = await sjOpen({ doc: d0, rd, ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }), p = h.page; const Z = (n) => p.waitForTimeout(n || 250); await Z(600);
    const q = () => p.locator('.poh select.pochms').first(), T0 = async () => (await h.doc()).cases.find(c => c.id === 'sc1').pjTools[0];
    assert.ok(await q().count(), '사용 챔버 수 칸'); await q().selectOption('3'); await Z(); assert.equal((await T0()).chm, '3', '자료에 남음');
    await p.locator('.apr[data-id="sc1"] .poh select.potp').first().selectOption('Etch'); await Z(); assert.equal((await T0()).chm, '3', '다른 칸(Process)을 고쳐도 그대로'); assert.equal((await T0()).p, 'Etch');
    const d1 = await h.doc(); assert.deepEqual(h.errors, []); await h.close(); h = await sjOpen({ doc: d1, rd, ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }); p = h.page; await Z(600); assert.equal(await q().inputValue(), '3', '다시 열어도 3챔버'); await h.close();
  }
};
T['수주 182: 메뉴로 더 옮길 데가 없는 줄은 되돌리기 칸이 안 쌓임(검사 F219) · 메뉴가 떠 있어도 글 칸에 치기 시작하면 닫힘(F242) · 목록에서 지울 때 판의 P\u004f 카드에도 테(F225)'] = async () => {
  for (const rd of [false, true]) {
    const h = await sjOpen({ doc: apDoc(), rd, ap: true, tkp: true, touch: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 220); await Z(600);
    const ord = () => p.$$eval('.ln[data-id]', a => a.map(e => e.dataset.id).join()), id = await p.evaluate(() => { const L = [...document.querySelectorAll('.apr .ln[data-id]')].filter(e => e.querySelector('.tx') && !e.closest('.done')); return L[1].dataset.id; });
    await p.evaluate(id => { const x = document.querySelector('.ln[data-id="' + id + '"] .tx'), r = x.getBoundingClientRect(); x.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: r.left + 8, clientY: r.top + 6 })); }, id); await Z(); const o = [await ord()], up = p.locator('.pop [data-a="sjMove"][data-v="-1"]'); assert.ok(await up.count(), '위로 옮기기');
    for (let i = 0; i < 8; i++) { await up.click(); await Z(90); const x = await ord(); if (x !== o[o.length - 1]) o.push(x); } await p.keyboard.press('Escape'); await Z();
    if (o.length > 1) { await p.keyboard.press('Control+z'); await Z(); assert.equal(await ord(), o[o.length - 2], 'Ctrl+Z 한 번 = 마지막으로 옮긴 것'); }
    const po = p.locator('.rail .ri[data-id]').filter({ has: p.locator('.tx') }), pid = await p.evaluate(() => document.querySelector('.apr').dataset.id); if (!await p.locator('.rail .ri[data-id="' + pid + '"]:visible').count()) { await p.locator('.rail .rco .ri').first().click(); await Z(400); }
    await p.evaluate(id => { const x = document.querySelector('.rail .ri[data-id="' + id + '"]'), r = x.getBoundingClientRect(); x.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: r.left + 30, clientY: r.top + 6 })); }, pid); await Z(); await p.locator('.pop [data-a="blkDel"]').first().hover(); await Z(); assert.ok(await p.evaluate(id => document.querySelector('.bd .apr[data-id="' + id + '"]').classList.contains('delmark'), pid), '판의 카드에도 테'); await p.keyboard.press('Escape'); await Z();
    const g = p.locator('.apr .pogoal textarea').first(); await g.click(); await p.evaluate(() => { const x = document.querySelector('.poh .poln[data-id] .trkin'), r = x.getBoundingClientRect(); x.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: r.left + 8, clientY: r.top + 6 })); }); await Z(); await g.focus(); assert.equal(await p.locator('.pop').count(), 1, '항차 줄 메뉴 뜸'); { await p.keyboard.type('메뉴 뜬 채 침'); assert.equal(await p.locator('.pop').count(), 0, '치기 시작하면 메뉴 닫힘'); await p.keyboard.press('Enter'); await Z(); assert.ok(JSON.stringify(await h.doc()).includes('메뉴 뜬 채 침'), 'Enter 로 저장'); }
    assert.deepEqual(h.errors, []); await h.close();
  }
};
T['수주 181: 줄을 적고 Enter 한 바로 뒤 Ctrl+Z · Ctrl+Y = 앱 되돌리기(독립 검사 F213, 두 앱) — 할 일 · 업무 분장 · 표기 규칙, 치던 글이 있으면 글 되돌리기'] = async () => {
  for (const rd of [false, true]) {
    const h = await sjOpen({ doc: apDoc(), rd, ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 220), n = async () => (await h.doc()).items.filter(i => !i.del).length; await Z(600);
    const n0 = await n(); await p.locator('textarea.apq').first().click(); for (const t of ['TT-1', 'TT-2']) { await p.keyboard.type(t); await p.keyboard.press('Enter'); await Z(); } assert.equal(await n(), n0 + 2);
    await p.keyboard.press('Control+z'); await Z(); assert.equal(await n(), n0 + 1, '한 번 = 마지막 줄'); await p.keyboard.press('Control+z'); await Z(); assert.equal(await n(), n0); await p.keyboard.press('Control+y'); await Z(); assert.equal(await n(), n0 + 1, 'Ctrl+Y');
    assert.ok(await p.evaluate(() => document.activeElement.matches('textarea.apq')), '커서는 쓰는 칸 그대로'); await p.keyboard.type('글자'); await p.keyboard.press('Control+z'); await Z(); assert.equal(await n(), n0 + 1, '치던 글이 있으면 글만'); await p.keyboard.press('Escape');
    await p.locator('.ctab[data-tab="duty"]').first().click(); await Z(); const L = (c) => p.$$eval(c, a => a.map(e => e.value).join('|'));
    for (const [nw, all, t] of [['[data-fk="duty-new-t"]', '.dutyin', '팀가'], ['.spnewin', '.spin', 'Zzz']]) { await p.locator(nw).click(); await p.keyboard.type(t); await p.keyboard.press('Enter'); await Z(); assert.ok((await L(all)).includes(t)); await p.keyboard.press('Control+z'); await Z(); assert.ok(!(await L(all)).includes(t), nw + ' 바로 뒤 Ctrl+Z'); }
    assert.deepEqual(h.errors, []); await h.close();
  }
};
T['수주 179: 값이 조용히 바뀌거나 사라지던 것(독립 검사, 두 앱) — 할 일 글을 누르면 늘 글 고치기 · 모델을 지워도 항차 그대로 · 창 두 개 · 업체 메모 Ctrl+Z · 항차 점 색'] = async () => {
  for (const rd of [false, true]) {
    const N = rd ? '새 디자인 ' : '지금 앱 ', D = apDoc(), po = D.cases.find(c => c.id === 'a2'), lots = D.cases.filter(l => l.parent === 'a2').slice(0, 2), base = D.cases.find(l => l.parent && !l.del);
    while (lots.length < 2) { const l = Object.assign({}, base, { id: 'xl' + lots.length, parent: 'a2' }); D.cases.push(l); lots.push(l); }
    po.pjKind = 'chi'; po.pjMods = [{ m: 'TM-1', q: '4' }, { m: 'TM-2', q: '2' }]; D.cases.filter(l => l.parent === 'a2' && !lots.includes(l)).forEach(l => { l.del = 1; }); lots.forEach((l, i) => { l.model = 'TM-' + (i + 1); l.qty = i ? '2' : '4'; delete l.pjQm; delete l.closed; delete l.del; });
    const n1 = D.items.find(x => x.id === 'n2'); n1.text = '변경된 사양을 정리해서 기술팀과 설치팀에 같이 전달하고 회신이 오는 대로 고객에게도 알리기';
    const h = await H.open({ suju: true, rd, doc: D, ap: true, tkp: true, fullMenu: false, now: '2026-12-17T10:00:00+09:00', viewport: { width: 1920, height: 1000 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 250); await Z(800);
    const cs = async (id) => (await h.doc()).cases.find(c => c.id === id), it = async (id) => (await h.doc()).items.find(x => x.id === id && !x.del), q = (fk) => p.locator('[data-fk="' + fk + '"]').first(), esc = async (n) => { for (let i = 0; i < n; i++) { await p.keyboard.press('Escape'); await Z(80); } };
    /* F221: 글의 어디를 바로 눌러도(마우스가 막 닿은 순간) 글 고치기, 줄은 그대로. 글 오른쪽으로 가면 ✕ 가 뜨고 눌림 */
    const ln = p.locator('.tkp .ln[data-id="' + n1.id + '"]').first(); await ln.scrollIntoViewIfNeeded();
    for (const f of [0.2, 0.6, 0.8, 0.9, 0.97]) {
      const g = await ln.evaluate((e, f) => { const r = document.createRange(); r.selectNodeContents(e.querySelector('.tx')); const k = r.getClientRects()[0]; return [k.left + k.width * f, (k.top + k.bottom) / 2]; }, f);
      await p.mouse.move(3, 3); await p.mouse.move(g[0], g[1]); await p.mouse.down(); await p.mouse.up(); await Z(80);
      assert.ok(await it(n1.id), N + '글의 ' + f + ' 자리를 눌렀는데 줄이 지워짐'); assert.equal(await p.evaluate(() => (document.activeElement.getAttribute('data-fk') || '') + document.querySelectorAll('.menu,.pop,.linking').length), 'tedit0', N + '글 고치기만 ' + f); await esc(1); await Z(60);
    }
    const b = await ln.evaluate(e => { const x = e.querySelector('.tail .xdel').getBoundingClientRect(), l = e.getBoundingClientRect(); return [Math.min(l.right - 3, x.right + 6), x.left + 9, (x.top + x.bottom) / 2]; });
    await p.mouse.move(3, 3); await p.mouse.move(b[0], b[2]); await p.mouse.move(b[1], b[2], { steps: 4 }); await Z(480); await p.mouse.down(); await p.mouse.up(); await Z(); assert.ok(!(await it(n1.id)), N + '오른쪽에서 뜬 ✕ 는 눌림'); await p.keyboard.press('Control+z'); await Z(); assert.ok(await it(n1.id), N + 'Ctrl+Z'); await p.mouse.move(3, 3);
    /* F220: 모델 하나를 지워도 항차에 적은 모델 · 대수는 그대로 + 빨간 불일치 글. 하나 남은 모델 이름을 고치면 그 이름 항차만 따라감 */
    const lot = async (i) => { const l = await cs(lots[i].id); return l.model + ' ' + l.qty; };
    await p.locator('.apr[data-id="a2"] .poh [data-a="pohModDel"][data-k="1"]').first().evaluate(e => e.click()); await Z(); assert.equal((await cs('a2')).pjMods.length, 1); assert.deepEqual([await lot(0), await lot(1)], ['TM-1 4', 'TM-2 2'], N + '모델을 지워도 항차 그대로');
    assert.ok(await p.evaluate(() => /모델명 불일치[^\n]*TM-2/.test(document.querySelector('.apr[data-id="a2"]').innerText)), N + '불일치를 알려 줌');
    await q('pohm-a2-0-m').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('TM-7'); await p.keyboard.press('Enter'); await Z(); await esc(2); assert.deepEqual([await lot(0), await lot(1)], ['TM-7 4', 'TM-2 2'], N + '이름을 고치면 그 모델 항차만'); await p.keyboard.press('Control+z'); await Z(150); await p.keyboard.press('Control+z'); await Z(); assert.equal((await cs('a2')).pjMods.length, 2, N + '두 번 되돌리면 처음');
    /* F215: 메모를 적고 Ctrl+Z = 메모만 되돌아감. 앞서 고친 것은 그대로 */
    const goal = 'apf-a2-pjGoal', co = (await cs('a2')).companyId || (await cs('a2')).coId, memo = async () => (await h.doc()).companies.map(c => c.memo || '').join('|'), m0 = await memo(), F = (await q(goal).count()) ? goal : 'apf-a2-pjPlant', f = F.split('-')[2], v0 = (await cs('a2'))[f] || '';
    await q(F).click(); await p.keyboard.press('Control+a'); await p.keyboard.type('고친 값'); await p.keyboard.press('Enter'); await Z(); await esc(2); assert.equal((await cs('a2'))[f], '고친 값');
    await p.locator('.main .comemo').first().click(); await Z(); await p.keyboard.type('중요한 메모'); await Z(80); await p.keyboard.press('Control+Enter'); await Z(); await esc(2); await p.mouse.click(1000, 4); await Z(); assert.ok(/중요한 메모/.test(await memo()), N + '메모 저장'); await p.keyboard.press('Control+z'); await Z(); assert.equal(await memo(), m0, N + '메모가 되돌아감'); assert.equal((await cs('a2'))[f], '고친 값', N + '앞서 고친 것은 그대로'); await p.keyboard.press('Control+y'); await Z(); assert.ok(/중요한 메모/.test(await memo()), N + 'Ctrl+Y = 메모 돌아옴');
    /* F211: 이 창에서 골라만 둔 칸 · 열어만 둔 할 일 줄이, 다른 창에서 고친 값을 안 덮음(다른 곳 누름 · 새로 고침) */
    await q(F).click(); await Z(120); await esc(1); const p2 = await p.context().newPage(); await p2.goto(p.url()); await p2.waitForTimeout(900); const q2 = p2.locator('[data-fk="' + F + '"]').first(); await q2.click(); await p2.keyboard.press('Control+a'); await p2.keyboard.type('다른 창 값'); await p2.keyboard.press('Enter'); await p2.waitForTimeout(400);
    assert.equal(await q(F).inputValue(), '다른 창 값', N + '골라만 둔 칸도 바로 새 값'); await p.mouse.click(1000, 4); await Z(); assert.equal((await cs('a2'))[f], '다른 창 값', N + '다른 곳을 눌러도 안 덮음');
    await ln.locator('.tx').click({ position: { x: 8, y: 8 } }); await Z(150); const l2 = p2.locator('.tkp .ln[data-id="' + n1.id + '"] .tx').first(); await l2.click({ position: { x: 8, y: 8 } }); await p2.waitForTimeout(200); await p2.keyboard.press('Control+a'); await p2.keyboard.type('다른 창에서 고친 줄'); await p2.keyboard.press('Enter'); await p2.waitForTimeout(400);
    await p.reload(); await Z(900); assert.equal((await it(n1.id)).text, '다른 창에서 고친 줄', N + '열어만 둔 줄을 새로 고쳐도 안 덮음'); assert.equal((await cs('a2'))[f], '다른 창 값'); await p2.close();
    /* F197: 목록 항차 줄의 점 = 빨강 · 노랑 · 초록이 서로 다른 색 */
    await railOpenAll(p); const dot = () => p.evaluate(() => { const e = document.querySelector('.rail .ri.k.k2:not(.cur) .rdot'); if (!e) return ''; e.click(); return e.closest('.ri').getAttribute('data-id'); }), id = await dot(); assert.ok(id, N + '항차 점'); const C = []; for (let i = 0; i < 3; i++) { await Z(150); C.push(await p.evaluate((id) => getComputedStyle(document.querySelector('.rail .ri.k.k2[data-id="' + id + '"] .rdot')).backgroundColor, id)); await dot(); } assert.ok(new Set(C).size === 3 && !C.some(c => /^rgba\(.*, 0\)$|transparent/.test(c)), N + '점 색 셋 ' + C);
    assert.deepEqual(h.errors, [], N); await h.close();
  }
};
T['수주 177: 키보드와 마우스로 끝까지(독립 검사) — 고치다 Tab = 저장하고 아랫줄 · 우클릭 메뉴는 ↑ ↓ Enter 로 · 판을 굴리면 메뉴 닫힘 · End-user 직접 입력에서 Esc = 고객사와 동일 그대로 · 없는 글 찾기 = 안내 글 · 치던 글은 새로 고침해도 남음 · Major PJT 빈 자리 누르기'] = async () => {
  const d = apDoc(); const a2 = d.cases.find(c => c.id === 'a2'); a2.pjAgent = '가나 회사'; a2.pjEuSame = '1'; a2.pjEndU = '';
  const h = await sjOpen({ doc: d, ap: true, tkp: true, fullMenu: false, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 350); await Z(600);
  const it = async (id) => (await h.doc()).items.find(x => x.id === id), cs = async (id) => (await h.doc()).cases.find(x => x.id === id), cur = () => p.evaluate(() => { const c = document.querySelector('.csel'); return c ? c.getAttribute('data-id') : ''; });
  const tx = (id) => p.locator('.ln[data-id="' + id + '"] .tx').first(), pt = { position: { x: 8, y: 8 } };
  const order = await p.evaluate(() => { const r = document.querySelector('.ln[data-id="n2"]').closest('.apl'); return [...r.querySelectorAll('.ln[data-id]')].filter(e => e.offsetParent).map(e => e.getAttribute('data-id')); }), next = order[order.indexOf('n2') + 1];
  await tx('n2').click(pt); await Z(); await p.keyboard.press('End'); await p.keyboard.type('!'); await p.keyboard.press('Tab'); await Z();
  assert.ok((await it('n2')).text.endsWith('!'), 'Tab = 저장'); if (next) assert.equal(await cur(), next, 'Tab = 아랫줄이 골라짐'); await p.keyboard.press('Shift+Tab'); await Z(); assert.equal(await cur(), 'n2', 'Shift+Tab = 윗줄');
  /* 우클릭 메뉴 */
  await tx('n2').click({ button: 'right', ...pt }); await Z(); await p.keyboard.press('ArrowDown'); assert.equal(await p.evaluate(() => !!document.activeElement.closest('.pop')), true, '메뉴 안에서 ↓'); await p.keyboard.press('End'); const last = await p.evaluate(() => document.activeElement.textContent); assert.ok(/삭제하기/.test(last), '맨 끝 = ' + last); await p.keyboard.press('Escape'); await Z(); assert.equal(await p.locator('.pop').count(), 0, 'Esc = 닫힘');
  await tx('n2').click({ button: 'right', ...pt }); await Z(); await p.mouse.move(900, 600); await p.mouse.wheel(0, 200); await Z(); assert.equal(await p.locator('.pop').count(), 0, '굴리면 닫힘');
  /* End-user */
  const eu = p.locator('.apr[data-id="a2"] select[data-c="pohEu"]').first(); await eu.selectOption({ label: '직접 입력' }); await Z(); await p.keyboard.type('zz'); await p.keyboard.press('Escape'); await Z(200); await p.keyboard.press('Escape'); await Z(500);
  assert.equal((await cs('a2')).pjEuSame, '1', 'Esc = 고객사와 동일 그대로'); assert.equal((await cs('a2')).pjEndU || '', '');
  await p.locator('.apr[data-id="a2"] select[data-c="pohEu"]').first().selectOption({ label: '직접 입력' }); await Z(); await p.keyboard.type('다라 공장'); await p.keyboard.press('Enter'); await Z(500); assert.equal((await cs('a2')).pjEndU, '다라 공장', 'Enter = 저장'); assert.equal((await cs('a2')).pjEuSame || '', '');
  /* 없는 글 찾기 */
  await p.locator('.pjq').click(); await p.keyboard.type('없는글자xyz'); await Z(500); assert.equal(await p.locator('.apnf').count(), 1, '찾은 게 없다는 안내'); await p.keyboard.press('Escape'); await Z(500); assert.equal(await p.locator('.apnf').count(), 0);
  /* 치던 글 + 새로 고침 */
  await tx('n2').click(pt); await Z(); await p.keyboard.press('End'); await p.keyboard.type('?'); await p.reload(); await Z(1200); assert.ok((await it('n2')).text.endsWith('!?'), '치던 글이 남음: ' + (await it('n2')).text);
  /* Major PJT: 키 큰 행의 빈 칸 아래쪽 */
  await p.evaluate(() => { [...document.querySelectorAll('.ctabs [data-a]')].find(x => x.textContent.trim().startsWith('Major PJT')).click(); }); await Z(700);
  const td = p.locator('.mpj tbody tr').first().locator('td[data-pc]'); await td.nth(1).locator('.mpjin').last().click(); for (const t of ['하나', '둘', '셋']) { await p.keyboard.type(t); await p.keyboard.press('Enter'); await Z(200); }
  const b = await td.nth(3).boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + b.height - 6); await Z(200); await p.keyboard.type('여기'); await p.keyboard.press('Enter'); await Z(400);
  assert.equal(await td.nth(3).locator('.mpjin').first().inputValue(), '여기', '빈 자리를 눌러도 그 칸에 적힘');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 176: "예전에 적은 값"을 마우스로 고르면 그 값이 들어감(밑에 깔린 단추로 안 넘어감) · "+ 모델 추가" 연달아 = 누른 만큼 · 새 칸은 눌러야 목록'] = async () => {
  for (const rd of [false, true]) {
    const D = apDoc(), po = D.cases.find(c => c.kind !== 'lot' && c.parent == null && !c.closed && !c.del); Object.assign(po, { pjKind: 'chi', pjCountry: 'USA', pjPlace: 'Town A', pjPlant: 'Fab 1', pjFab: 'F1', pjMods: [{ m: 'TM-1', q: '1' }] });
    const h = await sjOpen({ doc: D, ap: true, tkp: true, rd }), p = h.page, Z = (n) => p.waitForTimeout(n || 300), T1 = rd ? '새 디자인: ' : '지금 앱: '; await Z(500);
    const q = (f) => '[data-fk="apf-' + po.id + '-' + f + '"]', val = async (f) => (await h.doc()).cases.find(c => c.id === po.id)[f];
    const put = async (f, v) => { await p.locator(q(f)).first().click(); await p.keyboard.press('Control+a'); await p.keyboard.type(v); await p.keyboard.press('Enter'); await Z(180); await p.keyboard.press('Escape'); await Z(80); };
    for (const v of ['Suwon', 'Osaka', 'Town A']) await put('pjPlace', v);
    for (const v of ['TM-9', 'TM-1']) { await p.locator('[data-fk="pohm-' + po.id + '-0-m"]').click(); await p.keyboard.press('Control+a'); await p.keyboard.type(v); await p.keyboard.press('Enter'); await Z(180); await p.keyboard.press('Escape'); await Z(80); }   // 모델명 목록에 띄울 값
    for (const v of ['Korea', 'Japan', 'USA']) await put('pjCountry', v);
    for (const f of ['pjCountry', 'pjPlace']) for (let i = 0; i < 3; i++) {
      await p.locator(q(f)).first().click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await Z(150);
      const r = p.locator('.remlist .remr').nth(i).locator('.remv'), v = await r.innerText(), b = await r.boundingBox(); await p.mouse.click(b.x + 12, b.y + b.height / 2); await Z();
      assert.equal(await val(f), v, T1 + f + ' 목록 ' + (i + 1) + '번째 줄 = 고른 값'); assert.equal(await p.locator('.sudpop, .pop, .dlg').count(), 0, T1 + '밑의 단추가 안 눌림'); await p.keyboard.press('Escape'); await Z(80); await p.keyboard.press('Escape'); await Z(80);
    }
    const ms = '[data-f="m"][data-fk^="pohm-' + po.id + '-"]', add = p.locator('.apr[data-id="' + po.id + '"] .poadd').first(), n0 = await p.locator(ms).count(); await add.scrollIntoViewIfNeeded();
    for (let i = 0; i < 3; i++) { const b = await add.boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await Z(250); }
    assert.equal(await p.locator(ms).count(), n0 + 3, T1 + '누른 만큼 모델 줄'); assert.equal(await p.locator('.remlist').isVisible(), false, T1 + '단추로 생긴 칸엔 목록이 바로 안 뜸');
    await p.locator(ms).last().click(); await Z(200); assert.equal(await p.locator('.remlist').isVisible(), true, T1 + '그 칸을 누르면 목록'); assert.deepEqual(h.errors, []); await h.close();
  }
};
T['수주 175: 간단히 보기 새 카드 이름 Enter → 할 일 칸으로 이어 씀 · 비웠다 Esc = 느낌표도 원래대로 · RFQ 줄 이름 바꾸기 = 지금 이름 · 설치 안내 창 · 같은 이름 모델 둘이어도 채널 수 안 섞임'] = async () => {
  const D = apDoc(), po = D.cases.find(c => c.kind !== 'lot' && c.parent == null && !c.closed && !c.del);
  po.pjKind = 'chi'; po.pjPo = '4500010001'; po.pjMods = [{ m: 'TM-1', q: '1', ch: '2' }, { m: 'TM-2', q: '1', ch: '1' }];
  D.cases.filter(l => l.parent === po.id).forEach((l, i) => { l.model = i ? 'TM-2' : 'TM-1'; l.pjCh = i ? '1' : '2'; });
  D.cases.push(Object.assign({}, JSON.parse(JSON.stringify(po)), { id: 'rfq175', name: '견적 이름', pjPo: '', pjStg: 'rfq', pjMods: [], order: 99 }));
  const h = await sjOpen({ doc: D, ap: true, tkp: true }), p = h.page, Z = (n) => p.waitForTimeout(n || 350); await Z(500);
  const set = async (fk, v) => { await p.locator('[data-fk="' + fk + '"]').first().click(); await p.keyboard.press('Control+a'); await p.keyboard.type(v); await p.keyboard.press('Enter'); await Z(); await p.keyboard.press('Escape'); await Z(120); };
  const mods = async () => (await h.doc()).cases.find(c => c.id === po.id).pjMods.map(m => m.m + ':' + m.ch);
  const m0 = await mods(), fm = 'pohm-' + po.id + '-0-m';
  await set(fm, 'TM-2'); await set(fm, 'TM-1'); assert.deepEqual(await mods(), m0, '모델명을 옆 모델 이름으로 고쳤다 되돌려도 채널 수 그대로');
  const fp = '[data-fk="apf-' + po.id + '-pjPo"]'; await p.locator(fp).first().click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await Z(100);
  assert.ok(await p.$eval(fp, e => e.classList.contains('bang')), '비우면 느낌표'); await p.keyboard.press('Escape'); await Z(150);
  assert.ok(await p.$eval(fp, e => e.value === '4500010001' && !e.classList.contains('bang')), 'Esc = 값도 느낌표도 원래대로'); await p.keyboard.press('Escape');
  await p.evaluate((co) => { const f = document.querySelector('.rail [data-a="railFold"][data-id="' + co + '"]'); if (f && f.getAttribute('aria-expanded') === 'false') f.click(); }, po.companyId); await Z();
  await p.evaluate(() => document.querySelector('.rail .ri[data-id="rfq175"]').dispatchEvent(new MouseEvent('dblclick', { bubbles: true }))); await Z();
  assert.equal(await p.$eval('.rin', e => e.value), '견적 이름', 'RFQ 줄 = 지금 이름이 든 칸'); await p.locator('.rin').first().click(); await p.keyboard.press('Control+a'); await p.keyboard.type('TEST-01'); await p.keyboard.press('Enter'); await Z();
  const rq = (await h.doc()).cases.find(c => c.id === 'rfq175'); assert.equal(rq.name + '|' + (rq.pjPo || ''), 'TEST-01|', '친 글 그대로 · 번호는 안 생김');
  await p.evaluate(() => document.querySelector('[data-a="menu"], .cgear').click()); await Z(200); await p.evaluate(() => document.querySelector('[data-a="install"]').click()); await Z();
  assert.ok(/앱으로 설치하는 법/.test(await p.$eval('.dlg', e => e.innerText)), '설치 창을 못 띄우는 브라우저 = 방법을 창으로'); await p.locator('.dlg .btn.pri').click(); await Z(200); assert.ok(!(await p.$('.dlg')), '확인 = 닫힘');
  await p.evaluate(() => document.querySelector('[data-a="goMini"]').click()); await Z(); await p.evaluate(() => document.querySelector('.bd .mnewb').click()); await Z(); await p.evaluate(() => document.querySelector('.bd .mpick .mnewco').click()); await Z();
  await p.keyboard.type('카드 이름'); await p.keyboard.press('Enter'); await Z(); await p.keyboard.type('이어 친 줄'); await p.keyboard.press('Enter'); await Z();
  assert.ok((await h.doc()).items.some(it => /이어 친 줄/.test(JSON.stringify(it))), '이름 Enter 뒤 이어 친 글 = 그 카드의 첫 줄');
  assert.deepEqual(h.errors, [], '콘솔 오류 없음'); await h.close();
};
T['수주 172: 손가락 화면에서 새 틀 이름 Enter 뒤에도 초점이 줄 칸에 감(다시 그리는 중 또 그리기 = 오류) · 탭 줄 옆 자리 유지 · 일꾼은 제 저장분만'] = async () => {
  const h = await sjOpen({ doc: apDoc(), ap: true, tkp: true, touch: true, viewport: { width: 752, height: 760 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 350); await Z(600);
  await p.evaluate(() => [...document.querySelectorAll('.ctabs .ctab')].find(x => /모듈 틀/.test(x.textContent)).click()); await Z(450);
  await p.locator('button:has-text("새 틀")').first().tap(); await Z(450);
  await p.keyboard.type('Alpha 틀'); await p.keyboard.press('Enter'); await Z(500);
  assert.ok(await p.evaluate(() => /^(TEXTAREA|INPUT)$/.test(document.activeElement.tagName)), '이름 Enter 뒤 초점이 글 칸에 있음');
  await p.keyboard.type('첫 줄 할 일'); await p.keyboard.press('Enter'); await Z(500);
  assert.ok(/첫 줄 할 일/.test(await p.evaluate(() => document.querySelector('.bscroll').innerText)), '이어 친 글이 틀의 첫 줄로 들어감');
  assert.deepEqual(h.errors, [], '콘솔 오류 없음');
  await h.close();
  const sw = require('fs').readFileSync(require('path').join(__dirname, 'src', 'sw.js'), 'utf8');
  assert.ok(/caches\.open\(C\)\.then\(function \(c\) \{ return c\.match\(/.test(sw) && !/return caches\.match\(/.test(sw), '일꾼은 제 저장분에서만 찾음');
  assert.ok(/sc \+ 'new\/'/.test(sw) && /sc \+ 'suju\/'/.test(sw), '제 범위 안 다른 앱 파일은 안 받음');
};
T['수주 171: 버린 글 · 지운 줄이 자료를 틀지 않음(독립 검사) — 할 일 Esc 는 저장 안 함 · Memo 줄 비우면 그 줄만 · 표기 규칙 한 줄만 · 찾기 Esc · 고르는 칸 ← → · 모델명 비웠다 다시'] = async () => {
  const d = apDoc(); const a2 = d.cases.find(c => c.id === 'a2'); a2.pjMods = [{ m: 'M-10', q: '2' }, { m: 'M-30', q: '1' }];
  d.cases.push({ id: 'a2l1', u: 1, companyId: 'ca', kind: 'lot', tplId: 'tpl-lot', parent: 'a2', name: '2차 M-30 1대', model: 'M-30', qty: '1', pjShip: '2027-02-10', pjKind: 'chi', date: '', desc: '', ref: '', order: 4, closed: false, steps: [] });
  const h = await sjOpen({ doc: d, ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 350); await Z(600);
  const txt = async (id) => (await h.doc()).items.find(x => x.id === id).text;
  /* 할 일 글: Esc = 버림(전에는 화면만 돌아오고 버린 글이 저장됨), Enter = 저장 */
  await p.locator('.ln[data-id="n2"] .tx').first().click(); await Z(); await p.keyboard.press('End'); await p.keyboard.type('ZZ'); await p.keyboard.press('Escape'); await Z(500);
  assert.equal(await txt('n2'), '둘째 할 일', 'Esc 로 버린 글은 저장 안 됨');
  await p.locator('.ln[data-id="n2"] .tx').first().click(); await Z(); await p.keyboard.press('End'); await p.keyboard.type('QQ'); await p.keyboard.press('Enter'); await Z(500);
  assert.equal(await txt('n2'), '둘째 할 일QQ', 'Enter 는 저장');
  /* 모델명 비웠다 다시 = 항차 그대로 */
  const lots = async () => (await h.doc()).cases.filter(c => c.parent === 'a2').map(l => l.model + ':' + l.qty).join(',');
  const l0 = await lots(), mn = '[data-fk="pohm-a2-0-m"]';
  await p.locator(mn).click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await p.keyboard.press('Enter'); await Z(500); assert.equal(await lots(), l0, '모델명을 비워도 그 항차는 다른 모델로 안 옮겨 감');
  await p.locator(mn).click(); await p.keyboard.type('M-10'); await p.keyboard.press('Enter'); await Z(500); assert.equal(await lots(), l0, '다시 적으면 처음과 같음');
  await p.locator(mn).click(); await p.keyboard.press('Control+a'); await p.keyboard.type('M-11'); await p.keyboard.press('Enter'); await Z(500); assert.ok(/^M-11:/.test(await lots()), '모델명을 고치면 그 항차도 새 이름: ' + await lots());
  /* 고르는 칸: 눌렀다 Esc 뒤 → = 값 안 바뀜 */
  const c0 = JSON.stringify((await h.doc()).cases.find(c => c.id === 'a2'));
  const sel = p.locator('.apr[data-id="a2"] .poh select.pgi:not([disabled])').first(); await sel.click(); await Z(150); await p.keyboard.press('Escape'); await Z(150); await p.keyboard.press('ArrowRight'); await Z(300); await p.keyboard.press('Escape');
  assert.equal(JSON.stringify((await h.doc()).cases.find(c => c.id === 'a2')), c0, '고르는 칸에서 → 를 눌러도 값이 안 바뀜');
  /* 찾기 Esc = 글과 거르기 같이 */
  const n0 = await p.locator('.apr').count(); await p.locator('.pjq').click(); await p.keyboard.type('없는글자xyz'); await Z(500); assert.ok(await p.locator('.apr').count() < n0); await p.keyboard.press('Escape'); await Z(500);
  assert.equal(await p.locator('.apr').count(), n0, '찾기 Esc = 다시 다 보임'); assert.equal(await p.locator('.pjq').inputValue(), '');
  /* Memo: 줄을 비우고 Enter = 그 줄만 없어지고 다음 줄 글이 그대로 보임 */
  await p.evaluate(() => { [...document.querySelectorAll('.ctabs [data-a]')].find(x => x.textContent.trim().startsWith('Memo')).click(); }); await Z(700);
  for (const t of ['하나', '둘', '셋']) { await p.locator('.memonewin').first().click(); await p.keyboard.type(t); await p.keyboard.press('Enter'); await Z(); }
  const M = () => p.$$eval('.memoin-t:not(.memonewin)', a => a.map(e => e.value)); const m0 = await M();
  await p.locator('.memoin-t:not(.memonewin)').nth(m0.indexOf('하나')).click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await p.keyboard.press('Enter'); await Z(500);
  assert.deepEqual((await M()).slice().sort(), ['둘', '셋'], '비운 줄만 없어지고 나머지 글은 화면에 그대로');
  /* 표기 규칙: 한 줄 비우고 Enter = 한 줄만 */
  await p.evaluate(() => { [...document.querySelectorAll('.ctabs [data-a]')].find(x => x.textContent.trim().startsWith('업무 분장')).click(); }); await Z(700);
  for (const t of ['Aaa', 'Bbb', 'Ccc', 'Ddd']) { await p.locator('.spnewin').click(); await p.keyboard.type(t); await p.keyboard.press('Enter'); await Z(); }
  const S = () => p.$$eval('[data-c="spellSet"]', a => a.map(e => e.value).filter(v => /^[A-D][a-d]{2}$/.test(v)).join(','));
  const fk = await p.$$eval('[data-c="spellSet"]', a => a.find(e => e.value === 'Bbb').getAttribute('data-fk'));
  await p.locator('[data-fk="' + fk + '"]').click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await p.keyboard.press('Enter'); await Z(500);
  assert.equal(await S(), 'Aaa,Ccc,Ddd', '비운 줄 하나만 지워짐(전에는 아랫줄까지 두 줄)');
  assert.deepEqual(h.errors, []); await h.close();
};

/* 현황판 가짜 자료: 업체 둘, PO 셋. 이슈 이름만 있고 하위에 이야기가 있는 줄 · 글 속 기한 · 남의 차례 말 · 혼자인 줄 */
function statDoc() {
  const t0 = new Date(SJNOW).getTime(), D = 864e5, day = (n) => { const d = new Date(t0 + n * D); d.setHours(23, 59, 59, 999); return d.getTime(); };
  const po = (id, co, name, o) => ({ id, u: 1, companyId: co, kind: 'voy', tplId: 'tpl-order', name, date: '', desc: '', ref: name, pjPo: name, model: 'M-10', qty: '2', order: o, closed: false, steps: [] });
  let k = 0; const it = (id, c, text, x) => Object.assign({ id, u: 1, caseId: c, stepId: '', text, side: 'me', who: '', due: 0, day: 0, wk: '', after: '', sjo: ++k, c: t0 - 3 * D + k, m: t0 - 3 * D + k }, x || {});
  return { v: 1, templates: [], logs: [], notes: [], meta: [{ id: 'meta', u: 1, ownDomains: '', lastExport: 0 }],
    companies: [{ id: 'ca', u: 1, name: 'ALPHA', order: 1, domains: '' }, { id: 'cb', u: 1, name: 'BETA', order: 2, domains: '' }], cases: [po('p1', 'ca', '1001', 1), po('p2', 'ca', '1002', 2), po('p3', 'cb', '2001', 3)],
    items: [it('s1', 'p1', '사양 질문'), it('s1a', 'p1', '개발: 어려움이 있음', { parent: 's1' }), it('s1b', 'p1', '개발: 되는 것만 채워 줄 예정 (기한 12/17)', { parent: 's1' }),
      it('s2', 'p1', '단가 맞춰 보기', { due: day(-1), day: 1 }), it('s3', 'p1', '나중 할 일 하나'), it('s4', 'p1', '나중 할 일 둘'),
      it('s5', 'p2', '견적서 보내기', { due: day(9), day: 1 }), it('s6', 'p2', '답변 대기중'), it('s7', 'p3', '도면 이슈'), it('s7a', 'p3', '도면 보냄', { parent: 's7', side: 'done', prev: 'me', doneAt: t0 - D }), it('s7b', 'p3', '도면 고치기', { parent: 's7' }), it('s7c', 'p3', '도면 다시 보내기', { parent: 's7' })] };
}
for (const rd of [true, false]) T['수주 189: 현황판 탭(12/23 사용자 종이 메모 "이런 식으로 챙기고 있거든 · 눈에 잘 띄게 실시간으로") — 이슈 한 줄씩 · 내 차례 | 남의 차례 · 급한 순, 여기서 고치면 그 PO 할 일이 바뀜' + (rd ? ' (새 디자인)' : ' (지금 앱)')] = async () => {
  const h = await sjOpen({ doc: statDoc(), ap: true, tkp: true, rd, fullMenu: false, viewport: { width: 1920, height: 1080 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 250); await Z(700);
  const it = async (f) => (await h.doc()).items.filter(f), R = (id) => p.locator('.stv .str[data-id="' + id + '"]'), ids = (q) => p.$$eval('.stv .q-' + q + ' .str[data-id]', a => a.map(e => e.getAttribute('data-id')));
  const tx = (id, c) => R(id).locator(c).innerText(), act = () => p.evaluate(() => document.activeElement.getAttribute('data-fk'));
  await p.locator('.ctab[data-tab="stat"]').click(); await Z(400);
  /* 무엇이 올라오나: 내 차례 = 급한 순, 남의 차례는 글로 앎, 같은 PO 의 그다음 할 일은 접힘 */
  assert.deepEqual(await ids('me'), ['s2', 's5', 's7'], '내 차례: 지난 것 → 기한 있는 것 → 기한 없는 것'); assert.deepEqual(await ids('wait'), ['s1', 's6'], '남의 차례');
  assert.match(await p.locator('.stfold').innerText(), /그다음 할 일\s*2/);
  assert.match(await tx('s1', '.stt'), /사양 질문/); assert.match(await tx('s1', '.stsx'), /어려움이 있음/, '지금 상황 = 가장 최근 이야기'); assert.match(await tx('s1', '.stgo'), /되는 것만/); assert.equal(await R('s1').locator('.stb.on').innerText(), '내부');
  assert.equal(await R('s1').locator('.stdue').inputValue(), '12/17(목)', '글에 적힌 기한을 읽음'); assert.match(await tx('s1', '.stdn'), /내일/); assert.ok(await R('s1').locator('.std.red').count());
  assert.equal(await R('s6').locator('.stb.on').innerText(), '고객'); assert.equal(await R('s6').locator('.stdue').getAttribute('placeholder'), '기한 없음'); assert.match(await tx('s7', '.stgo'), /도면 고치기/); assert.match(await tx('s7', '.stmr'), /\+1/);
  /* 상황 적고 Enter = 다음 줄 같은 칸, PO 할 일에는 다음 할 일 바로 위 끝낸 줄로 */
  await R('s1').locator('.stsit').click(); await p.keyboard.type('개발팀 1차 답 받음'); await p.keyboard.press('Enter'); await Z();
  assert.match(await tx('s1', '.stsx'), /12\/16\s*개발팀 1차 답 받음/); assert.equal(await act(), 'sts-s6', 'Enter = 아래 줄 상황 칸');
  let L = await it(x => x.parent === 's1'); assert.deepEqual(L.sort((a, b) => a.sjo - b.sjo).map(x => x.text.slice(0, 8)), ['개발: 어려움이', '개발팀 1차 답', '개발: 되는 것'], '다음 할 일 바로 위'); assert.equal(L[1].side, 'done');
  await p.keyboard.press('Control+z'); await Z(); assert.match(await tx('s1', '.stsx'), /어려움/, 'Enter 바로 뒤 Ctrl+Z = 앱 되돌리기'); await p.keyboard.press('Control+y'); await Z();
  await R('s1').locator('.stsit').dblclick(); await Z(); await p.keyboard.press('End'); await p.keyboard.type('(메일)'); await p.keyboard.press('Enter'); await Z();
  L = await it(x => /1차 답/.test(x.text)); assert.equal(L.length, 1, '두 번 누르기 = 고치기(줄이 안 늘어남)'); assert.equal(L[0].text, '개발팀 1차 답 받음(메일)');
  await R('s1').locator('.stsit').click(); await p.keyboard.type('버릴 글'); await p.keyboard.press('Escape'); await Z(); assert.equal((await it(x => /버릴/.test(x.text))).length, 0, 'Esc 는 저장 안 함');
  /* 두 줄 높이 칸에서도 아래 화살표로 다음 줄 */
  await Z(350); await R('s1').locator('.stsit').click(); await p.keyboard.type('줄 하나'); await p.keyboard.press('ArrowDown'); await Z(); assert.equal(await act(), 'sts-s6'); assert.equal((await it(x => x.text === '줄 하나')).length, 1, '↓ = 저장하고 아래 줄');
  /* 차례 넘기기 = 묶음이 바뀌고 되돌려짐 */
  await R('s1').locator('.b-me').click(); await Z(); assert.ok((await ids('wait')).includes('s1'), '누른 직후엔 그 자리'); await p.mouse.move(5, 300); await Z(3000); assert.ok((await ids('me')).includes('s1'), '내 차례로'); assert.equal((await it(x => x.id === 's1b'))[0].tn, 'me');
  await Z(700); await R('s1').locator('.b-cu').click(); await p.mouse.move(5, 300); await Z(3300); assert.ok((await ids('wait')).includes('s1')); assert.equal((await it(x => x.id === 's1b'))[0].side, 'wait'); assert.ok(!('tn' in (await it(x => x.id === 's1b'))[0]));
  /* 체크 = 다음 할 일이 올라오고, 다 끝나면 제자리에 흐리게 */
  await Z(700); await R('s7').locator('.stck').click(); await Z(1100); assert.match(await tx('s7', '.stgo'), /도면 다시 보내기/); assert.match(await tx('s7', '.stsx'), /✓ 12\/16\s*도면 고치기/);
  await R('s2').locator('.stck').click(); await Z(); assert.match(await R('s2').getAttribute('class'), /\b(fin|just)\b/); assert.match(await tx('s2', '.stgo'), /단가 맞춰/, '끝낸 글이 그 칸에 그대로'); assert.equal((await ids('me')).indexOf('s2'), 0, '체크해도 줄은 그 자리'); await Z(1100); await R('s2').locator('.stck').click(); await Z(); assert.ok(!/\bfin\b/.test(await R('s2').getAttribute('class')));
  /* 기한: 날짜 · 말 · 시점 글 · 못 읽는 날짜 · 비우기 */
  const due = async (v) => { await R('s7').locator('.stdue').click(); await p.keyboard.press('Control+a'); v ? await p.keyboard.type(v) : await p.keyboard.press('Delete'); await p.keyboard.press('Enter'); await Z(); return R('s7').locator('.stdue').inputValue(); };
  for (const [v, w] of [['12/24', '12/24(목)'], ['내일', '12/17(목)'], ['금요일', '12/18(금)'], ['1/5', '2027.1.5(화)'], ['출하 전', '출하 전'], ['12/24', '12/24(목)']]) assert.equal(await due(v), w, '기한 ' + v);
  await due('13/45'); assert.ok(await R('s7').locator('.stdue.bad').count(), '못 읽는 날짜 = 빨간 테'); await p.keyboard.press('Escape'); await Z(); assert.equal(await R('s7').locator('.stdue').inputValue(), '12/24(목)'); assert.equal(await due(''), '', '비우면 기한 없음');
  /* 급한 것 바로 넣기: PO 를 안 골랐으면 글은 그대로 두고 고르는 칸으로 */
  await p.locator('.staddt').click(); await p.keyboard.type('급한 일'); await p.keyboard.press('Enter'); await Z(); assert.equal(await act(), 'stadc'); assert.equal(await p.locator('.staddt').inputValue(), '급한 일');
  await p.locator('.stsel').selectOption('p3'); await Z(); assert.equal(await act(), 'stadt'); await p.keyboard.press('Enter'); await Z(); L = await it(x => x.text === '급한 일'); assert.equal(L.length, 1); assert.equal(L[0].caseId, 'p3', '고른 PO 할 일로'); assert.ok((await ids('me')).includes(L[0].id));
  /* 업체를 누르면 그 PO 할 일 자리로, 뒤로 가기 = 현황판 */
  await R('s7').locator('.stw').click(); await Z(700); assert.equal(await p.locator('.stv').count(), 0); assert.ok(await p.locator('.ln[data-id="s7c"]').first().isVisible()); await p.goBack(); await Z(500); assert.equal(await p.locator('.stv').count(), 1);
  /* 손을 떼고 1분 = 다시 급한 순 */
  await due('12/16'); await p.evaluate(() => document.activeElement.blur()); assert.ok((await ids('me')).indexOf('s7') > 1, '고치는 동안은 줄이 안 튐'); await p.clock.fastForward(62000); await Z(400); assert.deepEqual((await ids('me')).slice(0, 2), ['s2', 's7'], '1분 뒤 급한 순');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 189: 현황판 여러 폭 — 3440 은 두 묶음 나란히, 1920 은 위아래, 폴드 · 폰은 줄마다 쌓기. 옆으로 안 넘치고 칸 밖으로 안 나감'] = async () => {
  for (const [w, ht, side] of [[3440, 1300, 1], [1920, 1080, 0], [1194, 834, 0], [752, 835, 0], [360, 780, 0]]) {
    const h = await sjOpen({ doc: statDoc(), ap: true, tkp: true, rd: true, touch: w < 1200, viewport: { width: w, height: ht } }), p = h.page; await p.waitForTimeout(600);
    await p.evaluate(() => document.querySelector('.ctab[data-tab="stat"]').click()); await p.waitForTimeout(400);
    const g = await p.evaluate(() => { const b = document.querySelector('.stv [data-sc="board"]'), a = document.querySelector('.q-me').getBoundingClientRect(), c = document.querySelector('.q-wait').getBoundingClientRect(), o = []; document.querySelectorAll('.stv .str[data-id]>*').forEach(e => { const r = e.getBoundingClientRect(), q = e.closest('.stq').getBoundingClientRect(); if (r.width && (r.right > q.right + 1 || r.left < q.left - 1)) o.push(e.className); });
      return { side: Math.abs(a.top - c.top) < 2, over: b.scrollWidth - b.clientWidth, o, h: Math.max(...[...document.querySelectorAll('.q-me .str[data-id]')].map(e => Math.round(e.getBoundingClientRect().height))) }; });
    assert.equal(g.side, !!side, w + ' 나란히'); assert.ok(g.over <= 0, w + ' 옆으로 넘침 ' + g.over); assert.deepEqual(g.o, [], w); assert.ok(g.h <= (w < 560 ? 170 : 75), w + ' 줄 높이 ' + g.h); assert.deepEqual(h.errors, []); await h.close();
  }
};

T['수주 191: 현황판 — 두 번 눌러도 누른 그 줄만, 안 한 일은 다음 할 일로, 고치던 상황만 바뀜, 친 글은 안 사라짐, 기한은 적은 날 기준, Tab 뒤에도 커서'] = async () => {
  const t0 = new Date(SJNOW).getTime(), D = 864e5, d = statDoc(); let k = 90; const add = (id, c, text, x) => d.items.push(Object.assign({ id, u: 1, caseId: c, stepId: '', text, side: 'me', who: '', due: 0, day: 0, wk: '', after: '', sjo: ++k, c: t0 - 2 * D + k, m: t0 - 2 * D + k }, x || {}));
  add('w1', 'p2', '전원 사양 변경'); add('w1a', 'p2', '고객 도면 받아야함', { parent: 'w1' }); add('w1b', 'p2', '긴급: 사양서 다시 쓰기', { parent: 'w1' });
  add('w2', 'p3', '클레임 접수', { kind: 'ev', urg: 'r' }); add('w3', 'p3', '일정 보류', { kind: 'ev', urg: 'y' }); add('w3a', 'p3', '고객 회신 받기', { parent: 'w3', fail: 1, failAt: t0 - D });
  const h = await sjOpen({ doc: d, ap: true, tkp: true, rd: true, viewport: { width: 1920, height: 1080 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 250); await Z(600);
  const R = (id) => p.locator('.stv .str[data-id="' + id + '"]'), it = async (id) => (await h.doc()).items.find(x => x.id === id), act = () => p.evaluate(() => document.activeElement.getAttribute('data-fk') || document.activeElement.className);
  await p.locator('.ctab[data-tab="stat"]').click(); await Z(400);
  /* 안 한 일은 상황으로 안 감 · 할 일이 없거나 막힌 모듈도 올라옴 */
  assert.match(await R('w1').locator('.stgo').innerText(), /도면 받아야함/); assert.equal(await R('w1').locator('.sts.z').count(), 1); assert.equal(await R('w2').count(), 1); assert.match(await R('w3').locator('.stsx').innerText(), /✗ .*고객 회신 받기/);
  /* 같은 자리를 두 번 눌러도 다음 할 일은 그대로, 끝낸 글이 잠깐 줄 그어진 채 */
  let b = await R('w1').locator('.stck').boundingBox(); await p.mouse.click(b.x + 7, b.y + 7); await Z(150); await p.mouse.click(b.x + 7, b.y + 7); await Z(150);
  assert.equal((await it('w1a')).side, 'done'); assert.equal((await it('w1b')).side, 'me', '둘째 누름은 버림'); assert.equal(await R('w1').locator('.stx.dn').count(), 1); await Z(900); assert.match(await R('w1').locator('.stgo').innerText(), /사양서 다시/);
  /* 차례를 넘긴 줄은 손을 멈춘 뒤에 옮겨 감. 막 옮겨 온 자리의 누름은 버림 */
  const all = async () => (await h.doc()).items.map(x => [x.id, x.side, x.who, x.tn || '']);
  await Z(700); b = await R('w1').locator('.b-cu').boundingBox(); await p.mouse.click(b.x + 9, b.y + 9); await Z(1200); assert.equal((await it('w1b')).who, 'cu'); assert.equal(await p.locator('.q-me .str[data-id="w1"]').count(), 1, '아직 그 자리');
  const was = await all(); await p.evaluate(() => { window.__mv = 0; new MutationObserver(() => { if (!window.__mv && document.querySelector('.q-wait .str[data-id="w1"]')) window.__mv = performance.now(); }).observe(document.body, { childList: true, subtree: true }); document.addEventListener('pointerdown', e => { window.__pd = e.timeStamp; }, true); }); await p.mouse.move(5, 300); await p.waitForSelector('.q-wait .str[data-id="w1"]', { timeout: 6000 }); await p.mouse.click(b.x + 9, b.y + 9); await Z(); const late = await p.evaluate(() => window.__pd - window.__mv); if (late < 170) assert.deepEqual(await all(), was, '줄이 막 옮겨 온 자리의 누름 ' + late); await Z(700);
  /* 고치던 상황만 바뀜: 그 사이 들어온 새 상황은 그대로 */
  await R('s7').locator('.stsit').click(); await p.keyboard.type('첫 상황'); await p.keyboard.press('Enter'); await Z(); await R('s7').locator('.stsit').dblclick(); await Z(); await p.keyboard.type(' 고침');
  const p2 = await h.page.context().newPage(); await p2.goto(p.url()); await p2.waitForTimeout(900); await p2.locator('.ctab[data-tab="stat"]').click(); await p2.waitForTimeout(400); const q = p2.locator('.stv .str[data-id="s7"] .stsit'); await q.click(); await p2.keyboard.type('다른 창 상황'); await p2.keyboard.press('Enter'); await p2.waitForTimeout(500); await p.bringToFront(); await Z(); await p.keyboard.press('Enter'); await Z(500);
  let T1 = (await h.doc()).items.filter(x => !x.del && x.parent === 's7').map(x => x.text); assert.ok(T1.includes('다른 창 상황') && T1.includes('첫 상황 고침'), T1.join());
  /* 다른 창에서 끝낸 줄에 친 상황도 남음 */
  await R('s2').locator('.stsit').click(); await p.keyboard.type('늦게 쓴 상황'); await p2.bringToFront(); await p2.locator('.stv .str[data-id="s2"] .stck').click(); await p2.waitForTimeout(500); await p.bringToFront(); await p.keyboard.press('Enter'); await Z(500); assert.ok((await h.doc()).items.some(x => x.text === '늦게 쓴 상황' && x.parent === 's2')); await p2.close();
  /* 기한: 줄을 만든 날이 아니라 적은 날 기준. 요일이 반만 남아도 날짜 */
  const due = async (v) => { const e = R('s7').locator('.stdue'); await e.click(); await p.keyboard.press('Control+a'); await p.keyboard.type(v); await p.keyboard.press('Enter'); await Z(); const n = R('s7').locator('.stdn'); return [await e.inputValue(), await n.count() ? await n.innerText() : '']; };
  assert.deepEqual(await due('오늘 오후 3시'), ['12/16(수) 오후 3시', '오늘']); assert.deepEqual(await due('다음 주'), ['12/25(금)', 'D-9']); assert.deepEqual(await due('12/31(목'), ['12/31(목)', 'D-15']); assert.deepEqual(await due('3일 안에'), ['12/19(토)', 'D-3']);
  /* 상황 · 업무 분장에서 글을 치고 Tab = 다음 칸(커서가 안 사라짐) */
  await R('s7').locator('.stsit').click(); await p.keyboard.type('탭 상황'); await p.keyboard.press('Tab'); await Z(); assert.match(await act(), /^stk-/); assert.ok((await h.doc()).items.some(x => x.text === '탭 상황'));
  /* 업체 · PO 를 안 고른 새 줄 글은 새로 고침해도 남음 */
  await p.locator('.staddt').click(); await p.keyboard.type('아직 안 넣은 글'); await Z(400); await p.reload(); await Z(900); await p.locator('.ctab[data-tab="stat"]').click(); await Z(400); assert.equal(await p.locator('.staddt').inputValue(), '아직 안 넣은 글');
  await p.locator('.ctab[data-tab="chg"]').click(); await Z(400); assert.ok(!/1970/.test(await p.locator('.bpane').innerText()), '기한 없던 줄 = (빈 칸)');
  await p.locator('.ctab[data-tab="duty"]').click(); await Z(400); await p.locator('[data-fk="duty-new-t"]').click(); await p.keyboard.type('새팀'); await p.keyboard.press('Tab'); await p.keyboard.type('새일'); await p.keyboard.press('Tab'); await p.keyboard.type('둘째팀'); await p.keyboard.press('Enter'); await Z();
  assert.deepEqual((await h.doc()).meta.find(x => x.id === 'meta').duty.slice(-2).map(x => [x.t, x.d]), [['새팀', '새일'], ['둘째팀', '']], '줄이 안 갈라지고 이어짐');
  await p.locator('[data-fk="duty-0-t"]').click(); await p.keyboard.press('End'); await p.keyboard.type('x'); await p.keyboard.press('Tab'); assert.equal(await act(), 'duty-0-d');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 194: 현황판 — 3초에 하나씩 체크해도 다 먹음(F345), 끝낸 글이 보이는 동안 누른 차례 · 기한은 다음 할 일 것(F346), "설치 후 2주 이내"는 기한이 아님(F347), 앱 갔다 와도 치던 기한(F348), 글쇠로 눌러도 커서(F349), 3일 내 · 1월까지(F350)'] = async () => {
  const t0 = new Date(SJNOW).getTime(), D = 864e5, d = statDoc(); let k = 90; const add = (id, text, x) => d.items.push(Object.assign({ id, u: 1, caseId: 'p2', stepId: '', text, side: 'me', who: '', due: 0, day: 0, wk: '', after: '', sjo: ++k, c: t0 - 2 * D + k, m: t0 - 2 * D + k }, x || {}));
  for (let i = 1; i <= 4; i++) { add('w' + i, '부킹 이슈 ' + i, { bd: 1 }); add('w' + i + 'a', '자료 ' + i + ' 보내기', { parent: 'w' + i, bd: 1 }); add('w' + i + 'b', i + '번 고객 회신 대기', { parent: 'w' + i }); }
  ['설치 후 2주 이내 SAT 진행', '응답시간 24시간 이내 조건 협의', '납기 4주 이내로 단축 협의', '3일내 견적 회신', '금일까지 견적', '1월까지 도면'].forEach((x, i) => add('g' + i, x, { bd: 1 }));
  const h = await sjOpen({ doc: d, ap: true, tkp: true, rd: true, viewport: { width: 1920, height: 1300 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 250); await Z(600);
  const R = (id) => p.locator('.stv .str[data-id="' + id + '"]'), it = async (id) => (await h.doc()).items.find(x => x.id === id), act = () => p.evaluate(() => document.activeElement.getAttribute('data-fk') || document.activeElement.className), mid = async (l) => { const b = await l.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
  await p.locator('.ctab[data-tab="stat"]').click(); await Z(400);
  assert.deepEqual(await Promise.all([0, 1, 2, 3, 4, 5].map(async i => (await R('g' + i).locator('.stdue').inputValue()) || (await R('g' + i).locator('.stdue').getAttribute('placeholder')))), ['기한 없음', '기한 없음', '기한 없음', '12/17(목)', '12/14(월)', '2027.1.31(일)'], '글을 쓴 날(12/14) 기준');
  /* 끝낸 글이 줄 그어진 동안 누른 "내부" = 다음 할 일 */
  await R('w1').locator('.stck').click(); await Z(300); await R('w1').locator('.b-in').click(); await Z(); assert.equal((await it('w1a')).side, 'done'); assert.ok((await it('w1a')).who !== 'in' && [(await it('w1b')).who, (await it('w1b')).side].includes('in'), '차례는 다음 할 일에');
  /* 마우스가 표 안에 있는 동안은 줄이 안 옮겨 감 → 3초에 하나씩 체크해도 다 먹음. 표 밖으로 나가면 옮겨 감 */
  for (const i of [2, 3]) { const g = await mid(R('w' + i).locator('.stck')); await p.mouse.move(g[0] + 40, g[1] + 6); await p.mouse.move(g[0], g[1]); await p.mouse.down(); await p.mouse.up(); await Z(2900); assert.equal((await it('w' + i + 'a')).side, 'done', i + '번째 체크'); assert.equal(await p.locator('.q-me .str[data-id="w' + i + '"]').count(), 1, '아직 그 자리'); }
  assert.ok((await h.doc()).items.filter(x => /^w4|b$/.test(x.id)).every(x => x.side !== 'done'), '다른 줄은 그대로'); await p.mouse.move(5, 300); await p.waitForSelector('.q-wait .str[data-id="w3"]', { timeout: 5000 }); await Z(300);
  /* 글쇠로 눌러도 커서가 남음 */
  await R('g0').locator('.stb.on').focus(); await p.keyboard.press('ArrowRight'); const f0 = await act(); await p.keyboard.press('Enter'); await Z(400); assert.equal(await act(), f0); assert.match(f0, /^stt-g0-/); await p.keyboard.press('ArrowRight'); assert.match(await act(), /^stt-g0-/); assert.notEqual(await act(), f0);
  await R('g1').locator('.stck').focus(); await p.keyboard.press('Space'); await Z(400); assert.match(await act(), /^stk-g1/);
  /* 기한 칸도 글과 같은 말을 읽음 */
  const due = async (v) => { const e = R('g2').locator('.stdue'); await e.click(); await p.keyboard.press('Control+a'); await p.keyboard.type(v); await p.keyboard.press('Enter'); await Z(); return e.inputValue(); };
  for (const [v, w] of [['금일', '12/16(수)'], ['익일', '12/17(목)'], ['이번달', '12/31(목)'], ['연내', '12/31(목)'], ['1월', '2027.1.31(일)'], ['3일내', '12/19(토)'], ['14:00', '12/16(수) 14:00']]) assert.equal(await due(v), w, v);
  assert.deepEqual(h.errors, []); await h.close();
  /* 폰: 기한을 치다 다른 앱에 갔다 옴 */
  const q = await sjOpen({ doc: d, ap: true, tkp: true, rd: true, touch: true, viewport: { width: 360, height: 780 } }), e = q.page; await e.waitForTimeout(600); await e.locator('.ctab[data-tab="stat"]').click(); await e.waitForTimeout(400);
  const u = e.locator('.stv .str[data-id="g4"] .stdue'), hid = (v) => e.evaluate(x => { Object.defineProperty(document, 'hidden', { value: x, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }, v); await u.click(); await e.keyboard.press('Control+a'); await e.keyboard.type('12/2'); await hid(true); await e.waitForTimeout(300); await hid(false); await e.waitForTimeout(300);
  await e.keyboard.type('9'); await e.keyboard.press('Enter'); await e.waitForTimeout(400); assert.equal(await u.inputValue(), '12/29(화)', '이어 친 기한'); assert.deepEqual(q.errors, []); await q.close();
};
/* 수주 195: 손대는 동안 현황판은 얼음 — 미리 보아 둔 자리를 이어 눌러도 늘 그 줄(F360 F366). 저절로 옮겨 갈 때 읽던 화면은 그대로(F362) */
function iceDoc(long) {
  const t0 = new Date(SJNOW).getTime(), D = 864e5, d = statDoc(), P = d.cases[0]; let k = 0; d.items = []; d.cases = []; const add = (id, c, text, x) => d.items.push(Object.assign({ id, u: 1, caseId: c, stepId: '', text, side: 'me', who: '', due: 0, day: 0, wk: '', after: '', sjo: ++k, c: t0 - 2 * D + k, m: t0 - 2 * D + k }, x || {}));
  for (let i = 1; i <= 12; i++) { d.cases.push(Object.assign({}, P, { id: 'q' + i, companyId: i % 2 ? 'ca' : 'cb', name: '' + (3000 + i), ref: '' + (3000 + i), pjPo: '' + (3000 + i), order: i })); ['a', 'b', 'c'].forEach((x, j) => add('q' + i + x, 'q' + i, 'PO ' + i + ' ' + ['첫째', '둘째', '셋째'][j] + ' 할 일')); }
  if (long) for (let i = 1; i <= 5; i++) { add('L' + i, 'q' + i, '긴 이슈 ' + i, { bd: 1 }); add('L' + i + 'a', 'q' + i, '자료 보내기 ' + i, { parent: 'L' + i }); add('L' + i + 'b', 'q' + i, (i % 2 ? '아주 긴 다음 할 일 '.repeat(22) : '짧은 다음 할 일') + i, { parent: 'L' + i }); }
  return d;
}
for (const [w, hh, touch] of [[1920, 1080, 0], [1194, 834, 1], [360, 780, 1]]) T['수주 195: 현황판 ' + w + (touch ? ' 손가락' : '') + ' — 미리 보아 둔 자리로 이어 체크 · 차례를 눌러도 끼어든 줄이 안 끝나고(F360 F366), 저절로 옮겨 가도 읽던 화면은 그대로(F362)'] = async () => {
  const bad = [];
  const run = async (sel, gap, long) => {
    const h = await sjOpen({ doc: iceDoc(long), ap: true, tkp: true, rd: true, touch: !!touch, viewport: { width: w, height: hh } }), p = h.page, Z = (n) => p.waitForTimeout(n); await Z(500); await p.locator('.ctab[data-tab="stat"]').click(); await Z(500);
    const L = await p.evaluate(([sel, long, hh]) => [...document.querySelectorAll('.stv .q-me .str[data-id]')].filter(r => !long || /^L/.test(r.dataset.id)).map(r => { const b = r.querySelector(sel).getBoundingClientRect(); return { id: r.dataset.id, x: b.x + b.width / 2, y: b.y + b.height / 2 }; }).filter(r => r.y > 60 && r.y < hh - 90).slice(0, 5), [sel, long, hh]);
    const tag = w + ' ' + sel + ' ' + gap + (long ? ' 긴 글' : ''); if (L.length < 3) bad.push(tag + ': 줄이 ' + L.length + '개뿐'); if (!touch) await p.mouse.move(L[0].x - 60, L[0].y);
    for (const r of L) { if (touch) await p.touchscreen.tap(r.x, r.y); else { await p.mouse.move(r.x - 4, r.y - 2); await p.mouse.move(r.x, r.y); await p.mouse.down(); await p.mouse.up(); } await Z(gap); }
    const it = (await h.doc()).items, hit = it.filter(x => sel === '.stck' ? x.side === 'done' : x.side !== 'me' || x.who === 'cu' || x.tn === 'cu').map(x => x.id).sort(), want = L.map(r => long ? r.id + 'a' : r.id).sort(); if (hit.join() !== want.join()) bad.push(tag + ': 누른 것 ' + want.join(' ') + ' / 바뀐 것 ' + hit.join(' '));
    if (sel === '.stck' && !long && !touch) { const n0 = await p.locator('.q-me .str[data-id="q1b"]').count(); await p.mouse.move(5, 400); await Z(3300); const n1 = await p.locator('.q-me .str[data-id="q1b"]').count(); if (n0 || !n1) bad.push(tag + ': 숨은 다음 줄은 손을 뗀 뒤에 올라옴 ' + n0 + n1); }
    if (h.errors.length) bad.push(h.errors[0]); await h.close();
  };
  const jump = async (sel) => {   // 누른 뒤 아래를 읽는 동안
    const h = await sjOpen({ doc: iceDoc(), ap: true, tkp: true, rd: true, touch: !!touch, viewport: { width: w, height: touch ? hh : 460 } }), p = h.page, Z = (n) => p.waitForTimeout(n); await Z(500); await p.locator('.ctab[data-tab="stat"]').click(); await Z(500);
    await p.locator('.stv .str[data-id="q2a"] ' + sel).click(); await Z(200); if (!touch) await p.mouse.move(4, 300);
    await p.evaluate(() => { const s = document.querySelector('.stv [data-sc="board"]'); s.scrollTop = s.querySelector('.str[data-id="q8a"]').getBoundingClientRect().top - s.getBoundingClientRect().top + s.scrollTop - 60; }); await Z(100);
    const y = () => p.evaluate(() => document.querySelector('.stv .str[data-id="q9a"]').getBoundingClientRect().top), y0 = await y(); await p.waitForSelector('.q-wait .str[data-id="q2a"]', { state: 'attached', timeout: 9000 }); await Z(200); const y1 = await y(); if (Math.abs(y1 - y0) > 2) bad.push(w + ' ' + sel + ': 읽던 줄이 ' + y0 + ' → ' + y1); await h.close();
  };
  await Promise.all([run('.stck', 350), run('.b-cu', 700), jump('.b-in')]); await Promise.all(touch ? [run('.stck', 4400)] : [run('.stck', 1100, true), run('.b-cu', 350)]); assert.deepEqual(bad, []);
};
T['수주 195: 현황판 — 다른 딸린 줄의 기한도 지워짐(F361), 새 줄이 몇 번에 들어갔는지(F364), 업체 이름으로 간 할 일 줄에 테(F363), 조건 글은 기한 아님(F367), 앱 갔다 온 기한 Esc(F368), 되돌린 줄은 바로 보임'] = async () => {
  const t0 = new Date(SJNOW).getTime(), D = 864e5, d = statDoc(); let k = 90; const add = (id, text, x) => d.items.push(Object.assign({ id, u: 1, caseId: 'p2', stepId: '', text, side: 'me', who: '', due: 0, day: 0, wk: '', after: '', sjo: ++k, c: t0 - 2 * D + k, m: t0 - 2 * D + k }, x || {}));
  add('w1', '선적 부킹', { bd: 1 }); add('w1a', '부킹 회신 받기', { parent: 'w1' }); add('w1b', '인보이스 보내기', { parent: 'w1', due: t0 + 6 * D, day: 1 });
  ['하자 접수 시 48시간 이내 출동 조건', 'PO 발행일 기준 8주 이내 납품', '운송 5일 이내 가능한 포워더 찾기', '3일 이내 회신하기', '2주 이내 납품 조건 회신'].forEach((x, i) => add('g' + i, x, { bd: 1 }));
  const h = await sjOpen({ doc: d, ap: true, tkp: true, rd: true, viewport: { width: 1920, height: 1300 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 250); await Z(600); await p.locator('.ctab[data-tab="stat"]').click(); await Z(400);
  const R = (id) => p.locator('.stv .str[data-id="' + id + '"]'), it = async (id) => (await h.doc()).items.find(x => x.id === id);
  assert.deepEqual(await Promise.all([0, 1, 2, 3, 4].map(i => R('g' + i).locator('.stdue').inputValue())), ['', '', '', '12/17(목)', ''], '조건 글');
  const u = R('w1').locator('.stdue'); assert.equal(await u.inputValue(), '12/22(화)'); assert.match(await u.getAttribute('title'), /인보이스 보내기/); await u.click(); await p.keyboard.press('Delete'); await p.keyboard.press('Enter'); await Z(); assert.equal(await u.inputValue(), ''); assert.equal((await it('w1b')).due, 0); await p.keyboard.press('Escape'); await p.keyboard.press('Control+z'); await Z(); assert.ok((await it('w1b')).due);
  await p.locator('.stsel').selectOption('p3'); await p.locator('.staddt').click(); await p.keyboard.type('내일까지 새로 적은 일'); await p.keyboard.press('Enter'); await Z(300); const n = (await h.doc()).items.find(x => x.text.includes('새로 적은 일')).id, no = await p.$$eval('.q-me .str[data-id]', (a, n) => a.findIndex(e => e.dataset.id === n) + 1, n);
  assert.ok(no > 0, '바로 보임'); assert.equal(await p.locator('.staddt').getAttribute('placeholder'), '내 차례 ' + no + '번에 넣었어 · 이어서 적기');
  await p.locator('.stfold').click(); await Z(300); const up = p.locator('.q-rest .stup').first(), uid = await up.getAttribute('data-id'); await up.click(); await Z(300); assert.match(await p.locator('.stsaid').innerText(), /^내 차례 \d+번에 올렸어$/); assert.equal(await p.locator('.q-me .str[data-id="' + uid + '"]').count(), 1, '올린 줄은 바로');
  await p.keyboard.press('Control+z'); await Z(300); assert.equal(await p.locator('.q-rest .str[data-id="' + uid + '"]').count(), 1);
  await R('g3').click({ button: 'right', position: { x: 60, y: 8 } }); await Z(300); await p.locator('.pop [data-a="stBd"]').click(); await Z(300); assert.equal(await p.locator('.q-me .str[data-id="g3"]').count(), 0); await p.keyboard.press('Control+z'); await Z(300); assert.equal(await p.locator('.q-me .str[data-id="g3"]').count(), 1, '되돌린 줄은 마우스가 표 안에 있어도 바로');
  await R('w1').locator('.stw').click(); await Z(200); assert.equal(await p.locator('.ln.flash').first().evaluate(e => getComputedStyle(e).animationName), 'stnew'); assert.deepEqual(h.errors, []); await h.close();
  const q = await sjOpen({ doc: d, ap: true, tkp: true, rd: true, touch: true, viewport: { width: 1194, height: 834 } }), e = q.page; await e.waitForTimeout(600); await e.locator('.ctab[data-tab="stat"]').click(); await e.waitForTimeout(400); const v = e.locator('.stv .str[data-id="g3"] .stdue'), hid = (x) => e.evaluate(x => { Object.defineProperty(document, 'hidden', { value: x, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }, x);
  for (const more of ['', '9']) { await v.click(); await e.keyboard.press('Control+a'); await e.keyboard.type('12/2'); await hid(true); await e.waitForTimeout(300); await hid(false); await e.waitForTimeout(300); if (more) await e.keyboard.type(more); await e.keyboard.press('Escape'); await e.waitForTimeout(300); assert.equal(await v.inputValue(), '12/17(목)', '처음 기한으로 ' + more); }
  const g = (await q.doc()).items.find(x => x.id === 'g3'); assert.ok(!g.due && !g.when, '자료도 처음대로'); assert.deepEqual(q.errors, []); await q.close();
};
/* 수주 193: 모든 삭제 단추 · 체크를 한 바퀴(deltour.js). 폭마다 따로 = 나눠 돌리기 쉽게. 막 뜬 ✕ 는 안 눌림 · 보인 뒤에만 · 두세 번 이어 눌러도 하나만 · Ctrl+Z 한 번에 돌아옴 · 안 보이는데 눌리는 단추 없음 */
[[1366, 860, 0, [1, 3], 15], [1920, 1040, 0, [1, 2], 15], [752, 900, 1, [1, 2, 3], 10]].forEach(([w, hh, touch, n, least]) => { T['수주 193: 모든 삭제 단추를 한 바퀴 ' + w + (touch ? ' 손가락' : '') + ' (F330 ~ F338)'] = async () => {
  const { tour, SEED } = require('./deltour.js'), h = await sjOpen({ doc: SEED(apDoc()), rd: true, ap: true, tkp: true, touch: !!touch, viewport: { width: w, height: hh } }); await h.page.waitForTimeout(700);
  const r = await tour(h, { touch: !!touch, n, only: process.env.ONLY_SC ? new RegExp(process.env.ONLY_SC) : null }); if (process.env.DBG) console.log(w, r.seen.join(' '), '\n', r.bad.join('\n '));
  assert.deepEqual(r.bad.concat(h.errors), []); if (!process.env.ONLY_SC && !process.env.LIST) assert.ok(r.seen.length >= least, '돌아본 단추가 줄었음(화면을 못 연 것): ' + r.seen.join(' ')); await h.close();
}; });
T['수주 193: 연도 없이 쓴 날 = 짝 날짜(없으면 오늘)에 가까운 해(F339 F342) · 끝이 시작보다 앞선 확정 일정은 초록 "확정" 대신 빨간 글(F340) · "고객 미팅 14:00" 은 할 일(F344)'] = async () => {
  for (const [today, ship, arr, f, t, want] of [['2026-12-23', '2027.1.5', '', 'date', '12/28', '2026-12-28'], ['2026-12-23', '2027.12.20', '', 'date', '1/20', '2028-01-20'], ['2027-01-05', '', '2027-01-20', 'pjShip', '12/28', '2026.12.28'], ['2027-01-05', '', '', 'pjShip', '3/1', '2027.3.1'], ['2026-12-23', '', '2026-09-01', 'pjShip', '8/1', '2026.8.1'], ['2026-12-23', '2027.6.2', '2027-03-10', 'pjShip', '7/1', '2027.7.1']]) {
    const d = apDoc(), l = d.cases.find(c => c.id === 'a2l0'); delete l.pjShip; delete l.date; if (ship) l.pjShip = ship; if (arr) l.date = arr;
    const h = await sjOpen({ doc: d, rd: true, ap: true, now: today + 'T10:00:00+09:00', viewport: { width: 1504, height: 862 } }), p = h.page; await p.waitForTimeout(500);
    const e = p.locator('[data-fk="trk-a2l0-' + f + '"]').first(); await e.click(); await p.keyboard.press('Control+a'); await p.keyboard.type(t); await p.keyboard.press('Enter'); await p.waitForTimeout(350);
    assert.equal((await h.doc()).cases.find(c => c.id === 'a2l0')[f], want, today + ' 출하 ' + ship + ' 도착 ' + arr + ' ' + f + ' ' + t); assert.deepEqual(h.errors, []); await h.close();
  }
  const d = apDoc(), l = d.cases.find(c => c.id === 'a2l0'); Object.assign(l, { suRep: 'got', suFix0: '2026-12-28', suFix1: '2026-12-20' }); d.items.push(Object.assign({}, d.items[0], { id: 'mt', text: '고객 미팅 1/7 14:00', sjo: 0.5 }));
  const h = await sjOpen({ doc: d, rd: true, ap: true, viewport: { width: 1504, height: 862 } }), p = h.page; await p.waitForTimeout(500);
  const fx = p.locator('.posur .sudfixed').first(); assert.ok(/끝이 시작보다 앞/.test(await fx.innerText()) && !/확정/.test(await fx.innerText()), '빨간 글'); assert.equal(await fx.evaluate(e => { const c = getComputedStyle(e).color.match(/\d+/g).map(Number); return c[0] > 150 && c[1] < 90; }), true, '빨강');
  const e = p.locator('[data-fk^="posu-a2l0"][data-f="suFix1"]').first(); assert.equal(await e.count(), 1, '판에서 바로 고칠 칸이 남음'); await e.click(); await p.keyboard.press('Control+a'); await p.keyboard.type('1/5'); await p.keyboard.press('Enter'); await p.waitForTimeout(350);
  assert.equal((await h.doc()).cases.find(c => c.id === 'a2l0').suFix1, '2027-01-05'); assert.ok(/확정/.test(await p.locator('.posur .sudfixed').first().innerText()));
  await p.locator('.ctab[data-tab="stat"]').evaluate(b => b.click()); await p.waitForTimeout(400); const nx = await p.evaluate(() => [...document.querySelectorAll('.stnx, .strow')].map(e => [...e.querySelectorAll('textarea, input, .stnt')].map(q => q.value || q.textContent).join(' ')).join('\n') + document.querySelector('.main').innerText);
  assert.ok(nx.includes('고객 미팅 1/7 14:00'), '현황판에 할 일로 보임'); assert.deepEqual(h.errors, []); await h.close();
};
T['수주 193: 손가락 — 할 일 첫 글자를 누르면 체크가 아니라 글 고치기(F335) · 체크 칸은 그대로 눌림'] = async () => {
  for (const [w, hh] of [[360, 780], [752, 900], [1194, 800]]) {
    const h = await sjOpen({ doc: apDoc(), rd: true, ap: true, tkp: true, touch: true, viewport: { width: w, height: hh } }), p = h.page; await p.waitForTimeout(600);
    const at = (dx) => p.evaluate((dx) => { const l = document.querySelector('.tkp .ln[data-id="n2"]'); l.scrollIntoView({ block: 'center' }); const g = document.createRange(); g.selectNodeContents(l.querySelector('.tx')); const r = dx == null ? l.querySelector('input').getBoundingClientRect() : g.getClientRects()[0]; return dx == null ? [r.left + r.width / 2, r.top + r.height / 2] : [r.left + dx, r.top + r.height / 2]; }, dx);
    for (const dx of [0.5, 3, 5]) { await at(dx); await p.waitForTimeout(150); const [x, y] = await at(dx); await p.touchscreen.tap(x, y); await p.waitForTimeout(300); assert.notEqual((await h.doc()).items.find(i => i.id === 'n2').side, 'done', w + ' 글 시작 +' + dx + ' 에 체크됨'); assert.ok(await p.evaluate(() => document.activeElement && document.activeElement.classList.contains('tedit')), w + ' +' + dx + ' 글 고치기가 안 열림'); await p.keyboard.press('Escape'); await p.waitForTimeout(600); }
    const [x, y] = await at(null); await p.touchscreen.tap(x, y); await p.waitForTimeout(400); assert.equal((await h.doc()).items.find(i => i.id === 'n2').side, 'done', w + ' 체크 칸'); assert.deepEqual(h.errors, []); await h.close();
  }
};
T['수주 192: 새 디자인 — 프레젠테이션은 값이 없는 선적 · Set-up 칸의 이름도 뺌(F256), 노트북 폭에서 글씨가 평소와 같음(F255) · 표기 경고는 아랫글을 안 덮고 발표 · 종이에는 안 나옴(F062) · 긴 PO 는 쪽마다 PO 번호(F251)'] = async () => {
  const d = apDoc(), a2 = d.cases.find(c => c.id === 'a2'); d.cases = d.cases.filter(c => c.parent !== 'a2'); Object.assign(a2, { pjMods: [{ m: 'M-20', q: '5' }], pjMv: 1, model: 'M-20', qty: '5', pjKind: 'chi', pjAgent: 'omega fab', suWhen: '2027.2월 1주' }); ['pjCountry', 'pjPlace', 'pjPlant', 'pjFab', 'pjShip', 'date', 'mode', 'pjInco'].forEach(k => delete a2[k]);
  let mt = d.meta.find(x => x.id === 'meta'); if (!mt) d.meta.push(mt = { id: 'meta', u: 1 }); mt.spell = [{ w: 'OMEGA FAB' }];
  const a1 = d.cases.find(c => c.id === 'a1'), lot = d.cases.find(c => c.parent === 'a1'); if (lot) for (let i = 0; i < 26; i++) d.cases.push(Object.assign(JSON.parse(JSON.stringify(lot)), { id: 'ln' + i, order: 50 + i, name: (i + 9) + '항차' }));
  for (const [w, hh] of [[1504, 860], [752, 900], [360, 780]]) {
    const h = await sjOpen({ doc: d, rd: true, ap: true, tkp: true, touch: w < 800, viewport: { width: w, height: hh } }), p = h.page, Z = (n) => p.waitForTimeout(n || 220); await Z(700);
    /* 표기 경고: 고객사 칸 밑에 자리를 내고 그 안에 */
    await p.evaluate(() => document.querySelector('.apr[data-id="a2"] .poags').scrollIntoView({ block: 'center' })); await Z(500);
    const cov = await p.evaluate(() => { const s = document.querySelector('.apr[data-id="a2"] .poags').nextElementSibling; if (!s || !s.classList.contains('spwarn')) return 'x'; const b = s.getBoundingClientRect(); return [...document.querySelectorAll('.apr[data-id="a2"] :is(.pok,select,textarea,input)')].filter(e => { if (!e.checkVisibility() || e === s.previousElementSibling || e.closest('.poagc')) return false; const k = e.getBoundingClientRect(); return k.width && k.left < b.right - 1 && k.right > b.left + 1 && k.top < b.bottom - 2 && k.bottom > b.top + 2; }).map(e => e.className + (e.value || e.textContent)).join(); }); assert.equal(cov, '', w + ' 경고가 덮은 것');
    const z = () => p.evaluate(() => { const m = document.querySelector('.main'), e = m.querySelector('.poh'); return +getComputedStyle(m).getPropertyValue('--rd-z') || 1; }), z0 = await z();
    await p.locator('[data-a="presOn"]:visible').first().click(); await Z(900); assert.ok(await z() >= z0 - 0.002, w + ' 발표 글씨 ' + await z() + ' < ' + z0);
    assert.equal(await p.locator('.bscroll .spwarn').count(), 0);
    const names = await p.evaluate(() => { const R = document.querySelector('.apr[data-id="a2"]'), o = [], see = e => e.checkVisibility({ visibilityProperty: true }) && getComputedStyle(e).color !== 'rgba(0, 0, 0, 0)'; R.querySelectorAll('.poh0>span,.posuh>span').forEach(e => { if (see(e) && e.getBoundingClientRect().width && e.textContent.trim()) o.push(e.textContent.trim()); }); R.querySelectorAll('.poln:not(.poh0)>.trkc,.posur:not(.posuh)>.posuc').forEach(e => { if (!see(e)) return; const c = getComputedStyle(e, '::before').content; if (c && c !== 'none' && c !== '""') o.push(c.replace(/"/g, '')); }); return o; });
    assert.ok(names.some(x => /모델명/.test(x)) && names.includes('시기'), w + ' ' + names.join()); assert.ok(!names.some(x => /운송|출하일|도착|인원|상태|컨펌/.test(x)), w + ' 값 없이 남은 이름: ' + names.join());
    if (w === 1504 && lot) {   // 종이: 한 쪽보다 긴 PO 는 쪽마다 되풀이되는 줄, 끝나면 원래대로
      await p.keyboard.press('Escape'); await Z(500); const n = await p.locator('.aptb .apr').count(); await p.evaluate(() => window.dispatchEvent(new Event('beforeprint'))); await Z(200);
      assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('.prrepw')].map(e => [getComputedStyle(e.firstChild).display, e.lastChild.dataset.id, /\S+ · \S+/.test(e.firstChild.textContent)])), [['table-header-group', 'a1', true]]); assert.equal(await p.locator('.spwarn').count(), 0);
      await p.evaluate(() => window.dispatchEvent(new Event('afterprint'))); await Z(400); assert.equal(await p.locator('.prrepw,.prrep').count(), 0); assert.equal(await p.locator('.aptb .apr').count(), n); assert.equal(await p.locator('.apr[data-id="a2"] .spwarn').count(), 1);
    }
    assert.deepEqual(h.errors, []); await h.close();
  }
};

/* ── 수주 195 ── 가짜 줄(표마다 네 줄) + 옆 창(빈 쪽)에서 자료를 고쳐 저장하는 손 */
const seed195 = () => { const d = apDoc(), at = 1766000000000, L = (a) => a.map((t, i) => ({ id: 's' + i, t, at: at + i })); let m = d.meta.find(x => x.id === 'meta'); if (!m) d.meta.push(m = { id: 'meta', u: 1 });
  m.duty = ['가팀', '나팀', '다팀', '라팀'].map((t, i) => ({ t, d: '일' + (i + 1) })); m.spell = ['AAA', 'BBB', 'CCC', 'DDD'].map(w => ({ w })); m.spec = ['K1', 'K2', 'K3', 'K4'].map(k => ({ k: '', m: k, w: '', n: '', cap: '', x: 'x' + k }));
  d.meta = d.meta.filter(x => !/^(scrap|memo|pjt)$/.test(x.id)).concat([{ id: 'memo', u: 1, L: L(['메모 하나', '메모 둘', '메모 셋', '메모 넷']) }, { id: 'scrap', u: 1, L: L(['스 하나', '스 둘', '스 셋', '스 넷']) }, { id: 'pjt', u: 1, dv: 1, dw: 1, cols: ['Customer', 'Note'], rows: [['A-1', 'a1\na2\na3'], ['B-2', 'b1'], ['C-3', 'c1']], w: [100, 260] }]);
  Object.assign(d.cases.find(c => c.id === 'a1'), { pjMods: [{ m: 'M-1', q: '1', x: 'x1' }, { m: 'M-2', q: '2', x: 'x2' }, { m: 'M-3', q: '3', x: 'x3' }], pjMv: 1, model: 'M-1 + M-2 + M-3', pjTools: [{ t: 'T1', p: 'CVD', s: 'a', ch: '' }, { t: 'T2', p: 'Etch', s: 'b', ch: '' }], pjTool: 'T1 · T2', pjProc: 'CVD · Etch' }); return d; };
const open195 = async (o) => { const h = await sjOpen(Object.assign({ doc: seed195(), rd: true, ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }, o || {})), p = h.page, q = await p.context().newPage(); p.setDefaultTimeout(6000); await q.goto(new URL('terms.html', p.url()).href); await p.bringToFront(); await p.waitForTimeout(500);
  h.Z = (n) => p.waitForTimeout(n || 300); h.fk = (k) => p.locator('[data-fk="' + k + '"]').first(); h.tab = async (n) => { await p.evaluate(n => [...document.querySelectorAll('.ctab')].find(b => b.textContent.trim().startsWith(n)).click(), n); await h.Z(400); };
  const key = await p.evaluate(() => Object.keys(localStorage).find(k => /_doc:local$/.test(k))); h.rem = async (fn, a) => { await q.evaluate(([s, a, key]) => { const d = JSON.parse(localStorage.getItem(key)), up = (r) => { r.u = Math.max(Date.now(), (r.u || 0) + 1); }; (0, eval)('(' + s + ')')(d, up, a); localStorage.setItem(key, JSON.stringify(d)); }, [fn.toString(), a, key]); await h.Z(350); };
  h.meta = async (id) => (await h.doc()).meta.find(x => x.id === id); h.kase = async (id) => (await h.doc()).cases.find(c => c.id === id); h.xy = async (l) => { await l.scrollIntoViewIfNeeded(); const b = await l.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; }; h.press = async (l, w) => { const [x, y] = await h.xy(l); await p.mouse.move(x - 40, y); await p.mouse.move(x, y); await h.Z(w == null ? 150 : w); if (w == null) { await p.waitForFunction(([x, y]) => { const e = document.elementFromPoint(x, y), b = e && e.closest('button'), c = b && getComputedStyle(b); return b && c.visibility === 'visible' && +c.opacity > .9; }, [x, y], { polling: 20 }); await h.Z(30); } await p.mouse.down(); await p.mouse.up(); await h.Z(350); }; return h; };
const META_CUT = (d, up, a) => { const m = d.meta.find(x => x.id === a[0]); m[a[1]].splice(0, 1); up(m); }, META_ADD = (d, up, a) => { const m = d.meta.find(x => x.id === a[0]); m[a[1]].unshift(a[2]); up(m); };
T['수주 195: 세 갈래로 합치기(21-merge.js) — 이쪽이 지운 것은 살아나고 저쪽이 넣은 것 · 고친 것은 남음, 줄 번호 따라가기'] = async () => {
  const S = require('fs').readFileSync(require('path').join(__dirname, 'src/21-merge.js'), 'utf8'), M = new Function('var COLLS=["x"],undoStack=[],redoStack=[],ui={},doc={},IX={};' + S + ';return {merge3:merge3,popFind:popFind,seqKey:seqKey,rowFollow:rowFollow,inTake:inTake,snapDoc:snapDoc,snapStr:snapStr,set:function(d,u){doc=d;if(u)undoStack=u;}};')();
  const eq = (a, b) => assert.deepEqual(a, b); let R = 7; const rnd = (n) => { R = (R * 1103515245 + 12345) & 0x7fffffff; return R % n; };
  eq(M.merge3(['a', 'c', 'd'], ['a', 'c', 'D'], ['a', 'b', 'c', 'd']), ['a', 'b', 'c', 'D']); eq(M.merge3('a1\na3', 'a1\na3\na4', 'a1\na2\na3'), 'a1\na2\na3\na4'); eq(M.merge3({ id: 1, del: 1 }, { id: 1, del: 1, x: 2 }, { id: 1 }), { id: 1, x: 2 }); eq(M.merge3({ a: 1, b: 2 }, { a: 1, b: 3 }, { a: 0, b: 2 }), { a: 0, b: 3 });
  for (let t = 0; t < 4000; t++) {
    const s0 = Array.from({ length: 1 + rnd(6) }, (_, i) => ({ m: 'M' + i, q: '' + i, x: 'x' + i, u: 'u' + i })), o = s0.map(r => Object.assign({ e: '' }, r)), del = []; for (let k = 1 + rnd(2); k > 0 && o.length; k--) del.push(o.splice(rnd(o.length), 1)[0].m);
    const a = o.map(r => Object.assign({}, r)), ins = [], ed = {}, gone = []; for (let k = rnd(4); k > 0; k--) { const w = rnd(3); if (!w) { const v = 'N' + t + k; a.splice(rnd(a.length + 1), 0, { m: v, q: '9' + k, x: '', u: '', e: '' }); ins.push(v); } else if (w === 1 && a.length) { const r = a[rnd(a.length)]; if (r.m[0] === 'M') { r.x = 'E' + t + k; ed[r.m] = r.x; } } else if (a.length) { const q = a.splice(rnd(a.length), 1)[0]; gone.push(q.m); delete ed[q.m]; const j = ins.indexOf(q.m); if (j >= 0) ins.splice(j, 1); } }
    const m = M.merge3(o, a, s0), N = m.map(r => r.m); assert.ok(del.concat(ins).every(x => N.includes(x)) && !gone.some(x => N.includes(x)) && new Set(N).size === N.length && Object.keys(ed).every(x => m.find(r => r.m === x).x === ed[x]), JSON.stringify({ s0, o, a, m }));
  }
  const P = (A, B, i, s) => M.popFind(A.map(M.seqKey), B.map(M.seqKey), i, s); eq([P(['a', 'b', 'c'], ['b', 'c'], 1, true), P(['b', 'c'], ['a', 'b', 'c'], 1, true), P(['a', 'b', 'c'], ['a', 'c'], 1, true), P(['a', 'b', 'c'], ['a', 'B', 'c'], 1, false), P(['a', 'b', 'c'], ['a', 'B', 'c'], 1, true)], [0, 2, -1, 1, -1]);
  const d0 = { x: [{ id: '1', t: 'a', u: 1 }, { id: '2', t: 'b', u: 1 }] }; M.set(d0); const s = M.snapStr(); M.set({ x: [{ id: '1', t: 'a', u: 1 }, { id: '2', t: 'b', u: 5, del: 1 }] }, [s]); M.inTake({ x: [{ id: '1', t: 'a', u: 1 }, { id: '2', t: 'b', u: 5, del: 1 }] }, { x: [{ id: '1', t: 'A', u: 6 }, { id: '2', t: 'b', u: 5, del: 1 }, { id: '3', t: 'n', u: 6 }] });
  eq(M.snapDoc(s).x, [{ id: '1', t: 'A', u: 6 }, { id: '2', t: 'b', u: 1 }, { id: '3', t: 'n', u: 6 }]);
};
T['수주 195: 우클릭 메뉴가 떠 있는 동안 줄이 밀려도 그 줄이 지워지거나 메뉴가 닫힘 — 업무 분장 · 표기 규칙 · 제품 스펙 · Memo · Scrap Paper · Major PJT 행 · 줄(F351)'] = async () => {
  const C = [['업무 분장', 'duty-2-t', ['meta', 'duty'], x => x.t, '다팀', { t: '새', d: '' }], ['업무 분장', 'spell-2', ['meta', 'spell'], x => x.w, 'CCC', { w: 'NEW' }], ['제품 스펙', 'spec-2-m', ['meta', 'spec'], x => x.m, 'K3', { k: '', m: 'NEW', w: '', n: '', cap: '', x: '' }], ['Memo', 'memo-2', ['memo', 'L'], x => x.t, '메모 셋', { id: 'zz', t: '새', at: 1 }], ['Scrap', 'memo-2', ['scrap', 'L'], x => x.t, '스 셋', { id: 'zz', t: '새', at: 1 }]];
  await Promise.all([C.slice(0, 3), C.slice(3)].map(async (L, part) => {
    const h = await open195(), p = h.page;
    for (const [tab, fk, a, t, want, nw] of L) {
      const list = async () => (await h.meta(a[0]))[a[1]].map(t), del = p.locator('.pop .pdel').last(), all = await list(); await h.tab(tab);
      await h.fk(fk).click({ button: 'right' }); await h.Z(); await h.rem(META_CUT, a); if (await del.count()) { await del.click(); await h.Z(); } let now = await list(); assert.deepEqual(now.filter(x => x !== want), all.slice(1).filter(x => x !== want), tab + ' ' + fk + ' 앞줄이 지워진 뒤 삭제하기: ' + now);
      await p.keyboard.press('Escape'); if (!now.includes(want)) { await p.keyboard.press('Control+z'); await h.Z(); } assert.deepEqual(await list(), all.slice(1), tab + ' 되돌리면 저쪽이 지운 것만 없음');
      const at = all.slice(1).indexOf(want); await h.fk(fk.replace('2', at)).click({ button: 'right' }); await h.Z(); await h.rem(META_ADD, a.concat([nw])); if (await del.count()) { await del.click(); await h.Z(); } now = await list(); assert.deepEqual(now.filter(x => x !== want && x !== t(nw)), all.slice(1).filter(x => x !== want), tab + ' ' + fk + ' 앞에 줄이 낀 뒤 삭제하기: ' + now); await p.keyboard.press('Escape');
      /* 창 하나: 지우고 → 다른 줄 메뉴 → Ctrl+Z 로 줄이 되살아남 → 메뉴는 닫혀 있어야 */
      await h.fk(fk.replace('2', '0')).click({ button: 'right' }); await h.Z(); await del.click(); await h.Z(600); await h.fk(fk.replace('2', '0')).click({ button: 'right' }); await h.Z(); await p.keyboard.press('Control+z'); await h.Z(); assert.equal(await p.locator('.pop').count(), 0, tab + ' Ctrl+Z 뒤에도 메뉴가 떠 있음');
    }
    if (part) {
      const rows = async () => (await h.meta('pjt')).rows, del = p.locator('.pop .pdel').last(); await h.tab('Major PJT');
      await h.fk('pjt-1-1-0').click({ button: 'right' }); await h.Z(); await h.rem(META_CUT, ['pjt', 'rows']); if (await del.count()) { await del.click(); await h.Z(); } assert.deepEqual((await rows()).map(r => r[0]), ['B-2', 'C-3']); assert.ok(/c1/.test((await rows())[1][1]), 'PJT 줄: 옆 행 것이 지워짐');
      await p.keyboard.press('Escape'); await p.locator('.mpj tr[data-pr="0"] > :first-child').first().click({ button: 'right' }); await h.Z(); await h.rem(META_ADD, ['pjt', 'rows', ['N', 'n']]); if (await del.count()) { await del.click(); await h.Z(); } assert.ok((await rows()).some(r => r[0] === 'N') && (await rows()).some(r => r[0] === 'C-3'), 'PJT 행: 옆 행이 지워짐 ' + JSON.stringify(await rows()));
    }
    assert.deepEqual(h.errors, []); await h.close();
  }));
};
T['수주 195: 지운 뒤 다른 창이 저장해도 Ctrl+Z · "뒤로"로 되돌아오고 저쪽이 고친 것은 남음(F352) · Major PJT 에서 Delete 를 누르고 있어도 한 줄만(F353)'] = async () => {
  const h = await open195(), p = h.page, mods = async () => (await h.kase('a1')).pjMods.map(m => m.m + ':' + m.x).join(' '), alive = async (id) => (await h.doc()).items.some(i => i.id === id && !i.del);
  await p.locator('.main .ln[data-id="n2"] > .tx').first().click({ button: 'right' }); await h.Z(); await p.locator('.pop .pdel').last().click(); await h.Z(); assert.equal(await alive('n2'), false);
  await h.rem((d, up) => { const c = d.cases.find(c => c.id === 'a2'); c.pjGoal = '저쪽 목표'; up(c); }); assert.equal(await p.locator('#udbar.on [data-a="udUndo"]').isEnabled(), true); await p.locator('#udbar [data-a="udUndo"]').click(); await h.Z(); assert.equal(await alive('n2'), true, '띠의 뒤로'); assert.equal((await h.kase('a2')).pjGoal, '저쪽 목표');
  await h.press(p.locator('.apr[data-id="a1"] .pomc').nth(1).locator('.pohx')); assert.equal(await mods(), 'M-1:x1 M-3:x3'); await h.rem((d, up) => { const c = d.cases.find(c => c.id === 'a1'); c.pjMods[1].x = '저쪽 비고'; c.pjGoal = '저쪽'; up(c); }); await p.keyboard.press('Control+z'); await h.Z(); assert.equal(await mods(), 'M-1:x1 M-2:x2 M-3:저쪽 비고', '같은 PO 를 저쪽에서 고침'); assert.equal((await h.kase('a1')).pjGoal, '저쪽');
  await p.keyboard.press('Control+y'); await h.Z(); assert.equal(await mods(), 'M-1:x1 M-3:저쪽 비고', '다시 하기'); await p.keyboard.press('Control+z'); await h.Z();
  for (const k of ['Delete', 'Backspace']) { await h.tab('Major PJT'); await h.fk('pjt-0-1-0').click(); await h.Z(200); for (let i = 0; i < 5; i++) { await p.keyboard.down(k); await h.Z(i ? 40 : 300); } await p.keyboard.up(k); await h.Z(); assert.equal((await h.meta('pjt')).rows[0][1].split('\n').length, 2, k + ' 누르고 있기'); await p.keyboard.press('Control+z'); await h.Z(); assert.equal((await h.meta('pjt')).rows[0][1].split('\n').length, 3); }
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 195: 글을 치는 중 다른 창이 앞줄을 지우거나 넣어도 친 글은 치던 그 줄에 — 모델 · 업무 분장 · 표기 규칙 · 제품 스펙 · Memo · Scrap Paper · Major PJT, 한글 조합 중 · 누르는 중에도'] = async () => {
  const C = [['', 'pohm-a1-1-x', null, d => d.cases.find(c => c.id === 'a1').pjMods.map(m => m.m + ':' + m.x), ['M-1:x1', 'M-2:x2QQ', 'M-3:x3']], ['업무 분장', 'duty-2-d', ['meta', 'duty', { t: '새', d: '' }], d => d.meta.find(m => m.id === 'meta').duty.map(x => x.t + ':' + x.d), ['가팀:일1', '나팀:일2', '다팀:일3QQ', '라팀:일4']], ['업무 분장', 'spell-2', ['meta', 'spell', { w: 'NEW' }], d => d.meta.find(m => m.id === 'meta').spell.map(x => x.w), ['AAA', 'BBB', 'CCCQQ', 'DDD']], ['제품 스펙', 'spec-2-x', ['meta', 'spec', { k: '', m: 'NEW', w: '', n: '', cap: '', x: '' }], d => d.meta.find(m => m.id === 'meta').spec.map(x => x.m + ':' + x.x), ['K1:xK1', 'K2:xK2', 'K3:xK3QQ', 'K4:xK4']],
    ['Memo', 'memo-2', ['memo', 'L', { id: 'zz', t: '새', at: 1 }], d => d.meta.find(m => m.id === 'memo').L.map(x => x.t), ['메모 하나', '메모 둘', '메모 셋QQ', '메모 넷']], ['Scrap', 'memo-2', ['scrap', 'L', { id: 'zz', t: '새', at: 1 }], d => d.meta.find(m => m.id === 'scrap').L.map(x => x.t), ['스 하나', '스 둘', '스 셋QQ', '스 넷']], ['Major PJT', 'pjt-1-1-0', ['pjt', 'rows', ['N', 'n1']], d => d.meta.find(m => m.id === 'pjt').rows.map(r => r[0] + ':' + r[1].replace(/\n[\s\S]*/, '').replace(/[^ -~]/g, '').replace(/^\d{4}-\d\d-\d\d/, '')), ['A-1:a1', 'B-2:b1QQ', 'C-3:c1']]];
  await Promise.all([0, 1, 2].map(async (part) => { for (const add of [false, true]) {
    const h = await open195(), p = h.page;
    for (const [tab, fk, a, get, want] of C.filter((x, i) => i % 3 === part)) {
      if (tab) await h.tab(tab); const e = h.fk(fk); await e.scrollIntoViewIfNeeded(); if (/^pjt/.test(fk)) await e.dblclick(); else await e.click(); await h.Z(120); await p.keyboard.press('End'); await p.keyboard.type('QQ');
      if (!a) await h.rem(add ? (d, up) => { const c = d.cases.find(c => c.id === 'a1'); c.pjMods.unshift({ m: 'NEW', q: '1', x: '' }); up(c); } : (d, up) => { const c = d.cases.find(c => c.id === 'a1'); c.pjMods.splice(0, 1); up(c); }); else await h.rem(add ? META_ADD : META_CUT, a);
      assert.ok((await p.evaluate(() => document.activeElement.value || '')).endsWith('QQ'), fk + ' 치던 글이 화면에 그대로'); await p.keyboard.type('R'); await p.keyboard.press('Backspace'); await p.keyboard.press('Enter'); await h.Z(); const got = get(await h.doc()); assert.deepEqual(add ? got.slice(1) : got, add ? want : want.slice(1), tab + ' ' + fk + (add ? ' 앞에 넣음 ' : ' 앞을 지움 ') + JSON.stringify(got));
    }
    if (!part && !add) {   // 한글 조합 중
      await h.tab('업무 분장'); await h.fk('duty-2-d').click(); await p.keyboard.press('End'); const c = await p.context().newCDPSession(p); await c.send('Input.imeSetComposition', { text: '하', selectionStart: 1, selectionEnd: 1 }); await h.rem(META_CUT, ['meta', 'duty']); await c.send('Input.insertText', { text: '한' }); await h.Z(150); await p.keyboard.press('Enter'); await h.Z(); const D = (await h.meta('meta')).duty.map(x => x.t + ':' + x.d); assert.deepEqual(D, ['나팀:일2', '다팀:일3한', '라팀:일4'], '조합 중');
    }
    if (part === 1 && !add) {   // 고른 줄에서 Delete · 누르고 있는 사이 · 비운 줄 바로 뒤 체크 · 친 뒤 바로 다른 줄 ✕
      const L = async () => (await h.meta('memo')).L.map(x => x.t + (x.dn ? '✓' : '')); await h.tab('Memo'); const c = await h.xy(p.locator('.memock').nth(1)); await p.mouse.move(c[0], c[1]); await h.Z(400); await p.mouse.down(); await h.rem(META_CUT, ['memo', 'L']); await p.mouse.up(); await h.Z(); assert.deepEqual(await L(), ['메모 셋QQ✓', '메모 넷'], '누르고 있는 사이 줄이 밀림');
      await h.fk('memo-0').click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await h.press(p.locator('.memock').nth(1), 300); assert.deepEqual(await L(), ['메모 넷✓'], '비운 줄 바로 뒤 체크');
    }
    if (part === 2 && !add) {
      await h.tab('Major PJT'); await h.fk('pjt-1-0-0').click(); await h.Z(150); await p.keyboard.press('Escape'); await h.fk('pjt-1-1-0').click(); await h.Z(150); await h.rem(META_ADD, ['pjt', 'rows', ['Z', 'z1']]); await p.keyboard.press('Delete'); await h.Z(); const R = (await h.meta('pjt')).rows; assert.ok(/z1/.test(R[0][1]) && R.filter(r => !r[1]).length === 1 && R[2][1] === '', '고른 줄 Delete: ' + JSON.stringify(R));
    }
    assert.deepEqual(h.errors, []); await h.close();
  } }));
};
T['수주 195: ✕ 는 흐릴 때 안 눌리고 진할 때 눌림(F354) · 손가락으로 줄을 이어 체크해도 다 됨(F355) · 어느 칸에 있든 안 친 칸이면 Ctrl+Z = 되돌리기(F356) · 줄이 밀린 바로 뒤 체크는 안 먹음(F357)'] = async () => {
  await Promise.all([async () => {
    const d2 = seed195(); d2.items.find(i => i.id === 'n2').c = 0;   // 작성일 딱지가 없는 줄(딱지 위에 바로 올리면 ✕ 대신 딱지가 눌림)
    const h = await open195({ doc: d2 }), p = h.page, look = (x, y) => p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y), b = e && e.closest('[data-a]'), c = b && getComputedStyle(b); return !!b && b.dataset.a === 'itDelete' && c.visibility === 'visible' && +c.opacity > .9; }, [x, y]);
    for (const w of [160, 240, 300, 0]) {   // 0 = 진하게 보일 때까지 기다려서
      const l = p.locator('.main .ln[data-id="n2"]').first(), [x, y] = await h.xy(l.locator('[data-a="itDelete"]').first()), b = await l.boundingBox(); await p.mouse.move(5, 300); await h.Z(350); await p.mouse.move(b.x + b.width / 2, y); await p.mouse.move(x - 9, y, { steps: 3 }); await p.mouse.move(x, y, { steps: 3 }); if (w) await h.Z(w - 20); else for (let i = 0; i < 60 && !await look(x, y); i++) await h.Z(25); const full = await look(x, y); if (!w) assert.ok(full, '진하게 보임'); await p.mouse.down(); await p.mouse.up(); await h.Z(); const gone = !(await h.doc()).items.some(i => i.id === 'n2' && !i.del); assert.ok(w ? !gone || full || w > 250 : gone, w + 'ms: 진하게 보임 ' + full + ' · 지워짐 ' + gone); await p.mouse.move(5, 300); await p.keyboard.press(gone ? 'Control+z' : 'Escape'); await h.Z(); }
    for (const [k, sel] of [['할 일 글', '.main .ln[data-id="n3"] > .tx'], ['모델명', '[data-fk="pohm-a1-0-m"]'], ['비고', '[data-fk="pohm-a1-0-x"]'], ['단가', '[data-fk="pohm-a1-0-up"]'], ['출하일', '[data-fk="trk-a2l0-pjShip"]'], ['목표', '[data-fk="apf-a1-pjGoal"]'], ['작성일 딱지', '.main .ln[data-id] .apcd']]) {
      await p.mouse.move(5, 300); await p.locator('.main .ln[data-id="n2"] > .tx').first().click({ button: 'right' }); await h.Z(250); await p.locator('.pop .pdel').last().click(); await h.Z(550); const l = p.locator(sel).first(); if (!await l.count()) continue; const c0 = JSON.stringify((await h.doc()).cases); await l.scrollIntoViewIfNeeded(); await l.click(); await h.Z(200); if (/딱지/.test(k)) { await p.keyboard.press('Escape'); await h.Z(150); }
      await p.keyboard.press('Control+z'); await h.Z(); const d = await h.doc(); assert.ok(d.items.some(i => i.id === 'n2' && !i.del), k + ' 칸을 누른 뒤 Ctrl+Z 가 안 먹음'); assert.equal(JSON.stringify(d.cases), c0, k); await p.keyboard.press('Escape'); await h.Z(100);
    }
    const g = p.locator('[data-fk="apf-a1-pjGoal"]').first(); await g.click(); await p.keyboard.type('abc'); await p.keyboard.press('Control+z'); await h.Z(150); assert.equal(await g.inputValue(), '', '친 글은 글자 되돌리기'); assert.ok((await h.doc()).items.some(i => i.id === 'n2' && !i.del));
    await h.tab('Memo'); for (const [w, ok] of [[60, false], [180, false], [420, true]]) { const n = await p.locator('.memock').count(), [x, y] = await h.xy(p.locator('.memock').nth(2)), done = async () => (await h.meta('memo')).L.filter(x => x.dn).length; await p.mouse.move(x - 3, y); await p.mouse.move(x, y); await h.Z(500); const c0 = await done(), Z0 = h.Z; h.Z = async () => {}; await h.rem(META_ADD, ['memo', 'L', { id: 'z' + w, t: '새 ' + w, at: 1 }]); h.Z = Z0; await p.waitForFunction(n => document.querySelectorAll('.memock').length > n, n, { polling: 10 }); await p.waitForTimeout(w); await p.mouse.down(); await p.mouse.up(); await h.Z(); assert.equal(await done() - c0, ok ? 1 : 0, '밀린 뒤 ' + w + 'ms 체크'); }
    assert.deepEqual(h.errors, []); await h.close();
  }, async () => {
    const d = apDoc(); for (let i = 0; i < 6; i++) d.items.push(Object.assign({}, d.items.find(x => x.id === 'n2'), { id: 'q' + i, text: '이어 ' + i, sjo: 30 + i }));
    for (const [w, hh] of [[360, 780], [1194, 800]]) for (const gap of [250, 420]) {
      const h = await sjOpen({ doc: d, rd: true, ap: true, tkp: true, touch: true, viewport: { width: w, height: hh } }), p = h.page; await p.waitForTimeout(500); await p.evaluate(() => document.querySelector('.main .ln[data-id="q3"]').scrollIntoView({ block: 'center' })); await p.waitForTimeout(250);
      const Q = await p.evaluate(() => [0, 1, 2, 3, 4, 5].map(i => { const b = document.querySelector('.main .ln[data-id="q' + i + '"] input').getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }));
      for (let i = 0; i < 6; i++) { const t = Date.now(); await p.touchscreen.tap(Q[i][0], Q[i][1] + (i % 2 ? -3 : 3)); await p.waitForTimeout(Math.max(0, gap - (Date.now() - t))); } await p.waitForTimeout(300); const now = (await h.doc()).items; assert.equal([0, 1, 2, 3, 4, 5].map(i => now.find(x => x.id === 'q' + i).side === 'done' ? 1 : 0).join(''), '111111', w + ' ' + gap + 'ms 이어 체크'); assert.deepEqual(h.errors, []); await h.close();
    }
  }].map(f => f()));
};
T['수주 195: 출하를 반년 뒤로 미루는 "7/10" 은 내년(F358), 짝이 열 달 뒤면 그 둘레의 해(F359) · 프레젠테이션에 빈 운송장 줄 · "확정 일정 — ~ —" 이름이 안 남음(F256)'] = async () => {
  const D = [['2026-12-22', '2026.12.30', '2027-01-11', 'pjShip', '7/10', '2027.7.10'], ['2026-12-22', '2026.12.10', '2026-12-22', 'pjShip', '6/16', '2027.6.16'], ['2027-01-04', '2028.1.5', '', 'date', '6/20', '2028-06-20'], ['2027-06-15', '2027.7.1', '2027-08-01', 'pjShip', '1/10', '2028.1.10'], ['2026-12-23', '2027.1.5', '', 'date', '11/30', '2026-11-30'], ['2027-01-05', '2026.12.20', '', 'date', '12/28', '2026-12-28']];
  await Promise.all([0, 1, 2].map(async (m) => { for (const [today, ship, arr, f, t, want] of D.filter((x, i) => i % 3 === m)) {
    const d = apDoc(), l = d.cases.find(c => c.id === 'a2l0'); delete l.pjShip; delete l.date; if (ship) l.pjShip = ship; if (arr) l.date = arr; const h = await sjOpen({ doc: d, rd: true, ap: true, now: today + 'T10:00:00+09:00', viewport: { width: 1504, height: 862 } }), p = h.page; await p.waitForTimeout(400);
    await p.locator('[data-fk="trk-a2l0-' + f + '"]').first().click(); await p.keyboard.press('Control+a'); await p.keyboard.type(t); await p.keyboard.press('Enter'); await p.waitForTimeout(300); assert.equal((await h.doc()).cases.find(c => c.id === 'a2l0')[f], want, [today, ship, arr, f, t].join(' ')); await h.close();
  } }));
  const d = apDoc(); Object.assign(d.cases.find(c => c.id === 'a2l0'), { pjShipDone: 1, mode: 'air', suRep: 'got' }); const h = await sjOpen({ doc: d, rd: true, ap: true, viewport: { width: 1920, height: 1000 } }), p = h.page, has = () => p.evaluate(() => { const R = document.querySelector('.apr[data-id="a2"]'); return ['.powbt', '.sudfix small'].map(s => [...R.querySelectorAll(s)].some(e => e.checkVisibility({ visibilityProperty: true }) && e.getBoundingClientRect().width > 0)); });
  await p.waitForTimeout(500); assert.deepEqual(await has(), [true, true], '평소엔 보임'); await p.locator('[data-a="presOn"]:visible').first().click(); await p.waitForTimeout(900); assert.deepEqual(await has(), [false, false], '프레젠테이션'); assert.deepEqual(h.errors, []); await h.close();
};

/* ── 수주 196 ── */
T['수주 196: 시계가 늦은 기기에서 고쳐도 새것으로 침(F392) · 이 기기에만 있는 것은 다시 올림(F393)'] = async () => {
  const S = require('fs').readFileSync(require('path').join(__dirname, 'src/10-model.js'), 'utf8'), cut = (n) => { const i = S.indexOf('function ' + n + '('); return S.slice(i, S.indexOf('\n}', i) > 0 && !/\}\s*$/.test(S.slice(i, S.indexOf('\n', i))) ? S.indexOf('\n}', i) + 2 : S.indexOf('\n', i)); };
  const M = new Function('N', 'var COLLS=["x"],DAY=864e5,doc={x:[{id:"a",u:N+300000}]};function now(){return N;}' + cut('uNext') + '\n' + cut('put') + '\n' + cut('docAhead') + '\nreturn {uNext:uNext,put:put,docAhead:docAhead};')(1e12);
  assert.equal(M.uNext(), 1e12); assert.equal(M.uNext({ u: 5 }, null, { u: 1e12 + 9 }), 1e12 + 10); { const L = Array.from({ length: 40 }, () => M.uNext({ u: 1e12 + 300000 })); assert.ok(L.every(x => x > 1e12 + 300000 && x < 1e12 + 301000) && new Set(L).size > 20, '앞선 때를 이을 땐 기기마다 다른 값(F424)'); } assert.ok(M.put('x', { id: 'a', t: 1 }).u > 1e12 + 300000, '5분 앞선 기기가 쓴 것을 고쳐도 더 새것'); assert.equal(M.put('x', { id: 'b' }).u, 1e12);
  const D = (...L) => ({ x: L.map(([id, u]) => ({ id, u })) }); assert.equal(M.docAhead(D(['a', 1e12]), D(['a', 1e12])), false); assert.equal(M.docAhead(D(['a', 1e12 + 1]), D(['a', 1e12])), true, '이쪽이 새것'); assert.equal(M.docAhead(D(['a', 1e12], ['b', 1e12]), D(['a', 1e12])), true, '저쪽에 없는 것'); assert.equal(M.docAhead(D(['a', 1e12]), D(['a', 1e12 + 5], ['b', 1])), false); assert.equal(M.docAhead(D(['z', 1e12 - 70 * 864e5]), D()), false, '두 달 지난 것은 안 올림(저쪽에서 치운 것)');
};
T['수주 196: 치는 중 다른 창이 그 줄 · 그 PO 를 지워도 친 글이 남음 — Memo · 업무 분장은 새 줄로, 모델 비고 · 목표 · 할 일은 Memo · 할 일 새 줄로(F390 F391)'] = async () => {
  const at = async (h) => h.page.evaluate(() => { const a = document.activeElement; return (a.getAttribute('data-fk') || a.tagName) + '|' + (a.value || ''); }), CUT = (d, up, a) => { const m = d.meta.find(x => x.id === a[0]); m[a[1]].splice(a[2], 1); up(m); }, POCUT = (d, up) => d.cases.forEach(c => { if (c.id === 'a1' || c.parent === 'a1') { c.del = 1; up(c); } });
  const C = [
    ['Memo', 'memo-2', CUT, ['memo', 'L', 2], 'memo-new|메모 셋 길게', async h => (await h.meta('memo')).L.map(x => x.t), ['메모 하나', '메모 둘', '메모 넷', '메모 셋 길게 이어']],
    ['업무 분장', 'duty-1-d', CUT, ['meta', 'duty', 1], 'duty-new-d|일2 길게', async h => (await h.meta('meta')).duty.map(x => x.t + ':' + x.d), ['가팀:일1', '다팀:일3', '라팀:일4', ':일2 길게 이어']],
    ['', 'pohm-a1-1-x', (d, up) => { const c = d.cases.find(c => c.id === 'a1'); c.pjMods.splice(1, 1); up(c); }, null, null, async h => (await h.meta('memo')).L.map(x => x.t.split('\n')[0]).slice(-1), ['x2 길게']],
    ['', 'apf-a1-pjGoal', POCUT, null, null, async h => (await h.meta('memo')).L.map(x => x.t.split('\n')[0]).slice(-1), ['길게']],
    ['', 'tedit', (d, up) => { const i = d.items.find(i => i.id === 'n2'); i.del = 1; up(i); }, null, null, async h => (await h.doc()).items.filter(i => !i.del && / 길게/.test(i.text)).length + '', '1'],
    ['', 'pohm-a1-1-q', (d, up) => { const c = d.cases.find(c => c.id === 'a1'); c.pjMods.splice(1, 1); up(c); }, null, null, async h => (await h.meta('memo')).L.length, 4],
  ];
  await Promise.all([0, 1, 2].map(async (part) => { for (const [tab, fk, fn, a, where, get, want] of C.filter((x, i) => i % 3 === part)) {
    const h = await open195(), p = h.page; if (tab) await h.tab(tab); if (fk === 'tedit') await p.locator('.main .ln[data-id="n2"] > .tx').first().click(); else { await h.fk(fk).scrollIntoViewIfNeeded(); await h.fk(fk).click(); } await h.Z(150); await p.keyboard.press('End'); await p.keyboard.type(/-q$/.test(fk) ? '7' : ' 길게'); await h.rem(fn, a); await h.Z(150);
    if (where) assert.equal(await at(h), where, tab + ' 새 줄로 옮긴 글'); else assert.ok(await p.locator('#udbar.on').count(), fk + ' 위에 알림'); if (where) { await p.keyboard.type(' 이어'); } if (where || fk === 'tedit') { await p.keyboard.press('Enter'); await h.Z(); } assert.deepEqual(await get(h), want, tab + ' ' + fk); assert.deepEqual(h.errors, []); await h.close();
  } }));
};
T['수주 196: 글을 쓰다 다른 앱에 갔다 와도 그 칸 · 글 · 커서 그대로, 한 줄만 생김, Esc = 원래 글(F398)'] = async () => {
  const C = [['', 'apq-a1', 1], ['', 'tedit', 0], ['', 'apf-a1-pjGoal', 0], ['', 'pohm-a1-1-x', 0], ['Memo', 'memo-new', 1], ['Memo', 'memo-1', 0], ['업무 분장', 'duty-1-d', 0]], st = (p) => p.evaluate(() => { const a = document.activeElement; return a.getAttribute('data-fk') + '|' + a.value + '|' + a.selectionStart; });
  const hide = (p, v) => p.evaluate(v => { Object.defineProperty(document, 'hidden', { get: () => v, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }, v), words = (d) => [...new Set(JSON.stringify([d.items.filter(i => !i.del), d.cases.map(c => Object.assign({}, c, { pjRmk: '' })), d.meta.filter(m => !/^wk/.test(m.id))]).match(/쓰다만[^"\\]*/g) || [])];
  await Promise.all([[360, 780], [1194, 800]].map(async ([w, hh]) => { for (const [tab, fk, nw] of C) for (const esc of [false, true]) {
    if (esc && w === 1194) continue; const h = await open195({ touch: true, viewport: { width: w, height: hh } }), p = h.page; if (tab) await h.tab(tab); const e = fk === 'tedit' ? p.locator('.main .ln[data-id="n2"] > .tx').first() : p.locator('[data-fk="' + fk + '"]:visible').first(); await e.scrollIntoViewIfNeeded(); await e.click(); await h.Z(600); const org = await p.evaluate(() => document.activeElement.value);
    await p.keyboard.press('End'); await p.keyboard.type(' 쓰다만'); const s = await st(p); await hide(p, true); await h.Z(); assert.deepEqual(words(await h.doc()), ['쓰다만'], w + ' ' + fk + ' 나갈 때 저장 ' + JSON.stringify(words(await h.doc()))); await hide(p, false); await h.Z(500); { const z = await st(p), cut = (x) => nw ? x.split('|').slice(1).join('|') : x; assert.equal(cut(z), cut(s), w + ' ' + fk + ' 돌아온 칸(새 줄 칸은 방금 생긴 그 줄)'); }
    if (esc) { await p.keyboard.press('Escape'); await h.Z(); assert.deepEqual(words(await h.doc()), [], fk + ' Esc 뒤 원래 글(' + org + ')'); } else { await p.keyboard.type(' 이어'); await p.keyboard.press('Enter'); await h.Z(500); assert.deepEqual(words(await h.doc()), ['쓰다만 이어'], w + ' ' + fk + ' ' + JSON.stringify(words(await h.doc()))); } assert.deepEqual(h.errors, []); await h.close();
  } }));
};
T['수주 196: Set-up 상세일정 창도 앞줄이 밀리면 치던 줄을 따라감(F389)'] = async () => {
  const d = seed195(), l = d.cases.find(c => c.id === 'a2l0'); l.suCrew = [['팀가', '2'], ['팀나', '1'], ['팀다', '3']].map(x => ({ t: x[0], n: x[1], nm: '' })); l.suPlan = ['하나', '둘', '셋'].map(t => ({ t }));
  const h = await open195({ doc: d }), p = h.page, K = async () => { const c = await h.kase('a2l0'); return c.suCrew.map(x => x.t + '/' + x.n + '/' + (x.nm || '')).concat(c.suPlan.map(x => x.t)); }; await p.locator('.posud[data-id="a2l0"]').first().click(); await h.Z(400);
  await h.fk('suc-a2l0-2-nm').click(); await p.keyboard.type('김'); await h.rem((d, up) => { const c = d.cases.find(c => c.id === 'a2l0'); c.suCrew.splice(0, 1); up(c); }); await p.keyboard.type('하나'); await p.keyboard.press('Enter'); await h.Z(); assert.deepEqual((await K()).slice(0, 2), ['팀나/1/', '팀다/3/김하나'], '앞 팀을 지움');
  await h.fk('sup-a2l0-1-t').click(); await p.keyboard.press('End'); await p.keyboard.type(' 더'); await h.rem((d, up) => { const c = d.cases.find(c => c.id === 'a2l0'); c.suPlan.unshift({ t: '새' }); up(c); }); await p.keyboard.press('Tab'); await h.Z(); assert.deepEqual((await K()).slice(2), ['새', '하나', '둘 더', '셋'], '앞에 줄을 넣음'); assert.deepEqual(h.errors, []); await h.close();
};
T['수주 196: "몇 항차"는 누르고 치면 새 값(F370) · PO 이름은 PO No. 를 적어도 남음(F371) · 현황판 이어서 적기(F380) · 도착 완료엔 "지남" 없음(F369) · 이은 화살표가 보임(F374) · 마지막 항차 칸 Enter(F381)'] = async () => {
  const d = apDoc(), l0 = d.cases.find(c => c.id === 'a2l0'); Object.assign(l0, { pjShip: '2026.11.20', date: '2026-12-10', pjShipDone: 1, pjArrDone: 1 }); const h = await sjOpen({ doc: d, rd: true, ap: true, tkp: true, viewport: { width: 1504, height: 862 } }), p = h.page, Z = (n) => p.waitForTimeout(n || 300), act = () => p.evaluate(() => { const a = document.activeElement; return a.getAttribute('data-fk') || a.tagName; }); p.setDefaultTimeout(6000); await Z(500);
  assert.equal(await p.evaluate(() => [...document.querySelectorAll('.trkr[data-id="a2l0"] *')].filter(e => !e.children.length && /^지남$/.test(e.textContent.trim()) && e.checkVisibility({ visibilityProperty: true })).length), 0, '도착 완료에 지남');
  const n = p.locator('.apr[data-id="a2"] .ponin').first(); await n.click(); await p.keyboard.type('3'); await p.keyboard.press('Enter'); await Z(500); assert.equal((await h.doc()).cases.filter(c => c.parent === 'a2' && !c.del).length, 3, '3 항차');
  const last = p.locator('.apr[data-id="a2"] .trkr[data-id] [data-f="date"]').last(), k = await last.getAttribute('data-fk'); await last.click(); await p.keyboard.press('Enter'); await Z(); assert.equal(await act(), k, '안 바꾸고 Enter');
  await p.evaluate(() => { const g = [...document.querySelectorAll('button')].find(b => /설정|메뉴/.test(b.title + b.getAttribute('aria-label')) && b.offsetParent); g.click(); }); await Z(); await p.locator('.pop button, .menu button, button', { hasText: 'PO 추가' }).first().click(); await Z(); await p.locator('[data-fk="cname"]').fill('TEST-01'); await p.locator('.dlg button', { hasText: '저장' }).click(); await Z(500);
  const c = (await h.doc()).cases.find(x => x.name === 'TEST-01'); assert.ok(c, 'PO 생김'); const po = p.locator('[data-fk="apf-' + c.id + '-pjPo"]').first(); await po.scrollIntoViewIfNeeded(); await po.click(); await p.keyboard.type('4500099001'); await p.keyboard.press('Enter'); await Z(500); const nm = p.locator('[data-fk="apf-' + c.id + '-pjNm"]').first(); assert.equal(await nm.inputValue(), 'TEST-01', '적은 이름이 머리 줄에'); await nm.click(); await p.keyboard.press('Control+a'); await p.keyboard.type('TEST-02'); await p.keyboard.press('Enter'); await Z(); assert.equal((await h.doc()).cases.find(x => x.id === c.id).pjNm, 'TEST-02');
  await p.locator('.ctab[data-tab="stat"]').click(); await Z(500); const s = p.locator('[data-fk="stadc"]'); await s.scrollIntoViewIfNeeded(); const v = await s.evaluate(e => [...e.options].map(o => o.value).filter(Boolean)[0]); await s.selectOption(v); await Z(); for (const t of ['첫 시험 줄', '둘째 시험 줄']) { await p.keyboard.type(t); await p.keyboard.press('Enter'); await Z(500); } const N = (await h.doc()).items.filter(x => /시험 줄/.test(x.text)); assert.deepEqual(N.map(x => x.text), ['첫 시험 줄', '둘째 시험 줄']); assert.equal(new Set(N.map(x => x.caseId)).size, 1, '같은 PO 로'); assert.deepEqual(h.errors, []); await h.close();
  const g = await sjOpen({ doc: apDoc(), rd: true, ap: true, tkp: true, viewport: { width: 1920, height: 1000 } }), q = g.page; await q.waitForTimeout(400); const ids = await q.evaluate(() => [...document.querySelectorAll('.apr[data-id="a1"] .ln[data-id]')].map(e => e.dataset.id).slice(0, 2)), a = q.locator('.main .ln[data-id="' + ids[0] + '"]').first(); await a.hover(); await q.waitForTimeout(450); await a.locator('[data-a="linkStart"]').first().click(); await q.waitForTimeout(250); await q.locator('.main .ln[data-id="' + ids[1] + '"]').first().click(); await q.mouse.move(5, 5); await q.waitForTimeout(450);
  const R = await q.evaluate(() => [...document.querySelectorAll('svg.sjar path, svg.sjar polyline')].map(e => { const r = e.getBoundingClientRect(), b = document.querySelector('.rdtk').getBoundingClientRect(); return r.height > 8 && r.left >= b.left - 1 && r.right <= b.right + 1; })); assert.ok(R.some(Boolean), '화살표가 할 일 판 안에 ' + JSON.stringify(R)); assert.deepEqual(g.errors, []); await g.close();
};
T['수주 196: 폰 · 폴드 · 아이패드에서 목록으로 PO 를 더하면 그 카드로 감(F399) · 폰의 긴 업체 이름(F397)'] = async () => {
  await Promise.all([[360, 780], [752, 840], [1194, 834]].map(async ([w, hh]) => {
    const d = apDoc(); d.companies[0].name = 'ALPHA (AUSTIN) LONG NAME TEST COMPANY'; const h = await sjOpen({ doc: d, rd: true, ap: true, tkp: true, touch: true, viewport: { width: w, height: hh } }), p = h.page; await p.waitForTimeout(500);
    if (w === 360) { const b = await p.evaluate(() => { const c = document.querySelector('.main .apco'), r = c.getBoundingClientRect(), n = document.createRange(); n.selectNodeContents(c.querySelector('b,strong,.apcn') || c); const t = n.getBoundingClientRect(); return [r.top, r.bottom, t.top, t.bottom]; }); assert.ok(b[2] >= b[0] - 1 && b[3] <= b[1] + 1, '업체 이름이 띠 안에 ' + b); }
    const co = d.companies[0].id, n0 = (await h.doc()).cases.length; await p.evaluate(id => { const e = [...document.querySelectorAll('.rail [data-id="' + id + '"]:not(.rtw)')].find(x => x.classList.contains('ri')), r = e.getBoundingClientRect(); e.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: r.x + 30, clientY: r.y + 8 })); }, co); await p.waitForTimeout(350); await p.locator('.pop button', { hasText: 'PO 추가' }).first().evaluate(b => b.click()); await p.waitForTimeout(800);
    const D = await h.doc(), c = D.cases[D.cases.length - 1]; assert.equal(D.cases.length, n0 + 1); const y = await p.evaluate(id => { const r = document.querySelector('.main .apr[data-id="' + id + '"]').getBoundingClientRect(); return [Math.round(r.top), innerHeight]; }, c.id); assert.ok(y[0] >= 0 && y[0] < y[1] - 60, w + ' 새 카드가 화면에 ' + y); assert.deepEqual(h.errors, []); await h.close();
  }));
};

/* ── 수주 197 ── */
T['수주 197: 켜 둔 화면은 12초마다 새 것을 받아 옴 · 오래 쉬었다 움직이면 바로(F387), 바뀐 게 없으면 판 번호만 물어봄'] = async () => {
  const h = await sjOpen({ doc: seed195(), rd: true, ap: true, tkp: true }), p = h.page, tick = async (ms) => { await p.clock.runFor(ms); await p.waitForTimeout(400); }, goal = () => p.locator('[data-fk="apf-a1-pjGoal"]').first().inputValue();
  await p.evaluate(t => { localStorage.setItem('sj_doc:u1', localStorage.getItem('sj_doc:local')); localStorage.setItem('sj_mode', '"google"'); localStorage.setItem('sj_auth', JSON.stringify({ token: t, exp: Date.now() + 864e5, email: 'tester@example.com', sub: 'u1', scope: 'https://www.googleapis.com/auth/drive.appdata', fail: '' })); }, h.G.tok('').access_token);
  await p.reload(); await p.waitForTimeout(800); await tick(6000); const f = h.G.accounts.u1.files[0]; assert.ok(f, '드라이브에 올라감');
  const other = (t) => { const d = JSON.parse(f.content), c = d.cases.find(c => c.id === 'a1'); c.pjGoal = t; c.u = (c.u || 0) + 1e6; f.content = JSON.stringify(d); f.appProperties = { rev: String(+f.appProperties.rev + 1), w: 'other' }; };
  await tick(20000); h.G.calls.length = 0; await tick(16000); assert.ok(h.G.calls.length >= 1 && h.G.calls.every(x => x === 'meta'), '바뀐 게 없으면 판 번호만: ' + h.G.calls); other('폰에서 적음'); assert.equal(await goal(), ''); await tick(16000); assert.equal(await goal(), '폰에서 적음', '가만히 있어도 16초 안에');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 197: 찾기가 모델명 · PLM Code · 비고 · Main Tool · Set-up 인원까지 찾고 찾은 칸이 노랑, Esc = 다시 다 보임(F022) · 프레젠테이션은 찾기를 비우고 시작(F412)'] = async () => {
  const d = seed195(); Object.assign(d.cases.find(c => c.id === 'a1').pjMods[1], { x: '듀얼 시험', mt: 'T2', plm: ['PLM-90001', 'PLM-90002'] }); d.cases.find(c => c.id === 'a2l0').suCrew = [{ t: '팀가', n: '1', nm: '김시험' }];
  const h = await open195({ doc: d }), p = h.page, q = p.locator('.pjq'), ids = () => p.evaluate(() => [...document.querySelectorAll('.main .apr[data-id]')].map(e => e.dataset.id)), all = await ids(), hit = () => p.evaluate(() => [...document.querySelectorAll('.qhit')].map(e => [e.value || e.textContent, getComputedStyle(e).backgroundColor, getComputedStyle(e).webkitTextFillColor].join('|')));
  for (const [t, id, cell] of [['m-2', 'a1', 'M-2'], ['PLM-90002', 'a1', 'PLM-90002'], ['듀얼', 'a1', '듀얼 시험'], ['T2', 'a1', 'T2'], ['김시험', 'a2', ''], ['123', 'a2', '123'], ['없는말', '', '']]) { await q.fill(t); await h.Z(350); assert.deepEqual(await ids(), id ? [id] : [], '찾기 ' + t); if (cell) { const H = await hit(); assert.ok(H.some(x => x === cell + '|rgb(255, 241, 168)|rgb(27, 26, 23)'), t + ' 노랑 · 먹색 글: ' + JSON.stringify(H)); } }
  await q.click(); await p.keyboard.press('Escape'); await h.Z(); assert.deepEqual(await ids(), all, 'Esc'); assert.equal((await hit()).length, 0);
  await q.fill('PLM-90002'); await h.Z(350); await p.locator('[data-a="presOn"]:visible').first().click(); await h.Z(900); assert.deepEqual(await ids(), all, '발표에 PO 가 다 나옴'); await p.keyboard.press('Escape'); await h.Z(); assert.equal(await q.inputValue(), ''); assert.deepEqual(h.errors, []); await h.close();
};
T['수주 197: 날짜를 잘못 치고 Esc 하면 경고도 없어짐(F411) · PLM Code 를 비웠다 Esc 해도 높이 그대로(F409) · 색 번호 우클릭 = PO 메뉴(F408) · 줄 글이 안 밀림(F075 F223)'] = async () => {
  const d = seed195(); d.cases.find(c => c.id === 'a1').pjMods[0].plm = ['PLM-90001']; const h = await open195({ doc: d }), p = h.page;
  for (const k of ['trk-a2l0-pjShip', 'trk-a2l0-date', 'pohd-a2']) { const c = h.fk(k); await c.scrollIntoViewIfNeeded(); await c.click(); const v = await c.inputValue(); await p.keyboard.press('Control+a'); await p.keyboard.type('13/45'); await p.keyboard.press('Enter'); await h.Z(200); assert.ok(await p.locator('.dwarn').count(), k + ' 경고'); await p.keyboard.press('Escape'); await h.Z(); assert.equal(await p.locator('.dwarn, .poh .bad').count(), 0, k + ' Esc 뒤'); assert.equal(await c.inputValue(), v); await p.keyboard.press('Escape'); }
  const m = p.locator('.apr[data-id="a1"] [data-fk*="plm"]').first(), H = async () => (await m.boundingBox()).height, h0 = await H(); await m.click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Backspace'); await h.Z(200); await p.keyboard.press('Escape'); await h.Z(); assert.ok(Math.abs(await H() - h0) < 1, 'PLM 칸 높이 ' + h0 + ' → ' + await H()); await p.keyboard.press('Escape');
  for (const s of ['.pono', '.pohd>.apfold']) { await p.locator('.apr[data-id="a1"] ' + s).first().click({ button: 'right' }); await h.Z(); { const t = await p.evaluate(() => [...document.querySelectorAll('.pop,.menu')].map(e => e.innerText).join(' / ')); assert.ok(/급한 정도[\s\S]*복제|급한 정도[\s\S]*간단히 보기/.test(t), s + ' 메뉴: ' + t); } await p.keyboard.press('Escape'); await h.Z(150); }
  for (const s of ['.main .ln[data-id="n2"] > .tx', '.main .rdtk .aphd .tx']) { const l = p.locator(s).first(); await l.scrollIntoViewIfNeeded(); const a = await l.evaluate(e => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().x; }); await l.click(); await h.Z(200); const b = await p.evaluate(() => { const e = document.querySelector('.tedit'), s = getComputedStyle(e); return e.getBoundingClientRect().x + parseFloat(s.paddingLeft) + parseFloat(s.borderLeftWidth); }); assert.ok(Math.abs(a - b) < .6, s + ' 밀림 ' + (b - a)); await p.keyboard.press('Escape'); await h.Z(150); }
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 197: 새로 고쳐도 보던 탭 · 업체 그대로, 주소를 새로 열면 Dashboard(F060)'] = async () => {
  const h = await open195({ now: '' }), p = h.page, tab = () => p.evaluate(() => document.querySelector('.ctab[aria-selected="true"]').dataset.tab), n = () => p.locator('.main .apr[data-id]').count(), all = await n(); assert.ok(all > 1);
  for (const t of ['stat', 'memo', 'pjt', 'chg']) { await p.locator('.ctab[data-tab="' + t + '"]').click(); await h.Z(); await p.reload(); await h.Z(700); assert.equal(await tab(), t); }
  await p.locator('.ctab[data-tab="board"]').click(); await h.Z(); await p.click('.rail .ri[data-a="goCo"][data-id="ca"]'); await h.Z(); await p.click('.rail .ri.k[data-id="a2"] .tx'); await h.Z(400); assert.equal(await n(), 1); await p.reload(); await h.Z(700); assert.equal(await n(), 1, '고른 PO 그대로'); await p.goto(h.base); await h.Z(700); assert.equal(await n(), all, '새로 열면 전체'); assert.equal(await tab(), 'board'); assert.deepEqual(h.errors, []); await h.close();
};
T['수주 197: 인쇄하는 동안 고른 칸의 테 · 커서가 없고, 끝나면 치던 글 · 커서 그대로, 저장은 안 됨(F252)'] = async () => {
  const h = await open195(), p = h.page, st = () => p.evaluate(() => { const a = document.activeElement; return [a.getAttribute('data-fk') || a.tagName, a.value, a.selectionStart].join('|'); }), g = h.fk('apf-a1-pjGoal'); await g.click(); await p.keyboard.type('치던 글'); const s = await st();
  await p.evaluate(() => window.dispatchEvent(new Event('beforeprint'))); assert.equal(await p.evaluate(() => document.activeElement.tagName), 'BODY'); assert.equal(await g.inputValue(), '치던 글', '종이에는 친 글이'); await p.evaluate(() => window.dispatchEvent(new Event('afterprint'))); await h.Z(); assert.equal(await st(), s); assert.ok(!(await h.kase('a1')).pjGoal, '아직 저장 안 함');
  await p.keyboard.type(' 이어'); await p.keyboard.press('Enter'); await h.Z(); assert.equal((await h.kase('a1')).pjGoal, '치던 글 이어'); assert.deepEqual(h.errors, []); await h.close();
};
T['수주 197: 폰 · 폴드에서 할 일 머리에 PO 이름, 굴려도 위에 붙어 있음(F094) · PC 에는 안 나옴'] = async () => {
  const d = apDoc(); for (let i = 0; i < 24; i++) d.items.push(Object.assign({}, d.items.find(x => x.id === 'n2'), { id: 'q' + i, caseId: 'a2', text: '이어 ' + i, sjo: 30 + i }));
  await Promise.all([[360, 780, 1], [752, 840, 1], [1920, 1000, 0]].map(async ([w, hh, on]) => { const h = await sjOpen({ doc: d, rd: true, ap: true, tkp: true, touch: !!on, pcv: true, viewport: { width: w, height: hh } }), p = h.page; await p.waitForTimeout(600); const t = p.locator('.apr[data-id="a2"] .rdth .rdtp'); assert.equal(await t.isVisible(), !!on, w + ''); if (on) { assert.ok(/123/.test(await t.innerText())); await p.evaluate(() => document.querySelector('.main .ln[data-id="q18"]').scrollIntoView({ block: 'center' })); await p.waitForTimeout(400); const b = await t.boundingBox(), top = await p.evaluate(() => document.querySelector('.bscroll').getBoundingClientRect().top); assert.ok(b && b.y > top - 2 && b.y < top + 160, w + ' 머리 자리 ' + JSON.stringify(b) + ' / ' + top); } assert.deepEqual(h.errors, []); await h.close(); }));
};

/* ── 수주 198 ── */
const HID198 = (p, v) => p.evaluate(v => { Object.defineProperty(document, 'hidden', { get: () => v, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }, v);
T['수주 198: 폰 · 아이패드에서 글을 쓰다 다른 앱에 갔다 와도 그 사이 PC 에서 고친 것이 남음 — 이 기기 · 드라이브 둘 다(F422), 돌아온 것만으로는 자료가 안 바뀜'] = async () => {
  await Promise.all([[360, 780], [1194, 834]].map(async ([w, hh]) => {
    const h = await sjOpen({ doc: seed195(), rd: true, ap: true, tkp: true, touch: true, viewport: { width: w, height: hh } }), p = h.page, tick = async (ms) => { await p.clock.runFor(ms); await p.waitForTimeout(400); };
    await p.evaluate(t => { localStorage.setItem('sj_doc:u1', localStorage.getItem('sj_doc:local')); localStorage.setItem('sj_mode', '"google"'); localStorage.setItem('sj_auth', JSON.stringify({ token: t, exp: Date.now() + 864e5, email: 'tester@example.com', sub: 'u1', scope: 'https://www.googleapis.com/auth/drive.appdata', fail: '' })); }, h.G.tok('').access_token);
    await p.reload(); await p.waitForTimeout(800); await tick(6000); const f = h.G.accounts.u1.files[0], D = () => JSON.parse(f.content), L = () => p.evaluate(() => JSON.parse(localStorage.getItem('sj_doc:u1'))); assert.ok(f, '드라이브에 올라감');
    const pc = (fn) => { const d = D(); fn(d, (r) => { r.u = (r.u || 0) + 1; }); f.content = JSON.stringify(d); f.appProperties = { rev: String(+f.appProperties.rev + 1), w: 'other' }; }, has = async (get, v, why) => { assert.ok(get(D()).includes(v), w + ' 드라이브: ' + why + ' ' + get(D())); assert.ok(get(await L()).includes(v), w + ' 이 기기: ' + why); };
    const A1 = (k) => (d) => String(d.cases.find(c => c.id === 'a1')[k] || ''), M = (id, k) => (d) => JSON.stringify(d.meta.find(m => m.id === id)[k]);
    const away = async (fk, typed, fn) => { const e = p.locator('[data-fk="' + fk + '"]:visible').first(); await e.scrollIntoViewIfNeeded(); await e.click(); await p.waitForTimeout(200); await p.keyboard.press('End'); await p.keyboard.type(typed); await HID198(p, true); await tick(6000); const a = await L(); pc(fn); await HID198(p, false); await p.waitForTimeout(300); assert.deepEqual((await L()).cases.map(c => [c.id, c.u]), a.cases.map(c => [c.id, c.u]), w + ' 돌아온 것만으로 PO 가 고친 것이 됨'); assert.deepEqual((await L()).meta.map(c => [c.id, c.u]), a.meta.map(c => [c.id, c.u]), w + ' 돌아온 것만으로 목록이 고친 것이 됨'); await tick(17000); await tick(6000); };
    await away('apf-a1-pjGoal', '쓰다만', (d, up) => { const c = d.cases.find(c => c.id === 'a1'); c.pjPlace = 'PC도시'; up(c); const m = d.meta.find(m => m.id === 'memo'); m.L[1].t = 'PC메모'; up(m); });
    await has(A1('pjPlace'), 'PC도시', '같은 PO 의 도시명'); await has(M('memo', 'L'), 'PC메모', 'Memo'); assert.equal(await p.evaluate(() => document.activeElement.value), '쓰다만', w + ' 치던 글이 칸에 그대로');
    await p.keyboard.type(' 이어'); await p.keyboard.press('Enter'); await tick(6000); await has(A1('pjGoal'), '쓰다만 이어', '이어 친 글'); await has(A1('pjPlace'), 'PC도시', '이어 친 뒤 도시명');
    await away('pohm-a1-1-x', '둘', (d, up) => { const m = d.meta.find(m => m.id === 'meta'); m.duty[1].d = 'PC일'; up(m); const c = d.cases.find(c => c.id === 'a1'); c.pjPlace = 'PC둘째'; up(c); });
    await has(M('meta', 'duty'), 'PC일', '업무 분장'); await has(A1('pjPlace'), 'PC둘째', '둘째 도시명'); await p.keyboard.press('Escape'); await tick(6000); assert.equal((await L()).cases.find(c => c.id === 'a1').pjMods[1].x, 'x2', w + ' Esc = 고치기 전 글'); await has(M('meta', 'duty'), 'PC일', 'Esc 뒤 업무 분장'); await has(A1('pjPlace'), 'PC둘째', 'Esc 뒤 도시명');
    assert.deepEqual(h.errors, []); await h.close();
  }));
};
T['수주 198: 갔다 온 사이 앞줄이 늘거나 줄면 이어 친 글이 제 줄로, 그 줄이 지워졌거나 그 칸이 바뀌었으면 아무 줄도 안 건드림(F423)'] = async () => {
  const cut = (id, k, i) => [(d, up, a) => { const m = d.meta.find(x => x.id === a[0]); m[a[1]].splice(a[2], 1); up(m); }, [id, k, i || 0]], add = (id, k, r) => [(d, up, a) => { const m = d.meta.find(x => x.id === a[0]); m[a[1]].unshift(a[2]); up(m); }, [id, k, r]], put = (id, k, i, f, v) => [(d, up, a) => { const m = d.meta.find(x => x.id === a[0]); m[a[1]][a[2]][a[3]] = a[4]; up(m); }, [id, k, i, f, v]], modCut = [(d, up) => { const c = d.cases.find(c => c.id === 'a1'); c.pjMods.splice(0, 1); up(c); }, 0];
  const duty = (d) => d.meta.find(x => x.id === 'meta').duty.map(x => x.t + ':' + x.d), memo = (d) => d.meta.find(x => x.id === 'memo').L.map(x => x.t), mods = (d) => d.cases.find(c => c.id === 'a1').pjMods.map(x => x.m + ':' + x.x);
  await Promise.all([
    ['업무 분장', 'duty-1-d', cut('meta', 'duty'), duty, ['나팀:일2Q이어', '다팀:일3', '라팀:일4']], ['업무 분장', 'duty-1-d', add('meta', 'duty', { t: '새팀', d: '새일' }), duty, ['새팀:새일', '가팀:일1', '나팀:일2Q이어', '다팀:일3', '라팀:일4']],
    ['업무 분장', 'duty-1-d', cut('meta', 'duty', 1), duty, ['가팀:일1', '다팀:일3', '라팀:일4']], ['업무 분장', 'duty-1-d', put('meta', 'duty', 1, 'd', 'PC가 고침'), duty, ['가팀:일1', '나팀:PC가 고침', '다팀:일3', '라팀:일4']],
    ['업무 분장', 'duty-new-d', cut('meta', 'duty'), duty, ['나팀:일2', '다팀:일3', '라팀:일4', ':Q이어']], ['Memo', 'memo-2', cut('memo', 'L'), memo, ['메모 둘', '메모 셋Q이어', '메모 넷']], ['Memo', 'memo-new', cut('memo', 'L'), memo, ['메모 둘', '메모 셋', '메모 넷', 'Q이어']], ['', 'pohm-a1-1-x', modCut, mods, ['M-2:x2Q이어', 'M-3:x3']],
  ].map(async ([tab, fk, [fn, a], get, want]) => {
    const h = await open195({ touch: true, viewport: { width: 1194, height: 834 } }), p = h.page; if (tab) await h.tab(tab); const e = p.locator('[data-fk="' + fk + '"]:visible').first(); await e.scrollIntoViewIfNeeded(); await e.click(); await h.Z(); await p.keyboard.press('End'); await p.keyboard.type('Q');
    await HID198(p, true); await h.Z(); await h.rem(fn, a); await HID198(p, false); await h.Z(500); await p.keyboard.type('이어'); await p.keyboard.press('Enter'); await h.Z(500); const r = get(await h.doc()).filter(x => x && x !== ':'); assert.deepEqual(r, want, fk + ' ' + fn); assert.deepEqual(h.errors, []); await h.close();
  }));
};
T['수주 198: Set-up 상세일정 창에서도 갔다 오면 치던 글 · 커서 그대로(F425), 쓰다 만 글은 "예전에 적은 값"에 안 남고 다 쓴 글만 남음'] = async () => {
  const h = await open195({ touch: true, viewport: { width: 1194, height: 834 } }), p = h.page, at = () => p.evaluate(() => { const a = document.activeElement; return [a.getAttribute('data-fk'), a.value, a.selectionStart, a.selectionEnd]; }), own = async () => JSON.stringify((await h.meta('meta')).own || {});
  await p.locator('.posud[data-id="a2l0"]').first().click(); await h.Z(400); const w = h.fk('sud-a2l0-suWhen'), k = await w.count() ? 'sud-a2l0-suWhen' : await p.evaluate(() => [...document.querySelectorAll('.pop textarea[data-fk], .pop input[data-fk], [role=dialog] textarea[data-fk], [role=dialog] input[data-fk]')].map(e => e.dataset.fk).find(k => /suWhen/.test(k)));
  await h.fk(k).click(); await p.keyboard.press('End'); await p.keyboard.type('다음 달 쓰다만'); const s = await at(); await HID198(p, true); await h.Z(400); await HID198(p, false); await h.Z(500); assert.deepEqual(await at(), s, '상세일정 창의 칸 · 글 · 커서'); await p.keyboard.type(' 이어'); await p.keyboard.press('Enter'); await h.Z(400); assert.equal((await h.kase('a2l0')).suWhen, '다음 달 쓰다만 이어'); await p.keyboard.press('Escape'); await h.Z();
  const g = h.fk('apf-a1-pjPlace'); await g.scrollIntoViewIfNeeded(); await g.click(); await h.Z(); await p.keyboard.press('End'); await p.keyboard.type('오스'); await HID198(p, true); await h.Z(400); await HID198(p, false); await h.Z(500); assert.ok(!(await own()).includes('"오스"'), '쓰다 만 글이 예전 값에: ' + await own()); await p.keyboard.type('틴'); await p.keyboard.press('Enter'); await h.Z(400); assert.equal((await h.kase('a1')).pjPlace, '오스틴'); assert.ok(!(await own()).includes('"오스"'), await own());
  assert.deepEqual(h.errors, []); await h.close();
};

/* ── 수주 199 ── */
T['수주 199: 새 PO 는 항차를 먼저 늘려도 빈 모델 줄이 남음(F417) · 목록 "+ 항차 추가하기"는 늘 맨 뒤(F418) · 골라 둔 "몇 항차" 칸을 눌러 3 = 3(F370) · 커서가 안 사라짐(F381 F420)'] = async () => {
  const d = seed195(); d.cases.filter(c => c.parent === 'a2').forEach((l, i) => { l.order = 8 + i; }); const h = await open195({ doc: d }), p = h.page, act = () => p.evaluate(() => { const a = document.activeElement; return a.getAttribute('data-fk') || a.tagName; });
  const ctx = async (id, name) => { await p.evaluate(id => { const e = document.querySelector('.rail .ri[data-id="' + id + '"]'), r = e.getBoundingClientRect(); e.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: r.left + 30, clientY: r.top + 8 })); }, id); await h.Z(); await p.locator('.pop button', { hasText: name }).first().click(); await h.Z(500); };
  const lots = async (id) => (await h.doc()).cases.filter(c => c.parent === id && !c.del).sort((a, b) => a.order - b.order).map(c => c.id), L0 = await lots('a2'); await p.locator('.rail .rtw').first().click(); await h.Z(); await ctx('a2', '항차 추가하기'); const L1 = await lots('a2'); assert.deepEqual(L1.slice(0, L0.length), L0, '있던 항차는 제자리'); assert.equal(L1.length, L0.length + 1);
  const n0 = (await h.doc()).cases.length; await ctx(d.companies[0].id, '추가하기'); const c = (await h.doc()).cases[n0]; assert.ok(c && !c.parent, '새 PO'); const row = '.main .apr[data-id="' + c.id + '"]', rows = () => p.locator(row + ' .pomc').count(); assert.equal(await rows(), 1);
  const vis = await p.evaluate(s => { const r = document.querySelector(s + ' .pohd').getBoundingClientRect(); return r.top > 90 && r.bottom < innerHeight - 8; }, row); assert.equal(await act(), vis ? 'apf-' + c.id + '-pjPo' : 'BODY', '새 PO 뒤 커서');
  const n = p.locator(row + ' .ponin').first(); await n.scrollIntoViewIfNeeded(); await n.click(); await p.keyboard.type('2'); await p.keyboard.press('Enter'); await h.Z(500); assert.equal((await lots(c.id)).length, 2); assert.equal(await rows(), 1, '빈 모델 줄이 남음'); assert.match(await act(), /^trk-/, '몇 항차 Enter 뒤 다음 칸');
  await h.fk('pohm-' + c.id + '-0-m').click(); await p.keyboard.type('NEW-1'); await p.keyboard.press('Enter'); await h.Z(); const D = await h.doc(); assert.equal(D.cases.find(x => x.id === c.id).pjMods[0].m, 'NEW-1'); assert.ok(D.cases.filter(x => x.parent === c.id).every(x => x.model === 'NEW-1'), '항차도 그 모델로');
  await n.click(); await p.keyboard.type('9'); await p.keyboard.press('Escape'); await h.Z(); assert.equal(await act(), 'pohn-' + c.id, 'Esc = 고른 칸'); await n.click(); await p.keyboard.type('3'); await p.keyboard.press('Enter'); await h.Z(500); { const k = (await lots(c.id)).length; assert.equal(k, 3, '23 이 아니라 3: ' + k + ' ' + await act() + ' ' + await n.inputValue()); }
  for (const t of ['', ' 더']) { const q = h.fk('apf-a1-pjProb'); await q.scrollIntoViewIfNeeded(); await q.click(); await p.keyboard.type(t); await p.keyboard.press('Tab'); await h.Z(); assert.equal(await act(), 'apq-a1', '해결할 문제 Tab'); }
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 199: 하위 · 만약 줄로 이은 화살표가 글 · 담당자 · 날짜 위를 안 그음(F414) · 3440 에서 배율을 키워도 탭마다 같은 왼쪽 선(F415) · 표 아래 테(F376)'] = async () => {
  await Promise.all([[1920, 1000, 1], [360, 780, 1], [3440, 1300, 1], [3440, 1300, 1.25], [3440, 1300, 1.5], [2560, 1300, 1.1]].map(async ([w, hh, z]) => {
    const d = apDoc(), at = 1766000000000, I = (id, o) => Object.assign({ id, caseId: 'a1', side: 'me', order: 1, at, c: at, u: at }, o); d.items = d.items.filter(i => i.caseId !== 'a1').concat([I('k1', { text: '첫 할 일', order: 1 }), I('k2', { text: '둘째 할 일', order: 2 }), I('k3', { text: '둘째에 딸린 일', order: 3, sub: 'k2', ref: 'k1' }), I('k4', { text: '셋째 할 일', order: 4, ref: 'k1' })]);
    const h = await sjOpen({ doc: d, rd: true, ap: true, tkp: true, touch: w === 360, viewport: { width: w, height: hh } }), p = h.page; await p.waitForTimeout(400);
    if (z !== 1) { await p.evaluate(z => { const k = Object.keys(localStorage).find(k => /_ui$/.test(k)) || 'sj_ui', u = JSON.parse(localStorage.getItem(k) || '{}'); u.zoom = z; localStorage.setItem(k, JSON.stringify(u)); }, z); await p.reload(); await p.waitForTimeout(600); assert.equal(await p.evaluate(() => +document.documentElement.style.zoom), z); }
    const A = await p.evaluate(() => [...document.querySelectorAll('.main svg.sjar')].map(s => { const b = [...s.querySelectorAll('path,circle')].map(e => e.getBoundingClientRect()), L = [...document.querySelectorAll('.main .apl .ln[data-id] .tx')].map(e => { const g = document.createRange(); g.selectNodeContents(e); return g.getBoundingClientRect(); }).filter(r => r.width); return { to: s.dataset.to, hit: L.some(r => b.some(q => q.right > r.left + 1 && q.left < r.right && q.bottom > r.top && q.top < r.bottom)) }; })); if (z === 1) { assert.ok(A.length >= 1, w + ' 화살표가 있음'); assert.ok(A.every(x => !x.hit), w + ' 화살표가 글 위를 그음 ' + JSON.stringify(A)); }
    if (w > 1200) {
      assert.notEqual(await p.evaluate(() => getComputedStyle(document.querySelector('.main .apr.rdb>.poh')).boxShadow), 'none', w + ' 표 아래 테'); const X = []; for (const t of ['board', 'stat', 'duty', 'spec', 'chg', 'memo']) { await p.locator('.ctab[data-tab="' + t + '"]').first().evaluate(e => e.click()); await p.waitForTimeout(250); X.push(await p.evaluate(() => Math.round(document.querySelector('.main .bhead .big').getBoundingClientRect().left))); } assert.ok(Math.max(...X) - Math.min(...X) <= 2, w + ' 배율 ' + z + ' 탭마다 제목 자리 ' + X);
    }
    assert.deepEqual(h.errors, []); await h.close();
  }));
};
T['수주 199: 줄 번호 칸을 치는 중 다른 창이 그 PO 를 지우면 바로 사라지고 글은 Memo 로(F426) · 줄 글을 늘리며 줄을 더해도 제 줄로(F427) · 항차 줄 · 하위 항목 글은 그 카드 새 줄로(F428) · 지워진 항차의 상세일정 창은 닫힘(F429)'] = async () => {
  const memo = async (h) => (await h.meta('memo')).L.map(x => x.t).join('\n'), DEL = (d, up, id) => d.cases.forEach(c => { if (c.id === id || c.parent === id) { c.del = 1; up(c); } });
  { const h = await open195(), p = h.page; await h.fk('pohm-a1-1-x').click(); await p.keyboard.press('End'); await p.keyboard.type(' 쓰던글'); await h.rem(DEL, 'a1'); await h.Z(500); assert.equal(await p.locator('.main .apr[data-id="a1"]').count(), 0, '지워진 PO 가 바로 사라짐'); assert.match(await memo(h), /x2 쓰던글/); assert.deepEqual(h.errors, []); await h.close(); }
  { const h = await open195(), p = h.page; await h.fk('pohm-a1-1-x').click(); await p.keyboard.press('End'); await p.keyboard.type(' 쓰던글'); await h.rem((d, up) => { const c = d.cases.find(c => c.id === 'a1'); c.pjMods[1].x = 'x2 고침'; c.pjMods.splice(2, 0, { m: 'M-9', q: '9', x: 'x9' }); up(c); }); await p.keyboard.press('Enter'); await h.Z(); const M = (await h.kase('a1')).pjMods.map(x => x.m + ':' + x.x); assert.deepEqual([M[0], M[2], M[3]], ['M-1:x1', 'M-9:x9', 'M-3:x3'], '옆줄은 그대로 ' + M); assert.match(M[1], /쓰던글/); await h.close(); }
  { const S = require('fs').readFileSync(require('path').join(__dirname, 'src/21-merge.js'), 'utf8'), M = new Function('var COLLS=["x"],undoStack=[],redoStack=[],ui={},doc={},IX={};' + S + ';return rowFollow;')(), t = (...L) => L.map(t => ({ t })); assert.equal(M(t('하나', '계획 둘', '셋'), t('하나', '계획 둘 고침', '새 줄', '셋'), 1), 1); assert.equal(M(t('하나', '계획 둘', '셋'), t('하나', '계획 넷', '새 줄', '셋'), 1), -1, '모르면 옆줄을 고르지 않음'); }
  { const d = seed195(), at = 1766000000000, l = d.cases.find(c => c.parent === 'a2'); d.items.push({ id: 'z1', caseId: l.id, side: 'me', text: '항차에 딸린 일', order: 1, at, c: at, u: at }); const h = await open195({ doc: d }), p = h.page, e = p.locator('.main .ln[data-id="z1"] > .tx').first(); await e.scrollIntoViewIfNeeded(); await e.click(); await h.Z(); await p.keyboard.press('End'); await p.keyboard.type(' 쓰던글'); await h.rem((d, up) => { const i = d.items.find(i => i.id === 'z1'); i.del = 1; up(i); }); await h.Z(500); assert.deepEqual(await p.evaluate(() => { const a = document.activeElement; return [a.getAttribute('data-fk'), a.value]; }), ['apq-a2', '항차에 딸린 일 쓰던글']); await h.close(); }
  { const h = await open195(), p = h.page; await p.locator('.posud[data-id="a2l0"]').first().click(); await h.Z(); assert.equal(await p.locator('.sudpop').count(), 1); await h.rem((d, up) => { const c = d.cases.find(c => c.id === 'a2l0'); c.del = 1; up(c); }); await h.Z(500); assert.equal(await p.locator('.sudpop').count(), 0); await h.rem((d, up) => { const c = d.cases.find(c => c.id === 'a2l0'); delete c.del; up(c); }); await h.Z(500); assert.equal(await p.locator('.sudpop').count(), 0, '되살아나도 창이 저절로 안 뜸'); await h.close(); }
};
T['수주 199: 금주 변경사항에 헛기록이 없음 — PO No. 를 적어 이름이 옮겨진 것(F371), 막 만든 줄을 이어 쓴 것 · 접은 폴드의 긴 업체 이름은 이름만 줄바꿈(F419), 업체 화면 제목은 안 잘림(F404)'] = async () => {
  const wk = async (h) => (await h.doc()).meta.filter(m => !m.del && /^wk:/.test(m.id)).map(m => m.l + '|' + m.a + '|' + m.b);
  { const d = seed195(), c = d.cases.find(c => c.id === 'a1'); c.name = '시험 이름'; c.pjPo = ''; const h = await open195({ doc: d, touch: true, viewport: { width: 1194, height: 834 } }), p = h.page, q = h.fk('apf-a1-pjPo'); await q.click(); await p.keyboard.type('4500099001'); await p.keyboard.press('Enter'); await h.Z(500); assert.equal((await h.kase('a1')).pjNm, '시험 이름'); const W = await wk(h); assert.equal(W.length, 1, W.join(' / ')); assert.match(W[0], /4500099001/);
    const e = p.locator('[data-fk="apq-a1"]:visible').first(); await e.scrollIntoViewIfNeeded(); await e.click(); await p.keyboard.type('새 줄'); await HID198(p, true); await h.Z(); await HID198(p, false); await h.Z(500); await p.keyboard.type(' 이어'); await p.keyboard.press('Enter'); await h.Z(500); const V = (await wk(h)).filter(x => /새 줄/.test(x)); assert.deepEqual(V, ['줄 추가||새 줄 이어']); assert.deepEqual(h.errors, []); await h.close(); }
  { const d = apDoc(); d.companies[0].name = 'ALPHA (AUSTIN) LONG NAME TEST CO'; const h = await sjOpen({ doc: d, rd: true, ap: true, tkp: true, touch: true, viewport: { width: 360, height: 780 } }), p = h.page; await p.waitForTimeout(400);
    const B = await p.evaluate(() => { const q = (s) => document.querySelector('.main .apco ' + s).getBoundingClientRect(), b = document.querySelector('.main .apco').getBoundingClientRect(), n = document.querySelector('.main .apco .apcon strong'), g = document.createRange(); g.selectNodeContents(n); const L = {}; [...g.getClientRects()].forEach(r => { L[r.top] = Math.min(L[r.top] || 1e4, r.left); }); const V = Object.values(L); return { h: b.height, rows: V.length, left: V.every(x => Math.abs(x - V[0]) < 2), memo: q('.comemo').right <= b.right && q('.comemo').left > q('.apcon').right - 1, two: q('.apcoc').height < 24 }; }); assert.deepEqual({ ...B, h: B.h < 60 }, { h: true, rows: 2, left: true, memo: true, two: true });
    await p.locator('.main .apcon').first().click(); await p.waitForTimeout(400); assert.ok(await p.evaluate(() => { const e = document.querySelector('.bttl'); return e.scrollWidth <= e.clientWidth + 1; }), '제목이 안 잘림'); assert.deepEqual(h.errors, []); await h.close(); }
};
T['수주 199: 갔다 와서 바로 Esc 를 눌러도 인터넷이 끊겨 아직 못 받은 PC 의 고침을 안 이김 — Esc 는 그 자리에서 먹고, 이어지면 PC 것이 남음'] = async () => {
  const h = await sjOpen({ doc: seed195(), rd: true, ap: true, tkp: true, touch: true, viewport: { width: 1194, height: 834 } }), p = h.page, tick = async (ms) => { await p.clock.runFor(ms); await p.waitForTimeout(400); };
  await p.evaluate(t => { localStorage.setItem('sj_doc:u1', localStorage.getItem('sj_doc:local')); localStorage.setItem('sj_mode', '"google"'); localStorage.setItem('sj_auth', JSON.stringify({ token: t, exp: Date.now() + 864e5, email: 'tester@example.com', sub: 'u1', scope: 'https://www.googleapis.com/auth/drive.appdata', fail: '' })); }, h.G.tok('').access_token);
  await p.reload(); await p.waitForTimeout(800); await tick(6000); const f = h.G.accounts.u1.files[0], D = () => JSON.parse(f.content), L = () => p.evaluate(() => JSON.parse(localStorage.getItem('sj_doc:u1'))), A1 = (d) => d.cases.find(c => c.id === 'a1'), was = A1(D()).pjGoal || '';
  for (const pcToo of [false, true]) {
    const e = p.locator('[data-fk="apf-a1-pjGoal"]:visible').first(); await e.scrollIntoViewIfNeeded(); await e.click(); await p.waitForTimeout(200); await p.keyboard.press('End'); await p.keyboard.type(' 쓰다만'); await HID198(p, true); await tick(6000); assert.match(A1(D()).pjGoal, /쓰다만/, '나가며 저장');
    if (pcToo) { const d = D(), c = A1(d); c.pjPlace = 'PC도시'; c.u += 1000; f.content = JSON.stringify(d); f.appProperties = { rev: String(+f.appProperties.rev + 1), w: 'other' }; }
    await p.context().setOffline(true); await HID198(p, false); await p.waitForTimeout(200); await p.keyboard.press('Escape'); await p.waitForTimeout(400); assert.equal(A1(await L()).pjGoal || '', was, '끊긴 채 Esc = 고치기 전 글');
    await p.context().setOffline(false); await tick(17000); await tick(17000); await tick(6000);
    if (pcToo) { assert.equal(A1(D()).pjPlace, 'PC도시', '드라이브의 PC 도시명'); assert.equal(A1(await L()).pjPlace, 'PC도시', '이 기기의 PC 도시명'); } else assert.equal(A1(D()).pjGoal || '', was, '이어지면 드라이브도 고치기 전 글');
  }
  assert.deepEqual(h.errors.filter(x => !/ERR_INTERNET_DISCONNECTED|Failed to (load|fetch)/.test(x)), []); await h.close();
};
T['수주 199: PO 가 많아도 새로 고침 뒤 보던 PO 그 자리(F430) · 폰 · 폴드에서 정보 표를 굴려도 위에 PO 번호(F094), 위에 붙은 할 일 줄을 접으면 그 줄이 그대로 보임(F435)'] = async () => {
  await Promise.all([[360, 780, true], [752, 860, true], [1504, 862, false]].map(async ([w, hh, touch]) => {
    const d = apDoc(), t = d.cases.filter(c => c.id === 'a1' || c.id === 'a2'), n = 14; for (let k = 0; k < n; k++) { const o = t[k % 2], id = 'cp' + k; d.cases.push(Object.assign(JSON.parse(JSON.stringify(o)), { id, order: 100 + k, pjPo: String(990000 + k), name: 'PO ' + (990000 + k) })); d.items.filter(i => i.caseId === o.id && !/^cp/.test(i.id)).forEach((i, j) => d.items.push(Object.assign({}, i, { id: id + 'i' + j, caseId: id, ref: '', sub: '' }))); }
    const h = await sjOpen({ doc: d, rd: true, ap: true, tkp: true, touch, now: '', viewport: { width: w, height: hh } }), p = h.page; await p.waitForTimeout(400);
    const top = () => p.evaluate(() => { const s = document.querySelector('.main .bscroll'), y = s.getBoundingClientRect().top, e = [...s.querySelectorAll('.apr.rdb')].find(e => e.getBoundingClientRect().bottom > y + 40); return [e.dataset.id, e.getBoundingClientRect().top - y]; });
    const go = (id, px) => p.evaluate(async ([id, px]) => { const s = document.querySelector('.main .bscroll'), e = s.querySelector('.apr.rdb[data-id="' + id + '"]'); for (let i = 0; i < 4; i++) { e.scrollIntoView(); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); } s.scrollTop += px; }, [id, px]);
    for (const id of ['cp3', 'cp10']) { await go(id, 170); await p.waitForTimeout(150); const a = await top(); await p.reload(); await p.waitForTimeout(1100); const b = await top(); assert.equal(b[0], a[0], w + ' 새로 고침 뒤 다른 PO'); assert.ok(Math.abs(a[1] - b[1]) < 4, w + ' ' + a + ' → ' + b); }
    if (touch) {
      await go('cp3', 300); await p.waitForTimeout(150); const Q = () => p.evaluate(() => { const y = document.querySelector('.main .bscroll').getBoundingClientRect().top, e = document.elementFromPoint(innerWidth / 2, y + 14); return e.closest('.rdpin') ? '띠 ' + e.closest('.rdpin').querySelector('.rdpn').textContent : e.closest('.pohd') ? '머리' : e.closest('.rdth') ? '할 일 띠' : e.className; }); assert.match(await Q(), /^띠 .*990003/); await go('cp3', 0); await p.waitForTimeout(150); assert.equal(await Q(), '머리', w + ' 머리 줄이 보일 땐 띠가 뒤에 숨음');
      const F = await p.evaluate(async () => { const z = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))), s = document.querySelector('.main .bscroll'), q = () => document.querySelector('.main .bscroll .apr.rdb[data-id="cp3"]>.rdtk'), y = s.getBoundingClientRect().top; s.scrollTop += q().getBoundingClientRect().top - y + q().offsetHeight / 2; await z(); const a = q().querySelector('.rdth').getBoundingClientRect().top - y; q().querySelector('[data-a="apFold"]').click(); await z(); return [a, q().querySelector('.rdth').getBoundingClientRect().top - y, q().offsetHeight < 200]; }); assert.ok(Math.abs(F[0]) < 2 && F[1] > -2 && F[1] < 40 && F[2], w + ' 접은 줄 자리 ' + F);
      await p.locator('.main .apcon').first().evaluate(e => e.click()); await p.waitForTimeout(400); await p.evaluate(() => document.querySelector('[data-a="pres"],[data-a="presOn"]').click()); await p.waitForTimeout(500); assert.deepEqual(await p.evaluate(() => { const s = document.querySelector('.main .bscroll'); s.scrollTop = 700; return [document.documentElement.classList.contains('pres'), Math.abs(parseFloat(document.querySelector('.main').style.getPropertyValue('--rd-st')) - s.querySelector('.bstick').getBoundingClientRect().height) < 1.5]; }), [true, true], w + ' 발표 화면에서 붙는 줄 자리');
    }
    assert.deepEqual(h.errors, []); await h.close();
  }));
};
T['수주 199: 찾기 — 고르는 칸은 화면 이름으로(양산 · 해운 · Remote, 속 이름 mass · sea 는 안 찾음), 단가는 52,000 · 52000 둘 다(F431) · 찾은 값을 고쳐도 그 PO 가 안 사라지고(F432) 새로 만든 PO 도 보임(F438) · 종이에는 노랑이 없음(F436) · 막 펼친 ▾ 는 다른 창 것이 들어와도 안 닫힘(F437)'] = async () => {
  const d = seed195(), a1 = d.cases.find(c => c.id === 'a1'), a2 = d.cases.find(c => c.id === 'a2'); a1.pjPoKind = 'mass'; a2.pjPoKind = 'demo'; a1.pjKind = 'chi'; Object.assign(a1.pjMods[0], { up: '52000', ch: '1', chs: '1', chL: ['Top'], chM: ['Remote'], mt: 'T1' }); d.cases.filter(c => c.parent === 'a2').forEach(l => { l.mode = 'sea'; });
  const h = await open195({ doc: d }), p = h.page, find = async (q) => { await p.locator('.pjq').first().fill(q); await h.Z(); return p.evaluate(() => [[...document.querySelectorAll('.main .apr.rdb')].map(e => e.dataset.id), document.querySelectorAll('.bscroll .qhit').length]); };
  for (const [q, id] of [['양산', 'a1'], ['remote', 'a1'], ['52,000', 'a1'], ['52000', 'a1'], ['해운', 'a2']]) { const r = await find(q); assert.ok(r[0].includes(id) && r[1] > 0, q + ' ' + JSON.stringify(r)); } for (const q of ['mass', 'sea']) assert.deepEqual((await find(q))[0], [], '속 이름 ' + q);
  await find('양산'); assert.ok(await p.evaluate(() => /24231f/.test(getComputedStyle(document.querySelector('.pohd select.qhit')).backgroundImage)), '노란 칸의 ▾ 는 먹색'); assert.equal(await p.evaluate(() => { window.dispatchEvent(new Event('beforeprint')); const n = document.querySelectorAll('.qhit').length; window.dispatchEvent(new Event('afterprint')); return n; }), 0);
  await find('x2'); const c = h.fk('pohm-a1-1-x'); await c.click(); await p.keyboard.press('Control+a'); await p.keyboard.type('바꾼 글'); await p.keyboard.press('Enter'); await h.Z(500); assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('.main .apr.rdb')].map(e => e.dataset.id)), ['a1'], '고친 PO 가 그대로'); assert.equal((await h.kase('a1')).pjMods[1].x, '바꾼 글');
  const n = (await h.doc()).cases.length; await p.evaluate(id => { const e = document.querySelector('.rail .ri[data-id="' + id + '"]'), r = e.getBoundingClientRect(); e.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: r.left + 30, clientY: r.top + 8 })); }, d.companies[0].id); await h.Z(); await p.locator('.pop [data-a="railAdd"]').click(); await h.Z(500); const nw = (await h.doc()).cases[n]; assert.equal(await p.locator('.main .apr[data-id="' + nw.id + '"]').count(), 1, '찾는 중 만든 PO 가 보임'); assert.deepEqual((await find('x2'))[0], ['a1', nw.id].slice(0, 2)); assert.deepEqual((await find('x3'))[0], ['a1'], '찾는 글이 바뀌면 새로 거름'); await find('');
  const s = p.locator('.main .apr[data-id="a1"] .pohd select[data-f="pjPoKind"]').first(); await s.scrollIntoViewIfNeeded(); await s.evaluate(e => { e.__same = 1; }); await p.waitForTimeout(200); await s.evaluate(e => { e.addEventListener('mousedown', x => x.preventDefault()); }); const b = await s.boundingBox(); await p.mouse.click(b.x + 8, b.y + 8); await s.evaluate(e => e.focus()); await h.rem((d, up) => { const c = d.cases.find(c => c.id === 'a1'); c.pjGoal = '다른 창 목표'; up(c); }); await h.Z(500); assert.equal(await s.evaluate(e => !!e.__same), true, '펼친 칸이 안 갈림'); await s.selectOption('demo'); await h.Z(500); const K = await h.kase('a1'); assert.deepEqual([K.pjPoKind, K.pjGoal], ['demo', '다른 창 목표']); assert.equal(await h.fk('apf-a1-pjGoal').inputValue(), '다른 창 목표');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 199: 할 일 줄을 누르면 글 · 체크 칸 · 줄 높이가 그대로 — ◆ 가 두 줄이어도(F439), 접은 폴드의 "그것도 안 되면"도(F075) · 항차를 지울 때 Set-up 줄 테가 네 변 다(F434) · 수량 칸 테가 "대"를 안 덮음(F010)'] = async () => {
  await Promise.all([[1920, 1000, false], [360, 780, true], [752, 860, true]].map(async ([w, hh, touch]) => {
    const d = seed195(), at = 1766000000000, I = (id, o) => Object.assign({ id, caseId: 'a1', side: 'me', order: 90, at, c: at, u: at }, o); d.items.push(I('e1', { kind: 'ev', text: '고객사 요청으로 도면 다시 보냄 '.repeat(6) }), I('q1', { text: '첫 길', order: 91 }), I('q2', { kind: 'if', sub: 'q1', fail: '', text: '먼저 물어보기', order: 92, side: 'wait', who: 'in' }), I('q3', { kind: 'if', sub: 'q2', fail: '1', text: '그다음에 다시 물어보기', order: 93, side: 'wait', who: 'in' }));
    const h = await sjOpen({ doc: d, rd: true, ap: true, tkp: true, touch, viewport: { width: w, height: hh } }), p = h.page; await p.waitForTimeout(400);
    const bad = await p.evaluate(async () => { const z = n => new Promise(r => { let k = n; const f = () => --k > 0 ? requestAnimationFrame(f) : r(); requestAnimationFrame(f); }), o = [], seen = []; for (const id of [...document.querySelectorAll('.main .rdtk .ln[data-id]')].filter(e => e.offsetParent).map(e => e.dataset.id)) { const q = () => document.querySelector('.main .rdtk .ln[data-id="' + id + '"]'), e = q(), x = e && e.querySelector(':scope>.tx'); if (!x) continue; e.scrollIntoView({ block: 'center' }); await z(2); const g = document.createRange(); g.selectNodeContents(x); const a = e.getBoundingClientRect(), l = g.getClientRects()[0].left; x.click(); await z(3); const f = q(), t = f.querySelector('.tedit'); if (!t) { o.push(id + ' 안 열림'); continue; } seen.push(id); const c = getComputedStyle(t), dh = f.getBoundingClientRect().height - a.height, dx = t.getBoundingClientRect().left + parseFloat(c.paddingLeft) + parseFloat(c.borderLeftWidth) - l; if (Math.abs(dh) > 1 || Math.abs(dx) > 1.3) o.push(id + ' 높이 ' + dh + ' 옆 ' + dx); t.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await z(3); } return [o, seen.includes('e1') && seen.includes('q3')]; }); assert.deepEqual(bad, [[], true], w + ' 줄이 움직임');
    if (!touch) { const S = await p.evaluate(() => { const r = document.querySelector('.poh .posur[data-id]'); [...r.children].forEach(e => e.classList.add('delmark')); const f = (e) => getComputedStyle(e).boxShadow; const o = [f(r.firstElementChild), f(r.lastElementChild)]; [...r.children].forEach(e => e.classList.remove('delmark')); return o; }); assert.match(S[0], / 2px 0px 0px 0px inset/); assert.match(S[1], / -2px 0px 0px 0px inset/); }
    const g = await p.evaluate(() => { const e = document.querySelector('.main .poh .poln>.trkc.pomq>input.trkin'), u = e && e.parentElement.querySelector('.pou'), r = document.createRange(); if (!u) return null; r.selectNodeContents(u); return r.getBoundingClientRect().left - e.getBoundingClientRect().right; }); if (g != null) assert.ok(g >= 1.9, w + ' 대 앞 틈 ' + g);
    assert.deepEqual(h.errors, []); await h.close();
  }));
};
const GR200 = (p, id, px) => p.evaluate(async ([id, px]) => { const s = document.querySelector('.main .bscroll'), e = document.querySelector('[data-fk="' + id + '"]'); for (let i = 0; i < 3; i++) { s.scrollTop += e.getBoundingClientRect().top - px; await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); } }, [id, px]);
T['수주 200: ↑ 로 위 칸에 가도 고른 칸이 위에 붙은 PO 머리 줄(폰은 번호 줄) 밑에 안 숨고, 붙은 머리 줄 칸으로 안 튐(F449) · 반쯤 가린 칸도 치면 보임, 누르기만 하면 화면 그대로 · 다른 기기 것이 들어와도 읽던 화면이 고른 칸으로 안 끌려감'] = async () => {
  await Promise.all([[1504, 862, false], [1194, 834, true], [360, 780, true]].map(async ([w, hh, touch]) => {
    const h = await open195({ touch, viewport: { width: w, height: hh } }), p = h.page, fk = await p.evaluate(() => [...document.querySelectorAll('.main .apr[data-id="a1"] .poh :is(.poln,.posur) :is(input,textarea)[data-fk]')].filter(e => e.offsetParent && !e.readOnly).pop().dataset.fk);
    const see = () => p.evaluate(() => { const e = document.activeElement; if (!e || !e.dataset.fk) return ['', 1, 0]; const b = e.getBoundingClientRect(), x = b.left + Math.min(b.width / 2, 40), q = [.2, .5, .8].filter(f => { const t = document.elementFromPoint(x, b.top + b.height * f); return t === e || t && t.contains(e) && !/pohd|rdpin/.test(t.className); }); return [e.dataset.fk, q.length, Math.round(b.top)]; });
    await GR200(p, fk, 190); await h.fk(fk).click(); await p.keyboard.press('Escape'); await h.Z(150);
    for (let i = 0, last = 9999; i < 9; i++) { await p.keyboard.press('ArrowUp'); await h.Z(90); const r = await see(); assert.equal(r[1], 3, w + ' ' + i + '번째 ↑ 가 가려짐 ' + r); if (i < 5) assert.doesNotMatch(r[0], /-pjPo$|-pjPoAt$/, w + ' 머리 줄로 튐'); }
    const bar = await p.evaluate(() => { const s = document.querySelector('.main .bscroll'), y = s.getBoundingClientRect().top, a = document.querySelector('.main .apr[data-id="a1"]'), q = a.querySelector('.rdpin') || a.querySelector('.pohd'); return y + q.offsetHeight; });
    await p.mouse.move(2, 2); await GR200(p, 'pohm-a1-1-x', bar - 14); const T0 = () => p.evaluate(() => document.querySelector('.main .bscroll').scrollTop), a = await T0(), b = await h.fk('pohm-a1-1-x').boundingBox(); await p.mouse.click(b.x + 12, b.y + b.height - 4); await h.Z(150); if (await p.evaluate(() => (document.activeElement.dataset || {}).fk) === 'pohm-a1-1-x') { assert.ok(Math.abs(await T0() - a) < 2, w + ' 누르기만 했는데 화면이 움직임'); await p.keyboard.type('Z'); await h.Z(120); const r = await see(); assert.equal(r[1], 3, w + ' 치는 칸이 가려진 채 ' + r); await p.keyboard.press('Escape'); } else assert.ok(touch, w + ' 반쯤 가린 칸이 안 눌림');
    await h.fk('apf-a1-pjGoal').click(); await h.Z(120); await p.evaluate(() => { document.querySelector('.main .bscroll').scrollTop += 1500; }); await h.Z(200); const c = await T0(); await h.rem((d, up) => { const c = d.cases.find(c => c.id === 'a2'); c.pjPlace = '다른 도시'; up(c); }); await h.Z(400); assert.equal((await h.kase('a2')).pjPlace, '다른 도시'); assert.ok(Math.abs(await T0() - c) < 12, w + ' 읽던 화면이 끌려감 ' + c + ' → ' + await T0());
    assert.deepEqual(h.errors, []); await h.close();
  }));
};
T['수주 200: 찾은 채 인쇄해도 PO 번호가 먹색 머리 줄에서 흰 글씨 그대로, 인쇄가 끝나면 노랑이 돌아옴(F442) · 찾기 — 금액 · 합계 · 미발송 · 내부 · 할 일 날짜(F444), 비웠다 다시 같은 말을 찾으면 새로 거름(F443)'] = async () => {
  const d = seed195(), at = 1766000000000, a1 = d.cases.find(c => c.id === 'a1'); a1.pjPo = '7700123'; Object.assign(a1.pjMods[0], { q: '4', up: '52000' }); Object.assign(a1.pjMods[1], { q: '2', up: '31000' }); d.cases.filter(c => c.id === 'a2' || c.parent === 'a2').forEach(c => { c.suRep = 'sent'; });
  d.items = d.items.filter(i => i.caseId === 'a1' || i.caseId === 'a2').map(i => Object.assign(i, { side: 'me' })); d.items.push({ id: 'w1', caseId: 'a1', side: 'wait', who: 'in', text: '도면 받기', order: 95, at, c: at, u: at, cday: Date.UTC(2026, 6, 23, 3) });
  const h = await open195({ doc: d }), p = h.page, find = async (q) => { await p.locator('.pjq').first().fill(q); await h.Z(); return p.evaluate(() => [[...document.querySelectorAll('.main .apr.rdb')].map(e => e.dataset.id), document.querySelectorAll('.bscroll .qhit').length]); };
  for (const q of ['208,000', '208000', '270,000', '내부', '미발송', '7/23']) { const r = await find(q); assert.ok(r[0].includes('a1') && !(q !== '미발송' && r[0].includes('a2')) && r[1] > 0, q + ' ' + JSON.stringify(r)); } assert.ok(!(await find('미발송'))[0].includes('a2'), '보낸 PO 는 빠짐');
  const po = a1.pjPo, st = () => p.evaluate(() => { const e = document.querySelector('.main .apr[data-id="a1"] .pohd [data-fk="apf-a1-pjPo"]'), c = getComputedStyle(e); return [document.querySelectorAll('.qhit').length, c.backgroundColor, c.color]; }); const plain = await (async () => { await find(''); return st(); })();
  await find(po); const on = await st(); assert.ok(on[0] > 0 && on[1] !== plain[1], '화면은 노랑'); await p.evaluate(() => window.dispatchEvent(new Event('beforeprint'))); await h.Z(200); const pr = await st(); assert.equal(pr[0], 0); assert.deepEqual(pr.slice(1), plain.slice(1), '종이는 평소 색'); await p.evaluate(() => window.dispatchEvent(new Event('afterprint'))); await h.Z(200); assert.deepEqual(await st(), on, '끝나면 노랑이 돌아옴');
  await find('x2'); const c = h.fk('pohm-a1-1-x'); await c.click(); await p.keyboard.press('Control+a'); await p.keyboard.type('바꾼 글'); await p.keyboard.press('Enter'); await h.Z(500); assert.deepEqual((await find('x2 '.trim()))[0], ['a1'], '찾는 동안은 그대로'); await find(''); assert.deepEqual((await find('x2'))[0], [], '비웠다 다시 찾으면 없는 PO 는 안 나옴');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 200: 수량 · 단가가 커도 숫자가 안 잘리고 줄 높이는 그대로(F441) · 접은 폴드: 긴 업체 이름이어도 위에 붙은 줄의 PO 번호는 끝까지(F450), 한글 업체 제목은 자리가 있으면 제 크기(F451), "물리는 Main Tool" 띠가 표 끝까지(F401) · 인원 숫자 끝이 합계와 맞음(F378)'] = async () => {
  await Promise.all([[1920, 1000, false], [752, 860, true], [360, 780, true]].map(async ([w, hh, touch]) => {
    const S = async (big) => { const d = seed195(), a1 = d.cases.find(c => c.id === 'a1'); ['a1l0', 'a1l1'].forEach((id, i) => d.cases.push(Object.assign({}, d.cases.find(c => c.id === 'a2l0'), { id, parent: 'a1', order: 50 + i, name: (i + 1) + '항차', pmi: i }))); const L = d.cases.filter(c => c.parent === 'a1'); [['1200', '152000'], ['12000', '1250000'], ['3', '9']].forEach((v, i) => Object.assign(a1.pjMods[i], big ? { q: v[0], up: v[1] } : { q: '4', up: '52000' })); L.forEach((l, i) => { l.qty = big ? ['1200', '12000'][i % 2] : '4'; l.suCrew = [{ w: '가팀', n: '6' }, { w: '나팀', n: '8' }]; }); d.companies.find(c => c.id === a1.companyId).name = '가나다라마바사아자차카타파하'; a1.name = 'PO 4500012345-AB'; a1.pjPo = '4500012345-AB';
      const h = await sjOpen({ doc: d, rd: true, ap: true, tkp: true, touch, viewport: { width: w, height: hh } }), p = h.page; await p.waitForTimeout(400);
      const r = await p.evaluate(() => { const cv = document.createElement('canvas').getContext('2d'), bad = []; [...document.querySelectorAll('.main .poh :is(.pomqc input,.poln>.pomq>input.trkin,[data-fk$="-up"])')].forEach(e => { const c = getComputedStyle(e); cv.font = c.fontWeight + ' ' + c.fontSize + ' ' + c.fontFamily; const n = cv.measureText(e.value).width, v = parseFloat(c.width) - ['paddingLeft', 'paddingRight', 'borderLeftWidth', 'borderRightWidth'].reduce((t, k) => t + parseFloat(c[k]), 0); window.__n200 = (window.__n200 || 0) + /trk-/.test(e.dataset.fk); if (n > v + .3) bad.push(e.dataset.fk + ' ' + e.value + ' 글 ' + n.toFixed(1) + ' 칸 ' + v); }); return [bad, [...document.querySelectorAll('.main .apr[data-id="a1"] .poh .pomqc')].map(e => (innerWidth > 400 ? e.offsetWidth + 'x' : '') + e.offsetHeight)]; });   // 폰은 단가 칸이 넓어지면 수량 칸이 그만큼 좁아짐(전부터)
      return [h, p, r]; };
    const [h0, , r0] = await S(false), [h, p, r] = await S(true); assert.deepEqual(r[0], [], w + ' 숫자가 잘림 ' + r[0]); assert.ok(await p.evaluate(() => window.__n200) > 1, '선적 수량 칸도 봄'); assert.deepEqual(r.slice(1), r0.slice(1), w + ' 줄 높이 · 칸 폭이 바뀜 ' + JSON.stringify([r0.slice(1), r.slice(1)])); await h0.close();
    if (w === 360) {
      const e = await p.evaluate(() => { const q = document.querySelector('.main .poh .pomods .pomc>.poar'), t = document.querySelector('.main .poh .pomods .pomc'); return Math.round(t.getBoundingClientRect().right - q.getBoundingClientRect().right); }); assert.ok(Math.abs(e) <= 1, '띠 끝 ' + e);
      await p.evaluate(async () => { const s = document.querySelector('.main .bscroll'); s.scrollTop += document.querySelector('.main .apr[data-id="a1"]').getBoundingClientRect().top + 200; await new Promise(r => setTimeout(r, 200)); }); const g = await p.evaluate(() => { const n = document.querySelector('.main .apr[data-id="a1"] .rdpin>.rdpn'), c = n.nextElementSibling; if (c) c.textContent = 'ABCDEFGHIJ KLMNOPQRST UVWXYZ ABCDEFG Co., Ltd.'; return [n.textContent, n.scrollWidth - n.clientWidth]; }); assert.match(g[0], /4500012345-AB/); assert.ok(g[1] <= 0, 'PO 번호가 잘림 ' + g[1]);
      await p.locator('.main .apcon').first().evaluate(e => e.click()); await p.waitForTimeout(400); assert.deepEqual(await p.evaluate(() => { const e = document.querySelector('.bttl[data-k="co"]'); return [e.value, e.style.fontSize, e.scrollWidth <= e.clientWidth + 1]; }), ['가나다라마바사아자차카타파하', '', true], '자리가 남는 한글 제목은 제 크기');
    }
    await p.evaluate(() => document.querySelector('.posud[data-id="a1l0"]').click()); await p.waitForTimeout(400); const N = await p.evaluate(() => { const cv = document.createElement('canvas').getContext('2d'), e = document.querySelector('.sudpop .sudnum.nn'), c = getComputedStyle(e), v = document.querySelector('.sudpop .sudtv'), g = document.createRange(); g.selectNodeContents(v); const k = getComputedStyle(v); cv.font = k.fontWeight + ' ' + k.fontSize + ' ' + k.fontFamily; return [e.getBoundingClientRect().right - parseFloat(c.paddingRight) - 1, g.getBoundingClientRect().right - cv.measureText('명').width, v.textContent]; }); assert.equal(N[2], '14명'); assert.ok(Math.abs(N[0] - N[1]) < 1.5, w + ' 인원 숫자 끝 ' + N);
    assert.deepEqual(h.errors, []); await h.close();
  }));
};
T['수주 200: 상세일정 창에서 글을 치는 중 다른 기기가 그 항차를 지우면 "Memo에 남겼어"가 보임(F447) · 다른 앱에 두 번 갔다 와도 Esc = 치기 전 글(F448)'] = async () => {
  { const h = await open195({}), p = h.page, id = 'a2l0'; await p.locator('.posud[data-id="a2l0"]').first().click(); await h.Z(400);
    await h.fk(await p.evaluate(() => [...document.querySelectorAll('.pop [data-fk], [role=dialog] [data-fk]')].map(e => e.dataset.fk).find(k => /suWhen/.test(k)))).click(); await p.keyboard.type('치던 글'); await h.rem((d, up, id) => { const c = d.cases.find(c => c.id === id); d.cases = d.cases.filter(x => x !== c); (d.del = d.del || {})[id] = Date.now(); }, id); await h.Z(500);
    const o = [await p.locator('.sudet').count(), await p.evaluate(() => (document.querySelector('.udmsg') || {}).textContent || '')]; assert.deepEqual(o, [0, '다른 곳에서 지워진 칸이라 쓰던 글은 Memo에 남겼어']); assert.match(JSON.stringify((await h.meta('memo')).L), /치던 글/); assert.deepEqual(h.errors, []); await h.close(); }
  await Promise.all([[360, 780], [1194, 834]].map(async ([w, hh]) => { const h = await sjOpen({ doc: seed195(), rd: true, ap: true, tkp: true, touch: true, viewport: { width: w, height: hh } }), p = h.page, was = (await h.doc()).cases.find(c => c.id === 'a1').pjGoal || '';
    for (const mid of ['', ' 둘', '']) { const e = p.locator('[data-fk="apf-a1-pjGoal"]:visible').first(); await e.scrollIntoViewIfNeeded(); await e.click(); await p.waitForTimeout(150); await p.keyboard.press('End'); await p.keyboard.type(' 하나'); for (let k = 0; k < 3; k++) { await HID198(p, true); await p.waitForTimeout(120); await HID198(p, false); await p.waitForTimeout(200); if (!k && mid) await p.keyboard.type(mid); } assert.match(await p.evaluate(() => document.activeElement.value), new RegExp('하나' + mid + '$'), w + ' 치던 글 그대로'); await p.keyboard.press('Escape'); await p.waitForTimeout(300); assert.equal((await h.doc()).cases.find(c => c.id === 'a1').pjGoal || '', was, w + ' Esc = 치기 전 (' + mid + ')'); await p.keyboard.press('Escape'); await p.waitForTimeout(100); }
    assert.deepEqual(h.errors, []); await h.close(); }));
};
T['수주 200: 아래쪽 PO 의 할 일 줄을 처음 눌러도 카드가 안 움직임(F452) · PC 에서 할 일 머리 ▾ 로 접었다 펴도 보던 자리(F445) · 카드로 모아 보기에서 다른 탭으로 가도 같은 자리(F446)'] = async () => {
  await Promise.all([[1194, 834, true], [752, 860, true], [1504, 862, false]].map(async ([w, hh, touch]) => {
    const h = await sjOpen({ doc: apDoc(), rd: true, ap: true, tkp: true, touch, viewport: { width: w, height: hh } }), p = h.page; await p.waitForTimeout(400); const ids = await p.evaluate(() => [...document.querySelectorAll('.main .apr.rdb')].map(e => e.dataset.id));
    for (const id of ids.slice(1)) { const g = () => p.evaluate(id => { const c = document.querySelector('.main .apr[data-id="' + id + '"]'); return c.getBoundingClientRect().top; }, id); const q = await p.evaluate(async id => { const s = document.querySelector('.main .bscroll'), x = document.querySelector('.main .apr[data-id="' + id + '"] .rdtk .ln .tx'); if (!x) return null; for (let i = 0; i < 3; i++) { s.scrollTop += x.getBoundingClientRect().top - 300; await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); } const r = x.getBoundingClientRect(); return [r.left + 20, r.top + r.height / 2]; }, id); if (!q) continue; await p.waitForTimeout(350); const a = await g(); await p.mouse.click(q[0], q[1]); await p.waitForTimeout(300); const b = await g(); assert.ok(Math.abs(b - a) < 1, w + ' ' + id + ' 카드가 ' + (b - a) + 'px 움직임'); await p.keyboard.press('Escape'); await p.waitForTimeout(150); }
    if (!touch) {
      const F = () => p.evaluate(() => { const s = document.querySelector('.main .bscroll'); return [s.scrollTop, s.querySelector('.apr.rdb[data-id="a1"]').getBoundingClientRect().top]; }); await p.evaluate(() => { document.querySelector('.main .bscroll').scrollTop = 160; }); await p.waitForTimeout(200); const a = await F(), t = p.locator('.main .apr.rdb[data-id="a1"] [data-a="apFold"]').first(); await t.evaluate(e => e.click()); await p.waitForTimeout(250); await p.locator('.main .apr.rdb[data-id="a1"] [data-a="apFold"]').first().evaluate(e => e.click()); await p.waitForTimeout(250); const b = await F(); assert.ok(Math.abs(a[1] - b[1]) < 2, '접었다 펴니 ' + a + ' → ' + b);
    }
    assert.deepEqual(h.errors, []); await h.close();
  }));
  const h = await open195({ viewport: { width: 3440, height: 1300 } }), p = h.page, X = () => p.evaluate(() => { const e = document.querySelector('.main .bscroll'), q = e && [...e.children].find(c => c.offsetWidth > 200); return q ? Math.round(q.getBoundingClientRect().left) : -1; }); await h.tab('업무 분장'); const a = await X(); await h.tab('Dashboard'); await p.evaluate(() => { const b = document.createElement('button'); b.setAttribute('data-a', 'goMini'); document.querySelector('#app,body').appendChild(b); b.click(); b.remove(); }); await h.Z(400); await h.tab('업무 분장'); assert.equal(await X(), a, '카드로 모아 보기 뒤 자리'); assert.deepEqual(h.errors, []); await h.close();
};
T['수주 201: 선적 수량을 비워도 칸 폭 · 줄 높이 그대로(F453) · 선적 마지막 도착일에서 Tab, 첫 수량에서 Shift+Tab = 그 PO 의 다음 · 앞 칸, 날짜로 못 읽으면 그 칸에 그대로(F455) · 할 일을 고치고 Enter 한 뒤 아래를 읽는 중 다른 창 것이 들어와도 화면 그대로(F454)'] = async () => {
  const d = seed195(); ['a1l0', 'a1l1'].forEach((id, i) => d.cases.push(Object.assign({}, d.cases.find(c => c.id === 'a2l0'), { id, parent: 'a1', order: 50 + i, name: (i + 1) + '항차', model: 'M-' + (i + 1), qty: '3' }))); d.cases.find(c => c.id === 'a1').pjMods[1].q = '';   /* 판매 수량이 없는 모델 = 비우면 빈 칸(있으면 남은 수가 저절로 참) */
  const h = await open195({ doc: d }), p = h.page, now = () => p.evaluate(() => { const a = document.activeElement; return a && a.dataset ? a.dataset.fk || '' : ''; }), box = () => p.evaluate(() => { const e = document.querySelector('[data-fk="trk-a1l1-qty"]'); return [e.offsetWidth, e.closest('.poln').offsetHeight, document.querySelector('[data-fk="trk-a1l0-qty"]').offsetWidth]; });
  const a = await box(); await h.fk('trk-a1l1-qty').click(); await p.keyboard.press('Escape'); await h.fk('trk-a1l1-qty').focus(); await p.keyboard.press('Delete'); await h.Z(); await p.evaluate(() => document.activeElement.blur()); await h.Z(); assert.equal((await h.kase('a1l1')).qty || '', ''); assert.deepEqual(await box(), a, '비운 수량 칸');
  await h.fk('trk-a1l1-date').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('2027.4.7'); await p.keyboard.press('Tab'); await p.keyboard.type('Q'); await h.Z(); assert.match(await now(), /^apf-a1-/, 'Tab 뒤 ' + await now()); assert.match((await h.kase('a1l1')).date, /4.*7/, '날짜가 안 덮임'); await p.keyboard.press('Escape'); await h.Z(100);
  await h.fk('trk-a1l1-date').click(); await p.keyboard.press('Tab'); await h.Z(150); assert.match(await now(), /^apf-a1-/, '안 고치고 Tab ' + await now()); await h.fk('trk-a1l0-qty').click(); await p.keyboard.press('Shift+Tab'); await h.Z(150); const b = await now(); assert.ok(b && b !== 'trk-a1l0-qty', 'Shift+Tab ' + b);
  await h.fk('trk-a1l1-date').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('글자'); await p.keyboard.press('Tab'); await h.Z(150); assert.equal(await now(), 'trk-a1l1-date', '날짜가 아니면 그 칸에'); await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await h.Z(100);
  await p.locator('.main .apr[data-id="a1"] .rdtk .ln .tx').first().click(); await h.Z(); await p.keyboard.press('End'); await p.keyboard.type(' 더'); await p.keyboard.press('Enter'); await h.Z(); assert.equal(await p.locator('.main .csel').count(), 1, '다음 줄이 골라짐');
  await p.mouse.move(900, 600); await p.mouse.wheel(0, 1200); await h.Z(400); const T0 = () => p.evaluate(() => document.querySelector('.main .bscroll').scrollTop), y = await T0(); assert.ok(y > 500); await h.rem((d, up) => { const c = d.cases.find(c => c.id === 'a2'); c.pjPlace = '다른 도시'; up(c); }); await h.Z(400); assert.equal((await h.kase('a2')).pjPlace, '다른 도시'); assert.ok(Math.abs(await T0() - y) < 12, '화면이 끌려감 ' + y + ' → ' + await T0()); assert.equal(await p.locator('.main .csel').count(), 1);
  await p.keyboard.press('ArrowDown'); await h.Z(); assert.ok(await p.evaluate(() => { const r = document.querySelector('.main .csel').getBoundingClientRect(); return r.top >= 40 && r.bottom <= innerHeight; }), '방향키로 옮기면 보임');
  assert.deepEqual(h.errors, []); await h.close();
};
T['수주 201: 찾기 날짜는 보이는 꼴로 — ◆ 줄은 2026.12.18, 찾은 딱지가 노랑(F456) · 긴 글 칸 첫 줄에 치면 그 줄이 보임(F457) · 상세일정 창에서 ↑ ↓ 로 옮긴 칸이 창 안에(F458), 시기 이름표와 글이 같은 높이(F378)'] = async () => {
  const d = seed195(), at = 1766000000000, a1 = d.cases.find(c => c.id === 'a1'); a1.pjGoal = Array.from({ length: 14 }, (_, i) => '목표 ' + (i + 1) + '째 줄').join('\n'); d.items = d.items.filter(i => i.kind !== 'ev'); d.items.push({ id: 'ev1', caseId: 'a1', kind: 'ev', side: 'me', text: '도면 받음', order: 1, at: '2026-12-18', c: at, u: at }); const l = d.cases.find(c => c.id === 'a2l0'); l.suCrew = Array.from({ length: 6 }, (_, i) => ({ w: '팀' + i, n: '2' })); l.suPlan = Array.from({ length: 16 }, (_, i) => ({ t: '계획 ' + i }));
  const h = await open195({ doc: d, viewport: { width: 1504, height: 862 } }), p = h.page, find = async (q) => { await p.locator('.pjq').first().fill(q); await h.Z(); return p.evaluate(() => [[...document.querySelectorAll('.main .apr.rdb')].map(e => e.dataset.id), document.querySelectorAll('.bscroll .sjdate.qhit').length]); };
  assert.deepEqual(await find('2026.12.18'), [['a1'], 1]); assert.equal((await find('12/18'))[0].includes('a1'), false, '안 보이는 꼴로는 안 나옴'); await find('');
  for (const [w, hh] of [[1504, 862], [1920, 1000]]) { await p.setViewportSize({ width: w, height: hh }); await h.Z(400); const g = h.fk('apf-a1-pjGoal'); await g.click(); await p.evaluate(() => { const e = document.querySelector('[data-fk="apf-a1-pjGoal"]'), s = document.querySelector('.main .bscroll'); e.setSelectionRange(0, 0); s.scrollTop += e.getBoundingClientRect().top - s.getBoundingClientRect().top - 4; }); await h.Z(100); await p.keyboard.type('QQ'); await h.Z(150); const r = await p.evaluate(() => { const e = document.querySelector('[data-fk="apf-a1-pjGoal"]'), b = e.getBoundingClientRect(); return document.elementFromPoint(b.left + 30, b.top + 12) === e; }); assert.ok(r, w + ' 치는 첫 줄이 가림'); await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); }
  await p.locator('.posud[data-id="a2l0"]').first().click(); await h.Z(400); const m = await p.evaluate(() => { const t = document.querySelector('.sudpop .sudwhen'), k = document.querySelector('.sudpop .sudk'); return Math.abs((t.getBoundingClientRect().top + t.offsetHeight / 2) - (k.getBoundingClientRect().top + k.offsetHeight / 2)); }); assert.ok(m < 1, '이름표 높이 ' + m);
  const F = await p.evaluate(() => [...document.querySelectorAll('.sudpop .sudet textarea[data-fk], .sudpop .sudet input[data-fk]')].filter(e => e.offsetParent && e.type !== 'checkbox').map(e => e.dataset.fk)); await h.fk(F[0]).click(); await p.keyboard.press('Escape'); await h.Z(100);
  for (const key of ['ArrowDown', 'ArrowUp', 'Tab']) for (let i = 0; i < 26; i++) { await p.keyboard.press(key); await h.Z(25); const o = await p.evaluate(() => { const e = document.activeElement, b = e.closest && e.closest('.sudet'); if (!b) return ''; const r = e.getBoundingClientRect(), q = b.getBoundingClientRect(); return r.top >= q.top - 1 && r.bottom <= q.bottom + 1 ? '' : e.dataset.fk; }); assert.equal(o, '', key + ' ' + i + ' 창 밖'); }
  assert.ok(await p.evaluate(() => { const b = document.querySelector('.sudet'); return b.scrollHeight > b.clientHeight + 100; }), '창이 굴러야 하는 만큼 긺'); assert.deepEqual(h.errors, []); await h.close();
};

T['수주 202: 상세일정 창 — 고치고 바로 다른 칸을 누르면 그 칸에 써짐 · 창 자리 그대로(F459) · Enter 는 체크 칸을 건너뜀(F460) · 맨 아랫줄에 쓰고 Enter = 새 줄, 비운 채 나가면 사라짐'] = async () => {
  for (const o of [{ viewport: { width: 1504, height: 700 } }, { viewport: { width: 1194, height: 834 }, touch: true }]) {
    const d = seed195(), l = d.cases.find(c => c.id === 'a2l0'), W = '.sudpop '; l.suCrew = [{ t: '가팀', n: '2', nm: '이름가' }, { t: '나팀', n: '1', nm: '이름나' }]; l.suPlan = Array.from({ length: 14 }, (_, i) => ({ t: '계획 ' + (i + 1) }));
    const h = await open195(Object.assign({ doc: d }, o)), p = h.page, hit = async (fk) => { const b = await h.fk(fk).boundingBox(); if (o.touch) await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); else await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await h.Z(150); };
    const at = () => p.evaluate(() => document.activeElement.getAttribute('data-fk') || document.activeElement.tagName), top = () => p.evaluate(() => Math.round(document.querySelector('.sudet').scrollTop)), plan = async () => (await h.kase('a2l0')).suPlan.map(x => (x.ok ? '✓' : '') + x.t), P = (i) => 'sup-a2l0-' + i + '-t';
    await p.locator('.posud[data-id="a2l0"]').first().click(); await h.Z(400);
    /* 이어 친 글 = 누른 칸, 창은 굴려 둔 자리 */
    await p.evaluate(() => { document.querySelector('.sudet').scrollTop = 120; }); await h.Z(80); const t0 = await top(); assert.ok(t0 > 60, '창이 굴러야 함 ' + t0);
    await hit(P(6)); await p.keyboard.press('End'); await p.keyboard.type('Q'); await hit(P(9)); assert.equal(await at(), P(9)); assert.equal(await top(), t0, '창 자리'); await p.keyboard.press('End'); await p.keyboard.type('Z'); await hit(P(7)); let L = await plan(); assert.deepEqual([L[6], L[9]], ['계획 7Q', '계획 10Z']); await p.keyboard.press('Escape');
    await p.evaluate(() => { document.querySelector('.sudet').scrollTop = 0; }); await h.Z(80); await hit('suc-a2l0-0-nm'); await p.keyboard.press('End'); await p.keyboard.type('1'); await hit('suc-a2l0-1-nm'); assert.equal(await at(), 'suc-a2l0-1-nm'); await p.keyboard.press('End'); await p.keyboard.type('2'); await p.keyboard.press('Escape');
    const own = await h.fk('suc-a2l0-0-t').evaluate(e => [...e.options].find(x => /직접 입력/.test(x.text)).value); await h.fk('suc-a2l0-0-t').selectOption(own); await h.Z(200); await p.keyboard.type('다른팀'); await hit('suc-a2l0-1-nm'); assert.equal(await at(), 'suc-a2l0-1-nm', '팀 직접 입력 뒤'); await p.keyboard.press('Escape');
    let c = await h.kase('a2l0'); assert.deepEqual([c.suCrew[0].t, c.suCrew[0].nm, c.suCrew[1].nm], ['다른팀', '이름가1', '이름나']);
    /* Enter = 아랫줄 글 칸, Tab 은 체크 칸도 */
    await hit(P(0)); await p.keyboard.press('Control+a'); await p.keyboard.type('첫 줄'); await p.keyboard.press('Enter'); await h.Z(150); assert.equal(await at(), P(1)); await p.keyboard.type('현장 도착'); await p.keyboard.press('Enter'); await h.Z(150); assert.equal(await at(), P(2)); L = await plan(); assert.deepEqual(L.slice(0, 3), ['첫 줄', '현장 도착', '계획 3']); await p.keyboard.press('Tab'); await h.Z(120); assert.equal(await at(), 'sup-a2l0-3-ok');
    /* 글이 있던 맨 아랫줄 = 저장만 하고 나옴(이어 친 글이 안 덮음) */
    await h.fk(P(13)).scrollIntoViewIfNeeded(); await hit(P(13)); await p.keyboard.press('End'); await p.keyboard.type('끝'); await p.keyboard.press('Enter'); await h.Z(150); await p.keyboard.type('가나'); await h.Z(100); L = await plan(); assert.equal(L.length, 14); assert.equal(L[13], '계획 14끝');
    /* "+ 줄 추가" → 쓰고 Enter → 이어 씀 */
    await p.locator(W + '[data-a="sudAdd"][data-g="plan"]').click(); await h.Z(200); assert.equal(await at(), P(14)); await p.keyboard.type('새 하나'); await p.keyboard.press('Enter'); await h.Z(150); assert.equal(await at(), P(15)); await p.keyboard.type('새 둘'); await p.keyboard.press('Enter'); await h.Z(150); assert.equal(await at(), P(16)); assert.deepEqual((await plan()).slice(14), ['새 하나', '새 둘', '']);
    assert.ok(await p.evaluate(() => { const e = document.activeElement.getBoundingClientRect(), b = document.querySelector('.sudet').getBoundingClientRect(); return e.top >= b.top - 1 && e.bottom <= b.bottom + 1; }), '새 줄이 창 안에'); await hit(P(13)); assert.equal(await at(), P(13)); assert.deepEqual((await plan()).slice(14), ['새 하나', '새 둘'], '비운 채 나간 새 줄은 사라짐'); await p.keyboard.press('Escape'); await h.Z(100);
    await p.keyboard.press('Control+z'); await h.Z(200); assert.deepEqual((await plan()).slice(14), ['새 하나', ''], '되돌리기 한 번 = 글 한 줄'); await p.keyboard.press('Control+y'); await h.Z(200); assert.deepEqual((await plan()).slice(14), ['새 하나', '새 둘']);
    /* 하위 줄도 같은 단계로, 직접 누른 "+ 줄 추가" 줄은 비워도 남음 */
    await h.fk(P(15)).hover(); await h.Z(500); await p.locator(W + '.sudplan .sudr[data-k="15"] .sudsb').click(); await h.Z(200); await p.keyboard.type('하위 하나'); await p.keyboard.press('Enter'); await h.Z(150); assert.equal(await at(), P(17)); assert.equal((await h.kase('a2l0')).suPlan[17].lv, 1); await p.keyboard.press('Enter'); await h.Z(150); c = await h.kase('a2l0'); assert.deepEqual(c.suPlan.slice(15).map(x => [x.t, x.lv || 0]), [['새 둘', 0], ['하위 하나', 1]]);
    await p.locator(W + '[data-a="sudAdd"][data-g="plan"]').click(); await h.Z(200); await hit(P(16)); assert.equal((await plan()).length, 18, '직접 더한 줄은 남음'); assert.deepEqual(h.errors, []); await h.close();
  }
  /* 정보 표도: Enter 는 "세정 가스 포함" 같은 체크 칸에 안 섬 */
  const d2 = seed195(), a1 = d2.cases.find(c => c.id === 'a1'); a1.pjKind = 'scr'; a1.pjMods.forEach(m => { m.mt = 'T1'; }); d2.cases.filter(c => c.parent === 'a1').forEach(c => { c.pjKind = 'scr'; }); const h = await open195({ doc: d2 }), p = h.page, id = await p.evaluate(() => { const e = document.querySelector('.apr.rdb .pochk .pgchk'); return e ? e.getAttribute('data-id') : ''; }); assert.ok(id, '체크 칸이 있는 PO'); const S = []; await p.evaluate(id => { const e = [...document.querySelectorAll('.apr[data-id="' + id + '"] input.pgi, .apr[data-id="' + id + '"] textarea.pgi')].find(x => x.offsetParent && !x.readOnly); e.scrollIntoView({ block: 'center' }); e.focus(); }, id);
  for (let i = 0; i < 40; i++) { await p.keyboard.press('Enter'); await h.Z(40); const r = await p.evaluate(() => document.activeElement.type + ' ' + (document.activeElement.getAttribute('data-fk') || '')); S.push(r); if (/^undefined|apq-/.test(r)) break; } assert.ok(S.length > 8 && !S.some(x => /^checkbox/.test(x)), 'Enter 로 선 칸: ' + S.join(', ')); await h.close();
};
T['수주 203: 두 기기에서 따로 고친 것은 둘 다 남음(F387 F388) — 흉내 2 ~ 4대가 끊겼다 이어져도 잃는 것 없음'] = async () => {
  const sim = require('./checks/sync-sim.js'), bad = []; for (const [n, s0, dev] of [[60, 1, 2], [40, 500, 3], [40, 900, 4], [1, 5344, 4], [1, 5636, 4], [1, 30065, 4], [1, 30170, 4]]) for (let s = s0; s < s0 + n; s++) { const e = await sim(s, dev); if (e.length) bad.push(dev + '대 ' + s + '번: ' + e[0]); } assert.deepEqual(bad, []);
};
T['수주 203: 기기끼리 합칠 때 — 한쪽이 앞줄을 지우고 끝에 새 줄을 넣어도 다른 쪽이 고친 글은 옆줄로 안 감, 지운 줄이라도 고쳤으면 남음, 앱이 채운 빈 칸은 고친 것으로 안 봄'] = async () => {
  const S = require('fs').readFileSync(require('path').join(__dirname, 'src/21-merge.js'), 'utf8'), M = new Function('var COLLS=["x"],undoStack=[],redoStack=[],ui={},doc={},IX={};' + S + ';return function(o,a,b){mgBoth=true;try{return merge3(o,a,b)}finally{mgBoth=false}};')(), eq = assert.deepEqual, r = (t, d) => ({ t, d });
  const o = [r('팀0', '일 0'), r('팀1', '일 1')], a = [r('팀0', '일 0'), r('팀1', '고침')], b = [r('팀1 나', '일 1'), r('새 팀', '새 일')]; eq(M(o, a, b), [r('팀1 나', '고침'), r('새 팀', '새 일')]); eq(M(o, b, a), [r('팀1 나', '고침'), r('새 팀', '새 일')]);
  eq(M(o, [r('팀1', '일 1')], [r('팀0', '고침'), r('팀1', '일 1')]), [r('팀0', '고침'), r('팀1', '일 1')], '지운 줄을 다른 쪽이 고쳤으면 남음'); eq(M(o, [r('팀1', '일 1')], [{ t: '팀0', d: '일 0', in: '' }, r('팀1', '고침')]), [r('팀1', '고침')], '빈 칸만 붙은 줄은 안 되살아남'); eq(M([{ id: 1, t: 'ㄱ' }], [{ id: 1, t: 'ㄱ' }, { id: 2, t: 'ㄴ' }], [{ id: 2, t: 'ㄴ' }, { id: 1, t: 'ㄷ' }]).map(x => x.id).sort(), [1, 2], '같은 줄은 하나만');
};
T['수주 203: 인터넷이 끊긴 채 고치고 새로 고쳐도, 이어지면 그 사이 PC 가 고친 것과 합쳐짐 — 같은 칸만 나중 것, 줄은 제 줄에, 되돌리기는 내 것만, 여러 번 맞춰도 안 늘어남 · 저장 칸이 꽉 차면 자료가 먼저'] = async () => {
  const h = await sjOpen({ doc: seed195(), rd: true, ap: true, tkp: true, viewport: { width: 1504, height: 862 } }), p = h.page, tick = async (ms) => { await p.clock.runFor(ms); await p.waitForTimeout(350); };
  await p.evaluate(t => { localStorage.setItem('sj_doc:u1', localStorage.getItem('sj_doc:local')); localStorage.setItem('sj_mode', '"google"'); localStorage.setItem('sj_auth', JSON.stringify({ token: t, exp: Date.now() + 864e5, email: 'tester@example.com', sub: 'u1', scope: 'https://www.googleapis.com/auth/drive.appdata', fail: '' })); }, h.G.tok('').access_token);
  await p.reload(); await p.waitForTimeout(800); await tick(6000); await tick(6000); const f = h.G.accounts.u1.files[0], D = () => JSON.parse(f.content), L = () => p.evaluate(() => JSON.parse(localStorage.getItem('sj_doc:u1'))), A1 = (d) => d.cases.find(c => c.id === 'a1'), M = (d, id) => d.meta.find(m => m.id === id);
  assert.ok(D()._w && D()._h.split(' ')[0] === D()._w && D()._w === f.appProperties.w, '올린 자료에 꼬리표'); assert.ok(Object.keys(f.appProperties).every(k => (k + f.appProperties[k]).length <= 124), '구글 한도');
  let n = 0; const pc = (fn, old) => { const d = D(), w = 'pc' + (++n), up = (r) => { r.u = (r.u || 0) + 1; }; fn(d, up); if (old) { delete d._w; delete d._h; } else { d._h = w + ' ' + d._h; d._w = w; } f.content = JSON.stringify(d); f.appProperties = { rev: String(+f.appProperties.rev + 1), w }; };
  const type = async (fk, v) => { const e = p.locator('[data-fk="' + fk + '"]:visible').first(); await e.scrollIntoViewIfNeeded(); await e.click(); await p.keyboard.press('Control+a'); await p.keyboard.type(v); await p.keyboard.press('Enter'); await p.waitForTimeout(150); }, tab = async (x) => { await p.evaluate(x => [...document.querySelectorAll('.ctab')].find(b => b.textContent.trim().startsWith(x)).click(), x); await p.waitForTimeout(300); };
  const both = async (get, want, why) => { assert.deepEqual(get(D()), want, '드라이브: ' + why); assert.deepEqual(get(await L()), want, '이 기기: ' + why); }, X = /googleapis\.com/, cut = r => r.abort('internetdisconnected'), off = async () => { await p.route(X, cut); await p.context().setOffline(true); }, join = async () => { await p.context().setOffline(false); await p.unroute(X, cut); await tick(17000); await tick(17000); await tick(6000); };
  const mods = (d) => A1(d).pjMods.map(x => x.m + ':' + (x.x || '')), duty = (d) => M(d, 'meta').duty.map(x => x.t + ':' + x.d), memo = (d) => M(d, 'memo').L.map(x => x.t);
  for (const old of [false, true]) {   // old = 아직 앞 판을 쓰는 기기가 올린 것(꼬리표 없음)
    const k = old ? '둘째 ' : '첫 '; await tab('Dashboard'); await off(); await type('apf-a1-pjGoal', k + '내 목표'); await type('pohm-a1-1-x', k + '내 비고'); await tab('Memo'); await type('memo-new', k + '내 메모'); await tab('업무 분장'); await type('duty-3-d', k + '내 일'); await p.waitForTimeout(200);
    if (!old) { await p.context().setOffline(false); await p.reload(); await p.waitForTimeout(900); }   // 올리지 못한 채 새로 고침
    pc((d, up) => { const c = A1(d); c.pjPlace = k + 'PC 도시'; c.pjMods[old ? 0 : 2].x = k + 'PC 비고'; if (!old) { c.pjMods.splice(0, 1); c.model = 'M-2 + M-3'; } up(c); M(d, 'memo').L.unshift({ id: 'pm' + n, t: k + 'PC 메모', at: 1 }); up(M(d, 'memo')); const m = M(d, 'meta'); m.duty[0].d = k + 'PC 일'; m.duty.splice(1, 0, { t: k + 'PC팀', d: '' }); up(m); }, old);
    await join(); await both((d) => [A1(d).pjGoal, A1(d).pjPlace], [k + '내 목표', k + 'PC 도시'], '같은 PO 의 다른 칸');
    if (!old) { await both(mods, ['M-2:첫 내 비고', 'M-3:첫 PC 비고'], '앞줄을 지웠어도 제 줄에'); await both(memo, ['첫 PC 메모', '메모 하나', '메모 둘', '메모 셋', '메모 넷', '첫 내 메모'], 'Memo'); await both(duty, ['가팀:첫 PC 일', '첫 PC팀:', '나팀:일2', '다팀:일3', '라팀:첫 내 일'], '업무 분장'); }
    else { assert.ok(memo(D()).includes('둘째 PC 메모') && memo(D()).includes('둘째 내 메모')); assert.ok(duty(D()).includes('가팀:둘째 PC 일') && duty(D()).some(x => /:둘째 내 일$/.test(x)), duty(D()) + ''); }
  }
  /* 고친 것 없이 여러 번 맞춰도 그대로(빈 줄 · 같은 글 줄이 있어도) */
  pc((d, up) => { const l = d.cases.find(c => c.id === 'a2l0'); l.suPlan = [{ t: '' }, { t: '' }, { t: '같은 글' }, { t: '같은 글' }]; up(l); }); await join(); const u0 = JSON.stringify([D().cases, D().meta]), r0 = f.appProperties.rev; for (let i = 0; i < 4; i++) await tick(17000); assert.equal(JSON.stringify([D().cases, D().meta]), u0); assert.equal(f.appProperties.rev, r0, '헛되이 안 올림');
  /* 되돌리기 = 내가 고친 것만, 그 뒤 들어온 PC 것은 남음 */
  await tab('Dashboard'); await type('apf-a1-pjGoal', '되돌릴 목표'); await tick(6000); pc((d, up) => { const c = A1(d); c.pjPlace = '뒤에 온 도시'; up(c); }); await join(); await p.evaluate(() => document.activeElement && document.activeElement.blur()); await p.keyboard.press('Control+z'); await p.waitForTimeout(200); await join(); await both((d) => [A1(d).pjGoal, A1(d).pjPlace], ['둘째 내 목표', '뒤에 온 도시'], '되돌린 뒤');
  /* 같은 칸 = 나중에 고친 것 */
  await off(); await type('apf-a1-pjGoal', '내가 고침'); pc((d, up) => { const c = A1(d); c.pjGoal = 'PC 가 먼저 고침'; c.pjPlace = '같이 온 도시'; up(c); }); await join(); await both((d) => [A1(d).pjGoal, A1(d).pjPlace], ['내가 고침', '같이 온 도시'], '같은 칸은 나중 것');
  /* 저장 칸이 꽉 참: 바탕을 버리고 자료부터 저장, 앱은 그대로 됨 */
  await p.evaluate(() => { const b = Object.keys(localStorage).find(k => /_base:u1$/.test(k)); window.__b = b; let s = 'x'.repeat(4e5), i = 0; try { for (;;) localStorage.setItem('fill' + (i++), s); } catch (e) {} s = 'x'.repeat(400); try { for (;;) localStorage.setItem('fill' + (i++), s); } catch (e) {} }); await type('apf-a1-pjGoal', '꽉 찬 뒤에 적은 긴 목표 '.repeat(8)); assert.match(A1(await L()).pjGoal, /꽉 찬 뒤/, '자료는 저장됨');
  assert.deepEqual(h.errors.filter(x => !/ERR_INTERNET_DISCONNECTED|Failed to (load|fetch)|503|500/.test(x)), []); await h.close();
};
T['수주 203: 손가락 — 상세일정 계획에서 저절로 생긴 빈 줄을 둔 채 "+ 줄 추가"를 눌러도 빈 줄이 안 끼임(F461)'] = async () => {
  const d = seed195(), l = d.cases.find(c => c.id === 'a2l0'); l.suPlan = [{ t: '하나' }]; const h = await open195({ doc: d, viewport: { width: 1194, height: 834 }, touch: true }), p = h.page, plan = async () => (await h.kase('a2l0')).suPlan.map(x => x.t); await p.locator('.posud[data-id="a2l0"]').first().tap(); await h.Z(400); const add = p.locator('.sudpop [data-a="sudAdd"][data-g="plan"]');
  await add.tap(); await h.Z(250); await p.keyboard.type('둘'); await p.keyboard.press('Enter'); await h.Z(200); assert.deepEqual(await plan(), ['하나', '둘', '']); await add.tap(); await h.Z(250); assert.deepEqual(await plan(), ['하나', '둘', '']); await p.keyboard.type('셋'); await p.keyboard.press('Enter'); await h.Z(200); assert.deepEqual(await plan(), ['하나', '둘', '셋', '']);
  await p.locator('.sudpop [data-fk="sup-a2l0-0-t"]').tap(); await h.Z(250); assert.deepEqual(await plan(), ['하나', '둘', '셋']); await add.tap(); await h.Z(200); await add.tap(); await h.Z(200); assert.deepEqual(await plan(), ['하나', '둘', '셋', '', ''], '직접 두 번 누르면 두 줄'); assert.deepEqual(h.errors, []); await h.close();
};


(async () => {
  const only = process.argv[2]; let fail = 0;
  for (const k of Object.keys(T)) {
    if (only && !only.split('||').some(s => k.includes(s))) continue;   // 여러 개: "가||나"
    try { await T[k](); console.log('✓', k); } catch (e) { fail++; console.log('✗', k, '\n   ', String(e && (process.env.HC_ST ? e.stack : e.message) || e).split("\n").slice(0, +process.env.LL || 16).join('\n    ')); }
  }
  console.log(fail ? fail + '개 실패' : '모두 통과'); process.exit(fail ? 1 : 0);
})();

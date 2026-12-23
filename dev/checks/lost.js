/* "걸핏하면 에러"의 원인이던 것: 칸에 글을 쓴 직후(초점이 칸에 있는 채) 다른 ✕ · 체크 · 목록을 바로 누르면 그 누름이 먹는지.
 * (빌드 66까지: 칸 blur → 저장 → 화면 전체 다시 그림 → 누르던 단추가 새 요소로 바뀌어 click이 사라짐. 30-core.js render()의 ptrDown)
 *   node checks/lost.js */
const H = require('../harness.js');
async function run(quiet) {
  const h = await H.open({ seed: 'board', now: '2026-12-14T14:50:00+09:00', viewport: { width: 1920, height: 1080 } }), p = h.page;
  const cases = async () => (await h.doc()).cases.filter(c => !c.del).length, items = async () => (await h.doc()).items.filter(c => !c.del).length;
  const out = [];
  const tailOn = async (l) => { await l.evaluate(el => el.scrollIntoView({ block: 'center' })); const b = await l.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + 14); await p.mouse.move(b.x + b.width - 17, b.y + 17); await p.waitForTimeout(430); };
  const clickXY = async (sel) => { await p.locator(sel).first().evaluate(el => el.scrollIntoView({ block: 'center' })); await p.waitForTimeout(60); const lb = await p.locator(sel).first().evaluate(el => { const l = el.closest('.tail') && el.closest('.ln'); if (!l) return null; const r = l.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width }; }); if (lb) { await p.mouse.move(lb.x + lb.w / 2, lb.y + 14); await p.mouse.move(lb.x + lb.w - 17, lb.y + 17); await p.waitForTimeout(60); }   /* 줄의 꼬리 단추: 사람처럼 줄 → 오른쪽 끝 "⋯" → 단추 */
    const bb = await p.locator(sel).first().boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.waitForTimeout(430); await p.mouse.down(); await p.waitForTimeout(40); await p.mouse.up(); await p.waitForTimeout(200); };
  const typeIn = async (sel, v) => { await p.locator(sel).first().click(); await p.keyboard.type(v); };
  // 1) 정보 칸(코드)에 쓰고 → 다른 PO ✕
  let n = await cases(); await typeIn('.bd .crow[data-id="b2"] input[data-f="pn"]', '123'); await p.locator('.bd .crow[data-id="c9"] .cs').hover(); await clickXY('.bd .xdel[data-a="caseDelQuick"][data-id="c9"]'); out.push(['정보 칸 쓰고 바로 다른 PO ✕', n - await cases()]);
  await p.keyboard.press('Control+z');
  // 2) 정보 칸에 쓰고 → 줄 ✕
  n = await items(); await typeIn('.bd .crow[data-id="b2"] input[data-f="pn"]', '77'); const ln = '.bd .crow[data-id="b1"] .c-me .ln'; await tailOn(p.locator(ln).last()); await clickXY(ln + ':last-of-type .xdel, .bd .crow[data-id="b1"] .c-me .lu:last-of-type .ln .xdel'); out.push(['정보 칸 쓰고 바로 줄 ✕', n - await items()]);
  // 3) 정보 칸에 쓰고 → 줄 체크
  await typeIn('.bd .crow[data-id="b2"] input[data-f="pn"]', '88'); const before = (await h.doc()).items.filter(i => !i.del && i.side === 'done').length; await clickXY('.bd .crow[data-id="a1"] .c-me .ln:not(.done) input[type=checkbox]'); out.push(['정보 칸 쓰고 바로 체크', (await h.doc()).items.filter(i => !i.del && i.side === 'done').length - before]);
  // 4) 새 줄 입력칸에 쓰고 → 다른 PO ✕
  n = await cases(); await typeIn('.bd .crow[data-id="a1"] .c-me .qline', '쓰는 중'); await p.locator('.bd .crow[data-id="c9"] .cs').hover(); await clickXY('.bd .xdel[data-a="caseDelQuick"][data-id="c9"]'); out.push(['새 줄 쓰고 바로 다른 PO ✕', n - await cases()]);
  // 5) 줄 글 고치다가 → 다른 줄 ✕
  n = await items(); await p.locator('.bd .crow[data-id="a1"] .c-me .ln:not(.done) .tx').first().click({ position: { x: 12, y: 8 } }); await p.keyboard.type(' 추가'); const l2 = '.bd .crow[data-id="a1l1"] .c-me .ln'; await tailOn(p.locator(l2).first()); await clickXY(l2 + ' .xdel'); out.push(['줄 글 고치다 바로 다른 줄 ✕', n - await items()]);
  // 6) PO 이름 고치다가 → 왼쪽 목록 다른 업체 누름
  await p.locator('.bd .crow[data-id="b1"] .nm').click({ position: { x: 5, y: 8 } }); await p.keyboard.type('X'); await clickXY('.rail .rco .ri[data-id="cc"] .tx'); out.push(['PO 이름 고치다 바로 목록 업체 누름(업체 안으로)', await p.locator('.main.inco').count()]);
  if (!quiet) { out.forEach(o => console.log((o[1] === 1 ? '✓' : '✗') + ' ' + o[0] + ' → ' + o[1])); console.log('errors', h.errors); }
  const errors = h.errors.slice(); await h.close();
  return { out, bad: out.filter(o => o[1] !== 1).map(o => o[0] + ' → ' + o[1]), errors };
}
module.exports = run;
if (require.main === module) run().then(r => process.exit(r.bad.length || r.errors.length ? 1 : 0));

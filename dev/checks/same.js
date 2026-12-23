/* 같은 종류 = 같은 규칙 (사용자 12/16: "1번 PO ✕는 되는데 2번 PO ✕는 안 됨" 같은 일이 없게).
 * 전체 화면 + 업체마다 들어간 화면에서 모든 업체 · PO · 하위 항목 · 줄의 ✕를 하나씩 돌며:
 *  (1) 마우스를 올리면 보이고 (2) 다른 것에 안 가리고 (3) 올렸을 때 빨간 테(.delmark)가 실제로 지워질 것과 정확히 같고
 *  (4) 누르면 바로 그것만 지워지고 (5) Ctrl+Z로 그대로 돌아오는지.
 *   node checks/same.js [seed] [1920x1080]      (ZOOM=0.8 처럼 배율도) */
const H = require('../harness.js');
const NOW = '2026-12-14T14:50:00+09:00';
async function run(seed, vp, quiet) {
  const h = await H.open({ seed, now: NOW, viewport: { width: vp[0], height: vp[1] } }), p = h.page;
  if (process.env.ZOOM) { await p.evaluate((z) => { const u = JSON.parse(localStorage.getItem('hc_ui') || '{}'); u.zoom = +z; localStorage.setItem('hc_ui', JSON.stringify(u)); }, process.env.ZOOM); await p.reload(); await p.waitForSelector('.bd'); }
  const bad = [], live = async () => { const d = await h.doc(); return { cos: d.companies.filter(x => !x.del).map(x => x.id), cases: d.cases.filter(x => !x.del).map(x => x.id), items: d.items.filter(x => !x.del).map(x => x.id), doc: d }; };
  const diff = (a, b) => a.filter(x => !b.includes(x));
  const views = [''].concat((await live()).cos);
  let n = 0;
  for (const v of views) {
    const go = async () => { await p.evaluate((id) => { const b = [...document.querySelectorAll('.rail .ri[data-a="goCo"]')].filter(x => (x.getAttribute('data-id') || '') === id)[0]; if (b && !b.classList.contains('on')) b.click(); }, v); await p.waitForTimeout(120); };
    await go();
    const targets = await p.evaluate(() => [...document.querySelectorAll('.bd .xdel')].map(b => ({ a: b.getAttribute('data-a'), id: b.getAttribute('data-id') })));
    for (const t of targets) {
      n++;
      const before = await live(); before.shown = await p.evaluate(() => [...document.querySelectorAll('.bd .crow[data-id]')].map(r => r.getAttribute('data-id')));
      const sel = `.bd .xdel[data-a="${t.a}"][data-id="${t.id}"]`;
      const where = (v || '전체') + ' ' + t.a + ' ' + t.id;
      const loc = p.locator(sel).first();
      if (!await loc.count()) { bad.push(where + ': ✕가 사라짐'); continue; }
      await loc.evaluate(el => el.scrollIntoView({ block: 'center' })); await p.waitForTimeout(60);
      const bb = await loc.boundingBox();
      if (!bb || !bb.width) { bad.push(where + ': ✕ 크기 0'); continue; }
      const cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2;
      /* 줄의 ✕는 꼬리 안: 사람처럼 줄 → 오른쪽 끝 "⋯" → ✕ 순서로 감 */
      const lnBox = await loc.evaluate(el => { const l = el.closest('.ln'); if (!l || !el.closest('.tail')) return null; const r = l.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width }; });
      if (lnBox) { await p.mouse.move(lnBox.x + lnBox.w / 2, lnBox.y + 14); await p.mouse.move(lnBox.x + lnBox.w - 17, lnBox.y + 17); await p.waitForTimeout(100); }
      else await p.mouse.move(cx - 40, cy);
      await p.mouse.move(cx, cy); await p.waitForTimeout(430);
      const st = await p.evaluate(([sel, x, y]) => { const el = document.querySelector(sel), top = document.elementFromPoint(x, y), cs = el && getComputedStyle(el); return { vis: cs && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.3, hit: !!(top && el && (top === el || el.contains(top))), top: top ? top.tagName + '.' + String(top.className.baseVal != null ? top.className.baseVal : top.className).slice(0, 40) : '' }; }, [sel, cx, cy]);
      if (!st.vis) bad.push(where + ': 마우스를 올려도 ✕ 안 보임');
      if (!st.hit) bad.push(where + ': ✕ 자리를 다른 것이 가림 → ' + st.top);
      const mk = await p.evaluate(() => { const o = { i: [], c: [], co: [] }; document.querySelectorAll('.bd .delmark').forEach(el => { if (el.matches('.ln')) o.i.push(el.getAttribute('data-id')); else if (el.matches('.crow')) o.c.push(el.getAttribute('data-id')); else if (el.matches('.cgrp')) el.querySelectorAll('.crow[data-id]').forEach(r => o.c.push(r.getAttribute('data-id'))); else if (el.matches('.cog')) o.co.push(el.getAttribute('data-co')); }); return o; });
      await p.mouse.down(); await p.mouse.move(cx + 1, cy + 1); await p.mouse.up(); await p.waitForTimeout(150);
      const after = await live();
      const goneC = diff(before.cases, after.cases), goneI = diff(before.items, after.items), goneCo = diff(before.cos, after.cos);
      let exp = { c: [], i: [], co: [] };
      if (t.a === 'itDelete') exp.i = [t.id];
      else if (t.a === 'caseDelQuick') exp.c = [t.id].concat(before.doc.cases.filter(c => !c.del && c.parent === t.id && c.kind === 'lot').map(c => c.id));
      else if (t.a === 'coDelQuick') { exp.co = [t.id]; exp.c = before.doc.cases.filter(c => !c.del && c.companyId === t.id).map(c => c.id); }
      const same = (a, b) => a.length === b.length && a.every(x => b.includes(x));
      const shownC = exp.c.filter(id => before.shown.includes(id));   // 화면에 그려진 줄만 테를 두를 수 있음(접힌 하위 항목 등은 제외)
      if (t.a === 'coDelQuick' ? !same(mk.co, exp.co) : (!same(mk.i, exp.i) || !same(mk.c, shownC))) bad.push(where + ': 빨간 테가 지워질 것과 다름. 지워질 것 ' + JSON.stringify(exp) + ' 테 ' + JSON.stringify(mk));
      if (!same(goneC, exp.c) || !same(goneI, exp.i) || !same(goneCo, exp.co)) bad.push(where + ': 지워진 것이 다름. 기대 ' + JSON.stringify(exp) + ' 실제 ' + JSON.stringify({ c: goneC, i: goneI, co: goneCo }));
      await p.mouse.move(5, 300); await p.keyboard.press('Control+z'); await p.waitForTimeout(150);
      const back = await live();
      if (!same(back.cases, before.cases) || !same(back.items, before.items) || !same(back.cos, before.cos)) { bad.push(where + ': Ctrl+Z로 안 돌아옴'); await p.reload(); await p.waitForSelector('.bd'); }
      await go();
    }
  }
  if (!quiet) { console.log(seed, vp.join('x'), '✕ ' + n + '개 검사,', bad.length ? '문제 ' + bad.length + '개' : '문제 없음'); bad.forEach(b => console.log('  ✗ ' + b)); if (h.errors.length) console.log('  콘솔 에러', h.errors); }
  const errors = h.errors.slice(); await h.close();
  return { n, bad, errors };
}
module.exports = run;
if (require.main === module) run(process.argv[2] || 'board', (process.argv[3] || '1920x1080').split('x').map(Number)).then(r => process.exit(r.bad.length || r.errors.length ? 1 : 0));

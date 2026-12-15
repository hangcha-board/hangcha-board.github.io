/* 마우스 흔들림 검사: 판 · 왼쪽 목록의 블록마다 마우스를 올렸을 때 다른 블록(또는 자기)의 자리 · 크기가 바뀌면 문제.
 * 마우스를 올리면 색만 바뀌어야 함(사용자 12/15). 단추는 자리를 미리 잡아 두고 보이기만 바뀜.
 *   node checks/shift.js [seed=demo] [1920x1080] [보여 줄 문제 수=40] */
const path = require('path');
const H = require(path.join(__dirname, '..', 'harness.js'));
const seed = process.argv[2] || 'demo';
const [W, HH] = (process.argv[3] || '1920x1080').split('x').map(Number);
const SHOW = +(process.argv[4] || 40);
const SEL = '.bd .cgrp, .bd .crow, .bd .cs, .bd .lanes, .bd .lu, .bd .ln, .bd .ifo, .bd .ifo > div, .bd .c1, .bd .cohr, .rail .ri';
async function run(p, label) {
  const tagSk = () => p.evaluate((SEL) => { let i = 0; document.querySelectorAll(SEL).forEach(el => { el.dataset.sk = (el.className || '').toString().split(' ')[0] + '·' + (el.dataset.id || (el.closest('[data-id]') || { dataset: {} }).dataset.id || '') + '·' + (i++); }); }, SEL);
  await tagSk();
  const measure = () => p.evaluate(() => {
    const o = {}, bd = document.querySelector('.bd'), rl = document.querySelector('.rail');
    document.querySelectorAll('[data-sk]').forEach(el => { const r = el.getBoundingClientRect(); if (!r.width && !r.height) { o[el.dataset.sk] = [0, 0, 0, 0]; return; } const b = (el.closest('.rail') ? rl : bd).getBoundingClientRect(); o[el.dataset.sk] = [r.left - b.left, r.top - b.top, r.width, r.height]; });
    return o;
  });
  // 마우스를 올릴 곳: 정보 칸, 줄, 칸의 빈 자리, 업체 머리줄, 왼쪽 목록
  const tagTg = () => p.evaluate(() => {
    const t = [], add = (el, what, dx, dy) => { const id = 'tg' + t.length; el.dataset.tg = id; t.push({ id, what, dx, dy }); };
    document.querySelectorAll('.bd .crow[data-id] > .cs').forEach(el => add(el, '정보 칸 ' + el.parentNode.dataset.id));
    document.querySelectorAll('.bd .ln:not(.subadd)').forEach(el => add(el, '줄 "' + ((el.querySelector('.tx') || el).textContent.trim().slice(0, 14)) + '"'));
    document.querySelectorAll('.bd .crow[data-id] > .lanes').forEach(el => { const r = el.getBoundingClientRect(); [0.17, 0.5, 0.83].forEach(f => add(el, '빈 칸 ' + el.parentNode.dataset.id + ' @' + f, f, 0.97)); });
    document.querySelectorAll('.bd .cohr, .rail .ri').forEach(el => add(el, (el.classList.contains('ri') ? '목록 ' : '업체 줄 ') + el.textContent.trim().slice(0, 12)));
    return t;
  });
  const targets = await tagTg();
  const probs = [];
  const away = async () => { await p.mouse.move(W - 3, HH - 3); await p.waitForTimeout(60); };
  for (const tg of targets) {
    if (!(await p.locator('[data-tg]').count())) { await tagSk(); await tagTg(); }   // 화면이 다시 그려졌으면(시계 등) 표시를 다시 붙임 (순서가 같아 같은 이름)
    const loc = p.locator('[data-tg="' + tg.id + '"]').first(); if (!(await loc.count())) continue;
    try { await loc.scrollIntoViewIfNeeded({ timeout: 1500 }); } catch (e) { continue; }
    await away();
    const a = await measure();
    const bb = await loc.boundingBox({ timeout: 1500 }).catch(() => null); if (!bb) continue;
    const x = tg.dx != null ? bb.x + bb.width * tg.dx : bb.x + bb.width / 2, y = tg.dy != null ? bb.y + Math.min(bb.height * tg.dy, bb.height - 4) : bb.y + bb.height / 2;
    await p.mouse.move(x, y); await p.waitForTimeout(160);
    const b = await measure();
    if (Object.keys(b).length < Object.keys(a).length * 0.9) continue;   // 그사이 다시 그려짐 → 이 대상은 건너뜀
    const ch = [];
    for (const k of Object.keys(a)) { const u = a[k], v = b[k]; if (!v) { ch.push(k + ' 사라짐'); continue; } const d = u.map((n, i) => v[i] - n); if (d.some(n => Math.abs(n) > 0.6)) ch.push(k + ' ' + (Math.abs(d[2]) > 0.6 || Math.abs(d[3]) > 0.6 ? '크기 ' + d[2].toFixed(0) + '×' + d[3].toFixed(0) : '자리 ' + d[0].toFixed(0) + ',' + d[1].toFixed(0))); }
    if (ch.length) probs.push(label + ' | ' + tg.what + ' → ' + ch.length + '곳: ' + ch.slice(0, 3).join(' / '));
  }
  await away();
  return probs;
}
(async () => {
  const h = await H.open({ mode: 'local', seed, now: '2026-12-15T21:00:00+09:00' }), p = h.page;
  await p.setViewportSize({ width: W, height: HH }); await p.waitForTimeout(300);
  let probs = await run(p, '전체');
  await p.locator('.rail .rco .ri[data-a="goCo"]').first().locator('.tx').click(); await p.waitForTimeout(400);
  probs = probs.concat(await run(p, '업체 안'));
  probs.slice(0, SHOW).forEach(s => console.log(s));
  console.log(probs.length ? 'SHIFT ' + probs.length : 'OK 마우스 올려도 흔들림 없음', h.errors.length ? 'errors ' + JSON.stringify(h.errors) : '');
  await h.close(); process.exit(probs.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });

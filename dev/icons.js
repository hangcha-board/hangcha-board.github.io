const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  for (const [name, size] of [['icon-512', 512], ['icon-192', 192], ['apple-touch-icon', 180]]) {
    const p = await b.newPage({ viewport: { width: size, height: size } });
    await p.setContent('<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 512 512"><rect width="512" height="512" fill="#16115E"/><circle cx="150" cy="176" r="54" fill="#fff"/><circle cx="362" cy="336" r="54" fill="#FF653F"/><path d="M204 176 C270 176 270 336 276 336" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round"/><path d="M244 300 L284 336 L244 372" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/></svg></body>');
    await p.screenshot({ path: path.join(__dirname, '..', 'icons', name + '.png') });
    await p.close();
  }
  /* 수주 앱(suju/) 아이콘 — 12/20 새로: 짙은 남보라 바탕 + 할 일 세 줄(맨 위 = 지금 할 일 주황 점). 앱 안 머리줄 그림(30-core.js LOGO)과 같은 그림 */
  const SJ = '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4640C4"/><stop offset="1" stop-color="#2A2585"/></linearGradient></defs><rect width="512" height="512" fill="url(#g)"/>' +
    '<circle cx="138" cy="164" r="36" fill="#FF7A45"/><rect x="206" y="140" width="204" height="48" rx="24" fill="#fff"/>' +
    '<circle cx="138" cy="256" r="27" fill="none" stroke="#fff" stroke-width="14" opacity=".78"/><rect x="206" y="232" width="158" height="48" rx="24" fill="#fff" opacity=".78"/>' +
    '<circle cx="138" cy="348" r="27" fill="none" stroke="#fff" stroke-width="14" opacity=".5"/><rect x="206" y="324" width="112" height="48" rx="24" fill="#fff" opacity=".5"/>';
  for (const [name, size] of [['icon-512', 512], ['icon-192', 192]]) {
    const p = await b.newPage({ viewport: { width: size, height: size } });
    await p.setContent('<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 512 512">' + SJ + '</svg></body>');
    await p.screenshot({ path: path.join(__dirname, '..', 'suju', name + '.png') });
    await p.close();
  }
  await b.close();
})();

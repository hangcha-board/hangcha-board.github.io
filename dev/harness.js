/* 화면 테스트 틀: 배포되는 폴더(한 칸 위)를 로컬에서 열고, 구글 로그인과 드라이브는 가짜로 연결.
 *   const H = require('./harness');
 *   const h = await H.open({ seed: 'demo', now: '2026-12-14T14:50:00+09:00', login: true });
 *   await h.shot('board'); await h.close();
 */
const fs = require('fs'), path = require('path'), http = require('http');
/* HC_URG=1: 예시 자료에 급한 정도(빨강 · 노랑 · 초록)를 골고루 섞음 → 배치 · 흔들림 검사를 색 표시가 있는 채로도 돌림
 *   HC_URG=1 node checks/dz.js stress 1536x740 board */
function urgSeed(d) {
  if (!process.env.HC_URG || !d) return d;
  const V = ['r', 'y', 'g', ''];
  d.items.forEach((x, i) => { if (V[i % 4]) x.urg = V[i % 4]; });
  d.cases.forEach((x, i) => { if (V[(i + 1) % 4]) x.urg = V[(i + 1) % 4]; });
  d.companies.forEach((x, i) => { if (V[(i + 2) % 4]) x.urg = V[(i + 2) % 4]; });
  return d;
}
const { chromium } = require(process.env.PW_PATH || '/opt/node22/lib/node_modules/playwright');
const ROOT = path.join(__dirname, '..');
const OUT = process.env.HC_SHOT_DIR || path.join(__dirname, 'shots');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.json': 'application/json', '.woff2': 'font/woff2' };
function serve() {
  return new Promise((res) => {
    const srv = http.createServer((req, rsp) => {
      let p = decodeURIComponent(req.url.split('?')[0]).replace(/^\/hangcha/, '');
      if (p === '/__outer') { rsp.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); rsp.end('<iframe id="f" src="http://127.0.0.1:' + req.socket.localPort + '/hangcha/" style="width:900px;height:600px"></iframe>'); return; }
      if (p.endsWith('/') || p === '') p += (p ? '' : '/') + 'index.html';
      let f = path.join(ROOT, p); if (p.startsWith('/.suju-old/') && !fs.existsSync(f)) f = path.join(ROOT, p.replace('/.suju-old/', '/suju/'));   // 옛 디자인 묶음(검사용)의 그림 · 아이콘은 suju/ 것
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rsp.writeHead(404); rsp.end('nf'); return; }
      rsp.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      fs.createReadStream(f).pipe(rsp);
    });
    srv.listen(0, '127.0.0.1', () => res(srv));
  });
}
/* 가짜 구글: 계정별 숨은 앱 폴더 */
function fakeGoogle() {
  const G = { accounts: { u1: { email: 'tester@example.com', files: [] } }, current: 'u1', tokens: {}, calls: [], fail: [], driveOff: false, authFail: false, auths: 0, seq: 0, scope: 'https://www.googleapis.com/auth/drive.appdata https://www.googleapis.com/auth/userinfo.email openid' };
  G.tok = (prompt) => {
    G.auths++;
    if (G.authFail && prompt === 'none') return { error: 'interaction_required' };   // 구글이 다시 고르라 함(누름 없이 막힌 창은 페이지 쪽 가짜가 흉내)
    const tok = 'tok' + (++G.seq); G.tokens[tok] = { sub: G.current, exp: Date.now() + 3600e3 };
    return { access_token: tok, token_type: 'Bearer', expires_in: 3599, scope: G.scope };
  };
  G.handle = async (route) => {
    const req = route.request(), url = new URL(req.url()), method = req.method();
    const json = (status, body) => route.fulfill({ status, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) });
    if (method === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' } });
    if (url.hostname === 'accounts.google.com' && url.pathname === '/gsi/client') {   // 가짜 구글 로그인 창(Google Identity Services): 창 대신 바로 토큰을 돌려줌(G.tok)
      return route.fulfill({ status: 200, contentType: 'text/javascript', body: 'window.google=window.google||{};google.accounts={oauth2:{initTokenClient:function(o){return{requestAccessToken:function(){if(navigator.userActivation&&!navigator.userActivation.isActive){setTimeout(function(){o.error_callback&&o.error_callback({type:"popup_failed_to_open"})},0);return}window.__fakeTok(o.prompt||"").then(function(r){if(r.type)o.error_callback&&o.error_callback(r);else o.callback(r)})}}}}};' });
    }
    if (url.hostname === 'accounts.google.com') {
      G.auths++;
      const q = url.searchParams, back = q.get('redirect_uri'), st = q.get('state');
      let hash;
      if (G.authFail && q.get('prompt') === 'none') hash = 'error=interaction_required&state=' + st;
      else { const tok = 'tok' + (++G.seq); G.tokens[tok] = { sub: G.current, exp: Date.now() + 3600e3 }; hash = 'access_token=' + tok + '&token_type=Bearer&expires_in=3599&scope=' + encodeURIComponent(G.scope) + '&state=' + st; }
      return route.fulfill({ status: 200, contentType: 'text/html', body: '<script>location.replace(' + JSON.stringify(back + '#' + hash) + ')</script>' });
    }
    if (url.hostname === 'oauth2.googleapis.com') return json(200, {});
    const tok = (req.headers()['authorization'] || '').replace('Bearer ', ''), T = G.tokens[tok];
    const name = url.pathname.includes('userinfo') ? 'userinfo' : url.pathname.startsWith('/upload') ? (method === 'POST' ? 'create' : 'write') : method === 'DELETE' ? 'delete' : url.searchParams.get('alt') === 'media' ? 'read' : /files\/[^/]+$/.test(url.pathname) ? 'meta' : 'list';
    G.calls.push(name);
    const fi = G.fail.findIndex(f => !f.name || f.name === name);
    if (fi >= 0) { const f = G.fail[fi]; if (--f.n <= 0) G.fail.splice(fi, 1); return f.status ? json(f.status, { error: { message: 'x', errors: [{ reason: 'backendError' }] } }) : route.abort('internetdisconnected'); }
    if (!T || T.revoked) return json(401, { error: { message: 'Invalid Credentials', errors: [{ reason: 'authError' }] } });
    const acc = G.accounts[T.sub];
    if (name === 'userinfo') return json(200, { sub: T.sub, email: acc.email });
    if (G.driveOff) return json(403, { error: { message: 'Google Drive API has not been used in project 1 before or it is disabled.', status: 'PERMISSION_DENIED', errors: [{ reason: 'accessNotConfigured' }] } });
    const id = (url.pathname.match(/files\/([^/]+)$/) || [])[1];
    const parse = () => { const b = req.postData() || '', bd = /boundary=(.+)$/.exec(req.headers()['content-type'])[1], parts = b.split('--' + bd).slice(1, -1).map(p => p.slice(p.indexOf('\r\n\r\n') + 4).replace(/\r\n$/, '')); return { meta: JSON.parse(parts[0]), content: parts[1] }; };
    if (name === 'list') return json(200, { files: acc.files.map(f => ({ id: f.id, name: f.name, appProperties: f.appProperties, createdTime: f.createdTime })) });
    if (name === 'create') { const p = parse(), f = { id: 'f' + (++G.seq), name: p.meta.name, appProperties: p.meta.appProperties || {}, content: p.content, createdTime: new Date().toISOString() }; acc.files.push(f); return json(200, { id: f.id, appProperties: f.appProperties }); }
    const f = acc.files.find(x => x.id === id);
    if (!f) return json(404, { error: { message: 'File not found', errors: [{ reason: 'notFound' }] } });
    if (name === 'meta') return json(200, { id: f.id, appProperties: f.appProperties, trashed: false });
    if (name === 'read') return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: f.content });
    if (name === 'write') { const p = parse(); f.appProperties = Object.assign({}, f.appProperties, p.meta.appProperties); f.content = p.content; return json(200, { id: f.id, appProperties: f.appProperties }); }
    if (name === 'delete') { acc.files.splice(acc.files.indexOf(f), 1); return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*' } }); }
    return json(400, {});
  };
  return G;
}
async function open(o) {
  o = o || {};
  const srv = o.server || await serve(), port = srv.address().port, base = 'http://127.0.0.1:' + port + '/hangcha/' + (o.rd ? 'suju/' : o.suju ? '.suju-old/' : ''),   // rd: 새 디자인(../suju/ = 배포되는 것, suju/new/ 도 같은 묶음). suju: 옛 디자인(../.suju-old/, 검사에만 남음 · 배포 안 됨). ( 수주와 같은 자료 · 저장 키). rd 를 주면 suju 도 같이 줄 것
    P = o.suju ? 'sj_' : 'hc_';   // suju: 신규 수주 앱(../suju/, 저장 키 sj_)
  const browser = o.browser || await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: o.viewport || { width: 1920, height: 1080 }, deviceScaleFactor: o.dsf || 1, hasTouch: !!o.touch, isMobile: !!o.touch, locale: 'ko-KR', timezoneId: 'Asia/Seoul', acceptDownloads: true });   // dsf: 사람에게 보여 줄 캡처는 2
  const G = o.google || fakeGoogle();
  await ctx.exposeFunction('__fakeTok', (prompt) => G.tok(prompt));
  await ctx.route(/https:\/\/(accounts\.google\.com|www\.googleapis\.com|oauth2\.googleapis\.com)\//, G.handle);
  if (!o.lazy) await ctx.addInitScript(() => { window.__apSync = 1; });
  if (!o.tkp) await ctx.addInitScript(() => { window.__tkpOff = 1; });
  if (o.seen !== false) await ctx.addInitScript(P => { try { if (!localStorage.getItem(P + 'seen')) localStorage.setItem(P + 'seen', '{"b":99999,"r":99999,"d":""}'); } catch (e) {} }, P);   // 수주 185: 열 때 한 번 뜨는 "새 버전으로 바뀌었어" 창은 그 검사(seen: false)에서만
  if (o.tn) await ctx.addInitScript(() => { window.__tnOn = 1; });   // 수주 143: 위 두 줄 탭은 꺼짐이 기본, 검사에서만 켬   // 수주 138: 위 두 줄 탭(67-topnav.js) 끔 = 예전 왼쪽 목록. 두 줄 탭 검사는 tn: true   // 수주 132: 오른쪽 할 일 판(66-tkp.js) 끔 = 예전 배치(카드 밑 Task 카드). 기존 검사는 이 배치 기준, 할 일 판 검사는 tkp: true
  if (o.fullMenu !== false) await ctx.addInitScript(() => { window.__fullMenu = 1; });   // 수주 130: 우클릭 메뉴에서 뺀 항목(종류 · 결과 · 플랜 B · 끝 · 지금 할 일 …)의 기능 검사용. 실제 메뉴는 검사 '수주 130'   // 관리표 P\u004f 줄 맞추기를 그리기 때 다 바로(화면 밖 줄 나중에 맞추기는 o.lazy 로 따로 검사)
  const page = await ctx.newPage(), errors = [];
  /* 수주 193: 올려야 뜨는 단추는 0.15초 뒤에 보이고, 지우는 단추는 거기서 0.25초 더 지나야 눌림(build.js hovWait · 28-press.js) → 검사도 사람처럼 "올리고 · 보고 · 누름" */
  { const LP = Object.getPrototypeOf(page.locator('body')); if (!LP.__hovWait) { LP.__hovWait = 1; const f = LP.hover; LP.hover = async function (...a) { await f.apply(this, a); await this.page().waitForTimeout(430); }; const PP = Object.getPrototypeOf(page), g = PP.hover; PP.hover = async function (...a) { await g.apply(this, a); await this.waitForTimeout(430); }; } }
  if (process.env.HC_TO) page.setDefaultTimeout(+process.env.HC_TO);
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  if (o.now) await page.clock.install({ time: new Date(o.now) });
  if (o.seed || o.doc || o.mode === 'local') {
    await page.goto(base + 'terms.html');
    await page.evaluate(([doc, mode, P, tab, ap]) => { if (doc) localStorage.setItem(P + 'doc:local', JSON.stringify(doc)); if (mode) localStorage.setItem(P + 'mode', JSON.stringify(mode)); if (tab) localStorage.setItem('sj_sjui', JSON.stringify(Object.assign({ tab: tab, pv: 1 }, ap))); }, [o.doc || (o.seed ? urgSeed(require('./seed')(o.seed, o.now ? new Date(o.now).getTime() : Date.now())) : null), o.login ? '' : 'local', P, o.suju ? (o.sjTab === undefined ? 'pan' : o.sjTab) : '', o.ap === true ? {} : o.ap ? o.ap : { apOff: true }]);   // 수주: 처음 탭 (기본 판). ap: true = 관리표 메인(실제 화면 기본), 없으면 옛 판만(옛 검사), 객체 = 관리표 + 그 값(apAll 등)
  }
  if (o.suju && o.touch && !o.pcv) { if (!(o.seed || o.doc || o.mode === 'local')) await page.goto(base + 'terms.html'); await page.evaluate(() => localStorage.setItem('hcpcv', '0')); }   // 수주 앱은 폰에서 늘 PC 버전(12/20). 옛 폰 배치 검사만 이 값으로 폰 배치를 봄. pcv: true = 실제처럼
  await page.goto(base);
  if (o.login) { await page.click('[data-a="login"]'); await page.waitForSelector('.hd'); await page.waitForTimeout(300); }
  const h = { page, ctx, browser, G, base, errors, srv,
    shot: async (name, opt) => { fs.mkdirSync(OUT, { recursive: true }); const f = path.join(OUT, name + '.png'); await page.screenshot(Object.assign({ path: f }, opt || {})); return f; },
    close: async () => { await browser.close(); srv.close(); },
    doc: () => page.evaluate((P) => { const m = JSON.parse(localStorage.getItem(P + 'mode') || '""'), a = JSON.parse(localStorage.getItem(P + 'auth') || '{}'); return JSON.parse(localStorage.getItem(P + 'doc:' + (m === 'google' && a.sub ? a.sub : 'local'))); }, P),
    remote: (sub) => { const f = G.accounts[sub || 'u1'].files[0]; return f ? JSON.parse(f.content) : null; } };
  return h;
}
module.exports = { open, serve, fakeGoogle };

// 앱 껍데기(화면 파일·글꼴·아이콘)만 저장해 두는 작은 일꾼. 자료는 여기 안 거쳐.
var C = 'sj-shell-v199r36';
var FILES = ['./', 'index.html', 'app.js?v=199r36', 'app.css?v=199r36', 'manifest.webmanifest', '../fonts/PretendardVariable.woff2', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(C).then(function (c) { return c.addAll(FILES); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  // 같은 주소를 쓰는 다른 앱의 저장분은 건드리지 않고, 이 앱의 옛 것만 지움
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return (k.indexOf('sj-shell-') === 0 || k.indexOf('suju-shell-') === 0) && k !== C; }).map(function (k) { return caches.delete(k); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return;
  /* 제 범위 안에 사는 다른 앱(수주 보드 suju/ · 새 디자인 new/)의 파일은 안 받음: 그 앱 일꾼이 아직 없을 때 받은 파일을 제 저장분에 넣어 두면, 그 앱이 올라간 뒤에도 인터넷이 끊길 때 옛 판이 다시 떴음 */
  var sc = new URL(self.registration.scope).pathname;
  if (u.pathname.indexOf(sc + 'new/') === 0 || u.pathname.indexOf(sc + 'suju/') === 0) return;
  var page = e.request.mode === 'navigate' || /\/(index\.html)?$/.test(u.pathname);
  e.respondWith(fetch(page ? new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }) : e.request).then(function (r) {
    if (r && r.ok) { var cp = r.clone(); caches.open(C).then(function (c) { c.put(/\/ver(sion)?\.json$/.test(u.pathname) ? u.origin + u.pathname : e.request, cp); }); }
    return r;
  }).catch(function () { return caches.open(C).then(function (c) { return c.match(e.request, { ignoreSearch: page || /\/ver(sion)?\.json$/.test(u.pathname) }).then(function (m) { return m || c.match('index.html'); }); }); }));   // 제 저장분에서만 찾음(전체에서 찾으면 다른 앱 일꾼이 넣어 둔 옛 파일이 먼저 잡힘)
});

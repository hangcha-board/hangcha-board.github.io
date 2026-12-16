// 신규 수주 관리: 화면 파일만 저장(인터넷 끊겨도 열리게). 자료는 여기 안 거침.
var C='suju-shell-v2';var FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(FILES)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('suju-shell-')===0&&k!==C}).map(function(k){return caches.delete(k)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET'||u.pathname.indexOf('/suju/')!==0)return;
var page=e.request.mode==='navigate';
e.respondWith(fetch(page?new Request(u.origin+u.pathname,{cache:'no-cache'}):e.request).then(function(r){if(r&&r.ok){var cp=r.clone();caches.open(C).then(function(c){c.put(page?'./':e.request,cp)})}return r}).catch(function(){return caches.match(page?'./':e.request,{ignoreSearch:true}).then(function(m){return m||caches.match('index.html')})}))});

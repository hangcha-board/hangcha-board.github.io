{
const ST=[['RFQ','사양(ERS) 받고 견적 요청'],['사양 검토·견적','사양서·비교표·견적서'],['PO','주문서 → 수주보고서'],['설계·제작','도면·FDS, 공장 제작'],['출하 검사·출하','출하 전 검사·운송장'],['운송·도착','통관, 수령 확인(POD)'],['설치 준비','날짜·인원·출입·매뉴얼'],['설치·시운전','반입·배관·전기·첫 운전'],['검수 완료','고객사 확인, 대금']];
const N=i=>(i+1)+'.';
const BUILD=9;   /* 올릴 때마다 +1, route/ver.json 의 build 도 같이. NOTES 에 그 버전 바뀐 것 */
const NOTES={1:['노선도 웹앱 첫 판: 구글 로그인 · 내 드라이브에 저장 · 전체 노선도 / 건 화면 탭','기한을 누르면 달력','글씨 전체 1px 키움'],
 2:['맨 위 입력창을 눈에 띄게','설정은 오른쪽 위 톱니 하나로(로그인 · 로그아웃 · 저장 상태 · 가져오기 · 내보내기)'],
 3:['기한 달력이 누른 버튼 바로 아래 작게 뜸'],
 4:['1~5 / 6~9 버튼이 눌러도 · 건을 바꿔도 제자리. 숨은 쪽 숫자는 버튼 오른쪽 칸에'],
 5:['카드마다 오른쪽 아래 구석에 작성일(처음 적은 날). 고쳐도 안 바뀜, 누르면 기준일 바꾸기','새 버전 알림: 쓰는 중엔 창 없이 톱니에 작은 점, 다음에 열 때 저절로 바뀜, 바뀐 내역은 하루 한 번만','톱니 맨 아래에 버전 번호 · 업데이트 내역'],
 6:['앱 안의 안내 · 알림 · 업데이트 창 문구를 모두 존댓말로'],
 7:['작성일을 카드 오른쪽 위로(제목 첫 줄과 나란히), 글씨도 읽히게','카드 지우기 ✕ 는 카드 모서리에 떠서 작성일을 안 가림'],
 8:['작성일을 조금 더 위로: 글자 윗선을 체크 칸 윗선에 맞춤'],
 9:['왼쪽 목록을 수주 보드 왼쪽 목록과 똑같이: 업체 > PO > 항차, 접기 · 폭 끌기 · 방향키까지. 수주 보드에 있는 업체와 PO가 그대로 뜸','업체를 누르면 그 업체 PO들의 노선도, PO를 누르면 그 PO의 노선도','전에 만든 노선도는 목록 맨 위에 있음. PO에 잇기를 누르고 PO를 고르면 그 PO 노선도가 됨(PO 번호가 적혀 있으면 저절로 이어짐)']};
const LAB={me:'내 차례',in:'사내 대기',cu:'고객 대기'};

const SEED={v:1,sel:'',cases:[],tasks:[]};
let view='all';try{view=localStorage.getItem('sr_view')||'all'}catch(e){}
let S, pg=1, flash=-1, edit=null, undo=[];
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const uid=()=>Date.now()*100+Math.floor(Math.random()*100);
const CID='834578695151-gafmlsms6nje66428kmftb45q2pvcpno.apps.googleusercontent.com';
const SCOPES='https://www.googleapis.com/auth/drive.appdata https://www.googleapis.com/auth/userinfo.email';
const FN='suju-route.json',DRIVE='https://www.googleapis.com/drive/v3/files',UPLOAD='https://www.googleapis.com/upload/drive/v3/files';
let A=LS.get('sr_auth',{})||{};
const dk=()=>'sr_doc:'+(A.sub||''),bk=()=>'sr_base:'+(A.sub||''),fk=()=>'sr_fid:'+(A.sub||'');
const okDoc=d=>d&&Array.isArray(d.cases)&&Array.isArray(d.tasks);
S=LS.get(dk(),null);if(!okDoc(S))S=JSON.parse(JSON.stringify(SEED));
let dirty=false,pend=LS.get('sr_pend:'+(A.sub||''),false),busy=false,again=false,wt=0,SY='',lsOK=true;
const signed=()=>!!A.sub;
const tokOK=()=>!!A.token&&Date.now()<(A.exp||0)-60000;
const setSt=m=>{SY=m;const e=document.getElementById('sv');if(!e)return;e.dataset.m=m;if(m==='ok')railPull();
 e.textContent={ok:'저장됨 · 구글 드라이브',busy:'저장 중…',wait:'저장 대기 · 아무 곳이나 누르면 다시 연결',err:'드라이브 저장 실패 · 이 PC엔 저장됨',local:'로그인 안 함 · 이 PC 브라우저에만 저장',none:'저장 안 됨 · 이 창 닫으면 사라짐',auth:'구글 연결 끊김 · 다시 로그인 필요'}[m]||'';paintAcct()};
function paintAcct(){const g=document.getElementById('gear');if(!g)return;g.classList.toggle('bad',/^(err|auth|none)$/.test(SY));g.classList.toggle('new',vNew()&&!/^(err|auth|none)$/.test(SY));
 const m=document.getElementById('gmenu');if(!m)return;
 m.innerHTML=`<div class="gst ${/^(err|auth|none)$/.test(SY)?'bad':''}">${esc(document.getElementById('sv')?document.getElementById('sv').textContent:'')}</div>`+
  (signed()?`<div class="gem">${esc(A.email||'')}</div>${SY==='auth'?'<button class="gi strong" data-acc="relogin">다시 로그인</button>':''}`:'<button class="gi strong" data-acc="login">구글 로그인</button><div class="gnote">로그인하면 내 구글 드라이브에 저장되어 다른 PC에서도 볼 수 있습니다</div>')+
  '<div class="gsep"></div><button class="gi" data-acc="imp">가져오기 (파일)</button><button class="gi" data-acc="exp">내보내기 (파일로 저장)</button>'+
  (signed()?'<div class="gsep"></div><button class="gi" data-acc="logout">로그아웃</button>':'')+
  '<div class="gsep"></div><button class="gi" data-acc="vlog">업데이트 내역</button>'+(vNew()?`<button class="gi strong" data-acc="vgo">새 버전 ${VN.build} · 지금 바꾸기</button>`:'')+`<div class="gver">버전 ${BUILD}</div>`;
 m.querySelectorAll('[data-acc]').forEach(b=>b.onclick=()=>{const k=b.dataset.acc;closeGear();({login:()=>authGo('select_account','login'),relogin:()=>authGo('','login'),logout,imp:()=>$('#impf').click(),exp:()=>doExport(),vlog:()=>vLog(),vgo:()=>vGo()})[k]()})}
function closeGear(){const m=document.getElementById('gmenu');if(m)m.classList.remove('on')}
const save=()=>{if(dirty){S.at=Date.now();dirty=false;pend=true;LS.set('sr_pend:'+(A.sub||''),true);if(signed()){clearTimeout(wt);wt=setTimeout(syncNow,1200)}}
 lsOK=LS.set(dk(),S);if(!signed())setSt(lsOK?'local':'none')};
const snap=()=>{dirty=true;undo.push(JSON.stringify(S));if(undo.length>80)undo.shift()};
/* 세 갈래 합치기: 마지막으로 맞춘 판(B) 기준으로 이 PC(L)와 드라이브(R)에서 바뀐 것만 모음. 둘 다 바꾼 건 이 PC 쪽 */
function mergeList(B,L,R){const m=a=>new Map((a||[]).map(x=>[String(x.id),x])),bm=m(B),lm=m(L),rm=m(R),J=JSON.stringify,out=new Map();
 new Set([...lm.keys(),...rm.keys(),...bm.keys()]).forEach(k=>{const b=bm.get(k),l=lm.get(k),r=rm.get(k);let v;
  if(b){const lc=!l||J(l)!==J(b),rc=!r||J(r)!==J(b);
   if(!l&&!r)v=null;else if(!l)v=rc?r:null;else if(!r)v=lc?l:null;else v=lc?l:r}
  else v=l||r;
  if(v)out.set(k,v)});
 const ids=a=>(a||[]).map(x=>String(x.id)).filter(k=>out.has(k)),bo=ids(B),lo=ids(L),ro=ids(R);
 const lOrd=lo.filter(k=>bm.has(k)).join(),bOrd=bo.filter(k=>lm.has(k)).join();
 const first=lOrd!==bOrd?lo:ro,second=lOrd!==bOrd?ro:lo,order=[...first];
 second.forEach((k,i)=>{if(order.includes(k))return;const prev=second.slice(0,i).reverse().find(p=>order.includes(p));order.splice(prev?order.indexOf(prev)+1:order.length,0,k)});
 out.forEach((v,k)=>{if(!order.includes(k))order.push(k)});
 return order.map(k=>out.get(k))}
function merge3(B,L,R){if(!okDoc(R))return L;if(!okDoc(B))B={cases:[],tasks:[]};
 return {v:1,sel:L.sel,at:Math.max(L.at||0,R.at||0),cases:mergeList(B.cases,L.cases,R.cases),tasks:mergeList(B.tasks,L.tasks,R.tasks)}}
const pure=d=>JSON.stringify({cases:d.cases,tasks:d.tasks});
function gapi(url,opt){opt=opt||{};opt.headers=Object.assign({Authorization:'Bearer '+A.token},opt.headers||{});
 return fetch(url,opt).then(r=>{if(r.ok)return r.status===204?null:r.json();throw {status:r.status}},e=>{throw e&&e.status?e:{net:true}})}
function mp(meta,body){const b='sr'+uid();return {type:'multipart/related; boundary='+b,body:'--'+b+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify(meta)+'\r\n--'+b+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+body+'\r\n--'+b+'--'}}
function findFile(){const fid=LS.get(fk(),'');
 const list=()=>gapi(DRIVE+'?spaces=appDataFolder&pageSize=10&orderBy=createdTime&fields=files(id)&q='+encodeURIComponent("name = '"+FN+"' and trashed = false")).then(j=>{const f=(j.files||[])[0];return f?f.id:''});
 if(!fid)return list();return gapi(DRIVE+'/'+fid+'?fields=id,trashed').then(m=>m.trashed?list():m.id,e=>{if(e.status===404)return list();throw e})}
function syncNow(){if(!signed())return;if(busy){again=true;return}
 if(!tokOK()){setSt(A.fail?'auth':'wait');return}
 busy=true;again=false;if(pend)setSt('busy');
 const sub=A.sub,sent=JSON.stringify(S);
 findFile().then(fid=>{if(A.sub!==sub)throw {stale:true};
  return (fid?gapi(DRIVE+'/'+fid+'?alt=media').then(R=>[fid,R]):Promise.resolve(['',null]))})
 .then(([fid,R])=>{if(A.sub!==sub)throw {stale:true};
  const B=LS.get(bk(),null),L=JSON.parse(sent),M=merge3(B,L,R);
  if(okDoc(R)&&pure(M)!==pure(S)&&JSON.stringify(S)===sent){const sel=S.sel;S=M;S.sel=sel;if(!S.cases.some(c=>c.id===S.sel)&&S.cases[0])S.sel=S.cases[0].id;LS.set(dk(),S);edit=null;render()}
  const need=!okDoc(R)||pure(M)!==pure(R);
  const done=()=>{LS.set(bk(),{cases:M.cases,tasks:M.tasks});LS.set(fk(),fid);if(JSON.stringify(S)===sent||pure(S)===pure(M)){pend=false;LS.set('sr_pend:'+sub,false)}setSt('ok')};
  if(!need){done();return}
  const body=JSON.stringify({app:'suju-route',v:1,at:M.at||Date.now(),cases:M.cases,tasks:M.tasks});
  if(fid){const m=mp({},body);return gapi(UPLOAD+'/'+fid+'?uploadType=multipart&fields=id',{method:'PATCH',headers:{'Content-Type':m.type},body:m.body}).then(done)}
  const m=mp({name:FN,parents:['appDataFolder']},body);
  return gapi(UPLOAD+'?uploadType=multipart&fields=id',{method:'POST',headers:{'Content-Type':m.type},body:m.body}).then(f=>{fid=f.id;done()})})
 .catch(e=>{if(e&&e.stale)return;if(e&&(e.status===401||e.status===403)){A.token='';LS.set('sr_auth',A);setSt('wait')}else setSt('err');setTimeout(()=>{if(pend)syncNow()},30000)})
 .finally(()=>{busy=false;if(again||(pend&&SY==='ok'&&JSON.stringify(S)!==sent))setTimeout(syncNow,300)})}
/* 구글 로그인: 수주 보드와 같은 팝업 방식(Google Identity Services 토큰 창) */
const gisReady=()=>!!(window.google&&google.accounts&&google.accounts.oauth2);
function gisLoad(cb){if(gisReady()){cb&&cb(true);return}let s=document.querySelector('script[data-gis]');
 if(!s){s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.dataset.gis='1';document.head.appendChild(s)}
 if(cb){s.addEventListener('load',()=>cb(gisReady()));s.addEventListener('error',()=>cb(false))}}
function authGo(prompt,mark){const go=ok=>{if(!ok){if(mark==='login')toastMsg('구글에 연결되지 않습니다. 인터넷 연결을 확인해 주세요');return}
  const o={client_id:CID,scope:SCOPES,include_granted_scopes:true,prompt:prompt||'',
   callback:r=>{if(r&&r.access_token&&google.accounts.oauth2.hasGrantedAllScopes(r,'https://www.googleapis.com/auth/drive.appdata'))gotToken(r);else{if(mark==='login')toastMsg(r&&r.access_token?'드라이브 저장 허용에 체크해 주세요':'로그인되지 않았습니다');if(r&&r.access_token&&mark!=='login'){}}},
   error_callback:e=>{if(mark==='login')toastMsg(e&&e.type==='popup_failed_to_open'?'팝업이 차단되었습니다. 주소창 오른쪽에서 팝업을 허용해 주세요':'로그인 창이 닫혔습니다');else if(signed()){A.fail=1;LS.set('sr_auth',A);setSt('auth')}}};
  if(A.email&&mark!=='login')o.login_hint=A.email;
  try{google.accounts.oauth2.initTokenClient(o).requestAccessToken()}catch(x){}};
 gisReady()?go(true):gisLoad(go)}
function gotToken(r){const tok=r.access_token,exp=Date.now()+(+r.expires_in||3600)*1000;
 fetch('https://www.googleapis.com/oauth2/v3/userinfo',{headers:{Authorization:'Bearer '+tok}}).then(x=>x.json()).then(u=>{
  if(!u||!u.sub){toastMsg('계정 정보를 받지 못했습니다');return}
  const was=A.sub;
  if(was&&was!==u.sub){A={}}
  if(!was||was!==u.sub){const outDoc=LS.get('sr_doc:',null),acc=LS.get('sr_doc:'+u.sub,null);
   A={sub:u.sub,email:u.email||'',token:tok,exp};LS.set('sr_auth',A);
   S=okDoc(acc)?acc:JSON.parse(JSON.stringify(SEED));
   if(okDoc(outDoc)&&(outDoc.cases.length||outDoc.tasks.length)){S.cases=S.cases.concat(outDoc.cases.filter(c=>!S.cases.some(x=>x.id===c.id)));S.tasks=S.tasks.concat(outDoc.tasks.filter(t=>!S.tasks.some(x=>String(x.id)===String(t.id))));LS.del('sr_doc:');LS.del('sr_pend:');pend=true;LS.set('sr_pend:'+u.sub,true)}
   else pend=LS.get('sr_pend:'+u.sub,false);
   if(!S.cases.some(c=>c.id===S.sel))S.sel=S.cases[0]?S.cases[0].id:'';
   LS.set(dk(),S);undo=[];edit=null;render()}
  else{A.token=tok;A.exp=exp;A.fail=0;A.email=u.email||A.email;LS.set('sr_auth',A)}
  setSt('busy');syncNow()}).catch(()=>toastMsg('구글에 연결되지 않습니다'))}
function logout(){if(pend&&!confirmLeave())return;const t=A.token,sub=A.sub;
 LS.del('sr_doc:'+sub);LS.del('sr_base:'+sub);LS.del('sr_fid:'+sub);LS.del('sr_pend:'+sub);LS.del('sr_rail:'+sub);
 A={};LS.set('sr_auth',A);
 if(t){try{fetch('https://oauth2.googleapis.com/revoke?token='+encodeURIComponent(t),{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'}}).catch(()=>{})}catch(e){}}
 S=LS.get(dk(),null);if(!okDoc(S))S=JSON.parse(JSON.stringify(SEED));pend=false;undo=[];edit=null;render();setSt(lsOK?'local':'none')}
let leaveAsk=0;function confirmLeave(){if(Date.now()-leaveAsk<4000)return true;leaveAsk=Date.now();toastMsg('아직 드라이브에 올리지 못한 내용이 있습니다. 그래도 로그아웃하려면 한 번 더 눌러 주세요');return false}
/* 토큰은 1시간마다 끝남: 누름 없이 창을 못 여니, 다음 클릭 때 조용히 다시 받음 */
document.addEventListener('pointerdown',e=>{if(!signed()||tokOK()||A.fail||!gisReady()||e.button>0)return;
 const t=e.target;if(t&&t.closest&&t.closest('input,textarea,[contenteditable],[data-acc]'))return;
 if(Date.now()-(LS.get('sr_silent',0))<60000)return;LS.set('sr_silent',Date.now());authGo('none','none')},true);
addEventListener('focus',()=>{if(signed()&&tokOK())syncNow()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&signed()&&tokOK())syncNow()});
addEventListener('beforeunload',e=>{if(signed()&&pend&&!window.__vgo){e.preventDefault();e.returnValue=''}});
let toastT=0;function toastMsg(m){let e=document.getElementById('toast');if(!e)return;e.textContent=m;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),3500)}
const $=q=>document.querySelector(q);
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C=()=>S.cases.find(c=>c.id===S.sel)||(/^sj:/.test(S.sel||'')?caseFor(S.sel.slice(3))||virt(S.sel.slice(3)):null)||S.cases[0];
/* ───────── 왼쪽 목록 = 수주 보드 목록(rail.js). 자료는 읽기만 ─────────
 * PO 노선도 = cases 한 줄에 ref(수주 보드 PO id). PO 를 처음 쓸 때 id 'sj:'+ref 로 만듦 → 기기 둘이 따로 만들어도 같은 id 라 합쳐짐.
 * 전에 만든 것(ref 없음)은 'PO에 안 이은 노선도'에 두고, 사람이 PO 에 이음. 글에 그 PO 번호가 있으면 저절로 이음(풀면 nolink = 다시 안 이음) */
let RL={cos:[]},PX=new Map(),RD=null,rlFor=null,selCo='',selLot='',pick='',rdAt=0,rdRev='';
let slOpen=LS.get('sr_open',null)||(LS.get('sj_ui',null)||{}).railOpen||{},slSec=LS.get('sr_sec',null)||{};
const sjKey=()=>{if(A.sub)return 'sj_doc:'+A.sub;const a=LS.get('sj_auth',{})||{};return LS.get('sj_mode','')==='google'&&a.sub?'sj_doc:'+a.sub:'sj_doc:local'};
function railLoad(){rlFor=A.sub||'';const k='sr_rail:'+rlFor,was=LS.get(k,null);let R=null;
 try{const D=[LS.get(sjKey(),null),RD&&RD.sub===rlFor?RD.d:null].filter(d=>d&&Array.isArray(d.companies));if(D.length)R=SL.model(D)}catch(e){}
 if(R&&JSON.stringify(R)!==JSON.stringify(was))LS.set(k,R);
 RL=R||(was&&Array.isArray(was.cos)?was:{cos:[]});PX=new Map();RL.cos.forEach(co=>co.p.concat(co.s).forEach(p=>PX.set(p.id,{p,co})))}
/* 다른 PC 에서 고친 수주 보드 자료: 같은 구글 앱 폴더의 suju-board.json 을 읽음(바뀌었을 때만 통째로) */
function railPull(){if(!signed()||!tokOK()||Date.now()-rdAt<15000)return;rdAt=Date.now();const sub=A.sub;
 gapi(DRIVE+'?spaces=appDataFolder&pageSize=5&orderBy=createdTime&fields=files(id,modifiedTime)&q='+encodeURIComponent("name = 'suju-board.json' and trashed = false")).then(j=>{const f=(j.files||[])[0],r=f&&sub+f.id+f.modifiedTime;if(!f||r===rdRev)return;
  return gapi(DRIVE+'/'+f.id+'?alt=media').then(d=>{if(A.sub!==sub)return;rdRev=r;RD={sub,d};railNew()})}).catch(()=>{})}
function railNew(){const was=JSON.stringify(RL);railLoad();if(JSON.stringify(RL)===was)return;if(vDirty()||dragging)sideR();else render()}
const refOf=c=>c&&c.ref?PX.get(c.ref):null;
const caseFor=po=>S.cases.find(c=>c.ref===po);
const virt=po=>{const r=PX.get(po);return r?{id:'sj:'+po,ref:po,n:r.co.n+' · '+SL.poT(r.p),s:SL.poS(r.p),cur:r.p.rfq?0:2,notes:{}}:null};
const nm=c=>{const r=refOf(c);return r?r.co.n+' · '+SL.poT(r.p):c.n},sb=c=>{const r=refOf(c);return r?SL.poS(r.p):c.s||''};
const nb=t=>esc(t).split(' ').map(x=>/-/.test(x)?`<span class="nb">${x}</span>`:x).join(' ');   // MX-100 이 줄표에서 안 꺾이게
const real=()=>{const c=C();if(c&&!S.cases.includes(c)){S.cases.push(c);S.sel=c.id}return c};
/* 저절로 잇기: 글에 그 PO 번호가 있는 노선도가 딱 하나일 때만(둘이면 항차별로 나눠 쓴 것일 수 있어 그대로 두고 사람이 이음)
 * + 같은 PO 에 이은 것이 둘이면 하나로(할 일 · 기록은 모두 남김) */
function tidy(){const K=v=>String(v||'').toUpperCase().replace(/[^0-9A-Z]/g,'');
 const hit={};S.cases.forEach(c=>{if(c.ref||c.nolink)return;const t=K(c.n+' '+(c.s||'')),L=[...PX.values()].filter(r=>!r.p.rfq&&K(r.p.t).length>5&&t.includes(K(r.p.t)));if(L.length===1)(hit[L[0].p.id]=hit[L[0].p.id]||[]).push(c)});
 Object.entries(hit).forEach(([po,L])=>{if(L.length===1&&!caseFor(po)){L[0].ref=po;dirty=true}});
 const by={};S.cases.forEach(c=>{if(c.ref)(by[c.ref]=by[c.ref]||[]).push(c)});
 Object.values(by).forEach(L=>{if(L.length<2)return;L.sort((a,b)=>/^sj:/.test(a.id)-/^sj:/.test(b.id)||(a.id<b.id?-1:1));const k=L[0];
  L.slice(1).forEach(c=>{S.tasks.forEach(t=>{if(t.c===c.id)t.c=k.id});Object.entries(c.notes||{}).forEach(([i,a])=>{k.notes=k.notes||{};k.notes[i]=(k.notes[i]||[]).concat((a||[]).filter(x=>!(k.notes[i]||[]).includes(x)))});if(S.sel===c.id)S.sel=k.id});
  S.cases=S.cases.filter(c=>c===k||!L.includes(c));dirty=true});
 S.tasks.forEach(t=>{if(!/^sj:/.test(t.c)||S.cases.some(c=>c.id===t.c))return;const po=t.c.slice(3),c=caseFor(po)||virt(po);if(!c)return;if(!S.cases.includes(c))S.cases.push(c);if(t.c!==c.id)t.c=c.id;dirty=true})}
const poList=()=>RL.cos.flatMap(co=>co.p.concat(co.s));
const now=new Date();const NEXTW=(()=>{const d=new Date(now);do{d.setDate(d.getDate()+1)}while(d.getDay()===0||d.getDay()===6);return d})();
const dv=s=>{const q=String(s||'').match(/^(\d{4})-(\d{2})-(\d{2})/);if(q)return new Date(+q[1],+q[2]-1,+q[3]);const m=String(s||'').match(/^(\d{1,2})\/(\d{1,2})/);if(!m)return null;let y=now.getFullYear();const d=new Date(y,+m[1]-1,+m[2]);if(d-now<-1000*86400*120)d.setFullYear(y+1);return d};
const p2=n=>String(n).padStart(2,'0');const iso=d=>d?d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()):'';
const wk=d=>'일월화수목금토'[d.getDay()];
const dueTxt=s=>{const d=dv(s);return d?`${d.getMonth()+1}/${d.getDate()}(${wk(d)})`:s};
const urgent=s=>{const d=dv(s);return d&&d<=NEXTW};
const open=id=>S.tasks.filter(t=>t.c===id&&!t.dn);
function chips(list){const o={me:0,in:0,cu:0};list.forEach(t=>o[t.w]++);const u=list.filter(t=>t.w==='me'&&urgent(t.due)).length;
 return Object.entries(o).filter(e=>e[1]).map(([k,v])=>`<span class="tg ${k==='me'?'me':''}">${({me:'나',in:'사내',cu:'고객'})[k]} ${v}</span>`).join('')+(u?`<span class="tg ur">급함 ${u}</span>`:'')}
function sideR(){const c=view==='case'?C():null,r=refOf(c);
 $('#cases').innerHTML=SL.html(RL,{all:view==='all'&&!selCo,co:view==='all'?selCo:r?r.co.id:'',po:r?c.ref:'',lot:r&&selLot&&r.p.l.some(l=>l.id===selLot)?selLot:'',cur:c&&!r?c.id:'',open:slOpen,sec:slSec,pick:pick&&S.cases.some(x=>x.id===pick)?S.cases.find(x=>x.id===pick).n:'',
  cnt:po=>{const x=caseFor(po);return x?open(x.id).length:0},
  own:S.cases.filter(x=>!refOf(x)).map(x=>({id:x.id,n:x.n,s:[x.s,x.ref&&RL.cos.length?'수주 보드 목록에 없음':''].filter(Boolean).join(' · '),c:open(x.id).length,link:RL.cos.length>0})),
  wait:signed()?'수주 보드 목록을 불러오는 중입니다. 계속 안 뜨면 <a href="../suju/" target="suju">수주 보드</a>를 한 번 열어 주세요.':'오른쪽 위 톱니에서 구글 로그인을 하면 <a href="../suju/" target="suju">수주 보드</a>의 업체 · PO가 여기에 그대로 뜹니다.'})}
/* 목록 누르기 */
function goCase(id,lot){S.sel=id;selLot=lot||'';const c=C(),r=refOf(c);if(r)slOpen[r.co.id]=1;view='case';pg=c&&c.cur>4?1:0;edit=null;render();$('#qa').focus({preventScroll:true})}
function slSave(){LS.set('sr_open',slOpen);LS.set('sr_sec',slSec)}
function slFold(){const d=document.documentElement,on=d.classList.toggle('sloff');d.classList.remove('slpk');LS.set('sr_sloff',on?1:0);slHold=on&&$('.sl').matches(':hover')}
let slHold=false,slT=0,slKey=false;
$('.sl').addEventListener('click',ev=>{const q=a=>ev.target.closest('['+a+']'),v=(e,a)=>e.getAttribute(a);let e;
 if(ev.target.closest('a'))return;
 if(q('data-side')||ev.target.closest('.sl-gp')){slFold();return}
 if(q('data-unpick')){pick='';sideR();return}
 if(e=q('data-cdel')){snap();const id=v(e,'data-cdel');S.cases=S.cases.filter(c=>c.id!==id);S.tasks=S.tasks.filter(t=>t.c!==id);if(pick===id)pick='';if(S.sel===id)S.sel=S.cases[0]?S.cases[0].id:'';render();return}
 if(e=q('data-link')){pick=v(e,'data-link');RL.cos.forEach(co=>{slOpen[co.id]=1});slSec={};sideR();$('.sl-sc').scrollTop=0;return}
 if(e=q('data-sec')){const k=v(e,'data-sec');if(slSec[k])delete slSec[k];else slSec[k]=1;slSave();sideR();return}
 if(e=q('data-fold')){const k=v(e,'data-fold');if(slOpen[k])delete slOpen[k];else slOpen[k]=1;slSave();sideR();return}
 if(q('data-all')){view='all';selCo='';edit=null;render();return}
 if(e=q('data-co')){const k=v(e,'data-co');if(view==='all'&&selCo===k){if(slOpen[k])delete slOpen[k];else slOpen[k]=1;slSave();sideR();return}slOpen[k]=1;slSave();view='all';selCo=k;edit=null;render();return}
 if(e=q('data-po')){const po=v(e,'data-po');if(pick){snap();const c=S.cases.find(x=>x.id===pick);pick='';if(c){const had=caseFor(po);c.ref=po;delete c.nolink;tidy();goCase((caseFor(po)||c).id);toastMsg(nm(C())+(had?'에 있던 노선도와 하나로 합쳤습니다':'에 이었습니다')+'. 되돌리기 Ctrl+Z')}return}
  goCase((caseFor(po)||virt(po)).id,v(e,'data-lot'));slSave();return}
 if(e=q('data-own'))goCase(v(e,'data-own'))});
/* 방향키(수주 보드와 같음): 목록을 누른 뒤 ↑ ↓ 위 · 아래 줄, → 펼치기, ← 접기 · 윗줄. 맨 위 입력 칸이 비어 있으면 커서가 거기 있어도 됨 */
addEventListener('pointerdown',e=>{slKey=!!(e.target.closest&&e.target.closest('.sl'))},true);
addEventListener('keydown',ev=>{if((ev.ctrlKey||ev.metaKey)&&!ev.altKey&&!ev.shiftKey&&(ev.code==='Backslash'||ev.key==='\\'||ev.key==='₩')){ev.preventDefault();slFold();return}
 if(ev.key==='Escape'&&pick){pick='';sideR();return}
 const a=document.activeElement,inp=a&&(a.isContentEditable||/^(INPUT|TEXTAREA)$/.test(a.tagName));
 if((ev.key==='Enter'||ev.key===' ')&&a&&a.dataset&&a.dataset.own){ev.preventDefault();a.click();return}
 if(!/^Arrow(Up|Down|Left|Right)$/.test(ev.key)||ev.altKey||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.isComposing)return;
 if(inp&&!(a.id==='qa'&&!a.value))return;if(!slKey&&!(a&&a.closest&&a.closest('.sl')))return;if(document.getElementById('vbox')||(DP&&DP.el.classList.contains('on')))return;
 const R=[...document.querySelectorAll('.sl :is(.sl-all,.sl-cb,.sl-p,.sl-l)')],cu=R.find(x=>x.classList.contains('cur'))||R.find(x=>x.classList.contains('on'))||R[0],i=R.indexOf(cu);if(!cu)return;ev.preventDefault();
 const go=x=>{if(!x||x===cu)return;x.click();const n=$('.sl :is(.cur,.on)');if(n)n.scrollIntoView({block:'nearest'})},co=cu.dataset.co;
 if(ev.key==='ArrowDown')go(R[i+1]);else if(ev.key==='ArrowUp')go(R[i-1]);
 else if(ev.key==='ArrowRight'){if(co&&!slOpen[co]){slOpen[co]=1;slSave();sideR()}else if(R[i+1]&&(co?R[i+1].classList.contains('sl-p'):cu.classList.contains('sl-p')&&R[i+1].classList.contains('sl-l')))go(R[i+1])}
 else if(co){if(slOpen[co]){delete slOpen[co];slSave();sideR()}}
 else if(cu.classList.contains('sl-l'))go(R.slice(0,i).reverse().find(x=>x.classList.contains('sl-p')));
 else if(cu.dataset.po)go(R.slice(0,i).reverse().find(x=>x.classList.contains('sl-cb')))});
/* 접은 목록: 왼쪽 띠에 마우스를 올리면 겹쳐 뜸. 오른쪽 끝을 끌면 폭, 두 번 누르면 처음 폭 */
{const d=document.documentElement,el=$('.sl');const w=LS.get('sr_slw',0);if(w)d.style.setProperty('--slw',w+'px');if(LS.get('sr_sloff',0))d.classList.add('sloff');
 el.addEventListener('mouseenter',()=>{clearTimeout(slT);if(!d.classList.contains('sloff')||slHold)return;slT=setTimeout(()=>d.classList.add('slpk'),120)});
 el.addEventListener('mouseleave',()=>{slHold=false;clearTimeout(slT);slT=setTimeout(()=>d.classList.remove('slpk'),220)});
 const rz=$('.sl-rz');rz.addEventListener('dblclick',()=>{d.style.removeProperty('--slw');LS.del('sr_slw')});
 rz.addEventListener('pointerdown',e=>{if(e.button>0)return;e.preventDefault();const x=e.clientX,w0=el.offsetWidth;let n=0;rz.setPointerCapture(e.pointerId);document.body.classList.add('slrz');
  const mv=v=>{n=Math.round(Math.max(180,Math.min(480,w0+v.clientX-x)));d.style.setProperty('--slw',n+'px')},up=()=>{rz.removeEventListener('pointermove',mv);rz.removeEventListener('pointerup',up);rz.removeEventListener('pointercancel',up);document.body.classList.remove('slrz');if(n)LS.set('sr_slw',n)};
  rz.addEventListener('pointermove',mv);rz.addEventListener('pointerup',up);rz.addEventListener('pointercancel',up)})}
let rlT=0;addEventListener('storage',e=>{if(e.key===sjKey()){clearTimeout(rlT);rlT=setTimeout(railNew,300)}});
setInterval(()=>{if(!document.hidden)railPull()},60000);
const ed=(id,f,v,cls,ph)=>edit&&edit.id===id&&edit.f===f?`<div class="${cls} ein" contenteditable="true" data-ef="${f}" data-eid="${id}">${esc(v)}</div>`:`<div class="${cls} ec" data-ef="${f}" data-eid="${id}">${v?esc(v):`<span class="ph2">${ph}</span>`}</div>`;
function tk(t){const ur=!t.dn&&t.w==='me'&&urgent(t.due);const c=t.dn?'#d0d0cc':(t.w==='me'?'#1f1f1f':'#b5b5b0');
 return `<div data-tk="${t.id}" class="tk ${t.dn?'dn':''} ${t.id===flash?'new':''}" style="border-left-color:${c}"><button class="del" data-del="${t.id}" title="지우기">✕</button><div class="lc"><div class="cb" data-d="${t.id}">${t.dn?'✓':''}</div><div class="hdl" data-h="${t.id}" title="끌어서 옮기기">≡</div></div><div>
 <div class="th">${ed(t.id,'t',t.t,'t','제목')}<span class="cd" data-cd="${t.id}" title="작성일 · 누르면 기준일 바꾸기">${esc(cdTxt(t.cd))}</span></div>${ed(t.id,'x',t.x,'x','상세 적기')}${ed(t.id,'nx',t.nx,'nx','→ 다음 행동')}
 <div class="ft"><span class="who ${t.w==='me'&&!t.dn?'me':''}" data-w="${t.id}">${t.dn?'끝':LAB[t.w]}</span>${(t.due?`<span class="due ${t.fx?'fx':''} ${ur?'ur':''}" data-du="${t.id}">${t.fx?'◆':'◇'} ${esc(dueTxt(t.due))}</span>`:(t.dn?'':`<span class="due empty" data-du="${t.id}">기한 +</span>`))}<span class="src">${esc(t.src||'')}</span></div></div></div>`}
function cdOf(t){const n=Number(t.id);return iso(n>1e14&&n<1e16?new Date(n/100):new Date())}
function cdTxt(v){const d=dv(v);return d?(d.getMonth()+1)+'/'+d.getDate():''}
const lotT=c=>{const r=refOf(c),l=r&&selLot&&r.p.l.find(x=>x.id===selLot);return l?l.n+' '+l.t+(l.d?' → '+l.d:'')+'  |  ':''};
function mainR(){const c=C();if(!c){$('#hd').innerHTML='<span class="s">왼쪽 목록에서 PO를 누르면 그 PO의 노선도가 열립니다</span>';$('#board').innerHTML='';$('#qato').innerHTML='';return}
 const ah=new Set(open(c.id).filter(t=>t.st>c.cur).map(t=>t.st));
 const kind=i=>i<c.cur?'f':(i===c.cur?'c':(ah.has(i)?'a':'t'));
 const PG=[[0,1,2,3,4],[5,6,7,8]],vis=PG[pg];
 const hid=open(c.id).filter(t=>!vis.includes(t.st));
 const btn=(p,l)=>`<button class="pgb ${pg===p?'on':''}" data-pg="${p}">${l}</button>`;
 $('#hd').innerHTML=`<span class="n">${esc(nm(c))}</span><span class="s">${esc(lotT(c)+sb(c))}</span>${c.ref&&!/^sj:/.test(c.id)?`<button class="unl" id="unl" title="원래 이름: ${esc(c.n)}">잇기 풀기</button>`:''}<span class="st">지금 ${N(c.cur)} ${ST[c.cur][0]}</span><span class="pgs">${btn(0,'◀ 1~5')}${btn(1,'6~9 ▶')}<span class="pgh" title="안 보이는 쪽에 남은 할 일">${hid.length?`<span class="pgl">${pg?'1~5':'6~9'}에</span><span class="pgc">${chips(hid)}</span>`:''}</span></span>`;
 $('#board').style.gridTemplateColumns=vis.map(i=>'minmax(0,'+({f:'.75fr',c:'1.5fr',a:'1.5fr',t:'1fr'})[kind(i)]+')').join(' ');
 let h='';vis.forEach(i=>{h+=`<div class="nd ${kind(i)} ${i===0?'first':''} ${i===8?'last':''}"><i>${i+1}</i></div>`});
 vis.forEach(i=>{const k=kind(i),s=ST[i];
  const bd=k==='f'?'<span class="bd f">끝</span>':k==='c'?'<span class="bd c">지금 여기</span>':k==='a'?'<span class="bd a">앞서 도는 일</span>':'';
  let b=`<div class="ch"><b>${N(i)} ${s[0]}</b><span>${s[1]}</span>${bd}${k!=='c'?`<button class="mk" data-cur="${i}">여기를 지금 역으로</button>`:'<button class="mk" style="visibility:hidden" tabindex="-1" aria-hidden="true">·</button>'}</div>`;
  const notes=(c.notes&&c.notes[i])||[];
  b+=notes.map((n,j)=>edit&&edit.id==='n'+i+'_'+j?`<div class="fact ein" contenteditable="true" data-note="${i}_${j}">${esc(n)}</div>`:`<div class="fact ec" data-note="${i}_${j}">${esc(n)}</div>`).join('');
  b+=`<button class="addn" data-addn="${i}">+ 기록</button>`;
  b+=S.tasks.filter(t=>t.c===c.id&&t.st===i).map(tk).join('');
  b+=`<label class="add">+<input data-a="${i}" placeholder="여기에 적고 Enter"></label>`;
  h+=`<div class="col ${k}" data-st="${i}">${b}</div>`});
 $('#board').innerHTML=h;
 $('#qato').innerHTML=`→ <b>${esc(nm(c))}</b> · ${N(c.cur)} ${ST[c.cur][0]}`}
function rpR(){const L=S.tasks.filter(t=>!t.dn&&S.cases.some(c=>c.id===t.c));
 const g={},ord=[];const key=t=>t.w==='me'?(t.due?'d:'+(iso(dv(t.due))||t.due):'d:') :(t.w==='in'?'w:in':'w:cu');
 L.forEach(t=>{const k=key(t);(g[k]=g[k]||[]).push(t)});
 const rank=k=>k==='w:in'?9.1e15:k==='w:cu'?9.2e15:k==='d:'?9e15:((dv(k.slice(2))||{getTime:()=>8.9e15}).getTime());
 $('#rp').innerHTML=Object.keys(g).sort((a,b)=>rank(a)-rank(b)).map(k=>{const me=k.startsWith('d:');const dd=k.slice(2);
  const lab=me?(dd?dueTxt(dd):'기한 없음'):(k==='w:in'?'사내 답 기다리는 것':'고객사·미국법인 답 기다리는 것');
  return `<div class="grp"><div class="gh"><span class="tg ${me?'me':''}">${me?'내 차례':(k==='w:in'?'사내':'고객')}</span><span style="${me&&urgent(dd)?'color:var(--me)':''}">${lab}</span><span class="c">${g[k].length}개</span></div>`+
  g[k].map(t=>{const c=S.cases.find(x=>x.id===t.c);return `<div class="ri" data-go="${t.c}" data-gst="${t.st}"><div class="cb" data-d="${t.id}"></div><div><div class="t">${esc(t.t)}</div><div class="cn">${esc(nm(c))} · ${N(t.st)} ${ST[t.st][0]}</div></div><div class="w">${me?'':esc(t.due?dueTxt(t.due):'')}</div></div>`}).join('')+'</div>'}).join('')||'<div class="note">안 끝난 일 없음</div>'}
function mapR(){const m=$('#map'),co=selCo&&RL.cos.find(x=>x.id===selCo),L=co?co.p.concat(co.s).map(p=>caseFor(p.id)||virt(p.id)):S.cases.filter(c=>!refOf(c)).concat(poList().map(p=>caseFor(p.id)).filter(Boolean));
 if(!L.length){m.innerHTML='<div class="note">'+(co?esc(co.n)+'에는 아직 PO가 없습니다.':RL.cos.length?'왼쪽 목록에서 PO를 누르고 할 일을 적으면 여기에 모입니다.':'오른쪽 위 톱니바퀴에서 구글 로그인을 하면 왼쪽에 수주 보드의 업체 · PO가 뜹니다. PO를 누르고 할 일을 적으면 여기에 모입니다.')+'</div>';return}
 let h='<div class="mrow mhead"><div class="mn">'+(co?esc(co.n):'PO')+'</div>'+ST.map((s,i)=>`<div class="ms"><b>${N(i)} ${s[0]}</b></div>`).join('')+'<div class="mr">남은 일</div></div>';
 L.forEach(c=>{const r=refOf(c),op=open(c.id);const ah=new Set(op.filter(t=>t.st>c.cur).map(t=>t.st));
  const nd=d=>{const ds=op.filter(t=>t.w==='me'&&t.due).map(t=>dv(t.due)).filter(Boolean).sort((a,b)=>a-b)[0];return ds};
  const nx=nd();
  h+=`<div class="mrow" data-mc="${c.id}"><div class="mn" data-mgo="${c.id}" data-mst="${c.cur}"><div class="n">${esc(r?SL.poT(r.p):c.n)}</div><div class="s">${nb((r&&!co?r.co.n+' · ':'')+sb(c))}</div><div class="now">지금 ${N(c.cur)} ${ST[c.cur][0]}</div></div>`;
  ST.forEach((s,i)=>{const k=i<c.cur?'f':(i===c.cur?'c':(ah.has(i)?'a':'t'));const L=op.filter(t=>t.st===i);
   const li=L.slice(0,4).map(t=>{const ur=t.w==='me'&&urgent(t.due);return `<div class="mt ${t.w==='me'?'me':''}">${esc(t.t)}${t.due?` <span class="md ${ur?'ur':''}">${esc(dueTxt(t.due))}</span>`:''}</div>`}).join('')+(L.length>4?`<div class="mt more">+${L.length-4}개 더</div>`:'');
   h+=`<div class="ms ${k} ${i===0?'first':''} ${i===8?'last':''}" data-mgo="${c.id}" data-mst="${i}"><div class="mline"><i>${i===c.cur?i+1:''}</i></div>${li}</div>`});
  h+=`<div class="mr"><div class="cnt">${chips(op)||'<span class="tg">없음</span>'}</div>${nx?`<div class="nx2 ${urgent(iso(nx))?'ur':''}">가장 빠른 기한 ${dueTxt(iso(nx))}</div>`:''}</div></div>`});
 m.innerHTML=h}
function viewR(){document.body.dataset.v=view;document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('on',b.dataset.view===view));try{localStorage.setItem('sr_view',view)}catch(e){}}
function render(){if(rlFor!==(A.sub||''))railLoad();tidy();S.tasks.forEach(t=>{if(!t.cd)t.cd=cdOf(t)});save();viewR();sideR();mainR();if(view==='all')mapR();rpR();bind();
 const e=document.querySelector('.ein');if(e){e.focus();const r=document.createRange();r.selectNodeContents(e);r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r)}
 const di=document.querySelector('[data-due]');if(di){di.focus();di.select()}}
const T=id=>S.tasks.find(x=>x.id==id);
function bind(){
 document.querySelectorAll('.ein').forEach(e=>e.addEventListener('paste',ev=>{ev.preventDefault();const t=(ev.clipboardData||window.clipboardData).getData('text/plain');document.execCommand('insertText',false,t)}));
 {const e=$('#unl');if(e)e.onclick=()=>{snap();const c=C();delete c.ref;c.nolink=1;render();toastMsg('이은 것을 풀었습니다. 목록 맨 위에 있습니다')}}
 document.querySelectorAll('[data-d]').forEach(e=>e.onclick=ev=>{ev.stopPropagation();snap();const t=T(e.dataset.d);t.dn=!t.dn;render()});
 document.querySelectorAll('[data-w]').forEach(e=>e.onclick=()=>{const t=T(e.dataset.w);if(t.dn)return;snap();t.w={me:'in',in:'cu',cu:'me'}[t.w];render()});
 document.querySelectorAll('[data-del]').forEach(e=>e.onclick=()=>{snap();S.tasks=S.tasks.filter(t=>t.id!=e.dataset.del);render()});
 document.querySelectorAll('[data-pg]').forEach(e=>e.onclick=()=>{pg=+e.dataset.pg;render()});
 document.querySelectorAll('[data-cur]').forEach(e=>e.onclick=()=>{snap();real().cur=+e.dataset.cur;render()});
 document.querySelectorAll('[data-view]').forEach(e=>e.onclick=()=>{view=e.dataset.view;selCo='';render()});
 document.querySelectorAll('[data-mgo]').forEach(e=>e.onclick=ev=>{ev.stopPropagation();S.sel=e.dataset.mgo;selLot='';pg=+e.dataset.mst<5?0:1;view='case';edit=null;render()});
 document.querySelectorAll('[data-go]').forEach(e=>e.onclick=()=>{S.sel=e.dataset.go;selLot='';pg=+e.dataset.gst<5?0:1;view='case';render()});
 document.querySelectorAll('#board .hdl').forEach(h=>{h.onpointerdown=armDrag;h.addEventListener('touchstart',e=>e.preventDefault(),{passive:false})});
 document.querySelectorAll('[data-du]').forEach(e=>e.onclick=ev=>{ev.stopPropagation();openDP(+e.dataset.du,e)});
 document.querySelectorAll('[data-cd]').forEach(e=>e.onclick=ev=>{ev.stopPropagation();openDP(+e.dataset.cd,e,'cd')});
 document.querySelectorAll('[data-due]').forEach(e=>{let done=false;const sv=()=>{if(done)return;done=true;const t=T(e.dataset.due);if(t.due!==e.value.trim()){snap();t.due=e.value.trim();t.fx=0}edit=null;render()};
  e.onkeydown=ev=>{if(ev.key==='Enter')sv();if(ev.key==='Escape'){done=true;edit=null;render()}};e.onblur=sv});
 document.querySelectorAll('.ec[data-eid]').forEach(e=>e.onclick=()=>{if(Date.now()-justDragged<300)return;edit={id:+e.dataset.eid,f:e.dataset.ef};render()});
 document.querySelectorAll('.ein[data-eid]').forEach(e=>{let done=false;const sv=()=>{if(done)return;done=true;const t=T(e.dataset.eid),f=e.dataset.ef,v=e.innerText.replace(/\n+$/,'').trim();
   if(f==='t'&&!v){edit=null;render();return}if(t[f]!==v){snap();t[f]=v}edit=null;render()};
  e.onkeydown=ev=>{if(ev.key==='Enter'&&!(ev.shiftKey&&e.dataset.ef!=='t')){ev.preventDefault();sv()}if(ev.key==='Escape'){done=true;edit=null;render()}};e.onblur=sv});
 document.querySelectorAll('.fact.ec').forEach(e=>e.onclick=()=>{edit={id:'n'+e.dataset.note};render()});
 document.querySelectorAll('.fact.ein').forEach(e=>{let done=false;const [i,j]=e.dataset.note.split('_').map(Number);const sv=()=>{if(done)return;done=true;const c=C();const v=e.innerText.trim();snap();
   if(!v)c.notes[i].splice(j,1);else c.notes[i][j]=v;edit=null;render()};
  e.onkeydown=ev=>{if(ev.key==='Enter'&&!ev.shiftKey){ev.preventDefault();sv()}if(ev.key==='Escape'){done=true;edit=null;render()}};e.onblur=sv});
 document.querySelectorAll('[data-addn]').forEach(e=>e.onclick=()=>{const c=real(),i=+e.dataset.addn;c.notes=c.notes||{};c.notes[i]=c.notes[i]||[];c.notes[i].push('');edit={id:'n'+i+'_'+(c.notes[i].length-1)};render()});
 document.querySelectorAll('[data-a]').forEach(e=>e.onkeydown=ev=>{if(ev.key==='Enter'&&e.value.trim()){add(e.value,+e.dataset.a);const st=e.dataset.a;render();document.querySelector(`[data-a="${st}"]`).focus()}});
}
function add(txt,st){if(!C())return;snap();const c=real();if(st===undefined)st=c.cur;const t={id:uid(),c:c.id,st,w:'me',t:txt.trim(),x:'',nx:'',due:'',fx:0,src:'',dn:false,cd:iso(new Date())};S.tasks.push(t);flash=t.id}
let justDragged=0,dragging=false;
function armDrag(ev){if(ev.button>0)return;ev.preventDefault();const card=ev.currentTarget.closest('.tk');startDrag(+card.dataset.tk,card,ev)}
function startDrag(id,card,ev){const r=card.getBoundingClientRect();
 const bd=$('#board');bd.style.gridTemplateColumns=[...bd.querySelectorAll('.col')].map(c=>c.getBoundingClientRect().width+'px').join(' ');
 const g=card.cloneNode(true);g.classList.add('ghost');g.style.width=r.width+'px';g.style.left=r.left+'px';g.style.top=r.top+'px';document.body.appendChild(g);
 const ph=document.createElement('div');ph.className='ph';ph.style.height=r.height+'px';card.replaceWith(ph);document.body.classList.add('drag');dragging=true;
 const dx=ev.clientX-r.left,dy=ev.clientY-r.top;
 const noScroll=e=>e.preventDefault();addEventListener('touchmove',noScroll,{passive:false});
 const mv=e=>{g.style.left=(e.clientX-dx)+'px';g.style.top=(e.clientY-dy)+'px';
  const col=[...document.querySelectorAll('#board .col')].find(c=>{const b=c.getBoundingClientRect();return e.clientX>=b.left&&e.clientX<=b.right});
  document.querySelectorAll('.col.dz').forEach(c=>c.classList.remove('dz'));if(!col)return;col.classList.add('dz');
  const cards=[...col.querySelectorAll('.tk')];const before=cards.find(c=>{const b=c.getBoundingClientRect();return e.clientY<b.top+b.height/2});
  const add=col.querySelector('.add');const tgt=before||add;
  if(ph.nextElementSibling===tgt&&ph.parentElement===col)return;
  const first=new Map(cards.map(c=>[c,c.getBoundingClientRect().top]));
  if(tgt)col.insertBefore(ph,tgt);else col.appendChild(ph);
  cards.forEach(c=>{const dy2=first.get(c)-c.getBoundingClientRect().top;if(dy2){c.style.transition='none';c.style.transform=`translateY(${dy2}px)`;requestAnimationFrame(()=>{c.style.transition='transform .15s ease';c.style.transform=''})}})};
 const up=e=>{const overCol=e&&e.clientX!==undefined&&[...document.querySelectorAll('#board .col')].some(c=>{const b=c.getBoundingClientRect();return e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top-60&&e.clientY<=Math.max(b.bottom,b.top+400)});removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);removeEventListener('touchmove',noScroll);g.remove();document.body.classList.remove('drag');dragging=false;
  justDragged=Date.now();const col=ph.parentElement;const t=T(id);
  if(overCol&&col&&col.classList.contains('col')){snap();t.st=+col.dataset.st;const nx=ph.nextElementSibling;const nid=nx&&nx.dataset&&nx.dataset.tk!==undefined?+nx.dataset.tk:null;
   S.tasks.splice(S.tasks.indexOf(t),1);if(nid!==null)S.tasks.splice(S.tasks.findIndex(x=>x.id===nid),0,t);else{const li=S.tasks.reduce((a,x,i)=>x.c===t.c&&x.st===t.st?i:a,-1);S.tasks.splice(li+1,0,t)}}
  flash=id;render()};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);mv(ev)}
$('#qa').onkeydown=ev=>{if(ev.key==='Enter'&&ev.target.value.trim()){add(ev.target.value);ev.target.value='';render()}};
$('#newcase').onkeydown=ev=>{if(ev.key==='Enter'&&ev.target.value.trim()){snap();const id='c'+uid().toString(36);S.cases.push({id,n:ev.target.value.trim(),s:'',cur:0,notes:{}});S.sel=id;selLot='';view='case';pg=0;ev.target.value='';render();$('#qa').focus()}};
document.addEventListener('keydown',ev=>{const tag=document.activeElement.tagName,ce=document.activeElement.isContentEditable;
 if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='z'&&!(tag==='INPUT'&&document.activeElement.value)&&!ce){ev.preventDefault();const u=undo.pop();if(u){S=JSON.parse(u);dirty=true;edit=null;render()}return}
 if((ev.key==='n'||ev.key==='N'||ev.key==='/')&&tag!=='INPUT'&&!ce){ev.preventDefault();$('#qa').focus()}});
pg=C()&&C().cur<5?0:1;let vBack=null;try{vBack=JSON.parse(sessionStorage.getItem('sr_back')||'null');sessionStorage.removeItem('sr_back')}catch(e){}
if(vBack&&Date.now()-vBack.at<120000&&(vBack.pg===0||vBack.pg===1))pg=vBack.pg;render();if(vBack&&vBack.y)setTimeout(()=>scrollTo(0,vBack.y),50);
setSt(signed()?(tokOK()?'busy':'wait'):(lsOK?'local':'none'));gisLoad();if(signed()&&tokOK())syncNow();
const doExport=()=>{const d=new Date(),n=d.getFullYear()+p2(d.getMonth()+1)+p2(d.getDate());
 const b=new Blob([JSON.stringify({app:'suju-route',v:1,cases:S.cases,tasks:S.tasks},null,1)],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='route-todo_'+n+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
$('#gear').onclick=ev=>{ev.stopPropagation();paintAcct();$('#gmenu').classList.toggle('on')};
document.addEventListener('pointerdown',ev=>{const m=$('#gmenu');if(m&&m.classList.contains('on')&&!ev.target.closest('#gmenu,#gear'))closeGear()});
addEventListener('keydown',ev=>{if(ev.key==='Escape')closeGear()});
$('#impf').onchange=ev=>{const f=ev.target.files[0];ev.target.value='';if(!f)return;const r=new FileReader();
 r.onload=()=>{let d;try{d=JSON.parse(r.result)}catch(e){toastMsg('파일을 읽지 못했습니다');return}
  if(!okDoc(d)){toastMsg('이 앱에서 내보낸 파일이 아닙니다');return}
  const nc=d.cases.filter(c=>c&&c.id&&!S.cases.some(x=>x.id===c.id)),nt=d.tasks.filter(t=>t&&t.id!=null&&!S.tasks.some(x=>String(x.id)===String(t.id)));nt.forEach(t=>{if(!t.cd)t.cd=iso(new Date())});
  if(!nc.length&&!nt.length){toastMsg('새로 넣을 노선도 · 할 일이 없습니다(이미 모두 있음)');return}
  snap();S.cases=S.cases.concat(nc);S.tasks=S.tasks.concat(nt);if(nc[0]){S.sel=nc[0].id;pg=nc[0].cur<5?0:1}render();toastMsg('노선도 '+nc.length+'개 · 할 일 '+nt.length+'개를 가져왔습니다')};
 r.readAsText(f)};

let DP=null;
const CHEV=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
function openDP(id,anchor,f){const t=T(id);if(!t)return;f=f||'due';
 if(!DP){const bk=document.createElement('div');bk.className='dpback';const el=document.createElement('div');el.className='dp';el.setAttribute('role','dialog');
  el.innerHTML='<div class="dph"><div class="dps"><button type="button" class="nav" data-m="-12" aria-label="1년 전">'+CHEV('M12.5 5l-7 7 7 7M19 5l-7 7 7 7')+'</button><button type="button" class="nav" data-m="-1" aria-label="이전 달">'+CHEV('M15 5l-7 7 7 7')+'</button></div>'+
   '<div style="text-align:center"><div class="dpl"></div><div class="dpt"></div></div>'+
   '<div class="dps"><button type="button" class="nav" data-m="1" aria-label="다음 달">'+CHEV('M9 5l7 7-7 7')+'</button><button type="button" class="nav" data-m="12" aria-label="1년 뒤">'+CHEV('M11.5 5l7 7-7 7M5 5l7 7-7 7')+'</button></div></div>'+
   '<div class="dpw"><span>일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span>토</span></div><div class="dpg"></div>'+
   '<div class="dpf"><button type="button" data-a="today">오늘</button><button type="button" data-a="clear">기한 지우기</button><button type="button" data-a="close">닫기</button></div>';
  document.body.appendChild(bk);document.body.appendChild(el);DP={el,bk};
  bk.onclick=()=>closeDP();
  el.querySelectorAll('.nav').forEach(b=>b.onclick=()=>{const k=DP.y*12+DP.m+Number(b.dataset.m);DP.y=Math.floor(k/12);DP.m=k-DP.y*12;drawDP()});
  el.querySelector('[data-a="close"]').onclick=()=>closeDP();
  el.querySelector('[data-a="today"]').onclick=()=>{const n=new Date();DP.y=n.getFullYear();DP.m=n.getMonth();drawDP()};
  el.querySelector('[data-a="clear"]').onclick=()=>{const t=T(DP.id);if(DP.f==='due'&&t&&t.due){snap();t.due='';t.fx=0}closeDP();render()};
 }
 const d=dv(t[f]),n=new Date();DP.id=id;DP.f=f;DP.y=d?d.getFullYear():n.getFullYear();DP.m=d?d.getMonth():n.getMonth();
 DP.el.querySelector('.dpl').textContent=(f==='cd'?'작성일 · ':'')+t.t;DP.el.querySelector('[data-a="clear"]').style.display=f==='due'&&t.due?'':'none';
 drawDP();DP.bk.classList.add('on');DP.el.classList.add('on');placeDP(anchor)}
function placeDP(a){const el=DP.el;if(!a){el.style.left=(innerWidth-el.offsetWidth)/2+'px';el.style.top='120px';return}
 const r=a.getBoundingClientRect(),w=el.offsetWidth,h=el.offsetHeight;let x=r.left,y=r.bottom+6;
 if(x+w>innerWidth-8)x=innerWidth-8-w;if(x<8)x=8;if(y+h>innerHeight-8)y=Math.max(8,r.top-6-h);
 el.style.left=x+'px';el.style.top=y+'px'}
function drawDP(){const y=DP.y,m=DP.m,t=T(DP.id),cur=t?iso(dv(t[DP.f])):'',todayS=iso(new Date());
 DP.el.querySelector('.dpt').textContent=y+'년 '+(m+1)+'월';
 const n0=new Date();DP.el.querySelector('[data-a="today"]').classList.toggle('away',y!==n0.getFullYear()||m!==n0.getMonth());
 const first=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate();let h='';
 for(let i=0;i<first;i++)h+='<span></span>';
 for(let d=1;d<=n;d++){const ds=y+'-'+p2(m+1)+'-'+p2(d),w=(first+d-1)%7;h+=`<button type="button" data-d="${d}" class="${w===0?'sun':w===6?'sat':''}${ds===todayS?' today':''}${ds===cur?' on':''}">${d}</button>`}
 for(let k=first+n;k<42;k++)h+='<span></span>';
 const g=DP.el.querySelector('.dpg');g.innerHTML=h;
 g.querySelectorAll('button').forEach(b=>b.onclick=()=>{const t=T(DP.id);const v=DP.y+'-'+p2(DP.m+1)+'-'+p2(+b.dataset.d);if(t&&iso(dv(t[DP.f]))!==v){snap();t[DP.f]=v;if(DP.f==='due')t.fx=0}closeDP();render()})}
function closeDP(){if(!DP)return;DP.bk.classList.remove('on');DP.el.classList.remove('on')}
document.addEventListener('scroll',()=>{if(DP&&DP.el.classList.contains('on'))closeDP()},true);addEventListener('resize',()=>{if(DP)closeDP()});
addEventListener('keydown',ev=>{if(ev.key==='Escape'&&DP&&DP.el.classList.contains('on')){ev.stopPropagation();closeDP()}},true);

/* ───────── 새 버전 처리 (수주 보드와 같은 규칙, 12/23 승훈 "뭘 시킨 게 없는데 왜 자꾸 업데이트창이 뜨냐, 한 번 뜨면 되지") ─────────
 ① 쓰는 중에 새 버전이 나오면 창 없이 톱니에 작은 점 + 메뉴에 [지금 바꾸기]
 ② 다음에 열 때 저절로: 새로 고침 · 1시간 넘게 안 보다 돌아옴 · 3시간 손 안 댐. 치던 글 · 열린 창 · 못 올린 자료가 있으면 안 바꿈
 ③ 바뀐 내역은 한 창으로 한 번, 하루 한 번까지(못 본 건 다음 날 모아서). 지난 건 톱니 > 업데이트 내역
 ④ ver.json need 가 지금 버전보다 높을 때만 화면을 막고 [업데이트]
 ⑤ 바꿔도 보던 건 · 탭 · 쪽 · 굴린 자리 그대로 */
var VN=null,vHid=document.hidden?Date.now():0,vAway=0,vAct=Date.now(),vHand=0;
function vNew(){return !!VN&&VN.build>BUILD}
function vDirty(){if(edit||(DP&&DP.el.classList.contains('on'))||document.getElementById('vbox'))return true;const m=document.getElementById('gmenu');if(m&&m.classList.contains('on'))return true;
 const a=document.activeElement;return !!a&&(a.isContentEditable||(/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.type!=='file'&&String(a.value||'').trim()!==''))}
function vGo(){try{save()}catch(e){}window.__vgo=1;try{sessionStorage.setItem('sr_back',JSON.stringify({at:Date.now(),pg,y:scrollY}))}catch(e){}
 setTimeout(()=>location.replace(location.pathname+'?v='+(VN?VN.build:BUILD)),80)}
function vList(from,to){let h='';for(let n=to;n>from;n--)if(NOTES[n])h+=`<div class="vv"><b>버전 ${n}</b><ol>${NOTES[n].map(t=>'<li>'+esc(t)+'</li>').join('')}</ol></div>`;return h}
function vBox(title,sub,html,btn,lock,onBtn){const d=document.createElement('div');d.id='vbox';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML=`<div class="vb"><strong>${esc(title)}</strong>${sub?`<span>${esc(sub)}</span>`:''}<div class="vn">${html}</div><button type="button" class="vok">${esc(btn)}</button></div>`;document.body.appendChild(d);
 const b=d.querySelector('.vok');const off=()=>{document.removeEventListener('keydown',key,true);d.remove()};
 const key=e=>{if(lock){if(!d.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();b.focus()}return}if(e.key==='Escape'||e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();off()}};
 document.addEventListener('keydown',key,true);d.addEventListener('click',e=>{if(lock&&e.target!==b)return;if(e.target===d||e.target===b){if(onBtn)onBtn(b);else off()}});b.focus();return d}
function vLog(){vBox('업데이트 내역','지금 버전 '+BUILD+(vNew()?' · 새 버전 '+VN.build+' 있음':''),vList(0,BUILD),'닫기')}
function vOnce(){const t=iso(new Date()),has=S.cases.length>0||S.tasks.length>0;let s=LS.get('sr_seen',null);
 if(!s||typeof s!=='object')s={b:has?BUILD-1:BUILD,d:''};
 if(has&&s.d===t)return;
 const H=has?vList(s.b||0,BUILD):'';LS.set('sr_seen',{b:Math.max(s.b||0,BUILD),d:H?t:(s.d||'')});if(!H)return;
 vBox('새 버전으로 바뀌었습니다','바뀐 내용은 한 번만 보여 드립니다. 지난 내역은 톱니 > 업데이트 내역에서 볼 수 있습니다.',H,'확인')}
function vGate(){if(document.getElementById('vbox'))return;try{save()}catch(e){}
 vBox('새 버전으로 바꿔야 합니다','이번 버전은 자료 형식이 바뀌어 업데이트해야 계속 쓸 수 있습니다. 작성한 내용은 그대로 남습니다.','','업데이트',true,b=>{b.disabled=true;b.textContent='여는 중…';LS.set('sr_seen',{b:VN.build,d:iso(new Date())});vGo()})}
function vAuto(){if(!vNew()||vDirty()||(signed()&&pend))return;const t=Date.now(),gone=vHid?t-vHid:vHand?0:vAway;if(gone>=60*60000||t-vAct>=180*60000)vGo()}
function checkVer(){if(location.protocol!=='https:'&&!/^(localhost|127\.0\.0\.1)$/.test(location.hostname))return;
 fetch('ver.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(v=>{if(!v||!(v.build>0))return;const was=vNew();VN=v;
  if((v.need||0)>BUILD){vGate();return}if(vNew()!==was)paintAcct();vAuto()}).catch(()=>{})}
['pointerdown','keydown','wheel','touchstart'].forEach(k=>addEventListener(k,()=>{vAct=Date.now();vHand=1},{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.hidden)vHid=Date.now();else{vAway=vHid?Date.now()-vHid:0;vHid=0;vHand=0;checkVer()}});
setInterval(checkVer,120000);addEventListener('focus',checkVer);
vOnce();checkVer();
}

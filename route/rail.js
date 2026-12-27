/* ───────── 왼쪽 목록 = 수주 보드 왼쪽 목록 그대로 (12/27 승훈 "최신버전 수주보드 리스트 그대로 따와. 디자인까지 전부") ─────────
 * 자료: 수주 보드가 저장한 것(같은 브라우저의 sj_doc:… + 같은 구글 드라이브 앱 폴더의 suju-board.json)을 읽기만 함. 여기서 절대 안 고침.
 * 글 만드는 규칙은 수주 보드 dev/src(41-lanes.js railHtml0 · 55-pohead.js sjRailPo · 10-model.js urgOfCase)와 같음. 거기가 바뀌면 여기도 맞출 것.
 *   업체 > PO > 항차. PO 줄 = [CHI|SCR|PARTS] 번호 + 밑에 "모델(n대) · 모델(n대) → 받는 곳(도시)". 항차 줄 = "1항차 모델(n대)", 하나뿐이면 "단일".
 * SL.model(자료들) → 목록에 필요한 것만 추린 작은 나무(기기에 저장해도 가벼움). SL.html(나무, 상태) → 글. */
(function(){
const T=v=>String(v==null?'':v).trim(),low=v=>T(v).toLowerCase();
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KIND={chi:['Equip. · 칠러','CHI'],scr:['Equip. · 스크러버','SCR'],parts:['Parts','PARTS']};
const RANK={r:3,y:2,g:1},own=x=>x&&RANK[x.urg]?x.urg:'',mx=(a,b)=>(RANK[b]||0)>(RANK[a]||0)?b:a;
const qty=v=>String(v||'').replace(/\s+/g,' ').trim().replace(/\s*대$/,'');
const modT=(m,q)=>(T(m)||'모델 ?')+(q?'('+q+'대)':'');
const poNum=c=>T(c.pjPo).replace(/^p\.?\s*o(?![a-z가-힣])\.?\s*(?:no(?![a-z가-힣])\.?)?\s*[:#.]?\s*/i,'');
const ord=(a,b)=>(a.order||0)-(b.order||0)||(a.c||0)-(b.c||0);
/* 자료 둘(이 PC 것 · 드라이브 것)을 줄마다 나중에 고친 쪽으로 합침 = 수주 보드 mergeDocs 와 같은 규칙 */
function join(docs,k){const m=new Map();docs.forEach(d=>(d&&Array.isArray(d[k])?d[k]:[]).forEach(r=>{if(!r||typeof r.id!=='string')return;const o=m.get(r.id);if(!o||(r.u||0)>(o.u||0))m.set(r.id,r)}));return [...m.values()].filter(r=>!r.del)}
function model(docs){
 const cos=join(docs,'companies'),coId=new Set(cos.map(c=>c.id)),cs=join(docs,'cases').filter(c=>coId.has(c.companyId)),by=new Map(cs.map(c=>[c.id,c])),items=join(docs,'items'),IT={},itId=new Map(items.map(x=>[x.id,x]));
 items.forEach(x=>{(IT[x.caseId]=IT[x.caseId]||[]).push(x)});
 const isLot=c=>c.kind==='lot',par=c=>isLot(c)?by.get(c.parent)||null:null,lots=c=>isLot(c)?[]:cs.filter(x=>isLot(x)&&x.parent===c.id).sort(ord);
 const bg=o=>(Array.isArray(o.bgl)?o.bgl:[]).filter(x=>x&&T(x.t));
 const urg=c=>{const o=own(c);let e=o;
  (IT[c.id]||[]).forEach(x=>{if(x.side!=='done'&&!x.ended)e=mx(e,own(x));const p=x.parent&&itId.get(x.parent);if(x.kind==='ev'&&!x.ended&&!(p&&p.caseId===x.caseId))bg(x).forEach(y=>{e=mx(e,own(y))})});
  const st=String(c.story||'').split('\n').map(T);bg(c).forEach(y=>{if(st.includes(T(y.t)))e=mx(e,own(y))});
  lots(c).forEach(l=>{if(!l.closed)e=mx(e,urg(l).e)});return {o,e}};
 const mods=(c,L)=>{const P=Array.isArray(c.pjMods)?c.pjMods:null;let M;
  if(L.length){if(P&&P.length)M=P;else{const k={};M=[];L.forEach(l=>{const m=T(l.model),q=qty(l.qty),i=m.toUpperCase().replace(/[^0-9A-Z가-힣]/g,'');if(!m)return;if(!k[i]){k[i]={m,n:0,ok:true};M.push(k[i])}if(/^\d+$/.test(q))k[i].n+=+q;else k[i].ok=false});M=M.map(x=>({m:x.m,q:x.ok&&x.n?String(x.n):''}))}}
  else if(P&&P.length>1)M=P;else{const p=P&&P[0]||{};M=[{m:T(p.m||c.model),q:qty(p.q||c.qty)}]}
  return M.filter(x=>T(x.m)||T(x.q)).map(x=>modT(x.m,qty(x.q)))};
 const dest=(c,co,city)=>{const A=T(c.pjAgent),E=T(c.pjEndU),same=c.pjEuSame==='1'||(A&&E&&low(A)===low(E));let w=(same?A:E===''?'':low(E)===low(co.name)&&!c.pjEndUMe?'':E)||A;if(low(w)===low(co.name))w='';return w?w+(city?'('+city+')':''):city};
 const po=(c,co)=>{const L=lots(c),city=T(c.pjPlace),lc=l=>T(l.pjPlace)||city,split=L.length>1&&new Set(L.map(l=>low(lc(l)))).size>1,rfq=c.pjStg==='rfq',n=poNum(c),nm=T(c.name),K=[...new Set((L.length?L:[c]).map(l=>l.pjKind||'').filter(Boolean))];if(!K.length&&c.pjKind)K.push(c.pjKind);
  const chk=rfq?0:[c].concat(L).reduce((a,o)=>a+Object.values(o.pjRfq||{}).filter(v=>v===2).length,0);
  return {id:c.id,k:K.filter(k=>KIND[k]),rfq:rfq?1:0,t:rfq?nm:n,nm,m:mods(c,L),d:split?'':dest(c,co,city)||'도착지 확인 필요',chk,u:urg(c),
   l:L.filter(l=>!l.closed).map((l,i)=>{const all=L.indexOf(l),m=T(l.model)||String(l.name||'').replace(/^\s*\d+\s*차\s*/,'').replace(/\s*\d+(?:\.\d+)?대$/,''),q=qty(l.qty);
    return {id:l.id,n:L.length>1?(all+1)+'항차':'단일',t:m+(q?'('+q+'대)':''),d:split?dest(c,co,lc(l))||'도착지 확인 필요':'',u:urg(l)}})}};
 const list=cos.filter(c=>!c.hid).sort((a,b)=>(a.order||0)-(b.order||0)||String(a.name).localeCompare(String(b.name)));
 return {cos:list.map(co=>{const tops=cs.filter(c=>c.companyId===co.id&&!c.closed&&!isLot(c)).sort(ord);let e=own(co);const o=e;tops.forEach(c=>{e=mx(e,urg(c).e)});
   return {id:co.id,n:T(co.name),u:{o,e},p:tops.filter(c=>!c.mini).map(c=>po(c,co)),s:tops.filter(c=>c.mini).map(c=>po(c,co))}})}}
/* 화면에 쓰는 이름: "ALPHA · 4500012345" / 밑줄 "MX-100(4대) → 받는 곳" */
const poT=p=>p.t||(p.rfq?'이름 없는 RFQ':'PO 번호 확인 필요');
const poS=p=>p.m.join(' · ')+(p.d?(p.m.length?' → ':'→ ')+p.d:'');
const UN={r:'빨강',y:'노랑',g:'초록'};
const dot=(u,c)=>{const h=u.e&&u.o!==u.e;return `<i class="sl-u ${u.e?'u-'+u.e:'u-0'}${h?' inh':''}${c?' '+c:''}"${u.e?` title="${h?'안에 ':''}${UN[u.e]} 표시가 있음 (급한 정도는 수주 보드에서 바꿈)"`:''}></i>`};
const CHV='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>';
const ALL='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1.3"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1.3"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1.3"/><rect x="9" y="9" width="4.5" height="4.5" rx="1.3"/></svg>';
const FOLD='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fb" d="M3 7.2C3 6 4 5 5.2 5h4.1c.6 0 1.1.2 1.5.6l1.3 1.3c.4.4.9.6 1.5.6h5.2C20 7.5 21 8.5 21 9.7v7.1c0 1.2-1 2.2-2.2 2.2H5.2C4 19 3 18 3 16.8z"/><path class="ff" d="M3 10.2C3 9.5 3.5 9 4.2 9h15.6c.7 0 1.2.5 1.2 1.2v6.6c0 1.2-1 2.2-2.2 2.2H5.2C4 19 3 18 3 16.8z"/></svg>';
const FOPEN='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fb" d="M3 7.2C3 6 4 5 5.2 5h4.1c.6 0 1.1.2 1.5.6l1.3 1.3c.4.4.9.6 1.5.6h5.2C20 7.5 21 8.5 21 9.7V11H3z"/><path class="ff" d="M5.1 10.4c.2-.8.9-1.4 1.8-1.4h13.4c1.2 0 2.1 1.2 1.8 2.4l-1.3 5.8c-.3 1-1.1 1.8-2.2 1.8H5.2C4 19 3 18 3 16.8V12z"/></svg>';
const SIDE='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.75" y="2.75" width="12.5" height="10.5" rx="2.2"/><path d="M6 3v10"/><path class="rp" d="M2.5 4.2c0-.5.4-.9.9-.9H5.4v9.4H3.4c-.5 0-.9-.4-.9-.9z"/></svg>';
const num=n=>`<span class="sl-n${n?'':' z'}" title="노선도에 남은 할 일 ${n}개">${n}</span>`;
const head=(k,t,cnt,off,mid)=>`<button type="button" class="sl-h${off?' off':''}" data-sec="${k}" aria-expanded="${!off}" title="${t} ${off?'펼치기':'접기'}">${CHV}<span class="sl-x">${t}</span>${mid||''}<span class="sl-hn">${cnt}</span></button>`;
/* o = {all, co, po, lot: 고른 것, open:{업체}, sec:{접은 구역}, cnt(poId) → 남은 할 일, own:[수주 보드 PO 에 안 이은 노선도 {id,n,s,c}], cur: 고른 노선도, pick: 이을 노선도, wait: 못 읽음} */
function html(R,o){
 const kinds=p=>p.k.map(k=>`<span class="sl-kd" title="${KIND[k][0]}">${KIND[k][1]}</span>`).join('');
 const poRow=(p,co)=>{const s=poS(p),on=o.po===p.id&&!o.lot,segs=p.m.map((m,i)=>`<span class="sl-g">${esc(m+(i<p.m.length-1?' ·':''))}</span>`).concat(p.d?[`<span class="sl-g">${esc('→ '+p.d)}</span>`]:[]).join(' ');
  const t=p.t?`<span class="sl-x">${esc(p.t)}</span>`:'<span class="sl-x need">확인 필요</span>';
  return `<div class="sl-k"><button type="button" class="sl-p${on?' cur':''}" data-po="${esc(p.id)}" title="${esc(o.pick?'여기에 잇기':(p.rfq?'':'PO ')+poT(p)+' 노선도 열기')}">${dot(p.u,'d')}${kinds(p)}<span class="sl-pb"><span class="sl-pt">${p.rfq?'<span class="sl-rfq" title="견적 요청(RFQ) 단계 · PO 전">RFQ</span>':''}${t}${p.chk?`<span class="sl-chk" title="RFQ 때 적은 값 ${p.chk}개 PO와 대조 안 함">대조 ${p.chk}</span>`:''}</span>${s?`<span class="sl-md" title="${esc(s)}">${segs}</span>`:''}</span></button>`+
   (p.l.length?`<div class="sl-c2">${p.l.map(l=>`<div class="sl-k"><button type="button" class="sl-l${o.lot===l.id?' cur':''}" data-po="${esc(p.id)}" data-lot="${esc(l.id)}" title="${esc((p.rfq?'':'PO ')+poT(p)+' · '+l.n+' '+l.t)}">${dot(l.u,'d')}<span class="sl-ln${l.n==='단일'?' one':''}">${l.n}</span><span class="sl-x">${esc(l.t)}</span>${l.d?`<span class="sl-ds" title="${esc('→ '+l.d)}">→ ${esc(l.d)}</span>`:''}</button></div>`).join('')}</div>`:'')+'</div>'};
 let h=`<button type="button" class="sl-all${o.all?' on':''}" data-all="1"><span class="sl-bd">${ALL}</span><span class="sl-x">전체</span><span class="sl-tg" role="button" data-side="1" title="왼쪽 목록 접기 (Ctrl+\\)">${SIDE}<span>목록 접기</span></span></button><div class="sl-sep"></div>`;
 if(o.pick)h+=`<div class="sl-pick"><b>${esc(o.pick)}</b> 노선도를 이을 PO를 아래에서 눌러 주세요<button type="button" data-unpick="1">취소</button></div>`;
 const mine=o.own.length?`<section class="sl-s">${head('own','PO에 안 이은 노선도',o.own.length+'개',o.sec.own)}${o.sec.own?'':`<div class="sl-c1 box">${o.own.map(c=>`<div class="sl-k"><div class="sl-p own${o.cur===c.id?' cur':''}" data-own="${esc(c.id)}" role="button" tabindex="0"><span class="sl-pb"><span class="sl-pt"><span class="sl-x">${esc(c.n)}</span></span>${c.s?`<span class="sl-md">${esc(c.s)}</span>`:''}</span>${c.link?`<button type="button" class="sl-lk" data-link="${esc(c.id)}" title="수주 보드의 PO 하나와 잇기">PO에 잇기</button>`:''}${num(c.c)}<button type="button" class="sl-dl" data-cdel="${esc(c.id)}" title="이 노선도 지우기 (Ctrl+Z로 되살림)">✕</button></div></div>`).join('')}</div>`}</section>`:'';
 h+=mine;
 if(R.cos.length){
  h+=`<section class="sl-s">${head('main','본 버전 목록',R.cos.length+'곳',o.sec.main,'<a class="sl-add" href="../suju/" target="suju" title="수주 보드를 열어 업체 · PO를 추가. 추가하면 여기에도 바로 뜸">+ 업체 추가하기</a>')}`;
  if(!o.sec.main)R.cos.forEach((co,i)=>{const op=!!o.open[co.id],here=o.co===co.id,on=here&&!o.po,n=co.p.reduce((a,p)=>a+o.cnt(p.id),0);
   h+=`<div class="sl-co${op?' op':''}"><button type="button" class="sl-tw" data-fold="${esc(co.id)}" aria-expanded="${op}" title="${esc(co.n)} ${op?'접기':'펼치기'}">${CHV}</button><button type="button" class="sl-cb${on?' on':''}" data-co="${esc(co.id)}" title="${esc(co.n)} 노선도 모아 보기"><span class="sl-fd">${op?FOPEN:FOLD}${dot(co.u)}</span><span class="sl-no">${i+1}.</span><span class="sl-x">${esc(co.n)}</span>${num(n)}</button></div>`;
   if(op&&co.p.length)h+=`<div class="sl-c1">${co.p.map(p=>poRow(p,co)).join('')}</div>`});
  h+='</section>';
  const mi=[];R.cos.forEach(co=>co.s.forEach(p=>mi.push([p,co])));
  if(mi.length)h+=`<section class="sl-s">${head('mini','간단 버전 목록',mi.length+'개',o.sec.mini)}${o.sec.mini?'':`<div class="sl-c1 box">${mi.map(([p,co])=>`<div class="sl-k"><button type="button" class="sl-p mn${o.po===p.id?' cur':''}" data-po="${esc(p.id)}" title="${esc(p.nm||poT(p))}">${dot(p.u,'d')}<span class="sl-pb"><span class="sl-x">${esc(p.nm||poT(p))}</span><span class="sl-md">${esc(co.n)}</span></span>${num(o.cnt(p.id))}</button></div>`).join('')}</div>`}</section>`}
 else h+=`<div class="sl-wait">${o.wait}</div>`;
 return h}
window.SL={model,html,poT,poS};
})();

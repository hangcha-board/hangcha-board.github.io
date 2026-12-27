/* ───────── 왼쪽 목록: 수주 보드 왼쪽 목록의 "형식"만 (12/27 승훈 "리스트는 형식을 따오라는거지. 누가 리스트 업체를 그대로 따오래?") ─────────
 * 내용은 노선도에 만든 것(S.cases)뿐. 수주 보드 자료는 읽지도 쓰지도 않음. "간단 버전" · "PO에 안 이은 노선도" 같은 구역도 만들지 말 것.
 * 업체(먹색) > PO(회색, 굵은 글 = 모델 (n대) · 아랫줄 = PO 번호. 12/27 승훈 "제목을 PO 번호가 아니라 모델 (2대)") > 지금 역(흰색). 같은 업체 안에서 PO 번호가 같은 노선도가 둘 이상이면 PO 하나 밑에 항차 줄로 묶음.
 * 노선도 한 개 = {id, co 업체, n 모델 · 수량, s PO 번호 또는 RFQ …}. 전에 만든 것은 co 가 없어 n 의 첫 낱말을 업체로 봄(고치기 전에는 저장된 글을 안 바꿈). */
(function(){
const T=v=>String(v==null?'':v).trim(),key=v=>T(v).toLowerCase();
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LEAD=/^[-–·/:,|\s]+/,PO=/^p\.?\s*o\.?(?![a-z가-힣])\s*(?:no\.?(?![a-z]))?\s*[:#.]?\s*/i;
/* "모델 2대" → "모델 (2대)" */
const qty=t=>t.replace(/\s*\(?\s*(\d+)\s*대(?:\s*\))?(?=\s*($|[·,/+]))/g,' ($1대)').trim();
/* 노선도 한 개를 목록 글로: co 업체 · rest 모델 · po 번호 · rfq · x(그 밖의 글) · t 굵은 글 · sub 밑줄 글 */
function parts(c){let co=c.co,rest=T(c.n);
 if(co==null){const i=rest.indexOf(' · ');if(i>0){co=rest.slice(0,i);rest=T(rest.slice(i+3))}else{const m=rest.match(/^(\S+(?:\s+\([^)]*\))?)\s*(.*)$/);co=m?m[1].replace(/[-–·/:,|]+$/,'')||m[1]:'';rest=m?m[2].replace(LEAD,''):''}}
 let s=T(c.s);if(/^sj:/.test(c.id||'')&&co!==undefined&&c.co==null&&/^[^가-힣]*\d[^가-힣]*$/.test(rest)&&s&&!/^rfq/i.test(s)){const n=s.split(' → ')[0];s='PO '+rest;rest=n}   // 버전 9 에서 수주 보드 PO 를 눌러 만든 것
 const q=s.replace(PO,''),m=q.match(/^[0-9a-z][0-9a-z\-/.]{2,}(?=$|[\s,·(])/i),po=m&&/\d/.test(m[0])&&(q!==s||/^\d{7,}$/.test(m[0]))?m[0]:'',rfq=!po&&/^rfq(?![a-z])/i.test(s);
 const x=po?q.slice(po.length).replace(LEAD,''):rfq?s.slice(3).replace(LEAD,''):'';
 const r={co:T(co),rest,s,po,rfq,x};
 r.t=qty(rest)||(rfq?x:po?'PO '+po:qty(s));r.sub=rest?(po?['PO '+po,x].filter(Boolean).join(' · '):rfq?x:s):po?x:'';
 return r}
const title=p=>p.t||(p.rfq?'RFQ · 모델 확인 필요':'모델 확인 필요');
/* 칸에 적은 글 → 저장할 글: 번호만 적으면 PO 를 붙임 */
const poIn=v=>{v=T(v);return v&&/^[0-9a-z][0-9a-z\-/.]{2,}$/i.test(v)&&/\d/.test(v)&&!/^rfq/i.test(v)&&!/^\d{1,2}[/.-]\d{1,2}$/.test(v)?'PO '+v:v};
function tree(cases){const M=new Map();cases.forEach(c=>{const p=parts(c),k=key(p.co);if(!M.has(k))M.set(k,{k,n:p.co,g:new Map(),L:[]});const o=M.get(k),g=p.po?'po:'+key(p.po):'id:'+c.id;o.L.push(c);if(!o.g.has(g))o.g.set(g,[]);o.g.get(g).push({c,p})});
 return [...M.values()].map(o=>({k:o.k,n:o.n,g:[...o.g.values()],L:[...o.g.values()].flat().map(x=>x.c)}))}
const lot=p=>{const m=(p.rest+' '+p.x).match(/(\d+)\s*(?:항차|차)(?![가-힣])/);return m?m[1]+'항차':qty(p.rest)||p.x||'이름 없음'};
const noLot=t=>T(t.replace(/\s*\d+\s*(?:항차|차)(?![가-힣])/,'')).replace(LEAD,'');
const CHV='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>';
const ALL='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1.3"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1.3"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1.3"/><rect x="9" y="9" width="4.5" height="4.5" rx="1.3"/></svg>';
const FOLD='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fb" d="M3 7.2C3 6 4 5 5.2 5h4.1c.6 0 1.1.2 1.5.6l1.3 1.3c.4.4.9.6 1.5.6h5.2C20 7.5 21 8.5 21 9.7v7.1c0 1.2-1 2.2-2.2 2.2H5.2C4 19 3 18 3 16.8z"/><path class="ff" d="M3 10.2C3 9.5 3.5 9 4.2 9h15.6c.7 0 1.2.5 1.2 1.2v6.6c0 1.2-1 2.2-2.2 2.2H5.2C4 19 3 18 3 16.8z"/></svg>';
const FOPEN='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fb" d="M3 7.2C3 6 4 5 5.2 5h4.1c.6 0 1.1.2 1.5.6l1.3 1.3c.4.4.9.6 1.5.6h5.2C20 7.5 21 8.5 21 9.7V11H3z"/><path class="ff" d="M5.1 10.4c.2-.8.9-1.4 1.8-1.4h13.4c1.2 0 2.1 1.2 1.8 2.4l-1.3 5.8c-.3 1-1.1 1.8-2.2 1.8H5.2C4 19 3 18 3 16.8V12z"/></svg>';
const SIDE='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.75" y="2.75" width="12.5" height="10.5" rx="2.2"/><path d="M6 3v10"/><path class="rp" d="M2.5 4.2c0-.5.4-.9.9-.9H5.4v9.4H3.4c-.5 0-.9-.4-.9-.9z"/></svg>';

const dot=(u,c)=>u?`<i class="sl-u u-r${c?' '+c:''}" title="급한 일이 있음(내 차례 · 다음 근무일까지)"></i>`:'';
const del=(id,t)=>`<button type="button" class="sl-dl" data-cdel="${esc(id)}" title="${esc(t)} 삭제하기 (Ctrl+Z로 되살림)">✕</button>`;
/* o = {all, co 고른 업체, cur 고른 노선도, fold{접은 업체}, sec 구역 접음, add 업체 적는 중, st(노선도) → {n 역, w 누구 몇 개, k 남은 수, u 급함}} */
function html(cases,o){const R=tree(cases);
 const row=(c,p,ln,one)=>{const s=o.st(c);return `<div class="sl-k"><div class="sl-l${one?'':o.cur===c.id?' cur':''}" data-own="${esc(c.id)}"${one?'':' data-nav="1" role="button" tabindex="0"'} title="${esc(title(p))} 노선도 열기">${one?'':dot(s.u,'d')}<span class="sl-ln${one?' one':''}">${esc(ln)}</span><span class="sl-x">${esc(s.n)}</span>${s.w?`<span class="sl-ds">${esc(s.w)}</span>`:''}${one?'':del(c.id,ln)}</div></div>`};
 const group=G=>{const {c,p}=G[0],one=G.length===1,u=G.some(x=>o.st(x.c).u),t=one?p.t:[...new Set(G.map(x=>qty(noLot(x.p.rest))).filter(Boolean))].join(' · ')||'PO '+p.po,sub=one?p.sub:t==='PO '+p.po?'':'PO '+p.po;
  return `<div class="sl-k"><div class="sl-p${one&&o.cur===c.id?' cur':''}" data-own="${esc(c.id)}"${one?' data-nav="1"':''} role="button" tabindex="0" title="${esc(title(p))} 노선도 열기 · 두 번 누르면 고치기">${dot(u,'d')}<span class="sl-pb"><span class="sl-pt">${p.rfq?'<span class="sl-rfq" title="견적 요청(RFQ) 단계 · PO 전">RFQ</span>':''}<span class="sl-x${t?'':' need'}" data-le="${p.rest||!p.s||p.rfq?'n':'s'}">${esc(t||'모델 확인 필요')}</span></span><span class="sl-md" data-le="${p.rest||!p.s||p.rfq?'s':'n'}">${esc(sub)}</span></span>${one?del(c.id,title(p)):''}</div>`+
   `<div class="sl-c2">${G.map(x=>row(x.c,x.p,one?'지금':lot(x.p),one)).join('')}</div></div>`};
 let h=`<button type="button" class="sl-all${o.all?' on':''}" data-all="1" data-nav="1"><span class="sl-bd">${ALL}</span><span class="sl-x">전체</span><span class="sl-tg" role="button" data-side="1" title="왼쪽 목록 접기 (Ctrl+\\)">${SIDE}<span>목록 접기</span></span></button><div class="sl-sep"></div>`;
 h+=`<section class="sl-s"><div class="sl-h${o.sec?' off':''}" data-sec="main" role="button" tabindex="0" aria-expanded="${!o.sec}" title="업체 목록 ${o.sec?'펼치기':'접기'}">${CHV}<span class="sl-x">업체 목록</span><button type="button" class="sl-add" data-addco="1">+ 업체 추가하기</button><span class="sl-hn">${R.length}곳</span></div>`;
 if(!o.sec)R.forEach((co,i)=>{const op=!o.fold[co.k],on=o.co===co.k,n=co.L.reduce((a,c)=>a+o.st(c).k,0);
  h+=`<div class="sl-co${op?' op':''}"><button type="button" class="sl-tw" data-fold="${esc(co.k)}" aria-expanded="${op}" title="${esc(co.n)} ${op?'접기':'펼치기'}">${CHV}</button><div class="sl-cb${on?' on':''}" data-co="${esc(co.k)}" data-nav="1" role="button" tabindex="0" title="${esc(co.n)} 노선도 모아 보기 · 두 번 누르면 이름 고치기"><span class="sl-fd">${op?FOPEN:FOLD}${dot(co.L.some(c=>o.st(c).u))}</span><span class="sl-no">${i+1}.</span><span class="sl-x" data-lc="1">${esc(co.n||'업체 확인 필요')}</span><button type="button" class="sl-ap" data-addpo="${esc(co.k)}" title="${esc(co.n)}에 PO 추가하기">+ PO</button><span class="sl-n${n?'':' z'}" title="남은 할 일 ${n}개">${n}</span></div></div>`;
  if(op)h+=`<div class="sl-c1">${co.g.map(group).join('')}</div>`});
 if(o.add)h+=`<div class="sl-co op"><span class="sl-tw"></span><div class="sl-cb"><span class="sl-fd">${FOLD}</span><span class="sl-no">${R.length+1}.</span><span class="sl-x" id="sl-newco"></span></div></div>`;
 else if(!R.length)h+='<div class="sl-wait">아직 없습니다. 위의 <b>+ 업체 추가하기</b>를 눌러 업체와 PO를 적으면 여기에 쌓입니다.</div>';
 return h+'</section>'}
window.SL={qty,parts,title,tree,html,key,poIn};
})();

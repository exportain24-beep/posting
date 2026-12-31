// ===================== Living cards (1 Jan 2027) =====================
// Nothing to write in a scene: a card is only as tall as what the voice has said so far and opens for the next line just before it comes;
// row backgrounds arrive with their text; screens and papers of a close-up show soft placeholders until the real thing is there.
// (134-137: big white cards, a white phone and a white laptop stood empty for 1-3 s.)  Keep a card as it is: data-fixed on a group around it.
(function(){
 const ss=p=>{p=Math.max(0,Math.min(1,p));return p*p*p*(p*(6*p-15)+10)},num=(e,a)=>parseFloat(e.getAttribute(a))||0;
 const LEAD=.52,GROW=.5,SHAPES='rect,path,circle,ellipse,text,line,polygon,image';
 // opacity of an element up to, not including, the group that also holds the card
 const seen=(e,stop)=>{let o=1;for(;e&&e!==stop&&!e.classList.contains('scene');e=e.parentElement){const v=e.style&&e.style.opacity;if(v!=='')o*=parseFloat(v);const a=e.getAttribute('opacity');if(a!==null)o*=a>.02?1:0}return o};
 const common=(a,b)=>{while(a&&!a.contains(b))a=a.parentElement;return a};
 function measure(root){
  const cards=[],waits=[],keyed=[...root.querySelectorAll('[data-k]')];
  // --- cards
  for(const r of root.querySelectorAll('rect')){const w=num(r,'width'),h=num(r,'height');
   if(w<240||w>1010||h<170||h>1100||num(r,'rx')<12||r.closest('[data-close],[data-fixed],defs')||r.hasAttribute('data-k')||r.getAttribute('fill')==='none')continue;
   const R=r.getBoundingClientRect(),k=h/(R.height||1);if(!R.height)continue;
   if(cards.some(c=>Math.abs(c.R.left-R.left)<8&&Math.abs(c.R.top-R.top)<8&&Math.abs(c.R.bottom-R.bottom)<8))continue;
   const inside=b=>b.width<=R.width*1.02&&b.height<R.height*.97&&b.left+b.width/2>R.left&&b.left+b.width/2<R.right&&b.top+b.height/2>R.top&&b.top+b.height/2<R.bottom,at=y=>(y-R.top)*k;
   const kids=[],still=[],later=e=>r.compareDocumentPosition(e)&4;
   let odd=false;
   for(const e of keyed){if(!later(e)||e.contains(r))continue;const b=e.getBoundingClientRect();
    if(!b.width||!b.height){const tx=e.matches('text')?e:e.querySelector('text');if(tx&&!tx.textContent.trim()&&num(tx,'x')>num(r,'x')&&num(tx,'x')<num(r,'x')+w&&num(tx,'y')>num(r,'y')&&num(tx,'y')<num(r,'y')+h)odd=true;continue}
    if(inside(b))kids.push({e,b,top:common(e,r),y:at(b.bottom),t:null})}
   if(!kids.length||odd)continue;
   for(const e of root.querySelectorAll(SHAPES)){if(e===r||!later(e)||e.closest('defs')||kids.some(c=>c.e.contains(e)))continue;const b=e.getBoundingClientRect();if(!b.width&&!b.height||!inside(b))continue;
    still.push({e,b,y:at(b.bottom)})}
   const same=[...root.querySelectorAll('rect')].filter(e=>{const b=e.getBoundingClientRect();return e!==r&&!e.hasAttribute('data-k')&&Math.abs(b.left-R.left)<14&&Math.abs(b.right-R.right)<14&&Math.abs(b.bottom-R.bottom)<14&&later(e)&&b.height>R.height*.8});
   cards.push({r,R,h,kids,still,same:same.map(e=>[e,num(e,'height')])})}
  // --- screens and papers of close-ups
  for(const g of root.querySelectorAll('[data-close]')){const kind=g.dataset.close,s=g.querySelector('g[clip-path]');if(!s||kind==='product'||g.closest('[data-fixed]'))continue;
   const m=s.getScreenCTM(),S=m.a||1;
   for(const e of s.querySelectorAll('[data-k]')){if(e.parentElement.closest('[data-k]')!==s.closest('[data-k]')||e.closest('defs'))continue;const b=e.getBoundingClientRect();if(b.width/S<60||b.height/S<24||b.width/S>1100)continue;
    waits.push({e,s,kind,x:(b.left-m.e)/S,y:(b.top-m.f)/S,w:b.width/S,h:b.height/S,t:null})}}
  return {cards,waits}}
 function skeleton(o,i){const NS='http://www.w3.org/2000/svg',g=document.createElementNS(NS,'g'),paper=o.kind==='paper',c=paper?'#efeadb':'#e4eaed',c2=paper?'#e2dbc6':'#d2dbe0';
  const row=(x,y,w,h,f)=>`<rect data-flat="1" x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(18,h/2)}" fill="${f}"/>`,b=o.h>70;
  g.innerHTML=row(o.x,o.y,o.w,o.h,c)+(b?row(o.x+o.w*.07,o.y+o.h*.26,o.w*.56,Math.min(24,o.h*.2),c2)+row(o.x+o.w*.07,o.y+o.h*.6,o.w*.36,Math.min(18,o.h*.15),c2):'');
  g.style.opacity=0;let n=o.e;while(n.parentElement!==o.s)n=n.parentElement;o.s.insertBefore(g,n);return g}
 function prepare(q,upd,self,bt,dur,t0){
  const root=q('lcroot').closest('.scene'),{cards,waits}=measure(root);if(!cards.length&&!waits.length)return {cards:[],waits:[]};
  // play the scene once without a camera: when does each thing come?
  const all=[...cards.flatMap(c=>c.kids),...waits];
  for(let s=0;s<=dur;s+=.12){upd.call(self,q,s,t0+s,bt);let open=0;for(const o of all)if(o.t===null){if(seen(o.e,o.top||o.s)>.02)o.t=Math.max(0,s-.06);else open++}if(!open)break}
  const out=[];
  for(const c of cards){const kids=c.kids.filter(o=>o.t!==null),rows=[];
   // a row background without words of its own belongs to the words that come onto it
   const still=c.still.filter(o=>{if(o.e.matches('text'))return true;const on=kids.filter(x=>{const cx=x.b.left+x.b.width/2,cy=x.b.top+x.b.height/2;return cx>o.b.left&&cx<o.b.right&&cy>o.b.top&&cy<o.b.bottom});
    if(!on.length||c.still.some(x=>x!==o&&x.e.matches('text')&&x.b.top>=o.b.top-2&&x.b.bottom<=o.b.bottom+2&&x.b.left>=o.b.left-2&&x.b.right<=o.b.right+2))return true;rows.push([o.e,Math.min(...on.map(x=>x.t)),o.y]);return false});
   const list=[...kids.map(o=>[o.t,Math.max(o.y,...rows.filter(r=>r[1]===o.t).map(r=>r[2]))])].sort((a,b)=>a[0]-b[0]),first=Math.min(...list.map(o=>o[0]));
   const last=Math.max(...list.map(o=>o[1]),...still.map(o=>o.y)),pad=Math.min(46,Math.max(18,c.h-last));
   let y=still.length?Math.max(...still.map(o=>o.y))+pad:0;const steps=[];
   if(!still.length)y=Math.max(...list.filter(o=>o[0]<=first+.05).map(o=>o[1]))+pad;
   y=Math.min(c.h,Math.max(y,70));const base=y;
   for(const [t,b] of list){const n=Math.min(c.h,b>=last-2?c.h:b+pad);if(n>y+4){steps.push([t,n-y]);y=n}}
   if(y<c.h-1){if(steps.length)steps[steps.length-1][1]+=c.h-y;else continue}
   if(c.h-base<60&&!rows.length)continue;
   out.push({...c,base,steps,rows})}
  return {cards:out,waits:waits.filter(o=>o.t!==null&&o.t>.35).map((o,i)=>({...o,g:skeleton(o,i)}))}}
 const NOW={};
 for(const name of Object.keys(K)){if(!name.startsWith('PFX_'))continue;const f=K[name];
  K[name]=function(...a){const k=f.apply(this,a);if(!k||typeof k.svg!=='string'||!k.upd)return k;
   k.svg='<g data-k="lcroot"></g>'+k.svg;const u=k.upd;let L0=null;
   k.upd=function(q,lt,t,bt,...r){
    if(!L0){try{const sc=(typeof P!=='undefined'&&P.scenes||[]).find(s=>s.kind===name);L0=prepare(q,u,this,bt,sc?Math.min(20,sc.end-sc.start):12,t-lt)}catch(e){console.warn('living cards off in '+name+': '+e);L0={cards:[],waits:[]}}}
    const v=u.call(this,q,lt,t,bt,...r);
    for(const c of L0.cards){let h=c.base;for(const [s,d] of c.steps)h+=d*ss((lt-s+LEAD)/GROW);c.r.setAttribute('height',h.toFixed(1));for(const [e,H] of c.same)e.setAttribute('height',Math.max(0,H-c.h+h).toFixed(1));
     for(const [e,s] of c.rows)e.style.opacity=ss((lt-s+.2)/.3)}
    L0.waits.forEach((o,i)=>{o.g.style.opacity=lt>o.t+.5?0:(1-ss((lt-o.t)/.35))*(.82+.18*Math.sin(t*3.4-i*.9))});
    return v};return k}}
})();

// ===================== Cinema pass (owner 27 Dec 2026: smoother, more realistic) =====================
// Runs last. 1) every flat colour in this project's scenes becomes a softly lit surface (one light, top left),
// 2) entrances settle without the old jump, 3) a slow light and a vignette give each frame depth,
// 4) cards stay hidden until their spoken word, 5) scenes push each other out instead of fading through each other.
(function(){
 const hex=h=>{h=h.slice(1);if(h.length===3)h=[...h].map(c=>c+c).join('');return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
 const mix=(c,to,k)=>'#'+c.map((v,i)=>Math.round(v+(to[i]-v)*k).toString(16).padStart(2,'0')).join('');
 const lum=c=>(c[0]*.3+c[1]*.59+c[2]*.11)/255;
 // warm light above left, cool shade below right; near-white stays clean paper, near-black gets a faint sheen
 const tones=c=>{const l=lum(c),up=l>.84?0:l<.12?.16:.24,dn=l>.84?.045:.24;return [mix(c,[255,250,235],up),mix(c,c,0),mix(c,[10,24,48],dn)]};
 // ids carry the scene number: hidden scenes share the page, and a gradient inside a hidden scene paints nothing
 let NS=0;
 function lit(svg){const used={},ns='cz'+(NS++);
  svg=svg.replace(/<(path|rect|circle|ellipse|polygon)\b([^>]*?)\bfill="(#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3})"([^>]*)>/g,(m,tag,a,h,b)=>{
   if(/data-flat/.test(a+b))return m;
   const r=tag==='circle',id=ns+(r?'r':'l')+h.slice(1).toLowerCase();used[id]=[h,r];return `<${tag}${a}fill="url(#${id})"${b}>`});
  const defs=Object.entries(used).map(([id,[h,r]])=>{const [hi,mid,lo]=tones(hex(h));
   return r?`<radialGradient id="${id}" cx=".36" cy=".3" r=".82"><stop offset="0" stop-color="${hi}"/><stop offset=".5" stop-color="${mid}"/><stop offset="1" stop-color="${lo}"/></radialGradient>`
    :`<linearGradient id="${id}" x1="0" y1="0" x2=".55" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset=".45" stop-color="${mid}"/><stop offset="1" stop-color="${lo}"/></linearGradient>`}).join('');
  return `<defs>${defs}<radialGradient id="${ns}V" cx=".5" cy=".46" r=".78"><stop offset=".56" stop-color="#04140a" stop-opacity="0"/><stop offset="1" stop-color="#04140a" stop-opacity=".2"/></radialGradient><radialGradient id="${ns}K"><stop offset="0" stop-color="#fffbe8" stop-opacity=".3"/><stop offset="1" stop-color="#fffbe8" stop-opacity="0"/></radialGradient></defs>`+svg.replace(/(<rect[^>]*\/>)/,`$1<circle data-k="czkey" cx="0" cy="0" r="760" fill="url(#${ns}K)"/>`)+`<rect x="-60" y="-60" width="1200" height="2040" fill="url(#${ns}V)" pointer-events="none"/>`}
 // scene change: the new place pushes the old one out to the left, like a camera moving on. The old cross-fade showed two scenes
 // through each other for half a second. Scene 1 starts at once: frame 1 is the hook.
 const PUSH=.46,ss=p=>{p=Math.max(0,Math.min(1,p));return p*p*p*(p*(6*p-15)+10)};
 function push(n,lt){if(!n)return;const old=n.previousElementSibling;n.style.opacity=1;n.style.transform='none';n.style.boxShadow='none';
  if(!old||!old.classList.contains('scene')||lt>=PUSH)return;
  const p=ss(lt/PUSH);
  n.style.transform=`translateX(${((1-p)*100).toFixed(3)}%)`;n.style.boxShadow='0 0 60px rgba(4,20,10,.45)';
  old.style.transform=`translateX(${(-p*34).toFixed(3)}%)`}
 // the first full-frame rect is the background: the moving key light goes right above it, the vignette on top of all
 for(const name of Object.keys(K)){if(!name.startsWith('PFX_'))continue;const f=K[name];
  K[name]=function(...a){const k=f.apply(this,a);k.svg=lit(k.svg);
   const u=k.upd;k.upd=function(q,lt,t,bt){const e=q('czkey');if(e){T(e,{x:320+Math.sin(t*.23)*170,y:420+Math.cos(t*.19)*120});push(e.closest('.scene'),lt)}return u.call(this,q,lt,t,bt)};return k}}
 // idle motion used to start at full size the moment an entrance ended (a visible 3-5 px jump): let it grow in
 const grow=p=>{const x=Math.max(0,Math.min(1,p));return x*x*x};
 popIn=function(el,p,t,i=0,dy=80,bob=5){if(!el)return;T(el,{y:L(dy,0,eo(p))+Math.sin(t*1.6+i)*bob*grow(p),s:L(.62,1,p),o:cl(p*2.6)})};
 slideIn=function(el,p,dx=-140,t=0,i=0){if(!el)return;T(el,{x:L(dx,0,eo(p)),y:Math.sin(t*1.4+i)*4*grow(p),o:cl(p*2.4)})};
 pulse=function(el,p,t){if(!el)return;T(el,{s:L(.6,1,eo(p))+Math.sin(t*4)*.035*grow(p),r:t*20,o:cl(p*2)})};
 // nothing shows before the voice names it: the starter's grey 16 % 'ghost' cards looked like washed-out, unfinished pictures
 const G1=popG,G2=slideG;
 popG=function(el,lt,b,...r){if(el&&lt<b){T(el,{o:0});return}G1(el,lt,b,...r)};
 slideG=function(el,lt,b,...r){if(el&&lt<b){T(el,{o:0});return}G2(el,lt,b,...r)};
})();

// ===================== Talking shot (2 Jan 2027) =====================
// Waist up, two people who look at each other and talk, or one person alone: the shot between place() (whole person) and closeup() (hands).
//   svg: `${meet('buyer','m1',{time:'day',city:'europe',
//           left:{outfit:'salwar',top:'#1c7c74',glasses:1}, right:{outfit:'suit',top:'#22304f',skin:'#f0c9a4'},
//           lines:[['L','৫০০ জোড়া জুতা'],['R','আগে স্যাম্পল পাঠান']], item:`...product, drawn from 0,0 upwards, about 220 px wide...`})}`      FIRST in svg, id unique in the video
//   upd: meetUpd(q,'m1',lt,t,{at:[bt(1),bt(3)], mood:{L:[[0,0],[bt(3),1]],R:.3}})
// left / right = the looks of human() (same look as in the wide shots; h:.94 makes one smaller). Only one of them given = one person, closer.
// lines = at most 4 speech bubbles [who, text] or [who, line 1, line 2], at most 18 letters a line; line i appears at `at[i]`, its speaker opens the mouth and
//   uses the hands, the other one looks and nods. Without lines: say:[[bt(0),'L'],[bt(2),'R'],[bt(4),'']] = who talks from when on ('' = nobody).
// table:false = no table (factory hall, farm). poses:{L:[[0,'think'],[bt(2),'welcome']]} overrides the gestures.
// Faces stand at y 700-960, bubbles at y 330-640 (or your own card there, then without lines), the subtitle band lies on the table.
(function(){ // own scope: a scene file may use any of these names itself
if(typeof window.meet==='function'||typeof window.place!=='function'||typeof window.human!=='function')return;
const F='data-flat="1"',FX='style="transform-box:view-box;transform-origin:0 0"',ss=p=>{p=Math.max(0,Math.min(1,p));return p*p*p*(p*(6*p-15)+10)},n2=v=>(+v).toFixed(2);
const px=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,k)=>{const p=px(a),r=px(b);return '#'+p.map((v,i)=>Math.round(v+(r[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const WOOD={day:'#b98752',evening:'#9a6a3e',night:'#6b492c'},AIR={day:['#e9f2f0',.34],evening:['#f0cfae',.22],night:['#0d1a38',.3]},ST={};
const table=(id,tm,item)=>{const w=WOOD[tm];return `<g data-fixed="1" transform="translate(0 -40)"><defs><linearGradient id="${id}tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(w,'#ffffff',.2)}"/><stop offset=".25" stop-color="${w}"/><stop offset="1" stop-color="${mix(w,'#1a0e04',.5)}"/></linearGradient></defs>
 <ellipse ${F} cx="540" cy="1432" rx="640" ry="34" fill="#0a0f14" opacity=".28"/><path ${F} d="M-80 1428Q540 1408 1160 1428V2040H-80Z" fill="url(#${id}tb)"/><path ${F} d="M-80 1428Q540 1408 1160 1428V1437Q540 1417 -80 1437Z" fill="#fff" opacity=".38"/>
 ${[0,1,2,3,4,5].map(i=>`<path d="M-80 ${1470+i*i*17}Q540 ${1448+i*i*17} 1160 ${1474+i*i*17}" fill="none" stroke="#3b220c" stroke-width="${2+i*.6}" opacity=".15"/>`).join('')}
 <g transform="translate(150 1700) rotate(-9)"><rect ${F} x="-118" y="-74" width="250" height="160" fill="#0a0f14" opacity=".2"/><rect ${F} x="-125" y="-84" width="250" height="160" fill="#fffdf6"/><path d="M-96 -46H60M-96 -16H92M-96 14H84M-96 44H20" stroke="#a9b6bf" stroke-width="8"/></g>
 <g transform="translate(930 1712)"><ellipse ${F} cx="10" cy="14" rx="96" ry="34" fill="#0a0f14" opacity=".25"/><ellipse ${F} rx="88" ry="30" fill="#e6ecef"/><path ${F} d="M-54 -78Q-52 -8 -26 2H26Q52 -8 54 -78Z" fill="#f6f9fa"/><path ${F} d="M10 -78Q14 -10 4 2H26Q52 -8 54 -78Z" fill="#0a1428" opacity=".1"/><ellipse ${F} cy="-78" rx="54" ry="15" fill="#dfe7ea"/><ellipse ${F} cy="-76" rx="45" ry="11" fill="#7a431c"/><path d="M54 -62q40 0 30 30q-8 20 -36 20" fill="none" stroke="#f6f9fa" stroke-width="11"/></g>
 ${item?`<g transform="translate(540 1420)"><ellipse ${F} cx="0" cy="4" rx="140" ry="16" fill="#0a0f14" opacity=".32"/>${item}</g>`:''}</g>`};
// y of the feet and height in px: far below the picture, so the frame ends at the waist
const SPOT={L:[268,2190,1480],R:[806,2190,1480],one:[540,2330,1660]};
window.meet=function(kind,id,o={}){
 const tm=o.time||'day',who=['L','R'].filter(s=>o[s==='L'?'left':'right']),one=who.length===1,x1=o.x||SPOT.one[0];
 if(!who.length)throw new Error('meet: give left and/or right (the looks of human())');
 const man=s=>{const p={...o[s==='L'?'left':'right']},[x,y,h]=one?[x1,SPOT.one[1],SPOT.one[2]]:SPOT[s],k=p.h||1;delete p.h;return human(id+s,x,y-(1-k)*130,Math.round(h*k),p)};
 const tb=o.table!==false;
 const bub=(o.lines||[]).slice(0,4).map((l,i)=>{const s=l[0],rows=l.slice(1,3),top=one||s==='L',h=46+rows.length*64,hx=one?x1:SPOT[s][0],y=s==='L'||one?330:one?330:360+(o.lines.some(q=>q[0]==='L')?126:0);
  return `<g data-k="${id}_b${i}" ${FX} opacity="0" data-x="${hx}" data-y="${y}" data-h="${h}" data-n="${Math.max(...rows.map(r=>[...r].length))}"><g data-fixed="1"><path ${F} data-k="${id}_s${i}" d="M0 0" fill="#04140a" opacity=".2"/><path ${F} data-k="${id}_p${i}" d="M0 0" fill="#ffffff"/>${rows.map((r,j)=>`<text data-k="${id}_t${i}${j}" x="0" y="${y+68+j*64}" font-family="B,Pop,Inter" font-size="50" font-weight="800" fill="${j?'#0e6e3a':'#14233a'}" text-anchor="middle">${r}</text>`).join('')}</g></g>`}).join('');
 return `<g data-meet="${who.join('')}" data-k="${id}"><g data-k="${id}_bg" ${FX}>${place(kind,id+'pl',{time:tm,accent:o.accent,sign:o.sign,city:o.city,goods:o.goods})}</g><rect ${F} x="-80" y="-80" width="1240" height="2080" fill="${AIR[tm][0]}" opacity="${AIR[tm][1]}"/>
 <g data-k="${id}_fg" ${FX}>${who.map(man).join('')}${tb?table(id,tm,o.item):''}</g>${tm==='night'?`<defs><radialGradient id="${id}lg"><stop offset="0" stop-color="#f3f8f0" stop-opacity=".85"/><stop offset=".4" stop-color="#f3f8f0" stop-opacity=".5"/><stop offset="1" stop-color="#f3f8f0" stop-opacity="0"/></radialGradient></defs><ellipse ${F} cx="212" cy="112" rx="400" ry="150" fill="url(#${id}lg)"/>`:''}${bub}</g>`};
window.meetUpd=(q,id,lt,t,o={})=>{ST[id]=o};
// bubble: a plate around its text with a tail toward the speaker's head
const plate=(x,y,w,h,tx)=>{const r=34,l=x-w/2,R=x+w/2,b=y+h,a=Math.max(l+r+14,Math.min(R-r-14,tx));return `M${l+r} ${y}H${R-r}Q${R} ${y} ${R} ${y+r}V${b-r}Q${R} ${b} ${R-r} ${b}H${a+24}Q${a+10} ${b+26} ${tx+(tx<a?-6:6)} ${b+46}Q${a-14} ${b+26} ${a-22} ${b}H${l+r}Q${l} ${b} ${l} ${b-r}V${y+r}Q${l} ${y} ${l+r} ${y}Z`};
const size={};
const move=(q,id,who,lt,t)=>{
 const o=ST[id]||{},at=o.at||[],B=[];for(let i=0;i<4;i++){const e=q(id+'_b'+i);if(e)B.push(e)}
 // who speaks from when on
 const side=i=>{const x=+B[i].getAttribute('data-x');return who.length===1?who:x<540?'L':'R'};
 const say=o.say||(at.length?at.slice(0,B.length).map((s,i)=>[s,side(i)]):[]);
 // somebody talks until the next one starts, at most 2.6 s for one bubble
 const talk=s=>{const k=[[0,0]];say.forEach(([a,w],i)=>{const end=say[i+1]?say[i+1][0]:1e3,stop=Math.min(end,a+(o.say?1e3:2.6));if(w===s){k.push([a,1]);if(!(say[i+1]&&say[i+1][1]===s&&stop===end))k.push([stop,0])}});return k};
 // slow push in, leaning a little toward the one who speaks
 let lean=0;say.forEach(([a,w])=>{const k=ss((lt-a+.25)/1.1);lean+=((w==='L'?1:w==='R'?-1:0)-lean)*k});if(who.length===1)lean=0;
 const z=1+.045*ss(lt/7),bg=q(id+'_bg'),fg=q(id+'_fg'),sw=Math.sin(t*.5);
 const zb=1.5*(1+.02*ss(lt/7));bg.setAttribute('transform',`translate(${n2(540+lean*9+sw*5)} 1060) scale(${n2(zb*1000)/1000}) translate(-540 -900)`);
 fg.setAttribute('transform',`translate(${n2(540+lean*15+sw*3)} 1050) scale(${z.toFixed(4)}) translate(-540 -1050)`);
 for(const s of who){const on=talk(s),dir=who.length===1?0:s==='L'?1:-1,P=o.poses&&o.poses[s],hand=s==='R'&&who.length>1?['explainL']:['explain'];
  const poses=P||on.map(([a,v],i)=>[a,v?hand[0]:'idle']),md=o.mood&&o.mood[s]!==undefined?o.mood[s]:.25;
  humanUpd(q,id+s,lt,t,{poses,mood:md,look:o.look&&o.look[s]!==undefined?o.look[s]:dir*.95,say:on,nod:who.length===1?0:1})}
 B.forEach((e,i)=>{const a=at[i]===undefined?1e9:at[i],nx=at.findIndex((v,j)=>j>i&&B[j]&&side(j)===side(i)),out=nx<0?0:ss((lt-at[nx]+.1)/.22),p=Math.max(0,Math.min(1,(lt-a+.06)/.42)),sp=p<=0?0:1-Math.exp(-6.5*p)*Math.cos(7*p);
  e.setAttribute('opacity',n2(Math.min(1,p*3)*(1-out)));if(p<=0)return;
  const hx=+e.getAttribute('data-x'),y=+e.getAttribute('data-y'),h=+e.getAttribute('data-h'),key=id+i;let w=size[key];
  if(!w){let m=0;[0,1].forEach(j=>{const x=q(id+'_t'+i+j);if(x&&x.getComputedTextLength)m=Math.max(m,x.getComputedTextLength())});w=Math.min(940,(m||+e.getAttribute('data-n')*25)+84);if(m)size[key]=w}
  const x=Math.max(72+w/2,Math.min(1008-w/2,hx)),d=plate(x,y,w,h,hx+(hx<540?20:-20)*(who.length===1?0:1));
  q(id+'_p'+i).setAttribute('d',d);const sh=q(id+'_s'+i);sh.setAttribute('d',d);sh.setAttribute('transform','translate(5 10)');[0,1].forEach(j=>{const n=q(id+'_t'+i+j);if(n)n.setAttribute('x',n2(x))});
  const k=.72+.28*sp,f=Math.sin(t*1.3+i*2)*3;e.setAttribute('transform',`translate(${hx} ${n2(y+h+46+f)}) scale(${n2(k*1000)/1000}) translate(${-hx} ${-(y+h+46)})`)})};
for(const name of Object.keys(K)){const f=K[name];if(typeof f!=='function')continue;
 K[name]=function(...a){const k=f.apply(this,a);const ids=k&&typeof k.svg==='string'?[...k.svg.matchAll(/data-meet="([^"]*)" data-k="([^"]+)"/g)].map(m=>[m[2],m[1]]):[];if(!ids.length)return k;
  const u=k.upd;k.upd=function(q,lt,t,...r){const v=u&&u.call(this,q,lt,t,...r);ids.forEach(([i,w])=>move(q,i,w,lt,t));return v};return k}}
})();

// ===================== Close-ups (30 Dec 2026) =====================
// The camera goes in: what the person sees and does, big enough to read on a phone. One or two scenes of a video, between the wide shots.
//   svg: `${closeup('laptop','c1',{sleeve:'#2f7f88',screen:`...drawing...`})}`      comes FIRST, like place(); id unique in the video
// kinds and the canvas of `screen` (0,0 = its top left corner):
//   laptop 900x560 (website, search, spreadsheet, e-mail)    phone 480x900 (chat, call, app, bank message)
//   paper  760x880 (contract, invoice, LC, list; a pen writes)    product: 0,0 = middle of its BOTTOM edge, held in two hands, w = its width (default 600)
// options: time 'day'|'evening'|'night', skin, sleeve (= the colour the person wears), accent, w (product)
// upd (optional): closeUpd(q,'c1',lt,t,{tap:[[bt(1),450,120],[bt(3),200,400]]})   cursor, thumb or pen goes there and taps on that second.
// Subtitle band y 1400-1600 is desk, sleeve or air. Free for one heading: y 180-280 (the logo is above it). Hands type, breathe and hold by themselves.
(function(){ // own scope: a scene file may use any of these names itself
if(typeof window.closeup==='function')return;
const F='data-flat="1"',R=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`,P=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`,S=(d,c,w,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),px=h=>{if(h.length===4)h='#'+[...h.slice(1)].map(c=>c+c).join('');return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16))};
const mix=(a,b,k)=>{const p=px(a),r=px(b);return '#'+p.map((v,i)=>Math.round(v+(r[i]-v)*k).toString(16).padStart(2,'0')).join('')},dk=(c,k=.3)=>mix(c,'#0a1428',k),li=(c,k=.3)=>mix(c,'#fff6e8',k);
const lg=(id,st,h)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${h?1:0}" y2="${h?0:1}">${st.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
const rg=(id,st)=>`<radialGradient id="${id}">${st.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
const TM={day:{w:['#cfe0d8','#eef3e8'],b:'#ffffff',o:.55,d:['#c1915c','#8a5f34'],veil:0},evening:{w:['#7d6a74','#e6b58c'],b:'#ffd79a',o:.6,d:['#a87443','#61401f'],veil:.08},night:{w:['#0f1d3a','#2a4168'],b:'#ffcf87',o:.5,d:['#6e4a2a','#2f1e10'],veil:.2}};
const soft=(id,x,y,rx,ry,o)=>`<ellipse ${F} cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id}bk)" opacity="${o}"/>`,shade=(id,x,y,rx,ry,o=.5)=>`<ellipse ${F} cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id}sh)" opacity="${o}"/>`;
// the room far out of focus: big soft shapes, no filter (a blur filter would slow every frame down)
const room=(id,tm,ac)=>`${R(-80,-80,1240,2080,`url(#${id}wl)`,F)}<g data-k="${id}_bg">${[[60,480,300,760,.5],[1010,560,330,820,.4],[540,1500,900,460,.3]].map(([x,y,a,b,o])=>`<ellipse ${F} cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#${id}sd)" opacity="${o}"/>`).join('')}<ellipse ${F} cx="90" cy="620" rx="190" ry="330" fill="url(#${id}ac)" opacity=".5"/>${N(9,i=>soft(id,(i*239+90)%1080,150+(i*173)%640,46+(i*37)%58,46+(i*37)%58,tm.o*(.35+(i%3)*.2)))}</g>`;
const desk=(id,y)=>`${R(-80,y,1240,2000-y,`url(#${id}dk)`,F)}${N(7,i=>S(`M-80 ${y+34+i*i*17}C300 ${y+22+i*i*17} 700 ${y+52+i*i*17} 1160 ${y+30+i*i*17}`,'#3b220c',2+i*.5,'opacity=".16"'))}${R(-80,y,1240,5,'#fff',F+' opacity=".3"')}`;
// ---- hands. A finger is one rounded limb with a lit side, a crease and a nail
const fing=(x,y,a,l,w,sk,nail=1)=>`<g transform="translate(${x} ${y}) rotate(${a})">${S(`M0 0V${-l}`,dk(sk,.3),w+3,F)}${S(`M0 0V${-l}`,sk,w,F)}${S(`M${-w*.2} -4V${-l+4}`,li(sk,.28),w*.24,F+' opacity=".7"')}${S(`M${-w*.28} ${-l*.52}Q0 ${-l*.52-5} ${w*.28} ${-l*.52}`,dk(sk,.35),2,'opacity=".55"')}${nail?`<rect ${F} x="${-w*.27}" y="${-l-w*.3}" width="${w*.54}" height="${w*.62}" rx="${w*.25}" fill="${li(sk,.5)}"/>`:''}</g>`;
const arm=(x0,y0,x1,y1,w0,w1,sk,sl)=>{const a=Math.atan2(y1-y0,x1-x0),nx=-Math.sin(a),ny=Math.cos(a),at=(k,w)=>[x0+(x1-x0)*k,y0+(y1-y0)*k].map((v,i)=>[v+(i?ny:nx)*w,v-(i?ny:nx)*w]),q=(k,w)=>{const [[ax,bx],[ay,by]]=at(k,w);return [`${ax.toFixed(1)} ${ay.toFixed(1)}`,`${bx.toFixed(1)} ${by.toFixed(1)}`]};
 const A=q(0,w0),B=q(.2,w0*1.06),C=q(.13,w0*1.34),C2=q(.2,w0*1.38),D=q(1,w1),H=q(.13,w0*.5),H2=q(1,w1*.35);
 return `${P(`M${A[0]}L${B[0]}L${B[1]}L${A[1]}Z`,sk,F)}${P(`M${C[0]}L${D[0]}L${D[1]}L${C[1]}Z`,sl,F)}${P(`M${H[0]}L${H2[0]}L${D[0]}L${C[0]}Z`,dk(sl,.35),F+' opacity=".45"')}${P(`M${C[0]}L${C2[0]}L${C2[1]}L${C[1]}Z`,dk(sl,.22),F)}`};
// back of a hand on the keyboard, wrist at 0,0, fingers up; m = 1 left hand (thumb to the right), -1 right hand
const typing=(id,h,x,y,m,sk)=>`<g data-k="${id}_h${h}"><g transform="translate(${x} ${y}) scale(${m*1.12} 1.12) rotate(9)">${fing(44,-48,48,70,31,sk)}${[[-47,-104,-9,62,25],[-17,-116,-3,80,27],[14,-116,3,84,27],[43,-104,9,72,26]].map(([a,b,r,l,w],i)=>`<g data-k="${id}_f${h}${i}">${fing(a,b,r,l,w,sk)}</g>`).join('')}${P('M-36 14Q-44 -40 -62 -88Q-64 -120 -34 -124Q6 -134 46 -122Q62 -114 58 -84Q50 -34 36 14Z',sk)}${N(4,i=>S(`M${-48+i*30} -106q10 -8 20 0`,dk(sk,.3),2.4,'opacity=".5"'))}${S('M-20 -84L-14 -20M8 -88L6 -20M34 -82L24 -20',dk(sk,.2),2.4,'opacity=".28"')}</g></g>`;
const clip=(id,w,h,r)=>`<clipPath id="${id}cs"><rect width="${w}" height="${h}" rx="${r}" data-flat="1"/></clipPath>`;
const ring=id=>`<g data-k="${id}_rg" style="opacity:0"><circle r="34" fill="none" stroke="#f0a020" stroke-width="8"/></g>`;
const KD={
laptop(id,o,tm){const keys=N(5,r=>{const y=936+r*r*3.2+r*34,k=(y-915)/275,x0=88-k*50,x1=992+k*50,n=r===4?7:13,w=(x1-x0)/n,h=27+r*4;return N(n,c=>{const s=r===4&&c>1&&c<5;return r===4&&(c===3||c===4)?'':R(x0+c*w+3,y,(r===4&&c===2?w*3:w)-6,h,'#2b333b',`${F} rx="6"`)+R(x0+c*w+3,y,(r===4&&c===2?w*3:w)-6,4,'#59656f',`${F} rx="2" opacity=".8"`)})});
 return {o:[90,322,900,560,10],back:`${desk(id,872)}${shade(id,540,1196,600,54,.75)}`,
  body:`${R(56,288,968,632,'#1b2127',`${F} rx="30"`)}${R(60,292,960,624,'#2d353c',`${F} rx="27"`)}${R(66,298,948,612,'#0d1115',`${F} rx="22"`)}<circle ${F} cx="540" cy="310" r="5" fill="#33424d"/>${R(90,322,900,560,'#ffffff',`${F} rx="10"`)}`,
  front:`${P('M90 322H620L330 882H90Z','#fff',F+' opacity=".05"')}${P('M56 912H1024L1084 1186Q1088 1204 1068 1204H12Q-8 1204 -4 1186Z','#b7c0c7',F)}${P('M56 912H1024L1027 926H53Z','#7d878f',F)}${P('M78 928H1002L1046 1130H34Z','#98a3ab',F)}${keys}${P('M-4 1184H1084L1080 1204H0Z','#8b959d',F)}${P('M420 1142H660L672 1182H408Z','#a7b1b9',F)}
  ${arm(300,1212,-60,1980,40,120,o.skin,o.sleeve)}${arm(782,1212,1140,1980,40,120,o.skin,o.sleeve)}${shade(id,300,1140,110,46,.55)}${shade(id,782,1140,110,46,.55)}${typing(id,0,300,1216,1,o.skin)}${typing(id,1,782,1216,-1,o.skin)}`,
  cur:`<g data-k="${id}_cu" style="opacity:0">${P('M0 0V54L13 42L22 64L33 59L24 38L42 37Z','#111820',F)}${S('M0 0V54L13 42L22 64L33 59L24 38L42 37Z','#fff',4)}</g>`}},
phone(id,o,tm){return {o:[300,340,480,900,34],back:`${soft(id,540,820,620,760,.35)}`,
  body:`${arm(800,1300,1080,2020,96,170,o.skin,o.sleeve)}${P('M640 1262Q660 1400 800 1412Q948 1392 938 1190Q926 1040 856 900Q824 850 790 880V1262Z',dk(o.skin,.12),F)}${R(264,300,552,980,'#11161b',`${F} rx="66"`)}${R(268,304,544,972,'#3c464f',`${F} rx="62"`)}${R(276,312,528,956,'#0b0f13',`${F} rx="56"`)}${R(300,340,480,900,'#ffffff',`${F} rx="34"`)}`,
  front:`${P('M300 374Q300 340 334 340H600L420 1240H334Q300 1240 300 1206Z','#fff',F+' opacity=".05"')}${R(480,352,120,26,'#0b0f13',`${F} rx="13"`)}${N(4,i=>`<g transform="translate(${246-(i===3?-6:i===1?4:0)} ${846+i*92}) rotate(86)">${fing(0,0,0,40,60-i*3,o.skin,0)}</g>`)}`,
  cur:`<g data-k="${id}_th">${S('M330 400Q250 250 60 110',dk(o.skin,.3),83,F)}${S('M330 400Q250 250 60 110',o.skin,80,F)}${S('M312 372Q230 230 58 96',li(o.skin,.25),18,F+' opacity=".6"')}<ellipse ${F} cx="44" cy="96" rx="25" ry="17" fill="${li(o.skin,.5)}" transform="rotate(38 44 96)"/>${S('M150 168q16 -12 18 -34',dk(o.skin,.35),3,'opacity=".5"')}</g>`}},
paper(id,o,tm){return {o:[160,350,760,880,2],top:1,back:`${R(-80,-80,1240,2080,`url(#${id}dk)`,F)}${N(9,i=>S(`M-80 ${60+i*230}C300 ${20+i*230} 760 ${110+i*230} 1160 ${50+i*230}`,'#3b220c',3,'opacity=".15"'))}${soft(id,260,320,700,620,.5)}<g transform="translate(985 190)">${shade(id,8,16,130,120,.6)}<circle ${F} r="96" fill="#e9eef0"/><circle ${F} r="78" fill="#5d3517"/><circle ${F} r="78" fill="url(#${id}bk)" opacity=".25"/>${S('M92 24q56 10 40 -44','#e9eef0',20)}</g><g transform="translate(70 210) rotate(-14)">${R(-90,-60,180,120,o.accent,'rx="10"')}${R(-90,-60,24,120,dk(o.accent),F)}</g>`,
  body:`<g transform="rotate(2.6 540 800)">${R(128,322,828,944,'#000',F+' opacity=".18"')}${R(118,312,828,944,'#e7e3d6',F)}</g>${R(128,322,828,944,'#000',F+' opacity=".16"')}${R(120,312,840,952,'#fffdf7',F)}`,
  front:`${P('M120 312H960V340H120Z','#000',F+' opacity=".03"')}`,
  cur:`<g data-k="${id}_pn"><g transform="translate(-44 -62)">${arm(190,250,560,900,62,150,o.skin,o.sleeve)}${shade(id,110,150,150,70,.45)}${fing(214,190,-78,98,44,dk(o.skin,.1),0)}${fing(200,236,-86,100,42,dk(o.skin,.1),0)}${P('M66 150Q30 220 90 272Q170 326 244 270Q286 214 236 150Q180 96 120 104Z',o.skin,F)}</g><g transform="rotate(121)">${R(-9,-300,18,264,o.accent,`${F} rx="6"`)}${R(-9,-300,6,264,'#fff',F+' opacity=".35"')}${P('M-9 -38H9L2 0H-2Z','#d9b34a',F)}${R(-9,-60,18,10,'#e9d28a',F)}</g><g transform="translate(-44 -62)">${fing(212,150,-70,116,44,o.skin)}${fing(150,236,-38,96,44,o.skin)}</g></g>`}},
product(id,o,tm){const w=o.w/2,x0=540-w,x1=540+w,y=1010,g=m=>`<g transform="translate(${m<0?x0:x1} ${y}) scale(${-m} 1)">`;
 return {o:[540,1230,0,0,0],back:`${soft(id,540,820,700,620,.75)}`,free:1,
  body:`${[-1,1].map(m=>`${arm(m<0?x0-26:x1+26,y+126,m<0?-40:1120,2010,66,150,o.skin,o.sleeve)}${g(m)}${N(4,i=>`<g transform="translate(-34 ${-66+i*52}) rotate(90)">${fing(0,0,0,86-(i===3?16:0),50,dk(o.skin,.16),0)}</g>`)}</g>`).join('')}${shade(id,540,1240,w*1.05,40,.5)}`,
  front:[-1,1].map(m=>`${g(m)}${P('M-66 -76Q-96 20 -84 110Q-60 190 6 172Q34 150 26 96Q26 30 -4 -40Q-26 -96 -66 -76Z',o.skin,F)}${P('M-66 -76Q-96 20 -84 110Q-60 190 -26 178Q-54 60 -40 -80Z',dk(o.skin,.35),F+' opacity=".35"')}${fing(-14,70,38,142,54,o.skin)}</g>`).join(''),cur:''}}};
window.closeup=function(kind,id,o={}){
 const f=KD[kind];if(!f)throw new Error('closeup: unknown kind '+kind+' (use '+Object.keys(KD).join(' ')+')');
 const tm=TM[o.time||'day'];o={skin:'#b57d54',sleeve:'#3b82b8',accent:'#0e6e3a',w:600,screen:'',...o};
 const k=f(id,o,tm),[x,y,w,h,r]=k.o;
 return `<defs>${lg(id+'wl',[[0,tm.w[0]],[.55,tm.w[1]],[1,dk(tm.w[1],.35)]])}${lg(id+'dk',[[0,tm.d[0]],[1,tm.d[1]]])}${rg(id+'bk',[[0,tm.b,.8],[.6,tm.b,.35],[1,tm.b,0]])}${rg(id+'sd',[[0,dk(tm.w[0],.45),.7],[.6,dk(tm.w[0],.4),.25],[1,dk(tm.w[0],.4),0]])}${rg(id+'ac',[[0,o.accent,.55],[.5,o.accent,.22],[1,o.accent,0]])}${rg(id+'lgo',[[0,'#f3f8f0',.85],[.4,'#f3f8f0',.5],[1,'#f3f8f0',0]])}${rg(id+'sh',[[0,'#0a0f14',.6],[.6,'#0a0f14',.28],[1,'#0a0f14',0]])}${k.free?'':clip(id,w,h,r)}</defs>`
  +`<g data-close="${kind}" data-k="${id}">${k.top?'':room(id,tm,o.accent)}${k.back}${o.time==='night'?`<ellipse ${F} cx="212" cy="162" rx="420" ry="190" fill="url(#${id}lgo)"/>`:''}<g data-k="${id}_ob">${k.body}<g transform="translate(${x} ${y})"><g ${k.free?'':`clip-path="url(#${id}cs)"`}>${o.screen}</g></g>${tm.veil&&kind==='paper'?R(120,312,840,952,'#20304f',`${F} opacity="${tm.veil}"`):''}${k.front}<g transform="translate(${x} ${y})">${ring(id)}${k.cur}</g></g></g>`};
// where the pointer rests before the first tap, and its glide: starts early, lands softly just before the tap
const REST={laptop:[640,430],phone:[330,640],paper:[560,640]},ST={},es5=p=>{p=Math.max(0,Math.min(1,p));return p*p*p*(p*(6*p-15)+10)};
window.closeUpd=(q,id,lt,t,o={})=>{ST[id]=o};
const pos=(kind,tap,lt)=>{let [x,y]=REST[kind],hit=9,busy=0;for(const [s,a,b] of tap){const k=es5((lt-(s-.62))/.56);x+=(a-x)*k;y+=(b-y)*k;if(lt>=s)hit=lt-s;if(k>0&&lt<s+.35)busy=1}return [x,y,hit,busy]};
const move=(q,id,kind,lt,t)=>{
 const tap=(ST[id]&&ST[id].tap)||[],e=k=>q(id+k),sw=Math.sin(t*.7);
 const bg=e('_bg');if(bg)T(bg,{x:Math.sin(lt*.3)*16+lt*1.5,y:sw*3});
 T(e('_ob'),{s:1+.028*es5(lt/7),y:sw*(kind==='laptop'||kind==='paper'?0:7),x:kind==='product'?Math.sin(t*.5)*8:0,r:kind==='product'||kind==='phone'?Math.sin(t*.6)*.7:0});
 const last=tap.length?tap[tap.length-1]:null;
 if(kind==='product')return;
 const [x,y,hit,busy]=pos(kind,tap,lt),rg=e('_rg'),press=hit<.24?Math.sin(hit/.24*Math.PI):0;
 if(rg){T(rg,{x,y,s:.5+Math.min(1,hit/.5)*.9});rg.style.opacity=last&&hit<.5?1-hit/.5:0}
 if(kind==='laptop'){const c=e('_cu');T(c,{x,y,s:1-.14*press});c.style.opacity=last&&lt>tap[0][0]-.7?1:0;
  // typing in bursts, like somebody who thinks in between; the right hand rests while the cursor moves
  for(let h=0;h<2;h++){const on=h&&busy?0:es5((Math.sin(t*.9+h*.5)+.75)*1.6);T(e('_h'+h),{x:Math.sin(t*1.3+h*2)*9*on,y:Math.sin(t*1.1+h)*4});
   for(let i=0;i<4;i++){const v=Math.max(0,Math.sin(t*(8.6+h*.9)+i*1.9+h*2.2+Math.sin(t*2.3+i)*1.2));T(e('_f'+h+i),{y:v*v*13*on})}}}
 // thumb: its tip is 44,96 in its own drawing, pen: its tip is 0,0; without taps both keep a small living motion
 if(kind==='phone')T0(e('_th'),x-40+(last?0:Math.sin(t*1.2)*8),y-76+(last?0:-Math.max(0,Math.sin(t*1.4))*46)-(hit<.24?0:10),1-.03*press);
 if(kind==='paper')T0(e('_pn'),x+(hit<1.4&&last?Math.sin(t*15)*9+hit*46:0),y+(hit<1.4&&last?Math.cos(t*19)*5:Math.sin(t*1.1)*4-8),1)};
const T0=(n,x,y,s)=>{if(n)n.setAttribute('transform',`translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(3)})`)};
for(const name of Object.keys(K)){const f=K[name];if(typeof f!=='function')continue;
 K[name]=function(...a){const k=f.apply(this,a);const ids=k&&typeof k.svg==='string'?[...k.svg.matchAll(/data-close="([^"]*)" data-k="([^"]+)"/g)].map(m=>[m[1],m[2]]):[];if(!ids.length)return k;
  const u=k.upd;k.upd=function(q,lt,t,...r){const v=u&&u.call(this,q,lt,t,...r);ids.forEach(([kd,i])=>move(q,i,kd,lt,t));return v};return k}}
})();

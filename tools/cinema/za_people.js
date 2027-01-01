// ===================== Living people (28 Dec 2026) =====================
// One rig for every story person: real proportions, breathing, blinking, weight shift, arms that act, a walk without sliding feet.
//   svg: ${human('ar',300,1370,820,{outfit:'panjabi',top:'#e9dcc0',vest:'#7a4a22',beard:1})}   feet at x,y; height in px
//   upd: humanUpd(q,'ar',lt,t,{poses:[[0,'worry'],[bt(2),'phone']],mood:[[0,-1],[bt(2),1]],look:.6})
// poses: explain explainL talkL (hand in front of the chest, L = the other hand) idle point pointL wave phone think welcome worry hips carry talk cheer   mood: -1 sad .. 0 calm .. 1 happy
// look: -1 left .. 1 right (toward the thing the voice names)   walk:[from s,to s,dx px]: comes in from x+dx and stops at x
// talk (and say:[[s,1],[s,0]]) moves the mouth; nod:1 = nods while somebody else speaks
// outfit: shirt tshirt panjabi suit salwar sari   bottom colour, vest, tie, apron, hat:'cap'|'helmet'|'tupi', hair:'short'|'side'|'bald'|'long'|'bun'|'hijab',
// grey:0..1, glasses, beard:1 short 2 full, mustache, skin, hold:'phone'|'paper'|'box'|'sack' (box and sack show with pose carry)
(function(){ // own scope: a scene file may use any of these names itself without breaking the build
const HP={idle:[9,-14,9,-14],talk:[10,-20,30,-78],talkL:[30,-78,10,-20],explain:[10,-18,33,-112],explainL:[33,-112,10,-18],point:[9,-14,80,6],pointL:[80,6,9,-14],wave:[9,-14,128,34],phone:[10,-18,22,-128],think:[24,-84,13,-150],
 welcome:[42,30,42,30],worry:[112,128,112,128],hips:[42,-94,42,-94],carry:[20,-37,20,-37],cheer:[150,14,150,14]};
window.human=function(id,x,y,h=780,o={}){
 const fem=/salwar|sari/.test(o.outfit||''),skin=o.skin||'#b57d54',top=o.top||(fem?'#c2336b':'#3b82b8'),bot=o.bottom||(fem?top:'#3a4252'),out=o.outfit||'shirt';
 const px=h=>{if(h.length===4)h='#'+[...h.slice(1)].map(c=>c+c).join('');return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16))},mixH=(a,b,k)=>{const p=px(a),r=px(b);return '#'+p.map((v,i)=>Math.round(v+(r[i]-v)*k).toString(16).padStart(2,'0')).join('')};
 const dk=(c,k=.28)=>mixH(c,'#0a1428',k),li=(c,k=.25)=>mixH(c,'#ffffff',k);
 const hairC=mixH('#1d1916','#c9c9c9',o.grey||0),hair=o.hair||(fem?'bun':'short'),sh=fem?64:76,long=/panjabi|salwar/.test(out),suit=out==='suit',sari=out==='sari';
 // flat colour plus one shaded side and soft contours, so neither elbow nor knee shows a seam
 const limb=(w0,w1,l,c)=>`<path data-flat="1" d="M${-w0} 0 Q${-w0-2} ${l*.5} ${-w1} ${l} A${w1} ${w1} 0 0 0 ${w1} ${l} Q${w0+2} ${l*.5} ${w0} 0 A${w0} ${w0} 0 0 0 ${-w0} 0Z" fill="${c}"/><path data-flat="1" d="M${w0} 0 Q${w0+2} ${l*.5} ${w1} ${l} L${w1*.3} ${l} Q${w0*.35} ${l*.5} ${w0*.4} 0Z" fill="#0a1428" opacity=".13"/><path data-flat="1" d="M${-w0} 12 Q${-w0-2} ${l*.5} ${-w1} ${l} M${w0} 12 Q${w0+2} ${l*.5} ${w1} ${l}" fill="none" stroke="#0a1428" stroke-width="2.4" stroke-opacity=".22"/>`;
 const bare=out==='tshirt',sl=suit?top:top;
 // hand: palm, thumb and folded fingers; seen from the side of the body
 const hand=s=>`<path d="M-13 -4 Q-17 18 -10 32 Q0 42 11 31 Q17 16 13 -4Z" fill="${skin}"/><path d="M${s*-11} 4 Q${s*-24} 12 ${s*-18} 25 Q${s*-12} 26 ${s*-8} 16Z" fill="${skin}"/><path d="M-4 33 L-4 22 M4 34 L4 22" stroke="${dk(skin,.3)}" stroke-width="2" stroke-linecap="round" opacity=".6"/>`;
 const item=(s)=>s!==1?'':`<g data-k="${id}_it">${o.hold==='paper'?`<g transform="translate(-6 36) rotate(-44)"><rect x="-44" y="-30" width="88" height="112" rx="5" fill="#fffdf6"/><path d="M-30 -8 H30 M-30 10 H30 M-30 28 H14 M-30 46 H22" stroke="#9aa8b5" stroke-width="5"/></g>`:`<g transform="translate(0 26) rotate(-114)"><rect x="-23" y="-52" width="46" height="86" rx="9" fill="#111827"/><rect x="-19" y="-46" width="38" height="72" rx="5" fill="#9fe0c0"/></g>`}</g>`;
 const arm=(s)=>`<g data-k="${id}_u${s}" transform="translate(${s*(sh-17)} -613)"><g data-k="${id}_U${s}">${limb(fem?20:25,fem?17:20,128,sl)}
  <g transform="translate(0 128)"><g data-k="${id}_F${s}">${limb(fem?16:19,bare||fem?12:15,bare?100:104,bare?skin:sl)}${bare?limb(fem?20:24,20,18,sl):`<path d="M-17 94 H17 L16 108 H-16Z" fill="${suit?'#f8fafc':dk(sl,.16)}"/>`}
  <g transform="translate(0 112)">${item(s)}${hand(s)}</g></g></g></g></g>`;
 const shoe=fem?dk(top,.35):(o.shoe||'#2b211b');
 const leg=(s)=>`<g transform="translate(${s*27} -402)"><g data-k="${id}_T${s}">${limb(fem?27:33,24,194,bot)}<g transform="translate(0 194)"><g data-k="${id}_S${s}">${limb(24,18,176,bot)}
  <g data-k="${id}_B${s}" transform="translate(0 178)"><path d="M-17 -10 H17 V8 Q34 10 40 22 Q42 30 32 30 H-17 Q-21 10 -17 -10Z" fill="${shoe}"/><path d="M-18 25 H40 Q42 30 32 30 H-17Z" fill="${dk(shoe,.5)}"/></g></g></g></g></g>`;
 const hem=out==='panjabi'?-232:out==='salwar'?-196:sari?-24:-384,hw=out==='panjabi'?88:out==='salwar'?92:sari?84:62,wa=fem?54:66;
 const torso=`<path d="M${-sh} -624 Q${-sh+2} -650 -34 -656 L34 -656 Q${sh-2} -650 ${sh} -624 L${wa} -470 Q${wa+4} -430 ${hw} ${hem} Q0 ${hem+12} ${-hw} ${hem} Q${-wa-4} -430 ${-wa} -470Z" fill="${top}"/>
  ${long||sari?`<path data-flat="1" d="M-30 -400 Q-36 ${(hem-400)/2} -40 ${hem+4} M26 -410 Q34 ${(hem-400)/2} 36 ${hem+4} M2 -390 V${hem+4}" stroke="${dk(top,.3)}" stroke-width="4" fill="none" opacity=".5"/>`:`<path data-flat="1" d="M-54 -470 Q-20 -456 -40 -440 M52 -480 Q26 -462 46 -446" stroke="${dk(top,.35)}" stroke-width="4" fill="none" opacity=".45" stroke-linecap="round"/><rect x="${-hw}" y="-396" width="${hw*2}" height="15" rx="4" fill="${dk(bot,.4)}"/><rect x="-10" y="-397" width="20" height="17" rx="3" fill="#c9a24a"/>`}`;
 const front=suit?`<path d="M-26 -656 L0 -520 L26 -656Z" fill="#f8fafc"/><path d="M-8 -642 H8 L11 -560 L0 -540 L-11 -560Z" fill="${o.tie||'#0e6e3a'}"/><path d="M-26 -657 L-46 -610 L-24 -592 L-2 -520 L-2 -388 M26 -657 L46 -610 L24 -592 L2 -520" fill="none" stroke="${dk(top,.45)}" stroke-width="6" stroke-linejoin="round"/>`
  :sari?`<path d="M${-sh+6} -640 Q-20 -654 4 -640 L66 -400 L58 -300 Q-10 -420 ${-sh+2} -560Z" fill="${o.vest||li(top,.35)}"/><path d="M${-sh+6} -636 Q-6 -560 60 -302" fill="none" stroke="#e3b341" stroke-width="8"/><path d="M-84 -40 Q0 -28 84 -40" fill="none" stroke="#e3b341" stroke-width="12"/>`
  :out==='salwar'?`<path d="M-48 -654 Q0 -560 48 -654 L62 -630 Q8 -520 -62 -630Z" fill="${o.vest||'#f0b429'}"/><path d="M-58 -632 Q-74 -520 -62 -420 L-40 -424 Q-52 -530 -36 -620Z" fill="${o.vest||'#f0b429'}"/>`
  :`${o.vest?`<path d="M${-sh+10} -640 Q-30 -652 -28 -654 L-8 -560 V-392 H${-wa-2} Q${-sh} -520 ${-sh+10} -640Z M${sh-10} -640 Q30 -652 28 -654 L8 -560 V-392 H${wa+2} Q${sh} -520 ${sh-10} -640Z" fill="${o.vest}"/>`:''}
   ${bare?`<path d="M-28 -657 Q0 -628 28 -657" fill="${skin}"/>`:`<path d="M-24 -660 L0 -622 L24 -660 L34 -648 L10 -612 L0 -622 L-10 -612 L-34 -648Z" fill="${li(top,.3)}"/><path d="M0 -618 V${long?-470:-400}" stroke="${dk(top,.3)}" stroke-width="3" opacity=".7"/>${[0,1,2,3].map(i=>`<circle data-flat="1" cx="0" cy="${-596+i*36}" r="4" fill="${li(top,.65)}"/>`).join('')}`}
   ${o.apron?`<path d="M-44 -600 H44 L52 -470 L60 -300 Q0 -288 -60 -300 L-52 -470Z" fill="${o.apron}"/><path d="M-44 -600 L-30 -654 M44 -600 L30 -654" stroke="${o.apron}" stroke-width="8"/><path d="M-30 -440 H30 V-390 Q0 -378 -30 -390Z" fill="${dk(o.apron,.14)}"/>`:''}`;
 // head: origin at the chin's joint, so it can turn and nod
 const long2=hair==='long',hij=hair==='hijab',hc=o.hijab||'#2f6f73';
 const head=`<g data-k="${id}_H">
  ${long2?`<path d="M-56 -66 Q-74 40 -48 74 L48 74 Q74 40 56 -66Z" fill="${hairC}"/>`:hair==='bun'?`<circle cx="0" cy="-122" r="22" fill="${hairC}"/>`:hij?`<path d="M-62 -60 Q-70 40 -84 62 Q0 96 84 62 Q70 40 62 -60Z" fill="${dk(hc,.2)}"/>`:''}
  <path d="M-19 -18 H19 V26 Q0 42 -19 26Z" fill="${dk(skin,.12)}"/><path data-flat="1" d="M-19 0 Q0 18 19 0 V-6 H-19Z" fill="#3b1d0c" opacity=".28"/>
  ${hij?'':`<ellipse cx="-50" cy="-50" rx="9" ry="14" fill="${skin}"/><ellipse cx="50" cy="-50" rx="9" ry="14" fill="${skin}"/>`}
  <path d="M-49 -66 Q-50 -112 0 -114 Q50 -112 49 -66 Q49 -26 26 -6 Q0 12 -26 -6 Q-49 -26 -49 -66Z" fill="${skin}"/>
  ${o.beard?`<path d="M-49 -56 Q-47 -22 -26 ${o.beard>1?12:-4} Q0 ${o.beard>1?34:16} 26 ${o.beard>1?12:-4} Q47 -22 49 -56 Q40 -34 24 -33 Q0 -40 -24 -33 Q-40 -34 -49 -56Z" fill="${hairC}"/>`:''}
  <g data-k="${id}_L">
   ${[-1,1].map(s=>`<g transform="translate(${s*20} -56)"><g data-k="${id}_e${s}"><ellipse data-flat="1" rx="10" ry="8" fill="#fdfcf8"/><g data-k="${id}_i${s}"><circle data-flat="1" r="6" fill="#2a1a10"/><circle data-flat="1" cx="-2" cy="-2.4" r="1.9" fill="#fff"/></g><path data-flat="1" d="M-11 -3 Q0 -12 11 -3" fill="none" stroke="#1d1916" stroke-width="${fem?4.6:3.4}" stroke-linecap="round"/></g>
    <path data-flat="1" data-k="${id}_b${s}" d="M-12 -17 Q0 -23 12 -17" fill="none" stroke="${hairC}" stroke-width="${fem?4:6}" stroke-linecap="round"/></g>`).join('')}
   <path data-flat="1" d="M-1 -50 Q8 -34 5 -31 Q0 -27 -6 -31" fill="none" stroke="${dk(skin,.34)}" stroke-width="3.6" stroke-linecap="round"/>
   ${o.mustache||o.beard?`<path d="M-20 -22 Q-8 -31 0 -27 Q8 -31 20 -22 Q8 -20 0 -21 Q-8 -20 -20 -22Z" fill="${hairC}"/>`:''}
   <path data-flat="1" data-k="${id}_m" d="M-14 -14 Q0 -8 14 -14" fill="${fem?'#a8323f':'#7a2f27'}" stroke="${fem?'#a8323f':'#7a2f27'}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
   ${fem&&o.bindi?`<circle data-flat="1" cx="0" cy="-82" r="4" fill="#c81e3a"/>`:''}
   ${o.glasses?`<path data-flat="1" d="M-37 -58 a17 15 0 1 0 34 0 a17 15 0 1 0 -34 0 M3 -58 a17 15 0 1 0 34 0 a17 15 0 1 0 -34 0 M-3 -60 Q0 -64 3 -60 M-37 -60 L-49 -64 M37 -60 L49 -64" fill="none" stroke="#1f2937" stroke-width="3.6"/>`:''}
  </g>
  ${hij?`<path d="M-62 -56 Q-66 -132 0 -134 Q66 -132 62 -56 Q60 -10 36 14 Q0 40 -36 14 Q-60 -10 -62 -56Z M-43 -62 Q-42 -22 -24 -5 Q0 10 24 -5 Q42 -22 43 -62 Q42 -100 0 -102 Q-42 -100 -43 -62Z" fill-rule="evenodd" fill="${hc}"/>`
  :hair==='bald'?`<path d="M-52 -60 Q-56 -84 -46 -92 Q-46 -72 -49 -52Z M52 -60 Q56 -84 46 -92 Q46 -72 49 -52Z" fill="${hairC}"/>`
  :hair==='side'?`<path d="M-53 -58 Q-60 -126 0 -130 Q60 -128 53 -58 Q48 -82 40 -92 Q6 -84 -24 -100 Q-44 -88 -53 -58Z" fill="${hairC}"/>`
  :fem||long2?`<path d="M-55 -48 Q-62 -128 0 -130 Q62 -128 55 -48 Q50 -92 4 -108 Q-46 -94 -55 -48Z" fill="${hairC}"/>`
  :`<path d="M-53 -60 Q-58 -122 -14 -130 Q46 -138 53 -88 Q55 -74 52 -58 Q48 -78 40 -92 Q10 -98 -18 -94 Q-42 -92 -46 -78 Q-50 -70 -53 -60Z" fill="${hairC}"/>`}
  ${hij||hair==='bald'?'':`<path data-flat="1" d="M-30 -112 Q-4 -126 26 -114" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".13"/>`}
  ${o.hat==='helmet'?`<path d="M-62 -84 Q-60 -146 0 -148 Q60 -146 62 -84Z" fill="#f2b705"/><path d="M-72 -88 Q0 -100 72 -88 L70 -77 Q0 -88 -70 -77Z" fill="#d99a00"/>`:o.hat==='cap'?`<path d="M-54 -84 Q-54 -136 0 -138 Q54 -136 54 -84Z" fill="${o.hatC||'#0e6e3a'}"/><path d="M-50 -88 Q10 -98 78 -80 Q50 -72 -50 -82Z" fill="${dk(o.hatC||'#0e6e3a',.3)}"/>`:o.hat==='tupi'?`<path d="M-50 -92 Q-48 -134 0 -136 Q48 -134 50 -92 Q0 -106 -50 -92Z" fill="#fbfaf4"/>`:''}
 </g>`;
 const load=o.hold==='box'?`<g data-k="${id}_ld" transform="translate(0 36)"><rect x="-92" y="-560" width="184" height="130" rx="6" fill="#c8935a"/><rect x="-16" y="-560" width="32" height="130" fill="#e6c491"/><rect x="-92" y="-560" width="184" height="16" fill="#a8743a"/></g>`:o.hold==='sack'?`<g data-k="${id}_ld" transform="translate(0 30)"><path d="M-84 -560 Q-96 -480 -80 -424 Q0 -406 80 -424 Q96 -480 84 -560 Q40 -540 0 -566 Q-40 -540 -84 -560Z" fill="#b8925c"/><path d="M-50 -556 Q0 -590 50 -556" fill="none" stroke="#7c5a2e" stroke-width="9"/></g>`:'';
 // the page's CSS turns every group around its own centre; joints must turn around their origin
 const svg=`<g data-k="${id}" data-h="${h}" data-hold="${o.hold||''}" transform="translate(${x} ${y}) scale(${h/800})"><g data-k="${id}_X"><ellipse data-flat="1" data-k="${id}_sh" cx="0" cy="2" rx="128" ry="17" fill="#04140a" opacity=".3"/>
  <g data-k="${id}_R">${leg(-1)}${leg(1)}<g data-k="${id}_C">${`<g data-k="${id}_Y">${torso}${front}</g>`}<g transform="translate(0 -662) scale(1.1)">${head}</g>${load}${arm(-1)}${arm(1)}</g></g></g></g>`;
 return svg.replace(/<g /g,'<g style="transform-box:view-box;transform-origin:0 0" ')};
// ---- motion: a pure function of time (any frame can be drawn on its own)
window.humanUpd=function(q,id,lt,t,o={}){
 const root=q(id);if(!root)return;const A=(k,v)=>{const e=q(id+'_'+k);if(e)e.setAttribute('transform',v)},n=v=>(+v).toFixed(2);
 const ss=p=>{p=Math.max(0,Math.min(1,p));return p*p*p*(p*(6*p-15)+10)},sd=[...id].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7)%97;
 // keys [[time,value],...]: every change starts 0.12 s before its word and eases; numbers and arm sets alike
 const track=(keys,val,dur)=>{keys=Array.isArray(keys)?keys:[[0,keys]];let v=val(keys[0][1]).slice();for(let i=1;i<keys.length;i++){const p=ss((lt-keys[i][0]+.12)/dur);if(p<=0)break;const w=val(keys[i][1]);v=v.map((a,j)=>a+(w[j]-a)*p)}return v};
 const P=o.poses||o.pose||'idle',[uL,fL,uR,fR]=track(P,k=>HP[k]||HP.idle,.6),[m]=track(o.mood??.25,v=>[+v],.5),[lk]=track(o.look??0,v=>[+v],.5);
 const w8=k=>track(P,v=>[v===k?1:0],.6)[0];
 // walk: distance drives the steps, so a foot that stands does not slide
 let dx=0,ph=0,wk=0,dir=1;if(o.walk){const [a,b,D]=o.walk,u=Math.max(0,Math.min(1,(lt-a)/Math.max(.1,b-a))),k=u<.75?u*7/6:1-(1-u)*(1-u)*2; // steady pace, soft stop
  const s=(+root.getAttribute('data-h')||800)/800;dx=D*(1-Math.min(1,k))/s;dir=D<0?1:-1;ph=(Math.abs(D)/s-Math.abs(dx))/640*6.2832;wk=lt<a?0:1-ss((u-.8)/.2)}
 const rad=Math.PI/180,legA=[-1,1].map(s=>{const f=ph+(s>0?0:Math.PI);return [-dir*24*Math.sin(f)*wk,dir*(6+34*Math.max(0,Math.cos(f)))*wk]});
 const footY=legA.map(([a,b])=>194*Math.cos(a*rad)+208*Math.cos((a+b)*rad)),drop=402-Math.max(...footY);
 const br=Math.sin(t*1.75+sd),sway=Math.sin(t*.62+sd*1.7)*(1-wk);
 A('X',`translate(${n(dx)} 0)`);A('R',`translate(${n(sway*5)} ${n(drop)})`);
 A('C',`rotate(${n(sway*.9+dir*2.2*wk)} 0 -400) scale(${n(1-.1*wk)} 1)`);A('Y',`translate(0 -400) scale(${n(1+br*.0045)} ${(1+br*.008).toFixed(4)}) translate(0 400)`);
 [-1,1].forEach((s,i)=>{A('T'+s,`rotate(${n(legA[i][0]-s*1.2*(1-wk)-sway*.35)})`);A('S'+s,`rotate(${n(legA[i][1])})`);A('B'+s,`translate(0 178) rotate(${n(-(legA[i][0]+legA[i][1])*.7)}) scale(${wk>.05?dir:s} 1)`)});
 const wv=w8('wave')*Math.sin(t*7.5)*17,tk=w8('talk')+w8('talkL')+(w8('explain')+w8('explainL'))*.8+w8('welcome')*.5,ge=Math.sin(t*2.3+sd)*7*tk+Math.sin(t*3.7+sd)*4*tk,ch=w8('cheer')*Math.sin(t*8)*5,sw=wk*Math.sin(ph)*13;
 const arm=(s,u,f,x)=>{const live=Math.sin(t*1.3+sd+s)*2;A('U'+s,`rotate(${n(-s*(u+live+x.u)-x.sw)})`);A('F'+s,`rotate(${n(-s*(f+live*1.4+x.f)-Math.abs(x.sw)*.5*dir)})`)};
 const a0=q(id+'_u1');if(a0&&!a0.dataset.x)a0.dataset.x=(/translate\(([\d.]+)/.exec(a0.getAttribute('transform'))||[0,59])[1];
 arm(-1,uL,fL,{u:7*wk+ch-br*.4,f:-ge*.6,sw:dir*sw*(uL<20?1:.2)});arm(1,uR,fR,{u:7*wk+ch-br*.4+ge*.3,f:wv+ge+w8('phone')*(Math.sin(t*4.2)*2.4+Math.sin(t*1.1)*3),sw:-dir*sw*(uR<20?1:.2)});
 const X=+a0?.dataset.x||59;[-1,1].forEach(s=>A('u'+s,`translate(${s*X} ${n(-613-br*2.6)})`));
 const nd=o.nod?(1-(o.say?track(o.say,v=>[+v],.3)[0]:0))*Math.max(0,Math.sin(t*1.9+sd))**6*Math.abs(Math.sin(t*6.3)):0;
 A('H',`translate(0 ${n(-br*2+nd*7)}) rotate(${n(lk*4+nd*1.5+Math.sin(t*.8+sd)*2.4-m*Math.min(0,m)*-6+w8('think')*5)})`);A('L',`translate(${n(lk*9)} ${n(m<0?-m*3:0)})`);
 // blink: every 2.4-4.6 s, 0.16 s long, now and then twice
 let c=t+sd*.37,i=0,bl=0;while(c>0&&i<400){const g=2.4+((Math.sin((i+sd)*12.9898)*43758.5453)%1+1)%1*2.2;if(c<g){const d=v=>Math.max(0,1-Math.abs(v)/.08);bl=Math.max(d(c-.3),i%4===2?d(c-.62):0);break}c-=g;i++}
 [-1,1].forEach(s=>{A('e'+s,`scale(1 ${n(Math.max(.1,1-bl*.92-Math.max(0,m-.5)*.25))})`);A('i'+s,`translate(${n(lk*3.4)} ${n(w8('think')*-2.5+(w8('phone')>.5?2.6:0))})`);A('b'+s,`translate(0 ${n(-Math.max(0,m)*2.5+Math.min(0,m)*1.5)}) rotate(${n(s*(m<0?-m*15:-m*3))})`)});
 // speech: syllables of uneven length with a short breath between the phrases; the open mouth shows its dark inside
 const mo=q(id+'_m');if(mo){const sp=o.say?track(o.say,v=>[+v],.22)[0]:Math.min(1,['talk','talkL','explain','explainL'].reduce((a,k)=>a+w8(k),0)),syl=Math.max(0,.45+.4*Math.sin(t*17.3+sd)+.35*Math.sin(t*10.7+sd*2)),op=sp*syl*ss((Math.sin(t*2.6+sd)+.82)*2.2);
  const w=13+m*4-op*2.5,c1=-13-m*2.5-op*1.5,up=Math.max(0,m-.35)*15+op*15;mo.setAttribute('d',`M${n(-w)} ${n(c1)} Q0 ${n(c1+m*9)} ${n(w)} ${n(c1)} Q0 ${n(c1+m*9+up*1.4)} ${n(-w)} ${n(c1)}Z`)}
 const vis=(k,v)=>{const e=q(id+'_'+k);if(e)e.style.opacity=v};vis('ld',w8('carry'));vis('it',w8('phone')+(root.getAttribute('data-hold')==='paper'?w8('talk'):0)>.35?1:0)};
})();

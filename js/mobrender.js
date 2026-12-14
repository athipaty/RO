"use strict";
/* ================= monsters drawn with real light and material (v2.3.367, user request: "redraw each monster in detail,
   I want it to look real and alive") =================
   Every monster design (js/moblooks.js and the region files) is drawn first into a scratch picture, then lit and
   finished like a painted figure before it goes onto the map:
   1. Light from the sun's side (upper left, the same side as the town lights and cloud shadows): a soft glow over the
      upper body, the far side and the belly in shade, a dark contact shade where it meets the ground.
   2. A rim of light along the lit edge and a core shadow along the far edge, so each body reads as round and solid.
   3. A surface for what it is made of: fur (short strands), scales, a beetle's shell (fine pits and a hard gloss), slime
      and water (a wet highlight and a lighter heart), bark and stems (fibres), caps and fungus (soft speckles), stone and
      ice (grain, cracks and glints), bone (pores and cracks), embers (a glow that breathes), spirits (a soft aura).
   The ground shadow is kept out of the scratch picture and laid on the ground as before. The white hit flash stays pure.
   Picture only: monsters are where they were, the same for everyone. */

/* ---- what each monster is made of ---- */
const MR_MAT=[
  ['spirit',/wisp|wraith|ghost|shade|phantom|spirit|spectre|specter|banshee|soul|wight|haunt|apparition/],
  ['ember',/ember|ash|magma|lava|flame|fire|cinder|molten|blaze|pyre|inferno|scorch|imp\b|salamander/],
  ['slime',/slime|ooze|jelly|dewdrop|drop|puff|blob|bubble|sproutling|gel|bog(?!ling)|mire|sludge|tar|leech/],
  ['ice',/ice|frost|rime|glacier|snow|crystal|frozen|hail|sleet|shard|mite/],
  ['stone',/golem|rock|stone|crag|boulder|gargoyle|obsidian|granite|cliff|statue|titan|sentinel|basalt/],
  ['bone',/bone|skelet|skull|lich|crypt|grave(?!\s*hound)|mummy|ghoul|revenant/],
  ['shell',/bug|beetle|scarab|spider|webspin|mantis|crab|scorpion|ant\b|wasp|moth|tick|weevil|roach|locust|hornet|centipede|carapace|glowworm|worm|larva|grub/],
  ['scale',/lurk|croc|gator|lizard|drake|dragon|serpent|snake|wyrm|wyvern|fish|eel|newt|toad|frog|basilisk|hydra|naga|viper|cobra|turtle|tortoise/],
  ['fungus',/mush|cap\b|shroom|spore|gloomcap|rotcap|shriekcap|puffcap|fung|toadstool|mold/],
  ['plant',/thorn|bark|cact|sprout|vine|treant|root|bramble|briar|leaf|flower|bloom|petal|seed|moss|fern|reed|willow|oak|tree|stump|ivy|weed|rose|lotus|thistle/],
  ['fur',/hopper|lupe|hound|jackal|wolf|bear|troll|rat|boar|cat\b|fox|yeti|ape|beast|mane|stalker|bat|rabbit|hare|lynx|panther|tiger|lion|hyena|badger|weasel|mole|ram|goat|bull|ox|elk|stag|deer|moose|owl|raven|crow|hawk|griffin|wolver|otter|mink|sheep|yak|mammoth/],
];
const MR_SHAPE={blob:'slime',beast:'fur',bug:'shell',mushroom:'fungus',ghost:'spirit',skeleton:'bone',imp:'ember'};
function mrMaterial(d){if(d._mrMat)return d._mrMat;const k=((d.id||'')+' '+(d.name||'')).toLowerCase();let mat=null;
  for(const [m,re] of MR_MAT)if(re.test(k)){mat=m;break;}
  if(!mat)mat=MR_SHAPE[d.shape]||'skin';return d._mrMat=mat;}

/* ---- surface patterns, made once (in screen pixels, so they stay fine at any zoom) ---- */
const MR_TEX={};
function mrTex(mat){if(MR_TEX[mat]!==undefined)return MR_TEX[mat];const S=64,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');let R=seeded(mat.length*997+13);
  const dot=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();},wrap=(fn)=>{for(const ox of [-S,0,S])for(const oy of [-S,0,S])fn(ox,oy);};
  if(mat==='fur'){g.lineCap='round';for(let i=0;i<260;i++){const x=R()*S,y=R()*S,l=3+R()*4,a=1.9+(R()-.5)*.7,dark=R()<.55;
      wrap((ox,oy)=>{g.strokeStyle=dark?'rgba(0,0,0,.22)':'rgba(255,255,255,.2)';g.lineWidth=.9;g.beginPath();g.moveTo(x+ox,y+oy);g.lineTo(x+ox+Math.cos(a)*l,y+oy+Math.sin(a)*l);g.stroke();});}}
  else if(mat==='scale'){for(let row=0;row<S/6;row++)for(let col=0;col<S/8;col++){const x=col*8+(row%2)*4,y=row*6;
      wrap((ox,oy)=>{g.strokeStyle='rgba(0,0,0,.24)';g.lineWidth=1;g.beginPath();g.arc(x+ox+4,y+oy,4.2,.15,Math.PI-.15);g.stroke();g.strokeStyle='rgba(255,255,255,.18)';g.beginPath();g.arc(x+ox+4,y+oy-1.2,3,Math.PI+.4,-.4);g.stroke();});}}
  else if(mat==='shell'){for(let i=0;i<120;i++){const x=R()*S,y=R()*S;wrap((ox,oy)=>dot(x+ox,y+oy,.5+R()*.8,R()<.6?'rgba(0,0,0,.2)':'rgba(255,255,255,.16)'));}}
  else if(mat==='plant'){g.lineCap='round';for(let i=0;i<70;i++){const x=R()*S,y=R()*S,l=6+R()*10;wrap((ox,oy)=>{g.strokeStyle=R()<.6?'rgba(0,30,0,.2)':'rgba(255,255,200,.14)';g.lineWidth=.8;g.beginPath();g.moveTo(x+ox,y+oy);g.quadraticCurveTo(x+ox+1.5,y+oy+l/2,x+ox+.5,y+oy+l);g.stroke();});}}
  else if(mat==='fungus'){for(let i=0;i<70;i++){const x=R()*S,y=R()*S,r=.6+R()*1.6;wrap((ox,oy)=>dot(x+ox,y+oy,r,R()<.5?'rgba(255,255,240,.18)':'rgba(60,30,10,.16)'));}}
  else if(mat==='stone'){for(let i=0;i<260;i++){const x=R()*S,y=R()*S;wrap((ox,oy)=>dot(x+ox,y+oy,.4+R()*1.1,R()<.55?'rgba(0,0,0,.18)':'rgba(255,255,255,.15)'));}
    g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=.8;for(let i=0;i<5;i++){let x=R()*S,y=R()*S;g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){x+=(R()-.5)*12;y+=R()*9;g.lineTo(x,y);}g.stroke();}}
  else if(mat==='ice'){for(let i=0;i<30;i++){const x=R()*S,y=R()*S,l=4+R()*10,a=R()*3.14;wrap((ox,oy)=>{g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=.7;g.beginPath();g.moveTo(x+ox,y+oy);g.lineTo(x+ox+Math.cos(a)*l,y+oy+Math.sin(a)*l);g.stroke();});}
    for(let i=0;i<20;i++){const x=R()*S,y=R()*S;wrap((ox,oy)=>dot(x+ox,y+oy,.8,'rgba(255,255,255,.55)'));}}
  else if(mat==='bone'){for(let i=0;i<90;i++){const x=R()*S,y=R()*S;wrap((ox,oy)=>dot(x+ox,y+oy,.4+R()*.7,'rgba(90,70,40,.2)'));}
    g.strokeStyle='rgba(80,60,40,.28)';g.lineWidth=.6;for(let i=0;i<4;i++){let x=R()*S,y=R()*S;g.beginPath();g.moveTo(x,y);for(let k=0;k<3;k++){x+=(R()-.5)*8;y+=R()*6;g.lineTo(x,y);}g.stroke();}}
  else if(mat==='skin'){for(let i=0;i<90;i++){const x=R()*S,y=R()*S;wrap((ox,oy)=>dot(x+ox,y+oy,.5+R()*1.2,R()<.5?'rgba(0,0,0,.1)':'rgba(255,255,255,.1)'));}}
  else{MR_TEX[mat]=null;return null;}
  return MR_TEX[mat]=c;}

/* ---- the scratch pictures (reused every time) ---- */
const MR={a:null,b:null};
function mrCanvas(key,w,h){let c=MR[key];if(!c){c=MR[key]=document.createElement('canvas');}if(c.width<w||c.height<h){c.width=Math.max(c.width,w);c.height=Math.max(c.height,h);}return c;}

// lay the light and the surface over the body that was just drawn into g (pixel space; the body's feet at fx,fy; size s px)
function mrFinish(g,w,h,fx,fy,s,mat,t,hand){
  const c=g.canvas;
  // keep the bare silhouette for the rim and core-shadow passes
  const sil=mrCanvas('b',w,h),sg=sil.getContext('2d');sg.setTransform(1,0,0,1,0,0);sg.globalCompositeOperation='source-over';sg.clearRect(0,0,w,h);sg.drawImage(c,0,0,w,h,0,0,w,h);
  g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';
  // 3. the surface
  const tex=hand?null:mrTex(mat);if(tex){const p=g.createPattern(tex,'repeat');const sc=Math.max(.6,s/22);try{p.setTransform(new DOMMatrix([sc,0,0,sc,fx,fy]));}catch(e){}g.globalAlpha=mat==='fur'?.95:.85;g.fillStyle=p;g.fillRect(0,0,w,h);g.globalAlpha=1;}
  // 1. light from the upper left, shade on the far side and underneath
  const cx=fx,cy=fy-s*1.1,lx=cx-s*.75,ly=cy-s*.9;
  let gr=g.createRadialGradient(lx,ly,s*.1,lx,ly,s*2.3);gr.addColorStop(0,mat==='spirit'||hand?'rgba(255,255,255,.14)':'rgba(255,248,225,.34)');gr.addColorStop(.55,'rgba(255,248,225,.06)');gr.addColorStop(1,'rgba(255,248,225,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);
  gr=g.createRadialGradient(cx+s*1.1,cy+s*.6,s*.2,cx+s*1.1,cy+s*.6,s*2.2);gr.addColorStop(0,'rgba(20,15,40,.3)');gr.addColorStop(1,'rgba(20,15,40,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);
  if(mat!=='spirit'){gr=g.createLinearGradient(0,fy-s*.55,0,fy+2);gr.addColorStop(0,'rgba(10,10,20,0)');gr.addColorStop(1,'rgba(10,10,20,.32)');g.fillStyle=gr;g.fillRect(0,fy-s*.55,w,s*.55+4);}
  // wet and hard things shine
  if(!hand&&(mat==='slime'||mat==='ice'||mat==='shell')){const hx=cx-s*.45,hy=cy-s*.55;gr=g.createRadialGradient(hx,hy,0,hx,hy,s*.45);gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);}
  if(mat==='slime'){gr=g.createRadialGradient(cx,cy,0,cx,cy,s*1.1);gr.addColorStop(0,'rgba(255,255,255,.12)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);}
  if(mat==='ember'){const k=.5+.5*Math.sin(t*3.1);gr=g.createRadialGradient(cx,cy+s*.2,0,cx,cy+s*.2,s*1.4);gr.addColorStop(0,`rgba(255,170,60,${(.22+.18*k).toFixed(3)})`);gr.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);}
  g.restore();
  // 2. rim light along the lit edge, core shadow along the far edge (silhouette minus itself, nudged)
  const d=Math.max(1,s*.09),rim=(dx,dy,col,a)=>{const r=mrCanvas('a',w,h),rg=r.getContext('2d');rg.setTransform(1,0,0,1,0,0);rg.globalCompositeOperation='source-over';rg.clearRect(0,0,w,h);
    rg.drawImage(sil,0,0,w,h,0,0,w,h);rg.globalCompositeOperation='destination-out';rg.drawImage(sil,0,0,w,h,dx,dy,w,h);rg.globalCompositeOperation='source-in';rg.fillStyle=col;rg.fillRect(0,0,w,h);
    g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=a;g.globalCompositeOperation='source-atop';g.drawImage(r,0,0,w,h,0,0,w,h);g.restore();};
  if(mat!=='spirit')rim(d,d,'#fff6dc',mat==='slime'||mat==='ice'?.7:.5);
  rim(-d,-d,mat==='ember'?'#3a0a00':'#0c0a1c',.38);}

// draw one design through the finish; falls back to the plain drawing if anything goes wrong
// The finished picture is kept on the monster and made again about 15 times a second (or at once when it turns, is
// zoomed or changes size): the monster still moves, breathes, bobs and squashes every frame (js/moblife.js works on
// the map, outside this picture), only its own drawn motion (legs, wings) steps at that rate. Finishing a picture is
// the heavy part, and doing it for every monster every frame made the map stutter.
const MR_STEP=1/15,MR_BUDGET=2,MR_STALE=.4,MR_FR={k:-1,used:0};
function mrDraw(fn,m,o){const main=ctx,T=main.getTransform(),k=Math.max(.5,Math.min(4,Math.hypot(T.a,T.b)||1)),s=o.s||12,tt=o.t||now;
  // a scratch picture just big enough for the monster (about 4 sizes each side and 6 above its feet)
  const W=Math.ceil(s*8+40),H=Math.ceil(s*7.5+44),ox=W/2,oy=H-Math.ceil(s*1.2+16);let kk=Math.min(k,2.5);if(W*kk>1100)kk=1100/W;kk=Math.max(.5,Math.round(kk*8)/8); // (v2.3.375) in steps: the camera's zoom drifts a little all the time, and every drift made every picture anew
  const pw=Math.ceil(W*kk),ph=Math.ceil(H*kk),mat=mrMaterial(m.d||{}),glow=mat==='spirit'||mat==='ember';
  let C=m._mrc;const same=C&&C.pw===pw&&C.ph===ph&&C.f===o.f&&C.fn===fn,fresh=same&&C.mv===o.mv&&tt>=C.t&&tt-C.t<MR_STEP;
  // (v2.3.375, user: Old Orchard and Amberfield Hollow lag) finishing is capped at about 2 ms a frame: a crowd of these
  // monsters made 100-180 finished pictures a second there. One that turned, was zoomed or is new is always made at once;
  // the rest keep their last picture a little longer and take turns (oldest first, as each frame's budget allows).
  if(MR_FR.k!==now){MR_FR.k=now;MR_FR.used=0;}
  if(!fresh&&(!same||MR_FR.used<MR_BUDGET||tt-C.t>MR_STALE)){const t0=performance.now();if(!C||!C.c){C=m._mrc={c:document.createElement('canvas')};}
    const c=C.c;if(c.width<pw||c.height<ph){c.width=Math.max(c.width,pw);c.height=Math.max(c.height,ph);}const g=c.getContext('2d');
    g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,c.width,c.height);
    g.setTransform(kk,0,0,kk,(ox-o.x)*kk,(oy-o.y)*kk);
    const shadows=[],_sh=shadow;shadow=function(x,y,r){shadows.push([x-o.x,y-o.y,r]);};ctx=g;
    try{fn(m,o);}finally{ctx=main;shadow=_sh;}
    mrFinish(g,pw,ph,ox*kk,oy*kk,s*kk,mat,tt,!!fn._hand);
    Object.assign(C,{pw,ph,f:o.f,mv:o.mv,fn,t:tt,shadows});MR_FR.used+=performance.now()-t0;}
  for(const a of C.shadows)shadow(o.x+a[0],o.y+a[1],a[2]); // the ground shadow, on the ground as before
  if(glow){main.save();main.shadowColor=mat==='ember'?'rgba(255,130,40,.75)':(o.lite||o.col||'#dfe8ff');main.shadowBlur=s*.9*k*(.85+.15*Math.sin(tt*2.4));}
  main.drawImage(C.c,0,0,pw,ph,o.x-ox,o.y-oy,pw/kk,ph/kk);if(glow)main.restore();}
function mrWrapAll(){if(typeof MOB_LOOKS==='undefined')return;for(const id in MOB_LOOKS){const fn=MOB_LOOKS[id];if(!fn||fn._mr)continue; // (the hand-drawn ones in js/mobart.js are lit already and marked _mr)
 
  const w=function(m,o){if(window.MR_OFF||!o||o.flash||!m||!m.d)return fn.apply(this,arguments);try{return mrDraw(fn,m,o);}catch(e){return fn.apply(this,arguments);}};w._mr=1;w._plain=fn;MOB_LOOKS[id]=w;}}
mrWrapAll();
// (designs added by files loaded later are wrapped the first time a monster is drawn)
if(typeof drawMob==='function'){const _dmMR=drawMob;drawMob=function(m){if(m&&m.d&&MOB_LOOKS[m.d.id]&&!MOB_LOOKS[m.d.id]._mr)mrWrapAll();return _dmMR.apply(this,arguments);};}

"use strict";
/* ================= Stone Ward (ศิลาพิทักษ์) made clear (v2.3.329, user request) =================
   The ward used to be a faint ring with five little boxes, and nothing told you that you were protected or how many
   blocks were left. Now:
   - the ward: six carved standing stones rise out of the ground round a glowing ring of runes; each stone's rune is lit
     for a block you still have, and goes dark as blocks are used (for heroes outside it, all stay lit)
   - while you stand in it: a Stone Ward icon in your buff row with the blocks left on it ("▣3"; tap it for the details),
     and small stones circling your feet, one for each block left
   - when it blocks a hit: a stone shield flashes up round you, chips fly, and "Blocked! 2 left" (or "Ward broken!"
     when that was the last one)
   Original drawing, made for Sigilheart. */
const SW2={left:0,tot:0,z:null,hitT:-9,hitKey:''};
const sw2T=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
const swKey=z=>z.owner+':'+Math.round(z.x)+','+Math.round(z.y)+':'+Math.round(z.until); // the same key pvpward.js counts blocks with
const swLeft=z=>Math.max(0,wardHits(z.l||1)-(WB.used.get(swKey(z))||0));
function swState(){if(!P||P.dead||typeof zonesAt!=='function')return null;let best=null;
  for(const z of zonesAt('stoneward',P.x,P.y)){const l=swLeft(z);if(!best||l>best.left||(l===best.left&&z.until>best.z.until))best={z,left:l,tot:wardHits(z.l||1)};}return best;}
// the buff-row icon, kept up to date a few times a second
setInterval(()=>{try{if(!P||!P.buffs)return;const s=swState();
  if(s&&s.left>0){SW2.left=s.left;SW2.tot=s.tot;SW2.z=s.z;const b=P.buffs.stoneward;
    if(!b||b.until!==s.z.until)P.buffs.stoneward={name:'Stone Ward',until:s.z.until,lv:s.z.l||1,dur:GZ_LIFE.stoneward(s.z.l||1),b:{},ward:1};}
  else{SW2.left=0;SW2.z=null;if(P.buffs.stoneward&&P.buffs.stoneward.ward)delete P.buffs.stoneward;}
  const el=document.querySelector('#buffs .buff[data-buff="stoneward"]');
  if(el){let c=el.querySelector('.swc');if(!c){c=document.createElement('i');c.className='swc';el.appendChild(c);}const t='▣'+SW2.left;if(c.textContent!==t)c.textContent=t;}}catch(e){}},150);
(()=>{const st=document.createElement('style');st.textContent=`#buffs .buff[data-buff="stoneward"]{border-color:#e0c98e;position:relative;overflow:visible}
#buffs .buff .swc{position:absolute;left:-15px;top:3px;font:700 9px/1 system-ui,sans-serif;font-style:normal;color:#2a2010;background:#e8d39a;border-radius:6px;padding:1px 3px;box-shadow:0 0 0 1px #5a4a2a}`;document.head.appendChild(st);})();
// the tap card says how many blocks are left
if(typeof btInfo==='function'){const _bi=btInfo;btInfo=function(id){const r=_bi.apply(this,arguments);
  if(r&&id==='stoneward'&&SW2.z){r.sub=sw2T(`Standing in a Stone Ward · ${SW2.left} of ${SW2.tot} blocks left`,`ยืนอยู่ในศิลาพิทักษ์ · กันได้อีก ${SW2.left} จาก ${SW2.tot} ครั้ง`);
    r.desc=sw2T(`Melee hits on you are blocked while you stay inside the ring: ${SW2.left} more. Spells and arrows from afar still land.`,`การโจมตีประชิดที่โดนคุณจะถูกกันไว้ตราบที่ยืนในวง: อีก ${SW2.left} ครั้ง เวทและธนูจากไกลยังโดนอยู่`);}
  return r;};}

// ---- the ward on the ground ----
function swMenhir(x,y,h,lit,rise){ctx.save();const hh=h*rise;
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(x+2,y+1,6,2.4,0,0,7);ctx.fill();
  ctx.fillStyle='#7d6e52';ctx.strokeStyle='#3a3020';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-5,y);ctx.lineTo(x-4,y-hh*.8);ctx.lineTo(x-1,y-hh);ctx.lineTo(x+3,y-hh*.92);ctx.lineTo(x+5,y);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#a8977a';ctx.beginPath();ctx.moveTo(x-4,y-hh*.8);ctx.lineTo(x-1,y-hh);ctx.lineTo(x+3,y-hh*.92);ctx.lineTo(x+1,y-hh*.78);ctx.closePath();ctx.fill();
  if(hh>8){const ry=y-hh*.5;ctx.strokeStyle=lit?`rgba(255,220,130,${.75+Math.sin(now*4+x)*.2})`:'rgba(40,32,20,.7)';ctx.lineWidth=1.4;if(lit){ctx.shadowColor='#ffd27a';ctx.shadowBlur=8;}
    ctx.beginPath();ctx.moveTo(x,ry-4);ctx.lineTo(x,ry+4);ctx.moveTo(x-2.5,ry-1.5);ctx.lineTo(x,ry);ctx.lineTo(x+2.5,ry-1.5);ctx.stroke();ctx.shadowBlur=0;}
  ctx.restore();}
function swDraw(z,fade){const r=WB_R.stoneward*1.25,age=typeof zoneAge==='function'?zoneAge(z):1,rise=Math.min(1,Math.max(0,age/.35)),tot=wardHits(z.l||1);
  const inside=P&&Math.hypot(P.x-z.x,P.y-z.y)<=WB_R.stoneward,lit=inside?swLeft(z):tot;
  ctx.save();ctx.globalAlpha=fade;
  const g=ctx.createRadialGradient(z.x,z.y,2,z.x,z.y,r*1.1);g.addColorStop(0,'rgba(230,205,150,.22)');g.addColorStop(.8,'rgba(201,180,138,.14)');g.addColorStop(1,'rgba(201,180,138,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(z.x,z.y,r*1.1,r*.55,0,0,7);ctx.fill();
  ctx.strokeStyle=`rgba(240,215,150,${.55+Math.sin(now*3)*.15})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(z.x,z.y,r*1.05,r*.52,0,0,7);ctx.stroke();
  ctx.font='700 8px "Alegreya Sans",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';const RN='ᚠᚢᚦᚨᚱᚲᛁᛃ';
  for(let i=0;i<8;i++){const a=i/8*6.283+now*.4;ctx.fillStyle=`rgba(255,226,150,${.5+.3*Math.sin(now*3+i)})`;ctx.fillText(RN[i],z.x+Math.cos(a)*r*.82,z.y+Math.sin(a)*r*.41);}
  const n=6;const stones=[];for(let i=0;i<n;i++){const a=i/n*6.283+.26;stones.push({x:z.x+Math.cos(a)*r*1.05,y:z.y+Math.sin(a)*r*.52,i});}
  stones.sort((a,b)=>a.y-b.y).forEach(s=>{const on=s.i<Math.round(lit/tot*n);swMenhir(s.x,s.y,26,on,rise);
    if(on&&rise>=1){const lg=ctx.createLinearGradient(0,s.y-26,0,s.y-70);lg.addColorStop(0,`rgba(255,225,140,${.35+.15*Math.sin(now*3+s.i)})`);lg.addColorStop(1,'rgba(255,225,140,0)');ctx.fillStyle=lg;ctx.fillRect(s.x-1.6,s.y-70,3.2,44);}});
  // (v2.3.334) the ward going up: the ground shakes, cracks run out and dust rolls away
  if(age<.7){const q=age/.7;ctx.strokeStyle=`rgba(120,95,60,${.8*(1-q)})`;ctx.lineWidth=2;for(let i=0;i<7;i++){const a=i/7*6.283+.4,l1=r*.25,l2=r*(.5+.7*Math.min(1,q*2));
      ctx.beginPath();ctx.moveTo(z.x+Math.cos(a)*l1,z.y+Math.sin(a)*l1*.5);ctx.lineTo(z.x+Math.cos(a+.15)*(l1+l2)/2,z.y+Math.sin(a+.15)*(l1+l2)/4);ctx.lineTo(z.x+Math.cos(a)*l2,z.y+Math.sin(a)*l2*.5);ctx.stroke();}
    ctx.strokeStyle=`rgba(232,211,154,${1-q})`;ctx.lineWidth=3*(1-q)+1;ctx.beginPath();ctx.ellipse(z.x,z.y,r*(.4+1.2*q),r*(.2+.6*q),0,0,7);ctx.stroke();
    ctx.fillStyle=`rgba(170,150,115,${.45*(1-q)})`;for(let i=0;i<12;i++){const a=i/12*6.283,d=r*(.6+q*.9);ctx.beginPath();ctx.arc(z.x+Math.cos(a)*d,z.y+Math.sin(a)*d*.5-q*6,4+q*6,0,7);ctx.fill();}}
  if(rise<1){ctx.fillStyle=`rgba(150,130,100,${.5*(1-rise)})`;for(const s of stones){ctx.beginPath();ctx.arc(s.x,s.y-2,6*(1-rise)+2,0,7);ctx.fill();}}
  ctx.restore();}
// ---- the stones circling you while you are protected ----
{const _dpSW=drawPlayer;drawPlayer=function(p){const r=_dpSW.apply(this,arguments);
  if(p===P&&SW2.left>0&&!P.dead)try{ctx.save();const n=SW2.left;for(let i=0;i<n;i++){const a=now*1.6+i/n*6.283,x=P.x+Math.cos(a)*16,y=P.y-4+Math.sin(a)*6,front=Math.sin(a)>0;
      ctx.globalAlpha=front?1:.55;ctx.fillStyle='#b8a67e';ctx.strokeStyle='#3a3020';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x-2.6,y+2);ctx.lineTo(x-2,y-2.6);ctx.lineTo(x+1.6,y-3);ctx.lineTo(x+2.8,y+2);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.fillStyle='rgba(255,220,130,.9)';ctx.fillRect(x-.5,y-1.5,1,2);}ctx.restore();}catch(e){}
  return r;};}
// ---- a block ----
FXK.swBlock=(f,a)=>{const r=seeded(f.seed);ctx.save();const R=22+a*6;ctx.globalAlpha=1-a;
  ctx.fillStyle='rgba(210,190,140,.35)';ctx.strokeStyle='#e8d39a';ctx.lineWidth=2.5;ctx.beginPath();
  for(let i=0;i<6;i++){const an=i/6*6.283+.52;const x=f.x+Math.cos(an)*R,y=f.y-22+Math.sin(an)*R*.9;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();ctx.fill();ctx.stroke();
  for(let i=0;i<8;i++){const an=r()*6.283,sp=18+r()*24,x=f.x+Math.cos(an)*(R+sp*a),y=f.y-22+Math.sin(an)*(R+sp*a)*.8+30*a*a;ctx.fillStyle=i%2?'#8a7a5a':'#c9b48a';ctx.fillRect(x-1.6,y-1.6,3.2,3.2);}
  if(f.broke){ctx.strokeStyle=`rgba(60,40,20,${1-a})`;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(f.x-8,f.y-34);ctx.lineTo(f.x-2,f.y-24);ctx.lineTo(f.x-6,f.y-14);ctx.moveTo(f.x+6,f.y-32);ctx.lineTo(f.x+2,f.y-22);ctx.stroke();}
  ctx.restore();};
if(typeof wardShow==='function'){const _ws=wardShow;wardShow=function(k){if(k!=='stoneward')return _ws.apply(this,arguments);
  const s=swState(),left=s?s.left:0,col=SKILLS.stoneward.col;
  floatT(P.x,P.y-58,left>0?sw2T(`Blocked! ${left} left`,`กันได้! เหลือ ${left}`):sw2T('Ward broken!','ศิลาแตกแล้ว!'),left>0?col:'#e8a070',14);
  fx.push({k:'swBlock',x:P.x,y:P.y,t0:now,dur:.45,seed:(Math.random()*1e6)|0,broke:left<=0});if(typeof sfx==='function')sfx('slam');};}

/* ---- (v2.3.334, user request: more effect, look protective) a dome of stone-light over the ward ----
   Drawn after everyone (so it is seen over the heroes inside) but see-through: a faint golden shell with carved
   meridians, a band of light sweeping up it, and twinkling facets. It grows out of the stones as the ward rises,
   grows fainter as blocks are used, ripples bright when it blocks a hit, and shatters when the last block goes. */
function swDome(z,fade){const age=zoneAge(z);const grow=Math.min(1,Math.max(0,(age-.25)/.45));if(grow<=0)return;
  const rx=WB_R.stoneward*1.3,ry=rx*.5,H=rx*1.05*grow,tot=wardHits(z.l||1);
  const inside=P&&Math.hypot(P.x-z.x,P.y-z.y)<=WB_R.stoneward,left=inside?swLeft(z):tot;if(left<=0)return;
  const str=.45+.55*left/tot,hit=SW2.hitKey===swKey(z)?Math.max(0,1-(now-SW2.hitT)/.5):0;
  ctx.save();ctx.globalAlpha=fade*str;
  // the shell
  const g=ctx.createLinearGradient(0,z.y-H,0,z.y);g.addColorStop(0,`rgba(255,236,170,${.34+.3*hit})`);g.addColorStop(.6,`rgba(235,205,140,${.17+.25*hit})`);g.addColorStop(1,`rgba(215,180,115,${.30+.25*hit})`);
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(z.x,z.y,rx,H,0,Math.PI,0);ctx.ellipse(z.x,z.y,rx,ry,0,0,Math.PI);ctx.fill();
  // the rim and the meridians
  ctx.strokeStyle=`rgba(255,232,160,${.9+.1*hit})`;ctx.lineWidth=2.4+hit*2;ctx.shadowColor='#ffd27a';ctx.shadowBlur=10+hit*10;
  ctx.beginPath();ctx.ellipse(z.x,z.y,rx,H,0,Math.PI,0);ctx.stroke();ctx.shadowBlur=0;
  ctx.strokeStyle=`rgba(255,228,150,${.45+.3*hit})`;ctx.lineWidth=1.2;
  for(let k=-2;k<=2;k++){if(!k)continue;const c=Math.abs(Math.cos(k*.55+now*.25));ctx.beginPath();ctx.ellipse(z.x,z.y,rx*c,H,0,Math.PI,0);ctx.stroke();}
  ctx.beginPath();ctx.moveTo(z.x,z.y-H);ctx.lineTo(z.x,z.y+ry);ctx.stroke();
  for(const s2 of [.35,.7]){const w=Math.sqrt(1-s2*s2);ctx.beginPath();ctx.ellipse(z.x,z.y-H*s2,rx*w,ry*w,0,0,Math.PI);ctx.stroke();}
  // a band of light sweeping up
  const sw=(now*.6)%1,w2=Math.sqrt(1-sw*sw);ctx.strokeStyle=`rgba(255,245,200,${.55*(1-sw)})`;ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(z.x,z.y-H*sw,rx*w2,ry*w2,0,0,Math.PI);ctx.stroke();
  // twinkling facets
  const r=seeded(Math.round(z.x*7+z.y*3));ctx.fillStyle='#fff6d0';
  for(let i=0;i<9;i++){const a=Math.PI+r()*Math.PI,h=r(),tw=Math.max(0,Math.sin(now*3+i*1.7));if(tw<.4)continue;const px=z.x+Math.cos(a)*rx*Math.sqrt(1-h*h)*.95,py=z.y-H*h*.95+Math.sin(a)*0;
    ctx.globalAlpha=fade*str*tw;ctx.beginPath();ctx.moveTo(px,py-3*tw);ctx.lineTo(px+1,py);ctx.lineTo(px,py+3*tw);ctx.lineTo(px-1,py);ctx.closePath();ctx.fill();ctx.fillRect(px-3*tw,py-.5,6*tw,1);}
  // the hit: a bright ripple running round the shell
  if(hit>0){ctx.globalAlpha=fade*hit;ctx.strokeStyle='#fff3c0';ctx.lineWidth=3*hit;const q=1-hit;ctx.beginPath();ctx.ellipse(z.x,z.y-H*.4,rx*(.3+.75*q),H*(.25+.6*q),0,0,7);ctx.stroke();}
  // just risen: a flash as the dome closes
  if(grow>=1&&age<1){const q=(age-.7)/.3;ctx.globalAlpha=fade*(1-q);ctx.strokeStyle='#fff3c0';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(z.x,z.y,rx,H,0,Math.PI,0);ctx.stroke();}
  ctx.restore();}
{const _dfSW=drawFx;drawFx=function(){try{if(P&&typeof allZones==='function')for(const z of allZones()){if(z.k!=='stoneward'||z.until<=now)continue;const fade=Math.min(1,(z.until-now)/.6);
    at(z.x,z.y,()=>swDome(z,fade));}}catch(e){}return _dfSW.apply(this,arguments);};}
// the dome breaking: golden shards fall away
FXK.swShatter=(f,a)=>{const r=seeded(f.seed),rx=WB_R.stoneward*1.3;ctx.save();ctx.globalAlpha=1-a;
  for(let i=0;i<22;i++){const an=Math.PI+r()*Math.PI,h=r(),x0=f.x+Math.cos(an)*rx*Math.sqrt(1-h*h),y0=f.y-rx*h,vx=(x0-f.x)*.9,x=x0+vx*a,y=y0+(-20+140*a)*a,rot=r()*6+a*8,s=3+r()*5;
    ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle=i%3?'rgba(255,228,150,.85)':'rgba(255,248,215,.95)';ctx.strokeStyle='rgba(120,90,40,.6)';ctx.lineWidth=.6;
    ctx.beginPath();ctx.moveTo(0,-s);ctx.lineTo(s*.8,s*.6);ctx.lineTo(-s*.7,s*.5);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}
  ctx.strokeStyle=`rgba(255,240,190,${1-a})`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(f.x,f.y,rx*(1+a*.6),rx*.5*(1+a*.6),0,0,7);ctx.stroke();ctx.restore();};
// a block ripples the dome; the last one shatters it
if(typeof wardShow==='function'){const _ws2=wardShow;wardShow=function(k){if(k==='stoneward'){const s=swState();if(s){SW2.hitT=now;SW2.hitKey=swKey(s.z);
      if(s.left<=0)fx.push({k:'swShatter',x:s.z.x,y:s.z.y,t0:now,dur:.9,seed:(Math.random()*1e6)|0});}}
  return _ws2.apply(this,arguments);};}

// (v2.3.335) raising the ward: golden light wells up from the ground and fades (see-through, so the hero stays in view)
FXK.swRise=(f,a)=>{const R=WB_R.stoneward*1.3,h=90*Math.sin(Math.PI*Math.min(1,a*1.4)),al=1-a;
  const g=ctx.createLinearGradient(0,f.y,0,f.y-h);g.addColorStop(0,`rgba(255,226,150,${.4*al})`);g.addColorStop(1,'rgba(255,226,150,0)');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(f.x-R*.8,f.y);ctx.lineTo(f.x-R*.5,f.y-h);ctx.lineTo(f.x+R*.5,f.y-h);ctx.lineTo(f.x+R*.8,f.y);ctx.closePath();ctx.fill();
  ctx.fillStyle=`rgba(255,240,190,${al})`;for(let i=0;i<10;i++){const ph=(a*1.6+i/10)%1,x=f.x+Math.sin(i*2.4)*R*.7,y=f.y-ph*h;ctx.fillRect(x-1.2,y-1.2,2.4,2.4);}};

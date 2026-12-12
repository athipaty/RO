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
const SW2={left:0,tot:0,z:null};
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
  stones.sort((a,b)=>a.y-b.y).forEach(s=>swMenhir(s.x,s.y,20,s.i<Math.round(lit/tot*n),rise));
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

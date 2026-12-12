"use strict";
/* ================= casting looks alive (v2.3.318, user request) =================
   While a spell is being cast (the hero's own cast bar, or another player's cast that the presence carries):
     Arcanist family  the staff hand goes up high and the free hand lifts open (js/hero2.js, js/render.js); an orb of
                      magic grows on the staff tip as the cast fills, sparks spiral in to it, runes turn round the body
                      and a little wind of light rises from the feet
     Cleric family    both hands raised; a halo glows over the head inside a soft column of light from above, with
                      motes of light rising
     everyone else    the weapon glows while the skill charges
   All in the job's own cast colour (anim.js castCol), drawn in front of the hero. */
const CASTP=new Map(); // other heroes: when their current cast started (by name), for the orb's growth
function castProgress(p){if(p===P&&P.casting&&P.casting.dur)return Math.max(0,Math.min(1,(now-P.casting.t0)/P.casting.dur));
  const key=p.name||'';let st=CASTP.get(key);if(!st||st.id!==p.casting){st={id:p.casting,t0:now};CASTP.set(key,st);if(CASTP.size>200)CASTP.clear();}
  return Math.min(1,(now-st.t0)/1.6);}
// (v2.3.319, user request "make the mage skills look real") the charge takes the colour of the spell being cast
const CAST_EL=[[/ember|fire|flame|blaze|meteor|inferno|pyre|scorch|magma/,'#ff8a3a'],[/frost|ice|frozen|blizzard|glacier|rime|snow|chill/,'#8fd8ff'],
  [/arc|storm|thunder|lightning|spark|tempest|volt|shock/,'#d6c8ff'],[/hex|curse|shadow|void|doom|wither|blight|drain|soul/,'#b46cff'],
  [/shield|ward|barrier|aegis/,'#6fb6ff'],[/heal|holy|light|bless|sanct|smite|grace|radian/,'#ffe58a'],[/venom|poison|toxic/,'#8fe06a'],[/earth|stone|rock|quake/,'#d8a860']];
function castElCol(id){if(!id||typeof SKILLS==='undefined'||!SKILLS[id])return null;const t=(id+' '+(SKILLS[id].name||'')).toLowerCase();for(const [re,c] of CAST_EL)if(re.test(t))return c;return null;}
function castFront(p){const fam=typeof baseOf==='function'?baseOf(p.cls):p.cls,cid=p===P?(P.casting&&P.casting.id):p.casting,col=castElCol(cid)||(typeof castCol==='function'?castCol(p.cls):'#cfe3ff'),f=p.face<0?-1:1,k=castProgress(p),x=p.x,y=p.y;
  ctx.save();ctx.lineCap='round';
  if(fam==='arcanist'){
    // runes turning round the body (the ones in front)
    ctx.font='700 9px "Alegreya Sans",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';const RN='ᚠᚱᛟᛉᚹᛊ';
    for(let i=0;i<6;i++){const a=now*1.8+i*Math.PI/3,s=Math.sin(a);if(s<0)continue;ctx.globalAlpha=.45+.5*s;ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=6;ctx.fillText(RN[i],x+Math.cos(a)*20,y-20+s*5);}
    ctx.shadowBlur=0;
    // light rising from the feet
    for(let i=0;i<5;i++){const t=(now*1.1+i/5)%1,ax=x+Math.sin(i*2.3+now)*14;ctx.globalAlpha=(1-t)*.55;ctx.strokeStyle=col;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(ax,y-t*40);ctx.lineTo(ax,y-t*40-6);ctx.stroke();}
    // the orb on the staff tip, growing with the cast; sparks spiralling into it
    const ox=x+f*13,oy=y-54+Math.sin(now*9)*1.2,r=3+k*7+Math.sin(now*12)*.6;
    const g=ctx.createRadialGradient(ox,oy,0,ox,oy,r*2.6);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.35,col);g.addColorStop(1,'rgba(255,255,255,0)');
    ctx.globalAlpha=.9;ctx.fillStyle=g;ctx.beginPath();ctx.arc(ox,oy,r*2.6,0,7);ctx.fill();
    ctx.globalAlpha=1;ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(ox,oy,r*.55,0,7);ctx.fill();
    for(let i=0;i<7;i++){const t=(now*1.4+i/7)%1,a=i*2.4+t*5,d=(1-t)*26;ctx.globalAlpha=t*.9;ctx.fillStyle=i%2?'#ffffff':col;ctx.beginPath();ctx.arc(ox+Math.cos(a)*d,oy+Math.sin(a)*d*.8,1.3+t,0,7);ctx.fill();}
    if(k>.7){ctx.globalAlpha=(k-.7)/.3*.8;ctx.strokeStyle='#ffffff';ctx.lineWidth=1;ctx.beginPath();for(let i=0;i<3;i++){const a=now*20+i*2.1;ctx.moveTo(ox,oy);ctx.lineTo(ox+Math.cos(a)*r*2,oy+Math.sin(a)*r*2);}ctx.stroke();}
    // a small glow in the open hand
    const hx=x-f*15,hy=y-30+Math.sin(now*5)*1.5;ctx.globalAlpha=.6+.3*Math.sin(now*7);const g2=ctx.createRadialGradient(hx,hy,0,hx,hy,7);g2.addColorStop(0,'rgba(255,255,255,.9)');g2.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g2;ctx.beginPath();ctx.arc(hx,hy,7,0,7);ctx.fill();}
  else if(fam==='cleric'){
    // a soft column of light from above, a halo over the head, motes rising
    const cg=ctx.createLinearGradient(0,y-150,0,y);cg.addColorStop(0,'rgba(255,240,180,0)');cg.addColorStop(.5,'rgba(255,240,180,'+(.14+.1*k)+')');cg.addColorStop(1,'rgba(255,240,180,'+(.22+.12*k)+')');
    ctx.globalAlpha=.8+.2*Math.sin(now*3);ctx.fillStyle=cg;ctx.beginPath();ctx.moveTo(x-10,y-150);ctx.lineTo(x+10,y-150);ctx.lineTo(x+22,y+2);ctx.lineTo(x-22,y+2);ctx.closePath();ctx.fill();
    ctx.globalAlpha=.85;ctx.strokeStyle='#ffe58a';ctx.lineWidth=2;ctx.shadowColor='#ffd24a';ctx.shadowBlur=10;ctx.beginPath();ctx.ellipse(x,y-52+Math.sin(now*3)*1,9+k*2,3,0,0,7);ctx.stroke();ctx.shadowBlur=0;
    for(let i=0;i<6;i++){const t=(now*.8+i/6)%1,mx=x+Math.sin(i*1.9+t*4)*16;ctx.globalAlpha=(1-t)*.85;ctx.fillStyle=i%2?'#fff6cf':col;ctx.beginPath();ctx.arc(mx,y-4-t*60,1.4,0,7);ctx.fill();}
    // the raised hands shine
    for(const s of [-1,1]){const hx=x+s*13,hy=y-32;ctx.globalAlpha=.5+.3*Math.sin(now*6+s);const g3=ctx.createRadialGradient(hx,hy,0,hx,hy,8);g3.addColorStop(0,'rgba(255,250,220,.9)');g3.addColorStop(1,'rgba(255,240,180,0)');ctx.fillStyle=g3;ctx.beginPath();ctx.arc(hx,hy,8,0,7);ctx.fill();}}
  else{const gx=x+f*12,gy=y-30;ctx.globalAlpha=.4+.4*k;const g4=ctx.createRadialGradient(gx,gy,0,gx,gy,12);g4.addColorStop(0,'rgba(255,255,255,.85)');g4.addColorStop(.4,col);g4.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g4;ctx.beginPath();ctx.arc(gx,gy,12,0,7);ctx.fill();}
  ctx.restore();}
{const _dpCP=drawPlayer;drawPlayer=function(p){const r=_dpCP.apply(this,arguments);try{if(p&&p.casting&&!p.dead&&!p.sitting&&!p._rider)castFront(p);}catch(e){}return r;};}

/* (v2.3.319, user request "make the mage skills look real")
   - the spell leaves from the staff: when the cast completes the orb bursts in a flash and a ring of light, sparks are
     thrown toward the target and the staff thrusts at it for a moment (render.js / hero2.js read P._rel)
   - Ember Bolt and any other bolt the mage shoots starts at the staff tip instead of the chest */
const CREL=[];
const castTip=()=>({x:P.x+(P.face<0?-1:1)*28,y:P.y-42});
if(typeof castNow==='function'){const _cn=castNow;castNow=function(id){const fam=typeof baseOf==='function'?baseOf(P.cls):P.cls;
  if(fam!=='arcanist')return _cn.apply(this,arguments);
  const n0=typeof shots!=='undefined'?shots.length:0,tgt=P.target;P._rel={t:now,id};const r=_cn.apply(this,arguments);
  try{const tip=castTip();if(typeof shots!=='undefined')for(let i=n0;i<shots.length;i++){const s=shots[i];if(!s.hostile){s.x=tip.x;s.y=tip.y;}}
    const col=castElCol(id)||(typeof castCol==='function'?castCol(P.cls):'#cfe3ff');let dx=P.face<0?-1:1,dy=0;
    if(tgt&&!tgt.dead){const ex=tgt.x-tip.x,ey=(tgt.y-14)-tip.y,n=Math.hypot(ex,ey)||1;dx=ex/n;dy=ey/n;}
    CREL.push({x:tip.x,y:tip.y,t0:now,col,dx,dy,seed:Math.random()*9});if(CREL.length>8)CREL.shift();}catch(e){}
  return r;};}
function castRelDraw(){for(let i=CREL.length-1;i>=0;i--){const e=CREL[i],a=(now-e.t0)/.45;if(a>=1){CREL.splice(i,1);continue;}
  ctx.save();ctx.lineCap='round';
  if(a<.25){const k=1-a/.25;const g=ctx.createRadialGradient(e.x,e.y,0,e.x,e.y,22);g.addColorStop(0,`rgba(255,255,255,${.95*k})`);g.addColorStop(.4,e.col);g.addColorStop(1,'rgba(255,255,255,0)');
    ctx.globalAlpha=k;ctx.fillStyle=g;ctx.beginPath();ctx.arc(e.x,e.y,22,0,7);ctx.fill();}
  ctx.globalAlpha=(1-a)*.9;ctx.strokeStyle=e.col;ctx.lineWidth=2.5*(1-a)+.5;ctx.beginPath();ctx.arc(e.x,e.y,6+a*26,0,7);ctx.stroke();
  // a cone of sparks thrown at the target
  for(let j=0;j<9;j++){const sp=((j*37+e.seed*10)%11)/11,ang=Math.atan2(e.dy,e.dx)+(sp-.5)*1.1,d=8+a*(30+sp*26),px=e.x+Math.cos(ang)*d,py=e.y+Math.sin(ang)*d+a*a*8;
    ctx.globalAlpha=(1-a);ctx.fillStyle=j%3?e.col:'#ffffff';ctx.beginPath();ctx.arc(px,py,1.8*(1-a)+.6,0,7);ctx.fill();}
  // the recoil: a short streak behind the staff
  ctx.globalAlpha=(1-a)*.5;ctx.strokeStyle='#ffffff';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(e.x-e.dx*14*(1-a),e.y-e.dy*14*(1-a));ctx.stroke();
  ctx.restore();}}
{const _dpCR=drawPlayer;drawPlayer=function(p){const r=_dpCR.apply(this,arguments);if(p===P&&CREL.length)try{castRelDraw();}catch(e){}return r;};}

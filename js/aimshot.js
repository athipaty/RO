"use strict";
/* ================= aimed skills, Ranger pilot (v2.3.68, user request: "player skill" like ROV) =================
   Doc "Sigilheart aimed skills: review list". A quick tap on a skill works as before (locks onto the target, auto-hunt
   unchanged). On phones, dragging a skill button aims it yourself:
   - Line shots (Ranger family; since v2.3.69 also the Arcanist family's bolts and the Cleric's Smite, see AIM_ORB; v2.3.70 the Warden's Shield Charge dash, AIM_DASH: Twin Shot, Piercing Shot, Rapid Fire, Headshot, Horizon Shot): drag to point a
     line, let go to fire. The arrow flies 20% farther than the skill's reach and hits the FIRST foe in its path
     (monster or player), so it can miss and can be dodged by stepping out of the line. Piercing Shot goes through
     everyone in the line.
   - Circles (area and ground skills, every family) already drag-aim since v1.44 (js/dragaim.js).
   - Drag back onto the button to cancel (js/dragaim.js).
   - In player fights (duel, arena, brawl, guild war) an area skill shows a warning circle on the ground for 0.4s
     (0.6s for big ones, radius 140px+) before it lands, to you and to the other players, so it can be dodged too.
     The PvP safety rules are untouched. */
// (v2.3.69) the Arcanist family's bolts aim the same way; they fly as a glowing ball, not an arrow
const AIM_ORB=new Set(['emberbolt','glaciallance','chainlightning','shadowlance','frailty','stasis','thunderlance','lifedrain',
  'smite']); // (v2.3.70) the Cleric family's Smite too
// (v2.3.70) dashes: the hero charges along the line (DASH_LEN px, stopped by walls) and the skill lands on the first foe met
const AIM_DASH=new Set(['shieldcharge']);const DASH_LEN=180,DASH_SPD=720;
const AIM_LINE=new Set(['twinshot','piercingshot','rapidfire','headshot','horizonshot',...AIM_ORB,...AIM_DASH]);
const aimLen=id=>AIM_DASH.has(id)?DASH_LEN:SKILLS[id].range*AIM_REACH; // how far the aim line reaches
const AIM_PIERCE=new Set(['piercingshot']);
const AIM_REACH=1.2,AIM_SPD=640;
const aimLine=id=>AIM_LINE.has(id)&&!!SKILLS[id]&&SKILLS[id].kind==='target';
const LSHOTS=[];

// ---- casting an aimed line (drag released) ----
{const _aimCastL=aimCast;aimCast=function(w){if(AIM&&aimLine(AIM.id)){const a=AIM;aimCancel();lineCast(a.id,w);return;}return _aimCastL.apply(this,arguments);};}
function lineCast(id,w){if(!P||P.dead||P.casting||!w)return;const sk=SKILLS[id],l=castLv(id);if(!l)return;const cost=sk.sp(l);
  if(!skillReady(id)||P.sp<cost)return;
  const dx=w.x-P.x,dy=w.y-P.y,d=Math.hypot(dx,dy)||1;P.face=sface(dx,dy);P.path=[];P.sitting=false;P.queued=null;
  beginCast(id,l,cost,()=>{LSHOTS.push({id,l,x:P.x,y:P.y,ux:dx/d,uy:dy/d,left:aimLen(id),hit:new Set(),col:sk.col||'#fff0b0',dash:AIM_DASH.has(id)});sfx('miss');});
  // a cast with no locked target must not be dropped for "target gone" (js/combat.js castTick)
  if(P.casting&&P.casting.id===id)P.casting.tgt={dead:false,x:w.x,y:w.y};}
// what the arrow can hit: living monsters, and players you are fighting
function lineCands(){const c=[];for(const m of mobs)if(m&&!m.dead&&!m.dying)c.push(m);
  if(typeof pvpCands==='function')try{for(const e of pvpCands())if(e&&!e.dead&&!e.out)c.push(e);}catch(e){}
  return c;}
// the skill's own effect lands on what the arrow touched, at once (its homing arrow is skipped: this arrow already flew)
function lineHit(s,t){const sk=SKILLS[s.id],keep=shoot,pt=P.target;
  shoot=function(from,to,kind,col,onHit){if(from===P&&typeof onHit==='function'){try{onHit();}catch(e){}return;}return keep.apply(this,arguments);};
  try{P.target=t;sk.run(s.l,t);}catch(e){}finally{shoot=keep;P.target=pt&&!pt.dead?pt:t;}}
{const _upAS=update;update=function(dt){_upAS(dt);if(!LSHOTS.length||!P)return;
  for(let i=LSHOTS.length-1;i>=0;i--){const s=LSHOTS[i];let step=(s.dash?DASH_SPD:AIM_SPD)*dt,done=false;const C=lineCands();
    if(s.dash&&(P.dead||P.casting)){LSHOTS.splice(i,1);continue;}
    while(step>0&&!done){const d=Math.min(10,step,s.left);
      // a dash carries the hero; a wall ends it
      if(s.dash){const x0=P.x,y0=P.y;moveEnt(P,s.ux*d,s.uy*d,typeof PR!=='undefined'?PR:10);if(Math.hypot(P.x-x0,P.y-y0)<d*.5){done=true;break;}s.x=P.x;s.y=P.y;P.path=[];}
      else{s.x+=s.ux*d;s.y+=s.uy*d;}
      s.left-=d;step-=d;
      for(const t of C){if(s.hit.has(t))continue;const r=((t.d&&t.d.size)||14)+(s.dash?16:6);if(Math.hypot(t.x-s.x,t.y-s.y)<=r){s.hit.add(t);lineHit(s,t);if(!AIM_PIERCE.has(s.id)){done=true;break;}}}
      if(s.left<=0)done=true;}
    if(done)LSHOTS.splice(i,1);}};}

// ---- PvP warning circles ----
const AW=[];
function awOn(){try{return (typeof pvpOn==='function'&&pvpOn())||(typeof BRW!=='undefined'&&BRW.in);}catch(e){return false;}}
for(const id in SKILLS){const sk=SKILLS[id];if(!sk||sk.kind!=='area'||typeof sk.run!=='function')continue;const run=sk.run;
  sk.run=function(l,x,y){if(!awOn()||typeof x!=='number')return run.apply(this,arguments);const r=sk.radius||100,a=arguments,me=this;
    AW.push({x,y,r,t0:now,until:now+(r>=140?.6:.4),fire:()=>run.apply(me,a)});if(typeof NET!=='undefined'){NET.lastSent='';NET.sendT=0;}};}
{const _upAW=update;update=function(dt){_upAW(dt);for(let i=AW.length-1;i>=0;i--){const w=AW[i];if(now>=w.until){AW.splice(i,1);try{w.fire();}catch(e){}}}};}
function awOut(){const a=AW.filter(w=>w.until>now).slice(-4).map(w=>[Math.round(w.x),Math.round(w.y),Math.round(w.r),Math.round((w.until-now)*1000)]);return a.length?{aw:a}:{};}
function awIn(o,s){const a=Array.isArray(s.aw)?s.aw.slice(0,4):[];o.awl=a.map(v=>Array.isArray(v)?{x:+v[0]||0,y:+v[1]||0,r:clamp(+v[2]||0,20,300),until:now+clamp(+v[3]||0,0,1000)/1000}:null).filter(Boolean);}

// ---- drawing: the aim line, flying arrows, warning circles ----
{const _dgAS=drawGround;drawGround=function(){_dgAS();if(!P)return;
  if(AIM&&AIM.drag&&aimAt&&aimLine(AIM.id)){const L=aimLen(AIM.id),dx=aimAt.x-P.x,dy=aimAt.y-P.y,d=Math.hypot(dx,dy)||1,ex=P.x+dx/d*L,ey=P.y+dy/d*L;
    const a=proj(P.x,P.y),b=proj(ex,ey);ctx.save();ctx.lineCap='round';ctx.strokeStyle=AIM.cancel?'rgba(255,90,70,.35)':'rgba(255,233,168,.3)';ctx.lineWidth=16;
    ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.strokeStyle=AIM.cancel?'rgba(255,120,100,.9)':'rgba(255,240,190,.9)';ctx.lineWidth=2;ctx.setLineDash([8,6]);
    ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.restore();}
  for(const s of LSHOTS){if(s.dash)continue;const a=proj(s.x,s.y),b=proj(s.x-s.ux*22,s.y-s.uy*22);
    if(AIM_ORB.has(s.id)){ctx.save();const g=ctx.createRadialGradient(a.x,a.y-12,1,a.x,a.y-12,11);g.addColorStop(0,'#fff');g.addColorStop(.4,s.col);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(a.x,a.y-12,11,0,7);ctx.fill();ctx.restore();continue;}
    ctx.save();ctx.strokeStyle=s.col;ctx.lineWidth=3;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(a.x,a.y-10);ctx.lineTo(b.x,b.y-10);ctx.stroke();ctx.restore();}
  const warn=[...AW];if(typeof NET!=='undefined'&&NET.others)for(const o of NET.others.values())if(o.z===zoneId&&Array.isArray(o.awl))for(const w of o.awl)if(w.until>now)warn.push(w);
  for(const w of warn){const left=Math.max(0,w.until-now);at(w.x,w.y,()=>{ctx.fillStyle=`rgba(255,80,60,${.12+.18*(1-Math.min(1,left/.6))})`;ctx.strokeStyle='rgba(255,110,90,.8)';ctx.lineWidth=2;
    ctx.beginPath();ctx.ellipse(w.x,w.y,w.r*1.1,w.r*.55,0,0,7);ctx.fill();ctx.stroke();});}};}

// descriptions say how to aim (English / Thai)
for(const id of AIM_LINE){const sk=SKILLS[id];if(!sk||typeof sk.desc!=='function')continue;const d=sk.desc;
  sk.desc=function(l){const th=typeof LANG!=='undefined'&&LANG==='th',pr=AIM_PIERCE.has(id),orb=AIM_ORB.has(id);
    if(AIM_DASH.has(id))return d.apply(this,arguments)+(th?` ลากปุ่มเพื่อเล็ง: พุ่งไปตามแนว (สูงสุด ${DASH_LEN}px) โดนตัวแรกที่ขวาง`
      :` Drag the button to aim: you charge along the line (up to ${DASH_LEN}px) and hit the first foe in the way.`);
    const w=th?(orb?'เวท':'ลูกธนู'):(orb?'the spell':'the arrow');
    return d.apply(this,arguments)+(th?` ลากปุ่มเพื่อเล็งเป็นแนว (ไกลขึ้น 20%) ${w}${pr?'ทะลุทุกตัวในแนว':'โดนตัวแรกที่ขวาง'}และหลบได้`
      :` Drag the button to aim a line (20% farther): ${w} ${pr?'goes through everyone in its path':'hits the first foe in its path'} and can be dodged.`);};}

/* ---- (v2.3.72) fan shapes: Ember Wave (Runesmith) ----
   Drag to point it: the embers roll forward from you in a fan (200px long, about 110° wide), hitting everything in it
   three times. A tap still drops it on your target's spot as before. */
const AIM_CONE=new Set(['emberwave']);const CONE_LEN=200,CONE_HALF=.95;
const aimDir=id=>aimLine(id)||(AIM_CONE.has(id)&&!!SKILLS[id])||(typeof mvAimable==='function'&&mvAimable(id)); // skills aimed by direction (a full-length drag)
const inCone=(o,ux,uy,t)=>{const dx=t.x-o.x,dy=t.y-o.y,d=Math.hypot(dx,dy);if(d>CONE_LEN+((t.d&&t.d.size)||14))return false;if(d<20)return true;return Math.acos(Math.max(-1,Math.min(1,(dx*ux+dy*uy)/d)))<=CONE_HALF;};
{const _aimCastC=aimCast;aimCast=function(w){if(AIM&&AIM_CONE.has(AIM.id)){const a=AIM;aimCancel();coneCast(a.id,w);return;}return _aimCastC.apply(this,arguments);};}
function coneCast(id,w){if(!P||P.dead||P.casting||!w)return;const sk=SKILLS[id],l=castLv(id);if(!l)return;const cost=sk.sp(l);
  if(!skillReady(id)||P.sp<cost)return;if(Z.D&&Z.D.safe){floatT(P.x,P.y-40,'Not in town','#aab4c4',12);return;}
  const dx=w.x-P.x,dy=w.y-P.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d;P.face=sface(dx,dy);P.path=[];P.sitting=false;P.queued=null;
  beginCast(id,l,cost,()=>{const o={x:P.x,y:P.y};
    for(let k=0;k<3;k++)setTimeout(()=>{if(!P||P.dead)return;
      for(let i=1;i<=3;i++){const r=CONE_LEN*(i/3);for(const s of [-.6,0,.6])fx.push({k:'ring',x:o.x+(ux*Math.cos(s*CONE_HALF)-uy*Math.sin(s*CONE_HALF))*r,y:o.y+(uy*Math.cos(s*CONE_HALF)+ux*Math.sin(s*CONE_HALF))*r,r:22,col:'#ff7a2a',t0:now+i*.06,dur:.4});}
      for(const t of lineCands())if(inCone(o,ux,uy,t)){const pt=P.target;try{P.target=t;dealPhys(t,.52+l*.09,{sure:true,el:'fire'});}catch(e){}finally{P.target=pt;}}},k*450);});}
{const _dgCone=drawGround;drawGround=function(){_dgCone();if(!P||!AIM||!AIM.drag||!aimAt||!AIM_CONE.has(AIM.id))return;
  const dx=aimAt.x-P.x,dy=aimAt.y-P.y,a0=Math.atan2(dy,dx),N=14;ctx.save();ctx.beginPath();const c=proj(P.x,P.y);ctx.moveTo(c.x,c.y);
  for(let i=0;i<=N;i++){const a=a0-CONE_HALF+2*CONE_HALF*i/N,p=proj(P.x+Math.cos(a)*CONE_LEN,P.y+Math.sin(a)*CONE_LEN);ctx.lineTo(p.x,p.y);}
  ctx.closePath();ctx.fillStyle=AIM.cancel?'rgba(255,90,70,.16)':'rgba(255,150,70,.2)';ctx.fill();ctx.strokeStyle=AIM.cancel?'rgba(255,120,100,.9)':'rgba(255,190,120,.9)';ctx.lineWidth=2;ctx.setLineDash([7,5]);ctx.stroke();ctx.restore();};}
{const sk=SKILLS.emberwave;if(sk&&typeof sk.desc==='function'){const d=sk.desc;sk.desc=function(){const th=typeof LANG!=='undefined'&&LANG==='th';
  return d.apply(this,arguments)+(th?` ลากปุ่มเพื่อเล็ง: ถ่านไฟกลิ้งออกไปข้างหน้าเป็นรูปพัด (${CONE_LEN}px)`:` Drag the button to aim: the embers roll forward from you in a fan (${CONE_LEN}px).`);};}}

/* ---- (v2.3.72) Settings: Skill aim, Drag or Tap only (phones) ----
   Drag (default): dragging a skill button aims it. Tap only: no aiming, a drag does nothing special; tapping works as always. */
const aimTapOnly=()=>{try{return localStorage.getItem('em_aimmode')==='tap';}catch(e){return false;}};
if(typeof PANELS!=='undefined'&&PANELS.settings){const _psA=PANELS.settings;PANELS.settings=()=>{let h=_psA();
  if(document.body.classList.contains('touchui')||'ontouchstart' in window){const tap=aimTapOnly();
    const row=`<div class="setlist"><div class="setrow"><div class="grow"><div class="nm">Skill aim</div><div class="ds">${tap?'Tap only: skills lock onto your target':'Drag a skill button to aim it; a tap still locks onto your target'}</div></div><button class="btn small" data-act="aimmode" id="aimModeBtn">${tap?'Tap only':'Drag'}</button></div></div>`;
    h=h.includes('<h3>Mouse</h3>')?h.replace('<h3>Mouse</h3>',row+'<h3>Mouse</h3>'):h+row;}return h;};
  PANEL_ACTS.aimmode=()=>{try{localStorage.setItem('em_aimmode',aimTapOnly()?'drag':'tap');}catch(e){}if(typeof sfx==='function')sfx('click');if(panelKind==='settings')refreshPanel();};}
if(typeof TH!=='undefined')Object.assign(TH,{'Skill aim':'การเล็งสกิล','Drag':'ลาก','Tap only':'แตะอย่างเดียว',
  'Tap only: skills lock onto your target':'แตะอย่างเดียว: สกิลล็อกเป้าหมายให้เอง','Drag a skill button to aim it; a tap still locks onto your target':'ลากปุ่มสกิลเพื่อเล็งเอง แตะยังล็อกเป้าหมายเหมือนเดิม'});

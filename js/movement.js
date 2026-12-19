"use strict";
/* ================= quick movement skills (v2.3.79, user request: "dash, swap places, jump in and jump back") =================
   Every family gets one skill that moves the hero:
     Warden     Shield Charge  (Bulwark, Aegis Lord) a tap now charges in from up to 200px, then hits and may stun
     Shade      Shadow Hop     leap onto the target, strike, leap back to where you were
                Shadow Swap    trade places with a monster, then hit it with a short stun (bosses only take the hit)
     Arcanist   Blink          a short teleport: drag to aim it, a tap blinks away from the monster on you
     Ranger     Backflip       one shot, then a hop back away from the target
     Cleric     Guardian Swap  trade places with the most hurt party member nearby; you both get DEF for a few seconds
     Forgehand  Hammer Leap    jump to a spot (drag to aim; a tap jumps onto the target) and slam everything around it
   Rules: a move takes 0.2-0.35 s with an arc, a dust trail, a landing thud and a little shake. Walls, water, buildings,
   trees and steep banks stop it where they start. Cooldowns 6-12 s. In player fights the reach is shorter. Other
   players see the jump (it travels in the presence update, next to the warning circles of js/aimshot.js).
   Online the server runs the monsters: a swapped monster is moved there too (center-kitchen-backend sim.js hit mx/my). */
const MV={jump:null,id:0,sent:null,gs:[],gsId:0,dir:{x:1,y:0},last:null,oh:0,ob:false};
const mvTh=()=>typeof LANG!=='undefined'&&LANG==='th';
const mvPvp=()=>{try{return (typeof pvpOn==='function'&&pvpOn())||(typeof BRW!=='undefined'&&!!BRW.in);}catch(e){return false;}};
const mvSize=t=>(t&&t.d&&t.d.size)||14;
const mvIsMob=t=>!!t&&typeof mobs!=='undefined'&&mobs.includes(t);
function mvShake(s){if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+s);}
function mvSfx(n){try{if(typeof sfx==='function')sfx(n);}catch(e){}}

// the farthest point toward (x1,y1) you can get to without crossing a wall, water, a building or a steep bank
function mvReach(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(d/6));let bx=x0,by=y0;
  for(let k=1;k<=n;k++){const x=x0+(x1-x0)*k/n,y=y0+(y1-y0)*k/n;
    if(!canStand(x,y,PR)||!clearLine(bx,by,x,y))break;bx=x;by=y;}
  return {x:bx,y:by,full:Math.hypot(bx-x1,by-y1)<1};}
// (v2.3.92, user request) a leap goes up and over trees; it still stops at buildings, walls, water, rocks and the map's edge,
// and lands only where you can stand (and could walk to). Dashes and blinks keep using mvReach and stop at trees too.
function mvTreeOnly(x,y,r){let tree=false;for(const [cx,cy] of [[x-r,y-r],[x+r,y-r],[x-r,y+r],[x+r,y+r]]){const tx=Math.floor(cx/TILE),ty=Math.floor(cy/TILE);
  if(tx<0||ty<0||tx>=Z.w||ty>=Z.h)return false;const v=Z.t[ty*Z.w+tx];if(BLOCK[v]){if(v!==2)return false;tree=true;}}return tree;}
const mvLandOk=(x,y)=>canStand(x,y,PR)&&(!Z.reach||Z.reach[Math.floor(y/TILE)*Z.w+Math.floor(x/TILE)]);
function mvLeapReach(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(d/6));let bx=x0,by=y0;
  for(let k=1;k<=n;k++){const x=x0+(x1-x0)*k/n,y=y0+(y1-y0)*k/n,stand=canStand(x,y,PR);
    if(!stand&&!mvTreeOnly(x,y,PR))break;if(stand&&mvLandOk(x,y)){bx=x;by=y;}}
  return {x:bx,y:by,full:Math.hypot(bx-x1,by-y1)<1};}
// a point next to the target, on your side of it
function mvBeside(t,gap){const dx=P.x-t.x,dy=P.y-t.y,d=Math.hypot(dx,dy)||1,k=mvSize(t)+PR+(gap||4);
  return {x:t.x+dx/d*k,y:t.y+dy/d*k};}

// ---- the jump itself ----
// kind: 'leap' (arc), 'dash' (low and fast), 'blink' (fades out and in)
function mvJump(x1,y1,o){o=o||{};if(!P)return false;const dur=o.dur||.25,arc=o.arc===undefined?24:o.arc;
  MV.jump={x0:P.x,y0:P.y,x1,y1,t0:now,dur,arc,kind:o.kind||'leap',land:o.land||null,swing:!!o.swing,sd:Math.max(.18,dur*.6),z:typeof zoneId!=='undefined'?zoneId:null,puff:0};
  P.path=[];P.sitting=false;P.queued=null;
  const dx=x1-P.x,dy=y1-P.y;if(Math.hypot(dx,dy)>1&&typeof sface==='function')P.face=o.face!==undefined?o.face:sface(dx,dy);
  MV.sent={i:++MV.id,a:[Math.round(P.x),Math.round(P.y),Math.round(x1),Math.round(y1),Math.round(dur*1000),Math.round(arc),MV.jump.kind==='blink'?1:0,MV.jump.swing?1:0],t:now};
  if(MV.jump.swing){const sx=(dx-dy)*ISO,sy=(dx+dy)*ISO/2,n=Math.hypot(sx,sy)||1;P.lgX=sx/n;P.lgY=sy/n;}
  if(typeof NET!=='undefined'){NET.lastSent='';NET.sendT=0;}
  mvSfx(MV.jump.kind==='blink'?'zap':'miss');
  if(MV.jump.kind==='blink'&&typeof fxF==='function')fxF({k:'flare',x:P.x,y:P.y,col:o.col||'#b8c8ff',r:30,dur:.3,h:14});
  return true;}
const mvK=j=>Math.min(1,Math.max(0,(now-j.t0)/j.dur));
const mvHeight=j=>j&&j.kind!=='blink'?Math.sin(Math.PI*mvK(j))*j.arc:0;
const mvAlpha=j=>j&&j.kind==='blink'?Math.abs(1-2*mvK(j))*.85+.15:1;
/* (v2.3.81, user request) a jump with a strike: the weapon goes up overhead in the air (the wind-up of the hero's own
   swing, held), and comes down as you land, with a smash on the ground ahead in the way you jumped */
const MV_HOLD=.28;
function mvSwingPose(p,j,k,keep){const sd=j.sd||.2;
  if(k<.85){const q=MV_HOLD*Math.min(1,k/.5);p.swingT=now-sd*q;p.swingDur=sd;p.lungeT=p.swingT;return false;}
  if(!j.rel){j.rel=1;p.swingT=now-sd*MV_HOLD;p.swingDur=sd;p.lungeT=p.swingT;}return true;}
function mvSmash(x,y,ux,uy,col){const n=Math.hypot(ux,uy)||1;
  if(typeof fxF==='function')fxF({k:'smash',x:x+ux/n*18,y:y+uy/n*18,ux:ux/n,uy:uy/n,col:col||'#fff4d0',dur:.45});}
if(typeof FXK!=='undefined')FXK.smash=(f,a)=>{const sx=(f.ux-f.uy)*ISO,sy=(f.ux+f.uy)*ISO/2,face=sx>=0?1:-1;ctx.save();ctx.lineCap='round';
  // the swoosh: an arc from overhead down to the ground ahead
  if(a<.45){const t=a/.45,a0=-Math.PI/2-.5,a1=a0+(Math.PI*.95)*Math.min(1,t*1.6);ctx.strokeStyle=rgba(f.col,.9*(1-t));ctx.lineWidth=5*(1-t)+1.5;
    ctx.beginPath();for(let i=0;i<=10;i++){const q=a0+(a1-a0)*i/10;ctx.lineTo(f.x-face*14+face*Math.cos(q)*26,f.y-22+Math.sin(q)*26);}ctx.stroke();}
  // cracks running out on the ground, and a puff
  const R=seeded(f.seed||3),L=10+34*Math.min(1,a*2.2);ctx.strokeStyle=rgba('#4a3a28',.75*(1-a));ctx.lineWidth=2;
  for(let i=0;i<fxN(6);i++){const ang=R()*6.28,l=L*(.6+R()*.5),bx=Math.cos(ang)*l,by=Math.sin(ang)*l*.5;ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x+bx*.5+R()*4-2,f.y+by*.5);ctx.lineTo(f.x+bx,f.y+by);ctx.stroke();}
  ctx.fillStyle=rgba('#d8c8a8',.45*(1-a));ctx.beginPath();ctx.ellipse(f.x,f.y-3,10+26*a,(10+26*a)*.4,0,0,7);ctx.fill();ctx.restore();};
function mvLanded(j){if(j.swing){mvSmash(P.x,P.y,j.x1-j.x0,j.y1-j.y0);mvShake(.12);}const col=j.kind==='blink'?'#b8c8ff':'#b8a888';
  if(j.kind==='blink'){if(typeof fxF==='function')fxF({k:'flare',x:P.x,y:P.y,col,r:30,dur:.3,h:14});}
  else{fx.push({k:'ring',x:P.x,y:P.y,r:j.arc>30?40:26,col,t0:now,dur:.35});mvShake(j.arc>30?.16:.09);mvSfx(j.arc>30?'slam':'hit');}
  if(typeof j.land==='function')try{j.land();}catch(e){console.error(e);}}
{const _upMV=update;update=function(dt){
  // the way you last walked (a tapped Blink with no monster near goes that way)
  if(P&&!MV.jump){if(MV.last){const dx=P.x-MV.last.x,dy=P.y-MV.last.y,d=Math.hypot(dx,dy);if(d>.5&&d<40)MV.dir={x:dx/d,y:dy/d};}}
  _upMV(dt);if(!P)return;
  const j=MV.jump;
  if(j){if(P.dead||(j.z!==null&&typeof zoneId!=='undefined'&&j.z!==zoneId)){MV.jump=null;}
    else{const k=mvK(j),e=j.kind==='dash'?k:k*k*(3-2*k);P.x=j.x0+(j.x1-j.x0)*e;P.y=j.y0+(j.y1-j.y0)*e;P.path=[];P.moving=false;
      // a dust trail along the ground
      if(j.kind!=='blink'&&now-j.puff>.045){j.puff=now;fx.push({k:'ring',x:P.x,y:P.y,r:9,col:'rgba(190,170,130,.8)',t0:now,dur:.3});}
      if(j.swing)mvSwingPose(P,j,k,true);
      if(k>=1){P.x=j.x1;P.y=j.y1;MV.jump=null;mvLanded(j);}}}
  MV.last={x:P.x,y:P.y};};}
// no other skill, attack or walking while in the air
{const _usMV=useSkill;useSkill=function(id){if(MV.jump)return;return _usMV.apply(this,arguments);};}

// ---- drawing: lifted while in the air, a shadow left on the ground; others' jumps too ----
{const _dpMV=drawPlayer;drawPlayer=function(p,wid){
  let h=0,a=1;if(p===P&&MV.jump){h=mvHeight(MV.jump);a=mvAlpha(MV.jump);}else if(p!==P&&(MV.oh||MV.ob)){h=MV.oh;a=MV.ob?MV.oa:1;}
  if(!h&&a===1)return _dpMV.apply(this,arguments);
  ctx.save();if(h>1){ctx.fillStyle=`rgba(0,0,0,${.28-Math.min(.18,h/200)})`;ctx.beginPath();ctx.ellipse(p.x,p.y,13-Math.min(5,h/8),5.5-Math.min(2,h/20),0,0,7);ctx.fill();}
  ctx.globalAlpha*=a;ctx.translate(0,-h);try{return _dpMV.apply(this,arguments);}finally{ctx.restore();}};}
{const _doMV=drawOther;drawOther=function(o){const j=o&&o.mvJ;if(!j)return _doMV.apply(this,arguments);
  const k=mvK(j);if(k>=1){o.rx=j.x1;o.ry=j.y1;o.mvJ=null;if(j.swing)mvSmash(j.x1,j.y1,j.x1-j.x0,j.y1-j.y0);return _doMV.apply(this,arguments);}
  const e=k*k*(3-2*k),rx=o.rx,ry=o.ry;o.rx=j.x0+(j.x1-j.x0)*e;o.ry=j.y0+(j.y1-j.y0)*e;
  const sw=j.swing?{t:o.swingT,d:o.swingDur,l:o.lungeT}:null;
  if(j.swing&&mvSwingPose(o,j,k)&&!j.smashed){j.smashed=1;}
  MV.oh=mvHeight(j);MV.ob=j.kind==='blink';MV.oa=mvAlpha(j);
  try{return _doMV.apply(this,arguments);}finally{MV.oh=0;MV.ob=false;o.rx=rx;o.ry=ry;if(sw&&!j.rel){o.swingT=sw.t;o.swingDur=sw.d;o.lungeT=sw.l;}}};}

// ---- the presence update: my jump (for others to see) and Guardian Swap calls to party members ----
{const _awOutMV=typeof awOut==='function'?awOut:()=>({});awOut=function(){const r=_awOutMV.apply(this,arguments)||{};
  if(MV.sent&&now-MV.sent.t<1.5)r.mj=[MV.sent.i,...MV.sent.a];
  const gs=MV.gs.filter(g=>now-g.t<3);if(gs.length)r.gs=gs.map(g=>[g.i,g.to,g.x,g.y,g.l]);return r;};}
{const _awInMV=typeof awIn==='function'?awIn:()=>{};awIn=function(o,s){_awInMV.apply(this,arguments);try{mvIn(o,s);}catch(e){}};}
function mvIn(o,s){const fresh=o.mvSeen===undefined;
  if(Array.isArray(s.mj)&&s.mj.length>=8){const i=+s.mj[0]||0,v=s.mj.slice(1).map(n=>+n||0);
    if(i>(o.mvSeen||0)){o.mvSeen=i;if(!fresh&&o.z===zoneId){const dur=clamp(v[4],100,600)/1000;
      if(Math.hypot(v[2]-v[0],v[3]-v[1])<400)o.mvJ={x0:v[0],y0:v[1],x1:v[2],y1:v[3],t0:now,dur,arc:clamp(v[5],0,60),kind:v[6]===1?'blink':'leap',swing:v[7]===1,sd:Math.max(.18,dur*.6)};}}}
  else if(fresh)o.mvSeen=0;
  const gs=Array.isArray(s.gs)?s.gs.slice(-4):[];const gFresh=o.gsSeen===undefined;
  for(const g of gs){if(!Array.isArray(g))continue;const i=+g[0]||0;if(i<=(o.gsSeen||0))continue;o.gsSeen=i;
    if(gFresh||g[1]!==NET.myId||!P||P.dead||o.z!==zoneId||typeof inParty!=='function'||!inParty(o.peer))continue;
    const x=+g[2],y=+g[3];if(!isFinite(x)||!isFinite(y)||Math.hypot(x-P.x,y-P.y)>420)continue;
    guardSwapped(o,x,y,clamp(+g[4]|0,1,5));}
  if(gFresh)o.gsSeen=Math.max(0,...gs.map(g=>Array.isArray(g)?+g[0]||0:0));}

// ---- the skills ----
const mvRange=(sk,full,pvp)=>Object.defineProperty(sk,'range',{get:()=>mvPvp()?pvp:full,configurable:true});
function mvAdd(fam,id){for(const c in CLASSES){const k=CLASSES[c];if(!k||(k.base||c)!==fam&&c!==fam)continue;
    if(Array.isArray(k.skills)&&!k.skills.includes(id)){const at=k.skills.indexOf('firstaid');k.skills.splice(at<0?k.skills.length:at,0,id);}
    if(c===fam&&Array.isArray(k.own)&&!k.own.includes(id))k.own.push(id);}}
const mvT=(en,th)=>mvTh()?th:en;

// Warden: Shield Charge charges on a tap too (a drag still aims the line dash of js/aimshot.js)
if(SKILLS.shieldcharge){const sk=SKILLS.shieldcharge,hit=sk.run,desc=sk.desc;mvRange(sk,200,140);sk.cd=Math.max(sk.cd||0,6);
  sk.run=function(l,t){if(!t||t.dead)return;const reach=mvSize(t)+PR+30;
    if(Math.hypot(t.x-P.x,t.y-P.y)<=reach)return hit.call(this,l,t);
    const b=mvBeside(t,2),r=mvReach(P.x,P.y,b.x,b.y),me=this;
    mvJump(r.x,r.y,{dur:Math.min(.32,.14+Math.hypot(r.x-P.x,r.y-P.y)/900),arc:6,kind:'dash',swing:true,
      land:()=>{if(!t.dead&&Math.hypot(t.x-P.x,t.y-P.y)<=reach+10)hit.call(me,l,t);else floatT(P.x,P.y-40,mvT('Blocked','ติดสิ่งกีดขวาง'),'#aab4c4',12);}});};
  if(typeof desc==='function')sk.desc=function(l){return desc.apply(this,arguments)+mvT(` Charges in from up to ${sk.range}px (walls stop you).`,` พุ่งเข้าหาเป้าหมายได้ไกล ${sk.range}px (ชนกำแพงจะหยุด)`);};}

// Shade: Shadow Hop
SKILLS.shadowhop={name:'Shadow Hop',max:5,col:'#c890a8',g:'⤴',sp:l=>16+l*2,cd:7,kind:'target',
  desc:l=>mvT(`Leap onto the target, strike for ${Math.round((2.4+l*.4)*100)}% ATK plus 1% per AGI (never misses), then leap back to where you were.`,
    `กระโจนใส่เป้าหมาย ฟัน ${Math.round((2.4+l*.4)*100)}% ATK บวก 1% ต่อ AGI ไม่มีวันพลาด แล้วกระโจนกลับที่เดิม`),
  run:(l,t)=>{if(!t||t.dead)return;const home={x:P.x,y:P.y},b=mvBeside(t,0),r=mvLeapReach(P.x,P.y,b.x,b.y);
    mvJump(r.x,r.y,{dur:.24,arc:28,swing:true,land:()=>{
      if(!t.dead&&Math.hypot(t.x-P.x,t.y-P.y)<=mvSize(t)+PR+34){if(typeof fxF==='function')fxF({k:'crescent',x:t.x,y:t.y,ang:-2.2,r:28,col:'#ffd0e0',dur:.22,h:mvSize(t)});
        dealPhys(t,2.4+l*.4+S.agi*.01,{sure:true});}
      if(P.dead)return;const back=mvLeapReach(P.x,P.y,home.x,home.y);
      setTimeout(()=>{if(P&&!P.dead&&!MV.jump)mvJump(back.x,back.y,{dur:.26,arc:30,face:P.face});},70);}});}};
mvRange(SKILLS.shadowhop,200,140);

// Shade: Shadow Swap
SKILLS.shadowswap={name:'Shadow Swap',max:5,col:'#9a78c8',g:'⇄',sp:l=>18+l*2,cd:10,kind:'target',
  desc:l=>mvT(`Trade places with a monster, then hit it for ${Math.round((1.4+l*.25)*100)}% ATK with a ${Math.round((50+l*8))}% chance to stun it ${(1+l*.1).toFixed(1)}s. Bosses don't move; you hop beside them.`,
    `สลับที่กับมอนสเตอร์ แล้วโจมตี ${Math.round((1.4+l*.25)*100)}% ATK โอกาส ${Math.round((50+l*8))}% ทำให้มึน ${(1+l*.1).toFixed(1)} วินาที บอสจะไม่ขยับ คุณจะกระโดดไปข้างมันแทน`),
  run:(l,t)=>{if(!t||t.dead)return;const home={x:P.x,y:P.y};
    const swap=mvIsMob(t)&&!(t.d&&(t.d.boss||t.d.world))&&clearLine(P.x,P.y,t.x,t.y)&&canStand(t.x,t.y,PR)&&canStand(home.x,home.y,Math.min(mvSize(t)*.6,11));
    const hitIt=()=>{if(t.dead)return;dealPhys(t,1.4+l*.25,{sure:true,ail:['stun',.5+l*.08,1+l*.1]});};
    if(!swap){const b=mvBeside(t,0),r=mvReach(P.x,P.y,b.x,b.y);mvJump(r.x,r.y,{dur:.22,arc:18,kind:'blink',col:'#9a78c8',land:hitIt});return;}
    const to={x:t.x,y:t.y};
    if(typeof fxF==='function'){fxF({k:'streak',x0:P.x,y0:P.y,x:t.x,y:t.y,col:'#9a78c8',w:8,dur:.25});fxF({k:'flare',x:t.x,y:t.y,col:'#c8b0ff',r:30,dur:.3,h:mvSize(t)});}
    t.x=home.x;t.y=home.y;if(t.path)t.path=null;
    if(typeof NET!=='undefined'&&NET.room&&typeof sendHit==='function')sendHit(t,0,0,{mx:Math.round(home.x),my:Math.round(home.y)});
    mvJump(to.x,to.y,{dur:.22,arc:14,kind:'blink',col:'#9a78c8',land:hitIt});}};
mvRange(SKILLS.shadowswap,220,150);

// Arcanist: Blink
SKILLS.blink={name:'Blink',max:5,col:'#8fb4ff',g:'✧',sp:l=>20,cd:l=>9-l*.6,kind:'area',radius:24,
  desc:l=>mvT(`Teleport up to ${SKILLS.blink.range}px (walls stop you). Drag to aim; a tap blinks away from the monster on you. FLEE +${l*6} for 2s after. Cooldown ${(9-l*.6).toFixed(1)}s.`,
    `วาร์ประยะสั้น ไกลสุด ${SKILLS.blink.range}px (ชนกำแพงจะหยุด) ลากเพื่อเล็ง แตะเพื่อวาร์ปหนีมอนสเตอร์ที่อยู่ใกล้ หลังวาร์ป FLEE +${l*6} นาน 2 วินาที คูลดาวน์ ${(9-l*.6).toFixed(1)} วินาที`),
  run:(l,x,y)=>{const r=mvReach(P.x,P.y,x,y);
    mvJump(r.x,r.y,{dur:.18,arc:0,kind:'blink',col:'#8fb4ff',land:()=>buff('blink',SKILLS.blink.name,2,{flee:l*6})});}};
mvRange(SKILLS.blink,200,130);

// Ranger: Backflip
SKILLS.backflip={name:'Backflip',max:5,col:'#a8d878',g:'↶',sp:l=>14+l,cd:7,kind:'target',
  desc:l=>mvT(`Loose one arrow for ${Math.round((1.6+l*.25)*100)}% ATK plus 1% per DEX (never misses) and flip ${90+l*6}px back, away from the target.`,
    `ยิงธนูหนึ่งดอก ${Math.round((1.6+l*.25)*100)}% ATK บวก 1% ต่อ DEX ไม่มีวันพลาด แล้วตีลังกาถอยหลังหนีเป้าหมาย ${90+l*6}px`),
  run:(l,t)=>{if(!t||t.dead)return;const face=typeof sface==='function'?sface(t.x-P.x,t.y-P.y):P.face;
    shoot(P,t,'arrow','#d8f0a8',()=>{if(!t.dead)dealPhys(t,1.6+l*.25+S.dex*.01,{sure:true});});mvSfx('bow');
    const dx=P.x-t.x,dy=P.y-t.y,d=Math.hypot(dx,dy)||1,L=mvPvp()?70+l*4:90+l*6,r=mvLeapReach(P.x,P.y,P.x+dx/d*L,P.y+dy/d*L);
    mvJump(r.x,r.y,{dur:.3,arc:32,face});}};
mvRange(SKILLS.backflip,260,200);

// Cleric: Guardian Swap
function guardMate(){if(typeof partyMatesHere!=='function')return null;const R=SKILLS.guardswap.range;
  const near=partyMatesHere().filter(o=>o.id&&Math.hypot(o.rx-P.x,o.ry-P.y)<=R&&clearLine(P.x,P.y,o.rx,o.ry));
  near.sort((a,b)=>(typeof a.hp==='number'?a.hp:100)-(typeof b.hp==='number'?b.hp:100));return near[0]||null;}
SKILLS.guardswap={name:'Guardian Swap',max:5,col:'#ffe6a0',g:'⛨',sp:l=>24,cd:l=>13-l,kind:'self',
  desc:l=>mvT(`Trade places with the most hurt party member within ${SKILLS.guardswap.range}px and take the danger yourself: you get DEF +${l*8} and they get DEF +${l*5} for 5s. Cooldown ${13-l}s.`,
    `สลับที่กับเพื่อนร่วมปาร์ตี้ที่บาดเจ็บที่สุดในระยะ ${SKILLS.guardswap.range}px แล้วรับอันตรายแทน คุณได้ DEF +${l*8} และเพื่อนได้ DEF +${l*5} นาน 5 วินาที คูลดาวน์ ${13-l} วินาที`),
  run:l=>{const o=guardMate();if(!o)return;const home={x:Math.round(P.x),y:Math.round(P.y)};
    MV.gs=[...MV.gs.filter(g=>now-g.t<3),{i:++MV.gsId,to:o.id,x:home.x,y:home.y,l,t:now}].slice(-4);
    const r=mvReach(P.x,P.y,o.rx,o.ry);
    if(typeof fxF==='function')fxF({k:'streak',x0:P.x,y0:P.y,x:o.rx,y:o.ry,col:'#ffe6a0',w:8,dur:.3});
    mvJump(r.x,r.y,{dur:.3,arc:34,land:()=>{buff('guardswap',SKILLS.guardswap.name,5,{def:l*8});fx.push({k:'ring',x:P.x,y:P.y,r:46,col:'#ffe6a0',t0:now,dur:.5});}});
    addLog(mvT(`You trade places with ${o.n}.`,`คุณสลับที่กับ ${o.n}`),'l-good');}};
mvRange(SKILLS.guardswap,260,200);
// the party member's side: they jump to where the cleric stood
function guardSwapped(o,x,y,l){if(MV.jump)return;const r=mvReach(P.x,P.y,x,y);
  mvJump(r.x,r.y,{dur:.3,arc:34,land:()=>{buff('guarded',mvT('Guarded','ได้รับการปกป้อง'),5,{def:l*5});}});
  addLog(mvT(`${o.n} trades places with you to protect you.`,`${o.n} สลับที่กับคุณเพื่อปกป้องคุณ`),'l-good');}
// no one to swap with: say so, and don't spend SP or the cooldown
{const _usGS=useSkill;useSkill=function(id){
  if(id==='guardswap'&&P&&!P.dead&&!P.casting&&castLv(id)&&skillReady(id)&&!guardMate()){floatT(P.x,P.y-40,mvT('No party member near','ไม่มีเพื่อนร่วมปาร์ตี้อยู่ใกล้'),'#aab4c4',12);return;}
  return _usGS.apply(this,arguments);};}

// Forgehand: Hammer Leap
SKILLS.hammerleap={name:'Hammer Leap',max:5,col:'#e0a050',g:'⤒',sp:l=>22+l*2,cd:9,kind:'area',radius:90,
  desc:l=>mvT(`Leap to a spot up to ${SKILLS.hammerleap.range}px away (drag to aim, tap to leap at the target) and slam: ${Math.round((1.8+l*.3)*100)}% ATK plus 1% per STR to every monster within 90px, 25% chance to stun 1.2s.`,
    `กระโดดไปยังจุดที่ไกลสุด ${SKILLS.hammerleap.range}px (ลากเพื่อเล็ง แตะเพื่อกระโดดใส่เป้าหมาย) แล้วทุบ ${Math.round((1.8+l*.3)*100)}% ATK บวก 1% ต่อ STR ใส่มอนสเตอร์ทุกตัวในระยะ 90px โอกาส 25% ทำให้มึน 1.2 วินาที`),
  run:(l,x,y)=>{const r=mvLeapReach(P.x,P.y,x,y);
    mvJump(r.x,r.y,{dur:.38,arc:52,swing:true,land:()=>{
      if(typeof fxF==='function')fxF({k:'quake',x:P.x,y:P.y,r:90,col:'#8a6a40',dur:.5});fx.push({k:'ring',x:P.x,y:P.y,r:90,col:'#e0a050',t0:now,dur:.4});mvShake(.22);
      aoe(P.x,P.y,90,m=>dealPhys(m,1.8+l*.3+S.str*.01,{sure:true,ail:['stun',.25,1.2]}));}});}};
mvRange(SKILLS.hammerleap,220,150);

// cooldowns given as l=>... (Blink, Guardian Swap): the game reads sk.cd as a number, so keep it in step with the level
for(const id of ['blink','guardswap']){const sk=SKILLS[id],f=sk.cd;Object.defineProperty(sk,'cd',{get:()=>f(Math.max(1,(P&&castLv(id))||1)),configurable:true});}

// Blink tapped (not dragged): away from the monster on you, or the way you were walking
{const _usBL=useSkill;useSkill=function(id){if(id!=='blink'||!P||(typeof AIM!=='undefined'&&AIM&&AIM.id===id))return _usBL.apply(this,arguments);
  if(MV.jump||!aimStart(id))return;let ux=MV.dir.x,uy=MV.dir.y,best=null,bd=260;
  for(const m of mobs)if(!m.dead&&!m.dying){const d=dist(m,P);if(d<bd&&(m.state==='chase'||m===P.target)){bd=d;best=m;}}
  if(best){const dx=P.x-best.x,dy=P.y-best.y,d=Math.hypot(dx,dy)||1;ux=dx/d;uy=dy/d;}
  const R=SKILLS.blink.range;aimCast({x:P.x+ux*R,y:P.y+uy*R});};}

// auto hunting leaves the moves that pick a place for you to the player
if(typeof autoSkillList==='function'){const _asl=autoSkillList;autoSkillList=function(){return _asl.apply(this,arguments).filter(id=>!['blink','shadowswap','guardswap','backflip'].includes(id));};}

/* ---- (v2.3.83, user request) each move lives inside a main skill: one button, no extra skill in the tree ----
     Backstab     from farther than a stab away it leaps behind the target (up to 200px), strikes, and leaps back out
     Smoke Step   with a monster targeted within 220px: trade places with it (it is stunned 1.5 s), then vanish
     Frost Nova   after the blast you blink 150px away from the nearest monster (at most every 6 s)
     Hawk Eye     fires one arrow at the nearest monster and flips you 110px back from it
     Purify       also trades places with a party member below 70% HP within 260px (they and you get DEF for 5 s)
     Anvil Drop   you leap onto the spot (up to 200px) and the anvil comes down as you land
   The stand-alone skills (v2.3.79-82) are gone from the trees; points spent in them come back and their hotbar
   buttons move to the main skill (js/skilltrim.js skillTrimMigrate, which reads SKILL_TRIM). */
Object.assign(SKILL_TRIM,{shadowhop:'backstab',shadowswap:'smokestep',blink:'frostnova',backflip:'hawkeye',guardswap:'purify',hammerleap:'anvildrop'});
for(const c in CLASSES){const k=CLASSES[c];if(!k||!Array.isArray(k.skills))continue;for(const id of ['shadowhop','shadowswap','blink','backflip','guardswap','hammerleap']){const i=k.skills.indexOf(id);if(i>=0)k.skills.splice(i,1);}
  if(Array.isArray(k.own))k.own=k.own.filter(id=>!['shadowhop','shadowswap','blink','backflip','guardswap','hammerleap'].includes(id));}
const MVM={rdy:{}};const mvmReady=(id,cd)=>{if((MVM.rdy[id]||0)>now)return false;MVM.rdy[id]=now+cd;return true;};
const mvmAdd=(id,en,th)=>{const sk=SKILLS[id];if(!sk||typeof sk.desc!=='function')return;const d=sk.desc;sk.desc=function(){return d.apply(this,arguments)+' '+mvT(en,th);};};
const mvmNear=r=>{let best=null,bd=r;for(const m of mobs)if(!m.dead&&!m.dying){const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<bd){bd=d;best=m;}}return best;};
/* ---- (v2.3.514, user request: "allow the mobility skills to go any direction, in case the player wants to escape") ----
   Walk (stick, WASD or a tapped path) the way you want to go and press the skill: its move goes that way.
     Shield Charge  dashes 200px that way          Backstab  leaps 200px that way (no stab)
     Smoke Step     blinks 200px that way, then vanishes
     Frost Nova     the blink after the blast goes that way (even with no monster near)
     Hawk Eye       the flip goes that way          Anvil Drop  a tap leaps 200px that way and drops the anvil there
   Walking toward the monster (within 70 degrees of it) keeps the old move, so chasing still charges in. Standing still
   works exactly as before; with no monster at all, Shield Charge and Backstab go the way you last walked.
   Auto hunting is unchanged. In player fights the reach is shorter (140-150px). Damage is unchanged. */
const MV_ESC=new Set(['shieldcharge','backstab','smokestep','frostnova','hawkeye','anvildrop']);
MV.stick=null;MV.esc=null;
{const _upES=update;update=function(dt){_upES(dt);if(P&&!MV.jump&&P.moving)MV.stick={x:MV.dir.x,y:MV.dir.y,t:now};};}
// where the stick (or WASD / arrow keys) points right now, on the ground (the same turn the walking code uses), or null
function mvStickNow(){if(typeof keys==='undefined')return null;let kx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),ky=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
  if(typeof JOY!=='undefined'&&JOY.on&&Math.hypot(JOY.x,JOY.y)>.2){kx=JOY.x;ky=JOY.y;}if(!kx&&!ky)return null;
  const wx=(kx+2*ky)/2,wy=(2*ky-kx)/2,n=Math.hypot(wx,wy)||1;return {x:wx/n,y:wy/n};}
const mvWalking=()=>!!(P&&!P.auto&&MV.stick&&now-MV.stick.t<.3);
// the way the player is escaping, if the skill pressed (id) was pressed while walking away from t (or with no t)
function mvEscDir(id,t){const s=MV.esc;if(!s||s.id!==id||now-s.t>2.5||!P)return null;
  if(t){const dx=t.x-P.x,dy=t.y-P.y,d=Math.hypot(dx,dy);if(d>1&&(dx*s.x+dy*s.y)/d>(s.aim?.9:.34))return null;}
  MV.esc=null;return {x:s.x,y:s.y};}
function mvEscGo(id,u){const l=castLv(id),sk=SKILLS[id];if(!l||P.dead||P.casting||MV.jump||!skillReady(id))return false;
  if(P.heavy>1){if(typeof tooHeavy==='function')tooHeavy();return true;}
  if((typeof ailHeld==='function'&&ailHeld())||(typeof ailOn==='function'&&ailOn('silence')))return false;
  const cost=sk.sp(l);if(P.sp<cost){floatT(P.x,P.y-30,'Not enough SP','#7ab0f0',13);return true;}
  const L=mvPvp()?140:200,n=Math.hypot(u.x,u.y)||1,tx=P.x+u.x/n*L,ty=P.y+u.y/n*L;
  P.target=null;P.queued=null;P.path=[];
  castNow(id,l,cost,()=>{if(id==='shieldcharge'){const r=mvReach(P.x,P.y,tx,ty);
      mvJump(r.x,r.y,{dur:Math.min(.32,.14+Math.hypot(r.x-P.x,r.y-P.y)/900),arc:6,kind:'dash'});}
    else{const r=mvLeapReach(P.x,P.y,tx,ty);mvJump(r.x,r.y,{dur:.26,arc:28});}});
  return true;}
{const _usES=useSkill;useSkill=function(id){if(!MV_ESC.has(id)||!P||P.dead)return _usES.apply(this,arguments);
  if(!(MV.esc&&MV.esc.aim&&MV.esc.id===id&&now-MV.esc.t<.2))MV.esc=mvWalking()?{id,x:MV.stick.x,y:MV.stick.y,t:now}:null;
  if((id==='shieldcharge'||id==='backstab')&&!P.auto&&!(typeof AIM!=='undefined'&&AIM&&AIM.id===id)){
    const t=P.target&&!P.target.dead&&!P.target.dying?P.target:null;
    if(MV.esc){const e=mvEscDir(id,t);if(e&&mvEscGo(id,e))return;}
    else if(!t&&!(Z.D&&Z.D.safe)){if(typeof targetNearest==='function')targetNearest(true);
      if(!(P.target&&!P.target.dead)&&mvEscGo(id,MV.dir))return;}}
  return _usES.apply(this,arguments);};}
/* ---- (v2.3.515, user request: "I want that we can aim the direction too") ----
   On a phone, drag the button of Backstab, Smoke Step, Frost Nova or Hawk Eye to point an arrow, and let go: the move
   goes exactly that way (Shield Charge's drag dash and Anvil Drop's drag circle already aimed). Pointing straight at
   the target (within 25 degrees) keeps the old move, so Backstab still leaps behind it and strikes. A tap works as
   before; Settings > Skill aim = Tap only turns the drag off. */
const MV_AIMS={backstab:200,smokestep:200,frostnova:150,hawkeye:110};
function mvAimable(id){return !!MV_AIMS[id]&&!!SKILLS[id];}
function mvAimLen(id){const L=MV_AIMS[id];if(!L)return 0;return mvPvp()?Math.min(L,id==='hawkeye'?80:id==='frostnova'?110:id==='smokestep'?150:140):L;}
{const _acMV=aimCast;aimCast=function(w){if(!AIM||!mvAimable(AIM.id))return _acMV.apply(this,arguments);
  const id=AIM.id;aimCancel();if(!P||P.dead||P.casting||!w)return;const dx=w.x-P.x,dy=w.y-P.y,d=Math.hypot(dx,dy);
  if(d<4)return useSkill(id);
  MV.esc={id,x:dx/d,y:dy/d,t:now,aim:true};
  if(id==='backstab'){const t=P.target&&!P.target.dead&&!P.target.dying?P.target:null,e=mvEscDir(id,t);if(e){mvEscGo(id,e);return;}MV.esc=null;}
  useSkill(id);};}
{const _dgMV=drawGround;drawGround=function(){_dgMV();if(!P||!AIM||!AIM.drag||!aimAt||!mvAimable(AIM.id))return;
  const id=AIM.id,L=mvAimLen(id),dx=aimAt.x-P.x,dy=aimAt.y-P.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d;
  const ex=P.x+ux*L,ey=P.y+uy*L,leap=id==='backstab'||id==='hawkeye',r=leap?mvLeapReach(P.x,P.y,ex,ey):mvReach(P.x,P.y,ex,ey);
  if(typeof mvAimDraw==='function'){try{mvAimDraw(id,P.x,P.y,r.x,r.y,ex,ey,!!AIM.cancel);}catch(e){}return;}
  const a=proj(P.x,P.y),b=proj(r.x,r.y);ctx.save();ctx.strokeStyle=AIM.cancel?'rgba(255,120,100,.9)':'rgba(255,240,190,.9)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.restore();};}
for(const id in MV_AIMS)mvmAdd(id,'On a phone, drag the button to aim where you go.','บนมือถือ ลากปุ่มเพื่อเล็งทิศทางที่จะไป');
mvmAdd('shieldcharge','Walk another way as you press it to dash 200px that way instead (to get away).','เดินไปทางอื่นขณะกด จะพุ่งไปทางนั้น 200px แทน (ไว้หนี)');
mvmAdd('backstab','Walk another way as you press it to leap 200px that way instead (to get away).','เดินไปทางอื่นขณะกด จะกระโดดไปทางนั้น 200px แทน (ไว้หนี)');
// Backstab
if(SKILLS.backstab){const sk=SKILLS.backstab,stab=sk.run,melee=sk.range||55;mvRange(sk,200,140);
  sk.run=function(l,t){if(!t||t.dead)return;const reach=mvSize(t)+PR+melee;
    if(Math.hypot(t.x-P.x,t.y-P.y)<=reach)return stab.call(this,l,t);
    const home={x:P.x,y:P.y},dx=t.x-P.x,dy=t.y-P.y,d=Math.hypot(dx,dy)||1,k=mvSize(t)+PR+2,b={x:t.x+dx/d*k,y:t.y+dy/d*k};
    let r=mvLeapReach(P.x,P.y,b.x,b.y);if(!r.full){const s=mvBeside(t,0);r=mvLeapReach(P.x,P.y,s.x,s.y);}const me=this;
    mvJump(r.x,r.y,{dur:.24,arc:28,swing:true,land:()=>{if(!t.dead&&Math.hypot(t.x-P.x,t.y-P.y)<=reach+20)stab.call(me,l,t);
      if(P.auto)return; // auto hunting stays in the fight
      const back=mvLeapReach(P.x,P.y,home.x,home.y);setTimeout(()=>{if(P&&!P.dead&&!MV.jump)mvJump(back.x,back.y,{dur:.26,arc:30,face:P.face});},70);}});};
  mvmAdd('backstab','From farther away it leaps behind the target (up to 200px), strikes and leaps back out.','ถ้าอยู่ไกล จะกระโดดไปด้านหลังเป้าหมาย (ไกลสุด 200px) แทง แล้วกระโดดกลับ');}
// Smoke Step
if(SKILLS.smokestep){const sk=SKILLS.smokestep,hide=sk.run;
  sk.run=function(l){const t=P.target;const me=this,a=arguments;
    const can=t&&!t.dead&&!t.dying&&mvIsMob(t)&&!(typeof hidden==='function'&&hidden())&&Math.hypot(t.x-P.x,t.y-P.y)>70&&Math.hypot(t.x-P.x,t.y-P.y)<=(mvPvp()?150:220)&&!(t.d&&(t.d.boss||t.d.world))
      &&clearLine(P.x,P.y,t.x,t.y)&&canStand(t.x,t.y,PR)&&canStand(P.x,P.y,Math.min(mvSize(t)*.6,11));
    const e=!(typeof hidden==='function'&&hidden())&&mvEscDir('smokestep',t&&!t.dead?t:null);
    if(e){const L=mvPvp()?150:200,to=mvReach(P.x,P.y,P.x+e.x*L,P.y+e.y*L);
      if(typeof fxF==='function')fxF({k:'streak',x0:P.x,y0:P.y,x:to.x,y:to.y,col:'#9a78c8',w:8,dur:.25});
      return void mvJump(to.x,to.y,{dur:.22,arc:14,kind:'blink',col:'#9a78c8',land:()=>hide.apply(me,a)});}
    if(!can)return hide.apply(me,a);
    const home={x:P.x,y:P.y},to={x:t.x,y:t.y};
    if(typeof fxF==='function')fxF({k:'streak',x0:P.x,y0:P.y,x:t.x,y:t.y,col:'#9a78c8',w:8,dur:.25});
    t.x=home.x;t.y=home.y;if(t.path)t.path=null;if(typeof ailMob==='function')ailMob(t,'stun',1.5);
    if(typeof NET!=='undefined'&&NET.room&&typeof sendHit==='function')sendHit(t,0,0,{mx:Math.round(home.x),my:Math.round(home.y)});
    P.target=null;mvJump(to.x,to.y,{dur:.22,arc:14,kind:'blink',col:'#9a78c8',land:()=>hide.apply(me,a)});};
  mvmAdd('smokestep','With a monster targeted 70-220px away, you first trade places with it (it is stunned 1.5s). Up close it is a plain hide, ready for Ambush.','ถ้าเล็งมอนสเตอร์ห่าง 70-220px จะสลับที่กับมันก่อน (มันมึน 1.5 วินาที) ถ้าอยู่ใกล้จะซ่อนตัวเฉยๆ พร้อมใช้ Ambush');}
// Frost Nova
if(SKILLS.frostnova){const sk=SKILLS.frostnova,nova=sk.run;
  /* (v2.3.517, user request: "the mage mobility skill sometimes does not dash, I use the joystick") the blink now comes
     with every Frost Nova (it was held back to once in 6 s, so every other cast stood still), and it goes:
     where you dragged the button, else where the stick (or WASD) points as it blinks, else the way you were walking
     when you pressed it, else away from the nearest monster, else the way you last walked. */
  sk.run=function(l){const r=nova.apply(this,arguments);try{const m=mvmNear(200),s=MV.esc,aimed=s&&s.aim&&s.id==='frostnova'?mvEscDir('frostnova',null):null,
      walked=aimed?null:mvEscDir('frostnova',null),away=m?{x:P.x-m.x,y:P.y-m.y}:null,last={x:MV.dir.x,y:MV.dir.y};
    setTimeout(()=>{if(!P||P.dead||MV.jump)return;const u=aimed||mvStickNow()||walked||away||last,d=Math.hypot(u.x,u.y)||1,L=mvPvp()?110:150,
        to=mvReach(P.x,P.y,P.x+u.x/d*L,P.y+u.y/d*L);
      mvJump(to.x,to.y,{dur:.18,arc:0,kind:'blink',col:'#8fd0f0',land:()=>buff('blink',mvT('Blink','วาร์ป'),2,{flee:l*3})});},120);}catch(e){}return r;};
  mvmAdd('frostnova','Then you blink 150px: the way you push the stick, or away from the nearest monster.','จากนั้นวาร์ป 150px ไปทางที่ดันจอยสติ๊ก หรือหนีมอนสเตอร์ที่ใกล้ที่สุด');}
// Hawk Eye
if(SKILLS.hawkeye){const sk=SKILLS.hawkeye,eye=sk.run;
  sk.run=function(l){const r=eye.apply(this,arguments);try{const t=P.target&&!P.target.dead&&Math.hypot(P.target.x-P.x,P.target.y-P.y)<280?P.target:mvmNear(260);
      const e=mvEscDir('hawkeye',t);
      if(t||e){const face=t&&typeof sface==='function'?sface(t.x-P.x,t.y-P.y):P.face;if(t){shoot(P,t,'arrow','#d8f0a8',()=>{if(!t.dead)dealPhys(t,1.6+l*.12+S.dex*.01,{sure:true});});mvSfx('bow');}
        const dx=e?e.x:P.x-t.x,dy=e?e.y:P.y-t.y,d=Math.hypot(dx,dy)||1,L=mvPvp()?80:110,to=mvLeapReach(P.x,P.y,P.x+dx/d*L,P.y+dy/d*L);mvJump(to.x,to.y,{dur:.3,arc:32,face});}}catch(e){}return r;};
  mvmAdd('hawkeye',`Also fires one arrow at the nearest monster (${'{a}'}% ATK) and flips you 110px back from it.`,'และยิงธนูหนึ่งดอกใส่มอนสเตอร์ที่ใกล้ที่สุด แล้วตีลังกาถอยหลัง 110px');
  {const d=sk.desc;sk.desc=function(l){return d.apply(this,arguments).replace('{a}',Math.round((1.6+(l||1)*.12)*100)+'% plus 1% per DEX');};}}
// Purify
if(SKILLS.purify){const sk=SKILLS.purify,cure=sk.run;
  sk.run=function(l){const r=cure.apply(this,arguments);try{const o=typeof guardMate==='function'?guardMate():null;
      if(o&&typeof o.hp==='number'&&o.hp<70){const home={x:Math.round(P.x),y:Math.round(P.y)},lv=Math.min(5,Math.ceil(l/2));
        MV.gs=[...MV.gs.filter(g=>now-g.t<3),{i:++MV.gsId,to:o.id,x:home.x,y:home.y,l:lv,t:now}].slice(-4);const to=mvReach(P.x,P.y,o.rx,o.ry);
        if(typeof fxF==='function')fxF({k:'streak',x0:P.x,y0:P.y,x:o.rx,y:o.ry,col:'#ffe6a0',w:8,dur:.3});
        mvJump(to.x,to.y,{dur:.3,arc:34,land:()=>buff('guardswap',mvT('Guardian','ผู้พิทักษ์'),5,{def:lv*8})});addLog(mvT(`You trade places with ${o.n}.`,`คุณสลับที่กับ ${o.n}`),'l-good');}}catch(e){}return r;};
  mvmAdd('purify','It also trades places with a party member below 70% HP within 260px to take the danger yourself (DEF up for you both, 5s).','และสลับที่กับเพื่อนร่วมปาร์ตี้ที่ HP ต่ำกว่า 70% ในระยะ 260px เพื่อรับอันตรายแทน (DEF เพิ่มทั้งคู่ 5 วินาที)');}
// Anvil Drop
if(SKILLS.anvildrop){const sk=SKILLS.anvildrop,drop=sk.run;
  sk.run=function(l,x,y){const me=this,a=arguments;
    {const tg=P.target&&!P.target.dead&&typeof x==='number'&&Math.abs(P.target.x-x)<2&&Math.abs(P.target.y-y)<2?P.target:null,near=typeof x!=='number'||Math.hypot(x-P.x,y-P.y)<40;
      const e=(near||tg)&&mvEscDir('anvildrop',near?null:tg);if(e){const L=mvPvp()?150:200;x=P.x+e.x*L;y=P.y+e.y*L;}}
    if(typeof x!=='number'||Math.hypot(x-P.x,y-P.y)<40)return drop.apply(me,a);
    const r=mvLeapReach(P.x,P.y,x,y);mvJump(r.x,r.y,{dur:.36,arc:50,swing:true,land:()=>drop.call(me,l,r.x,r.y)});};
  mvmAdd('anvildrop','You leap onto the spot (up to 200px) and bring it down as you land.','คุณกระโดดไปยังจุดนั้น (ไกลสุด 200px) แล้วทุบทั่งลงตอนลงพื้น');}
if(mvTh()){Object.assign(SKILLS.shadowhop,{name:'กระโดดเงา'});SKILLS.shadowswap.name='สลับเงา';SKILLS.blink.name='วาร์ปพริบตา';SKILLS.backflip.name='ตีลังกาหลัง';
  SKILLS.guardswap.name='สลับพิทักษ์';SKILLS.hammerleap.name='ค้อนกระโดด';}
mvmAdd('smokestep','Walk as you press it to blink 200px that way, then vanish.','เดินขณะกด จะวาร์ปไปทางที่เดิน 200px แล้วหายตัว');
mvmAdd('hawkeye','Walk as you press it and the flip goes that way.','เดินขณะกด จะตีลังกาไปทางที่เดิน');
mvmAdd('anvildrop','Tap it while walking to leap 200px that way.','แตะขณะเดิน จะกระโดดไปทางที่เดิน 200px');

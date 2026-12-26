"use strict";
/* ================= two skills for the trees that had the fewest (v2.3.669, owner request: "balance the number of skills") =================
   The Ranger family had fewer skills to press than every other family at every step, and the Runelord only three of its own.
   - Gale Shot (Ranger, and every calling after it): an arrow wrapped in wind. It hits, pushes the monster back and slows it.
     Bosses are not pushed. (v2.3.672, owner request) A player you are fighting is pushed 30 px, once in 5 s at most
     whoever shoots (js/pvpcc.js, 'push'); an arrow that misses a player neither pushes nor slows.
   - Trinity Runes (Runelord): three rune stones rise over the target and strike one after another: fire, frost, storm.
   The push uses the same message as Shadow Swap (js/movement.js), so the game server already knows it and checks it.
   The effects, sounds and pictures are in js/newskills669fx.js. */
const GS_PUSH=60,GS_SLIDE=[];
const gsMult=l=>1.5+l*.27,triMult=l=>1.5+l*.15; // Trinity Runes: per rune
const TRI_AT=[.35,.62,.89]; // seconds after the cast when each rune strikes
SKILLS.galeshot={name:'Gale Shot',max:10,col:'#7fe0c0',g:'≋',sp:l=>11+l,cd:4,kind:'target',range:250,
  desc:l=>nsTh()?`ยิงธนูห่อสายลม ${Math.round(gsMult(l)*100)}% ATK (ธาตุลม) ผลักมอนสเตอร์ถอยไป ${GS_PUSH}px และทำให้ช้าลง 2 วินาที ผู้เล่นถูกผลัก ${PVPCC_PUSH}px (ไม่เกิน 1 ครั้งใน ${PVPCC_PUSH_IMMUNE} วินาที) บอสไม่ถูกผลัก`
    :`An arrow wrapped in wind: ${Math.round(gsMult(l)*100)}% ATK (Wind). Pushes the monster back ${GS_PUSH}px and slows it for 2s. Players are pushed ${PVPCC_PUSH}px (at most once in ${PVPCC_PUSH_IMMUNE}s). Bosses are not pushed.`,
  run:(l,t)=>{if(!t||t.dead)return;const x0=P.x,y0=P.y,z=zoneId;
    shoot(P,t,'arrow','#bff5e2',()=>{if(!P||P.dead||t.dead||zoneId!==z)return;gsLanded=null;dealPhys(t,gsMult(l),{el:'wind'});if(t.dead||(t.pvp?gsLanded!==t:t.hitF!==now))return; /* missed: no push */slowMob(t,2);if(t.pvp)pvpCcSend(t,'push',1);else gsPush(t,x0,y0);});}};
// a player's stand-in has no hit time of its own: note when a blow really reaches it
let gsLanded=null;{const _hm=hurtMob;hurtMob=function(m){if(m&&m.pvp)gsLanded=m;return _hm.apply(this,arguments);};}
// push a monster straight away from x0,y0, up to GS_PUSH px, stopping at walls and water
function gsPush(m,x0,y0){if(!m||m.dead||m.pvp||!m.d||m.d.boss||m.d.world||!mvIsMob(m))return false;
  const dx=m.x-x0,dy=m.y-y0,d=Math.hypot(dx,dy)||1,r=Math.min(mvSize(m)*.6,11);let bx=m.x,by=m.y;
  for(let k=6;k<=GS_PUSH;k+=6){const x=m.x+dx/d*k,y=m.y+dy/d*k;if(!canStand(x,y,r))break;bx=x;by=y;}
  if(Math.hypot(bx-m.x,by-m.y)<4)return false;
  if(zoneHost())sendHit(m,0,0,{mx:Math.round(bx),my:Math.round(by)}); // the monster is run elsewhere: ask for the move
  else GS_SLIDE.push({m,x0:m.x,y0:m.y,x1:bx,y1:by,t0:now,z:zoneId});
  return true;}
{const _upGS=update;update=function(){const r=_upGS.apply(this,arguments);
  for(let i=GS_SLIDE.length-1;i>=0;i--){const s=GS_SLIDE[i],k=Math.min(1,(now-s.t0)/.16),e=1-(1-k)*(1-k);
    if(s.m.dead||s.z!==zoneId){GS_SLIDE.splice(i,1);continue;}
    s.m.x=s.x0+(s.x1-s.x0)*e;s.m.y=s.y0+(s.y1-s.y0)*e;s.m.path=null;if(k>=1)GS_SLIDE.splice(i,1);}
  return r;};}

SKILLS.trinityrunes={name:'Trinity Runes',max:10,col:'#ffd890',g:'ᛟ',sp:l=>37+l*3,cd:5,kind:'target',range:70,
  desc:l=>nsTh()?`หินรูนสามก้อนระเบิดใส่เป้าหมายทีละก้อน: ไฟ น้ำแข็ง สายฟ้า ก้อนละ ${Math.round(triMult(l)*100)}% ATK ไม่มีวันพลาด ก้อนน้ำแข็งทำให้ช้าลง 3 วินาที`
    :`Three rune stones strike the target one after another: fire, frost, storm. Each hits for ${Math.round(triMult(l)*100)}% ATK in its own element and never misses. The frost rune slows for 3s.`,
  run:(l,t)=>{if(!t||t.dead)return;const z=zoneId;
    ['fire','water','wind'].forEach((el,i)=>setTimeout(()=>{if(!P||P.dead||t.dead||zoneId!==z)return;
      dealPhys(t,triMult(l),{el,sure:true});if(i===1&&!t.dead)slowMob(t,3);},TRI_AT[i]*1000));}};

nsAdd('ranger','galeshot',Object.keys(CLASSES).filter(c=>CLASSES[c].base==='ranger'||CLASSES[c].parent==='ranger')); // second and third callings
nsAdd('runelord','trinityrunes');
if(typeof SKILL_REQ!=='undefined')Object.assign(SKILL_REQ,{galeshot:{twinshot:3},trinityrunes:{worldrune:3}});
if(typeof SKILL_ELEM!=='undefined')SKILL_ELEM.galeshot='wind';
if(typeof JOB_PATHS!=='undefined'){const v=JOB_PATHS.ranger.paths.find(p=>p.id==='volley');if(v&&!v.skills.includes('galeshot'))v.skills.push('galeshot');}
if(typeof TH!=='undefined')Object.assign(TH,{'Gale Shot':'ศรวายุ','Trinity Runes':'ตรีรูน'});
if(nsTh()){SKILLS.galeshot.name='ศรวายุ';SKILLS.trinityrunes.name='ตรีรูน';}

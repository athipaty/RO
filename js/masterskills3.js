"use strict";
/* ================= one more finishing skill for the three smallest master trees (v2.3.286, user request) =================
   The Aegis Lord, Warbringer and Voidcaller had only 3 skills of their own; every other master has 4 or 5.
   Each gets one big finisher, tuned next to the finishers the other masters already have
   (Skyfall 545+69%/lv, Meteor 450+80%/lv, Titan Slam 330+52%/lv):
   - Aegis Nova (Aegis Lord): a burst of light around you. Hits everything near, pulls their anger onto you, and
     raises your DEF for a few seconds. A little more damage for every point of VIT, so tank builds feel it.
   - Ruinbreaker (Warbringer): one huge blow that never misses, + 1% per STR; the shock wave hits everything
     close to the target for half.
   - Event Horizon (Voidcaller): a dark star on the target's area. It drags monsters toward its middle, hits them
     for big Shadow MATK and slows them. */
const ms3Th=()=>typeof LANG!=='undefined'&&LANG==='th';
function ms3Add(cls,id){const k=CLASSES[cls];if(!k)return;
  if(Array.isArray(k.skills)&&!k.skills.includes(id)){const at=k.skills.indexOf('firstaid');k.skills.splice(at<0?k.skills.length:at,0,id);}
  if(Array.isArray(k.own)&&!k.own.includes(id))k.own.push(id);}

// ---- Aegis Nova (Aegis Lord) ----
const anMult=l=>3.6+l*.56;  // + 1% per VIT
const anDef=l=>l*10;
SKILLS.aegisnova={name:'Aegis Nova',max:10,col:'#ffe9a0',g:'✺',sp:l=>40+l*4,cd:7,kind:'self',
  desc:l=>ms3Th()?`ระเบิดแสงรอบตัว: ${Math.round(anMult(l)*100)}% ATK บวก 1% ต่อ VIT ต่อทุกตัวในระยะ 140px ไม่มีวันพลาด มอนสเตอร์ที่โดนจะหันมาโจมตีคุณ และ DEF +${anDef(l)} นาน 8 วินาที`
    :`A burst of light around you: ${Math.round(anMult(l)*100)}% ATK plus 1% per VIT to all within 140px. Never misses. Monsters hit turn on you, and you get +${anDef(l)} DEF for 8s.`,
  run:l=>{shakeUntil=now+.35;fx.push({k:'ring',x:P.x,y:P.y,r:140,col:'#ffe9a0',t0:now,dur:.55});fx.push({k:'ring',x:P.x,y:P.y,r:80,col:'#fff6d0',t0:now+.08,dur:.45});
    fx.push({k:'killburst',x:P.x,y:P.y,s:24,col:'#ffd76a',t0:now,dur:.6});
    texts.push({x:P.x,y:P.y-64,txt:ms3Th()?'อีจิสโนวา!':'AEGIS NOVA!',col:'#ffe9a0',size:20,t0:now,dur:1});
    const mult=anMult(l)*(1+(S.vit||0)*.01);
    aoe(P.x,P.y,140,m=>{dealPhys(m,mult,{sure:true,el:'holy'});if(!m.dead&&!zoneHost())provoke(m);});
    buff('aegisnova',ms3Th()?'อีจิสโนวา':'Aegis Nova',8,{def:anDef(l)});}};

// ---- Ruinbreaker (Warbringer) ----
const rbMult=l=>5.45+l*.69; // + 1% per STR
SKILLS.ruinbreaker={name:'Ruinbreaker',max:10,col:'#ff7a3a',g:'⚒',sp:l=>35+l*3,cd:6,kind:'target',range:60,
  desc:l=>ms3Th()?`ฟาดครั้งเดียวสุดแรง ${Math.round(rbMult(l)*100)}% ATK บวก 1% ต่อ STR ไม่มีวันพลาด แรงกระแทกโดนทุกตัวในระยะ 80px รอบเป้าหมายครึ่งหนึ่ง`
    :`One crushing blow for ${Math.round(rbMult(l)*100)}% ATK plus 1% per STR. Never misses. The shock wave hits everything within 80px of the target for half.`,
  run:(l,t)=>{if(!t||t.dead)return;shakeUntil=now+.45;const mult=rbMult(l)*(1+(S.str||0)*.01);
    fx.push({k:'slash',x:t.x,y:t.y,t0:now,dur:.35});fx.push({k:'ring',x:t.x,y:t.y,r:80,col:'#ff7a3a',t0:now,dur:.5});fx.push({k:'killburst',x:t.x,y:t.y,s:26,col:'#ff9a5a',t0:now+.05,dur:.6});
    texts.push({x:P.x,y:P.y-64,txt:ms3Th()?'ทลายล้าง!':'RUINBREAKER!',col:'#ff9a5a',size:20,t0:now,dur:1});
    const tx=t.x,ty=t.y;dealPhys(t,mult,{sure:true});
    aoe(tx,ty,80,m=>{if(m!==t)dealPhys(m,mult*.5,{sure:true});});}};

// ---- Event Horizon (Voidcaller) ----
const ehMult=l=>4.4+l*.7;
SKILLS.eventhorizon={name:'Event Horizon',max:10,col:'#9a4ae0',g:'✹',sp:l=>55+l*5,cd:8,kind:'area',range:250,radius:150,
  desc:l=>ms3Th()?`ดาวมืดบริเวณเป้าหมาย ดูดมอนสเตอร์ในระยะ 150px เข้าหาจุดกลาง: ${Math.round(ehMult(l)*100)}% MATK (ธาตุมืด) และทำให้ช้าลง 4 วินาที`
    :`A dark star on your target's area drags monsters within 150px toward its middle: ${Math.round(ehMult(l)*100)}% MATK (Shadow), and they are slowed for 4s.`,
  run:(l,x,y)=>{shakeUntil=now+.4;fx.push({k:'nova',x,y,r:150,t0:now,dur:.8});fx.push({k:'ring',x,y,r:150,col:'#9a4ae0',t0:now,dur:.7});fx.push({k:'ring',x,y,r:60,col:'#e0a8ff',t0:now+.15,dur:.6});
    texts.push({x:P.x,y:P.y-64,txt:ms3Th()?'ขอบฟ้าเหตุการณ์!':'EVENT HORIZON!',col:'#e0a8ff',size:20,t0:now,dur:1});
    aoe(x,y,150,m=>{if(!zoneHost()&&!(m.d&&m.d.boss)){m.x+=(x-m.x)*.45;m.y+=(y-m.y)*.45;}dealMag(m,ehMult(l),'shadow');if(!m.dead)slowMob(m,4);});}};

if(typeof CAST!=='undefined')Object.assign(CAST,{eventhorizon:1.4}); // (v2.3.492, owner request) Ruinbreaker is instant: the Warden family never casts
if(typeof SKILL_REQ!=='undefined')Object.assign(SKILL_REQ,{aegisnova:{titanslam:3},ruinbreaker:{cataclysm:3},eventhorizon:{voidrift:3}});
if(typeof SKILL_ELEM!=='undefined')Object.assign(SKILL_ELEM,{aegisnova:'holy',eventhorizon:'shadow'});
ms3Add('aegislord','aegisnova');ms3Add('warbringer','ruinbreaker');ms3Add('voidcaller','eventhorizon');
if(typeof AUTOSK!=='undefined'&&AUTOSK.nova)AUTOSK.nova.aegisnova=140;
if(typeof TH!=='undefined')Object.assign(TH,{'Aegis Nova':'อีจิสโนวา','Ruinbreaker':'ทลายล้าง','Event Horizon':'ขอบฟ้าเหตุการณ์'});
if(typeof LANG!=='undefined'&&LANG==='th'){SKILLS.aegisnova.name='อีจิสโนวา';SKILLS.ruinbreaker.name='ทลายล้าง';SKILLS.eventhorizon.name='ขอบฟ้าเหตุการณ์';}

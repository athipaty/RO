"use strict";
/* ================= effects for skills added or rewritten after js/fxskills.js (v2.3.72) =================
   Smoke Step's run was replaced by the hiding in js/stealth.js, which dropped its smoke; Ambush, Horizon Shot and Last
   Breath came later and had none (so did Aegis Nova, Ruinbreaker and Event Horizon, v2.3.286). Each now has its own look, like every other skill (tests/fxskills.test.js). */
{const LATE={
  smokestep:SKILL_FX.smokestep,
  ambush:(l,t)=>{if(!t)return;for(let i=0;i<3;i++)fxF({k:'claws',x:t.x+(i-1)*10,y:t.y-4,ang:2.2+i*.3,r:30,col:'#b8a8f0',dur:.35,t0:now+i*.05});
    fxF({k:'motes',x:t.x,y:t.y,col:'#d8c8ff',col2:'#6a5a9a',n:12,r:26,dur:.6});},
  horizonshot:(l,t)=>{if(!t||typeof deHorizonHit==='function')return; /* (v2.3.247) js/rangermasterfx.js */fxF({k:'reticle',x:t.x,y:t.y,col:'#ffd27a',dur:.5,h:fxSz(t)});fxF({k:'streak',x0:P.x,y0:P.y,x:t.x,y:t.y,col:'#ffe6a8',w:6,dur:.22});},
  lastbreath:(l,t)=>{if(typeof dkLastBreath==='function')return; /* (v2.3.248) js/holymasterfx.js */fxF({k:'halo',x:P.x,y:P.y,o:P,col:'#ffe27a',dur:1});if(t)fxF({k:'beam',x:t.x,y:t.y,col:'#fff2b0',w:34,dur:.6});
    if(t)fxF({k:'quake',x:t.x,y:t.y,r:70,col:'#ffe27a',glow:'#fff6c0',seed:11,dur:.6});},
  // (v2.3.286) js/masterskills3.js
  aegisnova:l=>{fxF({k:'dome',x:P.x,y:P.y,o:P,col:'#ffe9a0',r:50,dur:1.2});fxF({k:'flare',x:P.x,y:P.y,col:'#fff6d0',r:140,dur:.45,h:12});
    fxF({k:'quake',x:P.x,y:P.y,r:140,col:'#8a6a2a',glow:'#ffe9a0',seed:7,dur:.8});},
  ruinbreaker:(l,t)=>{if(!t)return;fxF({k:'beam',x:t.x,y:t.y,col:'#ff9a5a',w:26,dur:.4});fxF({k:'quake',x:t.x,y:t.y,r:80,col:'#5a2a10',glow:'#ff7a3a',seed:5,dur:.7});},
  eventhorizon:(l,x,y)=>{fxF({k:'vortex',x,y,col:'#1a0a30',col2:'#e0a8ff',r:150,imp:true,dur:1.3});fxF({k:'rune',x,y,col:'#9a4ae0',g:'✹',r:70,dur:1.2});}};
  for(const id in LATE){const sk=SKILLS[id],fxf=LATE[id];if(!sk||!sk.run||!fxf)continue;SKILL_FX[id]=fxf;const run=sk.run;
    sk.run=function(){try{fxf.apply(this,arguments);}catch(e){}return run.apply(this,arguments);};}}

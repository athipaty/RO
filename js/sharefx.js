"use strict";
/* ================= what other heroes do, seen and heard nearby (v2.3.312, owner request) =================
   1. Skills. A skill used to reach the other players as a plain hit, so nobody saw anyone else's skills. Now each skill
      use goes out with the presence (sc: the last few, numbered like hits) and the others draw it on that hero: the
      skill's name in its colour above them, and an effect by kind (a bolt flying to the target, a slash on it, a ring
      round the hero, a ring on the chosen spot), with a sound when it is close. The server's helper bots send the same.
   2. Refining at Brannoc. The anvil show (refineshow.js) played only for the hero refining. Now the result goes out (rf)
      and everyone in the region within earshot sees the strikes and the burst or the crack over that hero, and hears it.
   Only new entries play: what a hero did before you arrived is skipped (the first update from them marks it seen). */
NET.sc=[];NET.scId=0;NET.rf=null;NET.rfId=0;
const SC_HEAR=620; // how far away the sound still plays (px)
const scNear=(x,y)=>!!P&&Math.hypot(P.x-x,P.y-y)<SC_HEAR;
/* (v2.3.677, owner request: "quieter when you stand beside them, so it feels real") another hero's refine: half as loud as your
   own right next to them, softer and duller the further away you stand, and silent at SC_HEAR */
const scFarVol=(x,y)=>P?.5*Math.pow(Math.max(0,1-Math.hypot(P.x-x,P.y-y)/SC_HEAR),1.3):0;
function scFar(x,y,fn){const v=scFarVol(x,y);if(v<=.004)return;const c=AU.ctx;if(!c||!AU.fx||!AU.dly||!c.createGain)return fn();
  const fx0=AU.fx,dl0=AU.dly,g=c.createGain(),lp=c.createBiquadFilter(),d=c.createGain();g.gain.value=v;d.gain.value=v;lp.type='lowpass';lp.frequency.value=1200+9000*v;g.connect(lp);lp.connect(fx0);d.connect(dl0);
  AU.fx=g;AU.dly=d;try{fn();}finally{AU.fx=fx0;AU.dly=dl0;}setTimeout(()=>{try{g.disconnect();lp.disconnect();d.disconnect();}catch(e){}},5000);}
const scPos=o=>[o.rx!==undefined?o.rx:o.x,o.ry!==undefined?o.ry:o.y];

// every skill, once all of them exist (this file loads last): a real use goes out
function scWrap(){for(const id of Object.keys(SKILLS)){const sk=SKILLS[id];if(!sk||typeof sk.run!=='function'||sk.__sc)continue;const run=sk.run;
  sk.run=function(l,a,b){try{scSend(id,a,b);}catch(e){}return run.apply(this,arguments);};sk.__sc=1;}}
function scSend(id,a,b){if(!NET.room)return;const e={i:++NET.scId,k:id};
  if(a&&typeof a==='object'&&Number.isInteger(a.idx))e.m=a.idx;
  else if(typeof a==='number'&&typeof b==='number'){e.x=Math.round(a);e.y=Math.round(b);}
  NET.sc=[...NET.sc,e].slice(-6);NET.lastSent='';NET.sendT=0;}
function scRecv(o,list,fresh){const ok=Array.isArray(list);
  if(fresh){o.scSeen=ok?Math.max(0,...list.map(e=>fin(e&&e.i))):0;return;} // what they did before we met: skipped
  if(!ok)return;if(o.scSeen===undefined)o.scSeen=0;
  for(const e of list.slice(-6)){if(!e||fin(e.i)<=o.scSeen)continue;o.scSeen=fin(e.i);
    const sk=SKILLS[e.k];if(sk&&o.z===zoneId)try{scShow(o,e,sk);}catch(err){}}}
function scShow(o,e,sk){const [x,y]=scPos(o),col=sk.col||'#ffffff',near=scNear(x,y);
  // (v2.3.543) no skill-name float over other heroes
  const m=Number.isInteger(e.m)&&e.m>=0?mobs[e.m]:null;
  if(sk.kind==='target'&&m&&!m.dead){
    if((sk.range||0)>100){shoot({x,y},m,'orb',col,()=>fx.push({k:'ring',x:m.x,y:m.y,r:30,col,t0:now,dur:.35}),true);if(near)sfx('cast');}
    else{fx.push({k:'slash',x:m.x,y:m.y,t0:now,dur:.25},{k:'ring',x:m.x,y:m.y,r:34,col,t0:now,dur:.3});if(near)sfx('hitBlade');}}
  else if(sk.kind==='area'&&Number.isFinite(e.x)&&Number.isFinite(e.y)){
    fx.push({k:'ring',x:e.x,y:e.y,r:sk.radius||100,col,t0:now,dur:.45},{k:'ring',x:e.x,y:e.y,r:(sk.radius||100)*.55,col,t0:now+.08,dur:.4});if(near)sfx('cast');}
  else{fx.push({k:'ring',x,y,r:sk.radius||56,col,t0:now,dur:.45});if(near)sfx('cast');}}

// refining: tell the others, and play theirs
function rsShare(ok,id,n){if(!NET.room)return;NET.rf={i:++NET.rfId,ok:ok?1:0,id,n};NET.lastSent='';NET.sendT=0;}
function rsRecv(o,rf,fresh){const ok=!!rf&&typeof rf==='object';
  if(fresh){o.rfSeen=ok?fin(rf.i):0;return;}
  if(!ok)return;const i=fin(rf.i);if(o.rfSeen===undefined)o.rfSeen=0;
  if(i<=o.rfSeen)return;o.rfSeen=i;
  if(o.z!==zoneId||!ITEMS[rf.id])return;
  const [x,y]=scPos(o);if(!scNear(x,y)&&!(P&&Math.hypot(P.x-x,P.y-y)<1200))return;
  RSHOW.others.set(o,{t0:now,ok:!!rf.ok,id:rf.id,next:clamp(Math.floor(fin(rf.n)),1,20),done:false,struck:0});
  if(scNear(x,y))scFar(x,y,()=>sfx('rsRumble'));}
{const _upSF=update;update=function(dt){const r=_upSF.apply(this,arguments);try{
  for(const [o,s] of RSHOW.others){const t=now-s.t0;
    if(t>=rsEnd(s)||o.z!==zoneId||!NET.others.has(o.peer)){RSHOW.others.delete(o);continue;}
    const [x,y]=scPos(o),near=scNear(x,y);
    while(s.struck<RS_STRIKES.length&&t>=RS_STRIKES[s.struck]){s.struck++;if(near)scFar(x,y,()=>sfx('rsStrike'+s.struck));
      fx.push({k:'spark',x,y:y-104,r:Math.random()*3,col:'#ffe9a8',t0:now,dur:.35});}
    if(s.hold&&!s.done&&t>=RS_HOLD0&&(!s.rose||t>=s.beat))scFar(x,y,()=>rsHoldTick(s,t,near)); // only when it has something to play
    if(!s.done&&t>=rsRev(s)){s.done=true;if(near)scFar(x,y,()=>{sfx(s.ok?(s.big?'rsWinBig':'rsWin'):'rsLose');if(!s.ok)sfx('rsCrack');});
      if(s.ok){fx.push({k:'ring',x,y,r:52,col:'#ffcf5a',t0:now,dur:.6},{k:'ring',x,y,r:80,col:'#fff2b0',t0:now+.12,dur:.7});floatT(x,y-150,`+${s.next}!`,'#ffcf5a',24);}
      else{fx.push({k:'poof',x,y:y-104,col:'#9aa0aa',t0:now,dur:.7});floatT(x,y-150,'−1','#c8ccd6',22);}}}
}catch(e){}return r;};}
scWrap();

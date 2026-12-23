// v2.3.670: every boss has its own fall (js/bossfall.js); none just tips over or spins.
const { player, newRoom } = require('./helpers');
module.exports = async t => { const g = await player('Hero', newRoom(), { server: 'http://127.0.0.1:9' });
 try{
  const r=await g.ev(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),bad=[],slow=[];enterZone('meadow');mobs=[];updateMob=function(){};spawnMob=()=>null;await w(300);
   const ids=Object.keys(BOSS3D).filter(k=>MOBS[k]);let tip=0;
   for(const id of ids){const d={...MOBS[id],id},m={d,type:id,x:P.x,y:P.y,face:1,dying:now,ph:1};if(Math.abs(mobPoseRot(m))>.05)tip++;
    const f={k:'b3Die',x:P.x,y:P.y,fam:baFamily(d),d,face:1,pm:{d,x:P.x,y:P.y,face:1,moving:false,hp:0},t0:now,dur:2.8,seed:7};
    const d0=ctx.globalAlpha,o0=ctx.globalCompositeOperation;const ts=[];
    try{for(const T of [.1,.5,.9,1.2,1.6,2.2,2.6]){f.t0=now-T;const a=performance.now();FXK.b3Die(f,T/2.8);ctx.getImageData(0,0,1,1);if(T>.1)ts.push(performance.now()-a);}await w(5);}catch(e){bad.push(id+': '+e.message);}
    if(!f._bf||!f._bf.cells.length)bad.push(id+': no pieces');if(ctx.globalAlpha!==d0||ctx.globalCompositeOperation!==o0)bad.push(id+': leaves the canvas changed');slow.push(ts.sort((a,b)=>a-b)[ts.length>>1]);}
   // a real kill: one scene, its new length, and nothing else about the kill changes
   const d={...MOBS.lupealpha,id:'lupealpha'},m={idx:0,d,type:'lupealpha',x:P.x+60,y:P.y,hp:1,maxhp:d.hp,face:1,dead:false,dying:0,myDmg:0,ph:1};fx=[];const e0=P.exp;killMob(m);const s=fx.filter(f=>f.k==='b3Die');
   return {n:ids.length,bad,tip,ms:slow.sort((a,b)=>b-a)[0],one:s.length,dur:s[0]&&s[0].dur,dead:m.dead,exp:P.exp===e0,left:m.respawnAt>now};
   function mobPoseRot(m){return mlLife(m).rot||0;}});
  t.ok(r.n>=35&&!r.bad.length,'every boss has a death scene that draws cleanly ('+r.n+') '+r.bad.slice(0,3).join('; '));
  t.ok(r.tip===0,'no boss is turned on its side while the kill is confirmed ('+r.tip+')');
  t.ok(r.one===1&&r.dur>2.5,'one scene per kill, with its new length');
  t.ok(r.dead&&r.exp&&r.left,'the kill itself is unchanged');
  t.ok(r.ms<20,'a frame of the scene is light ('+r.ms.toFixed(1)+' ms for the heaviest boss)');
  const errs=await g.ev(()=>(window.__errs||[]).length);t.ok(!errs,'no errors');
 }finally{await g.close();}};

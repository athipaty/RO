"use strict";
/* ================= control effects in player fights (v2.1.2, user request) =================
   Freeze, stun and slow from skills and sigils used to be dropped on players (duel.js), so control jobs (Hexweaver,
   Voidcaller, Tempest Sage, Plaguelord...) lost much of their strength in duels, the arena and guild war. Now they
   land, with player-fight rules so nobody is locked down:
     stun / freeze   half as long as on a monster, at most 1.5 s, and VIT shortens it (as for monster ailments);
                     afterwards 4 s of immunity to stun and freeze ("Immune!")
     slow            60% as long, at most 2.5 s: you walk at 60% speed
     push            (v2.3.672, Gale Shot) 30 px straight away from the attacker, stopping at walls; then 5 s of
                     immunity to pushes from anyone. Purify's protection stops it too.
   The attacker's game sends the effect in its presence ("cc", like the duel messages); the hurt player's game only
   accepts it from someone it is really fighting right now (its duel, arena, open-arena or guild-war opponent) and who
   stands within reach, so nothing new is needed on the server. Older games ignore it. */
const PVPCC={immune:0,push:0,src:null,sent:new Map()};
const PVPCC_HOLD_MAX=1.5,PVPCC_HOLD_K=.5,PVPCC_IMMUNE=4,PVPCC_SLOW_MAX=2.5,PVPCC_SLOW_K=.6,PVPCC_SLOW=.6,PVPCC_REACH=520,PVPCC_PUSH=30,PVPCC_PUSH_IMMUNE=5;
// who is behind a stand-in (duel stand-ins carry no pid)
const ccPid=m=>m&&(m.pid||(typeof DUEL!=='undefined'&&DUEL&&m===DUEL.ent?DUEL.id:null));
function pvpCcSend(m,a,t){if(!m||m.dead||!(t>0)||typeof pvpEnts!=='function'||!pvpEnts().includes(m))return;const to=ccPid(m);if(!to)return;
  const key=to+':'+a,last=PVPCC.sent.get(key)||-9;if(now-last<.6)return;PVPCC.sent.set(key,now);
  dlSend(to,'cc',{a,t:Math.round(Math.min(10,t)*100)/100});
  floatT(m.x,m.y-(a==='push'?66:50),a==='freeze'?'Frozen!':a==='stun'?'Stunned!':a==='push'?'Pushed!':'Slowed!',a==='freeze'?'#8fd0f0':a==='stun'?'#ffd24a':'#9ad0ff',12);}
// skills and sigils call these on their target: on a player's stand-in, send the effect instead
for(const fn of ['ailMob','slowMob']){const orig=window[fn];window[fn]=function(m,a1,a2){if(m&&m.pvp){try{if(fn==='slowMob')pvpCcSend(m,'slow',+a1);else if(a1==='stun'||a1==='freeze')pvpCcSend(m,a1,+a2);}catch(e){}return;}return orig.apply(this,arguments);};}
// receiving: only from my current opponent, close by
function ccFromFoe(o){if(!o||typeof pvpEnts!=='function')return false;
  return pvpEnts().some(e=>!e.dead&&(ccPid(e)===o.id))&&Math.hypot((o.rx??o.x)-P.x,(o.ry??o.y)-P.y)<=PVPCC_REACH;}
function pvpCcApply(a,t,from){if(!P||P.dead||(typeof pvpDowned==='function'&&pvpDowned()))return false;const vit=(S&&S.vit)||1,res=Math.max(.3,1-vit/300);
  if(a==='stun'||a==='freeze'){if(now<PVPCC.immune){floatT(P.x,P.y-56,'Immune!','#cfe8ff',12);return false;}
    const dur=Math.min(PVPCC_HOLD_MAX,t*PVPCC_HOLD_K)*res;if(!(dur>0))return false;if(!P.ail)P.ail={};P.ail[a]=Math.max(P.ail[a]||0,now+dur);PVPCC.immune=now+dur+PVPCC_IMMUNE;
    P.path=[];P.casting=null;P.sitting=false;floatT(P.x,P.y-56,AILS[a].name+'!',AILS[a].col,14);addLog(`${from?from+' ':''}${a==='freeze'?'froze':'stunned'} you for ${dur.toFixed(1)} s.`,'l-bad');return true;}
  if(a==='slow'){const dur=Math.min(PVPCC_SLOW_MAX,t*PVPCC_SLOW_K)*res;if(!(dur>0)||typeof bsSlow!=='function')return false;bsSlow(PVPCC_SLOW,dur);floatT(P.x,P.y-56,'Slowed!','#9ad0ff',13);return true;}
  if(a==='push'){const o=PVPCC.src;if(!o||now<PVPCC.push)return false;if((P.ailGuard||0)>now){floatT(P.x,P.y-50,'Protected','#bfffe8',12);return false;}
    const dx=P.x-(o.rx??o.x),dy=P.y-(o.ry??o.y),d=Math.hypot(dx,dy)||1,x0=P.x,y0=P.y;for(let k=0;k<PVPCC_PUSH;k+=6)if(!moveEnt(P,dx/d*6,dy/d*6,PR))break;
    if(Math.hypot(P.x-x0,P.y-y0)<2)return false;PVPCC.push=now+PVPCC_PUSH_IMMUNE;P.path=[];sfx('fling');NET.lastSent='';NET.sendT=0;floatT(P.x,P.y-66,'Pushed!','#7fe0c0',13);return true;}
  return false;}
{const _drCC=duelRecv;duelRecv=function(o,arr,fresh){
  try{if(o&&Array.isArray(arr)&&P){for(const e of arr.slice(-10)){if(!e||typeof e!=='object'||e.k!=='cc')continue;const i=fin(e.i);if(i<=(o.ccSeen||0))continue;o.ccSeen=i;
      if(fresh||e.to!==NET.myId)continue;const a=String(e.a||''),t=clamp(fin(e.t),0,10);if(!['stun','freeze','slow','push'].includes(a)||!(t>0))continue;
      if(ccFromFoe(o)){PVPCC.src=o;pvpCcApply(a,t,o.n);PVPCC.src=null;}}}}catch(err){}
  return _drCC.apply(this,arguments);};}
// a knock-down or the end of a fight clears what is left
{const _ntCC=netTick;netTick=function(dt){_ntCC(dt);try{if(P&&P.ail&&typeof pvpActive==='function'&&!pvpActive()&&PVPCC.immune&&now>PVPCC.immune+1)PVPCC.immune=0;}catch(e){}};}
if(typeof TH!=='undefined'){Object.assign(TH,{'Immune!':'ต้านทาน!','Slowed!':'ช้าลง!','Pushed!':'โดนผลัก!','Stunned!':'มึนงง!','Frozen!':'แข็งตัว!'});
  if(typeof TH_PAT!=='undefined')TH_PAT.push([/^(.+) (froze|stunned) you for ([\d.]+) s\.$/,(m,n,k,s)=>`${n} ทำให้คุณ${k==='froze'?'แข็งตัว':'มึนงง'} ${s} วินาที`]);}

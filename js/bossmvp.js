"use strict";
/* ================= (v1.99.3) MVP for every boss =================
   World bosses already crowned an MVP (the server names the top damage dealer). Now every region boss does too: whoever
   the boss's drop goes to (the top damage dealer, or the party's turn) gets the MVP sign: a big gold "MVP!" over the
   hero, a beam of light, a fanfare and a banner. Played alone (no game server), the hero who brought it down is MVP. */
function bossMvpShow(m){if(!m||!m.d||m._mvp)return;m._mvp=1;setTimeout(()=>{m._mvp=0;},5000);
  sfx('fanfare');shakeUntil=now+.3;fx.push({k:'lvl',x:P.x,y:P.y-30,t0:now,dur:2.8,txt:'MVP!',col:'#ffcf5a'});fx.push({k:'beam',x:P.x,y:P.y,t0:now,dur:1.8});
  showBanner('MVP!',m.d.name);addLog(`You are the MVP of the ${m.d.name} fight!`,'l-rare');}
{const _sl=serverLoot;serverLoot=function(m,e){const r=_sl.apply(this,arguments);try{if(m&&m.d&&m.d.boss&&!m.d.world&&!(e&&e.mvp))bossMvpShow(m);}catch(er){}return r;};}
{const _km=killMob;killMob=function(m){const mine=m&&(m.myDmg||0)>0;const r=_km.apply(this,arguments);
  try{if(mine&&m.d&&m.d.boss&&!m.d.world&&!serverSim())bossMvpShow(m);}catch(er){}return r;};}
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^You are the MVP of the (.+) fight!$/,'คุณคือ MVP ของการต่อสู้กับ $1!']);

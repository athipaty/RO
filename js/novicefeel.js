"use strict";
/* ================= the first fights feel alive (v2.3.819, owner request) =================
   New players said the Novice stood still between swings. Two parts:
   1. Picture only: three different swings in turn (over the shoulder, up from behind, a jump and a slam), each drawn back first, a step toward
      the monster, a harder recoil, a clearer hit, and a walk with more weight. Other Novices on screen show them too.
   2. Numbers, approved by the owner: a Novice up to Lv 10 (not reborn) attacks 1.6 times as fast, and never misses
      monsters up to Lv 6. Damage per hit is unchanged. */
const NVF={LV:10,SPD:1.6,SURE:6,DUR:.6,on:true};
const nvfNew=()=>!!P&&P.cls==='novice'&&!P.reborn&&(P.lv||1)<=NVF.LV;
{const _cs=computeStats;computeStats=function(){const s=_cs.apply(this,arguments);if(s&&nvfNew())s.delay/=NVF.SPD;return s;};}
{const _dp=dealPhys;dealPhys=function(m,mult,o){if(m&&m.d&&!m.pvp&&!m.d.boss&&m.d.lv<=NVF.SURE&&nvfNew()&&!(o&&o.sure))o={...(o||{}),sure:true};return _dp.call(this,m,mult,o);};}
/* ---- the three swings (owner: "like really drawing a blade back to cut") ----
   raise it over the shoulder, hold for a beat with the weight on the back foot, cut fast, let the weight follow, recover */
const NVF_HIT=.5; // the blow lands here in the swing
const NVF_POSE=[
  p=>hitKeys(p,[[0,R0],[.26,{push:-6,lean:-.18,ang:-.6,lift:1.1,up:13}],[.41,{push:-7.5,lean:-.24,ang:-.95,lift:1.2,up:14}],[.52,{push:16,lean:.27,ang:2.2,reach:4},'o'],[.7,{push:15,lean:.23,ang:2.6,reach:2}],[1.25,R0]]),
  p=>hitKeys(p,[[0,R0],[.26,{push:-5,lean:.17,ang:2.7,reach:-7,hop:-1.5}],[.41,{push:-6,lean:.21,ang:3,reach:-10,hop:-2}],[.52,{push:15,lean:-.08,ang:1,reach:5,up:3,hop:3},'o'],[.7,{push:14,lean:-.13,ang:.35,reach:4,up:8,hop:1}],[1.25,R0]]),
  p=>hitKeys(p,[[0,R0],[.12,{push:-3,lean:.08,ang:.4,hop:-3}],[.28,{push:-2,lean:-.2,ang:-.4,lift:1,up:15,hop:12}],[.41,{push:4,lean:-.27,ang:-.8,lift:1.1,up:18,hop:16}],[.52,{push:20,lean:.38,ang:2.5,reach:4},'o'],[.76,{push:19,lean:.32,ang:2.7,reach:2,hop:-1}],[1.25,R0]])];
if(typeof ATKB!=='undefined')ATKB.novice=[.41,.52,2.6,4.5,1.15,1.1,'#fff4c8'];
const nvfK=p=>p.nvK!==undefined?p.nvK:Math.floor(p.swingT||0)%3; // others: the count is not sent, so the second of the swing picks one
HIT_STYLE.novice=p=>NVF_POSE[0](p);
{const _hp=hitPose;hitPose=function(p,phase,w){
  if(!p||p.cls!=='novice')return _hp.apply(this,arguments);
  if(!NVF.on||phase<0||(w&&(w.wt==='bow'||w.wt==='wand')))return null;
  const o=NVF_POSE[nvfK(p)](phase);o.aim=true;o.sm=.42;o.rev=nvfK(p)===1;return o;};}
{const _ba=basicAttack;basicAttack=function(t){const r=_ba.apply(this,arguments);
  if(NVF.on&&P&&P.cls==='novice'&&P.meleeHit&&P.swingT===now){P.nvK=P.nvT&&now-P.nvT<3?((P.nvK|0)+1)%3:0;P.nvT=now;
    P.swingDur=Math.min(NVF.DUR,Math.max(.16,S.delay*.62));P.meleeHit.at=now+P.swingDur*NVF_HIT;}
  return r;};}
// the monster is pushed further back (seen only: where it stands does not change)
{const _kn=knock;knock=function(m,src){const r=_kn.apply(this,arguments);m.kbA=NVF.on&&src===P&&P.cls==='novice'?(P.nvK===2?15:10):0;return r;};}
{const _mi=meleeImpact;meleeImpact=function(force){const h=P&&P.meleeHit,r=_mi.apply(this,arguments);
  if(!NVF.on||!h||P.meleeHit===h||P.cls!=='novice'||!h.t||!h.t.d)return r;
  try{const t=h.t,big=P.nvK===2,H=typeof fxSz==='function'?fxSz(t):14,left=t.x-t.y<P.x-P.y;
    fxF({k:'crescent',x:t.x,y:t.y,ang:P.nvK===1?(left?-2.2:-.9):left?2.2:.5,r:big?30:23,w:big?9:6,col:big?'#ffc04a':'#ffe6a8',dur:.24,h:H});
    if(big){fxF({k:'flare',x:t.x,y:t.y,col:'#ffe08a',r:28,dur:.24,h:H});fx.push({k:'poof',x:t.x,y:t.y,col:'#d8c8a0',t0:now,dur:.4});}
  }catch(e){}return r;};}
/* ---- a walk with more weight ---- */
if(typeof HERO2_GAIT!=='undefined')Object.assign(HERO2_GAIT.novice,{leg:1.12,bob:1.45,arm:1.25,lift:1.3,lean:1.35,squash:1.7});

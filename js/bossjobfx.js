"use strict";
/* ================= boss job skills look like the players' (v2.3.438, user request) =================
   A boss's Meteor, Whirlwind, Arrow Rain... now play the very animation a player's skill of the same name plays
   (SKILL_FX and the job effect files), instead of the plain flash-and-cracks every boss skill shared.
   The warning circles stay exactly as they were (they show where and when it lands); only the look of the blow
   changes. Effects drawn around the hero are drawn around the boss: for that moment the effect code sees a
   stand-in hero standing where the boss stands (it can read the real hero but cannot change it). */
// how each one plays: at 'boss' (around the boss), 'aim' (the spot it aimed at), 'each' (every spot that lands),
// 'hit' (a target there, for the skills that strike one foe); lead: start it this long before the blow lands
// (the falling ones take a moment to fall); keep: the boss's own extra effects stay as well
const BJ_PFX={
  whirl:{at:'boss'},shieldcharge:{at:'hit',keep:1},titanslam:{at:'aim'},
  frostnova:{at:'boss'},meteor:{at:'aim',lead:.55},glaciallance:{at:'each',fn:'lance'},
  arrowrain:{at:'aim',lead:.3},piercingshot:{at:'hit',keep:1},thornsnare:{at:'aim',fn:'thorns'},
  judgment:{at:'aim',keep:1},radiance:{at:'boss'},starfall:{at:'aim',lead:.45},
  shadowlance:{at:'each',fn:'hex'},fanofblades:{at:'boss'},miasma:{at:'aim'},
  anvildrop:{at:'aim',lead:.2},hammerquake:{at:'boss'},runestrike:{at:'each'}};
const BJ_FXL=10; // the skill level the look is drawn at
// a stand-in hero at a spot (or following the boss): reads the real hero for anything else, writes go nowhere
function bjAsHero(o,fn){const real=P;if(!real)return;
  P=new Proxy(real,{get:(t,k)=>k==='x'?o.x:k==='y'?o.y:Reflect.get(t,k),set:()=>true});
  try{fn();}catch(e){}finally{P=real;}}
const bjFoe=(x,y,m)=>({x,y,d:{size:Math.min(30,(m&&m.d&&m.d.size)||20)},hp:1,maxhp:1});
function bjPlayFx(id,m,x,y){const S=BJ_PFX[id];if(!S||!P)return;
  if(S.fn==='lance'){if(typeof scLanceHit==='function')scLanceHit(bjFoe(x,y,m));return;}
  if(S.fn==='hex'){if(typeof hxLanceHit==='function')bjAsHero(m,()=>hxLanceHit(bjFoe(x,y,m)));return;}
  if(S.fn==='thorns'){if(typeof gfThornSnare==='function')gfThornSnare(x,y);else if(ZONE_FX&&ZONE_FX.thornsnare)ZONE_FX.thornsnare(BJ_FXL,x,y);return;}
  const f=SKILL_FX[id];if(typeof f!=='function')return;
  if(f.length>=3)bjAsHero(m,()=>f(BJ_FXL,x,y));          // a spot on the ground
  else if(f.length===2)bjAsHero(m,()=>f(BJ_FXL,bjFoe(x,y,m))); // one foe there
  else bjAsHero(S.at==='boss'?m:{x,y},()=>f(BJ_FXL));    // around the caster
}
{const _runs={};for(const id in BJ_PFX){const A=BJ_ARTS[id];if(!A||!A.run)continue;const run=A.run,S=BJ_PFX[id];_runs[id]=run;
  A.run=function(m,x,y,rng){if(window.BJ_PFX_OFF)return run.apply(this,arguments); // (for side-by-side checks)
    const f0=fx.length,h0=HZ.length;const r=run.apply(this,arguments);
    // the boss's own flashes give way to the player's look (the warning circles stay)
    if(!S.keep)for(let i=fx.length-1;i>=f0;i--)if(fx[i].k!=='bwarn')fx.splice(i,1);
    const marks=HZ.slice(h0).filter(h=>h.m===m&&h.t==='mark').sort((a,b)=>a.at-b.at);
    const land=marks.length?marks[0].at:now+1,lead=S.lead||0;
    const play=(px,py,at)=>setTimeout(()=>{if(mobs.includes(m)&&!m.dead)bjPlayFx(id,m,px,py);},Math.max(0,(at-lead-now)*1000));
    if(S.at==='boss')play(m.x,m.y,land);
    else if(S.at==='each'&&marks.length)marks.forEach(h=>play(h.x,h.y,h.at));
    else play(x,y,land);
    return r;};}}

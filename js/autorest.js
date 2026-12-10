"use strict";
/* ================= auto-hunt rests between fights (v2.3.205) =================
   Measured with auto-hunt: heroes with little HP (Arcanist, Cleric) drank so many tonics from Lv 60 that hunting
   cost more than it paid. Now, between fights, auto-hunt sits down when HP is under 60% (or SP under 25%) and nothing
   is coming for you, and gets up at 90% HP and 70% SP, or at once when a monster comes near or hits you (a hit makes
   the hero stand, js/combat.js). Sitting recovers 2.5x faster. Tonics are still drunk in a fight as before. */
const AREST={on:false,hp:0};
// (v2.3.252, user request) not with a party: hunting together, the hero keeps up instead of sitting down
// (in a party with someone in this region, or following a party member)
const arParty=()=>{try{return (typeof FOL!=='undefined'&&!!FOL)||(typeof partyMatesHere==='function'&&partyMatesHere().length>0);}catch(e){return false;}};
function arThreat(){for(const m of mobs){if(m.dead||m.dying)continue;const d=dist(m,P);
  if(m.state==='chase'&&d<700)return true;if(m.d&&m.d.aggro&&d<300)return true;}return false;}
{const _ahR=autoHunt;autoHunt=function(){
  try{if(P&&P.auto&&!P.dead&&Z&&!Z.D.safe&&S&&S.maxhp&&!arParty()){const hp=P.hp/S.maxhp,sp=S.maxsp?P.sp/S.maxsp:1,busy=P.target&&!P.target.dead||P.casting||P.path&&P.path.length;
    if(AREST.on){
      if(hp>=.9&&sp>=.7||arThreat()||P.hp<AREST.hp||!P.sitting&&busy){AREST.on=false;P.sitting=false;}
      else{P.sitting=true;P.target=null;P.path=[];AREST.hp=P.hp;return;}}
    else if((hp<.6||sp<.25)&&!busy&&!arThreat()){AREST.on=true;AREST.hp=P.hp;P.sitting=true;P.target=null;P.path=[];return;}}
  else{if(AREST.on&&P)P.sitting=false;AREST.on=false;}}catch(e){} // a rest that was going stands up (a party member arrived)
  return _ahR.apply(this,arguments);};}

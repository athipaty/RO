"use strict";
/* ================= auto-hunt rests between fights (v2.3.205) =================
   Measured with auto-hunt: heroes with little HP (Arcanist, Cleric) drank so many tonics from Lv 60 that hunting
   cost more than it paid. Now, between fights, auto-hunt sits down when HP is under 60% (or SP under 25%) and nothing
   is coming for you, and gets up at 90% HP and 70% SP, or at once when a monster comes near or hits you (a hit makes
   the hero stand, js/combat.js). Sitting recovers 2.5x faster. Tonics are still drunk in a fight as before. */
const AREST={on:false,hp:0};
// (v2.3.252) not with a party. (v2.3.253, user request) not at all: auto-hunt never sits down by itself now,
// solo or in a party. Sitting by hand (the Sit button) works as before. A rest left going stands up.
{const _ahR=autoHunt;autoHunt=function(){
  try{if(AREST.on){if(P)P.sitting=false;AREST.on=false;}}catch(e){}
  return _ahR.apply(this,arguments);};}

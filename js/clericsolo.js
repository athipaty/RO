"use strict";
/* ================= Cleric line: stronger alone at high level (v2.3.213, user request) =================
   Measured with auto-hunt at Lv 95: the Dawnknight and Starseer made 0-0.2 kills a minute in Starfall (other third jobs
   0.6-4.3). Two causes:
   1. Holy did no damage at all to holy monsters (Starshard, Astrael), and nearly every Cleric attack is holy. Now holy on
      holy (and shadow on shadow) does a quarter, like every other element against itself.
   2. The Cleric line is built to keep a party alive, so alone it hits softly. Now, from Lv 60, a Cleric-line hero with no
      party deals more damage: +20% at Lv 60, rising to +40% at Lv 90 and up. In a party nothing changes. */
if(typeof ELEM_CHART!=='undefined'){ELEM_CHART.holy.holy=.25;ELEM_CHART.shadow.shadow=.25;}
function clericLine(c){for(let i=0;i<5&&c;i++){if(c==='cleric')return true;const k=CLASSES[c];c=k&&(k.base||k.from);}return false;}
function clericSoloBonus(){if(!P||P.lv<60||!clericLine(P.cls))return 1;if(typeof SOC!=='undefined'&&SOC.party&&SOC.party.members&&SOC.party.members.length>1)return 1;
  return 1+Math.min(.4,.2+(P.lv-60)/30*.2);}
if(typeof sizeRaceMult==='function'){const _srm=sizeRaceMult;sizeRaceMult=function(m,kind){return _srm.apply(this,arguments)*clericSoloBonus();};}

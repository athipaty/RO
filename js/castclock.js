"use strict";
/* ================= casts run on real time (v2.3.76) =================
   The game clock slows to 6% during the short hit-freeze on crits, kills and finishers (up to a quarter second for
   the Chronomancer and Timeweaver), and runs slower than real time when a phone drops under 20 frames a second
   (each frame counts at most 0.05 s). A spell's cast bar ran on that clock, so in a busy fight a cast took longer
   than the "Cast time" in the Stats window says. Now the time the clock loses is given back to the spell being cast,
   so a cast lasts exactly its listed time in real seconds. */
{let last=0;
  function castClock(ts){requestAnimationFrame(castClock);const rd=last?(ts-last)/1000:0;last=ts;
    if(!(rd>0&&rd<1)||typeof running==='undefined'||!running||!P||P.dead||!P.casting)return;
    let lost=Math.max(0,rd-.05);                                              // the frame cap
    if(typeof hitStopUntil!=='undefined'&&ts<hitStopUntil)lost+=Math.min(.05,rd)*.94; // the hit-freeze
    if(lost>0)P.casting.t0-=lost;}
  requestAnimationFrame(castClock);}

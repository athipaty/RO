"use strict";
/* ================= the Warden's skills each have their own sound (v2.3.219, user request) =================
   All made from plain tones and filtered noise, composed for Sigilheart. They take the place of the shared
   "skill" chime for these skills only, and follow the Sound effects switch and volume like every other sound. */
const WD_SND={
  // Cleave: a heavy whoosh, then a deep chop with a gritty bite
  cleave:t=>{noise({ft:'bandpass',f:380,f2:1700,dur:.16,vol:.32,q:1.4,t});
    tone({f:140,f2:45,dur:.2,vol:.6,t:t+.13});noise({ft:'lowpass',f:1400,f2:250,dur:.16,vol:.38,t:t+.13});tone({type:'square',f:620,f2:240,dur:.08,vol:.06,lp:2400,t:t+.13});},
  // Hew (the Forgehand's ฟันหนัก): the same chop, with a short anvil ring after it
  hew:t=>{WD_SND.cleave(t);anvilClang(t+.14,440,.16,.7);},
  // Whirlwind: four whooshes chasing round, rising in pitch, and a gust trailing off
  whirl:t=>{for(let i=0;i<4;i++)noise({ft:'bandpass',f:300+i*140,f2:1400+i*300,dur:.14,vol:.9+i*.12,q:1,t:t+i*.13});
    tone({type:'triangle',f:180,f2:420,slide:.5,dur:.55,vol:.16,lp:1200,t});tone({f:110,f2:50,dur:.15,vol:.4,t});noise({ft:'lowpass',f:1800,f2:300,dur:.5,vol:.5,t:t+.45});},
  // Second Wind: a long soft breath in, a heartbeat (two beats), then a gentle rising chord
  secondwind:t=>{noise({ft:'bandpass',f:500,f2:2200,dur:.55,vol:.12,q:.8,t});
    for(const d of [.35,.75]){tone({f:70,f2:48,dur:.12,vol:.5,t:t+d});tone({f:62,f2:44,dur:.14,vol:.38,t:t+d+.17});}
    [392,494,587,784].forEach((f,i)=>tone({f,dur:.7,vol:.08,a:.05,t:t+.5+i*.07,send:true}));},
  // Endure: the ground cracks, armour plates click into place one after another, then a warm low hum
  endure:t=>{tone({f:90,f2:38,dur:.35,vol:.6,t});noise({ft:'lowpass',f:700,f2:150,dur:.35,vol:.35,t});
    for(let i=0;i<6;i++){tone({type:'square',f:900+i*120,dur:.04,vol:.05,lp:3500,t:t+.12+i*.045});noise({ft:'bandpass',f:3000,dur:.03,vol:.1,q:3,t:t+.12+i*.045});}
    anvilClang(t+.42,330,.12,.9);tone({type:'triangle',f:131,dur:.9,vol:.12,a:.15,lp:800,t:t+.42});tone({type:'triangle',f:196,dur:.9,vol:.07,a:.15,lp:900,t:t+.42});},
  // Sundering Blow: a rising whistle as the blow falls, then a heavy smash with armour shattering
  sunder:t=>{tone({f:500,f2:1700,slide:.27,dur:.28,vol:.07,t});noise({ft:'bandpass',f:800,f2:3000,dur:.27,vol:.1,q:3,t});const h=t+.29;
    tone({f:120,f2:35,dur:.3,vol:.75,t:h});noise({ft:'lowpass',f:1600,f2:200,dur:.3,vol:.42,t:h});
    for(let i=0;i<7;i++)tone({type:'square',f:3200-i*290+(i%2)*160,dur:.05,vol:.05,lp:6000,t:h+.02+i*.035});noise({f:4000,dur:.25,vol:.16,t:h+.02});},
  // Shield Charge: running feet over a rising rush of air, then a big shield slam
  shieldcharge:t=>{for(let i=0;i<4;i++)tone({f:95,f2:55,dur:.07,vol:.3,t:t+i*.07});noise({ft:'bandpass',f:400,f2:1800,dur:.3,vol:.16,q:1.2,t});
    const h=t+.3;tone({f:105,f2:40,dur:.3,vol:.7,t:h});anvilClang(h,260,.2,.8);noise({ft:'lowpass',f:1200,f2:200,dur:.25,vol:.35,t:h});},
  // First Aid: a cloth wrap rustle, then a soft warm two-note lift
  firstaid:t=>{noise({ft:'bandpass',f:1800,f2:900,dur:.18,vol:.4,q:1,t});noise({ft:'bandpass',f:1500,f2:800,dur:.16,vol:.35,q:1,t:t+.14});
    [523,659,784].forEach((f,i)=>tone({type:'triangle',f,dur:.45,vol:.2,t:t+.28+i*.08,send:true}));tone({f:1047,dur:.6,vol:.1,t:t+.52,send:true});},
};
let WD_CUR=null;
{const _cnWS=castNow;castNow=function(id){WD_CUR=id;try{return _cnWS.apply(this,arguments);}finally{WD_CUR=null;}};}
{const _sfxWS=sfx;sfx=function(n){if(n==='skill'&&WD_CUR&&WD_SND[WD_CUR]){if(!AU.ctx||!AU.sfx)return;try{WD_SND[WD_CUR](AU.ctx.currentTime);}catch(e){}return;}return _sfxWS.apply(this,arguments);};}

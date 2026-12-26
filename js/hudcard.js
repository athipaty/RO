"use strict";
/* ================= desktop: a finer status card (v2.3.672, owner request) =================
   The portrait (js/hudface.js) is bigger and HP and SP sit right beside it, under the name and job; levels, gold and
   weight follow below a thin gold line. Looks only, computers only: phones keep their layout.
   (v2.3.678, owner request) the folded card keeps the face too, a little smaller, beside the name, HP and SP. */
if(typeof HFACE!=='undefined')HFACE.size=70;
{const st=document.createElement('style');st.id='hudCardCss';const C='body:not(.touchui)',F=C+' #hud:not(.mini)',M=C+' #hud.mini';st.textContent=`
${C} #hud{width:286px;padding:10px 12px 9px;border-radius:16px;background:linear-gradient(160deg,rgba(30,36,54,.8),rgba(12,16,26,.66) 60%)!important;border-color:rgba(214,176,92,.42)!important;
  box-shadow:0 8px 22px rgba(0,0,0,.36),inset 0 1px 0 rgba(255,236,190,.16)!important}
${F} #hudFace{top:11px;left:11px;width:72px;height:72px;border-width:2.5px}
${F} .name,${F} .cls,${F} .bar.hpb,${F} .bar.spb{margin-left:84px}
${F} .name{padding:0 22px 0 0;font-size:16px;line-height:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${F} .cls{margin-top:0;margin-bottom:4px;font-size:10.5px;line-height:13px;color:#d9b76a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${C} #hud .bar.hpb,${C} #hud .bar.spb{border-radius:8px;background:rgba(4,6,12,.72);box-shadow:inset 0 1px 3px rgba(0,0,0,.7),0 0 0 1px rgba(255,255,255,.1)}
${C} #hud .bar.hpb{height:18px;margin-top:0;margin-bottom:4px}${C} #hud .bar.spb{height:15px;margin-top:0;margin-bottom:0}
${C} #hud .bar.hpb i,${C} #hud .bar.spb i{border-radius:8px}
${C} #hud .bar.hpb i{background:linear-gradient(180deg,#ff9a8c 0,#ee5146 42%,#c22d2c 100%)}
${C} #hud .bar.spb i{background:linear-gradient(180deg,#9fd2ff 0,#4a94ee 42%,#2a66c4 100%)}
${C} #hud .bar.hpb span{line-height:18px;font-size:12px}${C} #hud .bar.spb span{line-height:15px;font-size:11px}
${C} #hud .bar.hpb::after,${C} #hud .bar.spb::after{position:absolute;left:7px;top:0;font:800 9.5px/18px Inter,var(--ui,system-ui,sans-serif);color:rgba(255,255,255,.82);letter-spacing:.04em}
${C} #hud .bar.hpb::after{content:'HP'}${C} #hud .bar.spb::after{content:'SP';line-height:15px}
${F} .lvrow{margin:11px 0 0;padding-top:7px;gap:12px;border-top:1px solid rgba(214,176,92,.28)}
${C} #hud .bar.thin{height:5px;margin-top:2px;background:rgba(4,6,12,.65)}
${F} #gold{margin-top:7px;color:#f0d08a}
${F} #weight{margin-top:1px}
${M}{min-height:80px;box-sizing:border-box}
${M} .lvrow{margin-top:9px}
${M} #hudFace{display:block!important;top:10px;left:11px;width:58px;height:58px}
${M} .name,${M} .bar.hpb,${M} .bar.spb{margin-left:70px}
${M} .name{padding:0 22px 0 0;font-size:15px;line-height:18px;margin-bottom:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`;document.head.appendChild(st);}

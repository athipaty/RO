"use strict";
/* ================= no riding during Auto-hunt (v2.3.134, user request) =================
   Auto-hunt fights on foot: while it is on you can't climb onto a mount (a short note says why), and turning
   Auto-hunt on while riding puts you on your feet first. */
const AR_MSG='Auto-hunt is on. Turn it off to ride.';
{const _muAR=mountUp;mountUp=function(){if(P&&P.auto){addLog(AR_MSG,'l-bad');return;}return _muAR.apply(this,arguments);};}
setInterval(()=>{try{if(P&&P.auto&&typeof riding==='function'&&riding())dismount('You hop off to hunt on foot.');}catch(e){}},200);
if(typeof TH!=='undefined')Object.assign(TH,{[AR_MSG]:'เปิดล่าอัตโนมัติอยู่ ปิดก่อนจึงจะขี่สัตว์พาหนะได้','You hop off to hunt on foot.':'คุณลงจากสัตว์พาหนะเพื่อล่าด้วยเท้า'});

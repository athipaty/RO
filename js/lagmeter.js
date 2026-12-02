"use strict";
/* ================= lag meter (v2.1.1, user request) =================
   Settings → Lag meter shows a small readout at the top of the screen:
     fps   frames drawn per second (low = the phone is struggling)
     ping  the round trip to the game server (js/ping.js; high = the connection)
     upd   seconds since the server last sent the monsters around you (it sends ~10 a second; turns red when an
           update is over 0.4 s late, the freezes felt in boss fights) and how many were late in the last minute
   Off by default; saved with the other settings (SETS.lagMeter). */
const LAGM={fr:0,t0:performance.now(),fps:0,late:[],lastAt:null,el:null};
(function lmLoop(t){LAGM.fr++;if(t-LAGM.t0>=1000){LAGM.fps=Math.round(LAGM.fr*1000/(t-LAGM.t0));LAGM.fr=0;LAGM.t0=t;}requestAnimationFrame(lmLoop);})(performance.now());
// count late server updates: a gap over 0.4 s between two monster updates
{const _nmLM=netMobsMsg;netMobsMsg=function(m){const r=_nmLM.apply(this,arguments);try{const t=performance.now();if(LAGM.lastAt!==null&&t-LAGM.lastAt>400)LAGM.late.push(t);LAGM.lastAt=t;}catch(e){}return r;};}
function lagMeterTick(){const on=typeof SETS!=='undefined'&&SETS.lagMeter&&typeof running!=='undefined'&&running;let el=LAGM.el;
  if(!on){if(el)el.hidden=true;return;}
  if(!el){el=LAGM.el=document.createElement('div');el.id='lagMeter';el.setAttribute('aria-live','off');document.body.appendChild(el);}
  const t=performance.now();LAGM.late=LAGM.late.filter(x=>t-x<60000);
  const srv=typeof NET!=='undefined'&&NET.srv&&NET.srv.z===zoneId&&NET.room&&NET.room.server;const age=srv&&LAGM.lastAt!==null?(t-LAGM.lastAt)/1000:null;
  const ping=typeof NET!=='undefined'&&NET.ping?Math.round(NET.ping):null;
  const c=(v,a,b)=>v===null?'':v>=b?' bad':v>=a?' warn':'';
  el.innerHTML=`<b class="${c(-LAGM.fps,-45,-25)}">${LAGM.fps} fps</b><b class="${c(ping,150,300)}">${ping===null?'—':ping+' ms'}</b><b class="${c(age,.25,.4)}">${age===null?'upd —':'upd '+age.toFixed(1)+'s'}</b><b class="${LAGM.late.length>=3?' warn':''}">${LAGM.late.length} late/min</b>`;el.hidden=false;}
setInterval(()=>{try{lagMeterTick();}catch(e){}},250);
{const st=document.createElement('style');st.textContent=`
#lagMeter{position:fixed;left:50%;transform:translateX(-50%);top:max(4px,env(safe-area-inset-top));z-index:40;display:flex;gap:8px;padding:2px 10px;border-radius:999px;
  background:rgba(8,10,16,.72);border:1px solid rgba(255,255,255,.15);font:600 11px/1.5 var(--ui,system-ui,sans-serif);color:#cfe8d0;pointer-events:none;white-space:nowrap}
#lagMeter[hidden]{display:none}#lagMeter b{font-weight:600}#lagMeter .warn{color:#ffd166}#lagMeter .bad{color:#ff6b5a}`;document.head.appendChild(st);}
if(typeof TH!=='undefined')Object.assign(TH,{'Lag meter':'ตัววัดอาการแลค',"A small readout at the top: frames per second, ping, and how long since the server's last update. Use it to see whether lag comes from the phone or the connection":'แสดงค่าเล็ก ๆ ด้านบน: เฟรมต่อวินาที ปิง และเวลานับจากที่เซิร์ฟเวอร์อัปเดตล่าสุด ใช้ดูว่าแลคมาจากเครื่องหรือจากอินเทอร์เน็ต','Lag meter on or off':'เปิดหรือปิดตัววัดอาการแลค'});

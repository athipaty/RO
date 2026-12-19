"use strict";
/* ================= screen readout (v2.3.553, to find a player's "the world gets bigger" on an Android phone) =================
   Tap the "● N online · ch 1" badge 5 times quickly: a small line at the top shows how the game is drawing (zoom, resolution,
   canvas and page sizes, live quality step). Tap the line to hide it. A screenshot of it while the problem shows tells us why. */
const DIAG={el:null,taps:[],t:0};
function diagText(){const r=cv.getBoundingClientRect(),vv=window.visualViewport,s=window.screen||{};
  return 'v'+VERSION+' z'+(window.VZOOM||1)+' dpr'+(+DPR.toFixed(2))+' VW'+Math.round(VW)+'x'+Math.round(VH)+' cv'+cv.width+'x'+cv.height+
    ' css'+Math.round(r.width)+'x'+Math.round(r.height)+' in'+innerWidth+'x'+innerHeight+' scr'+s.width+'x'+s.height+' dev'+(+(devicePixelRatio||1).toFixed(2))+
    ' vv'+(vv?(+vv.scale.toFixed(2)):'-')+' bs'+(typeof BS!=='undefined'?BS.level:'-')+(window.LITE?' lite':'')+(document.body.classList.contains('touchui')?' t':' d')+
    ' pw'+(window.PWR_DPR||'-')+(typeof DESK!=='undefined'&&DESK.log?' zl:'+DESK.log.join(','):'');}
function diagShow(on){if(!DIAG.el){const e=document.createElement('div');e.id='diagLine';
    e.style.cssText='position:fixed;left:4px;right:4px;top:calc(env(safe-area-inset-top) + 2px);z-index:99999;font:10px/1.25 monospace;color:#fff;background:rgba(0,0,0,.75);padding:3px 5px;border-radius:6px;word-break:break-all;pointer-events:auto';
    e.addEventListener('click',()=>diagShow(false));document.body.appendChild(e);DIAG.el=e;}
  DIAG.el.hidden=!on;clearInterval(DIAG.t);if(on){const f=()=>{try{DIAG.el.textContent=diagText();}catch(e){}};f();DIAG.t=setInterval(f,250);}}
{const b=document.getElementById('onlineBadge');if(b)b.addEventListener('click',()=>{const t=performance.now();DIAG.taps=DIAG.taps.filter(x=>t-x<2500);DIAG.taps.push(t);
  if(DIAG.taps.length>=5){DIAG.taps=[];diagShow(true);}});}

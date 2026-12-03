"use strict";
/* ================= the minimap on a phone held sideways (v2.3.0, user request) =================
   Small, it is a wide, short strip (the land is twice as wide as it is tall, so it now fills its frame, centred).
   The ⤢ button makes it big, and it stays big until you tap anywhere outside it (that tap still does what it
   would have done); tapping the big map walks you there and keeps it open. Big is not remembered: the map always
   starts small sideways. Upright and on a computer nothing changes (js/worldmap.js, js/controls.js). */
const MAPSIDE={small:[176,88],large:[372,186],was:null};
const mapSideways=()=>document.body.classList.contains('touchui')&&innerWidth>innerHeight&&innerHeight<=520;
{const _smb=setMiniBig;setMiniBig=function(on){
  if(!mapSideways())return _smb.apply(this,arguments);
  // sideways: the same switch, but not remembered, and wide sizes
  miniBig=!!on;const c=$('#mini'),mb=$('#minibox'),[w,h]=MAPSIDE[miniBig?'large':'small'];if(c.width!==w)c.width=w;if(c.height!==h)c.height=h;
  mb.classList.toggle('big',miniBig);mb.classList.add('sidemap');
  const b=$('#miniSize');if(b){b.textContent=miniBig?'⤡':'⤢';b.setAttribute('aria-label',miniBig?'Smaller minimap':'Bigger minimap');}
  if(typeof renderMini==='function')try{renderMini();}catch(e){}};}
// turning the phone: sideways starts small; back upright, the saved choice returns
function mapSideSync(){const s=mapSideways();if(s===MAPSIDE.was)return;MAPSIDE.was=s;const mb=$('#minibox');if(!mb)return;
  if(s){mb.classList.remove('pmap');mb.style.width='';setMiniBig(false);}
  else{mb.classList.remove('sidemap');let saved=false;try{saved=localStorage.getItem('embervale.miniBig')==='1';}catch(e){}setMiniBig(saved);}}
addEventListener('resize',()=>setTimeout(mapSideSync,80));setInterval(mapSideSync,500);setTimeout(mapSideSync,0);
// a tap anywhere outside the big map makes it small again
addEventListener('pointerdown',ev=>{if(!mapSideways()||!miniBig)return;const mb=$('#minibox');if(mb&&mb.contains(ev.target))return;setMiniBig(false);},true);
{const st=document.createElement('style');st.textContent=`
body.touchui #minibox.sidemap{padding:4px 5px 5px}
body.touchui #minibox.sidemap #mini{width:160px!important;height:80px!important;margin:0 auto;opacity:.92;border-radius:4px}
body.touchui #minibox.sidemap.big #mini{width:min(340px,calc(100vw - 300px))!important;height:auto!important;aspect-ratio:2/1;opacity:1}
body.touchui #minibox.sidemap.big{background:rgba(14,18,26,.85);z-index:40}
body.touchui #minibox.sidemap .zn{text-align:center}
body.touchui #minibox.sidemap #miniSize{top:3px;right:4px;width:22px;height:22px;font-size:12px;line-height:20px}`;document.head.appendChild(st);}

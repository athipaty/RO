"use strict";
/* ================= the minimap on a phone held sideways (v2.3.0, user request) =================
   Small, it is a wide, short strip (the land is twice as wide as it is tall, so it now fills its frame, centred).
   The ⤢ button makes it big, and it stays big until you tap anywhere outside it (that tap still does what it
   would have done); tapping the big map walks you there and keeps it open. Big is not remembered: the map always
   starts small sideways. Upright and on a computer nothing changes (js/worldmap.js, js/controls.js).
   v2.3.2 (user request): sideways, like upright, only the region name shows; tapping it opens the big map (a tap
   outside closes it), and the round buttons (Auto, Sit, Ride, Menu) sit in a row right under the name. */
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
  if(s){mb.classList.remove('pmap','slim');mb.style.width='';setMiniBig(false);}
  else{mb.classList.remove('sidemap');let saved=false;try{saved=localStorage.getItem('embervale.miniBig')==='1';}catch(e){}setMiniBig(saved);}}
addEventListener('resize',()=>setTimeout(mapSideSync,80));setInterval(mapSideSync,500);setTimeout(mapSideSync,0);
{const zn=$('#zName');if(zn)zn.addEventListener('click',ev=>{if(!mapSideways())return;ev.stopImmediatePropagation();ev.stopPropagation();sfx('click');setMiniBig(!miniBig);},true);}
// the row of round buttons right under the name: Auto leads, Sit, Ride and Menu line up beside it (js/quickleft.js, js/rideright.js)
function mapSideRow(){const a=$('#autoBtn'),mb=$('#minibox');if(!a||!mb)return;
  if(mapSideways()){const r=mb.getBoundingClientRect(),top=Math.round((miniBig?(mb._nameBottom||r.bottom):r.bottom)+8)+'px';if(!miniBig)mb._nameBottom=r.bottom;
    const right=Math.round(innerWidth-(miniBig?(mb._nameRight||r.right):r.right))+'px';if(!miniBig)mb._nameRight=r.right;
    if(a.style.getPropertyValue('top')!==top)a.style.setProperty('top',top,'important');if(a.style.getPropertyValue('right')!==right)a.style.setProperty('right',right,'important');a.dataset.msr='1';}
  // (v2.3.5) only take back what this set: upright, js/upright.js places Auto itself (clearing its spot made Auto blink)
  else if(a.dataset.msr){delete a.dataset.msr;a.style.removeProperty('top');a.style.removeProperty('right');}}
setInterval(mapSideRow,250);addEventListener('resize',()=>setTimeout(mapSideRow,100));
// a tap anywhere outside the big map makes it small again
addEventListener('pointerdown',ev=>{if(!mapSideways()||!miniBig)return;const mb=$('#minibox');if(mb&&mb.contains(ev.target))return;setMiniBig(false);},true);
{const st=document.createElement('style');st.textContent=`
body.touchui #minibox.sidemap{padding:5px 10px}
body.touchui #minibox.sidemap:not(.big) #mini,body.touchui #minibox.sidemap #miniSize{display:none!important}
body.touchui #minibox.sidemap .zn{cursor:pointer;margin:0}body.touchui #minibox.sidemap .zn::after{content:' ▾';font-size:10px;opacity:.7}body.touchui #minibox.sidemap.big .zn::after{content:' ▴'}
body.touchui #minibox.sidemap.big .zn{margin-bottom:3px}
body.touchui #minibox.sidemap #mini{margin:0 auto;border-radius:4px}
body.touchui #minibox.sidemap.big #mini{width:min(340px,calc(100vw - 300px))!important;height:auto!important;aspect-ratio:2/1;opacity:1}
body.touchui #minibox.sidemap.big{background:rgba(14,18,26,.85);z-index:40}
body.touchui #minibox.sidemap .zn{text-align:center}
body.touchui #minibox.sidemap #miniSize{top:3px;right:4px;width:22px;height:22px;font-size:12px;line-height:20px}`;document.head.appendChild(st);}
/* ---- (v2.3.2, user request) sideways, the boxes on the left keep the same gap from the left edge as the buttons on the
   right keep from the right edge: the status box and the chat move; the online badge, the left buttons and the party
   box line up under the status box by themselves (js/controls.js, js/quickleft.js) ---- */
// where a button lies at rest: a held button is drawn smaller (:active scales it round its middle), and what is placed by it
// must not move with every press (v2.3.695)
function restRect(e){const r=e.getBoundingClientRect(),w=e.offsetWidth||r.width,h=e.offsetHeight||r.height,left=r.left+r.width/2-w/2,top=r.top+r.height/2-h/2;return {left,top,width:w,height:h,right:left+w,bottom:top+h};}
function edgeSync(){const hud=$('#hud'),log=$('#log'),atk=$('#atkBtn');if(!hud)return;
  const set=(e,v)=>{if(!e)return;if(v===null){if(e.style.getPropertyValue('left'))e.style.removeProperty('left');return;}if(e.style.getPropertyValue('left')!==v)e.style.setProperty('left',v,'important');};
  if(!mapSideways()||!atk||!atk.getClientRects().length){set(hud,null);set(log,null);return;}
  // (v2.3.692) Attack sits further in now (js/landplay.js: max(64, notch + 26) from the edge): the left column keeps the plain edge gap
  let g0=Math.round(innerWidth-restRect(atk).right);if(document.body.classList.contains('ldp'))g0=g0<=64?10:g0-26;const gap=Math.max(4,g0)+'px';set(hud,gap);set(log,gap);}
setInterval(edgeSync,500);addEventListener('resize',()=>setTimeout(edgeSync,120));

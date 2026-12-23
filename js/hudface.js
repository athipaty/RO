"use strict";
/* ================= desktop: your hero's face on the status card (v2.3.299, user request) =================
   A round portrait in a gold ring at the top left of the status box, next to the name and job. It is your own hero
   as the game draws it (hair, face, headgear, job look), cropped to head and shoulders. Phones never see it
   (body.touchui hides it), so the phone status box is unchanged.
   - drawn on a small canvas of its own about once a second, and right away when the job, look or gear changes;
     nothing is read back from the graphics card (see js/pixcheck.js for why that matters)
   - the ring turns red when health is low, and the face goes grey while you are down
   - a click on it opens the Status window */
const HFACE={cv:null,g:null,sig:'',t:0,size:46};
function hfaceOn(){return !document.body.classList.contains('touchui');}
function hfaceMake(){if(HFACE.cv)return HFACE.cv;const hud=document.getElementById('hud');if(!hud)return null;
  const c=document.createElement('canvas');c.id='hudFace';c.setAttribute('role','button');c.setAttribute('aria-label','Your character: open Status');
  c.dataset.tip='Status';c.addEventListener('click',()=>{try{if(typeof openPanel==='function')openPanel('status');}catch(e){}});
  const nm=document.getElementById('hName');hud.insertBefore(c,nm||hud.firstChild);HFACE.cv=c;return c;}
// what the portrait shows; when it changes the face is drawn again straight away
function hfaceSig(){if(typeof P==='undefined'||!P)return '';const eq=P.eq||{},ids=Object.keys(eq).sort().map(k=>k+':'+(eq[k]&&eq[k].id||'')).join(',');
  let lk='';try{lk=JSON.stringify(P.look||{});}catch(e){}
  return [P.cls,P.name,lk,ids,P.hat,P.fc,P.mo,P.outfit,P.wardrobe&&JSON.stringify(P.wardrobe)].join('|');}
function hfaceDraw(){const c=hfaceMake();if(!c||typeof P==='undefined'||!P||typeof drawPlayerBody!=='function')return;
  const dpr=Math.min(3,Math.max(1,window.devicePixelRatio||1)),px=Math.round(HFACE.size*dpr);
  if(c.width!==px||c.height!==px){c.width=c.height=px;}
  const g=HFACE.g||(HFACE.g=c.getContext('2d'));if(!g)return;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,px,px);
  // a soft blue backdrop with a warm light behind the head
  const bg=g.createRadialGradient(px*.5,px*.36,px*.05,px*.5,px*.5,px*.62);bg.addColorStop(0,'#4a5d8e');bg.addColorStop(.6,'#24335a');bg.addColorStop(1,'#111a33');
  g.fillStyle=bg;g.fillRect(0,0,px,px);
  g.save();g.beginPath();g.arc(px/2,px/2,px/2,0,7);g.clip();
  /* the hero, standing still and facing right, its head in the middle: feet at (0,0), the head about 30 world px up
     (hero2.js); (v2.3.672, owner request) about 37 world px across, a step back from 26: the whole head with air round
     it, and the shoulders */
  const k=px/37,hx=px*.48,hy=px*.47+k*31;
  const me={...P,x:0,y:0,face:1,back:false,moving:false,sitting:false,_rider:null,riding:null,casting:null,swingT:0,swingDur:0,lungeT:0,hurtT:0,bowT:0,held:null,dead:false,deadT:0,target:null};
  const main=ctx;ctx=g;
  try{g.translate(hx,hy);g.scale(k,k);drawPlayerBody(me,me.eq&&me.eq.weapon&&me.eq.weapon.id);}catch(e){}
  finally{ctx=main;}
  g.restore();
  // a gentle shade along the bottom, so the shoulders fade into the frame
  g.setTransform(1,0,0,1,0,0);const sh=g.createLinearGradient(0,px*.7,0,px);sh.addColorStop(0,'rgba(10,16,32,0)');sh.addColorStop(1,'rgba(10,16,32,.55)');
  g.fillStyle=sh;g.beginPath();g.arc(px/2,px/2,px/2,0,7);g.fill();
  HFACE.sig=hfaceSig();HFACE.t=typeof now==='number'?now:0;}
function hfaceTick(){if(!hfaceOn()){return;}const c=hfaceMake();if(!c||typeof P==='undefined'||!P)return;
  const hud=document.getElementById('hud');if(hud&&hud.classList.contains('mini'))return;
  const sig=hfaceSig(),t=typeof now==='number'?now:0;
  if(sig!==HFACE.sig||t-HFACE.t>1||t<HFACE.t)hfaceDraw();
  // low health: a red ring; down: grey
  const mx=typeof S!=='undefined'&&S?S.maxhp:0,low=mx>0&&P.hp>0&&P.hp/mx<.25;c.classList.toggle('low',!!low);c.classList.toggle('down',!!P.dead);}
setInterval(()=>{try{hfaceTick();}catch(e){}},250);
setTimeout(()=>{try{hfaceTick();}catch(e){}},0);
// the tooltip names the Status key (Settings > Keys)
function hfaceKey(){const c=hfaceMake();if(!c)return;let k='';try{if(typeof keyOf==='function'&&typeof keyName==='function')k=keyName(keyOf('status'));}catch(e){}
  c.dataset.tip='Status'+(k?' ('+k+')':'');}
setTimeout(hfaceKey,0);setTimeout(hfaceKey,1500);
if(typeof saveKeys==='function'){const _skF=saveKeys;saveKeys=function(){const r=_skF.apply(this,arguments);try{hfaceKey();}catch(e){}return r;};}
if(typeof TH!=='undefined')Object.assign(TH,{'Your character: open Status':'ตัวละครของคุณ: เปิดสถานะ'});
{const st=document.createElement('style');st.id='hfaceCss';st.textContent=`
#hudFace{display:none}
body:not(.touchui) #hudFace{display:block;position:absolute;top:9px;left:10px;width:46px;height:46px;border-radius:50%;cursor:pointer;pointer-events:auto;
  border:2px solid #c9a24a;box-shadow:0 0 0 1.5px #0a1020,0 0 10px rgba(255,200,90,.25),inset 0 0 0 1px rgba(255,240,190,.25);box-sizing:border-box;transition:border-color .2s,box-shadow .2s}
body:not(.touchui) #hudFace:hover{border-color:#ffe08a;box-shadow:0 0 0 1.5px #0a1020,0 0 14px rgba(255,210,110,.55)}
body:not(.touchui) #hudFace.low{border-color:#e0483a;box-shadow:0 0 0 1.5px #0a1020,0 0 12px rgba(255,70,50,.6);animation:hfaceLow 1s ease-in-out infinite}
body:not(.touchui) #hudFace.down{filter:grayscale(1) brightness(.7)}
@keyframes hfaceLow{50%{box-shadow:0 0 0 1.5px #0a1020,0 0 4px rgba(255,70,50,.25)}}
body:not(.touchui) #hud:not(.mini) .name,body:not(.touchui) #hud:not(.mini) .cls{margin-left:54px}
body:not(.touchui) #hud:not(.mini) .name{padding-top:5px}
body:not(.touchui) #hud:not(.mini) .cls{margin-bottom:12px}
body:not(.touchui) #hud.mini #hudFace{display:none}`;document.head.appendChild(st);}

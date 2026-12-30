"use strict";
/* ================= full screen on phones =================
   A Full screen button in the phone menu (☰) and in Settings. Android browsers go truly full screen (no URL bar)
   and, if you hold the phone sideways, lock to landscape. iPhone Safari cannot do this for web pages, so there
   the button explains how to add Sigilheart to the Home Screen, which opens without the browser bar. */
const isIOS=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const inStandalone=()=>!!(navigator.standalone||matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: standalone)').matches);
const isFull=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
// iPhone Safari cannot go full screen for web pages: show, step by step, how to add the game to the Home Screen
const SHARE_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5v10h14V11h-1"/></svg>';
const ADD_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
function fullHint(){const msg='On iPhone: tap Share (the square with an arrow), then "Add to Home Screen". Open Sigilheart from that icon and it fills the whole screen.';
  addLog(msg,'l-rare');let el=document.getElementById('iosFull');
  if(!el){el=document.createElement('div');el.id='iosFull';el.setAttribute('role','dialog');el.setAttribute('aria-label','Play full screen on iPhone');document.body.appendChild(el);
    el.addEventListener('click',ev=>{if(ev.target.closest('[data-x]')||ev.target===el)el.classList.remove('show');});}
  el.innerHTML=`<div class="ifb"><div class="ift">Play full screen on iPhone</div><div class="ifs">Safari cannot make web pages full screen, but the Home Screen version can, sideways too:</div>`+
    `<ol><li><span class="ifi">${SHARE_SVG}</span><span>Tap <b>Share</b> in Safari's bar (the square with an arrow)</span></li>`+
    `<li><span class="ifi">${ADD_SVG}</span><span>Scroll down and tap <b>Add to Home Screen</b>, then <b>Add</b></span></li>`+
    `<li><span class="ifi"><img src="img/icon-192.png" alt=""></span><span>Open <b>Sigilheart</b> from the new icon: no browser bar, the whole screen is the game</span></li></ol>`+
    `<div class="ifs">Your character and progress stay the same (log in with your account there too).</div><div class="tbtns"><button class="btn" data-x="1">Got it</button></div></div>`;
  el.classList.add('show');}
function toggleFull(){
  if(isFull()){const ex=document.exitFullscreen||document.webkitExitFullscreen;try{ex&&ex.call(document);}catch(e){}return;}
  if(inStandalone()){addLog('Sigilheart is already running full screen from your Home Screen.');return;}
  const el=document.documentElement,req=el.requestFullscreen||el.webkitRequestFullscreen;
  if(!req){fullHint();return;}
  try{const p=req.call(el,{navigationUI:'hide'});const after=()=>{try{if(innerWidth>innerHeight&&screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{});}catch(e){}};
    if(p&&p.then)p.then(after).catch(()=>fullHint());else after();}catch(e){fullHint();}}
function fullLabel(){const on=isFull();for(const b of document.querySelectorAll('#mFull'))b.querySelector('span').textContent=on?'Exit full':'Full';}
document.addEventListener('fullscreenchange',()=>{fullLabel();if(typeof resize==='function')setTimeout(resize,100);});
document.addEventListener('webkitfullscreenchange',()=>{fullLabel();if(typeof resize==='function')setTimeout(resize,100);});
(()=>{const b=document.getElementById('mFull');if(b)b.addEventListener('click',()=>{const d=document.getElementById('dock');if(d)d.classList.remove('open');sfx('click');toggleFull();});})();
// Settings: a Full screen row on touch devices
if(typeof PANELS!=='undefined'&&PANELS.settings){const _ps=PANELS.settings;PANELS.settings=()=>{let h=_ps();if(document.body.classList.contains('touchui')||'ontouchstart' in window){
  const row=`<div class="setlist"><div class="setrow"><div class="grow"><div class="nm">Full screen</div><div class="ds">${isIOS()&&!inStandalone()?'iPhone: Share → Add to Home Screen, then open it from the icon':'Hide the browser bar (landscape works too)'}</div></div><button class="btn small" data-act="setfull">${isFull()?'Exit full screen':'Go full screen'}</button></div></div>`;
  // (v1.71.1) before the Mouse heading when there is one; on a phone Settings has no mouse lists (v1.66.3), so at the end
  h=h.includes('<h3>Mouse</h3>')?h.replace('<h3>Mouse</h3>',row+'<h3>Mouse</h3>'):h+row;}return h;};
  PANEL_ACTS.setfull=()=>{toggleFull();setTimeout(()=>{if(panelKind==='settings')refreshPanel();},400);};}
// turning the phone sideways (and not full screen yet) offers a one-tap Full screen button for a few seconds
(()=>{const b=document.createElement('button');b.id='fullOffer';b.type='button';b.className='btn';b.textContent='⛶ Full screen';b.hidden=true;document.body.appendChild(b);
  let t=null;b.addEventListener('click',()=>{b.hidden=true;toggleFull();});
  const check=()=>{const land=innerWidth>innerHeight,touch=document.body.classList.contains('touchui')||'ontouchstart' in window;
    if(running&&land&&touch&&!isFull()&&!inStandalone()){b.hidden=false;clearTimeout(t);t=setTimeout(()=>{b.hidden=true;},6000);}else b.hidden=true;};
  addEventListener('orientationchange',()=>setTimeout(check,400));if(screen.orientation)screen.orientation.addEventListener('change',()=>setTimeout(check,400));})();

/* ---- turning the phone: make sure the game picture really matches the screen ----
   iPhones (Safari and Home Screen apps) often report the new size late after rotating, so the "resize" event can come
   while the old size is still in place; the picture then stays at the upright size, stretched and blurry sideways.
   After any rotation the size is checked again several times, and every half second as a safety net; whenever the
   canvas size and the drawing size differ, the picture is rebuilt at the right size. */
function fitCanvas(){try{if(typeof cv==='undefined'||!cv)return;const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
  const z=typeof viewZoom==='function'?viewZoom():1;if(Math.abs(w/z-VW)>.5||Math.abs(h/z-VH)>.5)beforeDraw(fitNow);}catch(e){}}
function fitNow(){try{const w=cv.clientWidth,h=cv.clientHeight,z=typeof viewZoom==='function'?viewZoom():1;if(!w||!h||(Math.abs(w/z-VW)<=.5&&Math.abs(h/z-VH)<=.5))return;resize();if(typeof bsApply==='function')bsApply();if(typeof LABELS!=='undefined')LABELS.clear();if(typeof placeControls==='function')placeControls();}catch(e){}}
const fitSoon=()=>{for(const ms of [50,200,500,900,1500])setTimeout(fitCanvas,ms);};
addEventListener('orientationchange',fitSoon);if(screen.orientation)screen.orientation.addEventListener('change',fitSoon);
if(window.visualViewport)visualViewport.addEventListener('resize',fitSoon);addEventListener('pageshow',fitSoon);
setInterval(fitCanvas,500);

/* ---- the black strip at the top of the installed app (v2.3.812, owner's picture) ----
   Opened from its icon the app hides the phone's bars, but Android keeps the strip round the camera empty: a page is only
   drawn behind the camera (viewport-fit=cover) once the page itself has gone full screen. So in the app, when part of the
   screen is not ours, the first tap asks for it. The buttons already keep clear of the camera (safe-area-inset-top).
   Leaving full screen with Back is respected for a minute; coming back from another app asks again at the next tap. */
const EDGE={app:inStandalone()&&!isFull()&&!isIOS()&&/Android/i.test(navigator.userAgent),wait:0,hid:-1e9,mine:false,refit:false};
// how much of the screen (CSS px) the page does not get, at the top and bottom or, sideways, at the ends
function edgeGap(){const a=screen.width,b=screen.height,long=Math.max(a,b),short=Math.min(a,b),up=innerHeight>=innerWidth;return Math.round(Math.max(0,long-(up?innerHeight:innerWidth),up?0:short-innerHeight));}
const edgeTyping=t=>/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||'')||!!(t&&t.closest&&t.closest('input,textarea,select,label'));
function edgeWant(t){const g=edgeGap();return EDGE.app&&!isFull()&&performance.now()>=EDGE.wait&&g>=16&&g<=130&&!edgeTyping(t);}
function edgeGo(t){if(!edgeWant(t))return false;const el=document.documentElement;if(!el.requestFullscreen)return false;EDGE.wait=performance.now()+60000;
  try{const p=el.requestFullscreen({navigationUI:'hide'});if(p&&p.then)p.then(()=>{EDGE.mine=true;fitSoon();setTimeout(edgeRefit,900);}).catch(()=>{});}catch(e){}return true;}
// still a strip: say "cover" once more, now that the page is full screen
function edgeRefit(){if(EDGE.refit||!isFull()||edgeGap()<16)return;const m=document.querySelector('meta[name="viewport"]');if(!m)return;EDGE.refit=true;const c=m.content;
  m.content=c.replace('viewport-fit=cover','viewport-fit=auto');setTimeout(()=>{m.content=c;fitSoon();},80);}
if(EDGE.app){addEventListener('pointerup',ev=>edgeGo(ev.target),{capture:true,passive:true});
  document.addEventListener('visibilitychange',()=>{EDGE.hid=performance.now();if(!document.hidden&&!isFull())EDGE.wait=0;});
  document.addEventListener('fullscreenchange',()=>{if(isFull()||!EDGE.mine)return;EDGE.mine=false;const t=performance.now();EDGE.wait=document.hidden||t-EDGE.hid<1500?0:t+60000;});}

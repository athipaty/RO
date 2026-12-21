"use strict";
/* ================= battery saver, part 2: the frame rate on phones (v2.3.124, user request) =================
   Many phones have 90 or 120 Hz screens and the game drew a new picture on every one of them. On phones it now draws
   at most 60 a second, and 30 a second while nothing is going on: a window or menu is open, or you stand still with
   no target, no fight, no effects and no one moving nearby, for 3 s without touching the screen. Any touch, key or
   movement brings 60 back on the very next frame. The game runs at the same speed either way (each frame moves the
   clock by the real time that passed), and boss fights always get 60.
   window.__pwrForce: 'phone' or 'off' (tests). PWR.runs counts the frames actually drawn. */
const PWR_AFK=20000;const PWR={idle:false,due:0,lastInput:performance.now(),lastMove:0,px:NaN,py:NaN,runs:0,onBatt:false};
// (v2.3.147) a laptop on battery (Chrome and Edge tell): idles at 30 like a phone; plugged in, it stays at 60
try{if(navigator.getBattery)navigator.getBattery().then(b=>{const f=()=>{PWR.onBatt=!b.charging;};f();b.addEventListener('chargingchange',f);}).catch(()=>{});}catch(e){}
// (v2.3.147) desktop too: at most 60 a second (a 144 Hz monitor made the game draw 144, and the live quality then lowered the
// resolution to chase them: blurry and still stuttering). Desktop idles at 30 only on a laptop running on battery.
// Settings > Steady 60 frames (SETS.fps60, desktop only) turns the desktop cap off. window.__pwrForce: 'phone', 'desk' or 'off' (tests).
const pwrPhone=()=>window.__pwrForce==='phone'||(window.__pwrForce!=='desk'&&!!window.PWR_PHONE);
const pwrOn=()=>{if(window.__pwrForce==='off')return false;const S=typeof SETS!=='undefined'?SETS:{};
  return pwrPhone()?S.battery!==false:S.fps60!==false;};
const pwrIdleOk=()=>pwrPhone()||PWR.onBatt;
// (v2.3.125) Settings > Battery saver: on by default on phones; off gives the screen's full frame rate and sharpness
function pwrApply(){window.PWR_DPR=window.PWR_PHONE&&SETS.battery!==false?1.5:2;PWR.due=0;PWR.idle=false;
  beforeDraw(typeof bsApply==='function'?bsApply:resize);}
function pwrIdle(ts){
  if(typeof running==='undefined'||!running)return ts-PWR.lastInput>3000;  // the title and hero screens
  if(typeof BS!=='undefined'&&BS.bossOn)return false;
  if(ts-PWR.lastInput<3000)return false;
  if(!P||P.dead)return true;
  // (v2.3.640) auto-hunt left running without a touch for 20 s: 30 a second too (the game plays the same; a touch brings 60 back)
  if(P.auto&&ts-PWR.lastInput>PWR_AFK)return true;
  if(Math.abs(P.x-PWR.px)+Math.abs(P.y-PWR.py)>.5||P.moving){PWR.px=P.x;PWR.py=P.y;PWR.lastMove=ts;}
  if(ts-PWR.lastMove<1000||P.target||P.casting||P.auto)return false;
  if(fx.length||texts.length||(typeof shots!=='undefined'&&shots.length))return false;
  if(typeof panelKind!=='undefined'&&panelKind)return true;                  // a window is open over the world
  for(const m of mobs)if(!m.dead&&m.state==='chase')return false;
  if(typeof NET!=='undefined'&&NET.others)for(const o of NET.others.values())if(o.z===zoneId&&(o.mvOn||o.sp>0)&&Math.hypot(o.x-P.x,o.y-P.y)<900)return false;
  return true;}
{const _frPWR=frame;frame=function(ts){
  if(pwrOn()){const iv=PWR.idle&&pwrIdleOk()?1000/30:1000/60;
    if(PWR.due&&ts<PWR.due-2){requestAnimationFrame(frame);return;}            // not yet: skip this screen refresh
    PWR.due=PWR.due&&ts-PWR.due<iv?PWR.due+iv:ts+iv;}
  else PWR.due=0;
  PWR.runs++;const r=_frPWR.apply(this,arguments);
  try{PWR.idle=pwrIdle(ts);}catch(e){PWR.idle=false;}return r;};}
for(const ev of ['pointerdown','pointermove','touchstart','keydown','wheel'])
  addEventListener(ev,()=>{PWR.lastInput=performance.now();if(PWR.idle){PWR.idle=false;PWR.due=0;}},{capture:true,passive:true});

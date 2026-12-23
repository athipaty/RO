"use strict";
/* ================= buttons work while the other thumb is on the joystick (v2.3.7, user request) =================
   A phone does not turn a second finger's tap into a click, so with the left thumb holding the joystick the right
   thumb's tap on ☰, Auto, Sit, Ride, a shortcut or any other button did nothing. A finger that goes down and comes back
   up on the same button while another finger is down now presses it (and only once, if the phone does send the click). */
// (v2.3.664, player report: "I tap an item and it closes again") two holes closed:
//  - a finger the phone never reported as lifted (another app, a call) stayed counted for good, so every later tap was
//    pressed twice. The first finger of a new touch (isPrimary) means no other finger is down: older ones are forgotten.
//  - the second press was only recognised on the same button, but a window that redraws puts a new button there. It is
//    now recognised by time and place too.
const TT={down:new Map(),press:null};
// (v2.3.186) the minimap's name pill too: it is a div, but tapping it opens and closes the minimap
const ttBtn=t=>t&&t.closest&&t.closest('button,.qk,.dk,[role="button"],#zName');
addEventListener('pointerdown',ev=>{if(ev.pointerType!=='touch')return;if(ev.isPrimary){TT.down.clear();TT.press=null;}
  TT.down.set(ev.pointerId,{el:ttBtn(ev.target),x:ev.clientX,y:ev.clientY,multi:TT.down.size>0});
  // a finger landing while this one is down makes this one part of a two-finger moment too
  if(TT.down.size>1)for(const v of TT.down.values())v.multi=true;},true);
addEventListener('pointerup',ev=>{const d=TT.down.get(ev.pointerId);TT.down.delete(ev.pointerId);if(!d||!d.multi||!d.el)return;
  if(Math.hypot(ev.clientX-d.x,ev.clientY-d.y)>24)return;const now=document.elementFromPoint(ev.clientX,ev.clientY);
  if(ttBtn(now)!==d.el||d.el.disabled)return;d.el._ttAt=performance.now();
  // the press happens on the next frame, after the joystick's own pointer handling
  // (v2.3.304) js/dragaim.js may have pressed it already (round buttons, shortcuts): pressing again turned Auto off and
  // then straight back into the Auto choices
  requestAnimationFrame(()=>{if(typeof DA!=='undefined'&&DA.swallow&&DA.swallow.el===d.el&&performance.now()-DA.swallow.t<600)return;
    TT.press={t:performance.now(),x:ev.clientX,y:ev.clientY};try{d.el.click();}catch(e){}});},true);
addEventListener('pointercancel',ev=>TT.down.delete(ev.pointerId),true);
// the phone's own click, if it does send one, is not counted twice
addEventListener('blur',()=>TT.down.clear());document.addEventListener('visibilitychange',()=>TT.down.clear());
addEventListener('click',ev=>{if(!ev.isTrusted)return;const b=ttBtn(ev.target),q=TT.press;
  if(q&&performance.now()-q.t<600&&Math.hypot(ev.clientX-q.x,ev.clientY-q.y)<30){TT.press=null;if(b)b._ttAt=0;ev.preventDefault();ev.stopImmediatePropagation();return;}
  if(b&&b._ttAt&&performance.now()-b._ttAt<600){b._ttAt=0;ev.preventDefault();ev.stopImmediatePropagation();}},true);

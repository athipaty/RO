"use strict";
/* ================= buttons work while the other thumb is on the joystick (v2.3.7, user request) =================
   A phone does not turn a second finger's tap into a click, so with the left thumb holding the joystick the right
   thumb's tap on ☰, Auto, Sit, Ride, a shortcut or any other button did nothing. A finger that goes down and comes back
   up on the same button while another finger is down now presses it (and only once, if the phone does send the click). */
const TT={down:new Map()};
// (v2.3.186) the minimap's name pill too: it is a div, but tapping it opens and closes the minimap
const ttBtn=t=>t&&t.closest&&t.closest('button,.qk,.dk,[role="button"],#zName');
addEventListener('pointerdown',ev=>{if(ev.pointerType!=='touch')return;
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
    try{d.el.click();}catch(e){}});},true);
addEventListener('pointercancel',ev=>TT.down.delete(ev.pointerId),true);
// the phone's own click, if it does send one, is not counted twice
addEventListener('click',ev=>{if(!ev.isTrusted)return;const b=ttBtn(ev.target);if(b&&b._ttAt&&performance.now()-b._ttAt<600){b._ttAt=0;ev.preventDefault();ev.stopImmediatePropagation();}},true);

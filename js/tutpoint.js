"use strict";
/* ================= a hand that shows where to tap (v2.3.287, user request) =================
   While the first-steps tips run (js/tutorial.js), a pulsing gold circle sits on the very thing the current step needs,
   and a hand points at it, so a brand-new player never has to guess:
     walk    a spot on the ground next to you (on phones the hand drags toward it)
     points  the Stats button, then a + button inside the Stats window
     talk    Elder Hollis, then his story quest, Next ▸ and Accept in the talk window
     meadow  the gate to Greenmoss Meadow (or first the person the story quest sends you to, as the tip says)
     kill    the nearest monster
     grow    the easiest monster, after a few seconds without a fight
     loot    the nearest thing on the ground
     stats   the Stats button once there are points to spend, then a + button
   With a window open that the step does not need, the hand points at its ✕. A target off screen is left
   to the arrow at the hero's feet (js/footarrow.js); one hidden under a button or box gets it on the nearest open ground. It never catches taps (pointer-events: none) and goes when the tips end. */
const TP={ring:null,hand:null,q:0,dom:null,k:''};
const tpVis=e=>!!(e&&!e.disabled&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');
const tpFirst=sel=>{for(const e of document.querySelectorAll(sel))if(tpVis(e))return e;return null;};
const tpPanel=()=>typeof panelKind!=='undefined'&&panelKind&&typeof panel!=='undefined'&&!panel.hidden;
// the window target for this step, or null
function tpDom(k){const pk=tpPanel()?panelKind:null;
  const statsBtn=()=>tpFirst('.qk[data-open="status"]')||tpFirst('#menu .dk[data-open="status"]')||tpFirst('[data-open="status"]');
  if(k==='points'||k==='stats'){if(!(P.statPts>0))return pk?tpFirst('#panel .x'):null;
    // (v2.3.659) points planned but not saved: the hand goes to Save, not to the close button (closing loses them)
    if(pk==='status')return tpFirst('#panel .pendsave')||tpFirst('#panel [data-act="stat"]');
    return pk?tpFirst('#panel .x'):statsBtn();}
  if((k==='talk'||k==='meadow')&&pk==='talk')return tpFirst('#panel [data-act="qaccept"]')||tpFirst('#panel [data-act="qfinish"]')||tpFirst('#panel [data-act="tnext"]')||tpFirst('#panel .tq.ready')||tpFirst('#panel .tq.tqmain')||tpFirst('#panel .tq.offer')||tpFirst('#panel .x');
  return pk?tpFirst('#panel .pendsave')||tpFirst('#panel .x'):null;}
// the world target for this step: {x,y,h} in world pixels (h: how far above the feet to aim)
function tpWorld(k){if(tpPanel())return null;
  if(k==='walk'&&TUT.x!=null)return {x:TUT.x+70,y:TUT.y+70,h:0,walk:true};
  // (v2.3.307) a new hero starts in the meadow: from there the hand points at the gate back to town
  if(k==='talk'&&Z&&Z.npcs){const n=Z.npcs.find(n=>n.name==='Elder Hollis');if(n)return {x:n.x,y:n.y,h:22};
    if(Z.portals&&typeof zoneStep==='function'){const st=zoneStep(zoneId,'town'),p=st&&Z.portals.find(p=>p.to===st);return p?{x:p.x,y:p.y,h:10}:null;}return null;}
  // the tip first sends you to finish the story quest in town (js/newbie.js): the hand goes where the gold arrow does
  if(k==='meadow'&&typeof GOAL!=='undefined'&&GOAL.t&&GOAL.t.npc&&(!GOAL.t.zone||GOAL.t.zone===zoneId)&&ZONES[zoneId]&&ZONES[zoneId].safe&&Z&&Z.npcs){const n=Z.npcs.find(n=>n.name===GOAL.t.npc);if(n)return {x:n.x,y:n.y,h:22};}
  if(k==='meadow'&&Z&&Z.portals&&typeof zoneStep==='function'){const st=zoneStep(zoneId,'meadow'),p=st&&Z.portals.find(p=>p.to===st);return p?{x:p.x,y:p.y,h:10}:null;}
  // fighting on (v2.3.752): the hand helps only after a few quiet seconds, or shows the gate when in town
  if(k==='grow'){if(P.target&&!P.target.dead){TP.idle=0;return null;}
    if(tutAway()){const st=zoneStep(zoneId,'meadow'),p=st&&Z.portals&&Z.portals.find(p=>p.to===st);return p?{x:p.x,y:p.y,h:10}:null;}
    const t=performance.now();if(!TP.idle)TP.idle=t;if(t-TP.idle<4000)return null;}
  if(k==='kill'||k==='grow'){const b=tutEasy();return b?{x:b.x,y:b.y,h:(b.d&&b.d.size||14)*.8}:null;}
  if(k==='loot'){let b=null,bd=1e9;for(const l of loot)if(!l.dropped){const d=Math.hypot(l.x-P.x,l.y-P.y);if(d<bd){bd=d;b=l;}}return b?{x:b.x,y:b.y,h:6}:null;}
  if(k==='stats'&&!(P.statPts>0))return null;
  return null;}
function tpEls(){if(TP.ring)return;
  const st=document.createElement('style');st.textContent=`
#tpRing,#tpHand{position:fixed;left:0;top:0;pointer-events:none;z-index:9000}
#tpRing{border-radius:50%;transition:border-radius .2s;border:3px solid #ffd76a;box-shadow:0 0 0 2px rgba(0,0,0,.35),0 0 14px 3px rgba(255,215,106,.7);box-sizing:border-box}
#tpRing.box{border-radius:12px}
#tpRing::after{content:'';position:absolute;inset:-3px;border-radius:inherit;border:3px solid #ffe9a0;animation:tpRipple 1.2s ease-out infinite}
@keyframes tpRipple{from{transform:scale(1);opacity:.9}to{transform:scale(1.35);opacity:0}}
#tpRing.box::after{animation-name:tpRippleB}@keyframes tpRippleB{from{inset:-3px;opacity:.9}to{inset:-14px;opacity:0}}
#tpHand{width:44px;height:44px;margin:-22px 0 0 -22px;font-size:36px;line-height:44px;text-align:center}
#tpHand span{display:block;animation:tpBob .8s ease-in-out infinite;filter:drop-shadow(0 2px 2px rgba(0,0,0,.6)) drop-shadow(0 0 6px rgba(255,215,106,.8))}
#tpHand.drag span{animation:tpDrag 1.4s ease-in-out infinite}
@keyframes tpBob{0%,100%{transform:translateY(6px)}50%{transform:translateY(-4px)}}
@keyframes tpDrag{0%{transform:translate(-46px,18px);opacity:0}15%{opacity:1}70%{transform:translate(0,-2px);opacity:1}100%{transform:translate(0,-2px);opacity:0}}`;
  document.head.appendChild(st);
  TP.ring=document.createElement('div');TP.ring.id='tpRing';TP.ring.hidden=true;
  TP.hand=document.createElement('div');TP.hand.id='tpHand';TP.hand.hidden=true;TP.hand.innerHTML='<span>👆</span>';
  document.body.append(TP.ring,TP.hand);}
function tpHide(){if(TP.ring&&!(TP.ring.hidden&&TP.hand.hidden)){TP.ring.hidden=true;TP.hand.hidden=true;}TP.k='';}
// place the circle (radius r, or none) on (x,y) and the hand next to it, its finger toward the point
function tpPlace(x,y,r,off,drag,bw,bh){tpEls();const W=innerWidth,H=innerHeight,m=34;let cx=x,cy=y,dx,dy;
  if(off){cx=Math.max(m,Math.min(W-m,x));cy=Math.max(m+40,Math.min(H-m-40,y));dx=W/2-cx;dy=H/2-cy;}
  else{dx=0;dy=y>H*.6?-1:1;if(x>W-70)dx=-.6;else if(x<70)dx=.6;}
  const n=Math.hypot(dx,dy)||1;dx/=n;dy/=n;
  const R=off?0:bh?bh/2:r,hx=cx+dx*(R+26),hy=cy+dy*(R+26),ang=Math.atan2(-dx,dy)*180/Math.PI;
  TP.ring.hidden=off;TP.ring.classList.toggle('box',!!bw);if(!off){const w=bw||r*2,h=bh||r*2;TP.ring.style.width=Math.round(w)+'px';TP.ring.style.height=Math.round(h)+'px';TP.ring.style.transform=`translate(${Math.round(x-w/2)}px,${Math.round(y-h/2)}px)`;}
  TP.hand.hidden=false;TP.hand.style.transform=`translate(${Math.round(hx)}px,${Math.round(hy)}px) rotate(${Math.round(ang)}deg)`;TP.hand.classList.toggle('drag',!!drag);}
function tpFrame(){requestAnimationFrame(tpFrame);TP.w=null;
  try{const on=P&&running&&!P.dead&&typeof P.tut==='number'&&TUT_STEPS[P.tut]&&!(typeof SETS!=='undefined'&&SETS&&SETS.tutHand===false);
    if(!on){tpHide();return;}
    const k=TUT_STEPS[P.tut].k,t=performance.now();
    if(t-TP.q>250||TP.k!==k){TP.q=t;TP.k=k;TP.dom=tpDom(k);}
    const zc=document.getElementById('zoneCard');if(zc&&zc.classList.contains('show')&&zc.classList.contains('zcnew')){tpHide();TP.k=k;return;}
    if(TP.dom&&tpVis(TP.dom)){const r=TP.dom.getBoundingClientRect();const round=r.width<70&&r.height<70&&Math.abs(r.width-r.height)<14;tpPlace(r.left+r.width/2,r.top+r.height/2,Math.max(r.width,r.height)/2+8,false,false,round?0:r.width+14,round?0:r.height+12);return;}
    const w=TP.w=tpWorld(k);if(!w||typeof proj!=='function'){tpHide();TP.k=k;return;}
    const cr=cv.getBoundingClientRect(),z=VW?cv.clientWidth/VW:1,q=proj(w.x,w.y),sx=cr.left+(q.x-camX)*z,sy=cr.top+(q.y-w.h-camY)*z;
    let off=sx<cr.left+10||sx>cr.right-10||sy<cr.top+10||sy>cr.bottom-10;
    if(off&&!w.walk&&typeof FA!=='undefined'){tpHide();TP.k=k;return;} // (v2.3.816) the arrow at the feet leads there, round the houses (js/footarrow.js)
    // on screen but under a button or box (phones: the status box, the round buttons): the hand stands on the nearest
    // open ground on the way there and points on toward it
    let px=off?Math.max(34,Math.min(innerWidth-34,sx)):sx,py=off?Math.max(74,Math.min(innerHeight-74,sy)):sy;
    const free=(x,y)=>{const e=document.elementFromPoint(x,y);return !e||e===cv;},cx=innerWidth/2,cy=innerHeight/2;
    if(!free(px,py)){off=true;for(let i=1;i<=20;i++){const f=i/20,x=px+(cx-px)*f,y=py+(cy-py)*f;if(free(x,y)){px=x;py=y;break;}}}
    tpPlace(off?px:sx,off?py:sy,w.walk?26:30,off,!off&&w.walk&&tutTouch());}catch(e){tpHide();}}
requestAnimationFrame(tpFrame);

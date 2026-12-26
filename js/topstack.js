"use strict";
/* ================= the cards at the top centre never cover each other (v2.3.672, owner report) =================
   A gift button (daily, launch or welcome-back), the guild war chip, the region's name card and the achievement card
   all open at the top centre, and the last two landed on the gift button and on each other. Each card that would
   overlap one above it now slides to just under it; when the one above goes away the next card opens in its own place. */
const TSTACK=['giftPill','launchPill','backPill','myShopPill','gwBar'],TSTACK_CARDS=['zoneCard','achToast'];
function topStack(){const up=[],see=(e,card)=>e&&!e.hidden&&(!card||e.classList.contains('show'))&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
  if(!TSTACK_CARDS.some(id=>see(document.getElementById(id),1)))return;
  const box=e=>{const r=e.getBoundingClientRect();return {l:r.left,r:r.right,t:e.offsetTop,b:e.offsetTop+e.offsetHeight};}; // offsetTop leaves out the slide-in animation
  for(const id of document.body.classList.contains('touchui')?TSTACK:[...TSTACK,'target']){const e=document.getElementById(id);if(see(e)&&getComputedStyle(e).opacity!=='0')up.push(box(e));}
  for(const id of TSTACK_CARDS){const e=document.getElementById(id);if(!see(e,1)){if(e&&e._ts){e._ts=0;const end=()=>{if(!e.classList.contains('show')&&!e._ts)e.style.removeProperty('top');};setTimeout(end,600);}continue;}
    const b=box(e),h=b.b-b.t;let t=b.t;for(const u of up)if(b.l<u.r&&b.r>u.l&&t<u.b+6&&t+h>u.t)t=u.b+6;
    if(t!==b.t){e._ts=1;e.style.setProperty('top',Math.round(t)+'px','important');}up.push({...b,t,b:t+h});}}
setInterval(()=>{try{topStack();}catch(e){}},100);

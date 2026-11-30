"use strict";
/* ================= a tidier upright phone (v1.96.0) =================
   Holding the phone upright (with the buttons by the thumb on, body.thumbq):
     1. the chat box is a slim strip: just 💬 and the two newest lines, one line each. Tap it (or 💬) for the full chat
        sheet, which has the tabs. That frees the lower-left corner.
     2. the round buttons on the left (Ride, Stats, Skills, Equip, Items) sit in two columns instead of one tall column
     3. the new-region card and achievement toasts show in the open sky in the upper middle, below the quest card,
        and the region card goes after 3 s (calm.js)
     4. Menu, Auto and Sit leave the middle of the right edge (where they covered people and their names) for a row
        at the top right, under the map and the online badge; the buff icons go under that row
     5. empty "+" slots in the ring around Attack are fainter, so the filled ones stand out (still tappable; same size and place)
   Sideways and on a computer nothing changes. */
const UPR={on:false};
function uprPlace(){
  const on=document.body.classList.contains('thumbq'),bf=document.getElementById('buffs');
  const btns=['menuBtn','autoBtn','sitBtn'].map(id=>document.getElementById(id)).filter(Boolean);
  const props=['position','top','right','left','bottom','margin','transform'];
  if(!on){uprLift();if(UPR.on){UPR.on=false;for(const e of btns){for(const k of props)e.style.removeProperty(k);e.classList.remove('uprTop');}if(bf)bf.style.translate='';}return;}
  UPR.on=true;
  const vis=e=>e&&!e.hidden&&getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().height>0;
  const mb=document.getElementById('minibox'),ob=document.getElementById('onlineBadge');
  let top=10;for(const e of [mb,ob])if(vis(e))top=Math.max(top,e.getBoundingClientRect().bottom);top=Math.round(top+8);
  let x=vis(mb)?Math.round(innerWidth-mb.getBoundingClientRect().right):10,h=0;
  const shown=btns.filter(e=>!e.hidden&&getComputedStyle(e).display!=='none'),H=Math.max(...shown.map(e=>e.offsetHeight||46),0);
  // Menu at the right edge, then Auto, then Sit to its left
  for(const e of shown){const w=e.offsetWidth||46,t=top+Math.round((H-(e.offsetHeight||w))/2);
    const set=(k,v)=>{if(e.style.getPropertyValue(k)!==v||e.style.getPropertyPriority(k)!=='important')e.style.setProperty(k,v,'important');};
    set('position','fixed');set('top',t+'px');set('right',x+'px');set('left','auto');set('bottom','auto');set('margin','0');set('transform','none');
    e.classList.add('uprTop');x+=w+8;h=Math.max(h,e.offsetHeight||w);}
  if(bf){const v=h?`0 ${h+6}px`:'';if(bf.style.translate!==v)bf.style.translate=v;}
  uprLift();}
/* (v1.97.0) the bottom row (the chat strip, Attack and its ring) keeps the same gap from the bottom edge as the status
   box keeps from the top (on phones with a notch the top gap grows, the bottom one did not), at least 14 px so the strip
   and Attack line up. The left buttons sit on the strip (--qb) and the catch rings follow the buttons, so they come too. */
const UPR_BOT={log:null,actions:null};
function uprLift(){const hud=document.getElementById('hud'),on0=document.body.classList.contains('thumbq'),chat=document.body.classList.contains('chatopen');
  for(const id in UPR_BOT){const e=document.getElementById(id);if(!e)continue;
    const on=on0&&!(id==='log'&&chat);if(!on){if(UPR_BOT[id]!==null){e.style.removeProperty('bottom');UPR_BOT[id]=null;}continue;}
    const gap=Math.max(14,Math.round(hud?hud.getBoundingClientRect().top:10))+(id==='log'?22:0),v=gap+'px'; /* (v1.99.4) the chat strip sits a little higher, off the phone's bottom edge */
    if(e.style.getPropertyValue('bottom')!==v||e.style.getPropertyPriority('bottom')!=='important'){e.style.setProperty('bottom',v,'important');UPR_BOT[id]=v;}}}

setInterval(()=>{try{uprPlace();}catch(e){}},300);addEventListener('resize',()=>setTimeout(()=>{try{uprPlace();}catch(e){}},90));

{const st=document.createElement('style');st.textContent=`
/* 1. the chat strip */
body.thumbq:not(.chatopen) #log{box-sizing:content-box!important;height:32px!important;max-height:32px!important;min-height:0!important;width:min(146px,calc(100vw - 244px))!important;overflow:hidden!important;
  justify-content:flex-end;padding:0 8px 0 48px!important;border-top:6px solid transparent!important;border-bottom:6px solid transparent!important;font-size:12px!important;line-height:16px!important;cursor:pointer}
body.thumbq:not(.chatopen) #log>div:not(#logTabs){flex:none;margin:0!important;padding-top:0!important;padding-bottom:0!important;line-height:16px!important;min-height:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
body.thumbq:not(.chatopen) #log #logTabs{position:absolute!important;left:6px;top:50%!important;bottom:auto!important;transform:translateY(-50%);padding:0!important;margin:0!important;background:none!important}
body.thumbq:not(.chatopen) #log #logTabs>:not(#logSay){display:none!important}
body.thumbq:not(.chatopen) #logSay{width:36px;height:36px;padding:0;font-size:17px;border-radius:50%}
body.thumbq:not(.chatopen) #logJump{display:none!important}
/* 2. two columns of round buttons on the left */
body.touchui.thumbq #quick{display:grid!important;grid-template-columns:repeat(2,max-content);gap:7px!important}
body.touchui.thumbq #quick>#rideBtn{grid-column:1/-1}
/* 3. popups in the open sky, below the quest card */
body.touchui.thumbq #zoneCard{top:calc(env(safe-area-inset-top) + 27vh)}
body.touchui.thumbq #achToast{top:calc(env(safe-area-inset-top) + 27vh)!important}
/* 4. Menu, Auto and Sit at the top right */
body.thumbq #actions>.act.uprTop:active{transform:scale(.94)!important}
/* 5. empty slots in the ring: fainter. (v1.97.1) Not smaller any more: a CSS scale also shrank each slot's offset from
   Attack, so an empty page pulled the ring inward and the page button jumped. Every page now has the same ring. */
body.thumbq #hotbar .slot.empty{opacity:.5!important}
body.thumbq #hotbar .slot.empty:active{opacity:.85!important}`;document.head.appendChild(st);}

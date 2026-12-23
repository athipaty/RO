"use strict";
/* ================= phones held sideways: easy to play (v2.3.690, owner request) =================
   Everything a thumb needs in a fight sits in one tidy place, like the computer screen (js/deskplay.js):
   1. All eight slots together round Attack, in the order of the bar; a strip right above Attack changes the page: drag it
      left or right (v2.3.693).
   2. HP and SP at the bottom middle, once: not in the status card and not along the top edge as well.
   3. Menu and Bag with their names, and names under Sit, Auto and Ride. The four unnamed round buttons on the left go
      (all four are in Menu).
   4. The chat is a small strip that leaves the left thumb free; a line from a player opens it for some seconds, ▲ keeps it open.
   5. The quest shows once (the line at the top). The full screen question waits until the menu or a window is closed.
   Only looks and places change. Upright phones and computers are untouched (body class "ldp"). Loaded last. */
const LDP={on:false,sig:'',talk:0};
const ldpT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en,ldpE=id=>document.getElementById(id);
const ldpSide=()=>document.body.classList.contains('touchui')&&innerWidth>innerHeight&&innerHeight<=520;
const ldpUp=()=>ldpSide()&&running&&!!P;
function ldpMake(){if(ldpE('ldpVit'))return;const mk=(t,id,h)=>{const e=document.createElement(t);e.id=id;e.innerHTML=h||'';e.setAttribute('data-noi18n','');document.body.appendChild(e);return e;};
  mk('div','ldpVit','<div class="h"><i></i><b></b></div><div class="s"><i></i><b></b></div>').setAttribute('aria-hidden','true');
  const bag=mk('button','ldpBag','🎒');bag.type='button';bag.setAttribute('aria-label',ldpT('Bag','กระเป๋า'));bag.addEventListener('click',ev=>{ev.stopPropagation();if(!P||!running)return;sfx('click');togglePanel('items');});
  mk('div','ldpNames').setAttribute('aria-hidden','true');}
const ldpPut=(e,x,y,s)=>{e.style.setProperty('--lx',Math.round(x-s/2)+'px');e.style.setProperty('--ly',Math.round(y-s/2)+'px');e.style.setProperty('--ls',s+'px');};
// where each slot goes (owner request): all eight stay together round Attack in the order of the bar. (v2.3.694) Slots 1-4 on
// the inner ring from 25 degrees under the left of Attack, one step of 35 degrees; 5-8 on the outer ring in the gaps; the page
// strip right above Attack, right of slot 4 and under slot 8; the pencil at the bottom right of Attack
function ldpSpots(){const a=ldpE('atkBtn').getBoundingClientRect(),cx=a.left+a.width/2,cy=a.top+a.height/2,s=innerWidth<760||innerHeight<370?49:54,gp=innerWidth<760||innerHeight<370?6:7,st=35,r1=(s+gp)/2/Math.sin(st*Math.PI/360),c=st*Math.PI/360,r2=r1*Math.cos(c)+Math.sqrt(Math.max(0,(s+gp)*(s+gp)-Math.pow(r1*Math.sin(c),2)));
  const at=(r,d)=>[cx-r*Math.cos(d*Math.PI/180),cy-r*Math.sin(d*Math.PI/180)],py=cy-a.height/2-38;
  return {s,cx,cy,arc:[0,1,2,3,.5,1.5,2.5,3.5].map((k,i)=>at(i<4?r1:r2,k*st-25)),page:[cx+62,py],edit:at(a.width/2+30,225),row:cx-a.width/2-24,bottom:innerHeight-Math.max(10,innerHeight-a.bottom-50)};}
function ldpPlace(){const g=ldpSpots();ldpE('hotbar').querySelectorAll('.slot[data-i]').forEach((e,i)=>{const p=g.arc[i];if(p)ldpPut(e,p[0],p[1],g.s);});
  const pg=ldpE('hotPage'),ed=ldpE('hbEdit');if(pg){pg.style.setProperty('--lx',Math.round(g.page[0]-42)+'px');pg.style.setProperty('--ly',Math.round(g.page[1]-15)+'px');}if(ed)ldpPut(ed,g.edit[0],g.edit[1],44);
  const em=ldpE('emoR'),lg=ldpE('logTabs');if(em&&lg&&!document.body.classList.contains('ldpchat')){const q=lg.getBoundingClientRect();if(q.width){const s=document.body.style;s.setProperty('--ldpEx',Math.round(q.right+8)+'px');s.setProperty('--ldpEy',Math.round(q.top+q.height/2-17)+'px');}}
  // HP and SP: the middle of the screen, moved left when the skills reach it
  const v=ldpE('ldpVit'),w=Math.min(230,Math.max(150,innerWidth*.25));v.style.width=w+'px';v.style.left=Math.min(innerWidth/2,g.row-w/2)-w/2+'px';v.style.bottom=innerHeight-g.bottom+'px';}
// the page strip: drag it left for the next page, right for the one before; a tap still goes on by one
{const b=ldpE('hotPage');let d=null,ate=0;const end=ev=>{if(!d||ev.pointerId!==d.id)return;const dx=ev.clientX-d.x;d=null;b.style.removeProperty('--dx');b.classList.remove('drag','nx','pv');
    if(ev.type==='pointerup'&&Math.abs(dx)>=18){ate=performance.now()+400;ldpPage(dx<0?1:-1);}};
  b.addEventListener('pointerdown',ev=>{if(!LDP.on)return;d={id:ev.pointerId,x:ev.clientX};b.classList.add('drag');try{b.setPointerCapture(ev.pointerId);}catch(e){}});
  b.addEventListener('pointermove',ev=>{if(!d||ev.pointerId!==d.id)return;const dx=ev.clientX-d.x;b.style.setProperty('--dx',Math.max(-16,Math.min(16,dx))+'px');b.classList.toggle('nx',dx<=-18);b.classList.toggle('pv',dx>=18);});
  b.addEventListener('pointerup',end);b.addEventListener('pointercancel',end);
  b.addEventListener('click',ev=>{if(performance.now()<ate){ate=0;ev.stopImmediatePropagation();ev.preventDefault();}},true);}
function ldpPage(n){hpSet(HP.page+n);const h=ldpE('hotbar');h.style.setProperty('--sl',n*22+'px');h.classList.remove('ldpslide');void h.offsetWidth;h.classList.add('ldpslide');clearTimeout(LDP.sl);LDP.sl=setTimeout(()=>h.classList.remove('ldpslide'),220);} // (taken off again, or every redraw of the bar would slide)
function ldpNames(){const box=ldpE('ldpNames'),b=ldpE('menuBtn'),bag=ldpE('ldpBag'),r=b&&b.getBoundingClientRect();if(r&&r.width){bag.style.left=r.left-8-42+'px';bag.style.top=r.top+'px';}
  const L=[['menuBtn',ldpT('Menu','เมนู')],['ldpBag',ldpT('Bag','กระเป๋า')],['sitBtn',P.sitting?ldpT('Stand','ลุก'):ldpT('Sit','นั่ง')],['autoBtn',ldpT('Auto','ออโต้')],['rideBtn',ldpT('Ride','ขี่')]];
  const h=L.map(([id,n])=>{const e=ldpE(id);if(!e||e.hidden||!e.getClientRects().length)return '';const c=e.getBoundingClientRect();return c.width&&c.top<innerHeight*.3?`<span style="left:${Math.round(c.left+c.width/2)}px;top:${Math.round(c.bottom+2)}px">${n}</span>`:'';}).join('');if(box._h!==h){box._h=h;box.innerHTML=h;}}
function ldpVit(){const v=ldpE('ldpVit');if(!v||!LDP.on||!P||!S)return;const one=(e,n,mx)=>{const t=`${fmt(Math.max(0,Math.round(n)))} / ${fmt(Math.round(mx))}`,w=clamp(n/Math.max(1,mx),0,1).toFixed(3);if(e._t!==t){e._t=t;e.lastChild.textContent=t;}if(e._w!==w){e._w=w;e.firstChild.style.transform=`scaleX(${w})`;}return +w;};
  const h=one(v.firstChild,P.hp,S.maxhp);one(v.lastChild,P.sp,S.maxsp);v.classList.toggle('low',h<.3&&!P.dead);}
function ldpTick(){const on=ldpUp(),B=document.body;if(on!==LDP.on){LDP.on=on;LDP.sig='';B.classList.toggle('ldp',on);if(!on){B.classList.remove('ldpchat','ldptalk','ldpbusy');for(const f of ['rideRightSync','phoneLayout'])try{window[f]&&window[f]();}catch(e){}return;}}
  if(!on)return;const t=performance.now();
  const talk=!!LDP.talk&&t-LDP.talk<9000;B.classList.toggle('ldpchat',LOGUI.big||talk);B.classList.toggle('ldptalk',talk&&!LOGUI.big);B.classList.toggle('ldpbusy',!panel.hidden||ldpE('dock').classList.contains('open'));
  ldpPlace();ldpNames();ldpVit();
  {const y=innerHeight-Math.round(ldpE('ldpVit').getBoundingClientRect().top)+8+'px';if(LDP.y!==y){LDP.y=y;B.style.setProperty('--ldpY',y);}}
  // the open chat is as wide as the room left of the bars and the item row
  if(B.classList.contains('ldpchat')){const lg=ldpE('log'),w=Math.round(Math.max(150,Math.min(300,ldpE('ldpVit').getBoundingClientRect().left-8-lg.getBoundingClientRect().left)-22))+'px';
    if(lg.style.getPropertyValue('--lw')!==w){lg.style.setProperty('--lw',w);}if(talk&&LDP.end!==LDP.talk){LDP.end=LDP.talk;lg.scrollTop=lg.scrollHeight;}}}
ldpMake();setInterval(()=>{try{ldpTick();}catch(e){}},250);addEventListener('resize',()=>setTimeout(()=>{try{ldpTick();}catch(e){}},80));
{const _rbLP=rebuildHotbar;rebuildHotbar=function(){const r=_rbLP.apply(this,arguments);try{if(LDP.on)ldpPlace();}catch(e){}return r;};}
new MutationObserver(m=>{for(const r of m)for(const n of r.addedNodes)if(n.nodeType===1&&/\bl-(chat|party|whisper|guild|room)\b/.test(n.className)&&!/\bme\b/.test(n.className)){LDP.talk=performance.now();return;}}).observe(ldpE('log'),{childList:true});
{const st=document.createElement('style');st.id='landPlayCss';const L='html body.touchui.ldp';st.textContent=`
#ldpVit,#ldpBag,#ldpNames{display:none}
${L} #atkBtn{position:fixed!important;margin:0!important;left:auto!important;top:auto!important;width:98px!important;height:98px!important;right:max(64px,calc(env(safe-area-inset-right) + 26px))!important;bottom:max(62px,calc(env(safe-area-inset-bottom) + 46px))!important}${L} #atkBtn .aic{width:44px;height:44px}
@media (max-width:759px),(max-height:369px){${L} #atkBtn{width:92px!important;height:92px!important}}
@media (max-height:369px){${L} #atkBtn{bottom:max(48px,calc(env(safe-area-inset-bottom) + 34px))!important}}
${L} #hotbar{position:fixed!important;inset:0 auto auto 0!important;width:0!important;height:0!important;transform:none!important}
${L} #hotbar .slot[data-i],${L} #hbEdit{position:fixed!important;left:var(--lx)!important;top:var(--ly)!important;right:auto!important;bottom:auto!important;width:var(--ls)!important;height:var(--ls)!important;min-width:0!important;transform:none!important;margin:0!important}
${L} #hotPage{position:fixed!important;left:var(--lx,-199px)!important;top:var(--ly,-99px)!important;right:auto!important;bottom:auto!important;width:84px!important;height:30px!important;border-radius:15px!important;display:flex!important;flex-direction:row!important;align-items:center;justify-content:space-between;gap:0;padding:0 9px!important;margin:0!important;transform:none!important;touch-action:none;overflow:visible;
  border:1.5px solid #c1923f!important;background:linear-gradient(180deg,#3a2c18,#1a130c 55%,#0e0a07)!important;box-shadow:inset 0 1px 0 rgba(255,234,176,.35),inset 0 -5px 8px rgba(0,0,0,.45),0 3px 9px rgba(0,0,0,.5)!important}
${L} #hbEdit{font-size:20px!important;opacity:1!important}
${L} #hotPage[hidden],${L}.flCalm #hotPage{display:none!important}${L} #hotPage::after{content:'';position:absolute;inset:-7px -12px;border-radius:22px}
${L} #hotPage::before,${L} #hotPage i.pr{content:'';flex:none;width:10px;height:14px;font-size:0;background:linear-gradient(180deg,#ffeeb4,#e0a63f);opacity:.8;transition:opacity .12s,scale .12s}
${L} #hotPage::before{order:0;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 16'%3E%3Cpath d='M9 2.5 3.5 8 9 13.5' fill='none' stroke='%23000' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 16'%3E%3Cpath d='M9 2.5 3.5 8 9 13.5' fill='none' stroke='%23000' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat}${L} #hotPage i.pr{order:3;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 16'%3E%3Cpath d='M3 2.5 8.5 8 3 13.5' fill='none' stroke='%23000' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 16'%3E%3Cpath d='M3 2.5 8.5 8 3 13.5' fill='none' stroke='%23000' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat}
${L} #hotPage.pv::before,${L} #hotPage.nx i.pr{opacity:1;scale:1.35}${L} #hotPage.pv i.pr,${L} #hotPage.nx::before{opacity:.3}
${L} #hotPage .dots{display:none!important}
${L} #hotPage b{order:1;position:static!important;flex:none;width:34px;height:34px;box-sizing:border-box;display:grid;place-items:center;border-radius:50%;border:2px solid #fff0bd;background:radial-gradient(circle at 36% 28%,#ffe9a6,#f3bb4b 48%,#b9741d);box-shadow:0 0 0 1.5px #6b430f,0 2px 6px rgba(0,0,0,.55),inset 0 -3px 5px rgba(110,60,5,.45);color:#3b2104!important;text-shadow:0 1px 0 rgba(255,244,200,.7);font-size:18px!important;line-height:1!important;transform:translateX(var(--dx,0))}
${L} #hotPage.drag b{box-shadow:0 0 0 1.5px #6b430f,0 0 12px rgba(255,207,90,.85)}
${L} #hotbar.ldpslide .slot{animation:ldpSl .2s ease-out}@keyframes ldpSl{from{translate:var(--sl,0) 0;opacity:.2}}
${L} #ldpVit{display:flex;flex-direction:column;gap:3px;position:fixed;z-index:3;pointer-events:none}
${L} #ldpVit>div{position:relative;height:17px;border-radius:9px;overflow:hidden;background:rgba(6,8,14,.74);box-shadow:0 0 0 1px rgba(255,255,255,.18),0 2px 8px rgba(0,0,0,.4)}${L} #ldpVit .s{height:13px}
${L} #ldpVit i{position:absolute;inset:0;transform-origin:left;transition:transform .15s linear;background:linear-gradient(180deg,#ff9a8c,#ee5146 42%,#c22d2c)}${L} #ldpVit .s i{background:linear-gradient(180deg,#9fd2ff,#4a94ee 42%,#2a66c4)}
${L} #ldpVit b{position:absolute;inset:0;text-align:center;font:700 12px/17px Inter,var(--ui,system-ui,sans-serif);color:#fff;text-shadow:0 1px 2px #000,0 0 3px #000}${L} #ldpVit .s b{font-size:10.5px;line-height:13px}
${L} #ldpVit.low .h{animation:dpLow .8s ease-in-out infinite}
${L} #hud :is(.hpb,.spb,#qtrack,#quest){display:none!important}${L} #hud{min-height:0!important}
${L} #quickL{display:none!important}
${L} #ldpBag{display:grid;place-items:center;position:fixed;z-index:31;width:42px;height:42px;padding:0;border-radius:50%;font-size:21px;line-height:1;background:radial-gradient(circle at 35% 28%,#2c3546,#0e121a 70%);border:2px solid #9c7a3e;box-shadow:0 0 0 1px #000,0 4px 10px rgba(0,0,0,.5)}
${L} #ldpBag:active{transform:scale(.94);filter:brightness(1.25)}
${L} #ldpNames{display:block}${L} #ldpNames span{position:fixed;z-index:31;transform:translateX(-50%);pointer-events:none;white-space:nowrap;font:700 10.5px/1.2 Inter,var(--ui,system-ui,sans-serif);color:#fff;text-shadow:0 1px 2px #000,0 0 3px #000,0 0 3px #000}
${L}:not(.ldpchat):not(.chatopen) #log{width:auto!important;min-width:0!important;height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;opacity:1!important}
${L}:not(.ldpchat):not(.chatopen) #log>:not(#logTabs){display:none!important}
${L}:not(.ldpchat):not(.chatopen) #logTabs{position:static!important;margin:0!important;padding:5px!important;gap:5px;width:auto!important;border-radius:12px!important;background:rgba(10,13,20,.62)!important}
${L}:not(.ldpchat):not(.chatopen) #logTabs>:not(#logSay):not(#logToggle){display:none!important}
${L}.ldpchat:not(.chatopen) #log{width:var(--lw)!important}${L}.ldpchat #logTabs{overflow-x:auto;scrollbar-width:none}
/* opened by a player's line: only what players wrote, so the line is not pushed away by game news */
${L}.ldptalk:not(.chatopen) #log>:not(#logTabs):not(.l-chat):not(.l-party):not(.l-whisper):not(.l-guild):not(.l-room){display:none!important}
${L} #logSay{overflow:visible!important}${L} #logSay .pcn{left:auto!important;right:-5px!important;top:-9px!important;bottom:auto!important;min-width:15px!important;width:auto!important;height:15px!important;padding:0 3px!important;box-sizing:border-box;font-size:9.5px!important;line-height:15px!important;transform:none!important}
${L} #myShopPill{top:auto!important;bottom:var(--ldpY,90px)!important}${L}.chatopen :is(#ldpVit,#myShopPill){visibility:hidden!important}
${L} #bossBar{max-width:calc(100vw - 420px)}
${L} #emoteBar{gap:3px!important;padding:5px!important}${L} #emoteBar button{width:36px!important;height:36px!important}${L} #emoteBar img{width:27px!important;height:27px!important}${L} #emoteBar .more{padding:0!important;font-size:0!important}${L} #emoteBar .more::before{content:'⋯';font-size:20px;color:#e8dcc0}
${L} #emoR{left:var(--ldpEx,-99px)!important;top:var(--ldpEy,-99px)!important;right:auto!important;bottom:auto!important;width:34px!important;height:34px!important;font-size:19px!important}${L}.ldpchat #emoR,${L}.chatopen #emoR{display:none!important}
${L} #topBars,${L} #hudToggle{display:none!important}
${L}.ldpbusy #fullAsk,${L}.ldpbusy :is(#ldpBag,#ldpNames,#ldpVit){visibility:hidden!important}`;document.head.appendChild(st);}

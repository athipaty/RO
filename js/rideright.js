"use strict";
/* ================= Ride on the right (v2.3.0, user request) =================
   The left thumb is on the joystick, so Ride belongs under the right thumb: upright it sits just above the hotbar
   page button, sideways just left of Sit in the top-right row. Neither of those buttons moves. On a computer it goes
   back with the other action buttons. It is moved, not copied, so it keeps working exactly as before.
   Sideways the Menu (☰) button joins them, just left of Ride (user request); upright it stays where it was. */
(()=>{const box=document.createElement('div');box.id='rideR';box.hidden=true;document.body.appendChild(box);let last='';
  const vis=e=>e&&!e.hidden&&getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().width>0;
  function sync(){try{const r=document.getElementById('rideBtn');if(!r)return;
    if(!document.body.classList.contains('touchui')){
      if(r.parentElement===box){const a=document.getElementById('actions');if(a)a.insertBefore(r,document.getElementById('chatBtn'));r.classList.remove('inq');}
      box.hidden=true;return;}
    if(r.parentElement!==box){box.appendChild(r);r.classList.remove('inq');}
    const side=innerWidth>innerHeight,size=side?38:40,gap=8;let x,y;
    const sit=document.getElementById('sitBtn'),pg=document.getElementById('hotPage');
    if(side&&vis(sit)){const c=sit.getBoundingClientRect();x=c.left-gap-size;y=c.top+(c.height-size)/2;}
    // (v2.3.693) sideways with Sit and Auto still hidden (a brand new hero): Menu keeps to the top row, under the map name
    else if(side){const mb=document.getElementById('minibox');x=innerWidth-size-12;y=(vis(mb)&&!mb.classList.contains('big')?mb.getBoundingClientRect().bottom:36)+8;}
    else if(vis(pg)){const c=pg.getBoundingClientRect();x=c.left+(c.width-size)/2;y=c.top-gap-size;}
    else{x=innerWidth-size-12;y=innerHeight*.5;}
    const k=[Math.round(x),Math.round(y),size].join();if(k!==last){last=k;box.style.left=Math.round(x)+'px';box.style.top=Math.round(y)+'px';box.style.setProperty('--rs',size+'px');}
    box.hidden=!!r.hidden;placeMenu(side,x,y,size);}catch(e){}}
  // sideways: Menu in the same row, left of Ride
  const mbox=document.createElement('div');mbox.id='menuR';mbox.hidden=true;document.body.appendChild(mbox);let mHome=null;
  function placeMenu(side,x,y,size){const m=document.getElementById('menuBtn');if(!m)return;
    if(!side||!document.body.classList.contains('touchui')){if(m.parentElement===mbox&&mHome){mHome[0].insertBefore(m,mHome[1]&&mHome[1].parentElement===mHome[0]?mHome[1]:null);}mbox.hidden=true;return;}
    if(m.parentElement!==mbox){mHome=[m.parentElement,m.nextSibling];mbox.appendChild(m);}
    const r=document.getElementById('rideBtn'),gap=8,ms=42,rx=r&&!r.hidden?x:x+size+gap;mbox.style.left=Math.round(rx-gap-ms)+'px';mbox.style.top=Math.round(y+(size-ms)/2)+'px';mbox.hidden=false;}
  setInterval(sync,300);addEventListener('resize',()=>setTimeout(sync,60));addEventListener('orientationchange',()=>setTimeout(sync,200));setTimeout(sync,0);
  window.rideRightSync=sync;})();
{const st=document.createElement('style');st.textContent=`
#menuR{position:fixed;z-index:31;width:42px;height:42px}#menuR[hidden]{display:none}
#menuR>#menuBtn{position:static!important;transform:none!important;left:auto!important;top:auto!important;right:auto!important;bottom:auto!important;margin:0!important}
#rideR{position:fixed;z-index:31;width:var(--rs,40px);height:var(--rs,40px)}#rideR[hidden]{display:none}
#rideR>#rideBtn{position:static!important;transform:none!important;left:auto!important;top:auto!important;right:auto!important;bottom:auto!important;margin:0!important;width:var(--rs,40px)!important;height:var(--rs,40px)!important;
  border-radius:50%;padding:0;display:grid;place-items:center;color:#f4e7c4;background:radial-gradient(circle at 35% 28%,#2c3546,#0e121a 70%);border:2px solid #9c7a3e;box-shadow:0 0 0 1px #000,0 4px 10px rgba(0,0,0,.5)}
#rideR>#rideBtn[hidden]{display:none!important}#rideR>#rideBtn.none{opacity:.5}#rideR>#rideBtn:active{transform:scale(.94)!important}
#rideR>#rideBtn.on{border-color:#ffcf5a;box-shadow:0 0 0 1px #000,0 0 12px rgba(255,207,90,.6)}`;document.head.appendChild(st);}
// (v2.3.2, user request) the menu card is see-through, so the game shows behind it, and it sits over every button.
// (v2.3.5, user request) a bit darker so the names read well; sideways it is only as big as its buttons, top right under
// the round buttons, instead of the whole width
{const st=document.createElement('style');st.textContent=`
body.touchui #dock.open{z-index:50;background:rgba(10,13,20,.66);box-shadow:0 8px 24px rgba(0,0,0,.4);backdrop-filter:none}
body.touchui #dock.open .dk{background:rgba(16,21,32,.72);border-color:rgba(255,255,255,.16);text-shadow:0 1px 2px #000}
body.touchui #dock.open .dk span{color:#d8dce6}
@media (orientation:landscape) and (max-height:520px){
  body.touchui #dock{left:auto!important;right:max(10px,env(safe-area-inset-right))!important;top:var(--dockTop,92px)!important;bottom:auto!important;width:auto!important;max-width:calc(100vw - 20px);padding:8px!important}
  body.touchui #dock #menu{grid-template-columns:repeat(6,62px)!important;gap:6px!important;width:auto!important}
  body.touchui #dock .dk{height:50px!important;gap:2px!important}body.touchui #dock .dk i{font-size:16px}body.touchui #dock .dk span{font-size:10px}}`;document.head.appendChild(st);
  // sideways: just under the row of round buttons
  // (v2.3.374) the menu button now sits lower on the right, so on a short screen the card no longer fit under it and its
  // last row (Exit) was cut off: it starts higher when it would not fit below the button
  const dockAt=()=>{const m=document.getElementById('menuBtn');if(!m||!m.getClientRects().length)return;const d=document.getElementById('dock'),need=d&&d.classList.contains('open')?d.scrollHeight:0;const v=Math.round(Math.max(8,Math.min(m.getBoundingClientRect().bottom+8,innerHeight-need-8)))+'px';
    if(document.body.style.getPropertyValue('--dockTop')!==v)document.body.style.setProperty('--dockTop',v);};setInterval(dockAt,400);
  {const mb=document.getElementById('menuBtn');if(mb)mb.addEventListener('click',()=>requestAnimationFrame(dockAt));}}
// (v2.3.6, user request) with the menu card open, the first tap outside it only closes it: the hero does not walk, no
// button under the finger fires, and the joystick does not start
{let eat=0;const dk=()=>document.getElementById('dock');
  const out=t=>{const d=dk();return d&&d.classList.contains('open')&&!(t.closest&&(t.closest('#dock')||t.closest('#menuBtn')));};
  const first=ev=>{if(!out(ev.target))return;const d=dk();d.classList.remove('open');const m=document.getElementById('menuBtn');if(m)m.setAttribute('aria-expanded','false');
    eat=performance.now()+500;ev.preventDefault();ev.stopImmediatePropagation();};
  const swallow=ev=>{if(performance.now()<eat){ev.preventDefault();ev.stopImmediatePropagation();}};
  addEventListener('pointerdown',first,{capture:true,passive:false});
  for(const k of ['touchstart','mousedown','pointerup','touchend','mouseup','click'])addEventListener(k,swallow,{capture:true,passive:false});}
// (v2.3.6, user request) while the menu is open its ☰ button shows ✕, so it is clear how to close it
{const st=document.createElement('style');st.textContent=`
#menuBtn .mx{display:none}
body.touchui #menuBtn.mopen>:not(.mx){display:none!important}
body.touchui #menuBtn.mopen .mx{display:block;font:700 19px/1 Inter,var(--ui);color:#ffe2a8;pointer-events:none}
body.touchui #menuBtn.mopen{border-color:#f0b54a!important}`;document.head.appendChild(st);
  const sync=()=>{const d=document.getElementById('dock'),m=document.getElementById('menuBtn');if(!d||!m)return;
    if(!m.querySelector('.mx')){const x=document.createElement('b');x.className='mx';x.textContent='✕';m.appendChild(x);}
    m.classList.toggle('mopen',d.classList.contains('open'));};
  const d=document.getElementById('dock');if(d)new MutationObserver(sync).observe(d,{attributes:true,attributeFilter:['class']});sync();}
// (v2.3.18, user request) the title / login screen shows none of the in-game buttons or cards
{const st=document.createElement('style');st.textContent=`body.ontitle :is(#rideR,#menuR,#menuBtn,#tutCard,#netBar,#dock){display:none!important}`;document.head.appendChild(st);
  const t=()=>{const on=typeof running==='undefined'||!running;if(document.body.classList.contains('ontitle')!==on)document.body.classList.toggle('ontitle',on);};
  t();setInterval(t,200);}

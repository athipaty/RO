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
    else if(vis(pg)){const c=pg.getBoundingClientRect();x=c.left+(c.width-size)/2;y=c.top-gap-size;}
    else{x=innerWidth-size-12;y=innerHeight*.5;}
    const k=[Math.round(x),Math.round(y),size].join();if(k!==last){last=k;box.style.left=Math.round(x)+'px';box.style.top=Math.round(y)+'px';box.style.setProperty('--rs',size+'px');}
    box.hidden=false;placeMenu(side,x,y,size);}catch(e){}}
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
// (v2.3.2, user request) the menu card is see-through, so the game shows behind it, and it sits over every button
{const st=document.createElement('style');st.textContent=`
body.touchui #dock.open{z-index:50;background:rgba(14,18,26,.38);box-shadow:0 8px 24px rgba(0,0,0,.35);backdrop-filter:none}
body.touchui #dock.open .dk{background:rgba(20,26,38,.45);border-color:rgba(255,255,255,.14);text-shadow:0 1px 2px #000}`;document.head.appendChild(st);}

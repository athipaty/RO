"use strict";
/* ================= a close button on the open chat (v2.3.132, user request) =================
   The open chat could only be closed by tapping the game or pressing Esc. Now a round ✕ closes it:
   on a phone it sits at the top right of the chat sheet, on a desktop right after Send. */
const CHATX=(()=>{const b=document.createElement('button');b.type='button';b.id='chatX';b.className='btn';b.textContent='✕';
  const th=typeof LANG!=='undefined'&&LANG==='th';b.title=th?'ปิดแชท':'Close the chat';b.setAttribute('aria-label',b.title);
  b.addEventListener('pointerdown',e=>e.preventDefault()); // keep the field from losing focus before the click lands
  b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const i=document.getElementById('chatIn');if(i)i.value='';
    if(typeof closeChat==='function')closeChat();if(typeof sfx==='function')try{sfx('click');}catch(err){}});
  return b;})();
function chatXPlace(){const b=CHATX,cb=document.getElementById('chatbar'),open=cb&&!cb.hidden;
  const phone=document.body.classList.contains('touchui');
  if(!open){b.hidden=true;return;}b.hidden=false;
  if(phone){if(b.parentElement!==document.body)document.body.appendChild(b);b.classList.add('pc');
    const lg=document.getElementById('log'),r=lg&&lg.getBoundingClientRect();
    if(r&&r.height){b.style.top=Math.max(4,Math.round(r.top+6))+'px';b.style.right=Math.max(4,Math.round(innerWidth-r.right+6))+'px';}}
  else{b.classList.remove('pc');b.style.top=b.style.right='';if(b.parentElement!==cb)cb.appendChild(b);}}
{const _ocX=openChat;openChat=function(){const r=_ocX.apply(this,arguments);try{chatXPlace();requestAnimationFrame(chatXPlace);}catch(e){}return r;};}
{const _ccX=closeChat;closeChat=function(){const r=_ccX.apply(this,arguments);try{chatXPlace();}catch(e){}return r;};}
// the sheet moves with the keyboard and can close in other ways: keep the button with it
setInterval(()=>{try{const cb=document.getElementById('chatbar');if(cb&&(!cb.hidden||!CHATX.hidden))chatXPlace();}catch(e){}},250);
addEventListener('resize',()=>{try{chatXPlace();}catch(e){}});
CHATX.hidden=true;
(()=>{const st=document.createElement('style');st.textContent=`
#chatX{flex:0 0 auto;width:38px;min-width:38px;padding:0;font-size:16px;line-height:1;margin-left:6px;}
#chatX.pc{position:fixed;z-index:60;width:40px;height:40px;min-width:40px;margin:0;border-radius:50%;font-size:18px;
  display:flex;align-items:center;justify-content:center;background:rgba(20,24,40,.92);box-shadow:0 2px 8px rgba(0,0,0,.45);}
#chatX[hidden]{display:none!important;}`;document.head.appendChild(st);})();

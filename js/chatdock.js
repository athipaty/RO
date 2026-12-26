"use strict";
/* ================= computers: type inside the chat box (v2.3.687, user request) =================
   Enter opened a field in the middle of the screen, away from the chat box and its tabs. Now it opens as the last line
   of the chat box, right under the tabs: press Enter and type, and pick who hears it with the tabs above the field (a
   click keeps you typing) or with the Tab key (Shift+Tab goes back). A folded or hidden chat shows while you type.
   Phones keep their own sheet (js/phonechat.js). Loaded last. */
const CDK={on:false,fold:false};
const cdDesk=()=>!document.body.classList.contains('touchui');
function cdPlace(){const lg=document.getElementById('log'),cb=document.getElementById('chatbar'),B=document.body;if(!CDK.on||!lg||!cb)return;
  if(!cdDesk()||cb.hidden){cdShut();return;}
  const z=+getComputedStyle(lg).zoom||1,h=cb.offsetHeight,m=(h/z).toFixed(1)+'px';if(CDK.m!==m){CDK.m=m;B.style.setProperty('--cdH',m);}
  const r=lg.getBoundingClientRect(),end=lg.scrollHeight-lg.scrollTop-lg.clientHeight<40;if(!r.width)return;
  const sig=[r.left,r.width,r.bottom].map(Math.round).join();if(sig!==CDK.sig){CDK.sig=sig;cb.style.left=r.left+'px';cb.style.width=r.width+'px';cb.style.top=r.bottom+'px';}
  if(end)lg.scrollTop=lg.scrollHeight;}
function cdShut(){if(!CDK.on)return;CDK.on=false;const lg=document.getElementById('log'),cb=document.getElementById('chatbar');document.body.classList.remove('chatdock');
  cb.style.left=cb.style.width=cb.style.top='';if(CDK.fold)lg.classList.add('dpfold');CDK.fold=false;CDK.sig='';}
{const _ocCD=openChat;openChat=function(){const r=_ocCD.apply(this,arguments);try{const lg=document.getElementById('log'),cb=document.getElementById('chatbar');
  if(cdDesk()&&!cb.hidden){if(!CDK.on){CDK.on=true;CDK.fold=lg.classList.contains('dpfold');lg.classList.remove('dpfold','idle');document.body.classList.add('chatdock');lg.scrollTop=lg.scrollHeight;}cdPlace();}}catch(e){}return r;};}
{const _ccCD=closeChat;closeChat=function(){const r=_ccCD.apply(this,arguments);try{if(document.getElementById('chatbar').hidden)cdShut();}catch(e){}return r;};}
setInterval(()=>{try{cdPlace();}catch(e){}},200);addEventListener('resize',()=>{try{cdPlace();}catch(e){}});
// the tabs choose who hears it, without leaving the field
document.getElementById('logTabs').addEventListener('mousedown',ev=>{if(CDK.on&&ev.target.closest('button'))ev.preventDefault();});
document.getElementById('chatIn').addEventListener('keydown',ev=>{if(ev.key!=='Tab'||!CDK.on||ev.ctrlKey||ev.altKey||ev.metaKey)return;ev.preventDefault();
  const t=[...document.querySelectorAll('#logTabs [data-tab]')].filter(b=>!b.hidden),i=t.findIndex(b=>b.dataset.tab===(SOC.tab||'all'));
  if(t.length)t[(i+(ev.shiftKey?-1:1)+t.length)%t.length].click();});
{const st=document.createElement('style');st.id='chatDockCss';const D='body.chatdock:not(.touchui)';st.textContent=`
body.chatdock.chatdock.chatdock:not(.touchui) #log{display:flex!important;opacity:1!important;margin-bottom:var(--cdH,46px)!important;border-bottom-left-radius:0!important;border-bottom-right-radius:0!important;border-bottom:0!important;background:rgba(10,13,20,.86)!important}
${D} #log #logTabs{background:none!important}
${D} #chatbar{transform:none;bottom:auto;box-sizing:border-box;padding:6px 8px 8px;gap:5px;background:rgba(10,13,20,.86);border:1px solid rgba(255,255,255,.07);border-top:0;border-radius:0 0 12px 12px;box-shadow:none}
${D} #chatbar input{font-size:14px;padding:6px 9px;border-color:rgba(232,194,90,.55)}
${D} #chatbar .btn{padding:0 10px;min-height:0;font-size:13px}${D} #chatbar #chatX{width:34px;min-width:34px;margin:0;padding:0}`;document.head.appendChild(st);}

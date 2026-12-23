"use strict";
/* ================= phones held sideways: the opened chat never covers the buttons above it (v2.3.689, player report) =================
   The bigger chat had one fixed height, so on a low screen it grew over the round buttons (and the online badge) on the
   left. It now grows only up to them. Where that leaves too little to read, those buttons step aside while the chat is
   big, and it grows up to the status card. Loaded last. */
const LCH={sig:'',min:140};
function lchFit(){const lg=document.getElementById('log'),B=document.body;if(!lg)return;
  const on=B.classList.contains('touchui')&&innerWidth>innerHeight&&LOGUI.big&&!B.classList.contains('chatopen')&&lg.getClientRects().length>0;
  if(!on){if(LCH.sig){LCH.sig='';lg.style.removeProperty('--lchH');B.classList.remove('lchbig','lchfull');}return;}
  const r=lg.getBoundingClientRect(),low=q=>{let b=0;for(const e of document.querySelectorAll(q)){if(e.hidden||!e.getClientRects().length)continue;const s=e.getBoundingClientRect();if(s.width&&s.left<r.right&&s.right>r.left&&s.top<r.bottom-60)b=Math.max(b,s.bottom);}return b;};
  const card=low('#hud,#partyBox'),btn=Math.max(card,low('#onlineBadge,#quickL>button,#quickL .qk')),a=r.bottom-btn-6,full=a<LCH.min,h=Math.round(Math.max(96,Math.min(260,full?r.bottom-card-6:a)));
  const c=getComputedStyle(lg),z=+c.zoom||1,ex=c.boxSizing==='border-box'?0:['paddingTop','paddingBottom','borderTopWidth','borderBottomWidth'].reduce((n,k)=>n+(parseFloat(c[k])||0),0);
  const sig=h+'|'+full+'|'+ex;if(sig===LCH.sig)return;LCH.sig=sig;const end=lg.scrollHeight-lg.scrollTop-lg.clientHeight<40;
  lg.style.setProperty('--lchH',(h/z-ex).toFixed(1)+'px');B.classList.add('lchbig');B.classList.toggle('lchfull',full);if(end)lg.scrollTop=lg.scrollHeight;}
setInterval(()=>{try{lchFit();}catch(e){}},300);addEventListener('resize',()=>{try{lchFit();}catch(e){}});
document.getElementById('logTabs').addEventListener('click',()=>setTimeout(()=>{try{lchFit();}catch(e){}},0));
{const st=document.createElement('style');st.id='landChatCss';st.textContent=`
body.touchui.lchbig #log.big{max-height:var(--lchH,200px)!important}
@media (orientation:landscape) and (max-height:520px){body.touchui #hud #weight{white-space:nowrap}body.touchui #weight .wgold{margin-left:6px}}
body.touchui.lchfull :is(#quickL,#onlineBadge){visibility:hidden!important;pointer-events:none!important}`;document.head.appendChild(st);}

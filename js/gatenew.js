"use strict";
/* ================= the first page for someone new (v2.3.746, owner request) =================
   The new-player report: about 3 in 10 new players never got past the first page. It asked for an ID and a password,
   its bright button was Log in, and playing without an account was the grey one at the bottom.
   A device that has never played (no login, no remembered ID, no hero saved here) now sees a few heroes and one big
   "Play now"; it does what "Play as a guest" does. "I have an account" opens the sign-in window as it was, and
   everyone who has played here before gets that window straight away. */
const GNEW={on:false};
const gnewIsNew=()=>{try{return !ACC.token&&!localStorage.getItem(GATE.USER)&&!guestSlots().length;}catch(e){return false;}};
function gnewSet(on){GNEW.on=!!on;const t=document.getElementById('title');if(t)t.classList.toggle('gtNew',GNEW.on);
  const h=document.getElementById('gtHead');if(h)h.textContent=GNEW.on?gtT('Your adventure starts here','เริ่มการผจญภัย'):gtT('Sign in','เข้าสู่ระบบ');
  if(GNEW.on)gnewHeroes();}
// a small line-up of heroes from different jobs, drawn once
const GNEW_CAST=[['runesmith',5,'#d9a441'],['voidcaller',3,'#8e6bd0'],['warbringer',1,'#c8553d'],['templar',2,'#f0dfa8'],['soulreaper',9,'#5d7fd6']];
function gnewHeroes(){const c=document.getElementById('gnCast');if(!c||c.dataset.done||typeof drawStance!=='function')return;
  const K=3,W=300,H=98,hd=window.JOBHEAD_ON;c.width=W*K;c.height=H*K;const g=c.getContext('2d'),main=ctx;g.scale(K*1.25,K*1.25);ctx=g;window.JOBHEAD_ON=true; // (v2.3.747, owner request) each wears its job's headpiece here; the world keeps them off
  try{[0,4,1,3,2].forEach(i=>{const [cls,style,hair]=GNEW_CAST[i];if(!CLASSES[cls])return;
    g.save();try{drawStance(cls,{...lookFor(cls),style:style%STYLE_NAMES.length,hair},120+(i-2)*43,i===2?70:68,i>2?-1:1);}finally{g.restore();}});c.dataset.done='1';}
  catch(e){c.hidden=true;}finally{ctx=main;window.JOBHEAD_ON=hd;}}
(()=>{const body=document.getElementById('gtBody'),form=document.getElementById('acIn');if(!body||!form)return;
  const d=document.createElement('div');d.id='gnBox';
  d.innerHTML=`<canvas id="gnCast" aria-hidden="true"></canvas>
    <button type="button" class="btn primary" id="gnPlay">${gtT('Play now','เล่นเลย')}</button>
    <p class="gtHint">${gtT('Free, no sign-up. You can make an account later.','เล่นฟรี ไม่ต้องสมัคร สร้างบัญชีทีหลังได้')}</p>
    <button type="button" class="btn ghost" id="gnHave">${gtT('I have an account','มีบัญชีแล้ว')}</button>`;
  body.prepend(d);
  d.querySelector('#gnPlay').addEventListener('click',()=>{gnewSet(false);document.getElementById('gtGuest').click();});
  d.querySelector('#gnHave').addEventListener('click',()=>{if(typeof sfx==='function')sfx('click');gnewSet(false);
    if(matchMedia('(hover:hover) and (pointer:fine)').matches)document.getElementById('acUser').focus();});
  const st=document.createElement('style');st.textContent=`
#gnBox{display:none}
#title.gtNew #gnBox{display:flex;flex-direction:column;gap:10px}
#title.gtNew #gate #acIn,#title.gtNew #gate .gtGuest,#title.gtNew #gate .gsOr,#title.gnApp #gate #acGoogle{display:none!important}
@media (min-width:561px) and (max-height:780px) and (min-height:521px){#title.gtOn.gtNew .t-brand h1.t-logoH img.t-logo{width:min(330px,60vw)}#title.gtNew #gate{padding-bottom:4px}}
#gnCast{display:block;width:100%;max-width:320px;margin:-12px auto -4px;aspect-ratio:300/98}
#title #gate #gnPlay{min-height:60px;font-size:23px;font-weight:800;border-radius:14px}
#title #gate #gnHave{min-height:44px;font-size:15.5px;border-radius:10px;margin-top:2px}
@media (orientation:landscape) and (max-height:520px){#title #gate #gnPlay{min-height:50px}#gnCast{max-width:225px}#title.gtNew #gnBox{gap:7px}#title.gtNew #gate #gnBox .gtHint{display:block}}`;
  document.head.appendChild(st);
  if(typeof INAPP!=='undefined'&&INAPP.app)document.getElementById('title').classList.add('gnApp');
  // a login, or a hero moved in: the usual window from then on
  const _gsGN=gateSet;gateSet=function(on){if(GNEW.on&&!on)gnewSet(false);return _gsGN.apply(this,arguments);};
  if(GATE.on&&gnewIsNew())gnewSet(true);})();

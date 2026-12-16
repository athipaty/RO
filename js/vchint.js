"use strict";
/* ================= "you can talk in your party" hint (v2.3.469, user request) =================
   Party voice chat (js/voice.js) lives behind the small 🎙 button in the party box, and many players never notice it.
   The first time a hero is in a party with someone else, a small bubble points at the voice button: "Tap this button to talk
   with your party by voice!", and the button glows. It goes away on its own after 9 seconds, on any tap, or when voice chat is joined,
   and never comes back for that hero (P.vcHint). */
const VCH={el:null,until:0};
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('vcHint');
const vchTh=()=>typeof LANG!=='undefined'&&LANG==='th';
function vchHide(done){if(VCH.el)VCH.el.hidden=true;const b=document.getElementById('pVoice');if(b)b.classList.remove('vchglow');VCH.until=0;
  if(done&&P&&!P.vcHint){P.vcHint=1;try{save();}catch(e){}}}
function vchPlace(){const b=document.getElementById('pVoice'),e=VCH.el;if(!b||!e||e.hidden)return;const r=b.getBoundingClientRect();
  if(!r.width){vchHide(false);return;}
  const w=e.offsetWidth,x=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2));e.style.left=x+'px';e.style.top=(r.bottom+10)+'px';
  e.style.setProperty('--ax',(r.left+r.width/2-x)+'px');}
function vchCheck(){if(!P||P.vcHint||typeof SOC==='undefined'||!SOC.party||!SOC.party.members||SOC.party.members.length<2)return;
  if(typeof VC!=='undefined'&&VC.on){vchHide(true);return;}
  const b=document.getElementById('pVoice');if(!b||!b.getClientRects().length)return;
  if(document.body.classList.contains('npcopen'))return;
  if(!VCH.el){const d=document.createElement('div');d.id='vcHint';d.setAttribute('role','status');document.body.appendChild(d);}
  VCH.el=document.getElementById('vcHint');
  if(!VCH.until){VCH.until=Date.now()+9000;
    VCH.el.textContent=vchTh()?'🎤 แตะปุ่มนี้ เปิดไมค์คุยกับเพื่อนในปาร์ตี้ได้!':'🎤 Tap this button to talk with your party by voice!';
    VCH.el.hidden=false;b.classList.add('vchglow');}
  vchPlace();if(Date.now()>VCH.until)vchHide(true);}
{const _rpVH=renderParty;renderParty=function(){const r=_rpVH.apply(this,arguments);try{vchCheck();}catch(e){}return r;};}
setInterval(()=>{try{if(VCH.until)vchCheck();}catch(e){}},500);
addEventListener('pointerdown',ev=>{if(VCH.until&&Date.now()>VCH.until-8200)vchHide(true);},true);
addEventListener('resize',()=>{try{vchPlace();}catch(e){}});
{const st=document.createElement('style');st.textContent=`
#vcHint{position:fixed;z-index:30;max-width:260px;padding:8px 14px;border-radius:14px;background:linear-gradient(180deg,#2b2240,#1a1428);border:1px solid #ffcf5a;
  color:#fff4d6;font:700 13px/1.5 var(--ui,sans-serif);box-shadow:0 6px 18px rgba(0,0,0,.5),0 0 16px rgba(255,200,90,.35);pointer-events:none;animation:vchBob 1.6s ease-in-out infinite}
#vcHint::before{content:'';position:absolute;top:-7px;left:calc(var(--ax,50%) - 7px);border:7px solid transparent;border-top:0;border-bottom-color:#ffcf5a}
#vcHint[hidden]{display:none}
@keyframes vchBob{0%,100%{transform:translateY(0)}50%{transform:translateY(3px)}}
#pVoice.vchglow{animation:vchGlow 1s ease-in-out infinite;border-color:#ffcf5a}
@keyframes vchGlow{0%,100%{box-shadow:0 0 0 0 rgba(255,207,90,.8)}50%{box-shadow:0 0 0 6px rgba(255,207,90,0)}}`;document.head.appendChild(st);}

"use strict";
/* ================= the Waystation, tidier on a phone (v2.3.465, user request: "make it fit and easier") =================
   Travel, Rest and Stable are real tabs now: one shows at a time instead of three sections in a long page.
   The "Travel · 30 of 34 places" heading gives way to a small count beside your gold, the map box is shorter (it
   still drags), the key under it uses short words on one or two lines, the tip is one line and the place's card has
   a slimmer picture, so a tapped place shows its card without scrolling far. Loaded after js/regions4fx.js. */
// (v2.3.705) the card shows the place as it looks in the game
{const _tb=tcBanner;tcBanner=function(id){return WA_IDS.includes(id)?'img/w/'+id+'.webp':_tb.apply(this,arguments);};}
// the sheet of pictures is fetched quietly once you have played a little, so the first look at the map is instant
setTimeout(()=>{try{if(/^http/.test(location.protocol)&&!(navigator.connection&&navigator.connection.saveData))fetch('img/world.webp').then(r=>r.blob()).catch(()=>{});}catch(e){}},25000);
let WSTAB='travel';
{const _w=warpCardsHtml;warpCardsHtml=function(){let h=_w.apply(this,arguments).replace('แตะช่องบนแผนที่เพื่อดูรายละเอียด โทบินส่งคุณไปที่ไหนก็ได้ที่เคยเดินไปแล้ว ยิ่งไกลยิ่งแพง','แตะช่องเพื่อดูรายละเอียด ไปได้ทุกที่ที่เคยเดินไป ยิ่งไกลยิ่งแพง');
  try{panel.dataset.wstab=WSTAB;}catch(e){}
  return h.replace(/<button class="btn small( on)?" data-act="wsjump" data-arg="(\w+)">/g,(m,on,k)=>`<button class="btn small${k===WSTAB?' on':''}" data-act="wsjump" data-arg="${k}" aria-pressed="${k===WSTAB}">`);};}
PANEL_ACTS.wsjump=k=>{WSTAB=['travel','rest','stable'].includes(k)?k:'travel';try{panel.dataset.wstab=WSTAB;}catch(e){}
  for(const b of panel.querySelectorAll('[data-act="wsjump"]')){const on=b.dataset.arg===WSTAB;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);}
  try{panel.scrollTop=0;}catch(e){}sfx('click');};
// a fresh visit to Tobin opens on Travel
{const _op=openPanel;openPanel=function(k){if(k==='warp'&&(typeof panelKind==='undefined'||panelKind!=='warp'))WSTAB='travel';return _op.apply(this,arguments);};}
if(typeof TH!=='undefined')Object.assign(TH,{'⭐ best for you':'⭐ เหมาะสุด','📌 pinned quest':'📌 ปักหมุด','👑 world boss':'👑 บอส','grey: walk there first':'สีเทา = ยังไม่เคยไป',
  'numbers: lowest monster level':'เลข = เลเวลมอนสเตอร์','▼ dungeon below':'▼ ดันเจี้ยน','Tap a square on the map. Tobin sends you to any place you have already walked to; farther places cost more.':'แตะช่องเพื่อดูรายละเอียด ไปได้ทุกที่ที่เคยเดินไป ยิ่งไกลยิ่งแพง'});
{const st=document.createElement('style'),K='#panel[data-kind="warp"]';st.textContent=`
${K}[data-wstab="travel"]>h3,${K}[data-wstab="travel"]>.row,${K}[data-wstab="travel"]>.stable,
${K}[data-wstab="rest"]>.wsmw,${K}[data-wstab="rest"]>.stable,
${K}[data-wstab="stable"]>.wsmw,${K}[data-wstab="stable"]>h3,${K}[data-wstab="stable"]>.row{display:none!important}
${K}[data-wstab="stable"] .stable>h3{display:none}
@media (orientation:portrait),(min-height:521px){
${K} .wsmcol>h3#wsTravel{display:none}
${K} .wsdcol{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px}
/* (v2.3.705) the map takes the room that is left, so the card and its Travel button sit at the foot of the screen */
${K} .wsdcol>.wshint,${K}[data-wstab="travel"]>.say{display:none}
${K} .wsdcol>.wsgold{order:1;margin:0!important}
${K} .wsdcol>.wsnL{order:2;display:inline!important;font-size:12px}
${K} .wsdcol>#wsDet{order:4;flex:1 1 100%;margin-top:4px}
${K} .wsmscroll.big{height:clamp(210px,calc(100dvh - 520px - env(safe-area-inset-top) - env(safe-area-inset-bottom)),620px);max-height:none}
}
@media (orientation:portrait){#panel[data-kind="waystone"] .wsmscroll.big{height:clamp(170px,calc(100dvh - 585px - env(safe-area-inset-top) - env(safe-area-inset-bottom)),560px);max-height:none}}
@media (orientation:portrait) and (max-height:720px){${K} .wsmscroll.big{height:clamp(170px,calc(100dvh - 484px),620px)}${K} .wsmcard .tcban{height:44px!important}}
@media (orientation:landscape) and (max-height:520px){${K} .wshint{display:none}${K} .wsmcard .tcban{height:44px!important}${K} .wsmscroll.big{height:calc(100dvh - 92px);max-height:none}}
${K} .wsmkey{gap:1px 9px;font-size:11px;line-height:1.45;margin:2px auto 4px}
${K} .wsmcard .tcban{height:76px;background-position:50% 60%}${K} .wsmcard .tcban b{font-size:15px}`;document.head.appendChild(st);}
// (v2.3.465, user request) the element signs on a place's card match the oils' badges (js/iconvariety.js): a coloured
// disc with a white flame, drop, swirl, rock, sun or moon; phones drew the old emoji differently (🌪 as a cloud, ⛰ as ▲)
const EL_SIGN={fire:['#d8582a','<path d="M0-4.2Q4.4 0 2.2 3.4Q0 4.4-2.2 3.4Q-4-.4-.6-1.4Q.4-2.6 0-4.2Z" fill="#fff"/>'],
  water:['#2a6ad8','<path d="M0-4.4Q3.8.4 2.6 2.6A2.8 2.8 0 0 1-2.6 2.6Q-3.8.4 0-4.4Z" fill="#fff"/>'],
  wind:['#2a9a8a','<path d="M3.2 0A3.2 3.2 0 1 1-.36-3.18M-.79.4A1.4 1.4 0 1 1 1.66 1.12" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>'],
  earth:['#8a6a3a','<path d="M-3.8 2.8L-2.6-1.6L0-3.6L3.4-1L3.8 2.8Z" fill="#fff"/>'],
  holy:['#c8962a','<circle r="2.2" fill="#fff"/><path d="M3.2 0H4.6M-3.2 0H-4.6M0 3.2V4.6M0-3.2V-4.6M2.26 2.26L3.25 3.25M-2.26-2.26L-3.25-3.25M2.26-2.26L3.25-3.25M-2.26 2.26L-3.25 3.25" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>'],
  shadow:['#5a2a98','<circle r="4" fill="#fff"/><circle cx="2.2" cy="-1.4" r="3.4" fill="#5a2a98"/>']};
const elSign=el=>{const s=EL_SIGN[el];return s?`<svg class="elsg" viewBox="-6.6 -6.6 13.2 13.2" aria-hidden="true"><circle r="6.3" fill="${s[0]}" stroke="#120c08" stroke-width="1.2"/>${s[1]}</svg>`:'';};
if(typeof EL_ICON!=='undefined')for(const k in EL_SIGN)EL_ICON[k]=elSign(k);
{const st=document.createElement('style');st.textContent=`
#panel .tcel{background:none!important;border:0!important;box-shadow:none!important;width:18px!important;height:18px!important;right:-5px;bottom:-5px;filter:drop-shadow(0 1px 1px rgba(0,0,0,.6))}
#panel .tcel .elsg{width:18px;height:18px;display:block}`;document.head.appendChild(st);}

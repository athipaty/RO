"use strict";
/* ================= "you received" (v2.3.677, user request) =================
   Buying ore only changed a small number, so it was hard to tell whether it worked. Now a small card with the item's
   picture says what came into the bag, how many, what it cost and how many you have. Buying the same thing again while
   the card is up adds to it. It goes away by itself and taps go through it, so it never gets in the way. */
const GC={el:null,key:'',n:0,gold:0,t:0};
const gcT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
function gotCard(e,n,how,gold){try{const it=e&&ITEMS[e.id];if(!it||!(n>0))return;
  const plain=it.type==='use'||it.type==='etc'||it.type==='sigil',key=how+'|'+(plain?e.id:JSON.stringify(e)),again=performance.now()<GC.t&&GC.key===key;
  GC.n=again?GC.n+n:n;GC.gold=(again?GC.gold:0)+(gold||0);GC.key=key;GC.t=performance.now()+2600;
  let el=GC.el;if(!el){el=GC.el=document.createElement('div');el.id='gotCard';el.setAttribute('role','status');el.setAttribute('aria-live','polite');el.setAttribute('data-noi18n','');document.body.appendChild(el);}
  const have=plain?(P.inv||[]).reduce((k,x)=>k+(x.id===e.id?x.n||1:0),0):0,name=typeof itemName==='function'?itemName(e.s||e.r?e:{id:e.id}):it.name;
  el.innerHTML=`<span class="gcpic"><img src="${itemIconURL(e.id)}" alt=""></span><div><small>${how==='sell'?gcT('Sold in your shop','ขายได้แล้ว!'):how==='make'?gcT('Made','ทำสำเร็จ ได้รับ'):gcT('You received','ได้รับของแล้ว')}</small><b>${esc(name)} <em>×${fmt(GC.n)}</em></b>`+
    `<span>${how==='sell'?gcT(`+${fmt(GC.gold)} gold`,`+${fmt(GC.gold)} โกลด์`)+(GC.who?gcT(` · bought by ${esc(GC.who)}`,` · ${esc(GC.who)} ซื้อ`):''):[GC.gold?gcT(`−${fmt(GC.gold)} gold`,`−${fmt(GC.gold)} โกลด์`):'',have?gcT(`${fmt(have)} in your bag`,`ในกระเป๋ามี ${fmt(have)}`):''].filter(Boolean).join(' · ')}</span></div>`;
  el.classList.remove('show','more');el.classList.toggle('sold',how==='sell');void el.offsetWidth;el.classList.add('show');if(again)el.classList.add('more');
  clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),2600);}catch(err){}}
// smelting, crafting, the lab and the war medals: whatever is new in the bag after the button
const GC_ACTS=['resmelt','craftmake','labmake','gwbuy','palbuy','rcmake'];
const gcBag=()=>{const m=new Map();for(const e of P.inv||[])m.set(e.id,(m.get(e.id)||0)+(e.n||1));return m;};
addEventListener('load',()=>{for(const k of GC_ACTS){const f=PANEL_ACTS[k];if(!f)continue;
  PANEL_ACTS[k]=function(){const a=gcBag(),g=P.gold,r=f.apply(this,arguments);let best=null;for(const [id,n] of gcBag()){const d=n-(a.get(id)||0);if(d>0&&!best)best=[id,d];}
    if(best)gotCard(P.inv.slice().reverse().find(e=>e.id===best[0])||{id:best[0]},best[1],k==='gwbuy'||k==='palbuy'?'buy':'make',Math.max(0,g-P.gold));return r;};}});
{const st=document.createElement('style');st.textContent=`
#gotCard{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 13vh);transform:translate(-50%,24px) scale(.96);opacity:0;visibility:hidden;pointer-events:none;z-index:60;display:flex;align-items:center;gap:12px;width:max-content;max-width:min(88vw,360px);padding:10px 18px 10px 10px;
 border-radius:14px;border:2px solid #d9a441;background:linear-gradient(180deg,#f7ebcb,#e6d09c);color:#3a2410;box-shadow:0 8px 26px rgba(0,0,0,.55),0 0 0 3px rgba(40,22,8,.75);font-family:var(--ui,system-ui);transition:opacity .18s,transform .22s cubic-bezier(.2,1.4,.5,1),visibility 0s .2s}
#gotCard.sold{border-color:#5fae46;top:calc(max(12px,env(safe-area-inset-top)) + 96px);bottom:auto}#gotCard.sold div>span{font-size:15px;font-weight:800;color:#2f7a1f}
#gotCard.show{opacity:1;visibility:visible;transform:translate(-50%,0) scale(1);transition:opacity .18s,transform .22s cubic-bezier(.2,1.4,.5,1)}
#gotCard .gcpic{flex:none;width:54px;height:54px;display:grid;place-items:center;border-radius:11px;background:#fff6dc;border:1.5px solid #b98a3c;box-shadow:inset 0 0 10px rgba(217,164,65,.45)}#gotCard .gcpic img{width:44px;height:44px;display:block}
#gotCard small{display:block;font-size:12.5px;font-weight:700;color:#3f7a2c}#gotCard div>b{display:block;font-size:16.5px;line-height:1.3}#gotCard em{font-style:normal;color:#a3560f;display:inline-block}#gotCard div>span{display:block;font-size:12.5px;color:#6b4a26}
#gotCard.show .gcpic img{animation:gcPop .38s cubic-bezier(.2,1.6,.4,1)}#gotCard.more em{animation:gcPop .3s ease-out}@keyframes gcPop{0%{transform:scale(.5)}60%{transform:scale(1.16)}100%{transform:scale(1)}}
@media (prefers-reduced-motion:reduce){#gotCard,#gotCard.show{transition:none}#gotCard.show .gcpic img,#gotCard.more em{animation:none}}`;document.head.appendChild(st);}

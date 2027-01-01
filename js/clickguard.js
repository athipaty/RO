"use strict";
/* ================= no accidental second sell (v2.3.93, user request) =================
   After you sell (or use, drop, buy...) something, the list redraws and the next item slides up into the same spot.
   A quick second tap (or a double tap) then hit that next item by mistake. Now, for a short moment after any button in
   a window, a tap on the same kind of button (sell, use, drop, buy...) in the same place in the list is ignored if it is now on a
   different thing: that is the
   next item that slid up, not one you picked. (The list moves a little when it redraws, so where you tapped does not tell.) Tapping the same
   thing again (selling one more from the same stack, + / − on an amount) still works at once, and so does tapping
   anywhere else. Works for every window, since they all use the same buttons (data-act). */
const CG={t:-1e9,slot:-1,sig:'',act:'',block:0};
const CG_MS=600;
// (v2.3.146, user request: it still sold a second item on a phone) a slower double tap, with the list redrawing in
// between, could take longer than 0.6 s. Buttons that make an item go away (sell, sell all, drop, bin) now hold that spot
// for 1.3 s, and the button that slid into it is shown greyed out with a small timer bar until it is ready.
const CG_LOSE=new Set(['sell','sellt','sellall','sellcat','sellstack','dropinv','qdrop','tsdel','tsdelall']);
const CG_LOSE_MS=1300;
// (v2.3.209) buttons that only pick something to look at (a square on the world map) never slide into a spot by
// themselves: quick taps on two squares must both count
const CG_FREE=new Set(['wsmsel']);
const cgMs=a=>CG_LOSE.has(a)?CG_LOSE_MS:CG_MS;
const cgRow=b=>b.closest('.row, .stile, .cxcard, .bxcard, .fbn, .fbr, li, tr, .slot, .invcell, .pwi, [data-item]')||b.parentElement||b;
// which place in its list the row is (the 3rd row stays the 3rd row when the list redraws)
const cgSlot=b=>{const r=cgRow(b),p=r.parentNode;return p?Array.prototype.indexOf.call(p.children,r):-1;};
function cgSig(b){const row=cgRow(b);
  // the thing in that spot, without numbers (a stack count or an amount going down is still the same thing)
  return (b.dataset.act||'')+'|'+String((row.title||'')+' '+(row.textContent||'')) /* (v2.3.461) tiles show only a number: their title names the item */.replace(/[\d.,×x%]+/g,'').replace(/\s+/g,' ').trim().slice(0,120);}
panel.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-act]');if(!b||b.disabled)return;
  const a=b.dataset.act;if(a==='close'||CG_FREE.has(a))return;
  const slot=cgSlot(b),sig=cgSig(b),t=performance.now();
  // (phones) a box that sat over the list just closed: the next tap fell through it onto the list
  if(t<CG.block){ev.stopImmediatePropagation();ev.preventDefault();return;}
  // the same kind of button (sell after sell, use after use), in the same place in the list, now on a different thing,
  // too soon to be on purpose. Fast taps on other rows (+STR then +AGI) are fine.
  if(t-CG.t<cgMs(a)&&a===CG.act&&slot===CG.slot&&sig!==CG.sig){ev.stopImmediatePropagation();ev.preventDefault();
    b.classList.add('cgHold');setTimeout(()=>b.classList.remove('cgHold'),250);return;}
  CG.t=t;CG.slot=slot;CG.sig=sig;CG.act=a;if(CG_LOSE.has(a))cgShowHold();},true);
// grey out the button that slid into the spot you just tapped, until it can be tapped
function cgShowHold(){const t0=CG.t,a=CG.act,slot=CG.slot,sig=CG.sig,end=t0+cgMs(a);
  const tick=()=>{if(CG.t!==t0)return;const left=end-performance.now();
    for(const b of panel.querySelectorAll('[data-act="'+a+'"]')){const hold=left>0&&cgSlot(b)===slot&&cgSig(b)!==sig;
      b.classList.toggle('cgWait',hold);if(hold)b.style.setProperty('--cgw',Math.max(0,left/cgMs(a)).toFixed(3));}
    if(left>0)requestAnimationFrame(tick);};
  requestAnimationFrame(tick);}
// (v2.3.94, user request: phones) the "how many?" box and the "Sell this?" box sit over the list; when they close, a
// quick second tap (or a double tap) fell through onto the list underneath and sold the next item. The list now waits a
// moment after either box closes.
const CG_BOX={qtyClose:()=>typeof QTY!=='undefined'&&QTY.el,sbClose:()=>typeof SB!=='undefined'&&SB.el};
for(const fn in CG_BOX){if(typeof window[fn]!=='function')continue;const o=window[fn];window[fn]=function(){const el=CG_BOX[fn]();if(el&&!el.hidden)CG.block=performance.now()+450; /* only when it was really showing */return o.apply(this,arguments);};}
{const st=document.createElement('style');st.textContent='.cgHold{animation:cgHold .25s}#panel .cgWait{opacity:.45;filter:grayscale(.7);position:relative;overflow:hidden}#panel .cgWait::after{content:"";position:absolute;left:0;bottom:0;height:3px;width:calc(var(--cgw,1)*100%);background:#ffe27a}@keyframes cgHold{0%,100%{transform:none}30%{transform:translateX(-2px)}70%{transform:translateX(2px)}}';document.head.appendChild(st);}

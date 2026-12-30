"use strict";
/* ================= what an active buff does (v2.3.317, user request) =================
   Tap (or click, or Enter on) a buff in the buff row: a small card shows its picture, its name, where it came from,
   what it does (the skill's own description at the level it was cast, the potion's text, its stat bonuses) and a
   live countdown with a bar. Tap the same buff, anywhere else, Esc, or wait 8 s to close it.
   Where it opens: next to the buff row, on the side that covers the fewest other things on screen (the round
   buttons, the hotbar, the joystick, the map, the party box...), always fully on screen. It is worked out each time,
   so it fits an upright phone, a sideways phone and a desktop alike. */
const BTIP={id:null,el:null,t:null,iv:null,src:null};
const btTh=()=>typeof LANG!=='undefined'&&LANG==='th';
function btCard(){let c=document.getElementById('buffCard');if(!c){c=document.createElement('div');c.id='buffCard';c.hidden=true;c.setAttribute('role','dialog');document.body.appendChild(c);}return c;}
const btStat=(k,v)=>`${k==='maxhp'?'Max HP':k==='maxsp'?'Max SP':k==='crit'?'Crit':k==='aspd'?'Attack speed':k==='mspd'?'Move speed':k.toUpperCase()} ${v>0?'+':''}${v}`;
// everything the card shows about one buff, or null when it is gone
function btInfo(id){if(!P)return null;const th=btTh(),tt=s=>typeof thText==='function'?thText(s):s;
  if(id.startsWith('ail-')){const k=id.slice(4),a=AILS&&AILS[k];const u=P.ail&&P.ail[k];if(!a||!(u>now))return null;const curse=!!(P.curse&&P.curse[k]>now);
    return {glyph:a.g,col:a.col,name:tt(a.name),sub:curse?(th?'คำสาปของบอส':'Boss curse'):(th?'สถานะผิดปกติ':'Ailment'),desc:tt(a.desc),left:u-now,dur:BTIP.src&&BTIP.src.id===id?BTIP.src.dur:null};}
  if(id==='rested'){const l=typeof restedLeft==='function'?restedLeft()/1000:0;if(l<=0)return null;return {glyph:'☾',name:tt('Well rested'),sub:th?'พักผ่อนเต็มที่':'From a good rest',desc:th?'ได้ EXP เพิ่ม 10% จากการล่ามอนสเตอร์':'+10% EXP from monsters while it lasts.',left:l};}
  if(id==='dgbless'){const l=typeof blessLeft==='function'?blessLeft()/1000:0;if(l<=0)return null;return {glyph:'✦',name:tt('Daily Blessing'),sub:th?'พรประจำวัน':'Daily reward',desc:th?'ได้ EXP เพิ่ม 25% จากการล่ามอนสเตอร์':'+25% EXP from monsters while it lasts.',left:l};}
  const b=P.buffs&&P.buffs[id];if(!b||!(b.until>now))return null;const sk=SKILLS[id];let desc='',sub='';
  if(sk){const lv=b.lv||(P.skills&&P.skills[id])||1;try{desc=sk.desc(lv);}catch(e){}sub=b.from?(th?`จาก ${b.from}`:`From ${b.from}`)+` · Lv ${lv}`:(th?'สกิลของคุณ':'Your skill')+` · Lv ${lv}`;}
  else{const item=ITEMS[id]?id:Object.keys(ITEMS).find(k=>ITEMS[k].brew&&ITEMS[k].brew.id===id);if(item){desc=ITEMS[item].desc||'';sub=b.from?(th?`จาก ${b.from}`:`From ${b.from}`):(th?'ไอเทม':'Item');}
    else sub=b.from?(th?`จาก ${b.from}`:`From ${b.from}`):(th?'บัฟ':'Buff');}
  const stats=b.b?Object.entries(b.b).filter(([,v])=>typeof v==='number'&&v).map(([k,v])=>btStat(k,v)):[];
  return {img:typeof buffIcon==='function'?buffIcon(id):'',glyph:sk?sk.g:'✦',name:tt(b.name||id),sub,desc:tt(desc),stats,left:b.until-now,dur:b.dur||null};}
function btHtml(i){const th=btTh(),pic=i.img?`<img src="${i.img}" alt="">`:`<span class="btg" style="${i.col?`--ac:${i.col}`:''}">${esc(i.glyph||'✦')}</span>`;
  return `<div class="hih">${pic}<div><b>${esc(i.name)}</b><span>${esc(i.sub||'')}</span></div></div>`+
    (i.desc?`<div class="hid">${esc(i.desc)}</div>`:'')+(i.stats&&i.stats.length?`<div class="bts">${i.stats.map(s=>`<i>${esc(s)}</i>`).join('')}</div>`:'')+
    (i.left==null?'':`<div class="btl"><span class="btbar"><span></span></span><b>${fmtSecs(Math.max(0,Math.ceil(i.left)))}</b> ${th?'เหลือ':'left'}</div>`);}
function btTick(){const c=document.getElementById('buffCard');if(!c||c.hidden||!BTIP.id)return;const i=btInfo(BTIP.id);if(!i){btHide();return;}
  if(i.left==null){const q=c.querySelectorAll('.bts i');(i.stats||[]).forEach((s,k)=>{if(q[k]&&q[k].textContent!==s)q[k].textContent=s;});return;} // no countdown: it lasts while it holds, its numbers move (Hold the Gate)
  const b=c.querySelector('.btl b'),bar=c.querySelector('.btbar span'),v=fmtSecs(Math.max(0,Math.ceil(i.left)));if(b&&b.textContent!==v)b.textContent=v;
  const dur=i.dur||BTIP.dur0;if(bar&&dur)bar.style.width=Math.max(0,Math.min(100,i.left/dur*100))+'%';}
// the visible on-screen things a card should not sit on (never the card itself, the game picture or the whole screen)
function btObstacles(){const out=[],vw=innerWidth,vh=innerHeight;
  for(const el of document.querySelectorAll('body *')){if(el.id==='buffCard'||el.closest('#buffCard')||el.tagName==='CANVAS'||el.tagName==='SCRIPT'||el.tagName==='STYLE')continue;
    const st=getComputedStyle(el);if(st.position!=='fixed'&&st.position!=='absolute')continue;if(st.display==='none'||st.visibility==='hidden'||+st.opacity<.05)continue;
    const r=el.getBoundingClientRect();if(r.width<8||r.height<8||r.right<0||r.bottom<0||r.left>vw||r.top>vh)continue;if(r.width*r.height>vw*vh*.45)continue;
    if(el.parentElement&&el.parentElement!==document.body){const pr=getComputedStyle(el.parentElement).position;if(pr==='fixed'||pr==='absolute'){const q=el.parentElement.getBoundingClientRect();if(q.width*q.height<=vw*vh*.45)continue;}}
    // short-lived banners and cards (a new region, news, tips, toasts) come and go: not worth dodging
    if(el.closest('#zoneCard,#lvCard,#tutCard,#hotInfo,.toast,#toast,#toasts,.banner,#banner'))continue;
    // the HUD and the controls matter most: covering them counts six times
    const key=el.closest('#hud,#minibox,.actPad,#hotbar,#hotrows,#partyBox,#chatBox,#log,#goalChip,#atk,#joy,.joy');
    out.push({left:r.left,top:r.top,right:r.right,bottom:r.bottom,w:key?6:1});}return out;}
// put a card at whichever of the candidate spots covers the least (HUD and controls count most), fully on screen
function popPlace(c,a,cands,avoidHero){const m=8,vw=innerWidth,vh=innerHeight,cw=c.offsetWidth,ch=c.offsetHeight;
  const clampX=x=>Math.max(m,Math.min(vw-cw-m,x)),clampY=y=>Math.max(m,Math.min(vh-ch-m,y));
  const obs=btObstacles();if(avoidHero)obs.push({left:vw/2-34,top:vh/2-78,right:vw/2+34,bottom:vh/2+14,w:2});
  let best=null,bs=1e18;cands.forEach(([x0,y0],k)=>{const x=clampX(x0),y=clampY(y0);let s=0;
    for(const r of obs){const ox=Math.max(0,Math.min(x+cw,r.right)-Math.max(x,r.left)),oy=Math.max(0,Math.min(y+ch,r.bottom)-Math.max(y,r.top));s+=ox*oy*r.w;}
    const ox=Math.max(0,Math.min(x+cw,a.right)-Math.max(x,a.left)),oy=Math.max(0,Math.min(y+ch,a.bottom)-Math.max(y,a.top));s+=ox*oy*50+k*40;
    if(s<bs){bs=s;best=[x,y];}});
  if(best){c.style.left=Math.round(best[0])+'px';c.style.top=Math.round(best[1])+'px';}}
function btPlace(c,anchor){const m=8,vw=innerWidth,vh=innerHeight,cw=c.offsetWidth,ch=c.offsetHeight,a=anchor.getBoundingClientRect();
  const row=document.getElementById('buffs'),box=(row&&row.closest('#hud'))||row,h=box?box.getBoundingClientRect():a;
  const clampX=x=>Math.max(m,Math.min(vw-cw-m,x)),clampY=y=>Math.max(m,Math.min(vh-ch-m,y));
  const cand=[[h.right+m,a.top-6],[a.left-12,a.bottom+m],[a.right-cw+12,a.bottom+m],[a.left-12,h.bottom+m],[h.left-cw-m,a.top-6],[a.left-12,a.top-ch-m],[vw/2-cw/2,a.bottom+m]];
  {const hr=(document.getElementById('hud')||anchor).getBoundingClientRect(),hx=hr.right+m;if(Math.abs(hx-a.left)<cw)cand.splice(3,0,[hx,a.bottom+m]);} // just right of the status box, when that is near the buff
  cand.forEach(q=>{q[0]=clampX(q[0]);q[1]=clampY(q[1]);});
  const obs=btObstacles();obs.push({left:vw/2-34,top:vh/2-78,right:vw/2+34,bottom:vh/2+14,w:2}); // your own hero, in the middle of the screen
  let best=null,bs=1e18;
  cand.forEach(([x,y],k)=>{let s=0;for(const r of obs){const ox=Math.max(0,Math.min(x+cw,r.right)-Math.max(x,r.left)),oy=Math.max(0,Math.min(y+ch,r.bottom)-Math.max(y,r.top));s+=ox*oy*r.w;}
    // never over the buff that was tapped, and a little preference for the first (closest) places
    const ox=Math.max(0,Math.min(x+cw,a.right)-Math.max(x,a.left)),oy=Math.max(0,Math.min(y+ch,a.bottom)-Math.max(y,a.top));s+=ox*oy*50+k*40;
    if(s<bs){bs=s;best=[x,y];}});
  c.style.left=Math.round(best[0])+'px';c.style.top=Math.round(best[1])+'px';}
function btShow(id,anchor){const i=btInfo(id);if(!i)return false;const c=btCard();
  if(BTIP.id!==id)BTIP.dur0=i.dur||Math.max(i.left,1);BTIP.id=id;BTIP.el=anchor;
  c.innerHTML=btHtml(i)+`<button type="button" class="hix" aria-label="${btTh()?'ปิด':'Close'}">✕</button>`;c.hidden=false;c.style.left='-999px';c.style.top='0px';
  c.querySelector('.hix').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();btHide();});
  btPlace(c,anchor);btTick();clearInterval(BTIP.iv);BTIP.iv=setInterval(btTick,250);clearTimeout(BTIP.t);BTIP.t=setTimeout(btHide,8000);
  document.querySelectorAll('#buffs .buff.open').forEach(e=>e.classList.remove('open'));anchor.classList.add('open');if(typeof sfx==='function')sfx('click');return true;}
function btHide(){const c=document.getElementById('buffCard');if(c)c.hidden=true;clearInterval(BTIP.iv);clearTimeout(BTIP.t);BTIP.id=null;BTIP.el=null;
  document.querySelectorAll('#buffs .buff.open').forEach(e=>e.classList.remove('open'));}
// the old floating line over the hero is replaced by the card
buffInfo=function(id){const el=document.querySelector(`#buffs .buff[data-buff="${CSS.escape(id)}"]`);if(!el)return;if(BTIP.id===id){btHide();return;}btShow(id,el);};
// remember how long each buff runs, for the bar
if(typeof buff==='function'){const _bt=buff;buff=function(id,name,dur){const r=_bt.apply(this,arguments);try{if(P&&P.buffs[id])P.buffs[id].dur=dur;}catch(e){}return r;};}
document.addEventListener('pointerdown',ev=>{if(!BTIP.id)return;const t=ev.target;if(t.closest&&(t.closest('#buffCard')||t.closest('#buffs .buff[data-buff]')))return;btHide();},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&BTIP.id){btHide();e.stopImmediatePropagation();}},true);
addEventListener('resize',()=>{if(BTIP.id&&BTIP.el&&document.body.contains(BTIP.el))btPlace(btCard(),BTIP.el);else if(BTIP.id)btHide();});
// the buff row is rebuilt when buffs come and go: keep the card on the same buff, or close it when that buff ends
setInterval(()=>{if(!BTIP.id)return;const el=document.querySelector(`#buffs .buff[data-buff="${CSS.escape(BTIP.id)}"]`);if(!el){btHide();return;}if(el!==BTIP.el){BTIP.el=el;el.classList.add('open');}},300);
(()=>{const st=document.createElement('style');st.textContent=`
#buffCard{position:fixed;z-index:85;width:max-content;max-width:min(270px,calc(100vw - 16px));padding:10px 12px 10px;border-radius:12px;
  background:var(--panel,rgba(14,18,26,.84));backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);border:1px solid rgba(232,194,90,.5);box-shadow:0 6px 22px rgba(0,0,0,.55);color:#f1ead8;font-size:13px;line-height:1.38}
#buffCard[hidden]{display:none}
#buffCard .hih{display:flex;gap:9px;align-items:center;margin:0 30px 6px 0}#buffCard .hih img,#buffCard .btg{width:32px;height:32px;flex:0 0 32px;border-radius:6px}
#buffCard .btg{display:flex;align-items:center;justify-content:center;background:#10141b;border:1px solid var(--ac,#e8c25a);color:var(--ac,#ffe7a0);font-size:17px}
#buffCard .hih b{display:block;font-size:14.5px;color:#ffe08a}#buffCard .hih span{display:block;font-size:12px;opacity:.82}
#buffCard .hid{font-size:12.5px;opacity:.95;margin-bottom:6px}
#buffCard .bts{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:7px}#buffCard .bts i{font-style:normal;font-size:12px;padding:1px 7px;border-radius:9px;background:rgba(143,224,168,.14);color:#a8f0bf;border:1px solid rgba(143,224,168,.35)}
#buffCard .btl{display:flex;align-items:center;gap:7px;font-size:12px;color:#c9c2b0}#buffCard .btl b{color:#fff;font-size:13px}
#buffCard .btbar{flex:1;min-width:60px;height:5px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden}#buffCard .btbar span{display:block;height:100%;width:100%;background:linear-gradient(90deg,#e8c25a,#ffe08a);transition:width .25s linear}
#buffCard .hix{position:absolute;top:7px;right:7px;width:28px;height:28px;border-radius:50%;border:1px solid rgba(232,194,90,.5);background:rgba(255,255,255,.06);color:#f1ead8;font-size:13px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}
#buffs .buff.open{outline:2px solid #ffe08a;outline-offset:1px}
body.touchui #buffCard{font-size:13.5px}`;document.head.appendChild(st);})();

// (v2.3.318, user request) every small pop-up card has the same see-through panel look and keeps clear of the HUD:
// the hotbar's hold / hover card is placed the same way as the buff card
(()=>{const st=document.createElement('style');st.textContent=`#hotInfo:not(.big){background:var(--panel,rgba(14,18,26,.84));backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
#hotInfo.big{background:rgba(14,18,26,.9)}`;document.head.appendChild(st);})();
if(typeof hiShow==='function'){const _hiS=hiShow;hiShow=function(el,big){const r=_hiS.apply(this,arguments);try{if(r&&!big){const c=document.getElementById('hotInfo'),a=el.getBoundingClientRect(),cw=c.offsetWidth,ch=c.offsetHeight;
  const cs=[[a.left+a.width/2-cw/2,a.top-ch-10],[a.left+a.width/2-cw/2,a.bottom+10],[a.right+10,a.top+a.height/2-ch/2],[a.left-cw-10,a.top+a.height/2-ch/2]];
  for(let k=1;k<=5;k++){const y=a.top-ch-10-k*48;cs.push([a.left+a.width/2-cw/2,y],[a.left-cw/2,y],[a.right-cw/2,y],[innerWidth/2-cw/2,y]);} // further up, past the button clusters
  popPlace(c,a,cs,true);}}catch(e){}return r;};}

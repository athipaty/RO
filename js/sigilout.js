"use strict";
/* ================= Sigilwright Dorn takes sigils out of gear (v2.3.740, player request, owner OK) =================
   A second tab in the Sigil Forge. Every piece you wear or carry that holds a sigil is listed with its sigils and the price
   of taking each one out. The first tap asks, the second does it. It never fails: the sigil goes back to the bag, the gear
   stays as it was and the slot is free again. Prices are the owner's: plain 10,000, Radiant 50,000, boss 200,000, Radiant boss 500,000.
   (v2.3.762, owner OK) all but the plain ones also use up Sigil Tongs: soTongs in js/sigiltongs.js. */
const SO_GOLD={plain:10000,rad:50000,boss:200000,bossrad:500000};
const SGO={tab:'fuse',ask:null,done:''};
const soBoss=id=>{const it=ITEMS[id]||{},m=MOBS[String(it.base||id).replace(/_sig$/,'')];return !!(it.bc||(m&&m.boss));};
const soCost=id=>{const r=(ITEMS[id]||{}).radiant;return soBoss(id)?(r?SO_GOLD.bossrad:SO_GOLD.boss):(r?SO_GOLD.rad:SO_GOLD.plain);};
// (v2.3.741, owner report) a piece is known by itself, not by its uid: numbers are counted per hero, so gear from the shared
// Storage could carry the same one as a piece you had, and the sigil came out of the other piece
const SOK=new WeakMap();let soN=0;const soKey=e=>{if(!SOK.has(e))SOK.set(e,++soN);return SOK.get(e);};
const soList=()=>gemList().filter(x=>x.e.s.some(v=>v&&ITEMS[v]));
const soTxt=id=>{const it=ITEMS[id];return it.txt||(((sigMob(id)||{}).sig)||{}).txt||'';};
// while something is up for trade or on sale nothing is taken apart
const soHeld=()=>typeof TR!=='undefined'&&!!(TR.trade||TR.vend||(TR.add&&TR.add.wait));
function soHtml(){
  let h=`<div class="say">${sgT('"Changed your mind? I can lift a sigil out without a scratch on it or on your gear. It is slow work, so it is not cheap." — <span style="white-space:nowrap">Sigilwright Dorn</span>','"เปลี่ยนใจรึ? ข้าถอดซิกิลออกได้ ไม่เป็นรอยทั้งซิกิลและอุปกรณ์ แต่งานนี้ต้องใช้ฝีมือ เลยไม่ถูกนัก" — <span style="white-space:nowrap">ช่างซิกิลดอร์น</span>')}</div>`;
  h+=`<div class="sogold"><span>${sgT('Your gold','โกลด์ของคุณ')}</span><b>${fmt(P.gold)}</b></div>`;
  if(SGO.done)h+=`<div class="sodone" role="status">✓ ${esc(SGO.done)}</div>`;
  h+=soTongHtml();
  const L=soList();
  if(!L.length)return h+`<div class="sonone">${sgT('None of the gear you wear or carry has a sigil in it.','อุปกรณ์ที่สวมและในกระเป๋ายังไม่มีชิ้นไหนใส่ซิกิลอยู่')}</div>`;
  const lim=typeof slRead==='function'?slRead():null;if(lim)h+=slBox(lim);
  h+=`<div class="sub">${sgT('It always works: the sigil goes to your bag, the gear is not harmed.','สำเร็จทุกครั้ง ซิกิลกลับเข้ากระเป๋า อุปกรณ์ไม่เสีย')}</div><div class="solist">`;
  for(const {e,where} of L){h+=`<section class="socard"><header>${icon(ITEMS[e.id])}<span class="grow"><b>${esc(itemName(e))}</b><i>${where==='equipped'?sgT('Worn','สวมอยู่'):sgT('In bag','ในกระเป๋า')}</i></span></header>`;
    e.s.forEach((id,i)=>{if(!id||!ITEMS[id])return;const it=ITEMS[id],c=soCost(id),tn=soTongs(id),tk=haveN('sigiltongs')>=tn,ok=P.gold>=c&&tk,key=soKey(e)+':'+i,ask=SGO.ask===key;
      h+=`<div class="sosig${ask?' ask':''}">${icon({...it,id})}<span class="grow"><b>${esc(it.name)}</b><i>${esc(soTxt(id))}</i>${it.bc&&typeof bcLine==='function'?`<i class="pw">${esc(bcLine(it.bc))}${it.bcK>1?' (x1.5)':''}</i>`:''}${lim&&where==='equipped'?slTag(lim,id):''}</span>`+
        (ask?`<div class="soask"><p>${sgT(`Take it out for ${fmt(c)} gold${tn?` and ${tn} Sigil Tongs`:''}?`,`ถอดออกโดยจ่าย ${fmt(c)} โกลด์${tn?` และคีม ${tn} อัน`:''}?`)}</p><button class="btn small ghost" data-act="soask" data-arg="">${sgT('Cancel','ยกเลิก')}</button><button class="btn small" data-act="sogo" data-arg="${key}">${sgT('Take out','ถอดออก')}</button></div>`
          :`<button class="btn small sobtn" data-act="soask" data-arg="${key}" ${ok?'':'disabled'}>${sgT('Take out','ถอดออก')}<small>${P.gold>=c?fmt(c)+' '+sgT('gold','โกลด์'):sgT('needs ','ต้องมี ')+fmt(c)}</small>${tn?`<small class="sotn">${tk?'':sgT('needs ','ต้องมี')}<img src="${itemIconURL('sigiltongs')}" alt="${sgT('Sigil Tongs','คีมถอดซิกิล')}">×${tn}</small>`:''}</button>`)+`</div>`;});
    h+=`</section>`;}
  return h+`</div>`;}
{const _pfSO=PANELS.fuse;PANELS.fuse=function(){
  const tabs=`<div class="tabs itabs sotabs" role="tablist">`+[['fuse',sgT('Fuse','หลอมรวม')],...(typeof sfHtml==='function'?[['five',sgT('Radiant','แลก Radiant')]]:[]),['out',sgT('Take out','ถอดซิกิล')]].map(([k,l])=>`<button class="btn small ${SGO.tab===k?'on':''}" role="tab" aria-selected="${SGO.tab===k}" data-act="sotab" data-arg="${k}">${l}</button>`).join('')+`</div>`;
  const h=SGO.tab==='out'?`<h2>The Sigil Forge</h2>`+soHtml():SGO.tab==='five'?`<h2>The Sigil Forge</h2>`+sfHtml():_pfSO.apply(this,arguments),i=h.indexOf('</h2>')+5;return h.slice(0,i)+tabs+h.slice(i);};}
{const _opSO=openPanel;openPanel=function(k){if(k==='fuse'&&panelKind!=='fuse'){SGO.tab='fuse';SGO.ask=null;SGO.done='';}return _opSO.apply(this,arguments);};}
PANEL_ACTS.sotab=k=>{SGO.tab=k;SGO.ask=null;SGO.done='';sfx('click');refreshPanel();};
PANEL_ACTS.soask=k=>{SGO.ask=k||null;SGO.done='';sfx('click');refreshPanel();};
PANEL_ACTS.sogo=k=>{if(SGO.ask!==k)return;SGO.ask=null;const [n,i]=String(k).split(':'),x=soList().find(a=>soKey(a.e)===+n),id=x&&x.e.s[+i],c=id&&soCost(id);
  const tn=id?soTongs(id):0;if(!id||P.gold<c||haveN('sigiltongs')<tn){refreshPanel();return;}
  if(soHeld()){addLog(sgT('Finish your trade or close your shop first.','จบการแลกเปลี่ยนหรือปิดร้านก่อน'),'l-bad');refreshPanel();return;}
  P.gold-=c;if(tn)takeItem('sigiltongs',tn);x.e.s[+i]=null;giveItem(id,1);S=computeStats();P.hp=Math.min(P.hp,S.maxhp);P.sp=Math.min(P.sp,S.maxsp);
  SGO.done=sgT(`${ITEMS[id].name} is back in your bag.`,`${ITEMS[id].name} กลับเข้ากระเป๋าแล้ว`);addLog(sgT(`Dorn took ${ITEMS[id].name} out of ${itemName(x.e)} for ${fmt(c)} gold${tn?` and ${tn} Sigil Tongs`:''}.`,`ดอร์นถอด ${ITEMS[id].name} ออกจาก ${itemName(x.e)} จ่าย ${fmt(c)} โกลด์${tn?` และคีม ${tn} อัน`:''}`),'l-good');
  let shown=false;if(!window.FUSEFX_OFF&&typeof soxPlay==='function')try{soxPlay(x.e.id,id);shown=true;}catch(e){SOX.run=null;const o=document.getElementById('sigOutFx');if(o)o.remove();}
  if(!shown)sfx('rare');fx.push({k:'ring',x:P.x,y:P.y,r:40,col:'#c8b0ff',t0:now,dur:.7});NET.lastSent='';save(true);refreshPanel();};
/* the same for every window that finds gear by its uid (socketing, awakening): two pieces you carry never share a number */
function uidTidy(){if(!P||!P.eq||!Array.isArray(P.inv))return 0;const all=[...Object.values(P.eq),...P.inv].filter(e=>e&&e.uid),seen=new Set();let n=0;
  for(const e of [...all,...(P.cart||[]),...(P.storage||[])])if(e&&e.uid>=uid)uid=e.uid+1;
  for(const e of all){if(seen.has(e.uid)){e.uid=uid++;n++;}seen.add(e.uid);}return n;}
{const _swUT=startWith;startWith=function(){const r=_swUT.apply(this,arguments);try{uidTidy();}catch(e){}return r;};}
{const _opUT=openPanel;openPanel=function(){try{uidTidy();}catch(e){}return _opUT.apply(this,arguments);};}
{const st=document.createElement('style');st.textContent=`
#panel .sotabs .btn{flex:1;min-height:40px}#panel .sotn{display:flex!important;align-items:center;justify-content:center;gap:2px}#panel .sotn img{width:18px;height:18px}
#panel .sogold{display:flex;justify-content:space-between;align-items:center;margin:8px 0;padding:6px 12px;border-radius:9px;background:rgba(138,90,42,.16);font-size:14px}#panel .sogold b{font-size:16px}
#panel .sodone{margin:8px 0;padding:8px 12px;border-radius:9px;background:#2f6a2a;color:#fff;font-weight:700;font-size:14px;line-height:1.5}
#panel .sonone{margin:22px 8px;text-align:center;font-size:15px;line-height:1.6}
#panel .solist{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:10px;align-items:start;margin:8px 0}
#panel .socard{color:#3a2410;background:linear-gradient(#fff6dc,#f1dfb2);border:2px solid #8a5a2a;border-radius:11px;box-shadow:inset 0 1px 0 #fffaf0,0 2px 0 #2a1708;overflow:hidden}
#panel .socard header{display:flex;align-items:center;gap:9px;padding:6px 10px;background:rgba(138,90,42,.2);border-bottom:1px solid rgba(138,90,42,.45)}
#panel .socard .ico{width:38px!important;height:38px!important;flex:0 0 38px}#panel .socard .grow{min-width:0;flex:1}
#panel .socard b{display:block;font-size:14px;line-height:1.45;color:#3a2410}#panel .socard i{display:block;font-style:normal;font-size:12.5px;line-height:1.5;color:#5e4220}#panel .socard i.pw{color:#8a4a00;font-weight:700}
#panel .sosig{display:flex;flex-wrap:wrap;align-items:center;gap:9px;padding:8px 10px}#panel .sosig+.sosig{border-top:1px dashed rgba(138,90,42,.5)}#panel .sosig.ask{background:rgba(255,208,96,.4)}
#panel .sosig .sobtn{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:92px;min-height:44px;margin:0;line-height:1.35}#panel .sosig .sobtn small{font-size:12px;font-weight:700;opacity:.95}
#panel .soask{flex:1 0 100%;display:flex;align-items:center;gap:8px}#panel .soask p{flex:1;margin:0;font-weight:800;font-size:14px;line-height:1.5;color:#3a2410}#panel .soask .btn{min-height:44px;margin:0}`;document.head.appendChild(st);}

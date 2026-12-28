"use strict";
/* ================= five of the same sigil make its Radiant, for certain (v2.3.758, player note + user request) =================
   Fusing three stays as it is: cheap, and the result is a surprise. Here you choose: five of one sigil and a bigger fee
   always give that sigil's own Radiant twin (the same items fusion already makes, no new power tier).
   It neither uses nor resets fusion's bad-luck counter. A tab of the Sigil Forge (js/sigilout.js draws the tabs). */
const SF_N=5,SFV={pick:null};
const sfRad=id=>{const it=ITEMS[id];return it&&it.type==='sigil'&&!it.radiant&&ITEMS[radId(id)]?radId(id):null;};
const sfFee=id=>(sigMob(id)||{}).boss?50000:10000;
const sfN=id=>(invFind(id)||{}).n||0;
const sfTxt=id=>ITEMS[id].txt||((sigMob(id)||{}).sig||{}).txt||'';
const sfLv=id=>(sigMob(id)||{}).lv||0;
// before → after, one line for each number
function sfDiff(id){const a=ITEMS[id].b||{},b=ITEMS[radId(id)].b||{};
  return [...new Set([...Object.keys(a),...Object.keys(b)])].map(k=>`<li><span>${esc(statLabel(k,a[k]||0))}</span><i>→</i><b>${esc(statLabel(k,b[k]||0))}</b></li>`).join('');}
function sfHtml(){const L=looseSigils().filter(e=>sfRad(e.id)).sort((a,b)=>Math.min(b.n,SF_N)-Math.min(a.n,SF_N)||sfLv(b.id)-sfLv(a.id));
  if(!L.some(e=>e.id===SFV.pick))SFV.pick=L.length?L[0].id:null;
  let h=`<div data-noi18n><div class="sfsay">${sgT('Five of the same sigil always make its own Radiant.','ซิกิลชนิดเดียวกัน 5 ใบ ได้ Radiant ของชนิดนั้นแน่นอน')}</div><div class="sogold"><span>${sgT('Your gold','โกลด์ของคุณ')}</span><b>${fmt(P.gold)}</b></div>`;
  if(!L.length)return h+`<p class="sonone">${sgT('No loose sigils in your bag. Monsters drop them now and then.','ยังไม่มีซิกิลในกระเป๋า มอนสเตอร์ดรอปให้เป็นครั้งคราว')}</p></div>`;
  const id=SFV.pick,out=radId(id),n=sfN(id),fee=sfFee(id),ok=n>=SF_N&&P.gold>=fee;
  h+=`<section class="sfcard"><div class="sfio"><figure>${icon({id})}<b class="${n>=SF_N?'ok':''}">${Math.min(n,SF_N)}/${SF_N}</b></figure><i class="sfar">➜</i><figure class="rad">${icon({id:out})}<b class="ok">100%</b></figure></div>`+
    `<div class="sfnm">${esc(ITEMS[out].name)}</div><ul class="sfdf">${sfDiff(id)}</ul>${ITEMS[out].bc&&typeof bcLine==='function'?`<div class="sfpw">${esc(bcLine(ITEMS[out].bc))}${ITEMS[out].bcK>1?' (x1.5)':''}</div>`:''}`+
    `<button class="btn awbtn sfgo" data-act="sfgo" data-arg="${id}" ${ok?'':'disabled'}>${n<SF_N?sgT(`Need ${SF_N-n} more`,`ขาดอีก ${SF_N-n} ใบ`):P.gold<fee?sgT(`Needs ${fmt(fee)} gold`,`ต้องมี ${fmt(fee)} โกลด์`):sgT(`Make it · ${fmt(fee)} gold`,`แลกเลย · ${fmt(fee)} โกลด์`)}</button>`+
    `<div class="sffee">${sgT('Fee: 10,000 gold, boss sigils 50,000','ค่าหลอม: 10,000 โกลด์ ซิกิลบอส 50,000')}</div></section>`;
  h+=`<div class="fzgrid">`+L.map(e=>{const it=ITEMS[e.id];return `<button class="fztile sftile${e.id===id?' on':''}${e.n>=SF_N?' full':''}" data-act="sfpick" data-arg="${e.id}" aria-pressed="${e.id===id}" title="${esc(it.name)}"><b class="cnt">${e.n}/${SF_N}</b>${icon({id:e.id})}<span class="nm" style="color:${paperCol(e.id)}">${esc(it.name.replace(/ Sigil$/,''))}</span><span class="lv">Lv ${sfLv(e.id)}</span><span class="tx">${esc(sfTxt(e.id))}</span></button>`;}).join('')+`</div>`;
  return h+`</div>`;}
PANEL_ACTS.sfpick=id=>{SFV.pick=id;sfx('click');refreshPanel();};
PANEL_ACTS.sfgo=id=>{const out=sfRad(id);if(!out||!P||P.dead)return;const fee=sfFee(id);if(sfN(id)<SF_N||P.gold<fee){refreshPanel();return;}
  if(typeof soHeld==='function'&&soHeld()){addLog(sgT('Finish your trade or close your shop first.','จบการแลกเปลี่ยนหรือปิดร้านก่อน'),'l-bad');return;}
  takeItem(id,SF_N);P.gold-=fee;AWK.tray=[];giveItem(out,1);
  const log=[sgT(`Five sigils become ${ITEMS[out].name}!`,`ซิกิล 5 ใบกลายเป็น ${ITEMS[out].name}!`),'l-rare'];fx.push({k:'ring',x:P.x,y:P.y,r:40,col:'#ffd76a',t0:now,dur:.7});
  let ok=false;if(!window.FUSEFX_OFF)try{fzxPlay(Array(SF_N).fill(id),out,[log]);ok=true;}catch(e){const r=FZX.run;FZX.run=null;if(r){cancelAnimationFrame(r.raf);clearTimeout(r.tm);clearTimeout(r.tm2);r.el.remove();}}
  if(!ok){sfx('fanfare');addLog(...log);}save();refreshPanel();};
{const st=document.createElement('style');st.textContent=`
#panel .sfsay{margin:8px 0;font-size:14px;line-height:1.55;text-align:center}
#panel .sfcard{color:#3a2410;padding:12px;margin:8px 0 10px;text-align:center;background:linear-gradient(#fff6dc,#f1dfb2);border:2px solid #8a5a2a;border-radius:12px;box-shadow:inset 0 1px 0 #fffaf0,0 2px 0 #2a1708}
#panel .sfio{display:flex;align-items:center;justify-content:center;gap:16px}#panel .sfio figure{position:relative;margin:0;width:68px;height:68px;display:grid;place-items:center;border-radius:12px;border:2px solid #8a5a2a;background:#f7e8c2}
#panel .sfio figure .ico{width:50px!important;height:50px!important;background:none!important;border:0!important;box-shadow:none!important}
#panel .sfio .rad{border-color:#d9a028;background:radial-gradient(#fffbe0,#ffe08a);box-shadow:0 0 12px rgba(255,200,70,.75)}#panel .sfar{font-style:normal;font-size:24px;color:#8a5a2a}
#panel .sfio figure>b{position:absolute;bottom:-9px;left:50%;transform:translateX(-50%);padding:0 8px;border-radius:9px;background:#9a3a20;color:#fff;font:800 12px/18px var(--ui)}#panel .sfio figure>b.ok{background:#2f6a2a}
#panel .sfnm{margin-top:16px;font-size:16px;font-weight:900;line-height:1.45;color:#8a4a00}
#panel .sfdf{list-style:none;margin:4px auto 0;padding:0;display:inline-grid;gap:1px;font-size:13px;line-height:1.55;text-align:left}#panel .sfdf li{display:flex;gap:8px;margin:0;padding:0}#panel .sfdf i{font-style:normal;color:#8a6a3a}#panel .sfdf b{color:#2a6a1e}
#panel .sfpw{margin-top:4px;font-size:12.5px;font-weight:700;line-height:1.5;color:#8a4a00}
#panel .sfgo{display:block;width:100%;max-width:340px;min-height:44px;margin:12px auto 0}#panel .sfgo:disabled{animation:none;filter:grayscale(.8);opacity:.65}#panel .sffee{margin-top:8px;font-size:12px;line-height:1.5;color:#6a4a24}
#panel .sftile.on{box-shadow:inset 0 1px 0 #fffaf0,0 0 0 3px #ffd060,0 2px 0 #2a1708}#panel .sftile.full .cnt{background:#2f6a2a}`;document.head.appendChild(st);}

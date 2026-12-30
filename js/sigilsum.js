"use strict";
/* ================= what your sigils give you, in one box (v2.3.803, owner request) =================
   The Equipment window's table only knows ATK, DEF and the like, so life steal, damage against a race or a boss sigil's
   ★ power looked as if they did nothing. This box above the table adds up every sigil you wear: the ★ powers with how far
   each has stacked (js/bosscards.js, at most 2x, six of them 1.5x), then every bonus, and what it really comes to when it is
   past its limit (js/sigillimit.js). Reads only: no number is changed here. */
const SGS_ORDER=['str','agi','vit','int','dex','luk','atk','atkpct','matk','matkpct','def','maxhp','hppct','maxsp','sppct','hit','flee','crit','critdmg','aspd','cast','dbl'];
function sgsRead(){const L=slRead();if(!L)return null;const sum={},pow=new Map(),el=[];let n=0;
  for(const slot of SL_SLOTS){const e=P.eq[slot];if(!e||!ITEMS[e.id])continue;for(const s of e.s||[]){const g=s&&ITEMS[s];if(!g)continue;n++;
    for(const k in g.b||{})sum[k]=(sum[k]||0)+(+g.b[k]||0);
    if(g.el&&!el.includes(g.el))el.push(g.el);
    if(g.bc)pow.set(g.bc,(pow.get(g.bc)||0)+1);}}
  // what the sigils' share of a bonus really adds, next to all else you wear
  const real=(k,v)=>{const A=L.raw[k]||0;if(k==='aspd'){const r0=L.rate*(1+(A-v)/100)/(1+A/100);return v*Math.min(1,(slRate(L.rate)-slRate(r0))/Math.max(1e-6,L.rate-r0));}
    return slKnee(k)?slReal(k,A)-slReal(k,A-v):v;};
  const at=k=>{const i=SGS_ORDER.indexOf(k);return i<0?99:i;};
  const stats=Object.keys(sum).filter(k=>sum[k]).sort((a,b)=>at(a)-at(b)).map(k=>{const v=sum[k],r=real(k,v);return {k,v,real:v-r>=.3?r:v};});
  return {n,el,stats,pow:[...pow].map(([id,c])=>{const top=bcTop(id);return {id,n:c,k:Math.min(top,L.pow[id]||0),top};}).sort((a,b)=>b.k-a.k)};}
function sgsHtml(){const R=sgsRead();if(!R)return '';const T=sgT;
  let h=`<section class="sgsum" data-noi18n><b class="sgh">${T('Power from your sigils','พลังจากซิกิลที่ใส่อยู่')}<i>${T(`${R.n} worn`,`${R.n} ใบ`)}</i></b>`;
  if(!R.n)return h+`<p class="sgn">${T('No sigils in your gear yet. Put them into the slots of a piece to see here what they give.','ยังไม่ได้ใส่ซิกิล ใส่ลงในช่องของอุปกรณ์แล้วจะเห็นผลรวมตรงนี้')}</p></section>`;
  for(const p of R.pow){const r=BC[p.id],full=p.k>=p.top-.01;
    h+=`<div class="sgp"><span class="sgi" data-item="${p.id}_sig" tabindex="0" aria-label="${esc(ITEMS[p.id+'_sig'].name)}"><img src="${typeof itemIconURL==='function'?itemIconURL(p.id+'_sig'):''}" alt=""></span><div><b>★ ${esc(T(r[0],r[1]))}</b><em class="${full?'full':''}">${full?T(`${slN(p.k)}x · full`,`${slN(p.k)} เท่า · เต็มแล้ว`):T(`${slN(p.k)}x (at most ${slN(p.top)}x)`,`${slN(p.k)} เท่า (สูงสุด ${slN(p.top)})`)}</em><p>${esc(T(r[2],r[3]))}${p.k>1?` <u>${T(`Yours is ${slN(p.k)}x this strong.`,`ของคุณแรง ${slN(p.k)} เท่าของที่เขียน`)}</u>`:''}</p></div></div>`;}
  if(R.stats.length||R.el.length)h+=`<div class="sgb">`+R.stats.map(s=>`<span>${esc(sgsLabel(s.k,slN(s.real)))}${s.real<s.v?`<small>${T(`of ${slN(s.v)}, past the limit`,`จาก ${slN(s.v)} เกินเพดาน`)}</small>`:''}</span>`).join('')+
    R.el.map(e=>`<span>${esc(T(`${e[0].toUpperCase()+e.slice(1)} attacks`,`โจมตีเป็นธาตุ${SGS_EL[e]||e}`))}</span>`).join('')+`</div>`;
  return h+`</section>`;}
const SGS_EL={fire:'ไฟ',water:'น้ำ',wind:'ลม',earth:'ดิน',holy:'ศักดิ์สิทธิ์',shadow:'เงา'};
const sgsLabel=(k,v)=>{if(sgTh()&&k==='gold')return `โกลด์ +${v}%`;if(sgTh()&&k.startsWith('vs_')){const m=/ต่อ(.+)$/.exec(thText(statLabel(k,v)));if(m)return `ตี${m[1]}แรงขึ้น ${v}%`;}const s=statLabel(k,v);return sgTh()?thText(s):s;};
if(typeof statPartsHtml==='function'){const _spSGS=statPartsHtml;statPartsHtml=function(){let h='';try{h=sgsHtml();}catch(e){}return h+_spSGS.apply(this,arguments);};}
{const st=document.createElement('style');st.textContent=`
#panel .sgsum{flex:none;margin:8px 0 6px;padding:9px 11px 10px;border-radius:12px;border:1px solid rgba(232,190,110,.4);background:rgba(20,12,6,.42)}
#panel .sgsum .sgh{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:15px;line-height:1.5;color:#ffe08a}#panel .sgsum .sgh i{font-style:normal;font-weight:600;font-size:12.5px;color:#d8c8a8}
#panel .sgsum .sgn{margin:4px 0 0;font-size:13px;line-height:1.55;color:#d8c8a8}
#panel .sgsum .sgp{display:grid;grid-template-columns:34px minmax(0,1fr);gap:9px;padding:7px 0;border-top:1px solid rgba(255,255,255,.09)}#panel .sgsum .sgh+.sgp{border-top:0}
#panel .sgsum .sgi{width:34px;height:34px;margin-top:2px;border-radius:8px;overflow:hidden;cursor:pointer}#panel .sgsum .sgi img{width:100%;height:100%;display:block}#panel .sgsum .sgp b{font-size:14px;line-height:1.5;color:#fff3d6}
#panel .sgsum .sgp em{display:inline-block;margin-left:7px;padding:0 7px;border-radius:7px;font-style:normal;font-size:12px;line-height:1.6;font-weight:700;color:#cfe8ff;background:rgba(90,150,210,.28);white-space:nowrap}#panel .sgsum .sgp em.full{color:#ffe9b0;background:rgba(210,140,40,.36)}
#panel .sgsum .sgp p{margin:1px 0 0;font-size:12.5px;line-height:1.5;color:#d8ccb8}#panel .sgsum .sgp u{text-decoration:none;color:#9fe0a8}
#panel .sgsum .sgb{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:5px;margin-top:7px}
#panel .sgsum .sgb span{padding:4px 8px;border-radius:7px;background:rgba(255,255,255,.07);font-size:12.5px;line-height:1.45;font-weight:600;color:#bfeef6}#panel .sgsum .sgb small{display:block;font-size:12px;font-weight:500;color:#f0b878}`;document.head.appendChild(st);}

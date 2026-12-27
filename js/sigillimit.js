"use strict";
/* ================= limits on stacked sigils, told openly (v2.3.743, owner request) =================
   Several bonuses stop counting in full past a point (js/data.js STAT_KNEE, js/sigfx.js SFX_CAP), attack speed past 3.33 a
   second counts half, and a boss sigil's ★ power stops at 2x (six at 1.5x, js/bosscards.js bcTop). The Take out page now
   says which of them your worn gear has passed and what each sigil really adds. Reads only: no number is changed here. */
const SL_SLOTS=['weapon','armor','accessory','acc2','head','face','mouth','shoes'],SL_ASPD=1/.3;
const slKnee=k=>STAT_KNEE[k]||(SFX_CAP[k]?[SFX_CAP[k],SFX_TOP[k]||SFX_CAP[k]*2]:k.startsWith('res_')?[30,70]:null);
const slReal=(k,v)=>{const n=slKnee(k);return n&&v>n[0]?soft1(v,n[0],n[1]):v;};
const slN=v=>String(+v.toFixed(1));
const slName=k=>{const n=awStatParts(k).name;return sgTh()&&typeof TH_BONUS!=='undefined'&&TH_BONUS[n]||n;};
const slUnit=k=>k==='spleech'||k==='killsp'?'':'%';
// attacks a second as shown <-> before the half counting
const slRate=r=>softCap(r<=SL_ASPD?r:SL_ASPD+(r-SL_ASPD)*.5,5,8);
const slRateRaw=y=>{const x=y<=5?y:5-3*Math.log(Math.max(1e-6,1-(y-5)/3));return x<=SL_ASPD?x:SL_ASPD+(x-SL_ASPD)*2;};
function slRead(){if(!P||!P.eq)return null;const raw={},pow={},n={},ks={};const add=b=>{for(const k in b||{})raw[k]=(raw[k]||0)+(+b[k]||0);};
  for(const slot of SL_SLOTS){const e=P.eq[slot],it=e&&ITEMS[e.id];if(!it)continue;add(it.b);if(typeof refineBonus==='function'){const f=refineBonus(e)||{};for(const k in f)if(STAT_KNEE[k]||k==='aspd')raw[k]=(raw[k]||0)+f[k];}
    if(e.aw&&e.aw.k)add({[e.aw.k]:e.aw.v});
    for(const s of e.s||[]){const g=s&&ITEMS[s];if(!g)continue;add(g.b);if(g.bc){(ks[g.bc]=ks[g.bc]||[]).push(g.bcK||1);pow[g.bc]=(pow[g.bc]||0)+(g.bcK||1);n[g.bc]=(n[g.bc]||0)+1;}for(const k in g.b||{})n[k]=(n[k]||0)+1;}}
  if(typeof passiveB==='function')add(passiveB());
  // attack speed without buffs or pet
  const bf=P.buffs,pet=P.pet;let rate=0;try{P.buffs={};P.pet=null;rate=slRateRaw(1/computeStats().delay);}catch(e){}finally{P.buffs=bf;P.pet=pet;S=computeStats();}
  return {raw,pow,n,ks,rate};}
// what one worn sigil really adds: [key, on the sigil, really] for the bonuses that lose something, and its ★ power
function slGives(L,id){const it=ITEMS[id],out=[];let pw=null;
  for(const k in it.b||{}){const v=+it.b[k]||0;if(!(v>0))continue;
    if(k==='aspd'){const A=L.raw.aspd||0,r0=L.rate*(1+(A-v)/100)/(1+A/100),part=(slRate(L.rate)-slRate(r0))/Math.max(1e-6,L.rate-r0);if(part<.95)out.push([k,v,v*part]);continue;}
    if(!slKnee(k))continue;const t=L.raw[k]||0,got=slReal(k,t)-slReal(k,t-v);if(v-got>=.3)out.push([k,v,Math.max(0,got)]);}
  if(it.bc){const c=L.pow[it.bc]||0,top=bcTop(it.bc),k=it.bcK||1,got=Math.min(top,c)-Math.min(top,c-k);if(got<k-.01)pw=[k,got,top];}
  return {stats:out,pw};}
function slBox(L){const rows=[];
  for(const k in L.pow){const top=bcTop(k),r=BC[k];if(L.pow[k]>top+.01){let c=L.pow[k],x=0;for(const v of L.ks[k].slice().sort((a,b)=>a-b))if(c-v>=top-.01){c-=v;x++;} // how many could come out with the power as strong as now
    rows.push([`★ ${sgT(r[0],r[1])}`,`${slN(L.pow[k])}x`,`${slN(top)}x`,sgT(`${L.n[k]} sigils`,`${L.n[k]} ใบ`)+(x?sgT(`, ${x} more than needed`,` เกินมา ${x} ใบ`):'')]);}}
  for(const k in L.raw){const kn=slKnee(k);if(!kn||!L.n[k]||!(L.raw[k]>kn[0]))continue;const u=slUnit(k),real=slReal(k,L.raw[k]);rows.push([slName(k),slN(L.raw[k])+u,slN(real)+u,sgT(`full up to ${kn[0]}${u}`,`นับเต็มถึง ${kn[0]}${u}`)]);}
  if(L.n.aspd&&L.rate>SL_ASPD+.005)rows.push([slName('aspd'),`${L.rate.toFixed(2)}${sgT('/s','/วิ')}`,`${slRate(L.rate).toFixed(2)}${sgT('/s','/วิ')}`,sgT('past 3.33/s counts half','เกิน 3.33/วิ นับครึ่ง')]);
  if(!rows.length)return `<div class="slok">✓ ${sgT('Nothing you wear is past a limit. Every sigil counts in full.','ของที่สวมอยู่ยังไม่มีโบนัสไหนเกินเพดาน ทุกใบได้ผลเต็ม')}</div>`;
  return `<div class="slbox"><b class="slh">${sgT('Past the limit (gear you wear)','เกินเพดานแล้ว (ของที่สวมอยู่)')}</b><div class="slr slhd"><span></span><span>${sgT('Added up','รวมได้')}</span><span>${sgT('You get','ได้จริง')}</span></div>`+
    rows.map(([a,b,c,d])=>`<div class="slr"><span><b>${esc(a)}</b><i>${esc(d)}</i></span><span class="was">${esc(b)}</span><span class="now">${esc(c)}</span></div>`).join('')+
    `<div class="slf">${sgT('The same limits for everyone. ATK, MATK, DEF, HP, SP and STR to LUK always add in full. Buffs are not counted here.','เพดานเท่ากันทุกคน ส่วน ATK, MATK, DEF, HP, SP และ STR ถึง LUK บวกเต็มเสมอ ตัวเลขนี้ไม่รวมบัฟ')}</div></div>`;}
function slTag(L,id){const g=slGives(L,id);let h='';
  if(g.pw){const [k,got,top]=g.pw;h+=`<em class="sltag${got<.01?' none':''}">${got<.01?sgT(`★ is already at its top (${slN(top)}x): taking this one out does not weaken it`,`พลัง ★ เต็ม ${slN(top)} เท่าแล้ว ถอดใบนี้ออก พลังไม่ลด`):sgT(`★ adds only ${slN(got)}x of ${slN(k)}x here`,`พลัง ★ ใบนี้เพิ่มแค่ ${slN(got)} จาก ${slN(k)} เท่า`)}</em>`;}
  for(const [k,v,r] of g.stats)h+=`<em class="sltag">${esc(slName(k))}: ${sgT(`this one really adds ${slN(r)}${slUnit(k)} of ${slN(v)}${slUnit(k)}`,`ใบนี้เพิ่มจริง ${slN(r)}${slUnit(k)} จาก ${slN(v)}${slUnit(k)}`)}</em>`;
  return h;}
{const st=document.createElement('style');st.textContent=`
#panel .slok{margin:8px 0;padding:8px 12px;border-radius:9px;background:rgba(60,130,60,.28);color:#d8f4cc;font-size:13.5px;line-height:1.5}
#panel .slbox{margin:8px 0;padding:9px 12px 10px;border-radius:11px;border:2px solid #c07a2a;background:linear-gradient(#fff2cf,#f6dfa8);color:#3a2410}
#panel .slbox .slh{display:block;font-size:14.5px;line-height:1.5;color:#8a3a00}
#panel .slr{display:grid;grid-template-columns:minmax(0,1fr) 68px 68px;gap:6px;align-items:center;padding:4px 0;border-top:1px dashed rgba(138,90,42,.45);font-size:14px;line-height:1.45}#panel .slr span+span{text-align:right}
#panel .slr.slhd{border:0;padding:0;font-size:12px;color:#6a4a24}#panel .slr b{display:block;color:#3a2410}#panel .slr i{display:block;font-style:normal;font-size:12px;color:#6a4a24}
#panel .slr .was{color:#80603a}#panel .slr .now{font-weight:800;color:#a03a00;font-size:15px}#panel .slf{margin-top:5px;font-size:12px;line-height:1.5;color:#5e4220}
#panel .sltag{display:table;margin-top:4px;padding:2px 8px;border-radius:7px;font-style:normal;font-size:12px;line-height:1.5;font-weight:700;color:#5e3a10;background:rgba(192,122,42,.24)}#panel .sltag.none{color:#fff;background:#a8481a}`;document.head.appendChild(st);}

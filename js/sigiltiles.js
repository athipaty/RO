"use strict";
/* ================= sigil tiles: the monster and its name on one line (v2.3.665, owner request) =================
   In the bag, Storage, cart and market a sigil's tile shows only the monster's name (the picture and its tab already say
   it is a sigil; the card and the tooltip keep the whole name), and the letters shrink a little until it fits one line.
   The tile and its picture are the same size as every other item's (owner: "make the size the same as the other items");
   tiles in a grouped list (Storage, cart) are all the same width again. Looks only. */
const SGT={names:new Set(),g:null};
function sigilTileName(e){const it=ITEMS[e.id],n=itemName(e).replace(/ Sigil$/,'').replace(/^Radiant /,'').replace(/^The /,'').replace(/ the .+$/,'');
  const s=(it.radiant?'✦ ':'')+n;SGT.names.add(s);return s;}
function sigilTilesFit(){const L=[];for(const t of panel.querySelectorAll('.stile .tn')){const s=t.textContent;if(!SGT.names.has(s))continue;t.parentElement.classList.add('sgt');L.push([t,s]);}
  if(!L.length)return;const g=SGT.g||(SGT.g=document.createElement('canvas').getContext('2d')),ff=getComputedStyle(L[0][0]).fontFamily;g.font='700 20px '+ff;
  const W=L.map(([t])=>t.parentElement.clientWidth-3); // every width is read first, then all the sizes are set
  L.forEach(([t,s],i)=>{if(W[i]<20)return;const f=Math.min(12.5,Math.floor(W[i]/(g.measureText(s).width/20)*2)/2);const z=Math.max(9,f);t.style.fontSize=z+'px';
    const over=g.measureText(s).width/20*z/W[i];t.style.transform=over>1?`scaleX(${(1/over).toFixed(3)})`:''; /* a very long name in a narrow tile: slimmer letters, never a second line */});}
{const _rpSGT=refreshPanel;refreshPanel=function(){const r=_rpSGT.apply(this,arguments);try{if(!panel.hidden)sigilTilesFit();}catch(e){}return r;};}
{const _opSGT=openPanel;openPanel=function(){const r=_opSGT.apply(this,arguments);try{if(!panel.hidden)sigilTilesFit();}catch(e){}return r;};}
addEventListener('resize',()=>{if(!panel.hidden)try{sigilTilesFit();}catch(e){}});
{const st=document.createElement('style');st.textContent=`
#panel .stogrid:has(>.stile){display:grid!important;grid-template-columns:repeat(auto-fill,minmax(70px,1fr));gap:8px}#panel .stogrid:has(>.stile)>h4{grid-column:1/-1;margin:6px 0 0}
#panel .stile.sgt{min-width:0;padding-left:1px;padding-right:1px}#panel .stile.sgt .ico.img{background:none!important;border:0!important;box-shadow:none!important}
#panel .stile.sgt .tn{display:block;width:max-content;white-space:nowrap;word-break:normal;overflow:visible;max-width:none}`;document.head.appendChild(st);}

/* (v2.3.738, player request: "I cannot remember which sigil gives what") in Storage a sigil's tile also says what it
   gives: its first two bonuses, one a line, and how many more there are. The numbers come from bonusLabel (as on the card). */
const SGS={maxhp:['HP','HP'],maxsp:['SP','SP'],hppct:['HP','HP'],sppct:['SP','SP'],atkpct:['ATK','ATK'],matkpct:['MATK','MATK'],killhp:['HP/kill','HP/ฆ่า'],killsp:['SP/kill','SP/ฆ่า'],
  regen:['HP regen','ฟื้น HP'],spregen:['SP regen','ฟื้น SP'],leech:['Life steal','ดูดเลือด'],spleech:['SP/hit','SP ต่อที'],move:['Speed','เดินเร็ว'],aspd:['ASPD','ตีเร็ว'],cast:['Cast','เวลาร่าย'],
  dmgred:['Dmg taken','โดนตี'],dbl:['Double hit','ตีซ้ำ'],critdmg:['Crit dmg','แรงคริ'],pierce:['Pierce','เจาะเกราะ'],healpct:['Healing','ฮีล'],thorns:['Reflect','สะท้อน'],truestrike:['True hit','ไม่พลาด'],
  exp:['EXP','EXP'],gold:['Gold','ทอง'],ailres:['Ailments','กันสถานะ'],steady:['Steady','ร่ายนิ่ง'],stun:['Stun','มึน'],freeze:['Freeze','แช่แข็ง'],slow:['Slow','ช้า'],silence:['Silence','ใบ้'],wound:['Wound','บาดแผล'],
  res_fire:['Fire','โดนไฟ'],res_water:['Water','โดนน้ำ'],res_earth:['Earth','โดนดิน'],res_wind:['Wind','โดนลม'],
  vs_beast:['vs Beast','Beast'],vs_plant:['vs Plant','Plant'],vs_insect:['vs Insect','Insect'],vs_undead:['vs Undead','Undead'],vs_spirit:['vs Spirit','Spirit'],vs_construct:['vs Golem','Golem'],vs_fiend:['vs Fiend','Fiend']};
function sigTileStats(id){const it=ITEMS[id];if(!it||it.type!=='sigil'||!it.b)return '';const th=typeof LANG!=='undefined'&&LANG==='th',all=['str','agi','vit','int','dex','luk'],L=[];
  if(it.el)L.push(th?'ธาตุลม':'Wind hits');
  for(const [k,v] of Object.entries(it.b)){const full=typeof bonusLabel==='function'&&bonusLabel(k,v),n=full&&/[+−-]?\d[\d.,]*(?:%|\/s)?/.exec(full);
    const nm=SGS[k]?SGS[k][th?1:0]:k.replace(/^vs_/,'vs ').toUpperCase();L.push(`${nm} ${n?n[0]:'+'+fmt(v)}`);}
  const more=L.length-2+(it.bc?1:0);
  return `<span class="tst">${L.slice(0,2).map(s=>`<i><u>${esc(s)}</u></i>`).join('')}${more>0?`<i class="mo">${it.bc?'★ ':''}${th?`อีก ${more}`:`${more} more`}</i>`:''}</span>`;}
{const st=document.createElement('style');st.textContent=`
#panel .stile .tst{display:block;width:100%;margin-top:2px;padding-top:2px;border-top:1px solid rgba(120,80,30,.28);font-size:11.5px;line-height:1.3;color:#3a2410;font-weight:600;text-align:center}
#panel .stile .tst i{display:flex;justify-content:center;font-style:normal;white-space:nowrap}#panel .stile .tst u{flex:none;text-decoration:none}#panel .stile .tst .mo{color:#8a5a1a;font-size:11px}
#panel .stile:has(.tst){height:auto;justify-content:flex-start;padding-bottom:7px}#panel .stile:has(.tst)>*{flex:none}`;document.head.appendChild(st);}

// a long line gets slimmer letters, so its number is never cut off
function sigStatsFit(){const L=[...panel.querySelectorAll('.stile .tst u')];if(!L.length)return;const m=L.map(u=>[u,u.offsetWidth,u.parentElement.clientWidth]);for(const [u,w,W] of m)u.style.transform=W>20&&w>W?`scaleX(${(W/w).toFixed(3)})`:'';}
{const _f=sigilTilesFit;sigilTilesFit=function(){_f.apply(this,arguments);sigStatsFit();};}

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

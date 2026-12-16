"use strict";
/* ================= the Library's Map Sets page, compact (v2.3.462, user request: "make it fit but still the information") =================
   Each set is one card: its name, map, level and how many you wear; the 2- and 3-piece powers; then its three pieces side by
   side as tiles (picture, name, slot, how much of the materials you have). A tap on a tile opens that piece underneath: its
   stats, every material with have/need, and the gold. The lucky-forge note is said once at the top, not under every set.
   Forge → Map Sets (where you forge) keeps its full rows. */
const RCL={open:null};
// (v2.3.462, user request) the slot is a small sign in the tile's top-right corner instead of a word
const RCL_SHOE='<path d="M7 3h5v9l7 3a2 2 0 0 1 1 2v2H4V3z"/><path d="M4 16h16"/>';
function rclSlotBadge(type,label){const p=type==='shoes'?RCL_SHOE:(typeof TAB_ICON!=='undefined'&&TAB_ICON[type]);
  return p?`<span class="slb" title="${esc(label)}" aria-label="${esc(label)}"><svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg></span>`:`<span class="sl">${esc(label)}</span>`;}
PANEL_ACTS.rclopen=pid=>{RCL.open=RCL.open===pid?null:pid;sfx('click');refreshPanel();};
function rclSetHtml(s){const worn=rcWorn(s.id),zn=(()=>{const seen=new Set();return s.zones.map(z=>ZONES[z]&&ZONES[z].name||z).filter(n=>{const b=n.replace(/ B\d$/,'');if(seen.has(b))return false;seen.add(b);return true;});})();
  let h=`<div class="rcset" style="--rc:${s.mat[2]}"><div class="rchead"><b>${esc(s.mat[0].split(' ')[0])} ${rcT('set','ชุด')}</b><span>Lv ${s.lv}+ · ${zn.map(n=>`<span>${esc(n)}</span>`).join(', ')}</span><i class="${worn?'on':''}">${worn}/3</i></div>`+
    `<div class="rcpow"><div><b>2</b> ${esc(rcTwoTxt(s))}</div><div><b>3</b> ${esc(rcT(s.pow[2],s.pow[3]))}</div></div><div class="rcpcs">`;
  let detail='';
  for(const p of s.pieces){const pid=rcPid(s,p),pc=RC_PIECE[pid],[out,,mats,gold]=pc.r,it=ITEMS[out],on=RCL.open===pid,pct=Math.round(rcPieceReady(pid)*100);
    const slot=(FORGE_TYPES.find(t=>t[0]===it.type)||[0,it.type])[1];
    h+=`<button class="rcpc${on?' on':''}" data-act="rclopen" data-arg="${pid}" aria-expanded="${on}"><img src="${typeof itemIconURL==='function'?itemIconURL(out):''}" alt="">${rclSlotBadge(it.type,slot)}<span class="nm">${esc(it.name)}</span><span class="pb"><i style="width:${pct}%"></i></span></button>`;
    if(on){const need=Object.entries(mats).map(([id,k])=>{const have=haveN(id),tip=ITEMS[id].name;return `<span class="cmi ${have>=k?'ok':''}" data-item="${id}" title="${esc(tip)}" aria-label="${esc(tip+': '+Math.min(have,k)+' of '+k)}" tabindex="0"><img src="${typeof itemIconURL==='function'?itemIconURL(id):''}" alt=""><b>${Math.min(have,k)}/${k}</b></span>`;}).join('')+`<span class="cm ${P.gold>=gold?'ok':''}">${fmt(gold)} gold</span>`;
      const stats=(typeof itemDesc==='function'?itemDesc({id:out,s:[null]}):'').split(' · '+rcT('Set','ชุด')+' (')[0];
      detail=`<div class="rcdet"><div class="nm">${esc(it.name)} <span class="muted">· ${esc(slot)}</span></div><div class="ds">${stats.split(' · ').map(x=>`<span>${esc(x)}</span>`).join(' · ')}</div><div class="cms">${need}</div></div>`;}}
  return h+`</div>${detail}</div>`;}
{const _sh=rcSetHtml;rcSetHtml=function(s,ro){return ro?rclSetHtml(s):_sh.apply(this,arguments);};}
{const _ll=rcLibList;rcLibList=function(){const note=`<div class="ds rcluck">✨ ${rcT('Lucky forge: 18% of pieces get 2 sigil slots, 5% get 3. A set\'s prism (rare boss drop) adds a slot. Tap a piece for what it needs.','ตีโชคดี: 18% ได้ 2 ช่อง, 5% ได้ 3 ช่อง ปริซึมของชุด (ดรอปหายากจากบอส) เพิ่ม 1 ช่อง แตะชิ้นเพื่อดูวัตถุดิบ')}</div>`;return note+_ll.apply(this,arguments);};}
{const st=document.createElement('style');st.textContent=`
#panel .rcset{margin:8px 0;padding:8px 9px;border-radius:10px;background:rgba(0,0,0,.18);border:1px solid rgba(232,192,112,.35);border-left:4px solid var(--rc)}
#panel .rchead{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
#panel .rchead b{font-size:16px;color:var(--rc);filter:brightness(1.2)}
#panel .rchead span{font-size:12px;opacity:.75;flex:1;min-width:0}
#panel .rchead i{font-style:normal;font-size:12px;font-weight:800;padding:1px 7px;border-radius:8px;background:rgba(255,255,255,.08)}
#panel .rchead i.on{background:#3a7a2a;color:#fff}
#panel .rcpow{font-size:12.5px;line-height:1.35;margin:4px 0 6px}
#panel .rcpow b{display:inline-block;min-width:22px;color:#ffe27a}#panel .rcpow em{font-style:normal;font-weight:800;color:#ffe9a8}
#panel .rcpcs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
#panel .rcpc{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 3px 5px;margin:0;font:inherit;cursor:pointer;color:#3a2410;
  background:radial-gradient(ellipse at 50% 35%,#fff6dc,#f1dfb2 55%,#dcc08a);border:2px solid #8a5a2a;border-radius:9px;box-shadow:inset 0 1px 0 #fffaf0,0 2px 0 #2a1708}
#panel .rcpc.on{box-shadow:inset 0 1px 0 #fffaf0,0 0 0 3px #ffd060,0 2px 0 #2a1708}
#panel .rcpc img{width:40px;height:40px}
#panel .rcpc .nm{font-size:11px;font-weight:800;line-height:1.45;padding-top:1px;text-align:center;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#panel .rcpc{position:relative}#panel .rcpc .slb{position:absolute;top:4px;right:4px;width:22px;height:22px;border-radius:50%;background:#5a3412;box-shadow:0 0 0 1.5px #f6e2b4;display:flex;align-items:center;justify-content:center}#panel .rcpc .slb svg{width:14px;height:14px;fill:none;stroke:#ffe9a8;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
#panel .rcpc .sl{font-size:10px;color:#7a5428;font-weight:700}
#panel .rcpc .pb{width:80%;height:4px;border-radius:2px;background:rgba(90,52,18,.2);overflow:hidden}#panel .rcpc .pb i{display:block;height:100%;background:#2f8a3a}
#panel .rcdet{margin-top:6px;padding:7px 8px;border-radius:8px;background:rgba(255,255,255,.06)}
#panel .rcdet .nm{font-weight:800}#panel .rcdet .ds{font-size:12.5px}
#panel .rcdet .cms{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:5px}`;document.head.appendChild(st);}

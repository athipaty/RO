"use strict";
/* ================= auto-hunt for a computer (v2.3.687, user request) =================
   The ring of round choices around Auto is made for thumbs. On a computer now: a click on Auto (or its key) starts and
   stops the hunt at once, and "Set up" above it (or a right-click on Auto) opens one small window with every choice in
   sight: what to pick up, where to hunt, skills, and this area's monsters to go for first. It can stay open while you
   hunt and each change counts at once. Same choices, same saved fields as the ring (P.autoLoot, autoStay, autoSkill,
   autoFocus); phones keep the ring (js/controls.js asks adClick first). Loaded after js/deskplay.js. */
const AD={sig:''};
const adDesk=()=>!document.body.classList.contains('touchui');
const adKey=()=>typeof bmOn==='function'&&bmOn()?'0':keyName(keyOf('auto'));
const adEl=document.createElement('div');adEl.id='autoDesk';adEl.hidden=true;adEl.setAttribute('role','dialog');adEl.setAttribute('data-noi18n','');document.body.appendChild(adEl);
// a click on Auto: true when handled here (it was off, so start straight away)
function adClick(ev){if(!adDesk()||P.auto)return false;ev.stopImmediatePropagation();ev.preventDefault();autoKeyToggle();adDraw();return true;}
function adOpen(on){adEl.hidden=!on;const g=document.getElementById('adGear');if(g)g.setAttribute('aria-expanded',String(!!on));AD.sig='';if(on){adDraw();adPlace();}}
function adDraw(){if(adEl.hidden||!P)return;const f=afList(),ms=afZoneMobs(),all=P.autoLoot!==false,stay=!!P.autoStay,sk=P.autoSkill!==false;
  const sig=[P.auto,all,stay,sk,zoneId,f.join(),adKey()].join('|');if(sig===AD.sig)return;AD.sig=sig;const top=adEl.querySelector('.adM'),y=top?top.scrollTop:0;
  const seg=(k,name,on,a,b)=>`<div class="adR"><span class="adL">${name}</span><div class="adS" role="group" aria-label="${name}">${[[1,a],[0,b]].map(([v,[t,tip]])=>`<button type="button" data-k="${k}" data-v="${v}" class="${on===!!v?'on':''}" aria-pressed="${on===!!v}" title="${tip}">${t}</button>`).join('')}</div></div>`;
  adEl.setAttribute('aria-label',dpT('Auto-hunt','ล่าอัตโนมัติ'));
  adEl.innerHTML=`<div class="adT"><b>${dpT('Auto-hunt','ล่าอัตโนมัติ')}</b><button type="button" class="adX" data-k="x" aria-label="${dpT('Close','ปิด')}">✕</button></div>`+
    seg('loot',dpT('Pick up','เก็บของ'),all,[dpT('Everything','ทุกอย่าง'),dpT('All drops','ของที่ดรอปทั้งหมด')],[dpT('Valuable','ของมีค่า'),dpT('Gear, sigils, rare items and boss drops','อุปกรณ์ ตราประทับ ของหายาก และของจากบอส')])+
    seg('stay',dpT('Where','พื้นที่'),!stay,[dpT('Roam','เดินล่า'),dpT('Find monsters nearby','หามอนสเตอร์ใกล้ ๆ')],[dpT('Stay here','อยู่ตรงนี้'),dpT('Fight around this spot','สู้รอบ ๆ จุดนี้')])+
    seg('skill',dpT('Skills','สกิล'),sk,[dpT('Use','ใช้'),dpT('Uses your hotbar skills','ใช้สกิลบนแถบลัด')],[dpT('Off','ไม่ใช้'),dpT('Normal attacks only','โจมตีธรรมดาเท่านั้น')])+
    `<div class="adR adF"><span class="adL">${dpT('Hit first','ตีตัวนี้ก่อน')}</span><span class="adH">${f.length?`<button type="button" class="adC" data-k="any">${dpT('Clear','ล้าง')}</button>`:dpT('any monster','ตัวไหนก็ได้')}</span></div>`+
    `<div class="adM">${ms.map(m=>{const on=f.includes(m.id);return `<button type="button" data-k="mob" data-v="${m.id}" class="${on?'on':''}${m.boss?' boss':''}" aria-pressed="${on}" title="${esc(m.name)} · Lv ${m.lv}"><img src="${typeof mobPicURL==='function'?mobPicURL(m.id):''}" alt="${esc(m.name)}"><i>${m.lv}</i></button>`;}).join('')||`<span class="adH">${dpT('No monsters here.','ที่นี่ไม่มีมอนสเตอร์')}</span>`}</div>`+
    `<button type="button" class="adGo${P.auto?' stop':''}" data-k="go">${P.auto?dpT('■ Stop','■ หยุดล่า'):dpT('▶ Start','▶ เริ่มล่า')} <kbd>${esc(adKey())}</kbd></button>`;
  const m=adEl.querySelector('.adM');if(m)m.scrollTop=y;}
function adPlace(){if(adEl.hidden)return;if(!adDesk()||!running){adOpen(false);return;}const a=document.getElementById('dpAuto').getBoundingClientRect(),d=document.getElementById('dock').getBoundingClientRect(),w=adEl.offsetWidth;
  const x=Math.max(8,Math.min(innerWidth-w-8,a.left)),top=d.width&&x+w>d.left?Math.min(a.top-24,d.top):a.top-24;adEl.style.left=x+'px';adEl.style.bottom=Math.max(8,innerHeight-top+8)+'px';}
adEl.addEventListener('mousedown',ev=>ev.preventDefault()); // no button keeps the focus: Space stays the dodge
adEl.addEventListener('click',ev=>{ev.stopPropagation();const b=ev.target.closest('[data-k]');if(!b||!P)return;const k=b.dataset.k,v=b.dataset.v;sfx('click');
  if(k==='x'){adOpen(false);return;}
  if(k==='go'){if(P.dead)return;if(P.auto)document.getElementById('autoBtn').click();else autoKeyToggle();}
  else if(k==='loot')setAutoLoot(v==='1',true);
  else if(k==='stay'){P.autoStay=v==='0';AUTOSTAY.at=null;}
  else if(k==='skill')P.autoSkill=v==='1';
  else if(k==='any'){if(P.autoFocus)delete P.autoFocus[zoneId];}
  else if(k==='mob'){const f=afList().slice(),i=f.indexOf(v);if(i<0)f.push(v);else f.splice(i,1);P.autoFocus=P.autoFocus||{};if(f.length)P.autoFocus[zoneId]=f;else delete P.autoFocus[zoneId];}
  if(k!=='go')save();adDraw();});
addEventListener('contextmenu',ev=>{if(!adDesk()||!running||!P||!ev.target.closest||!ev.target.closest('#autoBtn'))return;ev.preventDefault();ev.stopImmediatePropagation();sfx('click');adOpen(adEl.hidden);},true);
addEventListener('keydown',ev=>{if(ev.key!=='Escape'||adEl.hidden||(ev.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)))return;ev.stopImmediatePropagation();adOpen(false);},true);
// deskplay.js makes #dpAuto a moment after loading: the "Set up" tab goes on top of it
setInterval(()=>{try{const a=document.getElementById('dpAuto');if(a&&!document.getElementById('adGear')){const g=document.createElement('button');g.type='button';g.id='adGear';g.setAttribute('data-noi18n','');g.setAttribute('aria-expanded','false');
      g.textContent=dpT('⚙ Set up','⚙ ตั้งค่า');g.title=dpT('Auto-hunt settings (or right-click Auto)','ตั้งค่าล่าอัตโนมัติ (หรือคลิกขวาที่ปุ่ม)');g.addEventListener('mousedown',ev=>ev.preventDefault());g.addEventListener('click',ev=>{ev.stopPropagation();sfx('click');adOpen(adEl.hidden);});a.appendChild(g);}
    adDraw();adPlace();}catch(e){}},300);
{const st=document.createElement('style');st.id='autoDeskCss';st.textContent=`
#adGear{position:absolute;left:0;right:0;bottom:calc(100% + 3px);height:20px;padding:0;border-radius:8px;border:1px solid rgba(255,255,255,.12);background:rgba(10,13,20,.62);color:#e9dcc0;font:600 10.5px/18px Inter,var(--ui,system-ui);white-space:nowrap;cursor:pointer}
#adGear:hover,#adGear[aria-expanded=true]{border-color:rgba(240,181,74,.75);color:#ffd77a}
#autoDesk{position:fixed;z-index:31;width:286px;box-sizing:border-box;padding:10px 12px 12px;border-radius:14px;background:rgba(14,18,26,.95);border:1px solid rgba(240,181,74,.4);box-shadow:0 10px 28px rgba(0,0,0,.5);color:var(--ink,#eee);font:500 13px Inter,var(--ui,system-ui)}
#autoDesk[hidden],body.touchui #autoDesk{display:none}
#autoDesk button{font:inherit;color:inherit;cursor:pointer}
#autoDesk .adT{display:flex;justify-content:space-between;align-items:center;font-size:14px;color:#ffd77a;margin-bottom:6px}#autoDesk .adX{border:0;background:none;width:26px;height:26px;opacity:.75}#autoDesk .adX:hover{opacity:1}
#autoDesk .adR{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:36px}#autoDesk .adL{color:#cdd3de}#autoDesk .adH{font-size:12px;color:var(--muted,#98a)}
#autoDesk .adS{display:flex;width:178px;border-radius:9px;overflow:hidden;border:1px solid rgba(255,255,255,.14)}#autoDesk .adS button{flex:1;border:0;background:rgba(255,255,255,.04);padding:5px 4px;font-size:12.5px;white-space:nowrap}
#autoDesk .adS button:hover{background:rgba(240,181,74,.14)}#autoDesk .adS button.on{background:#e8b04a;color:#2a1a04;font-weight:700}
#autoDesk .adC{border:0;background:none;color:#ffd77a;text-decoration:underline;padding:4px}
#autoDesk .adM{display:grid;grid-template-columns:repeat(6,1fr);gap:5px;max-height:134px;overflow-y:auto}#autoDesk .adM .adH{grid-column:1/-1}
#autoDesk .adM button{position:relative;padding:2px;aspect-ratio:1;border-radius:9px;border:1.5px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04)}#autoDesk .adM img{width:100%;height:100%;object-fit:contain;display:block}
#autoDesk .adM button:hover{border-color:rgba(240,181,74,.7)}#autoDesk .adM button.boss{border-color:rgba(232,90,74,.55)}#autoDesk .adM button.on{border-color:#ffd23a;background:rgba(255,200,80,.22);box-shadow:0 0 0 1px #ffd23a inset}
#autoDesk .adM i{position:absolute;right:3px;bottom:1px;font:700 10px Inter,sans-serif;text-shadow:0 1px 2px #000,0 0 2px #000}
#autoDesk .adGo{display:block;width:100%;margin-top:10px;height:36px;border:0;border-radius:10px;background:linear-gradient(#f6c660,#dd9a34);color:#2a1a04;font-weight:800;font-size:14px}#autoDesk .adGo.stop{background:linear-gradient(#e4685a,#b93a30);color:#fff}
#autoDesk kbd{margin-left:4px;padding:1px 6px;border-radius:5px;background:rgba(0,0,0,.22);font:700 11px Inter,sans-serif;color:inherit;border:0}`;document.head.appendChild(st);}

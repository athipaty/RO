"use strict";
/* ================= Auto-hunt: Focus (v2.3.614, user request: "auto mode, can we select the monster we most want to hit?") =================
   A fourth choice on the Auto card, under Roam / Stay here. It opens a small sheet with this area's monsters; tap the
   ones auto-hunt should go for first. While any are picked, auto-hunt takes the nearest picked monster in reach
   (the same reach and "Stay here" ring as before); when none of them is around, it fights the nearest monster as usual,
   so it never stands still. A monster that is hitting you is always fought first (afAttacker). Saved with the hero, per area (P.autoFocus = {zone: [monster ids]}). Changes only which
   monster is picked: no numbers change. */
const AF_REACH=650;
const afList=()=>{const f=P&&P.autoFocus&&P.autoFocus[zoneId];return Array.isArray(f)?f:[];};
// this area's monsters, bosses last (the same list the travel cards show)
function afZoneMobs(){const D=Z&&Z.D;if(!D)return [];
  const ms=[...new Set((D.mobs||[]).map(([m])=>m))].map(m=>MOBS[m]).filter(m=>m&&!m.world);
  return [...ms.filter(m=>!m.boss),...ms.filter(m=>m.boss)];}
function afPick(){const f=afList();if(!f.length)return null;
  const st=P.autoStay&&typeof AUTOSTAY!=='undefined'&&AUTOSTAY.z===zoneId?AUTOSTAY.at:null;
  let best=null,bd=AF_REACH;
  for(const m of mobs){if(m.dead||m.dying||!m.d||!f.includes(m.d.id))continue;if(st&&dist(m,st)>=AUTOSTAY_R+m.d.size)continue;
    const d=dist(m,P);if(d<bd){bd=d;best=m;}}
  return best;}
/* (user question: "what if a monster hits you first?") self-defence comes first: a monster you did not pick that is
   hitting you right now (chasing you, within its reach, struck in the last 2.5 s) is fought first, so the hero never
   walks off taking hits; when it is beaten, auto-hunt goes back to the picked monsters. */
function afAttacker(){let best=null,bd=1e9;
  for(const m of mobs){if(m.dead||m.dying||!m.d||m.state!=='chase'||!(now-(m.lunge||-99)<2.5))continue;
    const d=dist(m,P),reach=(m.d.range||0)+m.d.size+PR+28;if(d<=reach&&d<bd){bd=d;best=m;}}
  return best;}
// right after auto-hunt picks a new monster: if it is not a picked one and a picked one is in reach, go for that instead
{const _ahF=autoHunt;autoHunt=function(){const was=P&&P.target;const r=_ahF.apply(this,arguments);
  try{if(P&&P.auto&&!P.dead&&afList().length){const f=afList(),t=P.target,tOk=t&&!t.dead&&t.d;
      const a=afAttacker();
      if(a&&a!==t&&!f.includes(a.d.id)&&!(tOk&&!f.includes(t.d.id)&&now-(t.lunge||-99)<2.5)){P.target=a;P.queued=null;}
      else if(tOk&&t!==was&&!f.includes(t.d.id)&&t!==a){const m=afPick();if(m)P.target=m;}}}catch(e){}
  return r;};}

(()=>{const card=document.getElementById('autoPick');if(!card)return;
  const b=document.createElement('button');b.type='button';b.className='apOpt apFo';
  b.innerHTML='<b class="apI">🎯</b><span><b>Focus</b><i></i></span>';card.appendChild(b);
  const sync=()=>{const n=afList().length;b.classList.toggle('on',n>0);
    b.querySelector('span i').textContent=n?(n===1?'1 monster first':`${n} monsters first`):'Any monster';
    b.setAttribute('aria-label',n?`Focus: ${n} picked`:'Focus: any monster');};
  // under Roam / Stay here
  const place=()=>{const o=card.querySelector('.apSt')||card.querySelector('.apSk')||card.querySelector('.apOpt[data-loot="0"]');if(!o)return;
    const x=parseFloat(o.style.left),y=parseFloat(o.style.top);if(!isFinite(x)||!isFinite(y))return;
    b.style.left=x+'px';b.style.top=Math.min(innerHeight-31,y+58)+'px';};
  new MutationObserver(()=>{if(card.classList.contains('show'))requestAnimationFrame(()=>requestAnimationFrame(()=>{place();sync();}));}).observe(card,{attributes:true,attributeFilter:['class']});

  // the sheet: this area's monsters as pictures; a tap marks or unmarks one
  const sh=document.createElement('div');sh.id='afSheet';sh.hidden=true;sh.setAttribute('role','dialog');sh.setAttribute('aria-label','Focus: which monsters first?');
  document.body.appendChild(sh);
  const draw=()=>{const f=afList(),ms=afZoneMobs();
    sh.innerHTML=`<div class="afBox"><div class="afT">🎯 Hit these first</div><div class="afS">Tap the monsters auto-hunt should go for first. A monster that hits you is fought back first; when none of your picks are near, it fights the nearest one.</div>`+
      `<div class="afG">${ms.map(m=>`<button type="button" class="afM${f.includes(m.id)?' on':''}${m.boss?' boss':''}" data-id="${m.id}" aria-pressed="${f.includes(m.id)}">`+
        `<img src="${typeof mobPicURL==='function'?mobPicURL(m.id):''}" alt=""><b>${esc(m.name)}</b><i>Lv ${m.lv}${m.boss?' · boss':''}</i><u aria-hidden="true">✓</u></button>`).join('')||'<div class="afS">No monsters here.</div>'}</div>`+
      `<div class="afB"><button type="button" class="btn small" data-af="clear">Any monster</button><button type="button" class="btn small primary" data-af="done">Done</button></div></div>`;};
  const shut=()=>{sh.hidden=true;sync();if(typeof save==='function')save();
    // back to the Auto card, so the hunt can start straight away
    if(P&&!P.auto&&running)setTimeout(()=>{const a=document.getElementById('autoBtn');if(a)a.click();},60);};
  b.addEventListener('click',ev=>{ev.stopPropagation();if(!P)return;sfx('click');
    card.classList.remove('show');card.hidden=true;draw();sh.hidden=false;});
  sh.addEventListener('click',ev=>{ev.stopPropagation();
    const m=ev.target.closest('.afM');if(m){const id=m.dataset.id;P.autoFocus=P.autoFocus||{};const f=afList().slice(),i=f.indexOf(id);
      if(i<0)f.push(id);else f.splice(i,1);if(f.length)P.autoFocus[zoneId]=f;else delete P.autoFocus[zoneId];
      m.classList.toggle('on',i<0);m.setAttribute('aria-pressed',String(i<0));sfx('click');return;}
    const a=ev.target.closest('[data-af]');
    if(a&&a.dataset.af==='clear'){if(P.autoFocus)delete P.autoFocus[zoneId];sfx('click');shut();addLog('Auto-hunt fights the nearest monster.','l-sys');return;}
    if(a&&a.dataset.af==='done'){sfx('click');const n=afList().length;
      if(n)addLog(`Auto-hunt goes for ${afList().map(id=>MOBS[id]?MOBS[id].name:id).join(', ')} first.`,'l-sys');shut();return;}
    if(ev.target===sh)shut();});
  // a new area has its own list
  {const _ez=enterZone;enterZone=function(){const r=_ez.apply(this,arguments);try{sh.hidden=true;sync();}catch(e){}return r;};}
  const st=document.createElement('style');st.textContent=`
#afSheet{position:fixed;inset:0;z-index:60;background:rgba(6,8,14,.55);display:flex;align-items:center;justify-content:center;padding:14px}
#afSheet[hidden]{display:none}
#afSheet .afBox{width:min(420px,100%);max-height:calc(100dvh - 28px);overflow:auto;background:linear-gradient(#2a1d10,#1a120a);border:1.5px solid #c89a4a;border-radius:16px;
  box-shadow:0 10px 30px rgba(0,0,0,.6);padding:14px 14px 12px;color:#f3e6c8}
#afSheet .afT{font:900 17px var(--ui,system-ui);color:#ffd77a;margin-bottom:2px}
#afSheet .afS{font-size:12.5px;color:#cbb994;line-height:1.4;margin-bottom:10px}
#afSheet .afG{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:8px}
#afSheet .afM{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px 6px;border-radius:12px;cursor:pointer;
  background:rgba(255,255,255,.05);border:1.5px solid rgba(200,154,74,.35);color:inherit;font:inherit;min-height:44px}
#afSheet .afM img{width:52px;height:52px;object-fit:contain;image-rendering:auto}
#afSheet .afM b{font-size:12px;line-height:1.2;text-align:center}#afSheet .afM i{font-style:normal;font-size:11px;color:#bba77e}
#afSheet .afM.boss{border-color:rgba(232,90,74,.5)}
#afSheet .afM u{position:absolute;top:4px;right:5px;width:20px;height:20px;border-radius:50%;background:#3a2a14;border:1.5px solid #8a6a3a;color:transparent;
  text-decoration:none;font:900 12px/18px var(--ui,system-ui);text-align:center}
#afSheet .afM.on{background:rgba(255,200,80,.18);border-color:#ffd23a;box-shadow:0 0 0 1px #ffd23a inset}
#afSheet .afM.on u{background:#ffd23a;border-color:#ffd23a;color:#2a1a04}
#afSheet .afB{display:flex;justify-content:flex-end;gap:8px;margin-top:12px}#afSheet .afB .btn{min-height:40px;padding:0 16px}`;document.head.appendChild(st);
  sync();})();

if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('autoFocus');
if(typeof TH!=='undefined')Object.assign(TH,{'Focus':'เป้าหมาย','Any monster':'ตัวไหนก็ได้','1 monster first':'ตีตัวนี้ก่อน','🎯 Hit these first':'🎯 ตีพวกนี้ก่อน',
  'Tap the monsters auto-hunt should go for first. A monster that hits you is fought back first; when none of your picks are near, it fights the nearest one.':'แตะมอนสเตอร์ที่อยากให้ล่าอัตโนมัติตีก่อน ถ้ามีตัวอื่นมาตีเรา จะสู้กลับตัวนั้นก่อน ถ้าไม่มีตัวที่เลือกอยู่ใกล้ ๆ จะตีตัวที่ใกล้ที่สุดแทน',
  'Done':'เสร็จ','No monsters here.':'ที่นี่ไม่มีมอนสเตอร์','Auto-hunt fights the nearest monster.':'ล่าอัตโนมัติจะตีตัวที่ใกล้ที่สุด',
  'Focus: any monster':'เป้าหมาย: ตัวไหนก็ได้','Focus: which monsters first?':'เป้าหมาย: ตีตัวไหนก่อน?'});
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^(\d+) monsters first$/,(m,n)=>`ตีก่อน ${n} ตัว`],[/^Focus: (\d+) picked$/,(m,n)=>`เป้าหมาย: เลือก ${n} ตัว`],
  [/^Auto-hunt goes for (.+) first\.$/,(m,a)=>`ล่าอัตโนมัติจะตี ${a} ก่อน`]);

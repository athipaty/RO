"use strict";
/* ================= taming that works on a phone (v2.3.471, user request: "I cannot do it") =================
   Tested like a player: tap a Sproutling, open the bag, find the Taming Charm, tap Use. Three things went wrong:
   the hero kept hitting while the bag was open (the Sproutling died first), the bag covered the screen so the answer
   was never seen, and it only came as an English line in the log ("Get closer to the Hopper first.").
   1. A pink ♥ button (with the odds, e.g. 45%) floats over your target while your target can be tamed and
      you carry a charm and have no companion. One tap uses the charm, walking up to the monster first if needed.
   2. When a tameable target drops to 35% HP or less, the hero stops hitting it for a few seconds and says
      "Tap ♥ to tame!" over it, so it is not killed by accident. Each try restarts the wait; after 8 quiet seconds it fights on as before.
   3. Using the charm from the bag closes the bag, so you see what happens; if the monster is too far, the hero
      walks up to it and tries on arrival (the charm is only used up when it is actually thrown).
   5. (user: "when I close the pet window I cannot open it again") It only opened from a tap right on the small,
      hopping pet or by typing /pet. Now the menu has a Pet button (🐾 สัตว์เลี้ยง) and the pet is easier to tap.
   4. Every message is in Thai for Thai players, shown over the monster as well as in the log, and the companion
      window is in Thai too. */
const TMH={btn:null,walk:null,holdHint:0};
const tmTh=()=>typeof LANG!=='undefined'&&LANG==='th';
const tmName=m=>{const n=m&&m.d?m.d.name:'';return n;};
function tmOk(m){return !!(m&&!m.dead&&!m.dying&&!m.pvp&&m.d&&PETS[m.d.id]&&!m.d.boss&&!m.d.mini&&mobs.includes(m));}
function tmReady(){return !!(P&&!P.dead&&invFind('tamecharm')&&petRoom());} // (v2.3.824) room in the stable (js/petstable.js)
function tmChance(m){return .12+.6*(1-clamp(m.hp/m.d.hp,0,1));}
const TM_REACH=120;

// (4) the same rules as before, with Thai messages that also float over the monster
tameTry=function(){const m=P.target,th=tmTh();
  if(!petRoom()){addLog(th?`คอกสัตว์เลี้ยงเต็มแล้ว (${PET_MAX} ตัว) ปล่อยตัวใดตัวหนึ่งในหน้าต่างสัตว์เลี้ยง (/pet) ก่อนจึงจะเลี้ยงตัวใหม่ได้`:`Your stable is full (${PET_MAX} companions). Release one in the pet window (/pet) to tame another.`,'l-bad');floatT(P.x,P.y-50,th?'คอกเต็มแล้ว':'Stable is full','#ffb0d8',12);return false;}
  if(!m||m.dead||m.pvp||!m.d||!MOBS[m.d.id]){addLog(th?'แตะเลือกมอนสเตอร์ที่จะเลี้ยงก่อน แล้วค่อยใช้ Taming Charm':'Target a monster first, then use the Taming Charm.','l-bad');floatT(P.x,P.y-50,th?'เลือกมอนสเตอร์ก่อน':'Pick a monster first','#ffb0d8',12);return false;}
  if(!PETS[m.d.id]||m.d.boss||m.d.mini){addLog(th?`${m.d.name} เลี้ยงไม่ได้ ดูชนิดที่เลี้ยงได้ในหน้าต่างสัตว์เลี้ยง`:`A ${m.d.name} can't be tamed.`,'l-bad');floatT(m.x,m.y-46,th?'ตัวนี้เลี้ยงไม่ได้':"Can't be tamed",'#ffb0d8',12);return false;}
  if(dist(P,m)>140){TMH.walk=m;P.path=[];pathTo(m.x,m.y,true);floatT(P.x,P.y-50,th?'เดินเข้าไปใกล้…':'Getting closer…','#ffb0d8',12);return false;}
  const frac=clamp(m.hp/m.d.hp,0,1),chance=.12+.6*(1-frac);m._tmHold=now;
  fx.push({k:'ring',x:m.x,y:m.y,r:30,col:'#ff9ad0',t0:now,dur:.6});
  if(Math.random()<chance){
    const rest=petAdd({k:m.d.id,name:'',happy:70,out:true});
    fx.push({k:'lvl',x:m.x,y:m.y-30,t0:now,dur:1.8,txt:th?'♥ เลี้ยงสำเร็จ!':'♥ TAMED',col:'#ff9ad0'});sfx('jobup');
    if(rest)addLog(th?`${m.d.name} ยอมเป็นสัตว์เลี้ยงของคุณแล้ว! มันพักอยู่ในคอก กดสลับได้ในหน้าต่างสัตว์เลี้ยง (/pet)`:`The ${m.d.name} takes a liking to you! It rests in your stable: swap to it in the pet window (/pet).`,'l-rare');
    else addLog(th?`${m.d.name} ยอมเป็นสัตว์เลี้ยงของคุณแล้ว! แตะที่มันเพื่อตั้งชื่อ`:`The ${m.d.name} takes a liking to you and becomes your companion! Tap it to name it.`,'l-rare');
    if(P.target===m)P.target=null;S=computeStats();save();
  } else {floatT(m.x,m.y-40,th?'ยังไม่ยอม…':'Not yet…','#ffb0d8',13);sfx('click');
    addLog(th?`${m.d.name} ยังไม่ยอมไว้ใจคุณ (โอกาส ${Math.round(chance*100)}%) ตีให้อ่อนแรงลงอีกแล้วลองใหม่`:`The ${m.d.name} isn't ready to trust you yet (${Math.round(chance*100)}% chance). Wear it down more and try again.`);}
  TMH.walk=null;return true;};

// (3) from the bag: close it first so the answer is seen
{const _uiTM=useItem;useItem=function(id){if(id==='tamecharm'&&typeof panelKind!=='undefined'&&panelKind&&typeof closePanel==='function')closePanel();return _uiTM.apply(this,arguments);};}
function tmUse(){if(!tmReady())return;const m=P.target;if(!tmOk(m)){tameTry();return;}
  if(dist(P,m)>TM_REACH){TMH.walk=m;P.path=[];pathTo(m.x,m.y,true);return;}
  useItem('tamecharm');}

// (2) don't kill a worn-down tameable target by accident
{const _baTM=basicAttack;basicAttack=function(t){
  if(tmReady()&&!petCount()&&tmOk(t)&&t.hp/t.d.hp<=.35){if(!t._tmHold)t._tmHold=now;
    if(now-t._tmHold<8){if(now>TMH.holdHint){TMH.holdHint=now+2;floatT(t.x,t.y-46,tmTh()?'แตะ ♥ เพื่อเลี้ยง!':'Tap ♥ to tame!','#ff9ad0',13);}P.atkT=.25;return;}}
  return _baTM.apply(this,arguments);};}

// (1) the ♥ button, and walking up to throw the charm
function tmBtn(){if(TMH.btn)return TMH.btn;const b=TMH.btn=document.createElement('button');b.type='button';b.id='tameBtn';b.hidden=true;
  b.innerHTML='<span class="h">♥</span><span class="p"></span>';b.setAttribute('aria-label','Use a Taming Charm');
  b.addEventListener('click',ev=>{ev.stopPropagation();tmUse();});b.addEventListener('pointerdown',ev=>ev.stopPropagation());document.body.appendChild(b);return b;}
function tmTick(){const b=tmBtn(),m=P&&P.target,show=!!(tmReady()&&tmOk(m)&&!petHave(m.d.id)&&dist(P,m)<520&&!(typeof panelKind!=='undefined'&&panelKind));
  if(TMH.walk){const w=TMH.walk;if(!tmOk(w)||P.target!==w||!tmReady())TMH.walk=null;else if(dist(P,w)<=TM_REACH){TMH.walk=null;P.path=[];useItem('tamecharm');}}
  if(b.hidden!==!show)b.hidden=!show;if(!show)return;
  const pc=Math.round(tmChance(m)*100)+'%',pe=b.querySelector('.p');if(pe.textContent!==pc)pe.textContent=pc;
  b.classList.toggle('good',m.hp/m.d.hp<=.35);
  tmPlace();}
// it floats over the monster's head (kept on the screen), so it is clear what it is for
function tmPlace(){const b=TMH.btn,m=P&&P.target;if(!b||b.hidden||!m)return;const q=proj(m.x,m.y),z=viewZoom(),cr=document.getElementById('cv').getBoundingClientRect();
  const sx=cr.left+(q.x-camX)*z,sy=cr.top+(q.y-camY)*z-(m.d.size||14)*z*2.2-70;
  const x=Math.max(8,Math.min(innerWidth-70,Math.round(sx-31))),y=Math.max(70,Math.min(innerHeight-200,Math.round(sy)));
  b.style.left=x+'px';b.style.top=y+'px';}
setInterval(()=>{try{tmTick();}catch(e){}},150);
{const _dfTM=drawFx;drawFx=function(){const r=_dfTM.apply(this,arguments);try{tmPlace();}catch(e){}return r;};}
{const st=document.createElement('style');st.textContent=`
#tameBtn{position:fixed;left:0;top:0;z-index:12;width:62px;height:62px;border-radius:50%;border:2px solid #ffd2e8;cursor:pointer;
  background:radial-gradient(circle at 35% 30%,#ffb8da,#e0508f 70%);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;
  box-shadow:0 4px 0 #8a2052,0 0 16px rgba(255,120,180,.55);font:800 12px/1.1 var(--ui,sans-serif);padding:0}
#tameBtn[hidden]{display:none}
#tameBtn::after{content:'';position:absolute;bottom:-9px;left:50%;margin-left:-7px;border:7px solid transparent;border-bottom:0;border-top-color:#e0508f}
#tameBtn .h{font-size:24px;line-height:1}#tameBtn .p{margin-top:2px;text-shadow:0 1px 2px rgba(0,0,0,.5)}
#tameBtn.good{animation:tmPulse .9s ease-in-out infinite}
@keyframes tmPulse{0%,100%{box-shadow:0 4px 0 #8a2052,0 0 0 0 rgba(255,140,200,.8)}50%{box-shadow:0 4px 0 #8a2052,0 0 0 10px rgba(255,140,200,0)}}`;document.head.appendChild(st);}

// the companion window in Thai
if(typeof TH!=='undefined')Object.assign(TH,{'Send to rest':'ให้ไปพัก','Call it':'เรียกมา','Release':'ปล่อย','Rename':'ตั้งชื่อ','Companion':'สัตว์เลี้ยง',
  'Monsters you can tame':'มอนสเตอร์ที่เลี้ยงได้','Give it a name':'ตั้งชื่อให้มัน','Use a Taming Charm':'ใช้ Taming Charm'});
if(typeof TH_PAT!=='undefined')TH_PAT.unshift(
  [/^(.+) · following you$/,'$1 · กำลังตามคุณ'],[/^(.+) · resting$/,'$1 · กำลังพัก'],
  [/^Happiness · Delighted$/,'ความสุข · มีความสุขมาก'],[/^Happiness · Happy$/,'ความสุข · มีความสุข'],[/^Happiness · Peckish$/,'ความสุข · เริ่มหิว'],[/^Happiness · Starving$/,'ความสุข · หิวมาก'],
  [/^Bonus while out and happy \((\d+)\+\):$/,'โบนัสเมื่อออกมาด้วยและมีความสุข ($1+):'],[/^\. Happiness slowly drops while it's out; Pet Snacks \(General Store\) raise it\.$/,' ความสุขจะลดลงช้า ๆ ขณะออกมาด้วย ให้ Pet Snack (ร้านค้าทั่วไป) เพื่อเพิ่มความสุข'],
  [/^Feed a Pet Snack \((\d+)\)$/,'ให้ Pet Snack ($1)'],[/^Really release (.+)\?$/,'ปล่อย $1 จริงไหม?'],
  [/^You have no companion yet\. Buy a $/,'คุณยังไม่มีสัตว์เลี้ยง ซื้อ '],[/^ at the General Store, wear down a tameable monster, then use the charm on it\.$/,' ที่ร้านค้าทั่วไป ตีมอนสเตอร์ที่เลี้ยงได้ให้อ่อนแรง แล้วใช้ชาร์มกับมัน']);

// (5) a Pet button in the menu
{const menu=document.getElementById('menu');if(menu&&!document.getElementById('mPet')){const th=tmTh(),b=document.createElement('button');b.className='dk';b.id='mPet';b.type='button';
  b.title=th?'สัตว์เลี้ยง':'Companion';b.innerHTML=`<i>♥</i><span>${th?'สัตว์เลี้ยง':'Pet'}</span>`;
  b.addEventListener('click',()=>{sfx('click');const d=document.getElementById('dock');if(d)d.classList.remove('open');togglePanel('pet');});
  const it=menu.querySelector('.dk[data-open="items"]');if(it)it.insertAdjacentElement('afterend',b);else menu.appendChild(b);}}

// (6) user: "add each pet's ability somewhere so the player can study it": a pet guide in the pet window, for everyone,
// with what the bonus does in plain words, where each one lives and its level; your own pet is marked
const TMG_WHAT={vit:['Max HP up, take hits better','เลือดสูงขึ้น ทนขึ้น'],agi:['Attack faster, dodge more','ตีเร็วขึ้น หลบได้มากขึ้น'],dex:['Hit more often, cast faster','ตีโดนแม่นขึ้น ร่ายเวทเร็วขึ้น'],
  str:['More melee damage','ตีกายภาพแรงขึ้น'],flee:['Dodge more attacks','หลบการโจมตีได้มากขึ้น'],int:['Stronger magic, more SP','เวทแรงขึ้น SP มากขึ้น'],
  crit:['More critical hits','ติดคริติคอลบ่อยขึ้น'],def:['Take less damage','โดนตีเจ็บน้อยลง'],maxsp:['More SP for skills','SP มากขึ้น ใช้สกิลได้นานขึ้น']};
// (v2.3.827, owner request) the helping move of each kind: its name, what it does and how often. The numbers are those of
// useMove() in js/petlife.js at pet Lv 1 and Lv 10: change them there and they change here (tests/petmoves.test.js plays them)
const TMG_POW=lv=>1+(lv-1)*.08,tmPair=(a,b,u)=>a===b?`${a}${u}`:`${a}\u2060–\u2060${b}${u}`;
const tmCd=M=>tmPair(Math.round(M.cd*.64),M.cd,"");  // pet Lv 10 to Lv 1
const TMG_MOVE={
  hit:M=>{const a=[1,10].map(l=>Math.round(M.k*TMG_POW(l)*100)),n=tmPair(a[0],a[1],'%');return[`Strikes your target for ${n} of your ATK`,`ช่วยตีเป้าหมาย ${n} ของ ATK คุณ`];},
  frost:M=>{const a=[1,10].map(l=>Math.round(M.k*TMG_POW(l)*100)),n=tmPair(a[0],a[1],'%');return[`Hits for ${n} of your ATK and slows for 2.1–3 s`,`ตี ${n} ของ ATK คุณ และทำให้ช้าลง 2.1–3 วิ`];},
  slow:()=>['Slows your target for 2.7–4 s','ทำให้เป้าหมายช้าลง 2.7–4 วิ'],
  heal:()=>['Heals 4–7% HP when you are at 70% or less','ฟื้น HP 4–7% เมื่อ HP เหลือไม่เกิน 70%'],
  sp:()=>['Gives 5–9% SP when you are at 60% or less','ฟื้น SP 5–9% เมื่อ SP เหลือไม่เกิน 60%'],
  howl:()=>['ATK +4–7% for 6–10 s in a fight','เพิ่ม ATK 4–7% นาน 6–10 วิ ตอนสู้'],
  shell:()=>['DEF +6–10 for 6 s in a fight, at half HP or less','เพิ่ม DEF 6–10 นาน 6 วิ ตอนสู้ เมื่อ HP เหลือไม่เกินครึ่ง'],
  fetch:()=>['Brings loot lying near you to your bag','เก็บของที่ตกใกล้ ๆ มาให้']};
function tmMove(k){const M=window.PL_MOVE&&PL_MOVE[k],f=M&&TMG_MOVE[M.kind];if(!f)return'';const th=tmTh(),t=f(M);
  const ev=th?`ทุก ${tmCd(M)} วิ`:`every ${tmCd(M)} s`;return `<span class="tmgm" style="--c:${M.col}"><b>✦ ${esc(th?M.th:M.n)}</b><small>${th?t[1]:t[0]} <u>${ev}</u></small></span>`;}
function tmGuide(){const th=tmTh(),mine=k=>petHave(k);
  const where=k=>{const z=Object.values(ZONES).filter(z=>(z.mobs||[]).some(e=>e[0]===k&&!e[2]));return z.length?z.map(z=>z.name).slice(0,2).join(', '):'—';};
  return `<h3>${th?'คู่มือสัตว์เลี้ยง':'Pet guide'}</h3><div class="sub">${th?'สัตว์เลี้ยงให้โบนัสและใช้ท่า ✦ เองเมื่อออกมาด้วยและมีความสุข 50 ขึ้นไป ท่าแรงและถี่ขึ้นตามเลเวลสัตว์ (Lv 1–10) พาเดินได้ทีละตัว เก็บในคอกได้รวม 5 ตัว':'A pet gives its bonus and uses its ✦ move by itself while it is out and happy (50+). Moves get stronger and quicker as the pet levels up (Lv 1–10). One walks with you; your stable keeps five in all.'}</div><div class="tmg">`+
    Object.entries(PETS).map(([k,v])=>{const d=MOBS[k],ws=Object.keys(v.b).map(st=>TMG_WHAT[st]||['','']),w=[0,1].map(i=>ws.map(x=>x[i]).join(' · '));
      return `<div class="tmgc${mine(k)?' me':''}"><i style="background:${d.col}"></i><div><b>${esc(d.name)}</b>${mine(k)?`<em>${th?'ของคุณ':'yours'}</em>`:''}<span class="tmgb">${v.txt}</span>`+
        `<small>${th?w[1]:w[0]}</small></div>${tmMove(k)}<small class="tmgw">📍 ${esc(where(k))} · Lv\u00a0${d.lv}</small></div>`;}).join('')+`</div>`+
    `<div class="sub">${th?'วิธีเลี้ยง: ซื้อ Taming Charm ที่ร้านค้าทั่วไป ตีมอนสเตอร์ให้เลือดเหลือน้อย แล้วแตะปุ่ม ♥ ที่ลอยอยู่เหนือมัน ยิ่งเลือดน้อย โอกาสยิ่งสูง':'How: buy a Taming Charm at the General Store, wear a monster down, then tap the ♥ over it. The weaker it is, the better the odds.'}</div>`;}
{const _pp=PANELS.pet;PANELS.pet=function(){let h=_pp.apply(this,arguments);
  if(!(P.pet&&petOk(P.pet)))h=h.replace(/<h3>Monsters you can tame<\/h3><div class="dv">[\s\S]*<\/div>$/,'');return h+tmGuide();};}
{const st=document.createElement('style');st.textContent=`
.tmg{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0 8px}
.tmgc{display:flex;flex-wrap:wrap;align-content:flex-start;gap:4px 8px;align-items:flex-start;padding:7px 8px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}
.tmgc.me{border-color:#ff9ad0;background:rgba(255,154,208,.12)}
.tmgc>i{flex:none;width:16px;height:16px;border-radius:50%;margin-top:2px;box-shadow:inset 0 -3px 0 rgba(0,0,0,.25)}
.tmgc>div{flex:1 1 0;display:flex;flex-direction:column;min-width:0;line-height:1.25}
.tmgc b{font-size:13px}.tmgc em{font-style:normal;font-size:10px;color:#ff9ad0;margin-left:4px}
.tmgb{color:#ffd76a;font-weight:700;font-size:12px}.tmgc small{font-size:11px;opacity:.85}.tmgc .tmgw{opacity:.65}
.tmgc .tmgw{flex:1 0 100%}.tmgm{flex:1 0 100%;box-sizing:border-box;margin-top:2px;padding:3px 6px 4px;border-left:3px solid var(--c);border-radius:0 7px 7px 0;background:rgba(0,0,0,.2)}.tmgc .tmgm b{display:block;font-size:12px;color:var(--c)}.tmgm small{display:block}.tmgm u{display:block;text-decoration:none;opacity:.75;white-space:nowrap}
@media (max-width:360px){.tmg{grid-template-columns:1fr}}`;document.head.appendChild(st);}

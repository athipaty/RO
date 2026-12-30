"use strict";
/* ================= keeping players coming back (v2.1.0, user request) =================
   1. Welcome-back gift: a hero who has been away 3 days or more finds a 🎁 pill at the top on return (never a card that
      blocks the screen). It pays gold and tonics for their level and a +25% EXP Daily Blessing that is longer the
      longer they were away (2 h at 3 days, up to 6 h), so they catch up with friends who kept playing.
      P.lastSeen is stamped while you play; P.wbGift holds the waiting gift {days}.
   2. Friends window (☰ → Friends): the friends list that only lived in /friend and /friends as chat commands, with
      green/grey online dots (asked from the server every 30 s while open), the region and level of friends in your
      channel, Whisper, Party invite and Remove, and a box to add someone by name.
   (3. the weekly grand prize for finishing all four weekly goals lives in js/today.js) */
const rtTh=()=>typeof LANG!=='undefined'&&LANG==='th';
const WB_DAYS=3;
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('lastSeen','wbGift');

/* ---- 1. welcome back ---- */
function wbReward(days){const d=Math.min(14,days),L=P.lv;
  return {gold:Math.round((L*120+300)*Math.min(7,d)/10)*10,pot:L>=60?'crimson':L>=25?'orange':'red',n:L>=60?6:10,bless:Math.min(360,60+20*d)};}
{const _swRT=startWith;startWith=function(data){const r=_swRT.apply(this,arguments);
  try{if(data&&P){const last=+P.lastSeen||0,days=last?Math.floor((Date.now()-last)/864e5):0;
      if(days>=WB_DAYS&&!P.wbGift){P.wbGift={days};addLog(rtTh()?`ยินดีต้อนรับกลับ! คุณหายไป ${days} วัน มีของขวัญรออยู่ด้านบน`:`Welcome back! You were away ${days} days. A gift is waiting at the top of the screen.`,'l-rare');}}
    if(P){P.lastSeen=Date.now();save();}}catch(e){}return r;};}
setInterval(()=>{try{if(P&&running)P.lastSeen=Date.now();}catch(e){}},30000);
function wbClaim(){const g=P&&P.wbGift;if(!g)return;const r=wbReward(g.days|0);P.wbGift=null;P.gold+=r.gold;giveItem(r.pot,r.n,true);
  if(typeof dgBless==='function')dgBless(r.bless);sfx('fanfare');fx.push({k:'lvpillar',x:P.x,y:P.y,t0:now,dur:1.6});
  const hrs=r.bless>=60?(r.bless/60).toFixed(r.bless%60?1:0):'';
  addLog(rtTh()?`ของขวัญต้อนรับกลับ: ${fmt(r.gold)} โกลด์, ${ITEMS[r.pot].name} ×${r.n} และพรรายวัน EXP +25% ${hrs} ชั่วโมง`:
    `Welcome-back gift: ${fmt(r.gold)} gold, ${ITEMS[r.pot].name} ×${r.n} and the Daily Blessing (+25% EXP) for ${hrs} hours.`,'l-rare');
  save();backPill();if(typeof refreshPanel==='function'&&panelKind)refreshPanel();}
PANEL_ACTS.wbclaim=()=>wbClaim();
function backPill(){let el=document.getElementById('backPill');const on=!!(P&&running&&P.wbGift);document.body.classList.toggle('wbgift',on);
  if(!on){if(el)el.hidden=true;return;}
  if(!el){el=document.createElement('button');el.id='backPill';el.type='button';document.body.appendChild(el);el.addEventListener('click',ev=>{ev.stopPropagation();wbClaim();});}
  const small=document.body.classList.contains('touchui'),t=rtTh()?(small?'🎁 รับของขวัญ':'🎁 ของขวัญต้อนรับกลับ · แตะเพื่อรับ'):small?'🎁 Claim gift':'🎁 Welcome back! Tap for your gift';{const ui=typeof UIC!=='undefined'&&UIC.on,v=ui?t.replace(/^(🎁|🎉) /,''):t;if(el.classList.contains('uig')!==ui)el.classList.toggle('uig',ui);if(el.textContent!==v)el.textContent=v;}el.hidden=false;
  let top='';if(innerHeight>innerWidth&&document.body.classList.contains('touchui')){let b=0;for(const id of ['hud','minibox','goalChip']){const e=document.getElementById(id);if(e&&e.getClientRects().length)b=Math.max(b,e.getBoundingClientRect().bottom);}top=Math.round(b+8)+'px';}
  if(el.style.top!==top)el.style.top=top;}
setInterval(()=>{try{backPill();}catch(e){}},1000);

/* ---- 2. friends window ---- */
const FR={on:null,at:0,wait:false,arm:null};
function frAsk(){if(!P||!P.friends||!P.friends.length)return;if(!(typeof SOCK!=='undefined'&&SOCK&&SOCK.connected))return;FR.wait=true;FR.at=Date.now();SOCK.emit('friends',{names:P.friends});}
// the server's answer fills the dots instead of writing a log line when the window asked (js/social.js calls frGot)
function frGot(m){if(!FR.wait)return false;FR.wait=false;FR.on=new Set((Array.isArray(m&&m.online)?m.online:[]).map(n=>String(n).toLowerCase()));if(panelKind==='friends')refreshPanel();return true;}
const frHere=name=>{if(typeof NET==='undefined')return null;for(const o of NET.others.values())if((o.n||'').toLowerCase()===name.toLowerCase())return o;return null;};
PANELS.friends=()=>{const th=rtTh(),list=P.friends||[];
  let h=`<h2>${th?'เพื่อน':'Friends'}</h2><div class="sub">${th?`${list.length}/50 คน · เห็นเมื่อเพื่อนออนไลน์`:`${list.length}/50 · see who is online`}</div>`;
  h+=`<div class="fradd"><input id="frName" maxlength="16" placeholder="${th?'ชื่อเพื่อน':'Friend\'s name'}" autocomplete="off"><button class="btn small" data-act="fradd">${th?'เพิ่ม':'Add'}</button></div>`;
  if(!list.length)return h+`<p class="muted">${th?'ยังไม่มีเพื่อน เพิ่มชื่อด้านบน หรือแตะตัวผู้เล่นแล้วกดเพิ่มเพื่อน':'No friends yet. Add a name above, or tap a player and choose Add friend.'}</p>`;
  const rows=list.map(n=>{const here=frHere(n),on=!!here||(FR.on?FR.on.has(n.toLowerCase()):null);return {n,here,on};}).sort((a,b)=>(b.on===true)-(a.on===true)||a.n.localeCompare(b.n));
  for(const {n,here,on} of rows){const st=on===true?(th?'ออนไลน์':'Online'):on===false?(th?'ออฟไลน์':'Offline'):(th?'กำลังตรวจ…':'Checking…');
    const info=here?`${CLASSES[here.cls]?CLASSES[here.cls].name:''} Lv ${here.lv||1} · ${ZONES[here.z]?ZONES[here.z].name:''}`:'';
    h+=`<div class="row frrow"><span class="frdot ${on===true?'on':on===false?'off':''}"></span><div class="grow"><div class="nm">${esc(n)}</div><div class="ds">${st}${info?' · '+esc(info):''}</div></div>`+
      (on===true?`<button class="btn small" data-act="frwhisper" data-arg="${esc(n)}">${th?'กระซิบ':'Whisper'}</button>`:'')+
      (here?`<button class="btn small" data-act="frinvite" data-arg="${esc(n)}">${th?'ชวน':'Invite'}</button>`:'')+
      `<button class="btn small" data-act="frdel" data-arg="${esc(n)}">${FR.arm===n?(th?'แน่ใจ?':'Sure?'):(th?'ลบ':'Remove')}</button></div>`;}
  return h;};
PANEL_ACTS.fradd=()=>{const i=document.getElementById('frName'),n=i&&i.value.trim();if(!n)return;if(n.toLowerCase()===String(P.name).toLowerCase()){addLog(rtTh()?'เพิ่มตัวเองเป็นเพื่อนไม่ได้':'You cannot add yourself.','l-bad');return;}
  friendToggle(n,true);FR.on=null;frAsk();refreshPanel();};
PANEL_ACTS.frdel=n=>{if(FR.arm!==n){FR.arm=n;refreshPanel();return;}FR.arm=null;friendToggle(n,false);refreshPanel();};
PANEL_ACTS.frwhisper=n=>{closePanel();openChat();$('#chatIn').value=`/w ${n} `;};
PANEL_ACTS.frinvite=n=>{if(typeof invite==='function')invite(n);sfx('click');};
{const _opFR=openPanel;openPanel=function(kind){const r=_opFR.apply(this,arguments);try{if(kind==='friends'){FR.arm=null;frAsk();}}catch(e){}return r;};}
setInterval(()=>{try{if(panelKind==='friends'&&Date.now()-FR.at>30000)frAsk();}catch(e){}},5000);
{const menu=document.getElementById('menu');if(menu&&!document.getElementById('mFriends')){const b=document.createElement('button');b.className='dk';b.id='mFriends';b.title='Friends: who is online';b.innerHTML='<i>👥</i><span>Friends</span>';
  b.addEventListener('click',()=>{sfx('click');togglePanel('friends');});const t=document.getElementById('mRanks')||document.getElementById('mToday');if(t)t.insertAdjacentElement('afterend',b);else menu.insertBefore(b,menu.firstChild);}}

{const st=document.createElement('style');st.textContent=`
#backPill{position:fixed;left:50%;transform:translateX(-50%);top:max(56px,calc(env(safe-area-inset-top) + 50px));z-index:8;padding:5px 14px;border-radius:999px;border:1px solid #f0c060;
  background:linear-gradient(180deg,#3a2c12,#241a0a);color:#ffe2a0;font:700 13px var(--ui,sans-serif);cursor:pointer;animation:giftBob 2s ease-in-out infinite}
#backPill[hidden]{display:none}body.wbgift #giftPill{display:none!important}body.npcopen #backPill,body.newbie #backPill{display:none}
#panel .fradd{display:flex;gap:8px;margin:6px 0 8px}#panel .fradd input{flex:1;min-width:0;padding:6px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.3);color:inherit;font:inherit}
#panel .frrow .btn{margin-left:4px}.frdot{flex:none;width:12px;height:12px;border-radius:50%;background:#6a7280;margin:0 6px 0 4px}.frdot.on{background:#4ad66a;box-shadow:0 0 8px #4ad66a}.frdot.off{background:#555b66}`;document.head.appendChild(st);}

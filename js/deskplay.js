"use strict";
/* ================= computers: what you fight with sits together, the rest folds away (v2.3.686, owner request) =================
   Every button, key and card on a computer screen was tried; this file is what came out of it. Phones are not touched.
   1. HP and SP also show right above the skill bar, so your eyes stay in one place (the status card stays as it was).
   2. The menu keeps the seven windows opened most, with names and keys; the "Menu" button opens the others above them.
   3. Auto-hunt is a big button at the end of the skill bar and glows while it is on.
   4. Points not spent yet are buttons on the status card that open the right window.
   5. Keys for what had none: Today T, Friends F, Ranks L, Pet Y, Equipment U, sound N, clear screen V (Settings > Keys
      changes them). Esc with nothing open opens the menu.
   6. The small map and the chat fold with a "−" (remembered). V hides everything but the fight; a chat line brings the
      chat back for a moment. Gift buttons wait until a fight is over. */
const DP={open:false,clean:false,sig:'',fight:0,chatT:0};
const dpOn=()=>!document.body.classList.contains('touchui');
const dpT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
const DP_MAIN=['items','equip','skills','status','quests','worldmap','mToday'],DP_MORE=['mBook','mFriends','guild','mRanks','mPet','mAch','emote','mRide','mRoom','mShot','mSound','mFull','settings','adminBtn','dpClean','mExit'];
const DP_KEYS={today:['t','Today','mToday'],friends:['f','Friends','mFriends'],ranks:['l','Ranks','mRanks'],pet:['y','Pet','mPet'],equip:['u','Equipment','equip'],
  sound:['n','Music and sound on / off',''],clean:['v','Clear screen on / off','dpClean'],rows:['-','Extra skill rows on / off',''],battle:['=','Battle mode (/bm) on / off','']};
const dpBtn=id=>document.getElementById(id)||document.querySelector(`#menu .dk[data-open="${id}"]`);
if(typeof KEY_ACTIONS!=='undefined'){for(const [a,[k,n]] of Object.entries(DP_KEYS))if(!KEY_ACTIONS.some(x=>x[0]===a))KEY_ACTIONS.push([a,k,n]);if(typeof rebuildKeys==='function')rebuildKeys();}
if(typeof TH!=='undefined')Object.assign(TH,{'Equipment':TH['Equipment']||'อุปกรณ์','Ranks':TH['Ranks']||'อันดับ','Pet':TH['Pet']||'สัตว์เลี้ยง','Music and sound on / off':'เปิด / ปิดเสียงทั้งหมด','Clear screen on / off':'จอโล่ง เปิด / ปิด','Extra skill rows on / off':'แถวสกิลเสริม เปิด / ปิด','Battle mode (/bm) on / off':'โหมดต่อสู้ (/bm) เปิด / ปิด'});

/* ---- the menu ---- */
function dpMenu(on){DP.open=!!on;const d=document.getElementById('dock'),b=document.getElementById('dpMenu');if(d)d.classList.toggle('dpopen',DP.open);if(b){b.classList.toggle('on',DP.open);b.setAttribute('aria-expanded',String(DP.open));}}
function dpClean(on){DP.clean=!!on;document.body.classList.toggle('dpclean',DP.clean);dpMenu(false);dpPlace();const b=document.getElementById('dpClean');
  if(b){b.classList.toggle('on',DP.clean);b.querySelector('span').textContent=DP.clean?dpT('Show all','แสดงจอ'):dpT('Clear','จอโล่ง');dpKeys();}}
function dpBuild(){const m=document.getElementById('menu');if(!m||document.getElementById('dpMenu'))return;
  const mk=(id,ic,txt,fn)=>{const b=document.createElement('button');b.type='button';b.className='dk dponly';b.id=id;b.setAttribute('data-noi18n','');b.innerHTML=`<i>${ic}</i><span>${txt}</span>`;b.addEventListener('click',ev=>{ev.stopPropagation();sfx('click');fn();});m.appendChild(b);return b;};
  mk('dpClean','👁️',dpT('Clear','จอโล่ง'),()=>dpClean(!DP.clean));mk('dpMenu','☰',dpT('Menu','เมนู'),()=>dpMenu(!DP.open)).setAttribute('aria-expanded','false');
  const line=document.createElement('div');line.id='dpLine';m.appendChild(line);
  m.addEventListener('click',ev=>{const b=ev.target.closest('.dk');if(b&&dpOn()&&b.id!=='dpMenu')dpMenu(false);});
  document.addEventListener('pointerdown',ev=>{if(DP.open&&!ev.target.closest('#dock'))dpMenu(false);},true);}
// which buttons are the main ones, their order and their pictures (the phone menu's); some are added by later files
function dpOrder(){for(const b of document.querySelectorAll('#menu .dk')){const id=b.id||b.dataset.open,i=DP_MAIN.indexOf(id),j=DP_MORE.indexOf(id);
    b.classList.toggle('dpmain',i>=0||id==='dpMenu');b.style.order=id==='dpMenu'?40:i>=0?20+i:j>=0?1+j:16;
    const ic=b.querySelector('i'),e=typeof MS_ICON!=='undefined'&&MS_ICON[id];if(ic&&e&&ic.dataset.e!==e)ic.dataset.e=e;}}
function dpKeys(){if(typeof keyOf!=='function')return;for(const [a,[,,id]] of Object.entries(DP_KEYS)){const b=id&&dpBtn(id);if(!b)continue;const k=keyName(keyOf(a)),n=(b.querySelector('span')||b).textContent.trim();
    b.dataset.key=k;const t=`${n} (${k})`;if(b.dataset.tip!==t)b.dataset.tip=t;}
  for(const [id,k] of [['mRide','R'],['mShot','P'],['mSound',keyName(keyOf('sound'))]]){const b=dpBtn(id);if(b)b.dataset.key=k;}
  const m=document.getElementById('dpMenu');if(m){m.dataset.key='Esc';m.dataset.tip=dpT('All windows (Esc)','หน้าต่างทั้งหมด (Esc)');}}
if(typeof deskKeys==='function'){const _dkDP=deskKeys;deskKeys=function(){_dkDP();dpKeys();};}

/* ---- keys ---- */
addEventListener('keydown',ev=>{if(!running||!P||!dpOn()||ev.repeat||ev.ctrlKey||ev.metaKey||ev.altKey||ev.shiftKey)return;const t=ev.target;
  if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable))return;const k=ev.key.toLowerCase();
  if(k==='n'){ev.preventDefault();audioInit();const on=AU.music||AU.sfx;setAudio(!on,!on);addLog(on?dpT('Music and sound off (N).','ปิดเสียงแล้ว (N)'):dpT('Music and sound on (N).','เปิดเสียงแล้ว (N)'));return;}
  if(k==='v'){ev.preventDefault();sfx('click');dpClean(!DP.clean);return;}
  if(k==='-'){ev.preventDefault();sfx('click');dpRowsToggle();return;}
  if(k==='='&&typeof bmSet==='function'){ev.preventDefault();sfx('click');bmSet(!BTL.on);return;}
  const a=Object.values(DP_KEYS).find(x=>x[0]===k&&x[2]);if(a){const b=dpBtn(a[2]);if(b){ev.preventDefault();b.click();}}});
// Esc: closes what is open first (the handlers after this one do that); with nothing open it is the menu
addEventListener('keydown',ev=>{if(ev.key!=='Escape'||!running||!P||!dpOn()||(ev.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)))return;
  if(DP.open){dpMenu(false);ev.stopImmediatePropagation();return;}
  const busy=!panel.hidden||P.target||['emoteBar','hotInfoBg','autoPick','autoDesk','chatbar','buffCard'].some(i=>{const e=document.getElementById(i);return e&&!e.hidden&&e.getClientRects().length;});
  if(!busy)setTimeout(()=>{if(panel.hidden)dpMenu(true);},0);},true);

/* ---- HP and SP over the skill bar, auto-hunt beside it, points to spend ---- */
function dpMake(){if(document.getElementById('dpVit'))return;
  const v=document.createElement('div');v.id='dpVit';v.setAttribute('aria-hidden','true');v.innerHTML='<div class="h"><i></i><b></b></div><div class="s"><i></i><b></b></div>';document.body.appendChild(v);
  const a=document.createElement('div');a.id='dpAuto';document.body.appendChild(a);
  const p=document.createElement('div');p.id='dpPts';p.setAttribute('data-noi18n','');const g=document.getElementById('gold');if(g)g.insertAdjacentElement('afterend',p);
  p.addEventListener('click',ev=>{const b=ev.target.closest('[data-w]');if(b){ev.stopPropagation();sfx('click');openPanel(b.dataset.w);}});}
function dpAutoHome(){const b=document.getElementById('autoBtn'),a=document.getElementById('dpAuto');if(!b||!a)return;if(dpOn()&&b.parentElement!==a)a.appendChild(b);}
{const _pcDP=placeControls;placeControls=function(){const r=_pcDP.apply(this,arguments);try{dpAutoHome();}catch(e){}return r;};addEventListener('resize',()=>{try{dpAutoHome();dpPlace();}catch(e){}});}
// (v2.3.688, owner request) HP and SP in one place: over the skill bar only while the status card is folded or hidden
function dpCard(){const h=document.getElementById('hud'),on=!!h&&!h.classList.contains('mini')&&h.getClientRects().length>0;if(document.body.classList.contains('dpcard')!==on)document.body.classList.toggle('dpcard',on);return on;}
// Alt+V: the whole status card open (HP and SP in it) or gone (HP and SP over the skill bar), at once
function dpCardKey(){if(!dpOn())return false;const h=document.getElementById('hud'),open=dpCard();if(DP.clean)dpClean(false);
  h.hidden=open;if(!open&&h.classList.contains('mini'))hudMini(false);dpPlace();return true;}
{const _hmDP=hudMini;hudMini=function(){const r=_hmDP.apply(this,arguments);try{dpPlace();}catch(e){}return r;};}
function dpPlace(){const hb=document.getElementById('hotbar'),v=document.getElementById('dpVit'),a=document.getElementById('dpAuto');if(!hb||!v||!a||!dpOn())return;const r=hb.getBoundingClientRect();if(!r.width)return;
  const vh=dpCard()?8:34,hr=document.getElementById('hotrows'),q=hr&&!hr.hidden&&hr.getClientRects().length?hr.getBoundingClientRect():null,top=q&&q.height?Math.min(r.top,q.top):r.top;
  if(q){const z=q.width/(hr.offsetWidth||q.width)||1;hr.style.left=r.left/z+'px';hr.style.width=r.width/z+'px';hr.style.bottom=(innerHeight-r.top+3)/z+'px';}
  const sp=document.getElementById('myShopPill'),shop=!!sp&&!sp.hidden,lg=document.getElementById('log'),lr=lg&&lg.getClientRects().length?lg.getBoundingClientRect():null,half=318,mid=r.left+r.width/2;
  let em=innerHeight-top+vh+(shop?48:0);if(lr&&lr.right>mid-half&&lr.top<innerHeight-em)em=Math.max(em,innerHeight-lr.top+6);
  const sig=[r.left|0,r.width|0,top|0,r.right|0,r.top|0,innerHeight,em|0,vh].join();if(sig===DP.sig)return;DP.sig=sig;
  v.style.left=r.left+'px';v.style.width=r.width+'px';v.style.bottom=innerHeight-top+6+'px';a.style.left=r.right+8+'px';a.style.top=r.top+'px';a.style.height=r.height+'px';
  document.documentElement.style.setProperty('--dpB',innerHeight-top+vh+'px');document.documentElement.style.setProperty('--dpE',em+'px');document.documentElement.style.setProperty('--dpL',Math.max(150,(r.left-20)/((lr&&lg.offsetWidth&&lr.width/lg.offsetWidth)||1))+'px');}
function dpVit(){const v=document.getElementById('dpVit');if(!v||!P||!S||!running||!dpOn())return;
  const one=(e,n,mx,lbl)=>{const t=`${lbl} ${fmt(Math.max(0,Math.round(n)))} / ${fmt(Math.round(mx))}`,w=clamp(n/Math.max(1,mx),0,1).toFixed(3);if(e._t!==t){e._t=t;e.lastChild.textContent=t;}if(e._w!==w){e._w=w;e.firstChild.style.transform=`scaleX(${w})`;}return +w;};
  const h=one(v.firstChild,P.hp,S.maxhp,'HP');one(v.lastChild,P.sp,S.maxsp,'SP');v.classList.toggle('low',h<.3&&!P.dead);}
function dpPoints(){const e=document.getElementById('dpPts');if(!e||!P)return;const s=dpOn()?(P.statPts|0)+'|'+(P.skillPts|0):'';if(e._s===s)return;e._s=s;
  e.innerHTML=!s?'':(P.statPts>0?`<button type="button" data-w="status">⬆ ${dpT('Stats','อัปสถานะ')} <b>+${P.statPts}</b></button>`:'')+(P.skillPts>0?`<button type="button" data-w="skills">✦ ${dpT('Skills','อัปสกิล')} <b>+${P.skillPts}</b></button>`:'');}

/* ---- up to three skill rows as one block (owner request): the extra rows line up with the main one, each says which key it
   uses, and everything that sat above the bar (shop button, emotes, chat on a small screen) moves up by itself ---- */
// one key hides the extra rows and brings back as many as there were (three rows the first time)
function dpRowsToggle(){const n=hbRows();if(n)try{localStorage.setItem('embervale.rowsWas',n);}catch(e){}
  let was=2;try{was=clamp(localStorage.getItem('embervale.rowsWas')|0||2,1,2);}catch(e){}
  P.hbRows=n?0:was;buildRows(true);save();}
function dpRows(){const box=document.getElementById('hotrows'),hb=document.getElementById('hotbar'),b=document.getElementById('hbRows');if(!hb||!P)return;
  if(b){const n=`${hbRows()+1}/3`,kr=keyName(keyOf('rows'));if(b.dataset.n!==n||b.dataset.k!==kr){b.dataset.n=n;b.dataset.k=kr;const t=dpT(`Skill rows: ${n} (click for more or fewer; ${kr} hides and shows them)`,`แถวสกิล ${n} (คลิกเพื่อเพิ่มหรือลดแถว กด ${kr} เพื่อซ่อนหรือแสดง)`);b.title=t;b.setAttribute('aria-label',t);}}
  if(!box||box.hidden)return;
  for(const row of box.children){if(row.querySelector('.dprk'))continue;const s=row.querySelector('.slot');if(!s)continue;const r=+s.dataset.r,e=document.createElement('span');e.className='dprk';e.setAttribute('data-noi18n','');e.textContent=r===1?'Alt + 1–8':'F1–F8';row.appendChild(e);
    row.querySelectorAll('.slot .k').forEach((k,i)=>{k.textContent=(r===1?'A':'F')+(i+1);});}}
{const _brDP=buildRows;buildRows=function(){const r=_brDP.apply(this,arguments);try{if(dpOn()){dpRows();dpPlace();}}catch(e){}return r;};}
{const _prDP=placeRows;placeRows=function(){if(dpOn())return dpPlace();const h=document.getElementById('hotrows');if(h&&h.style.width){h.style.left=h.style.width='';DP.sig='';}return _prDP.apply(this,arguments);};}
{const _ebDP=emoteBar;emoteBar=function(){const r=_ebDP.apply(this,arguments);try{dpPlace();}catch(e){}return r;};}

/* ---- folding the map and the chat ---- */
function dpFold(el,key,home,name){if(!el||!home)return;const b=document.createElement('button');b.type='button';b.className='btn small dpfoldb';b.setAttribute('data-noi18n','');
  const set=on=>{el.classList.toggle('dpfold',on);b.textContent=on?'+':'−';b.classList.remove('dpnew');const t=on?dpT(`Show the ${name[0]}`,`แสดง${name[1]}`):dpT(`Fold the ${name[0]}`,`พับ${name[1]}`);b.title=t;b.setAttribute('aria-label',t);b.setAttribute('aria-expanded',String(!on));};
  b.addEventListener('click',ev=>{ev.stopPropagation();sfx('click');const on=!el.classList.contains('dpfold');set(on);try{localStorage.setItem(key,on?'1':'0');}catch(e){}});
  home.appendChild(b);let was=false;try{was=localStorage.getItem(key)==='1';}catch(e){}set(was);return b;}
function dpFolds(){const mb=document.getElementById('minibox'),log=document.getElementById('log'),tabs=document.getElementById('logTabs');
  dpFold(mb,'embervale.dpMap',mb,['map','แผนที่']);const lb=dpFold(log,'embervale.dpLog',tabs,['chat','แชท']);
  // someone talks while the chat is folded: a dot on its button; on a cleared screen the chat shows for a moment
  if(log)new MutationObserver(m=>{for(const r of m)for(const n of r.addedNodes)if(n.nodeType===1&&/\bl-(chat|party|whisper|guild|room)\b/.test(n.className)&&!/\bme\b/.test(n.className)){
    if(lb&&log.classList.contains('dpfold'))lb.classList.add('dpnew');if(DP.clean)DP.chatT=performance.now();return;}}).observe(log,{childList:true});}

setTimeout(()=>{try{dpBuild();dpMake();dpFolds();dpOrder();dpAutoHome();dpKeys();dpPlace();}catch(e){console.error(e);}},0);
setInterval(()=>{try{dpVit();}catch(e){}},100);
setInterval(()=>{try{if(!dpOn()){if(DP.clean)dpClean(false);return;}dpOrder();dpRows();dpPlace();dpPoints();const t=performance.now();
  if(P&&P.target&&!P.target.dead)DP.fight=t;document.body.classList.toggle('dpfight',!!DP.fight&&t-DP.fight<6000);document.body.classList.toggle('dpchat',DP.clean&&!!DP.chatT&&t-DP.chatT<8000);}catch(e){}},400);
setTimeout(()=>{try{dpKeys();}catch(e){}},1600);

{const st=document.createElement('style');st.id='deskPlayCss';const D='body:not(.touchui)';st.textContent=`
#dpVit,#dpAuto,#dpPts,.dponly,#dpLine,.dpfoldb{display:none}
${D} #dpVit{display:flex;gap:6px;position:fixed;z-index:4;pointer-events:none}
${D}.dpcard #dpVit{display:none}${D} #hud.mini :is(.hpb,.spb){display:none!important}${D} #hud.mini .name{min-height:0;margin-bottom:0}${D} #hud.mini .lvrow{margin:4px 0 0 70px!important}${D} #hud.mini #weight{margin-left:70px!important}
${D} #dpVit>div{position:relative;height:18px;border-radius:9px;overflow:hidden;background:rgba(6,8,14,.74);box-shadow:0 0 0 1px rgba(255,255,255,.16),0 3px 10px rgba(0,0,0,.35)}
${D} #dpVit>div{flex:1 1 0;min-width:0} /* (v2.3.687, user request) half and half */
${D} #dpVit i{position:absolute;inset:0;transform-origin:left;transition:transform .15s linear;background:linear-gradient(180deg,#ff9a8c 0,#ee5146 42%,#c22d2c 100%)}${D} #dpVit .s i{background:linear-gradient(180deg,#9fd2ff 0,#4a94ee 42%,#2a66c4 100%)}
${D} #dpVit b{position:absolute;inset:0;text-align:center;font:700 12px/18px Inter,var(--ui,system-ui,sans-serif);color:#fff;text-shadow:0 1px 2px #000,0 0 3px #000}
${D} #dpVit.low .h{animation:dpLow .8s ease-in-out infinite}@keyframes dpLow{50%{box-shadow:0 0 0 2px #ff6a5a,0 0 14px rgba(255,70,50,.8)}}
${D} #dpAuto{display:block;position:fixed;z-index:4;width:64px}
${D} #dpAuto #autoBtn{position:static;width:64px;height:100%;border-radius:14px;margin:0;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;line-height:1.1;cursor:pointer;
  color:#dfe5f2;background:rgba(12,16,24,.62);border:1px solid rgba(255,255,255,.16)}
${D} #dpAuto #autoBtn svg{display:block!important;width:22px;height:22px}${D} #dpAuto #autoBtn:hover{border-color:rgba(240,181,74,.7)}
${D} #dpAuto #autoBtn.on{color:#2a1a04;background:linear-gradient(180deg,#ffe08a,#e8a93a);border-color:#fff0b8;box-shadow:0 0 16px rgba(255,200,80,.6)}
${D} #dpAuto::after{content:attr(data-key);position:absolute;top:3px;right:6px;font:700 10px/1 Inter,sans-serif;color:rgba(240,181,74,.95);pointer-events:none}${D} #dpAuto:has(#autoBtn.on)::after{color:#5a3a08}
${D} #dockExtra{display:none!important}
${D} #dock{padding:7px;gap:0}
${D} #dock #menu{grid-template-columns:repeat(4,58px);gap:5px}
${D} #dock #menu .dk{display:none!important;width:58px;height:48px;gap:3px;border-radius:11px}
${D} #dock #menu .dk.dpmain,${D} #dock.dpopen #menu .dk{display:flex!important}
${D} #dock #menu .dk i{font-size:18px}${D} #dock #menu .dk i[data-e]{font-size:0}${D} #dock #menu .dk i[data-e]>*{display:none}${D} #dock #menu .dk i[data-e]::before{content:attr(data-e);font-size:19px;line-height:1}
${D} #dock #menu .dk span{display:block;font:600 11px/1.15 Inter,var(--ui,system-ui,sans-serif);color:#d5dbe8;max-width:56px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:-.01em}
${D} #dock #menu .dk[data-key]::after{font-size:9.5px;top:2px;right:4px}
${D} #dock #menu .dk.on{border-color:#f0b54a;background:rgba(240,181,74,.2)}
${D} #dock.dpopen{background:rgba(12,16,24,.94)!important}${D} #dock.dpopen #dpLine{display:block;order:19;grid-column:1/-1;height:1px;background:rgba(240,181,74,.35);margin:2px 0}
@media (max-width:1240px){${D} #dock #menu{grid-template-columns:repeat(2,54px)}${D} #dock #menu .dk{width:54px;height:44px}${D} #dock.dpopen #menu{grid-template-columns:repeat(4,54px)}}
${D} #log{box-sizing:border-box;width:362px!important;max-width:var(--dpL,362px)!important;min-width:0!important}
@media (max-width:1060px){${D} #log{width:300px!important;max-width:300px!important;bottom:var(--dpB,100px)!important}}
${D} #dock.dpopen{z-index:7}
${D} #dpPts{display:flex;flex-wrap:wrap;gap:6px}${D} #dpPts:not(:empty){margin-top:7px}
${D} #dpPts button{pointer-events:auto;cursor:pointer;padding:4px 10px;border-radius:9px;border:1px solid #ffe08a;background:linear-gradient(180deg,#ffd76a,#dc9a2c);color:#2a1a04;font:700 12px/1.3 Inter,var(--ui,system-ui,sans-serif);text-shadow:none}
${D} #dpPts button:hover{filter:brightness(1.12)}
${D} .dpfoldb{display:inline-block;position:relative;min-width:24px}${D} .dpfoldb.dpnew::before{content:"";position:absolute;right:-3px;top:-3px;width:9px;height:9px;border-radius:50%;background:#ff4a3a}
${D} #minibox>.dpfoldb{position:absolute;left:14px;top:14px;width:24px;height:22px;min-height:0;padding:0;line-height:1;background:rgba(10,13,20,.7);z-index:1}
${D} #minibox.dpfold{min-width:150px;padding:8px 12px 8px 42px;text-align:left}${D} #minibox.dpfold>.dpfoldb{left:10px;top:50%;transform:translateY(-50%)}
${D} #minibox.dpfold :is(canvas,#miniSize,#evT,#online){display:none!important}${D} #minibox.dpfold .zn{display:block!important;margin:0;font-size:14px}${D} #minibox.dpfold .zl{margin:0}
${D} #logTabs .dpfoldb{margin-left:auto}${D} #log.dpfold{height:auto!important;min-height:0!important;overflow:hidden}${D} #log.dpfold>:not(#logTabs){display:none!important}${D} #log.dpfold #logTabs{position:static;margin:0;padding:2px 0}
${D} #emoteBar{bottom:var(--dpE,100px)!important}${D} #myShopPill{bottom:var(--dpB,100px)!important}
${D} #hotrows{transform:none;gap:3px;box-sizing:border-box}${D} #hotrows .hrow{box-sizing:border-box;width:100%;align-items:center;padding:4px 7px;background:rgba(12,16,24,.62);border-color:rgba(255,255,255,.1)}
${D} #hotrows .slot{height:42px;min-height:0}${D} #hotrows .dprk{flex:1;text-align:center;white-space:nowrap;font:700 11.5px/1 Inter,var(--ui,system-ui,sans-serif);color:rgba(240,181,74,.95)}
${D} #hbRows{position:relative}${D} #hbRows::before{content:attr(data-k);position:absolute;left:4px;top:2px;min-width:13px;padding:0 3px;border-radius:4px;background:rgba(240,181,74,.9);color:#2a1a04;font:800 11px/13px Inter,sans-serif;text-align:center}
${D} #hbRows::after{content:attr(data-n)!important;position:absolute;right:4px;bottom:3px;font:700 9.5px/1 Inter,sans-serif;color:rgba(240,181,74,.95)}
${D}.dpfight :is(#giftPill,#launchPill,#backPill){display:none!important}
${D}.dpclean :is(#hud,#minibox,#goalChip,#onlineBadge,#giftPill,#launchPill,#backPill){display:none!important}${D}.dpclean:not(.dpchat) #log{display:none!important}
${D}.dpclean #dock:not(.dpopen) #menu{grid-template-columns:repeat(2,58px)}${D}.dpclean #dock:not(.dpopen) #menu .dk:not(#dpMenu):not(#dpClean){display:none!important}${D}.dpclean #dock:not(.dpopen) #menu #dpClean{display:flex!important}
body.ontitle :is(#dpVit,#dpAuto){display:none!important}`;document.head.appendChild(st);}
setInterval(()=>{const a=document.getElementById('dpAuto');if(a&&typeof keyOf==='function'){const k=keyName(keyOf('auto'));if(a.dataset.key!==k)a.dataset.key=k;}},1500);

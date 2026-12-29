"use strict";
/* ================= the player card (v2.3.696, owner request) =================
   The online number no longer opens a list (v2.3.682), so Trade, Duel, Guild, Bond and Report had no button left. Now:
   1. Tap another player in the world: a card with their face, name, job, level, region and guild, and buttons that work
      at that moment. The rarer ones are under "More". It never opens in a fight, and monsters, drops, shops and
      townsfolk under the finger come first.
   2. Friends window, tab "Online now": everyone online; a tap opens the same card.
   3. A name tapped in the chat (js/chateasy.js) offers the card too.
   Trade needs both to stand close (the server checks 400 px): from further off the hero walks over first, then asks. */
const PLC={peer:null,name:'',more:false,sig:'',go:null,tab:null,faces:new Map(),q:[]};
const plT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
const PLC_NEAR=340;
const plJob=o=>{const n=CLASSES[o.cls]?.name||'Novice';return typeof TH!=='undefined'&&plT(0,1)&&TH[n]||n;};
const plZone=o=>{const n=ZONES[o.z]?.name||'';return typeof TH!=='undefined'&&plT(0,1)&&TH[n]||n;};
const plHidden=o=>!!(o.cloak&&!(typeof inParty==='function'&&inParty(o.peer)));
const plFriend=n=>!!(P.friends&&P.friends.some(f=>f.toLowerCase()===String(n).toLowerCase()));

/* ---- a face ---- */
function plFaceDraw(c,o){const px=c.width,g=c.getContext('2d');if(!g)return;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,px,px);
  const bg=g.createRadialGradient(px*.5,px*.36,px*.05,px*.5,px*.5,px*.62);bg.addColorStop(0,'#5d6d9a');bg.addColorStop(.6,'#2a3860');bg.addColorStop(1,'#131b34');
  g.fillStyle=bg;g.beginPath();g.arc(px/2,px/2,px/2,0,7);g.fill();g.save();g.clip();
  const k=px/37,main=ctx,wd=typeof WD!=='undefined'?WD.cur:null,
    q={name:o.n,look:o.look,x:0,y:0,cls:o.cls,face:1,back:false,moving:false,sitting:false,hat:o.hat,fc:o.fc,mo:o.mo,shoes:o.sh||null,armor:o.ar||null,rb:o.rb,walkT:0,swingT:0,swingDur:0,lungeT:0,hurtT:0,dead:false};
  ctx=g;try{if(typeof WD!=='undefined')WD.cur=o.wd||null;g.translate(px*.48,px*.47+k*31);g.scale(k,k);drawPlayerBody(q,o.wid);}
  catch(e){g.setTransform(1,0,0,1,0,0);g.fillStyle='#ffdf94';g.font=`800 ${Math.round(px*.5)}px Inter,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText([...String(o.n||'?')][0],px/2,px*.53);} // never an empty circle
  finally{ctx=main;if(typeof WD!=='undefined')WD.cur=wd;}
  g.restore();}
const plFaceSig=o=>{let l='';try{l=JSON.stringify([o.look,o.wd]);}catch(e){}return [o.cls,o.hat,o.fc,o.mo,o.sh,o.ar,o.wid,o.rb,l].join('|');};
// faces are kept, and in a long list drawn two a frame, so opening it never stutters
function plFace(c,o){const s=plFaceSig(o);let e=PLC.faces.get(o.n);
  if(!e||e.s!==s){const k=document.createElement('canvas');k.width=k.height=132;plFaceDraw(k,o);if(PLC.faces.size>90)PLC.faces.clear();PLC.faces.set(o.n,e={s,k});}
  const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.drawImage(e.k,0,0,c.width,c.height);}
function plFaceRun(){let n=2;while(n-->0&&PLC.q.length){const [c,p]=PLC.q.shift(),o=NET.others.get(p);if(c.isConnected&&o)try{plFace(c,o);}catch(e){}}if(PLC.q.length)requestAnimationFrame(plFaceRun);}

/* ---- what can be done with this player right now: [key, icon, label, under More] ---- */
function plActs(peer,o){const a=[];if(!P||!NET.room||!NET.room.server||o.bot)return a;
  const party=inParty(peer),here=o.z===zoneId;
  if(o.vd)a.push(['shop','🛒',plT('Shop','ดูร้าน')]);
  else if(here&&!o.guest)a.push(['trade','🔄',plT('Trade','แลกของ')]);
  if(party&&typeof followStart==='function')a.push(['follow','👣',following(peer)?plT('Stop','เลิกตาม'):plT('Follow','เดินตาม')]);
  else if(!party&&(!SOC.party||SOC.party.leader===selfPeer()))a.push(['party','🤝',plT('Party','ชวนปาร์ตี้')]);
  a.push(['whisper','💬',plT('Whisper','กระซิบ')]);
  if(here&&typeof duelChallenge==='function'&&!DUEL)a.push(['duel','⚔️',plT('Duel','ท้าดวล')]);
  if(!plFriend(o.n))a.push(['friend','⭐',plT('Add friend','เพิ่มเพื่อน')]);
  if(typeof canInvite==='function'&&canInvite()&&!o.guild&&!o.guest)a.push(['guild','🏰',plT('To guild','ชวนเข้ากิลด์'),1]);
  if(typeof bondAsk==='function'){if(isPartner(o))a.push(['bondcall','💗',plT('Call here','เรียกมาหา'),1]);else if(!bondName())a.push(['bond','💗',plT('Bond','ผูกพัน'),1]);}
  if(typeof isMuted==='function')a.push(['mute',isMuted(o.n)?'🔊':'🔇',isMuted(o.n)?plT('Unmute','เลิกปิดแชท'):plT('Mute','ปิดแชท'),1]);
  if(typeof reportOpen==='function')a.push(['report','🚩',plT('Report','รายงาน'),1]);
  return a;}
function plDo(k){const peer=PLC.peer,o=NET.others.get(peer);if(!o){plClose();return;}const n=o.n;
  if(k==='more'){PLC.more=!PLC.more;PLC.sig='';plDraw();return;}
  if(k==='mute'){muteToggle(n,!isMuted(n));PLC.sig='';plDraw();return;}
  if(k==='friend'){friendToggle(n,true);PLC.sig='';plDraw();return;}
  plClose();if(panelKind==='friends')closePanel();
  if(k==='shop')soc('vendView',{peer});
  else if(k==='trade')plTrade(peer);
  else if(k==='party'){soc('partyInvite',{peer});addLog(plT(`Party invite sent to ${n}.`,`ส่งคำชวนเข้าปาร์ตี้ถึง ${n} แล้ว`),'l-sys');}
  else if(k==='follow'){if(following(peer))followStop(`You stopped following ${n}.`);else followAsk(peer);}
  else if(k==='whisper'){openChat();const i=$('#chatIn');i.value=`/w ${n} `;i.focus();i.setSelectionRange(i.value.length,i.value.length);}
  else if(k==='duel')duelChallenge(peer);
  else if(k==='guild')gsoc('guildInvite',{peer});
  else if(k==='bond')bondAsk(peer);
  else if(k==='bondcall')bondCall();
  else if(k==='report')reportOpen(peer,n);}

/* ---- trade: walk over first when too far ---- */
const plDist=o=>Math.hypot((o.rx??o.x)-P.x,(o.ry??o.y)-P.y);
function plTrade(peer){const o=NET.others.get(peer);if(!o||(typeof trAcct==='function'&&!trAcct()))return;
  if(plDist(o)<=PLC_NEAR){soc('tradeRequest',{peer});return;}
  P.target=null;P.queued=null;P.npcGoal=null;P.sitting=false;
  if(!pathTo(o.rx??o.x,o.ry??o.y,true)){addLog(plT(`Stand next to ${o.n} to trade.`,`ยืนใกล้ ${o.n} ก่อนถึงจะแลกของได้`),'l-bad');return;}
  PLC.go={peer,until:now+25,path:P.path};addLog(plT(`Walking to ${o.n} to trade…`,`กำลังเดินไปหา ${o.n} เพื่อแลกของ…`),'l-sys');}
function plGoTick(){const g=PLC.go;if(!g)return;const o=NET.others.get(g.peer);
  if(!P||P.dead||!o||o.z!==zoneId||now>g.until||P.target){PLC.go=null;return;}
  if(plDist(o)<=PLC_NEAR){PLC.go=null;P.path=[];soc('tradeRequest',{peer:g.peer});return;}
  if(P.path!==g.path||!P.path.length)PLC.go=null;} // walked somewhere else, or arrived and they had left

/* ---- the card ---- */
function plEl(){let el=document.getElementById('plCard');if(el)return el;
  el=document.createElement('div');el.id='plCard';el.hidden=true;el.setAttribute('role','dialog');el.setAttribute('data-noi18n','');
  el.addEventListener('click',ev=>{ev.stopPropagation();const b=ev.target.closest('[data-pl]');if(!b)return;sfx('click');if(b.dataset.pl==='x')plClose();else plDo(b.dataset.pl);});
  document.body.appendChild(el);return el;}
function plOpen(peer){const o=NET.others.get(peer);if(!o||o.bot||plHidden(o))return false;PLC.peer=peer;PLC.name=o.n;PLC.more=false;PLC.sig='';plEl().hidden=false;plDraw();return true;}
function plClose(){PLC.peer=null;const el=document.getElementById('plCard');if(el)el.hidden=true;}
function plDraw(){const el=plEl(),o=NET.others.get(PLC.peer);if(!o||!P||P.dead||o.n!==PLC.name){plClose();return;}
  const acts=plActs(PLC.peer,o),here=o.z===zoneId,tags=[];
  if(inParty(PLC.peer))tags.push(plT('Your party','ปาร์ตี้เดียวกัน'));if(plFriend(o.n))tags.push(plT('★ Friend','★ เพื่อน'));if(typeof isPartner==='function'&&isPartner(o))tags.push('♥');
  const sig=[acts.map(a=>a[0]+a[2]).join(),o.lv,o.cls,o.z,o.guild&&o.guild.n,tags.join(),PLC.more,plFaceSig(o)].join('~');if(sig===PLC.sig)return;PLC.sig=sig;
  const btn=a=>`<button type="button" class="plb pl-${a[0]}" data-pl="${a[0]}"><i>${a[1]}</i><span>${esc(a[2])}</span></button>`,main=acts.filter(a=>!a[3]),rest=acts.filter(a=>a[3]);
  el.setAttribute('aria-label',o.n);
  el.innerHTML=`<button type="button" class="plx" data-pl="x" aria-label="${plT('Close','ปิด')}">✕</button>
    <div class="plh"><canvas width="132" height="132" aria-hidden="true"></canvas><div class="pli"><b>${esc(o.n)}</b>
      <span>${esc(plJob(o))} · Lv ${o.lv||1}</span><span class="plz">📍 ${here?plT('In this region','อยู่แมพเดียวกัน'):esc(plZone(o))}</span>${o.guild?`<span class="plg">🏰 ${esc(o.guild.n)}</span>`:''}
      ${tags.length?`<div class="plt">${tags.map(t=>`<em>${t}</em>`).join('')}</div>`:''}</div></div>`+
    (acts.length?`<div class="plm">${main.map(btn).join('')}${rest.length?`<button type="button" class="plb pl-more${PLC.more?' on':''}" data-pl="more" aria-expanded="${PLC.more}"><i>⋯</i><span>${plT('More','เพิ่มเติม')}</span></button>`:''}</div>`+
      (PLC.more?`<div class="plm plr">${rest.map(btn).join('')}</div>`:''):`<p class="pln">${plT('The game server is not reachable right now.','ตอนนี้ติดต่อเซิร์ฟเวอร์ไม่ได้')}</p>`);
  try{plFace(el.querySelector('canvas'),o);}catch(e){}}

/* ---- tapping a player in the world ---- */
const plBusy=()=>now-(P.hurtT||-9)<2.5||!!(P.target&&!P.target.dead)||!!P.casting||(typeof pvpActive==='function'&&pvpActive())||(typeof AIM!=='undefined'&&!!AIM);
function plAt(sc,touch){let best=null,bd=1e9;const w=touch?24:17;for(const [peer,o] of NET.others){if(o.z!==zoneId||o.bot||plHidden(o))continue;const p=proj(o.rx,o.ry),dx=Math.abs(p.x-sc.x);
    if(dx<w&&sc.y>p.y-50&&sc.y<p.y+8&&dx<bd){bd=dx;best=peer;}}return best;}
cv.addEventListener('pointerdown',ev=>{try{if(!P||!running||P.dead||ev.shiftKey||ev.button>0||NET.others.size<1||npcBusy()||plBusy())return;
    const sc=screenAt(ev),touch=ev.pointerType==='touch',peer=plAt(sc,touch);if(!peer)return;
    touchPick=touch;if((TR.vend&&myShopAt(sc))||shopAt(sc)||mobAt(sc)||lootAt(sc))return;
    if(Z.npcs.some(n=>{const q=proj(n.x,n.y);return Math.hypot(q.x-sc.x,q.y-22-sc.y)<(touch?30:24);}))return;
    if(!plOpen(peer))return;ev.stopImmediatePropagation();ev.preventDefault();PLC.at=performance.now();closeChat(true);sfx('click');}catch(e){}},true);
// a tap anywhere else, or Escape, closes it (the tap still does what it does)
addEventListener('pointerdown',ev=>{const el=document.getElementById('plCard');if(!el||el.hidden||el.contains(ev.target)||ev.target.closest&&ev.target.closest('#nmMenu'))return;if(performance.now()-(PLC.at||0)<60)return;plClose();},true);
addEventListener('keydown',ev=>{if(ev.key==='Escape'&&PLC.peer){ev.stopImmediatePropagation();plClose();}},true);
setInterval(()=>{try{plGoTick();if(PLC.peer){if(typeof pvpActive==='function'&&pvpActive())plClose();else plDraw();}}catch(e){}},400);

/* ---- Friends window: "My friends" and "Online now" ---- */
function plOnlineHtml(){const L=[...NET.others].filter(([,o])=>o&&o.n&&!plHidden(o)).map(([peer,o])=>({peer,o,r:o.bot?4:inParty(peer)?0:plFriend(o.n)?1:o.z===zoneId?2:3})).sort((a,b)=>a.r-b.r||a.o.n.localeCompare(b.o.n));
  if(!L.length)return `<p class="muted">${NET.room?plT('Nobody else is online right now.','ตอนนี้ยังไม่มีคนอื่นออนไลน์'):plT('Not connected to the game server.','ยังไม่ได้เชื่อมต่อเซิร์ฟเวอร์')}</p>`;
  return `<div class="sub">${plT('Tap a player to trade, invite, duel and more.','แตะชื่อผู้เล่นเพื่อแลกของ ชวนปาร์ตี้ ดวล และอื่น ๆ')}</div><div class="ploL">`+L.map(({peer,o})=>{const tag=inParty(peer)?plT('Party','ปาร์ตี้'):plFriend(o.n)?plT('★ Friend','★ เพื่อน'):'',
      inner=`<canvas width="88" height="88" data-peer="${esc(peer)}" aria-hidden="true"></canvas><span class="plon"><b>${esc(o.n)}${tag?` <em>${tag}</em>`:''}</b><small>${esc(plJob(o))} Lv ${o.lv||1} · ${o.z===zoneId?plT('here','แมพเดียวกัน'):esc(plZone(o))}${o.vd?' · 🛒':''}</small>${typeof wdTag==='function'?wdTag(peer,o):''}</span>`;
    return o.bot?`<div class="plo">${inner}</div>`:`<button type="button" class="plo" data-act="plopen" data-arg="${esc(peer)}">${inner}<i>›</i></button>${typeof wdInvite==='function'?wdInvite(peer):''}`;}).join('')+'</div>';}
PANEL_ACTS.plopen=peer=>{plOpen(peer);};
PANEL_ACTS.pltab=k=>{PLC.tab=k;sfx('click');refreshPanel();try{panel.scrollTop=0;}catch(e){}};
{const _pf=PANELS.friends;PANELS.friends=()=>{const tab=PLC.tab||((P.friends||[]).length?'mine':'on'),n=NET.others.size;
  const bar=`<div class="tabs pltabs" role="tablist" data-noi18n>`+[['mine',plT('My friends','เพื่อนของฉัน')],['on',plT('Online now','ออนไลน์ตอนนี้')+(n?` (${n})`:'')]].map(([k,l])=>`<button class="btn small${k===tab?' on':''}" role="tab" aria-selected="${k===tab}" data-act="pltab" data-arg="${k}">${l}</button>`).join('')+'</div>';
  if(tab==='on'){setTimeout(plFill,0);if(typeof wdAsk==='function')wdAsk();return `<h2 data-noi18n>${plT('Players','ผู้เล่น')}</h2>${bar}<div data-noi18n>${plOnlineHtml()}</div>`;}
  const h=_pf(),i=h.indexOf('</h2>');return i<0?bar+h:h.slice(0,i+5)+bar+h.slice(i+5);};
 PANEL_CLOSE.friends=(c=>()=>{PLC.tab=null;if(c)c();})(PANEL_CLOSE.friends);}
function plFill(){PLC.q=[...document.querySelectorAll('#panel .plo canvas')].map(c=>[c,c.dataset.peer]);
  for(let i=0;i<PLC.q.length;i++){const o=NET.others.get(PLC.q[i][1]),e=o&&PLC.faces.get(o.n);if(e&&e.s===plFaceSig(o)){plFace(PLC.q[i][0],o);PLC.q.splice(i--,1);}}
  if(PLC.q.length)requestAnimationFrame(plFaceRun);}
{let last='';setInterval(()=>{try{if(panelKind!=='friends'||!document.querySelector('#panel .ploL,#panel .pltabs [data-arg="on"].on'))return;const s=[...NET.others].map(([p,o])=>p+o.z+o.lv+(o.vd?1:0)).join();if(s===last)return;last=s;const y=panel.scrollTop;refreshPanel();panel.scrollTop=y;}catch(e){}},2500);}

{const st=document.createElement('style');st.id='plCardCss';st.textContent=`
#plCard{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:60;box-sizing:border-box;width:min(340px,calc(100vw - 24px));max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px);overflow-y:auto;
  padding:14px;border-radius:18px;border:1.5px solid #c1923f;background:linear-gradient(180deg,#33281a,#1a130c 60%,#120d08);box-shadow:inset 0 1px 0 rgba(255,234,176,.3),0 12px 34px rgba(0,0,0,.65);color:#f3e6c8;font-family:Inter,var(--ui);animation:plIn .16s ease-out}
@keyframes plIn{from{opacity:0;transform:translate(-50%,-46%) scale(.96)}}
#plCard[hidden]{display:none}
#plCard .plx{position:absolute;top:8px;right:8px;width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.07);color:#eee;font-size:16px;line-height:1;cursor:pointer;padding:0}
#plCard .plh{display:flex;align-items:center;gap:12px;padding-right:36px;margin-bottom:12px}
#plCard .plh canvas{flex:none;width:72px;height:72px;border-radius:50%;border:2.5px solid #d9a94f;box-shadow:0 0 0 1.5px #3a2508,0 3px 9px rgba(0,0,0,.5);box-sizing:border-box}
#plCard .pli{min-width:0;display:flex;flex-direction:column;gap:2px}
#plCard .pli b{font:800 19px/1.2 Inter,var(--ui);color:#ffdf94;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#plCard .pli span{font-size:13.5px;line-height:1.35;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#plCard .plz,#plCard .plg{color:#c9b991}
.plt{display:flex;gap:5px;flex-wrap:wrap;margin-top:3px}.plt em,.plon em{font:700 11px/1 Inter,var(--ui);font-style:normal;padding:4px 8px;border-radius:10px;background:rgba(255,207,90,.16);color:#ffd77a}
#plCard .plm{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#plCard .plr{margin-top:8px;padding-top:10px;border-top:1px solid rgba(232,194,90,.25)}
#plCard .plb{min-width:0;min-height:60px;padding:7px 4px 6px;border-radius:13px;border:1px solid rgba(232,194,90,.38);background:linear-gradient(180deg,rgba(255,226,160,.13),rgba(255,226,160,.04));color:#f6ead0;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
#plCard .plb i{font-style:normal;font-size:21px;line-height:1}#plCard .plb span{font:700 13px/1.15 Inter,var(--ui)}
#plCard .plb:hover{background:rgba(255,215,122,.2)}#plCard .plb:active,#plCard .pl-more.on{background:rgba(255,207,90,.28);border-color:#ffcf5a}
#plCard .pl-report{border-color:rgba(230,110,100,.4)}#plCard .pl-report span{color:#ffb8ae}#plCard .pln{margin:0;color:#c9b991;font-size:13.5px}
@media (max-height:520px) and (orientation:landscape){#plCard{width:min(480px,calc(100vw - 24px));padding:12px}#plCard .plm{grid-template-columns:repeat(6,1fr);gap:7px}#plCard .plr{grid-template-columns:repeat(5,1fr)}#plCard .plb span{font-size:12px}#plCard .plh canvas{width:62px;height:62px}#plCard .plh{margin-bottom:10px}}
/* the full screen question waits while a window or the card is open. (v2.3.698) plain neighbours, never body:has(): with
   body:has() every shown or hidden thing in the game made a slow phone work out the look of the whole page again */
#panel:not([hidden])~#fullAsk,#plCard:not([hidden])~#fullAsk{display:none!important}
#panel .pltabs{display:flex;gap:6px;margin:4px 0 8px}#panel .pltabs .btn{flex:1;min-height:38px}
#panel .ploL{display:flex;flex-direction:column;gap:6px;margin-top:8px}
#panel .plo{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;min-height:54px;padding:5px 12px 5px 7px;text-align:left;border-radius:12px;border:1px solid rgba(232,194,90,.2);background:rgba(255,236,190,.05);color:inherit;font-family:inherit}
#panel button.plo{cursor:pointer}#panel button.plo:hover,#panel button.plo:active{background:rgba(255,215,122,.15)}#panel .plo canvas{flex:none;width:42px;height:42px;border-radius:50%}
#panel .plon{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}#panel .plon b{font:700 15px/1.3 Inter,var(--ui);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#panel .plon small{font-size:12.5px;opacity:.8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#panel .plo>i{font:700 20px/1 system-ui;font-style:normal;opacity:.6}`;document.head.appendChild(st);}

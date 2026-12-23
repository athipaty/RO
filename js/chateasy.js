"use strict";
/* ================= easier chat (v2.3.615, user request: "make the chat easier for the player") =================
   1. Quick lines: on phones, a row of ready-made lines above the message box (Hi, Thanks, Party?, Help!, Wait, Let's go,
      Good game). One tap sends it to the open tab (everyone, party, whisper...), like typing it. In the player's language.
   2. Tap a name in the chat: a small menu (Whisper, Invite to party, Add friend, Mute) instead of only starting a whisper.
   3. Fewer tabs: Guild and Room show only while you are in a guild or a room (or have that tab open), so a new player
      sees All, Chat, Party and Whisper. Loaded after js/chattabs.js. */
const QK_LINES={en:['Hi! 👋','Thanks! 🙏','Party? 🤝','Help! 🆘','Wait a moment ⏳',"Let's go! ⚔️",'Good game 👍','Sorry 🙇'],
  th:['สวัสดี 👋','ขอบคุณนะ 🙏','ตี้กันไหม? 🤝','ช่วยด้วย! 🆘','รอแป๊บนะ ⏳','ไปกันเลย! ⚔️','เก่งมาก 👍','ขอโทษนะ 🙇']};
const qkLang=()=>typeof LANG!=='undefined'&&LANG==='th'?'th':'en';
// 1. quick lines
(()=>{const cb=document.getElementById('chatbar'),inp=document.getElementById('chatIn');if(!cb||!inp)return;
  const row=document.createElement('div');row.id='qkRow';row.setAttribute('role','group');row.setAttribute('aria-label','Quick replies');
  const draw=()=>{const L=QK_LINES[qkLang()];if(row.dataset.lang===qkLang())return;row.dataset.lang=qkLang();
    row.innerHTML=L.map((s,i)=>`<button type="button" class="qk" data-i="${i}">${esc(s)}</button>`).join('');};
  cb.insertBefore(row,inp);
  row.addEventListener('click',ev=>{const b=ev.target.closest('.qk');if(!b||!P)return;ev.preventDefault();ev.stopPropagation();
    const s=QK_LINES[qkLang()][+b.dataset.i];if(!s)return;
    // a typed /w Name keeps its target: the quick line goes to that person
    const v=inp.value.trim(),w=/^\/(?:w|whisper|tell)\s+(\S+)\s*$/i.exec(v);
    sendChat(w?`/w ${w[1]} ${s}`:s);if(typeof CHT!=='undefined')CHT.keep=null;if(w)inp.value='';
    b.classList.add('sent');setTimeout(()=>b.classList.remove('sent'),400);});
  {const _oc=openChat;openChat=function(){const r=_oc.apply(this,arguments);try{draw();}catch(e){}return r;};}
  draw();})();

// 2. a tapped name opens a small menu
(()=>{const el=document.getElementById('log');if(!el)return;
  const mn=document.createElement('div');mn.id='nmMenu';mn.hidden=true;mn.setAttribute('role','menu');document.body.appendChild(mn);
  const shut=()=>{mn.hidden=true;};
  const peerOf=name=>{if(typeof NET==='undefined'||!NET.others)return null;for(const [peer,o] of NET.others)if(o&&String(o.n).toLowerCase()===name.toLowerCase())return [peer,o];return null;};
  const nameAt=b=>{const t=b.textContent.trim();const m=/^\[(?:From|To) ([^\]]+)\]/.exec(t)||/^\[[^\]]+\]\s*([^:]+):/.exec(t);
    return (m?m[1]:t).replace(/\s*\(guest\)\s*$/,'').replace(/[:\s]+$/,'').trim();};
  el.addEventListener('click',ev=>{const b=ev.target.closest('.l-chat:not(.me) b, .l-whisper b, .l-party b, .l-guild b, .l-room b');if(!b||!P)return;
    const name=nameAt(b);if(!name||name===P.name||/^\[/.test(name))return;
    ev.stopImmediatePropagation();ev.preventDefault();
    const pr=peerOf(name),peer=pr&&pr[0],o=pr&&pr[1],th=qkLang()==='th';
    const items=[['w',th?'💬 กระซิบ':'💬 Whisper']];
    if(peer&&!(o&&o.bot)&&typeof plOpen==='function')items.unshift(['c',th?'👤 แลกของ ดวล และอื่น ๆ':'👤 Trade, duel and more']); // (v2.3.696) the player card
    if(peer&&!(o&&o.bot)&&typeof inParty==='function'&&!inParty(peer)&&(!SOC.party||(typeof selfPeer==='function'&&SOC.party.leader===selfPeer())))items.push(['p',th?'🤝 ชวนเข้าปาร์ตี้':'🤝 Invite to party']);
    if(P.friends&&!P.friends.some(f=>f.toLowerCase()===name.toLowerCase())&&typeof friendToggle==='function')items.push(['f',th?'⭐ เพิ่มเพื่อน':'⭐ Add friend']);
    if(typeof isMuted==='function'&&typeof muteToggle==='function')items.push(['m',isMuted(name)?(th?'🔊 เลิกปิดเสียง':'🔊 Unmute'):(th?'🔇 ปิดเสียง':'🔇 Mute')]);
    mn.innerHTML=`<div class="nmT">${esc(name)}</div>`+items.map(([k,l])=>`<button type="button" role="menuitem" data-k="${k}">${l}</button>`).join('');
    mn.dataset.name=name;mn.dataset.peer=peer||'';mn.hidden=false;
    const r=b.getBoundingClientRect(),w=mn.offsetWidth,h=mn.offsetHeight;
    mn.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left))+'px';mn.style.top=(r.top-h-6>8?r.top-h-6:Math.min(innerHeight-h-8,r.bottom+6))+'px';},true);
  mn.addEventListener('click',ev=>{const b=ev.target.closest('[data-k]');if(!b)return;ev.stopPropagation();const name=mn.dataset.name,peer=mn.dataset.peer;shut();sfx('click');
    if(b.dataset.k==='w'){openChat();const i=$('#chatIn');i.value=`/w ${name} `;i.focus();i.setSelectionRange(i.value.length,i.value.length);}
    else if(b.dataset.k==='c'&&peer)plOpen(peer);
    else if(b.dataset.k==='p'&&peer){soc('partyInvite',{peer});addLog(qkLang()==='th'?`ส่งคำชวนเข้าปาร์ตี้ถึง ${name} แล้ว`:`Party invite sent to ${name}.`,'l-sys');}
    else if(b.dataset.k==='f')friendToggle(name,true);
    else if(b.dataset.k==='m')muteToggle(name,!isMuted(name));});
  addEventListener('pointerdown',ev=>{if(!mn.hidden&&!ev.target.closest('#nmMenu'))shut();},true);
  addEventListener('keydown',ev=>{if(ev.key==='Escape')shut();});})();

// 3. Guild and Room tabs only while you are in one
function chtTabsShow(){const t=document.getElementById('logTabs');if(!t)return;
  const g=t.querySelector('[data-tab="guild"]'),r=t.querySelector('[data-tab="room"]'),tab=SOC.tab||'all';
  if(g)g.hidden=!(typeof GD!=='undefined'&&GD.g)&&tab!=='guild';
  if(r)r.hidden=!(typeof CR!=='undefined'&&CR.room)&&tab!=='room';}
setInterval(()=>{try{chtTabsShow();}catch(e){}},1000);chtTabsShow();

{const st=document.createElement('style');st.textContent=`
#qkRow{display:none}
body.touchui #qkRow{display:flex;flex:1 1 100%;order:0;gap:6px;overflow-x:auto;scrollbar-width:none;padding:0 0 8px;margin:0;-webkit-overflow-scrolling:touch}
body.touchui #qkRow::-webkit-scrollbar{display:none}
#qkRow .qk{flex:none;min-height:36px;padding:0 12px;border-radius:18px;border:1px solid rgba(232,194,90,.45);background:rgba(40,30,16,.85);color:#f3e6c8;
  font:600 14px var(--ui,system-ui);white-space:nowrap;cursor:pointer}
#qkRow .qk:active,#qkRow .qk.sent{background:#e8c25a;color:#2a1a04}
body.touchui.chatopen #log,body.touchui.thumbq.chatopen #log{bottom:calc((var(--pckb,0px) + var(--qkbar,184px)) / var(--qkz,1))!important}
#logTabs [data-tab][hidden]{display:none!important}
#nmMenu{position:fixed;z-index:70;min-width:170px;background:linear-gradient(#2a1d10,#1a120a);border:1.5px solid #c89a4a;border-radius:12px;padding:6px;box-shadow:0 8px 24px rgba(0,0,0,.6)}
#nmMenu[hidden]{display:none}
#nmMenu .nmT{font:800 13px var(--ui,system-ui);color:#ffd77a;padding:4px 8px 6px;border-bottom:1px solid rgba(200,154,74,.3);margin-bottom:4px}
#nmMenu button{display:block;width:100%;text-align:left;min-height:40px;padding:0 10px;border:0;border-radius:8px;background:none;color:#f3e6c8;font:600 14px var(--ui,system-ui);cursor:pointer}
#nmMenu button:hover,#nmMenu button:active{background:rgba(255,215,122,.15)}`;document.head.appendChild(st);}

// (v2.3.673, owner report: the bar covered the last chat line) the chat ends where the bar really starts: its height is
// measured (it differs by phone, text size and the safe area at the bottom), not a fixed number
function qkFit(){const cb=document.getElementById('chatbar'),lg=document.getElementById('log'),B=document.body;if(!cb||!lg||cb.hidden||!B.classList.contains('chatopen'))return;
  const h=Math.ceil(cb.getBoundingClientRect().height),z=+getComputedStyle(lg).zoom||1;if(h===qkFit.h&&z===qkFit.z)return;qkFit.h=h;qkFit.z=z;
  const end=lg.scrollHeight-lg.scrollTop-lg.clientHeight<60;B.style.setProperty('--qkbar',h+'px');B.style.setProperty('--qkz',z);if(end)lg.scrollTop=lg.scrollHeight;}
{const cb=document.getElementById('chatbar');if(cb&&typeof ResizeObserver!=='undefined')new ResizeObserver(()=>qkFit()).observe(cb,{box:'border-box'});
  const _oc=openChat;openChat=function(){const r=_oc.apply(this,arguments);requestAnimationFrame(()=>{qkFit();const l=document.getElementById('log');if(l&&document.body.classList.contains('chatopen'))l.scrollTop=l.scrollHeight;});return r;};}

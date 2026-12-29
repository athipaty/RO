"use strict";
/* ================= What people play on, for admins (v2.3.757, owner request) =================
   Menu > Friends > Online now: an admin sees a small label on each player: Android, iPhone/iPad or computer, and whether it
   is the browser, the game added to the home screen (app 1) or the app from Google Play (app 2, the test for now). The game tells the server when it joins (js/net.js, devKind()); the server keeps it
   in memory only while the player is connected and answers "modDevices" to admins alone (routes/embervale/mod.js). */
const WDEV={peers:{},at:-1e9,busy:false};
// opened by the app from Google Play (the closed test for now)? Chrome says so in the referrer of the first page; kept for this visit
const WD_PLAY=(()=>{const K='sigilheart.playapp';let on=false;try{on=/^android-app:\/\/com\.sigilheart\.game/.test(document.referrer||'');if(on)sessionStorage.setItem(K,'1');else on=sessionStorage.getItem(K)==='1';}catch(e){}return on;})();
function devKind(){const ua=navigator.userAgent||'',pad=/Macintosh/.test(ua)&&navigator.maxTouchPoints>1;let app=false;
  try{app=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true||/; wv\)/.test(ua);}catch(e){}
  return {os:/Android/i.test(ua)?'Android':/iPhone|iPad|iPod/i.test(ua)||pad?'iOS':/Windows/i.test(ua)?'Windows':/Mac OS/i.test(ua)?'Mac':/Linux|CrOS/i.test(ua)?'Linux':'Other',app:WD_PLAY?2:app?1:0};}
function wdAsk(){if(!MOD.admin||!MOD.sock||WDEV.busy||performance.now()-WDEV.at<4000)return;WDEV.busy=true;WDEV.at=performance.now();
  MOD.sock.timeout(8000).emit('modDevices',{},(err,d)=>{WDEV.busy=false;if(err||!d||!d.peers)return;const was=JSON.stringify(WDEV.peers);WDEV.peers=d.peers;
    if(JSON.stringify(WDEV.peers)!==was&&panelKind==='friends'&&document.querySelector('#panel .ploL')){const y=panel.scrollTop;refreshPanel();panel.scrollTop=y;}});}
const wdPlayWord=()=>typeof LP_OUT!=='undefined'&&LP_OUT?plT('Google Play app','แอป Google Play'):plT('🧪 test app','🧪 แอปทดสอบ');
function wdTag(peer,o){if(!MOD.admin)return '';if(o&&o.bot)return `<span class="wdev">🤖 ${plT('Bot','บอท')}</span>`;
  const d=WDEV.peers[peer];if(!d)return '';const phone=d.os==='Android'||d.os==='iOS';
  return `<span class="wdev${d.app===2?' play':''}">${phone?'📱':'💻'} ${phone?d.os:plT('Computer','คอม')+(/^(Windows|Mac|Linux)$/.test(d.os)?' · '+d.os:'')} · ${d.app===2?'':d.app?plT('home screen','หน้าจอโฮม'):plT('browser','เว็บ')}${d.app===2?wdPlayWord():''}</span>`;}
/* (v2.3.784, owner request) a player who signed up to test the app but plays outside it: a button that invites them to play in
   the app. Their game shows the card (js/testerpop.js tpopInvited). The server knows who signed up by the account (ts: 1 signed
   up, 2 also in the Play Console, so the link works for them) and only takes invites from admins. */
const WDI={}; // peer -> 'busy' | 'ok' | why not
const WDI_WHY={gone:['They just left','ออกจากเกมไปแล้ว'],inapp:['Already in the app','อยู่ในแอปแล้ว'],nottester:['Not on the tester list','ไม่อยู่ในรายชื่อผู้ทดสอบ'],recent:['Invited a moment ago','เพิ่งเชิญไป รออีกสักพัก'],
  old:['Their game is an older version: it cannot show the card yet','เกมของเขายังเป็นเวอร์ชันเก่า การ์ดยังไม่ขึ้น'],failed:['Could not send, try again','ส่งไม่สำเร็จ ลองใหม่']};
function wdInvite(peer){const d=MOD.admin&&WDEV.peers[peer];if(!d||!d.ts||d.app===2||!tsShow())return '';const s=WDI[peer];
  if(d.ts===1)return `<div class="wdinv note">🧪 ${plT('Signed up to test · email not in the Play Console yet','สมัครทดสอบแล้ว · ยังไม่ได้ใส่อีเมลใน Play Console')}</div>`;
  const why=WDI_WHY[s];return `<button type="button" class="wdinv${s==='ok'?' ok':''}" data-act="wdinvite" data-arg="${esc(peer)}" ${s==='busy'||s==='ok'?'disabled':''}>${s==='busy'?plT('Sending…','กำลังส่ง…'):s==='ok'?plT('✓ Invited, the card is on their screen soon','✓ เชิญแล้ว การ์ดจะขึ้นในจอเขา'):plT('📲 Invite to play in the app','📲 เชิญให้เล่นในแอป')}${why?`<small>${plT(...why)}</small>`:''}</button>`;}
function wdInvSet(peer,s){if(s)WDI[peer]=s;else delete WDI[peer];if(panelKind==='friends'&&document.querySelector('#panel .ploL')){const y=panel.scrollTop;refreshPanel();panel.scrollTop=y;}}
PANEL_ACTS.wdinvite=peer=>{if(!MOD.admin||WDI[peer]==='busy')return;sfx('click');if(!MOD.sock||!MOD.sock.connected){wdInvSet(peer,'failed');return;}wdInvSet(peer,'busy');
  MOD.sock.timeout(9000).emit('modAppInvite',{peer},(e,r)=>{const ok=!e&&r&&r.ok;wdInvSet(peer,ok?'ok':r&&WDI_WHY[r.err]?r.err:'failed');setTimeout(()=>wdInvSet(peer,''),ok?600000:8000);});};
{const st=document.createElement('style');st.textContent='#panel .wdinv{display:block;width:100%;box-sizing:border-box;margin:-2px 0 4px;min-height:42px;padding:7px 12px;border-radius:12px;font:800 14px/1.3 Inter,var(--ui);text-align:center}#panel button.wdinv{border:1px solid #eaffd0;background:linear-gradient(180deg,#c9f29a,#74bf48);color:#16300a;cursor:pointer;touch-action:manipulation}#panel .wdinv small{display:block;font-weight:600;font-size:12px}#panel .wdinv.ok,#panel .wdinv.note{border:1px solid rgba(166,240,176,.35);background:rgba(110,220,130,.14);color:#a6f0b0}#panel .wdinv.note{min-height:0;font-weight:600;font-size:12.5px;color:#e8dcb8}.plon .wdev{align-self:flex-start;margin-top:3px;font:700 11.5px/1 Inter,var(--ui);padding:4px 8px;border-radius:9px;background:rgba(120,190,255,.16);color:#a9d4ff}.plon .wdev.play{background:rgba(110,220,130,.2);color:#a6f0b0}';document.head.appendChild(st);}

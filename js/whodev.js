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
{const st=document.createElement('style');st.textContent='.plon .wdev{align-self:flex-start;margin-top:3px;font:700 11.5px/1 Inter,var(--ui);padding:4px 8px;border-radius:9px;background:rgba(120,190,255,.16);color:#a9d4ff}.plon .wdev.play{background:rgba(110,220,130,.2);color:#a6f0b0}';document.head.appendChild(st);}

"use strict";
/* ================= multiplayer: see each other + chat (live room) ================= */
const NET={myId:Math.random().toString(36).slice(2,10),zt:0,evs:[],hits:[],evId:0,hitId:0,evSeen:new Map(),wasClient:false,myEmote:null,room:null,others:new Map(),chatId:Date.now(),myChat:[],lastSent:'',sendT:0,warned:false};
const clean=(s,n)=>String(s??'').replace(/[\u0000-\u001f\u007f-\u009f­​-‏‪-‮⁠-⁯﻿]/g,'').trim().slice(0,n);
const fin=v=>Number.isFinite(+v)?+v:0;
/* Outside claude.ai (e.g. on Vercel) players meet through a free public MQTT broker.
   Each player keeps one retained message with their presence; the broker clears it when they leave. */
const ROOM=(new URLSearchParams(location.search).get('room')||'').replace(/[^a-z0-9-]/gi,'').slice(0,24).toLowerCase();
const NET_BROKER='wss://broker.emqx.io:8084/mqtt',NET_TOPIC='embervale-game/v1/world'+(ROOM?'/'+ROOM:'');
// (v2.3.746) asked for with crossorigin, so an error inside it says what went wrong instead of only "Script error."; if that
// is refused, once more the plain way
function loadScript(src,plain){return new Promise((ok,no)=>{const s=document.createElement('script');if(!plain)s.crossOrigin='anonymous';s.src=src;s.onload=ok;
  s.onerror=e=>plain?no(e):loadScript(src,true).then(ok,no);document.head.appendChild(s);});}
function mqttRoom(){
  return (window.mqtt?Promise.resolve():loadScript('https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js')).then(()=>new Promise((res,rej)=>{
    const me=Math.random().toString(36).slice(2,12),base=NET_TOPIC+'/p/',topic=base+me,seen=new Map();
    let cb=null,onClose=null,last=null,ready=false;
    const c=mqtt.connect(NET_BROKER,{clientId:'ev_'+me,clean:true,keepalive:20,reconnectPeriod:3000,connectTimeout:10000,
      will:{topic,payload:'',retain:true,qos:0}});
    const pub=()=>{if(last&&c.connected)c.publish(topic,JSON.stringify({...last,_t:Date.now()}),{retain:true,qos:0});};
    const leave=id=>{if(seen.delete(id)&&cb)cb({joined:[],updated:[],left:[{peer:id}]});};
    const room={presence(s){last=s;pub();return Promise.resolve();},
      onPeers(f,closed){cb=f;onClose=closed;}};
    c.on('connect',()=>{c.subscribe(base+'+');pub();if(!ready){ready=true;res(room);}});
    c.on('error',e=>{if(!ready){ready=true;c.end(true);rej(e);}});
    c.on('message',(t,buf,pk)=>{const id=t.slice(base.length);if(id===me||!cb||buf.length>12000)return;
      if(!buf.length)return leave(id);
      let p;try{p=JSON.parse(buf.toString());}catch(e){return;}
      // live messages are always fresh; only an old retained message (left behind by a crashed tab) is skipped
      if(!p||typeof p!=='object'||(pk&&pk.retain&&Date.now()-fin(p._t)>300000))return;
      const was=seen.has(id);seen.set(id,Date.now());const e={peer:id,presence:p};
      cb({joined:was?[]:[e],updated:was?[e]:[],left:[]});});
    setInterval(()=>{pub();const cut=Date.now()-15000;for(const[id,t]of seen)if(t<cut)leave(id);},5000);
    addEventListener('pagehide',()=>{try{c.publish(topic,'',{retain:true,qos:0});c.end();}catch(e){}});
  }));
}
/* Player account: logging in keeps your character on the server so you can play from any device. */
const ACC={token:null,username:null,cloud:null,loaded:false};
try{const a=JSON.parse(localStorage.getItem('embervale.account')||'null');if(a&&a.token){ACC.token=a.token;ACC.username=a.username;}}catch(e){}
/* Our own game server (embervale-server on Render, the game-only service of center-kitchen-backend since v1.85.1). Override with ?server=https://... for testing. */
const SERVER=(()=>{const s=new URLSearchParams(location.search).get('server');return /^https?:\/\/[\w.:-]+$/.test(s||'')?s:'https://embervale-server.onrender.com';})();
function serverRoom(){
  return (window.io?Promise.resolve():loadScript('https://cdn.jsdelivr.net/npm/socket.io-client@4.8.1/dist/socket.io.min.js')).then(()=>new Promise((res,rej)=>{
    const sock=io(SERVER+'/embervale',{transports:['websocket'],auth:{token:ACC.token||undefined},reconnectionDelayMax:8000});
    NET.sock=sock; // js/ping.js times a round trip on it
    socialAttach(sock);if(typeof guildAttach==='function')guildAttach(sock);if(typeof modAttach==='function')modAttach(sock);if(typeof arenaAttach==='function')arenaAttach(sock);if(typeof guildwarAttach==='function')guildwarAttach(sock);if(typeof roomsAttach==='function')roomsAttach(sock);
    const seen=new Map();let cb=null,last=null,ready=false; // peer id -> latest {peer,presence,guest}
    const fail=setTimeout(()=>{if(!ready){ready=true;sock.close();rej(new Error('timeout'));}},9000);
    // players already in the channel arrive before the game listens, so hand them over when it does
    const room={presence(s,full){last=full||s;if(sock.connected)sock.emit('presence',s);return Promise.resolve();},onPeers(f){cb=f;if(seen.size)f({joined:[...seen.values()],updated:[],left:[]});},server:true,
      relogin(){sock.auth={token:ACC.token||undefined};sock.disconnect();sock.connect();}};
    sock.on('connect',()=>sock.emit('join',{room:ROOM||'world',pb:3,dv:typeof devKind==='function'?devKind():undefined})); // pb (v2.3.126): other players' updates come batched, see 'peers'; pb:2 (v2.3.127): only what changed; pb:3 (v2.3.128): one far batch
    sock.on('joined',m=>{NET.channel=m.channel;NET.account=m.account||null;NET.srvDelta=m.pd===1;NET.pPrev=null; // a new connection starts with a whole update
      const now=new Set((m.peers||[]).map(p=>p.peer));
      const left=[...seen.keys()].filter(id=>!now.has(id)).map(peer=>({peer}));for(const p of left)seen.delete(p.peer);
      const joined=(m.peers||[]).filter(p=>!seen.has(p.peer));for(const p of m.peers||[])seen.set(p.peer,p);
      if(cb&&(left.length||joined.length))cb({joined,updated:[],left});
      if(last)sock.emit('presence',last);
      if(!ready){ready=true;clearTimeout(fail);res(room);}else{NET.status='online';updateOnline();}});
    sock.on('peer',p=>{if(!p||!p.peer)return;const was=seen.has(p.peer);seen.set(p.peer,p);if(cb)cb({joined:was?[]:[p],updated:was?[p]:[],left:[]});});
    // (v2.3.126) the server gathers everyone's latest update in the area and sends them together about 20 times a second
    // (it used to send each one on its own, which was most of the server's work with many players); our own entry is skipped
    sock.on('peers',b=>{if(!b||!Array.isArray(b.p))return;const joined=[],updated=[];
      // f:1 (v2.3.128): the slim copies of everyone in the channel; the players in our own area come in full in the near batches
      for(let p of b.p){if(!p||!p.peer||p.peer===sock.id)continue;if(b.f===1&&p.presence&&p.presence.z===zoneId&&seen.has(p.peer))continue;
        // (v2.3.127) {peer,pd,_rm}: only the fields that changed, applied to what we have of that player (none yet: wait for a whole one)
        if(p.pd&&typeof p.pd==='object'){const o=seen.get(p.peer);if(!o||!o.presence)continue;const pr=Object.assign({},o.presence,p.pd);if(Array.isArray(p._rm))for(const k of p._rm)delete pr[k];p={...o,presence:pr};}
        (seen.has(p.peer)?updated:joined).push(p);seen.set(p.peer,p);}
      if(cb&&(joined.length||updated.length))cb({joined,updated,left:[]});});
    // server-run monsters: the server acts as the region's monster host (wb: the world boss, if one is in this region)
    // (v1.84.0) between full lists the server sends only the monsters that changed (md: [index, x, y, hp, flags]); a change
    // list with no full list to apply it to is skipped (the next full list comes within 2 s)
    sock.on('mobs',m=>netMobsMsg(m));
    sock.on('wboss',m=>{if(m&&typeof m==='object'&&typeof onWorldBoss==='function')onWorldBoss(m);});
    sock.on('left',p=>{if(cb&&p&&seen.delete(p.peer))cb({joined:[],updated:[],left:[{peer:p.peer}]});});
    sock.on('disconnect',()=>{if(ready){NET.status='connecting';updateWho();}});
    // a banned account is turned away with a message; it does not fall back to the public broker
    sock.on('connect_error',err=>{const msg=String(err&&err.message||'');
      if(msg.startsWith('banned:')){sock.close();const e=new Error(msg.slice(7).trim());e.banned=true;if(!ready){ready=true;clearTimeout(fail);rej(e);}else if(typeof modNotice==='function')modNotice('Account banned',e.message);return;}
      // (v2.3.130) launch day: the server is full; the game keeps playing on its own and tries again (netConnect)
      if(msg.startsWith('busy:')&&!ready){ready=true;clearTimeout(fail);sock.close();const e=new Error(msg.slice(5).trim());e.busy=true;rej(e);return;}
      if(!ready){ready=true;clearTimeout(fail);sock.close();rej(new Error('connect failed'));}});
  }));
}
function netConnect(tries=0){
  // wait until every script has loaded, so each module (guilds, reports...) can hook into the connection
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',()=>netConnect(tries),{once:true});return;}
  if(!window.claude?.use){
    let framed=true;try{framed=window.top!==window;}catch(e){}
    if(framed&&tries<12){setTimeout(()=>netConnect(tries+1),500);return;}
    NET.relay=true;NET.status='connecting';$('#online').textContent='Connecting…';updateWho();
    serverRoom().catch(e=>{if(e&&(e.banned||e.busy))throw e;NET.viaBroker=true;return mqttRoom();}).then(room=>{NET.room=room;if(NET.wasBusy){NET.wasBusy=false;addLog('You are connected now. Welcome!','l-good');}
      room.onPeers(ch=>{
        for(const p of ch.left){const o=NET.others.get(p.peer);if(o&&o.n)addLog(`${o.n} left.`);NET.others.delete(p.peer);}
        for(const p of ch.joined)ingest(p);for(const p of ch.updated)ingest(p);updateOnline();});
      NET.status='online';updateOnline();NET.lastSent='';}).catch(e=>{
        // full house (v2.3.130): no public backup either (it would fill up too); try our server again in about a minute
        if(e&&e.busy){NET.status='busy';updateOnline();updateWho();if(!NET.wasBusy)addLog('The server is full right now. You can keep playing on your own; we will connect you as soon as there is room.','l-sys');
          NET.wasBusy=true;setTimeout(()=>{if(!NET.room)netConnect();},45000+Math.random()*30000);return;}
        NET.relay=false;NET.status='offline';updateOnline();if(e&&e.banned&&typeof modNotice==='function')modNotice('Account banned',e.message);});
    return;}
  window.claude.use('room').then(room=>{
    if(!room){updateOnline();return;}
    NET.room=room;
    room.onPeers(ch=>{
      for(const p of ch.left){const o=NET.others.get(p.peer);if(o&&o.n)addLog(`${o.n} left.`);NET.others.delete(p.peer);}
      for(const p of ch.joined)if(!p.sameTab)ingest(p);
      for(const p of ch.updated)if(!p.sameTab)ingest(p);
      updateOnline();
    },()=>{NET.room=null;NET.others.clear();updateOnline();});
    updateOnline();NET.lastSent='';
  }).catch(()=>updateOnline());
}
function ingest(p){
  const s=p.presence||{};if(s.v!==1)return;
  let o=NET.others.get(p.peer);const fresh=!o;
  if(!o){o={peer:p.peer,rx:fin(s.x),ry:fin(s.y),seen:0,bubble:null,walkT:0};NET.others.set(p.peer,o);}
  o.n=clean(s.n,16)||'Traveller';o.cls=CLASSES[s.c]?s.c:'novice';o.z=s.z==='spire'?'spire_':ZONES[s.z]?s.z:'town';
  // their walk (v1.19.6): speed, direction and the next points of a tapped path, so we can show where they are now
  o.mvNew=s.sp!==undefined;o.sp=clamp(fin(s.sp),0,800);o.vx=clamp(fin(s.vx),-800,800);o.vy=clamp(fin(s.vy),-800,800);o.mvOn=!!s.mv;
  o.wp=Array.isArray(s.wp)?s.wp.slice(0,4).map(w=>Array.isArray(w)?[clamp(fin(w[0]),0,4000),clamp(fin(w[1]),0,4000)]:null).filter(Boolean):null;
  o.x=clamp(fin(s.x),0,4000);o.y=clamp(fin(s.y),0,4000);if(!s.mv||o.face===undefined)o.face=s.f<0?-1:1;netSnap(o,fin(s.ts),o.z!==o.lastZ);o.lastZ=o.z;{const lv=clamp(Math.floor(fin(s.lv)),1,99);if(!fresh&&o.lv&&lv>o.lv&&typeof otherLevelUp==='function')otherLevelUp(o,lv);o.lv=lv;}
  o.pg=clamp(Math.round(fin(s.pg)),0,9999);o.pn=clamp(Math.round(fin(s.pn)),0,9999);o.moving=!!s.mv;o.sitting=!!s.st;o.back=!!s.b;o.look=lookDecode(s.lk);o.wd=typeof wardParse==='function'&&s.wd?wardParse(s.wd):null;o.rb=s.rb===1?1:0;if(o.look&&s.bt>=1&&s.bt<BUILD_NAMES.length&&s.bt===Math.floor(s.bt))o.look.body=s.bt;o.vd=s.vd?clean(s.vd,30):null;o.dead=!!s.d;o.wid=typeof s.w==='string'&&ITEMS[s.w]&&ITEMS[s.w].type==='weapon'?s.w:null;o.guest=!!p.guest;
  {const hp0=o.hp;o.hurtT=(typeof hp0==='number'&&fin(s.hp)<hp0&&!s.d)?now:o.hurtT;if(s.d&&!o.wasDown)o.deadT=now;o.wasDown=!!s.d;}o.cs=typeof s.cs==='string'&&SKILLS[s.cs]?s.cs:null;o.ct=s.ct===1;o.ctt=s.ctt===1||s.ctt===3?s.ctt:2;o.ctd=typeof cdRead==='function'?cdRead(s.ctd):0;o.rd=typeof rideRead==='function'?rideRead(s.rd):null;o.cr=typeof chatroomRead==='function'?chatroomRead(s.cr):null;if(typeof bondRead==='function')bondRead(o,s);if(typeof groundRead==='function')groundRead(o,s);
  o.hat=typeof s.h==='string'&&ITEMS[s.h]&&ITEMS[s.h].type==='head'?s.h:null;o.fc=typeof s.fg==='string'&&ITEMS[s.fg]&&ITEMS[s.fg].type==='face'?s.fg:null;o.mo=typeof s.mg==='string'&&ITEMS[s.mg]&&ITEMS[s.mg].type==='mouth'?s.mg:null;o.ar=typeof s.ar==='string'&&ITEMS[s.ar]&&ITEMS[s.ar].type==='armor'?s.ar:null;o.sh=typeof s.sh==='string'&&ITEMS[s.sh]&&ITEMS[s.sh].type==='shoes'?s.sh:null;o.hp=clamp(fin(s.hp),0,100);o.mh=clamp(fin(s.mh),0,1e7);o.df=clamp(fin(s.df),0,1e5);o.fl=clamp(fin(s.fl),0,1e4);if(typeof pvpCounterIn==='function')pvpCounterIn(o,s);if(typeof hideIn==='function')hideIn(o,s);if(typeof awIn==='function')awIn(o,s);{const kd=s.kd===1&&!s.d;if(kd&&!o.kd)o.kdT=now;o.kd=kd;o.br=s.br===1?1:0;}o.pv=s.pv===1?1:0;o.al=Number.isInteger(s.al)&&s.al>0&&s.al<64?s.al:0;
  o.bot=s.bot===1; // (v2.3.309) a helper bot run by the server (worldbots.js): counted online (v2.3.310), listed as a helper in the who list
  o.guild=typeof guildTag==='function'?guildTag(p.guild):null;o.id=clean(s.id,16)||null;o.zt=fin(s.zt);o.hd=!!s.hd;
  o.mb=Array.isArray(s.mb)&&s.mb.length<=80?s.mb:null;o.ev=Array.isArray(s.ev)?s.ev.slice(-24):[];o.hx=Array.isArray(s.hx)?s.hx.slice(-24):[];o.hv=Array.isArray(s.hv)?s.hv.slice(-12):[];o.gl=typeof readGroundLoot==='function'?readGroundLoot(s.gl):[];o.tg=Number.isInteger(s.tg)&&s.tg>=0&&s.tg<500?s.tg:-1;o.pt=typeof petRead==='function'?petRead(s.pt):null;o.ti=typeof titleRead==='function'?titleRead(s.ti):null;
  if(s.em&&typeof s.em==='object'&&EMOTE_KEYS.includes(s.em.k)&&!(typeof isMuted==='function'&&isMuted(o.n))){const id=fin(s.em.i);if(id>(o.emSeen||0)){const first=!o.emSeen;o.emSeen=id;if(!(fresh&&first&&Math.abs(Date.now()-fin(s.em.t))>4000)){o.emote={k:s.em.k,start:now};if(o.z===zoneId)sfx('pop');}}}
  if(typeof supportRecv==='function')supportRecv(o,s.sp,fresh);
  if(typeof scRecv==='function')scRecv(o,s.sc,fresh);if(typeof rsRecv==='function')rsRecv(o,s.rf,fresh); // (v2.3.312) sharefx.js
  if(typeof duelRecv==='function')duelRecv(o,s.dl,fresh);
  if(fresh&&!o.bot){addLog(`${o.n} (${CLASSES[o.cls].name} Lv ${o.lv}) is online.`,'l-good');friendSeen(o.n);}
  const msgs=Array.isArray(s.ch)?s.ch.slice(-4):[];
  for(const m of msgs){
    if(!m||typeof m!=='object')continue;const id=fin(m.i);if(id<=o.seen)continue;o.seen=id;
    if(fresh&&!(Math.abs(Date.now()-fin(m.t))<120000))continue;
    if(m.k){const t=announceText(o.n,clean(m.k,8),typeof m.v==='number'?m.v:clean(m.v,16));if(t){addLog('★ '+t,'l-rare');sfx('ping');}continue;}
    const txt=clean(m.s,120);if(!txt||typeof isMuted==='function'&&isMuted(o.n))continue;
    o.bubble={txt,until:now+7};chatLog(o.n,txt,o.z,false,o.guest);sfx('ping');
  }
}
// real players only (for "nobody else yet"); the online number counts the helper bots too (owner request, v2.3.310)
function netPeople(){let n=0;for(const o of NET.others.values())if(!o.bot)n++;return n;}
const onlineWord=()=>typeof LANG!=='undefined'&&LANG==='th'?'ออนไลน์':'Online';
function updateOnline(){const el=$('#online');
  if(!NET.room){el.textContent=window.claude?.use||NET.relay===false?'Solo · chat offline':'Solo';return;}
  el.textContent=onlineWord(); // (v2.3.751, owner request) no number of players on screen
  updateWho();}
function updateWho(){
  const b=$('#onlineBadge'),list=$('#whoList');
  if(!NET.room){b.textContent=NET.status==='connecting'?'○ Connecting…':NET.status==='busy'?'○ Server full · retrying':'○ Offline · solo';b.classList.add('off');list.hidden=true;return;}
  b.classList.remove('off');b.textContent='● '+onlineWord()+(NET.channel?` · ch ${NET.channel}`:'');
  list.textContent='';
  const row=(name,o,me,peer)=>{const d=document.createElement('div');d.className='who'+(me?' me':'')+(peer&&inParty(peer)?' party':'');
    const nm=document.createElement('b');nm.textContent=name+(me?' (you)':'');
    const info=document.createElement('span');const z=o.z||zoneId;info.textContent=`${CLASSES[o.cls]?.name||'Novice'} Lv ${o.lv||1} · ${ZONES[z]?.name||''}${!me&&z===zoneId?' · here':''}${o.guild?' · '+o.guild.n:''}${typeof pingText==='function'?pingText(me?NET.ping:o.pg):''}`;
    d.append(nm,info);
    // (v2.3.313, user request) no "Helper bot" line under the helpers any more; they just have no buttons
    if(peer&&o.bot){}
    else if(peer&&P&&NET.room&&NET.room.server){const bs=document.createElement('div');bs.className='wb';
      const mk=(label,fn)=>{const b=document.createElement('button');b.className='btn small';b.type='button';b.textContent=label;b.addEventListener('click',ev=>{ev.stopPropagation();fn();});bs.appendChild(b);};
      if(!inParty(peer)&&(!SOC.party||SOC.party.leader===selfPeer()))mk('Invite',()=>soc('partyInvite',{peer}));
      if(typeof canInvite==='function'&&canInvite()&&!o.guild&&!o.guest)mk('Guild',()=>gsoc('guildInvite',{peer}));
      if(inParty(peer)&&typeof followStart==='function')mk(following(peer)?'Stop':'Follow',()=>{if(following(peer))followStop(`You stopped following ${name}.`);else followAsk(peer);updateWho();});
      mk('Whisper',()=>{openChat();$('#chatIn').value=`/w ${name} `;});
      if(o.z===zoneId&&typeof duelChallenge==='function'&&!DUEL)mk('Duel',()=>duelChallenge(peer));
      if(o.vd)mk('Shop',()=>soc('vendView',{peer}));else if(o.z===zoneId)mk('Trade',()=>{if(typeof trAcct!=='function'||trAcct())soc('tradeRequest',{peer});});
      if(!P.friends.some(f=>f.toLowerCase()===String(name).toLowerCase()))mk('+ Friend',()=>{friendToggle(name,true);updateWho();});
      if(typeof isMuted==='function')mk(isMuted(name)?'Unmute':'Mute',()=>{muteToggle(name,!isMuted(name));updateWho();});
      if(typeof reportOpen==='function')mk('Report',()=>reportOpen(peer,name));
      d.appendChild(bs);}
    list.appendChild(d);};
  if(P)row(P.name,{cls:P.cls,lv:P.lv,z:zoneId,guild:typeof myGuildTag==='function'?myGuildTag():null},true);
  for(const [peer,o] of NET.others)row(o.n,o,false,peer);
  if(!NET.others.size){const d=document.createElement('div');d.className='who muted';d.textContent='Nobody else yet. Send your friend the link!';list.appendChild(d);}
}
function chatLog(name,txt,zone,mine,guest){
  const el=$('#log'),d=document.createElement('div');d.className='l-chat'+(mine?' me':'');
  const b=document.createElement('b');b.textContent=name+(guest?' (guest)':'');d.appendChild(b);
  if(zone&&zone!==zoneId){const i=document.createElement('i');i.textContent=` in ${ZONES[zone].name}`;d.appendChild(i);}
  d.appendChild(document.createTextNode(': '+txt));el.appendChild(d);trimLog(el,60);el.scrollTop=el.scrollHeight;}
function netMobsMsg(m){if(!m||typeof m.z!=='string')return;let mb=null;
      if(Array.isArray(m.mb)){if(m.mb.length>120)return;mb=m.mb;}
      else if(Array.isArray(m.md)&&m.md.length<=120&&NET.srv&&NET.srv.z===m.z&&Array.isArray(NET.srv.mb)){mb=NET.srv.mb.slice();
        for(const d of m.md){if(!Array.isArray(d)||d.length<2)continue;const i=d[0]|0;if(i>=0&&i<mb.length)mb[i]=d.slice(1);}
        // (v2.3.703, dm:1) small moves in one flat list: index, moved x, moved y
        if(Array.isArray(m.mm)&&m.mm.length<=360)for(let k=0;k+2<m.mm.length;k+=3){const i=m.mm[k]|0,o=mb[i];if(Array.isArray(o)&&i>=0)mb[i]=[fin(o[0])+fin(m.mm[k+1]),fin(o[1])+fin(m.mm[k+2]),...o.slice(2)];}}
      if(!mb)return;
      // (v2.3.128, dz:2) en:1: the events are only the new ones, so keep the earlier ones too (two messages can come in one frame)
      // (v2.3.734, player report: "only candy" from bosses) after a server restart the region counts its events from 1 again.
      // A hero who stayed in the region still remembered the old, higher number and skipped every event, the loot too.
      let anew=false;if(m.z===zoneId&&Array.isArray(m.ev)&&m.ev.length){const top=Math.max(0,...m.ev.map(e=>fin(e&&e.i))),had=Math.max(fin(NET.evSeen.get('server')),...(NET.srv&&NET.srv.z===m.z?NET.srv.ev:[]).map(e=>fin(e&&e.i)));
        if(top<had){anew=true;NET.evSeen.set('server',0);}}
      const keep=!anew&&m.en===1&&NET.srv&&NET.srv.z===m.z?NET.srv.ev:[],ev=Array.isArray(m.ev)?(m.en===1?[...keep,...m.ev]:m.ev).slice(-40):keep;
      NET.srv={id:'server',z:m.z,mb,ev,at:now,wb:m.wb&&typeof m.wb==='object'?m.wb:null};}
function sendChat(raw){
  const txt=clean(raw,120);if(!txt||!P)return;
  if(txt[0]!=='/'&&SOC.tab==='party'&&SOC.party){soc('partyChat',{text:txt});return;}
  if(txt[0]==='/'){const[cmd,...rest]=txt.slice(1).split(/\s+/);const k=(cmd||'').toLowerCase();
    if(EMOTE_KEYS.includes(k)){doEmote(k);return;}
    if(chatCommand(k,rest.join(' ')))return;
    addLog(`Unknown command /${k}. Type /help to see them all.`,'l-bad');return;}
  NET.myChat=[...NET.myChat,{i:++NET.chatId,s:txt,t:Date.now()}].slice(-4);
  P.bubble={txt,until:now+7};chatLog(P.name,txt,zoneId,true);sfx('click');NET.lastSent='';NET.sendT=0;
  if(!NET.room&&!NET.warned){NET.warned=true;addLog('Nobody else can hear you here. Open the shared Sigilheart page to chat with other players.');}
}
const CMD_HELP=[['/help','this list'],['/autoloot on|off','auto-hunt collects drops or not'],['/where','your region, position and channel'],['/who','who is online and where'],['/sit, /stand','sit down or get up'],
  ['/exp','your EXP per hour'],['/w Name text, /r text','whisper, reply'],['/invite Name, /p text, /leave, /kick Name','party'],['/friend Name, /unfriend Name, /friends','friends'],['/trade Name, /shop','trade, open a shop'],['/mute Name, /unmute Name, /muted','hide chat, emotes and requests from a player'],['/report Name','tell the admins about a player'],['/roll','roll a number from 1 to 100 for everyone to see'],['/emotes','list emotes (e.g. /heart, /gg)'],['/clear','clear this log']];
function chatCommand(k,arg){
  if(k==='help'||k==='?'||k==='h'){addLog('Commands: '+CMD_HELP.map(([c,d])=>`${c} (${thText(d)})`).join(' · '));return true;}
  if(k==='where'){addLog(`You are in ${Z.D.name} at (${Math.round(P.x/TILE)}, ${Math.round(P.y/TILE)})`+(NET.channel?`, channel ${NET.channel}`:'')+(ROOM?`, room "${ROOM}"`:'')+'.');return true;}
  if(k==='who'||k==='online'){const list=[...NET.others.values()].map(o=>`${o.n} (Lv ${o.lv}, ${ZONES[o.z]?.name||'?'})`);
    addLog(list.length?`${list.length+1} online: you, ${list.join(', ')}`:'Nobody else is online right now.');return true;}
  if(k==='sit'||k==='stand'){if(!P.dead){P.sitting=k==='sit';P.path=[];P.target=null;}return true;}
  if(k==='autoloot'){setAutoLoot(arg?!/^(off|no|0)$/i.test(arg):P.autoLoot===false);return true;}
  if(k==='clear'){[...$('#log').children].forEach(c=>{if(c.id!=='logTabs')c.remove();});return true;}
  if(k==='emotes'||k==='emote'||k==='em'){addLog('Emotes: '+EMOTE_KEYS.map(e=>'/'+e).join(' '));return true;}
  if(k==='exp'){const cut=Date.now()-600000,rec=EXPLOG.filter(x=>x.t>=cut);
    if(!rec.length){addLog('No EXP earned in the last 10 minutes.');return true;}
    const sum=rec.reduce((a,x)=>a+x.e,0),span=Math.max(60000,Date.now()-rec[0].t);
    addLog(`EXP per hour (last ${Math.round(span/60000)} min): ${fmt(sum*3600000/span)} ${P.lv>=99?' · base level is at the cap (99).':` · next level in ${fmt(Math.max(0,expNeed(P.lv)-P.exp))} EXP.`}`);return true;}
  if(k==='w'||k==='whisper'||k==='tell'){const[to,...r]=arg.split(/\s+/);const text=r.join(' ');if(!to||!text){addLog('Usage: /w Name message');return true;}soc('whisper',{to,text});return true;}
  if(k==='r'||k==='reply'){if(!SOC.lastWhisper)addLog('Nobody has whispered to you yet.');else if(arg)soc('whisper',{to:SOC.lastWhisper,text:arg});else addLog(`Usage: /r message (replies to ${SOC.lastWhisper})`);return true;}
  if(k==='p'||k==='party'){if(!SOC.party){addLog('You are not in a party. Invite someone with /invite Name.');return true;}
    if(arg)soc('partyChat',{text:arg});else addLog('Party: '+SOC.party.members.map(m=>m.name).join(', '));return true;}
  if(k==='invite'){if(!arg)addLog('Usage: /invite Name');else invite(arg);return true;}
  if(k==='leave'){if(SOC.party)soc('partyLeave',{});else addLog('You are not in a party.');return true;}
  if(k==='kick'){const peer=findPeerByName(arg);if(peer&&inParty(peer))soc('partyKick',{peer});else addLog('Usage: /kick Name (party leader only)');return true;}
  if(k==='friend'){friendToggle(arg,true);return true;}
  if(k==='unfriend'){friendToggle(arg,false);return true;}
  if(k==='friends'){if(!P.friends.length)addLog('Your friends list is empty. Add someone with /friend Name.');else soc('friends',{names:P.friends});return true;}
  if(k==='trade'){if(!arg)addLog('Usage: /trade Name (stand next to them)');else tradeWith(arg);return true;}
  if(k==='shop'||k==='vend'){PANEL_ACTS.vendsetup();return true;}
  if(k==='roll'){const n=1+Math.floor(Math.random()*100);sendChat(`rolls ${n} (1-100)`);return true;}
  return false;}
function announce(k,v){NET.myChat=[...NET.myChat,{i:++NET.chatId,k,v,t:Date.now()}].slice(-4);NET.lastSent='';NET.sendT=0;}
function announceText(n,k,v){
  if(k==='lv'&&Number.isInteger(v)&&v>1&&v<=99)return `${n} reached base level ${v}!`;
  if(k==='arena'&&typeof v==='string'&&v)return `${n} won an arena match against ${clean(v,40)}!`;
  if(k==='job'&&CLASSES[v])return `${n} became a ${CLASSES[v].name}!`;
  if(k==='sig'&&MOBS[v])return `${n} found a ${MOBS[v].name} Sigil!`;
  if(k==='boss'&&MOBS[v]&&MOBS[v].boss)return `${n} helped defeat the ${MOBS[v].name}!`;
  if(k==='drop'&&ITEMS[v]&&rarityOf(v)>=2)return `${n} found a ${RARITY[rarityOf(v)].name.toLowerCase()} ${ITEMS[v].name}!`;
  if(k==='refine'&&typeof v==='string'){const[r,id]=v.split(':');const it=ITEMS[id];if(it&&['weapon','armor','head','accessory'].includes(it.type)&&+r>=7&&+r<=10)return `${n} refined a +${+r} ${it.name}!`;}
  if(k==='duel'&&typeof v==='string'&&v)return `${n} won a duel against ${v}!`;
  if(k==='story'&&v==='warlord')return `${n} finished the story “The Ember Below” and saved Hearthvale!`;
  if(k==='quest'&&MOBS[v])return `${n} finished a ${MOBS[v].name} hunting contract.`;
  return null;}
/* ---- smooth movement for other players: show them a moment in the past and glide between the positions received ---- */
const NET_DELAY=200; // starting delay (ms behind real time); each player's is then fitted to their connection
function netSnap(o,ts,jump){const t=Date.now(),st=ts>0?ts:t; // positions are kept on the sender's clock
  if(ts>0){const off=t-ts; // our clock minus theirs, plus delivery time: track the fastest delivery seen
    o.offMin=o.offMin===undefined||off<o.offMin?off:o.offMin+(off-o.offMin)*.01;
    // the offset used for playback follows gently, so one quick update never makes the character lurch
    o.off=o.off===undefined||Math.abs(o.offMin-o.off)>250?o.offMin:o.off+(o.offMin-o.off)*(o.offMin<o.off?.15:.05);} // (v2.3.810) sooner when the line turns out quicker than it first looked
  else o.off=0;
  const b=o.buf||(o.buf=[]),last=b[b.length-1];
  // (v2.3.810) they have just reached the spot they tapped: the last update of a walk still says "walking" but has no road any
  // more, and guessing on from it carried them past the spot and back
  if(last&&!jump&&last.wp&&last.wp.length&&o.mvOn&&!(o.wp&&o.wp.length)){const e=last.wp[last.wp.length-1];if(Math.hypot(e[0]-o.x,e[1]-o.y)<16){o.mvOn=false;o.vx=o.vy=0;}}
  // walking, yet on the same spot as the update before: something is in their way, so they are not guessed through it
  const mv0=o.mvOn;if(last&&!jump&&mv0&&last.mv0&&st-last.t>70&&Math.hypot(o.x-last.x,o.y-last.y)<2){o.mvOn=false;o.vx=o.vy=0;}
  // fit the playback delay to this connection: time between updates + how late updates arrive + a margin
  // how late updates arrive: rises a third of the way toward a late one (one spike no longer sets it), then fades
  if(ts>0){const late=t-ts-o.offMin,j=o.jit||0;o.jit=late>j?j+(late-j)*.35:j*.97;}
  if(last&&!jump){const gap=st-last.t;if(gap>20&&gap<400)o.int=o.int?o.int+(gap-o.int)*.1:gap;}
  // since v1.19.2 half an update gap (not a whole one): the rest is bridged by a short guess along their walk (netPos)
  o.dTarget=clamp((o.int||120)*.5+(o.jit||0)*.8+25,70,500);
  if(jump||!last){b.length=0;b.push({t:st-1,x:o.x,y:o.y});}
  else if(st-last.t>300&&(last.x!==o.x||last.y!==o.y))b.push({t:st-110,x:last.x,y:last.y}); // starting to walk after standing still: ease in
  if(last&&st<=last.t)return;const was=o.mvNew&&b.length?netPosC(o):null;b.push({t:st,x:o.x,y:o.y,mv:o.mvOn,mv0,vx:o.vx,vy:o.vy,wp:o.wp,sp:o.sp,nw:o.mvNew});
  if(was){const nw=netPosRaw(o),dx=was[0]-nw[0],dy=was[1]-nw[1];o.corr=Math.hypot(dx,dy)<80?{x:dx,y:dy,t:Date.now()}:null;}if(b.length>20)b.splice(0,b.length-20);}
// (v2.3.810, owner: "make it smooth and fast when I play with another player") an update is already old when it gets here: it
// travelled from their phone to the server and from the server to mine. Both pings (the best of the last ten: a busy phone answers late) are known, so show them most of that
// time further along their walk: where they are now, not where they were. At most NET_AHEAD_MAX ms, so that a stop or a
// turn on a bad connection is never far off.
const NET_AHEAD_MAX=130;
function netAhead(o){const p=typeof NET!=='undefined'&&NET.ping?fin(NET.pingLine)||fin(NET.ping):0;if(!(p>0)||window.__noAhead)return 0;
  const way=(p+Math.min(600,o.pn||fin(o.pg)))/2;
  // walking to a spot they tapped (or on their own): the road and its end are known, so nothing can overshoot and the whole
  // delay is made up, the cushion for uneven delivery (lead) and the glide in netTick included. With the stick: 80% of the trip
  const want=o.wp&&o.wp.length?Math.min(NET_AHEAD_MAX+80,way+fin(o.lead)+22):Math.min(NET_AHEAD_MAX,way*.8);
  o.ahead=o.ahead===undefined?want:o.ahead+(want-o.ahead)*.05;return o.ahead;}
// where a walk sent at e has got to dt seconds later: along the tapped path at their speed, or straight on
function netAdvance(e,dt){if(dt<=0||!(e.mv||e.vx||e.vy))return [e.x,e.y];
  if(e.mv&&e.wp&&e.wp.length&&e.sp){let x=e.x,y=e.y,rem=e.sp*dt;for(const [wx,wy] of e.wp){const d=Math.hypot(wx-x,wy-y);if(d>=rem)return [x+(wx-x)/d*rem,y+(wy-y)/d*rem];x=wx;y=wy;rem-=d;}return [x,y];}
  return [e.x+e.vx*dt,e.y+e.vy*dt];}
// a new update moves the guess a little: that difference fades out over 150 ms instead of showing as a hop
function netPosC(o){const p=netPosRaw(o),c=o.corr;if(!c)return p;const k=1-(Date.now()-c.t)/120;if(k<=0){o.corr=null;return p;}return [p[0]+c.x*k,p[1]+c.y*k];}
// (v2.3.374) an update that arrives late (a busy phone, a slow network) made a walker step back a little and then jump
// ahead to catch up. While someone walks and the difference is small, the drawn position never goes backwards against
// their walk and catches up at no more than 1.5 times their speed; teleports and big corrections still show at once.
function netPos(o){let p=netPosC(o);const t=Date.now(),s=o.shown,l=o.buf&&o.buf[o.buf.length-1];
  if(s&&l&&t-s.t<250){const dx=p[0]-s.x,dy=p[1]-s.y,d=Math.hypot(dx,dy),vx=fin(l.vx),vy=fin(l.vy),v=Math.hypot(vx,vy)||fin(l.sp);
    if(d>0&&d<80&&v>5&&(l.mv||vx||vy)){if((vx||vy)&&dx*vx+dy*vy<0)p=[s.x,s.y];
      else{const mx=v*1.5*(t-s.t)/1000+.5;if(d>mx)p=[s.x+dx/d*mx,s.y+dy/d*mx];}
      if(vx||vy)o.wd0=[vx,vy];}
    // (v2.3.810) they stopped and I had already walked them a few steps further: they stand still there and settle back so slowly
    // that nobody sees it, instead of sliding backwards
    else if(d>0&&d<70&&!l.mv&&o.wd0&&dx*o.wd0[0]+dy*o.wd0[1]<0){const mx=25*(t-s.t)/1000;if(d>mx)p=[s.x+dx/d*mx,s.y+dy/d*mx];}}
  o.shown={x:p[0],y:p[1],t};return p;}
function netPosRaw(o){const b=o.buf;if(!b||!b.length)return [o.x,o.y];
  // players on v1.19.6+ send their walk: show them where they are now (plus a small cushion for uneven delivery)
  {const l=b[b.length-1];if(l.nw){const want=clamp((o.jit||0)*.5+20,20,120);o.lead=o.lead===undefined?want:o.lead+(want-o.lead)*.03;const td=Date.now()-(o.off||0)-o.lead+netAhead(o);
    if(td>=l.t)return netAdvance(l,Math.min(.5,(td-l.t)/1000));
    for(let i=b.length-1;i>0;i--){const a=b[i-1],c=b[i];if(td>=a.t&&td<=c.t){if(Math.hypot(c.x-a.x,c.y-a.y)>300)return [c.x,c.y];const k=(td-a.t)/Math.max(1,c.t-a.t);return [a.x+(c.x-a.x)*k,a.y+(c.y-a.y)*k];}}
    return [b[0].x,b[0].y];}}
  // if we ever run out of positions while they walk, grow the delay by the shortfall at once, then let it shrink slowly
  o.bump=(o.bump||0)*.995;
  const want=Math.min(700,(o.dTarget||NET_DELAY)+o.bump);o.delay=o.delay===undefined?want:o.delay+(want-o.delay)*(want>o.delay?.2:.02);
  const rt=Date.now()-(o.off||0)-o.delay;
  {const l=b[b.length-1],p=b[b.length-2];const ahead=Math.min(220,(o.int||120)+40);if(p&&rt>l.t+ahead&&(l.x!==p.x||l.y!==p.y)&&rt-l.t<600)o.bump=Math.min(400,o.bump+(rt-l.t-ahead)*.5);}
  if(rt<=b[0].t)return [b[0].x,b[0].y];
  for(let i=b.length-1;i>0;i--){const a=b[i-1],c=b[i];if(rt>=a.t&&rt<=c.t){if(Math.hypot(c.x-a.x,c.y-a.y)>300)return [c.x,c.y];const k=(rt-a.t)/Math.max(1,c.t-a.t);return [a.x+(c.x-a.x)*k,a.y+(c.y-a.y)*k];}}
  const l=b[b.length-1],p=b[b.length-2];
  // a short guess past the newest update while they walk (up to one update gap), never once they have stopped
  if(p&&o.moving&&rt-l.t<Math.min(220,(o.int||120)+40)&&l.t-p.t>0&&l.t-p.t<300){const k=(rt-l.t)/(l.t-p.t);return [l.x+(l.x-p.x)*k,l.y+(l.y-p.y)*k];}
  return [l.x,l.y];}
// fighting monsters (a live target, or hurt in the last 3 s): updates go out every 80 ms instead of 125 ms, so the
// others in the region see my swings, spells and steps sooner (v1.49.0)
function netFighting(){return !!(P&&!P.dead&&((P.target&&!P.target.dead&&!P.target.pvp)||now-(P.hurtT||-99)<3));}
function netTick(dt){
  for(const o of NET.others.values()){if(o.z!==zoneId)continue;const[nx,ny]=netPos(o),dx=nx-o.rx,dy=ny-o.ry,d=Math.hypot(dx,dy);
    // small corrections (a guess that was a little off) glide in over a few frames; big moves land at once
    if(d<36&&d>0){const k=Math.min(1,dt*(o.mvOn?40:16));o.rx+=dx*k;o.ry+=dy*k;}else{o.rx=nx;o.ry=ny;}
    if(o.moving||d>.5)o.walkT+=dt;
    // (v2.3.311) only a hero who is walking turns with the walk: a standing hero keeps the facing they sent, so the
    // small glide that settles a guess no longer spins them left and right
    if((o.mvOn||d>3)&&Math.abs(dx-dy)>.3)o.face=sface(dx,dy);}
  // your walk (v1.19.6): velocity from how you actually moved, and an early update when you start, stop, turn or pick a new spot
  if(P){const pv=NET.pv||(NET.pv={x:P.x,y:P.y,vx:0,vy:0,key:''});
    const hs=pv.h||(pv.h=[]),tn=performance.now();hs.push([tn,P.x,P.y]);while(hs.length>2&&tn-hs[0][0]>100)hs.shift();
    if(hs.length>1){const h0=hs[0],sec=(tn-h0[0])/1000;if(sec>.03){const ix=(P.x-h0[1])/sec,iy=(P.y-h0[2])/sec;if(Math.hypot(ix,iy)>900){pv.vx=pv.vy=0;hs.length=0;}else{pv.vx=ix;pv.vy=iy;}}}
    pv.x=P.x;pv.y=P.y;pv.on=Math.hypot(pv.vx,pv.vy)>15;
    const end=P.path&&P.path.length?P.path[P.path.length-1]:null,ang=Math.hypot(pv.vx,pv.vy)>20?Math.round(Math.atan2(pv.vy,pv.vx)/.4):'-';
    const key=(pv.on?1:0)+'|'+(end?Math.round(end.x)+','+Math.round(end.y):ang);
    if(key!==pv.key){pv.key=key;if(performance.now()/1000-(NET.sentRt||0)>.06)NET.sendT=0;}}
  // timed on the real clock (v1.46.1): game time nearly stops during a hit-freeze, which used to hold updates back
  // right when a fight needs them. At least 55 ms apart (18 a second at most): the server drops a player's updates
  // beyond 20 a second, and early sends for every hit could pass that in a fast fight, so hits arrived late in bursts.
  // In a player fight (duel, arena, guild war) updates go out every 66 ms instead of 125 ms.
  const rn=performance.now()/1000;if(!NET.room||!P||rn<NET.sendT)return;if(rn-(NET.sentRt||0)<(NET.viaBroker?.1:.055))return;
  // (v1.84.0) standing still with nothing going on: twice a second is plenty (chat, emotes and new things still go at once)
  const idle=!P.moving&&!P.target&&!P.casting&&!(P.path&&P.path.length)&&!netFighting()&&!(typeof pvpOn==='function'&&pvpOn());
  NET.sendT=rn+(NET.viaBroker?.15:(typeof pvpOn==='function'&&pvpOn()?.066:netFighting()?.08:idle?.5:.125));NET.sentAt=now;NET.sentRt=rn;
  if(typeof netFresh==='function'){NET.hits=netFresh(NET.hits);NET.vh=netFresh(NET.vh);NET.evs=netFresh(NET.evs);}
  const s={v:1,dz:2,dm:1,n:P.name,c:P.cls,z:zoneId,x:Math.round(P.x),y:Math.round(P.y),f:P.face,b:P.back?1:0,lk:lookCode(P.look),...(P.ward&&typeof wardCode==='function'&&(P.ward.dye||P.ward.cape||P.ward.hat)?{wd:wardCode(P.ward)}:{}),rb:P.reborn?1:0,j3:CLASSES[P.cls]&&CLASSES[P.cls].tier===3?1:0,bt:P.look&&P.look.body?P.look.body:0,lv:P.lv,pg:NET.ping?Math.round(NET.ping/10)*10:0,...(NET.ping&&NET.pingLine?{pn:Math.max(10,Math.round(NET.pingLine/10)*10)}:{}),mv:P.moving?1:0,sp:Math.round(S?S.speed:145),...(NET.pv&&NET.pv.on?{vx:Math.round(NET.pv.vx),vy:Math.round(NET.pv.vy)}:{}),...(P.moving&&P.path&&P.path.length?{wp:P.path.slice(0,4).map(w=>[Math.round(w.x),Math.round(w.y)])}:{}),st:P.sitting?1:0,d:P.dead?1:0,
    w:P.eq.weapon?P.eq.weapon.id:null,h:P.eq.head?P.eq.head.id:null,fg:P.eq.face?P.eq.face.id:null,mg:P.eq.mouth?P.eq.mouth.id:null,sh:P.eq.shoes?P.eq.shoes.id:null,ar:P.eq.armor?P.eq.armor.id:null,hp:Math.round(P.hp/Math.max(1,S?S.maxhp:1)*100),mh:S?Math.round(S.maxhp):0,df:S?Math.round(S.def):0,fl:S?Math.round(S.flee):0,...(typeof pvpCounterOut==='function'?pvpCounterOut():{}),...(typeof hideOut==='function'?hideOut():{}),...(typeof awOut==='function'?awOut():{}),...(typeof pvpDowned==='function'&&pvpDowned()?{kd:1}:{}),...(typeof brawlOn==='function'&&brawlOn()?{br:1}:{}),...(typeof pvpSrvOn==='function'&&pvpSrvOn()?{pv:1}:{}),ch:NET.myChat,em:NET.myEmote||null,
    id:NET.myId,zt:NET.zt,vd:typeof TR!=='undefined'&&TR.vend&&!TR.again?TR.vend.title:null,hd:document.hidden?1:0,hx:NET.hits};if(NET.sp&&NET.sp.length)s.sp=NET.sp;if(NET.sc&&NET.sc.length)s.sc=NET.sc;if(NET.rf)s.rf=NET.rf;if(typeof groundPresence==='function'){const g=groundPresence();if(g)s.gz=g;}if(NET.vh&&NET.vh.length)s.hv=NET.vh;{const t=P.target;if(t&&!t.dead&&!t.pvp&&mobs[t.idx]===t)s.tg=t.idx;}if(loot.length&&typeof myGroundLoot==='function'){const gl=myGroundLoot();if(gl.length)s.gl=gl;}if(NET.dl&&NET.dl.length)s.dl=NET.dl;if(typeof petPresence==='function'){const pt=petPresence();if(pt)s.pt=pt;}if(typeof myTitle==='function'){const ti=myTitle();if(ti)s.ti=ti;}if(P.casting&&P.casting.id)s.cs=P.casting.id;if(typeof ridePresence==='function'){const rd=ridePresence();if(rd)s.rd=rd;}if(typeof chatroomPresence==='function'){const cr=chatroomPresence();if(cr)s.cr=cr;}if(typeof cartPresence==='function'&&cartPresence()){s.ct=1;if(typeof cartTier==='function')s.ctt=cartTierOf(P);if(s.ctt===3&&typeof cdSend==='function'){const cd=cdSend();if(cd)s.ctd=cd;}};if(typeof bondPresence==='function'){s.bdv=1;const bd=bondPresence();if(bd)s.bd=bd;}
  if(!zoneHost()&&othersHere()&&mobs.length){s.ev=NET.evs;
    s.mb=mobs.map(m=>[Math.round(m.x),Math.round(m.y),m.dead?0:Math.round(clamp(m.hp/m.d.hp,0,1)*1000),(m.dead?1:0)|(m.moving?2:0)|(m.face<0?4:0)|(m.state==='chase'?8:0)|(m.slowUntil>now?16:0)|(m.ailUntil>now?(m.ail==='freeze'?32:64):0)|((m.d&&m.d.elite||0)<<7)]);}
  if(typeof afxMask==='function'){const al=afxMask();if(al)s.al=al;}
  const j=JSON.stringify(s);if(j===NET.lastSent)return;NET.lastSent=j;s.ts=Date.now();
  // (v2.3.127) to our own server: only the fields that changed since the last update (pd:1, _rm: fields gone); a whole one
  // every 5 s and on entering an area, so nothing can drift. Most updates shrink from ~0.5 KB to the position and time.
  if(NET.room.server&&NET.srvDelta){const prev=NET.pPrev,cur={};for(const k in s)cur[k]=k==='ts'?'':JSON.stringify(s[k]);
    if(!prev||rn-(NET.pFullAt||0)>5||prev.z!==cur.z){NET.pPrev=cur;NET.pFullAt=rn;NET.room.presence(s).catch(()=>{});return;}
    const d={pd:1};let rm=null;for(const k in cur)if(k==='ts'||prev[k]!==cur[k])d[k]=s[k];for(const k in prev)if(!(k in cur))(rm||(rm=[])).push(k);
    if(rm)d._rm=rm;NET.pPrev=cur;NET.room.presence(d,s).catch(()=>{});return;}
  NET.room.presence(s).catch(()=>{});
}

/* ================= emotes ================= */
const EMOTES=[['heart','Love'],['wow','Surprise'],['huh','Huh?'],['note','Sing'],['smile','Happy'],['angry','Angry'],['sweat','Oops'],['gg','Good game'],['zzz','Sleepy'],['thx','Thanks'],['cry','Sad'],['star','Amazing']];
const EMOTE_KEYS=EMOTES.map(e=>e[0]);
function drawEmoteIcon(g,k,x,y,s){
  g.save();g.translate(x,y);g.scale(s/20,s/20);g.lineCap='round';g.lineJoin='round';
  const txt=(t,c,sz)=>{g.font=`800 ${sz}px "Alegreya Sans",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(t,0,1);};
  switch(k){
    case 'heart':g.fillStyle='#e8435a';g.beginPath();g.moveTo(0,8);g.bezierCurveTo(-14,-2,-8,-14,0,-6);g.bezierCurveTo(8,-14,14,-2,0,8);g.fill();break;
    case 'wow':txt('!','#d9483f',24);break;
    case 'huh':txt('?','#3a78c8',24);break;
    case 'note':g.fillStyle='#8a5ad0';g.beginPath();g.ellipse(-4,6,4.5,3.5,-.4,0,7);g.fill();g.fillRect(-0.5,-10,2.5,16);g.beginPath();g.moveTo(2,-10);g.quadraticCurveTo(10,-6,7,1);g.lineTo(2,-4);g.fill();break;
    case 'smile':g.fillStyle='#ffd24a';g.beginPath();g.arc(0,0,10,0,7);g.fill();g.strokeStyle='#5a3a10';g.lineWidth=2;g.beginPath();g.arc(-4,-1,2.5,Math.PI*1.1,Math.PI*1.9);g.stroke();g.beginPath();g.arc(4,-1,2.5,Math.PI*1.1,Math.PI*1.9);g.stroke();g.beginPath();g.arc(0,2,5,.2,Math.PI-.2);g.stroke();break;
    case 'angry':g.strokeStyle='#d9483f';g.lineWidth=3;for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){g.beginPath();g.moveTo(a*2,b*8);g.quadraticCurveTo(a*2,b*2,a*8,b*2);g.stroke();}break;
    case 'sweat':g.fillStyle='#5ab0f0';g.beginPath();g.moveTo(0,-11);g.quadraticCurveTo(9,2,0,9);g.quadraticCurveTo(-9,2,0,-11);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.ellipse(-2.5,2,1.6,3,0,0,7);g.fill();break;
    case 'gg':txt('GG','#d99a1e',17);break;
    case 'zzz':txt('z',  '#5a6aa0',11);g.translate(5,-6);txt('Z','#5a6aa0',15);break;
    case 'thx':txt('THX','#3f8a4c',12);break;
    case 'cry':g.fillStyle='#ffd24a';g.beginPath();g.arc(0,0,10,0,7);g.fill();g.strokeStyle='#5a3a10';g.lineWidth=2;g.beginPath();g.moveTo(-6,-2);g.lineTo(-2,-2);g.moveTo(2,-2);g.lineTo(6,-2);g.stroke();g.beginPath();g.arc(0,7,4,Math.PI+.3,-.3);g.stroke();g.fillStyle='#5ab0f0';g.fillRect(-6,0,2.5,7);g.fillRect(4,0,2.5,7);break;
    case 'star':g.fillStyle='#ffcf3a';g.beginPath();for(let i=0;i<10;i++){const r=i%2?4.5:11,a=-Math.PI/2+i*Math.PI/5;g.lineTo(Math.cos(a)*r,Math.sin(a)*r);}g.closePath();g.fill();break;
  }
  g.restore();
}
function drawEmote(k,x,y,age){
  const pop=age<.18?.4+age/.18*.7:age<.28?1.1-(age-.18):1,fade=age>2.6?Math.max(0,1-(age-2.6)/.4):1;
  ctx.save();ctx.globalAlpha=fade;ctx.translate(x,y-Math.min(age,.3)*20);ctx.scale(pop,pop);
  ctx.fillStyle='rgba(255,252,240,.96)';ctx.strokeStyle='#3a2f1e';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,15,0,7);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(-4,13);ctx.lineTo(0,20);ctx.lineTo(4,13);ctx.fill();
  drawEmoteIcon(ctx,k,0,0,20);ctx.restore();
}
function doEmote(k){if(!P||P.dead||!EMOTE_KEYS.includes(k))return;P.emote={k,start:now};NET.myEmote={i:++NET.chatId,k,t:Date.now()};NET.lastSent='';NET.sendT=0;sfx('pop');}


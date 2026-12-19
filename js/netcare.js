"use strict";
/* ================= a bad connection, handled kindly (v2.3.6) =================
   1. A small bar at the top says what is going on: "Reconnecting…" when the server drops, "No internet" when the phone
      is offline, "Waking the server…" when the first connection is slow, and "Back online" for a moment after.
   2. A save that cannot reach the server is kept on the phone. Next time you play that character it is put back (if it
      is newer than the server's copy) and sent again, so closing the app with no signal loses nothing.
   3. A failed save is tried again every 15 s, and at once when the phone gets its signal back. */
const NC={was:false,since:0,shown:'',okUntil:0,el:null,startAt:Date.now()};
const ncTh=()=>typeof LANG!=='undefined'&&LANG==='th';
const NC_TXT={
  off:['No internet: your progress is kept on this phone','ไม่มีอินเทอร์เน็ต: ความคืบหน้าเก็บไว้ในเครื่องนี้'],
  re:['Reconnecting…','กำลังเชื่อมต่อใหม่…'],
  wake:['Waking the server… this can take up to a minute','กำลังปลุกเซิร์ฟเวอร์… อาจใช้เวลาถึง 1 นาที'],
  ok:['Back online','กลับมาออนไลน์แล้ว']};
function ncBar(){let el=NC.el;if(!el){el=NC.el=document.createElement('div');el.id='netBar';el.hidden=true;el.setAttribute('role','status');document.body.appendChild(el);}return el;}
function ncTick(){if(typeof running==='undefined'||!running){if(NC.el)NC.el.hidden=true;return;}
  let k='';const st=NET.status;
  if(navigator.onLine===false)k='off';
  else if(NET.relay&&st==='connecting'){if(NC.was)k='re';else if(Date.now()-NC.startAt>6000)k='wake';}
  if(st==='online'&&NET.room&&navigator.onLine!==false){if(['re','off','wake'].includes(NC.shown))NC.okUntil=Date.now()+2200;NC.was=true;}
  if(!k&&Date.now()<NC.okUntil)k='ok';
  if(k&&k!=='ok'&&!NC.since)NC.since=Date.now();if(!k||k==='ok')NC.since=0;
  if(k===NC.shown)return;NC.shown=k;const el=ncBar();
  if(!k){el.hidden=true;return;}
  el.className=k==='ok'?'ok':k==='off'?'off':'';el.innerHTML=(k==='ok'?'✓ ':'<i></i>')+NC_TXT[k][ncTh()?1:0];el.hidden=false;}
setInterval(ncTick,500);

/* ---- unsent saves ---- */
const ncKey=slot=>'embervale.unsent.'+(ACC.username||'?')+'.'+slot;
const ncSlot=path=>{const m=/slot=(\d+)/.exec(path||'');return m?+m[1]:0;};
// a backup is "not behind" when its level and EXP are at least the server's (the time check below decides the rest)
const ncAhead=(a,b)=>{const x=a&&a.p,y=b&&b.p;if(!x||!y)return !!x;return (x.lv|0)!==(y.lv|0)?(x.lv|0)>(y.lv|0):(+x.exp||0)>=(+y.exp||0);};
const NC_SKEW=3000; // the server must have saved at least 3 s before the backup was kept (clocks differ a little)
{const _api=api;api=function(method,path,body){const p=_api.apply(this,arguments);
  if(!ACC.username||typeof path!=='string'||!path.startsWith('/character')||path.startsWith('/characters')||path.startsWith('/character/live'))return p;
  const slot=ncSlot(path);
  if(method==='PUT'&&body&&body.character)return p.then(r=>{try{localStorage.removeItem(ncKey(slot));}catch(e){}return r;},e=>{
    if(e&&e.status!==401&&e.status!==409)try{localStorage.setItem(ncKey(slot),JSON.stringify({t:Date.now(),s:body.character}));}catch(_){}
    throw e;});
  if(method==='GET')return p.then(r=>{try{const raw=localStorage.getItem(ncKey(slot));if(!raw)return r;const b=JSON.parse(raw);
      const srv=r&&r.character&&r.character.v===1?r.character:null;
      // a backup older than two weeks, or behind what the server has (played on another phone since), is dropped
      // (v2.3.548) and only when the server's copy is older than the backup. Level and EXP alone said "ahead" when they
      // were equal, so a backup kept on this phone (often from a save that did arrive, just as the app closed) wiped out
      // what was done since on another device without EXP: a trade, an item defined, things bought or stored
      const sAt=r&&r.savedAt?Date.parse(r.savedAt):NaN,off=r&&Number.isFinite(r.now)?r.now-Date.now():0, // (the server's clock, when it says)
        older=srv&&Number.isFinite(sAt)&&b.t+off-sAt<=NC_SKEW;
      if(!b||!b.s||b.s.v!==1||Date.now()-b.t>14*864e5||(srv&&!ncAhead(b.s,srv))||older||(srv&&srv.p&&b.s.p&&srv.p.name!==b.s.p.name)){localStorage.removeItem(ncKey(slot));return r;}
      NC.restored=true;return Object.assign({},r,{character:b.s});}catch(e){return r;}});
  return p;};}
// after a restore: say so and send it straight away
{const _sw=startWith;startWith=function(){const r=_sw.apply(this,arguments);
  if(NC.restored){NC.restored=false;setTimeout(()=>{try{addLog(ncTh()?'กู้ความคืบหน้าที่ยังไม่ได้ส่งเมื่อคราวก่อนแล้ว':'Restored progress that could not be sent last time.','l-sys');save(true);}catch(e){}},1500);}
  return r;};}
// try a failed save again
setInterval(()=>{try{if(running&&ACC.token&&cloudWarned&&navigator.onLine!==false)save(true);}catch(e){}},15000);
addEventListener('online',()=>{try{if(running&&ACC.token)save(true);}catch(e){}ncTick();});
addEventListener('offline',ncTick);

{const st=document.createElement('style');st.textContent=`
#netBar{position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top) + 56px);z-index:60;pointer-events:none;
  display:flex;align-items:center;gap:8px;max-width:calc(100vw - 24px);padding:6px 14px;border-radius:999px;font:600 12.5px Inter,var(--ui);
  color:#ffe2a8;background:rgba(20,14,6,.86);border:1px solid rgba(240,181,74,.55);box-shadow:0 4px 14px rgba(0,0,0,.4);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#netBar[hidden]{display:none}
#netBar.off{color:#ffc2b4;border-color:rgba(255,120,100,.6);background:rgba(30,10,8,.88)}
#netBar.ok{color:#bff0c4;border-color:rgba(110,220,130,.6);background:rgba(8,24,12,.86)}
#netBar i{width:12px;height:12px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:ncSpin .8s linear infinite;flex:none}
#netBar.off i{animation:none;border-right-color:currentColor;opacity:.8}
@keyframes ncSpin{to{transform:rotate(360deg)}}`;document.head.appendChild(st);}

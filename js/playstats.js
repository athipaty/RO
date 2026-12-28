"use strict";
/* ================= one small play summary a day, for every player (v2.3.699, owner request) =================
   js/journey.js follows only NEW players for 3 days. To learn who comes back, what gets used and how well the game runs
   for everyone, each device keeps one summary for today and sends it now and then (POST /api/embervale/playday,
   routes/embervale/playday.js): minutes played, level, job, features used (counts), windows opened (counts), frame rate,
   kind of device. The same row is written over all day. No hero name, account, chat, position or address: a random id made on
   this device. Kept 90 days. Settings -> Account -> "Share play summary" turns this and the new-player notes off, and
   asks the server to delete what it has from this device. Report: Admin -> "Players" (js/playstatsadmin.js). */
const PST=(()=>{
  const KEY='embervale.pstat',OFF='embervale.nostats';
  const server=()=>{const s=new URLSearchParams(location.search).get('server');return /^https?:\/\/[\w.:-]+$/.test(s||'')?s:'https://embervale-server.onrender.com';};
  const day=t=>new Date((t||Date.now())+7*3600e3).toISOString().slice(0,10); // Thai day, like the server
  const rid=()=>{const a=new Uint8Array(16);try{crypto.getRandomValues(a);}catch(e){for(let i=0;i<16;i++)a[i]=Math.random()*256;}let s='';for(const b of a)s+='abcdefghijklmnopqrstuvwxyz0123456789'[b%36];return s;};
  const isOff=()=>{try{return localStorage.getItem(OFF)==='1';}catch(e){return false;}};
  let st=null;try{st=JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){}
  if(!st||typeof st!=='object'||!/^[a-z0-9]{16}$/.test(st.id||''))st=null;
  const save=()=>{if(isOff()||!st)return;try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}};
  const fresh=d=>({d,play:0,f:{},w:{},fs:0,fn:0,ln:0,lo:0,q3:0,s:0});
  // first time on this device: someone new here (journey.js knows the day), or a player from before this update
  function begin(){if(st)return;const j=typeof JY!=='undefined'&&JY.st||{},old=!j.id||!!j.old||(!j.made&&P&&P.lv>=5);
    st={id:rid(),first:old?day():day(j.t0),old:old?1:0,t:fresh(day())};save();}
  const today=()=>{const d=day();if(!st.t||st.t.d!==d){if(st.t&&st.t.play)send();st.t=fresh(d);last={};}return st.t;};
  // hero-wide switches (a pet, a guild) are noted once a day; things you do are counted
  const use=(k,n)=>{try{if(isOff()||!running||!P)return;begin();const f=today().f;f[k]=Math.min(9999,(f[k]||0)+(n||1));}catch(e){}};
  const mark=k=>{const f=st.t.f;if(!f[k])f[k]=1;};
  const dev=()=>{const ua=navigator.userAgent||'',pad=/Macintosh/.test(ua)&&navigator.maxTouchPoints>1;let app=false;try{app=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true||/; wv\)/.test(ua);}catch(e){}
    return {m:/Android|iPhone|iPad|iPod|Mobile/i.test(ua)||pad?1:0,os:/Android/i.test(ua)?'Android':/iPhone|iPad|iPod/i.test(ua)||pad?'iOS':/Windows/i.test(ua)?'Windows':/Mac OS/i.test(ua)?'Mac':/Linux|CrOS/i.test(ua)?'Linux':'Other',mem:navigator.deviceMemory||0,app:app?1:0};};
  const hero=()=>window.jtrHero?window.jtrHero():P; // (v2.3.750) a job trial is not the hero's level or job
  function body(){const t=st.t;return {id:st.id,first:st.first,old:st.old,day:t.d,v:typeof VERSION!=='undefined'?VERSION:'',lv:P?hero().lv:t.lv||0,cls:P?hero().cls:t.cls||'',play:t.play,f:t.f,w:t.w,
    fps:t.fn?Math.round(t.fs/t.fn*10)/10:0,fn:t.fn,ln:t.ln||0,lo:t.lo,q3:t.q3,dev:dev()};}
  let sentAt=0,sentKey='';
  function send(){if(isOff()||!st||!st.t||st.t.play<60)return;const b=JSON.stringify(body());if(b===sentKey)return;sentKey=b;sentAt=Date.now();save();
    try{fetch(server()+'/api/embervale/playday',{method:'POST',headers:{'content-type':'application/json'},body:b,keepalive:true}).catch(()=>{});}catch(e){}}
  // once a second: minutes, states, frames really drawn. The average leaves out the seconds a phone rests at 30 on purpose
  // (js/battery.js); seconds under 20 are counted all the time, also in auto-battle left running
  let runs=-1,at=0,wasRest=false,last={},sec=0;
  setInterval(()=>{const t0=performance.now();if(isOff()||document.hidden||typeof running==='undefined'||!running||!P){runs=-1;return;}
    begin();const t=today();t.play++;sec++;
    {const H=hero();t.lv=H.lv;t.cls=H.cls;} // (v2.3.753) kept, so a summary sent from the title screen (no hero yet) does not wipe them
    const PW=typeof PWR!=='undefined'?PWR:null;
    if(PW){const rest=PW.idle&&pwrOn()&&pwrIdleOk();if(runs>=0){const f=Math.min(60,(PW.runs-runs)*1000/Math.max(1,t0-at));t.ln=(t.ln||0)+1;if(f<20)t.lo++;if(typeof BS!=='undefined'&&BS.level>=3)t.q3++;
        if(!rest&&!wasRest){t.fs=Math.round((t.fs+f)*10)/10;t.fn++;}}runs=PW.runs;at=t0;wasRest=rest;}
    try{
      if(sec%60===0){if(typeof SOC!=='undefined'&&SOC.party&&(SOC.party.members||[]).length>1)use('party');if(P.auto)use('auto');}
      if(sec%10===0){if(typeof gwFighting==='function'&&gwFighting())use('war',10);if(typeof GD!=='undefined'&&GD.g)mark('inguild');if(P.pet&&P.pet.k)mark('pet');if((P.friends||[]).length)mark('friends');
        // counters the hero already keeps: only what was added today, never across two heroes
        const c=P.ach&&P.ach.c||{},dq=typeof dcDone==='function'?dcDone():0,o=last;
        if(o.p===P){for(const [k,n] of [['boss','boss'],['craft','craft'],['tame','tame']]){const d=(c[k]||0)-(o[k]||0);if(d>0)use(n,d);}if(dq>o.dq)use('daily',dq-o.dq);}
        last={p:P,boss:c.boss||0,craft:c.craft||0,tame:c.tame||0,dq};}
    }catch(e){}
    if(sec%30===0)save();
    if(t.play===60||Date.now()-sentAt>300000)send();
  },1000);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){if(Date.now()-sentAt>20000)send();else save();}});
  addEventListener('pagehide',()=>send());
  // things you do
  const wrap=(name,fn)=>{try{const o=window[name];if(typeof o==='function')window[name]=fn(o);}catch(e){}};
  addEventListener('load',()=>{
    let pk=null;
    wrap('openPanel',o=>function(kind){const r=o.apply(this,arguments);try{if(kind!==pk&&!isOff()&&running&&P&&/^[a-z0-9]{1,16}$/.test(kind)){begin();const w=today().w;if(w[kind]||Object.keys(w).length<40)w[kind]=Math.min(9999,(w[kind]||0)+1);}pk=kind;}catch(e){}return r;});
    wrap('closePanel',o=>function(){pk=null;return o.apply(this,arguments);});
    wrap('duelStart',o=>function(){use('duel');return o.apply(this,arguments);});
    wrap('arenaStart',o=>function(){use('arena');return o.apply(this,arguments);});
    wrap('sendChat',o=>function(raw){if(String(raw||'').trim()&&String(raw).trim()[0]!=='/')use('chat');return o.apply(this,arguments);}); // that something was said, never what
    wrap('doRefine',o=>function(){const g=P.gold,r=o.apply(this,arguments);if(P.gold<g)use('refine');return r;});
    for(const [a,k] of [['awaken','awaken'],['fusego','fuse']]){const o=PANEL_ACTS[a];if(o)PANEL_ACTS[a]=function(){const g=P.gold,r=o.apply(this,arguments);if(P.gold<g)use(k);return r;};}
    const EV={tradeDone:'trade',vendOpened:'shopopen',vendSold:'shopsold',vendBought:'shopbuy',mkPosted:'mkpost',mkBought:'mkbuy'};
    setInterval(()=>{const s=typeof NET!=='undefined'&&NET.sock;if(!s||s.__pst||typeof s.on!=='function')return;s.__pst=1;for(const e in EV)s.on(e,()=>use(EV[e]));},2000);
  });
  // the switch in Settings
  function setOff(off){if(off){const ids={id:st&&st.id||'',jid:typeof JY!=='undefined'&&JY.st&&JY.st.id||''};
      try{localStorage.setItem(OFF,'1');localStorage.removeItem(KEY);}catch(e){}st=null;last={};sentKey='';if(typeof JY!=='undefined'&&JY.halt)JY.halt();
      if(ids.id||ids.jid)try{fetch(server()+'/api/embervale/playday/forget',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(ids),keepalive:true}).catch(()=>{});}catch(e){}}
    else try{localStorage.removeItem(OFF);}catch(e){}}
  return {use,send,isOff,setOff,body,begin,get st(){return st;}};
})();
if(typeof PANELS!=='undefined'&&PANELS.settings){const _psPS=PANELS.settings;PANELS.settings=function(){const h=_psPS.apply(this,arguments),i=h.indexOf('href="privacy.html"'),k=i<0?-1:h.indexOf('</div>',i);if(k<0)return h;
  const th=typeof LANG!=='undefined'&&LANG==='th',on=!PST.isOff();
  return h.slice(0,k+6)+`<div class="setrow" data-noi18n><div class="grow"><div class="nm">${th?'แชร์สรุปการเล่น':'Share play summary'}</div><div class="ds">${th?'ช่วยให้เราปรับปรุงเกม: เวลาเล่น เลเวล สิ่งที่ใช้ และความลื่น ไม่มีชื่อหรือแชท ปิดแล้วข้อมูลจากเครื่องนี้จะถูกลบ':'Helps us improve the game: play time, level, features used and smoothness. No names or chat. Turning it off deletes what this device sent'}</div></div><button class="tgl${on?' on':''}" role="switch" aria-checked="${on}" data-act="pstoggle" aria-label="${th?'แชร์สรุปการเล่น':'Share play summary'}"><i></i></button></div>`+h.slice(k+6);};
  PANEL_ACTS.pstoggle=()=>{PST.setOff(!PST.isOff());sfx('click');refreshPanel();};}

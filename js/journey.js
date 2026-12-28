"use strict";
/* ================= new players' first days (v2.3.567, owner request: "why do new players come in and leave?") =================
   Loaded right after errlog.js, before any other script writes to this device's storage, so it can tell a brand-new
   player (no "embervale.*" keys yet) from someone who has played here before. For a new player only, and only for
   their first 3 days, the game notes small steps with the time of each and sends them to the game server in small
   batches (POST /api/embervale/journey, routes/embervale/journey.js):
     opened the game, the title screen (and how long loading took), a hero started, areas visited, windows opened
     (and how long they stayed open), the first monster, levels, deaths (and three in a row), a job, quests, standing
     still for 90 s or more, a low frame rate, the connection dropping, script errors, the game hidden or closed.
   When the game is hidden or closed it also sends where the player was: level, area, the window that was open, the
   last few things they did, the quest they were on, frame rate, connection, how long they had stood still.
   After 5 minutes of play a small one-tap question asks how the game is going (never blocks the screen).
   No names or emails: a random id made on this device. A hero that turns out to be an old one (Lv 5+ the first time,
   with no new hero made here) stops it at once. Admins read the report in Admin -> New players. */
const JY=(()=>{
  const KEY='embervale.jy',DAYS=3;
  const server=()=>{const s=new URLSearchParams(location.search).get('server');return /^https?:\/\/[\w.:-]+$/.test(s||'')?s:'https://embervale-server.onrender.com';};
  let st=null;try{st=JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){}
  let had=false;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k!==KEY&&k!=='embervale.lang'&&k.startsWith('embervale.')){had=true;break;}}}catch(e){}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}};
  const rid=()=>{let s='';const a=new Uint8Array(16);try{crypto.getRandomValues(a);}catch(e){for(let i=0;i<16;i++)a[i]=Math.random()*256;}for(const b of a)s+='abcdefghijklmnopqrstuvwxyz0123456789'[b%36];return s;};
  // (v2.3.667) came from a chat app's own browser (js/inapp.js "Open in browser" adds jy=<id>.<time>): the same person, so
  // keep that id instead of counting a second new player. Someone this browser already knows: that id was no new player.
  let from='';try{const u=new URL(location.href),m=/^([a-z0-9]{12,24})\.([a-z0-9]{1,9})$/.exec(u.searchParams.get('jy')||'');
    if(m&&Math.abs(Date.now()/1000-parseInt(m[2],36))<600)from=m[1];
    if(u.searchParams.has('jy')){u.searchParams.delete('jy');history.replaceState(history.state,'',u.pathname+u.search+u.hash);}}catch(e){}
  if(from&&(st||had)&&!(st&&st.id===from)){try{fetch(server()+'/api/embervale/journey',{method:'POST',headers:{'content-type':'application/json'},
    body:JSON.stringify({id:from,v:typeof VERSION!=='undefined'?VERSION:'',ev:[{k:'old',t:Date.now()}]}),keepalive:true}).catch(()=>{});}catch(e){}}
  if(!st&&!had&&from){st={id:from,t0:Date.now(),s:0,play:0,kills:0,deaths:0,errs:0};save();}
  if(!st||typeof st!=='object'){st=had?{off:1}:{id:rid(),t0:Date.now(),s:0,play:0,kills:0,deaths:0,errs:0};save();}
  let out=false;try{out=localStorage.getItem('embervale.nostats')==='1';}catch(e){} // Settings -> Share play summary is off (js/playstats.js)
  const J={on:!out&&!st.off&&!!st.id&&Date.now()-st.t0<DAYS*864e5,st};
  if(!J.on)return J;
  st.s=(st.s||0)+1;save();
  const Q=[],last=[];let devSent=false,loadSent=false,stopped=false,mood='',reasons=null;
  // handed over to the phone's browser: this page stays quiet unless a hero is started here after all
  let handed=false;
  J.hand=()=>{if(stopped||(typeof running!=='undefined'&&running))return '';flush('hide');handed=true;return st.id+'.'+Math.floor(Date.now()/1000).toString(36);};
  const ev=(k,d)=>{if(stopped)return;Q.push(d===undefined?{k,t:Date.now()}:{k,t:Date.now(),d});last.push(k);if(last.length>5)last.shift();if(Q.length>=60)flush();};
  J.ev=ev;
  const dev=()=>{const ua=navigator.userAgent||'';const m=/Android|iPhone|iPad|iPod|Mobile/i.test(ua)||(navigator.maxTouchPoints>1&&/Macintosh/.test(ua));
    const os=/Android/i.test(ua)?'Android':/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)?'iOS':/Windows/i.test(ua)?'Windows':/Mac OS/i.test(ua)?'Mac':/CrOS/.test(ua)?'ChromeOS':/Linux/i.test(ua)?'Linux':'Other';
    const br=/FBAN|FBAV|Line\//i.test(ua)?'In-app':/Edg\//.test(ua)?'Edge':/SamsungBrowser/.test(ua)?'Samsung':/Chrome\//.test(ua)?'Chrome':/Firefox\//.test(ua)?'Firefox':/Safari\//.test(ua)?'Safari':'Other';
    let app=false;try{app=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true||/; wv\)/.test(ua);}catch(e){}
    return {m:m?1:0,os,br,w:innerWidth,h:innerHeight,app:app?1:0,lang:typeof LANG!=='undefined'?LANG:(navigator.language||'').slice(0,5),mem:navigator.deviceMemory||0,cores:navigator.hardwareConcurrency||0,touch:navigator.maxTouchPoints>0?1:0};};
  const G=()=>{try{const H=window.jtrHero?window.jtrHero():P; /* (v2.3.750) not a job trial's level and job */return {lv:H?H.lv:0,cls:H?H.cls:'',zone:typeof zoneId!=='undefined'&&running?zoneId:''};}catch(e){return {};}};
  let fpsNow=60,idleS=0,recentD=[],visS=0;
  const qNow=why=>{const g=G();let quest='';try{const q=P&&P.quest;if(q)quest=(q.mob||q.id||'')+' '+(q.have|0)+'/'+(q.need|0);}catch(e){}
    let title=false;try{title=!running;}catch(e){}
    return {why,lv:g.lv,cls:g.cls,zone:g.zone,panel:typeof panelKind!=='undefined'&&panelKind?String(panelKind):'',title:title?1:0,dead:P&&P.dead?1:0,vis:visS,last:last.slice(-5),quest,
      net:typeof NET!=='undefined'?String(NET.status||''):'',fps:Math.round(fpsNow),idle:idleS,hp:P&&S&&S.maxhp?Math.round(P.hp/S.maxhp*100):0,rd:recentD.filter(t=>Date.now()-t<180000).length};};
  function flush(why){if((stopped||handed)&&why!=='old')return;if(!Q.length&&!why&&mood==='')return;
    const g=G(),b={id:st.id,v:typeof VERSION!=='undefined'?VERSION:'',s:st.s,lv:g.lv,cls:g.cls,zone:g.zone,kills:st.kills,deaths:st.deaths,play:st.play,errs:st.errs,ev:Q.splice(0,80)};
    if(!devSent){b.dev=dev();devSent=true;}
    if(!loadSent&&J.load){b.load=J.load;loadSent=true;}
    if(why&&why!=='tick')b.q=qNow(why);
    if(mood){b.mood=mood;if(reasons)b.reasons=reasons;mood='';reasons=null;}
    save();
    try{fetch(server()+'/api/embervale/journey',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b),keepalive:true}).then(r=>r.json()).then(r=>{if(r&&r.done){stopped=true;st.off=1;save();}}).catch(()=>{});}catch(e){}}
  J.flush=flush;
  J.halt=()=>{Q.length=0;stopped=true;st.off=1;save();};
  ev('open',st.s);
  // errors (errlog.js sends the details; here only that one happened)
  addEventListener('error',e=>{if(stopped)return;st.errs=(st.errs||0)+1;if(st.errs<=5)ev('err',String(e.message||'').slice(0,70));});
  // frame rate: a rolling 10 s average; a low one is noted at most every 3 minutes
  {let n=0,t0=performance.now(),lowS=0,lagT=0;const loop=t=>{n++;if(t-t0>=1000){const f=n*1000/(t-t0);fpsNow=fpsNow*.7+f*.3;n=0;t0=t;
      if(!document.hidden&&typeof running!=='undefined'&&running){lowS=fpsNow<20?lowS+1:0;if(lowS>=10&&Date.now()-lagT>180000){lagT=Date.now();ev('lag',Math.round(fpsNow));}}}
    if(!stopped)requestAnimationFrame(loop);};requestAnimationFrame(loop);}
  // seconds of play, the title screen, standing still, quests, the connection
  let titleSeen=false,lastPos=null,idleSent=false,questKey=null,qReady=false,netS=null;
  setInterval(()=>{if(stopped)return;
    if(!titleSeen){const t=document.getElementById('title');if((t&&!t.hidden)||(typeof running!=='undefined'&&running)){titleSeen=true;J.load=Math.round(performance.now());ev('title',J.load);}}
    if(document.hidden||typeof running==='undefined'||!running||!P)return;
    st.play=(st.play||0)+1;visS++;if(visS%15===0)save();
    const moved=!lastPos||Math.hypot(P.x-lastPos.x,P.y-lastPos.y)>6;if(moved){lastPos={x:P.x,y:P.y};idleS=0;idleSent=false;}else idleS++;
    if(idleS>=90&&!idleSent){idleSent=true;ev('idle',{z:zoneId,p:typeof panelKind!=='undefined'&&panelKind||''});}
    const q=P.quest,qk=q?(q.mob||q.id||'?')+':'+(q.need|0):'';if(qk!==questKey){if(questKey!==null&&qk)ev('quest',qk);questKey=qk;qReady=false;}
    if(q&&q.have>=q.need&&!qReady){qReady=true;ev('qready',qk);}
    const ns=typeof NET!=='undefined'?String(NET.status||''):'';if(ns!==netS){if(netS!==null)ev('net',ns);netS=ns;}
    if(visS%30===0)flush('tick');
    if(visS>=300&&!st.polled)pollShow();
  },1000);
  // hidden (switched app or tab) and closed: send where they were
  let hideT=0;
  document.addEventListener('visibilitychange',()=>{if(stopped)return;if(document.hidden){hideT=Date.now();ev('hide');flush('hide');}else if(hideT){ev('show',Math.round((Date.now()-hideT)/1000));hideT=0;}});
  addEventListener('pagehide',()=>{if(stopped)return;ev('close');flush('close');});
  /* (v2.3.760, owner request) the time before playing: which title-screen button was pressed, which box was opened, and
     whether logging in worked. Never what is typed: only the names below and a short reason code go out. */
  const TAPS={gnPlay:'play',gnHave:'have-account',acLogin:'login',acReg:'register',gsMake:'google-name',gsBack:'google-cancel',gtGuest:'guest',newBtn:'new-hero',contBtn:'continue',langBtn:'language',nameDice:'dice',acOpen:'account',acLogout:'logout',acImport:'import',acPassEye:'show-password'};
  const FORMS={acUser:'username',acPass:'password',gsUser:'google-username',nameIn:'hero-name'};
  const before=()=>!stopped&&!st.started&&!(typeof running!=='undefined'&&running);
  let tapN=0;const formS=new Set(),tap=n=>{if(before()&&tapN<40){tapN++;ev('tap',n);}},form=n=>{if(before()&&!formS.has(n)){formS.add(n);ev('form',n);}};
  document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('button,a');if(!b||!before())return;
    if(b.closest('#inappCard'))return tap('in-app-card');if(!b.closest('#title'))return;
    if(TAPS[b.id])tap(TAPS[b.id]);else if(b.closest('#creator'))form('look');},true);
  document.addEventListener('focusin',e=>{const n=e.target&&FORMS[e.target.id];if(n)form(n);},true);
  // Google's own button lives in Google's frame: a tap on it shows only as the page losing the focus to that frame
  addEventListener('blur',()=>setTimeout(()=>{const a=document.activeElement;if(a&&a.tagName==='IFRAME'&&/accounts\.google\.com/.test(a.src||''))tap('google');},0));
  const whyNot=m=>/taken|ถูกใช้/i.test(m)?'name-taken':/Wrong username or password/i.test(m)?'wrong-password':/3-16/.test(m)?'name-rule':/at least 6/i.test(m)?'password-short':/uses Google/i.test(m)?'needs-google':/Google/i.test(m)?'google-failed':/reach|network|fetch|offline|timed?.?out|connect|not answer|ยังไม่ตอบ/i.test(m)?'no-connection':/too many/i.test(m)?'too-many':'other';
  // hooks into the game, once every script has loaded
  addEventListener('load',()=>{
    const wrap=(name,fn)=>{try{const o=window[name];if(typeof o!=='function')return;window[name]=fn(o);}catch(e){}};
    wrap('acMsg',o=>function(t,ok){try{if(t&&!ok&&before())ev('authno',whyNot(String(t)));}catch(e){}return o.apply(this,arguments);});
    wrap('setAccount',o=>function(s){try{if(s&&before())ev('authok',s.google?'google':'password');}catch(e){}return o.apply(this,arguments);});
    wrap('startWith',o=>function(data){handed=false;const r=o.apply(this,arguments);try{
      if(!data){st.made=1;ev('start',{new:1,acct:typeof ACC!=='undefined'&&ACC.token?1:0});}
      else{if(!st.made&&!st.started&&P&&P.lv>=5){ev('old',P.lv);flush('old');stopped=true;st.off=1;st.old=1;save();return r;}ev('start',{new:0,lv:P&&P.lv,acct:typeof ACC!=='undefined'&&ACC.token?1:0});}
      st.started=1;save();}catch(e){}return r;});
    wrap('enterZone',o=>function(id){const z0=typeof zoneId!=='undefined'?zoneId:'';const r=o.apply(this,arguments);try{if(zoneId!==z0||!running)ev('zone',zoneId);}catch(e){}return r;});
    let pk=null,pt=0;
    wrap('openPanel',o=>function(kind){const r=o.apply(this,arguments);try{if(kind!==pk){if(pk)ev('pclose',{k:pk,s:Math.round((Date.now()-pt)/1000)});pk=kind;pt=Date.now();ev('panel',String(kind));}}catch(e){}return r;});
    wrap('closePanel',o=>function(){const r=o.apply(this,arguments);try{if(pk){ev('pclose',{k:pk,s:Math.round((Date.now()-pt)/1000)});pk=null;}}catch(e){}return r;});
    wrap('killMob',o=>function(m){const mine=m&&!m.jt&&(m.myDmg||0)>0&&!m.dead;const r=o.apply(this,arguments);try{if(mine){st.kills=(st.kills||0)+1;if(st.kills===1)ev('kill1',m.d&&m.d.id);else if(st.kills%25===0)ev('kills',st.kills);}}catch(e){}return r;});
    wrap('die',o=>function(src){const r=o.apply(this,arguments);try{if(P&&!P.dead)return r;st.deaths=(st.deaths||0)+1;recentD.push(Date.now());recentD=recentD.filter(t=>Date.now()-t<180000);
      const by=src&&src.d?src.d.id:typeof src==='string'?src:'';ev('death',{z:zoneId,by,lv:P&&P.lv});if(recentD.length===3)ev('deaths3',zoneId);}catch(e){}return r;});
    wrap('gainExp',o=>function(){const l0=P?P.lv:0;const r=o.apply(this,arguments);try{if(P&&P.lv>l0)ev('lv',P.lv);}catch(e){}return r;});
    wrap('becomeJob',o=>function(){const c0=P&&P.cls;const r=o.apply(this,arguments);try{if(P&&P.cls!==c0)ev('job',P.cls);}catch(e){}return r;});
  });
  // ---- the quick question (once, after 5 minutes of play) ----
  const th=()=>typeof LANG!=='undefined'&&LANG==='th';
  const T=(en,t)=>th()?t:en;
  const RS=[['hard','Too hard','ยากเกินไป'],['confusing',"Don't know what to do",'ไม่รู้ว่าต้องทำอะไร'],['lag','Laggy or slow','กระตุกหรือช้า'],['boring','Boring','น่าเบื่อ'],
    ['bugs','Bugs','มีบั๊ก'],['controls','Hard to control','บังคับยาก'],['small','Text or buttons too small','ตัวหนังสือหรือปุ่มเล็กไป'],['other','Something else','อย่างอื่น']];
  J.RS=RS;
  function pollShow(force){if(document.getElementById('jypoll'))return;if(!force){if(typeof panelKind!=='undefined'&&panelKind)return;if(P&&P.dead)return;if(zoneId==='siege')return;}
    st.polled=1;save();ev('pollshow');
    const el=document.createElement('div');el.id='jypoll';el.setAttribute('role','dialog');el.setAttribute('aria-label',T("How's the game so far?",'เกมเป็นยังไงบ้าง?'));
    const close=()=>{el.classList.add('out');setTimeout(()=>el.remove(),250);};
    const send=(m,rs)=>{mood=m;reasons=rs||null;ev('poll',rs&&rs.length?m+':'+rs.join(','):m);flush();};
    const step1=()=>{el.innerHTML=`<button class="jyx" aria-label="${T('Close','ปิด')}">✕</button><div class="jyq">${T("How's the game so far?",'เกมเป็นยังไงบ้าง?')}</div>
      <div class="jyem"><button data-m="good" aria-label="${T('Good','ดี')}">😀</button><button data-m="ok" aria-label="${T('Okay','เฉยๆ')}">😐</button><button data-m="bad" aria-label="${T('Not good','ไม่ค่อยดี')}">😕</button></div>`;
      el.querySelector('.jyx').onclick=()=>{send('skip');close();};
      el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const m=b.dataset.m;if(m==='good'){send('good');thanks();}else step2(m);});};
    const step2=m=>{const pick=new Set();el.innerHTML=`<button class="jyx" aria-label="${T('Close','ปิด')}">✕</button><div class="jyq">${T("What's not great? (tap any)",'อะไรที่ยังไม่ดี? (เลือกได้หลายข้อ)')}</div>
      <div class="jyrs">${RS.map(r=>`<button data-r="${r[0]}" aria-pressed="false">${T(r[1],r[2])}</button>`).join('')}</div>
      <div class="jyact"><button class="jyskip">${T('Skip','ข้าม')}</button><button class="jysend">${T('Send','ส่ง')}</button></div>`;
      el.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const r=b.dataset.r;if(pick.has(r))pick.delete(r);else pick.add(r);b.classList.toggle('on',pick.has(r));b.setAttribute('aria-pressed',String(pick.has(r)));});
      el.querySelector('.jyx').onclick=el.querySelector('.jyskip').onclick=()=>{send(m);close();};
      el.querySelector('.jysend').onclick=()=>{send(m,[...pick]);thanks();};};
    const thanks=()=>{el.innerHTML=`<div class="jyq">${T('Thanks! 💛','ขอบคุณนะ! 💛')}</div>`;setTimeout(close,1400);};
    step1();document.body.appendChild(el);}
  J.pollShow=pollShow;
  {const css=document.createElement('style');css.textContent=`
#jypoll{position:fixed;left:50%;bottom:calc(118px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:60;max-width:min(340px,calc(100vw - 24px));padding:10px 12px 10px;border-radius:14px;
  background:rgba(22,24,32,.92);border:1px solid rgba(255,214,120,.35);color:#f4f0e6;font:14px/1.35 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.45);animation:jyin .25s ease-out}
#jypoll.out{opacity:0;transition:opacity .25s}@keyframes jyin{from{opacity:0;transform:translate(-50%,10px)}to{opacity:1;transform:translate(-50%,0)}}
#jypoll .jyq{font-weight:700;padding-right:22px;text-align:center}#jypoll .jyx{position:absolute;top:4px;right:6px;background:none;border:0;color:#bbb;font-size:15px;padding:4px 6px;cursor:pointer}
#jypoll .jyem{display:flex;justify-content:center;gap:14px;margin-top:6px}#jypoll .jyem button{font-size:30px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:12px;width:54px;height:50px;cursor:pointer}
#jypoll .jyem button:active{transform:scale(.92)}#jypoll .jyrs{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px}
#jypoll .jyrs button{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);color:inherit;border-radius:16px;padding:6px 10px;font-size:13px;cursor:pointer}
#jypoll .jyrs button.on{background:rgba(255,200,90,.25);border-color:#ffc85a;color:#ffe2a0}#jypoll .jyact{display:flex;justify-content:flex-end;gap:8px;margin-top:8px}
#jypoll .jyact button{border-radius:9px;padding:6px 14px;font-size:13.5px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:inherit;cursor:pointer}
#jypoll .jyact .jysend{background:#e2a233;border-color:#e2a233;color:#231a08;font-weight:700}`;
    (document.head||document.documentElement).appendChild(css);}
  return J;
})();

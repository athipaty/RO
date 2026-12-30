"use strict";
/* ================= Admin -> "New players" tab (v2.3.567, owner request) =================
   What new players did in their first days and where the ones who left stopped (data from js/journey.js, report from
   the socket "modJourney", routes/embervale/journey.js): how many reached each step, the step the leavers got to, the
   window and area on screen when they left, warning signs (died, lag, connection, standing still, errors, never left
   the title screen), the quick question's answers, devices and load times, and a list of recent new players; tap one
   to see their timeline. */
const JYA={data:null,err:'',days:7,one:null,oneErr:'',loading:false};
// (v2.3.568, owner request) a chat command opens this report read-only for anyone ("pubJourney"); admins use "modJourney"
const jyT=(en,th)=>LANG==='th'?th:en;
// (v2.3.761) the windows' names for the lists (the code names in English mode, as before)
const JYA_WIN={today:'วันนี้',hotbar:'แถบปุ่มลัด',buildguide:'แนวทางอาชีพ',jobpeek:'ดูอาชีพ',status:'สถานะ',skills:'สกิล',items:'ไอเท็ม',equip:'อุปกรณ์',settings:'ตั้งค่า',help:'ช่วยเหลือ',worldmap:'แผนที่โลก',library:'ห้องสมุด',album:'สมุดซิกิล',quests:'เควส',friends:'เพื่อน',party:'ปาร์ตี้',guild:'กิลด์',shop:'ร้านค้า',storage:'คลัง',craft:'คราฟต์',cart:'รถเข็น',job:'หอกิลด์',smith:'โรงตีเหล็ก',warp:'สถานีเดินทาง',market:'ตลาด',ach:'ความสำเร็จ',pet:'สัตว์เลี้ยง',emote:'อีโมต',arena:'สนามประลอง',keep:'กิลด์วอร์',stylist:'ร้านแต่งตัว',awaken:'หอปลุกพลัง',fuse:'โรงหลอมซิกิล',alchemy:'ปรุงยา',palace:'พระราชวังหลวง',stables:'คอกม้า',news:'ข่าว',admin:'แอดมิน',feedback:'ติชม',testers:'ผู้ทดสอบ',socket:'ช่องซิกิล',mount:'สัตว์พาหนะ',login:'ของขวัญรายวัน',festival:'เทศกาล',talk:'คุยกับ NPC',mobinfo:'ข้อมูลมอนสเตอร์',heal:'โบสถ์',spire:'หอคอยซิกิล'};
const jyaWin=k=>LANG==='th'&&JYA_WIN[k]||k;
const jyaEv=()=>MOD.admin?'modJourney':'pubJourney';
const jyaOpen=()=>typeof panelKind!=='undefined'&&(panelKind==='jyreport'||(panelKind==='admin'&&MOD.tab==='journey'));
const JYA_NAMES={open:'Opened the game',title:'Title screen shown',start:'Started a hero',zone:'Went to',panel:'Opened window',pclose:'Closed window',kill1:'First monster defeated',
  kills:'Monsters defeated',lv:'Level up',death:'Died',deaths3:'Died 3 times in 3 minutes',job:'Took a job',quest:'New quest',qready:'Quest ready to hand in',idle:'Stood still 90 s+',
  lag:'Low frame rate',net:'Connection',err:'Script error',hide:'Hid the game (switched app or tab)',show:'Came back after (s)',close:'Closed the game',pollshow:'Was asked how it is going',
  poll:'Answered',tap:'Pressed',form:'Opened a box',authok:'Logged in',authno:'Log in did not work',old:'Returning player'};
const JYA_REASON={hard:'Too hard',confusing:"Don't know what to do",lag:'Laggy or slow',boring:'Boring',bugs:'Bugs',controls:'Hard to control',small:'Text or buttons too small',other:'Something else'};
const JYA_MOOD={good:'😀 Good',ok:'😐 Okay',bad:'😕 Not good',skip:'✕ Closed it'};
const JYA_WHY={hide:'Hid the game',close:'Closed the game',old:'Returning player'};
// (v2.3.760) the steps before playing (js/journey.js), in words
const JYA_TAP={play:'Play now','have-account':'I have an account',login:'Log in',register:'Create account',google:'the Google button','google-name':'Create account (Google)','google-cancel':'Cancel (Google)',guest:'Play as a guest','new-hero':'New adventure',continue:'Continue',language:'the language button',dice:'the name dice',account:'Account',logout:'Log out',import:'Move guest hero','in-app-card':'the "open in browser" card','show-password':'Show password'};
const JYA_FORM={username:'username',password:'password','google-username':'username (Google)','hero-name':"hero's name",look:"hero's look"};
const JYA_NO={'name-taken':'that username is taken','wrong-password':'wrong username or password','name-rule':'username not allowed (3-16 letters, numbers or _)','password-short':'password under 6 characters','needs-google':'this account uses Google','google-failed':'Google sign-in failed','no-connection':'no answer from the server','too-many':'too many tries',other:'another reason'};
const jyaStarted=r=>(r.flags||[]).includes('start')||r.play>0;
// from the first sight of the title screen to the first start of a hero
function jyaWait(steps){const a=steps.find(s=>s.k==='title'),b=steps.find(s=>s.k==='start');return a&&b?Math.max(0,Math.round((new Date(b.t)-new Date(a.t))/1000)):null;}
function jyaFetch(){if(!MOD.sock||!MOD.sock.connected){JYA.err='The game server is not reachable right now.';refreshPanel();return;}
  JYA.loading=true;MOD.sock.timeout(15000).emit(jyaEv(),{days:JYA.days},(err,d)=>{JYA.loading=false;JYA.err=err?'No answer from the server.':d&&d.err?'The report failed: '+d.err:'';if(d&&!d.err)JYA.data=d;
    if(jyaOpen())refreshPanel();});}
function jyaOne(id){if(!MOD.sock||!MOD.sock.connected)return;JYA.one={jid:id,loading:true};refreshPanel();
  MOD.sock.timeout(15000).emit(jyaEv(),{id},(err,d)=>{JYA.one=d&&d.one?d.one:null;JYA.oneErr=err?'No answer from the server.':d&&d.err?'Not found.':'';refreshPanel();});}
const jyaZone=z=>z&&typeof ZONES!=='undefined'&&ZONES[z]?ZONES[z].name:(z||'');
const jyaMin=s=>s>=3600?(s/3600).toFixed(1)+jyT(' h',' ชม.'):s>=60?Math.round(s/60)+jyT(' min',' นาที'):(s|0)+jyT(' s',' วิ');
const jyaAgo=t=>{const m=Math.round((Date.now()-new Date(t).getTime())/60000);return m<60?m+jyT(' min ago',' นาทีที่แล้ว'):m<1440?Math.round(m/60)+jyT(' h ago',' ชม. ที่แล้ว'):Math.round(m/1440)+jyT(' d ago',' วันที่แล้ว');};
function jyaBars(list,total,name,cls){if(!list||!list.length)return '<div class="ds muted">Nothing yet.</div>';const mx=Math.max(1,...list.map(x=>x.c));
  return `<div class="jyabars ${cls||''}">`+list.map(x=>`<div class="jyab"><span class="jyal">${esc(name?name(x.k):x.k)}</span><span class="jyat"><i style="width:${(x.c/mx*100).toFixed(1)}%"></i></span><b>${x.c}${total?` <em>${Math.round(x.c/total*100)}%</em>`:''}</b></div>`).join('')+`</div>`;}
function jyaStep(s){let d=s.d||'';try{if(d&&d[0]==='{'){const o=JSON.parse(d);if(s.k==='pclose')d=`${jyaWin(o.k)} (${o.s} ${jyT('s','วิ')})`;else if(s.k==='death')d=`${jyT('in','ที่')} ${jyaZone(o.z)}${o.by?jyT(' by ',' โดย ')+o.by:''}${o.lv?jyT(' at Lv ',' ตอน Lv ')+o.lv:''}`;
    else if(s.k==='start')d=o.new?'new hero'+(o.acct?' (account)':' (guest)'):'existing hero Lv '+o.lv;else if(s.k==='idle')d=`${jyT('in','ที่')} ${jyaZone(o.z)}${o.p?jyT(', window ',' หน้าต่าง ')+jyaWin(o.p):''}`;}}catch(e){}
  if(s.k==='zone')d=jyaZone(d);if(s.k==='panel')d=jyaWin(d);if(s.k==='title'&&d)d='after '+(d/1000).toFixed(1)+' s';if(s.k==='lag')d+=' fps';if(s.k==='tap')d=JYA_TAP[d]||d;if(s.k==='form')d=JYA_FORM[d]||d;if(s.k==='authno')d=JYA_NO[d]||d;if(s.k==='authok')d=d==='google'?'with Google':'with a password';
  if(s.k==='err'&&/^Script error\.?$/.test(d))d='from another site\'s script or a browser add-on (no details given)';
  return d;}
function jyaOneHtml(){const r=JYA.one;if(!r)return JYA.oneErr?`<div class="ds" style="color:#ef7a6f">${esc(JYA.oneErr)}</div>`:'';
  if(r.loading)return `<div class="sub">Loading the timeline…</div>`;
  const d=r.dev||{},q=r.q||{};let h=`<div class="jyaone"><div class="jyaoneh"><b>New player ${esc(r.jid.slice(0,6))}</b><button class="btn small" data-act="jyaback">← Back to the report</button></div>`;
  h+=`<div class="ds">${d.m?'📱':'💻'} ${esc(d.os||'')} · ${esc(d.br||'')}${d.app?jyT(' · app',' · แอป'):''} · ${d.w}×${d.h} · ${esc(d.lang||'')} · ${jyT('loaded in','โหลด')} ${((r.loadMs||0)/1000).toFixed(1)} ${jyT('s','วิ')}</div>`;
  h+=`<div class="ds">${jyT('First seen','เข้าครั้งแรก')} ${esc(new Date(r.first).toLocaleString())} · ${jyT(`${r.visits} visit${r.visits===1?'':'s'}`,`เข้า ${r.visits} ครั้ง`)} · ${jyT('played','เล่น')} ${jyaMin(r.play)} · Lv ${r.lv} ${esc(r.cls||'')} · ${jyT(`${r.kills} kills · ${r.deaths} deaths`,`ปราบ ${r.kills} ตัว · ตาย ${r.deaths} ครั้ง`)}${r.errs?jyT(` · ${r.errs} errors`,` · ข้อผิดพลาด ${r.errs}`):''}${r.mood?' · '+esc(thText(JYA_MOOD[r.mood]||r.mood)):''}${(r.reasons||[]).length?' ('+esc(r.reasons.map(x=>thText(JYA_REASON[x]||x)).join(', '))+')':''}</div>`;
  if(q.why)h+=`<div class="ds jyaq">Last left: <b>${esc(JYA_WHY[q.why]||q.why)}</b> ${esc(jyaAgo(q.t||r.last))} — ${q.title?(jyaStarted(r)?jyT('on the title screen, had played before','ที่หน้าแรก เคยเล่นแล้ว'):jyT('on the title screen, never started playing','ที่หน้าแรก ไม่เคยเริ่มเล่น')):`Lv ${q.lv} ${jyT('in','ที่')} ${esc(jyaZone(q.zone))}`}${q.panel?jyT(`, window ${esc(q.panel)} open`,` เปิดหน้าต่าง ${esc(jyaWin(q.panel))}`):''}${q.dead?jyT(', <b>dead</b>',' <b>ตายอยู่</b>'):''}${q.recentDeaths>=2?jyT(`, died ${q.recentDeaths}× in 3 min`,` ตาย ${q.recentDeaths} ครั้งใน 3 นาที`):''}${q.idle>=60?jyT(`, stood still ${q.idle} s`,` ยืนนิ่ง ${q.idle} วิ`):''}${q.fps&&q.fps<25?`, ${q.fps} fps`:''}${q.net&&q.net!=='online'?jyT(', connection ',' การเชื่อมต่อ ')+esc(q.net):''}${q.quest?jyT(', quest ',' เควส ')+esc(thText(q.quest)):''}</div>`;
  const steps=(r.steps||[]).slice().sort((a,b)=>new Date(a.t)-new Date(b.t)),wt=jyaWait(steps);let prev=0; // two batches sent at once can arrive the wrong way round
  if(wt!==null)h+=`<div class="ds">Title screen to playing: <b>${jyaMin(wt)}</b></div>`;
  h+=`<div class="jyasteps">`+steps.map(s=>{const t=new Date(s.t).getTime(),gapS=prev?Math.round((t-prev)/1000):0;prev=t;
    return `${gapS>600?`<div class="jyagap">… ${jyT(jyaMin(gapS)+' later','อีก '+jyaMin(gapS)+'ต่อมา')}</div>`:''}<div class="jyas k-${esc(s.k)}"><span>${esc(new Date(t).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'}))}</span><b>${esc(JYA_NAMES[s.k]||s.k)}</b> <em>${esc(jyaStep(s))}</em></div>`;}).join('')+`</div></div>`;
  return h;}
function jyaHtml(){if(JYA.one)return jyaOneHtml();const d=JYA.data;let h='';
  if(JYA.err)h+=`<div class="ds" style="color:#ef7a6f">${esc(JYA.err)}</div>`;
  h+=`<div class="tbtns" style="justify-content:flex-start;margin:6px 0">${[1,3,7,14,30].map(n=>`<button class="btn small ${JYA.days===n?'on':''}" data-act="jyadays" data-arg="${n}">${n===1?'Today':'Last '+n+' days'}</button>`).join('')}</div>`;
  if(!d)return h+`<div class="sub">${JYA.loading?'Loading…':'No report yet.'}</div>`;
  if(!d.n)return h+`<div class="sub">No new players in this time yet. New players are counted from game v2.3.567 on.</div>`;
  const tile=(l,v,s,c)=>`<div class="srvt ${c||''}"><span>${l}</span><b>${v}</b><em>${s||''}</em></div>`;
  const moodN=(d.mood||[]).reduce((a,x)=>a+(x.k!=='skip'?x.c:0),0),bad=((d.mood||[]).find(x=>x.k==='bad')||{}).c||0;
  h+=`<div class="srvtiles">`+tile('New players',d.n,`in ${d.days===1?'the last day':'the last '+d.days+' days'}`)+tile('Left and not back',d.gone,Math.round(d.gone/d.n*100)+'% of them',d.gone/d.n>.6?'bad':'warn')+
    tile('Typical play',jyaMin(d.playMed),'median, all visits')+tile('Typical loading',(d.loadMed/1000).toFixed(1)+jyT(' s',' วิ'),d.loadSlow?d.loadSlow+' waited over 15 s':'to the title screen',d.loadMed>10000?'bad':d.loadMed>5000?'warn':'ok')+
    tile('Answered the question',moodN,bad?bad+' said not good':'',bad?'warn':'')+`</div>`;
  if(d.paired)h+=`<div class="ds muted">${d.paired} opened the link inside a chat app first and then in their browser: counted once (matched by device and time, so a few may be wrong).</div>`;
  h+=`<h3 class="jyah">How far new players got</h3>`+jyaBars(d.funnel.map(f=>({k:f.label,c:f.c})),d.n,null,'fun');
  h+=`<h3 class="jyah">Where the ones who left stopped <span class="muted">(${d.gone} players, the furthest step each reached)</span></h3>`+jyaBars(d.stopAt,d.gone);
  const never=(d.stopAt||[]).reduce((a,x)=>a+(['Opened the game','Saw the title screen'].includes(x.k)?x.c:0),0);
  const s=d.signs||{},sg=(l,v)=>`<div class="srvt ${v?'warn':''}"><span>${l}</span><b>${v}</b><em>${d.gone?Math.round(v/d.gone*100)+'% of leavers':''}</em></div>`;
  h+=`<h3 class="jyah">Warning signs when they left</h3><div class="srvtiles">`+sg('Never started playing',never)+sg('Had played, closed on the title screen',Math.max(0,(s.titleQuit||0)-never))+sg('Had just died',s.deadQuit)+sg('Low frame rate',s.lagQuit)+sg('Connection problem',s.netQuit)+sg('Stood still 90 s+',s.idleQuit)+sg('Saw a script error',s.errQuit)+`</div>`;
  h+=`<div class="jyacols"><div><h3 class="jyah">Window open when they left</h3>${jyaBars(d.panels,d.gone,jyaWin)}</div><div><h3 class="jyah">Area they were in</h3>${jyaBars(d.zones,d.gone,jyaZone)}</div>`+
    `<div><h3 class="jyah">Last things they did</h3>${jyaBars(d.lastKeys,0,k=>JYA_NAMES[k]||k)}</div><div><h3 class="jyah">Quest they were on</h3>${jyaBars(d.quests,d.gone)}</div></div>`;
  h+=`<div class="jyacols"><div><h3 class="jyah">“How's the game so far?”</h3>${jyaBars(d.mood,0,k=>JYA_MOOD[k]||k)}</div><div><h3 class="jyah">What's not great</h3>${jyaBars(d.reasons,0,k=>JYA_REASON[k]||k)}</div></div>`;
  h+=`<div class="jyacols"><div><h3 class="jyah">Device</h3>${jyaBars(d.dev,d.n)}${jyaBars(d.app,d.n)}</div><div><h3 class="jyah">System</h3>${jyaBars(d.os,d.n)}</div></div>`;
  h+=`<h3 class="jyah">Recent new players <span class="muted">(tap one for their timeline)</span></h3><div class="jyalist">`+d.recent.map(r=>{const q=r.q||{},dv=r.dev||{};
    return `<button class="jyar" data-act="jyaone" data-arg="${esc(r.jid)}"><span>${dv.m?'📱':'💻'} ${esc(jyaAgo(r.first))}</span><span>Lv ${r.lv} · ${jyaMin(r.play)} · ${r.visits}×</span>`+
      `<span class="muted">${q.title?(jyaStarted(r)?jyT('played, then closed on the title screen','เคยเล่น แล้วปิดที่หน้าแรก'):jyT('never started playing','ไม่เคยเริ่มเล่น')):esc(jyaZone(r.zone))+(q.panel?' · '+esc(jyaWin(q.panel)):'')}${r.mood?' · '+esc((JYA_MOOD[r.mood]||'').split(' ')[0]):''}</span></button>`;}).join('')+`</div>`;
  h+=`<div class="ds muted">Counts new players only (a fresh device, first 3 days). No names or emails are kept; rows delete themselves after 30 days. "Left" means no visit in the last 30 minutes and never came back.</div>`;
  return h;}
{const _paJY=PANELS.admin;PANELS.admin=function(){const jy=MOD.tab==='journey';if(jy)MOD.tab='reports';let h=_paJY.apply(this,arguments);if(jy)MOD.tab='journey';
  const k=h.indexOf('data-act="modrefresh"');if(k<0)return h;const i=h.lastIndexOf('<button',k);
  h=h.slice(0,i)+`<button class="btn small ${jy?'on':''}" role="tab" aria-selected="${jy}" data-act="modtab" data-arg="journey">🧭 New players</button>`+h.slice(i);
  if(!jy)return h;
  h=h.replace('class="btn small on" role="tab" aria-selected="true" data-act="modtab" data-arg="reports"','class="btn small " role="tab" aria-selected="false" data-act="modtab" data-arg="reports"');
  const j=h.indexOf('</div>',h.indexOf('data-act="modrefresh"'));return h.slice(0,j+6)+`<div class="jya">${jyaHtml()}</div>`;};}
{const _mtJY=PANEL_ACTS.modtab;PANEL_ACTS.modtab=function(k){_mtJY.apply(this,arguments);if(k==='journey'){JYA.one=null;jyaFetch();}};}
{const _mrJY=PANEL_ACTS.modrefresh;PANEL_ACTS.modrefresh=function(){if(MOD.tab==='journey'){if(JYA.one&&JYA.one.jid)jyaOne(JYA.one.jid);else jyaFetch();return;}if(_mrJY)return _mrJY.apply(this,arguments);};}
PANEL_ACTS.jyadays=n=>{JYA.days=[1,3,7,14,30].includes(+n)?+n:7;JYA.data=null;jyaFetch();refreshPanel();};
PANEL_ACTS.jyaone=id=>{if(/^[a-z0-9]{12,24}$/.test(id))jyaOne(id);};
PANEL_ACTS.jyaback=()=>{JYA.one=null;refreshPanel();};
{const st=document.createElement('style');st.textContent=`
.jya h3.jyah{font-size:13.5px;margin:12px 0 4px}.jya h3 .muted{font-weight:400;font-size:12px}
.jyabars{display:flex;flex-direction:column;gap:3px}.jyab{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(40px,1fr) auto;gap:6px;align-items:center;font-size:12.5px}
.jyal{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.jyat{height:10px;border-radius:5px;background:rgba(255,255,255,.07);overflow:hidden}.jyat i{display:block;height:100%;background:#e2a233;border-radius:5px}
.jyabars.fun .jyat i{background:#7fc8ff}.jyab b{font-size:12.5px;min-width:46px;text-align:right}.jyab em{font-style:normal;font-weight:400;opacity:.6;font-size:11px}
.jyacols{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:4px 14px}
.jyalist{display:flex;flex-direction:column;gap:4px}.jyar{display:grid;grid-template-columns:auto auto 1fr;gap:8px;text-align:left;padding:7px 9px;border-radius:9px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);color:inherit;font-size:12.5px;cursor:pointer}
.jyar span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.jyaoneh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:6px 0;flex-wrap:wrap}.jyaq{background:rgba(242,180,67,.1);padding:6px 8px;border-radius:8px}
.jyasteps{margin-top:8px;display:flex;flex-direction:column;gap:2px;font-size:12.5px}.jyas{display:grid;grid-template-columns:92px auto 1fr;gap:6px;padding:2px 4px;border-radius:5px}
.jyas span{opacity:.6;font-variant-numeric:tabular-nums}.jyas em{font-style:normal;opacity:.8;overflow-wrap:anywhere}.jyagap{opacity:.5;font-size:11.5px;padding:2px 4px}
.jyas.k-death,.jyas.k-deaths3,.jyas.k-err,.jyas.k-lag{background:rgba(239,122,111,.12)}.jyas.k-hide,.jyas.k-close{background:rgba(127,200,255,.1)}.jyas.k-lv,.jyas.k-job,.jyas.k-kill1{background:rgba(143,227,154,.1)}
@media (max-width:520px){.jyar{grid-template-columns:1fr 1fr}.jyar span:last-child{grid-column:1/-1}}`;document.head.appendChild(st);}

// ---- the same report in its own window, from a chat command (read-only: no mute, kick or ban here) ----
PANELS.jyreport=()=>`<h2>🧭 New players</h2><div class="sub">How new players get on in their first days, and where the ones who left stopped. <button class="btn small" data-act="jyarefresh">↻ Refresh</button></div><div class="jya">${jyaHtml()}</div>`;
PANEL_ACTS.jyarefresh=()=>{if(JYA.one&&JYA.one.jid)jyaOne(JYA.one.jid);else jyaFetch();};
const jyaH=t=>{let x=7;for(const c of String(t||''))x=(x*31+c.charCodeAt(0))>>>0;return x;};
{const _ccJY=chatCommand;chatCommand=function(k,arg){if(jyaH(k)===2481757801){JYA.one=null;openPanel('jyreport');jyaFetch();return true;}return _ccJY.apply(this,arguments);};}

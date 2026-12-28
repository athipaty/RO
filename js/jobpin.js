"use strict";
/* ================= the job quest comes first (v2.3.203, owner request) =================
   Players doing their job quest got lost when another quest was pinned: the tracker, the goal chip and the arrow led
   somewhere else. Now:
     - a job quest (the first-job stories and other quests with q.job, or a job change in progress: Trial, Rebirth,
       Ascension, shown as the 'calling' pin) is pinned when it starts and again each time it moves to its next step,
       and when the hero logs in. (v2.3.204) While a job quest is going, nothing else can be pinned: the other Pin
       buttons are greyed out and say why.
     - (v2.3.764, owner request) the same from the moment a Novice may choose a job (Job Lv 10) and between two chapters:
       until the job is changed, taking other quests never moves the pin; a chat line says so. Each new step also ends an
       older "show the way" pick from the Today window or the map; one made after that still leads there first.
     - job quests are listed first in the quest log, so the first active quest is the job quest too. */
const JPIN={last:null};
function jpJobQuest(){if(!P||typeof QS!=='function')return null;const s=QS();for(const id in s.active){const q=QUESTS[id];if(q&&q.job)return id;}return null;}
function jpKey(){const id=jpJobQuest();
  if(id){const a=QS().active[id]||{};return 'q|'+id+'|'+(typeof qReady==='function'&&qReady(id)?'ready':'')+'|'+JSON.stringify(a);}
  const c=typeof callingNow==='function'?callingNow():null;
  if(c){const st=typeof callStep==='function'?callStep(c):null;return 'c|'+c.id+'|'+(st?st.text:'');}
  return null;}
// the stage of it, without the counts (a kill is not a new step)
function jpinStage(){const id=jpJobQuest();if(id)return id+(qReady(id)?'|ready':'');const c=callingNow();return c?c.id+'|'+c.name+'|'+(callStep(c)||{text:''}).text.replace(/\d+/g,''):'';}
// job quests first in the list (the quest log, and "the first active quest" wherever that is used)
function jpOrder(){const s=QS(),keys=Object.keys(s.active),job=keys.filter(id=>QUESTS[id]&&QUESTS[id].job);
  if(!job.length||keys.slice(0,job.length).every((k,i)=>k===job[i]))return;
  const out={};for(const id of job)out[id]=s.active[id];for(const id of keys)if(!(id in out))out[id]=s.active[id];s.active=out;}
function jpTick(){if(!P||!running)return;try{jpOrder();}catch(e){}
  const k=jpKey();JPIN.last=k;if(!k){JPIN.at=null;return;}
  const at=jpinStage();if(at!==JPIN.at){JPIN.at=at;if(typeof TODAY!=='undefined')TODAY.over=null;if(typeof WM3!=='undefined')WM3.guide=null;}
  const id=jpJobQuest(),want=id||'calling';
  if(P.track!==want){P.track=want;if(typeof qhudKey!=='undefined')try{qhudKey=null;}catch(e){}
    if(typeof questHud==='function')questHud();}}
setInterval(()=>{try{jpTick();}catch(e){}},700);
// (v2.3.204) no other pin while a job quest is going
const jpWant=()=>{const k=jpKey();return k?(jpJobQuest()||'calling'):null;};
const jpTh=()=>typeof LANG!=='undefined'&&LANG==='th';
const jpMsg=()=>jpTh()?'เปลี่ยนอาชีพให้เสร็จก่อน แล้วค่อยปักหมุดเควสอื่น':'Finish your job change first; then you can pin other quests.';
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('jobDrop');
if(typeof PANEL_ACTS!=='undefined'){
  for(const act of ['qtrack','callpin']){const _a=PANEL_ACTS[act];if(!_a)continue;
    PANEL_ACTS[act]=function(arg){const w=jpWant(),target=act==='callpin'?'calling':arg;
      if(w&&target!==w){addLog(jpMsg(),'l-bad');return;}
      if(w&&target===w&&P.track===w)return; // the job quest cannot be unpinned either
      return _a.apply(this,arguments);};}}
{const _rpJ=refreshPanel;refreshPanel=function(){const r=_rpJ.apply(this,arguments);try{const w=P&&!panel.hidden&&panelKind==='quests'&&jpWant();
  if(w)for(const b of panel.querySelectorAll('[data-act="qtrack"],[data-act="callpin"]')){const t=b.dataset.act==='callpin'?'calling':b.dataset.arg;
    if(t!==w){b.disabled=true;b.title=jpMsg();b.classList.add('jpoff');}else{b.classList.add('on');}}}catch(e){}return r;};}
// (v2.3.764) taking another quest: it goes in the log, the pin stays on the job
{const _qa=PANEL_ACTS.qaccept;PANEL_ACTS.qaccept=function(id){const had=!!QS().active[id],r=_qa.apply(this,arguments);
  try{const q=QUESTS[id];if(!had&&q&&QS().active[id]){if(q.job)delete P.jobDrop;jpTick();
    if(!q.job&&jpWant()&&now-(JPIN.said??-99)>5){JPIN.said=now;addLog(jpTh()?'รับเควสแล้ว แต่ต้องเปลี่ยนอาชีพก่อน หมุดจึงยังชี้ไปที่เควสอาชีพ':'Quest taken, but your job change comes first: the pin stays on it.','l-sys');}}}catch(e){}return r;};
 const _qb=PANEL_ACTS.qabandon;PANEL_ACTS.qabandon=function(id){const q=QUESTS[id];if(q&&q.job&&P.cls==='novice')P.jobDrop=q.job;const r=_qb.apply(this,arguments);try{jpTick();}catch(e){}return r;};
 const _qf=PANEL_ACTS.qfinish;PANEL_ACTS.qfinish=function(){const r=_qf.apply(this,arguments);try{jpTick();}catch(e){}return r;};}
if(typeof TH!=='undefined')Object.assign(TH,{'Finish your job change first; then you can pin other quests.':'เปลี่ยนอาชีพให้เสร็จก่อน แล้วค่อยปักหมุดเควสอื่น'});

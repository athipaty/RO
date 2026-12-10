"use strict";
/* ================= the job quest comes first (v2.3.203, owner request) =================
   Players doing their job quest got lost when another quest was pinned: the tracker, the goal chip and the arrow led
   somewhere else. Now:
     - a job quest (the first-job stories and other quests with q.job, or a job change in progress: Trial, Rebirth,
       Ascension, shown as the 'calling' pin) is pinned when it starts and again each time it moves to its next step,
       and when the hero logs in. A player can still pin something else by hand; that holds until the job quest's
       next step.
     - job quests are listed first in the quest log, so the first active quest is the job quest too. */
const JPIN={last:null};
function jpJobQuest(){if(!P||typeof QS!=='function')return null;const s=QS();for(const id in s.active){const q=QUESTS[id];if(q&&q.job)return id;}return null;}
function jpKey(){const id=jpJobQuest();
  if(id){const a=QS().active[id]||{};return 'q|'+id+'|'+(typeof qReady==='function'&&qReady(id)?'ready':'')+'|'+JSON.stringify(a);}
  const c=typeof callingNow==='function'?callingNow():null;
  if(c&&c.id!=='call1'){const st=typeof callStep==='function'?callStep(c):null;return 'c|'+c.id+'|'+(st?st.text:'');}
  return null;}
// job quests first in the list (the quest log, and "the first active quest" wherever that is used)
function jpOrder(){const s=QS(),keys=Object.keys(s.active),job=keys.filter(id=>QUESTS[id]&&QUESTS[id].job);
  if(!job.length||keys.slice(0,job.length).every((k,i)=>k===job[i]))return;
  const out={};for(const id of job)out[id]=s.active[id];for(const id of keys)if(!(id in out))out[id]=s.active[id];s.active=out;}
function jpTick(){if(!P||!running)return;try{jpOrder();}catch(e){}
  const k=jpKey();if(k===JPIN.last)return;JPIN.last=k;if(!k)return;
  const id=jpJobQuest(),want=id||'calling';
  if(P.track!==want){P.track=want;if(typeof qhudKey!=='undefined')try{qhudKey=null;}catch(e){}
    if(typeof questHud==='function')questHud();}}
setInterval(()=>{try{jpTick();}catch(e){}},700);

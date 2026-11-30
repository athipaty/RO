"use strict";
/* ================= quest marks over people (v1.97.0) =================
   1. While a job quest is on (a first-job story, or a job trial for a calling), other people's "!" offers go quiet,
      so the only marks left lead through the job quest. Hand-ins ("?") still show, and offers that belong to the job
      story itself stay. When the job quest ends, the offers come back.
   2. A daily quest that is finished and ready to hand in gets its own colour: a green "?" instead of the gold one used
      for story quests (if someone has both, the gold one wins: the story comes first). */
function jobQuestOn(){if(!P)return false;
  try{if(typeof jsActiveJob==='function'&&jsActiveJob())return true;}catch(e){}
  if(P.trial)return true; /* a calling trial, until the new calling is chosen */
  return false;}
{const _nmQ=npcMark;npcMark=function(n){const mk=_nmQ.apply(this,arguments);if(mk!=='offer'&&mk!=='ready')return mk;
  const key=typeof npcKeyOf==='function'?npcKeyOf(n):null;if(!key||typeof questsAt!=='function')return mk;const q=questsAt(key);
  if(mk==='ready'&&q.ready.length&&q.ready.every(id=>QUESTS[id]&&QUESTS[id].daily))return 'dready';
  if(mk==='offer'&&jobQuestOn()&&!q.offer.some(id=>QUESTS[id]&&QUESTS[id].job))return q.busy.length?'busy':n.role==='talk'?null:'svc';
  return mk;};}
{const _dnm=drawNpcMark;drawNpcMark=function(mk,role,x,y){if(mk!=='dready')return _dnm.apply(this,arguments);
  ctx.fillStyle='#6ee08a';ctx.strokeStyle='#123a1c';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,9,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle='#0f2a16';ctx.font='800 14px "Alegreya Sans",sans-serif';ctx.textAlign='center';ctx.fillText('?',x,y+5);};}

/* 3. (v1.97.0) a button for the job-story places: near a marked place (mend a fence, wake a rune stone, tend someone,
      a duel...) a button with the step's own words shows above the bottom row; tapping it walks the last few steps
      and does it, so nobody has to hit the small spot on the map. */
const QACT={btn:null,o:null};
function qactEl(){if(QACT.btn)return QACT.btn;const b=document.createElement('button');b.type='button';b.id='qActBtn';b.hidden=true;
  ['pointerdown','pointerup'].forEach(e=>b.addEventListener(e,ev=>ev.stopPropagation()));
  b.addEventListener('click',ev=>{ev.stopPropagation();const o=QACT.o;if(!o||!P||P.dead||!running||!Z||!Z.objs.includes(o))return;
    if(typeof JD!=='undefined'&&JD.run)return;P.target=null;P.queued=null;P.sitting=false;
    if(Math.hypot(P.x-o.x,P.y-o.y)<56){P.path=[];jsDo(o);}else{JS.goal=o;pathTo(o.x,o.y+12,true);}qactTick();});
  document.body.appendChild(b);QACT.btn=b;
  const st=document.createElement('style');st.textContent=`#qActBtn{position:fixed;left:50%;bottom:calc(max(14px,env(safe-area-inset-bottom)) + 150px);transform:translateX(-50%);z-index:6;
  max-width:min(78vw,340px);padding:10px 18px;border-radius:24px;border:2px solid #e8c25a;background:linear-gradient(#3a2c18,#22180c);color:#ffe9a8;
  font:700 15px/1.2 "Alegreya Sans",sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.45);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;animation:qActIn .25s}
  #qActBtn.duel{border-color:#ff9a6a;color:#ffd2b8}#qActBtn:active{transform:translateX(-50%) scale(.95)}
  @keyframes qActIn{from{opacity:0;transform:translateX(-50%) translateY(8px)}}`;document.head.appendChild(st);return b;}
function qactTick(){const b=qactEl();let best=null,bd=110;
  if(P&&!P.dead&&running&&Z&&!(typeof JD!=='undefined'&&JD.run)&&!(typeof panelKind!=='undefined'&&panelKind))
    for(const o of Z.objs){if(o.kind!=='qspot')continue;const d=Math.hypot(P.x-o.x,P.y-o.y);if(d<bd){bd=d;best=o;}}
  QACT.o=best;if(!best){if(!b.hidden)b.hidden=true;return;}
  const t=(best.qo.duel?'⚔ ':'✋ ')+(typeof jsOt==='function'?jsOt(best.qo):'');if(b.textContent!==t)b.textContent=t;b.classList.toggle('duel',!!best.qo.duel);if(b.hidden)b.hidden=false;}
setInterval(()=>{try{qactTick();}catch(e){}},250);

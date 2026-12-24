"use strict";
/* ================= the road to the first job (v2.3.697, owner request) =================
   The new-player report: 15 of 17 who started a hero reached Lv 5, but 7 had not got to Lv 10, and nobody who stopped there
   had a job yet. Between "Shells on the Path" (Lv 5) and "Into the Woods" (Lv 10) there was no quest, and the goal line only
   said "Reach Lv 10 for the next story". The first job needs JOB Lv 10. Now, for a Novice below Job Lv 10:
     1. three short quests with Corvin (jr1 jr2 jr3, from Lv 5) whose job EXP fills that gap (numbers: ROAD below);
     2. the "Choose your job" window (PANELS.jobpeek): every first job in its outfit, its role and its skills, how many job
        levels are left, and "Make this my goal" (P.jobGoal, not binding: Corvin still asks at Job Lv 10);
     3. the goal line, the quest log, Corvin's hall and a line at each job level say how many job levels are left. */
const JR_NEED=10,JR_FROM=5;
const ROAD={
  jr1:{road:1,name:'A Calling of Your Own',th:'เส้นทางของเจ้า',from:'pell',to:'corvin',lv:JR_FROM,maxLv:20,after:'watch',obj:[],reward:{exp:150,jexp:150,gold:100,items:[['red',5]]},
    offer:['You fight well for someone without a job. That will not last, though.','Guildmaster Corvin in Hearthvale knows every calling there is. Go and see him, and have a look at what you could become.'],
    offerTh:['เจ้าสู้ได้ดีทั้งที่ยังไม่มีอาชีพ แต่จะเป็นแบบนี้ไปตลอดไม่ได้หรอก','หัวหน้ากิลด์คอร์วินในเฮิร์ธเวลรู้จักทุกอาชีพ ไปหาเขา แล้วลองดูว่าเจ้าจะเป็นอะไรได้บ้าง'],
    wait:'Guildmaster Corvin is at the Guild Hall in Hearthvale.',waitTh:'หัวหน้ากิลด์คอร์วินอยู่ที่หอกิลด์ในเฮิร์ธเวล',
    done:['Pell sent you? Then you must be worth my time.','Take a good look at the six callings. You need Job Lv 10 to begin one, and I know how to get you there.'],
    doneTh:['เพลล์ส่งเจ้ามางั้นรึ? งั้นเจ้าคงคุ้มกับเวลาของข้า','ดูอาชีพทั้งหกให้ดี เจ้าต้องมีเลเวลอาชีพ 10 ถึงจะเริ่มได้ และข้ารู้วิธีพาเจ้าไปถึงตรงนั้น']},
  jr2:{road:1,name:'Quick Feet',th:'ฝีเท้าว่องไว',from:'corvin',to:'corvin',lv:JR_FROM,maxLv:20,after:'jr1',obj:[{kill:'hopper',n:8}],reward:{exp:300,jexp:350,gold:200,items:[['red',5]]},
    offer:['Whatever you become, your feet come first. Hoppers never stand still, so they make good teachers.','Defeat 8 of them in Greenmoss Meadow.'],
    offerTh:['ไม่ว่าเจ้าจะเป็นอะไร ฝีเท้าต้องมาก่อน Hopper ไม่เคยอยู่นิ่ง จึงเป็นครูที่ดี','ปราบพวกมัน 8 ตัวในทุ่งกรีนมอส'],
    wait:'8 Hoppers in Greenmoss Meadow, east of town.',waitTh:'Hopper 8 ตัวในทุ่งกรีนมอส ทางตะวันออกของเมือง',
    done:['Faster already. I can see it in how you stand.','One more lesson and you are ready.'],
    doneTh:['เร็วขึ้นแล้ว ข้าเห็นได้จากท่ายืนของเจ้า','อีกบทเรียนเดียว เจ้าก็พร้อมแล้ว']},
  jr3:{road:1,name:'The Last Lesson',th:'บทเรียนสุดท้าย',from:'corvin',to:'corvin',lv:JR_FROM,maxLv:20,after:'jr2',obj:[{kill:'puffcap',n:8}],reward:{exp:600,jexp:600,gold:300,items:[['orange',3]]},
    offer:['Puffcaps look harmless. They are not. Learn to read a foe before you strike.','Defeat 8 Puffcaps in the meadow. After that you will be ready, or very nearly, to choose your calling.'],
    offerTh:['Puffcap ดูไม่มีพิษภัย แต่จริง ๆ แล้วไม่ใช่ จงหัดอ่านศัตรูก่อนลงมือ','ปราบ Puffcap 8 ตัวในทุ่ง หลังจากนั้นเจ้าก็พร้อม หรือเกือบพร้อม ที่จะเลือกอาชีพ'],
    wait:'8 Puffcaps in Greenmoss Meadow, east of town.',waitTh:'Puffcap 8 ตัวในทุ่งกรีนมอส ทางตะวันออกของเมือง',
    done:['Good. You looked first, then struck. That is all I can teach a Novice.','At Job Lv 10, come and tell me who you want to be.'],
    doneTh:['ดีมาก เจ้ามองก่อนแล้วค่อยลงมือ ข้าสอนโนวิสได้เท่านี้แหละ','เมื่อเลเวลอาชีพถึง 10 มาบอกข้าว่าเจ้าอยากเป็นใคร']}};
const jrT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
for(const id in ROAD){const q=ROAD[id];if(jrT(0,1)){q.name=q.th;q.offer=q.offerTh;q.wait=q.waitTh;q.done=q.doneTh;if(typeof TH_QNAMES!=='undefined')TH_QNAMES.add(q.name);}QUESTS[id]=q;}
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('jobGoal','jrHi');
const jrOn=()=>!!(P&&P.cls==='novice'&&P.jl<JR_NEED),jrLeft=()=>Math.max(0,JR_NEED-P.jl);
{const _qa=qAvailable;qAvailable=function(id){const q=QUESTS[id];if(q&&q.road&&!jrOn())return false;return _qa.apply(this,arguments);};}
const jrGoal=()=>P&&JOB_FIRST.includes(P.jobGoal)?P.jobGoal:null;
// "3 more job levels to become a Shade" / "... to choose your job"
function jrLine(){const n=jrLeft(),g=jrGoal(),c=g&&CLASSES[g].name;
  return c?jrT(`${n} more job level${n>1?'s':''} to become ${/^[AEIOU]/.test(c)?'an':'a'} ${c}`,`อีก ${n} เลเวลอาชีพ จะได้เป็น ${c}`):jrT(`${n} more job level${n>1?'s':''} to choose your job`,`อีก ${n} เลเวลอาชีพ จะได้เลือกอาชีพ`);}

// the goal line is narrow on a phone: "Ranger: 4 job levels"
function jrShort(){const n=jrLeft(),g=jrGoal(),c=g?CLASSES[g].name:jrT('First job','อาชีพแรก');return jrT(`${c}: ${n} job level${n>1?'s':''} left`,`${c}: อีก ${n} เลเวลอาชีพ`);}

/* ---- the window ---- */
const JR_SK={warden:['whirl','cleave','endure'],arcanist:['emberbolt','frostnova','arcstorm'],ranger:['arrowrain','twinshot','thornsnare'],cleric:['smite','mend','blessing'],shade:['twinfang','smokestep','venomedge'],forgehand:['anvildrop','hew','forgefire']};
const jrSk=c=>(JR_SK[c]||CLASSES[c].skills).filter(id=>SKILLS[id]),jrIcon=id=>typeof skillIconURL==='function'?`<img src="${skillIconURL(id)}" alt="">`:'';
const jrName=c=>`<b class="jpname" translate="no">${esc(CLASSES[c].name)}</b>`,jrTr=s=>typeof thText==='function'?thText(s):s;
const JRW={pick:null};
/* (owner: "fix character with full outfit") the pictures here wear the whole outfit: the job's clothes, its headpiece
   (js/jobhead.js) and a finer weapon, on your own hero, moving. The headpieces show ONLY in these pictures: the switch
   goes on for one drawing and back, so heroes in the world stay without them (owner's rule). */
const JR_WP={warden:'bastion',arcanist:'rod',ranger:'longbow',cleric:'solmace',shade:'nightfang',forgehand:'axe'},JR_W=66,JR_H=70;
const jrPic=c=>`<canvas data-jr="${c}" width="${JR_W*4}" height="${JR_H*4}" aria-hidden="true"></canvas>`;
function jrDraw(cv){const cls=cv.dataset.jr;if(!P||!CLASSES[cls])return;const g=cv.getContext('2d'),w=ITEMS[JR_WP[cls]]?JR_WP[cls]:CLASSES[cls].gift,main=ctx,on=window.JOBHEAD_ON;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.scale(4,4);ctx=g;window.JOBHEAD_ON=true;
  try{drawPlayer({name:P.name,look:P.look,cls,eq:{weapon:{id:w}},x:32,y:64,face:1,back:false,moving:false,sitting:false,held:true},w);}catch(e){}finally{ctx=main;window.JOBHEAD_ON=on;}}
let jrLast=0,jrRun=false;
function jrTick(t){const l=panel.hidden?[]:panel.querySelectorAll('canvas[data-jr]');if(!l.length){jrRun=false;return;}requestAnimationFrame(jrTick);
  if(t-jrLast<80)return;jrLast=t;for(const cv of l){const b=cv.getBoundingClientRect();if(b.width&&b.bottom>0&&b.top<innerHeight)jrDraw(cv);}}
new MutationObserver(()=>{if(panel.hidden)return;const l=panel.querySelectorAll('canvas[data-jr]');if(!l.length)return;l.forEach(jrDraw);if(jrRun)return;jrLast=0;jrRun=true;requestAnimationFrame(jrTick);}).observe(panel,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
function jrBar(){const need=jexpNeed(P.jl),f=(P.jl-1+Math.min(1,P.jexp/need))/(JR_NEED-1);
  return `<div class="jrbar"><div class="jrb1"><b>${jrT('Job Lv','เลเวลอาชีพ')} ${P.jl} / ${JR_NEED}</b><span>${esc(jrLine())}</span></div><div class="jrtrk"><i style="width:${Math.round(f*100)}%"></i></div></div>`;}
PANELS.jobpeek=()=>{if(!P)return '';const nov=P.cls==='novice',sel=JOB_FIRST.includes(JRW.pick)?JRW.pick:jrGoal()||JOB_FIRST[0],C=CLASSES[sel],mine=jrGoal()===sel;
  let h=`<div data-noi18n><h2>${jrT('Choose your job','เลือกอาชีพของคุณ')}</h2>`;
  h+=jrOn()?jrBar():nov?`<div class="jrbar jrgo"><b>${jrT('You are ready! Talk to Guildmaster Corvin in Hearthvale.','พร้อมแล้ว! ไปคุยกับหัวหน้ากิลด์คอร์วินในเฮิร์ธเวล')}</b></div>`:'';
  h+=`<div class="jrw"><div class="jrgrid">`+JOB_FIRST.map(c=>`<button type="button" class="jrc${c===sel?' on':''}" style="--jc:${CLASSES[c].col}" data-act="jrpick" data-arg="${c}" aria-pressed="${c===sel}">${jrGoal()===c?'<em aria-hidden="true">★</em>':''}${jrPic(c)}${jrName(c)}</button>`).join('')+`</div>`;
  h+=`<div class="jrd" style="--jc:${C.col}"><div class="jrdh">${jrPic(sel)}<div>${jrName(sel)}<small>${esc(jsRole(sel))}</small><p>${esc(jrTr(C.desc))}</p></div></div>`+
    `<div class="jrsk">${jrSk(sel).map(id=>`<span>${jrIcon(id)}<small>${esc(jrTr(SKILLS[id].name))}</small></span>`).join('')}</div>`+
    (nov?`<button class="btn jrset${mine?' on':''}" data-act="jrgoal" data-arg="${sel}">${mine?jrT('★ This is my goal','★ นี่คือเป้าหมายของฉัน'):jrT('Make this my goal','ตั้งเป็นเป้าหมาย')}</button><small class="jrn">${jrT('You can change your mind any time before you choose with Corvin.','เปลี่ยนใจได้ตลอด จนกว่าจะเลือกกับคอร์วิน')}</small>`:'')+`</div></div></div>`;
  return h;};
PANEL_ACTS.jrpick=c=>{JRW.pick=c;sfx('click');refreshPanel();};
PANEL_ACTS.jrgoal=c=>{if(!JOB_FIRST.includes(c)||P.cls!=='novice')return;P.jobGoal=P.jobGoal===c?null:c;sfx(P.jobGoal?'jobup':'click');if(typeof goalChip==='function')goalChip();refreshPanel();if(typeof save==='function')save();};
PANEL_ACTS.jropen=()=>{JRW.pick=null;openPanel('jobpeek');};
const jrBtn=()=>`<button type="button" class="jrstrip" data-act="jropen" data-noi18n><span class="jrp">${(jrGoal()?[jrGoal()]:['warden','ranger','shade']).map(c=>`${jrPic(c)}`).join('')}</span><span class="jrs"><b>${jrT('Job Lv','เลเวลอาชีพ')} ${P.jl} / ${JR_NEED}</b><small>${esc(jrLine())}</small></span><i>${jrT('See the jobs','ดูอาชีพ')} ›</i></button>`;
// the quest log and Corvin's hall lead to it
{const _q=PANELS.quests;PANELS.quests=function(){const h=_q.apply(this,arguments);if(!jrOn()||P.lv<JR_FROM)return h;const i=h.indexOf('</h2>');return i<0?h:h.slice(0,i+5)+jrBtn()+h.slice(i+5);};}
{const _rp=refreshPanel;refreshPanel=function(){const r=_rp.apply(this,arguments);try{if(panelKind==='job'&&jrOn()&&!panel.querySelector('.jrstrip')){const s=panel.querySelector('.say');if(s)s.insertAdjacentHTML('afterend',jrBtn());}}catch(e){}return r;};}
// Corvin shows the jobs when you first come to him
{const _qf=PANEL_ACTS.qfinish;PANEL_ACTS.qfinish=function(id){const had=QS().done.includes(id),r=_qf.apply(this,arguments);try{if(id==='jr1'&&!had&&QS().done.includes(id)&&P.cls==='novice'){JRW.pick=null;JRW.back=talk&&talk.n;openPanel('jobpeek');}}catch(e){}return r;};}

/* ---- the goal line ---- */
{const _gw=goalWhat;goalWhat=function(){const w=_gw.apply(this,arguments);try{if(jrOn()&&P.lv>=JR_FROM&&(!w||(!w.npc&&!w.mob&&!w.place&&!Object.keys(QS().active).length)))
    return {zone:w&&w.zone||null,text:jrShort(),road:1};}catch(e){}return w;};}
addEventListener('click',ev=>{const el=ev.target.closest&&ev.target.closest('#goalChip');if(el&&GOAL.t&&GOAL.t.road){ev.stopPropagation();sfx('click');PANEL_ACTS.jropen();}},true);
// a word at each job level, and once at Lv 5
{const _ge=gainExp;gainExp=function(){const jl=P&&P.jl,r=_ge.apply(this,arguments);try{if(jrOn()&&P.jl>jl&&P.jl>=3)addLog(jrLine()+'.','l-rare');}catch(e){}return r;};}
setInterval(()=>{try{if(!running||!jrOn()||P.dead||P.lv<JR_FROM||P.jrHi)return;P.jrHi=1;
  showBanner('Lv '+P.lv,jrLine(),true);addLog(jrT('You can choose a job at Job Lv 10. Open the quest log to see the six jobs.','เลือกอาชีพได้เมื่อเลเวลอาชีพถึง 10 เปิดสมุดเควสเพื่อดูทั้งหกอาชีพ'),'l-rare');if(typeof save==='function')save();}catch(e){}},1000);

{const st=document.createElement('style');st.id='jobRoadCss';st.textContent=`
#panel .jrbar{margin:6px 0 10px;padding:9px 12px 11px;border-radius:12px;background:rgba(0,0,0,.24);border:1px solid rgba(232,194,90,.4)}
#panel .jrb1{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:7px}#panel .jrb1 b{font-size:15px;color:#ffdf94}#panel .jrb1 span{font-size:13px;color:#f0e2c0}
#panel .jrtrk{height:9px;border-radius:6px;background:rgba(0,0,0,.45);overflow:hidden}#panel .jrtrk i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#d9962e,#ffd766)}
#panel .jrgo b{color:#ffdf94;font-size:14.5px}
#panel .jrgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
#panel .jrc{position:relative;min-width:0;display:flex;flex-direction:column;align-items:center;gap:2px;padding:7px 3px 8px;border-radius:14px;border:1.5px solid rgba(232,194,90,.28);cursor:pointer;font-family:inherit;color:#f6ead0;background:radial-gradient(ellipse at 50% 30%,color-mix(in srgb,var(--jc) 55%,transparent),rgba(0,0,0,.28) 78%)}
#panel .jrc canvas{width:100%;max-width:96px;height:auto;aspect-ratio:66/70}#panel .jrc .jpname{font-size:13.5px;color:#fff3d6}
#panel .jrc.on{border-color:#ffd05e;box-shadow:0 0 0 1.5px #ffd05e,0 0 14px rgba(255,208,94,.35)}#panel .jrc em{position:absolute;top:4px;right:7px;font-style:normal;color:#ffd766;font-size:16px}
#panel .jrd{margin-top:10px;padding:11px 12px 12px;border-radius:14px;border:1px solid rgba(232,194,90,.35);background:linear-gradient(150deg,color-mix(in srgb,var(--jc) 34%,rgba(0,0,0,.3)),rgba(0,0,0,.3) 70%)}
#panel .jrdh{display:flex;gap:12px;align-items:center}#panel .jrdh>canvas{flex:none;width:118px;height:125px}#panel .jrdh>div{min-width:0}
#panel .jrdh .jpname{font-size:20px;color:#ffe3a0}#panel .jrdh small{display:block;font-size:13px;color:#ffe9bd;margin:1px 0 4px}#panel .jrdh p{margin:0;font-size:13px;line-height:1.45;color:#efe3c8}
#panel .jrsk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:10px 0}#panel .jrsk span{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center}#panel .jrsk img{width:42px;height:42px;border-radius:10px}#panel .jrsk small{font-size:12px;line-height:1.25;color:#f3e6c8}
#panel .jrset{display:block;width:100%;min-height:44px;margin:0}#panel .jrset.on{background:linear-gradient(#ffd977,#e0a63a);color:#3a230f;border-color:#ffe39a;text-shadow:none}#panel .jrn{display:block;text-align:center;margin-top:6px;font-size:12px;color:#d6c7a4}
#panel .jrstrip{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;margin:6px 0 10px;padding:6px 12px 6px 8px;border-radius:14px;border:1.5px solid #c99a3e;background:linear-gradient(90deg,rgba(255,207,90,.22),rgba(255,207,90,.06));color:inherit;font-family:inherit;text-align:left;cursor:pointer}
#panel .jrp{flex:none;display:flex}#panel .jrp canvas{width:44px;height:47px}#panel .jrp canvas+canvas{margin-left:-16px}#panel .jrs{flex:1;min-width:0}#panel .jrs b{display:block;font-size:14.5px;color:#ffdf94}#panel .jrs small{font-size:12.5px;color:#f0e2c0}#panel .jrstrip>i{flex:none;font-style:normal;font-weight:700;font-size:13px;color:#ffd766}
@media (min-width:700px){body:not(.touchui) #panel.dw[data-kind="jobpeek"]{--dw:680px}#panel[data-kind="jobpeek"] .jrw{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:12px;align-items:start}#panel[data-kind="jobpeek"] .jrd{margin-top:0}}
@media (max-width:520px){#panel .jrc{padding:4px 3px 6px}#panel .jrc canvas{max-width:88px}#panel .jrdh>canvas{width:112px;height:119px;margin:-4px 0 0 -6px}}
@media (max-height:520px) and (orientation:landscape){#panel .jrbar{margin:2px 52px 8px 0;padding:6px 12px 8px}#panel .jrb1{margin-bottom:5px}#panel .jrc{padding:4px 3px 5px}#panel .jrc canvas{max-width:74px}#panel .jrdh>canvas{width:88px;height:93px}#panel .jrd{padding:8px 10px}#panel .jrsk{margin:7px 0}#panel .jrsk img{width:34px;height:34px}#panel .jrset{min-height:40px}}`;document.head.appendChild(st);}

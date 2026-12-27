"use strict";
/* ================= try a job before you choose it (v2.3.750, owner request) =================
   From the "Choose your job" window a Novice can play any first job for two minutes in a private training hall: Lv 30,
   its own weapon, its skills on the bar, real monsters (Lv 13-18) that come back quickly, and a giant one after 12.
   Nothing is won or lost. The hero is only lent the job: the fields in JTR_KEYS are put aside at the start and put back
   at the end, and snapshot() (every save) writes the put-aside ones, so closing the game half-way loses nothing. The bag,
   gold and storage are never touched here; EXP that arrives meanwhile (a gift) waits until the end.
   Other players see the hero standing where the trial was started (no position is sent from the hall). */
const JTR={on:null,cls:null,bak:null,end:0,kills:0,giant:0,exp:[0,0],last:null,arm:0};
const JTR_SEC=120,JTR_LV=30,JTR_JL=40,JTR_SK=6,JTR_GIANT=12;
const JTR_KEYS=['cls','lv','exp','jl','jexp','st','statPts','skillPts','skills','eq','hp','sp','zone','hot','bar','bars','hbRows','useLv','build','buffs','cd','tut','auto','riding','nvBar','ail','curse','trial','trial3','lowTip','jrHi','track','ward'];
const JTR_MOBS=['thistlehog','reedsnapper','mushcap','greylupe'].filter(k=>MOBS[k]);
// armor, shoes and two accessories for each: ordinary pieces a Lv 30 hero can wear
const JTR_GEAR={warden:['stonewall','ironshod','alphafang','hornbackcrest'],arcanist:['robe','rc_ruins_s','rc_ruins_a','sageloop'],ranger:['lupevest','windstep','rc_crags_a','rc_ridge_a'],
  cleric:['mendstole','rc_ruins_s','rc_marsh_a','manaheart'],shade:['lupevest','antlerstride','duskcharm','quickgrip'],forgehand:['carapacemail','ironshod','alphafang','hornbackcrest']};
// what each job is like to play alone: short and honest, shown on the cards too
const JTR_TAG={warden:['Easy to play alone','เล่นคนเดียวง่าย','Hard to bring down','ล้มยาก','#e08a70'],arcanist:['Hits groups hard','ตีหมู่แรง','Fragile','ตัวบาง','#a99cff'],
  ranger:['Shoots from afar','ยิงได้ไกล','Fragile','ตัวบาง','#8fd39a'],cleric:['Best in a party','เหมาะกับปาร์ตี้','Heals','ฮีลได้','#ffe08a'],
  shade:['Quick strikes','ตีไว','Fragile','ตัวบาง','#bda9ff'],forgehand:['Easy to play alone','เล่นคนเดียวง่าย','Sturdy','ตัวทน','#ffb070']};
const jtrTag=c=>{const t=JTR_TAG[c];return t?`<span class="jrtag"><i style="--t:${t[4]}">${jrT(t[0],t[1])}</i><i style="--t:${t[4]}">${jrT(t[2],t[3])}</i></span>`:'';};
Object.defineProperty(ZONES,'jobtry',{value:{name:'Training Hall',w:28,h:28,theme:'spire',music:'crypt',dungeon:-9,lvl:'Lv 13–18',mobs:[],links:{}},enumerable:false});
if(typeof TH!=='undefined')TH['Training Hall']='ห้องฝึกอาชีพ';

function jtrCan(){if(!P||!running||P.cls!=='novice'||JTR.on)return false;if(P.dead||P.casting||['spire','siege','arena','keep'].includes(zoneId)||typeof pvpOn==='function'&&pvpOn()||typeof TR!=='undefined'&&(TR.vend||TR.trade))return false;
  return !(now-(P.hurtT??-99)<3);}
function jtrStart(c){if(!JOB_FIRST.includes(c))return;if(!jtrCan()){addLog(jrT('You cannot start a trial right now. Get out of the fight first.','ตอนนี้ยังเริ่มลองไม่ได้ ออกจากการต่อสู้ก่อน'),'l-bad');sfx('miss');return;}
  save(true);const b={_x:P.x,_y:P.y,_f:P.face};for(const k of JTR_KEYS)b[k]=P[k];b._ab=P._ab;
  JTR.bak=b;JTR.cls=c;JTR.kills=0;JTR.giant=0;JTR.exp=[0,0];JTR.end=0;JTR.on=c;
  const st={};for(const s in b.st)st[s]=1;
  Object.assign(P,{cls:c,lv:JTR_LV,exp:0,jl:JTR_JL,jexp:0,st,statPts:statBudgetFor(JTR_LV),skillPts:0,buffs:{},cd:{},useLv:{},build:null,hot:null,bars:null,hbRows:1,tut:'done',auto:false,riding:null,nvBar:0,ail:{},curse:{},trial:null,trial3:null,lowTip:1,jrHi:1});
  // the points go in the ratio of a guide build for the job
  {const g=BUILDS.find(x=>c==='cleric'?x.id==='healer':x.route.includes(c)),w=g?g.stats:{str:1,vit:1};for(let n=0;n<999;n++){let k=null,bv=1e9;for(const s in w){if(!(s in st)||statCost(st[s])>P.statPts)continue;const r=st[s]/w[s];if(r<bv){bv=r;k=s;}}if(!k)break;P.statPts-=statCost(st[k]);st[k]++;}P.statPts=0;}
  const sk={};for(const s of CLASSES[c].skills)if(SKILLS[s])sk[s]=Math.min(JTR_SK,SKILLS[s].max||10);P.skills=sk;
  // (owner request) dressed as on the job's card: its weapon, its headpiece (only in this private hall), and real gear of that level
  const G=JTR_GEAR[c],put=id=>ITEMS[id]?{id,uid:-1,s:[]}:null;P.eq={...Object.fromEntries(Object.keys(b.eq).map(k=>[k,null])),weapon:put(JR_WP[c]),armor:put(G[0]),shoes:put(G[1]),accessory:put(G[2]),acc2:put(G[3])};P.ward=null;JTR.hd=window.JOBHEAD_ON;window.JOBHEAD_ON=true;
  const act=CLASSES[c].skills.filter(s=>SKILLS[s]&&SKILLS[s].kind!=='passive'),first=jrSk(c).filter(s=>act.includes(s));
  P.bar=[...first,...act.filter(s=>!first.includes(s))].slice(0,typeof BAR_N==='number'?BAR_N:8).map(s=>({s}));
  closePanel();enterZone('jobtry');jtrRoom();S=computeStats();P.hp=S.maxhp;P.sp=S.maxsp;JTR.end=Date.now()+JTR_SEC*1000;rebuildHotbar();
  fx.push({k:'lvl',x:P.x,y:P.y,t0:now,dur:2,txt:CLASSES[c].name.toUpperCase(),col:CLASSES[c].acc||CLASSES[c].col});sfx('jobup');
  showBanner(CLASSES[c].name,jrT('2 minutes. SP never runs out: press every skill!','2 นาที SP ไม่มีวันหมด กดสกิลให้ครบเลย!'),true);jtrHud();}
const statBudgetFor=lv=>{let n=24;for(let l=2;l<=lv;l++)n+=Math.floor(l/5)+3;return n;};
function jtrSpawn(i,big){const t=big?'mushcap':JTR_MOBS[i%JTR_MOBS.length],o=spawnMob(t,{arena:1});delete o.arena; // (arena: never an elite)
  o.d={...MOBS[t],drops:[],exp:0,jexp:0,sigChance:0,aggro:true,ail:null};if(big){o.d.hp*=9;o.d.atk=Math.round(o.d.atk*1.3);o.d.size=Math.round(o.d.size*2);o.d.name=jrT('Giant ','ยักษ์ ')+o.d.name;}
  const cx=Z.w/2*TILE,a=big?-2.36:Math.random()*6.283,r=big?150:120+Math.random()*130;let x=cx+Math.cos(a)*r,y=cx+Math.sin(a)*r;if(Math.hypot(x-P.x,y-P.y)<90){x=2*cx-x;y=2*cx-y;}
  o.x=o.sx=x;o.y=o.sy=y;o.hp=o.d.hp;o.jt=1;o.jtBig=big?1:0;o.back=0;return o;}
function jtrRoom(){mobs=[];for(let i=0;i<7;i++)mobs.push(jtrSpawn(i));mobs.forEach((m,i)=>m.idx=i);}
/* the end: the hero as they were, where they were */
function jtrGiveBack(){const b=JTR.bak;if(!b)return null;for(const k of JTR_KEYS){if(b[k]===undefined)delete P[k];else P[k]=b[k];}
  JTR.on=null;JTR.bak=null;window.JOBHEAD_ON=JTR.hd;P.dead=false;P.casting=null;P.act=null;P.target=null;P.queued=null;P.path=[];$('#death').hidden=true;const hb=$('#hotbar');if(hb)hb._sig=null;
  if(typeof NET!=='undefined'){NET.sc=[];NET.pFullAt=0;}S=computeStats();return b;}
function jtrEnd(quiet){if(!JTR.on)return;const c=JTR.on,k=JTR.kills,b=jtrGiveBack();JTR.last={c,k};
  enterZone(ZONES[b.zone]?b.zone:'town');P.x=b._x;P.y=b._y;P.face=b._f;P.hp=Math.min(b.hp,S.maxhp);P.sp=Math.min(b.sp,S.maxsp);rebuildHotbar();jtrHud();
  if(JTR.exp[0]||JTR.exp[1])gainExp(...JTR.exp);JTR.exp=[0,0];save(true);if(quiet)return;
  sfx('fanfare');JRW.pick=c;openPanel('jobpeek');}
// the Forgehand holds the Lv 36 axe of its card, but hits like one of its trial level, so it is not shown stronger than it is
{const _cs=computeStats;computeStats=function(){const e=JTR.on==='forgehand'&&P&&P.eq&&P.eq.weapon;if(!e||e.id!=='axe')return _cs.apply(this,arguments);e.id='steelaxe';try{return _cs.apply(this,arguments);}finally{e.id='axe';}};}
/* ---- every save writes the real hero ---- */
{const _sn=snapshot;snapshot=function(){const b=JTR.bak;if(!b||!P)return _sn.apply(this,arguments);
  const t={x:P.x,y:P.y};for(const k of JTR_KEYS){t[k]=P[k];P[k]=b[k];}P.x=b._x;P.y=b._y;
  try{return _sn.apply(this,arguments);}finally{for(const k of JTR_KEYS){if(t[k]===undefined)delete P[k];else P[k]=t[k];}P.x=t.x;P.y=t.y;}};}
// going anywhere else, or another hero: the real one comes back first
{const _ez=enterZone;enterZone=function(id){if(id==='jobtry'&&!JTR.on){arguments[0]=id='town';return _ez.call(this,'town');}
  if(JTR.on&&id!=='jobtry'){const e=JTR.exp;jtrGiveBack();JTR.exp=[0,0];const r=_ez.apply(this,arguments);if(e[0]||e[1])gainExp(...e);rebuildHotbar();jtrHud();return r;}
  const r=_ez.apply(this,arguments);if(id==='jobtry'&&P.visited){const i=P.visited.indexOf('jobtry');if(i>=0)P.visited.splice(i,1);}return r;};}
{const _sw=startWith;startWith=function(){if(JTR.on){JTR.on=null;JTR.bak=null;window.JOBHEAD_ON=JTR.hd;}return _sw.apply(this,arguments);};}
/* ---- nothing is won or lost in the hall ---- */
{const _ge=gainExp;gainExp=function(e,j){if(JTR.on){JTR.exp[0]+=Math.max(0,e||0);JTR.exp[1]+=Math.max(0,j||0);return;}return _ge.apply(this,arguments);};}
{const _km=killMob;killMob=function(m){if(!m||!m.jt)return _km.apply(this,arguments);if(m.dead)return;m.myDmg=0;const r=_km.apply(this,arguments);m.respawnAt=1e12;m.back=now+(m.jtBig?1e9:1.8);killFx(m);sfx('kill');
  JTR.kills++;if(m.jtBig)sfx('jobup');if(JTR.kills===JTR_GIANT&&!JTR.giant){JTR.giant=1;const o=jtrSpawn(0,1);o.idx=mobs.length;mobs.push(o);shakeUntil=now+.4;showBanner(o.d.name,jrT('Show it your best skill!','ใส่สกิลให้เต็มที่!'),true);}
  jtrHud();return r;};}
{const _d=die;die=function(){if(!JTR.on)return _d.apply(this,arguments);P.hp=S.maxhp;P.ail={};fx.push({k:'heal',x:P.x,y:P.y,t0:now,dur:.6});sfx('heal');floatT(P.x,P.y-46,jrT('Back up! Nothing is lost here','ลุกขึ้นสู้ต่อ! ที่นี่ไม่เสียอะไร'),'#9ff0a8',14);};}
{const _ui=useItem;useItem=function(){if(JTR.on){addLog(jrT('Items stay in your bag during a trial.','ระหว่างลองอาชีพ ใช้ไอเทมไม่ได้ ของอยู่ในกระเป๋าครบ'));return;}return _ui.apply(this,arguments);};}
{const _op=openPanel;openPanel=function(k){if(JTR.on&&!['skills','settings'].includes(k)){addLog(jrT('That waits until the trial is over.','ปิดไว้ชั่วคราว ใช้ได้เมื่อจบการลองอาชีพ'));sfx('miss');return;}return _op.apply(this,arguments);};}
// the checks that look at the job or level of the hero wait too
{const _nt=netTick;netTick=function(){if(JTR.on)return;return _nt.apply(this,arguments);};
 const _ct=callTick;callTick=function(){if(!JTR.on)return _ct.apply(this,arguments);};
 const _ac=achCheck;achCheck=function(){if(!JTR.on)return _ac.apply(this,arguments);};
 const _dc=dcCheck;dcCheck=function(){return JTR.on?false:_dc.apply(this,arguments);};
 const _de=dqEnsure;dqEnsure=function(){if(!JTR.on)return _de.apply(this,arguments);};
 const _nv=nvTick;nvTick=function(){if(!JTR.on)return _nv.apply(this,arguments);};
 const _cw=callingNow;callingNow=function(){return JTR.on?null:_cw.apply(this,arguments);};
 const _gn=gnuTick;gnuTick=function(){if(JTR.on){if(GNUDGE.shown)gnuHide();return;}return _gn.apply(this,arguments);}; // the log-in reminder: not over a fight
 const _sb=sgBar;sgBar=function(){if(JTR.on){const e=document.getElementById('sgA');if(e)e.hidden=true;return;}return _sb.apply(this,arguments);};
 const _gw=goalWhat;goalWhat=function(){return JTR.on?null:_gw.apply(this,arguments);};}
{const _up=update;update=function(){const r=_up.apply(this,arguments);try{if(JTR.on&&P&&S){P.sp=S.maxsp;
    for(let i=0;i<mobs.length;i++)if(mobs[i].jt&&mobs[i].dead&&!mobs[i].jtBig&&now>mobs[i].back){const o=jtrSpawn(Math.random()*9|0);o.idx=i;mobs[i]=o;}}}catch(e){}return r;};}

// the hero as reports should see them (js/playstats.js, js/journey.js): a trial is not Lv 30 and not a chosen job
window.jtrHero=()=>JTR.bak||P;

/* ---- the bar at the top ---- */
function jtrHud(){let el=document.getElementById('jtH');const on=!!JTR.on;document.body.classList.toggle('injobtry',on);if(!on){if(el)el.hidden=true;return;}
  if(!el){el=document.createElement('div');el.id='jtH';el.setAttribute('data-noi18n','');el.innerHTML='<b translate="no"></b><span class="t" role="timer"></span><span class="n"></span><button type="button"></button>';document.body.appendChild(el);el.querySelector('button').addEventListener('click',()=>{sfx('click');jtrEnd();});}
  el.hidden=false;const s=JTR.end?Math.max(0,Math.ceil((JTR.end-Date.now())/1000)):JTR_SEC,set=(q,v)=>{const e=el.querySelector(q);if(e.textContent!==v)e.textContent=v;};
  set('b',CLASSES[JTR.on].name);set('.t',`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`);set('.n',jrT(`${JTR.kills} down`,`ล้ม ${JTR.kills}`));set('button',jrT('Finish','จบ'));el.querySelector('.t').classList.toggle('low',s<=15);
  el.style.top='';const a=el.getBoundingClientRect();let top=a.top;for(const id of ['target','bossBar']){const e=document.getElementById(id),q=e&&!e.hidden?e.getBoundingClientRect():null;if(q&&q.height&&q.left<a.right&&q.right>a.left&&q.bottom+6>top&&q.top<innerHeight/3)top=q.bottom+6;}if(top>a.top)el.style.top=top+'px';}
setInterval(()=>{try{if(!JTR.on)return;jtrHud();if(JTR.end&&Date.now()>=JTR.end)jtrEnd();}catch(e){console.error(e);}},250);

/* ---- the job window: what each is like, and the button ---- */
{const _jp=PANELS.jobpeek;PANELS.jobpeek=function(){let h=_jp.apply(this,arguments);if(!P||P.cls!=='novice')return h;const c=JOB_FIRST.includes(JRW.pick)?JRW.pick:jrGoal()||JOB_FIRST[0],L=JTR.last&&JTR.last.c===c?JTR.last:null;
  h=h.replace('<div class="jrsk">',()=>jtrTag(c)+'<div class="jrsk">');
  const n=CLASSES[c].name,btn=`<button class="btn jrtry" data-act="jrtry" data-arg="${c}">⚔ ${L?jrT(`Play ${n} again`,`ลองเล่น ${n} อีกครั้ง`):jrT(`Try ${n} for 2 minutes`,`ลองเล่น ${n} 2 นาที`)}</button>`+
    (L?`<div class="jrlast">${jrT(`You brought down ${L.k} as ${n}. Did you like it?`,`คุณล้มไป ${L.k} ตัวตอนเป็น ${n} ชอบไหม?`)}</div>`:'');
  return h.replace('<button class="btn jrset',()=>btn+'<button class="btn jrset');};}
PANEL_ACTS.jrtry=c=>jtrStart(c);
// Corvin's cards at Job Lv 10 lead there too
{const _pt=PANELS.talk;PANELS.talk=function(){const h=_pt.apply(this,arguments),i=h.indexOf('<div class="jpgrid">');if(i<0||!P||P.cls!=='novice')return h;
  return h.slice(0,i)+`<button type="button" class="btn jrtry" data-act="jropen" data-noi18n>⚔ ${jrT('Not sure? Try a job first','ยังไม่แน่ใจ? ลองเล่นก่อนได้')}</button>`+h.slice(i);};}
{const st=document.createElement('style');st.id='jobTryCss';st.textContent=`
#jtH{position:fixed;left:50%;top:150px;transform:translateX(-50%);z-index:8;display:inline-flex;align-items:center;gap:10px;padding:3px 4px 3px 14px;border-radius:16px;background:rgba(16,14,30,.88);border:1.5px solid rgba(232,194,90,.7);white-space:nowrap;color:#fff4dc;font:700 14px "Alegreya Sans",system-ui,sans-serif;pointer-events:none;max-width:96vw}#jtH[hidden]{display:none}
#jtH b{font-size:17px;color:#ffe08a}#jtH .t{font-variant-numeric:tabular-nums;font-size:16px}#jtH .t.low{color:#ff8a6a}#jtH button{pointer-events:auto;min-width:56px;height:38px;padding:0 12px;border:1px solid rgba(255,225,160,.5);border-radius:12px;background:rgba(96,66,30,.95);color:#fff4dc;font:inherit;cursor:pointer}
#panel .jrtag{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}#panel .jrtag i{font-style:normal;font-size:12.5px;font-weight:700;padding:3px 10px;border-radius:999px;color:#fff6e0;border:1px solid var(--t);background:color-mix(in srgb,var(--t) 24%,rgba(0,0,0,.35))}
#panel button.btn.jrtry{display:block;width:100%;min-height:46px;margin:0 0 8px;font-weight:800;background:linear-gradient(#ffd977,#e0a63a);color:#3a230f;border-color:#ffe39a;text-shadow:none}#panel .jrlast{text-align:center;font-size:13.5px;color:#ffe9bd;margin:0 0 8px}
#panel .skauto{color:#ffdf94;font-size:12.5px;margin-right:6px}
body.injobtry #launchPill,body.injobtry #backPill{display:none!important}body.injobtry #zoneBanner{margin-top:76px}
@media (max-height:480px){#jtH{top:52px}}@media (min-width:900px) and (min-height:481px){#jtH{top:70px}}`;document.head.appendChild(st);}

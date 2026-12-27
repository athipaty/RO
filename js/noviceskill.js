"use strict";
/* ================= the Novice's own attack skill: Brave Blow (v2.3.750, owner request) =================
   25 of 31 new heroes reached Lv 5 but only 15 reached Lv 10: until the first job there was nothing to press but First Aid.
   Now every Novice has one attack skill from the first minute. It costs no skill points (all ten still go to First Aid,
   which the first job needs) and grows by itself: its level is the hero's Job Lv, 1 to 10. It is gone with the first job.
   P.skills.braveblow is a hidden property that reads the Job Lv: it is never saved, counted or refunded. */
SKILLS.braveblow={name:'Brave Blow',max:10,col:'#ffb84a',g:'✦',auto:1,sp:l=>3,cd:3,kind:'target',range:55,
  desc:l=>`An all-out swing for ${150+l*8}% ATK that never misses. Grows by itself with your Job Lv.`,
  run:(l,t)=>{const h=typeof fxSz==='function'?fxSz(t):14;
    if(typeof fxF==='function'){fxF({k:'crescent',x:t.x,y:t.y,ang:t.x<P.x?2.2:.5,r:30,w:10,col:'#ffc04a',dur:.3,h});fxF({k:'flare',x:t.x,y:t.y,col:'#ffe08a',r:34,dur:.28,t0:now+.06,h});
      fxF({k:'motes',x:t.x,y:t.y,col:'#ffd76a',col2:'#ffffff',n:9,r:24,dur:.6,t0:now+.06});}
    dealPhys(t,(150+l*8)/100,{sure:true});}};
if(typeof SKILL_TH!=='undefined')SKILL_TH.braveblow=['หวดสุดแรง','หวดเต็มแรง {0}% ATK ไม่มีวันพลาด แรงขึ้นเองตามเลเวลอาชีพ'];
if(typeof LANG!=='undefined'&&LANG==='th'){SKILLS.braveblow.name='หวดสุดแรง';SKILLS.braveblow.desc=l=>`หวดเต็มแรง ${150+l*8}% ATK ไม่มีวันพลาด แรงขึ้นเองตามเลเวลอาชีพ`;}
if(typeof CAST!=='undefined')CAST.braveblow=0;
if(typeof ACT_OF!=='undefined')ACT_OF.braveblow='slash';
CLASSES.novice.skills=['braveblow','firstaid'];
const nvLv=()=>P&&P.cls==='novice'?Math.max(1,Math.min(10,P.jl|0)):0;
function nvTick(){if(!P)return;
  const d=P.skills&&Object.getOwnPropertyDescriptor(P.skills,'braveblow');
  if(P.skills&&(!d||!d.get)){if(d)delete P.skills.braveblow;Object.defineProperty(P.skills,'braveblow',{get:nvLv,set(){},enumerable:false,configurable:true});}
  // on the bar: a free place for heroes made before it, and off again with the first job
  if(!Array.isArray(P.bar)&&P.cls!=='novice')return;
  const on=e=>e&&e.s==='braveblow',b=getBar(),rows=Array.isArray(P.bars)?P.bars.filter(Array.isArray):[];
  if(P.cls==='novice'){if(P.nvBar)return;P.nvBar=1;if(!b.some(on)&&!rows.some(q=>q.some(on))){const i=b.findIndex(e=>!e);
      if(b[0]&&b[0].s==='firstaid'&&i>0){b[i]=b[0];b[0]={s:'braveblow'};}else if(i>=0)b[i]={s:'braveblow'};P.bar=b;}rebuildHotbar();}
  else if(P.nvBar){delete P.nvBar;for(const q of [b,...rows])for(let i=0;i<q.length;i++)if(on(q[i]))q[i]=null;P.bar=b;rebuildHotbar();}}
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('nvBar');
{const _sw=startWith;startWith=function(){const r=_sw.apply(this,arguments);try{nvTick();}catch(e){}return r;};}
{const _bj=becomeJob;becomeJob=function(){const r=_bj.apply(this,arguments);try{nvTick();}catch(e){}return r;};}
setInterval(()=>{try{if(running)nvTick();}catch(e){}},500);
{const _l=PANEL_ACTS.learn;PANEL_ACTS.learn=function(id){if(id==='braveblow')return;return _l.apply(this,arguments);};}
if(typeof SKART!=='undefined')SKART.braveblow=k=>{k.burst(38,28,14,25,9,'#ffb030','#fff0b0');k.swing(28,38,25,-140,30,11,'#ffc860','#fff');k.at(29,36,40,1.02,()=>k.mace());k.spark(49,18,6,'#fff');};
if(typeof WD_SND!=='undefined'&&WD_SND.cleave)WD_SND.braveblow=t=>WD_SND.cleave(t);

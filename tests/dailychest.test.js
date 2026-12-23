// v2.3.671: all five daily quests done gives a chest; every seventh also holds a Sigil Box; a missed day keeps the count.
const { player, newRoom, wait } = require('./helpers');const SHOT=process.env.DCSHOT;
module.exports = async t => { const g = await player('Hero', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
 try{ await g.page.setViewport({width:390,height:844,deviceScaleFactor:2});await wait(800);
  const r=await g.ev(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={},n=id=>P.inv.filter(e=>e.id===id).reduce((a,e)=>a+(e.n||1),0);
   P.cls='novice';P.lv=8;P.dchest=undefined;o.novice=dcCheck();openPanel('today');o.nov=!/dcrow/.test(panel.innerHTML);closePanel();
   P.cls='warden';P.lv=30;P.gold=0;dqFast=null;QS();window.dcRnd0=Math.random;
   const hollis=Z.npcs.find(x=>/Hollis/.test(x.name)),key=npcKeyOf(hollis);
   const ids=Object.keys(P.qs.dq.list);o.five=ids.length;Math.random=()=>.99;const e0=n('emberore'),g0=n('glintstone');
   for(let i=0;i<5;i++){const id=ids[i],q=QUESTS[id];talk={npc:key,role:'talk',n:hollis,id:null,mode:null,page:0};PANEL_ACTS.qaccept(id);const a=P.qs.active[id];for(const ob of q.obj){if(ob.kill)a.k[ob.kill]=ob.n;else giveItem(ob.item,ob.n);}
     if(i===4){o.before=P.dchest?P.dchest.ready+'|'+P.dchest.day:'';o.e1=n('emberore')-e0;o.lucky=[(q.reward.items.find(x=>x[0]==='emberore')||[0,0])[1],(q.reward.items.find(x=>x[0]==='glintstone')||[0,0])[1]];o.g1=n('glintstone')-g0;}
     PANEL_ACTS.qfinish(id);}
   o.earned=P.dchest.ready;await w(900);o.pop=!!BOXPOP.el;o.after=P.dchest.ready;o.n=P.dchest.n;o.ember=n('emberore')-e0-o.e1-o.lucky[0];o.glint=n('glintstone')-g0-o.g1-o.lucky[1];o.noBox=n('gearbox');
   o.again=dcCheck();o.none=dcOpen()===null;boxPopClose();
   // the save carries it
   save(true);o.saved=SAVE_EXTRA.includes('dchest');
   // a missed week keeps the count; a clock turned back earns nothing
   P.dchest.day='2020-01-01';o.keep=dcCheck()&&P.dchest.n===1;P.dchest.day='2999-01-01';P.dchest.ready=0;o.back=dcCheck();
   // the rest of the seven, then the next one starts from nothing
   const s0=n('sigilbox');const got=[];for(let i=0;i<7;i++){P.dchest.ready=1;const x=dcOpen();got.push(x.seven?1:0);}boxPopClose();o.got=got.join('');o.sig=n('sigilbox')-s0;o.left=P.dchest.n;
   Math.random=()=>.1;P.dchest.ready=1;const b0=n('gearbox');dcOpen();o.gear=n('gearbox')-b0;boxPopClose();Math.random=window.dcRnd0;P.lv=60;o.ore60=dcOre();P.lv=30;
   P.dchest={day:'2020-01-01',ready:0,n:3,all:3};await w(1200);o.found=P.dchest.ready;o.dot=document.getElementById('menuBtn').classList.contains('dcdot');
   openPanel('quests');o.log=/dcrow/.test(panel.innerHTML);openPanel('today');const b=panel.querySelector('[data-act="dcopen"]');o.btn=!!b;b&&b.scrollIntoView({block:'center'});return o;});
  if(SHOT){await g.page.screenshot({path:SHOT+'_today.png'});}
  const c=await g.ev(async()=>{const b=panel.querySelector('[data-act="dcopen"]');b.click();const o={pop:!!BOXPOP.el,n:P.dchest.n,w:document.documentElement.scrollWidth<=innerWidth};await new Promise(r=>setTimeout(r,2600));
    const e=document.querySelector('#boxPop .bpWrap').getBoundingClientRect();o.fit=e.left>=0&&e.right<=innerWidth&&e.bottom<=innerHeight;return o;});
  if(SHOT){await g.page.screenshot({path:SHOT+'_pop.png'});await g.ev(()=>{boxPopClose();P.dchest={day:'',ready:1,n:6,all:6};dcTh=()=>true;dcOpen();});await wait(2600);await g.page.screenshot({path:SHOT+'_seven.png'});await g.ev(()=>{boxPopClose();P.dchest.n=4;P.dchest.day='';P.dchest.ready=1;openPanel('today');panel.querySelector('.dcrow').scrollIntoView({block:'center'});});await wait(300);await g.page.screenshot({path:SHOT+'_todayth.png'});}
  t.ok(!r.novice&&r.nov,'a Novice has no chest, like the dailies');
  t.ok(r.five===5&&r.earned===1&&r.before==='0|'||r.earned===1&&r.before==='','nothing after four quests, one chest after the fifth '+JSON.stringify([r.five,r.before,r.earned]));
  t.ok(r.pop&&r.after===0&&r.n===1,'handing in the fifth opens it at once');
  t.ok(r.ember===1&&r.glint===1&&r.noBox===0,'one of each ore, no Gear Box on an unlucky roll '+JSON.stringify([r.ember,r.glint,r.noBox]));
  t.ok(!r.again&&r.none,'only one a day');
  t.ok(r.saved,'it is kept in the save');
  t.ok(r.keep&&!r.back,'missed days keep the count, a clock turned back earns nothing');
  t.ok(r.got==='0000010'&&r.sig===1&&r.left===1,'the seventh chest holds a Sigil Box, then it starts over '+JSON.stringify([r.got,r.sig,r.left]));
  t.ok(r.gear===1&&r.ore60===2,'a lucky roll gives a Gear Box; two of each ore from Lv 60');
  t.ok(r.found===1&&r.dot,'five done before the update still earns it, with a dot on the menu');
  t.ok(r.log&&r.btn&&c.pop&&c.n===4,'the Today board opens it, the quest log shows it');
  t.ok(c.fit&&c.w,'the popup fits a phone');
  t.ok(g.page.errors.length===0,'no script errors'+g.page.errors.map(e=>': '+e).join(''));
 }finally{await g.close();}};

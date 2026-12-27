"use strict";
/* ================= the Sigil Spire: a solo challenge tower (v2.3.730, owner request) =================
   For heroes who have done their quests: a private room, one floor after another, each a little harder than the last. The
   first floor stands five levels below the hero; every fifth floor has a boss. After a floor you take one of three
   blessings that last until the run ends. Falling costs nothing. Clearing a floor pays Spire Coins once a week (up to 100),
   the Spire's shop trades them for the gear a hero is missing, and the week's three best wear a title the week after.
   The game server picks and runs the monsters, keeps the clock, and alone keeps coins, prices and ranks
   (routes/embervale/spire.js); the game shows them and works out the hero's own fighting, as everywhere else.
   (v2.3.732, owner request: more exciting, and worth it) monsters drop their ordinary items (rolled by the server, and
   gathered for you), a boss floor's chest opens once a day (floors 5-50), some floors are special (a horde, a champion, a
   treasure room), three blessings fight beside you, and a tap on anything in the shop opens its card.
   In here: no EXP, no quests, no auto mode. Relics bought here are bound (e.bd): they cannot be sold on. */
const SP={sock:null,info:null,infoAt:0,run:null,end:null,tab:'tower',arm:null,err:'',sh:0,shMax:0,wait:0,buying:0};
const spTh=()=>typeof LANG!=='undefined'&&LANG==='th',spT=(en,th)=>spTh()?th:en;
const spIn=()=>zoneId==='spire'&&!!SP.run;
const SP_COIN='<i class="spcoin" aria-hidden="true"></i>';
/* ---- the room: a round floor in the night sky (the server gets the same map through tools/export-world.js) ---- */
// name, picture, colour, what it does for n of them
const SP_BLESS={
  fury:['Fighter\'s Fire','เพลิงนักสู้','#ff9a5a','Attacks and skills hit 12% harder','โจมตีและสกิลแรงขึ้น 12%'],
  leech:['Life Drinker','ดูดชีวิต','#8fe08f','Every kill gives back 3% of your HP','คืน HP 3% ทุกครั้งที่ล้มมอนสเตอร์'],
  shield:['Crystal Shield','โล่คริสตัล','#7fd0ff','Start each floor with a shield of 20% of your HP','เริ่มทุกชั้นด้วยโล่ 20% ของ HP'],
  swift:['Windstep','ก้าวสายลม','#b8f0d0','Walk 12% faster and dodge more (+15 FLEE)','เดินเร็วขึ้น 12% และหลบดีขึ้น (FLEE +15)'],
  vital:['Giant\'s Heart','หัวใจยักษ์','#ff8fa0','Max HP +15%','HP สูงสุด +15%'],
  keen:['Hawk\'s Eye','ตาเหยี่ยว','#ffe07a','Critical chance +8','โอกาสคริติคอล +8'],
  guard:['Stone Skin','ผิวศิลา','#c8c0b0','Take 8% less damage','รับความเสียหายน้อยลง 8%'],
  focus:['Clear Mind','จิตสงบ','#a0a8ff','Every kill gives back 8% of your SP','คืน SP 8% ทุกครั้งที่ล้มมอนสเตอร์'],
  time:['Slow Sands','ทรายเวลา','#f0c890','15 more seconds on every floor','ได้เวลาเพิ่ม 15 วินาทีทุกชั้น'],
  blast:['Bursting Star','ดาวระเบิด','#ffb03a','Monsters you kill explode and hurt those nearby','มอนสเตอร์ที่ล้มจะระเบิดใส่ตัวรอบ ๆ'],
  storm:['Storm Call','เรียกสายฟ้า','#9fc4ff','Every 3 seconds lightning strikes monsters near you','ทุก 3 วินาที สายฟ้าฟาดมอนสเตอร์ใกล้ตัว'],
  blades:['Spirit Blades','ดาบวิญญาณ','#d0a8ff','Glowing blades circle you and cut what comes close','ดาบแสงหมุนรอบตัว ฟันทุกตัวที่เข้าใกล้']};
// the special floors: name and what to do
const SP_KIND={horde:['Horde!','ฝูงมอนสเตอร์!','Many at once, but weak','มาเป็นฝูง แต่ไม่อึด'],champ:['Champion!','แชมเปี้ยน!','Beat it for better drops','ล้มแล้วลุ้นของดีกว่าปกติ'],loot:['Treasure room!','ห้องสมบัติ!','Grab what you can in 30 seconds','เก็บให้ทันใน 30 วินาที']};
const SP_ART={blast:'<path d="M32 4l6 15 15-6-6 15 13 6-13 6 6 14-15-5-6 13-6-13-15 5 6-14-13-6 13-6-6-15 15 6z" fill="#ff8a2a"/><circle cx="32" cy="33" r="10" fill="#fff0b0"/>',
  storm:'<path d="M14 26a10 10 0 0 1 10-13 13 13 0 0 1 24 4 9 9 0 0 1 2 17H20a8 8 0 0 1-6-8z" fill="#7f94c8"/><path d="M35 28l-12 17h9l-4 14 15-20h-9l5-11z" fill="#ffe25a" stroke="#6a5210" stroke-width="1.500"/>',
  blades:'<circle cx="32" cy="32" r="20" fill="none" stroke="#7a5ab8" stroke-width="2.500" stroke-dasharray="6 6"/><path d="M32 4l5 10-5 14-5-14zM56 46l-11 1-10-11 14 2zM8 46l7-8 14-2-10 11z" fill="#ead8ff" stroke="#7a5ab8" stroke-width="1.500"/>',fury:'<path d="M32 8c3 12 15 15 15 31a15 15 0 0 1-30 0c0-7 4-11 7-16 1 5 3 7 5 8 1-8 0-15 3-23z" fill="#ff8a3a"/><path d="M32 32c2 6 7 8 7 14a7 7 0 0 1-14 0c0-5 5-8 7-14z" fill="#ffe08a"/>',
  leech:'<path d="M32 54C14 41 10 32 10 24a11 11 0 0 1 22-4 11 11 0 0 1 22 4c0 8-4 17-22 30z" fill="#4fc06a"/><path d="M32 24v18M23 33h18" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
  shield:'<path d="M32 7l20 7v15c0 14-9 23-20 28C21 52 12 43 12 29V14z" fill="#3f9fd0"/><path d="M32 14l13 5v11c0 9-6 16-13 20z" fill="#a8e4ff"/>',
  swift:'<path d="M8 24h30a7 7 0 1 0-7-7M8 34h40a7 7 0 1 1-7 7M8 44h20a6 6 0 1 1-6 6" fill="none" stroke="#a8f0cc" stroke-width="5" stroke-linecap="round"/>',
  vital:'<path d="M32 55C13 41 8 31 8 23a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 8-5 18-24 32z" fill="#e0445a"/><path d="M17 22a6 6 0 0 1 8-5" stroke="#ffc8d0" stroke-width="4" fill="none" stroke-linecap="round"/>',
  keen:'<path d="M5 32c8-13 17-19 27-19s19 6 27 19c-8 13-17 19-27 19S13 45 5 32z" fill="#fff2c8"/><circle cx="32" cy="32" r="12" fill="#e0a030"/><circle cx="32" cy="32" r="5" fill="#2a1a08"/><circle cx="36" cy="28" r="2.500" fill="#fff"/>',
  guard:'<path d="M14 20l12-11 16 3 10 14-4 20-16 9-16-6-6-14z" fill="#9a9284"/><path d="M26 9l6 16-18-5M32 25l20 1M32 25l-4 24" stroke="#5a5248" stroke-width="3" fill="none"/>',
  focus:'<circle cx="32" cy="32" r="21" fill="none" stroke="#a0a8ff" stroke-width="4"/><path d="M32 12l5 15 15 5-15 5-5 15-5-15-15-5 15-5z" fill="#d8dcff"/>',
  time:'<path d="M17 8h30M17 56h30M20 8c0 14 12 16 12 24S20 42 20 56M44 8c0 14-12 16-12 24s12 10 12 24" stroke="#d8a860" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M24 54c1-7 5-9 8-12 3 3 7 5 8 12zM26 18h12l-6 8z" fill="#ffe0a0"/>'};
const spPic=k=>`<svg class="spic" viewBox="0 0 64 64" style="--c:${SP_BLESS[k][2]}" aria-hidden="true">${SP_ART[k]}</svg>`;
const spOwn=()=>SP.run&&SP.run.bless||{},spN=k=>spOwn()[k]||0;

/* ---- others climbing are in rooms of their own: they are never shown in yours ---- */
if(typeof ZONES!=='undefined')Object.defineProperty(ZONES,'spire_',{value:ZONES.spire,enumerable:false});
if(typeof kinTargets==='function'){const _kt=kinTargets;kinTargets=function(){return _kt.apply(this,arguments).filter(x=>x.o.z!=='spire_');};}

/* ---- talking to the server ---- */
const spSend=(ev,d)=>{if(SP.sock&&SP.sock.connected){SP.sock.emit(ev,d||{});return true;}return false;};
function spAsk(){SP.err='';if(!ACC.token){SP.err='login';return;}if(!spSend('spireInfo')){SP.err='off';return;}
  const at=SP.wait=performance.now();setTimeout(()=>{if(SP.wait===at){SP.wait=0;SP.err='old';spRedraw();}},6000);}
const spRedraw=()=>{if(panelKind==='spire'&&!panel.hidden)refreshPanel();};
{const _aa=arenaAttach;arenaAttach=function(sock){_aa.apply(this,arguments);SP.sock=sock;
  const on=(ev,f)=>sock.on(ev,m=>{try{f(m&&typeof m==='object'?m:{});}catch(e){console.error(e);}});
  on('spireInfo',m=>{SP.wait=0;SP.err='';SP.info=m;SP.infoAt=Date.now();SP.shop=m.shop||SP.shop;spTitle(m.title|0);for(const p of Array.isArray(m.pend)?m.pend:[])spGive(p);spRedraw();});
  on('spireErr',m=>{SP.wait=0;SP.buying=0;SP.err=String(m.k||'fail');if(['coins','item'].includes(SP.err)){addLog(spT('That purchase did not go through.','แลกไม่สำเร็จ'),'l-bad');SP.err='';}spRedraw();});
  on('spireFloor',spFloor);on('spireClear',spClear);on('spireEnd',spEnd);
  on('spireBought',m=>{SP.buying=0;if(SP.info)SP.info.coins=fin(m.coins);spGive(m);spRedraw();});
  // (a dropped connection) the same run goes on if we are back in time
  sock.on('joined',()=>{if(SP.run)setTimeout(()=>{if(SP.run)spSend('spireBack');},150);else if(ACC.token&&P)setTimeout(()=>{if(!SP.run)spSend('spireInfo');},4000);});
  sock.on('disconnect',()=>{if(SP.run)SP.run.lost=Date.now();});};}

/* ---- a floor ---- */
const spCentre=()=>({x:Z.w/2*TILE,y:Z.h/2*TILE});
function spFloor(m){if(!P||!Array.isArray(m.mobs))return;const first=!SP.run;
  spSweep(true);const t=Date.now();SP.run={kind:SP_KIND[m.kind]?m.kind:'',floor:m.floor|0,boss:!!m.boss,lv:m.lv|0,goAt:t+fin(m.intro),endAt:t+fin(m.ms),of:fin(m.of),bless:m.bless||{},from:m.from|0,mobs:m.mobs.length,lost:0};
  SP.end=null;spPickHide();if(P.dead){P.dead=false;$('#death').hidden=true;}
  if(zoneId!=='spire'){closePanel();enterZone('spire');}
  P.path=[];P.target=null;P.queued=null;P.npcGoal=null;P.casting=null;P.sitting=false;fx=[];shots=[];loot=[];NET.hits=[];NET.srv=null;NET.evSeen.clear();
  if(!m.back){P.x=Z.spawn.x;P.y=Z.spawn.y;P.back=true;}
  const c=spCentre();
  mobs=m.mobs.slice(0,24).filter(s=>MOBS[s.t]).map((s,i)=>{const o=spawnMob(s.t);o.d={...MOBS[s.t],lv:s.l|0,hp:fin(s.h),atk:fin(s.a),drops:[],exp:0,jexp:0,respawn:9e9};o.hp=o.d.hp;o.idx=i;o.spire=1;o.spNew=1;o.elite=0;o.x=o.sx=c.x;o.y=o.sy=c.y;if(s.c){o.spChamp=1;o.d.size=Math.round(o.d.size*1.4);o.d.name=spT(`Champion ${o.d.name}`,`แชมเปี้ยน ${o.d.name}`);}return o;});
  S=computeStats();if(first&&!m.back){P.hp=S.maxhp;P.sp=S.maxsp;P.cd={};} // every climb begins rested
  if(!m.back)SP.shMax=SP.sh=Math.round(S.maxhp*.2*spN('shield'));NET.lastSent='';NET.sendT=0;
  const b=m.boss&&mobs[0];showBanner(spT(`Floor ${m.floor}`,`ชั้น ${m.floor}`),b?`👑 ${b.d.name}`:SP.run.kind?spT(SP_KIND[m.kind][0]+' '+SP_KIND[m.kind][2],SP_KIND[m.kind][1]+' '+SP_KIND[m.kind][3]):`Lv ${m.lv}`);sfx(b||SP.run.kind?'levelup':'portal');SP.stormT=now+4;spHud();}
{const _mt=mobsTick;mobsTick=function(dt){if(zoneId!=='spire')return _mt.apply(this,arguments);
  if(!serverSim())return; // between floors, or the connection is away: nobody else runs these monsters
  for(let i=0;i<mobs.length;i++){const m=mobs[i],s=NET.srv.mb&&NET.srv.mb[i];if(m.spNew&&s){m.spNew=0;m.x=fin(s[0]);m.y=fin(s[1]);}}
  return _mt.apply(this,arguments);};}
// a kill in here is only a kill: no EXP, quests, bounties or achievements (everything else asks whose hit it was). Its
// drops come from the server by themselves (serverLoot).
{const _km=killMob;killMob=function(m){if(!m||!m.spire)return _km.apply(this,arguments);const was=m.dead,hit=(m.myDmg||0)>0;m.myDmg=0;const r=_km.apply(this,arguments);m.respawnAt=1e12;
  if(!was&&P&&!P.dead&&S){killFx(m);sfx('kill');const l=spN('leech'),f=spN('focus');if(l)P.hp=Math.min(S.maxhp,P.hp+S.maxhp*.03*l);if(f)P.sp=Math.min(S.maxsp,P.sp+S.maxsp*.08*f);if(hit)spBlast(m);spHud();}
  return r;};}
/* ---- the blessings that fight beside you ---- */
const spPow=()=>Math.max(S.atk||0,S.matk||0),spNear=(x,y,r)=>mobs.filter(m=>m.spire&&!m.dead&&!m.dying&&Math.hypot(m.x-x,m.y-y)<r+m.d.size*.5);
function spBlast(m){const n=spN('blast');if(!n)return;const r=100+n*15;fx.push({k:'ring',x:m.x,y:m.y,r,col:'#ffb03a',t0:now,dur:.45});(SP.booms=SP.booms||[]).push({x:m.x,y:m.y,r,t0:now,a:Math.random()*6});shakeUntil=Math.max(shakeUntil,now+.1);
  for(const o of spNear(m.x,m.y,r))if(o!==m)hurtMob(o,Math.round(spPow()*1.2*n*rnd(.9,1.1)),false,'mag');}
// the burst: a ball of fire that swells and breaks into sparks (half a second, no blur, at most eight at once)
function spBoom(b){const a=(now-b.t0)/.5,p=proj(b.x,b.y),R=b.r*(.35+.6*Math.sqrt(a)),y=p.y-14,g=ctx.createRadialGradient(p.x,y,R*.08,p.x,y,R);ctx.save();ctx.globalAlpha=1-a*a;
  g.addColorStop(0,'rgba(255,250,215,.95)');g.addColorStop(.35,'rgba(255,196,70,.8)');g.addColorStop(.7,'rgba(255,110,30,.45)');g.addColorStop(1,'rgba(200,40,10,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(p.x,y,R,R*.72,0,0,7);ctx.fill();
  ctx.lineCap='round';ctx.strokeStyle='#ffe08a';ctx.lineWidth=3*(1-a)+.5;ctx.beginPath();for(let i=0;i<10;i++){const q=b.a+i*.628,l=R*(.75+(i%3)*.16),c=Math.cos(q),s=Math.sin(q)*.72;ctx.moveTo(p.x+c*l,y+s*l);ctx.lineTo(p.x+c*(l+12*(1-a)),y+s*(l+12*(1-a)));}ctx.stroke();ctx.restore();}
function spStorm(){const n=spN('storm');if(!n||now<(SP.stormT||0))return;const l=spNear(P.x,P.y,340);if(!l.length)return;SP.stormT=now+3;l.sort(()=>Math.random()-.5);
  for(const m of l.slice(0,n+1)){for(let i=0;i<2;i++)fx.push({k:'bolt',x:m.x+i*4,y:m.y,t0:now+i*.07,dur:.32});fx.push({k:'ring',x:m.x,y:m.y,r:34,col:'#9fc4ff',t0:now,dur:.35});hurtMob(m,Math.round(spPow()*2.2*rnd(.9,1.1)),false,'mag');}}
const spBladeAt=(i,k)=>{const a=now*3.2+i*Math.PI*2/k;return{a,x:P.x+Math.cos(a)*66,y:P.y+Math.sin(a)*66};};
function spBlades(){const n=spN('blades');if(!n||now<(SP.bladeT||0))return;SP.bladeT=now+.5;for(const m of spNear(P.x,P.y,88))hurtMob(m,Math.round(spPow()*(.35+.25*n)*rnd(.9,1.1)),false);}
{const _up=update;update=function(dt){const r=_up.apply(this,arguments);try{if(spIn()&&!P.dead&&S&&!SP.run.pick&&!SP.run.lost&&Date.now()>SP.run.goAt&&serverSim()){spStorm();spBlades();}if(zoneId==='spire')spSweep();}catch(e){}return r;};}
{const _df=drawFx;drawFx=function(){const r=_df.apply(this,arguments);try{if(!spIn())return r;
    for(const m of mobs)if(m.spChamp&&!m.dead){const p=proj(m.x,m.y),q=.5+.5*Math.sin(now*4);ctx.save();ctx.strokeStyle=`rgba(255,205,80,${.55+.4*q})`;ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(p.x,p.y,m.d.size*1.5+q*3,m.d.size*.75+q*1.5,0,0,7);ctx.stroke();ctx.restore();}
    if(SP.booms&&SP.booms.length){SP.booms=SP.booms.filter(b=>now-b.t0<.5&&now>=b.t0).slice(-8);for(const b of SP.booms)spBoom(b);}
    const n=spN('blades');if(n&&!P.dead){const k=n+1;for(let i=0;i<k;i++){const b=spBladeAt(i,k),p=proj(b.x,b.y),q=proj(P.x+Math.cos(b.a+.25)*66,P.y+Math.sin(b.a+.25)*66),an=Math.atan2(q.y-p.y,q.x-p.x);ctx.save();ctx.translate(p.x,p.y-20);ctx.rotate(an);
      ctx.globalAlpha=.3;ctx.fillStyle='#b48cff';ctx.beginPath();ctx.ellipse(-12,0,20,5,0,0,7);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle='#f4ecff';ctx.strokeStyle='#7a4fc0';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(17,0);ctx.lineTo(4,-5);ctx.lineTo(-12,-2.500);ctx.lineTo(-12,2.500);ctx.lineTo(4,5);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#e8c25a';ctx.fillRect(-14,-5,3,10);ctx.restore();}}}catch(e){}return r;};}
/* ---- the clock does not stop, so drops come to you by themselves ---- */
function spSweep(all){if(!P||zoneId!=='spire')return;for(const l of [...loot]){if(!all&&(now-l.t0<.9||l.tooHeavy))continue;l.tooHeavy=false;pickUp(l);}}
/* ---- a boss floor's chest ---- */
function spChest(list,floor){const got=[];for(const p of list){if(ITEMS[p.id]&&spGive(p,true))got.push([p.id,p.n||1]);}if(!got.length)return;
  const big=list.some(p=>p.b||/_sig$|sigilbox/.test(p.id));if(typeof dcPop!=='function'||!dcPop(got,false,big,{name:spT(`Floor ${floor} chest`,`หีบบอสชั้น ${floor}`),sub:spT('One chest per boss floor each day','ชั้นบอสละ 1 หีบต่อวัน')}))sfx('fanfare');}
/* ---- what the blessings do ---- */
{const _cs=computeStats;computeStats=function(){const s=_cs.apply(this,arguments);if(!s||zoneId!=='spire'||!SP.run)return s;let n;
  if(n=spN('fury')){s.atk=Math.round(s.atk*(1+.12*n));s.matk=Math.round(s.matk*(1+.12*n));}
  if(n=spN('vital'))s.maxhp=Math.round(s.maxhp*(1+.15*n));if(n=spN('keen'))s.crit=(s.crit||0)+8*n;
  if(n=spN('swift')){s.speed=Math.round(s.speed*(1+.12*n));s.flee=(s.flee||0)+15*n;}
  if(n=spN('guard'))s.dmgred=Math.min(80,(s.dmgred||0)+8*n);return s;};}
{const _hp=hurtPlayer;hurtPlayer=function(d,src){if(spIn()&&SP.sh>0&&!P.dead){const k=Math.min(SP.sh,Math.round(d));SP.sh-=k;d-=k;fx.push({k:'ring',x:P.x,y:P.y,r:26,col:'#9fe4ff',t0:now,dur:.3});spHud();
    if(d<=0){floatT(P.x,P.y-30,'-'+fmt(k),'#9fe4ff',13);return;}}
  return _hp.call(this,d,src);};}
/* ---- falling: the run ends, nothing is lost ---- */
{const _die=die;die=function(){if(zoneId!=='spire')return _die.apply(this,arguments);const e=P.exp,fl=SP.run?SP.run.floor:0,r=_die.apply(this,arguments);if(!P.dead)return r;P.exp=e;
  $('#deathMsg').textContent=spT(`You fell on floor ${fl}. No EXP and no coins are lost.`,`คุณล้มที่ชั้น ${fl} ไม่เสีย EXP และไม่เสียเหรียญ`);SP.fell=1;spSweep(true);spSend('spireDown');return r;};}
document.getElementById('reviveBtn').addEventListener('click',()=>{if(!SP.fell)return;SP.fell=0;spRest();setTimeout(()=>openPanel('spire'),60);});
function spRest(){if(!P)return;S=computeStats();P.hp=S.maxhp;P.sp=S.maxsp;}
function spEnd(m){const r=SP.run;SP.run=null;spPickHide();spHud();SP.end={why:String(m.why||''),floor:m.floor|0,cleared:m.cleared|0,coins:m.coins|0};if(!r&&m.why!=='down')return;
  if(m.why==='again')return;
  if(P&&P.dead){spRedraw();return;} // the "You have fallen" window leads back
  if(zoneId==='spire'){spSweep(true);enterZone('town');spRest();save();openPanel('spire');}}
// leaving any other way (a scroll, a waystone, the title screen) ends the run; the room cannot be entered without one
{const _ez=enterZone;enterZone=function(id,from){if(id==='spire'&&!SP.run)id='town';const leave=zoneId==='spire'&&id!=='spire'&&SP.run;if(zoneId==='spire'&&id!=='spire')spSweep(true);
  const r=_ez.call(this,id,id==='town'&&zoneId==='spire'?undefined:from);if(P&&P.visited){const i=P.visited.indexOf('spire');if(i>=0)P.visited.splice(i,1);}
  if(leave){SP.run=null;spPickHide();spSend('spireLeave');SP.info=null;}spHud();return r;};}
{const _na=pvpNoAuto;pvpNoAuto=function(){return zoneId==='spire'||_na.apply(this,arguments);};}

// (v2.3.736, owner request) out by your own choice: from the bar, or between two floors
function spExit(){if(!P||P.dead)return;const run=SP.run;SP.end=run?{why:'left',floor:run.floor,cleared:run.floor-run.from+(run.pick?1:0),coins:run.coins||0}:null;enterZone('town');spRest();save();openPanel('spire');}
/* ---- the bar at the top: floor, clock, how many are left, your blessings ---- */
function spHud(){let el=document.getElementById('spH');const r=SP.run,on=!!(r&&zoneId==='spire');document.body.classList.toggle('inspire',on);if(!on){if(el)el.hidden=true;return;}
  if(!el){el=document.createElement('div');el.id='spH';el.setAttribute('data-noi18n','');el.innerHTML='<div class="r"><b></b><span class="k"></span><span class="t" role="timer"></span><span class="n"></span><button type="button" class="x"></button></div><div class="u"></div>';document.body.appendChild(el);
    el.querySelector('.x').addEventListener('click',()=>{const x=el.querySelector('.x');if(!x.dataset.arm){x.dataset.arm='1';spHud();setTimeout(()=>{delete x.dataset.arm;spHud();},3000);return;}delete x.dataset.arm;spExit();});}
  el.hidden=false;const t=Date.now(),pick=!!r.pick,ms=pick?0:Math.max(0,r.endAt-Math.max(t,r.goAt)),s=Math.ceil(ms/1000),left=mobs.filter(m=>m.spire&&!m.dead).length,x=el.querySelector('.x'),set=(q,v)=>{const e=el.querySelector(q);if(e.textContent!==v)e.textContent=v;};
  set('b',spT(`Floor ${r.floor}`,`ชั้น ${r.floor}`));set('.k',r.boss?spT('👑 Boss','👑 บอส'):r.kind?spT(SP_KIND[r.kind][0],SP_KIND[r.kind][1]):'');set('.t',r.lost?spT('Reconnecting…','กำลังต่อใหม่…'):pick?'⏱ –':`⏱ ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`);set('.n',spT(`${left} left`,`เหลือ ${left}`));
  el.querySelector('.t').classList.toggle('low',!pick&&!r.lost&&s<=15);set('.x',x.dataset.arm?spT('Tap again','กดอีกครั้ง'):spT('Leave','ออก'));x.classList.toggle('arm',!!x.dataset.arm);x.setAttribute('aria-label',spT('Leave the Spire','ออกจากหอคอย'));
  const u=el.querySelector('.u'),h=Object.keys(r.bless).map(k=>SP_BLESS[k]?`<span title="${esc(spT(SP_BLESS[k][0],SP_BLESS[k][1]))}">${spPic(k)}${r.bless[k]>1?`<i>${r.bless[k]}</i>`:''}</span>`:'').join('')+(SP.sh>0?`<em>🛡 ${fmt(SP.sh)}</em>`:'');if(u._h!==h){u._h=h;u.innerHTML=h;}
  // under the boss's bar when there is one
  const b=document.getElementById('bossBar'),q=b&&!b.hidden?b.getBoundingClientRect():null,top=q&&q.height?q.bottom+6:null;el.style.top=top?top+'px':'';}
setInterval(()=>{try{if(SP.run){spHud();if(SP.run.lost&&Date.now()-SP.run.lost>50000)spEnd({why:'gone'});}}catch(e){}},250);

/* ---- a floor cleared: one of three ---- */
function spClear(m){const r=SP.run;if(!r)return;r.lost=0;r.bless=m.bless||r.bless;r.pick=1;r.coins=(r.coins||0)+(m.coins|0);if(SP.info){SP.info.got=m.week|0;}
  P.path=[];P.target=null;const ks=(Array.isArray(m.picks)?m.picks:[]).filter(k=>SP_BLESS[k]);if(!m.back)sfx('jobup');if(!ks.length)return;
  const chest=Array.isArray(m.chest)?m.chest:[],t1=Date.now();if(chest.length){if(SP.info&&SP.info.chest)SP.info.chest.push(m.floor);setTimeout(()=>{spSweep(true);spChest(chest,m.floor);},1300);}
  const show=()=>{if(SP.run!==r||!r.pick)return;if(document.getElementById('boxPop')){setTimeout(show,150);return;}spPickHide();r.pick=1;const d=document.createElement('div');d.id='spP';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('data-noi18n','');
    const owned=Object.values(r.bless).reduce((a,b)=>a+b,0);
    d.innerHTML=`<div class="in"><h2>${spT(`Floor ${m.floor} cleared!`,`ผ่านชั้น ${m.floor}!`)}</h2>`+(m.coins>0?`<div class="co">${SP_COIN}+${m.coins} <small>${spT(`this week ${m.week}/${m.max}`,`สัปดาห์นี้ ${m.week}/${m.max}`)}</small></div>`:'')+
      `<p>${spT('Pick one. It lasts until this climb ends.','เลือกพร 1 อย่าง ใช้ได้จนจบรอบนี้')}</p>`+ks.map(k=>{const b=SP_BLESS[k],n=r.bless[k]|0;return `<button type="button" class="c" data-k="${k}" style="--c:${b[2]}">${spPic(k)}<span><b>${spT(b[0],b[1])}${n?` <i>${spT(`you have ${n}`,`มีแล้ว ${n}`)}</i>`:''}</b>${spT(b[3],b[4])}</span></button>`;}).join('')+
      `<p class="f">${spT(`Next: floor ${m.floor+1}`,`ชั้นต่อไป ${m.floor+1}`)}${(m.floor+1)%5?'':' 👑'} · <u></u></p><button type="button" class="out">${spT('Stop here, back to town','พอแค่นี้ กลับเมือง')}<small>${spT('Your coins and items are kept','เหรียญและของที่ได้ยังอยู่ครบ')}</small></button></div>`;
    document.body.appendChild(d);const end=t1+fin(m.ms),f=()=>{const u=d.querySelector('u');if(!u||!d.isConnected)return;u.textContent=spT(`${Math.max(0,Math.ceil((end-Date.now())/1000))} s`,`${Math.max(0,Math.ceil((end-Date.now())/1000))} วิ`);setTimeout(f,300);};f();
    d.addEventListener('click',ev=>{if(ev.target.closest('.out')){if(!d.dataset.done){d.dataset.done='1';sfx('click');spExit();}return;}const c=ev.target.closest('.c');if(!c||d.dataset.done)return;d.dataset.done='1';c.classList.add('on');sfx('click');if(!spSend('spirePick',{k:c.dataset.k}))delete d.dataset.done;});
  };setTimeout(show,m.back?0:chest.length?1500:900);}
function spPickHide(){const d=document.getElementById('spP');if(d)d.remove();if(SP.run)SP.run.pick=0;}

/* ---- the week's three best wear a title the week after ---- */
if(typeof ACH_BY!=='undefined')for(const [i,a] of [[1,'Spire Champion'],[2,'Spire Challenger'],[3,'Spire Climber']])ACH_BY['spire'+i]=['spire'+i,'Sigil Spire','',a];
function spTitle(n){if(!P||typeof achData!=='function')return;const a=achData();for(let i=1;i<=3;i++){const id='spire'+i;if(i===n){if(!a.got[id])a.got[id]=Date.now();}else if(a.got[id]){delete a.got[id];if(a.title===id){a.title=null;NET.lastSent='';}}}}

/* ---- the shop ---- */
// what was bought is given once: the server keeps it until the game says it is saved
function spGive(m,quiet){if(!P||!m||!ITEMS[m.id]||typeof m.r!=='string')return false;let gave=false;const cnt=Math.max(1,Math.min(9,m.n|0)),got=P.spGot=Array.isArray(P.spGot)?P.spGot:[];
  if(!got.includes(m.r)){got.push(m.r);while(got.length>60)got.shift();gave=true;const n0=P.inv.length;giveItem(m.id,cnt,true);const e=P.inv.slice(n0).find(x=>x.id===m.id);const sh=SP.info&&SP.info.shop&&SP.info.shop[m.id];if(e&&e.n===undefined&&(m.b||sh&&sh.b))e.bd=1;
    if(!quiet){if(typeof gotCard==='function')gotCard(e||{id:m.id},cnt,'spire',0);sfx('coin');}}
  const done=()=>spSend('spireGot',{r:m.r});if(typeof mkAfterSave==='function')mkAfterSave(done);else{save(true);done();}return gave;}
const spGear=it=>it.type==='weapon'||it.type==='armor';
function spOwned(id){const has=l=>Array.isArray(l)&&l.some(e=>e&&e.id===id);return has(P.inv)||has(P.storage)||has(P.cart)||Object.values(P.eq||{}).some(e=>e&&e.id===id);}
function spStock(){const shop=SP.info&&SP.info.shop||{},ids=Object.keys(shop).filter(id=>ITEMS[id]),ok=id=>{const it=ITEMS[id];return it.type!=='weapon'||CLASSES[P.cls].weapons.includes(it.wt);};
  const gear=ids.filter(id=>spGear(ITEMS[id])&&ok(id)&&ITEMS[id].lv>=Math.min(P.lv,75)-20),k=id=>(spOwned(id)?1e4:0)+(ITEMS[id].lv>P.lv?500:0)+Math.abs(ITEMS[id].lv-P.lv);
  return {gear:gear.sort((a,b)=>k(a)-k(b)),use:ids.filter(id=>!spGear(ITEMS[id]))};}
const SP_USE={glintstone:['Refines gear','ตีบวกอุปกรณ์'],emberore:['Refines gear','ตีบวกอุปกรณ์'],sigilbox:['One random sigil','สุ่มซิกิล 1 ชิ้น']};
PANEL_ACTS.spbuy=id=>{const s=SP.info&&SP.info.shop&&SP.info.shop[id];if(!s||SP.buying&&performance.now()-SP.buying<6000||SP.info.coins<s.c)return;
  if(carryWeight()+itemWeight(id)>maxWeight()){addLog(spT('You are carrying too much for that.','น้ำหนักเต็ม รับของไม่ได้'),'l-bad');return;}
  if(SP.arm!==id){SP.arm=id;sfx('click');refreshPanel();setTimeout(()=>{if(SP.arm===id){SP.arm=null;spRedraw();}},4000);return;}
  SP.arm=null;SP.buying=performance.now();if(!spSend('spireBuy',{id,r:Date.now().toString(36)+Math.random().toString(36).slice(2,8)})){SP.buying=0;SP.err='off';}refreshPanel();};
// bound gear stays yours: no trading, no shop, no market, no selling
const spBound=e=>!!(e&&e.bd);
const spNo=()=>{addLog(spT('This relic is bound to you: it cannot be sold or traded.','ของชิ้นนี้ผูกกับตัวละครแล้ว ขายหรือแลกเปลี่ยนไม่ได้'),'l-bad');sfx('click');};
{const _bt=bagTake;bagTake=function(i){if(spBound(P.inv[i])){spNo();return null;}return _bt.apply(this,arguments);};}
for(const [k,list] of [['sell','inv'],['sellt','inv'],['mksel','inv'],['tradeAdd','inv'],['vendPick','inv'],['vendList','inv'],['shopAdd','inv'],['sellc','cart']])if(PANEL_ACTS[k]){const f=PANEL_ACTS[k];
  PANEL_ACTS[k]=function(i){if(i!==''&&i!=null&&Number.isInteger(+i)&&P[list]&&spBound(P[list][+i])){spNo();return;}return f.apply(this,arguments);};}
if(typeof sbCatList==='function'){const _sc=sbCatList;sbCatList=function(){return _sc.apply(this,arguments).filter(e=>!spBound(e));};}
if(typeof cartSellList==='function'){const _cl=cartSellList;cartSellList=function(){return _cl.apply(this,arguments).filter(e=>!spBound(e));};}
{const _id=itemDesc;itemDesc=function(e){const d=_id.apply(this,arguments);return spBound(e)?`${d} · ${spT('Bound (cannot be sold)','ผูกกับตัวละคร ขายต่อไม่ได้')}`:d;};}

/* ---- the window ---- */
const spTower=()=>`<svg viewBox="0 0 120 200" aria-hidden="true"><g stroke="#1a1020" stroke-width="2">${[0,1,2,3,4].map(i=>{const y=200-34*(i+1),a=46-i*6,b=a+3;return `<path d="M${60-b} ${y+34}L${60-a} ${y}H${60+a}L${60+b} ${y+34}Z" fill="${i%2?'#7d6fa6':'#6a5c94'}"/><rect x="${60-a-4}" y="${y-3}" width="${a*2+8}" height="7" rx="2" fill="#d9b45a"/><path d="M53 ${y+28}v-10a7 7 0 0 1 14 0v10z" fill="${i<3?'#ffd97a':'#2c2344'}"/>`;}).join('')}<path d="M60 2L70 14 60 26 50 14Z" fill="#7fe4f6"/></g></svg>`;
const spWhy=e=>({time:spT('Time ran out','หมดเวลา'),down:spT('You fell','คุณล้มลง'),left:spT('You left','คุณออกมาก่อน'),gone:spT('The connection was away too long','หลุดการเชื่อมต่อนานเกินไป'),top:spT('You reached the top!','คุณขึ้นถึงยอดหอคอยแล้ว!')}[e.why]||'');
PANELS.spire=()=>{const I=SP.info,W=h=>`<div data-noi18n class="spw">${h}</div>`,err={login:spT('Log in first: your floors and coins are kept with your account.','ต้องล็อกอินก่อน เพราะชั้นและเหรียญเก็บไว้กับบัญชี'),off:spT('The game server is not reachable right now.','ตอนนี้ติดต่อเซิร์ฟเวอร์ไม่ได้'),
    old:spT('The Spire is not open yet. Please try again a little later.','หอคอยยังไม่เปิด ลองใหม่อีกครั้งภายหลัง'),level:spT('The Spire opens at level 30.','หอคอยเข้าได้ตั้งแต่ Lv 30'),save:spT('Your hero is not saved yet. Try again in a minute.','ตัวละครยังไม่ได้บันทึก รอสักครู่แล้วลองใหม่'),fail:spT('Something went wrong. Please try again.','มีบางอย่างผิดพลาด ลองใหม่อีกครั้ง')}[SP.err];
  let h=`<h2>${spT('Sigil Spire','หอคอยซิกิล')}</h2>`;
  if(!I)return W(h+`<div class="sp1">${spTower()}<div class="t"><small>${spT('A private climb: one floor after another','หอคอยส่วนตัว ขึ้นไปทีละชั้น')}</small></div></div><p>${err||spT('Loading…','กำลังโหลด…')}</p>`+(err&&SP.err!=='login'?`<div class="sprow"><button class="btn" data-act="spretry">${spT('Try again','ลองใหม่')}</button></div>`:''));
  h+=`<div class="sptabs" role="tablist">${[['tower',spT('Climb','ปีนหอคอย')],['shop',spT('Coin shop','ร้านแลกเหรียญ')]].map(([k,n])=>`<button class="btn small${SP.tab===k?' primary':''}" role="tab" aria-selected="${SP.tab===k}" data-act="sptab" data-arg="${k}">${n}</button>`).join('')}</div>`;
  if(SP.tab==='shop'){const s=spStock(),row=id=>{const it=ITEMS[id],c=I.shop[id].c,can=I.coins>=c,own=spGear(it)&&spOwned(id);
      return `<div class="spc"><button type="button" class="spit" data-act="spitem" data-arg="${id}" aria-label="${esc(it.name)}"><img src="${itemIconURL(id)}" alt=""><div class="g"><b>${esc(it.name)}</b><span>${spGear(it)?`${it.atk||it.matk?`${it.atk?`ATK ${it.atk} `:''}${it.matk?`MATK ${it.matk} `:''}`:`DEF ${it.def} `}· Lv ${it.lv} · ${it.slots?spT(`${it.slots} slot${it.slots>1?'s':''} `,`${it.slots} ช่อง `)+'<s>'+'◇'.repeat(it.slots)+'</s>':spT('no slots','ไม่มีช่อง')}${it.lv>P.lv?spT(' (later)',' (ยังใส่ไม่ได้)'):''}${I.shop[id].b?spT(' · boss relic, bound',' · ของบอส ขายต่อไม่ได้'):''}${own?`<i>${spT(' · you own one',' · มีแล้ว')}</i>`:''}`:SP_USE[id]?spT(...SP_USE[id]):''}</span></div></button><button class="btn${can?' primary':''}" data-act="spbuy" data-arg="${id}" ${can&&!SP.buying?'':'disabled'}>${SP.arm===id?spT('Sure?','แน่ใจ?'):SP_COIN+c}</button></div>`;};
    return W(h+`<div class="spc spme"><div class="g">${SP_COIN}${spT('Your coins','เหรียญของคุณ')}</div><b class="big">${fmt(I.coins)}</b></div><p class="spn">${spT('Tap an item to see everything about it.','แตะที่ของเพื่อดูรายละเอียดทั้งหมด')}</p><div class="sph">${spT('Gear for your job','อุปกรณ์สำหรับอาชีพคุณ')}</div>${s.gear.map(row).join('')}<div class="sph">${spT('Supplies','ของใช้')}</div>${s.use.map(row).join('')}`);}
  const E=SP.end,nb=(Math.floor(I.best/5)+1)*5;
  if(E&&E.why!=='again')h+=`<div class="spc spres"><div class="g"><b>${spWhy(E)}${E.floor?` · ${spT(`floor ${E.floor}`,`ชั้น ${E.floor}`)}`:''}</b><span>${spT(`Floors cleared: ${E.cleared}`,`ผ่านไป ${E.cleared} ชั้น`)}</span></div><b class="big">${SP_COIN}+${E.coins}</b></div>`;
  h+=`<div class="sp1">${spTower()}<div class="t"><small>${spT('Your best floor','ชั้นสูงสุดของคุณ')}</small><b>${I.best?spT(`Floor ${I.best}`,`ชั้น ${I.best}`):'—'}</b><small>${I.rank?spT(`This week · rank ${I.rank}`,`สัปดาห์นี้ · อันดับ ${I.rank}`):spT('This week · not climbed yet','สัปดาห์นี้ · ยังไม่ได้ปีน')}</small><small>${spT(`Next boss: floor ${nb}`,`บอสตัวต่อไป: ชั้น ${nb}`)}</small></div></div>`;
  h+=P.lv<I.minLv?`<p>${spT('The Spire opens at level 30.','หอคอยเข้าได้ตั้งแต่ Lv 30')}</p>`:`<div class="sprow">${[...I.starts].reverse().map((f,i)=>`<button class="btn${i?'':' primary'}" data-act="spgo" data-arg="${f}">${spT(`Start at floor ${f}`,`เริ่มจากชั้น ${f}`)}${f>1?`<small>${spT(`with ${(f-1)/5*3} blessings`,`ได้พร ${(f-1)/5*3} อย่าง`)}</small>`:''}</button>`).join('')}</div>`;
  if(err)h+=`<p class="bad">${err}</p>`;
  if(Array.isArray(I.chest)){const cp=Math.max(30,Math.min(I.chestMax||50,nb)),fl=[];for(let f=5;f<=cp;f+=5)fl.push(f);
    h+=`<div class="sph">${spT('Boss chests today','หีบบอสวันนี้')} <small>${spT('one a day on each boss floor','ชั้นบอสละ 1 หีบต่อวัน')}</small></div><div class="spch">${fl.map(f=>{const o=I.chest.includes(f);return `<span class="${o?'o':f<=I.best+5?'r':''}"><img src="${itemIconURL('gearbox')}" alt=""><b>${o?'✓':f}</b></span>`;}).join('')}</div><p class="spn">${spT('Refining ore every time, a Gear Box on floors 10, 20, 30…, and a chance of a Sigil Box, the boss\'s sigil or, from floor 15, a boss relic. Monsters drop their usual items too.','ได้แร่ตีบวกทุกหีบ ชั้น 10, 20, 30… ได้ Gear Box แน่นอน ลุ้น Sigil Box ซิกิลบอส และของบอส (ชั้น 15 ขึ้นไป) มอนสเตอร์ดรอปของตามปกติด้วย')}</p>`;}
  const days=Math.max(0,I.ends-(Date.now()-SP.infoAt)),left=days>864e5?spT(`${Math.floor(days/864e5)} d`,`${Math.floor(days/864e5)} วัน`):spT(`${Math.ceil(days/36e5)} h`,`${Math.ceil(days/36e5)} ชม.`);
  h+=`<div class="spcap"><span>${SP_COIN}${spT('Coins this week','เหรียญสัปดาห์นี้')}</span><b>${I.got} / ${I.max}</b></div><div class="spbar"><i style="width:${Math.min(100,I.got/I.max*100)}%"></i></div><p class="spn">${spT('Each floor pays once a week: 2 coins, a boss floor 10.','แต่ละชั้นให้เหรียญสัปดาห์ละครั้ง: ชั้นละ 2 ชั้นบอส 10')}</p>`;
  if(I.title){const id='spire'+I.title,on=achData().title===id;h+=`<div class="spc spme"><div class="g"><b>★ ${achTitle(id)}</b><span>${spT(`You were number ${I.title} last week. The title is yours this week.`,`สัปดาห์ก่อนคุณได้อันดับ ${I.title} ใช้ฉายานี้ได้ตลอดสัปดาห์นี้`)}</span></div><button class="btn small" data-act="achwear" data-arg="${on?'':id}">${on?spT('Take off','ถอด'):spT('Wear','ใส่')}</button></div>`;}
  h+=`<div class="sph">${spT('This week','อันดับสัปดาห์นี้')} <small>${spT(`ends in ${left}`,`เหลือ ${left}`)}</small></div>`+(I.top.length?I.top.map((x,i)=>`<div class="spc${x.me?' spme':''}"><span class="sprk">${i+1}</span><div class="g"><b>${esc(clean(x.n,16))}</b><span>${x.me?spT('You · ','คุณ · '):''}${esc(CLASSES[x.c]?CLASSES[x.c].name:'')} · Lv ${x.l|0}</span></div><b class="fl">${spT(`Floor ${x.f|0}`,`ชั้น ${x.f|0}`)}</b></div>`).join(''):`<p>${spT('Nobody has climbed yet. Be the first!','ยังไม่มีใครปีน มาเป็นคนแรกกัน!')}</p>`);
  return W(h+`<p class="spn">${spT('Falling costs no EXP and no coins. The three best wear a title next week. Auto mode is off in here.','ล้มแล้วไม่เสีย EXP และไม่เสียเหรียญ อันดับ 1–3 ได้ฉายาในสัปดาห์ถัดไป ในหอคอยใช้โหมดออโต้ไม่ได้')}</p>`);};
PANEL_ACTS.spitem=id=>{sfx('click');if(typeof showItemCard==='function')showItemCard(id);};
PANEL_ACTS.sptab=k=>{SP.tab=k;SP.arm=null;sfx('click');refreshPanel();panel.scrollTop=0;};
PANEL_ACTS.spretry=()=>{spAsk();refreshPanel();};
PANEL_ACTS.spgo=f=>{if(SP.run||!P||P.dead)return;if(typeof DUEL!=='undefined'&&DUEL||typeof AR!=='undefined'&&AR.match||typeof TR!=='undefined'&&(TR.vend||TR.trade)){addLog(spT('Finish your duel, match, trade or shop first.','จบการดวล แมตช์ การแลกเปลี่ยน หรือปิดร้านก่อน'),'l-bad');return;}
  if(performance.now()-(SP.goT||0)<3000)return;SP.goT=performance.now();SP.err='';const go=()=>{if(!spSend('spireStart',{from:+f})){SP.err='off';spRedraw();}};if(typeof mkAfterSave==='function')mkAfterSave(go);else go();};
{const _op=openPanel;openPanel=function(k){if(k==='spire'){if(panelKind!=='spire'||panel.hidden){SP.tab=SP.tab==='shop'&&!SP.end?'shop':'tower';SP.arm=null;}spAsk();}const r=_op.apply(this,arguments);if(k==='spire')SP.seen=SP.end;return r;};}
{const _pc=PANEL_CLOSE.spire;PANEL_CLOSE.spire=()=>{SP.end=null;if(_pc)_pc();};}

/* ---- the way in: Keeper Ondra in Hearthvale, and the menu ---- */
// (v2.3.731) Ondra stands at the door of the Spire's own tower (js/world.js, js/spiretower.js)
if(typeof NPC_PANELS!=='undefined'&&!NPC_PANELS.includes('spire'))NPC_PANELS.push('spire');if(typeof NPC_SHEET!=='undefined')NPC_SHEET.add('spire');
if(typeof TH!=='undefined')Object.assign(TH,{'Spire Keeper Ondra':'ออนดรา ผู้เฝ้าหอคอย','Sigil Spire':'หอคอยซิกิล','Spire Champion':'แชมป์หอคอย','Spire Challenger':'ผู้ท้าชิงหอคอย','Spire Climber':'นักปีนหอคอย'});
(()=>{const m=document.getElementById('menu'),a=document.getElementById('mRanks')||document.getElementById('mAch');if(!m||!a||document.getElementById('mSpire'))return;const b=document.createElement('button');b.className='dk';b.id='mSpire';b.type='button';b.title=spT('Sigil Spire: challenge tower','หอคอยซิกิล: หอคอยท้าทาย');
  b.innerHTML=`<i>▲</i><span>${spT('Spire','หอคอย')}</span>`;b.addEventListener('click',()=>{sfx('click');togglePanel('spire');});b.querySelector('i').dataset.em='🗼';a.parentNode.insertBefore(b,a.nextSibling);if(typeof MS!=='undefined'&&MS.orig&&!MS.orig.includes(b))MS.orig.splice(MS.orig.indexOf(a)+1,0,b);
  if(typeof MS_ICON!=='undefined')MS_ICON.mSpire='🗼';if(typeof MS_GROUPS!=='undefined'){const g=MS_GROUPS.find(g=>g.ids.includes('mRanks'))||MS_GROUPS[0];g.ids.push('mSpire');}if(typeof DP_MORE!=='undefined')DP_MORE.splice(DP_MORE.indexOf('mAch'),0,'mSpire');})();

/* ---- the room's look: broken pillars at the back, crystals on them, the night sky all round ---- */
{const _rz=renderZone;renderZone=function(z){const r=_rz.apply(this,arguments);if(z.D===ZONES.spire){const c=z.w/2;for(const o of z.objs)if(o.kind==='pillar'){const x=o.x/TILE,y=o.y/TILE;o.kind='spwall';o.sc=1;o.big=Math.round(Math.atan2(y-c,x-c)*8)%3===0;}}return r;};}
if(typeof zoneCache!=='undefined')delete zoneCache.spire;
{const _do=drawObj;drawObj=function(o){if(!o||o.kind!=='spwall')return _do.apply(this,arguments);const p=proj(o.x,o.y),x=p.x,y=p.y,X=TILE*ISO,Y=X/2,h=o.big?40:15,q=(a,c)=>{ctx.fillStyle=c;ctx.beginPath();a.forEach(([i,j],n)=>n?ctx.lineTo(i,j):ctx.moveTo(i,j));ctx.closePath();ctx.fill();};
  ctx.save();q([[x-X,y],[x,y+Y],[x,y+Y-h],[x-X,y-h]],'#4a3f74');q([[x+X,y],[x,y+Y],[x,y+Y-h],[x+X,y-h]],'#372e5a');q([[x-X,y-h],[x,y-Y-h],[x+X,y-h],[x,y+Y-h]],'#7d6fa6');
  ctx.strokeStyle='#d9b45a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-X,y-h);ctx.lineTo(x,y+Y-h);ctx.lineTo(x+X,y-h);ctx.stroke();
  if(o.big){const f=Math.sin(now*1.7+o.x)*2.500,cy=y-h-20+f;ctx.globalAlpha=.32+.1*Math.sin(now*2+o.y);const g=ctx.createRadialGradient(x,cy,1,x,cy,26);g.addColorStop(0,'#9ff0ff');g.addColorStop(1,'rgba(120,220,255,0)');ctx.fillStyle=g;ctx.fillRect(x-26,cy-26,52,52);ctx.globalAlpha=1;
    q([[x,cy-13],[x+7,cy-1],[x,cy+12]],'#4fb8d8');q([[x,cy-13],[x-7,cy-1],[x,cy+12]],'#b8f4ff');}
  ctx.restore();};}
if(typeof offMapLook==='function'){const _ol=offMapLook;offMapLook=function(){if(!Z||Z.D!==ZONES.spire)return _ol.apply(this,arguments);if(Z._off)return Z._off;
  const w=260,h=180,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),r=seeded(5);g.fillStyle=THEMES.spire.water;g.fillRect(0,0,w,h);for(let i=0;i<46;i++){g.fillStyle=`rgba(${r()<.3?'255,226,160':'190,200,255'},${(.15+r()*.55).toFixed(2)})`;const s=r()<.12?2.2:1.2;g.fillRect(r()*w,r()*h,s,s);}
  return Z._off={col:THEMES.spire.water,pat:{pat:g.createPattern(c,'repeat'),w,h}};};}
{const st=document.createElement('style');st.textContent=`
.spcoin{display:inline-block;width:17px;height:17px;border-radius:50%;vertical-align:-3px;margin-right:5px;background:radial-gradient(circle at 38% 32%,#e6fbff,#66cfe6 52%,#23708c);box-shadow:inset 0 0 0 2px #1d5c74}
.spw .sptabs{display:flex;gap:8px;margin:2px 0 10px}.spw .sptabs .btn{flex:1;min-height:44px}
.spw .sp1{position:relative;height:178px;border-radius:14px;overflow:hidden;border:1px solid rgba(232,194,90,.5);background:linear-gradient(#1b1f44,#4a3b78 55%,#c9793f)}
.spw .sp1 svg{position:absolute;right:8px;bottom:0;height:174px}.spw .sp1 .t{position:absolute;left:14px;top:12px;right:120px;text-shadow:0 2px 4px #000}.spw .sp1 .t small{display:block;line-height:1.6;font-size:13.5px;color:#ffe9b8}.spw .sp1 .t b{display:block;font-size:34px;line-height:1.45;color:#ffe08a}
.spw .sprow{display:flex;gap:8px;margin:10px 0}.spw .sprow .btn{flex:1;min-height:52px;font-size:16px}
.spw .sprow .btn small{display:block;font-size:12.5px;font-weight:600;line-height:1.35;opacity:.85}
.spw .spcap{display:flex;justify-content:space-between;font-size:14.5px;margin:12px 0 5px}.spw .spbar{height:12px;border-radius:6px;background:rgba(0,0,0,.45);overflow:hidden;border:1px solid rgba(255,225,170,.25)}.spw .spbar i{display:block;height:100%;background:linear-gradient(#8fe4f6,#3f9fbe)}
.spw .spn{font-size:13px;color:#d9c7a4;margin:6px 0}.spw .bad{color:#ffb09a}.spw .sph{font-weight:800;color:#ffe08a;font-size:16px;margin:14px 0 6px}.spw .sph small{font-weight:500;color:#d9c7a4;font-size:13px}
.spw .spc{display:flex;align-items:center;gap:10px;padding:8px 10px;margin:6px 0;border-radius:12px;background:linear-gradient(180deg,rgba(24,14,8,.62),rgba(16,9,5,.74));border:1px solid rgba(255,225,170,.2);color:#fff4dc}
body #itemCard{z-index:50}
.spw .spit{display:flex;align-items:center;gap:10px;flex:1;min-width:0;min-height:48px;background:none;border:0;padding:0;margin:0;color:inherit;font:inherit;text-align:left;cursor:pointer}.spw .spit s{text-decoration:none;color:#c9a4ff;letter-spacing:1px}
.spw .spch{display:flex;gap:6px;flex-wrap:wrap}.spw .spch span{flex:1 1 44px;max-width:64px;text-align:center;padding:5px 2px;border-radius:11px;background:rgba(16,9,5,.7);border:1px solid rgba(255,225,170,.2)}.spw .spch img{width:32px;height:32px;display:block;margin:0 auto;opacity:.5}.spw .spch .r{border-color:#ffd23a}.spw .spch .r img{opacity:1}.spw .spch .o{border-color:#6fbf7a}.spw .spch b{font-size:14px;color:#ffe08a}.spw .spch .o b{color:#9fe0a0}
.spw .spc img{width:46px;height:46px;object-fit:contain;flex:none}.spw .spc .g{flex:1;min-width:0}.spw .spc .g b{display:block;color:#fff4dc;font-size:15px;overflow-wrap:anywhere}.spw .spc .g span{font-size:13px;color:#d9c7a4}.spw .spc .g i{font-style:normal;color:#9fe0a0}.spw .spc .btn{min-height:44px;min-width:84px;flex:none}
.spw .spme{border-color:#ffd23a}.spw .spres{border-color:#8fe4f6}.spw .big{font-size:20px;color:#8fe4f6}.spw .sprk{width:26px;text-align:center;font-weight:900;color:#ffdc6e;font-size:17px}.spw .fl{color:#ffe08a;white-space:nowrap}
.spic{width:64px;height:64px;padding:6px;box-sizing:border-box;border-radius:12px;border:1.5px solid var(--c);background:#1b1626;flex:none}
#spH{position:fixed;left:50%;top:150px;transform:translateX(-50%);z-index:8;text-align:center;color:#fff4dc;font:700 14px "Alegreya Sans",system-ui,sans-serif;pointer-events:none;max-width:96vw}#spH[hidden]{display:none}
#spH .r{display:inline-flex;align-items:center;gap:10px;padding:3px 4px 3px 14px;border-radius:16px;background:rgba(16,14,30,.86);border:1.5px solid rgba(232,194,90,.7);white-space:nowrap}#spH .r b{font-size:18px;color:#ffe08a}#spH .k:empty{display:none}#spH .t{font-variant-numeric:tabular-nums;min-width:48px}#spH .t.low{color:#ff8a6a}
body.inspire :is(#qtrack,#zoneCard,#quest,#goalChip,#launchPill,#backPill){display:none!important}
body.inspire #zoneBanner{margin-top:70px}
#spP .out{align-self:center;min-height:48px;padding:6px 22px;border-radius:14px;border:1.5px solid rgba(255,190,170,.55);background:rgba(110,34,34,.75);color:#ffe9df;font:700 16px/1.25 inherit;font-family:inherit;cursor:pointer}#spP .out small{display:block;font-weight:500;font-size:13px;color:#f0cfc0}
#spH .x.arm{background:#c8402e}#spH .x{pointer-events:auto;min-width:52px;height:38px;padding:0 12px;border:1px solid rgba(255,190,170,.5);border-radius:12px;background:rgba(130,40,36,.9);color:#fff4dc;font:inherit;cursor:pointer}
#spH .u{display:flex;gap:4px;justify-content:center;margin-top:4px;flex-wrap:wrap}#spH .u span{position:relative}#spH .u .spic{width:28px;height:28px;padding:3px;border-radius:8px;display:block}#spH .u i{position:absolute;right:-3px;bottom:-4px;font:800 11px system-ui;background:#1b1626;border-radius:6px;padding:0 3px;color:#ffe08a}#spH .u em{font-style:normal;align-self:center;color:#9fe4ff;text-shadow:0 1px 3px #000}
#spP{position:fixed;inset:0;z-index:200;background:rgba(8,6,18,.74);overflow:auto;display:flex;padding:14px;color:#fff4dc;font-family:"Alegreya Sans",system-ui,sans-serif}#spP .in{margin:auto;width:100%;max-width:400px;text-align:center;display:flex;flex-direction:column;gap:10px}#spP h2{margin:0;font-size:26px;color:#ffe08a;text-shadow:0 2px 6px #000}#spP p{margin:0;color:#e3d5b4;font-size:15px}#spP u{text-decoration:none}
#spP .co{font-weight:800;font-size:19px;color:#8fe4f6}#spP .co small{font-weight:500;font-size:14px;color:#d9c7a4}
#spP .c{display:flex;gap:14px;align-items:center;padding:11px 13px;border-radius:16px;background:linear-gradient(180deg,#3a2415,#22140b);border:2px solid var(--c);box-shadow:0 0 16px -4px var(--c);color:#fff4dc;text-align:left;font:500 15px/1.4 "Alegreya Sans",system-ui,sans-serif;cursor:pointer}#spP .c b{display:block;font-size:18px;color:var(--c)}#spP .c b i{font:500 13px system-ui;color:#d9c7a4}#spP .c:focus-visible,#spP .c:hover,#spP .c.on{filter:brightness(1.25)}
@media (max-height:480px){#spP .in{max-width:760px;flex-direction:row;flex-wrap:wrap;justify-content:center;gap:8px}#spP h2,#spP p{width:100%}#spP h2{font-size:21px}#spP .c{flex:1 1 200px;max-width:240px;flex-direction:column;text-align:center;padding:9px;gap:6px}#spP .c .spic{width:46px;height:46px}#spH{top:52px}}
@media (min-width:900px) and (min-height:481px){#spH{top:70px}}`;document.head.appendChild(st);}

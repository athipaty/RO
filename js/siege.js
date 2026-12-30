"use strict";
/* ================= monsters attack Hearthvale (v2.3.733, owner request) =================
   Three times a day (12:30, 18:30 and 21:00 Thai time) everyone can defend the town together: four waves come in through
   its gates for the Heart over the fountain, then a boss. It happens in a copy of the town (the region "siege"), so shops
   and talk in the real one go on. The game server (routes/embervale/siege.js) runs the monsters, the clock, the points
   and the chests; this file shows them. Monsters stand at your own level on your screen, so any level can help.
   Falling costs nothing: you are up again after 10 seconds. No EXP, quests or auto mode in here. */
const SG={sock:null,news:null,newsAt:0,inn:false,base:null,hud:null,hudAt:0,wave:0,no:-1,end:null,ask:0,hide:'',wait:0,down:0,fires:null};
const sgT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
const SG_LV=10,SG_HX=20,SG_HY=15,SG_TIER={gold:['Gold chest','หีบทอง',1000],silver:['Silver chest','หีบเงิน',600],bronze:['Bronze chest','หีบทองแดง',1]};
const SG_TIMES=[[12,30],[18,30],[21,0]];
const sgOn=()=>zoneId==='siege';
const sgSend=(ev,d)=>{if(SG.sock&&SG.sock.connected){SG.sock.emit(ev,d||{});return true;}return false;};
const sgClock=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;};
const sgOpen=()=>!!(SG.news&&(SG.news.k==='open'||SG.news.k==='on'));
const sgLeftMs=()=>SG.news?fin(SG.news.ms)-(Date.now()-SG.newsAt):0;
// the next one in the hero's own clock
function sgNext(){const t=Date.now(),D=864e5,TH=7*36e5,d0=Math.floor((t+TH)/D)*D-TH;for(let d=0;d<2;d++)for(const [h,m] of SG_TIMES){const at=d0+d*D+(h*60+m)*6e4;if(at>t)return at;}return t;}
const sgHM=at=>{const d=new Date(at);return `${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`;};

{const _aa=arenaAttach;arenaAttach=function(sock){_aa.apply(this,arguments);SG.sock=sock;
  const on=(ev,f)=>sock.on(ev,m=>{try{f(m&&typeof m==='object'?m:{});}catch(e){console.error(e);}});
  on('siegeNews',m=>{const was=sgOpen();SG.news=m;SG.newsAt=Date.now();if(m.k==='open'&&!was&&P&&P.lv>=SG_LV&&!sgOn()){SG.hide='';sfx('levelup');addLog(sgT('Monsters are coming to Hearthvale! Join the defenders.','มอนสเตอร์กำลังบุก Hearthvale! ไปช่วยกันป้องกันเมือง'),'l-rare');}
    if(m.k==='over'&&!m.none&&!SG.inn)addLog(m.win?sgT(`Hearthvale was saved by ${m.n} defenders.`,`Hearthvale รอดแล้ว! ผู้ป้องกัน ${m.n} คนช่วยเมืองไว้ได้`):sgT('The defenders of Hearthvale fell back this time.','รอบนี้ป้องกัน Hearthvale ไม่สำเร็จ'),'l-good');
    if(m.k==='over')SG.hide='';if(m.k==='over'&&m.none&&SG.inn)sgOut();sgBar();});
  on('siegeGo',m=>{SG.wait=0;SG.base=m.base||{};SG.inn=true;SG.end=null;SG.no=-1;SG.wave=0;if(P.dead)return;if(!sgOn()){closePanel();enterZone('siege');P.hp=S.maxhp;P.sp=S.maxsp;}sgHud();sgBar();});
  on('siegeWave',sgWave);on('siegeEnd',sgEnd);
  on('siegeHud',m=>{if(!SG.inn)return;SG.hud=m;SG.hudAt=Date.now();sgHud();});
  on('siegeErr',m=>{SG.wait=0;const k=m.k;if(k==='other'||(k==='over'&&SG.inn)){if(SG.inn)sgOut();}
    addLog(k==='login'?sgT('Log in to defend the town.','ต้องล็อกอินก่อนถึงจะช่วยป้องกันเมืองได้'):k==='level'?sgT(`Defenders must be Lv ${SG_LV} or higher.`,`ต้อง Lv ${SG_LV} ขึ้นไป`):k==='over'?sgT('This attack is over.','การบุกรอบนี้จบแล้ว'):k==='other'?sgT('This account joined from another device.','บัญชีนี้เข้าจากอีกเครื่องแล้ว'):sgT('Could not join. Save your game and try again.','เข้าไม่สำเร็จ ลองบันทึกเกมแล้วกดใหม่'),'l-bad');sgBar();});
  sock.on('joined',()=>setTimeout(()=>{if(SG.inn)sgSend('siegeJoin');else sgSend('siegeInfo');},SG.inn?150:1500));};}

/* ---- the battlefield: Hearthvale without its people and gates ---- */
{const _gz=getZone;getZone=function(id){const had=!!zoneCache[id],z=_gz.apply(this,arguments);if(id==='siege'&&!had){z.npcs=[];z.portals=[];}return z;};}
{const _ez=enterZone;enterZone=function(id,from){if(id==='siege'&&!SG.inn)id='town';const out=sgOn()&&id!=='siege';
  const r=_ez.call(this,id,out&&id==='town'?undefined:from);if(P&&P.visited){const i=P.visited.indexOf('siege');if(i>=0)P.visited.splice(i,1);}
  if(out){if(SG.inn)sgSend('siegeLeave');SG.inn=false;SG.hud=null;SG.down=0;}
  if(id==='siege'){P.back=true;for(const t of [0,80,250])setTimeout(()=>{const el=document.getElementById('zoneBanner');if(el&&sgOn()&&!SG.wave)el.hidden=true;},t);}sgHud();sgBar();return r;};}
function sgOut(){SG.inn=false;SG.down=0;if(P&&P.dead){P.dead=false;$('#death').hidden=true;}if(P&&sgOn()){enterZone('town');S=computeStats();P.hp=S.maxhp;P.sp=S.maxsp;save();}}
{const _na=pvpNoAuto;pvpNoAuto=function(){return sgOn()||_na.apply(this,arguments);};}

/* ---- a wave: the server's list, at this hero's level (o.spire: a kill in here is only a kill, js/spire.js) ---- */
function sgWave(m){if(!SG.inn||!sgOn()||!Array.isArray(m.mobs))return;const B=SG.base,fresh=SG.no!==m.no;SG.no=m.no;SG.wave=m.w|0;
  P.target=null;P.queued=null;shots=[];NET.hits=[];NET.srv=null;NET.evSeen.clear();
  mobs=m.mobs.slice(0,40).filter(s=>MOBS[s.t]).map((s,i)=>{const o=spawnMob(s.t);o.idx=i;o.spire=1;o.siege=1;o.myDmg=0;o.d={...MOBS[s.t],lv:B.lv|0,hp:Math.max(1,Math.round(B.hp*s.u)),atk:Math.round(B.atk*(s.a||1)),def:B.def|0,flee:B.flee|0,hit:B.hit|0,drops:[],exp:0,jexp:0,respawn:9e9};
    if(s.b){o.sgBoss=1;}o.hp=o.d.hp;o.x=o.sx=-900;o.y=o.sy=-900;return o;});
  if(fresh){const b=m.mobs.find(s=>s.b);showBanner(b?`👑 ${MOBS[b.t].name}`:sgT(`Wave ${m.w}`,`ระลอก ${m.w}`),b?sgT('Bring it down to save the town','ล้มบอสเพื่อช่วยเมือง'):sgT('Protect the Heart','ปกป้องหัวใจเมือง'));sfx(b?'levelup':'portal');}sgHud();}

/* ---- falling ---- */
{const _die=die;die=function(){if(!sgOn()||!SG.inn)return _die.apply(this,arguments);const e=P.exp,r=_die.apply(this,arguments);if(!P.dead)return r;P.exp=e;SG.down=Date.now()+10000;sgDown();return r;};}
function sgDown(){if(!SG.down||!P||!P.dead)return;const s=Math.ceil((SG.down-Date.now())/1000);
  if(s<=0){SG.down=0;P.dead=false;S=computeStats();P.hp=S.maxhp;P.sp=S.maxsp;P.x=Z.spawn.x;P.y=Z.spawn.y;$('#death').hidden=true;sfx('heal');NET.lastSent='';NET.sendT=0;return;}
  $('#deathMsg').textContent=sgT(`Up again in ${s} s. No EXP is lost.`,`ลุกสู้ต่อใน ${s} วินาที ไม่เสีย EXP`);}
document.getElementById('reviveBtn').addEventListener('click',()=>{SG.down=0;});

/* ---- the bar at the top ---- */
function sgHud(){let el=document.getElementById('sgH');const m=SG.hud,on=SG.inn&&sgOn()&&!!m&&m.st!=='end';document.body.classList.toggle('insiege',SG.inn&&sgOn());if(!on){if(el)el.hidden=true;return;}
  if(!el){el=document.createElement('div');el.id='sgH';el.setAttribute('data-noi18n','');el.innerHTML='<div class="t"><b></b><span class="c" role="timer"></span><button type="button" class="x"></button></div><div class="hb"><i></i></div><div class="s"><span class="h"></span><span class="n"></span></div>';document.body.appendChild(el);
    el.querySelector('.x').addEventListener('click',ev=>{ev.stopPropagation();const x=ev.currentTarget;if(!x.dataset.arm){x.dataset.arm='1';sgHud();setTimeout(()=>{delete x.dataset.arm;sgHud();},3000);return;}delete x.dataset.arm;SG.hide='pill';enterZone('town');save();});}
  el.hidden=false;const set=(q,v)=>{const e=el.querySelector(q);if(e.textContent!==v)e.textContent=v;},ms=fin(m.ms)-(Date.now()-SG.hudAt),h=Math.max(0,Math.round(fin(m.h)*100)),x=el.querySelector('.x'),last=m.w>=m.of;
  set('.t b',m.st==='lobby'?sgT('Get ready','เตรียมตัว'):last?sgT('👑 Last wave','👑 ระลอกสุดท้าย'):`⚔ ${sgT('Wave','ระลอก')} ${m.w} / ${m.of}`);set('.c','⏱ '+sgClock(ms));set('.x',x.dataset.arm?sgT('Tap again','กดอีกครั้ง'):sgT('Leave','ออก'));x.classList.toggle('arm',!!x.dataset.arm);x.setAttribute('aria-label',sgT('Leave','ออก'));
  set('.h',`${sgT('Heart','หัวใจเมือง')} ${h}%`);set('.n',m.st==='wave'&&!last?`${sgT('left','เหลือ')} ${m.left} · ${m.pts} ${sgT('pts','แต้ม')} · ${m.n} ${sgT('here','คน')}`:m.st==='rest'?sgT(`Next wave soon · ${m.pts} pts`,`ระลอกถัดไปกำลังมา · ${m.pts} แต้ม`):m.st==='lobby'?sgT(`${m.n} ready`,`พร้อมแล้ว ${m.n} คน`):`${m.pts} ${sgT('pts','แต้ม')} · ${m.n} ${sgT('here','คน')}`);
  const i=el.querySelector('.hb i');i.style.width=h+'%';el.classList.toggle('low',h<=30);}

/* ---- the call in town: a card at first, then a small button that stays until it is over ---- */
function sgBar(){let el=document.getElementById('sgA');const calm=typeof pvpNoAuto==='function'&&pvpNoAuto(),show=!!(running&&P&&!P.dead&&P.lv>=SG_LV&&sgOpen()&&!SG.inn&&!calm&&!['arena','spire','siege'].includes(zoneId));if(!show){if(el)el.hidden=true;return;}
  if(!el){el=document.createElement('div');el.id='sgA';el.setAttribute('data-noi18n','');el.setAttribute('role','status');document.body.appendChild(el);
    el.addEventListener('click',ev=>{ev.stopPropagation();const b=ev.target.closest('button');if(!b)return;if(b.classList.contains('no')){SG.hide='pill';sgBar();}else if(b.classList.contains('pl')){SG.hide='';SG.shown=Date.now();sgBar();}else sgJoin();});}
  if(el.hidden||!el.dataset.k)SG.shown=Date.now();if(!SG.hide&&Date.now()-SG.shown>20000)SG.hide='pill';
  const n=SG.news,k=SG.hide||'card',ms=sgLeftMs(),t=n.k==='on'?sgT('Under way now','กำลังสู้กันอยู่'):`${sgT('Starts in','เริ่มใน')} ${sgClock(ms)}`;el.hidden=false;
  if(el.dataset.k!==k){el.dataset.k=k;el.className=k;el.innerHTML=k==='pill'?'<button type="button" class="pl">⚔ <b></b></button>':`<img src="${mobPicURL('warlord')}" alt=""><div class="g"><b>${sgT('Monsters attack!','มอนสเตอร์บุกเมือง!')}</b><span></span></div><button type="button" class="go">${sgT('Help','ไปช่วย')}</button><button type="button" class="no" aria-label="${sgT('Later','ไว้ก่อน')}">✕</button>`;}
  sgPlace(el,k);
  if(k==='pill'){const b=el.querySelector('b'),v=n.k==='on'||ms<=0?sgT('Attack!','เมืองถูกบุก'):`${sgT('Attack','บุกเมือง')} ${sgClock(ms)}`;if(b.textContent!==v)b.textContent=v;}
  else{const v=`${t} · ${n.n?sgT(`${n.n} ready`,`${n.k==='on'?'สู้อยู่':'พร้อมสู้แล้ว'} ${n.n} คน`):sgT('be the first','เป็นคนแรกที่ไปช่วย')}`,s=el.querySelector('span');if(s.textContent!==v)s.textContent=v;}}
/* (v2.3.815, player picture: it lay on the ride, sit and auto buttons of a phone held sideways) where the small button goes: sideways on the
   left, under the bars and the goal; upright on the right, under the gift button when that is out */
function sgPlace(el,k){let l='',r='',t='';if(k==='pill'&&document.body.classList.contains('touchui')){const low=ids=>{let b=0;for(const i of ids){const e=document.getElementById(i);if(e&&e.getClientRects().length){const q=e.getBoundingClientRect();if(q.bottom<innerHeight*.75)b=Math.max(b,q.bottom);}}return b;};
    if(innerWidth>innerHeight){const h=document.getElementById('hud');l=Math.round(h&&h.getClientRects().length?h.getBoundingClientRect().left:10)+'px';r='auto';t=Math.round(low(['hud','onlineBadge','goalChip','giftPill','buffs'])+6)+'px';}
    else{const b=low(['launchPill','giftPill','onlineBadge']);if(b+6>190)t=Math.round(b+6)+'px';}}
  if(el.style.left!==l)el.style.left=l;if(el.style.right!==r)el.style.right=r;if(el.style.top!==t)el.style.top=t;}
function sgJoin(){if(!P||P.dead||SG.wait&&Date.now()-SG.wait<4000)return;if(!ACC.token){addLog(sgT('Log in to defend the town.','ต้องล็อกอินก่อนถึงจะช่วยป้องกันเมืองได้'),'l-bad');return;}
  if(typeof TR!=='undefined'&&TR.vend){addLog(sgT('Close your shop first.','ปิดร้านของคุณก่อนนะ'),'l-bad');return;}SG.wait=Date.now();sfx('click');if(!sgSend('siegeJoin')){SG.wait=0;addLog(sgT('The game server is not connected yet.','ยังไม่ได้เชื่อมต่อเซิร์ฟเวอร์'),'l-bad');}}
// (v2.3.754) two body classes instead of body:has(...): that made the browser restyle the whole page on every HUD change (js: tests/slowphone.test.js)
function sgMarks(){const a=document.getElementById('sgA'),b=document.getElementById('bossBar'),c=document.body.classList;c.toggle('sgcard',!!(a&&!a.hidden&&a.classList.contains('card')));c.toggle('sgboss',!!(b&&!b.hidden&&c.contains('insiege')));}
setInterval(()=>{try{sgMarks();if(!running||!P)return;sgBar();sgMarks();if(SG.inn&&sgOn()){sgHud();sgDown();}}catch(e){}},500);

/* ---- the end: the list, and the chest ---- */
function sgEnd(m){const inn=SG.inn;SG.end=m;const got=[];for(const p of Array.isArray(m.items)?m.items:[])if(ITEMS[p.id]&&spGive(p,true))got.push([p.id,p.n||1]);
  if(!inn)return;SG.inn=false;setTimeout(()=>sgEndShow(m,got),m.win?1800:900);sfx(m.win?'fanfare':'death');}
function sgEndShow(m,got){document.getElementById('sgR')?.remove();const T=SG_TIER[m.tier],d=document.createElement('div');d.id='sgR';d.setAttribute('data-noi18n','');d.setAttribute('role','dialog');
  const row=(x,i,me)=>`<div class="r${me?' me':''}"><b>${i}. ${esc(x.n)}</b><em>${fmt(x.p)} ${sgT('pts','แต้ม')}</em></div>`,top=(m.top||[]).slice(0,m.rank>3?2:3),me={n:P?P.name:'',p:m.pts};
  d.innerHTML=`<div class="w"><h2>${m.win?sgT('The town is saved!','เมืองรอดแล้ว!'):sgT('The Heart has fallen','หัวใจเมืองแตกแล้ว')}</h2><div class="p">${m.win?sgT(`${m.n} defenders · Heart at ${Math.round(m.heart*100)}%`,`ป้องกันสำเร็จ ${m.n} คน · หัวใจเมืองเหลือ ${Math.round(m.heart*100)}%`):sgT('Next time bring a friend. Everyone who fought still gets a chest.','รอบหน้าชวนเพื่อนมาช่วยกัน คนที่สู้ยังได้หีบทุกคน')}</div>${top.map((x,i)=>row(x,i+1,i+1===m.rank)).join('')}${m.rank>3?row(me,m.rank,1):''}
    <div class="c">${['bronze','silver','gold'].map(k=>`<div class="${k}${k===m.tier?' on':''}"><img src="${itemIconURL(k==='gold'?'sigilbox':'gearbox')}" alt="">${sgT(SG_TIER[k][0],SG_TIER[k][1])}<br><small>${k==='bronze'?sgT('everyone','ทุกคนที่สู้'):fmt(SG_TIER[k][2])+' '+sgT('pts','แต้ม')}</small></div>`).join('')}</div>${m.win?'':`<div class="p">${sgT('Silver and gold chests need a win.','หีบเงินและหีบทองต้องป้องกันสำเร็จ')}</div>`}<button type="button">${got.length&&T?sgT('Open the '+T[0].toLowerCase(),'เปิด'+T[1]):sgT('Back to town','กลับเมือง')}</button></div>`;
  document.body.appendChild(d);d.addEventListener('pointerdown',e=>e.stopPropagation());d.querySelector('button').addEventListener('click',ev=>{ev.stopPropagation();d.remove();sgOut();if(got.length&&T&&typeof dcPop==='function')dcPop(got,false,m.tier==='gold',{name:sgT(T[0],T[1]),sub:sgT('Hearthvale thanks you','ชาว Hearthvale ขอบคุณ')});});}

/* ---- how it looks: night, fires on the roofs, the Heart over the fountain ---- */
function sgFires(){if(SG.fires&&SG.fires.z===Z)return SG.fires;const a=[];for(const b of Z.buildings)if(b.kind!=='fountain'&&b.h>1)a.push({x:(b.x+b.w*.3)*TILE,y:(b.y+b.h)*TILE,h:46,s:1.05,p:b.x},{x:(b.x+b.w)*TILE,y:(b.y+b.h*.5)*TILE,h:20,s:.75,p:b.y+2});
  for(const [x,y] of [[15.5,18.6],[25.2,18.9],[14.6,12.1],[25.6,11.8]])a.push({x:x*TILE,y:y*TILE,h:0,s:.6,p:x});a.z=Z;return SG.fires=a;}
const SG_FLAME=[[13,42,'rgba(255,92,24,.85)'],[9,30,'rgba(255,168,46,.95)'],[4.5,17,'rgba(255,244,190,.98)']];
function sgFlame(x,y,s,p){const f=Math.sin(now*9+p)*.12+Math.sin(now*17+p*2)*.07;ctx.save();ctx.translate(x,y);ctx.scale(s,s*(1+f));for(const [w,h,c] of SG_FLAME){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-w,0);ctx.quadraticCurveTo(-w*1.15,-h*.45,Math.sin(now*7+p)*4,-h);ctx.quadraticCurveTo(w*1.15,-h*.45,w,0);ctx.quadraticCurveTo(0,w*.55,-w,0);ctx.fill();}ctx.restore();}
let SG_GLOW=null;function sgGlow(){if(SG_GLOW)return SG_GLOW;const c=document.createElement('canvas');c.width=c.height=190;const g=c.getContext('2d'),G=g.createRadialGradient(95,95,6,95,95,92);G.addColorStop(0,'rgba(120,235,255,.6)');G.addColorStop(1,'rgba(80,180,255,0)');g.fillStyle=G;g.fillRect(0,0,190,190);return SG_GLOW=c;}
function sgHeart(){const hp=SG.hud?fin(SG.hud.h):1,c=proj(SG_HX*TILE,SG_HY*TILE),hit=SG.hitT&&now-SG.hitT<.18,x=c.x+(hit?Math.sin(now*70)*2.5:0),y=c.y-92+Math.sin(now*2)*4;
  ctx.save();ctx.globalAlpha=.35+.65*hp;ctx.drawImage(sgGlow(),x-95,y-95);ctx.globalAlpha=1;ctx.strokeStyle='#0f4a6a';ctx.lineWidth=2;ctx.lineJoin='round';
  const q=(p,f)=>{ctx.beginPath();p.forEach((v,i)=>i?ctx.lineTo(x+v[0],y+v[1]):ctx.moveTo(x+v[0],y+v[1]));ctx.closePath();ctx.fillStyle=f;ctx.fill();ctx.stroke();},low=hp<=.3;
  q([[0,-40],[-19,-10],[0,40]],hit?'#fff':low?'#f08a8a':'#5fd6f4');q([[0,-40],[19,-10],[0,40]],hit?'#ffd9d9':low?'#c04a5a':'#2a9ccc');q([[0,-40],[-19,-10],[0,-3],[19,-10]],low?'#ffe0dc':'#d4faff');
  if(hp<.75){ctx.strokeStyle='rgba(20,50,80,.8)';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-7,y-22);ctx.lineTo(x-2,y-8);ctx.lineTo(x-8,y+4);if(hp<.5){ctx.moveTo(x+9,y-14);ctx.lineTo(x+4,y+2);ctx.lineTo(x+7,y+14);}if(hp<.25){ctx.moveTo(x-2,y+6);ctx.lineTo(x+2,y+20);}ctx.stroke();}ctx.restore();}
{const _df=drawFx;drawFx=function(){const r=_df.apply(this,arguments);if(!sgOn())return r;try{sgHeart();for(const f of sgFires()){const p=proj(f.x,f.y),x=p.x-camX,y=p.y-camY;if(x>-60&&x<VW+60&&y>-60&&y<VH+110)sgFlame(p.x,p.y-f.h,f.s,f.p);}}catch(e){}return r;};}
// what is out of sight: a blue mark points to the Heart, a red one to the nearest monsters
function sgPoint(wx,wy,up,col,icon){const p=proj(wx,wy),x=p.x-camX,y=p.y-camY-up,L=30,T=Math.min(240,VH*.3),R=VW-30,B=VH-(VH>480?190:60);if(x>L-10&&x<R+10&&y>T-40&&y<VH-20)return;
  const cx=VW/2,cy=(T+B)/2,dx=x-cx,dy=y-cy,k=Math.min(dx?((dx>0?R:L)-cx)/dx:1e9,dy?((dy>0?B:T)-cy)/dy:1e9),a=Math.atan2(dy,dx),b=2.5*Math.sin(now*5);ctx.save();ctx.translate(cx+dx*k+Math.cos(a)*b,cy+dy*k+Math.sin(a)*b);
  ctx.fillStyle='rgba(16,8,16,.82)';ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,16,0,7);ctx.fill();ctx.stroke();ctx.save();ctx.rotate(a);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(27,0);ctx.lineTo(18,-7);ctx.lineTo(18,7);ctx.closePath();ctx.fill();ctx.restore();
  ctx.fillStyle=col;ctx.beginPath();if(icon==='h'){ctx.moveTo(0,-10);ctx.lineTo(6,-2);ctx.lineTo(0,10);ctx.lineTo(-6,-2);}else{ctx.moveTo(-8,-6);ctx.lineTo(-3,-3);ctx.lineTo(3,-3);ctx.lineTo(8,-6);ctx.lineTo(6,4);ctx.lineTo(0,8);ctx.lineTo(-6,4);}ctx.closePath();ctx.fill();ctx.restore();}
function sgPoints(){if(!SG.inn||!P)return;sgPoint(SG_HX*TILE,SG_HY*TILE,60,'#7fe4ff','h');if(!SG.hud||SG.hud.st!=='wave')return;let b=null,bd=1e9;for(const m of mobs){if(m.dead||m.x<0)continue;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<bd){bd=d;b=m;}}if(b)sgPoint(b.x,b.y,16,'#ff7a5a','m');}
// the night over the town (the region has no sky of its own: js/sky.js leaves "indoor" regions alone)
{const _ds=drawSky;drawSky=function(){const r=_ds.apply(this,arguments);if(!sgOn())return r;try{ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
    if(!SG.g||SG.gH!==VH){SG.gH=VH;const g=SG.g=ctx.createLinearGradient(0,0,0,VH);g.addColorStop(0,'rgba(74,12,26,.5)');g.addColorStop(.45,'rgba(34,12,48,.34)');g.addColorStop(1,'rgba(14,6,44,.6)');}ctx.fillStyle=SG.g;ctx.fillRect(0,0,VW,VH);
    for(let i=0;i<(window.LITE?8:22);i++){const x=(i*97+Math.sin(now+i)*24)%VW,y=VH-((now*(26+i%5*9)+i*61)%VH);ctx.fillStyle=`rgba(255,${130+i%4*30},50,${.35+.4*Math.sin(now*4+i)**2})`;ctx.fillRect(x,y,2.2,2.2);}sgPoints();ctx.restore();}catch(e){}return r;};}
setInterval(()=>{if(!SG.hud||!sgOn())return;const h=fin(SG.hud.h);if(SG.lastH!==undefined&&h<SG.lastH-.001)SG.hitT=now;SG.lastH=h;},200);

/* ---- the row on the Today board ---- */
{const _td=PANELS.today;PANELS.today=function(){let h=_td.apply(this,arguments);try{if(P.lv<SG_LV)return h;const at=sgNext(),on=sgOpen();
    const x=`<div class="row sgrow"><span class="tdic"><img src="${mobPicURL('warlord')}" alt=""></span><div class="grow"><div class="nm">${sgT('Monsters attack Hearthvale','มอนสเตอร์บุก Hearthvale')}</div><div class="ds">${on?(SG.news.k==='on'?sgT('Under way now!','กำลังสู้กันอยู่!'):sgT('Opens now, get ready!','เข้าไปเตรียมตัวได้เลย!')):sgT(`Next at ${sgHM(at)}. Defend the town together for a chest.`,`รอบถัดไป ${sgHM(at)} น. ช่วยกันป้องกันเมือง รับหีบทุกคน`)}</div></div>${on&&!SG.inn?`<button class="btn small" data-act="sgjoin">${sgT('Help','ไปช่วย')}</button>`:''}</div>`;
    const i=h.indexOf('class="row'),j=i<0?-1:h.lastIndexOf('<',i);h=j>=0?h.slice(0,j)+x+h.slice(j):h+x;}catch(e){}return h;};}
PANEL_ACTS.sgjoin=()=>{closePanel();sgJoin();};
{const st=document.createElement('style');st.textContent=`
#sgH{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 128px);transform:translateX(-50%);z-index:6;width:min(330px,calc(100vw - 24px));box-sizing:border-box;padding:7px 11px 8px 13px;border-radius:15px;background:linear-gradient(180deg,rgba(58,14,16,.94),rgba(24,8,14,.94));border:1.5px solid #e0683a;color:#fff;box-shadow:0 6px 20px rgba(0,0,0,.45);pointer-events:none}
#sgH[hidden],#sgA[hidden]{display:none}#sgH .t{display:flex;align-items:center;gap:10px;font-weight:800;font-size:15px}#sgH .t b{flex:1;color:#ffcf7a;font-size:17px;white-space:nowrap}#sgH .x.arm{background:#c8402e!important}#sgH .x{pointer-events:auto;min-width:48px;height:34px;padding:0 9px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.35);color:#fff;font:inherit;font-size:14px}
#sgH .hb{height:12px;border-radius:7px;background:rgba(0,0,0,.55);margin:5px 0 4px;overflow:hidden;border:1px solid rgba(255,255,255,.25)}#sgH .hb i{display:block;height:100%;background:linear-gradient(180deg,#8ff0ff,#2aa6d8);transition:width .3s}#sgH.low .hb i{background:linear-gradient(180deg,#ff9a8a,#d0303a)}#sgH .s{display:flex;justify-content:space-between;gap:8px;font-size:13px;color:#ffdcc4;white-space:nowrap}
body.insiege #bossBar{top:calc(env(safe-area-inset-top) + 227px)!important}body.insiege #zoneBanner{top:calc(env(safe-area-inset-top) + 240px)!important}body.insiege #target{top:calc(env(safe-area-inset-top) + 228px)!important}body.sgboss #target{display:none!important}body.sgcard #launchPill,body.sgcard #goalChip{display:none!important}body.insiege #qtrack,body.insiege #zoneCard,body.insiege #launchPill,body.insiege #goalChip{display:none!important}
#sgA{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 190px);transform:translateX(-50%);z-index:6;color:#fff}#sgA.card{width:min(360px,calc(100vw - 24px));box-sizing:border-box;display:flex;gap:9px;align-items:center;padding:10px;border-radius:17px;background:linear-gradient(180deg,rgba(74,18,18,.97),rgba(32,10,16,.97));border:2px solid #f08a4a;box-shadow:0 0 26px rgba(255,90,30,.4)}#sgA.card[hidden]{display:none}#sgA img{width:50px;height:50px;object-fit:contain;flex:none}#sgA .g{flex:1;min-width:0}#sgA .g b{font-size:16.5px;color:#ffd48a;display:block}#sgA .g span{font-size:13px;line-height:1.4;color:#ffe6d8;display:block}
#sgA button{font:inherit}#sgA .go{flex:none;min-height:46px;padding:0 14px;border-radius:13px;border:0;background:linear-gradient(180deg,#ffd76a,#e8952a);color:#3a1a08;font-weight:800;font-size:15px}#sgA .no{flex:none;width:34px;height:44px;border:0;background:none;color:#ffd0b8;font-size:15px;padding:0}#sgA.pill{left:auto;right:10px;transform:none;padding:0;border:0;border-radius:22px;background:none;box-shadow:none}#sgA .pl{min-height:44px;padding:0 13px;border-radius:22px;border:1.5px solid #f08a4a;background:linear-gradient(180deg,rgba(94,24,18,.96),rgba(42,12,16,.96));color:#ffe0b8;font-size:14px}
#sgR{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;overflow:auto;padding:12px;box-sizing:border-box;background:radial-gradient(circle at 50% 35%,rgba(255,150,60,.25),rgba(8,5,14,.86) 60%)}#sgR .w{width:min(350px,100%);margin:auto;box-sizing:border-box;padding:16px;border-radius:22px;background:linear-gradient(180deg,#3a2412,#1c110a);border:2px solid #e8b04a;color:#fff;text-align:center}#sgR h2{margin:0;font-size:24px;color:#ffdf8a}#sgR .p{color:#f0dcc0;font-size:14px;margin:4px 0 10px;line-height:1.45}
#sgR .r{display:flex;align-items:center;gap:10px;padding:8px 11px;border-radius:12px;background:rgba(0,0,0,.35);margin:6px 0;font-size:15px;text-align:left}#sgR .r.me{border:1.5px solid #ffcf5a;background:rgba(255,200,80,.13)}#sgR .r b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#sgR .r em{font-style:normal;color:#ffcf7a;font-weight:800}
#sgR .c{display:flex;gap:8px;margin:12px 0}#sgR .c div{flex:1;border-radius:14px;padding:8px 3px;background:rgba(0,0,0,.35);border:1.5px solid rgba(255,255,255,.14);font-size:13px;line-height:1.35;opacity:.6}#sgR .c small{font-size:12px;color:#e8d4b8}#sgR .c div.on{opacity:1;border-color:#ffcf5a;background:rgba(255,196,70,.17);color:#ffe6a0}#sgR .c img{width:44px;height:44px;display:block;margin:0 auto 3px}#sgR .c .silver img{filter:grayscale(1) brightness(1.35)}#sgR button{width:100%;min-height:50px;border-radius:14px;border:0;background:linear-gradient(180deg,#ffd76a,#e8952a);color:#3a1a08;font:inherit;font-weight:800;font-size:17px}
@media (max-height:480px){#sgH{top:6px;width:300px;padding:4px 9px 5px 11px}#sgH .x{height:30px}#sgA{top:56px}body.insiege #bossBar{top:92px!important}body.insiege #zoneBanner{top:96px!important}body.insiege #target{top:94px!important}#sgR .w{padding:10px 14px}#sgR .c{margin:8px 0}#sgR .r{margin:3px 0;padding:5px 10px}}
@media (max-height:480px) and (max-width:760px){#sgA.card{top:90px;left:calc(50% - 13px);width:270px;padding:7px 7px 7px 11px;gap:6px}#sgA img{display:none}#sgA .g b{font-size:14.5px}#sgA .g span{font-size:12px}#sgA .go{padding:0 11px}#sgA .no{width:28px}}
@media (min-width:900px) and (min-height:481px){#sgH{top:70px}#sgA{top:84px}#sgA.pill{right:auto;left:50%;transform:translateX(-50%)}body.insiege #bossBar{top:166px!important}body.insiege #zoneBanner{top:190px!important}body.insiege #target{top:170px!important}}`;document.head.appendChild(st);}

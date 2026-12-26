"use strict";
/* ================= guild war on every floor of Emberkeep (v2.3.678, owner request) =================
   The climb took longer than the fight. During a war:
     The way    the walls along the middle of floors 1-3 fall (js/keeptower.js TOWER_WAR); the maze is back when it ends.
     The flags  each of those floors has a flag in its middle square. A guild alone in its ring takes it: a few points a
                minute (server: FLAG_PTS), and whoever of that guild falls comes back at the stairs of the highest floor
                whose flag it holds; with no flag, at the foot of the tower. Rivals can fight on these floors.
     The help   an arrow at your feet leads to the flag, the stairs or the crystal, and the war bar shows who holds what.
   Points, flags and fights are the server's (routes/embervale/guildwar.js); an older server sends no flags (fl) and then
   everything stays as it was. */
const WF={path:null,at:-9,goal:null,late:0};
const wfWho=x=>x&&typeof x==='object'?{id:clean(x.id,40),name:clean(x.name,20),emblem:embOk(x.emblem)}:null;
function wfRead(fl){return Array.isArray(fl)&&fl.length===3?fl.map(f=>{const c=f&&wfWho(f.c);if(c)c.pct=clamp(fin(f.c.pct),0,100);return {h:wfWho(f&&f.h),c,x:!!(f&&f.x)};}):null;}
const wfOn=()=>!!(GW.war&&GW.war.fl);
const wfFloor=()=>wfOn()&&Z&&Z.D.tower||0;                       // 1-3 on a floor with a flag, else 0
const wfMineId=id=>!!(GD.g&&id===GD.g.id);
const wfCol=e=>!e?'#8d8798':e[1]===7?EMB_BGS[e[2]]:EMB_COLS[e[1]];

/* ---- the walls fall, and come back ---- */
function wfFree(e,r){const T=TILE,ok=(x,y)=>canStand(x,y,r);if(ok(e.x,e.y))return;const cx=Math.floor(e.x/T),cy=Math.floor(e.y/T);
  for(let d=1;d<9;d++){let b=null,bd=1e9;for(let y=cy-d;y<=cy+d;y++)for(let x=cx-d;x<=cx+d;x++){const px=(x+.5)*T,py=(y+.5)*T,q=Math.hypot(px-e.x,py-e.y);if(q<bd&&ok(px,py)){bd=q;b=[px,py];}}if(b){[e.x,e.y]=b;return;}}}
function wfWalls(on){if(TOWER_WAR.on===on)return;TOWER_WAR.on=on;const here=Z&&Z.D.tower;
  for(const id of ['keep1','keep2','keep3']){const z=zoneCache[id];if(!z)continue;delete zoneCache[id];if(typeof GK!=='undefined'&&GK.prev===z)GK.prev=null;try{gkRelease(z);}catch(e){}}
  WF.path=null;if(!here)return;Z=getZone(zoneId);P.path=[];wfFree(P,PR);for(const m of mobs)if(!m.dead)wfFree(m,Math.min(m.d.size*.6,11));NET.lastSent='';NET.sendT=0;
  if(on){shakeUntil=now+.5;sfx('slam');showBanner(wmL('The walls are down!','กำแพงเปิดแล้ว!'),wmL('The middle way is open until the war ends','ทางหลักเปิดจนกว่าจะจบวอร์'));}
  else addLog(wmL('The walls of the tower close again.','กำแพงของหอคอยปิดกลับเหมือนเดิม'),'l-sys');}
// a war that ran out without the server saying so (a lost connection) must not leave the walls open
setInterval(()=>{try{if(!running||!P)return;WF.late=wfOn()&&warLeft()<=0?WF.late+1:0;wfWalls(wfOn()&&WF.late<8);}catch(e){}},300);

/* ---- where the fallen come back ---- */
function wfHome(){if(!wfOn()||!GD.g)return 0;for(let f=3;f>0;f--){const h=GW.war.fl[f-1].h;if(h&&wfMineId(h.id))return f;}return 1;}
function wfRespawn(){const f=wfHome();if(!f)return false;const id='keep'+f;
  if(zoneId===id){const p=Z.portals[0];P.x=p.x+2.6*TILE;P.y=p.y;P.path=[];}else enterZone(id,f===1?'town':'keep'+(f-1));
  const held=f>1||GW.war.fl[0].h&&wfMineId(GW.war.fl[0].h.id);
  addLog(held?wmL(`You are back at your guild's flag floor: ${f}F.`,`กลับมาเกิดที่ชั้น ${f} ซึ่งกิลเราถือธงอยู่`):wmL('Your guild holds no flag: you are back at the foot of the tower.','กิลเรายังไม่มีธง จึงกลับมาเกิดที่ชั้น 1'),'l-sys');save();return true;}
// falling to a monster in the tower: a guild member may come back into the war instead of going home
{const _die=die;die=function(){const r=_die.apply(this,arguments);let b=document.getElementById('wfRevive');const can=P&&P.dead&&wfOn()&&GD.g&&(zoneId==='keep'||wfFloor());
  if(!b&&can){b=document.createElement('button');b.id='wfRevive';b.className='btn';b.type='button';const a=document.getElementById('reviveBtn');a.parentElement.insertBefore(b,a);
    b.addEventListener('click',()=>{if(!P||!P.dead)return;if(!wfOn()){document.getElementById('reviveBtn').click();return;}P.dead=false;S=computeStats();P.hp=Math.round(S.maxhp*.6);P.sp=Math.max(P.sp,Math.round(S.maxsp*.5));document.getElementById('death').hidden=true;wfRespawn();});}
  if(b){b.hidden=!can;if(can)b.textContent=wmL(`Back to the war (${wfHome()}F)`,`กลับเข้าวอร์ (ชั้น ${wfHome()})`);}return r;};}

/* ---- news ---- */
{const _ga=guildwarAttach;guildwarAttach=function(sock){const r=_ga.apply(this,arguments);
  sock.on('gwAnnounce',m=>{if(!m||m.k!=='flag')return;const f=clamp(Math.floor(fin(m.f)),1,3),n=clean(m.name,20),me=!!(GD.g&&GD.g.name===n);if(!me&&!GD.g&&!gwField())return;
    addLog(me?wmL(`⚑ Your guild has taken the flag of ${f}F! Fallen members come back there.`,`⚑ กิลเรายึดธงชั้น ${f} ได้แล้ว! คนที่ล้มจะเกิดที่ชั้นสูงสุดที่เราถือธง`):wmL(`⚑ ${n} has taken the flag of ${f}F.`,`⚑ กิล ${n} ยึดธงชั้น ${f} แล้ว`),me?'l-good':'l-rare');
    if(gwField())sfx(me?'rare':'ping');if(wfFloor()===f)fx.push({k:'ring',x:Z.flag.x,y:Z.flag.y,r:Z.flag.r,col:me?'#8ef0a0':'#ffb070',t0:now,dur:.8});});return r;};}

/* ---- the war bar: a square for every floor ---- */
{const _gb=gwBar;gwBar=function(){_gb();const el=document.getElementById('gwBar');if(!el)return;const on=!el.hidden&&wfOn()&&gwField();el.classList.toggle('wfBar',on);document.body.classList.toggle('wfWar',on);if(!on)return;
  const W=GW.war,F=zoneId==='keep'?4:wfFloor(),rows=[...W.fl,{h:W.holder,c:W.capture,x:W.contested}],o=rows[F-1],who=x=>`<b class="${wfMineId(x.id)?'me':''}">${esc(x.name)}</b>`;
  const thing=F===4?wmL('the crystal','คริสตัล'):wmL('the flag','ธง');
  const say=o.x?`<span class="hot">${wmL('Contested!','กำลังแย่งกัน!')}</span>`:o.c?`${wmL(`${who(o.c)} taking ${thing}`,`${who(o.c)} กำลังยึด${thing}`)} <i style="--p:${o.c.pct}%"></i>`:o.h?wmL(`${who(o.h)} holds ${thing}`,`${who(o.h)} ถือ${thing}อยู่`):wmL(`Nobody holds ${thing}`,`${thing}ยังว่างอยู่`);
  el.innerHTML=`<span class="t" data-noi18n>⚔ <em>${wmL('Guild war','กิลวอร์')} </em>${mmss(warLeft())}</span><span class="wfs">${rows.map((r,i)=>`<span class="wff${i+1===F?' on':''}${r.x||r.c?' hot':''}${r.h&&wfMineId(r.h.id)?' mine':''}" style="--c:${wfCol(r.h&&r.h.emblem)}"><u>${i===3?'◆':'⚑'}${i+1}</u><s>${r.h?esc(r.h.name):'–'}</s></span>`).join('')}</span><span class="wfn" data-noi18n>${say}</span>`+
    (W.top.length?`<span class="top">${W.top.slice(0,3).map(x=>`${esc(x.name)} ${x.pts}`).join(' · ')}</span>`:'');};}

/* ---- the arrow ---- */
function wfGoal(){if(!wfOn()||!P||P.dead||!gwField())return null;const W=GW.war;
  if(zoneId==='keep')return {x:(KEEP_C[0]+.5)*TILE,y:(KEEP_C[1]+.5)*TILE,near:KEEP_R*TILE,k:'crystal'};
  const f=W.fl[wfFloor()-1],F=Z.flag;if(!F)return null;
  if(GD.g&&(!f.h||!wfMineId(f.h.id)||f.x||f.c))return {x:F.x,y:F.y,near:F.r,k:'flag'};
  const w=wfFloor()===3&&gtWarden();if(w&&!w.dead&&!w.dying&&!gtOpen())return {x:w.x,y:w.y,near:150,k:'warden'};
  const p=Z.portals[1];return {x:p.x,y:p.y,near:70,k:'stairs'};}
function wfAim(g){const f=v=>Math.floor(v/TILE);if(now-WF.at>.6||!WF.goal||WF.goal.k!==g.k){WF.at=now;WF.goal=g;WF.path=findPath(f(P.x),f(P.y),f(g.x),f(g.y))||null;}
  if(WF.path)for(const q of WF.path)if(Math.hypot(q.x-P.x,q.y-P.y)>110)return q;return g;}
function wfArrow(){const g=wfGoal();if(!g||Math.hypot(g.x-P.x,g.y-P.y)<g.near)return;const a=wfAim(g),p=proj(P.x,P.y),q=proj(a.x,a.y),an=Math.atan2((q.y-p.y)*2,q.x-p.x),c=g.k==='warden'?'#ff9a6a':g.k==='stairs'?'#ffe08a':'#8fe0ff',b=Math.sin(now*5)*3;
  // it lies on the ground round the hero's feet: a circle squeezed to half its height
  ctx.save();ctx.translate(p.x,p.y);ctx.scale(1,.5);ctx.rotate(an);ctx.translate(74+b,0);ctx.lineJoin='round';
  for(const [w,s] of [[7,'rgba(12,10,20,.75)'],[0,c]]){ctx.beginPath();ctx.moveTo(22,0);ctx.lineTo(-6,-17);ctx.lineTo(0,0);ctx.lineTo(-6,17);ctx.closePath();if(w){ctx.strokeStyle=s;ctx.lineWidth=w;ctx.stroke();}else{ctx.fillStyle=s;ctx.fill();}}ctx.restore();}
{const _df=drawFx;drawFx=function(){const r=_df.apply(this,arguments);try{wfArrow();}catch(e){}return r;};}

/* ---- the flag and its ring ---- */
{const _do=drawObj;drawObj=function(o){if(!o||o.kind!=='wfflag')return _do.apply(this,arguments);
  const f=wfFloor()&&GW.war.fl[wfFloor()-1]||{},p=proj(o.x,o.y),x=p.x,y=p.y,r=TOWER_FLAG_R*TILE,rx=r*ISO*1.41,ry=r*ISO*.71,col=f.h?wfCol(f.h.emblem):'#cfc8da';ctx.save();
  ctx.fillStyle=rgba(f.h?col:'#ffffff',.08);ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fill();ctx.strokeStyle=f.x?'#ff6a5a':col;ctx.globalAlpha=.65+.2*Math.sin(now*(f.x?9:3));ctx.lineWidth=3;ctx.setLineDash([10,8]);ctx.lineDashOffset=-now*20;ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
  if(f.c&&!f.x){ctx.strokeStyle=wfCol(f.c.emblem);ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,-1.571,-1.571+6.283*f.c.pct/100);ctx.stroke();}
  // a stone foot, a tall pole, the holder's banner (plain while nobody holds it)
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x,y+2,24,11,0,0,7);ctx.fill();ctx.lineJoin='round';ctx.strokeStyle='#17131c';ctx.lineWidth=2;
  for(const [w,h,b,c] of [[20,8,0,'#5e5866'],[13,7,7,'#7c7588']]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-w,y-b);ctx.lineTo(x-w,y-b-h);ctx.ellipse(x,y-b-h,w,w*.45,0,Math.PI,0,true);ctx.lineTo(x+w,y-b);ctx.ellipse(x,y-b,w,w*.45,0,0,Math.PI);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='rgba(255,255,255,.12)';ctx.beginPath();ctx.ellipse(x,y-b-h,w-1,w*.45-1,0,0,7);ctx.fill();}
  const t=y-112,wv=k=>Math.sin(now*2.4+k)*3;ctx.lineCap='round';ctx.strokeStyle='#17131c';ctx.lineWidth=6.5;ctx.beginPath();ctx.moveTo(x,y-14);ctx.lineTo(x,t);ctx.stroke();ctx.strokeStyle='#c9a24a';ctx.lineWidth=3.4;ctx.stroke();ctx.fillStyle='#ffe08a';ctx.strokeStyle='#17131c';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,t-3,5,0,7);ctx.fill();ctx.stroke();
  const em=f.h&&f.h.emblem;ctx.fillStyle=em?EMB_BGS[em[2]]:'#a9a2b6';ctx.beginPath();ctx.moveTo(x+2,t+5);ctx.bezierCurveTo(x+18,t+5+wv(0),x+32,t+3+wv(1),x+50,t+8+wv(2));ctx.lineTo(x+41,t+24+wv(2));ctx.lineTo(x+50,t+42+wv(2));ctx.bezierCurveTo(x+32,t+38+wv(1),x+18,t+42+wv(0),x+2,t+40);ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle='rgba(255,226,150,.7)';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x+4,t+9);ctx.bezierCurveTo(x+18,t+9+wv(0),x+32,t+7+wv(1),x+45,t+12+wv(2));ctx.stroke();
  if(em)drawEmblem(ctx,em,x+22,t+23+wv(1)*.6,25);ctx.restore();if(f.h)label(f.h.name,x,t-16,col==='#8d8798'?'#fff':col,13);};}

/* ---- the herald explains it ---- */
{const _pk=PANELS.keep;PANELS.keep=()=>{let h=_pk();const th=wmTh(),W=GW.war,rows=[[3,20],[2,15],[1,10]],how=`<div class="wfhow" data-noi18n><b>${th?'ในวอร์':'In the war'}</b><ul><li>${th?'กำแพงตรงกลางชั้น 1–3 เปิด เดินตรงถึงบันไดได้เลย':'The walls along the middle of floors 1–3 are down: walk straight to the stairs'}</li><li>${th?'ยืนข้างธงกลางชั้น 10 วินาทีเพื่อยึด':'Stand by a floor’s flag for 10 seconds to take it'}: ${rows.slice().reverse().map(([f,p])=>`${th?'ชั้น ':''}${f}${th?'':'F'} = ${p}`).join(' · ')} ${th?'แต้มต่อนาที (คริสตัล = 60)':'points a minute (the crystal = 60)'}</li><li>${th?'ล้มแล้วเกิดที่ชั้นสูงสุดที่กิลถือธง ถ้าไม่มีธงเกิดชั้น 1':'If you fall you come back on the highest floor whose flag your guild holds, or on 1F'}</li><li>${th?'สู้กับกิลอื่นได้ทุกชั้น':'Rival guilds can fight on every floor'}</li></ul></div>`;
  h=h.replace('<div class="gttower">',how+'<div class="gttower">');
  if(wfOn())for(let f=1;f<4;f++){const x=W.fl[f-1];h=h.replace(new RegExp(`(<div class="gtf[^"]*"><b>${f}</b><span>)`),`$1<em class="wfo" data-noi18n>⚑ ${x.h?esc(x.h.name):th?'ธงว่าง':'flag free'}</em> `);}
  return h;};}
{const st=document.createElement('style');st.textContent=`body.wfWar :is(#giftPill,#launchPill,#backPill){display:none!important}#gwBar.wfBar{gap:4px 10px;max-width:min(94vw,430px);box-sizing:border-box}body.touchui #gwBar.wfBar:not(.gwTop){width:min(94vw,400px)}#gwBar.wfBar em{font-style:normal}body.touchui #gwBar.wfBar em{display:none}body.touchui #gwBar.wfBar .wfs{order:-1}body.touchui #gwBar.wfBar.gwTop{justify-content:center;top:3px!important;padding:3px 7px;gap:2px 8px;max-width:310px!important}body.touchui #gwBar.wfBar.gwTop .top{display:none}#gwBar .wfs{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;flex:1 1 100%}
#gwBar .wff{display:flex;align-items:center;gap:4px;min-width:0;padding:2px 5px;border-radius:6px;background:rgba(0,0,0,.34);border:1.5px solid transparent;border-left:4px solid var(--c)}#gwBar .wff u{text-decoration:none;font-weight:800;color:#ffe6b0;flex:none}#gwBar .wff s{text-decoration:none;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}
#gwBar .wff.on{background:rgba(255,215,106,.2);border-color:#ffd76a;border-left-color:var(--c)}#gwBar .wff.mine s{color:#a8f0a0}#gwBar .wff.hot u{color:#ff8a6a;animation:wfHot .8s steps(2) infinite}@keyframes wfHot{50%{opacity:.35}}
.wfhow{margin:8px 0;padding:8px 12px;border-radius:10px;background:rgba(255,170,60,.12);border:1px solid rgba(255,200,90,.35);font-size:13px;line-height:1.5}.wfhow ul{margin:4px 0 0;padding-left:18px}.wfo{font-style:normal;font-weight:700;color:#ffd76a}#wfRevive{margin:0 8px 8px 0}#wfRevive[hidden]{display:none}
@media (prefers-reduced-motion:reduce){#gwBar .wff.hot u{animation:none}}`;document.head.appendChild(st);}

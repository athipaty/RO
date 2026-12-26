"use strict";
/* ================= climbing Emberkeep: the shut stairs, the winners' hall, the Warden's looks (v2.3.672) =================
   The floors are in js/keeptower.js; the war itself (crystal, points, fights) is still js/guildwar.js.
     The war    everyone starts at 1F, the holders too: when a war begins the hall empties to the foot of the tower.
     The gate   the stairs from 3F to the top open while the Gate Warden is down, for any guild that is quick enough.
     The hall   after the war the top floor belongs to the winners: their banners, a fire to rest by (full HP and SP)
                and a guild chest each member can open once a day. The Keep Herald takes them straight up; others find
                the stairs shut. With no owner the hall is open to whoever beats the Warden.
   P.gtChest = the day (Thailand time) this hero last opened the guild chest. */
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('gtChest');
function gtTh(){return typeof LANG!=='undefined'&&LANG==='th';}
const GTW={bad:0,said:-9,wasDown:null};
const gtFloor=()=>zoneId==='keep'?4:Z&&Z.D.tower||0;
const gtWarden=()=>zoneId==='keep3'?mobs.find(m=>m.d.id==='gatewarden'):null;
const gtDown=()=>{const w=gtWarden();return !!w&&(!!w.dead||!!w.dying);};
const gtHall=()=>!GW.war&&!!GW.owner;            // the winners' hall: nobody else may come up
const gtMayTop=()=>!gtHall()||gwMine();
const gtOpen=()=>gtHall()?gwMine():gtDown();     // the stairs on 3F, right now
function gtSay(en,th,cls){const t=gtTh()?th:en;addLog(t,cls||'l-rare');return t;}
{const _ez=enterZone;enterZone=function(id,from){
  if(id==='keep'&&from==='keep3'&&P&&!gtOpen()){P.portalLock=now+1.2;P.path=[];
    if(now-GTW.said>4){GTW.said=now;if(gtHall())gtSay(`The stairs are shut: the top floor is the hall of ${GW.owner.name} until the next war.`,`บันไดปิดอยู่: ชั้นบนสุดเป็นห้องของกิล ${GW.owner.name} จนถึงวอร์ครั้งหน้า`,'l-bad');
      else gtSay('The stairs are shut while the Gate Warden stands. Bring it down!','บันไดปิดอยู่ตราบที่ผู้พิทักษ์ประตูยังยืนอยู่ ล้มมันให้ได้!','l-bad');sfx('hurt');}
    return;}
  // no short cut past the climb: a jump to the top (or, in a war, to any floor) starts at the foot of the tower.
  // Loading a saved hero (nothing known about the war yet) and the herald's own way up are left alone.
  if(running&&P&&GW.infoAt&&!from&&(id==='keep'&&!(gtHall()&&gwMine())||GW.war&&ZONES[id]&&ZONES[id].tower>1)){id='keep1';from='town';}
  GTW.wasDown=null;GTW.bad=0;return _ez.call(this,id,from);};}
// the Waystone Shard, a Kinship Charm or a Kindred Bond cannot carry anyone past the first floor (and are not used up trying)
const gtHigh=id=>id==='keep'||!!(ZONES[id]&&ZONES[id].tower>1);
{const no=()=>{closePanel();gtSay('Emberkeep has to be climbed: nothing can carry you past its first floor.','เอมเบอร์คีปต้องปีนขึ้นเอง ไม่มีอะไรพาข้ามชั้นแรกไปได้','l-bad');};
  const _w=PANEL_ACTS.waygo;PANEL_ACTS.waygo=function(id){if(gtHigh(id))return no();return _w.apply(this,arguments);};
  const _k=PANEL_ACTS.kingo;PANEL_ACTS.kingo=function(peer){const o=NET.others.get(peer);if(o&&o.z!==zoneId&&gtHigh(o.z))return no();return _k.apply(this,arguments);};
  const _b=bondCall;bondCall=function(){const o=partnerHere();if(o&&o.z!==zoneId&&gtHigh(o.z))return no();return _b.apply(this,arguments);};}
// the herald: to the foot of the tower; the winners straight up to their hall while there is no war
PANEL_ACTS.gwgo=()=>{if(typeof AR!=='undefined'&&AR.match){addLog('Finish your arena match first.','l-bad');return;}closePanel();if(gtHall()&&gwMine())enterZone('keep');else enterZone('keep1','town');save();};
PANEL_ACTS.gwhome=()=>{closePanel();enterZone('town','keep');save();};
// a war begins: the hall empties. (Only on the announcement: joining in the middle of a war moves nobody.)
{const _ga=guildwarAttach;guildwarAttach=function(sock){const r=_ga.apply(this,arguments);
  sock.on('gwAnnounce',m=>{if(!m||!P)return;if(m.k==='start'&&zoneId==='keep'){enterZone('keep1','town');gtSay('The war begins at the foot of the tower. Climb!','สงครามเริ่มที่เชิงหอคอย ปีนขึ้นไปเลย!');save();}});return r;};}
setInterval(()=>{try{if(!P||!running)return;
  // someone else's hall: a few seconds to leave (guild and owner arrive from the server a moment after the hero does)
  if(zoneId==='keep'&&GW.infoAt&&!gtMayTop()){if(++GTW.bad===2)gtSay(`${GW.owner.name} holds this hall now. You are being shown out.`,`ห้องนี้เป็นของกิล ${GW.owner.name} แล้ว กำลังพาคุณลงไป`);if(GTW.bad>=8){enterZone('keep1','town');save();}}else GTW.bad=0;
  // the Warden falls, or rises
  if(zoneId==='keep3'){const d=gtDown();if(GTW.wasDown!==null&&d!==GTW.wasDown&&!gtHall()){const top=gtTh()?(d?'บันไดเปิดแล้ว!':'บันไดปิดแล้ว'):(d?'The stairs are open!':'The stairs shut');
      if(d){gtSay('The Gate Warden is down: the stairs to the crystal are open for two minutes!','ผู้พิทักษ์ประตูล้มแล้ว บันไดขึ้นไปหาคริสตัลเปิดอยู่ 2 นาที!');sfx('rare');}else gtSay('The Gate Warden rises again and the stairs shut.','ผู้พิทักษ์ประตูลุกขึ้นอีกครั้ง บันไดปิดแล้ว');floatT(P.x,P.y-60,top,d?'#ffd76a':'#ff8a6a',16);}GTW.wasDown=d;}
}catch(e){}},1000);

/* ---- the hall: a fire and a chest ---- */
const gtIn=()=>zoneId==='keep'&&gtHall()&&gwMine();
PANEL_ACTS.gtrest=()=>{if(!gtIn()||P.dead)return;P.hp=S.maxhp;P.sp=S.maxsp;closePanel();sfx('heal');fx.push({k:'ring',x:P.x,y:P.y,r:34,col:'#ffb05a',t0:now,dur:.7});gtSay('You rest by the fire: HP and SP are full.','คุณพักข้างกองไฟ HP และ SP เต็มแล้ว','l-good');};
PANEL_ACTS.gtchest=()=>{if(!gtIn()||P.dead||P.gtChest>=THDAY())return;P.gtChest=THDAY();const g=P.lv*100,got=[['emberore',1],['glintstone',1]];P.gold+=g;for(const [i,n] of got)giveItem(i,n);
  gtSay(`Guild chest: ${fmt(g)} gold, ${ITEMS.emberore.name} ×1, ${ITEMS.glintstone.name} ×1`,`หีบกิล: ${fmt(g)} โกลด์, ${ITEMS.emberore.name} ×1, ${ITEMS.glintstone.name} ×1`);
  if(!dcPop(got,false,false,{name:gtTh()?'หีบกิล':'Guild chest',sub:`+ ${fmt(g)} ${gtTh()?'โกลด์':'gold'}`}))sfx('fanfare');refreshPanel();save(true);};
/* ---- the herald's window: the tower at a glance ---- */
{const _pk=PANELS.keep;PANELS.keep=()=>{let h=_pk();const th=gtTh(),f=gtFloor(),W=GW.war,mine=gwMine(),
    rows=[[4,W?(th?'คริสตัลเอมเบอร์: กิลแย่งยึดกันที่นี่':'The Ember Crystal: guilds fight for it here'):GW.owner?(th?`ห้องของกิล ${esc(GW.owner.name)}`:`The hall of ${esc(GW.owner.name)}`):(th?'ห้องคริสตัล ยังไม่มีเจ้าของ':'The crystal room, no owner yet')],
      [3,th?'ผู้พิทักษ์ประตู Lv 48: ต้องล้มก่อน บันไดจึงเปิด 2 นาที':'The Gate Warden, Lv 48: bring it down and the stairs open for 2 minutes'],[2,th?'มอนสเตอร์ Lv 42–50':'Monsters, Lv 42–50'],[1,th?'มอนสเตอร์ Lv 34–38':'Monsters, Lv 34–38']];
  const t=`<div class="gttower">${rows.map(([n,s])=>`<div class="gtf${n===f?' here':''}${n===4?' top':''}"><b>${n}</b><span>${s}${n===f?` <i>${th?'คุณอยู่ที่นี่':'you are here'}</i>`:''}</span></div>`).join('')}</div>`;
  h=h.replace('<div class="arbox">',t+'<div class="arbox">');
  if(mine&&!W){const got=P.gtChest>=THDAY();h+=`<h3>${th?'ห้องของกิล':'Your guild hall'}</h3>`+(zoneId==='keep'?`<div class="row"><div class="grow"><div class="nm">${th?'หีบกิล (วันละครั้ง)':'Guild chest (once a day)'}</div><div class="ds">${fmt(P.lv*100)} ${th?'โกลด์':'gold'} · ${ITEMS.emberore.name} ×1 · ${ITEMS.glintstone.name} ×1</div></div><button class="btn small" data-act="gtchest" ${got?'disabled':''}>${got?(th?'เปิดแล้ว':'Opened'):(th?'เปิด':'Open')}</button></div>`+
      `<div class="row"><div class="grow"><div class="nm">${th?'พักข้างกองไฟ':'Rest by the fire'}</div><div class="ds">${th?'HP และ SP เต็ม':'Full HP and SP'}</div></div><button class="btn small" data-act="gtrest">${th?'พัก':'Rest'}</button></div>`
      :`<div class="sub">${th?'ผู้ประกาศพาคุณขึ้นห้องกิลได้ทันที มีหีบกิลวันละครั้งและกองไฟให้พัก':'The herald takes you straight up: a guild chest once a day and a fire to rest by.'}</div>`);}
  if(f&&f<4)h=h.replace(/<button class="btn small" data-act="gwgo">[^<]*<\/button>/,`<button class="btn small" data-act="gwhome">${th?'กลับ Hearthvale':'Back to Hearthvale'}</button>`+(mine&&!W?`<button class="btn small" data-act="gwgo">${th?'ขึ้นห้องกิล':'Up to the hall'}</button>`:''));
  return h;};}

/* ---- the top floor's furniture, and the gate on 3F ---- */
/* (v2.3.678) done each time the region is painted: groundkeeper.js drops the pictures of regions you left and paints them
   again (with new objects) when you return, and then the low walls, the gate, the chest and the fire were gone */
{const _rz=renderZone;renderZone=function(z){const r=_rz.apply(this,arguments),id=['keep','keep1','keep2','keep3'].find(k=>ZONES[k]===z.D);
  if(id){const T=TILE,put=(x,y,kind,o)=>z.objs.push({x:x*T,y:y*T,kind,v:0,sc:1,...o});
    if(id==='keep'){for(const [x,y] of [[17.5,7.6],[27.5,7.6],[10.6,12.5],[10.6,22.5]])put(x,y,'gtflag');put(30.5,9.5,'gtfire');put(12.6,9.2,'gtchest');}
    if(id==='keep'&&z.npcs&&!z.npcs.some(n=>n.name==='Hall Steward Maud')){z.npcs.push({name:'Hall Steward Maud',role:'keep',col:'#7a3a2a',hair:'#d8c8a8',x:14.6*T,y:12.2*T});}
    if(id==='keep3'){const p=z.portals.find(p=>p.to==='keep');if(p)put(p.x/T-.9,p.y/T,'gtgate');}
    // the maze: low walls inside so heroes stay in sight, tall pillars only round the outside; a torch on some corners
    if(z.D.tower)for(const o of z.objs)if(o.kind==='pillar'){const x=Math.floor(o.x/T),y=Math.floor(o.y/T);if(z.outer(x,y))continue;
      o.kind=(x-3)%5===0&&(y-3)%5===0?((x*7+y*3)%4===0?'gttorch':'gtpost'):'gtwall';o.sc=1;const W=v=>v===4;o.hl=o.kind==='gtwall'&&W(z.t[(y+1)*z.w+x]);o.hr=o.kind==='gtwall'&&W(z.t[y*z.w+x+1]);} // a side with a wall against it is never seen: not drawn
    if(z.flag)put(z.flag.x/T,z.flag.y/T,'wfflag'); // a war map (js/warfloors.js)
   }
  return r;};}
 for(const id of ['keep','keep1','keep2','keep3'])if(zoneCache[id])renderZone(zoneCache[id],null);
function gtFlame(x,y,s,ph){const t=now*7+ph;for(const [c,k] of [['rgba(255,110,30,.85)',1],['rgba(255,190,70,.95)',.66],['#fff2c0',.34]]){const w=5*s*k,h=(15+Math.sin(t)*2.5+Math.sin(t*1.7)*1.5)*s*k,sw=Math.sin(t*.8)*2*s*k;
    ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x-w*1.1,y-h*.5,x+sw,y-h);ctx.quadraticCurveTo(x+w*1.1,y-h*.5,x+w,y);ctx.quadraticCurveTo(x,y+w*.6,x-w,y);ctx.fill();}}
function gtGlow(x,y,r,c){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(255,120,40,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();}
{const _do=drawObj;drawObj=function(o){if(!o||typeof o.kind!=='string'||!o.kind.startsWith('gt'))return _do.apply(this,arguments);
  const p=proj(o.x,o.y),x=p.x,y=p.y,sh=(w,h)=>{ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,7);ctx.fill();},hall=GW.owner;ctx.save();ctx.lineJoin='round';
  if(o.kind==='gtwall'||o.kind==='gtpost'||o.kind==='gttorch'){const h=o.kind==='gtwall'?17:26,X=TILE*ISO,Y=X/2; // one block of wall, exactly a tile wide
    if(!o.hl){ctx.fillStyle='#37323e';ctx.beginPath();ctx.moveTo(x-X,y);ctx.lineTo(x,y+Y);ctx.lineTo(x,y+Y-h);ctx.lineTo(x-X,y-h);ctx.closePath();ctx.fill();}
    if(!o.hr){ctx.fillStyle='#2a2631';ctx.beginPath();ctx.moveTo(x+X,y);ctx.lineTo(x,y+Y);ctx.lineTo(x,y+Y-h);ctx.lineTo(x+X,y-h);ctx.closePath();ctx.fill();}
    ctx.fillStyle=o.kind==='gtwall'?'#6a6474':'#7c7588';ctx.beginPath();ctx.moveTo(x-X,y-h);ctx.lineTo(x,y-Y-h);ctx.lineTo(x+X,y-h);ctx.lineTo(x,y+Y-h);ctx.closePath();ctx.fill();
    ctx.strokeStyle='rgba(12,10,16,.35)';ctx.lineWidth=1;ctx.beginPath();if(!o.hl){ctx.moveTo(x-X,y-h/2);ctx.lineTo(x,y+Y-h/2);}if(!o.hr){ctx.moveTo(x,y+Y-h/2);ctx.lineTo(x+X,y-h/2);}ctx.stroke();
    if(o.kind==='gttorch'){gtGlow(x,y-h-10,32,'rgba(255,150,60,.35)');ctx.fillStyle='#3a3038';ctx.beginPath();ctx.ellipse(x,y-h-2,8,4.5,0,0,7);ctx.fill();gtFlame(x,y-h-2,1,o.x);}}
  else if(o.kind==='gtfire'){gtGlow(x,y-10,58,'rgba(255,140,50,.4)');sh(24,11);for(let i=0;i<9;i++){const a=i*.698;ctx.fillStyle=i%2?'#6e6874':'#57525e';ctx.beginPath();ctx.ellipse(x+Math.cos(a)*19,y+Math.sin(a)*9,5.5,4,0,0,7);ctx.fill();}
    ctx.strokeStyle='#5a3a22';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-11,y+1);ctx.lineTo(x+9,y-6);ctx.moveTo(x+11,y+1);ctx.lineTo(x-9,y-6);ctx.stroke();gtFlame(x-5,y-3,1.1,1);gtFlame(x+5,y-3,1.15,3);gtFlame(x,y-3,1.7,5);}
  else if(o.kind==='gtchest'){sh(20,8);const ready=typeof gwMine==='function'&&gwMine()&&!GW.war&&!(P.gtChest>=THDAY());if(ready)gtGlow(x,y-14,34,`rgba(255,205,90,${.3+.12*Math.sin(now*3)})`);
    ctx.fillStyle='#6a4326';ctx.strokeStyle='#1e120a';ctx.lineWidth=1.6;ctx.beginPath();ctx.rect(x-17,y-15,34,15);ctx.fill();ctx.stroke();ctx.fillStyle='#8a5a32';ctx.beginPath();ctx.moveTo(x-17,y-15);ctx.quadraticCurveTo(x-17,y-27,x,y-27);ctx.quadraticCurveTo(x+17,y-27,x+17,y-15);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='#e0b050';ctx.fillRect(x-12,y-26,4,26);ctx.fillRect(x+8,y-26,4,26);ctx.beginPath();ctx.rect(x-4,y-18,8,9);ctx.fill();ctx.stroke();}
  else if(o.kind==='gtflag'){sh(9,4);ctx.strokeStyle='#1e1a22';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-78);ctx.stroke();ctx.strokeStyle='#b8923e';ctx.lineWidth=2.6;ctx.stroke();ctx.fillStyle='#f0cc60';ctx.beginPath();ctx.arc(x,y-80,4,0,7);ctx.fill();
    const em=hall&&hall.emblem,bg=em&&typeof EMB_BGS!=='undefined'?EMB_BGS[em[2]]:'#4a3038',w=Math.sin(now*1.6+o.x)*2.2;ctx.fillStyle=bg;ctx.strokeStyle='#1a1216';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-14,y-73);ctx.lineTo(x+14,y-73);ctx.quadraticCurveTo(x+14+w,y-50,x+13+w,y-31);ctx.lineTo(x+w,y-23);ctx.lineTo(x-13+w,y-31);ctx.quadraticCurveTo(x-14+w,y-50,x-14,y-73);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle='#e0b850';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(x-15,y-73);ctx.lineTo(x+15,y-73);ctx.stroke();if(em)drawEmblem(ctx,em,x+w*.5,y-52,20);}
  else if(o.kind==='gtgate'){const open=gtOpen();ctx.translate(x,y);const c=open?'#ffd76a':'#ff6a3a',X=22,Y=11; // the arch stands across the way, facing west
    const A=[-X,-Y],B=[X,Y];for(const [a,b] of [A,B]){ctx.fillStyle='#2a2630';ctx.fillRect(a-7,b-62,14,64);ctx.fillStyle='#5e5866';ctx.fillRect(a-5,b-60,10,60);ctx.fillStyle='#8a8494';ctx.fillRect(a-7,b-66,14,6);}
    ctx.strokeStyle='#2a2630';ctx.lineWidth=11;ctx.beginPath();ctx.moveTo(A[0],A[1]-62);ctx.quadraticCurveTo(0,-88,B[0],B[1]-62);ctx.stroke();ctx.strokeStyle='#6e6878';ctx.lineWidth=7;ctx.stroke();
    if(!open){ctx.strokeStyle='#17141c';ctx.lineWidth=3.4;for(let i=1;i<6;i++){const k=i/6,a=A[0]+(B[0]-A[0])*k,b=A[1]+(B[1]-A[1])*k;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(a,b-60-Math.sin(k*3.14)*10);ctx.stroke();}for(const h of [16,36]){ctx.beginPath();ctx.moveTo(A[0],A[1]-h);ctx.lineTo(B[0],B[1]-h);ctx.stroke();}}
    ctx.globalAlpha=.75+.25*Math.sin(now*3);gtGlow(0,-76,16,open?'rgba(255,215,106,.9)':'rgba(255,90,50,.9)');ctx.globalAlpha=1;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,-84);ctx.lineTo(5,-76);ctx.lineTo(0,-68);ctx.lineTo(-5,-76);ctx.closePath();ctx.fill();}
  ctx.restore();};}
/* ---- the Gate Warden: a knight of black iron with a furnace in its chest ---- */
if(typeof BOSS3D!=='undefined'&&BOSS3D.fallenpaladin){const F=BOSS3D.fallenpaladin;
  BOSS3D.gatewarden={...F,OL:'#140c0a',S:{...F.S,cw:10,torso:14,ch:7.5,arm:5.4,fist:3.8,pad:6,thigh:6,legB:5},L:{body:'#4a4048',dark:'#2a2228',head:'#5a4e54',pad:'#7a4a2a',fist:'#3a3036',cape:'#7a2418'},
    weapon:{kind:'axe',len:27,col:'#c0b0a0',hw:9,hl:9,hilt:'#3a2014'},
    chestFace:(c,q)=>{const p=.65+.35*Math.sin(now*2.4),a=g3On(q,.5,.5);g3Seams(c,q,`rgba(255,130,40,${p})`,4);B3.glow(c,a,11*p,'rgba(255,140,40,.9)',.7);},face:(c,q)=>{g3Eyes(c,q,'#ffe070','rgba(255,110,30,.95)',.9);},
    deco:G=>g3Motes(G,[0,0,G.top*.6],7,'#ff9a40',.9,22,24,.5)};
  B3_TOP.gatewarden=50;B3_ATK.gatewarden='smash';B3_HITCOL.gatewarden='#ffa850';if(typeof BF_OF!=='undefined')BF_OF.gatewarden='magma';if(typeof BM_EXTRA!=='undefined')BM_EXTRA.gatewarden={k:1.55};}
if(typeof BOSS_SIG!=='undefined'&&typeof bsMark==='function')BOSS_SIG.gatewarden={name:'Gate Slam',desc:'it slams its axe: the ground breaks in a line toward you, then all round it',
  run:(m,x,y)=>{const dx=x-m.x,dy=y-m.y,d=Math.hypot(dx,dy)||1;for(let i=1;i<=3;i++){const f=(d+50)*i/3;bsMark(m,m.x+dx/d*f,m.y+dy/d*f,55,.8+i*.2,m=>bsHurt(m,1.1));}bsMark(m,m.x,m.y,115,1.8,m=>{bsHurt(m,1);bsShove(m,110);});}};
if(typeof ZONE_BLURB!=='undefined')Object.assign(ZONE_BLURB,{keep1:'The foot of Emberkeep. The old garrison never left.',keep2:'Hot halls full of ash and embers.',keep3:'The Gate Warden stands before the last stairs.'});
if(typeof TH!=='undefined')Object.assign(TH,{'The foot of Emberkeep. The old garrison never left.':'เชิงหอคอยเอมเบอร์คีป กองทหารเก่าไม่เคยจากไป','Hot halls full of ash and embers.':'โถงร้อนระอุเต็มไปด้วยเถ้าถ่าน','The Gate Warden stands before the last stairs.':'ผู้พิทักษ์ประตูยืนขวางบันไดชั้นสุดท้าย','Gate Slam':'ทุบประตู'});
{const st=document.createElement('style');st.textContent=`.gttower{display:flex;flex-direction:column;gap:3px;margin:8px 0}.gtf{display:flex;gap:10px;align-items:center;padding:6px 10px;border-radius:8px;background:rgba(255,255,255,.05);font-size:12.5px}.gtf b{flex:none;width:24px;height:24px;border-radius:6px;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.35);color:#ffd76a}.gtf.top{background:rgba(255,170,60,.14)}.gtf.here{outline:1.5px solid #ffd76a}.gtf i{color:#ffd76a;font-style:normal;margin-left:4px}`;document.head.appendChild(st);}

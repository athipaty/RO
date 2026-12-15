"use strict";
/* ================= outpost villages (v2.3.441, user request: "improve the other towns too") =================
   Hearthvale and Aurelmark were the only places to heal, restock and travel, so a hero hunting far out (the Dunes,
   the Frostpeak, the Fen, the Coast) walked a long way back. Four small safe villages now stand at the edge of the far
   hunting grounds, each through its own gate from the region next to it, each with the same four things a hero
   comes back to town for:
     a healer, a shop, a Waystation (travel to every place you have been) and a storage keeper.
       Sandwell Oasis    south of the Ashen Dunes       Lv 20–45 (the Dunes, the Crypt, the Canyon, the Quarry)
       Frostgate Camp    west of the Frostpeak Pass     Lv 42–75 (the Frostpeak, the Glacier, the Ridge)
       Fenwatch Stilts   east of Mirelight Fen          Lv 55–90 (the Fen, Hollowmoor, the Barrow Deeps, the Jungle)
       Saltspray Harbor  south of the Saltspray Coast   Lv 68–99 (the Coast, the Caldera, the Molten Depths, Starfall)
   They are their own small regions (no monsters, so the game server needs nothing for them; the regions next to them
   get a new gate, which tools/export-world.js passes on). The layout is in js/world.js (D.outpost). */
const OUTPOSTS={
  oasis:{name:'Sandwell Oasis',theme:'dunes',seed:701,grid:[0,3],gate:'north',from:'dunes',lvl:'Lv 20–45 · outpost',look:'oasis',
    walls:['coast'],folk:{shop:['Trader Rahm','#c88a3a','#3a2a1a'],heal:['Waterkeeper Selu','#3aa0b0','#e8e0d0'],warp:['Caravaneer Doss','#a8603a','#5a3a20'],storage:['Keeper Ivri','#8a6a4a','#d8c8a8']}},
  frostcamp:{name:'Frostgate Camp',theme:'frost',seed:709,grid:[-2,-2],gate:'east',from:'frost',lvl:'Lv 42–75 · outpost',look:'camp',
    walls:['thornmere'],folk:{shop:['Quartermaster Hale','#5a6a8a','#c8c8c8'],heal:['Mender Brisa','#e8eef4','#e8b070'],warp:['Sledmaster Torv','#6a4a3a','#e8e0d0'],storage:['Keeper Ulla','#4a6a8a','#f0d890']}},
  stilts:{name:'Fenwatch Stilts',theme:'fen',seed:719,grid:[4,1],gate:'west',from:'fen',lvl:'Lv 55–90 · outpost',look:'stilts',
    walls:[],folk:{shop:['Peddler Moss','#5a6a3a','#3a2a1a'],heal:['Herbwife Nell','#7a8a5a','#d8d0c0'],warp:['Ferryman Coil','#3a4a3a','#8a6a3a'],storage:['Keeper Wade','#6a5a3a','#c86a2a']}},
  harbor:{name:'Saltspray Harbor',theme:'coast',seed:727,grid:[1,4],gate:'north',from:'coast',lvl:'Lv 68–99 · outpost',look:'harbor',
    walls:[],folk:{shop:['Chandler Pell','#2a5a8a','#3a2a1a'],heal:['Tidesister Oona','#5ab0c8','#f0e8d8'],warp:['Harbormaster Bray','#1e3a5a','#c8c8c8'],storage:['Keeper Quill','#8a6a3a','#e8c070']}}};
for(const id in OUTPOSTS){const O=OUTPOSTS[id];
  ZONES[id]={name:O.name,w:34,h:26,theme:O.theme,music:'town',seed:O.seed,safe:true,lvl:O.lvl,outpost:O,links:{}};
  WORLD_GRID[id]=O.grid;for(const w of O.walls)WORLD_WALLS.push([id,w]);}
// the cobbled square needs a stone colour in these lands
for(const [th,c] of [['dunes','#c8b48c'],['frost','#b8c4cc'],['fen','#8a8470'],['coast','#cfc2a4']])if(THEMES[th]&&!THEMES[th].cob)THEMES[th].cob=c;
for(const id in WORLD_GRID)if(ZONES[id])ZONES[id].links=worldLinks(id);
if(typeof worldRing==='function')worldRing.d=null;

if(typeof window!=='undefined')addEventListener('load',()=>{
  // the Waystation fare to an outpost: as to the region next to it, and a little more
  if(typeof warpFare==='function'){const _wfOP=warpFare;warpFare=function(id){const O=OUTPOSTS[id];if(O){const b=_wfOP(O.from);return b<0?-1:b+60;}return _wfOP.apply(this,arguments);};}
  // Thai
  if(typeof TH!=='undefined')Object.assign(TH,{'Outposts':'หมู่บ้านด่านหน้า','safe rest stops':'จุดพักปลอดภัย','Sandwell Oasis':'โอเอซิสแซนด์เวลล์','Frostgate Camp':'ค่ายประตูน้ำแข็ง','Fenwatch Stilts':'หมู่บ้านเสาเฟนวอตช์','Saltspray Harbor':'ท่าเรือซอลต์สเปรย์',
    'Lv 20–45 · outpost':'Lv 20–45 · ด่านพัก','Lv 42–75 · outpost':'Lv 42–75 · ด่านพัก','Lv 55–90 · outpost':'Lv 55–90 · ด่านพัก','Lv 68–99 · outpost':'Lv 68–99 · ด่านพัก'});
  if(typeof NPC_TH!=='undefined')Object.assign(NPC_TH,{'Trader Rahm':'พ่อค้าราห์ม','Waterkeeper Selu':'ผู้เฝ้าน้ำเซลู','Caravaneer Doss':'นายกองคาราวานดอส','Keeper Ivri':'ผู้ดูแลอิฟรี',
    'Quartermaster Hale':'นายเสบียงเฮล','Mender Brisa':'หมอบริซา','Sledmaster Torv':'นายเลื่อนทอร์ฟ','Keeper Ulla':'ผู้ดูแลอุลลา',
    'Peddler Moss':'พ่อค้าเร่มอสส์','Herbwife Nell':'หมอสมุนไพรเนลล์','Ferryman Coil':'คนแจวเรือคอยล์','Keeper Wade':'ผู้ดูแลเวด',
    'Chandler Pell':'พ่อค้าเสบียงเรือเพลล์','Tidesister Oona':'ซิสเตอร์แห่งกระแสน้ำอูนา','Harbormaster Bray':'นายท่าเรือเบรย์','Keeper Quill':'ผู้ดูแลควิลล์',
    'Trading Post':'สถานีการค้า','Healing Spring':'น้ำพุรักษา','Caravan Stop':'จุดพักคาราวาน','Storehouse':'โรงเก็บของ','Supply Tent':'เต็นท์เสบียง','Healer\'s Lodge':'กระท่อมหมอ',
    'Sled Station':'สถานีเลื่อน','Stilt Store':'ร้านบนเสา','Herb Hut':'กระท่อมสมุนไพร','Ferry Dock':'ท่าเรือข้ามฟาก','Chandlery':'ร้านเสบียงเรือ','Tide Chapel':'โบสถ์กระแสน้ำ','Harbor Office':'สำนักงานท่าเรือ','Warehouse':'โกดัง'});
});

/* ---- the middle of each village's square ---- */
function opPalm(x,y,h,lean,seed){const c=ctx,p=TB_P(x,y),R=seeded(seed);c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(p.x+18,p.y,22,7,0,0,7);c.fill();
  const pts=[];for(let i=0;i<=8;i++){const u=i/8;pts.push({x:p.x+lean*u*u*h*.35,y:p.y-u*h});}
  for(let i=0;i<8;i++){const a=pts[i],b=pts[i+1];c.strokeStyle=i%2?'#8a6a3a':'#a07a44';c.lineWidth=7-i*.4;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}
  const top=pts[8],sw=Math.sin(now*1.2+seed)*.06;
  for(let k=0;k<7;k++){const a=-Math.PI/2+(k-3)*.5+sw+(R()-.5)*.2,L=34+R()*10;c.strokeStyle=k%2?'#3e8a3a':'#4fa048';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(top.x,top.y);
    c.quadraticCurveTo(top.x+Math.cos(a)*L*.6,top.y+Math.sin(a)*L*.6-10,top.x+Math.cos(a)*L,top.y+Math.sin(a)*L*.5+12);c.stroke();}
  c.lineCap='butt';for(let k=0;k<3;k++)tbDisc(top.x-4+k*4,top.y+4,3.2,3.2,'#6a4a22');}
function opFire(x,y){const c=ctx,p=TB_P(x,y),t=now;
  for(let k=0;k<9;k++){const a=k*Math.PI*2/9;tbDisc(p.x+Math.cos(a)*22,p.y+Math.sin(a)*10,6,4.5,'#8a8a92','#4a4a52');}
  c.strokeStyle='#5a3a1e';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(p.x-14,p.y+3);c.lineTo(p.x+12,p.y-5);c.moveTo(p.x+14,p.y+3);c.lineTo(p.x-10,p.y-6);c.stroke();c.lineCap='butt';
  const g=c.createRadialGradient(p.x,p.y-10,0,p.x,p.y-10,60);g.addColorStop(0,'rgba(255,170,60,.35)');g.addColorStop(1,'rgba(255,170,60,0)');c.fillStyle=g;c.fillRect(p.x-60,p.y-70,120,120);
  for(let k=0;k<5;k++){const f=Math.sin(t*9+k*1.7),h=22+f*5+(k===2?10:0),dx=(k-2)*5;c.fillStyle=k===2?'#ffd860':'#ff8a2a';c.beginPath();c.moveTo(p.x+dx-6,p.y-2);c.quadraticCurveTo(p.x+dx-4,p.y-h*.6,p.x+dx+f*2,p.y-h);c.quadraticCurveTo(p.x+dx+4,p.y-h*.6,p.x+dx+6,p.y-2);c.closePath();c.fill();}
  for(let k=0;k<4;k++){const u=(t*.7+k/4)%1;c.fillStyle=`rgba(255,200,90,${1-u})`;c.fillRect(p.x+Math.sin(t*3+k*2)*10,p.y-24-u*50,2,2);}
  // two log benches
  for(const [dx,dy] of [[-48,-8],[44,-14]]){const q=TB_P(x+dx,y+dy);c.fillStyle='#6a4a2a';c.strokeStyle='#3a2414';c.lineWidth=1;c.beginPath();c.ellipse(q.x,q.y-5,16,5,0,0,7);c.fill();c.stroke();tbDisc(q.x+15,q.y-5,3.4,4.6,'#c8a070','#3a2414');}}
function opShrine(x,y){const c=ctx,p=TB_P(x,y),t=now;
  c.strokeStyle='#4a3a22';c.lineWidth=4;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x,p.y-90);c.stroke();c.lineWidth=2.4;c.beginPath();c.moveTo(p.x-30,p.y-78);c.lineTo(p.x+30,p.y-78);c.stroke();
  for(const s of [-1,1])for(let k=0;k<2;k++){const lx=p.x+s*(14+k*13),ly=p.y-66+k*4+Math.sin(t*2+s+k)*1.5;c.strokeStyle='#3a2a1a';c.lineWidth=1;c.beginPath();c.moveTo(lx,p.y-78);c.lineTo(lx,ly-6);c.stroke();
    const g=c.createRadialGradient(lx,ly,0,lx,ly,16);g.addColorStop(0,'rgba(255,220,120,.5)');g.addColorStop(1,'rgba(255,220,120,0)');c.fillStyle=g;c.fillRect(lx-16,ly-16,32,32);tbDisc(lx,ly,5,6.5,'#f0a040','#8a4a1a');}
  // flags and fireflies
  for(let k=0;k<5;k++){const fx=p.x-30+k*15,fy=p.y-90+Math.abs(k-2)*4;c.fillStyle=['#e8503a','#f0c040','#5ab0e8','#7ac850','#e07ab0'][k];c.beginPath();c.moveTo(fx,fy);c.lineTo(fx+8,fy);c.lineTo(fx+4+Math.sin(t*4+k)*1.5,fy+9);c.closePath();c.fill();}
  for(let k=0;k<7;k++){const a=t*.6+k*.9,fx=p.x+Math.cos(a)*(40+k*6),fy=p.y-20+Math.sin(a*1.3)*14;c.fillStyle=`rgba(220,255,140,${.5+.5*Math.sin(t*5+k)})`;c.beginPath();c.arc(fx,fy,1.8,0,7);c.fill();}}
function opLighthouse(b){const P=TB_P,c=ctx,cx=(b.x+1)*TILE,cy=(b.y+1)*TILE,r=24,H=150,t=now;
  poly(cbRing(cx+10,cy+8,r+6,0),'rgba(0,0,0,.2)');cbCyl(cx,cy,r+6,0,12,'#8a8478','#a09a8e');
  for(let k=0;k<5;k++){const h0=12+k*(H-12)/5,h1=h0+(H-12)/5;cbCyl(cx,cy,r-k*1.6,h0,h1,k%2?'#c8323a':'#f4efe6',null);}
  cbCyl(cx,cy,r+4,H,H+5,'#3a3632','#5a5652');
  const lr=r-6,lit=.55+.45*Math.sin(t*2);cbCyl(cx,cy,lr,H+5,H+26,`rgba(255,226,140,${.7+.3*lit})`,null);
  for(let k=0;k<6;k++){const a=k*Math.PI/3;const p0=P(cx+Math.cos(a)*lr,cy+Math.sin(a)*lr,H+5),p1=P(cx+Math.cos(a)*lr,cy+Math.sin(a)*lr,H+26);if(Math.sin(a)>-.2)tbSeg(p0,p1,'#2a2420',1.6);}
  const top=P(cx,cy,H+26);c.fillStyle='#c8323a';c.strokeStyle='#5a1a1a';c.lineWidth=1;c.beginPath();c.moveTo(top.x-lr-4,top.y);c.lineTo(top.x,top.y-20);c.lineTo(top.x+lr+4,top.y);c.closePath();c.fill();c.stroke();
  // the turning beam
  const lamp=P(cx,cy,H+15),a=t*1.1,dx=Math.cos(a),g=c.createLinearGradient(lamp.x,lamp.y,lamp.x+dx*200,lamp.y);g.addColorStop(0,'rgba(255,240,180,.5)');g.addColorStop(1,'rgba(255,240,180,0)');
  c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.beginPath();c.moveTo(lamp.x,lamp.y);c.lineTo(lamp.x+dx*200,lamp.y-26);c.lineTo(lamp.x+dx*200,lamp.y+26);c.closePath();c.globalAlpha=Math.abs(dx);c.fill();c.restore();}
if(typeof window!=='undefined')addEventListener('load',()=>{if(typeof drawBuilding!=='function')return;const _dbOP=drawBuilding;drawBuilding=function(b){
  if(b&&b.kind==='opiece'){const x=(b.x+1)*TILE,y=(b.y+1)*TILE;try{
    if(b.look==='oasis'){opPalm(x-70,y-40,92,1,3);opPalm(x+64,y-46,104,-1,7);opPalm(x+86,y+40,80,-1,11);}
    else if(b.look==='camp')opFire(x,y);else if(b.look==='stilts')opShrine(x,y);else if(b.look==='harbor')opLighthouse(b);}catch(e){}return;}
  return _dbOP.apply(this,arguments);};});

"use strict";
/* ================= Christmas (v2.3.467, user request: "add the Christmas event") =================
   December 20 – 31 (Thailand time), December's only festival since v2.3.678 (Frostfall was taken out; the snow stays):
   - every monster you help defeat has a 1% chance to drop a Candy Cane (bosses always drop 3)
   - Festival Keeper Pim trades 30 Candy Canes for a Christmas Hat and 5 for a Gingerbread Cookie (a 5-minute treat)
   - once a day Pim has a gift for you under the tree: 3 Candy Canes and a cookie
   - a decorated tree with twinkling lights and a star stands beside the Festival Tent in Hearthvale
   Loaded late (after the Festival Tent, the item icons and Pim's window). */
const XMAS={tok:'candytok',prize:'xmashat',treat:'gingercookie',col:'#e84a4a'};
function xmasNow(t=Date.now()){const d=evLocal(t);return d.getUTCMonth()===11&&d.getUTCDate()>=20;}
const xmasDay=(t=Date.now())=>{const d=evLocal(t);return `${d.getUTCFullYear()}-${d.getUTCMonth()+1}-${d.getUTCDate()}`;};
const xmTh=()=>typeof LANG!=='undefined'&&LANG==='th';

Object.assign(ITEMS,{
  candytok:{name:'Candy Cane',type:'etc',price:5,col:'#e84a4a',g:'J',keep:true,desc:'A Christmas token. Trade it with Festival Keeper Pim (never sold by "Sell all loot").'},
  xmashat:{name:'Christmas Hat',type:'head',def:2,b:{luk:3,maxhp:120},price:3000,lv:1,slots:0,col:'#e84a4a',g:'^',desc:'Christmas prize. LUK +3 · Max HP +120.'},
  gingercookie:{name:'Gingerbread Cookie',type:'use',price:40,col:'#c8803a',g:'G',brew:{id:'gingercookie',s:300,b:{str:4,atk:15}},desc:'For 5 minutes: +4 STR, +15 ATK.'},
});
// the calendar shows it last
if(typeof FESTS!=='undefined'){FESTS.xmas={name:'Christmas',when:'December 20 – 31',tok:XMAS.tok,prize:XMAS.prize,col:'#ff8a8a',treat:XMAS.treat};if(!FEST_ORDER.includes('xmas'))FEST_ORDER.push('xmas');}

// the hat on the hero: a red cap with white fur trim that flops back, a white bobble at the tip
{const _dh=drawHat;drawHat=function(id,x,hy,f){if(id!=='xmashat')return _dh.apply(this,arguments);
  const c=ctx,b=-(f||1);c.save();c.lineJoin='round';c.strokeStyle='#3a1414';c.lineWidth=1.2;
  c.fillStyle='#d83a3a';c.beginPath();c.moveTo(x-11,hy-9);c.quadraticCurveTo(x-6,hy-24,x+b*4,hy-25);c.quadraticCurveTo(x+b*13,hy-25,x+b*15,hy-15);
  c.quadraticCurveTo(x+b*8,hy-19,x+11,hy-9);c.closePath();c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.moveTo(x-6,hy-11);c.quadraticCurveTo(x-3,hy-21,x+b*3,hy-22);c.lineTo(x-1,hy-12);c.closePath();c.fill();
  c.fillStyle='#ffffff';c.beginPath();c.roundRect(x-12.5,hy-11,25,5,2.5);c.fill();c.stroke();
  c.beginPath();c.arc(x+b*15,hy-14,3,0,7);c.fill();c.stroke();c.restore();};}

// icons: the candy cane, the cookie, the hat
{const _di=drawItemIcon;drawItemIcon=function(g,id){
  const OLc='#2a1a10';g.lineJoin='round';g.lineCap='round';
  if(id==='candytok'){g.save();g.lineWidth=7;g.strokeStyle=OLc;const path=()=>{g.beginPath();g.moveTo(12,29);g.lineTo(12,12);g.arc(17,12,5,Math.PI,0);g.lineTo(22,15);};
    path();g.stroke();g.lineWidth=4.6;g.strokeStyle='#ffffff';path();g.stroke();g.lineWidth=4.6;g.strokeStyle='#e83a3a';g.setLineDash([3,3]);g.lineDashOffset=1;path();g.stroke();g.setLineDash([]);
    g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1;g.beginPath();g.moveTo(11,26);g.lineTo(11,14);g.stroke();g.restore();return;}
  if(id==='gingercookie'){g.save();g.lineWidth=1.6;g.strokeStyle=OLc;g.fillStyle='#c8803a';g.beginPath();g.arc(16,8.5,5,0,7);
    g.moveTo(11,14);g.lineTo(21,14);g.lineTo(27,17);g.lineTo(26,20);g.lineTo(21,19);g.lineTo(22,28);g.lineTo(18,29);g.lineTo(16,23);g.lineTo(14,29);g.lineTo(10,28);g.lineTo(11,19);g.lineTo(6,20);g.lineTo(5,17);g.closePath();g.fill();g.stroke();
    g.beginPath();g.arc(16,8.5,5,0,7);g.fill();g.stroke();g.fillStyle='#2a1a10';for(const [x,y] of [[14,8],[18,8]]){g.beginPath();g.arc(x,y,.9,0,7);g.fill();}
    g.strokeStyle='#ffffff';g.lineWidth=1.2;g.beginPath();g.arc(16,9.5,2.2,.3,Math.PI-.3);g.stroke();g.beginPath();g.moveTo(8,17.5);g.lineTo(10,17.5);g.moveTo(22,17.5);g.lineTo(24,17.5);g.stroke();
    g.fillStyle='#e83a3a';for(const y of [17,21]){g.beginPath();g.arc(16,y,1.3,0,7);g.fill();}
    if(typeof potBadge==='function')try{potBadge(g,'atk');}catch(e){}g.restore();return;}
  if(id==='xmashat'){g.save();g.lineWidth=1.6;g.strokeStyle=OLc;g.fillStyle='#d83a3a';g.beginPath();g.moveTo(5,24);g.quadraticCurveTo(9,6,17,5);g.quadraticCurveTo(26,5,28,16);g.quadraticCurveTo(22,11,27,24);g.closePath();g.fill();g.stroke();
    g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.moveTo(9,21);g.quadraticCurveTo(11,10,16,8);g.lineTo(12,21);g.closePath();g.fill();
    g.fillStyle='#ffffff';g.beginPath();g.roundRect(3,22,26,6,3);g.fill();g.stroke();g.beginPath();g.arc(27.5,17,3.4,0,7);g.fill();g.stroke();g.restore();return;}
  return _di.apply(this,arguments);};}

// Candy Canes from monsters during Christmas
{const _km=killMob;killMob=function(m){const mine=!m.dead&&(m.myDmg||0)>0;const r=_km.apply(this,arguments);
  try{if(mine&&xmasNow()&&m.d&&(m.d.boss||Math.random()<.01))for(let i=0;i<(m.d.boss?3:1);i++)dropLoot(m,XMAS.tok);}catch(e){}return r;};}

// Pim: a Christmas part at the top of the window (the tree's daily gift, the hat and the cookie)
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('xmasGift');
{const _pf=PANELS.festival;PANELS.festival=function(){let h=_pf.apply(this,arguments);if(!xmasNow())return h;
  const th=xmTh(),n=tokCount(XMAS.tok),pr=ITEMS[XMAS.prize],tr=ITEMS[XMAS.treat],gift=P.xmasGift!==xmasDay();
  let x=`<div class="xmbox"><div class="xmhd"><b>🎄 ${th?'คริสต์มาส':'Christmas'}</b><span>${th?'20 – 31 ธันวาคม':'December 20 – 31'}</span></div>`+
    `<div class="xmgift"><span class="xmgi">🎁</span><div class="grow"><div class="nm">${th?'ของขวัญใต้ต้นคริสต์มาส':'A gift under the tree'}</div><div class="ds">${th?'วันละครั้ง: Candy Cane 3 อัน และคุกกี้ขิง 1 ชิ้น':'Once a day: 3 Candy Canes and a Gingerbread Cookie'}</div></div>`+
    `<button class="btn awbtn xmopen" data-act="xmasgift" ${gift?'':'disabled'}>${gift?(th?'เปิด':'Open'):(th?'พรุ่งนี้มาใหม่':'Come back tomorrow')}</button></div>`+
    `<div class="fhave"><div class="cms">${itemHaveChip(XMAS.tok)}</div><div class="sub">${th?'มอนสเตอร์ดรอป Candy Cane 1% บอสดรอป 3 อันเสมอ':'Monsters drop Candy Canes 1% of the time; bosses always drop 3.'}</div></div>`+
    `<div class="row">${icon({id:XMAS.prize})}<div class="grow"><div class="nm" style="color:#ff8a8a">${pr.name}</div><div class="ds">${th?'รางวัลคริสต์มาส · LUK +3 · HP สูงสุด +120':pr.desc}</div><div class="cms">${itemChip(XMAS.tok,PRIZE_COST)}</div></div><button class="btn small" data-act="xmasbuy" data-arg="prize" ${n>=PRIZE_COST?'':'disabled'}>Trade</button></div>`+
    `<div class="row">${icon({id:XMAS.treat})}<div class="grow"><div class="nm">${tr.name}</div><div class="ds">${tr.desc}</div><div class="cms">${itemChip(XMAS.tok,TREAT_COST)}</div></div><button class="btn small" data-act="xmasbuy" data-arg="treat" ${n>=TREAT_COST?'':'disabled'}>Trade</button></div></div>`;
  h=h.replace(/<div class="say">[\s\S]*?<\/div>/,`<div class="say" data-noi18n>${th?'"สุขสันต์วันคริสต์มาส! เอา Candy Cane จากมอนสเตอร์มาแลกของกับฉันได้เลย"':'"Merry Christmas! Bring me Candy Canes from the monsters you defeat and pick a present."'}</div>`);
  h=h.replace(/<div class="fct"( title="[^"]*Christmas Hat")/,'<div class="fct on"$1');
  const at=h.indexOf('</div>',h.indexOf('class="say"'));return at<0?x+h:h.slice(0,at+6)+x+h.slice(at+6);};}
PANEL_ACTS.xmasbuy=k=>{if(!xmasNow())return;const cost=k==='prize'?PRIZE_COST:TREAT_COST,id=k==='prize'?XMAS.prize:XMAS.treat;
  if(tokCount(XMAS.tok)<cost)return;takeItem(XMAS.tok,cost);giveItem(id,1,true);sfx('fanfare');addLog(xmTh()?`พิมยื่น ${ITEMS[id].name} ให้คุณ สุขสันต์วันคริสต์มาส!`:`Pim hands you a ${ITEMS[id].name}. Merry Christmas!`,'l-rare');save();refreshPanel();};
PANEL_ACTS.xmasgift=()=>{if(!xmasNow()||P.xmasGift===xmasDay())return;P.xmasGift=xmasDay();giveItem(XMAS.tok,3,true);giveItem(XMAS.treat,1,true);
  sfx('fanfare');try{fx.push({k:'ring',x:P.x,y:P.y,r:40,col:'#ff6a6a',t0:now,dur:.7});}catch(e){}
  addLog(xmTh()?'🎁 ของขวัญใต้ต้นไม้: Candy Cane 3 อัน และคุกกี้ขิง! สุขสันต์วันคริสต์มาส':'🎁 A gift under the tree: 3 Candy Canes and a Gingerbread Cookie! Merry Christmas!','l-rare');save();refreshPanel();};

// tell players once a session when Christmas is on
let xmasTold=false;
setInterval(()=>{try{if(xmasTold||!P||!running||P.lv<5||!xmasNow())return;xmasTold=true;
  addLog(xmTh()?'🎄 คริสต์มาสมาแล้ว! มอนสเตอร์ดรอป Candy Cane นำไปแลกหมวกคริสต์มาสกับพิมที่เต็นท์เทศกาล และรับของขวัญได้วันละครั้ง':'🎄 Christmas is here! Monsters drop Candy Canes: trade them with Pim at the Festival Tent for a Christmas Hat, and pick up a gift there once a day.','l-rare');}catch(e){}},2500);

// the tree beside the Festival Tent: three tiers, a garland, twinkling lights and a star
function xmasTree(b){const G=hvTentGeo(b),bx=G.X0+18,by=G.Y1-6,p=TB_P(bx,by,0),c=ctx,t=now;
  c.save();c.translate(p.x,p.y);c.scale(1.35,1.35);c.translate(-p.x,-p.y); // a little bigger than life, so it is seen
  c.save();c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(p.x,p.y,22,8,0,0,7);c.fill();
  c.fillStyle='#6a3a1a';c.fillRect(p.x-4,p.y-12,8,12);
  const tiers=[[30,24,10],[24,20,30],[17,18,48]];
  for(const [w,h,y0] of tiers){c.fillStyle='#2a7a3a';c.strokeStyle='#14401c';c.lineWidth=1.4;c.beginPath();c.moveTo(p.x-w,p.y-y0);c.quadraticCurveTo(p.x,p.y-y0+5,p.x+w,p.y-y0);c.lineTo(p.x,p.y-y0-h-8);c.closePath();c.fill();c.stroke();
    c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.moveTo(p.x-w+3,p.y-y0-1);c.quadraticCurveTo(p.x,p.y-y0+3,p.x+w-3,p.y-y0-1);c.lineTo(p.x+w-5,p.y-y0-3);c.quadraticCurveTo(p.x,p.y-y0+1,p.x-w+5,p.y-y0-3);c.closePath();c.fill();}
  c.strokeStyle='#f0c040';c.lineWidth=1.6;for(const [w,y] of [[22,22],[16,40]]){c.beginPath();c.moveTo(p.x-w,p.y-y-4);c.quadraticCurveTo(p.x,p.y-y+4,p.x+w,p.y-y-8);c.stroke();}
  const bulbs=[[-20,16],[-6,14],[10,18],[22,13],[-14,30],[2,34],[15,29],[-8,46],[8,48],[0,60]],cols=['#ff4a4a','#ffd040','#4ac8ff','#ff8ae0','#7aff7a'];
  bulbs.forEach(([dx,dy],i)=>{const on=Math.sin(t*3+i*1.7)>-.2;c.fillStyle=on?cols[i%5]:'#5a5a5a';if(on){c.shadowColor=cols[i%5];c.shadowBlur=8;}c.beginPath();c.arc(p.x+dx*.9,p.y-dy-4,2.4,0,7);c.fill();c.shadowBlur=0;});
  // presents at the foot
  for(const [dx,w,h,col,rb] of [[-22,12,9,'#e84a4a','#ffd040'],[14,10,8,'#3a8ae8','#ffffff'],[-6,9,7,'#8ae84a','#e84a4a']]){c.fillStyle=col;c.strokeStyle='#2a1a10';c.lineWidth=1;c.fillRect(p.x+dx,p.y-h,w,h);c.strokeRect(p.x+dx,p.y-h,w,h);
    c.fillStyle=rb;c.fillRect(p.x+dx+w/2-1,p.y-h,2,h);c.fillRect(p.x+dx,p.y-h/2-1,w,2);}
  // the star
  const sy=p.y-84,sp=1+Math.sin(t*2)*.08;c.translate(p.x,sy);c.scale(sp,sp);c.fillStyle='#ffe060';c.strokeStyle='#a07010';c.lineWidth=1.2;c.shadowColor='#ffe060';c.shadowBlur=12;
  c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?3.6:8.5;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}c.closePath();c.fill();c.stroke();c.restore();
  c.restore();} // (v2.3.554) the size-up above: without this the 1.35x stayed on and everything drawn after the tree came out bigger
if(typeof TOWN_BLD!=='undefined'&&TOWN_BLD.festival){const T=TOWN_BLD.festival,_lv=T.live;T.live=function(b){const r=_lv?_lv.apply(this,arguments):undefined;try{if(xmasNow()&&typeof zoneId!=='undefined'&&zoneId==='town')xmasTree(b);}catch(e){}return r;};}

if(typeof TH!=='undefined')Object.assign(TH,{'Christmas':'คริสต์มาส','December 20 – 31':'20 – 31 ธันวาคม','Candy Cane':'ไม้เท้าลูกกวาด','Christmas Hat':'หมวกคริสต์มาส','Gingerbread Cookie':'คุกกี้ขิง',
  'A Christmas token. Trade it with Festival Keeper Pim (never sold by "Sell all loot").':'เหรียญคริสต์มาส นำไปแลกกับผู้ดูแลเทศกาลพิม (ปุ่มขายของทั้งหมดจะไม่ขายชิ้นนี้)',
  'Christmas prize. LUK +3 · Max HP +120.':'รางวัลคริสต์มาส · LUK +3 · HP สูงสุด +120','For 5 minutes: +4 STR, +15 ATK.':'5 นาที: +4 STR, +15 ATK'});
{const st=document.createElement('style');st.textContent=`
#panel .xmbox{margin:8px 0 10px;padding:8px;border-radius:12px;border:2px solid #e84a4a;background:linear-gradient(180deg,rgba(200,40,40,.22),rgba(30,90,40,.18));box-shadow:0 0 14px rgba(255,90,90,.25)}
#panel .xmhd{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:4px}#panel .xmhd b{font-size:17px;color:#ffd8d8}#panel .xmhd span{font-size:12px;color:#ffe08a}
#panel .xmgift{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:10px;background:rgba(0,0,0,.2);margin-bottom:6px}
#panel .xmgi{font-size:28px;line-height:1}#panel .xmgift .nm{font-size:13.5px;font-weight:800}#panel .xmgift .ds{font-size:11.5px;line-height:1.45}
#panel .xmbox .row{background:rgba(0,0,0,.15)}`;document.head.appendChild(st);}
if(typeof ITEM_TH!=='undefined')Object.assign(ITEM_TH,{candytok:'เหรียญคริสต์มาส นำไปแลกกับผู้ดูแลเทศกาลพิม (ปุ่มขายของทั้งหมดจะไม่ขายชิ้นนี้)',
  xmashat:'รางวัลคริสต์มาส · LUK +3 · HP สูงสุด +120',gingercookie:'5 นาที: +4 STR, +15 ATK'});
if(typeof LANG!=='undefined'&&LANG==='th'&&typeof thItemDesc==='function')for(const id of ['candytok','xmashat','gingercookie']){const it=ITEMS[id];if(!it.descEn)it.descEn=it.desc;it.desc=thItemDesc(id,it.descEn);}

"use strict";
/* ================= what founding a guild takes (v2.3.674, owner request: it was too easy) =================
   Base level 40 (or reborn), 500,000 gold and one Guild Seal from a boss (js/boxes.js SEAL_DROP). The Guild window shows
   the three as a checklist; the server checks them again on the saved hero and takes the gold and the seal. Guilds made
   before stay as they are, and joining one is free. */
const gfT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
const gfRows=()=>[[P.lv>=GUILD_LV||!!P.reborn,gfT(`Level ${GUILD_LV} or higher`,`เลเวล ${GUILD_LV} ขึ้นไป`),`Lv ${P.lv}`,''],
  [P.gold>=GUILD_COST,gfT(`${fmt(GUILD_COST)} gold`,`${fmt(GUILD_COST)} โกลด์`),fmt(P.gold),''],
  [!!invFind('guildseal'),gfT('1 Guild Seal','ตราก่อตั้งกิล (Guild Seal) 1 ชิ้น'),String((invFind('guildseal')||{}).n||0),
    (P.storage||[]).some(e=>e.id==='guildseal')&&!invFind('guildseal')?gfT('You have one in Storage: take it out first.','มีอยู่ในคลัง ให้เอาออกมาใส่กระเป๋าก่อน'):gfT('Dropped by bosses, or buy one on the Market Board.','ดรอปจากบอส หรือซื้อที่กระดานตลาด')]];
const gfMissing=()=>gfRows().filter(r=>!r[0]).map(r=>r[1]);
const gfNeedHtml=()=>`<div class="gfneed" data-noi18n>${gfRows().map(([ok,l,have,tip],i)=>`<div class="gfr${ok?' ok':''}"><i>${ok?'✓':'✕'}</i>${i===2?`<img src="${itemIconURL('guildseal')}" alt="">`:''}<span>${l}${!ok&&tip?`<small>${tip}</small>`:''}</span><b>${have}</b></div>`).join('')}</div>`;
// the seal's own icon: a gold medallion with a flame, on a red ribbon
function drawSealIcon(g){const O='#2a1c14';g.save();g.lineJoin='round';g.lineWidth=1.5;g.strokeStyle=O;
  for(const [a,b] of [[-1,'#c8362c'],[1,'#a8281f']]){g.fillStyle=b;g.beginPath();g.moveTo(16+a*1.5,18);g.lineTo(16+a*8.5,19);g.lineTo(16+a*9,29.5);g.lineTo(16+a*5.6,26.6);g.lineTo(16+a*2.4,29.5);g.closePath();g.fill();g.stroke();}
  g.beginPath();for(let i=0;i<24;i++){const r=i%2?10.4:12,k=i*Math.PI/12;g.lineTo(16+Math.cos(k)*r,13.5+Math.sin(k)*r);}g.closePath();const m=g.createLinearGradient(6,3,26,25);m.addColorStop(0,'#ffe99a');m.addColorStop(.5,'#eeb53c');m.addColorStop(1,'#b87818');g.fillStyle=m;g.fill();g.stroke();
  g.beginPath();g.arc(16,13.5,7.8,0,7);g.fillStyle='#8c2a20';g.fill();g.lineWidth=1.1;g.strokeStyle='#7a4a10';g.stroke();
  g.fillStyle='#ffb43a';g.beginPath();g.moveTo(16,6.8);g.bezierCurveTo(17,10,21.4,11.6,20,16);g.bezierCurveTo(19,19.4,13,19.4,12,16);g.bezierCurveTo(11.4,13.6,13,12.8,13.2,10.8);g.bezierCurveTo(14.6,11.4,15,12,15,12.8);g.bezierCurveTo(16.2,11,16.2,9,16,6.8);g.fill();
  g.fillStyle='#fff0b0';g.beginPath();g.ellipse(16,16.2,1.8,2.3,0,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.1;g.beginPath();g.arc(16,13.5,9.4,3.5,4.6);g.stroke();g.restore();}
addEventListener('load',()=>{try{const _d=drawItemIcon;drawItemIcon=function(g,id){return id==='guildseal'?drawSealIcon(g):_d.apply(this,arguments);};
  if(typeof ICON_CANVAS!=='undefined')delete ICON_CANVAS.guildseal;if(typeof ICON_CACHE!=='undefined')delete ICON_CACHE.guildseal;}catch(e){}});
if(typeof TH!=='undefined')Object.assign(TH,{'Or ask a guild leader or officer to invite you: joining is free.':'หรือให้หัวหน้าหรือรองหัวหน้ากิลชวนเข้ากิล เข้ากิลไม่เสียเงิน',
  'A golden seal carried by bosses. Founding a guild takes one. It can be traded or sold on the Market Board.':'ตราทองที่ได้จากบอส ใช้ 1 ชิ้นในการก่อตั้งกิล แลกเปลี่ยนหรือขายที่กระดานตลาดได้',
  'Founding a guild needs level 40.':'การก่อตั้งกิลต้องเลเวล 40 ขึ้นไป','Not enough gold in your saved hero. Wait a moment and try again.':'โกลด์ในเซฟไม่พอ รอสักครู่แล้วลองใหม่',
  'You need a Guild Seal in your bag. Bosses drop it.':'ต้องมี Guild Seal ในกระเป๋า ได้จากบอส','Please reload the game to found a guild.':'กรุณาโหลดเกมใหม่ก่อนก่อตั้งกิล',
  'Found a guild':'ก่อตั้งกิล','Guild name (3–20 letters)':'ชื่อกิล (3–20 ตัวอักษร)','e.g. Ember Wardens':'เช่น Ember Wardens','Symbol':'สัญลักษณ์','Symbol colour':'สีสัญลักษณ์','Background':'พื้นหลัง','Moon':'พระจันทร์','Flame':'เปลวไฟ','Leaf':'ใบไม้'});
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Found guild \(([\d,]+) gold\)$/,'ก่อตั้งกิล ($1 โกลด์)']);
{const st=document.createElement('style');st.textContent=`#panel .gfneed{display:grid;gap:5px;margin:8px 0 10px}#panel .gfr{display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:9px;background:rgba(0,0,0,.22);border:1px solid rgba(230,120,90,.45);font-size:14px}
#panel .gfr.ok{border-color:rgba(143,224,143,.45)}#panel .gfr i{font-style:normal;font-weight:800;color:#ff9a80;width:14px}#panel .gfr.ok i{color:#8fe08f}#panel .gfr img{width:26px;height:26px}#panel .gfr span{flex:1;min-width:0}#panel .gfr small{display:block;font-size:12px;opacity:.8}#panel .gfr b{font-variant-numeric:tabular-nums}`;document.head.appendChild(st);}

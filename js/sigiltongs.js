"use strict";
/* ================= Sigil Tongs (v2.3.762, owner's idea, OK on the numbers) =================
   Taking a good sigil out of gear needs a tool. Bosses carry Tongs Shards (15%, world bosses always one: js/boxes.js, so the
   server drops them too). Smith Garrow at the Forge Royal in Aurelmark smelts three shards, five boss marks of any kind, ore
   and gold into Sigil Tongs. Dorn uses them up: Radiant 1, boss 2, Radiant boss 3, a plain sigil none (js/sigilout.js).
   The player picks whose marks go in; nothing is chosen for them. */
const TG_NEED={tongshard:3,emberore:10,glintstone:10},TG_MARKS=5,TG_GOLD=50000,TGUI={src:[],arm:0,how:false};
const atGarrow=()=>inCapital()&&!!(Z&&Z.npcs)&&Z.npcs.some(n=>n.role==='smith'&&dist(P,n)<170);
const tgBosses=()=>Object.keys((P&&P.bossMk)||{}).filter(b=>MOBS[b]&&bcMarks(b)>0).sort((a,b)=>bcMarks(b)-bcMarks(a));
// how many marks each picked boss gives, in the order they were tapped
function tgPlan(){let left=TG_MARKS;const use={};for(const b of TGUI.src){const n=Math.min(left,bcMarks(b));if(n>0){use[b]=n;left-=n;}}return {use,got:TG_MARKS-left};}
const tgMats=()=>Object.entries(TG_NEED).every(([id,n])=>haveN(id)>=n)&&P.gold>=TG_GOLD;
const tgCan=()=>tgMats()&&tgPlan().got>=TG_MARKS;
const tgReady=()=>tgMats()&&tgBosses().reduce((a,b)=>a+bcMarks(b),0)>=TG_MARKS;
function tgHtml(){TGUI.src=TGUI.src.filter(b=>bcMarks(b)>0);const pl=tgPlan(),B=tgBosses(),near=atGarrow(),ok=tgCan()&&near,arm=ok&&Date.now()<TGUI.arm;
  return `<div class="smnote bcplus"><b>${bcT('✦ Sigil Tongs lift Radiant and boss sigils out of gear','✦ คีมถอดซิกิล ใช้ถอด Radiant และซิกิลบอสออกจากของ')}</b></div>`+
    `<div class="smnote">${bcT('Smelting never fails. Take the tongs to Dorn at the Sigil Forge.','หลอมสำเร็จแน่นอน แล้วนำคีมไปหาช่างดอร์นที่โรงหลอมซิกิล')}${near?'':' <b>'+bcT('Only Smith Garrow in Aurelmark can smelt them.','หลอมได้ที่ช่างแกร์โรว์ใน Aurelmark เท่านั้น')+'</b>'}</div>`+bcWhat(true)+
    `<div class="bdcard"><div class="bdtop"><span class="crpic" data-item="sigiltongs">${icon({id:'sigiltongs'})}</span><div class="grow"><div class="nm">Sigil Tongs</div><div class="bdto">${bcT(`You have <b>${haveN('sigiltongs')}</b>`,`มีอยู่ <b>${haveN('sigiltongs')} อัน</b>`)}</div></div></div>`+
    `<div class="cms">${Object.entries(TG_NEED).map(([id,n])=>{const h=haveN(id);return `<span class="cmi ${h>=n?'ok':''}" data-item="${id}" title="${esc(ITEMS[id].name)}" aria-label="${esc(ITEMS[id].name)}: ${Math.min(h,n)} / ${n}" tabindex="0"><img src="${itemIconURL(id)}" alt=""><b>${Math.min(h,n)}/${n}</b></span>`;}).join('')}<span class="cm ${P.gold>=TG_GOLD?'ok':''}">${fmt(TG_GOLD)} ${bcT('gold','โกลด์')}</span></div>`+
    `<div class="bdrad"><b>${bcT('Pick whose marks to use','เลือกตราบอสที่จะใช้ (ตัวไหนก็ได้)')} <span class="tgn${pl.got>=TG_MARKS?' ok':''}">${pl.got}/${TG_MARKS}</span></b>`+
    (B.length?`<div class="bdrads">${B.map(b=>{const u=pl.use[b]||0,on=TGUI.src.includes(b),pic=typeof mobPicURL==='function'?mobPicURL(b):'';return `<button class="bdr${on?' on':''}" data-act="tgsrc" data-arg="${b}" aria-pressed="${on}">${pic?`<img class="tgpic" src="${pic}" alt="">`:''}<span>${esc(MOBS[b].name)}</span><small>${u?bcT(`uses ${u} of ${bcMarks(b)}`,`ใช้ ${u} จาก ${bcMarks(b)}`):bcT(`${bcMarks(b)} marks`,`มี ${bcMarks(b)} ตรา`)}</small></button>`;}).join('')}</div>`:`<div class="ds">${bcT('No boss marks yet. Help beat a boss to earn one.','ยังไม่มีตราบอส ช่วยล้มบอส 1 ครั้งได้ 1 ตรา')}</div>`)+`</div>`+
    `<button class="btn bdgo${arm?' bcarm':''}" data-act="tgmake" ${ok?'':'disabled'}>${arm?bcT('Tap again to smelt','แตะอีกครั้งเพื่อหลอม'):bcT('Smelt Sigil Tongs','หลอมคีมถอดซิกิล 1 อัน')}</button>`+
    `<div class="ds tgsrcs">${bcT('Tongs Shards: any boss 15%, a world boss always drops one. They can be traded.','Tongs Shard: บอสทั่วไปดรอป 15% บอสโลกดรอปแน่นอน 1 ชิ้น ซื้อขายกันได้')}</div></div>`;}
PANEL_ACTS.tgsrc=b=>{const i=TGUI.src.indexOf(b);if(i>=0)TGUI.src.splice(i,1);else if(bcMarks(b)>0&&tgPlan().got<TG_MARKS)TGUI.src.push(b);TGUI.arm=0;sfx('click');refreshPanel();};
PANEL_ACTS.tgmake=()=>{if(!P||P.dead)return;
  if(!atGarrow()){addLog(bcT('Only Smith Garrow at the Forge Royal in Aurelmark can smelt these.','หลอมได้ที่ช่างแกร์โรว์ โรงตีเหล็กหลวงใน Aurelmark เท่านั้น'),'l-bad');return;}
  if(typeof soHeld==='function'&&soHeld()){addLog(bcT('Finish your trade or close your shop first.','จบการแลกเปลี่ยนหรือปิดร้านก่อน'),'l-bad');return;}
  if(!tgCan()){refreshPanel();return;}
  if(Date.now()>=TGUI.arm){const a=TGUI.arm=Date.now()+4000;sfx('click');refreshPanel();setTimeout(()=>{if(TGUI.arm===a){TGUI.arm=0;if(!panel.hidden&&bcOpen())refreshPanel();}},4100);return;}
  TGUI.arm=0;for(const [b,n] of Object.entries(tgPlan().use))P.bossMk[b]=bcMarks(b)-n;for(const [id,n] of Object.entries(TG_NEED))takeItem(id,n);P.gold-=TG_GOLD;giveItem('sigiltongs',1);
  sfx('rare');fx.push({k:'ring',x:P.x,y:P.y,r:46,col:'#ffcf6a',t0:now,dur:.7});addLog(bcT('◆ Garrow smelted a pair of Sigil Tongs for you.','◆ หลอมสำเร็จ: ได้ Sigil Tongs 1 อัน'),'l-rare');save();refreshPanel();};
// in Aurelmark the Boss tab opens on the tongs, the one thing here that only Garrow does
{const _o=openPanel;openPanel=function(k){if(k==='smith'&&(typeof panelKind==='undefined'||panelKind!=='smith')&&typeof BDUI!=='undefined')BDUI.on=inCapital()?2:BDUI.on===2?0:BDUI.on;return _o.apply(this,arguments);};}

/* ---------- at Dorn's: how many tongs a sigil takes, and where to get them ---------- */
const soTongs=id=>{const r=(ITEMS[id]||{}).radiant;return soBoss(id)?(r?3:2):r?1:0;};
const soTongHtml=()=>`<div class="sogold sotong"><span><img src="${itemIconURL('sigiltongs')}" alt=""> ${sgT('Your Sigil Tongs','คีมถอดซิกิลของคุณ')}</span><b>${haveN('sigiltongs')}</b></div>`+
  `<div class="sub">${sgT('Radiant sigils use 1, boss sigils 2, Radiant boss sigils 3. Plain sigils use none.','Radiant ใช้ 1 อัน ซิกิลบอส 2 อัน Radiant ของบอส 3 อัน ซิกิลธรรมดาไม่ต้องใช้')}</div>`+
  `<button class="bdhow" data-act="tghow" aria-expanded="${TGUI.how}">✦ ${sgT('Where do I get Sigil Tongs?','หาคีมได้จากไหน?')} <i>${TGUI.how?'▲':'▼'}</i></button>`+(TGUI.how?tgWays():'');
const tgWays=()=>`<div class="bdways" data-noi18n><ul>`+[
  bcT('Collect 3 Tongs Shards: any boss 15%, a world boss always drops one','เก็บ Tongs Shard 3 ชิ้น: บอสทั่วไปดรอป 15% บอสโลกดรอปแน่นอน 1 ชิ้น'),
  bcT(`Smelt them at Smith Garrow (Forge Royal, Aurelmark): Boss tab, with ${TG_MARKS} boss marks, 10 Ember Ore, 10 Glintstone and ${fmt(TG_GOLD)} gold`,`นำไปหลอมที่ช่างแกร์โรว์ (โรงตีเหล็กหลวง Aurelmark) แท็บของบอส ใช้ตราบอส ${TG_MARKS} ตรา Ember Ore 10 Glintstone 10 และ ${fmt(TG_GOLD)} โกลด์`),
  bcT('Or buy the shards or tongs from other players','หรือซื้อเศษคีมกับคีมจากผู้เล่นคนอื่น')].map(t=>`<li>${t}</li>`).join('')+`</ul></div>`;
PANEL_ACTS.tghow=()=>{TGUI.how=!TGUI.how;sfx('click');refreshPanel();};
{const _sc=showItemCard;showItemCard=function(id){const x=_sc.apply(this,arguments),c=document.getElementById('itemCard');
  if((id==='sigiltongs'||id==='tongshard')&&c&&!c.hidden){for(const e of c.querySelectorAll('.ds.muted'))if(/^(Not dropped by monsters|มอนสเตอร์ไม่ดรอป)/.test(e.textContent))e.remove();c.insertAdjacentHTML('beforeend',tgWays());}return x;};}

/* ---------- pictures: gold-banded steel tongs holding a violet sigil; the shard is one broken jaw of them ---------- */
function tgArm(g,m){g.save();g.translate(16,0);g.scale(m,1);g.lineCap='round';g.lineJoin='round';const p=()=>{g.beginPath();g.moveTo(-7.6,28.6);g.quadraticCurveTo(-6,21,0,17);g.bezierCurveTo(6.6,12.6,8.4,8,3.4,3.6);};
  g.strokeStyle='#241c1a';g.lineWidth=6;p();g.stroke();const s=g.createLinearGradient(-8,28,8,3);s.addColorStop(0,'#7a8494');s.addColorStop(.6,'#c4ccd8');s.addColorStop(1,'#f0f4fa');g.strokeStyle=s;g.lineWidth=3.3;p();g.stroke();
  g.strokeStyle='#241c1a';g.lineWidth=6.4;g.beginPath();g.moveTo(-7.7,28.4);g.quadraticCurveTo(-7,25,-5.4,22.6);g.stroke();g.strokeStyle='#b4502c';g.lineWidth=3.7;g.stroke();g.restore();}
function drawTongsIcon(g){g.save();const r=g.createRadialGradient(16,8.6,0,16,8.6,9);r.addColorStop(0,'rgba(190,140,255,.75)');r.addColorStop(1,'rgba(150,90,255,0)');g.fillStyle=r;g.beginPath();g.arc(16,8.6,9,0,7);g.fill();
  tgArm(g,-1);tgArm(g,1);g.lineJoin='round';g.strokeStyle='#241c1a';g.lineWidth=1.4;g.fillStyle='#ffc84a';g.beginPath();g.arc(16,17,2.9,0,7);g.fill();g.stroke();
  g.fillStyle='#a878ff';g.beginPath();g.moveTo(16,3.8);g.lineTo(20,8.8);g.lineTo(16,13.8);g.lineTo(12,8.8);g.closePath();g.fill();g.stroke();g.fillStyle='#e8d8ff';g.beginPath();g.moveTo(16,5.6);g.lineTo(16,9);g.lineTo(13.4,8.8);g.closePath();g.fill();g.restore();}
function drawTongShardIcon(g){const O='#241c1a';g.save();g.lineJoin='round';g.lineCap='round';const m=g.createLinearGradient(6,5,26,28);m.addColorStop(0,'#f0f4fa');m.addColorStop(.5,'#a8b2c2');m.addColorStop(1,'#5e6878');
  g.fillStyle=m;g.strokeStyle=O;g.lineWidth=1.7;g.beginPath();g.moveTo(9,27);g.lineTo(7,21.5);g.lineTo(10.4,20.6);g.bezierCurveTo(16,17,19.4,13,13.4,6.2);g.lineTo(18,3.6);g.bezierCurveTo(28,10,25.4,20,16.6,24.4);g.lineTo(14.8,28.4);g.lineTo(12.4,25.6);g.closePath();g.fill();g.stroke();
  g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=1.2;g.beginPath();g.moveTo(18.4,6.4);g.bezierCurveTo(23.6,11,22.4,16.6,17,20.6);g.stroke();
  g.fillStyle='#ffc84a';g.strokeStyle=O;g.lineWidth=1.3;g.beginPath();g.moveTo(18.6,16.2);g.lineTo(23.2,18.8);g.lineTo(20.8,22);g.lineTo(16.4,19);g.closePath();g.fill();g.stroke();g.restore();}
addEventListener('load',()=>{try{const _d=drawItemIcon;drawItemIcon=function(g,id){return id==='sigiltongs'?drawTongsIcon(g):id==='tongshard'?drawTongShardIcon(g):_d.apply(this,arguments);};
  for(const k of ['sigiltongs','tongshard']){if(typeof ICON_CANVAS!=='undefined')delete ICON_CANVAS[k];if(typeof ICON_CACHE!=='undefined')delete ICON_CACHE[k];}}catch(e){}});
{const st=document.createElement('style');st.textContent=`
#panel .bdr small{font:700 11px/1.4 var(--ui);color:#6a4a20}#panel .bdr.on small{color:#1e6a2a}#panel .bdr .tgpic{width:38px;height:38px;object-fit:contain}
#panel .tgn{display:inline-block;margin-left:4px;padding:0 8px;border-radius:9px;background:#fff3d0;color:#8a2a1a}#panel .tgn.ok{background:#e2f4da;color:#1e6a2a}
#panel .bdcard .tgsrcs{margin-top:9px;color:#5a3a1a;font-size:12.5px;line-height:1.55}
#panel .sotong+.sub{color:#f0dcb0;line-height:1.55}
#panel .sotong span{display:flex;align-items:center;gap:7px}#panel .sotong img{width:26px;height:26px}
#panel .bdhow+.bdways{margin:8px 0;padding:8px 10px;border-radius:9px;background:linear-gradient(#fff6dc,#f1dfb2);color:#4a2c12}
#panel .bdrad .bdhow+.bdways{padding:0;background:none}`;document.head.appendChild(st);}

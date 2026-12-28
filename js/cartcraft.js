"use strict";
/* ================= build your own pushcart (v2.3.525, user request: "the cart should be crafted instead of bought") =================
   Wenna no longer rents carts. Brannoc the Smith (or Smith Garrow in Aurelmark) builds one in the Smith window's Cart tab
   from three parts made of monster materials, then upgrades it in tiers:
     1 Basic Cart   60 stacks,  5,000 weight  (wood, no iron)
     2 Sturdy Cart 100 stacks,  8,000 weight  (iron bands and tyres: the old rented cart)
     3 Grand Cart  130 stacks, 10,000 weight  (painted, a canvas hood and a lantern)
   Heroes who already rented a cart keep it as a Sturdy Cart, so nobody loses anything. The tier is saved (cartTier) and
   other players see your cart's look (presence field ctt). */
const CART_TIERS=[null,
  {n:'Basic Cart',th:'รถเข็นธรรมดา',max:60,w:5000,gold:800,parts:[
    {n:'Wheels',th:'ล้อ',ic:'⚙',mats:{shell:12,sap:10}},
    {n:'Frame',th:'โครงรถ',ic:'▦',mats:{sap:15,thorn:8}},
    {n:'Cover',th:'ผ้าคลุม',ic:'◒',mats:{pelt:6,tuft:15}}]},
  {n:'Sturdy Cart',th:'รถเข็นทนทาน',max:100,w:8000,gold:3000,parts:[
    {n:'Iron tyres',th:'ขอบล้อเหล็ก',ic:'⚙',mats:{emberore:4}},
    {n:'Shell plates',th:'แผ่นเกราะ',ic:'▦',mats:{carapace:10}},
    {n:'Hide straps',th:'สายหนัง',ic:'◒',mats:{pelt:10,thorn:10}}]},
  {n:'Grand Cart',th:'รถเข็นชั้นยอด',max:130,w:10000,gold:8000,parts:[
    {n:'Frost-hard axle',th:'เพลาน้ำแข็ง',ic:'⚙',mats:{shard:10}},
    {n:'Fur-lined hood',th:'หลังคาขนสัตว์',ic:'◒',mats:{fur:8}},
    {n:'Troll-hide bed',th:'พื้นหนังโทรล',ic:'▦',mats:{trollhide:6}}]}];
const ccTh=()=>typeof LANG!=='undefined'&&LANG==='th';
const ccT=(en,th)=>ccTh()?th:en;
// the tier of your cart (0 = none); a rented cart from before is a Sturdy Cart
function cartTier(){if(!hasCart())return 0;if(!(P.cartTier>=1&&P.cartTier<=3))P.cartTier=2;return P.cartTier;}
function cartSync(){const t=cartTier();if(!t)return;CART_MAX=CART_TIERS[t].max;CART_WEIGHT=CART_TIERS[t].w;}
if(typeof SAVE_EXTRA!=='undefined')for(const k of ['cartTier','cartAuto','cartSkin'])if(!SAVE_EXTRA.includes(k))SAVE_EXTRA.push(k);
setInterval(()=>{try{cartSync();}catch(e){}},500);
{const _cp=cartPut;cartPut=function(){cartSync();return _cp.apply(this,arguments);};}
if(typeof cartFits==='function'){const _cf=cartFits;cartFits=function(){cartSync();return _cf.apply(this,arguments);};}
{const _pc=PANELS.cart;PANELS.cart=function(){cartSync();let h=_pc.apply(this,arguments);const t=cartTier();
  if(t)h=h.replace('<h2>🛒 Pushcart</h2>',`<h2>🛒 ${esc(ccT(CART_TIERS[t].n,CART_TIERS[t].th))} <span class="cctier">${'★'.repeat(t)}${'☆'.repeat(3-t)}</span></h2>`);return h;};}
// what the next step needs: the mats of all its parts added up
function ccNeed(t){const m={};for(const pt of CART_TIERS[t].parts)for(const [id,k] of Object.entries(pt.mats))m[id]=(m[id]||0)+k;return m;}
const ccHave=id=>(invFind(id)||{}).n||0;
const ccReady=t=>P.gold>=CART_TIERS[t].gold&&Object.entries(ccNeed(t)).every(([id,k])=>ccHave(id)>=k);
const ccFrom=id=>typeof dropFrom==='function'?dropFrom(id):[];
function ccChip(id,k){const have=ccHave(id),from=ccFrom(id),it=ITEMS[id]||{name:id};
  const tip=it.name+(from.length?' · '+ccT('dropped by ','ดรอปจาก ')+from.join(', '):id==='emberore'?' · '+ccT('sold in the Ore tab','ซื้อได้ที่แท็บแร่'):'');
  return `<span class="cmi ${have>=k?'ok':''}" data-item="${id}" title="${esc(tip)}" aria-label="${esc(tip+': '+Math.min(have,k)+' / '+k)}" tabindex="0">${typeof itemIconURL==='function'?`<img src="${itemIconURL(id)}" alt="">`:''}<b>${Math.min(have,k)}/${k}</b></span>`;}
// (v2.3.674, a player thought their job could not build one: the button was just grey) say what is missing, and what lies in Storage
const ccNear=()=>!!(Z&&Z.npcs&&Z.npcs.some(n=>n.role==='smith'&&dist(P,n)<170));
function ccWhy(t){const c=CART_TIERS[t],need=ccNeed(t),miss=Object.entries(need).filter(([id,k])=>ccHave(id)<k),out=[];
  const sto=id=>(P.storage||[]).reduce((n,e)=>n+(e.id===id?e.n||0:0),0);
  if(miss.length)out.push(ccT('Still needed: ','ยังขาด: ')+miss.map(([id,k])=>`${ITEMS[id].name} ×${k-ccHave(id)}`).join(', '));
  if(P.gold<c.gold)out.push(ccT(`You need ${fmt(c.gold-P.gold)} more gold`,`ขาดอีก ${fmt(c.gold-P.gold)} โกลด์`));
  const s=miss.filter(([id])=>sto(id)>0);if(s.length)out.push(ccT('In your Storage (take it out first): ','มีอยู่ในคลัง ต้องเอาออกมาก่อน: ')+s.map(([id])=>`${ITEMS[id].name} ×${sto(id)}`).join(', '));
  return out;}
// the Cart tab of the Smith window
function cartCraftHtml(){cartSync();const cur=cartTier(),next=cur+1,th=ccTh();
  let h=`<div class="sboard smboard ccboard">`;
  // the three tiers as a ladder
  h+=`<div class="ccladder">`+[1,2,3].map(t=>{const c=CART_TIERS[t],st=t<=cur?'have':t===next?'next':'lock';
    const own=t<=cur&&cur>1,on=own&&t===cartSkin();
    return `<${own?`button type="button" data-act="cartskin" data-arg="${t}" aria-pressed="${on}"`:'div'} class="cctile ${st}${on?' use':''}"><canvas class="ccpic" width="96" height="72" data-tier="${t}"></canvas><div class="nm">${esc(th?c.th:c.n)}</div><div class="ds">${c.max} ${ccT('stacks','ช่อง')} · ${fmt(c.w)} ${ccT('wt','น้ำหนัก')}</div>${own?`<span class="ccuse">${on?ccT('In use','ใช้อยู่'):ccT('Use this','เลือกใช้')}</span>`:''}${t<=cur?`<b class="ccok">✓</b>`:''}</${own?'button':'div'}>`;}).join('')+`</div>`;
  if(cur>1)h+=`<div class="smnote" data-noi18n>${ccT(`Pick the cart you like the look of. It always holds as much as your best one: ${CART_TIERS[cur].max} stacks, ${fmt(CART_TIERS[cur].w)} weight.`,`เลือกคันที่ชอบได้เลย ทุกคันจุเท่าคันที่ดีที่สุดของคุณ: ${CART_TIERS[cur].max} ช่อง น้ำหนัก ${fmt(CART_TIERS[cur].w)}`)}</div>`;
  if(next>3){h+=`<div class="ccdone">${ccT('Your Grand Cart is the finest cart Brannoc can make. Enjoy the ride!','รถเข็นชั้นยอดคือรถที่ดีที่สุดที่ช่างทำได้แล้ว ขอให้สนุกกับการเดินทาง!')}</div></div>`;return h;}
  const c=CART_TIERS[next],ok=ccReady(next);
  h+=`<div class="ccnext"><div class="cchead">${cur?ccT('Upgrade to','อัปเกรดเป็น'):ccT('Build a','สร้าง')} <b>${esc(th?c.th:c.n)}</b>`+
    `<span class="muted"> · ${cur?`${CART_TIERS[cur].max}→${c.max} ${ccT('stacks','ช่อง')}, ${fmt(CART_TIERS[cur].w)}→${fmt(c.w)} ${ccT('weight','น้ำหนัก')}`:`${c.max} ${ccT('stacks','ช่อง')}, ${fmt(c.w)} ${ccT('weight','น้ำหนัก')}`}</span></div>`;
  h+=`<div class="ccparts">`+c.parts.map(pt=>{const done=Object.entries(pt.mats).every(([id,k])=>ccHave(id)>=k);
    return `<div class="ccpart${done?' ok':''}"><span class="ccic">${pt.ic}</span><div class="grow"><div class="nm">${esc(th?pt.th:pt.n)}${done?' <b class="ccok2">✓</b>':''}</div><div class="cmats">${Object.entries(pt.mats).map(([id,k])=>ccChip(id,k)).join('')}</div></div></div>`;}).join('')+`</div>`;
  const why=ccWhy(next),near=panelKind==='smith'||ccNear();
  if(why.length)h+=`<div class="ccwhy" data-noi18n>${why.map(x=>`<div>${esc(x)}</div>`).join('')}</div>`;
  if(!near)h+=`<div class="ccwhy at" data-noi18n>${ccT('Bring everything to Brannoc the Smith in Hearthvale (or Smith Garrow in Aurelmark): the Cart tab.','นำของทั้งหมดไปหาช่าง Brannoc ที่ Hearthvale (หรือช่าง Garrow ที่ Aurelmark) แล้วเปิดแท็บรถเข็น')}</div>`;
  h+=`<div class="ccbuy"><span class="gold ${P.gold>=c.gold?'':'low'}">${fmt(c.gold)} gold</span><button class="btn ccgo" data-act="cartbuild" ${ok&&near?'':'disabled'}>${cur?ccT('Upgrade','อัปเกรด'):ccT('Build the cart','สร้างรถเข็น')}</button></div>`;
  if(!cur)h+=`<div class="smnote">${ccT('Every job can build a cart. Tap a material to see which monsters drop it. Your cart rolls along behind you and carries a second load.','ทุกอาชีพสร้างรถเข็นได้ แตะวัตถุดิบเพื่อดูว่ามอนสเตอร์ตัวไหนดรอป รถเข็นจะตามหลังคุณและบรรทุกของได้อีกชุด')}</div>`;
  h+=`</div></div>`;return h;}
PANEL_ACTS.cartbuild=()=>{const cur=cartTier(),next=cur+1;if(next>3||!ccReady(next)||(panelKind!=='smith'&&!ccNear()))return;const c=CART_TIERS[next];
  for(const [id,k] of Object.entries(ccNeed(next)))takeItem(id,k);P.gold-=c.gold;if(!hasCart())P.cart=[];P.cartTier=next;delete P.cartSkin;cartSync();
  ccCelebrate(next);
  addLog(cur?ccT(`Brannoc upgrades your cart: ${c.n}! It holds ${c.max} stacks and ${fmt(c.w)} weight now.`,`ช่างอัปเกรดรถเข็นเป็น${c.th}แล้ว! บรรทุกได้ ${c.max} ช่อง น้ำหนัก ${fmt(c.w)}`)
    :ccT(`Brannoc builds your ${c.n}! Open it from the Items window or with /cart.`,`ช่างสร้าง${c.th}ให้แล้ว! เปิดได้จากหน้าต่างไอเท็มหรือพิมพ์ /cart`),'l-good');
  if(typeof rebuildHotbar==='function')rebuildHotbar();refreshPanel();save();};
// a small hammer-and-sparkle moment, and a woody knock with a bright chime
const CC_COL=[null,'#d8a868','#c8d0dc','#ffd070'];
FXK.ccBuild=(f,a)=>{const c=ctx,col=CC_COL[f.tier]||'#ffd070';c.save();c.globalCompositeOperation='lighter';
  // a ring that opens, and sparks that hop up
  c.globalAlpha=(1-a)*.8;c.strokeStyle=col;c.lineWidth=2.2*(1-a)+.6;c.beginPath();c.ellipse(f.x,f.y,10+a*30,(10+a*30)*.45,0,0,7);c.stroke();
  for(let i=0;i<9;i++){const k=i/9*6.283+f.seed,r=6+a*26,x=f.x+Math.cos(k)*r,y=f.y-8+Math.sin(k)*r*.45-Math.sin(a*Math.PI)*(10+i%3*5);
    c.globalAlpha=(1-a);c.fillStyle=i%2?'#fff':col;c.beginPath();c.arc(x,y,1.6*(1-a)+.5,0,7);c.fill();}
  // a little star over the cart
  const s=Math.sin(Math.min(1,a*2)*Math.PI)*7;if(s>.3){c.globalAlpha=1-a;c.fillStyle='#fff';c.beginPath();for(let i=0;i<8;i++){const k=i*Math.PI/4,r=i%2?s*.3:s;c.lineTo(f.x+Math.cos(k)*r,f.y-26+Math.sin(k)*r);}c.closePath();c.fill();}
  c.restore();};
function ccCelebrate(t){fx.push({k:'ccBuild',x:P.x,y:P.y,tier:t,seed:Math.random()*6,t0:now,dur:.9});
  if(typeof AU==='undefined'||!AU.ctx||!AU.sfx||typeof tone!=='function')return;const t0=AU.ctx.currentTime;
  try{for(let i=0;i<3;i++){tone({f:220-i*12,f2:150,dur:.09,vol:.08,t:t0+i*.13,type:'triangle',lp:900});if(typeof noise==='function')noise({ft:'bandpass',f:1400,q:3,dur:.04,vol:.05,t:t0+i*.13});}
    const notes=t===3?[523,659,784,1047]:t===2?[523,659,784]:[523,784];notes.forEach((f,i)=>tone({f,dur:.32,vol:.05,t:t0+.42+i*.08,type:'sine'}));}catch(e){}}
// the little cart pictures on the ladder (drawn once per render)
function ccDrawPic(cv){const t=+cv.dataset.tier,g=cv.getContext('2d');if(!g)return;g.clearRect(0,0,96,72);g.lineJoin='round';g.lineCap='round';
  const wood=t===1?'#a8783e':t===2?'#8a5a2c':'#9a3228',dark=t===1?'#6a4422':t===2?'#4a2c12':'#5a1a14',OL='#2a1608';
  g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(48,62,30,6,0,0,7);g.fill();
  // shafts
  g.strokeStyle=OL;g.lineWidth=3.4;g.beginPath();g.moveTo(66,40);g.lineTo(90,30);g.stroke();g.strokeStyle='#9a6a34';g.lineWidth=2;g.stroke();
  // box
  g.fillStyle=wood;g.strokeStyle=OL;g.lineWidth=1.6;g.beginPath();g.rect(18,30,50,20);g.fill();g.stroke();
  g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;for(const y of [37,44]){g.beginPath();g.moveTo(19,y);g.lineTo(67,y);g.stroke();}
  if(t>=2){g.strokeStyle='#3a3a40';g.lineWidth=2;for(const x of [23,63]){g.beginPath();g.moveTo(x,30);g.lineTo(x,50);g.stroke();}}
  g.strokeStyle=t===3?'#e0b850':'#a8743c';g.lineWidth=2;g.beginPath();g.moveTo(18,30);g.lineTo(68,30);g.stroke();
  if(t===3){// hood and lantern
    g.fillStyle='#efe2c0';g.strokeStyle=OL;g.lineWidth=1.4;g.beginPath();g.moveTo(20,30);g.bezierCurveTo(20,8,54,8,54,30);g.closePath();g.fill();g.stroke();
    g.strokeStyle='rgba(120,90,50,.45)';g.lineWidth=1;for(const x of [29,37,45]){g.beginPath();g.moveTo(x,30);g.quadraticCurveTo(x,14,x+1,13);g.stroke();}
    g.strokeStyle=OL;g.lineWidth=1.6;g.beginPath();g.moveTo(66,30);g.lineTo(66,14);g.stroke();
    const gr=g.createRadialGradient(66,14,0,66,14,11);gr.addColorStop(0,'rgba(255,210,110,.9)');gr.addColorStop(1,'rgba(255,210,110,0)');g.fillStyle=gr;g.beginPath();g.arc(66,14,11,0,7);g.fill();
    g.fillStyle='#ffd070';g.strokeStyle=OL;g.lineWidth=1;g.beginPath();g.rect(63.5,11,5,6);g.fill();g.stroke();}
  else if(t>=1){g.fillStyle='#c8b080';g.strokeStyle=OL;g.lineWidth=1;g.beginPath();g.arc(36,27,6,0,7);g.fill();g.stroke();if(t===2){g.fillStyle='#c8985a';g.beginPath();g.rect(46,20,12,10);g.fill();g.stroke();}}
  // wheel: solid planks on the Basic Cart, six spokes on the Sturdy, eight red ones on the Grand
  const wr=t===1?9:t===3?12:11;
  if(t===1){g.fillStyle='#a8783e';g.strokeStyle=OL;g.lineWidth=2;g.beginPath();g.arc(42,52,wr,0,7);g.fill();g.stroke();g.strokeStyle='rgba(60,34,14,.6)';g.lineWidth=1;for(const x of [39,45]){g.beginPath();g.moveTo(x,44);g.lineTo(x,60);g.stroke();}}
  else{g.strokeStyle=OL;g.lineWidth=4.5;g.beginPath();g.arc(42,52,wr,0,7);g.stroke();g.strokeStyle='#4a4a52';g.lineWidth=2.6;g.stroke();
    const n=t===3?8:6;g.strokeStyle=t===3?'#c84a38':'#a8743c';g.lineWidth=1.5;for(let k=0;k<n;k++){const a=k*2*Math.PI/n;g.beginPath();g.moveTo(42,52);g.lineTo(42+Math.cos(a)*(wr-2.5),52+Math.sin(a)*(wr-2.5));g.stroke();}}
  if(t===2){g.strokeStyle='#3a3a40';g.lineWidth=1;g.beginPath();g.moveTo(18,32);g.lineTo(14,36);g.stroke();g.fillStyle='#8a929c';g.strokeStyle=OL;g.beginPath();g.moveTo(10,36);g.lineTo(18,36);g.lineTo(17,44);g.lineTo(11,44);g.closePath();g.fill();g.stroke();}
  if(t===3){g.strokeStyle=OL;g.lineWidth=1.3;g.beginPath();g.moveTo(22,14);g.lineTo(22,3);g.stroke();g.fillStyle='#d83a2c';g.beginPath();g.moveTo(22,3);g.lineTo(13,6);g.lineTo(22,8);g.closePath();g.fill();g.stroke();}
  g.fillStyle=t===3?'#e0b850':'#5a5a64';g.beginPath();g.arc(42,52,2.4,0,7);g.fill();}
{const _rpCC=refreshPanel;refreshPanel=function(){const r=_rpCC.apply(this,arguments);try{if(panel)panel.querySelectorAll('canvas.ccpic').forEach(ccDrawPic);}catch(e){}return r;};}
// other players see your cart's tier
if(typeof cartPresence==='function'){/* net.js sends ct=1; ctt carries the tier (read in net.js as o.ctt) */}
// (v2.3.759, user request) any cart you own can be the one that rolls behind you; it carries what your best cart carries
const cartSkin=()=>{const t=cartTier();return P.cartSkin>=1&&P.cartSkin<=t?Math.floor(P.cartSkin):t;};
PANEL_ACTS.cartskin=a=>{const t=+a;if(!(t>=1&&t<=cartTier())||t===cartSkin())return;P.cartSkin=t;sfx('click');addLog(ccT(`You pull your ${CART_TIERS[t].n} now.`,`เปลี่ยนมาใช้${CART_TIERS[t].th}แล้ว`),'l-sys');refreshPanel();save();};
const cartTierOf=p=>p===P?cartSkin()||2:(p.ctt>=1&&p.ctt<=3?p.ctt:2);
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Brannoc builds your .*$/,'ช่างสร้างรถเข็นให้แล้ว! เปิดได้จากหน้าต่างไอเท็มหรือพิมพ์ /cart']);
(function(){const st=document.createElement('style');st.textContent=`
#panel .ccboard{display:flex;flex-direction:column;gap:10px}
#panel .ccladder{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
#panel .cctile{position:relative;text-align:center;border:1px solid rgba(200,160,100,.35);border-radius:10px;padding:6px 4px;background:rgba(40,26,14,.35)}
#panel .cctile.next{border-color:#e0b050;box-shadow:0 0 0 1px rgba(224,176,80,.5) inset,0 0 10px rgba(224,176,80,.25)}
#panel button.cctile{font:inherit;color:inherit;cursor:pointer;width:100%;min-width:0}#panel .cctile.use{border-color:#ffd060;box-shadow:0 0 0 2px #ffd060,0 0 12px rgba(255,208,96,.35)}
#panel .ccuse{display:block;margin:6px auto 2px;padding:3px 6px;border-radius:9px;font-size:12px;font-weight:800;line-height:1.6;background:linear-gradient(#ffd86a,#e8a42a);color:#3a2008}#panel .cctile.use .ccuse{background:#2f6a2a;color:#eaffde}
#panel .cctile.lock{opacity:.55}#panel .cctile.lock .ccpic{filter:grayscale(.7)}
#panel .cctile .ccpic{width:72px;height:54px;display:block;margin:0 auto}
#panel .cctile .nm{font-size:12.5px;font-weight:700}#panel .cctile .ds{font-size:11px;opacity:.8}
#panel .ccok{position:absolute;top:4px;right:6px;color:#8fe08f}#panel .ccok2{color:#8fe08f}
#panel .cchead{font-size:14px;margin-bottom:6px}
#panel .ccparts{display:flex;flex-direction:column;gap:6px}
#panel .ccpart{display:flex;gap:8px;align-items:center;padding:6px 8px;border-radius:8px;background:rgba(0,0,0,.18);border:1px solid rgba(255,255,255,.06)}
#panel .ccpart.ok{border-color:rgba(143,224,143,.35)}
#panel .ccic{width:28px;height:28px;display:grid;place-items:center;border-radius:50%;background:rgba(224,176,80,.18);color:#f0c870;font-size:16px;flex:none}
#panel .ccpart .cmats{display:flex;flex-wrap:wrap;gap:4px;margin-top:3px}
#panel .ccbuy{display:flex;align-items:center;justify-content:flex-end;gap:10px;margin-top:8px}
#panel .ccbuy .gold.low{color:#e07060}#panel .ccgo{min-width:130px}
#panel .ccwhy{margin-top:8px;padding:7px 10px;border-radius:8px;background:rgba(224,112,80,.14);border:1px solid rgba(224,130,96,.45);font-size:13px;line-height:1.5}#panel .ccwhy.at{background:rgba(224,176,80,.12);border-color:rgba(224,176,80,.4)}
#panel .ccdone{text-align:center;padding:10px;opacity:.9}
#panel .cctier{color:#f0c060;font-size:.8em;letter-spacing:1px}`;document.head.appendChild(st);})();
// (user request: "I don't see another player's cart") drawOther builds a fresh hero for drawPlayer and left out the cart:
// pass their cart (ct) and its tier (ctt) through, the same way js/rebirth.js passes rb
if(typeof drawOther==='function'){const _doCT=drawOther;drawOther=function(o){if(!o||!o.ct)return _doCT.apply(this,arguments);
  const p=drawPlayer;drawPlayer=function(q,w){if(q&&q!==P){q.ct=1;q.ctt=o.ctt;}return p.apply(this,arguments);};try{return _doCT.apply(this,arguments);}finally{drawPlayer=p;}};}

// (v2.3.674) /craft has the Cart tab too, to look; building stays with the smiths
{const _pcCC=PANELS.craft;PANELS.craft=function(){if(CRAFT.tab!=='cart'||panelKind==='smith')return _pcCC.apply(this,arguments);
  return craftHead(ccT('Cart','รถเข็น'),ccT('Every job can build one from monster materials.','ทุกอาชีพสร้างได้จากวัตถุดิบมอนสเตอร์'))+cartCraftHtml();};
  const _ctCC=PANEL_ACTS.crafttab;PANEL_ACTS.crafttab=k=>{if(k==='cart'){CRAFT.tab='cart';sfx('click');refreshPanel();return;}return _ctCC(k);};}

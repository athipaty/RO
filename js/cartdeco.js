"use strict";
/* ================= dress up your Grand Cart (v2.3.765, owner's idea) =================
   After the third cart there was nothing left to do with it. Now its owner can repaint it (six colours) and put one
   ornament on it (guild flag, flowers, a string of lanterns, bells, a kitten). Looks only: every cart carries the same.
   Unlocked once at a smith (Cart tab), kept for good, changed free of charge. Try anything on first.
     P.cartDeco = {p:[owned paints], d:[owned ornaments], s:[owned shapes, js/cartshape.js], cp cd cs: the ones in use}
   A paint belongs to the carriage: picking one brings the carriage back.
   js/cartlook.js draws the Grand Cart with CD_PAINT[o.pt] and calls cdDraw; other players get it as s.ctd (js/net.js). */
const CD_PAINT=[
  {n:'Crimson',th:'แดง',sw:'#b32a3a',body:'#b32a3a',far:'#4e1420',end:'#9a2232',endF:'#461220',floor:'#3a0e18',fel:'#8e2230',felD:'#4a121a',shaft:'#7a2430',gable:'#6a2230',hood:[250,240,216]},
  {n:'Royal blue',th:'น้ำเงิน',sw:'#2f5fc4',gold:20000,mats:{seaglass:15,riverreed:15},body:'#2f5fc4',far:'#15264e',end:'#264fa8',endF:'#132246',floor:'#0e1a3a',fel:'#274c9c',felD:'#142448',shaft:'#24458c',gable:'#1e3a78',hood:[236,244,255]},
  {n:'Forest green',th:'เขียว',sw:'#2f8a4a',gold:20000,mats:{glenmoss:15,ivyvine:15},body:'#2f8a4a',far:'#143a20',end:'#27753e',endF:'#12331c',floor:'#0d2816',fel:'#27703c',felD:'#12351c',shaft:'#2a6238',gable:'#1c5230',hood:[250,244,214]},
  {n:'Violet',th:'ม่วง',sw:'#7a3fb8',gold:20000,mats:{shadeveil:15,gloomspore:15},body:'#7a3fb8',far:'#321a50',end:'#68349e',endF:'#2c1646',floor:'#221036',fel:'#62309a',felD:'#2c1648',shaft:'#58308a',gable:'#472478',hood:[244,234,255],gem:'#ffd8f4'},
  {n:'Black and gold',th:'ดำทอง',sw:'#2c2a34',sw2:'#e8bc50',gold:40000,mats:{ashpearl:15,rustycoin:30},body:'#34313e',far:'#15131a',end:'#2a2833',endF:'#121016',floor:'#0e0c12',fel:'#2e2b36',felD:'#141218',shaft:'#2c2934',gable:'#1c1a22',hood:[74,68,84],gem:'#ff7a5a'},
  {n:'White and pink',th:'ขาวชมพู',sw:'#ffc4d6',sw2:'#ffffff',gold:40000,mats:{fairydust:15,pearlshard:15},body:'#ffbcd0',far:'#94566e',end:'#f7a6c0',endF:'#86495f',floor:'#6e3a4e',fel:'#f08fb0',felD:'#8a4a64',shaft:'#e88aaa',gable:'#d8749a',hood:[255,250,252],gem:'#ff6a9a'}];
const CD_DECO=[
  {n:'None',th:'ไม่ใส่'},
  {n:'Guild flag',th:'ธงกิลด์',gold:50000,mats:{glowsilk:20,wildpelt:15}},
  {n:'Flower garland',th:'พวงดอกไม้',gold:50000,mats:{nectar:15,bloomspore:20}},
  {n:'Lantern string',th:'สายโคมไฟ',gold:50000,mats:{lanterndust:20,minerlamp:15}},
  {n:'Golden bells',th:'กระดิ่งทอง',gold:50000,mats:{rustycoin:30,core:10}},
  {n:'Kitten',th:'ลูกแมว',gold:100000,mats:{otterpelt:20,crabclaw:20,fur:10}}];
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('cartDeco');
const cdList=k=>k==='p'?CD_PAINT:k==='s'?CD_SHAPE:CD_DECO;
function cdMine(){const o=P.cartDeco&&typeof P.cartDeco==='object'?P.cartDeco:{},ok=(a,L)=>Array.isArray(a)?[...new Set(a.filter(i=>Number.isInteger(i)&&i>0&&i<L.length))]:[];
  const r={p:ok(o.p,CD_PAINT),d:ok(o.d,CD_DECO),s:ok(o.s,CD_SHAPE)};r.cs=r.s.includes(o.cs)?o.cs:0;r.cp=r.p.includes(o.cp)?o.cp:0;r.cd=r.d.includes(o.cd)?o.cd:0;return r;}
// paint, ornament and guild badge of a hero's cart; ctd from the network is shape*100+paint*10+ornament
function cdOf(p){if(p===P){const m=cdMine();return {pt:m.cp,dc:m.cd,sh:m.cs,em:typeof myGuildTag==='function'&&myGuildTag()?myGuildTag().e:null};}
  const c=cdRead(p.ctd);return {pt:(c%100)/10|0,dc:c%10,sh:c/100|0,em:p.ctg&&p.ctg.e||null};}
const cdRead=v=>Number.isInteger(v)&&v>0&&(v/100|0)<CD_SHAPE.length&&((v%100)/10|0)<CD_PAINT.length&&v%10<CD_DECO.length?v:0;
const cdSend=()=>{const m=cdMine();return m.cs*100+m.cp*10+m.cd;};

/* ---- the ornaments. k: the cart's own tools from cartLook (pt, line, dot, add ...) ---- */
function cdDraw(id,k){const {c,o,pt,add,line,dot,fA,fB,mv,t,A0,A1,B,Z1,H0,H1,arch,top,aT,GO,OL,col}=k,sway=(s,a)=>Math.sin(t*(mv?6:1.7)+s)*(mv?a*1.6:a);
  if(id===1){ // a flag with the guild's badge, on a pole at the back of the hood
    const a=H0-1;add(60,()=>{const p0=pt(a,0,Z1+9),p1=pt(a,0,Z1+29),q=pt(a-10,0,Z1+29),s=q.x<p1.x-.5?-1:1,W=22,HH=14;
      c.strokeStyle=OL;c.lineWidth=3;c.beginPath();c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y-2);c.stroke();c.strokeStyle=GO;c.lineWidth=1.5;c.stroke();
      const wv=u=>Math.sin(t*(mv?8:2.6)-u*4.4)*u*(mv?2.6:1.5)+u*u*1.4,up=[],dn=[];for(let i=0;i<=10;i++){const u=i/10;up.push([p1.x+s*u*W,p1.y+wv(u)]);dn.push([p1.x+s*(u*W-(u===1?5:0)),p1.y+(i===10?HH/2:HH)+wv(u)]);}
      dn[10]=[p1.x+s*(W-5),p1.y+HH/2+wv(.8)];up[10]=[p1.x+s*W,p1.y+wv(1)];const lo=[p1.x+s*W,p1.y+HH+wv(1)];
      c.beginPath();up.forEach((v,i)=>i?c.lineTo(...v):c.moveTo(...v));c.lineTo(...dn[10]);c.lineTo(...lo);for(let i=9;i>=0;i--)c.lineTo(...dn[i]);c.closePath();c.fillStyle=col.body;c.fill();c.strokeStyle=OL;c.lineWidth=1.3;c.stroke();
      c.save();c.clip();c.strokeStyle=GO;c.lineWidth=2.6;c.beginPath();up.forEach((v,i)=>i?c.lineTo(v[0],v[1]+.6):c.moveTo(v[0],v[1]+.6));c.stroke();c.beginPath();[...dn.slice(0,10),lo].forEach((v,i)=>i?c.lineTo(v[0],v[1]-.6):c.moveTo(v[0],v[1]-.6));c.stroke();
      c.fillStyle='rgba(255,255,255,.14)';c.fillRect(p1.x+(s>0?W*.28:-W*.52),p1.y-4,W*.24,HH+9);c.restore();
      const ex=p1.x+s*W*.42,ey=p1.y+HH/2+wv(.42)+.3;if(o.em&&typeof drawEmblem==='function')drawEmblem(c,o.em,ex,ey,9.6);
      else{c.fillStyle='#fff3c8';c.beginPath();for(let i=0;i<10;i++){const r=i%2?1.9:4.4,u=-Math.PI/2+i*Math.PI/5;c.lineTo(ex+Math.cos(u)*r,ey+Math.sin(u)*r);}c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=.8;c.stroke();}
      c.fillStyle=GO;c.strokeStyle=OL;c.lineWidth=1;c.beginPath();c.arc(p1.x,p1.y-3,2.1,0,7);c.fill();c.stroke();});}
  else if(id===2){ // flowers and leaves round the hood's front edge and in swags along the side
    const C=['#ff8fb0','#fff6ea','#ffd24a','#b48cff','#ff7a6a'],fl=(v,r,i)=>{c.fillStyle='#5aa048';c.beginPath();c.ellipse(v.x-r*1.1,v.y+r*.5,r*.95,r*.45,.6,0,7);c.ellipse(v.x+r*1.1,v.y+r*.4,r*.95,r*.45,-.6,0,7);c.fill();
      c.beginPath();for(let k=0;k<5;k++){const u=k*1.2566+i,x=v.x+Math.cos(u)*r*.62,y=v.y+Math.sin(u)*r*.62;c.moveTo(x+r*.58,y);c.arc(x,y,r*.58,0,7);}c.strokeStyle='rgba(60,20,30,.65)';c.lineWidth=1;c.stroke();c.fillStyle=C[i%5];c.fill();c.fillStyle=i%5===2?'#f08a2a':'#ffc838';c.beginPath();c.arc(v.x,v.y,r*.38,0,7);c.fill();};
    add(52,()=>{const r=fA>0?arch(H1,2.5,1.2):arch(H0,-2.5,1.2);line(r,'#4f8f3e',2.2,1.2);r.forEach((q,i)=>fl(pt(...q),i%2?2.7:3.3,i));});
    add(53,()=>{const b=fB*(k.swagB||B+.6),n=3,q=[];for(let j=0;j<n;j++)for(let i=0;i<=6;i++){const u=(j+i/6)/n;q.push([aT(.05+.9*u),b,top(.05+.9*u)-Math.sin(Math.PI*i/6)*4.2-.4]);}line(q,'#4f8f3e',1.8,1.1);for(let j=0;j<n;j++){for(const i of [2,4])fl(pt(...q[j*7+i]),1.9,j*2+i);}for(let j=0;j<=n;j++)fl(pt(...q[Math.min(q.length-1,j*7)]),2.8,j+1);});}
  else if(id===3){ // paper lanterns on a line between two slim poles
    const zT=Z1+25,P0=[H0-1,0],P1=[A1+.5,0];
    for(const [q,z0] of [[P0,Z1+9],[P1,top(1)]])add(56,()=>{line([[q[0],0,z0],[q[0],0,zT+1]],col.shaft,1.7,1.5);dot(q[0],0,zT+1.6,1.6,GO,.9);});
    add(61,()=>{const n=5,C=['#ff6a4a','#ffc84a','#6ad48a','#5ab8ff','#ff8ad0'],at=u=>[P0[0]+(P1[0]-P0[0])*u,0,zT-Math.sin(Math.PI*u)*5.5],q=[];for(let i=0;i<=14;i++)q.push(at(i/14));line(q,'#3a2a1a',1.1);
      for(let i=0;i<n;i++){const v=pt(...at((i+.7)/(n+.4))),x=v.x+sway(i*1.3,.6),y=v.y+4.4,g=.85+.15*Math.sin(t*5+i*2);
        const h=c.createRadialGradient(x,y,1,x,y,10);h.addColorStop(0,`rgba(255,226,150,${.55*g})`);h.addColorStop(1,'rgba(255,210,120,0)');c.fillStyle=h;c.beginPath();c.arc(x,y,10,0,7);c.fill();
        c.fillStyle=C[i];c.strokeStyle=OL;c.lineWidth=1;c.beginPath();c.ellipse(x,y,3.7,3.5,0,0,7);c.fill();c.stroke();c.fillStyle=`rgba(255,250,214,${.6*g})`;c.beginPath();c.ellipse(x,y,1.6,2.6,0,0,7);c.fill();
        c.fillStyle='#5a3a1c';c.fillRect(x-1.7,y-4.5,3.4,1.4);c.fillRect(x-1.7,y+3,3.4,1.4);c.strokeStyle=C[i];c.lineWidth=1;c.beginPath();c.moveTo(x,y+4.4);c.lineTo(x+sway(i,.5)*.6,y+7);c.stroke();}});}
  else if(id===4){ // three bells under a red bow on the hood's front
    add(58,()=>{const e=fA>0?arch(H1,2.5,1)[4]:arch(H0,-2.5,1)[4],v=pt(...e),bell=(x,y,r,a)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle='#7a4a10';c.beginPath();c.arc(0,r*1.75,r*.38,0,7);c.fill();
        const g=c.createLinearGradient(-r,0,r,0);g.addColorStop(0,'#fff0a8');g.addColorStop(.45,'#f2bc3a');g.addColorStop(1,'#b06a14');c.fillStyle=g;c.strokeStyle=OL;c.lineWidth=1.1;c.beginPath();c.moveTo(-r*.35,0);c.bezierCurveTo(-r*.95,r*.2,-r*.7,r*1.1,-r*1.12,r*1.55);c.lineTo(r*1.12,r*1.55);c.bezierCurveTo(r*.7,r*1.1,r*.95,r*.2,r*.35,0);c.closePath();c.fill();c.stroke();
        c.strokeStyle='rgba(120,60,10,.6)';c.lineWidth=.8;c.beginPath();c.moveTo(-r*.8,r*1.15);c.lineTo(r*.8,r*1.15);c.stroke();c.restore();};
      bell(v.x-6,v.y-.5,3.9,.3+sway(0,.13));bell(v.x+6,v.y-.5,3.9,-.3+sway(1,.13));bell(v.x,v.y+.5,5,sway(2,.12));
      c.fillStyle='#e23a4a';c.strokeStyle=OL;c.lineWidth=1.1;for(const s of [-1,1]){c.beginPath();c.moveTo(v.x,v.y-1);c.bezierCurveTo(v.x+s*3,v.y-8,v.x+s*10,v.y-8,v.x+s*8.4,v.y-1.6);c.bezierCurveTo(v.x+s*8,v.y+1.4,v.x+s*3,v.y+1,v.x,v.y-1);c.fill();c.stroke();}
      c.fillStyle='#ff6a74';c.beginPath();c.arc(v.x,v.y-1.4,2.3,0,7);c.fill();c.stroke();});}
  else if(id===5){ // a ginger kitten: it sits on the hood, blinks and flicks its tail
    add(62,()=>{const v=pt((H0+H1)/2,0,Z1+13.6),x=v.x,y=v.y+1,s=pt(8,0,0).x>pt(0,0,0).x?1:-1,bob=mv?Math.abs(Math.sin(o.rot*2.3))*1:Math.sin(t*2)*.3,bl=(t%3.6)<.16,O='#f2a048',D='#c86e22',W='#fff4e0';c.save();c.translate(x,y);c.scale(s,1);
      c.strokeStyle=OL;c.lineWidth=4.8;const tl=sway(0,1.6);c.beginPath();c.moveTo(-5,-2);c.quadraticCurveTo(-13,-1,-11.6+tl*.4,-8+tl);c.stroke();c.strokeStyle=O;c.lineWidth=2.8;c.stroke();c.strokeStyle=W;c.beginPath();c.moveTo(-11.8+tl*.3,-6.6+tl);c.lineTo(-11.6+tl*.4,-8+tl);c.stroke();
      c.fillStyle=O;c.strokeStyle=OL;c.lineWidth=1.3;c.beginPath();c.moveTo(-6.4,0);c.bezierCurveTo(-7.4,-8,-2,-11,1.4,-10);c.bezierCurveTo(6,-8.6,6.4,-3,5.6,0);c.closePath();c.fill();c.stroke();
      c.fillStyle=W;c.beginPath();c.ellipse(2.6,-3.4,2.7,3.2,0,0,7);c.fill();c.strokeStyle=D;c.lineWidth=1.1;c.beginPath();c.moveTo(-5.4,-5.6);c.lineTo(-2.8,-5);c.moveTo(-5.8,-3);c.lineTo(-3.2,-2.8);c.stroke();
      c.fillStyle=W;c.strokeStyle=OL;c.lineWidth=1;for(const q of [1,4.6]){c.beginPath();c.ellipse(q,-.4,1.9,1.3,0,0,7);c.fill();c.stroke();}
      c.translate(2,-13.4-bob);c.fillStyle=O;c.lineWidth=1.3;for(const e of [-1,1]){c.beginPath();c.moveTo(e*7.2,-1.6);c.lineTo(e*6.6,-9.4);c.lineTo(e*1.6,-5.8);c.closePath();c.fill();c.stroke();}c.fillStyle='#ffb0b4';for(const e of [-1,1]){c.beginPath();c.moveTo(e*6,-4);c.lineTo(e*5.8,-7.4);c.lineTo(e*3.4,-5.6);c.closePath();c.fill();}
      c.fillStyle=O;c.beginPath();c.ellipse(0,0,8,6.7,0,0,7);c.fill();c.stroke();c.fillStyle=W;c.beginPath();c.ellipse(.6,2.9,4.6,3.1,0,0,7);c.fill();
      c.strokeStyle=D;c.lineWidth=1.2;c.beginPath();for(const q of [-2,0,2]){c.moveTo(q,-6.2);c.lineTo(q*.8,-3.9);}c.stroke();
      c.fillStyle=c.strokeStyle='#2a1608';for(const e of [-2.9,3.7]){if(bl){c.lineWidth=1.1;c.beginPath();c.moveTo(e-1.3,.2);c.lineTo(e+1.3,.2);c.stroke();}else{c.beginPath();c.ellipse(e,-.1,1.45,1.9,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(e+.45,-.8,.6,0,7);c.fill();c.fillStyle='#2a1608';}}
      c.fillStyle='#ff8a94';c.beginPath();c.ellipse(.4,2,1,.7,0,0,7);c.fill();c.lineWidth=.8;c.beginPath();c.moveTo(-1.2,3.4);c.quadraticCurveTo(-.4,4.4,.4,3.1);c.quadraticCurveTo(1.2,4.4,2,3.4);c.stroke();
      c.strokeStyle='#3a8ad8';c.lineWidth=2;c.beginPath();c.moveTo(-4.4,6);c.quadraticCurveTo(0,8.2,4.6,5.9);c.stroke();c.fillStyle='#ffd04a';c.strokeStyle=OL;c.lineWidth=.8;c.beginPath();c.arc(.6,8,1.5,0,7);c.fill();c.stroke();c.restore();});}}

/* ---- the smith's Cart tab: try on, unlock, change ---- */
const CDU={p:null,d:null,s:null,last:null,run:false,t:0}; // what is being tried on (null = what is in use)
const cdNow=()=>{const m=cdMine();return {pt:CDU.p??m.cp,dc:CDU.d??m.cd,sh:CDU.s??m.cs};};
const cdCur=(m,k)=>k==='p'?m.cp:k==='s'?m.cs:m.cd;
// can this one be paid: gold, materials and, for a shape, the boss marks
const cdPay=x=>P.gold>=x.gold&&Object.entries(x.mats).every(([id,n])=>ccHave(id)>=n)&&(!x.boss||bcMarks(x.boss)>=x.marks);
const cdNm=(k,i)=>{const x=cdList(k)[i];return ccT(x.n,x.th);};
const cdOwn=(k,i)=>!i||cdMine()[k].includes(i);
function cartDecoHtml(){const m=cdMine(),s=cdNow(),near=panelKind==='smith'||ccNear();
  const use=(k,i)=>cartSkin()===3&&i===cdCur(m,k)&&!(k==='p'&&m.cs),sel=(k,i)=>k==='p'?i===s.pt&&!s.sh:i===(k==='s'?s.sh:s.dc);
  const tag=(k,i)=>use(k,i)?`<i class="cdt on">${ccT('In use','ใช้อยู่')}</i>`:cdOwn(k,i)?`<i class="cdt">${ccT('Yours','มีแล้ว')}</i>`:`<i class="cdt lk">🔒</i>`;
  const btn=(k,i,pic)=>`<button type="button" class="cd${k}${sel(k,i)?' sel':''}" data-act="cdpick" data-arg="${k}:${i}" aria-pressed="${sel(k,i)}">${pic}<b>${esc(cdNm(k,i))}</b>${tag(k,i)}</button>`;
  let h=`<div class="cdbox" data-noi18n><h3>${ccT('Dress up your cart','แต่งรถเข็น')}</h3><div class="cdstage"><canvas class="cdview" width="560" height="400" aria-hidden="true"></canvas></div>`;
  // what a tried-on piece costs, right under the row it was picked from
  const buy=(k,i)=>{if(cdOwn(k,i))return '';const x=cdList(k)[i],ok=cdPay(x);
    return `<div class="cdbuy"><div class="cdb1"><b>${esc(cdNm(k,i))}</b><span class="gold${P.gold>=x.gold?'':' low'}">${fmt(x.gold)} ${ccT('gold','โกลด์')}</span></div>${x.boss?`<div class="cdmk${bcMarks(x.boss)>=x.marks?' ok':''}">${typeof mobPicURL==='function'?`<img src="${mobPicURL(x.boss)}" alt="">`:''}<span>${ccT('Marks of','ตราบอส')} ${esc(MOBS[x.boss].name)}<small>📍 ${esc(itemMobWhere(MOBS[x.boss]))} · Lv ${MOBS[x.boss].lv}</small></span><b>${Math.min(bcMarks(x.boss),x.marks)}/${x.marks}</b></div>`:''}<div class="cmats">${Object.entries(x.mats).map(([id,n])=>ccChip(id,n)).join('')}</div><button class="btn cdgo" data-act="cdbuy" data-arg="${k}:${i}" ${ok&&near?'':'disabled'}>${ccT('Unlock','ปลดล็อก')}</button><small>${near?ccT('Trying it on. Tap a material to see who drops it.','กำลังลองแบบ แตะวัตถุดิบเพื่อดูว่ามอนสเตอร์ตัวไหนดรอป'):ccT('Trying it on. Unlock it at Brannoc or Garrow, in the Cart tab.','กำลังลองแบบ ปลดล็อกได้ที่ช่าง Brannoc หรือ Garrow ในแท็บรถเข็น')}</small></div>`;};
  h+=`<div class="cdh">${ccT('Shape','ทรงรถ')}</div><div class="cdss">${CD_SHAPE.map((x,i)=>btn('s',i,`<canvas class="cdth" data-sh="${i}" width="200" height="164" aria-hidden="true"></canvas>`)).join('')}</div>`+buy('s',s.sh);
  h+=`<div class="cdh">${ccT('Colour','สีรถ')} <small>${ccT('for the carriage','ใช้กับทรงรถม้า')}</small></div><div class="cdps">${CD_PAINT.map((x,i)=>btn('p',i,`<span class="cdsw" style="background:${x.sw2?`linear-gradient(135deg,${x.sw} 50%,${x.sw2} 50%)`:x.sw}"></span>`)).join('')}</div>`+buy('p',s.pt);
  h+=`<div class="cdh">${ccT('Ornament','ของตกแต่ง')}</div><div class="cdds">${CD_DECO.map((x,i)=>btn('d',i,`<canvas class="cdth" data-dc="${i}" width="200" height="164" aria-hidden="true"></canvas>`)).join('')}</div>`+buy('d',s.dc);
  return h+bcWhat(true)+`<div class="smnote">${ccT('Looks only: every cart carries the same. What you unlock is yours for good, and changing is free.','สวยอย่างเดียว ความจุเท่าเดิม ปลดล็อกแล้วเป็นของคุณตลอด เปลี่ยนได้ฟรี')}</div></div>`;}
{const _h=cartCraftHtml;cartCraftHtml=function(){const h=_h.apply(this,arguments);if(cartTier()!==3)return h;
  return h.replace(/<div class="ccdone">[\s\S]*?<\/div>/,()=>cartDecoHtml());};}
function cdWear(k,i){const m=cdMine();m[k==='p'?'cp':k==='s'?'cs':'cd']=i;if(k==='p'){m.cs=0;CDU.s=null;}P.cartDeco=m;delete P.cartSkin;CDU[k]=null;} // dressing it up means pulling it
PANEL_ACTS.cdpick=a=>{const [k,j]=String(a).split(':'),i=+j;if(!'pds'.includes(k)||!cdList(k)[i]||cartTier()!==3)return;sfx('click');
  if(cdOwn(k,i)){cdWear(k,i);save();}else{CDU[k]=i;if(k==='p')CDU.s=0;}refreshPanel();};
PANEL_ACTS.cdbuy=a=>{const [k,j]=String(a).split(':'),i=+j,x='pds'.includes(k)&&cdList(k)[i];if(!x||!i||cartTier()!==3||cdOwn(k,i)||(panelKind!=='smith'&&!ccNear()))return;
  if(!cdPay(x))return;if(x.boss)P.bossMk[x.boss]=bcMarks(x.boss)-x.marks;for(const [id,n] of Object.entries(x.mats))takeItem(id,n);P.gold-=x.gold;
  const m=cdMine();m[k].push(i);P.cartDeco=m;cdWear(k,i);ccCelebrate(3);addLog(ccT(`Your Grand Cart is dressed up: ${x.n}!`,`แต่งรถเข็นชั้นยอดแล้ว: ${x.th}!`),'l-good');refreshPanel();save();};
{const _op=openPanel;openPanel=function(){CDU.p=CDU.d=CDU.s=null;return _op.apply(this,arguments);};}
function cdPic(cv,k,x,y,o){const g=cv.getContext('2d');if(!g)return;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(k,0,0,k,0,0);const th=o.th,co=Math.cos(th),si=Math.sin(th);
  cartLook(g,{ox:x,oy:y,rot:.3,w:0,mv:false,tier:3,ld:2,hx:x+(co-si)*24,hy:y+(co+si)*12-15,t:1,em:cdOf(P).em,...o});g.setTransform(1,0,0,1,0,0);}
const cdView=cv=>{const s=cdNow();cdPic(cv,4,66,74,{...s,th:-.3+Math.sin(now*.5)*.75,t:now});};
function cdTick(t){const v=panel.hidden?null:panel.querySelector('.cdview');if(!v){CDU.run=false;return;}requestAnimationFrame(cdTick);
  if(t-CDU.t<(typeof slowDevice==='function'&&slowDevice()?250:50))return;CDU.t=t;const b=v.getBoundingClientRect();if(b.width&&b.bottom>0&&b.top<innerHeight)cdView(v);}
{const _rp=refreshPanel;refreshPanel=function(){const r=_rp.apply(this,arguments);try{const v=panel.querySelector('.cdview');if(v){cdView(v);const s=cdNow();
    for(const c of panel.querySelectorAll('.cdth'))cdPic(c,1.72,54,68,c.dataset.sh?{pt:s.pt,sh:+c.dataset.sh,dc:0,th:-.3,ld:1}:{pt:s.pt,sh:s.sh,dc:+c.dataset.dc,th:-.3,ld:1});if(!CDU.run){CDU.run=true;requestAnimationFrame(cdTick);}}}catch(e){}return r;};}
if(typeof drawOther==='function'){const _do=drawOther;drawOther=function(o){if(!o||!o.ct||!o.ctd)return _do.apply(this,arguments);
  const p=drawPlayer;drawPlayer=function(q){if(q&&q!==P){q.ctd=o.ctd;q.ctg=o.guild;}return p.apply(this,arguments);};try{return _do.apply(this,arguments);}finally{drawPlayer=p;}};}
{const st=document.createElement('style');st.textContent=`
#panel .cdbox h3{margin:2px 0 6px}#panel .cdstage{position:sticky;top:-18px;z-index:1;border-radius:14px;border:1px solid rgba(232,194,90,.45);background:radial-gradient(ellipse at 50% 82%,#8fb070 0,#5d8052 46%,#2c4030 100%);overflow:hidden}
#panel .cdview{display:block;width:100%;max-width:260px;height:auto;aspect-ratio:7/5;margin:0 auto}
#panel .cdh{margin:10px 0 5px;font-weight:800;color:#ffe08a}
#panel .cdh small{font-weight:400;font-size:12px;color:#d8ccb4}#panel .cdss{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}#panel .cdss .cdth{max-width:130px}
#panel .cdmk{grid-column:1/-1;display:flex;align-items:center;gap:7px;font-size:13px;color:#ffb09a}#panel .cdmk.ok{color:#a8e89a}#panel .cdmk img{width:30px;height:30px;object-fit:contain}#panel .cdmk span{flex:1}#panel .cdmk small{display:block;font-size:12px;color:#d8c8a0;margin-top:1px}
#panel .cdps,#panel .cdds{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
#panel :is(.cdp,.cdd,.cds){font:inherit;color:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;padding:7px 3px 6px;border-radius:12px;border:1.5px solid rgba(200,160,100,.35);background:rgba(20,12,6,.45);min-width:0}
#panel :is(.cdp,.cdd,.cds) b{font-size:13px;line-height:1.4}#panel :is(.cdp,.cdd,.cds).sel{border-color:#ffd060;box-shadow:0 0 0 1.5px #ffd060}
#panel .cdsw{width:34px;height:34px;border-radius:50%;border:2px solid #e8bc50;box-shadow:0 0 0 1.5px #2a1608,inset 0 5px 7px rgba(255,255,255,.28)}
#panel .cdth{width:100%;max-width:100px;height:auto;aspect-ratio:200/164}
#panel .cdt{font-style:normal;font-size:11.5px;line-height:1.5;color:#cdbb98}#panel .cdt.on{padding:0 8px;border-radius:8px;background:#2f6a2a;color:#eaffde;font-weight:700}
#panel .cdbuy{margin-top:8px;padding:9px 11px;border-radius:12px;border:1px solid rgba(232,194,90,.5);background:rgba(0,0,0,.28);display:grid;grid-template-columns:1fr auto;gap:6px 10px;align-items:center}
#panel .cdb1{grid-column:1/-1;display:flex;justify-content:space-between;gap:8px}#panel .cdbuy .cmats{display:flex;flex-wrap:wrap;gap:4px}#panel .cdbuy .gold.low{color:#ff9a86}#panel .cdbuy .cmi{width:52px!important;height:56px!important;align-items:start;padding-top:4px}#panel .cdbuy .cmi b{right:50%;transform:translateX(50%);bottom:-3px;white-space:nowrap;font-size:11px}#panel .cdbuy small{grid-column:1/-1;color:#d8ccb4;font-size:12px;line-height:1.45}#panel .cdgo{min-height:42px;min-width:96px}
@media (min-width:760px){#panel .cdps,#panel .cdds{grid-template-columns:repeat(6,minmax(0,1fr))}#panel .cdss{grid-template-columns:repeat(4,minmax(0,1fr))}}`;document.head.appendChild(st);}

"use strict";
/* ================= the Google Play launch poster (v2.3.99, user request) =================
   "We launch on Google Play on 9 Jan 2027": a big poster on a billboard beside each gate arch (Hearthvale's west gate,
   Aurelmark's east gate), drawn in code with the game's own cartoon heroes and monsters, a countdown of the days left,
   in English or Thai. Tap it (or the arch, or the notice board) to open Gate News with the poster at the top.
   The launch is also the first, pinned headline on the arch ticker. All art original, drawn here. */
const LP_DATE=new Date(2027,0,9); // 9 January 2027, local time
const lpDays=()=>{const t=new Date();t.setHours(0,0,0,0);return Math.round((LP_DATE-t)/864e5);};
const lpT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
const LP_POST={id:'launch',pin:true,title:'Coming to Google Play · 9 Jan 2027',titleTh:'เตรียมพบบน Google Play · 9 ม.ค. 2570',
  text:'Embervale launches on Google Play on 9 January 2027! Bring your friends, your guild and your favourite sigils. See you there, adventurer!',
  textTh:'Embervale จะเปิดให้เล่นบน Google Play วันที่ 9 มกราคม 2570! ชวนเพื่อน ๆ กิลด์ และการ์ดตัวโปรดมาด้วยกัน แล้วพบกันนะนักผจญภัย!'};
// the launch post always leads the board and the ticker, before the server's news
{const _gl=gnList;gnList=function(){return [LP_POST,...(_gl.apply(this,arguments)||[]).filter(n=>n.id!=='launch')];};}

/* ---- the poster picture (300 x 420, drawn at 2x), redrawn once a day for the countdown ---- */
const LP={key:'',c:null,url:''};
function lpCount(){const d=lpDays();
  return d>1?lpT(`${d} days to go!`,`อีก ${d} วัน!`):d===1?lpT('Tomorrow!','พรุ่งนี้แล้ว!'):d===0?lpT('Out today!','เปิดวันนี้!'):lpT('Out now!','เปิดแล้ว!');}
function lpPoster(){const key=new Date().toDateString()+'|'+lpT('en','th');if(LP.key===key&&LP.c)return LP.c;
  const W=300,H=420,c=document.createElement('canvas');c.width=W*2;c.height=H*2;const g=c.getContext('2d');g.scale(2,2);
  const OL='#2a1c14';
  const txt=(s,x,y,font,fill,line,lw)=>{g.font=font;g.textAlign='center';g.textBaseline='middle';if(line){g.lineJoin='round';g.strokeStyle=line;g.lineWidth=lw||5;g.strokeText(s,x,y);}g.fillStyle=fill;g.fillText(s,x,y);};
  const star=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,rr=k%2?r*.45:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}g.closePath();g.fill();};
  // sky: dusk to sunrise, with rays
  {const sk=g.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#1c2a6a');sk.addColorStop(.45,'#5a4aa8');sk.addColorStop(.7,'#ff8a5a');sk.addColorStop(1,'#ffd27a');g.fillStyle=sk;g.fillRect(0,0,W,H);
    g.save();g.translate(W/2,278);for(let k=0;k<16;k++){g.rotate(Math.PI/8);g.fillStyle=k%2?'rgba(255,240,200,.10)':'rgba(255,255,255,.05)';g.beginPath();g.moveTo(0,0);g.lineTo(-30,-320);g.lineTo(30,-320);g.closePath();g.fill();}g.restore();
    const sun=g.createRadialGradient(W/2,278,6,W/2,278,70);sun.addColorStop(0,'#fff6c8');sun.addColorStop(.4,'rgba(255,220,120,.8)');sun.addColorStop(1,'rgba(255,200,100,0)');g.fillStyle=sun;g.fillRect(0,180,W,200);
    for(let k=0;k<40;k++){const x=(k*73)%W,y=(k*37)%150;g.fillStyle=`rgba(255,255,255,${.3+(k%3)*.2})`;g.beginPath();g.arc(x,y,k%4?0.8:1.4,0,7);g.fill();}}
  // a castle on the far hill (Aurelmark)
  {g.fillStyle='#3a2e6a';g.beginPath();g.moveTo(0,300);g.quadraticCurveTo(90,250,170,282);g.quadraticCurveTo(240,262,W,290);g.lineTo(W,H);g.lineTo(0,H);g.fill();
    g.fillStyle='#4a3a7a';for(const [x,w,h] of [[198,14,46],[214,30,30],[246,14,52],[226,8,44]])g.fillRect(x,268-h,w,h+10);
    g.fillStyle='#2a4a8a';for(const [x,w,h] of [[198,14,46],[246,14,52],[226,8,44]]){g.beginPath();g.moveTo(x-3,268-h);g.lineTo(x+w/2,268-h-16);g.lineTo(x+w+3,268-h);g.fill();}
    g.fillStyle='#ffe27a';for(const [x,y] of [[204,240],[252,236],[222,252],[234,252]])g.fillRect(x,y,3,4);}
  // the near hill
  {g.fillStyle='#4a9a3e';g.beginPath();g.moveTo(0,330);g.quadraticCurveTo(150,296,W,326);g.lineTo(W,H);g.lineTo(0,H);g.fill();
    g.fillStyle='#5cb04a';g.beginPath();g.moveTo(0,338);g.quadraticCurveTo(150,308,W,334);g.lineTo(W,346);g.quadraticCurveTo(150,322,0,350);g.fill();
    for(let k=0;k<24;k++){const x=8+k*12.5,y=352+(k*13)%40;g.fillStyle=['#ffd84a','#ff8aa8','#fff','#a8d8ff'][k%4];g.beginPath();g.arc(x,y,1.8,0,7);g.fill();}}
  // the cartoon cast: three heroes and their monster friends, drawn by the game itself
  {const prev=ctx,pn=now;ctx=g;now=420;
    try{const hero=(x,y,s,body,hair,face,outfit,name)=>{g.save();g.translate(x,y);g.scale(s,s);
        drawHuman(0,0,body,hair,face,0,{outfit,look:{...lookFor(name),hair}});g.restore();};
      const mob=(id,x,y,s,f)=>{const d=MOBS[id];if(!d)return;g.save();g.translate(x,y);g.scale(s,s);
        drawMob({d,x:0,y:0,face:f,ph:0,hp:d.hp,dead:false,hitF:-9,lunge:0,kbT:0,state:'idle',moving:false,slowUntil:0});g.restore();};
      mob('sproutling',40,350,1.9,1);mob('hopper',262,352,1.9,-1);
      hero(92,342,2.2,'#2a4a8a','#3a2a1a',1,'warden','Bram');hero(208,342,2.2,'#7a3aa8','#f0c8e8',-1,'arcanist','Lyra');
      hero(150,352,2.5,'#c86a3a','#e8b040',1,'ranger','Kip');
      mob('dewdrop',236,312,1.4,-1);}
    catch(e){}finally{ctx=prev;now=pn;}}
  // the title
  {g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=8;txt('EMBERVALE',W/2,50,'900 40px "Alegreya Sans",Georgia,serif','#ffe27a',OL,8);g.restore();
    const tg=g.createLinearGradient(0,30,0,70);tg.addColorStop(0,'#fff6c8');tg.addColorStop(1,'#ffb84a');txt('EMBERVALE',W/2,50,'900 40px "Alegreya Sans",Georgia,serif',tg);
    star(30,30,7,'#fff6c8');star(272,26,6,'#fff6c8');star(262,70,4,'#ffe27a');}
  // "coming to Google Play" with a play badge (our own drawing)
  {const y=96,w=214,x=(W-w)/2;g.fillStyle='rgba(10,10,20,.8)';g.strokeStyle='#ffffff';g.lineWidth=2;g.beginPath();g.roundRect(x,y-20,w,40,12);g.fill();g.stroke();
    g.save();g.translate(x+24,y);const tri=[['#34c46a',[-8,-12],[8,0],[-8,0]],['#3a8cff',[-8,0],[8,0],[-8,12]],['#ffcc33',[-8,-12],[8,0],[-8,12]]];
    g.beginPath();g.moveTo(-9,-13);g.lineTo(10,0);g.lineTo(-9,13);g.closePath();const pg=g.createLinearGradient(-9,-13,10,13);pg.addColorStop(0,'#34c46a');pg.addColorStop(.5,'#3a8cff');pg.addColorStop(1,'#ff5a5a');g.fillStyle=pg;g.fill();
    g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(-9,-13);g.lineTo(10,0);g.lineTo(-9,0);g.closePath();g.fill();g.restore();
    txt(lpT('COMING TO','เตรียมพบบน'),x+120,y-8,'700 10px Inter,sans-serif','#cfd6e8');txt('Google Play',x+120,y+7,'800 18px Inter,sans-serif','#ffffff');}
  // the date on a ribbon
  {const y=150;g.fillStyle='#8a1a28';for(const s of [-1,1]){g.beginPath();g.moveTo(W/2+s*96,y-12);g.lineTo(W/2+s*128,y-8);g.lineTo(W/2+s*116,y+6);g.lineTo(W/2+s*128,y+20);g.lineTo(W/2+s*96,y+16);g.closePath();g.fill();}
    const rg=g.createLinearGradient(0,y-22,0,y+22);rg.addColorStop(0,'#ff5a6a');rg.addColorStop(1,'#c82a3a');g.fillStyle=rg;g.strokeStyle=OL;g.lineWidth=2;g.beginPath();g.roundRect(W/2-104,y-22,208,44,8);g.fill();g.stroke();
    txt(lpT('9 JAN 2027','9 ม.ค. 2570'),W/2,y+1,'900 30px "Alegreya Sans",Georgia,serif','#fff6e0','#5a0a14',5);}
  // the countdown bubble
  {const s=lpCount(),y=200;g.font='800 15px Inter,sans-serif';const w=g.measureText(s).width+30;g.fillStyle='#fffbea';g.strokeStyle=OL;g.lineWidth=2;g.beginPath();g.roundRect(W/2-w/2,y-15,w,30,15);g.fill();g.stroke();
    txt(s,W/2,y+1,'800 15px Inter,sans-serif','#c82a3a');star(W/2-w/2-8,y-10,6,'#ffe27a');star(W/2+w/2+8,y+8,5,'#ffe27a');}
  // a speech bubble from the hero in the middle
  {const x=150,y=246,s=lpT('See you there!','เจอกันนะ!');g.font='800 12px Inter,sans-serif';const w=g.measureText(s).width+20;g.fillStyle='#ffffff';g.strokeStyle=OL;g.lineWidth=1.6;
    g.beginPath();g.roundRect(x-w/2,y-12,w,24,10);g.fill();g.stroke();g.beginPath();g.moveTo(x-5,y+11);g.lineTo(x,y+20);g.lineTo(x+5,y+11);g.closePath();g.fill();g.stroke();g.fillRect(x-4,y+9,8,3);txt(s,x,y,'800 12px Inter,sans-serif','#2a1c14');}
  // confetti
  for(let k=0;k<26;k++){const x=(k*47+13)%W,y=110+(k*29)%120,a=k;g.save();g.translate(x,y);g.rotate(a);g.fillStyle=['#ffd84a','#ff6a7a','#6ad0ff','#8aff9a','#d8a0ff'][k%5];g.fillRect(-3,-1.2,6,2.4);g.restore();}
  // the bottom strip
  {g.fillStyle='rgba(20,14,10,.78)';g.fillRect(0,H-34,W,34);txt(lpT('Bring your friends and your guild!','ชวนเพื่อนและกิลด์มาเล่นด้วยกัน!'),W/2,H-17,'700 12.5px Inter,sans-serif','#ffe27a');}
  g.strokeStyle='#e8c25a';g.lineWidth=6;g.strokeRect(3,3,W-6,H-6);g.strokeStyle=OL;g.lineWidth=2;g.strokeRect(0.5,0.5,W-1,H-1);g.strokeRect(6.5,6.5,W-13,H-13);
  LP.key=key;LP.c=c;LP.url='';return c;}
const lpURL=()=>{const c=lpPoster();if(!LP.url)LP.url=c.toDataURL('image/png');return LP.url;};

/* ---- the billboard beside each gate ---- */
const LP_SPOT={town:[3.6,12.3],capital:[46.6,18.2]};
{const _gzLP=getZone;getZone=function(id){const z=_gzLP.apply(this,arguments);
  try{const s=LP_SPOT[id];if(s&&z&&z.npcs&&!z.npcs.some(n=>n.poster))z.npcs.push({name:'Gate News',role:'news',col:'#8a5a32',hair:'#8a5a32',x:s[0]*TILE,y:s[1]*TILE,board:true,poster:true});}catch(e){}
  return z;};}
const LP_HIT=[]; // where the posters were drawn this frame (screen space), so a tap on the picture opens the news
function lpBillboard(n){const c=ctx,x=n.x,y=n.y,pw=138,ph=193,top=y-ph-40;
  // your hero is never lost behind it: the billboard turns see-through while you walk behind
  const pp=proj(P.x,P.y),me=proj(x,y),behind=P&&P.x+P.y<x+y&&Math.abs(pp.x-me.x)<pw/2+16&&pp.y<me.y&&pp.y>me.y-(ph+60);
  c.save();if(behind)c.globalAlpha=.4;
  c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(x,y+2,40,8,0,0,7);c.fill();
  for(const dx of [-44,44]){c.fillStyle='#4a2e16';c.fillRect(x+dx-3,top+ph-6,6,y-(top+ph-6));c.fillStyle='#6a4426';c.fillRect(x+dx-3,top+ph-6,3,y-(top+ph-6));}
  c.fillStyle='#6a4426';c.strokeStyle='#2a1c14';c.lineWidth=2;c.beginPath();c.roundRect(x-pw/2-7,top-7,pw+14,ph+14,4);c.fill();c.stroke();
  try{c.drawImage(lpPoster(),x-pw/2,top,pw,ph);}catch(e){}
  // two little lamps on top, glowing over the picture
  for(const dx of [-40,40]){c.strokeStyle='#2a1c14';c.lineWidth=1.6;c.beginPath();c.moveTo(x+dx,top-7);c.lineTo(x+dx,top-15);c.lineTo(x+dx*.7,top-15);c.stroke();
    c.fillStyle='#3a3a3a';c.beginPath();c.roundRect(x+dx*.7-5,top-18,10,6,2);c.fill();
    const gl=c.createLinearGradient(0,top-12,0,top+50);gl.addColorStop(0,'rgba(255,240,180,.28)');gl.addColorStop(1,'rgba(255,240,180,0)');c.fillStyle=gl;c.beginPath();c.moveTo(x+dx*.7-4,top-12);c.lineTo(x+dx*.7+4,top-12);c.lineTo(x+dx*.7+22,top+50);c.lineTo(x+dx*.7-22,top+50);c.closePath();c.fill();}
  // a shine that sweeps across now and then
  {const ph2=(now*.35)%1;if(ph2<.35){const sx=x-pw/2+(ph2/.35)*(pw+40)-20;c.save();c.beginPath();c.rect(x-pw/2,top,pw,ph);c.clip();
    const sg=c.createLinearGradient(sx-12,0,sx+12,0);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(.5,'rgba(255,255,255,.35)');sg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=sg;c.fillRect(sx-12,top,24,ph);c.restore();}}
  // the news tag over it
  {const t=lpT('📰 News · tap to read','📰 ข่าวสาร · แตะเพื่ออ่าน'),ty=top-30+Math.sin(now*2)*1.5;c.font='800 11px "Alegreya Sans",sans-serif';const w=c.measureText(t).width+16;
    c.fillStyle='#fffbea';c.strokeStyle='#8a5a32';c.lineWidth=2;c.beginPath();c.roundRect(x-w/2,ty-10,w,20,8);c.fill();c.stroke();c.textAlign='center';c.textBaseline='middle';c.fillStyle='#4a2a10';c.fillText(t,x,ty+.5);}
  c.restore();
  const p=proj(n.x,n.y);LP_HIT.push({x0:p.x-pw/2-8,x1:p.x+pw/2+8,y0:p.y-(y-top)-8,y1:p.y+4,t:now});
  return top-42;}
{const _nbLP=npcBody;npcBody=function(n){return n&&n.poster?lpBillboard(n):_nbLP.apply(this,arguments);};}
{const _dnLP=drawNpc;drawNpc=function(n){if(!n||!n.poster)return _dnLP.apply(this,arguments);lpBillboard(n);};}
// the arch board is a tap target too (js/gatenews.js gnArch)
{const _ga=gnArch;gnArch=function(b){const r=_ga.apply(this,arguments);try{const T=TILE,x1=(b.x+b.w)*T-10,yN=(b.y-4)*T-4,yS=b.y*T+6,a=TB_P(x1,yS,102),z=TB_P(x1,yN,146);
  LP_HIT.push({x0:Math.min(a.x,z.x),x1:Math.max(a.x,z.x),y0:Math.min(a.y,z.y)-10,y1:Math.max(a.y,z.y)+10,t:now});}catch(e){}return r;};}
// tap on a poster (or the arch board): open the news, nothing else happens
// (a window open when the tap began is closed by that tap: js/npcfull.js closes it first, so look before anyone else does)
let LP_WASOPEN=false;window.addEventListener('pointerdown',()=>{LP_WASOPEN=typeof panel!=='undefined'&&!panel.hidden;},true);
cv.addEventListener('pointerdown',ev=>{try{if(!P||P.dead||!running||LP_WASOPEN)return;const s=screenAt(ev);
  for(let i=LP_HIT.length-1;i>=0;i--){const h=LP_HIT[i];if(now-h.t>.5){LP_HIT.splice(i,1);continue;}
    if(s.x>=h.x0&&s.x<=h.x1&&s.y>=h.y0&&s.y<=h.y1){ev.stopImmediatePropagation();ev.preventDefault();sfx('click');openPanel('news');return;}}}catch(e){}},true);

/* ---- the poster at the top of Gate News ---- */
{const _pn=PANELS.news;PANELS.news=()=>{const h=_pn();let img='';try{img=`<div class="lpwrap"><img class="lpimg" src="${lpURL()}" alt="${esc(lpT('Embervale is coming to Google Play on 9 January 2027','Embervale เตรียมพบบน Google Play วันที่ 9 มกราคม 2570'))}"></div>`;}catch(e){}
  return h.replace(/(<\/h2><div class="sub">[\s\S]*?<\/div>)/,'$1'+img);};}
{const st=document.createElement('style');st.textContent='.lpwrap{text-align:center;margin:6px 0 10px}.lpimg{width:100%;max-width:360px;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.45)}';document.head.appendChild(st);}

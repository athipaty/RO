"use strict";
/* ================= the Google Play launch poster (v2.3.99, user request) =================
   "We launch on Google Play on 9 Jan 2027": a big poster on a billboard beside each gate arch (Hearthvale's west gate,
   Aurelmark's east gate), drawn in code with the game's own cartoon heroes and monsters, a countdown of the days left,
   in English or Thai. Tap it (or the arch, or the notice board) to open Gate News with the poster at the top.
   The launch is also the first, pinned headline on the arch ticker. All art original, drawn here. */
// (v2.3.749, owner request) Google's 14-day closed test moved the launch and the new day is not known yet: every text says
// "coming soon". On the day the app is public on Google Play set LP_OUT to true: the post then says "We're live" and the
// testers post (js/testers.js) goes away. The crown gift and the double EXP week keep their own dates (js/launchevent.js).
let LP_OUT=false;
const lpT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
const LP_POST={id:'launch',pin:true,title:'Coming soon to Google Play',titleTh:'เร็วๆ นี้บน Google Play',
  text:'Sigilheart is coming soon to Google Play! Until then, play right here in your browser, on phone or computer. Your heroes will be waiting for you in the app too.',
  textTh:'Sigilheart กำลังจะมาบน Google Play เร็วๆ นี้! ระหว่างนี้เล่นผ่านเว็บได้เลย ทั้งบนมือถือและคอมพิวเตอร์ แล้วใช้ตัวละครเดิมเล่นต่อในแอปได้'};
// the launch post always leads the board and the ticker, before the server's news
{const _gl=gnList;gnList=function(){return [LP_POST,...(_gl.apply(this,arguments)||[]).filter(n=>n.id!=='launch')];};}

/* ---- the poster picture (300 x 420, drawn at 2x), redrawn once a day for the countdown ---- */
const LP={key:'',c:null,url:''};
function lpCount(){return LP_OUT?lpT('Out now!','เปิดแล้ว!'):lpT('Play in your browser now!','เล่นผ่านเว็บได้เลย!');}
function lpPoster(){const key=new Date().toDateString()+'|'+LP_OUT+lpT('en','th');if(LP.key===key&&LP.c)return LP.c;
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
  {g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=8;txt('SIGILHEART',W/2,50,'900 40px "Alegreya Sans",Georgia,serif','#ffe27a',OL,8);g.restore();
    const tg=g.createLinearGradient(0,30,0,70);tg.addColorStop(0,'#fff6c8');tg.addColorStop(1,'#ffb84a');txt('SIGILHEART',W/2,50,'900 40px "Alegreya Sans",Georgia,serif',tg);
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
    txt(LP_OUT?lpT('OUT NOW','เปิดแล้ว'):lpT('COMING SOON','เร็วๆ นี้'),W/2,y+1,'900 30px "Alegreya Sans",Georgia,serif','#fff6e0','#5a0a14',5);}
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

/* ---- (v2.3.100, user request) the advert sits on top of the gate arch, made bigger: a wide billboard over the road ---- */
const LP_HIT=[]; // where the arch billboard was drawn this frame (screen space), so a tap on it opens the news
// a wide version of the poster for the arch: the cast on the left, the title, Google Play, the date and the countdown on the right
const LPA={key:'',c:null};
// (v2.3.101, user request) the cast fights: frame fi of a looping attack (the warrior leaps and slashes, the archer looses, the mage casts)
// (v2.3.104, user request) no characters: the whole board is the launch - the title, Google Play, the date and the countdown, big
function lpAdvert(){const key=new Date().toDateString()+'|'+LP_OUT+lpT('en','th');if(LPA.key===key&&LPA.c)return LPA.c;
  const W=400,H=200,c=document.createElement('canvas');c.width=W*3;c.height=H*3;const g=c.getContext('2d');g.scale(3,3);const OL='#2a1c14',cx=W/2;
  const txt=(s,x,y,font,fill,line,lw)=>{g.font=font;g.textAlign='center';g.textBaseline='middle';if(line){g.lineJoin='round';g.strokeStyle=line;g.lineWidth=lw||5;g.strokeText(s,x,y);}g.fillStyle=fill;g.fillText(s,x,y);};
  const star=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,rr=k%2?r*.45:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}g.closePath();g.fill();};
  // (v2.3.105, user: make it clearer) a calm, dark background so the words stand out; only a few small sparkles at the edges
  {const sk=g.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#16204e');sk.addColorStop(1,'#2e2468');g.fillStyle=sk;g.fillRect(0,0,W,H);
    for(const [x,y,r] of [[18,20,5],[382,24,5],[22,180,4],[378,178,4],[40,100,3],[360,100,3]])star(x,y,r,'#ffe27a');}
  // the title
  {txt('SIGILHEART',cx,32,'900 38px "Alegreya Sans",Georgia,serif','#ffe27a',OL,6);
    const tg=g.createLinearGradient(0,16,0,48);tg.addColorStop(0,'#fff6c8');tg.addColorStop(1,'#ffb84a');txt('SIGILHEART',cx,32,'900 38px "Alegreya Sans",Georgia,serif',tg);}
  // Google Play
  {const y=74,w=200,x=cx-w/2;g.fillStyle='rgba(10,10,20,.88)';g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.roundRect(x,y-18,w,36,10);g.fill();g.stroke();
    g.save();g.translate(x+24,y);g.beginPath();g.moveTo(-9,-12);g.lineTo(10,0);g.lineTo(-9,12);g.closePath();const pg=g.createLinearGradient(-9,-12,10,12);pg.addColorStop(0,'#34c46a');pg.addColorStop(.5,'#3a8cff');pg.addColorStop(1,'#ff5a5a');g.fillStyle=pg;g.fill();
    g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(-9,-12);g.lineTo(10,0);g.lineTo(-9,0);g.closePath();g.fill();g.restore();
    txt('Google Play',x+112,y+1,'800 22px Inter,sans-serif','#fff');}
  // the date, big on a ribbon
  {const y=124,w=270;g.fillStyle='#8a1a28';for(const s of [-1,1]){g.beginPath();g.moveTo(cx+s*(w/2-10),y-14);g.lineTo(cx+s*(w/2+22),y-10);g.lineTo(cx+s*(w/2+10),y+6);g.lineTo(cx+s*(w/2+22),y+22);g.lineTo(cx+s*(w/2-10),y+18);g.closePath();g.fill();}
    const rg=g.createLinearGradient(0,y-24,0,y+24);rg.addColorStop(0,'#ff5a6a');rg.addColorStop(1,'#c82a3a');g.fillStyle=rg;g.strokeStyle=OL;g.lineWidth=2;g.beginPath();g.roundRect(cx-w/2,y-24,w,48,9);g.fill();g.stroke();
    g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.roundRect(cx-w/2+4,y-21,w-8,14,6);g.fill();
    txt(LP_OUT?lpT('OUT NOW','เปิดแล้ว'):lpT('COMING SOON','เร็วๆ นี้'),cx,y+1,'900 30px "Alegreya Sans",Georgia,serif','#fff6e0','#5a0a14',5);}
  // the countdown
  {const s=lpCount(),y=172;g.font='900 21px Inter,sans-serif';const w=g.measureText(s).width+40;g.fillStyle='#fffbea';g.strokeStyle=OL;g.lineWidth=2;g.beginPath();g.roundRect(cx-w/2,y-18,w,36,18);g.fill();g.stroke();
    txt(s,cx,y+1,'900 21px Inter,sans-serif','#c82a3a');}
  g.strokeStyle='#e8c25a';g.lineWidth=5;g.strokeRect(2.5,2.5,W-5,H-5);g.strokeStyle=OL;g.lineWidth=2;g.strokeRect(0.5,0.5,W-1,H-1);
  LPA.key=key;LPA.c=c;return c;}
// the billboard on the arch: two iron posts up from the arch, a wide wooden frame with the advert, lamps and a shine
function lpArchAd(b){const P=TB_P,c=ctx,T=TILE,x1=(b.x+b.w)*T-10,yN=(b.y-4)*T-4,yS=b.y*T+6,L=yS-yN,ext=56,AW=L+2*ext,AH=Math.round(AW*.5),hb=180,ht=hb+AH;
  c.save();const o=P(x1+1,yS,0);c.transform(ISO,-ISO/2,0,1,o.x,o.y); // (u, -h) on the arch's outer face
  for(const u of [22,L-22]){c.fillStyle='#3a3030';c.fillRect(u-3,-hb-2,6,hb-140+4);c.fillStyle='#5a4e4e';c.fillRect(u-3,-hb-2,2,hb-140+4);c.fillStyle='#3a3030';c.fillRect(u-7,-hb+6,14,3);}
  const u0=-ext;c.fillStyle='rgba(0,0,0,.28)';c.fillRect(u0+4,-ht+4,AW,AH);
  c.fillStyle='#6a4426';c.strokeStyle=GN_OL;c.lineWidth=2;c.beginPath();c.roundRect(u0-6,-ht-6,AW+12,AH+12,5);c.fill();c.stroke();
  try{c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(lpAdvert(),u0,-ht,AW,AH);}catch(e){}
  // lamps along the top (no glow over the words, so they stay clear)
  for(const u of [u0+AW*.2,u0+AW*.5,u0+AW*.8]){c.strokeStyle=GN_OL;c.lineWidth=1.6;c.beginPath();c.moveTo(u,-ht-6);c.lineTo(u,-ht-14);c.stroke();c.fillStyle='#3a3a3a';c.beginPath();c.roundRect(u-6,-ht-17,12,6,2);c.fill();
    c.fillStyle='#ffe8a0';c.beginPath();c.arc(u,-ht-10,2,0,7);c.fill();}
  // flags on the corners
  for(const [u,col] of [[u0-4,'#a8283a'],[u0+AW+4,'#2a4a8a']]){c.strokeStyle='#5a3a1c';c.lineWidth=1.6;c.beginPath();c.moveTo(u,-ht-6);c.lineTo(u,-ht-26);c.stroke();
    const wv=Math.sin(now*4+u)*2.5;c.fillStyle=col;c.beginPath();c.moveTo(u,-ht-26);c.quadraticCurveTo(u+8,-ht-25+wv,u+15,-ht-22);c.lineTo(u,-ht-17);c.closePath();c.fill();}
  c.restore();
  const pts=[P(x1,yS+ext,hb-140+140),P(x1,yS-L-ext,hb),P(x1,yS+ext,ht+10),P(x1,yS-L-ext,ht+10),P(x1,yS,84),P(x1,yN,84)];
  LP_HIT.push({x0:Math.min(...pts.map(p=>p.x)),x1:Math.max(...pts.map(p=>p.x)),y0:Math.min(...pts.map(p=>p.y)),y1:Math.max(...pts.map(p=>p.y)),t:now});}
// (user request: it took up too much room) the billboard is no longer drawn on the gate arch; the launch news stays in Gate News
// {const _ga=gnArch;gnArch=function(b){const r=_ga.apply(this,arguments);try{lpArchAd(b);}catch(e){}return r;};}
// tap on the arch billboard: open the news, nothing else happens
// (a window open when the tap began is closed by that tap: js/npcfull.js closes it first, so look before anyone else does)
let LP_WASOPEN=false;window.addEventListener('pointerdown',()=>{LP_WASOPEN=typeof panel!=='undefined'&&!panel.hidden;},true);
cv.addEventListener('pointerdown',ev=>{try{if(!P||P.dead||!running||LP_WASOPEN)return;const s=screenAt(ev);
  for(let i=LP_HIT.length-1;i>=0;i--){const h=LP_HIT[i];if(now-h.t>.5){LP_HIT.splice(i,1);continue;}
    if(s.x>=h.x0&&s.x<=h.x1&&s.y>=h.y0&&s.y<=h.y1){ev.stopImmediatePropagation();ev.preventDefault();sfx('click');openPanel('news');return;}}}catch(e){}},true);

// (v2.3.107, user request) the capital billboard hid Librarian Oren: he stands a few steps west, by the library's door
{const _gzLP=getZone;getZone=function(id){const z=_gzLP.apply(this,arguments);try{if(id==='capital'&&z&&!z.lpOren){z.lpOren=true;
  const o=z.npcs.find(n=>n.role==='library'),lib=z.buildings.find(b=>b.npc&&b.npc.role==='library');if(o&&lib&&lib.y<12){o.x=39*TILE; /* (v2.3.440) only where the Library stood by the billboard */if(o.homeX!==undefined)o.homeX=o.x;}}}catch(e){}return z;};}

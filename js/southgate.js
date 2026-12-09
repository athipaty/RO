"use strict";
/* ================= (v2.3.168, user request) Aurelmark's south gate =================
   The city wall had nothing on its south side. Now the long avenue runs on out of a gate there, to the Old Orchard
   (Lv 14–24), which gets a north gate back to the city. Two gate towers stand either side of the road (js/world.js),
   a stone arch spans them with two lanterns and a board naming the road, and two city guards keep watch. Tap a guard
   for a word about the road ahead. */
const sgTh=()=>typeof LANG!=='undefined'&&LANG==='th';
function sgArch(b){const P=TB_P,c=ctx,T=TILE,H=Z.D.h,xA=26*T-10,xB=30*T+10,yF=H*T-8,yK=(H-1)*T,h0=84,h1=102,L=xB-xA;
  const F=(u,h)=>P(xA+u,yF,h),TOP=(u,d)=>P(xA+u,yF-d,h1);
  // the beam: its top and its front face (the face toward you)
  poly([TOP(0,0),TOP(L,0),TOP(L,yF-yK),TOP(0,yF-yK)],GN_STONE,GN_OL);
  poly([F(0,h0),F(L,h0),F(L,h1),F(0,h1)],GN_STONER,GN_OL);
  // the curved underside and the keystone
  c.fillStyle=GN_STONER;c.strokeStyle=GN_OL;c.lineWidth=1.4;c.beginPath();const a0=F(0,h0-14),a1=F(L,h0-14),mid=F(L/2,h0+2);
  c.moveTo(a0.x,a0.y);c.quadraticCurveTo(mid.x,mid.y-14,a1.x,a1.y);c.lineTo(F(L,h0).x,F(L,h0).y);c.lineTo(F(0,h0).x,F(0,h0).y);c.closePath();c.fill();c.stroke();
  c.globalAlpha=.3;for(let u=14;u<L;u+=14)tbSeg(F(u,h0),F(u,h1),'#8a8070',.8);c.globalAlpha=1;
  tbQuad(F,0,h1-4,L,h1,GN_GOLD,'#8a6a1a');
  poly([F(L/2-7,h0-6),F(L/2+7,h0-6),F(L/2+5,h1-2),F(L/2-5,h1-2)],'#d8cdb4',GN_OL);
  {const k=F(L/2,h0+6);c.fillStyle=GN_GOLD;c.beginPath();c.arc(k.x,k.y,3,0,7);c.fill();}
  // two lanterns under the arch
  for(const u of [16,L-16]){const top=F(u,h0-8),sw=Math.sin(now*1.6+u)*1.5,p={x:top.x+sw,y:top.y+16};tbSeg(top,p,'#3a2a1a',1.2);
    c.fillStyle='#3a2a1a';c.beginPath();c.roundRect(p.x-4.5,p.y,9,12,2);c.fill();const fl=.75+.25*Math.sin(now*9+u);
    c.fillStyle=`rgba(255,${Math.round(190+40*fl)},90,${fl})`;c.beginPath();c.roundRect(p.x-3,p.y+2,6,8,1.5);c.fill();
    const gl=c.createRadialGradient(p.x,p.y+6,1,p.x,p.y+6,18);gl.addColorStop(0,'rgba(255,210,110,.35)');gl.addColorStop(1,'rgba(255,210,110,0)');c.fillStyle=gl;c.fillRect(p.x-18,p.y-12,36,36);}
  // the tower roofs go back on top of the beam's ends
  try{for(const o of Z.buildings)if(o.kind==='gatetower'&&o.sgate)gnTowerRoof(o);}catch(e){}
  // the board on top: the road's name, on the front face
  const o=F(0,0),ux=F(1,0),uh=F(0,1),bh0=h1,bh1=h1+26,m=10;c.save();c.transform(ux.x-o.x,ux.y-o.y,-(uh.x-o.x),-(uh.y-o.y),o.x,o.y); // now (u, -h)
  for(const u of [m+8,L-m-8]){c.fillStyle='#5a3a1c';c.fillRect(u-2,-bh0-4,4,4);}
  c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.roundRect(m+2,-bh1+2,L-2*m,bh1-bh0-2,5);c.fill();
  c.fillStyle='#6a4426';c.strokeStyle=GN_OL;c.lineWidth=1.4;c.beginPath();c.roundRect(m,-bh1,L-2*m,bh1-bh0-4,5);c.fill();c.stroke();
  c.fillStyle='#2a3a5a';c.beginPath();c.roundRect(m+3,-bh1+3,L-2*m-6,16,3);c.fill();
  const nm=(ZONES[Z.D.links.south]||{}).name||'';c.fillStyle=GN_GOLD;c.font='800 10px "Alegreya Sans",sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.fillText('▾ '+nm.toUpperCase()+' ▾',L/2,-bh1+11.5);
  for(const [u,col] of [[m+4,'#a8283a'],[L-m-4,'#2a4a8a']]){c.strokeStyle='#5a3a1c';c.lineWidth=1.4;c.beginPath();c.moveTo(u,-bh1);c.lineTo(u,-bh1-16);c.stroke();
    const wv=Math.sin(now*4+u)*2;c.fillStyle=col;c.beginPath();c.moveTo(u,-bh1-16);c.quadraticCurveTo(u+6,-bh1-15+wv,u+11,-bh1-13);c.lineTo(u,-bh1-9);c.closePath();c.fill();}
  c.restore();}
if(typeof CAP_BLD!=='undefined'&&CAP_BLD.gatetower){const _lvSG=CAP_BLD.gatetower.live;CAP_BLD.gatetower.live=function(b){const r=_lvSG?_lvSG.apply(this,arguments):undefined;
  try{if(zoneId==='capital'&&b.sgate==='e')sgArch(b);}catch(e){}return r;};}

/* ---- the guards ---- */
if(typeof NPC_PANELS!=='undefined'&&!NPC_PANELS.includes('gateguard'))NPC_PANELS.push('gateguard');
PANELS.gateguard=()=>{const th=sgTh(),to=Z&&Z.D&&Z.D.links&&Z.D.links.south,D=ZONES[to]||{},nm=D.name||'';
  const lines=th?[`"ประตูทิศใต้ ถนนเส้นนี้ไปสู่ ${nm} (${D.lvl||''}) สวนเก่าที่รกร้าง ต้นไม้ที่แก่ที่สุดตื่นขึ้นแล้ว"`,`"ถ้ายังไม่ถึงเลเวล 14 ข้าแนะนำให้ไปทางประตูตะวันออก ผ่าน Hearthvale ก่อน"`]
    :[`"The south gate. This road runs down to the ${nm} (${D.lvl||''}), an old walled orchard gone wild. They say its oldest tree has woken up."`,`"Under level 14? Then take the east gate to Hearthvale first, friend."`];
  const who=talkName(),whoT=th&&TH[who]?TH[who]:who;return `<h2>${esc(whoT)}</h2><div class="say">${lines[0]}</div><div class="sub">${lines[1]}</div><div class="tbtns" style="margin-top:10px"><button class="btn small" data-act="sgclose">${th?'ขอบคุณ':'Thanks'}</button></div>`;};
let SG_WHO='';function talkName(){return SG_WHO||'City Guard';}
PANEL_ACTS.sgclose=()=>closePanel();
{const _onSG=openNpc;openNpc=function(n){if(n&&n.role==='gateguard')SG_WHO=n.name;return _onSG.apply(this,arguments);};}
if(typeof TH!=='undefined')Object.assign(TH,{'Guard Aldric':'ทหารยามอัลดริก','Guard Mirel':'ทหารยามมิเรล','City Guard':'ทหารยาม'});

"use strict";
/* ================= the new Aurelmark (v2.3.440, user request: "do for the capital too") =================
   Like Hearthvale (js/hearthvale2.js), the capital is laid out round what a hero comes here for (the layout is in
   js/world.js; the gates, walls, avenues, plaza and palace are where they were):
     Artisans' Row (north-west)    every way to make gear stronger, side by side: the Forge Royal (refining past +7),
                                   the Sigil Forge and the Hall of Awakening
     Market Gate (north-east)      by the road in from Hearthvale: the Aurel Market to restock, the Royal Stables to ride out
     Scholars' Quarter (south-east) the Grand Library, the Alchemist and Seer Valen (rebirth)
     Noble Gardens (south-west)    the Dye & Wardrobe, a new bandstand where the bard plays, and the pond
   This file names the districts, moves the townsfolk to suit, and draws the bandstand. */
if(typeof DISTRICTS!=='undefined')DISTRICTS.splice(0,DISTRICTS.length,
  {name:"Artisans' Row",sub:'The Forge Royal, the Sigil Forge and the Hall of Awakening',x0:3,y0:3,x1:24,y1:17},
  {name:'Market Gate',sub:'The Aurel Market and the Royal Stables, by the road to Hearthvale',x0:31,y0:3,x1:53,y1:17},
  {name:'Noble Gardens',sub:'The Dye & Wardrobe, the bandstand and the pond',x0:3,y0:24,x1:24,y1:39},
  {name:"Scholars' Quarter",sub:'The Grand Library, the Alchemist and Seer Valen',x0:31,y0:24,x1:53,y1:39});
// the townsfolk stroll where the trades they talk about now are
if(typeof FOLK!=='undefined'){const at={'Travelling Bard':[17,35],'Scribe Apprentice':[36,33],'Market Porter':[39,11],'Old Gardener':[13,37],'Young Squire':[35,24]};
  for(const f of FOLK)if(at[f.name])f.at=at[f.name];}

/* ---- the bandstand: a round white pavilion on a stone plinth, a domed copper roof on slim columns, a music stand ---- */
const amBandGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,cx=(X0+X1)/2,cy=(Y0+Y1)/2-6,r=Math.min(X1-X0,Y1-Y0)/2-14;return{cx,cy,r,ph:14,ch:58,rh:34};};
function amBand(b){const {cx,cy,r,ph,ch,rh}=amBandGeo(b),P=TB_P,c=ctx,st='#e8e0d0',stS='#c8bea8',white='#f8f4ea',cu='#5aa890',cuD='#3e7a68',gold='#e8c25a';
  poly(cbRing(cx+10,cy+8,r+12,0),'rgba(0,0,0,.18)');
  // the plinth with three steps at the front
  cbCyl(cx,cy,r+8,0,ph,stS,st);
  for(let k=0;k<3;k++){const y0=cy+r+4+k*6;tbBox(cx-20,y0,cx+20,y0+6,0,ph-(k+1)*4,st,stS,'#f0eadc');}
  // the floor boards and the music stand in the middle
  poly(cbRing(cx,cy,r+4,ph),'#b8946a','#7a5a3a');
  {const p=P(cx,cy,ph);c.strokeStyle='#2a2420';c.lineWidth=1.6;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x,p.y-22);c.stroke();c.fillStyle='#2a2420';c.fillRect(p.x-7,p.y-28,14,6);
    c.fillStyle='#f4ead6';c.fillRect(p.x-6,p.y-27,5,4);c.fillRect(p.x+1,p.y-27,5,4);}
  // the columns: the back ones first, then a rail between the front ones
  const cols=[];for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;cols.push([Math.sin(a),a]);}cols.sort((x,y)=>x[0]-y[0]);
  for(const [,a] of cols){const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;tbBox(x-3,y-3,x+3,y+3,ph,ph+ch,white,'#d8d0c0');const t=P(x,y,ph+ch);tbDisc(t.x,t.y,5,2.4,gold);}
  for(let i=0;i<8;i++){const a0=i*Math.PI/4+Math.PI/8,a1=a0+Math.PI/4;if(Math.sin((a0+a1)/2)<.2)continue;if(Math.abs((a0+a1)/2-Math.PI/2)<.3)continue;
    const p0=P(cx+Math.cos(a0)*r,cy+Math.sin(a0)*r,ph+14),p1=P(cx+Math.cos(a1)*r,cy+Math.sin(a1)*r,ph+14);tbSeg(p0,p1,white,3);
    for(let k=1;k<5;k++){const u=k/5,x=cx+Math.cos(a0+(a1-a0)*u)*r,y=cy+Math.sin(a0+(a1-a0)*u)*r;tbSeg(P(x,y,ph),P(x,y,ph+14),'#e8e0d0',1.4);}}
  // the eaves and the domed copper roof in segments, a golden finial
  const H=ph+ch;poly(cbRing(cx,cy,r+10,H),white,TB_OL);poly(cbRing(cx,cy,r+10,H+5),'#f0eadc',null);
  const n=16,apex=P(cx,cy,H+5+rh),segs=[];for(let i=0;i<n;i++){const a0=i*Math.PI*2/n,a1=(i+1)*Math.PI*2/n;segs.push([Math.sin((a0+a1)/2),a0,a1,i]);}
  segs.sort((x,y)=>x[0]-y[0]);
  for(const [s,a0,a1,i] of segs){const R=r+10,mid=(a0+a1)/2,pts=[];for(const [a,f,h] of [[a0,1,0],[a1,1,0],[a1,.62,.62],[a0,.62,.62]])pts.push(P(cx+Math.cos(a)*R*f,cy+Math.sin(a)*R*f,H+5+rh*h));
    poly(pts,shade(i%2?cu:cuD,Math.round(s*12)),'rgba(30,60,50,.5)');poly([pts[3],pts[2],apex],shade(i%2?cu:cuD,Math.round(s*12)+10),'rgba(30,60,50,.5)');}
  {c.strokeStyle=gold;c.lineWidth=2;c.beginPath();c.moveTo(apex.x,apex.y);c.lineTo(apex.x,apex.y-16);c.stroke();tbDisc(apex.x,apex.y-17,3.2,3.2,gold,'#8a6a2a');}
  // garlands of flowers round the eaves
  for(let i=0;i<8;i++){const a=i*Math.PI/4;if(Math.sin(a)<-.1)continue;const p=P(cx+Math.cos(a)*(r+10),cy+Math.sin(a)*(r+10),H);for(let k=0;k<3;k++)tbDisc(p.x-4+k*4,p.y+2+(k===1?2:0),2.2,2.2,['#f07ca0','#ffffff','#f2e46b'][k]);}}
function amBandLive(b){const {cx,cy,r,ph,ch}=amBandGeo(b),c=ctx,t=now;
  // music notes drifting up from the bandstand
  for(let k=0;k<3;k++){const u=((t*.35+k/3)%1),p=TB_P(cx+Math.sin(t+k*2)*r*.5,cy,ph+20+u*(ch+40));c.save();c.globalAlpha=Math.sin(u*Math.PI)*.85;c.fillStyle=['#3a2a6a','#6a2a4a','#2a4a6a'][k];
    c.beginPath();c.ellipse(p.x,p.y,3.2,2.4,-.4,0,7);c.fill();c.fillRect(p.x+2,p.y-12,1.5,12);if(k!==1)c.fillRect(p.x+2,p.y-12,6,2);c.restore();}}
const amBandLights=b=>{const {cx,cy,r,ph,ch}=amBandGeo(b);return tbLit([[cx,cy+r,ph+ch-6],[cx,cy,ph+30]]);};
if(typeof CAP_BLD!=='undefined')CAP_BLD.bandstand={body:amBand,live:amBandLive,lights:amBandLights};

/* ---- Thai ---- */
if(typeof DSIGN_TH!=='undefined')Object.assign(DSIGN_TH,{"Artisans' Row":'ย่านช่างฝีมือ','Market Gate':'ประตูตลาด'});
if(typeof TH!=='undefined')Object.assign(TH,{'The Forge Royal, the Sigil Forge and the Hall of Awakening':'โรงตีเหล็กหลวง โรงหลอมซิจิล และหอแห่งการตื่นรู้',
  'The Aurel Market and the Royal Stables, by the road to Hearthvale':'ตลาดออเรลและคอกม้าหลวง ริมถนนไปเฮิร์ธเวล',
  'The Dye & Wardrobe, the bandstand and the pond':'ร้านย้อมสีกับตู้เสื้อผ้า ศาลาดนตรี และสระน้ำ',
  'The Grand Library, the Alchemist and Seer Valen':'หอสมุดใหญ่ นักเล่นแร่แปรธาตุ และผู้หยั่งรู้วาเลน'});

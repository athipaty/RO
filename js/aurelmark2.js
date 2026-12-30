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
function amBandLive(b){const {cx,cy,r,ph,ch}=amBandGeo(b),c=ctx,t=now;
  // music notes drifting up from the bandstand
  for(let k=0;k<3;k++){const u=((t*.35+k/3)%1),p=TB_P(cx+Math.sin(t+k*2)*r*.5,cy,ph+20+u*(ch+40));c.save();c.globalAlpha=Math.sin(u*Math.PI)*.85;c.fillStyle=['#3a2a6a','#6a2a4a','#2a4a6a'][k];
    c.beginPath();c.ellipse(p.x,p.y,3.2,2.4,-.4,0,7);c.fill();c.fillRect(p.x+2,p.y-12,1.5,12);if(k!==1)c.fillRect(p.x+2,p.y-12,6,2);c.restore();}}
const amBandLights=b=>{const {cx,cy,r,ph,ch}=amBandGeo(b);return tbLit([[cx,cy+r,ph+ch-6],[cx,cy,ph+30]]);};
if(typeof CAP_BLD!=='undefined')CAP_BLD.bandstand={live:amBandLive,lights:amBandLights};

/* ---- Thai ---- */
if(typeof DSIGN_TH!=='undefined')Object.assign(DSIGN_TH,{"Artisans' Row":'ย่านช่างฝีมือ','Market Gate':'ประตูตลาด'});
if(typeof TH!=='undefined')Object.assign(TH,{'The Forge Royal, the Sigil Forge and the Hall of Awakening':'โรงตีเหล็กหลวง โรงหลอมซิกิล และหอแห่งการตื่นรู้',
  'The Aurel Market and the Royal Stables, by the road to Hearthvale':'ตลาดออเรลและคอกม้าหลวง ริมถนนไปเฮิร์ธเวล',
  'The Dye & Wardrobe, the bandstand and the pond':'ร้านย้อมสีกับตู้เสื้อผ้า ศาลาดนตรี และสระน้ำ',
  'The Grand Library, the Alchemist and Seer Valen':'หอสมุดใหญ่ นักเล่นแร่แปรธาตุ และผู้หยั่งรู้วาเลน'});

"use strict";
/* ================= the Sigil Spire's tower in Hearthvale (v2.3.731, owner request: "make it a building, so people know") =================
   A tall tower with a great crystal turning above the top, its soft light seen from the fountain square. The tower itself
   is drawn in js/bldnew.js; the crystal and its motes here, live. Tapping any part of it walks to Keeper Ondra at its door. */
const spTwGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,cx=(X0+X1)/2,cy=(Y0+Y1)/2-6;
  const T=[];let h=14;for(const [r,t] of [[56,46],[47,38],[39,33],[31,29],[23,25]]){T.push({r,h0:h,h1:h+t});h+=t+5;}return{X0,Y0,X1,Y1,cx,cy,T,top:h};};
function spTwLive(b){const G=spTwGeo(b),c=ctx,p=TB_P(G.cx,G.cy,G.top+30),t=now,x=p.x,y=p.y+Math.sin(t*1.3)*3;c.save();
  const g=c.createRadialGradient(x,y,2,x,y,50);g.addColorStop(0,'rgba(160,240,255,.55)');g.addColorStop(.4,'rgba(130,200,255,.2)');g.addColorStop(1,'rgba(130,160,255,0)');c.globalAlpha=.8+.2*Math.sin(t*2);c.fillStyle=g;c.fillRect(x-50,y-50,100,100);c.globalAlpha=1;
  // the crystal turns: its middle edge slides from side to side
  const w=13,h=24,m=Math.sin(t*.9)*w*.6,q=(a,col)=>{c.fillStyle=col;c.beginPath();a.forEach(([i,j],k)=>k?c.lineTo(x+i,y+j):c.moveTo(x+i,y+j));c.closePath();c.fill();};
  q([[0,-h],[m,-3],[-w,-3]],'#d8faff');q([[0,-h],[w,-3],[m,-3]],'#7fd8f0');q([[-w,-3],[m,-3],[0,h]],'#8fe0f4');q([[m,-3],[w,-3],[0,h]],'#3f9cc4');
  c.strokeStyle='#1f5f80';c.lineWidth=1.4;c.lineJoin='round';c.beginPath();c.moveTo(x,y-h);c.lineTo(x+w,y-3);c.lineTo(x,y+h);c.lineTo(x-w,y-3);c.closePath();c.stroke();
  // a few motes circle it
  for(let i=0;i<5;i++){const a=t*.8+i*1.257,d=24,k=Math.sin(a);c.globalAlpha=k>0?.95:.4;c.fillStyle=i%2?'#ffe7a0':'#c8f6ff';c.beginPath();c.arc(x+Math.cos(a)*d,y+k*8+Math.sin(t+i)*4,1.7,0,7);c.fill();}
  c.restore();}
if(typeof TOWN_BLD!=='undefined')TOWN_BLD.spire={live:spTwLive,signAt:b=>{const G=spTwGeo(b);return[{name:b.name,x:G.cx/TILE,w:0,y:(G.cy+G.T[0].r)/TILE,h:0},66];}};
if(typeof NPC_TH!=='undefined')Object.assign(NPC_TH,{'Sigil Spire':'หอคอยซิกิล','Spire Keeper Ondra':'ออนดรา ผู้เฝ้าหอคอย'});
// a tap on the tower's picture: its keeper, or nothing
function spTowerTap(sc){if(zoneId!=='town'||!Z)return null;const b=(Z.buildings||[]).find(b=>b.npc&&b.npc.role==='spire');if(!b)return null;const G=spTwGeo(b);
  const hit=G.T.some(t=>{const w=t.r*2*ISO+5,a=TB_P(G.cx,G.cy+0,t.h1+5),d=Math.abs(sc.x-a.x);return d<=w&&sc.y>=a.y-(w-d)/2&&sc.y<=TB_P(G.cx,G.cy,t.h0).y+(w-d)/2;})||Math.hypot(sc.x-TB_P(G.cx,G.cy).x,sc.y-TB_P(G.cx,G.cy,G.top+30).y)<26;
  return hit?Z.npcs.find(n=>n.role==='spire')||null:null;}

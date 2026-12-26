"use strict";
/* ================= the Sigil Spire's tower in Hearthvale (v2.3.731, owner request: "make it a building, so people know") =================
   Five purple stone storeys, each a little narrower than the one below, gold ledges between them, lit arched windows, and
   a great crystal turning above the top with a soft light that can be seen from the fountain square. It is the same tower
   as in the Spire's window. The body is drawn once into the building cache; the crystal and its motes are drawn live.
   Tapping any part of the tower walks to Keeper Ondra at its door. */
const spTwGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,cx=(X0+X1)/2,cy=(Y0+Y1)/2-6;
  const T=[];let h=14;for(const [r,t] of [[56,46],[47,38],[39,33],[31,29],[23,25]]){T.push({r,h0:h,h1:h+t});h+=t+5;}return{X0,Y0,X1,Y1,cx,cy,T,top:h};};
function spTwArch(S,u,h,w,t,fill,line){const p=[S(u-w,h),S(u-w,h+t)];for(let i=1;i<8;i++){const a=Math.PI*i/8;p.push(S(u-Math.cos(a)*w,h+t+Math.sin(a)*w));}p.push(S(u+w,h+t),S(u+w,h));poly(p,fill,line===undefined?TB_OL:line);}
function spTwBody(b){const G=spTwGeo(b),{cx,cy,T}=G,P=TB_P,c=ctx,st='#8a7cb8',stR='#625489',lt='#a99cd2',gold='#e8c25a',goldR='#b08a34';
  const r0=T[0].r;poly([P(cx-r0,cy+r0+16),P(cx+r0+38,cy+r0+16),P(cx+r0+38,cy-r0+24),P(cx+r0,cy-r0)],'rgba(0,0,0,.2)');
  // two broad steps, then the storeys from the ground up
  tbBox(cx-r0-14,cy-r0-8,cx+r0+14,cy+r0+14,0,7,'#8d8798','#6e687a','#aaa4b6');tbBox(cx-r0-6,cy-r0-4,cx+r0+6,cy+r0+6,7,14,'#9b95a8','#7a7488','#bab4c6');
  T.forEach((t,i)=>{const r=t.r,x0=cx-r,x1=cx+r,y0=cy-r,y1=cy+r,L=r*2,F=tbF(x0,y1),R=tbR(x1,y1);
    tbBox(x0,y0,x1,y1,t.h0,t.h1,st,stR);tbTex(F,0,t.h0,L,t.h1,'stone',i*7+3);tbTex(R,0,t.h0,L,t.h1,'stone',i*7+5);
    // pale corner stones
    for(let h=t.h0+3,k=0;h<t.h1-6;h+=9,k++){tbQuad(F,L-(k%2?9:6),h,L,h+7,lt,null);tbQuad(R,0,h,k%2?6:9,h+7,'#7a6ca6',null);tbQuad(F,0,h,k%2?6:9,h+7,lt,null);}
    // windows, warm light inside
    const mid=t.h0+(t.h1-t.h0)*.26;for(const [S,dim] of [[F,0],[R,1]]){const us=i===0?(dim?[L*.3,L*.7]:[]):i<3?[L*.32,L*.68]:[L/2],w=i<3?5.5:5;
      for(const u of us){spTwArch(S,u,mid-1,w+2.2,11,dim?goldR:gold);spTwArch(S,u,mid,w,11,dim?'#e8a94a':'#ffd97a',null);const a=S(u,mid),z=S(u,mid+11+w);tbSeg(a,z,'rgba(90,50,20,.7)',1);}}
    // the gold ledge
    const e=5;tbBox(x0-e,y0-e,x1+e,y1+e,t.h1,t.h1+5,gold,goldR,i<4?'#6f629c':'#8a7cb8');});
  // the door under a gold arch, with a sigil crystal over it and two lanterns
  const t=T[0],F=tbF(cx-t.r,cy+t.r),u=t.r;spTwArch(F,u,14,15,16,gold);spTwArch(F,u,14,11.5,16,'#2a1c44');spTwArch(F,u,14,8,14,'#7a4fc0',null);spTwArch(F,u,14,4.5,11,'#c9a4ff',null);
  tbLantern(F(u-30,46));tbLantern(F(u+30,46));
  // blue-violet banners with a crystal, down the second storey's corners
  {const q=T[1],S=tbF(cx-q.r,cy+q.r);for(const v of [q.r]){const a=S(v-7,q.h1-3),d=S(v+7,q.h1-3),e=S(v+7,q.h0+6),f=S(v,q.h0-1),g=S(v-7,q.h0+6);poly([a,d,e,f,g],'#2f4fa0',TB_OL);const m=S(v,q.h0+21);c.fillStyle='#8fe8f8';c.beginPath();c.moveTo(m.x,m.y-7);c.lineTo(m.x+4,m.y);c.lineTo(m.x,m.y+7);c.lineTo(m.x-4,m.y);c.closePath();c.fill();}}
  // four gold claws on the top hold the crystal's place
  const r=T[4].r,H=T[4].h1+5;for(const [i,j] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const a=P(cx+i*r*.8,cy+j*r*.8,H),z=P(cx+i*r*.42,cy+j*r*.42,H+17);c.strokeStyle='#8a6a24';c.lineWidth=4.5;c.lineCap='round';c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo(a.x+(a.x-z.x)*.3,(a.y+z.y)/2,z.x,z.y);c.stroke();c.strokeStyle=gold;c.lineWidth=2.6;c.stroke();}}
function spTwLive(b){const G=spTwGeo(b),c=ctx,p=TB_P(G.cx,G.cy,G.top+30),t=now,x=p.x,y=p.y+Math.sin(t*1.3)*3;c.save();
  const g=c.createRadialGradient(x,y,2,x,y,50);g.addColorStop(0,'rgba(160,240,255,.55)');g.addColorStop(.4,'rgba(130,200,255,.2)');g.addColorStop(1,'rgba(130,160,255,0)');c.globalAlpha=.8+.2*Math.sin(t*2);c.fillStyle=g;c.fillRect(x-50,y-50,100,100);c.globalAlpha=1;
  // the crystal turns: its middle edge slides from side to side
  const w=13,h=24,m=Math.sin(t*.9)*w*.6,q=(a,col)=>{c.fillStyle=col;c.beginPath();a.forEach(([i,j],k)=>k?c.lineTo(x+i,y+j):c.moveTo(x+i,y+j));c.closePath();c.fill();};
  q([[0,-h],[m,-3],[-w,-3]],'#d8faff');q([[0,-h],[w,-3],[m,-3]],'#7fd8f0');q([[-w,-3],[m,-3],[0,h]],'#8fe0f4');q([[m,-3],[w,-3],[0,h]],'#3f9cc4');
  c.strokeStyle='#1f5f80';c.lineWidth=1.4;c.lineJoin='round';c.beginPath();c.moveTo(x,y-h);c.lineTo(x+w,y-3);c.lineTo(x,y+h);c.lineTo(x-w,y-3);c.closePath();c.stroke();
  // a few motes circle it
  for(let i=0;i<5;i++){const a=t*.8+i*1.257,d=24,k=Math.sin(a);c.globalAlpha=k>0?.95:.4;c.fillStyle=i%2?'#ffe7a0':'#c8f6ff';c.beginPath();c.arc(x+Math.cos(a)*d,y+k*8+Math.sin(t+i)*4,1.7,0,7);c.fill();}
  c.restore();}
const spTwLights=b=>{const G=spTwGeo(b),o=[[G.cx-30,G.cy+G.T[0].r,46],[G.cx+30,G.cy+G.T[0].r,46],[G.cx,G.cy+G.T[0].r,26,1],[G.cx,G.cy,G.top+30]];for(const i of [1,2,3]){const t=G.T[i];o.push([G.cx,G.cy+t.r,t.h0+14]);}return tbLit(o);};
if(typeof TOWN_BLD!=='undefined')TOWN_BLD.spire={body:spTwBody,live:spTwLive,signAt:b=>{const G=spTwGeo(b);return[{name:b.name,x:G.cx/TILE,w:0,y:(G.cy+G.T[0].r)/TILE,h:0},66];},lights:spTwLights};
if(typeof NPC_TH!=='undefined')Object.assign(NPC_TH,{'Sigil Spire':'หอคอยซิกิล','Spire Keeper Ondra':'ออนดรา ผู้เฝ้าหอคอย'});
// a tap on the tower's picture: its keeper, or nothing
function spTowerTap(sc){if(zoneId!=='town'||!Z)return null;const b=(Z.buildings||[]).find(b=>b.npc&&b.npc.role==='spire');if(!b)return null;const G=spTwGeo(b);
  const hit=G.T.some(t=>{const w=t.r*2*ISO+5,a=TB_P(G.cx,G.cy+0,t.h1+5),d=Math.abs(sc.x-a.x);return d<=w&&sc.y>=a.y-(w-d)/2&&sc.y<=TB_P(G.cx,G.cy,t.h0).y+(w-d)/2;})||Math.hypot(sc.x-TB_P(G.cx,G.cy).x,sc.y-TB_P(G.cx,G.cy,G.top+30).y)<26;
  return hit?Z.npcs.find(n=>n.role==='spire')||null:null;}

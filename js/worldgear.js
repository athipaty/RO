"use strict";
/* ================= how the world bosses' gear looks (v2.3.786) =================
   The Rimeheart weapons are one family: pale ice grown out of dark blue steel and silver, with the Colossus's glowing
   heart set in each. One drawing serves the hand and the bag (grip at 0,0, weapon up -y, like js/bossgear.js, whose
   bgInk and bgHalo it uses). The numbers are in js/bossgear.js (RELICS). Loaded after js/iconvariety.js. */
const WG={ice:'#a8dcfa',steel:'#3c4c80',silver:'#dce8f4'};
const wgPoly=(g,p,c,w)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();bgInk(g,c,w);};
const wgIce=(g,y0,y1)=>{const q=g.createLinearGradient(-4,y0,4,y1);q.addColorStop(0,'#ffffff');q.addColorStop(.45,'#b4e4ff');q.addColorStop(1,'#5aa4ec');return q;};
const wgLine=(g,p,c,w)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=c;g.lineWidth=w;g.stroke();};
// the frozen heart: a cut gem, lit from inside
function wgHeart(g,x,y,r){bgHalo(g,x,y,r*2.6,'#8ae4ff');const p=[[0,1.4],[-1.25,.1],[-1.05,-.85],[-.5,-1.25],[0,-.7],[.5,-1.25],[1.05,-.85],[1.25,.1]].map(([a,b])=>[x+a*r,y+b*r]);wgPoly(g,p,'#2fb4f8',.9);
  g.fillStyle='#d8f8ff';g.beginPath();g.moveTo(x-r*.85,y-r*.6);g.lineTo(x-r*.45,y-r*.95);g.lineTo(x,y-r*.35);g.lineTo(x-r*.35,y+r*.2);g.closePath();g.fill();}
function wgHilt(g,y0,y1){g.beginPath();g.roundRect(-1.4,y1,2.8,y0-y1,1);bgInk(g,WG.steel);g.strokeStyle=WG.silver;g.lineWidth=.8;for(let y=y1+1.6;y<y0-.6;y+=2.3){g.beginPath();g.moveTo(-1.3,y+.8);g.lineTo(1.3,y-.4);g.stroke();}
  wgPoly(g,[[0,y0-.4],[1.9,y0+1.5],[0,y0+3.6],[-1.9,y0+1.5]],WG.ice,.9);}
const wgWrap=f=>g=>{g.save();g.lineJoin='round';g.lineCap='round';f(g);g.restore();};
const WG_ART={
  rimeblade:wgWrap(g=>{bgHalo(g,0,-17,13,'#8ad4ff');wgHilt(g,5,-1);
    wgPoly(g,[[-2.4,-4],[-3.5,-12],[-2.3,-13.4],[-3.1,-21],[0,-32],[3.1,-21],[2.3,-13.4],[3.5,-12],[2.4,-4]],wgIce(g,-30,-4),1.1);
    wgLine(g,[[0,-28],[0,-9]],'rgba(60,120,200,.55)',.9);wgLine(g,[[-1.5,-21],[-1.1,-8]],'rgba(255,255,255,.95)',.9);
    for(const s of [-1,1])wgPoly(g,[[s*1,-4.8],[s*5.2,-6.2],[s*9.2,-9.4],[s*7.6,-3.6],[s*1,-1.4]],s<0?WG.silver:'#b8c8e0',1);
    wgHeart(g,0,-3.6,2.3);}),
  rimeaxew:wgWrap(g=>{bgHalo(g,0,-19,14,'#8ad4ff');g.beginPath();g.roundRect(-1.4,-25,2.8,27,1);bgInk(g,WG.steel);wgHilt(g,5,-3);
    for(const s of [-1,1]){g.beginPath();g.moveTo(s*1.2,-22.6);g.quadraticCurveTo(s*5,-25,s*10.4,-28.4);g.quadraticCurveTo(s*9.4,-24,s*11.6,-20.6);g.quadraticCurveTo(s*9,-16.6,s*9.8,-11.4);g.quadraticCurveTo(s*5,-15.4,s*1.2,-16.2);g.closePath();bgInk(g,wgIce(g,-28,-12),1.1);
      wgLine(g,[[s*9.2,-25.6],[s*10,-20.6],[s*8.6,-14.4]],'rgba(255,255,255,.95)',.9);}
    wgPoly(g,[[-1.8,-24],[0,-30.4],[1.8,-24]],WG.silver,1);g.beginPath();g.roundRect(-2.6,-23.4,5.2,8,1.4);bgInk(g,WG.silver);wgHeart(g,0,-19.4,2.2);}),
  rimedagger:wgWrap(g=>{bgHalo(g,0,-11,10,'#8ad4ff');wgHilt(g,4,-1);
    wgPoly(g,[[-2.1,-3.4],[-3.1,-10],[-1.6,-11],[-1.7,-15],[1.6,-22],[2.5,-13],[1.7,-11.6],[2.3,-3.4]],wgIce(g,-21,-3),1.1);
    wgLine(g,[[-.9,-14],[-.8,-6]],'rgba(255,255,255,.95)',.8);
    for(const s of [-1,1])wgPoly(g,[[s*.8,-3.8],[s*5.8,-6.6],[s*4.4,-1.6],[s*.8,-.9]],WG.silver,.9);wgHeart(g,0,-2.7,1.8);}),
  rimemace:wgWrap(g=>{bgHalo(g,0,-19,14,'#8ad4ff');wgHilt(g,5,-12);
    for(const [a,l] of [[-2.3,8.6],[-1.15,8.6],[0,11],[1.15,8.6],[2.3,8.6]]){g.save();g.translate(0,-18.4);g.rotate(a);wgPoly(g,[[-2.3,-2],[-1.5,-l*.7],[.4,-l],[1.9,-l*.62],[2.3,-2]],wgIce(g,-l,0),1);g.restore();}
    g.beginPath();g.arc(0,-18.4,4.6,0,7);bgInk(g,WG.steel);g.beginPath();g.roundRect(-2.8,-13.8,5.6,2.6,1.1);bgInk(g,WG.silver);wgHeart(g,0,-18.6,2.7);}),
  rimestaff:wgWrap(g=>{bgHalo(g,0,-22,13,'#8ad4ff');g.beginPath();g.roundRect(-1.3,-18,2.6,25,1);bgInk(g,WG.steel);g.strokeStyle=WG.silver;g.lineWidth=.8;for(let y=-15;y<5;y+=3.4){g.beginPath();g.moveTo(-1.2,y+1);g.lineTo(1.2,y-.4);g.stroke();}
    for(const s of [-1,1])wgPoly(g,[[s*.8,-15],[s*5.6,-18],[s*7.6,-25],[s*4.9,-22.2],[s*4.2,-31],[s*2.5,-20.6],[s*.8,-18.4]],s<0?'#d8f2ff':'#86c4f6',1);
    g.beginPath();g.roundRect(-2.7,-17,5.4,2.8,1.1);bgInk(g,WG.silver);wgPoly(g,[[0,5.6],[1.8,7.6],[0,10],[-1.8,7.6]],WG.ice,.9);wgHeart(g,0,-23,2.7);})};
if(typeof WA!=='undefined')for(const id in WG_ART)WA[id]=()=>WG_ART[id](ctx);
if(typeof WA_BOW!=='undefined')WA_BOW.rimebow={wood:'#8fd0f8',grip:'#3c4c80',scale:1.15,thick:3.6,tip:'#ffffff',feather:'#dff4ff'};
if(typeof IV!=='undefined'&&IV.art){
  const icon=(id,k,dx,dy)=>{IV.art[id]=g=>{g.save();g.translate(dx,dy);g.rotate(-Math.PI/4);g.scale(k,k);WG_ART[id](g);g.restore();IV.badge(g,'crown','#2f7fd0');};};
  icon('rimeblade',.8,24.2,24.2);icon('rimeaxew',.83,24,24);icon('rimedagger',1.12,22.8,22.8);icon('rimemace',.88,24,24);icon('rimestaff',.8,23.6,23.6);
  IV.art.rimebow=wgWrap(g=>{bgHalo(g,13,13,13,'#8ad4ff');g.translate(16,16);g.rotate(Math.PI/4);
    g.beginPath();g.moveTo(3.6,-14);g.lineTo(3.6,14);g.strokeStyle='#eefaff';g.lineWidth=1;g.stroke();
    for(const s of [-1,1]){wgPoly(g,[[-6.4,s*1.6],[-5.9,s*7.6],[-9,s*9.6],[-3.6,s*10.2],[3.4,s*15],[-1.2,s*7.8],[-3.2,s*1.6]],s<0?'#d8f2ff':'#8accf8',1.1);}
    wgLine(g,[[3.4,0],[-13,0]],'#6a5a4a',1.3);wgPoly(g,[[-15.4,0],[-11.4,-2],[-11.4,2]],'#eefaff',.9);
    g.beginPath();g.roundRect(-7.2,-3.4,4.8,6.8,1.6);bgInk(g,WG.steel);wgHeart(g,-4.8,0,1.9);
    g.rotate(-Math.PI/4);g.translate(-16,-16);IV.badge(g,'crown','#2f7fd0');});
  // a wild rose in a ring of thorns
  IV.art.motherrose=wgWrap(g=>{bgHalo(g,16,15,14,'#ff9ac8');g.beginPath();g.arc(16,17,10.4,0,7);g.lineWidth=4;g.strokeStyle='#20160f';g.stroke();g.lineWidth=2.2;g.strokeStyle='#5a9a3c';g.stroke();
    for(let i=0;i<9;i++){const a=i*.698+.3;g.save();g.translate(16+Math.cos(a)*10.4,17+Math.sin(a)*10.4);g.rotate(a+Math.PI/2);wgPoly(g,[[-1.5,-.6],[0,-4],[1.5,-.6]],'#8ac850',.8);g.restore();}
    for(const s of [-1,1]){g.beginPath();g.moveTo(16+s*3,19);g.quadraticCurveTo(16+s*7,16.6,16+s*11,21.4);g.quadraticCurveTo(16+s*6,24.4,16+s*3,19);bgInk(g,'#4e9a34',1);}
    for(let i=0;i<5;i++){const a=i*1.2566-1.57;g.beginPath();g.ellipse(16+Math.cos(a)*4.6,14.6+Math.sin(a)*4.6,4.5,3.7,a+1.57,0,7);bgInk(g,i%2?'#f07ab4':'#e8629f',1.1);}
    g.beginPath();g.arc(16,14.6,3.9,0,7);bgInk(g,'#c83c7c',1);g.beginPath();g.arc(16.2,14.8,2,.4,5);g.lineWidth=1.1;g.strokeStyle='#ffc4de';g.stroke();
    IV.badge(g,'crown','#2f7fd0');});}

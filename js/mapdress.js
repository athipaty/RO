"use strict";
/* ================= dressed-up maps (v2.3.392, user request: after the monsters, the maps; the later regions use plain
   scenery: one rock or one tree copied over and over on flat ground) =================
   Region by region (two at a time, lowest level first), a region gets its own look, the way Greenmoss Meadow did in
   v2.3.363 (js/firstlook.js):
   - the ground is painted once with its own details (patches of light and shade, flowers, heather, stones, cracks...)
   - its rocks and trees are drawn in detail, in a few kinds and sizes mixed by place, so no two stretches look the same
   - small props stand about (bushes, cairns, hay rolls...)
   All of it is picture only: the map's tiles (walls, water, where monsters walk) are untouched, so it is the same map for
   everyone and for the server, and nothing new blocks your way. */

// a region's look: ground(g,z,info) paints the ground picture once; props: [[kind,weight]] stand on open ground;
// swap(o,r) gives the picture for one of the map's own rocks or trees (r: a number 0..1 fixed by place) or nothing
const MD_LOOK={};
// the pictures: name -> [w,h,ax,ay,draw(g,ax,ay,R,v),sway]
const MD_PIC={};
const mdH=(x,y)=>{let h=((Math.floor(x)*73856093)^(Math.floor(y)*19349663))>>>0;h=Math.imul(h^h>>>13,1274126177)>>>0;return (h&65535)/65536;};
function mdSprite(name,v){const d=MD_PIC[name];if(!d)return null;return flPic('md'+name+v,d[0],d[1],d[2],d[3],g=>d[4](g,d[2],d[3],seeded(name.length*131+v*977+7),v));}
// small drawing helpers for the pictures
const mdE=(g,x,y,rx,ry,c,a)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),a||0,0,7);g.fill();};
const mdC=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(.1,r),0,7);g.fill();};
const mdPoly=(g,pts,c)=>{g.fillStyle=c;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();};
const mdShade=(hex,f)=>{const n=parseInt(hex.slice(1),16),r=n>>16,gg=n>>8&255,b=n&255,m=x=>Math.max(0,Math.min(255,Math.round(x*f)));return `rgb(${m(r)},${m(gg)},${m(b)})`;};
// a leafy canopy: many overlapping round clumps, darker below and lit at the upper left, with leaf flecks
function mdCanopy(g,cx,cy,rx,ry,cols,R,n){const [dk,md,lt,hi]=cols;
  for(let pass=0;pass<3;pass++)for(let i=0;i<n;i++){const a=R()*6.283,d=Math.sqrt(R()),x=cx+Math.cos(a)*rx*d*.85,y=cy+Math.sin(a)*ry*d*.85,r=(rx+ry)*.5*(.28+R()*.16);
    const up=(cy-y)/ry,left=(cx-x)/rx;const c=pass===0?dk:pass===1?(up+left*.5>-.1?md:dk):(up+left*.6>.25?lt:md);if(pass===2&&R()<.4)continue;
    mdC(g,x+(pass===0?1.5:0),y+(pass===0?2:0)-pass*1.2,r*(pass===2?.7:1),c);}
  for(let i=0;i<n*2;i++){const a=R()*6.283,d=Math.sqrt(R()),x=cx+Math.cos(a)*rx*d,y=cy+Math.sin(a)*ry*d;if((cy-y)/ry+(cx-x)/rx*.5<0)continue;mdC(g,x,y,1.1,hi);}}
function mdTrunk(g,ax,ay,h,w,col,dark){g.fillStyle=dark;g.beginPath();g.moveTo(ax-w*.75,ay);g.quadraticCurveTo(ax-w*.45,ay-h*.5,ax-w*.4,ay-h);g.lineTo(ax+w*.4,ay-h);g.quadraticCurveTo(ax+w*.45,ay-h*.5,ax+w*.75,ay);g.closePath();g.fill();
  g.fillStyle=col;g.beginPath();g.moveTo(ax-w*.7,ay);g.quadraticCurveTo(ax-w*.4,ay-h*.5,ax-w*.38,ay-h);g.lineTo(ax+w*.05,ay-h);g.quadraticCurveTo(ax,ay-h*.5,ax+w*.1,ay);g.closePath();g.fill();
  g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=.7;for(let i=0;i<4;i++){const x=ax-w*.3+i*w*.2;g.beginPath();g.moveTo(x,ay-2);g.lineTo(x+.5,ay-h*.85);g.stroke();}}
const mdShadow=(g,x,y,rx)=>mdE(g,x,y,rx,rx*.36,'rgba(0,0,0,.22)');
// grass tufts at the foot of something
function mdTufts(g,ax,ay,wd,n,cols,R){for(let i=0;i<n;i++){const x=ax+(R()-.5)*wd,h=4+R()*6,l=(R()-.5)*4;g.strokeStyle=cols[i%cols.length];g.lineWidth=1.1;g.beginPath();g.moveTo(x,ay+1);g.quadraticCurveTo(x+l*.3,ay-h*.6,x+l,ay-h);g.stroke();}}
// a weathered stone: a faceted outline, lit face, shaded side, cracks and lichen
function mdBoulder(g,ax,ay,w,h,col,R,opt){opt=opt||{};const pts=[];const n=9;for(let i=0;i<n;i++){const a=Math.PI+i/(n-1)*Math.PI,rr=.82+R()*.3;pts.push([ax+Math.cos(a)*w*rr,ay-2+Math.sin(a)*h*rr*(i===0||i===n-1?.2:1)]);}
  pts.push([ax+w*.95,ay]);pts.push([ax-w*.95,ay]);
  mdPoly(g,pts,mdShade(col,.62));
  // lit face (upper left part)
  const lit=pts.slice(0,6).map(([x,y])=>[x+(ax-x)*.08,y+(ay-y)*.08]);lit.push([ax+w*.05,ay-h*.25]);lit.push([ax-w*.6,ay-1]);mdPoly(g,lit,col);
  const top=pts.slice(1,5).map(([x,y])=>[x+(ax-x)*.18,y+(ay-y)*.18]);top.push([ax-w*.2,ay-h*.55]);mdPoly(g,top,mdShade(col,1.18));
  g.strokeStyle='rgba(30,26,22,.45)';g.lineWidth=.9;for(let i=0;i<(opt.cracks??2);i++){let x=ax-w*.4+R()*w*.8,y=ay-h*(.3+R()*.5);g.beginPath();g.moveTo(x,y);for(let j=0;j<3;j++){x+=(R()-.4)*w*.25;y+=R()*h*.25;g.lineTo(x,y);}g.stroke();}
  if(opt.lichen!==0)for(let i=0;i<(opt.lichen||5);i++){const x=ax+(R()-.5)*w*1.3,y=ay-h*(.2+R()*.7);const c=R()<.5?'rgba(200,196,120,.75)':R()<.5?'rgba(214,150,70,.7)':'rgba(170,190,160,.7)';mdE(g,x,y,1.5+R()*2.5,1+R()*1.6,c);}
  if(opt.moss)mdE(g,ax-w*.15,ay-h*.88,w*.45,h*.14,opt.moss,-.15);
  g.strokeStyle='rgba(20,18,16,.55)';g.lineWidth=1;g.beginPath();pts.slice(0,n).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();}

/* ---- Goldleaf Downs: rolling golden grassland ---- */
MD_PIC.goldoak=[96,128,48,116,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,24);mdTrunk(g,ax,ay,40,10,'#7a5634','#4e321c');
  g.strokeStyle='#5a3c22';g.lineWidth=3;g.beginPath();g.moveTo(ax-1,ay-30);g.lineTo(ax-12,ay-46);g.moveTo(ax+2,ay-34);g.lineTo(ax+13,ay-50);g.stroke();
  const pal=[['#a8721e','#d49a2a','#f0c048','#fff0a0'],['#9a5a1a','#c8782a','#eaa040','#ffe0a0'],['#8a7a22','#b8a832','#dccc50','#fff8b0']][v%3];
  mdCanopy(g,ax,ay-70,32,30,pal,R,26);
  for(let i=0;i<10;i++)mdE(g,ax-28+R()*56,ay-2+R()*5,2,1,pal[1+(i%2)],R()*3);},.02];
MD_PIC.greenoak=[96,128,48,116,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,24);mdTrunk(g,ax,ay,38,10,'#6e4a2c','#46301c');
  mdCanopy(g,ax+(v-1)*2,ay-70,30-v*2,30,['#2e5a22','#4a8432','#6eaa44','#c8e88a'],R,26);},.02];
MD_PIC.hawthorn=[84,110,42,100,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,20);mdTrunk(g,ax,ay,22,7,'#6a5038','#3e2c1c');
  g.strokeStyle='#4a3424';g.lineWidth=2;for(const [dx,dy] of [[-14,-34],[12,-36],[0,-42]]){g.beginPath();g.moveTo(ax,ay-18);g.quadraticCurveTo(ax+dx*.4,ay-24,ax+dx,ay+dy);g.stroke();}
  mdCanopy(g,ax,ay-48,26,20,['#2e5424','#46762e','#5e9440','#a8d070'],R,22);
  for(let i=0;i<60;i++){const a=R()*6.283,d=Math.sqrt(R());const x=ax+Math.cos(a)*24*d,y=ay-48+Math.sin(a)*18*d;mdC(g,x,y,1.3,i%5?'#fbf6ee':'#f4d0dc');}},.025];
MD_PIC.gorse=[52,40,26,34,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,16);for(let i=0;i<14;i++){const x=ax+(R()-.5)*30,y=ay-4-R()*16;mdC(g,x,y,5+R()*3,i<6?'#2e4a22':'#3e6430');}
  g.strokeStyle='#557a3a';g.lineWidth=.8;for(let i=0;i<20;i++){const x=ax+(R()-.5)*30,y=ay-4-R()*18;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*4,y-3);g.stroke();}
  for(let i=0;i<34;i++){const x=ax+(R()-.5)*30,y=ay-6-R()*18;mdC(g,x,y,1.4,i%4?'#f6cc2a':'#ffe46a');}},.03];
MD_PIC.hayroll=[56,44,28,38,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,20);
  g.fillStyle='#c09440';g.beginPath();g.ellipse(ax-2,ay-13,19,13,0,0,7);g.fill();g.fillStyle='#a87c30';g.fillRect(ax-21,ay-14,30,14);
  g.strokeStyle='rgba(120,80,20,.5)';g.lineWidth=.8;for(let i=0;i<8;i++){g.beginPath();g.moveTo(ax-20+i*3.6,ay-25);g.lineTo(ax-19+i*3.6,ay-1);g.stroke();}
  mdE(g,ax+9,ay-13,9,13,'#d8b058');g.strokeStyle='rgba(140,96,30,.7)';g.lineWidth=.9;for(const r of [3,6,9]){g.beginPath();g.ellipse(ax+9,ay-13,r*.7,r,0,0,7);g.stroke();}
  g.strokeStyle='rgba(255,240,180,.6)';g.lineWidth=.7;for(let i=0;i<10;i++){const x=ax-18+R()*28;g.beginPath();g.moveTo(x,ay-25+R()*4);g.lineTo(x+R()*3,ay-22+R()*4);g.stroke();}
  mdTufts(g,ax,ay,40,10,['#6a9a3a','#8ab84a'],R);}];
MD_PIC.drywall=[70,40,35,34,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,26);
  for(let row=0;row<3;row++)for(let i=0;i<6-row;i++){const x=ax-26+row*5+i*10+(R()-.5)*2,y=ay-4-row*7;mdE(g,x,y,5.5,4,mdShade('#9a958a',.8+R()*.35));mdE(g,x-1,y-1.5,3,1.5,'rgba(255,255,255,.18)');
    if(R()<.3)mdE(g,x,y-3,3,1.2,'#7a9a4a');}
  mdTufts(g,ax,ay,56,12,['#5e8c34','#86b44a'],R);}];
MD_PIC.molehill=[34,20,17,16,(g,ax,ay,R,v)=>{mdE(g,ax,ay-3,11,6,'#6a4a2e');mdE(g,ax-2,ay-5,7,4,'#80603c');for(let i=0;i<5;i++)mdC(g,ax+(R()-.5)*14,ay-2+R()*3,1.2,'#5a3e24');}];
MD_PIC.daisybank=[44,26,22,20,(g,ax,ay,R,v)=>{mdTufts(g,ax,ay,30,16,['#5e8c34','#7aaa44','#8cbc54'],R);for(let i=0;i<9;i++){const x=ax+(R()-.5)*28,y=ay-5-R()*7;for(let p=0;p<5;p++){const a=p*1.257;mdC(g,x+Math.cos(a)*1.8,y+Math.sin(a)*1.8,1.3,'#ffffff');}mdC(g,x,y,1,'#f2c230');}}];
MD_LOOK.downs={
  ground(g,z,f){const {W,H,T,R,at}=f;
    // broad sunlit swells and shaded hollows, like rolling hills
    for(let i=0;i<W*H/30;i++){const x=R()*W*T,y=R()*H*T,r=60+R()*110,sun=R()<.6,gr=g.createRadialGradient(x,y,0,x,y,r);
      gr.addColorStop(0,sun?'rgba(236,214,110,.2)':'rgba(30,70,20,.14)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // the wind combing the long grass: pale streaks in one direction
    for(let i=0;i<W*H*.9;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const l=6+R()*10;
      g.strokeStyle=R()<.5?'rgba(230,220,140,.28)':'rgba(40,80,20,.18)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.5,y-1.5,x+l,y-.5);g.stroke();}
    // buttercups, daisies and clover in drifts
    const FL=[['#f6d22a','#c89a10',2.2],['#ffffff','#f2c230',2],['#c890d0','#8a4a9a',1.6],['#fff6c0','#e0b030',1.8]];
    for(let i=0;i<W*H/24;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const [pc,cc,ps]=FL[Math.floor(R()*FL.length)],n=8+Math.floor(R()*12),rad=T*(.7+R()*1.2);
      for(let k=0;k<n;k++){const a=R()*6.283,d=Math.sqrt(R())*rad,fx=(cx+.5)*T+Math.cos(a)*d,fy=(cy+.5)*T+Math.sin(a)*d;if(at(Math.floor(fx/T),Math.floor(fy/T))!==0)continue;
        g.fillStyle=pc;for(let p=0;p<5;p++){const pa=p*1.2566;g.beginPath();g.arc(fx+Math.cos(pa)*ps,fy+Math.sin(pa)*ps,ps*.7,0,7);g.fill();}g.fillStyle=cc;g.beginPath();g.arc(fx,fy,ps*.5,0,7);g.fill();}}
    // dandelion clocks
    for(let i=0;i<W*H/14;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(x,y,2.2,0,7);g.fill();g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(x,y,1,0,7);g.fill();}},
  props:[['gorse',3],['hayroll',2],['drywall',2],['molehill',2],['daisybank',4]],density:.024,
  swap(o,r){if(o.kind==='tree')return r<.45?'goldoak':r<.75?'greenoak':'hawthorn';}};

/* ---- Windwhistle Heights: a windswept upland of heather and grey granite ---- */
MD_PIC.hboulder=[76,62,38,54,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,26);
  const col=['#9a968c','#8e8c86','#a49e90'][v%3];
  if(v===1){mdBoulder(g,ax-9,ay,16,24,col,R,{moss:'#6e8e44',lichen:4});mdBoulder(g,ax+11,ay,15,18,col,R,{lichen:3});}
  else mdBoulder(g,ax,ay,24+v*2,26-v*2,col,R,{moss:v===0?'#6e8e44':null,lichen:7});
  mdTufts(g,ax,ay,50,14,['#5e7a3a','#7e9a4a','#9aae5a'],R);
  for(let i=0;i<4;i++)mdC(g,ax-20+R()*40,ay-1-R()*3,1.3,'#9a5ab0');}];
MD_PIC.hcrag=[76,104,38,94,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,24);const col=['#a19c90','#96928a','#aaa496'][v%3],h=58+v*8,w=18;
  const pts=[[-w,0],[-w*1.05,-h*.35],[-w*.75,-h*.7],[-w*.3,-h*.95],[w*.15,-h],[w*.55,-h*.82],[w*.85,-h*.5],[w,-h*.2],[w*.95,0]].map(([x,y])=>[ax+x,ay+y]);
  mdPoly(g,pts,mdShade(col,.6));
  mdPoly(g,[[ax-w,ay],[ax-w*1.05,ay-h*.35],[ax-w*.75,ay-h*.7],[ax-w*.3,ay-h*.95],[ax+w*.15,ay-h],[ax+w*.05,ay-h*.5],[ax-w*.1,ay]],col);
  mdPoly(g,[[ax-w*.3,ay-h*.95],[ax+w*.15,ay-h],[ax+w*.55,ay-h*.82],[ax+w*.1,ay-h*.78]],mdShade(col,1.2));
  // strata and cracks
  g.strokeStyle='rgba(40,36,30,.4)';g.lineWidth=.9;for(let i=1;i<5;i++){const y=ay-h*i/5.5;g.beginPath();g.moveTo(ax-w*.9,y+R()*3);g.quadraticCurveTo(ax,y-2+R()*4,ax+w*.9,y+R()*3);g.stroke();}
  g.lineWidth=1.2;g.beginPath();g.moveTo(ax+w*.1,ay-h*.9);g.lineTo(ax+w*.02,ay-h*.6);g.lineTo(ax+w*.2,ay-h*.35);g.lineTo(ax+w*.08,ay-h*.1);g.stroke();
  for(let i=0;i<9;i++){const x=ax+(R()-.5)*w*1.6,y=ay-h*(.1+R()*.8);mdE(g,x,y,1.5+R()*2.5,1+R()*1.5,R()<.5?'rgba(206,198,120,.75)':'rgba(214,146,70,.7)');}
  mdE(g,ax-w*.2,ay-h*.94,w*.5,3,'#6e8e44',-.2);
  // heather at the foot
  for(let i=0;i<16;i++){const x=ax+(R()-.5)*w*2.4,y=ay-R()*5;mdC(g,x,y,2.4,i%3?'#7a4a8a':'#a066b0');}
  mdTufts(g,ax,ay,w*2.6,12,['#5e7a3a','#7e9a4a'],R);}];
MD_PIC.windpine=[90,120,40,108,(g,ax,ay,R,v)=>{mdShadow(g,ax+6,ay,20);
  // a lone pine bent over by the wind, its crown swept to one side
  g.strokeStyle='#4a3424';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(ax,ay);g.bezierCurveTo(ax-2,ay-30,ax+8,ay-50,ax+18,ay-66);g.stroke();g.strokeStyle='#6a4a30';g.lineWidth=3;g.beginPath();g.moveTo(ax-1,ay);g.bezierCurveTo(ax-3,ay-30,ax+6,ay-50,ax+16,ay-65);g.stroke();
  for(const [x,y,rx,ry] of [[ax+8,ay-52,26,8],[ax+18,ay-64,24,8],[ax+24,ay-76,18,7],[ax+2,ay-40,18,6]]){mdE(g,x+2,y+2,rx,ry,'#1e3a26');mdE(g,x,y,rx,ry,'#2e5236');mdE(g,x-rx*.2,y-ry*.3,rx*.6,ry*.5,'#46704a');}
  g.strokeStyle='rgba(20,40,24,.6)';g.lineWidth=.8;for(let i=0;i<24;i++){const x=ax-14+R()*50,y=ay-80+R()*44;g.beginPath();g.moveTo(x,y);g.lineTo(x+4,y+1.5);g.stroke();}},.012];
MD_PIC.rowan=[80,108,40,98,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,18);mdTrunk(g,ax,ay,30,6,'#8a8070','#5a5248');
  mdCanopy(g,ax+4,ay-52,22,22,['#2e4e22','#46702e','#64903e','#b0d070'],R,20);
  for(let i=0;i<8;i++){const x=ax-12+R()*30,y=ay-58+R()*22;for(let k=0;k<5;k++)mdC(g,x+(R()-.5)*5,y+(R()-.5)*4,1.6,k%2?'#d8301a':'#f05028');}},.02];
MD_PIC.heather=[46,26,23,21,(g,ax,ay,R,v)=>{for(let i=0;i<10;i++)mdC(g,ax+(R()-.5)*28,ay-3-R()*5,3.5,i%2?'#3e4a2a':'#4e5a32');
  const cols=[['#8a4a9a','#b070c0'],['#a05a8a','#c880b0'],['#7a4a8a','#a070b8']][v%3];for(let i=0;i<40;i++){const x=ax+(R()-.5)*30,y=ay-4-R()*10;mdC(g,x,y,1.3,cols[i%2]);}}];
MD_PIC.cairn=[44,52,22,46,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,15);const sz=[[0,-4,12,6],[-3,-12,10,5],[3,-19,8,4.5],[-1,-26,6.5,4],[1,-32,5,3.2],[0,-37,3.5,2.6]];
  for(const [dx,dy,rx,ry] of sz.slice(0,4+v)){const c=mdShade('#9a958a',.8+R()*.3);mdE(g,ax+dx,ay+dy,rx,ry,mdShade('#9a958a',.6));mdE(g,ax+dx-.5,ay+dy-1,rx*.92,ry*.8,c);mdE(g,ax+dx-rx*.35,ay+dy-ry*.45,rx*.3,ry*.25,'rgba(255,255,255,.25)');}
  mdTufts(g,ax,ay,26,8,['#5e7a3a','#7e9a4a'],R);}];
MD_PIC.fern=[40,32,20,28,(g,ax,ay,R,v)=>{for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.45,l=14+R()*6;g.strokeStyle='#4a6a2a';g.lineWidth=1;g.beginPath();g.moveTo(ax,ay);g.quadraticCurveTo(ax+Math.cos(a)*l*.6,ay+Math.sin(a)*l*.7-3,ax+Math.cos(a)*l,ay+Math.sin(a)*l*.6);g.stroke();
    for(let k=1;k<6;k++){const u=k/6,x=ax+Math.cos(a)*l*u,y=ay+Math.sin(a)*l*.65*u-2*Math.sin(u*Math.PI);g.strokeStyle=v===2?'#a8783a':'#6a9a3a';g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a-1.2)*3,y+Math.sin(a-1.2)*3);g.moveTo(x,y);g.lineTo(x+Math.cos(a+1.2)*3,y+Math.sin(a+1.2)*3);g.stroke();}}}];
MD_PIC.thistle=[30,40,15,36,(g,ax,ay,R,v)=>{g.strokeStyle='#5a7a3a';g.lineWidth=1.4;for(const [dx,h] of [[0,26],[-5,18],[5,21]]){g.beginPath();g.moveTo(ax,ay);g.quadraticCurveTo(ax+dx*.5,ay-h*.5,ax+dx,ay-h);g.stroke();
    mdE(g,ax+dx,ay-h+1.5,2.6,3,'#4e6a34');g.fillStyle='#b05ac0';g.beginPath();g.moveTo(ax+dx-3,ay-h);g.lineTo(ax+dx,ay-h-6);g.lineTo(ax+dx+3,ay-h);g.fill();}
  for(let i=0;i<4;i++){g.fillStyle='#5a7a3a';g.beginPath();const y=ay-4-i*4,s=i%2?1:-1;g.moveTo(ax,y);g.lineTo(ax+s*8,y-3);g.lineTo(ax+s*5,y);g.lineTo(ax+s*9,y+1);g.closePath();g.fill();}}];
MD_LOOK.heights={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/30;i++){const x=R()*W*T,y=R()*H*T,r=60+R()*100,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);
      gr.addColorStop(0,k<.4?'rgba(220,214,150,.15)':k<.75?'rgba(40,50,24,.14)':'rgba(110,70,110,.12)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // flat slabs of granite showing through the thin soil
    for(let i=0;i<W*H/22;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x=(cx+R())*T,y=(cy+R())*T,rx=6+R()*12,ry=4+R()*8,n=7;
      g.fillStyle='rgba(120,116,104,.55)';g.beginPath();for(let k=0;k<n;k++){const a=k/n*6.283,rr=.75+R()*.35;g.lineTo(x+Math.cos(a)*rx*rr,y+Math.sin(a)*ry*rr);}g.closePath();g.fill();
      g.strokeStyle='rgba(60,56,48,.35)';g.lineWidth=.8;g.stroke();g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.ellipse(x-rx*.25,y-ry*.3,rx*.4,ry*.25,0,0,7);g.fill();
      for(let k=0;k<3;k++){g.fillStyle=R()<.5?'rgba(206,198,120,.6)':'rgba(214,146,70,.55)';g.beginPath();g.arc(x+(R()-.5)*rx,y+(R()-.5)*ry,1+R()*1.5,0,7);g.fill();}}
    // heather drifts: a mat of dark stems with purple flowers
    for(let i=0;i<W*H/26;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const n=30+Math.floor(R()*40),rad=T*(.8+R()*1.4);
      for(let k=0;k<n;k++){const a=R()*6.283,d=Math.sqrt(R())*rad,x=(cx+.5)*T+Math.cos(a)*d,y=(cy+.5)*T+Math.sin(a)*d;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;
        g.fillStyle=k%3?'rgba(70,60,40,.4)':'rgba(60,80,40,.4)';g.beginPath();g.arc(x,y,2.4,0,7);g.fill();g.fillStyle=R()<.5?'#9a5aac':'#b878c0';g.beginPath();g.arc(x+(R()-.5)*2,y-1,1.2,0,7);g.fill();}}
    // wind-combed grass
    for(let i=0;i<W*H*.8;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const l=5+R()*9;
      g.strokeStyle=R()<.5?'rgba(210,214,150,.25)':'rgba(40,56,24,.2)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.5,y-1.2,x+l,y-.3);g.stroke();}
    // tormentil: tiny yellow flowers, and pebbles
    for(let i=0;i<W*H/3;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;
      if(R()<.5){g.fillStyle='#f0d040';g.beginPath();g.arc(x,y,1.2,0,7);g.fill();}else{g.fillStyle='rgba(130,124,112,.7)';g.beginPath();g.ellipse(x,y,1.8+R(),1.2+R()*.6,R()*3,0,7);g.fill();}}},
  props:[['heather',6],['cairn',1],['fern',3],['thistle',2]],density:.026,
  swap(o,r){if(o.kind==='rock')return 'hboulder';if(o.kind==='crag')return 'hcrag';if(o.kind==='tree')return r<.6?'windpine':'rowan';}};

/* ---- Bramblewind Hills: windy hills overgrown with bramble, dog-rose and bracken ---- */
// a tangle of thorny bramble canes with leaves and berries
function mdBramble(g,ax,ay,w,h,R,n){for(let i=0;i<n;i++){const x0=ax+(R()-.5)*w,dir=R()<.5?-1:1,hh=h*(.5+R()*.5);g.strokeStyle=i%2?'#6a2a3a':'#5a3a2a';g.lineWidth=1.4;
    g.beginPath();g.moveTo(x0,ay);g.bezierCurveTo(x0+dir*w*.1,ay-hh,x0+dir*w*.35,ay-hh*1.1,x0+dir*w*.45,ay-hh*.4);g.stroke();
    g.fillStyle='#7a3a3a';for(let k=1;k<5;k++){const u=k/5,x=x0+dir*w*.45*u,y=ay-hh*Math.sin(u*2.6)*.95;g.fillRect(x,y-1,1,1);}}
  for(let i=0;i<n*5;i++){const x=ax+(R()-.5)*w*1.1,y=ay-R()*h,a=R()*6.28;mdE(g,x,y,3,1.8,['#2e4a22','#3e5e2a','#557a34'][i%3],a);}}
MD_PIC.ivyoak=[100,132,50,120,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,26);mdTrunk(g,ax,ay,44,12,'#6a5040','#40301e');
  g.strokeStyle='#4a3424';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(ax-2,ay-32);g.quadraticCurveTo(ax-14,ay-42,ax-22,ay-58);g.moveTo(ax+3,ay-36);g.quadraticCurveTo(ax+16,ay-44,ax+20,ay-62);g.stroke();
  // ivy climbing the trunk
  for(let i=0;i<16;i++){const y=ay-2-R()*40,x=ax-5+Math.sin(y*.3)*4+R()*3;mdE(g,x,y,2.2,1.6,i%2?'#2a4a1e':'#3e6a2a',R()*3);}
  mdCanopy(g,ax,ay-76,36,30,[['#2a4a1e','#3e6a2a','#5a8a38','#b4d878'],['#30481e','#46682a','#64883a','#c0d880'],['#2e4620','#44642c','#5e8040','#a8c878']][v%3],R,30);
  mdBramble(g,ax,ay,40,12,R,5);},.018];
MD_PIC.holly=[72,104,36,96,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,18);mdTrunk(g,ax,ay,14,6,'#6a6050','#40382c');
  for(let i=0;i<40;i++){const u=R(),y=ay-12-u*66,w=(1-u)*22+4,x=ax+(R()-.5)*w*1.6;mdC(g,x,y,5+(1-u)*3,i<16?'#14281a':'#1e3a24');}
  for(let row=0;row<5;row++){const y=ay-14-row*13,w=24-row*3.6;for(let i=0;i<14-row;i++){const x=ax+(R()-.5)*w*1.7,yy=y+(R()-.5)*8;
    g.fillStyle=R()<.5?'#1e3a24':'#2a4e2e';g.beginPath();g.moveTo(x-5,yy);for(let k=0;k<4;k++){g.lineTo(x-3.5+k*2.5,yy-2.6+(k%2)*1.6);}g.lineTo(x+5,yy);for(let k=0;k<4;k++)g.lineTo(x+3.5-k*2.5,yy+2.6-(k%2)*1.6);g.fill();
    if(R()<.25)mdE(g,x-1,yy-1,2,.8,'rgba(220,240,220,.45)');}}
  for(let i=0;i<14;i++){const x=ax+(R()-.5)*34,y=ay-20-R()*52;if(Math.abs(x-ax)>24-(ay-20-y)*.3)continue;mdC(g,x,y,1.8,'#d02020');mdC(g,x-.5,y-.5,.6,'#ff9090');}},.012];
MD_PIC.crabapple=[84,108,42,98,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,20);mdTrunk(g,ax,ay,26,7,'#6a4a34','#40301e');
  g.strokeStyle='#4a3424';g.lineWidth=2.4;for(const [dx,dy] of [[-16,-40],[14,-42],[0,-48]]){g.beginPath();g.moveTo(ax,ay-22);g.quadraticCurveTo(ax+dx*.3,ay-30,ax+dx,ay+dy);g.stroke();}
  mdCanopy(g,ax,ay-52,28,22,['#2e5022','#46702e','#62903c','#aed070'],R,22);
  for(let i=0;i<18;i++){const a=R()*6.28,d=Math.sqrt(R());mdC(g,ax+Math.cos(a)*24*d,ay-50+Math.sin(a)*18*d,1.9,v===1?'#e8c030':'#d0402a');}},.022];
MD_PIC.bramblepatch=[64,40,32,34,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,22);mdBramble(g,ax,ay,46,22,R,9);
  for(let i=0;i<16;i++){const x=ax+(R()-.5)*44,y=ay-4-R()*18;const ripe=R();mdC(g,x,y,1.8,ripe<.5?'#2a1830':ripe<.8?'#8a1a2a':'#c84030');mdC(g,x-.6,y-.6,.5,'rgba(255,255,255,.5)');}
  for(let i=0;i<4;i++){const x=ax+(R()-.5)*40,y=ay-6-R()*14;for(let p=0;p<5;p++){const a=p*1.257;mdC(g,x+Math.cos(a)*1.6,y+Math.sin(a)*1.6,1.2,'#fbf0f4');}mdC(g,x,y,.8,'#e8c040');}}];
MD_PIC.dogrose=[56,48,28,42,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,18);mdBramble(g,ax,ay,34,30,R,7);
  for(let i=0;i<9;i++){const x=ax+(R()-.5)*34,y=ay-8-R()*24,c=v===2?'#fbf4f6':'#f2a0b8';for(let p=0;p<5;p++){const a=p*1.257;mdC(g,x+Math.cos(a)*2.2,y+Math.sin(a)*2.2,1.8,c);}mdC(g,x,y,1.1,'#f0c830');}}];
MD_PIC.foxglove=[30,52,15,48,(g,ax,ay,R,v)=>{for(let i=0;i<6;i++)mdE(g,ax+(i-2.5)*3,ay-2,4.5,2,i%2?'#3e6a2a':'#4e7a34',(i-2.5)*.3);
  for(const [dx,h] of [[0,40],[-6,30],[6,34]]){g.strokeStyle='#4e6a2a';g.lineWidth=1.3;g.beginPath();g.moveTo(ax+dx*.3,ay-2);g.lineTo(ax+dx,ay-h);g.stroke();
    for(let k=0;k<7;k++){const y=ay-h+4+k*3.6,x=ax+dx*(1-(k+1)/(h/3.6))+(k%2?1.8:-1.8);if(y>ay-8)break;g.fillStyle=['#b04ab0','#c86ac0','#e0a0e0'][v%3];g.beginPath();g.ellipse(x,y,2,2.8-k*.1,k%2?.4:-.4,0,7);g.fill();mdC(g,x+(k%2?.6:-.6),y+1,.6,'#ffffff');}}}];
MD_PIC.brackenclump=[50,34,25,30,(g,ax,ay,R,v)=>{const col=v===2?['#a8702e','#c08a3a']:['#4a7a2a','#6a9a3a'];for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.38,l=16+R()*8;
    g.strokeStyle=col[0];g.lineWidth=1.2;const ex=ax+Math.cos(a)*l,ey=ay+Math.sin(a)*l*.8;g.beginPath();g.moveTo(ax,ay);g.quadraticCurveTo(ax+Math.cos(a)*l*.4,ay-l*.9,ex,ey);g.stroke();
    for(let k=2;k<8;k++){const u=k/8,x=ax+(ex-ax)*u,y=ay+(ey-ay)*u-Math.sin(u*Math.PI)*l*.3;mdE(g,x,y,3-u*1.5,1,col[k%2],a+1.2);mdE(g,x,y,3-u*1.5,1,col[(k+1)%2],a-1.2);}}}];
MD_PIC.oldlog=[76,34,38,28,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,30);g.fillStyle='#4a3424';g.beginPath();g.ellipse(ax,ay-7,28,7,-.12,0,7);g.fill();g.fillStyle='#6a4c34';g.beginPath();g.ellipse(ax-1,ay-9,27,5,-.12,0,7);g.fill();
  g.strokeStyle='rgba(30,20,10,.5)';g.lineWidth=.8;for(let i=0;i<5;i++){g.beginPath();g.moveTo(ax-24+i*10,ay-11+i*-.6);g.lineTo(ax-16+i*10,ay-10.5+i*-.6);g.stroke();}
  mdE(g,ax+26,ay-10,5,6.5,'#8a6a48',-.12);g.strokeStyle='#6a4c30';for(const r of [2,4]){g.beginPath();g.ellipse(ax+26,ay-10,r*.8,r,0,0,7);g.stroke();}
  for(let i=0;i<10;i++)mdE(g,ax-22+R()*40,ay-12+R()*3,2.5,1.4,'#5e8a34');mdBramble(g,ax-6,ay,50,14,R,4);
  for(let i=0;i<3;i++){const x=ax-14+i*7;mdE(g,x,ay-14,3.2,1.6,'#c0602a');g.fillStyle='#e8d8b0';g.fillRect(x-.6,ay-13,1.2,2.4);}}];
MD_LOOK.bramble={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/30;i++){const x=R()*W*T,y=R()*H*T,r=50+R()*110,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);
      gr.addColorStop(0,k<.45?'rgba(220,220,120,.14)':k<.8?'rgba(20,50,16,.16)':'rgba(150,100,40,.12)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // bracken drifts: brown and green fronds lying flat
    for(let i=0;i<W*H/28;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const n=14+Math.floor(R()*16),rad=T*(.8+R()*1.2),brown=R()<.45;
      for(let k=0;k<n;k++){const a=R()*6.283,d=Math.sqrt(R())*rad,x=(cx+.5)*T+Math.cos(a)*d,y=(cy+.5)*T+Math.sin(a)*d;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;
        const ang=R()*6.28,l=6+R()*5;g.strokeStyle=brown?'rgba(150,100,40,.55)':'rgba(60,100,30,.5)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(ang)*l,y+Math.sin(ang)*l*.6);g.stroke();
        for(let j=1;j<5;j++){const u=j/5,px=x+Math.cos(ang)*l*u,py=y+Math.sin(ang)*l*.6*u;g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(ang+1.3)*2.5,py+Math.sin(ang+1.3)*1.6);g.moveTo(px,py);g.lineTo(px+Math.cos(ang-1.3)*2.5,py+Math.sin(ang-1.3)*1.6);g.stroke();}}}
    // runners of bramble creeping over the grass, with berries
    for(let i=0;i<W*H/9;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const l=10+R()*14,dir=R()<.5?-1:1;
      g.strokeStyle='rgba(100,40,50,.55)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.5*dir,y-5,x+l*dir,y+1);g.stroke();
      for(let k=0;k<3;k++){g.fillStyle=k%2?'rgba(50,90,30,.7)':'rgba(70,110,40,.7)';g.beginPath();g.ellipse(x+l*dir*(k+1)/4,y-3+k,2.4,1.4,R()*3,0,7);g.fill();}
      if(R()<.5){g.fillStyle=R()<.5?'#2a1830':'#9a2030';g.beginPath();g.arc(x+l*dir*.6,y-2,1.4,0,7);g.fill();}}
    // wild strawberries, dog-rose petals and windblown grass
    for(let i=0;i<W*H/3;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.3){g.fillStyle='#d83030';g.beginPath();g.arc(x,y,1.3,0,7);g.fill();}else if(k<.55){g.fillStyle='rgba(248,190,210,.8)';g.beginPath();g.ellipse(x,y,1.6,1,R()*3,0,7);g.fill();}
      else{const l=5+R()*8;g.strokeStyle=R()<.5?'rgba(220,226,150,.28)':'rgba(30,60,20,.2)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.5,y-1.2,x+l,y-.3);g.stroke();}}},
  props:[['bramblepatch',5],['dogrose',3],['foxglove',3],['brackenclump',4],['oldlog',1]],density:.026,
  swap(o,r){if(o.kind==='tree')return r<.5?'ivyoak':r<.72?'holly':'crabapple';}};

/* ---- Mistfall Vale: a damp, misty valley of birch, willow and moss ---- */
MD_PIC.birch=[72,128,36,118,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,16);
  for(const [dx,h,w] of v===1?[[-6,70,5],[6,62,4.5]]:[[0,76,6]]){const x=ax+dx;g.fillStyle='#e8e6de';g.beginPath();g.moveTo(x-w*.6,ay);g.lineTo(x-w*.4,ay-h);g.lineTo(x+w*.4,ay-h);g.lineTo(x+w*.6,ay);g.fill();
    g.fillStyle='rgba(140,140,130,.6)';g.fillRect(x+w*.1,ay-h,w*.3,h);g.fillStyle='#2a2a28';for(let k=0;k<12;k++){const y=ay-4-R()*h;g.fillRect(x-w*.5+R()*w*.3,y,w*(.4+R()*.5),1.2);}
    g.fillStyle='#3a3a34';g.fillRect(x-w*.6,ay-6,w*1.2,6);}
  mdCanopy(g,ax,ay-80,24,30,['#4a6a3a','#6a8e4a','#8aae5a','#d0e8a0'],R,26);
  for(let i=0;i<18;i++){const x=ax-22+R()*44,y=ay-60+R()*34;g.strokeStyle='rgba(90,120,60,.7)';g.lineWidth=.8;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*2,y+6+R()*6);g.stroke();}},.025];
MD_PIC.willow=[110,120,55,108,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,30);mdTrunk(g,ax,ay,36,13,'#5a5040','#383024');
  mdCanopy(g,ax,ay-64,38,22,['#3a5a3a','#4e7448','#6a9058','#b8d8a0'],R,24);
  // the long hanging fronds
  for(let i=0;i<70;i++){const x=ax-40+R()*80,top=ay-80+Math.abs(x-ax)*.5+R()*8,len=30+R()*36-Math.abs(x-ax)*.2;
    g.strokeStyle=['#3e6040','#557a50','#6e9460','#88aa70'][i%4];g.lineWidth=1.2;g.beginPath();g.moveTo(x,top);g.quadraticCurveTo(x+(x-ax)*.08,top+len*.5,x+(x-ax)*.06+(R()-.5)*3,top+len);g.stroke();}},.015];
MD_PIC.snag=[70,110,35,100,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,16);g.lineCap='round';
  const br=(x,y,a,l,w,d)=>{if(d>3||l<5)return;const ex=x+Math.cos(a)*l,ey=y+Math.sin(a)*l;g.strokeStyle='#5a5852';g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(ex,ey);g.stroke();
    g.strokeStyle='#7a786e';g.lineWidth=w*.4;g.beginPath();g.moveTo(x-w*.2,y);g.lineTo(ex-w*.2,ey);g.stroke();br(ex,ey,a-.5-R()*.3,l*.66,w*.62,d+1);if(R()<.7)br(ex,ey,a+.45+R()*.3,l*.6,w*.58,d+1);};
  br(ax,ay,-Math.PI/2+(R()-.5)*.2,40,8,0);
  for(let i=0;i<10;i++)mdE(g,ax+(R()-.5)*8,ay-4-R()*36,2.2,1.4,R()<.5?'rgba(170,190,150,.8)':'rgba(210,200,130,.75)');
  for(let i=0;i<6;i++){const y=ay-30-R()*30;g.strokeStyle='rgba(180,200,170,.65)';g.lineWidth=1;g.beginPath();g.moveTo(ax+(R()-.5)*30,y);g.lineTo(ax+(R()-.5)*30,y+8+R()*8);g.stroke();}
  mdE(g,ax+2,ay-14,4,2.5,'#c8a868');mdE(g,ax+2,ay-15,3.2,1.3,'#e8d0a0');},.006];
MD_PIC.mossstone=[60,40,30,34,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,20);mdBoulder(g,ax,ay,18+v*2,16-v,'#7a827a',R,{lichen:2,cracks:1});
  for(let i=0;i<22;i++){const a=Math.PI+R()*Math.PI,d=R();mdC(g,ax+Math.cos(a)*16*d,ay-3+Math.sin(a)*13*d*.9-4,2+R()*1.6,i%3?'#4e7a34':'#6e9a44');}
  mdTufts(g,ax,ay,40,10,['#4e6e44','#6a8a58'],R);}];
MD_PIC.toadring=[56,26,28,18,(g,ax,ay,R,v)=>{for(let i=0;i<9;i++){const a=i/9*6.28,x=ax+Math.cos(a)*20,y=ay-2+Math.sin(a)*7,s=.7+R()*.5;
    g.fillStyle='#ece4d0';g.fillRect(x-1*s,y-5*s,2*s,5*s);mdE(g,x,y-5*s,4*s,2.4*s,v===1?'#c03a2a':'#b8906a');if(v===1)for(let k=0;k<3;k++)mdC(g,x+(k-1)*1.8*s,y-5.8*s,.6,'#fff');}}];
MD_PIC.mistbank=[110,40,55,30,(g,ax,ay,R,v)=>{for(let i=0;i<10;i++){const x=ax+(R()-.5)*80,y=ay-6-R()*14,r=10+R()*12,gr=g.createRadialGradient(x,y,0,x,y,r);
    gr.addColorStop(0,'rgba(236,242,244,.28)');gr.addColorStop(1,'rgba(236,242,244,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}}];
MD_PIC.bluebells=[44,26,22,22,(g,ax,ay,R,v)=>{mdTufts(g,ax,ay,30,10,['#3e6a3a','#4e7a44'],R);for(let i=0;i<9;i++){const x=ax+(R()-.5)*30,h=8+R()*6;g.strokeStyle='#4a6a3a';g.lineWidth=.9;g.beginPath();g.moveTo(x,ay);g.quadraticCurveTo(x,ay-h,x+3,ay-h);g.stroke();
    for(let k=0;k<3;k++)mdE(g,x+3-k*.2,ay-h+2+k*2.6,1.4,1.8,k%2?'#6a70d0':'#8088e0');}}];
MD_LOOK.mist={
  ground(g,z,f){const {W,H,T,R,at}=f;
    // moss carpets and pale damp hollows
    for(let i=0;i<W*H/26;i++){const x=R()*W*T,y=R()*H*T,r=50+R()*100,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);
      gr.addColorStop(0,k<.4?'rgba(110,160,70,.16)':k<.75?'rgba(10,30,24,.18)':'rgba(210,226,230,.14)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    for(let i=0;i<W*H/16;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const n=20+Math.floor(R()*30),rad=T*(.6+R()*1.1);
      for(let k=0;k<n;k++){const a=R()*6.283,d=Math.sqrt(R())*rad,x=(cx+.5)*T+Math.cos(a)*d,y=(cy+.5)*T+Math.sin(a)*d;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;
        g.fillStyle=k%3?'rgba(90,140,60,.45)':'rgba(130,170,80,.45)';g.beginPath();g.arc(x,y,1.6+R()*1.6,0,7);g.fill();}}
    // little puddles that hold the pale sky
    for(let i=0;i<W*H/60;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x=(cx+R())*T,y=(cy+R())*T,rx=5+R()*9,ry=rx*.5;
      g.fillStyle='rgba(40,60,50,.4)';g.beginPath();g.ellipse(x,y+1,rx+1,ry+1,0,0,7);g.fill();g.fillStyle='rgba(150,180,190,.55)';g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();
      g.fillStyle='rgba(230,240,245,.45)';g.beginPath();g.ellipse(x-rx*.3,y-ry*.3,rx*.35,ry*.25,0,0,7);g.fill();}
    // dew drops, tiny white flowers, fallen birch leaves
    for(let i=0;i<W*H/2.5;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.35){g.fillStyle='rgba(230,245,250,.7)';g.beginPath();g.arc(x,y,.9,0,7);g.fill();}else if(k<.55){g.fillStyle='#f4f4ee';for(let p=0;p<4;p++){g.beginPath();g.arc(x+Math.cos(p*1.57)*1.2,y+Math.sin(p*1.57)*1.2,.8,0,7);g.fill();}}
      else if(k<.7){g.fillStyle=R()<.5?'rgba(210,180,70,.7)':'rgba(180,140,60,.7)';g.beginPath();g.ellipse(x,y,1.8,1,R()*3,0,7);g.fill();}
      else{const l=4+R()*6;g.strokeStyle='rgba(20,40,30,.22)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*3,y-l);g.stroke();}}},
  props:[['mossstone',3],['toadring',2],['fern',4],['mistbank',4],['bluebells',3]],density:.026,
  swap(o,r){if(o.kind==='tree')return r<.45?'birch':r<.8?'willow':'snag';}};

/* ---- Reedwater Marsh: wet ground, reed beds, alders and swamp cypress ---- */
function mdReeds(g,ax,ay,w,n,R,cols){for(let i=0;i<n;i++){const x=ax+(R()-.5)*w,h=14+R()*16,l=(R()-.5)*6;g.strokeStyle=cols[i%cols.length];g.lineWidth=1.3;g.beginPath();g.moveTo(x,ay);g.quadraticCurveTo(x+l*.3,ay-h*.6,x+l,ay-h);g.stroke();}}
MD_PIC.cattails=[50,52,25,46,(g,ax,ay,R,v)=>{mdE(g,ax,ay-1,18,5,'rgba(30,50,40,.35)');mdReeds(g,ax,ay,34,22,R,['#4a6a2a','#5e7e34','#7a8a3a','#8a9a4a']);
  for(let i=0;i<4+v;i++){const x=ax+(R()-.5)*26,h=24+R()*12;g.strokeStyle='#5a6a2a';g.lineWidth=1.2;g.beginPath();g.moveTo(x,ay);g.lineTo(x+1,ay-h);g.stroke();
    g.fillStyle='#5a3a22';g.beginPath();g.ellipse(x+1,ay-h+4,2.2,5,0,0,7);g.fill();g.fillStyle='#7a5434';g.fillRect(x,ay-h+1,1,6);g.strokeStyle='#5a6a2a';g.beginPath();g.moveTo(x+1,ay-h-1);g.lineTo(x+1,ay-h-5);g.stroke();}}];
MD_PIC.alder=[84,116,42,106,(g,ax,ay,R,v)=>{mdE(g,ax,ay,24,7,'rgba(20,40,30,.3)');
  // roots spreading into the wet ground
  g.strokeStyle='#3a3026';g.lineWidth=2.4;for(const d of [-14,-7,6,13]){g.beginPath();g.moveTo(ax+d*.3,ay-6);g.quadraticCurveTo(ax+d*.7,ay-3,ax+d,ay+1);g.stroke();}
  mdTrunk(g,ax,ay,40,8,'#5a5246','#3a342c');
  mdCanopy(g,ax,ay-68,24,32,['#24401e','#36582a','#4e7438','#9abc70'],R,26);
  for(let i=0;i<10;i++){const x=ax-16+R()*32,y=ay-80+R()*30;g.strokeStyle='#4a3a2a';g.lineWidth=.8;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+4);g.stroke();mdE(g,x,y+5,1.2,2.2,'#5a4632');}},.018];
MD_PIC.cypress=[96,124,48,112,(g,ax,ay,R,v)=>{mdE(g,ax,ay,28,8,'rgba(20,40,30,.3)');
  // the flared buttress trunk and knees poking up around it
  g.fillStyle='#4a3e32';g.beginPath();g.moveTo(ax-16,ay);g.quadraticCurveTo(ax-6,ay-10,ax-5,ay-50);g.lineTo(ax+5,ay-50);g.quadraticCurveTo(ax+6,ay-10,ax+16,ay);g.closePath();g.fill();
  g.fillStyle='#6a5a48';g.beginPath();g.moveTo(ax-14,ay);g.quadraticCurveTo(ax-5,ay-10,ax-4,ay-50);g.lineTo(ax,ay-50);g.quadraticCurveTo(ax-1,ay-10,ax-2,ay);g.closePath();g.fill();
  for(const [dx,h] of [[-22,7],[20,6],[-28,4],[26,5]]){mdE(g,ax+dx,ay-h*.5+1,2.6,h*.6,'#4a3e32');mdE(g,ax+dx-.6,ay-h*.6+1,1.4,h*.4,'#6a5a48');}
  for(const [x,y,rx,ry] of [[ax-14,ay-60,22,10],[ax+14,ay-68,22,10],[ax-4,ay-82,26,12],[ax+6,ay-96,18,9]]){mdE(g,x+1,y+2,rx,ry,'#2a3a26');mdE(g,x,y,rx,ry,'#46603a');mdE(g,x-rx*.25,y-ry*.3,rx*.5,ry*.45,'#64804c');}
  // spanish moss
  for(let i=0;i<16;i++){const x=ax-30+R()*60,y=ay-90+R()*34;g.strokeStyle='rgba(170,180,150,.75)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+1,y+6,x,y+10+R()*8);g.stroke();}},.01];
MD_PIC.marshsnag=MD_PIC.snag;
MD_PIC.boardwalk=[72,30,36,24,(g,ax,ay,R,v)=>{mdE(g,ax,ay-2,32,7,'rgba(30,50,40,.4)');for(let i=0;i<7;i++){const x=ax-27+i*9,c=mdShade('#8a6a48',.8+R()*.35);g.save();g.translate(x,ay-5+(R()-.5)*1.5);g.rotate((R()-.5)*.15);g.fillStyle='#3a2a1a';g.fillRect(-4,-5,8,11);g.fillStyle=c;g.fillRect(-4,-6,8,10);
    g.strokeStyle='rgba(40,26,14,.5)';g.lineWidth=.6;g.beginPath();g.moveTo(-3,-3);g.lineTo(3,-3);g.stroke();g.restore();}
  for(const x of [ax-30,ax+30]){g.fillStyle='#4a3a28';g.fillRect(x-1.5,ay-12,3,10);}mdReeds(g,ax,ay+2,70,8,R,['#4a6a2a','#6a8a3a']);}];
MD_PIC.cottongrass=[40,30,20,26,(g,ax,ay,R,v)=>{mdReeds(g,ax,ay,22,10,R,['#5a7a3a','#7a8a4a']);for(let i=0;i<8;i++){const x=ax+(R()-.5)*22,y=ay-14-R()*10;g.strokeStyle='#6a7a3a';g.lineWidth=.8;g.beginPath();g.moveTo(x,y+8);g.lineTo(x,y);g.stroke();mdC(g,x,y,2.6,'rgba(250,250,245,.95)');mdC(g,x-.7,y-.7,1.2,'#ffffff');}}];
MD_PIC.marigold=[38,22,19,18,(g,ax,ay,R,v)=>{for(let i=0;i<8;i++)mdE(g,ax+(R()-.5)*22,ay-3-R()*4,4,3,i%2?'#2e5a2a':'#3e6e34');for(let i=0;i<7;i++){const x=ax+(R()-.5)*24,y=ay-5-R()*6;for(let p=0;p<5;p++){const a=p*1.257;mdC(g,x+Math.cos(a)*1.8,y+Math.sin(a)*1.8,1.5,'#f8c818');}mdC(g,x,y,1,'#e09010');}}];
MD_LOOK.marsh={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/26;i++){const x=R()*W*T,y=R()*H*T,r=50+R()*100,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);
      gr.addColorStop(0,k<.35?'rgba(170,180,90,.14)':k<.75?'rgba(30,40,24,.2)':'rgba(70,90,80,.18)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // soggy mud and shallow pools with a sheen
    for(let i=0;i<W*H/24;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x=(cx+R())*T,y=(cy+R())*T,rx=8+R()*14,ry=rx*.5,pool=R()<.55;
      g.fillStyle='rgba(70,56,36,.45)';g.beginPath();for(let k=0;k<8;k++){const a=k/8*6.283,rr=.8+R()*.3;g.lineTo(x+Math.cos(a)*rx*rr*1.2,y+Math.sin(a)*ry*rr*1.2);}g.closePath();g.fill();
      if(pool){g.fillStyle='rgba(60,96,90,.75)';g.beginPath();g.ellipse(x,y,rx*.8,ry*.8,0,0,7);g.fill();g.fillStyle='rgba(180,210,200,.35)';g.beginPath();g.ellipse(x-rx*.25,y-ry*.3,rx*.35,ry*.2,0,0,7);g.fill();
        for(let k=0;k<2;k++){g.fillStyle='#4e7a3a';g.beginPath();g.arc(x+(R()-.5)*rx,y+(R()-.5)*ry*.6,2.2,.4,6);g.lineTo(x,y);g.fill();}}
      for(let k=0;k<10;k++){const a=R()*6.28,px=x+Math.cos(a)*rx*1.1,py=y+Math.sin(a)*ry*1.1,h=4+R()*6;g.strokeStyle=R()<.5?'rgba(80,110,40,.8)':'rgba(130,140,60,.8)';g.lineWidth=1;g.beginPath();g.moveTo(px,py);g.lineTo(px+(R()-.5)*3,py-h);g.stroke();}}
    // reed stubble, sedge and bubbles
    for(let i=0;i<W*H*.8;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.75){const h=3+R()*6;g.strokeStyle=R()<.5?'rgba(40,56,24,.3)':'rgba(170,170,100,.25)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*3,y-h);g.stroke();}
      else if(k<.9){g.fillStyle='rgba(90,70,40,.4)';g.beginPath();g.ellipse(x,y,2.4,1.2,0,0,7);g.fill();}else{g.fillStyle='#f0c820';g.beginPath();g.arc(x,y,1.3,0,7);g.fill();}}},
  props:[['cottongrass',4],['marigold',3],['cattails',3],['boardwalk',1]],density:.022,wet:['cattails','cattails','cottongrass'],
  swap(o,r){if(o.kind==='tree')return r<.5?'alder':r<.82?'cypress':'marshsnag';}};

/* ---- Amberfield Hollow: harvest fields of ripe gold, sheaves, poppies and autumn trees ---- */
MD_PIC.maple=[96,124,48,112,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,24);mdTrunk(g,ax,ay,40,10,'#6a4a32','#42301e');
  g.strokeStyle='#4a3424';g.lineWidth=3;g.beginPath();g.moveTo(ax,ay-30);g.lineTo(ax-14,ay-48);g.moveTo(ax+1,ay-34);g.lineTo(ax+14,ay-52);g.stroke();
  mdCanopy(g,ax,ay-72,32,28,[['#9a2a14','#c8401e','#e8682a','#ffc070'],['#a8501a','#d87a24','#f0a040','#ffe090'],['#8a6a1a','#b89a2a','#d8c040','#fff4a0']][v%3],R,28);
  for(let i=0;i<12;i++)mdE(g,ax-30+R()*60,ay-1+R()*5,2,1.2,['#c8401e','#d87a24','#e8b030'][i%3],R()*3);},.02];
MD_PIC.beech=[90,124,45,112,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,22);mdTrunk(g,ax,ay,44,9,'#9a968a','#6a665c');
  mdCanopy(g,ax,ay-74,30,30,['#7a6a2a','#a8902e','#c8b040','#fff0a0'],R,26);},.02];
MD_PIC.stook=[44,46,22,40,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,15);
  for(let i=0;i<7;i++){const dx=(i-3)*3.4,lean=(i-3)*.12;g.save();g.translate(ax+dx,ay);g.rotate(lean);g.fillStyle=i%2?'#c8a040':'#d8b450';g.fillRect(-2.6,-26,5.2,26);
    g.strokeStyle='rgba(120,80,20,.5)';g.lineWidth=.6;for(let k=0;k<3;k++){g.beginPath();g.moveTo(-2+k*2,-24);g.lineTo(-2+k*2,-2);g.stroke();}
    for(let k=0;k<4;k++)mdE(g,(R()-.5)*4,-28-k*1.6,1.6,2.6,'#e0bc58',(R()-.5)*.8);g.restore();}
  g.fillStyle='#9a7428';g.fillRect(ax-12,ay-15,24,3);}];
MD_PIC.scarecrow=[46,74,23,68,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,12);g.fillStyle='#5a4028';g.fillRect(ax-1.5,ay-56,3,56);g.fillRect(ax-18,ay-44,36,3);
  g.fillStyle=['#6a4a8a','#3a6a8a','#8a3a2a'][v%3];g.beginPath();g.moveTo(ax-10,ay-46);g.lineTo(ax+10,ay-46);g.lineTo(ax+12,ay-24);g.lineTo(ax-12,ay-24);g.closePath();g.fill();
  g.fillStyle='rgba(0,0,0,.2)';g.fillRect(ax+2,ay-46,10,22);g.fillStyle='#c8a848';for(const s of [-1,1]){g.fillRect(ax+s*16-2,ay-46,4,6);for(let k=0;k<3;k++){g.fillRect(ax+s*18+(k-1)*1.5,ay-41,1,4);}}
  for(let k=0;k<5;k++)g.fillRect(ax-8+k*4,ay-24,1.2,5);
  mdC(g,ax,ay-52,6.5,'#e8d098');g.fillStyle='#2a2018';g.fillRect(ax-3,ay-54,1.6,1.6);g.fillRect(ax+1.5,ay-54,1.6,1.6);g.strokeStyle='#2a2018';g.lineWidth=.8;g.beginPath();g.moveTo(ax-2.5,ay-49.5);g.lineTo(ax+2.5,ay-49.5);g.stroke();
  mdE(g,ax,ay-57,11,2.4,'#7a5a2a');g.fillStyle='#8a6a32';g.beginPath();g.moveTo(ax-6,ay-57);g.lineTo(ax-4,ay-65);g.lineTo(ax+4,ay-65);g.lineTo(ax+6,ay-57);g.fill();g.fillStyle='#b8402a';g.fillRect(ax-5.5,ay-60,11,2);
  mdTufts(g,ax,ay,20,6,['#b8a050','#d0b860'],R);}];
MD_PIC.wheat=[54,40,27,34,(g,ax,ay,R,v)=>{for(let i=0;i<26;i++){const x=ax+(R()-.5)*44,h=16+R()*14,l=(R()-.2)*5;g.strokeStyle=i%2?'#c0a040':'#a88a30';g.lineWidth=1;g.beginPath();g.moveTo(x,ay);g.quadraticCurveTo(x+l*.3,ay-h*.6,x+l,ay-h);g.stroke();
    for(let k=0;k<4;k++)mdE(g,x+l+(k%2?1:-1)*.8,ay-h-1+k*2,1,1.8,'#e8c458',k%2?.5:-.5);}
  for(let i=0;i<3;i++){const x=ax+(R()-.5)*40,y=ay-8-R()*14;for(let p=0;p<4;p++){const a=p*1.57+.3;mdC(g,x+Math.cos(a)*1.8,y+Math.sin(a)*1.6,1.7,i===2?'#4a6ad0':'#d82a1e');}mdC(g,x,y,.8,'#1a1a1a');}}];
MD_PIC.sheafcart=[76,52,38,44,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,30);g.fillStyle='#6a4a2a';g.fillRect(ax-26,ay-20,48,8);g.fillStyle='#8a6438';g.fillRect(ax-26,ay-22,48,4);
  for(let i=0;i<9;i++)mdE(g,ax-22+i*5.5,ay-28-R()*4,5,7,i%2?'#d8b450':'#c8a040',(R()-.5)*.6);
  g.strokeStyle='#4a3420';g.lineWidth=2;g.beginPath();g.moveTo(ax+22,ay-17);g.lineTo(ax+36,ay-10);g.stroke();
  for(const x of [ax-16,ax+12]){g.strokeStyle='#3a2a1a';g.lineWidth=2.2;g.beginPath();g.arc(x,ay-8,7,0,7);g.stroke();g.lineWidth=1;for(let k=0;k<4;k++){const a=k*.785;g.beginPath();g.moveTo(x+Math.cos(a)*7,ay-8+Math.sin(a)*7);g.lineTo(x-Math.cos(a)*7,ay-8-Math.sin(a)*7);g.stroke();}}}];
MD_LOOK.amber={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/28;i++){const x=R()*W*T,y=R()*H*T,r=60+R()*110,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);
      gr.addColorStop(0,k<.5?'rgba(255,220,120,.16)':k<.8?'rgba(120,80,20,.14)':'rgba(110,130,40,.13)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // reaped stubble in rows (strips that follow the slope)
    for(let i=0;i<W*H/40;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x0=(cx+.5)*T,y0=(cy+.5)*T,len=T*(1.5+R()*2),rows=4+Math.floor(R()*4);
      for(let r=0;r<rows;r++){const oy=(r-rows/2)*5;for(let s=0;s<len;s+=2.4){const x=x0-len/2+s,y=y0+oy+s*.25;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;g.strokeStyle=r%2?'rgba(150,110,40,.45)':'rgba(230,200,120,.45)';g.lineWidth=.9;g.beginPath();g.moveTo(x,y);g.lineTo(x+.4,y-2.6);g.stroke();}}}
    // fallen leaves, poppies, cornflowers and loose straw
    for(let i=0;i<W*H/2.4;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.18){g.fillStyle=['#c8401e','#d87a24','#a85a1a'][Math.floor(R()*3)];g.beginPath();g.ellipse(x,y,2,1.2,R()*3,0,7);g.fill();}
      else if(k<.28){g.fillStyle='#d8261a';for(let p=0;p<4;p++){g.beginPath();g.arc(x+Math.cos(p*1.57)*1.3,y+Math.sin(p*1.57)*1.1,1.2,0,7);g.fill();}g.fillStyle='#1a1a1a';g.beginPath();g.arc(x,y,.6,0,7);g.fill();}
      else if(k<.34){g.fillStyle='#4a70d8';for(let p=0;p<5;p++){g.beginPath();g.arc(x+Math.cos(p*1.26)*1.2,y+Math.sin(p*1.26)*1.2,.9,0,7);g.fill();}}
      else{const a=R()*3.14,l=3+R()*5;g.strokeStyle=R()<.5?'rgba(240,210,120,.5)':'rgba(120,90,30,.3)';g.lineWidth=.9;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l*.5);g.stroke();}}},
  props:[['wheat',6],['stook',4],['scarecrow',1],['sheafcart',1]],density:.026,
  swap(o,r){if(o.kind==='tree')return r<.55?'maple':'beech';if(o.kind==='hay')return 'stook';}};

/* ---- Hollowbrook Glen: a deep green wooded glen with a brook, mossy old trees and ferns ---- */
MD_PIC.mossyash=[100,136,50,124,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,26);
  // big roots gripping the ground, moss up the trunk
  g.strokeStyle='#4a4232';g.lineWidth=4;g.lineCap='round';for(const d of [-18,-9,10,19]){g.beginPath();g.moveTo(ax+d*.25,ay-8);g.quadraticCurveTo(ax+d*.7,ay-4,ax+d,ay+1);g.stroke();}
  mdTrunk(g,ax,ay,48,12,'#6a665a','#42403a');
  for(let i=0;i<24;i++){const y=ay-2-R()*30*R(),x=ax-6+R()*6;mdE(g,x,y,2.4,1.6,i%2?'#4e7a2e':'#6a9a3a');}
  g.strokeStyle='#4a463c';g.lineWidth=3.5;g.beginPath();g.moveTo(ax-2,ay-38);g.quadraticCurveTo(ax-16,ay-48,ax-24,ay-64);g.moveTo(ax+2,ay-40);g.quadraticCurveTo(ax+14,ay-50,ax+22,ay-66);g.stroke();
  mdCanopy(g,ax,ay-82,38,32,[['#1e3e1e','#2e5a2a','#467a38','#a8d070'],['#22401c','#34602a','#4e823a','#b0d878'],['#1e3a22','#2e5430','#46743e','#9cc878']][v%3],R,32);},.016];
MD_PIC.yew=[84,112,42,102,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,22);
  g.fillStyle='#5a2e22';g.beginPath();g.moveTo(ax-12,ay);g.quadraticCurveTo(ax-4,ay-14,ax-8,ay-30);g.lineTo(ax+8,ay-30);g.quadraticCurveTo(ax+4,ay-14,ax+12,ay);g.fill();
  g.strokeStyle='#7a4632';g.lineWidth=1.2;for(let i=0;i<4;i++){g.beginPath();g.moveTo(ax-8+i*5,ay);g.quadraticCurveTo(ax-6+i*4,ay-15,ax-6+i*4,ay-28);g.stroke();}
  for(const [y,rx,ry] of [[ay-36,30,14],[ay-54,26,13],[ay-70,20,12],[ay-82,12,8]]){mdE(g,ax+1,y+2,rx,ry,'#0e2216');mdE(g,ax,y,rx,ry,'#1a3a24');
    for(let k=0;k<18;k++){const a=R()*6.28,d=Math.sqrt(R());mdE(g,ax+Math.cos(a)*rx*d,y+Math.sin(a)*ry*d-2,3,1.4,R()<.5?'#26502e':'#346238',R()*3);}}
  for(let i=0;i<8;i++)mdC(g,ax+(R()-.5)*44,ay-30-R()*50,1.5,'#d8302a');},.008];
MD_PIC.stump=[52,40,26,34,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,18);g.fillStyle='#4a3626';g.fillRect(ax-12,ay-16,24,16);mdE(g,ax,ay,12,4,'#4a3626');
  g.fillStyle='#6a4e36';g.fillRect(ax-12,ay-16,10,16);mdE(g,ax,ay-16,12,4.5,'#b08a60');g.strokeStyle='#8a6a44';g.lineWidth=.7;for(const r of [3,6,9]){g.beginPath();g.ellipse(ax,ay-16,r,r*.38,0,0,7);g.stroke();}
  for(let i=0;i<8;i++)mdE(g,ax-11+R()*6,ay-14+R()*12,2.4,1.6,'#5e8a34');
  for(let i=0;i<3;i++){const y=ay-6-i*4;mdE(g,ax+10,y,5-i,2,'#e0c890');mdE(g,ax+10,y-.6,4-i,1.1,'#f0e0b0');}
  mdTufts(g,ax,ay,34,8,['#3e6a2e','#5a8a3a'],R);}];
MD_PIC.bigfern=[58,42,29,38,(g,ax,ay,R,v)=>{for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.36,l=20+R()*8;const ex=ax+Math.cos(a)*l,ey=ay+Math.sin(a)*l*.85;
    g.strokeStyle='#2e5a22';g.lineWidth=1.2;g.beginPath();g.moveTo(ax,ay);g.quadraticCurveTo(ax+Math.cos(a)*l*.4,ay-l*.9,ex,ey);g.stroke();
    for(let k=1;k<9;k++){const u=k/9,x=ax+(ex-ax)*u,y=ay+(ey-ay)*u-Math.sin(u*Math.PI)*l*.3,s=3.6*(1-u*.7);mdE(g,x,y,s,1.1,k%2?'#3e7a2e':'#5a9a3a',a+1.25);mdE(g,x,y,s,1.1,k%2?'#4e8a34':'#3e7a2e',a-1.25);}}}];
MD_PIC.wildgarlic=[46,24,23,20,(g,ax,ay,R,v)=>{for(let i=0;i<10;i++)mdE(g,ax+(R()-.5)*32,ay-3-R()*4,5,1.8,i%2?'#3e7a2e':'#4e8a38',(R()-.5)*1.4);
  for(let i=0;i<6;i++){const x=ax+(R()-.5)*30,y=ay-9-R()*5;g.strokeStyle='#5a8a3a';g.lineWidth=.8;g.beginPath();g.moveTo(x,ay-2);g.lineTo(x,y);g.stroke();for(let p=0;p<6;p++){const a=p*1.05;mdC(g,x+Math.cos(a)*2.2,y+Math.sin(a)*1.6,1,'#ffffff');}}}];
MD_PIC.glenlog=MD_PIC.oldlog;
MD_LOOK.glen={
  ground(g,z,f){const {W,H,T,R,at}=f;
    // deep shade with sun flecks coming through the canopy
    for(let i=0;i<W*H/22;i++){const x=R()*W*T,y=R()*H*T,r=50+R()*90,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(10,30,14,.2)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    for(let i=0;i<W*H/5;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const r=3+R()*7,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(240,240,150,.28)');gr.addColorStop(1,'rgba(240,240,150,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // moss cushions and leaf litter
    for(let i=0;i<W*H/14;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const n=16+Math.floor(R()*24),rad=T*(.6+R()*1.1),litter=R()<.45;
      for(let k=0;k<n;k++){const a=R()*6.283,d=Math.sqrt(R())*rad,x=(cx+.5)*T+Math.cos(a)*d,y=(cy+.5)*T+Math.sin(a)*d;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;
        if(litter){g.fillStyle=['rgba(140,100,50,.55)','rgba(110,80,40,.55)','rgba(160,130,60,.5)'][k%3];g.beginPath();g.ellipse(x,y,2.2,1.2,R()*3,0,7);g.fill();}
        else{g.fillStyle=k%3?'rgba(80,140,50,.5)':'rgba(120,170,60,.5)';g.beginPath();g.arc(x,y,1.6+R()*1.4,0,7);g.fill();}}}
    // wood sorrel, small white flowers, twigs
    for(let i=0;i<W*H/3;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.35){g.fillStyle='rgba(110,170,70,.7)';for(let p=0;p<3;p++){g.beginPath();g.arc(x+Math.cos(p*2.1)*1.3,y+Math.sin(p*2.1)*1.1,1.2,0,7);g.fill();}}
      else if(k<.55){g.fillStyle='#f4f4ec';g.beginPath();g.arc(x,y,1,0,7);g.fill();}
      else if(k<.7){g.strokeStyle='rgba(80,60,40,.6)';g.lineWidth=.8;g.beginPath();g.moveTo(x,y);g.lineTo(x+4+R()*4,y+(R()-.5)*3);g.stroke();}}},
  props:[['bigfern',6],['mossstone',3],['stump',2],['wildgarlic',3],['glenlog',1],['toadring',1]],density:.028,wet:['bigfern','mossstone','bigfern'],
  swap(o,r){if(o.kind==='tree')return r<.7?'mossyash':'yew';}};

/* ---- Old Orchard: rows of fruit trees, windfalls, beehives and crates ---- */
function mdFruitTree(g,ax,ay,R,leaf,fruit,n){mdShadow(g,ax,ay,22);mdTrunk(g,ax,ay,24,8,'#6a4c34','#40301e');
  g.strokeStyle='#4a3424';g.lineWidth=2.8;g.lineCap='round';for(const [dx,dy] of [[-20,-38],[18,-40],[-6,-48],[8,-46]]){g.beginPath();g.moveTo(ax,ay-20);g.quadraticCurveTo(ax+dx*.3,ay-26,ax+dx,ay+dy);g.stroke();}
  mdCanopy(g,ax,ay-52,32,24,leaf,R,26);
  for(let i=0;i<n;i++){const a=R()*6.28,d=Math.sqrt(R()),x=ax+Math.cos(a)*29*d,y=ay-50+Math.sin(a)*21*d;mdC(g,x,y+.6,2.5,'rgba(0,0,0,.25)');mdC(g,x,y,2.4,fruit[i%fruit.length]);mdC(g,x-.8,y-.8,.8,'rgba(255,255,255,.6)');}
  for(let i=0;i<5;i++){const x=ax-24+R()*48,y=ay-1+R()*5;mdC(g,x,y,2.2,fruit[0]);mdC(g,x-.6,y-.6,.7,'rgba(255,255,255,.5)');}}
const MD_LEAF=['#2a5420','#3e7a2c','#58983a','#b0d878'];
MD_PIC.appletree=[96,112,48,102,(g,ax,ay,R,v)=>mdFruitTree(g,ax,ay,R,MD_LEAF,[['#d8281e','#b81a14'],['#8ac83a','#a8d84a'],['#e8b830','#d8a020']][v%3],28),.016];
MD_PIC.peartree=[84,124,42,114,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,18);mdTrunk(g,ax,ay,34,8,'#5a4a3a','#3a3024');
  mdCanopy(g,ax,ay-70,22,36,['#2a5022','#3e7230','#5a8e3e','#b0d070'],R,28);
  for(let i=0;i<14;i++){const a=R()*6.28,d=Math.sqrt(R()),x=ax+Math.cos(a)*20*d,y=ay-68+Math.sin(a)*32*d;mdE(g,x,y+1.4,2,2.6,'#c8b830');mdC(g,x,y-1,1.5,'#d8c840');mdC(g,x-.6,y,.6,'rgba(255,255,255,.5)');}},.016];
MD_PIC.plumblossom=[90,110,45,100,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,22);mdTrunk(g,ax,ay,26,7,'#4a3230','#2e2020');
  g.strokeStyle='#3a2826';g.lineWidth=2.4;for(const [dx,dy] of [[-22,-40],[20,-42],[0,-50]]){g.beginPath();g.moveTo(ax,ay-22);g.quadraticCurveTo(ax+dx*.4,ay-28,ax+dx,ay+dy);g.stroke();}
  mdCanopy(g,ax,ay-52,32,24,v===1?['#d880a0','#f0a8c0','#ffd0e0','#ffffff']:['#e0a8b8','#f8d0dc','#fff0f4','#ffffff'],R,30);
  for(let i=0;i<16;i++)mdE(g,ax-30+R()*60,ay-1+R()*6,1.6,1,'#f8c8d8',R()*3);},.02];
MD_PIC.skeps=[52,40,26,34,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,20);g.fillStyle='#6a4a2a';g.fillRect(ax-22,ay-10,44,4);g.fillRect(ax-20,ay-6,3,6);g.fillRect(ax+17,ay-6,3,6);
  for(const dx of v===1?[-10,10]:[-12,0,12]){const x=ax+dx;for(let k=0;k<5;k++){const w=8-k*1.4;mdE(g,x,ay-12-k*3.6,w,2.6,k%2?'#c89a48':'#d8ac58');g.strokeStyle='rgba(120,80,30,.6)';g.lineWidth=.6;g.beginPath();g.ellipse(x,ay-12-k*3.6,w,2.6,0,0,3.14);g.stroke();}
    mdE(g,x,ay-12,2,1.4,'#2a1a0a');}
  for(let i=0;i<5;i++){const x=ax+(R()-.5)*40,y=ay-20-R()*16;mdE(g,x,y,1.4,1,'#e8b820');g.fillStyle='#2a1a0a';g.fillRect(x-.3,y-1,.6,2);mdE(g,x,y-1.6,1.2,.7,'rgba(255,255,255,.7)');}}];
MD_PIC.applecrate=[50,34,25,28,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,18);const crate=(x,y)=>{g.fillStyle='#7a5a36';g.fillRect(x-10,y-10,20,10);g.fillStyle='#9a744a';g.fillRect(x-10,y-10,20,2.2);g.fillRect(x-10,y-5,20,2.2);
    g.fillStyle='#5a4026';g.fillRect(x-10,y-10,1.5,10);g.fillRect(x+8.5,y-10,1.5,10);for(let k=0;k<6;k++){const c=[['#d8281e','#b81a14'],['#8ac83a','#a8d84a']][v%2][k%2];mdC(g,x-7+k*2.8,y-11-(k%2),2.3,c);}};
  crate(ax-8,ay);crate(ax+10,ay-1);if(v===2)crate(ax+1,ay-10);
  for(let i=0;i<3;i++){const x=ax+(R()-.5)*40;mdC(g,x,ay+1,2.2,'#d8281e');}}];
MD_PIC.orchardfence=[70,36,35,30,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,26);for(const x of [ax-28,ax,ax+28]){g.fillStyle='#5a4028';g.fillRect(x-1.8,ay-22,3.6,22);g.fillStyle='#7a5a38';g.fillRect(x-1.8,ay-22,1.6,22);}
  for(const y of [ay-18,ay-10]){g.fillStyle='#6a4c30';g.fillRect(ax-30,y,60,3);g.fillStyle='#8a6a44';g.fillRect(ax-30,y,60,1.2);}
  mdTufts(g,ax,ay,64,14,['#4e8a34','#6aa044'],R);for(let i=0;i<4;i++){const x=ax-24+R()*48,y=ay-12-R()*10;mdC(g,x,y,1.6,'#f8f0f4');}}];
MD_LOOK.orchard={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/30;i++){const x=R()*W*T,y=R()*H*T,r=60+R()*100,sun=R()<.6,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,sun?'rgba(230,240,130,.16)':'rgba(20,60,20,.14)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // mown stripes between the rows of trees
    for(let y=0;y<H*T;y+=T*1.5){g.fillStyle=(Math.floor(y/(T*1.5))%2)?'rgba(255,255,200,.05)':'rgba(0,40,0,.05)';g.fillRect(0,y,W*T,T*1.5);}
    // windfall apples and pears, daisies, clover
    for(let i=0;i<W*H/2.6;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.08){g.fillStyle=['#c8281e','#8ac83a','#e0b030'][Math.floor(R()*3)];g.beginPath();g.arc(x,y,1.9,0,7);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(x-.6,y-.6,.6,0,7);g.fill();}
      else if(k<.3){g.fillStyle='#ffffff';for(let p=0;p<5;p++){g.beginPath();g.arc(x+Math.cos(p*1.257)*1.4,y+Math.sin(p*1.257)*1.4,.9,0,7);g.fill();}g.fillStyle='#f2c230';g.beginPath();g.arc(x,y,.7,0,7);g.fill();}
      else if(k<.45){g.fillStyle='rgba(60,120,40,.6)';for(let p=0;p<3;p++){g.beginPath();g.arc(x+Math.cos(p*2.1)*1.3,y+Math.sin(p*2.1)*1.1,1.2,0,7);g.fill();}if(R()<.3){g.fillStyle='#e0a0c0';g.beginPath();g.arc(x,y-2,1.3,0,7);g.fill();}}
      else if(k<.52){g.fillStyle='rgba(250,210,225,.8)';g.beginPath();g.ellipse(x,y,1.5,.9,R()*3,0,7);g.fill();}
      else{const l=4+R()*7;g.strokeStyle=R()<.5?'rgba(210,240,150,.25)':'rgba(30,70,20,.2)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*3,y-l);g.stroke();}}},
  props:[['applecrate',3],['skeps',2],['orchardfence',2],['daisybank',4]],density:.022,
  swap(o,r){if(o.kind==='tree')return r<.62?'appletree':r<.82?'peartree':'plumblossom';}};

/* ---- Thornmere Wilds: dark, tangled wild wood of blackthorn and twisted trees ---- */
function mdThorns(g,x,y,a,l,w,R,col,d){if(d>4||l<4)return;const ex=x+Math.cos(a)*l,ey=y+Math.sin(a)*l;g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+ex)/2+(R()-.5)*l*.4,(y+ey)/2+(R()-.5)*l*.3,ex,ey);g.stroke();
  // spikes
  g.lineWidth=.7;for(let k=1;k<3;k++){const u=k/3,px=x+(ex-x)*u,py=y+(ey-y)*u,s=R()<.5?1:-1;g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(a+s*1.2)*3,py+Math.sin(a+s*1.2)*3);g.stroke();}
  mdThorns(g,ex,ey,a-.35-R()*.45,l*.72,w*.68,R,col,d+1);if(R()<.75)mdThorns(g,ex,ey,a+.35+R()*.45,l*.68,w*.62,R,col,d+1);}
MD_PIC.blackthorn=[96,120,48,110,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,24);
  mdThorns(g,ax,ay,-Math.PI/2+(R()-.5)*.3,30,7,R,'#2a2220',0);
  for(let i=0;i<7;i++){const a=R()*6.28,d=.4+R()*.6;mdCanopy(g,ax+Math.cos(a)*24*d,ay-62+Math.sin(a)*16*d,10,8,['#1a2a1a','#243a22','#34502e','#6a8a50'],R,6);}
  mdThorns(g,ax-4,ay-50,-Math.PI/2-.8,18,2.2,R,'#2a2220',1);mdThorns(g,ax+4,ay-52,-Math.PI/2+.8,18,2.2,R,'#2a2220',1);mdThorns(g,ax,ay-56,-Math.PI/2,16,2,R,'#2a2220',2);
  for(let i=0;i<(v===1?40:16);i++){const a=R()*6.28,d=Math.sqrt(R()),x=ax+Math.cos(a)*30*d,y=ay-64+Math.sin(a)*22*d;if(v===1)mdC(g,x,y,1.3,'#f4f0ea');else{mdC(g,x,y,2,'#2a2a5a');mdC(g,x-.5,y-.5,.8,'rgba(170,180,230,.7)');}}},.012];
MD_PIC.twistedoak=[110,132,55,120,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,28);
  g.fillStyle='#2e2620';g.beginPath();g.moveTo(ax-16,ay);g.bezierCurveTo(ax-4,ay-14,ax-16,ay-32,ax-6,ay-48);g.lineTo(ax+8,ay-46);g.bezierCurveTo(ax+2,ay-30,ax+14,ay-14,ax+16,ay);g.closePath();g.fill();
  g.strokeStyle='#4a3e32';g.lineWidth=1.6;for(let i=0;i<4;i++){g.beginPath();g.moveTo(ax-10+i*6,ay);g.bezierCurveTo(ax-2+i*3,ay-14,ax-12+i*4,ay-30,ax-4+i*3,ay-46);g.stroke();}
  // a hollow in the trunk
  mdE(g,ax,ay-24,3.6,5.5,'#120c08');mdE(g,ax+.6,ay-23,2.6,4.4,'#1e1610');
  g.strokeStyle='#2e2620';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(ax-4,ay-44);g.bezierCurveTo(ax-20,ay-50,ax-24,ay-66,ax-36,ay-70);g.moveTo(ax+4,ay-44);g.bezierCurveTo(ax+22,ay-48,ax+26,ay-62,ax+38,ay-64);g.stroke();
  mdCanopy(g,ax-22,ay-78,22,18,['#1a2a18','#263c22','#38542e','#7a9a58'],R,16);mdCanopy(g,ax+24,ay-74,22,18,['#1a2a18','#263c22','#38542e','#7a9a58'],R,16);mdCanopy(g,ax,ay-92,26,18,['#1a2a18','#263c22','#38542e','#7a9a58'],R,18);
  for(let i=0;i<10;i++){const x=ax-40+R()*80,y=ay-80+R()*20;g.strokeStyle='rgba(60,80,40,.8)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+2,y+8,x,y+12+R()*10);g.stroke();}},.008];
MD_PIC.thornthicket=[66,44,33,38,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,24);for(let i=0;i<7;i++)mdThorns(g,ax+(R()-.5)*30,ay,-Math.PI/2+(R()-.5)*1.4,10+R()*6,2.4,R,i%2?'#3a2a24':'#2a2420',1);
  for(let i=0;i<26;i++)mdE(g,ax+(R()-.5)*46,ay-4-R()*24,2.6,1.4,['#1e321c','#2a4224','#3a5630'][i%3],R()*3);
  for(let i=0;i<6;i++)mdC(g,ax+(R()-.5)*40,ay-6-R()*18,1.6,v===2?'#f4f0ea':'#2a2a5a');}];
MD_PIC.nettles=[44,34,22,30,(g,ax,ay,R,v)=>{for(let i=0;i<7;i++){const x=ax+(R()-.5)*30,h=16+R()*10;g.strokeStyle='#3a5a2a';g.lineWidth=1.1;g.beginPath();g.moveTo(x,ay);g.lineTo(x+(R()-.5)*3,ay-h);g.stroke();
    for(let k=0;k<4;k++){const y=ay-h+3+k*4,s=k%2?1:-1;g.fillStyle=k%2?'#3e6a2e':'#2e5a24';g.beginPath();g.moveTo(x,y);g.lineTo(x+s*6,y-1);g.lineTo(x+s*3,y+2.4);g.closePath();g.fill();}
    for(let k=0;k<3;k++){g.strokeStyle='rgba(220,230,200,.6)';g.lineWidth=.5;g.beginPath();g.moveTo(x-1,ay-h+6+k*4);g.lineTo(x+1,ay-h+8+k*4);g.stroke();}}}];
MD_PIC.nightshade=[40,32,20,28,(g,ax,ay,R,v)=>{for(let i=0;i<10;i++)mdE(g,ax+(R()-.5)*26,ay-4-R()*14,4,2.4,i%2?'#2a4a22':'#3a5a2a',(R()-.5)*1.4);
  for(let i=0;i<5;i++){const x=ax+(R()-.5)*24,y=ay-6-R()*14;g.fillStyle='#6a3a8a';g.beginPath();g.moveTo(x-2.5,y);g.lineTo(x,y-3);g.lineTo(x+2.5,y);g.lineTo(x,y+2);g.fill();mdC(g,x,y,.6,'#e8c020');}
  for(let i=0;i<4;i++){const x=ax+(R()-.5)*20,y=ay-4-R()*10;mdC(g,x,y,1.7,'#14101a');mdC(g,x-.5,y-.5,.6,'rgba(255,255,255,.6)');}}];
MD_PIC.antlerskull=[44,28,22,22,(g,ax,ay,R,v)=>{mdTufts(g,ax,ay,36,8,['#3a5a2a','#4a6a34'],R);mdE(g,ax,ay-4,6,4,'#d8d0b8');mdE(g,ax+5,ay-3,4,2.6,'#ccc4ac');mdC(g,ax-2,ay-5,1.1,'#2a2218');
  g.strokeStyle='#cfc6aa';g.lineWidth=1.5;g.lineCap='round';for(const s of [-1,1]){g.beginPath();g.moveTo(ax-2,ay-7);g.quadraticCurveTo(ax-2+s*6,ay-14,ax-2+s*12,ay-13);g.stroke();g.beginPath();g.moveTo(ax-2+s*5,ay-11);g.lineTo(ax-2+s*7,ay-17);g.stroke();g.beginPath();g.moveTo(ax-2+s*9,ay-13);g.lineTo(ax-2+s*12,ay-18);g.stroke();}
  for(let i=0;i<4;i++)mdE(g,ax+(R()-.5)*16,ay-6-R()*4,2,1,'#4e7a34');}];
MD_PIC.thornstump=MD_PIC.stump;
MD_LOOK.thornmere={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/22;i++){const x=R()*W*T,y=R()*H*T,r=50+R()*90,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.7?'rgba(8,16,8,.22)':'rgba(150,160,90,.12)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // roots snaking over the ground
    for(let i=0;i<W*H/10;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const l=12+R()*22,a=R()*6.28;
      g.strokeStyle='rgba(50,36,24,.55)';g.lineWidth=1.8+R();g.lineCap='round';g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+Math.cos(a)*l*.3+3,y+Math.sin(a)*l*.2-3,x+Math.cos(a)*l*.7-3,y+Math.sin(a)*l*.4+3,x+Math.cos(a)*l,y+Math.sin(a)*l*.5);g.stroke();
      g.strokeStyle='rgba(110,90,60,.35)';g.lineWidth=.7;g.beginPath();g.moveTo(x,y-.8);g.lineTo(x+Math.cos(a)*l*.5,y+Math.sin(a)*l*.25-.8);g.stroke();}
    // dark leaf litter drifts
    for(let i=0;i<W*H/16;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const n=20+Math.floor(R()*24),rad=T*(.6+R()*1.2);
      for(let k=0;k<n;k++){const a=R()*6.283,d=Math.sqrt(R())*rad,x=(cx+.5)*T+Math.cos(a)*d,y=(cy+.5)*T+Math.sin(a)*d;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;
        g.fillStyle=['rgba(80,56,30,.55)','rgba(60,46,26,.55)','rgba(100,80,40,.5)'][k%3];g.beginPath();g.ellipse(x,y,2.2,1.2,R()*3,0,7);g.fill();}}
    // thorny twigs, sloes, pale toadstools
    for(let i=0;i<W*H/3;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.3){const a=R()*3.14,l=4+R()*5;g.strokeStyle='rgba(40,30,24,.65)';g.lineWidth=.8;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l*.5);g.stroke();g.beginPath();g.moveTo(x+Math.cos(a)*l*.5,y+Math.sin(a)*l*.25);g.lineTo(x+Math.cos(a)*l*.5+1.5,y+Math.sin(a)*l*.25-1.5);g.stroke();}
      else if(k<.4){g.fillStyle='#2a2a52';g.beginPath();g.arc(x,y,1.3,0,7);g.fill();}
      else if(k<.45){g.fillStyle='#e8e0cc';g.beginPath();g.ellipse(x,y,1.8,1,0,0,7);g.fill();}
      else{const l=3+R()*6;g.strokeStyle='rgba(10,24,10,.25)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*3,y-l);g.stroke();}}},
  props:[['thornthicket',5],['nettles',3],['nightshade',2],['thornstump',2],['antlerskull',1],['bigfern',3]],density:.026,
  swap(o,r){if(o.kind==='tree')return r<.6?'blackthorn':'twistedoak';}};

/* ---- Pinewatch Ridge: a high conifer forest of spruce and pine on needle-carpeted ground ---- */
MD_PIC.spruce=[80,136,40,126,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,18);g.fillStyle='#3a2a1e';g.fillRect(ax-3,ay-16,6,16);
  const tiers=7,top=ay-118+v*6;for(let i=tiers-1;i>=0;i--){const u=i/(tiers-1),y=top+u*(ay-14-top),w=6+u*28;
    g.fillStyle='#10281c';g.beginPath();g.moveTo(ax,y-16);g.lineTo(ax+w+1,y+3);for(let k=0;k<6;k++){const x=ax+w-(k+1)*w*2/6;g.lineTo(x+w*.17,y+(k%2?1:5));}g.lineTo(ax-w-1,y+3);g.closePath();g.fill();
    g.fillStyle='#1e4430';g.beginPath();g.moveTo(ax,y-16);g.lineTo(ax+w*.3,y);g.lineTo(ax-w,y+1);g.closePath();g.fill();
    g.fillStyle='#2e5a3e';g.beginPath();g.moveTo(ax-1,y-14);g.lineTo(ax-w*.2,y-4);g.lineTo(ax-w*.8,y-1);g.closePath();g.fill();
    for(let k=0;k<4;k++){g.strokeStyle='rgba(120,170,120,.4)';g.lineWidth=.6;const x=ax-w*.7+R()*w*.6;g.beginPath();g.moveTo(x,y-2);g.lineTo(x-2,y+1);g.stroke();}}
  for(let i=0;i<5;i++){const x=ax+(R()-.5)*30,y=ay-30-R()*60;if(Math.abs(x-ax)>((y-top)/(ay-top))*28)continue;mdE(g,x,y,1.4,2.4,'#6a4228');}},.008];
MD_PIC.scotspine=[96,140,48,130,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,22);
  // tall bare trunk, grey-brown below and orange towards the top
  const gr=g.createLinearGradient(0,ay,0,ay-90);gr.addColorStop(0,'#4a3e34');gr.addColorStop(.5,'#8a5a36');gr.addColorStop(1,'#c87a3e');g.fillStyle=gr;
  g.beginPath();g.moveTo(ax-5,ay);g.quadraticCurveTo(ax-2,ay-50,ax+2,ay-92);g.lineTo(ax+6,ay-92);g.quadraticCurveTo(ax+4,ay-50,ax+5,ay);g.closePath();g.fill();
  g.strokeStyle='rgba(40,24,14,.5)';g.lineWidth=.7;for(let i=0;i<10;i++){const y=ay-6-i*8;g.beginPath();g.moveTo(ax-3,y);g.lineTo(ax+3,y-1.5);g.stroke();}
  g.strokeStyle='#5a3a22';g.lineWidth=2.4;g.lineCap='round';for(const [x0,y0,x1,y1] of [[ax+2,ay-84,ax-22,ay-98],[ax+4,ay-88,ax+28,ay-100],[ax+3,ay-74,ax-14,ay-82]]){g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();}
  // flat, cloud-like clumps of needles
  for(const [x,y,rx,ry] of [[ax-20,ay-100,18,8],[ax+26,ay-102,18,8],[ax+4,ay-112,24,10],[ax-12,ay-84,12,6],[ax+16,ay-90,12,6]]){mdE(g,x+1,y+2,rx,ry,'#14301e');mdE(g,x,y,rx,ry,'#24503a');mdE(g,x-rx*.2,y-ry*.35,rx*.6,ry*.45,'#3a6e4e');
    for(let k=0;k<10;k++){g.strokeStyle='rgba(140,190,150,.45)';g.lineWidth=.6;const px=x+(R()-.5)*rx*1.6,py=y-ry*.3+(R()-.5)*ry;g.beginPath();g.moveTo(px,py);g.lineTo(px+2,py-1.5);g.stroke();}}},.01];
MD_PIC.youngfir=[50,64,25,58,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,12);g.fillStyle='#3a2a1e';g.fillRect(ax-1.5,ay-6,3,6);
  for(let i=3;i>=0;i--){const u=i/3,y=ay-46+u*36,w=4+u*13;g.fillStyle='#163a26';g.beginPath();g.moveTo(ax,y-12);g.lineTo(ax+w,y+3);g.lineTo(ax-w,y+3);g.closePath();g.fill();g.fillStyle='#2e6040';g.beginPath();g.moveTo(ax,y-12);g.lineTo(ax-w*.2,y+1);g.lineTo(ax-w,y+3);g.closePath();g.fill();}
  g.fillStyle='#7ab070';g.beginPath();g.moveTo(ax,ay-60);g.lineTo(ax+1.5,ay-54);g.lineTo(ax-1.5,ay-54);g.fill();},.02];
MD_PIC.pinelog=[80,32,40,26,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,32);g.fillStyle='#3a2a1e';g.beginPath();g.ellipse(ax,ay-6,32,6,.1,0,7);g.fill();g.fillStyle='#7a4a2a';g.beginPath();g.ellipse(ax-1,ay-8,31,4.5,.1,0,7);g.fill();
  g.strokeStyle='rgba(30,16,8,.55)';g.lineWidth=.7;for(let i=0;i<9;i++){const x=ax-28+i*7;g.beginPath();g.moveTo(x,ay-11+i*.3);g.lineTo(x+3,ay-5+i*.3);g.stroke();}
  mdE(g,ax-30,ay-10,4.5,6,'#c8a070',.1);g.strokeStyle='#8a6440';g.beginPath();g.ellipse(ax-30,ay-10,2.4,3.4,.1,0,7);g.stroke();
  for(let i=0;i<12;i++)mdE(g,ax-24+R()*48,ay-11+R()*2,2.4,1.3,'#4e7a34');for(let i=0;i<4;i++){const x=ax-20+R()*40;mdE(g,x,ay-3,2.2,1.6,'#6a4228');}}];
MD_PIC.flyagaric=[34,22,17,18,(g,ax,ay,R,v)=>{for(let i=0;i<(v+2);i++){const x=ax+(i-(v+1)/2)*8+(R()-.5)*3,s=.8+R()*.5;g.fillStyle='#f0eadc';g.fillRect(x-1.4*s,ay-7*s,2.8*s,7*s);mdE(g,x,ay-3.2*s,2.4*s,.8*s,'#f0eadc');
    mdE(g,x,ay-7*s,5.4*s,3*s,'#c81e14');mdE(g,x-1.2*s,ay-8*s,2.4*s,1.2*s,'#e8402a');for(let k=0;k<4;k++)mdC(g,x+(R()-.5)*7*s,ay-7.4*s+(R()-.5)*2.4*s,.7*s,'#ffffff');}}];
MD_PIC.bilberry=[44,28,22,24,(g,ax,ay,R,v)=>{for(let i=0;i<22;i++)mdE(g,ax+(R()-.5)*32,ay-3-R()*12,2.4,1.5,i%3?'#2e5a2a':'#467a34',R()*3);for(let i=0;i<10;i++){const x=ax+(R()-.5)*30,y=ay-4-R()*10;mdC(g,x,y,1.6,'#2a3a6a');mdC(g,x-.5,y-.5,.6,'rgba(200,210,240,.7)');}}];
MD_PIC.anthill=[48,30,24,26,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,18);g.fillStyle='#7a5432';g.beginPath();g.moveTo(ax-18,ay);g.quadraticCurveTo(ax,ay-30,ax+18,ay);g.closePath();g.fill();
  for(let i=0;i<70;i++){const x=ax+(R()-.5)*32,top=ay-(1-Math.abs(x-ax)/18)*14;const y=top+R()*(ay-top);g.strokeStyle=['#a8743e','#5a3a20','#c08a4a'][i%3];g.lineWidth=.8;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*3,y+(R()-.5)*2);g.stroke();}
  for(let i=0;i<5;i++){g.fillStyle='#1a1008';g.fillRect(ax+(R()-.5)*30,ay-R()*10,1.4,1);}}];
MD_PIC.ridgerock=MD_PIC.hboulder;
MD_LOOK.pines={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/24;i++){const x=R()*W*T,y=R()*H*T,r=50+R()*100,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.4?'rgba(150,100,50,.16)':k<.8?'rgba(6,24,14,.2)':'rgba(220,230,160,.12)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // carpets of fallen needles
    for(let i=0;i<W*H/12;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const n=50+Math.floor(R()*60),rad=T*(.7+R()*1.3);
      for(let k=0;k<n;k++){const a=R()*6.283,d=Math.sqrt(R())*rad,x=(cx+.5)*T+Math.cos(a)*d,y=(cy+.5)*T+Math.sin(a)*d;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;
        const b=R()*3.14,l=2.5+R()*2;g.strokeStyle=['rgba(150,96,50,.6)','rgba(120,76,40,.6)','rgba(180,120,60,.55)'][k%3];g.lineWidth=.8;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(b)*l,y+Math.sin(b)*l*.6);g.stroke();}}
    // cones, small rocks, moss and bilberry leaves
    for(let i=0;i<W*H/3;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.12){g.fillStyle='#6a4228';g.beginPath();g.ellipse(x,y,1.4,2.4,R()*3,0,7);g.fill();g.strokeStyle='rgba(30,16,8,.6)';g.lineWidth=.5;g.beginPath();g.moveTo(x-1,y);g.lineTo(x+1,y);g.stroke();}
      else if(k<.22){g.fillStyle='rgba(130,130,120,.7)';g.beginPath();g.ellipse(x,y,2+R()*2,1.3+R(),0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.ellipse(x-.6,y-.5,1,.6,0,0,7);g.fill();}
      else if(k<.4){g.fillStyle=R()<.5?'rgba(90,150,70,.5)':'rgba(60,120,50,.5)';g.beginPath();g.arc(x,y,1.6+R()*1.4,0,7);g.fill();}
      else{const l=3+R()*6;g.strokeStyle='rgba(10,30,16,.25)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*3,y-l);g.stroke();}}},
  props:[['youngfir',3],['pinelog',2],['flyagaric',3],['bilberry',4],['anthill',1],['ridgerock',2],['bigfern',2]],density:.026,
  swap(o,r){if(o.kind==='tree'||o.kind==='greenpine'||o.kind==='pine')return r<.55?'spruce':r<.85?'scotspine':'youngfir';}};

/* ---- Ashen Dunes: wind-rippled sand, carved sandstone, cactus of several kinds, an oasis ---- */
MD_PIC.sandstone=[76,60,38,52,(g,ax,ay,R,v)=>{mdE(g,ax+4,ay,28,8,'rgba(90,60,20,.22)');
  const col=['#b4825a','#c0905e','#a87652'][v%3],w=22+v*3,h=26-v*3;
  // a wind-carved block: banded layers, undercut at the base
  const pts=[[-w,0],[-w*1.05,-h*.5],[-w*.8,-h*.95],[-w*.2,-h],[w*.5,-h*.9],[w,-h*.55],[w*.9,0]].map(([x,y])=>[ax+x,ay+y]);mdPoly(g,pts,mdShade(col,.7));
  mdPoly(g,[[ax-w,ay],[ax-w*1.05,ay-h*.5],[ax-w*.8,ay-h*.95],[ax-w*.2,ay-h],[ax+w*.1,ay-h*.5],[ax-w*.2,ay]],col);
  mdPoly(g,[[ax-w*.8,ay-h*.95],[ax-w*.2,ay-h],[ax+w*.5,ay-h*.9],[ax,ay-h*.8]],mdShade(col,1.2));
  for(let i=1;i<6;i++){const y=ay-h*i/6;g.strokeStyle=i%2?'rgba(120,60,30,.4)':'rgba(255,230,190,.3)';g.lineWidth=1.4;g.beginPath();g.moveTo(ax-w*1.02,y+R()*2);g.quadraticCurveTo(ax,y-2+R()*3,ax+w*.95,y+R()*2);g.stroke();}
  mdE(g,ax+w*.2,ay-h*.2,w*.35,h*.14,'rgba(70,40,20,.5)');
  for(let i=0;i<14;i++)mdE(g,ax+(R()-.5)*w*2.4,ay+R()*2,2+R()*3,1,'rgba(230,200,140,.8)');}];
MD_PIC.saguaro=[56,96,28,88,(g,ax,ay,R,v)=>{mdE(g,ax+3,ay,12,4,'rgba(90,60,20,.25)');
  const arm=(x,y,s,h)=>{g.strokeStyle='#2e6a34';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(ax,y);g.lineTo(x,y);g.lineTo(x,y-h);g.stroke();g.strokeStyle='#4e8e4a';g.lineWidth=3;g.beginPath();g.moveTo(x-s*1.5,y-1);g.lineTo(x-s*1.5,y-h);g.stroke();};
  if(v!==2)arm(ax-13,ay-34,1,20);arm(ax+13,ay-44-v*4,-1,18);
  g.fillStyle='#2e6a34';g.beginPath();g.moveTo(ax-7,ay);g.lineTo(ax-7,ay-72);g.arc(ax,ay-72,7,Math.PI,0);g.lineTo(ax+7,ay);g.closePath();g.fill();
  for(const [dx,c] of [[-4,'#4e8e4a'],[0,'#3e7e40'],[4,'#245a2c']]){g.strokeStyle=c;g.lineWidth=1.6;g.beginPath();g.moveTo(ax+dx,ay-2);g.lineTo(ax+dx,ay-74+Math.abs(dx));g.stroke();}
  g.fillStyle='rgba(255,250,220,.8)';for(let i=0;i<20;i++)g.fillRect(ax-7+R()*14,ay-76+R()*72,.8,.8);
  if(v===1)for(let i=0;i<3;i++){mdC(g,ax-3+i*3,ay-79,2,'#f4f0d8');mdC(g,ax-3+i*3,ay-79,.8,'#e8c040');}}];
MD_PIC.pricklypear=[56,50,28,44,(g,ax,ay,R,v)=>{mdE(g,ax,ay,18,5,'rgba(90,60,20,.25)');
  const pad=(x,y,a,s)=>{g.save();g.translate(x,y);g.rotate(a);mdE(g,0,0,6*s,8.5*s,'#3a7a3a');mdE(g,-1.5*s,-1.5*s,3.6*s,5.5*s,'#5a9a4a');g.fillStyle='#f4e8b0';for(let k=0;k<6;k++)g.fillRect((R()-.5)*8*s,(R()-.5)*12*s,.9,.9);g.restore();};
  pad(ax-8,ay-8,-.3,1);pad(ax+8,ay-9,.25,1);pad(ax,ay-18,0,1.05);pad(ax-10,ay-25,-.6,.85);pad(ax+10,ay-27,.5,.85);pad(ax+2,ay-34,.1,.8);
  for(const [x,y] of [[ax-12,ay-33],[ax+14,ay-35],[ax+3,ay-42],[ax-4,ay-26]])mdE(g,x,y,2.2,2.8,v===1?'#e8c030':'#c8304a');}];
MD_PIC.barrelcactus=[40,36,20,32,(g,ax,ay,R,v)=>{mdE(g,ax,ay,14,4,'rgba(90,60,20,.25)');for(const [dx,s] of v===1?[[-7,.8],[7,1]]:[[0,1.1]]){const x=ax+dx;mdE(g,x,ay-10*s,9*s,11*s,'#3a6a34');
    for(let k=-3;k<=3;k++){g.strokeStyle=k<0?'#5a8e4a':'#244a24';g.lineWidth=1.2;g.beginPath();g.ellipse(x,ay-10*s,Math.abs(k)*2.6*s+.1,11*s,0,k<0?Math.PI/2:-Math.PI/2,k<0?Math.PI*1.5:Math.PI/2);g.stroke();}
    for(let k=0;k<5;k++)mdC(g,x-5*s+k*2.5*s,ay-20*s,1.7,k%2?'#f05a30':'#f8b030');}}];
MD_PIC.datepalm=[96,132,48,122,(g,ax,ay,R,v)=>{mdE(g,ax+10,ay,24,6,'rgba(90,60,20,.25)');const lean=(v-1)*8;
  for(let i=0;i<14;i++){const u=i/14,x=ax+lean*u*u,y=ay-u*86;mdE(g,x,y,5.6-u*1.4,3,i%2?'#8a6a40':'#7a5a34');g.strokeStyle='rgba(60,40,20,.6)';g.lineWidth=.8;g.beginPath();g.moveTo(x-5+u,y+1);g.lineTo(x+5-u,y+1);g.stroke();}
  const tx=ax+lean,ty=ay-88;
  for(let i=0;i<9;i++){const a=-Math.PI+i/8*Math.PI+(R()-.5)*.2,l=30+R()*10,ex=tx+Math.cos(a)*l,ey=ty+Math.sin(a)*l*.5+l*.35;
    g.strokeStyle='#2e5a22';g.lineWidth=1.6;g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(tx+Math.cos(a)*l*.6,ty+Math.sin(a)*l*.5-8,ex,ey);g.stroke();
    for(let k=2;k<10;k++){const u=k/10,px=tx+(ex-tx)*u,py=ty+(ey-ty)*u-Math.sin(u*Math.PI)*8;g.strokeStyle=k%2?'#4a8a34':'#3a7a2c';g.lineWidth=1;g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(a+1.4)*6*(1-u*.4),py+5);g.moveTo(px,py);g.lineTo(px+Math.cos(a-1.4)*6*(1-u*.4),py+5);g.stroke();}}
  for(let i=0;i<8;i++)mdC(g,tx-4+R()*8,ty+3+R()*4,1.8,'#a85a1e');},.012];
MD_PIC.bleachedbones=[52,28,26,22,(g,ax,ay,R,v)=>{mdE(g,ax,ay,20,4,'rgba(90,60,20,.18)');
  // a long horned skull and a few ribs half sunk in the sand
  g.strokeStyle='#ece4cc';g.lineWidth=2;g.lineCap='round';for(let i=0;i<4;i++){const x=ax+4+i*5;g.beginPath();g.arc(x,ay-1,6,Math.PI*1.1,Math.PI*1.75);g.stroke();}
  mdE(g,ax-10,ay-4,5,3.6,'#f0e8d0');mdE(g,ax-14,ay-3,3,2,'#e4dcc0');mdC(g,ax-9,ay-5,1,'#5a4a3a');
  g.strokeStyle='#e8dcc0';g.lineWidth=1.6;g.beginPath();g.moveTo(ax-8,ay-7);g.quadraticCurveTo(ax-2,ay-12,ax+2,ay-9);g.moveTo(ax-12,ay-7);g.quadraticCurveTo(ax-20,ay-13,ax-24,ay-9);g.stroke();
  for(let i=0;i<8;i++)mdE(g,ax+(R()-.5)*40,ay+R()*2,3,1,'rgba(230,200,140,.9)');}];
MD_PIC.tumbleweed=[36,32,18,28,(g,ax,ay,R,v)=>{mdE(g,ax,ay,11,3,'rgba(90,60,20,.22)');g.strokeStyle='#9a7a4a';g.lineWidth=.8;for(let i=0;i<30;i++){const a=R()*6.28,b=a+1+R()*2,r=8+R()*3;g.beginPath();g.arc(ax,ay-11,r,a,b);g.stroke();}
  g.strokeStyle='#c0a070';for(let i=0;i<14;i++){const a=R()*6.28;g.beginPath();g.arc(ax,ay-11,4+R()*6,a,a+1.2);g.stroke();}}];
MD_PIC.desertscrub=[44,28,22,24,(g,ax,ay,R,v)=>{mdE(g,ax,ay,16,4,'rgba(90,60,20,.2)');for(let i=0;i<14;i++){const a=-Math.PI/2+(R()-.5)*2.4,l=8+R()*10;g.strokeStyle=i%2?'#7a6a44':'#5a5034';g.lineWidth=.9;g.beginPath();g.moveTo(ax,ay);g.lineTo(ax+Math.cos(a)*l,ay+Math.sin(a)*l*.8);g.stroke();
    mdE(g,ax+Math.cos(a)*l,ay+Math.sin(a)*l*.8,2.2,1.3,i%3?'#8a9a5a':'#a8a870');}
  if(v===1)for(let i=0;i<5;i++)mdC(g,ax+(R()-.5)*20,ay-6-R()*10,1.3,'#e8d040');}];
MD_PIC.potshards=[50,30,25,24,(g,ax,ay,R,v)=>{mdE(g,ax,ay,18,4,'rgba(90,60,20,.2)');
  g.fillStyle='#b8643a';g.beginPath();g.ellipse(ax-4,ay-8,9,9,0,Math.PI*.9,Math.PI*2.05);g.fill();g.fillStyle='#8a4424';g.beginPath();g.ellipse(ax-4,ay-8,6,2.4,0,0,7);g.fill();
  g.strokeStyle='#e8c890';g.lineWidth=1;g.beginPath();g.moveTo(ax-12,ay-5);g.lineTo(ax+4,ay-5);g.stroke();for(let k=0;k<4;k++){g.beginPath();g.moveTo(ax-10+k*4,ay-3);g.lineTo(ax-8+k*4,ay-1);g.stroke();}
  for(let i=0;i<4;i++){const x=ax+6+R()*12,y=ay-1-R()*4;mdPoly(g,[[x,y],[x+4,y-1],[x+3,y+2],[x-1,y+2]],i%2?'#b8643a':'#a05430');}
  for(let i=0;i<10;i++)mdE(g,ax+(R()-.5)*44,ay+R()*2,3,1,'rgba(230,200,140,.9)');}];
MD_LOOK.dunes={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/26;i++){const x=R()*W*T,y=R()*H*T,r=60+R()*110,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.5?'rgba(255,240,200,.18)':k<.85?'rgba(150,100,50,.14)':'rgba(170,90,60,.12)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // wind ripples across the sand in long curving lines
    for(let i=0;i<W*H*1.1;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const l=10+R()*16;
      g.strokeStyle='rgba(150,110,60,.3)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.5,y-2.5,x+l,y);g.stroke();g.strokeStyle='rgba(255,245,215,.35)';g.beginPath();g.moveTo(x,y-1);g.quadraticCurveTo(x+l*.5,y-3.5,x+l,y-1);g.stroke();}
    // dark ash drifts (the dunes are ashen) and pebbles
    for(let i=0;i<W*H/30;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const n=20+Math.floor(R()*20),rad=T*(.6+R());
      for(let k=0;k<n;k++){const a=R()*6.283,d=Math.sqrt(R())*rad,x=(cx+.5)*T+Math.cos(a)*d,y=(cy+.5)*T+Math.sin(a)*d;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;g.fillStyle='rgba(90,80,70,.28)';g.beginPath();g.ellipse(x,y,3,1.6,0,0,7);g.fill();}}
    for(let i=0;i<W*H/4;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;g.fillStyle=R()<.5?'rgba(140,100,60,.6)':'rgba(190,150,100,.6)';g.beginPath();g.ellipse(x,y,1+R()*1.4,.8+R()*.6,0,0,7);g.fill();}},
  props:[['desertscrub',4],['tumbleweed',3],['bleachedbones',2],['potshards',1],['barrelcactus',3]],density:.02,wet:['datepalm','desertscrub'],
  swap(o,r){if(o.kind==='rock')return 'sandstone';if(o.kind==='cactus')return r<.45?'saguaro':r<.75?'pricklypear':'barrelcactus';if(o.kind==='tree')return 'datepalm';}};

/* ---- Eaglecrest Crags: sharp grey spires, scree and alpine flowers, where the eagles nest ---- */
MD_PIC.spire=[84,128,42,118,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,26);const col=['#8a8e92','#7e8288','#969a9a'][v%3],h=70+v*8,w=22;
  const pts=[[-w,0],[-w*.95,-h*.3],[-w*.7,-h*.55],[-w*.45,-h*.8],[-w*.12,-h],[w*.15,-h*.92],[w*.4,-h*.7],[w*.75,-h*.45],[w,-h*.15],[w*.95,0]].map(([x,y])=>[ax+x,ay+y]);
  mdPoly(g,pts,mdShade(col,.58));
  mdPoly(g,[[ax-w,ay],[ax-w*.95,ay-h*.3],[ax-w*.7,ay-h*.55],[ax-w*.45,ay-h*.8],[ax-w*.12,ay-h],[ax,ay-h*.6],[ax-w*.1,ay-h*.25],[ax-w*.25,ay]],col);
  mdPoly(g,[[ax-w*.45,ay-h*.8],[ax-w*.12,ay-h],[ax+w*.15,ay-h*.92],[ax-w*.1,ay-h*.78]],mdShade(col,1.25));
  // vertical cracks and ledges with tufts of grass
  g.strokeStyle='rgba(30,32,36,.5)';g.lineWidth=1;for(let i=0;i<4;i++){let x=ax-w*.6+i*w*.4,y=ay-h*(.15+R()*.2);g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){x+=(R()-.5)*4;y-=h*.12;g.lineTo(x,y);}g.stroke();}
  for(let i=0;i<4;i++){const y=ay-h*(.2+i*.17),x=ax-w*.5+R()*w*.9;g.fillStyle=mdShade(col,1.15);g.fillRect(x-5,y,10,2);mdTufts(g,x,y,10,4,['#5e7a3a','#7e9a4a'],R);}
  for(let i=0;i<8;i++)mdE(g,ax+(R()-.5)*w*1.6,ay-h*(.1+R()*.8),1.5+R()*2,1+R(),R()<.5?'rgba(206,198,120,.7)':'rgba(214,146,70,.65)');
  // an eagle's nest of sticks on the top of some
  if(v===1){const nx=ax-w*.05,ny=ay-h-1;mdE(g,nx,ny,9,3.6,'#5a4228');g.strokeStyle='#7a5a36';g.lineWidth=.9;for(let k=0;k<12;k++){const a=R()*3.14;g.beginPath();g.moveTo(nx-8+R()*6,ny+(R()-.5)*3);g.lineTo(nx+Math.cos(a)*9,ny-1+Math.sin(a)*2);g.stroke();}mdE(g,nx-2,ny-2,2,1.5,'#f0ece0');mdE(g,nx+2,ny-2,2,1.5,'#e8e4d4');}
  // scree at the foot
  for(let i=0;i<14;i++){const x=ax+(R()-.5)*w*2.6,y=ay-R()*4;mdE(g,x,y,2+R()*2.4,1.4+R(),mdShade(col,.7+R()*.5));}}];
MD_PIC.crgboulder=[76,58,38,50,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,26);const col=['#8e9296','#848a8e','#9a9c9a'][v%3];
  if(v===2){mdBoulder(g,ax-10,ay,14,18,col,R,{lichen:3});mdBoulder(g,ax+8,ay,18,24,col,R,{moss:'#6a8a44',lichen:4});}else mdBoulder(g,ax,ay,24,24-v*3,col,R,{moss:v===0?'#6a8a44':null,lichen:6});
  for(let i=0;i<8;i++){const x=ax+(R()-.5)*50,y=ay-R()*3;mdE(g,x,y,1.6+R()*2,1.1+R(),mdShade(col,.7+R()*.4));}mdTufts(g,ax,ay,48,8,['#5e7a3a','#7e9a4a'],R);}];
MD_PIC.scree=[60,26,30,22,(g,ax,ay,R,v)=>{for(let i=0;i<30;i++){const x=ax+(R()-.5)*48*(1-i/40),y=ay-R()*8*(1-i/40)-i*.25;const c=mdShade('#8a8e90',.65+R()*.55);mdE(g,x,y+.6,2+R()*2.4,1.3+R(),'rgba(0,0,0,.25)');mdE(g,x,y,2+R()*2.2,1.2+R(),c);}}];
MD_PIC.edelweiss=[40,22,20,18,(g,ax,ay,R,v)=>{mdTufts(g,ax,ay,26,8,['#6a8a54','#8aa070'],R);for(let i=0;i<5;i++){const x=ax+(R()-.5)*26,y=ay-5-R()*6;for(let p=0;p<7;p++){const a=p*.9;mdE(g,x+Math.cos(a)*2.4,y+Math.sin(a)*1.8,1.8,.8,'#f0f0e8',a);}mdC(g,x,y,1.1,'#d8c860');}
  for(let i=0;i<4;i++){const x=ax+(R()-.5)*26,y=ay-3-R()*5;g.fillStyle='#3050c8';g.beginPath();g.moveTo(x-1.8,y-3);g.lineTo(x+1.8,y-3);g.lineTo(x+.8,y+1);g.lineTo(x-.8,y+1);g.fill();}}];
MD_PIC.juniper=[54,36,27,32,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,20);for(let i=0;i<30;i++){const x=ax+(R()-.5)*42,y=ay-3-R()*14*(1-Math.abs(x-ax)/30);mdE(g,x,y,4,2.2,['#1e3a2a','#2a4e36','#3a6446'][i%3],(R()-.5)*.8);}
  for(let i=0;i<10;i++){const x=ax+(R()-.5)*36,y=ay-4-R()*10;mdC(g,x,y,1.3,'#4a5a8a');}}];
MD_PIC.featherrock=[44,30,22,26,(g,ax,ay,R,v)=>{mdBoulder(g,ax,ay,12,12,'#8a8e92',R,{lichen:2,cracks:1});
  for(let i=0;i<3;i++){const x=ax+6+i*5,y=ay-2-i;g.save();g.translate(x,y);g.rotate(-.6+i*.3);mdE(g,0,0,1.5,6,i===1?'#f0ece0':'#6a4a2a');g.strokeStyle='#2a1a0a';g.lineWidth=.5;g.beginPath();g.moveTo(0,-6);g.lineTo(0,6);g.stroke();g.restore();}}];
MD_PIC.cragcairn=MD_PIC.cairn;
MD_LOOK.crags={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/26;i++){const x=R()*W*T,y=R()*H*T,r=60+R()*100,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.4?'rgba(230,230,200,.14)':k<.8?'rgba(30,34,26,.16)':'rgba(120,120,130,.18)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // bare rock showing through: grey slabs with cracks
    for(let i=0;i<W*H/16;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x=(cx+R())*T,y=(cy+R())*T,rx=8+R()*16,ry=5+R()*9,n=7;
      g.fillStyle='rgba(130,134,136,.6)';g.beginPath();for(let k=0;k<n;k++){const a=k/n*6.283,rr=.75+R()*.35;g.lineTo(x+Math.cos(a)*rx*rr,y+Math.sin(a)*ry*rr);}g.closePath();g.fill();
      g.strokeStyle='rgba(50,52,56,.4)';g.lineWidth=.8;g.stroke();g.beginPath();g.moveTo(x-rx*.5,y);g.lineTo(x,y+ry*.2);g.lineTo(x+rx*.4,y-ry*.2);g.stroke();
      g.fillStyle='rgba(255,255,255,.13)';g.beginPath();g.ellipse(x-rx*.25,y-ry*.3,rx*.4,ry*.25,0,0,7);g.fill();}
    // scree: lots of small grey stones
    for(let i=0;i<W*H*.6;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.5){g.fillStyle=`rgba(${110+Math.floor(R()*60)},${114+Math.floor(R()*60)},${118+Math.floor(R()*60)},.7)`;g.beginPath();g.ellipse(x,y,1+R()*1.8,.8+R(),R()*3,0,7);g.fill();}
      else if(k<.58){g.fillStyle=R()<.5?'#f0f0e8':'#4060d0';g.beginPath();g.arc(x,y,1,0,7);g.fill();}
      else{const l=4+R()*7;g.strokeStyle=R()<.5?'rgba(200,210,150,.25)':'rgba(30,40,24,.22)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.5,y-1.2,x+l,y-.3);g.stroke();}}},
  props:[['scree',4],['edelweiss',3],['juniper',3],['featherrock',1],['cragcairn',1]],density:.024,
  swap(o,r){if(o.kind==='crag')return 'spire';if(o.kind==='rock')return 'crgboulder';if(o.kind==='tree')return 'windpine';}};

/* ---- Old Aurel Ruins: marble columns, arches and broken walls, taken back by ivy ---- */
function mdIvy(g,x0,y0,h,R,n){for(let i=0;i<n;i++){let x=x0+(R()-.5)*6,y=y0;g.strokeStyle='#3a5a2a';g.lineWidth=.9;g.beginPath();g.moveTo(x,y);const top=y0-h*(.4+R()*.6);
    while(y>top){x+=(R()-.5)*4;y-=3;g.lineTo(x,y);}g.stroke();for(let yy=y0;yy>top;yy-=3.2)mdE(g,x0+(R()-.5)*8,yy,2.2,1.5,R()<.5?'#3e6a2c':'#5a8a3a',R()*3);}}
const MD_MARBLE=['#d8d2c4','#cec6b4','#e2dccc'];
function mdColumn(g,x,ay,h,w,col,R,broken){
  g.fillStyle=mdShade(col,.62);g.fillRect(x-w*.62,ay-6,w*1.24,6);g.fillStyle=col;g.fillRect(x-w*.62,ay-8,w*1.24,3);
  g.fillStyle=mdShade(col,.72);g.fillRect(x-w/2,ay-6-h,w,h);g.fillStyle=col;g.fillRect(x-w/2,ay-6-h,w*.55,h);g.fillStyle=mdShade(col,1.12);g.fillRect(x-w/2+1,ay-6-h,w*.18,h);
  g.strokeStyle='rgba(90,84,70,.35)';g.lineWidth=.8;for(let k=1;k<4;k++){const xx=x-w/2+k*w/4;g.beginPath();g.moveTo(xx,ay-6);g.lineTo(xx,ay-6-h);g.stroke();}
  for(let k=1;k<h/14;k++){g.beginPath();g.moveTo(x-w/2,ay-6-k*14);g.lineTo(x+w/2,ay-6-k*14+.8);g.stroke();}
  if(broken){g.fillStyle=mdShade(col,.72);g.beginPath();g.moveTo(x-w/2,ay-6-h);for(let k=0;k<=5;k++)g.lineTo(x-w/2+k*w/5,ay-6-h-(k%2?4+R()*4:R()*2));g.lineTo(x+w/2,ay-6-h);g.closePath();g.fill();}
  else{g.fillStyle=mdShade(col,.65);g.fillRect(x-w*.8,ay-6-h-5,w*1.6,5);g.fillStyle=col;g.fillRect(x-w*.8,ay-6-h-7,w*1.6,3);mdC(g,x-w*.7,ay-6-h-3,2.2,mdShade(col,.9));mdC(g,x+w*.7,ay-6-h-3,2.2,mdShade(col,.8));}}
MD_PIC.ruincol=[76,116,38,106,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,22);const col=MD_MARBLE[v%3];
  if(v===0){mdColumn(g,ax,ay,78,13,col,R,false);mdIvy(g,ax-3,ay-6,60,R,2);}
  else if(v===1){mdColumn(g,ax-11,ay,70,11,col,R,false);mdColumn(g,ax+12,ay+2,40,11,col,R,true);
    g.fillStyle=mdShade(col,.7);g.fillRect(ax-22,ay-90,34,6);g.fillStyle=col;g.fillRect(ax-22,ay-92,34,3);mdIvy(g,ax-11,ay-6,70,R,2);}
  else{mdColumn(g,ax,ay,46,14,col,R,true);mdIvy(g,ax+2,ay-6,40,R,3);}
  // fallen drums and chips at the foot
  for(let i=0;i<6;i++){const x=ax+(R()-.5)*48,y=ay-R()*3;mdE(g,x,y,2+R()*2.6,1.2+R(),mdShade(col,.75+R()*.35));}mdTufts(g,ax,ay,46,10,['#4e7a34','#6a9a44'],R);}];
MD_PIC.ruinarch=[96,112,48,102,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,30);const col=MD_MARBLE[(v+1)%3];
  mdColumn(g,ax-24,ay,62,11,col,R,false);mdColumn(g,ax+24,ay,62,11,col,R,false);
  // the arch with its keystone
  g.strokeStyle=mdShade(col,.65);g.lineWidth=11;g.beginPath();g.arc(ax,ay-75,24,Math.PI,0);g.stroke();g.strokeStyle=col;g.lineWidth=8;g.beginPath();g.arc(ax,ay-76,24,Math.PI,0);g.stroke();
  g.strokeStyle='rgba(90,84,70,.45)';g.lineWidth=.8;for(let k=1;k<8;k++){const a=Math.PI+k*Math.PI/8;g.beginPath();g.moveTo(ax+Math.cos(a)*20,ay-76+Math.sin(a)*20);g.lineTo(ax+Math.cos(a)*29,ay-76+Math.sin(a)*29);g.stroke();}
  mdPoly(g,[[ax-4,ay-105],[ax+4,ay-105],[ax+3,ay-96],[ax-3,ay-96]],mdShade(col,1.1));
  if(v===2){g.fillStyle='rgba(0,0,0,0)';mdE(g,ax+16,ay-92,8,5,'#6f8a5a');}
  mdIvy(g,ax-24,ay-6,90,R,3);mdIvy(g,ax+24,ay-6,50,R,1);
  for(let i=0;i<14;i++){const a=Math.PI+R()*Math.PI*.5;mdE(g,ax+Math.cos(a)*26,ay-76+Math.sin(a)*26+6+R()*8,2.2,1.5,R()<.5?'#3e6a2c':'#5a8a3a',R()*3);}
  for(let i=0;i<6;i++){const x=ax+(R()-.5)*60;mdE(g,x,ay-R()*3,2+R()*2,1.2+R(),mdShade(col,.8));}}];
MD_PIC.ruinwall=[88,72,44,64,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,32);const col=MD_MARBLE[v%3];
  // a broken wall of square blocks with a window
  const rows=6,bw=10,bh=7;for(let r=0;r<rows;r++){const n=6-(r>3?Math.floor(R()*3):0),off=r%2?bw/2:0;for(let i=0;i<n;i++){const x=ax-32+off+i*bw,y=ay-bh*(r+1);if(r>=2&&r<=4&&i===2&&v!==1)continue;
      g.fillStyle=mdShade(col,.65);g.fillRect(x,y,bw,bh);g.fillStyle=mdShade(col,.85+R()*.25);g.fillRect(x,y,bw-1,bh-1);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(x,y,bw-1,1.2);}}
  if(v!==1){g.fillStyle='rgba(30,30,24,.25)';g.fillRect(ax-32+20+5,ay-bh*5,bw,bh*3);}
  // a fallen block or two
  for(let i=0;i<3;i++){const x=ax-20+R()*44;g.fillStyle=mdShade(col,.7);g.fillRect(x,ay-5,9,5);g.fillStyle=mdShade(col,.95);g.fillRect(x,ay-6,9,2);}
  mdIvy(g,ax-24,ay-1,40,R,2);mdIvy(g,ax+14,ay-1,30,R,2);mdTufts(g,ax,ay,70,14,['#4e7a34','#6a9a44'],R);}];
MD_PIC.drums=[64,30,32,24,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,26);const col=MD_MARBLE[v%3];
  // a toppled column lying in pieces
  for(let i=0;i<3;i++){const x=ax-18+i*16+(R()-.5)*3,y=ay-6;g.fillStyle=mdShade(col,.7);g.fillRect(x-6,y-6,13,12);mdE(g,x+7,y,3.5,6,mdShade(col,.9));g.strokeStyle='rgba(90,84,70,.4)';g.lineWidth=.6;g.beginPath();g.ellipse(x+7,y,2,3.6,0,0,7);g.stroke();
    g.fillStyle=col;g.fillRect(x-6,y-6,13,3);}
  mdIvy(g,ax-4,ay-1,10,R,1);mdTufts(g,ax,ay,56,10,['#4e7a34','#6a9a44'],R);}];
MD_PIC.statuehead=[48,34,24,30,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,16);const col=MD_MARBLE[v%3];
  // a great stone face lying on its side in the grass
  mdE(g,ax,ay-10,13,11,mdShade(col,.7));mdE(g,ax-2,ay-11,11,10,col);mdE(g,ax-5,ay-14,4,3,mdShade(col,1.1));
  g.strokeStyle='rgba(80,74,60,.6)';g.lineWidth=1;g.beginPath();g.moveTo(ax-8,ay-12);g.quadraticCurveTo(ax-5,ay-14,ax-2,ay-12);g.moveTo(ax+1,ay-12);g.quadraticCurveTo(ax+4,ay-14,ax+7,ay-12);g.stroke();
  g.beginPath();g.moveTo(ax,ay-11);g.lineTo(ax-1,ay-6);g.lineTo(ax+1,ay-6);g.stroke();g.beginPath();g.moveTo(ax-3,ay-3);g.quadraticCurveTo(ax,ay-2,ax+3,ay-3);g.stroke();
  for(let i=0;i<6;i++)mdE(g,ax-10+R()*8,ay-18+R()*6,2.6,1.3,'#4e7a34');mdTufts(g,ax,ay,36,10,['#4e7a34','#6a9a44'],R);}];
MD_PIC.urn=[34,34,17,30,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,10);const c=v===1?'#a8643a':'#c8c0b0';g.fillStyle=mdShade(c,.7);g.beginPath();g.moveTo(ax-4,ay);g.quadraticCurveTo(ax-12,ay-10,ax-6,ay-20);g.lineTo(ax+6,ay-20);g.quadraticCurveTo(ax+12,ay-10,ax+4,ay);g.fill();
  g.fillStyle=c;g.beginPath();g.moveTo(ax-4,ay);g.quadraticCurveTo(ax-12,ay-10,ax-6,ay-20);g.lineTo(ax,ay-20);g.quadraticCurveTo(ax-2,ay-10,ax,ay);g.fill();mdE(g,ax,ay-20,7,2,mdShade(c,.6));
  if(v===2){g.fillStyle='#6f8a5a';g.beginPath();g.moveTo(ax+3,ay-18);g.lineTo(ax+9,ay-12);g.lineTo(ax+5,ay-8);g.fill();}
  for(let i=0;i<4;i++)mdE(g,ax-6+R()*12,ay-20-R()*4,2.2,1.4,'#4e7a34');}];
MD_LOOK.ruins={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/26;i++){const x=R()*W*T,y=R()*H*T,r=60+R()*100,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.5?'rgba(240,240,200,.14)':'rgba(30,50,30,.14)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // patches of the old paving still showing through the turf
    for(let i=0;i<W*H/22;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x0=cx*T,y0=cy*T,n=2+Math.floor(R()*3);
      for(let j=0;j<n;j++)for(let i2=0;i2<n;i2++){if(R()<.3)continue;const x=x0+i2*12+(j%2)*6,y=y0+j*8;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;
        g.fillStyle='rgba(80,76,64,.3)';g.fillRect(x,y,11.5,7.5);g.fillStyle=`rgba(${200+Math.floor(R()*30)},${194+Math.floor(R()*30)},${178+Math.floor(R()*30)},.55)`;g.fillRect(x,y,11,7);
        if(R()<.3){g.strokeStyle='rgba(60,56,46,.5)';g.lineWidth=.6;g.beginPath();g.moveTo(x+R()*11,y);g.lineTo(x+R()*11,y+7);g.stroke();}
        g.fillStyle='rgba(90,140,60,.6)';g.fillRect(x+11,y,1,7);}}
    // a broken mosaic here and there
    for(let i=0;i<W*H/120;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x=(cx+.5)*T,y=(cy+.5)*T;
      for(let k=0;k<60;k++){const a=R()*6.28,d=Math.sqrt(R())*14;if(R()<.3)continue;const px=x+Math.cos(a)*d,py=y+Math.sin(a)*d*.6;const ring=Math.floor(d/4);g.fillStyle=['#b8402a','#d8c8a0','#3a6a8a','#d8a030'][ring%4];g.fillRect(px,py,2,1.6);}}
    // marble chips, ivy runners, wild flowers
    for(let i=0;i<W*H/3;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.25){g.fillStyle='rgba(225,220,205,.8)';g.beginPath();g.ellipse(x,y,1.2+R(),.8+R()*.5,R()*3,0,7);g.fill();}
      else if(k<.4){g.fillStyle=R()<.5?'rgba(60,100,40,.6)':'rgba(80,130,50,.6)';for(let p=0;p<3;p++){g.beginPath();g.ellipse(x+p*2.4,y+(p%2)*1.2,1.6,1,0,0,7);g.fill();}}
      else if(k<.5){g.fillStyle=['#f4f0f8','#c8a0e0','#f0d040'][Math.floor(R()*3)];g.beginPath();g.arc(x,y,1.1,0,7);g.fill();}
      else{const l=3+R()*6;g.strokeStyle='rgba(30,60,24,.2)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*3,y-l);g.stroke();}}},
  props:[['drums',3],['statuehead',1],['urn',2],['ruinwall',2]],density:.016,
  swap(o,r){if(o.kind==='ruin'||o.kind==='rock'||o.kind==='pillar')return r<.5?'ruincol':r<.75?'ruinarch':'ruinwall';}};

/* ---- Redrock Canyon: red sandstone buttes and hoodoos on cracked red earth ---- */
MD_PIC.butte=[88,96,44,86,(g,ax,ay,R,v)=>{mdE(g,ax+4,ay,34,9,'rgba(70,30,10,.25)');const col=['#b45a36','#c0663e','#a85230'][v%3],w=28,h=42+v*8;
  // a flat-topped butte: a cap rock, steep banded cliffs, and a talus slope at the foot
  mdPoly(g,[[ax-w-8,ay],[ax-w,ay-12],[ax+w,ay-12],[ax+w+8,ay]],mdShade(col,.8));
  for(let i=0;i<14;i++)mdE(g,ax+(R()-.5)*(w*2+12),ay-R()*10,2+R()*2,1.3+R(),mdShade(col,.7+R()*.4));
  mdPoly(g,[[ax-w,ay-10],[ax-w*.95,ay-h],[ax+w*.9,ay-h],[ax+w,ay-10]],mdShade(col,.62));
  mdPoly(g,[[ax-w,ay-10],[ax-w*.95,ay-h],[ax-w*.1,ay-h],[ax-w*.2,ay-10]],col);
  const bands=['rgba(240,200,150,.35)','rgba(90,30,10,.35)','rgba(220,140,90,.35)','rgba(110,40,20,.35)'];
  for(let i=0;i<6;i++){const y=ay-12-i*(h-14)/6;g.fillStyle=bands[i%4];g.fillRect(ax-w*.97,y-3,w*1.95,2.6);}
  g.strokeStyle='rgba(60,20,8,.45)';g.lineWidth=1;for(let i=0;i<5;i++){const x=ax-w*.8+i*w*.4;g.beginPath();g.moveTo(x,ay-h+2);g.lineTo(x+(R()-.5)*3,ay-12);g.stroke();}
  // the cap
  mdPoly(g,[[ax-w*1.05,ay-h],[ax-w*.95,ay-h-6],[ax+w*.9,ay-h-6],[ax+w*1.02,ay-h]],mdShade(col,.75));mdE(g,ax-2,ay-h-6,w*.98,4,mdShade(col,1.2));
  for(let i=0;i<5;i++)mdE(g,ax+(R()-.5)*w*1.6,ay-h-7,2.4,1.4,'#6a7a3a');}];
MD_PIC.hoodoo=[50,88,25,80,(g,ax,ay,R,v)=>{mdE(g,ax+3,ay,16,5,'rgba(70,30,10,.25)');const col=['#c0663e','#b45a36','#cc7448'][v%3],h=50+v*8;
  // a thin spire of stacked, eroded stone with a harder cap rock on top
  let y=ay,wd=10;for(let i=0;i<5;i++){const sh=h/5,w2=wd*(i%2?.72:1);g.fillStyle=mdShade(col,.65);g.beginPath();g.ellipse(ax,y-sh/2,w2,sh/2+1,0,0,7);g.fill();g.fillStyle=mdShade(col,.9+((i%2)*.2));g.beginPath();g.ellipse(ax-w2*.3,y-sh/2,w2*.6,sh/2,0,0,7);g.fill();
    g.fillStyle=i%2?'rgba(240,200,150,.3)':'rgba(90,30,10,.3)';g.fillRect(ax-w2,y-sh*.55,w2*2,1.6);y-=sh;wd*=.9;}
  mdE(g,ax+1,y+2,13,4.4,mdShade('#8a7060',.7));mdE(g,ax,y,13,4,'#8a7060');mdE(g,ax-3,y-1.4,7,1.8,'#a89080');
  for(let i=0;i<8;i++)mdE(g,ax+(R()-.5)*30,ay-R()*4,1.8+R()*1.8,1.2+R(),mdShade(col,.7+R()*.4));}];
MD_PIC.redboulder=[60,44,30,38,(g,ax,ay,R,v)=>{mdE(g,ax+3,ay,22,6,'rgba(70,30,10,.25)');const col=['#b45a36','#a85230','#c0663e'][v%3];mdBoulder(g,ax,ay,19,17,col,R,{lichen:0,cracks:2});
  g.fillStyle='rgba(240,200,150,.3)';g.fillRect(ax-16,ay-9,32,1.6);g.fillStyle='rgba(90,30,10,.3)';g.fillRect(ax-17,ay-5,34,1.6);}];
MD_PIC.canyonsaguaro=MD_PIC.saguaro;MD_PIC.canyonpear=MD_PIC.pricklypear;MD_PIC.canyonbarrel=MD_PIC.barrelcactus;
MD_PIC.redrubble=[54,26,27,22,(g,ax,ay,R,v)=>{for(let i=0;i<20;i++){const x=ax+(R()-.5)*44*(1-i/30),y=ay-R()*6*(1-i/30)-i*.2;const c=mdShade('#b45a36',.65+R()*.55);mdE(g,x,y+.6,2+R()*2.4,1.3+R(),'rgba(0,0,0,.25)');mdE(g,x,y,2+R()*2.2,1.2+R(),c);}}];
MD_PIC.skullpole=[36,58,18,52,(g,ax,ay,R,v)=>{mdE(g,ax+2,ay,10,3,'rgba(70,30,10,.25)');g.fillStyle='#5a3a22';g.fillRect(ax-1.4,ay-44,2.8,44);
  mdE(g,ax,ay-46,6,4.6,'#ece4cc');mdE(g,ax,ay-43,4,2.4,'#e0d8c0');mdC(g,ax-2,ay-46,1.2,'#3a2a1a');mdC(g,ax+2,ay-46,1.2,'#3a2a1a');
  g.strokeStyle='#e4dcc4';g.lineWidth=1.6;g.lineCap='round';for(const s of [-1,1]){g.beginPath();g.moveTo(ax+s*5,ay-48);g.quadraticCurveTo(ax+s*12,ay-50,ax+s*13,ay-56);g.stroke();}
  for(const [c,y] of [['#c8402a',ay-36],['#3a7a8a',ay-32]]){g.strokeStyle=c;g.lineWidth=1.2;g.beginPath();g.moveTo(ax+1,y);g.quadraticCurveTo(ax+5,y+5,ax+3,y+10);g.stroke();}}];
MD_LOOK.canyon={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/26;i++){const x=R()*W*T,y=R()*H*T,r=60+R()*110,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.45?'rgba(255,210,160,.16)':k<.85?'rgba(110,40,10,.16)':'rgba(220,180,120,.14)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // cracked dry earth: patches of polygon cracks
    for(let i=0;i<W*H/22;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x0=(cx+.5)*T,y0=(cy+.5)*T,rad=T*(.7+R()*.8);
      g.strokeStyle='rgba(90,36,14,.4)';g.lineWidth=.8;for(let k=0;k<16;k++){let x=x0+(R()-.5)*rad*2,y=y0+(R()-.5)*rad*1.2;g.beginPath();g.moveTo(x,y);for(let j=0;j<3;j++){x+=(R()-.5)*10;y+=(R()-.5)*6;g.lineTo(x,y);}g.stroke();}
      g.fillStyle='rgba(240,190,140,.12)';g.beginPath();g.ellipse(x0,y0,rad,rad*.6,0,0,7);g.fill();}
    // stripes of differently coloured sand and red pebbles
    for(let i=0;i<W*H*.7;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.5){const l=8+R()*14;g.strokeStyle=R()<.5?'rgba(250,210,170,.22)':'rgba(120,50,20,.18)';g.lineWidth=1.2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.5,y-1.5,x+l,y);g.stroke();}
      else if(k<.75){g.fillStyle=R()<.5?'rgba(140,60,30,.65)':'rgba(200,120,80,.6)';g.beginPath();g.ellipse(x,y,1+R()*1.6,.8+R()*.7,R()*3,0,7);g.fill();}
      else if(k<.78){g.fillStyle='#e8d040';g.beginPath();g.arc(x,y,1,0,7);g.fill();}}},
  props:[['redrubble',4],['desertscrub',3],['tumbleweed',2],['bleachedbones',1],['skullpole',1],['hoodoo',2]],density:.02,wet:['datepalm','desertscrub'],
  swap(o,r){if(o.kind==='rock')return r<.35?'butte':r<.6?'hoodoo':'redboulder';if(o.kind==='cactus')return r<.45?'canyonsaguaro':r<.75?'canyonpear':'canyonbarrel';if(o.kind==='tree')return 'datepalm';}};

/* ---- Mossdeep Caverns: stalagmites, glowing moss and mushrooms on a wet stone floor ---- */
function mdGlowDot(g,x,y,r,c){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
function mdStalag(g,x,ay,h,w,col,R){g.fillStyle=mdShade(col,.6);g.beginPath();g.moveTo(x-w,ay);g.quadraticCurveTo(x-w*.5,ay-h*.5,x-w*.08,ay-h);g.lineTo(x+w*.1,ay-h);g.quadraticCurveTo(x+w*.5,ay-h*.5,x+w,ay);g.closePath();g.fill();
  g.fillStyle=col;g.beginPath();g.moveTo(x-w,ay);g.quadraticCurveTo(x-w*.5,ay-h*.5,x-w*.08,ay-h);g.quadraticCurveTo(x-w*.1,ay-h*.4,x+w*.05,ay);g.closePath();g.fill();
  g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=.8;for(let k=1;k<4;k++){const y=ay-h*k/4.5,ww=w*(1-k/4.5);g.beginPath();g.ellipse(x,y,ww,ww*.25,0,0,Math.PI);g.stroke();}
  mdE(g,x-w*.35,ay-h*.45,w*.12,h*.18,'rgba(255,255,255,.18)');}
MD_PIC.stalagmites=[64,84,32,76,(g,ax,ay,R,v)=>{mdE(g,ax,ay,26,7,'rgba(0,0,0,.35)');const col=['#6a5e52','#5e544a','#746656'][v%3];
  const set=[[[0,56,11],[-14,30,8],[13,22,7]],[[-6,48,10],[9,62,10],[-18,18,6]],[[0,38,13],[16,26,7],[-13,32,8]]][v%3];
  for(const [dx,h,w] of set.slice().sort((a,b)=>b[1]-a[1]))mdStalag(g,ax+dx,ay-(dx%2?1:0),h,w,col,R);
  for(let i=0;i<8;i++){const x=ax+(R()-.5)*44,y=ay-R()*10;mdGlowDot(g,x,y,4,'rgba(120,230,110,.45)');mdE(g,x,y,2.6,1.4,'#4e9a40');}
  for(let i=0;i<6;i++)mdE(g,ax+(R()-.5)*50,ay+(R()-.5)*3,2+R()*2,1.2+R(),mdShade(col,.7+R()*.4));}];
MD_PIC.mossrock=[64,52,32,44,(g,ax,ay,R,v)=>{mdE(g,ax,ay,24,7,'rgba(0,0,0,.35)');const col=['#5e554c','#665c50','#544c44'][v%3];mdBoulder(g,ax,ay,22,22-v*3,col,R,{lichen:0,cracks:2});
  // a thick cap of moss that glows faintly
  for(let i=0;i<18;i++){const x=ax-14+R()*24,y=ay-18-v*.5-R()*5+Math.abs(x-ax+2)*.25;mdC(g,x,y,1.8+R()*1.4,i%3?'#3e7a32':'#5a9a40');}
  for(let i=0;i<8;i++){const x=ax+(R()-.5)*30,y=ay-10-R()*12;mdGlowDot(g,x,y,5,'rgba(140,255,120,.35)');mdC(g,x,y,1,'#c8ffb0');}
  for(let i=0;i<4;i++){const x=ax-12+R()*24;g.strokeStyle='rgba(90,160,70,.8)';g.lineWidth=1;g.beginPath();g.moveTo(x,ay-6);g.lineTo(x+(R()-.5)*2,ay+2);g.stroke();}}];
MD_PIC.cavecrystal=[50,56,25,48,(g,ax,ay,R,v)=>{mdE(g,ax,ay,18,5,'rgba(0,0,0,.35)');const cols=[['#3a8a9a','#7ad8e8','#d0f8ff'],['#5a4aa0','#a088e8','#e8dcff'],['#3a9a5a','#80e8a0','#d8ffe4']][v%3];
  mdGlowDot(g,ax,ay-16,26,cols[1].replace('#','')&&'rgba(140,220,240,.18)');
  for(const [dx,h,w,a] of [[0,36,5,0],[-9,24,4,-.35],[9,26,4,.35],[-16,14,3,-.6],[15,12,3,.6]]){g.save();g.translate(ax+dx,ay-2);g.rotate(a);
    g.fillStyle=cols[0];g.beginPath();g.moveTo(-w,0);g.lineTo(-w,-h*.8);g.lineTo(0,-h);g.lineTo(w,-h*.8);g.lineTo(w,0);g.closePath();g.fill();
    g.fillStyle=cols[1];g.beginPath();g.moveTo(-w,0);g.lineTo(-w,-h*.8);g.lineTo(0,-h);g.lineTo(0,0);g.closePath();g.fill();g.fillStyle=cols[2];g.fillRect(-w*.7,-h*.75,w*.35,h*.6);g.restore();}
  mdBoulder(g,ax,ay+1,13,6,'#544c44',R,{lichen:0,cracks:0});}];
MD_PIC.glowshrooms=[46,34,23,30,(g,ax,ay,R,v)=>{const c=[['#3ab0a0','#8af0e0'],['#7a6ad0','#c8b8ff'],['#7ac040','#d0ff90']][v%3];
  mdGlowDot(g,ax,ay-10,24,'rgba(140,240,220,.22)');
  for(let i=0;i<6;i++){const x=ax+(R()-.5)*30,s=.6+R()*.7,h=8+R()*10;g.strokeStyle='#d8d0c0';g.lineWidth=1.6*s;g.beginPath();g.moveTo(x,ay);g.quadraticCurveTo(x+(R()-.5)*4,ay-h*.5,x,ay-h*s);g.stroke();
    mdGlowDot(g,x,ay-h*s-1,8*s,'rgba(180,255,240,.3)');mdE(g,x,ay-h*s,6*s,3.2*s,c[0]);mdE(g,x-1.2*s,ay-h*s-1,3.6*s,1.6*s,c[1]);for(let k=0;k<3;k++)mdC(g,x+(R()-.5)*7*s,ay-h*s+(R()-.3)*2*s,.6,'#ffffff');}}];
MD_PIC.cavepool=[60,26,30,20,(g,ax,ay,R,v)=>{mdE(g,ax,ay-4,24,8,'#2a2420');mdE(g,ax,ay-4.5,21,6.5,'#1e4a52');mdE(g,ax-6,ay-6,8,2,'rgba(160,230,240,.35)');
  for(let i=0;i<3;i++){g.strokeStyle='rgba(160,230,240,.3)';g.lineWidth=.6;g.beginPath();g.ellipse(ax+6,ay-4,2+i*3,.8+i,0,0,7);g.stroke();}
  for(let i=0;i<10;i++){const a=R()*6.28;mdE(g,ax+Math.cos(a)*23,ay-4+Math.sin(a)*7.5,2.2,1.2,R()<.5?'#3e7a32':'#544c44');}}];
MD_PIC.cavebones=[48,22,24,18,(g,ax,ay,R,v)=>{mdE(g,ax-6,ay-4,5,4,'#d8d0b8');mdC(g,ax-8,ay-5,1,'#2a2218');mdC(g,ax-5,ay-5,1,'#2a2218');
  g.strokeStyle='#d0c8b0';g.lineWidth=1.8;g.lineCap='round';for(const [x0,y0,x1,y1] of [[ax+2,ay-2,ax+16,ay-5],[ax+4,ay-6,ax+14,ay-1],[ax-16,ay-1,ax-10,ay-2]]){g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();mdC(g,x0,y0,1.6,'#d8d0b8');mdC(g,x1,y1,1.6,'#d8d0b8');}
  for(let i=0;i<5;i++)mdE(g,ax+(R()-.5)*40,ay-R()*3,1.8,1,'#4e443c');}];
MD_PIC.lantern=[36,52,18,46,(g,ax,ay,R,v)=>{mdE(g,ax,ay,10,3,'rgba(0,0,0,.35)');g.fillStyle='#4a3a2a';g.fillRect(ax-1.2,ay-40,2.4,40);g.fillRect(ax-1.2,ay-40,9,2);
  mdGlowDot(g,ax+8,ay-31,20,'rgba(255,200,110,.35)');g.fillStyle='#2a2420';g.fillRect(ax+4,ay-36,8,10);g.fillStyle='#ffd070';g.fillRect(ax+5.2,ay-34.6,5.6,7);g.fillStyle='#fff4c0';g.fillRect(ax+7,ay-32.6,2,3);
  g.fillStyle='#2a2420';g.beginPath();g.moveTo(ax+3,ay-36);g.lineTo(ax+8,ay-40);g.lineTo(ax+13,ay-36);g.fill();}];
MD_LOOK.cave={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/22;i++){const x=R()*W*T,y=R()*H*T,r=40+R()*90,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.5?'rgba(0,0,0,.22)':k<.8?'rgba(140,120,100,.1)':'rgba(60,140,60,.12)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // stone slabs and cracks in the cave floor
    for(let i=0;i<W*H/10;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;let px=x,py=y;g.strokeStyle='rgba(15,10,8,.45)';g.lineWidth=.9;g.beginPath();g.moveTo(px,py);for(let j=0;j<4;j++){px+=(R()-.5)*14;py+=(R()-.5)*7;g.lineTo(px,py);}g.stroke();
      g.strokeStyle='rgba(140,124,108,.2)';g.beginPath();g.moveTo(x,y-1);g.lineTo(x+(px-x)*.4,y+(py-y)*.4-1);g.stroke();}
    // glowing moss patches
    for(let i=0;i<W*H/18;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const n=20+Math.floor(R()*30),rad=T*(.5+R()*.9);
      mdGlowDot(g,(cx+.5)*T,(cy+.5)*T,rad*1.3,'rgba(110,220,100,.12)');
      for(let k=0;k<n;k++){const a=R()*6.283,d=Math.sqrt(R())*rad,x=(cx+.5)*T+Math.cos(a)*d,y=(cy+.5)*T+Math.sin(a)*d;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;
        g.fillStyle=k%3?'rgba(70,130,50,.6)':'rgba(110,170,70,.6)';g.beginPath();g.arc(x,y,1.4+R()*1.4,0,7);g.fill();if(R()<.12){g.fillStyle='rgba(200,255,170,.9)';g.beginPath();g.arc(x,y,.7,0,7);g.fill();}}}
    // wet sheen, drips and pebbles
    for(let i=0;i<W*H/40;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;g.fillStyle='rgba(120,180,200,.12)';g.beginPath();g.ellipse(x,y,6+R()*10,2+R()*3,0,0,7);g.fill();}
    for(let i=0;i<W*H/3;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;g.fillStyle=R()<.5?'rgba(110,98,86,.65)':'rgba(40,34,30,.6)';g.beginPath();g.ellipse(x,y,1+R()*1.6,.7+R()*.8,R()*3,0,7);g.fill();}},
  props:[['glowshrooms',4],['cavecrystal',2],['cavepool',2],['cavebones',2],['lantern',1]],density:.02,
  swap(o,r){if(o.kind==='rock'||o.kind==='crag')return r<.55?'stalagmites':'mossrock';}};

/* ---- Thornveil Jungle: giant buttressed trees hung with vines, tree ferns, bananas, broad leaves and bright flowers ---- */
function mdBigLeaf(g,x,y,a,l,w,c1,c2,split){g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c1;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.5,-w,l,0);g.quadraticCurveTo(l*.5,w,0,0);g.fill();
  g.fillStyle=c2;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.5,-w,l,0);g.quadraticCurveTo(l*.5,-w*.15,0,0);g.fill();g.strokeStyle='rgba(20,50,20,.6)';g.lineWidth=.7;g.beginPath();g.moveTo(0,0);g.lineTo(l,0);g.stroke();
  if(split){g.strokeStyle='rgba(10,30,10,.8)';g.lineWidth=1;for(let k=1;k<5;k++){const u=k/5;g.beginPath();g.moveTo(l*u,0);g.lineTo(l*u+3,(k%2?-1:1)*w*.8*Math.sin(u*Math.PI));g.stroke();}}g.restore();}
MD_PIC.kapok=[120,150,60,138,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,32);
  // buttress roots like fins
  for(const [dx,h] of [[-24,26],[-12,34],[14,32],[26,22]]){g.fillStyle='#5a4632';g.beginPath();g.moveTo(ax+dx,ay+1);g.quadraticCurveTo(ax+dx*.4,ay-h*.4,ax+(dx>0?4:-4),ay-h);g.lineTo(ax,ay-h+4);g.lineTo(ax,ay);g.closePath();g.fill();
    g.fillStyle='#7a6248';g.beginPath();g.moveTo(ax+dx,ay+1);g.quadraticCurveTo(ax+dx*.4,ay-h*.4,ax+(dx>0?4:-4),ay-h);g.lineTo(ax+(dx>0?2:-6),ay-h+2);g.quadraticCurveTo(ax+dx*.3,ay-h*.3,ax+dx-3,ay+1);g.fill();}
  mdTrunk(g,ax,ay-10,60,12,'#7a6450','#4e3e2e');
  mdCanopy(g,ax,ay-100,52,26,[['#103a1a','#1e5a28','#2e7a36','#9ad070'],['#14401e','#225e2c','#34823a','#a8d878'],['#0e361a','#1a5226','#2a7032','#90c868']][v%3],R,34);
  // lianas hanging down
  for(let i=0;i<9;i++){const x=ax-46+R()*92,top=ay-90+R()*8,len=30+R()*50;g.strokeStyle=i%2?'#3a5a22':'#4a6a2a';g.lineWidth=1.3;g.beginPath();g.moveTo(x,top);g.bezierCurveTo(x+4,top+len*.3,x-4,top+len*.6,x+(R()-.5)*6,top+len);g.stroke();
    for(let k=0;k<4;k++)mdE(g,x+(R()-.5)*4,top+len*(.2+k*.2),2.2,1.3,'#3e7a2e',R()*3);}
  for(let i=0;i<5;i++){const x=ax-40+R()*80,y=ay-96+R()*24;mdC(g,x,y,2.2,['#e8402a','#f0a020','#d83a8a'][i%3]);}},.008];
MD_PIC.banana=[80,90,40,82,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,20);
  for(const dx of [-6,6]){g.fillStyle='#6a8a3a';g.fillRect(ax+dx-3,ay-38,6,38);g.fillStyle='#8aaa4a';g.fillRect(ax+dx-3,ay-38,2.4,38);}
  for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.42+(R()-.5)*.15,l=30+R()*8;mdBigLeaf(g,ax+(i%2?6:-6),ay-36,a,l,9,'#3e8a34','#5aaa44',R()<.6);}
  // a hanging bunch with its purple flower
  g.strokeStyle='#5a6a2a';g.lineWidth=1.4;g.beginPath();g.moveTo(ax+4,ay-38);g.quadraticCurveTo(ax+12,ay-34,ax+12,ay-26);g.stroke();
  for(let k=0;k<3;k++)for(let j=0;j<4;j++)mdE(g,ax+8+j*2.4,ay-34+k*3.6,1.2,2.8,v===1?'#e8c838':'#8ab840',.3);mdE(g,ax+13,ay-20,2.6,4,'#7a2a4a');},.025];
MD_PIC.treefern=[90,104,45,94,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,22);
  g.fillStyle='#3a2a1e';g.beginPath();g.moveTo(ax-5,ay);g.lineTo(ax-4,ay-56);g.lineTo(ax+4,ay-56);g.lineTo(ax+5,ay);g.fill();
  for(let i=0;i<10;i++){g.fillStyle=i%2?'#5a4630':'#4a3a26';g.beginPath();g.ellipse(ax,ay-4-i*5.4,5,2,0,0,7);g.fill();}
  for(let i=0;i<11;i++){const a=-Math.PI+i/10*Math.PI+(R()-.5)*.15,l=34+R()*8,ex=ax+Math.cos(a)*l,ey=ay-58+Math.sin(a)*l*.45+l*.3;
    g.strokeStyle='#2e5a22';g.lineWidth=1.3;g.beginPath();g.moveTo(ax,ay-58);g.quadraticCurveTo(ax+Math.cos(a)*l*.5,ay-66+Math.sin(a)*l*.3,ex,ey);g.stroke();
    for(let k=2;k<11;k++){const u=k/11,px=ax+(ex-ax)*u,py=ay-58+(ey-ay+58)*u-Math.sin(u*Math.PI)*8;mdE(g,px,py,3.4*(1-u*.6),1,k%2?'#3e8a30':'#5aa040',a+1.3);mdE(g,px,py,3.4*(1-u*.6),1,k%2?'#4e9a38':'#3e8a30',a-1.3);}}
  mdC(g,ax,ay-58,3,'#7a5a30');},.02];
MD_PIC.monstera=[56,40,28,36,(g,ax,ay,R,v)=>{for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.5,l=18+R()*6;g.strokeStyle='#2e6a2a';g.lineWidth=1.2;const ex=ax+Math.cos(a)*l*.6,ey=ay+Math.sin(a)*l*.6;g.beginPath();g.moveTo(ax,ay);g.lineTo(ex,ey);g.stroke();
    g.save();g.translate(ex,ey);g.rotate(a);mdE(g,6,0,8,6.5,i%2?'#1e6a2a':'#2a7a32');mdE(g,5,-2,5,3,'rgba(150,220,120,.3)');g.fillStyle='rgba(30,70,30,1)';for(let k=0;k<3;k++){g.beginPath();g.ellipse(4+k*3,k%2?3:-3,1,1.6,0,0,7);g.fill();}g.restore();}}];
MD_PIC.heliconia=[44,46,22,42,(g,ax,ay,R,v)=>{for(let i=0;i<4;i++)mdBigLeaf(g,ax,ay-2,-Math.PI/2+(i-1.5)*.5,22,5,'#2e7a30','#4a9a3a',false);
  for(const dx of [-5,5]){const x=ax+dx;g.strokeStyle='#4a7a2a';g.lineWidth=1.2;g.beginPath();g.moveTo(x,ay);g.lineTo(x,ay-34);g.stroke();
    for(let k=0;k<5;k++){const y=ay-32+k*5,s=k%2?1:-1;g.fillStyle=v===1?'#f0c020':'#e83a1e';g.beginPath();g.moveTo(x,y);g.lineTo(x+s*7,y-3);g.lineTo(x+s*2,y+2);g.closePath();g.fill();g.fillStyle='#f8e040';g.fillRect(x+s*5-.5,y-3,1,1.4);}}}];
MD_PIC.bromeliad=[38,30,19,26,(g,ax,ay,R,v)=>{for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.36;g.save();g.translate(ax,ay);g.rotate(a);mdE(g,10,0,10,2.4,i%2?'#3a7a3a':'#5a9a4a');g.restore();}
  const c=['#e83a6a','#f0a020','#c83ad0'][v%3];for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.3;g.save();g.translate(ax,ay-4);g.rotate(a);mdE(g,8,0,6,2,c);g.restore();}mdC(g,ax,ay-8,2,'#f8e060');}];
MD_PIC.rafflesia=[44,24,22,20,(g,ax,ay,R,v)=>{mdE(g,ax,ay-3,18,7,'rgba(0,0,0,.25)');for(let p=0;p<5;p++){const a=p*1.257-Math.PI/2;g.save();g.translate(ax+Math.cos(a)*9,ay-4+Math.sin(a)*4);mdE(g,0,0,7,4.4,'#b8302a',a);for(let k=0;k<4;k++)mdC(g,(R()-.5)*8,(R()-.5)*4,.9,'#f0d0c0');g.restore();}
  mdE(g,ax,ay-5,6,3,'#5a1a14');mdE(g,ax,ay-5.6,4,1.8,'#2a0a08');}];
MD_PIC.junglelog=[84,34,42,28,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,34);g.fillStyle='#3a2a1e';g.beginPath();g.ellipse(ax,ay-7,34,7,-.08,0,7);g.fill();g.fillStyle='#5a4430';g.beginPath();g.ellipse(ax-1,ay-9,33,5,-.08,0,7);g.fill();
  for(let i=0;i<24;i++)mdC(g,ax-30+R()*60,ay-11+R()*3,2+R()*1.4,i%3?'#3e8a34':'#5aa040');for(let i=0;i<4;i++){const x=ax-24+R()*48;mdE(g,x,ay-14,3,1.6,'#e0a030');}
  for(let i=0;i<3;i++)mdBigLeaf(g,ax-20+i*18,ay-6,-Math.PI/2-.4+i*.4,14,4,'#2e7a30','#4a9a3a',false);}];
MD_LOOK.jungle={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/22;i++){const x=R()*W*T,y=R()*H*T,r=50+R()*90,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.6?'rgba(0,26,8,.2)':'rgba(200,240,120,.12)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // patches of dark wet soil and big fallen leaves
    for(let i=0;i<W*H/18;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const n=10+Math.floor(R()*14),rad=T*(.6+R());
      for(let k=0;k<n;k++){const a=R()*6.283,d=Math.sqrt(R())*rad,x=(cx+.5)*T+Math.cos(a)*d,y=(cy+.5)*T+Math.sin(a)*d;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;
        const c=['rgba(70,50,24,.5)','rgba(110,90,30,.5)','rgba(40,90,30,.55)','rgba(150,110,40,.5)'][k%4];g.save();g.translate(x,y);g.rotate(R()*3.14);g.fillStyle=c;g.beginPath();g.ellipse(0,0,4.5,1.8,0,0,7);g.fill();g.strokeStyle='rgba(20,20,10,.4)';g.lineWidth=.5;g.beginPath();g.moveTo(-4,0);g.lineTo(4,0);g.stroke();g.restore();}}
    // roots, puddles, petals
    for(let i=0;i<W*H/12;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const l=10+R()*16,a=R()*6.28;g.strokeStyle='rgba(60,44,26,.5)';g.lineWidth=1.6;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*l*.5+3,y+Math.sin(a)*l*.3-2,x+Math.cos(a)*l,y+Math.sin(a)*l*.5);g.stroke();}
    for(let i=0;i<W*H/50;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;g.fillStyle='rgba(40,80,70,.55)';g.beginPath();g.ellipse(x,y,5+R()*7,2+R()*3,0,0,7);g.fill();g.fillStyle='rgba(180,230,220,.3)';g.beginPath();g.ellipse(x-2,y-1,2.4,.8,0,0,7);g.fill();}
    for(let i=0;i<W*H/3;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.08){g.fillStyle=['#e8402a','#f0a020','#d83a8a','#f4f0f0'][Math.floor(R()*4)];g.beginPath();g.ellipse(x,y,1.5,1,R()*3,0,7);g.fill();}
      else{const l=4+R()*8;g.strokeStyle=R()<.5?'rgba(10,40,10,.25)':'rgba(150,220,110,.2)';g.lineWidth=1.1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+(R()-.5)*4,y-l*.6,x+(R()-.5)*5,y-l);g.stroke();}}},
  props:[['monstera',5],['heliconia',3],['bromeliad',3],['rafflesia',1],['junglelog',1]],density:.028,wet:['monstera','heliconia'],
  swap(o,r){if(o.kind==='jungletree'||o.kind==='tree')return r<.42?'kapok':r<.72?'banana':'treefern';}};

/* ---- Rustvein Quarry: cut stone faces, ore-streaked boulders, rails, carts and tools ---- */
MD_PIC.cutblock=[72,62,36,54,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,28);const col=['#a8967e','#9c8a74','#b2a088'][v%3];
  // a squared-off block of quarried stone, with drill marks, sitting on wedges
  const blk=(x,y,w,h,d)=>{mdPoly(g,[[x-w,y],[x+w*.2,y+d*.4],[x+w*.2,y+d*.4-h],[x-w,y-h]],mdShade(col,.9));mdPoly(g,[[x+w*.2,y+d*.4],[x+w,y-d*.2],[x+w,y-d*.2-h],[x+w*.2,y+d*.4-h]],mdShade(col,.65));
    mdPoly(g,[[x-w,y-h],[x+w*.2,y+d*.4-h],[x+w,y-d*.2-h],[x-w*.2,y-d*.6-h]],mdShade(col,1.18));
    g.strokeStyle='rgba(50,40,30,.5)';g.lineWidth=.8;for(let k=0;k<5;k++){const xx=x-w+4+k*(w*1.2-6)/4;g.beginPath();g.moveTo(xx,y-h+2+(xx-x+w)*d*.4/(w*1.2));g.lineTo(xx,y-h*.4+(xx-x+w)*d*.4/(w*1.2));g.stroke();}};
  if(v===1){blk(ax-6,ay-2,14,14,10);blk(ax+10,ay,12,12,8);blk(ax+1,ay-16,12,11,8);}else blk(ax,ay,22,24-v*4,14);
  for(let i=0;i<10;i++)mdE(g,ax+(R()-.5)*54,ay+(R()-.3)*4,1.6+R()*2,1+R(),mdShade(col,.7+R()*.5));}];
MD_PIC.orerock=[68,54,34,46,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,24);const col=['#6a5a4a','#5e5044','#76644e'][v%3];mdBoulder(g,ax,ay,22,22-v*2,col,R,{lichen:0,cracks:1});
  // rusty orange veins and a few glints of ore
  for(let i=0;i<4;i++){let x=ax-18+R()*12,y=ay-6-R()*14;g.strokeStyle=i%2?'rgba(200,100,42,.85)':'rgba(224,138,58,.8)';g.lineWidth=1.1;g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){x+=4+R()*5;y+=(R()-.5)*6;g.lineTo(x,y);}g.stroke();}
  for(let i=0;i<6;i++){const x=ax+(R()-.5)*30,y=ay-4-R()*18;mdC(g,x,y,1.6,'#f0a050');mdC(g,x-.4,y-.4,.6,'#fff0c0');}
  for(let i=0;i<6;i++)mdE(g,ax+(R()-.5)*50,ay+(R()-.3)*3,1.6+R()*2,1+R(),R()<.4?'#a8582a':mdShade(col,.8+R()*.4));}];
MD_PIC.minecart=[76,40,38,34,(g,ax,ay,R,v)=>{
  // a short length of track with a rusty cart full of ore
  g.strokeStyle='#5a4028';g.lineWidth=3;for(let i=0;i<6;i++){const x=ax-30+i*12;g.beginPath();g.moveTo(x-2,ay-1+i*.0);g.lineTo(x+4,ay+3);g.stroke();}
  g.strokeStyle='#7a6a5a';g.lineWidth=1.6;g.beginPath();g.moveTo(ax-36,ay-3);g.lineTo(ax+36,ay-3);g.moveTo(ax-34,ay+2);g.lineTo(ax+38,ay+2);g.stroke();
  if(v!==2){const cx=ax+(v-.5)*10;g.fillStyle='#6a3a1e';g.beginPath();g.moveTo(cx-15,ay-22);g.lineTo(cx+15,ay-22);g.lineTo(cx+12,ay-6);g.lineTo(cx-12,ay-6);g.closePath();g.fill();
    g.fillStyle='#8a4a24';g.fillRect(cx-15,ay-22,30,3);g.strokeStyle='#4a2a14';g.lineWidth=1;g.beginPath();g.moveTo(cx-13,ay-14);g.lineTo(cx+13,ay-14);g.stroke();
    for(let k=0;k<4;k++)mdC(g,cx-10+k*6.6,ay-24-(k%2)*2,3.4,k%2?'#76644e':'#5e5044');for(let k=0;k<3;k++)mdC(g,cx-6+k*6,ay-26,1.2,'#e08a3a');
    for(const dx of [-8,8]){mdC(g,cx+dx,ay-5,3.4,'#2a2420');mdC(g,cx+dx,ay-5,1.2,'#6a6058');}}}];
MD_PIC.barrow=[50,32,25,28,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,18);g.strokeStyle='#5a3a22';g.lineWidth=2;g.beginPath();g.moveTo(ax-4,ay-10);g.lineTo(ax+20,ay-4);g.stroke();
  g.fillStyle='#6a5a4a';g.beginPath();g.moveTo(ax-16,ay-18);g.lineTo(ax+6,ay-16);g.lineTo(ax+2,ay-6);g.lineTo(ax-12,ay-7);g.closePath();g.fill();for(let k=0;k<4;k++)mdC(g,ax-12+k*5,ay-18,2.6,'#8a7a68');
  mdC(g,ax-12,ay-4,4,'#2a2420');mdC(g,ax-12,ay-4,1.4,'#6a6058');
  // a pickaxe leaning on it
  g.strokeStyle='#7a5a36';g.lineWidth=1.8;g.beginPath();g.moveTo(ax+10,ay);g.lineTo(ax+16,ay-22);g.stroke();g.strokeStyle='#8a8e92';g.lineWidth=2.4;g.beginPath();g.moveTo(ax+8,ay-22);g.quadraticCurveTo(ax+16,ay-26,ax+24,ay-20);g.stroke();}];
MD_PIC.scaffold=[70,84,35,76,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,26);g.strokeStyle='#6a4a2a';g.lineWidth=3;for(const x of [ax-24,ax+24]){g.beginPath();g.moveTo(x,ay);g.lineTo(x+(x<ax?6:-6),ay-64);g.stroke();}
  g.lineWidth=2.4;g.beginPath();g.moveTo(ax-22,ay-60);g.lineTo(ax+22,ay-60);g.moveTo(ax-24,ay-30);g.lineTo(ax+24,ay-30);g.moveTo(ax-24,ay-4);g.lineTo(ax+22,ay-58);g.stroke();
  g.fillStyle='#8a6a42';g.fillRect(ax-24,ay-33,48,4);
  // a pulley with rope and a hanging bucket
  g.strokeStyle='#5a4028';g.lineWidth=2.6;g.beginPath();g.moveTo(ax,ay-60);g.lineTo(ax+18,ay-72);g.stroke();mdC(g,ax+18,ay-72,3,'#3a2a1a');
  g.strokeStyle='#c8b080';g.lineWidth=.8;g.beginPath();g.moveTo(ax+20,ay-71);g.lineTo(ax+20,ay-44);g.stroke();g.fillStyle='#5a4a3a';g.beginPath();g.moveTo(ax+15,ay-44);g.lineTo(ax+25,ay-44);g.lineTo(ax+23,ay-36);g.lineTo(ax+17,ay-36);g.fill();}];
MD_PIC.rustbarrels=[46,36,23,30,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,16);for(const [dx,dy] of v===1?[[-6,0],[7,1]]:[[0,0]]){const x=ax+dx,y=ay+dy;g.fillStyle='#7a4a2a';g.fillRect(x-7,y-20,14,20);g.fillStyle='#9a5a30';g.fillRect(x-7,y-20,5,20);
    g.fillStyle='#4a2a14';g.fillRect(x-7,y-16,14,1.6);g.fillRect(x-7,y-6,14,1.6);mdE(g,x,y-20,7,2.2,'#5a3a20');for(let k=0;k<3;k++)mdE(g,x+(R()-.5)*10,y-6-R()*12,1.6,2.6,'rgba(200,110,40,.6)');}
  for(let i=0;i<6;i++)mdE(g,ax+(R()-.5)*36,ay+R()*2,1.6+R()*1.6,1+R(),'#76644e');}];
MD_PIC.rubble=MD_PIC.scree;
MD_LOOK.quarry={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/24;i++){const x=R()*W*T,y=R()*H*T,r=60+R()*100,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.4?'rgba(240,220,190,.12)':k<.75?'rgba(40,30,20,.16)':'rgba(190,90,40,.16)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // rust stains where the ore water runs off
    for(let i=0;i<W*H/26;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x=(cx+.5)*T,y=(cy+.5)*T,r=10+R()*18,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(190,90,30,.32)');gr.addColorStop(1,'rgba(190,90,30,0)');g.fillStyle=gr;g.fillRect(x-r,y-r*.6,r*2,r*1.2);}
    // cart ruts and smooth cut stone floor
    for(let i=0;i<W*H/40;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x=(cx+.5)*T,y=(cy+.5)*T,l=T*(1.2+R()*2);g.strokeStyle='rgba(60,46,34,.4)';g.lineWidth=1.6;for(const o of [0,5]){g.beginPath();g.moveTo(x-l/2,y+o);g.quadraticCurveTo(x,y+o-4,x+l/2,y+o+2);g.stroke();}}
    for(let i=0;i<W*H/22;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x=(cx+R())*T,y=(cy+R())*T,w=10+R()*16,h=6+R()*8;
      g.fillStyle='rgba(170,156,140,.45)';g.fillRect(x,y,w,h);g.strokeStyle='rgba(60,50,40,.4)';g.lineWidth=.7;g.strokeRect(x,y,w,h);g.beginPath();for(let k=1;k<3;k++){g.moveTo(x+w*k/3,y);g.lineTo(x+w*k/3,y+h);}g.stroke();}
    // gravel, chips and dust
    for(let i=0;i<W*H*.7;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      g.fillStyle=k<.35?'rgba(70,58,46,.55)':k<.7?'rgba(170,154,136,.55)':k<.78?'rgba(200,110,50,.6)':'rgba(120,104,88,.5)';g.beginPath();g.ellipse(x,y,.8+R()*1.6,.6+R()*.9,R()*3,0,7);g.fill();}},
  props:[['minecart',2],['barrow',2],['rustbarrels',2],['rubble',4],['scaffold',1]],density:.018,
  swap(o,r){if(o.kind==='rock'||o.kind==='crag')return r<.5?'cutblock':'orerock';if(o.kind==='cactus')return 'orerock';}};

/* ---- Ashfall Barrens: black basalt and cinder under drifting ash, with ember-lit cracks and sulphur vents ---- */
MD_PIC.basaltspire=[76,110,38,100,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,24);const col=['#3e3a38','#45403c','#363230'][v%3],h=66+v*8,w=19;
  // jagged columns of basalt, the tallest in the middle
  const cols=[[-w*.65,h*.62,w*.42],[w*.62,h*.7,w*.42],[0,h,w*.5],[-w*.2,h*.45,w*.4]];
  for(const [dx,hh,ww] of cols){const x=ax+dx;mdPoly(g,[[x-ww,ay],[x-ww,ay-hh*.9],[x-ww*.3,ay-hh],[x+ww*.5,ay-hh*.94],[x+ww,ay-hh*.85],[x+ww,ay]],mdShade(col,.7));
    mdPoly(g,[[x-ww,ay],[x-ww,ay-hh*.9],[x-ww*.3,ay-hh],[x-ww*.1,ay]],col);mdPoly(g,[[x-ww,ay-hh*.9],[x-ww*.3,ay-hh],[x+ww*.5,ay-hh*.94],[x,ay-hh*.9]],mdShade(col,1.35));
    g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=.8;for(let k=1;k<3;k++){const y=ay-hh*k/3+(R()-.5)*6;g.beginPath();g.moveTo(x-ww,y);g.lineTo(x-ww*.2,y+(R()-.5)*3);g.lineTo(x+ww,y-2+(R()-.5)*4);g.stroke();}}
  // glowing cracks
  for(let i=0;i<1+(v%2);i++){let x=ax+(R()-.5)*w,y=ay-4-R()*h*.3;g.strokeStyle='rgba(255,120,40,.8)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){x+=(R()-.5)*9;y-=3+R()*5;g.lineTo(x,y);}g.stroke();mdGlowDot(g,x,y,6,'rgba(255,120,40,.3)');}
  // ash settled on the ledges
  for(let i=0;i<6;i++)mdE(g,ax+(R()-.5)*w*1.6,ay-h*(.4+R()*.5),3,1.2,'rgba(200,196,190,.7)');
  for(let i=0;i<12;i++)mdE(g,ax+(R()-.5)*w*2.6,ay-R()*3,1.6+R()*2,1+R(),R()<.2?'#6a3a2a':mdShade(col,.7+R()*.5));}];
MD_PIC.volcbomb=[64,46,32,40,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,22);const col=['#3a3634','#423c38','#34302e'][v%3];mdBoulder(g,ax,ay,20,18-v*2,col,R,{lichen:0,cracks:0});
  // a crust split open showing the hot core, and grey ash on top
  for(let i=0;i<3;i++){let x=ax-12+R()*20,y=ay-4-R()*10;g.strokeStyle='rgba(255,110,30,.9)';g.lineWidth=1.3;g.beginPath();g.moveTo(x,y);for(let k=0;k<3;k++){x+=3+R()*4;y+=(R()-.5)*5;g.lineTo(x,y);}g.stroke();mdGlowDot(g,x-4,y,7,'rgba(255,120,40,.25)');}
  mdE(g,ax-3,ay-15+v,12,3.4,'rgba(196,190,184,.75)');mdE(g,ax-6,ay-16+v,6,1.6,'rgba(230,226,220,.6)');
  for(let i=0;i<8;i++)mdE(g,ax+(R()-.5)*44,ay+(R()-.3)*3,1.4+R()*1.8,1+R()*.8,'#2e2a28');}];
MD_PIC.charredtree=[70,96,35,88,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,16);g.lineCap='round';
  const br=(x,y,a,l,w,d)=>{if(d>3||l<5)return;const ex=x+Math.cos(a)*l,ey=y+Math.sin(a)*l;g.strokeStyle='#1e1a18';g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(ex,ey);g.stroke();
    g.strokeStyle='#3a3230';g.lineWidth=w*.35;g.beginPath();g.moveTo(x-w*.2,y);g.lineTo(ex-w*.2,ey);g.stroke();br(ex,ey,a-.6-R()*.3,l*.62,w*.6,d+1);if(R()<.7)br(ex,ey,a+.5+R()*.3,l*.58,w*.55,d+1);};
  br(ax,ay,-Math.PI/2+(R()-.5)*.25,36,7,0);for(let i=0;i<3;i++){const y=ay-6-R()*26;g.fillStyle='rgba(255,110,30,.8)';g.fillRect(ax-2+R()*3,y,1.2,3);}
  mdE(g,ax,ay,10,3,'rgba(200,196,190,.6)');},.004];
MD_PIC.fumarole=[50,64,25,58,(g,ax,ay,R,v)=>{mdE(g,ax,ay-3,16,6,'#3a3634');mdE(g,ax,ay-4,13,4.6,'#d8c040');mdE(g,ax,ay-4,8,2.8,'#a89020');mdE(g,ax,ay-4.4,4,1.4,'#2a1a10');
  for(let i=0;i<10;i++){const a=R()*6.28;mdE(g,ax+Math.cos(a)*15,ay-3+Math.sin(a)*5.5,2.4,1.4,R()<.5?'#e8d050':'#4a4440');}
  // a column of steam
  for(let i=0;i<9;i++){const y=ay-8-i*5.4,x=ax+Math.sin(i*.9+v)*3*(i/9)+i*.6,r=4+i*1.2,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(235,235,230,${.42-i*.035})`);gr.addColorStop(1,'rgba(235,235,230,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}}];
MD_PIC.ashdrift=[60,22,30,18,(g,ax,ay,R,v)=>{g.fillStyle='#8a8480';g.beginPath();g.moveTo(ax-26,ay);g.quadraticCurveTo(ax-4,ay-13,ax+26,ay);g.closePath();g.fill();g.fillStyle='#a8a29c';g.beginPath();g.moveTo(ax-22,ay-1);g.quadraticCurveTo(ax-6,ay-12,ax+6,ay-4);g.closePath();g.fill();
  g.strokeStyle='rgba(60,56,52,.4)';g.lineWidth=.6;for(let i=0;i<4;i++){g.beginPath();g.moveTo(ax-16+i*8,ay-2);g.quadraticCurveTo(ax-12+i*8,ay-5,ax-8+i*8,ay-2);g.stroke();}
  if(v===1)for(let i=0;i<3;i++)mdE(g,ax+(R()-.5)*30,ay-2,2,1,'#2e2a28');}];
MD_PIC.ashbones=[50,24,25,20,(g,ax,ay,R,v)=>{mdE(g,ax,ay-1,20,4,'rgba(150,146,140,.5)');g.strokeStyle='#4a4440';g.lineWidth=2;g.lineCap='round';for(let i=0;i<5;i++){const x=ax-6+i*4.4;g.beginPath();g.arc(x,ay,7,Math.PI*1.12,Math.PI*1.75);g.stroke();}
  mdE(g,ax-14,ay-4,5,4,'#5a524c');mdC(g,ax-15,ay-5,1.2,'#1a1614');mdC(g,ax-12,ay-5,1.2,'#1a1614');for(let i=0;i<6;i++)mdE(g,ax+(R()-.5)*40,ay-R()*3,2.4,1,'rgba(190,186,180,.8)');}];
MD_LOOK.barrens={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/22;i++){const x=R()*W*T,y=R()*H*T,r=60+R()*100,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.45?'rgba(220,216,210,.14)':k<.85?'rgba(10,8,8,.22)':'rgba(120,60,30,.14)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // cracks in the crust, some glowing from below
    for(let i=0;i<W*H/12;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const hot=R()<.22;let px=x,py=y;
      if(hot)mdGlowDot(g,x,y,14,'rgba(255,100,30,.16)');g.strokeStyle=hot?'rgba(255,120,40,.75)':'rgba(20,16,14,.55)';g.lineWidth=hot?1.1:.9;g.beginPath();g.moveTo(px,py);for(let j=0;j<4;j++){px+=(R()-.5)*14;py+=(R()-.5)*7;g.lineTo(px,py);}g.stroke();}
    // pale ash drifts streaked by the wind, and sulphur crusts
    for(let i=0;i<W*H*.8;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const l=8+R()*14;g.strokeStyle=R()<.6?'rgba(210,206,200,.22)':'rgba(30,26,24,.2)';g.lineWidth=1.2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.5,y-1.5,x+l,y);g.stroke();}
    for(let i=0;i<W*H/40;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x=(cx+.5)*T,y=(cy+.5)*T;
      for(let k=0;k<14;k++){g.fillStyle=k%2?'rgba(230,200,60,.55)':'rgba(200,170,40,.5)';g.beginPath();g.ellipse(x+(R()-.5)*20,y+(R()-.5)*10,1.6+R()*2,1+R(),0,0,7);g.fill();}}
    // cinders
    for(let i=0;i<W*H/2.5;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();g.fillStyle=k<.5?'rgba(30,26,24,.7)':k<.95?'rgba(110,100,96,.6)':'rgba(255,120,40,.9)';g.beginPath();g.ellipse(x,y,.8+R()*1.4,.6+R()*.8,R()*3,0,7);g.fill();}},
  props:[['ashdrift',4],['charredtree',2],['fumarole',2],['ashbones',1],['volcbomb',2]],density:.018,wet:['fumarole','volcbomb'],
  swap(o,r){if(o.kind==='crag')return 'basaltspire';if(o.kind==='rock')return 'volcbomb';if(o.kind==='tree')return 'charredtree';}};

/* ---- Tidewater Isle: a sunny island of coconut palms, white sand, shells, driftwood and tide pools ---- */
MD_PIC.coconut=[100,136,50,126,(g,ax,ay,R,v)=>{mdE(g,ax+14,ay,26,6,'rgba(120,90,40,.22)');const lean=[14,-12,6][v%3];
  for(let i=0;i<16;i++){const u=i/16,x=ax+lean*u*u*1.4,y=ay-u*92;mdE(g,x,y,5.2-u*1.4,3,i%2?'#9a7a50':'#8a6a44');g.strokeStyle='rgba(70,50,30,.55)';g.lineWidth=.8;g.beginPath();g.moveTo(x-5+u,y+1);g.lineTo(x+5-u,y+1);g.stroke();}
  const tx=ax+lean*1.4,ty=ay-94;
  for(let i=0;i<10;i++){const a=-Math.PI+i/9*Math.PI+(R()-.5)*.2,l=34+R()*10,ex=tx+Math.cos(a)*l,ey=ty+Math.sin(a)*l*.45+l*.4;
    g.strokeStyle='#3a7a2a';g.lineWidth=1.6;g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(tx+Math.cos(a)*l*.6,ty+Math.sin(a)*l*.45-10,ex,ey);g.stroke();
    for(let k=2;k<11;k++){const u=k/11,px=tx+(ex-tx)*u,py=ty+(ey-ty)*u-Math.sin(u*Math.PI)*10;g.strokeStyle=k%2?'#5aaa3a':'#46962e';g.lineWidth=1.1;g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(a+1.4)*7*(1-u*.5),py+6);g.moveTo(px,py);g.lineTo(px+Math.cos(a-1.4)*7*(1-u*.5),py+6);g.stroke();}}
  for(const [dx,dy] of [[-3,4],[3,5],[0,7]]){mdC(g,tx+dx,ty+dy,3,'#6a4a22');mdC(g,tx+dx-.8,ty+dy-.8,1,'#a88050');}
  mdC(g,ax+6,ay-1,3,'#6a4a22');},.014];
MD_PIC.seagrape=[84,96,42,88,(g,ax,ay,R,v)=>{mdE(g,ax,ay,24,6,'rgba(120,90,40,.22)');mdTrunk(g,ax,ay,26,8,'#8a7458','#5a4a36');
  // round leathery leaves and hanging grape bunches
  for(let i=0;i<34;i++){const a=R()*6.28,d=Math.sqrt(R()),x=ax+Math.cos(a)*30*d,y=ay-48+Math.sin(a)*20*d;mdE(g,x+1,y+1,5,4.4,'#1e5a2a');mdE(g,x,y,4.6,4,(y<ay-52)?'#4aa04a':'#2f8a3a');g.strokeStyle='rgba(200,60,60,.5)';g.lineWidth=.5;g.beginPath();g.moveTo(x,y-3);g.lineTo(x,y+3);g.stroke();}
  for(let i=0;i<4;i++){const x=ax-18+R()*36,y=ay-36+R()*8;for(let k=0;k<5;k++)mdC(g,x+(k%2)*1.6,y+k*1.6,1.2,'#6a2a6a');}},.016];
MD_PIC.frangipani=[64,70,32,64,(g,ax,ay,R,v)=>{mdE(g,ax,ay,18,5,'rgba(120,90,40,.22)');g.strokeStyle='#8a7a6a';g.lineWidth=4;g.lineCap='round';
  for(const [x1,y1] of [[-16,-38],[14,-42],[0,-46]]){g.beginPath();g.moveTo(ax,ay);g.quadraticCurveTo(ax+x1*.3,ay-24,ax+x1,ay+y1);g.stroke();}
  for(const [x1,y1] of [[-16,-38],[14,-42],[0,-46]]){for(let i=0;i<5;i++)mdE(g,ax+x1+(i-2)*4,ay+y1-3+Math.abs(i-2),5,2,'#2e7a34',(i-2)*.5);
    for(let k=0;k<4;k++){const x=ax+x1+(R()-.5)*10,y=ay+y1-6-R()*4;for(let p=0;p<5;p++){const a=p*1.257;mdE(g,x+Math.cos(a)*2,y+Math.sin(a)*1.6,2,1.1,v===1?'#f8a0b8':'#fbf6ee',a);}mdC(g,x,y,1,'#f0c030');}}},.02];
MD_PIC.driftwood=[72,26,36,20,(g,ax,ay,R,v)=>{mdE(g,ax,ay,28,4,'rgba(120,90,40,.2)');g.strokeStyle='#b8ac98';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(ax-28,ay-4);g.quadraticCurveTo(ax,ay-8,ax+26,ay-3);g.stroke();
  g.strokeStyle='#d8ccb8';g.lineWidth=2.4;g.beginPath();g.moveTo(ax-26,ay-6);g.quadraticCurveTo(ax,ay-10,ax+24,ay-5);g.stroke();g.strokeStyle='#a89c88';g.lineWidth=2.6;g.beginPath();g.moveTo(ax+8,ay-6);g.lineTo(ax+18,ay-14);g.moveTo(ax-14,ay-6);g.lineTo(ax-22,ay-12);g.stroke();
  g.strokeStyle='rgba(60,110,50,.8)';g.lineWidth=1;for(let i=0;i<3;i++){g.beginPath();g.moveTo(ax-10+i*8,ay-4);g.quadraticCurveTo(ax-8+i*8,ay,ax-12+i*8,ay+2);g.stroke();}}];
MD_PIC.shells=[44,20,22,16,(g,ax,ay,R,v)=>{for(let i=0;i<5;i++){const x=ax+(R()-.5)*34,y=ay-2+(R()-.5)*4,k=Math.floor(R()*3);
    if(k===0){g.fillStyle='#f4d8c4';g.beginPath();g.arc(x,y,3,Math.PI,0);g.lineTo(x,y+1.4);g.closePath();g.fill();g.strokeStyle='#d8a888';g.lineWidth=.5;for(let r=0;r<4;r++){g.beginPath();g.moveTo(x,y+1);g.lineTo(x-3+r*2,y-2.4+Math.abs(r-1.5)*.5);g.stroke();}}
    else if(k===1){g.strokeStyle='#e8d0b0';g.lineWidth=1.6;g.beginPath();for(let a=0;a<12;a+=.4){const r=.3*a;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r*.7);}g.stroke();}
    else{g.fillStyle='#e86a3a';g.beginPath();for(let p=0;p<10;p++){const a=p*Math.PI/5-Math.PI/2,r=p%2?1.4:4;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r*.7);}g.closePath();g.fill();}}}];
MD_PIC.coral=[44,30,22,26,(g,ax,ay,R,v)=>{const c=[['#f07a8a','#ffb0b8'],['#f0a040','#ffd090'],['#b070d0','#e0b0f0']][v%3];for(let i=0;i<6;i++){const x=ax+(R()-.5)*24;let px=x,py=ay;g.strokeStyle=c[0];g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.moveTo(px,py);for(let k=0;k<3;k++){px+=(R()-.5)*7;py-=5+R()*3;g.lineTo(px,py);}g.stroke();mdC(g,px,py,1.8,c[1]);}
  mdE(g,ax,ay,16,3,'rgba(200,180,140,.6)');}];
MD_PIC.rowboat=[80,36,40,30,(g,ax,ay,R,v)=>{mdE(g,ax,ay,32,6,'rgba(120,90,40,.25)');g.fillStyle='#6a4a2e';g.beginPath();g.moveTo(ax-32,ay-14);g.quadraticCurveTo(ax-24,ay,ax,ay);g.quadraticCurveTo(ax+26,ay,ax+32,ay-14);g.closePath();g.fill();
  g.fillStyle=v===1?'#3a6aa0':'#c8402a';g.fillRect(ax-30,ay-14,62,3);g.fillStyle='#8a6440';g.beginPath();g.ellipse(ax,ay-14,30,4,0,0,7);g.fill();g.fillStyle='#4a3420';g.beginPath();g.ellipse(ax,ay-13.4,26,2.6,0,0,7);g.fill();
  g.fillStyle='#9a7448';g.fillRect(ax-6,ay-15,12,2);g.strokeStyle='#8a6a42';g.lineWidth=1.8;g.beginPath();g.moveTo(ax-4,ay-14);g.lineTo(ax+24,ay+2);g.stroke();mdE(g,ax+25,ay+2,3,1.6,'#8a6a42');}];
MD_PIC.tidepool=[54,24,27,18,(g,ax,ay,R,v)=>{for(let i=0;i<9;i++){const a=i/9*6.28;mdE(g,ax+Math.cos(a)*20,ay-3+Math.sin(a)*6.5,4,2.4,'#8a8278');}mdE(g,ax,ay-3.4,18,5.6,'#3aa0b8');mdE(g,ax-5,ay-5,7,1.6,'rgba(220,250,255,.55)');
  mdC(g,ax+6,ay-3,1.6,'#e86a3a');for(let i=0;i<3;i++)mdE(g,ax-8+i*5,ay-2,1.4,.8,'#2a7a3a');}];
MD_LOOK.isle={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/26;i++){const x=R()*W*T,y=R()*H*T,r=60+R()*110,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.6?'rgba(255,255,240,.18)':'rgba(160,130,70,.12)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // wet dark sand and a line of foam and seaweed along every shore
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(at(x,y)!==0)continue;let wet=0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(at(x+dx,y+dy)===3)wet++;if(!wet)continue;
      const cx=(x+.5)*T,cy=(y+.5)*T,gr=g.createRadialGradient(cx,cy,0,cx,cy,T*.9);gr.addColorStop(0,'rgba(150,120,70,.3)');gr.addColorStop(1,'rgba(150,120,70,0)');g.fillStyle=gr;g.fillRect(cx-T,cy-T,T*2,T*2);
      for(let k=0;k<5;k++){const px=x*T+R()*T,py=y*T+R()*T;g.strokeStyle=R()<.5?'rgba(255,255,255,.55)':'rgba(60,110,50,.6)';g.lineWidth=1;g.beginPath();g.moveTo(px,py);g.quadraticCurveTo(px+3,py-2,px+7,py);g.stroke();}}
    // wind ripples, footprints of crabs, tiny shells
    for(let i=0;i<W*H*.6;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.6){const l=6+R()*10;g.strokeStyle='rgba(180,150,90,.22)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.5,y-2,x+l,y);g.stroke();}
      else if(k<.7){g.fillStyle='rgba(140,110,60,.4)';for(let s=0;s<4;s++){g.beginPath();g.arc(x+s*3,y+(s%2)*1.6,.6,0,7);g.fill();}}
      else if(k<.82){g.fillStyle=['#f4d8c4','#fbf6ee','#e8b8a0'][Math.floor(R()*3)];g.beginPath();g.ellipse(x,y,1.3,.9,R()*3,0,7);g.fill();}
      else if(k<.86){g.fillStyle='rgba(60,140,60,.5)';g.beginPath();g.ellipse(x,y,2.4,1,R()*3,0,7);g.fill();}}},
  props:[['shells',5],['driftwood',2],['coral',2],['tidepool',2],['rowboat',1]],density:.02,wet:['shells','coral','driftwood'],
  swap(o,r){if(o.kind==='tree'||o.kind==='palm')return r<.6?'coconut':r<.82?'seagrape':'frangipani';if(o.kind==='rock')return 'crgboulder';}};

/* ---- Crystal Steppe: violet grass and singing crystals, faceted and lit from within ---- */
const MD_XTAL=[['#5a3a9a','#8a6ad0','#c8b0f8','#f4ecff'],['#7a3a8a','#c06ad0','#f0b0f0','#fff0ff'],['#3a5a9a','#6a9ad8','#b8d8f8','#f4fbff']];
function mdShard(g,x,y,h,w,a,c,R){g.save();g.translate(x,y);g.rotate(a);
  g.fillStyle=c[0];g.beginPath();g.moveTo(-w,0);g.lineTo(-w,-h*.78);g.lineTo(0,-h);g.lineTo(w,-h*.78);g.lineTo(w,0);g.closePath();g.fill();
  g.fillStyle=c[1];g.beginPath();g.moveTo(-w,0);g.lineTo(-w,-h*.78);g.lineTo(0,-h);g.lineTo(-w*.1,0);g.closePath();g.fill();
  g.fillStyle=c[2];g.beginPath();g.moveTo(-w*.75,-h*.2);g.lineTo(-w*.75,-h*.72);g.lineTo(-w*.25,-h*.86);g.lineTo(-w*.35,-h*.25);g.closePath();g.fill();
  g.fillStyle=c[3];g.fillRect(-w*.62,-h*.7,w*.16,h*.42);
  g.strokeStyle='rgba(40,20,80,.35)';g.lineWidth=.7;g.beginPath();g.moveTo(0,-h);g.lineTo(-w*.1,0);g.stroke();g.restore();}
MD_PIC.xtalcluster=[80,104,40,94,(g,ax,ay,R,v)=>{mdE(g,ax,ay,26,7,'rgba(60,40,90,.28)');const c=MD_XTAL[v%3];
  mdGlowDot(g,ax,ay-34,40,c[1].replace('#','')&&'rgba(190,160,255,.22)');
  const set=[[-16,34,5,-.42],[15,40,5.5,.38],[-6,62,7,-.1],[7,50,6,.16],[-24,20,4,-.7],[24,22,4,.7],[0,26,5,.02]];
  for(const [dx,h,w,a] of set)mdShard(g,ax+dx,ay-2,h*(.9+R()*.2),w,a,c,R);
  // the rocky bed they grow from, and fallen splinters
  for(let i=0;i<10;i++)mdE(g,ax+(R()-.5)*44,ay-1+R()*3,3+R()*3,2+R(),R()<.5?'#6a6280':'#857c9c');
  for(let i=0;i<5;i++){const x=ax+(R()-.5)*56,y=ay+(R()-.3)*4;mdShard(g,x,y,6+R()*4,1.6,(R()-.5)*1.6,c,R);}
  for(let i=0;i<6;i++){const x=ax+(R()-.5)*40,y=ay-10-R()*50;g.fillStyle='#ffffff';g.fillRect(x-.4,y-2,.8,4);g.fillRect(x-2,y-.4,4,.8);}}];
MD_PIC.geode=[64,44,32,38,(g,ax,ay,R,v)=>{mdE(g,ax,ay,24,6,'rgba(60,40,90,.28)');const c=MD_XTAL[(v+1)%3];
  mdBoulder(g,ax,ay,22,20,'#6e6680',R,{lichen:0,cracks:1});
  // split open: a hollow lined with tiny crystals
  mdE(g,ax+2,ay-10,13,9,'#2a1e40');for(let i=0;i<40;i++){const a=R()*6.28,d=.55+R()*.45,x=ax+2+Math.cos(a)*12*d,y=ay-10+Math.sin(a)*8*d;mdShard(g,x,y,3+R()*3,1.2,Math.atan2(ay-10-y,ax+2-x)-Math.PI/2*-1+Math.PI,c,R);}
  mdGlowDot(g,ax+2,ay-10,12,'rgba(220,180,255,.35)');mdE(g,ax+2,ay-10,13,9,'rgba(0,0,0,0)');}];
MD_PIC.singingspire=[60,128,30,118,(g,ax,ay,R,v)=>{mdE(g,ax,ay,20,6,'rgba(60,40,90,.3)');const c=MD_XTAL[v%3];
  mdGlowDot(g,ax,ay-70,28,'rgba(200,170,255,.22)');mdShard(g,ax,ay-2,96,8,0,c,R);mdShard(g,ax-10,ay,40,5,-.25,c,R);mdShard(g,ax+11,ay,34,5,.28,c,R);
  // shards floating around the tip, and rings of sound
  for(let i=0;i<4;i++){const a=i*1.57+v,x=ax+Math.cos(a)*16,y=ay-104+Math.sin(a)*6;mdShard(g,x,y,8,2.4,(R()-.5)*.6,c,R);}
  g.strokeStyle='rgba(240,220,255,.45)';g.lineWidth=1;for(let i=0;i<3;i++){g.beginPath();g.ellipse(ax,ay-80,10+i*7,3+i*2,0,0,7);g.stroke();}},.004];
MD_PIC.violetgrass=[44,30,22,26,(g,ax,ay,R,v)=>{for(let i=0;i<18;i++){const x=ax+(R()-.5)*32,h=10+R()*12,l=(R()-.3)*6;g.strokeStyle=['#7a5ab8','#9a7ad0','#b8a0e0','#5a4a90'][i%4];g.lineWidth=1.2;g.beginPath();g.moveTo(x,ay);g.quadraticCurveTo(x+l*.3,ay-h*.6,x+l,ay-h);g.stroke();
    if(i%4===0){mdC(g,x+l,ay-h,1.4,'#e8d8ff');}}}];
MD_PIC.xtalsprouts=[40,26,20,22,(g,ax,ay,R,v)=>{const c=MD_XTAL[v%3];for(let i=0;i<5;i++)mdShard(g,ax+(i-2)*6+(R()-.5)*3,ay,8+R()*8,2.2,(i-2)*.2,c,R);mdGlowDot(g,ax,ay-6,14,'rgba(200,170,255,.2)');}];
MD_PIC.starbells=[38,26,19,22,(g,ax,ay,R,v)=>{mdTufts(g,ax,ay,26,8,['#6a5aa0','#8a7ac0'],R);for(let i=0;i<5;i++){const x=ax+(R()-.5)*26,h=10+R()*6;g.strokeStyle='#7a6ab0';g.lineWidth=.8;g.beginPath();g.moveTo(x,ay);g.quadraticCurveTo(x,ay-h,x+3,ay-h);g.stroke();
    mdGlowDot(g,x+3,ay-h+2,5,'rgba(170,220,255,.5)');mdE(g,x+3,ay-h+2,1.8,2.2,'#bfe4ff');mdC(g,x+3,ay-h+3.6,.6,'#ffffff');}}];
MD_LOOK.crystal={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/24;i++){const x=R()*W*T,y=R()*H*T,r=60+R()*110,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.4?'rgba(255,250,255,.16)':k<.75?'rgba(90,60,150,.16)':'rgba(120,170,230,.14)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // drifts of violet grass combed by the wind
    for(let i=0;i<W*H*.9;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const l=6+R()*10;
      g.strokeStyle=R()<.55?'rgba(120,90,190,.3)':'rgba(240,230,255,.3)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.5,y-2,x+l,y-.5);g.stroke();}
    // glassy patches with a frost-like sheen
    for(let i=0;i<W*H/26;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x=(cx+R())*T,y=(cy+R())*T,rx=8+R()*14,ry=rx*.45;
      g.fillStyle='rgba(200,190,240,.4)';g.beginPath();for(let k=0;k<6;k++){const a=k/6*6.283,rr=.8+R()*.3;g.lineTo(x+Math.cos(a)*rx*rr,y+Math.sin(a)*ry*rr);}g.closePath();g.fill();
      g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=.8;g.beginPath();g.moveTo(x-rx*.5,y);g.lineTo(x+rx*.4,y-ry*.3);g.stroke();}
    // crystal dust: twinkling points and tiny violet chips
    for(let i=0;i<W*H/2.5;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.2){g.fillStyle='rgba(255,255,255,.85)';g.fillRect(x,y,1,1);}else if(k<.4){g.fillStyle=['#9a7ad8','#c090e0','#80b0f0'][Math.floor(R()*3)];g.beginPath();g.moveTo(x,y-1.6);g.lineTo(x+1,y);g.lineTo(x,y+1.2);g.lineTo(x-1,y);g.closePath();g.fill();}
      else if(k<.45){g.fillStyle='#bfe4ff';g.beginPath();g.arc(x,y,1,0,7);g.fill();}}},
  props:[['violetgrass',5],['xtalsprouts',3],['starbells',3],['geode',2],['singingspire',1]],density:.022,
  swap(o,r){if(o.kind==='shardrock'||o.kind==='rock'||o.kind==='crag')return r<.75?'xtalcluster':'geode';}};

/* ---- Sunken Grotto: a sea cave half under water: barnacled rocks, kelp, coral, giant clams and glowing anemones ---- */
MD_PIC.searock=[68,64,34,56,(g,ax,ay,R,v)=>{mdE(g,ax,ay,26,7,'rgba(0,10,20,.35)');const col=['#3a4e56','#425860','#34464e'][v%3];
  if(v===1)mdStalag(g,ax,ay,52,16,col,R);else mdBoulder(g,ax,ay,22,24-v*3,col,R,{lichen:0,cracks:1});
  // a high-water line, barnacles, weed and a starfish
  g.fillStyle='rgba(180,220,220,.18)';g.fillRect(ax-20,ay-12,40,2);
  for(let i=0;i<8;i++){const x=ax+(R()-.5)*30,y=ay-2-R()*10;mdC(g,x,y,1.2,'#9a9a8c');mdC(g,x,y,.5,'#3a3a32');}
  for(let i=0;i<7;i++){const x=ax-16+R()*32;g.strokeStyle=i%2?'#3a7a4a':'#5a8a3a';g.lineWidth=1.4;g.beginPath();g.moveTo(x,ay);g.quadraticCurveTo(x+(R()-.5)*6,ay+4,x+(R()-.5)*4,ay+7);g.stroke();}
  if(v!==1){const sx=ax+8,sy=ay-16;g.fillStyle='#e8703a';g.beginPath();for(let p=0;p<10;p++){const a=p*Math.PI/5-Math.PI/2,r=p%2?1.6:5;g.lineTo(sx+Math.cos(a)*r,sy+Math.sin(a)*r*.8);}g.closePath();g.fill();}
  for(let i=0;i<6;i++)mdE(g,ax+(R()-.5)*50,ay+(R()-.3)*3,1.6+R()*2,1+R(),mdShade(col,.8+R()*.4));}];
MD_PIC.kelp=[46,96,23,90,(g,ax,ay,R,v)=>{for(let i=0;i<5;i++){const x0=ax+(i-2)*6,h=50+R()*34;let x=x0;g.strokeStyle=['#2e6a3a','#3e7a3a','#4e8a3a'][i%3];g.lineWidth=2.4;g.beginPath();g.moveTo(x0,ay);
    for(let y=ay;y>ay-h;y-=6){x=x0+Math.sin((ay-y)*.12+i)*4;g.lineTo(x,y);}g.stroke();
    for(let y=ay-8;y>ay-h;y-=9){const xx=x0+Math.sin((ay-y)*.12+i)*4;mdE(g,xx+4,y,5,1.8,'#4e9a4a',.5);mdE(g,xx-4,y-4,5,1.8,'#3e8a3a',-.5);}
    mdC(g,x,ay-h,2.4,'#7aa040');}},.03];
MD_PIC.giantclam=[56,34,28,30,(g,ax,ay,R,v)=>{mdE(g,ax,ay,22,5,'rgba(0,10,20,.35)');
  g.fillStyle='#6a7a8a';g.beginPath();g.ellipse(ax,ay-6,20,8,0,0,Math.PI);g.fill();
  // the open shell with its ribs, the soft blue mantle and a glowing pearl
  g.fillStyle='#8a9aa8';g.beginPath();g.moveTo(ax-20,ay-6);for(let k=0;k<=8;k++){const x=ax-20+k*5;g.lineTo(x,ay-22+(k%2?3:0)+Math.abs(k-4)*1.2);}g.lineTo(ax+20,ay-6);g.closePath();g.fill();
  g.strokeStyle='rgba(40,50,60,.5)';g.lineWidth=.8;for(let k=1;k<8;k++){g.beginPath();g.moveTo(ax-20+k*5,ay-7);g.lineTo(ax-20+k*5,ay-20+Math.abs(k-4)*1.2);g.stroke();}
  mdE(g,ax,ay-7,16,4,'#3a8ab0');mdE(g,ax,ay-7.6,13,2.6,'#5ab0d0');mdGlowDot(g,ax+2,ay-8,10,'rgba(255,250,230,.5)');mdC(g,ax+2,ay-8.4,2.6,'#fff8ec');mdC(g,ax+1.2,ay-9.2,.9,'#ffffff');}];
MD_PIC.anemone=[40,30,20,26,(g,ax,ay,R,v)=>{const c=[['#e86a9a','#ffc0d8'],['#6ae0c8','#c8fff0'],['#f0a040','#ffe0a0']][v%3];mdGlowDot(g,ax,ay-8,18,'rgba(160,255,230,.22)');
  mdE(g,ax,ay-2,8,3.4,mdShade(c[0],.6));for(let i=0;i<16;i++){const a=-Math.PI+i/15*Math.PI,l=8+R()*5;g.strokeStyle=c[0];g.lineWidth=1.8;g.lineCap='round';g.beginPath();g.moveTo(ax+Math.cos(a)*5,ay-3);g.quadraticCurveTo(ax+Math.cos(a)*l*.8,ay-4+Math.sin(a)*l*.5-3,ax+Math.cos(a)*l,ay-3+Math.sin(a)*l*.7);g.stroke();mdC(g,ax+Math.cos(a)*l,ay-3+Math.sin(a)*l*.7,1,c[1]);}}];
MD_PIC.grottocoral=MD_PIC.coral;
MD_PIC.wreckplanks=[70,32,35,26,(g,ax,ay,R,v)=>{mdE(g,ax,ay,28,5,'rgba(0,10,20,.35)');for(let i=0;i<4;i++){g.save();g.translate(ax-18+i*12,ay-4);g.rotate((R()-.5)*.6);g.fillStyle='#4a3a2a';g.fillRect(-14,-3,28,6);g.fillStyle='#6a5236';g.fillRect(-14,-3,28,2.4);
    for(let k=0;k<2;k++)mdC(g,-10+k*20,0,1,'#2a2018');g.restore();}
  g.strokeStyle='#5a4a3a';g.lineWidth=3;g.beginPath();g.arc(ax+14,ay-6,10,Math.PI*1.1,Math.PI*1.9);g.stroke();for(let i=0;i<6;i++)mdC(g,ax+(R()-.5)*50,ay-6-R()*4,1.3,'#c8c8b8');
  g.strokeStyle='#3a7a4a';g.lineWidth=1.2;for(let i=0;i<4;i++){const x=ax-20+i*14;g.beginPath();g.moveTo(x,ay-3);g.quadraticCurveTo(x+3,ay+1,x+1,ay+4);g.stroke();}}];
MD_LOOK.grotto={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/22;i++){const x=R()*W*T,y=R()*H*T,r=50+R()*90,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.5?'rgba(0,10,20,.24)':k<.8?'rgba(60,160,180,.12)':'rgba(140,200,200,.1)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // rippled wet sand patches and little rock pools
    for(let i=0;i<W*H/18;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x0=(cx+.5)*T,y0=(cy+.5)*T,rad=T*(.6+R()*.8);
      g.fillStyle='rgba(130,140,130,.18)';g.beginPath();g.ellipse(x0,y0,rad,rad*.55,0,0,7);g.fill();for(let k=0;k<6;k++){const y=y0-rad*.4+k*rad*.16;g.strokeStyle='rgba(180,190,170,.22)';g.lineWidth=.8;g.beginPath();g.moveTo(x0-rad*.8,y);g.quadraticCurveTo(x0,y-2,x0+rad*.8,y);g.stroke();}}
    for(let i=0;i<W*H/50;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;g.fillStyle='rgba(20,90,110,.55)';g.beginPath();g.ellipse(x,y,5+R()*8,2+R()*3,0,0,7);g.fill();g.fillStyle='rgba(160,230,240,.35)';g.beginPath();g.ellipse(x-2,y-1,2.4,.8,0,0,7);g.fill();}
    // glowing specks, shells and weed
    for(let i=0;i<W*H/2.5;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.12){mdGlowDot(g,x,y,3,'rgba(120,255,230,.5)');g.fillStyle='#c8fff4';g.fillRect(x,y,1,1);}
      else if(k<.22){g.fillStyle=['#c8b8a8','#e8d8c8','#a8b8c0'][Math.floor(R()*3)];g.beginPath();g.ellipse(x,y,1.3,.9,R()*3,0,7);g.fill();}
      else if(k<.32){g.strokeStyle='rgba(50,110,70,.6)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+3,y-2,x+6,y);g.stroke();}
      else if(k<.6){g.fillStyle=R()<.5?'rgba(20,30,36,.5)':'rgba(90,110,116,.5)';g.beginPath();g.ellipse(x,y,1+R()*1.4,.7+R()*.7,0,0,7);g.fill();}}},
  props:[['anemone',3],['giantclam',2],['kelp',3],['grottocoral',2],['wreckplanks',1]],density:.02,wet:['kelp','anemone','grottocoral'],
  swap(o,r){if(o.kind==='rock'||o.kind==='crag')return 'searock';}};

/* ---- Skyreach Glacier: wind-carved snow, blue ice, seracs, snow-laden firs, cairns and old bones in the ice ---- */
const MD_ICE=[['#7fb0d4','#c4e4f8','#eef8ff','#ffffff'],['#6aa0c8','#b0d8f4','#e4f4ff','#ffffff'],['#8ab8d0','#d0ecf8','#f4fbff','#ffffff']];
function mdSnowCap(g,x,y,rx,ry,R){mdE(g,x,y+1,rx,ry,'rgba(120,160,200,.45)');mdE(g,x,y,rx,ry,'#f4f9fd');mdE(g,x-rx*.25,y-ry*.3,rx*.55,ry*.45,'#ffffff');}
function mdIcicles(g,x0,x1,y,R,n){for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+.5)/n+(R()-.5)*2,l=3+R()*7;g.fillStyle='rgba(200,235,255,.9)';g.beginPath();g.moveTo(x-1.2,y);g.lineTo(x+1.2,y);g.lineTo(x,y+l);g.closePath();g.fill();}}
MD_PIC.serac=[76,112,38,102,(g,ax,ay,R,v)=>{mdE(g,ax,ay,26,7,'rgba(70,110,160,.3)');const c=MD_ICE[v%3];
  // a broken block of glacier ice: leaning blue spikes from a snow bank, snow on their shoulders
  const set=v===1?[[-14,46,7,-.25],[8,70,9,.08],[20,36,6,.4],[-24,24,5,-.6]]:[[-12,62,8,-.12],[10,48,8,.22],[-24,30,6,-.5],[22,28,5,.55],[0,34,6,.02]];
  for(const [dx,h,w,a] of set){mdShard(g,ax+dx,ay-3,h*(.9+R()*.2),w,a,c,R);}
  for(const [dx,h,w,a] of set){const hh=h*.78;mdSnowCap(g,ax+dx+Math.sin(a)*hh*.9-w*.2,ay-3-Math.cos(a)*hh*.9,w*.7,2.2,R);}
  g.strokeStyle='rgba(60,110,170,.35)';g.lineWidth=.7;for(let i=0;i<6;i++){const x=ax-18+R()*36,y=ay-10-R()*30;g.beginPath();g.moveTo(x,y);g.lineTo(x+2+R()*3,y+5);g.lineTo(x+R()*2,y+9);g.stroke();}
  mdE(g,ax,ay-2,28,6,'#e8f2fa');mdE(g,ax-6,ay-3.5,16,3.4,'#ffffff');for(let i=0;i<6;i++)mdE(g,ax+(R()-.5)*54,ay+(R()-.3)*3,2+R()*2.4,1.2+R(),R()<.5?'#a8d0ec':'#dceefa');}];
MD_PIC.frostrock=[64,56,32,48,(g,ax,ay,R,v)=>{mdE(g,ax,ay,24,6,'rgba(70,110,160,.3)');mdBoulder(g,ax,ay,22,22-v*3,['#7a8898','#6a7888','#8a96a4'][v%3],R,{lichen:0,cracks:1});
  // a thick cap of snow with icicles under its rim
  const top=ay-20+v*3;g.fillStyle='rgba(110,150,190,.5)';g.beginPath();g.ellipse(ax-1,top+3,19,7,0,Math.PI,0);g.fill();
  g.fillStyle='#f2f8fc';g.beginPath();g.moveTo(ax-19,top+3);g.quadraticCurveTo(ax-16,top-8,ax-2,top-8);g.quadraticCurveTo(ax+14,top-8,ax+18,top+2);g.quadraticCurveTo(ax,top+6,ax-19,top+3);g.fill();
  mdE(g,ax-6,top-4,8,2.4,'#ffffff');mdIcicles(g,ax-16,ax+16,top+3,R,6);mdE(g,ax,ay-1,24,3.4,'#eef6fb');}];
MD_PIC.snowfir=[80,132,40,122,(g,ax,ay,R,v)=>{mdE(g,ax,ay,18,6,'rgba(70,110,160,.3)');g.fillStyle='#3a2a1e';g.fillRect(ax-3,ay-14,6,14);
  const tiers=6,top=ay-112+v*6;for(let i=tiers-1;i>=0;i--){const u=i/(tiers-1),y=top+u*(ay-14-top),w=6+u*26;
    g.fillStyle='#16302a';g.beginPath();g.moveTo(ax,y-16);g.lineTo(ax+w+1,y+3);for(let k=0;k<6;k++){const x=ax+w-(k+1)*w*2/6;g.lineTo(x+w*.17,y+(k%2?1:5));}g.lineTo(ax-w-1,y+3);g.closePath();g.fill();
    g.fillStyle='#24483c';g.beginPath();g.moveTo(ax,y-16);g.lineTo(ax+w*.3,y);g.lineTo(ax-w,y+1);g.closePath();g.fill();
    // snow lying along each tier, heavier on the lit side
    g.fillStyle='#f2f8fc';g.beginPath();g.moveTo(ax,y-16);g.lineTo(ax-w*.95,y);g.quadraticCurveTo(ax-w*.5,y-1,ax-w*.2,y-4);g.quadraticCurveTo(ax+w*.2,y-3,ax+w*.8,y-1);g.lineTo(ax+w*.2,y-9);g.closePath();g.fill();
    mdE(g,ax-w*.45,y-3,w*.3,1.4,'#ffffff');}
  mdSnowCap(g,ax,top-14,3,2,R);mdE(g,ax,ay-1,20,3.6,'#eef6fb');},.006];
MD_PIC.snowdrift=[76,30,38,24,(g,ax,ay,R,v)=>{g.fillStyle='rgba(110,150,200,.35)';g.beginPath();g.ellipse(ax+3,ay-2,32,9,0,0,7);g.fill();
  g.fillStyle='#eef5fa';g.beginPath();g.moveTo(ax-32,ay);g.quadraticCurveTo(ax-20,ay-14,ax+2,ay-12);g.quadraticCurveTo(ax+24,ay-11,ax+32,ay-1);g.closePath();g.fill();
  g.fillStyle='#ffffff';g.beginPath();g.moveTo(ax-26,ay-3);g.quadraticCurveTo(ax-14,ay-13,ax+4,ay-11);g.quadraticCurveTo(ax-8,ay-8,ax-26,ay-3);g.fill();
  g.strokeStyle='rgba(120,160,210,.45)';g.lineWidth=.8;for(let i=0;i<4;i++){const x=ax-18+i*11;g.beginPath();g.moveTo(x,ay-4-i%2);g.quadraticCurveTo(x+5,ay-7,x+10,ay-4);g.stroke();}
  for(let i=0;i<6;i++){g.fillStyle='#ffffff';g.fillRect(ax+(R()-.5)*50,ay-4-R()*8,1,1);}}];
MD_PIC.icechunks=[60,36,30,30,(g,ax,ay,R,v)=>{mdE(g,ax,ay,24,6,'rgba(70,110,160,.28)');const c=MD_ICE[v%3];
  for(let i=0;i<5;i++){const x=ax-18+i*9+(R()-.5)*4,s=5+R()*6,y=ay-1-R()*3;g.save();g.translate(x,y);g.rotate((R()-.5)*.8);
    mdPoly(g,[[-s,0],[-s*.8,-s*1.1],[s*.3,-s*1.4],[s,-s*.6],[s*.9,0]],c[0]);mdPoly(g,[[-s,0],[-s*.8,-s*1.1],[s*.3,-s*1.4],[0,-s*.4]],c[1]);
    g.fillStyle=c[3];g.fillRect(-s*.6,-s*.9,s*.3,s*.35);g.restore();}
  for(let i=0;i<5;i++)mdE(g,ax+(R()-.5)*44,ay+(R()-.3)*3,2+R()*2,1+R(),'#eef6fb');}];
MD_PIC.cairn=[44,66,22,58,(g,ax,ay,R,v)=>{mdE(g,ax,ay,16,5,'rgba(70,110,160,.3)');
  let y=ay-1;for(const [w,h] of [[14,8],[12,7],[10,7],[8,6],[5,5]]){const x=ax+(R()-.5)*3;mdE(g,x,y-h*.5,w,h*.55,'#5e6a76');mdE(g,x-w*.2,y-h*.7,w*.65,h*.3,'#8a96a2');mdE(g,x,y-h*.95,w*.7,1.6,'#f4f9fd');y-=h;}
  // a pole with a faded blue cloth that marks the safe way
  g.strokeStyle='#5a4632';g.lineWidth=2;g.beginPath();g.moveTo(ax+2,y+4);g.lineTo(ax+3,y-18);g.stroke();
  g.fillStyle=['#4a7ab8','#b84a4a','#e0c050'][v%3];g.beginPath();g.moveTo(ax+3,y-18);g.quadraticCurveTo(ax+10,y-19,ax+15,y-15);g.lineTo(ax+13,y-11);g.quadraticCurveTo(ax+8,y-13,ax+3,y-11);g.closePath();g.fill();
  mdE(g,ax,ay-1,16,3,'#eef6fb');}];
MD_PIC.frozenbones=[80,46,40,38,(g,ax,ay,R,v)=>{mdE(g,ax,ay,30,6,'rgba(70,110,160,.28)');
  // a great curved tusk and ribs of something long dead, half swallowed by the ice
  g.strokeStyle='#d8ccb0';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(ax-22,ay-2);g.bezierCurveTo(ax-28,ay-26,ax-6,ay-36,ax+2,ay-24);g.stroke();
  g.strokeStyle='#f0e8d4';g.lineWidth=2.4;g.beginPath();g.moveTo(ax-23,ay-4);g.bezierCurveTo(ax-28,ay-25,ax-8,ay-34,ax,ay-25);g.stroke();
  for(let i=0;i<4;i++){const x=ax+4+i*7;g.strokeStyle='#cfc2a6';g.lineWidth=2.6;g.beginPath();g.moveTo(x,ay-1);g.quadraticCurveTo(x+4,ay-14+i,x+9,ay-12+i*2);g.stroke();}
  mdE(g,ax+8,ay-1,24,4,'rgba(170,210,240,.8)');mdE(g,ax+4,ay-2,16,2,'#eef6fb');mdE(g,ax-22,ay-1,7,2.4,'#eef6fb');}];
MD_PIC.frostshrub=[48,42,24,36,(g,ax,ay,R,v)=>{mdE(g,ax,ay,16,4,'rgba(70,110,160,.28)');
  for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.32+(R()-.5)*.2,l=14+R()*12,ex=ax+Math.cos(a)*l,ey=ay-2+Math.sin(a)*l;g.strokeStyle='#4a3a34';g.lineWidth=1.4;g.beginPath();g.moveTo(ax,ay-2);g.quadraticCurveTo(ax+Math.cos(a)*l*.5+(R()-.5)*4,ay-2+Math.sin(a)*l*.5,ex,ey);g.stroke();
    g.strokeStyle='rgba(240,250,255,.9)';g.lineWidth=.8;g.beginPath();g.moveTo(ax+Math.cos(a)*l*.4,ay-2+Math.sin(a)*l*.4-1);g.lineTo(ex,ey-1);g.stroke();mdC(g,ex,ey,1.2,'#ffffff');}
  for(let i=0;i<5;i++)mdC(g,ax+(R()-.5)*20,ay-8-R()*14,1.2,'#d04a5a');mdE(g,ax,ay-1,14,2.6,'#eef6fb');},.01];
MD_LOOK.glacier={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/22;i++){const x=R()*W*T,y=R()*H*T,r=60+R()*110,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.5?'rgba(90,140,200,.13)':k<.8?'rgba(255,255,255,.2)':'rgba(150,200,240,.14)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // wind-carved ridges in the snow: a blue shadow line under a bright crest
    for(let i=0;i<W*H*.5;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const l=10+R()*18;
      g.strokeStyle='rgba(110,150,200,.3)';g.lineWidth=1.2;g.beginPath();g.moveTo(x,y+1);g.quadraticCurveTo(x+l*.5,y-2,x+l,y+1);g.stroke();
      g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=.9;g.beginPath();g.moveTo(x+1,y);g.quadraticCurveTo(x+l*.5,y-3,x+l-1,y);g.stroke();}
    // patches of bare blue ice with white cracks
    for(let i=0;i<W*H/30;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x=(cx+R())*T,y=(cy+R())*T,rx=10+R()*16,ry=rx*.5;
      g.fillStyle='rgba(120,180,225,.35)';g.beginPath();for(let k=0;k<7;k++){const a=k/7*6.283,rr=.75+R()*.35;g.lineTo(x+Math.cos(a)*rx*rr,y+Math.sin(a)*ry*rr);}g.closePath();g.fill();
      g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=.7;for(let k=0;k<3;k++){let px=x+(R()-.5)*rx,py=y+(R()-.5)*ry;g.beginPath();g.moveTo(px,py);for(let s=0;s<3;s++){px+=(R()-.5)*8;py+=(R()-.5)*4;g.lineTo(px,py);}g.stroke();}}
    // narrow crevasse cracks: dark blue slits with a lit lip
    for(let i=0;i<W*H/90;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;let x=(cx+R())*T,y=(cy+R())*T;const n=3+Math.floor(R()*3);
      g.strokeStyle='rgba(40,80,140,.55)';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(x,y);const pts=[[x,y]];for(let s=0;s<n;s++){x+=5+R()*6;y+=(R()-.5)*5;g.lineTo(x,y);pts.push([x,y]);}g.stroke();
      g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=.7;g.beginPath();pts.forEach(([px,py],k)=>k?g.lineTo(px,py-1.4):g.moveTo(px,py-1.4));g.stroke();}
    // sparkle, blue grains, wind-blown grit
    for(let i=0;i<W*H/2.5;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.25){g.fillStyle='rgba(255,255,255,.95)';g.fillRect(x,y,1,1);}else if(k<.4){g.fillStyle='rgba(120,170,220,.55)';g.beginPath();g.arc(x,y,.9,0,7);g.fill();}
      else if(k<.46){g.fillStyle='rgba(90,96,110,.55)';g.beginPath();g.ellipse(x,y,1.2+R(),.8,0,0,7);g.fill();}}},
  props:[['snowdrift',4],['frostshrub',3],['icechunks',2],['cairn',1],['frozenbones',1]],density:.02,wet:['icechunks'],
  swap(o,r){if(o.kind==='icespire')return r<.7?'serac':'frostrock';if(o.kind==='rock'||o.kind==='crag')return 'frostrock';if(o.kind==='tree'||o.kind==='pine')return 'snowfir';}};

/* ---- Duskwood: a violet night wood: twisted gloam oaks, weeping dusk willows, hollow trees with eyes, rune stones, glowing fungi ---- */
MD_PIC.gloamoak=[96,124,46,114,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,22);
  // a twisted trunk that splits in two, roots gripping the ground
  for(const d of [-1,1]){g.strokeStyle='#241c30';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(ax+d*3,ay-2);g.quadraticCurveTo(ax+d*10,ay,ax+d*16,ay+3);g.stroke();}
  g.strokeStyle='#2a2036';g.lineWidth=9;g.beginPath();g.moveTo(ax,ay);g.bezierCurveTo(ax-6,ay-20,ax+8,ay-30,ax+2,ay-44);g.stroke();
  g.strokeStyle='#3e3250';g.lineWidth=3.4;g.beginPath();g.moveTo(ax-2,ay-2);g.bezierCurveTo(ax-7,ay-20,ax+5,ay-30,ax,ay-43);g.stroke();
  g.strokeStyle='#2a2036';g.lineWidth=4;for(const [ex,ey] of [[-22,-62],[20,-66],[4,-78]]){g.beginPath();g.moveTo(ax+2,ay-42);g.quadraticCurveTo(ax+ex*.4,ay-52,ax+ex,ay+ey);g.stroke();}
  const cols=[['#231a3a','#3a2a5e','#5a4088','#c8a8ff'],['#1e1a3a','#30305e','#4a4a8a','#a8c8ff'],['#2a1a3a','#4a2a5e','#6a3a82','#e0a8ff']][v%3];
  mdCanopy(g,ax-14,ay-64,22,16,cols,R,14);mdCanopy(g,ax+16,ay-68,22,16,cols,R,14);mdCanopy(g,ax+2,ay-82,24,18,cols,R,16);
  // glowing moths and hanging light-pods
  for(let i=0;i<4;i++){const x=ax-26+R()*52,y=ay-56+R()*12;g.strokeStyle='rgba(60,40,80,.7)';g.lineWidth=.6;g.beginPath();g.moveTo(x,y-8);g.lineTo(x,y);g.stroke();mdGlowDot(g,x,y+2,7,'rgba(200,160,255,.45)');mdC(g,x,y+2,1.6,'#eadcff');}
  for(let i=0;i<3;i++)mdC(g,ax-30+R()*60,ay-96+R()*40,1,'#f4e8ff');},.012];
MD_PIC.duskwillow=[100,120,50,110,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,24);mdTrunk(g,ax,ay,40,9,'#3a3048','#241c30');
  const cols=['#1e1834','#30285a','#4a3c80','#b8a0f0'];mdCanopy(g,ax,ay-60,30,18,cols,R,18);
  // long drooping strands with little lights along them
  for(let i=0;i<22;i++){const x0=ax-30+i*2.8+(R()-.5)*2,y0=ay-56+Math.abs(i-11)*.8,l=30+R()*26;g.strokeStyle=i%2?'#3a2e66':'#4c3e7e';g.lineWidth=1.2;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(x0+(R()-.5)*4,y0+l*.5,x0+(x0-ax)*.12,y0+l);g.stroke();
    if(R()<.3){const y=y0+l*(.4+R()*.5);mdGlowDot(g,x0+(x0-ax)*.06,y,4,'rgba(150,230,255,.5)');mdC(g,x0+(x0-ax)*.06,y,.9,'#e0fbff');}}},.02];
MD_PIC.hollowtree=[76,112,38,102,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,18);
  // a dead hollow trunk: a gaping knothole with two pale lights inside, and bare clawing branches
  g.fillStyle='#2a2430';g.beginPath();g.moveTo(ax-13,ay);g.quadraticCurveTo(ax-9,ay-30,ax-10,ay-62);g.lineTo(ax-4,ay-70);g.lineTo(ax+2,ay-60);g.lineTo(ax+7,ay-72);g.lineTo(ax+11,ay-58);g.quadraticCurveTo(ax+10,ay-30,ax+14,ay);g.closePath();g.fill();
  g.fillStyle='#40384a';g.beginPath();g.moveTo(ax-12,ay);g.quadraticCurveTo(ax-8,ay-30,ax-9,ay-60);g.lineTo(ax-3,ay-66);g.quadraticCurveTo(ax-2,ay-30,ax-1,ay);g.closePath();g.fill();
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=.7;for(let i=0;i<5;i++){const x=ax-9+i*4.5;g.beginPath();g.moveTo(x,ay-2);g.lineTo(x+(R()-.5)*2,ay-55);g.stroke();}
  mdE(g,ax+1,ay-36,6,10,'#0e0a14');mdGlowDot(g,ax-1,ay-38,8,'rgba(200,255,200,.35)');mdC(g,ax-2.4,ay-38,1.3,'#e8ffd8');mdC(g,ax+2.6,ay-38,1.3,'#e8ffd8');
  g.strokeStyle='#2a2430';g.lineCap='round';for(const [x,y,a,l] of [[-8,-56,-2.4,22],[9,-54,-.7,24],[-6,-66,-1.9,16],[6,-68,-1.2,18]]){g.lineWidth=3;const ex=ax+x+Math.cos(a)*l,ey=ay+y+Math.sin(a)*l;g.beginPath();g.moveTo(ax+x,ay+y);g.quadraticCurveTo(ax+x+Math.cos(a)*l*.6,ay+y+Math.sin(a)*l*.3,ex,ey);g.stroke();
    g.lineWidth=1.2;g.beginPath();g.moveTo(ex,ey);g.lineTo(ex+Math.cos(a-.6)*6,ey+Math.sin(a-.6)*6);g.moveTo(ex,ey);g.lineTo(ex+Math.cos(a+.6)*5,ey+Math.sin(a+.6)*5);g.stroke();}
  g.strokeStyle='rgba(220,220,240,.35)';g.lineWidth=.5;for(let i=0;i<6;i++){g.beginPath();g.moveTo(ax+14,ay-50);g.lineTo(ax+14+Math.cos(i)*10,ay-50+Math.sin(i)*8);g.stroke();}
  for(let i=0;i<5;i++)mdE(g,ax+(R()-.5)*30,ay-1,2.2,1.2,'#4a3a5a');}];
MD_PIC.runestone=[52,70,26,62,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,16);
  // a leaning standing stone with mossy shoulders and a rune that glows faintly violet
  const col=['#4a4658','#524e62','#44404e'][v%3];g.save();g.translate(ax,ay);g.rotate((v-1)*.08);
  mdPoly(g,[[-12,0],[-14,-34],[-8,-50],[4,-54],[12,-42],[13,0]],mdShade(col,.65));mdPoly(g,[[-12,0],[-14,-34],[-8,-50],[2,-52],[0,0]],col);
  mdE(g,-8,-46,6,3,'#3a5a3a');mdE(g,6,-48,5,2.4,'#4a6a3a');
  mdGlowDot(g,-1,-28,14,'rgba(170,120,255,.4)');g.strokeStyle='#c8a8ff';g.lineWidth=1.4;g.beginPath();g.moveTo(-5,-38);g.lineTo(-1,-30);g.lineTo(-6,-22);g.moveTo(-1,-30);g.lineTo(4,-36);g.moveTo(-1,-30);g.lineTo(3,-18);g.stroke();g.restore();
  mdTufts(g,ax,ay,26,8,['#3a4a3a','#4a3a5a'],R);}];
MD_PIC.glowshroom=[44,34,22,30,(g,ax,ay,R,v)=>{mdGlowDot(g,ax,ay-8,20,v===1?'rgba(120,230,255,.3)':'rgba(200,140,255,.32)');
  const cap=[['#8a5ad8','#d8b0ff'],['#3aa8d0','#b8f0ff'],['#b85ad0','#f0c0ff']][v%3];
  for(let i=0;i<5;i++){const x=ax-12+i*6+(R()-.5)*3,h=5+R()*10,r=3+R()*3.4;g.strokeStyle='#d8d0e0';g.lineWidth=1.6;g.beginPath();g.moveTo(x,ay);g.lineTo(x+(R()-.5)*2,ay-h);g.stroke();
    g.fillStyle=cap[0];g.beginPath();g.ellipse(x,ay-h,r,r*.6,0,Math.PI,0);g.fill();mdE(g,x-r*.3,ay-h-r*.3,r*.4,r*.2,cap[1]);for(let k=0;k<2;k++)mdC(g,x+(R()-.5)*r,ay-h-R()*r*.4,.6,'#ffffff');}}];
MD_PIC.nightbloom=[44,34,22,30,(g,ax,ay,R,v)=>{mdTufts(g,ax,ay,26,9,['#2e3a3a','#3a4a42'],R);
  for(let i=0;i<4;i++){const x=ax+(R()-.5)*26,y=ay-8-R()*10;g.strokeStyle='#2e4a3a';g.lineWidth=1;g.beginPath();g.moveTo(x,ay);g.lineTo(x,y);g.stroke();
    mdGlowDot(g,x,y,7,'rgba(190,130,255,.4)');for(let p=0;p<5;p++){const a=p/5*6.283;mdE(g,x+Math.cos(a)*2.4,y+Math.sin(a)*1.8,2,1.2,'#b07aff',a);}mdC(g,x,y,1.2,'#fff0a0');}}];
MD_PIC.webbush=[56,44,28,38,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,16);mdCanopy(g,ax,ay-14,20,13,['#14121e','#221e30','#30293e','#5a4a6a'],R,12);
  // a dewy cobweb strung across it, and a pair of small red eyes
  const cx=ax+4,cy=ay-18;g.strokeStyle='rgba(230,230,250,.55)';g.lineWidth=.5;for(let i=0;i<8;i++){const a=i/8*6.283;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*13,cy+Math.sin(a)*9);g.stroke();}
  for(let r=3;r<13;r+=3){g.beginPath();for(let i=0;i<=8;i++){const a=i/8*6.283;g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.7);}g.stroke();}
  if(v!==2){mdC(g,ax-9,ay-10,1,'#ff4a4a');mdC(g,ax-6,ay-10,1,'#ff4a4a');}}];
MD_PIC.antlerskull=[56,40,28,34,(g,ax,ay,R,v)=>{mdE(g,ax,ay,18,4,'rgba(0,0,0,.3)');
  g.strokeStyle='#cfc4b4';g.lineCap='round';for(const d of [-1,1]){g.lineWidth=2.4;g.beginPath();g.moveTo(ax+d*4,ay-8);g.quadraticCurveTo(ax+d*14,ay-14,ax+d*20,ay-28);g.stroke();g.lineWidth=1.6;
    for(const [t,l] of [[.4,8],[.7,7]]){const x=ax+d*(4+16*t),y=ay-8-20*t*t;g.beginPath();g.moveTo(x,y);g.lineTo(x+d*2,y-l);g.stroke();}}
  mdE(g,ax,ay-5,7,5,'#e0d6c4');mdE(g,ax,ay-1,4,3,'#d0c6b4');mdC(g,ax-2.6,ay-6,1.5,'#1a1420');mdC(g,ax+2.6,ay-6,1.5,'#1a1420');
  mdTufts(g,ax,ay,30,7,['#2e3a3a','#3a2a4a'],R);}];
MD_PIC.duskfern=[52,40,26,34,(g,ax,ay,R,v)=>{for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.42,l=16+R()*10;mdBigLeaf(g,ax,ay-1,a,l,4,i%2?'#24403a':'#2e4e44','#3e6a5a',false);}
  for(let i=0;i<3;i++){mdGlowDot(g,ax+(R()-.5)*30,ay-10-R()*14,5,'rgba(170,255,200,.45)');}},.02];
MD_LOOK.dusk={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/22;i++){const x=R()*W*T,y=R()*H*T,r=50+R()*100,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.6?'rgba(10,6,20,.24)':k<.85?'rgba(150,130,210,.1)':'rgba(90,60,140,.14)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // black roots snaking over the ground
    for(let i=0;i<W*H/12;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const l=12+R()*22,a=R()*6.28;
      g.strokeStyle='rgba(22,16,30,.6)';g.lineWidth=1.8+R();g.lineCap='round';g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+Math.cos(a)*l*.3+3,y+Math.sin(a)*l*.2-3,x+Math.cos(a)*l*.7-3,y+Math.sin(a)*l*.4+3,x+Math.cos(a)*l,y+Math.sin(a)*l*.5);g.stroke();
      g.strokeStyle='rgba(110,90,140,.35)';g.lineWidth=.7;g.beginPath();g.moveTo(x,y-.8);g.lineTo(x+Math.cos(a)*l*.5,y+Math.sin(a)*l*.25-.8);g.stroke();}
    // drifts of fallen violet leaves
    for(let i=0;i<W*H/16;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const n=20+Math.floor(R()*24),rad=T*(.6+R()*1.2);
      for(let k=0;k<n;k++){const a=R()*6.283,d=Math.sqrt(R())*rad,x=(cx+.5)*T+Math.cos(a)*d,y=(cy+.5)*T+Math.sin(a)*d;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;
        g.fillStyle=['rgba(90,60,140,.55)','rgba(60,40,96,.55)','rgba(120,80,160,.45)'][k%3];g.beginPath();g.ellipse(x,y,2.2,1.2,R()*3,0,7);g.fill();}}
    // glowing spores, tiny pale toadstools, moss
    for(let i=0;i<W*H/3;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.1){mdGlowDot(g,x,y,3.4,'rgba(170,140,255,.5)');g.fillStyle='#e8dcff';g.fillRect(x,y,1,1);}
      else if(k<.16){mdGlowDot(g,x,y,3,'rgba(130,240,220,.45)');}
      else if(k<.24){g.fillStyle='#d8d0e8';g.fillRect(x,y-2,.8,2);g.fillStyle='#a890d0';g.beginPath();g.ellipse(x+.4,y-2,1.6,.9,0,Math.PI,0);g.fill();}
      else if(k<.42){g.fillStyle=R()<.5?'rgba(50,70,60,.5)':'rgba(70,60,90,.5)';g.beginPath();g.arc(x,y,1.4+R()*1.4,0,7);g.fill();}}},
  props:[['glowshroom',3],['nightbloom',3],['duskfern',3],['webbush',2],['antlerskull',1],['runestone',1]],density:.02,wet:['duskfern','glowshroom','nightbloom'],
  swap(o,r){if(o.kind==='dusktree'||o.kind==='tree')return r<.5?'gloamoak':r<.8?'duskwillow':'hollowtree';if(o.kind==='rock'||o.kind==='cactus'||o.kind==='crag')return 'runestone';}};

/* ---- Hollowmoor: a grey haunted heath: gnarled thorns, dead birches, gallows trees with lanterns, heather, old graves ---- */
MD_PIC.moorthorn=[84,100,42,92,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,18);
  // a wind-bent hawthorn, almost bare, with a few grey-green leaf clumps and dark red haws
  g.strokeStyle='#2e2a32';g.lineCap='round';g.lineWidth=7;g.beginPath();g.moveTo(ax,ay);g.bezierCurveTo(ax-4,ay-18,ax+6,ay-30,ax+12,ay-42);g.stroke();
  g.strokeStyle='#4a4450';g.lineWidth=2.6;g.beginPath();g.moveTo(ax-2,ay-1);g.bezierCurveTo(ax-6,ay-18,ax+4,ay-30,ax+10,ay-41);g.stroke();
  const br=[[12,-42,-2.6,26],[12,-42,-.5,24],[6,-30,-2.9,20],[12,-42,-1.5,22],[3,-20,-.3,16]];
  g.strokeStyle='#2e2a32';for(const [x,y,a,l] of br){g.lineWidth=2.6;const ex=ax+x+Math.cos(a)*l,ey=ay+y+Math.sin(a)*l*.8;g.beginPath();g.moveTo(ax+x,ay+y);g.quadraticCurveTo(ax+x+Math.cos(a)*l*.5,ay+y+Math.sin(a)*l*.2-4,ex,ey);g.stroke();
    g.lineWidth=1;for(let k=0;k<3;k++){const t=.4+k*.25,px=ax+x+Math.cos(a)*l*t,py=ay+y+Math.sin(a)*l*.8*t-2;g.beginPath();g.moveTo(px,py);g.lineTo(px+(R()-.5)*8,py-4-R()*4);g.stroke();}
    mdCanopy(g,ex,ey-2,8,5,['#2a3030','#3a4440','#52605a','#8a9a8a'],R,6);}
  for(let i=0;i<7;i++)mdC(g,ax-14+R()*40,ay-70+R()*36,1.3,'#8a2a2a');},.01];
MD_PIC.deadbirch=[60,116,30,108,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,12);
  g.fillStyle='#bdb8b0';g.beginPath();g.moveTo(ax-5,ay);g.quadraticCurveTo(ax-4,ay-50,ax-2,ay-92);g.lineTo(ax+2,ay-92);g.quadraticCurveTo(ax+4,ay-50,ax+5,ay);g.closePath();g.fill();
  g.fillStyle='#8a8580';g.fillRect(ax+1.5,ay-90,3,90);
  // black bark marks and a broken top
  for(let i=0;i<14;i++){const y=ay-6-R()*84;g.fillStyle='#2a2628';g.fillRect(ax-4+R()*3,y,3+R()*4,1.2);}
  mdPoly(g,[[ax-2,ay-92],[ax+1,ay-100],[ax+3,ay-92]],'#bdb8b0');
  g.strokeStyle='#8a8580';g.lineCap='round';for(const [y,d,l] of [[-70,-1,20],[-56,1,18],[-82,1,14],[-44,-1,12]]){g.lineWidth=2;g.beginPath();g.moveTo(ax,ay+y);g.quadraticCurveTo(ax+d*l*.5,ay+y-8,ax+d*l,ay+y-14);g.stroke();
    g.lineWidth=.8;g.beginPath();g.moveTo(ax+d*l*.7,ay+y-11);g.lineTo(ax+d*(l*.7+5),ay+y-18);g.stroke();}
  mdE(g,ax-3,ay-20,3,2,'#6a7a5a');mdE(g,ax+4,ay-8,6,3,'#5a5e4a');mdE(g,ax+2,ay-9,3,2,'#c8b890');},.008];
MD_PIC.gallowtree=[90,110,40,100,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,18);
  // a leaning dead oak with one long arm, and an old iron lantern hanging from it, burning green
  g.strokeStyle='#26222a';g.lineCap='round';g.lineWidth=9;g.beginPath();g.moveTo(ax,ay);g.bezierCurveTo(ax+2,ay-30,ax-8,ay-50,ax-4,ay-70);g.stroke();
  g.strokeStyle='#3e3842';g.lineWidth=3.4;g.beginPath();g.moveTo(ax-3,ay);g.bezierCurveTo(ax-1,ay-30,ax-10,ay-50,ax-6,ay-68);g.stroke();
  g.strokeStyle='#26222a';g.lineWidth=4.4;g.beginPath();g.moveTo(ax-5,ay-64);g.quadraticCurveTo(ax+16,ay-76,ax+36,ay-70);g.stroke();
  g.lineWidth=2.4;for(const [x,y,ex,ey] of [[-5,-70,-16,-92],[-4,-66,4,-94],[14,-72,20,-86],[-2,-44,-20,-58]]){g.beginPath();g.moveTo(ax+x,ay+y);g.quadraticCurveTo(ax+(x+ex)/2+3,ay+(y+ey)/2,ax+ex,ay+ey);g.stroke();}
  const lx=ax+30,ly=ay-50;g.strokeStyle='#3a3a3a';g.lineWidth=.8;g.beginPath();g.moveTo(lx,ay-71);g.lineTo(lx,ly-8);g.stroke();
  mdGlowDot(g,lx,ly,18,'rgba(150,255,150,.35)');g.fillStyle='#2a2a2a';g.fillRect(lx-4,ly-8,8,2);g.fillRect(lx-4,ly+5,8,2);
  g.fillStyle='rgba(180,255,170,.85)';g.fillRect(lx-3,ly-6,6,11);g.strokeStyle='#2a2a2a';g.lineWidth=1;g.strokeRect(lx-3,ly-6,6,11);g.beginPath();g.moveTo(lx,ly-6);g.lineTo(lx,ly+5);g.stroke();
  g.strokeStyle='rgba(220,220,230,.3)';g.lineWidth=.5;for(let i=0;i<5;i++){g.beginPath();g.moveTo(ax+12,ay-74);g.lineTo(ax+12+Math.cos(i)*9,ay-74+Math.sin(i)*7);g.stroke();}},.008];
MD_PIC.heather=[44,24,22,20,(g,ax,ay,R,v)=>{mdE(g,ax,ay,16,4,'rgba(0,0,0,.22)');
  for(let i=0;i<16;i++){const x=ax+(R()-.5)*30,h=5+R()*8;g.strokeStyle=i%2?'#3a4438':'#4a5244';g.lineWidth=1;g.beginPath();g.moveTo(x,ay);g.lineTo(x+(R()-.5)*3,ay-h);g.stroke();
    for(let k=0;k<3;k++)mdC(g,x+(R()-.5)*2,ay-h+k*1.6,1,['#8a6aa0','#a07ab8','#6a5a8a'][(i+k+v)%3]);}}];
MD_PIC.cottongrass=[40,30,20,26,(g,ax,ay,R,v)=>{mdTufts(g,ax,ay,22,10,['#5a6a4a','#6a7a52'],R);
  for(let i=0;i<7;i++){const x=ax+(R()-.5)*22,h=12+R()*10;g.strokeStyle='#7a8a5a';g.lineWidth=.8;g.beginPath();g.moveTo(x,ay);g.quadraticCurveTo(x+1,ay-h*.5,x+(R()-.5)*3,ay-h);g.stroke();mdC(g,x+(R()-.5)*2,ay-h-1,2.2,'#f0f0ea');mdC(g,x-.6,ay-h-1.6,1,'#ffffff');}},.03];
MD_PIC.oldgrave=[48,48,24,42,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,14);
  // a tilted headstone, worn and lichened, with a low grass mound in front
  g.save();g.translate(ax,ay-4);g.rotate((v-1)*.14);const col=['#6a6870','#5e5c66','#76727a'][v%3];
  mdPoly(g,[[-9,0],[-9,-22],[-6,-28],[0,-30],[6,-28],[9,-22],[9,0]],mdShade(col,.7));mdPoly(g,[[-9,0],[-9,-22],[-6,-28],[0,-30],[1,0]],col);
  g.strokeStyle='rgba(30,28,34,.6)';g.lineWidth=1;g.beginPath();g.moveTo(-4,-20);g.lineTo(4,-20);g.moveTo(0,-25);g.lineTo(0,-12);g.stroke();
  mdE(g,-5,-24,3,2,'#8a9a6a');mdE(g,5,-6,3,2,'#7a8a5a');g.restore();
  mdE(g,ax+2,ay+1,14,4,'#3e4838');mdTufts(g,ax,ay+1,26,8,['#4a5444','#5a604a'],R);}];
MD_PIC.moorstone=[50,64,25,56,(g,ax,ay,R,v)=>{mdShadow(g,ax,ay,15);const col=['#5a5862','#64606a','#56545e'][v%3];
  mdPoly(g,[[-11,0],[-13,-30],[-7,-48],[5,-50],[12,-36],[12,0]].map(([x,y])=>[ax+x,ay+y]),mdShade(col,.66));mdPoly(g,[[-11,0],[-13,-30],[-7,-48],[2,-49],[0,0]].map(([x,y])=>[ax+x,ay+y]),col);
  for(let i=0;i<4;i++)mdE(g,ax-6+R()*14,ay-10-R()*34,2.6,1.6,R()<.5?'#8a9a6a':'#a8a87a');
  g.strokeStyle='rgba(20,20,26,.45)';g.lineWidth=.8;g.beginPath();g.arc(ax-2,ay-28,4,0,5.5);g.stroke();g.beginPath();g.arc(ax-2,ay-28,1.8,0,5);g.stroke();
  mdTufts(g,ax,ay,26,9,['#4a5444','#5a604a'],R);}];
MD_PIC.wisplantern=[30,52,15,46,(g,ax,ay,R,v)=>{mdE(g,ax,ay,8,2.6,'rgba(0,0,0,.3)');g.fillStyle='#3a3230';g.fillRect(ax-1.4,ay-34,2.8,34);g.fillRect(ax-1,ay-36,8,2);
  const lx=ax+6,ly=ay-28;mdGlowDot(g,lx,ly,16,'rgba(150,255,170,.35)');g.fillStyle='rgba(190,255,190,.9)';g.fillRect(lx-2.6,ly-5,5.2,9);g.strokeStyle='#2a2a2a';g.lineWidth=1;g.strokeRect(lx-2.6,ly-5,5.2,9);
  g.fillStyle='#2a2a2a';g.fillRect(lx-3.4,ly-6.6,6.8,1.8);mdTufts(g,ax,ay,14,5,['#4a5444','#5a604a'],R);}];
MD_LOOK.moor={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/22;i++){const x=R()*W*T,y=R()*H*T,r=50+R()*100,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.45?'rgba(14,14,20,.22)':k<.75?'rgba(120,100,140,.12)':'rgba(200,205,215,.12)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // heather and dead bracken in patches
    for(let i=0;i<W*H/12;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const n=20+Math.floor(R()*30),rad=T*(.6+R()*1.2),brk=R()<.35;
      for(let k=0;k<n;k++){const a=R()*6.283,d=Math.sqrt(R())*rad,x=(cx+.5)*T+Math.cos(a)*d,y=(cy+.5)*T+Math.sin(a)*d;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;
        if(brk){g.strokeStyle=k%2?'rgba(120,80,50,.55)':'rgba(140,100,60,.5)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+3,y-3);g.stroke();}
        else{g.fillStyle=['rgba(120,90,140,.55)','rgba(90,70,110,.55)','rgba(70,80,64,.5)'][k%3];g.beginPath();g.arc(x,y,1.3+R(),0,7);g.fill();}}}
    // black peat hags and pale grey stones half sunk in the turf
    for(let i=0;i<W*H/40;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x=(cx+R())*T,y=(cy+R())*T,rx=6+R()*12,ry=rx*.45;
      g.fillStyle='rgba(20,18,22,.5)';g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.strokeStyle='rgba(120,130,110,.4)';g.lineWidth=.8;g.beginPath();g.ellipse(x,y-1,rx,ry,0,Math.PI,0);g.stroke();}
    for(let i=0;i<W*H/14;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const s=1.6+R()*2.6;g.fillStyle='rgba(150,150,156,.6)';g.beginPath();g.ellipse(x,y,s,s*.6,0,0,7);g.fill();g.fillStyle='rgba(220,220,225,.35)';g.beginPath();g.ellipse(x-s*.3,y-s*.2,s*.45,s*.25,0,0,7);g.fill();}
    // wiry grass and faint wisps
    for(let i=0;i<W*H/2.5;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.4){g.strokeStyle=R()<.5?'rgba(110,116,100,.5)':'rgba(80,86,74,.5)';g.lineWidth=.8;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*3,y-3-R()*3);g.stroke();}
      else if(k<.44){mdGlowDot(g,x,y,3,'rgba(150,255,170,.4)');}}},
  props:[['heather',5],['cottongrass',2],['oldgrave',2],['moorstone',1],['wisplantern',1]],density:.022,wet:['cottongrass'],
  swap(o,r){if(o.kind==='dusktree'||o.kind==='tree')return r<.5?'moorthorn':r<.8?'deadbirch':'gallowtree';if(o.kind==='rock'||o.kind==='cactus'||o.kind==='crag')return 'moorstone';}};

/* ---- Barrow Deeps: the tomb under the moor: carved burial stones, stacked slabs, tombstones, candles, bones and urns ---- */
MD_PIC.barrowstone=[64,58,32,50,(g,ax,ay,R,v)=>{mdBoulder(g,ax,ay,23,24-v*3,['#4a4652','#423e4a','#524e5a'][v%3],R,{lichen:0,cracks:1});
  // a spiral carved by the old barrow builders, and some pale grave moss
  g.strokeStyle='rgba(20,18,24,.6)';g.lineWidth=1.2;g.beginPath();for(let a=0;a<12;a+=.3){const r=a*.7;g.lineTo(ax-4+Math.cos(a)*r,ay-14+Math.sin(a)*r*.8);}g.stroke();
  g.strokeStyle='rgba(170,160,190,.25)';g.lineWidth=.6;g.beginPath();for(let a=0;a<12;a+=.3){const r=a*.7;g.lineTo(ax-4.6+Math.cos(a)*r,ay-14.6+Math.sin(a)*r*.8);}g.stroke();
  for(let i=0;i<4;i++)mdE(g,ax+(R()-.5)*34,ay-3-R()*8,2.4,1.4,'#6a7a6a');for(let i=0;i<5;i++)mdE(g,ax+(R()-.5)*50,ay+(R()-.3)*3,1.6+R()*2,1+R(),'#2e2c34');}];
MD_PIC.slabstack=[60,56,30,48,(g,ax,ay,R,v)=>{mdE(g,ax,ay,24,6,'rgba(0,0,0,.4)');
  let y=ay-1;for(let i=0;i<4+v%2;i++){const w=22-i*2.6+(R()-.5)*3,h=6+R()*2,x=ax+(R()-.5)*4;mdPoly(g,[[x-w,y],[x-w+2,y-h],[x+w-1,y-h-1],[x+w,y]],'#3a3640');mdPoly(g,[[x-w+2,y-h],[x+w-1,y-h-1],[x+w-4,y-h-4],[x-w+5,y-h-3]],'#5a5462');
    g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=.6;g.beginPath();g.moveTo(x-w*.3,y-h);g.lineTo(x-w*.2,y-2);g.stroke();y-=h+1;}
  mdC(g,ax+8,y+2,2.6,'#d8d0c0');mdC(g,ax+7,y+1.6,.8,'#1a1820');mdC(g,ax+9.4,y+1.6,.8,'#1a1820');}];
MD_PIC.tombstone=[50,72,25,64,(g,ax,ay,R,v)=>{mdE(g,ax,ay,16,5,'rgba(0,0,0,.4)');
  // a tall slab of the barrow wall, a carved warrior's face worn smooth, and dripping candle wax at its foot
  mdPoly(g,[[ax-12,ay],[ax-13,ay-50],[ax-6,ay-56],[ax+6,ay-56],[ax+12,ay-48],[ax+12,ay]],'#34303c');mdPoly(g,[[ax-12,ay],[ax-13,ay-50],[ax-6,ay-56],[ax+1,ay-56],[ax,ay]],'#4c4656');
  g.strokeStyle='rgba(16,14,20,.7)';g.lineWidth=1.2;g.beginPath();g.ellipse(ax-1,ay-36,5,7,0,0,7);g.moveTo(ax-4,ay-38);g.lineTo(ax-2,ay-38);g.moveTo(ax+1,ay-38);g.lineTo(ax+3,ay-38);g.moveTo(ax-1,ay-34);g.lineTo(ax-1,ay-31);g.stroke();
  for(let i=0;i<3;i++){g.beginPath();g.moveTo(ax-8,ay-22+i*5);g.lineTo(ax+8,ay-22+i*5);g.stroke();}
  if(v!==1){const cx=ax+9,cy=ay-2;mdGlowDot(g,cx,cy-10,16,'rgba(255,190,90,.35)');g.fillStyle='#e8dcc0';g.fillRect(cx-1.6,cy-8,3.2,8);mdE(g,cx,cy,3,1.2,'#e8dcc0');mdE(g,cx,cy-11,1.2,2.4,'#ffd060');}}];
MD_PIC.candles=[44,36,22,30,(g,ax,ay,R,v)=>{mdGlowDot(g,ax,ay-12,24,'rgba(255,180,80,.35)');mdE(g,ax,ay,14,3.4,'#d8ccb0');
  for(let i=0;i<5;i++){const x=ax-10+i*5+(R()-.5)*2,h=5+R()*12;g.fillStyle=i%2?'#e8dcc0':'#d8c8a8';g.fillRect(x-1.6,ay-h,3.2,h);mdE(g,x,ay-h,1.6,.8,'#f4ead0');
    g.fillStyle='#d8ccb0';g.fillRect(x+1,ay-h+1,1,3+R()*3);mdE(g,x,ay-h-3,1.2,2.4,'#ffcc50');mdE(g,x,ay-h-2.6,.6,1.2,'#fff4c0');}}];
MD_PIC.bonepile=[52,30,26,26,(g,ax,ay,R,v)=>{mdE(g,ax,ay,20,4,'rgba(0,0,0,.35)');
  for(let i=0;i<7;i++){const x=ax+(R()-.5)*30,y=ay-2-R()*5,a=(R()-.5)*2.4,l=6+R()*6;g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#cfc6b2';g.fillRect(-l,-1,l*2,2);mdC(g,-l,-.6,1.6,'#d8d0bc');mdC(g,-l,.8,1.6,'#d8d0bc');mdC(g,l,-.6,1.6,'#d8d0bc');mdC(g,l,.8,1.6,'#d8d0bc');g.restore();}
  const sx=ax+3,sy=ay-8;mdE(g,sx,sy,5,4.4,'#e0d8c4');mdE(g,sx,sy+3,3,2,'#d0c8b4');mdC(g,sx-1.8,sy,1.2,'#1a1820');mdC(g,sx+1.8,sy,1.2,'#1a1820');}];
MD_PIC.burialurn=[40,40,20,34,(g,ax,ay,R,v)=>{mdE(g,ax,ay,12,3.4,'rgba(0,0,0,.35)');const col=['#7a5a40','#6a4e3a','#80644a'][v%3];
  g.fillStyle=mdShade(col,.7);g.beginPath();g.moveTo(ax-5,ay);g.quadraticCurveTo(ax-13,ay-12,ax-6,ay-22);g.lineTo(ax+6,ay-22);g.quadraticCurveTo(ax+13,ay-12,ax+5,ay);g.closePath();g.fill();
  g.fillStyle=col;g.beginPath();g.moveTo(ax-5,ay);g.quadraticCurveTo(ax-13,ay-12,ax-6,ay-22);g.lineTo(ax-1,ay-22);g.quadraticCurveTo(ax-5,ay-12,ax-1,ay);g.closePath();g.fill();
  mdE(g,ax,ay-22,6.4,2,'#3a2a20');g.strokeStyle='rgba(30,20,14,.6)';g.lineWidth=.8;g.beginPath();g.moveTo(ax-9,ay-12);g.lineTo(ax+9,ay-12);g.moveTo(ax-8,ay-9);g.lineTo(ax+8,ay-9);g.stroke();
  if(v===2){mdPoly(g,[[ax+12,ay],[ax+16,ay-6],[ax+20,ay-1]],col);}}];
MD_PIC.barrowweb=[56,46,28,40,(g,ax,ay,R,v)=>{const cx=ax,cy=ay-20;g.strokeStyle='rgba(220,220,235,.45)';g.lineWidth=.6;
  for(let i=0;i<9;i++){const a=i/9*6.283;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*22,cy+Math.sin(a)*16);g.stroke();}
  for(let r=4;r<22;r+=4){g.beginPath();for(let i=0;i<=9;i++){const a=i/9*6.283;g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.72);}g.stroke();}
  mdC(g,cx+3,cy+2,2.2,'#1a1418');mdC(g,cx+2.4,cy+1.4,.5,'#ff5050');mdC(g,cx+3.6,cy+1.4,.5,'#ff5050');}];
MD_LOOK.barrow={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/20;i++){const x=R()*W*T,y=R()*H*T,r=40+R()*90,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.65?'rgba(6,4,10,.28)':'rgba(140,120,160,.1)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // broken old flagstones of the barrow floor
    for(let i=0;i<W*H/10;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0&&at(cx,cy)!==1)continue;const x=(cx+R())*T,y=(cy+R())*T,w=8+R()*10,h=5+R()*6;
      g.fillStyle='rgba(80,74,90,.4)';g.fillRect(x,y,w,h);g.fillStyle='rgba(130,122,140,.25)';g.fillRect(x,y,w,1.2);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x,y+h,w,1);}
    // scattered bones, dust, dried roots poking from the walls
    for(let i=0;i<W*H/2.5;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.06){g.save();g.translate(x,y);g.rotate(R()*3);g.fillStyle='rgba(210,200,180,.75)';g.fillRect(-3,-.6,6,1.2);mdC(g,-3,0,1,'rgba(220,210,190,.8)');mdC(g,3,0,1,'rgba(220,210,190,.8)');g.restore();}
      else if(k<.09){g.fillStyle='rgba(220,210,190,.7)';g.beginPath();g.arc(x,y,1.6,0,7);g.fill();g.fillStyle='#1a1820';g.fillRect(x-.8,y-.4,.6,.6);g.fillRect(x+.3,y-.4,.6,.6);}
      else if(k<.2){g.strokeStyle='rgba(60,46,40,.55)';g.lineWidth=.9;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+3,y+2,x+6+R()*4,y+(R()-.5)*4);g.stroke();}
      else if(k<.45){g.fillStyle=R()<.5?'rgba(20,18,24,.5)':'rgba(100,94,110,.45)';g.beginPath();g.ellipse(x,y,1+R()*1.6,.7+R(),0,0,7);g.fill();}
      else if(k<.47){mdGlowDot(g,x,y,3,'rgba(150,255,180,.35)');}}},
  props:[['candles',3],['bonepile',3],['burialurn',2],['barrowweb',2],['tombstone',1]],density:.02,
  swap(o,r){if(o.kind==='rock'||o.kind==='crag'||o.kind==='pillar')return r<.5?'barrowstone':r<.8?'slabstack':'tombstone';}};

/* ---- Cinderpeak Caldera: a live crater: glassy obsidian spires, cracked magma boulders, ropey cooled flows, fumaroles and sulfur ---- */
function mdGlowCrack(g,x,y,n,R,len){let px=x,py=y;g.lineCap='round';const pts=[[px,py]];for(let i=0;i<n;i++){px+=(R()-.5)*len;py+=(R()-.2)*len*.6;pts.push([px,py]);}
  for(const [w,c] of [[3.4,'rgba(255,90,20,.35)'],[1.6,'#ff7a1a'],[.6,'#ffe08a']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();pts.forEach(([a,b],k)=>k?g.lineTo(a,b):g.moveTo(a,b));g.stroke();}}
MD_PIC.obsidianspire=[64,116,32,106,(g,ax,ay,R,v)=>{mdE(g,ax,ay,22,6,'rgba(0,0,0,.4)');mdGlowDot(g,ax,ay-4,26,'rgba(255,100,30,.22)');
  // shards of black volcanic glass, sharp edged, with a glassy blue-violet sheen and magma glowing in the seams
  const set=v===1?[[-10,62,9,-.14],[9,84,10,.05],[20,40,6,.42]]:[[-8,88,10,-.06],[11,58,8,.2],[-20,40,6,-.45],[18,30,5,.6]];
  for(const [dx,h,w,a] of set){g.save();g.translate(ax+dx,ay-2);g.rotate(a);const hh=h*(.92+R()*.16);
    mdPoly(g,[[-w,0],[-w*.8,-hh*.7],[-w*.15,-hh],[w*.3,-hh*.84],[w,0]],'#16121a');mdPoly(g,[[-w,0],[-w*.8,-hh*.7],[-w*.15,-hh],[-w*.1,0]],'#2a2432');
    mdPoly(g,[[-w*.7,-hh*.2],[-w*.62,-hh*.62],[-w*.3,-hh*.8],[-w*.4,-hh*.3]],'rgba(120,110,170,.45)');g.fillStyle='rgba(220,220,255,.7)';g.fillRect(-w*.55,-hh*.6,1,hh*.26);
    g.restore();}
  mdGlowCrack(g,ax-2,ay-8,3,R,6);mdGlowCrack(g,ax+8,ay-26,2,R,5);
  for(let i=0;i<8;i++)mdE(g,ax+(R()-.5)*48,ay+(R()-.3)*3,2+R()*2.4,1+R(),R()<.5?'#1a161c':'#3a3036');}];
MD_PIC.magmarock=[64,54,32,46,(g,ax,ay,R,v)=>{mdE(g,ax,ay,24,6,'rgba(0,0,0,.4)');mdGlowDot(g,ax,ay-8,24,'rgba(255,110,30,.25)');
  mdBoulder(g,ax,ay,23,22-v*3,['#3a3034','#342a2e','#423638'][v%3],R,{lichen:0,cracks:0});
  // glowing cracks run through it like a crust over molten rock
  mdGlowCrack(g,ax-12,ay-16+v*2,4,R,7);mdGlowCrack(g,ax+4,ay-8,3,R,6);
  for(let i=0;i<5;i++)mdC(g,ax+(R()-.5)*36,ay-4-R()*14,.8,'#ffb050');}];
MD_PIC.ropeflow=[72,36,36,30,(g,ax,ay,R,v)=>{mdE(g,ax,ay,30,6,'rgba(0,0,0,.35)');
  // a tongue of cooled ropey lava, its folds still faintly warm
  g.fillStyle='#2a2226';g.beginPath();g.moveTo(ax-30,ay);g.quadraticCurveTo(ax-26,ay-14,ax-4,ay-14);g.quadraticCurveTo(ax+24,ay-14,ax+30,ay-2);g.closePath();g.fill();
  for(let i=0;i<7;i++){const x=ax-22+i*7;g.strokeStyle='#4a3e42';g.lineWidth=1.6;g.beginPath();g.arc(x,ay-4,5+R()*2,Math.PI*1.1,Math.PI*1.9);g.stroke();g.strokeStyle='rgba(255,120,40,.35)';g.lineWidth=.8;g.beginPath();g.arc(x,ay-3,4,Math.PI*1.15,Math.PI*1.85);g.stroke();}
  mdGlowCrack(g,ax+14,ay-4,2,R,5);}];
MD_PIC.sulfurvent=[54,72,27,64,(g,ax,ay,R,v)=>{mdE(g,ax,ay,20,5,'rgba(0,0,0,.35)');
  // a vent ringed with yellow sulfur crystals, breathing out steam
  g.fillStyle='#4a3e3a';g.beginPath();g.moveTo(ax-18,ay);g.quadraticCurveTo(ax-10,ay-16,ax-5,ay-16);g.lineTo(ax+5,ay-16);g.quadraticCurveTo(ax+10,ay-16,ax+18,ay);g.closePath();g.fill();
  mdE(g,ax,ay-16,6,2.2,'#1a1214');mdGlowDot(g,ax,ay-16,8,'rgba(255,120,40,.4)');
  for(let i=0;i<14;i++){const a=R()*3.14,r=6+R()*10;mdC(g,ax+Math.cos(a)*r*(R()<.5?-1:1),ay-14+Math.sin(a)*3+R()*12,1+R()*1.4,['#e8d040','#f0e070','#c8b030'][i%3]);}
  for(let i=0;i<5;i++){const y=ay-24-i*8,x=ax+Math.sin(i*1.3)*4+i;mdC(g,x,y,5+i*1.6,'rgba(230,226,220,'+(.4-i*.06)+')');}}];
MD_PIC.obsidianshards=[52,30,26,26,(g,ax,ay,R,v)=>{mdE(g,ax,ay,20,4,'rgba(0,0,0,.35)');
  for(let i=0;i<6;i++){const x=ax+(R()-.5)*34,y=ay-1,h=5+R()*9,w=2+R()*2,a=(R()-.5)*.9;g.save();g.translate(x,y);g.rotate(a);mdPoly(g,[[-w,0],[0,-h],[w,0]],'#18141c');mdPoly(g,[[-w,0],[0,-h],[0,0]],'#3a344a');g.fillStyle='rgba(220,220,255,.6)';g.fillRect(-w*.5,-h*.6,.8,h*.3);g.restore();}
  mdGlowCrack(g,ax-10,ay,2,R,5);}];
MD_PIC.emberbloom=[40,34,20,30,(g,ax,ay,R,v)=>{mdGlowDot(g,ax,ay-10,18,'rgba(255,140,40,.35)');
  // a hardy fire flower that only grows on warm ash
  for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.4;g.strokeStyle='#3a2a22';g.lineWidth=1.4;g.beginPath();g.moveTo(ax,ay);g.quadraticCurveTo(ax+Math.cos(a)*6,ay-4,ax+Math.cos(a)*11,ay+Math.sin(a)*8);g.stroke();}
  for(let i=0;i<3;i++){const x=ax-7+i*7,y=ay-12-R()*8;g.strokeStyle='#4a3a2a';g.lineWidth=1;g.beginPath();g.moveTo(x,ay);g.lineTo(x,y);g.stroke();
    for(let p=0;p<5;p++){const a=p/5*6.283-1.57;g.fillStyle=p%2?'#ff9a2a':'#ff5a1a';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a-.4)*4,y+Math.sin(a-.4)*4,x+Math.cos(a)*5,y+Math.sin(a)*5);g.quadraticCurveTo(x+Math.cos(a+.4)*4,y+Math.sin(a+.4)*4,x,y);g.fill();}mdC(g,x,y,1.4,'#ffe080');}}];
MD_PIC.charredbones=[76,40,38,32,(g,ax,ay,R,v)=>{mdE(g,ax,ay,28,5,'rgba(0,0,0,.35)');
  // the scorched ribs and skull of a great beast that strayed too close to the lava
  for(let i=0;i<5;i++){const x=ax-16+i*7;g.strokeStyle='#3a3230';g.lineWidth=2.8;g.beginPath();g.moveTo(x,ay-1);g.quadraticCurveTo(x-3,ay-16+i,x+5,ay-20+i*1.4);g.stroke();g.strokeStyle='#6a5a52';g.lineWidth=1;g.beginPath();g.moveTo(x-.6,ay-2);g.quadraticCurveTo(x-3.6,ay-16+i,x+4,ay-20+i*1.4);g.stroke();}
  g.strokeStyle='#3a3230';g.lineWidth=3;g.beginPath();g.moveTo(ax-20,ay-4);g.lineTo(ax+18,ay-6);g.stroke();
  mdE(g,ax+24,ay-6,8,5,'#4a3e3a');mdE(g,ax+28,ay-4,5,3,'#3a302c');mdC(g,ax+22,ay-7,1.6,'#120e10');g.strokeStyle='#5a4a42';g.lineWidth=2;g.beginPath();g.moveTo(ax+20,ay-10);g.quadraticCurveTo(ax+18,ay-18,ax+24,ay-22);g.stroke();
  for(let i=0;i<4;i++)mdC(g,ax+(R()-.5)*44,ay-2-R()*4,.9,'#ff8a2a');}];
MD_LOOK.caldera={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/22;i++){const x=R()*W*T,y=R()*H*T,r=50+R()*100,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.5?'rgba(10,6,8,.24)':k<.8?'rgba(140,60,30,.13)':'rgba(170,160,150,.1)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // ropey folds of old cooled flows
    for(let i=0;i<W*H/14;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x0=(cx+R())*T,y0=(cy+R())*T,n=3+Math.floor(R()*4);
      for(let k=0;k<n;k++){const x=x0+k*5,y=y0+(R()-.5)*2;g.strokeStyle='rgba(20,14,16,.55)';g.lineWidth=1.4;g.beginPath();g.arc(x,y,4+R()*2,Math.PI*1.1,Math.PI*1.9);g.stroke();g.strokeStyle='rgba(110,96,96,.35)';g.lineWidth=.7;g.beginPath();g.arc(x,y-1,4,Math.PI*1.2,Math.PI*1.7);g.stroke();}}
    // glowing cracks in the crust, brighter near the lava
    for(let i=0;i<W*H/26;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;mdGlowCrack(g,(cx+R())*T,(cy+R())*T,2+Math.floor(R()*3),R,7);}
    // yellow sulfur crusts
    for(let i=0;i<W*H/50;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x=(cx+R())*T,y=(cy+R())*T,n=10+Math.floor(R()*14);
      for(let k=0;k<n;k++){g.fillStyle=['rgba(220,200,60,.55)','rgba(240,220,110,.5)','rgba(190,170,50,.5)'][k%3];g.beginPath();g.arc(x+(R()-.5)*14,y+(R()-.5)*7,.8+R()*1.4,0,7);g.fill();}}
    // ash grit, glassy flecks, drifting embers
    for(let i=0;i<W*H/2.5;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.3){g.fillStyle=R()<.5?'rgba(14,10,12,.55)':'rgba(120,110,110,.4)';g.beginPath();g.ellipse(x,y,.9+R()*1.2,.6+R()*.6,0,0,7);g.fill();}
      else if(k<.36){g.fillStyle='rgba(200,200,240,.7)';g.fillRect(x,y,1,1);}
      else if(k<.42){mdGlowDot(g,x,y,2.6,'rgba(255,130,40,.55)');g.fillStyle='#ffc060';g.fillRect(x,y,1,1);}}},
  props:[['obsidianshards',3],['ropeflow',3],['sulfurvent',2],['emberbloom',2],['charredbones',1]],density:.02,wet:['obsidianshards','emberbloom'],
  swap(o,r){if(o.kind==='crag')return 'obsidianspire';if(o.kind==='rock')return r<.65?'magmarock':'ropeflow';}};

/* ---- Stormcrown Peaks: wind-torn granite heights: scorched pinnacles, quartz-veined boulders, scree, alpine flowers, old lightning rods ---- */
MD_PIC.stormspire=[70,120,35,110,(g,ax,ay,R,v)=>{mdE(g,ax,ay,24,6,'rgba(0,0,0,.3)');const h=[86,70,96][v%3];
  // a ragged granite pinnacle, its top blackened by lightning, snow caught on a couple of ledges
  const L=[],Rt=[];for(let k=0;k<=6;k++){const t=k/6,w=(1-t)*(20+R()*3)+2;L.push([ax-w+(R()-.5)*4+t*(v-1)*6,ay-h*t]);Rt.push([ax+w*.9+(R()-.5)*4+t*(v-1)*6,ay-h*t]);}
  mdPoly(g,[...L,...Rt.slice().reverse()],'#4a4e58');
  mdPoly(g,[...L,...L.map(([x,y],k)=>[x+(Rt[k][0]-x)*.45,y]).reverse()],'#6c707c');
  const tp=L[6];mdPoly(g,[L[5],tp,Rt[6],Rt[5]],'#26262e');
  g.strokeStyle='rgba(20,22,28,.5)';g.lineWidth=.9;for(let k=1;k<5;k++){if(R()<.4)continue;g.beginPath();g.moveTo(L[k][0]+2,L[k][1]);g.lineTo(L[k][0]+8+R()*6,L[k][1]+3);g.stroke();}
  {const k=3+v%2,x=L[k][0]+3,y=L[k][1]+2;mdPoly(g,[[x-2,y],[x+2,y-3],[x+7,y-2],[x+9,y+1],[x+4,y+3]],'#e8eef4');mdE(g,x+3,y-1,2,.8,'#ffffff');}
  g.strokeStyle='rgba(150,205,255,.85)';g.lineWidth=1;g.beginPath();g.moveTo(tp[0],tp[1]);g.lineTo(tp[0]-3,tp[1]+8);g.lineTo(tp[0]+1,tp[1]+13);g.lineTo(tp[0]-2,tp[1]+20);g.stroke();mdGlowDot(g,tp[0],tp[1],10,'rgba(140,200,255,.35)');
  mdTufts(g,ax,ay,44,10,['#5a7a4a','#6a8a52'],R);for(let i=0;i<6;i++)mdE(g,ax+(R()-.5)*54,ay+(R()-.3)*3,2+R()*2,1.2+R(),'#5a5e68');}];
MD_PIC.granite=[64,52,32,44,(g,ax,ay,R,v)=>{mdBoulder(g,ax,ay,23,22-v*3,['#6a6e78','#62666e','#72747e'][v%3],R,{lichen:1,cracks:1});
  // white quartz veins and fine speckle
  g.strokeStyle='rgba(240,240,245,.75)';g.lineWidth=1.3;g.beginPath();g.moveTo(ax-16,ay-6);g.quadraticCurveTo(ax-4,ay-14,ax+14,ay-10);g.stroke();g.lineWidth=.7;g.beginPath();g.moveTo(ax-6,ay-18);g.lineTo(ax+4,ay-4);g.stroke();
  for(let i=0;i<16;i++){g.fillStyle=R()<.5?'rgba(20,20,24,.5)':'rgba(230,230,236,.55)';g.fillRect(ax+(R()-.5)*36,ay-2-R()*18,1,1);}
  mdTufts(g,ax,ay,40,8,['#5a7a4a','#6a8a52'],R);}];
MD_PIC.splitrock=[70,56,35,48,(g,ax,ay,R,v)=>{mdBoulder(g,ax,ay,25,24-v*2,['#62666e','#6a6e78','#5a5e66'][v%3],R,{lichen:0,cracks:0});
  // a boulder split by a lightning strike: a black scorched gap that still crackles blue
  const top=ay-22+v*2;g.fillStyle='#16161c';g.beginPath();g.moveTo(ax-3,top);g.lineTo(ax+3,top);g.lineTo(ax+1,ay-12);g.lineTo(ax+3,ay);g.lineTo(ax-3,ay);g.lineTo(ax-1,ay-12);g.closePath();g.fill();
  g.fillStyle='rgba(20,20,26,.45)';g.beginPath();g.ellipse(ax,top+2,9,3,0,0,7);g.fill();
  mdGlowDot(g,ax,ay-12,16,'rgba(140,200,255,.35)');g.strokeStyle='#bfe6ff';g.lineWidth=1;g.beginPath();g.moveTo(ax,top);g.lineTo(ax-1.6,top+6);g.lineTo(ax+1,top+11);g.lineTo(ax-.6,ay-2);g.stroke();
  for(let i=0;i<6;i++)mdE(g,ax+(R()-.5)*54,ay+(R()-.3)*3,2+R()*2,1.2+R(),'#5a5e68');}];
MD_PIC.stormscree=[64,26,32,22,(g,ax,ay,R,v)=>{mdE(g,ax,ay,26,5,'rgba(0,0,0,.25)');for(let i=0;i<18;i++){const x=ax+(R()-.5)*50,y=ay-1-R()*7*(1-Math.abs(x-ax)/30),s=1.6+R()*3;mdE(g,x,y,s,s*.65,['#5a5e68','#6e727c','#4a4e56','#80848c'][i%4]);mdE(g,x-s*.3,y-s*.3,s*.4,s*.2,'rgba(255,255,255,.25)');}}];
MD_PIC.alpinegrass=[48,30,24,26,(g,ax,ay,R,v)=>{mdTufts(g,ax,ay,30,16,['#4a6a42','#5e7e4a','#6e8a52'],R);
  for(let i=0;i<4;i++){const x=ax+(R()-.5)*26,y=ay-5-R()*6;const c=[['#f4f4ea','#e8d060'],['#7a8ae0','#f0f0ff'],['#e8e070','#c08a20']][(i+v)%3];for(let p=0;p<5;p++){const a=p/5*6.283;mdE(g,x+Math.cos(a)*1.8,y+Math.sin(a)*1.3,1.5,.9,c[0],a);}mdC(g,x,y,.9,c[1]);}}];
MD_PIC.stormrod=[36,90,18,82,(g,ax,ay,R,v)=>{mdE(g,ax,ay,12,4,'rgba(0,0,0,.3)');
  // an ancient iron rod set in a cairn by the old storm-watchers, still catching sparks
  for(const [w,y] of [[12,0],[10,-6],[8,-11]])mdE(g,ax,ay+y-3,w,4,'#5a5e68');
  g.fillStyle='#3a3432';g.fillRect(ax-1.6,ay-70,3.2,58);g.fillStyle='#6a5a4a';g.fillRect(ax-1.6,ay-70,1.2,58);
  for(let i=0;i<3;i++){g.fillStyle='#4a3e36';g.fillRect(ax-4,ay-30-i*12,8,2);}
  mdPoly(g,[[ax-3,ay-70],[ax,ay-78],[ax+3,ay-70]],'#3a3432');mdGlowDot(g,ax,ay-76,14,'rgba(140,200,255,.45)');
  g.strokeStyle='#bfe6ff';g.lineWidth=1;for(let i=0;i<3;i++){const a=-Math.PI/2+(i-1)*.9;g.beginPath();g.moveTo(ax,ay-77);g.lineTo(ax+Math.cos(a)*5+(R()-.5)*3,ay-77+Math.sin(a)*5);g.lineTo(ax+Math.cos(a)*9,ay-77+Math.sin(a)*9);g.stroke();}}];
MD_PIC.eaglenest=[56,32,28,26,(g,ax,ay,R,v)=>{mdE(g,ax,ay,20,4,'rgba(0,0,0,.3)');mdE(g,ax,ay-5,18,7,'#5a4632');
  for(let i=0;i<26;i++){const a=R()*6.28,r=10+R()*8;g.strokeStyle=i%2?'#6a5238':'#4a3828';g.lineWidth=1.1;g.beginPath();g.moveTo(ax+Math.cos(a)*r,ay-5+Math.sin(a)*r*.4);g.lineTo(ax+Math.cos(a+.8)*r,ay-5+Math.sin(a+.8)*r*.4);g.stroke();}
  mdE(g,ax,ay-7,11,4,'#2e2418');for(let i=0;i<2+v%2;i++){mdE(g,ax-4+i*4,ay-8,2.6,3.2,'#e8e4d8');mdC(g,ax-4.8+i*4,ay-9,.6,'#8a7a5a');}
  mdE(g,ax+12,ay-8,2.4,1,'#d8d0c0',.6);}];
MD_LOOK.storm={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/20;i++){const x=R()*W*T,y=R()*H*T,r=50+R()*100,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.5?'rgba(10,12,18,.2)':k<.8?'rgba(90,120,80,.13)':'rgba(220,226,236,.12)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // a rough stone wash over the open ground so the old square tiling fades out
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(at(x,y)!==0)continue;g.fillStyle=['rgba(92,96,104,.62)','rgba(86,90,98,.62)','rgba(98,100,108,.62)'][Math.floor(R()*3)];g.fillRect(x*T-1,y*T-1,T+2,T+2);}
    // weathered granite slabs that break up the old tiling
    for(let i=0;i<W*H/6;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x=(cx+R())*T,y=(cy+R())*T,rx=6+R()*12,ry=rx*.5;
      g.fillStyle=R()<.5?'rgba(110,114,124,.35)':'rgba(70,74,82,.35)';g.beginPath();for(let k=0;k<6;k++){const a=k/6*6.283,rr=.75+R()*.35;g.lineTo(x+Math.cos(a)*rx*rr,y+Math.sin(a)*ry*rr);}g.closePath();g.fill();
      g.strokeStyle='rgba(200,204,212,.3)';g.lineWidth=.7;g.beginPath();g.moveTo(x-rx*.6,y-ry*.4);g.lineTo(x+rx*.4,y-ry*.6);g.stroke();}
    // tough mountain turf, snow scraps and rain puddles
    for(let i=0;i<W*H/14;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const n=18+Math.floor(R()*24),rad=T*(.5+R());
      for(let k=0;k<n;k++){const a=R()*6.283,d=Math.sqrt(R())*rad,x=(cx+.5)*T+Math.cos(a)*d,y=(cy+.5)*T+Math.sin(a)*d;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;g.fillStyle=k%3?'rgba(80,110,64,.5)':'rgba(110,140,80,.5)';g.beginPath();g.arc(x,y,1.3+R()*1.3,0,7);g.fill();}}
    for(let i=0;i<W*H/60;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const rx=5+R()*10;g.fillStyle='rgba(236,240,246,.75)';g.beginPath();g.ellipse(x,y,rx,rx*.4,0,0,7);g.fill();g.fillStyle='rgba(150,170,200,.35)';g.beginPath();g.ellipse(x+1,y+1.4,rx*.8,rx*.16,0,0,7);g.fill();}
    for(let i=0;i<W*H/70;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const rx=5+R()*8;g.fillStyle='rgba(40,50,64,.45)';g.beginPath();g.ellipse(x,y,rx,rx*.42,0,0,7);g.fill();g.fillStyle='rgba(170,190,215,.45)';g.beginPath();g.ellipse(x-rx*.3,y-1,rx*.4,rx*.12,0,0,7);g.fill();}
    // lightning scorch marks: a dark star with a blue sheen
    for(let i=0;i<W*H/120;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;g.strokeStyle='rgba(16,16,22,.6)';g.lineWidth=1.4;
      for(let k=0;k<7;k++){const a=R()*6.28,l=5+R()*9;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l*.5);g.stroke();}mdGlowDot(g,x,y,6,'rgba(120,180,255,.35)');}
    // gravel and grit
    for(let i=0;i<W*H/2.5;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.35){g.fillStyle=R()<.5?'rgba(40,42,48,.55)':'rgba(170,174,182,.5)';g.beginPath();g.ellipse(x,y,.9+R()*1.4,.6+R()*.7,0,0,7);g.fill();}
      else if(k<.45){g.strokeStyle='rgba(90,120,70,.55)';g.lineWidth=.8;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*2,y-3-R()*2);g.stroke();}}},
  props:[['stormscree',3],['alpinegrass',4],['eaglenest',1],['stormrod',1]],density:.02,wet:['alpinegrass'],
  swap(o,r){if(o.kind==='crag')return r<.6?'stormspire':'granite';if(o.kind==='rock')return r<.75?'granite':'splitrock';}};

/* ---- Molten Depths: tunnels under the caldera: hexagonal basalt columns, slag rocks dripping fire, fire crystals, old mine carts ---- */
MD_PIC.hexbasalt=[74,110,37,100,(g,ax,ay,R,v)=>{mdE(g,ax,ay,26,7,'rgba(0,0,0,.45)');mdGlowDot(g,ax,ay-6,28,'rgba(255,100,30,.2)');
  // a cluster of six-sided basalt columns of different heights, glowing seams between them
  const cols=v===1?[[-16,46,8],[-4,70,9],[10,56,8],[20,34,7]]:[[-18,38,7],[-6,58,8],[6,80,9],[18,50,8],[-2,30,7]];
  for(const [dx,h,w] of cols.sort((a,b)=>a[1]<b[1]?1:-1).reverse().sort(()=>0)){const x=ax+dx,top=ay-h*(.9+R()*.15),hw=w*.5;
    mdPoly(g,[[x-w,ay-2],[x-w,top],[x-hw,top-3],[x+hw,top-3],[x+w,top],[x+w,ay-2]],'#241e22');mdPoly(g,[[x-w,ay-2],[x-w,top],[x-hw,top-3],[x-hw+1,ay-4]],'#3a3036');
    mdPoly(g,[[x-w,top],[x-hw,top-3],[x+hw,top-3],[x+w,top],[x+hw,top+3],[x-hw,top+3]],'#4a3e42');
    g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=.7;for(let k=1;k<4;k++){const y=top+(ay-top)*k/4+(R()-.5)*3;g.beginPath();g.moveTo(x-w,y);g.lineTo(x+w,y+1);g.stroke();}
    g.strokeStyle='rgba(255,120,30,.75)';g.lineWidth=1;g.beginPath();g.moveTo(x+w,top+2);g.lineTo(x+w,ay-4);g.stroke();}
  for(let i=0;i<8;i++)mdE(g,ax+(R()-.5)*56,ay+(R()-.3)*3,2+R()*2.4,1+R(),R()<.5?'#1a1418':'#3a3034');}];
MD_PIC.slagrock=[64,58,32,50,(g,ax,ay,R,v)=>{mdE(g,ax,ay,24,6,'rgba(0,0,0,.45)');
  mdBoulder(g,ax,ay,23,24-v*3,['#2e2628','#362c2e','#2a2224'][v%3],R,{lichen:0,cracks:0});
  // glowing cracks, and a little molten slag pooled in a hollow on its shoulder, one thin drip running down
  mdGlowCrack(g,ax-14,ay-12+v*2,3,R,6);mdGlowCrack(g,ax+6,ay-6,2,R,5);
  const top=ay-20+v*3,px=ax+6;mdGlowDot(g,px,top+2,14,'rgba(255,120,30,.35)');mdE(g,px,top+2,6,2,'#ff6a1a');mdE(g,px-1.4,top+1.5,3,1,'#ffc050');
  g.strokeStyle='#ff6a1a';g.lineWidth=1.3;g.lineCap='round';g.beginPath();g.moveTo(px+5,top+3);g.quadraticCurveTo(px+7,top+8,px+6,top+12);g.stroke();mdC(g,px+6,top+12.6,1.1,'#ff8a2a');}];
MD_PIC.firecrystal=[56,62,28,56,(g,ax,ay,R,v)=>{mdE(g,ax,ay,18,5,'rgba(0,0,0,.4)');mdGlowDot(g,ax,ay-18,28,'rgba(255,120,40,.35)');
  const c=[['#c03a10','#ff8a3a','#ffd090','#fff4d0'],['#b02a20','#ff6a3a','#ffb080','#fff0e0'],['#c05a10','#ffaa3a','#ffe090','#fffbe0']][v%3];
  for(const [dx,h,w,a] of [[-10,22,4,-.4],[9,28,4.6,.32],[0,40,6,.02],[-3,18,3.6,-.1],[16,14,3,.7]])mdShard(g,ax+dx,ay-2,h*(.9+R()*.2),w,a,c,R);
  for(let i=0;i<6;i++)mdE(g,ax+(R()-.5)*34,ay+(R()-.3)*2,2+R()*2,1+R(),'#2a2224');}];
MD_PIC.slagcart=[64,46,32,40,(g,ax,ay,R,v)=>{mdE(g,ax,ay,24,5,'rgba(0,0,0,.45)');
  // an abandoned ore cart, tipped a little off its broken rails, still full of glowing ore
  g.strokeStyle='#4a3e3a';g.lineWidth=2;g.beginPath();g.moveTo(ax-30,ay+2);g.lineTo(ax+28,ay-2);g.moveTo(ax-30,ay+6);g.lineTo(ax+10,ay+3);g.stroke();
  for(let i=0;i<5;i++){g.fillStyle='#3a2a22';g.fillRect(ax-26+i*12,ay-1,4,8);}
  g.save();g.translate(ax,ay-6);g.rotate(-.08);mdPoly(g,[[-18,-18],[18,-18],[14,2],[-14,2]],'#4a3a34');mdPoly(g,[[-18,-18],[-4,-18],[-3,2],[-14,2]],'#5a4a42');
  g.fillStyle='#2a2220';g.fillRect(-18,-19,36,2.4);g.fillRect(-16,-8,32,1.6);for(const x of [-12,10]){mdC(g,x,4,4.4,'#2a2220');mdC(g,x,4,1.6,'#5a4a42');}
  for(let i=0;i<9;i++){const x=-14+R()*28,y=-19-R()*6;mdE(g,x,y,3.2,2.4,i%3?'#3a3034':'#ff7a2a');}mdGlowDot(g,0,-20,16,'rgba(255,120,40,.35)');g.restore();}];
MD_PIC.ironchains=[46,70,23,62,(g,ax,ay,R,v)=>{mdE(g,ax,ay,14,4,'rgba(0,0,0,.4)');
  // a rusted iron post with broken chains hanging from it, the links heat-glowing at the bottom
  g.fillStyle='#3a3230';g.fillRect(ax-3,ay-56,6,56);g.fillStyle='#5a4a42';g.fillRect(ax-3,ay-56,2,56);g.fillStyle='#2a2220';g.fillRect(ax-5,ay-58,10,4);
  for(const d of [-1,1]){let x=ax+d*3,y=ay-50;for(let k=0;k<6;k++){x+=d*1.6;y+=5;g.strokeStyle=k>3?'#ff7a2a':'#6a5248';g.lineWidth=1.3;g.beginPath();g.ellipse(x,y,k%2?1.4:2.4,k%2?2.4:1.4,0,0,7);g.stroke();}}}];
MD_PIC.embercoals=[48,24,24,20,(g,ax,ay,R,v)=>{mdGlowDot(g,ax,ay-2,20,'rgba(255,100,30,.35)');for(let i=0;i<12;i++){const x=ax+(R()-.5)*32,y=ay-1-R()*5;mdE(g,x,y,2.4+R()*2,1.6+R(),i%3?'#2a2224':'#ff6a1a');if(i%3===0)mdE(g,x-.6,y-.4,1,.6,'#ffd080');}}];
MD_LOOK.molten={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/20;i++){const x=R()*W*T,y=R()*H*T,r=40+R()*90,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.6?'rgba(6,2,4,.26)':'rgba(200,70,20,.13)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // the tops of buried basalt columns: hexagon tiles here and there
    for(let i=0;i<W*H/9;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x=(cx+R())*T,y=(cy+R())*T,r=4+R()*4;
      g.fillStyle='rgba(50,40,44,.55)';g.beginPath();for(let k=0;k<6;k++){const a=k/6*6.283;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r*.55);}g.closePath();g.fill();g.strokeStyle='rgba(10,6,8,.6)';g.lineWidth=.8;g.stroke();}
    // glowing cracks
    for(let i=0;i<W*H/20;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;mdGlowCrack(g,(cx+R())*T,(cy+R())*T,2+Math.floor(R()*3),R,7);}
    // soot, slag beads and embers
    for(let i=0;i<W*H/2.5;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.3){g.fillStyle=R()<.5?'rgba(10,6,8,.55)':'rgba(110,96,96,.4)';g.beginPath();g.ellipse(x,y,.9+R()*1.3,.6+R()*.6,0,0,7);g.fill();}
      else if(k<.38){mdGlowDot(g,x,y,2.6,'rgba(255,120,40,.55)');g.fillStyle='#ffc060';g.fillRect(x,y,1,1);}}},
  props:[['embercoals',3],['firecrystal',2],['ironchains',1],['slagcart',1]],density:.018,wet:['firecrystal','embercoals'],
  swap(o,r){if(o.kind==='crag')return 'hexbasalt';if(o.kind==='rock')return r<.6?'slagrock':'hexbasalt';}};

/* ---- Starfall Expanse: where stars came down: meteorites in their craters, star shards, floating monoliths, glowing star-grass ---- */
MD_PIC.meteorite=[70,54,35,44,(g,ax,ay,R,v)=>{
  // a ring of thrown-up earth, and the dark iron stone in it, cracked with blue-white light
  g.fillStyle='rgba(20,20,40,.55)';g.beginPath();g.ellipse(ax,ay-2,30,9,0,0,7);g.fill();g.strokeStyle='rgba(140,140,200,.5)';g.lineWidth=2.4;g.beginPath();g.ellipse(ax,ay-2,30,9,0,Math.PI*1.05,Math.PI*1.95);g.stroke();
  mdBoulder(g,ax,ay-2,18,18-v*2,['#2e2c3a','#34323e','#282634'][v%3],R,{lichen:0,cracks:0});
  mdGlowDot(g,ax,ay-12,22,'rgba(150,190,255,.35)');let x=ax-10,y=ay-14;g.lineCap='round';const pts=[[x,y]];for(let i=0;i<4;i++){x+=5+R()*2;y+=(R()-.5)*6;pts.push([x,y]);}
  for(const [w,c] of [[3,'rgba(150,190,255,.4)'],[1.4,'#bfe0ff'],[.6,'#ffffff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();pts.forEach(([a,b],k)=>k?g.lineTo(a,b):g.moveTo(a,b));g.stroke();}
  for(let i=0;i<5;i++)mdC(g,ax+(R()-.5)*50,ay-2+(R()-.5)*6,.9,'#d8e8ff');}];
MD_PIC.starshard=[56,90,28,82,(g,ax,ay,R,v)=>{mdE(g,ax,ay,18,5,'rgba(10,10,30,.4)');mdGlowDot(g,ax,ay-30,34,'rgba(170,190,255,.3)');
  const c=[['#6a70c8','#b8c4ff','#eef0ff','#ffffff'],['#7a62c8','#c8b4ff','#f4eeff','#ffffff'],['#5a88c8','#b4d8ff','#eef8ff','#ffffff']][v%3];
  for(const [dx,h,w,a] of [[-10,34,5,-.35],[2,64,8,.04],[12,40,5,.3],[-4,22,4,-.1]])mdShard(g,ax+dx,ay-2,h*(.9+R()*.2),w,a,c,R);
  for(let i=0;i<4;i++){const x=ax+(R()-.5)*40,y=ay-20-R()*50;g.fillStyle='#ffffff';g.fillRect(x-.5,y-2,1,4);g.fillRect(x-2,y-.5,4,1);}}];
MD_PIC.monolith=[56,108,28,100,(g,ax,ay,R,v)=>{mdE(g,ax,ay,16,5,'rgba(10,10,30,.45)');
  // a rune-cut stone hanging in the air over its broken base, small stones orbiting it
  mdPoly(g,[[ax-14,ay],[ax-12,ay-8],[ax+12,ay-9],[ax+14,ay]],'#2a2a40');mdPoly(g,[[ax-12,ay-8],[ax+12,ay-9],[ax+9,ay-11],[ax-9,ay-10]],'#4a4a6a');
  const b=ay-22;mdGlowDot(g,ax,b-30,30,'rgba(150,170,255,.3)');
  mdPoly(g,[[ax-10,b],[ax-12,b-46],[ax-4,b-62],[ax+8,b-58],[ax+11,b-40],[ax+9,b]],'#2e2e48');mdPoly(g,[[ax-10,b],[ax-12,b-46],[ax-4,b-62],[ax-1,b-60],[ax-1,b]],'#44446a');
  g.strokeStyle='#b8c8ff';g.lineWidth=1.3;g.beginPath();g.moveTo(ax-4,b-48);g.lineTo(ax+2,b-40);g.lineTo(ax-4,b-32);g.moveTo(ax-1,b-26);g.lineTo(ax+4,b-20);g.moveTo(ax-5,b-16);g.lineTo(ax+3,b-12);g.stroke();
  g.strokeStyle='rgba(200,210,255,.35)';g.lineWidth=.7;g.beginPath();g.ellipse(ax,b-30,22,6,-.2,0,7);g.stroke();for(let i=0;i<3;i++){const a=i*2.1+v;mdC(g,ax+Math.cos(a)*22,b-30+Math.sin(a)*6-Math.cos(a)*4,1.8,'#8a8ab8');}
  for(let i=0;i<4;i++)mdC(g,ax+(R()-.5)*10,b+3+i*4,.8,'rgba(200,210,255,.7)');}];
MD_PIC.stargrass=[44,30,22,26,(g,ax,ay,R,v)=>{for(let i=0;i<12;i++){const x=ax+(R()-.5)*30,h=6+R()*12,l=(R()-.5)*5;g.strokeStyle=i%2?'#4a5aa0':'#5a6ab8';g.lineWidth=1.1;g.beginPath();g.moveTo(x,ay);g.quadraticCurveTo(x+l*.3,ay-h*.6,x+l,ay-h);g.stroke();
    if(i%3===0){mdGlowDot(g,x+l,ay-h,4,'rgba(170,200,255,.6)');mdC(g,x+l,ay-h,.9,'#ffffff');}}}];
MD_PIC.moonbloom=[40,32,20,28,(g,ax,ay,R,v)=>{mdTufts(g,ax,ay,22,8,['#3a4a7a','#4a5a8a'],R);
  for(let i=0;i<3;i++){const x=ax-8+i*8+(R()-.5)*3,y=ay-10-R()*8;g.strokeStyle='#4a5a8a';g.lineWidth=1;g.beginPath();g.moveTo(x,ay);g.lineTo(x,y);g.stroke();mdGlowDot(g,x,y,8,'rgba(220,230,255,.45)');
    for(let p=0;p<6;p++){const a=p/6*6.283;mdE(g,x+Math.cos(a)*2.6,y+Math.sin(a)*1.9,2.2,1.1,'#eef0ff',a);}mdC(g,x,y,1.2,'#b8c8ff');}}];
MD_PIC.fallenstar=[50,34,25,28,(g,ax,ay,R,v)=>{g.fillStyle='rgba(16,16,36,.6)';g.beginPath();g.ellipse(ax,ay-2,20,6,0,0,7);g.fill();g.strokeStyle='rgba(140,140,200,.5)';g.lineWidth=1.6;g.beginPath();g.ellipse(ax,ay-2,20,6,0,Math.PI*1.05,Math.PI*1.95);g.stroke();
  // a little star fragment still burning in its scorched hole
  mdGlowDot(g,ax,ay-6,20,'rgba(255,240,200,.45)');g.fillStyle='#fff6d8';g.beginPath();for(let p=0;p<10;p++){const a=p*Math.PI/5-Math.PI/2,r=p%2?2.4:6;g.lineTo(ax+Math.cos(a)*r,ay-6+Math.sin(a)*r);}g.closePath();g.fill();mdC(g,ax,ay-6,1.8,'#ffffff');}];
MD_PIC.orrery=[56,62,28,56,(g,ax,ay,R,v)=>{mdE(g,ax,ay,16,4,'rgba(10,10,30,.45)');
  // a broken brass star-gazer's orrery, left by those who came to watch the stars fall
  g.fillStyle='#6a5230';g.fillRect(ax-2,ay-30,4,30);mdE(g,ax,ay-1,9,3,'#5a4428');
  g.strokeStyle='#c8a050';g.lineWidth=1.4;g.beginPath();g.ellipse(ax,ay-38,16,6,-.3,0,7);g.stroke();g.beginPath();g.ellipse(ax,ay-38,10,12,.5,0,5);g.stroke();
  mdC(g,ax,ay-38,4,'#e8c060');mdC(g,ax-1,ay-39,1.4,'#fff0b0');mdC(g,ax+15,ay-42,2,'#8aa8e8');mdC(g,ax-7,ay-28,1.6,'#e88a6a');
  mdE(g,ax+14,ay-1,4,1.4,'#c8a050',.3);}];
MD_LOOK.starfall={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/20;i++){const x=R()*W*T,y=R()*H*T,r=50+R()*110,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.5?'rgba(8,8,24,.24)':k<.8?'rgba(110,120,220,.13)':'rgba(190,160,240,.1)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // old craters, big and small
    for(let i=0;i<W*H/40;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x=(cx+R())*T,y=(cy+R())*T,rx=8+R()*18,ry=rx*.42;
      g.fillStyle='rgba(16,16,40,.4)';g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.strokeStyle='rgba(150,150,210,.35)';g.lineWidth=1.6;g.beginPath();g.ellipse(x,y,rx,ry,0,Math.PI*1.05,Math.PI*1.95);g.stroke();
      g.strokeStyle='rgba(10,10,30,.45)';g.lineWidth=1.2;g.beginPath();g.ellipse(x,y,rx,ry,0,.1,Math.PI-.1);g.stroke();}
    // streaks scorched by falling stars
    for(let i=0;i<W*H/60;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const l=18+R()*30,a=-.3+R()*.6;
      const gr=g.createLinearGradient(x,y,x+Math.cos(a)*l,y+Math.sin(a)*l*.5);gr.addColorStop(0,'rgba(10,10,30,0)');gr.addColorStop(1,'rgba(10,10,30,.5)');g.strokeStyle=gr;g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l*.5);g.stroke();}
    // faint constellation lines drawn on the ground in silver, and starlight specks
    for(let i=0;i<W*H/80;i++){const x0=R()*W*T,y0=R()*H*T;if(at(Math.floor(x0/T),Math.floor(y0/T))!==0)continue;let x=x0,y=y0;g.strokeStyle='rgba(200,210,255,.22)';g.lineWidth=.7;g.beginPath();g.moveTo(x,y);
      const st=[[x,y]];for(let k=0;k<3+Math.floor(R()*3);k++){x+=(R()-.5)*30;y+=(R()-.5)*14;g.lineTo(x,y);st.push([x,y]);}g.stroke();for(const [a,b] of st){mdGlowDot(g,a,b,3,'rgba(220,230,255,.6)');g.fillStyle='#ffffff';g.fillRect(a,b,1,1);}}
    for(let i=0;i<W*H/2.5;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const k=R();
      if(k<.22){g.fillStyle='rgba(240,244,255,.85)';g.fillRect(x,y,1,1);}else if(k<.3){g.fillStyle=['#8a9aff','#c8a8ff','#a8d8ff'][Math.floor(R()*3)];g.beginPath();g.arc(x,y,.9,0,7);g.fill();}
      else if(k<.42){g.strokeStyle='rgba(80,96,170,.55)';g.lineWidth=.8;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*2,y-3-R()*3);g.stroke();}}},
  props:[['stargrass',4],['moonbloom',3],['fallenstar',2],['starshard',1],['orrery',1]],density:.02,wet:['stargrass','moonbloom'],
  swap(o,r){if(o.kind==='rock'||o.kind==='crag')return r<.7?'meteorite':r<.88?'monolith':'starshard';}};

/* ---- Emberkeep: the guild-war castle: dressed stone columns, guild banners, braziers, weapon racks, shields and cannonballs ---- */
function mdDressedCol(g,ax,ay,h,w,col,R){mdE(g,ax,ay,w+6,4,'rgba(0,0,0,.35)');
  // a base, a fluted shaft with mortar lines, and a capital
  mdPoly(g,[[ax-w-3,ay],[ax-w-3,ay-6],[ax+w+3,ay-6],[ax+w+3,ay]],mdShade(col,.6));mdPoly(g,[[ax-w-3,ay-6],[ax+w+3,ay-6],[ax+w+1,ay-9],[ax-w-1,ay-9]],mdShade(col,1.15));
  g.fillStyle=mdShade(col,.72);g.fillRect(ax-w,ay-h,w*2,h-9);g.fillStyle=col;g.fillRect(ax-w,ay-h,w*.9,h-9);g.fillStyle=mdShade(col,1.2);g.fillRect(ax-w+1.4,ay-h,1.6,h-9);
  g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=.7;for(let y=ay-16;y>ay-h;y-=9){g.beginPath();g.moveTo(ax-w,y);g.lineTo(ax+w,y);g.stroke();}
  for(let i=0;i<3;i++){g.beginPath();g.moveTo(ax-w*.3+i*w*.5,ay-h+2);g.lineTo(ax-w*.3+i*w*.5,ay-10);g.stroke();}
  mdPoly(g,[[ax-w-3,ay-h],[ax-w-3,ay-h-5],[ax+w+3,ay-h-5],[ax+w+3,ay-h]],mdShade(col,.65));mdPoly(g,[[ax-w-3,ay-h-5],[ax+w+3,ay-h-5],[ax+w+1,ay-h-8],[ax-w-1,ay-h-8]],mdShade(col,1.2));
  for(let i=0;i<3;i++)mdE(g,ax-w+R()*w*2,ay-10-R()*(h-20),1.6,1,'rgba(90,110,70,.55)');}
MD_PIC.keepcolumn=[56,100,28,92,(g,ax,ay,R,v)=>{const col=['#7a7682','#827e8a','#726e7c'][v%3];mdDressedCol(g,ax,ay,74+v*3,13,col,R);
  // iron bands round the shaft, and on some a wall sconce with a small flame, or a crack with moss
  for(const y of [ay-24,ay-58]){g.fillStyle='#2e2a30';g.fillRect(ax-13.5,y,27,3);g.fillStyle='#5a5660';g.fillRect(ax-13.5,y,27,1);for(let k=0;k<4;k++)mdC(g,ax-9+k*6,y+1.5,.8,'#8a8690');}
  if(v===0){const y=ay-44;g.fillStyle='#2e2a30';g.fillRect(ax+11,y,6,2);g.fillRect(ax+15,y-6,2,8);mdGlowDot(g,ax+16,y-10,14,'rgba(255,160,60,.4)');g.fillStyle='#ff9a2a';g.beginPath();g.moveTo(ax+13.6,y-6);g.quadraticCurveTo(ax+15,y-12,ax+16,y-15);g.quadraticCurveTo(ax+17.4,y-11,ax+18.4,y-6);g.fill();mdE(g,ax+16,y-8,1.2,2,'#fff0b0');}
  if(v===2){g.strokeStyle='rgba(20,18,24,.7)';g.lineWidth=1;g.beginPath();g.moveTo(ax-5,ay-70);g.lineTo(ax+1,ay-62);g.lineTo(ax-3,ay-50);g.lineTo(ax+2,ay-40);g.stroke();mdE(g,ax-6,ay-12,4,2.4,'#4a6a3a');mdE(g,ax-4,ay-14,2.4,1.4,'#6a8a4a');}}];
MD_PIC.bannercol=[48,100,24,92,(g,ax,ay,R,v)=>{mdDressedCol(g,ax,ay,76,10,'#76727e',R);
  // a guild banner hung from the capital: red and gold, or blue and silver
  const c=[['#a8302a','#e8c050'],['#2a4a9a','#d8d8e0'],['#3a6a3a','#e8c050']][v%3];g.fillStyle='#3a2a1e';g.fillRect(ax-10,ay-78,20,2);
  g.fillStyle=c[0];g.beginPath();g.moveTo(ax-9,ay-76);g.lineTo(ax+9,ay-76);g.lineTo(ax+9,ay-34);g.lineTo(ax,ay-40);g.lineTo(ax-9,ay-34);g.closePath();g.fill();
  g.fillStyle='rgba(0,0,0,.2)';g.fillRect(ax+3,ay-76,6,40);g.strokeStyle=c[1];g.lineWidth=1.2;g.strokeRect(ax-7,ay-73,14,1);
  g.fillStyle=c[1];g.beginPath();g.moveTo(ax,ay-66);g.lineTo(ax+5,ay-58);g.lineTo(ax,ay-50);g.lineTo(ax-5,ay-58);g.closePath();g.fill();mdC(g,ax,ay-58,1.8,c[0]);},.01];
MD_PIC.brazierpost=[48,90,24,82,(g,ax,ay,R,v)=>{mdDressedCol(g,ax,ay,44,9,'#76727e',R);
  // an iron fire bowl on top
  const y=ay-52;mdGlowDot(g,ax,y-10,30,'rgba(255,150,60,.35)');g.fillStyle='#2a2626';g.beginPath();g.moveTo(ax-12,y);g.quadraticCurveTo(ax,y+10,ax+12,y);g.closePath();g.fill();mdE(g,ax,y,12,3,'#3a3434');
  for(let i=0;i<5;i++){const x=ax-8+i*4,h=8+R()*10;g.fillStyle=i%2?'#ff8a2a':'#ffb040';g.beginPath();g.moveTo(x-3,y);g.quadraticCurveTo(x-2,y-h*.6,x,y-h);g.quadraticCurveTo(x+2,y-h*.6,x+3,y);g.fill();}mdE(g,ax,y-3,5,2.4,'#fff0b0');}];
MD_PIC.weaponrack=[60,52,30,46,(g,ax,ay,R,v)=>{mdE(g,ax,ay,24,5,'rgba(0,0,0,.35)');
  g.fillStyle='#5a4028';g.fillRect(ax-22,ay-30,3,30);g.fillRect(ax+19,ay-30,3,30);g.fillRect(ax-22,ay-30,44,3);g.fillRect(ax-22,ay-8,44,3);g.fillStyle='#7a5a38';g.fillRect(ax-22,ay-30,44,1.2);
  // spears, a sword and an axe leaning in it
  for(let i=0;i<5;i++){const x=ax-16+i*8;g.strokeStyle='#6a5034';g.lineWidth=1.8;g.beginPath();g.moveTo(x,ay-2);g.lineTo(x+2,ay-42);g.stroke();
    if(i%2===0){g.fillStyle='#c8ccd4';g.beginPath();g.moveTo(x+.6,ay-42);g.lineTo(x+2,ay-50);g.lineTo(x+3.4,ay-42);g.closePath();g.fill();}
    else{g.fillStyle='#b8bcc4';g.fillRect(x-1,ay-44,6,5);g.fillStyle='#e0e4ea';g.fillRect(x-1,ay-44,6,1.4);}}}];
MD_PIC.shieldstack=[48,36,24,30,(g,ax,ay,R,v)=>{mdE(g,ax,ay,18,4,'rgba(0,0,0,.35)');
  for(let i=0;i<3;i++){const x=ax-10+i*10,y=ay-10+(i%2)*2,c=['#a8302a','#2a4a9a','#6a5a3a'][(i+v)%3];mdE(g,x,y,8,10,'#3a3030');mdE(g,x,y,7,9,c);mdE(g,x-2,y-3,3,3,'rgba(255,255,255,.2)');mdC(g,x,y,2.2,'#c8b070');}}];
MD_PIC.cannonballs=[40,26,20,22,(g,ax,ay,R,v)=>{mdE(g,ax,ay,14,3.6,'rgba(0,0,0,.35)');for(const [x,y] of [[-8,-3],[0,-3],[8,-3],[-4,-9],[4,-9],[0,-15]]){mdC(g,ax+x,ay+y,4.4,'#2a2a30');mdC(g,ax+x-1.4,ay+y-1.4,1.4,'#6a6a74');}}];
MD_PIC.warbarrels=[48,40,24,34,(g,ax,ay,R,v)=>{mdE(g,ax,ay,18,4,'rgba(0,0,0,.35)');
  for(const [x,y] of [[-8,0],[8,0],[0,-14]]){const bx=ax+x,by=ay+y;g.fillStyle='#6a4a2a';g.beginPath();g.moveTo(bx-7,by);g.quadraticCurveTo(bx-9,by-7,bx-7,by-14);g.lineTo(bx+7,by-14);g.quadraticCurveTo(bx+9,by-7,bx+7,by);g.closePath();g.fill();
    g.fillStyle='#8a6438';g.fillRect(bx-6,by-13,4,12);g.fillStyle='#3a3030';g.fillRect(bx-8,by-11,16,1.6);g.fillRect(bx-8,by-4,16,1.6);mdE(g,bx,by-14,7,2.2,'#7a5432');}}];
MD_LOOK.keep={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/20;i++){const x=R()*W*T,y=R()*H*T,r=40+R()*80,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.55?'rgba(14,12,18,.2)':'rgba(200,160,110,.1)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // worn and cracked flagstones, some replaced with darker ones
    for(let i=0;i<W*H/5;i++){const cx=Math.floor(R()*W),cy=Math.floor(R()*H);const t=at(cx,cy);if(t===3||t<0)continue;const x=(cx+R()*.6)*T,y=(cy+R()*.6)*T,w=8+R()*10,h=6+R()*6,k=R();
      g.fillStyle=k<.5?'rgba(40,36,46,.28)':'rgba(140,134,150,.2)';g.fillRect(x,y,w,h);if(k<.25){g.strokeStyle='rgba(20,18,24,.45)';g.lineWidth=.7;g.beginPath();g.moveTo(x+1,y+1);g.lineTo(x+w*.5,y+h*.6);g.lineTo(x+w-1,y+h*.4);g.stroke();}}
    // straw, soot from old fires, dropped arrows
    for(let i=0;i<W*H/2.5;i++){const x=R()*W*T,y=R()*H*T;const t=at(Math.floor(x/T),Math.floor(y/T));if(t===3||t<0)continue;const k=R();
      if(k<.06){g.strokeStyle='rgba(210,180,100,.6)';g.lineWidth=.8;const a=R()*3;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*5,y+Math.sin(a)*2.5);g.stroke();}
      else if(k<.075){g.strokeStyle='rgba(90,70,50,.7)';g.lineWidth=.8;const a=R()*3;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*9,y+Math.sin(a)*4);g.stroke();g.fillStyle='#c8c8d0';g.fillRect(x+Math.cos(a)*9-1,y+Math.sin(a)*4-1,2,2);}
      else if(k<.1){g.fillStyle='rgba(20,16,18,.3)';g.beginPath();g.ellipse(x,y,3+R()*5,1.6+R()*2,0,0,7);g.fill();}
      else if(k<.3){g.fillStyle=R()<.5?'rgba(30,28,34,.35)':'rgba(170,166,180,.3)';g.fillRect(x,y,1,1);}}},
  props:[['weaponrack',2],['shieldstack',2],['cannonballs',2],['warbarrels',2]],density:.01,
  swap(o,r){if(o.kind==='pillar'||o.kind==='rock')return r<.62?'keepcolumn':r<.86?'bannercol':'brazierpost';}};

/* ---- Ember Arena: a sun-baked fighting pit: sandstone columns, champion statues, torch posts, dummies, dropped weapons, amphorae ---- */
MD_PIC.arenacol=[40,96,20,88,(g,ax,ay,R,v)=>{mdDressedCol(g,ax,ay,74+v*4,8,['#b8986a','#c0a072','#ae8e62'][v%3],R);
  // a red cloth wrapped round it, chipped by blows
  if(v!==1){g.fillStyle='#a8302a';g.beginPath();g.moveTo(ax-8,ay-44);g.lineTo(ax+8,ay-48);g.lineTo(ax+8,ay-42);g.lineTo(ax-8,ay-38);g.closePath();g.fill();g.fillStyle='#e8c050';g.fillRect(ax-8,ay-41,16,.8);}
  for(let i=0;i<3;i++)mdE(g,ax+(R()<.5?-8:8),ay-20-R()*40,1.6,2.4,'rgba(60,40,24,.5)');}];
MD_PIC.statuecol=[48,112,24,104,(g,ax,ay,R,v)=>{mdDressedCol(g,ax,ay,52,9,'#b8986a',R);
  // a bronze champion on the plinth, raising a sword
  const y=ay-60,c='#8a6a3a',d='#5a4426',l='#b8925a';g.fillStyle=d;g.fillRect(ax-4,y-14,3,14);g.fillRect(ax+1,y-14,3,14);
  mdPoly(g,[[ax-6,y-14],[ax+6,y-14],[ax+5,y-30],[ax-5,y-30]],c);mdPoly(g,[[ax-6,y-14],[ax-1,y-14],[ax-1,y-30],[ax-5,y-30]],l);
  mdC(g,ax,y-34,4,c);mdC(g,ax-1.2,y-35,1.6,l);g.fillStyle=d;g.fillRect(ax-4,y-39,8,2);
  g.strokeStyle=c;g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(ax+5,y-28);g.lineTo(ax+10,y-38);g.stroke();g.strokeStyle='#d8d8e0';g.lineWidth=1.6;g.beginPath();g.moveTo(ax+10,y-38);g.lineTo(ax+13,y-52);g.stroke();
  mdE(g,ax-7,y-22,4,6,d);mdE(g,ax-7.6,y-23,2.4,4,c);}];
MD_PIC.torchpost=[30,70,15,62,(g,ax,ay,R,v)=>{mdE(g,ax,ay,8,3,'rgba(0,0,0,.35)');g.fillStyle='#4a3a2a';g.fillRect(ax-2,ay-50,4,50);g.fillStyle='#6a5234';g.fillRect(ax-2,ay-50,1.4,50);
  g.fillStyle='#2a2626';g.beginPath();g.moveTo(ax-6,ay-50);g.lineTo(ax+6,ay-50);g.lineTo(ax+3,ay-44);g.lineTo(ax-3,ay-44);g.closePath();g.fill();
  mdGlowDot(g,ax,ay-58,22,'rgba(255,160,60,.35)');for(let i=0;i<3;i++){const x=ax-3+i*3,h=8+R()*6;g.fillStyle=i%2?'#ff8a2a':'#ffb040';g.beginPath();g.moveTo(x-2.6,ay-50);g.quadraticCurveTo(x-1.6,ay-50-h*.6,x,ay-50-h);g.quadraticCurveTo(x+1.6,ay-50-h*.6,x+2.6,ay-50);g.fill();}}];
MD_PIC.trainingdummy=[40,60,20,54,(g,ax,ay,R,v)=>{mdE(g,ax,ay,12,3.4,'rgba(0,0,0,.35)');
  g.fillStyle='#5a4028';g.fillRect(ax-1.6,ay-44,3.2,44);g.fillRect(ax-14,ay-34,28,3);
  // a straw-stuffed sack body, a sack head, and old slashes in it
  mdE(g,ax,ay-26,9,12,'#c8a870');mdE(g,ax-3,ay-29,4,7,'#dcc088');mdC(g,ax,ay-44,6,'#c8a870');mdC(g,ax-1.6,ay-45,2.4,'#dcc088');
  g.strokeStyle='#7a5a38';g.lineWidth=.8;g.beginPath();g.moveTo(ax-7,ay-18);g.lineTo(ax+7,ay-18);g.moveTo(ax-6,ay-30);g.lineTo(ax+4,ay-22);g.moveTo(ax+5,ay-32);g.lineTo(ax-2,ay-24);g.stroke();
  for(let i=0;i<5;i++){g.strokeStyle='#e8d090';g.beginPath();const x=ax+(R()-.5)*14,y=ay-20-R()*14;g.moveTo(x,y);g.lineTo(x+(R()-.5)*5,y+3);g.stroke();}}];
MD_PIC.weaponpile=[56,28,28,24,(g,ax,ay,R,v)=>{mdE(g,ax,ay,22,4,'rgba(0,0,0,.3)');
  g.strokeStyle='#6a5034';g.lineWidth=1.8;g.beginPath();g.moveTo(ax-22,ay-2);g.lineTo(ax+18,ay-8);g.stroke();g.fillStyle='#c8ccd4';g.beginPath();g.moveTo(ax+18,ay-10);g.lineTo(ax+25,ay-9);g.lineTo(ax+18,ay-6);g.closePath();g.fill();
  g.strokeStyle='#c8ccd4';g.lineWidth=2;g.beginPath();g.moveTo(ax-12,ay-9);g.lineTo(ax+6,ay-2);g.stroke();g.strokeStyle='#5a4028';g.lineWidth=2.4;g.beginPath();g.moveTo(ax-12,ay-9);g.lineTo(ax-17,ay-11);g.stroke();
  mdE(g,ax+6,ay-6,7,4.4,'#8a3a2a');mdE(g,ax+6,ay-6,5,3,'#a8482a');mdC(g,ax+6,ay-6,1.4,'#e8c050');}];
MD_PIC.amphora=[30,44,15,38,(g,ax,ay,R,v)=>{mdE(g,ax,ay,10,3,'rgba(0,0,0,.3)');const c=['#b8643a','#a85a34','#c07040'][v%3];
  g.fillStyle=mdShade(c,.75);g.beginPath();g.moveTo(ax-2,ay);g.quadraticCurveTo(ax-11,ay-14,ax-4,ay-28);g.lineTo(ax+4,ay-28);g.quadraticCurveTo(ax+11,ay-14,ax+2,ay);g.closePath();g.fill();
  g.fillStyle=c;g.beginPath();g.moveTo(ax-2,ay);g.quadraticCurveTo(ax-11,ay-14,ax-4,ay-28);g.lineTo(ax-1,ay-28);g.quadraticCurveTo(ax-5,ay-14,ax,ay);g.closePath();g.fill();
  g.fillStyle=mdShade(c,.7);g.fillRect(ax-2.6,ay-34,5.2,7);mdE(g,ax,ay-34,3.6,1.4,mdShade(c,.55));g.strokeStyle=mdShade(c,.7);g.lineWidth=1.6;for(const d of [-1,1]){g.beginPath();g.moveTo(ax+d*2.6,ay-32);g.quadraticCurveTo(ax+d*8,ay-32,ax+d*6,ay-24);g.stroke();}
  g.strokeStyle='#2a1a10';g.lineWidth=1;g.beginPath();g.moveTo(ax-7,ay-16);g.lineTo(ax+7,ay-16);g.stroke();}];
MD_LOOK.arena={
  ground(g,z,f){const {W,H,T,R,at}=f;
    for(let i=0;i<W*H/22;i++){const x=R()*W*T,y=R()*H*T,r=40+R()*90,k=R(),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,k<.5?'rgba(90,60,30,.14)':'rgba(255,240,200,.14)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // sand raked in arcs, scuffed by fights
    for(let i=0;i<W*H/6;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))!==0)continue;const r=6+R()*10;g.strokeStyle='rgba(150,110,60,.3)';g.lineWidth=.9;g.beginPath();g.arc(x,y,r,Math.PI*1.1,Math.PI*1.6);g.stroke();
      g.strokeStyle='rgba(255,240,200,.3)';g.beginPath();g.arc(x,y-1,r,Math.PI*1.1,Math.PI*1.6);g.stroke();}
    for(let i=0;i<W*H/30;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(at(cx,cy)!==0)continue;const x=(cx+R())*T,y=(cy+R())*T;
      for(let k=0;k<6;k++){g.fillStyle='rgba(110,80,40,.3)';g.beginPath();g.ellipse(x+k*5+(R()-.5)*2,y+(k%2)*3,1.6,1,0,0,7);g.fill();}}
    // dropped petals from the crowd, pebbles, a few dark stains
    for(let i=0;i<W*H/2.5;i++){const x=R()*W*T,y=R()*H*T;if(at(Math.floor(x/T),Math.floor(y/T))<0)continue;const k=R();
      if(k<.04){g.fillStyle=['#d8403a','#f0c040','#f0f0e8'][Math.floor(R()*3)];g.beginPath();g.ellipse(x,y,1.3,.8,R()*3,0,7);g.fill();}
      else if(k<.2){g.fillStyle=R()<.5?'rgba(120,90,60,.45)':'rgba(255,245,220,.45)';g.beginPath();g.ellipse(x,y,.9+R(),.6+R()*.5,0,0,7);g.fill();}
      else if(k<.205){g.fillStyle='rgba(110,30,24,.25)';g.beginPath();g.ellipse(x,y,3+R()*3,1.4+R(),0,0,7);g.fill();}}},
  props:[['trainingdummy',2],['weaponpile',2],['amphora',2],['torchpost',1]],density:.01,
  swap(o,r){if(o.kind==='pillar'||o.kind==='rock')return r<.65?'arenacol':r<.85?'torchpost':'statuecol';}};

/* ---- putting it on a region ---- */
function mdDecorate(z){const L=z&&z.D&&MD_LOOK[z.D.theme];if(!L||!z.t)return;
  const W=z.w,H=z.h,t=z.t,T=TILE,at=(x,y)=>x<0||y<0||x>=W||y>=H?-1:t[y*W+x];
  const nearRoad=(x,y,d)=>{for(let j=-d;j<=d;j++)for(let i=-d;i<=d;i++){const v=at(x+i,y+j);if(v===1||v===6)return true;}return false;};
  const nearPortal=(x,y)=>(z.portals||[]).some(p=>Math.hypot(p.x-(x+.5)*T,p.y-(y+.5)*T)<T*3);
  if(L.ground&&z.img&&z.img.width&&z._mdPaint!==z.img){const g=z.img.getContext('2d');if(g){z._mdPaint=z.img;
    try{L.ground(g,z,{W,H,T,R:seeded(5151+W*7+H),at,nearRoad});}catch(e){}z._iso=null;z._isoSrc=undefined;}}
  if(z.objs&&z._mdProps!==z.objs){z._mdProps=z.objs;const R=seeded(8117+W*5+H);
    if(L.swap)for(const o of z.objs){const k=L.swap(o,mdH(o.x,o.y));if(k){o.md=k;o.mv=Math.floor(mdH(o.y,o.x)*3);}}
    if(L.props){const used=new Set(),tot=L.props.reduce((a,p)=>a+p[1],0);
      for(let i=0;i<W*H*(L.density||.02);i++){const x=1+Math.floor(R()*(W-2)),y=1+Math.floor(R()*(H-2));if(at(x,y)!==0&&at(x,y)!==7||nearRoad(x,y,1)||nearPortal(x,y)||used.has(x+','+y))continue;
        if((z.buildings||[]).some(b=>x>=b.x-1&&x<b.x+b.w+1&&y>=b.y-1&&y<b.y+b.h+1))continue;
        let r=R()*tot,kind=L.props[0][0];for(const [k,w] of L.props){if((r-=w)<0){kind=k;break;}}
        used.add(x+','+y);z.objs.push({x:(x+.2+R()*.6)*T,y:(y+.2+R()*.6)*T,kind:'mdp',md:kind,mv:Math.floor(R()*3),sc:.85+R()*.3});}}
    if(L.wet)for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(at(x,y)!==0||R()>.4||used.has(x+','+y)||nearPortal(x,y))continue;let wet=false;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(at(x+dx,y+dy)===3)wet=true;
      if(wet){used.add(x+','+y);z.objs.push({x:(x+.2+R()*.6)*T,y:(y+.2+R()*.6)*T,kind:'mdp',md:L.wet[Math.floor(R()*L.wet.length)],mv:Math.floor(R()*3),sc:.85+R()*.3});}}}}
if(typeof renderZone==='function'){const _rzMD=renderZone;renderZone=function(z){const r=_rzMD.apply(this,arguments);try{mdDecorate(z);}catch(e){}return r;};}
try{if(typeof zoneCache!=='undefined')for(const id in zoneCache)mdDecorate(zoneCache[id]);}catch(e){}
if(typeof drawObj==='function'){const _doMD=drawObj;drawObj=function(o){
  if(!o.md)return _doMD.apply(this,arguments);const s=mdSprite(o.md,o.mv||0);if(!s)return _doMD.apply(this,arguments);
  const p=proj(o.x,o.y),sc=o.sc||1,sw=MD_PIC[o.md][5];
  if(sw&&!window.LW_OFF&&typeof lwBend==='function'){const c=lwBend(o,sw);ctx.save();ctx.transform(1,0,c,1,-c*p.y,0);ctx.drawImage(s.c,p.x-s.ax*sc,p.y-s.ay*sc,s.w*sc,s.h*sc);ctx.restore();}
  else ctx.drawImage(s.c,p.x-s.ax*sc,p.y-s.ay*sc,s.w*sc,s.h*sc);};}

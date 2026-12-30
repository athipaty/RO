"use strict";
/* ================= item pictures drawn anew (v2.3.813, owner: "make all item icons prettier") =================
   The plainest pictures, drawn again on the same 32x32 grid: bottles of real glass, armour with its parts (collar, shoulders,
   belt, hem), a pair of boots instead of one block, glasses and masks on their own (no bald head behind them), and the
   simplest loot and charms. js/iconshine.js then gives them light and shade like every other picture. Looks only. */
{const {mix,F,line,poly,dot,star,badge}=IV.k,GOLD='#e8bf55',HIDE='#7a4c2c';
 const sh=(g,x,y,a,b,r,o)=>{g.fillStyle='rgba(255,255,255,'+(o||.72)+')';g.beginPath();g.ellipse(x,y,a,b,r||0,0,7);g.fill();};
 const mirror=(g,f)=>{for(const s of [1,-1]){g.save();g.translate(16,0);g.scale(s,1);f(g,s);g.restore();}};
 const inside=(g,path,f)=>{g.save();g.beginPath();path();g.clip();f();g.restore();};

 /* ---------- bottles: tinted glass, a bright surface, bubbles, a light from inside ---------- */
 potGlass=function(g,path,c,level){g.fillStyle='#e9f2f8';g.beginPath();path();g.fill();inside(g,path,()=>{
     // the drink: its own full colour, deeper to the bottom and the right (a gradient, so the finish leaves it alone)
     const q=g.createLinearGradient(8,level,22,30);q.addColorStop(0,mix(c,.1));q.addColorStop(.45,c);q.addColorStop(1,mix(c,-.36));g.fillStyle=q;g.fillRect(0,level,32,32-level);
     g.fillStyle=mix(c,.46);g.beginPath();g.ellipse(16,level+.4,12,1.4,0,0,7);g.fill('nonzero');
     g.strokeStyle=mix(c,.4);g.lineWidth=1.3;g.beginPath();g.ellipse(16,22,8.4,5.6,0,.5,1.5);g.stroke();
     for(const [x,y,r] of [[13,level+5,1],[18.6,level+7.4,.75],[16,level+10,.6]])sh(g,x,y,r,r,0,.65);});
   g.lineWidth=1.6;g.strokeStyle='#2a1c14';g.beginPath();path();g.stroke();
   // the light along the right wall of the glass
   inside(g,path,()=>{g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=1.5;g.beginPath();g.translate(-1.5,-.8);path();g.stroke();});};

 /* ---------- armour ---------- */
 const sleeves=(g,c,y)=>mirror(g,g=>{g.beginPath();g.moveTo(4,5.6);g.quadraticCurveTo(9,6,11,9.4);g.lineTo(13.4,15.4);g.lineTo(8.4,y);g.lineTo(5.6,12);g.closePath();F(g,c,1.4);line(g,[[8.9,y-1.6],[13,14]],mix(c,.4),1.3);});
 const trunk=(g,b)=>{g.beginPath();g.moveTo(10.6,6);g.quadraticCurveTo(16,10.6,21.4,6);g.lineTo(23.4,13);g.lineTo(23.2,b);g.quadraticCurveTo(16,b+2.4,8.8,b);g.lineTo(8.6,13);g.closePath();};
 const belt=(g,y,c,b)=>{g.beginPath();g.roundRect(8.2,y,15.6,3,1.2);F(g,c,1.2);g.beginPath();g.roundRect(14,y-.5,4,4,1);F(g,b||GOLD,1.1);};
 const A={
  tunic:(g,c)=>{sleeves(g,c,17);trunk(g,26);F(g,c,1.4);poly(g,[[12.4,7.4],[16,14.6],[19.6,7.4],[16,9.4]]);F(g,mix(c,-.42),1.1);line(g,[[14.6,11.2],[17.6,12.6]],GOLD,.9);line(g,[[17.4,11.2],[14.6,12.6]],GOLD,.9);
    belt(g,18.6,HIDE);for(const x of [11.4,20.6])line(g,[[x,22.6],[x+(x>16?.5:-.5),26]],mix(c,-.24),.9);},
  vest:(g,c)=>{sleeves(g,'#efe3c8',17.4);trunk(g,26);F(g,'#efe3c8',1.2);mirror(g,g=>{g.beginPath();g.moveTo(5.6,5.8);g.lineTo(2.6,10.6);g.lineTo(1,15);g.lineTo(1.2,27);g.quadraticCurveTo(5,27.2,7.4,26);g.lineTo(7.6,13);g.closePath();F(g,c,1.4);
      g.beginPath();g.moveTo(5.4,6.2);g.lineTo(7,10.4);g.lineTo(3.6,13.6);g.lineTo(2.6,10.6);g.closePath();F(g,mix(c,.22),1);g.beginPath();g.roundRect(2.8,19.6,3.8,3.6,.8);F(g,mix(c,-.18),.9);line(g,[[2.4,15.6],[2.4,25.4]],mix(c,.34),.7);});
    for(const y of [16.6,20.4,24.2])dot(g,16,y,.95,'#b98a3c');},
  robe:(g,c,o={})=>{mirror(g,g=>{g.beginPath();g.moveTo(4,5.6);g.lineTo(13.6,16.6);g.quadraticCurveTo(12.6,20.6,8.4,21);g.lineTo(4.4,13);g.closePath();F(g,mix(c,-.06),1.4);line(g,[[8.8,20],[13,16.8]],GOLD,1.4);});
    g.beginPath();g.moveTo(10.8,5.6);g.quadraticCurveTo(16,8.6,21.2,5.6);g.lineTo(22.6,14);g.lineTo(26.4,28);g.quadraticCurveTo(16,31,5.6,28);g.lineTo(9.4,14);g.closePath();F(g,c,1.4);
    poly(g,[[12.6,6.4],[16,14.4],[19.4,6.4],[16,8]]);F(g,mix(c,-.5),1);poly(g,[[14.4,17],[17.6,17],[19.4,29.2],[12.6,29.2]]);F(g,mix(c,.42),1);
    line(g,[[11,6.4],[15.4,15.4]],GOLD,1.3);line(g,[[21,6.4],[16.6,15.4]],GOLD,1.3);for(const s of [-1,1])line(g,[[16+s*5,19],[16+s*7,27.6]],mix(c,-.3),.9);
    g.strokeStyle=GOLD;g.lineWidth=1.3;g.beginPath();g.moveTo(6.4,26.6);g.quadraticCurveTo(16,29.6,25.6,26.6);g.stroke();g.beginPath();g.roundRect(9,14.6,14,3.2,1.2);F(g,o.belt||GOLD,1.1);if(o.emblem)o.emblem(g);},
  mantle:(g,c,o={})=>{g.beginPath();g.moveTo(16,3);g.bezierCurveTo(23.6,3,25,9,24,13);g.quadraticCurveTo(27.8,20,28.6,28);g.quadraticCurveTo(25,30,22.4,28);g.quadraticCurveTo(19,30.6,16,28.4);g.quadraticCurveTo(13,30.6,9.6,28);g.quadraticCurveTo(7,30,3.4,28);g.quadraticCurveTo(4.2,20,8,13);g.bezierCurveTo(7,9,8.4,3,16,3);F(g,c,1.4);
    poly(g,[[16,14],[19.4,28.8],[16,28.2],[12.6,28.8]]);F(g,mix(c,-.4),1);line(g,[[15.4,15],[12.2,28.4]],mix(c,.55),1.1);line(g,[[16.6,15],[19.8,28.4]],mix(c,.55),1.1);for(const s of [-1,1])line(g,[[16+s*6,16],[16+s*8.6,27.4]],mix(c,-.28),1);
    g.beginPath();g.moveTo(16,5.4);g.bezierCurveTo(21,5.4,22,9.6,20.4,13);g.quadraticCurveTo(16,16,11.6,13);g.bezierCurveTo(10,9.6,11,5.4,16,5.4);F(g,mix(c,-.62),1);
    g.beginPath();g.arc(16,14.8,2.1,0,7);F(g,o.clasp||GOLD,1);if(o.emblem)o.emblem(g);},
  plate:(g,c,o={})=>{mirror(g,g=>{poly(g,[[1,22],[7.2,21.4],[8.2,27],[4.6,29.4],[.8,27.6]]);F(g,mix(c,-.16),1.2);line(g,[[2,24.4],[7.2,24]],mix(c,.3),.9);});
    g.beginPath();g.moveTo(9.4,7.6);g.quadraticCurveTo(16,12,22.6,7.6);g.quadraticCurveTo(24.4,14,21.8,22.6);g.quadraticCurveTo(16,24.4,10.2,22.6);g.quadraticCurveTo(7.6,14,9.4,7.6);g.closePath();F(g,mix(c,.12),1.4);
    line(g,[[16,11.4],[16,21.6]],mix(c,-.34),1);line(g,[[17,11.4],[17,21.6]],mix(c,.5),.7);g.strokeStyle=mix(c,-.3);g.lineWidth=.9;g.beginPath();g.moveTo(10.6,18);g.quadraticCurveTo(16,20.6,21.4,18);g.stroke();
    g.beginPath();g.moveTo(11.4,5);g.quadraticCurveTo(16,7.6,20.6,5);g.lineTo(21.6,8.8);g.quadraticCurveTo(16,12.4,10.4,8.8);g.closePath();F(g,GOLD,1.1);g.beginPath();g.roundRect(9.6,20.8,12.8,2.8,1.1);F(g,GOLD,1.1);
    mirror(g,g=>{g.save();g.translate(9.6,12.4);g.rotate(.5);g.beginPath();g.ellipse(0,1.6,3.6,3.4,0,0,7);F(g,mix(c,-.12),1.2);g.restore();g.beginPath();g.moveTo(4.6,11.4);g.bezierCurveTo(4,5.6,8.6,4,11.4,6.4);g.bezierCurveTo(13.8,8.4,13.8,11.4,13,13);g.quadraticCurveTo(9,10.4,4.6,11.4);g.closePath();F(g,mix(c,.06),1.3);g.strokeStyle=GOLD;g.lineWidth=1.1;g.beginPath();g.moveTo(5,10.6);g.quadraticCurveTo(9.2,9.6,12.8,12);g.stroke();});
    sh(g,12.2,13.6,1,2.6,.15,.6);if(o.emblem)o.emblem(g);},
  mail:(g,c,o={})=>{sleeves(g,c,18);trunk(g,27);F(g,c,1.4);inside(g,()=>{g.moveTo(8.6,6);g.rect(8.8,6,14.4,22);},()=>{for(let r=0;r<9;r++)for(let i=0;i<8;i++){const x=8.4+i*2.3+(r%2)*1.15,y=11.6+r*2;g.strokeStyle=mix(c,r%2?.42:.2);g.lineWidth=.8;g.beginPath();g.arc(x,y,1,0,Math.PI);g.stroke();g.strokeStyle='rgba(20,10,20,.4)';g.lineWidth=.6;g.beginPath();g.arc(x,y+.6,1,0,Math.PI);g.stroke();}});
    g.beginPath();g.moveTo(10.6,6);g.quadraticCurveTo(16,10.6,21.4,6);g.lineTo(22,8.6);g.quadraticCurveTo(16,13.2,10,8.6);g.closePath();F(g,HIDE,1.1);belt(g,19.4,HIDE);if(o.emblem)o.emblem(g);},
  scale:(g,c)=>{sleeves(g,mix(c,-.3),17.4);trunk(g,26);F(g,mix(c,-.2),1.4);inside(g,()=>{trunkPath(g,26);},()=>{for(let r=5;r>=0;r--)for(let i=0;i<6;i++){g.beginPath();g.ellipse(8+i*3.3+(r%2)*1.65,11+r*3,1.95,2.5,0,0,7);F(g,mix(c,r%2?.16:.02),.8);}});
    g.beginPath();g.moveTo(10.6,6);g.quadraticCurveTo(16,10.6,21.4,6);g.lineTo(22,8.8);g.quadraticCurveTo(16,13.4,10,8.8);g.closePath();F(g,HIDE,1.1);belt(g,19.6,HIDE);trunk(g,26);g.strokeStyle='#2a1c14';g.lineWidth=1.4;g.stroke();}};
 const trunkPath=(g,b)=>{g.moveTo(10.6,6);g.quadraticCurveTo(16,10.6,21.4,6);g.lineTo(23.4,13);g.lineTo(23.2,b);g.quadraticCurveTo(16,b+2.4,8.8,b);g.lineTo(8.6,13);g.closePath();};
 Object.assign(IV.arm,A);
 const arm=(k,o)=>(g,it)=>A[k](g,it.col||'#8aa0c0',o||{});
 const gem=(x,y,r,c)=>g=>{poly(g,[[x,y-r],[x+r*.8,y],[x,y+r],[x-r*.8,y]]);F(g,c,1);sh(g,x-r*.25,y-r*.35,r*.18,r*.34,.4,.85);};
 Object.assign(IV.art,{tunic:arm('tunic'),vest:arm('vest'),robe:arm('robe'),scale:arm('scale'),plate:arm('plate',{emblem:gem(16,15.4,3,'#ffd86a')}),
  scarabshell:arm('plate',{emblem:g=>{g.beginPath();g.ellipse(16,15.6,2.6,3.6,0,0,7);F(g,'#bff4d8',1);line(g,[[16,12.4],[16,19]],'#1f6a50',.8);for(const s of [-1,1])line(g,[[16+s*2.6,13.4],[16+s*4.4,12]],'#1f6a50',1);}}),
  geodebulwark:arm('plate',{emblem:g=>{for(const [x,y,r] of [[13,17,2.4],[19,17,2.4],[16,15,3.6]])gem(x,y,r,'#ecd4ff')(g);}})});

 /* ---------- boots: a pair, the far one darker behind ---------- */
 const one=(g,c,o)=>{const t=o.tall?3.4:6.6;
   g.beginPath();g.moveTo(11.4,t);g.lineTo(20.8,t);g.quadraticCurveTo(20,11,20.4,15);g.quadraticCurveTo(21.2,18,25.4,19);g.quadraticCurveTo(30,20.2,29.8,25);g.lineTo(10.4,25);g.quadraticCurveTo(9.6,20,11.2,15.4);g.quadraticCurveTo(12,11,11.4,t);g.closePath();F(g,c,1.4);
   // toe cap and heel piece
   g.beginPath();g.moveTo(25.2,19);g.quadraticCurveTo(30,20.2,29.8,25);g.lineTo(24.6,25);g.quadraticCurveTo(23.4,21.4,25.2,19);g.closePath();F(g,o.cap||mix(c,.2),1);g.beginPath();g.moveTo(10.8,18.4);g.quadraticCurveTo(14.6,20.4,14.4,25);g.lineTo(10.4,25);g.closePath();F(g,mix(c,-.2),1);
   g.beginPath();g.roundRect(9.6,24.4,20.6,2.8,1.3);F(g,o.sole||mix(c,-.5),1.2);g.beginPath();g.roundRect(10,26.6,5.4,2.4,.7);F(g,o.sole||mix(c,-.58),1.1);};
 const boots=(g,c,o={})=>{const t=o.tall?3.4:6.6,cuff=o.cuff||mix(c,.34),cf=(g,k)=>{g.beginPath();g.roundRect(10,t-1.8,12.2,4,1.8);F(g,k,1.2);};
   if(!o.solo){g.save();g.translate(-7.6,-1.2);one(g,mix(c,-.3),{...o,cap:mix(c,-.2)});cf(g,mix(cuff,-.26));g.restore();}one(g,c,o);
   if(o.metal){for(const y of [t+3.6,t+7.4]){g.beginPath();g.roundRect(10.8,y,9.8,3.2,1.2);F(g,mix(c,.24),1);dot(g,12.6,y+1.6,.7,'#fff4d8');dot(g,18.8,y+1.6,.7,'#fff4d8');}}
   else if(!o.solo){g.strokeStyle=o.lace||mix(c,.62);g.lineWidth=1;for(let i=0;i<3;i++){const y=t+3.6+i*2.5;g.beginPath();g.moveTo(16.6,y);g.lineTo(19.8,y+1.5);g.moveTo(16.6,y+1.5);g.lineTo(19.8,y);g.stroke();}
     line(g,[[11.4,17],[20.6,16.2]],mix(c,-.42),1.9);g.beginPath();g.roundRect(14.4,15.2,3,3,.7);F(g,GOLD,.9);}
   cf(g,cuff);sh(g,13,t+6,.7,2.6,.05,.5);if(o.extra)o.extra(g);};
 IV.boots=boots;
 // Leather, Trail, Ironshod, Windstep, Lupe-paw, Scarab, Yeti... and the boots with a sign on them
 iconBoot=function(g,it){g.save();g.lineJoin='round';g.lineCap='round';boots(g,it.col||'#8a6a3a',{tall:!!it.tall,metal:!!it.tall});g.restore();};
 const sign=f=>({extra:g=>{g.save();g.translate(1.6,-1.4);f(g);g.restore();}});
 const st=(c,n,R,r)=>sign(g=>{g.fillStyle=c;star(g,14,14,R,r,n);g.fill();g.lineWidth=.6;g.strokeStyle='#2a1c14';g.stroke();});
 IV.foot.boot=(g,c,o={})=>boots(g,c,{tall:true,cuff:o.cuff,extra:o.extra&&(g=>{g.save();g.translate(1.8,.4);o.extra(g);g.restore();})});
 IV.foot.greave=(g,c,o={})=>boots(g,c,{tall:true,metal:true,cuff:mix(c,.4),extra:g=>{g.beginPath();g.ellipse(15.8,6.6,4.6,3.6,0,0,7);F(g,GOLD,1.1);gem(15.8,6.6,2.3,o.gem||'#c8283a')(g);if(o.extra)o.extra(g);}});
 IV.foot.slipper=(g,c,o={})=>{const s=(g,c,p)=>{g.beginPath();g.moveTo(2.6,24);g.quadraticCurveTo(2,14,9,13.6);g.quadraticCurveTo(14,13.6,17,17);g.quadraticCurveTo(22,19.6,25.6,18.4);g.quadraticCurveTo(28.4,17,26.6,13);g.quadraticCurveTo(32,15.6,30.4,21);g.quadraticCurveTo(29,25.6,23,26);g.lineTo(5,26);g.quadraticCurveTo(2.8,26,2.6,24);g.closePath();F(g,c,1.4);
    g.beginPath();g.moveTo(5,17);g.quadraticCurveTo(9.6,11.6,17,17);g.quadraticCurveTo(10,20.6,5,17);g.closePath();F(g,'#8a3a4a',1);g.strokeStyle=GOLD;g.lineWidth=1.3;g.beginPath();g.moveTo(4,24);g.lineTo(23,24);g.quadraticCurveTo(28,23.4,28.8,20);g.stroke();g.beginPath();g.arc(26,12.4,2.3,0,7);F(g,p,1);gem(20.6,20.6,1.9,'#e0486a')(g);};
    g.save();g.translate(1,-8);g.scale(.94,.94);s(g,mix(c,-.24),mix(o.pom||GOLD,-.24));g.restore();g.save();g.translate(0,2);s(g,c,o.pom||GOLD);g.restore();};
 IV.art.strawsandals=(g,it)=>{const s=(g,c)=>{g.beginPath();g.ellipse(16,16,5.4,12.4,0,0,7);F(g,c,1.4);for(let y=7;y<28;y+=2.6)line(g,[[12+Math.abs(y-16)*.1,y],[20-Math.abs(y-16)*.1,y]],mix(c,-.24),.9);g.strokeStyle='#2a1c14';g.lineWidth=3.2;for(let p=0;p<2;p++){g.beginPath();g.moveTo(11.4,17);g.quadraticCurveTo(13,10,16,8);g.quadraticCurveTo(19,10,20.6,17);g.stroke();g.strokeStyle='#b8492f';g.lineWidth=1.8;}};
    for(const [x,r,c] of [[-6,-.3,'#d9b56a'],[6,.24,'#ecca82']]){g.save();g.translate(16+x,16);g.rotate(r);g.translate(-16,-16);s(g,c);g.restore();}};

 /* ---------- eyewear and masks on their own, large ---------- */
 const lens=(g,x,y,r,c,rim,w)=>{g.beginPath();g.arc(x,y,r,0,7);F(g,c,1);g.strokeStyle='#2a1c14';g.lineWidth=(w||2)+1.6;g.stroke();g.strokeStyle=rim;g.lineWidth=w||2;g.stroke();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1.1;g.beginPath();g.arc(x,y,r*.55,3.4,4.5);g.stroke();};
 const strap=(g,c)=>mirror(g,g=>{g.beginPath();g.moveTo(11,13);g.lineTo(15.4,11.6);g.lineTo(15.4,18.4);g.lineTo(11,19);g.closePath();F(g,c,1.2);});
 const goggles=(rim,glass,band)=>g=>{strap(g,band);g.beginPath();g.roundRect(13,13.4,6,4.4,1);F(g,mix(rim,-.2),1.1);for(const s of [-1,1])lens(g,16+s*6.2,16,5,glass,rim,2.4);};
 const arms=(g,c,y)=>{for(const s of [-1,1]){const p=[[16+s*11.6,y],[16+s*14.6,y-1.6],[16+s*13.6,y+5]];line(g,p,'#2a1c14',2.8);line(g,p,c,1.3);}};
 Object.assign(IV.art,{
  roundspecs:g=>{arms(g,GOLD,14);line(g,[[13.6,14],[16,12.6],[18.4,14]],'#2a1c14',3);line(g,[[13.6,14],[16,12.6],[18.4,14]],GOLD,1.4);for(const s of [-1,1])lens(g,16+s*6.6,15.4,5,'#cfe6f4',GOLD,1.6);},
  sunshades:g=>{arms(g,'#4a4a5a',12);mirror(g,g=>{g.beginPath();g.moveTo(1,11.4);g.lineTo(12.4,11);g.quadraticCurveTo(12.4,20.6,6.4,20.6);g.quadraticCurveTo(1.6,20.6,1,11.4);g.closePath();F(g,'#2c3350',1.4);line(g,[[0,11.2],[12.6,10.8]],'#5b6078',1.8);});for(const x of [7,20.4])line(g,[[x,17],[x+3.4,13]],'rgba(255,255,255,.7)',1.3);},
  scoutgoggles:goggles('#b98a4a','#ffc466',HIDE),splashgoggles:goggles('#3f8fd0','#a8ecff','#2a5f98'),
  monocle:g=>{g.strokeStyle='#2a1c14';g.lineWidth=2.6;for(let p=0;p<2;p++){g.beginPath();g.moveTo(20,20);g.bezierCurveTo(27,24,22,31,12,28.6);g.stroke();g.strokeStyle=GOLD;g.lineWidth=1.2;}lens(g,14.6,13.4,8,'#cfe9f6',GOLD,2.4);g.beginPath();g.arc(12,28.6,1.6,0,7);F(g,GOLD,1);},
  duskmask:(g,it)=>{const c='#6a55b0';g.beginPath();g.moveTo(16,12);g.quadraticCurveTo(23,8,30.4,9);g.quadraticCurveTo(30.6,18,24,21.6);g.quadraticCurveTo(19,23.4,16,18.6);g.quadraticCurveTo(13,23.4,8,21.6);g.quadraticCurveTo(1.4,18,1.6,9);g.quadraticCurveTo(9,8,16,12);g.closePath();F(g,c,1.5);g.strokeStyle=GOLD;g.lineWidth=1;g.beginPath();g.moveTo(3.4,10.6);g.quadraticCurveTo(10,10,16,13.8);g.quadraticCurveTo(22,10,28.6,10.6);g.stroke();
    mirror(g,g=>{g.beginPath();g.ellipse(6.8,15.6,3.6,1.9,-.28,0,7);F(g,'#181226',1);});gem(16,12.4,2.6,'#ff9ae0')(g);}});

 /* ---------- charms, rings and simple loot ---------- */
 const cord=(g,c)=>{g.strokeStyle='#2a1c14';g.lineWidth=2.8;for(let p=0;p<2;p++){g.beginPath();g.moveTo(6,3);g.quadraticCurveTo(8,10,16,11);g.quadraticCurveTo(24,10,26,3);g.stroke();g.strokeStyle=c||GOLD;g.lineWidth=1.3;}};
 const ring=(g,c,f)=>{g.beginPath();g.ellipse(16,20,9.4,8.8,0,0,Math.PI*2);g.moveTo(21.8,20.4);g.ellipse(16,20.4,5.8,5.4,0,0,Math.PI*2,true);g.closePath();F(g,c,1.4);g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1.1;g.beginPath();g.arc(16,20,7.7,2.6,3.9);g.stroke();mirror(g,g=>{poly(g,[[1.4,12.6],[4.8,8.4],[5.4,11.6],[3.4,13.6]]);F(g,mix(c,.2),1);});f(g);};
 const cut=(x,y,r,c)=>g=>{poly(g,[[x-r*.6,y-r*.8],[x+r*.6,y-r*.8],[x+r,y-r*.1],[x,y+r],[x-r,y-r*.1]]);F(g,c,1.2);line(g,[[x-r,y-r*.1],[x+r,y-r*.1]],'rgba(255,255,255,.6)',.7);line(g,[[x-r*.4,y-r*.1],[x,y+r*.9],[x+r*.4,y-r*.1]],'rgba(255,255,255,.45)',.6);sh(g,x-r*.35,y-r*.45,r*.24,r*.14,0,.95);};
 const clover=(c,n)=>(g,it)=>{c=it.col||c;g.strokeStyle='#2a1c14';g.lineWidth=3.2;for(let p=0;p<2;p++){g.beginPath();g.moveTo(16,16);g.quadraticCurveTo(18.6,23,14.6,29.4);g.stroke();g.strokeStyle='#4f9a42';g.lineWidth=1.6;}
    for(let i=0;i<n;i++){g.save();g.translate(16,14.6);g.rotate(i*Math.PI*2/n+(n===4?Math.PI/4:0));g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-8.4,-4,-6,-12.4,0,-8.8);g.bezierCurveTo(6,-12.4,8.4,-4,0,0);F(g,c,1.3);line(g,[[0,-1.4],[0,-6.6]],mix(c,.5),.9);g.restore();}};
 const pelt=(o={})=>(g,it)=>{const c=it.col||'#a08060';g.beginPath();const E=[[7,4],[11,7],[16,5.6],[21,7],[25,4],[28.4,9],[25.4,13],[25.6,18],[29,23.4],[25,28],[20.6,25.4],[16,29.6],[11.4,25.4],[7,28],[3,23.4],[6.4,18],[6.6,13],[3.6,9]];g.moveTo((E[17][0]+E[0][0])/2,(E[17][1]+E[0][1])/2);E.forEach((p,i)=>{const q=E[(i+1)%18];g.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2);});g.closePath();F(g,c,1.4);
    g.beginPath();g.ellipse(16,16,6.4,8.6,0,0,7);g.fillStyle=mix(c,o.in||.2);g.fill();g.strokeStyle=mix(c,-.34);g.lineWidth=1.1;for(const [x,y] of [[10,9],[15.6,9.6],[21.6,10.4],[12.6,14.4],[18.6,14.8],[10.4,19],[15.6,19.8],[21.4,19.4],[13,24.2],[19.4,24.4]]){g.beginPath();g.moveTo(x+.9,y-1.5);g.quadraticCurveTo(x+.5,y+.6,x-1,y+1.6);g.stroke();}
    if(o.stripe)for(const [x,y] of [[7.6,12],[7.8,19]])mirror(g,g=>line(g,[[16-x-.4,y],[16-x-5,y+1.6]],mix(c,-.5),2));};
 const fluff=(g,it)=>{const c=it.col||'#eef2f8';g.beginPath();for(let i=0;i<9;i++){const a=i*Math.PI*2/9;g.moveTo(16+Math.cos(a)*7+5,16.6+Math.sin(a)*6);g.arc(16+Math.cos(a)*7.4,16.6+Math.sin(a)*6.4,5,0,7);}g.strokeStyle='#2a1c14';g.lineWidth=2.6;g.stroke();g.fillStyle=c;g.fill();g.beginPath();g.ellipse(16,16.6,9,8,0,0,7);g.fillStyle=mix(c,.1);g.fill();
    g.strokeStyle=mix(c,-.24);g.lineWidth=1.2;for(const [x,y,r] of [[11,13,2.4],[19.6,11.6,2.2],[21.6,18.6,2.4],[13.4,20.6,2.6]]){g.beginPath();g.arc(x,y,r,.4,4.2);g.stroke();}};
 const heap=(o={})=>(g,it)=>{const c=it.col||'#d8c890';g.beginPath();g.moveTo(2.6,26);g.quadraticCurveTo(9,24,12,17.6);g.quadraticCurveTo(16,11.4,20,17.6);g.quadraticCurveTo(23,24,29.4,26);g.quadraticCurveTo(16,30.6,2.6,26);g.closePath();F(g,c,1.4);g.fillStyle=mix(c,.4);g.beginPath();g.moveTo(8,24.6);g.quadraticCurveTo(13,22,15.6,15);g.quadraticCurveTo(16.4,21,12.6,25.6);g.closePath();g.fill();for(const [x,y] of [[18,20],[21.4,24.6],[15,26.4],[10,26]])dot(g,x,y,.8,mix(c,-.35));
    g.fillStyle=o.sp||'#fff3c4';for(const [x,y,r] of [[8,11,2.6],[23.6,9,3.2],[15.6,5.4,2]]){star(g,x,y,r,r*.32,4);g.fill();}};
 const spikes=(g,it)=>{const c=it.col||'#5a9a4a';for(const [x,y,a,l] of [[8.6,26,-.52,18],[23.4,26,.52,18],[16,28,0,24]]){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(-4.4,0);g.quadraticCurveTo(-2.4,-l*.5,0,-l);g.quadraticCurveTo(2.4,-l*.5,4.4,0);g.quadraticCurveTo(0,2.4,-4.4,0);g.closePath();F(g,c,1.4);g.beginPath();g.moveTo(.6,-l+3);g.quadraticCurveTo(2,-l*.5,3.6,-.4);g.lineTo(.6,.6);g.closePath();g.fillStyle=mix(c,-.32);g.fill();g.restore();}};
 const fang=(g,it)=>{const c=it.col||'#f4efe2';g.beginPath();g.moveTo(8,9);g.quadraticCurveTo(16,6,24,9);g.quadraticCurveTo(25,20,13,30);g.quadraticCurveTo(15.6,20,8,9);g.closePath();F(g,c,1.4);g.beginPath();g.moveTo(20.6,10);g.quadraticCurveTo(21,20,14.6,27.6);g.quadraticCurveTo(24.6,19,23.4,10);g.closePath();g.fillStyle=mix(c,-.24);g.fill();g.beginPath();g.moveTo(6.6,9.6);g.quadraticCurveTo(7,3.4,11.4,4.6);g.quadraticCurveTo(16,1.6,20.6,4.6);g.quadraticCurveTo(25.6,3.6,25.4,9.6);g.quadraticCurveTo(16,13.4,6.6,9.6);g.closePath();F(g,mix(c,-.4),1.3);};
 const stones=n=>(g,it)=>{const c=it.col||'#9a9a9a';for(const [x,y,a,b,r] of (n===1?[[16,18,12,9,-.12]]:[[21,14,6.6,5,.2],[10.6,20,7.6,5.8,-.15],[21.4,23.4,7.2,5.2,.1]])){g.beginPath();g.ellipse(x,y,a,b,r,0,7);F(g,c,1.4);g.strokeStyle=mix(c,.45);g.lineWidth=1.1;g.beginPath();g.ellipse(x,y,a*.68,b*.66,r,3.4,4.7);g.stroke();dot(g,x+a*.3,y+b*.3,.8,mix(c,-.3));dot(g,x-a*.1,y+b*.5,.6,mix(c,-.3));}};
 const claws=(g,it)=>{const c=it.col||'#6a4a3a';for(let i=0;i<3;i++){g.save();g.translate(6+i*8.4,3+(i===1?0:2));g.beginPath();g.moveTo(-3.6,2);g.quadraticCurveTo(0,-1.4,4.4,1.6);g.quadraticCurveTo(7,14,-2.6,24);g.quadraticCurveTo(.6,12,-3.6,2);g.closePath();F(g,mix(c,.3),1.4);g.beginPath();g.roundRect(-4.4,-1,9.4,5,2);F(g,c,1.2);g.restore();}};
 const wing=(g,it)=>{const c=it.col||'#6a5580';g.beginPath();g.moveTo(3,8);g.quadraticCurveTo(16,1,29.4,9);g.quadraticCurveTo(26,15,28,24);g.quadraticCurveTo(23,18.6,20,22);g.quadraticCurveTo(18.4,26,17.4,29.4);g.quadraticCurveTo(14.6,20,10.6,20.6);g.quadraticCurveTo(7,12,3,8);g.closePath();F(g,mix(c,.14),1.4);for(const p of [[28,24],[17.4,28.4],[10.8,20]])line(g,[[5,8.6],p],mix(c,-.4),1.3);g.strokeStyle=mix(c,-.3);g.lineWidth=2.4;g.beginPath();g.moveTo(3.6,8);g.quadraticCurveTo(16,2.4,28.6,9);g.stroke();dot(g,4,8,1.6,'#e8dcc0');};
 const tusks=(g,it)=>{const c=it.col||'#f4ead0';for(const s of [-1,1]){g.save();g.translate(16,0);g.scale(s,1);g.beginPath();g.moveTo(3,4);g.lineTo(9,3.4);g.quadraticCurveTo(15,18,5.4,29);g.quadraticCurveTo(7.4,16,3,4);g.closePath();F(g,c,1.4);g.beginPath();g.roundRect(2,2.4,8,4.4,1.4);F(g,'#a87a4a',1.2);line(g,[[5.6,9],[9.6,8.4]],mix(c,-.3),.9);line(g,[[7,12.4],[10.6,12]],mix(c,-.3),.9);g.restore();}};
 Object.assign(IV.art,{ring:(g,it)=>ring(g,it.col||GOLD,cut(16,8,5,'#8fd8ff')),orchardring:(g,it)=>ring(g,it.col,cut(16,8,5,'#ff7a5a')),oathring:(g,it)=>ring(g,it.col,cut(16,8,5,'#d8f0ff')),
  charm:clover('#6ac878',3),gnarlcharm:clover('#7a5c30',4),ashcharm:clover('#9a8a86',4),orchidcharm:clover('#d86ad8',4),
  clip:(g,it)=>{g.save();g.translate(16,16);g.rotate(-.4);g.beginPath();g.roundRect(-13,-4.4,26,8.8,4.2);F(g,it.col||'#c8d0dc',1.4);line(g,[[-9,1.4],[9,1.4]],'rgba(40,40,70,.5)',1);cut(0,-.6,4.4,'#7fc8ff')(g);for(const x of [-8.6,8.6])dot(g,x,0,1.2,GOLD);g.restore();},
  alphafang:(g,it)=>{cord(g,'#a8703e');g.save();g.translate(16,19.6);g.scale(.7,.7);g.translate(-16,-16);fang(g,{col:'#f8f2e2'});g.restore();},
  pelt:pelt(),wildpelt:pelt({stripe:1}),voidhide:pelt({in:.34}),bearpelt:pelt(),apefur:(g,it)=>fluff(g,{col:'#8a6238'}),otterpelt:pelt({in:.4}),fur:fluff,yetifur:g=>{fluff(g,{col:'#cfe6fa'});for(const [x,y] of [[6.4,7],[25.4,8.4],[24,26]]){g.fillStyle='#fff';star(g,x,y,2.8,.9,4);g.fill();}},gallowsfeather:g=>{g.save();g.translate(16,16);g.rotate(.7);g.beginPath();g.moveTo(0,-14.4);g.quadraticCurveTo(7.6,-7,4.8,4);g.lineTo(6,6);g.lineTo(2.4,7.4);g.lineTo(.6,10);g.lineTo(-2.4,7.4);g.quadraticCurveTo(-8,-3,0,-14.4);g.closePath();F(g,'#4a4666',1.4);line(g,[[0,-11],[.2,15]],'#2a1c14',2.4);line(g,[[0,-11],[.2,15]],'#cfc6e6',1.1);for(const y of [-6,-2,2])for(const s of [-1,1])line(g,[[0,y+2],[s*3.8,y-.6]],'#8a84b4',.9);g.restore();},tuft:fluff,wooltuft:fluff,
  dust:heap(),stardust:heap({sp:'#ffe98a'}),fairydust:heap({sp:'#ffb0e8'}),lanterndust:heap({sp:'#ffe98a'}),thorn:spikes,thornstone:spikes,fang,pantherfang:fang,pebble:stones(1),brookpebble:stones(3),moleclaw:claws,batwing:wing,walrustusk:tusks,
  core:(g,it)=>{const c=it.col||'#ff9a3a';g.beginPath();g.arc(16,16,11.4,0,7);F(g,c,1.4);g.strokeStyle=mix(c,.6);g.lineWidth=1.6;g.beginPath();g.arc(16,16,7,.3,3.6);g.stroke();g.lineWidth=1.2;g.beginPath();g.arc(16,16,3.6,3,6.4);g.stroke();dot(g,16.6,16.4,1.9,'#fff6d0');sh(g,11.4,10.6,2.4,1.5,-.7,.9);},
  club:g=>{g.save();g.translate(16,16);g.rotate(-Math.PI/4);g.beginPath();g.moveTo(-2,14);g.quadraticCurveTo(-2.6,2,-5,-8);g.quadraticCurveTo(-5.6,-15.4,0,-15.6);g.quadraticCurveTo(5.6,-15.4,5,-8);g.quadraticCurveTo(2.6,2,2,14);g.closePath();F(g,'#b07840',1.4);
    g.strokeStyle='#7a4c24';g.lineWidth=.9;g.beginPath();g.moveTo(-2.6,-12);g.quadraticCurveTo(-1,-4,-1.2,4);g.moveTo(2.4,-13);g.quadraticCurveTo(1,-6,1.2,2);g.stroke();g.beginPath();g.ellipse(1.4,-8,1.3,1.9,.2,0,7);g.stroke();
    g.beginPath();g.roundRect(-5.4,-6.4,10.8,2.8,1.2);F(g,'#a8b0bc',1.1);for(const x of [-3,0,3])dot(g,x,-5,.6,'#f4f6fa');g.beginPath();g.roundRect(-2.6,6,5.2,8.4,1.2);F(g,'#8a4f2e',1.1);for(let y=7;y<14;y+=2)line(g,[[-2.4,y+1.2],[2.4,y-.4]],'#e0b27a',.8);g.beginPath();g.arc(0,15,2.9,0,7);F(g,'#9a6432',1.1);g.restore();},
  petsnack:g=>{g.save();g.translate(16,16);g.rotate(-.6);g.beginPath();g.moveTo(-8,-3);g.lineTo(8,-3);g.bezierCurveTo(7,-9.4,14,-9,13.4,-4);g.bezierCurveTo(16.4,-2,16.4,2,13.4,4);g.bezierCurveTo(14,9,7,9.4,8,3);g.lineTo(-8,3);g.bezierCurveTo(-7,9.4,-14,9,-13.4,4);g.bezierCurveTo(-16.4,2,-16.4,-2,-13.4,-4);g.bezierCurveTo(-14,-9,-7,-9.4,-8,-3);g.closePath();F(g,'#e6a75c',1.4);for(const [x,y] of [[-5,0],[0,.6],[5,-.4]])dot(g,x,y,.9,'#a8682c');g.restore();},
  rimescale:(g,it)=>{const c=it.col||'#8fd8f4';for(const [x,y] of [[16,10],[10,18.6],[22,18.6],[16,26]]){g.beginPath();g.moveTo(x-6,y-5);g.quadraticCurveTo(x,y-7.4,x+6,y-5);g.quadraticCurveTo(x+6,y+2,x,y+5);g.quadraticCurveTo(x-6,y+2,x-6,y-5);g.closePath();F(g,c,1.3);line(g,[[x,y-4.6],[x,y+2.6]],mix(c,.6),1);}}});
}

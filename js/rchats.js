"use strict";
/* ================= map-set heads on the hero (v2.3.143, user request) =================
   The 35 map-set heads had a bag picture but nothing drew them on the character, so a worn one looked like no hat at all.
   Each now has a hero version in the shape and colours of its bag picture: a circlet, helm, hood, wide-brim hat,
   crown or turban, plus its own touch (leaves, owl tufts, horns, feathers, a lamp, a visor...).
   x is the head's centre, hy the brow line, f the facing (±1), like every other hat. */
const RC_HATS={
  meadow:['circlet','#c9a24a','#8fe07a','leaves'],   woods:['hood','#7a5a38','#c8a26a','tufts'],     dunes:['turban','#f4ead0','#ffd88a'],
  caverns:['helm','#3a4a6a','#9fe8ff','gem'],        frost:['helm','#a8b8cc','#cfeeff','visor'],     crypt:['hood','#4a3a62','#b8a0e0','eyes'],
  fen:['brim','#3e5a3a','#4e6a44','#8ff0c0'],         grotto:['helm','#3a6a92','#e8dcc8','spikes'],   glacier:['helm','#7a9ac0','#dff2ff','visor'],
  caldera:['helm','#3a2a26','#ff8a4a','horns'],       starfall:['circlet','#e8c860','#e8d8ff','star'], heights:['helm','#7aa8d8','#e8f4ff','wings'],
  orchard:['brim','#e8c870','#d8b058','#c8402a'],     ruins:['circlet','#e8c87a','#5cbf4a','leaves'], quarry:['helm','#e8b030','#8a5a30','lamp'],
  jungle:['hood','#3e8a4a','#7ad05a','leaves'],       steppe:['crown','#b8a8e8','#fff4c0'],           dusk:['brim','#3a2a52','#4a3a66','#b88ae8'],
  peaks:['helm','#4a5a7a','#c8d8f0','feather'],       downs:['cap','#8a9a5a','#e8d860'],              farms:['brim','#e8c870','#d8b058','#5a8ac8'],
  marsh:['hood','#5a8a6a','#9fe0d0','reeds'],          thornmere:['helm','#6a4a30','#8a6a40','thorns'], crags:['helm','#7a7a82','#a8a8b0','feathers'],
  canyon:['helm','#b85a3a','#e8a860','visor'],        barrens:['hood','#5a5a5a','#ff8a4a','embers'],   moor:['hood','#3e4a42','#a8e0c8','eyes'],
  bramble:['brim','#6a8a3a','#7a9a48','#8a2a5a'],     mist:['hood','#9aa8c8','#e8f0ff','mist'],       amber:['brim','#e8c060','#f0d070','#c86a2a'],
  glen:['circlet','#6a9a4a','#9ad8e8','leaves'],      ridge:['helm','#6a4a2a','#3a5a2a','ears'],      isles:['helm','#e8ecf0','#7ad8d0','wings'],
  coast:['crown','#5a8ac8','#f4f0ff'],                barrow:['hood','#4a3a5a','#c8a8ff','eyes']};
function rcHatDraw(c,x,hy,f,[kind,a,b,extra]){
  const P_=(pts)=>{c.beginPath();pts();c.fill();c.stroke();};
  const leaf=(px,py,ang,l,col)=>{c.save();c.translate(px,py);c.rotate(ang);c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(l*.5,-l*.35,l,0);c.quadraticCurveTo(l*.5,l*.35,0,0);c.fill();c.stroke();c.restore();};
  if(kind==='hood'){ // a cowl round the head, the face left open
    c.fillStyle=a;c.beginPath();c.moveTo(x-13,hy+9);c.quadraticCurveTo(x-15,hy-15,x+f*1,hy-17);c.quadraticCurveTo(x+15,hy-15,x+13,hy+9);c.lineTo(x+9.5,hy+9);c.quadraticCurveTo(x+10.5,hy-8,x,hy-8.5);c.quadraticCurveTo(x-10.5,hy-8,x-9.5,hy+9);c.closePath();c.fill();c.stroke();
    c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.moveTo(x-9.5,hy+9);c.quadraticCurveTo(x-10.5,hy-8,x,hy-8.5);c.quadraticCurveTo(x+10.5,hy-8,x+9.5,hy+9);c.lineTo(x+8,hy+9);c.quadraticCurveTo(x+8.5,hy-6,x,hy-6.5);c.quadraticCurveTo(x-8.5,hy-6,x-8,hy+9);c.closePath();c.fill();
  }else if(kind==='helm'||kind==='cap'){
    c.fillStyle=a;P_(()=>{c.moveTo(x-11,hy-4);c.quadraticCurveTo(x-11,hy-19,x,hy-19);c.quadraticCurveTo(x+11,hy-19,x+11,hy-4);c.closePath();});
    if(kind==='cap'){c.fillStyle=a;P_(()=>c.ellipse(x+f*9,hy-4,8,2.6,0,0,7));c.fillStyle=b;c.beginPath();c.arc(x,hy-19,2,0,7);c.fill();c.stroke();}
    else{c.fillStyle=b;c.beginPath();c.roundRect(x-11.5,hy-7,23,3.6,1.4);c.fill();c.stroke();}
    c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.ellipse(x-4,hy-14,3.4,2,-.5,0,7);c.fill();
  }else if(kind==='brim'){
    c.fillStyle=a;P_(()=>c.ellipse(x,hy-6,16,4.6,0,0,7));c.fillStyle=b;P_(()=>{c.moveTo(x-8,hy-7);c.quadraticCurveTo(x-8,hy-20,x,hy-20);c.quadraticCurveTo(x+8,hy-20,x+8,hy-7);c.closePath();});
    c.fillStyle=extra;c.fillRect(x-8,hy-11,16,2.6);
  }else if(kind==='circlet'){
    c.strokeStyle=OL;c.lineWidth=3.4;c.beginPath();c.ellipse(x,hy-8,11,3.4,0,0,7);c.stroke();c.strokeStyle=a;c.lineWidth=2;c.stroke();c.strokeStyle=OL;c.lineWidth=1.1;
    c.fillStyle=b;c.beginPath();c.arc(x+f*2,hy-10.5,2.4,0,7);c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(x+f*2-.8,hy-11.3,.8,0,7);c.fill();
  }else if(kind==='crown'){
    c.fillStyle=a;P_(()=>{c.moveTo(x-10,hy-5);c.lineTo(x-11,hy-14);c.lineTo(x-6,hy-10);c.lineTo(x,hy-20);c.lineTo(x+6,hy-10);c.lineTo(x+11,hy-14);c.lineTo(x+10,hy-5);c.closePath();});
    c.fillStyle=b;for(const [k,y] of [[-11,-14],[0,-20],[11,-14]]){c.beginPath();c.arc(x+k,hy+y,1.8,0,7);c.fill();c.stroke();}
  }else if(kind==='turban'){
    c.fillStyle=a;P_(()=>{c.ellipse(x,hy-11,12,8,0,Math.PI,0);c.lineTo(x+12,hy-5);c.quadraticCurveTo(x,hy-2,x-12,hy-5);c.closePath();});
    c.strokeStyle='rgba(120,100,60,.45)';for(const k of [-3,2]){c.beginPath();c.moveTo(x-11,hy-9+k);c.quadraticCurveTo(x,hy-14+k,x+11,hy-9+k);c.stroke();}c.strokeStyle=OL;
    c.fillStyle=b;c.beginPath();c.arc(x+f*1,hy-11,2.6,0,7);c.fill();c.stroke();
  }
  // the set's own touch
  const top=kind==='hood'?hy-17:kind==='brim'?hy-20:hy-19;
  switch(extra){
    case 'leaves':for(const s of [-1,1])leaf(x+s*7,hy-9,s>0?-.5:Math.PI+.5,7,'#5cbf4a');break;
    case 'tufts':case 'ears':for(const s of [-1,1]){c.fillStyle=extra==='ears'?a:b;c.beginPath();if(extra==='ears')c.arc(x+s*8,top+3,3.4,0,7);else{c.moveTo(x+s*5,top+3);c.lineTo(x+s*10,top-5);c.lineTo(x+s*11,top+5);c.closePath();}c.fill();c.stroke();}break;
    case 'gem':c.fillStyle=b;c.beginPath();c.moveTo(x,hy-14);c.lineTo(x+2.6,hy-10.5);c.lineTo(x,hy-7);c.lineTo(x-2.6,hy-10.5);c.closePath();c.fill();c.stroke();break;
    case 'visor':c.fillStyle='#16203a';c.beginPath();c.roundRect(x-8+f*1,hy-11,16,3.6,1.6);c.fill();c.fillStyle='rgba(160,220,255,.8)';c.fillRect(x-6+f*1,hy-10.2,12,1.2);break;
    case 'eyes':c.fillStyle=b;for(const s of [-1,1]){c.beginPath();c.arc(x+s*3.4,hy-3,1.1,0,7);c.fill();}break;
    case 'spikes':case 'thorns':c.fillStyle=extra==='thorns'?'#e8dcc0':b;for(let k=-2;k<=2;k++){const px=x+k*4.4,py=hy-17+Math.abs(k)*2.6;c.beginPath();c.moveTo(px-1.8,py+2);c.lineTo(px+k*.6,py-5+Math.abs(k));c.lineTo(px+1.8,py+2);c.closePath();c.fill();c.stroke();}break;
    case 'horns':for(const s of [-1,1]){c.fillStyle=b;c.beginPath();c.moveTo(x+s*7,hy-13);c.quadraticCurveTo(x+s*16,hy-15,x+s*14,hy-23);c.quadraticCurveTo(x+s*12,hy-17,x+s*9,hy-17);c.closePath();c.fill();c.stroke();}break;
    case 'star':c.fillStyle='#fff4c0';c.beginPath();for(let k=0;k<10;k++){const r=k%2?1.6:4,an=-Math.PI/2+k*Math.PI/5;c.lineTo(x+Math.cos(an)*r,hy-15+Math.sin(an)*r);}c.closePath();c.fill();c.stroke();break;
    case 'wings':for(const s of [-1,1]){c.fillStyle='#f8faff';c.beginPath();c.moveTo(x+s*10,hy-10);c.quadraticCurveTo(x+s*16,hy-16,x+s*19,hy-22);c.quadraticCurveTo(x+s*15,hy-12,x+s*11,hy-6);c.closePath();c.fill();c.stroke();}break;
    case 'lamp':c.fillStyle='#6a6a6a';c.beginPath();c.roundRect(x-3,hy-17,6,6,1.4);c.fill();c.stroke();c.fillStyle='#fff4b0';c.beginPath();c.arc(x,hy-14,1.8,0,7);c.fill();break;
    case 'feather':leaf(x,top+1,-Math.PI/2-f*.3,11,'#f4f8ff');break;
    case 'feathers':leaf(x-6,top+4,-Math.PI/2-.6,11,'#8a5a30');leaf(x+6,top+4,-Math.PI/2+.6,11,'#8a5a30');leaf(x,top+1,-Math.PI/2,8,'#f4ece0');break;
    case 'reeds':c.strokeStyle='#c8e0a8';c.lineWidth=1.3;for(const k of [-4,4]){c.beginPath();c.moveTo(x+k,top+3);c.lineTo(x+k*1.5,top-6);c.stroke();}c.fillStyle='#7a5a3a';for(const k of [-4,4]){c.beginPath();c.ellipse(x+k*1.5,top-6,1.3,2.6,0,0,7);c.fill();}break;
    case 'embers':c.fillStyle=b;for(const [k,y] of [[-12,-14],[12,-17],[9,-22]]){c.beginPath();c.arc(x+k,hy+y+Math.sin(now*3+k)*1.2,1.1,0,7);c.fill();}break;
    case 'mist':c.fillStyle='rgba(230,240,255,.55)';for(const [k,r] of [[-9,3],[0,2.6],[9,3.2]]){c.beginPath();c.arc(x+k,hy+9,r,0,7);c.fill();}break;
  }
  if(kind==='brim'&&(extra==='#8a2a5a'))for(const [k,y] of [[-4,-15],[-1,-17],[3,-16]]){c.fillStyle=extra;c.beginPath();c.arc(x+k,hy+y,1.5,0,7);c.fill();}
}
/* (v2.3.144, user request) several heads still looked alike (the straw hats, the dark hoods, the leaf circlets, the
   visored helms). These get a shape of their own; the rest keep the drawing above. */
const RC_HAT_FN={};
{const L=(c,px,py,ang,l,col,w=.35)=>{c.save();c.translate(px,py);c.rotate(ang);c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(l*.5,-l*w,l,0);c.quadraticCurveTo(l*.5,l*w,0,0);c.fill();c.stroke();c.restore();};
 const dot=(c,x,y,r,col,st)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();if(st)c.stroke();};
 const dome=(c,x,hy,col,top=-19,w=11)=>{c.fillStyle=col;c.beginPath();c.moveTo(x-w,hy-4);c.quadraticCurveTo(x-w,hy+top,x,hy+top);c.quadraticCurveTo(x+w,hy+top,x+w,hy-4);c.closePath();c.fill();c.stroke();};
 const band=(c,x,hy,col,y=-7,h=3.6,w=11.5)=>{c.fillStyle=col;c.beginPath();c.roundRect(x-w,hy+y,w*2,h,1.4);c.fill();c.stroke();};
 const hood=(c,x,hy,f,col,top=-17)=>{c.fillStyle=col;c.beginPath();c.moveTo(x-13,hy+9);c.quadraticCurveTo(x-15,hy+top+2,x+f,hy+top);c.quadraticCurveTo(x+15,hy+top+2,x+13,hy+9);c.lineTo(x+9.5,hy+9);c.quadraticCurveTo(x+10.5,hy-8,x,hy-8.5);c.quadraticCurveTo(x-10.5,hy-8,x-9.5,hy+9);c.closePath();c.fill();c.stroke();};
 const shine=(c,x,y)=>{c.fillStyle='rgba(255,255,255,.3)';c.beginPath();c.ellipse(x,y,3.2,1.8,-.5,0,7);c.fill();};
 Object.assign(RC_HAT_FN,{
  // --- circlets, each its own kind ---
  meadow(c,x,hy,f){for(let k=0;k<9;k++){const a=Math.PI+k*Math.PI/8;L(c,x+Math.cos(a)*11,hy-7+Math.sin(a)*4,a+Math.PI/2*(k%2?1:-1)*.6,7,k%2?'#8fe07a':'#5cbf4a');}
    for(const k of [-5,5]){dot(c,x+k,hy-12,2,'#fff4f8',1);dot(c,x+k,hy-12,.9,'#ffd84a');}},
  ruins(c,x,hy,f){band(c,x,hy,'#e8c87a',-8,3);c.fillStyle='#d8c8a0';c.beginPath();c.moveTo(x-5,hy-8);c.lineTo(x-4,hy-16);c.lineTo(x,hy-21);c.lineTo(x+4,hy-16);c.lineTo(x+5,hy-8);c.closePath();c.fill();c.stroke();
    c.strokeStyle='rgba(120,100,60,.6)';c.beginPath();c.moveTo(x,hy-18);c.lineTo(x,hy-10);c.moveTo(x-2.4,hy-14);c.lineTo(x+2.4,hy-14);c.stroke();c.strokeStyle=OL;
    for(const s of [-1,1])for(let k=0;k<3;k++)L(c,x+s*(6+k*2.4),hy-8+k*.6,s>0?.3+k*.3:Math.PI-.3-k*.3,4,'#5cbf4a');},
  glen(c,x,hy,f){c.strokeStyle=OL;c.lineWidth=4.4;c.beginPath();c.ellipse(x,hy-8,11,3.6,0,0,7);c.stroke();c.strokeStyle='#5a8a3a';c.lineWidth=3;c.stroke();c.lineWidth=1.1;c.strokeStyle=OL;
    for(const [k,h,col] of [[-8,5,'#e85a4a'],[7,4,'#e8a04a']]){c.fillStyle='#f4ecd8';c.fillRect(x+k-.8,hy-9-h,1.6,h);c.fillStyle=col;c.beginPath();c.ellipse(x+k,hy-9-h,3,2,0,Math.PI,0);c.closePath();c.fill();c.stroke();dot(c,x+k-1,hy-10-h,.6,'#fff');}
    dot(c,x-f,hy-11.5,2.4,'#9ad8e8',1);c.fillStyle=`rgba(255,250,190,${.6+Math.sin(now*4)*.3})`;for(const [k,y] of [[-13,-16],[12,-18],[2,-20]]){c.beginPath();c.arc(x+k,hy+y,.9,0,7);c.fill();}},
  starfall(c,x,hy,f){c.strokeStyle=OL;c.lineWidth=3.4;c.beginPath();c.ellipse(x,hy-8,11,3.4,0,0,7);c.stroke();c.strokeStyle='#e8c860';c.lineWidth=2;c.stroke();c.lineWidth=1.1;c.strokeStyle=OL;
    for(let i=0;i<3;i++){const a=now*1.4+i*2.09,sx=x+Math.cos(a)*14,sy=hy-14+Math.sin(a)*4;c.fillStyle='#fff4c0';c.beginPath();for(let k=0;k<10;k++){const r=k%2?1:2.6,an=-Math.PI/2+k*Math.PI/5;c.lineTo(sx+Math.cos(an)*r,sy+Math.sin(an)*r);}c.closePath();c.fill();}
    dot(c,x,hy-11,2.4,'#e8d8ff',1);},
  // --- straw and field hats, each a different silhouette ---
  orchard(c,x,hy,f){c.fillStyle='#e8c870';c.beginPath();c.ellipse(x,hy-6,15,4.4,0,0,7);c.fill();c.stroke();dome(c,x,hy,'#d8b058',-16,8);c.fillStyle='#c8402a';c.fillRect(x-8,hy-9,16,2.4);
    dot(c,x+f*3,hy-18,3.4,'#d83a2a',1);c.strokeStyle='#5a3a1a';c.beginPath();c.moveTo(x+f*3,hy-21);c.lineTo(x+f*4,hy-24);c.stroke();c.strokeStyle=OL;L(c,x+f*4,hy-23,-.4*f,5,'#5cbf4a');},
  farms(c,x,hy,f){c.fillStyle='#5a8ac8';for(const k of [0,1]){c.beginPath();c.moveTo(x-f*9,hy-9);c.quadraticCurveTo(x-f*(15+k*3),hy-4+k*4,x-f*(13+k*5),hy+6+k*3);c.lineTo(x-f*(11+k*4),hy+4+k*3);c.quadraticCurveTo(x-f*12,hy-4,x-f*8,hy-9);c.fill();c.stroke();}
    c.fillStyle='#f0d880';c.beginPath();c.ellipse(x,hy-6,18,5,0,0,7);c.fill();c.stroke();c.strokeStyle='rgba(160,110,30,.5)';c.beginPath();c.ellipse(x,hy-6,13,3.4,0,0,7);c.stroke();c.strokeStyle=OL;dome(c,x,hy,'#e8c870',-15,8);c.fillStyle='#5a8ac8';c.fillRect(x-8,hy-9,16,2.6);},
  amber(c,x,hy,f){c.fillStyle='#e8c060';c.beginPath();c.moveTo(x-17,hy-5);c.lineTo(x,hy-22);c.lineTo(x+17,hy-5);c.quadraticCurveTo(x,hy-1,x-17,hy-5);c.closePath();c.fill();c.stroke();
    c.strokeStyle='rgba(160,110,30,.55)';for(const k of [-10,-5,5,10]){c.beginPath();c.moveTo(x,hy-21);c.lineTo(x+k*1.4,hy-4);c.stroke();}c.strokeStyle=OL;dot(c,x,hy-21,1.8,'#c86a2a',1);
    c.fillStyle='#f0a030';c.beginPath();c.moveTo(x+f*6,hy-12);c.quadraticCurveTo(x+f*8.4,hy-9,x+f*6,hy-7.4);c.quadraticCurveTo(x+f*3.6,hy-9,x+f*6,hy-12);c.fill();c.stroke();},
  bramble(c,x,hy,f){c.fillStyle='#6a8a3a';c.beginPath();c.moveTo(x-15,hy-3);c.quadraticCurveTo(x-16,hy-8,x-9,hy-8);c.lineTo(x+9,hy-8);c.quadraticCurveTo(x+16,hy-8,x+15,hy-3);c.quadraticCurveTo(x,hy-6,x-15,hy-3);c.closePath();c.fill();c.stroke();
    c.fillStyle='#7a9a48';c.beginPath();c.moveTo(x-9,hy-8);c.quadraticCurveTo(x-10,hy-17,x-2,hy-18);c.quadraticCurveTo(x+f*8,hy-21,x+9,hy-8);c.closePath();c.fill();c.stroke();
    c.strokeStyle='#4a3a1a';c.lineWidth=1.3;c.beginPath();c.moveTo(x-10,hy-9);c.quadraticCurveTo(x-3,hy-14,x+2,hy-10);c.quadraticCurveTo(x+6,hy-7,x+10,hy-11);c.stroke();c.lineWidth=1.1;c.strokeStyle=OL;
    for(const [k,y] of [[-6,-12],[-3,-13],[3,-10],[7,-11]])dot(c,x+k,hy+y,1.7,'#8a2a5a',1);},
  fen(c,x,hy,f){c.fillStyle='#3e7a3a';c.save();c.translate(x,hy-9);c.scale(1,.32);c.beginPath();c.moveTo(0,0);c.arc(0,0,16,f>0?.25:Math.PI+.25,f>0?Math.PI*2-.05:Math.PI*3-.05);c.closePath();c.restore();c.fill();c.stroke();
    c.strokeStyle='rgba(20,60,20,.5)';for(const a of [.8,2,3.2,4.4,5.6]){c.beginPath();c.moveTo(x,hy-9);c.lineTo(x+Math.cos(a)*13,hy-9+Math.sin(a)*4);c.stroke();}c.strokeStyle=OL;
    for(let k=0;k<6;k++){const a=k*1.047;L(c,x-f*4,hy-12,a,4,'#ffc0d8');}dot(c,x-f*4,hy-12,1.4,'#ffe08a');},
  dusk(c,x,hy,f){c.fillStyle='#3a2a52';c.beginPath();c.ellipse(x,hy-6,16,4.4,0,0,7);c.fill();c.stroke();
    c.beginPath();c.moveTo(x-9,hy-7);c.quadraticCurveTo(x-5,hy-18,x-f*2,hy-24);c.quadraticCurveTo(x-f*8,hy-30,x-f*14,hy-27);c.quadraticCurveTo(x+f*1,hy-22,x+9,hy-7);c.closePath();c.fill();c.stroke();
    c.fillStyle='#b88ae8';c.fillRect(x-8.5,hy-11,17,2.6);dot(c,x-f*14,hy-27,1.8,'#ffe27a',1);},
  // --- hoods, each with its own face ---
  crypt(c,x,hy,f){hood(c,x,hy,f,'#4a3a62',-19);c.fillStyle='#e8e0d0';c.beginPath();c.moveTo(x-6,hy-9);c.quadraticCurveTo(x-6,hy-17,x,hy-17);c.quadraticCurveTo(x+6,hy-17,x+6,hy-9);c.lineTo(x+3,hy-7);c.lineTo(x-3,hy-7);c.closePath();c.fill();c.stroke();
    dot(c,x-2.4,hy-12,1.5,'#2a1a3a');dot(c,x+2.4,hy-12,1.5,'#2a1a3a');c.fillStyle='#b8a0e0';for(const s of [-1,1]){c.beginPath();c.arc(x+s*2.4,hy-12,.7,0,7);c.fill();}},
  moor(c,x,hy,f){hood(c,x,hy,f,'#3e4a42');for(const [k,y,r] of [[-10,-10,2.6],[10,-10,2.6],[-5,-16,2.2],[5,-16,2.2]])dot(c,x+k,hy+y,r,'#6a8a5a',1);
    const lx=x+f*15,ly=hy+2+Math.sin(now*2)*1.5;c.strokeStyle='#4a4a52';c.beginPath();c.moveTo(x+f*11,hy-6);c.quadraticCurveTo(lx,hy-8,lx,ly-6);c.stroke();c.strokeStyle=OL;
    c.fillStyle='#2e2e34';c.beginPath();c.roundRect(lx-3,ly-6,6,8,1.4);c.fill();c.stroke();c.fillStyle=`rgba(168,224,200,${.7+Math.sin(now*5)*.3})`;c.fillRect(lx-1.8,ly-4.4,3.6,5);},
  barrow(c,x,hy,f){c.fillStyle='#4a3a5a';c.beginPath();c.moveTo(x-13,hy+9);c.quadraticCurveTo(x-15,hy-15,x+f,hy-18);c.quadraticCurveTo(x+15,hy-15,x+13,hy+9);
    for(let k=0;k<5;k++)c.lineTo(x+13-k*1-1.5,hy+(k%2?6:13));c.lineTo(x+9.5,hy+9);c.quadraticCurveTo(x+10.5,hy-8,x,hy-8.5);c.quadraticCurveTo(x-10.5,hy-8,x-9.5,hy+9);for(let k=0;k<5;k++)c.lineTo(x-9.5-k*.8-.8,hy+(k%2?6:14));c.closePath();c.fill();c.stroke();
    c.strokeStyle='#e8e0d0';c.lineWidth=1.6;c.beginPath();c.ellipse(x,hy-9,9,2.4,0,Math.PI,0);c.stroke();c.lineWidth=1.1;c.strokeStyle=OL;for(const k of [-5,0,5])dot(c,x+k,hy-11.6,1.3,'#e8e0d0',1);
    c.shadowColor='#c8a8ff';c.shadowBlur=6;dot(c,x-3.4,hy-3,1.2,'#c8a8ff');dot(c,x+3.4,hy-3,1.2,'#c8a8ff');c.shadowBlur=0;},
  barrens(c,x,hy,f){hood(c,x,hy,f,'#5a5a5a');c.fillStyle='#3a3434';c.beginPath();c.moveTo(x-9,hy+1);c.quadraticCurveTo(x,hy-1,x+9,hy+1);c.lineTo(x+8,hy+8);c.quadraticCurveTo(x,hy+11,x-8,hy+8);c.closePath();c.fill();c.stroke();
    c.strokeStyle='rgba(255,140,80,.5)';for(const y of [3.5,6]){c.beginPath();c.moveTo(x-6,hy+y);c.lineTo(x+6,hy+y);c.stroke();}c.strokeStyle=OL;
    c.fillStyle='#ff8a4a';for(const [k,y] of [[-12,-14],[12,-17],[9,-22]]){c.beginPath();c.arc(x+k,hy+y+Math.sin(now*3+k)*1.2,1.1,0,7);c.fill();}},
  mist(c,x,hy,f){c.save();c.globalAlpha=.88;hood(c,x,hy,f,'#9aa8c8',-18);c.restore();c.strokeStyle='rgba(240,246,255,.8)';c.lineWidth=1.3;
    c.beginPath();c.arc(x+f*2,hy-12,3.4,Math.PI*.2,Math.PI*1.8);c.stroke();c.beginPath();c.arc(x+f*2,hy-12,1.6,Math.PI,Math.PI*2.6);c.stroke();c.lineWidth=1.1;c.strokeStyle=OL;
    c.fillStyle='rgba(230,240,255,.55)';for(const [k,r] of [[-10,3.2],[-3,2.6],[4,2.8],[11,3.4]]){c.beginPath();c.arc(x+k,hy+9+Math.sin(now*1.5+k)*1,r,0,7);c.fill();}},
  // --- helms, each its own kind ---
  frost(c,x,hy,f){dome(c,x,hy,'#a8b8cc');band(c,x,hy,'#cfeeff');c.fillStyle='#e8f8ff';for(const k of [-9,-5,-1,3,7,10]){const l=k%2?5:3.4;c.beginPath();c.moveTo(x+k-1.4,hy-3.4);c.lineTo(x+k,hy-3.4+l);c.lineTo(x+k+1.4,hy-3.4);c.closePath();c.fill();c.stroke();}
    c.strokeStyle='#ffffff';for(const a of [0,1.05,2.1]){c.beginPath();c.moveTo(x+Math.cos(a)*3,hy-14+Math.sin(a)*3);c.lineTo(x-Math.cos(a)*3,hy-14-Math.sin(a)*3);c.stroke();}c.strokeStyle=OL;shine(c,x-5,hy-15);},
  glacier(c,x,hy,f){c.fillStyle='#bfe4ff';c.beginPath();c.moveTo(x-f*2,hy-17);c.quadraticCurveTo(x-f*12,hy-30,x-f*16,hy-20);c.quadraticCurveTo(x-f*10,hy-20,x-f*6,hy-14);c.closePath();c.fill();c.stroke();
    c.fillStyle='#7a9ac0';c.beginPath();c.moveTo(x-11,hy+2);c.lineTo(x-11,hy-10);c.quadraticCurveTo(x-11,hy-19,x,hy-19);c.quadraticCurveTo(x+11,hy-19,x+11,hy-10);c.lineTo(x+11,hy+2);c.lineTo(x+8,hy+2);c.lineTo(x+8,hy-3);c.lineTo(x-8,hy-3);c.lineTo(x-8,hy+2);c.closePath();c.fill();c.stroke();
    c.fillStyle='#16203a';c.beginPath();c.roundRect(x-8,hy-8,16,3,1.4);c.fill();c.fillStyle='rgba(160,220,255,.9)';c.fillRect(x-6,hy-7.3,12,1.1);shine(c,x-5,hy-14);},
  canyon(c,x,hy,f){band(c,x,hy,'#b85a3a',-9,4.4);c.fillStyle='#e8a860';c.beginPath();c.moveTo(x+f*2,hy-6);c.quadraticCurveTo(x+f*16,hy-6,x+f*17,hy-2);c.lineTo(x+f*2,hy-3);c.closePath();c.fill();c.stroke();
    for(const k of [-4.4,4.4]){c.fillStyle='#5a3a2a';c.beginPath();c.arc(x+k,hy-12,3.6,0,7);c.fill();c.stroke();c.fillStyle='#ffb050';c.beginPath();c.arc(x+k,hy-12,2.4,0,7);c.fill();dot(c,x+k-.8,hy-12.8,.8,'#fff');}},
  caverns(c,x,hy,f){dome(c,x,hy,'#3a4a6a');band(c,x,hy,'#2a3446');c.shadowColor='#9fe8ff';c.shadowBlur=8;
    for(const [k,h,a] of [[-3,8,-.3],[0,11,0],[3.4,7,.35]]){c.save();c.translate(x+k,hy-17);c.rotate(a);c.fillStyle='#9fe8ff';c.beginPath();c.moveTo(-1.8,2);c.lineTo(-1.4,-h+2);c.lineTo(0,-h);c.lineTo(1.4,-h+2);c.lineTo(1.8,2);c.closePath();c.fill();c.stroke();c.restore();}c.shadowBlur=0;},
  heights(c,x,hy,f){dome(c,x,hy,'#7a5a3a',-18);for(const s of [-1,1]){c.fillStyle='#7a5a3a';c.beginPath();c.moveTo(x+s*11,hy-6);c.quadraticCurveTo(x+s*13,hy+4,x+s*9,hy+8);c.lineTo(x+s*7,hy+2);c.closePath();c.fill();c.stroke();}
    c.fillStyle='#e8dcc0';c.fillRect(x-11,hy-5,22,2);for(const k of [-4.6,4.6]){c.fillStyle='#4a4a52';c.beginPath();c.arc(x+k,hy-12,3.8,0,7);c.fill();c.stroke();c.fillStyle='#7aa8d8';c.beginPath();c.arc(x+k,hy-12,2.6,0,7);c.fill();dot(c,x+k-.8,hy-13,.8,'#fff');}
    c.strokeStyle='#4a4a52';c.lineWidth=1.6;c.beginPath();c.moveTo(x-.8,hy-12);c.lineTo(x+.8,hy-12);c.stroke();c.lineWidth=1.1;c.strokeStyle=OL;},
  grotto(c,x,hy,f){band(c,x,hy,'#e8dcc8',-8,3.6);for(const [k,col,h] of [[-8,'#ff8aa8',9],[-3,'#3a9ad8',13],[3,'#ff8aa8',12],[8,'#3a9ad8',8]]){c.strokeStyle=OL;c.lineWidth=3.4;const br=()=>{c.beginPath();c.moveTo(x+k,hy-8);c.lineTo(x+k,hy-8-h);c.moveTo(x+k,hy-8-h*.5);c.lineTo(x+k+(k>0?3:-3),hy-8-h*.8);c.stroke();};br();c.strokeStyle=col;c.lineWidth=1.8;br();}
    c.lineWidth=1.1;c.strokeStyle=OL;c.fillStyle='#f4e8d8';c.beginPath();c.moveTo(x-3,hy-5);c.quadraticCurveTo(x,hy-12,x+3,hy-5);c.closePath();c.fill();c.stroke();},
  thornmere(c,x,hy,f){c.strokeStyle=OL;c.lineWidth=4.4;const vine=()=>{c.beginPath();c.moveTo(x-12,hy-7);c.quadraticCurveTo(x-6,hy-11,x,hy-7);c.quadraticCurveTo(x+6,hy-3,x+12,hy-7);c.moveTo(x-12,hy-7);c.quadraticCurveTo(x-6,hy-3,x,hy-7);c.quadraticCurveTo(x+6,hy-11,x+12,hy-7);c.stroke();};vine();c.strokeStyle='#6a4a30';c.lineWidth=2.4;vine();c.lineWidth=1.1;c.strokeStyle=OL;
    c.fillStyle='#e8dcc0';for(const [k,y,a] of [[-10,-8,-.9],[-5,-10,-.3],[0,-8,0],[5,-10,.3],[10,-8,.9],[-7,-5,2.8],[7,-5,-2.8]]){c.save();c.translate(x+k,hy+y);c.rotate(a);c.beginPath();c.moveTo(-1.3,0);c.lineTo(0,-5);c.lineTo(1.3,0);c.closePath();c.fill();c.stroke();c.restore();}},
  steppe(c,x,hy,f){c.fillStyle='#e8e0f0';c.beginPath();c.roundRect(x-12,hy-9,24,6,3);c.fill();c.stroke();dome(c,x,hy,'#b8a8e8',-20,9);c.fillStyle='#e8e0f0';c.beginPath();c.roundRect(x-12,hy-9,24,6,3);c.fill();c.stroke();
    c.strokeStyle='#8a6ac8';c.lineWidth=1.4;c.beginPath();c.moveTo(x,hy-20);c.quadraticCurveTo(x-f*6,hy-24,x-f*9,hy-18);c.stroke();c.lineWidth=1.1;c.strokeStyle=OL;dot(c,x-f*9,hy-17,2.2,'#fff4c0',1);
    c.fillStyle='#fff4c0';c.beginPath();c.arc(x,hy-14,3,Math.PI*.6,Math.PI*1.4+Math.PI);c.arc(x+1.4,hy-14.4,2.4,Math.PI*1.4+Math.PI,Math.PI*.6,true);c.fill();},
  coast(c,x,hy,f){c.fillStyle='#5a8ac8';c.beginPath();c.moveTo(x-11,hy-5);for(let k=0;k<5;k++){const px=x-11+k*5.5;c.quadraticCurveTo(px+1,hy-18-(k===2?5:k%2?0:3),px+5.5,hy-9);}c.lineTo(x+11,hy-5);c.closePath();c.fill();c.stroke();
    c.fillStyle='#f4d8c8';c.beginPath();c.moveTo(x,hy-21);c.lineTo(x-4.6,hy-12);c.quadraticCurveTo(x,hy-10,x+4.6,hy-12);c.closePath();c.fill();c.stroke();c.strokeStyle='rgba(160,100,80,.5)';for(const k of [-2,0,2]){c.beginPath();c.moveTo(x,hy-20);c.lineTo(x+k,hy-11.5);c.stroke();}c.strokeStyle=OL;
    for(let k=0;k<5;k++)dot(c,x-8+k*4,hy-6.4,1.4,'#f4f0ff',1);},
  jungle(c,x,hy,f){for(const [a,l,col] of [[-2.5,13,'#2e7a3a'],[-2.0,15,'#3e8a4a'],[-1.57,16,'#4ea85a'],[-1.15,15,'#3e8a4a'],[-.65,13,'#2e7a3a']])L(c,x,hy-8,a,l,col,.28);
    band(c,x,hy,'#8a5a2a',-8,3.4);dot(c,x,hy-6.3,1.8,'#ff6a3a',1);for(const s of [-1,1])dot(c,x+s*6,hy-6.3,1.2,'#ffd84a',1);},
  woods(c,x,hy,f){hood(c,x,hy,f,'#7a5a38',-17);for(const s of [-1,1]){c.fillStyle='#c8a26a';c.beginPath();c.moveTo(x+s*5,hy-14);c.lineTo(x+s*11,hy-24);c.lineTo(x+s*12,hy-12);c.closePath();c.fill();c.stroke();}
    for(const s of [-1,1]){dot(c,x+s*4,hy-12.5,3,'#e8d8b0',1);dot(c,x+s*4,hy-12.5,1.5,'#2a1a0a');}c.fillStyle='#e8a030';c.beginPath();c.moveTo(x-1.4,hy-11);c.lineTo(x,hy-8.4);c.lineTo(x+1.4,hy-11);c.closePath();c.fill();c.stroke();},
 });}
{const _dhRC=drawHat;drawHat=function(id,x,hy,f){const m=/^rc_([a-z]+)_h$/.exec(id||''),fn=m&&RC_HAT_FN[m[1]],d=m&&RC_HATS[m[1]];if(!fn&&!d)return _dhRC.apply(this,arguments);
  const c=ctx;c.save();c.lineJoin='round';c.strokeStyle=OL;c.lineWidth=1.1;try{if(fn)fn(c,x,hy,f<0?-1:1);else rcHatDraw(c,x,hy,f<0?-1:1,d);}finally{c.restore();}};}

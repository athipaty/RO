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
{const _dhRC=drawHat;drawHat=function(id,x,hy,f){const m=/^rc_([a-z]+)_h$/.exec(id||''),d=m&&RC_HATS[m[1]];if(!d)return _dhRC.apply(this,arguments);
  const c=ctx;c.save();c.lineJoin='round';c.strokeStyle=OL;c.lineWidth=1.1;try{rcHatDraw(c,x,hy,f<0?-1:1,d);}finally{c.restore();}};}

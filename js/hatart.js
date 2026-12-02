"use strict";
/* ================= hats of their own (v2.0.31, user request) =================
   Nine boss hats had no picture of their own (the bag showed a bare head and the hero wore nothing), so they all
   looked the same. Each now has its own design, on the item picture and on the hero:
     Amber Crown       gold band with three amber drops
     Eaglecrest Plume  bronze headband with a big striped feather swept back
     Reedwater Circlet woven green circlet with reeds and cattails
     Tidecaller Crown  blue crown shaped like breaking waves, a pearl in the middle
     Antler Crown      leather band with branching antlers
     Hollow Crown      tall black-violet crown with glowing hollow eyes
     Tempest Plume     silver band with tall storm plumes and a crackling bolt
     Foreman's Helm    copper hard hat with a brim and a little lamp
     Regent's Crown    pale silver spire crown with a ghostly veil
   Feet of the hat at hy (the brow line); x is the head's centre; f is the facing (±1). */
const HAT_ART={
  ambercrown(c,x,hy,f){c.fillStyle='#d8a030';c.beginPath();c.moveTo(x-10,hy-5);c.lineTo(x-10,hy-11);c.quadraticCurveTo(x-7,hy-15,x-5,hy-11);c.quadraticCurveTo(x,hy-18,x+5,hy-11);c.quadraticCurveTo(x+7,hy-15,x+10,hy-11);c.lineTo(x+10,hy-5);c.closePath();c.fill();c.stroke();
    c.fillStyle='#f0c860';c.fillRect(x-9.5,hy-8,19,2);
    for(const [k,r] of [[-6,2],[0,2.8],[6,2]]){c.fillStyle='#ff9a20';c.beginPath();c.moveTo(x+k,hy-7-r*2.2);c.quadraticCurveTo(x+k+r,hy-7-r*.4,x+k,hy-6.5);c.quadraticCurveTo(x+k-r,hy-7-r*.4,x+k,hy-7-r*2.2);c.fill();c.lineWidth=.8;c.stroke();c.lineWidth=1.1;
      c.fillStyle='rgba(255,240,180,.9)';c.beginPath();c.arc(x+k-r*.3,hy-8-r*.6,r*.3,0,7);c.fill();}},
  eagleplume(c,x,hy,f){c.fillStyle='#e8d8b0';c.beginPath();c.moveTo(x+f*5,hy-8);c.quadraticCurveTo(x+f*2,hy-22,x-f*13,hy-20);c.quadraticCurveTo(x-f*9,hy-13,x-f*1,hy-7);c.closePath();c.fill();c.stroke();
    c.fillStyle='#8a5a30';for(const t of [.3,.55,.8]){c.beginPath();const px=x+f*5-f*17*t,py=hy-8-12.5*Math.sin(t*2.6);c.moveTo(px,py);c.lineTo(px-f*1.6,py+3.4);c.lineTo(px+f*1.8,py+3.4);c.closePath();c.fill();}
    c.strokeStyle='#6a4020';c.lineWidth=1;c.beginPath();c.moveTo(x+f*4,hy-8);c.quadraticCurveTo(x-f*1,hy-18,x-f*12,hy-19.5);c.stroke();c.strokeStyle='#2a1c14';c.lineWidth=1.1;
    c.fillStyle='#a8743c';c.beginPath();c.roundRect(x-10,hy-8,20,3.6,1.6);c.fill();c.stroke();
    c.fillStyle='#e8c25a';c.beginPath();c.arc(x+f*5,hy-6.2,2,0,7);c.fill();c.lineWidth=.8;c.stroke();},
  reedcrown(c,x,hy,f){c.lineWidth=1.6;
    for(const [k,h,cat] of [[-8,12,0],[-4,17,1],[1,14,0],[5,19,1],[9,11,0]]){c.strokeStyle='#5a7a3a';c.beginPath();c.moveTo(x+k,hy-7);c.quadraticCurveTo(x+k+1,hy-7-h*.6,x+k+(k>0?2:-1),hy-7-h);c.stroke();
      if(cat){c.fillStyle='#7a4a2a';c.beginPath();c.ellipse(x+k+(k>0?2:-1),hy-8-h,1.5,3,0,0,7);c.fill();}}
    c.lineWidth=1.1;c.strokeStyle='#2a1c14';c.fillStyle='#a8c078';c.beginPath();c.roundRect(x-11,hy-8.5,22,4,2);c.fill();c.stroke();
    c.strokeStyle='#6a8a48';c.lineWidth=.9;for(let k=-9;k<10;k+=3){c.beginPath();c.moveTo(x+k,hy-8.3);c.lineTo(x+k+2,hy-4.7);c.stroke();}},
  tidecrown(c,x,hy,f){c.fillStyle='#4aa8d0';c.beginPath();c.moveTo(x-11,hy-5);
    for(const k of [-11,-4,3]){c.quadraticCurveTo(x+k+1,hy-18,x+k+5,hy-15);c.quadraticCurveTo(x+k+3,hy-12,x+k+6,hy-10);}c.lineTo(x+11,hy-14);c.lineTo(x+11,hy-5);c.closePath();c.fill();c.stroke();
    c.strokeStyle='#eaf8ff';c.lineWidth=1.2;for(const k of [-11,-4,3]){c.beginPath();c.moveTo(x+k+1.5,hy-14);c.quadraticCurveTo(x+k+2.5,hy-16.5,x+k+5,hy-15);c.stroke();}
    c.fillStyle='#2a7aa8';c.fillRect(x-10.5,hy-7.5,21,2);c.fillStyle='#fff8f0';c.beginPath();c.arc(x,hy-9,2.4,0,7);c.fill();c.strokeStyle='#2a1c14';c.lineWidth=.8;c.stroke();
    c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(x-.7,hy-9.8,.8,0,7);c.fill();},
  antlercrown(c,x,hy,f){c.strokeStyle='#5a3a1a';c.lineWidth=3.2;c.lineCap='round';
    const ant=s=>{c.beginPath();c.moveTo(x+s*6,hy-8);c.quadraticCurveTo(x+s*10,hy-14,x+s*9,hy-22);c.moveTo(x+s*8.6,hy-14);c.lineTo(x+s*14,hy-17);c.moveTo(x+s*9.6,hy-18);c.lineTo(x+s*5,hy-21);c.moveTo(x+s*12,hy-16);c.lineTo(x+s*14,hy-22);c.stroke();};
    ant(-1);ant(1);c.strokeStyle='#d8bc90';c.lineWidth=1.6;ant(-1);ant(1);c.lineCap='butt';c.lineWidth=1.1;c.strokeStyle='#2a1c14';
    c.fillStyle='#8a5a30';c.beginPath();c.roundRect(x-10,hy-8.5,20,3.8,1.6);c.fill();c.stroke();c.fillStyle='#e8c25a';c.beginPath();c.arc(x,hy-6.6,1.6,0,7);c.fill();},
  hollowcrown(c,x,hy,f){c.fillStyle='#2a2238';c.beginPath();c.moveTo(x-11,hy-5);c.lineTo(x-12,hy-16);c.lineTo(x-7,hy-12);c.lineTo(x-4,hy-23);c.lineTo(x,hy-14);c.lineTo(x+4,hy-23);c.lineTo(x+7,hy-12);c.lineTo(x+12,hy-16);c.lineTo(x+11,hy-5);c.closePath();c.fill();c.stroke();
    c.strokeStyle='#7a5ab0';c.lineWidth=1.3;c.beginPath();c.moveTo(x-10.5,hy-8);c.lineTo(x+10.5,hy-8);c.stroke();
    const gl=.65+Math.sin((typeof now!=='undefined'?now:0)*3)*.3;c.shadowColor='#b07aff';c.shadowBlur=6;c.fillStyle=`rgba(190,140,255,${gl})`;
    for(const k of [-5,5]){c.beginPath();c.ellipse(x+k,hy-12,1.7,2.6,0,0,7);c.fill();}c.shadowBlur=0;c.fillStyle='#0e0a16';for(const k of [-5,5]){c.beginPath();c.ellipse(x+k,hy-12,.7,1.3,0,0,7);c.fill();}},
  tempestplume(c,x,hy,f){for(const [k,h,col] of [[-5,13,'#7ac8f0'],[0,16,'#a8e0ff'],[5,12,'#7ac8f0']]){c.fillStyle=col;c.beginPath();c.moveTo(x+k-2.6,hy-8);c.quadraticCurveTo(x+k-f*3-4,hy-8-h*.6,x+k-f*5,hy-8-h);c.quadraticCurveTo(x+k-f*1+3,hy-8-h*.5,x+k+2.6,hy-8);c.closePath();c.fill();c.stroke();}
    c.fillStyle='#d8e0ea';c.beginPath();c.roundRect(x-10.5,hy-9,21,4.4,2);c.fill();c.stroke();
    c.fillStyle='#ffe066';c.strokeStyle='#5a4a08';c.lineWidth=.8;c.beginPath();c.moveTo(x+1.5,hy-11);c.lineTo(x-2,hy-6.6);c.lineTo(x+.3,hy-6.6);c.lineTo(x-1.5,hy-2.6);c.lineTo(x+2.6,hy-7.8);c.lineTo(x+.4,hy-7.8);c.closePath();c.fill();c.stroke();
    if(Math.sin((typeof now!=='undefined'?now:0)*7)>.6){c.strokeStyle='rgba(255,240,150,.9)';c.lineWidth=1;c.beginPath();c.moveTo(x+9,hy-19);c.lineTo(x+11,hy-16);c.lineTo(x+9.5,hy-15);c.lineTo(x+12,hy-11);c.stroke();}},
  foremanhelm(c,x,hy,f){c.fillStyle='#a0603a';c.beginPath();c.ellipse(x,hy-5.5,15,3.6,0,0,7);c.fill();c.stroke();
    c.beginPath();c.moveTo(x-11,hy-6);c.quadraticCurveTo(x-11,hy-19,x,hy-19.5);c.quadraticCurveTo(x+11,hy-19,x+11,hy-6);c.closePath();c.fillStyle='#c07848';c.fill();c.stroke();
    c.strokeStyle='#8a4a28';c.lineWidth=2;c.beginPath();c.moveTo(x,hy-19);c.lineTo(x,hy-7);c.stroke();c.lineWidth=1.1;c.strokeStyle='#2a1c14';
    c.fillStyle='#e8e0d0';c.beginPath();c.roundRect(x+f*6-3.2,hy-13,6.4,5,1.6);c.fill();c.stroke();c.fillStyle='rgba(255,230,140,.95)';c.beginPath();c.arc(x+f*6,hy-10.5,1.8,0,7);c.fill();
    c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(x-5,hy-15,3,1.6,-.5,0,7);c.fill();},
  regentcrown(c,x,hy,f){c.fillStyle='rgba(220,214,236,.3)';c.beginPath();c.moveTo(x-11,hy-6);c.quadraticCurveTo(x-15,hy+4,x-12,hy+12);c.lineTo(x+12,hy+12);c.quadraticCurveTo(x+15,hy+4,x+11,hy-6);c.closePath();c.fill();
    c.fillStyle='#d8d0e8';c.beginPath();c.moveTo(x-10,hy-5);c.lineTo(x-10,hy-13);c.lineTo(x-7,hy-11);c.lineTo(x-5,hy-19);c.lineTo(x-2.5,hy-12);c.lineTo(x,hy-25);c.lineTo(x+2.5,hy-12);c.lineTo(x+5,hy-19);c.lineTo(x+7,hy-11);c.lineTo(x+10,hy-13);c.lineTo(x+10,hy-5);c.closePath();c.fill();c.stroke();
    c.fillStyle='#a898c8';c.fillRect(x-9.5,hy-8,19,2);c.fillStyle='#9ad8ff';for(const k of [-5,5]){c.beginPath();c.arc(x+k,hy-10,1.3,0,7);c.fill();}
    c.shadowColor='#e8e0ff';c.shadowBlur=6;c.fillStyle='#f4f0ff';c.beginPath();c.moveTo(x,hy-17);c.lineTo(x+2,hy-13.5);c.lineTo(x,hy-10);c.lineTo(x-2,hy-13.5);c.closePath();c.fill();c.shadowBlur=0;c.lineWidth=.8;c.stroke();}};
{const _drawHatArt=drawHat;drawHat=function(id,x,hy,f){const a=HAT_ART[id];if(!a)return _drawHatArt.apply(this,arguments);
  const c=ctx;c.save();c.lineJoin='round';c.strokeStyle=OL;c.lineWidth=1.1;try{a(c,x,hy,f<0?-1:1);}finally{c.restore();}};}

"use strict";
/* ================= the long, low monsters given presence (v2.3.559, user request: "improve the long flat monsters") =================
   Marsh Leech, Deep Eel, Fen Lurker and Basalt Crawler are long and low, so at game size they read as thin dark lines.
   They are drawn bigger (js/mobart.js MA_K) and each gets something of its own around it:
     Marsh Leech     a wet, glistening slime trail behind it, shine sliding along its body, and drool when it hunts
     Deep Eel        swimming through the air as through deep water: its lights pulse in a wave from head to tail,
                     bubbles rise off it and a faint current ripples round it
     Fen Lurker      half-sunk in murky swamp water: a waterline over its belly and legs with ripples spreading out,
                     so it looks like it is lurking, not lying flat
     Basalt Crawler  lava glowing between its stone plates, pulsing with its heat, with smoke and sparks rising off its back
   All original drawings. Picture only. */
const FM_BOB={grottoeel2:[1.2,.08]};
const FM={
  marshleech:{
    back(s,t,ph,mv){const c=ctx,g=c.createLinearGradient(-s*3.2,0,-s*.6,0);g.addColorStop(0,'rgba(190,210,170,0)');g.addColorStop(1,'rgba(190,210,170,.42)');
      c.fillStyle=g;c.beginPath();c.ellipse(-s*1.6,-s*.02,s*1.6,s*.2,0,0,7);c.fill();
      for(let i=0;i<4;i++){const x=-s*(1+i*.55),a=.5-i*.1;c.fillStyle=`rgba(240,255,230,${a.toFixed(3)})`;c.beginPath();c.ellipse(x,-s*.06,s*.12,s*.035,0,0,7);c.fill();}},
    front(s,t,ph,mv,angry){const c=ctx,k=((t*(mv?.9:.35)+ph)%1);for(let i=0;i<2;i++){const q=(k+i*.5)%1,x=-s*(1.6-q*2.1),y=-s*(.62+Math.sin(q*Math.PI)*.12);
        const g=c.createRadialGradient(x,y,0,x,y,s*.22);g.addColorStop(0,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.ellipse(x,y,s*.22,s*.09,0,0,7);c.fill();}
      if(angry){const d=((t*1.4+ph)%1);c.fillStyle=`rgba(200,230,180,${(.8*(1-d)).toFixed(3)})`;c.beginPath();c.ellipse(s*.75,-s*.6+d*s*.55,s*.05,s*.08+d*s*.04,0,0,7);c.fill();}}},
  grottoeel2:{
    back(s,t,ph,mv){const c=ctx;for(let i=0;i<3;i++){const k=((t*.45+ph+i/3)%1);c.strokeStyle=`rgba(150,220,240,${(.28*(1-k)).toFixed(3)})`;c.lineWidth=Math.max(.6,s*.04);
        c.beginPath();c.ellipse(-s*.2,-s*1.15,s*(1.1+k*.8),s*(.35+k*.25),0,0,7);c.stroke();}},
    front(s,t,ph,mv,angry){const c=ctx;
      for(let i=0;i<7;i++){const u=i/6,x=s*(.45-u*1.6),y=-s*(1.05+Math.sin(u*4.5+t*(mv?5:2)+ph)*.12),w=.5+.5*Math.sin(t*4-i*.9+ph),r=s*.13;
        const g=c.createRadialGradient(x,y,0,x,y,r*2);g.addColorStop(0,`rgba(170,255,240,${(.75*w).toFixed(3)})`);g.addColorStop(1,'rgba(90,220,230,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r*2,0,7);c.fill();}
      for(let i=0;i<4;i++){const k=((t*.6+ph*.5+i*.27)%1),x=s*(.3-i*.4)+Math.sin(k*8+i)*s*.08,y=-s*(1.3+k*1.2);c.strokeStyle=`rgba(210,250,255,${(.7*(1-k)).toFixed(3)})`;c.lineWidth=Math.max(.5,s*.03);
        c.beginPath();c.arc(x,y,s*(.05+k*.04),0,7);c.stroke();}}},
  fenlurker:{
    back(s,t,ph,mv){const c=ctx;c.fillStyle='rgba(40,70,45,.45)';c.beginPath();c.ellipse(-s*.2,-s*.02,s*2.4,s*.42,0,0,7);c.fill();
      for(let i=0;i<3;i++){const k=((t*(mv?.8:.35)+ph+i/3)%1);c.strokeStyle=`rgba(190,220,180,${(.4*(1-k)).toFixed(3)})`;c.lineWidth=Math.max(.6,s*.04);c.beginPath();c.ellipse(-s*.2,-s*.02,s*(2+k*.5),s*(.36+k*.14),0,0,7);c.stroke();}},
    front(s,t,ph,mv,angry){const c=ctx,y0=-s*.2,sw=Math.sin(t*1.3+ph)*s*.02;
      // the murky water over its belly and legs: an even band with a soft top edge and a lit waterline
      const g=c.createLinearGradient(0,y0-s*.06,0,s*.12);g.addColorStop(0,'rgba(60,95,65,0)');g.addColorStop(.3,'rgba(55,90,60,.72)');g.addColorStop(.75,'rgba(45,78,50,.6)');g.addColorStop(1,'rgba(40,70,45,0)');
      c.fillStyle=g;c.beginPath();c.moveTo(-s*2.4,y0+sw);for(let i=0;i<=12;i++){const x=-s*2.4+i*s*.36;c.lineTo(x,y0+Math.sin(i*1.3+t*2+ph)*s*.025+sw);}c.lineTo(s*1.9,s*.15);c.lineTo(-s*2.4,s*.15);c.closePath();c.fill();
      c.strokeStyle='rgba(220,240,210,.55)';c.lineWidth=Math.max(.6,s*.035);c.beginPath();for(let i=0;i<=12;i++){const x=-s*2.4+i*s*.36,y=y0+Math.sin(i*1.3+t*2+ph)*s*.025+sw;i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();
      if(mv){c.strokeStyle='rgba(230,245,220,.6)';c.beginPath();c.moveTo(s*1.75,y0);c.quadraticCurveTo(s*2.1,y0-s*.1,s*2.3,y0+s*.02);c.stroke();}}},
  basaltcrawler:{
    back(s,t,ph,mv){const c=ctx;for(let i=0;i<3;i++){const k=((t*.4+ph+i/3)%1),x=-s*(.9-i*.5)+Math.sin(k*4+i)*s*.1,y=-s*(.7+k*1.1);c.fillStyle=`rgba(80,70,70,${(.28*(1-k)).toFixed(3)})`;c.beginPath();c.arc(x,y,s*(.12+k*.22),0,7);c.fill();}},
    front(s,t,ph,mv,angry){const c=ctx,heat=(.55+.45*Math.sin(t*(angry?6:2)+ph))*(angry?1.25:1),op=c.globalCompositeOperation;c.globalCompositeOperation='lighter';
      for(let i=0;i<9;i++){const x=-s*(1.2-i*.24),w=.6+.4*Math.sin(t*3-i*.8+ph),a=Math.min(1,.8*heat*w),y=-s*(.37+Math.sin(i*.9+t*(mv?12:1.2))*.02),g=c.createRadialGradient(x,y,0,x,y,s*.2);
        g.addColorStop(0,`rgba(255,150,50,${(a*.7).toFixed(3)})`);g.addColorStop(1,'rgba(255,70,10,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,s*.2,0,7);c.fill();
        c.strokeStyle=`rgba(255,${190+i*6},90,${a.toFixed(3)})`;c.lineWidth=Math.max(.7,s*.045);c.lineCap='round';c.beginPath();c.moveTo(x-s*.02,y-s*.13);c.quadraticCurveTo(x+s*.03,y,x-s*.01,y+s*.13);c.stroke();}
      c.globalCompositeOperation=op;
      for(let i=0;i<4;i++){const k=((t*.8+ph+i/4)%1),x=-s*(1-i*.5)+Math.sin(k*6+i)*s*.08,y=-s*(.55+k*.9);c.fillStyle=`rgba(255,${160+i*20},70,${(.9*(1-k)).toFixed(3)})`;c.beginPath();c.arc(x,y,s*.04,0,7);c.fill();}}}};
addEventListener('load',()=>{try{if(typeof MOB_LOOKS==='undefined')return;
  for(const id in FM){const base=MOB_LOOKS[id];if(!base)continue;const B=FM_BOB[id];
    const fn=function(m,o){const G=FM[id]||{},K=(typeof MA_K!=='undefined'&&MA_K[id])||1,F=o.f<0?-1:1,s=o.s,t=o.t,ph=m.ph||0,bob=B?Math.sin(t*B[0]+ph)*s*B[1]:0,mv=!!o.mv,angry=!!m.aggroed;
      const layer=L=>{if(!L)return;ctx.save();try{ctx.translate(o.x,o.y);ctx.scale(F*K,K);ctx.translate(0,bob);L(s,t,ph,mv,angry);}catch(e){}finally{ctx.restore();}};
      // (v2.3.592) not round a 3D body (js/mob3d.js): those draw their own touches
      const d3=()=>m._m3at!=null&&now-m._m3at<.25;if(!o.flash&&!d3())layer(G.back);const r=base.apply(this,arguments);if(!o.flash&&!d3())layer(G.front);return r;};
    for(const k in base)fn[k]=base[k];MOB_LOOKS[id]=fn;}}catch(e){}});

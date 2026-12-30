"use strict";
/* ================= the hooded ghosts told apart (v2.3.558, user request: "improve the hooded ghosts") =================
   Four hooded spirits looked alike at game size (a dark hood over a robe). Each now carries a mark of its own,
   drawn over (and behind) its existing picture, bobbing with it:
     Deepshade      a spirit of the deep dark: violet soul-motes circle its hood, and smoke tendrils stream out behind it
     Barrow Shade   a barrow-king's shadow: a rusted iron burial crown on its hood and a grave chain with a padlock
                    hanging from its waist, swinging as it drifts; cold grave-mist pools under it
     Ash Wraith     a spirit of fire and ash: glowing ember cracks run across its robe, a smoke plume rises from the hood
                    and cinders drift up off it
     Ash Revenant   the burned miner: a dented miner's helmet over the hood with a flickering lamp that throws a beam
                    ahead of it, and an ember heart glowing through its chest
   All original drawings. Picture only. */
const GM_BOB={deepshade:[1.4,.12],barrowshade:[1.4,.08],ashwraith:[1.8,.1],ashrevenant:[1.6,.08]};
const gmA=(c,a)=>c.replace(/[\d.]+\)$/,a.toFixed(3)+')');
const GM={
  deepshade:{
    back(s,t,ph,mv,angry){const c=ctx;c.lineCap='round';
      for(let i=0;i<3;i++){const w=t*(mv?3:1.6)+ph+i*2.1,y0=-s*(.4+i*.35);c.strokeStyle=`rgba(40,30,70,${.32-i*.06})`;c.lineWidth=s*(.22-i*.04);
        c.beginPath();c.moveTo(-s*.4,y0);c.bezierCurveTo(-s*1.0,y0+Math.sin(w)*s*.3,-s*1.5,y0-Math.cos(w*1.1)*s*.35,-s*(1.9+i*.2),y0-s*.3+Math.sin(w*1.3)*s*.25);c.stroke();}},
    front(s,t,ph,mv,angry){const c=ctx,hx=s*.2,hy=-s*2.0,n=5,sp=angry?2.6:1.3;
      for(let i=0;i<n;i++){const a=t*sp+ph+i*6.283/n,x=hx+Math.cos(a)*s*.75,y=hy+Math.sin(a)*s*.22-s*.1,front=Math.sin(a)>0,r=s*(front?.1:.07);
        const g=c.createRadialGradient(x,y,0,x,y,r*3);g.addColorStop(0,`rgba(225,200,255,${front?.95:.55})`);g.addColorStop(.35,`rgba(160,110,255,${front?.6:.3})`);g.addColorStop(1,'rgba(120,70,220,0)');
        c.fillStyle=g;c.beginPath();c.arc(x,y,r*3,0,7);c.fill();}}},
  barrowshade:{
    back(s,t,ph){const c=ctx;for(let i=0;i<3;i++){const a=(.5+.5*Math.sin(t*1.2+ph+i*2))*.22;c.fillStyle=`rgba(170,190,210,${a.toFixed(3)})`;c.beginPath();c.ellipse((i-1)*s*.35,-s*.05,s*.55,s*.13,0,0,7);c.fill();}},
    front(s,t,ph,mv,angry){const c=ctx,lw=Math.max(.8,s*.05);
      // the iron crown on the hood
      const cx=s*.03,cy=-s*1.98,w=s*.26;c.lineJoin='round';
      c.beginPath();c.moveTo(cx-w,cy);for(let i=0;i<=4;i++){const x=cx-w+i*w*.5;c.lineTo(x-w*.12,cy);c.lineTo(x,cy-s*(i%2?.14:.22));c.lineTo(x+w*.12,cy);}c.lineTo(cx+w,cy);c.lineTo(cx+w*.9,cy+s*.09);c.lineTo(cx-w*.9,cy+s*.09);c.closePath();
      const g=c.createLinearGradient(cx-w,cy-s*.3,cx+w,cy+s*.1);g.addColorStop(0,'#a08060');g.addColorStop(.5,'#6a4a30');g.addColorStop(1,'#3a2618');c.fillStyle=g;c.fill();c.lineWidth=lw;c.strokeStyle='#1a1008';c.stroke();
      c.fillStyle='#8a2a2a';c.beginPath();c.arc(cx,cy+s*.05,s*.05,0,7);c.fill();
      // the grave chain with its padlock, swinging
      const sw=Math.sin(t*(mv?3:1.5)+ph)*.35+(angry?Math.sin(t*9)*.15:0),ax=s*.05,ay=-s*.95,L=s*.55,ex=ax+Math.sin(sw)*L,ey=ay+Math.cos(sw)*L;
      for(let i=0;i<5;i++){const k=(i+.5)/5,x=ax+(ex-ax)*k,y=ay+(ey-ay)*k;c.strokeStyle='#5a5a62';c.lineWidth=lw*.9;c.beginPath();c.ellipse(x,y,s*.045,s*.07,sw+(i%2?1.57:0),0,7);c.stroke();}
      c.fillStyle='#6a6a72';c.strokeStyle='#1a1a20';c.lineWidth=lw;c.beginPath();c.roundRect?c.roundRect(ex-s*.1,ey,s*.2,s*.16,s*.03):c.rect(ex-s*.1,ey,s*.2,s*.16);c.fill();c.stroke();
      c.beginPath();c.arc(ex,ey,s*.07,Math.PI,0);c.stroke();c.fillStyle='#1a1a20';c.beginPath();c.arc(ex,ey+s*.07,s*.025,0,7);c.fill();}},
  ashwraith:{
    back(s,t,ph,mv,angry){const c=ctx;for(let i=0;i<4;i++){const k=((t*.5+ph*.3+i*.25)%1),x=s*.1+Math.sin(k*5+i)*s*.2,y=-s*2.7-k*s*1.1;
        c.fillStyle=`rgba(70,60,60,${(.32*(1-k)).toFixed(3)})`;c.beginPath();c.arc(x,y,s*(.18+k*.3),0,7);c.fill();}},
    front(s,t,ph,mv,angry){const c=ctx,heat=(.55+.45*Math.sin(t*(angry?7:2.2)+ph))*(angry?1.25:1);c.lineCap='round';c.lineJoin='round';
      const cracks=[[[-.35,-1.6],[-.2,-1.3],[-.32,-1.0],[-.15,-.7]],[[.25,-1.5],[.1,-1.15],[.3,-.85]],[[-.05,-1.2],[.05,-.9],[-.08,-.55],[.06,-.35]]];
      for(const cr of cracks){c.strokeStyle=`rgba(255,120,40,${Math.min(1,.5*heat).toFixed(3)})`;c.lineWidth=s*.11;c.beginPath();cr.forEach(([x,y],i)=>i?c.lineTo(x*s,y*s):c.moveTo(x*s,y*s));c.stroke();
        c.strokeStyle=`rgba(255,220,140,${Math.min(1,.85*heat).toFixed(3)})`;c.lineWidth=s*.04;c.stroke();}
      for(let i=0;i<6;i++){const k=((t*.7+ph+i/6)%1),x=(Math.sin(i*2.3+k*3)*.6)*s,y=-s*(.4+k*2.4);c.fillStyle=`rgba(255,${150+i*12},60,${(.9*(1-k)).toFixed(3)})`;c.beginPath();c.arc(x,y,s*.05*(1-k*.5),0,7);c.fill();}}},
  ashrevenant:{
    front(s,t,ph,mv,angry){const c=ctx,lw=Math.max(.8,s*.05),hx=s*.12,hy=-s*1.74,fl=.75+.25*Math.sin(t*13+ph)*Math.sin(t*5.3);
      // the lamp's beam, ahead of it
      const bg=c.createLinearGradient(hx+s*.2,hy,hx+s*1.8,hy);bg.addColorStop(0,`rgba(255,235,160,${(.35*fl).toFixed(3)})`);bg.addColorStop(1,'rgba(255,235,160,0)');
      c.fillStyle=bg;c.beginPath();c.moveTo(hx+s*.2,hy-s*.03);c.lineTo(hx+s*1.8,hy-s*.35);c.lineTo(hx+s*1.8,hy+s*.4);c.closePath();c.fill();
      // the dented helmet
      c.beginPath();c.ellipse(hx,hy+s*.06,s*.27,s*.22,0,Math.PI,0);c.lineTo(hx+s*.32,hy+s*.08);c.lineTo(hx-s*.32,hy+s*.08);c.closePath();
      const g=c.createLinearGradient(hx-s*.3,hy-s*.2,hx+s*.3,hy+s*.1);g.addColorStop(0,'#c8b070');g.addColorStop(.6,'#8a7038');g.addColorStop(1,'#4a3a18');c.fillStyle=g;c.fill();c.lineWidth=lw;c.strokeStyle='#2a2010';c.stroke();
      c.strokeStyle='rgba(40,30,10,.6)';c.lineWidth=lw*.7;c.beginPath();c.moveTo(hx-s*.12,hy-s*.18);c.lineTo(hx-s*.05,hy-s*.08);c.stroke();
      // the lamp
      c.fillStyle='#3a3020';c.beginPath();c.arc(hx+s*.2,hy-s*.03,s*.1,0,7);c.fill();
      const lg=c.createRadialGradient(hx+s*.22,hy-s*.03,0,hx+s*.22,hy-s*.03,s*.32);lg.addColorStop(0,`rgba(255,250,210,${fl.toFixed(3)})`);lg.addColorStop(.3,`rgba(255,220,120,${(.6*fl).toFixed(3)})`);lg.addColorStop(1,'rgba(255,200,90,0)');
      c.fillStyle=lg;c.beginPath();c.arc(hx+s*.22,hy-s*.03,s*.32,0,7);c.fill();
      // the ember heart
      const hb=(.6+.4*Math.max(0,Math.sin(t*(angry?6:2.4)+ph)))*(angry?1.3:1),ex=s*.02,ey=-s*1.2,eg=c.createRadialGradient(ex,ey,0,ex,ey,s*.35);
      eg.addColorStop(0,`rgba(255,240,200,${Math.min(1,.95*hb).toFixed(3)})`);eg.addColorStop(.3,`rgba(255,130,60,${Math.min(1,.7*hb).toFixed(3)})`);eg.addColorStop(1,'rgba(200,40,20,0)');
      c.fillStyle=eg;c.beginPath();c.arc(ex,ey,s*.35,0,7);c.fill();}}};
// draw the marks with each ghost, in its own drawing space (facing, its size-up K, its bob)
addEventListener('load',()=>{try{if(typeof MOB_LOOKS==='undefined')return;
  for(const id in GM){const base=MOB_LOOKS[id];if(!base)continue;const G=GM[id],B=GM_BOB[id]||[1.5,.1];
    const fn=function(m,o){const K=(typeof MA_K!=='undefined'&&MA_K[id])||1,F=o.f<0?-1:1,s=o.s,t=o.t,ph=m.ph||0,bob=Math.sin(t*B[0]+ph)*s*B[1],mv=!!o.mv,angry=!!m.aggroed;
      const layer=L=>{if(!L||((id==='ashrevenant'||id==='barrowshade')&&typeof MFN!=='undefined'&&MFN[id]&&!window.MOB_OLDART))return;/* their new pictures (js/mobnew17.js, js/mobnew21.js) carry their own marks */ctx.save();try{ctx.translate(o.x,o.y);ctx.scale(F*K,K);ctx.translate(0,bob);L(s,t,ph,mv,angry);}catch(e){}finally{ctx.restore();}};
      if(!o.flash)layer(G.back);const r=base.apply(this,arguments);if(!o.flash)layer(G.front);return r;};
    for(const k in base)fn[k]=base[k];MOB_LOOKS[id]=fn;}}catch(e){}});

"use strict";
/* ================= the animal bosses on the mounts' 3D bodies (v2.3.446, user request) =================
   The mounts (js/mount3d.js) are solid 3D figures that turn to where they walk and plant their feet; the four animal
   bosses now use the same bodies instead of flat side drawings, bigger and dressed as bosses:
     Hopper Chieftain  the Meadow Hopper's body: a scarred brown buck with a leaf war-mantle, a bone necklace and a gold crown
     Greymane Alpha    the Grey Lupe's body: a dark wolf with a great silver mane, a spiked collar, red eyes and a scar
     Elder Antlerking  the Aurel Stag's body: an old forest stag with golden glowing antlers hung with vines, moss on its back
     Cinder Wyrm       the Emberdrake's body: a charred dragon with glowing lava cracks and embers rising off its back
   All original artwork, drawn in code. */
const B3={n:0,glow:(c,o,r,col,a)=>{const g=c.createRadialGradient(o.x,o.y,0,o.x,o.y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=a==null?1:a;c.fillStyle=g;c.beginPath();c.arc(o.x,o.y,r,0,7);c.fill();c.globalAlpha=1;}};
// a little gold crown standing on a point (cx,cy,h) of the figure
function b3Crown(c,pt,a,h,w,OL,gem,sc){sc=sc||1;const pts=[];const n=5;for(let i=0;i<=n*2;i++){const b=-w+i*w/n,up=(i%2===0?(i===n?5.2:3.6):1.2)*sc;pts.push([a,b,h+up]);}
  const base=[[a,w,h],[a,-w,h]];const o=[...pts,...base].map(q=>pt(...q));c.beginPath();o.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();
  c.fillStyle='#f2c447';c.fill();c.strokeStyle=OL;c.lineWidth=1.1;c.stroke();
  const bl=[[a,w*.95,h+1.1],[a,-w*.95,h+1.1]].map(q=>pt(...q));c.strokeStyle='#b8862a';c.lineWidth=1;c.beginPath();c.moveTo(bl[0].x,bl[0].y);c.lineTo(bl[1].x,bl[1].y);c.stroke();
  const g=pt(a,0,h+2*sc);c.fillStyle=gem||'#e04a4a';c.beginPath();c.arc(g.x,g.y,1.3*sc,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(g.x-.4,g.y-.4,.45,0,7);c.fill();}

const BOSS3D={
  hopperchief:{rig:'hopper',L:{body:'#9a7650',dark:'#664a30',light:'#c8a47a',belly:'#ead8b8',mane:'#5a4028',eye:'#ffb020'},
    deco:({add,pt,c,up,H,headD,topAt,OL,mv,ph0})=>{
      // the leaf war-mantle over the back and shoulders
      const bodyD=pt(0,0,up).d;add(bodyD+.03,()=>{const leaves=[[-9,0,1.5],[-6,4.5,.2],[-6,-4.5,.2],[-2,0,2],[2,4,.4],[2,-4,.4],[6,0,1.4],[-11,3,-.5],[-11,-3,-.5]];
        for(const [a,b,lift] of leaves){const o=pt(a,b,topAt(a)+lift),sw=mv?Math.sin(ph0*2+a)*.15:Math.sin(now*1.5+a)*.06;
          c.save();c.translate(o.x,o.y);c.rotate(-.5+b*.08+sw);c.fillStyle=OL;c.beginPath();c.ellipse(0,0,8,4.4,0,0,7);c.fill();
          c.fillStyle=(a+b)%2?'#5a9a3a':'#3e7a2a';c.beginPath();c.ellipse(0,0,6.6,3.2,0,0,7);c.fill();c.strokeStyle='#2a5018';c.lineWidth=.7;c.beginPath();c.moveTo(-4.5,0);c.lineTo(4.5,0);c.stroke();c.restore();}});
      // the bone necklace round the neck
      add(pt(12,0,up).d+.04,()=>{for(let i=-3;i<=3;i++){const o=pt(12+Math.abs(i)*.3,i*2.2,up+5-Math.abs(i)*.45);c.fillStyle=OL;c.beginPath();c.ellipse(o.x,o.y+1,1.6,2.6,0,0,7);c.fill();c.fillStyle='#f2ead8';c.beginPath();c.ellipse(o.x,o.y+1,1,2,0,0,7);c.fill();}});
      // a scar across the haunch
      add(bodyD+.05,()=>{const a=pt(-13,3,up+4),b=pt(-7,6,up-2);c.strokeStyle='#d8b8a0';c.lineWidth=1.2;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();});
      // the crown between the ears
      add(headD+.2,()=>b3Crown(c,pt,H.head[0]-1,H.head[2]+8,6.2,OL,null,1.5));}},
  lupealpha:{rig:'greylupe',L:{body:'#5c6270',dark:'#383c46',light:'#8e94a2',belly:'#a8acb6',mane:'#dfe4ec',eye:'#ff3a2a'},
    deco:({add,pt,c,up,H,headD,group,OL,mv,ph})=>{
      // the great silver mane over the neck and shoulders: rows of pointed fur tufts, back to front
      add(pt(15,0,up).d+.03,()=>{const tufts=[];for(let r=0;r<4;r++)for(let j=-2;j<=2;j++){const a=7+r*3.6,b=j*2.3*(1-r*.12);tufts.push([a,b,up+10.5+r*1.3-Math.abs(j)*.9]);}
        const P_=tufts.map(q=>({q,o:pt(...q)}));P_.sort((A,B)=>A.o.d-B.o.d);
        for(const {q,o} of P_){const sw=mv?Math.sin(ph*1.5+q[0]+q[1])*1.2:Math.sin(now*1.8+q[0]+q[1])*.4,tip=pt(q[0]-9,q[1]*1.35+sw*.4,q[2]+6.5+sw),l=pt(q[0]+.8,q[1]+3,q[2]-1.5),rr=pt(q[0]+.8,q[1]-3,q[2]-1.5);
          c.beginPath();c.moveTo(l.x,l.y);c.quadraticCurveTo(o.x,o.y-4,tip.x,tip.y);c.quadraticCurveTo(o.x+1,o.y+1,rr.x,rr.y);c.quadraticCurveTo(o.x,o.y+3,l.x,l.y);c.closePath();
          c.fillStyle=OL;c.save();c.lineWidth=1.6;c.strokeStyle=OL;c.stroke();c.restore();const g=c.createLinearGradient(o.x,o.y+3,tip.x,tip.y);g.addColorStop(0,'#9aa0ac');g.addColorStop(.6,'#d6dae2');g.addColorStop(1,'#f4f6fa');c.fillStyle=g;c.fill();}});
      // the spiked collar
      add(pt(18,0,up).d+.04,()=>{const ring=[];for(let i=0;i<14;i++){const t=i/14*6.283;ring.push([18+Math.cos(t)*1.2,Math.sin(t)*5.6,up+6+Math.cos(t)*4.2]);}
        const o=ring.map(q=>pt(...q));c.strokeStyle=OL;c.lineWidth=4.2;c.beginPath();o.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();c.stroke();
        c.strokeStyle='#6a2a1a';c.lineWidth=2.6;c.stroke();
        for(let i=0;i<14;i+=2){const q=ring[i],a=pt(...q),b=pt(q[0]+1.5,q[1]*1.35,up+6+(q[2]-up-6)*1.35);if(a.d<pt(18,0,up+6).d-2)continue;c.fillStyle='#d8dde6';c.strokeStyle=OL;c.lineWidth=.8;c.beginPath();c.moveTo(a.x-1.2,a.y);c.lineTo(b.x,b.y);c.lineTo(a.x+1.2,a.y);c.closePath();c.fill();c.stroke();}});
      // red eye glow and a scar over the eye
      add(headD+.2,()=>{for(const b of [3.6,-3.6]){const o=pt(27.5,b,H.head[2]+2);if(o.d<headD-.8)continue;B3.glow(c,o,5.5,'rgba(255,60,40,.75)');
        const s0=pt(26,b*1.05,H.head[2]+5.5),s1=pt(29.5,b*1.05,H.head[2]-1.5);c.strokeStyle='#e8c8c0';c.lineWidth=1;c.beginPath();c.moveTo(s0.x,s0.y);c.lineTo(s1.x,s1.y);c.stroke();}});}},
  antlerking:{rig:'aurelstag',L:{body:'#7a5638',dark:'#4e3420',light:'#a8805a',belly:'#dcc4a0',mane:'#5a3e26',eye:'#7fffd0',horn:'#e6d6b0'},
    deco:({add,pt,c,up,H,headD,topAt,OL,mv,ph})=>{const hu=H.head[2];
      // moss and little flowers on the back
      add(pt(0,0,up).d+.03,()=>{for(const [a,b,r] of [[-10,1,3.4],[-6,-2,3],[-2,2.5,2.6],[2,-1,3.2],[6,1.5,2.4]]){const o=pt(a,b,topAt(a)+.4);c.fillStyle='#3e6a2a';c.beginPath();c.ellipse(o.x,o.y,r*1.3,r*.7,0,0,7);c.fill();c.fillStyle='#5a8a3a';c.beginPath();c.ellipse(o.x-.6,o.y-.5,r*.9,r*.45,0,0,7);c.fill();}
        for(const [a,b,col] of [[-9,0,'#ffe27a'],[-3,2,'#f0a0c0'],[3,-1,'#ffffff']]){const o=pt(a,b,topAt(a)+1.6);c.fillStyle=col;c.beginPath();c.arc(o.x,o.y,1.1,0,7);c.fill();}});
      // vines hanging from the antlers, and their tips glow
      add(headD+.15,()=>{for(const b of [-1,1]){for(const [p0,len] of [[[19.5,b*5,hu+13],7],[[17.8,b*6,hu+18],9]]){const sw=mv?Math.sin(ph*2+len)*.8:Math.sin(now*1.3+len)*.5;
          const a=pt(...p0),z=pt(p0[0]+sw,p0[1]*1.1,p0[2]-len);c.strokeStyle='#3a6a2a';c.lineWidth=1.1;c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo((a.x+z.x)/2+2,(a.y+z.y)/2,z.x,z.y);c.stroke();
          c.fillStyle='#5a9a3a';c.beginPath();c.ellipse(z.x,z.y,1.4,.9,.6,0,7);c.fill();}
        for(const tp of [[16,b*7,hu+22],[17,b*5,hu+28],[23.5,b*8.5,hu+19],[12,b*10,hu+23]])B3.glow(c,pt(...tp),4.2,'rgba(255,230,140,.9)',.55+Math.sin(now*3+tp[0])*.25);}
        for(const b of [3.4,-3.4]){const o=pt(25.5,b,hu+1.5);if(o.d>=headD-.8)B3.glow(c,o,4.5,'rgba(120,255,210,.8)');}});
      // a few spirit motes drift up around it
      add(pt(0,0,up).d+40,()=>{for(let i=0;i<5;i++){const t=(now*.35+i/5)%1,o=pt(-14+i*7,Math.sin(i*2.3)*9,up+6+t*34);c.globalAlpha=Math.sin(t*Math.PI)*.8;c.fillStyle='#b8ffd8';c.beginPath();c.arc(o.x,o.y,1.2,0,7);c.fill();}c.globalAlpha=1;});}},
  cinderwyrm:{rig:'emberdrake',L:{body:'#4a1c16',dark:'#2a0c08',light:'#8a3a26',belly:'#ff9a3a',mane:'#1a0806',eye:'#ffd040',horn:'#1e1410'},OL:'#160604',
    deco:({add,pt,c,up,H,headD,topAt,R,nearB})=>{
      // glowing lava veins over the back and down the near flank
      add(pt(0,0,up).d+.03,()=>{c.save();const pulse=.65+Math.sin(now*3)*.25;c.shadowColor='#ff7a1a';c.shadowBlur=4;c.lineCap='round';
        const nb=nearB;for(const sp of R.spine.slice(0,4)){const a=sp[0],r=sp[1],h=up+sp[2];
          const vein=[[a-2.5,nb*r*.25,h+r*.85],[a-.8,nb*r*.55,h+r*.55],[a+.6,nb*r*.7,h+r*.15],[a-.6,nb*r*.8,h-r*.3]].map(q=>pt(...q));
          c.strokeStyle=`rgba(255,${130+Math.round(pulse*70)},40,${.7+pulse*.3})`;c.lineWidth=1.1;c.beginPath();vein.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.stroke();
          const br=pt(a+1.8,nb*r*.45,h+r*.65);c.lineWidth=.8;c.beginPath();c.moveTo(vein[1].x,vein[1].y);c.lineTo(br.x,br.y);c.stroke();}
        c.restore();});
      // smoke and embers rise off its back
      add(pt(0,0,up).d+40,()=>{for(let i=0;i<7;i++){const t=(now*.5+i/7)%1,a=-16+i*4.6,o=pt(a,Math.sin(i*1.7)*6,topAt(a)+2+t*30);
          c.globalAlpha=Math.sin(t*Math.PI)*.9;c.fillStyle=i%2?'#ffb040':'#ff6a20';c.beginPath();c.arc(o.x+Math.sin(now*2+i)*2,o.y,1.3-t*.6,0,7);c.fill();}
        c.globalAlpha=1;});
      // the eyes and the jaw glow
      add(headD+.2,()=>{for(const b of [3.6,-3.6]){const o=pt(28,b,H.head[2]+2);if(o.d>=headD-.8)B3.glow(c,o,5,'rgba(255,200,60,.8)');}
        B3.glow(c,pt(35,0,H.head[2]-3),6,'rgba(255,120,30,.5)',.6+Math.sin(now*4)*.3);});}}};
// the figure's size against the monster's (the mounts are drawn about twice the hero; a boss is bigger still)
const B3_K=d=>Math.max(1.3,(d.size||20)/14);

function drawBoss3d(m,o){const B=BOSS3D[m.d.id];if(!B||typeof drawMount3d!=='function')return false;
  if(!m._b3)m._b3='boss3d:'+(++B3.n);const k=B3_K(m.d),x=o.x,y=o.y;
  const p={x,y,face:m.face<0?-1:1,moving:!!m.moving,back:false,name:m._b3};
  ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.translate(-x,-y);
  try{drawMount3d(p,B.rig,{L:B.L,OL:B.OL,key:m._b3,k,deco:B.deco,noDust:false});}finally{ctx.restore();}
  return true;}

// they take over the bosses' looks once every other look file has loaded (lighting wrappers leave them alone: _mr)
addEventListener('load',()=>{try{if(typeof MOB_LOOKS==='undefined')return;
  for(const id in BOSS3D){const old=MOB_LOOKS[id];const fn=function(m,o){if(window.B3_OFF||!m||!m.d||!drawBoss3d(m,o))return old&&old.apply(this,arguments);};fn._mr=1;fn._b3=1;MOB_LOOKS[id]=fn;}}catch(e){}});

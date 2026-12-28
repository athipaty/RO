"use strict";
/* ================= the animal bosses on the mounts' 3D bodies (v2.3.446, user request) =================
   The mounts (js/mount3d.js) are solid 3D figures that turn to where they walk and plant their feet; the four animal
   bosses now use the same bodies instead of flat side drawings, bigger and dressed as bosses:
     Hopper Chieftain  the Meadow Hopper's body: a scarred brown buck with a leaf war-mantle, a bone necklace and a gold crown
     Greymane Alpha    the Grey Lupe's body: a dark wolf with a great silver mane, a spiked collar, red eyes and a scar
     Elder Antlerking  the Aurel Stag's body: an old forest stag with golden glowing antlers hung with vines, moss on its back
     Cinder Wyrm       the Emberdrake's body: a charred dragon with glowing lava cracks and embers rising off its back
   All original artwork, drawn in code. */
// (v2.3.454) a glow is a small picture made once per colour and stamped, not a new gradient every frame (lighter on phones)
const B3={n:0,ga:1,gs:new Map(),glow:(c,o,r,col,a)=>{let s=B3.gs.get(col);if(!s){s=document.createElement('canvas');s.width=s.height=48;const g=s.getContext('2d'),gr=g.createRadialGradient(24,24,0,24,24,24);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,48,48);B3.gs.set(col,s);}
  if(!(r>0))return;c.globalAlpha=B3.ga*(a==null?1:Math.max(0,a));c.drawImage(s,o.x-r,o.y-r,r*2,r*2);c.globalAlpha=B3.ga;}};
// a little gold crown standing on a point (cx,cy,h) of the figure
function b3Crown(c,pt,a,h,w,OL,gem,sc){sc=sc||1;const pts=[];const n=5;for(let i=0;i<=n*2;i++){const b=-w+i*w/n,up=(i%2===0?(i===n?5.2:3.6):1.2)*sc;pts.push([a,b,h+up]);}
  const base=[[a,w,h],[a,-w,h]];const o=[...pts,...base].map(q=>pt(...q));c.beginPath();o.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();
  c.fillStyle='#f2c447';c.fill();c.strokeStyle=OL;c.lineWidth=1.1;c.stroke();
  const bl=[[a,w*.95,h+1.1],[a,-w*.95,h+1.1]].map(q=>pt(...q));c.strokeStyle='#b8862a';c.lineWidth=1;c.beginPath();c.moveTo(bl[0].x,bl[0].y);c.lineTo(bl[1].x,bl[1].y);c.stroke();
  const g=pt(a,0,h+2*sc);c.fillStyle=gem||'#e04a4a';c.beginPath();c.arc(g.x,g.y,1.3*sc,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(g.x-.4,g.y-.4,.45,0,7);c.fill();}

const BOSS3D={
  hopperchief:{rig:'hopper',L:{body:'#6e5034',dark:'#3e2816',light:'#9a7650',belly:'#c8b08a',mane:'#3a2818',eye:'#ff7a20'},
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
  lupealpha:{rig:'greylupe',L:{body:'#464b57',dark:'#24272f',light:'#6e7482',belly:'#8a8e98',mane:'#c8ccd4',eye:'#ff2a1a'},
    deco:(A)=>{const {add,pt,c,up,H,headD,group,OL,mv,ph}=A;
      // the great silver mane over the neck and shoulders: rows of pointed fur tufts, back to front
      add(pt(15,0,up).d+.03,()=>{const tufts=[];for(let r=0;r<4;r++)for(let j=-2;j<=2;j++){const a=7+r*3.6,b=j*2.3*(1-r*.12);tufts.push([a,b,up+10.5+r*1.3-Math.abs(j)*.9]);}
        const P_=tufts.map(q=>({q,o:pt(...q)}));P_.sort((A,B)=>A.o.d-B.o.d);
        for(const {q,o} of P_){const sw=mv?Math.sin(ph*1.5+q[0]+q[1])*1.2:Math.sin(now*1.8+q[0]+q[1])*.4,tip=pt(q[0]-9,q[1]*1.35+sw*.4,q[2]+6.5+sw),l=pt(q[0]+.8,q[1]+3,q[2]-1.5),rr=pt(q[0]+.8,q[1]-3,q[2]-1.5);
          c.beginPath();c.moveTo(l.x,l.y);c.quadraticCurveTo(o.x,o.y-4,tip.x,tip.y);c.quadraticCurveTo(o.x+1,o.y+1,rr.x,rr.y);c.quadraticCurveTo(o.x,o.y+3,l.x,l.y);c.closePath();
          c.lineWidth=1.6;c.strokeStyle=OL;c.stroke();c.fillStyle='#c6cad4';c.fill();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1;c.beginPath();c.moveTo(o.x,o.y);c.quadraticCurveTo((o.x+tip.x)/2,(o.y+tip.y)/2-1,tip.x,tip.y);c.stroke();}});
      // the spiked collar
      add(pt(18,0,up).d+.04,()=>{const ring=[];for(let i=0;i<14;i++){const t=i/14*6.283;ring.push([18+Math.cos(t)*1.2,Math.sin(t)*5.6,up+6+Math.cos(t)*4.2]);}
        const o=ring.map(q=>pt(...q));c.strokeStyle=OL;c.lineWidth=4.2;c.beginPath();o.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();c.stroke();
        c.strokeStyle='#6a2a1a';c.lineWidth=2.6;c.stroke();
        for(let i=0;i<14;i+=2){const q=ring[i],a=pt(...q),b=pt(q[0]+1.5,q[1]*1.35,up+6+(q[2]-up-6)*1.35);if(a.d<pt(18,0,up+6).d-2)continue;c.fillStyle='#d8dde6';c.strokeStyle=OL;c.lineWidth=.8;c.beginPath();c.moveTo(a.x-1.2,a.y);c.lineTo(b.x,b.y);c.lineTo(a.x+1.2,a.y);c.closePath();c.fill();c.stroke();}});
      b3WolfJaw(A);
      // red eye glow and a scar over the eye
      add(headD+.2,()=>{for(const b of [3.6,-3.6]){const o=pt(27.5,b,H.head[2]+2);if(o.d<headD-.8)continue;B3.glow(c,o,5.5,'rgba(255,60,40,.75)');
        const s0=pt(26,b*1.05,H.head[2]+5.5),s1=pt(29.5,b*1.05,H.head[2]-1.5);c.strokeStyle='#e8c8c0';c.lineWidth=1;c.beginPath();c.moveTo(s0.x,s0.y);c.lineTo(s1.x,s1.y);c.stroke();}});}},
  antlerking:{rig:'aurelstag',L:{body:'#5a3d26',dark:'#341f10',light:'#84603e',belly:'#a88a68',mane:'#3a2614',eye:'#7fffd0',horn:'#d8c8a0'},
    deco:(A)=>{const {add,pt,c,up,H,headD,topAt,OL,mv,ph}=A,hu=H.head[2];b3StagMane(A);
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
      add(pt(0,0,up).d+40,()=>{for(let i=0;i<5;i++){const t=(now*.35+i/5)%1,o=pt(-14+i*7,Math.sin(i*2.3)*9,up+6+t*34);c.globalAlpha=B3.ga*(Math.sin(t*Math.PI)*.8);c.fillStyle='#b8ffd8';c.beginPath();c.arc(o.x,o.y,1.2,0,7);c.fill();}c.globalAlpha=B3.ga;});}},
  cinderwyrm:{rig:'emberdrake',L:{body:'#4a1c16',dark:'#2a0c08',light:'#8a3a26',belly:'#ff9a3a',mane:'#1a0806',eye:'#ffd040',horn:'#1e1410'},OL:'#160604',
    deco:(A)=>{const {add,pt,c,up,H,headD,topAt,R,nearB}=A;
      // glowing lava veins over the back and down the near flank
      add(pt(0,0,up).d+.03,()=>{c.save();const pulse=.65+Math.sin(now*3)*.25;c.lineCap='round';
        const nb=nearB;for(const sp of R.spine.slice(0,4)){const a=sp[0],r=sp[1],h=up+sp[2];
          const vein=[[a-2.5,nb*r*.25,h+r*.85],[a-.8,nb*r*.55,h+r*.55],[a+.6,nb*r*.7,h+r*.15],[a-.6,nb*r*.8,h-r*.3]].map(q=>pt(...q));
          c.beginPath();vein.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.strokeStyle=`rgba(255,110,20,${.25*pulse})`;c.lineWidth=3.2;c.stroke();c.strokeStyle=`rgba(255,${130+Math.round(pulse*70)},40,${.7+pulse*.3})`;c.lineWidth=1.1;c.stroke();
          const br=pt(a+1.8,nb*r*.45,h+r*.65);c.lineWidth=.8;c.beginPath();c.moveTo(vein[1].x,vein[1].y);c.lineTo(br.x,br.y);c.stroke();}
        c.restore();});
      // smoke and embers rise off its back
      add(pt(0,0,up).d+40,()=>{for(let i=0;i<7;i++){const t=(now*.5+i/7)%1,a=-16+i*4.6,o=pt(a,Math.sin(i*1.7)*6,topAt(a)+2+t*30);
          c.globalAlpha=B3.ga*(Math.sin(t*Math.PI)*.9);c.fillStyle=i%2?'#ffb040':'#ff6a20';c.beginPath();c.arc(o.x+Math.sin(now*2+i)*2,o.y,1.3-t*.6,0,7);c.fill();}
        c.globalAlpha=B3.ga;});
      b3WyrmJaw(A);
      // the eyes and the jaw glow
      add(headD+.2,()=>{for(const b of [3.6,-3.6]){const o=pt(28,b,H.head[2]+2);if(o.d>=headD-.8)B3.glow(c,o,5,'rgba(255,200,60,.8)');}
        B3.glow(c,pt(35,0,H.head[2]-3),6,'rgba(255,120,30,.5)',.6+Math.sin(now*4)*.3);});}}};

/* ---- what makes them frightening (v2.3.447, user request: scarier and stronger than an ordinary boss) ----
   every one: a dark aura curling round its feet, angry brows over glowing eyes, bared fangs, hackles or spikes down the back;
   and each its own: the Chieftain's curled horns and red war paint, the Alpha's snarl, scars and steaming breath,
   the Antlerking's bone face-mask and thorned antlers, the Wyrm's great horns and the fire licking from its jaws */
const B3_MENACE={
  hopperchief:{aura:'rgba(120,40,20,',eyes:[[20,5.2,3]],mouth:[22,-3.5],fang:3.2,teeth:'buck',
    extra:({add,pt,c,H,headD,OL,up})=>{const hx=H.head[0],hu=H.head[2];
      // curled horns, like a ram's, sweeping back from the brow
      add(headD+.15,()=>{for(const b of [-1,1]){const ch=[[hx-1,b*4.5,hu+6.5],[hx-5,b*7.5,hu+10],[hx-9,b*8,hu+8],[hx-9.5,b*7,hu+4.5],[hx-7.5,b*6.5,hu+3]].map(q=>pt(...q));
        for(const pass of [0,1]){c.strokeStyle=pass?'#e2d2b0':OL;c.lineWidth=pass?2.6:4.4;c.beginPath();ch.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.stroke();}
        c.strokeStyle='#a89470';c.lineWidth=.8;for(let i=1;i<4;i++){const q=ch[i];c.beginPath();c.moveTo(q.x-1.4,q.y-1);c.lineTo(q.x+1.4,q.y+1);c.stroke();}}});
      // red war paint on the cheeks and the haunch
      add(headD+.22,()=>{c.strokeStyle='#c81e14';c.lineWidth=1.3;for(const b of [1,-1]){const e=pt(20,b*5.2,hu+3);if(e.d<headD-.8)continue;for(const k of [0,1.6]){const a=pt(21.5,b*5.6,hu+1.5-k),z=pt(18.5,b*6.2,hu-.5-k);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(z.x,z.y);c.stroke();}}});
      add(pt(0,0,up).d+.06,()=>{c.strokeStyle='#b01a10';c.lineWidth=1.5;for(const k of [0,2.6]){const a=pt(-12+k,6.5,up+5),z=pt(-9+k,7.5,up-1);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(z.x,z.y);c.stroke();}});}},
  lupealpha:{aura:'rgba(30,20,50,',eyes:[[27.5,3.6,2]],mouth:[37,-4],fang:3,snarl:true,spikes:{from:-15,to:6,n:8,len:6.5,col:'#2a2d36',tip:'#6e7482'},
    extra:({add,pt,c,H,headD,up,nearB})=>{const hu=H.head[2];
      // old scars on the near flank
      add(pt(0,0,up).d+.06,()=>{c.strokeStyle='#b8a8a8';c.lineWidth=1;for(const [a,h,l] of [[-8,up+6,5],[-3,up+8,4],[2,up+5,4.5]]){const p0=pt(a,nearB*8.5,h),p1=pt(a+l*.5,nearB*9,h-l);c.beginPath();c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y);c.stroke();}});
      // steaming breath
      add(headD+.3,()=>{for(let i=0;i<3;i++){const t=(now*.8+i/3)%1,o=pt(40+t*8,Math.sin(i*2)*1.5,hu-3+t*5);c.globalAlpha=B3.ga*((1-t)*.35);c.fillStyle='#e8eef4';c.beginPath();c.arc(o.x,o.y,1.2+t*3,0,7);c.fill();}c.globalAlpha=B3.ga;});}},
  antlerking:{aura:'rgba(20,70,50,',eyes:[[25.5,3.4,1.5]],mouth:[28.5,-3.5],fang:2.4,
    extra:({add,pt,c,H,headD,OL})=>{const hx=H.head[0],hu=H.head[2];
      // a bone mask over the face, the eyes burning through
      add(headD+.12,()=>{const o=pt(hx+3.2,0,hu+.8);if(o.d<headD-1)return;const q=[[hx+1,0,hu+5.2],[hx+4,3.4,hu+3.5],[hx+6.5,2.2,hu-.5],[hx+7.5,0,hu-2.2],[hx+6.5,-2.2,hu-.5],[hx+4,-3.4,hu+3.5]].map(v=>pt(...v));
        c.beginPath();q.forEach((v,i)=>i?c.lineTo(v.x,v.y):c.moveTo(v.x,v.y));c.closePath();c.fillStyle='#e8e0c8';c.fill();c.strokeStyle=OL;c.lineWidth=1.2;c.stroke();
        c.strokeStyle='#a89a78';c.lineWidth=.7;const m0=pt(hx+5,0,hu+2),m1=pt(hx+7,0,hu-1.5);c.beginPath();c.moveTo(m0.x,m0.y);c.lineTo(m1.x,m1.y);c.stroke();
        for(const b of [2.2,-2.2]){const e=pt(hx+4,b,hu+2);c.fillStyle='#120a04';c.beginPath();c.ellipse(e.x,e.y,1.6,1.2,0,0,7);c.fill();B3.glow(c,e,4,'rgba(120,255,210,.9)');c.fillStyle='#c8fff0';c.beginPath();c.arc(e.x,e.y,.7,0,7);c.fill();}});
      // thorns along the antlers
      add(headD+.16,()=>{c.fillStyle='#d8c8a0';c.strokeStyle=OL;c.lineWidth=.8;for(const b of [-1,1])for(const [a,bb,h] of [[20.5,3.7,hu+8.5],[19.5,5,hu+13],[17.8,6,hu+18],[21.5,6.8,hu+16],[14,8.5,hu+22.5]]){const o=pt(a,b*bb,h),t=pt(a+2,b*(bb+1.2),h+1.2);c.beginPath();c.moveTo(o.x-1,o.y);c.lineTo(t.x,t.y);c.lineTo(o.x+1,o.y);c.closePath();c.fill();c.stroke();}});}},
  cinderwyrm:{aura:'rgba(140,30,0,',eyes:[[28,3.6,2]],mouth:[33.5,-3.2],fang:2.8,
    extra:({add,pt,c,H,headD,OL})=>{const hu=H.head[2];
      // great swept-back horns
      add(headD-.1,()=>{for(const b of [-1,1]){const ch=[[24,b*3.4,hu+4.5],[19,b*6,hu+9],[13,b*7.5,hu+11],[8,b*6.5,hu+10.5]].map(q=>pt(...q));
        for(const [w,col] of [[5.5,OL],[3.6,'#3a2a20'],[1.2,'#6a5040']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();ch.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.stroke();}}});
      // fire licking from the jaws, now and then a short burst
      add(headD+.3,()=>{const fa=B3.cur&&B3.cur._b3fire?now-B3.cur._b3fire:9,burst=Math.max(Math.max(0,Math.sin(now*1.1))**3,fa<.55?1-fa/.55:0),lick=.25+burst*.75;const m=pt(38,0,hu-4.5);
        for(let i=0;i<9;i++){const t=(now*2.2+i/9)%1,len=6+burst*(fa<.55?62:22),o=pt(38.5+t*len,Math.sin(i*2.1+now*6)*t*3*lick,hu-4.5+t*2*lick);
          c.globalAlpha=B3.ga*((1-t)*.85*lick);c.fillStyle=t<.3?'#fff0a0':t<.6?'#ffa030':'#e0401a';c.beginPath();c.arc(o.x,o.y,(1.2+t*3.2)*(.6+lick*.6),0,7);c.fill();}
        c.globalAlpha=B3.ga;B3.glow(c,m,6+burst*6,'rgba(255,150,40,.7)',.5+burst*.5);});}}};

// before the figure (back=true): the aura on the ground; after it: spikes, brows, fangs and the boss's own touches
function b3Menace(M,A,back){const {add,pt,c,up,H,headD,topAt,OL}=A,hu=H.head[2];
  if(back)return; // (v2.3.457, user request) no dark aura round its feet
  // hackles / spikes along the back
  if(M.spikes){const S=M.spikes;add(pt(0,0,up).d+.035,()=>{for(let i=0;i<S.n;i++){const a=S.from+(S.to-S.from)*i/(S.n-1),t=topAt(a)-.8,l=S.len*(1-Math.abs(i/(S.n-1)-.6)*.9);
      const q=[[a-2,0,t],[a-3.2,0,t+l],[a+2,0,t]].map(v=>pt(...v));c.beginPath();q.forEach((v,j)=>j?c.lineTo(v.x,v.y):c.moveTo(v.x,v.y));c.closePath();c.fillStyle=S.col;c.fill();c.strokeStyle=OL;c.lineWidth=1;c.stroke();
      c.strokeStyle=S.tip;c.lineWidth=.8;c.beginPath();c.moveTo((q[0].x+q[2].x)/2,(q[0].y+q[2].y)/2);c.lineTo(q[1].x,q[1].y);c.stroke();}});}
  // angry brows over the eyes, and the glow
  add(headD+.25,()=>{for(const [ex,eb,eh] of M.eyes)for(const b of [1,-1]){const e=pt(ex,b*eb,hu+eh);if(e.d<headD-.8)continue;B3.glow(c,e,4.5,'rgba(255,255,255,.0)');
      const i0=pt(ex+1.6,b*eb*.62,hu+eh+1.2),o0=pt(ex-1.8,b*eb*1.12,hu+eh+3.2);c.strokeStyle=OL;c.lineWidth=2.2;c.beginPath();c.moveTo(i0.x,i0.y);c.lineTo(o0.x,o0.y);c.stroke();}});
  // bared fangs (and a snarl)
  add(headD+.28,()=>{const [mx,mh]=M.mouth,mo=pt(mx,0,hu+mh);if(mo.d<headD-2.5)return;
    if(M.snarl){const a=pt(mx-3,2,hu+mh+.6),b=pt(mx+1.5,0,hu+mh+.2),z=pt(mx-3,-2,hu+mh+.6);c.strokeStyle='#8a1a14';c.lineWidth=1.6;c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo(b.x,b.y+1.5,z.x,z.y);c.stroke();}
    const list=M.teeth==='buck'?[[0,.9],[0,-.9]]:[[1.6,1],[-1.6,1],[.6,.55],[-.6,.55]];
    for(const [bb,sz] of list){const r=pt(mx-.5,bb,hu+mh),w=M.teeth==='buck'?1.1:.8,l=M.fang*sz;
      c.fillStyle='#f6f0e0';c.strokeStyle=OL;c.lineWidth=.8;c.beginPath();c.moveTo(r.x-w,r.y);c.lineTo(r.x,r.y+l);c.lineTo(r.x+w,r.y);c.closePath();c.fill();c.stroke();}});
  // the bite: a white flash of teeth at the jaws as it snaps
  {const cm=B3.cur,ba=cm&&cm._b3hit&&B3_ATK[cm.d.id]==='bite'?now-cm._b3hit:9;if(ba<.22)add(headD+.35,()=>{const o=pt(M.mouth[0]+3,0,hu+M.mouth[1]);c.save();c.globalAlpha=B3.ga*(1-ba/.22);c.strokeStyle='#ffffff';c.lineWidth=2.2;
    for(const s of [-1,1]){c.beginPath();c.arc(o.x,o.y+s*1.5,6+ba*20,s<0?Math.PI*1.1:Math.PI*.1,s<0?Math.PI*1.9:Math.PI*.9);c.stroke();}c.restore();});}
  if(M.extra)M.extra(A);}

// the figure's size against the monster's (the mounts are drawn about twice the hero; a boss is bigger still)
const B3_K=d=>Math.max(1,(d.size||20)/19);
// (v2.3.454) the Alpha's own head: a long wolf's snout with the nose at its tip (the mount's is short and round)
function b3WolfHead(H,{pt,L}){const hu=H.head[2];H.balls=H.balls.filter(b=>b[0]<30);H.balls.push([29.6,0,hu-1.4,4.8],[33.4,0,hu-2.2,3.9],[36.6,0,hu-2.8,3]);H.mouth=[37,0,hu-3.5];
  const f0=H.face;H.face=(c,OL,hd)=>{for(const b of [3.6,-3.6]){const o=pt(27.5,b,hu+2);if(o.d<hd-.8)continue;c.fillStyle=L.eye;c.beginPath();c.arc(o.x,o.y,1.7,0,7);c.fill();}
    const n=pt(39.4,0,hu-2.4);c.fillStyle='#141418';c.beginPath();c.ellipse(n.x,n.y,1.9,1.4,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.arc(n.x-.5,n.y-.5,.5,0,7);c.fill();};}
// the Alpha's lower jaw, hanging open in a snarl (wider as it bites), with a red mouth and rows of teeth
// an open lower jaw under the snout (the Alpha's snarl, the Wyrm's fire-filled maw): a dark or glowing mouth, rows of
// teeth above and below, and the jaw itself, opening wider as it attacks. J: hinge and tip along the head, how far
// below the head's centre the upper jaw runs, the mouth colour, and how wide it opens
function b3Jaw({add,pt,c,H,headD,OL,L},J){const hu=H.head[2],cm=B3.cur,ba=cm&&cm._b3atk?now-cm._b3atk:9,atk=ba<B3_ATK_DUR?Math.sin(Math.min(1,ba/B3_ATK_DUR)*Math.PI):0,
    op=J.idle+Math.sin(now*2.2)*J.idle*.3+atk*J.wide+(J.extra?J.extra(cm):0),h0=J.x0,h1=J.x1,u=J.u;
  add(headD+.26,()=>{const hinge=pt(h0,0,hu-u);if(hinge.d<headD-3)return;const len=h1-h0;
    const up_=[[h0,0,hu-u-.2],[h1+1.5,0,hu-u-1]].map(q=>pt(...q)),lo=[[h0,0,hu-u-.4],[h1,0,hu-u-1.4-op]].map(q=>pt(...q));
    c.fillStyle=J.mouth;c.beginPath();c.moveTo(up_[0].x,up_[0].y);c.lineTo(up_[1].x,up_[1].y);c.lineTo(lo[1].x,lo[1].y);c.lineTo(lo[0].x,lo[0].y);c.closePath();c.fill();
    if(J.glow)B3.glow(c,pt(h0+len*.7,0,hu-u-1.4-op*.5),4+op*1.2,J.glow,.7);
    c.fillStyle='#f4eee0';c.strokeStyle=OL;c.lineWidth=.6;for(let i=0;i<J.teeth;i++){const t=.25+i*(.7/(J.teeth-1||1)),a=pt(h0+t*len,0,hu-u-.8-t*.6),z=pt(h0+t*len,0,hu-u-.8-t*.6-J.tl);c.beginPath();c.moveTo(a.x-.7,a.y);c.lineTo(z.x,z.y);c.lineTo(a.x+.7,a.y);c.closePath();c.fill();}
    const j=[[h0-1,2.6,hu-u],[h1-.2,1.6,hu-u-1.4-op],[h1+.4,0,hu-u-2.2-op],[h1-.2,-1.6,hu-u-1.4-op],[h0-1,-2.6,hu-u],[h0-1,0,hu-u-3-op*.4]].map(q=>pt(...q));
    c.beginPath();j.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();c.fillStyle=J.col||L.body;c.fill();c.strokeStyle=OL;c.lineWidth=1.1;c.stroke();
    c.fillStyle='#f4eee0';for(let i=0;i<J.teeth-1;i++){const t=.35+i*(.55/(J.teeth-2||1)),a=pt(h0+t*len,0,hu-u-1.4-op*t),z=pt(h0+t*len,0,hu-u-1.4-op*t+J.tl*.9);c.beginPath();c.moveTo(a.x-.7,a.y);c.lineTo(z.x,z.y);c.lineTo(a.x+.7,a.y);c.closePath();c.fill();}});}
const b3WolfJaw=A=>b3Jaw(A,{x0:28,x1:36.5,u:3.4,mouth:'#6a1010',idle:1.6,wide:4.5,teeth:4,tl:1.6});
// the Wyrm's maw glows with the fire inside, and gapes as it breathes
const b3WyrmJaw=A=>b3Jaw(A,{x0:29,x1:37.5,u:3,mouth:'#ff7a1a',glow:'rgba(255,170,60,.9)',col:'#3e1610',idle:2.3,wide:3.5,teeth:4,tl:1.8,
  extra:cm=>{const fa=cm&&cm._b3fire?now-cm._b3fire:9;return Math.max(Math.max(0,Math.sin(now*1.1))**3*1.5,fa<.55?4*(1-fa/.55):0);}});
// the Antlerking's shaggy mane: long dark fur hanging from the throat and down the front of the neck
function b3StagMane({add,pt,c,H,up,OL,mv,ph}){add(pt(18,0,up+8).d+.05,()=>{const hu=H.head[2];
  for(let i=0;i<7;i++){const t=i/6,a=14.5+t*8,h=up+4+t*(hu-up-7),sw=mv?Math.sin(ph*2+i)*1.2:Math.sin(now*1.4+i)*.5,len=7+Math.sin(t*Math.PI)*6;for(const b of [-1.2,1.2]){
    const l=pt(a+2.6,b-1.4,h-1),r=pt(a-.8,b+1.4,h-1),tip=pt(a+1.2+sw,b*1.3,h-len),m=pt(a+.8,b,h-len*.5);
    c.beginPath();c.moveTo(l.x,l.y);c.quadraticCurveTo(m.x+1.6,m.y,tip.x,tip.y);c.quadraticCurveTo(m.x-1.6,m.y,r.x,r.y);c.closePath();
    c.strokeStyle=OL;c.lineWidth=1;c.stroke();c.fillStyle=b>0?'#4a3220':'#5a3e26';c.fill();c.strokeStyle='rgba(200,170,130,.35)';c.lineWidth=.8;c.beginPath();c.moveTo(m.x,m.y-len*.3);c.lineTo(tip.x,tip.y);c.stroke();}}});}
// (v2.3.453) the HP bar sits over a 3D boss's back, not across its middle
const B3_TOP={hopperchief:44,lupealpha:52,antlerking:58,cinderwyrm:50};
function b3BarY(m){if(window.B3_OFF||!m.d||!B3_TOP[m.d.id])return 0;return m.y-B3_TOP[m.d.id]*B3_K(m.d)*(typeof BM_SCALE==='function'?BM_SCALE(m.d):1.3)-6;}
// (v2.3.453) a hunter's build on the mount bodies: one smooth body (no beads), heavier shoulders, thick legs, the head held low
const B3_BUILD={
  hopperchief:{drop:2,R:{thigh:[7.6,6],shin:5.6}},
  lupealpha:{headMod:b3WolfHead,drop:6,R:{thigh:[8.8,7.6],shin:4.8,hw:6,spine:[[-15,8,-.5],[-8,9,0],[0,10.5,.6],[7,12.2,2],[13,12,2.6]]}},
  antlerking:{drop:4,R:{thigh:[8,7],shin:4,hw:5.2,spine:[[-14,8.4,0],[-7,9.4,0],[0,10,.4],[6,11,1.6],[12,11,2.4]]}},
  cinderwyrm:{wings:true,drop:5,R:{thigh:[10.5,9.5],shin:6,hw:7.4,spine:[[-18,8.4,0],[-10,10.4,0],[-2,11.8,.4],[6,12.4,1],[13,11.6,1.4]]}}};

/* ---- each boss's attack move (v2.3.447, user request: the hit should look real) ----
   leap   Hopper Chieftain: crouches, springs up and slams down on you; a shockwave and dust where it lands
   bite   Greymane Alpha: draws back, then lunges in jaws first and snaps; a flash of teeth
   gore   Elder Antlerking: rears up on its hind legs, then drives its antlers down into you; the ground cracks
   breath Cinder Wyrm: rears its head back, then snaps forward with a burst of fire from its jaws
   The blow lands when the move strikes; the game's own timing is unchanged (this only draws it). */
const B3_HITCOL={hornback:'#e8dcc0',woolhorn:'#ffe08a',hrimfang:'#bff4ff'};
const B3_ATK={hopperchief:'leap',lupealpha:'bite',antlerking:'gore',cinderwyrm:'breath'},B3_ATK_DUR=.72,B3_HIT={leap:.46,bite:.3,gore:.5,breath:.36};
function b3AtkPose(m,x,y){const kind=B3_ATK[m.d.id],a=m._b3atk!=null?now-m._b3atk:9,u=a/B3_ATK_DUR;if(!kind||u<0||u>=1)return null;
  // which way it strikes on screen: at the one it hits (you, mostly), else the way it faces
  let dx=m.face<0?-1:1,dy=.3;const tg=m._b3tg;if(tg&&Math.hypot(tg.x-m.x,tg.y-m.y)<400){const wx=tg.x-m.x,wy=tg.y-m.y,sx=(wx-wy)*ISO,sy=(wx+wy)*ISO/2,n=Math.hypot(sx,sy)||1;dx=sx/n;dy=sy/n;}
  const e=(t)=>t<0?0:t>1?1:t,sm=t=>{t=e(t);return t*t*(3-2*t);};let tx=0,ty=0,rot=0,sxk=1,syk=1,pivot=0;
  if(kind==='leap'){const crouch=u<.12?sm(u/.12):0,air=u>=.12&&u<.46?Math.sin((u-.12)/.34*Math.PI):0,land=u>=.46?Math.max(0,1-(u-.46)/.3):0;
    ty=-air*50;tx=dx*air*16;syk=1-crouch*.2-land*.26*Math.sin(land*Math.PI*.9+.3)+air*.12;sxk=1+crouch*.14+land*.18-air*.06;}
  else if(kind==='bite'){const back=u<.16?sm(u/.16):u<.3?1-sm((u-.16)/.14):0,go=u<.16?0:u<.3?sm((u-.16)/.14):1-sm((u-.3)/.7);
    tx=dx*(go*50-back*14);ty=dy*(go*50-back*14)+go*6;rot=dx*(go*.22-back*.12);syk=1-go*.14+back*.08;sxk=1+go*.16;}
  else if(kind==='smash'){const up_=u<.42?sm(u/.36):u<.55?1-sm((u-.42)/.13):0,go=u<.42?0:u<.55?sm((u-.42)/.13):1-sm((u-.55)/.45);
    tx=dx*(go*20-up_*4);ty=dy*(go*20-up_*4)-up_*6;syk=1+up_*.06-go*.06;sxk=1+go*.05;}
  else if(kind==='dive'){const climb=u<.28?sm(u/.28):u<.42?1-sm((u-.28)/.14):0,go=u<.28?0:u<.42?sm((u-.28)/.14):1-sm((u-.42)/.58);
    tx=dx*(go*48-climb*10);ty=dy*(go*48-climb*10)-climb*26+go*10;rot=dx*(go*.18-climb*.14);}
  else if(kind==='storm'){const rear=u<.3?sm(u/.3):u<.45?1-sm((u-.3)/.15):0,go=u<.3?0:u<.45?sm((u-.3)/.15):1-sm((u-.45)/.55);
    ty=-rear*16+go*4;tx=dx*(go*14-rear*6);rot=dx*(-rear*.12+go*.08);sxk=1+rear*.06;if(u>=.3&&!(m._b3fire>m._b3atk))m._b3fire=now;}
  else if(kind==='gore'){const rear=u<.36?sm(u/.36):u<.5?1-sm((u-.36)/.14):0,drive=u<.36?0:u<.5?sm((u-.36)/.14):1-sm((u-.5)/.5);
    rot=dx*(-rear*.72+drive*.24);pivot=-dx*20;tx=dx*drive*38;ty=dy*drive*24-rear*18;}
  else{const back=u<.22?sm(u/.22):u<.36?1-sm((u-.22)/.14):0,go=u<.22?0:u<.36?sm((u-.22)/.14):1-sm((u-.36)/.64);
    tx=dx*(go*26-back*14);ty=dy*(go*26-back*14);rot=dx*(go*.1-back*.16);if(u>=.3&&!(m._b3fire>m._b3atk))m._b3fire=now;}
  // the moment it strikes: dust, a ring, a little shake
  if(u>=B3_HIT[kind]&&!(m._b3hit>=m._b3atk)){m._b3hit=now;try{const k=B3_K(m.d),hx=kind==='leap'?m.x:m.x+(tg?((tg.x-m.x)*.6):0),hy=kind==='leap'?m.y:m.y+(tg?((tg.y-m.y)*.6):0);
    const col=B3_HITCOL[m.d.id]||{leap:'#d8c098',bite:'#ffffff',gore:'#c8ffe0',breath:'#ffa040'}[kind];fx.push({k:'ring',x:hx,y:hy,r:kind==='leap'||kind==='smash'?60*k/1.4:34,col,t0:now,dur:.4});
    for(let i=0;i<(kind==='leap'?3:1);i++)fx.push({k:'spark',x:hx+rnd(-10,10),y:hy-rnd(0,14),t0:now,dur:.25,r:rnd(0,6)});
    if(kind==='storm'&&tg)fx.push({k:'chain',x:tg.x,y:tg.y,pts:[{x:tg.x+18,y:tg.y,h:240},{x:tg.x+6,y:tg.y,h:110},{x:tg.x,y:tg.y,h:4}],col:'#bfe8ff',t0:now,dur:.35});
    if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+(kind==='leap'||kind==='gore'||kind==='smash'?.18:.1));}catch(er){}}
  return {tx,ty,rot,sxk,syk,pivot,kind,u};}

// (v2.3.449) who it is facing: the nearest living player close enough to fight (you, or someone near it)
function b3Target(m){let best=null,bd=430;const see=(x,y,o)=>{const d=Math.hypot(x-m.x,y-m.y);if(d<bd){bd=d;best={x,y};}};
  if(P&&!P.dead)see(P.x,P.y);
  try{if(typeof NET!=='undefined'&&NET.others)for(const [,o] of NET.others){if(o.z!==zoneId||o.dead)continue;const q=typeof netPos==='function'?netPos(o):{x:o.rx??o.x,y:o.ry??o.y};if(q)see(q.x,q.y);}}catch(e){}
  return best;}
function drawBoss3d(m,o){const B=BOSS3D[m.d.id];if(!B||typeof drawMount3d!=='function')return false;
  if(!m._b3)m._b3='boss3d:'+(++B3.n);const k=B3_K(m.d),x=o.x,y=o.y;
  const tg=b3Target(m);m._b3tg=tg;
  const p={x,y,face:m.face<0?-1:1,moving:!!m.moving,back:false,name:m._b3,lookAt:tg?{x:tg.x,y:tg.y}:null,turn:30};B3.cur=m; // (v2.3.450) a boss snaps round to you (a mount eases round at 11). (v2.3.459) B3.cur was stuck inside this comment, so the jaws, breath and talons never saw the attack
  // (v2.3.452) heading from its smoothed walk, not frame to frame: online the server's updates make the drawn spot step
  // back a little now and then (most when you run round it), and a quick-turning boss spun round and seemed to walk
  // backwards. While it walks your way or round you it faces you; only a clear walk away turns it round.
  {const t=performance.now()/1000,dt=Math.min(.1,t-(m._b3t||t));m._b3t=t;if(m._b3px!=null&&dt>0){const e=1-Math.exp(-dt*6);
     m._b3vx=(m._b3vx||0)+((x-m._b3px)/dt-(m._b3vx||0))*e;m._b3vy=(m._b3vy||0)+((y-m._b3py)/dt-(m._b3vy||0))*e;}const ix=x-(m._b3px??x),iy=y-(m._b3py??y);m._b3px=x;m._b3py=y;
   const vx=m._b3vx||0,vy=m._b3vy||0,sp=Math.hypot(vx,vy);
   // (v2.3.581, user request: "no need to keep looking at the character, let them face their own way") a boss faces
   // the way it walks; standing it keeps its heading; only for its attack does it turn to the one it strikes
   if(!window.B3_LOOKOLD){p.lookAt=null;const atk=B3_ATK_DUR>now-(m._b3atk??-9);
     if(atk&&tg)p.head=m._b3h=Math.atan2(tg.y-y,tg.x-x);else if(sp>12)p.head=m._b3h=Math.atan2(vy,vx);else if(m._b3h!=null)p.head=m._b3h;}
   else if(tg){const gx=tg.x-x,gy=tg.y-y,gd=Math.hypot(gx,gy)||1,isp=Math.hypot(ix,iy);
     const away=sp>12&&(vx*gx+vy*gy)/(sp*gd)<-.1&&isp>.3&&(ix*gx+iy*gy)/(isp*gd)<-.1;
     // (v2.3.577, user report: "the legs don't move, it slides left and right") walking clearly sideways to you, it turns
     // the way it walks instead of sliding along facing you
     const side=!window.B3_OLDLEGS&&sp>28&&Math.abs((vx*gx+vy*gy)/(sp*gd))<.5;if(!away&&!side)p.head=Math.atan2(gy,gx);}
   // online the server's "walking" flag can be off while the boss is still gliding to where the server has it: it
   // walks whenever it really moves on screen, so the legs always step with the ground
   if(!window.B3_OLDLEGS&&sp>10&&!(B3_ATK_DUR>now-(m._b3atk??-9)))p.moving=true;} // B3_OLDLEGS=true: the old way, for a comparison
  const A=b3AtkPose(m,x,y);if(A&&tg){p.moving=false;p.turn=80;}
  // (v2.3.451) see-through where it covers your hero: when you stand behind it, it is drawn on its own layer and laid
  // over the scene faded, so you can still see yourself (fading each part alone would stack back up to solid)
  let cover=false;try{if(P&&!P.dead&&P.x+P.y<m.x+m.y){const wx=P.x-m.x,wy=P.y-m.y,sx=(wx-wy)*ISO,sy=(wx+wy)*ISO/2,K=k*(typeof BM_SCALE==='function'?BM_SCALE(m.d):1.3);
    cover=Math.abs(sx)<26*K&&sy>-58*K&&sy<6;}}catch(e){}
  // (v2.3.454) the layer is only the box round the boss, not the whole screen
  const main=ctx;let oc=null,ox=0,oy=0;if(cover){const T=main.getTransform(),cs=[[x-80*k,y-110*k],[x+80*k,y-110*k],[x-80*k,y+40*k],[x+80*k,y+40*k]].map(([a,b])=>T.transformPoint(new DOMPoint(a,b)));
    ox=Math.floor(Math.min(...cs.map(q=>q.x)));oy=Math.floor(Math.min(...cs.map(q=>q.y)));const w=Math.ceil(Math.max(...cs.map(q=>q.x)))-ox,h=Math.ceil(Math.max(...cs.map(q=>q.y)))-oy;
    oc=B3.oc||(B3.oc=document.createElement('canvas'));if(oc.width<w||oc.height<h){oc.width=Math.max(oc.width,w);oc.height=Math.max(oc.height,h);}
    const g=oc.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.setTransform(T.a,T.b,T.c,T.d,T.e-ox,T.f-oy);g.lineJoin='round';g.lineCap='round';ctx=g;oc._w=w;oc._h=h;}
  B3.ga=1;ctx.save();
  if(A){ctx.translate(x+A.tx+A.pivot,y+A.ty);ctx.rotate(A.rot);ctx.scale(A.sxk,A.syk);ctx.translate(-x-A.pivot,-y);}
  ctx.translate(x,y);ctx.scale(k,k);ctx.translate(-x,-y);
  try{if(B.own&&!window.B3_OLDART){const s=m._icon?1:BK_SIZE[m.d.id]||1;if(s!==1){ctx.translate(x,y);ctx.scale(s,s);ctx.translate(-x,-y);}B.own(p,{key:m._b3,k});}else if(B.bird)drawBird3d(p,B,{key:m._b3,k});else if(B.yeti)drawYeti3d(p,B,{key:m._b3,k});else drawMount3d(p,B.rig,{L:B.L,OL:B.OL,key:m._b3,k,smooth:true,...(B3_BUILD[m.d.id]||{}),deco:a=>{const M=B3_MENACE[m.d.id];if(M)try{b3Menace(M,a,true);}catch(e){}B.deco(a);if(M)try{b3Menace(M,a,false);}catch(e){}},noDust:false});}finally{ctx.restore();if(oc){ctx=main;main.save();main.setTransform(1,0,0,1,0,0);main.globalAlpha*=.45;main.drawImage(oc,0,0,oc._w,oc._h,ox,oy,oc._w,oc._h);main.restore();}}
  return true;}

// the attack moment, read before any other wrapper hides it
addEventListener('load',()=>{try{const _d=drawMob;drawMob=function(m){if(m&&m.d&&BOSS3D[m.d.id]&&m.lunge&&m.lunge!==m._b3l){m._b3l=m.lunge;m._b3atk=m.lunge;}return _d.apply(this,arguments);};}catch(e){}});
// they take over the bosses' looks once every other look file has loaded (lighting wrappers leave them alone: _mr)
addEventListener('load',()=>{try{if(typeof MOB_LOOKS==='undefined')return;
  for(const id in BOSS3D){const old=MOB_LOOKS[id];const fn=function(m,o){if(window.B3_OFF||!m||!m.d||!drawBoss3d(m,o))return old&&old.apply(this,arguments);};fn._mr=1;fn._b3=1;MOB_LOOKS[id]=fn;}}catch(e){}});

/* ================= the second batch (v2.3.456, user request: "go next boss") =================
     Old Hornback   the Aurel Stag's body made a ram: a heavy grey-white fleece, short dark legs, great curled horns
                    (one broken), a scarred face and steaming breath
     Old Woolhorn   the same ram's build in a thick golden fleece that glimmers, golden curled horns, a wool fog round it
     Hrimfang       the Emberdrake's body as a glacier wyrm: pale blue hide with glowing frost cracks, ice crystals down
                    its back, frosted wings, a jaw full of cold light and a breath of frost
   All original artwork, drawn in code. */
// the ram's head on the stag's neck: a short fleeced neck, a long dark face, droopy ears; the horns are drawn by b3RamHorns
function b3RamHead(F){return (H,{pt,L,up,sideD,mv,ph})=>{const nod=mv?Math.sin(ph*2)*1.1:Math.sin(now*1.5)*.4,hu=up+10+nod;
  H.neck=[15,up+7];H.head=[22,0,hu];H.mouth=[28,0,hu-3];
  H.balls=[[12.5,0,up+6.5,7.6],[16.5,0,up+9,6.6],[21.5,0,hu,5.6,F.face,F.faceDk,F.faceLt],[25.5,0,hu-1.8,4.6,F.face,F.faceDk,F.faceLt],[28.6,0,hu-3,3.4,F.face,F.faceDk,F.faceLt]];
  H.back=(c,group,limb,poly,OL)=>{for(const b of [-1,1])poly([[20.5,b*4,hu+1.5],[18.5,b*9,hu-1.5],[20.5,b*8.4,hu-3],[22,b*4.6,hu-.5]],sideD(b)<0?F.faceDk:F.face,OL,1.1);};
  H.face=(c,OL,hd)=>{for(const b of [3.4,-3.4]){const o=pt(24.6,b,hu+1.2);if(o.d<hd-.8)continue;c.fillStyle=L.eye;c.beginPath();c.ellipse(o.x,o.y,1.8,1.4,0,0,7);c.fill();c.fillStyle='#120c06';c.fillRect(o.x-1.3,o.y-.35,2.6,.7);}
    for(const b of [1,-1]){const n=pt(30.6,b*1.2,hu-3.2);if(n.d<hd-1.5)continue;c.fillStyle='#120c06';c.beginPath();c.ellipse(n.x,n.y,.8,.5,0,0,7);c.fill();}};};}
// great curled horns: from the brow they sweep back over the ear, round and down, and curl forward under the eye
function b3RamHorns({add,pt,c,H,headD,front,sideD,OL},F){const hu=H.head[2],hd=front?headD:pt(H.neck[0],0,H.neck[1]).d;
  for(const b of [-1,1]){const near=sideD(b)>0;add(hd+(near?.012:-.012),()=>{const ch=[];const n=14;for(let i=0;i<=n;i++){const t=i/n,th=Math.PI*.38+t*Math.PI*1.75,R=6.4-t*3.6;
      if(F.broken&&b<0&&t>.62)break;ch.push(pt(18.6+R*Math.cos(th),b*(3.4+t*4.4),hu+.8+R*Math.sin(th)));}
    for(const pass of [0,1])for(let i=0;i<ch.length-1;i++){const w=(4.8-3*i/n);c.strokeStyle=pass?F.horn:OL;c.lineWidth=pass?w:w+2;c.beginPath();c.moveTo(ch[i].x,ch[i].y);c.lineTo(ch[i+1].x,ch[i+1].y);c.stroke();}
    c.strokeStyle=F.hornDk;c.lineWidth=.8;for(let i=1;i<ch.length-1;i+=1){const q=ch[i],p=ch[i-1],dx=q.x-p.x,dy=q.y-p.y,l=Math.hypot(dx,dy)||1,w=(4.8-3*i/n)*.42;c.beginPath();c.moveTo(q.x-dy/l*w,q.y+dx/l*w);c.lineTo(q.x+dy/l*w,q.y-dx/l*w);c.stroke();}
    if(F.broken&&b<0){const e=ch[ch.length-1];c.fillStyle='#f4ecd8';c.beginPath();c.arc(e.x,e.y,1.6,0,7);c.fill();}
    if(F.glint){const e=ch[Math.min(ch.length-1,5)];B3.glow(c,e,4,F.glint,.5+Math.sin(now*3+b)*.3);}});}}
// a thick fleece of curls over the back, the sides and the neck, back to front, each curl lit from above
function b3Fleece({add,pt,c,up,R,OL,sideD},F){const bodyD=pt(0,0,up).d;add(bodyD+.02,()=>{const list=[];const sp=R.spine,rad=a=>{let i=0;while(i<sp.length-2&&sp[i+1][0]<a)i++;const s0=sp[i],s1=sp[i+1],t=Math.max(0,Math.min(1,(a-s0[0])/(s1[0]-s0[0])));return [s0[1]+(s1[1]-s0[1])*t,s0[2]+(s1[2]-s0[2])*t];};
    for(let i=0;i<7;i++)for(let j=-3;j<=3;j++){const a=sp[0][0]+1+i*(sp[sp.length-1][0]-sp[0][0]-1)/6+(j%2?1.4:0),[r,dz]=rad(a),ph=j*.5;const q=[a,Math.sin(ph)*r*.92,up+dz+Math.cos(ph)*r*.92];
      if(sideD(Math.sign(q[1])||1)<0&&Math.abs(j)>=2)continue;list.push({q,o:pt(...q),r:3.6+((i*7+j*3)%3)*.4});}
    list.sort((A,B)=>A.o.d-B.o.d);c.fillStyle=OL;c.beginPath();for(const w of list){c.moveTo(w.o.x+w.r+.9,w.o.y);c.arc(w.o.x,w.o.y,w.r+.9,0,7);}c.fill();
    // one soft mass of fleece (lit from above), then a little curl drawn in each tuft, not a ball each (they read as grapes)
    let t=1e9,bt=-1e9;for(const w of list){t=Math.min(t,w.o.y-w.r);bt=Math.max(bt,w.o.y+w.r);}const g=c.createLinearGradient(0,t,0,bt);g.addColorStop(0,F.fleeceLt);g.addColorStop(.45,F.fleece);g.addColorStop(1,F.fleeceDk);
    c.fillStyle=g;c.beginPath();for(const w of list){c.moveTo(w.o.x+w.r,w.o.y);c.arc(w.o.x,w.o.y,w.r,0,7);}c.fill();
    c.strokeStyle=F.fleeceDk;c.lineWidth=.75;c.globalAlpha=B3.ga*.8;for(const w of list){const a0=((w.q[0]*1.7+w.q[1])%6.283);c.beginPath();c.arc(w.o.x+.3,w.o.y+.4,w.r*.45,a0,a0+3.8);c.stroke();}c.globalAlpha=B3.ga;});}
const B3_RAM={hornback:{face:'#5a4e44',faceDk:'#3a322a',faceLt:'#7a6e62',horn:'#d8ccb0',hornDk:'#9a8c70',fleece:'#d4ccbc',fleeceDk:'#a89e8c',fleeceLt:'#f2eee4',broken:true},
  woolhorn:{face:'#4a3a2a',faceDk:'#2e2418',faceLt:'#6a5440',horn:'#e8c060',hornDk:'#a8801e',fleece:'#f0c040',fleeceDk:'#c08e1a',fleeceLt:'#fff0a8',glint:'rgba(255,236,140,.9)'}};
Object.assign(BOSS3D,{
  hornback:{rig:'aurelstag',L:{body:'#c8c0b0',dark:'#8a8272',light:'#ece6da',belly:'#b0a898',mane:'#a89e8c',eye:'#ffcc40',horn:'#d8ccb0'},OL:'#2a241c',
    deco:(A)=>{const F=B3_RAM.hornback,{add,pt,c,H,headD}=A,hu=H.head[2];b3Fleece(A,F);b3RamHorns(A,F);
      // old scars across the face
      add(headD+.2,()=>{for(const [a0,b0,h0,a1,b1,h1] of [[23,2.6,hu+3.4,26.4,4,hu-.8],[24.5,-1,hu+3,27,-3.6,hu]]){const p0=pt(a0,b0,h0),p1=pt(a1,b1,h1);if(p0.d<headD-1)continue;c.strokeStyle='#c8a890';c.lineWidth=1;c.beginPath();c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y);c.stroke();}});}},
  woolhorn:{rig:'aurelstag',L:{body:'#e0b030',dark:'#a8781a',light:'#ffe080',belly:'#c89a28',mane:'#c08e1a',eye:'#ff5020',horn:'#e8c060'},OL:'#2a1c08',
    deco:(A)=>{const F=B3_RAM.woolhorn,{add,pt,c,up,topAt}=A;b3Fleece(A,F);b3RamHorns(A,F);
      // golden glints wander over the fleece
      add(pt(0,0,up).d+.025,()=>{for(let i=0;i<5;i++){const t=(now*.3+i/5)%1,a=-12+i*5.5,o=pt(a,Math.sin(i*2.1)*5,topAt(a)+.5);B3.glow(c,o,3.6,'rgba(255,246,190,.95)',Math.sin(t*Math.PI));}});}},
  hrimfang:{rig:'emberdrake',L:{body:'#5a8cb0',dark:'#2e5474',light:'#a8d4ee',belly:'#d8f4ff',mane:'#1e3a52',eye:'#d8ffff',horn:'#e8f6ff'},OL:'#0e2232',
    deco:(A)=>{const {add,pt,c,up,H,headD,topAt,R,nearB}=A;b3IceJaw(A);
      // glowing frost cracks over the back and down the near flank
      add(pt(0,0,up).d+.03,()=>{const pulse=.65+Math.sin(now*2.4)*.25;c.lineCap='round';
        for(const sp of R.spine.slice(0,4)){const a=sp[0],r=sp[1],h=up+sp[2];const v=[[a-2.5,nearB*r*.25,h+r*.85],[a-.6,nearB*r*.55,h+r*.5],[a+1.2,nearB*r*.72,h+r*.1],[a-.2,nearB*r*.82,h-r*.35]].map(q=>pt(...q));
          c.beginPath();v.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.strokeStyle=`rgba(160,240,255,${.25*pulse})`;c.lineWidth=3.2;c.stroke();c.strokeStyle=`rgba(220,255,255,${.75+pulse*.25})`;c.lineWidth=1.1;c.stroke();}});
      // ice crystals standing up along the spine
      add(pt(0,0,up).d+.04,()=>{for(let i=0;i<7;i++){const a=-17+i*4.6,t=topAt(a)-1,l=5+Math.sin(i*1.7)*1.5+(i>1&&i<5?2.5:0);const q=[[a-1.8,0,t],[a-.6,0,t+l],[a+1.8,0,t]].map(v=>pt(...v));
        c.beginPath();q.forEach((v,j)=>j?c.lineTo(v.x,v.y):c.moveTo(v.x,v.y));c.closePath();c.fillStyle='#c8f0ff';c.fill();c.strokeStyle='#0e2232';c.lineWidth=1;c.stroke();
        c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=.7;c.beginPath();c.moveTo((q[0].x+q[1].x)/2,(q[0].y+q[1].y)/2);c.lineTo(q[1].x,q[1].y);c.stroke();}});
      // snow drifting off its back
      add(pt(0,0,up).d+40,()=>{for(let i=0;i<7;i++){const t=(now*.4+i/7)%1,a=-16+i*4.6,o=pt(a,Math.sin(i*1.7)*6,topAt(a)+2+t*26);c.globalAlpha=B3.ga*(Math.sin(t*Math.PI)*.9);c.fillStyle='#ffffff';c.beginPath();c.arc(o.x+Math.sin(now*1.5+i)*2.5,o.y,1.1,0,7);c.fill();}c.globalAlpha=B3.ga;});
      // the eyes burn cold
      add(headD+.2,()=>{for(const b of [3.6,-3.6]){const o=pt(28,b,H.head[2]+2);if(o.d>=headD-.8)B3.glow(c,o,5,'rgba(170,250,255,.85)');}});}}});
const b3IceJaw=A=>b3Jaw(A,{x0:29,x1:37.5,u:3,mouth:'#bff4ff',glow:'rgba(180,250,255,.9)',col:'#2e5474',idle:2.3,wide:3.5,teeth:4,tl:1.8,
  extra:cm=>{const fa=cm&&cm._b3fire?now-cm._b3fire:9;return Math.max(Math.max(0,Math.sin(now*1.1))**3*1.5,fa<.55?4*(1-fa/.55):0);}});
Object.assign(B3_MENACE,{
  hornback:{aura:'rgba(70,60,40,',eyes:[[24.6,3.4,1.2]],mouth:[28.5,-4],fang:2,
    extra:({add,pt,c,H,headD})=>{const hu=H.head[2];add(headD+.3,()=>{for(let i=0;i<3;i++){const t=(now*.7+i/3)%1,o=pt(31+t*8,Math.sin(i*2)*1.6,hu-3+t*5);c.globalAlpha=B3.ga*((1-t)*.4);c.fillStyle='#eef2f6';c.beginPath();c.arc(o.x,o.y,1.2+t*3,0,7);c.fill();}c.globalAlpha=B3.ga;});}},
  woolhorn:{aura:'rgba(150,110,20,',eyes:[[24.6,3.4,1.2]],mouth:[28.5,-4],fang:2,
    extra:({add,pt,c,up})=>{add(-9e3,()=>{for(let i=0;i<6;i++){const a=i/6*6.283+now*.25,o=pt(Math.cos(a)*26,Math.sin(a)*14,4+Math.sin(now+i)*2);B3.glow(c,o,11,'rgba(255,240,200,.55)',.6);}});}},
  hrimfang:{aura:'rgba(40,120,180,',eyes:[[28,3.6,2]],mouth:[33.5,-3.2],fang:2.8,spikes:null,
    extra:({add,pt,c,H,headD,OL})=>{const hu=H.head[2];
      // swept-back horns of ice
      add(headD-.1,()=>{for(const b of [-1,1]){const ch=[[24,b*3.4,hu+4.5],[19,b*6,hu+9],[13,b*7.5,hu+11],[8,b*6.5,hu+10.5]].map(q=>pt(...q));
        for(const [w,col] of [[5.5,OL],[3.6,'#a8dcf4'],[1.2,'#ffffff']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();ch.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.stroke();}}});
      // frost breath: a cold mist at the jaws, a long white blast as it breathes
      add(headD+.3,()=>{const fa=B3.cur&&B3.cur._b3fire?now-B3.cur._b3fire:9,burst=Math.max(Math.max(0,Math.sin(now*1.1))**3,fa<.55?1-fa/.55:0),lick=.25+burst*.75;const m=pt(38,0,hu-4.5);
        for(let i=0;i<9;i++){const t=(now*2+i/9)%1,len=6+burst*(fa<.55?62:22),o=pt(38.5+t*len,Math.sin(i*2.1+now*5)*t*3*lick,hu-4.5+t*2*lick);
          c.globalAlpha=B3.ga*((1-t)*.8*lick);c.fillStyle=t<.3?'#ffffff':t<.6?'#c8f4ff':'#7ad0f0';c.beginPath();c.arc(o.x,o.y,(1.2+t*3.4)*(.6+lick*.6),0,7);c.fill();}
        c.globalAlpha=B3.ga;B3.glow(c,m,6+burst*6,'rgba(180,240,255,.7)',.5+burst*.5);});}}});
Object.assign(B3_TOP,{hornback:40,woolhorn:41,hrimfang:56});
const B3_RAMR={up:21,stride:9,lift:5,spine:[[-13,10,0],[-6,11.6,0],[0,12,.3],[6,11.4,.8],[11,9.6,1.2]],hips:[-9.5,8.5],hw:5.4,thigh:[6.8,6],shin:3.4};
Object.assign(B3_BUILD,{
  hornback:{headMod:b3RamHead(B3_RAM.hornback),legs:['#4a4038','#2e2620'],noTrail:true,R:B3_RAMR},
  woolhorn:{headMod:b3RamHead(B3_RAM.woolhorn),legs:['#3e3020','#241a10'],noTrail:true,R:B3_RAMR},
  hrimfang:{wings:true,drop:5,noTrail:true,tailHi:'rgba(200,245,255,.55)',wingCol:['#2a5070','#3e6e94','#5a9cc4','#a8e0f8'],R:B3_BUILD.cinderwyrm.R}});
Object.assign(B3_ATK,{hornback:'gore',woolhorn:'gore',hrimfang:'breath'});

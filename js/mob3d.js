"use strict";
/* ================= four-legged monsters on 3D bodies (v2.3.583, user request: "can we make the normal monsters walk 4 directions too") =================
   The bosses' 3D bodies (js/mount3d.js, js/boss3d.js) turn and walk any way, not only left and right. The ordinary
   four-legged animals now use them too, kept plainly different from the bosses (user: "don't make it look too close
   to the boss"): smaller, no crowns, manes, collars, scars, auras or glowing boss eyes, each in its own colours:
     Hopper        a plain sandy hare
     Grey Lupe     a lean light-grey wolf with a pale belly and amber eyes
     Dune Jackal   a thin sandy jackal with very tall ears
     Grave Hound   a dark hound with pale ribs showing and small green eyes
     Rime Stalker  a pale ice-blue wolf with little frost crystals along its back
     Magma Hound   a soot-black hound with glowing cracks and small flames along its back
     Ridgeram      a white woolly sheep with a dark face and short small horns
   It faces the way it walks, keeps its heading when it stops, and turns to the one it bites.
   Picture only: the same monsters, sizes, speeds, hit boxes and damage. MOB3D_OFF=true: the old side drawings. */
const MOB3D_RAM={face:'#3a322c',faceDk:'#221c18',faceLt:'#5a5048',fleece:'#f2eee6',fleeceDk:'#c4bcae',fleeceLt:'#ffffff'};
// small dots of light on a point of the body
function m3dDots(A,list,col,r){const {add,pt,c}=A;for(const q of list){const o=pt(...q);add(o.d+.02,()=>{c.fillStyle=col;c.beginPath();c.arc(o.x,o.y,r,0,7);c.fill();});}}
// (v2.3.583, user: "the dog, make the jaw more sharp") the wild dogs' own head: a long muzzle tapering to a pointed nose,
// a dark jaw line under it and two small fangs (the boss wolves keep their heavy open-jawed heads)
function m3dSharp(H,{pt,L,sideD}){const hu=H.head[2];H.balls=H.balls.filter(b=>b[0]<26);H.balls.push([28.4,0,hu-1,4.6],[31.6,0,hu-1.9,3.5,L.light,L.body,'#ffffff'],[34.4,0,hu-2.6,2.5,L.light,L.body,'#ffffff'],[36.6,0,hu-3,1.6,L.light,L.body,'#ffffff']);H.mouth=[36,0,hu-3.6];
  const f0=H.face;H.face=(c,OL,hd)=>{for(const b of [3.4,-3.4]){const o=pt(26.6,b,hu+1.6);if(o.d<hd-.8)continue;c.fillStyle=OL;c.beginPath();c.ellipse(o.x,o.y,1.9,1.3,0,0,7);c.fill();c.fillStyle=L.eye;c.beginPath();c.ellipse(o.x,o.y,1.4,.9,0,0,7);c.fill();c.fillStyle='#120c08';c.beginPath();c.arc(o.x,o.y,.55,0,7);c.fill();}
    // the jaw: a dark line from the cheek to the tip on each side we can see, a small fang hanging near the front
    for(const b of [1,-1]){if(sideD(b)<-.2)continue;const j0=pt(27.6,b*3,hu-3.4),j1=pt(32.4,b*1.8,hu-4),j2=pt(36.4,b*.5,hu-3.8);c.strokeStyle=OL;c.lineWidth=1.1;c.beginPath();c.moveTo(j0.x,j0.y);c.quadraticCurveTo(j1.x,j1.y,j2.x,j2.y);c.stroke();
      const f=pt(33.6,b*1.5,hu-3.9),f2=pt(33.9,b*1.5,hu-6);c.fillStyle='#fffaf0';c.strokeStyle=OL;c.lineWidth=.6;c.beginPath();c.moveTo(f.x-.9,f.y);c.lineTo(f2.x,f2.y);c.lineTo(f.x+.9,f.y);c.closePath();c.fill();c.stroke();}
    const n=pt(37.9,0,hu-2.8);c.fillStyle='#141418';c.beginPath();c.moveTo(n.x-1.6,n.y-.9);c.lineTo(n.x+1.6,n.y-.9);c.lineTo(n.x,n.y+1.3);c.closePath();c.fill();};}
const MOB3D={
  hopper:{rig:'hopper',k:.52,L:{body:'#cfa878',dark:'#9a774c',light:'#ecd6b4',belly:'#f4e8d4',mane:'#8a6a42',eye:'#2a1a0e'}},
  greylupe:{rig:'greylupe',headMod:m3dSharp,k:.6,L:{body:'#9ca2ac',dark:'#6a707a',light:'#c8cdd4',belly:'#e2e4e8',mane:'#7a808a',eye:'#e8a83a'}},
  dunejackal:{rig:'greylupe',k:.56,L:{body:'#c89a5a',dark:'#8a6436',light:'#e4c08a',belly:'#f0e0c0',mane:'#a07848',eye:'#e8b020'},
    R:{thigh:[6,5],shin:3.4,hw:4.2,spine:[[-15,7.4,0],[-8,8.2,0],[0,8.6,0],[7,9,1],[13,9,1.5]]},
    // very tall ears instead of the wolf's
    headMod:(H,A)=>{m3dSharp(H,A);const {pt,L,sideD}=A,hu=H.head[2];H.back=(c,group,limb,poly,OL)=>{for(const b of [-1,1]){const fl=m3Flick(b);
      poly([[22,b*3,hu+5],[20-fl*3,b*(5.4+fl*1.5),hu+19-fl*2.5],[25.4,b*3.6,hu+5.5]],sideD(b)<0?L.dark:L.body,OL,1.3);
      const i0=pt(22.6,b*3.4,hu+6.5),i1=pt(21-fl*3,b*(5+fl*1.5),hu+16.5-fl*2.5),i2=pt(24.6,b*3.6,hu+6.5);if(sideD(b)>0){c.fillStyle='#e8b8a0';c.beginPath();c.moveTo(i0.x,i0.y);c.lineTo(i1.x,i1.y);c.lineTo(i2.x,i2.y);c.closePath();c.fill();}}};}},
  gravehound:{rig:'greylupe',headMod:m3dSharp,k:.62,L:{body:'#5a5a62',dark:'#34343a',light:'#7a7a82',belly:'#8a8478',mane:'#3a3a40',eye:'#7aff9a'},
    deco:A=>{const {add,pt,c,up,sideD}=A;for(const b of [-1,1]){if(sideD(b)<0)continue;
      add(pt(0,b*9,up).d+.03,()=>{c.strokeStyle='rgba(220,214,196,.75)';c.lineWidth=1.1;for(const a of [-4,-1,2,5]){const p0=pt(a,b*8.6,up+4),p1=pt(a-1.2,b*8.2,up-3);c.beginPath();c.moveTo(p0.x,p0.y);c.quadraticCurveTo((p0.x+p1.x)/2+b*.8,(p0.y+p1.y)/2,p1.x,p1.y);c.stroke();}});}}},
  rimestalker:{rig:'greylupe',headMod:m3dSharp,k:.63,L:{body:'#b8d0e4',dark:'#7a96b0',light:'#e4f0fa',belly:'#f4faff',mane:'#9ab8d0',eye:'#4ad0ff'},
    deco:A=>{const {add,pt,c,up,topAt,OL}=A;for(const a of [-10,-5,0,5]){const o=pt(a,0,topAt(a)),t=pt(a-1,0,topAt(a)+4.5);add(o.d+.04,()=>{c.fillStyle='#e8f8ff';c.strokeStyle=OL;c.lineWidth=.9;
      c.beginPath();c.moveTo(o.x-2.2,o.y);c.lineTo(t.x,t.y);c.lineTo(o.x+2.2,o.y);c.closePath();c.fill();c.stroke();});}}},
  magmahound:{rig:'greylupe',headMod:m3dSharp,k:.66,L:{body:'#3a2a26',dark:'#1e1412',light:'#5a443c',belly:'#4a3630',mane:'#2a1c18',eye:'#ffb030'},
    deco:A=>{const {pt,up,topAt,add,c}=A,g=.6+.4*Math.sin(now*3);m3dDots(A,[[-9,5,up+3],[-3,6,up+5],[4,5.5,up+4],[-6,-5.5,up+4],[2,-6,up+3]],`rgba(255,${120+g*60|0},40,${.65+g*.3})`,1.5);
      // small flames flickering along its back (lower and fewer than a boss's)
      for(const a of [-10,-5,0,5]){const o=pt(a,0,topAt(a));add(o.d+.05,()=>{const f=Math.sin(now*11+a)*.5+.5,h=6+f*4;B3.glow(c,{x:o.x,y:o.y-3},8,'rgba(255,120,30,.6)',.6);
        for(const [col,w,hh] of [['#ff6a1a',3.2,h],['#ffc040',1.8,h*.6]]){c.fillStyle=col;c.beginPath();c.moveTo(o.x-w,o.y);c.quadraticCurveTo(o.x-w*.6,o.y-hh*.6,o.x+Math.sin(now*9+a)*1.2,o.y-hh);c.quadraticCurveTo(o.x+w*.6,o.y-hh*.6,o.x+w,o.y);c.closePath();c.fill();}});}}},
  ridgeram:{rig:'aurelstag',k:.6,L:{body:'#ece6da',dark:'#b8b0a2',light:'#ffffff',belly:'#dcd4c6',mane:'#d8d0c2',eye:'#c8a040',horn:'#cfc2a4'},OL:'#2a241c',
    legs:['#3a322c','#221c18'],noTrail:true,R:typeof B3_RAMR!=='undefined'?B3_RAMR:undefined,headMod:typeof b3RamHead==='function'?b3RamHead(MOB3D_RAM):undefined,
    deco:A=>{if(typeof b3Fleece==='function')b3Fleece(A,MOB3D_RAM);
      // short small horns, just a stub curling back over each ear (the bosses wear great full curls)
      const {add,pt,c,H,headD,sideD,OL}=A,hu=H.head[2];for(const b of [-1,1])add(headD+(sideD(b)>0?.012:-.012),()=>{const ch=[];for(let i=0;i<=6;i++){const t=i/6,th=Math.PI*.4+t*Math.PI*1.1,R=3.4-t*1.4;ch.push(pt(19.6+R*Math.cos(th),b*(3.4+t*2.2),hu+1.6+R*Math.sin(th)));}
        for(const pass of [0,1])for(let i=0;i<ch.length-1;i++){c.strokeStyle=pass?'#cfc2a4':OL;c.lineWidth=(pass?2.6:4.2)-i*.25;c.beginPath();c.moveTo(ch[i].x,ch[i].y);c.lineTo(ch[i+1].x,ch[i+1].y);c.stroke();}});}}};

// how it is drawn: like the bosses' draw (heading from its smoothed walk, legs from the ground it covers), but plain
function drawMob3d(m,o){const B=MOB3D[m.d.id];if(!B||window.MOB3D_OFF||typeof drawMount3d!=='function'||!M3_RIG[B.rig])return false;
  // its own key (monsters, pets): legs and heading are kept per animal
  if(!m._m3)m._m3='mob3d:'+(++B3.n);const x=o.x,y=o.y,k=B.k*Math.max(.8,(m.d.size||14)/14);
  const t=performance.now()/1000,dt=Math.min(.1,t-(m._m3t||t));m._m3t=t;
  if(m._m3px!=null&&dt>0){const e=1-Math.exp(-dt*6),jx=x-m._m3px,jy=y-m._m3py;if(Math.hypot(jx,jy)<60){m._m3vx=(m._m3vx||0)+(jx/dt-(m._m3vx||0))*e;m._m3vy=(m._m3vy||0)+(jy/dt-(m._m3vy||0))*e;}}
  m._m3px=x;m._m3py=y;const vx=m._m3vx||0,vy=m._m3vy||0,sp=Math.hypot(vx,vy);
  const p={x,y,face:m.face<0?-1:1,moving:!!m.moving||sp>10,back:false,name:m._m3,lookAt:null,turn:14};
  // biting: it turns to the one it bites
  const bite=m.lunge&&now-m.lunge<.45;let tg=null;if(bite&&typeof b3Target==='function')tg=b3Target(m);
  if(tg)p.head=m._m3h=Math.atan2(tg.y-y,tg.x-x);else if(sp>12)p.head=m._m3h=Math.atan2(vy,vx);else if(m._m3h!=null)p.head=m._m3h;
  else p.head=m._m3h=Math.atan2(m.face<0?1:-1,m.face<0?-1:1); // first sight: the way its picture faced
  if(m.dying)p.moving=false;
  const fl=o.flash;let L=B.L;if(fl){L={};for(const q in B.L)L[q]='#ffffff';}
  ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.translate(-x,-y);
  try{drawMount3d(p,B.rig,{L,OL:B.OL,key:m._m3,k,smooth:true,noDust:!p.moving,drop:B.drop,legs:fl?null:B.legs,noTrail:B.noTrail,headMod:B.headMod,R:B.R,deco:B.deco});}
  finally{ctx.restore();}
  return true;}
// they take over these monsters' looks once every look file has loaded (after the bosses do theirs)
addEventListener('load',()=>{try{if(typeof MOB_LOOKS==='undefined')return;
  for(const id in MOB3D){if(typeof BOSS3D!=='undefined'&&BOSS3D[id])continue;const old=MOB_LOOKS[id];
    const fn=function(m,o){if(window.MOB3D_OFF||!m||!m.d||m._icon||!drawMob3d(m,o))return old&&old.apply(this,arguments);};fn._mr=1;fn._m3d=1;MOB_LOOKS[id]=fn;}}catch(e){}});

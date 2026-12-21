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
function m3dSharp(H,{pt,L,sideD,up,mv,ph}){const hu=H.head[2];H.balls=H.balls.filter(b=>b[0]<26);H.balls.push([28.4,0,hu-1,4.6],[31.6,0,hu-1.9,3.5,L.light,L.body,'#ffffff'],[34.4,0,hu-2.6,2.5,L.light,L.body,'#ffffff'],[36.6,0,hu-3,1.6,L.light,L.body,'#ffffff']);H.mouth=[36,0,hu-3.6];
  // (v2.3.587, user: "make it look like a real dog, add more small details") ears with a pink inside and a tuft of fur
  // at the base, the ears pricking up when it is alert and laid back while it runs
  H.back=(c,group,limb,poly,OL)=>{c.fillStyle=L.mane;for(let i=0;i<4;i++){const w=mv?Math.sin(ph*1.5+i)*1.6:0,o=pt(12+i*3.2,w,up+10+i*2.6);c.beginPath();c.arc(o.x,o.y,3.4,0,7);c.fill();}
    const st=m3dNow&&m3dNow.alert?1:mv?-1:0;
    for(const b of [-1,1]){const fl=m3Flick(b),bk=st<0?2.4:st>0?-.8:0,ht=st>0?1.5:st<0?-1.5:0,tip=[20.5-fl*3-bk,b*(4.6+fl*1.5),hu+14-fl*2.5+ht],l=[22,b*3.2,hu+5],r=[25,b*3.6,hu+5.5];
      poly([l,tip,r],sideD(b)<0?L.dark:L.body,OL,1.3);
      if(sideD(b)>-.1){const a=pt(22.6,b*3.4,hu+6.2),t2=pt(tip[0]+.8,tip[1]*.95,tip[2]-2.2),z=pt(24.3,b*3.6,hu+6.2);c.fillStyle='#d89a9a';c.beginPath();c.moveTo(a.x,a.y);c.lineTo(t2.x,t2.y);c.lineTo(z.x,z.y);c.closePath();c.fill();
        c.strokeStyle=L.light;c.lineWidth=.7;for(const u of [.2,.4]){const q=pt(22.6+u*2,b*3.4,hu+6.4),q2=pt(22.4+u*2,b*3.6,hu+9);c.beginPath();c.moveTo(q.x,q.y);c.lineTo(q2.x,q2.y);c.stroke();}}}};
  H.face=(c,OL,hd)=>{for(const b of [3.4,-3.4]){const o=pt(26.6,b,hu+1.6);if(o.d<hd-.8)continue;
      // a pale brow mark over the eye, then the almond eye with its glint
      const br=pt(26.4,b*1.05,hu+3.6);c.fillStyle=L.light;c.beginPath();c.ellipse(br.x,br.y,1.5,.8,0,0,7);c.fill();
      c.fillStyle=OL;c.beginPath();c.ellipse(o.x,o.y,1.9,1.3,0,0,7);c.fill();c.fillStyle=L.eye;c.beginPath();c.ellipse(o.x,o.y,1.4,.9,0,0,7);c.fill();c.fillStyle='#120c08';c.beginPath();c.arc(o.x,o.y,.55,0,7);c.fill();
      c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(o.x-.45,o.y-.35,.35,0,7);c.fill();
      // cheek fur: two small pale points sticking back below the ear
      const ck=pt(24.2,b*1.25,hu-1.8),ct=pt(21.6,b*1.45,hu-3.4),cu=pt(24.6,b*1.2,hu-.4);c.fillStyle=L.light;c.beginPath();c.moveTo(ck.x,ck.y);c.lineTo(ct.x,ct.y);c.lineTo(cu.x,cu.y);c.closePath();c.fill();}
    // the jaw: a dark line from the cheek to the tip on each side we can see, a small fang hanging near the front
    for(const b of [1,-1]){if(sideD(b)<-.2)continue;const j0=pt(27.6,b*3,hu-3.4),j1=pt(32.4,b*1.8,hu-4),j2=pt(36.4,b*.5,hu-3.8);c.strokeStyle=OL;c.lineWidth=1.1;c.beginPath();c.moveTo(j0.x,j0.y);c.quadraticCurveTo(j1.x,j1.y,j2.x,j2.y);c.stroke();
      const f=pt(33.6,b*1.5,hu-3.9),f2=pt(33.9,b*1.5,hu-6);c.fillStyle='#fffaf0';c.strokeStyle=OL;c.lineWidth=.6;c.beginPath();c.moveTo(f.x-.9,f.y);c.lineTo(f2.x,f2.y);c.lineTo(f.x+.9,f.y);c.closePath();c.fill();c.stroke();
      // whiskers and the dots they grow from
      c.fillStyle='rgba(0,0,0,.45)';for(const [a,z] of [[33,-1.6],[34.4,-2.2],[32,-2.4]]){const q=pt(a,b*1.9,hu+z);c.beginPath();c.arc(q.x,q.y,.32,0,7);c.fill();}
      c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=.45;for(const [z,sw] of [[-1.8,2.4],[-2.4,1.2]]){const a=pt(33.4,b*2,hu+z),e=pt(30.4,b*(5.4+sw*.3),hu+z+sw*.6);c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo((a.x+e.x)/2,(a.y+e.y)/2+1,e.x,e.y);c.stroke();}}
    // a dark muzzle tip and the nose with two nostrils and a shine
    const n=pt(37.9,0,hu-2.6);c.fillStyle='rgba(20,20,24,.35)';c.beginPath();c.ellipse(n.x-.6,n.y+.2,2.6,1.7,0,0,7);c.fill();
    c.fillStyle='#141418';c.beginPath();c.ellipse(n.x,n.y,1.8,1.25,0,0,7);c.fill();c.fillStyle='#3a3a44';for(const sd of [-1,1]){c.beginPath();c.arc(n.x+sd*.7,n.y+.35,.32,0,7);c.fill();}
    c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(n.x-.4,n.y-.5,.45,0,7);c.fill();};}
// ---- (v2.3.585, user: "I feel the 2D looks better, can we make it look better like the 2D") the 2D drawings' touches on
// the 3D bodies: a slimmer build and thinner legs, a big soft shadow under the whole animal, a darker back and a pale belly,
// fur strokes along the sides, a ruff of pale fur at the chest, a bushy tail with a pale tip, pink inner ears, a tongue
// while it runs. M3D_PLAIN=true: the plain v2.3.584 bodies, for a comparison
const M3D_SLIM={up:26,spine:[[-15,6.8,0],[-8,7.4,0],[0,7.6,.3],[7,8.2,1.1],[13,8.4,1.7]],hips:[-12,11],hw:5,thigh:[6.6,5.6],shin:3.1};
function m3dShadow(A,len,wid){const {add,pt,c}=A;add(-9e3,()=>{const o=pt(0,0,0);
  // the same soft round shadow the 2D drawings stand on (it does not turn with the body)
  for(const [k,al] of [[1,.2],[.7,.16]]){c.fillStyle=`rgba(20,30,10,${al})`;c.beginPath();c.ellipse(o.x,o.y+1,len*k,len*.38*k,0,0,7);c.fill();}});}
// coat: F={saddle, belly, fleck, ruff, ear, tongue, tail:[col,tip]}
function m3dCoat(A,F){const {add,pt,c,up,R,sideD,topAt,mv,ph,H,headD,OL}=A,sp=R.spine,a0=sp[0][0],a1=sp[sp.length-1][0],rad=a=>{let b=sp[0];for(const s of sp)if(Math.abs(s[0]-a)<Math.abs(b[0]-a))b=s;return b;};
  const bodyD=pt(0,0,up).d;
  add(bodyD+.02,()=>{
    // the darker saddle along the back, soft-edged
    if(F.saddle){c.lineCap='round';for(const [w,al] of [[1.25,.35],[.85,.55]]){c.strokeStyle=F.saddle;c.globalAlpha=B3.ga*al;c.beginPath();for(let a=a0+1;a<=a1-2;a+=1.5){const s=rad(a),o=pt(a,0,up+s[2]+s[1]*.72);a===a0+1?c.moveTo(o.x,o.y):c.lineTo(o.x,o.y);}c.lineWidth=7.5*w;c.stroke();}c.globalAlpha=B3.ga;}
    for(const b of [-1,1]){if(sideD(b)<0)continue;
      // the pale belly along the near underside
      if(F.belly){c.strokeStyle=F.belly;c.globalAlpha=B3.ga*.85;c.lineWidth=4.2;c.beginPath();for(let a=a0+3;a<=a1-1;a+=1.5){const s=rad(a),o=pt(a,b*s[1]*.45,up+s[2]-s[1]*.72);a===a0+3?c.moveTo(o.x,o.y):c.lineTo(o.x,o.y);}c.stroke();c.globalAlpha=B3.ga;}
      // fur strokes: short curved flicks down the near side, set in rows
      if(F.fleck){c.strokeStyle=F.fleck;c.lineWidth=.8;c.globalAlpha=B3.ga*.7;for(let i=0;i<9;i++){const a=a0+2+i*(a1-a0-4)/8,s=rad(a);for(const h of [.35,-.05]){const p0=pt(a+(h>0?.6:0),b*s[1]*.82,up+s[2]+s[1]*h),p1=pt(a-2.2,b*s[1]*.86,up+s[2]+s[1]*h-1.8);
        c.beginPath();c.moveTo(p0.x,p0.y);c.quadraticCurveTo((p0.x+p1.x)/2,(p0.y+p1.y)/2+.6,p1.x,p1.y);c.stroke();}}c.globalAlpha=B3.ga;}}});
  // a ruff of pale fur at the chest: little pointed tufts
  if(F.ruff){const ca=a1+1,s=rad(a1);add(pt(ca+2,0,up).d+.05,()=>{for(let j=-2;j<=2;j++){const b0=j*2.2,base=pt(ca,b0,up+s[2]-1+Math.abs(j)*.6),tip=pt(ca+2.4,b0*1.15,up+s[2]-5.5+Math.abs(j)*.5),l=pt(ca,b0-1.3,up+s[2]-1.4),r=pt(ca,b0+1.3,up+s[2]-1.4);
    c.fillStyle=F.ruff;c.strokeStyle=OL;c.lineWidth=.6;c.beginPath();c.moveTo(l.x,l.y);c.quadraticCurveTo(base.x,base.y+1,tip.x,tip.y);c.quadraticCurveTo(base.x,base.y+1,r.x,r.y);c.closePath();c.fill();}});}
  // a bushy tail with a pale tip, on the wolf body's own tail line (it sways the same)
  if(F.tail){const tw=mv?ph*1.5:now*5.5,ch=[];for(let i=0;i<7;i++){const t=i/6;ch.push([-18-t*19,Math.sin(tw-i*.7)*t*4.5,up+4-t*2+Math.sin(tw-i*.5)*t*2.5]);}
    add(pt(-19,0,up).d-.15,()=>{const o=ch.map(q=>pt(...q));for(const [col,k] of [[OL,1],[F.tail[0],0]]){for(let i=0;i<o.length;i++){const t=i/6,r=(2.6+Math.sin(t*Math.PI)*3.2)+(k?.8:0);c.fillStyle=i>=5&&!k?F.tail[1]:col;c.beginPath();c.arc(o[i].x,o[i].y,r,0,7);c.fill();}}
      c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=1;c.beginPath();o.slice(1,5).forEach((q,i)=>i?c.lineTo(q.x,q.y-1.6):c.moveTo(q.x,q.y-1.6));c.stroke();
      // loose hairs along the tail and a pointed brush at its end
      c.strokeStyle=F.tail[0];c.lineWidth=.9;for(let i=2;i<7;i++){const q=o[i],r=2.6+Math.sin(i/6*Math.PI)*3.2;for(const sd of [-1,1]){c.beginPath();c.moveTo(q.x,q.y+sd*r*.6);c.lineTo(q.x+(o[i].x-o[i-1].x)*.6,q.y+sd*(r+1.2));c.stroke();}}
      const e=o[6],e0=o[5],tx=e.x+(e.x-e0.x)*.9,ty=e.y+(e.y-e0.y)*.9;c.fillStyle=F.tail[1];c.beginPath();c.moveTo(e.x,e.y-2.4);c.lineTo(tx,ty);c.lineTo(e.x,e.y+2.4);c.closePath();c.fill();});}
  // a pink tongue hanging out as it runs
  if(F.tongue&&(mv||(m3dNow&&m3dNow.pant))&&H&&H.mouth){const m=H.mouth;add(headD+.15,()=>{const a=pt(m[0]-1.5,0,m[2]+.4),b=pt(m[0]-2.2,0,m[2]-2.6+(mv?Math.sin(ph*3)*.5:Math.sin(now*14)*.6-.6));c.fillStyle='#e8707a';c.strokeStyle='#7a2a30';c.lineWidth=.6;c.beginPath();c.ellipse((a.x+b.x)/2,(a.y+b.y)/2,1.2,2,0,0,7);c.fill();c.stroke();});}}
const m3dDog=(F,more)=>A=>{if(window.M3D_PLAIN){more&&more(A);return;}m3dShadow(A,30,13);m3dCoat(A,F);more&&more(A);};
const MOB3D={
  hopper:{rig:'hopper',k:.52,L:{body:'#b4895c',dark:'#7a5634',light:'#d8b48a',belly:'#f4e8d4',mane:'#8a6a42',eye:'#2a1a0e'},
    deco:A=>{if(window.M3D_PLAIN)return;m3dShadow(A,30,11);m3dCoat(A,{belly:'#fbf3e6',fleck:'#5a3c22',saddle:'#8a6440'});
      // whiskers at the nose
      const {add,pt,c,H,headD,sideD}=A;if(H&&H.mouth){const m=H.mouth;add(headD+.2,()=>{c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=.5;for(const b of [-1,1]){if(sideD(b)<-.3)continue;for(const dz of [.6,-.4]){const a=pt(m[0]+.5,b*1.4,m[2]+dz),z=pt(m[0]+1.5,b*6,m[2]+dz*2.6);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(z.x,z.y);c.stroke();}}});}}},
  greylupe:{rig:'greylupe',headMod:m3dSharp,k:.6,L:{body:'#9ca2ac',dark:'#6a707a',light:'#c8cdd4',belly:'#e2e4e8',mane:'#7a808a',eye:'#e8a83a'},slim:M3D_SLIM,
    deco:m3dDog({saddle:'#5e646e',belly:'#eef0f2',fleck:'#5a606a',ruff:'#eef0f2',tongue:1,tail:['#8a909c','#b4bac4']})},
  dunejackal:{rig:'greylupe',k:.56,L:{body:'#c89a5a',dark:'#8a6436',light:'#e4c08a',belly:'#f0e0c0',mane:'#a07848',eye:'#e8b020'},
    R:{thigh:[6,5],shin:3.4,hw:4.2,spine:[[-15,7.4,0],[-8,8.2,0],[0,8.6,0],[7,9,1],[13,9,1.5]]},slim:{up:26,spine:[[-15,6.2,0],[-8,6.8,0],[0,7,.3],[7,7.6,1.1],[13,7.8,1.7]],hips:[-12,11],hw:4.2,thigh:[6,5],shin:3.4},
    deco:m3dDog({saddle:'#6a4a2a',belly:'#f4e8cc',fleck:'#8a6436',ruff:'#f4e8cc',tongue:1,tail:['#b08a50','#2a1c10']}),
    // very tall ears instead of the wolf's
    headMod:(H,A)=>{m3dSharp(H,A);const {pt,L,sideD}=A,hu=H.head[2];H.back=(c,group,limb,poly,OL)=>{for(const b of [-1,1]){const fl=m3Flick(b);
      poly([[22,b*3,hu+5],[20-fl*3,b*(5.4+fl*1.5),hu+19-fl*2.5],[25.4,b*3.6,hu+5.5]],sideD(b)<0?L.dark:L.body,OL,1.3);
      const i0=pt(22.6,b*3.4,hu+6.5),i1=pt(21-fl*3,b*(5+fl*1.5),hu+16.5-fl*2.5),i2=pt(24.6,b*3.6,hu+6.5);if(sideD(b)>0){c.fillStyle='#e8b8a0';c.beginPath();c.moveTo(i0.x,i0.y);c.lineTo(i1.x,i1.y);c.lineTo(i2.x,i2.y);c.closePath();c.fill();}}};}},
  gravehound:{rig:'greylupe',headMod:m3dSharp,slim:M3D_SLIM,k:.62,L:{body:'#5a5a62',dark:'#34343a',light:'#7a7a82',belly:'#8a8478',mane:'#3a3a40',eye:'#7aff9a'},
    deco:m3dDog({saddle:'#2a2a30',belly:'#8a8478',fleck:'#2a2a30',tail:['#4a4a52','#8a8478']},A=>{const {add,pt,c,up,sideD}=A;for(const b of [-1,1]){if(sideD(b)<0)continue;
      add(pt(0,b*9,up).d+.03,()=>{c.strokeStyle='rgba(220,214,196,.75)';c.lineWidth=1.1;for(const a of [-4,-1,2,5]){const p0=pt(a,b*8.6,up+4),p1=pt(a-1.2,b*8.2,up-3);c.beginPath();c.moveTo(p0.x,p0.y);c.quadraticCurveTo((p0.x+p1.x)/2+b*.8,(p0.y+p1.y)/2,p1.x,p1.y);c.stroke();}});}})},
  rimestalker:{rig:'greylupe',headMod:m3dSharp,slim:M3D_SLIM,k:.63,L:{body:'#b8d0e4',dark:'#7a96b0',light:'#e4f0fa',belly:'#f4faff',mane:'#9ab8d0',eye:'#4ad0ff'},
    deco:m3dDog({saddle:'#6a8aa8',belly:'#ffffff',fleck:'#7a96b0',ruff:'#ffffff',tail:['#a9c6dc','#ffffff']},A=>{const {add,pt,c,up,topAt,OL}=A;for(const a of [-10,-5,0,5]){const o=pt(a,0,topAt(a)),t=pt(a-1,0,topAt(a)+4.5);add(o.d+.04,()=>{c.fillStyle='#e8f8ff';c.strokeStyle=OL;c.lineWidth=.9;
      c.beginPath();c.moveTo(o.x-2.2,o.y);c.lineTo(t.x,t.y);c.lineTo(o.x+2.2,o.y);c.closePath();c.fill();c.stroke();});}})},
  magmahound:{rig:'greylupe',headMod:m3dSharp,slim:M3D_SLIM,k:.66,L:{body:'#3a2a26',dark:'#1e1412',light:'#5a443c',belly:'#4a3630',mane:'#2a1c18',eye:'#ffb030'},
    deco:m3dDog({saddle:'#1a100c',fleck:'#ff7a2a',tail:['#2a1c18','#ff8a2a']},A=>{const {pt,up,topAt,add,c}=A,g=.6+.4*Math.sin(now*3);m3dDots(A,[[-9,5,up+3],[-3,6,up+5],[4,5.5,up+4],[-6,-5.5,up+4],[2,-6,up+3]],`rgba(255,${120+g*60|0},40,${.65+g*.3})`,1.5);
      // small flames flickering along its back (lower and fewer than a boss's)
      for(const a of [-10,-5,0,5]){const o=pt(a,0,topAt(a));add(o.d+.05,()=>{const f=Math.sin(now*11+a)*.5+.5,h=6+f*4;B3.glow(c,{x:o.x,y:o.y-3},8,'rgba(255,120,30,.6)',.6);
        for(const [col,w,hh] of [['#ff6a1a',3.2,h],['#ffc040',1.8,h*.6]]){c.fillStyle=col;c.beginPath();c.moveTo(o.x-w,o.y);c.quadraticCurveTo(o.x-w*.6,o.y-hh*.6,o.x+Math.sin(now*9+a)*1.2,o.y-hh);c.quadraticCurveTo(o.x+w*.6,o.y-hh*.6,o.x+w,o.y);c.closePath();c.fill();}});}})},
  ridgeram:{rig:'aurelstag',k:.6,L:{body:'#ece6da',dark:'#b8b0a2',light:'#ffffff',belly:'#dcd4c6',mane:'#d8d0c2',eye:'#c8a040',horn:'#cfc2a4'},OL:'#2a241c',
    legs:['#3a322c','#221c18'],noTrail:true,R:typeof B3_RAMR!=='undefined'?B3_RAMR:undefined,slim:typeof B3_RAMR!=='undefined'?Object.assign({},B3_RAMR,{thigh:[2.6,2.3],shin:1.5}):undefined,headMod:typeof b3RamHead==='function'?b3RamHead(MOB3D_RAM):undefined,
    deco:A=>{if(!window.M3D_PLAIN)m3dShadow(A,24,14);if(typeof b3Fleece==='function')b3Fleece(A,MOB3D_RAM);
      // short small horns, just a stub curling back over each ear (the bosses wear great full curls)
      const {add,pt,c,H,headD,sideD,OL}=A,hu=H.head[2];for(const b of [-1,1])add(headD+(sideD(b)>0?.012:-.012),()=>{const ch=[];for(let i=0;i<=6;i++){const t=i/6,th=Math.PI*.4+t*Math.PI*1.1,R=3.4-t*1.4;ch.push(pt(19.6+R*Math.cos(th),b*(3.4+t*2.2),hu+1.6+R*Math.sin(th)));}
        for(const pass of [0,1])for(let i=0;i<ch.length-1;i++){c.strokeStyle=pass?'#cfc2a4':OL;c.lineWidth=(pass?2.6:4.2)-i*.25;c.beginPath();c.moveTo(ch[i].x,ch[i].y);c.lineTo(ch[i+1].x,ch[i+1].y);c.stroke();}});}}};

// how it is drawn: like the bosses' draw (heading from its smoothed walk, legs from the ground it covers), but plain
/* (v2.3.587, user: "any idea to make the walking look more real, please add it") how a real animal moves:
   1. a run when it chases (the gait goes into a gallop with its speed), an easy walk while it wanders
   2. its legs only walk when it really moves over the ground: blocked or held, it stands instead of treading in place
   3. wandering it carries its nose low, sniffing; once it has noticed you (or chases) its head comes up, alert
   4. it leans into a turn (the faster it turns, the more)
   5. on sand, snow, mud and ash it leaves pawprints (hoofprints for the ram) that fade after a while
   6. after a chase it stands panting, tongue out; standing about it now and then shuffles round to face a new way
   M3D_CALM=true: without these, for a comparison */
const M3P={prints:[]};
const m3dSoft=()=>{const th=(typeof Z!=='undefined'&&Z&&Z.D&&(Z.D.theme||''))+' '+(typeof zoneId!=='undefined'?zoneId:'');
  return /snow|frost|glacier|tundra|ice|rime/.test(th)?'snow':/desert|sand|dune|scorch/.test(th)?'sand':/bog|marsh|swamp|mire|fen|mud/.test(th)?'mud':/ash|cinder|magma|volcan|ember/.test(th)?'ash':null;};
const M3P_COL={snow:'rgba(120,140,170,',sand:'rgba(120,90,50,',mud:'rgba(50,40,25,',ash:'rgba(30,24,20,'};
function drawMob3d(m,o){const B=MOB3D[m.d.id];if(!B||window.MOB3D_OFF||typeof drawMount3d!=='function'||!M3_RIG[B.rig])return false;
  // its own key (monsters, pets): legs and heading are kept per animal
  if(!m._m3)m._m3='mob3d:'+(++B3.n);const x=o.x,y=o.y,k=B.k*Math.max(.8,(m.d.size||14)/14),calm=!!window.M3D_CALM;
  const t=performance.now()/1000,dt=Math.min(.1,t-(m._m3t||t));m._m3t=t;
  if(m._m3px!=null&&dt>0){const e=1-Math.exp(-dt*6),jx=x-m._m3px,jy=y-m._m3py;if(Math.hypot(jx,jy)<60){m._m3vx=(m._m3vx||0)+(jx/dt-(m._m3vx||0))*e;m._m3vy=(m._m3vy||0)+(jy/dt-(m._m3vy||0))*e;}}
  m._m3px=x;m._m3py=y;const vx=m._m3vx||0,vy=m._m3vy||0,sp=Math.hypot(vx,vy);
  // 2. walking means really moving (a little stickiness so it does not flicker on and off)
  const go=calm?(!!m.moving||sp>10):(sp>9||(m._m3go&&sp>4));m._m3go=go;
  const p={x,y,face:m.face<0?-1:1,moving:go,back:false,name:m._m3,lookAt:null,turn:14};
  // biting: it turns to the one it bites
  const bite=m.lunge&&now-m.lunge<.45;let tg=null;if(bite&&typeof b3Target==='function')tg=b3Target(m);
  if(tg)p.head=m._m3h=Math.atan2(tg.y-y,tg.x-x);else if(sp>12)p.head=m._m3h=Math.atan2(vy,vx);else if(m._m3h!=null)p.head=m._m3h;
  else p.head=m._m3h=Math.atan2(m.face<0?1:-1,m.face<0?-1:1); // first sight: the way its picture faced
  // 6. standing about, now and then it shuffles round to a new heading (its feet step round as it turns)
  if(!calm&&!go&&!tg&&!m.aggroed&&!m.dying){if(!m._m3idle)m._m3idle=now+3+Math.random()*5;if(now>m._m3idle){m._m3idle=now+4+Math.random()*6;m._m3h+=(Math.random()<.5?-1:1)*(.5+Math.random()*.7);}p.head=m._m3h;}
  else m._m3idle=0;
  // 6. panting after a run
  if(sp>60)m._m3run=(m._m3run||0)+dt;else if(m._m3run>0&&!go){m._m3pant=now+Math.min(6,1.5+m._m3run);m._m3run=0;}else if(!go)m._m3run=0;
  const pant=!calm&&!go&&m._m3pant>now;
  // 3. nose low while it wanders, head up once alert
  const alert=!!m.aggroed||m.state==='chase'||!!tg,wantDrop=calm?0:alert?-1.5:go&&sp<70?8:pant?1.5:1;m._m3dr=(m._m3dr??wantDrop)+(wantDrop-(m._m3dr??wantDrop))*Math.min(1,dt*4);
  // 4. lean into a turn: how fast the heading swings
  {let da=m._m3h-(m._m3h0??m._m3h);while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;m._m3h0=m._m3h;const w=dt>0?da/dt:0;m._m3w=(m._m3w||0)+(w-(m._m3w||0))*Math.min(1,dt*6);}
  const lean=calm||!go?0:Math.max(-.09,Math.min(.09,-(m._m3w||0)*.035));
  // 5. prints on soft ground, one per step, left and right in turn
  if(!calm&&go&&!m.dying&&B.prints!==0){const soft=m3dSoft();if(soft){m._m3dist=(m._m3dist||0)+sp*dt;const st=B.rig==='hopper'?26:12*k/.6;
    if(m._m3dist>st){m._m3dist=0;m._m3side=-(m._m3side||1);const a=m._m3h,sx=-Math.sin(a)*m._m3side*3.2,sy=Math.cos(a)*m._m3side*3.2;
      M3P.prints.push({x:x+sx,y:y+sy,a,t0:now,col:M3P_COL[soft],hoof:B.rig==='aurelstag',two:B.rig==='hopper',s:k/.6});if(M3P.prints.length>260)M3P.prints.splice(0,40);}}}
  if(m.dying)p.moving=false;
  const fl=o.flash;let L=B.L;if(fl){L={};for(const q in B.L)L[q]='#ffffff';}
  ctx.save();ctx.translate(x,y);if(lean)ctx.rotate(lean);ctx.scale(k,k);ctx.translate(-x,-y);
  m3dNow={pant,alert,m};
  try{drawMount3d(p,B.rig,{L,OL:B.OL,key:m._m3,k,smooth:true,noDust:!p.moving,drop:(B.drop||0)+(m._m3dr||0),run:calm?0:(B.run??.75),legs:fl?null:B.legs,noTrail:B.noTrail,headMod:B.headMod,R:!window.M3D_PLAIN&&B.slim?B.slim:B.R,deco:B.deco});}
  finally{ctx.restore();m3dNow=null;}
  return true;}
let m3dNow=null;
// the prints, drawn on the ground under everyone; each is two to four small pads or a split hoof, fading out
function m3dPrints(){if(M3P.prints.length&&typeof proj==='function'){
    const life=7;for(const q of M3P.prints){const u=(now-q.t0)/life;if(u<0||u>=1)continue;const o=proj(q.x,q.y),al=(1-u)*.6,ca=Math.cos(q.a),sa=Math.sin(q.a);
      // the heading in world space, as a direction on screen
      const dx=(ca-sa)*ISO,dy=(ca+sa)*ISO/2,dl=Math.hypot(dx,dy)||1,ux=dx/dl,uy=dy/dl,s=q.s;ctx.fillStyle=q.col+al.toFixed(3)+')';
      if(q.hoof){for(const sd of [-1,1]){ctx.beginPath();ctx.ellipse(o.x-uy*sd*1*s,o.y+ux*sd*.5*s,1.3*s,.8*s,Math.atan2(uy,ux),0,7);ctx.fill();}}
      else{ctx.beginPath();ctx.ellipse(o.x,o.y,1.7*s,1.1*s,Math.atan2(uy,ux),0,7);ctx.fill();
        for(const sd of [-1.2,-.4,.4,1.2]){ctx.beginPath();ctx.arc(o.x+ux*2.4*s-uy*sd*1.1*s,o.y+uy*1.4*s+ux*sd*.6*s,.6*s,0,7);ctx.fill();}
        if(q.two){ctx.beginPath();ctx.ellipse(o.x-ux*3*s,o.y-uy*1.6*s,2.4*s,1*s,Math.atan2(uy,ux),0,7);ctx.fill();}}}
    M3P.prints=M3P.prints.filter(q=>now-q.t0<life);}}
if(typeof drawGround==='function'){const _dgM3=drawGround;drawGround=function(){const r=_dgM3.apply(this,arguments);try{m3dPrints();}catch(e){}return r;};}
// they take over these monsters' looks once every look file has loaded (after the bosses do theirs)
addEventListener('load',()=>{try{if(typeof MOB_LOOKS==='undefined')return;
  for(const id in MOB3D){if(typeof BOSS3D!=='undefined'&&BOSS3D[id])continue;const old=MOB_LOOKS[id];
    const fn=function(m,o){if(window.MOB3D_OFF||!m||!m.d||m._icon||!drawMob3d(m,o))return old&&old.apply(this,arguments);};fn._mr=1;fn._m3d=1;MOB_LOOKS[id]=fn;}}catch(e){}});

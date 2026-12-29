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

// (v2.3.632) Fluff Wool: the ram's sheep body without horns, puffier: a fluffy topknot between the ears and wool puffs bulging all round, a softer cream fleece
MOB3D.fluffwool={rig:'aurelstag',k:.56,L:{body:'#f6f2ea',dark:'#c8c0b2',light:'#ffffff',belly:'#e8e2d6',mane:'#ece6da',eye:'#2a2018',horn:'#f6f2ea'},OL:'#2a241c',
  legs:['#2e2622','#1a1412'],noTrail:true,R:typeof B3_RAMR!=='undefined'?B3_RAMR:undefined,slim:typeof B3_RAMR!=='undefined'?Object.assign({},B3_RAMR,{thigh:[2.4,2.1],shin:1.4}):undefined,headMod:typeof b3RamHead==='function'?b3RamHead(MOB3D_RAM):undefined,
  deco:A=>{if(!window.M3D_PLAIN)m3dShadow(A,22,13);if(typeof b3Fleece==='function')b3Fleece(A,MOB3D_RAM);const {add,pt,c,H,headD,topAt,OL}=A,hu=H.head[2];
    const puff=(o,r,col)=>{c.fillStyle=col;c.strokeStyle=OL;c.lineWidth=.8;c.beginPath();c.arc(o.x,o.y,r,0,7);c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(o.x-r*.3,o.y-r*.3,r*.35,0,7);c.fill();};
    // wool puffs bulging from the back and sides
    for(const [x,y,dz,r] of [[-9,0,1.2,3.2],[-3,0,2,3.4],[3,0,1.6,3.1],[-6,4.6,-1,2.8],[0,5,-.6,2.9],[-6,-4.6,-1,2.8],[0,-5,-.6,2.9],[6,4,-1.4,2.4],[6,-4,-1.4,2.4]]){const o=pt(x,y,topAt(x)+dz);add(o.d+.05,()=>puff(o,r*2,'#fbf8f2'));}
    // a fluffy topknot on the head
    for(const [x,y,z,r] of [[19.4,0,5.2,2.2],[18.4,1.6,4.4,1.8],[18.4,-1.6,4.4,1.8],[20.6,0,4,1.6]]){const o=pt(x,y,hu+z);add(headD+.02,()=>puff(o,r*1.9,'#ffffff'));}}};
// how it is drawn: like the bosses' draw (heading from its smoothed walk, legs from the ground it covers), but plain

/* ================= the second batch (v2.3.588, user: "ok, apply it to other monsters too") =================
     Barkhound      a brown hound of living wood: bark grain down its sides, a mossy back with leaves, a leafy tail tip
     Bramble Lupe   a grey-brown wolf with a thorny bramble vine along its back, thorns and red berries
     Slag Hound     a soot-brown hound with glowing orange slag bars down its ribs and smoke off its back
     Barrow Hound   a slate-blue grave hound with a ragged pale crest, pale ghost eyes and wisps trailing off it
     Vale Stag      a tan deer with a white belly and rump, dark-tipped ears and branching brown antlers
     Gloam Stag     a dusk-purple stag with a starry coat that twinkles and pale glowing antlers
     Cliff Goat     a lean cream goat with backswept ridged horns, a beard and a shaggy coat
     Timber Boar    a dark heavy boar: a long snout with a pig's nose, curling tusks, a bristly black crest
     Hedge Boar     a smaller russet boar with a hedge of leaves and red berries along its back
     Cinder Lizard  a low ember lizard on the drake's body (no wings): glowing spots, a ridge of spines, ash rising
   The same plain, smaller style as the first batch; their bosses keep their own looks. */
// a boar's head on the wolf body: a wedge of a head, a long snout ending in a flat pig's nose, tusks and small ears
function m3dBoarHead(F){return (H,{pt,L,sideD,up,mv,ph})=>{const hu=H.head[2]-7;H.neck=[16,up+4];H.head=[23,0,hu];H.mouth=[33,0,hu-3];
  H.balls=[[15,0,up+3,8.6],[19.5,0,up+4.6,8],[23.5,0,hu,7.2],[27.8,0,hu-1.4,5.6],[31.2,0,hu-2.4,4.4],[33.8,0,hu-2.8,3.5,F.snout,L.dark,L.light]];
  H.back=(c,group,limb,poly,OL)=>{for(const b of [-1,1]){const fl=m3Flick(b);poly([[21.5,b*3.6,hu+5],[19.5-fl*2,b*(6.2+fl),hu+9.8],[23.6,b*4.4,hu+5.4]],sideD(b)<0?L.dark:L.body,OL,1.2);}};
  H.face=(c,OL,hd)=>{for(const b of [3.6,-3.6]){const o=pt(26.2,b,hu+2.2);if(o.d<hd-.8)continue;c.fillStyle='#120c08';c.beginPath();c.arc(o.x,o.y,1.05,0,7);c.fill();c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(o.x-.35,o.y-.35,.32,0,7);c.fill();}
    for(const b of [1,-1]){if(sideD(b)<-.3)continue;const t0=pt(31.6,b*3,hu-4.6),t1=pt(33.2,b*4.2,hu-2.6),t2=pt(32.4,b*4.4,hu+.4);c.strokeStyle=OL;c.lineWidth=2.6;c.lineCap='round';c.beginPath();c.moveTo(t0.x,t0.y);c.quadraticCurveTo(t1.x,t1.y,t2.x,t2.y);c.stroke();c.strokeStyle='#f4ecd8';c.lineWidth=1.5;c.stroke();}
    const n=pt(36.4,0,hu-2.8);c.fillStyle=F.snout;c.strokeStyle=OL;c.lineWidth=1;c.beginPath();c.ellipse(n.x,n.y,2.6,2.1,0,0,7);c.fill();c.stroke();c.fillStyle='#3a2018';for(const sd of [-1,1]){c.beginPath();c.ellipse(n.x+sd*.9,n.y+.1,.45,.7,0,0,7);c.fill();}};};}
// a boar's thin tail with a curl and a tuft
function m3dPigTail(A,col){const {add,pt,c,up,mv,ph,OL}=A;const sw=mv?Math.sin(ph*3)*1.2:Math.sin(now*4)*.8;const q=[pt(-15,0,up+4),pt(-18,sw*.6,up+3),pt(-19.5,sw,up+.5),pt(-18.6,sw*1.2,up-1.5)];
  add(pt(-15,0,up).d-.2,()=>{for(const [cc,w] of [[OL,2.4],[col,1.2]]){c.strokeStyle=cc;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(q[0].x,q[0].y);c.bezierCurveTo(q[1].x,q[1].y,q[2].x,q[2].y,q[3].x,q[3].y);c.stroke();}
    c.fillStyle=OL;c.beginPath();c.ellipse(q[3].x,q[3].y+1,1.4,2,0,0,7);c.fill();});}
// a crest of bristles along the back
function m3dBristles(A,col,n,h){const {add,pt,c,topAt,OL}=A;for(let i=0;i<n;i++){const a=-14+i*(26/(n-1)),o=pt(a,0,topAt(a)-.5),t=pt(a-1.5,0,topAt(a)+h*(.6+.4*Math.sin(i/(n-1)*Math.PI)));add(o.d+.04,()=>{c.strokeStyle=OL;c.lineWidth=2.2;c.beginPath();c.moveTo(o.x,o.y);c.lineTo(t.x,t.y);c.stroke();c.strokeStyle=col;c.lineWidth=1.1;c.stroke();});}}
// leaves (and berries) along the back
function m3dLeaves(A,cols,berry){const {add,pt,c,topAt}=A;const list=[[-12,1.5],[-8,-2],[-4,2],[0,-1.5],[4,1.8],[8,-1]];list.forEach(([a,b],i)=>{const o=pt(a,b,topAt(a)+.6);add(o.d+.04,()=>{c.save();c.translate(o.x,o.y);c.rotate(-.6+i*.35+Math.sin(now*1.5+i)*.08);c.fillStyle=cols[i%cols.length];c.strokeStyle='rgba(20,40,10,.8)';c.lineWidth=.6;c.beginPath();c.ellipse(0,0,3.6,1.8,0,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(-3,0);c.lineTo(3,0);c.stroke();c.restore();
    if(berry&&i%2===0){c.fillStyle='#c8202a';c.beginPath();c.arc(o.x+2.4,o.y+1,1.2,0,7);c.fill();c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.arc(o.x+2,o.y+.6,.4,0,7);c.fill();}});});}
// stripes of colour down the near side (bark grain, slag bars)
function m3dBars(A,col,n,glow){const {add,pt,c,up,sideD,R}=A;for(const b of [-1,1]){if(sideD(b)<0)continue;add(pt(0,b*9,up).d+.03,()=>{for(let i=0;i<n;i++){const a=-10+i*(18/(n-1)),p0=pt(a,b*7.2,up+5),p1=pt(a-1.5,b*7.6,up-3.5);
  if(glow)B3.glow(c,{x:(p0.x+p1.x)/2,y:(p0.y+p1.y)/2},6,glow,.5+.3*Math.sin(now*3+i));c.strokeStyle=col;c.lineWidth=1.3;c.beginPath();c.moveTo(p0.x,p0.y);c.quadraticCurveTo((p0.x+p1.x)/2+b,(p0.y+p1.y)/2,p1.x,p1.y);c.stroke();}});}}
// smoke or wisps rising off the back
function m3dRise(A,col,n,sz){const {add,pt,c,topAt}=A;const o=pt(-4,0,topAt(-4)+2);add(o.d+.06,()=>{for(let i=0;i<n;i++){const u=(now*.7+i/n)%1;c.fillStyle=col+((1-u)*.35).toFixed(3)+')';c.beginPath();c.arc(o.x+Math.sin(u*5+i)*3,o.y-u*16,sz*(.6+u),0,7);c.fill();}});}
const MOB3D_GOAT={face:'#e8e0d0',faceDk:'#b8ae9c',faceLt:'#fffaf0',horn:'#8a7a60',hornDk:'#5a4a36'};
Object.assign(MOB3D,{
  barkhound:{rig:'greylupe',headMod:m3dSharp,slim:M3D_SLIM,k:.6,L:{body:'#6a4a2a',dark:'#3e2a16',light:'#8a6a44',belly:'#a8885a',mane:'#4e3820',eye:'#ffd040'},
    deco:m3dDog({saddle:'#3a5a22',belly:'#b89a6a',fleck:'#3a2612',tail:['#5a3e22','#5a9a3a']},A=>{m3dBars(A,'#3a2612',6);m3dLeaves(A,['#5a9a3a','#3e7a2a','#7ab84a']);})},
  bramblelupe:{rig:'greylupe',headMod:m3dSharp,slim:M3D_SLIM,k:.62,L:{body:'#5a5048',dark:'#342e28',light:'#7a7068',belly:'#9a9086',mane:'#3e3630',eye:'#e8c040'},
    deco:m3dDog({saddle:'#342e28',belly:'#a89e94',fleck:'#2a2420',ruff:'#9a9086',tongue:1,tail:['#5a5048','#2a2420']},A=>{const {add,pt,c,topAt}=A;
      add(pt(0,0,topAt(0)).d+.035,()=>{c.strokeStyle='#2a4a1a';c.lineWidth=1.4;c.beginPath();for(let a=-14;a<=10;a+=1){const o=pt(a,Math.sin(a*.7)*2.2,topAt(a)+.8);a===-14?c.moveTo(o.x,o.y):c.lineTo(o.x,o.y);}c.stroke();
        c.fillStyle='#c8c0a0';for(let a=-13;a<=9;a+=3){const o=pt(a,Math.sin(a*.7)*2.2,topAt(a)+.8);c.beginPath();c.moveTo(o.x-.8,o.y);c.lineTo(o.x,o.y-2.6);c.lineTo(o.x+.8,o.y);c.fill();}
        c.fillStyle='#c8202a';for(const a of [-10,-2,6]){const o=pt(a,Math.sin(a*.7)*2.2+1,topAt(a)+.4);c.beginPath();c.arc(o.x,o.y,1.1,0,7);c.fill();}});})},
  slaghound:{rig:'greylupe',headMod:m3dSharp,slim:M3D_SLIM,k:.6,L:{body:'#4a3c36',dark:'#2a201c',light:'#6a5a52',belly:'#5a4a42',mane:'#2a201c',eye:'#ff9030'},
    deco:m3dDog({saddle:'#2a201c',fleck:'#2a201c',tail:['#3e322c','#ff8a2a']},A=>{m3dBars(A,'#ffa040',5,'rgba(255,120,30,.5)');m3dRise(A,'rgba(80,70,66,',3,2.2);})},
  // (v2.3.625) the Void Stalker: a lean starry-violet wolf from the void, a crest of dark spikes, twinkling stars on its coat, glowing violet eyes, a long tail fading into void mist
  voidstalker:{rig:'greylupe',headMod:m3dSharp,slim:M3D_SLIM,k:.64,L:{body:'#2a2050',dark:'#140f30',light:'#4a3c80',belly:'#3a2e66',mane:'#1a1438',eye:'#d0a8ff'},
    deco:m3dDog({saddle:'#4a3a90',belly:'#3a2e66',fleck:'#140f30',tail:['#1a1438','#a070ff']},A=>{const {add,pt,c,topAt,OL}=A;
      for(let i=0;i<8;i++){const a=-13+i*3.6,o=pt(a,0,topAt(a)-.3),t=pt(a-1.8,0,topAt(a)+4.6+Math.sin(i/7*Math.PI)*3.4);add(o.d+.04,()=>{c.fillStyle='#120c2a';c.strokeStyle=OL;c.lineWidth=.8;c.beginPath();c.moveTo(o.x-1.9,o.y);c.lineTo(t.x,t.y);c.lineTo(o.x+1.9,o.y);c.closePath();c.fill();c.stroke();});}
      const stars=[[-10,4.5,1],[-6,6,3],[-2,5.4,1.5],[3,6,2.5],[7,5,1],[-8,-5,2],[-1,-6,3],[5,-5.5,1.5],[-4,2,5],[1,-2,5.5]];
      for(const [k,q] of stars.entries()){const o=pt(q[0],q[1],topAt(q[0])-q[2]);add(o.d+.03,()=>{const tw=.5+.5*Math.sin(now*3+k*1.9);c.fillStyle=`rgba(236,224,255,${.45+tw*.55})`;c.beginPath();c.arc(o.x,o.y,.55+tw*.55,0,7);c.fill();});}
      const g=.55+.45*Math.sin(now*2.2),h=pt(-4,0,topAt(-4));add(h.d-.5,()=>{const r=c.createRadialGradient(h.x,h.y,0,h.x,h.y,22);r.addColorStop(0,`rgba(130,90,230,${.22*g})`);r.addColorStop(1,'rgba(130,90,230,0)');c.fillStyle=r;c.beginPath();c.arc(h.x,h.y,22,0,7);c.fill();});})},
  barrowhound:{rig:'greylupe',headMod:m3dSharp,slim:M3D_SLIM,k:.62,L:{body:'#4a4a5a',dark:'#2a2a36',light:'#6a6a7c',belly:'#7a7a8a',mane:'#2a2a36',eye:'#a8e8ff'},
    deco:m3dDog({saddle:'#2a2a36',belly:'#8a8a9a',fleck:'#22222c',tail:['#3e3e4c','#c8d8e8']},A=>{m3dBristles(A,'#c8d0dc',9,4.5);m3dRise(A,'rgba(190,215,235,',4,2);})},
  valestag:{rig:'aurelstag',k:.6,L:{body:'#c8a878',dark:'#8a6e48',light:'#e4cca4',belly:'#fbf3e4',mane:'#a88a5e',eye:'#2a1a0e',horn:'#8a6e4a'},
    deco:A=>{if(window.M3D_PLAIN)return;m3dShadow(A,30,13);m3dCoat(A,{saddle:'#a0805a',belly:'#fbf3e4',fleck:'#8a6e48'});}},
  gloamstag:{rig:'aurelstag',k:.62,L:{body:'#5a4a8a',dark:'#342a5a',light:'#7a6aaa',belly:'#8a7ab8',mane:'#3e3268',eye:'#e8e0ff',horn:'#e8e8ff'},
    deco:A=>{if(window.M3D_PLAIN)return;m3dShadow(A,30,13);m3dCoat(A,{saddle:'#2a2050',belly:'#9a8ac8'});
      const {add,pt,c,up,sideD}=A;for(const b of [-1,1]){if(sideD(b)<0)continue;add(pt(0,b*9,up).d+.05,()=>{for(let i=0;i<9;i++){const a=-12+((i*7)%22),z=up-2+((i*5)%9),o=pt(a,b*7,z),tw=.5+.5*Math.sin(now*3+i*1.7);c.fillStyle=`rgba(255,250,220,${(.4+tw*.6).toFixed(2)})`;c.beginPath();c.arc(o.x,o.y,.5+tw*.6,0,7);c.fill();}});}
      const {H,headD}=A;if(H)add(headD+.25,()=>{const hu=H.head[2];for(const tp of [[16,7,hu+22],[17,5,hu+28],[16,-7,hu+22],[17,-5,hu+28]])B3.glow(c,pt(...tp),4,'rgba(220,220,255,.9)',.45+Math.sin(now*2+tp[2])*.2);});}},
  cliffgoat:{rig:'aurelstag',k:.6,L:{body:'#d8d0c0',dark:'#a89e8a',light:'#f2ece0',belly:'#f4efe4',mane:'#c8c0ae',eye:'#c8a040'},OL:'#2a241c',
    legs:['#c8c0ae','#9a907c'],noTrail:true,R:typeof B3_RAMR!=='undefined'?Object.assign({},B3_RAMR,{up:24,spine:[[-13,8.4,0],[-6,9.6,0],[0,10,.3],[6,9.6,.8],[11,8.4,1.2]],thigh:[3.4,3],shin:1.8}):undefined,
    headMod:typeof b3RamHead==='function'?b3RamHead(MOB3D_GOAT):undefined,
    deco:A=>{if(!window.M3D_PLAIN){m3dShadow(A,24,12);m3dCoat(A,{fleck:'#a89e8a',saddle:'#c0b6a2'});}
      const {add,pt,c,H,headD,sideD,OL}=A,hu=H.head[2];
      // backswept ridged horns and a beard
      for(const b of [-1,1])add(headD+(sideD(b)>0?.012:-.012),()=>{const ch=[];for(let i=0;i<=8;i++){const t=i/8;ch.push(pt(21-t*8,b*(2.6+t*1.6),hu+3+Math.sin(t*1.9)*6));}
        for(const pass of [0,1])for(let i=0;i<ch.length-1;i++){c.strokeStyle=pass?MOB3D_GOAT.horn:OL;c.lineWidth=(pass?2.6:4)-i*.22;c.beginPath();c.moveTo(ch[i].x,ch[i].y);c.lineTo(ch[i+1].x,ch[i+1].y);c.stroke();}
        c.strokeStyle=MOB3D_GOAT.hornDk;c.lineWidth=.6;for(let i=1;i<7;i+=1){const q=ch[i];c.beginPath();c.moveTo(q.x-1,q.y);c.lineTo(q.x+1,q.y);c.stroke();}});
      add(headD+.1,()=>{const a=pt(26.5,0,hu-4.2),z=pt(25.6,0,hu-9.5);c.fillStyle='#e8e0d0';c.strokeStyle=OL;c.lineWidth=.8;c.beginPath();c.moveTo(a.x-1.6,a.y);c.quadraticCurveTo(z.x-1.2,(a.y+z.y)/2,z.x,z.y);c.quadraticCurveTo(z.x+1.2,(a.y+z.y)/2,a.x+1.6,a.y);c.closePath();c.fill();c.stroke();});}},
  timberboar:{rig:'greylupe',k:.66,L:{body:'#5a3a2a',dark:'#2e1c12',light:'#7a5440',belly:'#6a4a38',mane:'#1e120c',eye:'#120c08'},prints:1,
    slim:{up:20,spine:[[-15,9,0],[-8,10.4,.3],[0,11,.8],[7,11,1.2],[13,10,1]],hips:[-11,10],hw:5.4,thigh:[6.4,5.6],shin:3.2},headMod:m3dBoarHead({snout:'#8a6a58'}),noTail:true,
    deco:A=>{if(!window.M3D_PLAIN){m3dShadow(A,28,14);m3dCoat(A,{saddle:'#2e1c12',fleck:'#2e1c12'});}m3dBristles(A,'#1e120c',11,5.5);m3dPigTail(A,'#3e2618');}},
  hedgeboar:{rig:'greylupe',k:.62,L:{body:'#8a5a3a',dark:'#5a3a22',light:'#aa7a54',belly:'#b89070',mane:'#4a2e1a',eye:'#120c08'},
    slim:{up:19,spine:[[-14,8.4,0],[-7,9.6,.3],[0,10.2,.8],[7,10,1.2],[12,9.2,1]],hips:[-10,9.5],hw:5,thigh:[5.8,5],shin:3},headMod:m3dBoarHead({snout:'#c89a88'}),noTail:true,
    deco:A=>{if(!window.M3D_PLAIN){m3dShadow(A,26,13);m3dCoat(A,{saddle:'#6a4428',fleck:'#5a3a22'});}m3dPigTail(A,'#6a4428');
      // a hedge growing on its back: upright twigs with leaves and red berries
      const {add,pt,c,topAt}=A;for(let i=0;i<8;i++){const a=-12+i*3.2,b=(i%2?1.6:-1.6),o=pt(a,b,topAt(a)-.4),tp=pt(a-.6,b*1.2,topAt(a)+5.5+(i%3));add(o.d+.04,()=>{c.strokeStyle='#4a3018';c.lineWidth=1;c.beginPath();c.moveTo(o.x,o.y);c.lineTo(tp.x,tp.y);c.stroke();
        for(const [dx,dy,col] of [[-1.6,-1,'#4a8a3a'],[1.6,-2,'#3a7a2a'],[0,-3.4,'#6aaa4a']]){c.fillStyle=col;c.beginPath();c.ellipse(tp.x+dx,tp.y-dy*.4-1,1.9,1.1,dx*.4,0,7);c.fill();}
        if(i%2===0){c.fillStyle='#c8202a';c.beginPath();c.arc(tp.x+1.2,tp.y+1.4,1.1,0,7);c.fill();}});}}},
  cinderlizard:{rig:'emberdrake',k:.5,noWings:true,slim:{up:12,stride:7,lift:3,spine:[[-18,6.5,0],[-10,8,0],[-2,8.6,0],[6,8.4,.5],[13,7.6,1]],hips:[-11,9],hw:8,thigh:[4.6,4],shin:2.4},L:{body:'#4a2a22',dark:'#2a1410',light:'#6a4034',belly:'#8a5a44',mane:'#2a1410',eye:'#ffb030',horn:'#3a2018'},
    deco:A=>{if(!window.M3D_PLAIN)m3dShadow(A,34,12);const {up}=A,g=.6+.4*Math.sin(now*2.6);m3dDots(A,[[-12,6,up+3],[-6,7,up+5],[0,7,up+4],[6,6,up+3],[-9,-6,up+4],[3,-7,up+4]],`rgba(255,${130+g*70|0},40,${.6+g*.35})`,1.5);m3dRise(A,'rgba(70,60,56,',3,2);}}});


/* ================= small animals (v2.3.597) =================
     Field Vole, Thornrat, Relic Rat   a rodent's face: a short pointed nose with whiskers, round ears, a long bare tail
     Brook Otter                       long and low with a thick tapering tail
     Thistlehog                        a hedgehog: a round back of quills
     Moss Newt, Fire Newt, Salamander  low lizards on the drake's body without wings
     Duskfang Panther                  a cat's face and a long tail that curls up at the end */
// (v2.3.597) a panther: the lynx's face, short round ears without the tufts
function m3dPantherHead(H,A){m3dLynxHead(H,A);const {L,sideD}=A,hu=H.head[2];H.back=(c,group,limb,poly,OL)=>{for(const b of [-1,1])poly([[22,b*2.8,hu+4.6],[21.4,b*4.2,hu+9.4],[24.6,b*3.6,hu+5]],sideD(b)<0?L.dark:L.body,OL,1.2);};}
// a rodent's head on the dog's: round ears, no mane
function m3dRatHead(earIn){return (H,A)=>{m3dSharp(H,A);const {pt,L,sideD}=A,hu=H.head[2];
  // a shorter, finer head: the dog's muzzle swapped for a pointed little snout with a pink nose
  H.balls=H.balls.filter(q=>q[0]<26).map(q=>{const r=q.slice();r[3]*=.85;return r;});H.balls.push([27.4,0,hu-1.2,3.7],[30,0,hu-2,2.6,L.light,L.body,'#ffffff'],[32.2,0,hu-2.6,1.3,'#e89a9a','#c87a7a','#ffd0d0']);H.mouth=[31.6,0,hu-3.2];
  H.back=(c,group,limb,poly,OL)=>{for(const b of [-1,1]){const ring=[],inner=[];for(let i=0;i<10;i++){const t=i/10*6.283;ring.push([21.6+Math.cos(t)*2.3,b*(4.2+Math.cos(t)*1.5),hu+7.4+Math.sin(t)*3]);inner.push([21.8+Math.cos(t)*1.4,b*(4.3+Math.cos(t)*.9),hu+7.4+Math.sin(t)*1.9]);}
    poly(ring,sideD(b)<0?L.dark:L.body,OL,1.1);if(sideD(b)>-.2)poly(inner,earIn||'#e8a8a8',null,0);}};
  // beady black eyes and long whiskers
  H.face=(c,OL,hd)=>{for(const b of [-1,1]){const o=pt(25.4,b*2.7,hu+1.2);if(o.d<hd-.8)continue;c.fillStyle='#0e0a08';c.beginPath();c.ellipse(o.x,o.y,1.25,1.1,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(o.x-.4,o.y-.4,.4,0,7);c.fill();}
    c.strokeStyle='rgba(250,245,235,.8)';c.lineWidth=.45;for(const b of [-1,1]){if(sideD(b)<-.3)continue;for(const dz of [.5,-.3,-1.1]){const q=pt(30.6,b*1.4,hu-2.2),z=pt(31.8,b*7,hu-2.2+dz*2);c.beginPath();c.moveTo(q.x,q.y);c.lineTo(z.x,z.y);c.stroke();}}};};}
// a long tail drawn behind: thin and bare (a rat), thick and tapering (an otter), or curled up at the end (a cat)
function m3dTail(A,col,w0,w1,len,curl){const {add,pt,c,up,mv,ph,OL}=A;const px=Math.abs(pt(0,0,10).y-pt(0,0,0).y)/10,sw=mv?Math.sin(ph*1.3):Math.sin(now*1.1)*.6,P=[];
  for(let i=0;i<=8;i++){const t=i/8;P.push([-14-t*len,Math.sin(t*2.4+now*1.6)*t*3+sw*t*2,up+1-t*(curl?-t*6:5)+(curl?Math.max(0,t-.7)*curl:0)]);}
  add(pt(...P[3]).d-.3,()=>{const S=P.map(q=>pt(...q));c.lineCap='round';for(const [cc,ex] of [[OL,1.4],[col,0]])for(let i=0;i<8;i++){c.strokeStyle=cc;c.lineWidth=Math.max(.6,(w0+(w1-w0)*i/8)*px+ex);c.beginPath();c.moveTo(S[i].x,S[i].y);c.lineTo(S[i+1].x,S[i+1].y);c.stroke();}});}
const M3D_RODENT={up:13,spine:[[-14,7,0],[-7,8.4,0],[0,8.8,.3],[7,8.6,1],[12,8,1.5]],hips:[-10,9],hw:5,thigh:[5.6,4.6],shin:2.6};
Object.assign(MOB3D,{
  mossnewt:{rig:'emberdrake',headMod:H=>{H.back=()=>{};},k:0.8,noWings:true,noSpikes:true,tailHi:'rgba(220,240,120,.5)',slim:{up:9,stride:6,lift:2.6,spine:[[-18,6,0],[-10,7.4,0],[-2,8,0],[6,7.8,.5],[13,7,1]],hips:[-11,9],hw:7.6,thigh:[4.2,3.6],shin:2.2},
    L:{body:'#5aa03a',dark:'#3a7a26',light:'#8ac85a',belly:'#e8e070',mane:'#3a7a26',eye:'#ffe040',horn:'#3a7a26'},
    deco:A=>{if(!window.M3D_PLAIN)m3dShadow(A,30,10);const {up}=A;m3dDots(A,[[-12,5,up+2],[-6,6,up+3],[0,6,up+3],[6,5,up+2],[-9,-5,up+3],[3,-6,up+3]],'#2e6a1e',1.3);m3dLeaves(A,['#4a9a2e','#6ab84a']);}},
  firenewt:{rig:'emberdrake',headMod:H=>{H.back=()=>{};},k:0.75,noWings:true,noSpikes:true,tailHi:'rgba(255,210,80,.7)',slim:{up:9,stride:6,lift:2.6,spine:[[-18,6,0],[-10,7.4,0],[-2,8,0],[6,7.8,.5],[13,7,1]],hips:[-11,9],hw:7.6,thigh:[4.2,3.6],shin:2.2},
    L:{body:'#e86a2a',dark:'#b04018',light:'#ff9a50',belly:'#ffd070',mane:'#b04018',eye:'#2a0a04',horn:'#b04018'},
    deco:A=>{if(!window.M3D_PLAIN)m3dShadow(A,30,10);const {up}=A,g=.6+.4*Math.sin(now*3);m3dDots(A,[[-12,5,up+2],[-6,6,up+3],[0,6,up+3],[6,5,up+2],[-9,-5,up+3],[3,-6,up+3]],'#5a1a08',1.2);m3dRise(A,`rgba(255,${150+g*60|0},60,`,3,1.6);}},
  salamander:{rig:'emberdrake',headMod:H=>{H.back=()=>{};},k:.6,noWings:true,tailHi:'rgba(255,150,50,.6)',slim:{up:11,stride:7,lift:3,spine:[[-18,6.5,0],[-10,8,0],[-2,8.6,0],[6,8.4,.5],[13,7.6,1]],hips:[-11,9],hw:8,thigh:[4.6,4],shin:2.4},
    L:{body:'#5a5048',dark:'#3a322c',light:'#7a6e64',belly:'#e8c890',mane:'#e88a2a',eye:'#ffb030',horn:'#e88a2a'},
    deco:A=>{if(!window.M3D_PLAIN)m3dShadow(A,36,12);const {up}=A;m3dDots(A,[[-12,6,up+3],[-6,7,up+5],[0,7,up+4],[6,6,up+3],[-9,-6,up+4],[3,-7,up+4],[-3,-7,up+4]],'#f0a030',1.7);}},
  duskpanther:{rig:'greylupe',headMod:m3dPantherHead,noTail:true,k:.6,L:{body:'#3a2e52',dark:'#241c36',light:'#5a4a7a',belly:'#4a3e64',mane:'#2e2444',eye:'#c8f060'},run:.85,
    slim:{up:24,spine:[[-15,7.4,0],[-8,8,0],[0,8,.3],[7,8.6,1],[12,8.6,1.5]],hips:[-12,10],hw:4.8,thigh:[6.2,5.2],shin:2.9},
    deco:A=>{if(!window.M3D_PLAIN){m3dShadow(A,28,11);m3dCoat(A,{saddle:'#2a2040',fleck:'#5a4a7e'});}m3dTail(A,'#3a2e52',3,1.8,24,14);}}});

/* ================= the third batch (v2.3.589) =================
     Glassfang Lynx  an ice-pale lynx: a short cat's face with slit eyes, black ear tufts, a cheek ruff, a bobbed tail
                     and glassy ice crystals along its back
     Fen Lurker      a low swamp crocodile on the drake's body (no wings): a long flat jaw lined with teeth, eyes on top
                     of its head, rows of ridged scutes, rings on the water round it
     Reef Stalker    a reef shark walking on legs: a tall back fin, a pale belly line, gill slits and a toothy grin */
function m3dLynxHead(H,{pt,L,sideD,up,mv,ph}){const hu=H.head[2];H.balls=H.balls.filter(b=>b[0]<26);H.balls.push([28.2,0,hu-1.6,4.6,L.light,L.body,'#ffffff'],[30.6,0,hu-2.4,3,L.light,L.body,'#ffffff']);H.mouth=[31,0,hu-3.4];
  H.back=(c,group,limb,poly,OL)=>{for(const b of [-1,1]){const fl=m3Flick(b),al=m3dNow&&m3dNow.alert?1:0,tip=[21.5-fl*2,b*(4+fl),hu+13+al];poly([[21.5,b*3.2,hu+5],tip,[24.8,b*3.8,hu+5.5]],sideD(b)<0?L.dark:L.body,OL,1.3);
    const t=pt(...tip),t2=pt(tip[0]-.3,tip[1],tip[2]+4.5);c.strokeStyle='#141418';c.lineWidth=1.3;c.beginPath();c.moveTo(t.x,t.y);c.lineTo(t2.x,t2.y);c.stroke();}};
  H.face=(c,OL,hd)=>{for(const b of [3.2,-3.2]){const o=pt(26.6,b,hu+1.4);if(o.d<hd-.8)continue;c.fillStyle=OL;c.beginPath();c.ellipse(o.x,o.y,2,1.5,0,0,7);c.fill();c.fillStyle=L.eye;c.beginPath();c.ellipse(o.x,o.y,1.6,1.15,0,0,7);c.fill();c.fillStyle='#0a0a10';c.beginPath();c.ellipse(o.x,o.y,.35,1,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(o.x-.5,o.y-.4,.35,0,7);c.fill();}
    for(const b of [1,-1]){if(sideD(b)<-.2)continue;// cheek ruff
      for(const z of [-1,-3.4]){const a=pt(25,b*3.8,hu+z),t=pt(22.6,b*5.6,hu+z-1.8);c.fillStyle=L.light;c.strokeStyle=OL;c.lineWidth=.6;c.beginPath();c.moveTo(a.x,a.y-1);c.lineTo(t.x,t.y);c.lineTo(a.x,a.y+1);c.closePath();c.fill();c.stroke();}
      c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=.45;for(const z of [-2,-2.8]){const a=pt(30,b*2,hu+z),e=pt(27,b*6.4,hu+z+.5);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(e.x,e.y);c.stroke();}}
    const n=pt(32.2,0,hu-2.2);c.fillStyle='#c87a8a';c.beginPath();c.moveTo(n.x-1.3,n.y-.7);c.lineTo(n.x+1.3,n.y-.7);c.lineTo(n.x,n.y+.9);c.closePath();c.fill();};}
function m3dCrocHead(H,{pt,L,sideD,up}){const hu=H.head[2]-7;H.neck=[16,up+3];H.head=[25,0,hu];H.mouth=[40,0,hu-2];
  H.balls=[[16,0,up+3,7.2],[20.5,0,up+3.4,6.6],[25,0,hu,6],[29.5,0,hu-.8,4.6],[33.5,0,hu-1.2,3.8],[37.2,0,hu-1.4,3.2],[40.4,0,hu-1.6,2.7]];
  H.back=()=>{};
  H.face=(c,OL,hd)=>{for(const b of [2.4,-2.4]){const o=pt(25.5,b,hu+4.6);c.fillStyle=L.body;c.strokeStyle=OL;c.lineWidth=.9;c.beginPath();c.arc(o.x,o.y,1.9,0,7);c.fill();c.stroke();c.fillStyle=L.eye;c.beginPath();c.ellipse(o.x,o.y-.2,1.2,.9,0,0,7);c.fill();c.fillStyle='#0a0a08';c.beginPath();c.ellipse(o.x,o.y-.2,.3,.85,0,0,7);c.fill();}
    for(const b of [1,-1]){if(sideD(b)<-.2)continue;const pts=[];for(let i=0;i<=8;i++){const a=27+i*1.7;pts.push(pt(a,b*(3.2-i*.15),hu-3.2+i*.05));}c.strokeStyle=OL;c.lineWidth=1;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.stroke();
      c.fillStyle='#f4ecd8';for(let i=1;i<8;i+=1){const q=pts[i],u=(i%2?1:-1);c.beginPath();c.moveTo(q.x-.6,q.y);c.lineTo(q.x,q.y+u*1.4);c.lineTo(q.x+.6,q.y);c.closePath();c.fill();}}
    const n=pt(41.6,0,hu-.4);c.fillStyle='#1a2010';for(const sd of [-1,1]){c.beginPath();c.arc(n.x+sd*.8,n.y,.45,0,7);c.fill();}};}
function m3dSharkHead(H,{pt,L,sideD,up}){const hu=H.head[2]-3;H.neck=[16,up+5];H.head=[26,0,hu];H.mouth=[34,0,hu-3];
  H.balls=[[16,0,up+5,7.8],[21,0,up+6.4,7.4],[26,0,hu,6.6],[30.4,0,hu-.4,5],[33.8,0,hu-.4,3.4],[36,0,hu-.2,2]];
  H.back=()=>{};
  H.face=(c,OL,hd)=>{for(const b of [1,-1]){if(sideD(b)<-.2)continue;
      // the pale belly line, the toothy grin, the gill slits and a small black eye
      const bl=[pt(17,b*5.4,up+2),pt(24,b*4.6,hu-3.8),pt(33.4,b*1.8,hu-2.6)];c.strokeStyle='#e8f0f4';c.lineWidth=2.4;c.beginPath();c.moveTo(bl[0].x,bl[0].y);c.quadraticCurveTo(bl[1].x,bl[1].y,bl[2].x,bl[2].y);c.stroke();
      const mp=[];for(let i=0;i<=7;i++){const a=26+i*1.3;mp.push(pt(a,b*(4-i*.3),hu-2.6+Math.sin(i/7*Math.PI)*-.8));}c.strokeStyle=OL;c.lineWidth=1.1;c.beginPath();mp.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.stroke();
      c.fillStyle='#ffffff';for(let i=1;i<7;i++){const q=mp[i];c.beginPath();c.moveTo(q.x-.55,q.y);c.lineTo(q.x,q.y-1.3);c.lineTo(q.x+.55,q.y);c.closePath();c.fill();c.beginPath();c.moveTo(q.x-.55,q.y);c.lineTo(q.x,q.y+1.2);c.lineTo(q.x+.55,q.y);c.closePath();c.fill();}
      c.strokeStyle='rgba(20,30,40,.7)';c.lineWidth=.8;for(const a of [20,21.6,23.2]){const g0=pt(a,b*6,hu+1.5),g1=pt(a-.6,b*6,hu-2.5);c.beginPath();c.moveTo(g0.x,g0.y);c.lineTo(g1.x,g1.y);c.stroke();}
      const e=pt(29,b*3.4,hu+1.6);c.fillStyle='#0a0a10';c.beginPath();c.arc(e.x,e.y,1,0,7);c.fill();c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(e.x-.3,e.y-.3,.3,0,7);c.fill();}};}
Object.assign(MOB3D,{
  glasslynx:{rig:'greylupe',headMod:m3dLynxHead,noTail:true,k:.62,L:{body:'#bfe0f0',dark:'#86aec4',light:'#eef8ff',belly:'#f6fcff',mane:'#a8cce0',eye:'#5ad0ff'},
    slim:{up:25,spine:[[-14,7.2,0],[-7,7.8,0],[0,8,.3],[7,8.4,1],[12,8.4,1.5]],hips:[-11,10],hw:4.8,thigh:[6,5.2],shin:2.9},
    deco:m3dDog({saddle:'#86aec4',belly:'#ffffff',fleck:'#6a92aa',ruff:'#ffffff'},A=>{const {add,pt,c,up,mv,ph,OL,topAt}=A;
      // a bobbed tail with a black tip
      const sw=mv?Math.sin(ph*1.5)*1.2:Math.sin(now*2)*.6,q0=pt(-14,0,up+3),q1=pt(-18.5,sw,up+4.5);add(q0.d-.2,()=>{for(const [cc,w] of [[OL,6],['#bfe0f0',4]]){c.strokeStyle=cc;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(q0.x,q0.y);c.lineTo(q1.x,q1.y);c.stroke();}c.fillStyle='#141418';c.beginPath();c.arc(q1.x,q1.y,1.9,0,7);c.fill();});
      // glassy ice crystals along the back
      for(const [a,h] of [[-10,4],[-6,6],[-2,5],[2,6.5],[6,4.5]]){const o=pt(a,0,topAt(a)-.5),t=pt(a-.8,0,topAt(a)+h);add(o.d+.04,()=>{c.fillStyle='rgba(220,245,255,.9)';c.strokeStyle='#4a8ab0';c.lineWidth=.7;c.beginPath();c.moveTo(o.x-1.8,o.y);c.lineTo(t.x,t.y);c.lineTo(o.x+1.8,o.y);c.closePath();c.fill();c.stroke();c.strokeStyle='rgba(255,255,255,.9)';c.beginPath();c.moveTo(o.x-.4,o.y-.5);c.lineTo(t.x-.2,t.y+1.5);c.stroke();});}})},
  fenlurker:{rig:'emberdrake',k:.55,noWings:true,tailHi:'rgba(120,150,100,.5)',headMod:m3dCrocHead,L:{body:'#3f5a3a',dark:'#243a22',light:'#5a7a50',belly:'#9aa878',mane:'#243a22',eye:'#e8d040',horn:'#243a22'},
    slim:{up:11,stride:7,lift:3,spine:[[-20,6.6,0],[-12,8.4,0],[-3,9,0],[6,8.6,.4],[13,7.6,.8]],hips:[-12,9.5],hw:8.5,thigh:[4.8,4.2],shin:2.4},
    deco:A=>{if(!window.M3D_PLAIN)m3dShadow(A,36,12);const {add,pt,c,topAt,mv,up,OL}=A;
      // ridged scutes in two rows along the back
      for(let a=-17;a<=10;a+=3)for(const b of [-1.8,1.8]){const o=pt(a,b,topAt(a)-.6),t=pt(a-.5,b,topAt(a)+1.8);add(o.d+.04,()=>{c.fillStyle='#2a3e26';c.strokeStyle=OL;c.lineWidth=.6;c.beginPath();c.moveTo(o.x-1.3,o.y);c.lineTo(t.x,t.y);c.lineTo(o.x+1.3,o.y);c.closePath();c.fill();c.stroke();});}
      // rings on the water round it
      add(-8999,()=>{const o=pt(0,0,0);for(let i=0;i<2;i++){const u=(now*(mv?.9:.45)+i*.5)%1;c.strokeStyle=`rgba(200,230,210,${((1-u)*.45).toFixed(3)})`;c.lineWidth=1;c.beginPath();c.ellipse(o.x,o.y+1,22+u*18,7+u*6,0,0,7);c.stroke();}});}},
  reefstalker:{rig:'emberdrake',k:.6,noWings:true,noSpikes:true,tailHi:'rgba(220,235,245,.55)',headMod:m3dSharkHead,L:{body:'#3a6a8a',dark:'#22465e',light:'#5a8aaa',belly:'#d8e8f0',mane:'#22465e',eye:'#0a0a10',horn:'#22465e'},legs:['#3a6a8a','#22465e'],
    slim:{up:19,stride:9,lift:5,spine:[[-18,7,0],[-10,9.4,0],[-2,10.4,.3],[6,10.4,.8],[13,9.6,1.2]],hips:[-11,9.5],hw:6,thigh:[5.4,4.8],shin:3},
    deco:A=>{if(!window.M3D_PLAIN){m3dShadow(A,32,13);m3dCoat(A,{belly:'#e8f0f4',saddle:'#22465e'});}const {add,pt,c,topAt,poly,OL}=A;
      // the tall back fin
      const top=topAt(-1);add(pt(-1,0,top).d+.05,()=>{poly([[3,0,top-1],[-3.5,0,top+12],[-6.5,0,top+11],[-7,0,top-1]],'#2e5a78',OL,1.2);const a=pt(1.5,0,top),b=pt(-4,0,top+10);c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=1;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();});
      // the crescent tail fin at the end of the tail (on the drake body's own tail line, swaying with it)
      {const {mv,ph,up}=A,tw=mv?ph*1.5:now*2,e=[-51,Math.sin(tw-8*.6)*7,up+2-9];add(pt(-21,0,up).d-.15,()=>{poly([[e[0]+4,e[1],e[2]],[e[0]-7,e[1]*1.1,e[2]+13],[e[0]-3,e[1],e[2]],[e[0]-7,e[1]*1.1,e[2]-9]],'#2e5a78',OL,1.2);});}}}});


/* ================= bugs (v2.3.590, user: "ok, any") =================
   The beetles, the mantis and the scorpion use the boss bugs' 3D bodies (js/beast3d.js), plain: no crown, no glow, no
   boss dust, a smaller horn where there is one. Each keeps what made its drawing its own:
     Mossbug         a green beetle with a mossy back, little white flowers and a sprout
     Dune Scarab     a blue jewel beetle with a gold seam and a short horn
     Glacier Beetle  an ice-pale beetle with ice crystals standing up on its back
     Scree Beetle    a grey beetle carrying a heap of stones on its back
     Amber Beetle    an orange beetle with black spots
     Crop Weevil     a brown weevil with a long snout and feelers
     Grave Crawler   a dark beetle with a pale skull mark on its back
     Bog Mantis      a light green mantis, folded blades, no glow
     Red Scorpion    a red-orange scorpion with a dark sting (no green glow) */
const M3B_LEGS=[[6,4.4,4.4,5.5,4,6.2],[1,5,4.4,6.5,0,6.6],[-5,5,4.4,6,-4,6.2]];
// a point on top of the beetle's shell (centre [-4,0,8], half-sizes 11.5, 8.6, 6.2)
const M3B_Z=5.4,M3B_SH=4.4;const m3bTop=(a,b)=>{const u=(a+4)/11.5,v=b/8.6,w=Math.max(0,1-u*u-v*v);return M3B_Z+M3B_SH*Math.sqrt(w);};
const M3B_SPIDER=[[3.4,2.2,6.5,8.5,6,10],[2.8,2.6,6.5,10,2,10.6],[2.2,2.6,6.5,10,-2.4,10.6],[1.4,2.2,6.5,9,-6.5,10]]; // (v2.3.591) high knees
const M3B_CRAB=[[2.6,7,4.4,4.6,2.6,5.6],[.8,7.6,4.4,5.4,.6,6],[-1,7.6,4.4,5.4,-1.4,6],[-2.8,7,4.4,4.6,-3.4,5.4]];
// (v2.3.607) a plain small robed ghost on the robed body
const m3Robe=(L,o)=>Object.assign({robe:[[0,7],[5,5.8],[10,4.4],[15,4],[18,4.4]],plain:true,k:1.25,OL:'#120e14',hr:2.8,bell:3.6,L},o);
const m3bBug=(kind,L,o)=>Object.assign({bug:true,yeti:true,plain:true,kind,OL:'#141008',len:kind==='scorpion'?18:kind==='mantis'?16:17,
  legs:kind==='scorpion'?[[5,4.4,5.5,6,4,8],[2,5,5.5,7,1.5,8.4],[-1.5,5,5.5,7,-1.5,8.4],[-5,4.6,5.5,6.4,-4.5,8]]:kind==='mantis'?[[0,1.6,9,6,3,14],[-4,1.8,9,7,-5,13.5]]:M3B_LEGS,
  legW:kind==='mantis'?1.1:kind==='scorpion'?1.4:1.5,L},kind==='beetle'?{z:M3B_Z,sh:M3B_SH}:{},o||{});
Object.assign(MOB3D,{
  mossbug:m3bBug('beetle',{body:'#4e6e2a',dark:'#34501c',trim:'#8aa84a',leg:'#2a3a14'},{k:1.05,horn:false,deco:G=>{const {c,pt,add}=G;
    for(const [a,b,r] of [[-9,2,2.6],[-5,-3,2.8],[-1,2.4,2.4],[-6,0,2.2],[2,-1,2]])G.ball([a,b,m3bTop(a,b)+.4],r,'#5a8a2e',{dz:.2,lw:.7});
    for(const [a,b] of [[-8,-1],[-3,3],[0,-2.4],[-10,3]])G.on([a,b,m3bTop(a,b)+2],[0,0,1],o=>{c.fillStyle='#fff';for(let i=0;i<5;i++){const t=i/5*6.283;c.beginPath();c.arc(o.x+Math.cos(t)*1.1*G.Z,o.y+Math.sin(t)*.7*G.Z,.6*G.Z,0,7);c.fill();}c.fillStyle='#ffd040';c.beginPath();c.arc(o.x,o.y,.5*G.Z,0,7);c.fill();},.5);
    G.tube([-4,0,m3bTop(-4,0)+1],[-4.5,0,m3bTop(-4,0)+5],.7,.5,'#4a8a2a',{dz:.6});for(const sd of [-1,1])G.tube([-4.5,0,m3bTop(-4,0)+4.6],[-4.5+sd*2,sd*1.6,m3bTop(-4,0)+6.2],.9,.3,'#6ab84a',{dz:.7});}}),
  scarab:m3bBug('beetle',{body:'#2a5a7a',dark:'#1e3e56',trim:'#d8b050',leg:'#1a2e40'},{k:1.15}),
  glacierbeetle:m3bBug('beetle',{body:'#b8d8ee',dark:'#7aa0bc',trim:'#e8f6ff',leg:'#4a6a84'},{k:1.15,horn:false,deco:G=>{const {c,pt,add}=G;
    for(const [a,b,h] of [[-9,0,7],[-6,3,6],[-6,-3,6],[-2,0,8],[1,2.6,5],[1,-2.6,5],[-12,2,4.5]]){const base=[a,b,m3bTop(a,b)-.6],tip=[a-1,b*1.15,m3bTop(a,b)+h];
      add((pt(...base).d+pt(...tip).d)/2+.3,()=>{const o=pt(...base),t=pt(...tip),w=1.6*G.Z;c.fillStyle='rgba(225,245,255,.92)';c.strokeStyle='#4a8ab0';c.lineWidth=.7;c.beginPath();c.moveTo(o.x-w,o.y);c.lineTo(t.x,t.y);c.lineTo(o.x+w,o.y);c.closePath();c.fill();c.stroke();c.strokeStyle='#fff';c.beginPath();c.moveTo(o.x-w*.3,o.y-1);c.lineTo(t.x-.3,t.y+2);c.stroke();});}}}),
  screebeetle:m3bBug('beetle',{body:'#6a6458',dark:'#4a443a',trim:'#8a8478',leg:'#2a2620'},{k:1.08,horn:false,deco:G=>{
    for(const [a,b,r,col] of [[-8,2,2.8,'#8a8478'],[-6,-2.6,3,'#9a948a'],[-3,1,3.2,'#7a7468'],[-10,-1,2.4,'#a8a296'],[-4,-0.5,2.4,'#8e887c'],[-1,-2,2.2,'#a09a8e']])G.ball([a,b,m3bTop(a,b)+r*.6],r,col,{dz:.3,lw:.8});}}),
  amberbeetle:m3bBug('beetle',{body:'#e0a030',dark:'#2a1a0a',trim:'#f4c860',leg:'#2a1a0a'},{k:1.08,horn:false,deco:G=>{const {c}=G;
    for(const [a,b] of [[-9,3],[-9,-3],[-4,4.6],[-4,-4.6],[-5,0],[0,3.2],[0,-3.2],[-12,0]])G.on([a,b,m3bTop(a,b)],[0,b*.08,1],o=>{c.fillStyle='#1a0e04';c.beginPath();c.ellipse(o.x,o.y,1.3*G.Z,.9*G.Z,0,0,7);c.fill();},.3);}}),
  cropweevil:m3bBug('beetle',{body:'#a8803a',dark:'#7a5a24',trim:'#c8a058',leg:'#4a3416'},{k:1.05,horn:false,deco:G=>{
    G.tube([13,0,4],[19.5,0,2],1.6,1,'#7a5a24',{dz:.8});for(const sd of [-1,1]){G.tube([16.5,sd*.8,3.2],[18,sd*3.4,5.8],.5,.3,'#4a3416',{dz:.9,lw:.6});G.ball([18,sd*3.4,5.8],.6,'#4a3416',{dz:.95,lw:.5});}}}),
  gravecrawler:m3bBug('beetle',{body:'#3a2e26',dark:'#241a14',trim:'#5a4a3e',leg:'#1a1210'},{k:1.1,horn:false,deco:G=>{const {c}=G;
    G.on([-4,0,m3bTop(-4,0)],[0,0,1],o=>{const z=G.Z;c.fillStyle='#e8e0cc';c.beginPath();c.arc(o.x,o.y-.6*z,2.4*z,0,7);c.fill();c.fillRect(o.x-1.4*z,o.y+.8*z,2.8*z,1.5*z);c.fillStyle='#1a1210';for(const sd of [-1,1]){c.beginPath();c.arc(o.x+sd*.9*z,o.y-.6*z,.7*z,0,7);c.fill();}c.fillRect(o.x-.2*z,o.y+.8*z,.4*z,1.4*z);},.5);}}),
  bogmantis:m3bBug('mantis',{body:'#7ab85a',dark:'#4e8a36',leg:'#5a9a3e'},{k:1.2}),
  webspinner:m3bBug('spider',{body:'#4a3a5a',dark:'#2e2238',trim:'#6a5a7a',leg:'#5a4a6c'},{k:1.35,len:15,ab:1.15,mark:'#d8283a',eye:'#ff4a5a',legs:M3B_SPIDER,legW:.75,legLw:.5,deco:G=>{const {c,pt,add,mv}=G;
    if(!mv)add(pt(-5.5,0,40).d-50,()=>{const a=pt(-11,0,7),b=pt(-11+Math.sin(now*.9)*1.5,0,46);c.save();c.globalAlpha=B3.ga*.55;c.strokeStyle='#e8e8f4';c.lineWidth=.8;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();c.restore();});}}),
  crystalmite:m3bBug('spider',{body:'#5a6a84',dark:'#3a4660',leg:'#6a7894'},{k:1.15,len:13,ab:.9,eye:'#8ae0ff',legs:M3B_SPIDER,legW:.7,legLw:.5,deco:G=>{const {c,pt,add}=G;
    for(const [a,b,h,l] of [[-5,0,6,9],[-3.5,2.2,5.5,7],[-3.5,-2.2,5.5,7],[-7,1.6,5,6],[-7,-1.8,5,5.5],[-2,0,5.4,6]]){const base=[a,b,h],tip=[a-.8,b*1.5,h+l];
      add((pt(...base).d+pt(...tip).d)/2+.4,()=>{const o=pt(...base),t=pt(...tip),w=1.3*G.Z;c.fillStyle='rgba(200,235,255,.9)';c.strokeStyle='#3a7aa8';c.lineWidth=.7;c.beginPath();c.moveTo(o.x-w,o.y);c.lineTo(t.x,t.y);c.lineTo(o.x+w,o.y);c.closePath();c.fill();c.stroke();c.strokeStyle='#fff';c.beginPath();c.moveTo(o.x-w*.3,o.y-1);c.lineTo(t.x-.3,t.y+2);c.stroke();});}}}),
  stonecrab:m3bBug('crab',{body:'#8a8478',dark:'#5e5a50',trim:'#a8a296',claw:'#9a9488',tip:'#3a3630',leg:'#8a8478'},{k:1.25,len:15,side:true,w:1.05,legs:M3B_CRAB,legW:.95,legLw:.55,deco:G=>{
    for(const [a,b,r,col] of [[-1,-3,2,'#9a948a'],[1,2.6,1.8,'#7a7468'],[-2.6,1.4,1.6,'#a8a296'],[.6,-.4,1.4,'#8e887c']])G.ball([a,b,5+3.2*Math.sqrt(Math.max(0,1-(a/6.7)**2-(b/9.4)**2))+r*.4],r,col,{dz:.3,lw:.7});
    G.on([-1.2,4.2,7.4],[0,.2,1],o=>{G.c.fillStyle='#7ac8e8';G.c.beginPath();G.c.moveTo(o.x,o.y-1.8*G.Z);G.c.lineTo(o.x+.8*G.Z,o.y);G.c.lineTo(o.x,o.y+.6*G.Z);G.c.lineTo(o.x-.8*G.Z,o.y);G.c.fill();},.5);}}),
  tidecrab:m3bBug('crab',{body:'#d8503a',dark:'#a83a28',trim:'#f08a6a',claw:'#e05a40',tip:'#2a1a14',leg:'#d0503a'},{k:.95,len:12,side:true,bigClaw:true,bubbles:true,legs:M3B_CRAB,legW:.85,legLw:.5}),
  basaltcrawler:m3bBug('worm',{body:'#5a4a42',alt:'#4a3c36',dark:'#2e2420',head:'#6a2e1e',trim:'#f0c040',leg:'#3a2c26'},{k:1.05,len:20,legs:[],segs:9,sp:4,r:3.3,legW:.6,stripe:true,spikes:true,feel:5,eye:'#ff7a2a',smoke:'rgba(120,110,100,.5)'}),
  glowworm:m3bBug('worm',{body:'#9ae07a',alt:'#84d066',dark:'#5aa048',head:'#6ab850',leg:'#4a8a3a'},{k:1.3,len:14,legs:[],segs:6,sp:3.8,r:4,inch:true,legW:0,feel:2,knob:'#e8ff9a',glow:'rgba(220,255,120,.9)'}),
  puffcap:m3bBug('shroom',{cap:'#e88ab0',dot:'#f8d0e4',stem:'#f4e8dc'},{k:2.3,len:9,legs:[],legW:0,puff:4.6,blush:true,spore:'rgba(230,240,150,.85)'}),
  mushcap:m3bBug('shroom',{cap:'#d8402e',dot:'#fff4ec',stem:'#f0e4d0',gill:'#d8c8b0'},{k:1.8,len:10,legs:[],legW:0,stem:{r:3.4,h:8},cap:{r:8.6,h:3.4,shape:'dome'}}),
  shriekcap:m3bBug('shroom',{cap:'#e0c050',stem:'#efe4c8',gill:'#c8b070'},{k:1.75,len:8,legs:[],legW:0,shriek:true,stem:{r:2.8,h:6.4},cap:{r:5.6,h:9,shape:'cone'}}),
  gloomcap:m3bBug('shroom',{cap:'#5a2e8a',dot:'#8a68b8',stem:'#e4dcf0',gill:'#b8a8d0'},{k:1.8,len:11,legs:[],legW:0,sad:true,stem:{r:3.4,h:8},cap:{r:9.2,h:3.8,shape:'flat'},drip:'rgba(200,170,255,.9)',spore:'rgba(200,170,255,.7)'}),
  rotcap:m3bBug('shroom',{cap:'#7a7a30',dot:'#4e4a1e',stem:'#c8c4a0',gill:'#8a8460'},{k:1.85,len:11,legs:[],legW:0,sad:true,stem:{r:3.4,h:7.4},cap:{r:9.6,h:3.2,shape:'flat'},spore:'rgba(170,180,90,.7)'}),
  sproutling:m3bBug('blob',{body:'#8ad050',spot:'#a8e070',leaf:'#6ac040',leaf2:'#4a9a30'},{k:2.1,len:9,legs:[],legW:0,move:'hop',r:4.8,h:8.6,gloss:true,blush:true,sprout:true}),
  dewdrop:m3bBug('blob',{body:'#5aaee8'},{k:2.1,len:9,legs:[],legW:0,move:'hop',form:'drop',r:4.6,h:10.5,alpha:.9,gloss:true,faceH:.3}),
  mudpuddle:m3bBug('blob',{body:'#4a2c16',spot:'#3a200e',spot2:'#1e1006'},{k:2.1,len:11,legs:[],legW:0,move:'ooze',form:'dome',r:6,h:6,twig:true,specks:true,drips:true,faceH:.5}),
  thornling:m3bBug('blob',{body:'#1e3012',trim:'#4a7a2a',leaf:'#5aa03a'},{k:2.1,len:10,legs:[],legW:0,move:'roll',r:4.8,h:9.4,thorns:true}),
  cactoid:m3bBug('cactus',{body:'#4e8a3a',dark:'#3e7430'},{k:1.7,len:9,legs:[],legW:0,r:4.6,h:14.5,flower:'#f48ac0'}),
  snowhulk:m3bBug('snowman',{body:'#eef4fa',dark:'#d0dce8',scarf:'#d83a3a',hat:'#3a6aba'},{k:1.25,len:16,legs:[],legW:0,r:7}),
  bogling:m3bBug('frog',{body:'#4a6626',dark:'#33481a',belly:'#bcbc84'},{k:2.0,len:14,legs:[],legW:0,r:6.2,pad:true}),
  // (v2.3.596) more of the small kinds on bodies they share
  pebblecrab:m3bBug('crab',{body:'#8a9aaa',dark:'#5e6e7e',claw:'#9aaab8',tip:'#2a3440',leg:'#7a8a9a'},{k:.75,len:11,side:true,legs:M3B_CRAB,legW:.8,legLw:.5,deco:G=>{for(const [a,b,r] of [[-1,-2,1.2],[1,2,1.1],[-.4,.6,1]])G.ball([a,b,8],r,'#c8ccd0',{dz:.3,lw:.6});}}),
  abysscrab:m3bBug('crab',{body:'#4a3a7a',dark:'#2e2450',claw:'#5a4a8e',tip:'#1a1430',leg:'#3e3068'},{k:1.15,len:15,side:true,w:.85,legs:[[2.6,6,4.4,9,3.2,11],[.8,6.4,4.4,10.5,.8,12],[-1,6.4,4.4,10.5,-1.6,12],[-2.8,6,4.4,9,-4,11]],legW:.9,legLw:.5,bubbles:true,
    deco:G=>{const {c,add,pt}=G;for(const [a,b] of [[-1,-2.6],[1.2,1.8],[-2.4,1],[.4,-.4]])G.on([a,b,8],[0,0,1],o=>{B3.glow(c,o,1.6*G.Z,'rgba(120,230,255,.9)',.8);},.3);}}),
  ashcrawler:m3bBug('beetle',{body:'#8a7e78',dark:'#5e5450',trim:'#b0a49c',leg:'#4a403c'},{k:.78,horn:false,deco:G=>{const {c}=G;for(let k=0;k<6;k++){const a=-13+k*3.2;G.on([a,0,m3bTop(a,0)],[0,0,1],o=>{c.strokeStyle='rgba(50,40,36,.7)';c.lineWidth=.8;c.beginPath();c.moveTo(o.x-3.4*G.Z,o.y+.6*G.Z);c.quadraticCurveTo(o.x,o.y-.6*G.Z,o.x+3.4*G.Z,o.y+.6*G.Z);c.stroke();},.2);}}}),
  rustmite:m3bBug('beetle',{body:'#b8603a',dark:'#7a3a20',trim:'#d88a5a',leg:'#5a2c16'},{k:.75,horn:false,deco:G=>{const {c}=G;for(const [a,b] of [[-8,2],[-5,-3],[-2,1],[-10,-1]])G.on([a,b,m3bTop(a,b)],[0,b*.08,1],o=>{c.fillStyle='rgba(90,40,20,.8)';c.beginPath();c.arc(o.x,o.y,.9*G.Z,0,7);c.fill();},.3);}}),
  inkcrawler:m3bBug('spider',{body:'#4a3480',dark:'#33245c',leg:'#5a44a0'},{k:.95,len:12,ab:1.1,eye:'#ffb040',legs:[[2,2,5.5,5,5,6],[1.2,2.4,5.5,6,1.5,6.4],[.4,2.4,5.5,6,-2,6.4],[-.4,2,5.5,5,-5,6]],legW:1.2,legLw:.5}),
  duskweaver:m3bBug('spider',{body:'#3e2e5a',dark:'#2a1e40',trim:'#6a5a8a',leg:'#4e3e70'},{k:.95,len:15,ab:1.05,eye:'#c08aff',legs:M3B_SPIDER,legW:.75,legLw:.5,band:true,deco:G=>{const {c,pt,add,mv}=G;
    if(!mv)add(pt(-5.5,0,40).d-50,()=>{const a=pt(-11,0,7),b=pt(-11+Math.sin(now*.9)*1.5,0,46);c.save();c.globalAlpha=B3.ga*.5;c.strokeStyle='#e0d8f4';c.lineWidth=.8;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();c.restore();});}}),
  tombweaver:m3bBug('spider',{body:'#3a302c',dark:'#241c18',leg:'#4a3e38'},{k:1.0,len:15,ab:1.1,eye:'#ff5a3a',legs:M3B_SPIDER,legW:.75,legLw:.5,deco:G=>{const {c}=G;
    G.on([-5.4,0,13.2],[0,.2,1],o=>{const z=G.Z;c.fillStyle='#e8e0cc';c.beginPath();c.arc(o.x,o.y-.6*z,2.2*z,0,7);c.fill();c.fillRect(o.x-1.3*z,o.y+.7*z,2.6*z,1.4*z);c.fillStyle='#241c18';for(const sd of [-1,1]){c.beginPath();c.arc(o.x+sd*.85*z,o.y-.6*z,.65*z,0,7);c.fill();}c.fillRect(o.x-.2*z,o.y+.7*z,.4*z,1.3*z);},.3);}}),
  reedfrog:m3bBug('frog',{body:'#5aa05a',dark:'#3a7a3e',belly:'#e0eccc'},{k:1.35,len:11,legs:[],legW:0,r:5.6}),
  cidertoad:m3bBug('frog',{body:'#b8803a',dark:'#8a5a24',belly:'#ecd8a8'},{k:1.2,len:12,legs:[],legW:0,r:6.2,deco:G=>g3Motes(G,[0,0,8],4,'rgba(240,220,150,.8)',.7,10,8,.35)}),
  jadetoad:m3bBug('frog',{body:'#3a9a7a',dark:'#26705a',belly:'#c8e8c8'},{k:1.5,len:16,legs:[],legW:0,r:6.4}),
  tidepoolslime:m3bBug('blob',{body:'#6ab8d8',spot:'#8ad0e8'},{k:1.7,len:12,legs:[],legW:0,move:'ooze',form:'dome',r:6,h:6,alpha:.88,gloss:true,faceH:.45,deco:G=>{const {c}=G;
    for(const [a,b,col] of [[2,-2.6,'#f4a0a0'],[-1.5,2.4,'#f8e0b0'],[-3,-1,'#f0c8e8']])G.on([a,b,4.6],[a*.1,b*.1,1],o=>{c.fillStyle=col;c.beginPath();c.moveTo(o.x-1.2*G.Z,o.y+.4*G.Z);c.quadraticCurveTo(o.x,o.y-1.4*G.Z,o.x+1.2*G.Z,o.y+.4*G.Z);c.closePath();c.fill();c.strokeStyle='rgba(120,60,60,.6)';c.lineWidth=.5;c.stroke();},.4);}}),
  // (v2.3.598) the small furry ones on a round body of their own (user: "why it look ugly, please improve it")
  // (v2.3.602) the stone golems on a chunky body of their own: stubby legs that stomp, boulder fists swinging, eyes glowing in a sunk head
  ashgolem:m3bBug('golem',{body:'#4a4440',limb:'#3a3532',eye:'#ffb040',glow:'rgba(255,140,40,.8)',core:'#ff7a20',crack:'#ff8a2a'},{k:1.75,len:12,legs:[],legW:0,r:5.8,h:8.6,hunch:true,flame:true,sparks:true,smooth:true,smoke:'90,80,75'}), // (v2.3.604) a hunched smouldering ash heap: fire on its head, an ember heart, sparks rising
  miregolem:m3bBug('golem',{body:'#4a5a3a',limb:'#3e4e30',eye:'#a8ff70',glow:'rgba(160,255,110,.7)',crack:'#9aff6a',moss:'#5a8a32'},{k:1.75,len:12,legs:[],legW:0,r:5.6,h:9.4}),
  pebblet:m3bBug('golem',{body:'#a8a49a',limb:'#8e8a80',eye:'#2a2418',moss:'#7a9a4a'},{k:1.9,len:9,legs:[],legW:0,r:4.2,h:5.6,lg:1.8,hr:2.4,aw:1.2}),
  obsidiangolem:m3bBug('golem',{body:'#1e1a2e',limb:'#16121f',eye:'#d06aff',glow:'rgba(190,90,255,.85)',crys:'#7a5ac8',crys2:'#b89aff',fist:'#2a2442'},{k:1.75,len:12,legs:[],legW:0,r:4.2,h:12,lg:3.6,aw:1.5,N:6,nr:3,oneEye:true,gloss:true,shoulderShards:true,blade:true}), // (v2.3.604) tall, thin and sharp: black glass facets with a shine, one eye, shards from its shoulders, blade hands
  thornstonegolem:m3bBug('golem',{body:'#5a5e48',limb:'#4a4e3a',eye:'#d8e070',vine:'#3a6a24',thorn:'#c83a30'},{k:1.6,len:11,legs:[],legW:0,r:4.8,h:8.4}),
  cragling:m3bBug('golem',{body:'#9aa4b8',limb:'#8892a8',eye:'#2a3448',crys:'#9ad0ff',crys2:'#c8e8ff'},{k:1.7,len:9,legs:[],legW:0,r:4,h:6.4,lg:2.2,hr:2.6,aw:1.3,crys:3,round:true}),
  claygolem:m3bBug('golem',{body:'#c4583a',limb:'#b04a30',eye:'#2a1410',alt:'#a84a30'},{k:1.8,len:11,legs:[],legW:0,r:4.6,h:8.6,smooth:true,band:true,round:true}),
  quarrygolem:m3bBug('golem',{body:'#a09a90',limb:'#8a847a',alt:'#8e887e',eye:'#ffd060',glow:'rgba(255,200,80,.6)'},{k:1.65,len:11,legs:[],legW:0,r:5,h:9.6,band:true}),
  shardling:m3bBug('golem',{body:'#5a4a78',limb:'#4a3c66',eye:'#e0d0ff',glow:'rgba(200,170,255,.7)',crys:'#9a6ae0',crys2:'#c89aff'},{k:1.7,len:9,legs:[],legW:0,r:3.6,h:6,lg:2.2,hr:2.4,aw:1.2,crys:5}),
  meteorgolem:m3bBug('golem',{body:'#6a544a',limb:'#58463e',eye:'#ffd060',glow:'rgba(255,200,90,.8)',molten:true},{k:1.8,len:13,legs:[],legW:0,r:6.6,h:8.4,lg:2,hr:2.4,aw:2.1,smooth:true,craters:true,orbit:true,round:true}), // (v2.3.604) short and wide: a round cratered space rock glowing molten in its craters, little stars circling it
  barnaclebrute:m3bBug('golem',{body:'#5a6e78',limb:'#4a5e68',eye:'#8af0ff',glow:'rgba(130,240,255,.6)',barn:'#d8d4c4',moss:'#4a7a5a'},{k:1.75,len:12,legs:[],legW:0,r:5.8,h:8.8,aw:2}),
  // (v2.3.603) the furry ones walk on the Frost Matron's shaggy body, but small and plain (no ice, no crown, no glowing eyes) and each its own:
  //   Ridge Bruin a brown bear, Howler Ape a rust-red ape, Frost Yeti a white yeti with dark hands, Peak Giant a grey hill giant with a club
  ridgebruin:{shag:true,k:.78,OL:'#1a1008',L:{body:'#6e4628',dark:'#4a2e18',light:'#8a5e38',chest:'rgba(180,130,80,.45)',face:'#6e4628',faceDk:'#4a2e18',faceLt:'#8a5e38',muzzle:'#c09a6a',muzzleDk:'#8a6a44',paw:'#3a2412',claw:'#e8dcc0',eye:'#120a04',eyeGlow:'rgba(0,0,0,0)'}},
  howlerape:{shag:true,k:.66,OL:'#1a0c06',L:{body:'#8e4e24',dark:'#5e3216',light:'#b06a34',chest:'rgba(60,30,14,.35)',face:'#3e2416',faceDk:'#2a160c',faceLt:'#5a3420',muzzle:'#4a2c1a',muzzleDk:'#2e1a0e',paw:'#2e1a0e',claw:'#d8c8a8',eye:'#f0c040',eyeGlow:'rgba(255,200,60,.35)'}},
  frostyeti:{shag:true,k:.8,OL:'#24384a',L:{body:'#eef4fa',dark:'#b0c2d4',light:'#ffffff',chest:'rgba(255,255,255,.5)',face:'#7a8ea4',faceDk:'#4e6278',faceLt:'#a4b6c8',muzzle:'#c8d6e2',muzzleDk:'#8a9cb0',paw:'#4e6278',claw:'#f0f0e8',eye:'#1a2a3a',eyeGlow:'rgba(80,190,255,.4)'}},
  peakgiant:{shag:true,k:.9,OL:'#1a1e24',L:{body:'#8a96a4',dark:'#5e6876',light:'#aab4c0',chest:'rgba(168,134,90,.75)',face:'#7a8694',faceDk:'#545e6a',faceLt:'#a0aab6',muzzle:'#9aa4b0',muzzleDk:'#6a7480',paw:'#4a525c',claw:'#d8d4c8',eye:'#1a1e24',eyeGlow:'rgba(0,0,0,0)'},
    deco:({add,pt,c,hands,OL,headD,H})=>{const h=hands[1];if(!h)return;add(pt(...h).d+.6,()=>{const a=pt(h[0]+1,h[1],h[2]-2),b=pt(h[0]+6,h[1],h[2]+22);c.strokeStyle=OL;c.lineWidth=5.4;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();c.strokeStyle='#7a5430';c.lineWidth=3.6;c.stroke();
      c.fillStyle='#4a4e56';c.strokeStyle=OL;c.lineWidth=1.2;c.beginPath();c.ellipse(b.x,b.y,6,5,.3,0,7);c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.ellipse(b.x-2,b.y-2,2.2,1.6,0,0,7);c.fill();});}},
  // (v2.3.605) the three knights, each its own thing (user: "This 3 look similar, how can we make it totally different"):
  //   Stone Sentry  a living statue: carved stone with moss and cracks, faint teal eye holes, a stone spear and a round stone shield, a stiff grinding walk
  //   Barrow Knight an undead knight: broken black armour with ribs showing, a torn violet cape, blue ghost-fire in its helm, hunched, dragging a great sword
  //   Drowned Knight a sea-rotted knight: round and swollen, seaweed and barnacles, coral on one shoulder and a crab on the other, a rusty trident, dripping
  // (v2.3.608) skeletons on their own 'skel' body (drawBug3d): thin bones, see-through ribs, a skull with a chattering jaw
  //   Bone Archer  a hooded, cloaked skeleton with a longbow and a quiver; it draws an arrow when it attacks
  //   Bone Warden  a skeleton guard: leather cap, tall violet shield, spear with a red tassel
    // (v2.3.611) imps on their own 'imp' body (drawBug3d): a little round devil hovering on bat wings, a big horned grinning head,
  // a whip tail, and a ball of fire (or frost) in its hand when it casts
  //   Ember Imp  orange-red, a flame at the tail tip, embers drifting off
  //   Ice Imp    pale blue, icy horns, a frost orb, snowflakes
  //   Hellflame Imp  deep crimson, black horns and wings, a big flame tail, a white-hot orb
  emberimp:m3bBug('imp',{body:'#4a2c1c',dark:'#2a180e',belly:'#5a3622',crack:'#ffa030',wing:'#8a3018',horn:'#3a1a10',eye:'#ffe060',glow:'rgba(255,150,40,.75)',flame:'rgba(255,210,80,.95)',orb:'#ffd060',spark:'#ffb040'},{OL:'#1a0c06',k:2,len:6,legs:[],legW:0,fly:7,tailFlame:true,hr:2.8,ws:14}),
  iceimp:m3bBug('imp',{body:'#2e6a9a',dark:'#1a4470',belly:'#4a88b8',crack:'#c8f0ff',wing:'#4a90d0',horn:'#e8f8ff',spade:'#bfe8ff',eye:'#e8ffff',glow:'rgba(160,220,255,.8)',orb:'#e8f8ff',spark:'#ffffff'},{OL:'#0e2034',k:2,len:6,legs:[],legW:0,fly:7,flakes:true,hr:2.8,ws:14}),
  hellimp:m3bBug('imp',{body:'#d83030',dark:'#8a1616',belly:'#ee6a50',wing:'#a82020',horn:'#120808',eye:'#fff0a0',glow:'rgba(255,90,30,.85)',flame:'rgba(255,240,160,.95)',orb:'#fff4c0',spark:'#ff7030'},{OL:'#2a0808',k:2.1,len:6,legs:[],legW:0,fly:7,tailFlame:true,hr:2.8,ws:14}),
  bonearcher:m3bBug('skel',{bone:'#f4ecd8',eye:'#7ad8ff',glow:'rgba(120,210,255,.75)',cape:'#5a4a52',hood:'#5a4a52',quiver:'#8a5a34',fletch:'#d85a3a',bow:'#9a6a3a'},{OL:'#4a3a2a',k:2,len:9,legs:[],legW:0,h:6,lg:5.4,quiver:true,bow:true}),
  bonewarden:m3bBug('skel',{bone:'#f4eee0',eye:'#ff5a3a',glow:'rgba(255,80,40,.75)',cap:'#8a6a48',capD:'#6a5034',shield:'#6a3a70',shieldT:'#e0c890'},{OL:'#4a3a2a',k:2.05,len:9,legs:[],legW:0,h:6.2,lg:5.5,weapon:{pole:'#5a4028',blade:'#a0a4ac',len:10,tassel:'#b83a2a'}}),
  // moltenknight: tried on the skel body (lava armour, burning head, flaming sword) and kept 2D: its 2D art is bulkier and reads better
  // moltenknight:m3bBug('skel',{armor:'#c06a3a',armorD:'#8a4424',pad:'#d07a44',helm:'#b86036',lava:'#ffc050',glow:'rgba(255,140,40,.75)',eye:'#ffe070',cape:'#4a2a20'},{OL:'#3a1a0e',k:1.9,len:10,legs:[],legW:0,h:6.6,lg:5.2,armor:'#c06a3a',flame:true,weapon:{blade:'#ff9a3a',guard:'#3a1a0e',len:10,w:1,fire:true}}),
  stonesentry:m3bBug('knight',{armor:'#b8b4a8',dark:'#8a867a',helm:'#c4c0b4',pad:'#aaa69a',belt:'#9a968a',eye:'#aaf8e8',glow:'rgba(120,240,220,.6)',shield:'#b0ac9e',boss:'#8a867a',moss:'#6a9a3a'},{k:2.1,len:10,legs:[],legW:0,statue:true,r:3.1,h:6.4,lg:6,weapon:{pole:'#9a968a',blade:'#8a867a',len:9}}),
  barrowknight:m3bBug('knight',{armor:'#2e2e38',dark:'#1a1a22',helm:'#383842',pad:'#3a3a46',belt:'#4a2a5e',eye:'#cfe4ff',glow:'rgba(110,170,255,.9)',cape:'#4a2a5e'},{k:2.15,len:11,legs:[],legW:0,r:2.9,h:6.4,lg:6,hunch:1,torn:true,ribs:true,ghost:true,weapon:{drag:true,blade:'#9aa0ac',guard:'#4a4a56',len:13,w:1.1}}),
  drownedknight:m3bBug('knight',{armor:'#4e8a78',dark:'#2e5a4c',helm:'#5a9a86',pad:'#5e9684',belt:'#3a2a1e',eye:'#e0fff0',glow:'rgba(160,255,210,.5)',weed:'#3a7a3a',weed2:'#5a9a3a',barn:'#d8d4c4',coral:'#f08aa0',crab:'#d0482a'},{k:2.1,len:11,legs:[],legW:0,r:3.2,h:6.6,lg:5.4,round:true,sea:true,weapon:{pole:'#6a4a2a',blade:'#8a6a3a',prongs:true,len:9}}),
  // (v2.3.606) the odd ones, each on the body that suits it:
  //   (Magma Elemental and Pyre Titan were tried and kept 2D: one looked like a pumpkin, the other like the Ash Golem)
  //   Ember Husker a burnt husk of a man with charred ribs and glowing ember hands; Cave Troll a hunched green troll with mushrooms on its back and a knobbly club;
  //   Barkling a little walking tree with a leafy crown; Drift Golem a knight of driftwood planks with a glowing green heart;
  //   Starshard a floating crystal that turns slowly, with a face and shards circling it; Coral Guard a pink coral blob with coral branches and a shell shield
  emberhusker:m3bBug('knight',{rib:'#ff9a3a',armor:'#3a2a22',dark:'#24180f',helm:'#2e2018',pad:'#3e2c22',belt:'#24180f',fist:'#ff8a30',eye:'#ffb040',glow:'rgba(255,140,40,.9)'},{k:2.05,len:10,legs:[],legW:0,r:2.7,h:6.4,lg:6,hunch:.6,ribs:true,emberHands:true}),
  cavetroll:m3bBug('knight',{armor:'#6a8a5a',dark:'#4a6a3e',helm:'#7a9a68',pad:'#6a8a5a',belt:'#6a4a2a',fist:'#5a7a4a',eye:'#f0d040',glow:'rgba(255,220,80,.4)'},{k:2.2,len:12,legs:[],legW:0,r:3.6,h:6.8,lg:5,round:true,hunch:1.2,fist:1.3,shrooms:true,weapon:{club:'#7a5430',knob:'#3a2414',len:7}}),
  barkling:m3bBug('sprite',{body:'#6a4a2a',alt:'#3e2a16',leaf:'#4aa83a',leaf2:'#2e8a2a',stick:'#5a3a1e'},{k:1.7,len:10,legs:[],legW:0,top:'crown',bark:true,r:3.4,h:10,lg:3,fr:.75}),
  driftgolem:m3bBug('knight',{armor:'#c8b898',dark:'#8a7a5e',helm:'#d4c6a8',pad:'#bcac8c',belt:'#6a5a40',eye:'#9affc0',glow:'rgba(120,255,170,.8)',core:'#5affa0',coreGlow:'rgba(90,255,160,.8)'},{k:2.05,len:10,legs:[],legW:0,r:2.9,h:7,lg:6.2,planks:true}),
  starshard:m3bBug('crystal',{body:'#c8dcff',alt:'#8aa8f0',glow:'rgba(150,190,255,.7)'},{k:1.7,len:9,legs:[],legW:0,r:3.2,h:10,fly:7}),
  // (v2.3.626) the Cinderling: a hopping lump of faceted coal with glowing cracks, glowing eyes, a flickering flame on top and drifting embers
  cinderling:m3bBug('blob',{body:'#241a18',spot:'#3a2620',foot:'#140e0c'},{k:2.4,len:10,legs:[],legW:0,move:'hop',r:5.8,h:8.6,coal:true,faceH:.5,fr:1.5}),
  coralguard:m3bBug('blob',{body:'#f08a98',spot:'#e06a7a',leaf:'#f0a0b0',leaf2:'#d86a80'},{k:2,len:10,legs:[],legW:0,move:'hop',r:5,h:8.6,gloss:true,deco:(G)=>{const {c}=G;for(const [x,y,h] of [[-1,-1.6,0],[.6,1.4,.3],[-2.4,.6,-.4]]){const b0=[x,y,8.4+h],t=[x-.6,y*1.3,11.4+h];G.tube(b0,t,.6,.3,'#e8506a',{dz:.4,lw:.45});G.tube(t,[x-1.4,y*1.6,12.6+h],.3,.15,'#e8506a',{dz:.45,lw:.4});G.tube(t,[x+.6,y*1.1,12.8+h],.3,.15,'#e8506a',{dz:.45,lw:.4});}
    const s0=[1.4,-5.6,4.4];r3Ell(G,s0,2.6,.6,2.6,'#f4e4cc',{N:12,dz:G.vis([0,-1,0])>0?.6:-2});G.on(g3Add(s0,[0,-.6,0]),[0,-1,0],(o,v)=>{c.strokeStyle='rgba(160,110,80,.8)';c.lineWidth=.6;for(let k=-2;k<=2;k++){c.beginPath();c.moveTo(o.x,o.y+2*G.Z);c.lineTo(o.x+k*1*G.Z*v,o.y-2*G.Z);c.stroke();}},.7);}}),
  // (v2.3.607) the six robed ghosts on the robed body, small and plain, each its own:
  //   Deepshade a floating shadow cloak, white eyes in a dark hood, long dark claws, purple wisps round its hands
  //   Flame Wraith a robe of living fire, a glowing hem, flames licking up off its hood, embers
  //   Ash Revenant a ghostly miner: a grey rag robe, a wide-brimmed hat, a lantern on a pole
  //   Ash Wraith a charred black robe with ember cracks along its hem, orange eyes, smoke rising
  //   Barrowshade a bone-white skull face under its own crown, a black robe and a staff with a skull
  //   Bog Wight a mossy rag robe dripping weeds, a skull peering out of its hood, a crooked staff with a green light
  deepshade:m3Robe({robe:'#2a2040',hood:'#1e1830',sleeve:'#2a2040',hand:'#14101e'},{float:6,rag:true,hood:{dark:'#06040c'},eyes:{col:'#ffffff',glow:'rgba(200,170,255,.9)',r:.8},
    deco:G=>{const {c,hands}=G;for(const b of [-1,1])G.on(hands[b],[0,0,1],o=>{for(let k=0;k<3;k++){const a=now*2+k*2.1+b;B3.glow(c,{x:o.x+Math.cos(a)*3*G.Z,y:o.y+Math.sin(a)*1.6*G.Z},1.8*G.Z,'rgba(170,110,255,.85)',.8);}},2.5);}}),
  flamewraith:m3Robe({robe:'#f07a1e',hood:'#e85a14',sleeve:'#f08a2a',hand:'#ffd070',trim:'#ffd060'},{float:2,rag:true,trim:true,hemGlow:'#ffd060',hood:{dark:'#3a0e04'},eyes:{col:'#ffe080',glow:'rgba(255,150,40,.95)',r:.7},
    deco:G=>{const {c,hc}=G;G.on(g3Add(hc,[-1,0,4.2]),[0,0,1],o=>{for(let k=0;k<5;k++){const f=now*7+k*1.7,h=(5+Math.sin(f)*1.2+(k===2?2:0))*G.Z,w=1.4*G.Z,x=o.x+(k-2)*1.5*G.Z,g=c.createLinearGradient(x,o.y,x,o.y-h);g.addColorStop(0,'rgba(255,110,20,.95)');g.addColorStop(1,'rgba(255,240,150,.1)');c.fillStyle=g;c.beginPath();c.moveTo(x-w,o.y);c.quadraticCurveTo(x,o.y-h*.5,x+Math.sin(f)*.6*G.Z,o.y-h);c.quadraticCurveTo(x+w*.4,o.y-h*.5,x+w,o.y);c.closePath();c.fill();}},2);
      G.on([0,0,14],[0,0,1],o=>{for(let k=0;k<5;k++){const a=(now*.6+k*.2)%1;c.fillStyle=`rgba(255,${150+k*20},60,${.9*(1-a)})`;c.beginPath();c.arc(o.x+Math.sin(k*2.3+now*1.5)*6*G.Z,o.y-a*16*G.Z,.6*G.Z,0,7);c.fill();}},1);}}),
  ashrevenant:m3Robe({robe:'#6a6058',hood:'#5a5048',sleeve:'#6a6058',hand:'#b8b0a8'},{float:2,rag:true,alpha:.92,hood:{dark:'#1a1410'},eyes:{col:'#e8f0ff',glow:'rgba(200,220,255,.7)',r:.6},staff:{col:'#4a3a2a',lantern:'rgba(255,220,120,.9)',len:24},
    deco:G=>{const {c,hc,pt,add}=G;add(pt(hc[0],0,hc[2]+3.2).d+2.5,()=>{const o=pt(hc[0]-.6,0,hc[2]+3.4),t=pt(hc[0]-.6,0,hc[2]+5.6);c.fillStyle='#3a2e22';c.strokeStyle=G.OL;c.lineWidth=1;c.beginPath();c.ellipse(o.x,o.y,7.4*G.Z,2.6*G.Z,0,0,7);c.fill();c.stroke();c.fillStyle='#4a3a2c';c.beginPath();c.ellipse(t.x,t.y+.6*G.Z,3.4*G.Z,2.4*G.Z,0,Math.PI,0);c.lineTo(o.x+3.4*G.Z,o.y);c.lineTo(o.x-3.4*G.Z,o.y);c.closePath();c.fill();c.stroke();});}}),
  ashwraith:m3Robe({robe:'#24201e',hood:'#1c1816',sleeve:'#24201e',hand:'#3a302a'},{float:3,rag:true,hemGlow:'#ff6a20',hood:{dark:'#0a0604'},eyes:{col:'#ffb040',glow:'rgba(255,120,30,.95)',r:.8},
    deco:G=>{const {c,hc,top}=G;G.on(g3Add(hc,[0,0,3]),[0,0,1],o=>{for(let k=0;k<3;k++){const a=(now*.5+k*.33)%1;c.fillStyle=`rgba(70,64,60,${.45*(1-a)})`;c.beginPath();c.arc(o.x+Math.sin(k*2+now)*2*G.Z,o.y-a*12*G.Z,(1.4+a*2.6)*G.Z,0,7);c.fill();}},1.5);
      for(const [h,a] of [[top-4,.4],[top-9,-.5],[top-13,1.2]])G.on([Math.cos(a)*5.6,Math.sin(a)*5.6,h],[Math.cos(a),Math.sin(a),0],(o,v)=>{c.strokeStyle=`rgba(255,${110+Math.sin(now*3+h)*30|0},30,.9)`;c.lineWidth=.9;c.beginPath();c.moveTo(o.x-1.6*G.Z*v,o.y-1.4*G.Z);c.lineTo(o.x,o.y);c.lineTo(o.x-.6*G.Z*v,o.y+1.8*G.Z);c.stroke();},.8);}}),
  barrowshade:m3Robe({robe:'#16141c',sleeve:'#1c1a24',hand:'#e8e2d0',skin:'#ece6d4',cape:'#2a2236'},{float:1,rag:true,hr:3,eyes:{col:'#0a0808',glow:'rgba(120,200,255,.6)',r:.8,ry:1},mouth:'#2a2420',staff:{col:'#2a2420',skull:true,orb:'rgba(120,200,255,.7)',len:24}}),
  bogwight:m3Robe({robe:'#3a4a2a',hood:'#34442a',sleeve:'#3a4a2a',hand:'#c8c4a8',trim:'#5a7a32'},{float:0,rag:true,trim:true,hood:{dark:'#0a0e06'},eyes:{col:'#d8ffb0',glow:'rgba(170,255,110,.8)',r:.6},staff:{col:'#4a3a24',orbCol:'#8aff6a',orb:'rgba(130,255,90,.9)',len:22},
    deco:G=>{const {c,base,top}=G;for(let k=0;k<7;k++){const a=k*.9+.3,r=4.6+(k%2),P=[];for(let i=0;i<=3;i++){const t=i/3;P.push([Math.cos(a)*r,Math.sin(a)*r,top-3-k%3*3-t*5]);P[i][0]+=Math.sin(now*2+k+t*2)*t*.5;}r3Chain(G,P,.7,.25,k%2?'#4a7a2a':'#6a8a3a',{dz:.6});}
      G.on([0,0,base+1],[0,0,1],o=>{for(let k=0;k<3;k++){const a=(now*.9+k*.33)%1;c.fillStyle=`rgba(140,200,90,${.7*(1-a)})`;c.beginPath();c.ellipse(o.x+(k-1)*4*G.Z,o.y-(8-a*8)*G.Z,.4*G.Z,.6*G.Z,0,0,7);c.fill();}},.5);}}),
  // (v2.3.600) the leaf sprites: walking vegetables on little stick legs with twig arms, a cartoon face and their own top
  turnipsprite:m3bBug('sprite',{body:'#f2eef4',top:'#9a5ab8',leaf:'#5ab040',leaf2:'#3e9030',stick:'#c8b8a0'},{k:1.7,len:9,legs:[],legW:0,form:'turnip',top:'leaves',r:4.6,h:8,lg:3,blush:true}),
  briarling:m3bBug('sprite',{body:'#2a4a1c',leaf:'#3e7a26',leaf2:'#2a5a1a',flower:'#f4a8c0',berry:'#2a1a3a',stick:'#4a3420'},{k:1.6,len:9,legs:[],legW:0,top:'bush',r:4.8,h:8.6,lg:2.6,fr:.8}),
  sheafling:m3bBug('sprite',{body:'#e0b448',alt:'#c8983a',ear:'#f0c860',tie:'#9a6a24',stick:'#c89a3a'},{k:1.6,len:9,legs:[],legW:0,form:'sheaf',top:'wheat',stripe:true,r:3.6,h:9,lg:3.4}),
  reedling:m3bBug('sprite',{body:'#a8c070',alt:'#8aa858',cat:'#7a3e1e',stick:'#7a9048'},{k:1.6,len:9,legs:[],legW:0,top:'cattail',stripe:true,r:2.6,h:11,lg:3.6,fr:.7}),
  applesprite:m3bBug('sprite',{body:'#d8242a',alt:'#b81a22',leaf:'#4aa83a',stick:'#5a3a1a'},{k:1.6,len:9,legs:[],legW:0,top:'stem',stripe:true,r:5,h:8.6,lg:3}),
  kelpling:m3bBug('sprite',{body:'#3e7a3a',alt:'#2e6a2e',bud:'#d8c050',bud2:'#e08050',stick:'#2e5a2a'},{k:1.6,len:9,legs:[],legW:0,top:'buds',stripe:true,r:4,h:9.4,lg:2.6,fr:.75}),
  pinesprite:m3bBug('sprite',{body:'#7a4a24',alt:'#4a2a12',leaf:'#4a8a3a',stick:'#3a2414'},{k:1.6,len:9,legs:[],legW:0,top:'tuft',bark:true,r:4.2,h:10,lg:3,fr:.8,sad:false}),
  // (v2.3.599) the birds and bats on a flying body of their own: wings that beat (a bird glides between beats), a tail fan
  cavebat:m3bBug('bird',{body:'#6a5a7a',belly:'#8a7a96',wing:'#55456a',bone:'#3a2e48'},{k:1.3,len:9,legs:[],legW:0,bat:true,r:3.4,hr:2.6,ws:15,wc:4.2,fly:14}),
  emberbat:m3bBug('bird',{body:'#4a1810',belly:'#6a2416',wing:'#8a2a16',bone:'#2a0c06'},{k:1.7,len:11,legs:[],legW:0,bat:true,r:3.6,hr:2.8,ws:17,wc:4.6,fly:15,eye:'#ffb030',embers:true}),
  saltwing:m3bBug('bird',{body:'#f2f2ee',belly:'#ffffff',cap:'#1a1a1e',wing:'#e4e8ec',tip:'#4a5058',beak:'#e05030',tail:'#f0f0ee',leg:'#e05030'},{k:1.25,len:10,legs:[],legW:0,r:3,hr:1.9,ws:17,wc:3.6,fly:15,fork:true,tl:5}),
  cragkestrel:m3bBug('bird',{body:'#c8803c',belly:'#f0d0a0',head:'#8e9aa8',wing:'#c47c3a',tip:'#3a2a20',beak:'#e0b040',tail:'#9aa4b0',leg:'#e8c040'},{k:1.3,len:10,legs:[],legW:0,r:3.4,hr:2.2,ws:15,wc:4,fly:15,hook:true}),
  canyonvulture:m3bBug('bird',{body:'#4a3a30',belly:'#5a4a3e',head:'#d8a0a0',ruff:'#e8dcc8',wing:'#3e3028',tip:'#261c16',beak:'#e8dcc8',tail:'#3a2c24',leg:'#c8a890'},{k:1.4,len:12,legs:[],legW:0,r:4,hr:1.9,ws:22,wc:5.2,fly:16,hook:true,ruff:true,slow:true,notch:.35}),
  seagull:m3bBug('bird',{body:'#f4f4f4',belly:'#ffffff',wing:'#c4cad2',tip:'#1c1c20',beak:'#f0c030',tail:'#f4f4f4',leg:'#f0b060'},{k:1.3,len:10,legs:[],legW:0,r:3.4,hr:2.2,ws:18,wc:3.8,fly:15}),
  hollowowl:m3bBug('bird',{body:'#9a7246',belly:'#e4cfa8',face:'#ead8b4',wing:'#8a6438',tip:'#5e4226',beak:'#4a3a2a',tail:'#8a6438',leg:'#c8a060'},{k:1.35,len:10,legs:[],legW:0,owl:true,r:3.8,hr:3,ws:15,wc:4.6,fly:14,slow:true}),
  thunderhawk:m3bBug('bird',{body:'#3a5aa8',belly:'#eef0f6',head:'#f0f2f6',wing:'#3a5aa8',tip:'#1e2e68',bar:'#8aa8e8',beak:'#f0c030',tail:'#2e4a90',leg:'#f0c030'},{k:1.6,len:12,legs:[],legW:0,r:4,hr:2.4,ws:20,wc:4.8,fly:16,hook:true,spark:true}),
  gallowsraven:m3bBug('bird',{body:'#1c1c26',belly:'#24242e',wing:'#22222e',tip:'#14141c',beak:'#2e2e36',tail:'#1a1a24',leg:'#3a3a40'},{k:1.45,len:11,legs:[],legW:0,r:3.6,hr:2.3,ws:17,wc:4.4,fly:15,hook:true,eye:'#c83a30',notch:.3}),
  fieldvole:m3bBug('rodent',{body:'#b08a62',dark:'#7a5a3a',light:'#d0b08a',belly:'#f0e0c8',paw:'#e0a8a0',tail:'#d8a8a0'},{k:1.6,len:10,legs:[],legW:0,r:4.6,bl:1.3,tl:8,tw:.8,tw2:.35}),
  thornrat:m3bBug('rodent',{body:'#8a6a58',dark:'#4a3024',light:'#aa8a76',belly:'#d8c4b0',paw:'#d8a49a',tail:'#c8968a'},{k:1.5,len:10,legs:[],legW:0,r:4.2,bl:1.45,tl:14,tw:.7,tw2:.3,eye:'#c83a20',spines:8}),
  relicrat:m3bBug('rodent',{body:'#8a8480',dark:'#5e5854',light:'#aaa4a0',belly:'#d8d4d0',paw:'#d8aaa6',tail:'#d0a8a4'},{k:1.45,len:10,legs:[],legW:0,r:4.2,bl:1.45,tl:15,tw:.7,tw2:.3,eye:'#1a1208',glint:true}),
  brookotter:m3bBug('rodent',{body:'#7a5434',dark:'#4e3420',light:'#b89070',belly:'#c8a888',paw:'#4e3420',tail:'#6a4a2c',ear:'#a87a5a',nose:'#2a1a10'},{k:1.55,len:14,legs:[],legW:0,r:3.8,bl:2.3,bh:.75,hr:3.2,tl:11,tw:3.2,tw2:.8}),
  // (v2.3.620) the Rime Drakeling: a slim ice-blue dragon gliding on see-through icy wings
  // (v2.3.627) the Lava Slug: a low molten slug glowing from inside, black crust plates, eye stalks, a cooling lava trail
  lavaslug:m3bBug('slug',{body:'#ffc040',belly:'#ffd870',alt:'#ffb030',foot:'#f08a2a',crust:'#2a1e1c',stalk:'#f07a2a',eyeball:'#ffe8a0',bubble:'#ffb030',trail:'#ffb030'},{k:1.75,len:13,legs:[],legW:0,OL:'#4a1e0a',sl:11,sr:4.8,sh:3.8}),
  // (v2.3.628) the Marsh Leech: the slug body as a dark wet leech with ringed segments, a pale side stripe, a raised round toothed sucker, a slime trail
  marshleech:m3bBug('slug',{body:'#3a0e18',belly:'#4a1420',alt:'#320c14',foot:'#3a0e18',ring:'#22060c',stripe:'#a8b060',mouth:'#c8203a'},{k:1.8,len:13,legs:[],legW:0,OL:'#1a0408',sl:10,sr:4,sh:3.8,leech:true}),
  // (v2.3.629) the Bog Mussel: two long dark-blue ridged shells upright on an orange foot, opening to breathe and snap, eye stalks, bubbles
  bogmussel:m3bBug('mussel',{shell:'#28304e',shell2:'#323c60',ridge:'#6a7aa8',foot:'#e07a3a',flesh:'#f0a070',stalk:'#d06a3a',eye:'#3a8a4a'},{k:1.9,len:9,legs:[],legW:0,OL:'#0e1222',h:11,w:3.8,d:2.4}),
  // (v2.3.630) the Grotto Eel: rising from a dark rippling pool in a swaying S, glowing spots, a back fin, a toothy red mouth
  grottoeel:m3bBug('eel',{body:'#1e4a6a',belly:'#2a6a8a',fin:'#2a6a90',spot:'#c8f4ff',pool:'#1e3a44',eye:'#f0d040'},{k:2,len:6,legs:[],legW:0,OL:'#0a1a26',h:13,r:2.5}),
  // (v2.3.631) the Pearl Clam: two ribbed pastel fan shells, a pink scalloped inside with a pearl, opening to breathe and snap, a sprig of weed
  pearlclam:m3bBug('clam',{shell:'#e8dcf2',shell2:'#d8eeea',rib:'#a898c4',inside:'#d8508a',tooth:'#fff0f4',pearl:'#fbf6ff',dot:'#b8aec8',weed:'#3a8a5a'},{k:1.7,len:9,legs:[],legW:0,OL:'#3a2a4a',w:5.4}),
  // (v2.3.633) the Relic Mimic: a wooden treasure chest on stubby legs, the curved lid snapping open, teeth, a lolling purple tongue, an eye in its gold lock
  relicmimic:m3bBug('chest',{wood:'#8a5a2a',wood2:'#6e4620',wood3:'#9a6a34',inside:'#3a0e14',band:'#5a5a66',tooth:'#fff8e8',tongue:'#a83a9a',gold:'#e8b830',leg:'#3a2418'},{k:1.3,len:10,legs:[],legW:0,OL:'#2a1608',w:5,d:5.6,h:5}),
  // (v2.3.634) the Tusk Walrus: a great blubbery body humping along on its front flippers, skin folds, a whiskered muzzle, long ivory tusks
  tuskwalrus:m3bBug('walrus',{body:'#b87a5a',belly:'#c89070',fold:'#8a5440',flip:'#8a5a42',muzzle:'#e2b494',tusk:'#f4ecd8'},{k:1.25,len:13,legs:[],legW:0,OL:'#3a1e12',bl:9.5,br:5.6,bh:4.8,hr:3.6}),
  mirebloom:m3bBug('plant',{head:'#9a4a6a',jawD:'#7a3452',stem:'#4a7a2a',leaf:'#4a8a32',leafD:'#3a6a2a',soil:'#3a2a1a'},{k:1.6,len:9,legs:[],legW:0,OL:'#2a0a18',h:10,hr:4.2,head:'jaw'}),
  bloomtrap:m3bBug('plant',{petal:'#e85a8a',petalD:'#d4487a',heart:'#5a0a1a',stem:'#4a8a2a',leaf:'#52a03a',leafD:'#408a2e',soil:'#3a2a1a'},{k:1.5,len:9,legs:[],legW:0,OL:'#3a0a1a',h:10,head:'flower',petals:6,pl:6}),
  vineviper:m3bBug('snake',{body:'#5aa83a',dark:'#2a6a1a',leaf:'#4a9a2e',leafD:'#3a7a24'},{k:1.6,len:9,legs:[],legW:0,OL:'#14300a',r:2.1}),
  ivycreeper:m3bBug('ivy',{leaf:'#3a7a2a',leafD:'#2a5a1e',leafL:'#5a9a3a',vine:'#3a6a22',stone:'#a8a296'},{k:1.5,len:9,legs:[],legW:0,OL:'#12300c',r:6,h:5,flower:true}),
  rimedrake:m3bBug('drake',{body:'#8ccce8',belly:'#e4f4ff',dark:'#1e3a5a',wing:'#dff2ff',wingE:'rgba(50,100,150,.85)',bone:'#6ab0d8',spike:'#eaf8ff',horn:'#f4faff',crystal:'#f4fcff',eye:'#0e2a4a'},{k:1.05,len:9,legs:[],legW:0,OL:'#1e3a5a',fly:14,flakes:true,ws:22,bl:7.5,br:3.3,hr:2.4,tl:15}),
  // (v2.3.619) the Reed Snapper: a snapping turtle with reeds and a cattail growing from its shell
  reedsnapper:m3bBug('turtle',{skin:'#6a7458',dark:'#3a4230',claw:'#e0d8b8',shell:'#3e6a4c',shell2:'#56845e',shell3:'#2a4a34',rim:'#b8a878',knob:'#4e7c56',beak:'#3a3a2a',reed:'#a8b060',reed2:'#c8c070',cattail:'#7a4a24'},{k:1.15,len:12,legs:[],legW:0,OL:'#1e2a16',reeds:5,sh:5.2,sr:10,sl:1.25,z:2.4,hr:3}),
  // (v2.3.623) the Sky Griffin: a lion's hind half, a white eagle's chest, head and talons, big raised tan wings with dark flight feathers
  skygriffin:m3bBug('griffin',{body:'#c8a060',dark:'#8a6a3a',belly:'#e8d0a0',paw:'#b08a50',chest:'#f4f0e8',chest2:'#ddd6c6',wing:'#c8a060',wing2:'#a88048',wing3:'#d8b47a',feather:'#6a4a22',wingIn:'#7a5a30',tuft:'#5a3a1a',leg:'#f0b83a',beak2:'#d89a28',talon:'#2a1a08',tufts:'#b4b4b4',eye:'#f8c040',brow:'#2a1a08'},{k:1.35,len:11,legs:[],legW:0,OL:'#2a1a08',bl:7,br:3.3,lh:7,ws:16,hr:2.3}),
  // (v2.3.618) the Burrowmole: velvety grey-black, sitting in its mound with big pale digging paws and a pink star nose
  burrowmole:m3bBug('rodent',{body:'#2c2424',dark:'#181212',light:'#3e3432',belly:'#362c2c',paw:'#f0c4bc',claw:'#fbf6ee',tail:'#c89a94',nose:'#f07c98',dirt:'#4a301e',dirt2:'#6a4a30'},{k:1.6,len:12,legs:[],legW:0,r:5.2,bl:1.05,bh:.85,hr:3.1,tl:2,tw:.7,tw2:.3,mole:true,eyeS:.5}),
  thistlehog:m3bBug('rodent',{body:'#9a7a64',dark:'#6a5040',light:'#c8a890',belly:'#e8d4c0',paw:'#6a5040',quill:'#a888d0',quill2:'#f0e4ff',qbase:'#6a4a8a',nose:'#1a1210',ear:'#d8a090'},{k:1.5,len:10,legs:[],legW:0,r:5,bl:1.15,bh:.85,hr:2.8,tl:2,tw:.8,tw2:.4,quills:90}),
  redscorpion:m3bBug('scorpion',{body:'#c8603a',dark:'#8a3a1e',claw:'#d8703e',leg:'#9a4426',sting:'#3a1a0e'},{k:1.0})});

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
function drawMob3d(m,o){const B=MOB3D[m.d.id];if(!B||window.MOB3D_OFF||typeof drawMount3d!=='function'||!(B.bug||B.shag||B.robe||M3_RIG[B.rig]))return false;
  // its own key (monsters, pets): legs and heading are kept per animal
  if(!m._m3)m._m3='mob3d:'+(++B3.n);m._m3at=now; // (v2.3.592) drawn in 3D just now (js/flatmarks.js leaves it be)
const x=o.x,y=o.y,k=B.k*Math.max(.8,(m.d.size||14)/14),calm=!!window.M3D_CALM;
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
  // the monsters drawn anew (js/mobnew.js) take the heading and the steps worked out above
  if(typeof MFN!=='undefined'&&MFN[m.d.id]&&!window.MOB_OLDART)return drawMobNew(m,o,p);
  const fl=o.flash;let L=B.L;if(fl){L={};for(const q in B.L)L[q]='#ffffff';}
  ctx.save();ctx.translate(x,y);if(lean)ctx.rotate(lean);ctx.scale(k,k);ctx.translate(-x,-y);
  // (v2.3.607) a robed one that glides: the robed body (js/robe3d.js), small and plain
  if(B.robe&&typeof drawRobe3d==='function'){const was=B3.cur;B3.cur=m;let Bx=B;if(fl)Bx=Object.assign({},B,{L:L});try{drawRobe3d(p,Bx,{key:m._m3});}finally{B3.cur=was;ctx.restore();}return true;}
  // (v2.3.603) a shaggy two-legged one: the Frost Matron's body (js/yeti3d.js), smaller, plainer and in its own colours
  if(B.shag&&typeof drawYeti3d==='function'){const was=B3.cur;B3.cur=m;let Bx=B;if(fl)Bx=Object.assign({},B,{L:L});try{drawYeti3d(p,Bx,{key:m._m3});}finally{B3.cur=was;ctx.restore();}return true;}
  // a bug: the boss bugs' bodies (js/beast3d.js), plain
  if(B.bug&&typeof drawBug3d==='function'){const was=B3.cur;B3.cur=m;let Bx=B;if(fl){Bx=Object.assign({},B,{L:L});}let yaw=0;if(B.side){const want=p.moving&&!(m.aggroed&&!p.moving)?Math.PI/2:m.aggroed?0:(m._m3yaw||0),t1=performance.now(),dt=Math.min(.1,Math.max(0,(t1-(m._m3yt||t1))/1000));m._m3yt=t1;
    yaw=m._m3yaw=(m._m3yaw||0)+(want-(m._m3yaw||0))*Math.min(1,dt*7);} // (v2.3.591) a crab scuttles sideways, and turns its claws to you to fight
  try{drawBug3d(p,Bx,{key:m._m3,k,yaw});}finally{B3.cur=was;ctx.restore();}return true;}
  m3dNow={pant,alert,m};
  try{drawMount3d(p,B.rig,{L,OL:B.OL,key:m._m3,k,smooth:true,noDust:!p.moving,drop:(B.drop||0)+(m._m3dr||0),run:calm?0:(B.run??.75),legs:fl?null:B.legs,noTrail:B.noTrail,noWings:B.noWings,noTail:B.noTail,noSpikes:B.noSpikes,tailHi:B.tailHi,headMod:B.headMod,R:!window.M3D_PLAIN&&B.slim?B.slim:B.R,deco:B.deco});}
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

/* (v2.3.609, user request: "the new 3D have a thick outline, can we make it smaller or remove it")
   Every 3D part (each bone, ball, facet) is drawn with its own dark border, and together they read as a thick black line.
   While a monster's 3D body is drawn, dark outline strokes are thinned to M3_OLW of their width (0 = no outline at all);
   coloured detail lines (ribs, cracks, veins) keep their width. window.M3_OLW can be changed to try other widths. */
window.M3_OLW=window.M3_OLW??.45;
const M3_DARK=new Map();
function m3IsDark(s){let d=M3_DARK.get(s);if(d!==undefined)return d;let r=255,g=255,b=255,a=1;
  if(typeof s==='string'){if(s[0]==='#'&&s.length>=7){r=parseInt(s.slice(1,3),16);g=parseInt(s.slice(3,5),16);b=parseInt(s.slice(5,7),16);}
    else{const m=s.match(/rgba?\(([^)]+)\)/);if(m){const v=m[1].split(',').map(Number);[r,g,b]=v;if(v.length>3)a=v[3];}}}
  d=a>.35&&(.3*r+.59*g+.11*b)<70;if(M3_DARK.size>400)M3_DARK.clear();M3_DARK.set(s,d);return d;}
// (v2.3.610, user: "many fire monsters have a thick outline, check all") the 3D bosses (Ignarok, Cinder Wyrm, Ash Colossus, Warlord...)
// are drawn by drawBoss3d, not drawMob3d: they get the same thin outline
function m3Thin(fn){return function(){const f=window.M3_OLW;if(f>=1||typeof ctx==='undefined')return fn.apply(this,arguments);
  const c=ctx,st=c.stroke;if(c.hasOwnProperty('stroke'))return fn.apply(this,arguments); // already thinning (a boss drawing a 3D minion)
  c.stroke=function(){if(m3IsDark(this.strokeStyle)){if(f<=0)return;const w=this.lineWidth;this.lineWidth=w*f;st.apply(this,arguments);this.lineWidth=w;return;}return st.apply(this,arguments);};
  try{return fn.apply(this,arguments);}finally{delete c.stroke;}};}
drawMob3d=m3Thin(drawMob3d);if(typeof drawBoss3d==='function')drawBoss3d=m3Thin(drawBoss3d);

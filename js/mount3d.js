"use strict";
/* ================= mounts built in 3D (v2.3.356, user request) =================
   Every mount is now a small 3D figure instead of a flat side drawing, so it looks right whichever way it goes:
   - the body is a row of shaded rounds along the spine, turned to the real heading (8 ways and everything between),
     so walking down the screen it comes toward you nose first and walking up it goes away rump first;
   - four legs on two sides, drawn far side first and near side last, with knees and hocks that bend;
     their stride is measured against the ground, so the hooves plant and push instead of sliding;
   - the head is drawn in front of the rider when the mount faces you, behind when it faces away;
   - only the eyes on the side you can see are drawn; ears, antlers, horns, mane, wings and tail sit on their own side;
   - the saddle lies on the back with the blanket hanging down the near side, a stirrup and the reins to the mouth;
   - it turns smoothly when you change direction, and standing still it settles at the same slant as the hero.
   Gaits: the Grey Lupe and the Aurel Stag in a four-beat gallop, the Emberdrake in a low prowl with its wings
   beating and its tail swaying, the Meadow Hopper in a bound (front paws reach, big hind feet push off together).
   The stable keeps its side pictures. All original artwork, drawn in code. */
const M3={ang:new Map(),t:new Map(),pend:null,legs:false,rc:null,rcLast:new Map(),rf:0,rb:false,yaw:0,live:new Map(),cur:null,seat:null};
// the heading on the map (an angle on the ground); standing still it follows the hero's own slant
function m3Heading(key,p){const f=p.face<0?-1:1,b=!!p.back,def=b?(f>0?-Math.PI/2:Math.PI):(f>0?0:Math.PI/2);
  let want=p.lookAt?Math.atan2(p.lookAt.y-p.y,p.lookAt.x-p.x):def;const last=MART.lastPos.get(key); // (v2.3.449) lookAt: a boss turns to the one it fights
  if(p.head!=null)want=p.head;else if(last&&p.moving){const dx=p.x-last.x,dy=p.y-last.y;if(Math.hypot(dx,dy)>.3)want=Math.atan2(dy,dx);else if(M3.ang.has(key))want=M3.ang.get(key);}
  let a=M3.ang.get(key);const t=performance.now(),dt=Math.min(.1,(t-(M3.t.get(key)||t))/1000);M3.t.set(key,t);
  if(a==null)a=want;else{let d=want-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;a+=d*(1-Math.exp(-dt*(p.turn||11)));}
  M3.ang.set(key,a);return a;}
let m3LimbSmooth=false;
let B3_WALK=true; // (v2.3.572) false: bosses gallop like the mounts again
// (v2.3.578, user: "why is it not walking like the mount") a boss walks with a mount's walking step (never its gallop):
// the same rise and fall, rocking and lifted feet. true: the flatter v2.3.572 step
let B3_SOFT=false;
// an ear flick every few seconds, one ear then the other (0..1)
function m3Flick(b){const t=(now+(b>0?0:1.7))%4.6;return t<.22?Math.sin(t/.22*Math.PI):0;}
// a soft footstep for your own mount: paws pad, hooves clop, the drake thuds (quiet, a few per second)
const M3S={t:0};
function m3Step(k,front,gal){if(typeof AU==='undefined'||!AU.ctx||!AU.sfx||typeof ws2Thump!=='function')return;if(now-M3S.t<.07)return;M3S.t=now;
  const t=AU.ctx.currentTime,v=.05+gal*.05;try{
  if(k==='aurelstag'){ws2Thump(t,520+Math.random()*80,260,.05,v*1.3,'triangle');ws2Noise(t,.03,'bandpass',1800,null,v*1.4,{q:2});}
  else if(k==='emberdrake'){ws2Thump(t,90,45,.12,v*2);ws2Noise(t,.06,'lowpass',500,null,v*1.4);}
  else{ws2Thump(t,140+Math.random()*30,70,.07,v*1.4);ws2Noise(t,.04,'lowpass',900,null,v*1.2);}}catch(e){}}
const M3_PER={hopper:78,greylupe:66}; // the side drawings' stride lengths (mountart.js), used to rescale the phase
const M3_RIG={
  greylupe:{up:26,stride:11,lift:6,spine:[[-15,8.5,0],[-8,9.5,0],[0,10,0],[7,10.5,1],[13,10.5,1.5]],hips:[-12,11],hw:5,thigh:[6.6,5.6],shin:3.1,seat:-4},
  aurelstag:{up:31,stride:12,lift:7,spine:[[-14,8,0],[-7,9,0],[0,9.3,0],[6,9.5,1],[12,9.5,2]],hips:[-11,10],hw:4.5,thigh:[6,5.2],shin:2.8,seat:-4},
  emberdrake:{up:21,stride:9,lift:5,spine:[[-18,8,0],[-10,10,0],[-2,11,0],[6,11,.5],[13,10.5,1]],hips:[-12,10],hw:6.5,thigh:[8,7],shin:4.4,seat:-5},
  hopper:{up:20,stride:0,lift:0,spine:[[-9,12,0],[0,13,1],[8,11,2]],hips:[-8,9],hw:6,thigh:[6,4.6],shin:4.6,seat:-1}};

// (v2.3.715, user report: "the red mount does not walk, it floats") the Emberdrake you ride: its short legs were hidden
// under the belly and went round once every 4 to 5 pictures at 30 a second, too fast to see. Longer legs, a slimmer body, wider
// steps lifted higher, and a calmer beat (cad: the stride the beat is counted by). Bosses and monsters on this body keep theirs.
const M3_RIDE={emberdrake:{up:27,stride:14,cad:20,lift:10,spine:[[-18,7,0],[-10,9,0],[-2,9.6,0],[6,9.8,.5],[13,9.8,1]],hips:[-13,12],hw:6,thigh:[7.4,6.4],shin:4.2,seat:-5}};

// (v2.3.446) O: a boss drawn on a mount's body (js/boss3d.js): its own look (L, OL), no saddle, its own key, a stride scaled
// to its size (k), and decorations (deco) added in depth order with the rest
function drawMount3d(p,k,O){const L=(O&&O.L)||MOUNT_LOOK[k],R=O&&O.R&&M3_RIG[k]?Object.assign({},M3_RIG[k],O.R):!O&&M3_RIDE[k]||M3_RIG[k];if(!L||!R)return 0;
  const key=(O&&O.key)||(p===P?'me':(p.name||'?')),c=ctx,x=p.x,y=p.y,th=m3Heading(key,!O&&typeof d8Mount==='function'?d8Mount(p):p);let mv=!!p.moving;if(!O)M3.yaw=Math.atan2((Math.cos(th)+Math.sin(th))*.7,Math.cos(th)-Math.sin(th));
  // (v2.3.518) how fast it goes (px/s, smoothed), how much of a gallop that is (0 walk .. 1 full gallop) and how fast it turns
  const LV=M3.live.get(key)||{x,y,t:now,v:0,a:th,w:0,steps:[0,0,0,0],ear:0};{const dt=Math.max(.001,Math.min(.1,now-LV.t)),d=Math.hypot(x-LV.x,y-LV.y);
    const v=d<40?d/dt:LV.v,k1=1-Math.exp(-dt*6);LV.v+=((mv?v:0)-LV.v)*k1;let da=th-LV.a;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;
    LV.w+=((da/dt)-LV.w)*k1;LV.x=x;LV.y=y;LV.t=now;LV.a=th;
    // (v2.3.579, user video: the boss turned on the spot to face the rider going round it, feet still, so it seemed to
    // slide) a boss turning where it stands steps round on its feet: the legs walk in place while it turns
    if(O&&!mv&&k!=='hopper'&&!window.B3_TURNOLD&&Math.abs(LV.w)>.45){mv=true;LV.tph=(LV.tph||0)+Math.min(2.5,Math.abs(LV.w))*dt*2.2;}}if(M3.live.size>300)M3.live.clear();M3.live.set(key,LV);
  // (v2.3.572, user report: "this boss walks like jumping") a four-legged boss walks: no gallop, a small rise and fall,
  // hardly any rocking and the feet lifted low (it galloped like a mount, and drawn boss-sized the bounce read as hops)
  const walk=!!O&&!O.run&&k!=='hopper'&&(typeof B3_WALK==='undefined'||B3_WALK);
  // (v2.3.587) O.run: an ordinary monster on a mount's body (js/mob3d.js) walks while it wanders and breaks into a run
  // when it chases (O.run is how far it may go into the gallop, 0..1)
  const gal=mv&&!walk?Math.max(0,Math.min(O&&O.run?O.run:1,(LV.v-55)/95)):0;
  const ph0=mountPhase(key,p,k)/((O&&O.k)||1)+(LV.tph||0),ph=ph0*(M3_PER[k]||66)/(4*(R.cad||R.stride||16.5)); // so the planted foot moves with the ground
  const cs=Math.cos(th),sn=Math.sin(th),OL=O&&O.OL?O.OL:k==='emberdrake'?'#2a0c08':k==='aurelstag'?'#3a2a1a':'#2a1c14';
  const Z=1.12,pt=(a,b,h)=>{a*=Z;b*=Z;h*=Z;const wx=a*cs-b*sn,wy=a*sn+b*cs;return{x:x+(wx-wy)/Math.SQRT2,y:y+(wx+wy)/(2*Math.SQRT2)-h,d:wx+wy};};
  const sideD=b=>pt(0,b,0).d-pt(0,0,0).d; // >0: that side faces the camera
  const nearB=sideD(1)>=0?1:-1;
  // the body's rise and fall with the stride
  let bob,up;if(k==='hopper'){const air=mv?Math.max(0,Math.sin(ph0)):0;bob=air*7;up=R.up+bob;}
  else if(walk&&B3_SOFT){bob=mv?Math.sin(ph*2)*.4:Math.sin(now*1.7)*.35;up=R.up+bob;}
  else{bob=mv?Math.sin(ph*2)*(1+gal*1.9):Math.sin(now*1.7)*.7;up=R.up+bob;}
  const pitch=walk&&B3_SOFT?(mv?Math.sin(ph*2+1.2)*.25:0):mv&&k!=='hopper'?Math.sin(ph*2+1.2)*(.6+gal*1.6):0; // the body rocks nose up / nose down with the stride
  c.save();c.lineJoin='round';c.lineCap='round';
  // shadow along the body
  {const s=1/(1+bob*.03),q=[];for(let i=0;i<20;i++){const t=i/20*6.283;q.push(pt(-1+Math.cos(t)*24*s,Math.sin(t)*10*s,0));}
    c.fillStyle='rgba(0,0,0,.26)';c.beginPath();q.forEach((o,i)=>i?c.lineTo(o.x,o.y+2):c.moveTo(o.x,o.y+2));c.closePath();c.fill();}
  const items=[];const add=(d,fn)=>items.push({d,fn});
  const ball=(o,r,col,dark,light)=>{const g=c.createRadialGradient(o.x-r*.35,o.y-r*.45,r*.1,o.x,o.y,r*1.05);g.addColorStop(0,light||L.light);g.addColorStop(.55,col||L.body);g.addColorStop(1,dark||L.dark);c.fillStyle=g;c.beginPath();c.arc(o.x,o.y,r,0,7);c.fill();};
  // a group of rounds with one outline around all of them
  const group=(list)=>{const ps=list.map(s=>({s,o:pt(s[0],s[1],s[2])}));c.fillStyle=OL;const ow=O&&O.smooth?1.1:1.5;if(O&&O.smooth){c.beginPath();for(const q of ps){const r=q.s[3]*Z+ow;c.moveTo(q.o.x+r,q.o.y);c.arc(q.o.x,q.o.y,r,0,7);}c.fill();}else for(const q of ps){c.beginPath();c.arc(q.o.x,q.o.y,q.s[3]*Z+ow,0,7);c.fill();}
    ps.sort((A,B)=>A.o.d-B.o.d);
    // (v2.3.453) a boss's body is one smooth piece: the rounds share one light (lit back, dark belly) instead of each
    // shining on its own like a string of beads; rounds with their own colours (a muzzle, a tail tuft) still shine alone
    if(O&&O.smooth){const pl=ps.filter(q=>!q.s[4]);if(pl.length){let t=1e9,b=-1e9;for(const q of pl){const r=q.s[3]*Z;t=Math.min(t,q.o.y-r);b=Math.max(b,q.o.y+r);}
        const g=c.createLinearGradient(0,t,0,b);g.addColorStop(0,L.light);g.addColorStop(.4,L.body);g.addColorStop(1,L.dark);c.fillStyle=g;c.beginPath();
        for(const q of pl){c.moveTo(q.o.x+q.s[3]*Z,q.o.y);c.arc(q.o.x,q.o.y,q.s[3]*Z,0,7);}c.fill();}
      for(const q of ps)if(q.s[4])ball(q.o,q.s[3]*Z,q.s[4],q.s[5],q.s[6]);return;}
    for(const q of ps)ball(q.o,q.s[3]*Z,q.s[4],q.s[5],q.s[6]);};
  // (v2.3.453) a boss's limb is drawn tapered and rounded (thick at the body, slim at the foot) with a soft light down
  // its front, so the legs read as muscle and not as sticks
  const limb=(pts,w,col)=>{const o=pts.map(q=>pt(q[0],q[1],q[2]));w*=Z;
    if(((O&&O.smooth)||m3LimbSmooth)&&o.length>1){const n=o.length-1,W=i=>w*(1.3-.6*i/n)/2,L2=[],R2=[];
      for(let i=0;i<=n;i++){const a=o[Math.max(0,i-1)],b=o[Math.min(n,i+1)];let dx=b.x-a.x,dy=b.y-a.y;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const r=W(i);L2.push([o[i].x-dy*r,o[i].y+dx*r]);R2.push([o[i].x+dy*r,o[i].y-dx*r]);}
      const path=()=>{c.beginPath();c.moveTo(L2[0][0],L2[0][1]);for(let i=1;i<=n;i++){const p0=L2[i-1],p1=L2[i];if(i<n){const m1=[(p1[0]+L2[i+1][0])/2,(p1[1]+L2[i+1][1])/2];c.quadraticCurveTo(p1[0],p1[1],m1[0],m1[1]);}else c.lineTo(p1[0],p1[1]);}
        const e=o[n],ea=Math.atan2(L2[n][1]-e.y,L2[n][0]-e.x);c.arc(e.x,e.y,W(n),ea,ea+Math.PI,true);
        for(let i=n-1;i>=0;i--){const p1=R2[i];if(i>0){const m1=[(p1[0]+R2[i-1][0])/2,(p1[1]+R2[i-1][1])/2];c.quadraticCurveTo(p1[0],p1[1],m1[0],m1[1]);}else c.lineTo(p1[0],p1[1]);}
        const s0=o[0],sa=Math.atan2(R2[0][1]-s0.y,R2[0][0]-s0.x);c.arc(s0.x,s0.y,W(0),sa,sa+Math.PI,true);c.closePath();};
      path();c.fillStyle=col;c.fill();c.strokeStyle=OL;c.lineWidth=1.2;c.stroke();
      c.strokeStyle='rgba(255,255,255,.13)';c.lineWidth=Math.max(1,w*.22);c.beginPath();o.forEach((q,i)=>{const x=q.x-W(i)*.45,y=q.y-W(i)*.2;i?c.lineTo(x,y):c.moveTo(x,y);});c.stroke();
      return o;}c.strokeStyle=OL;c.lineWidth=w+3;c.beginPath();o.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.stroke();
    c.strokeStyle=col;c.lineWidth=w;c.beginPath();o.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.stroke();return o;};
  const taper=(ch,w0,w1,col,hi)=>{const o=ch.map(q=>pt(q[0],q[1],q[2]+(hi?1.5:0))),n=o.length-1;
    for(const pass of hi?[1]:[0,1])for(let i=0;i<n;i++){const w=(w0+(w1-w0)*i/n)*Z;c.strokeStyle=pass?col:OL;c.lineWidth=pass?w:w+3;c.beginPath();c.moveTo(o[i].x,o[i].y);c.lineTo(o[i+1].x,o[i+1].y);c.stroke();}};
  const poly=(pts,fill,stroke,lw)=>{const o=pts.map(q=>pt(q[0],q[1],q[2]));c.beginPath();o.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1.3;c.stroke();}return o;};
  const topAt=(a)=>{let best=R.spine[0];for(const s of R.spine)if(Math.abs(s[0]-a)<Math.abs(best[0]-a))best=s;return up+best[2]+best[1];};

  // (v2.3.801) the steed you ride drawn anew (js/mountnew.js); bosses and monsters on these bodies keep their own
  const N=!O&&!window.MOUNT_OLDART&&typeof MTN!=='undefined'?MTN[k]:null,G=N?{pt,add,up,topAt,sideD,nearB,mv,ph,ph0,gal,v:mtV(th,p,mv,key),spine:()=>R.spine.map(q=>[q[0],0,up+q[2],q[1]])}:null;

  // ---- legs ----
  if(k==='hopper'){const air=mv?Math.max(0,Math.sin(ph0)):0,reach=mv?Math.max(0,Math.sin(ph0+.6)):0;
    {const land=air<=0;if(mv&&land&&!LV.steps[0]&&!(O&&O.noDust)){for(const bb of [-6,6]){const f0=pt(-5,bb,0);if(MART&&MART.dust)MART.dust.push({x:f0.x,y:f0.y,t0:now,r:rnd(3,5)});}if(!O&&p===P)m3Step(k,false,.6);}LV.steps[0]=mv&&land?1:0;}
    for(const b of [-1,1]){const sd=sideD(b*6),dk=sd<0;
      // big hind foot and thigh: tucked under on landing, stretched back in the air
      add(pt(-8,b*7,0).d-.5,()=>{if(N)return N.hind(G,b,dk,air);const ha=-8,fa=-5-air*8,fl=air*4;limb([[ha,b*7,up-6],[ha-3+air*2,b*7.5,up-12+air*3],[fa,b*7.5,fl]],R.thigh[0],dk?L.dark:L.body);
        limb([[fa-2,b*7.5,fl],[fa+9-air*3,b*7.5,fl+air*3]],5.5,dk?L.dark:L.body);});
      // small front paws reach forward in the air
      add(pt(9,b*4.5,0).d,()=>{if(N)return N.fore(G,b,dk,reach,air);const fa=11+reach*6,fl=air*6;limb([[9,b*4.5,up-5],[10+reach*3,b*4.6,up-12+reach*2],[fa,b*4.6,fl]],4.6,dk?L.dark:L.body);
        const o=pt(fa+1.5,b*4.6,fl);c.fillStyle=L.belly;c.beginPath();c.ellipse(o.x,o.y,3.2,1.9,0,0,7);c.fill();});}}
  else{const beats=[[R.hips[0],-1,0],[R.hips[1],-1,Math.PI*.5],[R.hips[0],1,Math.PI],[R.hips[1],1,Math.PI*1.5]],strd=R.stride*(.55+gal*.45),lft=R.lift*(walk&&B3_SOFT?.42:.6+gal*.55);
    beats.forEach(([ha,b,o],li)=>{const front=ha>0,s=Math.sin(ph+o),cc=Math.cos(ph+o),sw=mv?s*strd:0,lf=mv?Math.max(0,cc)*lft:0,hipUp=up-3+(front?pitch:-pitch)*.5,bb=b*R.hw;
      const dk=sideD(bb)<0;
      // a foot coming down: a puff of dust and (for your own mount) a soft step
      const down=mv&&cc<=0;if(down&&!LV.steps[li]&&!(O&&O.noDust)){const f0=pt(ha+sw,bb,0);if(MART&&MART.dust&&Math.random()<.75)MART.dust.push({x:f0.x+rnd(-1.5,1.5),y:f0.y,t0:now,r:rnd(2,3.6)+gal*1.6});if(!O&&p===P)m3Step(k,front,gal);}
      LV.steps[li]=down?1:0;
      add(pt(ha,bb,hipUp).d,()=>{const fa=ha+sw,col=O&&O.legs?O.legs[dk?1:0]:dk?L.dark:L.body,H2=hipUp+2;let J;
        if(front)J=[[ha,bb,H2],[ha-1.2+sw*.3,bb,H2*.5+lf*.45],[fa-lf*.55,bb,4+lf*1.05],[fa,bb,lf]];          // shoulder, elbow, wrist, paw
        else J=[[ha,bb,H2],[ha+3.2+sw*.35,bb,H2*.6+lf*.35],[ha-3.6+sw*.8-lf*.35,bb,H2*.3+lf*.55],[fa,bb,lf]]; // hip, stifle, hock, paw
        if(N)return N.leg(G,J.map(q=>pt(q[0],q[1],q[2])),front,dk,pt(fa+2.2,bb,lf));
        const tl=m3LimbSmooth;m3LimbSmooth=true;let o;try{o=limb(J,R.thigh[front?1:0]*1.05,col);}finally{m3LimbSmooth=tl;}
        const f=o[3];
        // hoof, paw or claws
        if(k==='emberdrake'){c.fillStyle=L.dark;c.beginPath();c.ellipse(f.x,f.y,3.8,2.2,0,0,7);c.fill();c.fillStyle='#f0e0c0';for(const dd of [-1.6,0,1.6]){const q=pt(fa+2.6,bb+dd,lf);c.beginPath();c.arc(q.x,q.y,.85,0,7);c.fill();}}
        else if(k==='aurelstag'){c.fillStyle='#4a3a2a';c.strokeStyle=OL;c.lineWidth=1;c.beginPath();c.ellipse(f.x,f.y,2.8,1.8,0,0,7);c.fill();c.stroke();const q=pt(fa+1.6,bb,lf);c.strokeStyle='#2a1a10';c.beginPath();c.moveTo(f.x,f.y);c.lineTo(q.x,q.y);c.stroke();}
        else{c.fillStyle=L.dark;c.strokeStyle=OL;c.lineWidth=1;c.beginPath();c.ellipse(f.x,f.y,3.4,2,0,0,7);c.fill();c.stroke();c.strokeStyle='rgba(0,0,0,.35)';for(const dd of [-1,1]){const q=pt(fa+2.6,bb+dd,lf),q0=pt(fa+1,bb+dd,lf);c.beginPath();c.moveTo(q0.x,q0.y);c.lineTo(q.x,q.y);c.stroke();}}});});}

  // ---- tail ----
  {const tw=mv?ph*1.5:now*(k==='greylupe'?5.5:2);
    if(N)N.tail(G);else if(O&&O.noTail){} // (v2.3.588) a boar on the wolf body draws its own little tail
    else if(k==='greylupe'){const ch=[];for(let i=0;i<7;i++){const t=i/6;ch.push([-18-t*19,Math.sin(tw-i*.7)*t*4.5,up+4-t*2+Math.sin(tw-i*.5)*t*2.5]);}
      add(pt(-19,0,up).d-.2,()=>{taper(ch,8.5,3,L.mane);taper(ch.slice(0,5),2.4,1,'rgba(150,156,168,.55)',true);});}
    else if(k==='emberdrake'){const ch=[];for(let i=0;i<9;i++){const t=i/8;ch.push([-19-t*32,Math.sin(tw-i*.6)*t*7,up+2-t*9,6.5-t*4.6]);}
      add(pt(-21,0,up).d-.2,()=>{taper(ch,12,3.2,L.body);taper(ch.slice(0,7),3,1.2,(O&&O.tailHi)||'rgba(240,120,90,.5)',true);const e=ch[8],tip=pt(e[0]-6,e[1],e[2]),a1=pt(e[0]-1,e[1]+3.5,e[2]),a2=pt(e[0]-1,e[1]-3.5,e[2]),b1=pt(e[0]-1,e[1],e[2]+3.5);
        c.fillStyle=L.dark;c.strokeStyle=OL;c.lineWidth=1.3;c.beginPath();c.moveTo(tip.x,tip.y);c.lineTo(a1.x,a1.y);c.lineTo(b1.x,b1.y);c.lineTo(a2.x,a2.y);c.closePath();c.fill();c.stroke();});}
    else if(k==='aurelstag')add(pt(-17,0,up).d-.2,()=>group([[-17,0,up+4+Math.sin(tw)*.8,3.8,'#fffaf0','#e8dcc0','#ffffff']]));
    else add(pt(-20,0,up).d-.2,()=>group([[-20,0,up+3,5.5,L.belly,'#e0d0b8','#ffffff']]));}

  // ---- wings (Emberdrake): folded at the sides, they lift and beat as it runs ----
  if(N){if(N.wings)N.wings(G);}else if(k==='emberdrake'&&!(O&&O.noWings)){const beat=mv?Math.sin(ph*1.5)*.5+.3:Math.sin(now*1.2)*.08; // (v2.3.588) O.noWings: a lizard on this body
    for(const b of [-1,1]){const dk=sideD(b)<0,W=b*1;
      // (v2.3.454) a boss's wings: real bat-like wings, a bony arm and fingers with thin skin stretched between them,
      // the free edge scalloped between the finger tips, and light glowing through the skin
      if(O&&O.wings){add(pt(2,b*9,up).d+(dk?-.4:.4),()=>{const top=topAt(2),sh=[3,W*8,top-2],wr=[-3,W*(13+beat*4),top+17+beat*13],
          tips=[[-12,W*(18+beat*6),top+14+beat*10],[-21,W*(17+beat*5),top+12+beat*9],[-28,W*(13+beat*3),top+4+beat*4]],root=[-12,W*7.5,top-3];
          const P2=[sh,wr,...tips,root].map(q=>pt(...q)),[S,Wr,T1,T2,T3,Rt]=P2;
          const sc=(a,z,k)=>({x:(a.x+z.x)/2+(Wr.x-(a.x+z.x)/2)*k,y:(a.y+z.y)/2+(Wr.y-(a.y+z.y)/2)*k});
          c.beginPath();c.moveTo(S.x,S.y);c.lineTo(Wr.x,Wr.y);c.lineTo(T1.x,T1.y);let q=sc(T1,T2,.3);c.quadraticCurveTo(q.x,q.y,T2.x,T2.y);q=sc(T2,T3,.3);c.quadraticCurveTo(q.x,q.y,T3.x,T3.y);
          q=sc(T3,Rt,.35);c.quadraticCurveTo(q.x,q.y,Rt.x,Rt.y);c.closePath();
          const g=c.createLinearGradient(Wr.x,Wr.y,(T2.x+Rt.x)/2,(T2.y+Rt.y)/2);const wc=(O&&O.wingCol)||['#5a140e','#7a1e14','#8a2a14','#c8461e'];g.addColorStop(0,dk?wc[0]:wc[1]);g.addColorStop(1,dk?wc[2]:wc[3]);
          c.fillStyle=g;c.globalAlpha=(c.globalAlpha||1)*.92;c.fill();c.globalAlpha/=.92;c.strokeStyle=OL;c.lineWidth=1.2;c.stroke();
          for(const [T,w] of [[T1,1.5],[T2,1.3],[T3,1.2]]){c.strokeStyle=OL;c.lineWidth=w+1.6;c.beginPath();c.moveTo(Wr.x,Wr.y);c.lineTo(T.x,T.y);c.stroke();c.strokeStyle=L.dark;c.lineWidth=w;c.stroke();}
          c.strokeStyle=OL;c.lineWidth=4.6;c.beginPath();c.moveTo(S.x,S.y);c.lineTo(Wr.x,Wr.y);c.stroke();c.strokeStyle=L.body;c.lineWidth=3;c.stroke();
          const cl=pt(wr[0]+2.5,wr[1]*1.02,wr[2]+2.5);c.fillStyle='#f0e0c0';c.strokeStyle=OL;c.lineWidth=.8;c.beginPath();c.moveTo(Wr.x-1.2,Wr.y);c.lineTo(cl.x,cl.y);c.lineTo(Wr.x+1.2,Wr.y);c.closePath();c.fill();c.stroke();});continue;}
      add(pt(2,b*9,up).d+(dk?-.4:.4),()=>{const top=topAt(2),sh=[3,W*8,top-2];
        const tips=[[-5,W*(13+beat*4),top+16+beat*12],[-13,W*(15+beat*5),top+10+beat*8],[-20,W*(13+beat*4),top+13+beat*10],[-24,W*10,top+2]];
        poly([sh,...tips,[-8,W*8,top-3]],dk?'#6a1a12':'#8a2418',OL,1.4);c.strokeStyle='#4a1008';c.lineWidth=1;for(const t of tips.slice(0,3)){const a0=pt(...sh),a1=pt(...t);c.beginPath();c.moveTo(a0.x,a0.y);c.lineTo(a1.x,a1.y);c.stroke();}});}}

  // ---- body ----
  add(pt(0,0,up).d,()=>{if(N)return N.body(G);const sp=[];R.spine.forEach((q,i)=>{sp.push([q[0],0,up+q[2],q[1]]);if(i>0&&i<R.spine.length-1||k==='hopper')for(const b of [-1,1])sp.push([q[0],b*q[1]*.42,up+q[2]-1.2,q[1]*.8]);});group(sp);
    if(k==='hopper')group([[-10,nearB*6,up-3,8.5]]); // the near haunch
    // a soft light along the back
    if(O&&O.smooth){const sp2=R.spine.slice(1,-1).map(s=>[s[0],0,up+s[2]+s[1]*.62]);c.strokeStyle='rgba(255,255,255,.13)';c.lineWidth=3.2*Z;c.beginPath();sp2.map(q=>pt(...q)).forEach((o,i)=>i?c.lineTo(o.x,o.y):c.moveTo(o.x,o.y));c.stroke();}
    else{c.fillStyle='rgba(255,255,255,.16)';}if(!(O&&O.smooth))for(const s of R.spine.slice(1,-1)){const o=pt(s[0],0,up+s[2]+s[1]*.55);c.beginPath();c.ellipse(o.x,o.y,s[1]*.45,s[1]*.22,0,0,7);c.fill();}
    if(k==='emberdrake'&&!(O&&O.noSpikes)){c.fillStyle=L.dark;c.strokeStyle=OL;c.lineWidth=1.1;for(let i=0;i<6;i++){const a=-16+i*5.2,t=topAt(a)-1;poly([[a-2.4,0,t],[a-.6,0,t+6.5-Math.abs(i-2.5)*.6],[a+2.4,0,t]],L.dark,OL,1.1);}}
    if(k==='aurelstag'){c.fillStyle='rgba(255,255,255,.6)';for(const [a,b] of [[-9,2],[-4,-2],[-12,-1]]){const o=pt(a,b,topAt(a)-1.5);c.beginPath();c.arc(o.x,o.y,1.4,0,7);c.fill();}}});

  // ---- saddle: blanket over the back and down the near side, the seat, a stirrup ----
  const sa=R.seat,top=topAt(sa);
  if(!O)add(pt(0,0,up).d+.01,()=>{const ring=(rx,ry,h)=>{const q=[];for(let i=0;i<18;i++){const t=i/18*6.283;q.push([sa+Math.cos(t)*rx,Math.sin(t)*ry,h]);}return q;};
    // the drape on the near side
    const nb=nearB*8.5;poly([[sa-10,nb,top-2.5],[sa+10,nb,top-2.5],[sa+8.5,nb*1.08,top-11],[sa-8.5,nb*1.08,top-11]],L.blanket,OL,1.2);
    limb([[sa-8.5,nb*1.09,top-10],[sa+8.5,nb*1.09,top-10]],1.6,L.trim);
    poly(ring(11,8.6,top-1.5),L.blanket,OL,1.2);c.strokeStyle=L.trim;c.lineWidth=1.4;{const o=ring(9.5,7.2,top-1.2).map(q=>pt(...q));c.beginPath();o.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();c.stroke();}
    if(!N||M3.icon){poly(ring(7,5,top),'#5a3a22',OL,1.1);c.fillStyle='rgba(255,255,255,.18)';{const o=pt(sa+1.5,0,top+.4);c.beginPath();c.ellipse(o.x,o.y,3,1.3,0,0,7);c.fill();}} // under a rider the seat is never seen
    limb([[sa+1,nearB*8.8,top-4],[sa+1.5,nearB*9.2,top-15]],1,'#3a2a1a');const st=pt(sa+1.5,nearB*9.2,top-16.5);c.strokeStyle=L.trim;c.lineWidth=1.4;c.beginPath();c.arc(st.x,st.y,1.8,0,7);c.stroke();});

  // ---- (v2.3.513, user request: "not like a real ride") the rider sits astride and faces where the mount goes ----
  // the legs belong to the mount's 3D space: each thigh over its side of the back, the knee bent forward, the shin down the
  // flank to the stirrup, the boot in it pointing ahead. The far leg goes in with the body (the body hides all but the
  // thigh over the back); the near one is drawn after the rider, over the saddle blanket.
  const both=!O&&!M3.icon&&!window.DIR8_OFF&&Math.abs(Math.cos(M3.yaw))<.3; // (v2.3.821) straight on or straight from behind: a leg down each side
  const riderLeg=(b,rc,full)=>{const dk=b!==nearB&&!full,pc=rc&&rc.pant||'#4a3a2e',bc=rc&&rc.boot||'#3a2a20',sh=(col,v)=>typeof shade==='function'?shade(col,v):col;
    // (v2.3.572, user request) the thigh starts low, at the rider's seat (it came out of the waist)
    const hip=[sa,b*4.6,top-6],knee=[sa+6.5,b*8.8,top-8.5],ankle=[sa+2,b*9.4,top-16],toe=[sa+6.5,b*9.4,top-16.7];
    limb([hip,knee],5,dk?sh(pc,-22):pc);
    // (v2.3.572, user report: "the leg comes from the neck") the far leg is only its thigh over the back: its shin and boot hang
    // behind the body, and drawn they poked out under the chest, as if the leg grew from the mount's neck
    if(dk)return;
    limb([knee,ankle],4.2,pc);limb([ankle,toe],3.6,bc);
    if(!dk){c.fillStyle='rgba(255,255,255,.14)';const k0=pt(...knee);c.beginPath();c.arc(k0.x-.6,k0.y-.8,1.6,0,7);c.fill();}};
  if(!O){if(!M3.icon)add(pt(sa,-nearB*6,top-6).d,()=>riderLeg(-nearB,M3.rcLast&&M3.rcLast.get(key)));M3.legs=true;
    const h0=pt(0,0,up),h1=pt(10,0,up),hx=h1.x-h0.x,hy=h1.y-h0.y;M3.rf=Math.abs(hx)>1.2?(hx>0?1:-1):(p.face<0?-1:1);M3.rb=hy<-2.5;
    const s0=pt(sa,0,0);M3.seat={dx:s0.x-x,dy:s0.y-y};
    // the rider rides the stride a beat late (the body goes up, the rider follows), leans forward at a gallop and into turns
    M3.cur={bob:mv?Math.sin(ph*2-.9)*(.5+gal*1.6):0,pitch:gal*.16+(mv?.03:0),roll:Math.max(-.14,Math.min(.14,-LV.w*.045))*(mv?1:0)};}
  // ---- neck and head ----
  M3.galNow=gal;const H=m3Head(k,L,R,up-((O&&O.drop)||0),mv,ph,ph0,pt,sideD); // (v2.3.453) drop: a boss carries its head low, like a hunter
  if(O&&O.headMod)try{O.headMod(H,{pt,sideD,L,up,mv,ph});}catch(e){} // (v2.3.454) a boss's own head shape
  const headD=pt(H.head[0],0,H.head[2]).d,front=headD>6;
  if(N)G.H=H;const drawHeadBack=()=>{if(N){if(N.back)N.back(G);return;}H.back(c,group,limb,poly,OL);};
  const drawHeadFront=()=>{if(N)return N.head(G);group(H.balls);H.face(c,OL,headD);};
  add(pt(H.neck[0],0,H.neck[1]).d,()=>{drawHeadBack();if(!front)drawHeadFront();});
  // the reins, from the seat to the mouth
  if(!O)add(pt(0,0,up).d+.02,()=>{if(N)return mtReins(G,sa,top,bob);const m=H.mouth;c.strokeStyle='#5a3a22';c.lineWidth=1;for(const b of [-1,1]){const a0=pt(sa+8,b*2.6,top+9+bob*.4),a1=pt(m[0],b*2.5,m[2]);c.beginPath();c.moveTo(a0.x,a0.y);c.quadraticCurveTo((a0.x+a1.x)/2,(a0.y+a1.y)/2+4-gal*2.5,a1.x,a1.y);c.stroke();}});

  if(O){if(front)add(headD,drawHeadFront);if(O.deco)try{O.deco({add,pt,c,up,H,headD,front,sideD,topAt,group,limb,poly,ball,taper,OL,L,R,mv,ph,ph0,nearB});}catch(e){}}
  items.sort((A,B)=>A.d-B.d);{const tl=m3LimbSmooth;if(!O)m3LimbSmooth=true;try{for(const it of items){try{it.fn();}catch(e){}}}finally{m3LimbSmooth=tl;}}
  c.restore();
  // a head that faces you is drawn after the rider, in front of the rider's lap
  // (v2.3.513) the rider's legs, one down each side, over the saddle blanket (js/hero2.js h2RideLegs)
  if(!O)M3.pend={p,fn:()=>{c.save();c.lineJoin='round';c.lineCap='round';try{const rc=M3.rc;if(rc){(M3.rcLast||(M3.rcLast=new Map())).set(key,rc);if(M3.rcLast.size>200)M3.rcLast.clear();}const tl=m3LimbSmooth;m3LimbSmooth=true;try{if(!M3.icon){if(both)riderLeg(-nearB,rc,1);riderLeg(nearB,rc);}if(front)drawHeadFront();}finally{m3LimbSmooth=tl;}}finally{c.restore();M3.rc=null;}}};

  // dust, sparkles and embers kick up from the hind feet
  if(mv&&!(O&&O.noDust)){const h=pt(-16,0,0);if(Math.random()<.5)MART.dust.push({x:h.x+rnd(-3,3),y:h.y-1+rnd(-2,2),t0:now,r:rnd(3,6)});
    if(MART.trail&&!(O&&O.noTrail)&&(k==='aurelstag'||k==='emberdrake')&&Math.random()<.7){const t=pt(-22,0,k==='aurelstag'?up+4:up),bk=pt(-40,0,up+10);MART.trail.push({x:t.x+rnd(-4,4),y:t.y+rnd(-3,3),t0:now,k,vx:(bk.x-t.x)*.8,vy:(bk.y-t.y)*.8-rnd(8,20)});}}
  return (top+1)*Z;}

// each mount's neck and head: the rounds, what sits behind them (ears, antlers, horns, mane) and the face
function m3Head(k,L,R,up,mv,ph,ph0,pt,sideD){const eyes=(c,list,headD,col,slit)=>{for(const e of list){const o=pt(...e);if(o.d<headD-.8)continue;
      c.fillStyle=col||L.eye;c.beginPath();c.arc(o.x,o.y,1.7,0,7);c.fill();if(slit){c.fillStyle='#1a0a08';c.fillRect(o.x-.45,o.y-1.3,.9,2.6);}else{c.fillStyle='#fff';c.beginPath();c.arc(o.x+.5,o.y-.6,.6,0,7);c.fill();}}};
  const nod=mv?Math.sin(ph*2)*(1.2+(M3.galNow||0)*1.8):Math.sin(now*1.6)*.5;
  if(k==='greylupe'){const hu=up+13+nod;return{neck:[17,up+6],head:[24,0,hu],mouth:[30,0,hu-2],
    balls:[[16,0,up+5,7.5],[20,0,up+10,6.8],[24,0,hu,7.6],[30.5,0,hu-2,4.4,L.light,L.body,'#ffffff']],
    back:(c,group,limb,poly,OL)=>{c.fillStyle=L.mane;for(let i=0;i<4;i++){const w=mv?Math.sin(ph*1.5+i)*1.6:0,o=pt(12+i*3.2,w,up+10+i*2.6);c.beginPath();c.arc(o.x,o.y,3.4,0,7);c.fill();}
      for(const b of [-1,1]){const fl=m3Flick(b);poly([[22,b*3.2,hu+5],[20.5-fl*3,b*(4.6+fl*1.5),hu+14-fl*2.5],[25,b*3.6,hu+5.5]],sideD(b)<0?L.dark:L.body,OL,1.3);}},
    face:(c,OL,hd)=>{eyes(c,[[27.5,3.6,hu+2],[27.5,-3.6,hu+2]],hd);const n=pt(34.5,0,hu-1.6);c.fillStyle='#1a1a20';c.beginPath();c.arc(n.x,n.y,1.6,0,7);c.fill();}};}
  if(k==='aurelstag'){const hu=up+22+nod;return{neck:[13,up+6],head:[23,0,hu],mouth:[28.5,0,hu-2],
    balls:[[13,0,up+6,6.2],[16.5,0,up+12,5.6],[19.5,0,up+17.5,5.2],[23,0,hu,6],[28.5,0,hu-2,3.8,L.light,L.body,'#ffffff']],
    back:(c,group,limb,poly,OL)=>{for(const b of [-1,1]){const fl=m3Flick(b);const ear=[[21,b*3.5,hu+3],[18.5-fl*2,b*(9+fl*1.5),hu+6+fl*2],[22,b*4.5,hu+5]];poly(ear,sideD(b)<0?L.dark:L.body,OL,1.2);
        for(const br of [[[21.5,b*2.4,hu+4],[19.5,b*5,hu+13],[16,b*7,hu+22]],[[19.5,b*5,hu+13],[23.5,b*8.5,hu+19]],[[17.8,b*6,hu+18],[12,b*10,hu+23]],[[16,b*7,hu+22],[17,b*5,hu+28]]])limb(br,2.2,L.horn);
        const tp=pt(16,b*7,hu+22);c.fillStyle='#fff6c8';c.beginPath();c.arc(tp.x,tp.y,1.2,0,7);c.fill();}},
    face:(c,OL,hd)=>{eyes(c,[[25.5,3.4,hu+1.5],[25.5,-3.4,hu+1.5]],hd);const n=pt(31.8,0,hu-1.8);c.fillStyle='#3a2a1a';c.beginPath();c.arc(n.x,n.y,1.4,0,7);c.fill();}};}
  if(k==='emberdrake'){const hu=up+12+nod;return{neck:[16,up+5],head:[25,0,hu],mouth:[34,0,hu-2],
    balls:[[16,0,up+5,7.4],[20.5,0,up+9,6.4],[25,0,hu,6.8],[31.5,0,hu-1.2,4.6],[36,0,hu-1.8,3.6]],
    back:(c,group,limb,poly,OL)=>{for(const b of [-1,1])limb([[23,b*3,hu+4.5],[18,b*4.2,hu+9],[13.5,b*4.8,hu+11]],2.6,L.horn);},
    face:(c,OL,hd)=>{eyes(c,[[28,3.6,hu+2],[28,-3.6,hu+2]],hd,L.eye,true);const n=pt(39,0,hu-1.6);c.fillStyle='#ffb040';c.beginPath();c.arc(n.x,n.y,1.3,0,7);c.fill();
      const m=pt(33,0,hu-4);c.strokeStyle=OL;c.lineWidth=1;const m2=pt(38.5,0,hu-3);c.beginPath();c.moveTo(m.x,m.y);c.lineTo(m2.x,m2.y);c.stroke();}};}
  // Meadow Hopper
  const hu=up+12+(mv?-Math.max(0,-Math.sin(ph0))*2:Math.sin(now*1.6)*.4),flop=mv?Math.sin(ph0-1)*.6:Math.sin(now*1.5)*.15;
  return{neck:[12,up+6],head:[16,0,hu],mouth:[22,0,hu-3],
    balls:[[16,0,hu,9.6],[21.5,0,hu-3,5.4,L.light,L.body,'#ffffff']],
    back:(c,group,limb,poly,OL)=>{for(const b of [-1,1]){const dk=sideD(b)<0,base=[13,b*3.8,hu+7],mid=[10-flop*2,b*4.6,hu+17],tip=[6-flop*5,b*5,hu+27-Math.abs(flop)*3];
      limb([base,mid,tip],7.5,dk?L.dark:L.body);if(!dk){c.strokeStyle='#e8a0a0';c.lineWidth=3;const o=[base,mid,tip].map(q=>pt(...q));c.beginPath();c.moveTo((o[0].x+o[1].x)/2,(o[0].y+o[1].y)/2);c.lineTo(o[1].x,o[1].y);c.lineTo(o[2].x*.7+o[1].x*.3,o[2].y*.7+o[1].y*.3);c.stroke();}}},
    face:(c,OL,hd)=>{eyes(c,[[20,5.2,hu+3],[20,-5.2,hu+3]],hd);const n=pt(26.6,0,hu-2.6);c.fillStyle='#c86a6a';c.beginPath();c.arc(n.x,n.y,1.5,0,7);c.fill();}};}

// every rider's mount is drawn this way; the stable's little pictures keep the side drawing
{const _side=drawMountArt;drawMountArt=function(p,k){const key=p===P?'me':(p.name||'?');
  if(String(key).startsWith('icon:')||!M3_RIG[k])return _side.apply(this,arguments);
  if(typeof heroDir4==='function')p._m8=heroDir4(p);return drawMount3d(p,k);};}
// after the rider: a head that faces the camera goes in front of the rider's lap (same size as the mount)
{const _dp=drawPlayer;drawPlayer=function(p){M3.pend=null;M3.legs=false;M3.rc=null;M3.rf=0;M3.cur=null;M3.seat=null;let r;try{r=_dp.apply(this,arguments);}finally{M3.legs=false;M3.rf=0;}const q=M3.pend;M3.pend=null;
  if(q&&q.p===p){const c=ctx,s=typeof MOUNT_SCALE!=='undefined'?MOUNT_SCALE:1;c.save();c.translate(p.x,p.y);c.scale(s,s);c.translate(-p.x,-p.y);try{q.fn();}catch(e){}finally{c.restore();}}
  return r;};}

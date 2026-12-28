"use strict";
/* ================= three pushcarts, three shapes (v2.3.725, owner request) =================
   The tiers were one plank box in three colours. Now each has its own outline:
     1 Basic Cart   a small farm barrow: open slats, hay inside, wild flowers, solid plank wheels
     2 Sturdy Cart  a merchant's cart: teal panels in iron-bound wood, a striped awning on posts, a tin bucket
     3 Grand Cart   a little carriage: a curved crimson body with gold trim, four wheels, an ivory hood, two lanterns
   Movement, tow, load steps, dust and sound stay in js/cart3d.js; this file replaces only the drawing (drawCart3d) and the
   ladder pictures at the smith (ccDrawPic), which now show the real cart. Looks only. Original artwork, drawn in code. */
const CLK={OL:'#2a1608'};
/* o: ox,oy (the cart's place on the canvas), th heading, rot wheel turn, w turning speed, mv rolling, tier, ld load 0-3, hx,hy the hands */
/* (v2.3.759, user report: the wheels seemed to turn backwards) they turned the right way, but so far between two pictures that
   the next spoke stood where the last one had been, like a wagon wheel in a film. o.s (the rolling cart) remembers the turn
   it was last drawn with, and no wheel moves more than about 0.3 of a spoke gap from one picture to the next. */
const CL_CAP=[0,.45,.31,.22];
function clSpin(o){const s=o.s;if(!s)return o.rot;const cap=CL_CAP[o.tier]||.3,d=o.rot-(s.lr===undefined?o.rot:s.lr);s.lr=o.rot;return s.vr=(s.vr===undefined?o.rot:s.vr)+Math.max(-cap,Math.min(cap,d));}
function cartLook(c,o){const {th,mv,ld}=o,turn=clSpin(o),TR=o.tier,cs=Math.cos(th),sn=Math.sin(th),I=typeof ISO!=='undefined'?ISO:.78,K=C3_K,OL=CLK.OL,t=o.t||0;
  const jig=mv?Math.sin(o.rot*2.3)*.6+Math.sin(o.rot*5.1)*.3:0,roll=mv?Math.max(-.08,Math.min(.08,-(o.w||0)*.03)):0,lift=mv?2.5:0;
  // a point on the cart: a along it (+ toward the hero), b across, h up
  const pt=(a,b,h)=>{a*=K;b*=K;h*=K;const hh=h+jig+roll*b*1.2+(a>4?(a-4)*.12*lift:0),wx=a*cs-b*sn,wy=a*sn+b*cs;return {x:o.ox+(wx-wy)*I,y:o.oy+(wx+wy)*I/2-hh,d:wx+wy};};
  const dep=(a,b)=>K*(a*(cs+sn)+b*(cs-sn)),fA=cs+sn>0?1:-1,fB=cs-sn>0?1:-1; // which end and which side face the camera
  const items=[],add=(d,fn)=>items.push([d,fn]);
  const path=(q,open)=>{c.beginPath();for(let i=0;i<q.length;i++){const v=pt(q[i][0],q[i][1],q[i][2]);i?c.lineTo(v.x,v.y):c.moveTo(v.x,v.y);}if(!open)c.closePath();};
  const poly=(q,fill,lw,st)=>{path(q);c.fillStyle=fill;c.fill();if(lw!==0){c.strokeStyle=st||OL;c.lineWidth=lw||1.2;c.stroke();}};
  const line=(q,col,w,edge)=>{path(q,1);if(edge){c.strokeStyle=OL;c.lineWidth=w+edge;c.stroke();}c.strokeStyle=col;c.lineWidth=w;c.stroke();};
  const dot=(a,b,h,r,col,lw)=>{const v=pt(a,b,h);c.fillStyle=col;c.beginPath();c.arc(v.x,v.y,r,0,7);c.fill();if(lw){c.strokeStyle=OL;c.lineWidth=lw;c.stroke();}return v;};
  // light from the upper left: a face turned to the right of the screen is darker
  const shade=(q,na,nb)=>{const nx=(na*cs-nb*sn)-(na*sn+nb*cs),k=Math.max(0,.05+nx*.13);if(k>.02){path(q);c.fillStyle=`rgba(20,6,20,${k.toFixed(3)})`;c.fill();}};
  c.save();c.lineJoin='round';c.lineCap='round';
  {c.fillStyle='rgba(0,0,0,.24)';c.beginPath();const L=TR===3?20:TR===2?17:14,W=TR===3?14:13;for(let i=0;i<20;i++){const u=i/20*6.283,v=pt(-2+Math.cos(u)*L,Math.sin(u)*W,0);i?c.lineTo(v.x,v.y+1):c.moveTo(v.x,v.y+1);}c.closePath();c.fill();}
  // ---- pieces shared by all three ----
  const wheel=(ax,B,R,st)=>{for(const b of [-1,1]){const near=b===fB,wb=b*B;add(dep(ax,wb)*.05+(near?40:-40),()=>{const spin=-turn*C3_WR/R,at=(u,r)=>[ax+Math.cos(u)*R*r,wb,R+Math.sin(u)*R*r],ring=r=>{const q=[];for(let i=0;i<14;i++)q.push(at(i/14*6.283,r));return q;};
    const rim=ring(1);path(rim);c.strokeStyle=OL;c.lineWidth=st.tw+2;c.stroke();if(st.disc){c.fillStyle=near?st.disc:'#5a3818';c.fill();}c.strokeStyle=near?st.tyre:st.tyreD;c.lineWidth=st.tw;c.stroke();
    if(st.disc){for(const k of [-.36,.36]){const n=[Math.cos(spin)*k,Math.sin(spin)*k],e=[Math.cos(spin+1.571)*.88,Math.sin(spin+1.571)*.88];line([[ax+(n[0]+e[0])*R,wb,R+(n[1]+e[1])*R],[ax+(n[0]-e[0])*R,wb,R+(n[1]-e[1])*R]],'rgba(60,34,14,.6)',1);}
      const m=spin+.785;line([at(m,.66),at(m+3.1416,.66)],near?'#7a4c22':'#3a2410',2.2);} // the batten that holds the boards
    else{path(ring(.78));c.strokeStyle=near?st.fel:st.felD;c.lineWidth=1.8;c.stroke();for(let k=0;k<st.n;k++){const u=spin+k*6.283/st.n;line([[ax,wb,R],at(u,.78)],near?st.sp:st.felD,st.sw);if(st.gem&&near){const e=at(u,.8);dot(e[0],e[1],e[2],.8,st.gem);}}}
    const h=dot(ax,wb,R,st.hub,near?st.hubC:st.hubD,1);if(near){c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(h.x-.6,h.y-.7,.8,0,7);c.fill();}});}
    add(-35,()=>line([[ax,-B,R],[ax,B,R]],'#4a3420',1.6,1.4));};
  const sack=(a,b,h,r)=>{const v=pt(a,b,h),g=c.createRadialGradient(v.x-r*.35,v.y-r*.45,r*.1,v.x,v.y,r*1.05);g.addColorStop(0,'#f2e6c6');g.addColorStop(.55,'#ccb484');g.addColorStop(1,'#8a7448');c.fillStyle=g;c.strokeStyle=OL;c.lineWidth=1;c.beginPath();c.ellipse(v.x,v.y,r,r*.92,0,0,7);c.fill();c.stroke();
    c.beginPath();c.moveTo(v.x-1.4,v.y-r*.8);c.lineTo(v.x-2.3,v.y-r*1.35);c.lineTo(v.x+2.3,v.y-r*1.35);c.lineTo(v.x+1.4,v.y-r*.8);c.closePath();c.fillStyle='#dcc698';c.fill();c.stroke();line2(v.x-1.7,v.y-r*.86,v.x+1.7,v.y-r*.86,'#a8432f',1.3);};
  const line2=(x,y,x2,y2,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();};
  const crate=(a,b,h,s,z,col,top,band)=>{const q=[[a-s,b-s],[a+s,b-s],[a+s,b+s],[a-s,b+s]];for(const [i,j,na,nb] of [[1,2,1,0],[3,0,-1,0],[2,3,0,1],[0,1,0,-1]]){if(na?na!==fA:nb!==fB)continue;const f=[[...q[i],h],[...q[j],h],[...q[j],h+z],[...q[i],h+z]];poly(f,col,1);shade(f,na,nb);line([[...q[i],h+z*.5],[...q[j],h+z*.5]],band,1.2);}
    poly(q.map(v=>[...v,h+z]),top,1);line([[a-s,b,h+z],[a+s,b,h+z]],'rgba(60,34,14,.45)',.8);};
  const sacks=l=>l.slice().sort((p,q)=>dep(p[0],p[1])-dep(q[0],q[1])||p[2]-q[2]).forEach(q=>sack(...q));
  const shafts=(a,z,w,col,hi,knob)=>add((fA>0?28:-28),()=>{const e=[];for(const b of [-w,w]){const s=pt(a,b,z),h={x:o.hx+(pt(0,b,0).x-pt(0,0,0).x)*.35,y:o.hy};e.push(h);c.beginPath();c.moveTo(s.x,s.y);c.quadraticCurveTo((s.x+h.x)/2,(s.y+h.y)/2+2.5,h.x,h.y);c.strokeStyle=OL;c.lineWidth=3.6;c.stroke();c.strokeStyle=col;c.lineWidth=2.2;c.stroke();c.strokeStyle=hi;c.lineWidth=.7;c.stroke();}
    line2(e[0].x,e[0].y,e[1].x,e[1].y,OL,3.2);line2(e[0].x,e[0].y,e[1].x,e[1].y,col,1.8);if(knob)for(const h of e){c.fillStyle=knob;c.strokeStyle=OL;c.lineWidth=.9;c.beginPath();c.arc(h.x,h.y,1.8,0,7);c.fill();c.stroke();}});
  // the four sides of a box: f(end or side, faces the camera, its four corners, normal)
  const sides=(A0,A1,B,fn)=>{for(const [a,b,a2,b2,na,nb] of [[A0,-B,A1,-B,0,-1],[A0,B,A1,B,0,1],[A0,-B,A0,B,-1,0],[A1,-B,A1,B,1,0]]){const near=na?na===fA:nb===fB;add((near?6:-6)+(na?.1:0),()=>fn([a,b],[a2,b2],near,na,nb));}};

  if(TR===1){const A0=-11,A1=7,B=7.5,Z0=6,Z1=14;
    wheel(-2,B+2.3,7,{disc:'#b98a4c',tyre:'#7a5028',tyreD:'#3a2410',tw:2.2,hub:1.9,hubC:'#5a3818',hubD:'#2a1608'});
    add(-30,()=>poly([[A0,-B,Z0],[A1,-B,Z0],[A1,B,Z0],[A0,B,Z0]],'#5a3818'));
    // open slats: two boards with the hay showing between them, stakes standing a little proud
    sides(A0,A1,B,(p,q,near,na,nb)=>{const at=(k,z)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k,z];
      if(near)poly([at(0,Z0),at(1,Z0),at(1,Z1-1),at(0,Z1-1)],'#c99a34',0);
      for(const [z,z2,col] of [[Z0-.3,Z0+3,near?'#a8763c':'#5a3a1c'],[Z1-3.4,Z1-.2,near?'#c08e4e':'#6a4522']]){const f=[at(0,z),at(1,z),at(1,z2),at(0,z2)];poly(f,col,1.1);if(near){shade(f,na,nb);line([at(.06,z2-.8),at(.94,z2-.8)],'rgba(255,236,190,.35)',.9);}}
      if(near&&nb){const f=[at(.3,Z0+.4),at(.52,Z0+.4),at(.52,Z1-.4),at(.3,Z1-.4)];poly(f,'#dcb478',1);for(const z of [Z0+1.8,Z1-1.9]){dot(...at(.35,z),.6,'#5a3818');dot(...at(.47,z),.6,'#5a3818');}} // a lighter board nailed on as a repair
      });
    for(const [a,b] of [[A0,-B],[A1,-B],[A0,B],[A1,B]])add(dep(a,b)*.2+((a===A0?-1:1)===fA||(b<0?-1:1)===fB?12:-8),()=>{line([[a,b,Z0-1],[a,b,Z1+2.4]],'#94652f',2.2,1.6);dot(a,b,Z1+2.4,1.1,'#d8ac68');});
    // the hay: a soft heap with loose straws
    add(3,()=>{const q=[];for(let i=0;i<16;i++){const u=i/16*6.283;q.push([-2+Math.cos(u)*8.4,Math.sin(u)*6.8,Z1-2]);}poly(q,'#b8862a',0);
      const m=pt(-2,0,Z1-1.4),rx=Math.abs(cs-sn)*8.4*K*I*.98+Math.abs(cs+sn)*3.4*K*I,g=c.createLinearGradient(0,m.y-9,0,m.y+5);g.addColorStop(0,'#f4d878');g.addColorStop(1,'#c4902e');c.fillStyle=g;c.strokeStyle='#8a5e1c';c.lineWidth=1;c.beginPath();c.moveTo(m.x-rx,m.y+2);c.bezierCurveTo(m.x-rx,m.y-8,m.x+rx,m.y-8,m.x+rx,m.y+2);c.quadraticCurveTo(m.x,m.y+8,m.x-rx,m.y+2);c.fill();c.stroke();
      c.strokeStyle='#fbe9a4';c.lineWidth=.9;c.beginPath();for(let i=0;i<9;i++){const x=m.x+(i-4)*rx*.2,y=m.y-3+(i*7%4);c.moveTo(x,y);c.lineTo(x+(i%2?4:-4),y-2.6);}c.stroke();
      c.strokeStyle='#d8a840';c.beginPath();for(const s of [-1,1])for(const k of [0,1,2]){c.moveTo(m.x+s*(rx-2),m.y+k);c.lineTo(m.x+s*(rx+2.5),m.y-2+k*2.4);}c.stroke();});
    if(ld)add(4,()=>{if(ld>=2)crate(-6,-1,Z1,3.6,6.5,'#b08048','#d0a062','#7a5428');sacks(ld===1?[[-3,0,Z1+4,5.4]]:ld===2?[[2.5,1,Z1+3.6,5.2]]:[[3,2.6,Z1+3.6,5.2],[2.6,-3.4,Z1+3.6,4.8],[-3,0,Z1+10.5,4.8]]);});
    // a bunch of wild flowers tucked in at the front corner
    add(13,()=>{const v=pt(fA>0?A1-1:A0+1,fB*(B-1),Z1+1),sw=Math.sin(t*2)*.5;c.strokeStyle='#4f8a34';c.lineWidth=1.2;const fl=[[-4.4,-7,'#fff6e8'],[.2,-9.6,'#ff9db4'],[4.4,-6.6,'#fff6e8'],[-1.8,-5,'#8fb6ff']];c.beginPath();for(const [x,y] of fl){c.moveTo(v.x,v.y+1);c.lineTo(v.x+x+sw,v.y+y);}c.stroke();
      c.fillStyle='#6aa844';c.beginPath();c.ellipse(v.x-3,v.y-1,3,1.4,.6,0,7);c.ellipse(v.x+3,v.y-1,3,1.4,-.6,0,7);c.fill();
      for(const [x,y,col] of fl){c.fillStyle=col;c.beginPath();for(let k=0;k<5;k++){const u=k*1.2566,px=v.x+x+sw+Math.cos(u)*1.5,py=v.y+y+Math.sin(u)*1.5;c.moveTo(px+1.3,py);c.arc(px,py,1.3,0,7);}c.fill();c.fillStyle='#ffc838';c.beginPath();c.arc(v.x+x+sw,v.y+y,1,0,7);c.fill();}});
    shafts(A1,Z1-5,5,'#a8763c','#dcb070');}

  else if(TR===2){const A0=-13,A1=9,B=9,Z0=7,Z1=15,ZT=25.5;
    wheel(-2,B+2.5,C3_WR,{tyre:'#6c7480',tyreD:'#2a2a30',tw:2.6,fel:'#9a6634',felD:'#4a2c12',sp:'#c08a4c',sw:1.7,n:6,hub:2.5,hubC:'#aab2be',hubD:'#3a3a42'});
    add(-30,()=>poly([[A0,-B,Z0],[A1,-B,Z0],[A1,B,Z0],[A0,B,Z0]],'#4a2e14'));
    // teal panels in a wooden frame, iron corners with rivets
    sides(A0,A1,B,(p,q,near,na,nb)=>{const at=(k,z)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k,z],f=[at(0,Z0),at(1,Z0),at(1,Z1),at(0,Z1)];poly(f,near?'#8e5c2e':'#432812');if(!near)return;
      const n=nb?3:2;for(let i=0;i<n;i++){const k=.06+i*.88/n+.02,k2=.06+(i+1)*.88/n-.02,g=[at(k,Z0+1.9),at(k2,Z0+1.9),at(k2,Z1-2.1),at(k,Z1-2.1)];poly(g,'#2f8f8a',1);line([at(k+.02,Z1-3),at(k2-.02,Z1-3)],'rgba(190,255,240,.55)',.9);}
      shade(f,na,nb);line([at(0,Z1),at(1,Z1)],'#d09a58',1.9,1.4);
      for(const k of [.035,.965]){line([at(k,Z0+.3),at(k,Z1-.6)],'#7c8490',2.2,1);dot(...at(k,Z0+2),.7,'#e8eef4');dot(...at(k,Z1-2.6),.7,'#e8eef4');}});
    if(ld)add(3,()=>{if(ld>=2)crate(-7,-2,Z1-2,4,6.5,'#b08048','#d0a062','#6a4a24');sacks(ld===1?[[-3,0,Z1+1.4,5.6]]:ld===2?[[3,1,Z1+1.4,5.4]]:[[4,3.6,Z1+1.4,5.2],[3.6,-4,Z1+1.4,5],[-4,5,Z1+1.4,4.8]]);});
    // the posts, then a striped awning that slopes to both sides, its edge cut in scallops
    for(const [a,b] of [[A0+1,-B],[A1-1,-B],[A0+1,B],[A1-1,B]])add((b<0?-1:1)===fB||(a<0?-1:1)===fA?14:-7,()=>line([[a,b,Z1-1],[a,b,ZT]],'#b07a40',1.8,1.5));
    add(20,()=>{const E0=A0-1.5,E1=A1+1.5,BB=B+2.2,ZR=ZT+4.6,n=6,wv=Math.sin(t*(mv?7:1.8))*(mv?.5:.25),C=['#f6ead0','#2f9a92'],D=['#d8c8a4','#227670'];
      for(const b of [-fB,fB]){for(let i=0;i<n;i++){const a=E0+(E1-E0)*i/n,a2=E0+(E1-E0)*(i+1)/n,q=[[a,0,ZR],[a2,0,ZR],[a2,b*BB,ZT],[a,b*BB,ZT]];poly(q,b===fB?C[i%2]:D[i%2],.7,'rgba(40,24,12,.35)');}
        path([[E0,0,ZR],[E1,0,ZR],[E1,b*BB,ZT],[E0,b*BB,ZT]]);c.strokeStyle=OL;c.lineWidth=1.2;c.stroke();}
      const ea=fA>0?E1:E0;poly([[ea,-BB,ZT],[ea,0,ZR],[ea,BB,ZT]],'#e8d8b4',1.1); // the end gable
      const val=(p,q,m)=>{for(let i=0;i<m;i++){const at=(k,z)=>pt(p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k,z),A=at(i/m,ZT),Q=at((i+1)/m,ZT),M=at((i+.5)/m,ZT-3.6+wv*(i%2?1:-1));c.beginPath();c.moveTo(A.x,A.y);c.quadraticCurveTo(M.x+(A.x-M.x)*.75,M.y,M.x,M.y);c.quadraticCurveTo(M.x+(Q.x-M.x)*.75,M.y,Q.x,Q.y);c.closePath();c.fillStyle=C[i%2];c.fill();c.strokeStyle=OL;c.lineWidth=.9;c.stroke();}};
      val([ea,-BB],[ea,BB],4);val([E0,fB*BB],[E1,fB*BB],n);
      line([[E0-.6,0,ZR],[E1+.6,0,ZR]],'#c08a4c',1.7,1.3);for(const a of [E0-.6,E1+.6])dot(a,0,ZR,1.7,'#aab2be',.9);});
    // a tin bucket swinging off the back
    add(fA<0?16:-8,()=>{const sw=mv?Math.sin(o.rot*2.6)*.9:0,h=pt(A0,0,Z1-2),v=pt(A0-2.6,sw,Z1-5);line2(h.x,h.y,v.x,v.y-1,'#3a3a40',1);c.fillStyle='#9aa4b0';c.strokeStyle=OL;c.lineWidth=1;c.beginPath();c.moveTo(v.x-3.6,v.y);c.lineTo(v.x+3.6,v.y);c.lineTo(v.x+2.7,v.y+6.4);c.lineTo(v.x-2.7,v.y+6.4);c.closePath();c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.45)';c.fillRect(v.x-2.5,v.y+.8,1.2,4.6);c.fillStyle='#5a626e';c.beginPath();c.ellipse(v.x,v.y,3.6,1.2,0,0,7);c.fill();c.stroke();});
    shafts(A1,Z1-4,6,'#9a6634','#d8a868','#aab2be');}

  else if(o.sh&&typeof cdShape==='function'){const GO='#e8bc50',r=cdShape(o.sh,{c,o,pt,add,line,line2,dot,poly,path,shade,wheel,sacks,crate,shafts,dep,fA,fB,mv,t,cs,sn,OL,GO}); // (v2.3.765) js/cartshape.js
    if(o.dc)cdDraw(o.dc,{c,o,pt,add,line,dot,fA,fB,mv,t,GO,OL,...r,col:r.deco});}

  else{const A0=-15,A1=11,B=9,Z0=8,Z1=17,GO='#e8bc50',GD='#a87a26',PC=typeof CD_PAINT!=='undefined'&&CD_PAINT[o.pt||0]||{body:'#b32a3a',far:'#4e1420',end:'#9a2232',endF:'#461220',floor:'#3a0e18',fel:'#8e2230',felD:'#4a121a',shaft:'#7a2430',gable:'#6a2230',hood:[250,240,216]},GEM=PC.gem||'#7fe0f0'; // (v2.3.765) the paint: js/cartdeco.js
    const w={tyre:GO,tyreD:'#6a5420',tw:2.1,fel:PC.fel,felD:PC.felD,sp:'#f0d890',sw:1.3,hub:2.8,hubC:GO,hubD:'#6a5420'};
    wheel(-8.5,B+2.4,9,{...w,n:8});wheel(6.8,B+2,6.2,{...w,n:6,hub:2.1});
    // the body: narrow below, wide on top, both ends sweeping up
    const n=6,top=k=>Z1+Math.pow(Math.abs(k*2-1),2.4)*5.5,bot=k=>Z0+Math.pow(Math.abs(k*2-1),3)*3.2,aT=k=>A0-1.5+(A1-A0+3)*k,aB=k=>A0+3+(A1-A0-6)*k;
    add(-30,()=>poly([[A0+3,-B+2,Z0+2],[A1-3,-B+2,Z0+2],[A1-3,B-2,Z0+2],[A0+3,B-2,Z0+2]],PC.floor));
    for(const b of [-1,1]){const near=b===fB;add(near?6:-6,()=>{const up=[],dn=[];for(let i=0;i<=n;i++){const k=i/n;up.push([aT(k),b*B,top(k)]);dn.push([aB(k),b*(B-2),bot(k)]);}const f=[...up,...dn.slice().reverse()];poly(f,near?PC.body:PC.far);
      if(near){const v=pt(0,b*B,Z0),v2=pt(0,b*B,Z1+2),g=c.createLinearGradient(0,v2.y,0,v.y);g.addColorStop(0,o.pt?'rgba(255,255,255,.26)':'rgba(255,150,130,.28)');g.addColorStop(.45,o.pt?'rgba(255,255,255,0)':'rgba(255,120,120,0)');g.addColorStop(1,o.pt?'rgba(20,6,40,.34)':'rgba(50,0,24,.42)');path(f);c.fillStyle=g;c.fill();shade(f,0,b);
        const mid=(k,u)=>[aB(k)+(aT(k)-aB(k))*u,b*(B-2+2*u),bot(k)+(top(k)-bot(k))*u];
        line(dn,GD,1.4,1);const sc=[];for(let i=0;i<=12;i++){const k=.1+.8*i/12;sc.push(mid(k,.5+Math.sin(i/12*12.566)*.17));}line(sc,GO,1.1); // a gold scroll along the side
        const m=mid(.5,.5);poly([mid(.5,.86),mid(.555,.5),mid(.5,.14),mid(.445,.5)],GEM,1.1,GD);const g2=pt(...m);c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(g2.x-.7,g2.y-1.2,.8,0,7);c.fill();}
      line(up,near?GO:GD,2,1.5);});}
    for(const e of [0,1]){const near=(e?1:-1)===fA;add(near?6.1:-6.1,()=>{const f=[[aT(e),-B,top(e)],[aT(e),B,top(e)],[aB(e),B-2,bot(e)],[aB(e),-B+2,bot(e)]];poly(f,near?PC.end:PC.endF);if(near){shade(f,e?1:-1,0);const z=(top(e)+bot(e))/2,a=(aT(e)+aB(e))/2;line([[a,-5,z],[a,0,z+2.4],[a,5,z],[a,0,z-2.4],[a,-5,z]],GO,1.1);}
      line([[aT(e),-B,top(e)],[aT(e),B,top(e)]],near?GO:GD,2,1.5);for(const b of [-B,B])dot(aT(e),b,top(e)+.6,2,GO,.9);});}
    if(ld)add(3,()=>{const f=A1-5.5;if(ld>=2){crate(f,2.6,Z1-3,3.6,6,'#8a5a2c','#c08a4c',GO);}sacks(ld===1?[[f-1,0,Z1+1,5.2]]:ld===2?[[f,-4.4,Z1+1,4.8]]:[[f,-4.4,Z1+1,4.8],[f,2.4,Z1+6.4,4.6]]);});
    // the ivory hood over the back, gold ribs, its ends flaring out
    const H0=A0+.5,H1=A0+16,HR=B-.2,arch=(a,g,s)=>{const q=[];for(let i=0;i<=8;i++){const u=Math.PI*i/8,z=Math.sin(u);q.push([a+(g||0)*z,-Math.cos(u)*(HR+(s||0)),Z1+1+Math.pow(z,.8)*(13+(s||0))]);}return q;};
    add(4,()=>{const r0=arch(H0,-2.5,.4),r1=arch(H1,2.5,.4),ord=[...Array(8).keys()];if(fB<0)ord.reverse();
      const back=fA>0?r0:r1;poly(back,'#7a5a48',1);
      for(const i of ord){const m=(i+.5)/8,lit=.78+.22*Math.sin(Math.PI*m)-(fB>0?1:-1)*(m-.5)*(cs+sn)*.05,q=[r0[i],r0[i+1],r1[i+1],r1[i]],col=`rgb(${PC.hood.map(v=>Math.round(v*lit)).join()})`;poly(q,col,.8,col);}
      for(const a of [H0+5,H0+10.4])line(arch(a,0,.4),'rgba(196,150,60,.75)',1.1);
      const near=fA>0?r1:r0;poly(near,fA>0?PC.gable:o.pt?`rgb(${PC.hood.map(v=>Math.round(v*.94)).join()})`:'#f0e2bc',0);if(fA>0){const v=pt(H1,0,Z1+1),v2=pt(H1,0,Z1+14),g=c.createLinearGradient(0,v2.y,0,v.y);g.addColorStop(0,'rgba(30,4,14,.7)');g.addColorStop(1,'rgba(30,4,14,.1)');path(near);c.fillStyle=g;c.fill();}
      line([r0[fB>0?8:0],r1[fB>0?8:0]],GO,1.6,1.2);line(r0,GO,1.9,1.4);line(r1,GO,1.9,1.4);
      const e=(fA>0?r1:r0)[4];dot(e[0],e[1],e[2]+1.4,2.2,GEM,1);});
    // a lantern on a curled gold bracket at each front corner
    for(const b of [-1,1])add(b===fB?(fA>0?30:12):(fA>0?9:-7),()=>{const a=A1+.6,z=top(1),sw=mv?Math.sin(o.rot*3+b)*1.1:0,p0=pt(a,b*B,z),p1=pt(a,b*B,z+8),v=pt(a+3.6,b*B,z+7.4),x=v.x+sw,y=v.y+4.6,fl=.88+.12*Math.sin(t*9+b);
      c.beginPath();c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y);c.quadraticCurveTo((p1.x+v.x)/2,p1.y-4,v.x,v.y);c.strokeStyle=OL;c.lineWidth=2.8;c.stroke();c.strokeStyle=GO;c.lineWidth=1.4;c.stroke();
      const g=c.createRadialGradient(x,y,0,x,y,11*fl);g.addColorStop(0,'rgba(255,214,120,.6)');g.addColorStop(1,'rgba(255,200,100,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,11*fl,0,7);c.fill();
      c.fillStyle='#fff0b8';c.strokeStyle='#7a5416';c.lineWidth=1;c.beginPath();c.rect(x-2,y-2.6,4,5.2);c.fill();c.stroke();c.fillStyle=GO;c.beginPath();c.moveTo(x-3,y-2.6);c.lineTo(x,y-5.4);c.lineTo(x+3,y-2.6);c.closePath();c.fill();c.stroke();});
    shafts(A1,Z1-3,6,PC.shaft,'#e8bc50',GO);
    if(o.dc&&typeof cdDraw==='function')cdDraw(o.dc,{c,o,pt,add,line,dot,fA,fB,mv,t,A0,A1,B,Z1,H0,H1,arch,top,aT,GO,OL,col:PC});}

  items.sort((a,b)=>a[0]-b[0]);for(const it of items){try{it[1]();}catch(e){}}
  c.restore();return pt;}

/* your own cart is kept as a picture and redrawn 30 times a second while it rolls, 6 while it stands (the lanterns flicker),
   so the finer drawing costs a phone less than the old one did. Other players' whole pictures are kept by js/perfplayers.js */
const CLP={cv:null,t:-9,k:''};
function clOwn(o){const m=ctx.getTransform(),z=Math.min(4,Math.hypot(m.a,m.b)),dx=o.hx-o.ox,dy=o.hy-o.oy,k=o.tier+'|'+(o.pt||0)+'|'+(o.sh||0)+'|'+(o.dc||0)+'|'+(o.em||'')+'|'+o.ld+'|'+o.mv+'|'+z.toFixed(2),W=Math.ceil(136*z),H=Math.ceil(112*z);
  if(!(z>0))return cartLook(ctx,o);
  if(CLP.k!==k||now<CLP.t||now-CLP.t>(o.mv?.031:.16)||Math.hypot(dx-CLP.dx,dy-CLP.dy)>1.5){let cv=CLP.cv;if(!cv)cv=CLP.cv=document.createElement('canvas');const c=cv.getContext('2d');
    if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;}else{c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);}
    c.setTransform(z,0,0,z,0,0);CLP.pt=cartLook(c,{...o,ox:68,oy:80,hx:68+dx,hy:80+dy});CLP.k=k;CLP.t=now;CLP.dx=dx;CLP.dy=dy;}
  let x=o.ox-68,y=o.oy-80;if(!m.b&&!m.c){x=(Math.round(x*m.a+m.e)-m.e)/m.a;y=(Math.round(y*m.d+m.f)-m.f)/m.d;} // on whole pixels: stays sharp
  ctx.drawImage(CLP.cv,x,y,W/z,H/z);const ox=o.ox-68,oy=o.oy-80;return (a,b,h)=>{const v=CLP.pt(a,b,h);return {x:v.x+ox,y:v.y+oy,d:v.d};};}
drawCart3d=function(p){const key=p===P?'me':(p.name||'?'),s=c3State(key,p),mv=!!p.moving&&s.v>5,H=proj(p.x,p.y),Q=proj(s.x,s.y),I=typeof ISO!=='undefined'?ISO:.78,T3=cartTierOf(p);
  const o={s,ox:p.x+Q.x-H.x,oy:p.y+Q.y-H.y,th:s.th,rot:s.rot,w:s.w,mv,tier:T3,ld:c3Load(p),hx:p.x,hy:p.y-15,t:now,...(T3===3&&typeof cdOf==='function'?cdOf(p):{})},pt=p===P?clOwn(o):cartLook(ctx,o);
  if(mv){if(typeof MART!=='undefined'&&MART.dust&&Math.random()<.35){const b=Math.random()<.5?-1:1,w=pt(-2+rnd(-1.5,1.5),b*(T3===1?9.8:11.5),0),sx=w.x-p.x,sy=w.y-p.y;MART.dust.push({x:p.x+(sx/I+2*sy/I)/2,y:p.y+(2*sy/I-sx/I)/2,t0:now,r:rnd(2,3.5)});}
    if(p===P)c3Rumble(s.v);}};
// the pictures on the smith's ladder: the real cart, a little larger and sharper
ccDrawPic=function(cv){const t=+cv.dataset.tier;if(cv.width!==240){cv.width=240;cv.height=180;}const g=cv.getContext('2d');if(!g)return;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,240,180);const k=t===1?2.75:t===2?2.3:2.4;g.setTransform(k,0,0,k,0,0);
  const x=(t===1?100:t===2?104:108)/k,y=(t===1?146:t===2?152:146)/k;cartLook(g,{ox:x,oy:y,th:-.28,rot:.3,w:0,mv:false,tier:t,ld:t===3?2:1,hx:x+(t===3?40:37),hy:y+3,t:1});g.setTransform(1,0,0,1,0,0);};
{const st=document.createElement('style');st.textContent=`#panel .cctile .ccpic{width:100%;max-width:124px;height:auto;aspect-ratio:4/3}`;document.head.appendChild(st);}

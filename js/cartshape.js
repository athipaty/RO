"use strict";
/* ================= three special carts (v2.3.765, owner OK on the idea) =================
   Pumpkin coach, ice sleigh-carriage and dragon cart: whole new bodies for the Grand Cart, unlocked with boss marks, that boss's
   material and a lot of gold (CD_SHAPE below; page and saving in js/cartdeco.js). They keep their own colours; every
   ornament still fits, because each keeps the hood's place (H0 H1 arch top aT). Looks only. Original art, drawn in code.
   cdShape(id,k) is called by cartLook (js/cartlook.js) with its drawing tools k instead of the carriage. */
const CD_SHAPE=[
  {n:'Carriage',th:'รถม้า'},
  {n:'Pumpkin coach',th:'ฟักทอง',gold:200000,boss:'harvestmatron',marks:15,mats:{sheafstraw:40,windfall:40}},
  {n:'Ice carriage',th:'น้ำแข็ง',gold:400000,boss:'hrimfang',marks:20,mats:{rimescale:40,shard:40}},
  {n:'Dragon cart',th:'มังกร',gold:800000,boss:'cinderwyrm',marks:30,mats:{pyrecore:40,cinderscale:40}}];
function cdShape(id,k){const {c,o,pt,add,line,line2,dot,poly,path,shade,wheel,sacks,crate,shafts,dep,fA,fB,mv,t,cs,sn,OL,GO}=k,ld=o.ld;
  const glow=(x,y,r,rgb,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();};
  const spark=(x,y,r,col)=>{c.fillStyle=col||'#fff';c.beginPath();for(let i=0;i<8;i++){const u=i*Math.PI/4,q=i%2?r*.28:r;c.lineTo(x+Math.cos(u)*q,y+Math.sin(u)*q);}c.closePath();c.fill();};
  const mk=(H0,H1,HR,Z,HH)=>(a,g,s)=>{const q=[];for(let i=0;i<=8;i++){const u=Math.PI*i/8,z=Math.sin(u);q.push([a+(g||0)*z,-Math.cos(u)*(HR+(s||0)),Z+Math.pow(z,.8)*(HH+(s||0))]);}return q;};

  if(id===1){ // ---- the pumpkin: a ribbed round body with lit windows, on vine-green wheels with a curl of vine on top
    const A0=-15,A1=11,B=9,Z0=7,Z1=17,C0=-3.6,RA=12.6,RB=11.4,RZ=12.6,ZC=19.5;
    const w={tyre:'#6fae3c',tyreD:'#2e4e1c',tw:2.5,fel:'#3f7a2a',felD:'#234618',sp:GO,sw:1.3,hub:2.8,hubC:GO,hubD:'#6a5420'};
    wheel(-9,B+3.2,8.6,{...w,n:8});wheel(7.6,B+1,6,{...w,n:6,hub:2.1});
    add(-30,()=>{poly([[A0+3,-7,Z0],[A1,-7,Z0],[A1,7,Z0],[A0+3,7,Z0]],'#7a4a22');});
    // the driver's step in front, where the load sits
    add(fA>0?12:-12,()=>{const f=[[4,-7,Z0],[A1+1,-7,Z0],[A1+1,7,Z0],[4,7,Z0]];for(const [q,na,nb] of [[[[4,fB*7,Z0],[A1+1,fB*7,Z0],[A1+1,fB*7,Z0+4.6],[4,fB*7,Z0+4.6]],0,fB],...(fA>0?[[[[A1+1,-7,Z0],[A1+1,7,Z0],[A1+1,7,Z0+4.6],[A1+1,-7,Z0+4.6]],1,0]]:[])]){poly(q,'#a8682e',1.2);shade(q,na,nb);line([q[3],q[2]],GO,1.7,1.4);}
      poly(f.map(v=>[v[0],v[1],Z0+4.6]),'#c88a44',1);if(ld)sacks(ld===1?[[9,0,Z0+7.6,4.6]]:ld===2?[[8.6,-3.4,Z0+7.6,4.5],[8.8,3.6,Z0+7.4,4.2]]:[[8.6,-3.4,Z0+7.6,4.5],[8.8,3.6,Z0+7.4,4.2],[8.6,.2,Z0+12.4,4]]);});
    // a point on the pumpkin: p around it, l up; the ribs press in between the lobes
    const n=10,at=(p,l,r)=>{const u=p/6.2832*n,rib=1-.1*Math.pow(Math.abs(Math.cos(u*Math.PI)),5),cl=Math.pow(Math.max(0,Math.cos(l)),.8);return [C0+Math.cos(p)*RA*cl*rib*(r||1),Math.sin(p)*RB*cl*rib*(r||1),ZC+Math.sin(l)*RZ*(1-.13*Math.pow(Math.max(0,Math.sin(l)),6))*(r||1)];};
    const face=p=>Math.cos(p)*(cs+sn)+Math.sin(p)*(cs-sn),lit=p=>(Math.cos(p)*cs-Math.sin(p)*sn)-(Math.cos(p)*sn+Math.sin(p)*cs);
    add(4,()=>{const L=[];for(let i=0;i<n;i++){const p0=(i+.5)/n*6.2832,p1=(i+1.5)/n*6.2832,m=(p0+p1)/2,q=[];for(let j=0;j<=8;j++)q.push(at(p0,-1.5+j*3/8));for(let j=8;j>=0;j--)q.push(at(p1,-1.5+j*3/8));
        // the bulge of the lobe itself, so the outline is round
        const mid=[];for(let j=0;j<=8;j++)mid.push(at(m,-1.5+j*3/8,1));L.push({m,q,mid,f:face(m)});}
      L.sort((a,b)=>a.f-b.f);for(const x of L){path(x.q);c.strokeStyle=OL;c.lineWidth=3;c.stroke();path(x.mid,1);c.lineWidth=3.4;c.stroke();}
      for(const x of L){if(x.f<-.5)continue;const s=Math.max(0,Math.min(1,.5-lit(x.m)*.3)),col=`rgb(${Math.round(212+43*s)},${Math.round(96+58*s)},${Math.round(20+34*s)})`;poly(x.q,col,1.2,'#a8480e');path(x.mid.slice(2,8),1);c.strokeStyle=`rgba(255,226,150,${(.12+.42*s).toFixed(2)})`;c.lineWidth=2.6;c.stroke();}
      // windows left and right, a round one behind, an arched door in front: only those that face the camera
      const win=(p,hw,l0,l1,door)=>{const f=face(p);if(f<.42)return;const q=[[p-hw,l0],[p+hw,l0],[p+hw,l1-.22],[p+hw*.62,l1-.04],[p,l1+.03],[p-hw*.62,l1-.04],[p-hw,l1-.22]].map(v=>at(v[0],v[1],1.03));
        const v=pt(...at(p,(l0+l1)/2,1.03));glow(v.x,v.y,13,'255,214,110',.4);poly(q,door?'#8a4a1c':'#ffe89a',0);if(!door){path(q);const g=c.createLinearGradient(0,v.y-8,0,v.y+8);g.addColorStop(0,'#fff6cc');g.addColorStop(1,'#ffbe4a');c.fillStyle=g;c.fill();}
        line([at(p,l0,1.04),at(p,l1,1.04)],door?'#5a2c0e':'#a8641c',1.2);if(!door)line([at(p-hw,(l0+l1)/2-.04,1.04),at(p+hw,(l0+l1)/2-.04,1.04)],'#a8641c',1.2);line([...q,q[0]],GO,1.8,1.5);if(door){const h=pt(...at(p+hw*.45,(l0+l1)/2-.06,1.06));c.fillStyle='#ffe89a';c.beginPath();c.arc(h.x,h.y,1,0,7);c.fill();}};
      win(Math.PI/2,.42,-.3,.62);win(-Math.PI/2,.42,-.3,.62);win(Math.PI,.36,-.2,.5);win(0,.4,-.4,.6,1);});
    // the stem, a leaf and a curling vine (the kitten sits here instead of the stem)
    add(8,()=>{const v=pt(C0,0,ZC+RZ*.86),g='#4f9a34';c.lineCap='round';
      const curl=(s,a)=>{c.beginPath();c.moveTo(v.x,v.y);c.bezierCurveTo(v.x+s*8,v.y-7-a,v.x+s*16,v.y-3,v.x+s*14,v.y+4);c.bezierCurveTo(v.x+s*12.6,v.y+8,v.x+s*8,v.y+5,v.x+s*10.4,v.y+2.4);};
      for(const s of [-1,1]){curl(s,s>0?2:0);c.strokeStyle=OL;c.lineWidth=3.4;c.stroke();c.strokeStyle='#7cc04a';c.lineWidth=1.8;c.stroke();}
      for(const s of [-1,1]){c.save();c.translate(v.x+s*3,v.y);c.scale(s,1);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(2,-6,9,-6,12,-1.4);c.bezierCurveTo(8,.4,5,3,0,0);c.fillStyle=g;c.fill();c.strokeStyle=OL;c.lineWidth=1.1;c.stroke();c.strokeStyle='#a4d86a';c.lineWidth=.8;c.beginPath();c.moveTo(1.6,-.8);c.lineTo(9,-2.2);c.stroke();c.restore();}
      if(o.dc!==5){c.beginPath();c.moveTo(v.x-3.4,v.y+.6);c.quadraticCurveTo(v.x-1.4,v.y-5,v.x+2,v.y-9);c.lineTo(v.x+5.4,v.y-7);c.quadraticCurveTo(v.x+2.6,v.y-3.4,v.x+3.4,v.y+.6);c.closePath();c.fillStyle='#5f8f34';c.fill();c.strokeStyle=OL;c.lineWidth=1.3;c.stroke();c.strokeStyle='#a8cc68';c.lineWidth=1;c.beginPath();c.moveTo(v.x-.6,v.y-.6);c.quadraticCurveTo(v.x+.4,v.y-4,v.x+3,v.y-7);c.stroke();}});
    // a small lantern on each front corner
    for(const b of [-1,1])add(b===fB?(fA>0?30:12):(fA>0?9:-7),()=>{const p0=pt(A1,b*6.6,Z0+4.6),p1=pt(A1+.5,b*6.6,Z0+13);line2(p0.x,p0.y,p1.x,p1.y,OL,2.8);line2(p0.x,p0.y,p1.x,p1.y,'#7cc04a',1.4);glow(p1.x,p1.y-1,10,'255,214,110',.55);c.fillStyle='#ff9a34';c.strokeStyle=OL;c.lineWidth=1;c.beginPath();c.ellipse(p1.x,p1.y-1.6,3.2,2.8,0,0,7);c.fill();c.stroke();c.fillStyle='#fff0a8';c.beginPath();c.ellipse(p1.x,p1.y-1.4,1.4,1.5,0,0,7);c.fill();});
    shafts(A1+1,Z0+2,5.4,'#5f8f34','#b8dc78',GO);
    return {A0,A1:A1,B:9.6,Z1:Z1+1.4,H0:-13,H1:6,arch:mk(-13,6,9.6,Z1-3,14),top:()=>ZC-1,aT:u=>-12+17*u,deco:{shaft:'#5f8f34',body:'#d8661a'},swagB:RB+1};}

  const n=6,H0=-14.5,H1=1;
  if(id===2){ // ---- ice: a clear blue hull with a crystal crown behind, snowflake wheels and a frosted glass hood
    const A0=-15,A1=11,B=9,Z0=8,Z1=17,NV='#1d4468',HI='#f2fcff';
    const w={tyre:'#d8f4ff',tyreD:'#4a7ea8',tw:2.2,fel:'#6ab8ea',felD:'#2e5c86',sp:'#ffffff',sw:1.5,hub:2.8,hubC:'#ffffff',hubD:'#4a7ea8',gem:'#e8faff'};
    {const v=pt(-2,0,0);c.save();c.translate(v.x,v.y);c.scale(1,.5);glow(0,0,34,'130,220,255',.4);c.restore();}
    wheel(-8.5,B+2.4,9,{...w,n:6});wheel(6.8,B+2,6.2,{...w,n:6,hub:2.1});
    const top=u=>Z1+Math.pow(Math.abs(u*2-1),2.2)*5,bot=u=>Z0+Math.pow(Math.abs(u*2-1),3)*3.6,aT=u=>A0-1.5+(A1-A0+3)*u,aB=u=>A0+4+(A1-A0-8)*u;
    add(-30,()=>poly([[A0+4,-B+2,Z0+2],[A1-4,-B+2,Z0+2],[A1-4,B-2,Z0+2],[A0+4,B-2,Z0+2]],'#2a5a84',1.1,NV));
    const F=['#8fd6f8','#b8ecff','#6fbfee','#a4e2fc','#7ccaf2','#c8f2ff'];
    for(const b of [-1,1]){const near=b===fB;add(near?6:-6,()=>{const up=[],dn=[];for(let i=0;i<=n;i++){const u=i/n;up.push([aT(u),b*B,top(u)+(i%2?2.2:0)]);dn.push([aB(u),b*(B-2),bot(u)]);}const f=[...up,...dn.slice().reverse()];poly(f,near?'#8fd6f8':'#3a78a8',1.3,NV);
      if(near){for(let i=0;i<n;i++){const m=[(up[i][0]+up[i+1][0]+dn[i][0]+dn[i+1][0])/4,b*(B-.8),(up[i][2]+dn[i][2])/2];poly([up[i],up[i+1],m],F[i%6],0);poly([up[i+1],dn[i+1],m],F[(i+2)%6],0);poly([dn[i],dn[i+1],m],'#5aaee2',0);poly([up[i],dn[i],m],F[(i+4)%6],0);line([up[i],m,dn[i+1]],'rgba(255,255,255,.55)',.8);}
        shade(f,0,b);path(f);c.strokeStyle=NV;c.lineWidth=1.3;c.stroke();
        for(let i=1;i<n;i++){const v=pt(...dn[i]),l=i%2?5.4:3.4;c.beginPath();c.moveTo(v.x-1.5,v.y-.4);c.lineTo(v.x,v.y+l);c.lineTo(v.x+1.5,v.y-.4);c.closePath();c.fillStyle='#d8f6ff';c.fill();c.strokeStyle=NV;c.lineWidth=.8;c.stroke();}}
      line(up,near?HI:'#8fc4e4',2.2,1.5);});}
    for(const e of [0,1]){const near=(e?1:-1)===fA;add(near?6.1:-6.1,()=>{const f=[[aT(e),-B,top(e)],[aT(e),B,top(e)],[aB(e),B-2,bot(e)],[aB(e),-B+2,bot(e)]];poly(f,near?'#7ccaf2':'#34709e',1.3,NV);if(near){const z=(top(e)+bot(e))/2,a=(aT(e)+aB(e))/2;shade(f,e?1:-1,0);
        const v=pt(a,0,z);c.strokeStyle='#fff';c.lineWidth=1.3;c.beginPath();for(let i=0;i<6;i++){const u=i*Math.PI/3+Math.PI/6,x=Math.cos(u),y=Math.sin(u);c.moveTo(v.x,v.y);c.lineTo(v.x+x*5.4,v.y+y*5.4);for(const s of [-.5,.5]){c.moveTo(v.x+x*3.2,v.y+y*3.2);c.lineTo(v.x+x*3.2+Math.cos(u+s)*1.9,v.y+y*3.2+Math.sin(u+s)*1.9);}}c.stroke();}
      line([[aT(e),-B,top(e)],[aT(e),B,top(e)]],near?HI:'#8fc4e4',2.2,1.5);});}
    if(ld)add(3,()=>{const f=A1-5.5;if(ld>=2)crate(f,2.6,Z1-3,3.6,6,'#5a9ccc','#a8daf4','#e8faff');sacks(ld===1?[[f-1,0,Z1+1,5.2]]:ld===2?[[f,-4.4,Z1+1,4.8]]:[[f,-4.4,Z1+1,4.8],[f,2.4,Z1+6.4,4.6]]);});
    const arch=mk(H0,H1,B-.2,Z1+1,13);
    add(4,()=>{const r0=arch(H0,-2.5,.4),r1=arch(H1,2.5,.4),ord=[...Array(8).keys()];if(fB<0)ord.reverse();poly(fA>0?r0:r1,'#6aa8d4',1,NV);
      for(const i of ord){const m=(i+.5)/8,l=.72+.28*Math.sin(Math.PI*m)-(fB>0?1:-1)*(m-.5)*(cs+sn)*.05,q=[r0[i],r0[i+1],r1[i+1],r1[i]],col=`rgb(${Math.round(196*l+16)},${Math.round(236*l+8)},${Math.round(255*Math.min(1,l+.12))})`;poly(q,col,.8,col);if(i%2)line([r0[i],[(H0+H1)/2,r0[i][1]*.94,(r0[i][2]+r1[i+1][2])/2+.4],r1[i+1]],'rgba(255,255,255,.6)',1);}
      const near=fA>0?r1:r0;poly(near,fA>0?'#28628e':'#b4e6fa',0);line([r0[fB>0?8:0],r1[fB>0?8:0]],HI,1.8,1.3);line(r0,HI,2,1.5);line(r1,HI,2,1.5);
      const e=near[4],v=pt(e[0],e[1],e[2]+2.4);c.fillStyle='#aef0ff';c.strokeStyle=NV;c.lineWidth=1;c.beginPath();c.moveTo(v.x,v.y-4.4);c.lineTo(v.x+2.6,v.y);c.lineTo(v.x,v.y+4);c.lineTo(v.x-2.6,v.y);c.closePath();c.fill();c.stroke();});
    // the crown of crystals at the back, and two small ones at the front corners
    const cry=(a,b,z,h,r,ln,la)=>{const p=pt(a,b,z),q=pt(a+(la||0),b+ln,z+h),dx=q.x-p.x,dy=q.y-p.y,s={x:p.x+dx*.72,y:p.y+dy*.72};c.lineWidth=1.2;c.strokeStyle=NV;c.beginPath();c.moveTo(p.x-r*.7,p.y);c.lineTo(s.x-r,s.y);c.lineTo(q.x,q.y);c.lineTo(s.x+r,s.y);c.lineTo(p.x+r*.7,p.y);c.closePath();const g=c.createLinearGradient(0,q.y,0,p.y);g.addColorStop(0,'#f4fdff');g.addColorStop(1,'#6fc0f0');c.fillStyle=g;c.fill();c.stroke();
      c.fillStyle='rgba(60,130,190,.38)';c.beginPath();c.moveTo(p.x+r*.1,p.y);c.lineTo(s.x+r*.2,s.y);c.lineTo(q.x,q.y);c.lineTo(s.x+r,s.y);c.lineTo(p.x+r*.7,p.y);c.closePath();c.fill();c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=.9;c.beginPath();c.moveTo(s.x+r*.2,s.y);c.lineTo(q.x,q.y);c.stroke();};
    add(fA<0?31:2.5,()=>{const l=[[-7.4,9,2.6,-3.4],[7.4,9,2.6,3.4],[-4,15,3.2,-2],[4,15,3.2,2],[0,20,3.8,0]].sort((x,y)=>dep(0,x[0])-dep(0,y[0])||x[1]-y[1]);for(const [b,h,r,ln] of l)cry(A0-1,b,top(0)-2.5,h,r,ln,-4);});
    for(const b of [-1,1])add(b===fB?(fA>0?30:12):(fA>0?9:-7),()=>{cry(A1+.8,b*B,top(1)-1,8.4,2.4,b*1.6,2.4);const v=pt(A1+2,b*(B+1),top(1)+5);glow(v.x,v.y,10,'170,236,255',.5);});
    add(64,()=>{for(let i=0;i<6;i++){const u=(t*.5+i*.37)%1,a=Math.sin(u*Math.PI),v=pt(A0+3+(i*11)%25,((i*7)%17)-8,14+((i*13)%19));c.globalAlpha=a;spark(v.x,v.y-u*3,2.8*a+.4);}c.globalAlpha=1;});
    shafts(A1,Z1-3,6,'#6ab8ea','#f2fcff','#ffffff');
    return {A0,A1,B,Z1,H0,H1,arch,top,aT,deco:{shaft:'#5aaee2',body:'#4a9cd8'}};}

  // ---- the dragon: a scaled hull, its neck and head in front, wings folded over the back as the hood, a tail behind
  const A0=-15,A1=11,B=9,Z0=8,Z1=17,DG='#1f7d62',DD='#0f3d34',DL='#4fc496',BY='#f4cf7a',WG='#e2572e',WD='#93301c',HO='#f6e6bc';
  const w={tyre:'#e8bc50',tyreD:'#5a4418',tw:2.3,fel:'#1c5e4c',felD:'#0f3a30',sp:'#ffb23e',sw:1.7,hub:3,hubC:'#ff7a34',hubD:'#5a4418'};
  wheel(-8.5,B+2.4,9,{...w,n:8});wheel(6.8,B+2,6.2,{...w,n:6,hub:2.2});
  const top=u=>Z1+Math.pow(Math.abs(u*2-1),2.4)*4.6,bot=u=>Z0+Math.pow(Math.abs(u*2-1),3)*3.4,aT=u=>A0-1.5+(A1-A0+3)*u,aB=u=>A0+3+(A1-A0-6)*u,mid=(b,u,v)=>[aB(u)+(aT(u)-aB(u))*v,b*(B-2+2*v),bot(u)+(top(u)-bot(u))*v];
  add(-30,()=>poly([[A0+3,-B+2,Z0+2],[A1-3,-B+2,Z0+2],[A1-3,B-2,Z0+2],[A0+3,B-2,Z0+2]],'#0a2a24'));
  for(const b of [-1,1]){const near=b===fB;add(near?6:-6,()=>{const up=[],dn=[],bl=[];for(let i=0;i<=n;i++){const u=i/n;up.push(mid(b,u,1));dn.push(mid(b,u,0));bl.push(mid(b,u,.26));}const f=[...up,...dn.slice().reverse()];poly(f,near?DG:DD);
    if(near){c.save();path(f);c.clip();for(let r=0;r<3;r++)for(let i=0;i<9;i++){const u=(i+(r%2?.5:0))/8.4,v=pt(...mid(b,u,.92-r*.24));c.beginPath();c.arc(v.x,v.y,3.5,0,Math.PI);c.fillStyle=r===0?'#2f9c7a':r===1?'#278a6c':'#1f7a60';c.fill();c.strokeStyle='rgba(8,44,36,.75)';c.lineWidth=1;c.stroke();c.strokeStyle='rgba(150,255,214,.4)';c.lineWidth=.8;c.beginPath();c.arc(v.x,v.y-.4,2.2,.5,2.2);c.stroke();}c.restore();
      const bf=[...bl,...dn.slice().reverse()];poly(bf,BY,1);for(let i=1;i<9;i++)line([mid(b,i/9,.02),mid(b,i/9,.25)],'rgba(150,90,20,.7)',.9);shade(f,0,b);path(f);c.strokeStyle=OL;c.lineWidth=1.3;c.stroke();}
    line(up,near?GO:'#a87a26',2,1.5);});}
  for(const e of [0,1]){const near=(e?1:-1)===fA;add(near?6.1:-6.1,()=>{const f=[[aT(e),-B,top(e)],[aT(e),B,top(e)],[aB(e),B-2,bot(e)],[aB(e),-B+2,bot(e)]];poly(f,near?(e?BY:'#278a6c'):DD);if(near){if(e)for(let i=1;i<5;i++){const v=i/5,a=aB(e)+(aT(e)-aB(e))*v,z=bot(e)+(top(e)-bot(e))*v;line([[a,-B+2-2*v,z],[a,B-2+2*v,z]],'rgba(150,90,20,.75)',1);}shade(f,e?1:-1,0);}line([[aT(e),-B,top(e)],[aT(e),B,top(e)]],near?GO:'#a87a26',2,1.5);});}
  if(ld)add(3,()=>{const f=A1-5.5;if(ld>=2)crate(f,2.6,Z1-3,3.6,6,'#8a5a2c','#c08a4c',GO);sacks(ld===1?[[f-1,0,Z1+1,5.2]]:ld===2?[[f,-4.4,Z1+1,4.8]]:[[f,-4.4,Z1+1,4.8],[f,2.4,Z1+6.4,4.6]]);});
  // the tail: from under the back it curls up and ends in a blade
  add(fA<0?32:-9,()=>{const wv=Math.sin(t*(mv?5:1.8))*(mv?2:1.2),q=[];for(let i=0;i<=10;i++){const u=i/10;q.push(pt(A0-1-Math.sin(u*2.5)*7.5,wv*u*u*1.6,Z0+5+u*u*17+u*2));}
    for(const [ex,col] of [[2.6,OL],[0,DG]])for(let i=0;i<10;i++){c.strokeStyle=col;c.lineWidth=7-i*.46+ex;c.beginPath();c.moveTo(q[i].x,q[i].y);c.lineTo(q[i+1].x,q[i+1].y);c.stroke();}
    c.strokeStyle=DL;c.lineWidth=1.4;c.beginPath();q.forEach((v,i)=>i?c.lineTo(v.x-.8,v.y-1):c.moveTo(v.x-.8,v.y-1));c.stroke();
    const e=q[10],d=q[8],an=Math.atan2(e.y-d.y,e.x-d.x);c.save();c.translate(e.x,e.y);c.rotate(an);c.beginPath();c.moveTo(-2,0);c.quadraticCurveTo(0,-6.4,4,-5.4);c.quadraticCurveTo(7,-2.4,11.4,0);c.quadraticCurveTo(7,2.4,4,5.4);c.quadraticCurveTo(0,6.4,-2,0);c.closePath();c.fillStyle=WG;c.fill();c.strokeStyle=OL;c.lineWidth=1.3;c.stroke();c.strokeStyle='#ffb070';c.lineWidth=1;c.beginPath();c.moveTo(0,0);c.lineTo(8,0);c.stroke();c.restore();});
  // the wings, folded over the back: a membrane on bone ribs, spines along the ridge
  const arch=mk(H0,H1,B-.2,Z1+1,13);
  add(4,()=>{const r0=arch(H0,-2.5,.4),r1=arch(H1,2.5,.4),ord=[...Array(8).keys()];if(fB<0)ord.reverse();poly(fA>0?r0:r1,'#5a1c14',1);
    for(const i of ord){const m=(i+.5)/8,l=.68+.32*Math.sin(Math.PI*m)-(fB>0?1:-1)*(m-.5)*(cs+sn)*.06,q=[r0[i],r0[i+1],r1[i+1],r1[i]],col=`rgb(${Math.round(232*l)},${Math.round(98*l)},${Math.round(50*l)})`;poly(q,col,.8,col);}
    for(const a of [H0+3.9,H0+7.8,H0+11.6])line(arch(a,0,.5),HO,1.5,1.3);const near=fA>0?r1:r0;poly(near,fA>0?'#43140f':'#c4482a',0);
    for(const r of [r0,r1])line(r,HO,2.2,1.6);
    // the lower edge of the near wing hangs in points
    const b=fB*(B+.3);for(let i=0;i<4;i++){const a=H0+15.5*i/4,a2=H0+15.5*(i+1)/4,A=pt(a,b,Z1+2),Q=pt(a2,b,Z1+2),M=pt((a+a2)/2,b,Z1-3);c.beginPath();c.moveTo(A.x,A.y);c.lineTo(M.x,M.y);c.lineTo(Q.x,Q.y);c.closePath();c.fillStyle=WG;c.fill();c.strokeStyle=OL;c.lineWidth=1.1;c.stroke();}
    for(let i=0;i<5;i++){const a=H0-.5+i*4.1;if(o.dc===5&&i>0&&i<4)continue;const v=pt(a,0,Z1+13.6),q=pt(a-2.6,0,Z1+18.4);c.beginPath();c.moveTo(v.x-2.6,v.y+.6);c.lineTo(q.x,q.y);c.lineTo(v.x+2.6,v.y+.6);c.closePath();c.fillStyle=HO;c.fill();c.strokeStyle=OL;c.lineWidth=1.1;c.stroke();}});
  // neck and head: it looks where the cart goes and puffs a little smoke
  add(fA>0?33:-8,()=>{const nod=mv?Math.sin(o.rot*2.3)*.8:Math.sin(t*1.8)*.5,s=pt(10,0,0).x>=pt(0,0,0).x?1:-1,p0=pt(A1-1,0,Z1-3),p1=pt(A1+7.5,0,Z1+2),p2=pt(A1+2.6,0,Z1+13+nod),q=[];
    for(let i=0;i<=10;i++){const u=i/10,v=1-u;q.push([v*v*p0.x+2*v*u*p1.x+u*u*p2.x,v*v*p0.y+2*v*u*p1.y+u*u*p2.y]);}
    for(const [ex,col,dx] of [[2.8,OL,0],[0,DG,0],[-5.6,BY,2.2*s]])for(let i=0;i<10;i++){c.strokeStyle=col;c.lineWidth=11-i*.42+ex;c.beginPath();c.moveTo(q[i][0]+dx,q[i][1]+(dx?1:0));c.lineTo(q[i+1][0]+dx,q[i+1][1]+(dx?1:0));c.stroke();}
    c.strokeStyle='rgba(150,90,20,.6)';c.lineWidth=.9;for(let i=2;i<10;i+=2){c.beginPath();c.moveTo(q[i][0]+2.2*s-2.4,q[i][1]+.6);c.lineTo(q[i][0]+2.2*s+2.4,q[i][1]+.6);c.stroke();}
    c.save();c.translate(p2.x+s*1.5,p2.y-3);c.scale(s,1);c.strokeStyle=OL;c.lineWidth=1.4;
    c.fillStyle=HO;for(const [x,y] of [[-3.4,-5],[-.4,-6]]){c.beginPath();c.moveTo(x-1.6,y+2.4);c.quadraticCurveTo(x-6,y-1,x-10,y-6.4);c.quadraticCurveTo(x-3.4,y-5.6,x+2.2,y+.6);c.closePath();c.fill();c.stroke();} // horns
    c.fillStyle=WG;c.beginPath();c.moveTo(-5,-1);c.lineTo(-12,-1.6);c.lineTo(-8.6,1.2);c.lineTo(-11.4,4.6);c.lineTo(-4,4.6);c.closePath();c.fill();c.stroke(); // the frill
    c.fillStyle=DG;c.beginPath();c.moveTo(3,3);c.quadraticCurveTo(9,6.6,13,4);c.quadraticCurveTo(13.4,7.6,8,8);c.quadraticCurveTo(1,8.6,-2,5);c.closePath();c.fill();c.stroke(); // the jaw
    const g=c.createLinearGradient(0,-8,0,6);g.addColorStop(0,DL);g.addColorStop(.6,DG);c.fillStyle=g;c.beginPath();c.moveTo(-7,2);c.bezierCurveTo(-8,-7,1,-9,5,-5);c.quadraticCurveTo(9,-3.6,13.4,-3);c.bezierCurveTo(17,-2,16.6,3.4,13.4,4.2);c.quadraticCurveTo(6,5.6,0,6);c.quadraticCurveTo(-6,6.6,-7,2);c.closePath();c.fill();c.stroke();
    c.fillStyle='#fff';for(const x of [8.4,11.6]){c.beginPath();c.moveTo(x-1,4.8);c.lineTo(x,7.2);c.lineTo(x+1,4.5);c.closePath();c.fill();}c.fillStyle=OL;c.beginPath();c.ellipse(13.4,-.6,1,.8,.4,0,7);c.fill();
    glow(2,-2,6,'255,220,90',.5);c.fillStyle='#ffe25a';c.strokeStyle=OL;c.lineWidth=1.1;c.beginPath();c.ellipse(2.2,-1.8,2.9,2.7,0,0,7);c.fill();c.stroke();c.fillStyle='#2a1608';c.beginPath();c.ellipse(2.9,-1.7,.95,2.1,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(1.8,-2.8,.75,0,7);c.fill();
    c.strokeStyle=OL;c.lineWidth=1.7;c.beginPath();c.moveTo(-1.2,-5.4);c.lineTo(5,-4.2);c.stroke();
    for(let i=0;i<2;i++){const u=(t*.7+i*.5)%1;c.globalAlpha=(1-u)*.75;c.fillStyle=u<.3?'#ffb23e':'#e8dcd0';c.beginPath();c.arc(16+u*7,-1-u*7,.9+u*2.2,0,7);c.fill();}c.globalAlpha=1;c.restore();});
  shafts(A1,Z1-5.4,6.4,'#1c5e4c','#ffcf6a',GO);
  return {A0,A1,B,Z1,H0,H1,arch,top,aT,deco:{shaft:'#1c5e4c',body:'#c8442a'}};}

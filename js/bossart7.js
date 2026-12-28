"use strict";
/* ================= Harvest Matron, Thornmother, Glen Keeper and Gnarled Elder drawn anew =================
   Seventh set (owner request), with the tools of js/bossart6.js (bossKit5: all the kits in one).
     Harvest Matron  a great straw doll in a woven skirt, red kerchief and wheat crown, a sickle and a full basket
     Thornmother     a man-eating flower: pink petals round a toothy green maw, whipping vines, little buds at her roots
     Glen Keeper     mossy boulders bound with roots, a glowing spiral on the chest, a stag's skull with leafy antlers
     Gnarled Elder   an old apple tree with a mossy beard, a crown of leaves, blossoms and apples
   Same attacks (B3_ATK), same size class, same numbers: looks only. Original artwork, drawn in code. */

/* ---- Harvest Matron ---- */
const BK_HARV={OL:'#2e160a',straw:['#c48a28','#f4c850','#fff2ae'],stops:['#f8d468','#f0bc44','#dc9a30','#c2502a','#a83424'],under:'#5a2412',dress:['#7c2618','#b8432c','#e87a50'],sleeve:['#d8b888','#fff2d8','#ffffff'],cloth:['#a81e24','#e23a3a','#ff8a7a'],apron:'#fff4dc',skin:['#c8985a','#f2cf94','#ffe9c0'],wood:['#6a3e1e','#a8693a','#d89c62'],steel:['#8290ac','#dce6f4','#ffffff'],leaf:['#2a7a34','#58b83c','#b8ee70'],glow:'255,200,90'};
function drawHarvest(p,O){const C=BK_HARV,X=bossKit5(p,C,O,1.2),{c,Z,OL,fr,sd,mv,ph,idle,br,raise,slam,lit,back,nr,tn,pt,dep,add,trace,edge,glow,flow,tube,done,on,seen,band,panel,puff,gown,lock,flower,shade,dust,mix,face,line,poly}=X;
  const F=mv?Math.abs(Math.sin(ph))*1.8:br*.3,ln=(mv?1:0)+slam*5-raise*2,sway=mv?Math.sin(ph)*1.4:Math.sin(now*1.3)*.5;c.save();c.lineJoin='round';c.lineCap='round';shade(21,20,'rgba(40,18,4,.3)');
  // ---- the skirt: a wide woven bell with an apron ----
  add(dep(-1,0),()=>{for(let i=0;i<18;i++){const t=i/18*6.2832;if(Math.cos(t)*fr+Math.sin(t)*sd<-.3)continue;lock([Math.cos(t)*16.6,Math.sin(t)*16.6+sway,F+4],[Math.cos(t)*19.4,Math.sin(t)*19.4+sway,F-.4],1.8,C.straw,0,1.5);}
    const l=[[ln,F+27,6.4],[ln*.9,F+23,9.6],[ln*.6,F+16,14],[ln*.2,F+9,17],[0,F+3,18.4]];gown(l,C.stops,C.under,null,{jag:.6,dark:'110,40,0'});
    const R=h=>{const v=h-F;return (v>23?6.4+(27-v)*.8:v>16?9.6+(23-v)*.63:v>9?14+(16-v)*.43:17+(9-v)*.23)+.4;};
    // the weave
    c.strokeStyle='rgba(160,84,16,.5)';c.lineWidth=1.2;for(const h of [12,15.4,18.8,22]){const q=[];for(let i=-8;i<=8;i++)q.push(on(X.tv+i*.18,F+h,R(F+h),ln*(h/27)));trace(q,1);c.stroke();}
    {const q=[];for(let i=-8;i<=8;i++)q.push(on(X.tv+i*.18,F+9.4,R(F+9.4),ln*.3));trace(q,1);edge.line(4);trace(q,1);c.strokeStyle=C.straw[2];c.lineWidth=2;c.stroke();for(let i=-7;i<=7;i+=2){const t=Math.round((X.tv+i*.2)/.4)*.4;if(!seen(t))continue;const v=on(t,F+6,R(F+6),ln*.2);poly([{x:v.x,y:v.y-2.4},{x:v.x+2,y:v.y},{x:v.x,y:v.y+2.4},{x:v.x-2,y:v.y}],'#ffd35a');}}
    const q=panel(0,.62,F+5,F+25,R,ln*.5,0,0);if(q&&seen(0)){poly(q,C.apron,2.6);const v=on(0,F+13,R(F+13)+.3,ln*.5),w=Math.max(.4,Math.cos(X.wrap(X.tv)));c.strokeStyle='#c8862a';c.lineWidth=1.5;c.beginPath();c.moveTo(v.x,v.y+7);c.lineTo(v.x,v.y-5);c.stroke();for(let i=0;i<4;i++)for(const k of [-1,1]){c.save();c.translate(v.x+k*2*w,v.y-3+i*2.6);c.rotate(k*.6);c.fillStyle='#f0b436';c.beginPath();c.ellipse(0,0,1.1*w+.2,2,0,0,7);c.fill();c.restore();}}});
  add(dep(-1,0)+.9,()=>{tube(flow([[ln,0,F+27,6],[ln,0,F+31,7],[ln+.3,0,F+36,7.6]],3),C.dress,1.5);band(F+27,6.8,3,C.cloth,ln);if(seen(0))for(const h of [30,33.4]){const a=on(-.36,F+h,7.6,ln),b=on(.36,F+h+2,7.6,ln),d=on(.36,F+h,7.6,ln),e=on(-.36,F+h+2,7.6,ln);c.strokeStyle=C.straw[2];c.lineWidth=1.3;for(const [u,v] of [[a,b],[d,e]]){c.beginPath();c.moveTo(u.x,u.y);c.lineTo(v.x,v.y);c.stroke();}}
    if(seen(3.14)){const v=on(3.14,F+27,8.4,ln);for(const k of [-1,1]){c.beginPath();c.ellipse(v.x+k*4,v.y-1,4,2.6,k*-.4,0,7);edge(2);c.fillStyle=C.cloth[1];c.fill();}puff(v,2,C.cloth[2],1.4);}
    // a shawl
    for(let i=0;i<9;i++){const t=X.tv+3.14+(i%2?1:-1)*Math.ceil(i/2)/9*6.2832;lock([ln+Math.cos(t)*4,Math.sin(t)*4,F+39],[ln+Math.cos(t)*10.6,Math.sin(t)*10.6,F+32.6],3.2,i%2?C.cloth:C.dress,0,1.6);}});
  // ---- arms: the sickle and the basket ----
  const arm=(b,el,hd)=>{const m=el.map((v,i)=>v+(hd[i]-v)*.5);tube(flow([[ln,b*7,F+35,4.6],[...el,5],[...m,4.2]],3),C.sleeve,1.5);const w=pt(...m);c.beginPath();c.ellipse(w.x,w.y+.4,3.9*Z,2.9*Z,0,0,7);c.fillStyle=C.cloth[1];c.fill();edge(1.3);tube([[...m,2.1],[...hd,2.7]],C.skin,1.2);puff(pt(...hd),2.9*Z,C.skin[1],1.6);};
  {const el=mix([ln+2,14,F+29],[ln,14,F+44],[ln+10,11,F+31]),hd=mix([ln+8,16.4,F+24+idle*.5],[ln-2,12,F+57],[ln+20,6,F+22]);
    add(dep(6,16)+(fr>0?4:-1)+raise*8+slam*14,()=>{const h=pt(...hd),sg=slam>.25||raise>.5?(tn>=0?1:-1):fr>=0?-1:1,s=Z*1.12;c.save();c.translate(h.x,h.y);c.rotate(sg*(slam*1.5-raise*.35-.1));c.scale(sg*s,s);if(lit>.05)glow({x:6,y:-14},16,lit*.45);
      c.beginPath();c.roundRect(-1.7,-9,3.4,15,1.6);edge(2.4);c.fillStyle=C.wood[1];c.fill();c.beginPath();c.moveTo(-2.4,-8);c.bezierCurveTo(-5,-22,8,-30,19,-22);c.bezierCurveTo(24,-18,24,-11,20,-6);c.bezierCurveTo(20.6,-13,17,-18.6,11,-18.6);c.bezierCurveTo(4,-18.6,2,-13,2.4,-8);c.closePath();edge(3);c.fillStyle=C.steel[1];c.fill();c.beginPath();c.moveTo(1.6,-9);c.bezierCurveTo(1,-14,4,-20.4,11,-20.4);c.bezierCurveTo(17.6,-20.4,21,-14,20.4,-8);c.bezierCurveTo(20.6,-13,17,-18.6,11,-18.6);c.bezierCurveTo(4,-18.6,2,-13,2.4,-8);c.closePath();c.fillStyle=C.steel[0];c.fill();c.strokeStyle='#fff';c.lineWidth=1.4;c.beginPath();c.moveTo(-1.6,-13);c.bezierCurveTo(-1,-22,8,-26,16,-22);c.stroke();c.beginPath();c.roundRect(-3,-10,6,3.4,1);edge.line(1.8);c.fillStyle=C.straw[1];c.fill();c.restore();arm(1,el,hd);});}
  {const el=mix([ln+2,-14,F+28],[ln+1,-15,F+34],[ln+6,-13,F+30]),hd=mix([ln+7,-17,F+22-idle*.4],[ln+4,-19,F+33],[ln+9,-17,F+24]);add(dep(6,-17)+(fr>0?5:-1),()=>{const B=[hd[0]+1,hd[1]-1,hd[2]-9],o=pt(...B),w=8.4*Z;arm(-1,el,hd);
      // behind the rim: corn, a pumpkin, apples, wheat
      for(const k of [-.7,-.2,.3,.75])line([{x:o.x+k*w*.6,y:o.y},{x:o.x+k*w*1.1,y:o.y-13*Z}],1.4,C.straw[1]);for(const k of [-.7,-.2,.3,.75])for(let i=0;i<3;i++){c.beginPath();c.ellipse(o.x+k*w*(1.02+i*.04),o.y-(10+i*2.4)*Z,1.6,2.4,k*.4,0,7);edge(1);c.fillStyle=C.straw[2];c.fill();}
      c.beginPath();c.ellipse(o.x-w*.42,o.y-4*Z,3*Z,6*Z,-.3,0,7);edge(2);c.fillStyle='#ffd23c';c.fill();c.strokeStyle='#d8901c';c.lineWidth=1;for(const k of [-1,0,1]){c.beginPath();c.moveTo(o.x-w*.42-2*Z,o.y-(4+k*2.4)*Z);c.lineTo(o.x-w*.42+2*Z,o.y-(4+k*2.4)*Z-1);c.stroke();}c.beginPath();c.ellipse(o.x+w*.24,o.y-3*Z,5*Z,4.2*Z,0,0,7);edge(2);c.fillStyle='#f98526';c.fill();c.strokeStyle='#c8480e';c.beginPath();c.ellipse(o.x+w*.24,o.y-3*Z,2*Z,4.2*Z,0,0,7);c.stroke();puff({x:o.x+w*.74,y:o.y-1*Z},2.6*Z,'#e8283a',1.6);puff({x:o.x-w*.02,y:o.y-.6*Z},2.5*Z,'#e8283a',1.6);puff({x:o.x-w*.08,y:o.y-1.4*Z},.8,'#fff');
      c.beginPath();c.moveTo(o.x-w,o.y);c.quadraticCurveTo(o.x-w*.9,o.y+9*Z,o.x-w*.6,o.y+10*Z);c.quadraticCurveTo(o.x,o.y+13*Z,o.x+w*.6,o.y+10*Z);c.quadraticCurveTo(o.x+w*.9,o.y+9*Z,o.x+w,o.y);c.quadraticCurveTo(o.x,o.y+5*Z,o.x-w,o.y);c.closePath();edge(3);c.fillStyle=C.wood[1];c.fill();c.strokeStyle=C.wood[0];c.lineWidth=1.3;for(const k of [-.6,-.2,.2,.6]){c.beginPath();c.moveTo(o.x+k*w,o.y+3*Z);c.lineTo(o.x+k*w*.8,o.y+11*Z);c.stroke();}c.beginPath();c.moveTo(o.x-w*.84,o.y+6*Z);c.quadraticCurveTo(o.x,o.y+10*Z,o.x+w*.84,o.y+6*Z);c.stroke();c.beginPath();c.moveTo(o.x-w,o.y);c.quadraticCurveTo(o.x,o.y+5*Z,o.x+w,o.y);edge.line(4.6);c.strokeStyle=C.wood[2];c.lineWidth=2.6;c.stroke();
      const h=pt(...hd);c.beginPath();c.moveTo(o.x-w*.9,o.y);c.quadraticCurveTo(o.x-w*.7,h.y-1,h.x,h.y-1);c.quadraticCurveTo(o.x+w*.7,h.y-1,o.x+w*.9,o.y);edge.line(3.6);c.strokeStyle=C.wood[1];c.lineWidth=1.8;c.stroke();});}
  // ---- the head ----
  const hx=ln*1.2+1.2,hz=F+46.6+idle*.4-slam*1.6;
  const braids=()=>{for(const b of [-1,1]){const w=Math.sin(now*1.5+b)*1.2;for(let i=0;i<5;i++){const v=pt(hx+1-i*.3,b*(8.6+i*.5)+w*i*.2,hz-3-i*3.9);c.beginPath();c.ellipse(v.x,v.y,(3.5-i*.25)*Z,2.7*Z,(i%2?.4:-.4),0,7);edge(2.1);c.fillStyle=C.straw[i%2?1:2];c.fill();}const e=pt(hx-.6,b*11+w,hz-22);lock([hx-.6,b*11+w*.9,hz-21],[hx-.6,b*11.6+w*1.3,hz-27],1.9,C.straw,0,1.6);puff(e,1.8*Z,C.cloth[1],1.4);}};
  add(dep(2,0)+(back?6:14)+raise*2,()=>{const o=pt(hx,0,hz),R=8.6*Z,P=face(o,R);if(!back)braids();
    // wheat standing round her head like a crown
    for(let i=0;i<9;i++){const k=(i-4)/4,a=k*1.35+Math.sin(now*1.2+i)*.03;c.save();c.translate(o.x,o.y-R*.1);c.rotate(a);c.strokeStyle=OL;c.lineWidth=2.6;c.beginPath();c.moveTo(0,-R*.8);c.lineTo(0,-R*1.6);c.stroke();c.strokeStyle=C.straw[0];c.lineWidth=1.3;c.stroke();for(let j=0;j<3;j++)for(const s of [-1,1]){c.beginPath();c.ellipse(s*1.7*Z,-R*(1.42+j*.17),1.2*Z,2.3*Z,s*.5,0,7);edge(1.6);c.fillStyle=C.straw[j===2?2:1];c.fill();}c.beginPath();c.ellipse(0,-R*1.96,1.2*Z,2.4*Z,0,0,7);edge(1.6);c.fillStyle=C.straw[2];c.fill();c.restore();}
    c.beginPath();c.ellipse(o.x,o.y,R*1.12,R*1.1,0,0,7);edge(3);c.fillStyle=C.cloth[1];c.fill();c.fillStyle=C.cloth[0];c.beginPath();c.ellipse(o.x+R*.5,o.y+R*.3,R*.58,R*.76,.2,0,7);c.fill();c.fillStyle=C.cloth[2];c.beginPath();c.ellipse(o.x-R*.5,o.y-R*.62,R*.34,R*.18,-.6,0,7);c.fill();
    for(const [x,y] of [[-.74,-.3],[-.2,-.84],[.42,-.72],[.86,-.2],[.8,.46],[-.82,.34],...(back?[[0,-.2],[-.3,.4],[.36,.2],[.1,.8]]:[])])puff({x:o.x+x*R,y:o.y+y*R},1.4*Z,'#fff4dc');
    if(back){lock([hx-8,0,hz-4],[hx-11,-4,hz-13],3,C.cloth,0,1.8);lock([hx-8,0,hz-4],[hx-11,4,hz-12],3,C.cloth,0,1.8);braids();return;}
    const f={x:o.x+tn*R*.26,y:o.y+R*.12};c.beginPath();c.ellipse(f.x,f.y,R*.86,R*.86,0,0,7);edge(2);c.fillStyle=C.skin[1];c.fill();c.save();c.clip();c.fillStyle=C.skin[0];c.globalAlpha=B3.ga*.5;c.beginPath();c.ellipse(f.x+R*.8,f.y+R*.3,R*.4,R*.9,.2,0,7);c.fill();c.globalAlpha=B3.ga;c.restore();
    // a straw fringe
    for(const k of [-.6,-.3,0,.3,.6]){const a=P(k*.9,-.72),b=P(k*1.3,-.3-Math.abs(k)*-.3);line([a,b],1.8,C.straw[1]);}
    for(const b of [-.46,.46]){const e=P(b,.14),w=Math.max(.5,e.w);if(e.w<.1)continue;c.beginPath();c.ellipse(e.x,e.y,2.7*Z*w,2.7*Z,0,0,7);edge(1.8);c.fillStyle='#3a1a10';c.fill();c.strokeStyle='#ffcf5a';c.lineWidth=1.3;for(const k of [-1,1]){c.beginPath();c.moveTo(e.x-1.2*w*Z,e.y-k*1.2*Z);c.lineTo(e.x+1.2*w*Z,e.y+k*1.2*Z);c.stroke();}const s=b<0?1:-1;c.strokeStyle=OL;c.lineWidth=2;c.beginPath();c.moveTo(e.x-s*3.2*Z*w,e.y-4.2*Z);c.lineTo(e.x+s*2.8*Z*w,e.y-2.8*Z);c.stroke();const q=P(b*1.5,.42);c.fillStyle='rgba(240,120,90,.4)';c.beginPath();c.ellipse(q.x,q.y,1.7*Z,1.1*Z,0,0,7);c.fill();}
    const m=[-.42,-.2,0,.2,.42].map((b,i)=>P(b,.56+[0,.1,.13,.1,0][i]));c.strokeStyle='#7a2a18';c.lineWidth=1.8;trace(m,1);c.stroke();for(const v of m){c.lineWidth=1.3;c.beginPath();c.moveTo(v.x,v.y-1.7);c.lineTo(v.x,v.y+1.7);c.stroke();}
    const kn=P(0,1.12);for(const s of [-1,1]){c.beginPath();c.moveTo(kn.x,kn.y);c.quadraticCurveTo(kn.x+s*7*Z,kn.y-2,kn.x+s*6*Z,kn.y+5*Z);c.quadraticCurveTo(kn.x+s*2*Z,kn.y+4*Z,kn.x,kn.y);c.closePath();edge(2);c.fillStyle=C.cloth[1];c.fill();}puff(kn,1.9*Z,C.cloth[2],1.5);});
  add(95,()=>{dust(24,slam,'#f2d694');const L=['#e8702a','#f2b632','#c8402c','#8fb03a'];for(let i=0;i<7;i++){const t=(now*.2+i*.21)%1,a=i*2.4+t*4,v=pt(Math.cos(a)*24,Math.sin(a)*24,58-t*54);c.save();c.translate(v.x,v.y);c.rotate(t*9+i);c.globalAlpha=B3.ga*Math.sin(t*Math.PI);c.fillStyle=L[i%4];c.beginPath();c.moveTo(-3,0);c.quadraticCurveTo(0,-2.6,3.4,0);c.quadraticCurveTo(0,2.6,-3,0);c.fill();c.restore();}});
  done();c.restore();return F;}

/* ---- Thornmother ---- */
const BK_THORN={OL:'#132412',sk:['#2c7a3a','#58ba48','#b6ee7a'],far:['#205a30','#3f9040','#84c45c'],pet:['#c2307a','#ff74b0','#ffc6e0'],pet2:['#7a2a90','#b84cc8','#ec9cf0'],lip:['#8a1838','#e0355e','#ff8fa6'],maw:'#4a0c24',leaf:['#1f6a38','#3aa24c','#8ada66'],thorn:['#6a3a1c','#e0a05e','#ffe2b0'],soil:['#4a2e1c','#75492c','#a4714a'],glow:'190,255,80',eye:['#f08a10','#ffe04a']};
function drawThornmother(p,O){const C=BK_THORN,X=bossKit5(p,C,O,.94),{c,Z,OL,fr,sd,mv,ph,idle,br,rear,str,back,nr,tn,pt,dep,add,trace,edge,glow,flow,tube,spike,done,puff,lock,eye,shade,frame,poly}=X;
  const wv=(i,k)=>Math.sin(now*(mv?3.4:1.5)+i)*k;c.save();c.lineJoin='round';c.lineCap='round';shade(24,24,'rgba(10,24,8,.3)');
  // roots that crawl, a mound of earth
  for(let i=0;i<8;i++){const t=i/8*6.2832+.3,ct=Math.cos(t),st=Math.sin(t),w=wv(i*2,mv?1.6:.6);add(dep(ct*14,st*14)-8,()=>tube(flow([[ct*6,st*6,5,3.6],[ct*13,st*13+w,4.4+Math.max(0,w),2.7],[ct*19,st*19-w,1.6,1.8],[ct*24,st*24+w,1,.6]],3),C.soil,1.2));}
  add(dep(-2,0)-6,()=>tube([[0,0,3.4,10.4],[0,0,6.4,7.6]],C.soil,1.5));
  // broad leaves
  for(let i=0;i<7;i++){const t=i/7*6.2832+.2,ct=Math.cos(t),st=Math.sin(t),w=wv(i,1);add(dep(ct*13,st*13)-2,()=>{lock([ct*3,st*3,8],[ct*22,st*22,11+w+(i%2)*4],6,i%2?C.leaf:C.sk,1,2.4);});}
  // small buds that snap along with her
  for(const [t,r,h] of [[1.15,17,13],[-1.3,18,11],[2.7,16,14]]){const ct=Math.cos(t),st=Math.sin(t),w=wv(t*3,1.6);add(dep(ct*r,st*r)+1,()=>{tube(flow([[ct*6,st*6,5,1.8],[ct*(r-1),st*(r-1),h*.6,1.6],[ct*r+w,st*r,h+3,1.5]],3),C.sk,1.1);const o=pt(ct*r+w,st*r,h+5.6),q=4.4*Z,g=(.35+.3*Math.sin(now*3+t*5)+rear)*q*.5;for(const k of [-1.2,-.6,0,.6,1.2]){c.save();c.translate(o.x,o.y);c.rotate(k);c.beginPath();c.ellipse(0,-q*1.1,q*.4,q*.62,0,0,7);edge(1.8);c.fillStyle=C.pet[1];c.fill();c.restore();}puff(o,q,C.sk[1],2);const s=tn>=0?1:-1;if(!back){c.beginPath();c.moveTo(o.x+tn*1.2-q*.7,o.y);c.quadraticCurveTo(o.x+tn*1.2,o.y-g,o.x+tn*1.2+q*.7,o.y);c.quadraticCurveTo(o.x+tn*1.2,o.y+g+1.4,o.x+tn*1.2-q*.7,o.y);c.fillStyle=C.maw;c.fill();edge(1);c.fillStyle='#fff';for(const k of [-.36,0,.36]){c.beginPath();c.moveTo(o.x+tn*1.2+k*q-1,o.y-g*.5);c.lineTo(o.x+tn*1.2+k*q+1,o.y-g*.5);c.lineTo(o.x+tn*1.2+k*q,o.y-g*.5+2.2);c.fill();}}});}
  // ---- the stem and the whipping vines ----
  const hd=[11-rear*9+str*13,wv(0,.8),45+idle*.6+rear*5-str*12],N=[[0,0,6,5.4],[-5-rear*2,0,16,4.8],[-6-rear*5+str*4,hd[1]*.5,29,4.4],[hd[0]-9,hd[1],hd[2]-6+rear*2,4.6],[hd[0]-4,hd[1],hd[2],5]];
  add(dep(-2,0)+2,()=>{const q=flow(N,5);tube(q,C.sk,1.5);for(let i=2;i<q.length-3;i+=3){const v=q[i],b=i%2?1:-1;spike([v[0],v[1]+b*v[3]*.7,v[2]+1.4],[v[0],v[1]+b*v[3]*.7,v[2]-1.4],[v[0]-2,v[1]+b*(v[3]+5),v[2]+2.6],C.thorn,1.1);}});
  for(const b of [-1,1]){const w=wv(b*2,2),l=[[-2,b*3,14,3.2],[-1+str*6,b*13,20+rear*6,3],[4+str*12,b*20,30+w+rear*12-str*8,2.6],[9+str*17,b*22,42+w+rear*14-str*24,2.1],[14+str*20,b*17,47+w*1.5+rear*12-str*30,1.5],[14+str*24,b*13,42+w*1.5+rear*13-str*28,.6]];add(dep(5,b*18)+(b*sd>0?3:0),()=>{const q=flow(l,4);tube(q,b*sd>=-.3||Math.abs(fr)>1.2?C.sk:C.far,1.3);for(let i=4;i<q.length-4;i+=4){const v=q[i],k=i%8?1:-1;spike([v[0]-1.2,v[1],v[2]+k*v[3]*.6],[v[0]+1.2,v[1],v[2]+k*v[3]*.6],[v[0],v[1]+b*2,v[2]+k*(v[3]+4.4)],C.thorn,1);}lock([l[2][0],l[2][1],l[2][2]],[l[2][0]-3,l[2][1]+b*9,l[2][2]+4],3,C.leaf,1,1.7);});}
  // ---- the flower: two rings of petals, then the maw ----
  const {B,BP,T,vis}=frame(hd,-.06+str*.34-rear*.4),gp=1.6+Math.max(0,idle)*.8+rear*6+str*3.4;
  add(dep(11,0)+(back?-4:16)+str*5,()=>{
    const ring=(n,R,L,w,T0,a,of)=>{const l=[];for(let i=0;i<n;i++){const t=(i+of)/n*6.2832;l.push(t);}l.sort((x,y)=>Math.cos(y)-Math.cos(x));for(const t of l){const cb=Math.sin(t),ch=Math.cos(t),v=Math.sin(now*1.8+t*2)*.8;lock(B(a,cb*R,ch*R),B(a-3-rear*3+str*3,cb*(R+L)+v*.4,ch*(R+L)+v),w,T0,1,2.2);}};
    const head=()=>{
      // lower jaw, tongue, the dark of the mouth, upper jaw
      T([[-2,0,-2,7.4],[5,0,-4-gp*.55,6.2],[10.6,0,-3.6-gp*.95,4.2]],C.sk,1.5);
      if(!back){T([[1,0,-.6-gp*.2,6],[8,0,-1.4-gp*.45,4.6]],[C.maw,'#6a1430','#8a2444'],.2);T([[2,0,-2-gp*.4,2.6],[9,Math.sin(now*3)*.8,-2.4-gp*.62,2],[13,Math.sin(now*3)*1.4,-3-gp*.7,1]],C.lip,.6);
        for(const b of [-1,1])for(const [a,k] of [[12,1.6],[9.4,3.6],[6,5.2]])spike(B(a-1,b*k,-1.4-gp*.88*(a/11)),B(a+1,b*k,-1.4-gp*.88*(a/11)),B(a,b*k*.96,2.4-gp*.7*(a/11)),[OL,'#fff8e0','#fff'],1);}
      T([[-2,0,2,8],[4.6,0,2.6+gp*.4,7],[10,0,1.6+gp*.6,5],[13,0,1+gp*.62,3.4]],C.sk,1.6);
      if(back)return;
      for(const b of [-1,1])for(const [a,k] of [[13,1.7],[10,3.9],[6.4,5.6]])spike(B(a-1.2,b*k,-1+gp*.5*(a/12)),B(a+1.2,b*k,-1+gp*.5*(a/12)),B(a+.2,b*k*.94,-5.4+gp*.4*(a/12)),[OL,'#fff8e0','#fff'],1.1);
      for(const [a,b,h,r] of [[0,-4,8.6,1.5],[3,3.6,8.2,1.3],[6.4,-1,7.6,1.1],[-1,2,10,1.2]]){const v=BP(a,b,h+gp*.35);c.beginPath();c.ellipse(v.x,v.y,r*Z*1.2,r*Z,0,0,7);c.fillStyle='#ff74b0';c.fill();}
      const n=BP(15,0,2);for(const b of [-nr,nr])eye(BP(4.6,b*5.4,6.4+gp*.4),n,3.1,vis(.7,b*.72),C.eye,C.sk[0]);};
    const petals=()=>{ring(11,6.4,14.4,3.9,C.pet2,-4,.5);ring(10,6,11.4,3.9,C.pet,-2.6,0);};
    if(back){head();petals();puff(BP(-5,0,0),4.4*Z,C.sk[1],2);}else{petals();head();}});
  // pollen; and what she spits
  add(95,()=>{for(let i=0;i<8;i++){const t=(now*.24+i*.31)%1,v=pt(Math.cos(i*2.4+t)*22,Math.sin(i*2.4+t)*22,12+t*46);c.globalAlpha=B3.ga*Math.sin(t*Math.PI)*.9;puff(v,1.4,i%2?'#ffe680':'#ffb0d4');}
    if(str>.08)for(let i=0;i<8;i++){const k=(i+1)/8,v=pt(hd[0]+13+k*26*str,hd[1]+Math.sin(i*2.6)*7*k,hd[2]-2-k*k*22);c.globalAlpha=B3.ga*Math.min(1,str*1.4);glow(v,8,.6*str);puff(v,(3.4-k*1.4)*Z,'#a4e02c',1.5);puff({x:v.x-1,y:v.y-1},1,'#f4ffc0');}c.globalAlpha=B3.ga;});
  done();c.restore();return 0;}

/* ---- Glen Keeper ---- */
const BK_GLEN={OL:'#1a2226',stone:['#5e6c74','#93a4aa','#d0dcdc'],far:['#4a575e','#74848a','#a4b2b4'],moss:['#3a8a3c','#6cc04a','#c0f07c'],root:['#4e3420','#80573a','#b98a5c'],bone:['#bfae88','#f6ecd0','#ffffff'],ant:['#8a6a48','#d8b888','#fff0cc'],leaf:['#1f6a38','#3aa24c','#9ae46a'],glow:'130,255,170',ln:'rgba(30,96,30,.5)'};
function drawGlenkeeper(p,O){const C=BK_GLEN,X=bossKit5(p,C,O,1.1),{c,Z,OL,fr,sd,mv,ph,idle,br,raise,slam,lit,back,nr,tn,pt,dep,add,trace,edge,glow,flow,tube,done,on,seen,puff,lock,rock,step,wool,flower,shade,frame,dust,mix,poly}=X;
  const F=(mv?Math.abs(Math.sin(ph))*1.6:br*.4)-slam*2,ln=slam*7-raise*2.6+(mv?1:0),beat=.7+.3*Math.sin(now*2);c.save();c.lineJoin='round';c.lineCap='round';shade(20,18,'rgba(10,20,14,.32)');
  const far=b=>b*sd<-.3&&Math.abs(fr)<1.2;
  for(const [b,o] of [[-1,0],[1,3.1416]]){const [f,lf]=step(o,6,5);add(dep(0,b*9)-4,()=>{tube([[0,b*6.4,17+F,4.4],[f,b*9,7+lf,4]],C.root,1.4);rock(f,b*9,5.6+lf,7,3+b,far(b)?C.far:C.stone);wool([[f+2,b*9-2,10+lf,2.6],[f+1,b*9+2,10.4+lf,2.8]],C.moss,C.ln);});}
  // ---- the chest stone with its spiral ----
  add(dep(ln*.5,0),()=>{for(const b of [-1,1])tube(flow([[ln*.3-2,b*4,14+F,3],[ln*.5+8,b*9,20+F,2.6],[ln*.8+4,b*13,32+F,2.6]],4),C.root,1.3);rock(ln*.3,0,19+F,11,8,C.stone);rock(ln*.8,0,32+F,15.6,5,C.stone);
    c.strokeStyle='rgba(50,64,70,.6)';c.lineWidth=1.5;for(const [t,h,l] of [[1.2,36,6],[-1.1,28,5],[2.8,34,7],[-2.5,26,6]]){if(!seen(t))continue;const a=on(t,F+h,15,ln*.7),b=on(t+.2,F+h-l*.6,15,ln*.7),d=on(t-.05,F+h-l,15,ln*.7);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(d.x,d.y);c.stroke();}
    if(seen(0)&&Math.abs(bkTurn(X))<1.3){const v=on(0,29.6+F,15.4,ln*.8),w=Math.max(.4,Math.cos(bkTurn(X)));glow(v,17,.55*beat+lit*.45);for(const [q,col] of [[4.6,'#1f7a4c'],[2.6,'#7dffb0'],[1,'#f0fff4']]){c.strokeStyle=col;c.lineWidth=q;c.beginPath();for(let i=0;i<=34;i++){const a=i*.4,r=(.6+i*.21)*Z;const x=v.x+Math.cos(a)*r*w,y=v.y+Math.sin(a)*r;i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();}}});
  // moss laid over the shoulders like a mantle
  add(dep(ln-1,0)+(back?4:2.4),()=>{const l=[];for(let i=0;i<13;i++){const k=(i-6)/6;l.push([ln-4-(i%2)*3,k*14,F+44-Math.abs(k)*5+(i%2)*2,4.8]);}for(let i=0;i<6;i++){const k=(i-2.5)/2.5;l.push([ln-10,k*11,F+38-Math.abs(k)*3,4.8]);}
    if(back)for(let r=0;r<3;r++)for(let i=0;i<5;i++){const k=(i-2+(r%2?.4:0))/2.4;lock([ln-11,k*11,F+38-r*6],[ln-14,k*13+Math.sin(now*1.5+i)*.8,F+25-r*7],3.4,r%2?C.leaf:C.moss,1,1.7);}
    wool(l,C.moss,C.ln,o=>{const i=l.indexOf(o.v);if(i===3||i===9||i===15)flower({x:o.x,y:o.y-1},2.9*Z,'#ffffff','#ffd23a');});});
  // ---- arms: root and rock ----
  for(const b of [-1,1]){const sh=[ln,b*14,F+37],el=mix([ln+2,b*20,F+27],[ln+1,b*19,F+47],[ln+12,b*15,F+27]),hd=mix([ln+6,b*21,F+13+idle*.5*b],[ln+3,b*9.6,F+63],[ln+24,b*9,F+10]),T=far(b)?C.far:C.stone;
    add(dep(2,b*17)+(fr>0?3:0)+raise*8+slam*12,()=>{tube(flow([[...sh,5],[...el,4],[...hd,4.4]],4),C.root,1.5);tube(flow([[sh[0]+2,sh[1],sh[2],1.8],[el[0]+3,el[1]+b*2,el[2],1.6],[hd[0]+1,hd[1]+b*2,hd[2],1.4]],4),C.moss,1);rock(...el,5.6,12+b,T);rock(...hd,8.6,7+b,T);const h=pt(...hd);c.strokeStyle='rgba(50,64,70,.7)';c.lineWidth=1.5;for(const k of [-1,0,1]){c.beginPath();c.moveTo(h.x+k*3.6*Z,h.y+2*Z);c.lineTo(h.x+k*3.4*Z,h.y+6.4*Z);c.stroke();}wool([[hd[0]-1,hd[1]-3,hd[2]+6.4,2.8],[hd[0]-1,hd[1]+2,hd[2]+7,3.2]],C.moss,C.ln);if(lit>.1){glow(h,16*lit,.5*lit);}});
    add(dep(ln,b*14)+(fr>0?5:1.4)+(b*sd>0?2:0),()=>{rock(ln,b*15,F+39,8.4,20+b,T);wool([[ln,b*13,F+46,3.6],[ln-1,b*17,F+45,3.6],[ln+3,b*15.4,F+45,3.2]],C.moss,C.ln);for(const k of [-1,1])lock([ln,b*16+k*2,F+47],[ln-1,b*(18+k*2),F+55],2.2,C.leaf,1,1.5);});}
  // ---- the stag's skull ----
  const hd=[ln*1.2+9,0,F+49+idle*.4-slam*3],{B,BP,T,vis}=frame(hd,.34+slam*.2-raise*.3);
  add(dep(ln+8,0)+(back?-6:15)+slam*3,()=>{
    const antler=b=>{const L=(l)=>T(l,C.ant,1.4);L([[-3,b*4,5,2.6],[-6,b*9,12,2.3],[-5,b*15,19,2],[-1,b*17,28,1.5],[2,b*14,35,.4]]);L([[-5.6,b*10,13,1.8],[0,b*14,17,1.4],[4,b*15,23,.4]]);L([[-5,b*14.6,19,1.7],[-8,b*21,24,1.3],[-7,b*23,31,.4]]);L([[-2.4,b*16.6,26,1.3],[-4,b*21,33,.4]]);
      for(const [a,y,h] of [[-6,10,13],[-7,22,27]])for(const k of [-1,1]){const v=B(a,b*y,h),w=Math.sin(now*1.7+y)*.5;lock(v,[v[0]+k*2,v[1]+b*(3+k*2.4),v[2]-5+k*3+w],1.9,C.leaf,1,1.3);}};
    if(!back){antler(-nr);antler(nr);}
    for(const b of [-1,1])lock(B(-3,b*5,1),B(-7,b*13,-1),2.6,C.moss,1,1.7);
    T([[-3,0,1,6.6],[3,0,.4,6],[8,0,-1,4.2],[13,0,-2.6,3.4],[16,0,-3.4,2.9]],C.bone,1.6);
    if(back){antler(-nr);antler(nr);wool([[-3,-3,6,3.4],[-3,3,6,3.4],[-6,0,4,3.8]].map(v=>[...B(v[0],v[1],v[2]),v[3]]),C.moss,C.ln);return;}
    for(const b of [-nr,nr]){const k=vis(.66,b*.75);if(k<.12)continue;const v=BP(4.4,b*4.9,1.6),w=Math.max(.5,k);c.beginPath();c.ellipse(v.x,v.y,3*Z*w,3.2*Z,b*.2,0,7);c.fillStyle='#16241e';c.fill();edge(1.5);glow(v,9,.8);puff(v,1.7*Z,'#7dffb0');puff(v,.8*Z,'#ffffff');}
    if(vis(1,0)>0)for(const b of [-1,1]){const v=BP(17.6,b*1.5,-2.2);c.beginPath();c.ellipse(v.x,v.y,1,1.7,b*.3,0,7);c.fillStyle='#4a3c28';c.fill();}
    c.strokeStyle='rgba(120,96,60,.8)';c.lineWidth=1.2;{const a=BP(6,0,5),m=BP(8,.6,3.2),d=BP(10,0,2);trace([a,m,d],1);c.stroke();}
    wool([[-1,-2.6,7,2.8],[-1,2.6,7,2.8],[-4,0,7,3]].map(v=>[...B(v[0],v[1],v[2]),v[3]]),C.moss,C.ln);flower(BP(0,nr*3.6,8),2.7*Z,'#ffd0e4','#ffd23a');});
  add(95,()=>{dust(26,slam,'#c4d4cc');for(let i=0;i<7;i++){const a=i*.9+now*.35,v=pt(Math.cos(a)*(20+i%3*3),Math.sin(a)*(20+i%3*3),16+i*6+Math.sin(now*1.6+i*2)*4),k=.5+.5*Math.sin(now*2.6+i*1.7);glow(v,7,.8*k);c.globalAlpha=B3.ga*(.4+.6*k);puff(v,1.4,'#eaffd0');}c.globalAlpha=B3.ga;});
  done();c.restore();return F;}
const bkTurn=X=>X.wrap(X.tv); // how far a figure is turned from the camera

/* ---- the old trees: Gnarled Elder, and Old Gnarlroot (bare: horns of dead wood, an ember inside, mushrooms, an owl) ---- */
const BK_TREE={gnarledelder:{OL:'#26160c',bark:['#5c3c24','#94663e','#cfa06a'],far:['#46301e','#6e4c30','#9c7650'],leaf:['#2f8a3a','#5cbc42','#b8ee6c'],ln:'rgba(24,96,24,.5)',moss:['#4a8a3a','#86c24c','#d4f28a'],eye:['#f0901c','#ffe45a'],apple:'#e8283a',glow:'255,220,110',shade:'rgba(24,18,6,.32)',maw:'#3a1c10'},
  gnarlroot:{bare:1,OL:'#1c1226',bark:['#4a3a56','#786078','#b49cae'],far:['#382c44','#5a485e','#8a7488'],leaf:['#1f7a6a','#34b894','#9af0c8'],moss:['#3a7a5c','#66b088','#b4ecc4'],glow:'255,150,40',shade:'rgba(14,8,24,.34)',maw:'#2a0e14',cap:['#c23a4a','#f2685c','#ffb8a0']}};
const BK_CANOPY=(()=>{const l=[];for(let i=0;i<34;i++){const z=1-(i+.5)/34*1.7,t=i*2.39996,r=Math.sqrt(Math.max(0,1-z*z));l.push([Math.cos(t)*r*17,Math.sin(t)*r*17,z*11,6.4+(i*7%5)*.5]);}return l;})();
function drawElderTree(p,C,O){const X=bossKit5(p,C,O,1.16),{c,Z,OL,fr,sd,mv,ph,idle,br,raise,slam,lit,back,nr,tn,pt,dep,add,trace,edge,glow,flow,tube,done,on,seen,puff,lock,eye,wool,flower,shade,dust,mix,poly}=X;
  const F=mv?Math.abs(Math.sin(ph))*1.2:br*.3,ln=slam*6-raise*3+(mv?1:0),sw=Math.sin(now*1.1)*.8,far=b=>b*sd<-.3&&Math.abs(fr)<1.2;c.save();c.lineJoin='round';c.lineCap='round';shade(23,22,C.shade);
  // roots that walk
  for(let i=0;i<8;i++){const t=i/8*6.2832+.2,ct=Math.cos(t),st=Math.sin(t),k=mv?Math.sin(ph+i*2.4):0,lf=Math.max(0,k)*4;add(dep(ct*13,st*13)-5,()=>tube(flow([[ct*6,st*6,7+F,4.6],[ct*12,st*12,4.4+lf,3.6],[ct*18+k*2,st*18,2.4+lf*.7,2.8],[ct*24+k*3,st*24+(i%2?2:-2),1.2,.8]],3),C.bark,1.4));}
  // ---- the trunk and its face ----
  const R=9.8,cl0=t=>Math.cos(X.wrap(t-X.tv));add(dep(ln*.4,0),()=>{tube(flow([[0,0,8+F,11],[ln*.2,0,16+F,R],[ln*.6,0,28+F,R],[ln*.9,0,40+F,9.4],[ln,0,48+F,10.4]],4),C.bark,1.8);
    c.strokeStyle='rgba(60,34,16,.6)';c.lineWidth=1.5;for(let i=0;i<9;i++){const t=i*.7+(i%2)*.2;if(!seen(t)||(Math.abs(X.wrap(t))<.8&&i%2===0))continue;const h=12+(i*7%12),q=[];for(let j=0;j<=4;j++)q.push(on(t+Math.sin(j*1.4+i)*.08,F+h+j*3.4,R+.2,ln*(h+j*3.4)/48));trace(q,1);c.stroke();}
    for(const [t,h] of [[2.4,26],[-2.2,34]])if(seen(t)){const v=on(t,F+h,R,ln*h/48);c.beginPath();c.ellipse(v.x,v.y,3*Z*Math.cos(X.wrap(t-X.tv)),3.8*Z,0,0,7);edge(2);c.fillStyle=C.maw;c.fill();}
    if(Math.abs(bkTurn(X))<1.45){const a0=ln*.7,n=on(0,F+31,R+6,a0),cl=t=>Math.cos(X.wrap(t-X.tv));
      // the mouth in the beard
      const g=1+raise*3+slam*2,m=on(0,F+24,R+.4,a0);c.beginPath();c.ellipse(m.x,m.y,4.4*Z*Math.max(.4,cl(0)),(1.4+g)*Z*.8,0,0,7);edge(2);c.fillStyle=C.maw;c.fill();if(C.bare){glow(m,12+lit*8,.8);c.beginPath();c.ellipse(m.x,m.y+g*.3*Z,3*Z*Math.max(.4,cl(0)),(.7+g*.6)*Z*.8,0,0,7);c.fillStyle='#ff9a2c';c.fill();c.beginPath();c.ellipse(m.x,m.y+g*.5*Z,1.8*Z*Math.max(.4,cl(0)),(.3+g*.4)*Z*.8,0,0,7);c.fillStyle='#fff0a0';c.fill();}
      for(let r=0;r<3;r++)for(let i=0;i<5;i++){const t=(i-2+(r%2?.5:0))*.3;if(cl(t)<.1)continue;const h=22-r*3.6-Math.abs(i-2)*-1.2;lock([a0+Math.cos(t)*(R-.6),Math.sin(t)*(R-.6),F+h],[a0+Math.cos(t)*(R+3.4),Math.sin(t)*(R+2)+Math.sin(now*1.4+i+r)*.6,F+h-8],2.4,r%2?C.moss:C.leaf,0,1.5);}
      for(const s of [-1,1]){const t=s*.3;if(cl(t)>.1)lock([a0+R+1,s*.6,F+27.4],[a0+R-1,s*10,F+24],2.7,C.moss,0,1.6);}
      for(const b of [-nr,nr]){const k=cl(b*.46);if(C.bare){if(k>.12){const v=on(b*.46,F+36,R+.3,a0),s=n.x>=v.x?1:-1,w=Math.max(.5,k)*Z;const e=(q,col,ow)=>{trace([{x:v.x-s*4.2*w*q,y:v.y-3.4*Z*q},{x:v.x+s*3.6*w*q,y:v.y+.4*Z*q},{x:v.x+s*1.4*w*q,y:v.y+3*Z*q},{x:v.x-s*3.4*w*q,y:v.y+2*Z*q}]);if(ow)edge(ow);c.fillStyle=col;c.fill();};e(1,C.maw,2.4);glow(v,11+lit*5,.85);e(.74,'#ff8a1c');e(.4,'#fff2a8');}}else eye(on(b*.46,F+36,R+.3,a0),n,3.9,k,C.eye,C.bark[0]);if(k>.1)for(const j of [0,1])if(!C.bare||j===0)lock([a0+Math.cos(.3)*(R+1),b*(2+j*2.4),F+40+j*.8+(C.bare?1.6:0)],[a0+R-2,b*(10+j*1.4),F+43+j*1.4+raise+(C.bare?1:0)],2.5,C.bare?C.bark:C.moss,0,1.5);}
      tube([[a0+R-1,0,F+32,2.7],[a0+R+3,0,F+30.4,2.9],[a0+R+5.4,.6,F+29.4,2.2]],C.bark,1.4);lock([a0+R+5,0,F+30],[a0+R+8,2.4,F+34],1.5,C.leaf,1,1.3);}});
  // ---- branches for arms ----
  for(const b of [-1,1]){const main=b>0,el=mix([ln*.6-7,b*21,F+31],[ln-6,b*21,F+(main?42:32)],[ln+10,b*(main?14:19),F+29]),hd=mix([ln*.6-1,b*25+sw,F+17],main?[ln-4,b*24,F+58]:[ln+4,b*24,F+30],main?[ln+27,b*-1,F+20]:[ln+6,b*24,F+24]),T=far(b)?C.far:C.bark;
    add(dep(-2,b*18)+(fr>0?-2:0)+(main?raise*7+slam*14:0),()=>{for(let i=0;i<4;i++){const k=i-1.5,d=[hd[0]-el[0],hd[1]-el[1],hd[2]-el[2]],l=Math.hypot(...d)||1,e=[hd[0]+d[0]/l*8+(i%2),hd[1]+d[1]/l*8+k*3,hd[2]+d[2]/l*8+Math.abs(k)*1.4];tube(flow([[...hd,2.2],[(hd[0]+e[0])/2,(hd[1]+e[1])/2+k,(hd[2]+e[2])/2,1.7],[...e,.5]],3),T,1.2);}
      tube(flow([[ln*.6-7,b*7.6,F+35,4.4],[...el,3.8],[...hd,3.4]],4),T,1.5);const s=[el[0]-1,el[1]+b*3,el[2]+9];tube([[...el,2],[...s,.8]],T,1.2);for(const k of [-1,0,1])lock(s,[s[0]+k*3,s[1]+b*(3+k*2),s[2]+5-Math.abs(k)*3],2.4,C.leaf,1,1.4);
      const m=el.map((v,i)=>v+(hd[i]-v)*.5);for(const k of [-1,1])lock([m[0],m[1],m[2]+2],[m[0]+k*3,m[1]+b*4,m[2]+7-k],2.2,C.leaf,1,1.4);});}
  // ---- the crown of leaves ----
  if(C.bare){const sw2=k=>Math.sin(now*1.1+k)*.8;
    // horns of dead wood, forked and tipped with young leaves
    for(const [t,L,up,r] of [[1.45,23,20,4.2],[-1.45,23,20,4.2],[2.9,9,25,3.6]]){const ct=Math.cos(t),st=Math.sin(t),P=(k,h,o)=>[ln*1.1+ct*L*k-st*(o||0),st*L*k+ct*(o||0)+sw2(t)*(h/30),F+46+h];add(dep(ln+ct*8,st*8)+4,()=>{const tip=[P(1.05,up*1.1,1),P(1.6,up*.8,-3),P(.42,up*1.2,2)];tube(flow([[...P(.1,-4),r+1.4],[...P(.62,up*.3),r],[...P(.95,up*.6),r*.7],[...tip[0],.6]],4),C.bark,1.4);tube(flow([[...P(.72,up*.36),r*.7],[...P(1.2,up*.5,-3),r*.5],[...tip[1],.5]],3),C.bark,1.2);tube(flow([[...P(.9,up*.56),r*.56],[...P(.66,up*.86,3),r*.4],[...tip[2],.5]],3),C.bark,1.2);for(const q of tip)for(const k of [-1,0,1])lock(q,[q[0]+k*2.4*st,q[1]+k*2.6+st*2,q[2]+5-Math.abs(k)*2.4],2,C.leaf,1,1.3);
        // grey-green moss hangs from the forks
        for(const k of [.9,1.3]){const a=P(k,up*.5);lock(a,[a[0],a[1]+sw2(k*5),a[2]-9-k*3],1.6,C.moss,0,1.3);}});}
    // shelves of mushrooms on the trunk, a vine wound round it
    add(dep(ln*.4,0)+.4,()=>{for(const s of [0,3.1416]){let q=[];const draw=()=>{if(q.length>2){trace(q,1);edge.line(4);trace(q,1);c.strokeStyle=C.leaf[1];c.lineWidth=2.4;c.stroke();}q=[];};for(let i=0;i<=22;i++){const t=s+1.9+i*.16,h=10+i*1.5;if(cl0(t)>.06&&Math.abs(X.wrap(t))>.95)q.push(on(t,F+h,R+.5,ln*h/48));else draw();}draw();}
      for(const [t,h,r] of [[1.25,20,4],[1.5,26,3],[-1.35,38,3.6],[2.7,17,4.2],[-2.4,24,3.6],[-2.1,30,2.8]]){if(cl0(t)<.05)continue;const v=on(t,F+h,R+1.6,ln*h/48),w=r*Z;c.beginPath();c.ellipse(v.x,v.y,w,w*.42,0,0,Math.PI);c.fillStyle='#ffe8d0';c.fill();edge(1.8);c.beginPath();c.moveTo(v.x-w,v.y);c.bezierCurveTo(v.x-w,v.y-w*1.3,v.x+w,v.y-w*1.3,v.x+w,v.y);c.quadraticCurveTo(v.x,v.y+w*.4,v.x-w,v.y);c.closePath();edge(2);c.fillStyle=C.cap[1];c.fill();c.fillStyle=C.cap[2];c.beginPath();c.ellipse(v.x-w*.36,v.y-w*.5,w*.28,w*.18,-.4,0,7);c.fill();puff({x:v.x+w*.3,y:v.y-w*.36},w*.15,'#fff4e6');}});
    // an owl that lives in it
    add(dep(ln,0)+13,()=>{const o=pt(ln+3,0,F+55+raise*2),s=Z*1.05,bl=Math.sin(now*.9)>.95,tl=Math.sin(now*.6)*.12;c.save();c.translate(o.x,o.y);c.scale(s,s);c.beginPath();c.ellipse(0,0,5,6.2,0,0,7);edge(2.4);c.fillStyle='#a8743e';c.fill();if(!back){c.beginPath();c.ellipse(tn*1.4,1.8,3.2,3.8,0,0,7);c.fillStyle='#f4dcb0';c.fill();}for(const k of [-1,1]){c.beginPath();c.ellipse(k*4.2,1,1.9,4.4,k*-.2,0,7);edge(1.4);c.fillStyle='#7c4e28';c.fill();}c.rotate(tl);for(const k of [-1,1]){c.beginPath();c.moveTo(k*2,-7);c.lineTo(k*5.4,-11);c.lineTo(k*4.8,-5);c.closePath();edge(1.8);c.fillStyle='#7c4e28';c.fill();}c.beginPath();c.ellipse(0,-5,5.2,4.2,0,0,7);edge(1.6);c.fillStyle='#a8743e';c.fill();if(!back){for(const k of [-1,1]){puff({x:k*2.3+tn,y:-5},2.2,bl?'#f4dcb0':'#fff6d8',1.1);if(!bl){puff({x:k*2.3+tn*1.3,y:-5},1.5,'#ffb52a');puff({x:k*2.3+tn*1.3,y:-5},.9,'#1c1226');}}c.beginPath();c.moveTo(tn-1,-3.8);c.lineTo(tn+1,-3.8);c.lineTo(tn,-1.8);c.closePath();c.fillStyle='#ff9a2c';c.fill();edge(.9);}c.restore();});}
  else add(dep(ln,0)+12+raise*2,()=>{for(const [x,y,h] of [[3,-9,58],[-3,9,60],[7,3,58]])tube([[ln,0,F+46,4],[ln+x,y,F+h,2.4]],C.bark,1.3);const q=BK_CANOPY.map((v,i)=>[ln*1.2+v[0],v[1]+Math.sin(now*1.2+i)*.3,F+64+v[2]+slam*-2+raise*1.6,v[3]]);
    wool(q,C.leaf,C.ln,null,1);
    // fruit and blossom on the side we see
    q.forEach((v,i)=>{const a=v[0]-ln*1.2,h=v[2]-F-64;if(dep(a,v[1])<2||(i%4!==1&&i%7!==3&&i%7!==5))return;const o=pt(ln*1.2+a*1.12,v[1]*1.12,v[2]+h*.1);if(i%4===1){const sh=Math.sin(now*(lit>.1?16:1.8)+i)*(lit>.1?1.4:.5),v={x:o.x+sh,y:o.y+2};c.strokeStyle=OL;c.lineWidth=1.4;c.beginPath();c.moveTo(o.x,o.y-3*Z);c.lineTo(v.x,v.y-2.4*Z);c.stroke();puff(v,3.1*Z,C.apple,1.9);c.fillStyle='rgba(120,8,30,.45)';c.beginPath();c.arc(v.x+.8,v.y+.8,2.3*Z,-.4,2);c.fill();puff({x:v.x-1.1*Z,y:v.y-1.1*Z},.85*Z,'#fff');}else if(i%7===3)flower(o,2.7*Z,'#ffffff','#ffc23a');else if(i%7===5)flower(o,2.4*Z,'#ffc4dc','#ffd23a');});});
  add(95,()=>{dust(28,slam,'#d8c8a0');for(let i=0;i<7;i++){const t=(now*.18+i*.21)%1,v=pt(ln+Math.cos(i*2.4+t*3)*22,Math.sin(i*2.4+t*3)*22,62-t*60);c.save();c.translate(v.x,v.y);c.rotate(t*8+i);c.globalAlpha=B3.ga*Math.sin(t*Math.PI);c.fillStyle=i%3===0?(C.bare?'#ffb04a':'#ffd0e4'):C.leaf[1+i%2];c.beginPath();c.ellipse(0,0,2.9,1.5,0,0,7);c.fill();c.restore();}
    if(slam>.1&&!C.bare)for(let i=0;i<3;i++){const v=pt(ln+16+i*7,-10+i*9,Math.abs(Math.sin(slam*3+i))*16+3);puff(v,3*Z,C.apple,1.8);puff({x:v.x-1,y:v.y-1},.9,'#fff');}});
  done();c.restore();return F;}
BOSS3D.harvestmatron.own=drawHarvest;BOSS3D.thornmother.own=drawThornmother;BOSS3D.glenkeeper.own=drawGlenkeeper;for(const id in BK_TREE)BOSS3D[id].own=(p,o)=>drawElderTree(p,BK_TREE[id],o);
Object.assign(B3_TOP,{harvestmatron:84,thornmother:68,glenkeeper:100,gnarledelder:104,gnarlroot:104});
Object.assign(BK_LIT,{thornmother:120,glenkeeper:160,gnarlroot:160});

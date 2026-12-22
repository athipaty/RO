"use strict";
/* ================= each mage known by its outfit (v2.3.644, user request: "focus on the outfit": the mages all wore dark
   blue and purple robes of the same shape) =================
   One big signature piece over the body for each mage, drawn in the new art's style over the robe and under the near arm:
     Arcanist      a star-blue mantle and a long star stole hanging down the front
     Stormcaller   storm clouds over both shoulders, little bolts crackling down from them; Tempest Sage darker, more bolts
     Hexweaver     a tattered witch's shawl with a magenta hex eye, and a ragged hem; Voidcaller a turning void on the chest
                   and dark void tendrils at the hem
     Chronomancer  turning brass gears on the shoulders and a clock face on the chest; Timeweaver the same in gold, glowing
   Priests (v2.3.645): Cleric a sky-blue healer's tabard with a glowing heart; Templar a steel breastplate with a turning
   sun, round pauldrons and a blue chevron skirt (Dawnknight in copper and crimson); Oracle a silver crescent collar and
   moon-phase orbs circling the waist (Starseer in gold); Ascetic big wooden prayer beads with a red bead and tassel
   (Lotus Sage in pink and gold).
   jobBody(cls,x,y,by,f,bk) is called by js/hero2.js after the torso (x = centre, y = ground, by = the belt line).
   window.JOBBODY_OFF = true hides them (for comparing). Looks only. */
const JB_OL='#2a1c14';
const jbFS=()=>{ctx.fill();ctx.stroke();};
function jbGear(cx,cy,r,n,rot,col,hub){ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);ctx.fillStyle=col;ctx.strokeStyle=JB_OL;ctx.lineWidth=1.1;ctx.beginPath();
  for(let i=0;i<n*2;i++){const a=i/(n*2)*Math.PI*2,rr=i%2?r:r*1.28;const a2=a+Math.PI/(n*2);ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);ctx.lineTo(Math.cos(a2)*rr,Math.sin(a2)*rr);}
  ctx.closePath();jbFS();ctx.fillStyle=hub;ctx.beginPath();ctx.arc(0,0,r*.42,0,7);jbFS();ctx.restore();}
const JOB_BODY={
  starmantle(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.4;
    ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(x-6,by-17);ctx.quadraticCurveTo(x-13,by-16,x-13.5,by-9);ctx.quadraticCurveTo(x-7,by-6.5,x,by-8);ctx.quadraticCurveTo(x+7,by-6.5,x+13.5,by-9);ctx.quadraticCurveTo(x+13,by-16,x+6,by-17);ctx.closePath();jbFS();
    ctx.strokeStyle=o.t;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-13.3,by-9.3);ctx.quadraticCurveTo(x-7,by-6.9,x,by-8.4);ctx.quadraticCurveTo(x+7,by-6.9,x+13.3,by-9.3);ctx.stroke();
    const star=(sx,sy,r)=>{ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;ctx.lineTo(sx+Math.cos(a)*rr,sy+Math.sin(a)*rr);}ctx.closePath();ctx.fill();};
    ctx.fillStyle=o.t;for(const [dx,dy,r] of [[-9,-12,1.8],[8.5,-11,1.5],[-4.5,-10,1.1],[11,-14.5,1.1]])star(x+dx,by+dy,r);
    for(const k of [-1,1]){const sw=Math.sin(now*2+k)*.4;ctx.fillStyle=o.c;ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x+k*2,by-9);ctx.lineTo(x+k*6.5,by-9);ctx.lineTo(x+k*6+sw,y-2);ctx.lineTo(x+k*4+sw,y);ctx.lineTo(x+k*2+sw,y-2);ctx.closePath();jbFS();
      ctx.strokeStyle=o.t;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x+k*2.6,by-8);ctx.lineTo(x+k*2.6+sw,y-2.6);ctx.moveTo(x+k*5.9,by-8);ctx.lineTo(x+k*5.6+sw,y-2.6);ctx.stroke();
      ctx.fillStyle=o.t;star(x+k*4.2+sw*.5,by-4,1.7);star(x+k*4.1+sw,y-5,1.4);}
    if(!bk){ctx.strokeStyle=JB_OL;ctx.lineWidth=1.1;ctx.fillStyle=o.t;ctx.beginPath();ctx.arc(x,by-15,2.3,0,7);jbFS();ctx.fillStyle=o.gem;ctx.beginPath();ctx.arc(x,by-15,1,0,7);ctx.fill();}
    ctx.restore();},
  stormclouds(x,y,by,f,bk,o){ctx.save();const P=[];for(const k of [-1,1])P.push([x+k*9.5,by-15.5,4.8],[x+k*5.5,by-18,3.8],[x+k*13,by-12,3.9],[x+k*11.5,by-18.5,3.3]);
    // lightning first, so it comes out from under the cloud
    for(const k of [-1,1]){const ph=(now*o.rate+(k>0?.5:0))%1;if(ph<o.on){const sx=x+k*12,sy=by-11,j=Math.floor(now*20)%2?1:-1;ctx.strokeStyle=o.bolt;ctx.lineWidth=1.6;ctx.lineJoin='round';
      ctx.shadowColor=o.bolt;ctx.shadowBlur=4;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx+k*2.5+j,sy+4);ctx.lineTo(sx+k*.5,sy+5.5);ctx.lineTo(sx+k*3.5,sy+11);ctx.stroke();ctx.shadowBlur=0;}}
    ctx.lineWidth=3.2;ctx.strokeStyle=JB_OL;for(const [cx,cy,r] of P){ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.stroke();}
    ctx.fillStyle=o.c;for(const [cx,cy,r] of P){ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();}
    ctx.fillStyle=o.c2;for(const [cx,cy,r] of P){ctx.beginPath();ctx.arc(cx,cy+r*.35,r*.72,0,Math.PI);ctx.fill();}
    ctx.fillStyle='rgba(255,255,255,.35)';for(const [cx,cy,r] of P){ctx.beginPath();ctx.ellipse(cx-r*.3,cy-r*.45,r*.45,r*.22,-.3,0,7);ctx.fill();}
    ctx.restore();},
  hexshawl(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;
    // a ragged hem round the robe
    ctx.fillStyle=o.hem;ctx.beginPath();ctx.moveTo(x-11,y-4);for(let i=0;i<=7;i++){const u=i/7,px=x-11.5+u*23;ctx.lineTo(px,y-4+(i%2?0:0));ctx.lineTo(px+1.6,y+2.6+(i%3)*.8+Math.sin(now*2+i)*.3);}ctx.lineTo(x+11.5,y-4);ctx.closePath();jbFS();
    // the shawl, pointed and torn at the bottom
    ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(x-6,by-17.2);ctx.quadraticCurveTo(x-12.5,by-16.5,x-12.8,by-9);
    const pts=[[-12.8,-6],[-10.5,0],[-8,-3.5],[-5,3],[-2.5,-2],[0,4.5],[2.5,-2],[5,3],[8,-3.5],[10.5,0],[12.8,-6]];for(const [dx,dy] of pts)ctx.lineTo(x+dx,by+dy+Math.sin(now*2.4+dx)*.3);
    ctx.quadraticCurveTo(x+12.5,by-16.5,x+6,by-17.2);ctx.closePath();jbFS();
    ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=.8;for(const k of [-7,-2,3,8]){ctx.beginPath();ctx.moveTo(x+k,by-15);ctx.lineTo(x+k*.9,by-1);ctx.stroke();}
    if(!bk){// the hex eye
      const ex=x,ey=by-5;ctx.fillStyle=o.eyeBg;ctx.strokeStyle=o.glow;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(ex-4.4,ey);ctx.quadraticCurveTo(ex,ey-3.6,ex+4.4,ey);ctx.quadraticCurveTo(ex,ey+3.6,ex-4.4,ey);ctx.closePath();ctx.fill();ctx.stroke();
      const g=.6+.4*Math.sin(now*2.6);ctx.globalAlpha=g;ctx.fillStyle=o.glow;ctx.beginPath();ctx.arc(ex+Math.sin(now*.9)*1.2,ey,1.5,0,7);ctx.fill();ctx.globalAlpha=1;
      ctx.strokeStyle=o.glow;ctx.lineWidth=.8;for(const k of [-1,0,1]){ctx.beginPath();ctx.moveTo(ex+k*2.4,ey-3.2);ctx.lineTo(ex+k*3.2,ey-4.8);ctx.stroke();}}
    ctx.restore();},
  void(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;
    // dark tendrils curling down from the hem
    for(let i=0;i<5;i++){const px=x-9+i*4.5,sw=Math.sin(now*2.2+i*1.3)*1.6,L=5+(i%2)*3;ctx.fillStyle=o.tend;ctx.beginPath();ctx.moveTo(px-2,y-4);ctx.quadraticCurveTo(px+sw,y+L*.5,px+sw*1.6,y+L);ctx.quadraticCurveTo(px+sw*.4+1.4,y+L*.4,px+2,y-4);ctx.closePath();jbFS();
      ctx.fillStyle=o.glow;ctx.beginPath();ctx.arc(px+sw*1.6,y+L,1,0,7);ctx.fill();}
    if(!bk){const cx=x,cy=by-6.5,R=6;ctx.fillStyle=o.core;ctx.beginPath();ctx.arc(cx,cy,R,0,7);jbFS();
      ctx.lineWidth=1.2;for(let i=0;i<3;i++){const a=now*1.8+i*2.09;ctx.strokeStyle=i===1?o.glow2:o.glow;ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(cx,cy,R*(.45+i*.17),a,a+2.2);ctx.stroke();}
      ctx.globalAlpha=1;for(let i=0;i<4;i++){const q=(now*.6+i/4)%1,a=i*1.57+now*.8,rr=R*2.1*(1-q);ctx.fillStyle=o.glow;ctx.globalAlpha=q;ctx.fillRect(cx+Math.cos(a)*rr-.6,cy+Math.sin(a)*rr*.8-.6,1.2,1.2);}
      ctx.globalAlpha=1;ctx.fillStyle='#000';ctx.beginPath();ctx.arc(cx,cy,R*.3,0,7);ctx.fill();}
    ctx.restore();},
  clockwork(x,y,by,f,bk,o){ctx.save();const t=now*o.spin;
    for(const k of [-1,1])jbGear(x+k*10.5,by-14.5,4.2*o.size,8,k*t,o.brass,o.hub);
    if(!bk){const cx=x,cy=by-8.5,R=4.6;ctx.strokeStyle=JB_OL;ctx.lineWidth=1.2;ctx.fillStyle=o.brass;ctx.beginPath();ctx.arc(cx,cy,R+1.4,0,7);jbFS();
      ctx.fillStyle=o.face;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();
      if(o.glow){ctx.globalAlpha=.35+.2*Math.sin(now*3);ctx.fillStyle=o.glow;ctx.beginPath();ctx.arc(cx,cy,R+3,0,7);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle=o.face;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();}
      ctx.fillStyle=JB_OL;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;ctx.beginPath();ctx.arc(cx+Math.cos(a)*(R-1),cy+Math.sin(a)*(R-1),i%3?.35:.6,0,7);ctx.fill();}
      ctx.strokeStyle=JB_OL;ctx.lineCap='round';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(now*1.2-1.57)*3.4,cy+Math.sin(now*1.2-1.57)*3.4);ctx.stroke();
      ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(now*.1)*2.2,cy+Math.sin(now*.1)*2.2);ctx.stroke();
      ctx.fillStyle=o.brass;ctx.beginPath();ctx.arc(cx,cy,.9,0,7);ctx.fill();}
    ctx.restore();},  // ---- priests (v2.3.645) ----
  tabard(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;const sw=Math.sin(now*1.8)*.4;
    ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(x-6.5,by-11);ctx.lineTo(x+6.5,by-11);ctx.lineTo(x+7.5+sw,y-3);ctx.lineTo(x+sw,y+.5);ctx.lineTo(x-7.5+sw,y-3);ctx.closePath();jbFS();
    ctx.strokeStyle=o.t;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x-5.6,by-10);ctx.lineTo(x-6.5+sw,y-3.4);ctx.lineTo(x+sw,y-.5);ctx.lineTo(x+6.5+sw,y-3.4);ctx.lineTo(x+5.6,by-10);ctx.stroke();
    if(!bk){const cx=x+sw*.5,cy=by+4.5,g=.5+.3*Math.sin(now*2.4);ctx.globalAlpha=g;ctx.fillStyle=o.glow;ctx.beginPath();ctx.arc(cx,cy,6.5,0,7);ctx.fill();ctx.globalAlpha=1;
      ctx.fillStyle=o.heart;ctx.strokeStyle=JB_OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(cx,cy+3.6);ctx.bezierCurveTo(cx-5.4,cy-.4,cx-3,cy-5,cx,cy-2.2);ctx.bezierCurveTo(cx+3,cy-5,cx+5.4,cy-.4,cx,cy+3.6);ctx.closePath();jbFS();
      ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.ellipse(cx-1.6,cy-1.6,1,.6,-.6,0,7);ctx.fill();
      for(let i=0;i<3;i++){const q=(now*.5+i/3)%1;ctx.globalAlpha=1-q;ctx.fillStyle=o.glow;const px=cx+(i-1)*6,py=cy-2-q*10;ctx.fillRect(px-.7,py-2,1.4,4);ctx.fillRect(px-2,py-.7,4,1.4);}ctx.globalAlpha=1;}
    ctx.restore();},
  plate(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;
    // tabard skirt with chevrons
    ctx.fillStyle=o.cloth;ctx.beginPath();ctx.moveTo(x-5.5,by-2);ctx.lineTo(x+5.5,by-2);ctx.lineTo(x+5.5,y-2);ctx.lineTo(x,y+.6);ctx.lineTo(x-5.5,y-2);ctx.closePath();jbFS();
    ctx.strokeStyle=o.t;ctx.lineWidth=1.3;for(const d of [3,6.5]){ctx.beginPath();ctx.moveTo(x-5,by+d-1);ctx.lineTo(x,by+d+1.6);ctx.lineTo(x+5,by+d-1);ctx.stroke();}
    // the breastplate
    ctx.strokeStyle=JB_OL;ctx.fillStyle=o.steel;ctx.beginPath();ctx.moveTo(x-8.5,by-11.5);ctx.quadraticCurveTo(x,by-13.5,x+8.5,by-11.5);ctx.lineTo(x+8,by-3.5);ctx.quadraticCurveTo(x,by+.5,x-8,by-3.5);ctx.closePath();jbFS();
    ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.ellipse(x-f*4,by-8.5,1.6,3,f*.2,0,7);ctx.fill();
    if(!bk){const cx=x,cy=by-6.5;ctx.fillStyle=o.t;ctx.strokeStyle=JB_OL;ctx.lineWidth=1;ctx.beginPath();for(let i=0;i<16;i++){const a=i/16*Math.PI*2+now*.4,r=i%2?2.4:4.4;ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);}ctx.closePath();jbFS();
      ctx.fillStyle=o.gem;ctx.beginPath();ctx.arc(cx,cy,1.5,0,7);ctx.fill();}
    // round pauldrons
    for(const k of [-1,1]){ctx.fillStyle=o.steel;ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(x+k*11,by-11,5.2,4.2,k*.3,Math.PI*.9,Math.PI*2.1);ctx.closePath();jbFS();
      ctx.strokeStyle=o.t;ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(x+k*11,by-10.4,4.2,3,k*.3,Math.PI*.95,Math.PI*2.05);ctx.stroke();}
    ctx.restore();},
  moons(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;
    // a big crescent collar across the chest
    if(!bk){ctx.fillStyle=o.moon;ctx.beginPath();ctx.arc(x,by-7,9.5,.2*Math.PI,.8*Math.PI);ctx.arc(x,by-10.5,8.5,.78*Math.PI,.22*Math.PI,true);ctx.closePath();jbFS();
      ctx.fillStyle=o.gem;ctx.beginPath();ctx.moveTo(x,by-1.4);ctx.lineTo(x+1.8,by+.8);ctx.lineTo(x,by+3);ctx.lineTo(x-1.8,by+.8);ctx.closePath();jbFS();}
    // moon-phase orbs circling the waist: behind ones drawn dim
    const n=5;for(let i=0;i<n;i++){const a=now*.9+i/n*Math.PI*2,px=x+Math.cos(a)*14,py=by+1+Math.sin(a)*3.2,front=Math.sin(a)>0;
      ctx.globalAlpha=front?1:.55;ctx.fillStyle=o.orb;ctx.strokeStyle=JB_OL;ctx.lineWidth=1;ctx.beginPath();ctx.arc(px,py,2.3,0,7);jbFS();
      const ph=(i/n)*2-1;ctx.fillStyle=o.dark;ctx.beginPath();ctx.ellipse(px+ph*1.2,py,2.3*Math.abs(ph)*.9+.2,2.2,0,0,7);ctx.fill();}
    ctx.globalAlpha=1;ctx.restore();},
  beads(x,y,by,f,bk,o){ctx.save();
    const N=12;for(let i=0;i<N;i++){const u=i/(N-1),px=x-10+u*20,py=by-9+Math.sin(u*Math.PI)*11+Math.sin(now*2+i)*.15;
      ctx.fillStyle=o.bead;ctx.strokeStyle=JB_OL;ctx.lineWidth=1;ctx.beginPath();ctx.arc(px,py,2.1,0,7);ctx.fill();ctx.stroke();
      ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.arc(px-.6,py-.7,.6,0,7);ctx.fill();}
    if(!bk){const cx=x,cy=by+3;ctx.fillStyle=o.big;ctx.strokeStyle=JB_OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.arc(cx,cy,3.2,0,7);ctx.fill();ctx.stroke();
      ctx.fillStyle=o.tassel;ctx.beginPath();ctx.moveTo(cx-1.6,cy+2.6);ctx.lineTo(cx+1.6,cy+2.6);ctx.lineTo(cx+2.8+Math.sin(now*2)*.5,cy+10);ctx.lineTo(cx-2.8+Math.sin(now*2)*.5,cy+10);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=.6;for(const d of [-1.2,0,1.2]){ctx.beginPath();ctx.moveTo(cx+d*.6,cy+3.5);ctx.lineTo(cx+d+Math.sin(now*2)*.5,cy+9.5);ctx.stroke();}}
    ctx.restore();}};
const JOB_BODIES={
  arcanist:['starmantle',{c:'#2a3c9a',t:'#f0cc5a',gem:'#7fd3ff'}],
  stormcaller:['stormclouds',{c:'#9aa4b8',c2:'#6a7488',bolt:'#ffe84a',rate:.7,on:.14}],
  tempestsage:['stormclouds',{c:'#5a5e74',c2:'#3a3c4e',bolt:'#bff4ff',rate:1.3,on:.3}],
  hexweaver:['hexshawl',{c:'#4a1e52',hem:'#2a1030',eyeBg:'#1a0a1e',glow:'#ff4ad8'}],
  voidcaller:['void',{core:'#0a0a14',glow:'#3ae8c8',glow2:'#b07aff',tend:'#16161c'}],
  chronomancer:['clockwork',{brass:'#c8963a',hub:'#8a6020',face:'#f4ecd4',spin:.6,size:1}],
  cleric:['tabard',{c:'#8fc8f0',t:'#e8c25a',heart:'#ffeaa0',glow:'#fff4c0'}],
  templar:['plate',{steel:'#c8ccd4',cloth:'#2e5aa8',t:'#e8c25a',gem:'#7fd3ff'}],
  dawnknight:['plate',{steel:'#e8a860',cloth:'#7a1a2a',t:'#ffd86a',gem:'#ff6a3a'}],
  oracle:['moons',{moon:'#e8ecf8',gem:'#c8a8ff',orb:'#f4f6ff',dark:'#6a6aa8'}],
  starseer:['moons',{moon:'#e8c060',gem:'#ffffff',orb:'#fff2c0',dark:'#14141e'}],
  ascetic:['beads',{bead:'#8a5a32',big:'#c8402a',tassel:'#e8a030'}],
  lotussage:['beads',{bead:'#f4d8e0',big:'#e8c25a',tassel:'#f08aa8'}],
  timeweaver:['clockwork',{brass:'#f0c040',hub:'#b8862a',face:'#fff8e0',glow:'#ffe08a',spin:.9,size:1.15}]};
function jobBody(cls,x,y,by,f,bk){if(window.JOBBODY_OFF||!cls)return;const B=JOB_BODIES[cls];if(!B||!JOB_BODY[B[0]])return;
  try{JOB_BODY[B[0]](x,y,by,f,bk,B[1]);}catch(e){}}

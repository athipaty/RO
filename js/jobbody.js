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
   Shadows (v2.3.646): Shade a dagger bandolier and red scarf tails flying behind; Nightblade a red ninja sash with long
   streaming tails and a spinning shuriken (Soulreaper in cyan); Venomancer a green snake draped over the shoulders, its head
   on the chest flicking its tongue (Plaguelord purple); Phantom ghost flames on the shoulders, a misty fading hem and a
   soul lantern (Umbral Dancer violet).
   Smiths (v2.3.647): Forgehand a tool belt with tongs and a hammer, a soot smudge and sparks; Runesmith rune stones
   circling the waist and a glowing rune tablet on a chain (Forgemaster molten black and orange); Coinbreaker a chain of gold
   coins and a fat bouncing money pouch that flips a coin (Goldlord purple and gold with a ruby).
   Archers (v2.3.648): Ranger a mantle of leaves with a leaf brooch; Sharpshooter an arrow bandolier and a bullseye badge
   with an arrow in it (Deadeye black and glowing gold); Wildstalker a shaggy wolf-fur mantle with paws and a fang necklace
   (Beastlord dark, glowing eyes); Falconer a skirt of long feathers and a falcon's bell (Skywarden white, blue tips, gold wings).
   Swordsmen (v2.3.648): Warden a blue tabard with a shield crest over a mail skirt; Bulwark heavy riveted plate
   tassets (Aegislord gold); Ravager a fur kilt, a horned buckle, a tooth chain and red war-ribbons (Warbringer
   black and gold); Runeguard ice crystals growing from the shoulders and a glowing rune belt (Runelord bigger, white).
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
    ctx.restore();},
  // ---- shadows (v2.3.646) ----
  daggers(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;
    // a leather bandolier from the far shoulder to the near hip, with throwing knives in it
    ctx.fillStyle=o.strap;ctx.beginPath();ctx.moveTo(x-f*11,by-9);ctx.lineTo(x-f*7,by-10.5);ctx.lineTo(x+f*10,by+4.5);ctx.lineTo(x+f*6,by+6);ctx.closePath();jbFS();
    if(!bk)for(let i=0;i<4;i++){const u=.12+i*.24,px=x-f*9+u*f*17,py=by-9.7+u*15;ctx.save();ctx.translate(px,py);ctx.rotate(-f*.75);
      ctx.fillStyle=o.blade;ctx.strokeStyle=JB_OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-1.3,-1);ctx.lineTo(0,-7.5);ctx.lineTo(1.3,-1);ctx.closePath();jbFS();
      ctx.fillStyle=o.hilt;ctx.fillRect(-2,-1.2,4,1.6);ctx.strokeRect(-2,-1.2,4,1.6);ctx.fillRect(-.8,.4,1.6,2.6);ctx.restore();}
    // the scarf tails flying out behind
    const sw=Math.sin(now*3.2);ctx.fillStyle=o.scarf;ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;
    for(const k of [0,1]){ctx.beginPath();ctx.moveTo(x-f*7,by-14+k*2);ctx.quadraticCurveTo(x-f*(16+k*3),by-14+sw*2+k*3,x-f*(23+k*2),by-10+sw*3+k*4);ctx.lineTo(x-f*(21+k*2),by-7+sw*3+k*4);ctx.quadraticCurveTo(x-f*(14+k*3),by-10+sw+k*3,x-f*7,by-10.5+k*2);ctx.closePath();jbFS();}
    ctx.restore();},
  sash(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;const t=now*3.4;
    // two long tails streaming behind from a knot at the hip
    for(const k of [0,1]){ctx.fillStyle=k?o.c2:o.c;const L=20+k*4,w=2.6;ctx.beginPath();ctx.moveTo(x-f*7,by-1+k*1.5);
      for(let i=1;i<=6;i++){const u=i/6;ctx.lineTo(x-f*(7+u*L),by-1+k*1.5+u*(6+k*2)+Math.sin(t-u*4+k)*u*3);}
      for(let i=6;i>=0;i--){const u=i/6;ctx.lineTo(x-f*(7+u*L),by-1+k*1.5+u*(6+k*2)+Math.sin(t-u*4+k)*u*3+w*(1-u*.4));}
      ctx.closePath();jbFS();}
    ctx.fillStyle=o.c;ctx.beginPath();ctx.roundRect(x-10,by-2.6,20,4.2,1.5);jbFS();
    ctx.beginPath();ctx.ellipse(x-f*7,by-.5,2.6,2.2,0,0,7);jbFS();
    if(!bk){const cx=x+f*3,cy=by-.4;ctx.save();ctx.translate(cx,cy);ctx.rotate(now*1.5);ctx.fillStyle=o.star;ctx.strokeStyle=JB_OL;ctx.lineWidth=1;ctx.beginPath();
      for(let i=0;i<8;i++){const a=i/8*Math.PI*2,r=i%2?1.6:5;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();jbFS();ctx.fillStyle=JB_OL;ctx.beginPath();ctx.arc(0,0,.9,0,7);ctx.fill();ctx.restore();}
    ctx.restore();},
  snake(x,y,by,f,bk,o){ctx.save();const t=now*2;
    // the body draped over both shoulders and down across the chest
    const P=[];for(let i=0;i<=24;i++){const u=i/24;let px,py;
      if(u<.35){const v=u/.35;px=x-f*(14-v*2);py=by+2-v*15;}            // the tail hanging at the far side
      else if(u<.65){const v=(u-.35)/.3;px=x-f*(12-v*24);py=by-13-Math.sin(v*Math.PI)*2.5;} // across the shoulders
      else{const v=(u-.65)/.35;px=x+f*(12-v*12);py=by-13+v*10;}       // down the chest
      py+=Math.sin(t+u*9)*.6;P.push([px,py,1.2+Math.sin(u*Math.PI)*1.9]);}
    ctx.lineCap='round';ctx.lineJoin='round';
    ctx.strokeStyle=JB_OL;ctx.lineWidth=6.4;ctx.beginPath();P.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.stroke();
    ctx.strokeStyle=o.c;ctx.lineWidth=4;ctx.stroke();
    ctx.fillStyle=o.spot;for(let i=2;i<P.length-2;i+=3){ctx.beginPath();ctx.arc(P[i][0],P[i][1]-.4,.9,0,7);ctx.fill();}
    if(!bk){const [hx,hy]=P[P.length-1],sway=Math.sin(now*2.6)*1.2;ctx.save();ctx.translate(hx+sway,hy+1.5);
      ctx.fillStyle=o.c;ctx.strokeStyle=JB_OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(0,0,4,3.2,0,0,7);jbFS();
      ctx.fillStyle=o.eye;for(const k of [-1.6,1.6]){ctx.beginPath();ctx.ellipse(k,-.6,.9,1.1,0,0,7);ctx.fill();}ctx.fillStyle=JB_OL;for(const k of [-1.6,1.6])ctx.fillRect(k-.2,-1.4,.4,1.6);
      if(Math.sin(now*5)>.3){ctx.strokeStyle=o.tongue;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(0,2.8);ctx.lineTo(0,5);ctx.lineTo(-1,6);ctx.moveTo(0,5);ctx.lineTo(1,6);ctx.stroke();}
      ctx.restore();}
    ctx.restore();},
  wisps(x,y,by,f,bk,o){ctx.save();
    // the robe's hem fades away into mist
    const g=ctx.createLinearGradient(0,y-7,0,y+2);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,o.mist);ctx.fillStyle=g;
    ctx.beginPath();ctx.moveTo(x-12,y-7);for(let i=0;i<=6;i++){const px=x-12+i*4;ctx.lineTo(px,y+1.5+Math.sin(now*2.5+i)*1.4);}ctx.lineTo(x+12,y-7);ctx.closePath();ctx.fill();
    // ghost flames on both shoulders
    for(const k of [-1,1])for(let j=0;j<2;j++){const px=x+k*(14-j*3),py=by-4+j*1.5,h=8+Math.sin(now*4+k+j*2)*2;ctx.globalAlpha=.9-j*.25;
      ctx.fillStyle=o.flame;ctx.strokeStyle=o.edge;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(px-3,py);ctx.quadraticCurveTo(px-3.5,py-h*.5,px+Math.sin(now*5+k)*1.5,py-h);ctx.quadraticCurveTo(px+3.5,py-h*.5,px+3,py);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.fillStyle=o.core;ctx.beginPath();ctx.ellipse(px,py-2,1.3,2.4,0,0,7);ctx.fill();}
    ctx.globalAlpha=1;
    // a floating soul lantern at the far hip
    const lx=x-f*14,ly=by+1+Math.sin(now*1.8)*1.5;ctx.strokeStyle=JB_OL;ctx.lineWidth=1.1;ctx.fillStyle=o.metal;ctx.beginPath();ctx.roundRect(lx-2.6,ly-3.6,5.2,7,1.2);jbFS();
    ctx.globalAlpha=.6+.3*Math.sin(now*3);ctx.fillStyle=o.core;ctx.beginPath();ctx.ellipse(lx,ly,1.7,2.4,0,0,7);ctx.fill();ctx.globalAlpha=1;
    ctx.beginPath();ctx.moveTo(lx,ly-3.6);ctx.lineTo(lx,ly-6);ctx.stroke();
    ctx.restore();},
  // ---- smiths (v2.3.647) ----
  tools(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;
    ctx.fillStyle=o.belt;ctx.beginPath();ctx.roundRect(x-11,by-2.4,22,4.4,1.4);jbFS();
    ctx.fillStyle=o.buckle;ctx.beginPath();ctx.roundRect(x-2,by-2.2,4,4,.8);jbFS();
    const sw=Math.sin(now*2.2)*.12;
    // tongs on the near hip
    ctx.save();ctx.translate(x+f*8,by+1.5);ctx.rotate(f*(.15+sw));ctx.strokeStyle=JB_OL;ctx.lineWidth=3;ctx.lineCap='round';
    for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(k*1.4,9);ctx.lineTo(k*.4,12);ctx.stroke();}
    ctx.strokeStyle=o.metal;ctx.lineWidth=1.4;for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(k*1.4,9);ctx.lineTo(k*.4,12);ctx.stroke();}ctx.restore();
    // a hammer on the far hip
    ctx.save();ctx.translate(x-f*8,by+1.5);ctx.rotate(-f*(.2+sw));ctx.fillStyle=o.wood;ctx.strokeStyle=JB_OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(-1,0,2,10,.8);jbFS();
    ctx.fillStyle=o.metal;ctx.beginPath();ctx.roundRect(-3.6,8.5,7.2,4,1);jbFS();ctx.restore();
    // a soot smudge and sparks rising off the apron
    ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(x-f*3,by+6,3,1.6,.3,0,7);ctx.fill();
    for(let i=0;i<5;i++){const q=(now*.9+i/5)%1,px=x+Math.sin(i*7.3)*8+Math.sin(now*3+i)*1.2,py=by+6-q*16;ctx.globalAlpha=1-q;ctx.fillStyle=q<.5?o.spark:o.spark2;ctx.fillRect(px-.7,py-.7,1.4,1.4);}
    ctx.globalAlpha=1;ctx.restore();},
  runestones(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;
    const g=.55+.35*Math.sin(now*2.6);
    const glyph=(cx,cy,sz,i)=>{ctx.strokeStyle=o.glow;ctx.lineWidth=1;ctx.globalAlpha=g;ctx.beginPath();
      if(i%3===0){ctx.moveTo(cx,cy-sz);ctx.lineTo(cx,cy+sz);ctx.moveTo(cx,cy-sz*.3);ctx.lineTo(cx+sz*.7,cy-sz);}
      else if(i%3===1){ctx.moveTo(cx-sz*.6,cy+sz);ctx.lineTo(cx,cy-sz);ctx.lineTo(cx+sz*.6,cy+sz);ctx.moveTo(cx-sz*.4,cy+sz*.2);ctx.lineTo(cx+sz*.4,cy+sz*.2);}
      else{ctx.moveTo(cx-sz*.6,cy-sz);ctx.lineTo(cx+sz*.6,cy+sz);ctx.moveTo(cx+sz*.6,cy-sz);ctx.lineTo(cx-sz*.6,cy+sz);}
      ctx.stroke();ctx.globalAlpha=1;ctx.strokeStyle=JB_OL;ctx.lineWidth=1.2;};
    // stones circling the waist
    const n=4;for(let i=0;i<n;i++){const a=now*.8+i/n*Math.PI*2,px=x+Math.cos(a)*15,py=by+2+Math.sin(a)*3.5+Math.sin(now*2+i)*.8,front=Math.sin(a)>0;
      ctx.globalAlpha=front?1:.6;ctx.fillStyle=o.stone;ctx.beginPath();ctx.moveTo(px-2.6,py-3.2);ctx.lineTo(px+2.4,py-3.6);ctx.lineTo(px+2.8,py+3);ctx.lineTo(px-2.4,py+3.4);ctx.closePath();jbFS();ctx.globalAlpha=1;
      if(front)glyph(px,py,1.8,i);}
    // a rune tablet hanging on a chain at the chest
    if(!bk){ctx.strokeStyle=o.chain;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-6,by-10);ctx.lineTo(x,by-3.5);ctx.lineTo(x+6,by-10);ctx.stroke();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;
      const sw=Math.sin(now*1.7)*.08;ctx.save();ctx.translate(x,by-3.5);ctx.rotate(sw);
      ctx.globalAlpha=g*.5;ctx.fillStyle=o.glow;ctx.beginPath();ctx.ellipse(0,4,7,6.5,0,0,7);ctx.fill();ctx.globalAlpha=1;
      ctx.fillStyle=o.stone;ctx.beginPath();ctx.moveTo(-4.4,0);ctx.lineTo(4.4,0);ctx.lineTo(4.8,8);ctx.lineTo(0,9.4);ctx.lineTo(-4.8,8);ctx.closePath();jbFS();ctx.restore();
      glyph(x,by+.8,2.6,0);}
    ctx.restore();},
  coins(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;
    const coin=(cx,cy,r,face)=>{ctx.fillStyle=o.gold;ctx.lineWidth=1;ctx.strokeStyle=JB_OL;ctx.beginPath();ctx.ellipse(cx,cy,r*Math.max(.25,Math.abs(face)),r,0,0,7);ctx.fill();ctx.stroke();
      if(Math.abs(face)>.5){ctx.strokeStyle=o.dark;ctx.lineWidth=.7;ctx.beginPath();ctx.arc(cx,cy,r*.55,0,7);ctx.stroke();}};
    // a chain of big gold coins from the far shoulder to the near hip
    for(let i=0;i<6;i++){const u=i/5,px=x-f*10+u*f*18,py=by-9+u*12+Math.sin(u*Math.PI)*2;coin(px,py,2.3,1);}
    if(o.gem&&!bk){ctx.fillStyle=o.gem;ctx.strokeStyle=JB_OL;ctx.lineWidth=1;const px=x-f*1,py=by-2.8;ctx.beginPath();ctx.moveTo(px,py-2.6);ctx.lineTo(px+2,py);ctx.lineTo(px,py+2.6);ctx.lineTo(px-2,py);ctx.closePath();jbFS();}
    // a fat money pouch bouncing on the far hip
    const b=Math.abs(Math.sin(now*3))*1.2,px=x-f*11,py=by+4-b;ctx.fillStyle=o.pouch;ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;
    ctx.beginPath();ctx.moveTo(px-2,py-4);ctx.quadraticCurveTo(px-6.5,py-1,px-5.5,py+3.5);ctx.quadraticCurveTo(px,py+6.5,px+5.5,py+3.5);ctx.quadraticCurveTo(px+6.5,py-1,px+2,py-4);ctx.closePath();jbFS();
    ctx.fillStyle=o.tie;ctx.beginPath();ctx.roundRect(px-2.6,py-5,5.2,1.8,.6);jbFS();
    ctx.fillStyle=o.gold;ctx.font='bold 5px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(o.mark,px,py+1.5);
    // a coin flipping up out of the pouch now and then
    const q=(now*.7)%1;if(q<.5){const h=Math.sin(q/.5*Math.PI)*9;coin(px+f*2,py-6-h,1.8,Math.cos(now*12));}
    ctx.restore();},
  // ---- archers (v2.3.648) ----
  leafmantle(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.1;
    const leaf=(px,py,a,L,col)=>{ctx.save();ctx.translate(px,py);ctx.rotate(a);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(L*.45,L*.5,0,L);ctx.quadraticCurveTo(-L*.45,L*.5,0,0);ctx.closePath();jbFS();
      ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(0,1);ctx.lineTo(0,L-1.5);ctx.stroke();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.1;ctx.restore();};
    for(let i=0;i<9;i++){const u=i/8,a=(u-.5)*1.9,px=x+Math.sin(a)*13,py=by-12+Math.cos(a)*-1.5,sw=Math.sin(now*2.2+i)*.12;
      leaf(px,py,-a*.55+sw,9+(i%2)*2.5,i%2?o.c2:o.c);}
    if(!bk){ctx.fillStyle=o.pin;ctx.beginPath();ctx.ellipse(x,by-6,2.4,2,0,0,7);jbFS();leaf(x+.5,by-5,.5,5,o.c2);leaf(x-.5,by-5,-.5,5,o.c);}
    ctx.restore();},
  target(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;
    // a bandolier of arrows across the body
    ctx.fillStyle=o.strap;ctx.beginPath();ctx.moveTo(x+f*11,by-9);ctx.lineTo(x+f*7,by-10.5);ctx.lineTo(x-f*10,by+4.5);ctx.lineTo(x-f*6,by+6);ctx.closePath();jbFS();
    for(let i=0;i<4;i++){const u=.15+i*.23,px=x+f*9-u*f*17,py=by-9.7+u*15;ctx.save();ctx.translate(px,py);ctx.rotate(f*.75);
      ctx.strokeStyle=o.shaft;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(0,1);ctx.lineTo(0,-6);ctx.stroke();ctx.fillStyle=o.fletch;ctx.strokeStyle=JB_OL;ctx.lineWidth=.8;
      ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(-1.8,-7.5);ctx.lineTo(0,-6.5);ctx.lineTo(1.8,-7.5);ctx.closePath();jbFS();ctx.restore();}
    // the bullseye badge
    if(!bk){const cx=x-f*.5,cy=by+.5,g=o.glow?.5+.4*Math.sin(now*3):0;if(g){ctx.globalAlpha=g;ctx.fillStyle=o.glow;ctx.beginPath();ctx.arc(cx,cy,7.5,0,7);ctx.fill();ctx.globalAlpha=1;}
      for(const [r,c] of [[5,o.r1],[3.5,o.r2],[2,o.r1],[.9,o.r2]]){ctx.fillStyle=c;ctx.strokeStyle=JB_OL;ctx.lineWidth=r===5?1.2:.5;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();ctx.stroke();}
      // an arrow stuck dead centre
      ctx.strokeStyle=o.shaft;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+f*6,cy-5);ctx.stroke();ctx.fillStyle=o.fletch;ctx.strokeStyle=JB_OL;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(cx+f*5,cy-4.2);ctx.lineTo(cx+f*8,cy-4);ctx.lineTo(cx+f*6.5,cy-6.6);ctx.closePath();jbFS();}
    ctx.restore();},
  pelt(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;
    // a shaggy fur mantle round the shoulders with a jagged edge
    ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(x-16,by-12);for(let i=0;i<=10;i++){const u=i/10,px=x-16+u*32,py=by-6+Math.sin(u*Math.PI)*2+(i%2?3:0);ctx.lineTo(px,py);}ctx.lineTo(x+15,by-15);ctx.quadraticCurveTo(x,by-19,x-15,by-15);ctx.closePath();jbFS();
    ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=.8;for(let i=0;i<8;i++){const px=x-13+i*3.7;ctx.beginPath();ctx.moveTo(px,by-12);ctx.lineTo(px+1,by-7.5);ctx.stroke();}
    // two paws hanging over the far side, with claws
    for(const k of [0,1]){const px=x-f*(14+k*3),py=by-5+k*3+Math.sin(now*2+k)*.5;ctx.fillStyle=o.c2;ctx.strokeStyle=JB_OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(px,py,2.6,3.6,0,0,7);jbFS();
      ctx.fillStyle=o.claw;for(const d of [-1.4,0,1.4]){ctx.beginPath();ctx.moveTo(px+d-.6,py+3);ctx.lineTo(px+d,py+5.2);ctx.lineTo(px+d+.6,py+3);ctx.closePath();ctx.fill();}}
    // a fang necklace
    if(!bk){ctx.strokeStyle=o.cord;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x-6,by-6);ctx.quadraticCurveTo(x,by-1,x+6,by-6);ctx.stroke();
      ctx.fillStyle=o.claw;ctx.strokeStyle=JB_OL;ctx.lineWidth=.8;for(const u of [-.6,-.2,.2,.6]){const px=x+u*8,py=by-3.6+(1-u*u)*.6;ctx.beginPath();ctx.moveTo(px-1,py);ctx.quadraticCurveTo(px,py+4.6,px+.4,py+4.4);ctx.lineTo(px+1,py);ctx.closePath();jbFS();}
      if(o.eyes){ctx.fillStyle=o.eyes;ctx.globalAlpha=.6+.4*Math.sin(now*3);for(const k of [-1,1]){ctx.beginPath();ctx.arc(x+k*4,by-11,.9,0,7);ctx.fill();}ctx.globalAlpha=1;}}
    ctx.restore();},
  featherskirt(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;ctx.lineWidth=1;
    // a skirt of long feathers from the belt
    for(let i=0;i<9;i++){const u=i/8,px=x-11+u*22,a=(u-.5)*.5+Math.sin(now*2.3+i)*.06,L=8.5+(i%2)*1.5;ctx.save();ctx.translate(px,by);ctx.rotate(a);
      ctx.fillStyle=i%2?o.f2:o.f;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(3,L*.5,0,L);ctx.quadraticCurveTo(-3,L*.5,0,0);ctx.closePath();jbFS();
      ctx.fillStyle=o.tip;ctx.beginPath();ctx.moveTo(-1.6,L-3.5);ctx.quadraticCurveTo(0,L+.5,1.6,L-3.5);ctx.quadraticCurveTo(0,L-2.5,-1.6,L-3.5);ctx.fill();
      ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(0,1);ctx.lineTo(0,L-1);ctx.stroke();ctx.strokeStyle=JB_OL;ctx.lineWidth=1;ctx.restore();}
    ctx.fillStyle=o.belt;ctx.lineWidth=1.3;ctx.beginPath();ctx.roundRect(x-11.5,by-2.4,23,4,1.4);jbFS();
    // a falcon's bell and jesses on the belt
    if(!bk){const bx=x+f*5,bY=by+2.5+Math.abs(Math.sin(now*3))*.6;ctx.strokeStyle=o.jess;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx-.6,bY);ctx.stroke();
      ctx.fillStyle=o.bell;ctx.strokeStyle=JB_OL;ctx.lineWidth=1;ctx.beginPath();ctx.arc(bx-.6,bY+1.8,2,0,7);jbFS();ctx.fillStyle=JB_OL;ctx.fillRect(bx-1.8,bY+2,2.4,.6);
      if(o.wing){ctx.fillStyle=o.wing;ctx.strokeStyle=JB_OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,by-3);ctx.quadraticCurveTo(x-5,by-8,x-8,by-6);ctx.quadraticCurveTo(x-4,by-4,x,by-1.4);ctx.quadraticCurveTo(x+4,by-4,x+8,by-6);ctx.quadraticCurveTo(x+5,by-8,x,by-3);jbFS();}}
    ctx.restore();},
  // ---- swordsmen (v2.3.648) ----
  crest(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;
    // a mail skirt under a tabard
    ctx.fillStyle=o.mail;ctx.beginPath();ctx.moveTo(x-10.5,by-1);ctx.lineTo(x+10.5,by-1);ctx.lineTo(x+11,y-3);ctx.lineTo(x-11,y-3);ctx.closePath();jbFS();
    ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=.6;for(let r=0;r<4;r++)for(let i=0;i<8;i++){ctx.beginPath();ctx.arc(x-9.5+i*2.7+(r%2)*1.3,by+1+r*2.4,1.1,0,Math.PI);ctx.stroke();}
    ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(x-6.5,by-12);ctx.lineTo(x+6.5,by-12);ctx.lineTo(x+6.5,y-2.5);ctx.lineTo(x,y);ctx.lineTo(x-6.5,y-2.5);ctx.closePath();jbFS();
    ctx.strokeStyle=o.t;ctx.lineWidth=1;ctx.strokeRect(x-5.4,by-11,10.8,1);
    if(!bk){const cx=x,cy=by+1.5;ctx.fillStyle=o.t;ctx.strokeStyle=JB_OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(cx-4,cy-4.5);ctx.lineTo(cx+4,cy-4.5);ctx.lineTo(cx+4,cy);ctx.quadraticCurveTo(cx+3.5,cy+3.5,cx,cy+5);ctx.quadraticCurveTo(cx-3.5,cy+3.5,cx-4,cy);ctx.closePath();jbFS();
      ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(cx,cy-3.2);ctx.lineTo(cx+2.2,cy);ctx.lineTo(cx,cy+3.2);ctx.lineTo(cx-2.2,cy);ctx.closePath();ctx.fill();}
    ctx.restore();},
  tassets(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;
    // big riveted plates hanging from the belt
    for(const k of [-1,1])for(let j=0;j<2;j++){const px=x+k*(5.2),py=by+j*3.6;ctx.fillStyle=j?o.c2:o.c;ctx.beginPath();ctx.moveTo(px-4.4,py-1);ctx.lineTo(px+4.4,py-1);ctx.lineTo(px+4.8,py+3.6);ctx.lineTo(px-4.8,py+3.6);ctx.closePath();jbFS();
      ctx.fillStyle=o.rivet;for(const d of [-3,3]){ctx.beginPath();ctx.arc(px+d,py+1.2,.7,0,7);ctx.fill();}}
    ctx.fillStyle=o.belt;ctx.beginPath();ctx.roundRect(x-11,by-2.6,22,3.6,1.2);jbFS();
    if(!bk){ctx.fillStyle=o.rivet;ctx.beginPath();ctx.arc(x,by-.8,2.2,0,7);jbFS();if(o.gem){ctx.fillStyle=o.gem;ctx.beginPath();ctx.arc(x,by-.8,1,0,7);ctx.fill();}}
    ctx.restore();},
  furs(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;
    // a shaggy fur kilt
    ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(x-12,by-1.5);ctx.lineTo(x+12,by-1.5);for(let i=10;i>=0;i--){const px=x-12+i*2.4;ctx.lineTo(px,y-1+(i%2?2.5:0)+Math.sin(now*2+i)*.4);}ctx.closePath();jbFS();
    ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=.7;for(let i=0;i<9;i++){const px=x-10+i*2.5;ctx.beginPath();ctx.moveTo(px,by+1);ctx.lineTo(px+.6,y-3);ctx.stroke();}
    // a thick belt with a horn buckle and a war-trophy chain of teeth
    ctx.strokeStyle=JB_OL;ctx.lineWidth=1.3;ctx.fillStyle=o.belt;ctx.beginPath();ctx.roundRect(x-12,by-3,24,4.4,1.4);jbFS();
    if(!bk){ctx.fillStyle=o.buckle;ctx.beginPath();ctx.ellipse(x,by-.8,3.4,2.8,0,0,7);jbFS();ctx.fillStyle=o.spike;for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(x+k*2.6,by-2.6);ctx.quadraticCurveTo(x+k*6,by-5,x+k*6.2,by-8);ctx.quadraticCurveTo(x+k*4,by-5,x+k*1.4,by-2.2);ctx.closePath();jbFS();}
      for(let i=0;i<5;i++){const px=x-f*(4+i*1.6)-f*3,py=by+2+i*1.4;ctx.fillStyle=o.tooth;ctx.beginPath();ctx.moveTo(px-.9,py);ctx.quadraticCurveTo(px,py+4,px+.3,py+3.8);ctx.lineTo(px+.9,py);ctx.closePath();jbFS();}}
    // red war-ribbons blowing from the far hip
    ctx.fillStyle=o.ribbon;for(const k of [0,1]){const sw=Math.sin(now*3+k*1.5)*2;ctx.beginPath();ctx.moveTo(x-f*11,by-1+k*2);ctx.quadraticCurveTo(x-f*16,by+2+sw,x-f*20,by+4+sw+k*2);ctx.lineTo(x-f*19,by+6.5+sw+k*2);ctx.quadraticCurveTo(x-f*15,by+4.5+sw,x-f*11,by+2+k*2);ctx.closePath();jbFS();}
    ctx.restore();},
  crystals(x,y,by,f,bk,o){ctx.save();ctx.strokeStyle=JB_OL;ctx.lineWidth=1.1;const g=.5+.35*Math.sin(now*2.8);
    const shard=(px,py,a,L,w)=>{ctx.save();ctx.translate(px,py);ctx.rotate(a);ctx.fillStyle=o.gem;ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(0,-L);ctx.lineTo(w,0);ctx.lineTo(0,w*.6);ctx.closePath();jbFS();
      ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.moveTo(-w*.4,-1);ctx.lineTo(0,-L+1.5);ctx.lineTo(0,-1);ctx.closePath();ctx.fill();ctx.restore();};
    // crystal shards growing out of both shoulders
    for(const k of [-1,1]){ctx.globalAlpha=g*.5;ctx.fillStyle=o.glow;ctx.beginPath();ctx.ellipse(x+k*14,by-10,6,5,0,0,7);ctx.fill();ctx.globalAlpha=1;
      shard(x+k*12,by-8,k*.9,8*o.size,2.2);shard(x+k*14.5,by-6.5,k*1.3,6*o.size,1.8);shard(x+k*10,by-9.5,k*.5,6*o.size,1.7);}
    // a glowing rune belt
    ctx.fillStyle=o.belt;ctx.lineWidth=1.3;ctx.beginPath();ctx.roundRect(x-11,by-2.4,22,4,1.4);jbFS();
    ctx.strokeStyle=o.glow;ctx.lineWidth=1;ctx.globalAlpha=.6+.4*g;for(let i=0;i<5;i++){const px=x-8+i*4;ctx.beginPath();ctx.moveTo(px-1,by-1.4);ctx.lineTo(px+1,by+1);ctx.moveTo(px+1,by-1.4);ctx.lineTo(px,by-.2);ctx.stroke();}ctx.globalAlpha=1;
    // little frost motes falling
    for(let i=0;i<4;i++){const q=(now*.5+i/4)%1,px=x+Math.sin(i*5.1)*12,py=by-6+q*14;ctx.globalAlpha=1-q;ctx.fillStyle=o.glow;ctx.fillRect(px-.6,py-.6,1.2,1.2);}ctx.globalAlpha=1;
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
  shade:['daggers',{strap:'#5a3a22',blade:'#d8dde4',hilt:'#2a1c14',scarf:'#c8282e'}],
  nightblade:['sash',{c:'#c8202a',c2:'#8a1418',star:'#c8ccd4'}],
  soulreaper:['sash',{c:'#2ad8d0',c2:'#1a8a88',star:'#f2eee4'}],
  venomancer:['snake',{c:'#5ab83a',spot:'#2a6a1a',eye:'#ffe23a',tongue:'#e83a4a'}],
  plaguelord:['snake',{c:'#8a4ab8',spot:'#d8ff3a',eye:'#d8ff3a',tongue:'#ff4aa8'}],
  phantom:['wisps',{mist:'rgba(220,220,255,.85)',flame:'rgba(190,200,255,.75)',edge:'rgba(120,130,220,.9)',core:'#ffffff',metal:'#4a4a60'}],
  umbraldancer:['wisps',{mist:'rgba(200,170,255,.85)',flame:'rgba(180,130,255,.75)',edge:'rgba(110,60,200,.9)',core:'#f4e8ff',metal:'#2a2040'}],
  forgehand:['tools',{belt:'#4a3020',buckle:'#c8a050',metal:'#8a9098',wood:'#7a4e2a',spark:'#ffe08a',spark2:'#ff7a2a'}],
  runesmith:['runestones',{stone:'#7a8290',glow:'#5af0e0',chain:'#c8ccd4'}],
  forgemaster:['runestones',{stone:'#2e2a2a',glow:'#ff8a2a',chain:'#8a6a4a'}],
  coinbreaker:['coins',{gold:'#f0c040',dark:'#a8781a',pouch:'#7a4e2a',tie:'#c8282e',mark:'G'}],
  goldlord:['coins',{gold:'#ffd84a',dark:'#b8862a',pouch:'#5a1e6a',tie:'#ffd84a',mark:'G',gem:'#e83a5a'}],
  ranger:['leafmantle',{c:'#4a8a3a',c2:'#6aa848',pin:'#8a5a32'}],
  sharpshooter:['target',{strap:'#5a3a22',shaft:'#8a6038',fletch:'#e8e0c8',r1:'#e8e2d4',r2:'#c8282e'}],
  deadeye:['target',{strap:'#1a1a20',shaft:'#2a2420',fletch:'#ffd84a',r1:'#ffd84a',r2:'#1a1a20',glow:'#ffe08a'}],
  wildstalker:['pelt',{c:'#8a7a66',c2:'#6a5a48',claw:'#f4eee0',cord:'#5a3a22'}],
  beastlord:['pelt',{c:'#4a3e34',c2:'#2e2620',claw:'#e8e0cc',cord:'#1a1410',eyes:'#b8f070'}],
  falconer:['featherskirt',{f:'#8a6038',f2:'#b88a58',tip:'#3a2614',belt:'#5a3a22',jess:'#c8a060',bell:'#e8c25a'}],
  skywarden:['featherskirt',{f:'#f4f1ea',f2:'#dfe8f4',tip:'#5aa8e0',belt:'#e8c25a',jess:'#ffffff',bell:'#ffe08a',wing:'#ffe08a'}],
  warden:['crest',{mail:'#9aa0aa',c:'#2e4a8a',t:'#e8c25a'}],
  bulwark:['tassets',{c:'#d8dce4',c2:'#b8bec8',rivet:'#e8c25a',belt:'#8a1a20'}],
  aegislord:['tassets',{c:'#f2cf6a',c2:'#d8b04a',rivet:'#ffffff',belt:'#22408a',gem:'#7fc8ff'}],
  ravager:['furs',{c:'#7a6248',belt:'#3a2618',buckle:'#8a9098',spike:'#e8dcc0',tooth:'#f4eee0',ribbon:'#c8282e'}],
  warbringer:['furs',{c:'#2e2826',belt:'#1a1414',buckle:'#f0c040',spike:'#2a2420',tooth:'#e8dcc0',ribbon:'#8a1a20'}],
  runeguard:['crystals',{gem:'#a8e4ff',glow:'#7fd3ff',belt:'#2a3a5a',size:1}],
  runelord:['crystals',{gem:'#e0f8ff',glow:'#9fe8ff',belt:'#e8f4ff',size:1.35}],
  timeweaver:['clockwork',{brass:'#f0c040',hub:'#b8862a',face:'#fff8e0',glow:'#ffe08a',spin:.9,size:1.15}]};
function jobBody(cls,x,y,by,f,bk){if(window.JOBBODY_OFF||!cls)return;const B=JOB_BODIES[cls];if(!B||!JOB_BODY[B[0]])return;
  try{JOB_BODY[B[0]](x,y,by,f,bk,B[1]);}catch(e){}}

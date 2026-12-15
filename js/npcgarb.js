"use strict";
/* ================= townsfolk dress for their trade (v2.3.419) =================
   The service NPCs all wore the same plain tunic: only its colour, the hair and the face told them apart. Each one now
   gets the clothes and the tool of their trade, drawn over the shared body (drawHuman): an apron, a veil, a mantle, a
   hat, something in hand. Drawn once into each NPC's cached picture (render.js npcBody), so it costs nothing per frame.
   Geometry of the shared body (js/hero2.js) for a figure facing right: torso x±8 from by-15 (shoulders) to by+2,
   hands at x±9.6, by-3; head centre hy, radius about 12.5. Seen from behind only what shows from the back is drawn. */
const NG_OL='#2a1c14';
const ngFs=()=>{ctx.fill();ctx.stroke();};
function ngLine(col,w){ctx.strokeStyle=col;ctx.lineWidth=w;}
// ---- clothes ----
// a bib apron hanging from a neck strap, with a pocket
function ngApron(x,by,col,pocket){const c=ctx;ngLine(shade(col,-45),1.2);c.beginPath();c.moveTo(x-4.5,by-12);c.lineTo(x-6.5,by-16);c.moveTo(x+4.5,by-12);c.lineTo(x+6.5,by-16);c.stroke();
  c.fillStyle=col;ngLine(NG_OL,1.2);c.beginPath();c.moveTo(x-5,by-12.5);c.lineTo(x+5,by-12.5);c.lineTo(x+6.6,by+5);c.quadraticCurveTo(x,by+6.5,x-6.6,by+5);c.closePath();ngFs();
  c.fillStyle='rgba(255,255,255,.18)';c.fillRect(x-4,by-11.5,2,15);
  if(pocket){c.fillStyle=shade(col,-18);ngLine(shade(col,-50),.9);c.beginPath();c.roundRect(x-3.5,by-3,7,4.5,1);ngFs();}
  ngLine(shade(col,-45),1.4);c.beginPath();c.moveTo(x-7.6,by-2);c.lineTo(x+7.6,by-2);c.stroke();}
// a short shoulder mantle closed with a clasp
function ngMantle(x,by,col,trim,bk){const c=ctx;c.fillStyle=col;ngLine(NG_OL,1.3);c.beginPath();c.moveTo(x-6,by-16.5);c.quadraticCurveTo(x-12.5,by-15,x-12,by-6);
  c.quadraticCurveTo(x,by-2.5,x+12,by-6);c.quadraticCurveTo(x+12.5,by-15,x+6,by-16.5);c.closePath();ngFs();
  if(trim){ngLine(trim,1.4);c.beginPath();c.moveTo(x-11.6,by-6.6);c.quadraticCurveTo(x,by-3.2,x+11.6,by-6.6);c.stroke();}
  if(!bk&&trim){c.fillStyle=trim;ngLine(NG_OL,.8);c.beginPath();c.arc(x,by-14.5,1.9,0,7);ngFs();}}
// a long travelling cloak falling from the shoulders behind the arms
function ngCloak(x,by,y,col){const c=ctx;c.fillStyle=col;ngLine(NG_OL,1.3);c.beginPath();c.moveTo(x-7,by-16);c.lineTo(x-12.5,y-3);c.quadraticCurveTo(x-10,y-1,x-8.5,y-4);
  c.lineTo(x-7.6,by-8);c.lineTo(x+7.6,by-8);c.lineTo(x+8.5,y-4);c.quadraticCurveTo(x+10,y-1,x+12.5,y-3);c.lineTo(x+7,by-16);c.closePath();ngFs();
  c.fillStyle=shade(col,25);c.beginPath();c.ellipse(x,by-15.5,8.5,2.6,0,0,7);ngFs();}
// a sash across the chest
function ngSash(x,by,col){const c=ctx;c.fillStyle=col;ngLine(NG_OL,1);c.beginPath();c.moveTo(x-7.5,by-14.5);c.lineTo(x-4.5,by-15.5);c.lineTo(x+7.8,by-1.5);c.lineTo(x+4.6,by-.5);c.closePath();ngFs();}
// a belt with a ring of keys hanging on it
function ngKeys(x,by){const c=ctx,p={x:x+5.5,y:by+1};ngLine('#c8a050',1.3);c.beginPath();c.arc(p.x,p.y+2,2.4,0,7);c.stroke();
  for(const [dx,a] of [[-1.5,.3],[0,0],[1.5,-.3]]){c.save();c.translate(p.x+dx,p.y+4);c.rotate(a);c.fillStyle='#d8b860';ngLine('#7a5a1a',.7);c.beginPath();c.rect(-.7,0,1.4,5);ngFs();c.fillRect(-.7,4,2.4,1.1);c.restore();}}
// ---- headwear ----
// a cloth headscarf tied at the back
function ngScarf(x,hy,col,bk){const c=ctx;c.fillStyle=col;ngLine(NG_OL,1.3);c.beginPath();c.ellipse(x,hy-3,13.8,12.6,0,Math.PI*1.02,Math.PI*1.98);
  c.quadraticCurveTo(x+6,hy-5,x,hy-6.4);c.quadraticCurveTo(x-6,hy-5,x-13.7,hy-4);c.closePath();ngFs();
  c.fillStyle='rgba(255,255,255,.35)';for(const [dx,dy] of [[-6,-10],[0,-12.5],[6,-10],[-3,-7.5],[3,-7.5]]){c.beginPath();c.arc(x+dx,hy+dy,1.1,0,7);c.fill();}
  c.fillStyle=col;ngLine(NG_OL,1.1);const k=bk?0:-1;c.beginPath();c.ellipse(x+k*12.5,hy-2,3,2.2,.5,0,7);ngFs();c.beginPath();c.moveTo(x+k*12.5,hy-1);c.lineTo(x+k*15,hy+5);c.lineTo(x+k*12,hy+4);c.closePath();ngFs();}
// a sweat band round the brow
function ngBand(x,hy,col){const c=ctx;ngLine(NG_OL,4.2);c.beginPath();c.ellipse(x,hy+1,13.2,12.5,0,Math.PI*1.08,Math.PI*1.92);c.stroke();
  ngLine(col,2.6);c.beginPath();c.ellipse(x,hy+1,13.2,12.5,0,Math.PI*1.08,Math.PI*1.92);c.stroke();
  c.fillStyle=col;ngLine(NG_OL,1);c.beginPath();c.moveTo(x-12.4,hy-3);c.lineTo(x-16,hy+2);c.lineTo(x-13,hy+3);c.closePath();ngFs();}
// a nun's veil: a band over the brow and cloth down over the hair to the shoulders
function ngVeil(x,hy,by,col,band,bk){const c=ctx;c.fillStyle=col;ngLine(NG_OL,1.4);
  if(bk){c.beginPath();c.ellipse(x,hy-1,15,14.5,0,Math.PI,0);c.lineTo(x+14,by-12);c.quadraticCurveTo(x,by-9,x-14,by-12);c.closePath();ngFs();return;}
  c.beginPath();c.moveTo(x-12,hy+3);c.ellipse(x,hy-1,15,14.5,0,Math.PI*.94,Math.PI*2.06);c.lineTo(x+12,hy+3);c.lineTo(x+14.5,by-12);c.quadraticCurveTo(x+11,by-10,x+10.4,hy+8);
  c.ellipse(x,hy-1,12.4,12.2,0,Math.PI*.15,Math.PI*.85,true);c.quadraticCurveTo(x-11,by-10,x-14.5,by-12);c.closePath();ngFs();
  c.fillStyle=band;ngLine(NG_OL,1.1);c.beginPath();c.ellipse(x,hy-1,13.4,12.8,0,Math.PI*1.06,Math.PI*1.94);c.ellipse(x,hy-1,11.4,9.4,0,Math.PI*1.9,Math.PI*1.1,true);c.closePath();ngFs();}
// a wide-brimmed travelling hat with a band and a feather
function ngBrim(x,hy,col,bandCol,feather){const c=ctx;c.fillStyle=col;ngLine(NG_OL,1.4);c.beginPath();c.ellipse(x,hy-8,20,5.2,-.05,0,7);ngFs();
  c.beginPath();c.moveTo(x-9.5,hy-9);c.quadraticCurveTo(x-10,hy-22,x,hy-22.5);c.quadraticCurveTo(x+10,hy-22,x+9.5,hy-9);c.closePath();ngFs();
  c.fillStyle=bandCol;c.fillRect(x-9.6,hy-13,19.2,3.4);ngLine(NG_OL,1);c.strokeRect(x-9.6,hy-13,19.2,3.4);
  if(feather){c.fillStyle=feather;ngLine(shade(feather,-50),1);c.beginPath();c.moveTo(x+7,hy-12);c.quadraticCurveTo(x+17,hy-22,x+13,hy-30);c.quadraticCurveTo(x+11,hy-20,x+5,hy-12.5);c.closePath();ngFs();}
  c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.ellipse(x-4,hy-18,3,1.4,-.3,0,7);c.fill();}
// a flat cap with a short peak
function ngCap(x,hy,col){const c=ctx;c.fillStyle=col;ngLine(NG_OL,1.4);c.beginPath();c.ellipse(x+.5,hy-10,14.2,6.4,-.06,Math.PI,0);c.quadraticCurveTo(x+15,hy-7,x+10,hy-6.4);c.lineTo(x-12,hy-6.8);c.closePath();ngFs();
  c.fillStyle=shade(col,-25);c.beginPath();c.moveTo(x+4,hy-7);c.quadraticCurveTo(x+16,hy-8,x+19,hy-5);c.quadraticCurveTo(x+12,hy-4,x+4,hy-5.4);c.closePath();ngFs();
  c.fillStyle=shade(col,25);c.beginPath();c.arc(x,hy-16,1.6,0,7);c.fill();}
// a moustache under the nose
function ngTache(x,hy,col){const c=ctx;c.fillStyle=col;ngLine(NG_OL,.9);const ex=x+2.6;c.beginPath();c.moveTo(ex,hy+5.4);c.quadraticCurveTo(ex-4,hy+4,ex-6.5,hy+7);c.quadraticCurveTo(ex-3,hy+6.4,ex,hy+6.6);
  c.quadraticCurveTo(ex+3,hy+6.4,ex+6.5,hy+7);c.quadraticCurveTo(ex+4,hy+4,ex,hy+5.4);c.closePath();ngFs();}
// ---- in hand (the near hand, x+9.6, by-3) ----
function ngHand(x,y,skin){ctx.fillStyle=skin;ngLine(NG_OL,1.4);ctx.beginPath();ctx.arc(x,y,2.6,0,7);ngFs();}
function ngHammer(hx,hy){const c=ctx;c.save();c.translate(hx+1,hy);c.rotate(Math.PI-.3);c.fillStyle='#7a5232';ngLine(NG_OL,1.1);c.beginPath();c.roundRect(-1.3,-15,2.6,19,1);ngFs();
  c.fillStyle='#8a8e98';c.beginPath();c.roundRect(-6,-19,12,6,1.2);ngFs();c.fillStyle='#c8ccd4';c.fillRect(-5,-18.2,10,1.4);c.restore();}
function ngBasket(hx,hy){const c=ctx;c.fillStyle='#b8864a';ngLine(NG_OL,1.1);c.beginPath();c.moveTo(hx-7,hy-1);c.lineTo(hx+7,hy-1);c.lineTo(hx+5.5,hy+7);c.lineTo(hx-5.5,hy+7);c.closePath();ngFs();
  ngLine('#7a5228',.8);for(const d of [2,4.5])c.beginPath(),c.moveTo(hx-6.6,hy-1+d),c.lineTo(hx+6.6,hy-1+d),c.stroke();
  for(const [dx,col] of [[-3.5,'#d8402a'],[0,'#e8c040'],[3.5,'#d8402a'],[-1.6,'#6ab040'],[1.8,'#d8402a']]){c.fillStyle=col;c.beginPath();c.arc(hx+dx,hy-2-(Math.abs(dx)<2?1.4:0),2.1,0,7);c.fill();}
  ngLine(NG_OL,1.2);c.beginPath();c.ellipse(hx,hy-1,6.6,6,0,Math.PI,0);c.stroke();}
function ngScroll(hx,hy){const c=ctx;c.save();c.translate(hx+2,hy+4);c.rotate(.55);c.fillStyle='#f0e4c4';ngLine(NG_OL,1);c.beginPath();c.roundRect(-2.2,-11,4.4,14,1.2);ngFs();
  c.fillStyle='#e0d0a8';for(const yy of [-12,2]){c.beginPath();c.ellipse(0,yy+.5,3.4,1.6,0,0,7);ngFs();}c.fillStyle='#b8283a';c.fillRect(-2.3,-5,4.6,1.8);c.restore();}
function ngBook(hx,hy,col){const c=ctx;c.save();c.translate(hx,hy-2);c.rotate(-.12);c.fillStyle=col;ngLine(NG_OL,1.1);c.beginPath();c.roundRect(-5,-7,10,13,1.2);ngFs();
  c.fillStyle='#f4ecd8';c.fillRect(3.4,-6,1.4,11);c.fillStyle='#e8c25a';c.fillRect(-3,-4,5,1.2);c.beginPath();c.arc(-.5,1,1.6,0,7);c.fill();c.restore();}
function ngStaff(hx,hy,top,lamp){const c=ctx,tx=hx+7,ty=hy-24;ngLine(NG_OL,3.6);c.beginPath();c.moveTo(hx,hy+12);c.lineTo(tx,ty);c.stroke();ngLine('#8a6038',2.2);c.beginPath();c.moveTo(hx,hy+12);c.lineTo(tx,ty);c.stroke();
  if(top==='crook'){ngLine(NG_OL,3.6);c.beginPath();c.arc(tx+4,ty,4,Math.PI,0);c.stroke();ngLine('#8a6038',2.2);c.beginPath();c.arc(tx+4,ty,4,Math.PI,0);c.stroke();}
  if(lamp){ngLine('#3a3632',1.6);c.beginPath();c.moveTo(tx-.5,ty+1);c.lineTo(tx+6,ty-1);c.stroke();const lx=tx+6,ly=ty+5;ngLine('#3a3632',1);c.beginPath();c.moveTo(lx,ly-6);c.lineTo(lx,ly-3);c.stroke();const g=c.createRadialGradient(lx,ly+1,1,lx,ly+1,9);g.addColorStop(0,'rgba(255,214,120,.55)');g.addColorStop(1,'rgba(255,214,120,0)');c.fillStyle=g;c.beginPath();c.arc(lx,ly+1,9,0,7);c.fill();
    c.fillStyle='#3a3632';ngLine(NG_OL,1);c.beginPath();c.roundRect(lx-3,ly-3,6,8,1);ngFs();c.fillStyle='#ffd88a';c.fillRect(lx-1.8,ly-1.6,3.6,5);}}
function ngClipboard(hx,hy){const c=ctx;c.save();c.translate(hx-1,hy-3);c.rotate(-.1);c.fillStyle='#8a5a32';ngLine(NG_OL,1.1);c.beginPath();c.roundRect(-5,-7,10,13,1);ngFs();
  c.fillStyle='#f4ecd8';c.fillRect(-3.8,-5,7.6,10);ngLine('#8a8070',.7);for(const yy of [-2.6,-.4,1.8,4])c.beginPath(),c.moveTo(-2.8,yy),c.lineTo(2.8,yy),c.stroke();c.fillStyle='#a8adb8';c.fillRect(-2,-8,4,2.4);c.restore();}
function ngLantern(hx,hy){const c=ctx,lx=hx,ly=hy+6;const g=c.createRadialGradient(lx,ly,1,lx,ly,11);g.addColorStop(0,'rgba(255,214,120,.5)');g.addColorStop(1,'rgba(255,214,120,0)');c.fillStyle=g;c.beginPath();c.arc(lx,ly,11,0,7);c.fill();
  ngLine('#3a3632',1);c.beginPath();c.moveTo(lx,hy);c.lineTo(lx,ly-5);c.stroke();c.fillStyle='#c8a050';ngLine(NG_OL,1);c.beginPath();c.roundRect(lx-3.4,ly-4.5,6.8,9,1.4);ngFs();c.fillStyle='#fff0b0';c.fillRect(lx-2,ly-3,4,6);}
// a herald's tabard: a cloth panel down the front with a badge
function ngTabard(x,by,col,trim,badge){const c=ctx;c.fillStyle=col;ngLine(NG_OL,1.2);c.beginPath();c.moveTo(x-5.6,by-14);c.lineTo(x+5.6,by-14);c.lineTo(x+5.2,by+6);c.lineTo(x-5.2,by+6);c.closePath();ngFs();
  ngLine(trim,1.2);c.beginPath();c.moveTo(x-4.4,by-13);c.lineTo(x-4.1,by+5);c.moveTo(x+4.4,by-13);c.lineTo(x+4.1,by+5);c.stroke();
  c.fillStyle=badge;ngLine(NG_OL,.8);c.beginPath();c.moveTo(x-2.6,by-4);c.lineTo(x+2.6,by-4);c.lineTo(x+2.6,by-.5);c.quadraticCurveTo(x,by+2.5,x-2.6,by-.5);c.closePath();ngFs();}
// steel pauldrons and a breastplate
function ngSteel(x,by){const c=ctx;c.fillStyle='#b9c0cc';ngLine(NG_OL,1.2);c.beginPath();c.roundRect(x-6.4,by-8,12.8,9,3);ngFs();c.fillStyle='rgba(255,255,255,.4)';c.fillRect(x-4.6,by-7,2.4,7);
  for(const k of [-1,1]){c.fillStyle='#d4dae4';ngLine(NG_OL,1.2);c.beginPath();c.ellipse(x+k*8.6,by-11.5,4.6,3.6,k*.35,0,7);ngFs();}}
// a red sash tied at the hip
function ngWaistSash(x,by,col){const c=ctx;c.fillStyle=col;ngLine(NG_OL,1.1);c.beginPath();c.roundRect(x-8,by-3.6,16,3.6,1.5);ngFs();c.beginPath();c.moveTo(x-5,by-1);c.lineTo(x-7.5,by+6);c.lineTo(x-4.4,by+5);c.closePath();ngFs();}
// a shawl over the shoulders
function ngShawl(x,by,col){const c=ctx;c.fillStyle=col;ngLine(NG_OL,1.2);c.beginPath();c.moveTo(x-9.6,by-14);c.quadraticCurveTo(x,by-17,x+9.6,by-14);c.lineTo(x+9,by-7);c.lineTo(x+2,by-2);c.lineTo(x,by+1);c.lineTo(x-2,by-2);c.lineTo(x-9,by-7);c.closePath();ngFs();
  ngLine(shade(col,-30),.8);for(const d of [-4,0,4])c.beginPath(),c.moveTo(x+d,by-14),c.lineTo(x+d*.5,by-4),c.stroke();}
// a steel helm with a nose guard
function ngHelm(x,hy,plume){const c=ctx;if(plume){c.fillStyle=plume;ngLine(NG_OL,1.2);c.beginPath();c.moveTo(x-2,hy-14);c.quadraticCurveTo(x-8,hy-27,x+6,hy-26);c.quadraticCurveTo(x+12,hy-22,x+3,hy-13);c.closePath();ngFs();}
  c.fillStyle='#aab2be';ngLine(NG_OL,1.5);c.beginPath();c.ellipse(x,hy-3,14.4,13.6,0,Math.PI,0);c.lineTo(x+14.4,hy-1.5);c.lineTo(x-14.4,hy-1.5);c.closePath();ngFs();
  c.fillStyle='#8a929e';c.beginPath();c.roundRect(x-14.8,hy-5,29.6,4,1.6);ngFs();c.fillStyle='#c8ced8';c.beginPath();c.roundRect(x+1.6,hy-4,3.2,9,1.2);ngFs();
  c.fillStyle='rgba(255,255,255,.45)';c.beginPath();c.ellipse(x-5,hy-11,4,2,-.4,0,7);c.fill();for(const k of [-9,9]){c.fillStyle='#5a606a';c.beginPath();c.arc(x+k,hy-3,.9,0,7);c.fill();}}
// a laurel wreath
function ngLaurel(x,hy){const c=ctx;for(const k of [-1,1])for(let i=0;i<6;i++){const a=Math.PI*(k<0?1.08+i*.07:1.92-i*.07),px=x+Math.cos(a)*13.4,py=hy-2+Math.sin(a)*12.6;
    c.fillStyle=i%2?'#5aa040':'#7ac050';ngLine('#2e5a22',.8);c.beginPath();c.ellipse(px,py,3,1.6,a+Math.PI/2+k*.5,0,7);ngFs();}
  c.fillStyle='#e8c25a';c.beginPath();c.arc(x,hy-15.2,1.6,0,7);c.fill();}
// a painter's beret
function ngBeret(x,hy,col){const c=ctx;c.fillStyle=col;ngLine(NG_OL,1.4);c.beginPath();c.ellipse(x-2,hy-11,15,6.6,-.18,0,7);ngFs();c.fillStyle=shade(col,-30);c.beginPath();c.ellipse(x-1,hy-6.6,11.6,2.4,-.1,0,Math.PI);ngFs();
  ngLine(NG_OL,1.4);c.beginPath();c.moveTo(x-1,hy-17);c.lineTo(x-.5,hy-20);c.stroke();c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.ellipse(x-7,hy-13,4,1.6,-.3,0,7);c.fill();}
// a festival fool's cap: two floppy points with bells
function ngFoolCap(x,hy,c1,c2){const c=ctx;for(const [k,col] of [[-1,c1],[1,c2]]){c.fillStyle=col;ngLine(NG_OL,1.3);c.beginPath();c.moveTo(x,hy-6);c.quadraticCurveTo(x+k*4,hy-16,x+k*8,hy-22);
    c.quadraticCurveTo(x+k*16,hy-24,x+k*19,hy-14);c.quadraticCurveTo(x+k*13,hy-12,x+k*13,hy-5);c.closePath();ngFs();c.fillStyle='#ffd84a';c.beginPath();c.arc(x+k*19,hy-13,2.4,0,7);ngFs();}
  c.fillStyle=c1;ngLine(NG_OL,1.2);c.beginPath();c.ellipse(x,hy-6.4,13.6,3.6,0,0,7);ngFs();c.fillStyle=c2;for(let i=-2;i<=2;i+=2){c.beginPath();c.ellipse(x+i*4.6,hy-6.4,2.2,2.6,0,0,7);c.fill();}}
// a long white beard (and the brows to match)
function ngBeard(x,hy,col){const c=ctx,ex=x+2.6;c.fillStyle=col;ngLine(NG_OL,1.2);c.beginPath();c.moveTo(x-10.5,hy+3);c.quadraticCurveTo(x-11,hy+14,ex-3,hy+21);c.lineTo(ex,hy+25);c.lineTo(ex+3,hy+21);
  c.quadraticCurveTo(x+12,hy+14,x+11.5,hy+3);c.quadraticCurveTo(x+6,hy+10,ex+3,hy+8.6);c.quadraticCurveTo(ex,hy+6,ex-3,hy+8.6);c.quadraticCurveTo(x-6,hy+10,x-10.5,hy+3);c.closePath();ngFs();
  ngLine(shade(col,-35),.8);for(const d of [-5,-1,3,7])c.beginPath(),c.moveTo(x+d,hy+11),c.quadraticCurveTo(x+d*1.1,hy+16,x+d*.6,hy+20),c.stroke();
  c.fillStyle=col;ngLine(NG_OL,1);for(const k of [-1,1]){c.beginPath();c.ellipse(ex+k*4.8,hy-2.6,3.6,1.6,k*-.2,0,7);ngFs();}}
function ngSword(hx,hy,wood){const c=ctx;c.save();c.translate(hx+1,hy);c.rotate(Math.PI-.25);c.fillStyle=wood?'#c8a070':'#d8dce4';ngLine(NG_OL,1.1);c.beginPath();c.moveTo(-1.8,-2);c.lineTo(-1.8,-19);c.lineTo(0,-22);c.lineTo(1.8,-19);c.lineTo(1.8,-2);c.closePath();ngFs();
  c.fillStyle=wood?'#7a5232':'#c8a050';c.beginPath();c.roundRect(-5,-3,10,2.6,1);ngFs();c.fillStyle='#5a3a22';c.beginPath();c.roundRect(-1.3,-1,2.6,6,1);ngFs();c.restore();}
function ngHorn(hx,hy){const c=ctx;c.save();c.translate(hx,hy);c.rotate(-.2);c.fillStyle='#e8c25a';ngLine(NG_OL,1.1);c.beginPath();c.moveTo(-1,-1);c.quadraticCurveTo(6,-2,10,-8);c.lineTo(13,-4);c.quadraticCurveTo(8,2,-1,2);c.closePath();ngFs();
  c.beginPath();c.ellipse(11.5,-6,2.6,3.6,.6,0,7);ngFs();c.fillStyle='#8a2a2a';c.fillRect(2,-1,2.4,3.4);c.restore();}
function ngScissors(hx,hy){const c=ctx;c.save();c.translate(hx+1,hy+1);c.rotate(Math.PI-.5);ngLine(NG_OL,1);c.fillStyle='#d8dce4';for(const k of [-1,1]){c.beginPath();c.moveTo(0,0);c.lineTo(k*1.8,-12);c.lineTo(k*.4,-12);c.closePath();ngFs();}
  c.fillStyle='#d86a9a';for(const k of [-1,1]){c.beginPath();c.ellipse(k*2.6,3,2.2,2.6,0,0,7);ngFs();}c.fillStyle='#fff';c.beginPath();c.arc(0,-1,.8,0,7);c.fill();c.restore();}
function ngRibbonWand(hx,hy){const c=ctx,tx=hx+12,ty=hy-10;ngLine(NG_OL,2.6);c.beginPath();c.moveTo(hx,hy+3);c.lineTo(tx,ty);c.stroke();ngLine('#e8c25a',1.4);c.beginPath();c.moveTo(hx,hy+3);c.lineTo(tx,ty);c.stroke();
  for(const [col,dx,dy] of [['#e84a6a',9,6],['#4a9ae8',12,1],['#6ac04a',7,10]]){ngLine(col,2);c.beginPath();c.moveTo(tx,ty);c.bezierCurveTo(tx+dx*.5,ty-4,tx+dx,ty+dy*.4,tx+dx*.8,ty+dy+4);c.stroke();}
  c.fillStyle='#ffd84a';ngLine(NG_OL,.9);c.beginPath();for(let i=0;i<10;i++){const r=i%2?1.6:3.8,a=-Math.PI/2+i*Math.PI/5;c.lineTo(tx+Math.cos(a)*r,ty+Math.sin(a)*r);}c.closePath();ngFs();}
function ngCane(hx,hy){const c=ctx;ngLine(NG_OL,3.4);c.beginPath();c.moveTo(hx+3,y0(hy));c.lineTo(hx+1,hy-6);c.arc(hx-2.4,hy-6,3.4,0,Math.PI,true);c.stroke();ngLine('#8a5a32',2);c.beginPath();c.moveTo(hx+3,y0(hy));c.lineTo(hx+1,hy-6);c.arc(hx-2.4,hy-6,3.4,0,Math.PI,true);c.stroke();
  function y0(h){return h+15;}}
// a tall pointed wizard's hat with stars
function ngWizHat(x,hy,col,star){const c=ctx;c.fillStyle=col;ngLine(NG_OL,1.4);c.beginPath();c.moveTo(x-11,hy-8);c.quadraticCurveTo(x-4,hy-22,x+2,hy-36);c.quadraticCurveTo(x+12,hy-38,x+14,hy-32);
  c.quadraticCurveTo(x+7,hy-30,x+7,hy-24);c.lineTo(x+11,hy-8);c.closePath();ngFs();c.beginPath();c.ellipse(x,hy-7.5,18,4.6,-.04,0,7);ngFs();
  c.fillStyle=star;for(const [dx,dy,r] of [[-3,-17,1.8],[4,-26,1.4],[2,-13,1.2]]){c.beginPath();for(let i=0;i<10;i++){const rr=i%2?r*.45:r*1.2,a=-Math.PI/2+i*Math.PI/5;c.lineTo(x+dx+Math.cos(a)*rr,hy+dy+Math.sin(a)*rr);}c.closePath();c.fill();}
  ngLine(star,1.6);c.beginPath();c.moveTo(x-17,hy-8.6);c.quadraticCurveTo(x,hy-4,x+17,hy-8.6);c.stroke();}
// a deep hood (from the front its rim frames the face) and a half mask over the eyes
function ngHood(x,hy,by,col,bk){const c=ctx;c.fillStyle=col;ngLine(NG_OL,1.4);
  if(bk){c.beginPath();c.ellipse(x,hy-1,15.4,15,0,Math.PI,0);c.quadraticCurveTo(x+15,by-10,x+9,by-12);c.lineTo(x,hy+18);c.lineTo(x-9,by-12);c.quadraticCurveTo(x-15,by-10,x-15.4,hy-1);c.closePath();ngFs();return;}
  c.beginPath();c.moveTo(x-12.6,hy+4);c.ellipse(x,hy-1,15.4,15,0,Math.PI*.9,Math.PI*2.1);c.lineTo(x+12.6,hy+4);c.quadraticCurveTo(x+15,by-10,x+9,by-13);c.lineTo(x+11,hy+6);
  c.ellipse(x,hy-1,12.6,12.4,0,Math.PI*.12,Math.PI*.88,true);c.lineTo(x-9,by-13);c.quadraticCurveTo(x-15,by-10,x-12.6,hy+4);c.closePath();ngFs();
  c.beginPath();c.ellipse(x,hy-1,12.9,12.6,0,Math.PI*1.1,Math.PI*1.9);c.ellipse(x,hy-3,11,8,0,Math.PI*1.85,Math.PI*1.15,true);c.closePath();ngFs();}
function ngMask(x,hy,col){const c=ctx,ex=x+2.6,ey=hy+2.5;c.fillStyle=col;ngLine(NG_OL,1.1);c.beginPath();c.moveTo(ex-10.5,ey-2);c.quadraticCurveTo(ex-6,ey-6.5,ex,ey-3);c.quadraticCurveTo(ex+6,ey-6.5,ex+10.5,ey-2);
  c.quadraticCurveTo(ex+8,ey+4.5,ex+2,ey+2.4);c.lineTo(ex,ey+1);c.lineTo(ex-2,ey+2.4);c.quadraticCurveTo(ex-8,ey+4.5,ex-10.5,ey-2);c.closePath();ngFs();
  c.fillStyle='#14100c';for(const k of [-1,1]){c.beginPath();c.ellipse(ex+k*4.8,ey-.3,2.4,1.7,0,0,7);c.fill();}c.fillStyle='#ffd84a';for(const k of [-1,1]){c.beginPath();c.arc(ex+k*4.8+.5,ey-.2,.8,0,7);c.fill();}}
// goggles pushed up on the brow
function ngGoggles(x,hy){const c=ctx;ngLine(NG_OL,3.6);c.beginPath();c.ellipse(x,hy-2,13.4,12.6,0,Math.PI*1.12,Math.PI*1.88);c.stroke();ngLine('#6a4426',2.2);c.beginPath();c.ellipse(x,hy-2,13.4,12.6,0,Math.PI*1.12,Math.PI*1.88);c.stroke();
  for(const k of [-1,1]){c.fillStyle='#8a6a3a';ngLine(NG_OL,1.2);c.beginPath();c.arc(x+2+k*5.4,hy-11.5,4.2,0,7);ngFs();c.fillStyle='#7ad0e8';c.beginPath();c.arc(x+2+k*5.4,hy-11.5,2.7,0,7);c.fill();c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(x+1+k*5.4,hy-12.5,.9,0,7);c.fill();}}
// round reading spectacles
function ngSpecs(x,hy){const c=ctx,ex=x+2.6,ey=hy+2.5;ngLine('#b08a3a',1.2);for(const k of [-1,1]){c.fillStyle='rgba(220,240,255,.25)';c.beginPath();c.arc(ex+k*4.8,ey,3.7,0,7);c.fill();c.stroke();}
  c.beginPath();c.moveTo(ex-1.1,ey-.6);c.quadraticCurveTo(ex,ey-1.8,ex+1.1,ey-.6);c.stroke();}
// a merchant's tall felt cap with a tassel
function ngFez(x,hy,col){const c=ctx;c.fillStyle=col;ngLine(NG_OL,1.4);c.beginPath();c.moveTo(x-9,hy-9);c.lineTo(x-7,hy-22);c.quadraticCurveTo(x,hy-24,x+7,hy-22);c.lineTo(x+9,hy-9);c.quadraticCurveTo(x,hy-6.5,x-9,hy-9);c.closePath();ngFs();
  c.fillStyle='#e8c25a';c.beginPath();c.moveTo(x-8.6,hy-12);c.quadraticCurveTo(x,hy-9.6,x+8.6,hy-12);c.lineTo(x+8.8,hy-10);c.quadraticCurveTo(x,hy-7.6,x-8.8,hy-10);c.closePath();c.fill();
  ngLine('#1a1208',1.2);c.beginPath();c.moveTo(x,hy-23);c.quadraticCurveTo(x+6,hy-22,x+8,hy-15);c.stroke();c.fillStyle='#1a1208';c.beginPath();c.ellipse(x+8,hy-14,1.4,2.6,0,0,7);c.fill();}
function ngOrb(hx,hy){const c=ctx,ox=hx+5,oy=hy+1;const g=c.createRadialGradient(ox-1.5,oy-1.5,.5,ox,oy,6);g.addColorStop(0,'#f0e0ff');g.addColorStop(.6,'#9a6ae8');g.addColorStop(1,'#4a2a8a');
  const gl=c.createRadialGradient(ox,oy,1,ox,oy,12);gl.addColorStop(0,'rgba(180,140,255,.45)');gl.addColorStop(1,'rgba(180,140,255,0)');c.fillStyle=gl;c.beginPath();c.arc(ox,oy,12,0,7);c.fill();
  c.fillStyle=g;ngLine(NG_OL,1.1);c.beginPath();c.arc(ox,oy,5.4,0,7);ngFs();c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(ox-2,oy-2,1.3,0,7);c.fill();}
function ngDagger(hx,hy){const c=ctx;c.save();c.translate(hx+1,hy);c.rotate(Math.PI-.4);c.fillStyle='#c8ccd8';ngLine(NG_OL,1);c.beginPath();c.moveTo(-1.6,-2);c.lineTo(0,-13);c.lineTo(1.6,-2);c.closePath();ngFs();
  c.fillStyle='#6a4a9a';c.beginPath();c.roundRect(-3.6,-2.6,7.2,2,1);ngFs();c.fillStyle='#2a2238';c.beginPath();c.roundRect(-1.2,-1,2.4,5,1);ngFs();c.restore();}
function ngTongs(hx,hy){const c=ctx;c.save();c.translate(hx+1,hy);c.rotate(Math.PI-.35);ngLine(NG_OL,2.6);c.beginPath();c.moveTo(-1.4,0);c.lineTo(-.6,-18);c.moveTo(1.4,0);c.lineTo(.6,-18);c.stroke();
  ngLine('#5a5e68',1.4);c.beginPath();c.moveTo(-1.4,0);c.lineTo(-.6,-18);c.moveTo(1.4,0);c.lineTo(.6,-18);c.stroke();
  c.fillStyle='#ff8a3a';ngLine('#8a2a10',.9);c.beginPath();c.roundRect(-2.6,-22,5.2,4,1);ngFs();c.fillStyle='rgba(255,200,90,.5)';c.beginPath();c.arc(0,-20,4.6,0,7);c.fill();c.restore();}
function ngQuill(hx,hy){ngBook(hx,hy+1,'#3a6a8a');const c=ctx;c.fillStyle='#f4efe4';ngLine(NG_OL,.9);c.beginPath();c.moveTo(hx+3,hy-1);c.quadraticCurveTo(hx+13,hy-12,hx+12,hy-19);c.quadraticCurveTo(hx+7,hy-11,hx+2,hy-2);c.closePath();ngFs();
  ngLine('#8a8070',.6);c.beginPath();c.moveTo(hx+3,hy-1.6);c.quadraticCurveTo(hx+9,hy-10,hx+11.5,hy-17);c.stroke();}
function ngPurse(hx,hy){const c=ctx;c.fillStyle='#8a5a32';ngLine(NG_OL,1.1);c.beginPath();c.moveTo(hx-4,hy);c.quadraticCurveTo(hx-6.5,hy+8,hx,hy+8.6);c.quadraticCurveTo(hx+6.5,hy+8,hx+4,hy);c.closePath();ngFs();
  ngLine('#e8c25a',1.2);c.beginPath();c.moveTo(hx-4,hy+1);c.lineTo(hx+4,hy+1);c.stroke();for(const [dx,dy] of [[-2,-1.4],[1.6,-2],[0,-3.2]]){c.fillStyle='#e8c25a';ngLine('#8a6a1a',.7);c.beginPath();c.ellipse(hx+dx,hy+dy,1.8,1.1,0,0,7);ngFs();}}
// a thin circlet with a gem on the brow
function ngCirclet(x,hy,gem){const c=ctx;ngLine(NG_OL,2.8);c.beginPath();c.ellipse(x,hy-1,13.3,12.6,0,Math.PI*1.1,Math.PI*1.9);c.stroke();ngLine('#e8c25a',1.6);c.beginPath();c.ellipse(x,hy-1,13.3,12.6,0,Math.PI*1.1,Math.PI*1.9);c.stroke();
  c.fillStyle=gem;ngLine(NG_OL,1);c.beginPath();c.moveTo(x+1,hy-18);c.lineTo(x+4.2,hy-14);c.lineTo(x+1,hy-10.6);c.lineTo(x-2.2,hy-14);c.closePath();ngFs();c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(x,hy-15,.9,0,7);c.fill();}
// splashes of dye on an apron
function ngDyeSpots(x,by){const c=ctx;for(const [dx,dy,col,r] of [[-3,-8,'#c83a8a',1.6],[2.5,-5,'#3a8ac8',1.3],[-1,0,'#e8c040',1.4],[3.5,2,'#5aa04a',1.1]]){c.fillStyle=col;c.beginPath();c.arc(x+dx,by+dy,r,0,7);c.fill();}}
function ngCloth(hx,hy){const c=ctx;for(const [i,col] of [[0,'#c83a8a'],[1,'#7a4ac8'],[2,'#3a8ac8']]){c.fillStyle=col;ngLine(NG_OL,1);c.beginPath();c.moveTo(hx-3+i*2.6,hy-2);c.lineTo(hx+i*2.6,hy-2);
    c.quadraticCurveTo(hx+2+i*2.6,hy+6,hx+i*2.6,hy+12-i);c.lineTo(hx-3+i*2.6,hy+11-i);c.quadraticCurveTo(hx-1+i*2.6,hy+5,hx-3+i*2.6,hy-2);c.closePath();ngFs();}
  c.fillStyle='#7ac0e8';c.beginPath();c.ellipse(hx+5,hy+14.6,1.1,1.6,0,0,7);c.fill();}
function ngBookStack(hx,hy){const c=ctx;for(const [i,col] of [[0,'#2a4a8a'],[1,'#8a2a2a'],[2,'#2a6a3a']]){c.fillStyle=col;ngLine(NG_OL,1);c.beginPath();c.roundRect(hx-6+(i%2)*1.5,hy+2-i*3.6,12,3.6,.8);ngFs();
    c.fillStyle='#f4ecd8';c.fillRect(hx+4.6+(i%2)*1.5,hy+2.6-i*3.6,1.2,2.4);}}
function ngFlask(hx,hy,col){const c=ctx,fx=hx+5,fy=hy+4;const gl=c.createRadialGradient(fx,fy,1,fx,fy,10);gl.addColorStop(0,col+'88');gl.addColorStop(1,col+'00');c.fillStyle=gl;c.beginPath();c.arc(fx,fy,10,0,7);c.fill();
  c.fillStyle='rgba(220,240,255,.55)';ngLine(NG_OL,1.1);c.beginPath();c.moveTo(fx-1.6,fy-9);c.lineTo(fx+1.6,fy-9);c.lineTo(fx+1.6,fy-5);c.lineTo(fx+5.4,fy+3);c.quadraticCurveTo(fx,fy+5.6,fx-5.4,fy+3);c.lineTo(fx-1.6,fy-5);c.closePath();ngFs();
  c.fillStyle=col;c.beginPath();c.moveTo(fx-3.6,fy-.6);c.lineTo(fx+3.6,fy-.6);c.lineTo(fx+5,fy+2.6);c.quadraticCurveTo(fx,fy+4.8,fx-5,fy+2.6);c.closePath();c.fill();
  c.fillStyle='#8a5a32';c.fillRect(fx-1.8,fy-11,3.6,2.4);c.fillStyle='rgba(255,255,255,.8)';for(const [dx,dy] of [[1,-12.5],[-1,-15]]){c.beginPath();c.arc(fx+dx,fy+dy,.9,0,7);c.fill();}}
function ngSigilDisc(hx,hy){const c=ctx,sx=hx+4,sy=hy+1;const gl=c.createRadialGradient(sx,sy,1,sx,sy,11);gl.addColorStop(0,'rgba(90,224,208,.55)');gl.addColorStop(1,'rgba(90,224,208,0)');c.fillStyle=gl;c.beginPath();c.arc(sx,sy,11,0,7);c.fill();
  c.fillStyle='#4a4458';ngLine(NG_OL,1.1);c.beginPath();c.arc(sx,sy,5.6,0,7);ngFs();ngLine('#5ae0d0',1.2);c.beginPath();c.arc(sx,sy,3.6,0,7);c.stroke();c.beginPath();c.moveTo(sx,sy-3.6);c.lineTo(sx+3,sy+2);c.lineTo(sx-3,sy+2);c.closePath();c.stroke();}
function ngCrystal(hx,hy){const c=ctx,cx2=hx+6,cy2=hy+1;const gl=c.createRadialGradient(cx2,cy2,1,cx2,cy2,12);gl.addColorStop(0,'rgba(200,150,255,.5)');gl.addColorStop(1,'rgba(200,150,255,0)');c.fillStyle=gl;c.beginPath();c.arc(cx2,cy2,12,0,7);c.fill();
  c.fillStyle='#b070f0';ngLine('#4a1a7a',1.1);c.beginPath();c.moveTo(cx2,cy2-9);c.lineTo(cx2+4,cy2-1);c.lineTo(cx2,cy2+6);c.lineTo(cx2-4,cy2-1);c.closePath();ngFs();c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.moveTo(cx2,cy2-9);c.lineTo(cx2-4,cy2-1);c.lineTo(cx2,cy2-.4);c.closePath();c.fill();}
// a guard's spear (axe: a halberd blade), shaft leaning out past the shoulder
function ngSpear(hx,hy,axe){const c=ctx,bx=hx-1,b2=hy+16,tx=hx+7,ty=hy-30;ngLine(NG_OL,3.6);c.beginPath();c.moveTo(bx,b2);c.lineTo(tx,ty);c.stroke();ngLine('#7a5430',2.2);c.beginPath();c.moveTo(bx,b2);c.lineTo(tx,ty);c.stroke();
  const a=Math.atan2(ty-b2,tx-bx);c.save();c.translate(tx,ty);c.rotate(a+Math.PI/2);c.fillStyle='#d4dae2';ngLine(NG_OL,1.2);c.beginPath();c.moveTo(0,-9);c.lineTo(2.6,-1);c.lineTo(0,1);c.lineTo(-2.6,-1);c.closePath();ngFs();
  if(axe){c.fillStyle='#c4cad4';c.beginPath();c.moveTo(1,1);c.quadraticCurveTo(8,0,9,5);c.quadraticCurveTo(6,9,1,7);c.closePath();ngFs();}
  c.fillStyle='#c8283a';ngLine(NG_OL,.9);c.beginPath();c.moveTo(-1.6,2);c.lineTo(1.6,2);c.lineTo(2.4,7);c.lineTo(-2.4,7);c.closePath();ngFs();c.restore();}
// a groom's brush and a coil of lead rope
function ngBrush(hx,hy){const c=ctx;ngLine('#c8a060',1.6);c.beginPath();c.ellipse(hx+1,hy+9,3.4,2.4,0,0,7);c.stroke();c.beginPath();c.ellipse(hx+1,hy+10.5,3.4,2.4,0,0,7);c.stroke();
  c.save();c.translate(hx+5,hy-1);c.rotate(-.35);c.fillStyle='#9a6a3a';ngLine(NG_OL,1.1);c.beginPath();c.roundRect(-5,-2.6,10,4.2,2);ngFs();c.fillStyle='#e8d8b0';for(let i=-4;i<=4;i+=1.6)c.fillRect(i-.4,1.6,.8,2.2);c.restore();}
// a horseshoe charm on the belt
function ngShoe(x,by){const c=ctx;ngLine(NG_OL,2.6);c.beginPath();c.arc(x-4,by+1,2.2,Math.PI*.15,Math.PI*.85,true);c.stroke();ngLine('#b8bec8',1.4);c.beginPath();c.arc(x-4,by+1,2.2,Math.PI*.15,Math.PI*.85,true);c.stroke();}
// a gold anvil badge (the crown's smith)
function ngAnvil(x,by){const c=ctx;c.fillStyle='#e8c25a';ngLine(NG_OL,.9);c.beginPath();c.moveTo(x-3.2,by-6);c.lineTo(x+3.2,by-6);c.lineTo(x+1.6,by-4.4);c.lineTo(x+1.2,by-3);c.lineTo(x+2.4,by-2);c.lineTo(x-2.4,by-2);c.lineTo(x-1.2,by-3);c.lineTo(x-1.6,by-4.4);c.closePath();ngFs();
  c.beginPath();c.moveTo(x-2,by-7);c.lineTo(x-1,by-8.6);c.lineTo(x,by-7.4);c.lineTo(x+1,by-8.6);c.lineTo(x+2,by-7);c.closePath();ngFs();}
// a deep cowl brim: covers the crown so tall hair stays under the hood
function ngCowl(x,hy,col){const c=ctx;c.fillStyle=col;ngLine(NG_OL,1.4);c.beginPath();c.moveTo(x-16.4,hy-1);c.ellipse(x,hy-2,16.4,18.4,0,Math.PI,Math.PI*1.5);c.lineTo(x+2,hy-22);c.ellipse(x,hy-2,16.4,18.4,0,Math.PI*1.5,0);c.lineTo(x+16.4,hy-1);c.quadraticCurveTo(x,hy-12,x-16.4,hy-1);c.closePath();ngFs();
  c.fillStyle=shade(col,-25);c.beginPath();c.moveTo(x-12,hy-2);c.quadraticCurveTo(x,hy-11,x+12,hy-2);c.quadraticCurveTo(x,hy-8.5,x-12,hy-2);c.fill();}
// a star-strewn seer's hood: a few gold stars over the cloth
function ngStars(x,hy){const c=ctx;c.fillStyle='#f0d070';for(const [dx,dy,r] of [[-7,-8,1.3],[5,-11,1.1],[9,-3,.9],[-10,1,1]]){c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,rr=i%2?r*.4:r*1.6;c.lineTo(x+dx+Math.cos(a)*rr,hy+dy+Math.sin(a)*rr);}c.fill();}}
/* ---- who wears what ----
   each entry: body(x,by,y,f,bk) under the head, head(x,hy,by,bk) over it, hand(hx,hy) in the near hand (redrawn over the grip) */
const NPC_GARB={
  'Ilsa the Merchant':{body:(x,by)=>ngApron(x,by,'#4f8a4a',true),head:(x,hy,by,bk)=>ngScarf(x,hy,'#c8463a',bk),hand:ngBasket},
  'Brannoc the Smith':{body:(x,by)=>ngApron(x,by,'#6a4426',true),head:(x,hy)=>ngBand(x,hy,'#b8473a'),hand:ngHammer},
  'Guildmaster Corvin':{body:(x,by,y,f,bk)=>{ngSash(x,by,'#e8c25a');ngMantle(x,by,'#2e4f8e','#e8c25a',bk);},head:(x,hy,by,bk)=>{if(!bk)ngTache(x,hy,'#c8c8c8');},hand:ngScroll},
  'Sister Maren':{body:(x,by,y,f,bk)=>{if(!bk){const c=ctx;c.fillStyle='#e8c25a';c.fillRect(x-.9,by-12,1.8,7);c.fillRect(x-2.8,by-10,5.6,1.8);}},head:(x,hy,by,bk)=>ngVeil(x,hy,by,'#3e4a6e','#f4efe4',bk),hand:(hx,hy)=>ngBook(hx,hy,'#7a2a2a')},
  'Wenna the Keeper':{body:(x,by)=>{ngApron(x,by,'#8a7a62',false);ngKeys(x,by);},head:(x,hy)=>ngCap(x,hy,'#6a5a8a'),hand:ngClipboard},
  'Arena Master Vexa':{body:(x,by)=>{ngWaistSash(x,by,'#c8283a');ngSteel(x,by);},head:(x,hy)=>ngLaurel(x,hy),hand:(hx,hy)=>ngSword(hx,hy,true)},
  'Keep Herald Orrin':{body:(x,by)=>ngTabard(x,by,'#8a2a2a','#e8c25a','#e8c25a'),head:(x,hy)=>{ngBeret(x,hy,'#8a2a2a');const c=ctx;c.fillStyle='#f4efe4';ngLine(NG_OL,1);c.beginPath();c.moveTo(x-12,hy-12);c.quadraticCurveTo(x-24,hy-20,x-20,hy-28);c.quadraticCurveTo(x-16,hy-19,x-9,hy-13);c.closePath();ngFs();c.fillStyle='#e8c25a';c.beginPath();c.arc(x-10.5,hy-12,2,0,7);ngFs();},hand:ngHorn},
  'Lune the Stylist':{body:(x,by)=>ngApron(x,by,'#2e2a3a',true),head:(x,hy)=>ngBeret(x,hy,'#d86a9a'),hand:ngScissors},
  'Festival Keeper Pim':{body:(x,by)=>ngWaistSash(x,by,'#e8c040'),head:(x,hy)=>ngFoolCap(x,hy,'#c8283a','#2a6ac8'),hand:ngRibbonWand},
  'Elder Hollis':{body:(x,by)=>ngShawl(x,by,'#7a6a52'),head:(x,hy,by,bk)=>{if(!bk)ngBeard(x,hy,'#f0ece4');},hand:ngCane},
  'Captain Brega':{body:(x,by)=>{ngSteel(x,by);ngWaistSash(x,by,'#2e4f8e');},head:(x,hy)=>ngHelm(x,hy,'#2e4f8e'),hand:(hx,hy)=>ngSword(hx,hy,false)},
  'Magister Ondine':{body:(x,by,y,f,bk)=>ngMantle(x,by,'#3a2a6a','#e8c25a',bk),head:(x,hy)=>ngWizHat(x,hy,'#3a2a6a','#ffd84a'),hand:ngOrb},
  'Nyx of the Veil':{body:(x,by)=>ngSash(x,by,'#4a2a5a'),head:(x,hy,by,bk)=>{ngHood(x,hy,by,'#2a2436',bk);if(!bk)ngMask(x,hy,'#4a2a5a');},hand:ngDagger},
  'Forgemistress Hilde':{body:(x,by)=>ngApron(x,by,'#5a3a22',true),head:(x,hy)=>ngGoggles(x,hy),hand:ngTongs},
  'Wren the Listener':{body:(x,by)=>ngShawl(x,by,'#6a8a5a'),head:(x,hy,by,bk)=>{if(!bk)ngSpecs(x,hy);},hand:ngQuill},
  'Herald Cassian':{body:(x,by)=>ngTabard(x,by,'#2a4a8a','#e8c25a','#e8c25a'),head:(x,hy)=>{ngBeret(x,hy,'#2a4a8a');const c=ctx;c.fillStyle='#e8c25a';ngLine(NG_OL,1);c.beginPath();c.moveTo(x-12,hy-12);c.quadraticCurveTo(x-24,hy-20,x-20,hy-28);c.quadraticCurveTo(x-16,hy-19,x-9,hy-13);c.closePath();ngFs();},hand:ngHorn},
  'Merchant Tavi':{body:(x,by)=>{ngSash(x,by,'#c8463a');ngWaistSash(x,by,'#e8c25a');},head:(x,hy)=>ngFez(x,hy,'#a8283a'),hand:ngPurse},
  'Dyer Celestine':{body:(x,by)=>{ngApron(x,by,'#e8e0f0',true);ngDyeSpots(x,by);},head:(x,hy,by,bk)=>ngScarf(x,hy,'#7a4ac8',bk),hand:ngCloth},
  'Librarian Oren':{body:(x,by,y,f,bk)=>ngMantle(x,by,'#3b5a7a','#c8b070',bk),head:(x,hy,by,bk)=>{if(!bk){ngSpecs(x,hy);ngTache(x,hy,'#c8c8c8');}},hand:ngBookStack},
  'Alchemist Verena':{body:(x,by)=>{ngApron(x,by,'#e8e4d8',true);const c=ctx;c.fillStyle='#7ae07a';c.beginPath();c.arc(x+2,by-6,1.4,0,7);c.fill();},head:(x,hy)=>ngBand(x,hy,'#3a6a4a'),hand:(hx,hy)=>ngFlask(hx,hy,'#5ae07a')},
  'Sigilwright Dorn':{body:(x,by)=>{ngApron(x,by,'#4a4458',true);ngSash(x,by,'#2e6e6a');},head:(x,hy)=>ngCap(x,hy,'#2e6e6a'),hand:ngSigilDisc},
  'Awakener Liora':{body:(x,by,y,f,bk)=>ngMantle(x,by,'#e8e0f4','#a878e8',bk),head:(x,hy)=>ngCirclet(x,hy,'#b070f0'),hand:ngCrystal},
  'Stablemaster Rowan':{body:(x,by)=>{ngApron(x,by,'#7a5a3a',false);ngWaistSash(x,by,'#4a6a3a');ngShoe(x,by);},head:(x,hy)=>ngBrim(x,hy,'#e0c070','#8a4a2a'),hand:ngBrush},
  'Smith Garrow':{body:(x,by)=>{ngApron(x,by,'#3a2a22',true);ngAnvil(x,by+5);ngWaistSash(x,by,'#2a4a8a');},head:(x,hy,by,bk)=>{ngBand(x,hy,'#2a4a8a');if(!bk)ngBeard(x,hy,'#8a7a6a');},hand:ngHammer},
  'Seer Valen':{body:(x,by,y,f,bk)=>{ngSash(x,by,'#e8c25a');ngMantle(x,by,'#1e2a5a','#e8c25a',bk);},head:(x,hy,by,bk)=>{ngHood(x,hy,by,'#26346a',bk);if(!bk)ngCowl(x,hy,'#26346a');ngStars(x,hy);},hand:ngOrb},
  'Guard Aldric':{body:(x,by)=>{ngSteel(x,by);ngTabard(x,by,'#2a4a8a','#e8c25a','#e8c25a');},head:(x,hy)=>ngHelm(x,hy,'#2a4a8a'),hand:(hx,hy)=>ngSpear(hx,hy,false)},
  'Guard Mirel':{body:(x,by)=>{ngSteel(x,by);ngTabard(x,by,'#2a4a8a','#e8c25a','#e8c25a');},head:(x,hy)=>ngHelm(x,hy,'#c8283a'),hand:(hx,hy)=>ngSpear(hx,hy,true)},
  'Tobin the Wayfarer':{body:(x,by,y,f,bk)=>{ngSash(x,by,'#8a5a32');ngMantle(x,by,'#5a6a3a','#c8a050',bk);},head:(x,hy)=>ngBrim(x,hy,'#7a5232','#3a2416','#c84a3a'),hand:(hx,hy)=>ngStaff(hx,hy,null,true)}};
// draw the garb of the NPC being drawn (NG_CUR) over the body drawHuman just drew
let NG_CUR=null;
{const _dhG=drawHuman;drawHuman=function(x,y,body,hair,face,walk,opt){const G=NG_CUR&&NPC_GARB[NG_CUR];if(!G||walk)return _dhG.apply(this,arguments);
  NG_CUR=null; // the body itself is drawn plain; nested calls see no garb
  const bk=!!(opt&&opt.back),L=(opt&&opt.look)||{},by=_dhG.apply(this,arguments),hy=typeof LAST_HY==='number'?LAST_HY:by-20;
  try{ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
    // the big head overlaps the top of the torso: clothes stay out from over it (seen from behind they go over the hair)
    if(G.body){ctx.save();if(!bk){ctx.beginPath();ctx.rect(x-60,hy-60,120,200);ctx.moveTo(x+12.9,hy);ctx.ellipse(x,hy,12.9,12.4,0,0,Math.PI*2);ctx.clip('evenodd');}G.body(x,by,y,face,bk);ctx.restore();}
    if(G.head)G.head(x,hy,by,bk);
    if(G.hand&&!bk){const hx=x+9.6,hy2=by-3;G.hand(hx,hy2);ngHand(hx,hy2,L.skin||'#f6d6b8');}}
  catch(e){}finally{ctx.restore();}
  return by;};}
// npcBody (render.js and its wrappers) draws every standing townsperson: name them while it does
{const _nbG=npcBody;npcBody=function(n){if(!n||n.folk||n.visitor||n.board||!NPC_GARB[n.name])return _nbG.apply(this,arguments);
  const prev=NG_CUR;NG_CUR=n.name;try{return _nbG.apply(this,arguments);}finally{NG_CUR=prev;}};}

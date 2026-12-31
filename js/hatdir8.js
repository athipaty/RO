"use strict";
/* ================= head, face and mouth gear in eight directions (v2.3.820, owner: "head gear needs all the sides too") =================
   Heroes turn eight ways (js/dir8.js); what they wear on the head now turns with them:
     H8_Y (js/hatfit2.js)  how far the head is turned; the crowns, circlets and wreaths of js/hatfit3.js turn their ring by it
     HAT2 pieces           ears, horns, bow, turban, foreman's lamp, visor: side and back pictures here
     H8_ART                the region-chest hats (js/rchats.js) and the Glowsilk Hood: hoods closed at the back and open to the front
                           from the side, badges, goggles and lamps only where the front of the hat is
     h8GearSide/h8GearBack glasses, masks and scarves in profile, and their straps and knots from behind
   The front pictures stay as they were. Looks only; the bag and shop icons are unchanged. */
const h8Ease=y=>{y-=Math.round(y/(2*Math.PI))*2*Math.PI;return y-.385*Math.sin(2*y);}; // the diagonal views turn the head only a little
const h8X=t=>Math.sin(H8_Y+t),h8Z=t=>Math.cos(H8_Y+t);
const h8Front=()=>H8_Y===null||Math.cos(H8_Y)>.5;
const h8Side=()=>Math.abs(Math.cos(H8_Y))<=.5;
// a thing at the side of the head (k -1 or 1): how much it leans out on the screen; seen from the side it leans back
const h8Out=k=>{const X=h8X(k*Math.PI/2);return X-(H8_Y<0?-1:1)*.5*(1-Math.abs(X));};
// both of a pair, the far one first; fn(k, x across, depth, lean)
function h8Pair(fn,far){for(const k of [-1,1].sort((a,b)=>h8Z(a*Math.PI/2)-h8Z(b*Math.PI/2))){const z=h8Z(k*Math.PI/2);if(far!==undefined&&far!==(z<-.5))continue;fn(k,h8X(k*Math.PI/2),z,h8Out(k));}}
// a badge on the round of the hat: moved round with it and narrowed, gone when it faces away
function h8On(x,y,R,t,fn,min=.12){const z=h8Z(t);if(z<min)return;ctx.save();ctx.translate(x+R*h8X(t),y);ctx.scale(Math.max(.4,z),1);try{fn();}finally{ctx.restore();}}
function h8With(bk,f,go){const o=H8_Y;H8_Y=typeof D8V!=='undefined'&&D8V?h8Ease(Math.PI/2-D8V.yaw):bk?(f<0?-2.74:2.74):null;try{return go();}finally{H8_Y=o;}}
{const _h=hat2;hat2=function(id,x,hy,f,bk){return h8With(bk,f,()=>_h.apply(this,arguments));};}

/* ---- the pieces of js/hatfit2.js ---- */
// two halves of an old picture (ears, horns), each put where that side of the head is now
function h8Halves(fn,R,x,hy,f,bk){const s=H8_Y<0?-1:1;h8Pair((k,X,z,out)=>{const far=z<-.5,near=z>.5;ctx.save();if(far){ctx.beginPath();ctx.rect(x-60,hy-70,120,56.4);ctx.clip();}
    ctx.translate(x+X*R+(far?s*2.5:near?-s*1.5:0),far?-1:near?1.5:0);ctx.scale((Math.abs(out)<.7?Math.sign(out)*.74:Math.sign(out))*k,1);ctx.translate(-x-k*R,0);ctx.beginPath();ctx.rect(k>0?x:x-60,hy-70,60,90);ctx.clip();fn(x,hy,f,bk||far);ctx.restore();});return true;}
{const O={...HAT2};
Object.assign(HAT2,{
  lupeears(x,hy,f,bk){return h8Front()?O.lupeears(x,hy,f,bk):h8Halves(O.lupeears,8.6,x,hy,f,bk);},
  imphorns(x,hy,f,bk){return h8Front()?O.imphorns(x,hy,f,bk):h8Halves(O.imphorns,9.5,x,hy,f,bk);},
  ribbon(x,hy,f,bk){if(h8Front())return O.ribbon(x,hy,f,bk);const s=f<0?-1:1,X=h8X(-s*1.75);
    if(h8Side()){ctx.strokeStyle=H2_OL;ctx.lineWidth=1.3;ctx.fillStyle='#e8608c';ctx.beginPath();ctx.moveTo(x+s*1.6,hy-2);ctx.quadraticCurveTo(x+s*2.6,hy-11,x+s*.4,hy-17.4);ctx.lineTo(x-s*2.8,hy-17);ctx.quadraticCurveTo(x-s*.6,hy-11,x-s*1.4,hy-2);ctx.closePath();h2FS();}
    ctx.save();ctx.translate(X*11+s*9.5,h8Side()?2.5:0);O.ribbon(x,hy,f,true);ctx.restore();return true;},
  turban(x,hy,f,bk){if(h8Front())return O.turban(x,hy,f,bk);O.turban(x,hy,f,true);
    h8On(x,hy-9,14.6,0,()=>{ctx.strokeStyle=H2_OL;ctx.lineWidth=1.2;ctx.fillStyle='#e8c25a';ctx.beginPath();ctx.moveTo(0,-3.4);ctx.lineTo(-1.6,-8);ctx.lineTo(1.6,-8);ctx.closePath();h2FS();ctx.beginPath();ctx.arc(0,0,3.6,0,7);h2FS();ctx.fillStyle='#d8323a';ctx.beginPath();ctx.arc(0,0,2.2,0,7);ctx.fill();h2Shine(-.7,-1,.8,.6,0);},-.05);return true;},
  foremanhelm(x,hy,f,bk){if(h8Front())return O.foremanhelm(x,hy,f,bk);O.foremanhelm(x,hy,f,true);
    h8On(x,hy-10.5,15,0,()=>{ctx.strokeStyle=H2_OL;ctx.lineWidth=1.2;ctx.fillStyle='#4a4a52';ctx.beginPath();ctx.roundRect(-4,-3.5,8,7,1.6);h2FS();ctx.fillStyle='#ffe890';ctx.beginPath();ctx.ellipse(2,0,2.6,2.6,0,0,7);h2FS();ctx.globalAlpha=.3+.15*Math.sin(now*3);ctx.beginPath();ctx.arc(4,0,7,0,7);ctx.fill();},-.05);return true;},
  tyranthelm(x,hy,f,bk){if(h8Front())return O.tyranthelm(x,hy,f,bk);const s=H8_Y<0?-1:1,c='#a07a42';ctx.lineWidth=1.4;ctx.strokeStyle=H2_OL;
    const horn=(k,X,z,o)=>{const b=x+X*11,P=(a,v)=>[b+o*a,hy+v];ctx.fillStyle='#f0e4c8';ctx.strokeStyle=H2_OL;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(...P(-1,-8));ctx.quadraticCurveTo(...P(16,-9),...P(13,-29));ctx.quadraticCurveTo(...P(8,-17),...P(-4,-15));ctx.closePath();h2FS();
      ctx.fillStyle='#8a1a20';ctx.beginPath();ctx.moveTo(...P(13,-29));ctx.quadraticCurveTo(...P(14,-23),...P(12.4,-20));ctx.quadraticCurveTo(...P(11,-23),...P(13,-29));ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=.9;for(const u of [.3,.55]){ctx.beginPath();ctx.moveTo(...P(3+11*u,-9-6*u));ctx.lineTo(...P(-1+11*u,-15-4*u));ctx.stroke();}};
    h8Pair(horn,true);if(!h8Side())h8Pair(horn,false);
    ctx.strokeStyle=H2_OL;ctx.lineWidth=1.4;ctx.fillStyle=c;if(h8Side()){ctx.beginPath();ctx.moveTo(x-s*8,hy-2);ctx.quadraticCurveTo(x-s*8,hy+6,x-s*3,hy+8.6);ctx.lineTo(x+s*2.4,hy+6);ctx.lineTo(x+s*2.6,hy-2);ctx.closePath();h2FS();}
    else{ctx.beginPath();ctx.moveTo(x-14.6,hy-2);ctx.quadraticCurveTo(x-14.6,hy+5,x-11,hy+7);ctx.quadraticCurveTo(x,hy+9.6,x+11,hy+7);ctx.quadraticCurveTo(x+14.6,hy+5,x+14.6,hy-2);ctx.closePath();h2FS();}
    h2Dome(x,hy+.5,15,18,0,c);ctx.fillStyle='rgba(90,50,10,.25)';ctx.beginPath();ctx.moveTo(x-s*4,hy-17.4);ctx.quadraticCurveTo(x-s*15,hy-15,x-s*14.6,hy-.6);ctx.quadraticCurveTo(x-s*9,hy-3.2,x-s*6,hy-3.6);ctx.closePath();ctx.fill();
    ctx.strokeStyle=H2_OL;ctx.fillStyle='#5a3a1e';ctx.beginPath();ctx.moveTo(x-15.2,hy+.6);ctx.quadraticCurveTo(x,hy-4.8,x+15.2,hy+.6);ctx.lineTo(x+15,hy-2.6);ctx.quadraticCurveTo(x,hy-8,x-15,hy-2.6);ctx.closePath();h2FS();
    ctx.fillStyle='#f0c040';for(const u of [-.75,-.4,0,.4,.75]){ctx.beginPath();ctx.arc(x+u*14,hy-1-4.2*(1-u*u),.9,0,7);ctx.fill();}
    if(h8Side()){ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x+s*13-1.3,hy-2.5,2.6,6.4,1);h2FS();h8On(x,hy-8.2,14,0,()=>{ctx.fillStyle='#f0c040';ctx.beginPath();ctx.moveTo(0,-3.3);ctx.lineTo(2.6,0);ctx.lineTo(0,3.3);ctx.lineTo(-2.6,0);ctx.closePath();h2FS();},-.05);h8Pair(horn,false);}
    h2Shine(x+s*5,hy-12,4.6,1.8,s*.35);return true;},
  redrockvisor(x,hy,f,bk){const s=H8_Y<0?-1:1,front=H8_Y!==null&&Math.abs(H8_Y)<.25;if(h8Front()&&!front)return O.redrockvisor(x,hy,f,bk);
    const peak=()=>{const X=h8X(0),z=h8Z(0);ctx.strokeStyle=H3_OL;ctx.lineWidth=1.3;ctx.fillStyle='#e8a050';ctx.beginPath();if(front){ctx.moveTo(x-12,hy-5.6);ctx.quadraticCurveTo(x,hy-9,x+12,hy-5.6);ctx.quadraticCurveTo(x+11,hy+.6,x,hy+.8);ctx.quadraticCurveTo(x-11,hy+.6,x-12,hy-5.6);}
      else{const w=z<0?.55:1;ctx.moveTo(x+s*3,hy-3.6);ctx.quadraticCurveTo(x+s*14,hy-4.6,x+s*(14+8*w),hy-1.4-(z<0?2:0));ctx.quadraticCurveTo(x+s*13,hy+.6,x+s*2,hy-1);}ctx.closePath();h3FS();};
    if(H8_Y!==null&&h8Z(0)<-.3&&Math.abs(h8X(0))>.25)peak();
    ctx.strokeStyle=H3_OL;ctx.lineWidth=1.4;h2Dome(x,hy-2,14.6,17,0,'#a8442a');if(h8Z(0)>-.3)peak();
    ctx.strokeStyle=H3_OL;ctx.lineWidth=1.3;ctx.fillStyle='#5a3a22';ctx.beginPath();ctx.moveTo(x-14.8,hy-9);ctx.quadraticCurveTo(x,hy-14.5,x+14.8,hy-9);ctx.lineTo(x+14.6,hy-12);ctx.quadraticCurveTo(x,hy-17.5,x-14.6,hy-12);ctx.closePath();h3FS();
    for(const t of [.4,-.4].sort((a,b)=>h8Z(a)-h8Z(b)))h8On(x,hy-12,13.6,t,()=>{ctx.strokeStyle=H3_OL;ctx.fillStyle='#8a9098';ctx.beginPath();ctx.arc(0,0,4.2,0,7);h3FS();ctx.fillStyle='#ffa030';ctx.beginPath();ctx.arc(0,0,2.9,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.ellipse(-1,-1,1.1,.7,-.5,0,7);ctx.fill();},.1);
    if(!h8Side()&&!front){ctx.fillStyle='#c8a050';ctx.beginPath();ctx.roundRect(x-2.4,hy-14.8,4.8,4,1);h3FS();} // the buckle at the back
    return true;}});HAT2.rc_canyon_h=HAT2.redrockvisor;}

/* ---- the region-chest hats, drawn before the 1.35 of hero2Hat like js/rchats.js; never asked for the front pictures ---- */
const h8Fill=()=>{ctx.fill();ctx.stroke();};
const h8Dot=(x,y,r,c,st)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();if(st)ctx.stroke();};
function h8Hood(x,hy,c,t=-17,rag){const s=H8_Y<0?-1:1;ctx.fillStyle=c;ctx.beginPath();
  if(h8Side()){ctx.moveTo(x+s*6.8,hy+t+3.4);ctx.quadraticCurveTo(x+s*1,hy+t-1.4,x-s*4,hy+t+.6);ctx.quadraticCurveTo(x-s*13.6,hy+t+4,x-s*13,hy-2);ctx.quadraticCurveTo(x-s*13.6,hy+5,x-s*12,hy+9);
    if(rag)for(let i=1;i<7;i++)ctx.lineTo(x-s*(12-i*1.9),hy+(i%2?13:7));else ctx.quadraticCurveTo(x-s*5,hy+11,x+s*.4,hy+9);
    ctx.quadraticCurveTo(x+s*-.4,hy-3.4,x+s*8.4,hy-8.4);ctx.quadraticCurveTo(x+s*9,hy+t+6,x+s*6.8,hy+t+3.4);ctx.closePath();h8Fill();
    ctx.strokeStyle='rgba(0,0,0,.22)';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(x-s*.8,hy+8.6);ctx.quadraticCurveTo(x-s*1.8,hy-4,x+s*7.8,hy-9.6);ctx.stroke();ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x-s*9,hy-9);ctx.quadraticCurveTo(x-s*8.6,hy,x-s*9,hy+7);ctx.moveTo(x-s*5.4,hy-3);ctx.quadraticCurveTo(x-s*5.6,hy+2,x-s*5,hy+7);ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.2)';ctx.beginPath();ctx.ellipse(x-s*4,hy+t+4.4,3.6,1.7,s*-.3,0,7);ctx.fill();}
  else{const m=x+h8X(Math.PI)*8;ctx.moveTo(x-13,hy+8);ctx.quadraticCurveTo(x-15,hy+t+2,x,hy+t);ctx.quadraticCurveTo(x+15,hy+t+2,x+13,hy+8);if(rag)for(let i=1;i<13;i++)ctx.lineTo(x+13-i*2.16,hy+(i%2?13:8));else ctx.quadraticCurveTo(x,hy+12.4,x-13,hy+8);ctx.closePath();h8Fill();
    ctx.strokeStyle='rgba(0,0,0,.24)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+(m-x)*.3,hy+t+1);ctx.quadraticCurveTo(m,hy-5,m,hy+9.6);ctx.stroke();ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(m-6,hy-2);ctx.quadraticCurveTo(m-7,hy+4,m-6.4,hy+9);ctx.moveTo(m+6,hy-2);ctx.quadraticCurveTo(m+7,hy+4,m+6.4,hy+9);ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.18)';ctx.beginPath();ctx.ellipse(x-5,hy+t+5,3.8,1.9,-.5,0,7);ctx.fill();}
  ctx.strokeStyle=OL;ctx.lineWidth=1.1;}
function h8Dome(x,hy,c,t=-19,w=11){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-w,hy-4);ctx.quadraticCurveTo(x-w,hy+t,x,hy+t);ctx.quadraticCurveTo(x+w,hy+t,x+w,hy-4);ctx.closePath();h8Fill();ctx.fillStyle='rgba(255,255,255,.28)';ctx.beginPath();ctx.ellipse(x-4,hy-14,3.4,2,-.5,0,7);ctx.fill();}
function h8Band(x,hy,c,y=-7,h=3.6,w=11.5){ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x-w,hy+y,w*2,h,1.4);h8Fill();}
const h8Lens=(y,c)=>()=>{h8Dot(0,y,3.8,'#4a4a52',1);h8Dot(0,y,2.6,c);h8Dot(-.8,y-1,.8,'#fff');};
// horns, wings and ears: pts are out from the head and down from the brow
const h8Side2=(x,hy,far,R,pts,c)=>h8Pair((k,X,z,o)=>{if(Math.abs(o)<.85)o=Math.sign(o)*.85;const b=x+X*R+(z<-.5?1.5:z>.5?-1:0)*(H8_Y<0?-1:1),P=q=>[b+o*q[0],hy+q[1]+(z>.5?1.5:0)];ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(...P(pts[0]));for(let i=1;i<pts.length;i+=2)ctx.quadraticCurveTo(...P(pts[i]),...P(pts[i+1]));ctx.closePath();h8Fill();},far);
const H8_ART={
  rc_woods_h(x,hy){const e=far=>h8Side2(x,hy,far,8,[[-3,-14],[0,-18],[3.4,-25],[5,-18],[4,-11]],'#c8a26a');e(true);h8Hood(x,hy,'#7a5a38');e(false);for(const t of [-.36,.36])h8On(x,hy-12.5,h8Side()?7.6:11,t,()=>{h8Dot(0,0,3,'#e8d8b0',1);h8Dot(0,0,1.5,'#2a1a0a');});h8On(x,hy-10,h8Side()?8.6:11.6,0,()=>{ctx.fillStyle='#e8a030';ctx.beginPath();ctx.moveTo(-1.6,-1);ctx.lineTo(0,2);ctx.lineTo(1.6,-1);ctx.closePath();h8Fill();},-.05);
    if(!h8Side()){ctx.strokeStyle='rgba(60,36,16,.55)';ctx.lineWidth=1;for(const [a,b] of [[-6,-6],[0,-7],[6,-6],[-3,-1],[3,-1],[-7,3],[0,4],[7,3]]){ctx.beginPath();ctx.moveTo(x+a-2,hy+b);ctx.quadraticCurveTo(x+a,hy+b+3.4,x+a+2,hy+b);ctx.stroke();}}}, // feathers down the back
  rc_crypt_h(x,hy){h8Hood(x,hy,'#4a3a62',-19);h8On(x,hy-12,h8Side()?6.4:10.4,0,()=>{ctx.fillStyle='#e8e0d0';ctx.beginPath();ctx.moveTo(-6,3);ctx.quadraticCurveTo(-6,-5,0,-5);ctx.quadraticCurveTo(6,-5,6,3);ctx.lineTo(3,5);ctx.lineTo(-3,5);ctx.closePath();h8Fill();for(const k of [-2.4,2.4]){h8Dot(k,0,1.5,'#2a1a3a');h8Dot(k,0,.7,'#b8a0e0');}},-.05);},
  rc_marsh_h(x,hy){const g=h8Side()?.5:1;for(const k of [-4,4]){ctx.strokeStyle='#c8e0a8';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x+k*g,hy-14);ctx.lineTo(x+k*1.5*g,hy-23);ctx.stroke();ctx.fillStyle='#7a5a3a';ctx.beginPath();ctx.ellipse(x+k*1.5*g,hy-23,1.3,2.6,0,0,7);ctx.fill();}ctx.strokeStyle=OL;ctx.lineWidth=1.1;h8Hood(x,hy,'#5a8a6a');},
  rc_barrens_h(x,hy){const s=H8_Y<0?-1:1;if(h8Side()){ctx.fillStyle='#3a3434';ctx.beginPath();ctx.moveTo(x-s*1,hy+1.4);ctx.quadraticCurveTo(x+s*5,hy+1.6,x+s*9.8,hy+1.6);ctx.quadraticCurveTo(x+s*10,hy+5,x+s*8,hy+8.4);ctx.quadraticCurveTo(x+s*3,hy+9.6,x-s*1,hy+8);ctx.closePath();h8Fill();ctx.strokeStyle='rgba(255,140,80,.5)';for(const y of [3.8,6]){ctx.beginPath();ctx.moveTo(x+s*2,hy+y);ctx.lineTo(x+s*8.6,hy+y);ctx.stroke();}ctx.strokeStyle=OL;}
    h8Hood(x,hy,'#5a5a5a');for(const [k,y] of [[-12,-14],[12,-17],[9,-22]])h8Dot(x+k,hy+y+Math.sin(now*3+k)*1.2,1.1,'#ff8a4a');},
  rc_moor_h(x,hy){const s=H8_Y<0?-1:1,lamp=()=>{const lx=x+h8X(s*-.35)*14.5,ly=hy+2+Math.sin(now*2)*1.5;ctx.strokeStyle='#4a4a52';ctx.beginPath();ctx.moveTo(x+h8X(s*-.35)*8,hy-9);ctx.quadraticCurveTo(lx,hy-9,lx,ly-6);ctx.stroke();ctx.strokeStyle=OL;ctx.fillStyle='#2e2e34';ctx.beginPath();ctx.roundRect(lx-3,ly-6,6,8,1.4);h8Fill();ctx.fillStyle=`rgba(168,224,200,${.7+Math.sin(now*5)*.3})`;ctx.fillRect(lx-1.8,ly-4.4,3.6,5);};
    if(!h8Side())lamp();h8Hood(x,hy,'#3e4a42');for(const [k,y,r] of h8Side()?[[-11,-8,2.6],[-7.4,-14,2.2],[0,-17,2.2],[6.6,-13,2]]:[[-10,-10,2.6],[10,-10,2.6],[-5,-16,2.2],[5,-16,2.2],[0,-6,1.8]])h8Dot(x+k*s,hy+y,r,'#6a8a5a',1);if(h8Side())lamp();},
  rc_mist_h(x,hy){ctx.save();ctx.globalAlpha=.88;h8Hood(x,hy,'#9aa8c8',-18);ctx.restore();h8On(x,hy-12,10,0,()=>{ctx.strokeStyle='rgba(240,246,255,.8)';ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(0,0,3.4,Math.PI*.2,Math.PI*1.8);ctx.stroke();ctx.beginPath();ctx.arc(0,0,1.6,Math.PI,Math.PI*2.6);ctx.stroke();});
    const s=H8_Y<0?-1:1;for(const [k,r] of h8Side()?[[-11,3.2],[-6,2.6],[-1,2.8]]:[[-10,3.2],[-3,2.6],[4,2.8],[11,3.4]])h8Dot(x+k*s,hy+9+Math.sin(now*1.5+k)*1,r,'rgba(230,240,255,.55)');},
  rc_barrow_h(x,hy){h8Hood(x,hy,'#4a3a5a',-18,true);const s=H8_Y<0?-1:1;ctx.strokeStyle='#e8e0d0';ctx.lineWidth=1.6;ctx.beginPath();if(h8Side()){ctx.moveTo(x+s*7.4,hy-10);ctx.quadraticCurveTo(x-s*2,hy-13.6,x-s*11.6,hy-8);}else ctx.ellipse(x,hy-9,11,2.8,0,0,Math.PI);ctx.stroke();ctx.lineWidth=1.1;ctx.strokeStyle=OL;for(const k of h8Side()?[-7,-2,3]:[-6,0,6])h8Dot(x+k*s,h8Side()?hy-11.4-(k===-7?-.8:0):hy-6.4-Math.abs(k)*.08,1.3,'#e8e0d0',1);},
  silkhood(x,hy){h8Hood(x,hy,'#c8f0a0',-18);for(let i=0;i<4;i++){const q=(now*.5+i*.25)%1;ctx.globalAlpha=(1-q)*.8;h8Dot(x+[-9,-3,4,10][i],hy-12-q*9,1,'#f0ffd0');}ctx.globalAlpha=1;},
  rc_frost_h(x,hy){h8Dome(x,hy,'#a8b8cc');h8Band(x,hy,'#cfeeff');ctx.fillStyle='#e8f8ff';for(const k of [-9,-5,-1,3,7,10]){const l=k%2?5:3.4;ctx.beginPath();ctx.moveTo(x+k-1.4,hy-3.4);ctx.lineTo(x+k,hy-3.4+l);ctx.lineTo(x+k+1.4,hy-3.4);ctx.closePath();h8Fill();}
    h8On(x,hy-13,9.4,0,()=>{ctx.strokeStyle='#ffffff';for(const a of [0,1.05,2.1]){ctx.beginPath();ctx.moveTo(Math.cos(a)*3,Math.sin(a)*3);ctx.lineTo(-Math.cos(a)*3,-Math.sin(a)*3);ctx.stroke();}});},
  rc_glacier_h(x,hy){const s=H8_Y<0?-1:1,side=h8Side(),crest=()=>{ctx.save();ctx.translate(x,0);ctx.scale(side?1:.55,1);ctx.fillStyle='#bfe4ff';ctx.beginPath();ctx.moveTo(-s*2,hy-17);ctx.quadraticCurveTo(-s*12,hy-30,-s*16,hy-20);ctx.quadraticCurveTo(-s*10,hy-20,-s*6,hy-14);ctx.closePath();h8Fill();ctx.restore();};if(side)crest();
    ctx.fillStyle='#7a9ac0';ctx.beginPath();if(side){ctx.moveTo(x-s*11,hy+3);ctx.lineTo(x-s*11,hy-10);ctx.quadraticCurveTo(x-s*11,hy-19,x,hy-19);ctx.quadraticCurveTo(x+s*11,hy-19,x+s*11,hy-10);ctx.lineTo(x+s*11,hy-3);ctx.lineTo(x+s*3,hy-3);ctx.lineTo(x+s*2,hy+3);ctx.quadraticCurveTo(x-s*5,hy+5,x-s*11,hy+3);}
    else{ctx.moveTo(x-11,hy+2);ctx.lineTo(x-11,hy-10);ctx.quadraticCurveTo(x-11,hy-19,x,hy-19);ctx.quadraticCurveTo(x+11,hy-19,x+11,hy-10);ctx.lineTo(x+11,hy+2);ctx.quadraticCurveTo(x,hy+5.6,x-11,hy+2);}ctx.closePath();h8Fill();
    ctx.strokeStyle='rgba(20,40,80,.35)';ctx.beginPath();if(side){ctx.moveTo(x-s*10.6,hy-1);ctx.quadraticCurveTo(x-s*4,hy+1,x+s*2,hy-1);}else{ctx.moveTo(x-10.6,hy-2);ctx.quadraticCurveTo(x,hy+1.4,x+10.6,hy-2);}ctx.stroke();ctx.strokeStyle=OL;
    if(side){ctx.fillStyle='#16203a';ctx.beginPath();ctx.roundRect(s>0?x+3:x-11,hy-8,8,3,1.2);ctx.fill();ctx.fillStyle='rgba(160,220,255,.9)';ctx.fillRect(s>0?x+4.4:x-10.4,hy-7.3,6,1.1);}else crest();ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.ellipse(x-5,hy-14,3.2,1.8,-.5,0,7);ctx.fill();},
  rc_caldera_h(x,hy){const h=far=>h8Side2(x,hy,far,8,[[-1,-13],[8,-15],[6,-23],[4,-17],[1,-17.6]],'#ff8a4a');h(true);if(!h8Side())h(false);h8Dome(x,hy,'#3a2a26');h8Band(x,hy,'#ff8a4a');if(h8Side())h(false);},
  rc_isles_h(x,hy){const h=far=>h8Side2(x,hy,far,9.4,[[1,-10],[7,-16],[10,-22],[6,-12],[2,-6]],'#f8faff');h(true);if(!h8Side())h(false);h8Dome(x,hy,'#e8ecf0');h8Band(x,hy,'#7ad8d0');if(h8Side())h(false);},
  rc_ridge_h(x,hy){const e=far=>h8Pair((k,X,z)=>{const s=H8_Y<0?-1:1,X1=x+X*8+(z<-.5?s*3:z>.5?-s*1.5:0);h8Dot(X1,hy-(z>.5?14.5:17),3.4,'#6a4a2a',1);if(z>.5)h8Dot(X1+s*.8,hy-14.2,1.6,'#a87a50');},far);e(true);if(!h8Side())e(false);h8Dome(x,hy,'#6a4a2a');h8Band(x,hy,'#3a5a2a');if(h8Side())e(false);},
  rc_heights_h(x,hy){h8Dome(x,hy,'#7a5a3a',-18);const flap=(a,w)=>{ctx.fillStyle='#7a5a3a';ctx.beginPath();ctx.moveTo(a-w,hy-6);ctx.quadraticCurveTo(a-w*1.1,hy+4,a-w*.2,hy+8);ctx.quadraticCurveTo(a+w*1.1,hy+4,a+w,hy-6);ctx.closePath();h8Fill();};
    if(h8Side())flap(x-(H8_Y<0?-1:1)*2,4.4);else{ctx.fillStyle='#7a5a3a';ctx.beginPath();ctx.moveTo(x-11,hy-6);ctx.quadraticCurveTo(x-13,hy+4,x-9,hy+7);ctx.quadraticCurveTo(x,hy+4,x+9,hy+7);ctx.quadraticCurveTo(x+13,hy+4,x+11,hy-6);ctx.closePath();h8Fill();}
    ctx.fillStyle='#e8dcc0';ctx.fillRect(x-11,hy-5,22,2);ctx.strokeStyle='#4a4a52';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(x-10.4,hy-11.5);ctx.quadraticCurveTo(x,hy-13,x+10.4,hy-11.5);ctx.stroke();ctx.lineWidth=1.1;ctx.strokeStyle=OL;for(const t of [.42,-.42].sort((a,b)=>h8Z(a)-h8Z(b)))h8On(x,hy-12,10.4,t,h8Lens(0,'#7aa8d8'));},
  rc_quarry_h(x,hy){h8Dome(x,hy,'#e8b030');h8Band(x,hy,'#8a5a30');h8On(x,hy-13,10.4,0,()=>{ctx.fillStyle='#6a6a6a';ctx.beginPath();ctx.roundRect(-3,-3,6,6,1.4);h8Fill();h8Dot(1,0,1.8,'#fff4b0');},-.05);if(!h8Side()){ctx.strokeStyle='rgba(90,50,10,.4)';ctx.beginPath();ctx.moveTo(x+h8X(Math.PI)*3,hy-19);ctx.quadraticCurveTo(x+h8X(Math.PI)*8,hy-13,x+h8X(Math.PI)*8,hy-7);ctx.stroke();ctx.strokeStyle=OL;}},
  rc_steppe_h(x,hy){const s=H8_Y<0?-1:1;ctx.strokeStyle='#8a6ac8';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x,hy-20);ctx.quadraticCurveTo(x-s*6,hy-24,x-s*9,hy-18);ctx.stroke();ctx.lineWidth=1.1;ctx.strokeStyle=OL;h8Dome(x,hy,'#b8a8e8',-20,9.6);ctx.fillStyle='#e8e0f0';ctx.beginPath();ctx.roundRect(x-12,hy-9,24,6,3);h8Fill();h8Dot(x-s*9,hy-17,2.2,'#fff4c0',1);
    h8On(x,hy-13.4,8.4,0,()=>{ctx.fillStyle='#fff4c0';ctx.beginPath();ctx.arc(0,0,3,Math.PI*.6,Math.PI*2.4);ctx.arc(1.4,-.4,2.4,Math.PI*2.4,Math.PI*.6,true);ctx.fill();});},
  rc_dunes_h(x,hy){ctx.fillStyle='#f4ead0';ctx.beginPath();ctx.ellipse(x,hy-11,12,8,0,Math.PI,0);ctx.lineTo(x+12,hy-5);ctx.quadraticCurveTo(x,hy-2,x-12,hy-5);ctx.closePath();h8Fill();ctx.strokeStyle='rgba(120,100,60,.45)';for(const k of [-3,2]){ctx.beginPath();ctx.moveTo(x-11,hy-9+k);ctx.quadraticCurveTo(x,hy-14+k,x+11,hy-9+k);ctx.stroke();}ctx.strokeStyle=OL;h8On(x,hy-10.6,11.4,0,()=>h8Dot(0,0,2.6,'#ffd88a',1),-.05);
    if(!h8Side()){const m=x+h8X(Math.PI)*7;ctx.fillStyle='#e8dcb8';ctx.beginPath();ctx.moveTo(m-2,hy-8);ctx.quadraticCurveTo(m-4,hy-1,m-3,hy+5);ctx.lineTo(m+2.4,hy+4);ctx.quadraticCurveTo(m+2.6,hy-2,m+2,hy-8);ctx.closePath();h8Fill();}}, // the loose end, tucked in at the back
  rc_amber_h(x,hy){ctx.fillStyle='#e8c060';ctx.beginPath();ctx.moveTo(x-17,hy-5);ctx.lineTo(x,hy-22);ctx.lineTo(x+17,hy-5);ctx.quadraticCurveTo(x,hy-1,x-17,hy-5);ctx.closePath();h8Fill();ctx.strokeStyle='rgba(160,110,30,.55)';for(const k of [-10,-5,0,5,10]){ctx.beginPath();ctx.moveTo(x,hy-21);ctx.lineTo(x+k*1.4,hy-4);ctx.stroke();}ctx.strokeStyle=OL;h8Dot(x,hy-21,1.8,'#c86a2a',1);
    h8On(x,hy-9.6,10,(H8_Y<0?-1:1)*-.3,()=>{ctx.fillStyle='#f0a030';ctx.beginPath();ctx.moveTo(0,-2.6);ctx.quadraticCurveTo(2.4,.6,0,2.4);ctx.quadraticCurveTo(-2.4,.6,0,-2.6);h8Fill();});},
  rc_downs_h(x,hy){const X=h8X(0),z=h8Z(0),bill=()=>{ctx.fillStyle='#8a9a5a';ctx.beginPath();ctx.ellipse(x+X*9.6,hy-4-Math.max(0,z)*.6,8+(1-Math.abs(X))*2,2.6+Math.max(0,z)*1.4,0,0,7);h8Fill();};if(z<-.3)bill();h8Dome(x,hy,'#8a9a5a');if(z>=-.3)bill();ctx.strokeStyle='rgba(60,70,30,.4)';ctx.beginPath();ctx.moveTo(x,hy-19);ctx.quadraticCurveTo(x-X*7,hy-13,x-X*6,hy-5);ctx.stroke();ctx.strokeStyle=OL;h8Dot(x,hy-19,2,'#e8d860',1);}};
const H8_ALWAYS=new Set(['rc_downs_h']); // straight at you the bill comes forward
const h8Has=id=>H8_Y!==null&&H8_ART[id]&&(!h8Front()||H8_ALWAYS.has(id)&&Math.abs(H8_Y)<.25);
{const _d=drawHat;drawHat=function(id,x,hy){if(!h8Has(id))return _d.apply(this,arguments);ctx.save();ctx.lineJoin='round';ctx.strokeStyle=OL;ctx.lineWidth=1.1;try{H8_ART[id](x,hy);}finally{ctx.restore();}};}
// (sit: drawn straight on the hero, not through the darkened canvas the old backs needed)
{const _h=hero2Hat;hero2Hat=function(id,x,hy,f,bk,walk,G,sd,sit){return h8With(bk,f,()=>_h.call(this,id,x,hy,f,bk,walk,G,sd,sit||H8_Y!==null));};}

/* ---- face and mouth gear: in profile, and what shows from behind ---- */
function h8GearSide(fc,mo,hx,hy,s){const X=u=>hx+s*u,ey=hy+3.6,line=(c,w,pts)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();pts.forEach((q,i)=>i?ctx.lineTo(X(q[0]),hy+q[1]):ctx.moveTo(X(q[0]),hy+q[1]));ctx.stroke();},
    lens=(u,rx,ry,c,st,w)=>{ctx.beginPath();ctx.ellipse(X(u),ey,rx,ry,0,0,7);if(c){ctx.fillStyle=c;ctx.fill();}if(st){ctx.strokeStyle=st;ctx.lineWidth=w;ctx.stroke();}},shine=(u,a)=>{ctx.fillStyle=`rgba(255,255,255,${a})`;ctx.beginPath();ctx.ellipse(X(u),ey-1.4,.7,1,0,0,7);ctx.fill();};
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  switch(fc){
    case 'roundspecs':line('#b08a3a',1.1,[[5.2,3],[-2.4,2.2]]);lens(7.8,2.5,3.7,'rgba(220,240,255,.28)','#b08a3a',1.3);line('#b08a3a',1.1,[[10.2,3],[11.2,3.2]]);break;
    case 'sunshades':line('#16161c',1.3,[[5,2],[-2.4,1.8]]);ctx.fillStyle='#16161c';ctx.beginPath();ctx.roundRect(Math.min(X(4.8),X(10.8)),ey-3,6,5.4,2);ctx.fill();shine(8.6,.35);break;
    case 'monocle':lens(7.8,2.6,3.8,'rgba(200,230,255,.3)','#d8b050',1.4);shine(7,.7);ctx.strokeStyle='#c8a040';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(X(6.6),ey+3.4);ctx.quadraticCurveTo(X(3),ey+8,X(5),ey+11);ctx.stroke();break;
    case 'scoutgoggles':case 'splashgoggles':{const S=fc==='scoutgoggles',st=S?'#5a3a22':'#2a6a9a';ctx.strokeStyle=st;ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(X(5),ey-1);ctx.quadraticCurveTo(X(-4),ey-1.6,X(-13),ey-3);ctx.stroke();lens(7.8,3.2,4.3,S?'#8a6a4a':'#2a6a9a');lens(8.4,2.1,3,S?'#e0a040':'rgba(150,225,255,.95)');shine(7.8,.55);break;}
    case 'duskmask':ctx.strokeStyle='#1a1424';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(X(2),ey-1);ctx.lineTo(X(-3),ey-1.6);ctx.stroke();ctx.fillStyle='#3a3050';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(X(1.6),ey-3.4);ctx.quadraticCurveTo(X(6),ey-6.4,X(11),ey-3.6);ctx.quadraticCurveTo(X(11),ey,X(12.4),ey+1.6);ctx.quadraticCurveTo(X(8),ey+4.4,X(5),ey+3.4);ctx.quadraticCurveTo(X(1.6),ey+2,X(1.6),ey-3.4);ctx.closePath();ctx.fill();ctx.stroke();lens(8,1.5,1.5,'#000');ctx.fillStyle='#c8a0f0';ctx.beginPath();ctx.arc(X(2.4),ey-4,1.6,0,7);ctx.fill();break;}
  const st=fc?2.4:0,sway=Math.sin(now*3)*.8,scarf=(c,l)=>{ctx.fillStyle=c;ctx.strokeStyle=l;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(X(-4),hy+5+st);ctx.quadraticCurveTo(X(5),hy+4+st,X(12.6),hy+4.6+st*.6);ctx.quadraticCurveTo(X(12.4),hy+9,X(9.4),hy+12);ctx.quadraticCurveTo(X(2),hy+13.4,X(-5),hy+11);ctx.closePath();ctx.fill();ctx.stroke();};
  switch(mo){
    case 'grassstalk':ctx.strokeStyle='#6aa84a';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(X(10.6),hy+8);ctx.quadraticCurveTo(X(15),hy+8.8,X(18.6),hy+5+sway);ctx.stroke();ctx.fillStyle='#a8d860';ctx.beginPath();ctx.ellipse(X(19.2),hy+4.4+sway,1.8,.9,s*-.5,0,7);ctx.fill();break;
    case 'tinwhistle':line('#c0c8d0',2,[[10.8,8.2],[17,9.6]]);ctx.fillStyle='#5a6068';ctx.beginPath();ctx.arc(X(14),hy+8.8,.7,0,7);ctx.fill();break;
    case 'emberpipe':line('#a06a3a',1.8,[[10.8,8.2],[18.6,10.4]]);ctx.fillStyle=`rgba(255,${140+Math.sin(now*5)*40|0},60,.9)`;ctx.beginPath();ctx.arc(X(19),hy+10.6,1.4,0,7);ctx.fill();break;
    case 'trailscarf':scarf('#b0503a','#5a2418');line('rgba(255,255,255,.25)',1,[[-1,8.6],[5,9.4],[10,8.6]]);break;
    case 'frostscarf':scarf('#bfe6ff','#4a7a9a');ctx.fillStyle='#fff';for(const u of [-1,4,9]){ctx.beginPath();ctx.arc(X(u),hy+8.6,1.1,0,7);ctx.fill();}break;
    case 'windscarf':h8Tails(X(-6),hy+8,-s,'#7fc8d8','#3a7888',1);scarf('#7fc8d8','#3a7888');break;}
  ctx.restore();}
function h8Tails(x,y,k,c,l,n){const fl=Math.sin(now*4)*1.2;ctx.fillStyle=c;ctx.strokeStyle=l;ctx.lineWidth=1;for(let i=0;i<n;i++){const d=i?-k:k;ctx.beginPath();ctx.moveTo(x,y-1);ctx.quadraticCurveTo(x+d*7,y+1+fl,x+d*(n>1?6:13),y+(n>1?9:-1)+fl*1.4);ctx.lineTo(x+d*(n>1?2.6:12),y+(n>1?10:3.4)+fl);ctx.quadraticCurveTo(x+d*(n>1?3:7),y+4.4,x,y+2.4);ctx.closePath();ctx.fill();ctx.stroke();}}
function h8GearBack(fc,mo,hx,hy){ctx.save();ctx.lineCap='round';ctx.lineJoin='round';const strap=(c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(hx-13.4,hy+.6);ctx.quadraticCurveTo(hx,hy+4.4,hx+13.4,hy+.6);ctx.stroke();};
  if(fc==='scoutgoggles'||fc==='splashgoggles'){const S=fc==='scoutgoggles';strap('#2a1c14',4);strap(S?'#7a5432':'#2a6a9a',2.6);ctx.fillStyle=S?'#d8b050':'#cfeaff';ctx.strokeStyle='#2a1c14';ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(hx-2,hy+.8,4,3.2,.8);ctx.fill();ctx.stroke();}
  if(fc==='duskmask'){strap('#1a1424',1.8);h8Tails(hx,hy+3,1,'#4a3e68','#1a1424',2);}
  const C={trailscarf:['#b0503a','#5a2418'],frostscarf:['#bfe6ff','#4a7a9a'],windscarf:['#7fc8d8','#3a7888']}[mo];
  if(C){h8Tails(hx,hy+9.6,1,C[0],C[1],2);ctx.fillStyle=C[0];ctx.strokeStyle=C[1];ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(hx-11.6,hy+5.4);ctx.quadraticCurveTo(hx,hy+9,hx+11.6,hy+5.4);ctx.lineTo(hx+10.4,hy+9.6);ctx.quadraticCurveTo(hx,hy+13.4,hx-10.4,hy+9.6);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(hx,hy+9.4,2.4,2.2,0,0,7);ctx.fill();ctx.stroke();}
  ctx.restore();}
d8Gear=h8GearSide;

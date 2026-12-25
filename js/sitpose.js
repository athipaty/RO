"use strict";
/* ================= every calling sits its own way =================
   sitPoseOf(cls) gives the sitting pose: legs (shape), hands ([front dx,dy],[back dx,dy] from x and the belt line),
   hip (how far the body sinks; 6 = on the ground), lean (+ forward), lift (floats, px) and fx (a small effect).
   First jobs and each advanced calling have their own; a master calling sits like its advanced calling with its
   glow around it. Riding a mount keeps the plain riding seat. drawSitLegs draws the legs for both art versions. */
const SIT_POSE={
  novice:{legs:'cross',hands:[[9,3],[-9,3]]},
  warden:{legs:'stretch',hands:[[7,1],[-10,6]],lean:-.12},
  arcanist:{legs:'lotus',hands:[[2.5,2.5],[-1.5,2.8]],lift:4,fx:'sparkle'},
  ranger:{legs:'knees',hands:[[6,-1],[-2,0]],hip:5},
  cleric:{hands2:[[2.6,-4],[-1.2,-3.8]],legs:'seiza',hands:[[2.6,-4],[-1.2,-3.8]],hip:4},
  bulwark:{legs:'cross',hands:[[4,-5],[-3,-4.5]],fx:'shield'},
  ravager:{legs:'wide',hands:[[12,7],[-12,7]],lean:-.18},
  runeguard:{legs:'kneel',hands:[[8,-1],[-8,3]],hip:3,fx:'runes'},
  stormcaller:{hands2:[[9,-12],[-9,0]],legs:'cross',hands:[[9,-12],[-8,3]],lift:3,fx:'sparks'},
  hexweaver:{legs:'side',hands:[[7,2],[-11,7]],fx:'wisps'},
  chronomancer:{legs:'lotus',hands:[[3,1.5],[-3,1.5]],lift:4,fx:'clock'},
  sharpshooter:{legs:'kneel',hands:[[8,-2],[2,-1]],hip:3,lean:.08},
  wildstalker:{legs:'squat',hands:[[9,7],[-4,7]],hip:2,lean:.16},
  falconer:{hands2:[[7,-11],[2,-8.5]],legs:'knees',hands:[[7,-11],[-2,0]],hip:5},
  templar:{hands2:[[1.5,-6],[-8,0]],legs:'kneel',hands:[[1.5,-6],[-8,2]],hip:2},
  oracle:{hands2:[[7,-6],[-7,-6]],legs:'seiza',hands:[[7,-6],[-7,-6]],hip:4,lift:3,fx:'halo'},
  ascetic:{legs:'lotus',hands:[[9,2.5],[-9,2.5]],fx:'calm'}};
function sitPoseOf(cls){const adv=typeof hitAdvOf==='function'?hitAdvOf(cls):cls,fam=typeof baseOf==='function'?baseOf(cls):'novice';
  const s=SIT_POSE[adv]||SIT_POSE[fam]||SIT_POSE.novice,o={...s,master:typeof hitIsMaster==='function'&&hitIsMaster(cls)};
  // (v2.3.641) the new art: the hands go with the new legs, unless the calling holds them its own way (hands2)
  if(!window.SIT_OLD&&(typeof HERO2_ON==='undefined'||HERO2_ON)&&typeof SIT_HANDS2!=='undefined')o.hands=s.hands2||SIT_HANDS2[s.legs]||s.hands;
  return o;}
// the legs of each pose (x, y = ground under the hero, f = facing), drawn where the classic cross-legged legs were
function drawSitLegs(x,y,f,S,pant,boot){const OL='#2a1c14';ctx.lineWidth=1.5;ctx.strokeStyle=OL;
  const ell=(cx,cy,rx,ry,r,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,r||0,0,7);ctx.fill();ctx.stroke();};
  switch(S.legs){
    case 'lotus':for(const k of [-1,1])ell(x+k*5,y-2.5,7,3.2,k*.12,pant);for(const k of [-1,1])ell(x+k*3,y-4,2.6,1.8,0,boot);break;
    case 'stretch':for(const [o,dy] of [[0,-.5],[1,-2.5]]){ell(x+f*(7+o),y+dy,9,3.2,0,pant);ctx.save();ell(x+f*(16+o),y+dy-2.5,2.4,3.6,0,boot);ctx.restore();}break;
    case 'wide':for(const k of [-1,1]){ell(x+k*10,y-2,9,3.2,k*.35,pant);ell(x+k*17,y-3,2.4,3.4,0,boot);}break;
    case 'kneel':ell(x-f*6,y-2,7,3,0,pant);ell(x-f*12,y-1.5,3.2,2.2,0,boot);                        // back leg kneeling on the ground
      ctx.fillStyle=pant;ctx.beginPath();ctx.roundRect(x+f*3-3.2,y-12,6.4,7,3);ctx.fill();ctx.stroke(); // front thigh to the raised knee
      ctx.beginPath();ctx.roundRect(x+f*5-3,y-8,6,8,2.5);ctx.fill();ctx.stroke();ell(x+f*6,y-.8,3.6,2.4,0,boot);break;
    case 'seiza':ell(x-f*2,y-1,4,2,0,boot);ell(x,y-2.5,9,3.8,0,pant);ctx.fillStyle='rgba(0,0,0,.12)';ctx.beginPath();ctx.ellipse(x+f*4,y-2.5,3,2,0,0,7);ctx.fill();break;
    case 'knees':for(const k of [-1,1]){ctx.fillStyle=pant;ctx.beginPath();ctx.roundRect(x+k*4.5+f*3-3.2,y-13,6.4,12,3.2);ctx.fill();ctx.stroke();ell(x+k*4.5+f*4,y-.8,3.4,2.2,0,boot);}break;
    case 'squat':for(const k of [-1,1]){ctx.fillStyle=pant;ctx.beginPath();ctx.roundRect(x+k*5+f*2-3.2,y-11,6.4,10,3.2);ctx.fill();ctx.stroke();ell(x+k*5+f*3,y-.8,3.6,2.3,0,boot);}break;
    case 'side':ell(x-f*7,y-2.5,9,3.4,-f*.15,pant);ell(x-f*15,y-1.5,3.4,2.2,0,boot);ell(x-f*2,y-1,6,2.6,0,pant);break;
    default:for(const k of [-1,1])ell(x+k*7,y-2.5,6.5,3.6,k*.18,pant);for(const k of [-1,1])ell(x+k*2.5,y,3.4,2.4,0,boot);}}
// small effects around a sitting hero (drawn after the body; ly = how far the hero floats)
function drawSitFx(p,S,ly){const x=p.x,y=p.y-ly,t=typeof now==='number'?now:0,f=p.face<0?-1:1;ctx.save();
  try{switch(S.fx){
    case 'sparkle':for(let i=0;i<4;i++){const k=(t*.5+i/4)%1;ctx.fillStyle=`rgba(220,200,255,${.8*(1-k)})`;ctx.beginPath();ctx.arc(x+Math.sin(t+i*2)*9,y-12-k*18,1.1,0,7);ctx.fill();}break;
    case 'sparks':{const hx=x+f*9,hy=y-25;for(let i=0;i<3;i++){const a=t*7+i*2.1;ctx.strokeStyle='rgba(255,240,140,.9)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(hx+Math.cos(a)*5,hy+Math.sin(a)*5);ctx.lineTo(hx+Math.cos(a+.4)*8,hy+Math.sin(a+.4)*7);ctx.stroke();}break;}
    case 'wisps':for(let i=0;i<3;i++){const k=(t*.4+i/3)%1;ctx.fillStyle=`rgba(110,60,150,${.5*(1-k)})`;ctx.beginPath();ctx.ellipse(x+Math.sin(t*1.3+i*2)*12,y-4-k*16,3-k*1.5,4-k*2,0,0,7);ctx.fill();}break;
    case 'clock':{ctx.strokeStyle='rgba(232,208,144,.75)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,y-10,16,6,0,0,7);ctx.stroke();
      for(let i=0;i<12;i++){const a=i/12*Math.PI*2+t*.6;ctx.fillStyle='rgba(232,208,144,.9)';ctx.fillRect(x+Math.cos(a)*16-.6,y-10+Math.sin(a)*6-.6,1.2,1.2);}
      const h=t*1.5;ctx.strokeStyle='rgba(255,240,190,.9)';ctx.beginPath();ctx.moveTo(x,y-10);ctx.lineTo(x+Math.cos(h)*10,y-10+Math.sin(h)*3.6);ctx.stroke();break;}
    case 'runes':for(let i=0;i<3;i++){const a=t*1.2+i*2.09,rx=x+Math.cos(a)*15,ry=y-12+Math.sin(a)*5;ctx.strokeStyle='rgba(122,208,255,.9)';ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(rx-2,ry-2.5);ctx.lineTo(rx+2,ry-2.5);ctx.lineTo(rx,ry+2.5);ctx.closePath();ctx.stroke();}break;
    case 'shield':if(OUTFITS.warden&&OUTFITS.warden[p.cls]&&OUTFITS.warden[p.cls].fam==='fit3'&&!window.FIT3_OFF)break; // (v2.3.716) the Bulwark's new shield is drawn with the body; the Aegis Lord carries none
    {const sx=x-f*15,sy=p.y-3;ctx.fillStyle='#9aa0aa';ctx.strokeStyle='#2a1c14';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(sx-6,sy-18,12,18,3);ctx.fill();ctx.stroke();
      ctx.fillStyle='#e8c25a';ctx.beginPath();ctx.arc(sx,sy-9,2.4,0,7);ctx.fill();break;}
    case 'halo':{const g=ctx.createRadialGradient(x,y-20,2,x,y-20,20);g.addColorStop(0,'rgba(255,250,220,.35)');g.addColorStop(1,'rgba(255,250,220,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y-20,20,0,7);ctx.fill();break;}
    case 'calm':{const k=(Math.sin(t*1.5)+1)/2;ctx.strokeStyle=`rgba(255,200,140,${.25+k*.25})`;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(x,p.y,14+k*3,4.5+k,0,0,7);ctx.stroke();break;}}
    // a master calling's glow
    if(S.master){const k=(Math.sin(t*2)+1)/2,g=ctx.createRadialGradient(x,y-14,3,x,y-14,26);g.addColorStop(0,`rgba(255,231,160,${.18+k*.12})`);g.addColorStop(1,'rgba(255,231,160,0)');
      ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y-14,26,0,7);ctx.fill();}}
  finally{ctx.restore();}}
/* (v2.3.641, user request: "make it clear what each character's sitting style is") the new art's sitting legs are drawn IN FRONT
   of the body as thick limbs (thigh, shin, boot), so the shape of each pose reads at a glance: crossed shins, a leg stretched
   out, knees hugged, kneeling on one knee, sitting on the heels, legs folded to one side. js/hero2.js calls it after the
   torso and before the near arm; the hands (SIT_POSE hands) rest on the knees or lap of the new legs. window.SIT_OLD = true
   shows the old small legs behind the body. */
function drawSitFront(x,y,f,S,pant,boot){const OL='#2a1c14',T=5.2;ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  const limb=(pts,w)=>{w=w||T;ctx.beginPath();ctx.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);
    ctx.strokeStyle=OL;ctx.lineWidth=w+3;ctx.stroke();ctx.strokeStyle=pant;ctx.lineWidth=w;ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,.14)';ctx.lineWidth=w*.35;ctx.beginPath();ctx.moveTo(pts[0],pts[1]-w*.22);for(let i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]-w*.22);ctx.stroke();},
    shoe=(cx,cy,rx,ry,r)=>{ctx.fillStyle=boot;ctx.strokeStyle=OL;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,r||0,0,7);ctx.fill();ctx.stroke();
      ctx.fillStyle='rgba(255,255,255,.18)';ctx.beginPath();ctx.ellipse(cx-rx*.25,cy-ry*.35,rx*.45,ry*.3,r||0,0,7);ctx.fill();};
  switch(S.legs){
    case 'cross': // shins crossed in front, the feet tucked under the opposite knee
      limb([x-f*5,y-5,x-f*11,y-2.5,x+f*5,y+1.5]);shoe(x+f*6.5,y+1.2,3.4,2.3,-f*.2);
      limb([x+f*5,y-5,x+f*11,y-2.5,x-f*5,y+1.5]);shoe(x-f*6.5,y+1.2,3.4,2.3,f*.2);break;
    case 'lotus': // crossed, each foot resting sole-up on the other thigh
      limb([x-f*4,y-4.5,x-f*11,y-2,x+f*3,y-3.5]);limb([x+f*4,y-4.5,x+f*11,y-2,x-f*3,y-3.5]);
      shoe(x+f*4,y-4.2,3,2.1,f*.5);shoe(x-f*4,y-4.2,3,2.1,-f*.5);break;
    case 'stretch': // one leg stretched out toward the way it faces, the other knee up
      limb([x+f*1,y-4,x+f*12,y-1.5,x+f*20,y-1]);shoe(x+f*22,y-3.4,2.4,3.6,f*.25);
      limb([x-f*2,y-4,x+f*7,y-11,x+f*9,y-.5]);shoe(x+f*10.5,y-.6,3.6,2.3,0);break;
    case 'knees': // both knees drawn up in front, hugged
      for(const k of [1,-1]){limb([x+k*3.5,y-3,x+k*3.5+f*4,y-12,x+k*3.5+f*6,y-.5]);shoe(x+k*3.5+f*7.4,y-.4,3.6,2.3,0);}break;
    case 'squat': // a low crouch on both feet, knees wide and high
      for(const k of [1,-1]){limb([x+k*4,y-4,x+k*9,y-12,x+k*7.5,y-.5]);shoe(x+k*8.3,y-.3,3.7,2.3,0);}break;
    case 'seiza': // kneeling, sitting back on the heels: a neat lap, the soles showing behind
      shoe(x-f*9,y-1.2,2.2,3.2,-f*.2);shoe(x-f*5.5,y-.4,2.2,3.2,-f*.2);
      limb([x-f*4,y-4,x+f*7,y-2.2],7);limb([x-f*1,y-2.6,x+f*8.5,y-.6],7);break;
    case 'wide': // legs set wide, knees up and out, a big settled sit
      for(const k of [-1,1]){limb([x+k*5,y-4,x+k*13,y-9,x+k*16,y]);shoe(x+k*17.5,y+.1,3.8,2.4,0);}break;
    case 'kneel': // down on one knee, the other knee up in front
      limb([x-f*1,y-4,x-f*4,y-.5,x-f*13,y-.5]);shoe(x-f*15,y-2.2,2.2,3.4,-f*.3);
      limb([x+f*2,y-5,x+f*9,y-12,x+f*10,y-.5]);shoe(x+f*11.6,y-.4,3.7,2.3,0);break;
    case 'side': // both legs folded round to the back side, leaning on the near hand
      limb([x+f*2,y-4.5,x-f*7,y-2,x-f*14,y-1.5]);shoe(x-f*16,y-2.4,2.3,3,-f*.4);
      limb([x+f*3,y-2,x-f*4,y+1.2,x-f*10,y+1.6]);shoe(x-f*12,y+1.2,3.2,2.1,0);break;
    default:limb([x-f*5,y-5,x-f*11,y-2.5,x+f*5,y+1.5]);limb([x+f*5,y-5,x+f*11,y-2.5,x-f*5,y+1.5]);}
  ctx.restore();}
// the hands for the new legs: on the knees, the lap or the ground, [near hand, far hand] as [dx from x (facing), dy from the belt line]
const SIT_HANDS2={cross:[[9,0],[-9,0]],lotus:[[3,-1],[-3,-1]],stretch:[[6,-6],[-12,2]],knees:[[7,-9],[2,-8.5]],squat:[[6,2],[-4,2]],
  seiza:[[6,-2],[1,-1]],wide:[[12,-5],[-12,-5]],kneel:[[9,-7],[-3,-2]],side:[[9,3],[-4,-2]]};

"use strict";
/* ================= every calling rides its own way, with a leg down each side (v2.3.513, user request) =================
   ridePoseOf(cls) gives the seat on a mount: lean (+ forward), hop (raise or lower the seat, px) and hands ([front dx,dy],
   [back dx,dy] from x and the belt line, like js/sitpose.js), plus wave (the back hand waves) for the novice.
     Novice     reins in one hand, waving with the other, happy to be up there
     Warden     sits tall and a little back, reins in front, the other fist on the hip
     Arcanist   upright and calm, the free hand lifted with a little spark of magic dancing over it
     Ranger     a jockey's crouch, leaning well forward, both hands low on the reins
     Cleric     straight-backed, reins in one hand, the other raised in a blessing, a soft halo over the head
     Shade      low and flat along the neck, both hands far forward, like a rider in a hurry
     Forgehand  sits back easy, reins in one hand, the other up at the shoulder (a hammer over it on a work day)
   The legs: on the 3D mounts (js/mount3d.js) the rider's legs are drawn with the mount, the near one down the near flank
   over the saddle blanket to the stirrup and the far one behind the body, so one leg goes down each side. */
const RIDE_POSE={
  novice:{lean:.04,hands:[[10,1.5],[-13,-16]],wave:1},
  warden:{lean:-.1,hands:[[10,1],[-12,1.5]]},
  arcanist:{lean:0,hands:[[10,1.5],[-13,-9]],fx:'spark'},
  ranger:{lean:.22,hop:-1.5,hands:[[13,4],[11,5]]},
  cleric:{lean:-.03,hands:[[10,1.5],[-12,-13]],fx:'halo'},
  shade:{lean:.3,hop:-2.5,hands:[[14,6],[12,7]]},
  forgehand:{lean:-.1,hands:[[10,1.5],[-10,-13]]}};
function ridePoseOf(cls){const fam=typeof baseOf==='function'?baseOf(cls):'novice';const R=RIDE_POSE[fam]||RIDE_POSE.novice;
  if(!R.wave)return R;const w=Math.sin(now*7)*2.2;return {...R,hands:[R.hands[0],[R.hands[1][0]+w*.4,R.hands[1][1]+Math.abs(w)*.5]]};}
// the little touches: the arcanist's spark over the lifted hand, the cleric's halo (x, y = the hero's feet on the seat)
function drawRideFx(p,R){if(!R||!R.fx)return;const f=p.face<0?-1:1,x=p.x,y=p.y;
  if(R.fx==='spark'){const hx=x-f*(typeof D8V!=='undefined'&&D8V&&D8V.side?10.4:13),hy=y-30+Math.sin(now*3)*1.5;for(let i=0;i<3;i++){const a=now*4+i*2.1,px=hx+Math.cos(a)*3.5,py=hy-3+Math.sin(a)*2;ctx.fillStyle=i?'rgba(200,170,255,.8)':'rgba(255,255,255,.95)';ctx.beginPath();ctx.moveTo(px,py-2.4);ctx.lineTo(px+.8,py);ctx.lineTo(px,py+2.4);ctx.lineTo(px-.8,py);ctx.closePath();ctx.fill();}
    const g=ctx.createRadialGradient(hx,hy-3,0,hx,hy-3,8);g.addColorStop(0,'rgba(190,160,255,.55)');g.addColorStop(1,'rgba(190,160,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(hx,hy-3,8,0,7);ctx.fill();}
  if(R.fx==='halo'){const hy=y-54+Math.sin(now*1.8)*1;ctx.strokeStyle='rgba(255,226,140,.85)';ctx.lineWidth=1.8;ctx.beginPath();ctx.ellipse(x,hy,9,2.6,0,0,7);ctx.stroke();ctx.strokeStyle='rgba(255,246,210,.5)';ctx.lineWidth=4;ctx.globalAlpha=.35;ctx.stroke();ctx.globalAlpha=1;}}

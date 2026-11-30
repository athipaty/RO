"use strict";
/* ================= (v1.99.2) wading: walk into any water, slowly =================
   Ponds, lakes and rivers can be walked into (never lava). Wading is slower, the water rises up the legs the further
   in you go (a shallow edge, deeper in the middle: the water itself is drawn lighter at the shore and darker in the
   middle by renderZone), and ripples ring whoever is in it. Monsters run by the server keep to dry land. */
const WADE_SLOW=.55;
function wadeOK(){return !!(Z&&Z.t)&&!((THEMES[Z.D.theme]||{}).lava);}
function wadeAt(x,y){if(!wadeOK())return 0;const tx=Math.floor(x/TILE),ty=Math.floor(y/TILE),W=Z.w;
  if(tx<0||ty<0||tx>=W||ty>=Z.h||Z.t[ty*W+tx]!==3)return 0;
  // deeper away from the shore: 1 = at the edge, 2 = a tile in, 3 = further
  let d=3;for(let r=1;r<=2&&d===3;r++)for(let dy=-r;dy<=r&&d===3;dy++)for(let dx=-r;dx<=r;dx++){const X=tx+dx,Y=ty+dy;if(X<0||Y<0||X>=W||Y>=Z.h)continue;if(Z.t[Y*W+X]!==3){d=r;break;}}
  return d;}
{const _bt=blockedT;blockedT=function(x,y){if(x>=0&&y>=0&&x<Z.w&&y<Z.h&&Z.t[y*Z.w+x]===3&&wadeOK())return false;return _bt.apply(this,arguments);};}
{const _me=moveEnt;moveEnt=function(e,dx,dy,r){if(e&&wadeAt(e.x,e.y)){dx*=WADE_SLOW;dy*=WADE_SLOW;}return _me.call(this,e,dx,dy,r);};}
/* characters standing in water: sunk a little (deeper further in), cut off at the water line, a ripple round them */
{const _at=at;at=function(x,y,fn){if(!window.LV_IP)return _at.apply(this,arguments);const d=wadeAt(x,y);if(!d)return _at.apply(this,arguments);
  const s=proj(x,y),sink=[0,4,7,10][d];ctx.save();
  ctx.beginPath();ctx.rect(s.x-300,s.y-1e4,600,1e4+1);ctx.clip();ctx.translate(0,sink);
  try{_at.apply(this,arguments);}finally{ctx.restore();}
  const w=12+Math.sin(now*4+x*.1)*1.5;ctx.save();ctx.fillStyle=(THEMES[Z.D.theme]||{}).water||'#3f7fb8';ctx.globalAlpha=.55;
  ctx.beginPath();ctx.ellipse(s.x,s.y,w,w*.42,0,0,7);ctx.fill();ctx.globalAlpha=1;
  ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(s.x,s.y,w+2,(w+2)*.42,0,0,7);ctx.stroke();
  const t=(now*.8+x*.01)%1;ctx.strokeStyle=`rgba(255,255,255,${.4*(1-t)})`;ctx.beginPath();ctx.ellipse(s.x,s.y,w+3+t*10,(w+3+t*10)*.42,0,0,7);ctx.stroke();ctx.restore();};}

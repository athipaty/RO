"use strict";
/* ================= monsters that really hit (v2.3.557, user request: "walking and hitting should look real") =================
   Monster attacks used to be a 6-pixel nudge sideways: the hit landed with almost no movement. Now every monster
   (bosses keep their own 3D attack moves, js/boss3d.js) attacks with its whole body, aimed at whoever it hits:
     wind-up   just before each hit it draws back and crouches (it knows when its next swing is due)
     strike    it throws itself at the target, leaning in head first, stretched with the speed
     impact    a white-gold hit arc and sparks where it connects, and a short hold
     recover   it eases back to where it stood, with a little settle
   Three ways of hitting, by the kind of monster:
     pounce    beasts, bugs, slimes, plants: a short hop forward and a bite or butt
     slam      golems, skeletons and the big ones: rise up, then come down hard with a squash and a puff of dust
     swoop     flyers and ghosts: dive down and forward, then float back up
   Ranged monsters (archers, spitters) rock back as they shoot instead.
   Picture only: when the hit lands and how much it does are unchanged. */
const MSK={on:true,dust:[]};
const msEase=k=>1-Math.pow(1-k,3);
function msKind(d){if(d.range)return 'shoot';if(typeof mlFlies==='function'&&mlFlies(d))return 'swoop';
  if(d.shape==='golem'||d.shape==='skeleton'||(d.size||12)>=22)return 'slam';return 'pounce';}
// who it is hitting, in screen terms: you, another player, or straight ahead
function msAim(m){const d=m.d,reach=(d.range||0)+(d.size||12)+60,me=proj(m.x,m.y);let best=null,bd=1e9;
  if(P&&!P.dead){const dd=Math.hypot(P.x-m.x,P.y-m.y);if(dd<reach){best={x:P.x,y:P.y};bd=dd;}}
  if(typeof NET!=='undefined'&&NET.others)for(const o of NET.others.values()){if(o.z!==zoneId)continue;const dd=Math.hypot(o.rx-m.x,o.ry-m.y);if(dd<reach&&dd<bd){bd=dd;best={x:o.rx,y:o.ry};}}
  if(!best)return {x:m.face>0?1:-1,y:0};const q=proj(best.x,best.y),dx=q.x-me.x,dy=q.y-me.y,n=Math.hypot(dx,dy)||1;return {x:dx/n,y:dy/n};}
// the attack's pose now: forward reach (0-1, negative = drawn back), lift, squash and lean
function msPose(m){const d=m.d,t=now,K=msKind(d),iv=d.atkIv||1.6,out=null;
  const u=m.lunge?t-m.lunge:99;
  if(u>=0&&u<.46){let f,lift=0,sq=0,lean;
    if(u<.08){const k=msEase(u/.08);f=k;sq=k;}
    else if(u<.15){f=1;sq=1-(u-.08)/.07*.4;}
    else{const k=(u-.15)/.31;f=(1-msEase(k))+Math.sin(k*Math.PI)*-.08;sq=(1-k)*.6;}
    lean=f;
    if(K==='pounce')lift=Math.sin(Math.min(1,u/.1)*Math.PI)*.35*(u<.1?1:0);
    if(K==='swoop')lift=-Math.sin(Math.min(1,u/.15)*Math.PI*.5)*(u<.15?1:Math.max(0,1-(u-.15)/.31))*.6;
    if(K==='shoot'){f=-f*.35;lean=f;sq*=.4;}
    return {f,lift,sq,lean,u,K,hit:u>=.06&&u<.2};}
  // the wind-up: the next swing is due one interval after the last one, while it stands at you
  if(!m.moving&&m.state==='chase'&&!m.dying&&m.lunge){const due=m.lunge+iv,w=due-t;
    if(w>0&&w<.3&&t-m.lunge<iv+.4){const k=1-w/.3,e=k*k;return {f:-e*(K==='shoot'?.15:.3),lift:K==='slam'?e*.15:0,sq:-e,lean:-e*.6,u:-w,K,hit:false};}}
  return out;}
if(typeof drawMob==='function'){const _dmMS=drawMob;drawMob=function(m){
  if(!MSK.on||!m||!m.d||m.d.boss||m.dead||window.ML_OFF)return _dmMS.apply(this,arguments);
  let p;try{p=msPose(m);}catch(e){p=null;}if(!p)return _dmMS.apply(this,arguments);
  const d=m.d,s=d.size||12,a=msAim(m),R=Math.max(6,Math.min(26,s*(p.K==='slam'?.6:.95))),x=m.x,y=m.y,side=a.x>=0?1:-1;
  const dx=a.x*R*p.f,dy=a.y*R*p.f*.6-p.lift*s;
  // a slam rises tall before it comes down; everything else stretches along the way it goes
  let sx=1,sy=1;if(p.K==='slam'){if(p.sq<0){sy=1-p.sq*.12;sx=1+p.sq*.05;}else{sy=1-p.sq*.16;sx=1+p.sq*.14;}}
  else{if(p.sq<0){sy=1+p.sq*.1;sx=1-p.sq*.07;}else{sx=1+p.sq*.12;sy=1-p.sq*.08;}}
  const rot=side*(p.K==='slam'?.16:p.K==='swoop'?.22:.14)*p.lean;
  ctx.save();ctx.translate(x+dx,y+dy);ctx.rotate(rot);ctx.scale(sx,sy);ctx.translate(-x,-y);
  try{return _dmMS.apply(this,arguments);}
  finally{ctx.restore();
    // the hit arc and sparks where it connects
    if(p.hit&&p.K!=='shoot')try{const k=(p.u-.06)/.14,hx=x+a.x*(R+s*.9),hy=y+a.y*(R+s*.9)*.6-s*(p.K==='swoop'?.5:.7),r=s*.55+6;
      ctx.save();ctx.globalAlpha=Math.max(0,1-k);ctx.translate(hx,hy);ctx.rotate(Math.atan2(a.y*.6,a.x));ctx.lineCap='round';
      ctx.strokeStyle='rgba(255,250,225,.95)';ctx.lineWidth=3.2-k*2;ctx.beginPath();ctx.arc(-r*.4,0,r*(.6+k*.5),-1.1,1.1);ctx.stroke();
      ctx.strokeStyle='rgba(255,200,90,.85)';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(-r*.4,0,r*(.75+k*.6),-.9,.9);ctx.stroke();
      ctx.fillStyle='rgba(255,240,190,.95)';for(let i=0;i<4;i++){const an=-.9+i*.6,dd=r*(.5+k*1.1);ctx.beginPath();ctx.arc(Math.cos(an)*dd,Math.sin(an)*dd,1.6*(1-k)+.4,0,7);ctx.fill();}
      ctx.restore();
      // a slam throws up dust once
      if(p.K==='slam'&&m._msd!==m.lunge){m._msd=m.lunge;MSK.dust.push({x:m.x+(a.x>0?1:-1)*s*.4,y:m.y,t0:now,s});}}catch(e){}}};}
// keep the old sideways nudge out of the way (render.js) while this runs
window.MS_ON=true;
if(typeof drawGround==='function'){const _dgMS=drawGround;drawGround=function(){const r=_dgMS.apply(this,arguments);try{if(Z&&MSK.dust.length){
    for(const p of MSK.dust){const a=(now-p.t0)/.55;if(a<0||a>=1)continue;const q=proj(p.x,p.y);
      for(const sd of [-1,1]){ctx.fillStyle=`rgba(200,185,155,${(.45*(1-a)).toFixed(3)})`;ctx.beginPath();ctx.ellipse(q.x+sd*(p.s*.4+a*p.s*1.1),q.y-a*5,p.s*(.35+a*.5),p.s*(.18+a*.22),0,0,7);ctx.fill();}}
    MSK.dust=MSK.dust.filter(p=>now-p.t0<.6);}}catch(e){}return r;};}

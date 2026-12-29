"use strict";
/* ================= the second jobs and masters of the Arcanist and Ranger families drawn anew (v2.3.776, owner request: finish all of
   them, then release together) =================
   On the shared body of js/heroart2.js, with the helpers of js/heroart3.js:
     Stormcaller   blue coat, gold bolt shoulders, a white scarf in the wind, lightning on the hem
     Hexweaver     a ragged violet skirt, thorn legs off one shoulder, ribbons that end in needles
     Tempest Sage  white coat and cape, crescent wind blades on the shoulders, a storm eye
     Voidcaller    a night cape full of stars, floating shards, a black hole on the chest
     Sharpshooter  teal coat with gold edges, an arrowhead shoulder guard, a red sash
     Falconer      a cape and a shoulder of feathers, the heavy glove, a sky-blue sash
     Deadeye       black and gold blade shoulders, three gold-edged tails, a small turning sight
     Skywarden     folded white wings tipped in blue, gold wing plates, a sky sash
   Colours are the fields of FIT3, so the dyes work. No head gear. Looks only. */
const HB_LIT=[[0,1],[.45,2],[1,3]],HB_DK=[[0,2],[1,4]];
// a front collar under the chin, d deep; G: its edge
function hbCollar(v,R,G,d=8){const {x,by,m}=v;ha([[x-7.2,by-15],[x-7.8,by-d-2,x+m,by-d],[x+7.8,by-d-2,x+7.2,by-15]],R,[x-6,by-15,x+6,by-d],.7,HB_LIT);if(G)haL([[x-6.7,by-12.2],[x-4.6,by-d-1.6,x+m,by-d-1.1],[x+4.6,by-d-1.6,x+6.7,by-12.2]],G[1],1.1);}
// an open coat: two lapels over R2
function hbLapels(v,R,R2,G,w=4.4){const {x,by,m}=v;hbIn(v,()=>{ha([[x+m-w,by-15],[x+m+w,by-15],[x+m+1.2,by+1],[x+m-1.2,by+1]],R2,[x+m-4,by-12,x+m+4,by-2],0,HB_LIT);for(const k of [-1,1]){haL([[x+m+k*(w+.2),by-15],[x+m+k*1.4,by+1]],G[4],2);haL([[x+m+k*(w+.2),by-15],[x+m+k*1.4,by+1]],G[1],1.1);}});}
// coat tails open in front
function hbTailsLow(v,R,G,l=7,w=9,n=0){const {x,by,sway}=v,b=v.bk?0:-v.fb*v.blow*.4,e=v.sit?-3.6:0;for(const k of [v.sf,-v.sf]){const P=[[x+k*1.2,by-1.4],[x+k*6.2,by-1.4],[x+k*(w-.6)+b*.3,by+l*.4,x+k*w+b+sway*.5,by+l+e],[x+k*(w*.7)+b*.9+sway*.45,by+l+(n?-1.8:.9)+e],[x+k*(w*.42)+b*.8+sway*.4,by+l+(n?.6:-1.2)+e],[x+k*2+b*.4,by+l*.45]];ha(P,R,[x-w,by,x+w,by+3],.75,[[0,1],[.4,2],[1,4]]);if(G)haL([[P[2][2],P[2][3]-1],[P[3][0],P[3][1]-1.1],[P[4][0]+k*.4,P[4][1]-1.2]],G[1],1.1);}}
// one feather from (a,b) along angle t
function hbFea(a,b,t,l,w,R,T){const c=Math.cos(t),s=Math.sin(t),p=(u,q)=>[a+c*u-s*q,b+s*u+c*q];ha([p(0,-w*.5),[...p(l*.5,-w*1.2),...p(l,0)],[...p(l*.5,w*1.2),...p(0,w*.5)]],R,[...p(0,-w),...p(0,w)],.6,HB_LIT);if(T){ha([p(l*.62,-w*.72),[...p(l*.86,-w*.5),...p(l,0)],[...p(l*.86,w*.5),...p(l*.62,w*.72)]],T,[...p(l*.6,0),...p(l,0)],.45,[[0,1],[1,2]]);}if(!HA.flat)haL([p(l*.1,0),p(l*.8,0)],R[3],.5);}
function hbStarDot(R,x,y,r){haL([[x-r,y],[x+r,y]],R[1],.85);haL([[x,y-r*1.25],[x,y+r*1.25]],R[1],.85);}
// a sash with one long end flying behind
function hbSash(v,R,G,l=13){const {x,by,q,m}=v;ha([[x-q-.9,by-2.6],[x,by-1,x+q+.9,by-2.6],[x+q+1.2,by+.6],[x,by+2.2,x-q-1.2,by+.6]],R,[x-q,by-2,x+q,by+2],.7,[[0,1],[.4,2],[1,4]]);haL([[x-q,by-.9],[x+m,by+.8,x+q,by-.9]],R[3],.7);if(!v.bk&&G)hbDot(G,x+m,by-.1,1.9);}
const hbSashTail=(v,R,l=13,w=3.6)=>hbTails({...v,sf:v.bk?-v.sf:v.sf},R,4.6,v.sit?-2.4:-.2,l,w);
const hbBolt=(x,y,s,R,z=1)=>ha([[x+1.1*s*z,y-3.6*z],[x-2*s*z,y+.5*z],[x-.2*s*z,y+.5*z],[x-1.2*s*z,y+3.8*z],[x+2.1*s*z,y-.8*z],[x+.3*s*z,y-.8*z]],R,[x-2,y-3,x+2,y+3],.55,[[0,0],[.5,1],[1,2]]);
function hbShard(x,y,r,R,t){const w=r*.52;ha([[x,y-r],[x+w,y-r*.1],[x,y+r],[x-w,y-r*.1]],R,[x-w,y-r,x+w,y+r],.6,[[0,0],[.35,1],[1,3]]);if(!HA.flat)haL([[x,y-r*.8],[x,y+r*.7]],R[3],.5);}
const hbHalfPad=(R,G)=>(v,k,sx,sy)=>{hbQ(sx,sy,k,R,[[-3,1.6],[-2.8,-3.4,1.6,-3.8],[5.8,-3,6.4,3],[2,3.6,-3,1.6]],HB_LIT);if(G)hbq(sx,sy,k,[[-2.2,1.2],[2,2.7,5.7,2.3]],G[1],.9);};
Object.assign(HBJ,{
  stormcaller:{sit:'cross',R:['c','c2','lin','gold','gem','lea','pant','boot'],arm:R=>({up:R.c2,lo:R.c2,brace:R.lea,lace:R.gold,glove:R.lea}),
    back(v){if(!v.bk)hbTails(v,v.R.lin,6,-11.6,19,4.4);},rear(v){const {x,by,R}=v;hbBolt(x,by-7,1,R.gold,1.2);hbTails({...v,sf:-v.sf},R.lin,2,-11.4,19,4.4);},
    low(v){const {R}=v;hbSkirt(v,R.c2,6,9.4,v.sit?4.6:7.6,6,{cut:-2});hbSkirt(v,R.c,6,8.8,v.sit?3.6:6,6,{cut:-2,hem:R.gold,w:1.2,up:.9});},
    body(v){const {x,by,m,R}=v;hbTorso(v,R.c);if(v.bk)return;hbLapels(v,R.c,R.c2,R.gold,5.4);hbBolt(x+m*.9,by-5.2,v.sf,R.gold);},belt(v){hbBelt(v,v.R.lea,v.R.gold);},
    pad(v,k,sx,sy){const {R}=v,o=k;hbQ(sx,sy,o,R.gold,[[-1,-1],[5,-2.4],[8,-7.4],[9,-4],[14.6,-8.4],[10.4,.6],[7.6,.2],[5,3.6]],[[0,0],[.35,1],[1,3]]);hbQ(sx,sy,o,R.c2,[[-3.6,2],[-3.2,-3.8,1.8,-4.2],[6.4,-3.2,7.4,3],[3,3.8,-3.6,2]],HB_LIT);hbq(sx,sy,o,[[-2.8,1.5],[2.6,2.9,6.7,2.3]],R.gold[1],.9);},
    neck(v){hbScarf(v,v.R.lin,.8);if(Math.sin(now*3.1)>.2){const {x,by,sf,R}=v;haL([[x+sf*15,by-26],[x+sf*17.4,by-24],[x+sf*15.6,by-22.6],[x+sf*18,by-20]],R.gem[1],1);}}},
  hexweaver:{sit:'side',robe:1,R:['c','c2','blk','blk2','em','bone','lea','pant','boot'],arm:R=>({up:R.blk2,lo:R.blk2,brace:R.blk,lace:R.em,glove:R.blk}),
    legs(v){const {x,by,R}=v,s=-v.sf;for(const [a,b,c,d,w] of [[10,-13,15,-22,18.6],[11,-10,20,-16,24],[11,-7,21,-8,25]]){const e=Math.sin(now*2+a+b)*.5,X=x+s*w,Y=by+d-(d<-20?3:d<-12?2:0)+e;ha([[x+s*4,by+b+1],[x+s*(c-4),by+d+1.6],[X,Y],[x+s*(c-1),by+d+4.4],[x+s*5,by+b+4.4]],R.blk2,[x,by+d,x,by+b+4],.7,HB_LIT);hbDot(R.em,X,Y,.95);}},
    back(v){if(v.bk)return;const {x,by,R}=v;this.legs(v);this.rib(v);},rib(v){const {x,by,R}=v,s=v.bk?v.sf:-v.sf,t=now*(v.walk?6:2.2);for(const i of [1,0]){const e=Math.sin(t+i*1.4)*1.6,X=x+s*(19.5+(v.walk?3:0)-i*3),Y=by+2.6+i*4+e;ha([[x+s*3,by-6+i*2],[x+s*10,by-7+i*3+e,X,Y-1.8],[X-s*.6,Y+1.4],[x+s*10,by-2+i*3+e,x+s*3,by-2+i*2]],R.c,[x,by-6,x+s*18,by+4],.65,i?HB_DK:HB_LIT);ha([[X-s*.4,Y-1.6],[X+s*6.6,Y+3.4],[X-s*1.2,Y+1.6]],R.bone,[X,Y,X+s*6,Y+3],.55,[[0,1],[1,2]]);hbDot(R.em,X+s*.2,Y,.8);}},
    rear(v){const {x,by,R}=v;for(let i=0;i<3;i++){const r=2+i*2;haL([[x-r,by-7-r*.5],[x,by-7-r],[x+r,by-7-r*.5],[x+r*.8,by-7+r*.6],[x,by-7+r],[x-r*.8,by-7+r*.6],[x-r,by-7-r*.5]],R.em[2],.8);}this.legs(v);this.rib(v);},
    low(v){const {R}=v;hbSkirt(v,R.c2,6,12,v.sit?5:9.2,8,{cut:-2.4});hbSkirt(v,R.c,6,10.4,v.sit?4:7,8,{cut:-2.4,hem:R.em,hi:2,w:1,up:.9});},
    body(v){const {x,by,m,R}=v;hbTorso(v,R.blk2);if(v.bk)return;hbIn(v,()=>{for(const k of [-1,1])ha([[x+k*9,by-15],[x+m+k*3.8,by-15],[x+m+k*1.8,by+1],[x+k*9,by+1]],R.c,[x-8,by-12,x+8,by-2],.65,HB_LIT);for(const d of [-5.4,-3,-.8]){haL([[x+m-2.2,by+d-1],[x+m+2.2,by+d]],R.em[2],.8);haL([[x+m+2.2,by+d-1],[x+m-2.2,by+d]],R.em[2],.8);}});},
    belt(v){const {x,by,m,R}=v;hbBelt(v,R.blk,null);if(v.bk||v.sit)return;const a=x+m,b=by+1.4;ha([[a-2,b-1.6],[a,b-3,a+2,b-1.6],[a+1.6,b+.8],[a+.7,b+2.4],[a-.7,b+2.4],[a-1.6,b+.8]],R.bone,[a-2,b-2,a+2,b+2],.55,[[0,1],[1,2]]);for(const k of [-1,1]){ctx.beginPath();ctx.arc(a+k*.75,b-.3,.45,0,7);ctx.fillStyle=R.blk[4];ctx.fill();}},
    pad(v,k,sx,sy){const {R}=v,o=k;hbQ(sx,sy,o,R.c2,[[-3,2.4],[5,3,8.4,7.4],[4.6,5.4],[3.4,8.4],[1,5],[-1.6,6.6]],HB_DK);hbQ(sx,sy,o,R.c,[[-3.4,1.6],[-3,-3.8,1.6,-4],[6,-3.4,8,3.4],[4.8,2.8],[3.6,5],[1.4,2.6],[-1,4]],HB_LIT);hbq(sx,sy,o,[[-1,3],[1.4,1.6],[3.5,3.8],[4.8,1.8],[7.2,2.4]],R.em[2],.9);},
    neck(v){const {x,by,m,R}=v;for(const k of [-1,1])ha([[x+m*.5,by-7.2],[x+k*5,by-8],[x+k*8,by-7.4],[x+k*8.2,by-10.6],[x+k*11.4,by-11.6],[x+k*8.8,by-13.4],[x+k*9.4,by-16.4],[x+k*5,by-14.4]],R.blk2,[x-8,by-15,x+8,by-8],.7,HB_LIT);ha([[x+m*.8,by-9],[x+m*.8+1.5,by-7],[x+m*.8,by-4.8],[x+m*.8-1.5,by-7]],R.em,[x+m-1.5,by-9,x+m+1.5,by-5],.55,[[0,0],[.5,1],[1,3]]);}},
  tempestsage:{sit:'lotus',robe:1,R:['c','c2','c3','gold','gem','gem2','lea','pant','boot'],arm:R=>({up:R.c2,lo:R.c2,brace:R.gold,lace:R.c,glove:R.gold}),
    cape(v){hbCape(v,v.R.c,14.4,6,[[1,2],[.7,-1.8],[.36,1.4],[0,-1.4],[-.36,1.4],[-.7,-1.8],[-1,2]],{lin:v.R.c2,trim:v.R.gold,st:[[0,1],[.5,2],[1,3]]});},back(v){if(!v.bk)this.cape(v);},rear(v){this.cape(v);this.eye(v.x,v.by-5.6,3.4,v.R);},
    eye(a,b,r,R){ctx.beginPath();ctx.arc(a,b,r,0,7);ctx.fillStyle=R.gold[2];ctx.fill();ctx.strokeStyle=R.gold[5];ctx.lineWidth=.6;ctx.stroke();ctx.beginPath();ctx.arc(a,b,r*.72,0,7);ctx.fillStyle=R.gem[2];ctx.fill();const t=now*2.4;for(const d of [0,Math.PI]){ctx.beginPath();ctx.arc(a,b,r*.5,t+d,t+d+2);ctx.strokeStyle=R.gem2[0];ctx.lineWidth=.8;ctx.stroke();}ctx.beginPath();ctx.arc(a,b,r*.2,0,7);ctx.fillStyle=R.gem[4];ctx.fill();},
    low(v){const {R}=v;hbSkirt(v,R.c2,6,9.4,v.sit?5:8.4,5,{hem:R.gold,w:1.1});hbTailsLow(v,R.c,R.gold,v.sit?5:7,9.4,1);},
    body(v){const {x,by,m,R}=v;hbTorso(v,R.c);if(v.bk)return;hbLapels(v,R.c,R.c2,R.gold,5);this.eye(x+m*.9,by-5.4,3.1,R);},belt(v){hbBelt(v,v.R.lea,v.R.gold,1);},
    pad(v,k,sx,sy){const {R}=v,o=k,e=Math.sin(now*2)*.4;hbQ(sx,sy,o,R.gem,[[4,1],[11,.6,11.4,-14+e],[17.4,-2,8,5]],[[0,0],[.4,1],[1,3]]);hbq(sx,sy,o,[[8,2],[12.6,-1.4,12.2,-9+e]],R.gem2[0],.9);hbQ(sx,sy,o,R.gold,[[-1,3],[6,5.6,13.4,-.4],[11,7.4,2,7]],[[0,0],[.4,1],[1,3]]);hbQ(sx,sy,o,R.c,[[-4,2.4],[-3.4,-4,2,-4.4],[7,-3.6,8.2,3.4],[3,4.2,-4,2.4]],[[0,0],[.4,1],[1,3]]);hbq(sx,sy,o,[[-3.2,1.8],[2.8,3.3,7.4,2.6]],R.gold[1],1);},
    neck(v){hbCollar(v,v.R.c2,v.R.gold,8.6);}},
  voidcaller:{sit:'lotus',robe:1,R:['c','c2','c3','em','em2','teal','sil','lea','pant','boot'],arm:R=>({up:R.c,lo:R.c,brace:R.sil,lace:R.em,glove:R.sil}),
    cape(v){const H=hbCape(v,v.R.c2,15,6.2,[[1,2],[.7,-1.8],[.4,1.6],[.1,-1.6],[-.2,2],[-.6,-1.8],[-1,2]],{lin:v.R.em,st:[[0,1],[.5,2],[1,3]]}),{x,by,R}=v;haL(H,R.em[2],.9);if(v.bk)for(const [a,b,r] of [[-6,-3,1],[4,-6,1.3],[7,1,1],[-2,2,1.4],[-9,3,.9],[1,-1,.8]])hbStarDot(b<-2?R.teal:R.em2,x+a+v.sway*.4,by+b,r);},
    shards(v){const {x,by,R}=v;for(const [a,b,r] of [[-19,-20,5],[-22,-10.6,3.4],[18.6,-21,4.2],[21.6,-12,3.2]]){hbShard(x+a,by+b+Math.sin(now*1.8+a)*1.2,r,R.em);}},
    back(v){this.shards(v);if(!v.bk)this.cape(v);},under(v){this.shards(v);},rear(v){this.cape(v);},
    low(v){const {R}=v;hbSkirt(v,R.c,6,9.4,v.sit?5:8.2,6,{cut:-2.2,hem:R.em,hi:2,w:1,up:.9});},
    body(v){const {x,by,m,R}=v;hbTorso(v,R.c);if(v.bk)return;hbLapels(v,R.c,R.c3,R.sil,5);const a=x+m*.9,b=by-5.4;ctx.beginPath();ctx.arc(a,b,2.7,0,7);ctx.fillStyle=R.c3[5];ctx.fill();ctx.strokeStyle=R.em[1];ctx.lineWidth=1.1;ctx.stroke();ctx.beginPath();ctx.ellipse(a,b,4.6,1.4,-.35+Math.sin(now)*.08,0,7);ctx.strokeStyle=R.em2[1];ctx.lineWidth=.8;ctx.stroke();},
    belt(v){const {x,by,m,R}=v;hbBelt(v,R.lea,null);if(!v.bk)hbShard(x+m,by+.6,2.8,R.sil);},
    pad(v,k,sx,sy){const {R}=v,o=k;hbQ(sx,sy,o,R.c2,[[-2,3],[6,3,9.4,7.6],[4,7,-1,5.4]],HB_LIT);hbQ(sx,sy,o,R.c,[[-4,2.2],[-3.4,-4.2,2,-4.6],[6.6,-5,11.4,-9],[11.4,-1,8.4,3.2],[3,4,-4,2.2]],HB_LIT);hbq(sx,sy,o,[[-3.2,1.6],[3,3.1,7.8,2.3],[10.4,-1.4,10.8,-6.6]],R.sil[1],1);hbDot(R.em,sx+o*2.6,sy-1,1.2);},
    neck(v){hbCollar(v,v.R.c,v.R.sil,8.8);}},
  sharpshooter:{sit:'kneel',R:['c','c2','gold','red','lin','lea','fl','pant','boot'],arm:R=>({up:R.c,lo:R.lin,brace:R.lea,lace:R.gold,glove:R.lea}),
    back(v){if(v.bk)return;HBJ.ranger.quiver(v);hbSashTail(v,v.R.red);},rear(v){hbSashTail(v,v.R.red);haL([[v.x,v.by-13],[v.x,v.by-2]],v.R.gold[2],1);HBJ.ranger.quiver(v);},
    low(v){const {R}=v;hbTailsLow(v,R.c,R.gold,v.sit?4.6:7.6,8.8);},body(v){const {x,by,m,R}=v,s=-v.sf;hbTorso(v,R.c);if(v.bk)return;hbLapels(v,R.c,R.lin,R.gold,4.6);hbIn(v,()=>{haL([[x+s*8,by-13],[x-s*6,by-1.6]],R.lea[5],3);haL([[x+s*8,by-13],[x-s*6,by-1.6]],R.lea[2],1.9);});},belt(v){hbSash(v,v.R.red,v.R.gold);},
    pad(v,k,sx,sy){const {R}=v,o=k;if(k!==v.sf){hbHalfPad(R.c,R.gold)(v,k,sx,sy);return;}hbQ(sx,sy,o,R.gold,[[-3,3],[4,4.4,8.6,8.4],[7.4,4.6],[14.4,-5.6],[3,-5.4],[-3.6,-2.4]],[[0,0],[.4,1],[1,3]]);hbQ(sx,sy,o,R.c,[[-3,1.4],[4,2.6,6.6,3.6],[11.8,-4.2],[3,-4.2],[-3,-1.8]],HB_LIT);hbq(sx,sy,o,[[-1.4,-.6],[4.4,-.8],[9.4,-3]],R.gold[1],.9);},
    neck(v){hbCollar(v,v.R.c2,v.R.gold,8.6);}},
  falconer:{sit:'knees',stout:1.02,R:['c','c2','fe','fe2','tip','sky','lin','gold','lea','pant','boot'],arm:R=>({up:R.lin,lo:R.lin,brace:R.lea,lace:R.gold,glove:R.lea,r:2.7}),
    cape(v){const {x,by,R,sway}=v,s=-v.sf,b=v.bk?0:-v.fb*(1.8+v.blow),e=v.sit?-4:0;const row=v.bk?[[-1,1]]:[[.2,1]];for(const [lay,ly,l] of [[R.fe2,-8,13],[R.fe,-13,11]])for(const [u0,u1] of row)for(let i=0;i<7;i++){const u=u0+(u1-u0)*i/6,X=v.bk?u:s*u;hbFea(x+X*(v.bk?8.6:9.6),by+ly,Math.PI/2-X*(v.bk?.42:.62)-b*.03+sway*.02,l+(v.bk?0:2.4)+e*.5,2.7,lay,R.tip);}},
    back(v){if(!v.bk)this.cape(v);},rear(v){this.cape(v);hbCollar({...v,m:0},v.R.c2,v.R.gold,11);},
    low(v){const {R}=v;hbTailsLow(v,R.c,R.gold,v.sit?4:6,8.4);},body(v){const {x,by,m,R}=v,s=-v.sf;hbTorso(v,R.lin);hbIn(v,()=>{for(const k of [-1,1])ha([[x+m+k*2.8,by-15],[x+k*10,by-15],[x+k*10,by+1],[x+m+k*2,by+1]],R.c,[x-8,by-12,x+8,by-2],.65,HB_LIT);if(v.bk)return;haL([[x+s*8,by-13],[x-s*6,by-1.6]],R.lea[5],3);haL([[x+s*8,by-13],[x-s*6,by-1.6]],R.lea[2],1.9);});},
    belt(v){const {x,by,sf,R,sway}=v;hbSash(v,R.sky,R.gold);if(v.bk||v.sit)return;const a=x+sf*4.4;ha([[a-1.6,by+1],[a+1.6,by+.8],[a+2.2+sway*.4,by+6.4],[a+sway*.4,by+5.4],[a-1.6+sway*.4,by+7]],R.sky,[a-2,by,a+2,by+6],.65,HB_LIT);},
    pad(v,k,sx,sy){const {R}=v,o=k;if(k===v.sf){hbHalfPad(R.c,R.gold)(v,k,sx,sy);return;}for(const [a,b,t,l,z] of [[1,2,1.15,8,1],[3,1,.8,9,1],[4,-1,.4,9.4,1],[0,-1,1.2,7,0],[2,-2,.8,8,0],[3,-3,.3,8.4,0]])hbFea(sx+o*a,sy+b,o>0?t:Math.PI-t,l,2.2,z?R.fe2:R.fe,z?R.tip:null);hbQ(sx,sy,o,R.lea,[[-3.6,1.4],[-3.2,-3.6,1.4,-4],[4.6,-3.4,4.8,.8],[1,2.6,-3.6,1.4]],HB_LIT);hbDot(R.gold,sx+o*.8,sy-1.2,1.1);},
    neck(v){const {x,by,m,R}=v;for(const u of [-6.6,-3.4,3.4,6.6,0])hbFea(x+u*.9+m*.4,by-12.6,Math.PI/2-u*.07,6.4-Math.abs(u)*.16,1.9,R.fe,null);}},
  deadeye:{sit:'kneel',R:['c','c2','st','in','gold','lin','lea','lea2','fl','pant','boot'],arm:R=>({up:R.c,lo:R.c,brace:R.lea2,lace:R.gold,glove:R.lea}),
    sight(v){const {x,by,sf,R}=v,a=x+sf*18.6,b=by-26.4+Math.sin(now*1.6)*.7,t=now*.5;for(const [c,w] of [[R.gold[4],2.2],[R.gold[1],1.2]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.arc(a,b,3.4,0,7);for(let i=0;i<4;i++){const z=t+i*Math.PI/2;ctx.moveTo(a+Math.cos(z)*2,b+Math.sin(z)*2);ctx.lineTo(a+Math.cos(z)*5.4,b+Math.sin(z)*5.4);}ctx.stroke();}ctx.beginPath();ctx.arc(a,b,.8,0,7);ctx.fillStyle=R.gold[0];ctx.fill();},
    cape(v){hbCape(v,v.R.c,14.6,6,[[1,2.4],[.66,-2.4],[.33,1.6],[0,-2.6],[-.33,1.6],[-.66,-2.4],[-1,2.4]],{lin:v.R.in,trim:v.R.gold,st:[[0,1],[.4,2],[1,4]]});},
    back(v){if(v.bk)return;HBJ.ranger.quiver(v);this.cape(v);},under(v){this.sight(v);},rear(v){this.cape(v);this.mark(v.x,v.by-3,3,v.R.gold);HBJ.ranger.quiver(v);},
    mark(a,b,r,G){for(const [c,w] of [[G[4],1.9],[G[1],1]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.arc(a,b,r*.72,0,7);for(const [p,q] of [[1,0],[-1,0],[0,1],[0,-1]]){ctx.moveTo(a+p*r*.45,b+q*r*.45);ctx.lineTo(a+p*r*1.25,b+q*r*1.25);}ctx.stroke();}},
    low(v){const {R}=v;hbTailsLow(v,R.c2,R.gold,v.sit?4.6:7.4,8.8,1);},body(v){const {x,by,m,R}=v;hbTorso(v,R.c);if(v.bk)return;hbLapels(v,R.c,R.c2,R.gold,5.6);this.mark(x+m*.9,by-5.2,2.9,R.gold);},belt(v){hbBelt(v,v.R.lea,v.R.gold,1);},
    pad(v,k,sx,sy){const {R}=v,o=k;for(const [d,c] of [[4,R.c2],[0,R.st]]){hbQ(sx,sy+d,o,R.gold,[[-3,2],[4,3],[13,-6.4],[8.6,-5.6],[8.8,-9.4],[2,-4.8],[-3,-3]],[[0,0],[.4,1],[1,3]]);hbQ(sx,sy+d,o,c,[[-3.4,1],[3.6,1.6],[10.4,-4.8],[7.2,-4.2],[7.4,-6.6],[1.6,-3.6],[-3.2,-2.4]],HB_LIT);}},
    neck(v){hbCollar(v,v.R.c2,v.R.gold,8.8);if(!v.bk)this.sight(v);}},
  skywarden:{sit:'kneel',R:['c','c2','st','fe','fe2','tip','sky','gold','gem','lea','pant','boot'],arm:R=>({up:R.c,lo:R.c,brace:R.gold,lace:R.fe,glove:R.gold}),leg(v,fx,fy,kx,ky){hbGreave(v,fx,fy,kx,ky,v.R.c,v.R.gold,{});},
    wings(v){const {x,by}=v,R=v.R,e=v.walk?Math.sin(now*6)*.06:Math.sin(now*2)*.03,z=v.sit?.84:1;for(const k of [-1,1])for(const [L,n,l,r0,dr] of [[R.fe2,6,19,.1,.24],[R.fe,5,14,.0,.26]])for(let i=n-1;i>=0;i--){const t=r0+i*dr+e;hbFea(x+k*4.4,by-12+i*.5,k>0?t:Math.PI-t,(l-i*.5)*z,2.5,L,L===R.fe2?R.tip:null);}},
    back(v){this.wings(v);},rear(v){this.wings(v);const {x,by,R}=v;hbShard(x,by-8,3.6,R.sky);},
    low(v){const {R}=v;hbTailsLow(v,R.c,R.sky,v.sit?4.4:7,8.6,1);for(const k of [-1,1])hbHip(v,k,R.gold,null,3.6,.1,HB_LIT);},body(v){const {x,by,m,R}=v;hbTorso(v,R.c);if(v.bk)return;const a=x+m*.8,b=by-5;for(const k of [-1,1])ha([[a+k*.8,b+1.6],[a+k*3.8,b+.6,a+k*7,b-4],[a+k*6.4,b-.4],[a+k*5,b+.2],[a+k*4.6,b+2],[a+k*.8,b+3]],R.gold,[a-6,b-3,a+6,b+3],.55,[[0,0],[.45,1],[1,3]]);hbShard(a,b,2.9,R.gem);},
    belt(v){hbSash(v,v.R.sky,v.R.gold);},
    pad(v,k,sx,sy){const {R}=v,o=k;for(const [a,b] of [[14.6,-7.6],[13.6,-2.2]])hbQ(sx,sy,o,R.gold,[[-1,.6],[5,b*.3-3,a,b],[a-3.4,b+5,3,4]],[[0,0],[.4,1],[1,3]]);hbQ(sx,sy,o,R.c,[[-4,2.2],[-3.4,-4,2,-4.4],[6.6,-3.4,7.6,3.2],[3,4,-4,2.2]],[[0,0],[.45,1],[1,3]]);hbq(sx,sy,o,[[-3.2,1.6],[3,3.1,7,2.5]],R.sky[1],1);},
    neck(v){hbCollar(v,v.R.sky,v.R.gold,8.8);}}
});

"use strict";
/* ================= the trader family, tidied (v2.3.776) =================
   The owner found the merchants' outfits not pretty. Fewer big blocks, cleaner shapes, more of a trader:
     Forgehand    a travelling trader: cream shirt, blue waistcoat, a pack with a bedroll, a small hammer, a coin purse
     Runesmith    a longer slate coat edged in copper, thin glowing marks, a rounder and smaller stone fist
     Coinbreaker  a fine burgundy coat over a green waistcoat, a cream frill, one fringed shoulder, a watch chain
     Forgemaster  two leather layers instead of three, thin glowing seams, a neater hammer
     Goldlord     the same things the owner asked for (G coin shoulder, purple coat, red cloth, jeans, chain), calmer
   Goes over the entries of js/heroart2.js and heroart5.js. Looks only. */
const HB_LINEN=haRamp('#fbf1dc');
// the two halves of a waistcoat over the shirt
function hbVest(v,R,G,w=2.6,b=.8){const {x,by,m}=v;hbIn(v,()=>{for(const k of [-1,1]){ha([[x+k*12,by-16],[x+m*.6+k*(w+2),by-16],[x+m+k*w,by-6],[x+m+k*b,by+1],[x+k*12,by+1]],R,[x-7,by-12,x+7,by-2],.6,HB_LIT);haL([[x+m*.6+k*(w+2),by-16],[x+m+k*w,by-6],[x+m+k*b,by+1]],G[1],1.1);}});}
// a round shoulder cap with a thin edge
function hbCap(v,k,sx,sy,R,G,z=1){hbQ(sx,sy,k,R,[[-3.8,2.2],[-3.6,-3.4*z,1.8,-3.8*z],[6.6*z,-3.4*z,7.4*z,2.8],[3,4,-3.8,2.2]],HB_LIT);if(G)hbq(sx,sy,k,[[-3.4,1.4],[3,3.1,7*z,1.9]],G[1],1.1);}
function hbRoll(x,y,w,r,R,S){ha([[x-w,y-r],[x+w,y-r],[x+w+r*.9,y,x+w,y+r],[x-w,y+r],[x-w-r*.9,y,x-w,y-r]],R,[x,y-r,x,y+r],.75,HB_LIT);for(const k of [-1,1]){haL([[x+k*(w-2.2),y-r],[x+k*(w-2.2),y+r]],S[2],1.3);ctx.beginPath();ctx.arc(x+k*w,y,r*.5,0,7);ctx.strokeStyle=R[4];ctx.lineWidth=.6;ctx.stroke();}}
Object.assign(HBJ.forgehand,{arm:R=>({up:HB_LINEN,lo:null,skinlo:1,roll:HB_LINEN,glove:R.lea,r:3}),
  pack(v){const {x,by,R}=v,s=-v.sf,a=v.bk?x:x+s*7.4;
    ctx.save();ctx.translate(a+s*(v.bk?5:6.4),by-13);ctx.rotate(s*.34);ha([[-1,-12],[1,-12],[1,4],[-1,4]],R.lea3,[-1,0,1,0],.6);ha([[-4.6,-15.4],[3.4,-15.4],[5,-14.4],[5,-11.4],[3.4,-10.4],[-4.6,-10.4]],R.st,[0,-15,0,-10],.7,HA_M);haL([[-2.4,-15],[-2.4,-10.8]],R.cop[1],1.4);ctx.restore();
    ha([[a-6.6,by-13],[a+6.6,by-13],[a+8,by-6,a+7,by+.6],[a,by+2.2,a-7,by+.6],[a-8,by-6,a-6.6,by-13]],R.lea,[a-6,by-12,a+7,by],.75,HB_LIT);
    ha([[a-6.8,by-13],[a+6.8,by-13],[a+7,by-8],[a,by-5.2,a-7,by-8]],R.lea,[a,by-13,a,by-6],.65,[[0,0],[.5,1],[1,2]]);haL([[a-6.6,by-8.2],[a,by-5.6,a+6.6,by-8.2]],R.cop[1],.9);hbCoin(a,by-5.6,1.9,R.cop);
    hbRoll(a,by-14.6,v.bk?8:8.6,2.7,R.red,R.lea3);},
  back(v){if(!v.bk)this.pack(v);},rear(v){this.pack(v);},
  low(v){hbTailsLow(v,v.R.c,v.R.cop,v.sit?3.4:5.2,8.4);const {x,by,sf,R,sway}=v;if(v.bk||v.sit)return;const a=x-sf*6.2+sway*.12,b=by+3.6;ha([[a-1.3,b-3.4],[a+1.3,b-3.4],[a+3.4,b+.6,a+2.4,b+2.8],[a,b+3.9,a-2.4,b+2.8],[a-3.4,b+.6,a-1.3,b-3.4]],R.lea,[a-3,b-2,a+3,b+3],.65,HB_LIT);haL([[a-1.4,b-2.2],[a+1.4,b-2.2]],R.cop[1],1);hbCoin(a,b+.9,1.2,R.cop);},
  body(v){const {x,by,m,R}=v;hbTorso(v,v.bk?R.c:HB_LINEN);if(v.bk)return;hbVest(v,R.c,R.cop);haL([[x+m,by-8],[x+m,by-1]],HB_LINEN[4],.6);for(const d of [-5.4,-2.8])hbDot(R.cop,x+m+3.7,by+d,.75);},
  belt(v){hbBelt(v,v.R.lea3,v.R.cop);},pad(v,k,sx,sy){hbQ(sx,sy,k,HB_LINEN,[[-3.4,2.6],[-3.2,-3.4,1.6,-3.6],[7.6,-3,8.2,3],[7.8,6.4,4,6.2],[.6,6,-3.4,2.6]],hbSoft);for(const u of [2,5])hbq(sx,sy,k,[[u,1.4],[u+.4,5]],HB_LINEN[3],.7);hbq(sx,sy,k,[[.4,6],[4,6.8,7.6,5.2]],v.R.c[2],1.6);hbQ(sx,sy,k,v.R.c,[[-4,2.4],[-3.8,-3.2,-.6,-3.6],[2,-1,1.4,2.8]],HB_LIT);hbq(sx,sy,k,[[-.6,-3.2],[2,-1,1.4,2.8]],v.R.cop[1],1);},
  neck(v){const {x,by,m,R}=v;hbScarf(v,R.red,3);if(!v.bk)ha([[x+m-2.2,by-9.4],[x+m+2.2,by-9.4],[x+m+1.4,by-6.6],[x+m,by-4.6],[x+m-1.4,by-6.6]],R.red,[x+m-2,by-9,x+m+2,by-5],.6,HB_LIT);}});
Object.assign(HBJ.runesmith,{
  low(v){const {R}=v;hbTailsLow(v,R.c,R.cop,v.sit?4:7.4,8.8);if(!v.bk&&!v.sit)hbSkirt(v,R.lea,3.6,4.2,5.6,2,{hem:R.cop,w:1,up:1.2});},
  body(v){const {x,by,m,R}=v;hbTorso(v,v.bk?R.c:R.c2);if(v.bk)return;hbVest(v,R.c,R.cop,3,2);const e=ctx.globalAlpha;ctx.globalAlpha=e*(.75+.25*Math.sin(now*2.2));haL([[x+m-1,by-3],[x+m-1,by-8],[x+m+1.5,by-6.3],[x+m-1,by-4.8]],R.em[1],1);ctx.globalAlpha=e;},
  pad(v,k,sx,sy,ax,ay){const {R}=v,o=k,g=f=>{const e=ctx.globalAlpha;ctx.globalAlpha=e*(.7+.3*Math.sin(now*2.2));f();ctx.globalAlpha=e;};if(k!==v.sf){hbCap(v,k,sx,sy,R.c,R.cop,1.02);return;}
    hbQ(sx,sy,o,R.sto,[[-3.6,1.6],[-3.2,-3.2],[1,-4.8],[6,-3.6],[7.6,.6],[6,3.4],[1.4,3.6]],hbSoft);g(()=>hbq(sx,sy,o,[[.4,1.6],[.4,-2.6],[3,-1],[.4,.2]],R.em[1],.9));
    const X=ax+o*2.6,Y=ay-.6,q=p=>p.map(z=>z.map((u,i)=>i%2?Y+u*.84:X+o*u*.84));ha(q([[-4.4,-8.6],[4,-9],[5,-5],[-4.8,-4.6]]),R.lea,[X-4,Y-7,X+4,Y-4],.7,HB_LIT);haL(q([[-4.4,-8],[4.2,-8.3]]),R.cop[1],1.1);ha(q([[-5.4,-4.8],[-2,-6.6,4.6,-5.6],[7.4,-3.6,6.6,2.6],[4.6,6.6,-.6,6.2],[-6.6,6.4,-6.2,1.6],[-6.6,-2.6,-5.4,-4.8]]),R.sto,[X-4,Y-5,X+4,Y+5],.75,hbSoft);for(const u of [-3,.2,3.4])haL(q([[u,3],[u,5.6]]),R.sto[4],.8);g(()=>haL(q([[-1.2,1.6],[-1.2,-3.6],[2.2,-1.8],[-1.2,-.2]]),R.em[1],1.15));}});
Object.assign(HBJ.coinbreaker,{sit:'wide',arm:R=>({up:R.c,lo:R.c,cuff:R.lin,glove:R.lin}),
  back(){},rear(v){const {x,by,R}=v;haL([[x,by-12],[x,by-1]],R.c[4],.7);for(const k of [-1,1])hbDot(R.gold,x+k*2.8,by-.4,1);},
  low(v){const {x,by,R}=v;hbTailsLow(v,R.c,R.gold,v.sit?4.4:9,9.6);if(v.bk||v.sit)return;const a=x-v.sf*6,b=by+3.6;ha([[a-1.2,b-3.4],[a+1.2,b-3.4],[a+3.2,b+.5,a+2.3,b+2.6],[a,b+3.7,a-2.3,b+2.6],[a-3.2,b+.5,a-1.2,b-3.4]],R.gr,[a-3,b-2,a+3,b+3],.65,HB_LIT);haL([[a-1.3,b-2.2],[a+1.3,b-2.2]],R.gold[1],1);hbCoin(a,b+.8,1.2,R.gold);},
  body(v){const {x,by,m,R}=v;hbTorso(v,v.bk?R.c:R.gr);if(v.bk)return;hbVest(v,R.c,R.gold,4.4,3.8);haL([[x+m,by-7],[x+m,by-1]],R.gr[4],.6);for(const d of [-4.4,-2.2])hbDot(R.gold,x+m,by+d,.7);haPath([[x+m-3.6,by-4.6],[x+m-2.4,by-1.6,x+m,by-2.2]]);ctx.strokeStyle=R.gold[1];ctx.lineWidth=.8;ctx.stroke();},
  belt(v){hbBelt(v,v.R.lea,v.R.gold);},
  pad(v,k,sx,sy){const {R}=v;if(k!==v.sf)for(let i=0;i<5;i++){const u=.4+i*1.5;hbq(sx,sy,k,[[u,1.6],[u+.2,4.8-Math.abs(i-2)*.3]],R.gold[4],1.7);hbq(sx,sy,k,[[u,1.6],[u+.2,4.5-Math.abs(i-2)*.3]],R.gold[1],1);}hbCap(v,k,sx,sy,R.c,R.gold,1);},
  neck(v){const {x,by,m,R}=v;hbCollar(v,R.c,R.gold,9.6);if(v.bk)return;for(const [d,w] of [[-7.4,3.2]])ha([[x+m-1.4,by+d-3],[x+m+1.4,by+d-3],[x+m+w,by+d+.6],[x+m+w*.5,by+d+1.8,x+m,by+d+.7],[x+m-w*.5,by+d+1.8,x+m-w,by+d+.6]],R.lin,[x+m-3,by+d-2,x+m+3,by+d+2],.55,hbSoft);hbShard(x+m,by-9.4,1.5,R.gr);this.coin(v);}});
Object.assign(HBJ.forgemaster,{
  hammer(v){const {x,by,R}=v,s=-v.sf;ctx.save();ctx.translate(x+s*(v.bk?6:9.6),by-10);ctx.rotate(s*.72);ha([[-1.2,-9],[1.2,-9],[1.2,13],[-1.2,13]],R.lea2,[-1.2,0,1.2,0],.7);ha([[-6.4,-16.4],[6.4,-16.4],[7.4,-15],[7.4,-9],[6.4,-7.8],[-6.4,-7.8],[-7.4,-9],[-7.4,-15]],R.ir,[0,-17,0,-7],.75,HA_M);const e=ctx.globalAlpha;ctx.globalAlpha=e*(.75+.25*Math.sin(now*3));for(const k of [-1,1])haL([[k*4.6,-15.8],[k*4.6,-8.4]],R.em[1],1.2);ctx.globalAlpha=e;haL([[0,-14.4],[2,-12.1],[0,-9.8],[-2,-12.1],[0,-14.4]],R.em[1],.9);ctx.restore();},
  cape(v){const H=hbCape(v,v.R.c,14.2,5.6,[[1,1.6],[.5,-.4],[0,1.2],[-.5,-.4],[-1,1.6]],{st:[[0,1],[.45,2],[1,4]]});haL(H.map(h=>[h[0],h[1]-1.6]),v.R.em[1],.9);},
  pad(v,k,sx,sy){const {R}=v,o=k;for(const [d,w] of [[3.4,.9],[-.4,0]]){hbQ(sx,sy+d,o,R.c,[[-3.8,-2.6],[2,-5,6+w,-2.8],[9+w,-.4],[8.4+w,3.4],[3,4.2,-3.4,2.8]],HB_LIT);hbq(sx,sy+d,o,[[-3,1.8],[3,3.1,8+w,2.4]],R.em[1],.9);}for(const u of [.6,4.4])hbDot(R.gold,sx+o*u,sy-2,.8);}});
Object.assign(HBJ.goldlord,{arm:R=>({up:R.c,lo:R.lin,roll:R.gold,glove:R.gold,r:2.6}),
  cape(v){const R=v.R,H=hbCape(v,R.c,14.4,5.6,[[1,1.2],[.5,.4],[0,1.4],[-.5,.4],[-1,1.2]],{lin:R.c2,trim:R.gold,st:[[0,1],[.5,2],[1,3]]});for(const h of H)hbCoin(h[0],h[1]+1.2,1.8,R.gold);},
  low(v){hbTailsLow(v,v.R.c,v.R.gold,v.sit?3.6:6.4,8.8);},
  pad(v,k,sx,sy,ax,ay){const {R}=v,o=k;if(k!==v.sf){hbCap(v,k,sx,sy,R.c,R.gold,1);hbCoin(sx+o*4.6,sy-1.4,6.1,R.gold);return;}hbQ(sx,sy+2.6,o,R.c,[[-3.6,-2],[2,-4,6.6,-2],[9,0,8.6,3],[3,4,-3.4,2.4]],HB_LIT);hbq(sx,sy+2.6,o,[[-3,1.5],[3,3,8,2.1]],R.gold[1],1.1);hbCap(v,k,sx,sy,R.c,R.gold,1.08);
    const X=(sx+ax)/2+o*1,Y=(sy+ay)/2+2.2,e=Math.sin(now*3)*.7;ha([[X+o*1.6,Y-.8],[X+o*5.6,Y+.6+e],[X+o*6.6,Y+3.4+e],[X+o*4.6,Y+3.2+e],[X+o*3.8,Y+5.2+e],[X+o*1,Y+1.4]],R.red,[X,Y-1,X+o*5,Y+4],.6,HB_LIT);ha([[X-2.9,Y-1.4],[X,Y-.8,X+2.9,Y-1.4],[X+2.9,Y+1.4],[X,Y+2,X-2.9,Y+1.4]],R.red,[X-3,Y,X+3,Y],.6,HB_LIT);},
  neck(v){hbCollar(v,v.R.c,v.R.gold,9);}});

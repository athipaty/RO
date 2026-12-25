"use strict";
/* ================= one body shape per job (v2.3.722, user request: "the shapes start to look alike on every job") =================
   As black shapes, most of the 30 outfits were the same: a cape, two pointed shoulders and split coat tails. The signature
   piece of each job stays (js/coolfit1.js to 6), and this file gives each one its own body:
     Warden family    armour: cape on one side, the shield, bare fur, wings, a wide plate skirt
     Arcanist family  robes: knee, wide pleated trousers, a ragged bell, a pointed gown, a torn floor-length shroud
     Ranger family    light legs: leaf cloak, slim with a sash, puffed trousers, a long duster, feather arms
     Cleric family    long cloth: a straight cassock, a closed mantle, a bell gown, a skirt of sun rays, a star robe
     Shade family     slim: scarf only, pleated trousers, a snake's tail, a wraith's shroud, a hunched toxic suit
     Forgehand family stocky: apron and bare arms, a giant stone fist, tailcoat and breeches, a floor apron, jacket and jeans
   F3SHAPE[job]: cape/tail/hammer/collar 1 = leave that piece out; low = the garment below the belt; leg, arm, back = drawn
   as well (arm returning true replaces the old arm). Looks only. */
const f3side=v=>v.sx-v.x>0?1:-1;
// a skirt from the belt: w half width at the hem, len down from the belt (8 = floor), hem 'flat','rag','point','scal','ray'
const f3robe=(v,c,cs,edge,o={})=>{const {x,by,f,sway}=v,w=o.w||10,L=o.len||7.6,s=sway*.35,n=o.n||6,H=[];const t=o.hem||'flat',bow=o.bow===undefined?.5:o.bow;
  for(let i=0;i<=n*2;i++){const u=1-i/n,m=i%2;let d=(1-u*u)*1;if(t==='rag')d+=(m?-2.6:.4)+Math.sin(i*2.3+now*2)*.5;else if(t==='ray')d+=m?-3.4:1;else if(t==='point')d+=(1-Math.abs(u))*1.6-1;H.push([x+u*w+s,by+L+d-1]);}
  const P=[[x-6.6,by-1.6],[x+6.6,by-1.6],[x+w*bow+3.4,by+L*.42,...H[0]]];if(t==='scal')for(let i=1;i<=n;i++){const a=H[i*2-2],b=H[i*2];P.push([(a[0]+b[0])/2,a[1]+2.6,...b]);}else P.push(...H.slice(1));P.push([x-w*bow-3.4,by+L*.42,x-6.6,by-1.6]);f3(c,P,1.3);
  if(cs)f3(cs,[[x-f*6,by-1],[x-f*2.4,by-1],[x-f*(w*.34)+s,by+L-1.6],[x-f*(w*.8)+s,by+L-2.6]],0);
  if(edge)f3l(edge,t==='scal'||t==='flat'?[[x-w+1.4+s,by+L-2.3],[x+s,by+L-.6,x+w-1.4+s,by+L-2.3]]:H.map(p=>[p[0]*.93+(x+s)*.07,p[1]-1.7]),1.3);
  if(o.fold!==0)for(const u of [-.42,.42])f3l(o.fold||F3_OL,[[x+u*7,by+1],[x+u*w*.9+s,by+L-3.4]],.8);};
// wide trousers, one leg at a time so they walk
const f3hak=(v,c,cs,edge,w=5.4,up=1.6)=>{const {x,by,fx,fy,f}=v,hx=x+(fx-x)*.55;f3(c,[[hx-3.8,by-.6],[hx+3.8,by-.6],[fx+w,fy-up],[fx+w*.3,fy-up+.9],[fx-w*.3,fy-up+.9],[fx-w,fy-up]],1.2);f3l(cs,[[hx-1,by+1],[fx-w*.4,fy-up-.4]],1);f3l(cs,[[hx+1.4,by+1],[fx+w*.4,fy-up-.4]],1);if(edge)f3l(edge,[[fx-w+1,fy-up-1.1],[fx+w-1,fy-up-1.1]],1.2);};
const f3puff=(v,c,cs,edge,w=5.6)=>{const {x,by,fx,fy}=v,hx=x+(fx-x)*.7,m=(by+fy)/2;f3(c,[[hx-3,by-.8],[hx+3,by-.8],[hx+w+1.4,m-1,fx+w*.62,fy-3.8],[fx-w*.62,fy-3.8],[hx-w-1.4,m-1,hx-3,by-.8]],1.2);f3l(cs,[[hx+.8,by+1],[hx+1.8,m,fx+.8,fy-4.6]],1);if(edge)f3l(edge,[[fx-w*.55,fy-3.9],[fx+w*.55,fy-3.9]],1.4);};
// an apron panel in front
const f3apron=(v,c,cs,edge,w,L)=>{const {x,by,f,bk}=v,s=v.sway*.25;if(bk)return;f3(c,[[x-w+.6,by-1],[x+w-.6,by-1],[x+w+s,by+L-1.4],[x+w-1.4+s,by+L],[x-w+1.4+s,by+L],[x-w+s,by+L-1.4]],1.3);if(cs)f3(cs,[[x-f*(w-1.4),by],[x-f*(w-3.4),by],[x-f*(w-3)+s,by+L-.7],[x-f*(w-1)+s,by+L-1.2]],0);if(edge)f3l(edge,[[x-w+1.2+s,by+L-1.5],[x+w-1.2+s,by+L-1.5]],1.2);};
const f3sleeve=(v,c,edge)=>{const {sx,sy}=v,o=f3side(v);f3(c,[[sx-o*3.4,sy+2.6],[sx-o*2.4,sy-2.8,sx+o*1.8,sy-3],[sx+o*4.8,sy-2,sx+o*4.6,sy+3.4],[sx+o*.6,sy+3.8,sx-o*3.4,sy+2.6]],1.2);if(edge)f3l(edge,[[sx-o*2.2,sy+2],[sx+o*.8,sy+3,sx+o*3.8,sy+2.3]],1.1);return true;};
const near=v=>v.k===v.f;
const F3SHAPE={
  bulwark:{cape:1},
  warbringer:{cape:1,tail:1,low(v,K){const {x,by}=v,s=v.sway*.3,c=K.st2||K.cs||K.body,e=K.em||K.gold||K.red;for(const [L,w] of [[6.4,12.6],[3.6,10.8]])for(const u of [-.75,.75,-.25,.25])f3(L>4?(K.lea||c):c,[[x+u*7-2.4,by-1],[x+u*7+2.4,by-1],[x+u*w+3.4+s,by+L-1.6],[x+u*w+s,by+L+.8],[x+u*w-3.4+s,by+L-1.6]],1.1);if(e)for(const u of [-.75,-.25,.25,.75])f3l(e,[[x+u*10.8-2.4+s,by+1.7],[x+u*10.8+s,by+3.4],[x+u*10.8+2.4+s,by+1.7]],1);}},
  arcanist:{cape:1,tail:1,low:(v,K)=>f3robe(v,K.c,K.c2,K.gold,{w:10.4,len:6,hem:'scal',n:4})},
  stormcaller:{cape:1,tail:1,leg:(v,K)=>f3hak(v,K.c,K.c2||K.cs,K.gold||K.em,7,.8)},
  hexweaver:{cape:1,tail:1,low:(v,K)=>f3robe(v,K.c,K.c2||K.cs,K.em||K.gold,{w:15,len:6.8,hem:'rag',n:7,bow:.85})},
  tempestsage:{cape:1,tail:1,collar:1,low:(v,K)=>f3robe(v,K.c,K.c2||K.cs,K.gold,{w:10.6,len:8.4,hem:'point',bow:.2})},
  voidcaller:{cape:1,tail:1,collar:1,low(v,K){f3robe(v,K.c2||K.cs,0,0,{w:13.4,len:9,hem:'rag',n:5,bow:.3});f3robe(v,K.c,K.cs||K.c2,K.em||K.gold,{w:11,len:7,hem:'rag',n:4,bow:.3});},arm(v,K){f3bell(v,K.c,K.c2||K.cs,K.em||K.gold,1.8);}},
  ranger:{tail:1,arm:(v,K)=>near(v)&&(f3vamb(v,K.lea,K.gold2),f3sleeve(v,K.c,K.gold2))},
  sharpshooter:{cape:1,tail:1},
  falconer:{cape:1,tail:1,leg:(v,K)=>f3puff(v,K.pant,K.lea,K.gold2||K.gold,6.4)},
  deadeye:{cape:1,tail:1,low(v,K){const {x,by}=v,s=v.sway*.4;for(const k of [-1,1]){f3(k===v.f?K.c2||K.cs:K.c,[[x+k*1.8,by-1],[x+k*6.8,by-1.4],[x+k*8.6,by+3,x+k*9.4+s,by+8.4],[x+k*4.4+s,by+8.4],[x+k*3.6,by+3]],1.3);f3l(K.gold2||K.gold,[[x+k*8.6+s,by+7],[x+k*4.9+s,by+7]],1.2);}},arm:(v,K)=>near(v)&&(f3vamb(v,K.lea,K.gold),f3sleeve(v,K.c,K.gold))},
  skywarden:{tail:1,cape:1},
  cleric:{cape:1,tail:1,low(v,K){f3robe(v,K.lin||K.c,K.lin2,K.gold,{w:7.8,len:8.2,bow:.45,fold:0});f3apron(v,K.c,0,K.gold,2.4,7);}},
  templar:{tail:1,low(v,K){f3apron(v,K.c,K.cs||K.c2,K.gold,5,7.6);}},
  oracle:{cape:1,tail:1,low:(v,K)=>f3robe(v,K.lin||K.c,K.lin2||K.cs,K.gold,{w:13.6,len:8.2,hem:'scal',n:6,bow:.7})},
  dawnknight:{cape:1,tail:1,low:(v,K)=>f3robe(v,K.c,K.cs||K.c2,K.gold,{w:14.6,len:6.6,hem:'ray',n:5,bow:.7,fold:0})},
  starseer:{cape:1,tail:1,low(v,K){f3robe(v,K.c,K.cs||K.c2,K.gold,{w:11.6,len:8.4,hem:'flat',bow:.35,fold:0});for(const [a,b,r] of [[-5,3,1.5],[1,5,1.8],[5.6,2.6,1.2]])f3star(K.gold,v.x+a+v.sway*.2,v.by+b,r,0);}},
  shade:{cape:1,tail:1,arm:(v,K)=>{f3vamb(v,K.lea,K.st);return f3sleeve(v,near(v)?K.c:K.lea,K.st);}},
  nightblade:{cape:1,tail:1,leg:(v,K)=>f3hak(v,K.c,K.cs,K.st,7.6,.6)},
  venomancer:{cape:1,tail:1,back(v,K){// a snake's tail curling out behind the coat
      const {x,by,f}=v,s=-f,q=Math.sin(now*2)*1.2,P=[[x,by+1],[x+s*8,by+8,x+s*15,by+4.6],[x+s*20.4,by+1.6,x+s*18.6,by-4+q]];ctx.lineCap='round';f3l(F3_OL,P,7.6);f3l(K.c,P,5.2);f3l(K.em,[[x+s*6,by+5.8],[x+s*12,by+6.8,x+s*16,by+3.6]],1.2);f3(K.v,[[x+s*21,by-3+q],[x+s*18.4,by-9.6+q],[x+s*15.6,by-3.4+q]],1.1);},
    low:(v,K)=>f3robe(v,K.c,K.cs,K.em,{w:7.4,len:5.4,hem:'point',bow:.5,fold:0})},
  soulreaper:{cape:1,tail:1,low(v,K){f3robe(v,K.red2,0,0,{w:15,len:9.2,hem:'rag',n:6,bow:.55,fold:0});f3robe(v,K.c,K.cs,K.red,{w:13,len:7.8,hem:'rag',n:5,bow:.55});},arm(v,K){if(!near(v))return;f3bell(v,K.c,K.red2,K.red,1.6);return f3sleeve(v,K.c,K.red);}},
  plaguelord:{cape:1,tail:1,collar:1,leg:(v,K)=>f3puff(v,K.c,K.cs,K.em,6.6)},
  forgehand:{cape:1,tail:1,low:(v,K)=>f3apron(v,K.lea,K.lea2,K.cop,6.6,6.4),arm(v,K){f3vamb(v,K.glv,K.or2,{w:1.8});const o=f3side(v),{sx,sy}=v;f3(K.c,[[sx-o*3.4,sy+1.4],[sx-o*2.4,sy-3.2,sx+o*1.8,sy-3.4],[sx+o*5.6,sy-2.4],[sx+o*5,sy+1.8]],1.2);return true;}},
  runesmith:{cape:1,tail:1,hammer:1,low:(v,K)=>f3robe(v,K.lea,K.lea2,K.cop,{w:8.6,len:5,bow:.5}),arm(v,K){const {hx,hy2:hy}=v,o=f3side(v);if(!near(v)){f3vamb(v,K.lea,K.em);return f3sleeve(v,K.c,K.cop);}
      // the great stone fist
      const p=.65+.35*Math.sin(now*2.2),X=hx+o*4.6,Y=hy-1.4;f3sleeve(v,K.c,K.cop);f3(K.sto2,[[X-6,Y-9],[X+5,Y-10],[X+6.4,Y-5],[X-6,Y-4]],1.3);f3(K.sto,[[X-7,Y-5],[X-3,Y-7],[X+5,Y-6.4],[X+8,Y-2.6],[X+7.4,Y+4.4],[X+3,Y+7],[X-4,Y+6.6],[X-7.4,Y+3]],1.5);f3(K.sto2,[[X-6.4,Y+2.6],[X+6.6,Y+2.4],[X+2.6,Y+6.2],[X-3.6,Y+5.8]],0);for(const d of [-3,.6,4])f3l(F3_OL,[[X+d,Y+2],[X+d,Y+6]],1);ctx.globalAlpha=p;f3rune(K.em,X,Y-2,1.4,2,1.6);f3l(K.em,[[X-5,Y-7],[X+4.6,Y-7.8]],1.3);ctx.globalAlpha=1;return true;}},
  coinbreaker:{tail:1,collar:1,leg:(v,K)=>f3puff(v,K.lin,K.lin2,K.gold,6.8)},
  forgemaster:{cape:1,tail:1,collar:1,low(v,K){f3robe(v,K.cs,0,0,{w:9.4,len:6,bow:.7,fold:0});f3apron(v,K.lea2,K.c,K.em,7.4,8);}},
  goldlord:{cape:1,tail:1,low(v,K){f3robe(v,K.c,K.cs,K.gold,{w:9.8,len:3.4,hem:'flat',bow:.5,fold:0});for(const u of [-.8,-.4,0,.4,.8])f3coin(K,v.x+u*9.6+v.sway*.35,v.by+3.4-u*u,1.5);}}};
if(typeof FIT3_DRAW!=='undefined')for(const j in F3SHAPE){const D=FIT3_DRAW[j],S=F3SHAPE[j];if(!D)continue;
  const cut=(fn,v,K)=>{for(const k in F3CUT)F3CUT[k]=S[k]||0;try{fn(v,K);}finally{for(const k in F3CUT)F3CUT[k]=0;}};
  FIT3_DRAW[j]={...D,back(v,K){if(S.back)S.back(v,K);cut(D.back,v,K);},leg(v,K){D.leg(v,K);if(S.leg)S.leg(v,K);},arm(v,K){if(!(S.arm&&S.arm(v,K)))cut(D.arm,v,K);},torso(v,K){if(S.low)S.low(v,K);cut(D.torso,v,K);}};}

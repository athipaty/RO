"use strict";
/* ================= new outfits, the Ranger family (v2.3.718, user request: "make every job's outfit look cooler, one family at a
   time"; helpers and the switch window.FIT3_OFF are in js/coolfit1.js and js/coolfit2.js) =================
   Before: a round target or a barrel of feathers covered the middle and the legs. Now slim, quick shapes with bare boots:
     Ranger        the forest hunter: a leaf-cut green cloak with the hood down, one layered leather shoulder, a full quiver
     Sharpshooter  the long shot: a swept teal and gold coat, an arrowhead shoulder guard, a red sash in the wind
     Falconer      the sky hunter: a cape of banded feathers, a feathered shoulder, the falcon's heavy glove
     Deadeye       the black and gold sniper: blade shoulders, three gold-edged coat tails, a small sight that turns slowly
     Skywarden     the falcon knight: folded white wings tipped in blue, gold wing plates, a sky-blue sash
   Looks only; every colour is a field, so the dyes work. */
if(typeof FIT3!=='undefined'&&typeof f3coat==='function'){
Object.assign(FIT3,{
  ranger:{fam:'fit3',job:'ranger',body:'#f0e6cc',sleeve:'#f0e6cc',c:'#4f9a3c',c2:'#28592a',leaf:'#a6dc58',lea:'#8a5a34',lea2:'#573619',lin:'#f0e6cc',lin2:'#cdbd98',gold:'#e6b44e',gold2:'#94691f',fl:'#a6dc58',pant:'#4a3a28',boot:'#7a4e2c',handc:'#573619',tall:1},
  sharpshooter:{fam:'fit3',job:'sharpshooter',body:'#1f7a6c',sleeve:'#1a5f56',c:'#23897a',c2:'#0f4540',gold:'#f4ca58',gold2:'#a87c20',red:'#d8343c',red2:'#8c1c26',lin:'#f2ead6',lin2:'#cfc3a6',lea:'#5e3a22',lea2:'#3a2314',fl:'#f4ca58',pant:'#2a2c34',boot:'#5e3a22',handc:'#3a2314',tall:1},
  falconer:{fam:'fit3',job:'falconer',body:'#b87c44',sleeve:'#f6f0e0',c:'#b87c44',c2:'#74481f',fe:'#f6f0e0',fe2:'#c99a62',tip:'#4c3018',sky:'#4aa8ea',sky2:'#226aa8',lin:'#f6f0e0',gold:'#ecb84a',gold2:'#94691f',lea:'#5e3a22',lea2:'#3e2614',pant:'#4c3a26',boot:'#74481f',handc:'#5e3a22',tall:1},
  deadeye:{fam:'fit3',job:'deadeye',body:'#23262e',sleeve:'#23262e',c:'#3a4050',c2:'#1d2029',st:'#5c6478',in:'#1f8a76',in2:'#0c3e38',gold:'#ffd45c',gold2:'#a87c20',lin:'#fff0b8',lea:'#15171d',lea2:'#2f333e',fl:'#ffd45c',pant:'#1c1f26',boot:'#2f333e',handc:'#15171d',tall:1},
  skywarden:{fam:'fit3',job:'skywarden',body:'#f6f9fd',sleeve:'#f6f9fd',c:'#f8fbff',c2:'#c0d0e4',st:'#fff4cc',fe:'#ffffff',fe2:'#dbe8f6',tip:'#48a4ee',sky:'#3f9ae6',sky2:'#1d5ea8',gold:'#ffd05a',gold2:'#b07e18',gem:'#8fecff',lea:'#1d5ea8',pant:'#dbe4f0',boot:'#e0b048',handc:'#f0c65a',tall:1}});
if(typeof OUTFITS!=='undefined'){OUTFITS.ranger=OUTFITS.ranger||{};for(const j of ['ranger','sharpshooter','falconer','deadeye','skywarden']){const K=FIT3[j];Object.defineProperty(K,'old',{value:OUTFITS.ranger[j],enumerable:false});OUTFITS.ranger[j]=K;}}
}
// (the helpers stand outside the block: the next families' files use them too)
// a feather from its root, a = angle from straight down, outward positive for o=1
const f3fea=(c,tip,x,y,a,len,w,o=1,lw=1)=>{ctx.save();ctx.translate(x,y);ctx.scale(o,1);ctx.rotate(-a);f3(c,[[0,0],[w,len*.35,w*.9,len*.7],[w*.6,len*.95,0,len],[-w*.9,len*.7,-w*.8,len*.4],[-w*.6,len*.1,0,0]],lw);
  if(tip){f3(tip,[[w*.84,len*.74],[w*.55,len*.93,0,len*.97],[-w*.6,len*.82,-w*.74,len*.62],[0,len*.8]],0);}f3l('rgba(30,20,12,.35)',[[0,len*.1],[0,len*.66]],.7);ctx.restore();};
// a quiver slung on the back, its arrows showing past the head
const f3quiv=(v,K,band)=>{const {x,by,f}=v;ctx.save();ctx.translate(x-f*7.4,by-8.6);ctx.scale(f,1);ctx.rotate(-.5);for(const [a,h] of [[-2.6,-20.5],[0,-22.6],[2.6,-20]]){f3l(F3_OL,[[a*.7,-10],[a,h]],2);f3l(K.gold2,[[a*.7,-10],[a,h]],.9);f3(K.fl,[[a-1.7,h-1.6],[a,h],[a+1.7,h-1.6],[a+1.7,h+2.6],[a,h+4.2],[a-1.7,h+2.6]],.9);}
  f3(K.lea,[[-4,-11.4],[4,-11.4],[3.2,6],[0,7.4],[-3.2,6]],1.2);f3(band,[[-4,-11.6],[4,-11.6],[3.8,-8.6],[-3.8,-8.6]],1);f3l(band,[[-3.2,3],[3.2,3]],1.3);ctx.restore();};
const f3strap=(v,c,lw=2.2)=>{const {x,by,f}=v,p=[[x-f*6.6,by-13],[x+f*5.6,by-2.2]];f3l(F3_OL,p,lw+1.6);f3l(c,p,lw);};
const f3cuffboot=(v,c,edge)=>{const {fx,fy}=v;f3(c,[[fx-3.8,fy-8],[fx,fy-6.8],[fx+3.8,fy-8],[fx+3.4,fy-5],[fx-3.4,fy-5]],1);if(edge)f3l(edge,[[fx-3,fy-5.6],[fx+3,fy-5.6]],1);};
// a gun-sight ring: circle, four ticks, a dot
const f3sight=(c,x,y,r,a,lw=1.2)=>{ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();ctx.arc(x,y,r,0,7);for(let i=0;i<4;i++){const q=a+i*Math.PI/2,s=Math.sin(q),k=Math.cos(q);ctx.moveTo(x+k*r*.55,y+s*r*.55);ctx.lineTo(x+k*r*1.42,y+s*r*1.42);}ctx.stroke();ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r*.18,0,7);ctx.fill();};
if(typeof FIT3_DRAW!=='undefined'){
Object.assign(FIT3_DRAW,{
  ranger:{
    back(v,K){const {x,by}=v,H=[[1,.6],[.78,-2.2],[.5,2],[.24,-1.6],[0,2.6],[-.24,-1.6],[-.5,2],[-.78,-2.2],[-1,.6]];if(!v.bk)f3quiv(v,K,K.gold);f3cape(v,K.c2,13.6,4.8,H,{sh:7.4});f3cape(v,K.c,12.2,3.4,H,{sh:7.4,lw:0});
      // the hood lying down round the neck
      for(const k of [-1,1])f3(K.c,[[x+k*3,by-11.4],[x+k*9.6,by-12],[x+k*14,by-16.6],[x+k*9,by-18.4,x+k*4,by-15]],1.2);
      if(v.bk){f3(K.c2,[[x-7,by-9],[x,by-5,x+7,by-9],[x,by-.6,x-7,by-9]],1.1);f3quiv(v,K,K.gold);}},
    leg(v,K){f3cuffboot(v,K.lea,K.gold);},
    arm(v,K){const {sx,sy,x,f,k}=v,o=sx-x>0?1:-1;f3vamb(v,K.lea,K.gold,{w:.2});
      if(k===f){// three lapped leather plates, brass studs
        for(const [d,c] of [[5,K.lea2],[2.4,K.lea2],[-.2,K.lea]])f3(c,[[sx-o*3.4,sy+d-.4],[sx-o*2,sy+d-4.8,sx+o*3,sy+d-4.6],[sx+o*7.4,sy+d-3.4],[sx+o*(10.6-d*.3),sy+d+1.8],[sx+o*5.4,sy+d+1],[sx+o*1,sy+d+1.4]],1.2);f3l(K.gold,[[sx-o*1.4,sy-1.2],[sx+o*4,sy-1.8,sx+o*8.6,sy+.6]],1);f3dot(K.gold,sx+o*2.6,sy-3,.9,.6);f3dot(K.gold,sx+o*6,sy-2.2,.9,.6);}
      else{// the cloak over the other shoulder, cut like leaves
        f3(K.c2,[[sx-o*4,sy-1],[sx+o*3,sy-5,sx+o*7,sy+1],[sx+o*10,sy+6.6],[sx+o*6,sy+5.4],[sx+o*4.6,sy+9],[sx+o*1.6,sy+5.6],[sx-o*2,sy+7]],1.2);f3(K.c,[[sx-o*4,sy-2],[sx+o*3,sy-6.2,sx+o*6.8,sy-1.4],[sx+o*9.6,sy+3.4],[sx+o*5.6,sy+2.4],[sx+o*3.8,sy+5.6],[sx+o*.8,sy+2.6],[sx-o*2.4,sy+3.6]],1.2);f3l(K.leaf,[[sx+o*1,sy-3.4],[sx+o*4,sy-1.4,sx+o*4,sy+3]],1);f3l(K.leaf,[[sx+o*3.6,sy-2.8],[sx+o*7,sy-.4,sx+o*8,sy+1.8]],.9);}},
    torso(v,K){const {x,by,f,bk}=v;for(const k of [-1,1]){f3tail(v,k,K.c2,0,{len:5.8,w:-.6});f3tail(v,k,K.c,K.leaf,{len:4.2,w:-1.4});}
      f3coat(v,K,{c:K.c,cs:K.c2,in:K.lin,lap:K.lea,edge:0});if(!bk){for(let i=0;i<2;i++)f3l(K.lea2,[[x-1.8,by-5-i*2.6],[x+1.8,by-6.2-i*2.6]],.9);f3strap(v,K.lea2);const cx=x-f*2.2,cy=by-9;f3(K.leaf,[[cx,cy-2.6],[cx+3,cy-1,cx+.6,cy+2.8],[cx-2.8,cy+.6,cx,cy-2.6]],.9);}
      f3belt(v,K,(a,b)=>f3(K.gold,[[a-1.9,b-1.5],[a+1.9,b-1.5],[a+1.9,b+1.5],[a-1.9,b+1.5]],.9));if(!bk){const bx=x-f*6;f3(K.lea,[[bx-2,by-.6],[bx+2,by-.6],[bx+1.8,by+3],[bx-1.8,by+3]],1);f3dot(K.gold,bx,by+.9,.7,0);}}},
  sharpshooter:{
    back(v,K){const {x,by,f}=v,s=-f,H=[[1,2.2],[.5,.4],[.1,-4.6],[-.1,-4.6],[-.5,.4],[-1,2.2]];if(!v.bk)f3quiv(v,K,K.gold);f3cape(v,K.c2,15.2,5.8,H,{sh:7});f3cape(v,K.c,13.8,4.8,H,{sh:7,lw:.8});const P=f3cape(v,'rgba(0,0,0,0)',12.8,3.6,H,{sh:7,lw:0});f3l(K.gold,P.slice(2,-1).map(p=>p.slice(-2)),1.3);
      // the red sash tied at the back
      f3ribbon(v,x+s*4,by-1.6,18,3,K.red2,0,s,.34);f3ribbon(v,x+s*4,by-2.6,17,3.2,K.red,1.5,s,.12);f3collar(v,K.c2,K.gold,6,3.8);if(v.bk){f3quiv(v,K,K.gold);}},
    leg(v,K){f3cuffboot(v,K.lea,K.gold);},
    arm(v,K){const {sx,sy,x,f,k}=v,o=sx-x>0?1:-1;f3bell(v,K.c,K.lin,K.gold,-.8);
      if(k===f){// a guard cut like an arrowhead
        f3(K.gold2,[[sx-o*3,sy+4.6],[sx+o*6,sy+3.4],[sx+o*10.6,sy+7],[sx+o*9.4,sy+.6],[sx-o*1,sy-.4]],1.2);f3(K.c2,[[sx-o*4,sy+1.6],[sx-o*3,sy-4,sx+o*2,sy-4.8],[sx+o*14.6,sy-6.4],[sx+o*8.4,sy+2.6],[sx+o*5,sy+.8]],1.3);f3(K.c,[[sx-o*2.6,sy-.4],[sx-o*1.6,sy-3.2,sx+o*2.4,sy-3.6],[sx+o*10.6,sy-4.6],[sx+o*5,sy-1.2]],0);f3l(K.gold,[[sx-o*2.6,sy+.8],[sx+o*5,sy-.2],[sx+o*8.2,sy+1.2],[sx+o*12.6,sy-5]],1.2);}
      else{f3(K.c,[[sx-o*3,sy+2.6],[sx-o*2,sy-3.2,sx+o*2.6,sy-3.4],[sx+o*7,sy-2.6,sx+o*8.2,sy+3.2],[sx+o*2,sy+1.4,sx-o*3,sy+2.6]],1.2);f3l(K.gold,[[sx-o*2,sy+1.2],[sx+o*2,sy+.2,sx+o*7,sy+1.8]],1.2);}},
    torso(v,K){const {x,by,f,bk}=v;for(const k of [-1,1])f3tail(v,k,k===f?K.c2:K.c,K.gold,{len:7});
      f3coat(v,K,{c:K.c,cs:K.c2,in:K.lin,lap:K.c,edge:K.gold});if(!bk){f3strap(v,K.lea,2.6);for(const u of [.2,.42,.64]){const px=x-f*6.6+f*12.2*u,py=by-13+10.8*u;f3(K.gold,[[px+f*.4,py-2.2],[px+f*1.6,py+.2],[px-f*.6,py+1.2]],.7);}}
      f3(K.red,[[x-7.6,by-2.8],[x,by-1.6,x+7.6,by-2.8],[x+7.6,by+.2],[x,by+1.4,x-7.6,by+.2]],1.1);if(!bk){f3dot(K.gold,x,by-.7,2,.9);f3dot(K.red2,x,by-.7,.8,0);}}},
  falconer:{
    back(v,K){const {x,by,f,sway}=v,b=v.bk?0:-f*3;f3cape(v,K.c2,11.4,2,[[1,0],[0,1.4],[-1,0]],{sh:7.4});
      // two rows of long banded feathers
      for(const [y,L,n,c] of [[-6,14.6,6,K.fe2],[-10,11.4,5,K.fe]])for(let i=0;i<n;i++){const u=(i/(n-1))*2-1;f3fea(c,K.tip,x+b*.6+u*6.6,by+y,u*.46+(b+sway)*.03,L+Math.sin(now*2.4+i)*.4-Math.abs(u)*1.4,2.5);}
      if(v.bk)f3(K.c,[[x-8,by-14.6],[x+8,by-14.6],[x+7,by-7],[x,by-4.4],[x-7,by-7]],1.2);},
    leg(v,K){f3cuffboot(v,K.fe,0);const {fx,fy}=v;f3l(K.sky,[[fx-3,fy-5.4],[fx+3,fy-5.4]],1.3);},
    arm(v,K){const {sx,sy,x,f,k}=v,o=sx-x>0?1:-1;
      if(k===-f){// the falcon's glove and its perch
        f3vamb(v,K.lea,K.gold,{w:1.6});f3(K.lea2,[[sx-o*3.4,sy+3.6],[sx-o*2.6,sy-3.6,sx+o*3,sy-4],[sx+o*9,sy-3.4],[sx+o*9.4,sy+3],[sx+o*2,sy+2]],1.3);f3(K.lea,[[sx-o*2.6,sy+.8],[sx-o*2,sy-3,sx+o*3,sy-3.2],[sx+o*8,sy-2.6],[sx+o*8.2,sy+.4]],0);f3l(K.gold,[[sx-o*2,sy+1.8],[sx+o*2,sy+.8,sx+o*8.6,sy+1.8]],1.2);}
      else{f3vamb(v,K.lea,K.sky);
        for(const [a,L,c] of [[1.75,11.6,K.fe2],[1.3,12.4,K.fe],[.85,12,K.fe2],[.42,10.6,K.fe]])f3fea(c,K.tip,sx-o*.4,sy-1.4,a,L,2.6,o,1.1);
        f3(K.c,[[sx-o*4,sy+1.6],[sx-o*3,sy-4,sx+o*2,sy-4.4],[sx+o*5.8,sy-2.6,sx+o*5,sy+1.6],[sx+o*1,sy+3.6,sx-o*4,sy+1.6]],1.2);f3dot(K.gold,sx+o*1.4,sy-1,1.4,.8);}},
    torso(v,K){const {x,by,f,bk}=v;for(const k of [-1,1])for(const [a,L,c] of [[.95,8.6,K.fe2],[.5,8.4,K.fe]])f3fea(c,K.tip,x+k*4.4,by-1.4,a,L,2.3,k);
      f3coat(v,K,{c:K.c,cs:K.c2,in:K.lin,lap:K.c,edge:0});if(!bk){for(let i=0;i<2;i++)f3l(K.lea2,[[x-2,by-4.4-i*2.6],[x+2,by-5.6-i*2.6]],.9);f3strap(v,K.lea,2);f3fea(K.sky,K.sky2,x-f*4.6,by-11,-f*.35,6.4,1.5,1,.9);}
      f3(K.sky,[[x-7.6,by-2.6],[x,by-1.4,x+7.6,by-2.6],[x+7.6,by+.4],[x,by+1.6,x-7.6,by+.4]],1.1);if(!bk)f3(K.sky2,[[x+f*4.4,by],[x+f*7,by-.2],[x+f*8+v.sway*.3,by+6.4],[x+f*6+v.sway*.3,by+5],[x+f*4.6+v.sway*.3,by+6.6]],1);if(!bk)f3dot(K.gold,x+f*5,by-.4,1.8,.9);}},
  deadeye:{
    back(v,K){const {x,by,f}=v,H=[[1,2.6],[.62,-.4],[.36,-3.6],[.3,.6],[0,2.2],[-.3,.6],[-.36,-3.6],[-.62,-.4],[-1,2.6]];if(!v.bk)f3quiv(v,K,K.gold);f3cape(v,K.in,16.2,5.8,H,{back:4});f3cape(v,K.c,14.6,4.8,H,{back:4,lw:.9});const P=f3cape(v,'rgba(0,0,0,0)',13.6,3.5,H,{back:4,lw:0});f3l(K.gold,P.slice(2,-1).map(p=>p.slice(-2)),1.3);
      f3collar(v,K.c2,K.gold,8,4.4);if(v.bk){f3sight(K.gold,x+v.sway*.2,by-3.4,2.8,0,1.2);f3quiv(v,K,K.gold);}
      // a small sight hanging in the air beside the aiming eye
      ctx.globalAlpha=.85+.15*Math.sin(now*2.4);f3sight(K.gold,x+f*18.4,by-25+Math.sin(now*1.6)*.7,3.6,now*.5,1.3);ctx.globalAlpha=1;},
    leg(v,K){const {fx,fy}=v;f3(K.st,[[fx-3.7,fy-7.4],[fx,fy-9.6],[fx+3.7,fy-7.4],[fx+3.1,fy-4.8],[fx-3.1,fy-4.8]],1.1);f3l(K.gold,[[fx-2.8,fy-7],[fx,fy-8.4],[fx+2.8,fy-7]],1.1);},
    arm(v,K){const {sx,sy,x,f,k}=v,o=sx-x>0?1:-1,z=k===f?1:.8;f3vamb(v,K.st,K.gold,{w:.3});
      // black blades lapped like arrowheads, each with a gold edge
      for(const [a,b,c] of [[11.4,5.4,K.c2],[14,0,K.c],[13.4,-7,K.st]]){f3(c,[[sx-o*2,sy+b*.35+2.6],[sx-o*1.4,sy+b*.35-3.2],[sx+o*a*.55*z,sy+b*.7-3],[sx+o*a*z,sy+b],[sx+o*a*.5*z,sy+b*.55+3]],1.2);f3l(K.gold,[[sx+o*a*.58*z,sy+b*.7-2],[sx+o*(a-1.3)*z,sy+b-.1],[sx+o*a*.5*z,sy+b*.55+2]],1);}
      f3(K.c,[[sx-o*4,sy+2.6],[sx-o*3.4,sy-3.8,sx+o*1.6,sy-4.2],[sx+o*5,sy-1],[sx+o*3.4,sy+3.4]],1.3);f3dot(K.gold,sx+o*.8,sy-.6,1.5,.8);},
    torso(v,K){const {x,by,f,bk}=v;for(const k of [-1,1]){f3tail(v,k,K.in,0,{len:7.8,w:.8});f3tail(v,k,k===f?K.c2:K.c,K.gold,{len:6});}
      f3coat(v,K,{c:K.c,cs:K.c2,in:K.in,lap:K.c,edge:K.gold});if(!bk){f3dot(K.c2,x,by-6,3.8,1);f3sight(K.gold,x,by-6,2.5,0,1.1);}
      f3belt(v,K,(a,b)=>f3(K.gold,[[a-2.8,b-1.4],[a,b-.6],[a+2.8,b-1.4],[a,b+2.4]],.9));}},
  skywarden:{
    back(v,K){const {x,by,f,bk}=v,t=Math.sin(now*2)*.05;
      // folded wings: long blue-tipped feathers fanning down and out from the shoulder blades
      for(const k of [-1,1]){const q=bk?1:k===f?.82:1.06;for(const [a,L,c] of [[1.8,12.6,K.fe2],[1.46,15.4,K.fe],[1.14,17.6,K.fe2],[.84,18.8,K.fe],[.54,18.8,K.fe2],[.24,17.4,K.fe]])f3fea(c,K.tip,x+k*(bk?3.6:5),by-12.6,a+t*k,L*q,2.9,k,1.1);
        f3(K.gold,[[x+k*2,by-13],[x+k*8,by-17.4,x+k*13.4,by-17.6],[x+k*11,by-13,x+k*3,by-8.4]],1.2);}
      if(bk){f3(K.sky,[[x-4.6,by-14],[x+4.6,by-14],[x+3,by-4],[x,by-1.4],[x-3,by-4]],1.2);f3star(K.gold,x,by-5.4,2.4,.8);}},
    leg(v,K){const {fx,fy}=v;f3(K.c,[[fx-3.7,fy-7.4],[fx,fy-9.4],[fx+3.7,fy-7.4],[fx+3.1,fy-4.8],[fx-3.1,fy-4.8]],1.1);f3l(K.gold,[[fx-2.8,fy-7],[fx,fy-8.2],[fx+2.8,fy-7]],1.1);},
    arm(v,K){const {sx,sy,x}=v,o=sx-x>0?1:-1;f3vamb(v,K.gold,K.sky,{w:.6});
      // a white plate with a gold wing swept over it
      f3(K.c,[[sx-o*4,sy+3],[sx-o*3.2,sy-4,sx+o*2.6,sy-4.4],[sx+o*7.6,sy-3.4,sx+o*9.4,sy+4],[sx+o*2.6,sy+1.8,sx-o*4,sy+3]],1.3);f3l(K.sky,[[sx-o*3,sy+1.7],[sx+o*3,sy+.4,sx+o*8.2,sy+2.4]],1.4);
      f3(K.gold,[[sx-o*2,sy-1],[sx+o*5,sy-1.6,sx+o*13.4,sy-7.6],[sx+o*12.4,sy-3.6],[sx+o*10.4,sy-3],[sx+o*9.6,sy-.4],[sx+o*7.4,sy-.4],[sx+o*3,sy+2,sx-o*2,sy-1]],1.1);f3dot(K.gem,sx+o*.4,sy-1.4,1.3,.8);},
    torso(v,K){const {x,by,f,bk}=v;for(const k of [-1,1]){f3hip(v,k,K.sky,K.gold,6.4,1);f3hip(v,k,K.c,K.gold,3.8,.6);}
      f3chest(v,{st:K.c,st2:K.c2,st3:K.sky},.2);if(!bk){const cx=x,cy=by-5.6;for(const k of [-1,1])f3(K.gold,[[cx+k*.8,cy+2],[cx+k*3,cy+1,cx+k*7,cy-3.4],[cx+k*6.4,cy-.6],[cx+k*5,cy-.2],[cx+k*4.4,cy+1.4],[cx+k*2.6,cy+1.8],[cx+k*.8,cy+3.8]],.9);f3(K.gem,[[cx,cy-2.4],[cx+1.7,cy+.4],[cx,cy+3.4],[cx-1.7,cy+.4]],.9);}
      f3(K.sky,[[x-7.6,by-2.4],[x,by-1.2,x+7.6,by-2.4],[x+7.6,by+.4],[x,by+1.6,x-7.6,by+.4]],1.1);if(!bk){f3(K.sky2,[[x-f*4,by],[x-f*7,by-.2],[x-f*8.4+v.sway*.3,by+7],[x-f*6.2+v.sway*.3,by+5.4],[x-f*4.6+v.sway*.3,by+7]],1);f3dot(K.gold,x-f*5,by-.4,1.9,.9);}}}});
}

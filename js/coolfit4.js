"use strict";
/* ================= new outfits, the Cleric family (v2.3.719, user request: "make every job's outfit look cooler, one family at a
   time"; helpers and the switch window.FIT3_OFF are in js/coolfit1.js, 2 and 3) =================
   Still cloth only, no armour, as the user approved for this family (v2.3.270-274). Before: long white bells with a plate, a heart or
   moons piled in the middle. Now open coats and gowns, boots showing, and one clear idea each:
     Cleric      the dawn healer: a white and sky-blue coat, a capelet cut like small wings, a gold sun
     Templar     the war-priest: navy and white, a lapped pointed mantle with gold hems, a holy book, a sun on the cape
     Oracle      the moon seer: a petal gown, a silk stole floating in a loop behind, the seeing orb
     Dawnknight  the sunrise: a cape that burns from crimson to gold, flame-cut shoulders, a rising sun on the back
     Starseer    the night sky: a midnight cape full of constellations, a thin gold crescent behind, a small orrery
   Looks only; every colour is a field, so the dyes work. */
if(typeof FIT3!=='undefined'&&typeof f3fea==='function'){
Object.assign(FIT3,{
  cleric:{fam:'fit3',job:'cleric',legs:1,body:'#fbf7ec',sleeve:'#fbf7ec',c:'#fdfaf1',cs:'#d9d6cc',c2:'#4aa6e8',c3:'#2468a8',gold:'#f6cc54',gold2:'#a87c20',lin:'#d8eefc',lea:'#9a6a3c',herb:'#6ac05a',pant:'#4a6a90',boot:'#a87242',handc:'#f0dcc0',tall:1},
  templar:{fam:'fit3',job:'templar',legs:1,body:'#24478e',sleeve:'#fbf6e8',c:'#2a54a8',cs:'#1a3570',c2:'#14264e',w:'#fbf6e8',w2:'#d6cdb6',gold:'#f8cc50',gold2:'#a87a1e',sash:'#5ab8f0',lea:'#6e4526',book:'#a8322e',pant:'#1c2c50',boot:'#7c5230',handc:'#6e4526',tall:1},
  oracle:{fam:'fit3',job:'oracle',legs:1,body:'#faf7ff',sleeve:'#faf7ff',c:'#fbf9ff',cs:'#d6cdea',c2:'#a886ec',c3:'#6a4cc0',sil:'#eef3ff',sil2:'#8f9cc0',gold:'#f4dc8c',gem:'#a8e4ff',lea:'#6a4cc0',pant:'#8a72c8',boot:'#c4b0ee',handc:'#eef3ff',tall:1},
  dawnknight:{fam:'fit3',job:'dawnknight',legs:1,body:'#c4242e',sleeve:'#fbf2e0',c:'#cc2832',cs:'#8a1420',c2:'#5c0c18',or:'#ff8a2c',or2:'#ffcc4c',w:'#fbf2e0',w2:'#dccdae',gold:'#ffd050',gold2:'#a8701c',lea:'#4a1a1c',pant:'#3c141c',boot:'#8a4a26',handc:'#4a1a1c',tall:1},
  starseer:{fam:'fit3',job:'starseer',legs:1,body:'#2c3486',sleeve:'#232a70',c:'#323c9c',cs:'#1e2462',c2:'#141842',v:'#6a48b8',w:'#fdf4d8',w2:'#dccfa4',gold:'#ffd35c',gold2:'#a87c22',gem:'#fff2b8',lea:'#141842',pant:'#1c205a',boot:'#b08838',handc:'#ffe9a8',tall:1}});
if(typeof OUTFITS!=='undefined'){OUTFITS.cleric=OUTFITS.cleric||{};for(const j of ['cleric','templar','oracle','dawnknight','starseer']){const K=FIT3[j];Object.defineProperty(K,'old',{value:OUTFITS.cleric[j],enumerable:false});OUTFITS.cleric[j]=K;}}
}
// one cloth layer over a shoulder, ending in two points; d = how far down it hangs
const f3cloth=(v,c,edge,d,w=0)=>{const {sx,sy,x}=v,o=sx-x>0?1:-1;f3(c,[[sx-o*5,sy-2],[sx-o*1,sy-6,sx+o*3.4,sy-5],[sx+o*(8+w),sy-3,sx+o*(10.6+w),sy+3+d],[sx+o*(6.4+w*.6),sy+2+d*.8],[sx+o*3.4,sy+4.6+d],[sx+o*.6,sy+2.4+d*.7],[sx-o*2.6,sy+3.4+d*.8]],1.2);
  if(edge)f3l(edge,[[sx+o*(9.4+w),sy+1.8+d],[sx+o*(6.2+w*.6),sy+.7+d*.8],[sx+o*3.4,sy+3.1+d],[sx+o*.8,sy+1+d*.7],[sx-o*2,sy+1.8+d*.8]],1.2);};
// a sun: pointed rays round a disc; h = only the upper half
const f3sun=(c,c2,x,y,r,n,a=0,h=0,lw=.8)=>{const P=[],N=h?n:n*2;for(let i=0;i<=(h?n*2:N-1);i++){const q=h?Math.PI+i*Math.PI/(n*2):a+i*Math.PI/n,R=i%2===(h?1:0)?r:r*.62;P.push([x+Math.cos(q)*R,y+Math.sin(q)*R]);}f3(c,P,lw);if(!h)f3dot(c2,x,y,r*.4,0);};
if(typeof FIT3_DRAW!=='undefined'){
Object.assign(FIT3_DRAW,{
  cleric:{
    back(v,K){const {x,by}=v,H=[[1,1.4],[.5,-1],[.12,1.6],[0,-3.6],[-.12,1.6],[-.5,-1],[-1,1.4]];f3cape(v,K.c3,13.2,5,H,{sh:7});f3cape(v,K.c2,11.8,4,H,{sh:7,lw:.8});const P=f3cape(v,'rgba(0,0,0,0)',11,2.9,H,{sh:7,lw:0});f3l(K.gold,P.slice(2,-1).map(p=>p.slice(-2)),1.2);
      if(v.bk)f3sun(K.gold,K.c,x+v.sway*.2,by-4.2,3.7,8);},
    leg(v,K){f3cuffboot(v,K.c,K.gold);},
    arm(v,K){f3bell(v,K.c,K.lin,K.gold,.6);const {sx,sy,x}=v,o=sx-x>0?1:-1;
      // a capelet cut like a small folded wing: three soft points
      f3(K.c2,[[sx-o*4,sy+1],[sx+o*3,sy-3.4,sx+o*8.6,sy-1.4],[sx+o*12.4,sy+4],[sx+o*8,sy+3.6],[sx+o*8.4,sy+7.6],[sx+o*4.4,sy+5.4],[sx+o*2.4,sy+8],[sx-o*2,sy+4]],1.2);
      f3(K.c,[[sx-o*5,sy-1],[sx+o*1,sy-6.4,sx+o*7,sy-4.4],[sx+o*11.6,sy],[sx+o*7.2,sy+.4],[sx+o*7,sy+4],[sx+o*3.4,sy+2.2],[sx+o*1,sy+4.6],[sx-o*3,sy+1.6]],1.3);f3l(K.gold,[[sx+o*10.2,sy-.8],[sx+o*6.4,sy-.8],[sx+o*6,sy+2.4],[sx+o*3.2,sy+1],[sx+o*.8,sy+3.2]],1.1);},
    torso(v,K){const {x,by,f,bk}=v;for(const k of [-1,1]){f3tail(v,k,K.c2,0,{len:6.8});f3tail(v,k,k===f?K.cs:K.c,K.gold,{len:5.2,w:-.6});}
      f3coat(v,K,{c:K.c,cs:K.cs,in:K.c2,lap:K.c,edge:K.gold});f3belt(v,K,(a,b)=>f3dot(K.gold,a,b,1.8,.9));if(bk)return;
      const px=x-f*7.4,py=by+1.4;f3(K.herb,[[px-1.6,py-1],[px-2.6,py-3.6,px-.8,py-4.4],[px,py-2.4],[px+1.8,py-4.2],[px+2,py-2,px+1.6,py-1]],.8);f3(K.lea,[[px-2.6,py-1.4],[px+2.6,py-1.4],[px+2.2,py+3],[px-2.2,py+3]],1);f3dot(K.gold,px,py+.6,.8,0);}},
  templar:{
    back(v,K){const {x,by}=v,H=[[1,1.2],[.5,1.8],[.24,-1.4],[0,3],[-.24,-1.4],[-.5,1.8],[-1,1.2]];f3cape(v,K.c2,15.8,6,H,{q:2});f3cape(v,K.c,14.2,5,H,{q:2,lw:.8});const P=f3cape(v,'rgba(0,0,0,0)',13.2,3.8,H,{q:2,lw:0});f3l(K.gold,P.slice(2,-1).map(p=>p.slice(-2)),1.4);f3collar(v,K.w,K.gold,7,4);
      if(v.bk)f3sun(K.gold,K.w,x+v.sway*.2,by-3.4,5,8);},
    leg(v,K){f3cuffboot(v,K.w,K.gold);},
    arm(v,K){f3bell(v,K.w,K.sash,K.gold,-.6);f3cloth(v,K.c2,K.gold,4,.8);f3cloth(v,K.w,0,1.8,.6);f3cloth(v,K.c,K.gold,-1.4,-.4);},
    torso(v,K){const {x,by,f,bk}=v;for(const k of [-1,1]){f3tail(v,k,K.c,K.gold,{len:7,w:.6});f3tail(v,k,K.w,0,{len:4.4,w:-1.6});}
      f3coat(v,K,{c:K.c,cs:K.cs,in:K.w,lap:K.c,edge:K.gold});if(!bk){// the sash across the body and the sun that pins it
        const p=[[x+f*6.6,by-12.8],[x-f*5.8,by-1.6]];f3l(F3_OL,p,4.6);f3l(K.sash,p,3);f3l(K.gold,[[x+f*5.6,by-13.2],[x-f*6.4,by-2.4]],.8);f3sun(K.gold,K.w,x+f*.4,by-6.4,3.5,8);}
      f3belt(v,K,(a,b)=>f3(K.gold,[[a-2.2,b-1.6],[a+2.2,b-1.6],[a+2.2,b+1.6],[a-2.2,b+1.6]],.9));if(bk)return;
      const bx=x-f*8,bb=by+1.8+v.sway*.1;f3(K.book,[[bx-3.2,bb-3],[bx+3.2,bb-3.4],[bx+3.4,bb+3.2],[bx-3,bb+3.6]],1.1);f3l(K.w,[[bx-2.4,bb+2.5],[bx+2.7,bb+2.1]],1);f3sun(K.gold,K.w,bx+.1,bb-.4,2.1,6,0,0,0);}},
  oracle:{
    back(v,K){const {x,by,f,sway}=v,H=[[1,1.6],[.7,.6],[.42,2],[.14,.4],[-.14,2],[-.42,.4],[-.7,1.8],[-1,.8]],t=now*1.7,s=Math.sin(t)*1.3;
      // a silk stole floating out from both shoulders and curling down beside the gown
      for(const k of [-1,1]){const e=s*k;f3(K.c2,[[x+k*5,by-15],[x+k*14,by-24,x+k*20,by-17+e],[x+k*23.6,by-12,x+k*20,by-6],[x+k*18,by-2,x+k*22+sway,by+7+e],[x+k*18.8+sway,by+4.8+e],[x+k*16.4+sway,by+7.6+e],[x+k*13.4,by-2,x+k*16,by-8],[x+k*18.6,by-13,x+k*15,by-16+e],[x+k*12,by-18,x+k*6,by-11.6]],1.2);f3l(K.sil,[[x+k*10,by-17.6],[x+k*17,by-20.4,x+k*19.4,by-14.6+e],[x+k*20.6,by-10,x+k*18.4,by-6],[x+k*16.4,by-2,x+k*18.6+sway,by+3+e]],1.1);}
      f3cape(v,K.c3,13.4,5.4,H,{sh:7,q:1.8});f3cape(v,K.c2,12,4.4,H,{sh:7,q:1.8,lw:.8});
      if(v.bk){// a silver crescent on the back
        ctx.fillStyle=K.sil;ctx.strokeStyle=F3_OL;ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,by-3.6,4.2,-.9,Math.PI+.9);ctx.quadraticCurveTo(x,by-.4,x+4.2*Math.cos(-.9),by-3.6+4.2*Math.sin(-.9));ctx.closePath();ctx.fill();ctx.stroke();for(const [a,b] of [[-7,2],[7,1],[0,-5.4]])f3star(K.gold,x+a,by+b,1.5,0);}
      // the seeing orb with its ring
      const ox=x-f*18.6,oy=by-27.4+Math.sin(now*1.6)*.9,q=now*1.3;f3glow(K.gem,ox,oy,5.6,.5);const rg=(a,b)=>{ctx.strokeStyle=K.sil;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(ox,oy,6,1.9,-.3*f,a,b);ctx.stroke();};rg(Math.PI,7);f3dot(K.gem,ox,oy,3.6,1);f3dot(K.sil,ox-1.2,oy-1.3,1.1,0);rg(0,Math.PI);f3dot(K.gold,ox+Math.cos(q)*6.2,oy+Math.sin(q)*2-Math.cos(q)*1.6*f,1.1,0);},
    leg(v,K){const {fx,fy}=v;f3l(K.sil,[[fx-3,fy-6.6],[fx,fy-5],[fx+3,fy-6.6]],1.4);f3dot(K.gold,fx,fy-5,.8,0);},
    arm(v,K){f3bell(v,K.c,K.c2,K.sil2,1.6);const {sx,sy,x}=v,o=sx-x>0?1:-1;f3(K.c2,[[sx-o*4,sy+1],[sx+o*2,sy-5,sx+o*7,sy-1.6],[sx+o*10,sy+2,sx+o*9.4,sy+6],[sx+o*5,sy+5.4,sx+o*2,sy+3.6],[sx-o*1,sy+3,sx-o*4,sy+1]],1.2);f3(K.c,[[sx-o*4.6,sy-1],[sx+o*1.4,sy-6.4,sx+o*6.4,sy-3.4],[sx+o*9,sy-.6,sx+o*8.6,sy+2.6],[sx+o*4.6,sy+2.4,sx+o*2,sy+.8],[sx-o*1,sy+.6,sx-o*4.6,sy-1]],1.2);f3l(K.sil2,[[sx-o*2,sy-.6],[sx+o*2,sy-.4],[sx+o*7.4,sy+1.2]],1);},
    torso(v,K){const {x,by,f,bk}=v,s=v.sway*.2;// a gown of long petals, parted in front
      for(const [a,w,L,c] of [[8.4,3.4,6.8,K.c3],[6,3.4,7,K.c2],[4.2,3,5.8,K.c]])for(const k of [-1,1])f3(c,[[x+k*(a-4.6),by-1],[x+k*(a-1),by-1.4],[x+k*(a+w),by+2,x+k*(a+1.6)+s,by+L],[x+k*(a-2.4),by+L-2,x+k*(a-4.6),by-1]],1.1);
      f3coat(v,K,{c:K.c,cs:K.cs,in:K.c2,lap:K.c,edge:K.sil2});
      f3(K.c3,[[x-7,by-3],[x,by-1.6,x+7,by-3],[x+7.2,by-.2],[x,by+1.4,x-7.2,by-.2]],1.1);if(bk)return;
      f3l(K.gold,[[x-6.6,by-.6],[x,by+3,x+6.6,by-.6]],.9);ctx.fillStyle=K.sil;ctx.strokeStyle=F3_OL;ctx.lineWidth=.9;ctx.beginPath();ctx.arc(x,by-5.8,3.4,-.7,Math.PI+.7);ctx.quadraticCurveTo(x,by-3.4,x+3.4*Math.cos(-.7),by-5.8+3.4*Math.sin(-.7));ctx.closePath();ctx.fill();ctx.stroke();f3dot(K.gem,x,by-7,1.3,.7);f3star(K.gold,x+f*.2,by-.6,2.2,.8);}},
  dawnknight:{
    back(v,K){const {x,by}=v,H=[[1,2],[.72,-2.4],[.5,1.8],[.24,-2.6],[0,2.8],[-.24,-2.6],[-.5,1.8],[-.72,-2.4],[-1,2]];
      f3cape(v,K.or2,16.6,6.2,H,{q:3});f3cape(v,K.or,15.8,4.6,H,{q:3,lw:0});f3cape(v,K.c,14.8,2.6,H,{q:3,lw:0});f3collar(v,K.cs,K.gold,5,4);
      if(v.bk){f3sun(K.gold,0,x,by+.4,6.4,5,0,1,1);f3l(F3_OL,[[x-7,by+.8],[x+7,by+.8]],2.6);f3l(K.gold,[[x-6.8,by+.8],[x+6.8,by+.8]],1.2);}},
    leg(v,K){f3cuffboot(v,K.w,K.gold);},
    arm(v,K){f3bell(v,K.w,K.or,K.gold,-.2);const {sx,sy,x}=v,o=sx-x>0?1:-1;
      // flame-cut cloth over the shoulder: gold, orange, crimson
      for(const [d,c] of [[2.6,K.or2],[1,K.or],[-1,K.c]])f3(c,[[sx-o*4.6,sy-1+d*.6],[sx-o*1,sy-6+d*.7,sx+o*3.4,sy-5+d*.7],[sx+o*7.6,sy-4+d*.5,sx+o*(12.4+d*.8),sy-8+d*.4],[sx+o*(11.4+d*.4),sy-3+d*.5,sx+o*(8.6+d*.2),sy-.8+d*.7],[sx+o*(12+d*.5),sy+2.8+d],[sx+o*6.8,sy+1.4+d],[sx+o*5.6,sy+5.4+d],[sx+o*2.6,sy+2+d],[sx-o*1,sy+4+d]],d===1?0:1.2);
      f3l(K.gold,[[sx-o*3,sy-1.8],[sx+o*1,sy-4.4,sx+o*6.4,sy-4.4]],1.2);f3sun(K.gold,K.w,sx+o*2.6,sy-1.6,2.6,7,0,0,.8);},
    torso(v,K){const {x,by,f,bk}=v;for(const k of [-1,1]){f3tail(v,k,K.or,0,{len:7.8,w:.8});f3tail(v,k,k===f?K.cs:K.c,K.gold,{len:6.2,w:.2});}
      f3coat(v,K,{c:K.c,cs:K.cs,in:K.w,lap:K.c,edge:K.gold});f3belt(v,K,(a,b)=>f3(K.gold,[[a-2.8,b-1.6],[a,b-.9],[a+2.8,b-1.6],[a+1.4,b+1.4],[a,b+2.2],[a-1.4,b+1.4]],.9));if(bk)return;
      f3glow(K.or,x,by-6,5.4,.6+.3*Math.sin(now*2.2));f3sun(K.gold,K.or,x,by-6,4.1,8,now*.25);}},
  starseer:{
    back(v,K){const {x,by,f,sway}=v,H=[[1,2],[.55,.2],[.14,2.2],[0,-4],[-.14,2.2],[-.55,.2],[-1,2]],b=v.bk?0:-f*3;
      // a thin gold crescent standing behind the shoulders, its horns ending beside the ears
      const cy=by-15,A=-.42,B=Math.PI+.42;ctx.fillStyle=K.gold;ctx.strokeStyle=F3_OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.arc(x,cy,18.6,A,B);ctx.arc(x,cy-5,17.2,B-.28,A+.28,true);ctx.closePath();ctx.fill();ctx.stroke();for(const k of [-f])f3star(K.gem,x+k*17.4,cy-8.6+Math.sin(now*2+k)*.5,2.2,.8);
      f3cape(v,K.gold,16.2,6.2,H,{q:2});f3cape(v,K.v,15.2,5.4,H,{q:2,lw:0});f3cape(v,K.cs,14.8,2.8,H,{q:2,lw:0});
      // constellations
      const Q=v.bk?[[-7,-5],[-4.4,-1.4],[-7.6,1.4],[-4,4],[4,-4.4],[7.4,-1],[4.6,1.8],[8,4.4]]:[[-6,-2],[-8.6,1.6],[-6,4.4]].map(q=>[q[0]*f+f*.5,q[1]]);ctx.globalAlpha=.55;f3l(K.gem,Q.slice(0,4).map(q=>[x+b*.6+q[0]+sway*.4,by+q[1]]),.8);if(v.bk)f3l(K.gem,Q.slice(4).map(q=>[x+q[0]+sway*.4,by+q[1]]),.8);
      Q.forEach((q,i)=>{ctx.globalAlpha=.55+.45*Math.sin(now*2+i*1.7);f3star(K.gem,x+(v.bk?0:b*.6)+q[0]+sway*.4,by+q[1],1.7,0);});ctx.globalAlpha=1;
      // a small orrery over the hand
      const ox=x+f*18.8,oy=by-29+Math.sin(now*1.5)*.8;f3glow(K.gold,ox,oy,5,.45);const rg=(a,b)=>{ctx.strokeStyle=K.gold;ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(ox,oy,5.6,2,.4*f,a,b);ctx.stroke();};rg(Math.PI,7);f3dot(K.gem,ox,oy,2.9,1);rg(0,Math.PI);for(const p of [0,Math.PI]){const q=now*1.2+p,X=Math.cos(q)*5.6,Y=Math.sin(q)*2,c=Math.cos(.4*f),s=Math.sin(.4*f);f3star(K.gold,ox+X*c-Y*s,oy+X*s+Y*c,1.7,.6);}},
    leg(v,K){f3cuffboot(v,K.w,K.gold);},
    arm(v,K){f3bell(v,K.c,K.w,K.gold,1);f3cloth(v,K.v,K.gold,3,.6);f3cloth(v,K.c,K.gold,-.4,0);const {sx,sy,x}=v,o=sx-x>0?1:-1;f3star(K.gem,sx+o*3.4,sy-1.6,2.1,.7);},
    torso(v,K){const {x,by,f,bk}=v;for(const k of [-1,1]){f3tail(v,k,K.v,0,{len:7.6,w:.8});f3tail(v,k,k===f?K.cs:K.c,K.gold,{len:6});}
      f3coat(v,K,{c:K.c,cs:K.cs,in:K.w,lap:K.c,edge:K.gold});f3belt(v,K,(a,b)=>f3star(K.gold,a,b,2.6,.9));if(bk)return;f3l(K.gold,[[x-6.6,by+.2],[x,by+3.4,x+6.6,by+.2]],.9);
      f3glow(K.gem,x,by-6.2,5,.4+.3*Math.sin(now*2.4));f3star(K.gold,x,by-6.2,4.2,1);f3star(K.gem,x,by-6.2,2.2,0);}}});
}
// the masters keep their circle on the ground; the discs, hand stars and healing crosses beside them would cover the new cloth
const f3ClericExtras=()=>{if(typeof JOB_LOOK!=='undefined')for(const j of ['oracle','dawnknight','starseer'])if(JOB_LOOK[j])JOB_LOOK[j]={...JOB_LOOK[j],s:[]};};
f3ClericExtras();if(typeof addEventListener==='function')addEventListener('load',f3ClericExtras);

"use strict";
/* ================= new outfits, the Arcanist family (v2.3.717, user request: "make every job's outfit look cooler, one family at a
   time"; the Warden family is js/coolfit1.js, whose helpers and switch window.FIT3_OFF are used here) =================
   Before, all five were a robe down to the ground like a bell. Now they wear open long coats: fitted at the waist, boots showing in
   front, tails streaming behind, and each its own shoulders:
     Arcanist      the young star mage: indigo coat lined in cream, a pointed star cape on one shoulder, spellbook at the hip
     Stormcaller   the storm runner: blue coat with a lightning hem, gold bolt-shaped shoulder plates, a white scarf in the wind
     Hexweaver     the thread witch: a raised thorn collar, thorn legs arching off one shoulder, ribbons ending in needles
     Tempest Sage  the eye of the storm: white coat with navy and gold, crescent wind blades on both shoulders, a storm eye
     Voidcaller    the starless one: a night cape full of stars, floating void shards, a black hole on the chest
   Looks only; every colour is a field, so the dyes work. */
if(typeof FIT3!=='undefined'&&typeof FIT3_DRAW!=='undefined'){
Object.assign(FIT3,{
  arcanist:{fam:'fit3',job:'arcanist',legs:1,body:'#4a46a8',sleeve:'#4a46a8',c:'#4d49b4',c2:'#2c2a70',lin:'#f4ead2',lin2:'#cdbf9e',gold:'#f4c850',gold2:'#a8781e',gem:'#7fe0ff',lea:'#6a3e26',book:'#a03a34',pant:'#2c2a48',boot:'#7a4a2e',handc:'#6a3e26',tall:1},
  stormcaller:{fam:'fit3',job:'stormcaller',legs:1,body:'#2f62b8',sleeve:'#24498c',c:'#3470cc',c2:'#1b376c',lin:'#eef4fb',lin2:'#b4c4d8',gold:'#ffdc3c',gold2:'#b8860e',gem:'#8fecff',lea:'#8a4e26',pant:'#1c2740',boot:'#2a4470',handc:'#a8622e',tall:1},
  hexweaver:{fam:'fit3',job:'hexweaver',legs:1,body:'#6a2a80',sleeve:'#2c1638',c:'#7a3094',c2:'#3a164a',blk:'#24122e',blk2:'#46285a',em:'#ff5ad8',em2:'#ffc0f2',bone:'#efe4cc',lea:'#24122e',pant:'#2c1638',boot:'#5a2a6e',handc:'#24122e',tall:1},
  tempestsage:{fam:'fit3',job:'tempestsage',legs:1,body:'#f2f5fa',sleeve:'#26366a',c:'#f6f9fd',cs:'#c2cedf',c2:'#26366a',c3:'#16203f',gold:'#ffd24a',gold2:'#b07e18',gem:'#58d4ff',gem2:'#d8f8ff',lea:'#16203f',pant:'#1e2a50',boot:'#e0b048',handc:'#f0c65a',tall:1},
  voidcaller:{fam:'fit3',job:'voidcaller',legs:1,body:'#2a1c4a',sleeve:'#1a1130',c:'#35235e',c2:'#160e2a',c3:'#0c0718',em:'#b070ff',em2:'#e6d0ff',teal:'#4af0d0',sil:'#d6cfe6',sil2:'#8f86a8',lea:'#0c0718',pant:'#1a1130',boot:'#4a3a70',handc:'#8f86a8',tall:1}});
for(const j of ['arcanist','stormcaller','hexweaver','tempestsage','voidcaller']){const K=FIT3[j];if(typeof OUTFITS==='undefined')break;OUTFITS.arcanist=OUTFITS.arcanist||{};Object.defineProperty(K,'old',{value:OUTFITS.arcanist[j],enumerable:false});OUTFITS.arcanist[j]=K;}
}
// (the helpers stand outside the block: the next families' files use them too)
// a fitted jacket: a bright panel in front between two lapels, shaded on the far side
const f3coat=(v,K,o)=>{const {x,by,f,bk}=v,w=7.7,q=5.9;
  f3(o.c,[[x-w,by-13.8],[x,by-12,x+w,by-13.8],[x+w,by-8],[x+q,by-1.6],[x,by-.6],[x-q,by-1.6],[x-w,by-8]],1.3);
  if(bk){f3l(o.edge||K.c2,[[x,by-12],[x,by-1]],1);return;}
  f3(o.cs,[[x+f*2,by-12.6],[x+f*w*.96,by-13.4],[x+f*w*.96,by-8],[x+f*q,by-2],[x+f*2,by-1.2]],0);
  f3(o.in,[[x-4.4,by-13],[x,by-12,x+4.4,by-13],[x+1.9,by-1],[x-1.9,by-1]],1);
  for(const k of [-1,1]){f3(o.lap,[[x+k*3,by-13.4],[x+k*6.6,by-13.2],[x+k*6,by-8.6],[x+k*1.9,by-1.2]],.9);if(o.edge)f3l(o.edge,[[x+k*3.4,by-12.4],[x+k*1.9,by-1.6]],.9);}};
// one front tail of the coat, falling beside the leg and pointed outward; k -1 left, 1 right
const f3tail=(v,k,c,edge,o={})=>{if(F3CUT.tail)return;const {x,by}=v,s=v.sway*.2,L=o.len||6.4,w=o.w||0;f3(c,[[x+k*1.6,by-1],[x+k*6.4,by-1.2],[x+k*(9.6+w),by+2.4,x+k*(11.4+w)+s,by+L],[x+k*(7.6+w)+s,by+L-1.6],[x+k*5+s,by+L+.4],[x+k*3.4,by+2.6]],1.2);
  if(edge)f3l(edge,[[x+k*(10.2+w)+s,by+L-1.3],[x+k*(7.6+w)+s,by+L-2.6],[x+k*5+s,by+L-.9],[x+k*3.7,by+2.4]],1.1);};
const f3bell=(v,c,lin,edge,w=0)=>{const {sx,sy,hx,hy2}=v,a=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);ctx.save();ctx.translate(sx,sy);ctx.rotate(a);
  f3(lin,[[L*.66,-3.6],[L*.96,-4.9-w],[L*1.02,0],[L*.96,4.9+w],[L*.66,3.6]],1);f3(c,[[L*.1,-3.3],[L*.5,-3.4],[L*.86,-5-w],[L*.8,0],[L*.86,5+w],[L*.5,3.4],[L*.1,3.3]],1.1);if(edge)f3l(edge,[[L*.8,-4-w*.8],[L*.74,0],[L*.8,4+w*.8]],1.1);ctx.restore();};
const f3collar=(v,c,edge,h=6,sp=4)=>{if(F3CUT.collar)return;const {x,by}=v;for(const k of [-1,1]){f3(c,[[x+k*4,by-12],[x+k*10,by-13],[x+k*(10+sp),by-15-h],[x+k*8,by-15.4,x+k*4,by-13]],1.2);if(edge)f3l(edge,[[x+k*9.6,by-13.8],[x+k*(9.4+sp),by-13.8-h]],1);}};
const f3star=(c,x,y,r,lw=.8)=>f3(c,[[x,y-r],[x+r*.28,y-r*.28],[x+r,y],[x+r*.28,y+r*.28],[x,y+r],[x-r*.28,y+r*.28],[x-r,y],[x-r*.28,y-r*.28]],lw);
const f3bolt=(c,x,y,s,k,lw=.8)=>f3(c,[[x+k*.8*s,y-3*s],[x-k*1.5*s,y+.5*s],[x-k*.1*s,y+.4*s],[x-k*.9*s,y+3*s],[x+k*1.7*s,y-.7*s],[x+k*.3*s,y-.6*s]],lw);
// one long ribbon streaming behind from the shoulder, waving
const f3ribbon=(v,x0,y0,len,w,c,ph,s,drop=.72)=>{const t=now*3+ph,ex=x0+s*len*.78+v.sway,ey=y0+len*drop+Math.sin(t)*1.6,mx=x0+s*len*.5,my=y0+len*.14+Math.sin(t+1)*1.4;f3(c,[[x0,y0-w*.5],[mx,my-w*.5,ex,ey-w*.6],[ex-s*1.4,ey+w*.3],[ex+s*.6,ey+w*1.1],[mx-s*1,my+w*1.1,x0,y0+w*.7]],1.1);return [ex,ey];};
if(typeof FIT3_DRAW!=='undefined'){
Object.assign(FIT3_DRAW,{
  arcanist:{
    back(v,K){const H=[[1,1],[.52,-1.8],[.14,1.6],[0,-4.4],[-.14,1.6],[-.52,-1.8],[-1,1]];f3cape(v,K.lin2,13.6,5.8,H,{sh:7});f3cape(v,K.c,12.2,4.8,H,{sh:7,lw:.9});const P=f3cape(v,'rgba(0,0,0,0)',11.4,3.6,H,{sh:7,lw:0});f3l(K.gold,P.slice(2,-1).map(p=>p.slice(-2)),1.1);
      f3collar(v,K.c2,K.gold,5,3.4);if(v.bk)f3star(K.gold,v.x+v.sway*.3,v.by-2.6,2.8,.8);},
    leg(v,K){const {fx,fy}=v;f3(K.lin,[[fx-3.5,fy-7.6],[fx,fy-6.4],[fx+3.5,fy-7.6],[fx+3.4,fy-5.2],[fx-3.4,fy-5.2]],1);},
    arm(v,K){const {sx,sy,x,f,k}=v,o=sx-x>0?1:-1;f3bell(v,K.c,K.lin,K.gold);
      if(k===-f){// the star cape on the far shoulder: two pointed layers
        f3(K.c2,[[sx-o*5,sy-1],[sx+o*3,sy-5,sx+o*7.4,sy+1],[sx+o*10.8,sy+7.8],[sx+o*5.6,sy+6],[sx+o*2.4,sy+9],[sx-o*1,sy+5]],1.2);f3(K.c,[[sx-o*5,sy-2.4],[sx+o*3,sy-6.4,sx+o*7,sy-1.6],[sx+o*10.4,sy+4.2],[sx+o*5.4,sy+3],[sx+o*2,sy+5.4],[sx-o*2,sy+2]],1.3);
        f3l(K.gold,[[sx+o*9,sy+2.8],[sx+o*5.2,sy+1.6],[sx+o*2,sy+3.9],[sx-o*1.4,sy+1]],1.2);f3star(K.gold,sx+o*4,sy-1.7,2.1,.7);}
      else{f3(K.c,[[sx-o*3,sy+2.4],[sx-o*2,sy-3,sx+o*2.6,sy-3.2],[sx+o*6.6,sy-2.4,sx+o*7.6,sy+2.6],[sx+o*2,sy+1.4,sx-o*3,sy+2.4]],1.2);f3l(K.gold,[[sx-o*2,sy+1],[sx+o*2,sy+.2,sx+o*6.4,sy+1.2]],1.2);}},
    torso(v,K){const {x,by,f,bk,sway}=v;for(const k of [-1,1])f3tail(v,k,k===f?K.c2:K.c,K.gold);
      f3coat(v,K,{c:K.c,cs:K.c2,in:K.lin,lap:K.c,edge:K.gold});f3belt(v,K,(a,b)=>f3dot(K.gold,a,b,1.9,.9));if(bk)return;
      const p=.7+.3*Math.sin(now*2.6),cy=by-6;f3glow(K.gem,x,cy,3.2,p);f3(K.gem,[[x,cy-3],[x+2,cy],[x,cy+3.2],[x-2,cy]],1);f3(K.lin,[[x-.2,cy-1.8],[x-1.1,cy],[x-.2,cy+.3]],0);
      const bx=x-f*8,bb=by+1.6+sway*.1;f3(K.book,[[bx-3,bb-2.8],[bx+3,bb-3.2],[bx+3.3,bb+3],[bx-2.7,bb+3.4]],1.1);f3l(K.lin,[[bx-2.2,bb+2.3],[bx+2.5,bb+1.9]],1);f3star(K.gold,bx+.1,bb-.4,1.6,0);}},
  stormcaller:{
    back(v,K){const H=[[1,2],[.62,-1.6],[.42,1.2],[.06,-2.4],[-.1,1.8],[-.5,-1.4],[-.66,.8],[-1,2]];f3cape(v,K.c2,14.6,5.8,H,{sh:7,q:3.4,back:4});f3cape(v,K.c,13.4,4.8,H,{sh:7,q:3.4,back:4,lw:.8});const P=f3cape(v,'rgba(0,0,0,0)',12.4,3.6,H,{sh:7,q:3.4,back:4,lw:0});f3l(K.gold,P.slice(2,-1).map(p=>p.slice(-2)),1.3);
      // the scarf: two white tails blown back
      const s=-v.f;if(v.bk)f3bolt(K.gold,v.x,v.by-2.4,1.5,1,1);f3ribbon(v,v.x+s*4,v.by-11,22,3.6,K.lin2,0,s,.42);f3ribbon(v,v.x+s*4,v.by-13,21,3.8,K.lin,1.6,s,.2);},
    leg(v,K){const {fx,fy,f}=v;f3bolt(K.gold,fx+f*.6,fy-4.4,.75,f,0);f3l(K.lin,[[fx-3.2,fy-7],[fx+3.2,fy-7]],1.6);},
    arm(v,K){const {sx,sy,x}=v,o=sx-x>0?1:-1,p=.55+.45*Math.sin(now*4+o);f3vamb(v,K.lea,K.gold);
      // a shoulder plate cut like a lightning bolt
      f3(K.c2,[[sx-o*3,sy+3.4],[sx-o*2,sy-2],[sx+o*5,sy-1.6],[sx+o*8.6,sy+5.4],[sx+o*3.4,sy+3.6]],1.2);
      f3(K.gold2,[[sx-o*4,sy+1.6],[sx-o*2.6,sy-4],[sx+o*6.2,sy-5],[sx+o*5.4,sy-2.4],[sx+o*13,sy-5.8],[sx+o*7.2,sy+2.4],[sx+o*6.8,sy-.2]],1.3);f3(K.gold,[[sx-o*2.8,sy-.2],[sx-o*1.8,sy-3.2],[sx+o*5.2,sy-4],[sx+o*4.6,sy-1.4],[sx+o*10.6,sy-4],[sx+o*7.4,sy-.2],[sx+o*6.2,sy-1.8]],0);
      f3l(K.lin,[[sx-o*1.2,sy-2.6],[sx+o*3.6,sy-3.2]],.9);
      if(p>.9)f3l(K.gem,[[sx+o*12.6,sy-6.4],[sx+o*14.4,sy-8],[sx+o*13.4,sy-9],[sx+o*15.2,sy-11]],1.1);},
    torso(v,K){const {x,by,f,bk}=v,s=v.sway*.2;for(const k of [-1,1]){f3(k===f?K.c2:K.c,[[x+k*1.6,by-1],[x+k*6.4,by-1.2],[x+k*9.4,by+2,x+k*11.6+s,by+6.4],[x+k*9.2+s,by+4.6],[x+k*8.4+s,by+7],[x+k*6+s,by+4.4],[x+k*4.8+s,by+6.4],[x+k*3.4,by+2.4]],1.2);
        f3l(K.gold,[[x+k*10.6+s,by+4.6],[x+k*9+s,by+3.4],[x+k*8.1+s,by+5.5],[x+k*6+s,by+3.1],[x+k*4.8+s,by+4.8]],1.2);}
      f3coat(v,K,{c:K.c,cs:K.c2,in:K.lin,lap:K.c2,edge:K.gold});f3belt(v,K,(a,b)=>f3(K.gold,[[a-1.9,b-1.4],[a+1.9,b-1.4],[a+1.9,b+1.4],[a-1.9,b+1.4]],.9));
      if(!bk){f3dot(K.c2,x,by-5.8,3.6,1);f3l(K.gem,[[x-2.6,by-7.2],[x-1.4,by-8.4]],.9);f3bolt(K.gold,x,by-5.8,1.15,1,0);}
      // the scarf wound round the neck
      f3(K.lin,[[x-7.6,by-14.6],[x,by-10.4,x+7.6,by-14.6],[x+7,by-11.4],[x,by-7.8,x-7,by-11.4]],1.2);}},
  hexweaver:{
    back(v,K){const {x,by,f}=v,s=-f;f3cape(v,K.c2,12.4,5.2,[[1,1],[.7,-2.4],[.45,1.8],[.15,-2],[-.15,1.8],[-.45,-2],[-.7,1.4],[-1,-.6]],{sh:7,q:2.6});
      // two ribbons that end in glowing needles
      for(const [y,l,p,c,d] of [[-5,15,0,K.blk2,.62],[-8,20,1.7,K.c,.3]]){const [ex,ey]=f3ribbon(v,x+s*5,by+y,l,2.6,c,p,s,d);f3glow(K.em,ex+s*1.8,ey+1.6,2.6,.8);f3l(F3_OL,[[ex-s*.4,ey],[ex+s*3.6,ey+3.2]],2.4);f3l(K.em2,[[ex-s*.4,ey],[ex+s*3.6,ey+3.2]],1.1);}
      // a tall thorn collar
      for(const k of [-1,1])f3(K.blk,[[x+k*4,by-12],[x+k*9.4,by-12.6],[x+k*15.4,by-23.4],[x+k*11.6,by-20.6],[x+k*10.6,by-24],[x+k*8,by-17,x+k*4,by-13]],1.2);
      for(const k of [-1,1])f3l(K.em,[[x+k*10,by-14.4],[x+k*13.8,by-21]],1);
      if(v.bk){const w=Math.sin(now*2)*.15;ctx.globalAlpha=.75+w;for(const r of [3,5.6])f3l(K.em,[[x-r*1.1,by-1.6-r*.3],[x-r*.5,by-1.6+r*.32],[x+r*.5,by-1.6+r*.32],[x+r*1.1,by-1.6-r*.3]],.9);for(const u of [-1,-.45,.45,1])f3l(K.em,[[x,by-5],[x+u*6.2,by-1.6+(Math.abs(u)<.9?2.2:-1.7)]],.8);ctx.globalAlpha=1;}},
    leg(v,K){const {fx,fy}=v;for(const d of [6.6,4.4])f3l(K.em,[[fx-2,fy-d],[fx+2,fy-d+1.3]],.9);},
    arm(v,K){const {sx,sy,hx,hy2,x,f,k}=v,o=sx-x>0?1:-1;f3bell(v,K.c,K.blk,K.em,.6);
      if(k===-f){// thorn legs arching off the far shoulder
        for(const [a,b,c,d] of [[4.4,-9,9.4,-15.4],[9.4,-9.4,15,-9.6],[11,-4,16.6,-1.4]])f3(K.blk2,[[sx+o*1,sy-2.6],[sx+o*a,sy+b,sx+o*c,sy+d],[sx+o*(a+2.4),sy+b+4,sx+o*4.4,sy+.6]],1.1);
        f3dot(K.em,sx+o*9.2,sy-14.6,.9,0);f3dot(K.em,sx+o*14.4,sy-9.2,.9,0);f3dot(K.em,sx+o*16,sy-1.8,.9,0);}
      f3(K.blk,[[sx-o*3.4,sy+3],[sx-o*3,sy-3.6,sx+o*2.4,sy-4],[sx+o*6.4,sy-3,sx+o*8.8,sy+4.6],[sx+o*5.4,sy+2.8],[sx+o*3.4,sy+6],[sx+o*1.2,sy+3]],1.3);f3l(K.em,[[sx-o*1.6,sy-.4],[sx+o*.6,sy-2],[sx+o*2.2,sy+.2],[sx+o*4.4,sy-1.4],[sx+o*5.6,sy+1.2]],1);},
    torso(v,K){const {x,by,f,bk}=v,s=v.sway*.2,p=.7+.3*Math.sin(now*2.4);for(const k of [-1,1]){const L=k===f?4.6:7.4;f3(k===f?K.c2:K.c,[[x+k*1.4,by-1],[x+k*6.4,by-1.2],[x+k*9.6,by+2,x+k*11+s,by+L],[x+k*8+s,by+L-2.4],[x+k*6.8+s,by+L+.2],[x+k*5+s,by+L-2.6],[x+k*3.2,by+2.2]],1.2);f3l(K.em,[[x+k*5,by+.6],[x+k*7,by+2]],.9);}
      f3coat(v,K,{c:K.c,cs:K.c2,in:K.blk,lap:K.c,edge:0});f3belt(v,K,(a,b)=>{f3(K.bone,[[a-2,b-1.6],[a+2,b-1.6],[a+1.5,b+.8],[a,b+2.2],[a-1.5,b+.8]],.9);f3dot(K.blk,a-.8,b-.3,.5,0);f3dot(K.blk,a+.8,b-.3,.5,0);});
      if(!bk){for(let i=0;i<3;i++){const y=by-4-i*2.6,w=2+i*.7;f3l(K.em,[[x-w,y],[x+w,y-1.8]],.9);f3l(K.em,[[x+w,y],[x-w,y-1.8]],.9);}ctx.globalAlpha=p*.5;f3dot(K.em,x,by-7,3.6,0);ctx.globalAlpha=1;f3star(K.em2,x,by-7.2,2,.7);}}},
  tempestsage:{
    back(v,K){const {x,by}=v,H=[[1,2.2],[.6,-3],[.36,2],[0,-3.6],[-.36,2],[-.6,-3],[-1,2.2]];f3cape(v,K.c2,16,5.8,H,{q:3,back:4});f3cape(v,K.c,13.8,4.8,H,{q:3,back:4,lw:.9});const P=f3cape(v,'rgba(0,0,0,0)',12.8,3.5,H,{q:3,back:4,lw:0});f3l(K.gold,P.slice(2,-1).map(p=>p.slice(-2)),1.2);
      f3collar(v,K.c2,K.gold,7,4.6);
      if(v.bk){f3dot(K.gold,x,by-3.4,3.2,1);f3dot(K.gem,x,by-3.4,2,0);f3l(K.gem2,[[x-1.3,by-3.2],[x,by-5,x+1.2,by-3.4]],.8);}},
    leg(v,K){const {fx,fy}=v;f3(K.c,[[fx-3.6,fy-7],[fx,fy-9.4],[fx+3.6,fy-7],[fx+3,fy-5],[fx-3,fy-5]],1.1);f3dot(K.gem,fx,fy-6.8,.9,0);},
    arm(v,K){const {sx,sy,x}=v,o=sx-x>0?1:-1,q=Math.sin(now*2+o)*.6;f3bell(v,K.c,K.c2,K.gold,.4);
      // two crescent wind blades standing off the shoulder
      f3(K.gold,[[sx+o*2,sy+3],[sx+o*13.4,sy+4,sx+o*16.4,sy-5.4+q],[sx+o*13,sy+8,sx+o*3.6,sy+6.4]],1.1);f3(K.gem,[[sx+o*3,sy-.4],[sx+o*12,sy-2.6,sx+o*11.8,sy-13.6+q],[sx+o*17.4,sy-2,sx+o*6.4,sy+3.6]],1.2);f3l(K.gem2,[[sx+o*8.6,sy+.2],[sx+o*13.4,sy-3.4,sx+o*13,sy-9.6+q]],1);
      f3(K.c,[[sx-o*4,sy+2.8],[sx-o*3.2,sy-4.2,sx+o*2.6,sy-4.6],[sx+o*7.4,sy-3.6,sx+o*9.4,sy+3.6],[sx+o*2.6,sy+1.6,sx-o*4,sy+2.8]],1.3);f3(K.cs,[[sx+o*2,sy+1.8],[sx+o*4.6,sy-2,sx+o*6.6,sy-2],[sx+o*8.4,sy-.4,sx+o*8.8,sy+2.8],[sx+o*5,sy+1.6,sx+o*2,sy+1.8]],0);
      f3l(K.gold,[[sx-o*3,sy+1.5],[sx+o*3,sy+.2,sx+o*8.4,sy+2.2]],1.3);f3dot(K.gold,sx+o*2,sy-1.8,1.3,.7);},
    torso(v,K){const {x,by,f,bk}=v;for(const k of [-1,1]){f3tail(v,k,K.c2,0,{len:7.6,w:.8});f3tail(v,k,k===f?K.cs:K.c,K.gold,{len:5.8});}
      f3coat(v,K,{c:K.c,cs:K.cs,in:K.c2,lap:K.c,edge:K.gold});f3belt(v,K,(a,b)=>f3(K.gold,[[a-2.6,b-1.6],[a,b-.8],[a+2.6,b-1.6],[a+1.4,b+1.2],[a,b+2.2],[a-1.4,b+1.2]],.9));if(bk)return;
      // the eye of the storm: a gem with the wind turning inside
      const cy=by-6,t=now*2.6;f3glow(K.gem,x,cy,5.8,.7+.3*Math.sin(now*2));f3dot(K.gold,x,cy,3.7,1.1);f3dot(K.c3,x,cy,2.6,0);ctx.lineWidth=1.1;ctx.strokeStyle=K.gem;for(const a of [0,2.1,4.2]){ctx.beginPath();ctx.arc(x,cy,1.8,t+a,t+a+1.3);ctx.stroke();}f3dot(K.gem2,x,cy,.8,0);}},
  voidcaller:{
    back(v,K){const {x,by,sway}=v,H=[[1,2.4],[.74,-2.6],[.5,2],[.2,-3],[-.05,2.6],[-.35,-2.4],[-.6,1.8],[-.8,-2],[-1,2.4]];f3cape(v,K.em,16.4,5.8,H,{q:2.2,back:4,sh:8.4});f3cape(v,K.c2,15,5.2,H,{q:2.2,back:4,lw:0});
      // stars inside the cape
      const b=v.bk?0:-v.f*3;for(let i=0;i<(v.bk?11:9);i++){const a=Math.sin(i*12.99+3)*43758.5,r=a-Math.floor(a),q=(i*.618+.13)%1,py=by-9+q*13,w=6+(py-by+15)*.38,px=x+b+(r*2-1)*w+sway*.5;ctx.globalAlpha=.35+.65*Math.abs(Math.sin(now*1.6+i*1.9));ctx.fillStyle=i%4?K.em2:K.teal;const z=i%3?.6:1;ctx.fillRect(px-z*.5,py-z*1.4,z,z*2.8);ctx.fillRect(px-z*1.4,py-z*.5,z*2.8,z);}ctx.globalAlpha=1;
      for(const k of [-1,1])f3(K.c,[[x+k*4,by-12],[x+k*10,by-12.6],[x+k*14.8,by-22],[x+k*10,by-18.4],[x+k*8,by-16,x+k*4,by-13]],1.2);for(const k of [-1,1])f3l(K.sil,[[x+k*10.2,by-14],[x+k*13.6,by-20]],1);},
    leg(v,K){const {fx,fy}=v;f3(K.sil2,[[fx-3.4,fy-7.4],[fx,fy-5.6],[fx+3.4,fy-7.4],[fx+3.2,fy-5],[fx,fy-3.4],[fx-3.2,fy-5]],1);},
    arm(v,K){const {sx,sy,x}=v,o=sx-x>0?1:-1;f3bell(v,K.c,K.c3,K.em,.8);
      f3(K.c,[[sx-o*3.6,sy+2.8],[sx-o*3,sy-3.8,sx+o*2.6,sy-4.2],[sx+o*7,sy-3.4,sx+o*9.6,sy+4.4],[sx+o*6,sy+2.6],[sx+o*4.4,sy+5.6],[sx+o*1.4,sy+2.4]],1.3);f3l(K.sil,[[sx-o*2,sy+1],[sx+o*2,sy-.4,sx+o*7,sy+1.6]],1.2);
      // void shards floating over the shoulder
      for(const [a,b,h,w,p] of [[6.4,-9.4,5.4,2.4,0],[11.8,-5,4.4,2,1.4],[14.6,1.2,3.2,1.6,2.8]]){const X=sx+o*a,Y=sy+b+Math.sin(now*2+p+o)*.9;f3glow(K.em,X,Y,h*.95,.55);f3(K.em,[[X,Y-h],[X+w,Y-.4],[X+o*.4,Y+h*.9],[X-w,Y-.4]],1.1);f3(K.c3,[[X+o*.3,Y-h*.7],[X+o*w*.8,Y-.3],[X+o*.4,Y+h*.6]],0);f3l(K.em2,[[X-o*.4,Y-h*.6],[X-o*w*.55,Y-.4]],.8);}},
    torso(v,K){const {x,by,f,bk}=v;for(const k of [-1,1]){f3tail(v,k,K.c3,0,{len:7.4,w:.6});f3tail(v,k,k===f?K.c2:K.c,K.em,{len:5.6});}
      f3coat(v,K,{c:K.c,cs:K.c2,in:K.c3,lap:K.sil2,edge:K.sil});f3belt(v,K,(a,b)=>f3(K.sil,[[a,b-2.2],[a+2.4,b],[a,b+2.2],[a-2.4,b]],.9));if(bk)return;
      // a small black hole with a tilted ring of light
      const cy=by-6.2;f3glow(K.em,x,cy,6,.7+.3*Math.sin(now*2.2));const ring=(a,b)=>{ctx.strokeStyle=K.em2;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(x,cy,5,1.7,-.35*f,a,b);ctx.stroke();};ring(Math.PI,Math.PI*2);f3dot(K.c3,x,cy,2.9,0);ctx.strokeStyle=K.teal;ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,cy,2.9,0,7);ctx.stroke();ring(0,Math.PI);}}});
// the masters keep their circle on the ground; the hand lightning and the hoop at the waist would only cover the new coats
const f3MageExtras=()=>{if(typeof JOB_LOOK!=='undefined')for(const j of ['tempestsage','voidcaller'])if(JOB_LOOK[j])JOB_LOOK[j]={...JOB_LOOK[j],s:[]};};
f3MageExtras();if(typeof addEventListener==='function')addEventListener('load',f3MageExtras);
}

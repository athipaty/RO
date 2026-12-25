"use strict";
/* ================= new outfits, the Shade family (v2.3.720, user request: "make every job's outfit look cooler, one family at a
   time"; helpers and the switch window.FIT3_OFF are in js/coolfit1.js to 4) =================
   Before: dark on dark, with a snake, a belt or tanks in front of the body. Now lighter mid-tones with a bright edge, and one clear idea:
     Shade       the dusk thief: two crossed daggers on the back, one hard leather shoulder, split tails, the family's red scarf
     Nightblade  the moonlit blade: a long sword across the back, lapped lacquer shoulders tied in crimson, a crescent cape
     Venomancer  the viper: a collar flared like a cobra's hood, fangs on the shoulders, a flask of venom, a scaled cape
     Soulreaper  the harvester: a scythe on the back, a skull on one shoulder, a torn cape lined in crimson, red souls
     Plaguelord  the miasma lord: glowing slime running over the shoulders, thorns, two tanks, a ragged coat edged in lime
   Looks only; every colour is a field, so the dyes work. */
if(typeof FIT3!=='undefined'&&typeof f3cloth==='function'){
Object.assign(FIT3,{
  shade:{fam:'fit3',job:'shade',body:'#2f7484',sleeve:'#8d99a8',c:'#34808f',cs:'#1c4c58',c2:'#143640',st:'#dfe6ee',st2:'#8d99a8',red:'#d23038',red2:'#8a1a2a',lea:'#7a4e30',lea2:'#4a2e1c',gold:'#d8a850',pant:'#2c3440',boot:'#5a3e2c',handc:'#4a2e1c',tall:1},
  nightblade:{fam:'fit3',job:'nightblade',body:'#30407c',sleeve:'#26305c',c:'#364a90',cs:'#1f2b58',c2:'#141c3c',st:'#e8eef8',st2:'#94a2c0',red:'#e0303c',red2:'#8e1420',lin:'#e8eef8',lea:'#141c3c',gold:'#e0b050',pant:'#202848',boot:'#3c4668',handc:'#26305c',tall:1},
  venomancer:{fam:'fit3',job:'venomancer',body:'#3c8a3e',sleeve:'#2a5a30',c:'#46a046',cs:'#256a30',c2:'#17421f',v:'#8a4cc8',v2:'#54288a',em:'#9cff48',em2:'#e6ffb8',bone:'#f6eed6',gls:'#d8f0f4',gold:'#d8a850',lea:'#4a2e5a',pant:'#2c2840',boot:'#54288a',handc:'#4a2e5a',tall:1},
  soulreaper:{fam:'fit3',job:'soulreaper',body:'#34323e',sleeve:'#26242e',c:'#3e3c4a',cs:'#282630',c2:'#17161c',red:'#e02a38',red2:'#7e101c',em:'#ff4a58',em2:'#ffd0d4',bone:'#f4ecd8',bone2:'#c4b696',st:'#e4e8f0',st2:'#8c94a4',lea:'#17161c',pant:'#26242e',boot:'#3e3c4a',handc:'#17161c',tall:1},
  plaguelord:{fam:'fit3',job:'plaguelord',body:'#5a3288',sleeve:'#3c2060',c:'#663a9c',cs:'#40246a',c2:'#24123e',em:'#b8ff3c',em2:'#f0ffb8',em3:'#6cc81e',vi:'#d070ff',gls:'#e0f0f4',gold:'#d8a850',lea:'#24123e',pant:'#2c1a48',boot:'#4c5a24',handc:'#24123e',tall:1}});
if(typeof OUTFITS!=='undefined'){OUTFITS.shade=OUTFITS.shade||{};for(const j of ['shade','nightblade','venomancer','soulreaper','plaguelord']){const K=FIT3[j];Object.defineProperty(K,'old',{value:OUTFITS.shade[j],enumerable:false});OUTFITS.shade[j]=K;}}
}
// a blade on the back: from the hilt (x,y) at angle a (0 = pointing down), mirrored by o
const f3blade=(x,y,a,o,L,w,c,hilt,cap,curve=0)=>{ctx.save();ctx.translate(x,y);ctx.scale(o,1);ctx.rotate(a);f3(c,[[-w,0],[w,0],[w+curve,L*.6,w*.2+curve*.5,L]],1.1);f3(hilt,[[-1.6,-7],[1.6,-7],[1.6,0],[-1.6,0]],1.1);f3(cap,[[-3.4,-1.2],[3.4,-1.2],[3,1],[-3,1]],.9);f3dot(cap,0,-7.6,1.6,.9);f3l(cap,[[-1.2,-4.8],[1.2,-3.6]],.8);ctx.restore();};
const f3vial=(x,y,c,cap)=>{f3(c,[[x-1.4,y-1],[x+1.4,y-1],[x+1.4,y+2.6],[x,y+3.6],[x-1.4,y+2.6]],.9);f3(cap,[[x-1.5,y-2.4],[x+1.5,y-2.4],[x+1.5,y-.8],[x-1.5,y-.8]],.7);};
if(typeof FIT3_DRAW!=='undefined'){
Object.assign(FIT3_DRAW,{
  shade:{
    back(v,K){const {x,by}=v,H=[[1,1.4],[.66,-2],[.36,1],[0,-3.4],[-.36,1],[-.66,-2],[-1,1.4]];const D=()=>{for(const k of [-1,1])f3blade(x+k*11.4,by-18.4,.8,k,33,2.6,K.st,K.lea,K.gold);};
      if(!v.bk)D();f3cape(v,K.c2,11.6,4.6,H,{sh:7,q:3});f3cape(v,K.c,10.4,3.6,H,{sh:7,q:3,lw:.8});{const q=-v.f;f3ribbon(v,x+q*4,by-10,25,3,K.red2,0,q,.34);f3ribbon(v,x+q*4,by-12,24,3.2,K.red,1.6,q,.1);}if(v.bk){D();f3(K.lea,[[x-4,by-9],[x,by-11.4],[x+4,by-9],[x,by-5.4]],1.1);f3dot(K.gold,x,by-8.4,1.2,.7);}},
    leg(v,K){const {fx,fy}=v;f3cuffboot(v,K.st2,0);f3l(K.lea2,[[fx-3,fy-6.8],[fx+3,fy-5.4]],1);},
    arm(v,K){const {sx,sy,hx,hy2,x,f,k}=v,o=sx-x>0?1:-1,a=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);ctx.save();ctx.translate(sx,sy);ctx.rotate(a);for(const d of [.3,.45])f3l(K.lea2,[[L*d-.8,-2],[L*d+.8,2]],.9);ctx.restore();f3vamb(v,K.lea,K.st);
      if(k===-f){// one hard leather shoulder, three lapped blades with a silver edge
        for(const [d,w,c] of [[4.6,9.4,K.lea2],[1.8,11.4,K.lea2],[-1,12.6,K.lea]]){f3(c,[[sx-o*3.6,sy+d+1],[sx-o*2.4,sy+d-4.4,sx+o*3.4,sy+d-4.2],[sx+o*w,sy+d-3],[sx+o*(w-3.4),sy+d+2.4],[sx+o*2,sy+d+1.2]],1.2);f3l(K.st,[[sx+o*(w-1.6),sy+d-2.2],[sx+o*(w-3.8),sy+d+1.3],[sx+o*2.6,sy+d+.2]],1);}f3dot(K.gold,sx+o*1.2,sy-3,1.1,.7);}
      else{f3(K.c,[[sx-o*3,sy+2.4],[sx-o*2,sy-3,sx+o*2.6,sy-3.2],[sx+o*6.6,sy-2.4,sx+o*8,sy+3],[sx+o*2,sy+1.4,sx-o*3,sy+2.4]],1.2);f3l(K.st,[[sx-o*2,sy+1],[sx+o*2,sy+.2,sx+o*6.8,sy+1.6]],1.1);}},
    torso(v,K){const {x,by,f,bk}=v;for(const k of [-1,1])f3tail(v,k,k===f?K.cs:K.c,K.st,{len:6});f3coat(v,K,{c:K.c,cs:K.cs,in:K.c2,lap:K.c,edge:0});f3belt(v,K,(a,b)=>f3(K.st,[[a-2,b-1.5],[a+2,b-1.5],[a+1.3,b+1.6],[a-1.3,b+1.6]],.9));if(bk)return;
      for(let i=0;i<3;i++){const px=x+f*(3.6+i*1.9),py=by-.2-i*.25;f3(K.st,[[px-.8,py],[px+.8,py],[px+f*.7,py+4.6]],.8);f3dot(K.red,px,py-1.4,.9,.6);}const bx=x-f*5.4;f3(K.lea,[[bx-2.1,by-.4],[bx+2.1,by-.4],[bx+1.8,by+3.2],[bx-1.8,by+3.2]],1);f3dot(K.gold,bx,by+1.1,.7,0);}},
  nightblade:{
    back(v,K){const {x,by,f}=v,s=-f,H=[[1,2],[.7,-1.6],[.4,1.4],[.1,-2.6],[-.2,1.6],[-.55,-1.8],[-1,2]];const D=()=>f3blade(x-f*12.6,by-22,.86,-f,35,1.9,K.st,K.red,K.gold,3);
      if(!v.bk)D();f3cape(v,K.c2,13.4,5.4,H,{sh:7.4,q:3});f3cape(v,K.c,12,4.4,H,{sh:7.4,q:3,lw:.8});if(v.bk){const cy=by-1.4;ctx.fillStyle=K.st;ctx.strokeStyle=F3_OL;ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,cy,4,.7,Math.PI*2-.7);ctx.quadraticCurveTo(x-1.6,cy,x+4*Math.cos(.7),cy+4*Math.sin(.7));ctx.closePath();ctx.fill();ctx.stroke();D();}
      f3ribbon(v,x+s*5,by-1.2,23,2.6,K.red2,0,s,.26);f3ribbon(v,x+s*5,by-2.4,21,2.8,K.red,1.5,s,.04);},
    leg(v,K){const {fx,fy}=v;f3cuffboot(v,K.st2,0);f3l(K.red,[[fx-3,fy-5.4],[fx+3,fy-5.4]],1.3);},
    arm(v,K){f3vamb(v,K.cs,K.red,{w:.3});const {sx,sy,x}=v,o=sx-x>0?1:-1;
      // four lapped lacquer strips laced with crimson, the top one swept to a point
      for(const [d,w] of [[5.6,7.6],[3,8.8],[.4,10]]){f3(d>4?K.cs:K.c,[[sx-o*2.8,sy+d-1.6],[sx+o*(w-1.4),sy+d-2.4],[sx+o*w,sy+d+1.6],[sx-o*2,sy+d+1.8]],1.1);f3l(K.st,[[sx-o*1.4,sy+d+.8],[sx+o*(w-1),sy+d+.6]],.9);}
      f3l(K.red,[[sx+o*1.4,sy-.6],[sx+o*1.4,sy+6]],1.1);f3l(K.red,[[sx+o*5.4,sy-.6],[sx+o*5.2,sy+5.6]],1.1);
      f3(K.c,[[sx-o*4,sy+1],[sx-o*3,sy-4.2,sx+o*2.6,sy-4.4],[sx+o*7,sy-4,sx+o*13.2,sy-7.4],[sx+o*11.6,sy-1.8,sx+o*9,sy+.6]],1.3);f3l(K.st,[[sx-o*3,sy-.1],[sx+o*8.2,sy-.5],[sx+o*10.6,sy-2,sx+o*11.6,sy-5]],1.2);f3dot(K.gold,sx+o*1.8,sy-2.3,1.2,.7);},
    torso(v,K){const {x,by,f,bk}=v;for(const k of [-1,1])f3tail(v,k,k===f?K.cs:K.c,K.st2,{len:6.8,w:.2});
      f3coat(v,K,{c:K.c,cs:K.cs,in:K.lin,lap:K.c,edge:K.st2});if(!bk)f3(K.c,[[x-f*6.4,by-13],[x-f*2.6,by-13],[x+f*4.6,by-1.6],[x+f*.4,by-1.6]],1);if(!bk)f3l(K.st,[[x-f*3.2,by-12.4],[x+f*3.8,by-2]],1.1);
      f3(K.red,[[x-7.6,by-3.2],[x,by-1.8,x+7.6,by-3.2],[x+7.6,by+.4],[x,by+1.8,x-7.6,by+.4]],1.1);f3l(K.red2,[[x-7,by-1.2],[x,by+.2,x+7,by-1.2]],.8);if(bk)return;f3star(K.st,x+f*.6,by-.6,3.3,1);f3dot(K.cs,x+f*.6,by-.6,.8,0);}},
  venomancer:{
    back(v,K){const {x,by,f}=v,H=[[1,1.6],[.6,-.4],[.3,1.4],[0,3],[-.3,1.4],[-.6,-.4],[-1,1.6]];
      const F=()=>{ctx.save();ctx.translate(x-f*15.4,by-15);ctx.scale(f*.92,.92);ctx.rotate(-.34);f3(K.gls,[[-1.8,-13],[1.8,-13],[1.8,-8.4],[7,-4.4,5.8,1],[4,5,0,5],[-4,5,-5.8,1],[-7,-4.4,-1.8,-8.4]],1.3);f3(K.em,[[-5.6,-1.6],[0,-.6+Math.sin(now*2)*.5,5.6,-1.6],[5.6,4.2,0,4.4],[-5.6,4.2,-5.6,-1.6]],0);for(let i=0;i<3;i++){const q=(now*.5+i/3)%1;f3dot(K.em2,(i-1)*2.2,3.4-q*5,.8,0);}f3(K.v,[[-2.4,-16],[2.4,-16],[2,-12.6],[-2,-12.6]],1);f3l('rgba(255,255,255,.8)',[[-3.6,-4],[-4.2,-.6]],1.1);ctx.restore();};
      // the collar: a cobra's hood flared behind the neck
      f3(K.c2,[[x-6,by-10],[x-17.4,by-11,x-17.4,by-18.6],[x-16,by-24,x-9,by-25],[x+9,by-25],[x+16,by-24,x+17.4,by-18.6],[x+17.4,by-11,x+6,by-10]],1.3);for(const k of [-1,1]){f3(K.c,[[x+k*7,by-11],[x+k*15.8,by-12.4,x+k*15.8,by-18.6],[x+k*14.4,by-22.6,x+k*9,by-23.6]],0);for(const [a,b] of [[-14.6,14.2],[-17.8,15],[-21,13.8]])f3l(K.em,[[x+k*(b-3.4),by+a+.8],[x+k*b,by+a]],1.1);}
      if(!v.bk)F();f3cape(v,K.v2,13.6,5.4,H,{sh:7});f3cape(v,K.c,12.4,4.2,H,{sh:7,lw:.8});
      if(v.bk){for(let r=0;r<(F3CUT.cape?2:4);r++)for(let i=0;i<=r+1;i++){const px=x+(i-(r+1)/2)*4.4+v.sway*.2,py=by-7.4+r*3.3;f3l(K.c2,[[px-1.9,py],[px,py+3,px+1.9,py]],1);}F();}},
    leg(v,K){f3cuffboot(v,K.v,K.em);},
    arm(v,K){f3vamb(v,K.lea,K.em,{w:.4});const {sx,sy,x}=v,o=sx-x>0?1:-1;
      // two fangs under a scaled plate
      f3(K.bone,[[sx+o*2.4,sy-1],[sx+o*9.4,sy-2,sx+o*13.8,sy+5.8],[sx+o*7.6,sy+4.6,sx+o*3,sy+3]],1.1);f3(K.bone,[[sx+o*2.6,sy-3.4],[sx+o*11,sy-5.4,sx+o*15.4,sy+.6],[sx+o*9,sy+.6,sx+o*4,sy+1]],1.1);
      f3(K.c,[[sx-o*4,sy+3.4],[sx-o*3.4,sy-4,sx+o*2,sy-4.6],[sx+o*7.4,sy-4.2,sx+o*8.2,sy-.4],[sx+o*6.4,sy+3.8,sx-o*4,sy+3.4]],1.3);for(const [a,b] of [[0,-2],[3.6,-2.2],[1.6,.6],[5,.3]])f3l(K.cs,[[sx+o*(a-1.5),sy+b-.8],[sx+o*a,sy+b+1.8,sx+o*(a+1.5),sy+b-.8]],1);f3l(K.em,[[sx-o*3,sy+2.3],[sx+o*4.4,sy+2.6,sx+o*7,sy-.2]],1.1);},
    torso(v,K){const {x,by,f,bk}=v;for(const k of [-1,1])f3tail(v,k,k===f?K.cs:K.c,K.v,{len:6.4});f3coat(v,K,{c:K.c,cs:K.cs,in:K.v2,lap:K.c,edge:K.em});
      f3(K.v,[[x-7.6,by-2.8],[x,by-1.6,x+7.6,by-2.8],[x+7.6,by+.2],[x,by+1.4,x-7.6,by+.2]],1.1);if(bk)return;f3vial(x-f*5.6,by+.6,K.em,K.gold);f3vial(x-f*2,by+1.1,'#ff7ad0',K.gold);f3dot(K.gold,x+f*3.6,by-.9,1.9,.9);f3dot(K.em,x+f*3.6,by-.9,.8,0);
      for(const k of [-1,1])f3(K.bone,[[x+k*.6,by-8],[x+k*2.6,by-8.4],[x+k*1.6,by-4.2]],.8);}},
  soulreaper:{
    back(v,K){const {x,by,f}=v,H=[[1,2.6],[.8,-2.6],[.56,1.6],[.3,-3],[.04,2.6],[-.24,-2.4],[-.5,2],[-.76,-2.8],[-1,2.6]];
      // the scythe: the shaft across the back, the blade standing off beside the shoulder
      const S=()=>{ctx.save();ctx.translate(x,by-10);ctx.scale(-f,1);f3l(F3_OL,[[-13,15],[13.6,-14.6]],3.8);f3l(K.bone2,[[-13,15],[13.6,-14.6]],1.9);f3(K.st,[[12,-18.4],[24,-16.8,25.8,3.4],[20,-8.4,11,-11]],1.3);f3l(K.em,[[14.4,-11],[21.4,-7.6,24.6,.6]],1.2);f3(K.red,[[10.6,-15.6],[14.6,-18.6],[16.4,-15.2],[12.6,-11.6]],1.1);ctx.restore();};
      if(!v.bk)S();f3cape(v,K.red2,15.6,6,H,{q:2.8,back:4});f3cape(v,K.c,14,4.6,H,{q:2.8,back:4,lw:.8});const P=f3cape(v,'rgba(0,0,0,0)',13.2,3.6,H,{q:2.8,back:4,lw:0});f3l(K.red,P.slice(2,-1).map(p=>p.slice(-2)),1);
      f3collar(v,K.cs,K.red,6,4);if(v.bk){// a rib cage in bone
        f3l(K.bone,[[x,by-7],[x,by+3]],1.5);for(let i=0;i<3;i++)for(const k of [-1,1])f3l(K.bone,[[x,by-5+i*3],[x+k*(5.4-i),by-5.6+i*3,x+k*(5.6-i*1.1),by-2.4+i*3]],1.3);S();}
      for(let i=0;i<3;i++){const a=now*.9+i*2.1,px=x+Math.cos(a)*18,py=by-9+Math.sin(a*1.4)*9;f3glow(K.em,px,py,3.2,.7);f3(K.em,[[px,py-3.4],[px+2,py-.6,px+1.2,py+1],[px,py+2,px-1.2,py+1],[px-1.8,py-.4,px,py-3.4]],0);f3dot(K.em2,px,py+.2,.7,0);}},
    leg(v,K){const {fx,fy}=v;f3(K.bone,[[fx-3.4,fy-6.6],[fx-1.4,fy-9],[fx+1.4,fy-9],[fx+3.4,fy-6.6],[fx+1.8,fy-4.8],[fx-1.8,fy-4.8]],1);f3l(K.c2,[[fx-1.2,fy-6.8],[fx-.6,fy-6.2]],1);f3l(K.c2,[[fx+1.2,fy-6.8],[fx+.6,fy-6.2]],1);},
    arm(v,K){f3vamb(v,K.c,K.bone,{w:.4});const {sx,sy,x,f,k}=v,o=sx-x>0?1:-1;
      for(const [d,w,c] of [[4,9.4,K.cs],[1,11.4,K.c]])f3(c,[[sx-o*3.6,sy+d+1],[sx-o*2.6,sy+d-4.6,sx+o*3,sy+d-4.6],[sx+o*w,sy+d-3.4],[sx+o*(w-2),sy+d-.2],[sx+o*(w-1),sy+d+3.4],[sx+o*5,sy+d+1.6]],1.2);
      if(k===-f){// the skull on the shoulder
        const X=sx+o*5.4,Y=sy-1.8;f3(K.bone,[[X-5,Y-.4],[X-5,Y-6,X,Y-6.2],[X+5,Y-6,X+5,Y-.4],[X+4,Y+2],[X+2.8,Y+2],[X+2.6,Y+4.6],[X-2.6,Y+4.6],[X-2.8,Y+2],[X-4,Y+2]],1.3);for(const q of [-1,1]){f3dot(K.c2,X+q*2.2,Y-.6,1.6,0);f3dot(K.em,X+q*2.2,Y-.6,.75,0);}f3(K.c2,[[X-.7,Y+1.8],[X+.7,Y+1.8],[X,Y+.6]],0);for(const q of [-1,.2,1.4])f3l(K.c2,[[X+q-.2,Y+3],[X+q-.2,Y+4.4]],.7);}
      else{f3(K.bone,[[sx+o*3,sy-3],[sx+o*7.4,sy-5.4,sx+o*8.8,sy-11],[sx+o*12,sy-5,sx+o*8.4,sy-.6]],1.1);f3(K.bone,[[sx+o*7.6,sy-1],[sx+o*11.6,sy-1.6,sx+o*14.6,sy-5],[sx+o*14,sy+1.6,sx+o*7.6,sy+2.6]],1.1);f3(K.c,[[sx-o*4,sy+2],[sx-o*3,sy-4,sx+o*2.6,sy-4.4],[sx+o*8.4,sy-3.4,sx+o*8.8,sy+2.6],[sx+o*3,sy+1,sx-o*4,sy+2]],1.3);f3l(K.red,[[sx-o*3,sy+.9],[sx+o*3,sy,sx+o*7.8,sy+1.3]],1.1);}},
    torso(v,K){const {x,by,f,bk}=v,s=v.sway*.2;if(!F3CUT.tail)for(const k of [-1,1]){f3tail(v,k,K.red2,0,{len:7.8,w:.8});f3(k===f?K.cs:K.c,[[x+k*1.6,by-1],[x+k*6.4,by-1.2],[x+k*9.6,by+2,x+k*11.4+s,by+6.2],[x+k*9+s,by+3.6],[x+k*8+s,by+6.6],[x+k*6.2+s,by+3.4],[x+k*4.8+s,by+5.6],[x+k*3.4,by+2.2]],1.2);}
      f3coat(v,K,{c:K.c,cs:K.cs,in:K.c2,lap:K.c,edge:K.red});if(!bk)for(let i=0;i<3;i++)for(const k of [-1,1])f3l(K.bone,[[x+k*.7,by-3.4-i*2.5],[x+k*(2.6+i*.5),by-3.8-i*2.5,x+k*(3+i*.6),by-5.2-i*2.5]],1.2);
      f3(K.red,[[x-7.6,by-2.8],[x,by-1.6,x+7.6,by-2.8],[x+7.6,by],[x,by+1.2,x-7.6,by]],1.1);if(!bk){f3dot(K.bone,x,by-.8,2,.9);f3dot(K.em,x,by-.8,.9,0);}}},
  plaguelord:{
    back(v,K){const {x,by}=v,H=[[1,2.4],[.76,-2],[.5,1.8],[.26,-2.6],[0,2],[-.26,-2.6],[-.5,1.8],[-.76,-2],[-1,2.4]];
      // two short tanks behind the shoulders
      const T=()=>{for(const k of [-1,1]){ctx.save();ctx.translate(x+k*13.6,by-16.6);ctx.rotate(k*.42);f3(K.gls,[[-3.6,-9],[3.6,-9],[3.6,8],[-3.6,8]],1.2);const l=-4+Math.sin(now*2+k)*.5;f3(k<0?K.em:K.vi,[[-3,l],[3,l],[3,7.4],[-3,7.4]],0);for(let i=0;i<2;i++){const q=(now*.6+i*.5+(k>0?.25:0))%1;f3dot(K.em2,i*2.4-1.2,5-q*8,.8,0);}f3l('rgba(255,255,255,.85)',[[-2,-6.6],[-2,3]],1);f3(K.gold,[[-4.4,-11],[4.4,-11],[4.4,-8.4],[-4.4,-8.4]],1.1);ctx.restore();}};
      if(!v.bk)T();f3cape(v,K.c2,15.4,5.8,H,{back:4});f3cape(v,K.c,14,4.6,H,{back:4,lw:.8});const P=f3cape(v,'rgba(0,0,0,0)',13,3.4,H,{back:4,lw:0});f3l(K.em,P.slice(2,-1).map(p=>p.slice(-2)),1.3);f3collar(v,K.c2,K.em,5,4);
      if(v.bk){T();const y=by-2.4;f3glow(K.em,x,y,5.4,.4);for(let i=0;i<3;i++){const a=-Math.PI/2+i*Math.PI*2/3;ctx.strokeStyle=K.em;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x+Math.cos(a)*2.4,y+Math.sin(a)*2.4,2.4,a-2,a+2);ctx.stroke();}}},
    leg(v,K){const {fx,fy}=v;f3cuffboot(v,K.c,0);f3(K.em,[[fx-3.4,fy-8],[fx+3.4,fy-8],[fx+2.8,fy-5.4],[fx+1.4,fy-6.6],[fx,fy-4.4],[fx-1.6,fy-6.6],[fx-3,fy-5.8]],.8);},
    arm(v,K){f3bell(v,K.c,K.c2,K.em,.2);const {sx,sy,x}=v,o=sx-x>0?1:-1,q=Math.sin(now*2+o);
      for(const [a,b,c,d] of [[10,-3.4,15.6,-4.4]]){f3(K.c2,[[sx+o*1.6,sy-1.6],[sx+o*a,sy+b,sx+o*c,sy+d],[sx+o*(a+2.8),sy+b+5,sx+o*6.4,sy+1]],1.1);f3dot(K.em,sx+o*(c-.3),sy+d+1,.9,0);}
      f3(K.c,[[sx-o*4,sy+4],[sx-o*3.4,sy-3.6,sx+o*2.6,sy-4],[sx+o*8.6,sy-3.4,sx+o*10.4,sy+4.8],[sx+o*6,sy+3.4],[sx+o*3.6,sy+6.4],[sx+o*.6,sy+3.8]],1.3);
      // slime running down over it
      f3(K.em3,[[sx-o*4,sy+.4],[sx-o*3,sy-5,sx+o*2.6,sy-5.2],[sx+o*8.4,sy-4.6,sx+o*9.4,sy+.6],[sx+o*9.4,sy+4.4+q,sx+o*8,sy+4+q],[sx+o*6.8,sy+3,sx+o*6.4,sy+.8],[sx+o*5.6,sy+.4,sx+o*5,sy+2],[sx+o*4.6,sy+6.4-q,sx+o*3.2,sy+6-q],[sx+o*2,sy+5,sx+o*1.8,sy+1.4],[sx-o*0,sy+.2,sx-o*1,sy+2.4],[sx-o*3,sy+3.6,sx-o*4,sy+.4]],1.2);
      f3(K.em,[[sx-o*3,sy-.8],[sx-o*2,sy-4,sx+o*2.6,sy-4.2],[sx+o*7.4,sy-3.8,sx+o*8.2,sy-.4],[sx+o*5,sy-1.4,sx+o*3.4,sy+.6],[sx+o*1,sy-1,sx-o*3,sy-.8]],0);f3l(K.em2,[[sx-o*.4,sy-3],[sx+o*2.6,sy-3.4,sx+o*4.6,sy-2.8]],1.1);},
    torso(v,K){const {x,by,f,bk}=v,s=v.sway*.2;if(!F3CUT.tail)for(const k of [-1,1]){const P=[[x+k*11.4+s,by+6.4],[x+k*9+s,by+3.8],[x+k*7.8+s,by+6.8],[x+k*6+s,by+3.4],[x+k*4.8+s,by+5.4]];f3(k===f?K.cs:K.c,[[x+k*1.6,by-1],[x+k*6.4,by-1.2],[x+k*9.6,by+2,P[0][0],P[0][1]],...P.slice(1),[x+k*3.4,by+2.2]],1.2);f3l(K.em,P.map(p=>[p[0]-k*.4,p[1]-1.3]),1.1);}
      f3coat(v,K,{c:K.c,cs:K.cs,in:K.c2,lap:K.c,edge:K.em});f3belt(v,K,0);if(bk)return;f3vial(x-4.6,by-.2,K.em,K.gold);f3vial(x+4.6,by-.2,K.vi,K.gold);const p=.6+.4*Math.sin(now*2.6);f3glow(K.em,x,by-1,4,p*.8);f3dot(K.gold,x,by-.6,2.6,1);f3dot(K.em,x,by-.6,1.5,0);
      f3l(K.em,[[x-1.6,by-9.4],[x+1.2,by-7.4],[x-1,by-5.4],[x+.8,by-3.6]],1.2);}}});
}
// the skull and the souls are part of the Soulreaper's outfit now, and the Plaguelord's bubbles are in the tanks; the circles stay
const f3ShadeExtras=()=>{if(typeof JOB_LOOK!=='undefined')for(const j of ['soulreaper','plaguelord'])if(JOB_LOOK[j])JOB_LOOK[j]={...JOB_LOOK[j],s:[]};};
f3ShadeExtras();if(typeof addEventListener==='function')addEventListener('load',f3ShadeExtras);

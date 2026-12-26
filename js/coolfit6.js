"use strict";
/* ================= new outfits, the Forgehand family (v2.3.721, user request: "make every job's outfit look cooler, one family at a
   time"; the last of the six; helpers and the switch window.FIT3_OFF are in js/coolfit1.js to 5) =================
   Before: tools, stones and coins hung in a heap over the belt and the legs. Now the tools sit on the back and the clothes show:
     Forgehand    the young smith: a big hammer on the back, one riveted leather shoulder, orange gloves, a split apron
     Runesmith    the rune carver: a slate coat with glowing teal marks, a stone slab on one shoulder, a rune hammer
     Coinbreaker  the lucky trader: a burgundy tailcoat with gold buttons and fringed shoulders, a green sash, a coin in the air
     Forgemaster  the molten master: lapped scorched leather with glowing seams (no armour, as approved), a cracked molten hammer
     Goldlord     the golden rogue, kept on the look the user asked to keep (v2.3.279): the big G coin shoulder, the purple coat,
                  the red cloth on the arm, the blue jeans, the chain; now with a swept coat and a cape hung with coins
   Looks only; every colour is a field, so the dyes work. */
if(typeof FIT3!=='undefined'&&typeof f3blade==='function'){
Object.assign(FIT3,{
  forgehand:{fam:'fit3',job:'forgehand',body:'#3f78b4',sleeve:'skin',c:'#4684c4',cs:'#2a5486',c2:'#1d3a60',lea:'#b06c34',lea2:'#754420',lea3:'#4a2a16',cop:'#f09a4a',cop2:'#a85c22',st:'#c6ced8',st2:'#7c8694',or:'#ff7a24',or2:'#ffd060',glv:'#e8602a',glv2:'#a83a16',red:'#d23c34',pant:'#3c3a48',boot:'#6a4228',handc:'#e8602a',tall:1},
  runesmith:{fam:'fit3',job:'runesmith',body:'#4c5c78',sleeve:'#3a465c',c:'#566a8c',cs:'#364460',c2:'#222c42',sto:'#a8b2c0',sto2:'#6c7686',em:'#4ff4e0',em2:'#d4fffa',cop:'#e08c48',cop2:'#98561f',lea:'#6a4028',lea2:'#40261a',pant:'#2a3244',boot:'#6a4028',handc:'#40261a',tall:1},
  coinbreaker:{fam:'fit3',job:'coinbreaker',body:'#a02840',sleeve:'#fbf4e2',c:'#ac2c46',cs:'#741a30',c2:'#4c0f20',lin:'#fbf4e2',lin2:'#d8cba8',gold:'#ffd250',gold2:'#ae7c1c',gr:'#2fa060',gr2:'#1c6a3e',lea:'#7a4a28',lea2:'#4e2c18',pant:'#2e2a38',boot:'#5a3420',handc:'#fbf4e2',tall:1},
  forgemaster:{fam:'fit3',job:'forgemaster',body:'#4e3e3c',sleeve:'#3a2e2e',c:'#5e4a46',cs:'#3e302e',c2:'#241b1c',ir:'#5c5a66',ir2:'#34323c',em:'#ff8a2a',em2:'#ffe07a',em3:'#e0401c',gold:'#e8b04a',gold2:'#94651e',lea:'#241b1c',lea2:'#7a5238',pant:'#2e2628',boot:'#5a4038',handc:'#241b1c',tall:1},
  goldlord:{fam:'fit3',job:'goldlord',body:'#6a2c92',sleeve:'#fbf6ea',c:'#7634a4',cs:'#4c1c70',c2:'#2e0f48',lin:'#fbf6ea',gold:'#ffd94e',gold2:'#b88320',gold3:'#fff2b0',red:'#e02c3c',red2:'#941824',lea:'#2e0f48',pant:'#3f78c4',pant2:'#27508a',boot:'#4c1c70',handc:'#ffd94e',tall:1}});
if(typeof OUTFITS!=='undefined'){OUTFITS.forgehand=OUTFITS.forgehand||{};for(const j of ['forgehand','runesmith','coinbreaker','forgemaster','goldlord']){const K=FIT3[j];Object.defineProperty(K,'old',{value:OUTFITS.forgehand[j],enumerable:false});OUTFITS.forgehand[j]=K;}}
}
// a great hammer across the back, its head standing off beside the far shoulder; deco draws on the head (12 wide, 18 long, middle 0,0)
const f3hammer=(v,c,c2,wood,band,deco,L=29)=>{if(F3CUT.hammer)return;const {x,by,f}=v;ctx.save();ctx.translate(x-f*14.4,by-18.6);ctx.scale(-f*.92,.92);ctx.rotate(.72);f3(wood,[[-1.6,4],[1.6,4],[1.6,L],[-1.6,L]],1.2);f3dot(band,0,L,2.2,1);
  f3(c,[[-9.4,-5],[-7.4,-6.8],[7.4,-6.8],[9.4,-5],[9.4,4.6],[7.4,6.4],[-7.4,6.4],[-9.4,4.6]],1.5);f3(c2,[[-8.6,1.4],[8.6,1.4],[8.6,4.4],[7,5.7],[-7,5.7],[-8.6,4.4]],0);f3(band,[[-2.4,-7.4],[2.4,-7.4],[2.4,7],[-2.4,7]],1);if(deco)deco();ctx.restore();};
// a coin seen at an angle (w 1 = facing us), with the family's G when it is big enough
const f3coin=(K,x,y,r,w=1,g=0)=>{if(!(x===x))return;ctx.save();ctx.translate(x,y);ctx.scale(Math.max(.18,Math.abs(w)),1);f3dot(K.gold,0,0,r,1);ctx.strokeStyle=K.gold2;ctx.lineWidth=.9;ctx.beginPath();ctx.arc(0,0,r*.72,0,7);ctx.stroke();if(g){ctx.lineWidth=r*.24;ctx.beginPath();ctx.arc(0,0,r*.4,-.75,-Math.PI*2+.1,true);ctx.lineTo(0,.2);ctx.stroke();}ctx.restore();};
const f3rune=(c,x,y,s,n,lw=1.2)=>f3l(c,[[[-.6,2],[-.6,-2],[.9,-.6],[-.6,.4]],[[-1.2,-2],[0,0],[1.2,-2]],[[0,2],[0,-2],[1.2,-.8]],[[-1.1,1.8],[0,-1.8],[1.1,1.8]]][n%4].map(p=>[x+p[0]*s,y+p[1]*s]),lw);
if(typeof FIT3_DRAW!=='undefined'){
Object.assign(FIT3_DRAW,{
  forgehand:{
    back(v,K){const {x,by,f}=v,s=-f,H=()=>f3hammer(v,K.st,K.st2,K.lea,K.cop,()=>f3l('rgba(255,255,255,.85)',[[-7,-4.6],[-3.6,-4.6]],1.2));if(!v.bk)H();
      f3ribbon(v,x+s*4,by-12,15,2.8,K.red,0,s,.3);f3cape(v,K.lea2,10.8,3.4,[[1,.4],[.4,1.6],[-.4,1.6],[-1,.4]],{sh:7});if(v.bk){f3(K.lea,[[x-7,by-13],[x+7,by-13],[x+8,by-1],[x,by+1.4],[x-8,by-1]],1.2);H();}},
    leg(v,K){f3cuffboot(v,K.lea,K.cop);const {fx,fy,f}=v;f3(K.cop,[[fx+f*1,fy-2],[fx+f*4.4,fy-1.6],[fx+f*4.6,fy+.8],[fx+f*1.2,fy+.8]],.8);},
    arm(v,K){const {sx,sy,hx,hy2,x,f,k}=v,o=sx-x>0?1:-1;f3(K.lin||'#f0e6d0',[[sx-o*2,sy-1],[sx+o*4.6,sy+.4],[sx+o*4.2,sy+4.4],[sx-o*1.6,sy+3.6]],1.1);f3vamb(v,K.glv,K.or2,{w:1.3});
      if(k===f){// the riveted smith's shoulder
        for(const [d,w,c] of [[4.4,9,K.lea3],[1.4,10.6,K.lea2],[-1.6,11.6,K.lea]])f3(c,[[sx-o*4,sy+d+1.4],[sx-o*3,sy+d-4.4,sx+o*2.8,sy+d-4.4],[sx+o*(w-1),sy+d-4,sx+o*w,sy+d+2.6],[sx+o*4,sy+d+1,sx-o*4,sy+d+1.4]],1.3);f3l(K.cop,[[sx-o*3,sy-1.2],[sx+o*4,sy-1.8,sx+o*10.4,sy-.2]],1.3);for(const a of [0,3.8,7.4])f3dot(K.cop,sx+o*a,sy-3.6+a*.12,1.1,.7);}
      else{f3(K.c,[[sx-o*3.4,sy+1.8],[sx-o*2.4,sy-3.4,sx+o*2.6,sy-3.6],[sx+o*6.6,sy-2.8,sx+o*7,sy+1.8],[sx+o*2,sy+3,sx-o*3.4,sy+1.8]],1.2);f3l(K.cs,[[sx-o*2,sy+1],[sx+o*2,sy+1.8,sx+o*6,sy+.8]],1);}},
    torso(v,K){const {x,by,f,bk}=v;for(const k of [-1,1])f3tail(v,k,k===f?K.lea2:K.lea,K.cop,{len:6});
      f3coat(v,K,{c:K.c,cs:K.cs,in:K.lea,lap:K.c,edge:0});if(!bk){// the bib of the apron, its straps and a stitched flame
        f3(K.lea,[[x-5,by-10],[x+5,by-10],[x+6,by-1],[x-6,by-1]],1.2);f3(K.lea2,[[x+f*1.6,by-9.6],[x+f*4.6,by-9.6],[x+f*5.5,by-1.4],[x+f*1.6,by-1.4]],0);for(const k of [-1,1]){f3l(K.lea2,[[x+k*4.4,by-10],[x+k*6,by-13.6]],2);f3dot(K.cop,x+k*4,by-8.8,.9,.6);}
        f3(K.or,[[x-.4,by-8.4],[x+3,by-5.6,x+1.9,by-3.2],[x,by-1.8,x-1.9,by-3.2],[x-2.6,by-5,x-1.4,by-6],[x-.6,by-6.4,x-.4,by-8.4]],.8);f3(K.or2,[[x+.2,by-5.4],[x+1.4,by-3.6,x,by-2.7],[x-1.3,by-3.5,x+.2,by-5.4]],0);
        f3(K.red,[[x-7,by-14.4],[x,by-11,x+7,by-14.4],[x+5,by-11.4],[x,by-9.4,x-5,by-11.4]],1);}
      f3belt(v,K,(a,b)=>f3(K.cop,[[a-2.1,b-1.6],[a+2.1,b-1.6],[a+2.1,b+1.6],[a-2.1,b+1.6]],.9));if(!bk){const p=x+f*5.4;f3(K.st,[[p-1,by],[p+.2,by-.4],[p+2.2,by+5],[p+.8,by+5]],.8);f3(K.st2,[[p+2,by],[p+.8,by-.4],[p-1.2,by+5],[p+.2,by+5]],.8);}}},
  runesmith:{
    back(v,K){const {x,by}=v,p=.65+.35*Math.sin(now*2.2),H=[[1,1.4],[.6,-.8],[.2,1.4],[-.2,1.4],[-.6,-.8],[-1,1.4]],M=()=>f3hammer(v,K.sto,K.sto2,K.lea,K.cop,()=>{ctx.globalAlpha=p;f3rune(K.em,-5.8,-.8,1.5,0,1.5);f3rune(K.em,5.8,-.8,1.5,3,1.5);ctx.globalAlpha=1;},v.bk?17:29);
      if(!v.bk)M();f3cape(v,K.c2,13.4,5.2,H,{sh:7});f3cape(v,K.c,12.2,4.2,H,{sh:7,lw:.8});const P=f3cape(v,'rgba(0,0,0,0)',11.4,3,H,{sh:7,lw:0});f3l(K.cop,P.slice(2,-1).map(q=>q.slice(-2)),1.2);f3collar(v,K.cs,K.cop,4.4,3);
      if(v.bk){ctx.globalAlpha=p;f3glow(K.em,x,by-2,5,.5);for(const [a,n] of [[-5,1],[0,0],[5,3]])f3rune(K.em,x+a,by-1.6,a?1.1:1.6,n,1.4);ctx.globalAlpha=1;M();}},
    leg(v,K){f3cuffboot(v,K.sto,K.em);},
    arm(v,K){const {sx,sy,x,f,k}=v,o=sx-x>0?1:-1,p=.65+.35*Math.sin(now*2.2+o);f3vamb(v,K.lea,K.em,{w:.7});
      if(k===f){// a slab of rune stone strapped to the shoulder
        f3(K.lea2,[[sx-o*3,sy+5],[sx+o*7,sy+7.4],[sx+o*9.4,sy+2.6],[sx-o*2,sy]],1.2);f3(K.sto,[[sx-o*4,sy+2.4],[sx-o*4.6,sy-3],[sx+o*.6,sy-6],[sx+o*7.4,sy-6.8],[sx+o*12,sy-3.4],[sx+o*11.2,sy+3],[sx+o*4.6,sy+3.8]],1.4);f3(K.sto2,[[sx-o*3.4,sy+1.7],[sx-o*3.6,sy-.4],[sx+o*4.4,sy+1],[sx+o*11.2,sy-.4],[sx+o*10.6,sy+2.4],[sx+o*4.6,sy+3.1]],0);
        ctx.globalAlpha=p;f3glow(K.em,sx+o*4,sy-2.4,4.6,.5);f3rune(K.em,sx+o*1.6,sy-2,1.1,2,1.4);f3rune(K.em,sx+o*6.4,sy-2.4,1.1,1,1.4);ctx.globalAlpha=1;}
      else{f3(K.c,[[sx-o*3.4,sy+2.4],[sx-o*2.4,sy-3.6,sx+o*2.6,sy-3.8],[sx+o*7.4,sy-3,sx+o*8.6,sy+3.2],[sx+o*2,sy+1.4,sx-o*3.4,sy+2.4]],1.2);f3l(K.cop,[[sx-o*2.4,sy+1.1],[sx+o*2,sy+.2,sx+o*7.4,sy+1.8]],1.3);ctx.globalAlpha=p;f3rune(K.em,sx+o*3.4,sy-1.6,.75,3,1.2);ctx.globalAlpha=1;}},
    torso(v,K){const {x,by,f,bk}=v,p=.65+.35*Math.sin(now*2.2);for(const k of [-1,1])f3tail(v,k,k===f?K.cs:K.c,K.cop,{len:6.6});f3coat(v,K,{c:K.c,cs:K.cs,in:K.lea2,lap:K.c,edge:K.cop});
      f3belt(v,K,0);if(bk)return;ctx.globalAlpha=p;if(!F3CUT.tail)for(const k of [-1,1])f3rune(K.em,x+k*7.4+v.sway*.15,by+2.4,.75,k+2,1.1);ctx.globalAlpha=1;
      f3(K.sto,[[x-3,by-9.4],[x+3,by-9.4],[x+3.2,by-4.4],[x,by-2],[x-3.2,by-4.4]],1.1);ctx.globalAlpha=p;f3rune(K.em,x,by-5.4,1,3,1.4);ctx.globalAlpha=1;f3dot(K.cop,x,by-.6,2,.9);f3dot(K.em,x,by-.6,.9,0);}},
  coinbreaker:{
    back(v,K){const {x,by,f}=v,H=[[1,1.6],[.6,2.6],[.2,-.4],[0,-5.6],[-.2,-.4],[-.6,2.6],[-1,1.6]];f3cape(v,K.c2,12.8,5.4,H,{sh:7});f3cape(v,K.c,11.6,4.4,H,{sh:7,lw:.8});const P=f3cape(v,'rgba(0,0,0,0)',10.8,3.2,H,{sh:7,lw:0});f3l(K.gold,P.slice(2,-1).map(q=>q.slice(-2)),1.2);f3collar(v,K.c,K.gold,6.6,3.8);
      f3ribbon(v,x-f*4,by-1.4,17,2.8,K.gr2,0,-f,.42);f3ribbon(v,x-f*4,by-2.2,16,3,K.gr,1.5,-f,.2);if(v.bk){for(const k of [-1,1])f3dot(K.gold,x+k*2.6,by-1.2,1.2,.7);}
      // the lucky coin, tossed and caught beside the head
      const q=(now*.55)%1,h=Math.sin(q*Math.PI);f3coin(K,x+f*18.4,by-17-h*12,3.8,Math.cos(now*7),0);},
    leg(v,K){f3cuffboot(v,K.lea,K.gold);},
    arm(v,K){const {sx,sy,x}=v,o=sx-x>0?1:-1;f3bell(v,K.c,K.lin,K.gold,-1);
      // a gold shoulder board with a fringe
      for(let i=0;i<5;i++)f3l(i%2?K.gold2:K.gold,[[sx+o*(1.4+i*2),sy+.6],[sx+o*(2+i*2.2),sy+5+Math.sin(now*2.4+i)*.3]],1.5);f3l(F3_OL,[[sx+o*11,sy+.4],[sx+o*12,sy+4.6]],1);
      f3(K.c,[[sx-o*4,sy+1.8],[sx-o*3,sy-4,sx+o*2.6,sy-4.4],[sx+o*7.6,sy-4.4],[sx+o*11.6,sy-1.4],[sx+o*10.6,sy+1.8],[sx+o*3,sy+.8,sx-o*4,sy+1.8]],1.3);f3l(K.gold,[[sx-o*2.8,sy-.2],[sx+o*3,sy-1.4,sx+o*10,sy+.2]],1.5);f3dot(K.gold,sx+o*1.6,sy-2.9,1.1,.7);},
    torso(v,K){const {x,by,f,bk}=v;for(const k of [-1,1])f3tail(v,k,k===f?K.cs:K.c,K.gold,{len:7,w:.2});f3coat(v,K,{c:K.c,cs:K.cs,in:K.lin,lap:K.c,edge:K.gold});
      if(!bk){f3(K.gr,[[x-1.8,by-11.8],[x+1.8,by-11.8],[x+1,by-9.6],[x+1.8,by-5.4],[x,by-3.8],[x-1.8,by-5.4],[x-1,by-9.6]],.9);for(const k of [-1,1])for(const d of [-8.6,-5])f3dot(K.gold,x+k*(4.8+d*.12),by+d,1,.6);}
      f3(K.gr,[[x-7.6,by-3],[x,by-1.8,x+7.6,by-3],[x+7.6,by+.2],[x,by+1.4,x-7.6,by+.2]],1.1);if(bk)return;f3l(K.gold,[[x-f*1,by-.2],[x+f*3.6,by+4,x+f*7,by-.6]],1.1);
      const px=x-f*7.8,py=by+2;f3(K.lea,[[px-1.8,py-2.6],[px+1.8,py-2.6],[px+4.6,py+1,px+3,py+4],[px,py+5.2,px-3,py+4],[px-4.6,py+1,px-1.8,py-2.6]],1.2);f3l(K.gold,[[px-1.8,py-2.2],[px+1.8,py-2.2]],1.4);f3coin(K,px,py+1.6,1.9);f3dot(K.gold,x+f*.4,by-.7,1.8,.9);}},
  forgemaster:{
    back(v,K){const {x,by}=v,p=.65+.35*Math.sin(now*2.4),H=[[1,1.4],[.7,-2.2],[.4,1.6],[.1,-2],[-.2,1.8],[-.5,-1.8],[-.75,1],[-1,-.4]],M=()=>f3hammer(v,K.ir,K.ir2,K.lea2,K.gold,()=>{ctx.globalAlpha=p;f3l(K.em3,[[-8.6,-2],[-6.2,-.6],[-5,-3.4],[-3.2,-1.4]],2.6);f3l(K.em3,[[8.6,-3],[6,-1],[5.4,2.4],[3.2,1]],2.6);ctx.globalAlpha=1;f3l(K.em2,[[-8.6,-2],[-6.2,-.6],[-5,-3.4],[-3.2,-1.4]],1.1);f3l(K.em2,[[8.6,-3],[6,-1],[5.4,2.4],[3.2,1]],1.1);},v.bk?17:29);
      if(!v.bk)M();f3cape(v,K.em3,14.4,5.4,H,{q:3,back:4});f3cape(v,K.em,13.8,4.4,H,{q:3,back:4,lw:0});f3cape(v,K.cs,13,3.2,H,{q:3,back:4,lw:0});f3collar(v,K.c,K.em,4.6,3.8);
      if(v.bk){// an anvil burnt into the leather
        const y=by-1.6;f3glow(K.em,x,y,6,.45*p);f3(K.em,[[x-5.4,y-3],[x+5.4,y-3],[x+2.6,y-.4],[x+1.8,y+.6],[x+3.2,y+2.6],[x-3.2,y+2.6],[x-1.8,y+.6],[x-2.4,y-.6]],1);M();}
      for(let i=0;i<4;i++){const q=(now*.5+i*.27)%1,px=x+Math.sin(i*4.7+q*3)*14,py=by+2-q*26;ctx.globalAlpha=(1-q)*.95;ctx.fillStyle=i%2?K.em:K.em2;ctx.fillRect(px-.7,py-.7,1.4,1.4);}ctx.globalAlpha=1;},
    leg(v,K){f3cuffboot(v,K.lea2,K.gold);const {fx,fy,f}=v;f3(K.gold,[[fx+f*1,fy-2],[fx+f*4.4,fy-1.6],[fx+f*4.6,fy+.8],[fx+f*1.2,fy+.8]],.8);},
    arm(v,K){const {sx,sy,x,f,k}=v,o=sx-x>0?1:-1,p=.85+.15*Math.sin(now*2.4+o);f3vamb(v,K.c2,K.em,{w:1.6});
      // three thick lapped hides, each scorched along its hem
      for(const [d,w,c] of [[5,9.6,K.c2],[1.8,11.8,K.cs],[-1.6,12.8,K.c]]){f3(c,[[sx-o*4,sy+d+1.6],[sx-o*3.2,sy+d-4.6,sx+o*3,sy+d-4.8],[sx+o*(w-2.4),sy+d-4.6],[sx+o*w,sy+d-1.4],[sx+o*(w-1.6),sy+d+2.6],[sx+o*4,sy+d+1.2]],1.3);ctx.globalAlpha=p;f3l(K.em,[[sx-o*2.8,sy+d+.5],[sx+o*4,sy+d+.1],[sx+o*(w-2.2),sy+d+1.4],[sx+o*(w-1),sy+d-1.2]],1.2);ctx.globalAlpha=1;}
      f3dot(K.gold,sx+o*1,sy-3.6,1.2,.7);f3dot(K.gold,sx+o*6,sy-3.8,1.2,.7);},
    torso(v,K){const {x,by,f,bk}=v,p=.65+.35*Math.sin(now*2.4);for(const k of [-1,1]){f3tail(v,k,K.c2,0,{len:7.4,w:.6});f3tail(v,k,k===f?K.cs:K.c,K.em,{len:6});}
      f3coat(v,K,{c:K.c,cs:K.cs,in:K.c2,lap:K.lea2,edge:0});if(!bk){for(const k of [-1,1]){f3l(F3_OL,[[x+k*6.4,by-13],[x,by-6]],3.8);f3l(K.lea2,[[x+k*6.4,by-13],[x,by-6]],2.3);}
        f3glow(K.em,x,by-5.8,5.2,.7*p);f3dot(K.gold,x,by-5.8,3.4,1.1);f3dot(K.em3,x,by-5.8,2.2,0);f3dot(K.em2,x,by-5.8,1.1+.3*p,0);ctx.globalAlpha=p;for(const k of [-1,1])f3l(K.em,[[x+k*1,by-2.6],[x+k*3.4,by-3.4],[x+k*4.8,by-5.6]],1.1);ctx.globalAlpha=1;}
      f3belt(v,K,(a,b)=>{f3(K.gold,[[a-3,b-1.8],[a+3,b-1.8],[a+1.6,b],[a+2.2,b+2],[a-2.2,b+2],[a-1.6,b]],.9);});}},
  goldlord:{
    back(v,K){const {x,by,f}=v,H=[[1,2],[.66,.6],[.33,2.2],[0,.6],[-.33,2.2],[-.66,.6],[-1,2]];f3cape(v,K.gold2,15.4,6,H,{q:2,back:4});f3cape(v,K.gold,14.8,5.2,H,{q:2,back:4,lw:0});f3cape(v,K.c,14,3.8,H,{q:2,back:4,lw:.8});const P=f3cape(v,'rgba(0,0,0,0)',13.4,3.6,H,{q:2,back:4,lw:0}).slice(2,-1).map(q=>q.slice(-2));P.forEach((q,i)=>{if(i%2===0||v.bk)f3coin(K,q[0],q[1]+.6,1.7);});
      f3collar(v,K.cs,K.gold,7.4,4.4);if(v.bk){f3glow(K.gold,x,by-3,6,.3);f3coin(K,x+v.sway*.2,by-3,4.8,1,1);}
      // two coins circling
      for(let i=0;i<2;i++){const a=now*1.2+i*Math.PI;f3coin(K,x+Math.cos(a)*20,by-6+Math.sin(a)*4,2.3,Math.cos(now*4+i));}},
    leg(v,K){f3cuffboot(v,K.gold,0);const {fx,fy}=v;f3l(K.gold2,[[fx-3,fy-5.6],[fx+3,fy-5.6]],1);},
    arm(v,K){const {sx,sy,hx,hy2,x,f,k}=v,o=sx-x>0?1:-1;
      if(k===-f){f3vamb(v,K.gold,K.gold2,{w:.2});f3(K.cs,[[sx-o*3.4,sy+5],[sx+o*6,sy+7],[sx+o*10,sy+3],[sx,sy-1]],1.2);// the big coin
        f3dot(K.gold2,sx+o*4,sy-1,7.9,1.4);f3coin(K,sx+o*3.8,sy-1.5,7.2,1,1);f3l(K.gold3,[[sx+o*3.8-4.6,sy-4.2],[sx+o*3.8-2.4,sy-7,sx+o*3.8+1,sy-7]],1.3);}
      else{// the coat's shoulder and the red cloth tied round the arm
        const a=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);ctx.save();ctx.translate(sx,sy);ctx.rotate(a);f3(K.red,[[L*.34,-3.6],[L*.66,-3.4],[L*.66,3.4],[L*.34,3.6]],1.1);ctx.restore();f3(K.red2,[[sx+o*3.6,sy+4],[sx+o*9.6,sy+4.4+Math.sin(now*3)*.6],[sx+o*8,sy+6.4],[sx+o*10,sy+8.6+Math.sin(now*3)*.6],[sx+o*4,sy+6.6]],1);
        f3(K.c,[[sx-o*4,sy+2.6],[sx-o*3,sy-4.2,sx+o*2.8,sy-4.6],[sx+o*8,sy-4,sx+o*12.4,sy-6.6],[sx+o*11.4,sy-.4,sx+o*8.6,sy+3],[sx+o*3,sy+1.2,sx-o*4,sy+2.6]],1.3);f3l(K.gold,[[sx-o*3,sy+1.4],[sx+o*3,sy,sx+o*8,sy+1.8],[sx+o*10.2,sy-1,sx+o*11.2,sy-4]],1.3);}},
    torso(v,K){const {x,by,f,bk}=v;for(const k of [-1,1])f3tail(v,k,k===f?K.cs:K.c,K.gold,{len:6.8,w:.6});f3coat(v,K,{c:K.c,cs:K.cs,in:K.lin,lap:K.cs,edge:K.gold});
      if(!bk){f3l(K.gold2,[[x-4.6,by-12.4],[x,by-6.4,x+4.6,by-12.4]],2.2);f3l(K.gold,[[x-4.6,by-12.4],[x,by-6.4,x+4.6,by-12.4]],1.2);f3coin(K,x,by-6,3.5,1,1);}
      f3belt(v,K,(a,b)=>{f3(K.gold,[[a-2.8,b-1.8],[a+2.8,b-1.8],[a+2.8,b+1.6],[a-2.8,b+1.6]],1);f3(K.red,[[a,b-1.2],[a+1.4,b],[a,b+1.2],[a-1.4,b]],.6);});if(bk)return;f3l(K.gold,[[x+f*2.6,by+.4],[x+f*5,by+5,x+f*7,by-.4]],1.2);}}});
}
// embers and coins are part of these outfits now; the masters' circles stay
const f3SmithExtras=()=>{if(typeof JOB_LOOK!=='undefined')for(const j of ['forgemaster','goldlord'])if(JOB_LOOK[j])JOB_LOOK[j]={...JOB_LOOK[j],s:[]};};
f3SmithExtras();if(typeof addEventListener==='function')addEventListener('load',f3SmithExtras);

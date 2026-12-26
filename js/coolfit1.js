"use strict";
/* ================= outfits redrawn, one family at a time: the Warden family (v2.3.716, user request: "make every job's outfit look
   cooler, one family at a time") =================
   What was wrong: a skirt down to the ground hid the legs of all five, so they all read as the same barrel, and the detail sat in a
   pile on the belt. Now each has one clear shape: a tapered, faceted breastplate (lit side and shaded side), hip plates that open in
   front so the armoured legs show, sharp shoulders and cloth that streams behind.
     Warden      the young knight: navy and steel, one long half-cape, a big swept shoulder plate on the shield side
     Bulwark     the wall: white steel slabs on both shoulders, a raised collar, a big red cross, a heavy crimson cape
     Ravager     the beast: a shaggy mane of fur, one horned shoulder plate, crossed straps, a torn crimson loincloth, a wolf's tail
     Aegis Lord  the sun paladin: three gold wing blades on each shoulder, a thin turning halo, a split white cape lined in blue
     Warbringer  the dragon knight: black horned plate with ember cracks, a molten core, a burnt cape, rising embers
   Drawn through outfitPart (js/outfits.js); every colour is a field of the look, so the dyes of js/wardrobe.js still work.
   The older looks and pieces (js/jobbody.js) stay for comparing: window.FIT3_OFF = true. Looks only. */
const FIT3={
  warden:{fam:'fit3',job:'warden',body:'#24427f',sleeve:'#24427f',st:'#dfe7f1',st2:'#93a1b6',st3:'#66738a',c:'#2b4f9c',c2:'#182d5c',gold:'#f2c44e',gold2:'#a8741e',lea:'#5a3a22',pant:'#2a2f40',boot:'#8c99ad',handc:'#7a4e2e',tall:1},
  bulwark:{fam:'fit3',job:'bulwark',body:'#e9eef5',sleeve:'#aab4c4',st:'#f6f9fd',st2:'#b3bfd0',st3:'#7c899d',c:'#c0242e',c2:'#74121c',gold:'#f0c255',gold2:'#a8741e',lea:'#4a2a20',pant:'#4a5262',boot:'#aab6c8',handc:'#c9d2de',tall:1},
  ravager:{fam:'fit3',job:'ravager',body:'#5a3826',sleeve:'skin',st:'#a3acbb',st2:'#6a7382',st3:'#404652',c:'#d42a30',c2:'#8a181e',gold:'#e0b45a',gold2:'#8a5e22',lea:'#8a5a36',lea2:'#5a3822',fur:'#d8ccb6',fur2:'#8f8270',bone:'#f1e7cf',pant:'#3b2c26',boot:'#6a4a34',handc:'#5a3822',tall:1},
  aegislord:{fam:'fit3',job:'aegislord',body:'#f6f4ee',sleeve:'#24468f',st:'#fffdf6',st2:'#d3cbb8',st3:'#a3987f',c:'#2a55b0',c2:'#17306e',gold:'#ffd866',gold2:'#c08a26',gem:'#7fe0ff',lea:'#17306e',pant:'#24386e',boot:'#e0b04a',handc:'#f0c65a',tall:1},
  warbringer:{fam:'fit3',job:'warbringer',body:'#2b2c36',sleeve:'#23242d',st:'#50535f',st2:'#30323c',st3:'#1d1e26',c:'#a01a20',c2:'#4c0c12',gold:'#d8a040',gold2:'#7e541c',em:'#ff7a28',em2:'#ffd27a',lea:'#1d1a1c',pant:'#24242c',boot:'#3a3c47',handc:'#3a3c47',tall:1}};
const fit3On=()=>!window.FIT3_OFF;
if(typeof OUTFITS!=='undefined'){OUTFITS.warden=OUTFITS.warden||{};for(const j in FIT3){const old=OUTFITS.warden[j],K=FIT3[j];Object.defineProperty(K,'old',{value:old,enumerable:false});OUTFITS.warden[j]=K;}}
// the older knight kit, spikes, cape and back shield of these jobs are not drawn over the new outfits
if(typeof WARDEN_LOOKS!=='undefined'&&WARDEN_LOOKS.warbringer){WARDEN_LOOKS.warbringer_v2=WARDEN_LOOKS.warbringer;delete WARDEN_LOOKS.warbringer;}
if(typeof JOB_LOOK!=='undefined'){if(JOB_LOOK.warbringer)JOB_LOOK.warbringer={aura:JOB_LOOK.warbringer.aura,b:(JOB_LOOK.warbringer.b||[]).filter(q=>q[0]==='sigil')};if(JOB_LOOK.bulwark)JOB_LOOK.bulwark={...JOB_LOOK.bulwark,b:[]};}
if(typeof jobBody==='function'){const _jbF3=jobBody;jobBody=function(cls){if(fit3On()&&FIT3[cls])return;return _jbF3.apply(this,arguments);};}
const F3_OL='#21160f';
// a filled shape from points; numbers after the point pair make a curve (cx,cy,x,y)
function f3(col,pts,lw=1.2){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const p=pts[i];if(p.length===4)ctx.quadraticCurveTo(p[0],p[1],p[2],p[3]);else ctx.lineTo(p[0],p[1]);}ctx.closePath();ctx.fill();if(lw){ctx.strokeStyle=F3_OL;ctx.lineWidth=lw;ctx.stroke();}}
function f3l(col,pts,lw=1){ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const p=pts[i];if(p.length===4)ctx.quadraticCurveTo(p[0],p[1],p[2],p[3]);else ctx.lineTo(p[0],p[1]);}ctx.stroke();}
function f3dot(col,x,y,r,lw=.8){ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();if(lw){ctx.strokeStyle=F3_OL;ctx.lineWidth=lw;ctx.stroke();}}
function f3glow(col,x,y,r,a){const g=ctx.globalAlpha;ctx.fillStyle=col;ctx.globalAlpha=g*a*.4;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.globalAlpha=g*a*.6;ctx.beginPath();ctx.arc(x,y,r*.6,0,7);ctx.fill();ctx.globalAlpha=g;}
/* cloth hanging from the shoulders and streaming back: list of [u across -1..1, extra length] for the hem, from one side to the other */
const F3CUT={cape:0,tail:0,hammer:0,collar:0}; // set by js/coolfit7.js while a job without that piece is drawn
function f3cape(v,col,w,len,hem,o={}){if(F3CUT.cape)return Array(hem.length+4).fill([NaN,NaN]);const {x,by,f,bk,sway}=v,bx=bk?0:-f*(o.back===undefined?3:o.back),t=now*(o.q||2.4),P=[[x-(o.sh||8),by-15],[x+(o.sh||8),by-15]],n=hem.length;
  hem.forEach(([u,e],i)=>{const px=x+bx+u*w+sway*(.6+.25*Math.abs(u)),py=by+len+e+Math.sin(t+i*1.4)*.55;P.push(i===0?[x+(o.sh||8)+(w-8)*.75+bx*.5,by-6,px,py]:[px,py]);});
  const l=P.pop();P.push(l,[x-(o.sh||8)-(w-8)*.75+bx*.5,by-6,x-(o.sh||8),by-15]);f3(col,P,o.lw===undefined?1.3:o.lw);return P;}
// a tapered breastplate with a lit half, a shaded half and a bright edge
function f3chest(v,K,b=0){const {x,by,f,bk}=v;const w=7.8+b,q=6.3+b*.6;
  f3(K.st,[[x-w,by-13.8],[x,by-11.8,x+w,by-13.8],[x+w+.2,by-8],[x+q,by-1.6],[x,by-.2],[x-q,by-1.6],[x-w-.2,by-8]],0);
  f3(K.st2,[[x+f*.6,by-12.4],[x+f*w,by-13.8],[x+f*(w+.2),by-8],[x+f*q,by-1.6],[x,by-.2]],0);
  if(!bk){f3(K.st3,[[x-f*q*.96,by-3.6],[x,by-2],[x+f*q*.96,by-3.6],[x+f*q,by-1.6],[x,by-.2],[x-f*q,by-1.6]],0);}
  ctx.strokeStyle=F3_OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x-w,by-13.8);ctx.quadraticCurveTo(x,by-11.8,x+w,by-13.8);ctx.lineTo(x+w+.2,by-8);ctx.lineTo(x+q,by-1.6);ctx.lineTo(x,by-.2);ctx.lineTo(x-q,by-1.6);ctx.lineTo(x-w-.2,by-8);ctx.closePath();ctx.stroke();}
function f3belt(v,K,buckle){const {x,by,f,bk}=v;f3(K.lea,[[x-7.4,by-2.4],[x,by-1.4,x+7.4,by-2.4],[x+7.6,by],[x,by+1.2,x-7.6,by]],1.1);if(!bk&&buckle)buckle(x+f*.4,by-.6);}
// a hip plate on one side, opening toward the front: k -1 left, 1 right
function f3hip(v,k,c,edge,len=5,w=0,lw=1.1){const {x,by}=v,s=v.sway*.12;f3(c,[[x+k*2.6,by-.4],[x+k*7.6,by-.9],[x+k*(10+w)+s,by+len-.8],[x+k*(7.6+w*.6)+s,by+len+.9],[x+k*4.6+s,by+len-1.4]],lw);
  if(edge)f3l(edge,[[x+k*(9.3+w)+s,by+len-1.2],[x+k*(7.5+w*.6)+s,by+len-.2],[x+k*4.9+s,by+len-2.2]],1);}
// the front half of a leg: a greave with a peaked knee and a lit edge
function f3greave(v,K,knee,o={}){const {fx,fy,by,f}=v,ky=(by+1+fy)/2-1,w=3.5+(o.w||0);f3(K.st,[[fx-w,ky+1],[fx+f*.4,ky-2.2-(o.peak||0)],[fx+w,ky+1],[fx+w-.4,fy-1.6],[fx-w+.4,fy-1.6]],0);
  f3(K.st2,[[fx+f*.4,ky-2.2-(o.peak||0)],[fx+f*w,ky+1],[fx+f*(w-.4),fy-1.6],[fx+f*.3,fy-1.6]],0);
  ctx.strokeStyle=F3_OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(fx-w,ky+1);ctx.lineTo(fx+f*.4,ky-2.2-(o.peak||0));ctx.lineTo(fx+w,ky+1);ctx.lineTo(fx+w-.4,fy-1.6);ctx.lineTo(fx-w+.4,fy-1.6);ctx.closePath();ctx.stroke();
  if(knee)f3dot(knee,fx+f*.3,ky+.6,1.25,.7);}
// the lower arm: a flared vambrace
function f3vamb(v,c,edge,o={}){const {sx,sy,hx,hy2}=v,a=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);ctx.save();ctx.translate(sx,sy);ctx.rotate(a);f3(c,[[L*.42,-3.9-(o.w||0)],[L*.92,-2.7],[L*.92,2.7],[L*.42,3.9+(o.w||0)]],1.1);if(edge)f3l(edge,[[L*.5,-3.2-(o.w||0)],[L*.5,3.2+(o.w||0)]],1.1);ctx.restore();}
// the Bulwark's kite shield, held at the side away from the weapon (js/render.js drawPlayerBody)
function f3shield(x,by,f,bk){const K=FIT3.bulwark,s=-f,cx=x+s*14,t=by-13.5,b=by+7.4,w=6.4,sh=(o,c,lw)=>f3(c,[[cx-w+o,t+1.6+o*.6],[cx,t-1.8+o,cx+w-o,t+1.6+o*.6],[cx+w-o,by-2],[cx+w-1-o,by+3.6,cx,b-o*1.3],[cx-w+1+o,by+3.6,cx-w+o,by-2]],lw);
  ctx.save();ctx.lineJoin='round';ctx.lineCap='round';sh(0,K.gold,1.5);
  if(bk){sh(1.5,K.lea,.8);f3l(K.gold2,[[cx-3,by-7],[cx+3,by-7]],1.4);f3l(K.gold2,[[cx-3,by-1],[cx+3,by-1]],1.4);}
  else{sh(1.5,K.st,.8);f3(K.st2,[[cx+f*.2,t+.4],[cx+f*(w-1.8),t+2.4],[cx+f*(w-1.8),by-2],[cx+f*(w-2.4),by+2.6,cx+f*.2,b-2.2]],0);f3(K.c,[[cx-1.3,t+1.6],[cx+1.3,t+1.6],[cx+1.3,b-3.2],[cx,b-2],[cx-1.3,b-3.2]],0);f3(K.c,[[cx-4.7,by-7.2],[cx+4.7,by-7.2],[cx+4.7,by-4.6],[cx-4.7,by-4.6]],0);f3dot(K.gold,cx,by-5.9,2.1,.9);f3dot(K.st,cx-.5,by-6.4,.6,0);}
  ctx.restore();}
const FIT3_DRAW={
  warden:{
    back(v,K){const s=-v.f,{x,by,sway,bk}=v,b=bk?0:-v.f*4;
      // one long half-cape off the shield shoulder, two points, a gold hem
      const h=Math.sin(now*2.4)*.6,q=(c,d)=>f3(c,[[x+s*0,by-15],[x+s*9,by-14.6],[x+s*(15+d)+b*.4,by-6,x+s*(14.5+d)+b+sway,by+5.6+h],[x+s*10+b+sway*.8,by+3.6],[x+s*7+b+sway*.7,by+7-h],[x+s*3.5+b*.6,by-3,x+s*0,by-15]],1.3);q(K.c2,1.6);q(K.c,-.4);
      f3l(K.gold,[[x+s*13.6+b+sway,by+4.4+h],[x+s*10+b+sway*.8,by+2.4],[x+s*7.4+b+sway*.7,by+5.4-h]],1.1);},
    leg(v,K){f3greave(v,K,K.gold);},
    arm(v,K){const {sx,sy,x,f,k}=v,o=sx-x>0?1:-1,big=k===-f;f3vamb(v,K.st2,K.gold);
      if(big){f3(K.st3,[[sx-o*3,sy+3.4],[sx+o*7.6,sy+6.2],[sx+o*8.4,sy+1.4],[sx-o*2,sy-1]],1.2);
        f3(K.st,[[sx-o*4,sy+1.8],[sx-o*3,sy-3.4,sx+o*3,sy-4.2],[sx+o*7,sy-4.4,sx+o*11.4,sy-6.8],[sx+o*10.4,sy-.6,sx+o*8.4,sy+3.2],[sx+o*2,sy+2,sx-o*4,sy+1.8]],1.3);
        f3l(K.gold,[[sx-o*3,sy+.7],[sx+o*3,sy+.8,sx+o*8,sy+1.9],[sx+o*9.4,sy-1.4,sx+o*10.2,sy-4.6]],1.2);f3l('rgba(255,255,255,.9)',[[sx-o*1,sy-2.4],[sx+o*2,sy-3.2,sx+o*5,sy-3]],1);f3dot(K.gold,sx+o*2.6,sy-.8,1.1,.7);}
      else{f3(K.st,[[sx-o*3,sy+2.6],[sx-o*2,sy-2.6,sx+o*2.6,sy-2.8],[sx+o*6,sy-1.6,sx+o*6.4,sy+3.4],[sx+o*2,sy+2,sx-o*3,sy+2.6]],1.2);f3l(K.gold,[[sx-o*2,sy+1.5],[sx+o*2,sy+1,sx+o*5.4,sy+2]],1);}},
    torso(v,K){const {x,by,f,bk}=v;for(const k of [-1,1]){f3hip(v,k,K.c,K.gold,6.2,.6);f3hip(v,k,K.st2,0,3.2,-.6,1);}
      if(!bk){f3(K.c2,[[x-2.4,by],[x+2.4,by],[x+1.6+v.sway*.15,by+4],[x+v.sway*.2,by+5.6],[x-1.6+v.sway*.15,by+4]],1);}
      f3chest(v,K);if(!bk){// a gold sword-star on the chest
        const cx=x+f*.4,cy=by-5.4;f3(K.gold,[[cx,cy-3.4],[cx+.9,cy-.9],[cx+2.8,cy],[cx+.9,cy+.9],[cx,cy+3.2],[cx-.9,cy+.9],[cx-2.8,cy],[cx-.9,cy-.9]],.9);}
      f3belt(v,K,(a,b)=>f3(K.gold,[[a-2,b-1.5],[a+2,b-1.5],[a+1.4,b+1.8],[a-1.4,b+1.8]],.9));}},
  bulwark:{
    back(v,K){f3cape(v,K.c2,15.6,6.8,[[1,0],[.5,1.6],[0,.6],[-.5,1.6],[-1,0]],{q:1.8});f3cape(v,K.c,13.4,5.8,[[1,0],[.5,1.6],[0,.6],[-.5,1.6],[-1,0]],{q:1.8,lw:.9});
      // a raised collar either side of the chin
      const {x,by}=v;for(const k of [-1,1])f3(K.st2,[[x+k*5,by-13],[x+k*13,by-12.6],[x+k*14.6,by-19.6],[x+k*9,by-17,x+k*5,by-13]],1.2);},
    leg(v,K){f3greave(v,K,K.gold,{w:.5});},
    arm(v,K){const {sx,sy,x}=v,o=sx-x>0?1:-1;f3vamb(v,K.st,K.gold,{w:.5});
      // three heavy slabs, the top one with a raised gold rim
      f3(K.st3,[[sx-o*2,sy+4],[sx+o*8.6,sy+7.4],[sx+o*9.8,sy+3],[sx-o*1,sy+.6]],1.2);f3(K.st2,[[sx-o*3,sy+2],[sx+o*9.6,sy+4.8],[sx+o*10.8,sy-.2],[sx-o*1,sy-1.6]],1.2);
      f3(K.st,[[sx-o*4,sy+.4],[sx-o*2.6,sy-4.6],[sx+o*6.4,sy-6],[sx+o*11.6,sy-3],[sx+o*10.6,sy+2]],1.4);f3(K.gold,[[sx-o*3,sy-3.8],[sx-o*2.6,sy-5.4],[sx+o*6.6,sy-7],[sx+o*12.2,sy-3.8],[sx+o*11.4,sy-2],[sx+o*6.2,sy-4.8]],1);
      f3l('rgba(255,255,255,.95)',[[sx-o*1.6,sy-2.2],[sx+o*4.6,sy-3.2]],1);const cx=sx+o*4.4,cy=sy-1;f3(K.c,[[cx-.8,cy-2],[cx+.8,cy-2],[cx+.8,cy+2.2],[cx-.8,cy+2.2]],0);f3(K.c,[[cx-2.2,cy-.9],[cx+2.2,cy-.9],[cx+2.2,cy+.7],[cx-2.2,cy+.7]],0);},
    torso(v,K){const {x,by,f,bk,sway}=v;for(const k of [-1,1]){f3hip(v,k,K.st2,K.gold,6,1.4);f3hip(v,k,K.st,K.gold2,3.6,1);}
      if(!bk)f3(K.c,[[x-2.6,by],[x+2.6,by],[x+2.2+sway*.15,by+4.6],[x+sway*.2,by+6.2],[x-2.2+sway*.15,by+4.6]],1.1);
      f3chest(v,K,.8);if(!bk){const cx=x+f*.3,cy=by-5.4;f3(K.c,[[cx-1.3,cy-4],[cx+1.3,cy-4],[cx+1.3,cy-1.3],[cx+4.2,cy-1.7],[cx+4.2,cy+1.5],[cx+1.3,cy+1.1],[cx+1.6,cy+4],[cx,cy+4.7],[cx-1.6,cy+4],[cx-1.3,cy+1.1],[cx-4.2,cy+1.5],[cx-4.2,cy-1.7],[cx-1.3,cy-1.3]],0);f3l(K.gold,[[cx-4.2,cy-1.7],[cx-4.2,cy+1.5]],1);f3l(K.gold,[[cx+4.2,cy-1.7],[cx+4.2,cy+1.5]],1);}
      f3belt(v,K,(a,b)=>{f3dot(K.gold,a,b,2,.9);f3dot(K.c,a,b,.9,0);});}},
  ravager:{
    back(v,K){const {x,by,f,sway}=v,t=Math.sin(now*3)*2;
      // a wolf's tail swinging out behind, and torn cloth
      f3cape(v,K.c2,9.5,6.4,[[1,-1.4],[.7,1.6],[.4,-1.6],[.1,2.2],[-.3,-1],[-.65,1.8],[-1,-.8]],{sh:7,back:2,q:3});
      const s=-f;f3(K.fur2,[[x+s*5,by-1],[x+s*13,by-2+t*.4,x+s*17+sway,by+2+t],[x+s*19.5+sway,by+4.6+t,x+s*17.6+sway,by+7.6+t],[x+s*15+sway,by+7.4+t],[x+s*12.5,by+6+t*.6,x+s*5,by+2.6]],1.2);f3(K.bone,[[x+s*16.6+sway,by+3+t],[x+s*19.2+sway,by+5.2+t,x+s*17.6+sway,by+7.6+t],[x+s*15+sway,by+7.4+t],[x+s*16,by+5+t]],0);},
    leg(v,K){const {fx,fy,by}=v,ky=(by+1+fy)/2;f3(K.fur,[[fx-4,ky-.4],[fx-2.4,ky-1.8],[fx-1,ky-.7],[fx+.6,ky-2],[fx+2,ky-.7],[fx+4,ky-1],[fx+3.6,ky+1.8],[fx-3.6,ky+1.8]],1);
      f3(K.st,[[fx-3.4,ky+1.8],[fx+3.4,ky+1.8],[fx+3,fy-1.6],[fx-3,fy-1.6]],1);f3l(K.st3,[[fx-3,ky+3],[fx+3,ky+3]],.8);},
    arm(v,K){const {sx,sy,hx,hy2,x,f,k}=v,o=sx-x>0?1:-1,a=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
      ctx.save();ctx.translate(sx,sy);ctx.rotate(a);for(const d of [.3,.42])f3l(K.c,[[L*d-.6,-2],[L*d+.6,2]],1.2);ctx.restore();f3vamb(v,K.st2,K.gold,{w:.4});
      const M=(c,r,lw)=>f3(c,[[sx-o*5,sy+1.6],[sx-o*3,sy-4],[sx+o*2,sy-5.2-r],[sx+o*3,sy-3.6-r],[sx+o*7,sy-4.6-r],[sx+o*6.8,sy-2.4-r*.5],[sx+o*(10.4+r),sy-1.4],[sx+o*(8.6+r*.7),sy+.4],[sx+o*(10+r),sy+3.6],[sx+o*7,sy+3],[sx+o*6.4,sy+6+r*.6],[sx+o*3.4,sy+3.6],[sx+o*1,sy+5.4+r*.4],[sx-o*1.4,sy+3]],lw);
      M(K.fur2,1.2,1.3);M(K.fur,-.6,0);f3l(K.fur2,[[sx+o*2,sy-2.4],[sx+o*3.4,sy+.2]],1);f3l(K.fur2,[[sx+o*5.4,sy-1.4],[sx+o*6,sy+1]],1);
      if(k===f){// the horned plate on the weapon arm
        f3(K.bone,[[sx+o*3,sy-3],[sx+o*7,sy-9,sx+o*5,sy-13.4],[sx+o*11,sy-9.6,sx+o*7.4,sy-2.4]],1.1);f3(K.bone,[[sx+o*7.4,sy-2],[sx+o*12.4,sy-4.4,sx+o*13.6,sy-8.6],[sx+o*15.6,sy-2.4,sx+o*9,sy+1.2]],1.1);
        f3(K.st,[[sx-o*2,sy+2.2],[sx-o*1,sy-4.4,sx+o*4.4,sy-4.4],[sx+o*9.8,sy-3.2,sx+o*10,sy+3.4],[sx+o*4,sy+1.4,sx-o*2,sy+2.2]],1.3);f3(K.st2,[[sx+o*1,sy+3.4],[sx+o*9.6,sy+5.4],[sx+o*10,sy+3],[sx+o*4,sy+1.2,sx-o*1.4,sy+1.6]],1.1);for(const d of [1,4.4,7.6])f3dot(K.gold,sx+o*d,sy-.6+Math.abs(d-4)*.3,.85,0);}},
    torso(v,K){const {x,by,f,bk,sway}=v;for(const k of [-1,1]){f3hip(v,k,K.lea2,0,4.6,.6);f3hip(v,k,K.lea,K.gold,3,.2);}
      // a tapered hide jerkin with crossed straps and a fang ring
      f3(K.lea,[[x-7.6,by-13.8],[x,by-12,x+7.6,by-13.8],[x+7.6,by-8],[x+6.2,by-.8],[x-6.2,by-.8],[x-7.6,by-8]],1.3);f3(K.lea2,[[x+f*1,by-12.4],[x+f*7.6,by-13.8],[x+f*7.6,by-8],[x+f*6.2,by-.8],[x+f*2.4,by-.8]],0);
      if(!bk){for(const k of [-1,1]){f3l(F3_OL,[[x+k*7,by-10.6],[x-k*5.4,by-1.6]],3.8);f3l(k<0?K.c:K.st2,[[x+k*7,by-10.6],[x-k*5.4,by-1.6]],2.3);}
        f3dot(K.st,x,by-5.6,2.3,1);f3dot(K.lea2,x,by-5.6,1.1,0);for(const d of [-1.5,1.5])f3(K.bone,[[x+d-.8,by-3.9],[x+d+.8,by-3.9],[x+d*1.2,by-1.4]],.7);
        f3(K.c,[[x-3.4,by],[x+3.4,by],[x+3+sway*.2,by+4.4],[x+1.6+sway*.2,by+3.6],[x+.4+sway*.2,by+6.4],[x-1.4+sway*.2,by+4.2],[x-3+sway*.2,by+5.4]],1.1);}
      f3belt(v,K,(a,b)=>{f3dot(K.gold,a,b,2.3,.9);f3l(K.lea2,[[a-1.1,b-.7],[a+1.1,b+.7]],.8);f3l(K.lea2,[[a-1.1,b+.7],[a+1.1,b-.7]],.8);});}},
  aegislord:{
    back(v,K){const {x,by,sway}=v,cy=by-20;
      // a thin halo close round the head, short rays on its upper half; from behind it stays under the hair's height
      const p=.75+.25*Math.sin(now*2);ctx.globalAlpha=p;ctx.strokeStyle=K.gold2;ctx.lineWidth=2.6;ctx.beginPath();ctx.arc(x,cy,16.4,0,7);ctx.stroke();ctx.strokeStyle=K.gold;ctx.lineWidth=1.4;ctx.stroke();ctx.globalAlpha=1;
      for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.44,c=Math.cos(a),q=Math.sin(a),r=(i%2?20:22.6)+Math.sin(now*2+i)*.3;f3(K.gold,[[x+c*16.6-q*1.8,cy+q*16.6+c*1.8],[x+c*r,cy+q*r],[x+c*16.6+q*1.8,cy+q*16.6-c*1.8]],0);f3l(K.gold2,[[x+c*16.8-q*1.8,cy+q*16.8+c*1.8],[x+c*r,cy+q*r],[x+c*16.8+q*1.8,cy+q*16.8-c*1.8]],.8);}
      const H=[[1,1.6],[.55,-.6],[.16,.8],[0,-5],[-.16,.8],[-.55,-.6],[-1,1.6]];f3cape(v,K.c,16.6,6.6,H,{q:2});f3cape(v,K.st,14.2,5.8,H,{q:2,lw:.9});const P=f3cape(v,'rgba(0,0,0,0)',13.4,4.6,H,{q:2,lw:0});f3l(K.gold,P.slice(2,-1).map(p=>p.slice(-2)),1.2);},
    leg(v,K){f3greave(v,K,K.gem,{w:.3,peak:.6});const {fx,fy}=v;f3l(K.gold,[[fx-3,fy-2.6],[fx+3,fy-2.6]],1.2);},
    arm(v,K){const {sx,sy,x}=v,o=sx-x>0?1:-1;f3vamb(v,K.gold,K.st,{w:.3});
      // three wing blades fanning up and out over a white plate
      for(const [a,b,c,d,e] of [[8.6,2.4,14.6,1.6,K.gold2],[7.8,-1,16.6,-4.4,K.gold],[4.4,-3.4,14.4,-10.6,K.gold]])f3(e,[[sx-o*1,sy+1.6],[sx+o*(a-3),sy+b-2.6,sx+o*c,sy+d],[sx+o*(a+2.4),sy+b+3.4,sx+o*(a-3),sy+b+3.8]],1.1);
      f3l(K.st,[[sx+o*6,sy-3.8],[sx+o*9.4,sy-5,sx+o*12.4,sy-8]],.9);f3l(K.st,[[sx+o*8,sy-1],[sx+o*11.4,sy-2,sx+o*14,sy-3.4]],.9);
      f3(K.st,[[sx-o*4,sy+2.8],[sx-o*3.4,sy-3.8,sx+o*2,sy-4.4],[sx+o*7,sy-3.4,sx+o*7.4,sy+4],[sx+o*2,sy+2,sx-o*4,sy+2.8]],1.3);f3l(K.gold,[[sx-o*3,sy+1.6],[sx+o*2,sy+.8,sx+o*6.4,sy+2.4]],1.2);f3dot(K.gem,sx+o*2.2,sy-1.4,1.5,.8);},
    torso(v,K){const {x,by,f,bk,sway}=v;for(const k of [-1,1]){f3hip(v,k,K.gold,0,6.2,1.2);f3hip(v,k,K.st,K.gold,4.2,.8);}
      if(!bk){f3(K.c,[[x-2.6,by],[x+2.6,by],[x+2.4+sway*.15,by+4.8],[x+sway*.2,by+6.6],[x-2.4+sway*.15,by+4.8]],1.1);f3l(K.gold,[[x-1.9+sway*.1,by+4],[x+sway*.2,by+5.4],[x+1.9+sway*.1,by+4]],.9);}
      f3chest(v,K,.4);if(!bk){const cx=x+f*.3,cy=by-5.4,p=.65+.35*Math.sin(now*2.4);
        // gold wings on the breastplate either side of a sky gem
        for(const k of [-1,1])f3(K.gold,[[cx+k*1,cy+1.8],[cx+k*3.4,cy+.8,cx+k*7,cy-3],[cx+k*6.2,cy+.6,cx+k*4.6,cy+1.2],[cx+k*4,cy+2.8,cx+k*1,cy+3.4]],.8);f3glow(K.gem,cx,cy+.6,5,p);f3(K.gem,[[cx,cy-2.6],[cx+2.1,cy+.5],[cx,cy+3.8],[cx-2.1,cy+.5]],1);f3(K.st,[[cx-.2,cy-1.4],[cx-1.1,cy+.4],[cx-.2,cy+.8]],0);}
      f3belt(v,K,(a,b)=>f3(K.gold,[[a-2.4,b-1.2],[a,b-2],[a+2.4,b-1.2],[a+1.4,b+1.4],[a,b+2.2],[a-1.4,b+1.4]],.9));}},
  warbringer:{
    back(v,K){const H=[[1,2],[.78,-2.4],[.55,1.8],[.3,-1.6],[.06,2.6],[-.2,-2.2],[-.45,1.4],[-.75,-2],[-1,2.2]];f3cape(v,K.c2,16.4,6,H,{q:3.2,back:4});f3cape(v,K.c,13.8,4.6,H,{q:3.2,back:4,lw:0});const P=f3cape(v,'rgba(0,0,0,0)',16,5.6,H,{q:3.2,back:4,lw:0});f3l(K.em,P.slice(2,-1).map(p=>p.slice(-2)),.9);
      const {x,by}=v;for(let i=0;i<4;i++){const q=(now*.45+i*.27)%1,px=x+Math.sin(i*4.3+q*3)*15,py=by+4-q*24;ctx.globalAlpha=(1-q)*.9;ctx.fillStyle=i%2?K.em:K.em2;ctx.fillRect(px-.7,py-.7,1.4,1.4);}ctx.globalAlpha=1;},
    leg(v,K){f3greave(v,K,0,{w:.4,peak:1.6});const {fx,fy,f}=v;f3l(K.em,[[fx-f*1.4,fy-5.4],[fx+f*.2,fy-4],[fx-f*.4,fy-2.4]],.9);},
    arm(v,K){const {sx,sy,x}=v,o=sx-x>0?1:-1,p=.6+.4*Math.sin(now*3);f3vamb(v,K.st,K.gold,{w:.6});
      // two swept horns behind layered black scales, an ember crack across them
      f3(K.st3,[[sx+o*2,sy-2.4],[sx+o*7.4,sy-7.4,sx+o*7,sy-14.6],[sx+o*13.4,sy-9,sx+o*8.4,sy-1]],1.2);f3(K.st3,[[sx+o*7,sy-1],[sx+o*13,sy-3.4,sx+o*15.4,sy-8.4],[sx+o*17,sy-1,sx+o*8.4,sy+3]],1.2);
      f3l(K.gold,[[sx+o*8.2,sy-11.6],[sx+o*10,sy-8,sx+o*8.2,sy-4]],.9);
      f3(K.st2,[[sx-o*2,sy+3.6],[sx+o*7.4,sy+7.8],[sx+o*7.2,sy+5],[sx+o*11,sy+4.6],[sx+o*8.6,sy+.6],[sx-o*1,sy+.4]],1.2);
      f3(K.st,[[sx-o*4,sy+1.8],[sx-o*3,sy-4.4,sx+o*3,sy-4.8],[sx+o*7.4,sy-4.4],[sx+o*7.4,sy-2.2],[sx+o*11.6,sy-1.4],[sx+o*8.6,sy+3.4],[sx+o*3,sy+1.4,sx-o*4,sy+1.8]],1.3);
      ctx.globalAlpha=p;f3l(K.em,[[sx-o*1.6,sy-1],[sx+o*1.2,sy-2.2],[sx+o*3,sy-.4],[sx+o*5.6,sy-1.6],[sx+o*8.4,sy+.6]],1.3);ctx.globalAlpha=1;f3l(K.em2,[[sx+o*1.2,sy-2.2],[sx+o*3,sy-.4],[sx+o*5.6,sy-1.6]],.6);},
    torso(v,K){const {x,by,f,bk,sway}=v,p=.6+.4*Math.sin(now*3);
      for(const k of [-1,1]){const s=sway*.12;f3(K.st3,[[x+k*2,by-.4],[x+k*7.8,by-.9],[x+k*12+s,by+5],[x+k*8.8+s,by+4.4],[x+k*7.6+s,by+7.6],[x+k*5.4+s,by+4],[x+k*3.6+s,by+5]],1.2);f3hip(v,k,K.st,K.gold,3.4,.8);}
      if(!bk)f3(K.c,[[x-2.4,by],[x+2.4,by],[x+2.2+sway*.2,by+4],[x+.6+sway*.2,by+3.4],[x+sway*.25,by+6.8],[x-1+sway*.2,by+3.8],[x-2.2+sway*.2,by+4.8]],1.1);
      f3chest(v,K,.6);if(!bk){const cx=x+f*.3,cy=by-5;
        // the molten core and the cracks running from it
        ctx.globalAlpha=p;for(const k of [-1,1]){f3l(K.em,[[cx+k*1.6,cy-.6],[cx+k*3.6,cy-1.8],[cx+k*4.8,cy-.6],[cx+k*7,cy-3]],1.1);f3l(K.em,[[cx+k*1.2,cy+1.4],[cx+k*3,cy+2],[cx+k*4.2,cy+3.4]],.9);}ctx.globalAlpha=1;f3glow(K.em,cx,cy,5.6,p);
        f3(K.em,[[cx,cy-3.2],[cx+2.5,cy-.4],[cx+1.3,cy+2.6],[cx-1.3,cy+2.6],[cx-2.5,cy-.4]],1.1);f3(K.em2,[[cx,cy-1.8],[cx+1.2,cy-.1],[cx,cy+1.6],[cx-1.2,cy-.1]],0);}
      f3belt(v,K,(a,b)=>{f3(K.gold,[[a-3.4,b-2.4],[a-1,b-1.2],[a+1,b-1.2],[a+3.4,b-2.4],[a+1.8,b+1.2],[a,b+2.2],[a-1.8,b+1.2]],.9);});}}};
if(typeof outfitPart==='function'){const _opF3=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='fit3')return _opF3.apply(this,arguments);
  const D=FIT3_DRAW[K.job]&&FIT3_DRAW[K.job][part];if(!D)return;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';try{D(v,K);}catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=v.OL;}};}

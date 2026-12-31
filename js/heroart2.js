"use strict";
/* ================= the Novice and the other five first jobs drawn anew (v2.3.776, owner request: "draw the other jobs too, then release
   them together") =================
   One body for all six (drawHeroNew), on the shapes, light, hair and face of js/heroart.js; what a job wears is its entry in HBJ:
     Novice     the traveller: a linen tunic, a red scarf, a strap and a pouch, a pack with a bedroll
     Arcanist   the star mage: an indigo coat robe lined in cream, wide sleeves, a star cape, a spellbook at the hip
     Ranger     the forest hunter: a leaf-cut cloak, a laced leather jerkin, a quiver, bracers
     Cleric     the dawn healer: a white coat, a sky-blue stole, a winged capelet, a gold sun
     Shade      the dusk thief: a teal jacket, a streaming red scarf, two daggers on the back, throwing knives
     Forgehand  the young smith: bare arms, a leather apron with a flame, great orange gloves, a hammer on the back
   Colours are the fields of FIT3 (js/coolfit2.js to 6), so the wardrobe dyes work; no head gear. Slow devices get flat colours
   (haFlat). window.HERO_OLDART shows the drawing before. Looks only. */
const HB_NOV={lin:'#f3e8cc',ves:'#a8693e',red:'#d2402e',lea:'#7c4a2b',gold:'#f0b93c',pant:'#6a5540',boot:'#6e4229',roll:'#5f8a6a'};
const hbK=j=>{if(j==='novice')return HB_NOV;const F=typeof OUTFITS!=='undefined'&&OUTFITS[baseOf(j)];return (F&&F[j])||FIT3[j];};
const hbSkin=s=>[haMix(s,'#fffaf0',.6),haMix(s,'#fff4e4',.35),s,haMix(s,'#c07850',.34),haMix(s,'#a05c40',.5),haMix(s,'#4a2018',.74)];
// a rounded limb through points: outline, colour, a lit edge
function hbLimb(p,w,R){for(const [c,l] of [[R[5],w+1.4],[R[2],w]]){haPath(p);ctx.strokeStyle=c;ctx.lineWidth=l;ctx.stroke();}
  if(!HA.flat){const q=(d,c,l)=>{haPath(p.map(z=>z.map((v,i)=>i%2?v+d:v)));ctx.strokeStyle=c;ctx.lineWidth=l;ctx.stroke();};q(w*.24,R[3],w*.36);q(-w*.22,R[1],w*.26);}}
function hbShoe(x,y,f,R,up){up?ha([[x-f*1.6,y+1.4],[x+f*1.9,y+1.5,x+f*2,y],[x+f*2.4,y-5.4],[x+f*1,y-6.6,x-f*.6,y-5],[x-f*1.8,y-1.6]],R,[x-2,y-4,x+2,y+1],.7,[[0,1],[.45,2],[1,4]]):ha([[x-f*2.8,y-1.2],[x-f*3.2,y+1.5,x-f*1.6,y+1.6],[x+f*3.4,y+1.6],[x+f*4.6,y+.4,x+f*2.6,y-1.4],[x,y-2.6,x-f*2.8,y-1.2]],R,[x,y-2,x,y+1.6],.7,[[0,1],[.45,2],[1,4]]);}
// sitting, each calling its own way (the poses and hands of js/sitpose.js)
function hbSit(x,y,f,k,D,B){const T=4.6;switch(k){
  case 'lotus':hbLimb([[x-f*4,y-4],[x-f*11,y-2.2],[x+f*2.6,y-1.4]],T,D);hbLimb([[x+f*4,y-4],[x+f*11,y-2.2],[x-f*2.6,y-1.4]],T,D);hbShoe(x+f*3.6,y-2.6,f,B);hbShoe(x-f*3.6,y-2.6,-f,B);break;
  case 'knees':for(const s of [1,-1]){hbLimb([[x+s*3.5,y-3],[x+s*3.5+f*4,y-10.4],[x+s*3.5+f*5.4,y-2]],T,D);hbShoe(x+s*3.5+f*6.4,y-.8,f,B);}break;
  case 'seiza':hbShoe(x-f*8,y-1,-f,B);hbLimb([[x-f*4,y-3.6],[x+f*7,y-2.4]],6,D);hbLimb([[x-f*2,y-1.8],[x+f*8,y-.4]],6,D);break;
  case 'wide':for(const s of [-1,1]){hbLimb([[x+s*4.6,y-3.6],[x+s*11.6,y-8],[x+s*13.8,y-1.8]],T,D);hbShoe(x+s*15,y-.7,s,B);}break;
  case 'kneel':hbLimb([[x-f*1,y-3.6],[x-f*4,y-.6],[x-f*11,y-.8]],T,D);hbShoe(x-f*13,y-1,-f,B);hbLimb([[x+f*2,y-4],[x+f*8,y-10],[x+f*9,y-2]],T,D);hbShoe(x+f*10,y-.8,f,B);break;
  case 'squat':for(const s of [1,-1]){hbLimb([[x+s*4,y-3.6],[x+s*8.6,y-10],[x+s*7.4,y-2]],T,D);hbShoe(x+s*8.2,y-.8,s,B);}break;
  case 'side':hbLimb([[x+f*2,y-4],[x-f*7,y-2.4],[x-f*12,y-1.8]],T,D);hbShoe(x-f*14,y-1.6,-f,B);hbLimb([[x+f*3,y-2],[x-f*4,y+.2],[x-f*9,y+.4]],T,D);hbShoe(x-f*11,y,-f,B);break;
  default:hbLimb([[x-f*5,y-4],[x-f*11,y-2],[x+f*4,y+.4]],T,D);hbShoe(x+f*5.6,y+.2,f,B);hbLimb([[x+f*5,y-4],[x+f*11,y-2],[x-f*4,y+.4]],T,D);hbShoe(x-f*5.6,y+.2,-f,B);}}
function hbRide(x,y,f,k,D,B){ha([[x+k*1.6,y-4.6],[x+k*8,y-5.4,x+k*10.8,y-1.6],[x+k*9.4,y+1.4],[x+k*4,y+.8,x+k*1.6,y-.6]],D,[x+k*4,y-5,x+k*7,y+1.4],.7);hbLimb([[x+k*9.4,y-1],[x+k*10,y+5]],4,D);hbShoe(x+k*10.4,y+8,f,B);ha([[x+k*10-2.5,y+4],[x+k*10+2.5,y+4],[x+k*10.2+2.2,y+7.6],[x+k*10.2-2.2,y+7.6]],B,[x+k*10-2.5,y,x+k*10+2.5,y],.7);}
// cloth from the belt down: half widths a (belt) and b (hem), l long, a hem of n soft folds; o: the slit in front
function hbSkirt(v,R,a,b,l,n,o={}){const {x,by,sway,f}=v,h=[],y0=by-1.4,e=v.sit?Math.min(l,5.4):l,dx=v.bk?0:-v.fb*v.blow*.35;for(let i=0;i<=n;i++){const u=i/n*2-1;h.push([x+u*b+dx+sway*.45,by+e-Math.abs(u)*.9+(o.cut?(i%2?o.cut:0):Math.sin(now*2.2+i*1.7)*.3)]);}
  const P=[[x-a,y0],[x+a,y0],[x+b*.92+dx*.5+sway*.2,by+e*.4,h[n][0],h[n][1]]];for(let i=n-1;i>=0;i--){const p=h[i],q=h[i+1];o.cut?P.push(p):P.push([(p[0]+q[0])/2,Math.max(p[1],q[1])+.9,p[0],p[1]]);}P.push([x-b*.92+dx*.5+sway*.2,by+e*.4,x-a,y0]);
  ha(P,R,[x-b,by,x+b*.9,by+2],.75,o.st||[[0,1],[.36,2],[.68,2],[1,3]]);if(HA.flat&&!o.hem)return h;ctx.save();haPath(P);ctx.clip();if(!HA.flat)for(let i=1;i<n;i++)haL([[x+(i/n*2-1)*a*.8,y0+1],[h[i][0],h[i][1]]],R[3],1.1);
  if(o.hem){const L=h.map(p=>[p[0],p[1]-(o.up||1.2)]);haL(L,o.hem[4],(o.w||1.5)+1);haL(L,o.hem[o.hi||1],o.w||1.5);}ctx.restore();return h;}
function hbTorso(v,R,st){const {x,by,bw}=v,w=7.3*bw,q=5.6*bw,p=[[x-w,by-14.4],[x,by-13,x+w,by-14.4],[x+w+.6,by-8,x+q,by-1],[x,by+.4,x-q,by-1],[x-w-.6,by-8,x-w,by-14.4]];ha(p,R,[x-w,by-12,x+w,by-3],.75,st||[[0,1],[.34,2],[.66,2],[1,4]]);v.chest=p;v.w=w;v.q=q;
  if(!HA.flat){ctx.save();haPath(p);ctx.clip();const g=ctx.createRadialGradient(x+v.f,by-12.6,2,x+v.f,by-12.6,8.4);g.addColorStop(0,'rgba(30,18,50,.42)');g.addColorStop(1,'rgba(30,18,50,0)');ctx.fillStyle=g;ctx.fillRect(x-12,by-16,24,13);ctx.restore();}}
function hbBelt(v,R,G,s=1){const {x,by,q,m}=v;ha([[x-q-.6,by-2],[x,by-.6,x+q+.6,by-2],[x+q+.9,by+.2],[x,by+1.6,x-q-.9,by+.2]],R,[x-q,by-2,x+q,by+1],.65);if(!v.bk&&G)ha([[x+m-1.9*s,by-1.6],[x+m+1.9*s,by-1.6],[x+m+1.9*s,by+1.4],[x+m-1.9*s,by+1.4]],G,[x+m-2,by-2,x+m+2,by+2],.55,[[0,0],[.4,1],[1,3]]);}
const hbIn=(v,fn)=>{ctx.save();haPath(v.chest);ctx.clip();fn();ctx.restore();};
// two scarf or ribbon tails streaming behind from (u,w) on the back shoulder
function hbTails(v,R,u,w,l,wd){const {x,by,sf}=v,s=v.bk?sf:-sf,t=now*(v.walk?6:2.4),b=v.walk?4:0;for(const i of [1,0]){const a=Math.sin(t+i*1.3)*1.3,c=Math.sin(t*1.1+i*1.3+1)*2,X=x+s*u,Y=by+w+i*2.2,ex=X+s*(l+b-i*3),ey=Y+(v.walk?.5:3.4)+i*2.6+c;
  ha([[X,Y-wd*.5],[X+s*l*.4,Y-wd*.8+a,ex,ey-wd*.62],[ex-s*2,ey+wd*.1],[ex+s*.4,ey+wd*.75],[X+s*l*.42,Y+wd*.9+a,X,Y+wd*.6]],R,[X,Y-wd,X,ey+wd],.7,i?[[0,3],[1,4]]:[[0,1],[.5,2],[1,3]]);if(!i)haL([[X+s*2,Y],[X+s*l*.42,Y+a,ex-s*2.6,ey-.2]],R[3],.8);}}
function hbScarf(v,R,up=0){const {x,f}=v,by=v.by-up,m=f*1.2;ha([[x-8,by-14.4],[x-8.8,by-7.6,x+m*.7,by-5.8],[x+8.8,by-7.6,x+8,by-14.4]],R,[x-6,by-14,x+4,by-6],.7,[[0,1],[.45,2],[1,4]]);haL([[x-7.4,by-11],[x-4,by-7.8,x+m+2,by-8]],R[3],.8);haL([[x+7.2,by-11.4],[x+5,by-9.4,x+m+2.4,by-9]],R[1],.8);haL([[x-6,by-9.4],[x-2,by-6.9,x+m+1,by-6.9]],R[4],.6);}
// an arm: c = {up, lo: sleeve above and below the elbow, bell: a wide sleeve, cuff, glove}
function hbArm(v,k,ax,ay,c){const {x,by,bw,sf}=v,sx=x+k*7.4*bw,sy=by-12,L=Math.hypot(ax-sx,ay-sy)||1,up=k<0?1:-1;ctx.save();ctx.translate(sx,sy);ctx.rotate(Math.atan2(ay-sy,ax-sx));const g=[0,2.6*up,0,-2.6*up];
  if(c.bell){ha([[-1,-2.8],[L*.4,-2.9,L*.88,-4.7],[L*.94,0,L*.88,4.7],[L*.4,2.9,-1,2.8]],c.up,[0,4*up,0,-4*up],.7);if(c.cuff){haL([[L*.8,-4],[L*.86,0,L*.8,4]],c.cuff[4],2.4);haL([[L*.8,-4],[L*.86,0,L*.8,4]],c.cuff[1],1.5);}}
  else{ha([[-1,-2.7],[L*.5,-2.3],[L*.5,2.3],[-1,2.7]],c.up,g,.7);if(c.lo)ha([[L*.44,-2.2],[L*.9,-1.9],[L*.9,1.9],[L*.44,2.2]],c.lo,g,.7);
    if(c.roll)ha([[L*.4,-2.9],[L*.56,-2.7],[L*.56,2.7],[L*.4,2.9]],c.roll,g,.6);if(c.brace){ha([[L*.48,-2.8],[L*.88,-2.3],[L*.88,2.3],[L*.48,2.8]],c.brace,g,.7);for(const u of [.58,.72])haL([[L*u,-2.5],[L*u+.5,0],[L*u,2.5]],(c.lace||c.brace)[c.lace?1:4],.8);}
    if(c.cuff)ha([[L*.52,-3.5],[L*.68,-3.2],[L*.72,3.2],[L*.52,3.5]],c.cuff,g,.65);}
  ctx.restore();const r=c.r||2.5,G=c.glove||v.skin;ctx.beginPath();ctx.arc(ax,ay,r,0,7);if(HA.flat)ctx.fillStyle=G[2];else{const q=ctx.createRadialGradient(ax-1,ay-1.3,.2,ax,ay,r+.4);q.addColorStop(0,G[1]);q.addColorStop(.5,G[2]);q.addColorStop(1,G[3]);ctx.fillStyle=q;}ctx.fill();ctx.strokeStyle=G[5];ctx.lineWidth=.7;ctx.stroke();
  if(!v.bk)haL([[ax+sf*.4,ay+.3],[ax+sf*.5,ay+r-.5]],G[4],.5);return [sx,sy];}
const hbQ=(sx,sy,o,R,p,st,lw=.7)=>ha(p.map(z=>z.map((v,i)=>i%2?sy+v:sx+o*v)),R,[sx-3.5,sy-6,sx+5,sy+6],lw,st),hbq=(sx,sy,o,p,c,w)=>haL(p.map(z=>z.map((v,i)=>i%2?sy+v:sx+o*v)),c,w);
function hbSun(x,y,r,G){const p=[];for(let i=0;i<16;i++){const a=i*Math.PI/8,q=i%2?r*.62:r;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q]);}ha(p,G,[x-r,y-r,x+r,y+r],.5,[[0,0],[.45,1],[1,3]]);ctx.beginPath();ctx.arc(x,y,r*.42,0,7);ctx.fillStyle=G[0];ctx.fill();ctx.strokeStyle=G[4];ctx.lineWidth=.45;ctx.stroke();}
// a pouch or a book on the belt, on the side away from the weapon
function hbPouch(v,R,G,dx=6.2,w=2.5){if(v.sit)return;const {x,by,sf}=v,a=x-sf*dx+v.sway*.12,b=by+.6;ha([[a-w,b],[a+w,b],[a+w+.4,b+4.4,a+w-.6,b+4.8],[a-w+.6,b+4.8],[a-w-.4,b+4.4,a-w,b]],R,[a-w,b,a+w,b+4],.65);ha([[a-w-.2,b-.3],[a+w+.2,b-.3],[a+w,b+1.8],[a,b+3],[a-w,b+1.8]],R,[a-w,b,a+w,b+3],.55,[[0,1],[1,2]]);ctx.beginPath();ctx.arc(a,b+2,.7,0,7);ctx.fillStyle=G[1];ctx.fill();}
const HBJ={
  novice:{sit:'cross',R:['lin','ves','red','lea','gold','pant','boot','roll'],
    arm:R=>({up:R.lin,lo:null,skinlo:1,roll:R.lin}),
    back(v){const {x,by,sf,R}=v,s=v.bk?-sf*Math.max(0,v.tq||0)*3.4:-sf*4.6;if(!v.sit||v.bk){const a=x+s,b=by-8;ha([[a-6.6,b-4.6],[a+6.6,b-4.6],[a+7.4,b+5,a+5.6,b+6],[a-5.6,b+6],[a-7.4,b+5,a-6.6,b-4.6]],R.lea,[a-6,b-4,a+6,b+6],.75);ha([[a-6.9,b-5],[a+6.9,b-5],[a+6.4,b-.4],[a,b+1.4,a-6.4,b-.4]],R.lea,[a-6,b-5,a+5,b],.65,[[0,1],[1,2]]);
        for(const k of [-3,3]){haL([[a+k,b-3.6],[a+k,b+2.6]],R.lea[4],1.3);ctx.beginPath();ctx.arc(a+k,b+1.2,.8,0,7);ctx.fillStyle=R.gold[1];ctx.fill();}
        hbLimb([[a-7,b+7.4],[a+7,b+7.4]],4,R.roll);for(const k of [-3.6,3.6])haL([[a+k,b+5.4],[a+k,b+9.4]],R.lea[4],1);}
      hbTails(v,R.red,6,-11.6,13,3.4);},
    low(v){const {R}=v;hbSkirt(v,R.lin,6,8.2,v.sit?4:6.6,4,{hem:R.red,hi:2,w:1,up:1.5});},
    body(v){const {x,by,m,R}=v;hbTorso(v,R.lin);hbIn(v,()=>{for(const k of [-1,1])ha([[x+m+k*2.4,by-15],[x+k*9.6,by-15],[x+k*9.6,by+1],[x+m+k*3.4,by+1]],R.ves,[x-8,by-12,x+8,by-3],.7,[[0,1],[.4,2],[1,3]]);if(!v.bk){for(const d of [0,3])haL([[x+m-2,by-7.4+d],[x+m+2,by-6+d]],R.lea[2],.8);}});},
    belt(v){hbBelt(v,v.R.lea,v.R.gold,.85);if(!v.bk)hbPouch(v,v.R.lea,v.R.gold);},neck(v){hbScarf(v,v.R.red);}},
  arcanist:{sit:'lotus',R:['c','lin','gold','gem','lea','book','pant','boot'],robe:1,
    arm:R=>({up:R.c,bell:1,cuff:R.gold}),
    cape(v){const {x,by,sf,sway,R}=v,s=-sf,b=v.bk?0:-v.fb*(2+v.blow),t=now*(v.walk?6:2.2),h=i=>Math.sin(t+i*1.5)*.6,e=v.sit?-5:0,P=[[x-s*4,by-15],[x+s*8.6,by-15],[x+s*13.4+b*.4,by-6,x+s*14.6+b+sway,by+4.4+e+h(0)],[x+s*10.4+b+sway,by+3.4+e+h(1)],[x+s*8+b+sway,by+7.2+e+h(2)],[x+s*4+b+sway*.7,by+4.2+e+h(3)],[x+s*.6+b*.6+sway*.5,by+6.2+e+h(4)],[x-s*2.4,by-3,x-s*4,by-15]];
      ha(P,R.c,[x+s*3,by-15,x+s*10+b,by+7],.75,[[0,2],[.5,3],[1,4]]);ctx.save();haPath(P);ctx.clip();const L=[P[2].slice(2),P[3],P[4],P[5],P[6]];haL(L,R.gold[4],3);haL(L,R.gold[1],1.9);for(const [a,d] of [[6,-6],[9.6,-1.6],[3.4,-.4],[8.4,-10]]){const q=x+s*a+b*.5+sway*.5,p=by+d+e*.5;haL([[q-1.1,p],[q+1.1,p]],R.gold[0],.8);haL([[q,p-1.3],[q,p+1.3]],R.gold[0],.8);}ctx.restore();},
    back(v){if(!v.bk)this.cape(v);},rear(v){this.cape(v);},
    low(v){const {x,by,m,R}=v;hbSkirt(v,R.c,6,10.4,v.sit?5.4:8.8,6,{hem:R.gold,w:1.5,up:1.7});if(!v.bk&&!v.sit)ha([[x+m-1.6,by],[x+m+1.6,by],[x+m*1.4+3.7+v.sway*.4,by+8.4],[x+m*1.4+v.sway*.4,by+9.3],[x+m*1.4-3.3+v.sway*.4,by+8.4]],R.lin,[x-3,by,x+4,by+7],.65);},
    body(v){const {x,by,m,R}=v;hbTorso(v,R.c);if(v.bk)return;hbIn(v,()=>{ha([[x+m-4.6,by-15],[x+m+4.6,by-15],[x+m+1.7,by+1],[x+m-1.7,by+1]],R.lin,[x+m-4,by-12,x+m+4,by-2],0,[[0,1],[.5,2],[1,3]]);for(const k of [-1,1]){haL([[x+m+k*4.8,by-15],[x+m+k*1.8,by+1]],R.gold[4],2);haL([[x+m+k*4.8,by-15],[x+m+k*1.8,by+1]],R.gold[1],1.1);}});},
    belt(v){const {x,by,sf,R,sway}=v;hbBelt(v,R.lea,R.gold,.8);if(v.bk||v.sit)return;const a=x-sf*7+sway*.12,b=by+.4;ctx.save();ctx.translate(a,b);ctx.rotate(sf*.1);ha([[-2.8,0],[2.9,0],[2.9,6.4],[-2.8,6.4]],R.book,[-3,0,3,6],.7);ha([[-2.3,5.2],[2.9,5.2],[2.9,6.4],[-2.3,6.4]],R.lin,[-2,5,3,6],.45);haL([[-1.8,0],[-1.8,5]],R.book[4],.8);haStar(.5,2.6,1.8,R.gold);ctx.restore();},
    pad(v,k,sx,sy){const {R}=v,o=k;if(k===v.sf){hbQ(sx,sy,o,R.c,[[-2.8,.6],[-2.6,-3.4,1.6,-3.6],[5.4,-3,6.2,2.2],[2,2.8,-2.8,.6]],[[0,1],[.6,2],[1,3]]);hbq(sx,sy,o,[[-2,.7],[2,2,5.6,1.6]],R.gold[1],.9);return;}
      hbQ(sx,sy,o,R.lin,[[-3,2],[4,3,8.6,8.6],[4,7.6],[1.4,9.6],[-1.2,6.4],[-4.2,7]],[[0,0],[1,2]]);hbQ(sx,sy,o,R.c,[[-4,-3.4],[2,-6,6.4,-1.8],[9.4,2,9.6,6.6],[5,5],[2.2,7.6],[-.6,4.4],[-4.2,5]],[[0,1],[.5,2],[1,4]]);hbq(sx,sy,o,[[9,5.8],[5,4],[2.2,6.4],[-.6,3.3],[-3.8,4]],R.gold[1],1);if(!v.bk)haStar(sx+o*2,sy-.6,2.4,R.gold);},
    neck(v){const {x,by,m,R}=v;for(const k of [-1,1])ha([[x+m*.6+k*.6,by-9.4],[x+k*8,by-11.6],[x+k*8.4,by-15.6],[x+k*4,by-14.6]],R.c,[x-7,by-15,x+7,by-10],.7,[[0,1],[.5,2],[1,3]]);ha([[x+m*.9,by-9.2],[x+m*.9+2,by-6.8],[x+m*.9,by-3.6],[x+m*.9-2,by-6.8]],R.gem,[x+m-2,by-9,x+m+2,by-4],.6,[[0,0],[.4,1],[1,3]]);}},
  ranger:{sit:'knees',R:['c','leaf','lea','lin','gold','fl','pant','boot'],
    arm:R=>({up:R.lin,lo:R.lin,brace:R.lea,lace:R.gold,glove:R.lea}),
    quiver(v){const {x,by,sf,R}=v,s=v.bk?-sf:-sf;ctx.save();ctx.translate(x+s*(v.bk?5:11),by-(v.bk?9:10));ctx.rotate(s*(v.bk?.66:.5));for(const [a,h] of [[-1.7,-13],[.1,-14.6],[1.9,-12.6]]){haL([[a,-5],[a,h]],R.lea[4],1.5);haL([[a,-5],[a,h]],R.gold[1],.8);ha([[a,h-2.8],[a+1.5,h-1],[a+1.4,h+2.6],[a,h+1.6],[a-1.4,h+2.6],[a-1.5,h-1]],R.fl,[a-1.5,h-2,a+1.5,h+2],.6,[[0,1],[1,3]]);}
      ha([[-3.3,-6],[3.3,-6],[2.6,8],[0,9.4,-2.6,8]],R.lea,[-3.3,0,3.3,1],.75,[[0,1],[.4,2],[1,4]]);for(const h of [-5.6,5])ha([[-3.5,h-1],[3.5,h-1],[3.3,h+1.1],[-3.3,h+1.1]],R.gold,[-3,0,3,0],.55);ctx.restore();},
    cape(v){const {x,by,sf,sway,R}=v,s=-sf,b=v.bk?0:-v.fb*(2.2+v.blow),t=now*(v.walk?6:2.2),h=i=>Math.sin(t+i*1.4)*.6,e=v.sit?-5:0;for(const i of [1,0]){const l=i?0:-6.4,w=i?0:-1.6,z=v.bk?-10.6-w:-2,P=[[x-s*(v.bk?8:4),by-15],[x+s*8.4,by-15],[x+s*(12.6+w)+b*.4,by-7,x+s*(14.4+w)+b+sway,by+3+l+e+h(0)]];const n=v.bk?6:4,x0=14.4+w;for(let j=1;j<=n*2;j++){const u=x0+(z-x0)*j/(n*2);P.push([x+s*u+b*(1-j/(n*3))+sway*.8,by+(j%2?7.4:4)+l+e+h(j)]);}
        ha(P,R.c,[x+s*2,by-15,x+s*10+b,by+7],.75,i?[[0,3],[1,4]]:[[0,1],[.5,2],[1,3]]);if(!HA.flat)for(let j=1;j<=n*2;j+=2){const q=P[2+j];haL([[q[0]-s*.4-b*.12,q[1]-6],[q[0],q[1]-1]],i?R.c[2]:R.leaf[2],.8);}}},
    back(v){if(!v.bk){this.quiver(v);this.cape(v);}},rear(v){this.cape(v);this.quiver(v);},
    low(v){const {R}=v;hbSkirt(v,R.c,6,9.2,v.sit?4.4:7.4,8,{cut:-2.2});hbSkirt(v,R.lea,6,7.2,v.sit?2:3,2,{hem:R.gold,w:.8,up:.9});},
    body(v){const {x,by,m,R}=v;hbTorso(v,R.lin);hbIn(v,()=>{ha(v.bk?[[x-9,by-15],[x+9,by-15],[x+9,by+1],[x-9,by+1]]:[[x-9,by-15],[x+m-5,by-15],[x+m-2.6,by-5],[x+m,by-1.4],[x+m+2.6,by-5],[x+m+5,by-15],[x+9,by-15],[x+9,by+1],[x-9,by+1]],R.lea,[x-8,by-12,x+8,by-2],.7,[[0,1],[.36,2],[1,4]]);if(!v.bk){for(const d of [0,2])haL([[x+m-2.8+d*.3,by-6+d],[x+m+2.8-d*.3,by-5+d]],R.lea[3],.9);
        const s=-v.sf;haL([[x+s*8,by-14],[x-s*6,by-1]],R.lea[5],3.3);haL([[x+s*8,by-14],[x-s*6,by-1]],R.lea[3],2.1);}});},
    belt(v){hbBelt(v,v.R.lea,v.R.gold);if(!v.bk)hbPouch(v,v.R.lea,v.R.gold);},
    pad(v,k,sx,sy){const {R}=v,o=k;if(k===v.sf){hbQ(sx,sy,o,R.lea,[[-3,1.4],[4.4,1.4,6.4,5],[2,5.8,-2.2,4]],[[0,2],[1,4]]);hbQ(sx,sy,o,R.lea,[[-3.4,1.6],[-3,-3.6,1.8,-3.8],[5.6,-3,6.2,2.6],[2,3.2,-3.4,1.6]],[[0,1],[.5,2],[1,3]]);hbq(sx,sy,o,[[-2.6,1.1],[2,2.3,5.6,1.9]],R.gold[1],.8);return;}
      for(const [d,c] of [[3,3],[0,0]])hbQ(sx,sy+d,o,R.c,[[-4,-3.6],[2,-6,6.6,-2],[9.4,1.4,10.2,5.4],[6.6,3.8],[5.2,7],[2.6,4],[.6,6.8],[-1.4,3.4],[-4,5]],c?[[0,3],[1,4]]:[[0,1],[.5,2],[1,3]]);hbq(sx,sy,o,[[-1,-2.6],[2.4,-2,5,4.6]],R.leaf[1],.8);},
    neck(v){const {x,by,m,R}=v;ha([[x-7.4,by-15],[x-8.4,by-9,x+m,by-7],[x+8.4,by-9,x+7.4,by-15]],R.c,[x-6,by-15,x+5,by-9],.7,[[0,1],[.45,2],[1,4]]);haL([[x-6,by-12.6],[x-3,by-10.8,x+m,by-10.6],[x+4,by-11,x+6.2,by-13]],R.c[4],.8);const a=x+m,b=by-7;ha([[a,b-2.6],[a+3,b-.8,a+.2,b+3],[a-3,b-.8,a,b-2.6]],R.leaf,[a-2,b-2,a+2,b+2],.6,[[0,0],[.4,1],[1,3]]);haL([[a,b-1.6],[a+.1,b+2]],R.c[3],.5);}},
  cleric:{sit:'seiza',R:['c','c2','gold','lin','lea','herb','pant','boot'],robe:1,
    arm:R=>({up:R.c,bell:1,cuff:R.c2}),
    back(v){if(!v.bk)hbTails(v,v.R.c2,5,-10,8,2.8);},
    rear(v){const {x,by,R,sway}=v;for(const k of [-1,1]){const w=sway*.4+k*.2;ha([[x+k*1.6-1.7,by-10],[x+k*1.6+1.7,by-10],[x+k*3+2+w,by+5],[x+k*3+w,by+6.6],[x+k*3-2+w,by+5]],R.c2,[x-4,by-8,x+4,by+4],.65);haL([[x+k*3-1.7+w,by+3.6],[x+k*3+1.7+w,by+3.6]],R.gold[1],1);}hbSun(x,by-6.6,3.4,R.gold);},
    low(v){const {x,by,m,R}=v,u=v.sway*.45;hbSkirt(v,R.c,6,9.8,v.sit?5.2:9,5,{hem:R.c2,w:1.8,up:1.6});if(v.bk||v.sit)return;for(const k of [-1,1]){const a=x+m+k*2.3;ha([[a-1.6,by],[a+1.6,by],[a+k*.8+1.9+u,by+5.8],[a+k*.8+u,by+7.4],[a+k*.8-1.9+u,by+5.8]],R.c2,[a-2,by,a+2,by+6],.6);haL([[a+k*.8-1.6+u,by+4.4],[a+k*.8+1.6+u,by+4.4]],R.gold[1],.9);}},
    body(v){const {x,by,m,R}=v;hbTorso(v,R.c);if(!v.bk)hbIn(v,()=>{for(const k of [-1,1]){ha([[x+m+k*2.6,by-15],[x+m+k*5.8,by-15],[x+m+k*4.2,by+1],[x+m+k*1.4,by+1]],R.c2,[x-5,by-12,x+5,by-2],.6);haL([[x+m+k*5.2,by-14],[x+m+k*3.7,by+1]],R.gold[1],.8);}});},
    belt(v){const {x,by,sf,R}=v;hbBelt(v,R.gold,null);if(v.bk||v.sit)return;hbPouch(v,R.lea,R.gold,6.4,2.4);const a=x-sf*7.6,b=by+.4;for(const d of [-.6,.5])ha([[a,b],[a+d*4,b-1.6,a+d*3.4,b-3.4],[a+d,b-2.6,a,b]],R.herb,[a-2,b-3,a+2,b],.45,[[0,1],[1,3]]);},
    pad(v,k,sx,sy){const {R}=v,o=k,n=k===v.sf?.84:1;const z=p=>p.map(q=>q.map(u=>u*n));hbQ(sx,sy,o,R.c2,z([[-4.6,1],[5,1,10.6,6.2],[7,6],[7.6,9],[3.8,7.2],[3,9.6],[.2,6.8],[-4,7]]),[[0,2],[1,4]]);hbQ(sx,sy,o,R.c,z([[-5,-3.6],[2,-6,7,-2.4],[9.6,-.2,11.4,3],[7.6,2.8],[8,5.6],[4.4,4],[3.4,6.4],[.6,3.6],[-4.6,4.4]]),[[0,0],[.5,1],[1,3]]);hbq(sx,sy,o,z([[10,2.3],[6.6,1.7],[6.8,4.1],[4,2.8],[3,4.8],[.6,2.4],[-4,3.2]]),R.gold[2],.8);},
    neck(v){const {x,by,m,R}=v;ha([[x-6.6,by-15.4],[x-7,by-11.4,x+m,by-9.4],[x+7,by-11.4,x+6.6,by-15.4]],R.c,[x-6,by-15,x+6,by-10],.7,[[0,1],[.6,2],[1,3]]);haL([[x-5.8,by-12.8],[x-4,by-10.9,x+m,by-10.4],[x+4,by-10.9,x+5.8,by-12.8]],R.gold[1],.9);hbSun(x+m,by-8.2,2.9,R.gold);}},
  shade:{sit:'knees',R:['c','c2','st','red','lea','gold','pant','boot'],
    arm:R=>({up:R.c2,lo:R.c2,brace:R.lea,lace:R.st,glove:R.lea}),
    knives(v){const {x,by,R}=v;for(const k of [-1,1]){ctx.save();ctx.translate(x-(v.bk?0:v.sf*1.2)+k*9.6,by-14.6);ctx.rotate(k*.86);ha([[-1.5,-3],[1.5,-3],[1.3,20.6],[0,23],[-1.3,20.6]],R.lea,[-1.5,0,1.5,0],.7);haL([[-1.3,18.6],[1.3,18.6]],R.gold[1],1);ha([[-3.4,-4.4],[3.4,-4.4],[3,-2.6],[-3,-2.6]],R.st,[-3,0,3,0],.6,HA_M);ha([[-1.1,-11],[1.1,-11],[1.2,-4.4],[-1.2,-4.4]],R.red,[-1,0,1,0],.6);for(const h of [-9.4,-7.6,-5.8])haL([[-1.1,h+.5],[1.1,h-.5]],R.red[4],.8);ctx.beginPath();ctx.arc(0,-12,1.6,0,7);ctx.fillStyle=R.gold[1];ctx.fill();ctx.strokeStyle=R.gold[5];ctx.lineWidth=.55;ctx.stroke();ctx.restore();}},
    back(v){if(!v.bk){this.knives(v);hbTails(v,v.R.red,6,-11.6,20,4.6);}},rear(v){this.knives(v);hbTails({...v,sf:-v.sf},v.R.red,2,-11,20,4.6);},
    low(v){const {x,by,R,sway,sf}=v,b=v.bk?0:-v.fb*(1+v.blow*.6);if(!v.sit)for(const k of [sf,-sf])ha([[x+k*1.4,by-1],[x+k*6.4,by-1],[x+k*8+b*.4,by+2,x+k*8.4+b+sway*.6,by+7.4],[x+k*4+b*.6+sway*.4,by+4.4,x+k*2+b*.3,by+3.6]],R.c,[x-7,by,x+7,by+6],.7,[[0,1],[.4,2],[1,4]]);if(!v.sit)haL([[x-sf*6.8+b*.3,by+1],[x-sf*7.9+b*.9+sway*.6,by+6]],R.st[2],.8);},
    body(v){const {x,by,m,R}=v,s=v.sf;hbTorso(v,R.c);hbIn(v,()=>{if(v.bk){haL([[x,by-14],[x,by]],R.c[4],.8);return;}ha([[x+m+s*4.4,by-15],[x+m+s*10,by-15],[x+m+s*10,by+1],[x+m-s*2.6,by+1]],R.c2,[x+m,by-12,x+m+s*7,by],.6,[[0,2],[1,4]]);haL([[x+m+s*4.4,by-15],[x+m-s*2.6,by+1]],R.st[2],1.1);haL([[x-s*8,by-13],[x+s*7,by-3.4]],R.lea[5],3);haL([[x-s*8,by-13],[x+s*7,by-3.4]],R.lea[2],1.9);});},
    belt(v){const {x,by,sf,R}=v;hbBelt(v,R.lea,R.st,.9);if(v.bk)return;hbPouch(v,R.lea,R.gold,6,2.2);if(!v.sit)for(let i=0;i<3;i++){const a=x+sf*(3.6+i*1.9),b=by+1;ha([[a-.8,b],[a+.8,b],[a+.7,b+3],[a,b+4.8],[a-.7,b+3]],R.st,[a-.8,b,a+.8,b],.5,HA_M);}},
    pad(v,k,sx,sy){const {R}=v,o=k;if(k===v.sf)return;hbQ(sx,sy,o,R.lea,[[-2,2.2],[5,2.4,7.4,6.2],[3,7,-1.4,5]],[[0,2],[1,4]]);hbQ(sx,sy,o,R.lea,[[-3.6,1.4],[-3.4,-4,2,-4.4],[6.6,-3.8,8.6,2.8],[3,3.6,-3.6,1.4]],[[0,1],[.45,2],[1,4]]);hbq(sx,sy,o,[[-2.8,.9],[3,2.7,7.9,2.2]],R.st[2],.9);for(const [a,b] of [[-.6,-1.6],[2.4,-2],[5.2,-.6]]){ctx.beginPath();ctx.arc(sx+o*a,sy+b,.75,0,7);ctx.fillStyle=R.st[1];ctx.fill();ctx.strokeStyle=R.lea[5];ctx.lineWidth=.35;ctx.stroke();}},
    neck(v){hbScarf(v,v.R.red);}},
  forgehand:{sit:'wide',R:['c','lea','lea3','cop','st','or','or2','glv','red','pant','boot'],stout:1.08,
    arm:R=>({up:R.c,lo:null,skinlo:1,roll:R.c,cuff:R.glv,glove:R.glv,r:3.1}),
    hammer(v){const {x,by,R}=v,s=-v.sf;ctx.save();ctx.translate(x+s*(v.bk?6:9.5),by-10);ctx.rotate(s*.72);ha([[-1.3,-9],[1.3,-9],[1.3,13],[-1.3,13]],R.lea3,[-1.3,0,1.3,0],.7);ha([[-1.7,11],[1.7,11],[1.7,14.4],[-1.7,14.4]],R.st,[-1.7,0,1.7,0],.6,HA_M);
      ha([[-7.4,-16.4],[7.4,-16.4],[8.2,-15.4],[8.2,-8.4],[7.4,-7.4],[-7.4,-7.4],[-8.2,-8.4],[-8.2,-15.4]],R.st,[-3,-17,3,-7],.8,HA_M);for(const k of [-1,1])haL([[k*5,-16],[k*5,-7.8]],R.st[4],.9);ha([[-2.6,-16.9],[2.6,-16.9],[2.6,-6.9],[-2.6,-6.9]],R.cop,[-2.6,-14,2.6,-9],.65,[[0,0],[.4,1],[1,3]]);ctx.restore();},
    back(v){if(!v.bk)this.hammer(v);},rear(v){const {x,by,R}=v;for(const k of [-1,1])haL([[x+k*6,by-14],[x-k*5,by-1]],R.lea[3],2.2);this.hammer(v);},
    low(v){const {x,by,R}=v;if(v.bk){hbSkirt(v,R.c,6.2,7.6,v.sit?3.4:4.6,3);return;}hbSkirt(v,R.c,6.2,8,v.sit?3:4.6,3);if(!v.sit)hbSkirt(v,R.lea,5.4,6.6,8,2,{hem:R.cop,w:1.3,up:1.6});},
    body(v){const {x,by,m,R}=v;hbTorso(v,R.c);if(v.bk)return;hbIn(v,()=>{ha([[x+m-4,by-12],[x+m+4,by-12],[x+m+5.8,by-6,x+m+5.6,by+1],[x+m-5.6,by+1],[x+m-5.8,by-6,x+m-4,by-12]],R.lea,[x-5,by-11,x+6,by],.7,[[0,1],[.4,2],[1,3]]);for(const k of [-1,1]){haL([[x+m+k*3.6,by-11.4],[x+k*6.8,by-15]],R.lea[5],2.6);haL([[x+m+k*3.6,by-11.4],[x+k*6.8,by-15]],R.lea[2],1.6);ctx.beginPath();ctx.arc(x+m+k*3.4,by-10.8,.85,0,7);ctx.fillStyle=R.cop[1];ctx.fill();}});
      const a=x+m,b=by-4.6;ha([[a,b-4.2],[a+.8,b-2,a+2.5,b-.6],[a+3.2,b+2.6,a,b+2.8],[a-3.2,b+2.6,a-2.5,b-.8],[a-1.4,b-1,a-1.2,b-2],[a-.8,b-3,a,b-4.2]],R.or,[a,b-4,a,b+3],.6,[[0,1],[.5,2],[1,3]]);ha([[a+.1,b-1.4],[a+1.7,b+.8,a+.1,b+2],[a-1.6,b+.9,a+.1,b-1.4]],R.or2,[a,b-1,a,b+2],0,[[0,0],[1,2]]);},
    belt(v){const {x,by,sf,R}=v;hbBelt(v,R.lea3,R.cop);if(v.bk||v.sit)return;const a=x+sf*5.4,b=by+.8;for(const d of [-1,1])haL([[a+d*.9,b],[a-d*.6,b+3.4],[a+d*1.1,b+6]],R.st[5],1.7);for(const d of [-1,1])haL([[a+d*.9,b],[a-d*.6,b+3.4],[a+d*1.1,b+6]],R.st[1],.8);},
    pad(v,k,sx,sy){const {R}=v,o=k;if(k===v.sf)return;hbQ(sx,sy,o,R.lea,[[-2,2.4],[5,2.6,7.6,6.8],[3,7.6,-1.4,5.4]],[[0,2],[1,4]]);hbQ(sx,sy,o,R.lea,[[-3.8,1.6],[-3.6,-4,2.2,-4.4],[7,-3.8,8.8,3],[3,3.9,-3.8,1.6]],[[0,1],[.45,2],[1,3]]);hbq(sx,sy,o,[[-3,1],[3,2.8,8,2.3]],R.cop[1],1.1);for(const [a,b] of [[-.8,-1.5],[2.4,-2],[5.4,-.6]]){ctx.beginPath();ctx.arc(sx+o*a,sy+b,.85,0,7);ctx.fillStyle=R.cop[1];ctx.fill();ctx.strokeStyle=R.lea[5];ctx.lineWidth=.35;ctx.stroke();}},
    neck(v){hbScarf(v,v.R.red,2.2);}}
};
const hbPal=new WeakMap();
function hbRamps(j){const K=hbK(j);let r=hbPal.get(K);if(!r){r={};for(const k of HBJ[j].R)r[k]=haRamp(K[k]);hbPal.set(K,r);}return r;}
const HERO_TURN={}; // a job's stronger turn to the side (js/novicefeel.js)
function drawHeroNew(j,x,y,hair,face,walk,opt){const J=HBJ[j],R=hbRamps(j);
  const ride=!!opt.ride,sit=!!opt.sit&&!ride,L=opt.look||{style:0,eye:'#5a3a22',skin:'#f6d6b8',seed:0},H=haRamp(L.hair||hair),f=HW_TURN!==null&&!opt.sit&&!ride?HW_TURN:(sit||ride)&&typeof D8V!=='undefined'&&D8V?D8V.f:face<0?-1:1,sf=f<0?-1:1,bk=!!opt.back,sd=L.seed||0,bw=(BUILD_W[L.body|0]||1)*(J.stout||1),Y=HA_HAIR[L.style|0]||HA_HAIR[0],JH=!opt.hat&&window.JOBHEAD_ON&&!window.JOBHEAD_OFF,hat=JH||!!opt.hat&&!HA_SMALL.has(opt.hat);HA.flat=haFlat();
  // (v2.3.819) tn: how far the body and face turn to the side they face (1 = the slight turn of before)
  const SD=typeof D8V!=='undefined'&&D8V&&D8V.side&&!bk?1:0,tn=SD?sf*2:(HERO_TURN[j]&&!sit&&!ride?HERO_TURN[j]:1)*f,tq=SD?.9:Math.abs(tn)-1,LW=SD?.36:1; // (v2.3.820) SD: from the side (js/dir8.js)
  const sq=fn=>{if(!SD)return fn();ctx.save();ctx.translate(x-sf*.6,0);ctx.scale(.76,1);ctx.translate(-x,0);try{fn();}finally{ctx.restore();}};
  const G=(WALK2&&WALK_JOB&&walk&&HW_GAIT)||opt.gait||{leg:1,bob:1,arm:1},GC=(walk&&G.crouch?G.crouch*HW_AMP:0)+(HW_ATK?HW_ATK.crouch:0),wk=walk?Math.sin(walk*12):0,bob=walk?(1-Math.abs(wk))*2.2*HW_AMP*G.bob:0,br=walk?0:Math.sin(now*2.2+sd);
  const by=(sit?y-8.6+((opt.sitPose&&opt.sitPose.hip!==undefined?opt.sitPose.hip:6)+.6):ride?y-9.4+(opt.sit?7:0):y-10.6)-bob+GC-br*(sit?.3:.5),hx=x+(SD?0:tn*.3),hy=by-20.9-Math.sin(now*2.2+sd-.6)*.25,sway=Math.sin(now*3+sd)*1.1+wk*1.5;LAST_HY=hy;
  const TR=walk&&HW_CUR?.25+.75*Math.abs(HW_CUR.x):1,v={x,y,by,f:tn,tq,sf,bk,sit,ride,walk,wk,sway,bw,R,skin:hbSkin(L.skin||'#f6d6b8'),fb:f*TR,blow:walk?3+Math.abs(wk)*2:0,m:bk?0:tn*1.2,w:7.3*bw,q:5.6*bw};
  if(!HERO2_HI)shadow(x,y,12);ctx.lineJoin='round';ctx.lineCap='round';
  if(bk&&J.under)J.under(v);if(!bk){sq(()=>J.back(v));if(!SD)haHairBack(hx,hy,sf,H,now,walk,Y,hat);}
  if(SD)v.bw=bw*D8_ARM;
  const D=R[J.pantF]||R.pant,B=opt.shoes&&ITEMS[opt.shoes]&&ITEMS[opt.shoes].type==='shoes'&&/^#[0-9a-f]{6}$/i.test(ITEMS[opt.shoes].col)?haRamp(ITEMS[opt.shoes].col):R.boot,hip=by+1;
  if(ride){if(typeof M3!=='undefined'&&M3.legs)M3.rc={pant:D[2],boot:B[2]};else for(const k of [-sf,sf])hbRide(x,y,sf,k,D,B);}
  else if(sit&&typeof D8V!=='undefined'&&D8V&&(D8V.side||D8V.dir))d8SitLegs(x,y,by,sf,(opt.sitPose&&opt.sitPose.legs)||J.sit,D,B,null,0);
  else if(sit){if(bk)for(const k of [-1,1])hbLimb([[x+k*3,by+1],[x+k*9,y-1.4]],4.8,D);}
  else for(const k of (walk&&HW_CUR&&Math.abs(HW_CUR.y)>.3?(wk*f*HW_CUR.y>0?[-1,1]:[1,-1]):bk?[-sf,sf]:[sf,-sf])){
    const s=k*wk*4.8*HW_AMP*G.leg+k*(opt.stance||0)+(HW_ATK?k*HW_ATK.stance*(k*f>0?1:.55):0),lift=walk?Math.max(0,k*f*Math.cos(walk*12))*3.4*HW_AMP*(G.lift||1):0,hv=walk?hwStep(s*f):null,fx=x+k*3.7*LW+(hv?hv[0]:s),fy=y-1.2-lift+(hv?hv[1]:0),FV=HW_CUR?[HW_CUR.x,HW_CUR.y*.85]:[f,0],bend=walk?.8+lift*.75+GC*.7:HW_ATK?.4+GC*.9:0;
    const kx=(x+k*3.5*LW+fx)/2+FV[0]*bend,ky=(hip+fy-2.2)/2+FV[1]*bend-bend*.3-.4,T=bk?.1+Math.max(0,tq)*.8:Math.min(1.45,Math.abs(tn)),o=sf;
    ha([[x+k*3.3*LW-2.6,hip-1],[x+k*3.3*LW+2.6,hip-1],[kx+2.5,ky+1],[fx+2.1,fy-1],[fx-2.1,fy-1],[kx-2.5,ky+1]],D,[x+k*3.3*LW-2.6,hip,x+k*3.3*LW+3,hip+1],.7);
    ha([[fx-o*2.6,fy-2.4],[fx-o*3.2,fy+1.1,fx-o*1.8,fy+1.2],[fx+o*(1.6+T*2.6),fy+1.2],[fx+o*(3+T*2.6),fy+.9,fx+o*(2.4+T*2),fy-1],[fx+o*(1.8+T*.8),fy-2.6,fx+o*1.6,fy-3]],B,[fx-1,fy-3,fx+1,fy+1.4],.7,[[0,1],[.4,2],[1,4]]);
    if(J.leg)J.leg(v,fx,fy,kx,ky);else if(!J.robe){ha([[kx-2.8,ky+1],[kx+2.8,ky+1],[fx+2.4,fy-1.8],[fx,fy-1.2,fx-2.4,fy-1.8]],B,[kx-3,ky,kx+3.2,ky+1],.7);ha([[kx-3.1,ky-.2],[kx+3.1,ky-.2],[kx+3,ky+1.7],[kx-3,ky+1.7]],B,[kx-3,ky,kx+3,ky],.55,[[0,1],[.6,2],[1,3]]);}}
  // ---- arms ----
  const C=J.arm(R);if(C.skinlo)C.lo=v.skin;if(C.bare)C.up=v.skin;const WP=opt.wp&&!opt.sit&&!ride?opt.wp:null,hand=k=>{const h8=(sit||ride)&&typeof D8V!=='undefined'&&D8V&&d8Rest(k,opt,x,y,by,sf,J.sit);if(h8)return h8;if(WP&&WP.o&&k!==WP.k)return d8Hand(WP,x,by,sf);if(opt.hands&&!WP){const h=opt.hands[k===sf?0:1];return [x+f*h[0],by+h[1]];}if(opt.cast)return [x+k*11.5*v.bw+(SD?sf*5:0),by-17+Math.sin(now*9+k)*1.2];
    const sw=walk?-k*wk*3.8*HW_AMP*G.arm:0,hv=walk?hwStep(sw*f):null;return [x+k*9.9*v.bw+(hv?hv[0]:sw),by-3+(walk?Math.abs(wk)*-.6:0)+br*.3+(hv?hv[1]:0)];};
  const arm=k=>{const [a,b]=hand(k),[sx,sy]=hbArm(v,k,a,b,C);if(J.pad)J.pad(v,k,sx,sy,a,b);},first=!opt.sit&&!ride&&!opt.cast&&!opt.hands?sf:opt.cast&&!opt.hands?-1:-sf;
  const right=n=>{const q=rightArmDraw(v,WP,C,hand(WP.k),n);if(WP.job&&n!==2&&J.pad)J.pad(v,WP.k,...q);};
  const late=(sit||ride)&&typeof D8V!=='undefined'&&D8V&&D8V.dir>0;if(WP){if(!WP.near)right(0);if(bk||WP.near)arm(-WP.k);}else if(bk)for(const k of [-sf,sf])arm(k);else if(!late)arm(first);
  v.bw=bw;sq(()=>{J.low(v);J.body(v);J.belt(v);});if(SD)v.bw=bw*D8_ARM;if(bk&&J.rear)J.rear(v);else if(bk)J.back(v);
  if(!bk&&sit)if(typeof D8V!=='undefined'&&D8V&&(D8V.side||D8V.dir))d8SitLegs(x,y,by,sf,(opt.sitPose&&opt.sitPose.legs)||J.sit,D,B,null,1);else hbSit(x,y,sf,(opt.sitPose&&opt.sitPose.legs)||J.sit,D,B);
  if(!bk){if(!WP){if(late)arm(first);arm(-first);}else if(!WP.near)arm(-WP.k);sq(()=>J.neck(v));if(WP&&WP.near)right(1);const fc=SD?haFaceSide(hx,hy,sf,L,H,{down:typeof HERO_DOWN!=='undefined'&&HERO_DOWN,shout:!!HW_ATK&&HW_ATK.crouch>1.2,shut:!!opt.sit}):haFace(hx,hy,tn,sf,L,H,{down:typeof HERO_DOWN!=='undefined'&&HERO_DOWN,shout:!!HW_ATK&&HW_ATK.crouch>1.2,shut:!!opt.sit});if(SD)haHairSide(hx,hy,sf,H,now,walk,fc,Y,hat,L.skin);else haHairFront(hx,hy,sf,H,now,walk,fc,Y,hat);}
  else{if(WP&&WP.near)right(1);if(tq>.2){/* a little of the cheek shows past the hair */ctx.beginPath();ctx.ellipse(hx+sf*5.2,hy+4.4,9.2,7,sf*-.15,0,7);ctx.fillStyle=HA.flat?L.skin:v.skin[2];ctx.fill();ctx.strokeStyle=v.skin[5];ctx.lineWidth=.75;ctx.stroke();}haHairRear(hx-sf*Math.max(0,tq)*2.4,hy,sf,H,now,walk,Y,hat);}
  if(WP&&WP.near){if(WP.late)WP.late=()=>right(2);else right(2);}
  const raw=ctx;if(HA.lit)ctx=HA.lit;
  if(!bk&&(opt.fc||opt.mo)&&typeof drawFaceGear==='function')SD?d8Gear(opt.fc,opt.mo,hx,hy,sf):drawFaceGear(opt.fc,opt.mo,hx+(tn-sf)*2.7,hy,sf);
  else if(bk&&(opt.fc||opt.mo)&&typeof h8GearBack==='function')h8GearBack(opt.fc,opt.mo,hx,hy);
  if(JH&&typeof jobHead==='function')jobHead(opt.cls,hx,hy,f,bk);
  if(opt.hat&&!(typeof hat2==='function'&&hat2(opt.hat,hx,hy,Math.abs(f)<.6?sf*.6:f,bk,walk,G,sd)))hero2Hat(opt.hat,hx,hy,sf,bk,walk,G,sd,sit);
  ctx=raw;return by;}
{const _dhB=drawHuman2;drawHuman2=function(x,y,body,hair,face,walk,opt={}){if(window.HERO_OLDART||window.FIT3_OFF||!Object.prototype.hasOwnProperty.call(HBJ,opt.cls))return _dhB.apply(this,arguments);
  const c=ctx,raw=typeof H3V!=='undefined'&&H3V.c;HA.lit=raw?c:null;if(raw)ctx=raw;ctx.save();try{return drawHeroNew(opt.cls,x,y,hair,face,walk,opt);}finally{ctx.restore();ctx=c;HA.flat=false;}};}
// the hand over the weapon from behind (js/render.js): the glove of the job
{const _hh=haHand;haHand=function(p){if(window.HERO_OLDART||window.FIT3_OFF)return null;const g=HBJ[p.cls]&&HBJ[p.cls].arm(hbRamps(p.cls)).glove;return g?g[2]:_hh(p);};}

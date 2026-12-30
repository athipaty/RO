"use strict";
/* ================= every town building has its own shape =================
   The shared timber house becomes a set of building styles, chosen by what the building is for:
     shop      plastered shop with timber beams, a gable roof and shuttered windows
     smith     stone walls under a lean-to roof, a wide double door
     heal      a tall white chapel, steep roof facing the street, arched door and a round rose window
     warp      a plank barn with a broken (gambrel) roof, a big arched barn door and a hay loft
     storage   a plank warehouse with a low roof and wide doors; the Bank is pale stone with a temple front
     job       a tall stone hall with two rows of windows and battlements on a flat roof
     library   stone walls with tall arched windows under a dome
     gemcut    a violet shop with a round tower and a cone roof on its corner
   "Grand" buildings in Aurelmark get a stone plinth. The trade dressing (js/buildings.js) still goes on top. */
const ARCHI={
  shop:   {wall:['#ead9b8','#c9b38e'],tex:'timber',roof:'gable-x',rh:46,door:'rect',win:'shutter',shut:'#7a3a2a'},
  smith:  {wall:['#a49c92','#827a70'],tex:'stone',roof:'shed',rh:30,door:'double',win:'small'},
  heal:   {wall:['#f4efe4','#d6cfc0'],tex:'band',roof:'gable-y',rh:70,h:66,door:'arch',win:'arch',rose:true},
  warp:   {wall:['#b88050','#97663c'],tex:'plank',roof:'gambrel',rh:50,door:'barn',win:'loft'},
  storage:{wall:['#a88a58','#866a40'],tex:'plank',roof:'gable-x',rh:32,door:'double',win:'small'},
  bank:   {wall:['#ece4d2','#ccc2ac'],tex:'stone',roof:'gable-y',rh:34,door:'arch',win:'arch',pediment:true},
  job:    {wall:['#cfc6b4','#aca291'],tex:'stone',roof:'flat',h:72,door:'arch',win:'two'},
  library:{wall:['#ddd0b2','#bcae90'],tex:'stone',roof:'dome',door:'arch',win:'tall'},
  gemcut: {wall:['#d2c6e6','#aea0c8'],tex:'band',roof:'hip',rh:44,door:'rect',win:'diamond',tower:true}};
function archiOf(b){const role=b.npc&&b.npc.role;if(!role)return null;if(role==='storage'&&b.npc&&/Banker/.test(b.npc.name))return ARCHI.bank;return ARCHI[role]||null;}

function drawArchi(b,A){
  const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,W=X1-X0,D=Y1-Y0,Xc=(X0+X1)/2,Yc=(Y0+Y1)/2,H=A.h||60,RH=A.rh||50,e=12;
  const P2=(x,y,h=0)=>{const p=proj(x,y);return{x:p.x,y:p.y-h};};
  // a point on the front face (u along x) or the right face (u along -y)
  const F=(u,h)=>P2(X0+u,Y1,h),R=(u,h)=>P2(X1,Y1-u,h);
  const [wf,wr]=A.wall,line='#5a4632',dark=c=>shade(c,-30);
  const grand=typeof zoneId!=='undefined'&&zoneId==='capital';
  poly([P2(X0,Y1),P2(X1+30,Y1),P2(X1+30,Y0+30),P2(X1,Y0)],'rgba(0,0,0,.22)');
  if(grand){const s=8;poly([P2(X0-s,Y1+s),P2(X1+s,Y1+s),P2(X1+s,Y1+s,6),P2(X0-s,Y1+s,6)],'#b8b0a0','#6a6458');poly([P2(X1+s,Y1+s),P2(X1+s,Y0-s),P2(X1+s,Y0-s,6),P2(X1+s,Y1+s,6)],'#989080','#6a6458');
    poly([P2(X0-s,Y1+s,6),P2(X1+s,Y1+s,6),P2(X1+s,Y0-s,6),P2(X0-s,Y0-s,6)],'#c8c0b0');}
  // walls
  poly([F(0,0),F(W,0),F(W,H),F(0,H)],wf,line);poly([R(0,0),R(D,0),R(D,H),R(0,H)],wr,line);
  const seg=(a,b2,col,w)=>{ctx.strokeStyle=col;ctx.lineWidth=w||1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b2.x,b2.y);ctx.stroke();};
  // wall texture
  if(A.tex==='stone'){const rows=Math.floor(H/11);for(const [S,L,col] of [[F,W,dark(wf)],[R,D,dark(wr)]]){ctx.globalAlpha=.55;
      for(let r=1;r<rows;r++)seg(S(0,r*11),S(L,r*11),col,1);for(let r=0;r<rows;r++)for(let u=(r%2)*12+6;u<L;u+=24)seg(S(u,r*11),S(u,r*11+11),col,1);ctx.globalAlpha=1;}}
  else if(A.tex==='plank'){for(const [S,L,col] of [[F,W,dark(wf)],[R,D,dark(wr)]]){ctx.globalAlpha=.5;for(let h=7;h<H;h+=7)seg(S(0,h),S(L,h),col,1);ctx.globalAlpha=1;}
    for(const [S,L] of [[F,W],[R,D]])for(const u of [2,L-2])seg(S(u,0),S(u,H),'#5a3a1c',3);}
  else if(A.tex==='timber'){for(const [S,L] of [[F,W],[R,D]]){for(const t of [.02,.33,.66,.98])seg(S(L*t,0),S(L*t,H),'#6a4a2c',2.4);seg(S(0,H*.52),S(L,H*.52),'#6a4a2c',2.4);
      seg(S(L*.02,H*.52),S(L*.33,H),'#6a4a2c',1.6);seg(S(L*.98,H*.52),S(L*.66,H),'#6a4a2c',1.6);}}
  else if(A.tex==='band'){poly([F(0,0),F(W,0),F(W,9),F(0,9)],'#a8a090');poly([R(0,0),R(D,0),R(D,9),R(0,9)],'#8a8274');}
  // windows and doors, shaped along the face so they lean with it
  const rect=(S,u0,h0,u1,h1,fill,edge)=>poly([S(u0,h0),S(u1,h0),S(u1,h1),S(u0,h1)],fill,edge||line);
  const arch=(S,uc,hw,h0,h1,fill)=>{const pts=[S(uc-hw,h0),S(uc+hw,h0)];for(let i=0;i<=10;i++){const t=i/10,u=uc+hw-2*hw*t;pts.push(S(u,h1+Math.sqrt(Math.max(0,1-(2*t-1)**2))*hw));}poly(pts,fill,line);};
  const disc=(S,uc,hc,r,fill)=>{const pts=[];for(let i=0;i<16;i++){const a=i/16*6.283;pts.push(S(uc+Math.cos(a)*r,hc+Math.sin(a)*r));}poly(pts,fill,line);};
  const glass='#8fc0e0',glassR='#7aa8c8';
  const winAt=(S,u,glassC)=>{switch(A.win){
    case 'shutter':rect(S,u,20,u+24,40,glassC);rect(S,u-8,20,u,40,A.shut||'#7a3a2a');rect(S,u+24,20,u+32,40,A.shut||'#7a3a2a');seg(S(u+12,20),S(u+12,40),'#f4ead6',1.5);seg(S(u,30),S(u+24,30),'#f4ead6',1.5);break;
    case 'small':rect(S,u+4,26,u+20,40,glassC);seg(S(u+12,26),S(u+12,40),'#3a2716',1.5);break;
    case 'arch':arch(S,u+12,9,18,36,glassC);seg(S(u+12,18),S(u+12,44),'#f4ead6',1);break;
    case 'tall':arch(S,u+12,8,10,40,glassC);seg(S(u+12,10),S(u+12,48),'#e8dcc0',1);seg(S(u+4,28),S(u+20,28),'#e8dcc0',1);break;
    case 'two':for(const h of [12,42]){arch(S,u+12,7,h,h+12,glassC);}break;
    case 'loft':rect(S,u+4,24,u+22,40,'#6a4420');rect(S,u+6,26,u+20,38,'#e8d07a','#8a6a2a');break;
    case 'diamond':{const c=S(u+12,30),pts=[S(u+12,42),S(u+22,30),S(u+12,18),S(u+2,30)];poly(pts,glassC,line);seg(pts[0],pts[2],'#f4ead6',1);seg(pts[1],pts[3],'#f4ead6',1);break;}
    default:rect(S,u,22,u+26,40,glassC);}};
  for(const u of [24,W-50])if(u>0&&!(A.door==='barn'&&Math.abs(u+12-W/2)<40))winAt(F,u,glass);
  for(const u of [26,D-50])if(u>0)winAt(R,u,glassR);
  const dw=A.door==='double'?22:A.door==='barn'?26:14,dc='#5a3d24';
  if(A.door==='arch')arch(F,W/2,dw,0,28,dc);
  else if(A.door==='barn'){arch(F,W/2,dw,0,26,'#6a4420');seg(F(W/2,0),F(W/2,26+dw),'#3a2410',2);seg(F(W/2-dw,0),F(W/2+dw,20),'#3a2410',1.5);seg(F(W/2+dw,0),F(W/2-dw,20),'#3a2410',1.5);}
  else if(A.door==='double'){rect(F,W/2-dw,0,W/2+dw,34,dc,'#3a2716');seg(F(W/2,0),F(W/2,34),'#3a2716',2);for(const s of [-1,1])seg(F(W/2+s*dw*.5,4),F(W/2+s*dw*.5,30),'#7a5a3a',1);}
  else rect(F,W/2-dw,0,W/2+dw,36,dc,'#3a2716');
  if(A.door!=='barn'){const kn=F(W/2+dw*.55,16);ctx.fillStyle='#e8c25a';ctx.beginPath();ctx.arc(kn.x,kn.y,1.6,0,7);ctx.fill();}
  // roofs
  const rc=b.roof||'#8e3b2e';
  const eT=P2(X0-e,Y0-e,H),eR=P2(X1+e,Y0-e,H),eB=P2(X1+e,Y1+e,H),eL=P2(X0-e,Y1+e,H);
  switch(A.roof){
    case 'gable-x':{const rL=P2(X0-e,Yc,H+RH),rR=P2(X1+e,Yc,H+RH);poly([eT,eR,rR,rL],shade(rc,-40));poly([R(0,H),R(D,H),R(D/2,H+RH)],wr,line);
      poly([eL,eB,rR,rL],rc,shade(rc,-60));ctx.globalAlpha=.25;for(let i=1;i<6;i++){const t=i/6;seg(P2(X0-e,Y1+e-(Y1+e-Yc)*t,H+RH*t),P2(X1+e,Y1+e-(Y1+e-Yc)*t,H+RH*t),shade(rc,-70),1);}ctx.globalAlpha=1;break;}
    case 'gable-y':{const rF=P2(Xc,Y1+e,H+RH),rB=P2(Xc,Y0-e,H+RH);poly([eL,eT,rB,rF],shade(rc,-40));poly([F(0,H),F(W,H),F(W/2,H+RH)],wf,line);
      if(A.rose)disc(F,W/2,H+RH*.38,9,'#c8a0ff'),disc(F,W/2,H+RH*.38,4,'#ffd27a');
      if(A.pediment){ctx.globalAlpha=.6;poly([F(8,H+4),F(W-8,H+4),F(W/2,H+RH-6)],'#f4ecd8','#a89a7a');ctx.globalAlpha=1;}
      poly([eB,eR,rB,rF],shade(rc,-15),shade(rc,-60));break;}
    case 'shed':{const RR=RH;poly([R(0,H),R(D,H),R(D,H+RR)],wr,line);poly([P2(X0-e,Y1+e,H),P2(X1+e,Y1+e,H),P2(X1+e,Y0-e,H+RR),P2(X0-e,Y0-e,H+RR)],shade(rc,-10),shade(rc,-60));
      ctx.globalAlpha=.3;for(let x=X0;x<X1+e;x+=12)seg(P2(x,Y1+e,H),P2(x,Y0-e,H+RR),shade(rc,-70),1);ctx.globalAlpha=1;break;}
    case 'gambrel':{const k=.42,hb=H+RH*.62,yF=Y1+e-(Y1+e-Yc)*k,yB=Y0-e+(Yc-(Y0-e))*k,rL=P2(X0-e,Yc,H+RH),rR=P2(X1+e,Yc,H+RH);
      poly([eT,eR,P2(X1+e,yB,hb),P2(X0-e,yB,hb)],shade(rc,-45));poly([P2(X0-e,yB,hb),P2(X1+e,yB,hb),rR,rL],shade(rc,-35));
      poly([R(0,H),R(D,H),R(D-(Y1+e-yF),hb),R(D/2,H+RH),R(Y1+e-yF,hb)],wr,line);rect(R,D/2-8,H+10,D/2+8,H+26,'#6a4420');
      poly([P2(X0-e,yF,hb),P2(X1+e,yF,hb),rR,rL],shade(rc,-10),shade(rc,-60));poly([eL,eB,P2(X1+e,yF,hb),P2(X0-e,yF,hb)],rc,shade(rc,-60));break;}
    case 'flat':{poly([P2(X0,Y0,H),P2(X1,Y0,H),P2(X1,Y1,H),P2(X0,Y1,H)],shade(rc,-30));
      const ph=9;poly([F(0,H),F(W,H),F(W,H+ph),F(0,H+ph)],wf,line);poly([R(0,H),R(D,H),R(D,H+ph),R(0,H+ph)],wr,line);
      for(let u=0;u<W-6;u+=16)rect(F,u,H+ph,u+9,H+ph+8,wf);for(let u=4;u<D-6;u+=16)rect(R,u,H+ph,u+9,H+ph+8,wr);
      // a little roof door and a flagpole
      const fp=P2(Xc,Yc,H);ctx.fillStyle='#4a3a2a';ctx.fillRect(fp.x-1,fp.y-46,2,46);const wv=Math.sin(now*2)*2;ctx.fillStyle=rc;ctx.beginPath();ctx.moveTo(fp.x+1,fp.y-46);ctx.lineTo(fp.x+22,fp.y-41+wv);ctx.lineTo(fp.x+1,fp.y-34);ctx.closePath();ctx.fill();break;}
    case 'dome':{poly([P2(X0,Y0,H),P2(X1,Y0,H),P2(X1,Y1,H),P2(X0,Y1,H)],'#b8ac90');const c0=P2(Xc,Yc,H),r=Math.min(W,D)*.42;
      // drum, then the dome with a light side, then a lantern on top
      ctx.fillStyle=wr;ctx.strokeStyle=line;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(c0.x,c0.y-12,r,r*.5,0,0,Math.PI);ctx.lineTo(c0.x-r,c0.y-24);ctx.ellipse(c0.x,c0.y-24,r,r*.5,0,Math.PI,0,true);ctx.closePath();ctx.fill();ctx.stroke();
      const g=ctx.createLinearGradient(c0.x-r,0,c0.x+r,0);g.addColorStop(0,shade(rc,40));g.addColorStop(.6,rc);g.addColorStop(1,shade(rc,-40));ctx.fillStyle=g;
      ctx.beginPath();ctx.ellipse(c0.x,c0.y-24,r,r*.5,0,0,Math.PI);ctx.ellipse(c0.x,c0.y-24,r,r*.95,0,Math.PI,0,false);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.globalAlpha=.35;for(const k of [-.5,0,.5]){ctx.beginPath();ctx.ellipse(c0.x+k*r*.2,c0.y-24,Math.abs(r*(1-Math.abs(k))*.9)+1,r*.95,0,Math.PI,0);ctx.strokeStyle=shade(rc,-60);ctx.stroke();}ctx.globalAlpha=1;
      const tp=c0.y-24-r*.95;ctx.fillStyle='#e8dcc0';ctx.fillRect(c0.x-4,tp-10,8,10);ctx.strokeRect(c0.x-4,tp-10,8,10);ctx.fillStyle='#e8c25a';ctx.beginPath();ctx.arc(c0.x,tp-13,3,0,7);ctx.fill();break;}
    default:{ // hip roof (as before)
      const alongX=W>=D,hh=alongX?D/2:W/2,r1=alongX?P2(X0+hh,Yc,H+RH):P2(Xc,Y0+hh,H+RH),r2=alongX?P2(X1-hh,Yc,H+RH):P2(Xc,Y1-hh,H+RH);
      if(alongX){poly([eT,eR,r2,r1],shade(rc,-40));poly([eL,eT,r1],shade(rc,-25));poly([eR,eB,r2],shade(rc,-15));poly([eB,eL,r1,r2],rc,shade(rc,-60));}
      else{poly([eT,eR,r1],shade(rc,-40));poly([eL,eT,r1,r2],shade(rc,-25));poly([eR,eB,r2,r1],shade(rc,-15));poly([eB,eL,r2],rc,shade(rc,-60));}}}
  // a round tower with a cone roof on the front corner
  if(A.tower){const tb=P2(X1-6,Y1-6,0),tt=P2(X1-6,Y1-6,H+26),r=15;ctx.fillStyle=wr;ctx.strokeStyle=line;ctx.lineWidth=1.2;
    ctx.beginPath();ctx.ellipse(tb.x,tb.y,r,r*.5,0,0,Math.PI);ctx.lineTo(tt.x-r,tt.y);ctx.ellipse(tt.x,tt.y,r,r*.5,0,Math.PI,0,true);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle=wf;ctx.beginPath();ctx.ellipse(tb.x-r*.35,(tb.y+tt.y)/2,r*.35,(tb.y-tt.y)/2,0,0,7);ctx.globalAlpha=.35;ctx.fill();ctx.globalAlpha=1;
    const wy=(tb.y+tt.y)/2-6;ctx.fillStyle='#8fd0f0';ctx.beginPath();ctx.ellipse(tb.x+2,wy,3,6,0,0,7);ctx.fill();ctx.stroke();
    ctx.fillStyle=rc;ctx.beginPath();ctx.ellipse(tt.x,tt.y,r+3,(r+3)*.5,0,0,Math.PI);ctx.lineTo(tt.x,tt.y-44);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle=shade(rc,40);ctx.beginPath();ctx.moveTo(tt.x-r-3,tt.y);ctx.lineTo(tt.x,tt.y-44);ctx.lineTo(tt.x-4,tt.y+(r+3)*.45);ctx.closePath();ctx.globalAlpha=.4;ctx.fill();ctx.globalAlpha=1;
    ctx.fillStyle='#ffd27a';ctx.beginPath();ctx.arc(tt.x,tt.y-47,2.5,0,7);ctx.fill();}
  // the sign board over the door
  drawSign(b,Math.min(H,60)-6);}
// the sign board over the door; drawn again after the trade dressing so banners and awnings never cover it
// v1.40.7 each sign is drawn once into a small picture and stamped (measuring and drawing text every frame was costly)
const SIGN_CACHE=new Map();
function signPic(name){const d=typeof DPR==='number'&&DPR?picDPR():1,key=name+'|'+d;let e=SIGN_CACHE.get(key);if(e&&e.c.width)return e;
  const m=document.createElement('canvas').getContext('2d');m.font='700 12px "Alegreya Sans",sans-serif';const tw=Math.ceil(m.measureText(name).width+14);
  const c=document.createElement('canvas');c.width=Math.ceil((tw+2)*d);c.height=Math.ceil(20*d);const g=c.getContext('2d');g.scale(d,d);g.translate(1,1);
  {const w=g.createLinearGradient(0,0,0,18);w.addColorStop(0,'#5d3d26');w.addColorStop(1,'#3d2617');g.fillStyle=w;g.beginPath();g.roundRect(.6,.6,tw-1.2,16.8,4);g.fill();g.strokeStyle='#e0b866';g.lineWidth=1.2;g.stroke();}
  g.font='700 12px "Alegreya Sans",sans-serif';g.fillStyle='#fff3d6';g.textAlign='center';g.fillText(name,tw/2,13);
  e={c,w:tw+2,h:20};if(SIGN_CACHE.size>200)SIGN_CACHE.clear();SIGN_CACHE.set(key,e);return e;}
function drawSign(b,h){if(!b.name)return;const p=proj((b.x+b.w/2)*TILE,(b.y+b.h)*TILE),sx=p.x,sy=p.y-h;
  // fonts may still be loading on the first frames: draw directly until they are, then use the picture
  if(document.fonts&&document.fonts.status!=='loaded'){ctx.font='700 12px "Alegreya Sans",sans-serif';const tw=ctx.measureText(b.name).width+14;
    ctx.fillStyle='#2b2216';ctx.fillRect(sx-tw/2,sy-8,tw,18);ctx.strokeStyle='#b8924f';ctx.lineWidth=1;ctx.strokeRect(sx-tw/2+.5,sy-7.5,tw-1,17);
    ctx.fillStyle='#efe6d2';ctx.textAlign='center';ctx.fillText(b.name,sx,sy+5);return;}
  const e=signPic(b.name);ctx.drawImage(e.c,sx-e.w/2,sy-9,e.w,e.h);}

// take over the house drawing (js/render.js), keeping the trade dressing from js/buildings.js on top
{const _base=typeof _drawBuildingB==='function'?_drawBuildingB:null;
  const body=function(b){const A=archiOf(b);if(A){try{drawArchi(b,A);}catch(e){if(_base)_base.call(this,b);}}else if(_base)_base.call(this,b);};
  drawBuilding=function(b){const A=archiOf(b);
    // the building itself never changes, so it is drawn once into a picture (per region and resolution) and copied every frame;
    // the trade dressing (smoke, banners, lamps) and the sign stay live on top
    if(!bldCacheBlit(b,()=>body.call(this,b)))body.call(this,b);
    try{dressBuilding(b);}catch(e){}
    try{drawSign(b,A?Math.min(A.h||60,60)-6:54);}catch(e){}};}

/* ---- building pictures: each building's body drawn once and reused (it was the costliest part of a town frame) ---- */
// (v2.3.806) one soft light over the finished picture: warm from the upper left, cool toward the lower right
/* (v2.3.806) where each building's paint really is (left, top, right, bottom from its back corner), so its picture is made to
   measure: about a third of the room, nothing to trim afterwards, and quicker to make. Made by `node tools/bldboxes.js`; run it
   again when a building's shape changes (test bldlook says so). A building not listed gets the roomy picture, trimmed as before */
const bldBoxKey=b=>[zoneId==='siege'?'town':zoneId,b.kind||(b.npc&&b.npc.role)||'',b.w,b.h,b.side||'',b.tower?1:0,b.towerEnd?1:0,b.side==='n'&&b.x===0?1:0].join('|');
function bldBox(b){return bldBox.t[bldBoxKey(b)];}
bldBox.t={'town|warp|7|5||0|0|0':[-132,-95,181,165],'town|heal|7|5||0|0|0':[-132,-187,181,166],'town|shop|7|4||0|0|0':[-108,-143,181,153],'town|smith|6|4||0|0|0':[-107,-144,169,140],'town|storage|6|4||0|0|0':[-107,-109,155,143],'town|job|8|5||0|0|0':[-132,-160,209,178],'town|arena|7|5||0|0|0':[-131,-39,181,155],'town|keep|5|5||0|0|0':[-132,-162,138,137],'town|stylist|6|4||0|0|0':[-106,-97,156,133],'town|spire|5|5||0|0|0':[-132,-184,131,130],'town|festival|5|4||0|0|0':[-107,-82,131,118],'town|fountain|4|4||0|0|0':[-93,-51,93,100],'town|wall|2|6|w|1|0|0':[-149,-185,65,101],'town|wall|2|5|w|0|0|0':[-125,-77,46,89],'town|wall|2|8|w|0|0|0':[-200,-78,46,126],'town|wall|2|9|w|0|1|0':[-244,-97,46,145],'town|gatetower|2|2||0|0|0':[-55,-134,54,52],'capital|palace|10|7||0|0|0':[-182,-152,255,229],'capital|smith|7|5||0|0|0':[-132,-147,180,166],'capital|fuse|6|5||0|0|0':[-131,-131,156,151],'capital|awaken|7|5||0|0|0':[-132,-75,180,159],'capital|shop|8|5||0|0|0':[-131,-146,206,178],'capital|stables|7|5||0|0|0':[-132,-87,180,165],'capital|library|10|6||0|0|0':[-156,-96,256,216],'capital|alchemy|6|5||0|0|0':[-132,-68,155,151],'capital|gemcut|7|5||0|0|0':[-131,-105,181,165],'capital|bandstand|5|5||0|0|0':[-132,-79,131,130],'capital|fountain|4|4||0|0|0':[-93,-51,93,99],'capital|wall|8|2|n|1|0|1':[-66,-204,198,126],'capital|wall|8|2|n|0|0|0':[-47,-78,199,126],'capital|wall|8|2|n|1|0|0':[-66,-186,199,126],'capital|wall|8|2|n|1|1|0':[-67,-186,217,132],'capital|wall|2|8|w|0|0|0':[-200,-77,46,127],'capital|wall|2|7|w|0|0|0':[-175,-77,46,114],'capital|wall|2|8|w|1|0|0':[-199,-185,65,126],'capital|wall|2|1|w|0|1|0':[-44,-197,49,45],'capital|wall|8|1|s|0|0|0':[-30,-39,205,118],'capital|wall|6|1|s|0|0|0':[-29,-38,151,90],'capital|wall|1|8|e|0|0|0':[-206,-38,28,117],'capital|wall|1|7|e|0|0|0':[-177,-38,28,102],'capital|gatetower|2|2||0|0|0':[-55,-134,54,52]};
function bldLight(g,w,h){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-atop';const l=g.createLinearGradient(w*.1,h*.12,w*.85,h*.95);
  l.addColorStop(0,'rgba(255,238,196,.2)');l.addColorStop(.45,'rgba(255,238,196,0)');l.addColorStop(.6,'rgba(62,40,104,0)');l.addColorStop(1,'rgba(62,40,104,.17)');g.fillStyle=l;g.fillRect(0,0,w,h);}
const BLD_CACHE={zone:null,dpr:0,map:new Map()};
function bldCacheBlit(b,draw){if(window.__bldLive||typeof DPR!=='number'||!DPR)return false;
  // (v2.3.550) on phones the pictures are 1.5x, not 2x, and cut to their painted part (bldTrimSoon below)
  // (phones and tablets: 1.5x, see picDPR in render.js)
  const PD=picDPR();if(BLD_CACHE.zone!==zoneId||BLD_CACHE.dpr!==PD){BLD_CACHE.zone=zoneId;BLD_CACHE.dpr=PD;BLD_CACHE.map.clear();}
  const key=b.x+','+b.y+','+b.name;let e=BLD_CACHE.map.get(key);
  if(!e){const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE+30,Y1=(b.y+b.h)*TILE+30;
    const ps=[proj(X0,Y0),proj(X1,Y0),proj(X1,Y1),proj(X0,Y1)];
    let minX=Math.floor(Math.min(...ps.map(p=>p.x))-50),maxX=Math.ceil(Math.max(...ps.map(p=>p.x))+50),minY=Math.floor(Math.min(...ps.map(p=>p.y))-260),maxY=Math.ceil(Math.max(...ps.map(p=>p.y))+40);
    const o=ps[0],bx=!window.__bldFull&&bldBox(b),fit=!!bx;if(fit){minX=Math.floor(o.x+bx[0]);minY=Math.floor(o.y+bx[1]);maxX=Math.ceil(o.x+bx[2]);maxY=Math.ceil(o.y+bx[3]);}
    const c=document.createElement('canvas');c.width=Math.ceil((maxX-minX)*PD);c.height=Math.ceil((maxY-minY)*PD);const g=c.getContext('2d');
    if(!g||!c.width||!c.height)return false;g.setTransform(PD,0,0,PD,-minX*PD,-minY*PD);
    const main=ctx,t0=now;ctx=g;now=0;poly.w=1.1;try{draw();}catch(err){ctx=main;now=t0;return false;}finally{ctx=main;now=t0;poly.w=0;}
    bldLight(g,c.width,c.height);
    // a spot to check later that the picture was not wiped by the browser. (v2.3.147) the check spot is a marker pixel in the top-left corner (outside the building, 3% black: invisible), so it is
    // always painted; probing for a painted spot on the wall read the picture back up to 57 times and froze region changes
    g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='rgba(0,0,0,.03)';g.fillRect(0,0,1,1);
    e={c,x:minX,y:minY,w:c.width/PD,h:c.height/PD,cx:0,cy:0};BLD_CACHE.map.set(key,e);if(!fit)bldTrimSoon(key,e,PD);}
  // a building that hides your hero is drawn see-through (the caller sets globalAlpha), so your hero shows through it
  ctx.drawImage(e.c,e.x,e.y,e.w,e.h);return true;}

/* (v2.3.550) about 70% of each building picture was empty room left around it (towers can be tall, so 260 px above
   every building). With all of the town's or the capital's buildings on screen that was 26-33 MB of pictures, over the
   browser's picture budget on phones: every frame took ~10x longer, then Performance mode switched on with a black
   flash. A moment after a picture is made, its painted part is found (a small shrunk copy read in the background, so
   the game does not wait) and the picture is swapped for one cut to that part: 8-10 MB. It looks exactly the same. */
// the trims wait in a queue and run one at a time, 2 s after the last new picture (in the background, after entering a
// region), so they never hold up the ground and wipe checks that share the background reader
const BLD_TRIM={q:[],t:0,busy:false};
function bldTrimSoon(key,e,PD){if(typeof pixRead!=='function')return;BLD_TRIM.q.push([key,e,PD]);clearTimeout(BLD_TRIM.t);BLD_TRIM.t=setTimeout(bldTrimPump,2000);}
function bldTrimPump(){if(BLD_TRIM.busy)return;const j=BLD_TRIM.q.shift();if(!j)return;BLD_TRIM.busy=true;
  const done=()=>{BLD_TRIM.busy=false;BLD_TRIM.t=setTimeout(bldTrimPump,60);};bldTrimOne(j[0],j[1],j[2]).then(done,done);}
function bldTrimOne(key,e,PD){const c=e.c,S=4,gen=BLD_CACHE.gen;if(!c.width||BLD_CACHE.map.get(key)!==e)return Promise.resolve();
  const ow=Math.ceil(c.width/S),oh=Math.ceil(c.height/S);
  return pixRead([{src:c,x:0,y:0,w:c.width,h:c.height,ow,oh}]).then(px=>{const d=px&&px[0];if(!d||BLD_CACHE.gen!==gen||BLD_CACHE.map.get(key)!==e)return;
    let x0=ow,y0=oh,x1=-1,y1=-1;for(let y=0;y<oh;y++)for(let x=0;x<ow;x++)if(d[(y*ow+x)*4+3]>2){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
    if(x1<0)return; // nothing painted (or a wiped picture): leave it to the wipe check
    const X0=Math.max(0,(x0-1)*S),Y0=Math.max(0,(y0-1)*S),X1=Math.min(c.width,(x1+2)*S),Y1=Math.min(c.height,(y1+2)*S),W=X1-X0,H=Y1-Y0;
    if(W*H>c.width*c.height*.85)return; // little to gain
    const t=document.createElement('canvas');t.width=W;t.height=H;const g=t.getContext('2d');if(!g)return;g.drawImage(c,X0,Y0,W,H,0,0,W,H);
    g.fillStyle='rgba(0,0,0,.03)';g.fillRect(0,0,1,1); // the wipe-check marker, in the new corner
    BLD_CACHE.map.set(key,{c:t,x:e.x+X0/PD,y:e.y+Y0/PD,w:W/PD,h:H/PD,cx:0,cy:0});c.width=c.height=0;}).catch(()=>{});}
/* ---- keep the building pictures alive (phones can wipe pictures while the game is in the background) ---- */
// the wall and roof sheets (js/townbldg.js) are pictures too: a phone that wiped the buildings wiped them as well
function tbSheetsClear(){if(typeof TB_SHEET!=='undefined')for(const k in TB_SHEET)delete TB_SHEET[k];}
function bldCacheClear(){BLD_CACHE.map.clear();BLD_CACHE.zone=null;BLD_CACHE.gen=(BLD_CACHE.gen||0)+1;if(typeof SIGN_CACHE!=='undefined')SIGN_CACHE.clear();}
// a wiped picture reads as transparent at its marker pixel. (v2.3.147) read in the background (js/pixcheck.js), so the game
// never waits for the graphics card; returns a Promise that settles once the check is done
function bldCacheCheck(one){if(!BLD_CACHE.map.size)return Promise.resolve();
  // v1.40.7 one picture at a time, taking turns (a phone wipes them all together); all of them on coming back
  const all=[...BLD_CACHE.map.values()],list=one?[all[(bldCacheCheck.k=((bldCacheCheck.k||0)+1)%all.length)]]:all;
  for(const e of list)if(!e.c.width){tbSheetsClear();bldCacheClear();return Promise.resolve();}
  const gen=BLD_CACHE.gen;
  return pixRead(list.map(e=>({src:e.c,x:Math.max(0,Math.min(e.c.width-1,e.cx)),y:Math.max(0,Math.min(e.c.height-1,e.cy))})))
    .then(px=>{if(BLD_CACHE.gen===gen&&px.some(d=>d[3]===0)){tbSheetsClear();bldCacheClear();}}).catch(()=>{});}
{const _ezB=enterZone;enterZone=function(){bldCacheClear();return _ezB.apply(this,arguments);};}
// the other small pictures made once and reused (glows, loot beams, night lights): forget them too
function smallPicsClear(){tbSheetsClear();bldCacheClear();try{if(typeof GLOW_DOTS!=='undefined')GLOW_DOTS.clear();if(typeof BEAMS!=='undefined')BEAMS.clear();if(typeof NL_GLOW!=='undefined')NL_GLOW=null;if(typeof skyHoleC!=='undefined')skyHoleC=null;}catch(e){}}
const bldSoon=()=>smallPicsClear();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)bldSoon();});addEventListener('pageshow',bldSoon);
if(typeof cv!=='undefined'&&cv)cv.addEventListener('contextrestored',bldSoon);
setInterval(()=>{if(!document.hidden)bldCacheCheck(true);},10000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>bldCacheCheck(false),200);});

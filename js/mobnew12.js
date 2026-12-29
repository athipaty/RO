"use strict";
/* ================= the monsters of the Quarry drawn anew (owner request) =========
   Rust Mite, Slag Hound, Quarry Golem, Lost Miner, with the helpers of js/mobnew.js to js/mobnew11.js. Few strokes, one
   path per part. Looks only. */

// Rust Mite: a round copper beetle, riveted plates gone rusty, two little gear teeth for a crest and big nippers
MFN.rustmite=v=>mfBug(v,{S:mfR('#c8703c'),H:mfR('#8a4a34'),L:mfR('#5c3428'),rx:13,ry:12,legW:2.3,eye:'#ffd23a',
  deco(v,at,S,bx,y0){const V=mfR('#5fc0a0'),P=mfR('#f0b070');
    for(const [a,e,r] of [[.9,.5,2.6],[-1.3,.62,2.2],[2.5,.4,2.9],[-2.4,.75,2]]){const q=at(a,e);if(q[2]>.05)mfDot(q[0],q[1],r*Math.max(.5,q[2]),r*.72,V[2]);}
    for(const a of [-2.6,-1.6,-.6,.6,1.6,2.6]){const q=at(a,.18);if(q[2]>.15){mfDot(q[0],q[1],1.35,1.3,S[5]);mfDot(q[0]-.2,q[1]-.25,.85,.8,P[1]);}}},
  head(v,x,y){const N=mfR('#d8c8b8'),z=Math.max(.45,v.cs),n=v.al?.35+.25*Math.sin(v.t*7.854):.12+.06*v.br;if(v.bk)return;
    for(const k of [-1,1]){const X=x+k*3.6*z+v.sn*4.4,Y=y+3.2,o=k*(1+n)*2.6*z;mfShape([[X-k*1.4*z,Y-1.4],[X+o+k*2*z,Y-.4,X+o+v.sn*2,Y+4.2],[X-k*.6*z+v.sn*2.4,Y+6.6],[X+o*.3+v.sn,Y+3,X-k*1.4*z,Y+1.6]],N,[X-3,Y-1,X+3,Y+6],.95);}}});

// Slag Hound: a coal-black hound, molten cracks down its side, a crest of embers and a flame for a tail tip
MFN.slaghound=v=>{const C=mfR('#5c4a4c'),D=mfR('#3a2e34'),M=mfR('#8c7468'),L=mfR('#ff8a30'),hot=v.al?'#ffe070':L[1],K=mfR('#8a8088');mfHound(v,{C,D,M,iris:'#ffc23a',paw:D,
  ear:k=>{mfShape([[-3,1.6],[-3.2,-4,-1.4,-8.6],[1.8,-7,2.8,-2],[3,1.6]],C,[-3,-8,3,1],1);if(!v.bk){haPath([[-1.6,.8],[-1.8,-3,-.8,-5.6],[1.2,-3.6,1.6,.8]]);ctx.fillStyle=L[3];ctx.fill();}},
  tail:(x,y,s,z,w)=>{const X=x-s*8+w*2*z,Y=y-5+w*(1-z);for(const [c,l] of [[C[5],5],[C[2],3.5]])haL([[x+s*2,y+1],[x-s*5,y+1,X,Y]],c,l);mfFlame(X,Y,3.4,v.t,-s*1.4);},
  back:(bx,by,RX,s,z)=>{ctx.beginPath();for(const [u,d] of [[-.45,1],[.02,-1],[.44,1]]){const x=bx+u*RX;ctx.moveTo(x-1,by-4.4);ctx.lineTo(x+1.6*d,by-1.6);ctx.lineTo(x-.8*d,by+.6);ctx.lineTo(x+1.2*d,by+3.6);}ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle='#8c2c14';ctx.lineWidth=2.8;ctx.stroke();ctx.strokeStyle=hot;ctx.lineWidth=1.3;ctx.stroke();
    mfGems([-.62,-.2,.22,.6].map((u,i)=>[bx+u*RX,by-5.4+Math.abs(u)*2.2,-1.57+u*.5-s*.2,i%3?6.4:5,2.1]),K,.9);},
  neck:(x,y,s,z)=>{for(const [c,w] of [[C[5],11],[C[2],9]])haL([[x-s*1.4,y+2],[x+s*2.6,y-3]],c,w);if(!v.bk)haL([[x+s*2-4*(.5+z*.5),y+3.4],[x+s*2-1,y+5.6],[x+s*2+1,y+4],[x+s*2+4*(.5+z*.5),y+5.2]],hot,1.4);},
  mark:(x,y,s,z)=>{const u=s*2.6;haPath([[x-1.5+u,y-7],[x+u,y-1.4],[x+1.5+u,y-7]]);ctx.fillStyle=L[2];ctx.fill();haPath([[x-.6+u,y-6.8],[x+u,y-3.4],[x+.6+u,y-6.8]]);ctx.fillStyle='#ffe88a';ctx.fill();}});};

// Quarry Golem: cut sandstone blocks with an iron band, a wooden beam on its back, moss on the shoulders, amber eyes
MFN.quarrygolem=v=>{const C=mfR('#b8a888'),D=mfR('#8c7e68'),I=mfR('#6a7080'),W=mfR('#a86c3c'),G=mfR('#7cb848'),A='#ffc23a',s=v.sn,z=Math.abs(v.cs),st=v.go?Math.sin(v.w):0,by=-19-(v.go?Math.abs(st)*1.2:-v.br*.35),B=12.6+z*2,hx=s*4,hy=by-14.6+v.cs;ctx.scale(.86,.86);mfShadow(18,7);
  const block=(x,y,rx,ry,R,r=0)=>{ctx.save();ctx.translate(x,y);if(r)ctx.rotate(r);mfShape([[-rx+1.6,-ry],[rx-1.6,-ry],[rx,-ry+1.8],[rx,ry-1.8],[rx-1.6,ry],[-rx+1.6,ry],[-rx,ry-1.8],[-rx,-ry+1.8]],R,[-rx*.6,-ry,rx*.5,ry],1.15);haL([[-rx+2,-ry+1.7],[rx-2.4,-ry+1.7]],R[0],1.2);ctx.restore();},
    legs=()=>{for(const k of [-1,1]){const a=v.th+k*1.45,l=v.go?Math.max(0,k*st)*3:0;block(Math.sin(a)*8+s*k*st*2,-4.8+Math.cos(a)*1.6-l,5.8,4.8,D);}},
    moss=(x,y,w)=>{mfShape([[x-w,y],[x-w*.6,y-3,x,y-2.8],[x+w*.7,y-3,x+w,y],[x+w*.7,y+2.6,x+w*.45,y+.8],[x+w*.1,y+3.4,x-w*.25,y+.9],[x-w*.7,y+2.6,x-w,y]],G,[x,y-3,x,y+2],.9);},
    arm=k=>{const a=v.th+k*1.35,x=Math.sin(a),c=Math.cos(a),up=v.al?-4:0,X=x*(B+3.6)+s*2.6+(v.go?-k*st*3*s:0),Y=by+7.4+c*2+up+v.br*.3;haL([[x*B,by-4],[X,Y]],D[5],6.4);haL([[x*B,by-4],[X,Y]],D[3],4.2);block(x*(B+.8),by-6+c,5.8,5.2,c<-.2?D:C,k*.14);moss(x*(B+.8),by-10.6+c,5);block(X,Y+1.8,6.8,6.4,C,-k*.08);haL([[X-6.4,Y-.6],[X+6.4,Y-.6]],I[4],3.4);haL([[X-6.2,Y-.8],[X+6.2,Y-.8]],I[1],1.5);},
    beam=()=>{const X=-s*(B-1),Y=by-6;if(v.bk||z<.75){ctx.save();ctx.translate(X*(v.bk?.6:1),Y);ctx.rotate(-s*.12+(v.bk?.5:0));mfShape([[-3.2,-15],[3.2,-15],[3.2,13],[-3.2,13]],W,[-3,0,3,0],1.1);haL([[-.8,-12],[-.8,10]],W[4],.9);haL([[-3.4,-7],[3.4,-7]],I[2],2);ctx.restore();}},
    body=()=>{block(0,by,B,11.6,C);ctx.beginPath();ctx.moveTo(-B+1,by-3);ctx.lineTo(B-1,by-3);ctx.moveTo(-B*.35+s*3,by-10);ctx.lineTo(-B*.35+s*3,by-3);ctx.strokeStyle=C[4];ctx.lineWidth=1.1;ctx.stroke();haL([[-B,by+4.6],[B,by+4.6]],I[5],6);haL([[-B+.3,by+4.4],[B-.3,by+4.4]],I[2],3.8);if(v.bk)return;
      const q=mfAt(v,0,0,B*.6,5,0,by+4),c=Math.max(.5,v.cs),X=q[0],Y=by+4.6;mfShape([[X,Y-5.4],[X+5*c,Y],[X,Y+5.4],[X-5*c,Y]],I,[X,Y-5,X,Y+5],1.05);mfDot(X,Y,2.3*c,2.4,'#7a4a10');mfDot(X,Y,1.6*c,1.7,v.al?'#fff0a0':A);},
    head=()=>{block(hx,hy,8.2,6.6,C);moss(hx-s*2,hy-6.2,5.6);if(v.bk)return;const q=mfAt(v,0,.02,8,5.4,hx,hy),c=Math.max(.55,v.cs),X=q[0]*.96,w=6*c;ctx.save();mfShape([[X-w,hy-2.4],[X+w,hy-2.4],[X+w,hy+2.6],[X-w,hy+2.6]],mfR('#3c342e'),[X,hy-3,X,hy+3],.8);ctx.restore();
      const sh=!v.al&&(v.t+v.ph*7)%3.7<.13;for(const k of [-1,1]){const x=X+k*3*c;if(sh)haL([[x-1.4*c,hy+.4],[x+1.4*c,hy+.4]],A,1);else{mfDot(x,hy+.1,1.8*Math.max(.6,c),1.9,v.al?'#ff7a3a':A);mfDot(x-.4,hy-.5,.6,.6,'#fff');}}if(v.al)haL([[X-w-.6,hy-3.8],[X,hy-2],[X+w+.6,hy-3.8]],C[5],1.8);},
    N=[-1,1].sort((a,b)=>Math.cos(v.th+a*1.35)-Math.cos(v.th+b*1.35));
  legs();if(v.bk){head();for(const k of N)if(Math.cos(v.th+k*1.35)<-.05)arm(k);body();beam();for(const k of N)if(Math.cos(v.th+k*1.35)>=-.05)arm(k);}else{beam();arm(N[0]);body();head();arm(N[1]);}};

// Lost Miner: a small teal ghost in a yellow helmet, its lamp still lit, a pickaxe over the shoulder
MFN.lostminer=v=>{const C=mfR('#a4e0d0'),Y=mfR('#f0b838'),W=mfR('#9a6238'),I=mfR('#8c94a4'),s=v.sn,z=Math.abs(v.cs),by=-17-v.br*1.3-(v.go?Math.abs(Math.sin(v.w))*1.4:0),sw=Math.sin(v.t*2.618+v.ph)*1.3,hx=s*1.8,hy=by-4.4,A=ctx.globalAlpha;ctx.scale(1.1,1.1);mfShadow(8.5,3);
  const pick=()=>{ctx.save();ctx.translate(-s*3+(v.bk?-1:1)*7.4*z,by+2);ctx.rotate(v.al?-s*.5-.2:s*-.34+z*.42*(v.bk?-1:1));for(const [c,l] of [[W[5],3.6],[W[2],2.2]])haL([[0,9],[0,-15]],c,l);mfShape([[-9,-12],[-4,-18,0,-17.6],[4,-18,9,-12],[4,-14.6,0,-14.2],[-4,-14.6,-9,-12]],I,[0,-18,0,-12],1);ctx.restore();},
    hand=k=>{const a=v.th+k*1.3,x=Math.sin(a)*9.4+s*2.4,y=by+3.4+Math.cos(a)*1.4+(v.al?-2.6:0)+k*sw*.4;mfBall(x,y,2.9,2.6,C,.95);},
    body=()=>{const b=by+13.4,P=[[hx-9.6,hy],[-10-s,by+5,-8.6-s*3+sw,b-1]];for(let i=0;i<3;i++){const x=-8.6-s*3+sw+(i+1)*5.4;P.push([x-3.6,b+(i%2?3.6:4.6),x-1.6,b-2.6],[x-.4,b-.6,x,b-1]);}P.push([10-s,by+5,hx+9.6,hy],[hx+9.4,hy-10.4,hx,hy-10.4],[hx-9.4,hy-10.4,hx-9.6,hy]);ctx.globalAlpha=A*.94;mfShape(P,C,[-5,by-12,4,b+2],1.1);ctx.globalAlpha=A;
      if(!v.bk){const q=s*3.4;ctx.beginPath();for(const k of [-1,1]){ctx.moveTo(q+k*4.6*z-s,by+4.4);ctx.lineTo(q+k*3.4*z-s,by+10.6);}ctx.moveTo(q-3.6*z-s,by+9.6);ctx.lineTo(q+3.6*z-s,by+9.6);ctx.strokeStyle=C[4];ctx.lineWidth=1.3;ctx.stroke();}},
    hat=()=>{const x=hx,y=hy-3.6;mfShape([[x-9.4,y],[x-9.6,y-9.6,x,y-9.8],[x+9.6,y-9.6,x+9.4,y]],Y,[x-6,y-9,x+6,y],1.1);const L=x-10.6+Math.min(0,s*3.4),R=x+10.6+Math.max(0,s*3.4);mfShape([[L,y-.8],[x,y+(v.bk?1.6:-1.6),R,y-.8],[R,y+1.6],[x,y+(v.bk?3.6:.8),L,y+1.6]],Y,[x,y-2,x,y+2],1.05);haL([[x-s*2,y-8],[x-s*2.4,y-4.6]],Y[4],1.6);mfGlint(x-4.4,y-5.8,2,1,-.7,.6);if(v.bk)return;
      const q=mfAt(v,0,.34,9.4,8,x,y-1),c=Math.max(.5,v.cs),p=.75+.25*Math.sin(v.t*5.236+v.ph);ctx.globalAlpha=A*.32*p;mfDot(q[0]+s*2,q[1],7,6.6,'#fff2a0');ctx.globalAlpha=A;mfDot(q[0]+s,q[1],3.5*c+.2,3.5,I[5]);mfDot(q[0]+s*1.4,q[1],2.4*c+.2,2.5,'#fff6c0');},
    face=()=>{if(v.bk)return;mfCheeks(v,hx,hy+1.6,9,7,'rgba(255,150,170,.55)',.95,-.3);mfEyes(v,hx,hy+2,9,7,{az:.46,el:-.02,w:2.1,h:2.8,iris:'#2a7a88',line:'#1c3a44',brow:0});mfMouth(v,hx,hy+2,9,7,-.52,'#1c4a50',v.al);},
    N=[-1,1].sort((a,b)=>Math.cos(v.th+a*1.3)-Math.cos(v.th+b*1.3));
  if(!v.bk)pick();hand(N[0]);body();face();hat();hand(N[1]);if(v.bk)pick();};
MF.rig.add('slaghound');
if(typeof PB_BOX!=='undefined')Object.assign(PB_BOX,{rustmite:[24,27,9],slaghound:[26,43,7],quarrygolem:[25,41,8],lostminer:[25,43,5]}); // measured

"use strict";
// (v2.3.656, owner: "improve the icon of each item", hats first) a hat's icon now shows the hat exactly as the hero wears
// it in the game: the same drawing (hatfit2/3 for the refitted hats, the hero's own hat drawing for the rest) on a small
// head with a face, turned a little to show its depth, then fitted to fill the icon box. Before, an icon was the old
// flat hat drawing on a bare skin dome, so it no longer matched the hat players saw on their hero. Looks only.
const HATICON={c:null};
function hatIconHead(x,hy,f){const g=ctx;g.lineJoin='round';g.lineCap='round';
  g.fillStyle='#f6d6b8';g.strokeStyle='#2a1c14';g.lineWidth=1.6;g.beginPath();g.arc(x,hy,12.5,0,7);g.fill();g.stroke();
  // hair: a soft cap with a fringe, so a hat that sits on the hair still has hair under it
  g.fillStyle='#5a3e2e';g.beginPath();g.moveTo(x-12.6,hy+1);g.quadraticCurveTo(x-13.6,hy-13.6,x,hy-13.4);g.quadraticCurveTo(x+13.6,hy-13.6,x+12.6,hy+1);
  g.quadraticCurveTo(x+9,hy-5,x+f*2+5,hy-4.4);g.quadraticCurveTo(x+f*2+1,hy-7,x+f*2-2,hy-3.6);g.quadraticCurveTo(x+f*2-6,hy-6.4,x-9,hy-4.6);g.quadraticCurveTo(x-11.6,hy-3,x-12.6,hy+1);
  g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.ellipse(x-4,hy-9,4,1.6,-.3,0,7);g.fill();
  if(!window.HATICON_FACE)return; // (owner) head and hair only, no face; window.HATICON_FACE puts the eyes back
  for(const k of [-1,1]){const ex=x+f*1.8+k*4.6,ey=hy+2.6;g.fillStyle='#2a1c14';g.beginPath();g.ellipse(ex,ey,1.9,2.6,0,0,7);g.fill();
    g.fillStyle='#e8a830';g.beginPath();g.ellipse(ex,ey+.9,1.3,1.2,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(ex-.6,ey-1,.75,0,7);g.fill();
    g.fillStyle='rgba(240,120,110,.35)';g.beginPath();g.ellipse(ex+k*1.6,ey+4,2.2,1.2,0,0,7);g.fill();}
  g.strokeStyle='#2a1c14';g.lineWidth=1.1;g.beginPath();g.arc(x+f*1.8,hy+7.4,1.6,.2,Math.PI-.2);g.stroke();}
function hatIconDraw(g,id){const it=ITEMS[id];if(!it||it.type!=='head')return false;
  const S=3,W=96,c=HATICON.c||(HATICON.c=document.createElement('canvas'));c.width=c.height=W*S;
  const o=c.getContext('2d',{willReadFrequently:true});o.setTransform(S,0,0,S,0,0);o.clearRect(0,0,W,W);
  const x=48,hy=60,f=.3,main=ctx,sw=typeof H2_SW!=='undefined'?H2_SW:0;ctx=o;
  try{if(window.HATICON_HEAD)hatIconHead(x,hy,f); // (owner chose C) the hat on its own; HATICON_HEAD puts a head under it
    if(typeof HAT2!=='undefined'&&HAT2[id]){if(typeof H2_SW!=='undefined')H2_SW=0;if(typeof H3_BK!=='undefined')H3_BK=false;HAT2[id](x,hy,f,false);}
    else{o.save();o.translate(x,hy);o.scale(1.35,1.35);o.translate(-x,-hy);drawHat(id,x,hy,1);o.restore();}
  }catch(e){ctx=main;return false;}finally{ctx=main;if(typeof H2_SW!=='undefined')H2_SW=sw;}
  // fit what was drawn into the 32x32 icon box: as big as it fits, centred both ways (owner)
  const d=o.getImageData(0,0,W*S,W*S).data;let x0=1e9,y0=1e9,x1=-1,y1=-1;
  for(let yy=0;yy<W*S;yy+=2)for(let xx=0;xx<W*S;xx+=2)if(d[(yy*W*S+xx)*4+3]>40){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(yy<y0)y0=yy;if(yy>y1)y1=yy;}
  if(x1<0)return false;x0-=2;y0-=2;x1+=2;y1=Math.min(y1+2,(hy+8)*S); // cut just below the eyes: the hat is what the icon is about
  const w=x1-x0,h=y1-y0,sc=Math.min(31/w,30/h,.4);const dw=w*sc,dh=h*sc;
  g.save();g.imageSmoothingQuality='high';g.drawImage(c,x0,y0,w,h,16-dw/2,16-dh/2,dw,dh);g.restore();return true;}
{const prev=drawItemIcon;drawItemIcon=function(g,id){const it=ITEMS[id];if(it&&it.type==='head'&&!window.HATICON_OLD&&hatIconDraw(g,id))return;return prev.apply(this,arguments);};
  for(const id in ITEMS)if(ITEMS[id].type==='head'){delete ICON_CACHE[id];delete ICON_CANVAS[id];}}

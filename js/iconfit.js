"use strict";
// (v2.3.657, owner: "improve all the rest") every item icon is now centred in its box and drawn as big as the box allows,
// as the hat icons are (haticons.js). Many were small or sat to one side (the plain boots, small daggers and wands, the
// smaller loot): each icon is drawn three times larger on a spare canvas with room round it (so nothing is cut off at the
// box edge), what was drawn is measured, then it is scaled to fill the box and put in the middle. Faint glows are left
// out of the measuring so a glow does not make its item small. window.ICONFIT_OFF brings the old placement back. Looks only.
const ICONFIT={cs:[],depth:0,S:3,M:16,skip:{head:1,sigil:1}};
function iconFitDraw(g,id,prev,self,args){const it=ITEMS[id];if(!it||window.ICONFIT_OFF||ICONFIT.skip[it.type])return false;
  // one spare canvas per level: a recipe's icon draws its item's icon inside itself
  const S=ICONFIT.S,M=ICONFIT.M,N=(32+M*2)*S,L=ICONFIT.depth,c=ICONFIT.cs[L]||(ICONFIT.cs[L]=document.createElement('canvas'));if(c.width!==N){c.width=c.height=N;}
  const o=c.getContext('2d',{willReadFrequently:true});o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,N,N);o.setTransform(S,0,0,S,M*S,M*S);
  ICONFIT.depth++;try{const a=Array.prototype.slice.call(args);a[0]=o;prev.apply(self,a);}catch(e){return false;}finally{ICONFIT.depth--;}
  const d=o.getImageData(0,0,N,N).data;let x0=1e9,y0=1e9,x1=-1,y1=-1;
  for(let y=0;y<N;y+=2)for(let x=0;x<N;x+=2)if(d[(y*N+x)*4+3]>70){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
  if(x1<0)return false;x0=Math.max(0,x0-3);y0=Math.max(0,y0-3);x1=Math.min(N,x1+4);y1=Math.min(N,y1+4);
  const w=(x1-x0)/S,h=(y1-y0)/S,sc=Math.min(29.5/w,29.5/h,1.6);
  // its faint glow comes along: draw a little more than the measured box round it, clipped to the icon box
  const pad=4*S,sx=Math.max(0,x0-pad),sy=Math.max(0,y0-pad),sw=Math.min(N,x1+pad)-sx,sh=Math.min(N,y1+pad)-sy;
  const cx=16-((x0+x1)/2/S-sx/S)*sc,cy=16-((y0+y1)/2/S-sy/S)*sc;
  g.save();g.beginPath();g.rect(0,0,32,32);g.clip();g.imageSmoothingQuality='high';g.drawImage(c,sx,sy,sw,sh,cx,cy,sw/S*sc,sh/S*sc);g.restore();return true;}
{const prev=drawItemIcon;drawItemIcon=function(g,id){if(iconFitDraw(g,id,prev,this,arguments))return;return prev.apply(this,arguments);};
  for(const id in ITEMS){delete ICON_CACHE[id];delete ICON_CANVAS[id];}}

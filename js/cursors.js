"use strict";
/* ================= the mouse shows what a click will do (v2.3.688, owner request) =================
   Over a monster you can hit: a sword (its tip is the point that clicks). Over a townsperson: a speech bubble. Over loot:
   the hand, as before. In a town a creature that cannot be hit keeps the plain pointer. Original drawings, made once at
   normal and double size so they are sharp on every screen. js/ui.js hoverRun asks cursorFor. Mouse only. */
const CURS={};
function cursDraw(kind,k){const c=document.createElement('canvas');c.width=c.height=32*k;const g=c.getContext('2d');g.scale(k,k);g.lineJoin=g.lineCap='round';
  if(kind==='sword'){g.translate(2,2);g.rotate(-Math.PI/4); // drawn pointing up, tip at 0,0, then tilted so the tip is top left
    const blade=()=>{g.beginPath();g.moveTo(0,0);g.lineTo(3.6,5);g.lineTo(3.2,23);g.lineTo(-3.2,23);g.lineTo(-3.6,5);g.closePath();},guard=()=>{g.beginPath();g.moveTo(-7.5,23.5);g.quadraticCurveTo(0,26.5,7.5,23.5);},grip=()=>{g.beginPath();g.moveTo(0,26);g.lineTo(0,32);};
    g.strokeStyle='#1a1420';g.lineWidth=3;blade();g.stroke();g.lineWidth=6.4;guard();g.stroke();g.lineWidth=6.2;grip();g.stroke();g.beginPath();g.arc(0,33.6,3.6,0,7);g.fillStyle='#1a1420';g.fill();
    const m=g.createLinearGradient(-3.6,0,3.6,0);m.addColorStop(0,'#ffffff');m.addColorStop(.5,'#dfe8f4');m.addColorStop(.51,'#a9b8cf');m.addColorStop(1,'#8496b4');g.fillStyle=m;blade();g.fill();
    g.strokeStyle='#f0b54a';g.lineWidth=3.6;guard();g.stroke();g.strokeStyle='#a8432f';g.lineWidth=3.4;grip();g.stroke();g.beginPath();g.arc(0,33.6,2.1,0,7);g.fillStyle='#ffd76a';g.fill();}
  else{g.beginPath();g.moveTo(3,3);g.lineTo(9,8.5);g.lineTo(24,8.5);g.quadraticCurveTo(29.5,8.5,29.5,13.5);g.lineTo(29.5,20);g.quadraticCurveTo(29.5,25.5,24,25.5);g.lineTo(11,25.5);g.quadraticCurveTo(5.5,25.5,5.5,20);g.lineTo(5.5,13);g.closePath();
    g.fillStyle='#fff8e6';g.fill();g.strokeStyle='#2a1a10';g.lineWidth=2;g.stroke();g.fillStyle='#c98a24';for(const x of [12,17.5,23]){g.beginPath();g.arc(x,17,1.9,0,7);g.fill();}}
  return c.toDataURL('image/png');}
function cursorFor(kind){if(CURS[kind])return CURS[kind];const old=kind==='sword'?'crosshair':'pointer';let v=old;
  try{const a=cursDraw(kind,1),b=cursDraw(kind,2),h=kind==='sword'?'2 2':'3 3',two=`image-set(url("${a}") 1x, url("${b}") 2x) ${h}, ${old}`;v=CSS.supports('cursor',two)?two:`url("${a}") ${h}, ${old}`;}catch(e){}
  return CURS[kind]=v;}
// a monster that walks under a mouse held still, or away from it, changes the pointer too
cv.addEventListener('pointerleave',()=>{HOVER.ev=null;hoverMob=null;});
setInterval(()=>{if(HOVER.ev&&!HOVER.on&&running&&!document.hidden&&!document.body.classList.contains('touchui')){HOVER.on=true;requestAnimationFrame(hoverRun);}},200);

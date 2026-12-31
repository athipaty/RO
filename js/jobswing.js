"use strict";
/* ================= every melee job swings its own way (v2.3.820, owner request) =================
   The Novice's way of drawing a swing (js/novicefeel.js) for the other jobs that fight hand to hand: the weapon stays in
   the hero's own right fist from all four sides, shoulder, elbow and hand move with it, each blow is drawn back first.
   Every job has three moves of its own in turn; a master fights like the advanced job it came from, with afterimages.
   Bows and wands keep their own motions. Picture only: attack speed, misses and damage are as before.
   A move is written once, seen from the shoulder, and turned into both sides (T: the right shoulder is the rear one,
   L: the front one):  th = where the arm points (0 up, + forward, PI down), r = how far it is stretched (0..1),
   a = the weapon's angle (0 up, + forward), s = the shoulder's turn into the blow, lt / lr = the left arm the same way,
   g = 1 when the left hand holds the weapon too; push, lean, hop = the body. spin = [from, to]: one full turn. */
const JSW={on:true};
const JSW_LEN=14.5,JSW_0={push:0,lean:0,hop:0,u:0,h:0,a:0,s:0,lu:0,lh:0,g:0};
const JSW_TA=-1.2; // an axe rests leaning further out: its broad head would hide the face
const jswRest=(lead,axe)=>lead?NVF_LR:axe?{...NVF_TR,a:JSW_TA}:NVF_TR;
function jswSide(K,lead,axe){const S=lead?7.4:-7.4,R=jswRest(lead,axe),out=[[0,{...JSW_0,...R}]];
  for(const [t,o,e] of K){let th=o.th;const r=(o.r===undefined?1:o.r)*JSW_LEN;
    if(lead&&Math.cos(th)>0&&th<.6)th=.6+(.6-th)*.12; // the front arm is drawn back beside the head, not across the face
    const s=(o.s||0)*(lead?.4:1),lt=o.lt===undefined?2.5:o.lt,lr=(o.lr===undefined?.75:o.lr)*JSW_LEN;
    out.push([t,{push:o.push||0,lean:o.lean||0,hop:o.hop||0,s,u:S+s+Math.sin(th)*r,h:12+Math.cos(th)*r,a:o.a,lu:-S+Math.sin(lt)*lr,lh:12+Math.cos(lt)*lr,g:o.g||0},e]);}
  const z=out[out.length-1][1].a;out.push([1.2,{...JSW_0,...R,a:R.a+Math.round((z-R.a)/NVF_TAU)*NVF_TAU}]);return out;}
const jswMove=(K,o={})=>({T:jswSide(K,false),L:jswSide(K,true),K,...o});
const JSW_SET={
  /* ---- Warden family: the sword ---- */
  // a trained swordsman: a cut from the high guard, the blade turned over and swept back up, a long lunge
  warden:{dur:.56,col:'#ffe9c0',m:[
    jswMove([[.24,{push:-4,lean:-.12,th:-.7,a:-.5,lt:1.7,lr:.8}],[.41,{push:-6,lean:-.18,th:-.35,a:-1.1,s:-3,lt:1.5,lr:.95}],[.52,{push:15,lean:.24,th:1.75,a:1.95,s:7,lt:-2.2,lr:.8},'o'],[.7,{push:14,lean:.2,th:2.3,a:2.5,s:7,lt:-2.2,lr:.8}]]),
    jswMove([[.24,{push:-3,lean:.1,hop:-1,th:-2.3,a:-2,s:-3,lt:1.6,lr:.8}],[.41,{push:-5,lean:.14,hop:-2,th:-2.1,a:-2.5,s:-4,lt:1.4,lr:.95}],[.52,{push:14,lean:.02,hop:1,th:-4.6,a:-5,s:7,lt:-2,lr:.9},'o'],[.7,{push:13,lean:-.08,hop:2,th:-5.6,a:-6.1,s:6,lt:-2.1,lr:.9}]]),
    jswMove([[.24,{push:-6,lean:-.08,hop:-2,th:-1.7,r:.55,a:1.35,s:-4,lt:1.5,lr:1}],[.41,{push:-8,lean:-.1,hop:-3,th:-1.7,r:.7,a:1.5,s:-5,lt:1.4,lr:1}],[.52,{push:21,lean:.24,hop:-3,th:1.5,a:1.57,s:9,lt:-1.9,lr:1},'o'],[.72,{push:20,lean:.2,hop:-3,th:1.52,a:1.57,s:9,lt:-1.9,lr:1}]],{big:1})]},
  // the wall: the shield goes first, then the sword over it, past it, and down with the whole weight
  bulwark:{dur:.6,col:'#e6f0ff',m:[
    jswMove([[.16,{push:-4,lean:-.08,hop:-1,th:-1.3,r:.7,a:-.7,s:-3,lt:1.9,lr:.6}],[.32,{push:14,lean:.18,th:-.7,a:-1,s:-3,lt:1.5,lr:1.05},'o'],[.41,{push:13,lean:.06,th:-.35,a:-1.1,s:-3,lt:1.5,lr:1}],[.52,{push:18,lean:.24,th:1.8,a:2,s:7,lt:2.2,lr:.7},'o'],[.7,{push:17,lean:.2,th:2.3,a:2.45,s:6,lt:2.2,lr:.7}]]),
    jswMove([[.24,{push:-3,lean:.05,hop:-3,th:-2,r:.6,a:1.4,s:-3,lt:1.5,lr:.9}],[.41,{push:-4,lean:.08,hop:-4,th:-1.9,r:.75,a:1.5,s:-4,lt:1.45,lr:1}],[.52,{push:16,lean:.2,hop:-3,th:1.75,a:1.62,s:8,lt:1.9,lr:.65},'o'],[.72,{push:15,lean:.16,hop:-3,th:1.75,a:1.62,s:8,lt:1.9,lr:.7}]]),
    jswMove([[.24,{push:-3,lean:-.1,hop:4,th:-.5,a:-.2,s:-2,lt:.7,lr:.9}],[.41,{push:2,lean:-.2,hop:9,th:-.2,a:-.8,s:-3,lt:.5,lr:1}],[.52,{push:16,lean:.32,hop:-3,th:2.1,a:2.3,s:8,lt:2.4,lr:.8},'o'],[.76,{push:16,lean:.3,hop:-3,th:2.2,a:2.4,s:8,lt:2.4,lr:.8}]],{big:1})]},
  // rage: both hands on the grip; a felling blow, a rip from the ground, a full wild turn
  ravager:{dur:.58,col:'#ffb08a',m:[
    jswMove([[.24,{push:-6,lean:-.2,hop:1,th:-.3,a:-1.1,s:2,g:1}],[.41,{push:-8,lean:-.28,hop:2,th:-.2,a:-1.9,s:2,g:1}],[.52,{push:18,lean:.36,hop:-2,th:1.9,a:2.2,s:8,g:1},'o'],[.74,{push:17,lean:.32,hop:-3,th:2.2,a:2.6,s:8,g:1}]]),
    jswMove([[.24,{push:-4,lean:.2,hop:-3,th:-2.6,a:-2.3,s:2,g:1}],[.41,{push:-6,lean:.26,hop:-4,th:-2.4,a:-2.8,s:1,g:1}],[.52,{push:16,lean:-.04,hop:4,th:-4.7,a:-5.1,s:8,g:1},'o'],[.72,{push:14,lean:-.2,hop:5,th:-5.9,a:-6.5,s:6,g:1}]]),
    jswMove([[.18,{push:-4,lean:-.08,hop:-2,th:-1.5,a:-1.4,s:-3,lt:1.6,lr:1}],[.3,{push:4,lean:.06,th:1.45,a:1.57,s:6,lt:-1.6,lr:1}],[.52,{push:16,lean:.1,hop:1,th:1.5,a:1.6,s:7,lt:-1.6,lr:1}],[.74,{push:16,lean:.2,hop:-1,th:1.75,a:1.9,s:7,lt:-1.8,lr:1}]],{big:1,spin:[.26,.62]})]},
  /* ---- Cleric family: the mace ---- */
  // lifted in prayer and brought down; a round blow from below; the mace turned once in the hand, then down
  cleric:{dur:.56,col:'#fff2b8',m:[
    jswMove([[.24,{push:-1,lean:-.05,hop:5,th:-.15,a:.05,lt:.9,lr:.6}],[.41,{push:-2,lean:-.12,hop:8,th:-.1,a:-.5,s:-1,lt:.7,lr:.7}],[.52,{push:11,lean:.22,hop:0,th:1.85,a:2,s:6,lt:2,lr:.6},'o'],[.7,{push:10,lean:.18,th:2.2,a:2.4,s:6,lt:2.1,lr:.6}]]),
    jswMove([[.24,{push:-2,lean:.04,th:-2.5,a:-2.4,s:-2,lt:1.7,lr:.6}],[.41,{push:-3,lean:.08,hop:-1,th:-1.9,a:-2.2,s:-3,lt:1.6,lr:.7}],[.52,{push:12,lean:.12,hop:2,th:-4.5,a:-4.8,s:7,lt:2.6,lr:.6},'o'],[.7,{push:11,lean:.02,hop:3,th:-5.4,a:-5.9,s:5,lt:2.6,lr:.6}]]),
    jswMove([[.14,{push:0,lean:-.03,hop:2,th:-1.5,a:1.6,s:-3,lt:1.4,lr:.5}],[.28,{push:-1,lean:-.06,hop:4,th:-1.2,a:3.9,s:-3,lt:1.2,lr:.5}],[.41,{push:-2,lean:-.14,hop:8,th:-.15,a:5.6,s:-2,lt:.8,lr:.7}],[.52,{push:14,lean:.28,hop:-1,th:1.9,a:8.4,s:7,lt:2,lr:.7},'o'],[.72,{push:13,lean:.24,hop:-1,th:2.1,a:8.6,s:7,lt:2,lr:.7}]],{big:1})]},
  // a knight of the light: a charge behind the mace, a wide hammer blow, a leap with judgement
  templar:{dur:.6,col:'#ffd98a',m:[
    jswMove([[.24,{push:-7,lean:.04,hop:-2,th:-1.5,r:.7,a:.5,s:-3,lt:1.6,lr:.8}],[.41,{push:-9,lean:.1,hop:-3,th:-1.4,r:.8,a:.3,s:-4,lt:1.5,lr:.95}],[.52,{push:23,lean:.34,hop:-1,th:1.6,a:1.5,s:9,lt:-1.8,lr:.9},'o'],[.72,{push:22,lean:.28,hop:-1,th:1.65,a:1.7,s:9,lt:-1.8,lr:.9}]]),
    jswMove([[.24,{push:-4,lean:-.16,th:-1.1,a:-1.3,s:-3,lt:1.4,lr:.8}],[.41,{push:-6,lean:-.24,th:-.7,a:-1.8,s:-4,lt:1.3,lr:1}],[.52,{push:15,lean:.26,th:1.7,a:1.8,s:8,lt:-2.2,lr:.9},'o'],[.72,{push:14,lean:.24,th:2.7,a:3,s:7,lt:-2.2,lr:.9}]]),
    jswMove([[.24,{push:-2,lean:-.08,hop:12,th:-.2,a:.1,s:2,g:1}],[.41,{push:4,lean:-.2,hop:19,th:-.1,a:-.8,s:2,g:1}],[.52,{push:19,lean:.34,hop:-2,th:1.95,a:2.25,s:8,g:1},'o'],[.78,{push:19,lean:.3,hop:-3,th:2.05,a:2.35,s:8,g:1}]],{big:1})]},
  // the seer hardly touches the ground: a slow falling arc, a floating turn, both hands to the stars
  oracle:{dur:.6,col:'#cfeaff',m:[
    jswMove([[.24,{push:0,lean:-.05,hop:7,th:-.5,a:-.2,lt:-1.2,lr:.8}],[.41,{push:-1,lean:-.08,hop:10,th:-.2,a:-.7,s:-2,lt:-1.1,lr:.95}],[.52,{push:9,lean:.12,hop:7,th:1.6,a:1.7,s:6,lt:-1.3,lr:1},'o'],[.78,{push:8,lean:.08,hop:5,th:2.4,a:2.6,s:5,lt:-1.5,lr:1}]]),
    jswMove([[.2,{push:0,hop:5,th:-1.4,a:-1.2,s:-2,lt:1.4,lr:.9}],[.34,{push:4,hop:9,th:1.3,a:1.2,s:4,lt:-1.3,lr:1}],[.52,{push:10,lean:.06,hop:9,th:1.45,a:1.5,s:6,lt:-1.3,lr:1}],[.76,{push:9,lean:.06,hop:6,th:1.7,a:1.8,s:6,lt:-1.4,lr:1}]],{spin:[.24,.7]}),
    jswMove([[.24,{push:0,lean:-.08,hop:9,th:-.1,a:0,s:2,lt:.2,lr:1}],[.41,{push:0,lean:-.14,hop:14,th:0,a:-.15,s:1,lt:0,lr:1.05}],[.52,{push:9,lean:.18,hop:6,th:1.75,a:1.9,s:6,lt:1.6,lr:1},'o'],[.8,{push:8,lean:.12,hop:4,th:1.9,a:2.1,s:6,lt:1.7,lr:1}]],{big:1})]},
  /* ---- Shade family: the dagger ---- */
  // two quick stabs; a cut flicked upward; low, then gone past the guard
  shade:{dur:.42,col:'#ded0ff',m:[
    jswMove([[.12,{push:-2,lean:.06,hop:-2,th:-1.8,r:.5,a:1.4,s:-3,lt:1.6,lr:.6}],[.24,{push:9,lean:.16,hop:-2,th:1.4,a:1.5,s:6,lt:-2,lr:.7},'o'],[.4,{push:3,lean:.08,hop:-2,th:-1.6,r:.45,a:1.45,s:-2,lt:1.5,lr:.8}],[.52,{push:14,lean:.22,hop:-2,th:1.6,a:1.6,s:9,lt:-1.9,lr:.9},'o'],[.68,{push:13,lean:.18,hop:-2,th:1.6,a:1.6,s:8,lt:-1.9,lr:.9}]]),
    jswMove([[.24,{push:-3,lean:.16,hop:-4,th:-2.5,r:.9,a:-2.2,s:-3,lt:1.5,lr:.7}],[.41,{push:-4,lean:.2,hop:-5,th:-2.2,a:-2.7,s:-4,lt:1.4,lr:.8}],[.52,{push:14,lean:.08,hop:2,th:-4.8,a:-5.2,s:8,lt:-2.2,lr:1},'o'],[.68,{push:13,lean:-.04,hop:4,th:-6,a:-6.8,s:6,lt:-2.3,lr:1}]]),
    jswMove([[.24,{push:-6,lean:.2,hop:-5,th:-1.4,a:2.1,s:-4,lt:2.4,lr:.9}],[.41,{push:-9,lean:.26,hop:-6,th:-1.2,a:1.9,s:-5,lt:2.5,lr:1}],[.52,{push:24,lean:.32,hop:-4,th:1.6,a:1.65,s:9,lt:-1.5,lr:1},'o'],[.72,{push:24,lean:.26,hop:-4,th:1.7,a:1.8,s:9,lt:-1.5,lr:1}]],{big:1})]},
  // the still blade: a draw from the hip that is over at once; a falling back cut; a leap, the point straight down
  nightblade:{dur:.46,col:'#ffb8c8',m:[
    jswMove([[.18,{push:-3,lean:.14,hop:-4,th:2.9,r:.6,a:-2.3,s:4,lt:3,lr:.6}],[.43,{push:-4,lean:.18,hop:-5,th:2.95,r:.55,a:-2.4,s:4,lt:3,lr:.6}],[.52,{push:18,lean:.1,hop:-1,th:1.2,a:-5.2,s:8,lt:-1.9,lr:1},'o'],[.76,{push:18,lean:.04,hop:-1,th:.7,a:-5.7,s:7,lt:-1.9,lr:1}]]),
    jswMove([[.24,{push:-2,lean:-.1,hop:1,th:-.4,a:-.9,s:-2,lt:1.8,lr:.7}],[.41,{push:-3,lean:-.14,hop:2,th:-.2,a:-1.5,s:-3,lt:1.7,lr:.8}],[.52,{push:15,lean:.26,hop:-3,th:2,a:2.4,s:8,lt:-2,lr:1},'o'],[.72,{push:15,lean:.24,hop:-4,th:2.8,a:3.5,s:7,lt:-2,lr:1}]]),
    jswMove([[.24,{push:-1,lean:-.04,hop:14,th:-.7,a:2.4,s:-2,lt:-1.4,lr:.9}],[.41,{push:7,lean:.02,hop:21,th:-.5,a:3,s:-2,lt:-1.3,lr:1}],[.52,{push:19,lean:.26,hop:-3,th:2,a:2.95,s:8,lt:-1.6,lr:1},'o'],[.76,{push:19,lean:.24,hop:-4,th:2.1,a:2.95,s:8,lt:-1.6,lr:1}]],{big:1})]},
  // the snake: the hand sways and strikes, a fang hooked in from above, two bites one after the other
  venomancer:{dur:.46,col:'#c8ff9a',m:[
    jswMove([[.12,{push:1,lean:.04,hop:-2,th:1.8,r:.7,a:1.1,s:2,lt:1.2,lr:.6}],[.24,{push:-2,lean:-.02,hop:-3,th:2.4,r:.7,a:1.9,s:1,lt:1.7,lr:.6}],[.4,{push:-5,lean:-.06,hop:-2,th:-.9,r:.6,a:1,s:-3,lt:1.3,lr:.8}],[.52,{push:17,lean:.24,hop:-3,th:1.55,a:1.7,s:9,lt:-2.3,lr:.8},'o'],[.7,{push:16,lean:.2,hop:-3,th:1.6,a:1.7,s:8,lt:-2.3,lr:.8}]]),
    jswMove([[.24,{push:-2,lean:-.08,hop:2,th:-.9,a:2.2,s:-3,lt:.6,lr:.8}],[.41,{push:-3,lean:-.14,hop:4,th:-.6,a:2.6,s:-3,lt:.5,lr:1}],[.52,{push:13,lean:.24,hop:-2,th:1.6,a:3.3,s:8,lt:2.2,lr:.8},'o'],[.72,{push:9,lean:.16,hop:-2,th:2.3,r:.8,a:4,s:5,lt:2.4,lr:.7}]]),
    jswMove([[.12,{push:0,lean:-.06,hop:3,th:-.7,a:2.4,s:-3,lt:.2,lr:.9}],[.26,{push:9,lean:.18,hop:-2,th:1.4,a:2.9,s:6,lt:1.4,lr:1},'o'],[.4,{push:6,lean:-.02,hop:6,th:-.6,a:2.6,s:-2,lt:.3,lr:1}],[.52,{push:18,lean:.3,hop:-3,th:1.7,a:3,s:9,lt:1.6,lr:1.05},'o'],[.72,{push:17,lean:.26,hop:-3,th:1.9,a:3,s:8,lt:1.8,lr:1}]],{big:1})]},
  /* ---- Forgehand family: the axe ---- */
  // a workman's strokes: a chop as at a log, a scoop from below, both hands down on the anvil, and it bounces
  forgehand:{dur:.6,col:'#ffd0a0',m:[
    jswMove([[.24,{push:-3,lean:-.1,th:-1,a:-.6,s:-2,lt:2,lr:.7}],[.41,{push:-5,lean:-.18,hop:1,th:-.5,a:-1.2,s:-3,lt:1.8,lr:.8}],[.52,{push:13,lean:.26,hop:-1,th:1.9,a:2.1,s:7,lt:-2.4,lr:.7},'o'],[.6,{push:12,lean:.24,hop:-1,th:1.8,a:1.95,s:7,lt:-2.4,lr:.7}],[.76,{push:12,lean:.22,hop:-1,th:1.95,a:2.15,s:7,lt:-2.4,lr:.7}]]),
    jswMove([[.24,{push:-2,lean:.18,hop:-2,th:-2.8,a:-2.6,s:1,g:1}],[.41,{push:-4,lean:.24,hop:-3,th:-2.5,a:-3,s:0,g:1}],[.52,{push:13,lean:.02,hop:2,th:-4.6,a:-4.9,s:7,g:1},'o'],[.72,{push:12,lean:-.12,hop:2,th:-5.5,a:-6,s:5,g:1}]]),
    jswMove([[.24,{push:-3,lean:-.14,hop:2,th:-.2,a:-.5,s:2,g:1}],[.41,{push:-4,lean:-.24,hop:4,th:-.1,a:-1.4,s:2,g:1}],[.52,{push:15,lean:.36,hop:-3,th:2.1,a:2.3,s:8,g:1},'o'],[.62,{push:13,lean:.2,hop:0,th:1.6,a:1.5,s:7,g:1}],[.78,{push:14,lean:.3,hop:-2,th:2,a:2.2,s:7,g:1}]],{big:1})]},
  // the smith of runes: two taps on the anvil, the stone fist and then the axe, a mark struck into the ground
  runesmith:{dur:.6,col:'#a8e0ff',m:[
    jswMove([[.14,{push:0,lean:-.05,th:-.1,a:-.4,s:0,lt:2,lr:.6}],[.26,{push:8,lean:.16,th:1.7,a:1.8,s:6,lt:2,lr:.6},'o'],[.41,{push:5,lean:-.08,hop:3,th:-.1,a:-1,s:1,lt:1.8,lr:.7}],[.52,{push:14,lean:.28,hop:-2,th:1.9,a:2.1,s:7,lt:2.2,lr:.7},'o'],[.72,{push:13,lean:.24,hop:-2,th:1.95,a:2.2,s:7,lt:2.2,lr:.7}]]),
    jswMove([[.14,{push:-5,lean:-.1,hop:-1,th:-1.2,a:-.8,s:-2,lt:-1.6,lr:.6}],[.28,{push:13,lean:.18,th:-1.6,a:-1.2,s:-5,lt:1.5,lr:1.1},'o'],[.41,{push:11,lean:.02,th:-.5,a:-1.3,s:-3,lt:1.6,lr:.9}],[.52,{push:18,lean:.26,th:1.75,a:1.9,s:8,lt:-2.2,lr:.8},'o'],[.72,{push:17,lean:.22,th:2.2,a:2.4,s:7,lt:-2.2,lr:.8}]]),
    jswMove([[.24,{push:-2,lean:-.08,hop:7,th:0,a:.05,s:2,g:1}],[.41,{push:0,lean:-.18,hop:11,th:0,a:-.6,s:2,g:1}],[.52,{push:13,lean:.36,hop:-5,th:2.3,a:2.7,s:8,g:1},'o'],[.82,{push:13,lean:.34,hop:-5,th:2.3,a:2.7,s:8,g:1}]],{big:1})]},
  // the showman: the axe twirled round before the chop, a flick of the wrist upward, a turn with the arm flung out
  coinbreaker:{dur:.56,col:'#ffe07a',m:[
    jswMove([[.14,{push:0,lean:-.04,th:-1.6,a:-1.9,s:-3,lt:-2.2,lr:.7}],[.28,{push:-2,lean:-.08,th:-1.3,a:-4.6,s:-3,lt:-2.1,lr:.7}],[.41,{push:-4,lean:-.16,hop:1,th:-.4,a:-7.2,s:-2,lt:1.6,lr:.8}],[.52,{push:14,lean:.24,th:1.8,a:-4.3,s:7,lt:-1.9,lr:.9},'o'],[.72,{push:13,lean:.2,th:2.2,a:-3.9,s:7,lt:-1.9,lr:.9}]]),
    jswMove([[.24,{push:-1,lean:-.1,th:-2.6,a:-2.1,s:-1,lt:.9,lr:1}],[.41,{push:-2,lean:-.14,hop:1,th:-2.2,a:-2.5,s:-3,lt:.4,lr:1.05}],[.52,{push:12,lean:.04,hop:1,th:-4.8,a:-5.1,s:7,lt:-2.3,lr:.6},'o'],[.72,{push:11,lean:-.1,hop:1,th:-5.8,a:-6.6,s:5,lt:-2.4,lr:.6}]]),
    jswMove([[.18,{push:-3,lean:-.06,th:-1.5,a:-1.1,s:-3,lt:1.5,lr:1}],[.32,{push:3,hop:4,th:1.2,a:1.1,s:5,lt:-1.2,lr:1}],[.52,{push:15,lean:.12,hop:2,th:1.55,a:1.7,s:7,lt:-1.3,lr:1}],[.78,{push:15,lean:.14,th:1.4,a:1.4,s:7,lt:-1,lr:1.05}]],{big:1,spin:[.26,.6]})]}};
for(const c of ['forgehand','runesmith','coinbreaker']){JSW_SET[c].axe=1;for(const m of JSW_SET[c].m)m.T=jswSide(m.K,false,1);}
// the job whose moves a hero uses: its own, or the advanced job a master came from; null for bows, wands and the Novice
const jswSet=p=>{const c=p&&p.cls;return JSW.on&&c&&(c==='warden'||Object.prototype.hasOwnProperty.call(HBJ,c))?JSW_SET[hitAdvOf(c)]||null:null;};
const jswArmed=w=>!(w&&(w.wt==='bow'||w.wt==='wand'));
function jswAt(q,K){let i=0;while(i<K.length-2&&q>=K[i+1][0])i++;const a=K[i],b=K[i+1],t=HIT_SEG(q,a[0],b[0]),k=b[2]==='o'?t*t*(2-t):ease3(t),o={};for(const n in JSW_0)o[n]=a[1][n]+(b[1][n]-a[1][n])*k;return o;}
// the left hand on the grip, just under the right one, no further than the arm reaches
function jswGrip(o,S){if(!o.g)return o;const gu=o.u-Math.sin(o.a)*5,gh=o.h-Math.cos(o.a)*5,c=S.lead?-7.4:7.4,d=Math.hypot(gu-c,gh-12)||1,m=Math.min(1,17/d);o.lu+=(c+(gu-c)*m-o.lu)*o.g;o.lh+=(12+(gh-12)*m-o.lh)*o.g;return o;}
/* ---- timing: the blow lands when the weapon comes down, inside the time between attacks ---- */
for(const [f,a] of Object.entries({warden:[.41,.52,3.2,5,1.25,1.3,'#ffe0a0'],cleric:[.41,.52,2.4,3.5,1.1,1.15,'#fff6b0'],shade:[.4,.52,2.6,6,1.1,1,'#e8d8ff'],forgehand:[.41,.52,3,4.5,1.2,1.25,'#ffd9a8']}))ATKB[f]=a;
{const _ba=basicAttack;basicAttack=function(){const r=_ba.apply(this,arguments),J=P&&jswSet(P);
  if(J&&P.meleeHit&&P.swingT===now&&jswArmed(ITEMS[P.eq&&P.eq.weapon&&P.eq.weapon.id])){P.nvK=P.nvT&&now-P.nvT<3?((P.nvK|0)+1)%3:0;P.nvT=now;P.swingDur=Math.min(J.dur,Math.max(.16,S.delay*.62));P.meleeHit.at=now+P.swingDur*NVF_HIT;}
  return r;};}
// others' swings are sent as a short flick (.22 s): long enough here to be read
{const _sp=swingPhase;swingPhase=function(p){if(p!==P&&p&&(!p.swingDur||p.swingDur===.22)&&p.swingT&&actPhase(p)<0&&jswSet(p)){const k=(now-p.swingT)/.42;return k>=0&&k<1.25?k:-1;}return _sp.apply(this,arguments);};}
{const _hp=hitPose;hitPose=function(p,phase,w){const J=jswSet(p);if(!J||!jswArmed(w)||p.stand||actPhase(p)>=0)return _hp.apply(this,arguments);if(phase<0)return null;
  const m=J.m[nvfK(p)],o=jswAt(phase,m[nvfSide(p).lead?'L':'T']),lift=(o.h-3)/9,q={push:o.push,lean:o.lean,hop:o.hop,sx:1,ang:o.a,lift,reach:o.u-11+lift*15,aim:true};
  if(hitIsMaster(p.cls)&&phase>.41&&phase<.8)q.ghost=true;
  // the ground answers the heavy blow, once a swing
  if(phase>=.52&&p._hfx!==p.swingT&&typeof fx!=='undefined'){p._hfx=p.swingT;const f=p.face<0?-1:1;try{if(m.big)fx.push({k:'ring',x:p.x+f*18,y:p.y-2,r:hitIsMaster(p.cls)?30:22,col:J.col,t0:now,dur:.35});}catch(e){}}
  return q;};}
{const _ra=rightArm;rightArm=function(p,w){const J=jswSet(p);if(!J)return _ra.apply(this,arguments);
  if(p.stand||window.HERO_OLDART||window.FIT3_OFF||!HERO2_ON||p.sitting||p._rider||p.casting||p.dead||!jswArmed(w))return null;
  const S=nvfSide(p),R=jswRest(S.lead,J.axe),k=actPhase(p);let o=null,o0=null;
  if(k>=0){const M=ACT_M[p.act.m],at=k=>{const A=actKeys(k,M.keys),e=Math.min(1,k/.12,(1-k)/.14),m=(a,b)=>a+(b-a)*e;return {u:m(R.u,A.hx),h:m(R.h,-A.hy),a:m(R.a,A.ang),s:e*(A.hx>8?S.lead?2:6:0),lu:m(R.lu,A.ox),lh:m(R.lh,-A.oy)};};o=at(k);if(M.smear&&k>M.hit-.1&&k<M.hit+.16)o0=at(Math.max(.02,k-.08));}
  else{const q=swingPhase(p);if(q>=0){const K=J.m[nvfK(p)][S.lead?'L':'T'];o=jswGrip(jswAt(q,K),S);if(q>.41&&q<.72)o0=jswAt(Math.max(.41,q-.09),K);}}
  if(o&&S.lead&&p.cls==='bulwark'){o.lh=Math.min(o.lh,5);o.lu=Math.min(o.lu,-6);} // the shield never covers the face
  return {...S,w,o,o0,rest:R.a,col:J.col,job:1,late:!!o&&S.near&&p.cls==='bulwark'};};} // late: the sword passes in front of the shield (js/render.js)
// a full turn shows the hero from all four sides, with the weapon's trail round the body
{const _db=drawPlayerBody;drawPlayerBody=function(p,wid){const J=jswSet(p),q=J&&p.swingT&&!p.stand&&!p.sitting&&!p._rider&&!p.dead&&actPhase(p)<0&&jswArmed(wid&&ITEMS[wid])?swingPhase(p):-1,m=q>=0?J.m[nvfK(p)].spin:null;
  if(!m||q<=m[0]||q>=m[1]+.12)return _db.apply(this,arguments);
  const f0=p.face,b0=p.back,f=f0<0?-1:1,b=b0?-1:1,t=HIT_SEG(q,m[0],m[1]),i=Math.min(3,Math.floor(t*4+.5)%4),d=f*b,A1=Math.atan2(b,f)+d*t*NVF_TAU,al=q>m[1]?1-(q-m[1])/.12:1,x=p.x,y=p.y-17,n=9,len=Math.min(2.6,t*NVF_TAU);
  const trail=front=>{ctx.save();ctx.lineCap='round';for(let k=0;k<n;k++){const a=A1-d*len*k/n,a2=A1-d*len*(k+1.1)/n,z=Math.sin((a+a2)/2)>0;if(z!==front)continue;ctx.strokeStyle=rgba(k<2?'#ffffff':J.col,.75*al*(1-k/n));ctx.lineWidth=6*(1-k/n)+1;ctx.beginPath();ctx.ellipse(x,y,33,13,0,a,a2,d>0);ctx.stroke();}ctx.restore();};
  const v0=D8V,t0=HW_TURN;D8V=null;HW_TURN=null;trail(false);p.face=i===1||i===2?-f:f;p.back=i>=2?!b0:b0;let r;try{r=_db.apply(this,arguments);}finally{p.face=f0;p.back=b0;D8V=v0;HW_TURN=t0;}trail(true);return r;};}
// a harder recoil from the third move (seen only: where the monster stands does not change)
{const _kn=knock;knock=function(m,src){const r=_kn.apply(this,arguments);if(src===P&&jswSet(P)&&P.nvK===2)m.kbA=12;return r;};}

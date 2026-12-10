"use strict";
/* ================= keys work in any keyboard language (v2.3.244) =================
   The game's shortcuts read the letter a key types (W to walk, I for items, 1-8 for the hotbar). With the keyboard set
   to another language (Thai, Russian, Greek and so on) those keys type other letters, so nothing happened until the
   player switched the keyboard back to English. Now a key that types a non-English letter is read by where it sits on
   the keyboard instead: the key in the W spot is W, whatever language is on. Typing in chat and other text boxes is
   untouched. Loaded before js/keybinds.js so remapped keys follow too. */
const KL_PUNCT={Minus:['-','_'],Equal:['=','+'],BracketLeft:['[','{'],BracketRight:[']','}'],Semicolon:[';',':'],Quote:["'",'"'],
  Comma:[',','<'],Period:['.','>'],Slash:['/','?'],Backquote:['`','~'],Backslash:['\\','|']};
const KL_SHIFTNUM=')!@#$%^&*(';
// the key an English (US) keyboard would give for this physical key, or null when it is not a letter, digit or sign key
function klUsKey(code,shift){if(!code)return null;let m=/^Key([A-Z])$/.exec(code);if(m)return shift?m[1]:m[1].toLowerCase();
  m=/^Digit(\d)$/.exec(code);if(m)return shift?KL_SHIFTNUM[+m[1]]:m[1];const p=KL_PUNCT[code];return p?p[shift?1:0]:null;}
function klTyping(t){return !!(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable));}
function klFix(ev){if(ev.__kl||ev.ctrlKey||ev.metaKey||klTyping(ev.target))return;const k=ev.key||'';
  // already an English key (or a named one like Enter, Escape, arrows): nothing to do
  if(k.length===1&&k.charCodeAt(0)<128)return;if(k.length>1&&k!=='Process'&&k!=='Unidentified'&&k!=='Dead')return;
  const us=klUsKey(ev.code,ev.shiftKey);if(!us)return;
  ev.preventDefault();ev.stopImmediatePropagation();
  const e=new KeyboardEvent(ev.type,{key:us,code:ev.code,location:ev.location,repeat:ev.repeat,shiftKey:ev.shiftKey,altKey:ev.altKey,bubbles:true,cancelable:true});
  e.__kl=true;(ev.target&&ev.target.dispatchEvent?ev.target:window).dispatchEvent(e);}
window.addEventListener('keydown',klFix,true);window.addEventListener('keyup',klFix,true);

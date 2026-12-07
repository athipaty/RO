"use strict";
/* ================= battery saver, part 1: loaded first (v2.3.124, user request) =================
   1. Phones draw the game world at 1.5x sharpness at most (was 2x): about 44% fewer pixels a frame, hardly any
      visible difference on a phone screen. Names, signs and buildings keep their pictures at full quality.
   2. The game has many small timers that keep the screen's buttons and pills in place (every 0.1-2 s). While the
      app is in the background (phone locked, another app open) they now skip their work; nothing on screen needs
      them then and the game itself is paused. Timers that keep the connection to the server alive keep running.
   Part 2 (the frame rate) is js/battery.js. */
window.PWR_PHONE=(()=>{try{return matchMedia('(pointer:coarse)').matches;}catch(e){return false;}})();
// (v2.3.125) Settings > Battery saver can turn this off (SETS.battery===false); settings.js loads later, so read it here
window.PWR_DPR=window.PWR_PHONE&&(()=>{try{return JSON.parse(localStorage.getItem('embervale.settings')||'{}').battery!==false;}catch(e){return true;}})()?1.5:2;
(function(){const si=window.setInterval,KEEP=/SOCK|NET\b|NET\.|sock|ping|schedMusic|ncTick|api\(|save\(|fetch|updCheck|VC\./;
  window.setInterval=function(fn,ms,...a){
    if(typeof fn==='function'&&(+ms||0)<2000){let src='';try{src=fn.name+' '+Function.prototype.toString.call(fn);}catch(e){}
      if(!KEEP.test(src)){const f=fn;fn=function(){if(document.hidden)return;return f.apply(this,arguments);};}}
    return si.call(window,fn,ms,...a);};})();

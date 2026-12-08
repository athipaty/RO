"use strict";
/* ================= Stage 7: settings window =================
   Sound (music and effects, each with a volume), display (interface size, weather and seasonal effects,
   performance mode for slower phones) and the list of keys. Everything is kept in this browser. */
const SET_KEY='embervale.settings';
let SETS=(()=>{try{return Object.assign({ui:'m',lite:false},JSON.parse(localStorage.getItem(SET_KEY)||'{}'));}catch(e){return {ui:'m',lite:false};}})();
function saveSets(){try{localStorage.setItem(SET_KEY,JSON.stringify(SETS));}catch(e){}}
function applySets(){document.body.classList.remove('ui-s','ui-m','ui-l');document.body.classList.add('ui-'+(['s','m','l'].includes(SETS.ui)?SETS.ui:'m'));
  const lite=!!SETS.lite;if(window.LITE!==lite){window.LITE=lite;if(typeof resize==='function')resize();}}
applySets();

const pct=v=>Math.round(v*100);
const toggle=(act,on,label)=>`<button class="tgl${on?' on':''}" role="switch" aria-checked="${on}" data-act="${act}" aria-label="${label}"><i></i></button>`;
const seg=(act,cur,opts)=>`<div class="seg" role="radiogroup">${opts.map(([v,l])=>`<button class="${cur===v?'on':''}" role="radio" aria-checked="${cur===v}" data-act="${act}" data-arg="${v}">${l}</button>`).join('')}</div>`;
PANELS.settings=()=>{let h=`<h2>Settings</h2><div class="sub">Saved in this browser.</div>`;
  h+=`<h3>Sound</h3><div class="setlist">`+
    `<div class="setrow"><div class="grow"><div class="nm">Music</div></div><input type="range" min="0" max="100" value="${pct(AU.mv)}" data-set="mv" aria-label="Music volume" ${AU.music?'':'disabled'}><span class="val">${pct(AU.mv)}%</span>${toggle('setmusic',AU.music,'Music on or off')}</div>`+
    `<div class="setrow"><div class="grow"><div class="nm">Sound effects</div></div><input type="range" min="0" max="100" value="${pct(AU.sv)}" data-set="sv" aria-label="Sound effects volume" ${AU.sfx?'':'disabled'}><span class="val">${pct(AU.sv)}%</span>${toggle('setsfx',AU.sfx,'Sound effects on or off')}</div></div>`;
  h+=`<h3>Display</h3><div class="setlist">`+
    `<div class="setrow"><div class="grow"><div class="nm">Interface size</div><div class="ds">Boxes, buttons and windows</div></div>${seg('setui',SETS.ui,[['s','Small'],['m','Normal'],['l','Large']])}</div>`+
    `<div class="setrow"><div class="grow"><div class="nm">Weather and seasons</div><div class="ds">Rain, snow, fog, embers, festival lanterns</div></div>${toggle('weathert',typeof skyOn==='undefined'||skyOn,'Weather effects on or off')}</div>`+
    `<div class="setrow"><div class="grow"><div class="nm">Language</div><div class="ds">ภาษา · the game reloads to switch</div></div>${seg('setlang',typeof LANG!=='undefined'?LANG:'en',[['en','English'],['th','ไทย']])}</div>`+
    `<div class="setrow"><div class="grow"><div class="nm">Clear screen in battle</div><div class="ds">On phones the quick buttons and chat fade away while you fight and the map shrinks to its name (tap it to see the map); all come back when you stop</div></div>${toggle('setfightui',SETS.fightUi!==false,'Clear screen in battle on or off')}</div>`+
    `<div class="setrow"><div class="grow"><div class="nm">Monster card</div><div class="ds">The box with your target's name and HP in the middle (monsters also show HP over their heads)</div></div>${toggle('settarget',targetBoxOn(),'Monster card on or off')}</div>`+
    `<div class="setrow"><div class="grow"><div class="nm">Auto-hunt collects drops</div><div class="ds">Off: only equipment, sigils and boss drops are collected; materials, tonics and gold are left (also the Loot button)</div></div>${toggle('setautoloot',!P||P.autoLoot!==false,'Auto-hunt collects drops on or off')}</div>`+
    `<div class="setrow"><div class="grow"><div class="nm">Performance mode</div><div class="ds">Draws at lower resolution: smoother on slower phones. Switches on by itself if the game runs slowly</div></div>${toggle('setlite',!!SETS.lite,'Performance mode on or off')}</div>`+
    (window.PWR_PHONE?`<div class="setrow"><div class="grow"><div class="nm">Battery saver</div><div class="ds">Up to 60 frames a second, 30 while nothing is going on, and a little lower resolution. Off: the full speed of your screen (uses more battery)</div></div>${toggle('setbattery',SETS.battery!==false,'Battery saver on or off')}</div>`:'')+
    `<div class="setrow"><div class="grow"><div class="nm">Lag meter</div><div class="ds">A small readout at the top: frames per second, ping, and how long since the server's last update. Use it to see whether lag comes from the phone or the connection</div></div>${toggle('setlag',!!SETS.lagMeter,'Lag meter on or off')}</div></div>`;
  if(!document.body.classList.contains('touchui'))h+=`<h3>Mouse</h3><div class="dv keylist">`+[['Click / tap','walk, attack, talk, pick up'],['Shift + click','attack in place'],['Right-click monster','monster info'],['Drag a window title','move the window'],['Esc','close · H help'],['⊞ beside the hotbar','extra rows: Alt+1–8 row 2, F1–F8 row 3']].map(([k,v])=>`<div><span>${k}</span><span>${v}</span></div>`).join('')+`</div>`;
  if(typeof keybindHtml==='function'&&!document.body.classList.contains('touchui'))h+=keybindHtml(); // (v1.66.3) no mouse or keys on a phone
  h+=`<div class="tbtns" style="justify-content:flex-start;margin-top:12px"><button class="btn small" data-act="sethelp">Open help</button><button class="btn small" data-act="setswitch">Switch character</button></div>`;
  return h;};
PANEL_ACTS.setmusic=()=>{audioInit();setAudio(!AU.music,AU.sfx);refreshPanel();};
PANEL_ACTS.setsfx=()=>{audioInit();setAudio(AU.music,!AU.sfx);refreshPanel();};
PANEL_ACTS.setui=v=>{SETS.ui=v;saveSets();applySets();if(typeof renderParty==='function')renderParty();refreshPanel();};
PANEL_ACTS.setlang=l=>{if((l==='th'||l==='en')&&l!==LANG)setLang(l);};
PANEL_ACTS.setfightui=()=>{SETS.fightUi=SETS.fightUi===false;saveSets();refreshPanel();};
// (v2.3.147) the monster card is on by default on a computer (lots of room), off on a phone, until the player chooses
function targetBoxOn(){return SETS.targetBox===true||(SETS.targetBox===undefined&&!document.body.classList.contains('touchui'));}
PANEL_ACTS.settarget=()=>{SETS.targetBox=!targetBoxOn();saveSets();refreshPanel();};
PANEL_ACTS.setautoloot=()=>{if(P)setAutoLoot(P.autoLoot===false,true);};
PANEL_ACTS.setlag=()=>{SETS.lagMeter=!SETS.lagMeter;saveSets();if(typeof lagMeterTick==='function')lagMeterTick();refreshPanel();};
PANEL_ACTS.setbattery=()=>{SETS.battery=SETS.battery===false;saveSets();if(typeof pwrApply==='function')pwrApply();refreshPanel();};
PANEL_ACTS.setlite=()=>{SETS.lite=!SETS.lite;saveSets();applySets();refreshPanel();};
PANEL_ACTS.sethelp=()=>openPanel('help');
PANEL_ACTS.setswitch=()=>{if(typeof switchCharacter==='function')switchCharacter();};
/* Exit in the Menu: saves and goes back to the start screen, where you can log in, log out or pick another character */
(()=>{const b=document.getElementById('mExit');if(!b)return;b.addEventListener('click',ev=>{ev.stopPropagation();const d=document.getElementById('dock');if(d)d.classList.remove('open');
  if(typeof sfx==='function')sfx('click');if(typeof addLog==='function'&&running)addLog('Saving… back to the start screen.','l-sys');if(typeof switchCharacter==='function')switchCharacter();});})();
if(typeof TH!=='undefined')Object.assign(TH,{'Exit':'ออก','Save and go back to the start screen (log in, log out or switch character)':'บันทึกแล้วกลับไปหน้าเริ่มต้น (เข้าสู่ระบบ ออกจากระบบ หรือเปลี่ยนตัวละคร)','Saving… back to the start screen.':'กำลังบันทึก… กลับไปหน้าเริ่มต้น'});
// volume sliders change as you drag (no window rebuild, so the slider keeps the pointer)
panel.addEventListener('input',ev=>{const k=ev.target.dataset&&ev.target.dataset.set;if(!k)return;const v=clamp(+ev.target.value/100,0,1);
  AU[k]=v;saveAudio();applyVolumes();const val=ev.target.parentElement.querySelector('.val');if(val)val.textContent=pct(v)+'%';});
panel.addEventListener('change',ev=>{if(ev.target.dataset&&ev.target.dataset.set==='sv')sfx('coin');});

/* ================= (v2.3.622) an easier first-job trial =================
   Players found Corvin's trial too hard: the trial monsters (Bone Archer, Dust Wraith, Cactoid, Ember Imp) are tough for
   a fresh Job Lv 40 first job, and 25 kills plus 10 drops was a long grind. Owner request: make it easier.
   - fewer kills and drops: 15 kills, 8 drops (Ember Imp cores: 6)
   - Corvin's Blessing: while you are on the trial, you hit your trial monster 50% harder and it hits you 40% softer.
     Only against that one monster and only for you, so the monster stays the same for everyone else. */
const TRIAL_EASE={dmg:1.5,taken:.6};
for(const k in TRIALS)Object.assign(TRIALS[k],{need:15,items:k==='cleric'?6:8}); // all six first jobs (Shade and Forgehand too)
// the monster your trial asks for, or null when you are not on a trial
function trialEaseMob(){if(typeof P==='undefined'||!P||!P.trial||typeof TRIALS==='undefined')return null;
  const T=TRIALS[typeof baseOf==='function'?baseOf(P.cls):P.cls];return T?T.mob:null;}
(function(){
  const _hm=hurtMob;
  hurtMob=function(m,dmg,crit,kind){const id=trialEaseMob();
    if(id&&m&&m.d&&m.d.id===id&&dmg>0)dmg=Math.max(1,Math.round(dmg*TRIAL_EASE.dmg));
    return _hm.call(this,m,dmg,crit,kind);};
  const _hp=hurtPlayer;
  hurtPlayer=function(dmg,src){const id=trialEaseMob();
    if(id&&MOBS[id]&&src===MOBS[id].name&&dmg>0)dmg=Math.max(1,Math.round(dmg*TRIAL_EASE.taken));
    return _hp.call(this,dmg,src);};
  // say so on the trial card
  const _tr=trialRowHtml;
  trialRowHtml=function(name,T,killed,gold,btn){let h=_tr(name,T,killed,gold,btn);
    if(T&&T===TRIALS[typeof baseOf==='function'?baseOf(P.cls):P.cls]){const th=typeof LANG!=='undefined'&&LANG==='th',mn=MOBS[T.mob]?MOBS[T.mob].name:'';
      const note=th?`✨ พรของคอร์วิน: ระหว่างบททดสอบ คุณตี ${mn} แรงขึ้น 50% และโดนมันตีเบาลง 40%`:`✨ Corvin's Blessing: during the trial you hit ${mn} 50% harder and take 40% less from it.`;
      h=h.replace(/<\/div>(<button[^>]*>[^<]*<\/button>)?<\/div>$/,m=>`<div class="ds trease">${esc(note)}</div>`+m);}
    return h;};
})();
(function(){const st=document.createElement('style');st.textContent='.trease{color:#ffd77a;margin-top:3px}';document.head.appendChild(st);})();

/* ---- (v2.3.623) the Novice job stories too (owner: "the job change monster inside the quest is difficult") ----
   The first-job stories at Job Lv 10 send a Novice to fight (Turnip Sprites for the Warden, Ridge Rams for the Ranger),
   and a fresh Novice found that hard. Fewer kills (4 Turnip Sprites, 3 Ridge Rams), and while a Novice has a job story
   in progress, Corvin's Blessing works on every normal monster in Windwhistle Heights and Willowmere Farms (where the
   stories take place): you hit them 50% harder and they hit you 40% softer. Bosses are unchanged. */
for(const id in QUESTS){const q=QUESTS[id];if(!q||!q.job||!q.obj)continue;for(const o of q.obj){if(o.kill==='turnipsprite'&&o.n>4)o.n=4;if(o.kill==='ridgeram'&&o.n>3)o.n=3;}}
function storyEaseOn(m){if(typeof P==='undefined'||!P||P.cls!=='novice'||typeof QS!=='function')return false;
  if(typeof zoneId==='undefined'||(zoneId!=='heights'&&zoneId!=='farms'))return false;if(m&&m.d&&(m.d.boss||m.d.mini))return false;
  const s=QS();for(const id in s.active){const q=QUESTS[id];if(q&&q.job)return true;}return false;}
(function(){
  const _hm=hurtMob;
  hurtMob=function(m,dmg,crit,kind){if(dmg>0&&storyEaseOn(m))dmg=Math.max(1,Math.round(dmg*TRIAL_EASE.dmg));return _hm.call(this,m,dmg,crit,kind);};
  const _hp=hurtPlayer;
  hurtPlayer=function(dmg,src){if(dmg>0&&storyEaseOn(null)&&MOBS&&Object.values(MOBS).some(d=>d.name===src&&!d.boss&&!d.mini))dmg=Math.max(1,Math.round(dmg*TRIAL_EASE.taken));return _hp.call(this,dmg,src);};
})();

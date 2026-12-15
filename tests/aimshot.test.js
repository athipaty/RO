// v2.3.68 (user request, "player skill" like ROV): Ranger line shots aim by dragging the skill button. The arrow flies
// along the line and hits the first foe in its path (Piercing Shot: everyone), so a bad aim misses; a quick tap still
// locks on; dragging back onto the button cancels; in player fights area skills show a warning circle before landing.
const pptr = require('puppeteer-core');
const { BROWSER, wait } = require('./helpers');
const GAME = process.env.GAME_URL || ('file://' + require('path').resolve(__dirname, '../index.html').split(String.fromCharCode(92)).join('/'));
module.exports = async t => {
  const browser = await pptr.launch({ executablePath: BROWSER, headless: true });
  try {
    const page = await browser.newPage(); const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.setViewport({ width: 844, height: 390, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await page.goto(GAME + '?room=as' + Date.now() + '&server=http://127.0.0.1:9');
    await page.evaluate(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Archer'; document.getElementById('newBtn').click(); }); await wait(2500);
    const cdp = await page.target().createCDPSession();
    const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y, id]) => ({ x, y, id, radiusX: 4, radiusY: 4, force: 1 })) });
    const slot = await page.evaluate(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done';
      enterZone('meadow'); await sleep(500); P.cls = 'sharpshooter'; P.skills = { twinshot: 5, piercingshot: 5, arrowrain: 5 }; S = computeStats();
      for (const k of ['twinshot', 'piercingshot', 'arrowrain']) SKILLS[k].sp = () => 0;
      // two monsters in a row to the right of the hero, the rest far away; none move or fight back
      const ms = mobs.filter(m => !m.dead); for (const m of ms) { m.d = { ...m.d, atk: 0, aggro: false, spd: 0, hp: 1e7, flee: 0, def: 0 }; m.hp = m.maxhp = 1e7; m.x = P.x + 2000; m.y = P.y + 2000; }
      window.__A = ms[0]; window.__B = ms[1]; P.target = null;
      // the line a drag to the right points along on screen (the ground is drawn at an angle)
      window.__place = () => { const b0 = getBar()[0], sk = SKILLS[b0 && b0.s] || SKILLS.twinshot, hs = proj(P.x, P.y), w = unproj(hs.x + sk.range * 1.1, hs.y), // where a full drag to the right aims (js/dragaim.js daAimFrom)
        dx = w.x - P.x, dy = w.y - P.y, d = Math.hypot(dx, dy); const ux = dx / d, uy = dy / d; __A.x = P.x + ux * 120; __A.y = P.y + uy * 120; __B.x = P.x + ux * 190; __B.y = P.y + uy * 190; __A.hp = __B.hp = 1e7; for (const m of [__A, __B]) { m.state = 'idle'; m.path = []; m.sx = m.x; m.sy = m.y; m.tx = null; m.wT = 99; } }; // home = where the test puts it, so it never runs back to heal
      __place(); const b = getBar(); b[0] = { s: 'twinshot' }; b[1] = { s: 'piercingshot' }; P.bar = b; document.getElementById('hotbar')._sig = null; rebuildHotbar(); await sleep(300);
      const sl = [...document.querySelectorAll('#hotbar .slot')].slice(0, 2).map(e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
      return sl; });
    const drag = async ([x, y], dx, dy) => { await page.evaluate(() => { P.path = []; P.target = null; P.queued = null; });
      for (let i = 0; i < 30 && await page.evaluate(() => shots.length > 0 || P.meleeHit); i++) await wait(100); // no normal attack still in the air
      await page.evaluate(() => __place()); await touch('touchStart', [[x, y, 1]]); await wait(60);
      for (let i = 1; i <= 5; i++) { await touch('touchMove', [[x + dx * i / 5, y + dy * i / 5, 1]]); await wait(40); } await wait(80); await touch('touchEnd', [[x + dx, y + dy, 1]]); await wait(300);
      for (let i = 0; i < 40 && await page.evaluate(() => LSHOTS.length > 0 || !!P.casting); i++) await wait(100); await wait(300); }; // until the arrow has finished flying
    const st = () => page.evaluate(() => { const r = { a: 1e7 - __A.hp, b: 1e7 - __B.hp }; P.cd = {}; P.target = null; P.queued = null; __place(); return r; });

    // 1. aimed right at the monsters: the first one is hit, the one behind it is not
    await drag(slot[0], 70, 0);
    const right = await st();
    t.ok(right.a > 0 && right.b === 0, `Twin Shot dragged toward the monsters hits the first in line only (${right.a} / ${right.b})`);
    // 2. aimed the other way: a miss
    await drag(slot[0], -70, 0); const wrong = await st();
    t.ok(wrong.a === 0 && wrong.b === 0, `aimed the wrong way it misses (${wrong.a} / ${wrong.b})`);
    // 3. Piercing Shot goes through both
    await drag(slot[1], 70, 0); const pierce = await st();
    t.ok(pierce.a > 0 && pierce.b > 0, `Piercing Shot goes through everyone in the line (${pierce.a} / ${pierce.b})`);
    // 4. drag out and back onto the button: cancelled, nothing cast
    // (v2.3.424) a skill now ends with a short planted act (js/skillact.js), so the hero's normal attack on the monster the
    // last shot hit can land a moment later: let it go and start this check from a clean count
    await page.evaluate(() => { P.target = null; P.queued = null; P.path = []; }); for (let i = 0; i < 20 && await page.evaluate(() => !!P.meleeHit || shots.length > 0); i++) await wait(100); await wait(200); await st();
    { const [x, y] = slot[0]; await touch('touchStart', [[x, y, 1]]); await wait(60); for (const dx of [30, 60, 30, 5, 0]) { await touch('touchMove', [[x + dx, y, 1]]); await wait(50); }
      const red = await page.evaluate(() => document.getElementById('daStick').classList.contains('cancel')); await touch('touchEnd', [[x, y, 1]]); await wait(700);
      const c = await st(); const cd = await page.evaluate(() => !!AIM);
      t.ok(red && c.a === 0 && c.b === 0 && !cd, `dragging back onto the button cancels: the stick turns red and nothing is cast (${c.a})`); }
    // 5. a quick tap still locks on (with a target selected)
    const tap = await page.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); __place(); __A.y = P.y + 60; __A.x = P.x + 40; P.target = __A; P.cd = {}; useSkill('twinshot'); await w(800); const d = 1e7 - __A.hp; P.target = null; __place(); return d; });
    t.ok(tap > 0, `a quick tap still locks onto the target, even off the line (${tap})`);
    // 6. PvP warning circle: an area skill in a player fight waits, shows a circle to others, then lands
    const warn = await page.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); const was = BRW.in; BRW.in = true;
      __place(); const hp0 = __A.hp; SKILLS.arrowrain.run(5, __A.x, __A.y); const pending = AW.length === 1 && __A.hp === hp0; const out = awOut();
      const o = {}; awIn(o, out); await w(650); const landed = __A.hp < hp0 && AW.length === 0; BRW.in = was;
      // outside player fights it lands at once
      __A.hp = 1e7; SKILLS.arrowrain.run(5, __A.x, __A.y); const now0 = __A.hp < 1e7 && AW.length === 0;
      return { pending, sent: Array.isArray(out.aw) && out.aw.length === 1, read: Array.isArray(o.awl) && o.awl.length === 1 && o.awl[0].r >= 100, landed, now0 }; });
    t.ok(warn.pending && warn.sent && warn.read && warn.landed, 'in a player fight an area skill shows a warning circle (sent to the others) and lands a moment later ' + JSON.stringify(warn));
    t.ok(warn.now0, 'against monsters outside player fights it lands at once, as before');
    // 7. (v2.3.69) the Arcanist family's bolts: an aimed Ember Bolt hits the first in line, a wrong aim misses
    await page.evaluate(() => { P.cls = 'arcanist'; P.skills = { emberbolt: 5, thunderlance: 5 }; S = computeStats(); SKILLS.emberbolt.sp = () => 0; const b = getBar(); b[0] = { s: 'emberbolt' }; b[1] = null; P.bar = b; document.getElementById('hotbar')._sig = null; rebuildHotbar(); });
    await wait(300); await drag(slot[0], 70, 0); const bolt = await st(); await drag(slot[0], -70, 0); const boltMiss = await st();
    t.ok(bolt.a > 0 && bolt.b === 0 && boltMiss.a === 0 && boltMiss.b === 0, `an aimed Ember Bolt hits the first in line and misses when aimed away (${bolt.a} / ${bolt.b}, ${boltMiss.a})`);
    const orbs = await page.evaluate(() => ['emberbolt', 'glaciallance', 'chainlightning', 'shadowlance', 'frailty', 'stasis', 'thunderlance', 'lifedrain'].filter(k => aimLine(k)).length);
    t.ok(orbs === 8, `all 8 Arcanist-family bolts can be aimed (${orbs})`);
    // 8. (v2.3.70) Shield Charge dashes along the line: the hero moves and the first foe met is hit; aimed away, the hero moves and hits nothing
    await page.evaluate(() => { P.cls = 'bulwark'; P.skills = { shieldcharge: 5 }; S = computeStats(); SKILLS.shieldcharge.sp = () => 0; const b = getBar(); b[0] = { s: 'shieldcharge' }; P.bar = b; document.getElementById('hotbar')._sig = null; rebuildHotbar(); window.__p0 = { x: P.x, y: P.y }; });
    await wait(300); await drag(slot[0], 70, 0);
    const dash = await page.evaluate(() => ({ moved: Math.round(Math.hypot(P.x - __p0.x, P.y - __p0.y)), a: 1e7 - __A.hp, b: 1e7 - __B.hp })); await st();
    t.ok(dash.moved > 40 && dash.a > 0 && dash.b === 0, `Shield Charge dragged toward a monster charges into it and hits only the first (moved ${dash.moved}px, ${dash.a} / ${dash.b})`);
    await page.evaluate(() => { P.x = __p0.x; P.y = __p0.y; __place(); window.__p1 = { x: P.x, y: P.y }; });
    await drag(slot[0], -70, 0);
    const dashMiss = await page.evaluate(() => ({ moved: Math.round(Math.hypot(P.x - __p1.x, P.y - __p1.y)), a: 1e7 - __A.hp, b: 1e7 - __B.hp })); await page.evaluate(() => { P.x = __p0.x; P.y = __p0.y; }); await st();
    t.ok(dashMiss.moved > 40 && dashMiss.a === 0 && dashMiss.b === 0, `aimed away it charges into empty ground (moved ${dashMiss.moved}px, ${dashMiss.a})`);
    // 9. (v2.3.72) Ember Wave aims as a fan: what is in front is hit three times, what is behind is not
    await page.evaluate(() => { P.cls = 'runesmith'; P.skills = { emberwave: 5 }; S = computeStats(); SKILLS.emberwave.sp = () => 0; const b = getBar(); b[0] = { s: 'emberwave' }; P.bar = b; document.getElementById('hotbar')._sig = null; rebuildHotbar(); });
    await wait(300);
    const fanPlace = () => page.evaluate(() => { if (!window.__p00) { window.__p00 = __place; __place = () => { __p00(); __B.x = P.x - (__A.x - P.x); __B.y = P.y - (__A.y - P.y); __B.sx = __B.x; __B.sy = __B.y; }; } __place(); window.__hitsA = 0; const dp = dealPhys; if (!window.__dpw) { window.__dpw = 1; dealPhys = function (t) { if (t === __A) __hitsA++; return dp.apply(this, arguments); }; } });
    await fanPlace(); await drag(slot[0], 70, 0); await wait(1300);
    const fan = await page.evaluate(() => ({ a: 1e7 - __A.hp, b: 1e7 - __B.hp, n: __hitsA, cone: AIM_CONE.has('emberwave') })); await st();
    t.ok(fan.cone && fan.a > 0 && fan.n === 3 && fan.b === 0, `Ember Wave dragged forward rolls out in a fan: the monster in front is hit 3 times, the one behind is not (${fan.n} hits, ${fan.a} / ${fan.b})`);
    // 10. Settings: Skill aim = Tap only turns drag-aiming off (a drag casts nothing); back to Drag turns it on
    const setRow = await page.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); openPanel('settings'); await w(200); const b = document.getElementById('aimModeBtn'); const before = b && b.textContent; b.click(); await w(200); const after = document.getElementById('aimModeBtn').textContent; closePanel && closePanel(); return { before, after, tap: aimTapOnly() }; });
    t.ok(setRow.before === 'Drag' && setRow.after === 'Tap only' && setRow.tap, `Settings has a Skill aim switch: Drag / Tap only (${setRow.before} -> ${setRow.after})`);
    await page.evaluate(() => { P.cd = {}; }); await fanPlace(); await drag(slot[0], 70, 0); await wait(1300);
    const off = await page.evaluate(() => ({ a: 1e7 - __A.hp, aim: !!AIM })); await st();
    await page.evaluate(() => { localStorage.setItem('em_aimmode', 'drag'); __place = __p00; });
    t.ok(off.a === 0 && !off.aim, `with Tap only a drag does not aim or cast (${off.a})`);
    const smite = await page.evaluate(() => aimLine('smite') && AIM_ORB.has('smite'));
    t.ok(smite, 'Smite (Cleric) aims like the mage bolts');
    const desc = await page.evaluate(() => [SKILLS.twinshot.desc(5), SKILLS.piercingshot.desc(5), SKILLS.emberbolt.desc(5), SKILLS.shieldcharge.desc(5)]);
    t.ok(/Drag the button to aim a line/.test(desc[0]) && /goes through everyone/.test(desc[1]) && /the spell hits the first foe/.test(desc[2]) && /you charge along the line/.test(desc[3]), 'the skill descriptions say how to aim');
    t.ok(errors.length === 0, 'no script errors' + errors.map(e => ': ' + e).join(''));
  } finally { await browser.close(); }
};

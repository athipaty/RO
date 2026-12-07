// Google Play kit (v2.2.0): makes the store pictures from the current game and store/icon.svg.
//   node store_assets.js icons     store/icon-512.png (Play icon), img/icon-maskable-192/512.png (Android home screen), img/icon-192/512.png (rounded)
//   node store_assets.js feature   store/feature-graphic.png (1024 x 500)
//   node store_assets.js shots     store/screens/en/*.png and store/screens/th/*.png (1080 x 1920, with captions)
//   node store_assets.js           all of them
// Screenshots are staged in a local game with made-up players (like landing_shots.js), then framed with a caption.
const pptr = require('puppeteer-core');
const fs = require('fs'), path = require('path'), url = require('url');
const { player, newRoom, wait, BROWSER } = require('./helpers');
const ROOT = path.join(__dirname, '..'), STORE = path.join(ROOT, 'store');
const what = process.argv[2] || 'all';

async function page(w, h) { const b = await pptr.launch({ executablePath: BROWSER, headless: true }); const p = await b.newPage();
  await p.setViewport({ width: w, height: h, deviceScaleFactor: 1 }); return { b, p }; }

async function icons() {
  const svg = fs.readFileSync(path.join(STORE, 'icon.svg'), 'utf8');
  const { b, p } = await page(512, 512);
  for (const [file, size] of [[path.join(STORE, 'icon-512.png'), 512], [path.join(ROOT, 'img', 'icon-maskable-512.png'), 512], [path.join(ROOT, 'img', 'icon-maskable-192.png'), 192]]) {
    await p.setViewport({ width: size, height: size });
    await p.setContent(`<html><body style="margin:0;background:#000">${svg.replace('width="512" height="512"', `width="${size}" height="${size}"`)}</body></html>`);
    await p.screenshot({ path: file, clip: { x: 0, y: 0, width: size, height: size } }); console.log('wrote', path.relative(ROOT, file));
  }
  // browser tab and iPhone/desktop icons: the same picture with rounded corners and see-through edges
  for (const [file, size] of [[path.join(ROOT, 'img', 'icon-512.png'), 512], [path.join(ROOT, 'img', 'icon-192.png'), 192]]) {
    await p.setViewport({ width: size, height: size });
    await p.setContent(`<html><body style="margin:0;background:transparent"><div style="width:${size}px;height:${size}px;border-radius:${Math.round(size * .22)}px;overflow:hidden;line-height:0">${svg.replace('width="512" height="512"', `width="${size}" height="${size}"`)}</div></body></html>`);
    await p.screenshot({ path: file, omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } }); console.log('wrote', path.relative(ROOT, file));
  }
  await b.close();
}

const FONT = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Grenze+Gotisch:wght@700&family=Alegreya+Sans:wght@700;800&family=Noto+Sans+Thai:wght@700;800&display=swap">';

async function feature() {
  const hero = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(ROOT, 'img', 'landing', 'hero.jpg')).toString('base64');
  const icon = 'data:image/svg+xml;base64,' + Buffer.from(fs.readFileSync(path.join(STORE, 'icon.svg'))).toString('base64');
  const { b, p } = await page(1024, 500);
  await p.setContent(`<html><head>${FONT}<style>
    body{margin:0;width:1024px;height:500px;overflow:hidden;background:#0b0e14 url(${hero}) 190px 46%/1120px auto no-repeat;font-family:'Alegreya Sans',sans-serif}
    .fade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(9,11,17,1) 0%,rgba(9,11,17,1) 19%,rgba(9,11,17,.86) 36%,rgba(9,11,17,.2) 58%,rgba(9,11,17,0) 72%)}
    .t{position:absolute;left:56px;top:50%;transform:translateY(-50%);color:#fff}
    .t img{width:92px;height:92px;border-radius:22px;box-shadow:0 8px 28px rgba(255,120,50,.35)}
    h1{font:700 92px/1 'Grenze Gotisch',serif;margin:18px 0 8px;color:#ffd27a;text-shadow:0 4px 18px rgba(255,110,40,.45);letter-spacing:.01em}
    p{font-size:30px;font-weight:800;margin:0;color:#f1e7d6;text-shadow:0 2px 8px #000}</style></head>
    <body><div class="fade"></div><div class="t"><img src="${icon}"><h1>Sigilheart</h1><p>Hunt, party up and rule the keep</p></div></body></html>`, { waitUntil: 'networkidle0' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(STORE, 'feature-graphic.png') }); console.log('wrote store/feature-graphic.png');
  await b.close();
}

// ---- screenshots: each scene is staged in the game, shot at 360 x 640 (x3 = 1080 x 1920 raw), then framed with a caption
const CAPS = [
  ['1-hunt', 'Hunt with friends', 'ล่ามอนสเตอร์กับเพื่อน', 'Party up and fight together', 'รวมปาร์ตี้ออกผจญภัย'],
  ['2-town', 'A town full of players', 'เมืองที่มีผู้เล่นมากมาย', 'Chat, trade and make friends', 'แชท เทรด และหาเพื่อนใหม่'],
  ['3-jobs', 'Choose your path', 'เลือกเส้นทางของคุณ', '6 first jobs, 34 advanced callings', '6 อาชีพแรก 34 อาชีพขั้นสูง'],
  ['4-keep', 'Guild wars every night', 'สงครามกิลด์ทุกคืน', 'Take Emberkeep with your guild', 'ยึด Emberkeep กับกิลด์ของคุณ'],
  ['5-arena', 'Ranked arena', 'อารีน่าจัดอันดับ', 'Prove your build against players', 'พิสูจน์ฝีมือกับผู้เล่นจริง'],
  ['6-boss', 'Bosses worth the fight', 'บอสที่คุ้มค่าแก่การสู้', '45+ maps, 200+ monsters, 39 bosses', 'กว่า 45 แผนที่ 200+ มอนสเตอร์ 39 บอส'],
];

async function shots() {
  const RAW = path.join(STORE, 'screens', 'raw'); fs.mkdirSync(RAW, { recursive: true });
  const g = await player('Aria', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await g.page.setViewport({ width: 360, height: 640, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
    await g.page.reload(); await wait(1200);
    await g.ev(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Aria'; document.getElementById('newBtn').click(); });
    await wait(1500);
    await g.ev(() => {
      window.addP = (name, cls, dx, dy, o = {}) => ingest({ peer: 'p_' + name, presence: { v: 1, n: name, c: cls, z: zoneId, x: P.x + dx, y: P.y + dy, ts: Date.now(), lv: o.lv || 60,
        lk: lookCode(o.look || lookFor(name)), f: o.f || 1, w: o.w || null, hp: 100, sp: 145, st: o.sit ? 1 : 0, mv: 0, ch: o.say ? [{ i: 1, s: o.say, t: Date.now() }] : [] } });
      { const st = document.createElement('style'); st.textContent = '#tutCard,#giftPill,#backPill,#zoneCard,#lvCard,#achToast,.achToast,#regionCard,.regcard,#lagMeter,#onlineBadge,#gwBar{display:none!important}'; document.head.appendChild(st); }
      window.heal = lv => { P.lv = lv; P.jl = Math.min(50, lv); S = computeStats(); P.hp = S.maxhp; P.sp = S.maxsp; };
      window.clean = () => { for (const k of [...NET.others.keys()]) NET.others.delete(k); try { closePanel(); } catch (e) {} document.querySelectorAll('#tutCard,#giftPill,#lvCard,#regionCard,.regcard,#lvBurst,#rareDrop').forEach(e => e.remove()); P.tut = 'done'; };
      skyOn = false; gameHour = () => 12; weatherNow = () => 'clear'; // bright midday, clear skies
      try { localStorage.setItem('embervale.dodgeHint', '9'); } catch (e) {} if (window.DG) DG.hint = 1;
      { const st = document.createElement('style'); st.textContent = '#online,#netBar{visibility:hidden!important}'; document.head.appendChild(st); }
      // a full hotbar: every active skill of the calling, learned, then the tonics
      window.fillBar = () => { const sk = CLASSES[P.cls].skills.filter(id => SKILLS[id] && SKILLS[id].kind !== 'passive'); for (const id of sk) P.skills[id] = Math.max(P.skills[id] || 0, 5);
        P.bar = [...sk.slice(0, 6).map(s => ({ s })), { i: 'red' }, { i: 'blue' }]; if (typeof rebuildHotbar === 'function') rebuildHotbar(); };
      window.go = async (z, cls, w, lv) => { clean(); P.cls = cls; P.eq.weapon = { id: w, s: [], r: 0 }; enterZone(z); await new Promise(r => setTimeout(r, 4500)); clean(); heal(lv); fillBar(); const lg = document.getElementById('log'); if (lg) lg.innerHTML = ''; };
    });
    const snap = async name => { await wait(900); await g.page.screenshot({ path: path.join(RAW, name + '.png') }); console.log('raw', name); };

    // 1. a party fight in the woods
    await g.ev(async () => { await go('meadow', 'warden', 'sword', 32); SETS.goal = false;
      P.x = Z.spawn.x + 470; P.y = Z.spawn.y + 150; for (const o of mobs) if (Math.hypot(o.x - P.x, o.y - P.y) < 220) o.x += 600;
      const m = mobs.find(x => !x.dead && x.d.id === 'sproutling') || mobs.find(x => !x.dead); m.x = P.x + 44; m.y = P.y - 4; m.hp = m.d.hp = 99999; m.state = 'idle'; P.face = 1;
      addP('Lyra', 'stormcaller', 10, 85, { w: 'wand' }); addP('Bram', 'templar', 70, -80, { w: 'mace', f: -1 }); addP('Tamsin', 'falconer', -85, 45, { w: 'bow' }); await new Promise(r => setTimeout(r, 2500)); m.x = P.x + 95; m.y = P.y + 10;
      P.target = m; S.atk = 900; dealPhys(m, 3, { critPlus: 100, sure: true }); P.swingT = now; P.swingDur = .3; });
    await wait(150); await g.page.screenshot({ path: path.join(RAW, '1-hunt.png') }); console.log('raw 1-hunt');

    // 2. the town with friends chatting
    await g.ev(async () => { await go('town', 'venomancer', 'dagger', 55);
      const n = getZone('town').npcs.find(x => /Hollis/.test(x.name)) || getZone('town').npcs[0]; P.x = n.x + 140; P.y = n.y - 20;
      addP('Mira', 'oracle', -80, -20, { say: 'Anyone up for the Crypt?', w: 'wand' }); addP('Bram', 'templar', 60, -90, { say: 'Templar ready!', w: 'mace', f: -1 });
      addP('Kade', 'chronomancer', 90, 40, { say: 'Selling a Nightfang', w: 'wand', f: -1 }); addP('Lyra', 'phantom', -60, 90, { sit: 1, w: 'dagger' }); await new Promise(r => setTimeout(r, 1500)); });
    await snap('2-town');

    // 3. the job choice cards (Guildmaster Corvin's advanced callings)
    await g.ev(async () => { await go('town', 'warden', 'sword', 50); P.jl = 50;
      const tryOpen = ['jobpick', 'jobchoice', 'jobs']; let ok = false; for (const k of tryOpen) { try { if (PANELS[k]) { openPanel(k); ok = true; break; } } catch (e) {} }
      if (!ok) openPanel('skills'); });
    await snap('3-jobs');

    // 4. Emberkeep in a guild war
    await g.ev(async () => { await go('keep', 'bulwark', 'sword', 80);
      GW.war = gwWar({ on: 1, left: 511, holder: { id: 'g1', name: 'Ember Wardens', emblem: [1, 2, 0] }, capture: { id: 'g2', name: 'Tidecallers', pct: 62 }, contested: 1, top: [{ id: 'g1', name: 'Ember Wardens', pts: 214, emblem: [1, 2, 0] }, { id: 'g2', name: 'Tidecallers', pts: 160, emblem: [3, 4, 1] }] }); gwBar();
      const c = { x: Z.w * TILE / 2, y: Z.h * TILE / 2 }; P.x = c.x - 60; P.y = c.y + 20; P.face = 1;
      addP('Lyra', 'hexweaver', 50, -30, { w: 'wand', f: -1 }); addP('Sorrel', 'sharpshooter', 80, 40, { w: 'bow', f: -1 }); addP('Hale', 'ravager', 30, 70, { w: 'sword', f: -1 }); addP('Nyx', 'phantom', -30, -70, { w: 'dagger' }); await new Promise(r => setTimeout(r, 1500)); });
    await snap('4-keep');

    // 5. the arena
    await g.ev(async () => { GW.war = null; gwBar(); await go('arena', 'sharpshooter', 'bow', 90);
      const c = { x: Z.w * TILE / 2, y: Z.h * TILE / 2 }; P.x = c.x - 50; P.y = c.y; P.face = 1;
      addP('Corvin', 'runeguard', 60, 10, { w: 'sword', f: -1 }); addP('Mira', 'oracle', 30, 110, { w: 'wand', f: -1 }); addP('Vesk', 'venomancer', -80, 100, { w: 'dagger' });
      await new Promise(r => setTimeout(r, 1500)); const o = [...NET.others.values()].find(x => x.n === 'Corvin' || x.name === 'Corvin');
      P.target = null; P.bowT = now - .2; P.bowDur = .5; const cx = o ? o.x : P.x + 60, cy = o ? o.y : P.y + 10; floatT(cx, cy - 40, '2,418', '#ffd166', 22); floatT(cx - 10, cy - 70, 'Stunned!', '#ff8a7a', 16); });
    await wait(250); await g.page.screenshot({ path: path.join(RAW, '5-arena.png') }); console.log('raw 5-arena');

    // 6. a boss fight with a party
    await g.ev(async () => { await go('caldera', 'stormcaller', 'wand', 85);
      const boss = mobs.find(x => !x.dead && x.d.boss) || mobs.find(x => !x.dead && x.d.world) || mobs.filter(x => !x.dead).sort((a, b) => b.d.hp - a.d.hp)[0];
      P.x = boss.x - 120; P.y = boss.y + 60; for (const o of mobs) if (o !== boss && Math.hypot(o.x - P.x, o.y - P.y) < 260) o.x += 700; P.face = 1;
      addP('Bram', 'templar', 70, -50, { w: 'mace' }); addP('Tamsin', 'falconer', -40, 70, { w: 'bow' }); addP('Kade', 'nightblade', 150, 50, { w: 'dagger', f: -1 });
      await new Promise(r => setTimeout(r, 1500)); boss.hp = boss.d.hp * 0.43; P.target = boss; S.matk = 4000;
      window.__boss = boss.d.name; try { P.sp = 9999; useSkill(CLASSES[P.cls].skills.find(id => SKILLS[id] && SKILLS[id].kind !== 'passive' && SKILLS[id].kind !== 'ground' && SKILLS[id].kind !== 'buff')); } catch (e) {} });
    await wait(450); await g.page.screenshot({ path: path.join(RAW, '6-boss.png') }); console.log('raw 6-boss', await g.ev(() => window.__boss));
    if (g.page.errors.length) console.log('errors', g.page.errors);
  } finally { await g.close(); }

  // frame each raw shot with its caption, in English and Thai
  const { b, p } = await page(1080, 1920);
  for (const lang of ['en', 'th']) {
    const dir = path.join(STORE, 'screens', lang); fs.mkdirSync(dir, { recursive: true });
    for (const [file, en, th, en2, th2] of CAPS) {
      const raw = path.join(RAW, file + '.png'); if (!fs.existsSync(raw)) continue;
      const img = url.pathToFileURL(raw).href;
      const [t1, t2] = lang === 'th' ? [th, th2] : [en, en2];
      const html = `<html><head>${FONT}<style>
        body{margin:0;width:1080px;height:1920px;overflow:hidden;background:radial-gradient(120% 70% at 50% 0%,#2a2f45 0%,#121722 55%,#090b11 100%);font-family:'Alegreya Sans','Noto Sans Thai',sans-serif;color:#fff;text-align:center}
        h1{margin:96px 60px 10px;font-size:${lang === 'th' ? 80 : 86}px;line-height:1.1;font-weight:800;color:#ffd27a;text-shadow:0 4px 22px rgba(255,110,40,.45)}
        p{margin:0 60px;font-size:44px;font-weight:700;color:#e9e1d2}
        .ph{position:absolute;left:50%;bottom:-60px;transform:translateX(-50%);width:900px;height:1600px;border-radius:60px;overflow:hidden;border:10px solid #c9a24a;box-shadow:0 0 0 4px #4a3a18,0 30px 80px rgba(0,0,0,.6)}
        .ph img{width:100%;height:100%;object-fit:cover;object-position:top}</style></head>
        <body><h1>${t1}</h1><p>${t2}</p><div class="ph"><img src="${img}"></div></body></html>`;
      const tmp = path.join(RAW, '_frame.html'); fs.writeFileSync(tmp, html); await p.goto(url.pathToFileURL(tmp).href, { waitUntil: 'load', timeout: 90000 });
      await p.evaluate(() => document.fonts.ready);
      await p.screenshot({ path: path.join(dir, file + '.png') });
    }
    console.log('framed', lang);
  }
  await b.close();
}

(async () => {
  if (what === 'icons' || what === 'all') await icons();
  if (what === 'feature' || what === 'all') await feature();
  if (what === 'shots' || what === 'all') await shots();
})().catch(e => { console.error(e); process.exit(1); });

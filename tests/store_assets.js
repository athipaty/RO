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
  const hero = 'data:image/png;base64,' + fs.readFileSync(path.join(STORE, 'screens', 'raw', 'en', 'wide.png')).toString('base64'); // made by `shots`
  const icon = 'data:image/svg+xml;base64,' + Buffer.from(fs.readFileSync(path.join(STORE, 'icon.svg'))).toString('base64');
  const { b, p } = await page(1024, 500);
  await p.setContent(`<html><head>${FONT}<style>
    body{margin:0;width:1024px;height:500px;overflow:hidden;background:#0b0e14 url(${hero}) 0 0/1024px 500px no-repeat;font-family:'Alegreya Sans',sans-serif}
    .fade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(9,11,17,1) 0%,rgba(9,11,17,.96) 19%,rgba(9,11,17,.78) 36%,rgba(9,11,17,.12) 52%,rgba(9,11,17,0) 62%)}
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
  ['3-jobs', 'Choose your path', 'เลือกเส้นทางของคุณ', '30 jobs, each with its own style', '30 อาชีพ แต่ละสายมีสไตล์ของตัวเอง'],
  ['4-keep', 'Guild wars every night', 'สงครามกิลด์ทุกคืน', 'Take Emberkeep with your guild', 'ยึด Emberkeep กับกิลด์ของคุณ'],
  ['5-arena', 'Ranked arena', 'อารีน่าจัดอันดับ', 'Prove your build against players', 'พิสูจน์ฝีมือกับผู้เล่นจริง'],
  ['6-boss', 'Bosses worth the fight', 'บอสที่คุ้มค่าแก่การสู้', '45+ maps and 200+ monsters', 'กว่า 45 แผนที่ มอนสเตอร์กว่า 200 ชนิด'],
];

// (v2.3.748) staged again with today's outfits, in both languages; `shots en 6-boss` makes only that one
const LANGS = process.argv[3] ? [process.argv[3]] : ['en', 'th'], ONLY = process.argv[4];
async function stage(lang) {
  const RAW = path.join(STORE, 'screens', 'raw', lang); fs.mkdirSync(RAW, { recursive: true });
  const g = await player('Aria', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await g.page.evaluateOnNewDocument(l => { try { localStorage.setItem('embervale.lang', l); localStorage.setItem('embervale.dodgeHint', '9'); sessionStorage.setItem('sh.gate.pass', '1'); } catch (e) {} }, lang);
    await g.page.setViewport({ width: 360, height: 640, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
    await g.page.reload(); await wait(1500);
    await g.ev(() => { document.getElementById('nameIn').value = 'Aria'; document.getElementById('newBtn').click(); });
    await wait(2000);
    await g.ev(() => {
      window.__pbForce = false; SETS.goal = false; xmasNow = () => false; P.tut = 'done'; hurtPlayer = function () {}; skyOn = false; gameHour = () => 12; weatherNow = () => 'clear';
      const st = document.createElement('style'); st.textContent = '#tutCard,#giftPill,#backPill,#zoneCard,#lvCard,#achToast,.achToast,#regionCard,.regcard,#lagMeter,#onlineBadge,#gwBar,#online,#netBar,#goal,#goalPill,#combo,#updPill,#lvBurst,#rareDrop,#jobpin,#quick,#buffs,#guestNudge,#fullAsk,#leGift,#lePill,#leBtn,#emoteBtn,#hbEdit,#hbPage,#log,#logTabs,#logSay,#goalChip,#ultRing,body.bare>*:not(canvas):not(#game):not(#wrap):not(script){display:none!important}'; document.head.appendChild(st);
      window.pickW = cls => { const ws = CLASSES[cls].weapons || []; let best = null; for (const id in ITEMS) { const it = ITEMS[id]; if (it.type !== 'weapon' || it.radiant || it.boss || !Object.values(it).some(v => ws.includes(v))) continue; if (!best || (it.lv || 0) > (ITEMS[best].lv || 0)) best = id; } return best; };
      // places are given in screen pixels from the hero: right and down
      window.off = (sx, sy) => [(sx + 2 * sy) / (2 * ISO), (2 * sy - sx) / (2 * ISO)]; window.CAM = [0, 0]; window.VZOOM = 1.15; resize();
      { const _cf = camFollow; camFollow = function (x, y) { return _cf(x + CAM[0], y + CAM[1]); }; }
      window.PALS = {}; window.pal = (name, cls, sx, sy, style, hair, f = 1, o = {}) => { const [dx, dy] = off(sx, sy); PALS[name] = { name, cls, x: P.x + dx, y: P.y + dy, f, lk: lookCode({ ...P.look, style, hair }), w: pickW(cls), ...o }; palTick(); };
      window.palTick = () => { for (const p of Object.values(PALS)) ingest({ peer: 'p_' + p.name, presence: { v: 1, n: p.name, c: p.cls, z: zoneId, x: p.x, y: p.y, ts: Date.now(), lv: 80, lk: p.lk, f: p.f, w: p.w, hp: 100, mh: 9000, sp: 145, mv: 0, st: p.sit ? 1 : 0, cs: p.cs, ch: p.say ? [{ i: 1, s: p.say, t: Date.now() }] : [] } }); };
      setInterval(palTick, 120);
      // everyone near the middle stands in the open: no tree or rock in front of a hero
      window.openGround = r => { if (Z.objs) for (const o of Z.objs) if (Math.hypot(o.x - P.x, o.y - P.y) < r) o.x += 6000; };
      window.swing = name => { const o = [...NET.others.values()].find(v => v.n === name); if (!o) return; const w = ITEMS[o.wid] || {}; o.atkFace = PALS[name].f; o.atkFaceT = now; if (w.wt === 'bow') o.act = { bowT: now, bowDur: .5 }; o.swingT = now; o.swingDur = .3; };
      window.as = (name, fn) => { const p = PALS[name], x = P.x, y = P.y; P.x = p.x; P.y = p.y; try { fn(); } catch (e) { console.log('fx ' + e.message); } P.x = x; P.y = y; };
      window.go = async (z, cls, lv, style, hair) => { for (const k in PALS) delete PALS[k]; for (const k of [...NET.others.keys()]) NET.others.delete(k); try { closePanel(); } catch (e) {}
        P.cls = cls; P.eq.weapon = { id: pickW(cls), s: [], r: 0 }; P.look = { ...P.look, style, hair }; enterZone(z); await new Promise(r => setTimeout(r, 4500)); try { closePanel(); } catch (e) {}
        P.lv = lv; P.jl = 50; P.exp = expNeedHalf(); P.str = 90; S = computeStats(); P.hp = S.maxhp; P.sp = S.maxsp; P.path = []; P.target = null; P.gold = 48250; P.inv = [];
        const sk = CLASSES[cls].skills.filter(id => SKILLS[id] && SKILLS[id].kind !== 'passive'); for (const id of sk) P.skills[id] = 5; P.bar = [...sk.slice(0, 4).map(s => ({ s })), { i: 'red' }, { i: 'blue' }]; P.inv.push({ id: 'red', n: 20 }, { id: 'blue', n: 20 }); if (typeof rebuildHotbar === 'function') rebuildHotbar(); };
      window.expNeedHalf = () => 0; setInterval(() => { for (const e of document.querySelectorAll('body *')) if (e.children.length < 3 && /^\s*(🎁|😊)/.test(e.textContent) && (e.id || e.tagName === 'BUTTON')) e.style.display = 'none'; }, 150); window.quiet = () => { const lg = document.getElementById('log'); if (lg) lg.innerHTML = ''; texts.length = 0; };
    });
    const snap = async (name, ms = 0) => { if (ms) await wait(ms); await g.page.screenshot({ path: path.join(RAW, name + '.png') }); console.log('raw', lang, name); };
    const scene = async (name, fn, ms) => { if (ONLY && ONLY !== name) return; await g.ev(fn, lang === 'th'); await snap(name, ms); };

    // 1. a party hunting a pack of monsters
    await scene('1-hunt', async () => { await go('meadow', 'warbringer', 62, 1, '#c8553d'); P.x = Z.spawn.x + 470; P.y = Z.spawn.y + 150; openGround(420); mobs.length = 0; CAM = [18, 62];
      const M = [['sproutling', 62, -48], ['hopper', 56, 6], ['sproutling', 10, 62], ['hopper', -30, -52]].map(([id, a, b]) => { const [dx, dy] = off(a, b), m = spawnMob(id); m.x = P.x + dx; m.y = P.y + dy; m.d = { ...m.d, spd: 0, atk: 0 }; m.d.hp = 9000; m.hp = 9000; m.state = 'idle'; if (!mobs.includes(m)) mobs.push(m); return m; });
      pal('Lyra', 'voidcaller', -78, 62, 3, '#8e6bd0'); pal('Bram', 'templar', 124, -22, 2, '#f0dfa8', -1); pal('Tamsin', 'falconer', -104, -18, 5, '#d9a441');
      await new Promise(r => setTimeout(r, 1800)); quiet(); P.target = null; P.face = 1; as('Lyra', () => SKILL_FX.chainlightning(3, M[2])); await new Promise(r => setTimeout(r, 120));
      P.swingT = now; P.swingDur = .35; swing('Bram'); swing('Tamsin'); hurtMob(M[1], 4367, true, 'phys'); hurtMob(M[2], 2918, false, 'mag'); hurtMob(M[0], 1645, false, 'phys'); }, 60);

    // 2. the town with friends chatting
    await scene('2-town', async th => { await go('capital', 'skywarden', 55, 5, '#d9a441'); P.x = Z.w * TILE / 2; P.y = Z.h * TILE / 2 + 150; { const [a, b] = off(-92, -6); P.x += a; P.y += b; } openGround(120); CAM = [6, 34];
      for (const n of Z.npcs || []) if (Math.hypot(n.x - P.x, n.y - P.y) < 260) n.x += 6000;
      pal('Mira', 'oracle', -62, -30, 3, '#e58fb0', 1, { say: th ? 'ใครไป Crypt บ้าง?' : 'Crypt, anyone?' }); pal('Bram', 'dawnknight', 66, -34, 2, '#f0dfa8', -1, { say: th ? 'ไปครับ รอด้วย!' : 'Me! Wait up!' });
      pal('Kade', 'goldlord', 78, 58, 1, '#7a4a2a', -1, { say: th ? 'ขาย Nightfang ครับ' : 'Selling a Nightfang' }); pal('Nyx', 'soulreaper', -76, 62, 9, '#5d7fd6', 1, { sit: 1 }); await new Promise(r => setTimeout(r, 1500)); quiet(); }, 700);

    // 3. ten callings side by side
    await scene('3-jobs', async () => { await go('meadow', 'warbringer', 80, 1, '#c8553d'); document.body.classList.add('bare'); window.VZOOM = 1.35; resize(); P.x = Z.spawn.x + 470; P.y = Z.spawn.y + 150; openGround(520); mobs.length = 0; CAM = [84, -8];
      const cast = [['Sol', 'dawnknight', 2, '#e8c25a'], ['Vela', 'voidcaller', 3, '#8e6bd0'], ['Kade', 'forgemaster', 1, '#7a4a2a'], ['Rune', 'runesmith', 5, '#d9a441'], ['Nyx', 'soulreaper', 9, '#5d7fd6'], ['Tamsin', 'falconer', 5, '#6fae5a'], null, ['Bram', 'templar', 2, '#f0dfa8'], ['Lyra', 'tempestsage', 3, '#7fd0e8'], ['Hale', 'aegislord', 1, '#a03a3a'], ['Mira', 'starseer', 3, '#e58fb0'], ['Finn', 'venomancer', 9, '#4a9a6a'], ['Ivy', 'lotussage', 3, '#e07a4a'], ['Dace', 'goldlord', 1, '#d8d8e0'], ['Wren', 'deadeye', 5, '#3a3a4a']];
      { const [dx, dy] = off(-84, 0); P.x += dx; P.y += dy; } cast.forEach((c, i) => { if (c) pal(c[0], c[1], (i % 3) * 84, (Math.floor(i / 3) - 2) * 78, c[2], c[3], 1); }); // 6 is the hero's own place
      await new Promise(r => setTimeout(r, 1500)); quiet(); }, 700); await g.ev(() => { document.body.classList.remove('bare'); window.VZOOM = 1.15; resize(); });

    // 4. Emberkeep in a guild war
    await scene('4-keep', async () => { await go('keep', 'aegislord', 80, 2, '#e8c25a'); const c = { x: Z.w * TILE / 2, y: Z.h * TILE / 2 }; P.x = c.x - 20; P.y = c.y + 70; P.face = 1; mobs.length = 0; CAM = [12, 48];
      pal('Hale', 'ravager', 62, 4, 1, '#c8553d', -1); pal('Vela', 'hexweaver', 128, -52, 3, '#b05ad0', -1); pal('Sorrel', 'deadeye', 118, 60, 5, '#6fae5a', -1); pal('Nyx', 'umbraldancer', -104, -34, 9, '#5d7fd6'); pal('Mira', 'lotussage', -78, 62, 3, '#e58fb0');
      await new Promise(r => setTimeout(r, 1500)); quiet(); for (const n of ['Vela', 'Sorrel', 'Hale', 'Nyx']) swing(n); P.swingT = now; P.swingDur = .35; const h = PALS.Hale; floatT(h.x, h.y - 40, '3,214', '#fff2c0', 24); floatT(P.x, P.y - 44, '1,870', '#ff8a7a', 18); fx.push({ k: 'critburst', x: h.x, y: h.y - 20, t0: now, dur: .35 }); }, 100);

    // 5. the arena
    await scene('5-arena', async th => { await go('arena', 'deadeye', 90, 5, '#d9a441'); const c = { x: Z.w * TILE / 2, y: Z.h * TILE / 2 }; P.x = c.x; P.y = c.y; const a0 = off(-72, 10); P.x += a0[0]; P.y += a0[1]; P.face = 1; mobs.length = 0; CAM = [72, 42];
      pal('Corvin', 'warbringer', 140, -4, 1, '#c8553d', -1); await new Promise(r => setTimeout(r, 1500)); quiet(); const o = PALS.Corvin; swing('Corvin'); P.bowT = now; P.bowDur = .5; P.target = null;
      floatT(o.x, o.y - 58, '2,418', '#ffd166', 28); fx.push({ k: 'critburst', x: o.x, y: o.y - 20, t0: now, dur: .4 }); }, 130);

    // 6. a boss in the middle, four players around it
    await scene('6-boss', async () => { await go('caldera', 'aegislord', 85, 1, '#c8553d'); P.x = Z.w * TILE / 2; P.y = Z.h * TILE / 2; openGround(460); mobs.length = 0; window.VZOOM = 1; resize(); CAM = [70, 6]; const [bx, by] = off(78, -8);
      const m = spawnMob('cinderwyrm'); m.x = P.x + bx; m.y = P.y + by; m.d = { ...m.d, spd: 0 }; m.hp = m.d.hp * .43; for (const k of ['atkT', 'slamT', 'zoneT', 'sigT', 'bjMvT']) m[k] = 1e9; if (!mobs.includes(m)) mobs.push(m);
      pal('Bram', 'dawnknight', 158, 22, 2, '#f0dfa8', -1); pal('Vela', 'tempestsage', 10, 78, 3, '#8e6bd0'); pal('Tamsin', 'deadeye', 128, 84, 5, '#6fae5a', -1); pal('Nyx', 'soulreaper', -10, -66, 9, '#5d7fd6');
      await new Promise(r => setTimeout(r, 1800)); window.bossHit = async () => { quiet(); P.target = null; P.face = 1; as('Vela', () => SKILL_FX.chainlightning(3, m)); await new Promise(r => setTimeout(r, 100)); for (const n of ['Bram', 'Tamsin', 'Nyx']) swing(n); P.swingT = now; P.swingDur = .35; hurtMob(m, 9120, false, 'mag'); hurtMob(m, 21840, true, 'phys'); for (const t of texts) { if (t.txt === fmt(21840)) { t.y += 26; t.x += 26; } else t.t0 = -99; } }; await bossHit(); }, 60);
    // the wide picture behind the feature graphic: the same boss fight, no buttons, the action on the right
    if (lang === 'en' && (!ONLY || ONLY === '6-boss')) { await g.page.setViewport({ width: 1024, height: 500, deviceScaleFactor: 1, isMobile: true, hasTouch: true }); await wait(800);
      await g.ev(async () => { document.body.classList.add('bare'); window.VZOOM = 1.55; resize(); CAM = [-78, 6]; await new Promise(r => setTimeout(r, 1200)); await bossHit(); }); await snap('wide', 60); }
    if (g.page.errors.length) console.log('errors', g.page.errors.slice(0, 4));
  } finally { await g.close(); }
}
async function shots() {
  await Promise.all(LANGS.map(stage));

  // frame each raw shot with its caption, in English and Thai
  const { b, p } = await page(1080, 1920);
  for (const lang of LANGS) {
    const dir = path.join(STORE, 'screens', lang); fs.mkdirSync(dir, { recursive: true });
    for (const [file, en, th, en2, th2] of CAPS) {
      const raw = path.join(STORE, 'screens', 'raw', lang, file + '.png'); if ((ONLY && ONLY !== file) || !fs.existsSync(raw)) continue;
      const img = url.pathToFileURL(raw).href;
      const [t1, t2] = lang === 'th' ? [th, th2] : [en, en2];
      const html = `<html><head>${FONT}<style>
        body{margin:0;width:1080px;height:1920px;overflow:hidden;background:radial-gradient(120% 70% at 50% 0%,#2a2f45 0%,#121722 55%,#090b11 100%);font-family:'Alegreya Sans','Noto Sans Thai',sans-serif;color:#fff;text-align:center}
        h1{margin:96px 60px 10px;font-size:${lang === 'th' ? 80 : 86}px;line-height:1.1;font-weight:800;color:#ffd27a;text-shadow:0 4px 22px rgba(255,110,40,.45)}
        p{margin:0 60px;font-size:44px;font-weight:700;color:#e9e1d2}
        .ph{position:absolute;left:50%;bottom:-60px;transform:translateX(-50%);width:900px;height:1600px;border-radius:60px;overflow:hidden;border:10px solid #c9a24a;box-shadow:0 0 0 4px #4a3a18,0 30px 80px rgba(0,0,0,.6)}
        .ph img{width:100%;height:100%;object-fit:cover;object-position:top}</style></head>
        <body><h1>${t1}</h1><p>${t2}</p><div class="ph"><img src="${img}"></div></body></html>`;
      const tmp = path.join(STORE, 'screens', 'raw', lang, '_frame.html'); fs.writeFileSync(tmp, html); await p.goto(url.pathToFileURL(tmp).href, { waitUntil: 'load', timeout: 90000 });
      await p.evaluate(() => document.fonts.ready);
      await p.screenshot({ path: path.join(dir, file + '.png') });
    }
    console.log('framed', lang);
  }
  await b.close();
}

(async () => {
  if (what === 'icons' || what === 'all') await icons();
  if (what === 'shots' || what === 'all') await shots();
  if (what === 'feature' || what === 'all') await feature();
})().catch(e => { console.error(e); process.exit(1); });

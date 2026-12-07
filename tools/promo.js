// Makes the square promo pictures store/promo/promo-en.png and promo-th.png (run: BROWSER=<chromium> node tools/promo.js [en|th]).
// Needs the raw shots from tests/store_assets.js shots in store/screens/raw.
// Square promo picture (1080 x 1080) for sharing on LINE / Facebook, English and Thai.
const pptr = require('/home/user/RO/tests/node_modules/puppeteer-core');
const fs = require('fs'), path = require('path');
const R = '/home/user/RO', b64 = f => fs.readFileSync(path.join(R, f)).toString('base64');
const hero = 'data:image/jpeg;base64,' + b64('img/landing/hero.jpg');
const icon = 'data:image/svg+xml;base64,' + b64('store/icon.svg');
const shot = n => 'data:image/png;base64,' + b64('store/screens/raw/' + n + '.png');
const FONT = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Grenze+Gotisch:wght@700&family=Alegreya+Sans:wght@700;800;900&family=Noto+Sans+Thai:wght@600;800&display=swap">';
const T = {
  en: { tag: 'Hunt, party up and rule the keep', date: 'Coming to Google Play', day: '9 January 2027', free: 'Free · Android & browser', cta: 'Play now: ro-six-bay.vercel.app' },
  th: { tag: 'ล่ามอนสเตอร์ รวมปาร์ตี้ ยึดปราสาท', date: 'เตรียมพบบน Google Play', day: '9 มกราคม 2570', free: 'เล่นฟรี · Android และเบราว์เซอร์', cta: 'เล่นเลย: ro-six-bay.vercel.app' } };
(async () => {
  const b = await pptr.launch({ executablePath: process.env.BROWSER, headless: true }); const p = await b.newPage();
  await p.setViewport({ width: 1080, height: 1080, deviceScaleFactor: 1 });
  for (const lang of (process.argv[2] ? [process.argv[2]] : ['en', 'th'])) { const t = T[lang];
    const ph = (n, x, r, z) => `<div class="ph" style="left:${x}px;transform:rotate(${r}deg);z-index:${z}"><img src="${shot(n)}"></div>`;
    await p.setContent(`<html><head>${FONT}<style>
      body{margin:0;width:1080px;height:1080px;overflow:hidden;position:relative;font-family:'Alegreya Sans','Noto Sans Thai',sans-serif;color:#fff;background:#0b0e13}
      .bg{position:absolute;inset:0;background:url(${hero}) center/cover;filter:saturate(1.1)}
      .sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,9,23,.92) 0%,rgba(11,9,23,.55) 34%,rgba(11,9,23,.25) 55%,rgba(11,9,23,.9) 100%)}
      .top{position:absolute;top:56px;left:0;right:0;text-align:center}
      .top img{width:118px;height:118px;border-radius:28px;box-shadow:0 0 40px rgba(255,90,70,.55),0 8px 20px rgba(0,0,0,.5)}
      h1{margin:10px 0 0;font-family:'Grenze Gotisch',serif;font-size:118px;line-height:1;color:#ffd27a;text-shadow:0 5px 0 #3a1a08,0 0 34px rgba(255,140,50,.55)}
      .tag{font-size:${lang === 'th' ? 38 : 42}px;font-weight:800;color:#f3e6c8;margin-top:6px;text-shadow:0 2px 8px #000}
      .ph{position:absolute;bottom:150px;width:250px;height:445px;border-radius:30px;overflow:hidden;border:6px solid #c9a24a;box-shadow:0 0 0 3px #4a3a18,0 24px 50px rgba(0,0,0,.65);transform-origin:50% 100%}
      .ph img{width:100%;height:100%;object-fit:cover;object-position:top}
      .bot{position:absolute;left:0;right:0;bottom:34px;text-align:center}
      .badge{display:inline-flex;align-items:center;gap:14px;padding:12px 30px;border-radius:999px;background:linear-gradient(90deg,#f0b54a,#ff7a45);color:#1a1006;font-weight:900;font-size:${lang === 'th' ? 32 : 36}px;box-shadow:0 6px 24px rgba(255,120,60,.5)}
      .badge b{background:#1a1006;color:#ffd27a;padding:4px 16px;border-radius:999px}
      .sub{margin-top:12px;font-size:26px;font-weight:700;color:#e9e1d2;text-shadow:0 2px 6px #000}
    </style></head><body><div class="bg"></div><div class="sh"></div>
      <div class="top"><img src="${icon}"><h1>Sigilheart</h1><div class="tag">${t.tag}</div></div>
      ${ph('1-hunt', 150, -9, 1)}${ph('6-boss', 680, 9, 1)}${ph('4-keep', 415, 0, 2)}
      <div class="bot"><div class="badge">▶ ${t.date} <b>${t.day}</b></div><div class="sub">${t.free} · ${t.cta}</div></div>
    </body></html>`, { waitUntil: 'load', timeout: 90000 }); await new Promise(r => setTimeout(r, 2500));
    await p.evaluate(() => document.fonts.ready);
    const out = path.join(R, 'store/promo', `promo-${lang}.png`); await p.screenshot({ path: out }); console.log('wrote', out);
  }
  await b.close();
})();

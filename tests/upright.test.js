// (v1.96.0) a tidier upright phone: slim chat strip, two columns of round buttons on the left, Menu/Auto/Sit at the
// top right, popups below the quest card, small faint empty ring slots; sideways nothing changes
const pptr = require('puppeteer-core');
const { BROWSER, wait } = require('./helpers');
const GAME = process.env.GAME_URL || ('file://' + require('path').resolve(__dirname, '../index.html').split(String.fromCharCode(92)).join('/'));
module.exports = async t => {
  const browser = await pptr.launch({ executablePath: BROWSER, headless: true });
  try {
    const page = await browser.newPage(); const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await page.goto(GAME + '?room=upr' + Date.now() + '&server=http://127.0.0.1:9');
    await page.evaluate(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Upright'; document.getElementById('newBtn').click(); });
    await wait(1500); const ev = (f, ...a) => page.evaluate(f, ...a);
    await ev(async () => { P.lv = 20; P.mounts = ['hopper']; enterZone('meadow'); await new Promise(r => setTimeout(r, 1500)); });
    const R = 'const R=s=>{const e=typeof s==="string"?document.querySelector(s):s;return e.getBoundingClientRect();};';
    const lay = await ev(new Function(R + `const log=R('#log'),q=R('#quick'),hb=[...document.querySelectorAll('#log #logTabs>*')].filter(e=>getComputedStyle(e).display!=='none').map(e=>e.id),
      ob=R('#onlineBadge'),btn=['menuBtn','autoBtn','sitBtn'].map(i=>R('#'+i)),em=document.querySelector('#hotbar .slot.empty');
      return {thumb:document.body.classList.contains('thumbq'),logH:log.height,logW:log.right,tabs:hb,qH:q.height,qW:q.width,qGap:q.bottom<=log.top,
        top:btn.every(r=>r.top>=ob.bottom&&r.bottom<ob.bottom+70&&r.left>innerWidth/2),noOverlap:btn[0].left>=btn[1].right&&btn[1].left>=btn[2].right,
        empty:em?getComputedStyle(em).scale+'/'+getComputedStyle(em).opacity:'none'};`));
    t.ok(lay.thumb && lay.logH <= 50 && lay.tabs.join() === 'logSay', `the chat box is a slim strip with only 💬 (${JSON.stringify(lay)})`);
    t.ok(lay.qH < 200 && lay.qW > 100 && lay.qGap, 'the round buttons on the left are in two columns, above the strip');
    t.ok(lay.top && lay.noOverlap, 'Menu, Auto and Sit sit in a row at the top right, under the online badge');
    t.ok(lay.empty === 'none/0.5' || lay.empty === 'none', `empty ring slots are fainter but keep their size and place (${lay.empty})`);
    const pop = await ev(async () => { regionCard('meadow'); for (let i = 0; i < 40 && !(document.getElementById('zoneCard') && document.getElementById('zoneCard').classList.contains('show')); i++) await new Promise(r => setTimeout(r, 250)); await new Promise(r => setTimeout(r, 400)); const z = document.getElementById('zoneCard').getBoundingClientRect(), h = document.getElementById('hud').getBoundingClientRect();
      return { below: z.top > h.bottom + 40 && z.bottom < innerHeight * .6 }; });
    t.ok(pop.below, 'the region card shows below the quest card, in the upper middle');
    const chat = await ev(async () => { document.querySelector('#log > div:not(#logTabs)').click(); await new Promise(r => setTimeout(r, 400));
      const vis = [...document.querySelectorAll('#logTabs>*')].filter(e => getComputedStyle(e).display !== 'none').length, lg = document.getElementById('log').getBoundingClientRect();
      const o = { open: document.body.classList.contains('chatopen'), tabs: vis, h: lg.height }; closeChat(); await new Promise(r => setTimeout(r, 500)); o.back = document.getElementById('log').getBoundingClientRect().height <= 50; return o; });
    t.ok(chat.open && chat.tabs >= 5 && chat.h > 150 && chat.back, `a tap on the strip opens the full chat with its tabs, and it shrinks back after (${JSON.stringify(chat)})`);
    await page.setViewport({ width: 844, height: 390, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); await wait(1200);
    const side = await ev(() => ({ thumb: document.body.classList.contains('thumbq'), inl: ['menuBtn', 'autoBtn', 'sitBtn'].every(i => !document.getElementById(i).classList.contains('uprTop')), log: document.getElementById('log').getBoundingClientRect().height }));
    t.ok(!side.thumb && side.inl && side.log < 60 && side.log > 20, `sideways the sideways layout comes back, chat as a small strip (v2.3.691) (${JSON.stringify(side)})`);
    t.ok(errors.length === 0, 'no script errors' + errors.map(e => ': ' + e).join(''));
  } finally { await browser.close(); }
};

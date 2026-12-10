// v2.3.198: How to play speaks of clicks and keys on a computer, taps and drags on a phone
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Reader', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const read = () => g.ev(async () => { openPanel('help'); await new Promise(r => setTimeout(r, 100)); const box = panel.querySelector('.helpph');
      const out = { titles: [...box.querySelectorAll('.hph b')].map(b => b.textContent), text: box.textContent, desk: box.classList.contains('desk') }; closePanel(); return out; });
    const d = await read();
    t.ok(d.desk && d.titles[1] === 'Keyboard' && /Click the ground/.test(d.text) && /Right-click a monster/.test(d.text) && !/Drag anywhere on the screen/.test(d.text), 'on a computer: click and key wording, with a Keyboard entry second');
    t.ok(/Stats C/.test(d.text) && /World map M/.test(d.text) && /Ultimate Q/.test(d.text), 'the Keyboard entry lists the keys');
    const re = await g.ev(async () => { KEYB.status = 'v'; saveKeys(); openPanel('help'); await new Promise(r => setTimeout(r, 100)); const x = panel.querySelector('.helpph').textContent; closePanel(); delete KEYB.status; saveKeys(); return /Stats V/.test(x); });
    t.ok(re, 'a key changed in Settings shows in the list');
    const th = await g.ev(() => helpEntries().every(e => e[3] && e[3].length > 10) && /แป้นพิมพ์/.test(helpKeysEntry()[1]) && /คลิกที่พื้น/.test(HELP_DESK['Moving and fighting'][1]));
    t.ok(th, 'Thai too');
    await g.page.setViewport({ width: 390, height: 800 }); await wait(300);
    const p = await read();
    t.ok(!p.desk && !p.titles.includes('Keyboard') && /Drag anywhere on the screen/.test(p.text), 'on a phone the page is unchanged');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};

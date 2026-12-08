// v2.3.145: the Help window explains Map Sets, including buying recipes from Brannoc
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('RcHelp', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      await new Promise(r => setTimeout(r, 800)); openPanel('help'); await new Promise(r => setTimeout(r, 50));
      const tx = document.getElementById('panel').textContent; closePanel(); return tx;
    });
    t.ok(/Map Sets/.test(r) && /buy it from Brannoc/.test(r) && /learned by itself/.test(r), 'the Help window has a Map Sets section: material, buying the recipe, auto-learned scrolls, set powers');
  } finally { await A.close(); }
};

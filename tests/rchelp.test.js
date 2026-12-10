// v2.3.145: the Help window explains Map Sets, including buying recipes from Brannoc
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('RcHelp', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      await new Promise(r => setTimeout(r, 800)); openPanel('help'); await new Promise(r => setTimeout(r, 50));
      const tx = document.getElementById('panel').textContent; closePanel(); return tx;
    });
    t.ok(/Map Sets/.test(r) && /no recipe needed/.test(r) && !/recipe scroll|buy it from Brannoc/i.test(r), 'the Help window has a Map Sets section: material, no recipe needed (v2.3.206), set powers');
  } finally { await A.close(); }
};

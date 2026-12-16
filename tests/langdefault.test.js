// v2.3.472 a new player (no language chosen yet) starts in Thai; someone who picked English keeps English
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Langy', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => { const src = await (await fetch('js/i18n.js')).text(); const line = src.split('\n').find(l => l.startsWith('const LANG='));
      const pick = new Function('localStorage', 'location', line.replace('const LANG=', 'return ').replace(/;\s*\/\/.*$/, ''));
      const ls = v => ({ getItem: () => v }), loc = { search: '' };
      return { none: pick(ls(null), loc), en: pick(ls('en'), loc), th: pick(ls('th'), loc), q: pick(ls(null), { search: '?lang=en' }) }; });
    t.ok(r.none === 'th', 'no choice yet: Thai ' + JSON.stringify(r));
    t.ok(r.en === 'en' && r.th === 'th' && r.q === 'en', 'a chosen language (or ?lang=en) is kept');
    t.ok(A.page.errors.length === 0, 'no script errors' + A.page.errors.map(e => ': ' + e).join(''));
  } finally { await A.close(); }
};

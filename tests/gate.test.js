// v2.3.362 the login gate: sign in first (ID, Password, Remember my ID, Log in, Create account, guest), characters after.
const { openGame, wait, newRoom } = require('./helpers');

module.exports = async t => {
  const g = await openGame(newRoom(), { server: 'http://127.0.0.1:9', gate: true });
  try {
    await g.ev(() => { localStorage.clear(); sessionStorage.clear(); }); await g.page.reload(); await wait(1500);
    const vis = () => g.ev(() => ({ gate: !document.getElementById('gate').hidden, chars: !!document.querySelector('#title .t-main').getClientRects().length }));
    const a = await vis();
    t.ok(a.gate && !a.chars, 'opening the game shows the sign-in window, not the characters ' + JSON.stringify(a));
    const inWin = await g.ev(() => ['acUser', 'acPass', 'acLogin', 'acReg', 'gtRem', 'gtGuest'].every(id => document.getElementById(id) && document.getElementById(id).closest('#gate')));
    t.ok(inWin, 'ID, Password, Remember my ID, Log in, Create account and guest are all in the window');
    // a pretend login: the characters come up, the ID is remembered
    await g.ev(() => setAccount({ token: 'x', username: 'hero' })); await wait(300);
    const b = await vis(), id = await g.ev(() => localStorage.getItem('sh.lastUser'));
    t.ok(!b.gate && b.chars && id === 'hero', 'after signing in: the characters, and the ID is remembered ' + JSON.stringify([b, id]));
    // log out: back to the window, the ID filled in
    await g.ev(() => document.getElementById('acOpen').click()); await wait(300);
    const c = await vis(), pre = await g.ev(() => document.getElementById('acUser').value);
    t.ok(c.gate && pre === 'hero', 'Log out goes back to the sign-in window with the ID filled in ' + JSON.stringify([c, pre]));
    // guest: characters, and the window stays away for the rest of the visit
    await g.ev(() => document.getElementById('gtGuest').click()); await wait(300);
    const d = await vis(); await g.page.reload(); await wait(1500); const e = await vis();
    t.ok(!d.gate && d.chars && !e.gate, 'Play as a guest goes to the characters and is not asked again this visit ' + JSON.stringify([d, e]));
    await g.ev(() => document.getElementById('acOpen').click()); await wait(300);
    t.ok((await vis()).gate, "a guest's Log in button opens the sign-in window");
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(x => ': ' + x).join(''));
  } finally { await g.close(); }
};

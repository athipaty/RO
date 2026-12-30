// Shared helpers: start a real headless browser playing the game from the local files.
const pptr = require('puppeteer-core');
const fs = require('fs'), path = require('path'), url = require('url');

const CANDIDATES = [
  process.env.BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
].filter(Boolean);
const BROWSER = CANDIDATES.find(p => fs.existsSync(p));
// GAME_URL lets tests load the game over http (needed for the account API's CORS);
// EMBER_SERVER points the game at a local copy of the game server instead of the real one.
const GAME = process.env.GAME_URL || url.pathToFileURL(path.join(__dirname, '..', 'index.html')).href;
const SERVER_Q = process.env.EMBER_SERVER ? '&server=' + encodeURIComponent(process.env.EMBER_SERVER) : '';

const wait = ms => new Promise(r => setTimeout(r, ms));
// every test run gets its own private room, so tests never meet real players
const newRoom = () => 'test-' + Math.random().toString(36).slice(2, 10);

// (v2.3.374) what every test page needs before it loads the game, shared by openGame and tests that open their own
// pages (tests/voice.test.js): local copies of outside scripts under NO_WEB, and past the sign-in window
async function preparePage(page, opts = {}) {
  // NO_WEB=1: skip outside requests (web fonts, CDNs) so tests still run when the internet is down; local files and
  // a local game server still load
  if (process.env.NO_WEB) { await page.setRequestInterception(true);
    // the socket.io client normally comes from a CDN: NO_WEB_SIO=<path to socket.io.min.js> serves a local copy
    const sio = process.env.NO_WEB_SIO && fs.existsSync(process.env.NO_WEB_SIO) ? fs.readFileSync(process.env.NO_WEB_SIO, 'utf8') : null;
    // the public MQTT broker (the backup path) cannot be reached either: NO_WEB_MQTT=<ws://host:port of a local broker> and
    // NO_WEB_MQTT_JS=<path to mqtt.min.js> serve the client and point it at that broker instead
    const mq = process.env.NO_WEB_MQTT && process.env.NO_WEB_MQTT_JS && fs.existsSync(process.env.NO_WEB_MQTT_JS)
      ? fs.readFileSync(process.env.NO_WEB_MQTT_JS, 'utf8') + `\n;(()=>{const m=window.mqtt,c=m.connect;window.mqtt=Object.assign({},m,{connect:(u,o)=>c(${JSON.stringify(process.env.NO_WEB_MQTT)},o)});})();` : null;
    page.on('request', r => { const u = r.url(); if (mq && /mqtt.*\.js/.test(u)) return r.respond({ status: 200, contentType: 'application/javascript', body: mq }); if (sio && /socket\.io(-client)?.*\.js/.test(u)) return r.respond({ status: 200, contentType: 'application/javascript', body: sio }); if (/^(file:|data:|blob:|https?:\/\/(localhost|127\.0\.0\.1)[:/])/.test(u)) r.continue(); else r.abort(); }); }
  // (v2.3.362) the game now opens on the sign-in window (js/gate.js); tests about everything else start past it, as if
  // "Play as a guest" was tapped this visit. opts.gate: true keeps the window (tests of the window itself).
  // (v2.3.817) a reload stops at the first page, as after an hour away; opts.back: true goes straight back into the game
  if (!opts.back) await page.evaluateOnNewDocument(() => { try { localStorage.removeItem('sh.back'); } catch (e) {} });
  if (!opts.gate) await page.evaluateOnNewDocument(() => { try { sessionStorage.setItem('sh.gate.pass', '1'); } catch (e) {} });
}

// opts.server overrides the game server (e.g. an unreachable one to test the public-broker backup)
async function openGame(room, opts = {}) {
  if (!BROWSER) throw new Error('No Chrome or Edge found. Set the BROWSER environment variable to its path.');
  const browser = await pptr.launch({ executablePath: BROWSER, headless: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 800 });
  page.errors = [];
  page.on('pageerror', e => page.errors.push(e.message));
  await preparePage(page, opts);
  await page.goto(GAME + '?room=' + room + (opts.server ? '&server=' + encodeURIComponent(opts.server) : SERVER_Q));
  // (v2.3.147) tests work out click spots from world positions without the desktop camera zoom: start them with the zoom
  // off (window.__deskNoZoom; v2.3.402: Wide zooms too now); tests/desktopui.test.js covers the zoom. opts.camera picks another.
  await page.evaluate(c => { try { if (typeof SETS !== 'undefined') { window.__deskNoZoom = !c; SETS.camera = c || 'wide'; if (typeof deskApplyZoom === 'function') deskApplyZoom(); } } catch (e) {} }, opts.camera || '').catch(() => {});
  return { browser, page, ev: (f, ...a) => page.evaluate(f, ...a), close: () => browser.close() };
}

// open the game and start a brand new character
// (v2.3.307) a real new hero starts in Greenmoss Meadow; tests written for the town start get town unless they pass
// fresh: true (to stay where a new hero lands) or another zone
async function player(name, room, { zone, server, camera, fresh, gate, back } = {}) {
  const g = await openGame(room, { server, camera, gate, back });
  await g.ev(n => { localStorage.clear(); document.getElementById('nameIn').value = n; document.getElementById('newBtn').click(); }, name);
  await wait(600);
  if (!zone && !fresh) zone = 'town';
  if (zone) await g.ev(z => enterZone(z), zone);
  return g;
}

module.exports = { openGame, preparePage, player, wait, newRoom, BROWSER };

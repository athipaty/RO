// Makes tools/firstscreen.json: which functions the first screen (before you play) really calls. Run it when that screen
// changes:  NODE_PATH=... node tools/firstscreen.js   (it builds dist/ with everything in the second file, opens the
// first screen in several ways, presses its buttons and notes every stand-in that was used; then builds dist/ again).
// tests/firstload.test.js fails when the list is out of date enough to matter.
const { execFileSync } = require("child_process"), fs = require("fs"), path = require("path"), url = require("url");
const ROOT = path.join(__dirname, ".."), J = path.join(__dirname, "firstscreen.json");
const build = (env) => console.log(execFileSync("node", [path.join(__dirname, "build.js")], { env: { ...process.env, ...env } }).toString().trim());
process.env.GAME_URL = url.pathToFileURL(path.join(ROOT, "dist", "index.html")).href; process.env.NO_WEB = "1";
const pptr = require(path.join(ROOT, "tests", "node_modules", "puppeteer-core")), T = require(path.join(ROOT, "tests", "helpers.js"));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function one(browser, { w, h, touch, lang, gate, hero }, seen) {
  const ctx = await browser.createBrowserContext(), page = await ctx.newPage(); await page.setViewport({ width: w, height: h, hasTouch: touch, isMobile: touch }); await T.preparePage(page, { gate });
  await page.evaluateOnNewDocument((lang) => { window.__LREC = {}; try { localStorage.setItem("embervale.lang", lang); } catch (e) {} }, lang);
  const note = async () => { for (const i of await page.evaluate(() => Object.keys(window.__LREC || {})).catch(() => [])) seen.add(+i); };
  const open = async () => { await page.goto(process.env.GAME_URL + "?server=http://127.0.0.1:9&room=fs"); await wait(1500); await note(); };
  await open();
  // real fingers, mouse, wheel and keys (v2.3.804: b.click() below never sends these, and a tap on the page fetched the whole second file on the spot)
  const real = async () => {
    if (touch) { for (const [x, y] of [[w / 2, 12], [12, h - 12], [w / 2, h / 2]]) { await page.touchscreen.tap(x, y); await wait(60); } }
    else { await page.mouse.move(40, 40); await page.mouse.move(w / 2, 14, { steps: 4 }); await page.mouse.click(14, h - 14); await page.mouse.click(14, h - 14, { button: "right" }); await page.mouse.wheel({ deltaY: 120 }); }
    for (const k of ["a", "Tab", "Escape", "Shift", "ArrowDown", "1", "Backspace"]) await page.keyboard.press(k);
    await page.evaluate(() => { const i = [...document.querySelectorAll("input")].find((e) => e.getBoundingClientRect().width > 3); if (i) i.focus(); }); await page.keyboard.type("Mali 1"); await page.keyboard.press("Backspace");
    await page.evaluate(() => { for (const t of ["blur", "focus", "resize", "orientationchange", "online", "offline"]) window.dispatchEvent(new Event(t)); document.dispatchEvent(new Event("visibilitychange")); window.dispatchEvent(new PageTransitionEvent("pageshow")); });
    if (touch) { await page.setViewport({ width: h, height: w, hasTouch: true, isMobile: true }); await wait(250); await page.setViewport({ width: w, height: h, hasTouch: true, isMobile: true }); }
    await wait(250); await note(); if (await page.evaluate(() => typeof running !== "undefined" && running).catch(() => true)) await open(); };
  await real();
  // a returning player sees their hero: every job, walking about on the card, bare-handed and armed
  if (hero) {
    const jobs = await page.evaluate(() => Object.keys(CLASSES));
    for (const c of jobs) {
      await page.evaluate((c) => { const w = Object.keys(ITEMS).find((k) => ITEMS[k].type === "weapon" && (!ITEMS[k].cls || String(ITEMS[k].cls).includes(c))), p = { name: "Ember", lv: 60, exp: 0, cls: c, job: 40, jlv: 40, zone: "town", look: newLook, eq: { weapon: { id: w }, head: null }, inv: [], uid: 9, body: (jobs => jobs)(1) };
        localStorage.setItem(slotKey(0), JSON.stringify({ v: 1, p })); setSlot(0); CS.sum = ALL_SLOTS.map((n) => slotSum(loadSlot(n))); refreshTitle(); }, c);
      await wait(170);
    }
    await note();
  }
  const L = () => page.evaluate(() => [...document.querySelectorAll("button,[role=button],summary,select")].map((b, i) => { b.dataset.fs = i; const r = b.getBoundingClientRect(); return r.width > 3 && r.height > 3 && !b.closest("#newBtn,#contBtn,a") ? (b.id || b.textContent.trim().slice(0, 24)) : null; }).filter(Boolean));
  const done = new Set(), end = Date.now() + 14000;
  for (let round = 0; round < 60 && Date.now() < end; round++) {
    const next = (await L().catch(() => [])).find((x) => !done.has(x)); if (!next) break; done.add(next);
    const before = page.url();
    await page.evaluate((n) => { const b = [...document.querySelectorAll("button,[role=button],summary,select")].find((b) => (b.id || b.textContent.trim().slice(0, 24)) === n && b.getBoundingClientRect().width > 3); if (b) b.click(); }, next).catch(() => {});
    await wait(120); await note(); if ((await page.evaluate(() => typeof running !== "undefined" && running).catch(() => true)) || page.url() !== before) await open();
  }
  await note(); console.log(w + "x" + h, lang, gate ? "sign-in" : "", hero ? "hero" : "", "buttons:", [...done].join(", ").slice(0, 400), "->", seen.size); await ctx.close();
}
(async () => {
  build({ ALL_LATE: "1" }); const keys = JSON.parse(fs.readFileSync(path.join(ROOT, "dist", "late-keys.json"), "utf8")), seen = new Set();
  const exe = [process.env.BROWSER, "/opt/pw-browsers/chromium", "/usr/bin/google-chrome", "/usr/bin/chromium"].find((p) => p && fs.existsSync(p));
  const b = await pptr.launch({ executablePath: exe, headless: true, args: ["--no-sandbox"] });
  const P = { w: 384, h: 803, touch: true }, C = { w: 1280, h: 800, touch: false }, all = [{ ...P, lang: "th", gate: true }, { ...P, lang: "th" }, { ...P, lang: "en", hero: true }, { ...C, lang: "th", gate: true }, { ...C, lang: "en" }, { ...C, lang: "th", hero: true }];
  for (let i = 0; i < all.length; i += 3) await Promise.all(all.slice(i, i + 3).map((o) => one(b, o, seen)));
  await b.close(); fs.writeFileSync(J, JSON.stringify([...seen].map((i) => keys[i]).sort(), null, 0).replace(/","/g, '",\n"') + "\n"); console.log(seen.size + " of " + keys.length + " functions stay in the first file"); build({});
})().catch((e) => { console.error(e); process.exit(1); });

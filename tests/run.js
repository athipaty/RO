// Runs every tests/*.test.js file in order and prints a pass/fail summary.
//   npm test                 run everything
//   npm test -- loot keys    run only files whose name contains one of the words
//   npm test -- --from pets  start at the first file whose name sorts at or after "pets" (to resume a run)
//   npm test -- --part 2/4   run the second quarter of the files (smaller runs on a busy machine)
//   npm test -- --failed     run again only the files that failed last time (last-run.json)
//   npm test -- --no-retry   do not run a failed file a second time
//   npm test -- --jobs 3     run 3 files at the same time (default: about half the CPU cores, at least 1;
//                            --jobs 1 is the old one-at-a-time run)
// Each file runs in its own Node process, so memory is handed back after every file and a crash
// (or Windows running out of memory) only loses that one file, not the rest of the run.
// (v1.77.1) Sturdier long runs:
//   - before each file it waits (up to 2 minutes) while the machine is short of free memory
//   - after each file, any headless test browser that file left running is closed (only headless browsers with a
//     puppeteer profile: never your own Edge or Chrome windows)
//   - a failed file is run once more; if it passes the second time it is reported as FLAKY (not a failure)
//   - "[12/217]" progress, and last-run.json lists what failed and what was flaky
// (v2.3.403) Faster runs: several files at once (--jobs). Every file already has its own Node process, its own browser
// and its own private game room, so they cannot see each other. Each file now closes only the browsers it opened
// itself (not every test browser on the machine, which would stop the files running next to it), and a file that
// fails is tried again only after all the others have finished, alone, so a busy machine cannot make it fail twice.
const fs = require('fs'), path = require('path'), os = require('os'), { spawn, execSync } = require('child_process');

// child mode: run one file, print its result, exit with the counts
if (process.argv[2] === '--one') {
  const f = process.argv[3], checks = [];
  // every browser this file opens is remembered and closed when it ends (even if the test forgot or crashed)
  const mine = [];
  try { const pp = require('puppeteer-core'), launch = pp.launch.bind(pp); pp.launch = async (...a) => { const b = await launch(...a); mine.push(b);
    // (v2.3.472) the game now starts in Thai for a new player; tests were written in English, so a page
    // with no language chosen yet starts in English here (tests that want Thai set it themselves)
    const en = o => { const np = o.newPage.bind(o); o.newPage = async (...x) => { const pg = await np(...x); try { await pg.evaluateOnNewDocument(() => { try { if (!localStorage.getItem('embervale.lang')) localStorage.setItem('embervale.lang', 'en'); } catch (e) {} }); } catch (e) {} return pg; }; return o; };
    en(b); if (b.createBrowserContext) { const cc = b.createBrowserContext.bind(b); b.createBrowserContext = async (...x) => en(await cc(...x)); }
    return b; }; } catch (e) {}
  const closeMine = async () => { for (const b of mine) { const pr = b.process && b.process(); try { await Promise.race([b.close(), new Promise(r => setTimeout(r, 3000))]); } catch (e) {} try { if (pr && pr.exitCode === null) pr.kill('SIGKILL'); } catch (e) {} } };
  const t = { ok: (cond, msg) => checks.push([!!cond, msg]) };
  const t0 = Date.now();
  (async () => {
    try { await require(path.join(__dirname, f))(t); }
    catch (e) { checks.push([false, 'crashed: ' + (e && e.message || e)]); }
    const bad = checks.filter(c => !c[0]);
    console.log(`${bad.length ? 'FAIL' : 'PASS'}  ${f}  (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
    for (const [ok, msg] of checks) console.log(`   ${ok ? '✓' : '✗'} ${msg}`);
    await closeMine();
    console.log(`@@counts ${checks.length - bad.length} ${bad.length}`);
    process.exit(0);
  })();
  return;
}

const LAST = path.join(__dirname, 'last-run.json');
let args = process.argv.slice(2), from = null, part = null, retry = true, onlyFailed = false;
const take = (flag, n) => { const i = args.indexOf(flag); if (i < 0) return null; const v = args.slice(i + 1, i + 1 + n); args.splice(i, 1 + n); return n ? v[0] : true; };
let jobs = Number(take('--jobs', 1)) || Math.max(1, Math.min(4, Math.floor(os.cpus().length / 2)));
from = take('--from', 1); part = take('--part', 1); if (take('--no-retry', 0)) retry = false; if (take('--failed', 0)) onlyFailed = true;
let files = fs.readdirSync(__dirname).filter(f => f.endsWith('.test.js'))
  .filter(f => !args.length || args.some(w => f.includes(w))).filter(f => !from || f >= from).sort();
if (onlyFailed) { let last = {}; try { last = JSON.parse(fs.readFileSync(LAST, 'utf8')); } catch (e) {} const want = new Set(last.failed || []); files = files.filter(f => want.has(f)); }
if (part) { const [k, n] = part.split('/').map(Number); if (k >= 1 && n >= k) { const size = Math.ceil(files.length / n); files = files.slice((k - 1) * size, k * size); } }

// the machine's free memory, in MB
const freeMB = () => Math.round(os.freemem() / 1048576);
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function waitForMemory() { const need = 900; let waited = 0;
  while (freeMB() < need && waited < 120) { if (waited === 0) console.log(`   (waiting: only ${freeMB()} MB free)`); await sleep(5000); waited += 5; } }
// close headless test browsers left running (a crashed or timed-out test can leave one behind, and on a small machine
// a few of them eat the CPU the next tests need for their frames). Only puppeteer's own throwaway profiles are matched.
// (v2.3.403) Only between files when one file runs at a time, and once at the end: with several files at once it
// would close the browsers of the files still running (each file closes its own; see the child mode above).
function sweepBrowsers() {
  if (process.platform !== 'win32') { try { execSync('pkill -f "[p]uppeteer_dev_chrome_profile"', { stdio: 'ignore' }); } catch (e) {} return; }
  try { execSync('powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \\"Name=\'msedge.exe\' or Name=\'chrome.exe\'\\" | Where-Object { $_.CommandLine -match \'--headless\' -and $_.CommandLine -match \'puppeteer\' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }"', { stdio: 'ignore', timeout: 20000 }); } catch (e) {}
}
async function runFile(f, alone) {
  await waitForMemory();
  const r = await new Promise(done => {
    const c = spawn(process.execPath, [__filename, '--one', f], { cwd: __dirname });
    let stdout = '', stderr = '', signal = null, error = null;
    c.stdout.on('data', d => stdout += d); c.stderr.on('data', d => stderr += d);
    const kill = setTimeout(() => { signal = 'SIGTERM (10 min limit)'; try { c.kill('SIGKILL'); } catch (e) {} }, 10 * 60 * 1000);
    c.on('error', e => error = e);
    c.on('close', (code, sig) => { clearTimeout(kill); done({ stdout, stderr, signal: signal || sig, error }); });
  });
  if (alone) sweepBrowsers();
  const out = r.stdout || '', m = out.match(/@@counts (\d+) (\d+)/);
  return { out: out.replace(/^@@counts.*\n?/m, ''), pass: m ? +m[1] : 0, fail: m ? +m[2] : 1, died: !m, why: !m ? (r.signal ? ': ' + r.signal : r.error ? ': ' + r.error.message : '') : '', err: (r.stderr || '').trim().split('\n').slice(-3).join('\n') };
}

(async () => {
  let failed = 0, passed = 0; const failedFiles = [], flaky = [], t0 = Date.now(), results = new Array(files.length);
  jobs = Math.max(1, Math.min(jobs, files.length || 1));
  if (jobs > 1) console.log(`running ${files.length} files, ${jobs} at a time`);
  let next = 0, shown = 0;
  const show = (i, r) => { process.stdout.write(`[${i + 1}/${files.length}] ` + r.out);
    if (r.died) { console.log(`FAIL  ${files[i]}  (the test process died${r.why})`); if (r.err) console.log('   ' + r.err.replace(/\n/g, '\n   ')); } };
  // results are printed in file order as soon as every earlier file has finished, so the log reads the same as before
  const flush = () => { while (shown < files.length && results[shown] && !(results[shown].fail && retry)) show(shown, results[shown++]); };
  const worker = async () => { while (next < files.length) { const i = next++; results[i] = await runFile(files[i], jobs === 1);
    if (jobs === 1 && results[i].fail && retry) { const again = await runFile(files[i], true); if (!again.fail) { flaky.push(files[i]); again.out = again.out.replace(/^PASS /, 'FLAKY'); results[i] = again; } else results[i] = again; results[i].retried = true; }
    if (jobs === 1) { show(i, results[i]); shown = i + 1; } else flush(); } };
  await Promise.all(Array.from({ length: jobs }, worker));
  if (jobs > 1) { sweepBrowsers();
    // the failed ones once more, one at a time with nothing else running
    for (let i = shown; i < files.length; i++) { let r = results[i];
      if (r.fail && retry) { const again = await runFile(files[i], true); if (!again.fail) { flaky.push(files[i]); again.out = again.out.replace(/^PASS /, 'FLAKY'); } r = results[i] = again; }
      show(i, r); } }
  for (const r of results) { passed += r.pass; failed += r.fail; }
  results.forEach((r, i) => { if (r.fail) failedFiles.push(files[i]); });
  const mins = ((Date.now() - t0) / 60000).toFixed(1);
  console.log(`\n${passed} passed, ${failed} failed` + (flaky.length ? ` · flaky (passed on a second try): ${flaky.join(', ')}` : '') + ` · ${files.length} files in ${mins} min` + (jobs > 1 ? ` (${jobs} at a time)` : ''));
  if (failedFiles.length) console.log('failed files: ' + failedFiles.join(', ') + '   (npm test -- --failed runs just these)');
  try { fs.writeFileSync(LAST, JSON.stringify({ at: new Date().toISOString(), files: files.length, jobs, checksPassed: passed, checksFailed: failed, failed: failedFiles, flaky }, null, 1)); } catch (e) {}
  process.exit(failed ? 1 : 0);
})();

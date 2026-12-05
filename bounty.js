// Bug bounty: run the suite once per hidden bug (one switched on at a time) and once on the correct app.
// A bug is CAUGHT if some test fails with it on. A test that fails on the correct app is BROKEN (it expects something the spec never said).
const { spawnSync } = require('child_process'); const fs = require('fs'); const path = require('path');
const BUGS = [
  { id: 'fee', rule: 'R2', name: 'Service fee charged once per order', what: 'The fee should be $2.50 per ticket. With the bug it stays $2.50 however many tickets you buy.' },
  { id: 'limit', rule: 'R1', name: 'Limit off by one', what: 'Seven tickets should be refused. With the bug the app lets 7 through.' },
  { id: 'code', rule: 'R3', name: 'Discount code stacks', what: 'CAMP10 can only be applied once. With the bug a second click takes 20% off.' },
  { id: 'email', rule: 'R5', name: 'Email without a dot accepted', what: 'sam@campus should be refused. With the bug it checks out.' },
  { id: 'remaining', rule: 'R6', name: 'Remaining count never drops', what: 'After buying tickets the "left" count should fall. With the bug it stays the same.' },
];
function runSuite(bugs) {
  const out = path.join(__dirname, 'results-' + (bugs || 'none') + '.json');
  spawnSync('npx', ['playwright', 'test', '--reporter=json'], { cwd: __dirname, env: { ...process.env, BUGS: bugs, CHROME_PATH: '/usr/bin/google-chrome', PLAYWRIGHT_JSON_OUTPUT_NAME: out }, encoding: 'utf8' });
  const j = JSON.parse(fs.readFileSync(out, 'utf8')); const tests = [];
  const walk = s => {
    for (const sp of (s.specs || [])) for (const t of sp.tests) {
      const r = t.results[0]; const msg = ((r.error && r.error.message) || '').replace(/\u001b\[[0-9;]*m/g, '');
      tests.push({ title: sp.title, status: r.status, error: msg.split('\n').filter(l => /Expected|Received|expect\(/.test(l)).join(' | ').slice(0, 300), shot: ((r.attachments || []).find(x => x.name === 'screenshot') || {}).path });
    }
    (s.suites || []).forEach(walk);
  };
  walk(j);
  return tests;
}
const base = runSuite(''); const broken = base.filter(t => t.status !== 'passed');
const board = { generated: new Date().toISOString(), total: base.length, tests: base.map(t => t.title), broken: broken.map(t => t.title), bugs: [] };
for (const b of BUGS) {
  const res = runSuite(b.id); const failed = res.filter(t => t.status !== 'passed');
  let shot = null; if (failed[0] && failed[0].shot) { shot = `shots/${b.id}.png`; fs.copyFileSync(failed[0].shot, path.join(__dirname, 'console', shot)); }
  board.bugs.push({ ...b, caught: failed.length > 0, caughtBy: failed.map(t => ({ title: t.title, error: t.error })), shot });
}
board.score = board.bugs.filter(b => b.caught).length;
fs.writeFileSync(path.join(__dirname, 'console/scoreboard.js'), 'window.BOARD=' + JSON.stringify(board) + ';');
console.log(`caught ${board.score}/${BUGS.length}, broken tests ${board.broken.length}, tests ${board.total}`);

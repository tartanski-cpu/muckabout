// Desktop hints (ui/hints.js): walk up to a machine and the bar says how to get in; E gets in; then it says how to start
// the engine, take the park brake off and drive. A gamepad touched switches the hints to its buttons. Hidden in the menu.
import { harness } from './lib.mjs';

const { open, check, done } = await harness();
try {
  const page = await open('?worker=0&hints=1&start=0');
  await page.waitForFunction(() => typeof __game.machine === 'function' && __game.play?.hints, null, { timeout: 60000 });
  const frames = (n = 6) => page.evaluate((n) => new Promise((res) => { let k = 0; const f = () => (++k >= n ? res() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
  const bar = async () => { await frames(14); return page.evaluate(() => { const el = document.getElementById('hints'); return el.style.display === 'none' ? '' : el.textContent; }); };

  // far from everything: no machine hint
  await page.evaluate(() => { const g = __game; g.play.player.place(g.machine('dozer').position.x + 40, g.machine('dozer').position.z + 40, 0); });
  check(!/get in/.test(await bar()), 'far from the machines: nothing about getting in');
  // beside the dozer
  await page.evaluate(() => { const g = __game, p = g.machine('dozer').position; g.play.player.place(p.x - 3, p.z, 0); });
  const t0 = await bar();
  check(/E\s*get in the bulldozer/.test(t0), `beside the dozer: "${t0}"`);
  await page.screenshot({ path: 'shots/hints_near.png' });
  await page.keyboard.press('e'); await frames(4);
  check(await page.evaluate(() => __game.play.player.machine?.id === 'dozer'), 'E gets in');
  const t1 = await bar();
  check(/Enter\s*start the engine/.test(t1) && /W\s*\/\s*S\s*drive/.test(t1) && /ripper/.test(t1), `seated, engine off: "${t1}"`);
  await page.screenshot({ path: 'shots/hints_seated.png' });
  await page.keyboard.press('Enter'); const t2 = await bar();
  check(/P\s*take the park brake off/.test(t2), `engine on: "${t2}"`);
  await page.keyboard.press('p'); const t3 = await bar();
  check(!/park brake off|start the engine/.test(t3) && /drive/.test(t3), `park brake off: "${t3}"`);
  // a gamepad, touched: its buttons
  await page.evaluate(() => { const b = Array.from({ length: 17 }, () => ({ value: 0, pressed: false })); b[0] = { value: 1, pressed: true }; __game.play.pad.fake = { connected: true, mapping: 'standard', axes: [0, 0, 0, 0], buttons: b }; });
  await frames(3); await page.evaluate(() => { __game.play.pad.fake.buttons[0] = { value: 0, pressed: false }; });
  const t4 = await bar();
  check(/RT\s*go/.test(t4) && /LB\s*\+ right stick blade/.test(t4), `gamepad: "${t4}"`);
  await page.keyboard.press('q'); await page.evaluate(() => { __game.play.pad.fake = null; });
  // the menu covers it; / hides it
  await page.evaluate(() => __game.menu?.show()); check((await bar()) === '', 'hidden while the menu is open');
  await page.evaluate(() => __game.menu?.hide());
  await page.keyboard.press('/'); check((await bar()) === '', '/ hides the hints');
  await page.keyboard.press('/'); check((await bar()) !== '', 'and / brings them back');
  check(!page.errs.length, `no errors (${page.errs.join('; ')})`);
} catch (e) { check(false, String(e.stack || e)); }
await done();

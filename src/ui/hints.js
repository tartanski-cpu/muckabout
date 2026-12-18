// Contextual hints for desktop players: a line or two at the bottom of the screen saying what to press next, for the
// keyboard and mouse or the gamepad, whichever was used last. Walk up to a machine and it says how to get in; in the
// seat, how to start it, take the park brake off and drive; point at a control, what clicking or dragging it does;
// carry a hand tool, how to use and put it down. The full list stays under Controls on the start page (Esc).
//   hintLines(ctx)   pure: what to say. Keys are written [like this] and drawn as key caps.
//   Hints            the bar in the page (#hints): shown on the desktop only, not in VR or over the menu. `/` hides it.
// The driving reference (keys for the pedals, the implement, the switches) shows for the first REF_S seconds in each
// machine and while standing about at the start; the next-step hints (get in, start, park brake, upright) always do.

export const REF_S = 25;
const PAD_FN = { boom: 'boom', bucket: 'bucket', lift: 'blade up/down', tilt: 'blade tilt', tip: 'bed', slew: 'swing', dipper: 'dipper', hoeBoom: 'hoe boom', hoeBucket: 'hoe bucket' };
const fnName = (f) => PAD_FN[f] || f;
/** "boom / bucket" from a machine's stick map entry ({x: [fn, sign], y: [fn, sign]}). */
const stickFns = (s) => (s ? [s.y?.[0], s.x?.[0]].filter(Boolean).map(fnName).join(' / ') : '');
const lc = (s) => (s || '').toLowerCase().replace(/\s+/g, ' ').trim();

/**
 * @param {object} c
 * @param {'kb'|'pad'} c.device
 * @param {object} [c.seated]  {name, engine, park, tipped, rear, tracks, keyHelp, keyHelpRear, range, grade, swivel, sticks, sticksRear, ref}
 * @param {object} [c.near]    {name, taken}: the machine close enough to get into
 * @param {object} [c.hover]   {type, kind, label, carried, name}: the control under the mouse
 * @param {string} [c.carry]   the hand tool being carried: shovel, stake, hook
 * @param {boolean} [c.walkRef] show how to walk
 * @returns {string[]}
 */
export function hintLines(c) {
  const kb = c.device !== 'pad', out = [];
  if (c.seated) {
    const m = c.seated;
    if (kb && c.hover) out.push(hoverLine(c.hover));
    if (m.tipped) out.push(kb ? '[R] stand the machine back on its wheels' : 'hold [View] to stand the machine back on its wheels');
    else if (!m.engine) out.push(kb ? '[Enter] start the engine' : '[RT] pull away: the engine starts by itself · [LB]+[A] engine on');
    else if (m.park) out.push(kb ? '[P] take the park brake off' : '[RT] pull away: the park brake comes off · [B] park brake');
    if (m.ref) {
      if (kb) {
        if (m.rear && m.keyHelpRear) out.push(m.keyHelpRear);
        else {
          out.push(m.tracks ? '[W]/[S] drive · [A]/[D] turn' : '[W]/[S] drive · [A]/[D] steer · [Space] brake');
          if (m.keyHelp) out.push(m.keyHelp);
        }
        out.push(['[Q] get out', '[V] outside view', '[T]/[G] throttle', m.range && '[U] travel gear', m.grade && '[Y] auto level', m.swivel && '[B] turn the seat round'].filter(Boolean).join(' · '));
      } else {
        if (m.rear) out.push(`left stick ${stickFns(m.sticksRear?.left)} · hold [LB] + right stick ${stickFns(m.sticksRear?.right)}`);
        else out.push(`[RT] go · [LT] brake, then reverse · left stick ${m.tracks ? 'drive' : 'steer'} · hold [LB] + right stick ${stickFns(m.sticks?.right)}`);
        out.push(['[X] get out', 'right stick look · click: outside view', '[RB]/[LB] throttle', m.range && 'left stick click: travel gear', m.swivel && '[Y] turn the seat round'].filter(Boolean).join(' · '));
      }
    }
    return out.filter(Boolean);
  }
  // on foot
  if (c.carry) return [carryLine(c.carry)];
  if (kb && c.hover) out.push(hoverLine(c.hover));
  if (c.near && !(kb && c.hover?.type === 'handrail')) {
    if (c.near.taken) out.push(`Someone is driving the ${lc(c.near.name)}`);
    else out.push(kb ? `[E] get in the ${lc(c.near.name)} (or click a handrail)` : `[X] get in the ${lc(c.near.name)}`);
  }
  if (c.walkRef) out.push(kb ? '[W][A][S][D] walk · [Shift] run · drag to look · [C] crouch · [1]–[4] jump into a machine' : 'left stick walk · [RT] run · right stick look · [A] crouch · [X] get in the nearest machine');
  return out.filter(Boolean);
}

function hoverLine(h) {
  if (h.carried) return `[Click] pick up the ${h.name}`;
  if (h.type === 'handrail') return '[Click] climb in';
  const [head, ...how] = (h.label || '').split(/\s+(?=\w+:)/); // "PARK  push: off", "LOADER  back: raise  left: curl"
  const side = head.match(/^([LR]):\s*(.*)/); // the backhoe's hoe sticks: "L: SWING / BOOM"
  if (side) return `[Drag] the ${side[1] === 'L' ? 'left' : 'right'} hoe stick: ${lc(side[2])}`;
  const what = (lc(head) || lc(h.name)).replace(/^l /, 'left ').replace(/^r /, 'right ');
  if (h.type === 'key') return '[Click] the key: engine on / off';
  if (h.type === 'wheel') return '[Drag] round the rim to steer';
  if (h.kind === 'press') return `[Click] ${what}`;
  if (h.name === 'shuttle') return '[Drag] the shuttle: up forward, down reverse';
  const say = how.map((x) => lc(x).replace(/^push:/, 'drag up:').replace(/^back:/, 'drag down:').replace(/^left:/, 'drag left:')).join(', ');
  return `[Drag] the ${what} (${say || 'up pushes it forward'})`;
}

function carryLine(name) {
  if (name === 'shovel') return 'Look at the ground and walk forward to dig · [Wheel] deeper / shallower · [Right-click] throw the soil · [Click] put it down';
  if (name === 'stake') return 'Look where it goes · [Right-click] string line: level / slope · [Click] put it down';
  return 'Look where it goes · [Click] put it down';
}

const esc = (s) => s.replace(/[&<>]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[ch]);
/** A hint line as HTML: [Key] → a key cap. */
export function hintHTML(line) { return esc(line).replace(/\[([^\]]+)\]/g, '<span class="k">$1</span>'); }

export class Hints {
  constructor(game) {
    this.game = game; this.el = document.getElementById('hints'); this.lines = []; this.html = null;
    const q = new URLSearchParams(location.search);
    this.on = q.get('hints') === '1' || (q.get('hints') !== '0' && !navigator.webdriver); // the scripted runs and screenshot tools see the game unless they ask
  }
  toggle() { this.on = !this.on; this.reset?.(); this.show(this.lines); }
  show(lines) {
    this.lines = lines; if (!this.el) return;
    const vis = this.on && lines.length && !this.game.renderer.xr.isPresenting && !this.game.menu?.open;
    const html = vis ? lines.map((l) => `<div>${hintHTML(l)}</div>`).join('') : '';
    if (html !== this.html) { this.html = html; this.el.innerHTML = html; this.el.style.display = html ? '' : 'none'; }
  }
}

import { describe, it, expect } from 'vitest';
import { hintLines, hintHTML } from '../src/ui/hints.js';
import { DEFS } from '../machines/index.js';

const seat = (id, o = {}) => { const d = DEFS[id]; return { name: d.name, engine: true, park: false, tipped: false, rear: false, tracks: d.drive.type === 'tracks', keyHelp: d.keyHelp, keyHelpRear: d.keyHelpRear, range: true, grade: id === 'dozer', swivel: id === 'backhoe', sticks: d.sticks, sticksRear: d.sticksRear, ref: true, ...o }; };

describe('desktop hints', () => {
  it('on foot beside a machine: how to get in, for the device in hand', () => {
    expect(hintLines({ device: 'kb', near: { name: 'Bulldozer' } })[0]).toMatch(/\[E\] get in the bulldozer/);
    expect(hintLines({ device: 'pad', near: { name: 'Bulldozer' } })[0]).toMatch(/\[X\] get in the bulldozer/);
    expect(hintLines({ device: 'kb', near: { name: 'Dumper', taken: true } })[0]).toMatch(/Someone is driving/);
    expect(hintLines({ device: 'kb' })).toEqual([]);
  });
  it('seated: start the engine, then the park brake, then drive', () => {
    expect(hintLines({ device: 'kb', seated: seat('loader', { engine: false, park: true }) })[0]).toBe('[Enter] start the engine');
    expect(hintLines({ device: 'kb', seated: seat('loader', { park: true }) })[0]).toBe('[P] take the park brake off');
    expect(hintLines({ device: 'pad', seated: seat('loader', { engine: false }) })[0]).toMatch(/^\[RT\] pull away/);
    const drive = hintLines({ device: 'kb', seated: seat('loader') });
    expect(drive[0]).toMatch(/\[W\]\/\[S\] drive/); expect(drive[1]).toMatch(/\[I\]\/\[K\] boom/);
    expect(hintLines({ device: 'pad', seated: seat('dozer') })[0]).toMatch(/left stick drive · hold \[LB\] \+ right stick blade up\/down \/ blade tilt/);
  });
  it('the driving reference goes after a while; next steps and the upright hint stay', () => {
    expect(hintLines({ device: 'kb', seated: seat('loader', { ref: false }) })).toEqual([]);
    expect(hintLines({ device: 'kb', seated: seat('loader', { ref: false, engine: false }) })).toEqual(['[Enter] start the engine']);
    expect(hintLines({ device: 'kb', seated: seat('loader', { ref: false, tipped: true }) })[0]).toMatch(/\[R\] stand/);
  });
  it('backhoe facing the rear: the hoe keys', () => {
    expect(hintLines({ device: 'kb', seated: seat('backhoe', { rear: true }) })[0]).toMatch(/\[W\]\/\[S\] dipper/);
    expect(hintLines({ device: 'pad', seated: seat('backhoe', { rear: true }) })[0]).toMatch(/left stick dipper \/ swing/);
  });
  it('what the mouse is on, and what is carried', () => {
    expect(hintLines({ device: 'kb', hover: { type: 'handrail' }, near: { name: 'Bulldozer' } })).toEqual(['[Click] climb in']);
    expect(hintLines({ device: 'kb', seated: seat('dozer', { ref: false }), hover: { type: 'lever', label: 'RIPPER push: down', name: 'ripper' } })[0]).toBe('[Drag] the ripper (drag up: down)');
    expect(hintLines({ device: 'kb', seated: seat('dozer', { ref: false }), hover: { type: 'toggle', kind: 'press', label: 'AUTO LEVEL' } })[0]).toBe('[Click] auto level');
    expect(hintLines({ device: 'kb', hover: { carried: true, name: 'shovel' } })[0]).toBe('[Click] pick up the shovel');
    expect(hintLines({ device: 'kb', carry: 'shovel' })[0]).toMatch(/\[Right-click\] throw/);
  });
  it('every machine file has key help with key caps', () => {
    for (const d of Object.values(DEFS)) expect(d.keyHelp).toMatch(/\[[A-Z]\]/);
    expect(hintHTML('[E] get in <b>')).toBe('<span class="k">E</span> get in &lt;b&gt;');
  });
});

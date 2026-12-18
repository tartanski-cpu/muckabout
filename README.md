# Muck About

A WebXR earthmoving sandbox for standalone Meta Quest: drive machines from inside the cab with physical levers and wheels, on fully deformable ground. Spec and milestones: [docs/mvp-spec.md](docs/mvp-spec.md).

**State: M0–M6 are implemented and pass their automated tests on a desktop. Nothing has been run on a headset yet.** What to check on the Quest is listed in [docs/quest-test-checklist.md](docs/quest-test-checklist.md); known gaps are at the end of this file.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
npm test           # unit tests (vitest): terrain, river, machines, net codec
npm run test:e2e   # scripted headless browser runs (needs `npm run build` first; screenshots in shots/)
```

The page opens on a start menu (`src/ui/start.js`): **Play on this computer** (mouse, keys or a gamepad), **Enter VR** (offered only when the browser can open a headset), co-op, the saved site, graphics quality and the controls. `Esc` brings it back while playing.

On the desktop a hint bar at the bottom of the screen (`src/ui/hints.js`) says what to press next, for the keyboard and mouse or the gamepad, whichever was touched last: beside a machine, how to get in (`E`, or `X` on a pad); in the seat, how to start it, take the park brake off and drive, and the machine's own keys for the first 25 s in it; over a control, what clicking or dragging it does; carrying a hand tool, how to use and put it down; tipped over, how to stand it back up. `/` hides it. It is not shown in VR or over the menu, nor under automation unless the address has `?hints=1` (`tests/e2e/hints.mjs`).

On a Quest, open the GitHub Pages URL in the Quest Browser and press *Enter VR*. For local iteration, WebXR needs HTTPS or localhost: with the headset on USB, `adb reverse tcp:5173 tcp:5173` and open `http://localhost:5173` in the headset.

`.github/workflows/ci.yml` builds and tests every push and deploys `dist/` to GitHub Pages from the repository's default branch (Settings → Pages → Source: GitHub Actions).

Pages and switches:

| URL | What |
|---|---|
| `/` | the game: full map, river, four machines |
| `/?physics=rapier` | start on the Rapier vehicle model instead of the custom one |
| `/?stress=1` | the same with scripted drivers on all four machines and the clod budget held full |
| `/?map=test` | small 40 m test patch (no river) |
| `/?map=valley` | the 192 × 288 m valley round today's map (`src/terrain/valley.js`, `docs/valley-layout.md`): stream, gully, road in, old quarry, tip and pond, spoil heaps |
| `/?worker=0` | terrain on the main thread instead of the worker (what the tests fast-forward) |
| `/?host=1` · `/?join=12345` | two-player co-op; add `&net=bc` to link two tabs of one browser without the internet |
| `/?scene=stress` | terrain-only stress scene (ghost buckets) |
| `/poc.html` | the original proof of concept |

## Two vehicle models, switchable

Every machine can run on either of two models, and you can flip between them while driving to compare:

- **Custom** (the default): the proof of concept's hand-written approach, extended to all four machines. Speed and heading are integrated directly (articulated, front-steer or skid-steer), and the chassis rides a plane fitted through the ground under its wheels with a little suspension lag. Nothing bounces, tips over or fights a solver. Machines stop dead against each other rather than shoving.
- **Rapier**: rigid bodies with spring suspension and tyre forces. Machines can pitch, roll over, push each other and get stuck.

Switch: the **Physics** button under Extras on the start page; on desktop also `M`. The custom model carries its body on three damped springs (pitch, roll, heave; `sprung` in each machine's JSON), so it dips under braking, squats pulling away, leans out of turns and bounces over bumps as the rigid-body model does. The dash display shows which is active. `?physics=rapier` starts on Rapier. Hydraulics, digging, containers, sound and controls are identical in both.

## Playing

You start on foot in the yard. Walk with the left stick, snap-turn with the right. Grab a machine's yellow handrail to climb in.

Everything in the cab is physical: reach, squeeze the grip, move your hand. The glove snaps to the handle while you hold it. Buttons and rockers are poked (or trigger while touching).

- **Pedals:** feet aren't tracked, so while a hand is on any control its trigger is a pedal: right = accelerator, left = brake (decelerator on the dozer). There's a placard in each cab.
- **To move off:** turn the key (grab it and twist clockwise, or grab and let go), poke the park brake off, push the shuttle lever to F, squeeze the right trigger.
- **Buttons:** `Y` get out · `B` recentre seat · `A` horn · `X` perf HUD (left wrist) · right stick click (seated) horizon lock · left stick held in for a second (seated) stands a rolled or stuck machine back on its wheels where it is. The demo drivers (all four machines working by themselves) are under Extras on the start page; they run on a page of their own that neither loads nor saves your site.
- **Stick assist** rocker on the dash (off by default) lets the thumbsticks drive.

| Machine | Controls |
|---|---|
| Wheel loader | steering wheel · loader joystick (back: raise, left: curl) · R/N/F shuttle · hand throttle · park brake · key |
| Dumper | steering wheel · shuttle · hand throttle · tipper lever (back: raise) · park brake · key |
| Bulldozer | two track levers (spring to neutral) · blade joystick (back: raise, sideways: tilt) · ripper lever (push: down) · hand throttle · left trigger decelerator · key |
| Backhoe | front: wheel, shuttle, loader joystick · swivel-seat rocker → rear: two hoe joysticks (ISO: left = swing/dipper, right = boom/bucket), two stabiliser levers |

The job is on the clipboard in every cab: cut a road down the terraces, build a crossing (mud for bulk, gravel on top; mud alone washes out), get the dumper and loader across, haul 20 m³ of sand back to the hopper.

**On a PC, the mouse** works the cab's own controls (`src/xr/mouseHand.js`, driving the same interaction code as a VR hand): point at a lever, joystick, switch, key or the wheel and it lights up; drag it (mouse up pushes forward, in the seat's frame wherever you look) or click it. On foot, click a handrail to climb in, or click a hand tool to carry it: it stays in hand with the mouse free to look, goes where you look on the ground within reach (the shovel's blade just into the soil: walk forward to fill it, the wheel digs deeper), the right button is its trigger, and a click puts it down. Dragging where there is no control looks round. `tests/e2e/pc.mjs` drives a loader this way with real mouse events.

**Desktop keys:** `1`–`4` take a seat · `Q` get out · `Enter` ignition · `P` park brake · `W` `A` `S` `D` drive · `Space` brake · `T`/`G` throttle · `I` `K` `J` `L` hydraulics · `B` swivel (backhoe; then `W` `S` `A` `D` `I` `K` `J` `L` work the hoe, `N`/`M` legs) · `V` chase view · `R` reset machine · `X` stress test · `F` perf HUD · `O` horizon lock · drag to look.

**Playing together (up to four):** one presses *Host a game* on the start page and reads out the five-digit room number; the others type it and press *Join*. The host runs the world; the others see it about 0.15 s behind. A fifth is told the room is full. First into a seat owns that machine. If a player drops out (headset off, wifi blip, page reload) they are put back by themselves: the dash says RECONNECTING until they are, and a seat they were in is given back. If the host reloads its page it reopens the same room (the number is in its address) and the other player finds it again.

## Graphics quality

`src/render/quality.js`, chosen on the start page and remembered; `?quality=quest|pc|ultra` overrides. Only drawing changes, so players on different settings share a game.

- **Quest** (the default in a Quest's browser): no shadow maps, shade pools drawn in the ground shader. The 150 draw-call budget is for this one.
- **PC** (the default elsewhere): real sun shadows from the machines, players and hand tools (2048² over ±30 m round you, filtered in the ground shader), and the haze a little further off.
- **PC high**: a 4096² shadow map over ±45 m, the picture drawn at up to 1.5× the screen's resolution, haze further still.

`tests/e2e/start.mjs` checks the start page, that the shadows appear, and that the simulation is the same at every setting; it saves `shots/gfx_*.png`.

## Light and effects

- **Time of day**: golden hour by default, with day and dusk to switch to (`N` on desktop; on foot in VR, click the right stick). Each sets the sun, sky light, haze, a sky dome with sun glow and thin cloud, and how brightly lamps burn.
- **Machine lighting**: a soft pool of shade under each machine (drawn in the ground shader, not shadow maps), headlamp pools on the ground and glowing lamps at dusk, flashing beacons.
- **Effects** (`src/game/effects.js`, one instanced draw call): exhaust smoke that goes thick and black when the engine labours or is revved, with a cough on start-up; dust off tyres and tracks on dry ground, where a tool is cutting and where tipped material lands; white spray in the river; mud flung from a spinning tyre.

## The machine models

`tools/build_visuals.py` writes each machine's look into its JSON: 150–200 painted boxes and cylinders per machine, merged at load into one mesh per moving part, so detail costs almost nothing in draw calls. On top of that:

- **Pixel paint** (the style of SWVR's interiors: 64 px tiles at 64 px per metre, crisp): panel seams, rivets, scratches, tread plate, hazard stripes, louvred vents, maker's plates, warning labels and an instrument cluster, with rust blooms and streaks in patches and site mud thrown up over the lower panels.
- **Working hydraulics**: every ram is drawn stretched between its two mounting points each frame, so cylinders extend and swing with booms, buckets, blade, bed, legs and steering (two draw calls for all of them).
- **Parked machines baked** (`src/render/parked.js`): a machine that has stood still for a second with nobody in it is drawn as one world-space mesh per material, 4 draw calls instead of about 20, and drawn live again the frame anything on it moves. Cab controls stay live (they are drawn only within reach anyway).
- **Running tracks**: the dozer's grouser pads travel round the track loop at track speed.

`node tools/gallery.mjs [machine]` takes outside and cab screenshots after a change.

## How it is built

```
machines/*.json          one file per machine: masses, geometry, hydraulics, tools, containers, cab control layout
src/terrain/             core.js (layered heightfield, relaxation, cut/deposit/compact), water.js (water anywhere: river, springs, ponds; only wet tiles are stepped; erosion),
                         containers.js, clods.js, tool.js, maps.js, worker.js, client.js (worker / inline / remote)
src/vehicles/            physics.js (Rapier world), machine.js (generic machine from a definition), powertrain.js (engine,
                         governor, turbo: a torque balance that the pump and the drive load)
src/xr/                  input.js, interaction.js, hands.js, player.js, controls/ (lever, joystick, wheel, key, …)
src/render/              ground.js (height-texture displaced tiles), chips.js, water.js, clodMesh.js, containerMesh.js
src/audio/               dieselProcessor.js (the engine room, one AudioWorklet: diesel, turbo, fan, pump, relief valve, starter),
                         machineAudio.js (per-machine positional voices, soil, tracks, tyres, echo), hydraulic clunk/clank detection
tools/                   build_visuals.py, gallery.mjs, digshots.mjs, video.mjs; audiolab.mjs (the engine voice under Node, measured),
                         audiodemo.mjs (a machine's shift rendered to shots/engine_<machine>.wav)
src/net/                 transport.js (PeerJS / BroadcastChannel), terrainDelta.js, snapshot.js, session.js, avatar.js
src/game/                app.js (loop, perf, audit), autopilot.js (scripted drivers), hopper.js, checklist.js
src/scenes/              play.js (the game), stress.js (four-machine stress), ghostStress.js (terrain-only stress)
src/harness/             perf timers and the wrist HUD
src/poc/                 the original proof of concept
docs/terrain-design.md   data layouts, worker protocol, budget plan
```

Key decisions:

- **Ground** is a layered heightfield owned by a worker; material is only ever particles while airborne. Volume is audited end to end (ground + containers + clods + lost + compacted + washed) and the tests hold it constant.
- **Machines** have two interchangeable vehicle models (above). In the Rapier one they are rigid bodies; the ground is not a Rapier collider. Wheels and track contact points sample our terrain and apply spring and tyre forces. Articulated machines are two bodies and a motorised hinge. Booms, buckets, blades and beds are kinematic parts posed by hydraulic functions, with colliders that ride their body.
- **XR kit** follows the design of SWVR's controls (see file headers); it is a port, not a copy, because SWVR's files are tied to its vessel state.
- **Co-op** is host-authoritative: terrain deltas (changed cells, 1 cm, run-length), machine states at 20 Hz, cosmetic clods on the client.

`window.__game` is the test surface: `sim(n, fn)` fast-forward (inline terrain only), `audit()`, `machine(id)`, `autopilot`, `play` (player, input with fake hands, checklist, hopper, net).

## Gamepad (desktop)

An Xbox-layout pad works on the desktop page (press a button once so the browser reports it), laid out as in Farming Simulator (FS22/FS25 defaults): **RT** go, **LT** brake and then, at a stop, reverse; left stick steer (drives the dozer's tracks); right stick looks round (outside, it orbits the machine); right stick click switches between the cab and the outside view, d-pad up/down zoom out there; **X** get in or out; d-pad left/right previous/next machine; **Y** switch control group (the backhoe's seat: loader or hoe; from the rear seat the left stick works the hoe too); hold **LB** and the right stick works the bucket/blade/bed; tap **RB** / **LB** hand throttle up / down; **B** park brake; **A** horn; **LB**+**A** engine off/on. Pulling away starts the engine and takes the park brake off, as in Farming Simulator. Left stick click travel gear; hold **View** a second to stand the machine upright; **Menu** the menu. On foot the sticks walk and look, and **A** crouches.

## Gears and auto level

Each machine has two gears (`drive.high = [speed factor, pull factor]` in its file; `TRAVEL GEAR` switch, `U` on the desktop, left stick click on a gamepad). Low is the working gear. High is geared up for getting about: more top speed, about half the pull, and the converter locked up so more of the engine's power reaches the wheels at speed.

The dozer has `AUTO LEVEL` (`grade` in its file; `Y` on the desktop): the lift holds the blade's edge at the height it had when switched on, and the tilt keeps the edge level with the horizon. Moving the lift lever takes over and sets a new level.

## Saving

`src/game/save.js`: the site is saved in the browser (IndexedDB, one save per map) every minute, when the page is hidden or closed and when a VR session ends, and loaded at the start. It holds the ground and water (`TerrainCore.snapshot` / `restore`, through the worker), each machine's pose, hydraulics and loads, the hopper, the checklist, the hand tools and the player's position. `?new=1` or the "Start a new site" button forgets it; `?save=0` switches saving off (the browser tests use that). In co-op only the host saves.

**A valley each.** Sites have names: the start page's *Site* row picks one, makes a *New site…*, deletes one, or starts one again. The site last played opens next time. *Save to a file* writes the site as a small `.muck` file (`src/game/siteFile.js`, only the worked ground, gzipped); *Open a file* on another computer's start page brings it in under its own name, never over a site already there. `tests/e2e/sites.mjs` carries a site between two browser profiles.

| URL | |
|---|---|
| `/?new=1` | forget the saved site and start from the map as built |
| `/?site=Friends` | open (or start) the site of that name |
| `/?save=0` | no loading or saving |

## Backhoe control pattern

From the rear seat the hoe is worked in the **SAE backhoe pattern** by default: left hand swing and boom, right hand dipper and bucket. The `ISO PATTERN` switch in the cab gives the excavator pattern, with boom and dipper on the other hands. The machine file is written in ISO; `handSwap` names the two functions SAE exchanges (`readControls` in `src/scenes/play.js`). The front loader lever is the usual single lever: back raises, forward lowers, left rolls back, right dumps.

## Jobs: survey and grade

`src/game/jobs.js` (roadmap chapter 1). The first job is the **site-office pad**: a 10 × 6 m patch of the yard with an old heap of topsoil and a hollow, to be levelled to ±5 cm over 90 % of it. Its level is the ground's median height there, set once and saved.

- **On the ground:** the pad is drawn in cut and fill colours (red: too high, blue: too low, green: on grade), with a contour every 10 cm off grade and a pegged yellow edge.
- **On the clipboard:** the job card shows the spec, the share on grade, and the volume still to cut and to fill. When it is good enough it says so; once every machine has been off the pad for 5 s it is signed off and graded (A 97 %, B 93 %, C 90 %), and the **site office** appears on the pad (solid to machines). The clipboard then turns over to the MVP checklist.
- **The grading stakes** carry a level reading: CUT or FILL by so many centimetres, or ON GRADE, against the design; elsewhere the height.
- In co-op the host signs jobs off; everyone sees the design, the live score and the office.

`tests/e2e/grade.mjs`: a scripted dozer (blade lowered to the level, AUTO LEVEL on, rows across and off the far side) takes the pad from 36 % to over 90 % in two passes; it is not signed off while the dozer is on it; the grade, the office and the level survive a save.

## Hand tools

`src/game/handTools.js`: a shovel, two grading stakes with a level string line, and a tow chain, lying beside where you start. Grip to pick up. The shovel's blade is a small cutting edge like a bucket's: it takes soil from the ground and throws it off as clods, and its load is in the volume audit. The line runs level with the first stake's foot, with droppers coloured by how the ground stands against it. A hook let go at the end of a machine hitches there; a taut chain pulls on both machines (`Machine.tow`), and a hitched machine with its park brake off rolls free. In co-op there is one set, owned by the host: a player on a client carries a tool on their own screen and the host follows, digs with the shovel and hitches the hooks; a tool someone has cannot be taken (`tests/e2e/cooptools.mjs`).

Machines are drawn smoothly between simulation steps (`Game._blendPoses`): the sim runs at 60 steps a second whatever the display rate.

## Rock and the ripper

Rock (the valley's old quarry, and 1.5 m under its west hill) is solid: a bucket or blade takes only what lies on it, and feels it hard. The dozer's **ripper** (a single shank on the back; lever beside the blade joystick, push to lower; `Z`/`E` on the desktop) breaks rock into **shot rock** where it lies, as deep as the tooth reaches and less deep out to the sides (it breaks out at about 45°), without taking anything away, so the volume audit holds. Shot rock then digs, carries and tips like coarse gravel. Rip a few passes side by side before bringing the loader in. `tests/e2e/rip.mjs`.

## The bog

The middle terrace of the main map has a patch of **bog** (`map.bog` in `src/terrain/maps.js`; a small one on the test map too): a ninth soil material, deep wet mud. A wheel or track on it squeezes the mud out to the sides until it stands up to a metre deep in a rut (`TerrainCore._sink`), so nothing is compressed away and the volume audit still balances; being mud that stands at hardly any slope, the ruts close up again. It has little grip and drags hard, so wheeled machines crawl and the tracked dozer does better. It digs, carries, tips and slumps like any other soil.

## Sound

All sound is synthesised; there are no samples. The engine note is not mixed from inputs: it follows a small engine model.

- **`src/vehicles/powertrain.js`** balances torque on the flywheel every sim step. A governor with droop adds fuel as the engine falls below the speed the throttle asks for; boost lags behind fuel, and fuel is held back until boost arrives. So a sudden load makes the engine sag, puff black smoke, then pull back up as the turbo spools.
- **What loads it** (`Machine.pre`): the hydraulic pump (pressure x flow: raising a full bucket or body takes far more pressure than an empty one, lowering takes almost none, a ram held against its stop blows the relief valve at full pressure), the torque converter on wheeled machines (most when the machine is held back, as when driving into a pile), and the hydrostatic drive on the dozer (rising with the heap in front of the blade). A machine's `functions[].lifts` says which way is up and what it carries.
- **`src/audio/dieselProcessor.js`** plays that state: per-cylinder exhaust pulses through pipe resonators and a silencer that opens with load, combustion knock ringing the block, intake, a turbo whistle that follows boost, the fan, the pump's piston-pass whine that follows pressure, the relief squeal, the starter. Heard from the seat it is muffled with a cab boom. `engine.voice` in a machine file sets its size and pipe length.
- `node tools/audiolab.mjs` prints level and spectrum for each engine state; `node tools/audiodemo.mjs loader [cab]` runs a real machine through a shift and writes `shots/engine_loader.wav`. `tests/engineVoice.test.js` and `tests/powertrain.test.js` hold it to its behaviour.

## Known gaps and deviations from the spec

- **Not run on a Quest.** Frame rate, control reach and placement, hand fit and comfort are untested. Desktop numbers for the stress scene: terrain worker ≈ 0.6 ms a tick, main-thread sim ≈ 2 ms a frame, ~75–150 draw calls, ~230k triangles.
- **Co-op over the internet is only partly tested.** `tests/e2e/coop.mjs` (two tabs) and `tests/e2e/coop3.mjs` (three) drop and rejoin players every way they can between browser tabs; `tests/e2e/peer.mjs` runs real PeerJS and WebRTC against a matchmaking server on the build machine (`?broker=host:port`), including that server going away and coming back. PeerJS's public server, a home router and two headsets are not reachable from here. If the public server is down nobody new can join until it is back; players already in carry on. A client's own machine is drawn ahead of the host's last word (`src/net/predict.js`): carried forward by the measured round trip, with its boom, bucket, blade or bed moving at once with the lever; the host still decides where it really is.
- **Workboat World / SWVR code** could not be copied as-is (Workboat World is Godot; SWVR's controls depend on its vessel state). The interaction rules, grab maths, haptic values, locomotion numbers and network model are ported from SWVR. The avatar is a simple head, body and gloves.
- **Booms, buckets, blades, beds** are kinematic parts, not Rapier joints with motors. Only the articulation hinge is a real joint.
- **`diesel.dsp`** was not in the handover; the engine is a new AudioWorklet synth (see Sound below). It is tuned by measurement and spectrogram, not yet by ear on the headset.
- A held control lets go if your real hand strays more than 45 cm (the spec asks for a tolerance; SWVR never lets go by distance). Change `REACH.breakAway` in `src/xr/interaction.js`.
- The scripted loader-fills-dumper run is tuned on the Rapier model; on the custom model the loader fills the bed (better, in fact) but the scripted dumper does not finish its return trip because machines block rather than nudge each other.
- Not built: teleport locomotion, the WebGPU compute spike, particle slosh inside the bucket, control-ownership hand-off messages beyond "seat taken".
- The hoe bucket only cuts when its floor is more than ~7° off vertical, so stabbing straight down does nothing until you start to curl.

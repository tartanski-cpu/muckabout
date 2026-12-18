# Quest test checklist

Nothing below has been tried on a headset. Each item says what to do and what to tell Claude if it is wrong. Open the Pages URL in the Quest Browser.

## 1. First minute

1. Page loads and shows the yard, four machines, the hopper, the river in the distance. *If it stays on "Loading…" or shows "failed to start", read out the text bottom-left.*
2. Press **Enter VR**. You should be standing in the yard at your real height.
3. Look at your left wrist: the perf panel. Note **fps**, **worst frame ms**, and which bar is longest. `X` hides it.
4. Hands: orange gloves where your controllers are. *Are they rotated oddly or offset from your real hands?* (The 40° pitch is borrowed from SWVR.)
5. Walk with the left stick (push fully to run), snap-turn with the right. Does the ground height follow you down a bank?

## 2. Getting in and the cab

6. Walk to the **loader**, grab the yellow handrail (left side of the cab). You should land in the seat looking forward.
7. Is your head at a sensible driver's height? Press `B` to recentre. Sit down in real life and press `B` again.
8. Can you comfortably reach: steering wheel, loader joystick (right), shuttle lever and key on the dash, throttle and park brake (left)? *Tell me which are too far, too low or in the way; positions are one line each in `machines/*.json`.*
9. Are the labels readable? The trigger placard is gone and the instrument cluster has moved to the front right corner: is the view over the wheel clear now, in every machine? The dash readout is now up in the top right of the windscreen: readable there, or in the way?
10. Clipboard (left of the dash): grab it, bring it to your face, let go. Does it go back?

## 3. Driving the loader

11. Key: grab and twist clockwise (or grab and release). Engine cranks, then runs. *Sound: is it recognisably a diesel, or just noise? Too loud?*
12. Poke the park brake rocker off. Push the shuttle to F (you should feel a click).
13. Left hand on the wheel, right hand on the joystick, squeeze the right trigger: it should pull away. Left trigger brakes.
14. Steering: turn the wheel hand over hand. Does the glove stay on the rim? Does the machine articulate at a believable rate?
15. Joystick: back raises the boom, left curls the bucket. Hold a function against its stop: clank, thump in the hands, then a squeal.
16. Rev with the hand throttle: hydraulics should get noticeably faster.
17. Dig the gravel stockpile (east side of the yard): bucket flat, drive in, curl, lift. Does the bucket visibly fill? Does the machine bog and the engine lug?
18. Tip it out. Do the clods look right falling and does a heap form?
19. Does anything make you queasy? Try right-stick click (horizon lock) on a bank.

## 3b. Custom physics against Rapier

The game starts on the **custom** vehicle model (the proof of concept's style). On the start page, under Extras, press **Physics** to flip to Rapier and back (it used to be a left stick click, too easy to hit by accident); the dash display says which is on.

- Drive the same stretch on each: over a bank edge, across ruts, up to the stockpile. Which feels more like a heavy machine?
- Dig on each: does the custom one bog believably when the bucket is in the pile?
- Dozer on each at a terrace crest. On Rapier it can nose over and get stuck; on custom it should just follow the ground.
- Backhoe legs on each: both should lift the back end.
- On custom, drive into another machine: it should stop with a thump, not push it.
- Tell me which you want as the default for each machine; they can differ.

## 4. The other machines

20. **Dumper:** `Y` to get out, climb in. Drive it. Tipper lever back raises the bed. Load it with the loader (this needs two people or patience) and tip.
21. **Dozer:** two levers, both forward = forward, one forward = turn. Blade joystick back = raise. Cut a strip of topsoil; then try cutting into a terrace bank to start a ramp. Does it stall sensibly rather than stop dead or fly?
22. **Backhoe:** drive it like the loader. Poke **SWIVEL SEAT**: you should turn to face the rear. Two short levers lower the legs (push forward); the back should lift. Left stick swings and moves the dipper, right stick boom and bucket. Dig a hole and dump to the side.
23. On each: does anything feel wildly over- or under-powered, too fast or too slow?

## 5. The job

24. Cut a road from the yard down the three banks. Roughly how long does one bank take with the dozer?
25. At the river: push mud from the flats into the channel. Watch whether it washes away over a few minutes. Then cap a crossing with gravel hauled from the yard and see if it holds.
26. Drive the dumper and loader across. Do they bog in the mud and grip on the gravel?
27. Dig sand on the far side, haul it back, reverse the dumper up to the hopper wall and tip. Does the sign count up?
28. Does the clipboard tick items off at sensible moments?

## 6. Stress test (end of every milestone)

29. On the start page, under Extras, press **Watch the demo drivers** (the page reloads; your saved site is not touched), then Enter VR: all four machines start working on their own and gravel fountains out of the stockpile. Stand near them for a minute.
30. Read the wrist panel: fps, worst frame, and the `vehicles`, `terrain`, `upload`, `render` rows, plus `calls` and `tris`. **Target: 72 fps, worst frame under ~16 ms.** Send me the numbers.
31. If it is under 72: note whether it is `render` (too much to draw) or `vehicles`/`upload` (too much to compute).

## 7. Two players

32. Headset A: on the start page press **Host a game**; read the five-digit room number (also on the dash display once seated).
33. Headset B: type the number, press **Join**. *If it says it cannot reach the matchmaking server or the room, tell me the exact message.* This path is tested against a matchmaking server on the build machine, not over a real network.
34. Can you see each other (hard hat, body, gloves)? Do the other person's machines and digging appear, slightly delayed?
35. B drives a machine: how laggy does it feel? A tries to grab the same machine's handrail: should be refused with a buzz.
36. Take headset B off for 20 s and put it back on. Its dash should say RECONNECTING for a moment, then ROOM again, and it should be back in its seat able to drive. *Before, this locked the player out until a fresh join.*
36a. B: close the browser tab mid-game, open the game again and join the same number. Should get straight in, with the site as it stands.
36b. A (host): reload the page. The room number must be the same as before; B should say RECONNECTING and come back by itself within about 20 s. (A is back on its last save, a minute old at most.)
36c. Switch headset B's wifi off for 10 s and on again. Same recovery expected. If it never comes back, tell me what B's dash and start page say.
36d. Does B see A's digging as it happens, not only the big changes? (Small ground updates used to arrive unreadable over the internet link; fixed, but never seen on two headsets.)
36e. A third player (another headset, or a PC with the mouse) joins the same room. Does everyone see both others, and can all three drive at once? Drop the third one's wifi: when it comes back, there should be one figure of it, not two.
36g. As a client (B), drive a machine and work its boom: does it answer the lever at once now, and does it ever jump or slide back noticeably when the host corrects it (into a pile, against another machine)?
36h. B picks up the shovel and digs: does A see the soil go, and the shovel in B's hand? Can A take it while B has it (should not)?
36i. The start page in the Quest browser: is *Enter VR* lit, and does it go straight into VR? Is the graphics setting on *Quest*?
36f. On a PC in the same game: point at the loader's levers, key and wheel with the mouse and drag them (up pushes forward). Does it feel workable, and is anything impossible to reach or pick?

## 9. Survey and grade (chapter 1)

42. In the yard, south of the machines, the site-office pad is drawn on the ground: red heap, blue hollow, green round them, yellow edge. Is it readable from the dozer's seat? Too bright, too faint?
43. Grab the clipboard in any cab: the pad's job card. Does the share on grade move as you work?
44. Level it with the dozer (lower the blade to the level, AUTO LEVEL on). How long does it take you, and what grade do you get when you drive off?
45. Plant a grading stake on the heap: its tag should read CUT and a number. Can you read the tag from the seat?
46. When it is signed off the site office appears. Does it look right, and do the machines stop against it?

47. On the start page in the Quest browser: make a *New site…* called "Family". Is the name box usable with the Quest keyboard? Does the site you last played open next time?
48. *Save to a file* in the Quest browser: where does the file go, and can you find it again? (Downloads in the Quest browser may be awkward: tell me what happens.)

## 10. The valley and rock

49. Open `?map=valley`. Walk or drive out of today's map in any direction: is there a visible seam at its edge? Does the backdrop beyond the valley's edges look like more country, or like a wall?
50. Frame rate at the head of the valley looking south, and in the yard: tell me the numbers on the wrist HUD (`X`).
51. The stream: can you see it running, and does it look like water or like a wet stripe?
52. In the old quarry (west side, north of the yard): the dozer's blade should skid on the rock floor and take nothing. The **ripper lever** (right of the blade joystick, push to lower): can you reach it, and does ripping feel like hard work (the engine should labour)?

## 11. After the first valley session

53. The ripper lever has moved back (STICK ASSIST is now behind it): is it clear of the switches now?
54. Push a road across the stream west of the yard (by the quarry) again: does the dozer get across without piling up or sticking? (Clay over rock was being turned into rock, and rock stopped a blade dead; both fixed.)
55. Frame rate in the valley, in the yard and at the head of the valley: please read me the wrist HUD (`X`): the fps, and the "calls" and "tris" numbers. The Quest tier now draws less ground detail and fewer water triangles; if it still drops to 72, those numbers tell me whether it is the drawing or the simulation.
56. Parked machines are now drawn baked: about a second after a machine stops with nobody using it, it is drawn in 4 draw calls instead of about 20 (four machines in view: some 107 calls became 50 on the desktop). Look at the machines in the yard: does anything look different on a parked one (colours, outlines, the glass, the handrails, a load in the bucket)? Walk up and grab a handrail: does it still light up? Get in and drive off: is there any flicker or a frame where the machine jumps? The "calls" number on the wrist HUD in the yard: what is it now?
57. Parked machines no longer creep: they used to slide downhill a few millimetres a second on the yard's gentle slope with the brake on (10 cm a minute). Park on a slope and wait a minute: does it stay put? Does pulling away and stopping still feel the same (a braked wheel at a stop is now held by a stiff spring)?
58. Play sitting down (sofa or chair). Get out of a machine: are your eyes at standing height (about 1.65 m), not a metre off the ground? Then stand up for real and press **B** on foot: does it take your real height?
59. On foot, **A** crouches (eyes about 0.75 m off the ground) and **A** again stands you back up. Can you reach the tow chain's hook and the stakes on the ground while crouched? Is the drop comfortable, or would a quick fade be better than the instant change? Is A the right button, or would pulling the right stick back suit better?

## Things I already suspect

- Control positions are guesses made without seeing them in VR.
- The sound engine is new and tuned by measurement and spectrogram, never heard on the headset's speakers. See "Sound" below.
- The dozer needs a careful driver at a bank crest: go over too fast and it noses down and cannot back out until you cut more.
- The loader spills roughly a third of each bucket when loading the dumper under the scripted driver; a human can place it better, but the reach is tight.

## 8. Light and effects (added after the first headset session)

37. Golden hour is the default. On foot, click the **right stick** to step through day → golden → dusk. Does each look right in the headset, and is anything too dark to work in at dusk?
38. At dusk: do the lamps glow, the beacons flash, and the headlamp pool land on the ground ahead of a running machine?
39. Is there a soft patch of shade under each machine, and does it sit in the right place relative to the sun?
40. Exhaust: thin grey at idle, thick and black when you rev hard or push into a pile, a black cough on start-up. Too much, too little, wrong place?
41. Dust off the wheels on dry ground; spray in the river; mud off a spinning tyre in the mud flats; dust where a bucketful lands.
42. **Frame rate with all of this on**, standing near the four working machines in the stress test. It was a solid 90 before this pass.

## Digging and granules (new)

- Loader: lower the boom right down with the bucket flat and drive at flat ground. It should now bite about 30 cm and fill, where before it skated. Too greedy? Does the machine bog down believably?
- Dozer: blade right down now cuts about 25 cm and the machine slows as the heap builds, down to a crawl with a big heap. Feather the blade up to keep moving. Is that the right amount of material, and the right amount of slowing?
- Chunks should tumble in front of the cutting edge while it is pushing soil, and the bucket and bed now show a heap of lumps rather than a smooth surface. Is it clear when the bucket is full? Does the frame rate hold with a full dumper bed in view?

## Sound (new engine)

Listen for each of these, from the seat and standing beside the machine. For each: is it there, is it believable, is it too loud or too quiet against the rest?

- Start: starter whine, the engine catching, settling to a lumpy idle with diesel clatter. Key off: it should run down, not cut dead.
- Throttle up with no load, then back: the note should rise and fall without sounding like a synthesiser sweep.
- Raise the empty boom, then raise it with a full bucket: the pump whine and the engine should both work noticeably harder with the load. Lowering should be nearly free.
- Hold a lever against its stop: relief squeal, engine pulled down, and it should recover the moment you let go.
- Drive the loader hard into the stockpile: revs sag, the exhaust barks, a puff of black smoke, the turbo whistle rises, then it steadies. Come off the pedal: it should come back up.
- Dozer with the blade in: the same, building as the heap builds.
- From the seat the engine should be duller and boomier than from outside; step out and it should open up. Walk away: it should get duller with distance, with a faint echo.
- Wheeled machines: tyre roar and a transmission whine rising with speed. Dozer: track slap and squeak.
- Each machine should sound like a different engine (the dozer biggest and slowest, the backhoe a smaller four-cylinder).
- With all four engines running, does the frame rate hold? (Each engine is one audio worklet.)
- On the headset's own speakers there is little bass: can you still hear the idle clearly?

## Avatars and vehicle look (new)

- Two-player: the other player is now a full figure as in SWVR (head with a face and hat, torso, arms with elbows, the faceted hands, legs). Standing: do the feet sit on the ground and the arms follow the hands believably? In a cab: do they sit, with the hands on the controls? Each player should get a different outfit.
- Vehicles are cel shaded with a dark outline; nothing else is. Is the outline the right weight up close in the cab and from 20 m? Any flicker or gaps at panel corners? Does the frame rate hold with four machines in view (the outline draws each machine part twice)?
- Pushed soil: the granules ahead of the blade should travel with it, roll forward, and sink into the heap about two seconds after you stop. Granule size right?

## Getting about (new)

- On foot, squeeze a grip on thin air and pull: the world should move with your hand, in all three directions, straight through the machines. Let go: you stay at the height you pulled yourself to. Push the left stick to walk: you settle back onto the ground.
- Both grips: pull and twist to turn yourself. Comfortable, or does it need a dead zone?
- A grip squeezed near a handrail or a control should still take hold of it, not the world. Any place where you grab the world when you meant to grab a lever?
- Seated: push the left stick sideways for a 30° turn in the seat (B recentres). The left stick's forward and back still works the boom, blade or bed; its sideways push no longer curls the bucket or tilts the blade (the right stick does). Is that the right trade?
- On foot the right stick still snap-turns.

## The bog (new)

- On the middle terrace, east of the way down (a dark patch about 26 m by 10 m), is deep wet mud. Drive the loader in: the wheels should sink about 30 cm and the machine should slow to a crawl, engine working hard. Can you still get out? Is it too punishing, or not enough?
- The dozer should keep going through it at a slow walk where the wheeled machines nearly stop.
- The ruts should slowly close up after you have gone. Too fast, too slow?
- It is soil like the rest: dig it with the loader or the hoe, carry it, tip it somewhere else. A heap of it should slump almost flat. Tipping gravel or clay into the bog to make a firm crossing should work, as at the ford.
- Does the frame rate hold while a machine churns through it?

## Hand tools (new)

They lie on the ground beside where you start (shovel, two stakes, a chain with two hooks). Grip to pick one up; let go to put it down.

- Shovel: hold it and push the blade into the ground ahead of you. It should take a shovelful (a lump shows on the blade, and you feel it in the controller). Turn it over, or squeeze the trigger, to throw the soil off. Is the reach right? Is the blade angle comfortable, or does it need to dip more or less? Let go: it should stand in the ground.
- Grading stakes: carry the red-topped one to where the ground is right and let go; it plants itself. Plant the blue one some metres away. A pink level line runs between them at the height of the red stake's top, with droppers to the ground every half metre: green where the ground is level with the red stake's foot, red where it is high, blue where it is low. Readable from a cab? Is 4 cm the right tolerance for green?
- Tow chain: carry a hook to the back of one machine and let go near the middle of its rear; it should hitch. Hitch the other hook to the front of a machine stuck in the bog, release that machine's park brake, then drive the first one off. The chain is 7 m. Does it take up smoothly, or snatch? Does the stuck machine come out?
- Any time you grab the world when you meant to grab a tool, or a tool when you meant a lever?

## Comfort (new)

- Turning any vehicle: the world should now sweep past smoothly at the headset's frame rate. Before, the machines moved 60 times a second under a 90 Hz display, which looked like a low frame rate. Is the judder gone on the wheeled machines and on the dozer? On both physics models?
- Steering wheels are higher, nearer and clear of the dash; the dozer's track levers are 12 cm higher; the wipers are gone from every windscreen. Reach and height right now?

## Backhoe control pattern (changed)

- From the rear seat the hoe's joysticks are now in the SAE backhoe pattern: left hand swing (left/right) and boom (back = up), right hand dipper (forward = out) and bucket (left = curl, right = dump). Is that what you expected from a real backhoe loader?
- The ISO PATTERN switch between the two sticks swaps boom and dipper between the hands (the excavator layout). Does it flip cleanly?
- The controller thumbsticks follow the same pattern as the levers.

## Shaking a load out, and driving off an edge (new)

- Soil clinging in a part-tipped bucket: flick the bucket lever back and forth quickly (two or three reversals) and it should come loose and fall out. The same with the dumper's tip lever. Does it take about the right effort? Does a load ever shake out when you did not mean it to (hard driving over rough ground on the Rapier model)?
- Drive a loader fast off a terrace edge, bucket low. Before, the bucket buried itself and threw up a mound taller than the cab. Now the bucket should dig in no more than about 60 cm and then carry the nose. Still able to make a crater?
- The same limit applies to the dozer blade: held right down on a long push, it should no longer bury the machine in its own trench.

## Saving (new)

- Do some work (dig, move machines, load the dumper), then close the browser tab or leave VR. Come back: the site should be as you left it, with "SITE LOADED FROM YOUR LAST VISIT" on the wrist panel. Machines come back with engines off and park brakes on.
- It saves by itself every minute, when you leave VR and when the page is hidden. Does the frame rate hitch when it saves? (The ground is copied out of its worker each time.)
- To start again: on the desktop page, "Start a new site" in the help panel, or add `?new=1` to the address. There is no button for it in VR yet.
- The save lives in the Quest browser's storage for this site: clearing browsing data removes it, and it does not follow you to another device.

## Dozer auto level and gears (new)

- Dozer, AUTO LEVEL switch on the right console (green "AUTO LEVEL" on the dash when on). Put the blade's edge where you want the ground, switch it on, and track across humps and hollows: the lift should work by itself to hold the edge at that height, and the tilt to keep it level with the horizon. Does the ground come out flat? Does the blade hunt up and down?
- With it on, move the lift lever: you take over, and where you leave the blade is the new level. Natural, or should it need switching off and on?
- Every machine: TRAVEL GEAR switch on the left console (the dash shows F1 or F2). In the travel gear it should be clearly faster on a long run and noticeably weaker: slower off the line, poor at pushing into a pile or climbing a bank. Top speeds on the custom model: loader 14 then 22 km/h, dumper 17 then 28, backhoe 15 then 24, dozer 11 then 16. Enough for getting about? Too fast to be comfortable in VR?
- Is a switch the right control, or would you rather a lever?

## Sloped grading line (new)

- With either stake in your hand, squeeze the trigger: the string turns from pink (level) to orange (sloped) and you feel a click. Sloped, it runs from the top of one stake to the top of the other, and the droppers are coloured against the straight grade between the two stakes' feet. Plant one stake at the bottom of where a ramp should start and the other at the top: red droppers are ground to cut, blue ground to fill.
- Is the trigger a natural way to switch, or do you switch it by accident while carrying a stake?
- The choice is saved with the site.


## Soil round the dozer blade (new: replaces "Dozer digging down")

What changed is in `docs/blade-soil.md`. None of it has been seen in a headset.

- **Virgin flat ground, a shallow cut (AUTO LEVEL helps):** the heap now builds right against the blade, not 0.7 m out in front, and nothing comes off the ends until it is about as high as the blade (around 2 machine lengths). Then low windrows (20–40 cm) should run off both ends, right beside them. Does the bow wave still look as good as it did? The granules now sit closer to the blade too.
- **Digging deeper, blade held right down:** it no longer dives to the rock in one go. The blade fills, the machine slows to a crawl and, if you hold it there, stalls with the tracks slipping. Lift a little and it moves on, dropping some of its load. Windrows should hug the blade ends, not stand as tall cones a couple of metres out. Does the slowing and stalling feel right, or too soon?
- **A slot:** cut a few passes in the same line so the windrows build into walls. The load should stay in front of the blade instead of spilling, and the machine should carry more before it slows. Push it out of the end of the slot.
- **Driving into an existing pile** (a heap you have already pushed up, or the spoil heaps in the valley): with the blade at ground level the machine should bog right down at the pile face, not drive on at speed. The granules should stay in a band against the blade, with a few lumps rolling down the pile face onto it and a puff of dust as it hits. Nothing should be flung out across the pile. With the blade raised, the pile now drifts under it and you climb onto it: that is how a stockpile is ridden up, and is meant.
- **Overfull:** soil standing well above the blade top now topples over it and lands between the blade and the tracks. Is that visible from the seat? Does the machine riding up onto it feel right?
- **Granules:** smaller now (mostly 5–8 cm, a few lumps to 15), smaller for sand and gravel, bigger for clay. Better than the chunky look, or too fine to read from the seat?
- **Engine and sound:** the engine should labour harder with a full blade and hardest against a pile, through the same engine model as before. Is the note right?
- **Grading the site-office pad** should still take two passes with AUTO LEVEL.
- **Stones and clods on the ground** (the scattered lumps on worked soil, heaps and gravel, not the moving granules) are about a third as many on soil and half as many on gravel, for texture rather than a carpet. Too sparse now, or about right? (The ground near you costs a third to a half the triangles it did: 162k → 51k at the valley's spoil heaps.)

## Left stick click (changed)

- Clicking the left stick no longer does anything by itself, on foot or seated. Seated, **hold it in for a second**: the machine you are in is stood back on its wheels where it is, with a buzz. Try it after rolling one over. Is a second the right length, and do you ever trigger it by accident while working the stick?
- If the Rapier "digger goes round and round" trouble was after an accidental left stick click, it should not come back: that click was what switched the physics model.

## Body on its springs (custom physics, new)

The custom model now rides on springs as the Rapier one does. None of it has been felt in a headset.

- Loader or dumper, travel gear, full speed, then stamp on the brake: the nose should dip about 3°, rock back past level and settle in two or three swings. Too much, too little, too long? Queasy? (Right stick click is horizon lock.)
- Pull away hard: the nose should lift a little. Turn hard at speed: the body should lean out of the turn.
- Drive over a kerb or a rut: a bounce, then settled.
- A full dumper should rock more slowly than an empty one.
- Dozer: nearly rigid, as tracks are. Does digging with the blade or bucket still feel steady (the nose is not meant to dip from the soil's push)?
- Do the tyres stay on the ground while the body rocks, or do they lift or sink visibly?
- Each machine's numbers are in its JSON under `sprung` (hz, damp, pitch, roll, heave) if you want one softer or stiffer.

## Desktop hint bar (new)

A bar of key hints now shows at the bottom of the screen when playing on a computer (`src/ui/hints.js`). It is meant never to appear in the headset.

- In VR, on foot and seated: is there anything stuck to the view or floating in front of you that was not there before? There should be nothing new.

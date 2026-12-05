# Video 05: How to brake on a motorcycle, in two parts (complete beginners)

The braking chapter, which comes after the gear series. There are two briefs:
- the user's prompt of 2026-12-05, which asked for 8 scenes, 9 goals and a production package;
- the ChatGPT review the user forwarded the same day, which listed technical fixes and new segments.

The production method is unchanged from video 04 v3:
- localhost recordings of the site's own simulators and diagrams;
- AI voice (Gemini, Charon) plus an engine note;
- chapter chips, the control colour key, and a minimum text size of 40 px.

**Rule for this revision (user, 2026-12-05):** every mechanical animation comes from the website. The four that were missing were built on the site first (see section H). The only graphics made for the video itself are captions, rings, chips, cards, checklists and freeze-frames, as in video 04.

Output:
- `~/Desktop/RideCraft videos/05 How to brake/Part 1 How brakes work/`
- `~/Desktop/RideCraft videos/05 How to brake/Part 2 How to brake/`

---

## A. Decision: two videos

| | Part 1: **How motorcycle brakes work** | Part 2: **How to brake: smooth stops, emergency stops and ABS** |
|---|---|---|
| Question it answers | "What is happening when I brake?" | "What exactly do I do?" |
| Content | the two brakes, hydraulic disc, drum, CBS, tyre grip, weight transfer, front vs rear, locked wheels | the 5 steps, smooth stop, emergency stop, stopping distance, ABS (types and limits), road surfaces, downhill, corners, mistakes, brake care |
| Length (from the narration word count, 889 and 924 words) | **≈ 7 min** | **≈ 7½ min** |

**Why two:** the review added contact patch, surfaces, downhill, maintenance and ABS types, which would push a single video to about 14½ minutes. As two videos of about 7 minutes, each one follows one teaching arc: problem → question → mechanism → site animation → technique → takeaway. Both open on the same car pulling out. Part 1 ends by promising the technique, and Part 2 starts by delivering it. Shorts are cut from both later.

## B. What changed from the first draft, and why

| Review item | What changed | Where |
|---|---|---|
| 1A Hydraulics | The line "pressure is multiplied" is gone. The master cylinder turns the squeeze into fluid pressure, the fluid carries it, and the bigger caliper pistons plus the lever's leverage give the force gain. Then friction, then heat. | 1·3.1–3.4 |
| 1B CBS | Described as linking the brakes so braking is shared between both wheels, with "how it does that differs from bike to bike, check your handbook". | 1·4.3 |
| 1C Weight transfer / lock cause | "The rear rises and gets lighter" is added. A lock is now explained as "the brake asks for more force than the tyre can grip". Review 2: the timing point is now phrased as "braking demand can rise faster than the available grip; weight is transferring forward, but the tyre may not yet have enough grip for that sudden demand". The site model deliberately has this lag (`braking.ts`, 0.15 s), so the claim matches what viewers see. | 1·6.2, 1·8.1–8.2 |
| 1D Contact patch, grip not proportional to load | New section 5 (contact patch, grip budget, friction circle, surfaces). It says "generally grips harder, though not in exact proportion". | 1·5, 1·6.3 |
| 1E Reaction / braking / total | Shown as three separate numbers, labelled "RideCraft simulator · illustrative", with "reaction time differs from rider to rider". | 2·3.4, 2·5.1 |
| 1F Front and rear lock | Shown on the new top-view diagram: the front loses steering, the rear swings out. **No recovery technique**; prevention and supervised practice only. | 1·8.3–8.5 |
| 1G Clutch timing | "15 km/h" is removed. Now: "as the engine speed drops close to stalling; it depends on your bike and gear". For emergencies: "follow your handbook and your instructor". | 2·1.6, 2·2.2, 2·3.3 |
| 1H Smooth stop | The "last metre" rule is removed. Now: "adjust the brakes smoothly into the stop; never let go suddenly". | 2·2.3 |
| 1I ABS | Adds sensors, the unit, release and re-apply, single-channel, dual-channel and cornering ABS, plus all four limits. | 2·4 |
| 2A Contact-patch animation | Site components only: TyreSlip, SurfaceGrip, FrictionCircle. | 1·5 |
| 2B Indian road surfaces | New section with the site's **SurfaceGrip** (new) and the cockpit wet, painted-line and gravel scenarios. | 2·5 |
| 2C Downhill | New section: cockpit downhill scenario plus the EngineBrakingChart. | 2·6 |
| 2D Maintenance | New section: the site's BrakeCheck and TyreCheck. | 2·8.2 |
| Other changes (mine) | All numbers now use **50 km/h**, because the cockpit's emergency scenarios run at 50. The bus analogy is now one spoken line, with no drawing. My own drum, ABS and pressure-graph animations are replaced by site components. The mistakes became a quick recap, because each one is already demonstrated earlier. | throughout |

## C. Numbers used (site model, labelled illustrative on screen)

- **Weight on the front tyre (WeightTransfer):** rolling 45 %; braking gently 59 %, firmly 73 %, in an emergency 87 %.
- **Total stopping distance from 50 km/h, dry (StoppingDistances: 14 m reacting plus braking):** rear brake only ≈ 42 m (28 braking) · front only ≈ 31 m (17) · both ≈ 26 m (12). The chart shows totals, so Part 1 says totals.
- **Total stopping distance from 50 km/h (SurfaceGrip, 1 s reaction):**

  | Surface | Reaction | Braking | Total |
  |---|---|---|---|
  | Dry | 14 m | 12 m | ≈ 26 m |
  | Wet | 14 m | 21 m | ≈ 35 m |

- The grip values for gravel (0.35), wet paint (0.28) and wet metal (0.2) are shown only as the circles' sizes, not spoken.

## D. Colour key (as in the first draft)

Front brake **violet #a78bfa** · rear brake **yellow #facc15** · load arrows **sky #7dd3fc** · throttle **pink #f87171** · clutch **orange #f97316** · RPM **cyan #22d3ee** · OK **green #22c55e** · caution **amber #f59e0b** · locked/danger **red #ef4444**. These apply to the video overlays (rings, words). The site recordings keep their own colours.

**Sources:**
- **COCKPIT:** `/simulators/cockpit?practice=<id>`
- **RIDE:** `/simulators/ride-and-stop` (BrakingView, TyreGrip, sliders cropped)
- **SITE:** a lesson illustration, recorded live
- **CARD:** a video overlay only

Timing is computed at 2.2 words/s plus 0.8 s per row (the voice speed measured on video 04). Silent demo holds may add 10–20 s per part.

---

## E. PART 1: How motorcycle brakes work

| # | Time | Visual | On-screen text | Narration | Δ |
|---|---|---|---|---|---|
| **0 · HOOK** |
| 0.1 | 0:00 | COCKPIT `emergency-braking` (50 km/h, 3rd): a car pulls out from the left and stops across the lane. Freeze. | 50 km/h | You're riding at fifty. A car pulls out and stops right across your lane. | changed: 50 km/h scenario |
| 0.2 | 0:07 | Freeze holds; three chips appear one by one. | Front or rear? · How hard? · Why does it dive? | You have two brakes. Which one actually stops you? How hard can you squeeze before a wheel locks? And why does the front of the bike dive? | |
| 0.3 | 0:20 | Unfreeze: the same scenario braked well (scripted rider), stopping short of the car. | ✓ Stopped in time | To brake well, you first need to know what your brakes are doing. That's this video. In part two, we'll learn the technique. | new: two-part promise |
| **1 · SAFETY + PLAN** |
| 1.1 | 0:31 | CARD safety | Quiet area · full gear · instructor | One thing first. Practise braking only in a quiet, traffic-free place, in full protective gear, ideally with an instructor. Never on a public road. | |
| 1.2 | 0:43 | CARD agenda, items appearing as spoken | Two brakes · Inside · Grip · Weight · Front vs rear · Locked wheels | In this video: your two brakes, what happens inside them, how a tyre grips, why weight moves forward, front versus rear, and what makes a wheel lock. | |
| **2 · YOUR TWO BRAKES** (chip "1/6 · Your brakes") |
| 2.1 | 0:56 | COCKPIT `brakes-drill`: zoom on the right grip; violet ring; the lever squeezes. | Front brake · right hand | Your front brake is this lever, at your right hand. | |
| 2.2 | 1:02 | COCKPIT `brakes-drill`: the rear brake control lights; yellow ring. | Rear brake · right foot | Your rear brake is a pedal, under your right foot. Two separate controls, one for each wheel. | |
| **3 · INSIDE THE FRONT BRAKE** (chip "2/6 · Inside the brakes") |
| 3.1 | 1:10 | SITE **BrakeDiagram (front)** in `/learn/basics/understanding-brakes`, at rest. Rings on Lever, then Master cylinder. | Lever → master cylinder | Most front brakes are hydraulic. Squeeze the lever, and it pushes a small piston inside the master cylinder. That turns your squeeze into pressure in the brake fluid. | changed (1A) |
| 3.2 | 1:24 | Lever 0 → 15 %: the hose lights; the pads close the small gap. Ring on Hose, then Caliper & pads. | Fluid carries the pressure | The fluid carries that pressure down the hose to the caliper, the clamp that sits over the disc. First, the pads close a tiny gap. | changed (1A) |
| 3.3 | 1:36 | Lever 15 → 80 %: the pressure and clamping meters rise; ring on the "≈ 8×" readout. | Bigger pistons = more force | The caliper's pistons are much bigger than the one in the master cylinder. The pressure is the same everywhere, so the bigger pistons push harder. Add the lever's leverage, and a gentle squeeze becomes a strong clamp. | changed (1A): force gain from areas plus leverage |
| 3.4 | 1:53 | The disc glows where the pads grip. | Friction → heat | The pads rub on the spinning disc, and that friction turns your speed into heat. That's all braking is. | |
| **4 · THE REAR BRAKE: DISC OR DRUM; CBS** |
| 4.1 | 2:03 | SITE `/anatomy?part=rear-brake`, **Disc brake** tab; pedal 0 → 70 %. | Rear disc: same idea | On many bikes, the rear brake works the same way: a disc, worked by your foot. | |
| 4.2 | 2:11 | Same page, **Drum brake** tab (new site diagram); pedal 0 → 70 %; the drum slows and glows. Rings: Rod → Cam → Shoes → Drum. | Drum: shoes push outwards | But many commuter bikes have a drum at the rear. Press the pedal, a rod turns a cam, and the cam spreads two curved shoes outward against the inside of a drum that spins with the wheel. No fluid, just a rod, but the same friction and heat. | new site diagram |
| 4.3 | 2:34 | SITE **CbsLayout** (new, understanding-brakes): the pedal presses and releases; the yellow line runs pedal → CBS unit → rear brake, the dashed orange line runs CBS unit → front brake; force arrows appear at both wheels. Label "Schematic · layout varies by motorcycle". | CBS: pedal → link → rear + some front · *Layout varies by motorcycle* | Many small bikes also have CBS, a combined braking system. Press the rear pedal, and a linking mechanism also applies part of the front brake, so braking is shared between both wheels. The exact layout, and how much front brake it adds, varies between motorcycles, so check your handbook. | changed (review 2, item 3): new site diagram replaces the ride view |
| **5 · GRIP** (chip "3/6 · Grip") |
| 5.1 | 2:50 | SITE **SurfaceGrip** (new), Dry asphalt: slow push-in on the tyre and its orange contact patch. (TyreSlip has no tyre drawing, so it was not used.) | The contact patch | Here's a question. Your brakes can easily stop the wheel turning. So what actually stops the bike? The tyre. All of it happens here, in a patch of rubber about the size of a credit card. | new (1D, 2A) |
| 5.2 | 3:07 | SITE **SurfaceGrip** (new), Dry asphalt: patch, braking arrow, grip circle. | Grip = a budget | That patch can only grip so hard. Think of it as a budget. The brakes ask the tyre for braking force, and the tyre delivers it, up to the limit of its grip. | new (1D) |
| 5.3 | 3:23 | SITE **FrictionCircle** (`/learn/handling/tyre-grip`): the lean slider rises and the dot moves; the braking room shrinks. | Braking + turning share it | And it's one budget for everything. Braking, accelerating and turning all share it. Lean into a corner, and less is left for braking. | new (1D) |
| 5.4 | 3:34 | SurfaceGrip: Dry (one row) → Wet asphalt → Wet metal cover; the circle shrinks, and the rows read "Wet metal cover" over "Dry asphalt (for comparison)". | Same squeeze, different road | The road changes the budget too. Wet roads and metal covers can offer much less grip. The same brake input that works on dry asphalt may be too aggressive on these surfaces. More on road surfaces in part two. | changed (review 2, item 2) |
| **6 · WEIGHT TRANSFER** (chip "4/6 · Weight transfer") |
| 6.1 | 3:48 | SITE **WeightTransfer**, Rolling: 45 % / 55 %. | Rolling: 45 % front | So why does the front brake matter most? Rolling along, a little more of the weight sits on the rear tyre. | |
| 6.2 | 3:58 | WeightTransfer Gentle → Firm → Emergency: the bike pitches, the red "deceleration" arrow grows, the front arrow grows (59 → 73 → 87 %) and the rear shrinks. | Load moves forward | The moment you start slowing, load shifts forward, just like your body lurches forward when a bus brakes. The front fork compresses, the rear rises and gets lighter. The harder you brake, the more load goes onto the front tyre. | changed (1C) |
| 6.3 | 4:17 | RIDE BrakingView + **TyreGrip** bars, progressive front brake: the front budget grows, the rear shrinks. | More load → more grip, generally | A tyre pressed harder into the road can generally grip harder, though not in exact proportion. So under braking, the front tyre's budget grows, and the rear's shrinks. | changed (1D) |
| **7 · FRONT VS REAR** (chip "5/6 · Front vs rear") |
| 7.1 | 4:31 | SITE **StoppingDistances** (bottom of the ride-and-stop page), 50 km/h, dry. Zoomed in on the bars for small screens. Rings move down the three bars as spoken. | Rear only ≈ 42 m · Front only ≈ 31 m · Both ≈ 26 m · grey = reacting · *RideCraft simulator · illustrative* | Here's what that means in RideCraft's simulator, stopping from fifty on a dry road. The grey part is the second you spend reacting; the orange part is braking. Rear brake only: about forty-two metres in total. Front only: about thirty-one. Both together: about twenty-six. These are model values, not real-world guarantees, but the pattern holds: the front does most of the work, and both together stop shortest. | changed: 50 km/h; the chart shows totals with the reaction, so the narration does too
| 7.2 | 5:04 | CARD: rear wheel with a green check. | The rear brake still matters | So never ignore the rear brake. It adds stopping power, helps keep the bike settled, and at walking speed it's the brake you'll use most. | |
| 7.3 | 5:16 | CARD with icons: bike, tyre, road, speedometer. | No fixed split | How much of each? There's no fixed number. It depends on your bike, your tyres, the road, and how hard you're braking. Use both, and use the front firmly and smoothly. | |
| **8 · LOCKED WHEELS** (chip "6/6 · Locked wheels") |
| 8.1 | 5:31 | RIDE, ABS off: the front lever goes 0 → 100 % instantly. TyreGrip: the front demand bar shoots past its budget; the front wheel gets a red ring and LOCKED. | Demand > grip = lock | So what makes a wheel lock? A wheel locks when the brake asks the tyre for more force than it can grip. When you grab the front brake abruptly, braking demand can rise faster than the available tyre grip. Weight is transferring forward, but the tyre may not yet have enough grip to support that sudden demand. The demand jumps past the budget, and the wheel stops turning. | changed (review 2, item 1) |
| 8.2 | 5:54 | RIDE, same start, front squeezed progressively over about 0.5 s: the budget grows ahead of the demand; no lock. | Squeezed: grip keeps up | Squeeze the same lever progressively, and the load and the grip have time to build. The demand stays inside the budget, and the wheel keeps rolling. | changed (1C) |
| 8.3 | 6:07 | SITE **WheelLock** (new), "Front brake grabbed": skid mark, flapping bar, falling inset. | Front locked: steering lost | Why does that matter? A sliding front tyre can't steer, and steering is how a motorcycle keeps its balance. On a real road, a locked front wheel very often means a fall. | new (1F) |
| 8.4 | 6:22 | WheelLock, "Rear brake stamped": the rear swings out, curving skid. | Rear locked: swings out | A locked rear wheel slides too, and can swing out sideways. The light rear tyre locks easily, so stamping on the pedal is enough. | new (1F) |
| 8.5 | 6:34 | WheelLock, "Squeezed progressively": both wheels rolling. | Prevent it: squeeze, don't grab | The answer is prevention: smooth, progressive braking, practised slowly with an instructor. That's exactly what part two is about. | changed (1F): no recovery technique |
| **9 · RECAP + CTA** |
| 9.1 | 6:44 | CARD: summary built line by line. | Friction → heat · The tyre stops you · Load moves forward · Front does most, use both · Lock = asking > grip | Quick recap. Brakes turn your speed into heat. The tyre's grip is what stops you. Braking moves load forward, so the front does most of the work, but you use both. And a wheel locks when you ask for more than the tyre can grip. | |
| 9.2 | 7:05 | CTA card (8 s): logo, ridecraft.in, a loop of the drum diagram; disclaimer ≥ 24 px. | Part 2: How to brake · ridecraft.in | In part two: the braking technique, smooth stops, emergency stops, ABS, and tricky roads. Explore these diagrams yourself, free, at ride craft dot in. | |

## F. PART 2: How to brake: smooth stops, emergency stops and ABS

| # | Time | Visual | On-screen text | Narration | Δ |
|---|---|---|---|---|---|
| **0 · HOOK** |
| 0.1 | 0:00 | COCKPIT `emergency-braking`: the car pulls out. Freeze. | 50 km/h | Same situation as part one. You're at fifty, and a car pulls out across your lane. You know what the brakes do. So what exactly should your hands and feet do? | |
| 0.2 | 0:14 | CARD safety | Quiet area · full gear · instructor | As always: practise in a quiet, traffic-free place, in full gear, with an instructor. | |
| 0.3 | 0:22 | CARD agenda | Technique · Smooth stop · Emergency · ABS · Roads · Hills · Corners · Mistakes · Brake care | Today: the technique, a smooth everyday stop, an emergency stop, ABS, tricky road surfaces, hills and corners, common mistakes, and looking after your brakes. | |
| **1 · THE FIVE STEPS** (chip "1/8 · How to brake") |
| 1.1 | 0:34 | COCKPIT `brakes-drill` (40 km/h, 3rd); a checklist panel at the right stays for the whole section. | 5 steps | Five steps. | |
| 1.2 | 0:35 | Throttle zoom, pink ring; the throttle closes. ✓1 | 1 Throttle off | One: close the throttle. The engine starts slowing you straight away. That's engine braking. | |
| 1.3 | 0:43 | Violet and yellow rings; both brakes begin gently. ✓2 | 2 Both brakes, gently | Two: apply both brakes, gently at first. A light squeeze on the front, a light press on the rear. | |
| 1.4 | 0:52 | RIDE BrakingView + TyreGrip: the front brake builds; the budget grows with it. ✓3 | 3 Build progressively | Three: build the pressure progressively. That first light squeeze lets the load settle onto the front tyre, so the grip is there when you squeeze harder. | |
| 1.5 | 1:05 | COCKPIT: horizon level; a green ring far up the road. ✓4 | 4 Upright · eyes ahead | Four: keep the bike upright and your eyes up, looking where you want to go, not down at the front wheel. | |
| 1.6 | 1:15 | COCKPIT: cyan ring on the falling rev counter, then an orange ring as the clutch comes in. ✓5 | 5 Clutch in before it stalls | Five: as the bike slows and the engine speed drops close to stalling, pull the clutch in. Exactly when depends on your bike and gear, so watch the rev counter and listen. | changed (1G) |
| **2 · A SMOOTH EVERYDAY STOP** (chip "2/8 · Smooth stop") |
| 2.1 | 1:30 | RIDE, exercise **Smooth stop** (40 km/h, 3rd): road view plus BrakingView; app text cropped. | Everyday stop: pick your spot early | Now an everyday stop. Look ahead and pick your stopping point early. Close the throttle, and start braking gently, well before it. | |
| 2.2 | 1:41 | Continuing: steady deceleration; the clutch comes in near stall speed. | Steady and controlled | Keep the braking steady and controlled as the speed falls. Clutch in as the engine gets close to stalling. | changed (1G) |
| 2.3 | 1:51 | Final seconds: BrakingView pitch settles gently, with no rock-back. | Ease smoothly into the stop | As you come to a stop, adjust the brakes smoothly, so the bike settles gently instead of rocking back with a jolt. Never let go of the brakes suddenly. | changed (1H) |
| 2.4 | 2:05 | COCKPIT `stop-without-stalling`, the end of the stop. | Brake on · left foot down | Stopped. Hold the rear brake with your right foot and put your left foot down. Practise this again and again at low speed, until it feels natural. | |
| **3 · EMERGENCY STOP** (chip "3/8 · Emergency") |
| 3.1 | 2:18 | COCKPIT `emergency-braking`, braked correctly, at real speed. | — | Back to the car pulling out. This time, an emergency stop. | |
| 3.2 | 2:23 | COCKPIT `emergency-braking` demo at 0.5×, in two labelled stages: braking (throttle shut, both brakes building) then coming to a stop (clutch in, brakes held). | Braking: both brakes, firm and progressive · upright · eyes on your way out | Close the throttle and apply both brakes firmly and progressively, building quickly to strong braking, rather than grabbing them. Keep the bike as upright as you can, and look where you want to go, not at the car. Then, as you come to a stop, pull the clutch in so the engine doesn't stall, and hold the brakes until you've stopped. | changed (review 3 B) |
| 3.3 | 2:39 | CARD (list "In short") | Brake firmly and progressively · stay in control · clutch in as you approach the stop · technique varies: handbook and instructor · practise only in a safe area | In short: brake firmly and progressively, stay in control, and pull the clutch in as you approach the stop, so the engine doesn't stall. Clutch technique varies between motorcycles and training courses, so follow your handbook and your instructor. And never practise emergency stops on a public road. | changed (review 4 2) |
| 3.4 | 2:49 | SITE **SurfaceGrip**, Dry asphalt, 50 km/h: rings on the reacting + braking bar, then on the readouts. | React ≈ 14 m + brake ≈ 12 m → ≈ 26 m · *RideCraft simulator · estimate* | Now the distance. Before you even touch the brake, about a second passes while you react. At fifty that's around fourteen metres. In our simulator, braking adds about twelve more: around twenty-six metres in total. These are estimates. Real distances depend on your tyres, the road and the weather, your bike, the slope, your braking, and your reaction time. That's why a safe gap matters. | changed (review 3 C) |
| **4 · ABS** (chip "4/8 · ABS") |
| 4.1 | 3:13 | SITE **AbsLayout** (new), Dual-channel, paused: rings on the wheel sensors, then the ABS unit. | ABS: Anti-lock Braking System | Many bikes now have ABS, the anti-lock braking system. Sensors at the wheels watch how fast each wheel is turning. | new site diagram (1I) |
| 4.2 | 3:23 | SITE **AbsLayout** (five-step strip: 1 wheel nears lock · 2 ABS detects · 3 pressure reduced · 4 wheel speed recovers · 5 pressure re-applied), Dual-channel, 0.25×. | Rider holds firm · ABS adjusts the pressure automatically | Watch what happens when the rider squeezes firmly and holds. The front wheel starts slowing faster than the bike: it's about to lock. The ABS unit detects it and reduces the brake pressure. With less pressure, the wheel speeds back up. Only then does ABS re-apply the pressure, many times a second. The rider doesn't do any of that. They just keep squeezing. | changed (review 4 3) |
| 4.3 | 3:41 | SITE **AbsCycle** (ABS OFF, then ON; zoomed single cycle numbered 1–5). | No ABS: wheel locks · ABS: wheel recovers, then pressure re-applied | On a chart: without ABS, the wheel speed drops to zero: locked. With ABS, zoom into one cycle. The lever stays squeezed. The pressure drops, the wheel speed recovers, and only then is the pressure re-applied. So the wheel keeps turning, and you can still steer. | changed (review 4 3) |
| 4.4 | 3:51 | AbsLayout, **Single-channel**: the rear shows LOCKED; then **Dual-channel**. | Single-channel: front only · Dual-channel: both | Not all ABS is the same. Single-channel ABS protects only the front wheel, so the rear can still lock. Dual-channel covers both wheels. | new (1I) |
| 4.5 | 4:03 | AbsLayout, **Cornering ABS**: the lean sensor appears. | Cornering ABS: knows the lean | Some bikes have cornering ABS, which also knows how far you're leaning. Your handbook tells you which one you have. | new (1I) |
| 4.6 | 4:13 | COCKPIT `emergency-abs`: both brakes applied hard and held; stops short of the car. | Squeeze firmly and hold · don't pump | With ABS, in an emergency, squeeze firmly and hold. Don't pump the lever. Let the system work, even if you feel the lever pulse. | |
| 4.7 | 4:24 | CARD, three red lines | Can't create grip · Not always shorter · Not a substitute for technique | But ABS can't create grip that isn't there. It doesn't always shorten your stop; on loose gravel it can even be longer. It's a safety net, not a replacement for good braking. | changed (1I) |
| **5 · TRICKY ROADS** (chip "5/8 · Road surfaces") |
| 5.1 | 4:40 | SurfaceGrip, Wet asphalt, 50 km/h, with the dry bar below. | Wet: ≈ 14 + 21 = 35 m · *illustrative* | Road surfaces change everything. A wet road can offer much less grip, and how much less depends on the road and your tyres. In our simulator, the same stop from fifty grows from about twenty-six metres to about thirty-five. | new (2B) |
| 5.2 | 4:54 | COCKPIT `wet-painted-line` (approach shot), then SurfaceGrip Wet painted line. | Wet painted lines | Painted road markings are far slipperier when they're wet. | new (2B) |
| 5.3 | 4:58 | SurfaceGrip, Wet metal cover. | Metal covers | So are manhole and drain covers. | new (2B) |
| 5.4 | 5:02 | COCKPIT `gravel`, then SurfaceGrip Gravel or sand. | Gravel and sand | And on gravel or sand, the tyre rolls on loose stones instead of the road. | new (2B) |
| 5.5 | — | SITE **SurfaceGrip** (new hazards): Wet leaves → Oil or diesel → Standing water; "grip: very low, varies", no distance shown. | Wet leaves · oil or diesel · standing water | Watch out for wet leaves, spilt oil or diesel, and standing water too. Their grip varies so much that there's no single number for it, so treat them as very slippery. | new (review 3 D): new site hazards |
| 5.6 | 5:10 | CARD | Slow down earlier · double your gap · smooth inputs · cross upright | Wet grip changes with the surface, the dirt on it, and your tyres. So the rule is the same: slow down earlier, double your following distance, keep every input smooth, and cross slippery patches upright, without braking on them. | changed (review 3 D) |
| **6 · DOWNHILL** (chip "6/8 · Downhill") |
| 6.1 | 5:24 | COCKPIT `downhill` demo, first stage: third gear, throttle closed, the speed holds at about 40 km/h instead of falling. | Gravity keeps pushing | Going downhill, gravity keeps pushing you forward. Here, in third with the throttle closed, engine braking only just holds the speed. The bike isn't slowing down at all. | changed (review 3 E) |
| 6.2 | — | COCKPIT `downhill` demo, later stages: both brakes gently below 25 km/h, then clutch in, second gear, clutch eased out. | Brake to a safe speed · change down smoothly | So brake gently to a safe speed, then change down smoothly: clutch in, select the lower gear, and ease the clutch out. A rushed, abrupt downshift can upset the rear wheel. Better still, choose the lower gear before the descent begins. | new (review 3 E) |
| 6.3 | 5:33 | SITE **EngineBrakingChart**: 3rd, then 2nd highlighted. | Engine braking helps · the brakes still do the stopping | A lower gear gives stronger engine braking and helps hold your speed. But it only supplements your brakes; it doesn't replace them. Use the brakes whenever you need to, and slow down before the bends, not in them. | changed (review 3 E) |
| **7 · CORNERS** (chip "7/8 · Corners") |
| 7.1 | 5:47 | COCKPIT `wet-painted-line` demo: slows while upright on the approach, then rides the bend at the lower speed. | Slow before the corner · brake upright · look through the turn | Corners need extra care. Slow down before the corner, finishing most of your braking while the bike is still upright. Then look through the turn, to where you want to go. | changed (review 3 F) |
| 7.2 | 6:01 | SITE **FrictionCircle** (relabelled: current cornering demand · requested braking demand · combined grip demand · available grip limit · maximum braking capacity remaining; "max braking at this lean" marker): lean 30°, then requested braking past the limit. | Requested braking > braking capacity at this lean · *Illustrative model* | Leaned over, your tyres already use grip to turn. The green mark is the most braking possible at this lean. Ask for more, and the combined demand goes over the limit: the tyre may lose traction. A simplified model, but the lesson holds: no sudden braking or throttle while leaned. | changed (review 4 1) |
| 7.3 | — | CARD | Braking while leaned: an advanced skill · learn it with an instructor | Braking while leaned is possible, but it takes extra skill and care. It's not something to practise casually. Learn it later, with an instructor. | new (review 3 F) |
| **8 · MISTAKES + BRAKE CARE** (chip "8/8 · Mistakes & care") |
| 8.1 | 6:14 | Quick montage, about 3 s per mistake, a red ✗ chip on each: WheelLock front · WheelLock rear · RIDE clutch pulled in at 40 (RPM to idle, bike coasting) · SurfaceGrip wet · FrictionCircle overflowing. | ✗ Grabbing the front · ✗ Stamping the rear · ✗ Clutch in too early · ✗ Hard braking on wet or loose roads · ✗ Hard braking in a corner | Five mistakes to avoid. Grabbing the front brake. Stamping on the rear. Pulling the clutch in the moment you start slowing: engine braking stops helping, so your brakes have to do more of the work. Braking hard on wet or loose surfaces. And braking hard while leaned in a corner. | changed (review 4 4) |
| 8.2 | 6:33 | SITE **BrakeCheck** (`/learn/pre-ride/…` brake check: pads, fluid, lever stations), then **TyreCheck**. | Check: tyres · pads · fluid · lever feel | Finally, good technique can't fix bad brakes. Check your tyres' tread and pressure. Check the brake pads for wear, and the brake fluid level and colour. If the lever or pedal feels soft, spongy or different, get the brakes inspected before you ride. And follow your bike's service schedule. | new (2D) |
| **9 · SUMMARY + CTA** |
| 9.1 | 6:56 | CARD: summary built line by line. | Throttle off · both brakes, progressively · upright, eyes ahead · clutch before it stalls · slow down early on tricky roads | To sum up. Throttle off. Both brakes, squeezed progressively. Upright, eyes ahead. Clutch in before the engine stalls. And on tricky roads, slow down early. | |
| 9.2 | 7:08 | Quote card | Good braking is control, not force. | Good braking isn't about grabbing as hard as you can. It's about controlling how quickly you slow down. | |
| 9.3 | 7:17 | CTA card (8 s), disclaimer ≥ 24 px | Practise free · ridecraft.in · Follow for more | Try the free braking simulators at ride craft dot in, and follow RideCraft for the next lesson. Wear proper gear, and practise with a qualified instructor. | |

---

## G. Exact recording list (localhost, 2× capture, app text hidden or cropped)

| # | Page / component | Settings and what to capture | Used in |
|---|---|---|---|
| R1 | COCKPIT `?practice=emergency-braking` | 50 km/h, no ABS. (a) the car pulls out, held for the freeze; (b) the scripted good stop at real speed; (c) the same at 0.5× | 1·0, 2·0, 2·3 |
| R2 | COCKPIT `?practice=emergency-abs` | Both brakes grabbed and held; stops short | 2·4.6 |
| R3 | COCKPIT `?practice=brakes-drill` | Lever and pedal close-ups; throttle off; both brakes; clutch as the RPM falls; level horizon | 1·2, 2·1 |
| R4 | COCKPIT `?practice=stop-without-stalling` | The final stop | 2·2.4 |
| R5 | COCKPIT `wet-painted-line`, `gravel`, `downhill` | About 5 s approach shots each | 2·5, 2·6 |
| R6 | RIDE `/simulators/ride-and-stop` free ride | (a) CBS on, pedal only, BrakingView arrows at both wheels; (b) ABS off: front grabbed 0→100 % vs squeezed over 0.5 s, with **TyreGrip** in frame; (c) progressive front brake with TyreGrip; (d) clutch pulled in at 40 km/h → coasting | 1·4.3, 1·6.3, 1·8.1–8.2, 2·1.4, 2·8.1 |
| R7 | RIDE exercise **Smooth stop** | The full stop, road view plus BrakingView | 2·2 |
| R8 | RIDE **StoppingDistances** (bottom of the page) | 50 km/h, dry; all three techniques | 1·7.1 |
| R9 | SITE **BrakeDiagram front**, `/learn/basics/understanding-brakes` | Lever 0 → 15 → 80 %, slider masked | 1·3 |
| R10 | SITE `/anatomy?part=rear-brake` | Disc tab, pedal 0→70 %; **Drum** tab, pedal 0→70 % (with the drum spinning) | 1·4.1–4.2 |
| R11 | SITE **TyreSlip** (mechanics tyre lesson) | The contact-patch view | 1·5.1 |
| R12 | SITE **SurfaceGrip**, `/learn/handling/tyre-grip` | Dry, wet, paint, metal, gravel at 50 km/h; the reaction then braking bars drawing in | 1·5.2/5.4, 2·3.4, 2·5 |
| R13 | SITE **FrictionCircle**, same page | Lean to 30°, then brake past the circle | 1·5.3, 2·7.1, 2·8.1 |
| R14 | SITE **WeightTransfer**, understanding-brakes | Presets Rolling → Gentle → Firm → Emergency | 1·6 |
| R15 | SITE **WheelLock**, understanding-brakes | All three cases, full playthrough at 1× (front and rear also at 0.5×) | 1·8.3–8.5, 2·8.1 |
| R16 | SITE **AbsLayout**, `/learn/mechanics/abs` | Dual paused; dual playing at 0.25×; single (rear lock); cornering | 2·4 |
| R17 | SITE **AbsCycle**, same page | ABS off, then on | 2·4.3 |
| R18 | SITE **EngineBrakingChart** | A lower gear highlighted | 2·6.2 |
| R19 | SITE **BrakeCheck** (pre-ride lesson) and **TyreCheck** | Pads, fluid and lever stations; tread and pressure | 2·8.2 |

Speed, RPM, lever, pedal and clutch are logged at 10 Hz on every cockpit and RIDE take (for the engine note and checklist ticks), as in video 04.

## H. Animations

- **Mechanical animations, all on the website.** Four were built for this video on 2026-12-05 (see PROJECT_PROGRESS.md): **DrumBrakeDiagram**, **AbsLayout**, **WheelLock** and **SurfaceGrip**. Everything else already existed.
- **Video-only overlays** (no mechanics): chapter chips, rings, freeze-frames, chips over freeze-frames, checklists (5 steps, emergency), the safety, agenda, quote, summary and CTA cards, the "✗ / ✓" chips, the "RideCraft simulator · illustrative" tag, and the slider masks.

## I. Flags for validation (simulator and site, not changed)

1. **Grip is exactly μ × load** in `braking.ts`, so the TyreGrip and WeightTransfer bars scale proportionally. Real tyres gain grip less than proportionally (load sensitivity). The narration says "generally… not in exact proportion". The lesson "Understanding the brakes" still says "in proportion to the load on it".
2. **The ride-and-stop CBS toggle** is labelled "pedal also applies front" (one fixed 35 % split). That's fine as a model, but the label is cropped from the video, and the narration stays general (review item 1B).
3. **The "Understanding the brakes" lesson** says "Because the caliper pistons are larger, the force is multiplied". That's correct, but worth adding "with the lever's leverage" to match the video.
4. **StoppingDistances** runs every technique with ABS on (each brake held at the grip limit), so its "front only ≈ 17 m" is a best case, not a typical rider.
5. **AbsLayout** runs each wheel on the single-wheel slip model separately. This is illustrative, as its code comment says.

## J. Safety and technical-accuracy checklist

- [x] The front brake is never discouraged: it's the main brake, applied progressively (1·7, 2·1)
- [x] The rear brake is never called useless (1·7.2)
- [x] No universal front/rear split (1·7.3)
- [x] Every simulator number is tagged "RideCraft simulator · illustrative" (1·7.1, 2·3.4, 2·5.1)
- [x] Grip depends on tyres, road, speed and bike (1·5.4, 1·7.3, 2·5)
- [x] ABS: can't create grip, not always shorter, not a substitute for technique; don't pump (2·4.6–4.7)
- [x] No claim that ABS removes accident risk ("safety net")
- [x] Hydraulics explained without "pressure multiplies" (1·3)
- [x] CBS varies by bike (1·4.3)
- [x] Lock = demand > grip (1·8.1)
- [x] No recovery technique taught (1·8.5)
- [x] No fixed clutch speed or stop distance rule; emergency clutch per handbook and instructor (2·1.6, 2·3.3)
- [x] No public-road experiments; no high-speed demos (fastest is 50 km/h in the simulator)
- [x] Braking while cornering needs extra skill (2·7)
- [x] Protective gear and supervised practice (1·1, 2·0, 2·9)
- [x] Handbook referenced for CBS, ABS type and clutch (1·4.3, 2·3.3, 2·4.5)
- [x] Brake and tyre maintenance (2·8.2)

## K. Titles, descriptions, keywords

**Part 1. Title:** How Motorcycle Brakes Work: Front vs Rear, Grip & Locked Wheels (Beginner's Guide, Part 1)

> What actually stops your motorcycle? In this beginner lesson you'll see what happens inside your brakes: the hydraulic front disc, drum and disc rear brakes, and CBS. You'll also see how the tyre's grip does the real stopping, why braking moves weight onto the front, why the front brake gives most of the stopping power (and why you still use both), and what makes a wheel lock.
>
> Every animation comes from RideCraft's free brake diagrams and riding simulators. The numbers are simulator values, for illustration.
>
> Part 2, How to Brake (technique, smooth stops, emergency stops and ABS): [link]
> Explore the diagrams: https://www.ridecraft.in/learn/basics/understanding-brakes
>
> RideCraft is a learning aid, not a licence. Practise in a safe, traffic-free area with a qualified instructor, wear proper protective gear, and follow your motorcycle's handbook.

**Part 2. Title:** How to Brake a Motorcycle: Smooth Stops, Emergency Stops & ABS Explained (Beginner's Guide, Part 2)

> The braking technique step by step: throttle off, both brakes squeezed progressively, upright with eyes ahead, clutch in before the engine stalls. Then a smooth everyday stop, an emergency stop and the real stopping distance, ABS (single-channel, dual-channel, cornering, and what it can't do), and wet roads, painted lines, metal covers and gravel. It finishes with downhill braking, corners, five common mistakes and how to check your brakes.
>
> Part 1, How Motorcycle Brakes Work: [link]
> Practise free: https://www.ridecraft.in/simulators/ride-and-stop
>
> RideCraft is a learning aid, not a licence. Practise in a safe, traffic-free area with a qualified instructor, wear proper protective gear, and follow your motorcycle's handbook.

Chapters for both videos are written from the final edit.

**Keywords (both videos):** how to brake a motorcycle, motorcycle braking for beginners, front brake vs rear brake, how motorcycle brakes work, disc brake vs drum brake, CBS combined braking system, what is ABS in bike, single channel vs dual channel ABS, cornering ABS, emergency braking motorcycle, stopping distance, weight transfer braking, wheel lock motorcycle, braking on wet road, manhole cover slippery, downhill braking bike, brake pad check, learn to ride a motorcycle India, RideCraft

## L. Production plan (after approval)

1. **Record** R1–R19, logged at 10 Hz.
2. **Voice:** Part 1 has about 40 lines and Part 2 about 45. Both go through Gemini TTS with the transcription check. The Gemini quota may need two days.
3. **Compose** each part, as for video 04:
   - overlays and chips;
   - an engine note that follows the RPM log, under the voice;
   - −16 LUFS;
   - subtitles and chapters.
4. **QC:**
   - a frame per line;
   - text ≥ 40 px and ≤ 6 words;
   - no app text;
   - every simulator number carries the "illustrative" tag;
   - the transcription check.
5. **Then** the Hinglish versions and the Shorts.

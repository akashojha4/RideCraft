# Gear Shorts: scripts for approval (English)

The plan is in [04-shorts-series-plan.md](04-shorts-series-plan.md). There are 11 Shorts in publishing order: the 8 planned, plus A (the quiz), B (the over-rev) and C (the ride-along).

**House rules**
- Vertical 1080×1920, 40–60 s.
- Visuals: RideCraft's own 2D simulator and diagrams only, recorded on localhost. No outside photos.
- Audio: Gemini voice (Charon) only. No music, no sound effects, no engine note.
- Subtitles are always on, with key words in orange. On-screen text is 6 words or fewer, at least 56 px.
- End card: the RideCraft logo with "Follow RideCraft for more riding lessons." (voiced in every Short), plus `ridecraft.in` on screen.

**Layout**
- Top half: the diagram or cockpit, full width.
- Bottom third: the live graph or clutch panel, when used.
- Subtitles sit between them.

**Reuse**
- ♻ marks footage or a voice take reused from video 04 v3. A take is reused only when the words are identical.

**Accuracy rules applied in every script**
- Gears multiply torque (with small losses); they don't make it.
- The gears stay in mesh, and only the dogs move.
- The bite point isn't a fixed lever position.
- Labouring means low revs *under load*.
- Shift points are not universal: "in this demo… check your handbook".
- Engine braking helps but doesn't replace the brakes.
- Clutchless shifting is different from a quickshifter.

---

## 1. Why one gear isn't enough — v2: push and speed you can see (~1:15, max 1:20)

*v1 (RPM gauge → push chart) was delivered on 2026-11-19 and is kept. v2 answers the beginner question v1 left open: "why would I want more torque if it costs me speed?" It shows a moment where the bike plainly needs pull (a steep hill with a pillion), then what that pull costs (speed).*

**Teaches:** a low gear multiplies torque at the rear wheel, so the bike can pull when it has to. A high gear trades that pull for wheel speed. You aren't "losing speed to get torque": the gear changes how many times the wheel turns for each engine turn.

**Every visual is on the site, in the lesson Basics → "Why gears exist"** (`/learn/basics/why-gears-exist`, local, not deployed):

| Code | Illustration | What it shows |
|---|---|---|
| **A** | `hill-push` | Bike + rider + pillion on a 12 % hill; push at the tyre (orange) against what holds it back (red); push meter with a "needed" line; the road moves when it climbs, shudders when it can't |
| **B** | `gear-pair` | Real first (12 → 36) and third (20 → 28) gear pairs turning at true speed; "Play 30 turns" counters; twist arrows 25 → 75 / 35 N·m |
| **D** | `wheel-torque` | Push (orange) and road speed (cyan) for gears 1–5, same engine at 4,000 RPM |
| **C** | `gear-trade` | Card: same 25 N·m in → first 75 N·m · 10 turns / third 35 N·m · 21 turns |
| ♻ | Cockpit + live gear graph (video 04 v3) | Upshifts 1 → 4, revs drop after each change |

**Numbers** (all from the simulator: 4,000 RPM, throttle wide open, 90 % drivetrain efficiency; 295 kg with rider and pillion; 12 % hill):

| | 1st | 2nd | 3rd | 4th | 5th |
|---|---|---|---|---|---|
| Push at the tyre | 670 N | 420 N | 313 N | 252 N | 214 N |
| Road speed | 15 km/h | 24 | 32 | 40 | 47 km/h |
| On the hill (needs 388 N) | climbs, +281 N | just climbs, +32 | **stalls, −76** | stalls | stalls |

**Script**

| Time | Visual | Narration | On screen |
|---|---|---|---|
| 0–6 | **A**: 12 % hill, pillion on, gear 3 selected, bike shuddering, meter short of the line (tight on the bike) | "Why does a motorcycle need five gears? Why can't it just run in one?" | Why not one gear? |
| 6–17 | **A**: pull back to the whole scene; highlight the red arrow and the "needed 388" line | "Imagine pulling away on a steep hill, with a friend on the back. Gravity pulls you both back down. Just to keep climbing, the rear tyre has to push nearly four hundred newtons." | Needs ≈ 390 N |
| 17–25 | **A**: gear 3: the orange bar stops at 313, short of the line; "Can't climb · 76 N short"; shudder | "In third gear, the engine pushes only three hundred. Not enough. The bike bogs down and stalls." | 3rd: 313 N ✗ |
| 25–32 | **A**: click gear **1**: the orange arrow and bar jump to 670, past the line; the road starts moving; "Climbs" | "Now first gear. Same engine, same revs — more than twice the push. It climbs." | 1st: 670 N ✓ |
| 32–48 | **B**: press "Play 30 turns"; counters run 30 → 10 (first) and 30 → 21 (third); zoom on the thick 75 N·m arrow | "How? Inside the gearbox, first gear is a small gear driving one three times bigger. For every thirty turns going in, the wheel side turns only ten, but with three times the twist. That twist is torque." | Turns ÷ 3 · Twist × 3 |
| 48–60 | **D**: gear 1 selected (670 N · 15 km/h), then step 2 → 3 → 4 → 5 (214 N · 47 km/h) | "But there's a price. In first, the bike is only doing fifteen kilometres an hour. Fifth pushes a third as hard, but goes three times faster at the same engine speed." | Push ↓ · Speed ↑ |
| 60–68 | ♻ Cockpit + live gear graph: upshifts 1 → 2 → 3 → 4, dot drops after each change | "So once you're rolling and don't need the pull, you shift up. The revs drop, and you keep gaining speed." | Rolling? Shift up |
| 68–75 | **C**: card counts up: 75 N·m · 10 turns vs 35 N·m · 21 turns → "Low gears pull. High gears go fast." | "You're not giving up speed to get torque. A gear just changes how many times the wheel turns for each turn of the engine. Low gears pull. High gears go fast." | Low = pull · High = speed |
| 75–78 | End card | "Follow RideCraft for more riding lessons." | ridecraft.in |

About 190 words: roughly 1:15 of Charon voice plus the outro, under the 1:20 cap.

**Recording notes**
- **Viewport:** record the lesson at a 1080-wide viewport, zoom 2. Hide the site header and the lesson text, as in the v3 method.
- **Hill scene (A):** click the gear buttons on cue. The scene starts in gear 3 on the 12 % hill with the pillion on.
- **Gear pairs (B):** press "Play 30 turns" at 34 s. It takes 15 s, ending right on "That twist is torque".
- **Push-and-speed chart (D):** step gears 1 → 5 about every 2 s (each gear can be clicked).
- **Comparison card (C):** press "Replay" at 68 s so the numbers count up on the line.
- **Cockpit + live gear graph:** reuse the clip from video 04 v3.

**Accuracy**
- "Twice the push": 670 ÷ 313 = 2.1, so the narration says "more than twice".
- "Three times faster": 47 ÷ 15 = 3.1.
- "Three times the twist" ignores small gear losses. Card C says so on screen.

**Takeaway:** low gears give pull for starting, hills and loads. High gears give speed once you're moving. A gear trades turns for twist.

**YouTube title:** Why Does a Motorcycle Need Gears? (Hill + Pillion Test) #shorts
**Description:** A steep hill with a passenger needs nearly 400 N of push at the rear tyre. Third gear gives 313 N and stalls; first gives 670 N from the same engine and climbs. Then the catch: first only does 15 km/h at those revs, fifth does 47. Here's why low gears pull and high gears go fast. Simulated on RideCraft's free 2D motorcycle simulator. Practise at ridecraft.in
**Instagram:** Same engine. Same hill. Third gear stalls, first gear climbs 👇 Then the catch: speed. This is what "torque" really means #motorcycle #learntoride #ridecraft #bikegears #torque

## 2. One down, four up: the gear pattern and neutral (~40 s)

**Teaches:** the 1-N-2-3-4-5 pattern, why neutral sits between 1st and 2nd, and how to find it.

| Time | Visual | Narration | On screen |
|---|---|---|---|
| 0–4 | Cockpit gear ladder close-up, N lit green | "Five gears, so why is neutral stuck between first and second?" | Why is N here? |
| 4–16 | Gearbox diagram ladder: Press → 1 ♻ | "Press the lever all the way down, and you're always in first. There's nothing below it, so first is easy to find, even in a hurry." | Press ↓ = 1st |
| 16–26 | Half-shift → green N ♻ | "Neutral is just a half step up. A gentle half lift from first, and the green N lights up." | Half lift = N |
| 26–36 | Lift → 2, 3, 4, 5 ♻ | "Then a full lift for each gear above. One down, four up. Some bikes have four or six gears, so check your handbook." | One down, four up |
| 36–40 | End card | "Follow RideCraft for more riding lessons." | |

**YouTube title:** Why Is Neutral Between 1st and 2nd Gear? #shorts
**Description:** The motorcycle gear pattern explained: one down, four up, and the half lift for neutral. Try it on RideCraft's free gearbox diagram at ridecraft.in
**Instagram:** One down, four up ⬇️⬆️ and why neutral hides between 1st and 2nd. #motorcycletips #learntoride #ridecraft

---

## 3. Quiz: you're at 40 km/h, which gear? (~45 s) *(new)*

**Teaches:** reading the gear–speed graph: the red zone, the labouring zone, and more than one gear being right.

| Time | Visual | Narration | On screen |
|---|---|---|---|
| 0–4 | Gear–speed chart, speed slider at 40, answers hidden ♻ | "You're riding at forty. First, third or fifth? Pause and pick." | 40 km/h: 1st, 3rd, 5th? |
| 4–10 | Hold on the hidden chart (3 s pause, then a 3-2-1 countdown) | "Got your answer? Here's what the engine says." | 3 · 2 · 1 |
| 10–24 | Reveal: 1st over the red, 3rd green, 5th green ♻ | "First? Over ten thousand R P M, past the redline. Third: right in the happy zone. Fifth works too. Quieter, with less pull." | 1st ✗ 3rd ✓ 5th ✓ |
| 24–36 | Slider down to 25: 5th drops into the labouring zone ♻ | "Now slow to twenty-five. Fifth sinks into the labouring zone, where the engine struggles. Second or third keeps it happy." | 25 km/h: 5th ✗ |
| 36–42 | All lines | "There's no single right gear. There's a right range. Did you get it? Tell me below." | Comment your answer |
| 42–45 | End card | "Follow RideCraft for more riding lessons." | |

**YouTube title:** Motorcycle Quiz: 40 km/h — Which Gear? #shorts
**Description:** Test yourself on RideCraft's gear–speed graph. Answer in the comments, then try it at ridecraft.in
**Instagram:** QUIZ 🏍️ You're doing 40 km/h. 1st, 3rd or 5th? Comment before the reveal 👇 #motorcyclequiz #ridecraft

---

## 4. What actually moves inside the gearbox (~55 s)

**Teaches:** constant mesh, and how the drum, forks and dogs choose a ratio.

| Time | Visual | Narration | On screen |
|---|---|---|---|
| 0–4 | Gearbox diagram, all five pairs | "When you change gear, the gears don't slide into each other. So what moves?" | What actually moves? |
| 4–16 | Gearbox diagram, neutral, pairs turning | "All five pairs are always in mesh, always turning. But one gear of each pair spins freely on its shaft, so it drives nothing." | Always in mesh |
| 16–34 | Shift-drum diagram: Lift → drum turns one step, fork slides, orange dog ring locks pair 1, then pair 2 | "Your foot turns this drum one step. Grooves in the drum slide a fork sideways, and the fork pushes a dog ring. Its teeth, called dogs, lock one free gear to its shaft, and that pair now carries the drive." | Drum → fork → dogs |
| 34–44 | Clutch in during the shift (cockpit, live graph: dot drops to the new line) | "The clutch takes the load off so the dogs slide cleanly. A new pair means a new ratio. At the same road speed, the engine turns slower." | New ratio, lower revs |
| 44–52 | Gear–speed chart, two lines, dot drop ♻ | "So a gear change doesn't change the gears. It changes which pair is locked." | Lock a different pair |
| 52–55 | End card | "Follow RideCraft for more riding lessons." | |

**YouTube title:** What Moves Inside a Motorcycle Gearbox When You Shift? #shorts
**Description:** Constant mesh, shift drum, selector forks and dogs, shown on RideCraft's diagrams. ridecraft.in
**Instagram:** Your gears never slide into each other ⚙️ Here's what really happens when you click a gear. #gearbox #motorcycleengineering #ridecraft

---

## 5. The clutch: letting it out, and the bite point (~55 s)

**Teaches:** how the springs, pressure plate and plates pass torque gradually; the bite point is where the plates start to grip.

| Time | Visual | Narration | On screen |
|---|---|---|---|
| 0–4 | Cockpit: bike creeping forward, lever only partly out | "Why does the bike start moving before the lever is all the way out?" | Lever still half in? |
| 4–18 | Clutch cross-section (Machine view / clutch diagram): lever in, plates apart | "Inside are stacks of plates: friction plates turned by the engine, steel plates joined to the gearbox. Strong springs squeeze them together. Pull the lever, and the springs are pushed back. The plates separate." | Springs · plates |
| 18–32 | Lever easing out: plates close; clutch panel shows engine and wheel lines, amber slip, then lock | "Let the lever out, and the springs start squeezing again. First the plates slip against each other and pass only part of the twist. That's the bite. Then they grip completely, and the engine and wheel turn as one." | Slip → bite → lock |
| 32–46 | Cockpit pull-away at walking pace, holding the bite | "The bite is where the bike starts to move. Where it sits on the lever varies with cable adjustment, wear, and the bike itself, so learn it by feel, on flat, quiet ground." | Learn it by feel |
| 46–52 | Clutch panel locked | "Hold the bite, add a little throttle, and you control every slow start." | Bite + throttle |
| 52–55 | End card | "Follow RideCraft for more riding lessons." | |

**YouTube title:** What Is the Clutch Bite Point? (What Happens Inside) #shorts
**Description:** Friction plates, steel plates and springs: how the clutch passes power gradually, and why the bite point isn't at the same place on every bike. ridecraft.in
**Instagram:** Ever wondered why the bike moves before the clutch is fully out? It's the bite 🔥 #clutchcontrol #learntoride #ridecraft

---

## 6. Why it jerks, and the 5-step smooth change (~55 s)

**Teaches:** a jerk is drive arriving suddenly; coordinating the clutch and throttle fixes it.

| Time | Visual | Narration | On screen |
|---|---|---|---|
| 0–4 | Cockpit: clutch snapped, road view lurches (new jolt) | "That jerk every time you change gear? Here's what causes it." | Why the jerk? |
| 4–18 | Clutch panel: engine and wheel lines far apart, then a sudden slam together; road lurches again | "After a change, the engine and the wheel are spinning at different speeds. Snap the clutch out, and the plates force them together in an instant. The bike gets the whole difference as one big shove." | Sudden shove = jerk |
| 18–28 | Same change with a smooth release: lines meet gradually, road steady | "Let the clutch out smoothly, and the plates slip for a moment. They bring the speeds together gently, and the jolt disappears." | Slip gently ✓ |
| 28–48 | Cockpit 2→3 with the ticking checklist and live graph ♻ | "So, five steps. Throttle off. Clutch in. Lift. Clutch out, smoothly. Throttle back on." | ✓ checklist |
| 48–52 | Smooth continuous change | "Coordination beats speed." | Smooth, not fast |
| 52–55 | End card | "Follow RideCraft for more riding lessons." | |

**YouTube title:** Why Your Motorcycle Jerks When You Change Gear (and the Fix) #shorts
**Description:** The jerk is the engine and the wheel being forced together too fast. Here's the 5-step smooth change, on RideCraft's simulator. ridecraft.in
**Instagram:** Jerky gear changes? It's not the gearbox, it's your clutch hand 😅 5 steps to fix it 👇 #motorcycletips #ridecraft

---

## 7. Right gear, wrong gear: when to change (~55 s)

**Teaches:** choose the gear for speed and load. Labouring and screaming are both wrong.

| Time | Visual | Narration | On screen |
|---|---|---|---|
| 0–4 | Three dashboards side by side: shuddering, screaming, calm | "Struggling, screaming, or just right? Here's how to pick your gear." | Which one is right? |
| 4–16 | Cockpit in 5th at about 25 km/h (about 2,150 RPM), throttle open: shudder (new labouring), "Engine labouring"; live graph dot in amber | "Fifth at this speed: the revs are low and you're asking for power. The engine shudders and barely pulls. That's labouring: low revs under load." | Labouring ✗ |
| 16–26 | Cockpit in 1st at about 34 km/h, near the limiter; live graph dot in the red | "Now first gear at thirty-four: the engine is screaming at the redline. Noisy, thirsty, and hard on the engine." | Screaming ✗ |
| 26–36 | 3rd at the same speeds: dot green, steady pull | "Third gear handles both speeds: the engine pulls cleanly, with room to speed up or slow down." | Happy zone ✓ |
| 36–48 | Hill scenario (cockpit): change down to keep pulling; live graph | "And speed isn't everything. On a climb, the load goes up, so pick a lower gear. Change up as the revs rise, change down when it starts to struggle, and check your handbook for your bike's range." | Hill = lower gear |
| 48–55 | End card | "Follow RideCraft for more riding lessons." | |

**YouTube title:** Right Gear vs Wrong Gear on a Motorcycle #shorts
**Description:** Labouring, screaming, or just right? How to pick a gear by speed and load, shown on RideCraft's live gear graph. ridecraft.in
**Instagram:** Struggling, screaming or just right? 🎯 How to pick your gear #motorcycletips #learntoride #ridecraft

---

## 8. The downshift that can damage your engine (~50 s) *(new)*

**Teaches:** slow down first, then change down one gear at a time; the rev limiter can't save you.

| Time | Visual | Narration | On screen |
|---|---|---|---|
| 0–4 | Over-rev: needle slams into the red ♻ (live graph dot shoots up) | "This one gear change can damage your engine." | ✗ Over-rev |
| 4–16 | Gear–speed chart: 68 km/h, 2nd line far into the red ♻ | "Riding at sixty-eight in third, the rider drops straight to second. At that speed, second gear needs the engine to spin over eleven thousand. Way past the redline." | 2nd at 68 = red |
| 16–26 | Over-rev replay, slowed down | "And the rev limiter can't help. It only cuts the engine's power. Here, it's the rear wheel forcing the engine faster." | Limiter can't help |
| 26–44 | Slow-first footage: brake, clutch, press, smooth out, needle green ♻ | "So, slow down first. Brake to a speed that suits the lower gear. Then clutch in, press down, and let the clutch out smoothly. The needle stays green. And always change down one gear at a time." | Slow first · one at a time |
| 44–50 | End card | "Follow RideCraft for more riding lessons." | |

**YouTube title:** The Downshift That Can Damage Your Motorcycle Engine #shorts
**Description:** Changing down at too high a speed over-revs the engine, and the rev limiter can't stop it. Slow down first, one gear at a time. ridecraft.in
**Instagram:** Your rev limiter can't save you from THIS ⚠️ Slow first, then change down. #motorcyclesafety #ridecraft

---

## 9. Slowing down: change down on the way to a stop (~50 s)

**Teaches:** progressive downshifts while braking, clutch in before it labours, and the brakes do the stopping.

| Time | Visual | Narration | On screen |
|---|---|---|---|
| 0–4 | Stopping scenario (cockpit): in 4th, slowing toward a stop line | "Why not just wait until you've stopped to change down?" | Change down when? |
| 4–16 | Staying in 4th as speed drops: revs sink, labouring shudder, near stall | "Stay in a high gear as you slow, and the revs drop too low. The engine labours, and with the clutch out, it can stall." | Too high a gear ✗ |
| 16–34 | Same stop done right: braking, changing down one at a time 4→3→2, live graph stays green | "So brake, and change down one gear at a time as the speed falls. The engine stays ready to pull away if you need to. Engine braking helps a little, but your brakes do the stopping." | Brakes stop · gears follow |
| 34–44 | At walking pace: clutch in fully, stop, into 1st | "When you're almost stopped, pull the clutch in fully so the engine can't stall. Then stop in first, ready to go." | Clutch in · stop in 1st |
| 44–50 | End card | "Follow RideCraft for more riding lessons." | |

**YouTube title:** When to Downshift When Stopping a Motorcycle #shorts
**Description:** Change down as you slow, use the brakes to stop, and pull the clutch in before the engine stalls. Practise on RideCraft's simulator. ridecraft.in
**Instagram:** Stalling at signals? It starts 100 metres earlier 🛑 #learntoride #ridecraft

---

## 10. Ride along: 1st to 5th and back (~60 s) *(new)*

**Teaches:** a calm recap of the whole series, with minimal talk.

| Time | Visual | Narration | On screen |
|---|---|---|---|
| 0–4 | Cockpit at a standstill, checklist and live graph ♻ | "Every lesson so far, in one ride. Watch the checklist." | One full ride |
| 4–34 | Pull away, then 2nd, 3rd, 4th, 5th ♻ (ticks, dot climbing and dropping) | "Into second." / "Third." / "Fourth." / "And fifth." ♻ | Gear number |
| 34–52 | Slow first, then 4th, 3rd, 2nd ♻ | "Now slow down first." / "Down to fourth." / "Third." / "And second, nice and smooth." ♻ | Slow first |
| 52–60 | End card | "Try it free in RideCraft's simulator. Follow for more." | ridecraft.in |

**YouTube title:** Ride Along: Every Gear Change, 1st to 5th and Back #shorts
**Description:** A full ride on RideCraft's simulator with the 5-step checklist and live gear graph. Try it free at ridecraft.in
**Instagram:** Ride along 🏍️ 1→5→2, every change done right. Watch the checklist ✅ #motorcycle #ridecraft

---

## 11. Can you change gear without the clutch? (~55 s)

**Teaches:** clutchless upshifts work when the dogs are unloaded; downshifts are harsh; quickshifters automate the torque cut; beginners use the clutch.

| Time | Visual | Narration | On screen |
|---|---|---|---|
| 0–4 | Cockpit: upshift with the clutch untouched (advanced setting on) | "Can you change gear without the clutch? Yes, but…" | Without the clutch? |
| 4–18 | Shift-drum diagram: dogs locked under load, then free | "The dogs lock a gear while they carry the engine's push. Under load, they're jammed together and won't slide apart. Roll the throttle off for a moment, and they're unloaded, and they can slip free." | Loaded dogs jam |
| 18–32 | Cockpit: throttle open → refused ("under load"); throttle off → upshift with a small jolt | "With the throttle open, the lever won't move. Close it for an instant, lift, and the next gear goes in. Timing is everything." | Throttle off, then lift |
| 32–42 | Cockpit: clutchless downshift → hard jolt in the road view | "Changing down without the clutch is much harsher, because the revs don't match. That stresses the gearbox." | Downshift: harsh ✗ |
| 42–50 | Diagram hold | "Some bikes have a quickshifter. A sensor on the lever cuts the engine for a split second to do this automatically. Beginners: learn with the clutch first." | Learn with the clutch |
| 50–55 | End card | "Follow RideCraft for more riding lessons." | |

**Note:** RideCraft's simulator blocks clutchless changes unless "Advanced: allow gear changes without the clutch" is switched on in Settings. Video 04's "the gear won't go in" stays true for the default mode.

**YouTube title:** Can You Change Motorcycle Gears Without the Clutch? #shorts
**Description:** How clutchless upshifts work (unloaded dogs), why downshifts are harsh, and what a quickshifter does. Learn with the clutch first. ridecraft.in
**Instagram:** Clutchless shifting: possible ≠ necessary ⚙️ Here's the mechanism. #motorcycleengineering #quickshifter #ridecraft

---

## Production notes

- **Voice:** about 85 lines, of which roughly 25 are reused from v3. The new lines will take 1–2 days of Gemini quota.
- **New recordings needed:**
  - Short 6: jolt and smooth comparison with the clutch panel.
  - Short 7: labouring in 5th, plus the hill scenario.
  - Short 9: the stopping scenario.
  - Short 11: the advanced clutchless mode.
  - Short 5: the clutch cross-section plus the clutch panel.
  - Short 4: the shift-drum sequence.
- **Build order:** pairs in publishing order (1+2, 3+4, 5+6, 7+8, 9+10, 11). Each pair comes to you for a look before the next.
- **Deploy first:** Shorts 4–11 show the live gear graph, the clutch panel, the jolt, labouring and the clutchless setting. Those site changes should be deployed before the Shorts are published.

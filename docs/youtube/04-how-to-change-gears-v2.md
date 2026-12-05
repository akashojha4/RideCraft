# Video 04 v2: How to change gears (9–11 min, complete beginners)

Revision of v1 (5:08, `~/Desktop/RideCraft videos/04 How to change gears/`). v1 stays untouched; v2 goes to `04 How to change gears/v2/`.

Brief: the user's revision brief of 2026-11-17 (beginner rebuild: teach every visual before using it, a chai "Jerk Meter", one idea per screen, control colours, no dead air, music and sound effects).

---

## A. What is wrong with v1 (checked in the actual cut)

| v1 time | Problem | v2 fix |
|---|---|---|
| 0:00–0:18 | The hook opens on the gear-simulator page: dashboards, a numeric "Lurch 2.1 m/s²", small panel text. The beginner has been taught none of it. | Cockpit view: the over-rev needle slamming into the red, then the right way (see B2). No numbers. |
| 0:41–1:19 | The gear–speed chart appears complete at once. Axes, zones and five lines are never explained. Table text is small. | The graph is built step by step (section 3), 40 px+ text. |
| 1:19–1:50 | The gearbox diagram shows "Countershaft", "Sprocket" and "Mainshaft" unexplained, plus small info text. | A plain-language intro first. Labels hidden, a big ladder becomes the main visual. |
| 1:50 onward | The controls (throttle, clutch, foot lever, rev counter) are used before they are introduced. | New section 2, "Meet the controls". |
| v1 everywhere | All rings are orange, whatever the control. | Rings and key words use the control's own colour. |
| 3:14–3:51, 4:14 | App text on screen ("Try again", the "Passed / Not this time" banners, instruction paragraphs, Auto-clutch toggles); the "Skipped ahead" chip. | All cropped out or replaced. No jump-cut chip. |
| v1 audio | Voice only, so demos hold up to 3.1 s of silence. | Engine note, sound effects and light music. Silence never over 1 s. |

## B. Points in the brief that the simulator contradicts, with my proposal

1. **The cockpit shows no jerk.** I probed it on 2026-11-17: snapped and eased downshifts (3→2 at 30 km/h) give identical speed and RPM traces, and a snapped upshift doesn't trigger the cockpit's own lurch check. Only the gear simulator measures a jerk, and only on a downshift, modestly: snapped 2.0–2.1 m/s², eased 1.5 m/s², pass limit 1.8.
   **Superseded by B2 (no chai cup).** Original proposal: the chai cup is a 2D **ILLUSTRATION** of what a real motorcycle does, tagged "ILLUSTRATION · real bike". It spills on a snapped clutch and stays still on a smooth one, and it sits next to the cockpit footage. Narration never says "the simulator jerked". This follows VIDEO_PROMPT §3 (use an illustration when the simulator can't show something).
2. **"At 40 km/h, 5th = labouring ✗" is wrong for RideCraft's model.** At 40 km/h, 5th is 3,420 RPM, inside the green zone (labouring starts below 2,500).
   **Proposal:** at 40 km/h, 1st ✗ (10,690, red) and 3rd ✓ (4,990, middle), with "5th also works, just quieter". At 25 km/h, 5th ✗ (2,140, amber) and 2nd/3rd ✓.
3. **Mistake 1, "the lever won't move":** in the cockpit the foot lever still animates "▲ LIFT", but the gear stays in 1.
   **Proposal:** "The gear won't go in", with the gear number held on 1 and a clunk.
4. **Engine sound:** the site has engine sound, but the capture method records pictures only.
   **Proposal:** I log RPM 10 times a second while recording and synthesise an engine note whose pitch follows the needle. It will sound clean and simple, not like a real engine recording.
5. **Music:** I can't download licensed music. **Options:** (a) you give me a royalty-free track; (b) I generate a very soft synth pad; (c) no music. Sound effects (slosh, tick, clunk, beep) I can synthesise.
6. **"Narration never stops for more than 1 second"** conflicts with the silent 60 s ride-along (section 8).
   **Proposal:** the *audio* is never silent for more than 1 s (voice, engine, sound effects or music), and the *voice* pauses for at most about 3 s, except in the ride-along, where only the checklist ticks.
7. **VIDEO_PROMPT §6 says "voice only".** This video overrides that (engine, sound effects, music). I'll update the prompt only if you want this as the new standard.
8. **Voice quota:** about 1,250 words in roughly 95 lines. The Gemini voice quota may need two days.

## B2. Decisions (user, 2026-11-17)

- **Audio:** AI voice plus an **engine note** whose pitch follows the RPM needle (synthesised from RPM logged during recording, mixed well under the voice). **No music, no sound effects.** The "Sound" column below only means the engine note where it says "engine"; every other sound listed there is dropped.
- **No chai cup / Jerk Meter.** Every chai mention below is removed.
  - **Hook:** uses a mistake the cockpit really shows. Changing down too early makes the needle slam into the red with the engine note screaming. Then the same change done right: slow first, and the needle stays green.
  - **Mistake 2 (snapped clutch):** shows the lever snapping, says "on a real bike, the bike lurches", then shows the fix with the 1-2-3 count.
- **Pauses:** voice pauses about 2 s or less; the engine note fills the demos. The ride-along is narrated gear by gear.

## C. Colour key (used everywhere: rings, key words, graph, diagrams)

Clutch **orange #f97316** · Throttle **pink #f87171** · Foot gear lever **blue #38bdf8** · Engine RPM **cyan #22d3ee** · Redline/danger **red #ef4444** · Labouring **amber #f59e0b** · Happy zone **green #22c55e**.
Text is white, with the key word in its control's colour. At least 40 px, at most 6 words per callout. Chapter chip at the top left, e.g. "2/6 · The Graph".

## D. Scene-by-scene script

Narration is at about 130 words per minute. "Cockpit" means the RideCraft gears drill (localhost, 2× capture, guide boxes hidden). "Anim" means my own animation in RideCraft colours, using the site's numbers (`gears.ts`: RPM per km/h 1st 267 · 2nd 168 · 3rd 125 · 4th 101 · 5th 86; redline 9,000; labouring below 2,500).

| # | Time | Visual | On-screen text | Narration | Sound |
|---|---|---|---|---|---|
| **0 · HOOK** |
| 0.1 | 0:00 | Cockpit, 3rd at high speed: clutch in, press to 2nd, release. The needle slams into the red. Freeze-frame on the needle. | ✗ Wrong order | Hear that scream? That's a gear change done in the wrong order. By the end of this video, you'll never do it. | engine note screams |
| 0.2 | 0:10 | Same situation, done right: slow first, change down, clutch out smoothly. The needle stays in the green. | ✓ Right order | Same gear change, in the right order. Calm engine, smooth ride. | engine note |
| **1 · SAFETY + AGENDA** |
| 1.1 | 0:20 | Safety card | Helmet · closed area · instructor | First, the safe way to practise: a helmet on, a quiet closed area, and an instructor. Never a public road. | music |
| 1.2 | 0:30 | Agenda card, six items appear one by one as spoken | Why gears · The graph · The pattern · Up · Down · Mistakes | Here's the plan. Why gears exist, how to read one simple graph, the gear pattern, changing up, changing down, and two mistakes to avoid. | tick per item |
| **2 · MEET THE CONTROLS** (chip "1/6 · Controls") |
| 2.1 | 0:45 | Cockpit wide, then zoom to the throttle. Pink ring. Throttle twists open. | Throttle · right hand | Your right hand holds the throttle. Twist it towards you, and the engine works harder. | engine rises |
| 2.2 | 0:55 | Zoom to the clutch lever. Orange ring. Lever pulls in. | Clutch · left hand | Your left hand has the clutch lever. Pull it in, and the engine is disconnected from the rear wheel. | engine idle |
| 2.3 | 1:05 | Anim: two clutch plates, apart (engine spins, wheel still) → touching ("bite") → locked. Orange. | Apart · Bite · Locked | Let it out, and two plates press together. The point where they first grip is called the bite. That's where the engine starts to push the bike. | soft whoosh |
| 2.4 | 1:20 | Anim side view (ILLUSTRATION): rider's left boot over a blue gear lever, beside the cockpit foot close-up. Boot presses, then lifts. | Left foot · gear lever | Your left foot works the gear lever. It's this blue stick under your boot. Press it down to go down a gear. Lift it up to go up a gear. | click per move |
| 2.5 | 1:32 | Zoom to the dash. Cyan ring on the rev counter, then on the gear number. | Rev counter · gear number | On the dash, this needle is the rev counter. It shows how fast the engine is spinning. And this number tells you which gear you're in. | engine sweeps up and back |
| **3 · WHY GEARS + READING THE GRAPH** (chip "2/6 · The Graph") |
| 3.1 | 1:45 | Anim: a bicycle with a small and a big rear cog, legs pedalling. | Low gear: easy, slow · High gear: hard start, fast | You already know gears from a bicycle. A low gear is easy to pedal, but slow. A high gear is hard to start in, but fast once you're moving. | pedalling clicks, music |
| 3.2 | 2:00 | Anim: an engine icon with a happy face in the middle, a strained face at both ends. | Engines like the middle | An engine is the same. It's happy spinning at a medium speed. Too slow, and it struggles. Too fast, and it screams. | low lug, then a scream (short) |
| 3.3 | 2:12 | Graph build a): empty axes. The bottom label slides in. | Road speed → how fast the bike moves | Here's one simple graph. Along the bottom is road speed: how fast the bike is moving. | tick |
| 3.4 | 2:20 | Up the side, a cyan label slides in. | Engine RPM ↑ → how fast the engine spins | Up the side is engine RPM: how fast the engine is spinning. RPM means revolutions per minute. | tick |
| 3.5 | 2:30 | b) A red band paints in at the top. | Redline: engine screaming | At the top is the red zone, the redline. Up here the engine is screaming, and it can be damaged. | warning beep |
| 3.6 | 2:39 | An amber band paints in at the bottom. | Below 2,500: struggling | At the bottom, below about two and a half thousand, the engine struggles. Riders call that labouring. | low lug |
| 3.7 | 2:49 | The green middle paints in. | Happy zone | And in between is the happy zone. That's where we want to stay. | soft chime |
| 3.8 | 2:55 | c) The 1st-gear line draws with a tiny bike icon on it. A mini rev counter inset matches the RPM; the engine note rises. At about 34 km/h it enters red. | 1st gear · runs out at ~34 km/h | Now, first gear. As the bike speeds up, the engine spins faster and faster. And here, at about thirty-four kilometres an hour, first gear runs out of room. | engine rises, beep at red |
| 3.9 | 3:10 | d) The 2nd line draws. At 30 km/h the dot drops straight down from line 1 to line 2 (8,000 → 5,040). | Same speed · slower engine | Change up to second, and watch the dot. The speed stays the same, but the engine drops to a calmer speed. | engine drops, tick |
| 3.10 | 3:22 | The 3rd, 4th and 5th lines draw; the dot steps down each time. | Every gear up = calmer engine | Third, fourth, fifth. Each gear up lets the engine spin slower at the same road speed. | three soft drops |
| 3.11 | 3:32 | e) A vertical line at 40 km/h. A 3-2-1 countdown ring. | At 40 km/h, which gear? | Quick quiz. You're doing forty. Which gear would you pick? | countdown ticks (2 s) |
| 3.12 | 3:38 | Reveal: 1st dot in red ✗, 3rd dot in the middle of green ✓, 5th dot low in green. | 1st ✗ red · 3rd ✓ | First? Way into the red. No. Third sits right in the happy zone. Fifth works too, just quieter. | buzz, chime |
| 3.13 | 3:50 | f) Line moves to 25 km/h. The 5th dot falls into amber ✗; 2nd and 3rd in green ✓. | At 25: 5th ✗ · 2nd/3rd ✓ | Now slow to twenty-five. Fifth drops into the struggling zone. Second or third keeps the engine happy. | lug, chime |
| 3.14 | 4:00 | Takeaway card | Gears keep the engine happy. | So that's the whole idea. Gears keep the engine in its happy zone, whatever speed you're doing. | chime |
| **4 · THE GEAR PATTERN** (chip "3/6 · The Pattern") |
| 4.1 | 4:10 | Lesson gearbox diagram, labels masked; gear pairs light one at a time (optional, 8 s). | Gear pairs · different sizes | Inside the gearbox are pairs of gears of different sizes. Choosing a gear simply locks one pair in. | soft clicks |
| 4.2 | 4:22 | Big blue 1-N-2-3-4-5 ladder (Anim) next to the cockpit foot close-up. | 1 · N · 2 · 3 · 4 · 5 | On most motorcycles, the pattern is one, neutral, two, three, four, five. Some bikes have four or six gears, so check your handbook. | — |
| 4.3 | 4:34 | Foot presses: 1 lights. | Press = 1 | Press down for first. | click |
| 4.4 | 4:38 | Half-lift: N lights green. | Half-lift = N | Half a lift for neutral. The green N tells you it's found. | click |
| 4.5 | 4:44 | Lift, lift, lift, lift: 2-3-4-5 light. | Lift = 2 · 3 · 4 · 5 | Then lift for every gear above: two, three, four, five. | four clicks |
| 4.6 | 4:52 | Ladder pulses with the rhyme, twice. | One down, four up | One down, four up. Say it with me. One down, four up. | tick per beat |
| **5 · CHANGING UP** (chip "4/6 · Changing up") |
| 5.1 | 5:00 | Cockpit at 0.5× speed. Persistent checklist at the right. Mini graph at the bottom left (dot on line 1). | 5 steps (checklist) | Time to change up. You're rolling in first, and the revs are climbing. Five steps. | engine (from RPM log) |
| 5.2 | 5:10 | Throttle zoom, pink ring; throttle closes. Checklist ✓1. | Throttle off | One: throttle off. | tick |
| 5.3 | 5:15 | Clutch zoom, orange ring; lever in. ✓2 | Clutch in | Two: clutch in. | tick |
| 5.4 | 5:20 | Foot + ladder zoom, blue ring; 1 → 2. ✓3 | Lift | Three: lift the lever, firmly, into second. | click, tick |
| 5.5 | 5:27 | Clutch zoom; lever eases out. ✓4. Mini-graph dot drops to line 2. | Clutch out, smoothly | Four: let the clutch out, smoothly. Watch the dot drop to the second-gear line. | engine drops, tick |
| 5.6 | 5:37 | Throttle zoom; opens. ✓5. | Throttle on | Five: throttle back on. Smooth, with no jerk. | engine rises |
| 5.7 | 5:45 | 2→3 at 0.75×, wide view, rings only. Checklist resets and ticks faster. | 2 → 3 | Second to third, a little quicker. Same five steps, same order. | ticks, engine |
| 5.8 | 6:00 | 3→4 at real speed, no labels, checklist ticks. | — | And third to fourth at real speed. See? It becomes one smooth movement. | ticks, engine |
| 5.9 | 6:10 | Dash zoom, RPM rising, cyan ring. | Change up before the red | Change up as the revs rise, well before the red. In this demo that's about five to seven thousand. On a real bike, listen to the engine and follow your handbook. | engine |
| **6 · CHANGING DOWN** (chip "5/6 · Changing down") |
| 6.1 | 6:22 | Big title card | Slow down FIRST, then change down. | Changing down has one big rule. Slow down first. Then change down. | chime |
| 6.2 | 6:30 | Graph: dot on line 3 at 68 km/h; a ghost dot jumps up to line 2 at 68, into red (11,400). | 2nd at 68 = red ✗ | Here's why. At sixty-eight, second gear would need the engine to spin into the red. Far too fast. | warning beep |
| 6.3 | 6:40 | Cockpit: 3rd at 68 km/h → clutch in, press to 2nd → needle slams into red. | Over-rev ✗ | Watch the needle. It slams into the red. That's called an over-rev, and it's hard on the engine. | engine screams, beep, slosh |
| 6.4 | 6:52 | Cockpit: same speed, front brake down to about 44 km/h, then clutch in, press to 2nd, ease out. Needle stays green. Mini graph dot on line 2 in green. | Slow first ✓ | Now the right way. Brake down to about forty-four first. Then clutch in, press down to second, and let the clutch out smoothly. The needle stays in the green. | brake hiss, click, engine |
| 6.5 | 7:08 | Mini graph: the dot slides down line 2 as the speed falls; cyan arrow. | Engine braking | Notice the bike keeps slowing. The engine itself is holding you back. That's called engine braking. | engine falling |
| 6.6 | 7:18 | Card | One gear at a time | And always change down one gear at a time. | tick |
| **7 · TWO MISTAKES** (chip "6/6 · Mistakes") |
| 7.1 | 7:30 | Cockpit foot + dash zoom: foot lifts without the clutch; the gear stays 1. Red ✗. | No clutch ✗ | Mistake one: moving the gear lever without the clutch. The gear won't go in. On a real bike, it can crunch. | clunk |
| 7.2 | 7:45 | Fix card | ✓ Clutch in, every time | The fix: clutch in, every single time. | chime |
| 7.3 | 7:52 | Cockpit: change, clutch lever snaps out (orange ring on the lever). | Clutch snapped ✗ | Mistake two: snapping the clutch out after the change. On a real bike, that's what makes it lurch. | engine |
| 7.4 | 8:04 | The same change, the clutch eased out over a big 1-2-3 count. | 1 · 2 · 3 | Let it out over a slow count. One, two, three. Smooth. | engine |
| 7.5 | 8:20 | Fix card | ✓ Out smoothly · 1-2-3 | The fix: let the clutch out smoothly, every time. | chime |
| **8 · RIDE-ALONG** |
| 8.1 | 8:30 | Cockpit, one continuous real-speed run: standstill → 1 → 5, then down to 2. Only the checklist (ticking every change) and a big gear number. | big gear number | Let's put it all together. Ride along, and watch the checklist. *(Then one short line as each change happens:)* Into second. Smooth. · Third. Same five steps. · Fourth. Throttle off, clutch, lift. · And fifth. Cruising. · Now slowing down first. · Down to fourth. · Third. · And second, nice and smooth. | — |
| 8.2 | 9:25 | Same view, end of the run | Try it free · link below | Now try it yourself in RideCraft's free simulator. The link is below. | music |
| **9 · SUMMARY + CTA** |
| 9.1 | 9:35 | Summary card built line by line (5 steps, then "Changing down: slow first · one gear at a time · smooth clutch"). | as spoken | To change up: throttle off. Clutch in. Lift. Clutch out, smoothly. Throttle on. To change down: slow down first, one gear at a time, with a smooth clutch. | tick per line |
| 9.2 | 9:55 | CTA card, 8 s: logo, ridecraft.in, looping simulator clip, disclaimer ≥ 24 px | Practise free · ridecraft.in | Practise free at ride craft dot in. RideCraft is a learning aid, not a licence. Follow your handbook, and practise with a qualified instructor. | music out |

About **1,250 words**, **≈ 10:05**.

## E. Production plan

- **Recordings (localhost only):**
  - cockpit hook (snap/ease);
  - controls tour;
  - change-up at 0.5×, 0.75× and 1×;
  - 68 km/h over-rev and the slow-first version;
  - no-clutch;
  - snap/ease replay;
  - the continuous ride-along;
  - lesson gearbox diagram.
  - RPM and speed are logged at 10 Hz for the engine note, the mini graph and the checklist ticks.
- **Animations (HTML/SVG rendered to frames):**
  - graph build (all steps), mini graph, side-view boot (ILLUSTRATION), clutch plates, bicycle, engine faces;
  - big ladder, checklist, chapter chips, cards.
- **Audio:** Gemini voice (~100 lines) plus a synthesised engine note following the logged RPM, mixed under the voice, −16 LUFS. No music, no sound effects.
- **Checks (VIDEO_PROMPT §8):**
  - frame per line;
  - colour key;
  - text ≥ 40 px, ≤ 6 words;
  - no app text;
  - audio never silent > 1 s;
  - transcription, listening pass, subtitles.

## F. Checklist against the brief

- [ ] Every visual explained before use · one idea per screen · panels ≥ 80% of frame
- [ ] No app text ("Try again", banners, toggles, paragraphs); no "Skipped ahead"
- [ ] Text ≥ 40 px, ≤ 6 words · control colours everywhere
- [ ] Chapter chips · every term explained in one line (RPM, redline, labouring, bite, neutral, over-rev, engine braking)
- [ ] Graph built a → g, quiz at 40 and 25 km/h with correct answers
- [ ] Changing up: checklist ticks, mini graph in sync, 0.5× → 0.75× → 1×
- [ ] Changing down: rule card, over-rev in the cockpit, slow-first version, engine braking
- [ ] Mistakes with fix cards · continuous ride-along · line-by-line summary · CTA ≤ 8 s, disclaimer spoken
- [ ] AI voice + engine note following the needle · no music, no sound effects · voice pauses ≈ 2 s or less

## G. Made 2026-11-18 (English, 9:02)

Output: `~/Desktop/RideCraft videos/04 How to change gears/v2/`, containing `how-to-change-gears.mp4`, `.en.srt`, `chapters.txt`, `thumbnail.png` (from v1) and `QC.txt`.

Scripts: `lines04b.mjs`, `anim04b.html` (graph build, clutch, bicycle, faces, ladder, cards), `record04b.mjs` (RPM/speed/gear logged at 10 Hz), `engine04b.mjs` (engine note), `side04b.mjs` (checklist, mini graph, gear number), `compose04b.mjs`, `srt04b.mjs`.

Changes from the table, forced by the footage or the logs:
- **Braking:** uses the cockpit's "spring back" setting only around the brake; otherwise the brake stays applied.
- **Driving fixes:** the throttle fully closes before every change; every clutch release finishes fully out. These fixed RPM spikes and slipping clutches.
- **Ride-along:** downshifts on engine braking instead of the brake. Three narrator lines were added in the long acceleration gaps ("Let the revs build again." · "Every change, the same order." · "Revs rising. Almost time for fifth.").
- **Changing down line:** "Always change down one gear at a time." (the take dropped "And").

Chapters:
0:00 That scream · 0:16 Safety and plan · 0:40 Meet the controls · 1:39 Why gears · 2:02 Reading the graph · 3:40 The gear pattern · 4:23 Changing up · 5:29 Changing down · 6:23 Two mistakes · 7:09 Ride along · 8:32 Summary

## H. v3 changes (made 2026-11-19, 9:39, `04 How to change gears/v3/`)

User decisions:
- Keep the "Inside the clutch" drawing.
- Remove the bicycle; explain why gears are necessary instead.
- Use the site's own diagrams everywhere else.
- Hook B2, "listen to the engine". It uses the dashboard only, because viewers can't read a graph in the first 10 seconds.

| Part | v3 |
|---|---|
| Hook (new) | "Your bike has five gears. But when do you actually change? Listen." / "Too late. That's a scream." / "Right there. Calm and smooth." / "And when it sounds like this, change down." / "By the end of this video, you'll know exactly when, just by listening." Dashboard close-up: 1st to the limiter, change up; labouring in 3rd, change down to 2nd. |
| Why gears (replaces bicycle + engine face) | Site RPM gauge: "So why does a motorcycle need gears? An engine only works well in a range. Too slow, and it struggles. Too fast, and it screams." Site push-at-the-tyre chart: 816 N in 1st, "twenty-eight kilometres an hour"; higher gears push less, "Fifth pushes about a third as hard, but can reach almost ninety"; "One gear can't do both. That's why we have five: low gears to get moving, high gears to cruise." |
| Graph | Site gear–speed chart, revealed step by step. New first line: "Remember the needle from the start? This graph shows what was happening." Line 1 is now "Along the bottom is road speed: how fast the bike is moving." |
| Gear pattern | Site gearbox diagram (Press / Half-shift / Lift, green N). |
| 68 km/h in 2nd | Site gear–speed chart. |
| Changing up, over-rev, slow first, ride-along | Cockpit with the site's live gear graph (new `GearSpeedPlot`) under the checklist. |

Known imperfections are listed in `v3/QC.txt`.

# Video 2 — How to start a geared motorcycle (the sequence)

> **Revision 2 (2026-11-14)** is the current cut: `~/Desktop/RideCraft videos/02 How to start a geared motorcycle/v2/`.
> Its narration (39 lines, demo and recap spoken) lives in `_pipeline/lines02b.mjs`, and it supersedes the "Gemini TTS" list below.
> It changed the following:
> - the kill switch is shown at OFF, then at RUN;
> - "about a quarter throttle" is spoken with the real-bike qualification, and there's no on-screen production note;
> - the feet-on-pegs step is shown as a labelled illustration;
> - "eyes ahead" is simplified, with no claim that the steering wanders;
> - the end card is 8 s long.


Read this while you record. One skill, one payoff. **Length follows the narration:** record the voice first, build the cut around its real duration (expect roughly 2:30–3:00), then set the chapter times. Don't add footage to hit a target. You are not on camera — only RideCraft and your voice.

This follows Video 1 (*Why new riders stall*). Do **not** re-teach plates, the friction zone, or why a dump stalls. Name the biting point. Do not explain it.

**Do not present the start sequence three times.** Teach it once in Shot C, step by step with the controls. In Shot D, *show* the whole start from the seat (Watch at **1.0×**, not 0.5×) **without narrating the seven words again**. The recap card shows the seven words **silently for 8 s**. The clutch-throttle pull-away is for Shorts, not the long.

**Title to publish:** How to Start a Geared Motorcycle (the sequence, not the button)

**Backup titles:**
- Engine running is not the same as moving off
- Neutral, start, clutch in, first — then go

---

## Claude Code — paste this into VIDEO_PROMPT.md as the TOPIC block

- **Script file:** `docs/youtube/02-how-to-start-a-geared-motorcycle.md`
- **Topic / title idea:** How to start a geared motorcycle — step by step
- **The one mistake beginners make:** treating “engine running” as “ready to ride” (wrong order: start in gear, throttle in neutral, or clutch out too soon)
- **Simulators / pages to film:**
  - `http://localhost:5173/simulators/cockpit?practice=start-and-move-off` (Rider view + Watch how it’s done at **1.0×**)
  - `http://localhost:5173/simulators/starting` (ignition / kill / N / starter — one beat each)
  - `http://localhost:5173/simulators/clutch-throttle` (pull away for **Shorts only** — not in the YouTube cut)
- **Target length:** YouTube: whatever the recorded narration needs (expect about 2:30–3:00; don't pad) · reels 30–45 s
- **Anything special:**
  - Video 1 already covered stall + clutch. Do not repeat it.
  - Stop once they are rolling in first at ~10 km/h. Do not change into second.
  - **~10 km/h is the RideCraft simulator's demonstration endpoint, not a real-world speed you must reach to finish moving off.** Never say it as a target in the narration.
  - **Pacing (Video 1 lesson):** do not bake 1.1 / 1.2 / 1.25 on the whole cut. Hook, bite hold, and move-off stay **1.0×**. Silent pads **1.1× max**. Never speed Watch. Trim repeats instead of speeding voice.
  - Watch at **1.0×**, ~18–20 s, cut on “then out.” Do not use 0.5×.
  - Mute RideCraft. Do not write “hear that” — the engine is silent.
  - Do not redesign the simulator. Do not commit, push or deploy. Record on localhost only.
  - Show narration lines, shot list and reel scripts, then wait for OK.

Reuse `~/Desktop/RideCraft videos/_pipeline/`. Quality reference: `~/Desktop/RideCraft videos/01 Why new riders stall (re-cut)/`.

---

## Learning objectives

By the end, a beginner who watched Video 1 can:

1. Tell **starting the engine** apart from **moving off**.
2. Run the RideCraft start sequence in order: **Neutral → Start → Clutch in → First → A little throttle → Bite → Out**.
3. Sit so hands and feet are on the controls, and look ahead — not at the levers.
4. Practise a smooth first-gear start in the simulator, then only in a closed area with an instructor.

They will **not** get: clutch-plate theory, a hill start, or changing to second.

---

## Lesson outline

| Beat | Where it lives | View |
|---|---|---|
| Hook | Shot A: throttle in N (main), start-in-gear (2 s) | Rider |
| Roadmap | Card, 8 s | Card |
| Get it running | Shot B, one beat per step (~25 s) | Starting sim |
| Get first, then move | Shot C, teach once (~70 s) | Rider punch-ins |
| Two mistakes | Shot C cuts: dump + look down | Rider |
| From the seat | Shot D, Watch 1.0×, ~20 s | Rider + checklist |
| Recap | Card, 8 s | Card |
| CTA + safety | End card, 8–10 s | Card |

Clutch-throttle pull-away = **Shot S**, recorded last, used in Shorts. Not in the YouTube timeline.

Do not force Machine / Road / Split into every beat.

---

## Teaching sequence (why this order)

Beginners stall in Video 1 because they dump the clutch. They stall in real life because they **skip a step**. So this video is a checklist, not a mechanism lesson.

Hook the confusion: engine on, still going nowhere.

Then three jobs only:

1. **Get it running** in neutral (motorcycle stable / kill switch RUN as one spoken line, not a scene). Mention a side-stand switch only if the bike being described needs it.
2. **Get first without a jump** — clutch fully in, then first.
3. **Move off** — a little throttle, ease to the bite, then fully out.

Video 1 already proved why the middle of the lever matters. Here you only say: *you already know the bite — now put it in the right place in the sequence.*

---

## Before you press record

1. Dev server: **localhost:5173** (never www.ridecraft.in — GA4 would count it).
2. Browser: Chrome or Edge, **1920×1080**. Fill the screen on the cockpit. **Mute RideCraft sounds.**
3. Dark charcoal + orange as the site is. No 3D, no stock, no redesign.
4. Keyboard (click the cockpit once so it has focus):

| Key | Control |
|-----|---------|
| **A** | Clutch in (hold) |
| **Z** | Clutch out (hold) |
| **↑** | Throttle |
| **D** | First gear (press down) |
| **E** | Second (do **not** use in this video) |
| **I** | Starter |
| On-screen **N** | Neutral |

5. Dashboard numbers you may show (RideCraft’s model — do not invent others): idle about **1,400 RPM**; throttle about a **quarter**; move-off done at about **10 km/h** with the clutch fully out; gear **N** then **1**.
   - The quarter throttle and the ~10 km/h endpoint are **RideCraft's demonstration settings**, not universal technique. The right amount of throttle depends on the motorcycle, engine, terrain and conditions. If the quarter shows on screen, label it **RideCraft demo setting**. Never say "a quarter" as an instruction.
   - **Starter interlocks differ between motorcycles** (clutch switch, neutral switch, side-stand switch). The simulator refusing the starter in gear is *this* simulation's behaviour; present it as "on many bikes", never as a universal rule. And keep the difference clear: the **starter not cranking** is not the same as the **engine not firing**.
6. This motorcycle in the scenario starts **in first, engine off** — as many real bikes are parked. Finding N is the first action, not a garnish.
7. Speak slower than feels natural. One control highlighted at a time. Never paragraphs on screen.
8. **Do not change site code. Do not commit, push or deploy.** If a crop needs an overlay, do it in `compose3.mjs`, not in React.

**Disclaimer — say it only on the end card, and paste it in the description.** One short safety line is allowed in Shot B (“closed area, instructor”). Do not read the handbook paragraph in the middle of the video.

---

## Pacing (do this, don’t speed the file)

Video 1 felt slow because of repeats and holds, not because 1.0× voice was wrong.

| Picture | Speed |
|---|---|
| Hook, bite hold, move-off, Watch | **1.0×** |
| Silent pads between lines | **1.1× max** |
| Whole-file 1.1 / 1.2 / 1.25 | **Do not** |
| Watch how it’s done | **1.0×**, never 0.5× |

Cut dead air. Do not stack `pace.mjs` on top of a slow Watch.

---

## Shot list (record this order)

Leave 2 seconds of silence at each cut. Log line starts in `timeline.json` if you are on the pipeline.

### Shot A — The wrong start (hook, ~10 s)

**URL:** `http://localhost:5173/simulators/cockpit?practice=start-and-move-off`  
**View:** Rider. Fill the screen.

**Open on this freeze (the title):** Neutral, engine idling, handful of throttle. Dash: **N**, revs up, **0 km/h**. Hold two seconds. Overlay: **Engine running ≠ moving**. Do not say “hear that” — the engine is muted.

Then a **2 s** insert: still in **first**, clutch out, press Start (**I**). If the sim refuses the starter, that is the picture — gear **1**, engine **OFF**. Overlay: **Starter won’t operate (on many bikes)**. Do not sit on this hold.

Optional thumbnail: the N / revs / 0 km/h frame, not the dead starter.

### Shot B — Get it running (~25 s)

**URL:** `http://localhost:5173/simulators/starting`  
Punch in on the step being spoken. **One beat each** — not a second lesson.

1. Green **N**
2. Ignition ON
3. Kill switch RUN
4. Clutch in (habit)
5. Starter, release. Idle ~1,400 RPM. Speed still 0.

**Do not** walk the plates. A 3 s glance at the crank turning while the wheel is still is enough.

Spoken over the first beat, one line only: helmet on, motorcycle stable, a safe practice area with an instructor.

### Shot C — Get first, then move (~70 s)

**URL:** `http://localhost:5173/simulators/cockpit?practice=start-and-move-off`  
**View:** Rider. Punch-ins: left hand, left foot, cluster, right grip. One at a time. Posture is **one line**, not a tour.

From engine idling in **N**:

1. Look at the road. Hands on the bar, left toes on the gear lever, feet supporting you while stationary.
2. Clutch fully in (**A**). Cluster still **N**.
3. **D** into first. Cluster **1**. Engine still running.
4. A small, steady amount of throttle (**↑**) — revs lift, not a scream. (The sim's demo uses about a quarter; if it shows, label it **RideCraft demo setting**.)
5. Ease clutch toward the bite until it creeps. Hold **~2 s**. Overlay: **Bite**
6. Keep releasing the clutch smoothly as it accelerates, to ~10 km/h (the sim's demo endpoint). Overlay: **Out**. Once it's moving and stable, the line about feet onto the pegs goes here.

**Two mistake takes only** (2–3 s each, labels only):

| Take | What you do | Label |
|------|-------------|--------|
| 1 | Clutch snaps out (**Z** hard) | Too fast |
| 2 | Look down at the lever while moving | Look ahead |

Do **not** also shoot “too much throttle” or “wrong gear” for the long — the hook already is those two. Keep extra takes if you want them for Shorts.

### Shot D — From the seat (~18–20 s)

**URL:** `http://localhost:5173/simulators/cockpit?practice=start-and-move-off`  
**View:** Rider. **Watch how it’s done at 1.0×** (not 0.5×). Cut on “then out” / Ride away / ~10 km/h. **Stop before second.** If Watch will not stop, hard-cut in edit.

**Don’t narrate the seven words here.** One line in (“Here it is from the seat.”), then let the demo play under the checklist, and one line out.

Keep the move-off checklist. Cover the **X** and **Start** chrome if they sit in frame.

### Shot E — Recap + end card (8 s + 8–10 s)

Recap card: the seven words on screen, **silent, 8 s**. No voice over it.

Then end card:

`Try it free — ridecraft.in`  
Lesson: Starting and moving off  
Simulator: Cockpit · Starting

Full disclaimer is spoken **here only**. Fade out ~1 s after the last word.

### Shot S — Pull-away (Shorts only, record last)

**URL:** `http://localhost:5173/simulators/clutch-throttle`  
Exercise: **Pull away without stalling**. Crop the lesson essay.

One clean pull-away to ~10 km/h. **Do not put this in the YouTube timeline.** (Superseded 2026-11-16: the two Shorts below reuse v2 shots instead, so Shot S is not needed.)

---

## Storyboard (~3:30 YouTube cut)

| Time | Scene | Picture | On screen |
|------|-------|---------|-----------|
| 0:00 | A | N, revs up, 0 km/h | **Engine running ≠ moving** |
| 0:06 | A insert | 1, Start refused | **Starter won’t operate (many bikes)** |
| 0:08 | Card | Roadmap, **8 s** | 1 Get it running · 2 First without a jump · 3 Move off |
| 0:16 | B | N → RUN → starter, one beat each | **N** then **RUN** then idle |
| 0:42 | C | Punch-ins: clutch, 1, a little steady throttle | **Clutch in → 1** · **A little** |
| 1:10 | C | Bite hold 2 s, then out to 10 km/h | **Bite** then **Out** |
| 1:32 | C mistakes | Dump, then look down | **Too fast** · **Look ahead** |
| 1:42 | D | Watch **1.0×**, cut before second, no spoken list | checklist |
| 2:02 | Card | Recap, **8 s, silent** | ✓ N Start Clutch First Throttle Bite Out |
| 2:10 | E | End card, 8–10 s | URL + disclaimer |
| ~2:20 | — | These times are estimates. Record the narration first, cut to its real length, then update these rows and the chapters. Don't add footage to fill time. | |

Roadmap line: **“In the next few minutes”** — the real length is only known once the narration is recorded.

---

## Spoken script

Read the lines. Square brackets are actions, not speech.

---

**[Shot A. N, engine idling, handful of throttle, 0 km/h.]**

Most people think starting a geared motorcycle is just pressing the button.

That’s only half the job.

Look: revs up. Speed still zero. The engine is running. You are not moving.

**[2 s: first gear, Start does nothing.]**

On many bikes, the starter won’t operate if you’re in gear with the clutch released. That’s why it helps to know your bike’s starting interlocks.

Starting the engine, and moving off, are two different jobs.

If you watched the last video, you already know the clutch is not an on-off switch. This video is the order.

**[Roadmap card, 8 s.]**

In the next few minutes: get it running, get first without a jump, and move off.

**[Shot B — starting trainer, one beat each.]**

Helmet on, motorcycle stable, and a safe practice area with an instructor — not a public road.

Green N. Neutral. If you parked in first, that’s a gentle half-lift, not a stomp.

Ignition on. Kill switch to RUN. If that switch is off, nothing starts.

Clutch in. That’s a habit, in case a gear is still selected.

Then the starter. Press, engine fires, release. Revs settle. Speed is still zero. You have started the engine. You have not started riding.

**[Shot C — rider view, Fill the screen.]**

Look at the road, not the lever. Keep your feet supporting you while you’re stationary.

Clutch fully in, to the bar.

Then first — one press down. You want a 1 on the dash.

A small, controlled amount of throttle. Keep it steady.

**[Ease to the bite. Hold two seconds.]**

Now the part you practised last time. Ease to the bite. It creeps. Hold it.

Continue releasing the clutch smoothly as the motorcycle accelerates.

As the bike begins moving and becomes stable, bring your feet onto the pegs.

**[Two mistake cuts.]**

Snap the clutch, and it stalls or lunges — same mistake as video one, just later in the sequence.

Looking down at the lever makes the steering wander. Look where you want to go.

**[Shot D — Watch at 1.0×. Cut before second.]**

Here it is from the seat.

**[Let the demo play; no voice over the steps.]**

Repeat it until it’s boring.

**[Recap card, 8 s, silent: the seven words on screen.]**

**[End card.]**

Try it yourself, free, no account. The link is in the description.

RideCraft is a learning aid, not a licence. Follow the motorcycle’s own handbook. Wear a helmet. Practise only in a closed area, with a qualified instructor.

---

## Gemini TTS (pipeline / Charon)

Key at `~/.config/ridecraft/gemini_key`. **Never print the key.** Voice **Charon**. **One request per line.** Delivery is the bracketed tag at the start of each line — the model reads anything else aloud.

YouTube tag (every line):  
`[calm, slow, patient motorcycle instructor, close to the mic, plain, no excitement]`

Reels tag:  
`[clear, confident motorcycle instructor, a little brisk, warm, close to the mic]`  
Hinglish: add `Hindi` to that tag. Roman script in the transcript.

Parse the RIFF `data` chunk. Transcribe and retry if it speaks the tag or misses the line.

Count before you generate. This YouTube list is **37 lines**. Flash-TTS daily quota is tight.

### Shot A

Most people think starting a geared motorcycle is just pressing the button.

That’s only half the job.

Look: revs up. Speed still zero.

The engine is running. You are not moving.

On many bikes, the starter won’t operate if you’re in gear with the clutch released. That’s why it helps to know your bike’s starting interlocks.

Starting the engine, and moving off, are two different jobs.

If you watched the last video, you already know the clutch is not an on-off switch.

This video is the order.

### Roadmap

In the next few minutes: get it running, get first without a jump, and move off.

### Shot B

Helmet on, motorcycle stable, and a safe practice area with an instructor, not a public road.

Green N. Neutral.

If you parked in first, that’s a gentle half-lift, not a stomp.

Ignition on. Kill switch to RUN.

If that switch is off, nothing starts.

Clutch in. That’s a habit, in case a gear is still selected.

Then the starter. Press, engine fires, release.

Revs settle. Speed is still zero.

You have started the engine. You have not started riding.

### Shot C

Look at the road, not the lever.

Keep your feet supporting you while you’re stationary.

Clutch fully in, to the bar.

Then first. One press down.

You want a 1 on the dash.

A small, controlled amount of throttle. Keep it steady.

Now the part you practised last time. Ease to the bite.

It creeps. Hold it.

Continue releasing the clutch smoothly as the motorcycle accelerates.

As the bike begins moving and becomes stable, bring your feet onto the pegs.

Snap the clutch, and it stalls or lunges.

Looking down at the lever makes the steering wander.

Look where you want to go.

### Shot D

Here it is from the seat.

Repeat it until it’s boring.

### Recap + end

(Recap card is silent; no line.)

Try it yourself, free, no account. The link is in the description.

RideCraft is a learning aid, not a licence.

Follow the motorcycle’s own handbook.

Wear a helmet. Practise only in a closed area, with a qualified instructor.

---

## Common mistakes (say them; don’t re-teach Video 1)

| Mistake | In the long? | What to show | One line |
|---------|--------------|--------------|----------|
| Engine on, still in N, lots of throttle | Hook | N, high revs, 0 km/h | Running is not moving |
| Start in gear, clutch out | Hook, 2 s | Gear 1, starter refuses | On many bikes the starter won’t operate |
| Clutch dumped | One cut | Stall / lurch | Same as video one |
| Eyes down | One cut | Lever in frame | Look where you want to go |
| Handful of throttle in the bite | Shorts only | High RPM, then jump | Small and steady, not a sudden handful |
| Wrong gear while rolling | Shorts only | Dash 2 or N | You want 1 |

Safety: one line in Shot B. Full disclaimer on the end card and in the description.

---

## Short v3 — extended to ~58 s (2026-11-16)

Why: v2 left out the gear ladder (the 5-4-3-2-N-1 strip at the cockpit's far bottom-left was outside every crop) and some steps.
Added: safety line; ladder + pedal close-ups (green N, half-lift 1 → N, PRESS N → 1); the pattern line "First is below neutral. Second to fifth are all up." over a big ladder close-up; "as a habit, in case a gear is still selected"; "not a handful"; "Hold it there for a moment"; "feet up on the pegs, eyes ahead"; a spoken recap. Wide crops now include the ladder.
Scripts: `shortw-lines.mjs` (lines, crops), `tight.mjs` (cuts + shortens pauses inside takes), `compose-shortw.mjs`. Output: `shorts/v3/` with QC.txt. 2026-11-17: the user found the recap too fast and out of sync, so the recap take is now split at its pauses into one clip per word, played at 1.0× with a 0.6 s pause, each word with its own picture and highlighted in the caption. English 61.9 s, Hinglish 62.1 s.

## Short v2 — the only Short from this video (made 2026-11-16)

**Why it changed:**
- 02b is dropped; the published reel "Why new riders stall" already covers it.
- 02a is rebuilt with the engine figures from the starting trainer, readable gear close-ups, and framing that changes with the teaching point, per the Shorts brief in [VIDEO_PROMPT.md](VIDEO_PROMPT.md).

**Output:** `~/Desktop/RideCraft videos/02 How to start a geared motorcycle/shorts/v2/`
- English 35.5 s, Hinglish 37.1 s, plus covers, `post-captions.txt` and `QC.txt` (clip list, sync, accuracy).

**Scripts:** `_pipeline/shortv-lines.mjs` → `gemini-lines.mjs` (`SH02=v-en`) → `compose-shortv.mjs` (`LANG2=en`).

**Narration (English):**
- "The engine is running. So why isn't the bike moving?"
- "Because starting the engine and moving off are two different jobs."
- "Job one: find neutral, the green N."
- "Ignition on, kill switch to RUN."
- "Clutch in, press the starter, and the engine fires."
- "In neutral, none of that power reaches the rear wheel."
- "Job two: clutch in, then first gear."
- "A little throttle."
- "Ease the clutch out to the bite, where the bike starts to creep."
- "Then keep releasing smoothly as it moves."
- "Follow RideCraft. Like, share and save."

The "Two Shorts" section below is the earlier version (v1), kept for reference.

## Two Shorts (English + Hinglish of each)

Decided 2026-11-16, after v2. This replaces the earlier three-Short plan:
- The old Short 1 and Short 3 were both mostly the seven steps, so they're merged into **02a**.
- "Neutral before Start" is dropped; S08 in [shorts-queue.md](shorts-queue.md) covers it.
- The old voiceover fragments ("Neutral. Start. Clutch in.") are rewritten as short, complete sentences, per [VIDEO_PROMPT.md](VIDEO_PROMPT.md).

**Format (both):**
- 9:16, 1080×1920, **under 60 s** (target about 30 s). If a Short runs long, cut words; never speed up the voice.
- Captions burned in, at most 2 lines; Hinglish captions in Roman script, voice generated from Devanagari.
- Labels at the top in cockpit and dash shots.
- Cover image per language from **raw** frames, plus `post-captions.txt`.

**Footage:**
- Re-crop the v2 raw shots (`scratchpad/video/out/v02b/`) to vertical. Record only what's missing, on localhost:5173.
- Shot S (the clutch-throttle pull-away) is no longer needed; the v2 demo and the bite shot cover it.

**Accuracy:**
- Same rules as the long video. Say "a little throttle"; never use simulator numbers as targets.
- No second gear.
- End frame text: "Practise in a closed area with an instructor. RideCraft is a learning aid, not a licence."

**Made 2026-11-16:** 02a English 34 s, Hinglish 38 s; 02b English 33 s, Hinglish 35 s. Built with `_pipeline/shorts02-lines.mjs` → `gemini-lines.mjs` (`SH02=a-en` …) → `compose-short02.mjs` (`SH=a-en` …). Changes made while building:
- 02b has a red **STALLED** / **ENGINE BAND** badge from the moment the engine dies. The raw footage has no on-screen banner; 0 RPM and the OFF light show the stall.
- The creep line plays at 0.6× so it stays on the 1–3 km/h stretch.

**Output:** `~/Desktop/RideCraft videos/02 How to start a geared motorcycle/shorts/`
- `02a-engine-on-not-moving-english.mp4` and `-hinglish.mp4`
- `02b-find-the-biting-point-english.mp4` and `-hinglish.mp4`
- covers and `post-captions.txt`

**Outro (both Shorts, spoken over the end frame and repeated in `post-captions.txt`).** Wording is the user's own, 2026-11-16; use it exactly.

English:
> Want to become a better and more confident rider?
> Follow **RideCraft** for more practical motorcycle knowledge.
> Like, share and save this video. See you in the next one!

Hinglish:
> Bike riding ko better aur safer banana chahte hain?
> Aisi hi practical bike knowledge ke liye **RideCraft** ko follow karein.
> Video useful laga toh like, share aur save zaroor karein. Milte hain next video mein!

End frame: logo, "Follow **RideCraft**" (RideCraft in orange), ridecraft.in, the practice link and the safety line. The outro adds about 10 s, so each Short is about 40 s, still under 60 s.

---

### Short 02a — "Engine on. Still not moving?" (about 30 s)

**One idea:** starting the engine and moving off are two different jobs.

**Hook (0–2 s):** v2 shot a1, the engine running with the speed at 0 km/h. Text from 0.3 s: **Engine on. Still not moving?**

| # | Picture (from v2) | Label | English | Hinglish (Roman) |
|---|---|---|---|---|
| 1 | a1: revs up, 0 km/h (dash crop) | **0 km/h** | The engine is running, but the speed is still zero. | Engine chal raha hai, lekin speed abhi bhi zero hai. |
| 2 | a1 to a3: dash freeze | **Start ≠ Go** | Starting the engine and moving off are two different jobs. | Engine start karna aur aage badhna, do alag kaam hain. |
| 3 | d: green N, then the starter | **Neutral → Start** | First, find neutral and start the engine. | Pehle neutral dhoondo, aur engine start karo. |
| 4 | d: clutch in, dash shows 1 | **Clutch in → First** | Then pull the clutch in, and select first gear. | Phir clutch poora andar khicho, aur first gear lagao. |
| 5 | d: throttle, then the lever easing out | **Find the bite** | Add a little throttle, and ease the clutch out until you feel the bite. | Thoda throttle do, aur clutch dheere chhodo, jab tak bite feel na ho. |
| 6 | d: rolling away, still in first | **Release smoothly** | Then keep releasing it smoothly as the motorcycle moves. | Bike chalne lage, toh clutch smoothly chhodte raho. |
| 7 | End frame: logo, ridecraft.in, safety text | **Follow RideCraft** | Outro (above) | Outro (above) |

- **Length:** about 60 words plus the outro, roughly 40 s at the v2 pace.
- **CTA:** ridecraft.in/simulators/cockpit?practice=start-and-move-off
- **Cover:** a dash frame at 0 km/h with the engine running, text **START is not GO** (same idea as the long video's thumbnail).

---

### Short 02b — "Find the biting point" (about 30 s)

**One idea:** ease the clutch out slowly to the biting point, where the motorcycle just starts to move, then keep releasing smoothly. Letting it out too fast stalls the engine.

**Hook (0–2 s):** v2 shot m1, the clutch let out too fast and the engine stalling. Text from 0.3 s: **Why did it stall?**

| # | Picture (from v2) | Label | English | Hinglish (Roman) |
|---|---|---|---|---|
| 1 | m1: clutch dumped, STALLED | **Too fast** | Let the clutch out too fast, and the engine stalls. | Clutch jaldi chhodoge, toh engine band ho jaayega. |
| 2 | c: lever close-up, clutch fully in, dash 1 | **Biting point** | The fix is the biting point. | Iska solution hai, biting point. |
| 3 | c: lever starting to move out | **Just connecting** | That's where the clutch just starts to connect, and the motorcycle begins to move. | Yahan clutch judna shuru hota hai, aur bike aage badhne lagti hai. |
| 4 | c: throttle ring, then the lever | **Slowly** | With a little throttle, ease the lever out slowly. | Thoda throttle do, aur lever dheere-dheere chhodo. |
| 5 | c: creeping at 1–3 km/h | **Creep. Hold.** | It creeps forward. Hold it there for a moment. | Bike aage sarakti hai. Ek pal wahin hold karo. |
| 6 | c: release continues, speed rising | **Release smoothly** | Then keep releasing smoothly as it picks up speed. | Phir speed badhne par, clutch smoothly chhodte raho. |
| 7 | End frame: logo, ridecraft.in, safety text | **Follow RideCraft** | Outro (above) | Outro (above) |

- **Length:** about 60 words plus the outro, roughly 40 s.
- **CTA:** ridecraft.in/simulators/clutch-throttle
- **Cover:** STALLED frame next to the creep frame, text **Too fast vs the BITE**.
- **Checked 2026-11-16:** the last frame of m1 shows the banner "STALLED — clutch released too fast", 0 RPM, 0 km/h, in gear 1. Still to check when building: line 5's frame shows 1–3 km/h.

---


## YouTube copy (paste)

**Title**  
How to Start a Geared Motorcycle (the sequence, not the button)

**Description**

Starting the engine and moving off are two different jobs. This is the sequence: Neutral, Start, clutch in, first, a little throttle, bite, then out.

Video 1 was why new riders stall. This is how to start without guessing.

Try it on RideCraft (free, no account):  
https://www.ridecraft.in/simulators/cockpit?practice=start-and-move-off  
https://www.ridecraft.in/simulators/starting  
https://www.ridecraft.in/learn/riding-situations/starting-and-moving-off

RideCraft is a learning aid. It does not replace professional rider training or a licensed instructor. Always wear a helmet and protective gear, and follow your motorcycle’s handbook and local licence rules. Practise starting and moving off only in a closed area with a qualified instructor — not on a public road.

Voice generated with Gemini; teaching and riding simulation are RideCraft’s.

**Chapters** (revision 2, 3:33)  
0:00 Engine running is not moving  
0:35 The sequence  
0:45 Get it running  
1:37 First, without a jump  
2:05 Move off  
2:29 Two mistakes  
2:43 From the seat  
3:08 Recap  

**Tags**  
how to start a motorcycle, geared motorcycle, motorcycle for beginners, starting a bike, clutch first gear, RideCraft, motorcycle controls, move off in first, learn to ride India, bike start sequence

**Thumbnail (3–4 words)**  
Engine on. Still stuck?  
or: START is not GO

Split: left = rider dash **N**, revs up, 0 km/h; right = cluster **1** and the clutch at the bite. Orange kicker, no paragraph.

**First comment (pin it)**  
Sequence from the video: Neutral → Start → Clutch in → First → A little throttle → Bite → Out.  
Cockpit: https://www.ridecraft.in/simulators/cockpit?practice=start-and-move-off  
Starting trainer: https://www.ridecraft.in/simulators/starting  
Lesson: https://www.ridecraft.in/learn/riding-situations/starting-and-moving-off

---

## Edit notes

- Pipeline: copy `_pipeline/`, adapt `lines3.mjs` to the Gemini list above, don’t rewrite the stack.
- Fill the screen silent; drop Charon WAVs on the picture. No TTS while recording.
- Hard cuts between URLs. 0.3–0.4 s crossfade only when the *same* page changes view.
- Labels, never sentences: **N**, **1**, **A little**, **Bite**, **Out**.
- Watch: **1.0×**, cut before second. This is not the gears video.
- Do **not** speed the bite hold or Watch. Do **not** globally 1.25×.
- Recap 8 s. End card 8–10 s. Fade ~1 s after the last word.
- Shot S stays out of the YouTube file.
- Output: `~/Desktop/RideCraft videos/02 How to start a geared motorcycle/`  
  Reels: `~/Desktop/RideCraft videos/Reels - how to start/`
- Before recording: show narration lines, shot list, and reel scripts. **Wait for OK.**
- After the cut: if it runs well past the recorded narration plus demo holds, a repeat has crept back in. Cut the repeat, don’t speed the voice.

---

## After this one

3. Gears — `04-how-to-change-gears.md` (`/simulators/gears`, cockpit `?practice=gears-drill`)  
4. Smooth stop — clutch in before idle dies (`?practice=stop-without-stalling`)  
5. Hill start (`?practice=uphill-start`)

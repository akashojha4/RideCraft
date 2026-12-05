# RideCraft video — reusable prompt and production standard

The standard comes from **Video 02 v2, "How to Start a Geared Motorcycle"** (3:33). That video is the quality reference for every future video.

How to use this:
- Open Claude Code in `New_Kaggle_Project/motolab`.
- Copy everything between the two lines below into it.
- Fill in only the **TOPIC** block. Everything else stays the same for every video.

---

Make a RideCraft explainer video for YouTube on the topic below. Follow every standard in this prompt; the reference is `~/Desktop/RideCraft videos/02 How to start a geared motorcycle/v2/`.

## TOPIC (fill this in)
- **Script file:** `docs/youtube/<NN-topic-slug>.md`. If it doesn't exist, write it there first and show it to me.
- **Topic / title idea:** <e.g. "How to change gears on a motorcycle">
- **The one idea / mistake:** <e.g. "the jerk comes from doing the change out of order">
- **Pages to film (localhost):** <e.g. /simulators/cockpit?practice=gears-drill, /simulators/gears, /learn/basics/understanding-gears>
- **Target length:** whatever the narration needs, usually 3–5 minutes. Don't pad.
- **Shorts:** none for now / list them
- **Anything special:** <optional>

## 1. Workflow: steps in this order, with my approval where marked
1. **Script.** Write the narration per shot, the shot list (page + what happens + label), and the cards. Show them to me and **wait for my OK**.
2. **Voice.** Generate the voice (section 5) and check every clip.
3. **Record.** Record every shot on **localhost:5173** only, never the live site (GA4 would count it).
4. **Compose.** Compose the video (section 4).
5. **Check.** Run the quality checks in section 8 yourself, then give me a short review that says honestly what's still imperfect.
6. **Deliver.** Copy the outputs to the delivery folder (section 9).

**When I send review notes or a revision brief:**
- First reply with a time-coded analysis and a plan:
  - issue list;
  - visual plan per scene;
  - narration table (time / current / verified issue / revised);
  - full revised script;
  - timeline;
  - checklist.
- Only list problems you have verified in the actual video.
- If something in my brief is technically wrong, or impossible with the footage, say so and propose an alternative.
- Then **wait for approval**. Put revisions in a new `v2`/`v3` subfolder and never overwrite an earlier version.

## 2. Teaching standard
- **One idea per video.** Break the skill into a few clear jobs (e.g. 1 Get it running · 2 First without a jump · 3 Move off).
- **Every important instruction is both shown and spoken at the same moment.** When the voice says "pull the clutch in", the clutch moves on screen right then.
- **No silent teaching.** Keep the longest gap without narration to about 3 s. Narrate demos step by step, with each line starting when its step starts. Speak the recap while it appears.
- **Short, complete, natural sentences.** Avoid fragments ("Green N. Neutral."), choppy lists ("Press, fires, release") and runs of identical short sentences.
- **Plain words for beginners:**
  - Define a term the first time it's used (neutral, kill switch, biting point).
  - Avoid jargon and slang ("interlocks", "lunges", "dash" without context).
  - Don't rewrite lines that are already correct and clear just to make them different.
- **Hook in the first 5 s:**
  - Show the problem happening, with the core message on screen from about 0.3 s.
  - Then: what people think, and why that's wrong.
- **Structure:**
  1. Hook.
  2. Roadmap card ("Let's walk through the sequence: …").
  3. Lessons, using close-ups of the controls.
  4. Two short mistake cuts.
  5. Full demo from the seat, narrated.
  6. Spoken recap card.
  7. End card.

## 3. Accuracy and safety
- **Behaviour that varies between bikes is never stated as universal.** Say "On many bikes…" and point to the owner's manual where it matters.
- **Simulator settings are demo settings, not rules.** Say it aloud: "In this demo, about a quarter throttle." followed by "On a real bike, the right amount depends on the motorcycle and conditions." Never present simulator numbers (e.g. 10 km/h) as real-world targets.
- **Never claim the picture shows something it doesn't.** If the simulator can't show something (feet, steering wander), there are two options:
  - use a simple 2D illustration in RideCraft colours, clearly tagged **ILLUSTRATION**;
  - or simplify the claim.
- **Labels must match the control's real state at every frame.** Example: show the kill switch at OFF under "OFF = engine disabled". Then flip it and start "Set it to RUN" only once it reads RUN. If an animation lags, time the line to the state, not the other way round.
- **No production notes on screen** (e.g. "RideCraft demo setting"). They go in the script doc only.
- **Safety:**
  - Say the helmet / stable bike / closed area with an instructor line once, early.
  - Put the disclaimer text on the end card and in the description: "RideCraft is a learning aid, not a licence…".
  - Never encourage practising on public roads.
- **Stay on topic.** No content from the next lesson (e.g. no second gear in a starting video).

## 4. Visual standard
- **The controls are the hero, not the website:**
  - crop to the control being discussed;
  - keep the speedo and gear indicator in view when they matter;
  - never show whole lesson pages or explanation panels.
- **One highlight at a time:** a single orange ring on the control being talked about, plus one short label.
- **Labels:**
  - One label at a time, white text with the key word in orange, and never paragraphs.
  - In full-cockpit and dash shots, put labels at the **top**; bottom labels cover the dash. In lever, foot and close-up shots, labels go at the bottom.
- **Brand:** dark charcoal, orange `#f97316`, white type, the exact logo emblem. No 3D, no stock footage, no redesign.
- **Cards:**
  - Roadmap card: about 8 s.
  - Recap card: numbered steps appearing in time with the spoken recap.
  - End card: **about 8 s**, one call to action ("Practise … yourself — free"), ridecraft.in, a small looping cockpit clip, and the disclaimer text. No repeated navigation text.
- **Thumbnail (user, 2026-11-17):** not made from video frames. Make it in the style of the saved covers in `~/Desktop/RideCraft videos/` (`How to Start a Geared Motorcycle.png`, `Why New Riders Stall_.png`): a photo-style rider's-eye scene, a bold white title with an orange brush stroke, the RideCraft Academy logo, and step boxes or callouts. Use Gemini's image model (`gemini-3-pro-image`, script `cover04.mjs`) with those covers as style references. Check every word, the number of steps and the logo before delivery; fix single errors with an edit pass (`cover04-edit.mjs`).

**Capture rules** (no site code changes, ever):
- **2× sharpness:** use a 3840×2160 viewport with `document.documentElement.style.zoom = 2`. The screencast ignores deviceScaleFactor, so this is the only way to get real 2× frames.
  - Scroll positions are in zoomed pixels: scroll y × 2.
  - Pin the full-screen cockpit to `height: 1080px; bottom: auto`. `100vh` doubles under zoom; at zoom 1 the overlay otherwise stops 12 px short.
- **Cockpit mode:** use **free mode** (`/simulators/cockpit`) for hand-driven shots, because it has no guide highlight boxes. Use the scenario page (`?practice=…`) only for "Watch how it's done", recorded at zoom 1.
- **Declutter during capture only:**
  - hide the exit icon, keyboard badge, "Now: …" captions and the Start/Engine-stop chip (unless it's the subject);
  - neutralise the guide highlights with CSS: `[data-lit]{background:transparent;box-shadow:none}` and `[data-zone-nudge]{visibility:hidden}`.
  - Cap how far the text-hiding climbs up the page (under 900 px wide), or it hides the road scene.
- **Starting trainer:** black out the lesson card region before cropping. Pause the trainer on the exact step being narrated.
- **Hand-driven controls:** match the scenario's own demo values. A tap adds a 10% step; the clutch moves 1.6/s. Check each take with a contact sheet: no stall, creeps at 1–3 km/h at the bite, calm pull-away.

## 5. Voice
- Gemini TTS, key at `~/.config/ridecraft/gemini_key`. **Never print the key.**
- Voice **Charon**, one request per line, delivery set by a bracketed tag at the start: `[calm, slow, patient motorcycle instructor, close to the mic, plain, no excitement]`. Don't write "Say this…"; the model reads it aloud.
- Parse the RIFF `data` chunk of the returned WAV.
- **Check every clip by transcription:**
  - Retry if a word is missing or wrong, or if the tag is read aloud.
  - **Also reject invented words even when the score passes** (it once added "Okay").
  - "1" and "one" count as the same.
  - **Also reject a clip that is much longer than its words** (about 0.55 s per word + 1 s). Gemini sometimes reads the bracketed tag aloud before the line, and the transcriber can drop it, so the score still passes. `gemini-lines.mjs` now checks this.
- **Revisions:** reuse unchanged takes by exact text (`V02B`-style reuse mode). Re-voice only changed lines and lines a listening pass flagged as flat.
- Run a listening pass on the finished audio (an AI listener with a conservative prompt) to find choppy or flat spots. Report them honestly; don't invent problems.
- Never speed the voice past 1.1×. If it's too long, cut words.

## 6. Audio
- Voice only: no music, no sound effects.
- Final mix: `loudnorm=I=-16:TP=-2:LRA=11,alimiter=limit=0.84`, giving about −16.5 LUFS with peaks at or below −1.5 dBFS.

## 7. Subtitles (`.srt`, uploaded "With timing")
- One cue per sentence, split only at `. ! ?` (never at colons).
- At most **2 lines of 42 characters**, balanced. Split sentences over 84 characters at the comma nearest the middle.
- Each cue stays on screen at least 1 s, with no overlaps and at most 20 characters per second.
- **The text matches what the voice actually says**, not the script, if they differ.
- Generator: `srt02b.mjs`.

## 8. Quality checks before delivery (run them, report the results)
- **Frame per line:** one frame from the middle of every narration line (`linesheet.mjs`). The control shown and the label must match the words, and each state must be correct (OFF/RUN, gear, speed).
- **Silence:** longest gap without narration about 3 s or less (printed by the composer).
- **Transcription:** full-track transcription has every line, in order, with no invented words.
- **Listening pass:** done, with findings reported.
- **Loudness and peak:** within section 6.
- **On screen:** no clutter, no production notes, no contradictory or duplicate text, no unsupported visual claims.
- **Subtitles:** pass the section 7 checks.

## 9. Pipeline and outputs
- Scripts are in `~/Desktop/RideCraft videos/_pipeline/`. Copy them into the session scratchpad, `npm install`, and create a venv with `imageio-ffmpeg`. Adapt them; don't rewrite.

| File | Job |
|---|---|
| `lines02b.mjs` | narration by shot (+ `FRESH` list for re-voicing) |
| `gemini-lines.mjs` | voice + per-clip check + reuse mode |
| `record02b.mjs` | 2× capture, declutter, timed control input, `timeline.json` |
| `compose02b.mjs` | camera boxes, masks, rings, labels, illustration inset, end-card clip, chapters |
| `srt02b.mjs` | subtitles |
| `cards02b.html` | roadmap, recap and end cards |
| `feet.html` / `feet.mjs` | example illustration inset |
| `thumb02.*` | thumbnail |
| `linesheet.mjs`, `sheet.mjs`, `v02b-check.mjs`, `v02b-listen.mjs` | checks |

- **Outputs:** `~/Desktop/RideCraft videos/<NN Topic>/`, with revisions in `v2/`, `v3/`:
  - the final MP4 (1920×1080, 30 fps);
  - `.en.srt`;
  - `chapters.txt`;
  - `thumbnail.png`.
- Update the script doc's chapter list after the cut.
- **Don't commit, push or deploy anything.** Don't change site code without asking me.

## 10. Shorts / reels (only when I ask for them)
- 9:16, 1080×1920, **under 60 s**. Trim words, never speed. English + Hinglish (Hinglish voiced from Devanagari, captions in Roman script).
- Hook in the first 2 s, one idea, burned-in captions (at most 2 lines), ending on ridecraft.in. Deliver a cover image per language and `post-captions.txt`.
- For pages that redraw instantly on click, use the stills method (`types-shots.mjs` → `types-compose.mjs`). For moving simulators, use the reel scripts (`record-reel.mjs`, `compose-reel.mjs`, `cover-reel.mjs`).
- **Standard outro text** (exact wording; goes in `post-captions.txt`. The spoken CTA is the short one in the brief below):
  - English: "Want to become a better and more confident rider? Follow RideCraft for more practical motorcycle knowledge. Like, share and save this video. See you in the next one!"
  - Hinglish: "Bike riding ko better aur safer banana chahte hain? Aisi hi practical bike knowledge ke liye RideCraft ko follow karein. Video useful laga toh like, share aur save zaroor karein. Milte hain next video mein!"
- Accuracy, labels, voice checks and subtitle rules are the same as above.

### Shorts editing brief (from the user, 2026-11-16; applies to every Short)
1. **Preserve the lesson.**
   - One complete concept. Don't compress the whole main video.
   - Keep the original meaning and order.
   - Never invent controls, actions or mechanics.
2. **Hook immediately.** No logo intro or opening transition. The question is set up in the first 1–2 s.
3. **Dynamic framing:**
   - Use wide, medium and close-up shots to suit each teaching point.
   - Highlight the exact control.
   - Zoom into the gear indicator for neutral and first, and into the clutch lever and bite marker for the bite.
   - Go back to the wide cockpit when the motorcycle moves.
   - No decorative zooms or effects.
4. **Sync:**
   - Every spoken instruction matches the action on screen, and a control never moves before its words.
   - No filler footage.
   - Leave enough demo time to understand each action.
   - A recap or list line is never rushed (user, 2026-11-17). Split its take at the pauses into one clip per item, play it at 1.0× with about 0.6 s after each item, give each item its own picture (cut 0.1 s before the word) and highlight the current item in the caption. Length can grow for this.
   - In cockpit shots, keep the gear ladder (bottom-left corner) in frame, and give gear changes a ladder + pedal close-up.
   - Hindi puts the verb last, so check the Hinglish sync separately; it can need different clip start times than English.
5. **Captions:**
   - Large and readable on a phone, with key words in orange.
   - Concise, and never over a control or indicator.
   - Same position throughout.
6. **Pacing:**
   - No dead pauses or repeats.
   - Cut when the teaching focus changes.
   - Target about 25–30 s when the lesson fits; a longer Short is fine if it's needed to keep the lesson complete.
7. **CTA:**
   - Once only, about 3–4 s: logo, "Follow RideCraft", Like · Share · Save.
   - No tiny URLs; the link goes in the post text.
   - Spoken: "Follow RideCraft. Like, share and save." The user's full outro goes in `post-captions.txt`.
8. **Safety and accuracy:**
   - Keep the qualifications from the main lesson.
   - Never present simulator settings as real-bike rules.
9. **Before export, report:**
   - final duration;
   - timestamped clip list;
   - narration and caption sync check;
   - cuts and zooms;
   - accuracy check;
   - confirmation that the CTA appears once. Save this as `QC.txt` next to the video.
- Reference: Short 02 v2 (`compose-shortv.mjs`: per-pic crops, rings, picture zone 330–1290 px, captions at 1318 px).

---

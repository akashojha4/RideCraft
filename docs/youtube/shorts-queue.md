# Shorts queue (S05–S12)

Each is one idea, ≤55 s, English + Hinglish, reel pipeline only. Do not shoot these before V02 (start) is out, except S04 which has its own pack.

Fill VIDEO_PROMPT.md with the TOPIC under each Short. Show lines + shots, wait for OK. Localhost. No site edits. No commits.

Quality reference: `Reels - types of motorcycles`.

---

## S05 — First gear is not for 40

**File to expand later:** clip from `05-why-first-gear-runs-out.md`

- **Mistake:** staying in first until the engine screams
- **Film:** `/simulators/gears` RPM vs speed chart; first line hits the redline ~40 km/h on the 125 model
- **Hook (0–2 s):** needle in the red, still in **1**. Text: **Still in first?**
- **English VO:** First gear is for walking away, not for 40. Each gear is a different ratio. When the needle climbs, lift to second. Try it on RideCraft.
- **Hinglish VO:** First gear chal ke nikalne ke liye hai, 40 ke liye nahi. Needle upar jaaye toh second. RideCraft pe try karo.
- **CTA:** ridecraft.in/simulators/gears
- **Duration:** ~30 s

---

## S06 — Clutch in before you stop

**Clip from** `06-stop-without-stalling.md`

- **Mistake:** brakes on, clutch still out → stall at the line
- **Film:** cockpit `stop-without-stalling`, cluster RPM falling, then stall overlay vs clutch-in overlay
- **Hook:** **STALLED** at 0 km/h, still in gear. Text: **You braked. Why did it die?**
- **English VO:** The brakes stop the motorcycle. If the clutch is still out, they also stop the engine. Pull the clutch in before the revs hit idle. Then you’re stopped, and ready.
- **Hinglish VO:** Brake bike rokta hai. Clutch bahar hai toh engine bhi mar jaata hai. Idle se pehle clutch pull in. Phir stop, aur ready.
- **CTA:** ridecraft.in/simulators/cockpit?practice=stop-without-stalling
- **Duration:** ~35 s

---

## S07 — The front brake does the work

- **Combine:** `/learn/basics/understanding-brakes` + cockpit `brakes-drill` (fork dive)
- **Mistake:** only the rear pedal, because it feels safer
- **Hook:** rear wheel skipping. Text: **Rear only?**
- **English VO:** Under braking, load moves onto the front tyre. That’s why the front brake does most of the work. Squeeze it progressively — don’t grab. A little rear. Clutch in as you stop.
- **Hinglish VO:** Brake pe weight aage chala jata hai. Isliye front brake zyada kaam karta hai. Squeeze, grab mat. Thoda rear. Stop pe clutch in.
- **CTA:** ridecraft.in/learn/basics/understanding-brakes
- **Duration:** ~40 s

---

## S08 — Neutral is a half-click

- **Combine:** `/learn/pre-ride/neutral-gear` + starting sim N light
- **Mistake:** stomping through N into second, or starting in first
- **Hook:** dash **1**, they wanted **N**. Text: **That’s not neutral.**
- **English VO:** Neutral is a half-lift between first and second — not a full stomp. Wait for the green N, then Start.
- **Hinglish VO:** Neutral first aur second ke beech half-lift hai, poora stomp nahi. Green N, phir Start.
- **CTA:** ridecraft.in/simulators/starting
- **Duration:** ~25 s

---

## S09 — Kill switch to RUN

- **Combine:** starting sim kill-switch step + motorcycle-controls
- **Mistake:** “it won’t start” with the red switch at OFF
- **Hook:** starter click, engine dead. Text: **It won’t start.**
- **English VO:** Ignition on is not enough. The red switch under your right thumb has to be at RUN, or there is no spark — and usually no starter.
- **Hinglish VO:** Key ON kaafi nahi. Right thumb pe red switch RUN pe hona chahiye. Warna spark nahi, starter nahi.
- **CTA:** ridecraft.in/simulators/starting
- **Duration:** ~20 s

---

## S10 — Push left, go left

- **Combine:** `/learn/handling/countersteering` + `/learn/handling/leaning`
- **Mistake:** leaning the body and waiting for the bike to follow, at road speed
- **Hook:** Text: **To turn left, press left.**
- **English VO:** Above walking pace you don’t lean first. You press the left bar to go left, the right bar to go right. That’s countersteering. Practise it in a car park, with an instructor.
- **Hinglish VO:** Walking pace ke upar pehle lean nahi. Left turn ke liye left bar press. Right ke liye right. Isko countersteering kehte hain. Car park, instructor ke saath.
- **CTA:** ridecraft.in/learn/handling/countersteering
- **Duration:** ~35 s
- **Do not** film this before V02–V04 exist.

---

## S11 — Brake before the speed breaker

- **Combine:** `/learn/riding-situations/speed-breaker` + cockpit `speed-breaker`
- **Mistake:** braking on the bump
- **Hook:** fork diving on the hump. Text: **Too late.**
- **English VO:** Finish the braking before the speed breaker. Roll over upright, off the brakes, in a low gear. Then ride away.
- **Hinglish VO:** Speed breaker se pehle brake khatam. Seedha, brake off, low gear. Phir nikal jao.
- **CTA:** ridecraft.in/simulators/cockpit?practice=speed-breaker
- **Duration:** ~25 s

---

## S12 — Two seconds is a gap

- **Combine:** `/learn/roadcraft/space-and-following` + cockpit `following-with-room`
- **Mistake:** sitting on the bumper “so nobody cuts in”
- **Hook:** car brake lights, no room. Text: **That’s not a gap.**
- **English VO:** Pick a mark the car passes. Count two seconds before you pass it. That’s your stopping room. One second in the rain is already used up by reaction.
- **Hinglish VO:** Car jo mark cross kare, do second gino. Itna gap stopping ke liye. Rain mein ek second reaction mein khatam.
- **CTA:** ridecraft.in/learn/roadcraft/space-and-following
- **Duration:** ~35 s

---

## Production notes for every Short

- 9:16, 1080×1920, captions burned in, Hinglish in Roman script.
- Covers from **raw** frames.
- End frame: URL + small “learning aid, not a licence”.
- Charon, one request per line, parse WAV `data` chunk.
- Output: `~/Desktop/RideCraft videos/Reels - <slug>/`
- After V02 is live, prefer clipping S05 and S06 from the longs rather than filming them twice.

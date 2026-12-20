---
name: yt-shorts-swiss-vector
description: >-
  Creates vertical 9:16 YouTube Shorts in English from any script using HyperFrames
  with animated SVG vector illustrations (no people) and a consistent Swiss Vector Explainer
  design system across all videos. Use when the user provides a script or topic and asks
  for an English vertical Short / YouTube Shorts video in this style.
---

# English YouTube Shorts — Swiss Vector Explainer Workflow

Turn a user-provided script into a `1080x1920` (`30 fps`, English) HyperFrames YouTube Short with animated SVG illustrations and a locked visual identity across every video.

## Core Standards
- **Design System:** Read [frame.md](./resources/frame.md) first and copy it into every new project root as `frame.md`. Never deviate from its hex palette, fonts (`Montserrat` + `JetBrains Mono`), hard offset shadows, or vertical safe zone.
- **Locked Presets:** Read [video-config.json](./resources/video-config.json) for all locked parameters (`1080x1920`, `30 fps`, `min 60s / target 75s`, `7-beat` durations, safe zone bounds, `edge-tts` voice `en-US-AndrewNeural --rate=+6%`, and Option B capture settings).
- **HyperFrames Contract:** Follow the HyperFrames CLI & format rules (`C:\Users\datnxm\Downloads\hyperframes\skills\hyperframes\SKILL.md`, `references/types/vertical.md`, `references/format.md`). Run CLI commands via:
  `node "C:\Users\datnxm\Downloads\hyperframes\skills\hyperframes\scripts\plugin-cli.mjs" <command>`
- **Language & Format:** English text only, `1080x1920` (`9:16`), `30 fps`, **60–75s** (minimum `60s`, target `75s` / `1m15s` per video).

## Workflow

### 0. Mandatory Pre-Build Script ↔ Audit Loop (`Creator -> Anti-Linear Critic -> Revise`)
- Follow [TWO-AGENT-WORKFLOW.md](file:///c:/Data/agency%20project/.agents/TWO-AGENT-WORKFLOW.md) before authoring any HTML/TTS/MP4 for a new video:
  1. Invoke `shorts-content-creator` to draft ONE complete non-linear episode (`60–75s`, `24–32` SVG beat transitions, clean Title without hashtags, Pinned Comment).
  2. Invoke `anti-linear-critic` to **audit the draft** against current `Nội dung ... WiredBias/*.csv` metrics, `video-config.json` cadence (`<= 2.6s` body), and the 5 Audit Gates (no textbook opening, no early mechanism spoil, no academic name lists / dead air `14–35s`, no AI cliché repeats, causal Seam-Loop `<= 0.2s` end silence).
  3. **Loop on `REVISE`:** Whenever the Critic returns `REVISE` (or scores `< 9/10`), feed every critique back to `shorts-content-creator` via `send_message` and **re-run the Critic audit** until Verdict = `PASS` (`>= 9/10`, max 3 rounds before escalating to the user). Never skip straight to `edge-tts` or `build_option_b.ps1` with an unaudited script.

### 1. Break the Script into Visual Beats
- **Industry-Leader Scriptwriting North Star (mandatory for every episode — never start with textbook intros like `"In 1951, psychologists..."`):**
  - *Group 1 (Traps, Money & Deceptive Design) — Leaders: **Design Theory**, **Nerdwriter1**, **Practical Psychology** + **Business Decoded Daily** pacing:* Side with the viewer to **expose & warn** (`"How Apps/Stores Trick You"`, `"Control Your Mind"`, `"The 1-Cent Trap"`). Point straight at an everyday object/price/UI at `t=0`, show one verified proof/mechanism, expose the wider system in the Dark Climax, and end with an immediate self-defense rule.
  - *Group 2 (Self-Psychology, Habits & Social Dynamics) — Leaders: **The School of Life**, **Psych2Go**, **TopThink** + **TikTok Micro-Habits**:* Trigger the *"Wait, is that just me?"* Barnum recognition using warm second-person `"you"`, contrast false gut feelings vs. real brain defense wiring, and close on a self-check comment question.
  - *Group 3 (Brain Glitches, Sleep & Real Experiments) — Leaders: **PBS BrainCraft**, **Veritasium**, **AsapSCIENCE**:* Open with an everyday paradox or live 5-second visual/mental test embedded right inside the SVG diagram, explain the neural shortcut simply, and close with a seamless rewatch loop back to `t=0`.
- Convert the user's script into a dynamic 60–75s **non-linear** visual beat sequence (`result-first-loop`, `nested-escalation`, or `live-test-interrupt` — never predictable textbook order `Setup -> Study -> Mechanism -> Moral`):
  - **Hook (0–5.0s, fast visual rhythm `1.0–1.4s / frame`):** Already composed on Frame 0 (never blank), opening with a live paradox/test/conflict at `t=0` WITHOUT spoiling the mechanism early.
  - **Core Segments (`1.8–2.6s / SVG micro-reveal`, never static `>= 3.0s`):** Pair **short English text statements** (`<= 6 words/line`) in the upper safe zone with **animated SVG diagram cards** in `y: 720..1240`; plant an unresolved Open Loop by `8s`, flip expectations mid-video (keep proof citations `<= 4s` without academic name lists).
  - **Dark Escalation Beat:** Flip one pivotal twist to `#111111` ground (`#FAF9F6` text, `#FF5A36` / `#60A5FA` accents) to raise the stakes.
  - **Seam-Loop End (`<= 0.2s` trailing silence):** Avoid preachy slowdown; snap from a punchy counter-rule directly into an incomplete lead-in phrase that reconnects grammatically into `t=0.0s`.
- **Visual Metaphor Rule:** Every beat must animate a real diagram (bar chart, radial timer, balance lever, decision fork, flow arrows, stamped summary card) — never static text slides and no human figures unless explicitly requested.

### 2. Scaffold & Author
1. Initialize the project in `c:\Data\agency project\<slug>`:
   `node "C:\Users\datnxm\Downloads\hyperframes\skills\hyperframes\scripts\plugin-cli.mjs" init <slug> --resolution portrait --skip-skills --non-interactive`
2. Copy [frame.md](./resources/frame.md) to `<project>/frame.md` and adapt [index-template.html](./resources/index-template.html) as `<project>/index.html`.
3. Write one `<template>` scene file per beat under `compositions/*.html` (`data-width="1080" data-height="1920"`):
   - Keep all readable text & diagram cards inside `left: 120px`, `width: 760px`, `top: 288px..1260px` (YouTube Shorts safe zone).
   - Set `overflow: visible` on animated `<svg>` elements so rotated/scaled shapes never clip.
   - Use `tl.fromTo(...)` with explicit timestamps, put `immediateRender: false` on any repeated `fromTo` targeting the same element, and register `window.__timelines["<id>"] = tl;` last.
4. If the user provides an audio/voiceover/BGM file, place it in `assets/` and mount `<audio id="..." data-start="..." data-volume="...">` in `index.html`; otherwise render silent and note how to attach audio.

### 3. Mandatory Pre-Render 10-Frame Audit & Single-Pass Render Rule
- **NEVER run `hyperframes render` blindly or re-render a full MP4 multiple times to debug layout.** Always catch and fix ALL visual defects BEFORE rendering video:
  1. Run structural, layout, contrast, and YouTube Shorts safe-zone checks:
     `check --strict --json --safe-zone shorts --timeout 90000`
  2. Capture **at most 10 key timestamps** in ONE fast snapshot pass (`~15–25s`, NOT a full video render!) covering every scene, hero transition, dark climax, and loop seam:
     `snapshot --at <t0,t1,...,t9> --no-end --no-browser-gpu --timeout 90000 --json`
  3. Open the generated snapshot contact sheet / frames via `read_file` and verify **all 10 frames once**:
     - Zero `content_overlap`, `outside_safe_zone`, `line_unread`, `immediateRender` hidden elements, or misaligned glows.
     - Zero SVG clipping, mascot overlap, or contrast issues.
     - Avoid heavy per-frame CPU SVG filters (`<feTurbulence>`) on full-bleed `1080x1920` canvases so software render stays fast.
  4. Batch-fix every visual issue found in **one single edit pass**, re-verify ONLY with `snapshot` if needed, and then **render the final MP4 once** (`--fps 24 --no-browser-gpu --low-memory-mode` or `--workers 2`).

### 4. Fast FFmpeg Assembly & Verify Delivery (Option B + SFX/BGM)
1. Author a `timeline.json` inside `<project>/` (see `why-you-cant-stop-scrolling/timeline.json`) and run the reusable builder:
   `powershell -ExecutionPolicy Bypass -File "c:\Data\agency project\.agents\skills\yt-shorts-swiss-vector\scripts\build_option_b.ps1" -ProjectDir "<project>"`
   It automatically generates `edge-tts` VO (`en-US-AndrewNeural --rate=+6%`), runs `check --safe-zone shorts`, captures `~17–20` keyframe snapshots via Chrome, synthesizes tactile slide-transition `pop` SFX at every frame cut + mixes BGM (`assets/bgm.mp3` / `resources/bgm.mp3` or subtle rhythmic clock pulse via FFmpeg), assembles `1080x1920` `30 fps` MP4, extracts `thumbnails/`, and probes streams via `ffprobe`.
2. Inspect the contact sheet / decoded thumbnails via `read_file`, save `DANG-BAI-TAP-0X.md`, and **always output the complete, ready-to-copy YouTube Studio upload sheet + Hashtags directly in the final chat response** right after generating the MP4 (Title A/B/C, Description, YouTube Hashtags, Tags, Playlist, Audience, Altered content, Video Language `English (United States)`, Category `Education`, Related Video, mobile Shorts cover timestamp, **US/EU Schedule: `01:30–03:00 AM VN` Mon–Sat or `20:00–22:00 PM VN` Sunday, `1 video/day`**, and Pinned Comment).

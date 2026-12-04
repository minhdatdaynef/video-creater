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
- **HyperFrames Contract:** Follow the HyperFrames CLI & format rules (`C:\Users\datnxm\Downloads\hyperframes\skills\hyperframes\SKILL.md`, `references/types/vertical.md`, `references/format.md`). Run CLI commands via:
  `node "C:\Users\datnxm\Downloads\hyperframes\skills\hyperframes\scripts\plugin-cli.mjs" <command>`
- **Language & Format:** English text only, `1080x1920` (`9:16`), `30 fps`, `<= 60s`.

## Workflow

### 1. Break the Script into Visual Beats
- Convert the user's script into a fast vertical beat sequence:
  - **Hook (0–2.5s):** Already composed on Frame 0 (never blank). Bold claim or myth slash + opening visual.
  - **Core Beats (2–4s each):** Each beat pairs **1 short English text statement** (`<= 6 words/line`) in the upper safe zone with **1 animated SVG diagram card** in the lower-middle safe zone (`y: 720..1240`).
  - **Contrast Beat:** Flip one pivotal beat to the dark `#111111` colour-flood register (`#FAF9F6` text, `#FF5A36` / `#60A5FA` accents).
  - **Takeaway / End:** Return to `#FAF9F6` ground and hold the closing line cleanly for `>= 2s`.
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

### 3. Single-Pass Validate & Review
1. Run structural, layout, contrast, and YouTube Shorts safe-zone checks:
   `check --json --safe-zone shorts --timeout 90000`
2. Capture beat frames:
   `snapshot --at <t1,t2,...> --timeout 90000`
3. Open the generated `contact-sheet.jpg` and verify:
   - Zero `content_overlap`, `outside_safe_zone`, `line_unread`, or `text_below_floor`.
   - Zero SVG clipping or contrast issues.
4. Fix any issues found in one clean pass (re-verify changed frames only if a critical overlap/clip was fixed).

### 4. Render & Verify Delivery
1. Render the final vertical MP4:
   `render --quality delivery -o <slug>.mp4`
2. Verify resolution (`1080x1920`), `30 fps`, and duration with `ffprobe`, plus inspect one decoded frame via `ffmpeg`.
3. Deliver clickable links to the MP4 and project files.

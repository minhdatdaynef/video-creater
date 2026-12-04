---
version: 1.0
name: Swiss Vector Explainer — YouTube Shorts (9:16)
description: >
  Consistent editorial motion-graphics design system for vertical YouTube Shorts (1080x1920).
  Warm paper ground alternating with charcoal ink colour-flood beats, crisp geometric sans
  typography, monospace metrics, and animated flat SVG diagrams with hard offset shadows.
  No human figures or glowing dark voids.
unit: the frame — 1080x1920 (9:16 YouTube Shorts, 30 fps)
principle: atoms are sacred · vertical stack · one visual metaphor per beat

colors:
  ground: "#FAF9F6"
  ground-dark: "#111111"
  card: "#FFFFFF"
  card-dark: "#1C1C1E"
  ink: "#111111"
  ink-on-dark: "#FAF9F6"
  muted: "#52525B"
  muted-on-dark: "#A1A1AA"
  accent: "#D9381E"
  accent-on-dark: "#FF5A36"
  metric: "#1D4ED8"
  metric-on-dark: "#60A5FA"
  border-subtle: "#E4E4E7"

typography:
  kicker:  { fontFamily: "Montserrat", px: 30, weight: 800, tracking: "0.08em", upper: true }
  title:   { fontFamily: "Montserrat", px: 64, weight: 900, lineHeight: 1.12, tracking: "-0.03em" }
  hook:    { fontFamily: "Montserrat", px: 76, weight: 900, lineHeight: 1.08, tracking: "-0.035em" }
  claim:   { fontFamily: "Montserrat", px: 48, weight: 800, lineHeight: 1.22, tracking: "-0.025em" }
  body:    { fontFamily: "Montserrat", px: 34, weight: 600, lineHeight: 1.35 }
  metric:  { fontFamily: "JetBrains Mono", px: 68, weight: 700, lineHeight: 1.05 }
  tag:     { fontFamily: "JetBrains Mono", px: 28, weight: 700, tracking: "0.04em" }

spacing:
  canvas-w: 1080
  canvas-h: 1920
  safe-left: 120
  safe-right: 200
  safe-width: 760
  safe-top: 288
  safe-bottom: 1280
  rule-height: 5
  card-radius: 14
  card-border: 4

components:
  rule:
    height: "5px solid {colors.ink} (or {colors.ink-on-dark} on dark beats)"
    description: "Full safe-width horizontal divider under the scene title."
  strike-bar:
    height: "8-10px solid {colors.accent}"
    description: "Animated scaleX(0 -> 1) red strike-through for myths/bad phrasing."
  underline-bar:
    height: "9px solid {colors.accent}"
    description: "Animated scaleX(0 -> 1) highlight underline under key takeaway words."
  diagram-card:
    background: "{colors.card} (or {colors.card-dark} on dark beats)"
    border: "4px solid {colors.ink}"
    shadow: "10px 10px 0px rgba(17, 17, 17, 0.12)"
    description: "Hosts one animated SVG diagram per beat with overflow: visible on SVG."
---

# Swiss Vector Explainer — YouTube Shorts (9:16)

## Visual Rules (Non-Negotiable Across Videos)
1. **Palette & Surface Alternation:** Default ground is warm editorial white (`#FAF9F6`) with `#111111` ink. Use one **colour-flood dark beat** (`#111111` ground, `#FAF9F6` text, `#FF5A36` / `#60A5FA` accents) at the turning point or contrast beat of the Short.
2. **Vertical Safe-Zone Stack:** Keep all reading copy and key diagrams inside `left: 120px`, `width: 760px`, `top: 288px .. 1260px` so YouTube Shorts UI chrome (right action buttons, top bar, bottom title/captions) never covers content.
   - **Upper block (`top: 288px .. 680px`):** Kicker, bold English headline, 5px horizontal rule, and concise claim (`<= 6 words` per line).
   - **Lower-middle block (`top: 720px .. 1240px`):** One animated SVG diagram card illustrating the beat's mechanism (charts, scales, clocks, decision forks, flows, stamped cards).
3. **No People / No Generic Defaults:** Never draw human faces/silhouettes, glowing dark voids, particles, or 3 identical side-by-side cards. Keep shadows hard (`10px 10px 0px`), strokes crisp (`4-6px`), and landed titles dead still.
4. **Legibility Floor:** Every text element meant to be read must be `>= 28px`. Keep English lines punchy so every phrase holds at least `0.5s + 0.3s * words`.

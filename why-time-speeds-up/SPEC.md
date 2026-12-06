GOAL:    Viewer feels WHY a year seems shorter with age — each year is a smaller fraction (1 ÷ age) of the life already lived — shown by a descending bar chart, no people.
OUTPUT:  HyperFrames, 1080 x 1920 (9:16 YouTube Short), 30 fps
TIME:    30 s x 30 fps = 900 frames (silent local render; add VO/BGM later)
LOOK:    ground #FAF9F6 (light beats) and colour-flood #111111 (dark beat 4);
         ink #111111 / #FAF9F6, accent #D9381E / #FF5A36, metric #1D4ED8 / #60A5FA, muted #52525B;
         display Montserrat 900 at 64-80px, body Montserrat 600 at 34px, metric JetBrains Mono 700 at 56-68px;
         diagram cards: flat fills, 4px ink stroke, hard offset shadow 10px 10px 0px rgba(17,17,17,0.12)
OBJECTS: Spinning clock (Hook), single life-bar with one-year slice (Idea),
         descending bar chart ages 1/5/10 = 100%/20%/10% (Shrink),
         same chart extended to ages 20/40 = 5%/2.5% slivers on dark flood (Dark),
         closing line with animated red underline (Takeaway)
MOTION:  enter power4.out (8-14f); bars scaleY 0->1 from bottom power3.out (12-18f); underline scaleX 0->1; landed titles hold dead still
SHOTS:   Hook (0-3.5s) | Idea (3.5-9s) | Shrink (9-15.5s) | Dark (15.5-22.5s) | Takeaway (22.5-30s)
SAFEZONE: all read copy & key diagram inside left 120px, width 760px, top 288..1260px (YouTube Shorts chrome)
BANNED:  human figures/faces, glow/neon/particles, 3 identical cards, text <28px, text jitter after landing, blank frame 0
QA:      f5 (hook not blank), f200 (life-bar + slice), f380 (3 bars + % labels), f560 (dark flood + sliver bars), f820 (closing line + underline readable at 1080px)

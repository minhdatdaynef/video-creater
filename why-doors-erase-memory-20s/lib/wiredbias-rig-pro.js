/**
 * WiredBias Pro Articulated Character Rig (v2.0)
 * Cel-shaded, sneaker-clad, specular-eyed 2-segment SVG character rig.
 * 100% deterministic for GSAP timelines & HyperFrames frame-seeking.
 * Origin (0, 0) sits right on the ground plane beneath the mascot's shoes.
 */
(function (global) {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  const POSES = {
    idle: {
      bodyY: 0, bodyRot: 0, headRot: 0, scaleX: 1, scaleY: 1,
      armL: 16, elbowL: -14, armR: -16, elbowR: 14,
      legL: 5, kneeL: 0, legR: -5, kneeR: 0
    },
    breathe: {
      bodyY: -3, bodyRot: 0, headRot: -1, scaleX: 1.015, scaleY: 0.985,
      armL: 18, elbowL: -16, armR: -18, elbowR: 16,
      legL: 6, kneeL: 2, legR: -6, kneeR: 2
    },
    walkA: {
      bodyY: -6, bodyRot: 6, headRot: -4, scaleX: 1, scaleY: 1,
      armL: -38, elbowL: -32, armR: 34, elbowR: -24,
      legL: 30, kneeL: -20, legR: -28, kneeR: 30
    },
    walkB: {
      bodyY: -2, bodyRot: 5, headRot: -2, scaleX: 1, scaleY: 1,
      armL: 34, elbowL: -22, armR: -38, elbowR: -32,
      legL: -26, kneeL: 26, legR: 30, kneeR: -18
    },
    leanPeek: {
      bodyY: -4, bodyRot: 11, headRot: -5, scaleX: 0.99, scaleY: 1.02,
      armL: 26, elbowL: -24, armR: -64, elbowR: -34,
      legL: 14, kneeL: -8, legR: -14, kneeR: 12
    },
    huh: {
      bodyY: 0, bodyRot: -4, headRot: 13, scaleX: 1, scaleY: 1,
      armL: 54, elbowL: 58, armR: -28, elbowR: -146,
      legL: 8, kneeL: 0, legR: -8, kneeR: 5
    },
    shrug: {
      bodyY: -4, bodyRot: 0, headRot: 10, scaleX: 1.04, scaleY: 0.96,
      armL: 66, elbowL: 78, armR: -66, elbowR: -78,
      legL: 10, kneeL: 0, legR: -10, kneeR: 0
    },
    omg: {
      bodyY: -26, bodyRot: -7, headRot: -6, scaleX: 0.93, scaleY: 1.09,
      armL: 120, elbowL: 72, armR: -120, elbowR: -72,
      legL: 20, kneeL: 30, legR: -22, kneeR: -28
    },
    panic: {
      bodyY: -10, bodyRot: -5, headRot: 7, scaleX: 1.06, scaleY: 0.93,
      armL: 128, elbowL: 88, armR: -128, elbowR: -88,
      legL: 24, kneeL: -34, legR: -24, kneeR: 34
    },
    oops: {
      bodyY: -18, bodyRot: -30, headRot: 14, scaleX: 1.04, scaleY: 0.96,
      armL: 90, elbowL: 26, armR: -136, elbowR: 28,
      legL: -50, kneeL: 46, legR: -12, kneeR: 22
    },
    present: {
      bodyY: -6, bodyRot: -4, headRot: 4, scaleX: 1.01, scaleY: 1.01,
      armL: 24, elbowL: -20, armR: -116, elbowR: -12,
      legL: 10, kneeL: -4, legR: -10, kneeR: 4
    },
    yay: {
      bodyY: -20, bodyRot: 0, headRot: -6, scaleX: 0.95, scaleY: 1.07,
      armL: 148, elbowL: 16, armR: -148, elbowR: -16,
      legL: 18, kneeL: 18, legR: -18, kneeR: -18
    }
  };

  const MOODS = ["curious", "happy", "huh", "omg", "panic", "oops", "angry", "yay"];

  function el(tag, attrs, children) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        node.setAttribute(k, String(v));
      }
    }
    if (children) {
      for (const c of children) {
        if (c) node.appendChild(c);
      }
    }
    return node;
  }

  function makeEyePair(lx, rx, cy, rPupil, withSclera) {
    const out = [];
    if (withSclera) {
      out.push(el("ellipse", { cx: lx, cy: cy, rx: "7.8", ry: "8.8", class: "wbp-eye-sclera" }));
      out.push(el("ellipse", { cx: rx, cy: cy, rx: "7.8", ry: "8.8", class: "wbp-eye-sclera" }));
    }
    out.push(el("circle", { cx: lx, cy: cy, r: rPupil, class: "wbp-fill-ink" }));
    out.push(el("circle", { cx: rx, cy: cy, r: rPupil, class: "wbp-fill-ink" }));
    out.push(el("circle", { cx: lx - 1.6, cy: cy - 1.8, r: Math.max(1.4, rPupil * 0.38), class: "wbp-eye-glint" }));
    out.push(el("circle", { cx: rx - 1.6, cy: cy - 1.8, r: Math.max(1.4, rPupil * 0.38), class: "wbp-eye-glint" }));
    return out;
  }

  function buildFaceAndFx() {
    const faceLayer = el("g", { class: "wbp-faces" });
    const fxLayer = el("g", { class: "wbp-fx" });

    // Soft cheek blushes shared across friendly/surprised states
    const blush = () => [
      el("ellipse", { cx: "-21", cy: "-36", rx: "6.5", ry: "3.4", class: "wbp-cheek" }),
      el("ellipse", { cx: "21", cy: "-36", rx: "6.5", ry: "3.4", class: "wbp-cheek" })
    ];

    // 1. curious
    faceLayer.appendChild(el("g", { "data-wb-mood": "curious" }, [
      ...blush(),
      el("path", { d: "M-18,-58 Q-12,-63 -6,-59", class: "wbp-stroke-thin" }),
      el("path", { d: "M6,-57 Q13,-60 19,-55", class: "wbp-stroke-thin" }),
      ...makeEyePair(-12, 12, -46, 4.4, true),
      el("path", { d: "M-7,-30 Q0,-25 8,-30", class: "wbp-stroke-mid" })
    ]));

    // 2. happy
    faceLayer.appendChild(el("g", { "data-wb-mood": "happy", opacity: "0", visibility: "hidden" }, [
      ...blush(),
      el("path", { d: "M-19,-58 Q-12,-64 -5,-58", class: "wbp-stroke-thin" }),
      el("path", { d: "M5,-58 Q12,-64 19,-58", class: "wbp-stroke-thin" }),
      ...makeEyePair(-12, 12, -46, 4.6, true),
      el("path", { d: "M-14,-34 Q0,-16 14,-34 Z", class: "wbp-mouth-open" }),
      el("path", { d: "M-7,-24 Q0,-28 7,-24 Q3,-19 -7,-24 Z", class: "wbp-tongue" })
    ]));

    // 3. huh
    faceLayer.appendChild(el("g", { "data-wb-mood": "huh", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M-19,-56 L-6,-56", class: "wbp-stroke-thin" }),
      el("path", { d: "M6,-61 Q13,-68 20,-59", class: "wbp-stroke-thin" }),
      ...makeEyePair(-12, 13, -46, 4.0, true),
      el("path", { d: "M-9,-28 Q-3,-33 3,-28 Q9,-24 12,-29", class: "wbp-stroke-mid" })
    ]));

    // 4. omg
    faceLayer.appendChild(el("g", { "data-wb-mood": "omg", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M-21,-63 Q-12,-69 -5,-61", class: "wbp-stroke-thin" }),
      el("path", { d: "M5,-61 Q12,-69 21,-63", class: "wbp-stroke-thin" }),
      ...makeEyePair(-12, 12, -47, 3.1, true),
      el("ellipse", { cx: "0", cy: "-26", rx: "8.5", ry: "11.5", class: "wbp-mouth-open" }),
      el("ellipse", { cx: "0", cy: "-21", rx: "4.5", ry: "3.5", class: "wbp-tongue" })
    ]));

    // 5. panic
    faceLayer.appendChild(el("g", { "data-wb-mood": "panic", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M-20,-53 L-8,-47 L-20,-41", class: "wbp-stroke-mid" }),
      el("path", { d: "M20,-53 L8,-47 L20,-41", class: "wbp-stroke-mid" }),
      el("path", { d: "M-16,-31 Q-10,-39 -4,-30 Q0,-22 6,-31 Q11,-38 16,-30 Q12,-17 0,-17 Q-12,-17 -16,-31 Z", class: "wbp-mouth-open" })
    ]));

    // 6. oops
    faceLayer.appendChild(el("g", { "data-wb-mood": "oops", opacity: "0", visibility: "hidden" }, [
      el("ellipse", { cx: "-12", cy: "-47", rx: "7.5", ry: "8.2", class: "wbp-eye-sclera" }),
      el("circle", { cx: "-11", cy: "-47", r: "3.1", class: "wbp-fill-ink" }),
      el("circle", { cx: "-12.2", cy: "-48.4", r: "1.3", class: "wbp-eye-glint" }),
      el("path", { d: "M7,-53 L18,-42 M18,-53 L7,-42", class: "wbp-stroke-mid" }),
      el("ellipse", { cx: "2", cy: "-27", rx: "7", ry: "5.5", class: "wbp-mouth-open" })
    ]));

    // 7. angry
    faceLayer.appendChild(el("g", { "data-wb-mood": "angry", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M-21,-58 L-5,-51", class: "wbp-stroke-mid" }),
      el("path", { d: "M21,-58 L5,-51", class: "wbp-stroke-mid" }),
      ...makeEyePair(-11, 11, -45, 4.0, true),
      el("path", { d: "M-12,-26 Q0,-35 12,-26", class: "wbp-stroke-mid" })
    ]));

    // 8. yay
    faceLayer.appendChild(el("g", { "data-wb-mood": "yay", opacity: "0", visibility: "hidden" }, [
      ...blush(),
      el("path", { d: "M-12,-55 L-9.6,-48 L-2.8,-48 L-8.2,-43.8 L-6.4,-37 L-12,-41 L-17.6,-37 L-15.8,-43.8 L-21.2,-48 L-14.4,-48 Z", class: "wbp-fill-accent-teal" }),
      el("path", { d: "M12,-55 L14.4,-48 L21.2,-48 L15.8,-43.8 L17.6,-37 L12,-41 L6.4,-37 L8.2,-43.8 L2.8,-48 L9.6,-48 Z", class: "wbp-fill-accent-teal" }),
      el("path", { d: "M-15,-31 Q0,-13 15,-31 Z", class: "wbp-mouth-open" }),
      el("path", { d: "M-7,-22 Q0,-26 7,-22 Q2,-17 -7,-22 Z", class: "wbp-tongue" })
    ]));

    // --- FX Layer ---
    fxLayer.appendChild(el("g", { "data-wb-fx": "huh", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M40,-90 Q51,-99 55,-87 Q57,-79 46,-74 L46,-67", class: "wbp-accent-teal-stroke" }),
      el("circle", { cx: "46", cy: "-59", r: "3.1", class: "wbp-fill-accent-teal" }),
      el("path", { d: "M-50,-78 Q-42,-85 -40,-75 Q-39,-69 -46,-66 L-46,-61", class: "wbp-accent-red-stroke" })
    ]));

    fxLayer.appendChild(el("g", { "data-wb-fx": "omg", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M42,-94 L46,-62 L54,-62 L58,-94 Z", class: "wbp-fill-accent-red" }),
      el("circle", { cx: "50", cy: "-50", r: "4.6", class: "wbp-fill-accent-red" }),
      el("path", { d: "M-46,-80 L-60,-90 M-48,-58 L-64,-62 M-42,-36 L-57,-32", class: "wbp-accent-red-stroke" })
    ]));

    fxLayer.appendChild(el("g", { "data-wb-fx": "panic", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M-44,-84 Q-57,-97 -48,-105 M-26,-94 Q-28,-108 -18,-110 M26,-94 Q32,-108 42,-104 M47,-81 Q61,-90 59,-73", class: "wbp-accent-red-stroke" }),
      el("path", { d: "M-46,-48 Q-55,-39 -48,-34 Q-41,-37 -46,-48 Z", class: "wbp-fill-accent-teal" }),
      el("path", { d: "M49,-46 Q57,-37 51,-32 Q44,-35 49,-46 Z", class: "wbp-fill-accent-teal" })
    ]));

    fxLayer.appendChild(el("g", { "data-wb-fx": "oops", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M-46,-82 L-36,-92 M-36,-82 L-46,-92 M40,-86 L46,-98 M50,-80 L60,-86", class: "wbp-accent-red-stroke" })
    ]));

    fxLayer.appendChild(el("g", { "data-wb-fx": "angry", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M-52,-84 C-60,-94 -46,-102 -40,-94 C-34,-104 -22,-94 -30,-84 C-22,-76 -38,-72 -44,-78 C-52,-72 -60,-78 -52,-84 Z", class: "wbp-accent-red-stroke" })
    ]));

    fxLayer.appendChild(el("g", { "data-wb-fx": "yay", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M-50,-84 L-47,-94 L-44,-84 L-34,-81 L-44,-78 L-47,-68 L-50,-78 L-60,-81 Z", class: "wbp-fill-accent-teal" }),
      el("path", { d: "M48,-90 L51,-99 L54,-90 L63,-87 L54,-84 L51,-75 L48,-84 L39,-87 Z", class: "wbp-fill-accent-teal" }),
      el("rect", { x: "-32", y: "-109", width: "10", height: "5.5", rx: "2", transform: "rotate(-22 -28 -106)", class: "wbp-fill-accent-red" }),
      el("rect", { x: "22", y: "-111", width: "10", height: "5.5", rx: "2", transform: "rotate(28 26 -108)", class: "wbp-fill-accent-teal" })
    ]));

    return { faceLayer, fxLayer };
  }

  function ensureStyles(svgRoot) {
    if (svgRoot.querySelector("style[data-wb-pro-style]")) return;
    const style = document.createElementNS(SVG_NS, "style");
    style.setAttribute("data-wb-pro-style", "1");
    style.textContent = `
      .wb-pro {
        --wbp-ink: #0F172A;
        --wbp-skin: #FFFDF8;
        --wbp-hoodie: #FFFFFF;
        --wbp-hoodie-shade: #E2E8F0;
        --wbp-pants: #1E293B;
        --wbp-shoe: #D9381E;
        --wbp-sole: #FAF9F6;
        --wbp-red: #D9381E;
        --wbp-teal: #0F766E;
        --wbp-cheek: rgba(217, 56, 30, 0.22);
        --wbp-shadow: rgba(15, 23, 42, 0.24);
        --wbp-rim: none;
      }
      .wb-pro.wb-dark {
        --wbp-ink: #F8FAFC;
        --wbp-skin: #1E293B;
        --wbp-hoodie: #1E293B;
        --wbp-hoodie-shade: #0F172A;
        --wbp-pants: #334155;
        --wbp-shoe: #FF5A36;
        --wbp-sole: #F8FAFC;
        --wbp-red: #FF5A36;
        --wbp-teal: #2DD4BF;
        --wbp-cheek: rgba(255, 90, 54, 0.28);
        --wbp-shadow: rgba(45, 212, 191, 0.22);
      }
      .wbp-hoodie-fill { fill: var(--wbp-hoodie); stroke: var(--wbp-ink); stroke-width: 5.5; stroke-linecap: round; stroke-linejoin: round; }
      .wbp-head-fill { fill: var(--wbp-skin); stroke: var(--wbp-ink); stroke-width: 5.5; stroke-linecap: round; stroke-linejoin: round; }
      .wbp-cel-shade { fill: var(--wbp-hoodie-shade); opacity: 0.72; }
      .wbp-sleeve { fill: none; stroke: var(--wbp-ink); stroke-width: 9.5; stroke-linecap: round; stroke-linejoin: round; }
      .wbp-sleeve-core { fill: none; stroke: var(--wbp-hoodie); stroke-width: 4.5; stroke-linecap: round; stroke-linejoin: round; }
      .wbp-leg-ink { fill: none; stroke: var(--wbp-ink); stroke-width: 9.5; stroke-linecap: round; stroke-linejoin: round; }
      .wbp-leg-core { fill: none; stroke: var(--wbp-pants); stroke-width: 4.8; stroke-linecap: round; stroke-linejoin: round; }
      .wbp-shoe-fill { fill: var(--wbp-shoe); stroke: var(--wbp-ink); stroke-width: 4; stroke-linejoin: round; }
      .wbp-sole-fill { fill: var(--wbp-sole); }
      .wbp-hand-fill { fill: var(--wbp-skin); stroke: var(--wbp-ink); stroke-width: 4.6; stroke-linecap: round; stroke-linejoin: round; }
      .wbp-stroke-thin { fill: none; stroke: var(--wbp-ink); stroke-width: 3.4; stroke-linecap: round; stroke-linejoin: round; }
      .wbp-stroke-mid { fill: none; stroke: var(--wbp-ink); stroke-width: 4.4; stroke-linecap: round; stroke-linejoin: round; }
      .wbp-fill-ink { fill: var(--wbp-ink); }
      .wbp-eye-sclera { fill: #FFFFFF; stroke: var(--wbp-ink); stroke-width: 3.0; }
      .wbp-eye-glint { fill: #FFFFFF; }
      .wbp-cheek { fill: var(--wbp-cheek); }
      .wbp-mouth-open { fill: #0F172A; stroke: var(--wbp-ink); stroke-width: 3.2; stroke-linejoin: round; }
      .wb-dark .wbp-mouth-open { fill: #020617; }
      .wbp-tongue { fill: #FB7185; }
      .wbp-fill-accent-red { fill: var(--wbp-red); }
      .wbp-fill-accent-teal { fill: var(--wbp-teal); }
      .wbp-accent-red-stroke { fill: none; stroke: var(--wbp-red); stroke-width: 4.2; stroke-linecap: round; stroke-linejoin: round; }
      .wbp-accent-teal-stroke { fill: none; stroke: var(--wbp-teal); stroke-width: 4.4; stroke-linecap: round; stroke-linejoin: round; }
      .wbp-ground-shadow { fill: var(--wbp-shadow); }
    `;
    svgRoot.insertBefore(style, svgRoot.firstChild);
  }

  function create(container, opts) {
    const options = Object.assign({ x: 0, y: 0, scale: 1, dark: false, initialMood: "curious" }, opts);
    const svgRoot = container.ownerSVGElement || container;
    ensureStyles(svgRoot);

    const anchor = el("g", {
      class: "wb-pro" + (options.dark ? " wb-dark" : "")
    });
    if (global.gsap) {
      global.gsap.set(anchor, { x: options.x, y: options.y, scale: options.scale, svgOrigin: "0 0" });
    } else {
      anchor.setAttribute("transform", `translate(${options.x}, ${options.y}) scale(${options.scale})`);
    }

    const shadowOuter = el("ellipse", { cx: "0", cy: "4", rx: "42", ry: "10", class: "wbp-ground-shadow", opacity: "0.45" });
    const shadowInner = el("ellipse", { cx: "0", cy: "3", rx: "28", ry: "6", class: "wbp-ground-shadow", opacity: "0.75" });
    const root = el("g", { class: "wbp-root" });

    // Hip at (0, -76) so thigh(37) + calf(37) + sole(2) = 76 cleanly touches y=0
    const hipAnchor = el("g", { transform: "translate(0, -76)" });
    const bodyRig = el("g", { class: "wbp-body-rig" });

    function makeLeg(sideX, isRight) {
      const hip = el("g", { transform: `translate(${sideX}, 0)` });
      const leg = el("g", { class: isRight ? "wbp-leg-r" : "wbp-leg-l" });
      const thigh = el("g", {}, [
        el("path", { d: "M0,0 Q-2,18 0,37", class: "wbp-leg-ink" }),
        el("path", { d: "M0,0 Q-2,18 0,37", class: "wbp-leg-core" })
      ]);
      const kneeWrap = el("g", { transform: "translate(0, 37)" });
      const knee = el("g", { class: isRight ? "wbp-knee-r" : "wbp-knee-l" });
      const calf = el("g", {}, [
        el("path", { d: "M0,0 Q2,17 0,35", class: "wbp-leg-ink" }),
        el("path", { d: "M0,0 Q2,17 0,35", class: "wbp-leg-core" })
      ]);
      // Crisp editorial sneaker
      const sneaker = el("g", { transform: "translate(0, 34)" }, [
        el("path", {
          d: "M-7,1 C-8,-5 -2,-7 5,-4 L19,0 C22,1 22,5 18,6 L-6,6 Z",
          class: "wbp-shoe-fill"
        }),
        el("rect", { x: "-6", y: "3.5", width: "24", height: "2.5", rx: "1", class: "wbp-sole-fill" })
      ]);
      knee.appendChild(calf);
      knee.appendChild(sneaker);
      kneeWrap.appendChild(knee);
      leg.appendChild(thigh);
      leg.appendChild(kneeWrap);
      hip.appendChild(leg);
      return { hip, leg, knee };
    }

    function makeArm(sideX, isRight) {
      const shoulder = el("g", { transform: `translate(${sideX}, -56)` });
      const arm = el("g", { class: isRight ? "wbp-arm-r" : "wbp-arm-l" });
      const upper = el("g", {}, [
        el("path", { d: "M0,0 Q-2,15 0,30", class: "wbp-sleeve" }),
        el("path", { d: "M0,0 Q-2,15 0,30", class: "wbp-sleeve-core" })
      ]);
      const elbowWrap = el("g", { transform: "translate(0, 30)" });
      const elbow = el("g", { class: isRight ? "wbp-elbow-r" : "wbp-elbow-l" });
      const fore = el("g", {}, [
        el("path", { d: "M0,0 Q2,14 0,28", class: "wbp-sleeve" }),
        el("path", { d: "M0,0 Q2,14 0,28", class: "wbp-sleeve-core" })
      ]);
      const hand = el("ellipse", { cx: "0", cy: "31", rx: "8", ry: "6.8", class: "wbp-hand-fill" });
      const propSlot = el("g", { transform: "translate(0, 31)", class: isRight ? "wbp-prop-r" : "wbp-prop-l" });
      elbow.appendChild(fore);
      elbow.appendChild(propSlot);
      elbow.appendChild(hand);
      elbowWrap.appendChild(elbow);
      arm.appendChild(upper);
      arm.appendChild(elbowWrap);
      shoulder.appendChild(arm);
      return { shoulder, arm, elbow, propSlot };
    }

    const leftLeg = makeLeg(-14, false);
    const rightLeg = makeLeg(14, true);
    const leftArm = makeArm(-21, false);
    const rightArm = makeArm(21, true);

    // Layered Hoodie Torso with cel-shaded shadow arc + hem + collar
    const torsoGroup = el("g", {});
    const torsoShape = el("path", {
      d: "M-21,-58 C-23,-38 -27,-10 -24,3 C-12,7 12,7 24,3 C27,-10 23,-38 21,-58 C12,-64 -12,-64 -21,-58 Z",
      class: "wbp-hoodie-fill"
    });
    const torsoShade = el("path", {
      d: "M10,-58 C17,-55 21,-38 22,-10 C22,0 16,4 4,5 C13,-2 15,-22 10,-58 Z",
      class: "wbp-cel-shade"
    });
    const collar = el("path", {
      d: "M-12,-57 Q0,-49 12,-57",
      class: "wbp-stroke-thin"
    });
    const chestMark = el("path", {
      d: "M-9,-34 L-3,-22 L3,-31 L9,-22",
      class: "wbp-accent-teal-stroke"
    });
    const hemLine = el("path", {
      d: "M-23,-4 Q0,0 23,-4",
      class: "wbp-stroke-thin"
    });
    torsoGroup.appendChild(torsoShape);
    torsoGroup.appendChild(torsoShade);
    torsoGroup.appendChild(collar);
    torsoGroup.appendChild(chestMark);
    torsoGroup.appendChild(hemLine);

    // Head with cel-shade + cowlick tuft + specular faces
    const headWrap = el("g", { transform: "translate(0, -64)" });
    const head = el("g", { class: "wbp-head" });
    const neck = el("path", { d: "M0,3 L0,-10", class: "wbp-sleeve" });
    const skull = el("path", {
      d: "M-35,-44 C-36,-67 -21,-82 0,-82 C22,-82 36,-67 35,-44 C36,-22 21,-9 0,-9 C-21,-9 -36,-22 -35,-44 Z",
      class: "wbp-head-fill"
    });
    const skullShade = el("path", {
      d: "M19,-74 C29,-67 34,-54 33,-41 C32,-24 19,-12 0,-11 C15,-17 24,-34 22,-55 C21,-64 20,-70 19,-74 Z",
      class: "wbp-cel-shade"
    });
    const tuft = el("path", {
      d: "M-2,-81 Q-7,-96 5,-99 M2,-81 Q14,-94 20,-89",
      class: "wbp-stroke-mid"
    });

    const { faceLayer, fxLayer } = buildFaceAndFx();
    head.appendChild(neck);
    head.appendChild(skull);
    head.appendChild(skullShade);
    head.appendChild(tuft);
    head.appendChild(faceLayer);
    head.appendChild(fxLayer);
    headWrap.appendChild(head);

    bodyRig.appendChild(leftArm.shoulder);
    bodyRig.appendChild(leftLeg.hip);
    bodyRig.appendChild(rightLeg.hip);
    bodyRig.appendChild(torsoGroup);
    bodyRig.appendChild(headWrap);
    bodyRig.appendChild(rightArm.shoulder);

    hipAnchor.appendChild(bodyRig);
    root.appendChild(hipAnchor);
    anchor.appendChild(shadowOuter);
    anchor.appendChild(shadowInner);
    anchor.appendChild(root);
    container.appendChild(anchor);

    const rig = {
      anchor,
      root,
      shadowOuter,
      shadowInner,
      bodyRig,
      head,
      tuft,
      fxLayer,
      armL: leftArm.arm,
      elbowL: leftArm.elbow,
      armR: rightArm.arm,
      elbowR: rightArm.elbow,
      propSlot: rightArm.propSlot,
      legL: leftLeg.leg,
      kneeL: leftLeg.knee,
      legR: rightLeg.leg,
      kneeR: rightLeg.knee,

      setDark(isDark) {
        anchor.classList.toggle("wb-dark", Boolean(isDark));
      },

      setMoodImmediate(mood) {
        faceLayer.querySelectorAll("[data-wb-mood]").forEach((g) => {
          const match = g.getAttribute("data-wb-mood") === mood;
          g.setAttribute("opacity", match ? "1" : "0");
          g.setAttribute("visibility", match ? "visible" : "hidden");
        });
        fxLayer.querySelectorAll("[data-wb-fx]").forEach((g) => {
          const match = g.getAttribute("data-wb-fx") === mood;
          g.setAttribute("opacity", match ? "1" : "0");
          g.setAttribute("visibility", match ? "visible" : "hidden");
        });
      },

      setPoseImmediate(poseName) {
        const p = typeof poseName === "string" ? POSES[poseName] : poseName;
        if (!p || !global.gsap) return;
        const g = global.gsap;
        g.set(root, { y: p.bodyY, rotation: p.bodyRot, scaleX: p.scaleX, scaleY: p.scaleY, svgOrigin: "0 0" });
        g.set(head, { rotation: p.headRot, svgOrigin: "0 0" });
        g.set(leftArm.arm, { rotation: p.armL, svgOrigin: "0 0" });
        g.set(leftArm.elbow, { rotation: p.elbowL, svgOrigin: "0 0" });
        g.set(rightArm.arm, { rotation: p.armR, svgOrigin: "0 0" });
        g.set(rightArm.elbow, { rotation: p.elbowR, svgOrigin: "0 0" });
        g.set(leftLeg.leg, { rotation: p.legL, svgOrigin: "0 0" });
        g.set(leftLeg.knee, { rotation: p.kneeL, svgOrigin: "0 0" });
        g.set(rightLeg.leg, { rotation: p.legR, svgOrigin: "0 0" });
        g.set(rightLeg.knee, { rotation: p.kneeR, svgOrigin: "0 0" });
      },

      poseTo(tl, poseName, atTime, dur, ease) {
        const p = typeof poseName === "string" ? POSES[poseName] : poseName;
        if (!p) return;
        const d = dur ?? 0.22;
        const ez = ease || "power2.out";
        tl.to(root, { y: p.bodyY, rotation: p.bodyRot, scaleX: p.scaleX, scaleY: p.scaleY, svgOrigin: "0 0", duration: d, ease: ez }, atTime);
        tl.to(head, { rotation: p.headRot, svgOrigin: "0 0", duration: d, ease: ez }, atTime);
        tl.to(leftArm.arm, { rotation: p.armL, svgOrigin: "0 0", duration: d, ease: ez }, atTime);
        tl.to(leftArm.elbow, { rotation: p.elbowL, svgOrigin: "0 0", duration: d, ease: ez }, atTime);
        tl.to(rightArm.arm, { rotation: p.armR, svgOrigin: "0 0", duration: d, ease: ez }, atTime);
        tl.to(rightArm.elbow, { rotation: p.elbowR, svgOrigin: "0 0", duration: d, ease: ez }, atTime);
        tl.to(leftLeg.leg, { rotation: p.legL, svgOrigin: "0 0", duration: d, ease: ez }, atTime);
        tl.to(leftLeg.knee, { rotation: p.kneeL, svgOrigin: "0 0", duration: d, ease: ez }, atTime);
        tl.to(rightLeg.leg, { rotation: p.legR, svgOrigin: "0 0", duration: d, ease: ez }, atTime);
        tl.to(rightLeg.knee, { rotation: p.kneeR, svgOrigin: "0 0", duration: d, ease: ez }, atTime);
        const sScale = Math.max(0.65, 1 + p.bodyY * 0.008);
        tl.to([shadowOuter, shadowInner], { scaleX: sScale, scaleY: sScale, svgOrigin: "0 4", duration: d, ease: ez }, atTime);
      },

      addWalkCycle(tl, startT, endT, stepDur) {
        const dt = stepDur || 0.24;
        let t = startT;
        let toggle = true;
        while (t < endT - 0.05) {
          this.poseTo(tl, toggle ? "walkA" : "walkB", t, Math.min(dt, endT - t), "sine.inOut");
          toggle = !toggle;
          t += dt;
        }
      },

      scheduleMoods(tl, keyframes) {
        const moodFaces = {};
        const moodFx = {};
        faceLayer.querySelectorAll("[data-wb-mood]").forEach((g) => {
          moodFaces[g.getAttribute("data-wb-mood")] = g;
        });
        fxLayer.querySelectorAll("[data-wb-fx]").forEach((g) => {
          moodFx[g.getAttribute("data-wb-fx")] = g;
        });

        MOODS.forEach((m) => {
          const face = moodFaces[m];
          const fx = moodFx[m];
          const isFirst = keyframes[0] && keyframes[0][1] === m;
          if (face) tl.set(face, { autoAlpha: isFirst ? 1 : 0 }, 0);
          if (fx) tl.set(fx, { autoAlpha: isFirst ? 1 : 0 }, 0);
        });
        for (let i = 1; i < keyframes.length; i++) {
          const [t, nextMood] = keyframes[i];
          const prevMood = keyframes[i - 1][1];
          if (nextMood === prevMood) continue;
          const prevFace = moodFaces[prevMood];
          const prevFx = moodFx[prevMood];
          const nextFace = moodFaces[nextMood];
          const nextFx = moodFx[nextMood];
          if (prevFace) tl.set(prevFace, { autoAlpha: 0 }, t);
          if (prevFx) tl.set(prevFx, { autoAlpha: 0 }, t);
          if (nextFace) tl.set(nextFace, { autoAlpha: 1 }, t);
          if (nextFx) tl.set(nextFx, { autoAlpha: 1 }, t);
        }
      },

      applyBoilAt(t) {
        const step = Math.floor(t * 12);
        const angle = ((step * 37) % 5) - 2;
        const dy = ((step * 17) % 3) - 1;
        fxLayer.setAttribute("transform", `translate(0, ${dy}) rotate(${angle} 0 -64)`);
        tuft.setAttribute("transform", `rotate(${angle * 0.8} 0 -81)`);
      }
    };

    rig.setMoodImmediate(options.initialMood);
    rig.setPoseImmediate("idle");
    return rig;
  }

  global.WiredBiasPro = {
    create,
    POSES,
    MOODS
  };
})(window);

/**
 * WiredBias Doodle Stick-Figure Mascot Rig (v1.0)
 * Reusable, GSAP- & HyperFrames-seek-safe articulated SVG character rig.
 * Coordinate origin (0, 0) sits right on the ground plane beneath the mascot's feet.
 */
(function (global) {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  const POSES = {
    idle: {
      bodyY: 0, bodyRot: 0, headRot: 0, scaleX: 1, scaleY: 1,
      armL: 16, elbowL: -12, armR: -16, elbowR: 12,
      legL: 5, kneeL: 0, legR: -5, kneeR: 0
    },
    walkA: {
      bodyY: -5, bodyRot: 5, headRot: -3, scaleX: 1, scaleY: 1,
      armL: -34, elbowL: -26, armR: 32, elbowR: -22,
      legL: 28, kneeL: -18, legR: -26, kneeR: 26
    },
    walkB: {
      bodyY: -2, bodyRot: 4, headRot: -2, scaleX: 1, scaleY: 1,
      armL: 30, elbowL: -20, armR: -36, elbowR: -28,
      legL: -24, kneeL: 22, legR: 28, kneeR: -16
    },
    tap: {
      bodyY: -2, bodyRot: 8, headRot: 4, scaleX: 1.02, scaleY: 0.98,
      armL: 24, elbowL: 12, armR: -94, elbowR: -14,
      legL: 10, kneeL: 6, legR: -14, kneeR: 10
    },
    huh: {
      bodyY: 0, bodyRot: -4, headRot: 14, scaleX: 1, scaleY: 1,
      armL: 58, elbowL: 52, armR: -28, elbowR: -145,
      legL: 8, kneeL: 0, legR: -8, kneeR: 4
    },
    shrug: {
      bodyY: -4, bodyRot: 0, headRot: 12, scaleX: 1.03, scaleY: 0.97,
      armL: 64, elbowL: 76, armR: -64, elbowR: -76,
      legL: 10, kneeL: 0, legR: -10, kneeR: 0
    },
    omg: {
      bodyY: -24, bodyRot: -8, headRot: -6, scaleX: 0.94, scaleY: 1.08,
      armL: 118, elbowL: 74, armR: -118, elbowR: -74,
      legL: 18, kneeL: 28, legR: -20, kneeR: -26
    },
    panic: {
      bodyY: -8, bodyRot: -5, headRot: 8, scaleX: 1.05, scaleY: 0.94,
      armL: 126, elbowL: 86, armR: -126, elbowR: -86,
      legL: 22, kneeL: -32, legR: -22, kneeR: 32
    },
    oops: {
      bodyY: -18, bodyRot: -34, headRot: 16, scaleX: 1.04, scaleY: 0.96,
      armL: 88, elbowL: 24, armR: -135, elbowR: 28,
      legL: -52, kneeL: 48, legR: -12, kneeR: 22
    },
    angry: {
      bodyY: 3, bodyRot: 7, headRot: 10, scaleX: 1.05, scaleY: 0.95,
      armL: 34, elbowL: -62, armR: -34, elbowR: 62,
      legL: 14, kneeL: -8, legR: -14, kneeR: 8
    },
    windup: {
      bodyY: -6, bodyRot: -16, headRot: 10, scaleX: 0.95, scaleY: 1.06,
      armL: 52, elbowL: 24, armR: -158, elbowR: -26,
      legL: 22, kneeL: -16, legR: -24, kneeR: 18
    },
    smash: {
      bodyY: -36, bodyRot: 22, headRot: -12, scaleX: 1.08, scaleY: 0.92,
      armL: 64, elbowL: 16, armR: -78, elbowR: 14,
      legL: 34, kneeL: 28, legR: -38, kneeR: 34
    },
    yay: {
      bodyY: -16, bodyRot: 0, headRot: -6, scaleX: 0.96, scaleY: 1.06,
      armL: 146, elbowL: 18, armR: -146, elbowR: -18,
      legL: 16, kneeL: 16, legR: -16, kneeR: -16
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

  function buildFaceAndFx() {
    const faceLayer = el("g", { class: "wb-faces" });
    const fxLayer = el("g", { class: "wb-fx" });

    // --- 8 Expressive Mood Faces centered inside head (0, -44) ---
    // 1. curious (default)
    faceLayer.appendChild(el("g", { "data-wb-mood": "curious" }, [
      el("path", { d: "M-17,-56 Q-12,-60 -7,-57", class: "wb-stroke-thin" }),
      el("path", { d: "M7,-55 Q13,-57 18,-53", class: "wb-stroke-thin" }),
      el("circle", { cx: "-12", cy: "-46", r: "3.3", class: "wb-fill-ink" }),
      el("circle", { cx: "12", cy: "-46", r: "3.3", class: "wb-fill-ink" }),
      el("path", { d: "M-8,-31 Q0,-26 9,-31", class: "wb-stroke-mid" })
    ]));

    // 2. happy (YES!)
    faceLayer.appendChild(el("g", { "data-wb-mood": "happy", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M-18,-56 Q-12,-61 -6,-56", class: "wb-stroke-thin" }),
      el("path", { d: "M6,-56 Q12,-61 18,-56", class: "wb-stroke-thin" }),
      el("circle", { cx: "-12", cy: "-46", r: "3.6", class: "wb-fill-ink" }),
      el("circle", { cx: "12", cy: "-46", r: "3.6", class: "wb-fill-ink" }),
      el("path", { d: "M-13,-34 Q0,-18 14,-34 Z", class: "wb-mouth-open" })
    ]));

    // 3. huh (HUH? / I DUNNO?)
    faceLayer.appendChild(el("g", { "data-wb-mood": "huh", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M-18,-54 L-7,-54", class: "wb-stroke-thin" }),
      el("path", { d: "M6,-59 Q13,-65 19,-57", class: "wb-stroke-thin" }),
      el("circle", { cx: "-11", cy: "-46", r: "3.2", class: "wb-fill-ink" }),
      el("circle", { cx: "13", cy: "-46", r: "3.6", class: "wb-fill-ink" }),
      el("path", { d: "M-9,-29 Q-3,-33 3,-29 Q8,-26 11,-30", class: "wb-stroke-mid" })
    ]));

    // 4. omg (OMG!)
    faceLayer.appendChild(el("g", { "data-wb-mood": "omg", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M-20,-61 Q-12,-66 -6,-59", class: "wb-stroke-thin" }),
      el("path", { d: "M6,-59 Q12,-66 20,-61", class: "wb-stroke-thin" }),
      el("circle", { cx: "-12", cy: "-47", r: "7.5", class: "wb-eye-white" }),
      el("circle", { cx: "12", cy: "-47", r: "7.5", class: "wb-eye-white" }),
      el("circle", { cx: "-12", cy: "-47", r: "2.3", class: "wb-fill-ink" }),
      el("circle", { cx: "12", cy: "-47", r: "2.3", class: "wb-fill-ink" }),
      el("ellipse", { cx: "0", cy: "-27", rx: "8", ry: "11", class: "wb-mouth-open" })
    ]));

    // 5. panic (PANIC!)
    faceLayer.appendChild(el("g", { "data-wb-mood": "panic", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M-19,-52 L-8,-47 L-19,-42", class: "wb-stroke-mid" }),
      el("path", { d: "M19,-52 L8,-47 L19,-42", class: "wb-stroke-mid" }),
      el("path", { d: "M-16,-31 Q-11,-38 -5,-30 Q0,-23 6,-31 Q11,-37 16,-30 Q12,-19 0,-19 Q-12,-19 -16,-31 Z", class: "wb-mouth-open" })
    ]));

    // 6. oops (OOPS!)
    faceLayer.appendChild(el("g", { "data-wb-mood": "oops", opacity: "0", visibility: "hidden" }, [
      el("circle", { cx: "-12", cy: "-48", r: "6.5", class: "wb-eye-white" }),
      el("circle", { cx: "-11", cy: "-48", r: "2.2", class: "wb-fill-ink" }),
      el("path", { d: "M8,-53 L17,-43 M17,-53 L8,-43", class: "wb-stroke-mid" }),
      el("ellipse", { cx: "2", cy: "-28", rx: "7", ry: "5.5", class: "wb-mouth-open" })
    ]));

    // 7. angry (Wooo! / GRRR)
    faceLayer.appendChild(el("g", { "data-wb-mood": "angry", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M-20,-57 L-5,-50", class: "wb-stroke-mid" }),
      el("path", { d: "M20,-57 L5,-50", class: "wb-stroke-mid" }),
      el("circle", { cx: "-11", cy: "-45", r: "3.4", class: "wb-fill-ink" }),
      el("circle", { cx: "11", cy: "-45", r: "3.4", class: "wb-fill-ink" }),
      el("path", { d: "M-12,-27 Q0,-35 12,-27", class: "wb-stroke-mid" })
    ]));

    // 8. yay (YAY!)
    faceLayer.appendChild(el("g", { "data-wb-mood": "yay", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M-12,-54 L-9.8,-48 L-3.5,-48 L-8.5,-44 L-6.8,-38 L-12,-41.8 L-17.2,-38 L-15.5,-44 L-20.5,-48 L-14.2,-48 Z", class: "wb-fill-accent-teal" }),
      el("path", { d: "M12,-54 L14.2,-48 L20.5,-48 L15.5,-44 L17.2,-38 L12,-41.8 L6.8,-38 L8.5,-44 L3.5,-48 L9.8,-48 Z", class: "wb-fill-accent-teal" }),
      el("path", { d: "M-15,-31 Q0,-14 15,-31 Z", class: "wb-mouth-open" })
    ]));

    // --- Doodle Accent FX around Head ---
    // ? doodle (huh)
    fxLayer.appendChild(el("g", { "data-wb-fx": "huh", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M38,-88 Q48,-96 52,-85 Q54,-78 44,-74 L44,-68", class: "wb-accent-teal-stroke" }),
      el("circle", { cx: "44", cy: "-61", r: "2.6", class: "wb-fill-accent-teal" }),
      el("path", { d: "M-48,-76 Q-41,-83 -39,-74 Q-38,-68 -45,-65 L-45,-61", class: "wb-stroke-thin" })
    ]));

    // ! + shock rays (omg)
    fxLayer.appendChild(el("g", { "data-wb-fx": "omg", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M42,-92 L46,-62 L54,-62 L58,-92 Z", class: "wb-fill-accent-red" }),
      el("circle", { cx: "50", cy: "-51", r: "4.5", class: "wb-fill-accent-red" }),
      el("path", { d: "M-46,-78 L-58,-88 M-48,-58 L-62,-62 M-42,-38 L-55,-34", class: "wb-accent-red-stroke" })
    ]));

    // panic squiggles & sweat (panic)
    fxLayer.appendChild(el("g", { "data-wb-fx": "panic", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M-44,-82 Q-56,-94 -48,-102 M-26,-92 Q-28,-106 -18,-108 M26,-92 Q32,-106 42,-102 M46,-80 Q60,-88 58,-72", class: "wb-accent-red-stroke" }),
      el("path", { d: "M-46,-48 Q-54,-40 -48,-36 Q-42,-38 -46,-48 Z", class: "wb-fill-accent-red" }),
      el("path", { d: "M48,-46 Q56,-38 50,-34 Q44,-36 48,-46 Z", class: "wb-fill-accent-red" })
    ]));

    // dizzy / impact marks (oops)
    fxLayer.appendChild(el("g", { "data-wb-fx": "oops", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M-46,-82 L-36,-92 M-36,-82 L-46,-92 M40,-86 L46,-98 M50,-80 L60,-86", class: "wb-accent-red-stroke" })
    ]));

    // anger scribble cloud (angry)
    fxLayer.appendChild(el("g", { "data-wb-fx": "angry", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M-52,-84 C-60,-94 -46,-102 -40,-94 C-34,-104 -22,-94 -30,-84 C-22,-76 -38,-72 -44,-78 C-52,-72 -60,-78 -52,-84 Z", class: "wb-accent-red-stroke" })
    ]));

    // celebration sparkles & confetti (yay)
    fxLayer.appendChild(el("g", { "data-wb-fx": "yay", opacity: "0", visibility: "hidden" }, [
      el("path", { d: "M-48,-82 L-45,-92 L-42,-82 L-32,-79 L-42,-76 L-45,-66 L-48,-76 L-58,-79 Z", class: "wb-fill-accent-teal" }),
      el("path", { d: "M46,-88 L49,-96 L52,-88 L60,-85 L52,-82 L49,-74 L46,-82 L38,-85 Z", class: "wb-fill-accent-teal" }),
      el("rect", { x: "-32", y: "-106", width: "9", height: "5", rx: "1", transform: "rotate(-22 -28 -104)", class: "wb-fill-accent-red" }),
      el("rect", { x: "22", y: "-108", width: "9", height: "5", rx: "1", transform: "rotate(28 26 -105)", class: "wb-fill-accent-teal" }),
      el("circle", { cx: "0", cy: "-112", r: "3.5", class: "wb-fill-accent-teal" })
    ]));

    return { faceLayer, fxLayer };
  }

  function ensureStyles(svgRoot) {
    if (svgRoot.querySelector("style[data-wb-mascot-style]")) return;
    const style = document.createElementNS(SVG_NS, "style");
    style.setAttribute("data-wb-mascot-style", "1");
    style.textContent = `
      .wb-mascot {
        --wb-ink: #111111;
        --wb-paper: #FAF9F6;
        --wb-red: #DC2626;
        --wb-teal: #0F766E;
        --wb-shadow: rgba(17, 17, 17, 0.14);
      }
      .wb-mascot.wb-dark {
        --wb-ink: #FAF9F6;
        --wb-paper: #161618;
        --wb-red: #F87171;
        --wb-teal: #2DD4BF;
        --wb-shadow: rgba(255, 255, 255, 0.12);
      }
      .wb-body-fill { fill: var(--wb-paper); stroke: var(--wb-ink); stroke-width: 5.5; stroke-linecap: round; stroke-linejoin: round; }
      .wb-limb { fill: none; stroke: var(--wb-ink); stroke-width: 5.5; stroke-linecap: round; stroke-linejoin: round; }
      .wb-hand-fill { fill: var(--wb-paper); stroke: var(--wb-ink); stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
      .wb-stroke-thin { fill: none; stroke: var(--wb-ink); stroke-width: 3.4; stroke-linecap: round; stroke-linejoin: round; }
      .wb-stroke-mid { fill: none; stroke: var(--wb-ink); stroke-width: 4.2; stroke-linecap: round; stroke-linejoin: round; }
      .wb-fill-ink { fill: var(--wb-ink); }
      .wb-eye-white { fill: var(--wb-paper); stroke: var(--wb-ink); stroke-width: 3.5; }
      .wb-mouth-open { fill: var(--wb-ink); stroke: var(--wb-ink); stroke-width: 3; stroke-linejoin: round; }
      .wb-fill-accent-red { fill: var(--wb-red); }
      .wb-fill-accent-teal { fill: var(--wb-teal); }
      .wb-accent-red-stroke { fill: none; stroke: var(--wb-red); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
      .wb-accent-teal-stroke { fill: none; stroke: var(--wb-teal); stroke-width: 4.2; stroke-linecap: round; stroke-linejoin: round; }
      .wb-ground-shadow { fill: var(--wb-shadow); }
    `;
    svgRoot.insertBefore(style, svgRoot.firstChild);
  }

  function create(container, opts) {
    const options = Object.assign({ x: 0, y: 0, scale: 1, dark: false, initialMood: "curious" }, opts);
    const svgRoot = container.ownerSVGElement || container;
    ensureStyles(svgRoot);

    const anchor = el("g", {
      class: "wb-mascot" + (options.dark ? " wb-dark" : ""),
      transform: `translate(${options.x}, ${options.y}) scale(${options.scale})`
    });

    const shadow = el("ellipse", { cx: "0", cy: "3", rx: "34", ry: "7.5", class: "wb-ground-shadow" });
    const root = el("g", { class: "wb-root" });

    // Hip sits at (0, -74) so legs (36 + 38 = 74) touch y = 0 cleanly
    const hipAnchor = el("g", { transform: "translate(0, -74)" });
    const bodyRig = el("g", { class: "wb-body-rig" });

    // Articulated Legs (hip -> thigh(36) -> knee -> calf(34) -> foot)
    function makeLeg(sideX, isRight) {
      const hip = el("g", { transform: `translate(${sideX}, 0)` });
      const leg = el("g", { class: isRight ? "wb-leg-r" : "wb-leg-l" });
      const thigh = el("path", { d: "M0,0 Q-2,18 0,36", class: "wb-limb" });
      const kneeWrap = el("g", { transform: "translate(0, 36)" });
      const knee = el("g", { class: isRight ? "wb-knee-r" : "wb-knee-l" });
      const calf = el("path", { d: "M0,0 Q2,17 0,34", class: "wb-limb" });
      const foot = el("path", {
        d: isRight ? "M-2,34 Q9,33 17,36 Q13,38 -2,37 Z" : "M-2,34 Q8,33 15,36 Q11,38 -2,37 Z",
        class: "wb-limb"
      });
      knee.appendChild(calf);
      knee.appendChild(foot);
      kneeWrap.appendChild(knee);
      leg.appendChild(thigh);
      leg.appendChild(kneeWrap);
      hip.appendChild(leg);
      return { hip, leg, knee };
    }

    // Articulated Arms (shoulder -> upper(30) -> elbow -> forearm(28) -> hand + optional prop)
    function makeArm(sideX, isRight) {
      const shoulder = el("g", { transform: `translate(${sideX}, -54)` });
      const arm = el("g", { class: isRight ? "wb-arm-r" : "wb-arm-l" });
      const upper = el("path", { d: "M0,0 Q-2,15 0,30", class: "wb-limb" });
      const elbowWrap = el("g", { transform: "translate(0, 30)" });
      const elbow = el("g", { class: isRight ? "wb-elbow-r" : "wb-elbow-l" });
      const fore = el("path", { d: "M0,0 Q2,14 0,28", class: "wb-limb" });
      const hand = el("ellipse", { cx: "0", cy: "31", rx: "7", ry: "6", class: "wb-hand-fill" });
      const propSlot = el("g", { transform: "translate(0, 31)", class: isRight ? "wb-prop-r" : "wb-prop-l" });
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
    const leftArm = makeArm(-20, false);
    const rightArm = makeArm(20, true);

    // Expressive Sketchy Torso (rounded trapezoid from y=0 up to y=-66)
    const torso = el("path", {
      d: "M-19,-58 C-21,-38 -25,-12 -22,2 C-12,5 12,5 22,2 C25,-12 21,-38 19,-58 C12,-63 -12,-63 -19,-58 Z",
      class: "wb-body-fill"
    });
    // Tiny WiredBias badge accent on chest (editorial channel mark)
    const chestMark = el("path", {
      d: "M-8,-35 L-3,-24 L2,-32 L7,-24",
      class: "wb-accent-teal-stroke",
      "stroke-width": "3.2"
    });

    // Head Group pivoting cleanly at neck base (0, -64)
    const headWrap = el("g", { transform: "translate(0, -64)" });
    const head = el("g", { class: "wb-head" });
    const neck = el("path", { d: "M0,2 L0,-10", class: "wb-limb" });
    // Hand-inked round head centered at (0, -44) + subtle WiredBias 2-strand cowlick tuft at crown
    const skull = el("path", {
      d: "M-34,-44 C-35,-65 -20,-80 0,-80 C21,-80 35,-65 34,-44 C35,-23 20,-10 0,-10 C-21,-10 -35,-23 -34,-44 Z",
      class: "wb-body-fill"
    });
    const tuft = el("path", {
      d: "M-2,-79 Q-6,-93 4,-96 M2,-79 Q12,-91 17,-87",
      class: "wb-stroke-mid"
    });

    const { faceLayer, fxLayer } = buildFaceAndFx();
    head.appendChild(neck);
    head.appendChild(skull);
    head.appendChild(tuft);
    head.appendChild(faceLayer);
    head.appendChild(fxLayer);
    headWrap.appendChild(head);

    // Layer stacking order: back arm -> torso -> legs -> head -> front arm
    bodyRig.appendChild(leftArm.shoulder);
    bodyRig.appendChild(leftLeg.hip);
    bodyRig.appendChild(rightLeg.hip);
    bodyRig.appendChild(torso);
    bodyRig.appendChild(chestMark);
    bodyRig.appendChild(headWrap);
    bodyRig.appendChild(rightArm.shoulder);

    hipAnchor.appendChild(bodyRig);
    root.appendChild(hipAnchor);
    anchor.appendChild(shadow);
    anchor.appendChild(root);
    container.appendChild(anchor);

    const rig = {
      anchor,
      root,
      shadow,
      bodyRig,
      head,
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
        if (!p) return;
        const gsap = global.gsap;
        if (!gsap) return;
        gsap.set(root, { y: p.bodyY, rotation: p.bodyRot, scaleX: p.scaleX, scaleY: p.scaleY, svgOrigin: "0 0" });
        gsap.set(head, { rotation: p.headRot, svgOrigin: "0 0" });
        gsap.set(leftArm.arm, { rotation: p.armL, svgOrigin: "0 0" });
        gsap.set(leftArm.elbow, { rotation: p.elbowL, svgOrigin: "0 0" });
        gsap.set(rightArm.arm, { rotation: p.armR, svgOrigin: "0 0" });
        gsap.set(rightArm.elbow, { rotation: p.elbowR, svgOrigin: "0 0" });
        gsap.set(leftLeg.leg, { rotation: p.legL, svgOrigin: "0 0" });
        gsap.set(leftLeg.knee, { rotation: p.kneeL, svgOrigin: "0 0" });
        gsap.set(rightLeg.leg, { rotation: p.legR, svgOrigin: "0 0" });
        gsap.set(rightLeg.knee, { rotation: p.kneeR, svgOrigin: "0 0" });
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
      },

      /**
       * Schedule mood swaps cleanly with GSAP .set() so seeking forward OR backward is 100% deterministic.
       * Example: [[0, "curious"], [2.8, "happy"], [3.32, "omg"], [4.3, "panic"]]
       */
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

      /**
       * Schedule 12fps deterministic hand-drawn micro-boil on FX layer & head tuft (safe for random frame seeks).
       */
      applyBoilAt(t) {
        const step = Math.floor(t * 12);
        const angle = ((step * 37) % 5) - 2; // -2..+2 deg crisp hand-drawn jitter
        const dy = ((step * 17) % 3) - 1;    // -1..+1 px
        fxLayer.setAttribute("transform", `translate(0, ${dy}) rotate(${angle} 0 -64)`);
      }
    };

    rig.setMoodImmediate(options.initialMood);
    rig.setPoseImmediate("idle");
    return rig;
  }

  global.WiredBiasMascot = {
    create,
    POSES,
    MOODS
  };
})(window);

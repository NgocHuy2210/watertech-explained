(() => {
  'use strict';

  const params = new URLSearchParams(window.location.search);
  const SCREENSHOT_MODE = params.get('screenshot') === '1';
  const PARAM_P = params.has('p') ? clamp(parseFloat(params.get('p')), 0, 1) : null;
  const REDUCED_MOTION =
    params.get('reducedMotion') === '1' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COARSE_POINTER = window.matchMedia('(pointer: coarse)').matches;

  if (SCREENSHOT_MODE) {
    document.documentElement.classList.add('screenshot-mode');
  }

  const $ = (id) => document.getElementById(id);

  const els = {
    loader: $('stage-loader'),
    header: $('site-header'),
    brandHome: $('brand-home'),
    scenes: [null, $('scene-1'), $('scene-2'), $('scene-3'), $('scene-4'), $('scene-5')],
    s: {
      1: { bg: $('s1-scene'), mid: $('s1-mid'), near: $('s1-near') },
      2: { bg: $('s2-scene'), mid: $('s2-mid'), near: $('s2-near') },
      3: { bg: $('s3-scene'), mid: $('s3-mid'), near: $('s3-near') },
      4: { bg: $('s4-scene'), mid: $('s4-mid'), near: $('s4-near') },
      5: { bg: $('s5-scene'), mid: $('s5-mid'), near: $('s5-near') },
    },
    coverPlane: $('cover-type-plane'),
    coverLead: $('cover-lead'),
    coverTitle: $('cover-title'),
    copies: [null, null, $('copy-2'), $('copy-3'), $('copy-4'), $('copy-5')],
    w1: $('w1-column'),
    w2: $('w2-beam'),
    w3L: $('w3-door-left'),
    w3R: $('w3-door-right'),
  };

  // Scroll timeline windows (transitions strictly sealed against pre-wipe flashes)
  const T1 = [0.15, 0.21]; // Vertical steel bulkhead sweeps Right -> Left (S1 -> S2)
  const T2 = [0.37, 0.43]; // Horizontal stainless launder sweeps Bottom -> Top (S2 -> S3)
  const T3 = [0.58, 0.64]; // Symmetrical blast doors close (0.58..0.608), swap (0.61), part (0.612..0.64)
  const T4 = [0.78, 0.84]; // Pure architectural dolly glide + selective rack-focus (S4 -> S5)

  function clamp(v, lo, hi) {
    if (!Number.isFinite(v)) return lo;
    return v < lo ? lo : v > hi ? hi : v;
  }

  function invLerp(a, b, v) {
    return clamp((v - a) / (b - a), 0, 1);
  }

  function smoothstep(t) {
    const x = clamp(t, 0, 1);
    return x * x * (3 - 2 * x);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function setActive(el, active) {
    if (!el) return;
    if (active) {
      el.classList.add('is-active');
    } else {
      el.classList.remove('is-active');
      el.style.clipPath = 'none';
      el.style.filter = 'none';
      el.style.willChange = 'auto';
    }
  }

  function setLayerTransform(el, txPct, tyPct, scale = 1, blurPx = 0) {
    if (!el) return;
    el.style.transform = `translate3d(${txPct.toFixed(3)}%, ${tyPct.toFixed(3)}%, 0) scale(${scale.toFixed(4)})`;
    if (blurPx > 0.25) {
      el.style.filter = `blur(${blurPx.toFixed(2)}px)`;
    } else if (el.style.filter !== 'none' && el.style.filter !== '') {
      el.style.filter = 'none';
    }
  }

  // Pointer parallax state (fine pointer + non-reduced-motion only)
  let ptrTargetX = 0;
  let ptrTargetY = 0;
  let ptrX = 0;
  let ptrY = 0;

  if (!COARSE_POINTER && !REDUCED_MOTION && !SCREENSHOT_MODE) {
    window.addEventListener('pointermove', (e) => {
      ptrTargetX = (e.clientX / window.innerWidth - 0.5) * 2;
      ptrTargetY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });
    window.addEventListener('pointerleave', () => {
      ptrTargetX = 0;
      ptrTargetY = 0;
    }, { passive: true });
  }

  // Render exact deterministic visual state for normalized scroll p in [0, 1]
  function renderState(p) {
    const motion = REDUCED_MOTION ? 0 : 1;
    const px = REDUCED_MOTION || SCREENSHOT_MODE ? 0 : ptrX;
    const py = REDUCED_MOTION || SCREENSHOT_MODE ? 0 : ptrY;

    // 1. Corner header reveal & contrast-adaptive tone
    const showHeader = p >= 0.045;
    if (showHeader) {
      els.header.classList.remove('is-hidden');
      els.header.removeAttribute('inert');
    } else {
      els.header.classList.add('is-hidden');
      els.header.setAttribute('inert', '');
    }
    const isLightScene = (p >= 0.18 && p < 0.40) || (p >= 0.61 && p < 0.81);
    els.header.setAttribute('data-tone', isLightScene ? 'light' : 'dark');

    // 2. Scene visibility windows (strictly inside wipe / swap boundaries)
    const s1On = p < T1[1];
    const s2On = p >= T1[0] && p < T2[1];
    const s3On = p >= T2[0] && p < 0.612;
    const s4On = p >= 0.608 && p < T4[1];
    const s5On = p >= T4[0];

    setActive(els.scenes[1], s1On);
    setActive(els.scenes[2], s2On);
    setActive(els.scenes[3], s3On);
    setActive(els.scenes[4], s4On);
    setActive(els.scenes[5], s5On);

    // --- SCENE 1: Underground Pump Pit (0.00 -> 0.21) ---
    if (s1On) {
      const u = invLerp(0.0, T1[1], p);
      // Background pushes subtly forward
      setLayerTransform(
        els.s[1].bg,
        lerp(0, -1.6 * motion, u) + px * -0.55,
        lerp(0, -0.8 * motion, u) + py * -0.45,
        lerp(1.0, 1.055 * (motion ? 1 : 1 / 1.055), u)
      );
      // Monumental Z-sandwiched cover title drifts & fades early
      const titleFade = 1 - smoothstep(invLerp(0.025, 0.12, p));
      const titleTy = lerp(0, -11 * motion, invLerp(0, 0.14, p));
      els.coverPlane.style.opacity = titleFade.toFixed(4);
      els.coverPlane.style.visibility = titleFade > 0.01 ? 'visible' : 'hidden';
      els.coverPlane.style.transform = `translate3d(${(px * -0.25).toFixed(3)}%, ${titleTy.toFixed(3)}%, 0)`;

      // Midground stainless pump riser (bottom-anchored: inward clamp ty >= 0, free outward drop)
      setLayerTransform(
        els.s[1].mid,
        lerp(0, 2.2 * motion, u) + px * 1.15,
        Math.max(0, lerp(0, 3.8 * motion, u) + py * 0.7),
        lerp(1.0, 1.06 * (motion ? 1 : 1 / 1.06), u)
      );
      // Near-lens catwalk + overhead gauge pushes faster outward + mild exit defocus
      const nearBlur = motion ? smoothstep(invLerp(0.08, 0.17, p)) * 2.2 : 0;
      setLayerTransform(
        els.s[1].near,
        lerp(0, -2.5 * motion, u) + px * 1.9,
        lerp(0, -1.4 * motion, u) + py * 1.1,
        lerp(1.0, 1.11 * (motion ? 1 : 1 / 1.11), u),
        nearBlur
      );
      els.scenes[1].style.clipPath = 'none';
      els.scenes[1].style.opacity = '1';
    }

    // --- TRANSITION 1: Vertical Steel Bulkhead Pier Right -> Left (0.15 -> 0.21) ---
    const t1Active = p >= T1[0] && p < T1[1];
    setActive(els.w1, t1Active);
    if (t1Active) {
      const t = smoothstep(invLerp(T1[0], T1[1], p));
      // w1 solid center spine is 30.3%..69.7% (center 50%). Sweep center from +120% -> -20% (tx: +70% -> -70%)
      const tx = lerp(74, -74, t);
      setLayerTransform(els.w1, tx, 0, 1.03);
      // Clip incoming Scene 2 cleanly inside the solid spine center (50% + tx)
      const seamPct = clamp(50 + tx, 0, 100);
      els.scenes[2].style.clipPath = `inset(0 0 0 ${seamPct.toFixed(2)}%)`;
    } else if (s2On) {
      els.scenes[2].style.clipPath = 'none';
    }

    // --- SCENE 2: Activated Sludge Aeration Basin (0.15 -> 0.43) ---
    if (s2On) {
      const u = invLerp(T1[1], T2[0], p);
      setLayerTransform(
        els.s[2].bg,
        lerp(1.2 * motion, -1.6 * motion, u) + px * -0.55,
        lerp(0.4 * motion, -0.6 * motion, u) + py * -0.45,
        lerp(1.02, 1.07, u * motion)
      );
      // Left-bottom concrete parapet & SVI settleometer (anchored left+bottom -> free outward tuck -tx, +ty)
      setLayerTransform(
        els.s[2].mid,
        Math.min(0, lerp(-1.5 * motion, -6.5 * motion, u) + px * 1.1),
        Math.max(0, lerp(1.0 * motion, 4.2 * motion, u) + py * 0.6),
        1.0
      );
      // Right-bottom stainless butterfly valve handwheel (anchored right+bottom -> free outward tuck +tx, +ty)
      setLayerTransform(
        els.s[2].near,
        Math.max(0, lerp(1.2 * motion, 7.8 * motion, u) + px * 1.8),
        Math.max(0, lerp(0.5 * motion, 4.8 * motion, u) + py * 0.9),
        1.02
      );
      els.scenes[2].style.opacity = '1';
    }

    // --- TRANSITION 2: Horizontal Stainless Launder Beam Bottom -> Top (0.37 -> 0.43) ---
    const t2Active = p >= T2[0] && p < T2[1];
    setActive(els.w2, t2Active);
    if (t2Active) {
      const t = smoothstep(invLerp(T2[0], T2[1], p));
      // w2 solid band is 32.7%..67.2% (center 50%). Sweep ty from +72% -> -72%
      const ty = lerp(72, -72, t);
      setLayerTransform(els.w2, 0, ty, 1.03);
      const seamY = clamp(50 + ty, 0, 100);
      els.scenes[3].style.clipPath = `inset(${seamY.toFixed(2)}% 0 0 0)`;
    } else if (s3On) {
      els.scenes[3].style.clipPath = 'none';
    }

    // --- SCENE 3: Submerged 0.04 Micron MBR Membranes (0.37 -> 0.612) ---
    if (s3On) {
      const u = invLerp(T2[1], T3[0], p);
      setLayerTransform(
        els.s[3].bg,
        lerp(-1.2 * motion, 1.4 * motion, u) + px * -0.55,
        lerp(0.6 * motion, -0.8 * motion, u) + py * -0.45,
        lerp(1.01, 1.06, u * motion)
      );
      // Bottom-left permeate manifold (bottom anchored -> ty >= 0)
      setLayerTransform(
        els.s[3].mid,
        lerp(-1.2 * motion, -4.8 * motion, u) + px * 1.15,
        Math.max(0, lerp(1.2 * motion, 5.2 * motion, u) + py * 0.7),
        1.0
      );
      // Far-left bolted steel tank inspection flange (left anchored -> tx <= 0)
      setLayerTransform(
        els.s[3].near,
        Math.min(0, lerp(-1.2 * motion, -7.2 * motion, u) + px * 1.85),
        py * 0.7,
        1.02
      );
      els.scenes[3].style.opacity = '1';
    }

    // --- TRANSITION 3: Symmetrical Heavy Stainless Blast Doors (0.58 -> 0.64) ---
    const t3Active = p >= T3[0] && p < T3[1];
    setActive(els.w3L, t3Active);
    setActive(els.w3R, t3Active);
    if (t3Active) {
      const closeT = smoothstep(invLerp(T3[0], 0.608, p));
      const openT = smoothstep(invLerp(0.612, T3[1], p));
      const txL = p < 0.61 ? lerp(-58, 0, closeT) : lerp(0, -58, openT);
      const txR = p < 0.61 ? lerp(58, 0, closeT) : lerp(0, 58, openT);
      setLayerTransform(els.w3L, txL, 0, 1.02);
      setLayerTransform(els.w3R, txR, 0, 1.02);
    }

    // --- SCENE 4: Reverse Osmosis Water Reclamation Hall (0.608 -> 0.84) ---
    if (s4On) {
      const u = invLerp(T3[1], T4[0], p);
      setLayerTransform(
        els.s[4].bg,
        px * -0.5,
        lerp(0.8 * motion, -1.2 * motion, u) + py * -0.4,
        lerp(1.0, 1.075, u * motion)
      );
      // Bottom-right stainless sampling manifold (bottom anchored -> ty >= 0)
      setLayerTransform(
        els.s[4].mid,
        lerp(0.8 * motion, 5.5 * motion, u) + px * 1.1,
        Math.max(0, lerp(1.0 * motion, 4.6 * motion, u) + py * 0.65),
        1.0
      );
      // Far-left stainless feed pipe + valve wheel (left+bottom anchored -> tx <= 0, ty >= 0)
      setLayerTransform(
        els.s[4].near,
        Math.min(0, lerp(-1.2 * motion, -7.8 * motion, u) + px * 1.8),
        Math.max(0, lerp(0.5 * motion, 4.5 * motion, u) + py * 0.8),
        1.02
      );
      els.scenes[4].style.clipPath = 'none';
      els.scenes[4].style.opacity = '1';
    }

    // --- TRANSITION 4 & SCENE 5: Pure Twilight Dolly Glide + Selective Rack Focus (0.78 -> 1.00) ---
    if (s5On) {
      const transT = smoothstep(invLerp(T4[0], T4[1], p));
      const u = invLerp(T4[1], 1.0, p);
      els.scenes[5].style.opacity = transT.toFixed(4);
      els.scenes[5].style.clipPath = 'none';
      const rackBlur = motion ? (1 - transT) * 3.5 : 0;
      setLayerTransform(
        els.s[5].bg,
        lerp(1.4 * motion, -1.2 * motion, u) + px * -0.5,
        lerp(0.8 * motion, -0.6 * motion, u) + py * -0.4,
        lerp(1.06, 1.0, u * motion),
        rackBlur
      );
      // Bottom-right twilight concrete parapet (right+bottom anchored -> tx >= 0, ty >= 0)
      setLayerTransform(
        els.s[5].mid,
        Math.max(0, lerp(5.5 * motion, 0.8 * motion, u) + px * 1.05),
        Math.max(0, lerp(4.0 * motion, 0.4 * motion, u) + py * 0.6),
        1.0
      );
      // Far-right architectural steel louver column (right anchored -> tx >= 0)
      setLayerTransform(
        els.s[5].near,
        Math.max(0, lerp(8.5 * motion, 1.5 * motion, u) + px * 1.75),
        py * 0.6,
        1.02
      );
    }

    // 3. Story Copy Beats (strict rest-window visibility — never overlapping wipes)
    updateCopyBeat(els.copies[2], p, 0.215, 0.24, 0.34, 0.365, false, motion);
    updateCopyBeat(els.copies[3], p, 0.435, 0.46, 0.55, 0.575, false, motion);
    updateCopyBeat(els.copies[4], p, 0.645, 0.67, 0.75, 0.775, true, motion);
    updateCopyBeat(els.copies[5], p, 0.842, 0.87, 1.05, 1.08, false, motion);
  }

  function updateCopyBeat(el, p, inStart, inEnd, outStart, outEnd, centered, motion) {
    if (!el) return;
    let op = 0;
    let dy = 0;
    if (p >= inStart && p <= outEnd) {
      if (p < inEnd) {
        const t = smoothstep(invLerp(inStart, inEnd, p));
        op = t;
        dy = lerp(18 * motion, 0, t);
      } else if (p <= outStart) {
        op = 1;
        dy = 0;
      } else {
        const t = smoothstep(invLerp(outStart, outEnd, p));
        op = 1 - t;
        dy = lerp(0, -14 * motion, t);
      }
    }
    const active = op > 0.02;
    el.classList.toggle('is-active', active);
    el.style.opacity = active ? op.toFixed(4) : '0';
    if (active) {
      el.style.transform = centered && window.innerWidth > 780
        ? `translate3d(-50%, ${dy.toFixed(2)}px, 0)`
        : `translate3d(0, ${dy.toFixed(2)}px, 0)`;
    }
  }

  // Smooth scroll state loop
  let targetP = PARAM_P !== null ? PARAM_P : 0;
  let currentP = targetP;

  function readScrollP() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return clamp(window.scrollY / maxScroll, 0, 1);
  }

  if (!SCREENSHOT_MODE) {
    window.addEventListener('scroll', () => {
      targetP = readScrollP();
    }, { passive: true });
  }

  function tick() {
    if (SCREENSHOT_MODE) {
      renderState(currentP);
      return;
    }
    const ease = REDUCED_MOTION ? 1 : 0.12;
    currentP += (targetP - currentP) * ease;
    if (Math.abs(targetP - currentP) < 0.00015) currentP = targetP;
    ptrX += (ptrTargetX - ptrX) * 0.08;
    ptrY += (ptrTargetY - ptrY) * 0.08;
    renderState(currentP);
    requestAnimationFrame(tick);
  }

  // Wire brand return-to-top and native <dialog> modals + Safari light-dismiss fallback
  els.brandHome.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
  });

  document.querySelectorAll('[data-open-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dlg = $(btn.getAttribute('data-open-dialog'));
      if (dlg && typeof dlg.showModal === 'function') {
        dlg.showModal();
      }
    });
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dialog)) dialog.close();
      });
    });
  }

  // Reliable Beat-0 boot gate + async offscreen 4K warm-decode
  function waitImageLoaded(img) {
    return new Promise((resolve) => {
      if (!img || (img.complete && img.naturalWidth > 0)) {
        resolve();
        return;
      }
      const done = () => {
        img.removeEventListener('load', done);
        img.removeEventListener('error', done);
        resolve();
      };
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
      setTimeout(done, 4500);
    });
  }

  function warmDecodeOffscreen() {
    const allImgs = Array.from(document.querySelectorAll('img.layer'));
    allImgs.forEach((img) => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    });
  }

  async function boot() {
    if (PARAM_P !== null) {
      currentP = PARAM_P;
      targetP = PARAM_P;
      if (!SCREENSHOT_MODE) {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo(0, Math.round(PARAM_P * maxScroll));
      }
    } else {
      currentP = readScrollP();
      targetP = currentP;
    }

    renderState(currentP);

    if (SCREENSHOT_MODE) {
      const visibleImgs = Array.from(document.querySelectorAll('.scene.is-active img, .z-wipe.is-active'));
      await Promise.all(visibleImgs.map(waitImageLoaded));
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      renderState(currentP);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.body.id = 'screenshot-ready';
        });
      });
      return;
    }

    const beat0Imgs = [els.s[1].bg, els.s[1].mid, els.s[1].near];
    await Promise.all(beat0Imgs.map(waitImageLoaded));
    els.loader.classList.add('is-done');
    warmDecodeOffscreen();
    requestAnimationFrame(tick);
  }

  window.addEventListener('resize', () => renderState(currentP), { passive: true });
  boot();
})();

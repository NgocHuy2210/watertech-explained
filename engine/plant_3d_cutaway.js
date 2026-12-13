/**
 * WaterTech Explained — Parametric 3D Cutaway & Consultant Print CAD Engine
 * Consumes the declarative `bp` object from `custom_process_builder.html` (`buildDynamicBlueprint`)
 * to provide:
 *   1. Interactive Three.js WebGL 3D Cutaway (lazy-loaded on demand, zero initial payload, auto fallback)
 *   2. High-res Studio Light 3D Isometric Cutaway snapshot for 1-Page Concept BOD PDF
 *   3. High-res AutoCAD Light-Theme 2D Plan + Cross-Section A–A drawing for 1-Page Concept BOD PDF
 */
(function (global) {
  const WT3D = (global.WaterTech3D = global.WaterTech3D || {});

  let _threePromise = null;
  function loadThree() {
    if (_threePromise) return _threePromise;
    _threePromise = Promise.race([
      Promise.all([
        import("three"),
        import("three/addons/controls/OrbitControls.js"),
      ]).then(([THREE, ctrlMod]) => ({ THREE, OrbitControls: ctrlMod.OrbitControls })),
      new Promise((_, reject) => setTimeout(() => reject(new Error("Three.js CDN timeout")), 4000)),
    ]).catch((err) => {
      _threePromise = null;
      throw err;
    });
    return _threePromise;
  }

  function hexToInt(hex, fallback) {
    if (typeof hex === "number") return hex;
    const clean = String(hex || "").replace("#", "").trim();
    if (/^[0-9a-f]{6}$/i.test(clean)) return parseInt(clean, 16);
    if (/^[0-9a-f]{3}$/i.test(clean)) {
      return parseInt(clean.split("").map((c) => c + c).join(""), 16);
    }
    return fallback !== undefined ? fallback : 0x0ea5e9;
  }

  function hexToRgba(hex, alpha) {
    const n = hexToInt(hex, 0x0ea5e9);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
  }

  function tankTintHex(tk) {
    if (tk.stroke && /^#/.test(tk.stroke)) return tk.stroke;
    const map = {
      screen: "#64748b",
      neut: "#f43f5e",
      eq: "#f59e0b",
      coag: "#eab308",
      daf: "#f97316",
      uasb: "#8b5cf6",
      anoxic: "#a855f7",
      bio: "#10b981",
      mbbr: "#10b981",
      clar: "#38bdf8",
      aop: "#ec4899",
      reuse: "#06b6d4",
      disinf: "#22d3ee",
      sludge: "#92400e",
      sludge_hold: "#92400e",
    };
    return map[tk.parentId] || map[tk.zone] || "#0ea5e9";
  }

  function makeLabelSprite(THREE, code, sub, isLight) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 96;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, c.width, c.height);

    // Pill background
    const r = 14;
    ctx.beginPath();
    ctx.roundRect(10, 10, c.width - 20, c.height - 20, r);
    ctx.fillStyle = isLight ? "rgba(15, 39, 68, 0.92)" : "rgba(6, 17, 31, 0.88)";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = isLight ? "#0284c7" : "#38bdf8";
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";
    ctx.font = '800 30px "JetBrains Mono", Consolas, monospace';
    ctx.fillText(code || "TK", c.width / 2, 38);

    ctx.fillStyle = isLight ? "#bae6fd" : "#93c5fd";
    ctx.font = '700 18px Inter, "Be Vietnam Pro", Arial, sans-serif';
    const shortSub = String(sub || "").replace(/\s*\(.*?\)\s*/g, "").slice(0, 18);
    ctx.fillText(shortSub, c.width / 2, 66);

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(3.4, 1.28, 1);
    sp.renderOrder = 99;
    return sp;
  }

  function populatePlantScene(THREE, rootGroup, bp, opts) {
    const isLight = Boolean(opts && opts.isLight);
    const xray = opts && opts.xray !== undefined ? opts.xray : true;
    const roofLifted = Boolean(opts && opts.roofLifted);
    const showSprites = opts && opts.showSprites !== undefined ? opts.showSprites : true;

    const L = (bp.dimensions && bp.dimensions.L) || 26;
    const B = (bp.dimensions && bp.dimensions.B) || 14;
    const D = (bp.dimensions && bp.dimensions.depth) || 4.5;
    const cx0 = L * 0.5;
    const cz0 = B * 0.5;
    const wx = (x) => x - cx0;
    const wz = (y) => y - cz0;

    // Ground grid
    const gridSpan = Math.ceil(Math.max(L, B) * 1.9);
    const grid = new THREE.GridHelper(
      gridSpan,
      Math.max(16, Math.round(gridSpan / 2)),
      isLight ? 0x94a3b8 : 0x1e4060,
      isLight ? 0xe2e8f0 : 0x0e2236
    );
    grid.position.y = -D - 0.44;
    rootGroup.add(grid);

    // Base foundation concrete slab
    const slabMat = new THREE.MeshStandardMaterial({
      color: isLight ? 0x64748b : 0x263b50,
      roughness: 0.85,
      metalness: 0.06,
    });
    const slab = new THREE.Mesh(new THREE.BoxGeometry(L + 0.9, 0.42, B + 0.9), slabMat);
    slab.position.set(0, -D - 0.21, 0);
    slab.receiveShadow = true;
    rootGroup.add(slab);

    const slabEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(L + 0.9, 0.42, B + 0.9)),
      new THREE.LineBasicMaterial({ color: isLight ? 0x0f2744 : 0x4b779e, transparent: true, opacity: 0.65 })
    );
    slabEdges.position.copy(slab.position);
    rootGroup.add(slabEdges);

    // Concrete wall material (X-Ray vs Solid)
    const wallMat = new THREE.MeshStandardMaterial({
      color: isLight ? 0x94a3b8 : 0x3b5670,
      roughness: 0.72,
      metalness: 0.08,
      transparent: xray,
      opacity: xray ? (isLight ? 0.24 : 0.30) : 0.95,
      depthWrite: !xray,
    });
    const edgeMat = new THREE.LineBasicMaterial({
      color: isLight ? 0x0f2744 : 0x7dd3fc,
      transparent: true,
      opacity: isLight ? 0.82 : 0.68,
    });
    const baffleMat = new THREE.MeshStandardMaterial({
      color: isLight ? 0x475569 : 0x527392,
      roughness: 0.7,
      transparent: true,
      opacity: xray ? 0.55 : 0.92,
    });

    const bubbles = [];
    const mediaGroups = [];
    const tankCenters = [];
    const tWall = 0.16;

    // Build each tank compartment
    (bp.tanks || []).forEach((tk) => {
      const tw = Math.max(0.8, tk.w);
      const th = Math.max(0.8, tk.h);
      const cx = wx(tk.x + tw * 0.5);
      const cz = wz(tk.y + th * 0.5);

      // 4 perimeter concrete walls for compartment
      const wallDefs = [
        [tw, D, tWall, cx, -D * 0.5, cz - th * 0.5 + tWall * 0.5],
        [tw, D, tWall, cx, -D * 0.5, cz + th * 0.5 - tWall * 0.5],
        [tWall, D, Math.max(0.2, th - tWall * 2), cx - tw * 0.5 + tWall * 0.5, -D * 0.5, cz],
        [tWall, D, Math.max(0.2, th - tWall * 2), cx + tw * 0.5 - tWall * 0.5, -D * 0.5, cz],
      ];
      wallDefs.forEach(([gw, gh, gd, px, py, pz]) => {
        const geo = new THREE.BoxGeometry(gw, gh, gd);
        const mesh = new THREE.Mesh(geo, wallMat);
        mesh.position.set(px, py, pz);
        mesh.castShadow = !xray;
        mesh.receiveShadow = true;
        rootGroup.add(mesh);
      });

      // Crisp architectural outline box
      const outline = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(tw, D, th)),
        edgeMat
      );
      outline.position.set(cx, -D * 0.5, cz);
      rootGroup.add(outline);

      // Translucent process water volume
      const freeboard = tk.parentId === "sludge_hold" ? 0.65 : tk.parentId === "clar" ? 0.42 : 0.35;
      const waterH = Math.max(0.9, D - freeboard - (tk.hopper ? 0.75 : 0.08));
      const tint = hexToInt(tankTintHex(tk), 0x0ea5e9);
      const waterMat = new THREE.MeshStandardMaterial({
        color: tint,
        roughness: 0.18,
        metalness: 0.05,
        transparent: true,
        opacity: isLight ? 0.62 : 0.50,
        depthWrite: false,
      });
      const wGeo = new THREE.BoxGeometry(Math.max(0.3, tw - tWall * 2.1), waterH, Math.max(0.3, th - tWall * 2.1));
      const wMesh = new THREE.Mesh(wGeo, waterMat);
      const waterBottomY = -D + (tk.hopper ? 0.75 : 0.06);
      wMesh.position.set(cx, waterBottomY + waterH * 0.5, cz);
      rootGroup.add(wMesh);

      // Glossy top water surface highlight plane
      const surfMat = new THREE.MeshBasicMaterial({
        color: tint,
        transparent: true,
        opacity: isLight ? 0.42 : 0.32,
        side: THREE.DoubleSide,
      });
      const surf = new THREE.Mesh(
        new THREE.PlaneGeometry(Math.max(0.3, tw - tWall * 2.1), Math.max(0.3, th - tWall * 2.1)),
        surfMat
      );
      surf.rotation.x = -Math.PI * 0.5;
      surf.position.set(cx, waterBottomY + waterH + 0.01, cz);
      rootGroup.add(surf);

      // 30-degree Concrete Hopper for Clarifier / Sludge / Coag
      if (tk.hopper || tk.parentId === "coag") {
        const hopR = Math.min(tw, th) * 0.46;
        const hopGeo = new THREE.CylinderGeometry(hopR, hopR * 0.22, 0.85, 4);
        const hopMat = new THREE.MeshStandardMaterial({
          color: isLight ? 0x64748b : 0x334e68,
          roughness: 0.82,
          transparent: true,
          opacity: xray ? 0.72 : 0.95,
        });
        const hop = new THREE.Mesh(hopGeo, hopMat);
        hop.rotation.y = Math.PI * 0.25;
        hop.position.set(cx, -D + 0.43, cz);
        rootGroup.add(hop);
        const hopEdge = new THREE.LineSegments(
          new THREE.EdgesGeometry(hopGeo),
          new THREE.LineBasicMaterial({ color: isLight ? 0x0f2744 : 0x7dd3fc, opacity: 0.6, transparent: true })
        );
        hopEdge.rotation.y = Math.PI * 0.25;
        hopEdge.position.copy(hop.position);
        rootGroup.add(hopEdge);
      }

      // Internal serpentine baffles
      if (Array.isArray(tk.baffles)) {
        tk.baffles.forEach((bf) => {
          const dx = bf.x2 - bf.x1;
          const dy = bf.y2 - bf.y1;
          const len = Math.hypot(dx, dy);
          if (len < 0.2) return;
          const bMesh = new THREE.Mesh(new THREE.BoxGeometry(len, D - 0.55, 0.12), baffleMat);
          bMesh.position.set(wx((bf.x1 + bf.x2) * 0.5), -D * 0.5 - 0.1, wz((bf.y1 + bf.y2) * 0.5));
          bMesh.rotation.y = -Math.atan2(dy, dx);
          rootGroup.add(bMesh);
        });
      }

      // Diffuser header + animated bubbles for BIO / DAF / EQ
      if (tk.parentId === "bio" || tk.parentId === "daf" || tk.parentId === "eq") {
        const pipeMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.4, roughness: 0.35 });
        const rows = Math.max(1, Math.min(3, Math.floor(th / 1.8)));
        for (let r = 0; r < rows; r++) {
          const zOff = (r - (rows - 1) * 0.5) * (th * 0.55 / Math.max(1, rows));
          const pMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, Math.max(0.4, tw - 0.8), 8), pipeMat);
          pMesh.rotation.z = Math.PI * 0.5;
          pMesh.position.set(cx, -D + 0.32, cz + zOff);
          rootGroup.add(pMesh);
        }
        const bCount = tk.parentId === "bio" ? 16 : 8;
        const bGeo = new THREE.SphereGeometry(0.075, 6, 6);
        const bMat = new THREE.MeshBasicMaterial({
          color: isLight ? 0x0284c7 : 0xe0f2fe,
          transparent: true,
          opacity: isLight ? 0.65 : 0.78,
        });
        for (let i = 0; i < bCount; i++) {
          const bm = new THREE.Mesh(bGeo, bMat);
          const bx = cx + (((i * 73) % 100) / 100 - 0.5) * (tw - 0.7);
          const bz = cz + (((i * 41) % 100) / 100 - 0.5) * (th - 0.7);
          const y0 = -D + 0.4;
          const y1 = waterBottomY + waterH - 0.1;
          bm.position.set(bx, y0 + ((i / bCount) * (y1 - y0)), bz);
          bm.userData = { y0, y1, speed: 0.65 + (i % 5) * 0.18 };
          rootGroup.add(bm);
          bubbles.push(bm);
        }
      }

      // Floating K1 MBBR media specks or MBR membrane modules
      if (tk.zone === "mbbr") {
        const mGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.06, 6);
        const mMat = new THREE.MeshStandardMaterial({ color: isLight ? 0x047857 : 0x34d399, roughness: 0.5 });
        for (let i = 0; i < 14; i++) {
          const mm = new THREE.Mesh(mGeo, mMat);
          mm.position.set(
            cx + (((i * 53) % 100) / 100 - 0.5) * (tw - 0.8),
            -D + 1.0 + (((i * 29) % 100) / 100) * (waterH - 1.2),
            cz + (((i * 89) % 100) / 100 - 0.5) * (th - 0.8)
          );
          mm.rotation.set(i, i * 0.7, 0);
          rootGroup.add(mm);
          mediaGroups.push(mm);
        }
      }

      // Record center for labels (avoid duplicate labels on parallel B/C lanes unless roomy)
      if (!/_t[12]$/.test(tk.id)) {
        tankCenters.push({
          code: tk.code,
          name: tk.name,
          tint: tankTintHex(tk),
          pos: new THREE.Vector3(cx, 0.85, cz),
        });
        if (showSprites) {
          const sp = makeLabelSprite(THREE, tk.code, tk.name, isLight);
          sp.position.set(cx, 1.05, cz);
          rootGroup.add(sp);
        }
      }
    });

    // Above-deck Control / Blower House (for underground monoliths)
    let roofGroup = null;
    if (bp.controlHouse) {
      const ch = bp.controlHouse;
      const hx = wx(ch.x + ch.w * 0.5);
      const hz = wz(ch.y + ch.h * 0.5);
      const hH = 2.7;

      // Deck slab
      const deck = new THREE.Mesh(
        new THREE.BoxGeometry(ch.w + 0.3, 0.24, ch.h + 0.3),
        new THREE.MeshStandardMaterial({ color: isLight ? 0x475569 : 0x334155, roughness: 0.8 })
      );
      deck.position.set(hx, 0.12, hz);
      rootGroup.add(deck);

      // 3 Roots Blowers + MCC panel on deck
      const blowerMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.45, roughness: 0.35 });
      for (let b = 0; b < 3; b++) {
        const bx = hx - ch.w * 0.28 + b * Math.min(1.6, ch.w * 0.22);
        const bm = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.82, 1.05), blowerMat);
        bm.position.set(bx, 0.65, hz - ch.h * 0.12);
        rootGroup.add(bm);
      }
      const mcc = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 1.65, 0.55),
        new THREE.MeshStandardMaterial({ color: isLight ? 0x1e293b : 0x94a3b8, metalness: 0.3, roughness: 0.4 })
      );
      mcc.position.set(hx + ch.w * 0.26, 1.05, hz + ch.h * 0.16);
      rootGroup.add(mcc);

      // Pavilion shell + roof (liftable!)
      roofGroup = new THREE.Group();
      const pavMat = new THREE.MeshStandardMaterial({
        color: isLight ? 0xcbd5e1 : 0x1e3a5f,
        roughness: 0.5,
        transparent: true,
        opacity: isLight ? 0.26 : 0.22,
        depthWrite: false,
      });
      const pavBox = new THREE.Mesh(new THREE.BoxGeometry(ch.w, hH, ch.h), pavMat);
      pavBox.position.set(hx, 0.24 + hH * 0.5, hz);
      roofGroup.add(pavBox);

      const pavEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(ch.w, hH, ch.h)),
        new THREE.LineBasicMaterial({ color: isLight ? 0x0f2744 : 0x94a3b8, transparent: true, opacity: 0.55 })
      );
      pavEdges.position.copy(pavBox.position);
      roofGroup.add(pavEdges);

      const roofCap = new THREE.Mesh(
        new THREE.BoxGeometry(ch.w + 0.6, 0.22, ch.h + 0.6),
        new THREE.MeshStandardMaterial({
          color: isLight ? 0x0f2744 : 0x0e7490,
          roughness: 0.55,
          transparent: true,
          opacity: isLight ? 0.55 : 0.72,
        })
      );
      roofCap.position.set(hx, 0.24 + hH + 0.12, hz);
      roofGroup.add(roofCap);

      roofGroup.position.y = roofLifted ? 3.4 : 0;
      rootGroup.add(roofGroup);
    }

    // Flow path hydraulic ribbon (inlet -> outlet)
    const flowPts = (bp.flowPath || []).map((p) => new THREE.Vector3(wx(p.x), -0.55, wz(p.y)));
    if (flowPts.length >= 2) {
      const curve = new THREE.CatmullRomCurve3(flowPts, false, "catmullrom", 0.15);
      const tubeGeo = new THREE.TubeGeometry(curve, Math.max(24, flowPts.length * 8), 0.11, 8, false);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: isLight ? 0x0284c7 : 0x38bdf8,
        emissive: isLight ? 0x0369a1 : 0x0ea5e9,
        emissiveIntensity: isLight ? 0.15 : 0.45,
        roughness: 0.3,
      });
      rootGroup.add(new THREE.Mesh(tubeGeo, tubeMat));
    }

    // Air header pipe
    const airPts = (bp.airHeader || []).map((p) => new THREE.Vector3(wx(p.x), 0.28, wz(p.y)));
    if (airPts.length >= 2) {
      const airCurve = new THREE.CatmullRomCurve3(airPts);
      const airTube = new THREE.Mesh(
        new THREE.TubeGeometry(airCurve, 16, 0.085, 8, false),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.5, roughness: 0.3 })
      );
      rootGroup.add(airTube);
    }

    return { L, B, D, bubbles, mediaGroups, roofGroup, tankCenters, wallMat };
  }

  /**
   * Pure 2D Canvas 30-degree Isometric Cutaway Renderer (instant, 0 CDN dependency, crisp print fallback)
   */
  WT3D.renderIsometricSnapshot = function (bp, opts) {
    const W = (opts && opts.width) || 1280;
    const H = (opts && opts.height) || 740;
    const isLight = opts && opts.isLight !== undefined ? opts.isLight : true;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d");

    // Background drafting tone
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    if (isLight) {
      bgGrad.addColorStop(0, "#ffffff");
      bgGrad.addColorStop(1, "#f1f5f9");
    } else {
      bgGrad.addColorStop(0, "#050d18");
      bgGrad.addColorStop(1, "#0a192b");
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle isometric grid lines
    ctx.strokeStyle = isLight ? "rgba(15, 39, 68, 0.05)" : "rgba(56, 189, 248, 0.06)";
    ctx.lineWidth = 1;
    for (let x = -H; x < W + H; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + H * 1.732, H);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, H);
      ctx.lineTo(x + H * 1.732, 0);
      ctx.stroke();
    }

    const L = (bp.dimensions && bp.dimensions.L) || 26;
    const B = (bp.dimensions && bp.dimensions.B) || 14;
    const D = (bp.dimensions && bp.dimensions.depth) || 4.5;
    const cosA = Math.cos(Math.PI / 6); // 30 deg
    const sinA = Math.sin(Math.PI / 6);

    // Compute scale to fit plant cleanly
    const rawW = (L + B) * cosA;
    const rawH = (L + B) * sinA + D + (bp.controlHouse ? 3.2 : 0.8);
    const sc = Math.min((W * 0.80) / Math.max(1, rawW), (H * 0.72) / Math.max(1, rawH));
    const ox = W * 0.5 + (B - L) * 0.5 * cosA * sc;
    const oy = H * 0.5 + ((bp.controlHouse ? 1.4 : 0.4) - (L + B) * 0.5 * sinA + D * 0.35) * sc;

    function proj(x, y, z) {
      // x: 0..L, y: 0..B, z: 0 (slab) .. D (top wall) .. D+3 (roof)
      return {
        x: ox + (x - y) * cosA * sc,
        y: oy + (x + y) * sinA * sc - z * sc,
      };
    }

    function poly(pts, fill, stroke, lw, dash) {
      ctx.save();
      ctx.beginPath();
      pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        if (dash) ctx.setLineDash(dash);
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lw || 1.2;
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawPrism(x0, y0, w, h, z0, z1, colors, stroke, lw) {
      const p000 = proj(x0, y0, z0), p100 = proj(x0 + w, y0, z0);
      const p110 = proj(x0 + w, y0 + h, z0), p010 = proj(x0, y0 + h, z0);
      const p001 = proj(x0, y0, z1), p101 = proj(x0 + w, y0, z1);
      const p111 = proj(x0 + w, y0 + h, z1), p011 = proj(x0, y0 + h, z1);
      // Left front face (y = y0 + h)
      poly([p010, p110, p111, p011], colors.left, stroke, lw);
      // Right front face (x = x0 + w)
      poly([p100, p110, p111, p101], colors.right, stroke, lw);
      // Top face (z = z1)
      poly([p001, p101, p111, p011], colors.top, stroke, lw);
    }

    // Concrete base foundation slab
    drawPrism(
      -0.4, -0.4, L + 0.8, B + 0.8, -0.45, 0,
      isLight
        ? { top: "#cbd5e1", left: "#94a3b8", right: "#64748b" }
        : { top: "#334155", left: "#1e293b", right: "#0f172a" },
      isLight ? "#0f2744" : "#475569",
      1.4
    );

    // Painter's algorithm sort: back-to-front by (x + y)
    const sortedTanks = [...(bp.tanks || [])].sort((a, b) => (a.x + a.y) - (b.x + b.y));
    const labels = [];

    sortedTanks.forEach((tk) => {
      const tint = tankTintHex(tk);
      const waterZ = D - (tk.parentId === "sludge_hold" ? 0.65 : 0.40);

      // Back outline of tank walls
      const b00 = proj(tk.x, tk.y, 0), b01 = proj(tk.x, tk.y, D);
      const b10 = proj(tk.x + tk.w, tk.y, 0), b11 = proj(tk.x + tk.w, tk.y, D);
      const b20 = proj(tk.x, tk.y + tk.h, 0), b21 = proj(tk.x, tk.y + tk.h, D);
      ctx.save();
      ctx.strokeStyle = isLight ? "rgba(15,39,68,0.28)" : "rgba(125,211,252,0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(b00.x, b00.y); ctx.lineTo(b01.x, b01.y);
      ctx.moveTo(b01.x, b01.y); ctx.lineTo(b11.x, b11.y);
      ctx.moveTo(b01.x, b01.y); ctx.lineTo(b21.x, b21.y);
      ctx.stroke();
      ctx.restore();

      // Water volume prism inside tank
      drawPrism(
        tk.x + 0.14, tk.y + 0.14, Math.max(0.3, tk.w - 0.28), Math.max(0.3, tk.h - 0.28),
        tk.hopper ? 0.65 : 0.08, waterZ,
        {
          top: hexToRgba(tint, isLight ? 0.56 : 0.48),
          left: hexToRgba(tint, isLight ? 0.72 : 0.62),
          right: hexToRgba(tint, isLight ? 0.84 : 0.74),
        },
        hexToRgba(tint, 0.9),
        1.1
      );

      // Hopper lines if clarifier/sludge
      if (tk.hopper) {
        const apex = proj(tk.x + tk.w * 0.5, tk.y + tk.h * 0.5, 0.05);
        const h1 = proj(tk.x + 0.2, tk.y + tk.h - 0.2, 0.75);
        const h2 = proj(tk.x + tk.w - 0.2, tk.y + tk.h - 0.2, 0.75);
        const h3 = proj(tk.x + tk.w - 0.2, tk.y + 0.2, 0.75);
        poly([apex, h1, h2], isLight ? "rgba(71,85,105,0.45)" : "rgba(148,163,184,0.35)", isLight ? "#334155" : "#94a3b8", 1);
        poly([apex, h2, h3], isLight ? "rgba(51,65,85,0.55)" : "rgba(100,116,139,0.45)", isLight ? "#334155" : "#94a3b8", 1);
      }

      // Translucent front concrete cutaway wall shell
      drawPrism(
        tk.x, tk.y, tk.w, tk.h, 0, D,
        isLight
          ? { top: "rgba(255,255,255,0.03)", left: "rgba(148,163,184,0.16)", right: "rgba(100,116,139,0.22)" }
          : { top: "rgba(255,255,255,0.03)", left: "rgba(125,211,252,0.10)", right: "rgba(56,189,248,0.15)" },
        isLight ? "#0f2744" : "#38bdf8",
        1.5
      );

      if (!/_t[12]$/.test(tk.id)) {
        const topC = proj(tk.x + tk.w * 0.5, tk.y + tk.h * 0.5, D + 0.35);
        labels.push({ x: topC.x, y: topC.y, code: tk.code, name: tk.name, tint });
      }
    });

    // Ghosted Above-Deck Control / Blower House
    if (bp.controlHouse) {
      const ch = bp.controlHouse;
      const p00 = proj(ch.x, ch.y, D), p10 = proj(ch.x + ch.w, ch.y, D);
      const p11 = proj(ch.x + ch.w, ch.y + ch.h, D), p01 = proj(ch.x, ch.y + ch.h, D);
      const r00 = proj(ch.x, ch.y, D + 2.6), r10 = proj(ch.x + ch.w, ch.y, D + 2.6);
      const r11 = proj(ch.x + ch.w, ch.y + ch.h, D + 2.6), r01 = proj(ch.x, ch.y + ch.h, D + 2.6);
      poly([r00, r10, r11, r01], isLight ? "rgba(15,39,68,0.12)" : "rgba(56,189,248,0.12)", isLight ? "#0f2744" : "#7dd3fc", 1.5, [6, 4]);
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = isLight ? "rgba(15,39,68,0.65)" : "rgba(125,211,252,0.65)";
      ctx.lineWidth = 1.2;
      [[p00, r00], [p10, r10], [p11, r11], [p01, r01]].forEach(([a, b]) => {
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      });
      ctx.restore();
      const rh = proj(ch.x + ch.w * 0.5, ch.y + ch.h * 0.5, D + 2.8);
      ctx.fillStyle = isLight ? "#0f2744" : "#e0f2fe";
      ctx.font = '800 13px Inter, "Be Vietnam Pro", Arial, sans-serif';
      ctx.textAlign = "center";
      ctx.fillText("BLOWER & MCC CONTROL HOUSE", rh.x, rh.y);
    }

    // Flow path arrow ribbon
    if (bp.flowPath && bp.flowPath.length >= 2) {
      ctx.save();
      ctx.strokeStyle = isLight ? "#0284c7" : "#38bdf8";
      ctx.lineWidth = 3.2;
      ctx.lineJoin = "round";
      ctx.beginPath();
      bp.flowPath.forEach((p, idx) => {
        const q = proj(p.x, p.y, D - 0.15);
        if (idx === 0) ctx.moveTo(q.x, q.y);
        else ctx.lineTo(q.x, q.y);
      });
      ctx.stroke();
      ctx.restore();
    }

    // Crisp Callout Pills for Tank Codes
    labels.forEach((lb) => {
      ctx.save();
      ctx.font = '800 13px "JetBrains Mono", Consolas, monospace';
      const tw = Math.max(54, ctx.measureText(lb.code).width + 18);
      const th = 22;
      ctx.beginPath();
      ctx.roundRect(lb.x - tw * 0.5, lb.y - th * 0.5, tw, th, 6);
      ctx.fillStyle = isLight ? "rgba(15, 39, 68, 0.90)" : "rgba(6, 17, 31, 0.90)";
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = lb.tint;
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(lb.code, lb.x, lb.y + 0.5);
      ctx.restore();
    });

    // Bottom architectural scale/dimension stamp
    ctx.fillStyle = isLight ? "#475569" : "#94a3b8";
    ctx.font = '700 13px "JetBrains Mono", Consolas, monospace';
    ctx.textAlign = "left";
    ctx.fillText(`3D ISOMETRIC CUTAWAY · FOOTPRINT ${L.toFixed(1)}m × ${B.toFixed(1)}m · DEPTH ${D.toFixed(1)}m`, 22, H - 18);

    return c.toDataURL("image/png");
  };

  /**
   * Studio Light WebGL 3D Snapshot for Print PDF (auto-falls back to Isometric 2.5D if WebGL/CDN unavailable)
   */
  WT3D.renderPrintSnapshot = async function (bp, opts) {
    const W = (opts && opts.width) || 1280;
    const H = (opts && opts.height) || 740;
    const isLight = opts && opts.isLight !== undefined ? opts.isLight : true;

    try {
      const { THREE } = await loadThree();
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        preserveDrawingBuffer: true,
        alpha: false,
      });
      renderer.setSize(W, H, false);
      renderer.setPixelRatio(1);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = isLight ? 1.1 : 1.15;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(isLight ? 0xf8fafc : 0x060f1d);

      // 3-point bright architectural lighting
      scene.add(new THREE.HemisphereLight(0xffffff, isLight ? 0xcbd5e1 : 0x0b1929, isLight ? 1.15 : 0.9));
      const key = new THREE.DirectionalLight(0xfffaf0, isLight ? 1.45 : 1.55);
      key.position.set(24, 38, 22);
      scene.add(key);
      const fill = new THREE.DirectionalLight(0x38bdf8, isLight ? 0.65 : 0.85);
      fill.position.set(-22, 18, -20);
      scene.add(fill);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);
      const built = populatePlantScene(THREE, rootGroup, bp, {
        isLight,
        xray: true,
        roofLifted: false,
        showSprites: false,
      });

      const span = Math.hypot(built.L, built.B);
      const camera = new THREE.PerspectiveCamera(33, W / H, 0.2, 260);
      camera.position.set(span * 0.59, span * 0.51, span * 0.68);
      camera.lookAt(0, -built.D * 0.22, 0);
      camera.updateMatrixWorld();

      renderer.render(scene, camera);

      // Composite crisp 2D vector tank badges + footer onto final print canvas
      const out = document.createElement("canvas");
      out.width = W;
      out.height = H;
      const octx = out.getContext("2d");
      octx.drawImage(canvas, 0, 0);

      // Project 3D tank label anchors -> 2D pixel coords with simple collision nudge
      const placed = [];
      built.tankCenters.forEach((tc) => {
        const v = tc.pos.clone().project(camera);
        let px = (v.x * 0.5 + 0.5) * W;
        let py = (-v.y * 0.5 + 0.5) * H;
        for (const p of placed) {
          if (Math.abs(px - p.x) < 62 && Math.abs(py - p.y) < 24) {
            py -= 26;
          }
        }
        placed.push({ x: px, y: py });
        octx.save();
        octx.font = '800 14px "JetBrains Mono", Consolas, monospace';
        const tw = Math.max(58, octx.measureText(tc.code).width + 18);
        const th = 24;
        // Drop leader dot
        octx.fillStyle = tc.tint;
        octx.beginPath();
        octx.arc(px, py + th * 0.5 + 7, 3.5, 0, Math.PI * 2);
        octx.fill();
        octx.beginPath();
        octx.roundRect(px - tw * 0.5, py - th * 0.5, tw, th, 6);
        octx.fillStyle = isLight ? "rgba(15, 39, 68, 0.92)" : "rgba(6, 17, 31, 0.90)";
        octx.fill();
        octx.lineWidth = 2;
        octx.strokeStyle = tc.tint;
        octx.stroke();
        octx.fillStyle = "#ffffff";
        octx.textAlign = "center";
        octx.textBaseline = "middle";
        octx.fillText(tc.code, px, py + 0.5);
        octx.restore();
      });

      // Clean drafting stamp
      octx.fillStyle = isLight ? "#334155" : "#94a3b8";
      octx.font = '700 13px "JetBrains Mono", Consolas, monospace';
      octx.textAlign = "left";
      octx.fillText(
        `3D CUTAWAY PERSPECTIVE · ${built.L.toFixed(1)}m × ${built.B.toFixed(1)}m · H = ${built.D.toFixed(1)}m`,
        18,
        H - 16
      );

      // Clean up GPU context cleanly
      renderer.dispose();
      return { dataUrl: out.toDataURL("image/png"), engine: "webgl" };
    } catch (_) {
      return { dataUrl: WT3D.renderIsometricSnapshot(bp, { width: W, height: H, isLight }), engine: "isometric" };
    }
  };

  /**
   * AutoCAD Light-Theme 2D Plan View (Left) + Cross-Section A-A (Right) for 1-Page Consultant BOD PDF
   * Side-by-side drafting layout eliminates horizontal whitespace and maximizes legibility on A4 landscape.
   */
  WT3D.renderLightCadSnapshot = function (bp, eng, state, opts) {
    const W = (opts && opts.width) || 1560;
    const H = (opts && opts.height) || 680;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d");

    // White CAD drafting sheet
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    // Subtle CAD drafting grid
    ctx.strokeStyle = "#f1f5f9";
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 36) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += 36) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    const L = (bp.dimensions && bp.dimensions.L) || 26;
    const B = (bp.dimensions && bp.dimensions.B) || 14;
    const D = (bp.dimensions && bp.dimensions.depth) || 4.5;

    // Divider between Plan View (Left 55%) and Cross-Section A-A (Right 43%)
    const splitX = Math.round(W * 0.56);
    ctx.save();
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(splitX, 18);
    ctx.lineTo(splitX, H - 18);
    ctx.stroke();
    ctx.restore();

    // ── LEFT PANEL: PLAN VIEW ──
    const pPadL = 56;
    const pPadR = 28;
    const pTop = 64;
    const pMaxW = splitX - pPadL - pPadR;
    const pMaxH = H - pTop - 54;
    const sc = Math.min(pMaxW / L, pMaxH / B);
    const drawW = L * sc;
    const drawH = B * sc;
    const ox = pPadL + (pMaxW - drawW) * 0.5;
    const oy = pTop + (pMaxH - drawH) * 0.5;

    const px = (x) => ox + x * sc;
    const py = (y) => oy + y * sc;

    ctx.fillStyle = "#0f2744";
    ctx.font = '800 16px "JetBrains Mono", Consolas, monospace';
    ctx.textAlign = "left";
    ctx.fillText(bp.planTitle || "PLAN VIEW · PARAMETRIC CAD", 22, 28);

    // Structural Grid Axes (1..N & A..C)
    ctx.save();
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.2;
    ctx.setLineDash([6, 4]);
    (bp.axesX || []).forEach((ax) => {
      const x = px(ax.x);
      ctx.beginPath(); ctx.moveTo(x, oy - 16); ctx.lineTo(x, oy + drawH + 14); ctx.stroke();
      ctx.save();
      ctx.setLineDash([]);
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(x, oy - 24, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0f2744";
      ctx.font = '800 11px "JetBrains Mono", Consolas, monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(ax.label, x, oy - 23.5);
      ctx.restore();
    });
    (bp.axesY || []).forEach((ay) => {
      const y = py(ay.y);
      ctx.beginPath(); ctx.moveTo(ox - 16, y); ctx.lineTo(ox + drawW + 14, y); ctx.stroke();
      ctx.save();
      ctx.setLineDash([]);
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(ox - 26, y, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0f2744";
      ctx.font = '800 11px "JetBrains Mono", Consolas, monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(ay.label, ox - 26, y + 0.5);
      ctx.restore();
    });
    ctx.restore();

    // Outer Monolithic Concrete Slab Outline
    ctx.fillStyle = "#e2e8f0";
    ctx.strokeStyle = "#0f2744";
    ctx.lineWidth = 2.8;
    ctx.fillRect(ox, oy, drawW, drawH);
    ctx.strokeRect(ox, oy, drawW, drawH);

    // Tank Compartments
    (bp.tanks || []).forEach((tk) => {
      const x = px(tk.x), y = py(tk.y), w = tk.w * sc, h = tk.h * sc;
      const tint = tankTintHex(tk);

      ctx.fillStyle = hexToRgba(tint, 0.24);
      ctx.fillRect(x, y, w, h);

      ctx.strokeStyle = "#0f2744";
      ctx.lineWidth = 2.1;
      ctx.strokeRect(x, y, w, h);

      if (tk.hopper) {
        ctx.save();
        ctx.strokeStyle = "rgba(15,39,68,0.34)";
        ctx.lineWidth = 1.1;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(x + 3, y + 3); ctx.lineTo(x + w - 3, y + h - 3);
        ctx.moveTo(x + w - 3, y + 3); ctx.lineTo(x + 3, y + h - 3);
        ctx.stroke();
        ctx.restore();
      }

      if (Array.isArray(tk.baffles)) {
        ctx.save();
        ctx.strokeStyle = "#0f2744";
        ctx.lineWidth = 2.2;
        tk.baffles.forEach((bf) => {
          ctx.beginPath();
          ctx.moveTo(px(bf.x1), py(bf.y1));
          ctx.lineTo(px(bf.x2), py(bf.y2));
          ctx.stroke();
        });
        ctx.restore();
      }

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#0f2744";
      ctx.font = w < 68 ? '800 12px "JetBrains Mono", Consolas, monospace' : '800 14.5px "JetBrains Mono", Consolas, monospace';
      ctx.fillText(tk.code, x + w * 0.5, y + h * 0.42);
      if (w >= 70 && h >= 48) {
        ctx.fillStyle = "#334155";
        ctx.font = '700 11.5px Inter, "Be Vietnam Pro", Arial, sans-serif';
        const nm = String(tk.name || "").replace(/\s*\(.*?\)\s*/g, "").slice(0, 15);
        ctx.fillText(nm, x + w * 0.5, y + h * 0.62);
      }
    });

    if (bp.controlHouse) {
      const ch = bp.controlHouse;
      ctx.save();
      ctx.setLineDash([7, 4]);
      ctx.strokeStyle = "#b45309";
      ctx.lineWidth = 2;
      ctx.strokeRect(px(ch.x) + 2, py(ch.y) + 2, ch.w * sc - 4, ch.h * sc - 4);
      ctx.fillStyle = "#92400e";
      ctx.font = '800 11px "JetBrains Mono", Consolas, monospace';
      ctx.textAlign = "left";
      ctx.fillText("BLOWER & MCC HOUSE (ABOVE DECK)", px(ch.x) + 8, py(ch.y) + 16);
      ctx.restore();
    }

    if (bp.flowPath && bp.flowPath.length >= 2) {
      ctx.save();
      ctx.strokeStyle = "#0284c7";
      ctx.lineWidth = 3;
      ctx.lineJoin = "round";
      ctx.beginPath();
      bp.flowPath.forEach((p, i) => {
        if (i === 0) ctx.moveTo(px(p.x), py(p.y));
        else ctx.lineTo(px(p.x), py(p.y));
      });
      ctx.stroke();
      const pA = bp.flowPath[bp.flowPath.length - 2];
      const pB = bp.flowPath[bp.flowPath.length - 1];
      const ang = Math.atan2(py(pB.y) - py(pA.y), px(pB.x) - px(pA.x));
      ctx.fillStyle = "#0284c7";
      ctx.beginPath();
      ctx.moveTo(px(pB.x), py(pB.y));
      ctx.lineTo(px(pB.x) - 12 * Math.cos(ang - 0.45), py(pB.y) - 12 * Math.sin(ang - 0.45));
      ctx.lineTo(px(pB.x) - 12 * Math.cos(ang + 0.45), py(pB.y) - 12 * Math.sin(ang + 0.45));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    if (bp.sectionCutY) {
      const sy = py(bp.sectionCutY);
      ctx.save();
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 2;
      ctx.setLineDash([12, 5, 3, 5]);
      ctx.beginPath();
      ctx.moveTo(ox - 16, sy);
      ctx.lineTo(ox + drawW + 16, sy);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#dc2626";
      ctx.font = '900 14px "JetBrains Mono", Consolas, monospace';
      ctx.textAlign = "right";
      ctx.fillText("A", ox - 20, sy + 5);
      ctx.textAlign = "left";
      ctx.fillText("A", ox + drawW + 20, sy + 5);
      ctx.restore();
    }

    if (bp.inletPos) {
      ctx.fillStyle = "#b45309";
      ctx.font = '800 12px "JetBrains Mono", Consolas, monospace';
      ctx.textAlign = "right";
      ctx.fillText(bp.inletPos.label || "IN (RAW)", px(bp.inletPos.x) - 4, py(bp.inletPos.y) - 14);
    }
    if (bp.outletPos) {
      ctx.fillStyle = "#047857";
      ctx.font = '800 12px "JetBrains Mono", Consolas, monospace';
      ctx.textAlign = "center";
      ctx.fillText(bp.outletPos.label || "EFFLUENT OUT", px(bp.outletPos.x), py(bp.outletPos.y) + 22);
    }

    // Overall dimension line under Plan View
    ctx.save();
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 1.4;
    const dimY = oy + drawH + 34;
    ctx.beginPath(); ctx.moveTo(ox, dimY); ctx.lineTo(ox + drawW, dimY); ctx.stroke();
    ctx.fillStyle = "#0f2744";
    ctx.font = '800 12.5px "JetBrains Mono", Consolas, monospace';
    ctx.textAlign = "center";
    ctx.fillText(`L = ${L.toFixed(1)} m  ×  B = ${B.toFixed(1)} m  (H = ${D.toFixed(1)} m)`, ox + drawW * 0.5, dimY - 6);
    ctx.restore();

    // ── RIGHT PANEL: CROSS-SECTION A–A ──
    const sLeft = splitX + 76;
    const sRight = W - 26;
    const sDrawW = sRight - sLeft;
    const sScX = sDrawW / L;
    const sx = (x) => sLeft + x * sScX;

    ctx.fillStyle = "#0f2744";
    ctx.font = '800 16px "JetBrains Mono", Consolas, monospace';
    ctx.textAlign = "left";
    ctx.fillText("CROSS-SECTION A–A · ELEVATION", splitX + 22, 28);

    const sp = bp.sectionProfile || {};
    const bh = sp.buildingSpan ? 84 : 0;
    const tankDrawH = Math.min(235, Math.max(150, Math.round(D * sScX * 1.48)));
    const totalSecH = bh + tankDrawH + 22;
    const secStartY = Math.max(66, Math.round((H - totalSecH) * 0.5) + 12);
    const groundY = secStartY + bh;
    const slabTopY = groundY + tankDrawH;

    // Ground grade line
    ctx.save();
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 1.6;
    ctx.setLineDash([8, 4]);
    ctx.beginPath();
    ctx.moveTo(sLeft - 14, groundY);
    ctx.lineTo(sRight + 10, groundY);
    ctx.stroke();
    ctx.restore();

    // Above-deck Blower House elevation
    if (sp.buildingSpan) {
      const bx1 = sx(sp.buildingSpan.x1);
      const bx2 = sx(sp.buildingSpan.x2);
      ctx.fillStyle = "#f8fafc";
      ctx.strokeStyle = "#0f2744";
      ctx.lineWidth = 2.2;
      ctx.fillRect(bx1, groundY - bh, bx2 - bx1, bh);
      ctx.strokeRect(bx1, groundY - bh, bx2 - bx1, bh);
      ctx.fillStyle = "#0f2744";
      ctx.fillRect(bx1 - 8, groundY - bh - 9, (bx2 - bx1) + 16, 9);
      ctx.fillStyle = "#0f2744";
      ctx.font = '800 12px "JetBrains Mono", Consolas, monospace';
      ctx.textAlign = "center";
      ctx.fillText("BLOWER & MCC HOUSE", (bx1 + bx2) * 0.5, groundY - bh * 0.54);
      ctx.fillStyle = "#475569";
      ctx.font = '700 11px "JetBrains Mono", Consolas, monospace';
      ctx.fillText(`${eng ? eng.airNm3h : ""} Nm³/h · N+1`, (bx1 + bx2) * 0.5, groundY - bh * 0.28);
    }

    // Concrete Foundation Slab
    ctx.fillStyle = "#cbd5e1";
    ctx.strokeStyle = "#0f2744";
    ctx.lineWidth = 2.4;
    ctx.fillRect(sLeft - 8, slabTopY, sDrawW + 16, 22);
    ctx.strokeRect(sLeft - 8, slabTopY, sDrawW + 16, 22);

    // Section Cells
    (sp.cells || []).forEach((cell) => {
      const x = sx(cell.x);
      const w = cell.w * sScX;
      const wlFrac = Math.max(0.08, Math.min(0.45, cell.waterLevel || 0.25));
      const waterY = groundY + tankDrawH * wlFrac;

      let fillCol = "rgba(14, 165, 233, 0.24)";
      if (cell.type === "septic") fillCol = "rgba(217, 119, 6, 0.24)";
      else if (cell.type === "hopper_sludge") fillCol = "rgba(146, 64, 14, 0.30)";
      else if (cell.type === "clean") fillCol = "rgba(16, 185, 129, 0.24)";
      ctx.fillStyle = fillCol;
      ctx.fillRect(x, waterY, w, slabTopY - waterY);

      ctx.strokeStyle = "#0284c7";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 2, waterY);
      ctx.lineTo(x + w - 2, waterY);
      ctx.stroke();

      if (cell.type === "hopper_clarifier" || cell.type === "hopper_sludge") {
        const hh = Math.min(54, tankDrawH * 0.22);
        ctx.fillStyle = "#cbd5e1";
        ctx.strokeStyle = "#0f2744";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x, slabTopY); ctx.lineTo(x, slabTopY - hh); ctx.lineTo(x + w * 0.34, slabTopY); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x + w, slabTopY); ctx.lineTo(x + w, slabTopY - hh); ctx.lineTo(x + w * 0.66, slabTopY); ctx.closePath();
        ctx.fill(); ctx.stroke();
      }

      ctx.strokeStyle = "#0f2744";
      ctx.lineWidth = 2.4;
      ctx.strokeRect(x, groundY, w, tankDrawH);

      ctx.fillStyle = "#0f2744";
      ctx.font = w < 64 ? '800 11.5px "JetBrains Mono", Consolas, monospace' : '800 13.5px "JetBrains Mono", Consolas, monospace';
      ctx.textAlign = "center";
      ctx.fillText(cell.code, x + w * 0.5, waterY + (slabTopY - waterY) * 0.42);
      if (w >= 68) {
        ctx.fillStyle = "#334155";
        ctx.font = '700 11px Inter, "Be Vietnam Pro", Arial, sans-serif';
        ctx.fillText(String(cell.label || "").slice(0, 14), x + w * 0.5, waterY + (slabTopY - waterY) * 0.58);
      }
    });

    // Elevation Benchmarks
    const ev = sp.elevLabels || { top: "+0.30", mid: "-3.00", bot: `-${D.toFixed(2)}` };
    ctx.fillStyle = "#0f2744";
    ctx.font = '800 12.5px "JetBrains Mono", Consolas, monospace';
    ctx.textAlign = "right";
    ctx.fillText(`${ev.top} m`, sLeft - 12, groundY + 4);
    ctx.fillText(`${ev.mid} m`, sLeft - 12, groundY + tankDrawH * 0.60);
    ctx.fillText(`${ev.bot} m`, sLeft - 12, slabTopY + 4);

    ctx.fillStyle = "#475569";
    ctx.font = '700 12px "JetBrains Mono", Consolas, monospace';
    ctx.textAlign = "center";
    ctx.fillText(
      `${state && state.underground ? "MONOLITHIC ACI 350.4R" : "ABOVE-GROUND RC"} · 30° CONCRETE HOPPERS`,
      sLeft + sDrawW * 0.5,
      slabTopY + 46
    );

    return c.toDataURL("image/png");
  };

  /**
   * Mount Interactive 3D Orbit Cutaway inside `container` (with instant fallback if WebGL unavailable)
   */
  WT3D.mountInteractive = function (container, initialBp, opts) {
    let disposed = false;
    let currentBp = initialBp;
    let xray = true;
    let roofLifted = false;
    let isLight = Boolean(opts && opts.isLight);
    let bgHex = (opts && opts.bgHex) || (isLight ? "#f4f7fb" : "#060e1a");

    let THREE = null;
    let renderer = null;
    let scene = null;
    let camera = null;
    let controls = null;
    let rootGroup = null;
    let built = null;
    let rafId = 0;
    let fallbackCanvas = null;

    container.innerHTML = "";
    const statusEl = document.createElement("div");
    statusEl.style.cssText =
      "position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 13px Inter,sans-serif;color:#94a3b8;pointer-events:none;";
    statusEl.textContent = "Loading Interactive 3D Cutaway…";
    container.appendChild(statusEl);

    function renderFallback() {
      if (disposed) return;
      statusEl.remove();
      if (!fallbackCanvas) {
        fallbackCanvas = document.createElement("img");
        fallbackCanvas.style.cssText = "width:100%;height:100%;object-fit:contain;display:block;";
        container.appendChild(fallbackCanvas);
      }
      fallbackCanvas.src = WT3D.renderIsometricSnapshot(currentBp, {
        width: Math.max(960, container.clientWidth || 1000),
        height: Math.max(540, container.clientHeight || 560),
        isLight,
      });
    }

    function rebuildPlant(resetCam) {
      if (!THREE || !rootGroup || !currentBp) {
        if (fallbackCanvas) renderFallback();
        return;
      }
      while (rootGroup.children.length > 0) {
        const ch = rootGroup.children[0];
        rootGroup.remove(ch);
      }
      built = populatePlantScene(THREE, rootGroup, currentBp, {
        isLight,
        xray,
        roofLifted,
        showSprites: true,
      });
      if (resetCam && camera && controls) {
        const span = Math.hypot(built.L, built.B);
        camera.position.set(span * 0.68, span * 0.58, span * 0.78);
        controls.target.set(0, -built.D * 0.25, 0);
        controls.update();
      }
    }

    function syncSize() {
      if (!renderer || !camera || disposed) return;
      const w = Math.max(320, container.clientWidth);
      const h = Math.max(240, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncSize) : null;
    if (ro) ro.observe(container);

    loadThree()
      .then((mod) => {
        if (disposed) return;
        THREE = mod.THREE;
        const OrbitControls = mod.OrbitControls;
        statusEl.remove();

        scene = new THREE.Scene();
        scene.background = new THREE.Color(hexToInt(bgHex, isLight ? 0xf4f7fb : 0x060e1a));

        const w = Math.max(320, container.clientWidth);
        const h = Math.max(240, container.clientHeight);
        camera = new THREE.PerspectiveCamera(40, w / h, 0.2, 260);

        renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.12;
        renderer.domElement.style.cssText = "width:100%;height:100%;display:block;outline:none;";
        container.appendChild(renderer.domElement);

        controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.07;
        controls.maxPolarAngle = Math.PI * 0.49;
        controls.minDistance = 6;
        controls.maxDistance = 120;

        scene.add(new THREE.HemisphereLight(0xffffff, isLight ? 0xcbd5e1 : 0x0b1929, 1.05));
        const keyLight = new THREE.DirectionalLight(0xfff4e6, 1.45);
        keyLight.position.set(24, 38, 22);
        scene.add(keyLight);
        const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.78);
        rimLight.position.set(-22, 16, -18);
        scene.add(rimLight);

        rootGroup = new THREE.Group();
        scene.add(rootGroup);
        rebuildPlant(true);

        let lastT = performance.now();
        function animate(now) {
          if (disposed) return;
          rafId = requestAnimationFrame(animate);
          const dt = Math.min(0.05, (now - lastT) / 1000);
          lastT = now;

          if (built) {
            for (const b of built.bubbles) {
              b.position.y += b.userData.speed * dt;
              if (b.position.y > b.userData.y1) b.position.y = b.userData.y0;
            }
            for (const m of built.mediaGroups) {
              m.rotation.x += dt * 0.5;
              m.rotation.y += dt * 0.7;
            }
            if (built.roofGroup) {
              const tgtY = roofLifted ? 3.5 : 0;
              built.roofGroup.position.y += (tgtY - built.roofGroup.position.y) * Math.min(1, dt * 7);
            }
          }
          controls.update();
          renderer.render(scene, camera);
        }
        rafId = requestAnimationFrame(animate);
      })
      .catch(() => {
        renderFallback();
      });

    return {
      updateBlueprint(newBp, resetCam) {
        currentBp = newBp;
        rebuildPlant(Boolean(resetCam));
      },
      setXray(val) {
        xray = Boolean(val);
        rebuildPlant(false);
      },
      setRoofLifted(val) {
        roofLifted = Boolean(val);
        if (fallbackCanvas) renderFallback();
      },
      setTheme(newBg, newIsLight) {
        bgHex = newBg || bgHex;
        isLight = Boolean(newIsLight);
        if (scene && THREE) {
          try {
            scene.background.set(bgHex);
          } catch (_) {}
          rebuildPlant(false);
        } else if (fallbackCanvas) {
          renderFallback();
        }
      },
      resetCamera() {
        if (!built || !camera || !controls) return;
        const span = Math.hypot(built.L, built.B);
        camera.position.set(span * 0.68, span * 0.58, span * 0.78);
        controls.target.set(0, -built.D * 0.25, 0);
        controls.update();
      },
      capturePng() {
        if (renderer) return renderer.domElement.toDataURL("image/png");
        return WT3D.renderIsometricSnapshot(currentBp, { width: 1280, height: 740, isLight });
      },
      dispose() {
        disposed = true;
        if (rafId) cancelAnimationFrame(rafId);
        if (ro) ro.disconnect();
        if (controls) controls.dispose();
        if (renderer) renderer.dispose();
        container.innerHTML = "";
      },
    };
  };
})(window);

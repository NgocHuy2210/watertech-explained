/**
 * WaterTech Explained — Engine v3 Core: Modular Monolithic Plant Blueprint Renderer
 * Renders Plan View (CAD + 60fps flow), Cross-Section A-A (4.5m depth + 30° hoppers + above-deck house),
 * and Synchronized Split View directly from a declarative Blueprint object.
 */
(function (global) {
  const WT = (global.WaterTechEngine = global.WaterTechEngine || {});

  function lerpColor(a, b, t) {
    const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;
    const r = Math.round(ar + (br - ar) * t);
    const g = Math.round(ag + (bg - ag) * t);
    const bl = Math.round(ab + (bb - ab) * t);
    return `rgb(${r},${g},${bl})`;
  }

  function clarityColor(c) {
    if (c < 0.35) return lerpColor(0x9a5b25, 0xf59e0b, c / 0.35);
    if (c < 0.70) return lerpColor(0xf59e0b, 0x10b981, (c - 0.35) / 0.35);
    return lerpColor(0x10b981, 0x38bdf8, (c - 0.70) / 0.30);
  }

  class BlueprintRenderer {
    constructor(blueprint, canvas) {
      this.bp = blueprint;
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.w = 1200;
      this.h = 560;
      this.camera = new WT.Camera2D(this.w, this.h);

      this.viewMode = "split"; // 'plan' | 'section' | 'split'
      this.selectedTankId = null;
      this.hoveredTankId = null;
      this.flowMult = 1.0; // 1.0 = Normal (20 m³/h), 2.0 = Peak Surge (40 m³/h)
      this.layers = {
        flow: true,
        air: true,
        sludge: true,
        dims: true,
        house: true,
      };

      this.tick = 0;
      this.seed = 20261128;

      this._precomputePaths();
      this._seedParticles();
    }

    rand() {
      this.seed |= 0;
      this.seed = (this.seed + 0x6D2B79F5) | 0;
      let t = Math.imul(this.seed ^ (this.seed >>> 15), 1 | this.seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }

    _precomputePaths() {
      const pts = this.bp.flowPath;
      this.flowSegs = [];
      let total = 0;
      for (let i = 0; i < pts.length - 1; i++) {
        const dx = pts[i + 1].x - pts[i].x;
        const dy = pts[i + 1].y - pts[i].y;
        const len = Math.hypot(dx, dy);
        this.flowSegs.push({ a: pts[i], b: pts[i + 1], start: total, len });
        total += len;
      }
      this.flowTotalLen = total;
    }

    _samplePolyline(pts, tNorm) {
      if (!pts || !pts.length) return null;
      if (pts.length === 1) return pts[0];
      let total = 0;
      const lens = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const l = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
        lens.push(l);
        total += l;
      }
      let target = ((tNorm % 1) + 1) % 1 * total;
      for (let i = 0; i < lens.length; i++) {
        if (target <= lens[i] || i === lens.length - 1) {
          const f = lens[i] > 0 ? target / lens[i] : 0;
          return {
            x: pts[i].x + (pts[i + 1].x - pts[i].x) * f,
            y: pts[i].y + (pts[i + 1].y - pts[i].y) * f,
          };
        }
        target -= lens[i];
      }
      return pts[0];
    }

    _sampleFlow(tNorm) {
      if (!this.flowSegs || !this.flowSegs.length) return (this.bp.flowPath && this.bp.flowPath[0]) || null;
      const dist = ((tNorm % 1) + 1) % 1 * this.flowTotalLen;
      for (const s of this.flowSegs) {
        if (dist <= s.start + s.len) {
          const f = s.len > 0 ? (dist - s.start) / s.len : 0;
          return {
            x: s.a.x + (s.b.x - s.a.x) * f,
            y: s.a.y + (s.b.y - s.a.y) * f,
            clarity: s.a.clarity + (s.b.clarity - s.a.clarity) * f,
          };
        }
      }
      return this.bp.flowPath[0];
    }

    _seedParticles() {
      this.flowParticles = [];
      for (let i = 0; i < 110; i++) {
        this.flowParticles.push({
          t: i / 110,
          jitterX: (this.rand() - 0.5) * 0.65,
          jitterY: (this.rand() - 0.5) * 0.65,
          r: 2.3 + this.rand() * 1.8,
        });
      }

      // Tumbling MBBR plastic carriers inside MBBR tanks (Plan View)
      this.mbbrCarriers = [];
      for (const tk of this.bp.tanks) {
        if (tk.zone === "mbbr" || tk.zone === "mbbr_backup") {
          const count = tk.zone === "mbbr_backup" ? 18 : 26;
          for (let i = 0; i < count; i++) {
            this.mbbrCarriers.push({
              tk,
              x: tk.x + 0.4 + this.rand() * (tk.w - 0.8),
              y: tk.y + 0.4 + this.rand() * (tk.h - 0.8),
              vx: (this.rand() - 0.5) * 0.04,
              vy: (this.rand() - 0.5) * 0.04,
              phase: this.rand() * 6.28,
            });
          }
        }
      }

      // Cross-Section settling flocs & bubbles
      this.secFlocs = [];
      const clarCell = (this.bp.sectionProfile?.cells || []).find((c) => c.type === "hopper_clarifier");
      const sludgeCell = (this.bp.sectionProfile?.cells || []).find((c) => c.type === "hopper_sludge");
      for (let i = 0; i < 38; i++) {
        const target = i < 24 ? (clarCell || sludgeCell) : (sludgeCell || clarCell);
        if (!target) break;
        this.secFlocs.push({
          u: 0.1 + this.rand() * 0.8,
          v: 0.15 + this.rand() * 0.78,
          vy: 0.05 + this.rand() * 0.08,
          cell: target.id,
          isClar: target.type === "hopper_clarifier",
        });
      }
      this.secBubbles = [];
      for (let i = 0; i < 42; i++) {
        this.secBubbles.push({
          u: 0.08 + this.rand() * 0.84,
          v: this.rand(),
          vy: 0.25 + this.rand() * 0.35,
          r: 1.8 + this.rand() * 1.8,
        });
      }
      this.secHoleDots = [];
      for (let i = 0; i < 16; i++) {
        this.secHoleDots.push({ t: i / 16 });
      }
      this.rasDots = [];
      for (let i = 0; i < 12; i++) {
        this.rasDots.push({ t: i / 12 });
      }
    }

    resize(captureMode = false) {
      const nativeDpr = Math.min(global.devicePixelRatio || 1, 3);
      const useVec = Boolean(this.canvas && typeof this.canvas.__wtSetVectorTransform === "function");
      const dpr = captureMode ? 1 : (useVec ? nativeDpr : Math.min(global.__WT_ZOOM_DPR__ || nativeDpr, 6));
      const rect = this.canvas.parentElement.getBoundingClientRect();
      this.w = Math.max(320, Math.round(rect.width));
      this.h = Math.max(240, Math.round(rect.height));
      const nw = Math.round(this.w * dpr);
      const nh = Math.round(this.h * dpr);
      if (this.canvas.width !== nw || this.canvas.height !== nh) {
        this.canvas.width = nw;
        this.canvas.height = nh;
      }
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this._dpr = dpr;
      if (this.selectedTankId && this.camera.tz > 1.1) {
        this.camera.resize(this.w, this.h, false);
        const center = this.getTankWorldCenter(this.selectedTankId);
        this.camera.setTarget(center.x, center.y, this.camera.tz, 4.0, true);
      } else {
        this.camera.resize(this.w, this.h, true);
      }
    }

    getRegions() {
      const compact = this.w < 540;
      const pad = compact ? 10 : 28;
      if (this.viewMode === "plan") {
        return {
          plan: { x: pad, y: pad + (compact ? 10 : 12), w: this.w - pad * 2, h: this.h - pad * 2 - (compact ? 12 : 14) },
          section: null,
        };
      }
      if (this.viewMode === "section") {
        return {
          plan: null,
          section: { x: pad, y: pad + (compact ? 10 : 12), w: this.w - pad * 2, h: this.h - pad * 2 - (compact ? 12 : 14) },
        };
      }
      const gap = compact ? 12 : 18;
      const planFrac = compact ? 0.63 : 0.56;
      const planH = Math.round((this.h - pad * 2 - gap) * planFrac);
      const secY = pad + (compact ? 8 : 10) + planH + gap;
      const secH = Math.max(48, this.h - secY - pad + 4);
      return {
        plan: { x: pad, y: pad + (compact ? 8 : 8), w: this.w - pad * 2, h: planH },
        section: { x: pad, y: secY, w: this.w - pad * 2, h: secH },
      };
    }

    getPlanTransform(reg) {
      const compact = this.w < 540;
      const marginX = compact ? 22 : 52;
      const marginY = compact ? 17 : 34;
      const sx = (reg.w - marginX * 2) / this.bp.dimensions.L;
      const sy = (reg.h - marginY * 2) / this.bp.dimensions.B;
      const scale = Math.min(sx, sy);
      const drawW = this.bp.dimensions.L * scale;
      const drawH = this.bp.dimensions.B * scale;
      const ox = reg.x + (reg.w - drawW) * 0.5;
      const oy = reg.y + (reg.h - drawH) * 0.5 + (compact ? 3 : 4);
      return { ox, oy, scale, drawW, drawH };
    }

    getSectionTransform(reg) {
      const compact = this.w < 540;
      const marginX = compact ? 34 : 56;
      const marginTop = compact ? 14 : 24;
      const marginBot = compact ? 10 : 28;
      const totalH = this.bp.sectionProfile.deckHeightAbove + this.bp.dimensions.depth + 0.8;
      const sx = (reg.w - marginX * 2) / this.bp.dimensions.L;
      const sy = (reg.h - marginTop - marginBot) / totalH;
      const scale = Math.min(sx, sy);
      const drawW = this.bp.dimensions.L * scale;
      const drawH = totalH * scale;
      const ox = reg.x + (reg.w - drawW) * 0.5 + (compact ? 8 : 0);
      const deckY = reg.y + marginTop + this.bp.sectionProfile.deckHeightAbove * scale;
      return { ox, deckY, scale, drawW, drawH };
    }

    getTankWorldCenter(tankId) {
      const reg = this.getRegions();
      const tk = this.bp.tanks.find((t) => t.id === tankId);
      if (!tk) return { x: this.w * 0.5, y: this.h * 0.5 };
      if (reg.plan) {
        const pt = this.getPlanTransform(reg.plan);
        return {
          x: pt.ox + (tk.x + tk.w * 0.5) * pt.scale,
          y: pt.oy + (tk.y + tk.h * 0.5) * pt.scale,
        };
      }
      if (reg.section) {
        const st = this.getSectionTransform(reg.section);
        const cell = this.bp.sectionProfile.cells.find((c) => c.id === tankId);
        if (cell) {
          return {
            x: st.ox + (cell.x + cell.w * 0.5) * st.scale,
            y: st.deckY + this.bp.dimensions.depth * 0.5 * st.scale,
          };
        }
      }
      return { x: this.w * 0.5, y: this.h * 0.5 };
    }

    focusTank(tankId, zoom = 2.15, showCallout = true) {
      this.selectedTankId = tankId;
      const tk = this.bp.tanks.find((t) => t.id === tankId);
      if (!tk) {
        this.camera.reset();
        this.camera.setCallout(null);
        return null;
      }
      const c = this.getTankWorldCenter(tankId);
      this.camera.setTarget(c.x, c.y, zoom, 3.6);
      if (showCallout) {
        this.camera.setCallout({
          wx: c.x,
          wy: c.y,
          title: `${tk.code} · ${tk.name.toUpperCase()}`,
          detail: `HRT ${tk.hrt} · Depth ${tk.depth}`,
          color: tk.stroke,
          radius: 32,
        });
      }
      return tk;
    }

    hitTest(screenX, screenY) {
      const vz = this.canvas && this.canvas.__wtVectorTransform;
      if (vz && vz.scale > 1.001) {
        screenX = (screenX - vz.tx) / vz.scale;
        screenY = (screenY - vz.ty) / vz.scale;
      }
      const world = this.camera.screenToWorld(screenX, screenY);
      const reg = this.getRegions();
      if (reg.plan) {
        const pt = this.getPlanTransform(reg.plan);
        const mx = (world.x - pt.ox) / pt.scale;
        const my = (world.y - pt.oy) / pt.scale;
        for (const tk of this.bp.tanks) {
          if (mx >= tk.x && mx <= tk.x + tk.w && my >= tk.y && my <= tk.y + tk.h) {
            return tk;
          }
        }
      }
      if (reg.section) {
        const st = this.getSectionTransform(reg.section);
        const mx = (world.x - st.ox) / st.scale;
        const my = (world.y - st.deckY) / st.scale;
        if (my >= 0 && my <= this.bp.dimensions.depth) {
          for (const cell of this.bp.sectionProfile.cells) {
            if (mx >= cell.x && mx <= cell.x + cell.w) {
              return this.bp.tanks.find((t) => t.id === cell.id) || null;
            }
          }
        }
      }
      return null;
    }

    step(dt) {
      const k = dt * 60;
      this.tick += k;
      this.camera.step(dt);

      const speed = 0.018 * this.flowMult * dt;
      for (const p of this.flowParticles) {
        p.t = (p.t + speed) % 1;
      }
      for (const d of this.rasDots) {
        d.t = (d.t + 0.14 * this.flowMult * dt) % 1;
      }
      for (const d of this.secHoleDots) {
        d.t = (d.t + 0.16 * this.flowMult * dt) % 1;
      }

      // MBBR carriers tumble gently
      for (const c of this.mbbrCarriers) {
        c.vx += (this.rand() - 0.5) * 0.012 * k;
        c.vy += (this.rand() - 0.5) * 0.012 * k;
        c.vx *= 0.94;
        c.vy *= 0.94;
        c.x += c.vx * k;
        c.y += c.vy * k;
        if (c.x < c.tk.x + 0.35) { c.x = c.tk.x + 0.35; c.vx *= -1; }
        if (c.x > c.tk.x + c.tk.w - 0.35) { c.x = c.tk.x + c.tk.w - 0.35; c.vx *= -1; }
        if (c.y < c.tk.y + 0.35) { c.y = c.tk.y + 0.35; c.vy *= -1; }
        if (c.y > c.tk.y + c.tk.h - 0.35) { c.y = c.tk.y + c.tk.h - 0.35; c.vy *= -1; }
      }

      // Section settling flocs slide down 30° hopper cone
      for (const f of this.secFlocs) {
        f.v += f.vy * dt;
        // Pull horizontally toward center pit (u=0.5) once in lower hopper cone
        if (f.v > 0.58) {
          f.u += (0.5 - f.u) * 1.4 * dt;
        }
        if (f.v > 0.94) {
          f.v = 0.16 + this.rand() * 0.12;
          f.u = 0.12 + this.rand() * 0.76;
        }
      }
      for (const b of this.secBubbles) {
        b.v -= b.vy * dt;
        if (b.v < 0.08) {
          b.v = 0.92;
          b.u = 0.08 + this.rand() * 0.84;
        }
      }
    }

    draw() {
      const ctx = this.ctx;
      const dpr = this._dpr || Math.min(global.devicePixelRatio || 1, 3);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#050d17";
      ctx.fillRect(0, 0, this.w, this.h);

      ctx.save();
      const vz = this.canvas && this.canvas.__wtVectorTransform;
      if (vz && vz.scale > 1.001) {
        ctx.translate(vz.tx, vz.ty);
        ctx.scale(vz.scale, vz.scale);
      }
      this.camera.applyTransform(ctx);

      // Subtle CAD blueprint grid
      const effGridZ = (this.camera.zoom || 1) * ((vz && vz.scale) || 1);
      ctx.strokeStyle = "rgba(148, 163, 184, 0.06)";
      ctx.lineWidth = 1 / effGridZ;
      for (let gx = 0; gx < this.w; gx += 32) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, this.h); ctx.stroke();
      }
      for (let gy = 0; gy < this.h; gy += 32) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(this.w, gy); ctx.stroke();
      }

      const reg = this.getRegions();
      if (reg.plan) this._drawPlanView(reg.plan);
      if (reg.section) this._drawSectionView(reg.section);

      ctx.restore();
      this.camera.drawOverlay(ctx, this.tick);
    }

    _drawPlanView(reg) {
      const ctx = this.ctx;
      const pt = this.getPlanTransform(reg);
      const px = (mx) => pt.ox + mx * pt.scale;
      const py = (my) => pt.oy + my * pt.scale;
      const effZoom = Math.max(1, (this.camera.zoom || 1) * (global.__WT_ZOOM_SCALE__ || 1));
      const zComp = 1 / Math.pow(effZoom, 0.72);
      const lineComp = 1 / Math.pow(effZoom, 0.72);
      const lblComp = 1 / Math.pow(effZoom, 0.72);

      // Region Frame & Title
      ctx.fillStyle = "#38bdf8";
      ctx.font = `800 ${Math.max(4.2, Math.min(11.5, reg.w * 0.024) * lblComp).toFixed(2)}px "Inter", sans-serif`;
      ctx.fillText(
        this.bp.planTitle || `PLAN VIEW · MONOLITHIC CONCRETE BLOCK (${this.bp.dimensions.L}m × ${this.bp.dimensions.B}m · DEPTH ${this.bp.dimensions.depth}m)`,
        reg.x + 2,
        reg.y - 4,
        Math.max(80, reg.w - 6)
      );

      // CAD Structural Grid Axes (auto-clamped bubble radius so (1)(2)(3)(4)(5) NEVER collide on mobile!)
      if (this.layers.dims) {
        ctx.save();
        ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
        ctx.lineWidth = Math.max(0.35, 0.95 * lineComp);
        const dash = Math.max(1.5, 4.5 * lineComp);
        ctx.setLineDash([dash, dash]);
        let minGap = 24;
        for (let i = 1; i < (this.bp.axesX || []).length; i++) {
          const g = Math.abs(px(this.bp.axesX[i].x) - px(this.bp.axesX[i - 1].x));
          if (g > 1 && g < minGap) minGap = g;
        }
        for (let i = 1; i < (this.bp.axesY || []).length; i++) {
          const g = Math.abs(py(this.bp.axesY[i].y) - py(this.bp.axesY[i - 1].y));
          if (g > 1 && g < minGap) minGap = g;
        }
        const axisR = Math.max(2.6, Math.min(8.2 * lblComp, minGap * 0.40));
        const axisFont = Math.max(2.8, axisR * 1.15);
        const axisOff = Math.max(axisR + 5, 16 * lblComp);
        const tickExt = Math.max(4, 10 * lblComp);
        for (const ax of this.bp.axesX) {
          const x = px(ax.x);
          ctx.beginPath(); ctx.moveTo(x, pt.oy - tickExt); ctx.lineTo(x, pt.oy + pt.drawH + tickExt); ctx.stroke();
          ctx.setLineDash([]);
          ctx.beginPath(); ctx.arc(x, pt.oy - axisOff, axisR, 0, Math.PI * 2);
          ctx.fillStyle = "#0a1829"; ctx.fill();
          ctx.strokeStyle = "#64748b"; ctx.stroke();
          ctx.fillStyle = "#cbd5e1"; ctx.font = `700 ${axisFont.toFixed(2)}px monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(ax.label, x, pt.oy - axisOff);
          ctx.setLineDash([dash, dash]);
          ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
        }
        for (const ay of this.bp.axesY) {
          const y = py(ay.y);
          ctx.beginPath(); ctx.moveTo(pt.ox - tickExt, y); ctx.lineTo(pt.ox + pt.drawW + tickExt, y); ctx.stroke();
          ctx.setLineDash([]);
          ctx.beginPath(); ctx.arc(pt.ox - axisOff, y, axisR, 0, Math.PI * 2);
          ctx.fillStyle = "#0a1829"; ctx.fill();
          ctx.strokeStyle = "#64748b"; ctx.stroke();
          ctx.fillStyle = "#cbd5e1"; ctx.font = `700 ${axisFont.toFixed(2)}px monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(ay.label, pt.ox - axisOff, y);
          ctx.setLineDash([dash, dash]);
          ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
        }
        ctx.restore();
      }

      const isDetached = this.bp.layoutMode === "detached";

      if (isDetached) {
        // Detached Industrial Master Site Plan: Greenbelt campus backdrop + Perimeter Fence + 4m Concrete Roads + Trees + Utility Houses
        ctx.save();
        ctx.fillStyle = "rgba(21, 128, 61, 0.16)";
        ctx.fillRect(pt.ox, pt.oy, pt.drawW, pt.drawH);

        // Perimeter Fence Line (with main entrance gate opening at bottom-right)
        ctx.strokeStyle = "#22c55e";
        ctx.lineWidth = Math.max(1.1, 2.2 * lineComp);
        const gateL = Math.min(pt.drawW * 0.16, 6.8 * pt.scale);
        const gateX1 = pt.ox + pt.drawW - gateL - 2.6 * pt.scale;
        const gateX2 = gateX1 + gateL;
        ctx.beginPath();
        ctx.moveTo(gateX2, pt.oy + pt.drawH);
        ctx.lineTo(pt.ox + pt.drawW, pt.oy + pt.drawH);
        ctx.lineTo(pt.ox + pt.drawW, pt.oy);
        ctx.lineTo(pt.ox, pt.oy);
        ctx.lineTo(pt.ox, pt.oy + pt.drawH);
        ctx.lineTo(gateX1, pt.oy + pt.drawH);
        ctx.stroke();

        // Gate opening marker
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = Math.max(1.2, 2.0 * lineComp);
        ctx.beginPath();
        ctx.moveTo(gateX1, pt.oy + pt.drawH - 3);
        ctx.lineTo(gateX1, pt.oy + pt.drawH + 3);
        ctx.moveTo(gateX2, pt.oy + pt.drawH - 3);
        ctx.lineTo(gateX2, pt.oy + pt.drawH + 3);
        ctx.stroke();

        // Internal 4.0m Concrete Roads with dashed centerlines
        if (Array.isArray(this.bp.roads)) {
          for (const rd of this.bp.roads) {
            const rx = px(rd.x), ry = py(rd.y), rw = rd.w * pt.scale, rh = rd.h * pt.scale;
            ctx.fillStyle = "rgba(148, 163, 184, 0.28)";
            ctx.fillRect(rx, ry, rw, rh);
            ctx.strokeStyle = "rgba(203, 213, 225, 0.42)";
            ctx.lineWidth = Math.max(0.6, 1.1 * lineComp);
            ctx.strokeRect(rx, ry, rw, rh);
            // Road dashed centerline
            ctx.save();
            ctx.strokeStyle = "rgba(248, 250, 252, 0.45)";
            ctx.lineWidth = Math.max(0.5, 0.9 * lineComp);
            ctx.setLineDash([Math.max(3, 6 * lineComp), Math.max(2.5, 5 * lineComp)]);
            ctx.beginPath();
            if (rw >= rh) {
              ctx.moveTo(rx + 4, ry + rh * 0.5);
              ctx.lineTo(rx + rw - 4, ry + rh * 0.5);
            } else {
              ctx.moveTo(rx + rw * 0.5, ry + 4);
              ctx.lineTo(rx + rw * 0.5, ry + rh - 4);
            }
            ctx.stroke();
            ctx.restore();
          }
        }

        // Architectural CAD Tree Canopy Symbols along perimeter greenbelt
        if (Array.isArray(this.bp.trees)) {
          const trR = Math.max(2.6, Math.min(7.5, 1.05 * pt.scale));
          for (const tr of this.bp.trees) {
            const tx = px(tr.x), ty = py(tr.y);
            ctx.fillStyle = "rgba(34, 197, 94, 0.34)";
            ctx.strokeStyle = "rgba(74, 222, 128, 0.78)";
            ctx.lineWidth = Math.max(0.55, 1.0 * lineComp);
            ctx.beginPath();
            ctx.arc(tx, ty, trR, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "rgba(134, 239, 172, 0.9)";
            ctx.beginPath();
            ctx.arc(tx, ty, Math.max(0.9, trR * 0.24), 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Detached Auxiliary Utility Buildings & Emergency Pond (NH-01..NH-04, HO-01)
        if (Array.isArray(this.bp.auxBuildings)) {
          for (const bld of this.bp.auxBuildings) {
            const bx = px(bld.x), by = py(bld.y), bw = bld.w * pt.scale, bh = bld.h * pt.scale;
            const bFont = Math.max(2.2, Math.min(9.0 * lblComp, pt.scale * 0.45 * lblComp, bw * 0.24, bh * 0.42));
            if (bld.kind === "pond") {
              ctx.fillStyle = "rgba(13, 148, 136, 0.32)";
              ctx.strokeStyle = "#2dd4bf";
              ctx.lineWidth = Math.max(0.65, 1.6 * lineComp);
              ctx.fillRect(bx, by, bw, bh);
              ctx.strokeRect(bx, by, bw, bh);
              // Inner water rim
              ctx.strokeStyle = "rgba(94, 234, 212, 0.55)";
              ctx.lineWidth = Math.max(0.45, 0.9 * lineComp);
              const rim = Math.min(3, bw * 0.12, bh * 0.12);
              ctx.strokeRect(bx + rim, by + rim, Math.max(2, bw - rim * 2), Math.max(2, bh - rim * 2));
            } else {
              ctx.fillStyle = "rgba(30, 41, 59, 0.88)";
              ctx.strokeStyle = bld.color || "#94a3b8";
              ctx.lineWidth = Math.max(0.7, 1.8 * lineComp);
              ctx.fillRect(bx, by, bw, bh);
              ctx.strokeRect(bx, by, bw, bh);
              // Architectural CAD pitched roof ridge X-lines
              ctx.strokeStyle = "rgba(148, 163, 184, 0.32)";
              ctx.lineWidth = Math.max(0.4, 0.85 * lineComp);
              ctx.beginPath();
              ctx.moveTo(bx, by); ctx.lineTo(bx + bw * 0.24, by + bh * 0.5); ctx.lineTo(bx, by + bh);
              ctx.moveTo(bx + bw, by); ctx.lineTo(bx + bw * 0.76, by + bh * 0.5); ctx.lineTo(bx + bw, by + bh);
              ctx.moveTo(bx + bw * 0.24, by + bh * 0.5); ctx.lineTo(bx + bw * 0.76, by + bh * 0.5);
              ctx.stroke();
            }
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.font = `800 ${bFont.toFixed(2)}px "Inter", sans-serif`;
            ctx.fillStyle = "#f8fafc";
            const bMaxW = Math.max(3, bw - 2.5);
            const showSubB = (bw > 34 || bw * effZoom > 68) && (bh > 18 || bh * effZoom > 38);
            ctx.fillText(bld.code, bx + bw * 0.5, by + bh * (showSubB ? 0.38 : 0.52), bMaxW);
            if (showSubB) {
              ctx.font = `600 ${(bFont * 0.72).toFixed(2)}px "Inter", sans-serif`;
              ctx.fillStyle = "#cbd5e1";
              ctx.fillText(bld.label, bx + bw * 0.5, by + bh * 0.70, bMaxW);
            }
          }
          ctx.textAlign = "left";
          ctx.textBaseline = "alphabetic";
        }
        ctx.restore();
      } else {
        // Outer Concrete Monolith Wall Shell (thick concrete outline)
        ctx.fillStyle = "#0e2236";
        ctx.fillRect(pt.ox - 5, pt.oy - 5, pt.drawW + 10, pt.drawH + 10);
        ctx.strokeStyle = "#47759e";
        ctx.lineWidth = Math.max(1.2, 2.8 * lineComp);
        ctx.strokeRect(pt.ox - 5, pt.oy - 5, pt.drawW + 10, pt.drawH + 10);
      }

      // Pass 1: Draw Tank Compartments (supports BOTH rectangular & circular CAD tanks!)
      for (const tk of this.bp.tanks) {
        const x = px(tk.x), y = py(tk.y), w = tk.w * pt.scale, h = tk.h * pt.scale;
        const isSel = this.selectedTankId === tk.id;
        const isHov = this.hoveredTankId === tk.id;
        const isCirc = tk.shape === "circle";

        if (isCirc) {
          const cx = x + w * 0.5;
          const cy = y + h * 0.5;
          const r = Math.max(4, Math.min(w, h) * 0.5);
          // Concrete outer tank shell
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fillStyle = tk.color;
          ctx.fill();
          ctx.strokeStyle = isSel ? "#ffffff" : (isHov ? "#38bdf8" : "#648cb0");
          ctx.lineWidth = Math.max(1.1, (isSel ? 2.8 : (isHov ? 2.2 : 1.9)) * lineComp);
          ctx.stroke();

          // Inner concrete wall & launder weir ring
          ctx.beginPath();
          ctx.arc(cx, cy, Math.max(2, r * 0.88), 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(186, 230, 253, 0.36)";
          ctx.lineWidth = Math.max(0.55, 1.0 * lineComp);
          ctx.stroke();

          // Center feedwell + diametric scraper bridge (Clarifier / Thickener) or GLS hood (UASB)
          ctx.beginPath();
          ctx.arc(cx, cy, Math.max(1.8, r * 0.20), 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(226, 232, 240, 0.65)";
          ctx.lineWidth = Math.max(0.65, 1.2 * lineComp);
          ctx.stroke();
          if (tk.parentId === "clar" || tk.parentId === "sludge_hold") {
            ctx.beginPath();
            ctx.moveTo(cx - r * 0.96, cy);
            ctx.lineTo(cx + r * 0.96, cy);
            ctx.strokeStyle = "rgba(248, 250, 252, 0.65)";
            ctx.lineWidth = Math.max(1.0, 2.2 * lineComp);
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.arc(cx, cy, Math.max(2, r * 0.55), 0, Math.PI * 2);
            ctx.strokeStyle = "rgba(251, 191, 36, 0.55)";
            ctx.stroke();
          }
          if (isSel) {
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(56, 189, 248, 0.16)";
            ctx.fill();
          }
          continue;
        }

        if (isDetached) {
          ctx.fillStyle = "#0c1e30";
          ctx.fillRect(x - 2, y - 2, w + 4, h + 4);
        }
        ctx.fillStyle = tk.color;
        ctx.fillRect(x, y, w, h);

        // 30° Sloped Hopper X-lines in Plan View (CAD symbol!)
        if (tk.hopper) {
          ctx.strokeStyle = "rgba(226, 232, 240, 0.22)";
          ctx.lineWidth = Math.max(0.45, 1 * lineComp);
          ctx.beginPath();
          ctx.moveTo(x, y); ctx.lineTo(x + w, y + h);
          ctx.moveTo(x + w, y); ctx.lineTo(x, y + h);
          ctx.stroke();
          ctx.strokeRect(x + w * 0.42, y + h * 0.42, w * 0.16, h * 0.16);
        }

        // Internal serpentine baffle walls
        if (tk.baffles) {
          ctx.strokeStyle = "#648cb0";
          ctx.lineWidth = Math.max(1.0, 2.4 * lineComp);
          for (const bf of tk.baffles) {
            ctx.beginPath();
            ctx.moveTo(px(bf.x1), py(bf.y1));
            ctx.lineTo(px(bf.x2), py(bf.y2));
            ctx.stroke();
          }
        }

        // Concrete partition walls
        ctx.strokeStyle = isSel ? "#ffffff" : (isHov ? "#38bdf8" : (isDetached ? "#5b8bb8" : "#3a658c"));
        ctx.lineWidth = Math.max(0.85, (isSel ? 2.6 : (isHov ? 2.1 : (isDetached ? 1.9 : 1.7))) * lineComp);
        ctx.strokeRect(x, y, w, h);

        if (isSel) {
          ctx.fillStyle = "rgba(56, 189, 248, 0.16)";
          ctx.fillRect(x, y, w, h);
        }
      }

      // Pass 2: Tumbling MBBR Plastic Media Carriers (delicate, zoom-harmonized rings)
      const carrierR = Math.max(0.85, Math.min(2.3, pt.scale * 0.088) * zComp);
      ctx.save();
      ctx.strokeStyle = "rgba(167, 243, 208, 0.52)";
      ctx.lineWidth = Math.max(0.42, 0.95 * lineComp);
      for (const c of this.mbbrCarriers) {
        ctx.beginPath();
        ctx.arc(px(c.x), py(c.y), carrierR, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // Pass 3: Above-Deck Control House Footprint (dashed roof outline + cleanly bounded label)
      if (this.layers.house && this.bp.controlHouse) {
        const ch = this.bp.controlHouse;
        const chX = px(ch.x) + 2;
        const chY = py(ch.y) + 2;
        const chW = ch.w * pt.scale - 4;
        const chH = ch.h * pt.scale - 4;
        ctx.save();
        ctx.strokeStyle = "rgba(248, 250, 252, 0.36)";
        ctx.lineWidth = Math.max(0.7, 1.45 * lineComp);
        ctx.setLineDash([Math.max(3, 6.5 * lineComp), Math.max(2, 3.8 * lineComp)]);
        ctx.strokeRect(chX, chY, chW, chH);
        ctx.setLineDash([]);
        const chFont = Math.max(4.8, Math.min(7.4, pt.scale * 0.34) * lblComp);
        ctx.font = `700 ${chFont.toFixed(2)}px monospace`;
        ctx.textAlign = "right";
        ctx.fillStyle = "rgba(241, 245, 249, 0.58)";
        ctx.strokeStyle = "rgba(5, 13, 23, 0.72)";
        ctx.lineWidth = Math.max(0.9, 1.8 * lineComp);
        const chMaxW = Math.max(24, chW - 44);
        ctx.strokeText(ch.label, chX + chW - 5, chY + chH - Math.max(3.5, 5 * lblComp), chMaxW);
        ctx.fillText(ch.label, chX + chW - 5, chY + chH - Math.max(3.5, 5 * lblComp), chMaxW);
        ctx.restore();
      }

      // Pass 4: CAD Wall Openings & Drilled D10 Screen Tees
      if (this.layers.dims) {
        const openR = Math.max(1.2, Math.min(3.2, pt.scale * 0.14) * zComp);
        for (const op of this.bp.openings) {
          const ox = px(op.x), oy = py(op.y);
          ctx.fillStyle = op.type === "hole" ? "#f59e0b" : (op.type === "screen_tee" ? "#10b981" : "#38bdf8");
          ctx.beginPath();
          ctx.arc(ox, oy, openR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Pass 5: Air Header Layer (D114 SSP)
      if (this.layers.air && this.bp.airHeader && this.bp.airHeader.length >= 2) {
        ctx.save();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.62)";
        ctx.lineWidth = Math.max(0.85, 2.1 * lineComp);
        ctx.setLineDash([Math.max(2, 4 * lineComp), Math.max(1.5, 3 * lineComp)]);
        ctx.beginPath();
        this.bp.airHeader.forEach((p, i) => {
          if (i === 0) ctx.moveTo(px(p.x), py(p.y));
          else ctx.lineTo(px(p.x), py(p.y));
        });
        ctx.stroke();
        ctx.restore();
      }

      // Pass 6: RAS & WAS Sludge Pipe Layer
      if (this.layers.sludge && ((this.bp.rasPath && this.bp.rasPath.length >= 2) || (this.bp.wasPath && this.bp.wasPath.length >= 2))) {
        ctx.save();
        if (this.bp.rasPath && this.bp.rasPath.length >= 2) {
          ctx.strokeStyle = "#eab308";
          ctx.lineWidth = Math.max(0.95, 2.2 * lineComp);
          ctx.beginPath();
          this.bp.rasPath.forEach((p, i) => {
            if (i === 0) ctx.moveTo(px(p.x), py(p.y));
            else ctx.lineTo(px(p.x), py(p.y));
          });
          ctx.stroke();

          const rasR = Math.max(1.0, Math.min(2.4, pt.scale * 0.11) * zComp);
          ctx.fillStyle = "#fde047";
          for (const d of this.rasDots) {
            const pos = this._samplePolyline(this.bp.rasPath, d.t);
            if (pos) { ctx.beginPath(); ctx.arc(px(pos.x), py(pos.y), rasR, 0, Math.PI * 2); ctx.fill(); }
          }
        }

        if (this.bp.wasPath && this.bp.wasPath.length >= 2) {
          ctx.strokeStyle = "rgba(202, 138, 4, 0.65)";
          ctx.lineWidth = Math.max(0.85, 1.9 * lineComp);
          ctx.setLineDash([Math.max(2.2, 5 * lineComp), Math.max(1.8, 4 * lineComp)]);
          ctx.beginPath();
          this.bp.wasPath.forEach((p, i) => {
            if (i === 0) ctx.moveTo(px(p.x), py(p.y));
            else ctx.lineTo(px(p.x), py(p.y));
          });
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.restore();
      }

      // Pass 7: Animated 60fps Serpentine Wastewater Flow Streamline (harmonious, non-bloated droplets)
      if (this.layers.flow && this.bp.flowPath && this.bp.flowPath.length >= 2) {
        ctx.save();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.18)";
        ctx.lineWidth = Math.max(0.75, 1.7 * lineComp);
        ctx.beginPath();
        this.bp.flowPath.forEach((p, i) => {
          if (i === 0) ctx.moveTo(px(p.x), py(p.y));
          else ctx.lineTo(px(p.x), py(p.y));
        });
        ctx.stroke();

        const scaleNorm = Math.max(0.72, Math.min(1.18, pt.scale / 14.5));
        ctx.globalAlpha = 0.84;
        for (const p of this.flowParticles) {
          const s = this._sampleFlow(p.t);
          if (!s) continue;
          const pr = Math.max(0.8, (1.1 + p.r * 0.34) * scaleNorm * zComp);
          ctx.fillStyle = clarityColor(s.clarity);
          ctx.beginPath();
          ctx.arc(px(s.x + p.jitterX * 0.38), py(s.y + p.jitterY * 0.38), pr, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Pass 8: Compartment Codes & Names (strictly bounded inside each tank cell — ZERO mobile collisions!)
      ctx.save();
      ctx.lineJoin = "round";
      const baseFont = Math.max(4.4, Math.min(11.0, pt.scale * 0.48)) * lblComp;
      for (const tk of this.bp.tanks) {
        const x = px(tk.x), y = py(tk.y), w = tk.w * pt.scale, h = tk.h * pt.scale;
        const padX = Math.min(w * 0.08, Math.max(1.0, 4.0 * lblComp));
        const maxW = Math.max(3, w - padX * 2);
        const cellCodeFont = Math.max(2.2, Math.min(baseFont, w * 0.25, h * 0.44));
        const effW = w * effZoom;
        const effH = h * effZoom;
        const showSub = (w > 46 && h > 26) || (effW > 78 && effH > 42);
        if (tk.shape === "circle") {
          ctx.save();
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.font = `800 ${cellCodeFont.toFixed(2)}px "Inter", sans-serif`;
          ctx.strokeStyle = "rgba(5, 13, 23, 0.88)";
          ctx.lineWidth = Math.max(0.6, 2.0 * lineComp);
          const cMaxW = Math.max(3, w * 0.80);
          ctx.strokeText(tk.code, x + w * 0.5, y + h * (showSub ? 0.36 : 0.50), cMaxW);
          ctx.fillStyle = "#f8fafc";
          ctx.fillText(tk.code, x + w * 0.5, y + h * (showSub ? 0.36 : 0.50), cMaxW);
          if (showSub) {
            const subFont = Math.max(2.0, Math.min(cellCodeFont * 0.74, w * 0.14));
            ctx.font = `600 ${subFont.toFixed(2)}px "Inter", sans-serif`;
            ctx.strokeText(tk.name, x + w * 0.5, y + h * 0.68, cMaxW);
            ctx.fillStyle = "#cbe2f5";
            ctx.fillText(tk.name, x + w * 0.5, y + h * 0.68, cMaxW);
          }
          ctx.restore();
          continue;
        }
        const compactCell = w < 38 || h < 22;
        ctx.save();
        ctx.font = `800 ${cellCodeFont.toFixed(2)}px "Inter", sans-serif`;
        ctx.strokeStyle = "rgba(5, 13, 23, 0.86)";
        ctx.lineWidth = Math.max(0.55, 2.0 * lineComp);
        if (compactCell) {
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          const cyCode = y + h * (showSub ? 0.36 : 0.50);
          ctx.strokeText(tk.code, x + w * 0.5, cyCode, maxW);
          ctx.fillStyle = "#f8fafc";
          ctx.fillText(tk.code, x + w * 0.5, cyCode, maxW);
          if (showSub) {
            const subFont = Math.max(1.9, Math.min(cellCodeFont * 0.74, w * 0.15, h * 0.24));
            ctx.font = `600 ${subFont.toFixed(2)}px "Inter", sans-serif`;
            ctx.lineWidth = Math.max(0.45, 1.5 * lineComp);
            ctx.strokeText(tk.name, x + w * 0.5, y + h * 0.68, maxW);
            ctx.fillStyle = "#cbe2f5";
            ctx.fillText(tk.name, x + w * 0.5, y + h * 0.68, maxW);
          }
        } else {
          const codeY = y + cellCodeFont + Math.max(2.0, 3.2 * lblComp);
          ctx.strokeText(tk.code, x + padX, codeY, maxW);
          ctx.fillStyle = "#f8fafc";
          ctx.fillText(tk.code, x + padX, codeY, maxW);
          if (showSub) {
            const subFont = Math.max(2.2, Math.min(cellCodeFont * 0.80, w * 0.16));
            const subY = codeY + subFont + Math.max(1.6, 2.5 * lblComp);
            if (subY < y + h - 2) {
              ctx.font = `600 ${subFont.toFixed(2)}px "Inter", sans-serif`;
              ctx.lineWidth = Math.max(0.5, 1.6 * lineComp);
              ctx.strokeText(tk.name, x + padX, subY, maxW);
              ctx.fillStyle = "#cbe2f5";
              ctx.fillText(tk.name, x + padX, subY, maxW);
            }
          }
        }
        ctx.restore();
      }
      ctx.restore();

      // Influent & Effluent Arrows (proportionally sized so QCVN/IN labels never smash over trees/tanks!)
      const inPos = this.bp.inletPos;
      const outPos = this.bp.outletPos;
      const ioFont = Math.max(3.6, Math.min(10.0, pt.scale * 0.62) * lblComp);
      ctx.fillStyle = "#f59e0b";
      ctx.font = `800 ${ioFont.toFixed(2)}px sans-serif`;
      if (inPos) ctx.fillText(inPos.label, px(inPos.x) + (inPos.dx || 6) * Math.min(1, pt.scale / 8), py(inPos.y));
      else ctx.fillText("◀ IN (RAW)", pt.ox + pt.drawW + 6, py(1.9));
      ctx.fillStyle = "#38bdf8";
      if (outPos) {
        const outY = py(outPos.y) + (isDetached ? Math.max(5.5, ioFont * 1.25) : 0);
        ctx.fillText(outPos.label, px(outPos.x) + (outPos.dx || -58) * Math.min(1, pt.scale / 8), outY);
      } else {
        ctx.fillText("CLASS A OUT ◀", pt.ox - 46, py(14.3));
      }

      // Section A-A Cut Line Indicator
      if (this.viewMode === "split" || this.layers.dims) {
        const sy = py(this.bp.sectionCutY);
        ctx.save();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.72)";
        ctx.lineWidth = Math.max(0.75, 1.5 * lineComp);
        ctx.setLineDash([Math.max(4, 10 * lineComp), Math.max(2, 4 * lineComp), Math.max(1, 2 * lineComp), Math.max(2, 4 * lineComp)]);
        ctx.beginPath();
        ctx.moveTo(pt.ox - 16, sy);
        ctx.lineTo(pt.ox + pt.drawW + 16, sy);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#38bdf8";
        ctx.font = `800 ${Math.max(7.5, 11 * lblComp).toFixed(2)}px monospace`;
        ctx.fillText("A", pt.ox - 26, sy + 4);
        ctx.fillText("A", pt.ox + pt.drawW + 20, sy + 4);
        ctx.restore();
      }
    }

    _drawSectionView(reg) {
      const ctx = this.ctx;
      const st = this.getSectionTransform(reg);
      const sx = (mx) => st.ox + mx * st.scale;
      const sy = (depthM) => st.deckY + depthM * st.scale;
      const tankDepth = this.bp.dimensions.depth;
      const effZoom = Math.max(1, (this.camera.zoom || 1) * (global.__WT_ZOOM_SCALE__ || 1));
      const zComp = 1 / Math.pow(effZoom, 0.72);
      const lineComp = 1 / Math.pow(effZoom, 0.72);
      const lblComp = 1 / Math.pow(effZoom, 0.72);

      ctx.fillStyle = "#38bdf8";
      ctx.font = `800 ${Math.max(4.2, Math.min(11.5, reg.w * 0.024) * lblComp).toFixed(2)}px "Inter", sans-serif`;
      ctx.fillText(
        this.bp.sectionTitle || `CROSS-SECTION A–A · ELEVATION (+0.30 DECK TO -4.70 BASE SLAB · 30° SLUDGE HOPPERS & SUBMERGED WALL OPENINGS)`,
        reg.x + 2,
        reg.y + 8,
        Math.max(80, reg.w - 6)
      );

      // Above-Deck Control & Blower House (optional)
      const bSpan = this.bp.sectionProfile.buildingSpan;
      const bx = bSpan ? sx(bSpan.x1) : st.ox;
      const bw = bSpan ? (bSpan.x2 - bSpan.x1) * st.scale : st.drawW * 0.4;
      const bh = this.bp.sectionProfile.deckHeightAbove * st.scale * 0.86;
      const by = st.deckY - bh;

      if (bSpan && this.layers.house) {
        ctx.fillStyle = "rgba(15, 34, 56, 0.85)";
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeStyle = "#47759e";
        ctx.lineWidth = Math.max(0.85, 1.8 * lineComp);
        ctx.strokeRect(bx, by, bw, bh);

        ctx.beginPath();
        ctx.moveTo(bx - 6, by);
        ctx.lineTo(bx + bw * 0.5, by - 10);
        ctx.lineTo(bx + bw + 6, by);
        ctx.strokeStyle = "#6495bd";
        ctx.stroke();

        ctx.fillStyle = "rgba(56, 189, 248, 0.22)";
        ctx.fillRect(bx + bw * 0.08, by + bh * 0.28, bw * 0.14, bh * 0.36);
        ctx.fillRect(bx + bw * 0.28, by + bh * 0.28, bw * 0.14, bh * 0.36);
        ctx.fillStyle = "#cbd5e1";
        ctx.font = `700 ${Math.max(6.2, 9.2 * lblComp).toFixed(2)}px sans-serif`;
        ctx.fillText(this.bp.sectionProfile.buildingLabel || "CONTROL ROOM · BLOWERS · PANEL", bx + bw * 0.46, by + bh * 0.48, bw * 0.50);
      }

      // Overhead Air Header D114 SSP + drop pipes
      if (this.layers.air) {
        const hdrY = st.deckY - bh * 0.18;
        const airEnd = sx(this.bp.sectionProfile.airEndX !== undefined ? this.bp.sectionProfile.airEndX : 24.0);
        const dropList = Array.isArray(this.bp.sectionProfile.airDrops) ? this.bp.sectionProfile.airDrops : [13.6];
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = Math.max(0.95, 2.2 * lineComp);
        ctx.beginPath();
        ctx.moveTo(bx + bw * 0.5, hdrY);
        ctx.lineTo(airEnd, hdrY);
        ctx.stroke();
        for (const dxM of dropList) {
          ctx.beginPath();
          ctx.moveTo(sx(dxM), hdrY);
          ctx.lineTo(sx(dxM), sy(tankDepth - 0.3));
          ctx.stroke();
        }
      }

      // Ground grade line (+0.30)
      ctx.strokeStyle = "rgba(16, 185, 129, 0.45)";
      ctx.lineWidth = Math.max(0.85, 1.8 * lineComp);
      ctx.beginPath();
      ctx.moveTo(st.ox - 28, st.deckY);
      ctx.lineTo(st.ox + st.drawW + 28, st.deckY);
      ctx.stroke();

      // Concrete Monolith Base Slab (-4.70 to -5.10)
      const slabY = sy(tankDepth);
      ctx.fillStyle = "#1e3a54";
      ctx.fillRect(st.ox - 6, slabY, st.drawW + 12, 10);

      // Draw Section Cells
      for (const cell of this.bp.sectionProfile.cells) {
        const cx = sx(cell.x);
        const cw = cell.w * st.scale;
        const ch = tankDepth * st.scale;
        const wy = sy(cell.waterLevel);
        const isSel = this.selectedTankId === cell.id;

        // Water fill tint by zone
        let wFill = "rgba(14, 165, 233, 0.28)";
        if (cell.type.startsWith("septic")) wFill = "rgba(146, 86, 36, 0.42)";
        else if (cell.type === "hopper_sludge" || cell.type === "sludge_pit") wFill = "rgba(113, 63, 18, 0.48)";
        else if (cell.type === "anoxic_mix") wFill = "rgba(16, 185, 129, 0.32)";
        else if (cell.type === "clean") wFill = "rgba(56, 189, 248, 0.44)";

        ctx.fillStyle = wFill;
        ctx.fillRect(cx, wy, cw, slabY - wy);

        // Animated water surface ripple
        ctx.strokeStyle = "rgba(125, 211, 252, 0.65)";
        ctx.lineWidth = Math.max(0.7, 1.5 * lineComp);
        ctx.beginPath();
        for (let i = 0; i <= 12; i++) {
          const rx = cx + (cw / 12) * i;
          const ry = wy + Math.sin(i * 0.9 + this.tick * 0.08) * 1.4;
          if (i === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
        }
        ctx.stroke();

        // 30° Sloped Concrete Hopper Cones (exact visual hallmark of STP-TE-07!)
        if (cell.type === "hopper_clarifier" || cell.type === "hopper_sludge") {
          const coneTopY = sy(tankDepth * 0.64);
          const pitW = cw * 0.18;
          ctx.fillStyle = "#162d44";
          ctx.beginPath();
          ctx.moveTo(cx, coneTopY);
          ctx.lineTo(cx + cw * 0.5 - pitW * 0.5, slabY);
          ctx.lineTo(cx, slabY);
          ctx.closePath();
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(cx + cw, coneTopY);
          ctx.lineTo(cx + cw * 0.5 + pitW * 0.5, slabY);
          ctx.lineTo(cx + cw, slabY);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = "#4d7fa8";
          ctx.lineWidth = Math.max(0.85, 1.8 * lineComp);
          ctx.beginPath();
          ctx.moveTo(cx, coneTopY);
          ctx.lineTo(cx + cw * 0.5 - pitW * 0.5, slabY);
          ctx.moveTo(cx + cw, coneTopY);
          ctx.lineTo(cx + cw * 0.5 + pitW * 0.5, slabY);
          ctx.stroke();

          // Center feed stilling well in Clarifier
          if (cell.type === "hopper_clarifier") {
            ctx.strokeStyle = "#38bdf8";
            ctx.lineWidth = Math.max(0.85, 1.8 * lineComp);
            ctx.strokeRect(cx + cw * 0.42, wy - 4, cw * 0.16, (slabY - wy) * 0.48);
          }

          // Label 30° slope
          if (this.layers.dims) {
            ctx.fillStyle = "#94a3b8";
            ctx.font = `700 ${Math.max(5.8, 8.5 * lblComp).toFixed(2)}px monospace`;
            ctx.fillText("30°", cx + 4, slabY - 4);
          }
        }

        // Animated rising bubbles in Anoxic/Aerobic/MBR cutaway (delicate & zoom-harmonized)
        if ((cell.type === "anoxic_mix" || cell.type === "mbr_cells") && this.layers.air) {
          ctx.fillStyle = "rgba(125, 211, 252, 0.50)";
          for (const b of this.secBubbles) {
            const br = Math.max(0.75, b.r * 0.66 * zComp);
            ctx.beginPath();
            ctx.arc(cx + b.u * cw, wy + b.v * (slabY - wy), br, 0, Math.PI * 2);
            ctx.fill();
          }
          if (cell.type === "mbr_cells") {
            ctx.strokeStyle = "#34d399";
            ctx.lineWidth = Math.max(0.75, 1.5 * lineComp);
            for (let m = 1; m <= 5; m++) {
              const mx = cx + (cw * m) / 6;
              ctx.beginPath(); ctx.moveTo(mx, wy + 5); ctx.lineTo(mx, slabY - 12); ctx.stroke();
            }
          }
        }

        // Floating scum mat in Septic chambers so students see WHY the hole is at -3.00m!
        if (cell.type.startsWith("septic")) {
          ctx.fillStyle = "rgba(92, 50, 20, 0.72)";
          ctx.fillRect(cx + 2, wy, cw - 4, 8);
        }

        // Concrete vertical walls
        ctx.strokeStyle = isSel ? "#ffffff" : "#47759e";
        ctx.lineWidth = Math.max(0.9, (isSel ? 2.4 : 1.8) * lineComp);
        ctx.strokeRect(cx, st.deckY, cw, ch);

        if (isSel) {
          ctx.fillStyle = "rgba(56, 189, 248, 0.14)";
          ctx.fillRect(cx, st.deckY, cw, ch);
        }

        // Submerged wall opening at -3.00m between Septic 1 & Septic 2!
        if (cell.holeRight) {
          const holeY = sy(3.0);
          ctx.fillStyle = "#f59e0b";
          ctx.fillRect(cx + cw - 4, holeY - 8, 8, 16);
          if (this.layers.dims) {
            ctx.fillStyle = "#fbbf24";
            ctx.font = `700 ${Math.max(5.8, 8.5 * lblComp).toFixed(2)}px monospace`;
            ctx.fillText("HOLE -3.00", cx + cw - 30, holeY - 12);
          }
          // Particles dipping under scum through submerged opening!
          if (this.layers.flow) {
            const hDotR = Math.max(0.85, 1.9 * zComp);
            ctx.fillStyle = "#f59e0b";
            for (const d of this.secHoleDots) {
              const hx = (cx + cw + 26) - d.t * 52;
              const hy = holeY + Math.sin(d.t * Math.PI) * 5;
              ctx.beginPath(); ctx.arc(hx, hy, hDotR, 0, Math.PI * 2); ctx.fill();
            }
          }
        }

        // Cell label (strictly bounded inside cell width with crisp dark halo)
        const cellCodeFont = Math.max(5.5, Math.min(9.5 * lblComp, cw * 0.24));
        ctx.save();
        ctx.lineJoin = "round";
        ctx.font = `800 ${cellCodeFont.toFixed(2)}px sans-serif`;
        ctx.strokeStyle = "rgba(5, 13, 23, 0.85)";
        ctx.lineWidth = Math.max(1.0, 2.2 * lineComp);
        ctx.strokeText(cell.code, cx + 3, st.deckY + cellCodeFont + 3, Math.max(10, cw - 6));
        ctx.fillStyle = "#f1f5f9";
        ctx.fillText(cell.code, cx + 3, st.deckY + cellCodeFont + 3, Math.max(10, cw - 6));
        if (cw > 62 || cw * effZoom > 110) {
          ctx.fillStyle = "#94a3b8";
          ctx.font = `600 ${Math.max(5.4, 8.2 * lblComp).toFixed(2)}px sans-serif`;
          ctx.fillText(cell.label, cx + 3, slabY + 20, Math.max(14, cw - 6));
        }
        ctx.restore();
      }

      // Draw Settling Flocs inside Hoppers
      const flocR = Math.max(0.85, 1.85 * zComp);
      for (const f of this.secFlocs) {
        const cell = this.bp.sectionProfile.cells.find((c) => c.id === f.cell);
        if (!cell) continue;
        const cx = sx(cell.x), cw = cell.w * st.scale, wy = sy(cell.waterLevel);
        ctx.fillStyle = f.isClar ? "#10b981" : "#b45309";
        ctx.beginPath();
        ctx.arc(cx + f.u * cw, wy + f.v * (slabY - wy), flocR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Animated RAS Sludge Return Pipe from Settling Cone -> Sludge Pit -> Anoxic
      if (this.layers.sludge) {
        const srcPts = this.bp.sectionProfile.secRasPts || [
          { x: 6.5, d: tankDepth - 0.08 },
          { x: 10.2, d: tankDepth - 0.08 },
          { x: 10.2, d: 0.8 },
          { x: 13.6, d: 0.8 },
        ];
        if (srcPts.length >= 2) {
          const rasPts = srcPts.map((pt) => ({ x: sx(pt.x), y: sy(pt.d !== undefined ? pt.d : 0.8) }));
          ctx.strokeStyle = "#eab308";
          ctx.lineWidth = Math.max(0.95, 2.2 * lineComp);
          ctx.beginPath();
          rasPts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
          ctx.stroke();
          const secRasR = Math.max(0.95, 2.2 * zComp);
          ctx.fillStyle = "#fde047";
          for (const d of this.rasDots) {
            const p = this._samplePolyline(rasPts, d.t);
            ctx.beginPath(); ctx.arc(p.x, p.y, secRasR, 0, Math.PI * 2); ctx.fill();
          }
        }
      }

      // Elevation Ruler on Left Edge (auto-spaced so +4.20 / +1.50 / ±0.00 never collide on compact mobile views!)
      if (this.layers.dims) {
        const el = this.bp.sectionProfile.elevLabels || { top: "+0.30", mid: "-3.00", bot: "-4.70" };
        const depthPx = Math.max(8, slabY - st.deckY);
        const elFont = Math.max(3.6, Math.min(8.8 * lblComp, depthPx * 0.42));
        const elX = Math.max(4, st.ox - (this.w < 540 ? 32 : 42));
        ctx.fillStyle = "#94a3b8";
        ctx.font = `700 ${elFont.toFixed(2)}px monospace`;
        ctx.fillText(el.top, elX, st.deckY + elFont * 0.25);
        if (depthPx >= 26) {
          ctx.fillText(el.mid, elX, st.deckY + depthPx * 0.52);
        }
        ctx.fillText(el.bot, elX, Math.max(st.deckY + elFont * 1.25, slabY + elFont * 0.35));
      }
    }
  }

  WT.BlueprintRenderer = BlueprintRenderer;
})(window);

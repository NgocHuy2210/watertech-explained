/**
 * WaterTech Explained — Engine v3 Core: Cinematic 2D Camera & Spotlight Callout System
 * Reusable across all simulations (Plan View, Cross-Section, Micro-Physics).
 */
(function (global) {
  const WT = (global.WaterTechEngine = global.WaterTechEngine || {});

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
  WT.drawRoundedRect = drawRoundedRect;

  class Camera2D {
    constructor(w = 1200, h = 600) {
      this.w = w;
      this.h = h;
      this.x = w * 0.5;
      this.y = h * 0.5;
      this.zoom = 1.0;
      this.tx = this.x;
      this.ty = this.y;
      this.tz = 1.0;
      this.speed = 3.8;
      this.callout = null;
      this.calloutAlpha = 0;
    }

    resize(w, h, resetWide = false) {
      const rx = this.w > 0 ? this.x / this.w : 0.5;
      const ry = this.h > 0 ? this.y / this.h : 0.5;
      const trx = this.w > 0 ? this.tx / this.w : 0.5;
      const try_ = this.h > 0 ? this.ty / this.h : 0.5;
      this.w = w;
      this.h = h;
      if (resetWide) {
        this.x = this.tx = w * 0.5;
        this.y = this.ty = h * 0.5;
        this.zoom = this.tz = 1.0;
      } else {
        this.x = rx * w;
        this.y = ry * h;
        this.tx = trx * w;
        this.ty = try_ * h;
      }
    }

    setTarget(x, y, zoom = 1.0, speed = 3.8, instant = false) {
      this.tx = x;
      this.ty = y;
      this.tz = zoom;
      this.speed = speed;
      if (instant) {
        this.x = x;
        this.y = y;
        this.zoom = zoom;
      }
    }

    reset(speed = 3.8, instant = false) {
      this.setTarget(this.w * 0.5, this.h * 0.5, 1.0, speed, instant);
    }

    setCallout(callout) {
      this.callout = callout || null;
    }

    step(dt) {
      const k = 1 - Math.exp(-this.speed * dt);
      this.x += (this.tx - this.x) * k;
      this.y += (this.ty - this.y) * k;
      this.zoom += (this.tz - this.zoom) * k;

      const tgtA = this.callout ? 1.0 : 0.0;
      this.calloutAlpha += (tgtA - this.calloutAlpha) * (1 - Math.exp(-6.5 * dt));
    }

    applyTransform(ctx) {
      ctx.translate(this.w * 0.5, this.h * 0.5);
      ctx.scale(this.zoom, this.zoom);
      ctx.translate(-this.x, -this.y);
    }

    worldToScreen(wx, wy) {
      return {
        x: (wx - this.x) * this.zoom + this.w * 0.5,
        y: (wy - this.y) * this.zoom + this.h * 0.5,
      };
    }

    screenToWorld(sx, sy) {
      return {
        x: (sx - this.w * 0.5) / this.zoom + this.x,
        y: (sy - this.h * 0.5) / this.zoom + this.y,
      };
    }

    drawOverlay(ctx, tick) {
      const sc = Math.max(0.82, this.w / 1150);

      // Subtle radial spotlight vignette when zoomed in
      if (this.zoom > 1.05) {
        const strength = Math.min(0.46, (this.zoom - 1.0) * 0.34);
        const grad = ctx.createRadialGradient(
          this.w * 0.5,
          this.h * 0.5,
          Math.min(this.w, this.h) * 0.28,
          this.w * 0.5,
          this.h * 0.5,
          Math.max(this.w, this.h) * 0.72
        );
        grad.addColorStop(0, "rgba(4, 12, 22, 0)");
        grad.addColorStop(1, `rgba(2, 8, 16, ${strength.toFixed(3)})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, this.w, this.h);
      }

      // Animated technical reticle + callout HUD
      if (this.callout && this.calloutAlpha > 0.02) {
        const sp = this.worldToScreen(this.callout.wx, this.callout.wy);
        const col = this.callout.color || "#38bdf8";
        const pulse = 1 + Math.sin(tick * 0.12) * 0.08;
        const ringR = (this.callout.radius || 38) * sc * pulse;

        ctx.save();
        ctx.globalAlpha = this.calloutAlpha;

        ctx.strokeStyle = col;
        ctx.lineWidth = 2.4;
        ctx.setLineDash([8, 5]);
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, ringR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 4.5 * sc, 0, Math.PI * 2);
        ctx.fill();

        const goLeft = sp.x > this.w * 0.56;
        const goUp = sp.y > this.h * 0.52;
        const elbowX = sp.x + (goLeft ? -66 : 66) * sc;
        const elbowY = sp.y + (goUp ? -54 : 54) * sc;
        const boxW = Math.round(310 * sc);
        const boxH = Math.round(64 * sc);
        const boxX = Math.max(16, Math.min(this.w - boxW - 16, goLeft ? elbowX - boxW : elbowX));
        const boxY = Math.max(16, Math.min(this.h - boxH - 16, elbowY - boxH * 0.5));

        const ang = Math.atan2(elbowY - sp.y, elbowX - sp.x);
        ctx.strokeStyle = col;
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.moveTo(sp.x + Math.cos(ang) * ringR, sp.y + Math.sin(ang) * ringR);
        ctx.lineTo(elbowX, elbowY);
        ctx.lineTo(goLeft ? boxX + boxW : boxX, elbowY);
        ctx.stroke();

        drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 9);
        ctx.fillStyle = "rgba(5, 14, 25, 0.92)";
        ctx.fill();
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.fillStyle = col;
        ctx.font = `800 ${Math.round(13 * sc)}px "Inter", "Segoe UI", sans-serif`;
        ctx.fillText(this.callout.title || "ENGINEERING FOCUS", boxX + 13 * sc, boxY + 24 * sc);

        ctx.fillStyle = "#e2e8f0";
        ctx.font = `600 ${Math.round(11.8 * sc)}px "Inter", "Segoe UI", sans-serif`;
        ctx.fillText(this.callout.detail || "", boxX + 13 * sc, boxY + 46 * sc);
        ctx.restore();
      }

      // Zoom pill
      if (this.zoom > 1.06) {
        const lbl = `CAM ${this.zoom.toFixed(2)}×`;
        ctx.save();
        ctx.font = `800 ${Math.round(12 * sc)}px ui-monospace, monospace`;
        const tw = ctx.measureText(lbl).width + 20;
        drawRoundedRect(ctx, this.w - tw - 14, 12, tw, 25, 7);
        ctx.fillStyle = "rgba(5, 14, 25, 0.85)";
        ctx.fill();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.fillStyle = "#38bdf8";
        ctx.fillText(lbl, this.w - tw - 4, 29);
        ctx.restore();
      }
    }
  }

  WT.Camera2D = Camera2D;
})(window);

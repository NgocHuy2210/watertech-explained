/**
 * WaterTech Explained — AI-Directed 60fps Wastewater Physics & Math Animation Engine
 * - Calls api.watertechexplained.tech (action: "tutor_animation") for custom 3-scene JSON storyboards.
 * - Falls back seamlessly to Smart Local Physics Storyboard when offline or rate-limited (0 broken states).
 * - 8 specialized HiDPI Canvas engines: flow_particles, tank_cycle, force_balance, chemical_balance,
 *   volume_scale, hydraulic_slope, bio_ecosystem, math_stepper.
 * - 100% XSS-safe (strictly JSON parameters, zero eval/script injection), Dark & Light theme aware,
 *   auto-pauses when detached from DOM, respects prefers-reduced-motion.
 */
(function () {
  if (window.WaterTechAnimEngine) return;

  const API_ENDPOINT = window.WATERTECH_CHAT_ENDPOINT || "https://api.watertechexplained.tech";

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isLightTheme() {
    const de = document.documentElement;
    return de.getAttribute("data-theme") === "light" || de.getAttribute("data-wt-mode") === "light";
  }

  function prefersReducedMotion() {
    try {
      return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (_) {
      return false;
    }
  }

  function getPalette() {
    const light = isLightTheme();
    return {
      bg: light ? "#f8fafc" : "#071424",
      panel: light ? "#ffffff" : "#0d2038",
      wall: light ? "#334155" : "#64748b",
      grid: light ? "rgba(15,23,42,0.06)" : "rgba(148,163,184,0.09)",
      ink: light ? "#0f172a" : "#f1f5f9",
      muted: light ? "#475569" : "#94a3b8",
      waterTop: light ? "rgba(14,165,233,0.22)" : "rgba(56,189,248,0.24)",
      waterBot: light ? "rgba(2,132,199,0.40)" : "rgba(14,165,233,0.42)",
      sky: light ? "#0284c7" : "#38bdf8",
      ok: light ? "#059669" : "#34d399",
      warn: light ? "#d97706" : "#fbbf24",
      danger: light ? "#dc2626" : "#f87171",
      purp: light ? "#7c3aed" : "#a78bfa",
    };
  }

  function statusColor(pal, status) {
    if (status === "ok") return pal.ok;
    if (status === "warn") return pal.warn;
    if (status === "danger") return pal.danger;
    return pal.sky;
  }

  const STRINGS = {
    vi: {
      btn: "🎬 Minh họa động AI",
      loading: "🎬 AI đang dựng kịch bản hoạt họa 3 cảnh cho đúng đề bài này...",
      aiBadge: "✨ Hoạt họa AI 3 cảnh",
      offlineBadge: "⚡ Hoạt họa Offline",
      prev: "⏮ Trước",
      next: "Sau ⏭",
      play: "▶ Phát",
      pause: "⏸ Dừng",
      replay: "↻ Xem lại",
      stepOf: (i, n) => `Cảnh ${i}/${n}`,
    },
    en: {
      btn: "🎬 AI Visual Animation",
      loading: "🎬 AI is directing a 3-scene physics animation for this problem...",
      aiBadge: "✨ AI 3-Scene Animation",
      offlineBadge: "⚡ Offline Physics Engine",
      prev: "⏮ Prev",
      next: "Next ⏭",
      play: "▶ Play",
      pause: "⏸ Pause",
      replay: "↻ Replay",
      stepOf: (i, n) => `Scene ${i}/${n}`,
    },
    es: {
      btn: "🎬 Animación IA",
      loading: "🎬 La IA está creando una animación de 3 escenas para este problema...",
      aiBadge: "✨ Animación IA (3 escenas)",
      offlineBadge: "⚡ Motor Físico Offline",
      prev: "⏮ Ant.",
      next: "Sig. ⏭",
      play: "▶ Play",
      pause: "⏸ Pausa",
      replay: "↻ Repetir",
      stepOf: (i, n) => `Escena ${i}/${n}`,
    },
    ja: {
      btn: "🎬 AI 動画解説",
      loading: "🎬 AIがこの問題専用の3シーン物理アニメーションを作成中...",
      aiBadge: "✨ AI 3シーン解説",
      offlineBadge: "⚡ オフライン物理エンジン",
      prev: "⏮ 前へ",
      next: "次へ ⏭",
      play: "▶ 再生",
      pause: "⏸ 一時停止",
      replay: "↻ もう一度",
      stepOf: (i, n) => `シーン ${i}/${n}`,
    },
    zh: {
      btn: "🎬 AI 动态演示",
      loading: "🎬 AI 正在为本题编排 3 幕动态原理演示...",
      aiBadge: "✨ AI 3幕动态演示",
      offlineBadge: "⚡ 离线物理引擎",
      prev: "⏮ 上一幕",
      next: "下一幕 ⏭",
      play: "▶ 播放",
      pause: "⏸ 暂停",
      replay: "↻ 重播",
      stepOf: (i, n) => `第 ${i}/${n} 幕`,
    },
    ar: {
      btn: "🎬 رسوم متحركة AI",
      loading: "🎬 الذكاء الاصطناعي ينشئ رسماً متحركاً من 3 مشاهد لهذه المسألة...",
      aiBadge: "✨ رسوم متحركة AI",
      offlineBadge: "⚡ محرك فيزيائي أوفلاين",
      prev: "⏮ السابق",
      next: "التالي ⏭",
      play: "▶ تشغيل",
      pause: "⏸ إيقاف",
      replay: "↻ إعادة",
      stepOf: (i, n) => `مشهد ${i}/${n}`,
    },
  };

  function uiStr(lang) {
    return STRINGS[lang] || STRINGS.en;
  }

  /* ── Smart Local Storyboard Fallback (works 100% offline with real numbers from question) ── */
  function buildLocalStoryboard(ctx) {
    const lang = ctx.lang || "vi";
    const vi = lang === "vi";
    const q = String(ctx.question || "");
    const exp = String(ctx.explanation || "");
    const ans = String(ctx.correctText || ctx.answer || "");
    const text = (q + " " + exp + " " + ans).toLowerCase();
    const ch = String(ctx.chapterId || "");

    const rawSentences = exp
      .split(/(?<=[.!?;。])\s+|\n+|\s*:\s+|\s+—\s+|\s+(?=trong khi\b|whereas\b|while\b)/i)
      .map((s) => s.trim())
      .filter((s) => s.length > 8);
    const s1 = rawSentences[0] || (vi ? "Thiết lập thông số đầu vào và cơ chế cốt lõi của bài toán." : "Set up the given inputs and core physical mechanism.");
    const s2 = rawSentences[1] || (vi ? "Quan sát tương tác vật lý trực tiếp giữa các thành phần trong công trình." : "Observe the governing physical interaction inside the treatment unit.");
    const s3 = rawSentences[2] || (vi ? `Điểm chốt cần nhớ: ${ans}` : `Final verdict: ${ans}`);

    let engine = "math_stepper";
    let mode = "steps";
    if (/(đẩy nổi|buoyancy|trồi|npsh|xâm thực|cavitation|nước va|joukowsky)/.test(text)) {
      engine = "force_balance";
      mode = /(nước va|joukowsky)/.test(text) ? "hammer" : (/(npsh|xâm thực|cavitation)/.test(text) ? "npsh" : "buoyancy");
    } else if (/(sbr|decanter|chu kỳ|hầm bơm|wet well|điều hòa)/.test(text)) {
      engine = "tank_cycle";
      mode = /(sbr|decanter)/.test(text) ? "sbr" : "pump";
    } else if (/(lắng cát|grit|daf|tuyển nổi|uasb|bùn hạt|mbr|màng|ro |siêu lọc|uf )/.test(text)) {
      engine = "flow_particles";
      mode = /(daf|tuyển nổi)/.test(text) ? "daf" : (/(uasb|bùn hạt)/.test(text) ? "uasb" : (/(mbr|ro |màng|uf )/.test(text) ? "membrane" : "sink_float"));
    } else if (/(kiềm|7,14|7\.14|breakpoint|điểm gãy|fenton|va\/alk|axit béo|ph )/.test(text)) {
      engine = "chemical_balance";
      mode = /(breakpoint|clo)/.test(text) ? "breakpoint" : "alk";
    } else if (/(ép bùn|20 lần|20×|vfd|biến tần|n³|cô đặc|cf =|thu hồi)/.test(text)) {
      engine = "volume_scale";
      mode = /(vfd|biến tần|n³)/.test(text) ? "vfd" : (/(ro|cf|cô đặc|silica)/.test(text) ? "ro_cf" : "dewater");
    } else if (/(hgl|trắc dọc|manning|quả trứng|egg-shaped|cống|hazen)/.test(text)) {
      engine = "hydraulic_slope";
      mode = /(manning|quả trứng|cống|egg)/.test(text) ? "sewer" : "hgl";
    } else if (/(bùn nổi|rising|bulking|vi khuẩn sợi|svi|mbbr|giá thể|anoxic|thiếu khí|bùn hoạt tính)/.test(text)) {
      engine = "bio_ecosystem";
      mode = /(bùn nổi|rising)/.test(text) ? "rising" : (/(bulking|vi khuẩn sợi|svi)/.test(text) ? "bulking" : "mbbr");
    } else if (/(qcvn|tcvn|epa|title 22|coliform|lấy mẫu|composite|osha|không gian kín|khe nứt|aci 350)/.test(text)) {
      engine = "math_stepper"; mode = "steps";
    } else if (ch === "ch02") {
      engine = "flow_particles"; mode = "sink_float";
    } else if (ch === "ch04") {
      engine = "bio_ecosystem"; mode = "bulking";
    } else if (ch === "ch05") {
      engine = "chemical_balance"; mode = "alk";
    } else if (ch === "ch06") {
      engine = "volume_scale"; mode = "dewater";
    } else if (ch === "ch07") {
      engine = "flow_particles"; mode = "membrane";
    } else if (ch === "ch09") {
      engine = "hydraulic_slope"; mode = "hgl";
    } else {
      engine = "math_stepper"; mode = "steps";
    }

    const MODE_LABELS = {
      sink_float: vi ? "Tách cát 0,3 m/s" : "Grit 0.3 m/s",
      daf: vi ? "Bọt mịn DAF" : "DAF Bubbles",
      membrane: vi ? "Lọc màng MBR/RO" : "Membrane Flux",
      uasb: vi ? "Kỵ khí UASB" : "UASB Biogas",
      sbr: vi ? "Chu kỳ SBR" : "SBR Cycle",
      pump: vi ? "Hầm bơm / ĐH" : "Wet Well",
      buoyancy: vi ? "Đẩy nổi kết cấu" : "Uplift FoS",
      npsh: vi ? "Xâm thực NPSH" : "NPSH Margin",
      hammer: vi ? "Nước va áp lực" : "Water Hammer",
      alk: vi ? "Cân bằng Kiềm" : "Alkalinity",
      breakpoint: vi ? "Điểm gãy Clo" : "Breakpoint Cl₂",
      dewater: vi ? "Giảm thể tích bùn" : "Sludge Volume",
      vfd: vi ? "Biến tần P ∝ N³" : "VFD Cube Law",
      ro_cf: vi ? "Cô đặc màng RO" : "RO Recovery",
      hgl: vi ? "Trắc dọc HGL" : "HGL Profile",
      sewer: vi ? "Thủy lực cống" : "Sewer Flow",
      bulking: vi ? "Vi khuẩn sợi" : "Bulking SVI",
      rising: vi ? "Khử nitrat N₂" : "Rising N₂",
      mbbr: vi ? "Sinh khối MBBR" : "MBBR Biofilm",
      steps: vi ? "Biến đổi chuẩn" : "Step Check",
    };
    const modeLabel = MODE_LABELS[mode] || (vi ? "Cơ chế" : "Mechanism");

    const nums = (q + " " + ans).match(/\d+(?:[.,]\d+)?/g) || [];
    const n0 = parseFloat((nums[0] || "100").replace(",", ".")) || 100;
    const n1 = parseFloat((nums[1] || "50").replace(",", ".")) || 50;

    return {
      engine,
      title: (ctx.chapterTitle || (vi ? "Minh họa trực quan bài toán" : "Visual Problem Animation")).slice(0, 56),
      scenes: [
        {
          label: vi ? "Cảnh 1 · Thiết lập hiện trạng" : "Scene 1 · Initial State",
          caption: s1.slice(0, 175),
          formula: (q.slice(0, 74) + (q.length > 74 ? "…" : "")),
          metric: { name: vi ? "Dữ kiện" : "Input", value: (nums.slice(0, 2).join(" · ") || modeLabel), status: "info" },
          params: {
            level: 0.82, speed: 0.8, ratio: 1.0, mode,
            leftLabel: mode === "sink_float" ? (vi ? "Cát SG 2,65" : "Grit SG 2.65") : (vi ? "Ban đầu" : "Initial"),
            rightLabel: mode === "sink_float" ? (vi ? "Hữu cơ SG 1,05" : "Organics SG 1.05") : (vi ? "Ngưỡng chuẩn" : "Target"),
            leftVal: n0, rightVal: n1, unit: "",
            gaugeLabel: "State", gaugeVal: 0.45, gaugeMax: 1.0, gaugeSafe: 0.7,
            steps: [s1.slice(0, 82)],
          },
        },
        {
          label: vi ? "Cảnh 2 · Cơ chế & Tác động" : "Scene 2 · Mechanism in Action",
          caption: s2.slice(0, 175),
          formula: s2.slice(0, 82),
          metric: { name: vi ? "Cơ chế" : "Mechanism", value: modeLabel, status: "warn" },
          params: {
            level: 0.56, speed: 1.35, ratio: 0.45, mode,
            leftLabel: vi ? "Tác động" : "Driver", rightLabel: vi ? "Phản ứng" : "Response",
            leftVal: n0, rightVal: Math.max(n1, n0 * 0.72), unit: "",
            gaugeLabel: "Ratio", gaugeVal: 0.78, gaugeMax: 1.0, gaugeSafe: 0.7,
            steps: [s1.slice(0, 82), s2.slice(0, 82)],
          },
        },
        {
          label: vi ? "Cảnh 3 · Kết quả & Điểm chốt" : "Scene 3 · Final Verdict",
          caption: s3.slice(0, 175),
          formula: ans.slice(0, 85),
          metric: { name: vi ? "Đáp án" : "Result", value: ans.slice(0, 22), status: "ok" },
          params: {
            level: 0.34, speed: 1.0, ratio: 0.16, mode,
            leftLabel: vi ? "Trước" : "Before", rightLabel: vi ? "Sau" : "After",
            leftVal: n0, rightVal: n1, unit: "",
            gaugeLabel: "Final", gaugeVal: 0.92, gaugeMax: 1.0, gaugeSafe: 0.7,
            steps: [s1.slice(0, 82), s2.slice(0, 82), "✅ " + ans.slice(0, 76)],
          },
        },
      ],
    };
  }

  /* ── Canvas Drawing Helpers ── */
  function roundRect(c, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.arcTo(x + w, y, x + w, y + h, rr);
    c.arcTo(x + w, y + h, x, y + h, rr);
    c.arcTo(x, y + h, x, y, rr);
    c.arcTo(x, y, x + w, y, rr);
    c.closePath();
  }

  function drawArrow(c, x1, y1, x2, y2, color, lw) {
    c.save();
    c.strokeStyle = color;
    c.fillStyle = color;
    c.lineWidth = lw || 2.5;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const hl = 8 + (lw || 2.5);
    c.beginPath();
    c.moveTo(x2, y2);
    c.lineTo(x2 - hl * Math.cos(ang - 0.42), y2 - hl * Math.sin(ang - 0.42));
    c.lineTo(x2 - hl * Math.cos(ang + 0.42), y2 - hl * Math.sin(ang + 0.42));
    c.closePath();
    c.fill();
    c.restore();
  }

  function drawWaterFill(c, x, y, w, h, t, pal, waveAmp) {
    if (h <= 1) return;
    const grad = c.createLinearGradient(0, y, 0, y + h);
    grad.addColorStop(0, pal.waterTop);
    grad.addColorStop(1, pal.waterBot);
    c.save();
    c.beginPath();
    c.moveTo(x, y + h);
    c.lineTo(x, y);
    const amp = waveAmp || 2.5;
    for (let px = 0; px <= w; px += 12) {
      const wy = y + Math.sin(px * 0.045 + t * 3.2) * amp;
      c.lineTo(x + px, wy);
    }
    c.lineTo(x + w, y + h);
    c.closePath();
    c.fillStyle = grad;
    c.fill();
    c.strokeStyle = pal.sky;
    c.lineWidth = 1.6;
    c.beginPath();
    for (let px = 0; px <= w; px += 12) {
      const wy = y + Math.sin(px * 0.045 + t * 3.2) * amp;
      if (px === 0) c.moveTo(x + px, wy);
      else c.lineTo(x + px, wy);
    }
    c.stroke();
    c.restore();
  }

  /* ── 8 Specialized Physics & Math Frame Renderers (440×210 logical canvas) ── */
  function renderFrame(c, W, H, anim, sceneIdx, t, sceneProgress) {
    const pal = getPalette();
    const scene = anim.scenes[sceneIdx] || anim.scenes[0];
    const p = scene.params || {};
    const accent = statusColor(pal, scene.metric && scene.metric.status);

    // Background + subtle blueprint grid
    c.fillStyle = pal.bg;
    c.fillRect(0, 0, W, H);
    c.strokeStyle = pal.grid;
    c.lineWidth = 1;
    for (let gx = 24; gx < W; gx += 24) {
      c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, H); c.stroke();
    }
    for (let gy = 24; gy < H; gy += 24) {
      c.beginPath(); c.moveTo(0, gy); c.lineTo(W, gy); c.stroke();
    }

    const eng = anim.engine;
    const mode = p.mode || "";

    if (eng === "flow_particles") {
      // Cutaway basin (x: 42..398, y: 42..168)
      const bx = 42, by = 42, bw = 356, bh = 124;
      drawWaterFill(c, bx + 2, by + 18, bw - 4, bh - 20, t, pal, 2.2);
      // Basin walls
      c.strokeStyle = pal.wall; c.lineWidth = 3;
      c.beginPath();
      c.moveTo(bx, by); c.lineTo(bx, by + bh); c.lineTo(bx + bw, by + bh); c.lineTo(bx + bw, by);
      c.stroke();
      // Inlet & outlet arrows
      drawArrow(c, 8, by + 40, bx - 4, by + 40, pal.sky, 2.6);
      drawArrow(c, bx + bw + 4, by + 40, W - 8, by + 40, pal.ok, 2.6);

      const spd = (p.speed || 1.0) * 48;
      if (mode === "daf") {
        // Rising microbubbles pushing floc to top scum blanket
        c.fillStyle = "rgba(245,158,11,0.38)";
        c.fillRect(bx + 4, by + 14, bw - 8, 12);
        for (let i = 0; i < 24; i++) {
          const frac = ((t * 0.42 + i * 0.17) % 1);
          const px = bx + 20 + ((i * 53 + frac * 110) % (bw - 40));
          const py = by + bh - 10 - frac * (bh - 34);
          c.fillStyle = i % 3 === 0 ? pal.warn : pal.sky;
          c.beginPath(); c.arc(px, py, i % 3 === 0 ? 4.2 : 2.3, 0, Math.PI * 2); c.fill();
        }
      } else if (mode === "uasb") {
        // Granular sludge blanket + rising CH4 gas into 3-phase hood
        c.fillStyle = "rgba(139,92,246,0.28)";
        c.fillRect(bx + 4, by + bh - 46, bw - 8, 44);
        // 3-phase GLS hood
        c.strokeStyle = pal.purp; c.lineWidth = 2.4;
        c.beginPath(); c.moveTo(bx + 90, by + 46); c.lineTo(bx + bw / 2, by + 12); c.lineTo(bx + bw - 90, by + 46); c.stroke();
        for (let i = 0; i < 20; i++) {
          const frac = ((t * 0.45 * (p.speed || 1) + i * 0.19) % 1);
          const px = bx + 65 + ((i * 41) % (bw - 130));
          const py = by + bh - 14 - frac * (bh - 36);
          c.fillStyle = i % 2 === 0 ? pal.ok : pal.purp;
          c.beginPath(); c.arc(px, py, i % 2 === 0 ? 2.8 : 4.2, 0, Math.PI * 2); c.fill();
        }
      } else if (mode === "membrane") {
        // Vertical membrane barrier at center
        const mx = bx + bw * 0.56;
        c.strokeStyle = pal.purp; c.lineWidth = 4; c.setLineDash([6, 4]);
        c.beginPath(); c.moveTo(mx, by + 16); c.lineTo(mx, by + bh - 4); c.stroke();
        c.setLineDash([]);
        for (let i = 0; i < 20; i++) {
          const frac = ((t * 0.38 + i * 0.13) % 1);
          if (i % 3 === 0) {
            // Clean permeate passes through
            const px = bx + 12 + frac * (bw - 24);
            const py = by + 32 + ((i * 23) % 76);
            c.fillStyle = px > mx ? pal.ok : pal.sky;
            c.beginPath(); c.arc(px, py, 2.8, 0, Math.PI * 2); c.fill();
          } else {
            // Rejected solids/salts bounce back on feed side
            const px = bx + 14 + Math.min(0.92, frac * 1.15) * (mx - bx - 22);
            const py = by + 28 + ((i * 29 + frac * 30) % 82);
            c.fillStyle = pal.warn;
            c.beginPath(); c.arc(px, py, 3.8, 0, Math.PI * 2); c.fill();
          }
        }
      } else {
        // Grit / Primary settling: heavy amber particles sink, light green organics ride across
        for (let i = 0; i < 16; i++) {
          const frac = ((t * 0.34 * (p.speed || 1) + i * 0.16) % 1);
          const px = bx + 12 + frac * (bw - 24);
          if (i % 2 === 0) {
            // Heavy grit sinks parabolically
            const py = by + 34 + Math.min(1, frac * 1.35) * (bh - 42);
            c.fillStyle = pal.warn;
            c.beginPath(); c.arc(px, py, 4.3, 0, Math.PI * 2); c.fill();
          } else {
            // Light organic floats through
            const py = by + 38 + Math.sin(frac * 6 + i) * 10;
            c.fillStyle = pal.ok;
            c.beginPath(); c.arc(px, py, 3.3, 0, Math.PI * 2); c.fill();
          }
        }
      }
      // Clean legend strip at bottom
      c.fillStyle = pal.muted; c.font = "700 11px system-ui, sans-serif"; c.textAlign = "center";
      c.fillText((p.leftLabel || "Influent") + "   →   " + (p.rightLabel || "Effluent"), W / 2, H - 14);

    } else if (eng === "tank_cycle") {
      // SBR / Wet well level animation + side flow surge meter
      const bx = 34, by = 36, bw = 216, bh = 136;
      const lvl = Math.max(0.15, Math.min(0.92, (p.level || 0.6) - Math.sin(t * 1.5) * 0.04));
      const wh = (bh - 16) * lvl;
      drawWaterFill(c, bx + 2, by + bh - wh, bw - 4, wh - 2, t, pal, 2.4);
      // TWL / BWL dashed reference lines
      c.strokeStyle = pal.muted; c.lineWidth = 1; c.setLineDash([4, 4]);
      c.beginPath(); c.moveTo(bx + 4, by + 24); c.lineTo(bx + bw - 4, by + 24); c.stroke();
      c.beginPath(); c.moveTo(bx + 4, by + bh - 40); c.lineTo(bx + bw - 4, by + bh - 40); c.stroke();
      c.setLineDash([]);
      c.fillStyle = pal.muted; c.font = "700 9.5px system-ui, sans-serif"; c.textAlign = "left";
      c.fillText("TWL", bx + 8, by + 20);
      c.fillText("BWL", bx + 8, by + bh - 44);
      // Basin walls
      c.strokeStyle = pal.wall; c.lineWidth = 3;
      c.beginPath(); c.moveTo(bx, by); c.lineTo(bx, by + bh); c.lineTo(bx + bw, by + bh); c.lineTo(bx + bw, by); c.stroke();
      // Decanter discharge jet when sceneIdx >= 1
      if (sceneIdx >= 1) {
        const jy = by + bh - wh + 8;
        drawArrow(c, bx + bw - 14, jy, bx + bw + 26, jy, accent, 3.2);
      }
      // Side Surge / Flow Comparison Bars (right side)
      const rx = 286, rw = 128;
      const vL = Math.max(1, p.leftVal || 150);
      const vR = Math.max(1, p.rightVal || 375);
      const vMax = Math.max(vL, vR, 1);
      const hL = 94 * (vL / vMax);
      const hR = 94 * (vR / vMax) * Math.min(1, 0.35 + sceneProgress * 1.4);
      roundRect(c, rx + 8, by + bh - hL, 42, hL, 6); c.fillStyle = pal.sky; c.fill();
      roundRect(c, rx + 68, by + bh - hR, 42, hR, 6); c.fillStyle = accent; c.fill();
      c.fillStyle = pal.ink; c.font = "800 10.5px system-ui, sans-serif"; c.textAlign = "center";
      c.fillText(p.leftLabel || "Q_avg", rx + 29, H - 14);
      c.fillText(p.rightLabel || "Q_peak", rx + 89, H - 14);
      c.fillText(String(vL), rx + 29, by + bh - hL - 6);
      c.fillText(String(vR), rx + 89, by + bh - hR - 6);

    } else if (eng === "force_balance") {
      if (mode === "hammer") {
        // Horizontal pipe + closing valve + bouncing pressure shockwave
        const px = 28, py = 74, pw = 340, ph = 42;
        c.fillStyle = pal.waterTop; c.fillRect(px, py, pw, ph);
        c.strokeStyle = pal.wall; c.lineWidth = 3;
        c.strokeRect(px, py, pw, ph);
        // Valve gate closing on right
        const closeFrac = sceneIdx === 0 ? 0.2 : 1.0;
        c.fillStyle = pal.danger;
        c.fillRect(px + pw - 8, py - 8, 12, ph * closeFrac + 8);
        // Shock wave traveling left from closed valve
        const waveX = px + pw - 16 - ((t * 170) % (pw - 26));
        c.fillStyle = "rgba(239,68,68,0.34)";
        c.fillRect(waveX, py + 2, 26, ph - 4);
        drawArrow(c, waveX + 26, py + ph / 2, Math.max(px + 12, waveX - 18), py + ph / 2, pal.danger, 3);
        c.fillStyle = pal.ink; c.font = "800 12px system-ui, sans-serif"; c.textAlign = "center";
        c.fillText(scene.formula || "ΔH = a·Δv / g", W / 2, 46);
      } else {
        // Buried tank buoyancy or NPSH opposing force balance
        const vL = Math.max(1, p.leftVal || 2200);
        const vR = Math.max(1, p.rightVal || 2354);
        const unsafe = (scene.metric && scene.metric.status === "danger") || (mode === "buoyancy" && vR > vL);
        const lift = unsafe ? Math.sin(t * 5) * 4 - 6 : 0;
        // Groundwater line
        drawWaterFill(c, 22, 62, 232, 118, t, pal, 1.8);
        // Tank box
        const tx = 72, ty = 64 + lift, tw = 132, th = 72;
        roundRect(c, tx, ty, tw, th, 6);
        c.fillStyle = pal.panel; c.fill();
        c.strokeStyle = unsafe ? pal.danger : pal.ok; c.lineWidth = 3; c.stroke();
        // Downward W arrow & Upward Fb arrow
        drawArrow(c, tx + tw / 2, 20, tx + tw / 2, ty + 18, pal.ok, 3.5);
        drawArrow(c, tx + tw / 2, 186, tx + tw / 2, ty + th + 2, unsafe ? pal.danger : pal.warn, 4);
        c.fillStyle = pal.ink; c.font = "800 11px system-ui, sans-serif"; c.textAlign = "center";
        c.fillText(p.leftLabel || `↓ ${vL}`, tx + tw / 2, ty + 42);
        c.fillStyle = unsafe ? pal.danger : pal.warn;
        c.fillText(p.rightLabel || `↑ ${vR}`, tx + tw / 2, 199);

        // Right-side Safety Factor Gauge
        const gx = 282, gy = 48, gw = 134, gh = 112;
        roundRect(c, gx, gy, gw, gh, 10); c.fillStyle = pal.panel; c.fill();
        c.strokeStyle = pal.wall; c.lineWidth = 1.4; c.stroke();
        const gMax = Math.max(0.1, p.gaugeMax || 2.0);
        const gVal = Math.min(gMax, Math.max(0, p.gaugeVal || (vL / Math.max(1, vR))));
        const gSafe = Math.min(gMax, Math.max(0, p.gaugeSafe || 1.2));
        c.fillStyle = pal.muted; c.font = "700 11px system-ui, sans-serif"; c.textAlign = "center";
        c.fillText(p.gaugeLabel || "Safety Factor", gx + gw / 2, gy + 24);
        c.fillStyle = accent; c.font = "900 22px system-ui, sans-serif";
        c.fillText(String(Number(gVal).toFixed(2)), gx + gw / 2, gy + 58);
        // Horizontal meter
        const mx = gx + 14, mw = gw - 28, my = gy + 78;
        roundRect(c, mx, my, mw, 12, 6); c.fillStyle = pal.grid; c.fill();
        roundRect(c, mx, my, Math.max(8, mw * (gVal / gMax)), 12, 6); c.fillStyle = accent; c.fill();
        const sx = mx + mw * (gSafe / gMax);
        c.strokeStyle = pal.ink; c.lineWidth = 2;
        c.beginPath(); c.moveTo(sx, my - 4); c.lineTo(sx, my + 16); c.stroke();
        c.fillStyle = pal.muted; c.font = "700 9.5px system-ui, sans-serif";
        c.fillText(`Min ${gSafe}`, sx, my + 27);
      }

    } else if (eng === "chemical_balance") {
      // Dual animated chemical column + live pH/ratio meter
      const vL = Math.max(0, p.leftVal || 180);
      const vR = Math.max(0, p.rightVal || 120);
      const vMax = Math.max(vL, vR, 1);
      const pulse = Math.sin(t * 2.5) * 0.03;
      const fL = Math.max(0.08, Math.min(1, (vL / vMax) + pulse));
      const fR = Math.max(0.08, Math.min(1, (vR / vMax) - pulse));
      const drawCol = (x, frac, col, lbl, val) => {
        roundRect(c, x, 38, 84, 122, 10); c.fillStyle = pal.panel; c.fill();
        c.strokeStyle = pal.wall; c.lineWidth = 2; c.stroke();
        const fh = 114 * frac;
        roundRect(c, x + 4, 38 + 118 - fh, 76, fh, 7); c.fillStyle = col; c.globalAlpha = 0.78; c.fill(); c.globalAlpha = 1;
        c.fillStyle = pal.ink; c.font = "800 12px system-ui, sans-serif"; c.textAlign = "center";
        c.fillText(String(val) + (p.unit ? " " + p.unit : ""), x + 42, 28);
        c.fillStyle = pal.muted; c.font = "700 10.5px system-ui, sans-serif";
        c.fillText(lbl, x + 42, 178);
      };
      drawCol(38, fL, pal.sky, p.leftLabel || "Buffer / Alk", vL);
      drawCol(150, fR, accent, p.rightLabel || "Demand / Consumed", vR);
      // Right dial card
      const dx = 268, dy = 38, dw = 148, dh = 122;
      roundRect(c, dx, dy, dw, dh, 12); c.fillStyle = pal.panel; c.fill();
      c.strokeStyle = accent; c.lineWidth = 2; c.stroke();
      c.fillStyle = pal.muted; c.font = "700 11px system-ui, sans-serif"; c.textAlign = "center";
      c.fillText((scene.metric && scene.metric.name) || p.gaugeLabel || "pH / Balance", dx + dw / 2, dy + 28);
      c.fillStyle = accent; c.font = "900 20px system-ui, sans-serif";
      c.fillText((scene.metric && scene.metric.value) || String(p.gaugeVal || ""), dx + dw / 2, dy + 68);
      // Color bar
      const bx = dx + 14, bw = dw - 28, by = dy + 88;
      c.fillStyle = pal.danger; c.fillRect(bx, by, bw * 0.3, 10);
      c.fillStyle = pal.warn; c.fillRect(bx + bw * 0.3, by, bw * 0.25, 10);
      c.fillStyle = pal.ok; c.fillRect(bx + bw * 0.55, by, bw * 0.45, 10);
      const fracG = Math.max(0.05, Math.min(0.95, (p.gaugeVal || 6.5) / Math.max(0.1, p.gaugeMax || 10)));
      c.fillStyle = pal.ink;
      c.beginPath(); c.arc(bx + bw * fracG, by + 5, 6.5, 0, Math.PI * 2); c.fill();

    } else if (eng === "volume_scale") {
      // Morphing volume / power / concentration blocks (e.g. 20x sludge cut, VFD cube law, RO CF)
      const vL = Math.max(0.01, p.leftVal || 100);
      const vR = Math.max(0.01, p.rightVal || 5);
      const vMax = Math.max(vL, vR);
      const sL = Math.max(24, 118 * Math.sqrt(vL / vMax));
      const animFrac = Math.min(1, 0.2 + sceneProgress * 1.4);
      const sRTarget = Math.max(20, 118 * Math.sqrt(vR / vMax));
      const sR = sL + (sRTarget - sL) * animFrac;
      const baseY = 166;
      // Left block
      roundRect(c, 52, baseY - sL, sL, sL, 10);
      c.fillStyle = "rgba(14,165,233,0.28)"; c.fill();
      c.strokeStyle = pal.sky; c.lineWidth = 2.4; c.stroke();
      c.fillStyle = pal.ink; c.font = "800 13px system-ui, sans-serif"; c.textAlign = "center";
      c.fillText(`${vL}${p.unit ? " " + p.unit : ""}`, 52 + sL / 2, baseY - sL - 10);
      c.fillStyle = pal.muted; c.font = "700 11px system-ui, sans-serif";
      c.fillText(p.leftLabel || "Before", 52 + sL / 2, baseY + 18);
      // Arrow
      drawArrow(c, 196, 108, 246, 108, accent, 3.2);
      // Right block
      const rx = 272;
      roundRect(c, rx, baseY - sR, sR, sR, 10);
      c.fillStyle = accent; c.globalAlpha = 0.28; c.fill(); c.globalAlpha = 1;
      c.strokeStyle = accent; c.lineWidth = 2.6; c.stroke();
      c.fillStyle = accent; c.font = "900 14px system-ui, sans-serif"; c.textAlign = "center";
      c.fillText(`${vR}${p.unit ? " " + p.unit : ""}`, rx + sR / 2, baseY - sR - 10);
      c.fillStyle = pal.muted; c.font = "700 11px system-ui, sans-serif";
      c.fillText(p.rightLabel || "After", rx + sR / 2, baseY + 18);

    } else if (eng === "hydraulic_slope") {
      if (mode === "sewer") {
        // Circular gravity sewer cross-section showing fill depth h/D + velocity
        const cx = 148, cy = 108, r = 68;
        const fill = Math.max(0.12, Math.min(0.95, p.level || 0.7));
        c.save();
        c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.clip();
        drawWaterFill(c, cx - r, cy + r - fill * 2 * r, 2 * r, fill * 2 * r, t, pal, 2);
        c.restore();
        c.strokeStyle = pal.wall; c.lineWidth = 4;
        c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
        c.fillStyle = pal.ink; c.font = "800 12px system-ui, sans-serif"; c.textAlign = "center";
        c.fillText(`h/D = ${fill.toFixed(2)}`, cx, cy + 4);
        // Right velocity/slope card
        roundRect(c, 252, 44, 162, 122, 12); c.fillStyle = pal.panel; c.fill();
        c.strokeStyle = accent; c.lineWidth = 2; c.stroke();
        c.fillStyle = pal.muted; c.font = "700 11px system-ui, sans-serif";
        c.fillText((scene.metric && scene.metric.name) || "Manning Flow", 333, 72);
        c.fillStyle = accent; c.font = "900 19px system-ui, sans-serif";
        c.fillText((scene.metric && scene.metric.value) || "v ≥ 0.7 m/s", 333, 108);
        c.fillStyle = pal.muted; c.font = "600 10.5px system-ui, sans-serif";
        c.fillText(p.rightLabel || "Self-cleansing check", 333, 142);
      } else {
        // 4-step Plant HGL staircase + upstream back-calculation arrow
        const pts = [[36, 56], [122, 56], [130, 82], [214, 82], [222, 110], [306, 110], [314, 138], [402, 138]];
        c.fillStyle = pal.waterTop;
        c.beginPath();
        c.moveTo(36, 174);
        pts.forEach(([x, y]) => c.lineTo(x, y));
        c.lineTo(402, 174); c.closePath(); c.fill();
        c.strokeStyle = pal.sky; c.lineWidth = 3;
        c.beginPath();
        pts.forEach(([x, y], i) => i === 0 ? c.moveTo(x, y) : c.lineTo(x, y));
        c.stroke();
        // Moving HGL calculation dot moving upstream (right -> left)
        const uFrac = (t * 0.25) % 1;
        const dx = 400 - uFrac * 360;
        const dy = 138 - uFrac * 82;
        c.fillStyle = accent;
        c.beginPath(); c.arc(dx, dy, 6, 0, Math.PI * 2); c.fill();
        drawArrow(c, 378, 30, 62, 30, accent, 2.5);
        c.fillStyle = pal.ink; c.font = "800 11px system-ui, sans-serif"; c.textAlign = "center";
        c.fillText(p.leftLabel || "← Back-calculate HGL upstream from Outfall Flood Level", W / 2, 22);
        const labels = ["Aerotank", "Clarifier II", "Disinfection", "Outfall"];
        [78, 172, 264, 358].forEach((lx, i) => {
          c.fillStyle = pal.muted; c.font = "700 10px system-ui, sans-serif";
          c.fillText(labels[i], lx, 190);
        });
      }

    } else if (eng === "bio_ecosystem") {
      // Biological clarifier / floc / N2 rising / filamentous bulking / MBBR
      const bx = 46, by = 34, bw = 348, bh = 136;
      drawWaterFill(c, bx + 2, by + 16, bw - 4, bh - 18, t, pal, 2);
      c.strokeStyle = pal.wall; c.lineWidth = 3;
      c.beginPath(); c.moveTo(bx, by); c.lineTo(bx, by + bh); c.lineTo(bx + bw, by + bh); c.lineTo(bx + bw, by); c.stroke();
      if (mode === "rising") {
        // Sludge blanket at bottom + N2 bubbles lifting dark clumps upward!
        c.fillStyle = "rgba(51,65,85,0.58)";
        c.fillRect(bx + 4, by + bh - 34, bw - 8, 32);
        for (let i = 0; i < 12; i++) {
          const frac = ((t * 0.35 + i * 0.19) % 1);
          const cx = bx + 30 + ((i * 57) % (bw - 60));
          const cy = by + bh - 26 - frac * (bh - 52);
          c.fillStyle = "#334155";
          c.beginPath(); c.arc(cx, cy, 7.5, 0, Math.PI * 2); c.fill();
          c.fillStyle = pal.sky;
          c.beginPath(); c.arc(cx + 5, cy - 6, 3, 0, Math.PI * 2); c.fill();
        }
      } else if (mode === "bulking") {
        // High expanded sludge blanket + filamentous strands
        c.fillStyle = "rgba(245,158,11,0.22)";
        c.fillRect(bx + 4, by + 40, bw - 8, bh - 42);
        c.strokeStyle = pal.warn; c.lineWidth = 1.6;
        for (let i = 0; i < 18; i++) {
          const sx = bx + 24 + ((i * 39) % (bw - 48));
          const sy = by + 56 + ((i * 23) % 78) + Math.sin(t * 2 + i) * 4;
          c.beginPath();
          c.moveTo(sx - 18, sy - 6);
          c.quadraticCurveTo(sx, sy + 10, sx + 18, sy - 5);
          c.stroke();
        }
      } else {
        // Healthy compact settling or MBBR swirling media
        for (let i = 0; i < 18; i++) {
          const ang = t * 1.4 + i * 0.7;
          const cx = bx + 42 + ((i * 47) % (bw - 84)) + Math.cos(ang) * 8;
          const cy = by + 52 + ((i * 29) % 86) + Math.sin(ang) * 6;
          c.strokeStyle = pal.ok; c.lineWidth = 2.2;
          c.beginPath(); c.arc(cx, cy, 6.5, 0, Math.PI * 2); c.stroke();
        }
      }
      c.fillStyle = pal.ink; c.font = "800 11px system-ui, sans-serif"; c.textAlign = "center";
      c.fillText((scene.metric && scene.metric.name ? scene.metric.name + ": " + scene.metric.value : p.rightLabel || ""), W / 2, H - 12);

    } else {
      // math_stepper (3Blue1Brown-style animated step-by-step equation stage)
      const steps = Array.isArray(p.steps) && p.steps.length
        ? p.steps
        : [scene.formula || scene.caption || ""];
      const padX = 24;
      const boxW = W - padX * 2;
      const rowH = Math.min(48, Math.floor(156 / Math.max(1, steps.length)) - 6);
      const startY = 26;
      steps.forEach((st, idx) => {
        const reveal = Math.min(1, Math.max(0, (sceneProgress * 2.2) - idx * 0.32));
        const y = startY + idx * (rowH + 10) + (1 - reveal) * 14;
        const isLast = idx === steps.length - 1;
        c.save();
        c.globalAlpha = Math.max(0.15, reveal);
        roundRect(c, padX, y, boxW, rowH, 10);
        c.fillStyle = isLast ? pal.panel : pal.panel;
        c.fill();
        c.strokeStyle = isLast ? accent : pal.wall;
        c.lineWidth = isLast ? 2.4 : 1.4;
        c.stroke();
        // Step index badge
        roundRect(c, padX + 8, y + (rowH - 22) / 2, 24, 22, 6);
        c.fillStyle = isLast ? accent : pal.sky;
        c.fill();
        c.fillStyle = "#ffffff"; c.font = "900 11px system-ui, sans-serif"; c.textAlign = "center";
        c.fillText(String(idx + 1), padX + 20, y + rowH / 2 + 4);
        // Step text (clipped cleanly to width)
        c.fillStyle = isLast ? accent : pal.ink;
        c.font = (isLast ? "800 " : "700 ") + "12.5px system-ui, sans-serif";
        c.textAlign = "left";
        let txt = String(st || "");
        while (txt.length > 10 && c.measureText(txt).width > boxW - 52) {
          txt = txt.slice(0, -2) + "…";
        }
        c.fillText(txt, padX + 42, y + rowH / 2 + 4.5);
        c.restore();
      });
    }
  }

  /* ── Mount Interactive 60fps Animation Player into Host Slot ── */
  function renderPlayer(hostEl, anim, lang, isAiDirected, fallbackReason, retryCtx) {
    const s = uiStr(lang);
    const vi = lang === "vi";
    const total = anim.scenes.length;
    let idx = 0;
    let playing = !prefersReducedMotion();
    let rafId = null;
    let sceneStartMs = performance.now();
    const SCENE_MS = 4800;

    const reasonMap = {
      offline: vi ? "Đang offline" : "Offline",
      timeout: vi ? "Mạng/VPN chậm" : "Timeout",
      network: vi ? "Mạng/VPN chưa tới API" : "API unreachable",
      rate_limited: vi ? "Hết lượt AI hôm nay" : "Daily AI limit",
    };
    const reasonText = !isAiDirected && fallbackReason
      ? (reasonMap[fallbackReason] || String(fallbackReason).slice(0, 28))
      : "";

    hostEl.innerHTML = `
      <div class="wt-anim-player">
        <div class="wt-anim-top">
          <div class="wt-anim-title-wrap">
            <span class="wt-anim-badge ${isAiDirected ? "ai" : "off"}">${esc(isAiDirected ? s.aiBadge : s.offlineBadge)}</span>
            ${reasonText ? `<span class="wt-anim-reason">${esc(reasonText)}</span>` : ""}
            ${!isAiDirected && retryCtx ? `<button type="button" class="wt-anim-retry" data-anim-retry-ai="1">${vi ? "↻ Thử AI Online" : "↻ Retry AI"}</button>` : ""}
            <strong class="wt-anim-title">${esc(anim.title || "")}</strong>
          </div>
          <div style="display:inline-flex;align-items:center;gap:6px;">
            <span class="wt-anim-metric" data-anim-metric="1"></span>
            <button type="button" class="wt-anim-close" data-anim-close="1" aria-label="${vi ? "Đóng hoạt họa" : "Close animation"}">✕</button>
          </div>
        </div>
        <div class="wt-anim-stage">
          <canvas class="wt-anim-canvas" width="440" height="210"></canvas>
        </div>
        <div class="wt-anim-dots" data-anim-dots="1">
          ${anim.scenes.map((_, i) => `<button type="button" class="wt-anim-dot ${i === 0 ? "active" : ""}" data-anim-jump="${i}" aria-label="Scene ${i + 1}"></button>`).join("")}
        </div>
        <div class="wt-anim-meta">
          <div class="wt-anim-step-lbl" data-anim-step="1"></div>
          <div class="wt-anim-caption" data-anim-caption="1"></div>
          <div class="wt-anim-formula" data-anim-formula="1"></div>
        </div>
        <div class="wt-anim-ctrl">
          <button type="button" class="btn" data-anim-prev="1" style="padding:5px 10px;font-size:12px;">${esc(s.prev)}</button>
          <button type="button" class="btn btn-primary" data-anim-play="1" style="padding:5px 12px;font-size:12px;">${esc(playing ? s.pause : s.play)}</button>
          <button type="button" class="btn" data-anim-next="1" style="padding:5px 10px;font-size:12px;">${esc(s.next)}</button>
          <button type="button" class="btn" data-anim-replay="1" style="padding:5px 10px;font-size:12px;">${esc(s.replay)}</button>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector(".wt-anim-canvas");
    canvas.dataset.wtThemeNative = "1";
    const ctx2d = canvas.getContext("2d");
    const metricEl = hostEl.querySelector("[data-anim-metric]");
    const stepEl = hostEl.querySelector("[data-anim-step]");
    const capEl = hostEl.querySelector("[data-anim-caption]");
    const formEl = hostEl.querySelector("[data-anim-formula]");
    const playBtn = hostEl.querySelector("[data-anim-play]");
    const dots = Array.from(hostEl.querySelectorAll("[data-anim-jump]"));

    const LOGICAL_W = 440;
    const LOGICAL_H = 210;
    let resizeObs = null;

    function syncCanvasResolution(redrawNow) {
      const rect = (canvas.parentElement || canvas).getBoundingClientRect();
      const cssW = Math.max(LOGICAL_W, Math.round((rect && rect.width) || 680));
      const cssH = Math.max(LOGICAL_H, Math.round(cssW * (LOGICAL_H / LOGICAL_W)));
      const dpr = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
      const nw = Math.round(cssW * dpr);
      const nh = Math.round(cssH * dpr);
      if (canvas.width !== nw || canvas.height !== nh) {
        canvas.width = nw;
        canvas.height = nh;
      }
      ctx2d.setTransform(nw / LOGICAL_W, 0, 0, nh / LOGICAL_H, 0, 0);
      ctx2d.imageSmoothingEnabled = true;
      if (redrawNow) {
        const prog = Math.min(1, (performance.now() - sceneStartMs) / 1400);
        renderFrame(ctx2d, LOGICAL_W, LOGICAL_H, anim, idx, performance.now() / 1000, playing ? prog : 1.0);
      }
    }

    syncCanvasResolution(false);
    if (typeof ResizeObserver === "function") {
      let roRaf = 0;
      resizeObs = new ResizeObserver(() => {
        if (!hostEl.isConnected || !canvas.isConnected) {
          try { resizeObs.disconnect(); } catch (_) {}
          return;
        }
        if (roRaf) return;
        roRaf = requestAnimationFrame(() => {
          roRaf = 0;
          syncCanvasResolution(true);
        });
      });
      resizeObs.observe(canvas.parentElement || canvas);
    }
    const onThemeRedraw = () => {
      if (!hostEl.isConnected || !canvas.isConnected) {
        window.removeEventListener("watertech:themechange", onThemeRedraw);
        return;
      }
      syncCanvasResolution(true);
    };
    window.addEventListener("watertech:themechange", onThemeRedraw);

    function syncSceneText() {
      const sc = anim.scenes[idx] || anim.scenes[0];
      stepEl.textContent = `${s.stepOf(idx + 1, total)} · ${sc.label || ""}`;
      capEl.textContent = sc.caption || "";
      if (sc.formula) {
        formEl.style.display = "block";
        formEl.textContent = sc.formula;
      } else {
        formEl.style.display = "none";
      }
      if (sc.metric && sc.metric.value) {
        metricEl.style.display = "inline-flex";
        metricEl.className = `wt-anim-metric st-${sc.metric.status || "info"}`;
        metricEl.textContent = sc.metric.name ? `${sc.metric.name}: ${sc.metric.value}` : sc.metric.value;
      } else {
        metricEl.style.display = "none";
      }
      dots.forEach((d, i) => d.classList.toggle("active", i === idx));
      playBtn.textContent = playing ? s.pause : s.play;
    }

    function goScene(nextIdx) {
      idx = (nextIdx + total) % total;
      sceneStartMs = performance.now();
      syncSceneText();
      if (!playing) {
        renderFrame(ctx2d, LOGICAL_W, LOGICAL_H, anim, idx, 1.2, 1.0);
      }
    }

    hostEl.querySelector("[data-anim-prev]").addEventListener("click", () => goScene(idx - 1));
    hostEl.querySelector("[data-anim-next]").addEventListener("click", () => goScene(idx + 1));
    const closeBtn = hostEl.querySelector("[data-anim-close]");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        playing = false;
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        if (resizeObs) { try { resizeObs.disconnect(); } catch (_) {} resizeObs = null; }
        window.removeEventListener("watertech:themechange", onThemeRedraw);
        hostEl.innerHTML = "";
        hostEl.style.display = "none";
      });
    }
    const retryAiBtn = hostEl.querySelector("[data-anim-retry-ai]");
    if (retryAiBtn && retryCtx) {
      retryAiBtn.addEventListener("click", () => launchAnimation(hostEl, Object.assign({}, retryCtx, { _forceOnline: true })));
    }
    hostEl.querySelector("[data-anim-replay]").addEventListener("click", () => {
      playing = true;
      goScene(0);
      ensureLoop();
    });
    playBtn.addEventListener("click", () => {
      playing = !playing;
      sceneStartMs = performance.now();
      syncSceneText();
      if (playing) ensureLoop();
    });
    dots.forEach((d, i) => d.addEventListener("click", () => goScene(i)));

    function tick(now) {
      if (!hostEl.isConnected || !canvas.isConnected) {
        rafId = null;
        return;
      }
      const elapsed = now - sceneStartMs;
      if (playing && elapsed >= SCENE_MS) {
        if (idx + 1 < total) {
          idx++;
          sceneStartMs = now;
          syncSceneText();
        } else {
          // Loop softly back to scene 0
          idx = 0;
          sceneStartMs = now;
          syncSceneText();
        }
      }
      const prog = Math.min(1, (now - sceneStartMs) / 1400);
      renderFrame(ctx2d, LOGICAL_W, LOGICAL_H, anim, idx, now / 1000, prog);
      if (playing) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function ensureLoop() {
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    syncSceneText();
    renderFrame(ctx2d, LOGICAL_W, LOGICAL_H, anim, idx, 0.4, 1.0);
    if (playing) ensureLoop();
  }

  /* ── Public Launcher: Fetch AI Storyboard (or Smart Offline Fallback) & Render ── */
  async function launchAnimation(hostEl, ctx) {
    if (!hostEl) return;
    const lang = ctx.lang || "vi";
    const s = uiStr(lang);
    hostEl.style.display = "block";
    hostEl.innerHTML = `<div class="wt-anim-loading">${esc(s.loading)}</div>`;

    const proKey = (localStorage.getItem("wt_pro_key") || "").trim();
    const deviceId = (localStorage.getItem("wt_device_id") || "wt_anim_dev").trim();
    let anim = null;
    let isAiDirected = false;
    let fallbackReason = "";

    const fetchFn = (() => {
      try {
        if (window.top && window.top !== window && typeof window.top.fetch === "function" && window.top.__WT_TAURI_BRIDGE__) {
          return window.top.fetch.bind(window.top);
        }
      } catch (_) {}
      return window.fetch.bind(window);
    })();

    const hasNativeBridge = (() => {
      try {
        return Boolean(window.__WT_TAURI_BRIDGE__ || (window.top && window.top.__WT_TAURI_BRIDGE__));
      } catch (_) {
        return Boolean(window.__WT_TAURI_BRIDGE__);
      }
    })();

    // Always try API on native bridge (Android WebView VPN often falsely reports navigator.onLine=false)
    // or when user explicitly taps Retry. Truly offline Rust calls fail in <150ms.
    if (hasNativeBridge || (ctx && ctx._forceOnline) || navigator.onLine !== false) {
      let timerId = null;
      try {
        const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
        if (ctrl) timerId = setTimeout(() => ctrl.abort(), 32000);
        const res = await fetchFn(API_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: ctrl ? ctrl.signal : undefined,
          body: JSON.stringify({
            action: "tutor_animation",
            question: ctx.question || "",
            chapter: ctx.chapterTitle || "",
            correct_answer: ctx.correctText || ctx.answer || "",
            wrong_choice: ctx.isWrong ? (ctx.pickedText || "") : "",
            explanation: ctx.explanation || "",
            lang,
            pro_key: proKey,
            device_id: deviceId,
          }),
        });
        if (timerId) clearTimeout(timerId);
        const data = await res.json();
        if (res.ok && data && data.ok && data.animation && Array.isArray(data.animation.scenes) && data.animation.scenes.length) {
          anim = data.animation;
          isAiDirected = true;
        } else if (res.status === 429 || (data && data.rate_limited)) {
          fallbackReason = "rate_limited";
        } else if (!res.ok) {
          fallbackReason = `HTTP ${res.status}`;
        } else {
          fallbackReason = "fallback";
        }
      } catch (err) {
        if (timerId) clearTimeout(timerId);
        const msg = String((err && err.message) || "");
        fallbackReason = /abort|timeout/i.test(msg) ? "timeout" : "network";
      }
    } else {
      fallbackReason = "offline";
    }

    if (!anim) {
      anim = buildLocalStoryboard(ctx);
      isAiDirected = false;
    }

    renderPlayer(hostEl, anim, lang, isAiDirected, fallbackReason, ctx);
  }

  window.WaterTechAnimEngine = {
    launch: launchAnimation,
    buildLocalStoryboard,
    getUi: uiStr,
  };
})();

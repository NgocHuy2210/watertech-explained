/**
 * WaterTech Explained — Sculta 3D Parametric CAD Web Worker (MIT Sculta WASM)
 *
 * Lazily downloads & compiles `assets/wasm/sculta.wasm?v=1` (~1.25 MB gzipped)
 * ONLY when the user clicks an Export 3D action, keeping initial page load at
 * 0 bytes and keeping main-thread INP responsive (< 50 ms) during B-Rep boolean
 * compilation and STEP / GLB / STL / SVG export.
 */
import { loadSculta } from "./wasm/sculta_edge.mjs?v=1";

const WASM_URL = "./wasm/sculta.wasm?v=1";

let enginePromise = null;
let lastCode = "";
let lastStats = null;

async function getEngine(postProgress) {
  if (!enginePromise) {
    if (postProgress) postProgress("loading_wasm");
    const t0 = performance.now();
    enginePromise = loadSculta(fetch(WASM_URL)).then((eng) => {
      if (postProgress) postProgress("wasm_ready", Math.round(performance.now() - t0));
      return eng;
    }).catch((err) => {
      enginePromise = null;
      throw err;
    });
  }
  return enginePromise;
}

function summarizeObservation(obs) {
  const parts = obs && obs.parts ? obs.parts : {};
  const names = Object.keys(parts);
  let totalConcreteM3 = 0;
  let totalWaterM3 = 0;
  let totalTris = 0;
  let allWatertight = true;
  let nonManifold = 0;
  let boundaryEdges = 0;

  for (const name of names) {
    const inv = parts[name];
    if (!inv) continue;
    totalTris += Number(inv.tris || 0);
    if (inv.watertight === false) allWatertight = false;
    nonManifold += Number(inv.non_manifold_edges || 0);
    boundaryEdges += Number(inv.boundary_edges || 0);
    const vol = Math.abs(Number(inv.volume || 0));
    if (name.startsWith("water_")) {
      totalWaterM3 += vol;
    } else if (
      name.startsWith("concrete_") ||
      name.startsWith("tank_") ||
      name === "equip_pad" ||
      name === "roof_deck"
    ) {
      totalConcreteM3 += vol;
    }
  }

  return {
    partCount: names.length,
    totalTris,
    watertight: allWatertight && nonManifold === 0 && boundaryEdges === 0,
    nonManifold,
    boundaryEdges,
    concreteM3: Number(totalConcreteM3.toFixed(1)),
    waterM3: Number(totalWaterM3.toFixed(1)),
    evalMs: Math.round(Number((obs && obs.elapsed_ms) || 0)),
    booleanApprox: Boolean(obs && obs.boolean_approximate),
    warnings: Array.isArray(obs && obs.warnings) ? obs.warnings.slice(0, 6) : []
  };
}

self.addEventListener("message", async (ev) => {
  const msg = ev.data || {};
  const id = msg.id;
  if (!id) return;

  const postProgress = (stage, ms) => {
    self.postMessage({ id, type: "progress", stage, ms: ms || 0 });
  };

  try {
    if (msg.type === "warmup") {
      await getEngine(postProgress);
      self.postMessage({ id, type: "ready" });
      return;
    }

    if (msg.type === "export") {
      const code = String(msg.code || "");
      const format = String(msg.format || "step").toLowerCase();
      if (!code.trim()) throw new Error("Empty Sculta CAD script");

      const engine = await getEngine(postProgress);
      postProgress("evaluating");
      const tEval = performance.now();
      const sess = engine.createSession();

      try {
        let obs;
        try {
          obs = sess.eval(code, { strict: true });
        } catch (strictErr) {
          obs = sess.eval(code, { strict: false });
        }
        const evalMs = Math.round(performance.now() - tEval);
        const stats = summarizeObservation(obs);
        stats.evalMs = evalMs;
        lastCode = code;
        lastStats = stats;

        postProgress("exporting");
        const tExp = performance.now();

        if (format === "svg") {
          const svgStr = sess.exportSceneSvg();
          const bytes = new TextEncoder().encode(svgStr);
          const exportMs = Math.round(performance.now() - tExp);
          self.postMessage(
            { id, type: "result", format, stats, exportMs, buffer: bytes.buffer },
            [bytes.buffer]
          );
          return;
        }

        if (format === "png") {
          const size = Math.max(512, Math.min(1600, Number(msg.size || 1024)));
          const pngBytes = sess.exportScenePngBytes(size);
          const copy = new Uint8Array(pngBytes);
          const exportMs = Math.round(performance.now() - tExp);
          self.postMessage(
            { id, type: "result", format, stats, exportMs, buffer: copy.buffer },
            [copy.buffer]
          );
          return;
        }

        const validFmt = ["step", "glb", "stl", "3mf", "obj"].includes(format) ? format : "step";
        const rawBytes = sess.exportSceneBytes(validFmt);
        const copy = new Uint8Array(rawBytes);
        const exportMs = Math.round(performance.now() - tExp);
        self.postMessage(
          { id, type: "result", format: validFmt, stats, exportMs, buffer: copy.buffer },
          [copy.buffer]
        );
      } finally {
        try { sess.free(); } catch (_) {}
      }
      return;
    }

    if (msg.type === "stats") {
      self.postMessage({ id, type: "stats", stats: lastStats, hasCode: Boolean(lastCode) });
    }
  } catch (err) {
    self.postMessage({
      id,
      type: "error",
      error: (err && err.message) ? String(err.message) : String(err || "Unknown Sculta WASM error")
    });
  }
});

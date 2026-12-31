/* global self, caches, URL, Blob, Response, fetch, Float32Array, Uint8Array, performance */
/**
 * WaterTech Explained — Browser / iPhone PWA 100% Offline Vision Worker (ONNX Runtime WASM)
 * Runs `assets/models/watertech_vision_v2.onnx` (6-class RegNetY-008 v7, 5-Seed BN Soup) off the main thread
 * using single-threaded WASM (`numThreads = 1`, zero COOP/COEP headers) with permanent
 * CacheStorage (`watertech-vision-v1`) so iPhone/iPad PWAs & desktop browsers diagnose plant
 * photos with ZERO network access.
 */

const CACHE_NAME = "watertech-vision-v1";
const CONFIDENCE_GATE = 0.75;
const VISION_CLASSES = [
  "healthy_aerobic",
  "white_foam",
  "brown_greasy_foam",
  "rising_sludge",
  "septic_black",
  "other_non_basin",
];

let ortMod = null;
let sessionPromise = null;
let activeUrls = null;
let queue = Promise.resolve();

function resolveUrls(msg) {
  if (msg && msg.urls) return msg.urls;
  const base = new URL("./", self.location.href).href;
  return {
    ortMjs: base + "wasm/ort.wasm.min.mjs?v=1",
    ortGlue: base + "wasm/ort-wasm-simd-threaded.mjs?v=1",
    ortWasm: base + "wasm/ort-wasm-simd-threaded.wasm?v=1",
    model: base + "models/watertech_vision_v2.onnx?v=4",
  };
}

async function matchModelWithFallback(cache, targetUrl) {
  const exact = await cache.match(targetUrl);
  if (exact) return { res: exact, exact: true };
  try {
    const keys = await cache.keys();
    for (let i = 0; i < keys.length; i++) {
      if (/\/models\/watertech_vision_v2\.onnx(?:\?|$)/i.test(keys[i].url)) {
        const res = await cache.match(keys[i]);
        if (res) return { res, exact: false };
      }
    }
  } catch (_) {}
  return { res: null, exact: false };
}

async function hasCachedPack(urls) {
  const cache = await caches.open(CACHE_NAME);
  const [mHit, wRes, gRes, oRes] = await Promise.all([
    matchModelWithFallback(cache, urls.model),
    cache.match(urls.ortWasm),
    cache.match(urls.ortGlue),
    cache.match(urls.ortMjs),
  ]);
  return Boolean(mHit.res && wRes && gRes && oRes);
}

async function fetchWithProgress(url, onChunk) {
  const res = await fetch(url, { credentials: "same-origin" });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  const total = Number(res.headers.get("content-length") || 0);
  if (!res.body || typeof res.body.getReader !== "function") {
    const buf = await res.arrayBuffer();
    if (onChunk) onChunk(buf.byteLength, total || buf.byteLength);
    return { buf, contentType: res.headers.get("content-type") || "application/octet-stream" };
  }
  const reader = res.body.getReader();
  const chunks = [];
  let loaded = 0;
  for (;;) {
    const step = await reader.read();
    if (step.done) break;
    if (step.value) {
      chunks.push(step.value);
      loaded += step.value.byteLength;
      if (onChunk) onChunk(loaded, total);
    }
  }
  const out = new Uint8Array(loaded);
  let off = 0;
  for (let i = 0; i < chunks.length; i++) {
    out.set(chunks[i], off);
    off += chunks[i].byteLength;
  }
  return { buf: out.buffer, contentType: res.headers.get("content-type") || "application/octet-stream" };
}

async function downloadPack(id, urls) {
  const cache = await caches.open(CACHE_NAME);
  const items = [
    { key: urls.ortMjs, ct: "application/javascript", est: 50000 },
    { key: urls.ortGlue, ct: "application/javascript", est: 26000 },
    { key: urls.ortWasm, ct: "application/wasm", est: 11250000 },
    { key: urls.model, ct: "application/octet-stream", est: 11020000 },
  ];
  const estTotal = items.reduce((a, b) => a + b.est, 0);
  let completedEst = 0;

  self.postMessage({ id, type: "progress", pct: 2, stage: "download" });

  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const existing = await cache.match(it.key);
    if (existing) {
      completedEst += it.est;
      self.postMessage({
        id,
        type: "progress",
        pct: Math.min(96, Math.round((completedEst / estTotal) * 95)),
        stage: "download",
      });
      continue;
    }
    const baseDone = completedEst;
    const fetched = await fetchWithProgress(it.key, (loaded, total) => {
      const denom = total > 0 ? total : it.est;
      const frac = Math.min(1, loaded / denom);
      const pct = Math.min(96, Math.round(((baseDone + frac * it.est) / estTotal) * 95));
      self.postMessage({ id, type: "progress", pct, stage: "download" });
    });
    if (it.key === urls.ortWasm && fetched.buf.byteLength < 1000000) {
      throw new Error("Downloaded WASM runtime appears truncated.");
    }
    if (it.key === urls.model && fetched.buf.byteLength < 1000000) {
      throw new Error("Downloaded ONNX vision model appears truncated.");
    }
    await cache.put(
      it.key,
      new Response(fetched.buf, {
        status: 200,
        headers: { "Content-Type": it.ct },
      })
    );
    completedEst += it.est;
  }

  // Prune older cached vision ONNX versions so iOS storage never accumulates stale 8 MB copies
  try {
    const keys = await cache.keys();
    for (let i = 0; i < keys.length; i++) {
      const kUrl = keys[i].url;
      if (/\/models\/watertech_vision_v2\.onnx(?:\?|$)/i.test(kUrl) && kUrl !== urls.model) {
        await cache.delete(keys[i]);
      }
    }
  } catch (_) {}
  sessionPromise = null;
  activeUrls = null;

  self.postMessage({ id, type: "progress", pct: 100, stage: "ready" });
  return { ok: true, cached: true };
}

async function deletePack() {
  sessionPromise = null;
  activeUrls = null;
  await caches.delete(CACHE_NAME);
  return { ok: true, deleted: true };
}

async function loadOrtAndSession(urls) {
  const cache = await caches.open(CACHE_NAME);
  const [oRes, gRes, wRes, mHit] = await Promise.all([
    cache.match(urls.ortMjs),
    cache.match(urls.ortGlue),
    cache.match(urls.ortWasm),
    matchModelWithFallback(cache, urls.model),
  ]);
  const mRes = mHit.res;
  if (!oRes || !gRes || !wRes || !mRes) {
    throw new Error("VISION_PACK_MISSING");
  }

  if (!ortMod) {
    const ortJsBuf = await oRes.arrayBuffer();
    const ortBlobUrl = URL.createObjectURL(new Blob([ortJsBuf], { type: "application/javascript" }));
    try {
      const mod = await import(ortBlobUrl);
      ortMod = mod.default || mod;
    } finally {
      URL.revokeObjectURL(ortBlobUrl);
    }
  }

  const [glueBuf, wasmBuf, modelBuf] = await Promise.all([
    gRes.arrayBuffer(),
    wRes.arrayBuffer(),
    mRes.arrayBuffer(),
  ]);

  const glueBlobUrl = URL.createObjectURL(new Blob([glueBuf], { type: "application/javascript" }));
  const wasmBlobUrl = URL.createObjectURL(new Blob([wasmBuf], { type: "application/wasm" }));

  ortMod.env.wasm.numThreads = 1;
  ortMod.env.wasm.proxy = false;
  ortMod.env.wasm.wasmPaths = {
    mjs: glueBlobUrl,
    wasm: wasmBlobUrl,
  };

  const session = await ortMod.InferenceSession.create(new Uint8Array(modelBuf), {
    executionProviders: ["wasm"],
    graphOptimizationLevel: "all",
  });
  return session;
}

async function ensureSession(urls) {
  if (!sessionPromise || activeUrls !== urls.model) {
    activeUrls = urls.model;
    sessionPromise = loadOrtAndSession(urls).catch((err) => {
      sessionPromise = null;
      throw err;
    });
  }
  return sessionPromise;
}

function normalizeProbs(raw) {
  const n = VISION_CLASSES.length;
  if (!raw || raw.length !== n) {
    throw new Error(`Expected ${n} output classes, got ${raw ? raw.length : 0}`);
  }
  const probs = new Float32Array(n);
  let sum = 0;
  let allUnit = true;
  for (let i = 0; i < n; i++) {
    const v = Number(raw[i]);
    if (!Number.isFinite(v) || v < 0 || v > 1) allUnit = false;
    probs[i] = v;
    sum += v;
  }
  // Defensive softmax (identical to vision.rs) if logits were emitted
  if (!allUnit || Math.abs(sum - 1.0) > 0.05) {
    let maxV = -Infinity;
    for (let i = 0; i < n; i++) if (probs[i] > maxV) maxV = probs[i];
    let expSum = 0;
    for (let i = 0; i < n; i++) {
      probs[i] = Math.exp(probs[i] - maxV);
      expSum += probs[i];
    }
    if (expSum > 0) {
      for (let i = 0; i < n; i++) probs[i] /= expSum;
    }
  }
  return probs;
}

async function runInference(urls, tensorData) {
  const t0 = performance.now();
  const session = await ensureSession(urls);
  const inputName = (session.inputNames && session.inputNames[0]) || "input";
  const tensor = new ortMod.Tensor("float32", tensorData, [1, 3, 224, 224]);
  const feeds = {};
  feeds[inputName] = tensor;
  const outputs = await session.run(feeds);
  const outName = (session.outputNames && session.outputNames[0]) || Object.keys(outputs)[0];
  const raw = outputs[outName].data;
  const probs = normalizeProbs(raw);
  const elapsedMs = Math.max(1, Math.round(performance.now() - t0));

  const ranked = VISION_CLASSES.map((id, i) => ({
    id,
    probability: Number(probs[i]),
  })).sort((a, b) => b.probability - a.probability);

  const top = ranked[0] || { id: VISION_CLASSES[0], probability: 0 };
  const isNonBasin = top.id === "other_non_basin";

  return {
    ok: true,
    model_version: "v7-regnety-008-wasm",
    model_source: "cache-wasm",
    inference_ms: elapsedMs,
    top_class: top.id,
    confidence: top.probability,
    confidence_gate: CONFIDENCE_GATE,
    passed_gate: !isNonBasin && top.probability >= CONFIDENCE_GATE,
    probabilities: ranked,
  };
}

self.addEventListener("message", (ev) => {
  const msg = ev.data || {};
  const id = msg.id;
  const urls = resolveUrls(msg);

  const handle = async () => {
    if (msg.type === "status") {
      return { ok: true, cached: await hasCachedPack(urls), loaded: Boolean(sessionPromise) };
    }
    if (msg.type === "download") {
      return await downloadPack(id, urls);
    }
    if (msg.type === "delete") {
      return await deletePack();
    }
    if (msg.type === "preload") {
      await ensureSession(urls);
      return { ok: true, loaded: true };
    }
    if (msg.type === "infer") {
      const f32 = msg.tensor instanceof Float32Array ? msg.tensor : new Float32Array(msg.tensor);
      return await runInference(urls, f32);
    }
    throw new Error(`Unknown vision worker command: ${msg.type}`);
  };

  queue = queue.then(async () => {
    try {
      const result = await handle();
      self.postMessage({ id, type: "result", result });
    } catch (err) {
      self.postMessage({ id, type: "error", error: (err && err.message) || String(err) });
    }
  });
});

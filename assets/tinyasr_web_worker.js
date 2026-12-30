/* global WebAssembly, DecompressionStream, TextEncoder, TextDecoder, caches, Response, fetch, performance */
/**
 * WaterTech Explained — Offline TinyASR WebAssembly Worker (Apache-2.0)
 *
 * Runs Telegram's INT4 Zipformer + Silero VAD speech-to-text 100% locally in
 * browser / iPhone PWA / Desktop Web via single-threaded WASM SIMD128 (zero
 * SharedArrayBuffer / COOP-COEP needed).
 *
 * Weights are downloaded on-demand from Hugging Face (TelegramMessenger/TinyASR,
 * Apache-2.0), gunzipped via native DecompressionStream, and persisted in
 * CacheStorage ("watertech-tinyasr-v1") so field engineers can dictate questions
 * with zero cellular/Wi-Fi signal.
 */
"use strict";

const CACHE_NAME = "watertech-tinyasr-v1";
const HF_BASE = "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/";
const VAD_FILE = "silero_vad.onnx";
const VAD_DL_BYTES = 1940000;
const WASM_CACHE_KEY = "tinyasr.wasm";
const CONTEXT_SCORE = 1.15;
const BEAM_WIDTH = 4;

const PACKS = {
  vi: { file: "vi.tzf", lang: "vi", dlBytes: 36800000, dlMb: 35.1, label: "Tiếng Việt (VI)" },
  en: { file: "en-es-it-pt.tzf", lang: "en", dlBytes: 32200000, dlMb: 30.7, label: "English / Español" },
  es: { file: "en-es-it-pt.tzf", lang: "es", dlBytes: 32200000, dlMb: 30.7, label: "Español / English" },
  ja: { file: "ja.tzf", lang: "ja", dlBytes: 38760000, dlMb: 37.0, label: "日本語 (JA)" },
  zh: { file: "zh.tzf", lang: "zh", dlBytes: 37250000, dlMb: 35.5, label: "中文 (ZH)" },
  ar: { file: "ar.tzf", lang: "ar", dlBytes: 31290000, dlMb: 29.8, label: "العربية (AR)" },
};

const HOTWORDS = {
  vi: "SVI MLSS MLVSS BOD5 COD UASB MBBR MBR DAF SBR Aerotank Anoxic QCVN TCVN SRT HRT RAS WAS Lamella SiO2 Nocardia Microthrix AOP Fenton NaOH PAC H2SO4 Javen Polymer",
  en: "SVI MLSS MLVSS BOD5 COD UASB MBBR MBR DAF SBR Aerotank Anoxic Clarifier SRT HRT RAS WAS Lamella SiO2 Nocardia Microthrix NPDES WEF EPA TSS",
  es: "SVI MLSS MLVSS BOD5 COD UASB MBBR MBR DAF SBR Aerotank Anoxic Clarifier SRT HRT RAS WAS Lamella SiO2 Nocardia Microthrix CONAGUA TSS",
  ja: "SVI MLSS BOD5 COD UASB MBBR MBR DAF SBR SRT HRT RAS WAS pH DO TSS SiO2 JSWA",
  zh: "SVI MLSS BOD5 COD UASB MBBR MBR DAF SBR SRT HRT RAS WAS pH DO TSS SiO2",
  ar: "SVI MLSS BOD5 COD UASB MBBR MBR DAF SBR SRT HRT RAS WAS pH DO TSS SiO2",
};

// Unicode-aware word boundaries so Vietnamese accented letters (á, ổ, ư, ơ...) are treated as letters,
// preventing "pháp" -> "pHáp" or "phổ" -> "pHổ" corruption under ASCII \b.
const L = "(?<![\\p{L}\\p{N}])";
const R = "(?![\\p{L}\\p{N}])";

const VI_POST_RULES = [
  [new RegExp(L + "(?:(?:a\\s*rô|aro|ai\\s*rô|e\\s*rô|ê\\s*rô|a\\s*ê\\s*rô)\\s*(?:tăng|tanh|tắc|ten|tăng\\s*k)|eroten|erotank|arotank|aeroten)" + R, "giu"), "Aerotank"],
  [new RegExp("(châm|pha|bơm|thêm|dùng|cấp|điều\\s+chỉnh|nâng|tăng|giảm|liều|hóa\\s+chất|kiềm|xút|pH)([ \\p{L}\\p{N}]{0,20}?)" + L + "(?:na\\s*ô\\s*hát|n\\s*a\\s*ô\\s*hát|nờ\\s*a\\s*ô\\s*hát|lo\\s+hát|na\\s+hát|no\\s+hát)" + R, "giu"), "$1$2NaOH"],
  [new RegExp("(tuần\\s+hoàn|bể\\s+chứa|bể\\s+nén|bể\\s+lắng|ép|xả|nổi|lắng|trương\\s+nở|vi\\s+sinh|hoạt\\s+tính|tuổi|tách|hồi\\s+lưu|lượng|nồng\\s+độ)\\s+buồn" + R, "giu"), "$1 bùn"],
  [new RegExp(L + "buồn\\s+(hoạt\\s+tính|vi\\s+sinh|nổi|già|non|trương\\s+nở|lắng|dư|tuần\\s+hoàn|kỵ\\s+khí)" + R, "giu"), "bùn $1"],
  [new RegExp(L + "(bể|ngăn|vùng)\\s+lắn" + R, "giu"), "$1 lắng"],
  [new RegExp("(châm|pha|keo\\s+tụ|tạo\\s+bông|liều|bơm|thêm|hóa\\s+chất|phèn)([ \\p{L}\\p{N}]{0,16}?)" + L + "(?:p\\s*a\\s*c|pê\\s*a\\s*xê)" + R, "giu"), "$1$2PAC"],
  [new RegExp(L + "(?:hát\\s*hai\\s*ét\\s*ô\\s*bốn|h\\s*2\\s*s\\s*o\\s*4)" + R, "giu"), "H2SO4"],
  [new RegExp(L + "(?:gia\\s*ven|da\\s*ven|ja\\s*ven)" + R, "giu"), "Javen"],
  [new RegExp(L + "(?:pê\\s*hát|pê\\s*hắc)" + R, "giu"), "pH"],
  [new RegExp(L + "(oxy\\s+hòa\\s+tan|nồng\\s+độ\\s+oxy(?:\\s+hòa\\s+tan)?|đo|chỉ\\s+số|giảm|tăng)\\s+do" + R, "giu"), "$1 DO"],
  [new RegExp(L + "do\\s+(giảm|tăng|đạt|dưới|trên|thấp|cao|<|>|=|\\d)", "giu"), "DO $1"],
  [new RegExp(L + "(?:m\\s*p\\s*p\\s*r|m\\s*b\\s*b\\s*r|em\\s*bi\\s*bi\\s*a)" + R, "giu"), "MBBR"],
  [new RegExp(L + "(?:m\\s*b\\s*r|em\\s*bi\\s*a)" + R, "giu"), "MBR"],
  [new RegExp(L + "(?:u\\s*a\\s*s\\s*b|u\\s*a\\s*ét\\s*bê)" + R, "giu"), "UASB"],
  [new RegExp(L + "(?:s\\s*v\\s*i|ét\\s*vê\\s*i)" + R, "giu"), "SVI"],
  [new RegExp(L + "(?:m\\s*l\\s*s\\s*s|m\\s*l\\s*s)" + R, "giu"), "MLSS"],
  [new RegExp(L + "(?:q\\s*c\\s*v\\s*n|quy\\s*chuẩn\\s*việt\\s*nam)\\s*(\\d+)", "giu"), "QCVN $1"],
  [new RegExp(L + "(?:t\\s*c\\s*v\\s*n)\\s*(\\d+)", "giu"), "TCVN $1"],
  [new RegExp(L + "tỷ\\s+lệ\\s+(?:f|ép)\\s+(?:trên|chia)\\s+(?:m|mờ)" + R, "giu"), "tỷ lệ F/M"],
  [new RegExp(L + "b\\s*o\\s*d\\s*5" + R, "giu"), "BOD5"],
  [new RegExp(L + "c\\s*o\\s*d" + R, "giu"), "COD"],
  [new RegExp(L + "t\\s*s\\s*s" + R, "giu"), "TSS"],
  [new RegExp(L + "p\\s*h" + R, "giu"), "pH"],
  [new RegExp(L + "s\\s*r\\s*t" + R, "giu"), "SRT"],
  [new RegExp(L + "h\\s*r\\s*t" + R, "giu"), "HRT"],
  [new RegExp(L + "a\\s*2\\s*\\/\\s*o" + R, "giu"), "A2/O"],
  [new RegExp(L + "a\\s*o\\s*p" + R, "giu"), "AOP"],
];

const EN_POST_RULES = [
  [new RegExp(L + "(increase|decrease|adjust|pump|return|check|raising|lower)\\s+her\\s+S" + R, "giu"), "$1 RAS"],
  [new RegExp(L + "(increase|decrease|adjust|pump|return|check)\\s+our\\s+S" + R, "giu"), "$1 RAS"],
  [new RegExp(L + "(?:M\\s*P\\s*P\\s*R|M\\s*B\\s*B\\s*R)" + R, "giu"), "MBBR"],
  [new RegExp(L + "U\\s*A\\s*S\\s*B" + R, "giu"), "UASB"],
  [new RegExp(L + "S\\s*V\\s*I" + R, "giu"), "SVI"],
  [new RegExp(L + "M\\s*L\\s*S\\s*S" + R, "giu"), "MLSS"],
  [new RegExp(L + "S\\s*R\\s*T" + R, "giu"), "SRT"],
  [new RegExp(L + "H\\s*R\\s*T" + R, "giu"), "HRT"],
  [new RegExp(L + "B\\s*O\\s*D\\s*5" + R, "giu"), "BOD5"],
  [new RegExp(L + "C\\s*O\\s*D" + R, "giu"), "COD"],
];

const textEnc = new TextEncoder();
const textDec = new TextDecoder("utf-8");

let wasmExports = null;
let wasmMem = null;
let activeModelFile = "";
let activeModelPtr = 0;
let workQueue = Promise.resolve();

function normLang(raw) {
  const code = String(raw || "en").trim().toLowerCase().slice(0, 2);
  return PACKS[code] ? code : "en";
}

function cacheUrlFor(name) {
  return new URL("/_wt_tinyasr_cache/v1/" + name, self.location.origin).href;
}

function postprocessWwtp(text, lang) {
  let out = String(text || "").trim();
  if (!out) return "";
  const rules = lang === "vi" ? VI_POST_RULES : lang === "en" ? EN_POST_RULES : [];
  for (let i = 0; i < rules.length; i++) {
    out = out.replace(rules[i][0], rules[i][1]);
  }
  return out.replace(/\s{2,}/g, " ").trim();
}

function joinWords(words) {
  let out = "";
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (!w || !w.text) continue;
    if (out.length > 0 && !w.join) out += " ";
    out += w.text;
  }
  return out;
}

function memU8() {
  return new Uint8Array(wasmMem.buffer);
}

function putBytes(u8) {
  const p = wasmExports.tinyasr_alloc(u8.length);
  if (!p) throw new Error("WASM out of memory allocating " + u8.length + " bytes");
  memU8().set(u8, p);
  return [p, u8.length];
}

function putCStr(str) {
  return putBytes(textEnc.encode(String(str || "") + "\0"));
}

function freeBuf(pair) {
  if (pair && pair[0]) wasmExports.tinyasr_dealloc(pair[0], pair[1]);
}

function readCStr(ptr) {
  if (!ptr) return "";
  const u8 = memU8();
  let end = ptr;
  while (end < u8.length && u8[end] !== 0) end++;
  return textDec.decode(u8.subarray(ptr, end));
}

function withPcm(f32, fn) {
  const bytes = f32.length * 4;
  const p = wasmExports.tinyasr_alloc(bytes);
  if (!p) throw new Error("WASM out of memory allocating PCM buffer");
  new Float32Array(wasmMem.buffer, p, f32.length).set(f32);
  try {
    return fn(p);
  } finally {
    wasmExports.tinyasr_dealloc(p, bytes);
  }
}

async function openCache() {
  if (typeof caches === "undefined") {
    throw new Error("CacheStorage unavailable in this browser context");
  }
  return caches.open(CACHE_NAME);
}

async function readCachedBytes(cache, keyName) {
  const hit = await cache.match(cacheUrlFor(keyName));
  if (!hit) return null;
  const buf = await hit.arrayBuffer();
  return buf && buf.byteLength > 0 ? new Uint8Array(buf) : null;
}

async function storeCachedBytes(cache, keyName, u8) {
  const resp = new Response(u8, {
    status: 200,
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Length": String(u8.byteLength),
      "X-WT-TinyASR-Version": "1",
      "X-WT-TinyASR-Size": String(u8.byteLength),
    },
  });
  await cache.put(cacheUrlFor(keyName), resp);
}

async function gunzipBytes(gzU8) {
  if (typeof DecompressionStream !== "function") {
    throw new Error("DecompressionStream('gzip') not supported in this browser");
  }
  const stream = new Response(gzU8).body.pipeThrough(new DecompressionStream("gzip"));
  const ab = await new Response(stream).arrayBuffer();
  return new Uint8Array(ab);
}

async function fetchWithProgress(url, expectedBytes, onChunk) {
  const res = await fetch(url, { mode: "cors", credentials: "omit" });
  if (!res.ok) {
    throw new Error("HTTP " + res.status + " downloading " + url.split("/").pop());
  }
  const headerTotal = Number(res.headers.get("content-length") || 0);
  const total = headerTotal > 0 ? headerTotal : expectedBytes;

  if (!res.body || typeof res.body.getReader !== "function") {
    const ab = await res.arrayBuffer();
    const u8 = new Uint8Array(ab);
    if (onChunk) onChunk(u8.byteLength, Math.max(total, u8.byteLength));
    return u8;
  }

  const reader = res.body.getReader();
  const chunks = [];
  let loaded = 0;
  let lastEmit = 0;
  while (true) {
    const step = await reader.read();
    if (step.done) break;
    const val = step.value;
    if (val && val.byteLength) {
      chunks.push(val);
      loaded += val.byteLength;
      const now = performance.now();
      if (onChunk && now - lastEmit >= 120) {
        lastEmit = now;
        onChunk(loaded, Math.max(total, loaded));
      }
    }
  }
  if (onChunk) onChunk(loaded, Math.max(total, loaded));

  const merged = new Uint8Array(loaded);
  let off = 0;
  for (let i = 0; i < chunks.length; i++) {
    merged.set(chunks[i], off);
    off += chunks[i].byteLength;
  }
  return merged;
}

async function ensureWasm(wasmUrl) {
  if (wasmExports && wasmMem) return;
  const cache = await openCache();
  let wasmBytes = await readCachedBytes(cache, WASM_CACHE_KEY);
  if (!wasmBytes) {
    const res = await fetch(wasmUrl, { credentials: "same-origin" });
    if (!res.ok) throw new Error("Failed to load tinyasr.wasm (HTTP " + res.status + ")");
    const ab = await res.arrayBuffer();
    wasmBytes = new Uint8Array(ab);
    if (wasmBytes.byteLength < 100000) {
      throw new Error("Invalid tinyasr.wasm payload (" + wasmBytes.byteLength + " B)");
    }
    try {
      await storeCachedBytes(cache, WASM_CACHE_KEY, wasmBytes);
    } catch (_) {}
  }
  const compiled = await WebAssembly.instantiate(wasmBytes, {
    env: { now: () => performance.now() / 1000 },
  });
  const inst = compiled.instance || compiled;
  wasmExports = inst.exports;
  wasmMem = inst.exports.memory;
}

function unloadActiveModel() {
  if (activeModelPtr && wasmExports && typeof wasmExports.tinyasr_free === "function") {
    try {
      wasmExports.tinyasr_free(activeModelPtr);
    } catch (_) {}
  }
  activeModelPtr = 0;
  activeModelFile = "";
}

async function ensureModelLoaded(lang, wasmUrl) {
  const pack = PACKS[normLang(lang)];
  await ensureWasm(wasmUrl);
  if (activeModelFile === pack.file && activeModelPtr) {
    return { modelPtr: activeModelPtr, pack, loadMs: 0 };
  }

  const cache = await openCache();
  const [asrBytes, vadBytes] = await Promise.all([
    readCachedBytes(cache, pack.file),
    readCachedBytes(cache, VAD_FILE),
  ]);
  if (!asrBytes || !vadBytes) {
    throw new Error("OFFLINE_PACK_MISSING:" + pack.lang);
  }

  // Keep peak RAM <= ~90 MB (safe for iPhone Safari / PWA) by holding 1 model slot at a time
  unloadActiveModel();

  const t0 = performance.now();
  let a = null;
  let v = null;
  const errPtr = wasmExports.tinyasr_alloc(256);
  try {
    a = putBytes(asrBytes);
    v = putBytes(vadBytes);
    const m = wasmExports.tinyasr_load(a[0], a[1], v[0], v[1], errPtr, 256);
    const errText = readCStr(errPtr);
    if (!m) {
      throw new Error(errText || "tinyasr_load failed for " + pack.file);
    }
    activeModelFile = pack.file;
    activeModelPtr = m;
    return { modelPtr: m, pack, loadMs: Math.round((performance.now() - t0) * 10) / 10 };
  } finally {
    freeBuf(a);
    freeBuf(v);
    if (errPtr) wasmExports.tinyasr_dealloc(errPtr, 256);
  }
}

async function handleStatus(msg) {
  const lang = normLang(msg.lang);
  const pack = PACKS[lang];
  const cache = await openCache();
  const keys = await cache.keys();
  const found = new Set();
  let packSize = 0;
  let vadSize = 0;
  let wasmSize = 0;

  for (let i = 0; i < keys.length; i++) {
    const reqUrl = keys[i].url || "";
    const parts = reqUrl.split("/_wt_tinyasr_cache/v1/");
    if (parts.length === 2) found.add(parts[1]);
  }

  const hasPack = found.has(pack.file);
  const hasVad = found.has(VAD_FILE);
  const hasWasm = found.has(WASM_CACHE_KEY);

  async function headerSize(name) {
    const r = await cache.match(cacheUrlFor(name));
    if (!r) return 0;
    const h = Number(r.headers.get("X-WT-TinyASR-Size") || r.headers.get("Content-Length") || 0);
    return h > 0 ? h : 0;
  }
  if (hasPack) packSize = await headerSize(pack.file);
  if (hasVad) vadSize = await headerSize(VAD_FILE);
  if (hasWasm) wasmSize = await headerSize(WASM_CACHE_KEY);

  const installedLangs = Object.keys(PACKS).filter((lc) => found.has(PACKS[lc].file) && hasVad);
  return {
    ok: true,
    lang,
    file: pack.file,
    label: pack.label,
    dlMb: pack.dlMb,
    installed: Boolean(hasPack && hasVad),
    vadInstalled: hasVad,
    wasmInstalled: hasWasm,
    loadedInRam: activeModelFile === pack.file && Boolean(activeModelPtr),
    cachedBytes: packSize + vadSize + wasmSize,
    installedLangs,
  };
}

async function handleDownload(msg) {
  const lang = normLang(msg.lang);
  const pack = PACKS[lang];
  const wasmUrl = msg.wasmUrl;
  const id = msg.id;
  const cache = await openCache();

  const emitProgress = (phase, pct, loadedMb, totalMb) => {
    self.postMessage({
      id,
      type: "progress",
      phase,
      lang,
      file: pack.file,
      pct: Math.max(0, Math.min(100, Math.round(pct))),
      loadedMb: Math.round(loadedMb * 10) / 10,
      totalMb: Math.round(totalMb * 10) / 10,
    });
  };

  // 1. Cache WASM engine (~866 KB) from same-origin so future offline runs never need network
  const existingWasm = await cache.match(cacheUrlFor(WASM_CACHE_KEY));
  if (!existingWasm && wasmUrl) {
    emitProgress("wasm", 1, 0, pack.dlMb + 2.8);
    const res = await fetch(wasmUrl, { credentials: "same-origin" });
    if (!res.ok) throw new Error("Failed to fetch tinyasr.wasm (HTTP " + res.status + ")");
    const wasmBytes = new Uint8Array(await res.arrayBuffer());
    if (wasmBytes.byteLength < 100000) throw new Error("Corrupt tinyasr.wasm");
    await storeCachedBytes(cache, WASM_CACHE_KEY, wasmBytes);
  }

  // 2. Cache shared Silero VAD (~1.9 MB gz)
  const existingVad = await cache.match(cacheUrlFor(VAD_FILE));
  const needVad = !existingVad;
  const totalBytesEst = pack.dlBytes + (needVad ? VAD_DL_BYTES : 0);
  const totalMbEst = totalBytesEst / (1024 * 1024);
  let baseLoaded = 0;

  if (needVad) {
    emitProgress("download", 2, 0, totalMbEst);
    const vadGz = await fetchWithProgress(HF_BASE + VAD_FILE + ".gz", VAD_DL_BYTES, (loaded) => {
      const pct = Math.min(92, (loaded / totalBytesEst) * 90);
      emitProgress("download", pct, loaded / (1024 * 1024), totalMbEst);
    });
    const vadRaw = await gunzipBytes(vadGz);
    if (vadRaw.byteLength < 500000) {
      throw new Error("Incomplete Silero VAD model (" + vadRaw.byteLength + " B)");
    }
    await storeCachedBytes(cache, VAD_FILE, vadRaw);
    baseLoaded = vadGz.byteLength;
  }

  // 3. Download & gunzip language .tzf model (~30-37 MB gz)
  const existingModel = await cache.match(cacheUrlFor(pack.file));
  if (!existingModel) {
    const modelGz = await fetchWithProgress(HF_BASE + pack.file + ".gz", pack.dlBytes, (loaded, fileTotal) => {
      const overallTotal = Math.max(totalBytesEst, baseLoaded + fileTotal);
      const overallLoaded = baseLoaded + loaded;
      const pct = Math.min(92, (overallLoaded / overallTotal) * 92);
      emitProgress("download", pct, overallLoaded / (1024 * 1024), overallTotal / (1024 * 1024));
    });
    emitProgress("unpack", 95, totalMbEst, totalMbEst);
    const modelRaw = await gunzipBytes(modelGz);
    if (modelRaw.byteLength < 5000000) {
      throw new Error("Incomplete TinyASR model (" + modelRaw.byteLength + " B)");
    }
    await storeCachedBytes(cache, pack.file, modelRaw);
  }

  emitProgress("ready", 100, totalMbEst, totalMbEst);
  const st = await handleStatus({ lang });
  return st;
}

async function handleDelete(msg) {
  const lang = normLang(msg.lang);
  const pack = PACKS[lang];
  const cache = await openCache();
  if (activeModelFile === pack.file) {
    unloadActiveModel();
  }
  await cache.delete(cacheUrlFor(pack.file));
  // If no language packs remain, clean up shared VAD + WASM to reclaim 100% of storage
  const remaining = await handleStatus({ lang });
  if (!remaining.installedLangs || remaining.installedLangs.length === 0) {
    unloadActiveModel();
    await cache.delete(cacheUrlFor(VAD_FILE));
    await cache.delete(cacheUrlFor(WASM_CACHE_KEY));
  }
  return handleStatus({ lang });
}

async function handleWarmup(msg) {
  const res = await ensureModelLoaded(msg.lang, msg.wasmUrl);
  return { ok: true, lang: res.pack.lang, file: res.pack.file, load_ms: res.loadMs };
}

async function handleTranscribe(msg) {
  const lang = normLang(msg.lang);
  const pcm = msg.pcm instanceof Float32Array ? msg.pcm : new Float32Array(msg.pcm || 0);
  if (!pcm.length || pcm.length < 1600) {
    return { ok: true, text: "", raw_text: "", lang, decode_ms: 0, load_ms: 0, audio_sec: 0, rtf: 0, engine: "tinyasr-wasm-offline" };
  }
  const { modelPtr, pack, loadMs } = await ensureModelLoaded(lang, msg.wasmUrl);
  const audioSec = pcm.length / 16000;
  const t0 = performance.now();

  const langBuf = putCStr(pack.lang);
  const errPtr = wasmExports.tinyasr_alloc(512);
  let f = 0;
  try {
    f = wasmExports.tinyasr_file_new(modelPtr, langBuf[0], BEAM_WIDTH, errPtr, 512);
    const errText = readCStr(errPtr);
    if (!f) {
      throw new Error(errText || "tinyasr_file_new failed");
    }
  } finally {
    freeBuf(langBuf);
    if (errPtr) wasmExports.tinyasr_dealloc(errPtr, 512);
  }

  const allWords = [];
  const drain = () => {
    while (true) {
      const rPtr = wasmExports.tinyasr_file_next(f);
      if (!rPtr) break;
      const jsonStr = readCStr(rPtr);
      if (!jsonStr) continue;
      try {
        const arr = JSON.parse(jsonStr);
        if (Array.isArray(arr)) {
          for (let i = 0; i < arr.length; i++) allWords.push(arr[i]);
        }
      } catch (_) {}
    }
  };

  try {
    // Apply WWTP engineering hotword context biasing (matches OCI microservice)
    const hwText = HOTWORDS[pack.lang] || HOTWORDS.en;
    if (hwText && typeof wasmExports.tinyasr_file_set_context === "function") {
      const hwBuf = putCStr(hwText);
      try {
        wasmExports.tinyasr_file_set_context(f, hwBuf[0], 0, 0, CONTEXT_SCORE);
      } finally {
        freeBuf(hwBuf);
      }
    }

    const CHUNK = 80000; // 5s at 16 kHz
    for (let off = 0; off < pcm.length; off += CHUNK) {
      const slice = pcm.subarray(off, Math.min(off + CHUNK, pcm.length));
      withPcm(slice, (p) => wasmExports.tinyasr_file_push(f, p, slice.length));
      drain();
    }
    wasmExports.tinyasr_file_finish(f);
    drain();
  } finally {
    wasmExports.tinyasr_file_free(f);
  }

  const decodeMs = Math.round((performance.now() - t0) * 10) / 10;
  const rawText = joinWords(allWords).trim();
  const text = postprocessWwtp(rawText, pack.lang);
  const rtf = audioSec > 0 ? Math.round(((decodeMs / 1000) / audioSec) * 1000) / 1000 : 0;

  return {
    ok: true,
    text,
    raw_text: rawText,
    lang: pack.lang,
    file: pack.file,
    decode_ms: decodeMs,
    load_ms: loadMs,
    audio_sec: Math.round(audioSec * 100) / 100,
    rtf,
    engine: "tinyasr-wasm-offline",
  };
}

self.addEventListener("message", (ev) => {
  const msg = ev.data || {};
  const id = msg.id;
  workQueue = workQueue
    .then(async () => {
      let result;
      if (msg.type === "status") result = await handleStatus(msg);
      else if (msg.type === "download") result = await handleDownload(msg);
      else if (msg.type === "delete") result = await handleDelete(msg);
      else if (msg.type === "warmup") result = await handleWarmup(msg);
      else if (msg.type === "transcribe") result = await handleTranscribe(msg);
      else throw new Error("Unknown TinyASR worker command: " + msg.type);
      self.postMessage({ id, type: "result", result });
    })
    .catch((err) => {
      self.postMessage({
        id,
        type: "error",
        error: String((err && err.message) || err || "TinyASR worker error"),
      });
    });
});

/* global Worker, WebAssembly, DecompressionStream, caches */
/**
 * WaterTech Explained — Browser/PWA Offline Voice STT Bridge (TinyASR WASM)
 *
 * Exposes `window.WaterTechWebOfflineStt` for Desktop Web, Mobile Web, and
 * installed iPhone/iPad PWAs (leaves Android APK's native `WaterTechOfflineVoice`
 * / sherpa-onnx untouched).
 *
 * Features:
 * - Zero external JS dependencies, zero COOP/COEP headers required.
 * - On-demand Hugging Face Apache-2.0 weight download (~31–37 MB/pack) cached
 *   permanently in Browser CacheStorage (`watertech-tinyasr-v1`).
 * - Fast zero-copy 16 kHz PCM WAV extraction + OfflineAudioContext resampling
 *   for WebM/Opus & MP4/AAC recordings.
 */
(function () {
  "use strict";

  if (window.WaterTechWebOfflineStt) return;

  const PACK_META = {
    vi: { lang: "vi", file: "vi.tzf", dlMb: 35.1, totalDlMb: 37.0, name: "Tiếng Việt (VI)" },
    en: { lang: "en", file: "en-es-it-pt.tzf", dlMb: 30.7, totalDlMb: 32.6, name: "English (EN · ES)" },
    es: { lang: "es", file: "en-es-it-pt.tzf", dlMb: 30.7, totalDlMb: 32.6, name: "Español (ES · EN)" },
    ja: { lang: "ja", file: "ja.tzf", dlMb: 37.0, totalDlMb: 38.9, name: "日本語 (JA)" },
    zh: { lang: "zh", file: "zh.tzf", dlMb: 35.5, totalDlMb: 37.4, name: "中文 (ZH)" },
    ar: { lang: "ar", file: "ar.tzf", dlMb: 29.8, totalDlMb: 31.7, name: "العربية (AR)" },
  };

  function resolveAssetsBase() {
    try {
      const sc = document.currentScript || document.querySelector('script[src*="tinyasr_web_stt.js"]');
      if (sc && sc.src) {
        return sc.src.replace(/tinyasr_web_stt\.js(?:\?.*)?$/i, "");
      }
    } catch (_) {}
    const p = location.pathname || "/";
    if (/\/(?:guides|tools)\/(?:vi|es|ja|zh|ar)\//.test(p)) return new URL("../../assets/", location.href).href;
    if (/\/(?:simulations|guides|tools)\//.test(p)) return new URL("../assets/", location.href).href;
    return new URL("assets/", location.href).href;
  }

  const ASSETS_BASE = resolveAssetsBase();
  const WORKER_URL = ASSETS_BASE + "tinyasr_web_worker.js?v=1";
  const WASM_URL = ASSETS_BASE + "wasm/tinyasr.wasm?v=1";

  let worker = null;
  let seq = 1;
  const pending = new Map();
  const activeDownloads = new Map();

  function isSupported() {
    return (
      typeof Worker === "function" &&
      typeof WebAssembly === "object" &&
      typeof caches !== "undefined" &&
      typeof DecompressionStream === "function"
    );
  }

  function normLang(lang) {
    const code = String(lang || "en").trim().toLowerCase().slice(0, 2);
    return PACK_META[code] ? code : "en";
  }

  function getPackMeta(lang) {
    return PACK_META[normLang(lang)];
  }

  function ensureWorker() {
    if (!isSupported()) {
      throw new Error("Offline WASM STT requires WebAssembly + CacheStorage + DecompressionStream.");
    }
    if (worker) return worker;
    worker = new Worker(WORKER_URL);
    worker.addEventListener("message", (ev) => {
      const d = ev.data || {};
      const entry = pending.get(d.id);
      if (!entry) return;
      if (d.type === "progress") {
        if (typeof entry.onProgress === "function") {
          try {
            entry.onProgress(d);
          } catch (_) {}
        }
        return;
      }
      pending.delete(d.id);
      if (d.type === "result") entry.resolve(d.result);
      else entry.reject(new Error(d.error || "TinyASR worker error"));
    });
    worker.addEventListener("error", (ev) => {
      const msg = (ev && ev.message) || "TinyASR worker crashed";
      pending.forEach((entry) => entry.reject(new Error(msg)));
      pending.clear();
      try {
        worker.terminate();
      } catch (_) {}
      worker = null;
    });
    return worker;
  }

  function rpc(payload, transferList, onProgress) {
    return new Promise((resolve, reject) => {
      let w;
      try {
        w = ensureWorker();
      } catch (err) {
        reject(err);
        return;
      }
      const id = seq++;
      pending.set(id, { resolve, reject, onProgress });
      try {
        w.postMessage(Object.assign({ id, wasmUrl: WASM_URL }, payload), transferList || []);
      } catch (err) {
        pending.delete(id);
        reject(err);
      }
    });
  }

  /**
   * Fast-path parser for 16-bit PCM WAV buffers (avoids AudioContext overhead when
   * `encodeWav16kMono` already produced a clean 16 kHz mono WAV).
   */
  function tryDecodeWav16kFast(ab) {
    if (!ab || ab.byteLength < 44) return null;
    const v = new DataView(ab);
    const str = (off, n) => {
      let s = "";
      for (let i = 0; i < n; i++) s += String.fromCharCode(v.getUint8(off + i));
      return s;
    };
    if (str(0, 4) !== "RIFF" || str(8, 4) !== "WAVE") return null;

    let audioFmt = 0;
    let channels = 0;
    let sampleRate = 0;
    let bitsPerSample = 0;
    let dataOffset = -1;
    let dataSize = 0;

    let off = 12;
    while (off + 8 <= ab.byteLength) {
      const id = str(off, 4);
      const sz = v.getUint32(off + 4, true);
      if (id === "fmt " && sz >= 16 && off + 8 + sz <= ab.byteLength) {
        audioFmt = v.getUint16(off + 8, true);
        channels = v.getUint16(off + 10, true);
        sampleRate = v.getUint32(off + 12, true);
        bitsPerSample = v.getUint16(off + 22, true);
      } else if (id === "data") {
        dataOffset = off + 8;
        dataSize = Math.min(sz, ab.byteLength - dataOffset);
        break;
      }
      off += 8 + sz + (sz % 2);
    }

    if (audioFmt !== 1 || channels < 1 || sampleRate <= 0 || bitsPerSample !== 16 || dataOffset < 0) {
      return null;
    }

    const frames = Math.floor(dataSize / (channels * 2));
    if (frames <= 0) return null;
    const mono = new Float32Array(frames);
    let pos = dataOffset;
    for (let i = 0; i < frames; i++) {
      let sum = 0;
      for (let c = 0; c < channels; c++) {
        sum += v.getInt16(pos, true) / 32768;
        pos += 2;
      }
      mono[i] = sum / channels;
    }

    if (sampleRate === 16000) return mono;
    return linearResample(mono, sampleRate, 16000);
  }

  function linearResample(samples, srcRate, dstRate) {
    if (srcRate === dstRate) return samples;
    const ratio = srcRate / dstRate;
    const outLen = Math.max(1, Math.floor(samples.length / ratio));
    const out = new Float32Array(outLen);
    for (let i = 0; i < outLen; i++) {
      const pos = i * ratio;
      const idx = Math.floor(pos);
      const frac = pos - idx;
      const s0 = samples[idx] || 0;
      const s1 = samples[Math.min(samples.length - 1, idx + 1)] || s0;
      out[i] = s0 + (s1 - s0) * frac;
    }
    return out;
  }

  async function decodeBlobToPcm16k(blob) {
    const ab = await blob.arrayBuffer();
    const fast = tryDecodeWav16kFast(ab);
    if (fast) return fast;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) throw new Error("Web Audio API unavailable to decode recording");
    const actx = new AudioCtx();
    let decoded;
    try {
      decoded = await actx.decodeAudioData(ab.slice(0));
    } finally {
      try {
        actx.close();
      } catch (_) {}
    }

    const chCount = decoded.numberOfChannels || 1;
    const len = decoded.length;
    const sr = decoded.sampleRate || 48000;

    // Prefer OfflineAudioContext high-quality sinc resampling to 16 kHz mono when available
    const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (OfflineCtx && sr !== 16000) {
      try {
        const targetFrames = Math.max(1, Math.ceil((len * 16000) / sr));
        const offCtx = new OfflineCtx(1, targetFrames, 16000);
        const src = offCtx.createBufferSource();
        src.buffer = decoded;
        src.connect(offCtx.destination);
        src.start(0);
        const rendered = await offCtx.startRendering();
        return new Float32Array(rendered.getChannelData(0));
      } catch (_) {}
    }

    const mono = new Float32Array(len);
    for (let c = 0; c < chCount; c++) {
      const chData = decoded.getChannelData(c);
      for (let i = 0; i < len; i++) mono[i] += chData[i] / chCount;
    }
    return sr === 16000 ? mono : linearResample(mono, sr, 16000);
  }

  async function status(lang) {
    const code = normLang(lang);
    const meta = PACK_META[code];
    if (!isSupported()) {
      return {
        ok: true,
        supported: false,
        lang: code,
        file: meta.file,
        label: meta.name,
        dlMb: meta.dlMb,
        installed: false,
        installedLangs: [],
      };
    }
    const res = await rpc({ type: "status", lang: code });
    return Object.assign({ supported: true }, res);
  }

  function download(lang, onProgress) {
    const code = normLang(lang);
    const meta = PACK_META[code];
    const key = meta.file;
    if (activeDownloads.has(key)) {
      const shared = activeDownloads.get(key);
      if (typeof onProgress === "function") shared.listeners.add(onProgress);
      return shared.promise;
    }
    const listeners = new Set();
    if (typeof onProgress === "function") listeners.add(onProgress);
    const fanout = (ev) => {
      listeners.forEach((fn) => {
        try {
          fn(ev);
        } catch (_) {}
      });
    };
    const promise = rpc({ type: "download", lang: code }, [], fanout).finally(() => {
      activeDownloads.delete(key);
    });
    activeDownloads.set(key, { promise, listeners });
    return promise;
  }

  function remove(lang) {
    return rpc({ type: "delete", lang: normLang(lang) });
  }

  function warmup(lang) {
    return rpc({ type: "warmup", lang: normLang(lang) });
  }

  async function transcribePcm16k(float32Pcm, lang) {
    const code = normLang(lang);
    const copy = float32Pcm instanceof Float32Array ? new Float32Array(float32Pcm) : new Float32Array(float32Pcm || 0);
    return rpc({ type: "transcribe", lang: code, pcm: copy }, [copy.buffer]);
  }

  async function transcribeBlob(blob, lang) {
    const pcm = await decodeBlobToPcm16k(blob);
    return transcribePcm16k(pcm, lang);
  }

  window.WaterTechWebOfflineStt = {
    version: "1.0.0",
    isSupported,
    getPackMeta,
    status,
    download,
    remove,
    warmup,
    transcribePcm16k,
    transcribeBlob,
  };
})();

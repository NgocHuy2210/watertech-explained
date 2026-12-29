/**
 * WaterTech Explained — Pure-JS Distilled 6-Language Semantic KB Router (v1.1)
 * Architecture:
 *   Deterministic FNV-1a 32-bit UTF-8 Subword Hashing (words + bigrams + char 3/4-grams + CJK bigrams)
 *   -> B=8192 signed L2 bag -> Linear(8192 -> 96, INT8) -> GELU -> Linear(96 -> 96) -> L2 norm
 *
 * Distilled from `intfloat/multilingual-e5-small` (EN/VI/ES/JA/ZH/AR).
 * Runs in < 1 ms offline on Web, Android, iOS & existing APKs via Hybrid OTA.
 * Zero hallucination: strictly ranks verified handbook cards (public_kb.json).
 */
/* global TextEncoder */
(function () {
  if (window.WaterTechKbRouter) return;

  var ROOT_PREFIX = (function () {
    try {
      var cs = document.currentScript;
      if (cs && cs.src) return new URL("../", cs.src).href;
    } catch (_) {}
    var p = window.location.pathname || "/";
    if (/\/(?:guides|tools)\/(?:vi|es|ja|zh|ar)\//.test(p)) return "../../";
    if (/\/(?:simulations|guides|tools)\//.test(p)) return "../";
    return "";
  })();
  var MODEL_URL = ROOT_PREFIX + "assets/models/wt_kb_router.json?v=6";

  var state = {
    loading: null,
    ready: false,
    error: null,
    buckets: 8192,
    hidDim: 96,
    outDim: 96,
    cardIds: [],
    w1q: null,      // Int8Array (hidDim * buckets)
    w1Scales: null, // Float32Array (hidDim)
    b1: null,       // Float32Array (hidDim)
    w2: null,       // Float32Array (outDim * hidDim)
    b2: null,       // Float32Array (outDim)
    cardVecs: null, // Float32Array (nCards * outDim) dequantized
    textEnc: (typeof TextEncoder !== "undefined") ? new TextEncoder() : null
  };

  function b64ToBytes(b64) {
    var bin = atob(b64 || "");
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  function decodeInt8(b64) {
    var u8 = b64ToBytes(b64);
    return new Int8Array(u8.buffer, u8.byteOffset, u8.byteLength);
  }

  function decodeFloat32(b64) {
    var u8 = b64ToBytes(b64);
    return new Float32Array(u8.buffer, u8.byteOffset, Math.floor(u8.byteLength / 4));
  }

  function foldSemanticText(s) {
    var str = String(s || "").toLowerCase().replace(/đ/g, "d").replace(/Đ/g, "d");
    if (str.normalize) {
      str = str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }
    str = str.replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627").replace(/\u0640/g, "");
    var out = "";
    for (var i = 0; i < str.length; i++) {
      var cp = str.charCodeAt(i);
      if (
        (cp >= 97 && cp <= 122) ||
        (cp >= 48 && cp <= 57) ||
        cp === 32 ||
        (cp >= 0x0600 && cp <= 0x06FF) || // Arabic
        (cp >= 0x3040 && cp <= 0x30FF) || // Japanese Kana
        (cp >= 0x4E00 && cp <= 0x9FFF)    // CJK Hanzi/Kanji
      ) {
        out += str[i];
      } else {
        out += " ";
      }
    }
    return out.replace(/\s+/g, " ").trim();
  }

  function fnv1aUtf8(str) {
    var bytes;
    if (state.textEnc) {
      bytes = state.textEnc.encode(str);
    } else {
      var raw = unescape(encodeURIComponent(str));
      bytes = new Uint8Array(raw.length);
      for (var k = 0; k < raw.length; k++) bytes[k] = raw.charCodeAt(k);
    }
    var h = 0x811c9dc5;
    for (var i = 0; i < bytes.length; i++) {
      h ^= bytes[i];
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
  }

  function hasCjk(w) {
    for (var i = 0; i < w.length; i++) {
      if (w.charCodeAt(i) >= 0x3040) return true;
    }
    return false;
  }

  function extractSparseBag(text) {
    var folded = foldSemanticText(text);
    if (!folded) return null;
    var map = new Map();
    var mask = state.buckets - 1;

    function addTok(tok, w) {
      var h = fnv1aUtf8(tok);
      var idx = h & mask;
      var sign = ((h >>> 16) & 1) === 0 ? 1.0 : -1.0;
      map.set(idx, (map.get(idx) || 0) + sign * w);
    }

    var words = folded.split(" ");
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (!w) continue;
      var cjk = hasCjk(w);
      if (w.length >= 2 || cjk) addTok("w:" + w, 2.0);
      var compact = "^" + w + "$";
      var L = compact.length;
      for (var n = 3; n <= 4; n++) {
        if (L >= n) {
          for (var j = 0; j <= L - n; j++) {
            addTok("c:" + compact.slice(j, j + n), 0.55);
          }
        }
      }
      if (cjk && w.length >= 2) {
        for (var m = 0; m < w.length - 1; m++) {
          addTok("j:" + w.slice(m, m + 2), 1.4);
        }
      }
    }
    for (var p = 0; p < words.length - 1; p++) {
      addTok("b:" + words[p] + "_" + words[p + 1], 1.2);
    }

    var normSq = 0;
    map.forEach(function (v) { normSq += v * v; });
    if (normSq <= 0) return null;
    var inv = 1.0 / Math.sqrt(normSq);
    var entries = [];
    map.forEach(function (v, k) {
      entries.push(k, v * inv);
    });
    return entries;
  }

  function gelu(x) {
    var k = 0.7978845608028654; // sqrt(2 / pi)
    return 0.5 * x * (1.0 + Math.tanh(k * (x + 0.044715 * x * x * x)));
  }

  function encodeQuery(text) {
    if (!state.ready) return null;
    var bag = extractSparseBag(text);
    if (!bag || !bag.length) return null;

    var B = state.buckets;
    var H = state.hidDim;
    var O = state.outDim;
    var hid = new Float32Array(H);
    var w1q = state.w1q;
    var w1s = state.w1Scales;
    var b1 = state.b1;

    // Sparse matvec: only visits non-zero hashed buckets (~40-80 ints instead of 8192!)
    for (var r = 0; r < H; r++) {
      var rowOff = r * B;
      var acc = 0.0;
      for (var t = 0; t < bag.length; t += 2) {
        acc += w1q[rowOff + bag[t]] * bag[t + 1];
      }
      hid[r] = gelu(acc * w1s[r] + b1[r]);
    }

    var out = new Float32Array(O);
    var w2 = state.w2;
    var b2 = state.b2;
    var nSq = 0.0;
    for (var i = 0; i < O; i++) {
      var off2 = i * H;
      var s = b2[i];
      for (var j = 0; j < H; j++) {
        s += w2[off2 + j] * hid[j];
      }
      out[i] = s;
      nSq += s * s;
    }
    var n = Math.sqrt(nSq);
    if (n > 1e-8) {
      var invN = 1.0 / n;
      for (var q = 0; q < O; q++) out[q] *= invN;
    }
    return out;
  }

  function preload() {
    if (state.ready) return Promise.resolve(true);
    if (state.loading) return state.loading;
    state.loading = fetch(MODEL_URL, { cache: "force-cache" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!data || !data.w1_q_b64 || !data.card_ids) {
          throw new Error("invalid router model payload");
        }
        state.buckets = data.buckets || 8192;
        state.hidDim = data.hid_dim || 96;
        state.outDim = data.out_dim || 96;
        state.cardIds = data.card_ids;
        state.w1q = decodeInt8(data.w1_q_b64);
        state.w1Scales = decodeFloat32(data.w1_scales_b64);
        state.b1 = decodeFloat32(data.b1_b64);
        state.w2 = decodeFloat32(data.w2_b64);
        state.b2 = decodeFloat32(data.b2_b64);

        var cQ = decodeInt8(data.card_q_b64);
        var cS = decodeFloat32(data.card_scales_b64);
        var nC = state.cardIds.length;
        var O = state.outDim;
        var vecs = new Float32Array(nC * O);
        for (var i = 0; i < nC; i++) {
          var sc = cS[i];
          var off = i * O;
          for (var d = 0; d < O; d++) {
            vecs[off + d] = cQ[off + d] * sc;
          }
        }
        state.cardVecs = vecs;
        state.ready = true;
        return true;
      })
      .catch(function (err) {
        state.error = String(err && err.message ? err.message : err);
        state.loading = null;
        return false;
      });
    return state.loading;
  }

  function search(query, topK) {
    if (!state.ready) return [];
    var qVec = encodeQuery(query);
    if (!qVec) return [];
    var nC = state.cardIds.length;
    var O = state.outDim;
    var vecs = state.cardVecs;
    var scored = [];
    for (var i = 0; i < nC; i++) {
      var off = i * O;
      var dot = 0.0;
      for (var d = 0; d < O; d++) dot += qVec[d] * vecs[off + d];
      scored.push({ id: state.cardIds[i], score: dot });
    }
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, topK || 5);
  }

  window.WaterTechKbRouter = {
    isReady: function () { return state.ready; },
    preload: preload,
    encode: encodeQuery,
    search: search,
    getError: function () { return state.error; }
  };
})();

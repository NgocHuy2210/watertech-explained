/**
 * WaterTech Explained — Procedural Ambient Focus Audio Engine (4 Auto-Rotating Research Tracks)
 * - 100% Web Audio API synthesis (~0 KB external MP3s, zero copyright risk, infinite non-repetitive study audio).
 * - Mode B (Auto-Arm): attempts smooth fade-in on load; if browser autoplay policy holds audio, arms seamlessly on the first click/tap/keydown.
 * - Remembers explicit Mute + Volume + Track index across index.html and all 19 simulations/*.html.
 * - Strictly disabled during ?capture=1 and file:// renders.
 */
(function () {
  if (
    location.search.includes("capture=1") ||
    location.search.includes("embed=1") ||
    window.self !== window.top ||
    location.protocol === "file:"
  ) {
    return;
  }

  const TRACKS = [
    {
      id: "deep_lab",
      name: "Deep Lab Focus",
      tempoMs: 5600,
      chords: [
        [130.81, 196.0, 246.94, 293.66, 329.63], // Cmaj9
        [110.0, 164.81, 196.0, 246.94, 261.63],  // Am9
        [174.61, 220.0, 261.63, 329.63, 392.0],  // Fmaj9
        [146.83, 220.0, 246.94, 293.66, 329.63], // G6/D
      ],
      melody: [523.25, 587.33, 659.25, 783.99, 659.25, 493.88],
      rainLevel: 0.0,
      waterLevel: 0.04,
      filterHz: 720,
    },
    {
      id: "rainy_library",
      name: "Rainy Library",
      tempoMs: 6200,
      chords: [
        [146.83, 220.0, 261.63, 329.63], // Dm9
        [116.54, 174.61, 220.0, 293.66], // Bbmaj7
        [130.81, 196.0, 246.94, 329.63], // Cmaj7
        [110.0, 164.81, 220.0, 261.63],  // Am
      ],
      melody: [587.33, 523.25, 440.0, 659.25, 523.25, 392.0],
      rainLevel: 0.14,
      waterLevel: 0.0,
      filterHz: 620,
    },
    {
      id: "midnight_control",
      name: "Midnight Control Room",
      tempoMs: 5200,
      chords: [
        [110.0, 164.81, 196.0, 246.94],  // Am7
        [130.81, 196.0, 246.94, 293.66], // Cmaj9
        [98.0, 146.83, 196.0, 246.94],   // G6
        [116.54, 174.61, 220.0, 261.63], // Fmaj7/Bb
      ],
      melody: [440.0, 493.88, 523.25, 659.25, 587.33, 392.0],
      rainLevel: 0.03,
      waterLevel: 0.11,
      filterHz: 680,
    },
    {
      id: "cleanroom_minimal",
      name: "Cleanroom Minimal",
      tempoMs: 6800,
      chords: [
        [155.56, 233.08, 311.13, 392.0], // Eb maj
        [116.54, 174.61, 233.08, 293.66], // Bb
        [130.81, 196.0, 233.08, 311.13], // Cm7
        [103.83, 155.56, 207.65, 261.63], // Abmaj7
      ],
      melody: [622.25, 587.33, 466.16, 392.0, 523.25, 466.16],
      rainLevel: 0.0,
      waterLevel: 0.06,
      filterHz: 820,
    },
  ];

  const TRACK_ROTATE_MS = 210000; // Auto-switch track every 3.5 minutes

  let ctx = null;
  let masterGain = null;
  let delayNode = null;
  let delayGain = null;
  let noiseGain = null;
  let noiseFilter = null;

  let isPlaying = false;
  let isMuted = localStorage.getItem("wt_audio_muted") === "1";
  let pausedByVoice = false;
  let volume = parseFloat(localStorage.getItem("wt_audio_vol") || "0.24");
  if (Number.isNaN(volume) || volume < 0.02 || volume > 1) volume = 0.24;

  let trackIdx = parseInt(localStorage.getItem("wt_audio_track") || "0", 10) % TRACKS.length;
  if (Number.isNaN(trackIdx) || trackIdx < 0) trackIdx = 0;

  let chordStep = 0;
  let chordTimer = null;
  let rotateTimer = null;

  const STYLE = `
    .wt-audio-pill {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      background: #071322;
      border: 1px solid #1a3550;
      border-radius: 999px;
      padding: 3px 6px 3px 4px;
      font-family: "Inter", "Segoe UI", system-ui, sans-serif;
      color: #cfe6fa;
      font-size: 11.5px;
      white-space: nowrap;
    }
    .wt-audio-btn {
      background: #0a1829;
      border: 1px solid #1e3f5e;
      color: #8fb1cc;
      border-radius: 999px;
      padding: 3px 9px;
      font-size: 11.5px;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-family: inherit;
      transition: border-color 0.14s ease, color 0.14s ease, background 0.14s ease;
    }
    .wt-audio-btn:hover {
      border-color: #38bdf8;
      color: #fff;
    }
    .wt-audio-btn.playing {
      background: rgba(16, 185, 129, 0.16);
      border-color: rgba(16, 185, 129, 0.5);
      color: #6ee7b7;
    }
    .wt-audio-skip {
      background: transparent;
      border: none;
      color: #8fb1cc;
      cursor: pointer;
      font-size: 12px;
      padding: 2px 5px;
      border-radius: 6px;
      line-height: 1;
    }
    .wt-audio-skip:hover {
      color: #38bdf8;
      background: rgba(56, 189, 248, 0.12);
    }
    .wt-audio-vol {
      width: 48px;
      height: 4px;
      accent-color: #38bdf8;
      cursor: pointer;
      vertical-align: middle;
    }
    .wt-eq {
      display: inline-flex;
      align-items: flex-end;
      gap: 2px;
      height: 10px;
    }
    .wt-eq i {
      display: block;
      width: 2px;
      background: currentColor;
      border-radius: 2px;
      height: 4px;
    }
    .wt-audio-btn.playing .wt-eq i:nth-child(1) { animation: wtEq 1.1s infinite ease-in-out; }
    .wt-audio-btn.playing .wt-eq i:nth-child(2) { animation: wtEq 0.85s infinite 0.2s ease-in-out; }
    .wt-audio-btn.playing .wt-eq i:nth-child(3) { animation: wtEq 1.25s infinite 0.4s ease-in-out; }
    @keyframes wtEq {
      0%, 100% { height: 3px; }
      50% { height: 10px; }
    }
    @media (max-width: 780px) {
      .wt-audio-vol,
      .wt-audio-name {
        display: none;
      }
    }
  `;

  function ensureAudioGraph() {
    if (ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    ctx = new AudioCtx();

    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(ctx.destination);

    // Subtle stereo-like delay for lush ambient tail
    delayNode = ctx.createDelay(1.2);
    delayNode.delayTime.value = 0.42;
    delayGain = ctx.createGain();
    delayGain.gain.value = 0.28;
    const delayLP = ctx.createBiquadFilter();
    delayLP.type = "lowpass";
    delayLP.frequency.value = 1200;

    delayNode.connect(delayLP);
    delayLP.connect(delayGain);
    delayGain.connect(delayNode);
    delayLP.connect(masterGain);

    // Soft brown/pink noise generator for Rainy Library & subtle water murmur
    const bufLen = ctx.sampleRate * 3;
    const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufLen; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 2.4;
    }
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuf;
    noiseSrc.loop = true;

    noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "lowpass";
    noiseFilter.frequency.value = 700;

    noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.0001;

    noiseSrc.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(masterGain);
    noiseSrc.start();
  }

  function playPadChord(track) {
    if (!ctx || !isPlaying || ctx.state !== "running") return;
    const now = ctx.currentTime;
    const freqs = track.chords[chordStep % track.chords.length];
    const dur = track.tempoMs / 1000;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(track.filterHz * 0.65, now);
    filter.frequency.exponentialRampToValueAtTime(track.filterHz, now + dur * 0.45);
    filter.frequency.exponentialRampToValueAtTime(track.filterHz * 0.55, now + dur + 1.4);

    const chordGain = ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, now);
    chordGain.gain.linearRampToValueAtTime(0.11 / freqs.length, now + 1.6);
    chordGain.gain.setValueAtTime(0.1 / freqs.length, now + dur * 0.65);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, now + dur + 1.8);

    filter.connect(chordGain);
    chordGain.connect(masterGain);
    chordGain.connect(delayNode);

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? "sine" : "triangle";
      // Subtle detune for warm Rhodes/pad width
      osc.frequency.value = f;
      osc.detune.value = (idx % 2 === 0 ? 1 : -1) * (3 + idx);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + dur + 2.0);
    });

    // Occasional gentle felt-piano harmonic note
    if (Math.random() < 0.72) {
      const noteFreq = track.melody[(chordStep + Math.floor(Math.random() * 2)) % track.melody.length];
      const offset = 0.9 + Math.random() * (dur * 0.4);
      const mOsc = ctx.createOscillator();
      const mGain = ctx.createGain();
      mOsc.type = "sine";
      mOsc.frequency.value = noteFreq;
      mGain.gain.setValueAtTime(0.0001, now + offset);
      mGain.gain.linearRampToValueAtTime(0.045, now + offset + 0.08);
      mGain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 2.6);
      mOsc.connect(mGain);
      mGain.connect(masterGain);
      mGain.connect(delayNode);
      mOsc.start(now + offset);
      mOsc.stop(now + offset + 2.8);
    }

    chordStep++;
  }

  function applyTrackAmbience(track) {
    if (!ctx || !noiseGain || !noiseFilter) return;
    const now = ctx.currentTime;
    const level = Math.max(0.0001, (track.rainLevel || 0) + (track.waterLevel || 0));
    noiseFilter.frequency.setTargetAtTime(track.rainLevel > 0.05 ? 950 : 480, now, 0.8);
    noiseGain.gain.setTargetAtTime(level, now, 1.0);
  }

  function scheduleTrackLoop() {
    clearInterval(chordTimer);
    clearTimeout(rotateTimer);
    const track = TRACKS[trackIdx];
    chordStep = 0;
    applyTrackAmbience(track);
    playPadChord(track);
    chordTimer = setInterval(() => playPadChord(TRACKS[trackIdx]), track.tempoMs);
    rotateTimer = setTimeout(() => nextTrack(true), TRACK_ROTATE_MS);
  }

  function startAudio() {
    pausedByVoice = false;
    ensureAudioGraph();
    if (!ctx) return;
    ctx.resume().then(() => {
      if (ctx.state !== "running") return;
      isPlaying = true;
      isMuted = false;
      localStorage.setItem("wt_audio_muted", "0");
      masterGain.gain.cancelScheduledValues(ctx.currentTime);
      masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.9);
      scheduleTrackLoop();
      syncUI();
    }).catch(() => {});
  }

  function stopAudio(explicitMute, fadeSec = 0.35) {
    isPlaying = false;
    if (explicitMute) {
      pausedByVoice = false;
      isMuted = true;
      localStorage.setItem("wt_audio_muted", "1");
    }
    clearInterval(chordTimer);
    clearTimeout(rotateTimer);
    if (ctx && masterGain) {
      masterGain.gain.cancelScheduledValues(ctx.currentTime);
      masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, fadeSec);
    }
    syncUI();
  }

  function pauseForVoice() {
    if (!isPlaying || isMuted) return false;
    pausedByVoice = true;
    stopAudio(false, 0.03);
    return true;
  }

  function resumeFromVoice() {
    if (!pausedByVoice || isMuted) return false;
    pausedByVoice = false;
    startAudio();
    return true;
  }

  function nextTrack(fromAuto) {
    trackIdx = (trackIdx + 1) % TRACKS.length;
    localStorage.setItem("wt_audio_track", String(trackIdx));
    if (isPlaying) {
      // Smooth mini dip between tracks
      if (ctx && masterGain) {
        const now = ctx.currentTime;
        masterGain.gain.setTargetAtTime(volume * 0.25, now, 0.35);
        setTimeout(() => {
          if (isPlaying && ctx && masterGain) {
            masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.8);
            scheduleTrackLoop();
          }
        }, fromAuto ? 700 : 250);
      } else {
        scheduleTrackLoop();
      }
    } else if (!fromAuto) {
      startAudio();
    }
    syncUI();
  }

  function setVolume(v) {
    volume = Math.max(0.02, Math.min(1, v));
    localStorage.setItem("wt_audio_vol", String(volume));
    if (ctx && masterGain && isPlaying) {
      masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.12);
    }
    document.querySelectorAll(".wt-audio-vol").forEach((el) => {
      el.value = String(volume);
    });
  }

  const AUDIO_I18N = {
    en: {
      off: "Audio Off",
      ready: "Focus Audio",
      playingTitle: (n) => `Playing: ${n} (Click to mute)`,
      mutedTitle: "Focus Audio Muted (Click to play)",
      readyTitle: (n) => `Focus Audio Ready: ${n} (Auto-starts on first click)`,
      skipTitle: "Next ambient track",
      volTitle: "Volume",
    },
    vi: {
      off: "Tắt nhạc",
      ready: "Nhạc tập trung",
      playingTitle: (n) => `Đang phát: ${n} (Bấm để tắt)`,
      mutedTitle: "Đã tắt nhạc nền (Bấm để bật)",
      readyTitle: (n) => `Nhạc tập trung: ${n} (Tự bật khi bấm chuột)`,
      skipTitle: "Chuyển bản nhạc nền tiếp theo",
      volTitle: "Âm lượng",
    },
    es: {
      off: "Audio apagado",
      ready: "Audio ambiental",
      playingTitle: (n) => `Reproduciendo: ${n} (Clic para silenciar)`,
      mutedTitle: "Audio ambiental silenciado (Clic para reproducir)",
      readyTitle: (n) => `Audio ambiental listo: ${n} (Se inicia al primer clic)`,
      skipTitle: "Siguiente pista ambiental",
      volTitle: "Volumen",
    },
    ja: {
      off: "BGMオフ",
      ready: "集中BGM",
      playingTitle: (n) => `再生中: ${n}（クリックでミュート）`,
      mutedTitle: "集中BGMミュート中（クリックで再生）",
      readyTitle: (n) => `集中BGM待機中: ${n}（初回クリックで自動再生）`,
      skipTitle: "次の環境トラックへ",
      volTitle: "音量",
    },
    zh: {
      off: "关闭音乐",
      ready: "专注音频",
      playingTitle: (n) => `正在播放: ${n}（点击静音）`,
      mutedTitle: "专注音频已静音（点击播放）",
      readyTitle: (n) => `专注音频就绪: ${n}（首次点击自动播放）`,
      skipTitle: "下一首环境音轨",
      volTitle: "音量",
    },
  };

  function syncUI() {
    const track = TRACKS[trackIdx];
    const lang = (window.WaterTechI18n && typeof window.WaterTechI18n.getLang === "function")
      ? window.WaterTechI18n.getLang()
      : (document.documentElement.lang || "en");
    const L = AUDIO_I18N[lang] || AUDIO_I18N.en;
    document.querySelectorAll(".wt-audio-pill").forEach((pill) => {
      const btn = pill.querySelector(".wt-audio-btn");
      const nameEl = pill.querySelector(".wt-audio-name");
      const skipBtn = pill.querySelector(".wt-audio-skip");
      const volEl = pill.querySelector(".wt-audio-vol");
      if (btn) {
        btn.classList.toggle("playing", isPlaying);
        btn.title = isPlaying
          ? L.playingTitle(track.name)
          : isMuted
            ? L.mutedTitle
            : L.readyTitle(track.name);
      }
      if (nameEl) {
        nameEl.textContent = isPlaying ? track.name : isMuted ? L.off : L.ready;
      }
      if (skipBtn) skipBtn.title = L.skipTitle;
      if (volEl) volEl.title = L.volTitle;
    });
  }
  window.addEventListener("watertech:langchange", () => syncUI());

  function createAudioPill() {
    const pill = document.createElement("div");
    pill.className = "wt-audio-pill";
    pill.innerHTML = `
      <button type="button" class="wt-audio-btn" aria-label="Toggle Focus Audio">
        <span class="wt-eq"><i></i><i></i><i></i></span>
        <span class="wt-audio-name">Focus Audio</span>
      </button>
      <button type="button" class="wt-audio-skip" title="Next ambient track" aria-label="Next track">⏭</button>
      <input type="range" class="wt-audio-vol" min="0.04" max="0.65" step="0.02" value="${volume}" title="Volume" aria-label="Focus Audio Volume" />
    `;
    pill.querySelector(".wt-audio-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      if (isPlaying) stopAudio(true);
      else startAudio();
    });
    pill.querySelector(".wt-audio-skip").addEventListener("click", (e) => {
      e.stopPropagation();
      nextTrack(false);
    });
    pill.querySelector(".wt-audio-vol").addEventListener("input", (e) => {
      e.stopPropagation();
      setVolume(parseFloat(e.target.value));
    });
    return pill;
  }

  function armAutoStart() {
    if (isMuted) return;
    // Try immediate start (works if browser already granted autoplay for this origin)
    ensureAudioGraph();
    if (ctx && ctx.state === "running") {
      startAudio();
      return;
    }
    const unlock = (e) => {
      if (e.target && e.target.closest && e.target.closest(".wt-audio-pill, .wt-mic")) {
        cleanup();
        return;
      }
      cleanup();
      if (!isMuted && !isPlaying) startAudio();
    };
    const cleanup = () => {
      window.removeEventListener("pointerdown", unlock, true);
      window.removeEventListener("keydown", unlock, true);
    };
    window.addEventListener("pointerdown", unlock, true);
    window.addEventListener("keydown", unlock, true);
  }

  function mount() {
    const styleEl = document.createElement("style");
    styleEl.textContent = STYLE;
    document.head.appendChild(styleEl);

    // Mount into index.html topbar or lab #wt-sim-topbar
    const target =
      document.getElementById("audio-switcher-mount") ||
      document.getElementById("wt-sim-audio-slot");
    if (target && !target.querySelector(".wt-audio-pill")) {
      target.appendChild(createAudioPill());
    }
    syncUI();
    armAutoStart();
  }

  window.WaterTechAudio = {
    start: startAudio,
    stop: () => stopAudio(true),
    pauseForVoice,
    resumeFromVoice,
    isPlaying: () => isPlaying,
    isMuted: () => isMuted,
    next: () => nextTrack(false),
    setVolume,
    tracks: TRACKS.map((t) => t.name),
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();

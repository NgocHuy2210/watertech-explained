/**
 * WaterTech FM — Vice City Style Engineering Radio Tuner & Country Environmental News Radio
 * - 6 Procedural Music Stations (100% Web Audio API synthesis, zero copyright risk, offline-ready):
 *     88.5 FM Lo-Fi Study | 98.4 FM Vice Synthwave | 94.2 FM Rainy Jazz |
 *     101.3 FM SCADA Cyber | 91.7 FM Rainy Library | 96.0 FM Cleanroom Zen
 * - 104.7 FM Live Environmental News Radio by Country (VN / US / ES / JA / ZH):
 *     Fetches live regional water & environmental headlines via Edge-cached /env-news endpoint,
 *     plays a ducked broadcast newsroom bed + reads headlines aloud via native SpeechSynthesis.
 * - Authentic FM static crackle on station tune, Vice City HUD toast, keyboard `R` quick-tune,
 *   full 5-language UI, and strict Dark SCADA + Light Daylight CAD contrast (`html[data-wt-mode="light"]`).
 * - Strictly disabled during ?capture=1, ?embed=1, and file:// renders.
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

  const API_BASE = (window.WATERTECH_CHAT_ENDPOINT || "https://api.watertechexplained.tech").replace(/\/$/, "");
  const NEWS_ENDPOINT = API_BASE + "/env-news";
  const NEWS_AUDIO_ENDPOINT = API_BASE + "/env-news-audio";

  const STATIONS = [
    {
      id: "lofi_study",
      freq: "88.5",
      type: "music",
      engine: "lofi",
      accent: "#38bdf8",
      icon: "🎧",
      name: { en: "Lo-Fi Study", vi: "Lo-Fi Học & Thiết Kế", es: "Lo-Fi Estudio", ja: "Lo-Fi スタディ", zh: "Lo-Fi 专注电台" },
      tag: { en: "Warm Rhodes · 78 BPM Chill Beats", vi: "Piano điện ấm · 78 BPM êm dịu", es: "Rhodes cálido · 78 BPM", ja: "温かいエレピ · 78 BPM", zh: "温暖电钢 · 78 BPM 轻节拍" },
      bpm: 78,
      chords: [
        [130.81, 196.0, 246.94, 293.66, 329.63], // Cmaj9
        [110.0, 164.81, 196.0, 246.94, 261.63],  // Am9
        [174.61, 220.0, 261.63, 329.63, 392.0],  // Fmaj9
        [146.83, 220.0, 246.94, 293.66, 329.63], // Dm9/G
      ],
      melody: [523.25, 587.33, 659.25, 783.99, 659.25, 493.88, 523.25, 440.0],
      rainLevel: 0.04,
      filterHz: 880,
    },
    {
      id: "vice_synthwave",
      freq: "98.4",
      type: "music",
      engine: "synthwave",
      accent: "#f472b6",
      icon: "🌴",
      name: { en: "Vice Synthwave", vi: "Vice City 80s Synth", es: "Vice Synthwave 80s", ja: "バイス・シンセウェーブ", zh: "罪恶都市 80s 合成波" },
      tag: { en: "1986 Neon Outrun · 108 BPM Analog Bass", vi: "Hoài niệm 1986 · Bass Analog 108 BPM", es: "Neon 1986 · Bajo analógico 108 BPM", ja: "80年代ネオン · 108 BPM ベース", zh: "80年代复古霓虹 · 108 BPM" },
      bpm: 108,
      bass: [110.0, 110.0, 87.31, 87.31, 130.81, 130.81, 98.0, 98.0], // A2 F2 C3 G2
      chords: [
        [220.0, 261.63, 329.63, 392.0],  // Am7
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [261.63, 329.63, 392.0, 493.88], // Cmaj7
        [196.0, 246.94, 293.66, 392.0],  // G
      ],
      arp: [440.0, 523.25, 659.25, 783.99, 659.25, 523.25, 587.33, 493.88],
      rainLevel: 0.0,
      filterHz: 1450,
    },
    {
      id: "rainy_jazz",
      freq: "94.2",
      type: "music",
      engine: "jazz",
      accent: "#f59e0b",
      icon: "🎷",
      name: { en: "Midnight Jazz", vi: "Jazz Đêm Mưa", es: "Jazz de Medianoche", ja: "ミッドナイト・ジャズ", zh: "午夜雨声爵士" },
      tag: { en: "Walking Bass · Lounge Chords & Rain", vi: "Walking Bass · Hợp âm Jazz & Tiếng mưa", es: "Bajo caminante · Acordes & lluvia", ja: "ウォーキングベース＆雨音", zh: "行进贝斯 · 爵士和弦与雨声" },
      bpm: 92,
      bass: [146.83, 164.81, 174.61, 196.0, 196.0, 174.61, 164.81, 130.81],
      chords: [
        [146.83, 220.0, 261.63, 329.63, 349.23], // Dm9
        [196.0, 246.94, 329.63, 349.23, 440.0],  // G13
        [130.81, 196.0, 246.94, 293.66, 329.63], // Cmaj9
        [110.0, 164.81, 196.0, 261.63, 329.63],  // Am7
      ],
      melody: [587.33, 523.25, 493.88, 440.0, 659.25, 587.33, 523.25, 392.0],
      rainLevel: 0.13,
      filterHz: 780,
    },
    {
      id: "scada_cyber",
      freq: "101.3",
      type: "music",
      engine: "cyber",
      accent: "#22d3ee",
      icon: "⚡",
      name: { en: "SCADA Control FM", vi: "SCADA Phòng Điều Khiển", es: "SCADA Control FM", ja: "SCADA 制御室 FM", zh: "SCADA 赛博中控台" },
      tag: { en: "116 BPM Tech Pulse · Night-Shift Mode", vi: "Nhịp điện tử 116 BPM · Ca trực đêm", es: "Pulso tech 116 BPM · Turno noche", ja: "116 BPM テックパルス", zh: "116 BPM 科技脉冲 · 夜班模式" },
      bpm: 116,
      bass: [82.41, 82.41, 98.0, 98.0, 73.42, 73.42, 82.41, 110.0], // E2 G2 D2 E2/A2
      chords: [
        [164.81, 246.94, 293.66, 329.63], // Em7
        [196.0, 246.94, 293.66, 392.0],   // G
        [146.83, 220.0, 293.66, 369.99],  // D
        [164.81, 196.0, 246.94, 329.63],  // Em
      ],
      arp: [329.63, 392.0, 493.88, 659.25, 587.33, 493.88, 392.0, 329.63],
      rainLevel: 0.02,
      filterHz: 1180,
    },
    {
      id: "rainy_library",
      freq: "91.7",
      type: "music",
      engine: "ambient",
      accent: "#60a5fa",
      icon: "🌧️",
      name: { en: "Rainy Library", vi: "Thư Viện Mưa Rơi", es: "Biblioteca con Lluvia", ja: "雨の図書館", zh: "雨夜图书馆" },
      tag: { en: "Soft Ambient Pads · Deep Reading", vi: "Âm nền tĩnh lặng · Đọc tài liệu sâu", es: "Pads suaves · Lectura profunda", ja: "静かなアンビエント＆雨", zh: "轻柔氛围音 · 深度阅读" },
      bpm: 60,
      chords: [
        [146.83, 220.0, 261.63, 329.63],
        [116.54, 174.61, 220.0, 293.66],
        [130.81, 196.0, 246.94, 329.63],
        [110.0, 164.81, 196.0, 261.63],
      ],
      melody: [587.33, 523.25, 440.0, 659.25, 523.25, 392.0],
      rainLevel: 0.16,
      filterHz: 620,
    },
    {
      id: "cleanroom_zen",
      freq: "96.0",
      type: "music",
      engine: "ambient",
      accent: "#a78bfa",
      icon: "💧",
      name: { en: "Cleanroom Zen", vi: "Phòng Sạch Thiền Tĩnh", es: "Zen Sala Limpia", ja: "クリーンルーム・ゼン", zh: "洁净室禅意" },
      tag: { en: "Minimal Harmonics · Exam Focus", vi: "Hòa âm tối giản · Ôn thi tập trung", es: "Armónicos mínimos · Concentración", ja: "ミニマル倍音 · 試験集中", zh: "极简泛音 · 备考专注" },
      bpm: 54,
      chords: [
        [155.56, 233.08, 311.13, 392.0],
        [116.54, 174.61, 233.08, 293.66],
        [130.81, 196.0, 233.08, 311.13],
        [103.83, 155.56, 207.65, 261.63],
      ],
      melody: [622.25, 587.33, 466.16, 392.0, 523.25, 466.16],
      rainLevel: 0.05,
      filterHz: 820,
    },
    {
      id: "eco_news_fm",
      freq: "104.7",
      type: "news",
      engine: "newsbed",
      accent: "#10b981",
      icon: "🎙️",
      name: { en: "Eco News Radio", vi: "Đài Tin Môi Trường", es: "Radio Eco Noticias", ja: "環境ニュースFM", zh: "环境新闻广播台" },
      tag: { en: "Live Regional Water & Env Broadcast", vi: "Điểm tin Nước & Môi trường theo quốc gia", es: "Boletín ambiental en vivo por país", ja: "国別 水処理・環境ニュース速報", zh: "分国别水处理与环保实时播报" },
      bpm: 96,
      chords: [
        [130.81, 196.0, 261.63, 329.63],
        [146.83, 220.0, 293.66, 349.23],
      ],
      rainLevel: 0.0,
      filterHz: 740,
    },
  ];

  const NEWS_COUNTRIES = [
    {
      code: "vn",
      flag: "🇻🇳",
      label: "Việt Nam",
      speechLang: "vi-VN",
      intro: "Đây là Đài Tin tức Môi trường WaterTech 104 phẩy 7 FM. Điểm tin nước và môi trường Việt Nam.",
      fallback: [
        { title: "QCVN 14:2025 và QCVN 40:2025/BTNMT chính thức áp dụng cơ chế phân tầng lưu lượng và bỏ hệ số Kq, Kf.", source: "WaterTech Desk", link: "https://watertechexplained.tech/simulations/custom_process_builder.html?lang=vi" },
        { title: "Xu hướng tuần hoàn và tái sử dụng nước thải khu công nghiệp theo Nghị định 05/2025 và 48/2026.", source: "WaterTech Desk", link: "https://watertechexplained.tech/simulations/cooling_tower_reuse_lab.html?lang=vi" },
        { title: "Kiểm soát tải lượng tổng và quan trắc nước thải tự động liên tục tại các cụm công nghiệp trọng điểm.", source: "WaterTech Desk", link: "https://watertechexplained.tech/?lang=vi" },
      ],
    },
    {
      code: "us",
      flag: "🇺🇸",
      label: "USA / Global",
      speechLang: "en-US",
      intro: "You are tuned to WaterTech Eco News 104.7 FM. Here are the latest water and environmental engineering headlines.",
      fallback: [
        { title: "US water utilities accelerate PFAS compliance upgrades and digital aeration blower optimization.", source: "WaterTech Desk", link: "https://watertechexplained.tech/simulations/aeration_vfd_lab.html" },
        { title: "Hyperscale data centers expand reclaimed cooling tower water reuse under Title 22 and ASHRAE silica limits.", source: "WaterTech Desk", link: "https://watertechexplained.tech/simulations/cooling_tower_reuse_lab.html" },
        { title: "Municipal wastewater plants adopt MBBR and MBR retrofits to meet stricter ammonia discharge permits.", source: "WaterTech Desk", link: "https://watertechexplained.tech/simulations/custom_process_builder.html" },
      ],
    },
    {
      code: "es",
      flag: "🇪🇸",
      label: "España / LATAM",
      speechLang: "es-ES",
      intro: "Estás escuchando WaterTech Radio Ambiental 104.7 FM. Resumen de noticias de agua y saneamiento.",
      fallback: [
        { title: "Nuevas inversiones en reutilización de aguas regeneradas y modernización de estaciones depuradoras.", source: "WaterTech Desk", link: "https://watertechexplained.tech/?lang=es" },
        { title: "Eficiencia energética en aireación biológica y control avanzado de nitrificación en PTAR urbanas.", source: "WaterTech Desk", link: "https://watertechexplained.tech/simulations/aeration_vfd_lab.html?lang=es" },
      ],
    },
    {
      code: "ja",
      flag: "🇯🇵",
      label: "日本",
      speechLang: "ja-JP",
      intro: "WaterTech 環境ニュースラジオ 104.7 FM です。水処理および環境分野の最新ニュースをお伝えします。",
      fallback: [
        { title: "下水処理場における省エネ曝気制御と再生水利用の高度化が進展。", source: "WaterTech Desk", link: "https://watertechexplained.tech/?lang=ja" },
        { title: "産業排水の膜分離活性汚泥法（MBR）導入と汚泥減容化技術の最新動向。", source: "WaterTech Desk", link: "https://watertechexplained.tech/simulations/mbr_fouling_lab.html?lang=ja" },
      ],
    },
    {
      code: "zh",
      flag: "🇨🇳",
      label: "中国",
      speechLang: "zh-CN",
      intro: "欢迎收听 WaterTech 环境新闻电台 104.7 FM，为您播报最新水处理与环保资讯。",
      fallback: [
        { title: "工业园区污水处理厂加速推进提标改造、节能曝气与中水回用升级。", source: "WaterTech Desk", link: "https://watertechexplained.tech/?lang=zh" },
        { title: "高氨氮废水硝化碱度平衡与膜生物反应器（MBR）低碳运行成为行业关注焦点。", source: "WaterTech Desk", link: "https://watertechexplained.tech/simulations/custom_process_builder.html?lang=zh" },
      ],
    },
    {
      code: "sa",
      flag: "🇸🇦",
      label: "العربية (MENA)",
      speechLang: "ar-SA",
      intro: "مرحباً بكم في إذاعة WaterTech للأخبار البيئية 104.7 FM، إليكم أبرز أخبار معالجة المياه والتحلية.",
      fallback: [
        { title: "تسارع مشاريع تحلية المياه بالتناضح العكسي (RO) وإعادة استخدام المياه المعالجة في محطات الشرق الأوسط.", source: "WaterTech Desk", link: "https://watertechexplained.tech/?lang=ar" },
        { title: "تحسين كفاءة التهوية في أحواض الحمأة المنشطة ومفاعلات MBR لخفض استهلاك الطاقة.", source: "WaterTech Desk", link: "https://watertechexplained.tech/simulations/mbr_fouling_lab.html?lang=ar" },
      ],
    },
  ];

  const UI_I18N = {
    en: {
      radioTitle: "WATERTECH FM · VICE TUNER",
      musicSec: "🎵 MUSIC STATIONS (6 GENRES)",
      newsSec: "🎙️ LIVE ENVIRONMENTAL NEWS RADIO",
      countryLbl: "Country Feed:",
      off: "Radio OFF",
      ready: "FM Radio",
      nextStory: "⏭ Next Story",
      voiceOn: "🔊 Newscaster ON",
      voiceOff: "🔇 Music Bed Only",
      loadingNews: "Tuning live environmental news feed…",
      readMore: "Source ↗",
      hint: "Press R anywhere to switch FM station",
      deviceVoice: "● Device Neural",
    },
    vi: {
      radioTitle: "WATERTECH FM · ĐÀI RADIO VICE",
      musicSec: "🎵 KÊNH NHẠC NỀN (6 THỂ LOẠI)",
      newsSec: "🎙️ ĐÀI TIN TỨC MÔI TRƯỜNG THEO QUỐC GIA",
      countryLbl: "Chọn quốc gia:",
      off: "Tắt Radio",
      ready: "FM Radio",
      nextStory: "⏭ Tin tiếp theo",
      voiceOn: "🔊 Đang đọc bản tin",
      voiceOff: "🔇 Chỉ nhạc nền",
      loadingNews: "Đang dò sóng tin tức môi trường…",
      readMore: "Đọc bài ↗",
      hint: "Nhấn phím R để chuyển kênh nhanh kiểu Vice City",
      deviceVoice: "● Giọng máy",
    },
    es: {
      radioTitle: "WATERTECH FM · SINTONIZADOR VICE",
      musicSec: "🎵 EMISORAS MUSICALES (6 GÉNEROS)",
      newsSec: "🎙️ RADIO DE NOTICIAS AMBIENTALES",
      countryLbl: "País:",
      off: "Radio OFF",
      ready: "FM Radio",
      nextStory: "⏭ Siguiente",
      voiceOn: "🔊 Locutor ON",
      voiceOff: "🔇 Solo música",
      loadingNews: "Sintonizando noticias ambientales…",
      readMore: "Fuente ↗",
      hint: "Pulsa R para cambiar de emisora",
      deviceVoice: "● Voz local",
    },
    ja: {
      radioTitle: "WATERTECH FM · バイス・チューナー",
      musicSec: "🎵 音楽ステーション (6ジャンル)",
      newsSec: "🎙️ 国別 環境ニュースラジオ",
      countryLbl: "国・地域:",
      off: "ラジオ OFF",
      ready: "FM Radio",
      nextStory: "⏭ 次のニュース",
      voiceOn: "🔊 読み上げ ON",
      voiceOff: "🔇 BGMのみ",
      loadingNews: "環境ニュースを受信中…",
      readMore: "記事 ↗",
      hint: "R キーで素早く局を切替",
      deviceVoice: "● 端末音声",
    },
    zh: {
      radioTitle: "WATERTECH FM · 罪恶都市电台",
      musicSec: "🎵 音乐频道（6 种风格）",
      newsSec: "🎙️ 分国别环境新闻广播台",
      countryLbl: "选择国家/地区：",
      off: "电台关闭",
      ready: "FM 电台",
      nextStory: "⏭ 下一条",
      voiceOn: "🔊 播音开启",
      voiceOff: "🔇 仅背景乐",
      loadingNews: "正在调频获取最新环保资讯…",
      readMore: "原文 ↗",
      hint: "按键盘 R 键随时切换电台频道",
      deviceVoice: "● 本地语音",
    },
    ar: {
      radioTitle: "WATERTECH FM · راديو التركيز",
      musicSec: "🎵 قنوات الموسيقى (6 أنماط)",
      newsSec: "🎙️ إذاعة الأخبار البيئية المباشرة",
      countryLbl: "المنطقة:",
      off: "إيقاف الراديو",
      ready: "راديو FM",
      nextStory: "⏭ الخبر التالي",
      voiceOn: "🔊 المذيع مفعّل",
      voiceOff: "🔇 موسيقى فقط",
      loadingNews: "جارٍ التقاط أخبار المياه والبيئة…",
      readMore: "المصدر ↗",
      hint: "اضغط مفتاح R لتبديل المحطة بسرعة",
      deviceVoice: "● صوت الجهاز",
    },
  };

  function getLang() {
    if (window.WaterTechI18n && typeof window.WaterTechI18n.getLang === "function") {
      return window.WaterTechI18n.getLang();
    }
    const u = new URLSearchParams(location.search).get("lang");
    if (u && UI_I18N[u]) return u;
    return localStorage.getItem("wt_lang") || "en";
  }

  function defaultCountryForLang(lang) {
    if (lang === "vi") return "vn";
    if (lang === "es") return "es";
    if (lang === "ja") return "ja";
    if (lang === "zh") return "zh";
    if (lang === "ar") return "sa";
    return "us";
  }

  // Persistent state
  let ctx = null;
  let masterGain = null;
  let delayNode = null;
  let delayGain = null;
  let noiseGain = null;
  let noiseFilter = null;
  let noiseBufGlobal = null;

  let isPlaying = false;
  let isMuted = localStorage.getItem("wt_audio_muted") === "1";
  let pausedByVoice = false;
  let volume = parseFloat(localStorage.getItem("wt_audio_vol") || "0.24");
  if (Number.isNaN(volume) || volume < 0.02 || volume > 1) volume = 0.24;

  let stationIdx = parseInt(localStorage.getItem("wt_radio_station") || "0", 10);
  if (Number.isNaN(stationIdx) || stationIdx < 0 || stationIdx >= STATIONS.length) stationIdx = 0;

  let newsCountry = localStorage.getItem("wt_radio_country") || defaultCountryForLang(getLang());
  if (!NEWS_COUNTRIES.some((c) => c.code === newsCountry)) newsCountry = defaultCountryForLang(getLang());
  let newsVoiceEnabled = localStorage.getItem("wt_radio_news_voice") !== "0";

  let stepTimer = null;
  let stepCount = 0;
  let hudTimer = null;
  let dialOpen = false;
  let newsCache = {}; // country -> { items, fetchedAt }
  let newsIdx = 0;
  let newsSpeakTimer = null;
  let newsLoadTimer = null;
  let newsNativeDoneTimer = null;
  let newsRunToken = 0;
  let newsAudioEl = null;
  let newsAudioStatus = ""; // "" | "loading" | "playing" | "device" | "fallback"
  let prefetchedAudioUrl = "";

  const STYLE = `
    .wt-audio-pill {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 3px;
      background: var(--card, #0a1829);
      border: 1px solid var(--border, #1a3550);
      border-radius: 999px;
      padding: 3px 6px 3px 4px;
      font-family: "Inter", "Segoe UI", system-ui, sans-serif;
      color: var(--fg, #cfe6fa);
      font-size: 11.5px;
      white-space: nowrap;
    }
    html[data-wt-mode="light"] .wt-audio-pill {
      background: #ffffff;
      border-color: #cbd5e1;
      color: #0f172a;
    }
    .wt-audio-btn {
      background: var(--card2, #081322);
      border: 1px solid var(--border-hi, #1e3f5e);
      color: var(--muted, #8fb1cc);
      border-radius: 999px;
      padding: 3px 8px;
      font-size: 11px;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-family: inherit;
      transition: border-color 0.14s ease, color 0.14s ease, background 0.14s ease;
    }
    html[data-wt-mode="light"] .wt-audio-btn {
      background: #f1f5f9;
      border-color: #cbd5e1;
      color: #334155;
    }
    .wt-audio-btn:hover { border-color: var(--primary, #38bdf8); color: var(--fg, #fff); }
    .wt-audio-btn.playing {
      background: rgba(16, 185, 129, 0.16);
      border-color: rgba(16, 185, 129, 0.5);
      color: #34d399;
    }
    html[data-wt-mode="light"] .wt-audio-btn.playing {
      background: #ecfdf5;
      border-color: #34d399;
      color: #047857;
    }
    .wt-audio-dial-btn {
      background: transparent;
      border: none;
      color: var(--fg, #e2effa);
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 11px;
      font-weight: 700;
      padding: 2px 5px;
      border-radius: 6px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .wt-audio-dial-btn:hover { background: var(--ai-btn-bg, rgba(56, 189, 248, 0.14)); }
    .wt-audio-skip {
      background: transparent;
      border: none;
      color: var(--muted, #8fb1cc);
      cursor: pointer;
      font-size: 12px;
      padding: 2px 5px;
      border-radius: 6px;
      line-height: 1;
    }
    .wt-audio-skip:hover { color: var(--primary, #38bdf8); background: var(--ai-btn-bg, rgba(56, 189, 248, 0.12)); }
    .wt-audio-vol {
      width: 44px;
      height: 4px;
      accent-color: var(--primary, #38bdf8);
      cursor: pointer;
      vertical-align: middle;
    }
    .wt-eq { display: inline-flex; align-items: flex-end; gap: 2px; height: 10px; }
    .wt-eq i { display: block; width: 2px; background: currentColor; border-radius: 2px; height: 4px; }
    .wt-audio-btn.playing .wt-eq i:nth-child(1) { animation: wtEq 1.0s infinite ease-in-out; }
    .wt-audio-btn.playing .wt-eq i:nth-child(2) { animation: wtEq 0.78s infinite 0.18s ease-in-out; }
    .wt-audio-btn.playing .wt-eq i:nth-child(3) { animation: wtEq 1.15s infinite 0.34s ease-in-out; }
    @keyframes wtEq { 0%, 100% { height: 3px; } 50% { height: 10px; } }

    /* ── Vice City Station Switch HUD Toast ── */
    #wt-radio-hud {
      position: fixed;
      top: 70px;
      left: 50%;
      transform: translateX(-50%) translateY(-10px);
      z-index: 10050;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.22s ease, transform 0.22s ease;
      background: var(--card, #0a1829);
      color: var(--fg, #f8fafc);
      border: 1.5px solid var(--wt-rad-acc, #f472b6);
      border-radius: 12px;
      padding: 10px 18px;
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.42);
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 240px;
      max-width: 92vw;
    }
    html[data-wt-mode="light"] #wt-radio-hud {
      background: #ffffff;
      color: #0f172a;
      box-shadow: 0 12px 30px rgba(15, 23, 42, 0.16);
    }
    #wt-radio-hud.show { opacity: 1; transform: translateX(-50%) translateY(0); }
    .wt-hud-freq {
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 18px;
      font-weight: 900;
      color: var(--wt-rad-acc, #f472b6);
      letter-spacing: 0.03em;
      line-height: 1;
    }
    .wt-hud-meta { display: flex; flex-direction: column; gap: 2px; }
    .wt-hud-name { font-size: 13.5px; font-weight: 900; letter-spacing: 0.02em; }
    .wt-hud-tag { font-size: 11px; color: var(--muted, #94a3b8); font-weight: 600; }

    /* ── Vice City Radio Dial Popover ── */
    #wt-radio-panel {
      position: fixed;
      top: 60px;
      right: 16px;
      z-index: 10040;
      width: min(355px, calc(100vw - 24px));
      max-height: min(78vh, 610px);
      overflow-y: auto;
      background: var(--card, #0a1829);
      color: var(--fg, #eaf4fc);
      border: 1px solid var(--border-hi, #2b547c);
      border-radius: 14px;
      box-shadow: 0 18px 48px rgba(0, 0, 0, 0.48);
      padding: 12px;
      display: none;
      flex-direction: column;
      gap: 10px;
      font-family: "Inter", "Segoe UI", system-ui, sans-serif;
    }
    html[data-wt-mode="light"] #wt-radio-panel {
      background: #ffffff;
      color: #0f172a;
      border-color: #94a3b8;
      box-shadow: 0 16px 40px rgba(15, 23, 42, 0.16);
    }
    #wt-radio-panel.open { display: flex; }
    .wt-rad-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-bottom: 8px;
      border-bottom: 1px solid var(--border, #1a3550);
    }
    .wt-rad-title {
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 11.5px;
      font-weight: 800;
      letter-spacing: 0.06em;
      color: var(--primary, #38bdf8);
    }
    html[data-wt-mode="light"] .wt-rad-title { color: #0369a1; }
    .wt-rad-close {
      background: transparent;
      border: 1px solid var(--border, #1a3550);
      color: var(--muted, #8fb1cc);
      border-radius: 7px;
      width: 26px;
      height: 26px;
      cursor: pointer;
      font-size: 14px;
      line-height: 1;
    }
    .wt-rad-sec {
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 10px;
      font-weight: 800;
      color: var(--muted, #8fb1cc);
      letter-spacing: 0.06em;
    }
    .wt-rad-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
    }
    .wt-rad-st {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
      padding: 7px 9px;
      border-radius: 9px;
      border: 1px solid var(--border, #1a3550);
      background: var(--card2, #081322);
      color: var(--fg, #eaf4fc);
      text-align: left;
      cursor: pointer;
      font-family: inherit;
      transition: border-color 0.13s ease, background 0.13s ease, transform 0.1s ease;
    }
    html[data-wt-mode="light"] .wt-rad-st {
      background: #f8fafc;
      border-color: #cbd5e1;
      color: #0f172a;
    }
    .wt-rad-st:hover { border-color: var(--st-acc, #38bdf8); transform: translateY(-1px); }
    .wt-rad-st.active {
      border-color: var(--st-acc, #38bdf8);
      background: var(--ai-btn-bg, rgba(56, 189, 248, 0.14));
      box-shadow: inset 3px 0 0 var(--st-acc, #38bdf8);
    }
    .wt-rad-st.full { grid-column: span 2; }
    .wt-rad-st-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 10px;
      font-weight: 800;
      color: var(--st-acc, #38bdf8);
    }
    html[data-wt-mode="light"] .wt-rad-st-top { color: #0369a1; }
    .wt-rad-st-name { font-size: 12px; font-weight: 800; color: var(--fg, #eaf4fc); }
    .wt-rad-st-tag { font-size: 10px; color: var(--muted, #8fb1cc); line-height: 1.3; }

    .wt-news-box {
      border: 1px solid var(--border, #1a3550);
      border-radius: 10px;
      background: var(--card2, #071322);
      padding: 9px;
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    html[data-wt-mode="light"] .wt-news-box {
      background: #f8fafc;
      border-color: #cbd5e1;
    }
    .wt-country-row { display: flex; flex-wrap: wrap; gap: 4px; }
    .wt-ctry-btn {
      padding: 4px 7px;
      border-radius: 7px;
      border: 1px solid var(--border, #1a3550);
      background: var(--card, #0a1829);
      color: var(--fg, #e2effa);
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
      font-family: inherit;
    }
    html[data-wt-mode="light"] .wt-ctry-btn {
      background: #ffffff;
      border-color: #cbd5e1;
      color: #0f172a;
    }
    .wt-ctry-btn.active {
      border-color: #10b981;
      background: rgba(16, 185, 129, 0.16);
      color: #34d399;
    }
    html[data-wt-mode="light"] .wt-ctry-btn.active {
      background: #ecfdf5;
      color: #047857;
    }
    .wt-news-ctrls { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .wt-news-act {
      padding: 4px 8px;
      border-radius: 7px;
      border: 1px solid var(--border-hi, #2b547c);
      background: var(--card, #0a1829);
      color: var(--fg, #e2effa);
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
      font-family: inherit;
    }
    html[data-wt-mode="light"] .wt-news-act {
      background: #ffffff;
      border-color: #94a3b8;
      color: #0f172a;
    }
    .wt-news-list { display: flex; flex-direction: column; gap: 5px; max-height: 180px; overflow-y: auto; }
    .wt-news-item {
      padding: 6px 8px;
      border-radius: 7px;
      border: 1px solid var(--border, #1a3550);
      background: var(--card, #0a1829);
      font-size: 11.5px;
      line-height: 1.38;
      cursor: pointer;
    }
    html[data-wt-mode="light"] .wt-news-item {
      background: #ffffff;
      border-color: #e2e8f0;
      color: #0f172a;
    }
    .wt-news-item.now {
      border-color: #10b981;
      box-shadow: inset 3px 0 0 #10b981;
    }
    .wt-news-body {
      margin-top: 4px;
      font-size: 11px;
      line-height: 1.42;
      color: var(--muted, #8fb1cc);
    }
    html[data-wt-mode="light"] .wt-news-body { color: #334155; }
    .wt-news-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 3px;
      font-size: 10px;
      color: var(--muted, #8fb1cc);
    }
    .wt-news-meta a { color: var(--primary, #38bdf8); text-decoration: none; font-weight: 700; }
    html[data-wt-mode="light"] .wt-news-meta a { color: #0369a1; }
    .wt-rad-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 10.5px;
      color: var(--muted, #8fb1cc);
      padding-top: 6px;
      border-top: 1px solid var(--border, #1a3550);
    }
    .wt-rad-vol-wide { width: 92px; accent-color: var(--primary, #38bdf8); cursor: pointer; }
    @media (max-width: 780px) {
      .wt-audio-vol, .wt-audio-name { display: none; }
    }
  `;

  function getStation() {
    return STATIONS[stationIdx] || STATIONS[0];
  }

  function getCountryCfg() {
    return NEWS_COUNTRIES.find((c) => c.code === newsCountry) || NEWS_COUNTRIES[0];
  }

  function ensureAudioGraph() {
    if (ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    ctx = new AudioCtx();

    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(ctx.destination);

    delayNode = ctx.createDelay(1.2);
    delayNode.delayTime.value = 0.38;
    delayGain = ctx.createGain();
    delayGain.gain.value = 0.24;
    const delayLP = ctx.createBiquadFilter();
    delayLP.type = "lowpass";
    delayLP.frequency.value = 1400;
    delayNode.connect(delayLP);
    delayLP.connect(delayGain);
    delayGain.connect(delayNode);
    delayLP.connect(masterGain);

    const bufLen = ctx.sampleRate * 3;
    noiseBufGlobal = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = noiseBufGlobal.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufLen; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 2.4;
    }

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBufGlobal;
    noiseSrc.loop = true;
    noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "lowpass";
    noiseFilter.frequency.value = 720;
    noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.0001;
    noiseSrc.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(masterGain);
    noiseSrc.start();
  }

  // Authentic GTA Vice City FM tuning static burst + station chime
  function playFmStaticBurst() {
    if (!ctx || ctx.state !== "running") return;
    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.26);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.sin((i / len) * Math.PI);
      ch[i] = (Math.random() * 2 - 1) * env * 0.45;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(1400, now);
    bp.frequency.exponentialRampToValueAtTime(2600, now + 0.24);
    bp.Q.value = 1.8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    src.connect(bp);
    bp.connect(g);
    g.connect(masterGain);
    src.start(now);

    // Warm station lock chime
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(getStation().type === "news" ? 660 : 523.25, now + 0.2);
    osc.frequency.setValueAtTime(getStation().type === "news" ? 880 : 659.25, now + 0.29);
    og.gain.setValueAtTime(0.0001, now + 0.2);
    og.gain.linearRampToValueAtTime(0.08, now + 0.23);
    og.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    osc.connect(og);
    og.connect(masterGain);
    osc.start(now + 0.2);
    osc.stop(now + 0.58);
  }

  function playKick(now, punch = 0.22) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(125, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.13);
    g.gain.setValueAtTime(punch, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.18);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  function playSnare(now, vol = 0.08, dur = 0.13) {
    if (!noiseBufGlobal) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBufGlobal;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 1400;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    src.connect(hp);
    hp.connect(g);
    g.connect(masterGain);
    src.start(now, Math.random() * 1.5, dur + 0.02);
  }

  function playHat(now, vol = 0.03) {
    if (!noiseBufGlobal) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBufGlobal;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 5200;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0005, now + 0.045);
    src.connect(hp);
    hp.connect(g);
    g.connect(masterGain);
    src.start(now, Math.random() * 1.5, 0.05);
  }

  function playTone(freq, now, dur, type, amp, filterHz, sendDelay = false) {
    const osc = ctx.createOscillator();
    const flt = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    flt.type = "lowpass";
    flt.frequency.setValueAtTime(filterHz || 1100, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(amp, now + Math.min(0.05, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0006, now + dur);
    osc.connect(flt);
    flt.connect(g);
    g.connect(masterGain);
    if (sendDelay && delayNode) g.connect(delayNode);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  }

  function playChordPad(freqs, now, dur, type, amp, filterHz) {
    const flt = ctx.createBiquadFilter();
    flt.type = "lowpass";
    flt.frequency.setValueAtTime(filterHz, now);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(amp, now + Math.min(0.6, dur * 0.3));
    g.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    flt.connect(g);
    g.connect(masterGain);
    if (delayNode) g.connect(delayNode);
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? "sine" : type;
      osc.frequency.setValueAtTime(f, now);
      osc.detune.setValueAtTime((idx % 2 === 0 ? 1 : -1) * 4, now);
      osc.connect(flt);
      osc.start(now);
      osc.stop(now + dur + 0.06);
    });
  }

  function runSequencerStep() {
    if (!ctx || !isPlaying || ctx.state !== "running") return;
    const st = getStation();
    const now = ctx.currentTime;
    const beatSec = 60 / (st.bpm || 90);
    const step = stepCount++;
    const barPos = step % 8; // 8 eighth-notes per bar
    const chordIdx = Math.floor(step / 16) % st.chords.length;

    if (st.engine === "synthwave") {
      // Driving 80s Vice City bassline + retro snare + neon arp
      const bassNote = st.bass[Math.floor(step / 4) % st.bass.length];
      playTone(bassNote * (step % 2 === 1 ? 2 : 1), now, beatSec * 0.44, "sawtooth", 0.095, 720, false);
      if (barPos === 0 || barPos === 4) playKick(now, 0.24);
      if (barPos === 2 || barPos === 6) playSnare(now, 0.095, 0.16);
      playHat(now, barPos % 2 === 0 ? 0.024 : 0.015);
      if (step % 16 === 0) playChordPad(st.chords[chordIdx], now, beatSec * 7.8, "sawtooth", 0.055, st.filterHz);
      if (step % 2 === 0) {
        const arpNote = st.arp[(step / 2) % st.arp.length];
        playTone(arpNote, now, beatSec * 0.48, "triangle", 0.042, 1900, true);
      }
    } else if (st.engine === "lofi") {
      if (barPos === 0 || barPos === 5) playKick(now, 0.18);
      if (barPos === 4) playSnare(now, 0.055, 0.1);
      if (barPos % 2 === 0) playHat(now, 0.016);
      if (step % 16 === 0) playChordPad(st.chords[chordIdx], now, beatSec * 7.8, "triangle", 0.09, st.filterHz);
      if (step % 4 === 2 && Math.random() > 0.25) {
        const note = st.melody[Math.floor(step / 4) % st.melody.length];
        playTone(note, now, beatSec * 1.4, "sine", 0.045, 1100, true);
      }
    } else if (st.engine === "jazz") {
      // Walking upright bass on quarter beats + mellow Rhodes chords + brush
      if (step % 2 === 0) {
        const bNote = st.bass[(step / 2) % st.bass.length];
        playTone(bNote, now, beatSec * 0.85, "triangle", 0.11, 520, false);
      }
      if (barPos === 2 || barPos === 6) playSnare(now, 0.032, 0.08);
      if (barPos % 2 === 0) playHat(now, 0.014);
      if (step % 16 === 0 || step % 16 === 6) {
        playChordPad(st.chords[chordIdx], now, beatSec * 3.8, "sine", 0.075, st.filterHz);
      }
      if (step % 6 === 3 && Math.random() > 0.3) {
        const note = st.melody[Math.floor(step / 3) % st.melody.length];
        playTone(note, now, beatSec * 1.1, "triangle", 0.04, 980, true);
      }
    } else if (st.engine === "cyber") {
      const bNote = st.bass[Math.floor(step / 4) % st.bass.length];
      playTone(bNote, now, beatSec * 0.4, "sawtooth", 0.08, 620, false);
      if (barPos === 0 || barPos === 4) playKick(now, 0.21);
      if (barPos === 6) playSnare(now, 0.06, 0.11);
      playHat(now, barPos % 2 === 1 ? 0.025 : 0.012);
      const arpNote = st.arp[step % st.arp.length];
      playTone(arpNote, now, beatSec * 0.35, "square", 0.022, 1300, true);
      if (step % 16 === 0) playChordPad(st.chords[chordIdx], now, beatSec * 7.6, "triangle", 0.05, st.filterHz);
    } else if (st.engine === "newsbed") {
      // Gentle BBC/VOV-style newsroom marimba pulse (ducked low when speaking)
      const duck = newsVoiceEnabled ? 0.42 : 0.9;
      if (step % 8 === 0) playChordPad(st.chords[chordIdx], now, beatSec * 3.9, "sine", 0.045 * duck, 680);
      if (step % 2 === 0) {
        const notes = [261.63, 329.63, 392.0, 329.63, 293.66, 349.23, 440.0, 349.23];
        playTone(notes[(step / 2) % notes.length], now, beatSec * 0.32, "sine", 0.026 * duck, 900, true);
      }
    } else {
      // Calm ambient (Rainy Library / Cleanroom Zen)
      if (step % 16 === 0) playChordPad(st.chords[chordIdx], now, beatSec * 7.9, "sine", 0.095, st.filterHz);
      if (step % 8 === 4) {
        const note = st.melody[Math.floor(step / 8) % st.melody.length];
        playTone(note, now, beatSec * 2.2, "sine", 0.036, 950, true);
      }
    }
  }

  function applyRainBed() {
    if (!ctx || !noiseGain) return;
    const st = getStation();
    const lvl = isPlaying ? Math.max(0.0001, st.rainLevel || 0.0001) : 0.0001;
    noiseGain.gain.setTargetAtTime(lvl, ctx.currentTime, 0.35);
    if (noiseFilter) noiseFilter.frequency.setTargetAtTime(st.filterHz || 700, ctx.currentTime, 0.35);
  }

  function ensureNewsAudioEl() {
    if (!newsAudioEl) {
      newsAudioEl = new Audio();
      newsAudioEl.preload = "auto";
    }
    return newsAudioEl;
  }

  function unlockNewsAudioForIOS() {
    try {
      const a = ensureNewsAudioEl();
      if (a.paused && !a.src) {
        // Tiny silent WAV unlock on user gesture for iOS Safari
        a.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
        a.volume = 0.01;
        const p = a.play();
        if (p && typeof p.then === "function") p.then(() => { a.pause(); }).catch(() => {});
      }
    } catch (_) {}
  }

  function getNativeVoiceBridge() {
    try {
      if (window.top && window.top.WaterTechOfflineVoice && typeof window.top.WaterTechOfflineVoice.ttsSpeak === "function") {
        return window.top.WaterTechOfflineVoice;
      }
    } catch (_) {}
    try {
      if (window.WaterTechOfflineVoice && typeof window.WaterTechOfflineVoice.ttsSpeak === "function") {
        return window.WaterTechOfflineVoice;
      }
    } catch (_) {}
    return null;
  }

  function stopNewsSpeech() {
    newsRunToken++;
    newsAudioStatus = "";
    if (newsSpeakTimer) { clearTimeout(newsSpeakTimer); newsSpeakTimer = null; }
    if (newsLoadTimer) { clearTimeout(newsLoadTimer); newsLoadTimer = null; }
    if (newsNativeDoneTimer) { clearTimeout(newsNativeDoneTimer); newsNativeDoneTimer = null; }
    if (newsAudioEl) {
      try {
        newsAudioEl.onended = null;
        newsAudioEl.onerror = null;
        newsAudioEl.onplaying = null;
        newsAudioEl.pause();
        newsAudioEl.removeAttribute("src");
        newsAudioEl.load();
      } catch (_) {}
    }
    try {
      const nv = getNativeVoiceBridge();
      if (nv && typeof nv.ttsStop === "function") nv.ttsStop();
    } catch (_) {}
    try {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch (_) {}
  }

  async function fetchCountryNews(countryCode) {
    const cached = newsCache[countryCode];
    if (cached && Date.now() - cached.fetchedAt < 15 * 60 * 1000 && cached.items.length) {
      return cached.items;
    }
    const cfg = NEWS_COUNTRIES.find((c) => c.code === countryCode) || NEWS_COUNTRIES[0];
    try {
      const res = await fetch(`${NEWS_ENDPOINT}?country=${encodeURIComponent(countryCode)}`);
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.items) && data.items.length) {
          newsCache[countryCode] = { items: data.items, fetchedAt: Date.now() };
          return data.items;
        }
      }
    } catch (_) {}
    newsCache[countryCode] = { items: cfg.fallback, fetchedAt: Date.now() };
    return cfg.fallback;
  }

  function splitIntoSentences(text) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return [];
    const parts = clean.match(/[^.!?。！？]+[.!?。！？]+|[^.!?。！？]+$/g) || [clean];
    const chunks = [];
    let buf = "";
    for (const p of parts) {
      const s = p.trim();
      if (!s) continue;
      if ((buf + " " + s).trim().length > 170 && buf) {
        chunks.push(buf.trim());
        buf = s;
      } else {
        buf = buf ? `${buf} ${s}` : s;
      }
    }
    if (buf.trim()) chunks.push(buf.trim());
    return chunks;
  }

  function buildBroadcastScript(cfg, item, withIntro) {
    const src = item.source ? String(item.source).trim() : "";
    const leadMap = {
      vn: withIntro
        ? `${cfg.intro} Tin đầu tiên${src ? `, theo ${src}` : ""}:`
        : `Tin tiếp theo${src ? `, theo ${src}` : ""}:`,
      us: withIntro
        ? `${cfg.intro} First up${src ? `, from ${src}` : ""}:`
        : `Next story${src ? `, from ${src}` : ""}:`,
      es: withIntro
        ? `${cfg.intro} Primera noticia${src ? `, de ${src}` : ""}:`
        : `Siguiente noticia${src ? `, de ${src}` : ""}:`,
      ja: withIntro
        ? `${cfg.intro} 最初のニュースです。`
        : `次のニュースです。`,
      zh: withIntro
        ? `${cfg.intro} 第一条新闻：`
        : `下一条新闻：`,
      sa: withIntro
        ? `${cfg.intro} الخبر الأول${src ? ` من ${src}` : ""}:`
        : `الخبر التالي${src ? ` من ${src}` : ""}:`,
    };
    const lead = leadMap[cfg.code] || leadMap.us;
    const body = item.summary && item.summary.length > 20 ? item.summary : "";
    return [lead, item.title + ".", body].filter(Boolean).join(" ");
  }

  function prefetchNextNewsAudio(countryCode, nextStoryIdx) {
    const url = `${NEWS_AUDIO_ENDPOINT}?country=${encodeURIComponent(countryCode)}&idx=${nextStoryIdx}&v=5`;
    if (prefetchedAudioUrl === url) return;
    prefetchedAudioUrl = url;
    fetch(url, { mode: "cors" }).catch(() => {});
  }

  function trimCleanScript(text, maxChars, isCjk) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean || clean.length <= maxChars) return clean;
    const cut = clean.slice(0, maxChars);
    const end = Math.max(
      cut.lastIndexOf(". "),
      cut.lastIndexOf("! "),
      cut.lastIndexOf("? "),
      cut.lastIndexOf("。"),
      cut.lastIndexOf("！"),
      cut.lastIndexOf("？"),
      cut.lastIndexOf("؟")
    );
    if (end > Math.floor(maxChars * 0.4)) return cut.slice(0, end + 1).trim();
    const sp = cut.lastIndexOf(" ");
    return (sp > 60 ? cut.slice(0, sp) : cut).trim() + (isCjk ? "。" : ".");
  }

  function speakFallbackNewsVoice(cfg, item, withIntro, token, advanceToNext) {
    if (token !== newsRunToken || !isPlaying || getStation().type !== "news") return;
    const isCjk = cfg.code === "ja" || cfg.code === "zh";
    const rawScript = buildBroadcastScript(cfg, item, withIntro).replace(/\s+/g, " ").trim();
    const maxChars = isCjk ? 420 : (cfg.code === "sa" ? 560 : 780);
    const script = trimCleanScript(rawScript, maxChars, isCjk);
    const speechLang = cfg.speechLang || "en-US";
    const msPerChar = isCjk ? 215 : (cfg.code === "sa" ? 95 : 75);
    const estMs = Math.max(10000, Math.min(58000, Math.round(script.length * msPerChar) + 2200));

    // Priority 1: Native Android System Neural TTS (24kHz on-device, 6 languages, works 100% offline!)
    const nv = getNativeVoiceBridge();
    if (nv && script) {
      try {
        nv.ttsSpeak(script, speechLang);
        newsAudioStatus = "device";
        renderRadioPanel();
        newsNativeDoneTimer = setTimeout(() => {
          newsNativeDoneTimer = null;
          advanceToNext();
        }, estMs);
        return;
      } catch (_) {}
    }

    // Priority 2: Browser Web Speech API fallback (Safari / Chrome / Edge desktop & mobile)
    if (script && typeof window.speechSynthesis !== "undefined" && typeof window.SpeechSynthesisUtterance === "function") {
      try {
        window.speechSynthesis.cancel();
        const utter = new window.SpeechSynthesisUtterance(script);
        utter.lang = speechLang;
        utter.rate = 0.98;
        utter.volume = Math.min(1, Math.max(0.45, volume * 2.5));
        const voices = (typeof window.speechSynthesis.getVoices === "function" ? window.speechSynthesis.getVoices() : []) || [];
        const langPrefix = speechLang.toLowerCase().split("-")[0];
        const exact = voices.filter((v) => v && v.lang && v.lang.toLowerCase().replace("_", "-") === speechLang.toLowerCase());
        const matched = exact.length ? exact : voices.filter((v) => v && v.lang && v.lang.toLowerCase().startsWith(langPrefix));
        const preferred = matched.find((v) => /neural|natural|google|enhanced|siri|premium/i.test(v.name || "")) || matched[0];
        if (preferred) utter.voice = preferred;
        let settled = false;
        const finish = (ok) => {
          if (settled || token !== newsRunToken) return;
          settled = true;
          if (newsNativeDoneTimer) { clearTimeout(newsNativeDoneTimer); newsNativeDoneTimer = null; }
          if (ok) advanceToNext();
          else {
            newsAudioStatus = "fallback";
            renderRadioPanel();
            newsSpeakTimer = setTimeout(() => advanceToNext(), 9000);
          }
        };
        utter.onstart = () => {
          if (token !== newsRunToken) return;
          newsAudioStatus = "device";
          renderRadioPanel();
        };
        utter.onend = () => finish(true);
        utter.onerror = () => finish(false);
        newsNativeDoneTimer = setTimeout(() => finish(true), estMs + 5000);
        newsAudioStatus = "device";
        renderRadioPanel();
        window.speechSynthesis.speak(utter);
        return;
      } catch (_) {}
    }

    // Priority 3: Music-bed-only graceful advance when no TTS engine is available
    newsAudioStatus = "fallback";
    renderRadioPanel();
    newsSpeakTimer = setTimeout(() => advanceToNext(), 9000);
  }

  function speakNewsQueue(withIntro) {
    stopNewsSpeech();
    if (!isPlaying || getStation().type !== "news") return;
    const token = ++newsRunToken;
    const cfg = getCountryCfg();
    const items = (newsCache[cfg.code] && newsCache[cfg.code].items) || cfg.fallback;
    if (!items.length) return;
    newsIdx = newsIdx % items.length;
    const item = items[newsIdx];
    if (!newsVoiceEnabled) {
      renderRadioPanel();
      return;
    }

    const advanceToNext = () => {
      if (token !== newsRunToken || !isPlaying || getStation().type !== "news") return;
      newsIdx = (newsIdx + 1) % items.length;
      newsSpeakTimer = setTimeout(() => {
        if (token !== newsRunToken || !isPlaying || getStation().type !== "news") return;
        if (ctx && ctx.state === "running") {
          playTone(660, ctx.currentTime, 0.14, "sine", 0.05, 1200, false);
          playTone(880, ctx.currentTime + 0.12, 0.18, "sine", 0.05, 1200, false);
        }
        speakNewsQueue(false);
      }, 1600);
    };

    // Offline / Airplane Mode: speak immediately via on-device Neural TTS (0ms wait)
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      speakFallbackNewsVoice(cfg, item, withIntro, token, advanceToNext);
      return;
    }

    newsAudioStatus = "loading";
    renderRadioPanel();

    const audioUrl = `${NEWS_AUDIO_ENDPOINT}?country=${encodeURIComponent(cfg.code)}&idx=${newsIdx}&v=5`;
    const a = ensureNewsAudioEl();
    a.volume = Math.min(1, Math.max(0.35, volume * 2.4));

    let fallbackTriggered = false;
    const triggerFallback = () => {
      if (fallbackTriggered || token !== newsRunToken || !isPlaying || getStation().type !== "news") return;
      fallbackTriggered = true;
      if (newsLoadTimer) { clearTimeout(newsLoadTimer); newsLoadTimer = null; }
      try {
        a.onplaying = null;
        a.onended = null;
        a.onerror = null;
        a.pause();
        a.removeAttribute("src");
        a.load();
      } catch (_) {}
      speakFallbackNewsVoice(cfg, item, withIntro, token, advanceToNext);
    };

    // Watchdog: never get stuck forever on "Studio AI…" if upstream audio stalls or drops
    newsLoadTimer = setTimeout(() => {
      newsLoadTimer = null;
      triggerFallback();
    }, 15500);

    a.onplaying = () => {
      if (token !== newsRunToken) return;
      if (newsLoadTimer) { clearTimeout(newsLoadTimer); newsLoadTimer = null; }
      newsAudioStatus = "playing";
      renderRadioPanel();
      // Warm Cloudflare Edge cache for the next story while current story plays!
      prefetchNextNewsAudio(cfg.code, (newsIdx + 1) % items.length);
    };
    a.onended = () => {
      if (newsLoadTimer) { clearTimeout(newsLoadTimer); newsLoadTimer = null; }
      advanceToNext();
    };
    a.onerror = () => triggerFallback();

    a.src = audioUrl;
    const playProm = a.play();
    if (playProm && typeof playProm.catch === "function") {
      playProm.catch(() => triggerFallback());
    }
  }

  function startSequencer() {
    if (stepTimer) clearInterval(stepTimer);
    stepCount = 0;
    const st = getStation();
    const eighthMs = Math.max(160, Math.round((60000 / (st.bpm || 90)) / 2));
    runSequencerStep();
    stepTimer = setInterval(runSequencerStep, eighthMs);
    applyRainBed();
  }

  function flashViceHud() {
    const hud = document.getElementById("wt-radio-hud");
    if (!hud) return;
    const st = getStation();
    const lang = getLang();
    const name = st.name[lang] || st.name.en;
    const tag =
      st.type === "news"
        ? `${getCountryCfg().flag} ${getCountryCfg().label} · ${st.tag[lang] || st.tag.en}`
        : st.tag[lang] || st.tag.en;
    hud.style.setProperty("--wt-rad-acc", st.accent);
    hud.innerHTML = `
      <div class="wt-hud-freq">${st.freq}<span style="font-size:10px;display:block;opacity:.75;">MHz FM</span></div>
      <div class="wt-hud-meta">
        <div class="wt-hud-name">${st.icon} ${name}</div>
        <div class="wt-hud-tag">${tag}</div>
      </div>
    `;
    hud.classList.add("show");
    if (hudTimer) clearTimeout(hudTimer);
    hudTimer = setTimeout(() => hud.classList.remove("show"), 2500);
  }

  async function startAudio(withStatic = false) {
    unlockNewsAudioForIOS();
    ensureAudioGraph();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      try { await ctx.resume(); } catch (_) {}
    }
    isPlaying = true;
    isMuted = false;
    localStorage.setItem("wt_audio_muted", "0");
    masterGain.gain.cancelScheduledValues(ctx.currentTime);
    masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.25);

    if (withStatic) playFmStaticBurst();
    startSequencer();
    syncUI();

    if (getStation().type === "news") {
      const reqCountry = newsCountry;
      renderRadioPanel();
      await fetchCountryNews(reqCountry);
      if (!isPlaying || getStation().type !== "news" || newsCountry !== reqCountry) return;
      renderRadioPanel();
      speakNewsQueue(true);
    } else {
      stopNewsSpeech();
    }
  }

  function stopAudio(explicitMute) {
    isPlaying = false;
    stopNewsSpeech();
    if (stepTimer) { clearInterval(stepTimer); stepTimer = null; }
    if (ctx && masterGain) {
      masterGain.gain.cancelScheduledValues(ctx.currentTime);
      masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
    }
    if (ctx && noiseGain) noiseGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
    if (explicitMute) {
      isMuted = true;
      localStorage.setItem("wt_audio_muted", "1");
    }
    syncUI();
  }

  function tuneStation(indexOrId) {
    let idx = typeof indexOrId === "number"
      ? ((indexOrId % STATIONS.length) + STATIONS.length) % STATIONS.length
      : STATIONS.findIndex((s) => s.id === indexOrId);
    if (idx < 0) idx = 0;
    stationIdx = idx;
    localStorage.setItem("wt_radio_station", String(stationIdx));
    flashViceHud();
    if (!isPlaying) {
      startAudio(true);
    } else {
      playFmStaticBurst();
      stopNewsSpeech();
      startSequencer();
      syncUI();
      if (getStation().type === "news") {
        const reqCountry = newsCountry;
        newsIdx = 0;
        renderRadioPanel();
        fetchCountryNews(reqCountry).then(() => {
          if (!isPlaying || getStation().type !== "news" || newsCountry !== reqCountry) return;
          renderRadioPanel();
          speakNewsQueue(true);
        });
      }
    }
    renderRadioPanel();
  }

  function setNewsCountry(code) {
    if (!NEWS_COUNTRIES.some((c) => c.code === code)) return;
    unlockNewsAudioForIOS();
    newsCountry = code;
    newsIdx = 0;
    localStorage.setItem("wt_radio_country", code);
    if (getStation().type !== "news") {
      tuneStation("eco_news_fm");
      return;
    }
    flashViceHud();
    stopNewsSpeech();
    renderRadioPanel();
    fetchCountryNews(code).then(() => {
      if (newsCountry !== code) return;
      renderRadioPanel();
      if (isPlaying) speakNewsQueue(true);
    });
  }

  function setVolume(v) {
    volume = Math.max(0.02, Math.min(0.65, Number(v) || 0.24));
    localStorage.setItem("wt_audio_vol", String(volume));
    if (ctx && masterGain && isPlaying) {
      masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.08);
    }
    if (newsAudioEl) {
      newsAudioEl.volume = Math.min(1, Math.max(0.35, volume * 2.4));
    }
    document.querySelectorAll(".wt-audio-vol, .wt-rad-vol-wide").forEach((el) => {
      el.value = String(volume);
    });
  }

  function pauseForVoice() {
    if (isPlaying) {
      pausedByVoice = true;
      stopAudio(false);
    } else {
      stopNewsSpeech();
    }
  }

  function resumeFromVoice() {
    if (pausedByVoice && !isMuted) {
      pausedByVoice = false;
      startAudio(false);
    }
  }

  function syncUI() {
    const lang = getLang();
    const L = UI_I18N[lang] || UI_I18N.en;
    const st = getStation();
    const stName = st.name[lang] || st.name.en;
    document.querySelectorAll(".wt-audio-pill").forEach((pill) => {
      const btn = pill.querySelector(".wt-audio-btn");
      const dialBtn = pill.querySelector(".wt-audio-dial-btn");
      const nameEl = pill.querySelector(".wt-audio-name");
      if (btn) {
        btn.classList.toggle("playing", isPlaying);
        btn.title = isPlaying ? `${st.freq} FM · ${stName}` : isMuted ? L.off : L.ready;
      }
      if (dialBtn) {
        dialBtn.innerHTML = `<span>${st.icon}</span><span>${st.freq}</span>`;
        dialBtn.title = L.radioTitle;
      }
      if (nameEl) {
        nameEl.textContent = isPlaying ? stName : isMuted ? L.off : L.ready;
      }
    });
  }

  function renderRadioPanel() {
    const panel = document.getElementById("wt-radio-panel");
    if (!panel) return;
    const lang = getLang();
    const L = UI_I18N[lang] || UI_I18N.en;
    const cur = getStation();
    const cCfg = getCountryCfg();
    const newsEntry = newsCache[cCfg.code];
    const newsItems = newsEntry ? newsEntry.items : null;

    const musicHtml = STATIONS.filter((s) => s.type === "music")
      .map((s) => {
        const active = s.id === cur.id;
        return `
          <button type="button" class="wt-rad-st ${active ? "active" : ""}" style="--st-acc:${s.accent}" data-rad-st="${s.id}">
            <span class="wt-rad-st-top"><span>${s.icon} ${s.freq} FM</span><span>${active && isPlaying ? "● ON AIR" : ""}</span></span>
            <span class="wt-rad-st-name">${s.name[lang] || s.name.en}</span>
            <span class="wt-rad-st-tag">${s.tag[lang] || s.tag.en}</span>
          </button>`;
      })
      .join("");

    const newsSt = STATIONS.find((s) => s.type === "news");
    const newsActive = cur.id === newsSt.id;
    const countryBtns = NEWS_COUNTRIES.map(
      (c) => `<button type="button" class="wt-ctry-btn ${c.code === newsCountry ? "active" : ""}" data-rad-ctry="${c.code}">${c.flag} ${c.label}</button>`
    ).join("");

    let newsListHtml = `<div style="font-size:11px;color:var(--muted);padding:4px 2px;">${L.loadingNews}</div>`;
    if (newsItems && newsItems.length) {
      newsListHtml = newsItems
        .map((it, idx) => {
          const isCur = newsActive && idx === newsIdx;
          const sumTxt = it.summary ? String(it.summary).replace(/</g, "&lt;") : "";
          const preview = sumTxt ? (isCur ? sumTxt.slice(0, 380) + (sumTxt.length > 380 ? "…" : "") : sumTxt.slice(0, 120) + (sumTxt.length > 120 ? "…" : "")) : "";
          return `
          <div class="wt-news-item ${isCur ? "now" : ""}" data-news-idx="${idx}">
            <div style="font-weight:700;">${isCur ? "🎙️ " : ""}${String(it.title || "").replace(/</g, "&lt;")}</div>
            ${preview ? `<div class="wt-news-body">${preview}</div>` : ""}
            <div class="wt-news-meta">
              <span>${String(it.source || "Env News").replace(/</g, "&lt;")}</span>
              ${it.link ? `<a href="${it.link}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${L.readMore}</a>` : ""}
            </div>
          </div>`;
        })
        .join("");
    }

    panel.innerHTML = `
      <div class="wt-rad-head">
        <span class="wt-rad-title">📻 ${L.radioTitle}</span>
        <button type="button" class="wt-rad-close" id="wt-rad-close" aria-label="Close">×</button>
      </div>
      <div class="wt-rad-sec">${L.musicSec}</div>
      <div class="wt-rad-grid">${musicHtml}</div>
      <div class="wt-rad-sec">${L.newsSec}</div>
      <button type="button" class="wt-rad-st full ${newsActive ? "active" : ""}" style="--st-acc:${newsSt.accent}" data-rad-st="${newsSt.id}">
        <span class="wt-rad-st-top"><span>${newsSt.icon} ${newsSt.freq} FM · ${cCfg.flag} ${cCfg.label}</span><span>${newsActive && isPlaying ? "● LIVE" : ""}</span></span>
        <span class="wt-rad-st-name">${newsSt.name[lang] || newsSt.name.en}</span>
        <span class="wt-rad-st-tag">${newsSt.tag[lang] || newsSt.tag.en}</span>
      </button>
      <div class="wt-news-box">
        <div style="font-size:10.5px;font-weight:700;color:var(--muted);">${L.countryLbl}</div>
        <div class="wt-country-row">${countryBtns}</div>
        <div class="wt-news-ctrls">
          <button type="button" class="wt-news-act" id="wt-news-voice-tog">${newsVoiceEnabled ? L.voiceOn : L.voiceOff}</button>
          <button type="button" class="wt-news-act" id="wt-news-next">${L.nextStory}</button>
          ${newsActive && newsAudioStatus === "loading" ? `<span style="font-size:10px;color:var(--primary);font-weight:700;">⏳ Studio AI…</span>` : newsActive && newsAudioStatus === "playing" ? `<span style="font-size:10px;color:#10b981;font-weight:700;">● Neural HD</span>` : newsActive && newsAudioStatus === "device" ? `<span style="font-size:10px;color:#0ea5e9;font-weight:700;">${L.deviceVoice || "● Device Neural"}</span>` : ""}
        </div>
        <div class="wt-news-list">${newsListHtml}</div>
      </div>
      <div class="wt-rad-foot">
        <span>${L.hint}</span>
        <input type="range" class="wt-rad-vol-wide" min="0.04" max="0.65" step="0.02" value="${volume}" aria-label="Radio Volume" />
      </div>
    `;

    panel.querySelector("#wt-rad-close").addEventListener("click", () => toggleDial(false));
    panel.querySelectorAll("[data-rad-st]").forEach((btn) => {
      btn.addEventListener("click", () => tuneStation(btn.getAttribute("data-rad-st")));
    });
    panel.querySelectorAll("[data-rad-ctry]").forEach((btn) => {
      btn.addEventListener("click", () => setNewsCountry(btn.getAttribute("data-rad-ctry")));
    });
    panel.querySelector("#wt-news-voice-tog").addEventListener("click", () => {
      newsVoiceEnabled = !newsVoiceEnabled;
      localStorage.setItem("wt_radio_news_voice", newsVoiceEnabled ? "1" : "0");
      if (!newsVoiceEnabled) stopNewsSpeech();
      else if (isPlaying && getStation().type === "news") speakNewsQueue(false);
      renderRadioPanel();
    });
    panel.querySelector("#wt-news-next").addEventListener("click", () => {
      if (getStation().type !== "news") {
        tuneStation("eco_news_fm");
        return;
      }
      const list = (newsCache[newsCountry] && newsCache[newsCountry].items) || getCountryCfg().fallback;
      newsIdx = (newsIdx + 1) % Math.max(1, list.length);
      if (isPlaying) speakNewsQueue(false);
      else renderRadioPanel();
    });
    panel.querySelectorAll("[data-news-idx]").forEach((row) => {
      row.addEventListener("click", () => {
        newsIdx = parseInt(row.getAttribute("data-news-idx"), 10) || 0;
        if (getStation().type !== "news") {
          tuneStation("eco_news_fm");
        } else if (isPlaying) {
          speakNewsQueue(false);
        } else {
          startAudio(true);
        }
      });
    });
    panel.querySelector(".wt-rad-vol-wide").addEventListener("input", (e) => {
      setVolume(parseFloat(e.target.value));
    });
  }

  function positionRadioPanel(panel) {
    if (!panel) return;
    const tb = document.querySelector(".topbar, #wt-sim-topbar");
    const topPx = tb ? Math.max(60, Math.round(tb.getBoundingClientRect().bottom + 6)) : 62;
    panel.style.top = `${topPx}px`;
    panel.style.maxHeight = `calc(100dvh - ${topPx + 14}px)`;
  }

  function toggleDial(force) {
    const panel = document.getElementById("wt-radio-panel");
    if (!panel) return;
    dialOpen = typeof force === "boolean" ? force : !dialOpen;
    if (dialOpen) positionRadioPanel(panel);
    panel.classList.toggle("open", dialOpen);
    if (dialOpen) {
      renderRadioPanel();
      fetchCountryNews(newsCountry).then(() => {
        if (dialOpen) renderRadioPanel();
      });
    }
  }

  function createAudioPill() {
    const pill = document.createElement("div");
    pill.className = "wt-audio-pill";
    pill.innerHTML = `
      <button type="button" class="wt-audio-btn" aria-label="Toggle WaterTech FM Radio">
        <span class="wt-eq"><i></i><i></i><i></i></span>
        <span class="wt-audio-name">FM Radio</span>
      </button>
      <button type="button" class="wt-audio-dial-btn" aria-label="Open Radio Station Dial">🎧 88.5</button>
      <button type="button" class="wt-audio-skip" title="Next FM station (R)" aria-label="Next station">⏭</button>
      <input type="range" class="wt-audio-vol" min="0.04" max="0.65" step="0.02" value="${volume}" title="Volume" aria-label="Radio Volume" />
    `;
    pill.querySelector(".wt-audio-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      if (isPlaying) stopAudio(true);
      else startAudio(true);
    });
    pill.querySelector(".wt-audio-dial-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleDial();
    });
    pill.querySelector(".wt-audio-skip").addEventListener("click", (e) => {
      e.stopPropagation();
      tuneStation(stationIdx + 1);
    });
    pill.querySelector(".wt-audio-vol").addEventListener("input", (e) => {
      e.stopPropagation();
      setVolume(parseFloat(e.target.value));
    });
    return pill;
  }

  function mount() {
    const styleEl = document.createElement("style");
    styleEl.textContent = STYLE;
    document.head.appendChild(styleEl);

    if (!document.getElementById("wt-radio-hud")) {
      const hud = document.createElement("div");
      hud.id = "wt-radio-hud";
      document.body.appendChild(hud);
    }
    if (!document.getElementById("wt-radio-panel")) {
      const panel = document.createElement("div");
      panel.id = "wt-radio-panel";
      panel.addEventListener("click", (e) => e.stopPropagation());
      document.body.appendChild(panel);
    }

    const target =
      document.getElementById("audio-switcher-mount") ||
      document.getElementById("wt-sim-audio-slot");
    if (target && !target.querySelector(".wt-audio-pill")) {
      target.appendChild(createAudioPill());
    }
    syncUI();

    document.addEventListener("click", (e) => {
      if (!dialOpen) return;
      const path = typeof e.composedPath === "function" ? e.composedPath() : [];
      if (path.some((n) => n && (n.id === "wt-radio-panel" || (n.classList && n.classList.contains("wt-audio-pill"))))) return;
      if (e.target && e.target.closest && e.target.closest("#wt-radio-panel, .wt-audio-pill")) return;
      toggleDial(false);
    });

    // Vice City `R` hotkey to cycle FM radio stations (never fires when typing in inputs)
    document.addEventListener("keydown", (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = (e.target && e.target.tagName || "").toUpperCase();
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable)) return;
      if (e.key === "r" || e.key === "R") {
        tuneStation(stationIdx + 1);
      } else if (e.key === "Escape" && dialOpen) {
        toggleDial(false);
      }
    });

    window.addEventListener("watertech:langchange", () => {
      if (!localStorage.getItem("wt_radio_country")) {
        newsCountry = defaultCountryForLang(getLang());
      }
      syncUI();
      if (dialOpen) renderRadioPanel();
    });
  }

  window.WaterTechAudio = {
    start: () => startAudio(true),
    stop: () => stopAudio(true),
    pauseForVoice,
    resumeFromVoice,
    isPlaying: () => isPlaying,
    isMuted: () => isMuted,
    next: () => tuneStation(stationIdx + 1),
    tuneStation,
    setNewsCountry,
    openDial: () => toggleDial(true),
    setVolume,
    stations: STATIONS.map((s) => `${s.freq} FM ${s.name.en}`),
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();

/**
 * WaterTech Explained — Unified Porcelain Site Shell
 * Standardizes the header navbar, container alignment (1240px), theme/lang controls,
 * and footer across ALL static HTML pages (Study Pack, 130+ Calculators, 130+ Guides,
 * Comparisons, Health Audit, Offline AI Kit, Privacy, 404, Arena) while preserving
 * 100% of existing page-specific button IDs and JS event listeners.
 */
(function () {
  "use strict";

  const path = location.pathname || "/";
  if (
    location.search.includes("capture=1") ||
    location.search.includes("embed=1") ||
    location.protocol === "file:" ||
    window.self !== window.top ||
    path.includes("/simulations/") ||
    path.includes("/journey/") ||
    path.includes("/assets/formula_map")
  ) {
    return;
  }
  if (window.__WT_SITE_SHELL_INIT__) return;
  window.__WT_SITE_SHELL_INIT__ = true;

  const SHELL_I18N = {
    en: {
      labs: "Simulations",
      study: "Study Pack",
      guides: "Guides",
      tools: "Calculators",
      research: "Research",
      cta: "⚡ Process Builder",
      app: "📱 Offline App",
      appStripText: "On-site without signal? Run 30 labs, 31 calculators & 6-lang offline voice in the app — free core, 0 ads.",
      appStripBtn: "Get Android App / PWA →",
      appStripClose: "Dismiss app banner",
      audit: "60s Plant Audit",
      offline: "Offline AI",
      youtube: "YouTube",
      privacy: "Privacy Policy",
      copy: "© WaterTech Explained · Interactive Water & Wastewater Engineering Library",
    },
    vi: {
      labs: "Mô phỏng",
      study: "Ôn thi",
      guides: "Cẩm nang",
      tools: "Công cụ tính",
      research: "Nghiên cứu",
      cta: "⚡ Bộ dựng sơ đồ",
      app: "📱 Tải App Offline",
      appStripText: "Mất sóng ngoài hiện trường? Dùng 30 lab, 31 máy tính, tra QCVN 2025 & giọng nói offline ngay trong app — miễn phí, 0 quảng cáo.",
      appStripBtn: "Tải App Android / PWA →",
      appStripClose: "Đóng thanh giới thiệu app",
      audit: "Kiểm toán trạm 60s",
      offline: "AI Offline",
      youtube: "Kênh YouTube",
      privacy: "Chính sách bảo mật",
      copy: "© WaterTech Explained · Thư viện mô phỏng kỹ thuật xử lý nước & QCVN 2025",
    },
    es: {
      labs: "Simulaciones",
      study: "Estudio",
      guides: "Guías",
      tools: "Calculadoras",
      research: "Investigación",
      cta: "⚡ Diseñador 3D",
      app: "📱 App Offline",
      appStripText: "¿En planta sin señal? Usa los 30 labs, calculadoras y voz offline en la app — núcleo gratis, sin anuncios.",
      appStripBtn: "Descargar App / PWA →",
      appStripClose: "Cerrar aviso de app",
      audit: "Auditoría 60s",
      offline: "IA Offline",
      youtube: "YouTube",
      privacy: "Privacidad",
      copy: "© WaterTech Explained · Biblioteca Interactiva de Ingeniería de Aguas",
    },
    ja: {
      labs: "シミュレーション",
      study: "試験対策",
      guides: "ガイド",
      tools: "計算ツール",
      research: "研究",
      cta: "⚡ フロー設計",
      app: "📱 オフラインアプリ",
      appStripText: "現場で圏外でも利用可能：30ラボ・計算ツール・オフライン音声をアプリで（基本無料・広告なし）。",
      appStripBtn: "アプリ / PWA を入手 →",
      appStripClose: "アプリ案内を閉じる",
      audit: "60秒診断",
      offline: "オフラインAI",
      youtube: "YouTube",
      privacy: "プライバシー",
      copy: "© WaterTech Explained · 水処理エンジニアリング対話型ライブラリ",
    },
    zh: {
      labs: "交互模拟",
      study: "备考资料",
      guides: "排查手册",
      tools: "计算工具",
      research: "科研",
      cta: "⚡ 工艺设计器",
      app: "📱 离线应用",
      appStripText: "现场无网也能用：30 个仿真实验、计算器与离线语音装进口袋 — 核心免费，零广告。",
      appStripBtn: "下载 Android / PWA →",
      appStripClose: "关闭应用提示",
      audit: "60秒水厂诊断",
      offline: "离线 AI",
      youtube: "YouTube",
      privacy: "隐私政策",
      copy: "© WaterTech Explained · 水处理工程交互式仿真与计算库",
    },
    ar: {
      labs: "المحاكاة",
      study: "الاختبارات",
      guides: "الأدلة",
      tools: "الحاسبات",
      research: "الأبحاث",
      cta: "⚡ مصمم المحطة",
      app: "📱 تطبيق أوفلاين",
      appStripText: "هل تعمل في المحطة دون إنترنت؟ احصل على 30 مختبراً والحاسبات والصوت الأوفلاين في التطبيق مجاناً ودون إعلانات.",
      appStripBtn: "احصل على التطبيق / PWA ←",
      appStripClose: "إغلاق شريط التطبيق",
      audit: "فحص 60 ثانية",
      offline: "ذكاء محلي",
      youtube: "YouTube",
      privacy: "الخصوصية",
      copy: "© WaterTech Explained · مكتبة هندسة المياه والصرف التفاعلية",
    },
  };

  function getRootPrefix() {
    if (/\/(?:guides|tools)\/(?:vi|es|ja|zh|ar)\//.test(path)) return "../../";
    if (/\/(?:guides|tools)\//.test(path)) return "../";
    return "";
  }

  function detectSection() {
    if (path.includes("/guides/")) return "guides";
    if (path.includes("/tools/")) return "tools";
    if (path.endsWith("study_pack.html")) return "study";
    if (path.endsWith("research.html")) return "research";
    if (path.endsWith("privacy.html") || path.endsWith("404.html") || path.endsWith("arena.html")) return "other";
    return "labs";
  }

  let activeLangOverride = "";

  function detectLang() {
    if (activeLangOverride && SHELL_I18N[activeLangOverride]) return activeLangOverride;
    const spSel = document.getElementById("sp-lang-select");
    if (spSel && spSel.value && SHELL_I18N[spSel.value.toLowerCase()]) {
      return spSel.value.toLowerCase();
    }
    const mDir = path.match(/\/(?:guides|tools)\/(vi|es|ja|zh|ar)\//);
    if (mDir) return mDir[1];
    const staticL = document.body && document.body.getAttribute("data-static-lang");
    if (staticL && SHELL_I18N[staticL]) return staticL;
    const calcL = document.documentElement.getAttribute("data-calc-lang");
    if (calcL && SHELL_I18N[calcL]) return calcL;
    const q = new URLSearchParams(location.search).get("lang");
    if (q && SHELL_I18N[q.toLowerCase()]) return q.toLowerCase();
    const htmlL = (document.documentElement.lang || "").toLowerCase().slice(0, 2);
    if (htmlL && SHELL_I18N[htmlL]) return htmlL;
    try {
      const saved = (localStorage.getItem("wt_lang") || "").toLowerCase().slice(0, 2);
      if (saved && SHELL_I18N[saved]) return saved;
    } catch (_) {}
    return "en";
  }

  function langSubdir(lang) {
    return ["vi", "es", "ja", "zh", "ar"].includes(lang) ? `${lang}/` : "";
  }

  function buildUrls(root, lang) {
    const sub = langSubdir(lang);
    const lq = lang ? `?lang=${lang}` : "";
    const sec = detectSection();
    return {
      home: `${root}index.html${lq}`,
      study: `${root}study_pack.html${lq}`,
      guides: `${root}guides/${sub}index.html`,
      tools: `${root}tools/${sub}index.html`,
      research: `${root}research.html${lq}`,
      builder: `${root}simulations/custom_process_builder.html${lq}`,
      app: `${root}app.html?lang=${lang}&utm_source=${sec}&utm_medium=cta&utm_campaign=operator_launch_2027_01&utm_content=shell_strip`,
      appFooter: `${root}app.html?lang=${lang}&utm_source=${sec}&utm_medium=footer&utm_campaign=operator_launch_2027_01`,
      audit: `${root}tools/wwtp-health-audit-retrofit.html${lq}`,
      offline: `${root}tools/offline-ai-desktop.html${lq}`,
      privacy: `${root}privacy.html`,
    };
  }

  function ensureGoatCounter() {
    if (!location.protocol.startsWith("http")) return;
    if (document.querySelector("script[data-goatcounter]")) return;
    const gc = document.createElement("script");
    gc.setAttribute("data-goatcounter", "https://watertech.goatcounter.com/count");
    gc.async = true;
    gc.src = "https://gc.zgo.at/count.js";
    (document.head || document.documentElement).appendChild(gc);
  }

  function wtTrack(name) {
    try {
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count({ path: name, title: name, event: true });
      }
    } catch (_) {}
  }

  function isAppLanding() {
    return /\/app(?:\.html|\/)?$/i.test(path);
  }

  function buildAppStrip() {
    const sec = document.createElement("aside");
    sec.className = "wt-sh-app-strip";
    sec.id = "wt-app-cta-strip";
    sec.setAttribute("aria-label", "WaterTech Offline App");
    sec.innerHTML = `
      <div class="wt-sh-app-strip-inner">
        <span class="wt-sh-app-strip-text"></span>
        <div class="wt-sh-app-strip-actions">
          <a class="wt-sh-app-strip-btn" data-sh-app="strip" href="#"></a>
          <button type="button" class="wt-sh-app-strip-close" aria-label="Dismiss">✕</button>
        </div>
      </div>
    `;
    const btn = sec.querySelector(".wt-sh-app-strip-btn");
    if (btn) btn.addEventListener("click", () => wtTrack("page-cta-app"));
    const close = sec.querySelector(".wt-sh-app-strip-close");
    if (close) {
      close.addEventListener("click", () => {
        try { sessionStorage.setItem("wt_app_cta_dismissed", "1"); } catch (_) {}
        sec.remove();
      });
    }
    return sec;
  }

  function syncShellLabels(headerEl, footerEl, stripEl) {
    const lang = detectLang();
    const t = SHELL_I18N[lang] || SHELL_I18N.en;
    const root = getRootPrefix();
    const u = buildUrls(root, lang);

    if (headerEl) {
      const brand = headerEl.querySelector(".wt-sh-brand");
      if (brand) brand.setAttribute("href", u.home);
      const map = {
        labs: [t.labs, u.home],
        study: [t.study, u.study],
        guides: [t.guides, u.guides],
        tools: [t.tools, u.tools],
        research: [t.research, u.research],
      };
      Object.keys(map).forEach((k) => {
        const a = headerEl.querySelector(`.wt-sh-nav a[data-sh-nav="${k}"]`);
        if (a) {
          a.textContent = map[k][0];
          a.setAttribute("href", map[k][1]);
        }
      });
      const cta = headerEl.querySelector("a.wt-sh-cta");
      if (cta) {
        cta.textContent = t.cta;
        cta.setAttribute("href", u.builder);
      }
    }

    if (stripEl) {
      const txt = stripEl.querySelector(".wt-sh-app-strip-text");
      const btn = stripEl.querySelector(".wt-sh-app-strip-btn");
      const close = stripEl.querySelector(".wt-sh-app-strip-close");
      if (txt) txt.textContent = t.appStripText;
      if (btn) {
        btn.textContent = t.appStripBtn;
        btn.setAttribute("href", u.app);
      }
      if (close) close.setAttribute("aria-label", t.appStripClose);
    }

    if (footerEl) {
      const cp = footerEl.querySelector(".wt-sh-footer-copy");
      if (cp) cp.textContent = t.copy;
      const fmap = {
        labs: [t.labs, u.home],
        study: [t.study, u.study],
        guides: [t.guides, u.guides],
        tools: [t.tools, u.tools],
        research: [t.research, u.research],
        app: [t.app, u.appFooter],
        audit: [t.audit, u.audit],
        offline: [t.offline, u.offline],
        privacy: [t.privacy, u.privacy],
        youtube: [t.youtube, "https://www.youtube.com/@WaterTechExplained"],
      };
      Object.keys(fmap).forEach((k) => {
        const a = footerEl.querySelector(`a[data-sh-ftr="${k}"]`);
        if (a) {
          a.textContent = fmap[k][0];
          a.setAttribute("href", fmap[k][1]);
        }
      });
    }
  }

  function isHomepage() {
    return (
      path === "/" ||
      path.endsWith("/index.html") && !path.includes("/guides/") && !path.includes("/tools/")
    );
  }

  function buildFooter(root, lang) {
    const f = document.createElement("footer");
    f.className = "wt-sh-footer";
    f.id = "wt-unified-footer";
    f.innerHTML = `
      <div class="wt-sh-footer-inner">
        <div class="wt-sh-footer-copy"></div>
        <div class="wt-sh-footer-links">
          <a data-sh-ftr="labs" href="#"></a>
          <a data-sh-ftr="study" href="#"></a>
          <a data-sh-ftr="guides" href="#"></a>
          <a data-sh-ftr="tools" href="#"></a>
          <a data-sh-ftr="research" href="#"></a>
          <a data-sh-ftr="app" href="#"></a>
          <a data-sh-ftr="audit" href="#"></a>
          <a data-sh-ftr="offline" href="#"></a>
          <a data-sh-ftr="youtube" href="https://www.youtube.com/@WaterTechExplained" target="_blank" rel="noopener"></a>
          <a data-sh-ftr="privacy" href="#"></a>
        </div>
      </div>
    `;
    return f;
  }

  function unifySubpage() {
    if (document.body.classList.contains("wt-native-app") || window.__WT_NATIVE_APP__) {
      return;
    }

    const section = detectSection();
    const root = getRootPrefix();
    const lang = detectLang();

    document.body.classList.add("wt-shell-ready");

    // Homepage already owns the canonical gold-standard topbar (with lab-open SPA overlay);
    // only ensure active state on #nav-labs-link and leave its topbar untouched.
    if (isHomepage()) {
      const labLink = document.getElementById("nav-labs-link");
      if (labLink) labLink.setAttribute("aria-current", "page");
      return;
    }

    const isArena = path.endsWith("arena.html");
    const isStudyPack = path.endsWith("study_pack.html");
    const oldHeader = isArena ? null : document.querySelector("body > header.topbar, header.topbar");

    // Salvage existing live theme button & language switcher (preserving ALL IDs & click handlers!)
    let themeNode = null;
    if (oldHeader) {
      themeNode =
        oldHeader.querySelector("#theme-switcher-mount") ||
        oldHeader.querySelector("#calc-theme-btn") ||
        oldHeader.querySelector("#cmp-theme-btn") ||
        oldHeader.querySelector("#audit-theme-btn") ||
        oldHeader.querySelector("#kit-theme-btn");
    }

    let langNode = null;
    if (oldHeader) {
      langNode =
        oldHeader.querySelector(".lang-seg") ||
        oldHeader.querySelector(".lang-toggle");
      if (!langNode) {
        const clBtns = Array.from(oldHeader.querySelectorAll("[data-cl], [data-set-lang], a.lang-btn, button.lang-btn"));
        if (clBtns.length) {
          langNode = document.createElement("div");
          langNode.className = "lang-seg";
          clBtns.forEach((b) => langNode.appendChild(b));
        }
      }
    }

    // Study Pack: keep #vip-status-pill & #sp-unit-toggle in right bar, move Map & Print cleanly into hero actions
    let studyVipPill = null;
    let studyUnitToggle = null;
    if (isStudyPack && oldHeader) {
      studyVipPill = oldHeader.querySelector("#vip-status-pill");
      studyUnitToggle = oldHeader.querySelector("#sp-unit-toggle");
      const hero = document.querySelector(".hero > div") || document.querySelector(".hero");
      const mapLink = oldHeader.querySelector('a[href*="formula_map"]');
      const printBtn = oldHeader.querySelector("#btn-print-pdf, #btn-print, button[onclick*='print']");
      if (hero && (mapLink || printBtn)) {
        const strip = document.createElement("div");
        strip.className = "wt-sh-page-tools";
        if (mapLink) strip.appendChild(mapLink);
        if (printBtn) strip.appendChild(printBtn);
        hero.appendChild(strip);
      }
    }

    // Build unified 3-part header
    const header = document.createElement("header");
    header.className = "wt-sh-topbar";
    header.id = "wt-unified-topbar";
    header.innerHTML = `
      <div class="wt-sh-inner">
        <a class="wt-sh-brand" href="#">
          <span class="wt-sh-dot" aria-hidden="true"></span>
          <span>WaterTech Explained</span>
        </a>
        <nav class="wt-sh-nav" aria-label="Primary navigation">
          <a data-sh-nav="labs" href="#"${section === "labs" ? ' aria-current="page"' : ""}></a>
          <a data-sh-nav="study" href="#"${section === "study" ? ' aria-current="page"' : ""}></a>
          <a data-sh-nav="guides" href="#"${section === "guides" ? ' aria-current="page"' : ""}></a>
          <a data-sh-nav="tools" href="#"${section === "tools" ? ' aria-current="page"' : ""}></a>
          <a data-sh-nav="research" href="#"${section === "research" ? ' aria-current="page"' : ""}></a>
        </nav>
        <div class="wt-sh-right"></div>
      </div>
    `;

    const rightSlot = header.querySelector(".wt-sh-right");

    if (themeNode) {
      rightSlot.appendChild(themeNode);
    } else {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "wt-sh-theme-btn";
      btn.setAttribute("aria-label", "Toggle Light / Dark theme");
      btn.addEventListener("click", () => {
        if (window.WaterTechTheme && typeof window.WaterTechTheme.toggle === "function") {
          window.WaterTechTheme.toggle();
        }
      });
      rightSlot.appendChild(btn);
    }

    if (langNode) {
      const langWrap = document.createElement("div");
      langWrap.className = "wt-sh-lang";
      langWrap.appendChild(langNode);
      rightSlot.appendChild(langWrap);
    }

    if (studyUnitToggle) {
      rightSlot.appendChild(studyUnitToggle);
    }

    const cta = document.createElement("a");
    cta.className = "wt-sh-cta";
    cta.href = "#";
    rightSlot.appendChild(cta);

    if (oldHeader && oldHeader.parentNode) {
      oldHeader.parentNode.replaceChild(header, oldHeader);
    } else {
      document.body.insertBefore(header, document.body.firstChild);
    }

    // Unify footer cleanly (hide legacy fragmented footers, mount canonical 1240px footer)
    ensureGoatCounter();
    document.querySelectorAll("footer:not(#wt-unified-footer)").forEach((oldF) => {
      oldF.classList.add("wt-sh-legacy-hidden");
    });
    let appStrip = null;
    let dismissed = false;
    try { dismissed = sessionStorage.getItem("wt_app_cta_dismissed") === "1"; } catch (_) {}
    if (!isAppLanding() && !path.endsWith("404.html") && !dismissed) {
      appStrip = buildAppStrip();
      document.body.appendChild(appStrip);
    }
    const footer = buildFooter(root, lang);
    const ftrAppLink = footer.querySelector('a[data-sh-ftr="app"]');
    if (ftrAppLink) ftrAppLink.addEventListener("click", () => wtTrack("page-cta-app"));
    document.body.appendChild(footer);

    syncShellLabels(header, footer, appStrip);

    // Keep labels live when user switches language dynamically on multi-lang pages
    const resync = (ev) => {
      if (ev && ev.detail && ev.detail.lang && SHELL_I18N[ev.detail.lang]) {
        activeLangOverride = ev.detail.lang;
      }
      setTimeout(() => syncShellLabels(header, footer, appStrip), 30);
    };
    window.addEventListener("watertech:langchange", resync);
    window.addEventListener("pageshow", () => {
      try {
        const saved = (localStorage.getItem("wt_lang") || "").toLowerCase().slice(0, 2);
        if (saved && SHELL_I18N[saved]) activeLangOverride = saved;
      } catch (_) {}
      resync();
    });
    header.addEventListener("click", (e) => {
      const btn = e.target && e.target.closest("[data-cl], [data-set-lang], .lang-btn");
      if (btn) {
        const picked = (btn.getAttribute("data-cl") || btn.getAttribute("data-set-lang") || "").toLowerCase();
        if (picked && SHELL_I18N[picked]) {
          activeLangOverride = picked;
          try {
            localStorage.setItem("wt_lang", picked);
            localStorage.setItem("watertech_lang", picked);
          } catch (_) {}
          window.dispatchEvent(new CustomEvent("watertech:langchange", { detail: { lang: picked } }));
        }
        resync();
      }
    });
    header.addEventListener("change", (e) => {
      if (e.target && e.target.tagName === "SELECT") {
        const picked = (e.target.value || "").toLowerCase();
        if (picked && SHELL_I18N[picked]) {
          activeLangOverride = picked;
          try {
            localStorage.setItem("wt_lang", picked);
            localStorage.setItem("watertech_lang", picked);
          } catch (_) {}
          window.dispatchEvent(new CustomEvent("watertech:langchange", { detail: { lang: picked } }));
        }
        resync();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", unifySubpage, { once: true });
  } else {
    unifySubpage();
  }
})();

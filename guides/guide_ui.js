/* WaterTech Explained — Troubleshooting Guides 6-Language (EN/VI/ES/JA/ZH/AR), RTL, Theme, Filter & Field Checklist */
(function () {
  const SUPPORTED = ["en", "vi", "es", "ja", "zh", "ar"];
  const EXTRA_LANGS = { es: 1, ja: 1, zh: 1, ar: 1 };
  const FONT_URLS = {
    ja: "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@500;700;800&display=swap",
    zh: "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@500;700;800&display=swap",
    ar: "https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@500;700;800&display=swap"
  };

  const htmlEl = document.documentElement;
  const defaultLang = (document.body.getAttribute("data-default-lang") || "en").toLowerCase();
  const staticLang = (document.body.getAttribute("data-static-lang") || "").toLowerCase();
  const staticChkTpl = document.body.getAttribute("data-chk-tpl") || "";
  const staticShowTpl = document.body.getAttribute("data-show-tpl") || "";
  const i18nPrefix = document.body.getAttribute("data-i18n-prefix") || "i18n/";
  const slug = document.body.getAttribute("data-guide-slug") || "";
  const searchInp = document.getElementById("guide-search-input");
  const clearBtn = document.getElementById("guide-search-clear");
  const countBadge = document.getElementById("guide-visible-count");
  const emptyBox = document.getElementById("guide-empty-state");
  const resetEmptyBtn = document.getElementById("guide-empty-reset");
  const cards = Array.from(document.querySelectorAll(".hub-card[data-cat]"));
  const catBtns = Array.from(document.querySelectorAll("[data-filter-cat]"));

  let activeCat = "all";
  let currentLang = defaultLang;
  let activePack = null;
  const packCache = {};

  function normalizeLang(raw) {
    const c = String(raw || "").trim().toLowerCase().slice(0, 2);
    return SUPPORTED.includes(c) ? c : "";
  }

  function getInitialLang() {
    const u = normalizeLang(new URLSearchParams(location.search).get("lang"));
    if (u) return u;
    if (staticLang) return staticLang;
    if (defaultLang === "vi") return "vi";
    try {
      const saved = normalizeLang(localStorage.getItem("wt_lang"));
      if (saved) return saved;
    } catch (_) {}
    return normalizeLang(defaultLang) || "en";
  }

  function ensureFont(lang) {
    const href = FONT_URLS[lang];
    if (!href) return;
    const id = "wt-gfont-" + lang;
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
  }

  async function loadPack(lang) {
    if (!EXTRA_LANGS[lang]) return null;
    if (packCache[lang]) return packCache[lang];
    try {
      const res = await fetch(`${i18nPrefix}guides_${lang}.json?v=1`, { cache: "force-cache" });
      if (!res.ok) return null;
      const data = await res.json();
      packCache[lang] = data;
      return data;
    } catch (_) {
      return null;
    }
  }

  function stashAndSetText(el, nextText) {
    if (!el) return;
    if (el.__wtEnText === undefined) el.__wtEnText = el.textContent;
    el.textContent = nextText == null ? el.__wtEnText : String(nextText);
  }

  function stashAndSetHtml(el, nextHtml) {
    if (!el) return;
    if (el.__wtEnHtml === undefined) el.__wtEnHtml = el.innerHTML;
    el.innerHTML = nextHtml == null ? el.__wtEnHtml : String(nextHtml);
  }

  function escHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, (c) => (
      c === "&" ? "&amp;" : (c === "<" ? "&lt;" : (c === ">" ? "&gt;" : "&quot;"))
    ));
  }

  function restoreEnglishNodes() {
    document.querySelectorAll("[data-i18n], [data-g-card], [data-g-detail], [data-g-rel]").forEach((el) => {
      if (el.__wtEnHtml !== undefined) el.innerHTML = el.__wtEnHtml;
      else if (el.__wtEnText !== undefined) el.textContent = el.__wtEnText;
    });
    const trapsUl = document.querySelector("ul.t-en[data-g-traps]");
    if (trapsUl && trapsUl.__wtEnHtml !== undefined) trapsUl.innerHTML = trapsUl.__wtEnHtml;
  }

  function applyPackToDom(pack) {
    if (!pack || !pack.ui) return;
    const ui = pack.ui;
    const gMap = pack.guides || {};

    // 1. Common UI labels
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k && Object.prototype.hasOwnProperty.call(ui, k)) {
        stashAndSetText(el, ui[k]);
      } else if (k && k.startsWith("cat:") && ui.cats) {
        const ck = k.slice(4);
        if (ui.cats[ck]) stashAndSetText(el, ui.cats[ck]);
      }
    });

    // 2. Hub cards
    if (cards.length) {
      cards.forEach((card) => {
        const cslug = card.getAttribute("data-slug");
        const gd = cslug && gMap[cslug];
        if (!gd) return;
        stashAndSetText(card.querySelector('[data-g-card="cat"]'), gd.cat);
        stashAndSetText(card.querySelector('[data-g-card="title"]'), gd.title);
        stashAndSetText(card.querySelector('[data-g-card="desc"]'), gd.desc);
        const stepsEl = card.querySelector('[data-g-card="steps"]');
        if (stepsEl && ui.steps_chip) {
          const n = stepsEl.getAttribute("data-step-n") || "5";
          stashAndSetText(stepsEl, ui.steps_chip.replace("{n}", n));
        }
        stashAndSetText(card.querySelector('[data-g-card="read"]'), ui.read_more);
      });
    }

    // 3. Detail page content
    if (slug && gMap[slug]) {
      const gd = gMap[slug];
      stashAndSetText(document.querySelector('[data-g-detail="crumb_cat"]'), gd.cat);
      const rawPrefix = (ui.playbook_badge_prefix || "● ").trim();
      const normPrefix = rawPrefix.endsWith("·") ? rawPrefix + " " : rawPrefix + " · ";
      stashAndSetText(document.querySelector('[data-g-detail="badge"]'), normPrefix + gd.cat);
      stashAndSetText(document.querySelector('[data-g-detail="title"]'), gd.title);
      stashAndSetText(document.querySelector('[data-g-detail="desc"]'), gd.desc);

      if (Array.isArray(gd.kpi_labels)) {
        document.querySelectorAll('[data-g-detail^="kpi_"]').forEach((el) => {
          const i = parseInt(el.getAttribute("data-g-detail").slice(4), 10);
          if (gd.kpi_labels[i]) stashAndSetText(el, gd.kpi_labels[i]);
        });
      }
      if (Array.isArray(gd.steps)) {
        gd.steps.forEach((pair, i) => {
          if (!Array.isArray(pair)) return;
          stashAndSetText(document.querySelector(`[data-g-detail="step_t_${i}"]`), pair[0]);
          stashAndSetText(document.querySelector(`[data-g-detail="step_d_${i}"]`), pair[1]);
        });
      }
      const ctaP = document.querySelector('[data-g-detail="cta_p"]');
      if (ctaP && ui.cta_detail_p_tpl) {
        const htmlStr = escHtml(ui.cta_detail_p_tpl)
          .replace("{lab}", `<strong>${escHtml(gd.lab_name || "")}</strong>`)
          .replace("{tool}", `<strong>${escHtml(gd.tool_name || "")}</strong>`);
        stashAndSetHtml(ctaP, htmlStr);
      }
      if (Array.isArray(gd.matrix)) {
        gd.matrix.forEach((row, i) => {
          if (!Array.isArray(row)) return;
          stashAndSetText(document.querySelector(`[data-g-detail="mat_s_${i}"]`), row[0]);
          stashAndSetText(document.querySelector(`[data-g-detail="mat_c_${i}"]`), row[1]);
          stashAndSetText(document.querySelector(`[data-g-detail="mat_f_${i}"]`), row[2]);
        });
      }
      if (gd.case) stashAndSetText(document.querySelector('[data-g-detail="case"]'), gd.case);
      const trapsUl = document.querySelector("ul.t-en[data-g-traps]");
      if (trapsUl && Array.isArray(gd.traps)) {
        stashAndSetHtml(trapsUl, gd.traps.map((x) => `<li>${escHtml(x)}</li>`).join(""));
      }
      if (Array.isArray(gd.faqs)) {
        gd.faqs.forEach((pair, i) => {
          if (!Array.isArray(pair)) return;
          stashAndSetText(document.querySelector(`[data-g-detail="faq_q_${i}"]`), pair[0]);
          stashAndSetText(document.querySelector(`[data-g-detail="faq_a_${i}"]`), pair[1]);
        });
      }
      document.querySelectorAll("[data-g-rel]").forEach((el) => {
        const rslug = el.getAttribute("data-g-rel");
        if (rslug && gMap[rslug] && gMap[rslug].title) {
          stashAndSetText(el, gMap[rslug].title + " →");
        }
      });
    }
  }

  function updateLocalizedAttrs(lang, pack) {
    const isVi = lang === "vi";
    if (searchInp) {
      if (pack && pack.ui && pack.ui.search_ph) {
        searchInp.placeholder = pack.ui.search_ph;
      } else {
        const ph = searchInp.getAttribute(isVi ? "data-ph-vi" : "data-ph-en");
        if (ph) searchInp.placeholder = ph;
      }
    }
    document.querySelectorAll("td[data-label-vi]").forEach((td) => {
      if (pack && pack.ui) {
        const kind = td.getAttribute("data-col-kind");
        td.setAttribute("data-label", kind === "cause" ? (pack.ui.lbl_cause || "Root Cause") : (pack.ui.lbl_fix || "Field Fix"));
      } else {
        td.setAttribute("data-label", td.getAttribute(isVi ? "data-label-vi" : "data-label-en") || "");
      }
    });
    if (!isVi && activeCat === "vn2025") {
      activeCat = "all";
      catBtns.forEach((b) => b.setAttribute("aria-pressed", b.getAttribute("data-filter-cat") === "all" ? "true" : "false"));
    }
  }

  async function applyLang(lang) {
    const l = normalizeLang(lang) || "en";
    currentLang = l;
    try { localStorage.setItem("wt_lang", l); } catch (_) {}
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      const act = btn.getAttribute("data-set-lang") === l;
      btn.classList.toggle("active-lang", act);
      btn.setAttribute("aria-pressed", act ? "true" : "false");
    });

    // If user is on a static localized SEO page (/guides/{vi,es,ja,zh,ar}/*.html) and picks another language, navigate cleanly
    if (staticLang && l !== staticLang) {
      if (l === "vi") {
        const target = slug ? `../vi/${slug}.html` : `../vi/index.html`;
        location.href = target;
      } else if (EXTRA_LANGS[l]) {
        const isTop15 = document.body.getAttribute("data-in-top15") === "1";
        const target = !slug ? `../${l}/index.html` : (isTop15 ? `../${l}/${slug}.html` : `../${slug}.html?lang=${l}`);
        location.href = target;
      } else {
        const target = slug ? `../${slug}.html?lang=${l}` : `../index.html?lang=${l}`;
        location.href = target;
      }
      return;
    }

    htmlEl.setAttribute("lang", l);
    htmlEl.setAttribute("dir", l === "ar" ? "rtl" : "ltr");

    if (l === "vi") {
      activePack = null;
      restoreEnglishNodes();
      htmlEl.setAttribute("data-calc-lang", "vi");
      updateLocalizedAttrs("vi", null);
    } else if (l === "en") {
      activePack = null;
      restoreEnglishNodes();
      htmlEl.setAttribute("data-calc-lang", "en");
      updateLocalizedAttrs("en", null);
    } else {
      ensureFont(l);
      htmlEl.setAttribute("data-calc-lang", "en"); // hides .vi-only-card automatically!
      const pack = await loadPack(l);
      if (currentLang !== l) return; // superseded by rapid click
      activePack = pack;
      if (pack) {
        applyPackToDom(pack);
        updateLocalizedAttrs(l, pack);
      } else {
        restoreEnglishNodes();
        updateLocalizedAttrs("en", null);
      }
    }
    updateChecklistProgress();
    filterHub();
  }

  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.getAttribute("data-set-lang")));
  });

  const themeBtn = document.getElementById("calc-theme-btn");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      if (window.WaterTechTheme && typeof window.WaterTechTheme.toggle === "function") {
        window.WaterTechTheme.toggle();
      } else {
        const cur = htmlEl.getAttribute("data-wt-mode") === "light" ? "dark" : "light";
        htmlEl.setAttribute("data-wt-mode", cur);
        htmlEl.setAttribute("data-theme", cur);
        htmlEl.style.removeProperty("--bg");
      }
    });
  }

  // Interactive Field Troubleshooting Checklist (persisted in localStorage per guide)
  const chkKey = slug ? `wt_guide_chk_${slug}` : "";
  const checks = Array.from(document.querySelectorAll(".step-chk"));
  const progEl = document.getElementById("guide-chk-prog");
  const countEl = document.getElementById("guide-chk-count");
  const resetBtn = document.getElementById("guide-chk-reset");

  function loadChecked() {
    if (!chkKey) return {};
    try { return JSON.parse(localStorage.getItem(chkKey) || "{}"); } catch (_) { return {}; }
  }
  function saveChecked(map) {
    if (!chkKey) return;
    try { localStorage.setItem(chkKey, JSON.stringify(map)); } catch (_) {}
  }
  function updateChecklistProgress() {
    if (!checks.length || !progEl) return;
    const done = checks.filter((c) => c.checked).length;
    progEl.max = checks.length;
    progEl.value = done;
    if (countEl) {
      if (activePack && activePack.ui && activePack.ui.checklist_count_tpl) {
        countEl.textContent = activePack.ui.checklist_count_tpl.replace("{done}", done).replace("{total}", checks.length);
      } else if (staticLang && staticChkTpl) {
        countEl.textContent = staticChkTpl.replace("{done}", done).replace("{total}", checks.length);
      } else {
        const vi = currentLang === "vi";
        countEl.textContent = vi ? `Đã kiểm tra ${done} / ${checks.length} bước` : `${done} / ${checks.length} field checks completed`;
      }
    }
    checks.forEach((c) => {
      const row = c.closest(".step-item");
      if (row) row.classList.toggle("done", c.checked);
    });
  }

  if (checks.length) {
    const saved = loadChecked();
    checks.forEach((c) => {
      c.checked = Boolean(saved[c.id]);
      c.addEventListener("change", () => {
        const next = {};
        checks.forEach((x) => { if (x.checked) next[x.id] = 1; });
        saveChecked(next);
        updateChecklistProgress();
      });
    });
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        checks.forEach((c) => { c.checked = false; });
        saveChecked({});
        updateChecklistProgress();
      });
    }
  }

  // Hub search, clear button, live counter & category filter
  function filterHub() {
    if (!cards.length) return;
    const isVi = currentLang === "vi";
    const q = (searchInp ? searchInp.value : "").trim().toLowerCase();
    if (clearBtn) clearBtn.classList.toggle("show", q.length > 0);
    let totalAvail = 0;
    let shown = 0;
    cards.forEach((c) => {
      const isViOnly = c.classList.contains("vi-only-card");
      if (!isVi && isViOnly) {
        c.style.display = "none";
        return;
      }
      totalAvail++;
      const cat = c.getAttribute("data-cat") || "";
      const hay = ((c.getAttribute("data-tags") || "") + " " + c.textContent).toLowerCase();
      const catOk = activeCat === "all" || cat === activeCat;
      const qOk = !q || hay.includes(q);
      const vis = catOk && qOk;
      c.style.display = vis ? "" : "none";
      if (vis) shown++;
    });
    if (countBadge) {
      if (activePack && activePack.ui && activePack.ui.showing_tpl) {
        countBadge.textContent = activePack.ui.showing_tpl.replace("{shown}", shown).replace("{total}", totalAvail);
      } else if (staticLang && staticShowTpl) {
        countBadge.textContent = staticShowTpl.replace("{shown}", shown).replace("{total}", totalAvail);
      } else {
        countBadge.textContent = isVi
          ? `Hiển thị ${shown} / ${totalAvail} cẩm nang`
          : `Showing ${shown} / ${totalAvail} playbooks`;
      }
    }
    if (emptyBox) emptyBox.classList.toggle("show", shown === 0);
  }

  if (searchInp) searchInp.addEventListener("input", filterHub);
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (searchInp) { searchInp.value = ""; searchInp.focus(); }
      filterHub();
    });
  }
  if (resetEmptyBtn) {
    resetEmptyBtn.addEventListener("click", () => {
      if (searchInp) searchInp.value = "";
      activeCat = "all";
      catBtns.forEach((b) => b.setAttribute("aria-pressed", b.getAttribute("data-filter-cat") === "all" ? "true" : "false"));
      filterHub();
    });
  }
  catBtns.forEach((b) => {
    b.addEventListener("click", () => {
      activeCat = b.getAttribute("data-filter-cat") || "all";
      catBtns.forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
      filterHub();
    });
  });

  if (staticLang) {
    document.querySelectorAll(`[data-set-lang="${staticLang}"]`).forEach((b) => {
      b.classList.add("active-lang");
      b.setAttribute("aria-pressed", "true");
    });
    updateChecklistProgress();
    filterHub();
  } else {
    applyLang(getInitialLang());
  }
})();

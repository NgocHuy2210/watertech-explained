/* WaterTech Explained — Troubleshooting Guides Interactive Language, Theme, Filter & Field Checklist */
(function () {
  const htmlEl = document.documentElement;
  const defaultLang = document.body.getAttribute("data-default-lang") || "en";
  const searchInp = document.getElementById("guide-search-input");
  const clearBtn = document.getElementById("guide-search-clear");
  const countBadge = document.getElementById("guide-visible-count");
  const emptyBox = document.getElementById("guide-empty-state");
  const resetEmptyBtn = document.getElementById("guide-empty-reset");
  const cards = Array.from(document.querySelectorAll(".hub-card[data-cat]"));
  const catBtns = Array.from(document.querySelectorAll("[data-filter-cat]"));
  let activeCat = "all";

  function getInitialLang() {
    const u = (new URLSearchParams(location.search).get("lang") || "").toLowerCase();
    if (u === "en" || u === "vi") return u;
    if (defaultLang === "vi") return "vi";
    const saved = (localStorage.getItem("wt_lang") || "").toLowerCase();
    if (saved === "vi" || saved === "en") return saved;
    return defaultLang;
  }

  function updateLocalizedAttrs(lang) {
    const isVi = lang === "vi";
    if (searchInp) {
      const ph = searchInp.getAttribute(isVi ? "data-ph-vi" : "data-ph-en");
      if (ph) searchInp.placeholder = ph;
    }
    document.querySelectorAll("td[data-label-vi]").forEach((td) => {
      td.setAttribute("data-label", td.getAttribute(isVi ? "data-label-vi" : "data-label-en") || "");
    });
    // If user switched to EN while filtered on VN-only category, cleanly reset to All
    if (!isVi && activeCat === "vn2025") {
      activeCat = "all";
      catBtns.forEach((b) => b.setAttribute("aria-pressed", b.getAttribute("data-filter-cat") === "all" ? "true" : "false"));
    }
  }

  function applyLang(lang) {
    const l = lang === "vi" ? "vi" : "en";
    htmlEl.setAttribute("data-calc-lang", l);
    htmlEl.setAttribute("lang", l);
    try { localStorage.setItem("wt_lang", l); } catch (_) {}
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      const act = btn.getAttribute("data-set-lang") === l;
      btn.classList.toggle("active-lang", act);
      btn.setAttribute("aria-pressed", act ? "true" : "false");
    });
    updateLocalizedAttrs(l);
    updateChecklistProgress();
    filterHub();
  }

  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.getAttribute("data-set-lang")));
  });

  const themeBtn = document.getElementById("calc-theme-btn");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      if (window.WaterTechTheme && typeof window.WaterTechTheme.toggleMode === "function") {
        window.WaterTechTheme.toggleMode();
      } else {
        const cur = htmlEl.getAttribute("data-wt-mode") === "light" ? "dark" : "light";
        htmlEl.setAttribute("data-wt-mode", cur);
        htmlEl.setAttribute("data-theme", cur);
      }
    });
  }

  // Interactive Field Troubleshooting Checklist (persisted in localStorage per guide)
  const slug = document.body.getAttribute("data-guide-slug") || "";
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
      const vi = htmlEl.getAttribute("data-calc-lang") === "vi";
      countEl.textContent = vi ? `Đã kiểm tra ${done} / ${checks.length} bước` : `${done} / ${checks.length} field checks completed`;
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
    const isVi = htmlEl.getAttribute("data-calc-lang") === "vi";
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
      countBadge.textContent = isVi
        ? `Hiển thị ${shown} / ${totalAvail} cẩm nang`
        : `Showing ${shown} / ${totalAvail} playbooks`;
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

  applyLang(getInitialLang());
})();

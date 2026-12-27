/**
 * WaterTech Explained — Clean 3-Door Architectural Strip (Hướng B: Light-First Editorial)
 * Minimal Stripe/Linear-style goal cards: 1 crisp title + 1-line benefit + clean arrow,
 * zero decorative badges, zero nested button walls.
 * - 6 native languages (EN / VI / ES / JA / ZH / AR RTL).
 * - Strict QCVN/TCVN = Vietnam-only isolation (0 references in non-VI locales).
 * - Auto-disabled during ?capture=1 and file:// renders.
 */
(function () {
  if (location.search.includes("capture=1") || location.protocol === "file:") return;

  const DOORS = {
    en: [
      {
        icon: "📘",
        title: "Study & Exam Prep",
        desc: "200 tiered operator & FE questions with 60 offline SRS cards.",
        href: "study_pack.html?lang=en",
        kind: "link"
      },
      {
        icon: "🩺",
        title: "60-Second Plant Audit & Tools",
        desc: "Score plant bottlenecks, 29 troubleshooting guides & 30 calculators.",
        href: "tools/wwtp-health-audit-retrofit.html?lang=en",
        kind: "link"
      },
      {
        icon: "📐",
        title: "Plant Designer & CAD / BOQ",
        desc: "Compare MBBR/MBR/SBR/CAS flowsheets, export BOD PDF & .DXF.",
        href: "simulations/custom_process_builder.html",
        kind: "lab"
      }
    ],
    vi: [
      {
        icon: "📘",
        title: "Học & Ôn thi 3 phút/ngày",
        desc: "200 câu hỏi 4 cấp độ có lời giải & 60 thẻ nhớ SRS chạy offline.",
        href: "study_pack.html?lang=vi",
        kind: "link"
      },
      {
        icon: "🩺",
        title: "Kiểm toán trạm 60s & QCVN 2025",
        desc: "Chấm điểm nút thắt nhà máy, 30 cẩm nang & 31 máy tính (bỏ Kq/Kf).",
        href: "tools/wwtp-health-audit-retrofit.html?lang=vi",
        kind: "link"
      },
      {
        icon: "📐",
        title: "Thiết kế trạm & Xuất CAD / BOQ",
        desc: "So sánh MBBR/MBR/SBR/CAS, xuất 8 bản vẽ PDF TCVN & AutoCAD .DXF.",
        href: "simulations/custom_process_builder.html",
        kind: "lab"
      }
    ],
    es: [
      {
        icon: "📘",
        title: "Estudio y Exámenes",
        desc: "200 preguntas por nivel con soluciones y 60 tarjetas SRS offline.",
        href: "study_pack.html?lang=es",
        kind: "link"
      },
      {
        icon: "🩺",
        title: "Auditoría PTAR 60s y Herramientas",
        desc: "Evalúa cuellos de botella, guías de campo y 30 calculadoras.",
        href: "tools/wwtp-health-audit-retrofit.html?lang=es",
        kind: "link"
      },
      {
        icon: "📐",
        title: "Diseñador PTAR y CAD / BOQ",
        desc: "Compara MBBR/MBR/SBR/CAS y exporta planos PDF y AutoCAD .DXF.",
        href: "simulations/custom_process_builder.html",
        kind: "lab"
      }
    ],
    ja: [
      {
        icon: "📘",
        title: "基礎学習＆試験対策",
        desc: "4段階200問の試験問題とオフライン対応60枚SRS暗記カード。",
        href: "study_pack.html?lang=ja",
        kind: "link"
      },
      {
        icon: "🩺",
        title: "60秒処理場診断＆計算ツール",
        desc: "ボトルネック採点、現場対策ガイド、30種の設計計算ツール。",
        href: "tools/wwtp-health-audit-retrofit.html?lang=ja",
        kind: "link"
      },
      {
        icon: "📐",
        title: "処理場概略設計＆CAD / 見積",
        desc: "MBBR/MBR/SBR/CAS比較、CAD PDF・AutoCAD .DXF出力。",
        href: "simulations/custom_process_builder.html",
        kind: "lab"
      }
    ],
    zh: [
      {
        icon: "📘",
        title: "刷题考证与 60 张闪卡",
        desc: "200 道分级水处理考题配解析，以及离线间隔重复 SRS 卡片。",
        href: "study_pack.html?lang=zh",
        kind: "link"
      },
      {
        icon: "🩺",
        title: "60 秒污水厂体检与计算器",
        desc: "快速定位工艺瓶颈、5 步排障指南与 30 款工程计算器。",
        href: "tools/wwtp-health-audit-retrofit.html?lang=zh",
        kind: "link"
      },
      {
        icon: "📐",
        title: "工艺方案设计与 CAD / 概算",
        desc: "对比 MBBR/MBR/SBR/CAS，导出 BOD PDF 与 AutoCAD .DXF。",
        href: "simulations/custom_process_builder.html",
        kind: "lab"
      }
    ],
    ar: [
      {
        icon: "📘",
        title: "الدراسة واجتياز الاختبارات",
        desc: "200 سؤال متدرج بالحلول و60 بطاقة تكرار متباعد SRS دون إنترنت.",
        href: "study_pack.html?lang=ar",
        kind: "link"
      },
      {
        icon: "🩺",
        title: "فحص المحطة 60 ثانية والأدوات",
        desc: "تقييم سريع للاختناقات مع أدلة التشغيل و30 حاسبة هندسية.",
        href: "tools/wwtp-health-audit-retrofit.html?lang=ar",
        kind: "link"
      },
      {
        icon: "📐",
        title: "مصمم المحطات وCAD وBOQ",
        desc: "مقارنة MBBR/MBR/SBR/CAS وتصدير مخططات PDF وملفات .DXF.",
        href: "simulations/custom_process_builder.html",
        kind: "lab"
      }
    ]
  };

  function getLang() {
    if (window.WaterTechI18n && typeof window.WaterTechI18n.getLang === "function") {
      const l = window.WaterTechI18n.getLang();
      if (DOORS[l]) return l;
    }
    const u = new URLSearchParams(location.search).get("lang");
    if (u && DOORS[u]) return u;
    const s = localStorage.getItem("wt_lang") || "en";
    return DOORS[s] ? s : "en";
  }

  function render() {
    const host = document.getElementById("wt-guided-stage");
    if (!host) return;
    const lang = getLang();
    const items = DOORS[lang] || DOORS.en;
    const arrow = lang === "ar" ? "←" : "→";
    host.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    host.innerHTML = `<div class="ed-doors" role="navigation" aria-label="Primary tools">${items
      .map(
        (d, idx) => `
      <a class="ed-door" href="${d.href}" data-door-idx="${idx}" data-door-kind="${d.kind}">
        <span class="ed-door-ico" aria-hidden="true">${d.icon}</span>
        <span class="ed-door-body">
          <span class="ed-door-title">${d.title}</span>
          <span class="ed-door-desc">${d.desc}</span>
        </span>
        <span class="ed-door-arr" aria-hidden="true">${arrow}</span>
      </a>`
      )
      .join("")}</div>`;

    host.querySelectorAll('.ed-door[data-door-kind="lab"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (window.WaterTechOpenLab) {
          e.preventDefault();
          window.WaterTechOpenLab(a.getAttribute("href"));
        }
      });
    });
  }

  window.addEventListener("watertech:langchange", render);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();

/* global Worker, TextEncoder, HTMLDialogElement */
/**
 * WaterTech Explained — Client-Side Parametric 3D CAD Exporter (Sculta WASM)
 *
 * Compiles the user's live wastewater treatment plant configuration (both Monolithic
 * RC blocks and Detached industrial clusters, above-ground / semi-buried / underground)
 * into strictly watertight 3D CAD models in the browser using Sculta (MIT):
 *   - .STEP (ISO-10303-21 AP214 B-Rep for AutoCAD 3D, SolidWorks, Revit, FreeCAD)
 *   - .GLB  (3D PBR scene for PowerPoint, Blender, web viewers)
 *   - .STL  (Watertight mesh for 3D printing scale models)
 *   - .SVG  (4-view hidden-line engineering orthographic blueprint with dimensions)
 *
 * Zero upfront payload: WASM (~1.25 MB gzip) loads lazily in a dedicated Web Worker
 * on first export click, with an automatic main-thread ESM fallback for restricted WebViews.
 */
(function () {
  if (location.search.indexOf("capture=1") !== -1 || window.__WT_SCULTA_3D_LOADED__) return;
  window.__WT_SCULTA_3D_LOADED__ = true;

  const WORKER_URL = "../assets/sculta_cad_worker.mjs?v=1";
  const EDGE_URL = "../assets/wasm/sculta_edge.mjs?v=1";
  const WASM_URL = "../assets/wasm/sculta.wasm?v=1";

  const I18N = {
    vi: {
      btnMain: "🧊 Xuất CAD 3D (.STEP / .GLB / .STL / SVG)",
      btnStudio: "🧊 3D CAD (.STEP)",
      title: "Xuất Mô Hình CAD 3D Chuẩn Kỹ Thuật",
      subtitle: "Biên dịch trực tiếp trên thiết bị (Sculta WASM · 100% miễn phí · 0 server)",
      closeLabel: "Đóng hộp thoại",
      metaMonolith: "Hợp khối BTCT",
      metaDetached: "Cụm bể rời KCN",
      elevAbove: "Đặt nổi",
      elevSemi: "Nửa nổi nửa chìm",
      elevUnder: "Đặt ngầm",
      stepTitle: "AutoCAD 3D / SolidWorks / Revit (.STEP)",
      stepDesc: "Chuẩn rắn ISO-10303-21 AP214 kín nước · giữ mặt trụ & kích thước thực (mét)",
      glbTitle: "Mô hình 3D có màu PBR (.GLB)",
      glbDesc: "Mở ngay trên PowerPoint, Blender, Windows 3D Viewer & trình duyệt",
      stlTitle: "In 3D mô hình tỷ lệ (.STL)",
      stlDesc: "Lưới tam giác kín nước (watertight manifold) sẵn sàng cho máy in 3D",
      svgTitle: "Bản vẽ 4 hình chiếu nét khuất (.SVG)",
      svgDesc: "Mặt bằng, mặt đứng, mặt bên & phối cảnh trục đo kèm kích thước bao",
      previewBtn: "👁 Xem trước 4 góc chiếu 3D (PNG)",
      codeToggle: "📜 Xem / sao chép mã tham số Sculta",
      copyCode: "Sao chép mã",
      copied: "Đã sao chép!",
      statusIdle: "Nhấn định dạng bất kỳ để biên dịch 3D từ cấu hình trạm hiện tại.",
      statusWasm: "⏳ Đang tải nhân CAD 3D (1,25 MB · chỉ tải 1 lần, lưu cache offline)...",
      statusEval: "⚙️ Đang dựng hình khối BTCT, ngăn bể & đường ống 3D...",
      statusExport: "📦 Đang đóng gói tệp CAD...",
      statusDone: "✅ Đã xuất thành công",
      statusErr: "❌ Lỗi biên dịch CAD 3D: ",
      statConcrete: "BTCT đo trực tiếp",
      statWater: "Thể tích nước",
      statParts: "Chi tiết",
      statMesh: "Tam giác",
      statWT: "Kín nước (WT=ok)",
      statApprox: "Đã nắn sai số Boolean",
      badgeFree: "Miễn phí · Offline"
    },
    en: {
      btnMain: "🧊 Export 3D CAD (.STEP / .GLB / .STL / SVG)",
      btnStudio: "🧊 3D CAD (.STEP)",
      title: "Export Parametric 3D CAD Model",
      subtitle: "Compiled locally in your browser (Sculta WASM · 100% Free · Zero server)",
      closeLabel: "Close dialog",
      metaMonolith: "Monolithic RC",
      metaDetached: "Detached Industrial",
      elevAbove: "Above-Ground",
      elevSemi: "Semi-Buried",
      elevUnder: "Underground",
      stepTitle: "AutoCAD 3D / SolidWorks / Revit (.STEP)",
      stepDesc: "Watertight ISO-10303-21 AP214 B-Rep solid in meters with analytic cylinders",
      glbTitle: "Color PBR 3D Model (.GLB)",
      glbDesc: "Ready for PowerPoint, Blender, macOS QuickLook & web 3D viewers",
      stlTitle: "3D Print Scale Mesh (.STL)",
      stlDesc: "Watertight manifold triangle mesh ready for Bambu, Prusa or Cura slicers",
      svgTitle: "4-View Hidden-Line Blueprint (.SVG)",
      svgDesc: "Plan, Front, Right & Isometric CAD views with overall dimensions",
      previewBtn: "👁 Preview 4-View 3D Render (PNG)",
      codeToggle: "📜 Inspect / Copy Parametric Sculta Script",
      copyCode: "Copy Script",
      copied: "Copied!",
      statusIdle: "Select any format to compile 3D geometry from your active plant design.",
      statusWasm: "⏳ Loading 3D CAD kernel (1.25 MB · cached offline after first use)...",
      statusEval: "⚙️ Building RC tank solids, baffles, blowers & piping...",
      statusExport: "📦 Packaging CAD file...",
      statusDone: "✅ Exported",
      statusErr: "❌ 3D CAD compilation error: ",
      statConcrete: "Measured RC Solid",
      statWater: "Water Volume",
      statParts: "Parts",
      statMesh: "Triangles",
      statWT: "Watertight (WT=ok)",
      statApprox: "Shifted Boolean",
      badgeFree: "Free · Local WASM"
    },
    es: {
      btnMain: "🧊 Exportar CAD 3D (.STEP / .GLB / .STL / SVG)",
      btnStudio: "🧊 CAD 3D (.STEP)",
      title: "Exportar Modelo CAD 3D Paramétrico",
      subtitle: "Compilado en tu navegador (Sculta WASM · 100% Gratis · Sin servidor)",
      closeLabel: "Cerrar diálogo",
      metaMonolith: "Monolítico H.A.",
      metaDetached: "Tanques Independientes",
      elevAbove: "Sobre rasante",
      elevSemi: "Semienterrado",
      elevUnder: "Subterráneo",
      stepTitle: "AutoCAD 3D / SolidWorks / Revit (.STEP)",
      stepDesc: "Sólido B-Rep ISO-10303-21 AP214 hermético en metros con cilindros analíticos",
      glbTitle: "Modelo 3D PBR a color (.GLB)",
      glbDesc: "Listo para PowerPoint, Blender y visores 3D interactivos",
      stlTitle: "Malla para Impresión 3D (.STL)",
      stlDesc: "Malla estanca (watertight) lista para laminadores de impresión 3D",
      svgTitle: "Plano 4 Vistas Líneas Ocultas (.SVG)",
      svgDesc: "Planta, alzado, perfil e isométrica con cotas generales",
      previewBtn: "👁 Vista previa 3D de 4 vistas (PNG)",
      codeToggle: "📜 Ver / copiar script paramétrico Sculta",
      copyCode: "Copiar código",
      copied: "¡Copiado!",
      statusIdle: "Elige un formato para compilar el modelo 3D de tu planta actual.",
      statusWasm: "⏳ Cargando motor CAD 3D (1,25 MB · caché offline tras primer uso)...",
      statusEval: "⚙️ Generando tanques de hormigón, sopladores y tuberías 3D...",
      statusExport: "📦 Empaquetando archivo CAD...",
      statusDone: "✅ Exportado",
      statusErr: "❌ Error al compilar CAD 3D: ",
      statConcrete: "Hormigón medido",
      statWater: "Volumen de agua",
      statParts: "Piezas",
      statMesh: "Triángulos",
      statWT: "Estanco (WT=ok)",
      statApprox: "Booleano ajustado",
      badgeFree: "Gratis · Offline"
    },
    ja: {
      btnMain: "🧊 3D CAD 出力 (.STEP / .GLB / .STL / SVG)",
      btnStudio: "🧊 3D CAD (.STEP)",
      title: "パラメトリック 3D CAD モデル出力",
      subtitle: "ブラウザ内で直接生成 (Sculta WASM · 完全無料 · サーバー不要)",
      closeLabel: "ダイアログを閉じる",
      metaMonolith: "一体型RC槽",
      metaDetached: "独立タンク配置",
      elevAbove: "地上式",
      elevSemi: "半地下式",
      elevUnder: "地下式",
      stepTitle: "AutoCAD 3D / SolidWorks / Revit (.STEP)",
      stepDesc: "水密 ISO-10303-21 AP214 B-Rep ソリッド（メートル単位・解析円筒保持）",
      glbTitle: "カラー PBR 3D モデル (.GLB)",
      glbDesc: "PowerPoint・Blender・各種3Dビューアですぐ表示可能",
      stlTitle: "3Dプリント用メッシュ (.STL)",
      stlDesc: "スライサー対応の水密マニフォールドメッシュ",
      svgTitle: "4面隠線処理図面 (.SVG)",
      svgDesc: "平面・正面・側面・等角投影図（寸法線付き）",
      previewBtn: "👁 4面3Dプレビュー生成 (PNG)",
      codeToggle: "📜 Sculta パラメトリックコードを表示 / コピー",
      copyCode: "コードをコピー",
      copied: "コピーしました",
      statusIdle: "形式を選択すると現在の処理場設計から3Dモデルを生成します。",
      statusWasm: "⏳ 3D CAD カーネル読込中 (1.25 MB · 初回のみキャッシュ)...",
      statusEval: "⚙️ RC槽体・ブロワ・配管の3Dソリッドを構築中...",
      statusExport: "📦 CADファイルを出力中...",
      statusDone: "✅ 出力完了",
      statusErr: "❌ 3D CAD 生成エラー: ",
      statConcrete: "実測RC体積",
      statWater: "水容積",
      statParts: "部品数",
      statMesh: "三角形数",
      statWT: "水密 (WT=ok)",
      statApprox: "ブール補正済",
      badgeFree: "無料 · ローカル処理"
    },
    zh: {
      btnMain: "🧊 导出 3D CAD (.STEP / .GLB / .STL / SVG)",
      btnStudio: "🧊 3D CAD (.STEP)",
      title: "导出参数化 3D CAD 模型",
      subtitle: "浏览器本地编译 (Sculta WASM · 完全免费 · 零服务器)",
      closeLabel: "关闭窗口",
      metaMonolith: "合建式钢筋混凝土池",
      metaDetached: "分建工业池组",
      elevAbove: "地上式",
      elevSemi: "半地下式",
      elevUnder: "全地下式",
      stepTitle: "AutoCAD 3D / SolidWorks / Revit (.STEP)",
      stepDesc: "水密 ISO-10303-21 AP214 B-Rep 实体（米制 · 保留解析圆柱面）",
      glbTitle: "彩色 PBR 3D 模型 (.GLB)",
      glbDesc: "可直接导入 PowerPoint、Blender 及网页 3D 查看器",
      stlTitle: "3D 打印比例模型 (.STL)",
      stlDesc: "水密流形三角网格，可直接切片打印",
      svgTitle: "四视图消隐工程图 (.SVG)",
      svgDesc: "平面、立面、侧视与轴测图，含总尺寸标注",
      previewBtn: "👁 预览四视图 3D 渲染 (PNG)",
      codeToggle: "📜 查看 / 复制 Sculta 参数化代码",
      copyCode: "复制代码",
      copied: "已复制！",
      statusIdle: "选择任意格式，立即根据当前工艺设计编译 3D 模型。",
      statusWasm: "⏳ 正在加载 3D CAD 内核 (1.25 MB · 首次缓存离线复用)...",
      statusEval: "⚙️ 正在构建混凝土池体、风机与管路实体...",
      statusExport: "📦 正在打包 CAD 文件...",
      statusDone: "✅ 导出成功",
      statusErr: "❌ 3D CAD 编译错误: ",
      statConcrete: "实测混凝土方量",
      statWater: "水体容积",
      statParts: "零件数",
      statMesh: "三角面",
      statWT: "水密合格 (WT=ok)",
      statApprox: "布尔微调",
      badgeFree: "免费 · 本地离线"
    },
    ar: {
      btnMain: "🧊 تصدير CAD ثلاثي الأبعاد (.STEP / .GLB / .STL / SVG)",
      btnStudio: "🧊 3D CAD (.STEP)",
      title: "تصدير نموذج CAD ثلاثي الأبعاد",
      subtitle: "معالجة محلية في المتصفح (Sculta WASM · مجاني 100% · دون خادم)",
      closeLabel: "إغلاق النافذة",
      metaMonolith: "خزان خرساني مدمج",
      metaDetached: "أحواض صناعية منفصلة",
      elevAbove: "فوق الأرض",
      elevSemi: "نصف مدفون",
      elevUnder: "تحت الأرض",
      stepTitle: "AutoCAD 3D / SolidWorks / Revit (.STEP)",
      stepDesc: "مجسم B-Rep محكم ISO-10303-21 AP214 بالمتر مع أسطوانات تحليلية",
      glbTitle: "نموذج ثلاثي الأبعاد ملون (.GLB)",
      glbDesc: "جاهز لبرنامج PowerPoint وBlender وعارضات الويب ثلاثية الأبعاد",
      stlTitle: "شبكة للطباعة ثلاثية الأبعاد (.STL)",
      stlDesc: "شبكة مثلثية محكمة الإغلاق جاهزة للطباعة",
      svgTitle: "مخطط هندسي بأربع مساقط (.SVG)",
      svgDesc: "مسقط أفقي وواجهات ومنظور أيزومتري مع الأبعاد الكلية",
      previewBtn: "👁 معاينة 4 مساقط ثلاثية الأبعاد (PNG)",
      codeToggle: "📜 عرض / نسخ كود Sculta البرمجي",
      copyCode: "نسخ الكود",
      copied: "تم النسخ!",
      statusIdle: "اختر أي صيغة لبناء نموذج 3D مطابق لتصميم المحطة الحالي.",
      statusWasm: "⏳ جاري تحميل نواة CAD ثلاثية الأبعاد (1.25 MB · تخزين مؤقت)...",
      statusEval: "⚙️ جاري بناء الأحواض الخرسانية والمنافخ والأنابيب...",
      statusExport: "📦 جاري تجهيز ملف CAD...",
      statusDone: "✅ تم التصدير بنجاح",
      statusErr: "❌ خطأ في بناء CAD ثلاثي الأبعاد: ",
      statConcrete: "حجم الخرسانة الفعلي",
      statWater: "حجم المياه",
      statParts: "الأجزاء",
      statMesh: "المثلثات",
      statWT: "محكم الإغلاق (WT=ok)",
      statApprox: "تعديل منطقي",
      badgeFree: "مجاني · محلي"
    }
  };

  function getLang() {
    try {
      let raw = "";
      if (window.WaterTechI18n && typeof window.WaterTechI18n.getLang === "function") {
        raw = window.WaterTechI18n.getLang();
      }
      if (!raw && window.parent && window.parent !== window && window.parent.WaterTechI18n) {
        raw = window.parent.WaterTechI18n.getLang();
      }
      if (!raw) {
        raw = new URLSearchParams(location.search).get("lang") || localStorage.getItem("wt_lang") || "en";
      }
      const code = String(raw || "en").toLowerCase().slice(0, 2);
      return I18N[code] ? code : "en";
    } catch (_) {
      return "en";
    }
  }

  function T() {
    return I18N[getLang()] || I18N.en;
  }

  function n3(v) {
    const x = Number(v);
    if (!Number.isFinite(x)) return "0.000";
    const s = x.toFixed(3);
    return s === "-0.000" ? "0.000" : s;
  }

  function clamp(v, lo, hi) {
    const x = Number(v);
    if (!Number.isFinite(x)) return lo;
    return Math.max(lo, Math.min(hi, x));
  }

  function sanitizeIdent(raw, fallback) {
    const clean = String(raw || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");
    const base = clean || fallback || "part";
    return /^[a-z]/.test(base) ? base : "p_" + base;
  }

  function getElevationMode() {
    const bp = window.__LAST_BP__;
    if (bp && (bp.elevationMode === "above" || bp.elevationMode === "semi" || bp.elevationMode === "underground")) {
      return bp.elevationMode;
    }
    const activeElev = document.querySelector("#elevRow .elev-btn.active");
    if (activeElev) {
      const m = activeElev.getAttribute("data-elev");
      if (m === "above" || m === "semi" || m === "underground") return m;
    }
    const ugBtn = document.getElementById("ugToggle");
    return (ugBtn && ugBtn.classList.contains("on")) ? "underground" : "above";
  }

  function getLivePlantSnapshot() {
    const elevMode = getElevationMode();
    if (window.__wtStudioBridge && typeof window.__wtStudioBridge.getPlantSnapshot === "function") {
      try {
        const live = window.__wtStudioBridge.getPlantSnapshot();
        if (live && Array.isArray(live.tanks) && live.tanks.length > 0) {
          live.elevation_mode = elevMode;
          return live;
        }
      } catch (_) {}
    }

    // Fallback: synthesize exact snapshot directly from window.__LAST_BP__ + DOM controls
    const bp = window.__LAST_BP__ || {};
    const dims = bp.dimensions || {};
    const rawL = clamp(dims.L || 20.8, 6.0, 180.0);
    const rawB = clamp(dims.B || 11.9, 4.0, 140.0);
    const D = clamp(dims.depth || 4.5, 2.8, 8.5);
    const tWall = D >= 5.5 ? 0.30 : 0.25;
    const layoutMode = bp.layoutMode === "detached" ? "detached" : "monolith";

    // Compute real footprint scaling similar to native_3d_studio.js
    const eng = window.__LAST_ENG__;
    let L = rawL;
    let B = rawB;
    if (layoutMode === "monolith" && eng && Number(eng.totalArea) > 10) {
      const realB = Math.max(4.5, Math.sqrt(Number(eng.totalArea) / 2.05));
      const realL = Math.max(8.0, Number(eng.totalArea) / realB);
      L = clamp(realL, 6.5, 95.0);
      B = clamp(realB, 4.2, 60.0);
    }
    const sx = L / rawL;
    const sz = B / rawB;

    const rawTanks = Array.isArray(bp.tanks) && bp.tanks.length ? bp.tanks : [
      { code: "TK-01", label: "Screen", parentId: "screen", x: 0.4, y: 0.4, w: rawL * 0.14, h: rawB * 0.45 },
      { code: "TK-02", label: "Equalization", parentId: "eq", x: rawL * 0.16, y: 0.4, w: rawL * 0.34, h: rawB * 0.45 },
      { code: "TK-03", label: "Anoxic", parentId: "anoxic", x: rawL * 0.52, y: 0.4, w: rawL * 0.22, h: rawB * 0.45 },
      { code: "TK-04", label: "MBBR Bio", parentId: "bio", x: 0.4, y: rawB * 0.52, w: rawL * 0.44, h: rawB * 0.44 },
      { code: "TK-05", label: "Clarifier", parentId: "clar", x: rawL * 0.50, y: rawB * 0.52, w: rawL * 0.28, h: rawB * 0.44 },
      { code: "TK-06", label: "Disinfection", parentId: "disinf", x: rawL * 0.80, y: rawB * 0.52, w: rawL * 0.18, h: rawB * 0.44 }
    ];

    const tanks = rawTanks.map((tk, idx) => {
      const tw = Math.max(1.4, Number(tk.w || 3) * sx);
      const th = Math.max(1.4, Number(tk.h || 3) * sz);
      const cx = (Number(tk.x || 0) + Number(tk.w || 3) * 0.5) * sx - L * 0.5;
      const cz = (Number(tk.y || 0) + Number(tk.h || 3) * 0.5) * sz - B * 0.5;
      const innerW = Math.max(0.8, tw - 2 * tWall);
      const innerH = Math.max(0.8, th - 2 * tWall);
      const freeboard = 0.50;
      const waterH = Math.max(1.6, D - freeboard);
      return {
        code: tk.code || ("TK-0" + (idx + 1)),
        name: tk.label || tk.short || tk.code || ("Tank " + (idx + 1)),
        parent_id: tk.parentId || tk.id || "bio",
        shape: tk.shape === "circle" ? "circle" : "rect",
        cx: Number(cx.toFixed(2)),
        cz: Number(cz.toFixed(2)),
        l_outer: Number(tw.toFixed(2)),
        b_outer: Number(th.toFixed(2)),
        l_inner: Number(innerW.toFixed(2)),
        b_inner: Number(innerH.toFixed(2)),
        h_outer: Number(D.toFixed(2)),
        h_water: Number(waterH.toFixed(2)),
        freeboard
      };
    });

    const auxBuildings = (Array.isArray(bp.auxBuildings) ? bp.auxBuildings : []).map((b) => ({
      id: b.id || "",
      code: b.code || "",
      kind: b.kind || "blower",
      label: b.label || "Aux Building",
      cx: Number((((Number(b.x || 0) + Number(b.w || 4) * 0.5) * sx) - L * 0.5).toFixed(2)),
      cz: Number((((Number(b.y || 0) + Number(b.h || 3) * 0.5) * sz) - B * 0.5).toFixed(2)),
      w: Number(Math.max(2.2, Number(b.w || 4) * sx).toFixed(2)),
      h: Number(Math.max(2.0, Number(b.h || 3) * sz).toFixed(2))
    }));

    const titleEl = document.getElementById("plantTitle");
    const flowSl = document.getElementById("slFlow");
    const bioBtn = document.querySelector("#bioRow .bio-btn.active");
    return {
      project_name: (titleEl && titleEl.textContent.trim()) || "WaterTech WWTP",
      layout_mode: layoutMode,
      elevation_mode: elevMode,
      underground: elevMode === "underground",
      flow_m3d: Number((flowSl && flowSl.value) || 500),
      bio_mode: (bioBtn && bioBtn.getAttribute("data-bio")) || "MBBR",
      plant_l: Number(L.toFixed(2)),
      plant_b: Number(B.toFixed(2)),
      plant_h: Number(D.toFixed(2)),
      wall_t: tWall,
      tanks,
      auxBuildings,
      hasControlHouse: Boolean(bp.controlHouse) || elevMode === "underground"
    };
  }

  function waterRgbaForTank(tk) {
    const pid = String(tk.parent_id || tk.name || "").toLowerCase();
    if (pid.includes("sludge") || pid.includes("thick")) return [0.52, 0.30, 0.06, 0.88];
    if (pid.includes("screen") || pid.includes("grit") || pid.includes("eq") || pid.includes("neut")) return [0.28, 0.34, 0.42, 0.78];
    if (pid.includes("anoxic") || pid.includes("uasb") || pid.includes("daf") || pid.includes("coag")) return [0.06, 0.46, 0.43, 0.76];
    if (pid.includes("clar") || pid.includes("lamella")) return [0.05, 0.65, 0.91, 0.72];
    if (pid.includes("disinf") || pid.includes("aop") || pid.includes("reuse") || pid.includes("ro")) return [0.22, 0.74, 0.97, 0.68];
    return [0.01, 0.52, 0.78, 0.74];
  }

  function fmtColor(rgba) {
    const r = n3(rgba[0]), g = n3(rgba[1]), b = n3(rgba[2]);
    return rgba.length >= 4 ? `color(${r}, ${g}, ${b}, ${n3(rgba[3])})` : `color(${r}, ${g}, ${b})`;
  }

  function dedupPipePoints(pts) {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (!out.length) {
        out.push(p);
      } else {
        const q = out[out.length - 1];
        const dist = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
        if (dist >= 0.12) out.push(p);
      }
    }
    return out;
  }

  function fmtPipeTube(pts, r) {
    const clean = dedupPipePoints(pts);
    if (clean.length < 2) return null;
    const arr = clean.map((p) => `(${n3(p[0])}, ${n3(p[1])}, ${n3(p[2])})`).join(", ");
    return `tube([${arr}], r=${n3(r)})`;
  }

  /**
   * Compiles a plant snapshot into a strictly watertight Sculta-Pipe script (`units("m")`).
   * Coordinates: X = plant length, Y = -cz (North up in Plan View), Z = elevation up (bottom slab at Z=0).
   */
  function buildScultaCodeFromSnapshot(snap) {
    const isDetached = snap.layout_mode === "detached";
    const elevMode = snap.elevation_mode || (snap.underground ? "underground" : "above");
    const D = clamp(snap.plant_h || 4.5, 2.8, 8.5);
    const t = clamp(snap.wall_t || (D >= 5.5 ? 0.30 : 0.25), 0.22, 0.45);
    const slab = D >= 5.5 ? 0.45 : 0.40;
    const zTop = slab + D;

    const rawTanks = Array.isArray(snap.tanks) ? snap.tanks.slice(0, 14) : [];
    const tanks = rawTanks.map((tk, idx) => {
      const tw = clamp(tk.l_outer || 4.0, 1.4, 48.0);
      const th = clamp(tk.b_outer || 3.5, 1.4, 48.0);
      const iw = clamp(tk.l_inner || (tw - 2 * t), 0.8, Math.max(0.85, tw - 0.36));
      const ih = clamp(tk.b_inner || (th - 2 * t), 0.8, Math.max(0.85, th - 0.36));
      const dTk = clamp(tk.h_outer || D, 2.4, 9.0);
      const hw = clamp(tk.h_water || (dTk - 0.50), 1.0, Math.max(1.1, dTk - 0.25));
      return {
        idx,
        code: tk.code || ("TK" + (idx + 1)),
        id: sanitizeIdent(tk.code || tk.parent_id || ("tk_" + (idx + 1)), "tk_" + (idx + 1)) + "_" + (idx + 1),
        parent_id: String(tk.parent_id || "").toLowerCase(),
        shape: tk.shape === "circle" ? "circle" : "rect",
        x: Number(tk.cx || 0),
        y: -Number(tk.cz || 0),
        tw,
        th,
        iw,
        ih,
        dTk,
        hw,
        waterRgba: waterRgbaForTank(tk)
      };
    });

    const lines = [];
    lines.push(`# WaterTech Explained — Parametric 3D CAD (${isDetached ? "Detached Industrial" : "Monolithic RC"} · ${elevMode})`);
    lines.push(`# Flow: ${Math.round(snap.flow_m3d || 500)} m3/d | Process: ${snap.bio_mode || "MBBR"} | Depth: ${D.toFixed(2)} m`);
    lines.push(`units("m")`);
    lines.push("");

    // Helper: grounded blower + control house block at (padCx, padCy) seated directly on concrete at padZ
    function emitEquipmentStation(padCx, padCy, padW, padD, padZ, hasHouse, prefix) {
      if (padZ <= 0.6) {
        lines.push(`${prefix}_pad = box(${n3(padW)}, ${n3(padD)}, ${n3(padZ)}) | move(${n3(padCx)}, ${n3(padCy)}, ${n3(padZ * 0.5)}) | color(0.58, 0.64, 0.72)`);
      }
      const houseW = clamp(padW * 0.54, 2.2, 6.2);
      const houseD = clamp(padD * 0.72, 2.2, 5.4);
      const houseH = 3.1;
      const houseX = padCx - padW * 0.5 + houseW * 0.5 + 0.25;
      const houseY = padCy;
      if (hasHouse) {
        lines.push(`${prefix}_house = box(${n3(houseW)}, ${n3(houseD)}, ${n3(houseH)}) | move(${n3(houseX)}, ${n3(houseY)}, ${n3(padZ + houseH * 0.5)}) | color(0.82, 0.86, 0.90)`);
        lines.push(`${prefix}_roof = box(${n3(houseW + 0.40)}, ${n3(houseD + 0.40)}, 0.18) | move(${n3(houseX)}, ${n3(houseY)}, ${n3(padZ + houseH + 0.09)}) | color(0.22, 0.28, 0.36)`);
      }

      // 2x Roots Air Blowers seated cleanly on concrete pad (ZERO hovering!)
      const bZoneX = hasHouse ? (houseX + houseW * 0.5 + (padCx + padW * 0.5 - (houseX + houseW * 0.5)) * 0.5) : padCx;
      const bSep = clamp(padD * 0.26, 0.75, 1.35);
      const bPts = [];
      for (let bi = 0; bi < 2; bi++) {
        const by = padCy + (bi === 0 ? -bSep : bSep);
        const bz = padZ;
        const bName = `${prefix}_blower_${bi + 1}`;
        lines.push(
          `${bName} = union([` +
            `box(1.15, 0.68, 0.16) | move(${n3(bZoneX)}, ${n3(by)}, ${n3(bz + 0.08)}), ` +
            `cyl(0.24, 0.74, 18, axis=x) | move(${n3(bZoneX - 0.05)}, ${n3(by)}, ${n3(bz + 0.40)}), ` +
            `cyl(0.14, 0.62, 14) | move(${n3(bZoneX + 0.32)}, ${n3(by)}, ${n3(bz + 0.47)})` +
          `]) | color(0.02, 0.42, 0.64)`
        );
        bPts.push([bZoneX + 0.32, by, bz + 0.78]);
      }
      return { blowerTops: bPts, stationX: bZoneX, stationY: padCy, stationZ: padZ };
    }

    const bioTk = tanks.find((tk) => tk.parent_id.includes("bio") || tk.parent_id.includes("mbbr") || tk.parent_id.includes("mbr") || tk.parent_id.includes("sbr"))
      || tanks.find((tk) => tk.parent_id.includes("eq"))
      || tanks[0];

    if (!isDetached && tanks.length > 0) {
      // ── MODE A: MONOLITHIC REINFORCED-CONCRETE BLOCK ──────────────────────
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (const tk of tanks) {
        minX = Math.min(minX, tk.x - tk.tw * 0.5);
        maxX = Math.max(maxX, tk.x + tk.tw * 0.5);
        minY = Math.min(minY, tk.y - tk.th * 0.5);
        maxY = Math.max(maxY, tk.y + tk.th * 0.5);
      }
      const blkL = clamp(maxX - minX, 5.0, 110.0);
      const blkB = clamp(maxY - minY, 3.6, 80.0);
      const blkCx = (minX + maxX) * 0.5;
      const blkCy = (minY + maxY) * 0.5;

      if (elevMode !== "underground") {
        lines.push(`site_apron = box(${n3(blkL + 2.4)}, ${n3(blkB + 2.4)}, 0.16) | move(${n3(blkCx)}, ${n3(blkCy)}, -0.08) | color(0.88, 0.91, 0.94)`);
      }

      const cutExprs = [];
      const cutH = D + 0.16;
      const cutZ = slab + cutH * 0.5;
      const safeMinX = minX + t;
      const safeMaxX = maxX - t;
      const safeMinY = minY + t;
      const safeMaxY = maxY - t;

      const safeCavities = [];
      for (const tk of tanks) {
        const x0 = Math.max(safeMinX, tk.x - tk.iw * 0.5);
        const x1 = Math.min(safeMaxX, tk.x + tk.iw * 0.5);
        const y0 = Math.max(safeMinY, tk.y - tk.ih * 0.5);
        const y1 = Math.min(safeMaxY, tk.y + tk.ih * 0.5);
        const cw = x1 - x0;
        const cb = y1 - y0;
        if (cw < 0.45 || cb < 0.45) continue;
        const ccx = (x0 + x1) * 0.5;
        const ccy = (y0 + y1) * 0.5;
        safeCavities.push({ tk, cx: ccx, cy: ccy, cw, cb });
        if (tk.shape === "circle") {
          const r = Math.min(cw, cb) * 0.5;
          cutExprs.push(`cyl(${n3(r)}, ${n3(cutH)}, 28) | move(${n3(ccx)}, ${n3(ccy)}, ${n3(cutZ)})`);
        } else {
          cutExprs.push(`box(${n3(cw)}, ${n3(cb)}, ${n3(cutH)}) | move(${n3(ccx)}, ${n3(ccy)}, ${n3(cutZ)})`);
        }
      }

      // Submerged hydraulic transfer ports between adjacent chambers sharing a partition wall
      let portCount = 0;
      for (let i = 0; i < safeCavities.length && portCount < 6; i++) {
        for (let j = i + 1; j < safeCavities.length && portCount < 6; j++) {
          const a = safeCavities[i];
          const b = safeCavities[j];
          const gapX = Math.max(b.cx - b.cw * 0.5 - (a.cx + a.cw * 0.5), a.cx - a.cw * 0.5 - (b.cx + b.cw * 0.5));
          const gapY = Math.max(b.cy - b.cb * 0.5 - (a.cy + a.cb * 0.5), a.cy - a.cb * 0.5 - (b.cy + b.cb * 0.5));
          const ovX = Math.min(a.cx + a.cw * 0.5, b.cx + b.cw * 0.5) - Math.max(a.cx - a.cw * 0.5, b.cx - b.cw * 0.5);
          const ovY = Math.min(a.cy + a.cb * 0.5, b.cy + b.cb * 0.5) - Math.max(a.cy - a.cb * 0.5, b.cy - b.cb * 0.5);
          const portZ = slab + Math.min(1.3, D * 0.35);
          if (gapX > 0.08 && gapX < 0.75 && ovY > 1.1) {
            const px = (a.cx < b.cx) ? (a.cx + a.cw * 0.5 + gapX * 0.5) : (b.cx + b.cw * 0.5 + gapX * 0.5);
            const py = (Math.max(a.cy - a.cb * 0.5, b.cy - b.cb * 0.5) + Math.min(a.cy + a.cb * 0.5, b.cy + b.cb * 0.5)) * 0.5;
            cutExprs.push(`box(${n3(gapX + 0.36)}, 0.55, 0.55) | move(${n3(px)}, ${n3(py)}, ${n3(portZ)})`);
            portCount++;
          } else if (gapY > 0.08 && gapY < 0.75 && ovX > 1.1) {
            const py = (a.cy < b.cy) ? (a.cy + a.cb * 0.5 + gapY * 0.5) : (b.cy + b.cb * 0.5 + gapY * 0.5);
            const px = (Math.max(a.cx - a.cw * 0.5, b.cx - b.cw * 0.5) + Math.min(a.cx + a.cw * 0.5, b.cx + b.cw * 0.5)) * 0.5;
            cutExprs.push(`box(0.55, ${n3(gapY + 0.36)}, 0.55) | move(${n3(px)}, ${n3(py)}, ${n3(portZ)})`);
            portCount++;
          }
        }
      }

      if (cutExprs.length > 0) {
        lines.push(`concrete_monolith = box(${n3(blkL)}, ${n3(blkB)}, ${n3(zTop)}) | move(${n3(blkCx)}, ${n3(blkCy)}, ${n3(zTop * 0.5)})`);
        for (const ce of cutExprs) {
          lines.push(`  | cut(${ce})`);
        }
        lines.push(`  | color(0.60, 0.65, 0.72)`);
      } else {
        lines.push(`concrete_monolith = box(${n3(blkL)}, ${n3(blkB)}, ${n3(zTop)}) | move(${n3(blkCx)}, ${n3(blkCy)}, ${n3(zTop * 0.5)}) | color(0.60, 0.65, 0.72)`);
      }
      lines.push("");

      let station;
      if (elevMode === "underground") {
        const deckL = clamp(blkL * 0.48, 3.6, blkL - 1.5);
        const deckCx = minX + deckL * 0.5;
        const deckT = 0.25;
        const mhX = deckCx + deckL * 0.34;
        const mhY = blkCy + blkB * 0.34;
        lines.push(
          `roof_deck = box(${n3(deckL)}, ${n3(blkB)}, ${n3(deckT)}) | move(${n3(deckCx)}, ${n3(blkCy)}, ${n3(zTop + deckT * 0.5)})` +
          ` | cut(cyl(0.45, ${n3(deckT + 0.14)}, 20) | move(${n3(mhX)}, ${n3(mhY)}, ${n3(zTop + deckT * 0.5)}))` +
          ` | color(0.44, 0.50, 0.58)`
        );
        station = emitEquipmentStation(deckCx - 0.15, blkCy - blkB * 0.06, Math.max(3.4, deckL - 1.1), Math.max(2.8, blkB * 0.62), zTop + deckT, true, "equip");
      } else {
        const padW = clamp(blkL * 0.34, 4.6, 8.5);
        const padD = clamp(blkB * 0.72, 3.8, Math.max(4.0, blkB));
        const padCx = minX - padW * 0.5 - 0.35;
        station = emitEquipmentStation(padCx, blkCy, padW, padD, 0.35, true, "equip");

        const rh = 1.05;
        const railZ = zTop + rh;
        const rx0 = minX + t * 0.5;
        const rx1 = maxX - t * 0.5;
        const ry0 = minY + t * 0.5;
        const ry1 = maxY - t * 0.5;
        lines.push(
          `handrails = union([` +
            `box(${n3(blkL - t)}, 0.06, 0.06) | move(${n3(blkCx)}, ${n3(ry1)}, ${n3(railZ)}), ` +
            `box(${n3(blkL - t)}, 0.06, 0.06) | move(${n3(blkCx)}, ${n3(ry0)}, ${n3(railZ)}), ` +
            `box(0.06, ${n3(blkB - t)}, 0.06) | move(${n3(rx0)}, ${n3(blkCy)}, ${n3(railZ)}), ` +
            `box(0.06, ${n3(blkB - t)}, 0.06) | move(${n3(rx1)}, ${n3(blkCy)}, ${n3(railZ)}), ` +
            `cyl(0.035, ${n3(rh)}, 8) | move(${n3(rx0)}, ${n3(ry0)}, ${n3(zTop + rh * 0.5)}), ` +
            `cyl(0.035, ${n3(rh)}, 8) | move(${n3(rx1)}, ${n3(ry0)}, ${n3(zTop + rh * 0.5)}), ` +
            `cyl(0.035, ${n3(rh)}, 8) | move(${n3(rx0)}, ${n3(ry1)}, ${n3(zTop + rh * 0.5)}), ` +
            `cyl(0.035, ${n3(rh)}, 8) | move(${n3(rx1)}, ${n3(ry1)}, ${n3(zTop + rh * 0.5)})` +
          `]) | color(0.92, 0.70, 0.04)`
        );
      }

      lines.push("");
      for (const c of safeCavities) {
        const wW = Math.max(0.35, c.cw - 0.08);
        const wB = Math.max(0.35, c.cb - 0.08);
        const wH = clamp(c.tk.hw, 0.8, D - 0.20);
        const wZ = slab + 0.02 + wH * 0.5;
        const col = fmtColor(c.tk.waterRgba);
        if (c.tk.shape === "circle") {
          lines.push(`water_${c.tk.id} = cyl(${n3(Math.min(wW, wB) * 0.5)}, ${n3(wH)}, 24) | move(${n3(c.cx)}, ${n3(c.cy)}, ${n3(wZ)}) | ${col}`);
        } else {
          lines.push(`water_${c.tk.id} = box(${n3(wW)}, ${n3(wB)}, ${n3(wH)}) | move(${n3(c.cx)}, ${n3(c.cy)}, ${n3(wZ)}) | ${col}`);
        }
      }

      if (station && bioTk) {
        const b0 = station.blowerTops[0];
        const headerZ = Math.max(zTop + 0.65, b0[2] + 0.35);
        const dropX = bioTk.x;
        const dropY = bioTk.y;
        const pipeExpr = fmtPipeTube([
          [b0[0], b0[1], b0[2]],
          [b0[0], b0[1], headerZ],
          [dropX, b0[1], headerZ],
          [dropX, dropY, headerZ],
          [dropX, dropY, slab + 0.35]
        ], 0.09);
        if (pipeExpr) {
          lines.push(`air_header = ${pipeExpr} | color(0.01, 0.52, 0.78)`);
        }
        const manL = clamp(bioTk.iw * 0.72, 0.8, 14.0);
        const manB = clamp(bioTk.ih * 0.62, 0.6, 10.0);
        lines.push(
          `diffuser_grid = union([` +
            `box(${n3(manL)}, 0.10, 0.10) | move(${n3(dropX)}, ${n3(dropY)}, ${n3(slab + 0.32)}), ` +
            `box(0.08, ${n3(manB)}, 0.08) | move(${n3(dropX - manL * 0.32)}, ${n3(dropY)}, ${n3(slab + 0.32)}), ` +
            `box(0.08, ${n3(manB)}, 0.08) | move(${n3(dropX)}, ${n3(dropY)}, ${n3(slab + 0.32)}), ` +
            `box(0.08, ${n3(manB)}, 0.08) | move(${n3(dropX + manL * 0.32)}, ${n3(dropY)}, ${n3(slab + 0.32)})` +
          `]) | color(0.22, 0.74, 0.97)`
        );
      }

      const clarTk = safeCavities.find((c) => c.tk.parent_id.includes("clar") || c.tk.parent_id.includes("lamella"));
      if (clarTk) {
        const swR = clamp(Math.min(clarTk.cw, clarTk.cb) * 0.18, 0.35, 1.2);
        lines.push(
          `clarifier_mech = union([` +
            `cyl(${n3(swR)}, 1.40, 20) | move(${n3(clarTk.cx)}, ${n3(clarTk.cy)}, ${n3(zTop - 0.65)}), ` +
            `box(${n3(clarTk.cw + 0.30)}, 0.70, 0.14) | move(${n3(clarTk.cx)}, ${n3(clarTk.cy)}, ${n3(zTop + 0.07)})` +
          `]) | color(0.80, 0.84, 0.88)`
        );
      }
    } else {
      // ── MODE B: DETACHED INDUSTRIAL PLANT CLUSTER ─────────────────────────
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (const tk of tanks) {
        minX = Math.min(minX, tk.x - tk.tw * 0.5);
        maxX = Math.max(maxX, tk.x + tk.tw * 0.5);
        minY = Math.min(minY, tk.y - tk.th * 0.5);
        maxY = Math.max(maxY, tk.y + tk.th * 0.5);
      }
      const auxList = (Array.isArray(snap.auxBuildings) ? snap.auxBuildings : [])
        .filter((b) => b && b.kind !== "pond")
        .slice(0, 6);
      for (const b of auxList) {
        const bx = Number(b.cx || 0);
        const by = -Number(b.cz || 0);
        const bw = clamp(b.w || 4.5, 2.0, 26.0);
        const bh = clamp(b.h || 3.5, 2.0, 24.0);
        minX = Math.min(minX, bx - bw * 0.5);
        maxX = Math.max(maxX, bx + bw * 0.5);
        minY = Math.min(minY, by - bh * 0.5);
        maxY = Math.max(maxY, by + bh * 0.5);
      }
      if (!Number.isFinite(minX)) { minX = -10; maxX = 10; minY = -8; maxY = 8; }

      const siteL = clamp(maxX - minX + 4.0, 8.0, 180.0);
      const siteB = clamp(maxY - minY + 4.0, 6.0, 150.0);
      const siteCx = (minX + maxX) * 0.5;
      const siteCy = (minY + maxY) * 0.5;
      lines.push(`site_pad = box(${n3(siteL)}, ${n3(siteB)}, 0.22) | move(${n3(siteCx)}, ${n3(siteCy)}, -0.11) | color(0.84, 0.87, 0.91)`);
      lines.push("");

      for (const tk of tanks) {
        const zTkTop = slab + tk.dTk;
        const cutH = tk.dTk + 0.16;
        const cutZ = slab + cutH * 0.5;
        const col = fmtColor(tk.waterRgba);
        if (tk.shape === "circle") {
          const rOut = clamp(Math.min(tk.tw, tk.th) * 0.5, 1.0, 22.0);
          const rIn = Math.max(0.60, rOut - t);
          lines.push(
            `tank_${tk.id} = cyl(${n3(rOut)}, ${n3(zTkTop)}, 32) | move(${n3(tk.x)}, ${n3(tk.y)}, ${n3(zTkTop * 0.5)})` +
            ` | cut(cyl(${n3(rIn)}, ${n3(cutH)}, 32) | move(${n3(tk.x)}, ${n3(tk.y)}, ${n3(cutZ)}))` +
            ` | color(0.60, 0.65, 0.72)`
          );
          const wR = Math.max(0.50, rIn - 0.04);
          lines.push(
            `water_${tk.id} = cyl(${n3(wR)}, ${n3(tk.hw)}, 28) | move(${n3(tk.x)}, ${n3(tk.y)}, ${n3(slab + 0.02 + tk.hw * 0.5)}) | ${col}`
          );
          if (tk.parent_id.includes("clar")) {
            const swR = clamp(rIn * 0.22, 0.45, 1.4);
            lines.push(
              `bridge_${tk.id} = union([` +
                `cyl(${n3(swR)}, 1.45, 20) | move(${n3(tk.x)}, ${n3(tk.y)}, ${n3(zTkTop - 0.65)}), ` +
                `box(${n3(rOut * 2.0 + 0.30)}, 0.85, 0.16) | move(${n3(tk.x)}, ${n3(tk.y)}, ${n3(zTkTop + 0.08)})` +
              `]) | color(0.80, 0.84, 0.88)`
            );
          } else if (tk.parent_id.includes("uasb")) {
            lines.push(
              `biogas_dome_${tk.id} = cyl(${n3(rOut * 0.68)}, 0.70, 24) | move(${n3(tk.x)}, ${n3(tk.y)}, ${n3(zTkTop + 0.35)}) | color(0.06, 0.46, 0.43)`
            );
          }
        } else {
          lines.push(
            `tank_${tk.id} = box(${n3(tk.tw)}, ${n3(tk.th)}, ${n3(zTkTop)}) | move(${n3(tk.x)}, ${n3(tk.y)}, ${n3(zTkTop * 0.5)})` +
            ` | cut(box(${n3(tk.iw)}, ${n3(tk.ih)}, ${n3(cutH)}) | move(${n3(tk.x)}, ${n3(tk.y)}, ${n3(cutZ)}))` +
            ` | color(0.60, 0.65, 0.72)`
          );
          const wW = Math.max(0.40, tk.iw - 0.08);
          const wB = Math.max(0.40, tk.ih - 0.08);
          lines.push(
            `water_${tk.id} = box(${n3(wW)}, ${n3(wB)}, ${n3(tk.hw)}) | move(${n3(tk.x)}, ${n3(tk.y)}, ${n3(slab + 0.02 + tk.hw * 0.5)}) | ${col}`
          );
        }
      }

      lines.push("");
      let blowerBld = null;
      for (let i = 0; i < auxList.length; i++) {
        const b = auxList[i];
        const bx = Number(b.cx || 0);
        const by = -Number(b.cz || 0);
        const bw = clamp(b.w || 4.5, 2.2, 24.0);
        const bh = clamp(b.h || 3.5, 2.0, 20.0);
        const bHeight = b.kind === "admin" ? 4.0 : 3.4;
        const bCol = b.kind === "chemical" ? "color(0.96, 0.62, 0.04)" : b.kind === "admin" ? "color(0.89, 0.91, 0.94)" : "color(0.58, 0.64, 0.72)";
        const bId = sanitizeIdent(b.code || b.kind || ("aux_" + (i + 1)), "aux_" + (i + 1)) + "_" + (i + 1);
        lines.push(`aux_${bId} = box(${n3(bw)}, ${n3(bh)}, ${n3(bHeight)}) | move(${n3(bx)}, ${n3(by)}, ${n3(bHeight * 0.5)}) | ${bCol}`);
        lines.push(`aux_roof_${bId} = box(${n3(bw + 0.45)}, ${n3(bh + 0.45)}, 0.22) | move(${n3(bx)}, ${n3(by)}, ${n3(bHeight + 0.11)}) | color(0.22, 0.28, 0.36)`);
        if (!blowerBld && (b.kind === "blower" || i === 0)) {
          blowerBld = { x: bx, y: by, w: bw, h: bh };
        }
      }

      let skX = blowerBld ? (blowerBld.x + blowerBld.w * 0.5 + 1.35) : (minX - 2.2);
      let skY = blowerBld ? blowerBld.y : siteCy;
      if (blowerBld) {
        // Avoid overlapping any neighboring auxiliary building; fall back to clear front corridor facing bio tank
        const overlapsAux = auxList.some((b) => {
          const bx = Number(b.cx || 0), by = -Number(b.cz || 0);
          const bw = clamp(b.w || 4.5, 2.2, 24.0), bh = clamp(b.h || 3.5, 2.0, 20.0);
          return Math.abs(skX - bx) < (bw * 0.5 + 1.25) && Math.abs(skY - by) < (bh * 0.5 + 1.65);
        });
        if (overlapsAux) {
          const dirY = (bioTk && bioTk.y < blowerBld.y) ? -1 : 1;
          skX = blowerBld.x;
          skY = blowerBld.y + dirY * (blowerBld.h * 0.5 + 1.45);
        }
      }
      const station = emitEquipmentStation(skX, skY, 2.2, 2.6, 0.25, !blowerBld, "equip");
      if (station && bioTk) {
        const b0 = station.blowerTops[0];
        const headerZ = Math.max(slab + bioTk.dTk + 0.65, b0[2] + 0.45);
        const pipeExpr = fmtPipeTube([
          [b0[0], b0[1], b0[2]],
          [b0[0], b0[1], headerZ],
          [bioTk.x, b0[1], headerZ],
          [bioTk.x, bioTk.y, headerZ],
          [bioTk.x, bioTk.y, slab + 0.40]
        ], 0.10);
        if (pipeExpr) {
          lines.push(`air_header = ${pipeExpr} | color(0.01, 0.52, 0.78)`);
        }
      }
    }

    return lines.join("\n") + "\n";
  }

  // ── Worker + Main-Thread ESM Fallback Execution Layer ────────────────────
  let worker = null;
  let workerFailed = false;
  let reqSeq = 0;
  const pending = new Map();
  let mainEnginePromise = null;

  function ensureWorker() {
    if (workerFailed || typeof Worker === "undefined") return null;
    if (!worker) {
      try {
        worker = new Worker(WORKER_URL, { type: "module" });
        worker.addEventListener("message", (ev) => {
          const m = ev.data || {};
          const entry = pending.get(m.id);
          if (!entry) return;
          if (m.type === "progress") {
            if (entry.onProgress) entry.onProgress(m.stage, m.ms);
            return;
          }
          pending.delete(m.id);
          if (m.type === "error") {
            entry.reject(new Error(m.error || "Worker error"));
          } else {
            entry.resolve(m);
          }
        });
        worker.addEventListener("error", (err) => {
          workerFailed = true;
          try { worker.terminate(); } catch (_) {}
          worker = null;
          for (const [, entry] of pending) {
            entry.reject(new Error((err && err.message) || "Module Worker unavailable"));
          }
          pending.clear();
        });
      } catch (_) {
        workerFailed = true;
        worker = null;
      }
    }
    return worker;
  }

  async function runMainThreadFallback(code, format, onProgress) {
    if (!mainEnginePromise) {
      if (onProgress) onProgress("loading_wasm");
      mainEnginePromise = import(EDGE_URL).then((mod) => mod.loadSculta(fetch(WASM_URL)));
    }
    const engine = await mainEnginePromise;
    if (onProgress) onProgress("evaluating");
    const tEval = performance.now();
    const sess = engine.createSession();
    try {
      let obs;
      try {
        obs = sess.eval(code, { strict: true });
      } catch (_) {
        obs = sess.eval(code, { strict: false });
      }
      const evalMs = Math.round(performance.now() - tEval);
      const parts = obs && obs.parts ? obs.parts : {};
      let concreteM3 = 0, waterM3 = 0, totalTris = 0, watertight = true;
      for (const k of Object.keys(parts)) {
        const inv = parts[k];
        totalTris += Number(inv.tris || 0);
        if (inv.watertight === false || inv.non_manifold_edges > 0 || inv.boundary_edges > 0) watertight = false;
        const v = Math.abs(Number(inv.volume || 0));
        if (k.startsWith("water_")) waterM3 += v;
        else if (k.startsWith("concrete_") || k.startsWith("tank_") || k === "equip_pad" || k === "roof_deck") concreteM3 += v;
      }
      const stats = {
        partCount: Object.keys(parts).length,
        totalTris,
        watertight,
        concreteM3: Number(concreteM3.toFixed(1)),
        waterM3: Number(waterM3.toFixed(1)),
        evalMs,
        booleanApprox: Boolean(obs && obs.boolean_approximate)
      };
      if (onProgress) onProgress("exporting");
      const tExp = performance.now();
      let bytes;
      if (format === "svg") {
        bytes = new TextEncoder().encode(sess.exportSceneSvg());
      } else if (format === "png") {
        bytes = new Uint8Array(sess.exportScenePngBytes(1024));
      } else {
        bytes = new Uint8Array(sess.exportSceneBytes(format));
      }
      return { format, stats, exportMs: Math.round(performance.now() - tExp), buffer: bytes.buffer };
    } finally {
      try { sess.free(); } catch (_) {}
    }
  }

  async function runScultaExport(code, format, onProgress) {
    const w = ensureWorker();
    if (w) {
      try {
        const id = ++reqSeq;
        return await new Promise((resolve, reject) => {
          pending.set(id, { resolve, reject, onProgress });
          w.postMessage({ id, type: "export", code, format });
        });
      } catch (workerErr) {
        if (!workerFailed) throw workerErr;
      }
    }
    return runMainThreadFallback(code, format, onProgress);
  }

  function formatBytes(b) {
    if (b >= 1048576) return (b / 1048576).toFixed(2) + " MB";
    if (b >= 1024) return (b / 1024).toFixed(1) + " KB";
    return b + " B";
  }

  function fileStem(snap) {
    const d = new Date();
    const stamp =
      d.getFullYear() +
      String(d.getMonth() + 1).padStart(2, "0") +
      String(d.getDate()).padStart(2, "0") +
      "_" +
      String(d.getHours()).padStart(2, "0") +
      String(d.getMinutes()).padStart(2, "0");
    const mode = snap.layout_mode === "detached" ? "Detached" : "Monolith";
    const bio = String(snap.bio_mode || "MBBR").replace(/[^A-Za-z0-9]/g, "");
    const q = Math.round(Number(snap.flow_m3d || 500));
    return `WaterTech_3DCAD_${mode}_${bio}_${q}cmd_${stamp}`;
  }

  function triggerDownload(buffer, filename, mime) {
    const blob = new Blob([buffer], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      try { a.remove(); URL.revokeObjectURL(url); } catch (_) {}
    }, 1500);
    return blob.size;
  }

  // ── Modern Native <dialog> Modal UI (6 Languages + RTL + Light/Dark) ─────
  const STYLE_ID = "wt-sculta-modal-style";
  function ensureStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
dialog.wt-sculta-dlg {
  padding: 0;
  border: 1px solid var(--border-hi, #2b547c);
  border-radius: 16px;
  background: var(--card, #0b192c);
  color: var(--fg, #f1f5f9);
  width: min(520px, calc(100vw - 24px));
  max-height: min(88dvh, 760px);
  box-shadow: 0 24px 64px rgba(2, 6, 23, 0.55);
  font-family: inherit;
  margin: auto;
  overflow: hidden;
}
dialog.wt-sculta-dlg[open] {
  display: flex;
  flex-direction: column;
}
dialog.wt-sculta-dlg:modal {
  overscroll-behavior: contain;
}
dialog.wt-sculta-dlg::backdrop {
  background: rgba(2, 6, 23, 0.62);
  backdrop-filter: blur(3px);
  overflow: hidden;
  overscroll-behavior: contain;
}
.wt-sculta-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  padding: 15px 16px 12px;
  border-bottom: 1px solid var(--border, #1e3a5f);
}
.wt-sculta-title {
  margin: 0;
  font-size: 16px;
  font-weight: 900;
  line-height: 1.25;
  color: var(--fg, #f8fafc);
}
.wt-sculta-sub {
  font-size: 11.5px;
  color: var(--muted, #94a3b8);
  margin-top: 3px;
}
.wt-sculta-close {
  border: 1px solid var(--border, #1e3a5f);
  background: transparent;
  color: var(--muted, #94a3b8);
  border-radius: 8px;
  width: 30px;
  height: 30px;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
  flex: 0 0 auto;
}
.wt-sculta-close:hover {
  color: var(--fg, #fff);
  border-color: var(--primary, #38bdf8);
}
.wt-sculta-body {
  padding: 13px 16px 16px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.wt-sculta-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  padding: 8px 10px;
  border-radius: 10px;
  background: rgba(14, 165, 233, 0.10);
  border: 1px solid rgba(56, 189, 248, 0.25);
  font-size: 11.5px;
  font-weight: 700;
}
.wt-sculta-pill {
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(16, 185, 129, 0.16);
  color: #10b981;
  font-size: 10.5px;
  font-weight: 800;
}
.wt-sculta-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
}
.wt-sculta-fmt {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  text-align: start;
  padding: 11px 13px;
  border-radius: 11px;
  border: 1px solid var(--border, #1e3a5f);
  background: rgba(15, 39, 68, 0.35);
  color: var(--fg, #f8fafc);
  cursor: pointer;
  font-family: inherit;
  transition: transform 0.12s ease, border-color 0.15s ease, background 0.15s ease;
}
.wt-sculta-fmt:hover:not(:disabled) {
  border-color: #38bdf8;
  transform: translateY(-1px);
}
.wt-sculta-fmt:disabled {
  opacity: 0.6;
  cursor: wait;
}
.wt-sculta-fmt.primary {
  background: linear-gradient(135deg, #0284c7, #0d9488);
  border-color: #38bdf8;
  color: #ffffff;
}
.wt-sculta-fmt.primary .wt-sculta-fmt-d { color: rgba(255, 255, 255, 0.90); }
.wt-sculta-fmt-t {
  font-size: 13px;
  font-weight: 800;
  line-height: 1.25;
}
.wt-sculta-fmt-d {
  font-size: 11px;
  color: var(--muted, #94a3b8);
  margin-top: 2px;
  line-height: 1.35;
}
.wt-sculta-ext {
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 11px;
  font-weight: 800;
  padding: 4px 8px;
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.14);
  flex: 0 0 auto;
}
.wt-sculta-row-tools {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.wt-sculta-subbtn {
  flex: 1 1 180px;
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid var(--border, #1e3a5f);
  background: transparent;
  color: var(--fg, #e2e8f0);
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
}
.wt-sculta-subbtn:hover:not(:disabled) {
  border-color: #38bdf8;
}
.wt-sculta-status {
  padding: 9px 11px;
  border-radius: 10px;
  background: rgba(15, 23, 42, 0.45);
  border: 1px solid var(--border, #1e3a5f);
  font-size: 11.5px;
  font-weight: 700;
  line-height: 1.45;
  color: #38bdf8;
  min-height: 20px;
}
.wt-sculta-status.ok { color: #34d399; border-color: rgba(16, 185, 129, 0.45); }
.wt-sculta-status.err { color: #f87171; border-color: rgba(248, 113, 113, 0.45); }
.wt-sculta-stats {
  display: none;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 11px;
}
.wt-sculta-stats.show { display: flex; }
.wt-sculta-chip {
  padding: 3px 8px;
  border-radius: 7px;
  background: rgba(56, 189, 248, 0.12);
  border: 1px solid rgba(56, 189, 248, 0.25);
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 10.5px;
  font-weight: 700;
}
.wt-sculta-preview {
  display: none;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--border, #1e3a5f);
  background: #0f172a;
}
.wt-sculta-preview.show { display: block; }
.wt-sculta-preview img {
  display: block;
  width: 100%;
  height: auto;
}
.wt-sculta-codebox {
  display: none;
  flex-direction: column;
  gap: 6px;
}
.wt-sculta-codebox.show { display: flex; }
.wt-sculta-codebox pre {
  margin: 0;
  padding: 9px;
  border-radius: 9px;
  background: rgba(2, 6, 23, 0.65);
  border: 1px solid var(--border, #1e3a5f);
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 10.5px;
  line-height: 1.4;
  max-height: 170px;
  overflow: auto;
  white-space: pre;
  color: #cbd5e1;
}
html[data-wt-mode="light"] dialog.wt-sculta-dlg {
  background: #ffffff;
  color: #0f172a;
  border-color: #cbd5e1;
  box-shadow: 0 24px 64px rgba(15, 23, 42, 0.22);
}
html[data-wt-mode="light"] .wt-sculta-fmt:not(.primary) {
  background: #f8fafc;
  color: #0f172a;
  border-color: #cbd5e1;
}
html[data-wt-mode="light"] .wt-sculta-status {
  background: #f1f5f9;
  color: #0369a1;
  border-color: #cbd5e1;
}
html[data-wt-mode="light"] .wt-sculta-status.ok { color: #047857; }
html[data-wt-mode="light"] .wt-sculta-status.err { color: #b91c1c; }
html[data-wt-mode="light"] .wt-sculta-subbtn {
  color: #0f172a;
  border-color: #cbd5e1;
}
html[data-wt-mode="light"] .wt-sculta-codebox pre {
  background: #f8fafc;
  color: #0f172a;
  border-color: #cbd5e1;
}
.wt-3ds-export-btn.cad3d {
  border-color: #06b6d4;
  background: linear-gradient(135deg, #0284c7, #0d9488);
  box-shadow: 0 2px 8px rgba(6, 182, 212, 0.28);
}
`;
    document.head.appendChild(style);
  }

  let dialogEl = null;
  let busy = false;
  let previewObjectUrl = "";

  function closeModalCleanup() {
    if (previewObjectUrl) {
      try { URL.revokeObjectURL(previewObjectUrl); } catch (_) {}
      previewObjectUrl = "";
    }
  }

  function ensureDialog() {
    ensureStyles();
    if (dialogEl && document.body.contains(dialogEl)) return dialogEl;
    dialogEl = document.createElement("dialog");
    dialogEl.id = "wtScultaDialog";
    dialogEl.className = "wt-sculta-dlg";
    dialogEl.setAttribute("closedby", "any");
    dialogEl.setAttribute("aria-labelledby", "wtScultaTitle");

    dialogEl.addEventListener("close", () => {
      dialogEl.returnValue = "";
      closeModalCleanup();
    });

    // Mandatory light-dismiss fallback for browsers without native <dialog closedby> (e.g. Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialogEl.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      dialogEl.addEventListener("pointerdown", (e) => { pressedOutside = isOutside(e); });
      dialogEl.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e)) dialogEl.close();
      });
    }

    document.body.appendChild(dialogEl);
    return dialogEl;
  }

  function renderDialogContent(snap, code) {
    const s = T();
    const lang = getLang();
    const dlg = ensureDialog();
    dlg.dir = lang === "ar" ? "rtl" : "ltr";

    const modeTxt = snap.layout_mode === "detached" ? s.metaDetached : s.metaMonolith;
    const elevTxt = snap.elevation_mode === "underground" ? s.elevUnder : snap.elevation_mode === "semi" ? s.elevSemi : s.elevAbove;
    const dimTxt = `${Number(snap.plant_l || 0).toFixed(1)}×${Number(snap.plant_b || 0).toFixed(1)}×${Number(snap.plant_h || 0).toFixed(1)} m`;
    const flowTxt = `${Math.round(Number(snap.flow_m3d || 500)).toLocaleString()} m³/d`;

    dlg.innerHTML =
      `<div class="wt-sculta-head">` +
        `<div>` +
          `<h1 class="wt-sculta-title" id="wtScultaTitle">🧊 ${s.title}</h1>` +
          `<div class="wt-sculta-sub">${s.subtitle}</div>` +
        `</div>` +
        `<form method="dialog"><button type="submit" class="wt-sculta-close" aria-label="${s.closeLabel}">✕</button></form>` +
      `</div>` +
      `<div class="wt-sculta-body">` +
        `<div class="wt-sculta-meta">` +
          `<span>${modeTxt} · ${elevTxt} · ${snap.bio_mode || "MBBR"} · ${flowTxt} · ${dimTxt}</span>` +
          `<span class="wt-sculta-pill">${s.badgeFree}</span>` +
        `</div>` +
        `<div class="wt-sculta-grid">` +
          `<button type="button" class="wt-sculta-fmt primary" data-sculta-fmt="step" autofocus>` +
            `<div><div class="wt-sculta-fmt-t">📐 ${s.stepTitle}</div><div class="wt-sculta-fmt-d">${s.stepDesc}</div></div>` +
            `<span class="wt-sculta-ext" dir="ltr">.STEP</span>` +
          `</button>` +
          `<button type="button" class="wt-sculta-fmt" data-sculta-fmt="glb">` +
            `<div><div class="wt-sculta-fmt-t">🎨 ${s.glbTitle}</div><div class="wt-sculta-fmt-d">${s.glbDesc}</div></div>` +
            `<span class="wt-sculta-ext" dir="ltr">.GLB</span>` +
          `</button>` +
          `<button type="button" class="wt-sculta-fmt" data-sculta-fmt="stl">` +
            `<div><div class="wt-sculta-fmt-t">🖨 ${s.stlTitle}</div><div class="wt-sculta-fmt-d">${s.stlDesc}</div></div>` +
            `<span class="wt-sculta-ext" dir="ltr">.STL</span>` +
          `</button>` +
          `<button type="button" class="wt-sculta-fmt" data-sculta-fmt="svg">` +
            `<div><div class="wt-sculta-fmt-t">📏 ${s.svgTitle}</div><div class="wt-sculta-fmt-d">${s.svgDesc}</div></div>` +
            `<span class="wt-sculta-ext" dir="ltr">.SVG</span>` +
          `</button>` +
        `</div>` +
        `<div class="wt-sculta-row-tools">` +
          `<button type="button" class="wt-sculta-subbtn" id="wtScultaPreviewBtn">${s.previewBtn}</button>` +
          `<button type="button" class="wt-sculta-subbtn" id="wtScultaCodeBtn">${s.codeToggle}</button>` +
        `</div>` +
        `<div class="wt-sculta-status" id="wtScultaStatus" aria-live="polite">${s.statusIdle}</div>` +
        `<div class="wt-sculta-stats" id="wtScultaStats"></div>` +
        `<div class="wt-sculta-preview" id="wtScultaPreview"></div>` +
        `<div class="wt-sculta-codebox" id="wtScultaCodeBox">` +
          `<div style="display:flex;justify-content:flex-end;">` +
            `<button type="button" class="wt-sculta-subbtn" id="wtScultaCopyBtn" style="flex:0 0 auto;padding:4px 10px;">📋 ${s.copyCode}</button>` +
          `</div>` +
          `<pre id="wtScultaCodePre"></pre>` +
        `</div>` +
      `</div>`;

    const preEl = dlg.querySelector("#wtScultaCodePre");
    if (preEl) preEl.textContent = code;

    dlg.querySelectorAll("[data-sculta-fmt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const fmt = btn.getAttribute("data-sculta-fmt");
        handleFormatAction(fmt, snap, code);
      });
    });

    dlg.querySelector("#wtScultaPreviewBtn")?.addEventListener("click", () => {
      handleFormatAction("png", snap, code);
    });

    dlg.querySelector("#wtScultaCodeBtn")?.addEventListener("click", () => {
      dlg.querySelector("#wtScultaCodeBox")?.classList.toggle("show");
    });

    dlg.querySelector("#wtScultaCopyBtn")?.addEventListener("click", async () => {
      const btn = dlg.querySelector("#wtScultaCopyBtn");
      try {
        await navigator.clipboard.writeText(code);
        if (btn) {
          btn.textContent = "✅ " + s.copied;
          setTimeout(() => { btn.textContent = "📋 " + s.copyCode; }, 1600);
        }
      } catch (_) {}
    });
  }

  function setControlsDisabled(disabled) {
    if (!dialogEl) return;
    dialogEl.querySelectorAll("[data-sculta-fmt], #wtScultaPreviewBtn").forEach((b) => {
      b.disabled = disabled;
    });
  }

  function renderStats(stats) {
    if (!dialogEl || !stats) return;
    const s = T();
    const box = dialogEl.querySelector("#wtScultaStats");
    if (!box) return;
    const wtBadge = stats.watertight ? `✓ ${s.statWT}` : `⚠ ${s.statApprox}`;
    box.innerHTML =
      `<span class="wt-sculta-chip">${s.statConcrete}: ${stats.concreteM3} m³</span>` +
      `<span class="wt-sculta-chip">${s.statWater}: ${stats.waterM3} m³</span>` +
      `<span class="wt-sculta-chip">${s.statParts}: ${stats.partCount}</span>` +
      `<span class="wt-sculta-chip">${wtBadge}</span>`;
    box.classList.add("show");
  }

  async function handleFormatAction(format, snap, code) {
    if (busy) return;
    busy = true;
    setControlsDisabled(true);
    const s = T();
    const stEl = dialogEl && dialogEl.querySelector("#wtScultaStatus");
    const setStatus = (txt, cls) => {
      if (!stEl) return;
      stEl.className = "wt-sculta-status" + (cls ? " " + cls : "");
      stEl.textContent = txt;
    };

    try {
      setStatus(s.statusEval, "");
      const res = await runScultaExport(code, format, (stage) => {
        if (stage === "loading_wasm") setStatus(s.statusWasm, "");
        else if (stage === "evaluating") setStatus(s.statusEval, "");
        else if (stage === "exporting") setStatus(s.statusExport, "");
      });

      renderStats(res.stats);
      const totalMs = (res.stats ? res.stats.evalMs : 0) + (res.exportMs || 0);

      if (format === "png") {
        const prevBox = dialogEl && dialogEl.querySelector("#wtScultaPreview");
        if (prevBox) {
          closeModalCleanup();
          const blob = new Blob([res.buffer], { type: "image/png" });
          previewObjectUrl = URL.createObjectURL(blob);
          prevBox.innerHTML = `<img src="${previewObjectUrl}" alt="Sculta 4-View 3D CAD Preview">`;
          prevBox.classList.add("show");
          try { prevBox.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (_) {}
        }
        setStatus(`${s.statusDone}: 4-View PNG (${formatBytes(res.buffer.byteLength)} · ${(totalMs / 1000).toFixed(2)}s)`, "ok");
      } else {
        const extMap = {
          step: { ext: "step", mime: "application/step" },
          glb: { ext: "glb", mime: "model/gltf-binary" },
          stl: { ext: "stl", mime: "model/stl" },
          svg: { ext: "svg", mime: "image/svg+xml;charset=utf-8" }
        };
        const info = extMap[format] || extMap.step;
        const fname = `${fileStem(snap)}.${info.ext}`;
        const size = triggerDownload(res.buffer, fname, info.mime);
        setStatus(`${s.statusDone}: ${fname} (${formatBytes(size)} · ${(totalMs / 1000).toFixed(2)}s)`, "ok");
      }
      return res;
    } catch (err) {
      setStatus(s.statusErr + ((err && err.message) || String(err)), "err");
      return null;
    } finally {
      busy = false;
      setControlsDisabled(false);
    }
  }

  function openModal() {
    const snap = getLivePlantSnapshot();
    const code = buildScultaCodeFromSnapshot(snap);
    const dlg = ensureDialog();
    renderDialogContent(snap, code);
    if (!dlg.open) dlg.showModal();
    return { snap, code };
  }

  async function exportFormatDirect(format) {
    const snap = getLivePlantSnapshot();
    const code = buildScultaCodeFromSnapshot(snap);
    const res = await runScultaExport(code, format || "step");
    const extMap = {
      step: { ext: "step", mime: "application/step" },
      glb: { ext: "glb", mime: "model/gltf-binary" },
      stl: { ext: "stl", mime: "model/stl" },
      svg: { ext: "svg", mime: "image/svg+xml;charset=utf-8" }
    };
    const info = extMap[format] || extMap.step;
    const fname = `${fileStem(snap)}.${info.ext}`;
    triggerDownload(res.buffer, fname, info.mime);
    return { filename: fname, bytes: res.buffer.byteLength, stats: res.stats, exportMs: res.exportMs };
  }

  function injectStudioExportButton() {
    ensureStyles();
    const dxfBtn = document.getElementById("wt3dsExportDxf");
    if (!dxfBtn || !dxfBtn.parentNode) return;
    let btn = document.getElementById("wt3dsExportCad3d");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "wt3dsExportCad3d";
      btn.className = "wt-3ds-export-btn cad3d";
      btn.textContent = T().btnStudio;
      btn.addEventListener("click", openModal);
      dxfBtn.insertAdjacentElement("afterend", btn);
    } else {
      btn.textContent = T().btnStudio;
    }
  }

  function syncButtonLabels() {
    const s = T();
    const mainBtn = document.getElementById("btnExportCad3d");
    if (mainBtn) mainBtn.textContent = s.btnMain;
    injectStudioExportButton();
    const studioBtn = document.getElementById("wt3dsExportCad3d");
    if (studioBtn) studioBtn.textContent = s.btnStudio;
  }

  let studioObsBound = false;
  function observeStudioBar() {
    if (studioObsBound || typeof MutationObserver === "undefined") return;
    const host = document.getElementById("stageBox") || document.body;
    if (!host) return;
    studioObsBound = true;
    const obs = new MutationObserver(() => {
      if (document.getElementById("wt3dsExportDxf") && !document.getElementById("wt3dsExportCad3d")) {
        injectStudioExportButton();
      }
    });
    obs.observe(host, { childList: true, subtree: true });
  }

  function bindTriggers() {
    const mainBtn = document.getElementById("btnExportCad3d");
    if (mainBtn && !mainBtn.__wtScultaBound) {
      mainBtn.__wtScultaBound = true;
      mainBtn.addEventListener("click", openModal);
    }
    observeStudioBar();
    syncButtonLabels();
  }

  window.addEventListener("watertech:langchange", () => {
    syncButtonLabels();
    setTimeout(syncButtonLabels, 120);
  });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindTriggers, { once: true });
  } else {
    bindTriggers();
  }
  setTimeout(bindTriggers, 500);
  setTimeout(syncButtonLabels, 1400);

  window.WaterTechSculta3D = {
    openModal,
    exportFormat: exportFormatDirect,
    buildScript: () => buildScultaCodeFromSnapshot(getLivePlantSnapshot()),
    getSnapshot: getLivePlantSnapshot,
    syncButtonLabels
  };
})();

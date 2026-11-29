#!/usr/bin/env python3
"""Studio Engineering Carousel Renderer (HTML/SVG -> 1080x1350 PNG Slides + Merged LinkedIn PDF).

Generates high-contrast dark-blueprint engineering carousels for:
  - LinkedIn Document Carousel (merged multi-page PDF)
  - Instagram Carousel & Facebook Photo Album (individual 1080x1350 PNG slides)
  - Future Digital Product: "Wastewater Engineering Visual Cheat-Sheet Pack"

Usage:
  python3 scripts/render_carousel.py \
      --spec carousels/c01_underground_resort_plant.json \
      --out-dir output/carousel_01_ep01
"""
import argparse
import html
import json
import shutil
import tempfile
from pathlib import Path

SLIDE_W = 1080
SLIDE_H = 1350


def _render_slide_html(deck: dict, slide: dict, idx: int, total: int) -> str:
    accent = slide.get("accent") or "#38bdf8"
    kind = slide.get("kind") or "detail"
    tag = html.escape(slide.get("tag") or f"SLIDE {idx + 1:02d}")
    title = html.escape(slide.get("title") or "")
    subtitle = html.escape(slide.get("subtitle") or "")
    svg_block = slide.get("svg") or ""
    brand = html.escape(deck.get("brand") or "@WaterTechExplained")
    series = html.escape(deck.get("series") or "ENGINEERING CHEAT-SHEET")
    footer_cta = html.escape(slide.get("footer") or deck.get("footer") or "ngochuy2210.github.io/watertech-explained")

    # Metrics / KPI pills
    pills_html = ""
    if slide.get("metrics"):
        pills = []
        for m in slide["metrics"]:
            mc = m.get("color") or accent
            pills.append(
                f'<div class="metric">'
                f'<div class="m-val" style="color:{mc}">{html.escape(str(m["val"]))}</div>'
                f'<div class="m-lbl">{html.escape(str(m["label"]))}</div>'
                f"</div>"
            )
        pills_html = f'<div class="metrics">{"".join(pills)}</div>'

    # Bullet points
    bullets_html = ""
    if slide.get("bullets"):
        items = []
        for b in slide["bullets"]:
            if isinstance(b, dict):
                head = html.escape(b.get("head", ""))
                body = html.escape(b.get("body", ""))
                items.append(f'<li><span class="b-head" style="color:{accent}">{head}</span> {body}</li>')
            else:
                items.append(f"<li>{html.escape(str(b))}</li>")
        bullets_html = f'<ul class="bullets">{"".join(items)}</ul>'

    # Optional summary table (for closing cheat-sheet slide)
    table_html = ""
    if slide.get("table"):
        t = slide["table"]
        ths = "".join(f"<th>{html.escape(str(h))}</th>" for h in t.get("headers", []))
        rows = []
        for row in t.get("rows", []):
            tds = "".join(f"<td>{html.escape(str(c))}</td>" for c in row)
            rows.append(f"<tr>{tds}</tr>")
        table_html = f'<table class="spec-tbl"><thead><tr>{ths}</tr></thead><tbody>{"".join(rows)}</tbody></table>'

    # Callout box
    callout_html = ""
    if slide.get("callout"):
        co = slide["callout"]
        co_title = html.escape(co.get("title", "FIELD REALITY"))
        co_text = html.escape(co.get("text", ""))
        co_color = co.get("color") or "#f59e0b"
        callout_html = (
            f'<div class="callout" style="border-left-color:{co_color}">'
            f'<div class="co-t" style="color:{co_color}">{co_title}</div>'
            f'<div class="co-b">{co_text}</div>'
            f"</div>"
        )

    dots = "".join(
        f'<span class="dot{" active" if i == idx else ""}" style="{"background:" + accent if i == idx else ""}"></span>'
        for i in range(total)
    )
    swipe_hint = "SWIPE →" if idx < total - 1 else "SAVE & SHARE ★"

    title_size = "64px" if kind == "cover" else "46px"

    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{
    width: {SLIDE_W}px;
    height: {SLIDE_H}px;
    overflow: hidden;
    background: #050d17;
    color: #eaf4fc;
    font-family: "DejaVu Sans", "Inter", "Segoe UI", system-ui, -apple-system, sans-serif;
    -webkit-font-smoothing: antialiased;
  }}
  .slide {{
    width: {SLIDE_W}px;
    height: {SLIDE_H}px;
    position: relative;
    padding: 54px 62px 48px;
    display: flex;
    flex-direction: column;
    gap: 24px;
    background:
      radial-gradient(circle at 86% 12%, rgba(56,189,248,0.16) 0%, rgba(5,13,23,0) 44%),
      radial-gradient(circle at 12% 88%, rgba(16,185,129,0.12) 0%, rgba(5,13,23,0) 42%),
      linear-gradient(rgba(56,189,248,0.045) 1px, transparent 1px),
      linear-gradient(90deg, rgba(56,189,248,0.045) 1px, transparent 1px),
      #050d17;
    background-size: 100% 100%, 100% 100%, 45px 45px, 45px 45px, 100% 100%;
  }}
  .topbar {{
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 18px;
    border-bottom: 1px solid #17324d;
  }}
  .brand-pill {{
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-size: 20px;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: #38bdf8;
    text-transform: uppercase;
  }}
  .pulse {{
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #10b981;
    box-shadow: 0 0 12px #10b981;
  }}
  .series {{
    font-size: 17px;
    font-weight: 700;
    letter-spacing: 0.12em;
    color: #8fb1cc;
    text-transform: uppercase;
  }}
  .tag-row {{
    display: flex;
    align-items: center;
    justify-content: space-between;
  }}
  .tag {{
    display: inline-block;
    padding: 7px 16px;
    border-radius: 99px;
    font-size: 18px;
    font-weight: 800;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    background: rgba(56,189,248,0.14);
    border: 1.5px solid {accent};
    color: {accent};
  }}
  .page-num {{
    font-family: "DejaVu Sans Mono", ui-monospace, monospace;
    font-size: 20px;
    font-weight: 800;
    color: #7da4c4;
  }}
  h1 {{
    font-size: {title_size};
    font-weight: 900;
    line-height: 1.12;
    letter-spacing: -0.015em;
    color: #f4faff;
  }}
  .subtitle {{
    font-size: 24px;
    line-height: 1.42;
    color: #b4cfe3;
    font-weight: 500;
  }}
  .diagram-card {{
    background: rgba(10, 24, 41, 0.92);
    border: 1.5px solid #1b3b5a;
    border-radius: 20px;
    padding: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 14px 36px rgba(0,0,0,0.35);
  }}
  .diagram-card svg {{
    width: 100%;
    height: auto;
    display: block;
  }}
  .metrics {{
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
  }}
  .metric {{
    background: #0a1829;
    border: 1.5px solid #183652;
    border-radius: 16px;
    padding: 16px 18px;
    text-align: center;
  }}
  .m-val {{
    font-family: "DejaVu Sans Mono", ui-monospace, monospace;
    font-size: 32px;
    font-weight: 900;
    line-height: 1.15;
  }}
  .m-lbl {{
    margin-top: 6px;
    font-size: 16px;
    color: #93b5ce;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }}
  .bullets {{
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }}
  .bullets li {{
    background: rgba(10, 24, 41, 0.78);
    border: 1px solid #16334f;
    border-radius: 14px;
    padding: 14px 18px;
    font-size: 22px;
    line-height: 1.38;
    color: #dbeaf7;
  }}
  .b-head {{
    font-weight: 800;
  }}
  .spec-tbl {{
    width: 100%;
    border-collapse: collapse;
    font-size: 19px;
    background: rgba(10, 24, 41, 0.9);
    border-radius: 14px;
    overflow: hidden;
    border: 1.5px solid #1b3b5a;
  }}
  .spec-tbl th, .spec-tbl td {{
    text-align: left;
    padding: 12px 14px;
    border-bottom: 1px solid #15304a;
  }}
  .spec-tbl th {{
    background: #0d2238;
    color: #38bdf8;
    font-size: 16px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }}
  .spec-tbl td {{
    color: #e4f1fb;
    font-weight: 600;
  }}
  .callout {{
    background: rgba(12, 27, 45, 0.95);
    border: 1px solid #1c3d5e;
    border-left: 6px solid #f59e0b;
    border-radius: 14px;
    padding: 16px 20px;
  }}
  .co-t {{
    font-size: 16px;
    font-weight: 900;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin-bottom: 5px;
  }}
  .co-b {{
    font-size: 21px;
    line-height: 1.4;
    color: #e2effa;
  }}
  .footer {{
    margin-top: auto;
    padding-top: 16px;
    border-top: 1px solid #17324d;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }}
  .cta-url {{
    font-family: "DejaVu Sans Mono", ui-monospace, monospace;
    font-size: 18px;
    font-weight: 700;
    color: #7dd3fc;
  }}
  .dots {{
    display: flex;
    gap: 8px;
    align-items: center;
  }}
  .dot {{
    width: 10px;
    height: 10px;
    border-radius: 99px;
    background: #1f4060;
  }}
  .dot.active {{
    width: 28px;
  }}
  .swipe {{
    font-size: 18px;
    font-weight: 900;
    letter-spacing: 0.08em;
    color: {accent};
  }}
</style>
</head>
<body>
  <div class="slide">
    <div class="topbar">
      <div class="brand-pill"><span class="pulse"></span>{brand}</div>
      <div class="series">{series}</div>
    </div>
    <div class="tag-row">
      <span class="tag">{tag}</span>
      <span class="page-num">{idx + 1:02d} / {total:02d}</span>
    </div>
    <h1>{title}</h1>
    {f'<div class="subtitle">{subtitle}</div>' if subtitle else ''}
    {f'<div class="diagram-card">{svg_block}</div>' if svg_block else ''}
    {pills_html}
    {bullets_html}
    {table_html}
    {callout_html}
    <div class="footer">
      <div class="cta-url">{footer_cta}</div>
      <div class="dots">{dots}</div>
      <div class="swipe">{swipe_hint}</div>
    </div>
  </div>
</body>
</html>
"""


def render_carousel(spec_path: Path, out_dir: Path) -> dict:
    from PIL import Image
    from playwright.sync_api import sync_playwright

    deck = json.loads(spec_path.read_text(encoding="utf-8"))
    slides = deck.get("slides") or []
    if not slides:
        raise ValueError("Carousel spec contains no slides.")

    out_dir.mkdir(parents=True, exist_ok=True)
    png_paths = []
    slug = deck.get("slug") or spec_path.stem

    chrome_bin = shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("chromium-browser")
    launch_kwargs = {
        "headless": True,
        "args": ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
    }
    if chrome_bin:
        launch_kwargs["executable_path"] = chrome_bin

    with tempfile.TemporaryDirectory(prefix="carousel_html_") as tmp:
        td = Path(tmp)
        with sync_playwright() as p:
            browser = p.chromium.launch(**launch_kwargs)
            page = browser.new_page(viewport={"width": SLIDE_W, "height": SLIDE_H}, device_scale_factor=1)
            for idx, sl in enumerate(slides):
                html_str = _render_slide_html(deck, sl, idx, len(slides))
                hf = td / f"slide_{idx + 1:02d}.html"
                hf.write_text(html_str, encoding="utf-8")
                page.goto(f"file://{hf.resolve()}", wait_until="load")
                out_png = out_dir / f"{slug}_slide_{idx + 1:02d}.png"
                page.screenshot(path=str(out_png), type="png")
                png_paths.append(out_png)
                print(f"[CAROUSEL] Rendered {out_png.name} ({SLIDE_W}x{SLIDE_H})", flush=True)
            browser.close()

    # Merge crisp PNG slides into LinkedIn Document PDF
    pdf_path = out_dir / f"{slug}_linkedin_carousel.pdf"
    imgs = [Image.open(p).convert("RGB") for p in png_paths]
    imgs[0].save(str(pdf_path), "PDF", resolution=150.0, save_all=True, append_images=imgs[1:])
    for im in imgs:
        im.close()

    size_kb = pdf_path.stat().st_size / 1024.0
    print(f"[DONE] {len(png_paths)} PNGs + LinkedIn PDF: {pdf_path.name} ({size_kb:.0f} KB)", flush=True)
    return {"pngs": [str(p) for p in png_paths], "pdf": str(pdf_path), "count": len(png_paths)}


def main():
    parser = argparse.ArgumentParser(description="Render 1080x1350 Engineering Carousel PNGs + LinkedIn PDF")
    parser.add_argument("--spec", required=True, help="Path to carousel JSON specification")
    parser.add_argument("--out-dir", required=True, help="Output directory for PNGs & merged PDF")
    args = parser.parse_args()
    render_carousel(Path(args.spec).resolve(), Path(args.out_dir).resolve())


if __name__ == "__main__":
    main()

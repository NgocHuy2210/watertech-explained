#!/usr/bin/env python3
"""Download lightweight CC0 HDRI & PBR textures from Poly Haven into assets/cc0/.

All assets from Poly Haven (https://polyhaven.com) are CC0 (Public Domain).
Downloaded files live in assets/cc0/ (gitignored) so the public repo stays light.
"""
import json
import os
import sys
import urllib.request

ASSET_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "assets", "cc0"))
USER_AGENT = "WaterTechExplained-BlenderPipeline/3.0"

# Preferred Poly Haven CC0 asset IDs (with tag-based fallback if an ID ever changes)
TARGETS = {
    "hdri_coastal": {
        "type": "hdris",
        "preferred": ["kloofendal_48d_partly_cloudy_puresky", "citrus_orchard_puresky", "kloppenheim_06_puresky", "syferfontein_18d_clear_puresky"],
        "tags": ["sun", "clear", "sky"],
        "res": "2k",
    },
    "tex_grass": {
        "type": "textures",
        "preferred": ["coast_sand_rocks_02", "aerial_grass_rock", "grass_path_2", "forrest_ground_01", "brown_mud_leaves_01"],
        "tags": ["grass"],
        "res": "1k",
    },
    "tex_concrete": {
        "type": "textures",
        "preferred": ["concrete_wall_008", "concrete_layers_02", "raw_concrete", "concrete_floor_02", "plastered_wall_02"],
        "tags": ["concrete"],
        "res": "1k",
    },
    "tex_soil": {
        "type": "textures",
        "preferred": ["brown_mud_03", "red_dirt_mud_01", "coast_sand_01", "dirt_floor"],
        "tags": ["dirt", "soil", "mud"],
        "res": "1k",
    },
    "tex_stone": {
        "type": "textures",
        "preferred": ["cobblestone_floor_04", "stone_tiles_02", "square_floor_pavers_01", "paving_stones_02"],
        "tags": ["paving", "tiles", "stone"],
        "res": "1k",
    },
    "tex_roof": {
        "type": "textures",
        "preferred": ["clay_roof_tiles_02", "roof_07", "terracotta_tiles_01", "clay_roof_tiles"],
        "tags": ["roof", "tiles", "terracotta"],
        "res": "1k",
    },
    "tex_bark": {
        "type": "textures",
        "preferred": ["bark_brown_02", "bark_willow", "pine_bark", "tree_bark_01"],
        "tags": ["bark", "wood"],
        "res": "1k",
    },
}


def fetch_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=25) as r:
        return json.loads(r.read().decode("utf-8"))


def download_file(url, dst):
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    if os.path.exists(dst) and os.path.getsize(dst) > 1024:
        print(f"  [SKIP] Already exists: {os.path.relpath(dst, ASSET_ROOT)}")
        return dst
    print(f"  [GET]  {url} -> {os.path.relpath(dst, ASSET_ROOT)}", flush=True)
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=60) as r, open(dst, "wb") as f:
        f.write(r.read())
    return dst


def pick_asset_id(catalog, preferred, tags):
    for pid in preferred:
        if pid in catalog:
            return pid
    for aid, meta in catalog.items():
        atags = [t.lower() for t in meta.get("tags", [])] + [c.lower() for c in meta.get("categories", [])]
        if any(t in atags for t in tags):
            return aid
    return next(iter(catalog.keys()))


def fetch_hdri(slot, asset_id, res="2k"):
    files = fetch_json(f"https://api.polyhaven.com/files/{asset_id}")
    hdri_map = files.get("hdri", {})
    chosen_res = res if res in hdri_map else next(iter(hdri_map.keys()))
    fmt_map = hdri_map[chosen_res]
    fmt = "hdr" if "hdr" in fmt_map else ("exr" if "exr" in fmt_map else next(iter(fmt_map.keys())))
    url = fmt_map[fmt]["url"]
    dst = os.path.join(ASSET_ROOT, slot, f"{asset_id}_{chosen_res}.{fmt}")
    download_file(url, dst)
    return {"id": asset_id, "file": os.path.relpath(dst, ASSET_ROOT).replace("\\", "/")}


def fetch_pbr(slot, asset_id, res="1k"):
    files = fetch_json(f"https://api.polyhaven.com/files/{asset_id}")
    out = {"id": asset_id, "maps": {}}
    map_aliases = {
        "diffuse": ("Diffuse", "diff", "col", "albedo"),
        "normal": ("nor_gl", "Normal", "nor_dx"),
        "roughness": ("Rough", "rough", "arm"),
    }
    for key, candidates in map_aliases.items():
        for cname in candidates:
            if cname in files:
                res_map = files[cname]
                chosen_res = res if res in res_map else next(iter(res_map.keys()))
                fmt_map = res_map[chosen_res]
                fmt = "jpg" if "jpg" in fmt_map else ("png" if "png" in fmt_map else next(iter(fmt_map.keys())))
                url = fmt_map[fmt]["url"]
                dst = os.path.join(ASSET_ROOT, slot, f"{asset_id}_{key}_{chosen_res}.{fmt}")
                download_file(url, dst)
                out["maps"][key] = os.path.relpath(dst, ASSET_ROOT).replace("\\", "/")
                break
    return out


def main():
    os.makedirs(ASSET_ROOT, exist_ok=True)
    print(f"[CC0] Fetching Poly Haven catalog -> {ASSET_ROOT}", flush=True)
    catalogs = {
        "hdris": fetch_json("https://api.polyhaven.com/assets?t=hdris"),
        "textures": fetch_json("https://api.polyhaven.com/assets?t=textures"),
    }
    # Prefer lush green grass IDs specifically if available
    TARGETS["tex_grass"]["preferred"] = [
        "aerial_grass_rock",
        "grass_path_2",
        "leafy_grass",
        "sparse_grass",
        "forrest_ground_01",
    ]
    manifest = {}
    for slot, spec in TARGETS.items():
        aid = pick_asset_id(catalogs[spec["type"]], spec["preferred"], spec["tags"])
        print(f"[CC0] Slot '{slot}' -> Poly Haven ID '{aid}'", flush=True)
        if spec["type"] == "hdris":
            manifest[slot] = fetch_hdri(slot, aid, spec["res"])
        else:
            manifest[slot] = fetch_pbr(slot, aid, spec["res"])
    mpath = os.path.join(ASSET_ROOT, "manifest.json")
    with open(mpath, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)
    print(f"[CC0] Done! Manifest written -> {mpath}", flush=True)


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"[CC0] ERROR: {exc}", file=sys.stderr)
        sys.exit(1)

#!/usr/bin/env python3
"""Photorealistic Blender Python (bpy) v2 — Coastal Resort Landscape -> Underground X-Ray Reveal.

Features:
- Auto-detects Laptop GPU (OPTIX -> CUDA -> HIP -> METAL) with automatic OpenImageDenoise & CPU fallback.
- Procedural Nishita physical coastal sunlight sky + lush resort lawn, stone walkways, palm trees,
  textured procedural concrete, rippled refractive water, detailed architectural control pavilion,
  30-degree concrete sludge hoppers, D114 stainless air pipes, blowers & 2-stage odor scrubber.
- 3 built-in modes:
    --mode resort_xray  (default: realistic resort landscape faded/ghosted around glowing underground cutaway)
    --mode surface      (realistic coastal resort surface concealing the underground plant)
    --mode anim_reveal  (120-frame GPU animation smoothly fading grass/ground into X-ray cutaway!)

Usage (on Laptop GPU):
  blender --background --python scripts/blender_render_plant.py -- --gpu --mode resort_xray --out output/resort_xray.png
  blender --background --python scripts/blender_render_plant.py -- --gpu --mode anim_reveal --out output/reveal_
"""
import math
import os
import sys

import bpy
from mathutils import Vector


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    cfg = {
        "out": "output/resort_xray.png",
        "mode": "resort_xray",
        "samples": 96,
        "res_x": 1920,
        "res_y": 1080,
        "gpu": False,
        "engine": "CYCLES",  # CYCLES or EEVEE
        "frames": 120,
    }
    i = 0
    while i < len(argv):
        a = argv[i]
        if a == "--out" and i + 1 < len(argv):
            cfg["out"] = argv[i + 1]; i += 2
        elif a == "--mode" and i + 1 < len(argv):
            cfg["mode"] = argv[i + 1]; i += 2
        elif a == "--samples" and i + 1 < len(argv):
            cfg["samples"] = int(argv[i + 1]); i += 2
        elif a == "--res" and i + 1 < len(argv):
            w, h = argv[i + 1].lower().split("x", 1)
            cfg["res_x"], cfg["res_y"] = int(w), int(h); i += 2
        elif a == "--engine" and i + 1 < len(argv):
            cfg["engine"] = argv[i + 1].upper(); i += 2
        elif a == "--frames" and i + 1 < len(argv):
            cfg["frames"] = int(argv[i + 1]); i += 2
        elif a == "--gpu":
            cfg["gpu"] = True; i += 1
        else:
            i += 1
    cfg["out"] = os.path.abspath(cfg["out"])
    return cfg


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def set_bsdf_input(bsdf, names, val):
    for n in names:
        if n in bsdf.inputs:
            bsdf.inputs[n].default_value = val
            return


def make_procedural_concrete(name, col_a=(0.38, 0.40, 0.42), col_b=(0.24, 0.26, 0.28), roughness=0.78, alpha=1.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nodes, links = nt.nodes, nt.links
    bsdf = nodes.get("Principled BSDF")

    tex_coord = nodes.new("ShaderNodeTexCoord")
    noise = nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 4.5
    noise.inputs["Detail"].default_value = 8.0
    noise.inputs["Roughness"].default_value = 0.65

    ramp = nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.25
    ramp.color_ramp.elements[0].color = (*col_b, 1.0)
    ramp.color_ramp.elements[1].position = 0.78
    ramp.color_ramp.elements[1].color = (*col_a, 1.0)

    bump = nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.18
    bump.inputs["Distance"].default_value = 0.04

    links.new(tex_coord.outputs["Object"], noise.inputs["Vector"])
    links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
    links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    links.new(noise.outputs["Fac"], bump.inputs["Height"])
    links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    set_bsdf_input(bsdf, ["Roughness"], roughness)
    set_bsdf_input(bsdf, ["Alpha"], alpha)
    return mat


def make_resort_grass(name, ghosted=False):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nodes, links = nt.nodes, nt.links
    bsdf = nodes.get("Principled BSDF")

    tex_coord = nodes.new("ShaderNodeTexCoord")
    noise = nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 2.8
    noise.inputs["Detail"].default_value = 10.0

    ramp = nodes.new("ShaderNodeValToRGB")
    if ghosted:
        # Desaturated muted landscape so the glowing underground plant pops cleanly!
        ramp.color_ramp.elements[0].color = (0.10, 0.16, 0.13, 1.0)
        ramp.color_ramp.elements[1].color = (0.17, 0.25, 0.20, 1.0)
    else:
        ramp.color_ramp.elements[0].color = (0.06, 0.22, 0.05, 1.0)
        ramp.color_ramp.elements[1].color = (0.16, 0.36, 0.08, 1.0)

    bump = nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.28
    bump.inputs["Distance"].default_value = 0.06

    links.new(tex_coord.outputs["Object"], noise.inputs["Vector"])
    links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
    links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    links.new(noise.outputs["Fac"], bump.inputs["Height"])
    links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    set_bsdf_input(bsdf, ["Roughness"], 0.88)
    if ghosted:
        set_bsdf_input(bsdf, ["Alpha"], 0.42)
    return mat


def make_water_mat(name, color, alpha=0.68, transmission=0.62, emission_str=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nodes, links = nt.nodes, nt.links
    bsdf = nodes.get("Principled BSDF")

    tex_coord = nodes.new("ShaderNodeTexCoord")
    noise = nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 6.5
    noise.inputs["Detail"].default_value = 5.0
    bump = nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.10
    bump.inputs["Distance"].default_value = 0.02

    links.new(tex_coord.outputs["Object"], noise.inputs["Vector"])
    links.new(noise.outputs["Fac"], bump.inputs["Height"])
    links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    set_bsdf_input(bsdf, ["Base Color"], (*color, 1.0))
    set_bsdf_input(bsdf, ["Roughness"], 0.07)
    set_bsdf_input(bsdf, ["IOR"], 1.333)
    set_bsdf_input(bsdf, ["Alpha"], alpha)
    set_bsdf_input(bsdf, ["Transmission Weight", "Transmission"], transmission)
    if emission_str > 0:
        set_bsdf_input(bsdf, ["Emission Color", "Emission"], (*color, 1.0))
        set_bsdf_input(bsdf, ["Emission Strength"], emission_str)
    return mat


def make_simple_pbr(name, color, roughness=0.45, metallic=0.0, alpha=1.0, emission=None, em_str=0.0, transmission=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    set_bsdf_input(bsdf, ["Base Color"], (*color, 1.0))
    set_bsdf_input(bsdf, ["Roughness"], roughness)
    set_bsdf_input(bsdf, ["Metallic"], metallic)
    set_bsdf_input(bsdf, ["Alpha"], alpha)
    if transmission > 0:
        set_bsdf_input(bsdf, ["Transmission Weight", "Transmission"], transmission)
    if emission and em_str > 0:
        set_bsdf_input(bsdf, ["Emission Color", "Emission"], (*emission, 1.0))
        set_bsdf_input(bsdf, ["Emission Strength"], em_str)
    return mat


def add_box(name, x, y, z, sx, sy, sz, mat, bevel=0.04):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(x, y, z))
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = (sx, sy, sz)
    obj.data.materials.append(mat)
    if bevel > 0:
        bev = obj.modifiers.new("Bevel", "BEVEL")
        bev.width = bevel
        bev.segments = 2
    return obj


def add_cyl(name, loc, r, depth, mat, rot=(0, 0, 0), verts=28):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=depth, location=loc, rotation=rot)
    obj = bpy.context.active_object
    obj.name = name
    obj.data.materials.append(mat)
    return obj


def add_pipe(name, pts, r, mat):
    cd = bpy.data.curves.new(f"{name}_c", "CURVE")
    cd.dimensions = "3D"
    cd.bevel_depth = r
    cd.bevel_resolution = 6
    sp = cd.splines.new("POLY")
    sp.points.add(len(pts) - 1)
    for idx, pt in enumerate(pts):
        sp.points[idx].co = (*pt, 1.0)
    obj = bpy.data.objects.new(name, cd)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    return obj


def add_palm_tree(name, x, y, z, scale, mat_trunk, mat_leaf):
    """Add a clean architectural coastal palm tree around the resort lawn."""
    h = 5.2 * scale
    # Slightly curved trunk using 3 stacked segments
    for seg in range(4):
        sh = h / 4.0
        lean = seg * 0.18 * scale
        add_cyl(
            f"{name}_t{seg}",
            (x + lean, y + lean * 0.4, z + sh * (seg + 0.5)),
            0.22 * scale * (1 - seg * 0.12),
            sh + 0.08,
            mat_trunk,
            rot=(0.04, 0.07 * seg, 0),
            verts=12,
        )
    top_x = x + 0.62 * scale
    top_y = y + 0.25 * scale
    top_z = z + h
    # 7 arching palm fronds
    for f in range(7):
        ang = (f / 7.0) * math.pi * 2.0
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(top_x + math.cos(ang) * 1.45 * scale, top_y + math.sin(ang) * 1.45 * scale, top_z - 0.15 * scale))
        frond = bpy.context.active_object
        frond.name = f"{name}_f{f}"
        frond.scale = (2.8 * scale, 0.52 * scale, 0.07 * scale)
        frond.rotation_euler = (0.0, 0.26, ang)
        frond.data.materials.append(mat_leaf)


def build_scene(mode="resort_xray", frames=120):
    clear_scene()
    xray = mode in ("resort_xray", "anim_reveal")

    L, B, D = 34.2, 16.2, 4.5
    cx0, cy0 = L * 0.5, B * 0.5
    bx = lambda x: x - cx0
    by = lambda y: cy0 - y

    # 1. Realistic Physical Coastal Daylight Sky (Nishita Sky Texture)
    world = bpy.data.worlds.new("CoastalResortSky")
    bpy.context.scene.world = world
    world.use_nodes = True
    wnodes, wlinks = world.node_tree.nodes, world.node_tree.links
    bg = wnodes.get("Background")
    sky = wnodes.new("ShaderNodeTexSky")
    sky.sky_type = "NISHITA"
    sky.sun_elevation = math.radians(26 if not xray else 18)
    sky.sun_rotation = math.radians(42)
    sky.air_density = 1.15
    sky.dust_density = 1.2
    wlinks.new(sky.outputs["Color"], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = 0.65 if not xray else 0.32

    # 2. Materials
    mat_grass_outer = make_resort_grass("ResortGrassOuter", ghosted=xray)
    mat_grass_cover = make_resort_grass("ResortGrassCover", ghosted=False)
    mat_soil = make_procedural_concrete("SoilCutaway", (0.24, 0.18, 0.12), (0.14, 0.10, 0.07), roughness=0.95, alpha=0.55 if xray else 1.0)
    mat_walkway = make_procedural_concrete("StoneWalkway", (0.72, 0.70, 0.65), (0.58, 0.55, 0.50), roughness=0.82, alpha=0.55 if xray else 1.0)
    mat_concrete = make_procedural_concrete("MonolithConcrete", (0.52, 0.55, 0.58), (0.36, 0.39, 0.42), roughness=0.72)
    mat_concrete_dark = make_procedural_concrete("ConcreteHopper", (0.28, 0.33, 0.38), (0.18, 0.22, 0.26), roughness=0.78)
    mat_glass_cut = make_simple_pbr("CutawayGlass", (0.72, 0.90, 1.0), roughness=0.05, alpha=0.18, transmission=0.88)

    # Architectural Resort Pavilion Materials (warm stucco, terracotta roof, tinted windows)
    mat_stucco = make_procedural_concrete("ResortStucco", (0.88, 0.85, 0.78), (0.78, 0.74, 0.67), roughness=0.68, alpha=0.45 if xray else 1.0)
    mat_terracotta = make_simple_pbr("TerracottaRoof", (0.48, 0.18, 0.10), roughness=0.55, alpha=0.45 if xray else 1.0)
    mat_window = make_simple_pbr("PavilionGlass", (0.10, 0.24, 0.34), roughness=0.08, metallic=0.2, alpha=0.65, emission=(0.95, 0.82, 0.55), em_str=0.35)
    mat_trunk = make_simple_pbr("PalmTrunk", (0.28, 0.21, 0.14), roughness=0.9, alpha=0.55 if xray else 1.0)
    mat_leaf = make_simple_pbr("PalmLeaf", (0.09, 0.28, 0.08), roughness=0.72, alpha=0.55 if xray else 1.0)

    # Highlighted Underground Engineering Equipment Materials
    mat_steel = make_simple_pbr("AirPipeD114", (0.16, 0.72, 0.98), roughness=0.20, metallic=0.80, emission=(0.06, 0.48, 0.85), em_str=0.35 if xray else 0.0)
    mat_ras = make_simple_pbr("RASPipe", (0.95, 0.74, 0.08), roughness=0.25, metallic=0.55, emission=(0.85, 0.60, 0.04), em_str=0.35 if xray else 0.0)
    mat_blower = make_simple_pbr("Blower10HP", (0.05, 0.44, 0.88), roughness=0.24, metallic=0.72)
    mat_scrubber = make_simple_pbr("OdorScrubber", (0.06, 0.68, 0.48), roughness=0.28, metallic=0.35)

    water_mats = {
        "anaerobic": make_water_mat("W_Anaerobic", (0.42, 0.22, 0.07), alpha=0.84, transmission=0.20),
        "grease": make_water_mat("W_Grease", (0.68, 0.38, 0.06), alpha=0.80, transmission=0.28),
        "eq": make_water_mat("W_EQ", (0.76, 0.46, 0.08), alpha=0.76, transmission=0.36, emission_str=0.12 if xray else 0.0),
        "anoxic": make_water_mat("W_Anoxic", (0.04, 0.52, 0.62), alpha=0.72, transmission=0.52, emission_str=0.18 if xray else 0.0),
        "mbbr": make_water_mat("W_MBBR", (0.05, 0.76, 0.52), alpha=0.66, transmission=0.58, emission_str=0.32 if xray else 0.0),
        "clarifier": make_water_mat("W_Clarifier", (0.08, 0.68, 0.96), alpha=0.58, transmission=0.74, emission_str=0.28 if xray else 0.0),
        "clean": make_water_mat("W_Clean", (0.14, 0.84, 1.00), alpha=0.54, transmission=0.80, emission_str=0.38 if xray else 0.0),
        "sludge": make_water_mat("W_Sludge", (0.28, 0.15, 0.05), alpha=0.90, transmission=0.05),
    }

    # 3. Resort Surrounding Landscape (4 perimeter lawn sections around the plant footprint cutout!)
    pad_outer = 42.0
    soil_depth = D + 0.6
    # Back, Left, Right, Front lawn & soil blocks surrounding the plant pit
    add_box("LawnBack", 0, cy0 + pad_outer * 0.5 + 0.5, -0.05, L + pad_outer * 2, pad_outer, 0.14, mat_grass_outer, bevel=0)
    add_box("LawnLeft", -cx0 - pad_outer * 0.5 - 0.5, 0, -0.05, pad_outer, B + 1.0, 0.14, mat_grass_outer, bevel=0)
    add_box("LawnRight", cx0 + pad_outer * 0.5 + 0.5, 0, -0.05, pad_outer, B + 1.0, 0.14, mat_grass_outer, bevel=0)
    if not xray:
        add_box("LawnFront", 0, -cy0 - pad_outer * 0.5 - 0.5, -0.05, L + pad_outer * 2, pad_outer, 0.14, mat_grass_outer, bevel=0)
        # Top grass deck hiding the underground tanks completely in 'surface' mode!
        add_box("HiddenTopLawn", bx(24.8), by(8.1), 0.05, 18.2, B - 0.4, 0.16, mat_grass_cover, bevel=0)
    else:
        # In X-ray cutaway mode: show clean cutaway soil cross-section on left/right + translucent ground apron
        add_box("SoilLeft", -cx0 - 6.5, 0, -soil_depth * 0.5 - 0.12, 12.0, B + 1.0, soil_depth, mat_soil, bevel=0)
        add_box("SoilRight", cx0 + 6.5, 0, -soil_depth * 0.5 - 0.12, 12.0, B + 1.0, soil_depth, mat_soil, bevel=0)
        add_box("StudioGroundPlane", 0, 0, -D - 0.52, 140, 140, 0.10, make_simple_pbr("DarkSubBase", (0.04, 0.06, 0.08), roughness=0.75), bevel=0)

    # Resort Stone Walkway running along the front/side of the utility pavilion
    add_box("ResortWalkway", 0, cy0 + 2.8, 0.04, L + 22, 2.4, 0.08, mat_walkway, bevel=0.02)

    # Coastal Palm Trees framing the resort setting
    palm_positions = [
        (-cx0 - 4.5, cy0 + 5.5, 1.15),
        (-cx0 - 8.5, -2.5, 1.0),
        (cx0 + 4.8, cy0 + 5.2, 1.2),
        (cx0 + 7.5, -3.0, 0.95),
        (-3.0, cy0 + 7.5, 1.1),
        (10.0, cy0 + 6.8, 1.05),
    ]
    for idx, (px, py, psc) in enumerate(palm_positions):
        add_palm_tree(f"Palm_{idx}", px, py, 0.0, psc, mat_trunk, mat_leaf)

    # 4. Underground Monolithic Concrete Wastewater Plant (34.2 x 16.2 x 4.5m)
    add_box("BaseSlab", 0, 0, -D - 0.24, L + 1.0, B + 1.0, 0.46, mat_concrete_dark)

    tanks = [
        ("TK-01A", "anaerobic", 29.4, 0.4, 4.4, 15.4, False),
        ("TK-01B", "anaerobic", 24.4, 9.7, 5.0, 6.1, False),
        ("TK-01C", "anaerobic", 24.4, 3.6, 5.0, 6.1, False),
        ("TK-02", "grease", 24.4, 0.4, 5.0, 3.2, False),
        ("TK-03", "eq", 16.0, 0.4, 8.4, 8.2, False),
        ("TK-04", "anoxic", 11.2, 8.6, 4.8, 7.2, False),
        ("TK-05A", "mbbr", 11.2, 0.4, 4.8, 8.2, False),
        ("TK-05B", "mbbr", 0.4, 0.4, 10.8, 2.7, False),
        ("TK-05C", "mbbr", 0.4, 3.1, 10.8, 2.7, False),
        ("TK-05E", "mbbr", 0.4, 5.8, 10.8, 2.8, False),
        ("TK-06", "clarifier", 3.7, 8.6, 5.6, 7.2, True),
        ("TK-09", "sludge", 9.3, 8.6, 1.9, 7.2, False),
        ("TK-07", "clean", 0.4, 8.6, 3.3, 3.4, False),
        ("TK-08", "clean", 0.4, 12.0, 3.3, 3.8, False),
        ("TK-10", "sludge", 16.0, 8.6, 8.4, 7.2, True),
    ]

    wt = 0.28
    add_box("WallBack", 0, by(0.4), -D * 0.5, L, wt, D, mat_concrete)
    add_box("WallLeft", bx(0.4), 0, -D * 0.5, wt, B, D, mat_concrete)
    add_box("WallRight", bx(33.8), 0, -D * 0.5, wt, B, D, mat_concrete)
    add_box("WallFrontCurb", 0, by(15.8), -D + 0.35, L, wt, 0.70, mat_concrete)
    add_box("WallFrontGlass", 0, by(15.8), -D * 0.42, L - 0.4, 0.08, D - 0.75, mat_glass_cut, bevel=0)

    for code, zone, x, y, w, h, has_hopper in tanks:
        tx, ty = bx(x + w * 0.5), by(y + h * 0.5)
        if y > 0.5:
            add_box(f"{code}_WN", tx, by(y), -D * 0.5, w, wt, D, mat_concrete)
        if x > 0.5:
            add_box(f"{code}_WW", bx(x), ty, -D * 0.5, wt, h, D, mat_concrete)

        if has_hopper:
            bpy.ops.mesh.primitive_cone_add(
                vertices=4,
                radius1=min(w, h) * 0.62,
                radius2=min(w, h) * 0.14,
                depth=D * 0.36,
                location=(tx, ty, -D + D * 0.18 + 0.04),
                rotation=(math.pi, 0, math.pi * 0.25),
            )
            hp = bpy.context.active_object
            hp.name = f"{code}_Hopper"
            hp.data.materials.append(mat_concrete_dark)
            if zone == "clarifier":
                add_cyl(f"{code}_Well", (tx, ty, -D * 0.36), 0.58, D * 0.48, mat_steel)

        wh = D - 0.48
        add_box(f"{code}_Water", tx, ty, -D + wh * 0.5 + 0.05, w - 0.36, h - 0.36, wh, water_mats[zone], bevel=0)

    add_box("EQ_Baffle1", bx(19.4), by(3.1), -D * 0.5, 6.8, 0.22, D - 0.1, mat_concrete)
    add_box("EQ_Baffle2", bx(21.0), by(5.8), -D * 0.5, 6.8, 0.22, D - 0.1, mat_concrete)

    # Top Concrete Equipment Deck & Mechanical Equipment
    add_box("TopDeck", bx(8.2), by(4.2), 0.14, 15.8, 7.8, 0.28, mat_concrete)
    for i in range(3):
        add_cyl(f"Blower_{i+1}", (bx(5.0 + i * 2.0), by(3.6), 0.85), 0.48, 1.25, mat_blower, rot=(0, math.pi * 0.5, 0))
    add_cyl("OdorScrubber", (bx(26.8), by(1.8), 1.9), 0.90, 3.8, mat_scrubber, verts=32)
    add_pipe("OdorDuct", [(bx(20.0), by(2.2), 0.4), (bx(20.0), by(1.8), 1.6), (bx(26.2), by(1.8), 1.6)], 0.16, mat_scrubber)
    add_pipe("AirHeader", [(bx(5.0), by(3.6), 1.55), (bx(13.6), by(3.6), 1.55), (bx(20.2), by(3.6), 1.55)], 0.15, mat_steel)
    for idx, dx in enumerate([5.5, 13.6, 20.2]):
        add_pipe(f"AirDrop_{idx}", [(bx(dx), by(3.6), 1.55), (bx(dx), by(3.6), -D + 0.4)], 0.09, mat_steel)
    add_pipe(
        "RASPipe",
        [(bx(6.5), by(12.2), -D + 0.35), (bx(10.2), by(12.2), -D + 0.35), (bx(10.2), by(12.2), -0.45), (bx(13.6), by(12.2), -0.45), (bx(13.6), by(12.2), -2.5)],
        0.16,
        mat_ras,
    )

    # 5. Architectural Coastal Resort Control Pavilion (ghosted/translucent in resort_xray mode!)
    hx, hy = bx(8.2), by(4.2)
    add_box("PavilionWalls", hx, hy, 1.85, 15.2, 7.2, 3.1, mat_stucco, bevel=0.05)
    # Recessed Resort Windows along front facade
    for wx_off in [-4.8, -1.6, 1.6, 4.8]:
        add_box(f"Win_{wx_off}", hx + wx_off, hy - 3.62, 2.0, 2.0, 0.10, 1.45, mat_window, bevel=0.02)
    # Hip/Pitched Terracotta Resort Roof
    bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=12.4, radius2=4.2, depth=1.65, location=(hx, hy, 4.22), rotation=(0, 0, math.pi * 0.25))
    roof = bpy.context.active_object
    roof.name = "PavilionRoof"
    roof.scale = (1.0, 0.56, 1.0)
    roof.data.materials.append(mat_terracotta)

    # Subtle Underground Accent Light so highlighted underground tanks glow dramatically in X-Ray mode
    if xray:
        ldata = bpy.data.lights.new("UndergroundAccent", type="AREA")
        ldata.energy = 18000
        ldata.size = 18
        ldata.color = (0.45, 0.85, 1.0)
        lobj = bpy.data.objects.new("UndergroundAccent", ldata)
        bpy.context.collection.objects.link(lobj)
        lobj.location = (0, -18, 12)
        lobj.rotation_euler = (Vector((0, 0, -2.0)) - lobj.location).to_track_quat("-Z", "Y").to_euler()

    # Hero Camera
    cam_data = bpy.data.cameras.new("HeroCam")
    cam_data.lens = 38
    cam_obj = bpy.data.objects.new("HeroCam", cam_data)
    bpy.context.collection.objects.link(cam_obj)
    cam_obj.location = (23.5, -31.0, 17.5)
    cam_obj.rotation_euler = (Vector((-0.5, 0.5, -0.8)) - cam_obj.location).to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = cam_obj

    # Optional 120-frame GPU Reveal Animation (smooth camera sweep + fading grass/stucco to X-ray!)
    if mode == "anim_reveal":
        scene = bpy.context.scene
        scene.frame_start = 1
        scene.frame_end = frames
        for f, loc, alpha_val in [
            (1, (26.0, -33.0, 15.0), 1.0),
            (int(frames * 0.45), (22.0, -29.0, 18.0), 0.35),
            (frames, (14.0, -25.0, 21.0), 0.30),
        ]:
            cam_obj.location = loc
            cam_obj.rotation_euler = (Vector((-0.5, 0.5, -1.2)) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
            cam_obj.keyframe_insert(data_path="location", frame=f)
            cam_obj.keyframe_insert(data_path="rotation_euler", frame=f)
            for m in (mat_grass_outer, mat_stucco, mat_terracotta):
                bsdf = m.node_tree.nodes.get("Principled BSDF")
                if bsdf and "Alpha" in bsdf.inputs:
                    bsdf.inputs["Alpha"].default_value = alpha_val
                    bsdf.inputs["Alpha"].keyframe_insert(data_path="default_value", frame=f)


def configure_render(cfg):
    scene = bpy.context.scene
    scene.render.resolution_x = cfg["res_x"]
    scene.render.resolution_y = cfg["res_y"]
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"

    if cfg["engine"] == "EEVEE":
        # Blender 4.0 uses BLENDER_EEVEE; Blender 4.2+ uses BLENDER_EEVEE_NEXT
        eevee_id = "BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in [i.identifier for i in scene.render.bl_rna.properties["engine"].enum_items] else "BLENDER_EEVEE"
        scene.render.engine = eevee_id
        print(f"[BLENDER] Using real-time GPU engine: {eevee_id}", flush=True)
    else:
        scene.render.engine = "CYCLES"
        scene.cycles.samples = cfg["samples"]
        scene.cycles.use_adaptive_sampling = True
        scene.cycles.adaptive_threshold = 0.02
        scene.cycles.max_bounces = 8
        scene.cycles.transparent_max_bounces = 8

        # Auto-detect Laptop GPU (OPTIX -> CUDA -> HIP -> METAL)
        used_gpu = False
        if cfg["gpu"]:
            prefs = bpy.context.preferences.addons.get("cycles")
            if prefs:
                cprefs = prefs.preferences
                for backend in ("OPTIX", "CUDA", "HIP", "METAL"):
                    try:
                        cprefs.compute_device_type = backend
                        cprefs.get_devices()
                        devs = [d for d in cprefs.devices if d.type == backend]
                        if devs:
                            for d in cprefs.devices:
                                d.use = (d.type == backend)
                            scene.cycles.device = "GPU"
                            used_gpu = True
                            print(f"[BLENDER] GPU ACCELERATION ACTIVE: {backend} ({[d.name for d in devs]})", flush=True)
                            break
                    except Exception:
                        continue
        if not used_gpu:
            scene.cycles.device = "CPU"
            print("[BLENDER] Running Cycles on CPU (pass --gpu on a GPU machine for 50x speedup)", flush=True)

        # Enable OpenImageDenoise when supported by the installed Blender build
        try:
            scene.cycles.use_denoising = True
            scene.cycles.denoiser = "OPENIMAGEDENOISE"
        except Exception:
            scene.cycles.use_denoising = False

    vt_items = [i.identifier for i in scene.view_settings.bl_rna.properties["view_transform"].enum_items]
    scene.view_settings.view_transform = "AgX" if "AgX" in vt_items else "Filmic"


if __name__ == "__main__":
    cfg = parse_args()
    build_scene(mode=cfg["mode"], frames=cfg["frames"])
    configure_render(cfg)
    os.makedirs(os.path.dirname(cfg["out"]) or ".", exist_ok=True)
    bpy.context.scene.render.filepath = cfg["out"]
    if cfg["mode"] == "anim_reveal":
        bpy.ops.render.render(animation=True)
    else:
        bpy.ops.render.render(write_still=True)
    print(f"[BLENDER v2] Complete -> {cfg['out']}", flush=True)

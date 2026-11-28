#!/usr/bin/env python3
"""Procedural Blender Python (bpy) Studio 3D Cutaway Renderer for WaterTech Explained.

Generates a cinematic 1920x1080 Cycles architectural cutaway of the 500 m³/day
underground monolithic MBBR wastewater treatment plant (34.2 m x 16.2 m x 4.5 m)
completely headlessly (no GUI / no laptop required).

Usage:
  blender --background --python scripts/blender_render_plant.py -- --out output/plant_3d_hero.png
"""
import math
import os
import sys

import bpy
from mathutils import Vector


def parse_args():
    argv = sys.argv
    if "--" in argv:
        argv = argv[argv.index("--") + 1 :]
    else:
        argv = []
    out_path = "output/plant_3d_hero.png"
    samples = 40
    res_x, res_y = 1920, 1080
    i = 0
    while i < len(argv):
        if argv[i] == "--out" and i + 1 < len(argv):
            out_path = argv[i + 1]
            i += 2
        elif argv[i] == "--samples" and i + 1 < len(argv):
            samples = int(argv[i + 1])
            i += 2
        elif argv[i] == "--res" and i + 1 < len(argv):
            w, h = argv[i + 1].lower().split("x", 1)
            res_x, res_y = int(w), int(h)
            i += 2
        else:
            i += 1
    return os.path.abspath(out_path), samples, res_x, res_y


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_pbr_mat(name, base_color, roughness=0.5, metallic=0.0, alpha=1.0, emission=None, emission_strength=0.0, transmission=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "Alpha" in bsdf.inputs:
        bsdf.inputs["Alpha"].default_value = alpha
    if transmission > 0 and "Transmission Weight" in bsdf.inputs:
        bsdf.inputs["Transmission Weight"].default_value = transmission
    elif transmission > 0 and "Transmission" in bsdf.inputs:
        bsdf.inputs["Transmission"].default_value = transmission
    if emission and emission_strength > 0:
        if "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
            bsdf.inputs["Emission Strength"].default_value = emission_strength
        elif "Emission" in bsdf.inputs:
            bsdf.inputs["Emission"].default_value = (*emission, 1.0)
            bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def add_box(name, x, y, z, sx, sy, sz, mat):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(x, y, z))
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = (sx, sy, sz)
    obj.data.materials.append(mat)
    # Subtle bevel for crisp studio highlights on concrete & metal edges
    bev = obj.modifiers.new(name="Bevel", type="BEVEL")
    bev.width = 0.04
    bev.segments = 2
    return obj


def add_cylinder(name, loc, radius, depth, mat, rot=(0, 0, 0), verts=28):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=radius, depth=depth, location=loc, rotation=rot)
    obj = bpy.context.active_object
    obj.name = name
    obj.data.materials.append(mat)
    return obj


def add_hopper(name, x, y, z_bot, w, h, cone_h, mat):
    """Add a 30-degree sloped inverted rectangular pyramid hopper cone."""
    bpy.ops.mesh.primitive_cone_add(
        vertices=4,
        radius1=min(w, h) * 0.64,
        radius2=min(w, h) * 0.14,
        depth=cone_h,
        location=(x, y, z_bot + cone_h * 0.5),
        rotation=(math.pi, 0, math.pi * 0.25),
    )
    obj = bpy.context.active_object
    obj.name = name
    obj.data.materials.append(mat)
    return obj


def add_pipe(name, points, radius, mat):
    curve_data = bpy.data.curves.new(name=f"{name}_curve", type="CURVE")
    curve_data.dimensions = "3D"
    curve_data.bevel_depth = radius
    curve_data.bevel_resolution = 6
    spline = curve_data.splines.new("POLY")
    spline.points.add(len(points) - 1)
    for i, pt in enumerate(points):
        spline.points[i].co = (pt[0], pt[1], pt[2], 1.0)
    obj = bpy.data.objects.new(name, curve_data)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    return obj


def build_plant_scene():
    clear_scene()

    L, B, D = 34.2, 16.2, 4.5
    cx0, cy0 = L * 0.5, B * 0.5
    # Coordinate mapping: blueprint x -> Blender X, blueprint y -> Blender -Y (so front row y=16.2 faces camera!)
    bx = lambda x: x - cx0
    by = lambda y: cy0 - y

    # Studio Materials
    mat_floor = make_pbr_mat("StudioFloor", (0.015, 0.032, 0.055), roughness=0.42, metallic=0.1)
    mat_concrete = make_pbr_mat("Concrete", (0.36, 0.42, 0.48), roughness=0.72, metallic=0.04)
    mat_concrete_dark = make_pbr_mat("ConcreteDark", (0.18, 0.24, 0.30), roughness=0.78)
    mat_glass_cut = make_pbr_mat("GlassCutaway", (0.55, 0.82, 0.98), roughness=0.08, alpha=0.22, transmission=0.82)
    mat_house = make_pbr_mat("ControlHouse", (0.76, 0.80, 0.84), roughness=0.55)
    mat_roof = make_pbr_mat("HouseRoof", (0.12, 0.28, 0.44), roughness=0.38, metallic=0.25)
    mat_steel = make_pbr_mat("AirPipeSteel", (0.18, 0.68, 0.94), roughness=0.24, metallic=0.72)
    mat_ras = make_pbr_mat("RASPipe", (0.92, 0.72, 0.08), roughness=0.32, metallic=0.45)
    mat_blower = make_pbr_mat("BlowerBlue", (0.06, 0.45, 0.85), roughness=0.28, metallic=0.65)
    mat_scrubber = make_pbr_mat("OdorScrubber", (0.07, 0.64, 0.46), roughness=0.32, metallic=0.35)
    mat_carrier = make_pbr_mat("MBBRCarrier", (0.70, 0.98, 0.88), roughness=0.3, emission=(0.15, 0.92, 0.65), emission_strength=0.4)

    water_mats = {
        "anaerobic": make_pbr_mat("WaterAnaerobic", (0.42, 0.22, 0.07), roughness=0.14, alpha=0.82, transmission=0.25),
        "grease": make_pbr_mat("WaterGrease", (0.68, 0.38, 0.06), roughness=0.16, alpha=0.80, transmission=0.30),
        "eq": make_pbr_mat("WaterEQ", (0.72, 0.44, 0.09), roughness=0.12, alpha=0.75, transmission=0.38),
        "anoxic": make_pbr_mat("WaterAnoxic", (0.04, 0.46, 0.56), roughness=0.10, alpha=0.72, transmission=0.50),
        "mbbr": make_pbr_mat("WaterMBBR", (0.05, 0.68, 0.48), roughness=0.08, alpha=0.68, emission=(0.04, 0.52, 0.38), emission_strength=0.22, transmission=0.55),
        "clarifier": make_pbr_mat("WaterClarifier", (0.08, 0.64, 0.92), roughness=0.06, alpha=0.62, emission=(0.06, 0.48, 0.78), emission_strength=0.20, transmission=0.68),
        "clean": make_pbr_mat("WaterClean", (0.14, 0.78, 0.98), roughness=0.05, alpha=0.58, emission=(0.10, 0.65, 0.95), emission_strength=0.30, transmission=0.75),
        "sludge": make_pbr_mat("WaterSludge", (0.30, 0.16, 0.05), roughness=0.28, alpha=0.90),
    }

    # Studio Cyclorama Floor
    bpy.ops.mesh.primitive_plane_add(size=180, location=(0, 0, -D - 0.46))
    floor = bpy.context.active_object
    floor.data.materials.append(mat_floor)

    # Concrete Base Slab (-4.70 to -5.15)
    add_box("BaseSlab", 0, 0, -D - 0.22, L + 1.0, B + 1.0, 0.45, mat_concrete_dark)

    # Compartments (anonymized 500 m3/day monolithic layout)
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
    # Outer Back, Left, Right Concrete Walls (Full height 4.5m)
    add_box("WallBack", 0, by(0.4), -D * 0.5, L, wt, D, mat_concrete)
    add_box("WallLeft", bx(0.4), 0, -D * 0.5, wt, B, D, mat_concrete)
    add_box("WallRight", bx(33.8), 0, -D * 0.5, wt, B, D, mat_concrete)
    # Front Cutaway Wall: low concrete curb + crystal-clear architectural cutaway glass so hoppers & depths shine!
    add_box("WallFrontCurb", 0, by(15.8), -D + 0.35, L, wt, 0.70, mat_concrete)
    add_box("WallFrontGlass", 0, by(15.8), -D * 0.42, L - 0.4, 0.08, D - 0.75, mat_glass_cut)

    # Interior partition walls & translucent water blocks
    for code, zone, x, y, w, h, has_hopper in tanks:
        tx = bx(x + w * 0.5)
        ty = by(y + h * 0.5)

        # Internal partition walls (skip outer front edge to preserve cutaway view!)
        if y > 0.5:
            add_box(f"{code}_WN", tx, by(y), -D * 0.5, w, wt, D, mat_concrete)
        if x > 0.5:
            add_box(f"{code}_WW", bx(x), ty, -D * 0.5, wt, h, D, mat_concrete)

        # 30° Sloped Concrete Hopper Cone inside Clarifier & Sludge Tank
        if has_hopper:
            add_hopper(f"{code}_Hopper", tx, ty, -D + 0.04, w * 0.92, h * 0.92, D * 0.36, mat_concrete_dark)
            if zone == "clarifier":
                add_cylinder(f"{code}_StillingWell", (tx, ty, -D * 0.36), 0.58, D * 0.48, mat_steel)

        # Translucent glowing water volume
        water_h = D - 0.50
        add_box(f"{code}_Water", tx, ty, -D + water_h * 0.5 + 0.05, w - 0.36, h - 0.36, water_h, water_mats[zone])

        # Scatter MBBR biofilm carriers visibly inside MBBR compartments
        if zone == "mbbr":
            cols = max(3, int(w / 1.4))
            rows = max(2, int(h / 1.4))
            for ci in range(cols):
                for ri in range(rows):
                    px = bx(x + 0.65 + (ci + 0.5) * ((w - 1.3) / cols))
                    py = by(y + 0.65 + (ri + 0.5) * ((h - 1.3) / rows))
                    pz = -0.85 - ((ci * 3 + ri * 5) % 4) * 0.65
                    add_cylinder(f"{code}_car_{ci}_{ri}", (px, py, pz), 0.22, 0.16, mat_carrier, rot=(0.6, 0.4, ci), verts=12)

    # EQ Serpentine Baffles
    add_box("EQ_Baffle1", bx(19.4), by(3.1), -D * 0.5, 6.8, 0.22, D - 0.1, mat_concrete)
    add_box("EQ_Baffle2", bx(21.0), by(5.8), -D * 0.5, 6.8, 0.22, D - 0.1, mat_concrete)

    # Top Concrete Equipment Deck (over left/back zone where control house sits)
    add_box("TopDeck", bx(8.2), by(4.2), 0.14, 15.8, 7.8, 0.28, mat_concrete)

    # 3x 10 HP Air Blowers on top deck
    for i in range(3):
        add_cylinder(f"Blower_{i+1}", (bx(5.0 + i * 2.0), by(3.6), 0.85), 0.48, 1.25, mat_blower, rot=(0, math.pi * 0.5, 0))

    # 2-Stage Zero-Odor Scrubber Tower next to Grease/EQ
    add_cylinder("OdorScrubber", (bx(26.8), by(1.8), 1.9), 0.90, 3.8, mat_scrubber, verts=32)
    add_pipe("OdorDuct", [(bx(20.0), by(2.2), 0.4), (bx(20.0), by(1.8), 1.6), (bx(26.2), by(1.8), 1.6)], 0.16, mat_scrubber)

    # D114 Overhead Stainless Air Header + Drop Pipes into MBBR & EQ
    add_pipe("AirHeader", [(bx(5.0), by(3.6), 1.55), (bx(13.6), by(3.6), 1.55), (bx(20.2), by(3.6), 1.55)], 0.15, mat_steel)
    for idx, dx in enumerate([5.5, 13.6, 20.2]):
        add_pipe(f"AirDrop_{idx}", [(bx(dx), by(3.6), 1.55), (bx(dx), by(3.6), -D + 0.4)], 0.09, mat_steel)

    # RAS Yellow Sludge Return Pipe (Clarifier Cone -> Sludge Pit -> Anoxic)
    add_pipe(
        "RASPipeLine",
        [
            (bx(6.5), by(12.2), -D + 0.35),
            (bx(10.2), by(12.2), -D + 0.35),
            (bx(10.2), by(12.2), -0.45),
            (bx(13.6), by(12.2), -0.45),
            (bx(13.6), by(12.2), -2.5),
        ],
        0.16,
        mat_ras,
    )

    # Lifted Control House Floating Cleanly Above Deck (Architectural Exploded Cutaway!)
    lift_z = 5.4
    hx, hy = bx(8.2), by(4.2)
    add_box("ControlHouseBody", hx, hy, lift_z + 1.5, 15.2, 7.2, 3.0, mat_house)
    add_box("ControlHouseRoof", hx, hy, lift_z + 3.25, 16.0, 8.0, 0.45, mat_roof)

    # Studio 3-Point Lighting
    def add_area_light(name, loc, target, energy, size, color=(1, 1, 1)):
        ldata = bpy.data.lights.new(name=name, type="AREA")
        ldata.energy = energy
        ldata.size = size
        ldata.color = color
        lobj = bpy.data.objects.new(name, ldata)
        bpy.context.collection.objects.link(lobj)
        lobj.location = loc
        direction = Vector(target) - Vector(loc)
        lobj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        return lobj

    add_area_light("KeyLight", (24, -26, 28), (0, 0, -1), energy=22000, size=14, color=(1.0, 0.96, 0.90))
    add_area_light("FillLight", (-26, -18, 18), (0, 0, -1), energy=9500, size=16, color=(0.72, 0.88, 1.0))
    add_area_light("RimLight", (-14, 28, 22), (0, 0, -1), energy=14000, size=14, color=(0.30, 0.78, 1.0))

    # Dark Studio World Background
    world = bpy.data.worlds.new("WaterTechStudioWorld")
    bpy.context.scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = (0.012, 0.025, 0.044, 1.0)
        bg.inputs["Strength"].default_value = 0.7

    # Hero Architectural Isometric-Perspective Camera
    cam_data = bpy.data.cameras.new("HeroCam")
    cam_data.lens = 42
    cam_obj = bpy.data.objects.new("HeroCam", cam_data)
    bpy.context.collection.objects.link(cam_obj)
    cam_obj.location = (22.0, -29.5, 22.5)
    aim = Vector((-0.5, 0.5, -0.4)) - cam_obj.location
    cam_obj.rotation_euler = aim.to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = cam_obj


def render_still(out_path, samples, res_x, res_y):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.025
    scene.cycles.use_denoising = False
    scene.cycles.max_bounces = 6
    scene.cycles.diffuse_bounces = 3
    scene.cycles.glossy_bounces = 3
    scene.cycles.transmission_bounces = 4
    scene.cycles.transparent_max_bounces = 6

    scene.render.resolution_x = res_x
    scene.render.resolution_y = res_y
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.view_settings.view_transform = "AgX" if "AgX" in [i.identifier for i in scene.view_settings.bl_rna.properties["view_transform"].enum_items] else "Filmic"

    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    scene.render.filepath = out_path
    bpy.ops.render.render(write_still=True)
    print(f"[BLENDER] Rendered studio 3D cutaway -> {out_path}", flush=True)


if __name__ == "__main__":
    out_path, samples, res_x, res_y = parse_args()
    build_plant_scene()
    render_still(out_path, samples, res_x, res_y)

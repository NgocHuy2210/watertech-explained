#!/usr/bin/env python3
"""Photorealistic Blender Python (bpy) v4 — Studio Ceiling Coastal Resort -> Underground WWTP Cutaway.

Jared Owen / Animagraffs-caliber architectural & environmental engineering cutaway:
- Compatible with BOTH Blender 4.x and Blender 5.x (Sky, AgX Look, Compositor, use_nodes).
- Auto-detects Laptop GPU (OPTIX -> CUDA -> HIP -> METAL) with OpenImageDenoise & CPU fallback.
- Uses free CC0 Poly Haven HDRI + 6 PBR texture sets (grass, concrete, soil, cobblestone,
  clay roof tiles, tree bark) from assets/cc0/ (run `python scripts/fetch_cc0_assets.py` once)
  with graceful procedural fallback when offline.
- v4 Studio Ceiling upgrades:
    * ~3,200 VRAM-instanced 3D curved grass tufts across resort lawn (zero flat green slab!)
    * Realistic bmesh coastal palms (PBR bark ringed trunks, translucent backlit pinnate fronds,
      coconuts) + tropical rosette/agave resort plants + warm 2900K pathway bollard lights
    * True architectural control pavilion: reinforced concrete corner columns, ring beams,
      door/window frames, entry steps, solid PBR terracotta roof on back half seamlessly
      transitioning into Fresnel X-ray ghost on front half (100% solid in --mode surface!)
    * Interior mechanical detail: 3x 10HP Roots blowers, red gate valve handwheels, pressure
      gauges, D114 flanged stainless header, glowing SCADA HMI cabinet & pilot LEDs
    * Underground monolithic plant detail: PBR wet-line concrete, galvanized grating walkways,
      yellow safety handrails, stainless access ladders, submerged mixers/pumps, fine-bubble
      diffuser grids, rising bubble plumes, frothy aeration surface boil rings, floating K1
      MBBR media, targeted underwater exhibition glow inside clarifier/anoxic/clean tanks,
      detailed 2-stage FRP odor scrubber with sight-glass packing & recirculation loop
    * Cinema-grade Depth of Field + Blender Compositor Bloom/Fog Glow.

Modes (matched identical HeroCam so surface -> resort_xray cross-fades seamlessly!):
  --mode resort_xray  (default: coastal resort cutaway revealing underground monolithic plant)
  --mode surface      (luxury coastal resort lawn & pavilion concealing the underground plant)
  --mode anim_reveal  (120-frame GPU animation sweeping around the X-ray cutaway)

Usage:
  blender --background --python scripts/blender_render_plant.py -- --gpu --mode resort_xray --samples 160 --res 1920x1080 --out output/resort_xray_gpu_v4.png
  blender --background --python scripts/blender_render_plant.py -- --gpu --mode surface --samples 128 --res 1920x1080 --out output/surface_gpu_v4.png
"""
import json
import math
import os
import random
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
CC0_ROOT = os.path.join(REPO_ROOT, "assets", "cc0")


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    cfg = {
        "out": "output/resort_xray_v4.png",
        "mode": "resort_xray",
        "samples": 144,
        "res_x": 1920,
        "res_y": 1080,
        "gpu": False,
        "engine": "CYCLES",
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


def load_cc0_manifest():
    mpath = os.path.join(CC0_ROOT, "manifest.json")
    if os.path.exists(mpath):
        try:
            with open(mpath, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return {}
    return {}


def cc0_path(rel_path):
    if not rel_path:
        return None
    full = os.path.join(CC0_ROOT, rel_path.replace("/", os.sep))
    return full if os.path.exists(full) else None


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def ensure_nodes(datablock):
    if not getattr(datablock, "node_tree", None):
        datablock.use_nodes = True
    return datablock.node_tree


def set_bsdf_input(bsdf, names, val):
    for n in names:
        if n in bsdf.inputs:
            bsdf.inputs[n].default_value = val
            return


def load_img_node(nodes, path, non_color=False, box_blend=0.25):
    tex = nodes.new("ShaderNodeTexImage")
    img = bpy.data.images.load(path, check_existing=True)
    if non_color:
        try:
            img.colorspace_settings.name = "Non-Color"
        except Exception:
            pass
    tex.image = img
    tex.projection = "BOX"
    tex.projection_blend = box_blend
    return tex


def mix_color_node(nodes, links, blend_type, fac, col_a, col_b):
    mix = nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    mix.blend_type = blend_type
    if isinstance(fac, (int, float)):
        mix.inputs[0].default_value = fac
    else:
        links.new(fac, mix.inputs[0])
    if isinstance(col_a, tuple):
        mix.inputs[6].default_value = col_a
    else:
        links.new(col_a, mix.inputs[6])
    if isinstance(col_b, tuple):
        mix.inputs[7].default_value = col_b
    else:
        links.new(col_b, mix.inputs[7])
    return mix.outputs[2]


def make_pbr_material(
    name,
    maps=None,
    fallback_a=(0.40, 0.42, 0.44),
    fallback_b=(0.25, 0.27, 0.29),
    tint=(1.0, 1.0, 1.0),
    scale=0.35,
    roughness=0.72,
    normal_str=0.65,
    wet_line_z=None,
    stratified_soil=False,
):
    """World-space box-projected PBR material (zero stretching on non-uniform boxes!)."""
    mat = bpy.data.materials.new(name)
    nt = ensure_nodes(mat)
    nodes, links = nt.nodes, nt.links
    bsdf = nodes.get("Principled BSDF")

    geom_tc = nodes.new("ShaderNodeNewGeometry")
    mapping = nodes.new("ShaderNodeMapping")
    mapping.inputs["Scale"].default_value = (scale, scale, scale)
    links.new(geom_tc.outputs["Position"], mapping.inputs["Vector"])

    diff_path = cc0_path((maps or {}).get("diffuse"))
    norm_path = cc0_path((maps or {}).get("normal"))
    rough_path = cc0_path((maps or {}).get("roughness"))

    if diff_path:
        diff_tex = load_img_node(nodes, diff_path, non_color=False)
        links.new(mapping.outputs["Vector"], diff_tex.inputs["Vector"])
        base_col = diff_tex.outputs["Color"]
        if tint != (1.0, 1.0, 1.0):
            base_col = mix_color_node(nodes, links, "MULTIPLY", 1.0, base_col, (*tint, 1.0))
        macro = nodes.new("ShaderNodeTexNoise")
        macro.inputs["Scale"].default_value = 0.14
        macro.inputs["Detail"].default_value = 4.0
        links.new(geom_tc.outputs["Position"], macro.inputs["Vector"])
        mramp = nodes.new("ShaderNodeValToRGB")
        mramp.color_ramp.elements[0].position = 0.22
        mramp.color_ramp.elements[0].color = (0.76, 0.78, 0.76, 1.0)
        mramp.color_ramp.elements[1].position = 0.78
        mramp.color_ramp.elements[1].color = (1.12, 1.12, 1.10, 1.0)
        links.new(macro.outputs["Fac"], mramp.inputs["Fac"])
        base_col = mix_color_node(nodes, links, "MULTIPLY", 0.58, base_col, mramp.outputs["Color"])
    else:
        noise = nodes.new("ShaderNodeTexNoise")
        noise.inputs["Scale"].default_value = 3.5
        noise.inputs["Detail"].default_value = 8.0
        noise.inputs["Roughness"].default_value = 0.62
        links.new(geom_tc.outputs["Position"], noise.inputs["Vector"])
        ramp = nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].position = 0.25
        ramp.color_ramp.elements[0].color = (*fallback_b, 1.0)
        ramp.color_ramp.elements[1].position = 0.78
        ramp.color_ramp.elements[1].color = (*fallback_a, 1.0)
        links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
        base_col = ramp.outputs["Color"]

    if stratified_soil:
        sep = nodes.new("ShaderNodeSeparateXYZ")
        links.new(geom_tc.outputs["Position"], sep.inputs["Vector"])
        mr = nodes.new("ShaderNodeMapRange")
        mr.inputs["From Min"].default_value = -5.0
        mr.inputs["From Max"].default_value = 0.0
        links.new(sep.outputs["Z"], mr.inputs["Value"])
        sramp = nodes.new("ShaderNodeValToRGB")
        sramp.color_ramp.elements[0].position = 0.0
        sramp.color_ramp.elements[0].color = (0.14, 0.13, 0.12, 1.0)
        sramp.color_ramp.elements[1].position = 0.96
        sramp.color_ramp.elements[1].color = (0.10, 0.07, 0.04, 1.0)
        em = sramp.color_ramp.elements.new(0.42)
        em.color = (0.34, 0.24, 0.15, 1.0)
        links.new(mr.outputs["Result"], sramp.inputs["Fac"])
        base_col = mix_color_node(nodes, links, "MULTIPLY", 0.74, base_col, sramp.outputs["Color"])

    rough_out = None
    if rough_path:
        rtex = load_img_node(nodes, rough_path, non_color=True)
        links.new(mapping.outputs["Vector"], rtex.inputs["Vector"])
        rmap = nodes.new("ShaderNodeMapRange")
        rmap.inputs["To Min"].default_value = max(0.22, roughness - 0.18)
        rmap.inputs["To Max"].default_value = min(0.98, roughness + 0.14)
        links.new(rtex.outputs["Color"], rmap.inputs["Value"])
        rough_out = rmap.outputs["Result"]
    else:
        set_bsdf_input(bsdf, ["Roughness"], roughness)

    if wet_line_z is not None:
        sep = nodes.new("ShaderNodeSeparateXYZ")
        links.new(geom_tc.outputs["Position"], sep.inputs["Vector"])
        wmr = nodes.new("ShaderNodeMapRange")
        wmr.inputs["From Min"].default_value = wet_line_z - 0.55
        wmr.inputs["From Max"].default_value = wet_line_z + 0.15
        wmr.inputs["To Min"].default_value = 0.0
        wmr.inputs["To Max"].default_value = 1.0
        links.new(sep.outputs["Z"], wmr.inputs["Value"])
        wet_col = mix_color_node(nodes, links, "MULTIPLY", 1.0, base_col, (0.44, 0.48, 0.50, 1.0))
        base_col = mix_color_node(nodes, links, "MIX", wmr.outputs["Result"], wet_col, base_col)
        rmix = nodes.new("ShaderNodeMix")
        rmix.data_type = "FLOAT"
        links.new(wmr.outputs["Result"], rmix.inputs[0])
        rmix.inputs[2].default_value = 0.26
        if rough_out is not None:
            links.new(rough_out, rmix.inputs[3])
        else:
            rmix.inputs[3].default_value = roughness
        rough_out = rmix.outputs[0]

    links.new(base_col, bsdf.inputs["Base Color"])
    if rough_out is not None:
        links.new(rough_out, bsdf.inputs["Roughness"])

    if norm_path:
        ntex = load_img_node(nodes, norm_path, non_color=True)
        links.new(mapping.outputs["Vector"], ntex.inputs["Vector"])
        nmap = nodes.new("ShaderNodeNormalMap")
        nmap.inputs["Strength"].default_value = normal_str
        links.new(ntex.outputs["Color"], nmap.inputs["Color"])
        links.new(nmap.outputs["Normal"], bsdf.inputs["Normal"])
    else:
        bnoise = nodes.new("ShaderNodeTexNoise")
        bnoise.inputs["Scale"].default_value = 6.0
        bnoise.inputs["Detail"].default_value = 6.0
        bump = nodes.new("ShaderNodeBump")
        bump.inputs["Strength"].default_value = 0.16
        bump.inputs["Distance"].default_value = 0.03
        links.new(geom_tc.outputs["Position"], bnoise.inputs["Vector"])
        links.new(bnoise.outputs["Fac"], bump.inputs["Height"])
        links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    return mat


def make_fresnel_ghost_mat(name, tint=(0.90, 0.84, 0.72), rim_color=(0.55, 0.85, 1.0), base_opacity=0.06, rim_opacity=0.40):
    """Architectural Fresnel X-Ray ghost: crystal clear head-on, crisp blueprint highlight on edges."""
    mat = bpy.data.materials.new(name)
    nt = ensure_nodes(mat)
    nodes, links = nt.nodes, nt.links
    nodes.clear()

    out = nodes.new("ShaderNodeOutputMaterial")
    transp = nodes.new("ShaderNodeBsdfTransparent")
    bsdf = nodes.new("ShaderNodeBsdfPrincipled")
    set_bsdf_input(bsdf, ["Base Color"], (*tint, 1.0))
    set_bsdf_input(bsdf, ["Roughness"], 0.16)
    set_bsdf_input(bsdf, ["Emission Color", "Emission"], (*rim_color, 1.0))
    set_bsdf_input(bsdf, ["Emission Strength"], 0.30)

    lw = nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.32
    mr = nodes.new("ShaderNodeMapRange")
    mr.inputs["To Min"].default_value = base_opacity
    mr.inputs["To Max"].default_value = rim_opacity

    mix = nodes.new("ShaderNodeMixShader")
    links.new(lw.outputs["Facing"], mr.inputs["Value"])
    links.new(mr.outputs["Result"], mix.inputs["Fac"])
    links.new(transp.outputs["BSDF"], mix.inputs[1])
    links.new(bsdf.outputs["BSDF"], mix.inputs[2])
    links.new(mix.outputs["Shader"], out.inputs["Surface"])
    return mat


def make_foliage_mat(name, col_a=(0.06, 0.22, 0.04), col_b=(0.14, 0.34, 0.07), roughness=0.48, subsurf=0.25):
    """Organic sunlit tropical foliage shader with macro variation & warm backlit translucency."""
    mat = bpy.data.materials.new(name)
    nt = ensure_nodes(mat)
    nodes, links = nt.nodes, nt.links
    bsdf = nodes.get("Principled BSDF")

    geom = nodes.new("ShaderNodeNewGeometry")
    noise = nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 0.65
    noise.inputs["Detail"].default_value = 5.0
    ramp = nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.25
    ramp.color_ramp.elements[0].color = (*col_a, 1.0)
    ramp.color_ramp.elements[1].position = 0.78
    ramp.color_ramp.elements[1].color = (*col_b, 1.0)
    links.new(geom.outputs["Position"], noise.inputs["Vector"])
    links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
    links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])

    set_bsdf_input(bsdf, ["Roughness"], roughness)
    set_bsdf_input(bsdf, ["Coat Weight", "Clearcoat"], 0.16)
    set_bsdf_input(bsdf, ["Subsurface Weight", "Subsurface"], subsurf)
    set_bsdf_input(bsdf, ["Subsurface Scale"], 0.04)
    return mat


def make_water_mat(name, surface_col, volume_col, density=0.45, roughness=0.04, transmission=0.84, ripple=0.10, murky_mottle=False, em_str=0.0):
    """Multi-octave rippled water with volumetric depth absorption & optional organic scum mottle."""
    mat = bpy.data.materials.new(name)
    nt = ensure_nodes(mat)
    nodes, links = nt.nodes, nt.links
    bsdf = nodes.get("Principled BSDF")
    out = nodes.get("Material Output")

    geom = nodes.new("ShaderNodeNewGeometry")
    noise1 = nodes.new("ShaderNodeTexNoise")
    noise1.inputs["Scale"].default_value = 2.6
    noise1.inputs["Detail"].default_value = 6.0
    noise1.inputs["Roughness"].default_value = 0.58
    noise2 = nodes.new("ShaderNodeTexNoise")
    noise2.inputs["Scale"].default_value = 11.0
    noise2.inputs["Detail"].default_value = 4.0
    links.new(geom.outputs["Position"], noise1.inputs["Vector"])
    links.new(geom.outputs["Position"], noise2.inputs["Vector"])

    # Combine broad ripples + fine micro-capillary ripples
    bmix = nodes.new("ShaderNodeMix")
    bmix.data_type = "FLOAT"
    bmix.inputs[0].default_value = 0.35
    links.new(noise1.outputs["Fac"], bmix.inputs[2])
    links.new(noise2.outputs["Fac"], bmix.inputs[3])

    bump = nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = ripple
    bump.inputs["Distance"].default_value = 0.025
    links.new(bmix.outputs[0], bump.inputs["Height"])
    links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    if murky_mottle:
        # Subtle dark organic variation on anaerobic/sludge/EQ water surface (no flat brown slab!)
        mramp = nodes.new("ShaderNodeValToRGB")
        mramp.color_ramp.elements[0].position = 0.28
        mramp.color_ramp.elements[0].color = (surface_col[0] * 0.65, surface_col[1] * 0.62, surface_col[2] * 0.58, 1.0)
        mramp.color_ramp.elements[1].position = 0.74
        mramp.color_ramp.elements[1].color = (min(1.0, surface_col[0] * 1.25), min(1.0, surface_col[1] * 1.18), min(1.0, surface_col[2] * 1.10), 1.0)
        links.new(noise1.outputs["Fac"], mramp.inputs["Fac"])
        links.new(mramp.outputs["Color"], bsdf.inputs["Base Color"])
    else:
        set_bsdf_input(bsdf, ["Base Color"], (*surface_col, 1.0))

    set_bsdf_input(bsdf, ["Roughness"], roughness)
    set_bsdf_input(bsdf, ["IOR"], 1.333)
    set_bsdf_input(bsdf, ["Transmission Weight", "Transmission"], transmission)
    set_bsdf_input(bsdf, ["Alpha"], 0.94 if transmission > 0.45 else 0.98)
    if em_str > 0:
        set_bsdf_input(bsdf, ["Emission Color", "Emission"], (*surface_col, 1.0))
        set_bsdf_input(bsdf, ["Emission Strength"], em_str)

    vol = nodes.new("ShaderNodeVolumeAbsorption")
    vol.inputs["Color"].default_value = (*volume_col, 1.0)
    vol.inputs["Density"].default_value = density
    links.new(vol.outputs["Volume"], out.inputs["Volume"])
    return mat


def make_simple_pbr(name, color, roughness=0.42, metallic=0.0, alpha=1.0, emission=None, em_str=0.0, transmission=0.0, coat=0.0):
    mat = bpy.data.materials.new(name)
    nt = ensure_nodes(mat)
    bsdf = nt.nodes.get("Principled BSDF")
    set_bsdf_input(bsdf, ["Base Color"], (*color, 1.0))
    set_bsdf_input(bsdf, ["Roughness"], roughness)
    set_bsdf_input(bsdf, ["Metallic"], metallic)
    set_bsdf_input(bsdf, ["Alpha"], alpha)
    if coat > 0:
        set_bsdf_input(bsdf, ["Coat Weight", "Clearcoat"], coat)
    if transmission > 0:
        set_bsdf_input(bsdf, ["Transmission Weight", "Transmission"], transmission)
    if emission and em_str > 0:
        set_bsdf_input(bsdf, ["Emission Color", "Emission"], (*emission, 1.0))
        set_bsdf_input(bsdf, ["Emission Strength"], em_str)
    return mat


def add_box(name, x, y, z, sx, sy, sz, mat, bevel=0.03, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(x, y, z), rotation=rot)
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


def add_pipe(name, pts, r, mat, flange_mat=None):
    cd = bpy.data.curves.new(f"{name}_c", "CURVE")
    cd.dimensions = "3D"
    cd.bevel_depth = r
    cd.bevel_resolution = 8
    sp = cd.splines.new("POLY")
    sp.points.add(len(pts) - 1)
    for idx, pt in enumerate(pts):
        sp.points[idx].co = (*pt, 1.0)
    obj = bpy.data.objects.new(name, cd)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    if flange_mat and len(pts) >= 2:
        for i in range(len(pts) - 1):
            p0, p1 = Vector(pts[i]), Vector(pts[i + 1])
            d = p1 - p0
            if d.length > 0.7:
                mid = p0 + d * 0.14
                q = Vector((0, 0, 1)).rotation_difference(d.normalized())
                add_cyl(f"{name}_fl{i}", tuple(mid), r * 1.50, 0.06, flange_mat, rot=q.to_euler(), verts=16)
    return obj


def add_valve_wheel(name, loc, mat_wheel, mat_stem, axis="Z", radius=0.18):
    """Industrial gate valve handwheel + stem on process pipes."""
    rot = (0, 0, 0) if axis == "Z" else ((math.pi * 0.5, 0, 0) if axis == "Y" else (0, math.pi * 0.5, 0))
    add_cyl(f"{name}_stem", loc, 0.032, 0.24, mat_stem, rot=rot, verts=10)
    off = Vector((0, 0, 0.14)) if axis == "Z" else (Vector((0, -0.14, 0)) if axis == "Y" else Vector((0.14, 0, 0)))
    wloc = tuple(Vector(loc) + off)
    bpy.ops.mesh.primitive_torus_add(
        major_radius=radius,
        minor_radius=0.024,
        major_segments=18,
        minor_segments=8,
        location=wloc,
        rotation=rot,
    )
    wh = bpy.context.active_object
    wh.name = f"{name}_wheel"
    wh.data.materials.append(mat_wheel)
    # Cross spokes
    add_box(f"{name}_s1", wloc[0], wloc[1], wloc[2], radius * 1.9, 0.025, 0.025, mat_wheel, bevel=0, rot=rot)
    add_box(f"{name}_s2", wloc[0], wloc[1], wloc[2], 0.025, radius * 1.9, 0.025, mat_wheel, bevel=0, rot=rot)


def add_access_ladder(name, x, y, z_top, z_bot, mat, facing="Y"):
    """Stainless steel vertical maintenance ladder inside a concrete tank."""
    h = z_top - z_bot
    zm = (z_top + z_bot) * 0.5
    w = 0.44
    if facing == "Y":
        add_cyl(f"{name}_L", (x - w * 0.5, y, zm), 0.022, h, mat, verts=10)
        add_cyl(f"{name}_R", (x + w * 0.5, y, zm), 0.022, h, mat, verts=10)
    else:
        add_cyl(f"{name}_L", (x, y - w * 0.5, zm), 0.022, h, mat, verts=10)
        add_cyl(f"{name}_R", (x, y + w * 0.5, zm), 0.022, h, mat, verts=10)
    n_rungs = max(4, int(h / 0.34))
    for k in range(1, n_rungs):
        rz = z_bot + k * (h / n_rungs)
        rot = (0, math.pi * 0.5, 0) if facing == "Y" else (math.pi * 0.5, 0, 0)
        add_cyl(f"{name}_r{k}", (x, y, rz), 0.015, w, mat, rot=rot, verts=8)


def add_handrail(name, pts, mat, height=1.05):
    """Industrial yellow safety handrail with top rail, mid rail, kickplate & stanchions."""
    top_pts = [(p[0], p[1], p[2] + height) for p in pts]
    mid_pts = [(p[0], p[1], p[2] + height * 0.52) for p in pts]
    kick_pts = [(p[0], p[1], p[2] + 0.07) for p in pts]
    add_pipe(f"{name}_top", top_pts, 0.028, mat)
    add_pipe(f"{name}_mid", mid_pts, 0.020, mat)
    add_pipe(f"{name}_kick", kick_pts, 0.030, mat)
    for idx in range(len(pts) - 1):
        p0, p1 = Vector(pts[idx]), Vector(pts[idx + 1])
        seg_len = (p1 - p0).length
        n_posts = max(1, int(seg_len / 1.75))
        for k in range(n_posts + 1):
            if idx > 0 and k == 0:
                continue
            p = p0.lerp(p1, k / n_posts)
            add_cyl(f"{name}_p{idx}_{k}", (p.x, p.y, p.z + height * 0.5), 0.024, height, mat, verts=10)


def add_merged_grass_field(name, regions, exclusions, mat_grass_blade, seed=77):
    """Build thousands of 3D curved grass tufts in ONE single bmesh (<0.5s build, ~4MB VRAM!)."""
    rng = random.Random(seed)
    bm = bmesh.new()
    blades_per_tuft = 8
    for x0, x1, y0, y1, zt, count in regions:
        for _ in range(count):
            gx, gy = rng.uniform(x0, x1), rng.uniform(y0, y1)
            skip = False
            for ex, ey, er in exclusions:
                if abs(gx - ex) < er and abs(gy - ey) < er:
                    skip = True
                    break
            if skip:
                continue
            tuft_s = rng.uniform(0.80, 1.35)
            for _ in range(blades_per_tuft):
                ang = rng.uniform(0.0, math.pi * 2.0)
                dist = rng.uniform(0.0, 0.14) * tuft_s
                ca, sa = math.cos(ang), math.sin(ang)
                bx0 = gx + ca * dist
                by0 = gy + sa * dist
                h = rng.uniform(0.15, 0.34) * tuft_s
                w = rng.uniform(0.020, 0.036) * tuft_s
                lean = rng.uniform(0.06, 0.18) * tuft_s
                sx, sy = -sa * w, ca * w
                p0 = (bx0, by0, zt)
                p1 = (bx0 + ca * lean * 0.48, by0 + sa * lean * 0.48, zt + h * 0.56)
                p2 = (bx0 + ca * lean, by0 + sa * lean, zt + h)
                v0 = bm.verts.new((p0[0] - sx, p0[1] - sy, p0[2]))
                v1 = bm.verts.new((p0[0] + sx, p0[1] + sy, p0[2]))
                v2 = bm.verts.new((p1[0] + sx * 0.62, p1[1] + sy * 0.62, p1[2]))
                v3 = bm.verts.new((p1[0] - sx * 0.62, p1[1] - sy * 0.62, p1[2]))
                v4 = bm.verts.new(p2)
                bm.faces.new((v0, v1, v2, v3))
                bm.faces.new((v3, v2, v4))
    mesh = bpy.data.meshes.new(f"{name}_m")
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(mat_grass_blade)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


def build_tropical_rosette_mesh(name, radius, seed, mat_leaf):
    """Realistic multi-layer coastal tropical fan-palm / agave rosette plant (zero clay blobs!)."""
    rng = random.Random(seed)
    bm = bmesh.new()
    n_leaves = 22
    for i in range(n_leaves):
        tier = i % 3
        az = (i / n_leaves) * math.pi * 2 + rng.uniform(-0.14, 0.14)
        length = radius * (1.05 - tier * 0.20) * rng.uniform(0.85, 1.15)
        lift = (0.35 + tier * 0.30) * length
        droop = (0.52 - tier * 0.16) * length
        dir_xy = Vector((math.cos(az), math.sin(az), 0.0))
        side_xy = Vector((-math.sin(az), math.cos(az), 0.0))
        prev = None
        segs = 5
        for s in range(segs + 1):
            u = s / segs
            z = lift * math.sin(u * math.pi * 0.68) - droop * (u ** 2.1)
            pt = dir_xy * (u * length) + Vector((0, 0, z))
            w = radius * 0.16 * math.sin(max(0.08, u * math.pi)) * (1.0 - 0.3 * u)
            if s < segs:
                vl = bm.verts.new(pt - side_xy * w + Vector((0, 0, 0.025)))
                vm = bm.verts.new(pt)
                vr = bm.verts.new(pt + side_xy * w + Vector((0, 0, 0.025)))
                if prev is not None:
                    bm.faces.new((prev[0], prev[1], vm, vl))
                    bm.faces.new((prev[1], prev[2], vr, vm))
                prev = (vl, vm, vr)
            else:
                vtip = bm.verts.new(pt)
                if prev is not None:
                    bm.faces.new((prev[0], prev[1], vtip))
                    bm.faces.new((prev[1], prev[2], vtip))
    mesh = bpy.data.meshes.new(f"{name}_m")
    bm.to_mesh(mesh)
    bm.free()
    for p in mesh.polygons:
        p.use_smooth = True
    mesh.materials.append(mat_leaf)
    return mesh


def add_tropical_plant(name, x, y, z, radius, seed, mat_leaf, mat_mulch, mat_stone_ring):
    """Coastal resort tropical rosette plant with dark mulch mound & stone edging."""
    add_cyl(f"{name}_Mulch", (x, y, z + 0.05), radius * 0.58, 0.10, mat_mulch, verts=16)
    bpy.ops.mesh.primitive_torus_add(
        major_radius=radius * 0.60,
        minor_radius=0.07,
        major_segments=18,
        minor_segments=8,
        location=(x, y, z + 0.06),
    )
    ring = bpy.context.active_object
    ring.name = f"{name}_Edging"
    ring.data.materials.append(mat_stone_ring)
    mesh = build_tropical_rosette_mesh(name, radius, seed, mat_leaf)
    obj = bpy.data.objects.new(name, mesh)
    obj.location = (x, y, z + 0.08)
    bpy.context.collection.objects.link(obj)


def add_pathway_bollard(name, x, y, z, mat_body, mat_glow):
    """Warm coastal resort architectural pathway bollard light."""
    add_cyl(f"{name}_Base", (x, y, z + 0.04), 0.11, 0.08, mat_body, verts=14)
    add_cyl(f"{name}_Post", (x, y, z + 0.34), 0.065, 0.54, mat_body, verts=14)
    add_cyl(f"{name}_Lens", (x, y, z + 0.68), 0.062, 0.16, mat_glow, verts=14)
    add_cyl(f"{name}_Cap", (x, y, z + 0.79), 0.082, 0.06, mat_body, verts=14)
    # Soft local warm point light illuminating adjacent cobblestones
    ld = bpy.data.lights.new(f"{name}_Pt", type="POINT")
    ld.energy = 38
    ld.shadow_soft_size = 0.15
    ld.color = (1.0, 0.78, 0.45)
    lo = bpy.data.objects.new(f"{name}_Pt", ld)
    lo.location = (x, y, z + 0.68)
    bpy.context.collection.objects.link(lo)


def build_realistic_palm_mesh(name, scale, seed, mat_trunk, mat_leaf):
    """Curved ringed coastal palm trunk + 16 arched V-folded pinnate fronds."""
    rng = random.Random(seed)
    h = 6.0 * scale
    lean_ang = rng.uniform(0, math.pi * 2)
    lean_mag = rng.uniform(0.70, 1.30) * scale

    bm_t = bmesh.new()
    n_rings, ring_verts = 18, 14
    prev_ring = None
    crown_pos = Vector((0, 0, h))
    for i in range(n_rings + 1):
        t = i / n_rings
        curve = (t ** 1.75) * lean_mag
        cx = math.cos(lean_ang) * curve
        cy = math.sin(lean_ang) * curve
        cz = t * h
        base_r = (0.27 * (1.0 - 0.50 * t) + 0.07 * ((1.0 - t) ** 3)) * scale
        ridge = 1.08 if (i % 2 == 1 and 0 < i < n_rings) else 1.0
        r = base_r * ridge
        ring = [bm_t.verts.new((cx + math.cos((k / ring_verts) * math.pi * 2) * r, cy + math.sin((k / ring_verts) * math.pi * 2) * r, cz)) for k in range(ring_verts)]
        if prev_ring is not None:
            for k in range(ring_verts):
                k2 = (k + 1) % ring_verts
                bm_t.faces.new((prev_ring[k], prev_ring[k2], ring[k2], ring[k]))
        prev_ring = ring
        if i == n_rings:
            crown_pos = Vector((cx, cy, cz))

    t_mesh = bpy.data.meshes.new(f"{name}_trunk_m")
    bm_t.to_mesh(t_mesh)
    bm_t.free()
    for p in t_mesh.polygons:
        p.use_smooth = True
    t_mesh.materials.append(mat_trunk)

    bm_f = bmesh.new()
    n_fronds = 16
    for f in range(n_fronds):
        az = (f / n_fronds) * math.pi * 2 + rng.uniform(-0.16, 0.16)
        tier = f % 3
        frond_len = rng.uniform(2.7, 3.5) * scale * (1.0 - tier * 0.10)
        up_lift = (0.26 + tier * 0.25) * frond_len
        droop = (0.76 - tier * 0.18) * frond_len
        dir_xy = Vector((math.cos(az), math.sin(az), 0.0))
        side_xy = Vector((-math.sin(az), math.cos(az), 0.0))

        n_segs = 12
        spine_pts = [
            crown_pos + dir_xy * ((s / n_segs) * frond_len) + Vector((0, 0, up_lift * math.sin((s / n_segs) * math.pi * 0.65) - droop * ((s / n_segs) ** 2.1)))
            for s in range(n_segs + 1)
        ]
        for s in range(1, n_segs):
            u = s / n_segs
            p0, p1 = spine_pts[s], spine_pts[s + 1]
            tang = (p1 - p0).normalized()
            env = math.sin(u * math.pi) ** 0.72
            leaf_len = 0.82 * scale * env
            leaf_w = 0.092 * scale * (0.55 + 0.45 * env)
            for side in (-1.0, 1.0):
                tip = p0 + side_xy * (side * leaf_len * 0.82) + tang * (leaf_len * 0.36) + Vector((0, 0, -leaf_len * 0.46))
                mid_base = p0 + tang * leaf_w
                mid_outer = p0.lerp(tip, 0.55) + Vector((0, 0, 0.06 * scale))
                try:
                    bm_f.faces.new((bm_f.verts.new(p0), bm_f.verts.new(mid_base), bm_f.verts.new(tip), bm_f.verts.new(mid_outer)))
                except ValueError:
                    pass

    f_mesh = bpy.data.meshes.new(f"{name}_fronds_m")
    bm_f.to_mesh(f_mesh)
    bm_f.free()
    for p in f_mesh.polygons:
        p.use_smooth = True
    f_mesh.materials.append(mat_leaf)
    return t_mesh, f_mesh, crown_pos


def add_palm_tree(name, x, y, z, scale, seed, mat_trunk, mat_leaf, mat_coconut):
    t_mesh, f_mesh, crown_pos = build_realistic_palm_mesh(name, scale, seed, mat_trunk, mat_leaf)
    for suf, mesh in (("Trunk", t_mesh), ("Fronds", f_mesh)):
        obj = bpy.data.objects.new(f"{name}_{suf}", mesh)
        obj.location = (x, y, z)
        bpy.context.collection.objects.link(obj)
    for c in range(5):
        ang = (c / 5.0) * math.pi * 2 + 0.3
        bpy.ops.mesh.primitive_uv_sphere_add(
            segments=10,
            ring_count=8,
            radius=0.14 * scale,
            location=(x + crown_pos.x + math.cos(ang) * 0.22 * scale, y + crown_pos.y + math.sin(ang) * 0.22 * scale, z + crown_pos.z - 0.26 * scale),
        )
        coco = bpy.context.active_object
        coco.name = f"{name}_Coco{c}"
        coco.scale = (1.0, 1.0, 1.22)
        coco.data.materials.append(mat_coconut)


def add_detailed_blower(name, x, y, z, mat_body, mat_motor, mat_guard, mat_steel, mat_concrete_pad, mat_valve, mat_gauge):
    """Detailed 10HP Roots blower skid with motor, belt guard, silencer, check valve, handwheel & gauge."""
    add_box(f"{name}_Pad", x, y, z + 0.10, 1.62, 1.32, 0.20, mat_concrete_pad, bevel=0.02)
    add_cyl(f"{name}_Casing", (x, y - 0.18, z + 0.62), 0.34, 0.74, mat_body, rot=(0, math.pi * 0.5, 0), verts=24)
    add_cyl(f"{name}_Motor", (x, y + 0.32, z + 0.56), 0.24, 0.78, mat_motor, rot=(0, math.pi * 0.5, 0), verts=20)
    add_box(f"{name}_Belt", x - 0.43, y + 0.07, z + 0.58, 0.16, 0.80, 0.48, mat_guard, bevel=0.02)
    add_cyl(f"{name}_Silencer", (x + 0.24, y - 0.18, z + 1.18), 0.20, 0.70, mat_steel, verts=20)
    add_cyl(f"{name}_Riser", (x - 0.12, y - 0.18, z + 1.18), 0.09, 0.68, mat_steel, verts=16)
    add_cyl(f"{name}_Flange", (x - 0.12, y - 0.18, z + 1.25), 0.15, 0.05, mat_guard, verts=16)
    # Red isolation valve wheel + analog pressure gauge on discharge riser
    add_valve_wheel(f"{name}_Valv", (x - 0.12, y - 0.26, z + 1.12), mat_valve, mat_steel, axis="Y", radius=0.13)
    add_cyl(f"{name}_Gauge", (x - 0.12, y - 0.30, z + 1.42), 0.075, 0.04, mat_gauge, rot=(math.pi * 0.5, 0, 0), verts=16)


def add_detailed_scrubber(name, x, y, z, mat_frp, mat_glass, mat_packing, mat_pipe, mat_concrete_pad, mat_motor, mat_valve):
    """Detailed 2-Stage FRP Packed-Bed Odor Scrubber with sight-glass packing & recirculation loop."""
    add_box(f"{name}_Pad", x, y, z + 0.15, 2.55, 2.55, 0.30, mat_concrete_pad, bevel=0.03)
    add_cyl(f"{name}_Sump", (x, y, z + 0.95), 0.96, 1.35, mat_frp, verts=32)
    add_cyl(f"{name}_SightGlass", (x, y, z + 2.25), 0.95, 1.25, mat_glass, verts=32)
    add_cyl(f"{name}_PackingCore", (x, y, z + 2.25), 0.84, 1.12, mat_packing, verts=28)
    add_cyl(f"{name}_Upper", (x, y, z + 3.45), 0.96, 1.15, mat_frp, verts=32)
    for fz in (0.34, 1.62, 2.88, 4.02):
        add_cyl(f"{name}_Flange_{fz:.2f}", (x, y, z + fz), 1.09, 0.08, mat_pipe, verts=32)
    bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=0.96, radius2=0.34, depth=0.65, location=(x, y, z + 4.35))
    cone = bpy.context.active_object
    cone.name = f"{name}_Cone"
    cone.data.materials.append(mat_frp)
    add_cyl(f"{name}_Stack", (x, y, z + 5.25), 0.32, 1.25, mat_frp, verts=24)
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=0.52, radius2=0.05, depth=0.22, location=(x, y, z + 6.02))
    cap = bpy.context.active_object
    cap.name = f"{name}_RainCap"
    cap.data.materials.append(mat_pipe)
    add_cyl(f"{name}_Pump", (x + 1.35, y - 0.45, z + 0.48), 0.18, 0.55, mat_motor, rot=(0, math.pi * 0.5, 0), verts=16)
    add_pipe(
        f"{name}_Recirc",
        [(x + 0.92, y - 0.45, z + 0.50), (x + 1.35, y - 0.45, z + 0.50), (x + 1.35, y - 0.45, z + 3.25), (x + 0.88, y - 0.45, z + 3.25)],
        0.07,
        mat_pipe,
    )
    add_valve_wheel(f"{name}_RecValv", (x + 1.35, y - 0.52, z + 1.85), mat_valve, mat_pipe, axis="Y", radius=0.12)


def add_architectural_pavilion(hx, hy, xray, mat_stucco_solid, mat_stucco_ghost, mat_roof_solid, mat_roof_ghost, mat_col, mat_trim, mat_win_solid, mat_win_ghost, mat_pad):
    """True architectural coastal resort control pavilion with concrete columns, beams, steps & cutaway roof!"""
    pw, pd, ph = 15.2, 7.2, 3.15
    z_base = 0.28
    z_top = z_base + ph
    wt = 0.24

    # Reinforced concrete structural corner & mid columns (ALWAYS crisp & solid!)
    for cx_off in (-pw * 0.5 + 0.15, 0.0, pw * 0.5 - 0.15):
        for cy_off in (-pd * 0.5 + 0.15, pd * 0.5 - 0.15):
            add_box(f"PavCol_{cx_off:.1f}_{cy_off:.1f}", hx + cx_off, hy + cy_off, z_base + ph * 0.5, 0.34, 0.34, ph, mat_col, bevel=0.02)

    # Top concrete ring beam framing the roof eave
    add_box("PavBeamN", hx, hy + pd * 0.5 - 0.14, z_top, pw, 0.32, 0.28, mat_col, bevel=0.02)
    add_box("PavBeamS", hx, hy - pd * 0.5 + 0.14, z_top, pw, 0.32, 0.28, mat_col, bevel=0.02)
    add_box("PavBeamW", hx - pw * 0.5 + 0.14, hy, z_top, 0.32, pd, 0.28, mat_col, bevel=0.02)
    add_box("PavBeamE", hx + pw * 0.5 - 0.14, hy, z_top, 0.32, pd, 0.28, mat_col, bevel=0.02)

    # Back & Left Walls: SOLID warm coastal stucco (grounds the realism!)
    add_box("PavWallBack", hx, hy + pd * 0.5 - wt * 0.5, z_base + ph * 0.5, pw - 0.2, wt, ph - 0.1, mat_stucco_solid, bevel=0.02)
    add_box("PavWallLeft", hx - pw * 0.5 + wt * 0.5, hy, z_base + ph * 0.5, wt, pd - 0.2, ph - 0.1, mat_stucco_solid, bevel=0.02)
    # Wall-mounted industrial louver vent on left wall
    add_box("PavLouver", hx - pw * 0.5 - 0.02, hy, z_base + 1.85, 0.10, 2.2, 1.3, mat_trim, bevel=0.01)

    # Front & Right Walls: Ultra-clean open cutaway in xray mode (shows 3 blowers 100% unobstructed!), solid in surface!
    front_wall_mat = mat_stucco_ghost if xray else mat_stucco_solid
    win_mat = mat_win_ghost if xray else mat_win_solid
    if not xray:
        add_box("PavWallFront", hx, hy - pd * 0.5 + wt * 0.5, z_base + ph * 0.5, pw - 0.2, wt * 0.5, ph - 0.1, front_wall_mat, bevel=0.01)
        add_box("PavWallRight", hx + pw * 0.5 - wt * 0.5, hy, z_base + ph * 0.5, wt * 0.5, pd - 0.2, ph - 0.1, front_wall_mat, bevel=0.01)
        # Recessed front windows with crisp dark aluminum frames & mullions
        for wx_off in (-4.8, -1.6, 1.6, 4.8):
            wx = hx + wx_off
            wy = hy - pd * 0.5 + 0.02
            add_box(f"WinGlass_{wx_off}", wx, wy, z_base + 1.72, 2.1, 0.05, 1.42, win_mat, bevel=0)
            add_box(f"WinSill_{wx_off}", wx, wy - 0.04, z_base + 0.98, 2.26, 0.14, 0.08, mat_trim, bevel=0.01)
            add_box(f"WinHead_{wx_off}", wx, wy - 0.04, z_base + 2.46, 2.26, 0.14, 0.08, mat_trim, bevel=0.01)
            add_box(f"WinMull_{wx_off}", wx, wy - 0.02, z_base + 1.72, 0.06, 0.09, 1.44, mat_trim, bevel=0)
    else:
        # Subtle architectural glass-ghost pane only on right wall; front is crisp open column cutaway!
        add_box("PavWallRight", hx + pw * 0.5 - wt * 0.5, hy, z_base + ph * 0.5, wt * 0.35, pd - 0.2, ph - 0.1, front_wall_mat, bevel=0.01)

    # Concrete entrance steps on back walkway side
    add_box("PavSteps1", hx, hy + pd * 0.5 + 0.55, 0.12, 3.2, 1.1, 0.24, mat_pad, bevel=0.02)

    # True 4-Slope Overhanging Rectangular Hip Roof:
    # Back & Left slopes = REAL PBR clay terracotta roof tiles!
    # Front & Right slopes = Fresnel X-Ray ghost in xray mode (or full terracotta in surface mode)!
    rx, ry = 8.45, 4.45
    tx_r, ty_r = 4.65, 0.28
    z0, z1 = z_top + 0.12, z_top + 1.92
    pts = {
        "b0": (hx - rx, hy - ry, z0),
        "b1": (hx + rx, hy - ry, z0),
        "b2": (hx + rx, hy + ry, z0),
        "b3": (hx - rx, hy + ry, z0),
        "t0": (hx - tx_r, hy - ty_r, z1),
        "t1": (hx + tx_r, hy - ty_r, z1),
        "t2": (hx + tx_r, hy + ty_r, z1),
        "t3": (hx - tx_r, hy + ty_r, z1),
    }

    def make_roof_part(rname, face_quads, mat):
        bm = bmesh.new()
        vmap = {}
        for q in face_quads:
            vs = []
            for k in q:
                if k not in vmap:
                    vmap[k] = bm.verts.new(pts[k])
                vs.append(vmap[k])
            bm.faces.new(vs)
        mesh = bpy.data.meshes.new(f"{rname}_m")
        bm.to_mesh(mesh)
        bm.free()
        mesh.materials.append(mat)
        obj = bpy.data.objects.new(rname, mesh)
        bpy.context.collection.objects.link(obj)
        # Solidify slightly for physical roof slab thickness
        sol = obj.modifiers.new("Solidify", "SOLIDIFY")
        sol.thickness = 0.14
        return obj

    # Back + Left + Ridge Cap = REAL solid terracotta roof tiles
    make_roof_part("PavRoofSolid", [("b2", "b3", "t3", "t2"), ("b3", "b0", "t0", "t3"), ("t0", "t1", "t2", "t3")], mat_roof_solid)
    # Front + Right slopes = Ghosted cutaway in xray, solid terracotta in surface!
    make_roof_part("PavRoofCut", [("b0", "b1", "t1", "t0"), ("b1", "b2", "t2", "t1")], mat_roof_ghost if xray else mat_roof_solid)
    # Roof ridge beam trim
    add_box("PavRidgeCap", hx, hy, z1 + 0.08, tx_r * 2.0 + 0.2, 0.34, 0.16, mat_trim, bevel=0.02)


def scatter_instanced_mesh(prefix, mesh, locations, scales=None, rotations=None):
    coll = bpy.context.collection
    for i, loc in enumerate(locations):
        obj = bpy.data.objects.new(f"{prefix}_{i}", mesh)
        obj.location = loc
        if scales:
            s = scales[i]
            obj.scale = (s, s, s) if isinstance(s, (int, float)) else s
        if rotations:
            obj.rotation_euler = rotations[i]
        coll.objects.link(obj)


def setup_compositor(scene):
    """Add subtle studio Bloom / Fog Glow in Blender 4.x & 5.x compositor (safe rollback on error)."""
    try:
        if hasattr(scene, "compositing_node_group"):
            ng = bpy.data.node_groups.new("StudioComp", "CompositorNodeTree")
            ng.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor")
            rl = ng.nodes.new("CompositorNodeRLayers")
            gl = ng.nodes.new("CompositorNodeGlare")
            out = ng.nodes.new("NodeGroupOutput")
            if "Type" in gl.inputs:
                gl.inputs["Type"].default_value = "Bloom"
            if "Threshold" in gl.inputs:
                gl.inputs["Threshold"].default_value = 1.45
            if "Strength" in gl.inputs:
                gl.inputs["Strength"].default_value = 0.24
            if "Size" in gl.inputs:
                gl.inputs["Size"].default_value = 0.65
            ng.links.new(rl.outputs["Image"], gl.inputs["Image"])
            ng.links.new(gl.outputs["Image"], out.inputs["Image"])
            scene.compositing_node_group = ng
            print("[BLENDER v4] Compositor Bloom ACTIVE", flush=True)
        else:
            scene.use_nodes = True
            nt = scene.node_tree
            rl = nt.nodes.get("Render Layers")
            comp = nt.nodes.get("Composite")
            if rl and comp:
                gl = nt.nodes.new("CompositorNodeGlare")
                gl.glare_type = "FOG_GLOW"
                gl.quality = "HIGH"
                gl.threshold = 1.45
                gl.mix = -0.65
                nt.links.new(rl.outputs["Image"], gl.inputs["Image"])
                nt.links.new(gl.outputs["Image"], comp.inputs["Image"])
    except Exception as exc:
        if hasattr(scene, "compositing_node_group"):
            scene.compositing_node_group = None
        print(f"[BLENDER v4] Compositor skipped cleanly: {exc}", flush=True)


def build_scene(mode="resort_xray", frames=120):
    clear_scene()
    manifest = load_cc0_manifest()
    xray = mode in ("resort_xray", "anim_reveal")
    rng = random.Random(42)

    L, B, D = 34.2, 16.2, 4.5
    cx0, cy0 = L * 0.5, B * 0.5
    bx = lambda x: x - cx0
    by = lambda y: cy0 - y

    # 1. Calibrated Physical Coastal Daylight Environment (CC0 HDRI + Studio Backdrop Switch)
    world = bpy.data.worlds.new("CoastalResortWorld")
    bpy.context.scene.world = world
    nt_w = ensure_nodes(world)
    wnodes, wlinks = nt_w.nodes, nt_w.links
    wnodes.clear()

    w_out = wnodes.new("ShaderNodeOutputWorld")
    bg_light = wnodes.new("ShaderNodeBackground")
    hdri_file = cc0_path((manifest.get("hdri_coastal") or {}).get("file"))

    if hdri_file:
        print(f"[BLENDER v4] Loaded CC0 Poly Haven HDRI: {os.path.basename(hdri_file)}", flush=True)
        tc = wnodes.new("ShaderNodeTexCoord")
        mp = wnodes.new("ShaderNodeMapping")
        mp.inputs["Rotation"].default_value = (0.0, 0.0, math.radians(118))
        env = wnodes.new("ShaderNodeTexEnvironment")
        env.image = bpy.data.images.load(hdri_file, check_existing=True)
        wlinks.new(tc.outputs["Generated"], mp.inputs["Vector"])
        wlinks.new(mp.outputs["Vector"], env.inputs["Vector"])
        wlinks.new(env.outputs["Color"], bg_light.inputs["Color"])
        bg_light.inputs["Strength"].default_value = 0.62 if xray else 0.92
    else:
        sky = wnodes.new("ShaderNodeTexSky")
        sky_types = [i.identifier for i in sky.bl_rna.properties["sky_type"].enum_items]
        for candidate in ("MULTIPLE_SCATTERING", "NISHITA", "SINGLE_SCATTERING"):
            if candidate in sky_types:
                sky.sky_type = candidate
                break
        sky.sun_elevation = math.radians(28)
        sky.sun_rotation = math.radians(52)
        if hasattr(sky, "air_density"):
            sky.air_density = 1.2
        if hasattr(sky, "aerosol_density"):
            sky.aerosol_density = 1.3
        elif hasattr(sky, "dust_density"):
            sky.dust_density = 1.3
        wlinks.new(sky.outputs["Color"], bg_light.inputs["Color"])
        bg_light.inputs["Strength"].default_value = 0.08 if sky.sky_type == "MULTIPLE_SCATTERING" else 0.45

    if xray:
        lp = wnodes.new("ShaderNodeLightPath")
        bg_cam = wnodes.new("ShaderNodeBackground")
        bg_cam.inputs["Color"].default_value = (0.014, 0.025, 0.042, 1.0)
        bg_cam.inputs["Strength"].default_value = 1.0
        wmix = wnodes.new("ShaderNodeMixShader")
        wlinks.new(lp.outputs["Is Camera Ray"], wmix.inputs["Fac"])
        wlinks.new(bg_light.outputs["Background"], wmix.inputs[1])
        wlinks.new(bg_cam.outputs["Background"], wmix.inputs[2])
        wlinks.new(wmix.outputs["Shader"], w_out.inputs["Surface"])
    else:
        wlinks.new(bg_light.outputs["Background"], w_out.inputs["Surface"])

    # Raking Golden-Afternoon Coastal Key Sun
    sun_data = bpy.data.lights.new("CoastalSun", type="SUN")
    sun_data.energy = 3.4 if xray else 3.9
    sun_data.angle = math.radians(1.0)
    sun_data.color = (1.0, 0.93, 0.82)
    sun_obj = bpy.data.objects.new("CoastalSun", sun_data)
    bpy.context.collection.objects.link(sun_obj)
    sun_obj.rotation_euler = (math.radians(52), math.radians(10), math.radians(-36))

    # Targeted Cutaway Rim Fill (no spherical underwater point lights that show as glowing balls!)
    if xray:
        fill_data = bpy.data.lights.new("CutawayRim", type="AREA")
        fill_data.energy = 1250
        fill_data.size = 24
        fill_data.color = (0.62, 0.88, 1.0)
        fill_obj = bpy.data.objects.new("CutawayRim", fill_data)
        bpy.context.collection.objects.link(fill_obj)
        fill_obj.location = (-12, -26, 7.5)
        fill_obj.rotation_euler = (Vector((0, 0, -2.2)) - fill_obj.location).to_track_quat("-Z", "Y").to_euler()
        if hasattr(fill_obj, "visible_glossy"):
            fill_obj.visible_glossy = False

    # 2. PBR Materials (6 Poly Haven CC0 sets + organic foliage + Fresnel architectural ghost)
    grass_maps = (manifest.get("tex_grass") or {}).get("maps")
    conc_maps = (manifest.get("tex_concrete") or {}).get("maps")
    soil_maps = (manifest.get("tex_soil") or {}).get("maps")
    stone_maps = (manifest.get("tex_stone") or {}).get("maps")
    roof_maps = (manifest.get("tex_roof") or {}).get("maps")
    bark_maps = (manifest.get("tex_bark") or {}).get("maps")

    mat_grass = make_pbr_material("ResortGrassPBR", maps=grass_maps, fallback_a=(0.14, 0.34, 0.08), fallback_b=(0.06, 0.20, 0.04), tint=(0.62, 0.92, 0.50), scale=0.22, roughness=0.90, normal_str=0.85)
    mat_grass_blade = make_foliage_mat("GrassBlade3D", (0.05, 0.19, 0.03), (0.14, 0.36, 0.06), roughness=0.58, subsurf=0.30)
    mat_soil = make_pbr_material("CutawaySoilPBR", maps=soil_maps, fallback_a=(0.28, 0.19, 0.12), fallback_b=(0.14, 0.09, 0.06), tint=(0.82, 0.72, 0.62), scale=0.28, roughness=0.94, normal_str=0.95, stratified_soil=True)
    mat_walkway = make_pbr_material("ResortStoneWalkwayPBR", maps=stone_maps, fallback_a=(0.62, 0.58, 0.52), fallback_b=(0.45, 0.42, 0.38), tint=(0.86, 0.82, 0.75), scale=0.45, roughness=0.78, normal_str=0.85)
    mat_concrete = make_pbr_material("MonolithConcretePBR", maps=conc_maps, fallback_a=(0.44, 0.47, 0.50), fallback_b=(0.28, 0.31, 0.34), tint=(0.54, 0.57, 0.60), scale=0.35, roughness=0.76, normal_str=0.75, wet_line_z=-0.45)
    mat_concrete_dark = make_pbr_material("ConcreteHopperPBR", maps=conc_maps, fallback_a=(0.24, 0.28, 0.32), fallback_b=(0.15, 0.18, 0.21), tint=(0.32, 0.36, 0.40), scale=0.40, roughness=0.82, normal_str=0.75)
    mat_pad = make_pbr_material("ConcretePadPBR", maps=conc_maps, fallback_a=(0.48, 0.50, 0.52), fallback_b=(0.34, 0.36, 0.38), tint=(0.62, 0.64, 0.66), scale=0.48, roughness=0.74, normal_str=0.55)

    # Architectural Pavilion PBR + Cutaway Ghost
    mat_stucco_solid = make_pbr_material("PavilionStuccoSolid", maps=conc_maps, tint=(0.84, 0.79, 0.70), scale=0.42, roughness=0.70, normal_str=0.35)
    mat_stucco_ghost = make_fresnel_ghost_mat("PavilionStuccoGhost", tint=(0.85, 0.82, 0.76), rim_color=(0.60, 0.88, 1.0), base_opacity=0.05, rim_opacity=0.36)
    mat_roof_solid = make_pbr_material("TerracottaRoofSolid", maps=roof_maps, fallback_a=(0.52, 0.18, 0.09), fallback_b=(0.35, 0.11, 0.05), tint=(0.95, 0.86, 0.80), scale=0.48, roughness=0.58, normal_str=0.95)
    mat_roof_ghost = make_fresnel_ghost_mat("TerracottaRoofGhost", tint=(0.66, 0.24, 0.12), rim_color=(1.0, 0.56, 0.30), base_opacity=0.10, rim_opacity=0.48)
    mat_win_solid = make_simple_pbr("PavilionWinSolid", (0.06, 0.14, 0.20), roughness=0.05, metallic=0.18, transmission=0.68)
    mat_win_ghost = make_fresnel_ghost_mat("PavilionWinGhost", tint=(0.12, 0.35, 0.48), rim_color=(0.55, 0.88, 1.0), base_opacity=0.08, rim_opacity=0.38)

    # Vegetation & Resort Landscaping
    mat_trunk = make_pbr_material("PalmBarkPBR", maps=bark_maps, fallback_a=(0.28, 0.21, 0.14), fallback_b=(0.16, 0.11, 0.07), tint=(0.88, 0.82, 0.74), scale=0.85, roughness=0.92, normal_str=0.90)
    mat_palm_leaf = make_foliage_mat("PalmFrondLeaf", (0.05, 0.20, 0.03), (0.13, 0.33, 0.06), roughness=0.48, subsurf=0.28)
    mat_tropical = make_foliage_mat("TropicalRosette", (0.04, 0.18, 0.04), (0.11, 0.30, 0.07), roughness=0.44, subsurf=0.22)
    mat_mulch = make_pbr_material("GardenMulch", maps=soil_maps, fallback_a=(0.12, 0.08, 0.05), fallback_b=(0.07, 0.05, 0.03), tint=(0.55, 0.48, 0.42), scale=0.8, roughness=0.96, normal_str=0.85)
    mat_coconut = make_simple_pbr("Coconut", (0.20, 0.12, 0.05), roughness=0.62)
    mat_bollard_body = make_simple_pbr("BollardBronze", (0.10, 0.09, 0.08), roughness=0.34, metallic=0.82)
    mat_bollard_glow = make_simple_pbr("BollardWarmGlow", (1.0, 0.85, 0.55), roughness=0.20, emission=(1.0, 0.78, 0.42), em_str=5.5)

    # Industrial Metals, Piping & Equipment
    mat_glass_cut = make_simple_pbr("CutawayAcrylic", (0.88, 0.96, 1.0), roughness=0.02, alpha=0.11, transmission=0.94)
    mat_trim_dark = make_simple_pbr("FrameTrimDark", (0.07, 0.09, 0.12), roughness=0.32, metallic=0.80)
    mat_galv = make_simple_pbr("GalvSteel", (0.62, 0.66, 0.70), roughness=0.28, metallic=0.90)
    mat_handrail = make_simple_pbr("SafetyYellowRail", (0.86, 0.64, 0.04), roughness=0.30, metallic=0.32, coat=0.20)
    mat_valve_red = make_simple_pbr("ValveRed", (0.76, 0.08, 0.06), roughness=0.28, metallic=0.35, coat=0.30)
    mat_gauge = make_simple_pbr("PressureGauge", (0.94, 0.94, 0.92), roughness=0.15, coat=0.50)
    mat_air_pipe = make_simple_pbr("AirPipeD114", (0.08, 0.54, 0.88), roughness=0.20, metallic=0.76, coat=0.28)
    mat_ras = make_simple_pbr("RASPipe", (0.88, 0.62, 0.06), roughness=0.26, metallic=0.58)
    mat_blower = make_simple_pbr("Blower10HP", (0.04, 0.32, 0.74), roughness=0.24, metallic=0.76, coat=0.32)
    mat_motor = make_simple_pbr("ElectricMotor", (0.14, 0.18, 0.24), roughness=0.32, metallic=0.84)
    mat_frp = make_simple_pbr("OdorScrubberFRP", (0.04, 0.46, 0.36), roughness=0.26, metallic=0.16, coat=0.38)
    mat_packing = make_simple_pbr("ScrubberPacking", (0.76, 0.82, 0.78), roughness=0.65)
    mat_mcc = make_simple_pbr("MCCCabinet", (0.66, 0.69, 0.72), roughness=0.35, metallic=0.48)
    mat_hmi = make_simple_pbr("SCADAScreen", (0.10, 0.78, 1.0), roughness=0.12, emission=(0.12, 0.82, 1.0), em_str=4.5)
    mat_led_green = make_simple_pbr("LEDGreen", (0.10, 1.0, 0.35), roughness=0.15, emission=(0.10, 1.0, 0.35), em_str=5.0)
    mat_mbbr_media = make_simple_pbr("MBBR_K1_Media", (0.90, 0.94, 0.92), roughness=0.40)
    mat_bubble = make_simple_pbr("AirBubble", (0.86, 0.98, 1.0), roughness=0.06, emission=(0.55, 0.94, 1.0), em_str=2.2, alpha=0.88)
    mat_foam = make_simple_pbr("AerationFoam", (0.86, 0.96, 0.95), roughness=0.55, alpha=0.68, emission=(0.55, 0.85, 0.88), em_str=0.35)
    mat_diffuser = make_simple_pbr("DiffuserDisc", (0.10, 0.12, 0.15), roughness=0.58)
    mat_studio_floor = make_simple_pbr("StudioPlinthFloor", (0.020, 0.032, 0.048), roughness=0.42, metallic=0.15)

    # Process-Accurate Water Shaders
    water_mats = {
        "anaerobic": make_water_mat("W_Anaerobic", (0.22, 0.14, 0.07), (0.12, 0.07, 0.03), density=1.35, roughness=0.12, transmission=0.26, ripple=0.06, murky_mottle=True),
        "grease": make_water_mat("W_Grease", (0.40, 0.25, 0.08), (0.26, 0.15, 0.04), density=1.10, roughness=0.10, transmission=0.34, ripple=0.07, murky_mottle=True),
        "eq": make_water_mat("W_EQ", (0.48, 0.33, 0.12), (0.34, 0.21, 0.06), density=0.78, roughness=0.07, transmission=0.50, ripple=0.11, murky_mottle=True),
        "anoxic": make_water_mat("W_Anoxic", (0.05, 0.44, 0.50), (0.03, 0.28, 0.35), density=0.52, roughness=0.05, transmission=0.74, ripple=0.08),
        "mbbr": make_water_mat("W_MBBR", (0.05, 0.66, 0.52), (0.03, 0.44, 0.36), density=0.38, roughness=0.06, transmission=0.80, ripple=0.16, em_str=0.06 if xray else 0.0),
        "clarifier": make_water_mat("W_Clarifier", (0.07, 0.60, 0.86), (0.04, 0.40, 0.66), density=0.18, roughness=0.025, transmission=0.92, ripple=0.03, em_str=0.04 if xray else 0.0),
        "clean": make_water_mat("W_Clean", (0.10, 0.76, 0.94), (0.06, 0.56, 0.82), density=0.13, roughness=0.02, transmission=0.95, ripple=0.025, em_str=0.08 if xray else 0.0),
        "sludge": make_water_mat("W_Sludge", (0.16, 0.10, 0.04), (0.09, 0.05, 0.02), density=1.75, roughness=0.18, transmission=0.10, ripple=0.04, murky_mottle=True),
    }

    # 3. Framed Coastal Resort Diorama & Full Surface Mode
    soil_depth = D + 0.65
    grass_regions = []  # (x_min, x_max, y_min, y_max, z_top, count)
    if xray:
        pad_back, pad_side = 12.5, 9.0
        add_box("LawnBack", 0, cy0 + pad_back * 0.5 + 0.45, -0.04, L + pad_side * 2 + 1.0, pad_back, 0.16, mat_grass, bevel=0.02)
        add_box("LawnLeft", -cx0 - pad_side * 0.5 - 0.45, 0, -0.04, pad_side, B + 0.9, 0.16, mat_grass, bevel=0.02)
        add_box("LawnRight", cx0 + pad_side * 0.5 + 0.45, 0, -0.04, pad_side, B + 0.9, 0.16, mat_grass, bevel=0.02)
        add_box("SoilBack", 0, cy0 + pad_back * 0.5 + 0.45, -soil_depth * 0.5 - 0.12, L + pad_side * 2 + 1.0, pad_back, soil_depth, mat_soil, bevel=0.02)
        add_box("SoilLeft", -cx0 - pad_side * 0.5 - 0.45, 0, -soil_depth * 0.5 - 0.12, pad_side, B + 0.9, soil_depth, mat_soil, bevel=0.02)
        add_box("SoilRight", cx0 + pad_side * 0.5 + 0.45, 0, -soil_depth * 0.5 - 0.12, pad_side, B + 0.9, soil_depth, mat_soil, bevel=0.02)
        add_box("StudioFloor", 0, 0, -soil_depth - 0.18, 240, 240, 0.10, mat_studio_floor, bevel=0)
        grass_regions = [
            (-cx0 - pad_side, cx0 + pad_side, cy0 + 4.3, cy0 + pad_back + 0.3, 0.03, 1800),
            (-cx0 - pad_side, -cx0 - 0.6, -cy0 - 0.3, cy0 + 1.3, 0.03, 650),
            (cx0 + 0.6, cx0 + pad_side, -cy0 - 0.3, cy0 + 1.3, 0.03, 650),
        ]
    else:
        pad_outer = 48.0
        add_box("LawnBack", 0, cy0 + pad_outer * 0.5 + 0.4, -0.04, L + pad_outer * 2, pad_outer, 0.16, mat_grass, bevel=0)
        add_box("LawnLeft", -cx0 - pad_outer * 0.5 - 0.4, 0, -0.04, pad_outer, B + 0.8, 0.16, mat_grass, bevel=0)
        add_box("LawnRight", cx0 + pad_outer * 0.5 + 0.4, 0, -0.04, pad_outer, B + 0.8, 0.16, mat_grass, bevel=0)
        add_box("LawnFront", 0, -cy0 - pad_outer * 0.5 - 0.4, -0.04, L + pad_outer * 2, pad_outer, 0.16, mat_grass, bevel=0)
        # In surface mode: one continuous seamless lawn slab covering the entire underground plant!
        add_box("HiddenTopLawnFull", 0, 0, -0.04, L + 1.8, B + 1.8, 0.16, mat_grass, bevel=0)
        # Realistic flush galvanized steel inspection manhole hatches over key underground chambers
        for mh_idx, (mx, my) in enumerate([(6.5, 12.2), (13.6, 12.2), (20.0, 4.5), (27.0, 12.2)]):
            add_box(f"ManholeFrame_{mh_idx}", bx(mx), by(my), 0.055, 1.05, 1.05, 0.05, mat_pad, bevel=0.01)
            add_box(f"ManholeCover_{mh_idx}", bx(mx), by(my), 0.085, 0.86, 0.86, 0.03, mat_galv, bevel=0.01)
        grass_regions = [
            (-cx0 - 12, cx0 + 12, cy0 + 4.3, cy0 + 14.0, 0.03, 1500),
            (-cx0 - 12, cx0 + 12, -cy0 - 12.0, -cy0 - 0.4, 0.03, 1400),
            (bx(16.3), bx(34.0), -cy0, cy0 + 0.8, 0.03, 950),
            (bx(0.2), bx(16.2), -cy0, by(8.5), 0.03, 650),
        ]

    # Build ~4,500–6,000 3D curved grass tufts (~40,000 blades!) in ONE single bmesh (<0.5s!)
    exclusions = [(bx(26.8), by(2.0), 1.85)]
    if not xray:
        exclusions += [(bx(mx), by(my), 0.72) for mx, my in [(6.5, 12.2), (13.6, 12.2), (20.0, 4.5), (27.0, 12.2)]]
    add_merged_grass_field("LawnGrass3D", grass_regions, exclusions, mat_grass_blade)

    # Cobblestone Resort Walkway + Stone Curbs + Warm Architectural Bollard Pathway Lights
    add_box("ResortWalkway", 0, cy0 + 2.8, 0.05, L + 16.5, 2.5, 0.09, mat_walkway, bevel=0.02)
    add_box("WalkwayCurbN", 0, cy0 + 4.12, 0.07, L + 16.5, 0.18, 0.12, mat_pad, bevel=0.02)
    add_box("WalkwayCurbS", 0, cy0 + 1.48, 0.07, L + 16.5, 0.18, 0.12, mat_pad, bevel=0.02)
    for bidx, bx_pos in enumerate([-21.0, -14.0, -7.0, 0.5, 7.5, 14.5, 21.5]):
        add_pathway_bollard(f"Bollard_{bidx}", bx_pos, cy0 + 4.38, 0.04, mat_bollard_body, mat_bollard_glow)

    # Realistic Curved Coastal Palms (PBR bark + translucent pinnate fronds + coconuts)
    palm_specs = [
        (-cx0 - 4.4, cy0 + 6.2, 1.16, 101),
        (-cx0 - 6.2, -1.8, 1.04, 102),
        (cx0 + 4.5, cy0 + 6.0, 1.18, 103),
        (cx0 + 6.0, -2.6, 0.98, 104),
        (-2.5, cy0 + 7.5, 1.12, 105),
        (10.5, cy0 + 7.0, 1.06, 106),
    ]
    for idx, (px, py, psc, pseed) in enumerate(palm_specs):
        add_palm_tree(f"Palm_{idx}", px, py, 0.02, psc, pseed, mat_trunk, mat_palm_leaf, mat_coconut)

    # Realistic Tropical Rosette / Agave Plants with Mulch Beds & Stone Edging
    plant_specs = [
        (-cx0 - 2.6, cy0 + 5.1, 1.15, 201),
        (-cx0 - 5.4, cy0 + 1.2, 1.00, 202),
        (-cx0 - 3.2, -5.2, 1.08, 203),
        (cx0 + 2.8, cy0 + 5.1, 1.20, 204),
        (cx0 + 4.2, cy0 + 0.8, 1.02, 205),
        (cx0 + 3.4, -5.5, 1.12, 206),
        (2.8, cy0 + 5.2, 1.15, 207),
        (6.4, cy0 + 5.2, 0.96, 208),
        (-10.2, cy0 + 5.3, 1.08, 209),
    ]
    for idx, (sx, sy, sr, sseed) in enumerate(plant_specs):
        add_tropical_plant(f"Plant_{idx}", sx, sy, 0.02, sr, sseed, mat_tropical, mat_mulch, mat_pad)

    # 4. Underground Monolithic Concrete Wastewater Plant (34.2 x 16.2 x 4.5m)
    add_box("BaseSlab", 0, 0, -D - 0.28, L + 1.1, B + 1.1, 0.52, mat_concrete_dark, bevel=0.04)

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
    add_box("WallFrontCurb", 0, by(15.8), -D + 0.30, L, wt, 0.60, mat_concrete)
    add_box("WallFrontGlass", 0, by(15.8), -D * 0.43, L - 0.4, 0.05, D - 0.68, mat_glass_cut, bevel=0)
    add_box("FrontGlassTopTrim", 0, by(15.8), -0.05, L + 0.14, 0.15, 0.10, mat_trim_dark, bevel=0.01)
    # Brushed steel vertical cutaway mullions aligned cleanly with tank partition walls
    for mx in (0.4, 3.7, 9.3, 11.2, 16.0, 24.4, 29.4, 33.8):
        add_box(f"FrontMull_{mx}", bx(mx), by(15.85), -D * 0.43, 0.10, 0.12, D - 0.58, mat_trim_dark, bevel=0.01)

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
                depth=D * 0.38,
                location=(tx, ty, -D + D * 0.19 + 0.03),
                rotation=(math.pi, 0, math.pi * 0.25),
            )
            hp = bpy.context.active_object
            hp.name = f"{code}_Hopper"
            hp.data.materials.append(mat_concrete_dark)

            if zone == "clarifier":
                add_cyl(f"{code}_Well", (tx, ty, -D * 0.34), 0.62, D * 0.52, mat_air_pipe, verts=28)
                if xray:
                    add_box(f"{code}_Bridge", tx, ty, 0.06, w - 0.3, 0.78, 0.10, mat_galv, bevel=0.01)
                    add_handrail(f"{code}_BrRailN", [(tx - w * 0.44, ty + 0.35, 0.10), (tx + w * 0.44, ty + 0.35, 0.10)], mat_handrail, height=0.98)
                    add_handrail(f"{code}_BrRailS", [(tx - w * 0.44, ty - 0.35, 0.10), (tx + w * 0.44, ty - 0.35, 0.10)], mat_handrail, height=0.98)
                wz = -0.52
                add_box(f"{code}_WeirN", tx, ty + h * 0.42, wz, w - 0.7, 0.22, 0.26, mat_galv, bevel=0.01)
                add_box(f"{code}_WeirS", tx, ty - h * 0.42, wz, w - 0.7, 0.22, 0.26, mat_galv, bevel=0.01)
                add_cyl(f"{code}_SludgeBlanket", (tx, ty, -D + 0.32), 0.95, 0.36, water_mats["sludge"], verts=20)
                add_access_ladder(f"{code}_Ladder", tx - w * 0.42, ty - h * 0.25, 0.05, -D + 0.65, mat_galv, facing="X")

        wh = D - 0.52
        add_box(f"{code}_Water", tx, ty, -D + wh * 0.5 + 0.04, w - 0.32, h - 0.32, wh, water_mats[zone], bevel=0)

    # Grease Trap Stainless Scum Baffle Plate (TK-02)
    add_box("GreaseScumBaffle", bx(26.9), by(2.0), -0.95, 0.08, 2.8, 1.4, mat_galv, bevel=0.01)

    # EQ Serpentine Concrete Baffles, Access Ladder & Submersible Transfer Pump + Valve
    add_box("EQ_Baffle1", bx(19.4), by(3.1), -D * 0.5, 6.8, 0.22, D - 0.12, mat_concrete)
    add_box("EQ_Baffle2", bx(21.0), by(5.8), -D * 0.5, 6.8, 0.22, D - 0.12, mat_concrete)
    add_access_ladder("EQ_Ladder", bx(16.35), by(4.2), 0.05, -D + 0.4, mat_galv, facing="X")
    add_cyl("EQ_Pump1", (bx(17.2), by(7.2), -D + 0.45), 0.26, 0.68, mat_motor, verts=18)
    add_pipe("EQ_TransferPipe", [(bx(17.2), by(7.2), -D + 0.75), (bx(17.2), by(7.2), -0.22), (bx(13.6), by(7.2), -0.22), (bx(13.6), by(10.8), -0.22), (bx(13.6), by(10.8), -2.2)], 0.11, mat_galv, mat_trim_dark)
    add_valve_wheel("EQ_Valv", (bx(15.6), by(7.2), -0.22), mat_valve_red, mat_galv, axis="Z", radius=0.16)

    # Anoxic Submerged Propeller Mixer + Stainless Guide Rail + Access Ladder
    add_cyl("Anoxic_GuideRail", (bx(13.4), by(12.8), -D * 0.5), 0.045, D, mat_galv, verts=12)
    add_cyl("Anoxic_Mixer", (bx(13.6), by(12.8), -D + 1.35), 0.22, 0.68, mat_motor, rot=(0, math.pi * 0.5, 0), verts=18)
    add_access_ladder("Anoxic_Ladder", bx(11.55), by(14.0), 0.05, -D + 0.4, mat_galv, facing="X")

    # Fine-Bubble Disc Diffuser Grids + Rising Bubble Plumes + Surface Aeration Foam + Floating K1 MBBR Media!
    bpy.ops.mesh.primitive_cylinder_add(vertices=10, radius=0.088, depth=0.072)
    k1_obj = bpy.context.active_object
    k1_mesh = k1_obj.data
    k1_mesh.materials.append(mat_mbbr_media)
    bpy.data.objects.remove(k1_obj)

    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.062)
    bub_obj = bpy.context.active_object
    bub_mesh = bub_obj.data
    bub_mesh.materials.append(mat_bubble)
    bpy.data.objects.remove(bub_obj)

    mbbr_locs, mbbr_rots = [], []
    bub_locs, bub_scales = [], []
    aeration_zones = [
        ("TK-05A", 11.6, 15.6, 0.8, 8.2, True),
        ("TK-05E", 0.8, 10.8, 6.2, 8.2, True),
        ("TK-03", 16.5, 23.8, 0.9, 8.0, False),
    ]
    for zname, x0, x1, y0, y1, has_k1 in aeration_zones:
        mid_y = (y0 + y1) * 0.5
        add_pipe(f"{zname}_DiffHeader", [(bx(x0 + 0.4), by(mid_y), -D + 0.25), (bx(x1 - 0.4), by(mid_y), -D + 0.25)], 0.055, mat_air_pipe)
        nx = max(2, int((x1 - x0) / 1.5))
        for ix in range(nx):
            dx = x0 + 0.7 + ix * ((x1 - x0 - 1.4) / max(1, nx - 1))
            for dy_off in (-0.75, 0.75):
                dy = max(y0 + 0.4, min(y1 - 0.4, mid_y + dy_off))
                add_cyl(f"{zname}_Disc_{ix}_{dy_off:.1f}", (bx(dx), by(dy), -D + 0.30), 0.16, 0.05, mat_diffuser, verts=14)
                # Visible frothy aeration boil ring on the water surface directly above each diffuser plume!
                add_cyl(f"{zname}_Foam_{ix}_{dy_off:.1f}", (bx(dx), by(dy), -0.47), rng.uniform(0.24, 0.36), 0.02, mat_foam, verts=14)
                for _ in range(9):
                    bz = -D + 0.45 + rng.uniform(0.0, D - 0.98)
                    spread = 0.06 + ((bz + D) / D) * 0.34
                    bub_locs.append((bx(dx) + rng.uniform(-spread, spread), by(dy) + rng.uniform(-spread, spread), bz))
                    bub_scales.append(rng.uniform(0.65, 1.45))
        if has_k1:
            for _ in range(130):
                mbbr_locs.append((bx(rng.uniform(x0, x1)), by(rng.uniform(y0, y1)), rng.uniform(-1.25, -0.52)))
                mbbr_rots.append((rng.uniform(0, 3.14), rng.uniform(0, 3.14), rng.uniform(0, 3.14)))

    scatter_instanced_mesh("K1", k1_mesh, mbbr_locs, rotations=mbbr_rots)
    scatter_instanced_mesh("Bub", bub_mesh, bub_locs, scales=bub_scales)

    # Top Concrete Equipment Deck + Galvanized Grating Walkway & Yellow Safety Handrails
    add_box("TopDeck", bx(8.2), by(4.2), 0.14, 15.8, 7.8, 0.28, mat_concrete, bevel=0.03)
    if xray:
        add_box("EQ_Catwalk", bx(20.2), by(8.55), 0.04, 8.2, 0.85, 0.08, mat_galv, bevel=0.01)
        add_handrail("RailBack", [(bx(16.2), by(0.55), 0.02), (bx(33.6), by(0.55), 0.02)], mat_handrail, height=1.05)
        add_handrail("RailMid", [(bx(16.2), by(8.55), 0.08), (bx(24.2), by(8.55), 0.08)], mat_handrail, height=1.05)

    # 3x Detailed 10HP Roots Blowers + SCADA/MCC Panel inside Control Pavilion
    for i in range(3):
        add_detailed_blower(
            f"Blower_{i+1}",
            bx(4.8 + i * 2.15),
            by(3.8),
            0.28,
            mat_blower,
            mat_motor,
            mat_handrail,
            mat_galv,
            mat_pad,
            mat_valve_red,
            mat_gauge,
        )
    add_box("MCC_Cabinet", bx(12.2), by(2.1), 1.35, 2.2, 0.65, 2.15, mat_mcc, bevel=0.02)
    add_box("SCADA_HMI", bx(12.2), by(2.45), 1.65, 0.78, 0.06, 0.52, mat_hmi, bevel=0.01)
    for lidx in range(3):
        add_cyl(f"MCC_LED_{lidx}", (bx(11.6 + lidx * 0.22), by(2.45), 2.12), 0.035, 0.04, mat_led_green, rot=(math.pi * 0.5, 0, 0), verts=10)

    # Detailed 2-Stage FRP Odor Scrubber Tower + Overhead Foul-Air Ducts
    add_detailed_scrubber("OdorScrubber", bx(26.8), by(2.0), 0.02, mat_frp, mat_glass_cut, mat_packing, mat_galv, mat_pad, mat_motor, mat_valve_red)
    if xray:
        add_pipe("OdorDuctMain", [(bx(20.0), by(2.2), -0.35), (bx(20.0), by(2.2), 1.55), (bx(25.9), by(2.0), 1.55)], 0.18, mat_frp, mat_galv)
        add_pipe("OdorDuctAnaerobic", [(bx(31.2), by(2.2), -0.35), (bx(31.2), by(2.2), 1.45), (bx(27.7), by(2.0), 1.45)], 0.14, mat_frp, mat_galv)
        # Stainless D114 Aeration Header Manifold + Flanged Drops + Isolation Valves
        add_pipe("AirHeader", [(bx(4.6), by(3.6), 1.80), (bx(13.6), by(3.6), 1.80), (bx(20.2), by(3.6), 1.80)], 0.13, mat_air_pipe, mat_galv)
        for idx, dx in enumerate([5.2, 13.6, 20.2]):
            add_pipe(f"AirDrop_{idx}", [(bx(dx), by(3.6), 1.80), (bx(dx), by(3.6), -D + 0.35)], 0.085, mat_air_pipe, mat_galv)
            add_valve_wheel(f"AirDropValv_{idx}", (bx(dx), by(3.6) - 0.12, 1.35), mat_valve_red, mat_galv, axis="Y", radius=0.14)
        # Yellow RAS Piping + Red Gate Valve
        add_pipe(
            "RASPipe",
            [(bx(6.5), by(12.2), -D + 0.35), (bx(10.2), by(12.2), -D + 0.35), (bx(10.2), by(12.2), -0.32), (bx(13.6), by(12.2), -0.32), (bx(13.6), by(12.2), -2.4)],
            0.14,
            mat_ras,
            mat_trim_dark,
        )
        add_valve_wheel("RASValv", (bx(11.9), by(12.2), -0.32), mat_valve_red, mat_trim_dark, axis="Z", radius=0.17)

    # 5. Architectural Coastal Resort Control Pavilion (Half-Solid / Half-X-Ray Cutaway!)
    add_architectural_pavilion(
        bx(8.2),
        by(4.2),
        xray,
        mat_stucco_solid,
        mat_stucco_ghost,
        mat_roof_solid,
        mat_roof_ghost,
        mat_pad,
        mat_trim_dark,
        mat_win_solid,
        mat_win_ghost,
        mat_pad,
    )

    # Hero Camera (Matched identical pose in surface & resort_xray for seamless cross-fade!)
    cam_data = bpy.data.cameras.new("HeroCam")
    cam_data.lens = 38
    cam_data.dof.use_dof = True
    cam_data.dof.focus_distance = 45.5
    cam_data.dof.aperture_fstop = 9.0
    cam_obj = bpy.data.objects.new("HeroCam", cam_data)
    bpy.context.collection.objects.link(cam_obj)
    cam_obj.location = (25.5, -35.5, 19.8)
    cam_obj.rotation_euler = (Vector((0.2, 1.2, -0.6)) - cam_obj.location).to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = cam_obj

    if mode == "anim_reveal":
        scene = bpy.context.scene
        scene.frame_start = 1
        scene.frame_end = frames
        scene.render.fps = 30
        # Smooth 3D orbital dolly sweep around the cutaway plant (interpolated per-frame for silky arc!)
        target = Vector((0.2, 1.0, -0.8))
        for f in range(1, frames + 1):
            t = (f - 1) / max(1, frames - 1)
            # Smoothstep ease-in-out
            e = t * t * (3.0 - 2.0 * t)
            ang = math.radians(-52.0 + 38.0 * e)  # sweeping 38 degrees around front-right -> front
            radius = 44.5 - 6.5 * e               # gentle cinematic push-in
            z_h = 18.0 + 4.0 * math.sin(e * math.pi)
            loc = Vector((math.cos(ang) * radius, math.sin(ang) * radius, z_h))
            cam_obj.location = loc
            cam_obj.rotation_euler = (target - loc).to_track_quat("-Z", "Y").to_euler()
            cam_obj.keyframe_insert(data_path="location", frame=f)
            cam_obj.keyframe_insert(data_path="rotation_euler", frame=f)


def configure_render(cfg):
    scene = bpy.context.scene
    scene.render.resolution_x = cfg["res_x"]
    scene.render.resolution_y = cfg["res_y"]
    scene.render.resolution_percentage = 100
    if cfg["out"].lower().endswith(".mp4"):
        if "media_type" in scene.render.image_settings.bl_rna.properties:
            scene.render.image_settings.media_type = "VIDEO"
        scene.render.image_settings.file_format = "FFMPEG"
        scene.render.ffmpeg.format = "MPEG4"
        scene.render.ffmpeg.codec = "H264"
        scene.render.ffmpeg.constant_rate_factor = "HIGH"
        scene.render.ffmpeg.ffmpeg_preset = "GOOD"
        scene.render.fps = 30
    else:
        scene.render.image_settings.file_format = "PNG"

    if cfg["engine"] == "EEVEE":
        eevee_id = "BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in [i.identifier for i in scene.render.bl_rna.properties["engine"].enum_items] else "BLENDER_EEVEE"
        scene.render.engine = eevee_id
        if hasattr(scene.eevee, "taa_render_samples"):
            scene.eevee.taa_render_samples = min(cfg["samples"], 32)
        print(f"[BLENDER v4] Using real-time GPU engine: {eevee_id}", flush=True)
    else:
        scene.render.engine = "CYCLES"
        scene.cycles.samples = cfg["samples"]
        scene.cycles.use_adaptive_sampling = True
        scene.cycles.adaptive_threshold = 0.018
        scene.cycles.max_bounces = 8
        scene.cycles.transparent_max_bounces = 12
        scene.cycles.transmission_bounces = 8
        scene.cycles.volume_bounces = 2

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
                            print(f"[BLENDER v4] GPU ACCELERATION ACTIVE: {backend} ({[d.name for d in devs]})", flush=True)
                            break
                    except Exception:
                        continue
        if not used_gpu:
            scene.cycles.device = "CPU"
            print("[BLENDER v4] Running Cycles on CPU (pass --gpu on a GPU machine for speedup)", flush=True)

        try:
            scene.cycles.use_denoising = True
            scene.cycles.denoiser = "OPENIMAGEDENOISE"
        except Exception:
            scene.cycles.use_denoising = False

    vt_items = [i.identifier for i in scene.view_settings.bl_rna.properties["view_transform"].enum_items]
    scene.view_settings.view_transform = "AgX" if "AgX" in vt_items else "Filmic"
    look_items = [i.identifier for i in scene.view_settings.bl_rna.properties["look"].enum_items]
    for preferred_look in ("AgX - Medium High Contrast", "Medium High Contrast", "None"):
        if preferred_look in look_items:
            scene.view_settings.look = preferred_look
            break
    scene.view_settings.exposure = -0.32 if cfg["mode"] != "surface" else -0.22
    setup_compositor(scene)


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
    print(f"[BLENDER v4] Complete -> {cfg['out']}", flush=True)

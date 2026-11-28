#!/usr/bin/env python3
"""Photorealistic Blender Python (bpy) v3 — Coastal Resort -> Underground Monolithic WWTP X-Ray.

Jared Owen / Animagraffs-inspired architectural engineering cutaway:
- Compatible with BOTH Blender 4.x and Blender 5.x (auto-adapts Sky, AgX Look, use_nodes).
- Auto-detects Laptop GPU (OPTIX -> CUDA -> HIP -> METAL) with OpenImageDenoise & CPU fallback.
- Automatically loads free CC0 Poly Haven HDRI + PBR textures from assets/cc0/ (run
  `python scripts/fetch_cc0_assets.py` once) with rich procedural PBR fallback when offline.
- Detailed architectural & process engineering geometry:
    * Framed coastal resort diorama (PBR lawn, cobblestone walkway, tropical shrubs, bmesh
      curved coastal palm trees with multi-segment arched pinnate fronds & coconuts)
    * Stratified cutaway soil cross-section (topsoil -> sandy loam -> gravel sub-base)
    * Fresnel architectural-ghost resort control pavilion (clearly reveals interior equipment)
    * 3x 10HP Roots blowers (2+1) with motors, silencers, check valves, D114 stainless manifold,
      and glowing SCADA/MCC control cabinet
    * Monolithic concrete tanks with PBR concrete + damp waterline darkening gradient,
      30-degree sludge hoppers, serpentine EQ baffles, submerged mixers, fine-bubble disc
      diffusers, rising aeration bubble plumes, floating K1 MBBR media, clarifier stilling
      well + V-notch effluent weir + access bridge, galvanized handrails, and detailed
      2-stage FRP odor scrubber with sight-glass packing & recirculation loop.

Modes:
  --mode resort_xray  (default: coastal resort diorama cut away to reveal underground plant)
  --mode surface      (realistic coastal resort surface concealing the underground plant)
  --mode anim_reveal  (120-frame GPU animation sweeping & fading surface into X-ray cutaway)

Usage:
  blender --background --python scripts/blender_render_plant.py -- --gpu --mode resort_xray --samples 128 --res 1920x1080 --out output/resort_xray_gpu.png
"""
import json
import math
import os
import random
import sys

import bmesh
import bpy
from mathutils import Euler, Matrix, Vector

REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
CC0_ROOT = os.path.join(REPO_ROOT, "assets", "cc0")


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
    """Create a box-projected PBR material using Poly Haven maps (with procedural fallback)."""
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
        # Subtle large-scale macro variation to eliminate any texture tiling
        macro = nodes.new("ShaderNodeTexNoise")
        macro.inputs["Scale"].default_value = 0.14
        macro.inputs["Detail"].default_value = 4.0
        links.new(geom_tc.outputs["Position"], macro.inputs["Vector"])
        mramp = nodes.new("ShaderNodeValToRGB")
        mramp.color_ramp.elements[0].position = 0.25
        mramp.color_ramp.elements[0].color = (0.80, 0.80, 0.80, 1.0)
        mramp.color_ramp.elements[1].position = 0.78
        mramp.color_ramp.elements[1].color = (1.10, 1.10, 1.10, 1.0)
        links.new(macro.outputs["Fac"], mramp.inputs["Fac"])
        base_col = mix_color_node(nodes, links, "MULTIPLY", 0.55, base_col, mramp.outputs["Color"])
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

    # Optional Z-stratified soil cutaway layers (dark topsoil -> coastal loam -> gravel sub-base)
    if stratified_soil:
        geom = nodes.new("ShaderNodeNewGeometry")
        sep = nodes.new("ShaderNodeSeparateXYZ")
        links.new(geom.outputs["Position"], sep.inputs["Vector"])
        mr = nodes.new("ShaderNodeMapRange")
        mr.inputs["From Min"].default_value = -5.0
        mr.inputs["From Max"].default_value = 0.0
        links.new(sep.outputs["Z"], mr.inputs["Value"])
        sramp = nodes.new("ShaderNodeValToRGB")
        e0 = sramp.color_ramp.elements[0]
        e0.position = 0.0
        e0.color = (0.14, 0.13, 0.12, 1.0)  # compacted gravel sub-base
        e1 = sramp.color_ramp.elements[1]
        e1.position = 0.96
        e1.color = (0.11, 0.08, 0.05, 1.0)  # dark organic topsoil
        em = sramp.color_ramp.elements.new(0.45)
        em.color = (0.34, 0.24, 0.15, 1.0)  # sandy coastal earth layer
        links.new(mr.outputs["Result"], sramp.inputs["Fac"])
        base_col = mix_color_node(nodes, links, "MULTIPLY", 0.72, base_col, sramp.outputs["Color"])

    # Optional realistic damp-concrete wet-line darkening below tank water level
    rough_out = None
    if rough_path:
        rtex = load_img_node(nodes, rough_path, non_color=True)
        links.new(mapping.outputs["Vector"], rtex.inputs["Vector"])
        rmap = nodes.new("ShaderNodeMapRange")
        rmap.inputs["To Min"].default_value = max(0.25, roughness - 0.18)
        rmap.inputs["To Max"].default_value = min(0.98, roughness + 0.14)
        links.new(rtex.outputs["Color"], rmap.inputs["Value"])
        rough_out = rmap.outputs["Result"]
    else:
        set_bsdf_input(bsdf, ["Roughness"], roughness)

    if wet_line_z is not None:
        geom = nodes.new("ShaderNodeNewGeometry")
        sep = nodes.new("ShaderNodeSeparateXYZ")
        links.new(geom.outputs["Position"], sep.inputs["Vector"])
        wmr = nodes.new("ShaderNodeMapRange")
        wmr.inputs["From Min"].default_value = wet_line_z - 0.55
        wmr.inputs["From Max"].default_value = wet_line_z + 0.15
        wmr.inputs["To Min"].default_value = 0.0  # wet below
        wmr.inputs["To Max"].default_value = 1.0  # dry above
        links.new(sep.outputs["Z"], wmr.inputs["Value"])
        wet_col = mix_color_node(nodes, links, "MULTIPLY", 1.0, base_col, (0.48, 0.52, 0.54, 1.0))
        base_col = mix_color_node(nodes, links, "MIX", wmr.outputs["Result"], wet_col, base_col)
        # Wet concrete is glossier
        rmix = nodes.new("ShaderNodeMix")
        rmix.data_type = "FLOAT"
        links.new(wmr.outputs["Result"], rmix.inputs[0])
        rmix.inputs[2].default_value = 0.28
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


def make_fresnel_ghost_mat(name, tint=(0.90, 0.84, 0.72), rim_color=(0.70, 0.88, 1.0), base_opacity=0.14, rim_opacity=0.55):
    """Architectural Fresnel ghost shader: clear head-on so interior gear is crisp, subtle rim on edges."""
    mat = bpy.data.materials.new(name)
    nt = ensure_nodes(mat)
    nodes, links = nt.nodes, nt.links
    nodes.clear()

    out = nodes.new("ShaderNodeOutputMaterial")
    transp = nodes.new("ShaderNodeBsdfTransparent")
    bsdf = nodes.new("ShaderNodeBsdfPrincipled")
    set_bsdf_input(bsdf, ["Base Color"], (*tint, 1.0))
    set_bsdf_input(bsdf, ["Roughness"], 0.18)
    set_bsdf_input(bsdf, ["Emission Color", "Emission"], (*rim_color, 1.0))
    set_bsdf_input(bsdf, ["Emission Strength"], 0.25)

    lw = nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.35

    mr = nodes.new("ShaderNodeMapRange")
    mr.inputs["From Min"].default_value = 0.0
    mr.inputs["From Max"].default_value = 1.0
    mr.inputs["To Min"].default_value = base_opacity
    mr.inputs["To Max"].default_value = rim_opacity

    mix = nodes.new("ShaderNodeMixShader")
    links.new(lw.outputs["Facing"], mr.inputs["Value"])
    links.new(mr.outputs["Result"], mix.inputs["Fac"])
    links.new(transp.outputs["BSDF"], mix.inputs[1])
    links.new(bsdf.outputs["BSDF"], mix.inputs[2])
    links.new(mix.outputs["Shader"], out.inputs["Surface"])
    return mat


def make_water_mat(name, surface_col, volume_col, density=0.45, roughness=0.05, transmission=0.82, ripple=0.08, em_str=0.0):
    """Physically plausible water surface with gentle ripples + volumetric depth absorption."""
    mat = bpy.data.materials.new(name)
    nt = ensure_nodes(mat)
    nodes, links = nt.nodes, nt.links
    bsdf = nodes.get("Principled BSDF")
    out = nodes.get("Material Output")

    tex_coord = nodes.new("ShaderNodeTexCoord")
    noise = nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 5.5
    noise.inputs["Detail"].default_value = 5.0
    noise.inputs["Roughness"].default_value = 0.55
    bump = nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = ripple
    bump.inputs["Distance"].default_value = 0.025
    links.new(tex_coord.outputs["Object"], noise.inputs["Vector"])
    links.new(noise.outputs["Fac"], bump.inputs["Height"])
    links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    set_bsdf_input(bsdf, ["Base Color"], (*surface_col, 1.0))
    set_bsdf_input(bsdf, ["Roughness"], roughness)
    set_bsdf_input(bsdf, ["IOR"], 1.333)
    set_bsdf_input(bsdf, ["Transmission Weight", "Transmission"], transmission)
    set_bsdf_input(bsdf, ["Alpha"], 0.94 if transmission > 0.4 else 0.97)
    if em_str > 0:
        set_bsdf_input(bsdf, ["Emission Color", "Emission"], (*surface_col, 1.0))
        set_bsdf_input(bsdf, ["Emission Strength"], em_str)

    # Volumetric absorption gives realistic murky vs crystal-clear depth in Cycles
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
    # Add bolted flange rings at interior elbow joints
    if flange_mat and len(pts) >= 2:
        for i in range(len(pts) - 1):
            p0, p1 = Vector(pts[i]), Vector(pts[i + 1])
            d = p1 - p0
            if d.length > 0.8:
                mid = p0 + d * 0.12
                q = Vector((0, 0, 1)).rotation_difference(d.normalized())
                add_cyl(f"{name}_fl{i}", tuple(mid), r * 1.48, 0.06, flange_mat, rot=q.to_euler(), verts=16)
    return obj


def add_handrail(name, pts, mat, height=1.05):
    """Add industrial galvanized safety handrail with posts, top rail, and mid rail."""
    top_pts = [(p[0], p[1], p[2] + height) for p in pts]
    mid_pts = [(p[0], p[1], p[2] + height * 0.52) for p in pts]
    add_pipe(f"{name}_top", top_pts, 0.028, mat)
    add_pipe(f"{name}_mid", mid_pts, 0.020, mat)
    for idx in range(len(pts) - 1):
        p0, p1 = Vector(pts[idx]), Vector(pts[idx + 1])
        seg_len = (p1 - p0).length
        n_posts = max(1, int(seg_len / 1.8))
        for k in range(n_posts + 1):
            if idx > 0 and k == 0:
                continue
            p = p0.lerp(p1, k / n_posts)
            add_cyl(f"{name}_p{idx}_{k}", (p.x, p.y, p.z + height * 0.5), 0.024, height, mat, verts=10)


def build_realistic_palm_mesh(name, scale, seed, mat_trunk, mat_leaf, mat_coconut):
    """Build a realistic curved coastal palm tree using bmesh (ringed trunk + arched pinnate fronds)."""
    rng = random.Random(seed)
    h = 5.8 * scale
    lean_ang = rng.uniform(0, math.pi * 2)
    lean_mag = rng.uniform(0.65, 1.25) * scale

    # 1. Curved segmented ringed trunk
    bm_t = bmesh.new()
    n_rings = 16
    ring_verts = 12
    prev_ring = None
    crown_pos = Vector((0, 0, h))
    for i in range(n_rings + 1):
        t = i / n_rings
        curve = (t ** 1.7) * lean_mag
        cx = math.cos(lean_ang) * curve
        cy = math.sin(lean_ang) * curve
        cz = t * h
        # Slight ring ridges every segment for realistic palm trunk texture
        base_r = (0.26 * (1.0 - 0.48 * t) + 0.06 * ((1.0 - t) ** 3)) * scale
        ridge = 1.07 if (i % 2 == 1 and 0 < i < n_rings) else 1.0
        r = base_r * ridge
        ring = []
        for k in range(ring_verts):
            a = (k / ring_verts) * math.pi * 2
            v = bm_t.verts.new((cx + math.cos(a) * r, cy + math.sin(a) * r, cz))
            ring.append(v)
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
    for poly in t_mesh.polygons:
        poly.use_smooth = True
    t_mesh.materials.append(mat_trunk)

    # 2. 14 Arched multi-segment pinnate palm fronds (V-folded leaflets along curved spine!)
    bm_f = bmesh.new()
    n_fronds = 14
    for f in range(n_fronds):
        az = (f / n_fronds) * math.pi * 2 + rng.uniform(-0.18, 0.18)
        tier = f % 3  # lower, mid, upper crown tiers
        frond_len = rng.uniform(2.6, 3.4) * scale * (1.0 - tier * 0.10)
        up_lift = (0.28 + tier * 0.24) * frond_len
        droop = (0.72 - tier * 0.18) * frond_len
        dir_xy = Vector((math.cos(az), math.sin(az), 0.0))
        side_xy = Vector((-math.sin(az), math.cos(az), 0.0))

        # Spine ribs + individual pinnate leaflet blades
        n_segs = 11
        spine_pts = []
        for s in range(n_segs + 1):
            u = s / n_segs
            z_off = up_lift * math.sin(u * math.pi * 0.65) - droop * (u ** 2.1)
            pt = crown_pos + dir_xy * (u * frond_len) + Vector((0, 0, z_off))
            spine_pts.append(pt)

        # Create leaflet blades on both left and right sides along the frond spine
        for s in range(1, n_segs):
            u = s / n_segs
            p0 = spine_pts[s]
            p1 = spine_pts[s + 1]
            tang = (p1 - p0).normalized()
            # Envelope: longest leaflets near middle of frond, tapered at base & tip
            env = math.sin(u * math.pi) ** 0.75
            leaf_len = 0.78 * scale * env
            leaf_w = 0.095 * scale * (0.55 + 0.45 * env)
            for side in (-1.0, 1.0):
                # Slight forward sweep + natural downward V-droop of coastal palm leaflets
                tip = p0 + side_xy * (side * leaf_len * 0.82) + tang * (leaf_len * 0.36) + Vector((0, 0, -leaf_len * 0.44))
                mid_base = p0 + tang * leaf_w
                mid_outer = p0.lerp(tip, 0.55) + Vector((0, 0, 0.06 * scale))
                v0 = bm_f.verts.new(p0)
                v1 = bm_f.verts.new(mid_base)
                v2 = bm_f.verts.new(tip)
                v3 = bm_f.verts.new(mid_outer)
                try:
                    bm_f.faces.new((v0, v1, v2, v3))
                except ValueError:
                    pass

    f_mesh = bpy.data.meshes.new(f"{name}_fronds_m")
    bm_f.to_mesh(f_mesh)
    bm_f.free()
    for poly in f_mesh.polygons:
        poly.use_smooth = True
    f_mesh.materials.append(mat_leaf)

    return t_mesh, f_mesh, crown_pos


def add_palm_tree(name, x, y, z, scale, seed, mat_trunk, mat_leaf, mat_coconut):
    t_mesh, f_mesh, crown_pos = build_realistic_palm_mesh(name, scale, seed, mat_trunk, mat_leaf, mat_coconut)
    t_obj = bpy.data.objects.new(f"{name}_Trunk", t_mesh)
    t_obj.location = (x, y, z)
    bpy.context.collection.objects.link(t_obj)

    f_obj = bpy.data.objects.new(f"{name}_Fronds", f_mesh)
    f_obj.location = (x, y, z)
    bpy.context.collection.objects.link(f_obj)

    # Cluster of 4 coconuts tucked neatly under the frond crown
    for c in range(4):
        ang = (c / 4.0) * math.pi * 2 + 0.4
        cx = x + crown_pos.x + math.cos(ang) * 0.22 * scale
        cy = y + crown_pos.y + math.sin(ang) * 0.22 * scale
        cz = z + crown_pos.z - 0.26 * scale
        bpy.ops.mesh.primitive_uv_sphere_add(segments=10, ring_count=8, radius=0.14 * scale, location=(cx, cy, cz))
        coco = bpy.context.active_object
        coco.name = f"{name}_Coco{c}"
        coco.scale = (1.0, 1.0, 1.2)
        coco.data.materials.append(mat_coconut)


def add_resort_shrub(name, x, y, z, radius, seed, mat_foliage):
    """Organic coastal resort hedge/shrub cluster."""
    rng = random.Random(seed)
    bm = bmesh.new()
    for k in range(5):
        off = Vector((rng.uniform(-radius * 0.45, radius * 0.45), rng.uniform(-radius * 0.45, radius * 0.45), rng.uniform(0.0, radius * 0.35)))
        r = radius * rng.uniform(0.55, 0.85)
        ret = bmesh.ops.create_icosphere(bm, subdivisions=2, radius=r, matrix=Matrix.Translation(off))
        for v in ret["verts"]:
            v.co += Vector((rng.uniform(-0.08, 0.08), rng.uniform(-0.08, 0.08), rng.uniform(-0.06, 0.08))) * r * 2.5
    mesh = bpy.data.meshes.new(f"{name}_m")
    bm.to_mesh(mesh)
    bm.free()
    for p in mesh.polygons:
        p.use_smooth = True
    mesh.materials.append(mat_foliage)
    obj = bpy.data.objects.new(name, mesh)
    obj.location = (x, y, z + radius * 0.45)
    bpy.context.collection.objects.link(obj)
    return obj


def add_detailed_blower(name, x, y, z, mat_body, mat_motor, mat_guard, mat_steel, mat_concrete_pad):
    """Detailed 10HP Roots blower package on concrete inertia pad."""
    # Concrete inertia pad
    add_box(f"{name}_Pad", x, y, z + 0.10, 1.55, 1.25, 0.20, mat_concrete_pad, bevel=0.02)
    # Blower twin-lobe casing
    add_cyl(f"{name}_Casing", (x, y - 0.18, z + 0.62), 0.34, 0.72, mat_body, rot=(0, math.pi * 0.5, 0), verts=24)
    # Electric motor with side mount
    add_cyl(f"{name}_Motor", (x, y + 0.32, z + 0.56), 0.24, 0.76, mat_motor, rot=(0, math.pi * 0.5, 0), verts=20)
    # Belt guard housing
    add_box(f"{name}_Belt", x - 0.42, y + 0.07, z + 0.58, 0.16, 0.78, 0.46, mat_guard, bevel=0.02)
    # Vertical intake silencer drum
    add_cyl(f"{name}_Silencer", (x + 0.22, y - 0.18, z + 1.18), 0.20, 0.68, mat_steel, verts=20)
    # Discharge check valve & vertical riser to overhead manifold
    add_cyl(f"{name}_Riser", (x - 0.12, y - 0.18, z + 1.16), 0.09, 0.64, mat_steel, verts=16)
    add_cyl(f"{name}_Flange", (x - 0.12, y - 0.18, z + 1.25), 0.15, 0.05, mat_guard, verts=16)


def add_detailed_scrubber(name, x, y, z, mat_frp, mat_glass, mat_packing, mat_pipe, mat_concrete_pad, mat_motor):
    """Detailed 2-Stage FRP Packed-Bed Odor Scrubber with sight window, recirculation loop & exhaust stack."""
    # Base plinth
    add_box(f"{name}_Pad", x, y, z + 0.15, 2.5, 2.5, 0.30, mat_concrete_pad, bevel=0.03)
    # Lower sump cylinder
    add_cyl(f"{name}_Sump", (x, y, z + 0.95), 0.96, 1.35, mat_frp, verts=32)
    # Clear cutaway sight-glass mid-section revealing Pall-ring packed bed!
    add_cyl(f"{name}_SightGlass", (x, y, z + 2.25), 0.95, 1.25, mat_glass, verts=32)
    add_cyl(f"{name}_PackingCore", (x, y, z + 2.25), 0.84, 1.12, mat_packing, verts=28)
    # Upper mist-eliminator housing
    add_cyl(f"{name}_Upper", (x, y, z + 3.45), 0.96, 1.15, mat_frp, verts=32)
    # Bolted flange rings
    for fz in (0.34, 1.62, 2.88, 4.02):
        add_cyl(f"{name}_Flange_{fz:.2f}", (x, y, z + fz), 1.08, 0.08, mat_pipe, verts=32)
    # Conical top reducer + exhaust stack + weather rain cap
    bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=0.96, radius2=0.34, depth=0.65, location=(x, y, z + 4.35))
    cone = bpy.context.active_object
    cone.name = f"{name}_Cone"
    cone.data.materials.append(mat_frp)
    add_cyl(f"{name}_Stack", (x, y, z + 5.25), 0.32, 1.25, mat_frp, verts=24)
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=0.52, radius2=0.05, depth=0.22, location=(x, y, z + 6.02))
    cap = bpy.context.active_object
    cap.name = f"{name}_RainCap"
    cap.data.materials.append(mat_pipe)
    # Side recirculation pump & spray header loop
    add_cyl(f"{name}_Pump", (x + 1.35, y - 0.45, z + 0.48), 0.18, 0.55, mat_motor, rot=(0, math.pi * 0.5, 0), verts=16)
    add_pipe(
        f"{name}_Recirc",
        [
            (x + 0.92, y - 0.45, z + 0.50),
            (x + 1.35, y - 0.45, z + 0.50),
            (x + 1.35, y - 0.45, z + 3.25),
            (x + 0.88, y - 0.45, z + 3.25),
        ],
        0.07,
        mat_pipe,
    )


def scatter_instanced_mesh(prefix, mesh, locations, scales=None, rotations=None):
    """Ultra-fast VRAM-friendly instancing for hundreds of MBBR media & aeration bubbles."""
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


def build_scene(mode="resort_xray", frames=120):
    clear_scene()
    manifest = load_cc0_manifest()
    xray = mode in ("resort_xray", "anim_reveal")
    rng = random.Random(42)

    L, B, D = 34.2, 16.2, 4.5
    cx0, cy0 = L * 0.5, B * 0.5
    bx = lambda x: x - cx0
    by = lambda y: cy0 - y

    # 1. Calibrated Physical Coastal Daylight Environment (CC0 Poly Haven HDRI or Physical Sky)
    world = bpy.data.worlds.new("CoastalResortWorld")
    bpy.context.scene.world = world
    nt_w = ensure_nodes(world)
    wnodes, wlinks = nt_w.nodes, nt_w.links
    wnodes.clear()

    w_out = wnodes.new("ShaderNodeOutputWorld")
    bg_light = wnodes.new("ShaderNodeBackground")
    hdri_file = cc0_path((manifest.get("hdri_coastal") or {}).get("file"))

    if hdri_file:
        print(f"[BLENDER v3] Loaded CC0 Poly Haven HDRI: {os.path.basename(hdri_file)}", flush=True)
        tc = wnodes.new("ShaderNodeTexCoord")
        mp = wnodes.new("ShaderNodeMapping")
        mp.inputs["Rotation"].default_value = (0.0, 0.0, math.radians(118))
        env = wnodes.new("ShaderNodeTexEnvironment")
        env.image = bpy.data.images.load(hdri_file, check_existing=True)
        wlinks.new(tc.outputs["Generated"], mp.inputs["Vector"])
        wlinks.new(mp.outputs["Vector"], env.inputs["Vector"])
        wlinks.new(env.outputs["Color"], bg_light.inputs["Color"])
        bg_light.inputs["Strength"].default_value = 0.62 if xray else 0.90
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
        # Blender 5.x MULTIPLE_SCATTERING is physically scaled (~6-8x brighter than 4.x)
        bg_light.inputs["Strength"].default_value = 0.08 if sky.sky_type == "MULTIPLE_SCATTERING" else 0.45

    if xray:
        # Clean Animagraffs/Jared Owen dark architectural slate studio backdrop for camera rays
        # while the HDRI/Sky provides 100% realistic sunlight & sky reflections on the diorama!
        lp = wnodes.new("ShaderNodeLightPath")
        bg_cam = wnodes.new("ShaderNodeBackground")
        bg_cam.inputs["Color"].default_value = (0.018, 0.032, 0.052, 1.0)
        bg_cam.inputs["Strength"].default_value = 1.0
        wmix = wnodes.new("ShaderNodeMixShader")
        wlinks.new(lp.outputs["Is Camera Ray"], wmix.inputs["Fac"])
        wlinks.new(bg_light.outputs["Background"], wmix.inputs[1])
        wlinks.new(bg_cam.outputs["Background"], wmix.inputs[2])
        wlinks.new(wmix.outputs["Shader"], w_out.inputs["Surface"])
    else:
        wlinks.new(bg_light.outputs["Background"], w_out.inputs["Surface"])

    # Dedicated Raking Coastal Key Sun for crisp architectural shadows on concrete & palms
    sun_data = bpy.data.lights.new("CoastalSun", type="SUN")
    sun_data.energy = 3.2 if xray else 3.8
    sun_data.angle = math.radians(1.1)
    sun_data.color = (1.0, 0.94, 0.84)
    sun_obj = bpy.data.objects.new("CoastalSun", sun_data)
    bpy.context.collection.objects.link(sun_obj)
    sun_obj.rotation_euler = (math.radians(54), math.radians(10), math.radians(-38))

    # Subtle cool grazing fill light on the front cutaway cross-section (NO washout!)
    if xray:
        fill_data = bpy.data.lights.new("CutawayRim", type="AREA")
        fill_data.energy = 1400
        fill_data.size = 24
        fill_data.color = (0.65, 0.88, 1.0)
        fill_obj = bpy.data.objects.new("CutawayRim", fill_data)
        bpy.context.collection.objects.link(fill_obj)
        fill_obj.location = (-12, -26, 7.5)
        fill_obj.rotation_euler = (Vector((0, 0, -2.2)) - fill_obj.location).to_track_quat("-Z", "Y").to_euler()

    # 2. PBR Materials (CC0 Poly Haven maps with realistic wet-line & Fresnel ghost shaders)
    grass_maps = (manifest.get("tex_grass") or {}).get("maps")
    conc_maps = (manifest.get("tex_concrete") or {}).get("maps")
    soil_maps = (manifest.get("tex_soil") or {}).get("maps")
    stone_maps = (manifest.get("tex_stone") or {}).get("maps")

    mat_grass = make_pbr_material(
        "ResortGrassPBR",
        maps=grass_maps,
        fallback_a=(0.14, 0.34, 0.08),
        fallback_b=(0.06, 0.20, 0.04),
        tint=(0.68, 0.95, 0.56),
        scale=0.18,
        roughness=0.88,
        normal_str=0.85,
    )
    mat_soil = make_pbr_material(
        "CutawaySoilPBR",
        maps=soil_maps,
        fallback_a=(0.28, 0.19, 0.12),
        fallback_b=(0.14, 0.09, 0.06),
        tint=(0.82, 0.72, 0.62),
        scale=0.25,
        roughness=0.94,
        normal_str=0.95,
        stratified_soil=True,
    )
    mat_walkway = make_pbr_material(
        "ResortStoneWalkwayPBR",
        maps=stone_maps,
        fallback_a=(0.62, 0.58, 0.52),
        fallback_b=(0.45, 0.42, 0.38),
        tint=(0.88, 0.85, 0.78),
        scale=0.35,
        roughness=0.78,
        normal_str=0.80,
    )
    mat_concrete = make_pbr_material(
        "MonolithConcretePBR",
        maps=conc_maps,
        fallback_a=(0.44, 0.47, 0.50),
        fallback_b=(0.28, 0.31, 0.34),
        tint=(0.56, 0.59, 0.62),
        scale=0.32,
        roughness=0.76,
        normal_str=0.72,
        wet_line_z=-0.45,
    )
    mat_concrete_dark = make_pbr_material(
        "ConcreteHopperPBR",
        maps=conc_maps,
        fallback_a=(0.24, 0.28, 0.32),
        fallback_b=(0.15, 0.18, 0.21),
        tint=(0.34, 0.38, 0.42),
        scale=0.38,
        roughness=0.82,
        normal_str=0.75,
    )
    mat_pad = make_pbr_material(
        "ConcretePadPBR",
        maps=conc_maps,
        fallback_a=(0.48, 0.50, 0.52),
        fallback_b=(0.34, 0.36, 0.38),
        tint=(0.62, 0.64, 0.66),
        scale=0.45,
        roughness=0.74,
        normal_str=0.55,
    )

    # Architectural Pavilion (Fresnel Ghost in xray mode -> reveals interior blowers cleanly!)
    if xray:
        mat_stucco = make_fresnel_ghost_mat("PavilionStuccoGhost", tint=(0.85, 0.82, 0.76), rim_color=(0.70, 0.90, 1.0), base_opacity=0.07, rim_opacity=0.42)
        mat_terracotta = make_fresnel_ghost_mat("TerracottaRoofGhost", tint=(0.62, 0.24, 0.14), rim_color=(0.95, 0.52, 0.30), base_opacity=0.14, rim_opacity=0.58)
        mat_window = make_fresnel_ghost_mat("PavilionWindowGhost", tint=(0.12, 0.35, 0.48), rim_color=(0.55, 0.88, 1.0), base_opacity=0.12, rim_opacity=0.45)
    else:
        mat_stucco = make_pbr_material("PavilionStucco", maps=conc_maps, tint=(0.86, 0.82, 0.73), scale=0.4, roughness=0.68, normal_str=0.35)
        mat_terracotta = make_simple_pbr("TerracottaRoof", (0.48, 0.17, 0.09), roughness=0.52)
        mat_window = make_simple_pbr("PavilionWindow", (0.08, 0.18, 0.26), roughness=0.06, metallic=0.15, transmission=0.65)

    # Vegetation
    mat_trunk = make_simple_pbr("PalmTrunkBark", (0.24, 0.18, 0.13), roughness=0.92)
    mat_palm_leaf = make_simple_pbr("PalmFrondLeaf", (0.07, 0.24, 0.05), roughness=0.55, coat=0.18)
    mat_shrub = make_simple_pbr("ResortShrub", (0.05, 0.20, 0.04), roughness=0.78)
    mat_coconut = make_simple_pbr("Coconut", (0.20, 0.12, 0.05), roughness=0.65)

    # Industrial Metals, Equipment & Piping
    mat_glass_cut = make_simple_pbr("CutawayAcrylic", (0.85, 0.95, 1.0), roughness=0.03, alpha=0.14, transmission=0.92)
    mat_trim_dark = make_simple_pbr("FrameTrimDark", (0.08, 0.10, 0.13), roughness=0.35, metallic=0.75)
    mat_galv = make_simple_pbr("GalvSteel", (0.58, 0.62, 0.66), roughness=0.32, metallic=0.88)
    mat_handrail = make_simple_pbr("SafetyYellowRail", (0.82, 0.62, 0.05), roughness=0.34, metallic=0.35)
    mat_air_pipe = make_simple_pbr("AirPipeD114", (0.10, 0.56, 0.88), roughness=0.22, metallic=0.72, coat=0.25)
    mat_ras = make_simple_pbr("RASPipe", (0.88, 0.62, 0.06), roughness=0.28, metallic=0.55)
    mat_blower = make_simple_pbr("Blower10HP", (0.04, 0.34, 0.74), roughness=0.26, metallic=0.72, coat=0.30)
    mat_motor = make_simple_pbr("ElectricMotor", (0.14, 0.18, 0.24), roughness=0.35, metallic=0.82)
    mat_frp = make_simple_pbr("OdorScrubberFRP", (0.04, 0.46, 0.36), roughness=0.28, metallic=0.15, coat=0.35)
    mat_packing = make_simple_pbr("ScrubberPacking", (0.72, 0.78, 0.75), roughness=0.65)
    mat_mcc = make_simple_pbr("MCCCabinet", (0.64, 0.67, 0.70), roughness=0.38, metallic=0.45)
    mat_hmi = make_simple_pbr("SCADAScreen", (0.08, 0.72, 0.95), roughness=0.15, emission=(0.10, 0.78, 1.0), em_str=3.5)
    mat_mbbr_media = make_simple_pbr("MBBR_K1_Media", (0.88, 0.92, 0.90), roughness=0.42)
    mat_bubble = make_simple_pbr("AirBubble", (0.85, 0.97, 1.0), roughness=0.08, emission=(0.55, 0.92, 1.0), em_str=1.6, alpha=0.85)
    mat_diffuser = make_simple_pbr("DiffuserDisc", (0.12, 0.14, 0.16), roughness=0.60)
    mat_studio_floor = make_simple_pbr("StudioPlinthFloor", (0.025, 0.038, 0.055), roughness=0.48, metallic=0.12)

    # Process-Accurate Water Shaders (Volumetric Absorption = realistic depth!)
    water_mats = {
        "anaerobic": make_water_mat("W_Anaerobic", (0.24, 0.15, 0.07), (0.14, 0.08, 0.03), density=1.35, roughness=0.12, transmission=0.28, ripple=0.05),
        "grease": make_water_mat("W_Grease", (0.42, 0.26, 0.08), (0.28, 0.16, 0.04), density=1.10, roughness=0.10, transmission=0.35, ripple=0.06),
        "eq": make_water_mat("W_EQ", (0.50, 0.34, 0.12), (0.36, 0.22, 0.07), density=0.85, roughness=0.08, transmission=0.46, ripple=0.09),
        "anoxic": make_water_mat("W_Anoxic", (0.06, 0.42, 0.48), (0.03, 0.28, 0.34), density=0.62, roughness=0.06, transmission=0.68, ripple=0.08),
        "mbbr": make_water_mat("W_MBBR", (0.05, 0.64, 0.50), (0.03, 0.45, 0.36), density=0.42, roughness=0.07, transmission=0.76, ripple=0.14, em_str=0.08 if xray else 0.0),
        "clarifier": make_water_mat("W_Clarifier", (0.08, 0.58, 0.84), (0.05, 0.42, 0.68), density=0.22, roughness=0.03, transmission=0.90, ripple=0.03, em_str=0.06 if xray else 0.0),
        "clean": make_water_mat("W_Clean", (0.12, 0.74, 0.92), (0.08, 0.58, 0.82), density=0.16, roughness=0.02, transmission=0.94, ripple=0.03, em_str=0.10 if xray else 0.0),
        "sludge": make_water_mat("W_Sludge", (0.18, 0.11, 0.05), (0.10, 0.06, 0.02), density=1.80, roughness=0.18, transmission=0.12, ripple=0.04),
    }

    # 3. Framed Coastal Resort Diorama Block (Clean Architectural Earth Cutaway!)
    soil_depth = D + 0.65
    if xray:
        # Neat framed architectural cutaway block extending cleanly behind, left & right of plant
        pad_back = 12.5
        pad_side = 9.0
        # Grass turf cap on top of soil block
        add_box("LawnBack", 0, cy0 + pad_back * 0.5 + 0.45, -0.04, L + pad_side * 2 + 1.0, pad_back, 0.16, mat_grass, bevel=0.02)
        add_box("LawnLeft", -cx0 - pad_side * 0.5 - 0.45, 0, -0.04, pad_side, B + 0.9, 0.16, mat_grass, bevel=0.02)
        add_box("LawnRight", cx0 + pad_side * 0.5 + 0.45, 0, -0.04, pad_side, B + 0.9, 0.16, mat_grass, bevel=0.02)
        # Stratified Cutaway Earth Cross-Section underneath the lawn
        add_box("SoilBack", 0, cy0 + pad_back * 0.5 + 0.45, -soil_depth * 0.5 - 0.12, L + pad_side * 2 + 1.0, pad_back, soil_depth, mat_soil, bevel=0.02)
        add_box("SoilLeft", -cx0 - pad_side * 0.5 - 0.45, 0, -soil_depth * 0.5 - 0.12, pad_side, B + 0.9, soil_depth, mat_soil, bevel=0.02)
        add_box("SoilRight", cx0 + pad_side * 0.5 + 0.45, 0, -soil_depth * 0.5 - 0.12, pad_side, B + 0.9, soil_depth, mat_soil, bevel=0.02)
        # Sleek dark studio floor beneath the architectural cutaway block
        add_box("StudioFloor", 0, 0, -soil_depth - 0.18, 240, 240, 0.10, mat_studio_floor, bevel=0)
    else:
        pad_outer = 45.0
        add_box("LawnBack", 0, cy0 + pad_outer * 0.5 + 0.4, -0.04, L + pad_outer * 2, pad_outer, 0.16, mat_grass, bevel=0)
        add_box("LawnLeft", -cx0 - pad_outer * 0.5 - 0.4, 0, -0.04, pad_outer, B + 0.8, 0.16, mat_grass, bevel=0)
        add_box("LawnRight", cx0 + pad_outer * 0.5 + 0.4, 0, -0.04, pad_outer, B + 0.8, 0.16, mat_grass, bevel=0)
        add_box("LawnFront", 0, -cy0 - pad_outer * 0.5 - 0.4, -0.04, L + pad_outer * 2, pad_outer, 0.16, mat_grass, bevel=0)
        add_box("HiddenTopLawn", bx(24.8), by(8.1), 0.04, 18.4, B - 0.3, 0.16, mat_grass, bevel=0.02)

    # Cobblestone Resort Walkway + Stone Curbs
    add_box("ResortWalkway", 0, cy0 + 2.8, 0.05, L + 16.5, 2.5, 0.09, mat_walkway, bevel=0.02)
    add_box("WalkwayCurbN", 0, cy0 + 4.12, 0.07, L + 16.5, 0.18, 0.12, mat_pad, bevel=0.02)
    add_box("WalkwayCurbS", 0, cy0 + 1.48, 0.07, L + 16.5, 0.18, 0.12, mat_pad, bevel=0.02)

    # Realistic Curved Coastal Palm Trees + Tropical Resort Shrubs
    palm_specs = [
        (-cx0 - 4.4, cy0 + 5.8, 1.15, 101),
        (-cx0 - 6.2, -1.8, 1.02, 102),
        (cx0 + 4.5, cy0 + 5.6, 1.18, 103),
        (cx0 + 6.0, -2.6, 0.96, 104),
        (-2.5, cy0 + 7.2, 1.10, 105),
        (10.5, cy0 + 6.8, 1.05, 106),
    ]
    for idx, (px, py, psc, pseed) in enumerate(palm_specs):
        add_palm_tree(f"Palm_{idx}", px, py, 0.02, psc, pseed, mat_trunk, mat_palm_leaf, mat_coconut)

    shrub_specs = [
        (-cx0 - 2.6, cy0 + 4.9, 0.85, 201),
        (-cx0 - 5.4, cy0 + 1.2, 0.75, 202),
        (-cx0 - 3.2, -5.2, 0.80, 203),
        (cx0 + 2.8, cy0 + 4.9, 0.90, 204),
        (cx0 + 4.2, cy0 + 0.8, 0.78, 205),
        (cx0 + 3.4, -5.5, 0.82, 206),
        (2.8, cy0 + 5.1, 0.85, 207),
        (6.4, cy0 + 5.0, 0.75, 208),
        (-10.2, cy0 + 5.2, 0.82, 209),
    ]
    for idx, (sx, sy, sr, sseed) in enumerate(shrub_specs):
        add_resort_shrub(f"Shrub_{idx}", sx, sy, 0.02, sr, sseed, mat_shrub)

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
    # Front cutaway curb + crystal acrylic viewing pane with sleek dark perimeter mullions
    add_box("WallFrontCurb", 0, by(15.8), -D + 0.30, L, wt, 0.60, mat_concrete)
    add_box("WallFrontGlass", 0, by(15.8), -D * 0.43, L - 0.4, 0.06, D - 0.68, mat_glass_cut, bevel=0)
    add_box("FrontGlassTopTrim", 0, by(15.8), -0.06, L + 0.1, 0.14, 0.10, mat_trim_dark, bevel=0.01)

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
                # Central flocculation stilling well + galvanized bridge + perimeter effluent weir trough!
                add_cyl(f"{code}_Well", (tx, ty, -D * 0.34), 0.62, D * 0.52, mat_air_pipe, verts=28)
                add_box(f"{code}_Bridge", tx, ty, 0.06, w - 0.3, 0.72, 0.10, mat_galv, bevel=0.01)
                add_handrail(f"{code}_BrRailN", [(tx - w * 0.44, ty + 0.32, 0.10), (tx + w * 0.44, ty + 0.32, 0.10)], mat_handrail, height=0.95)
                # Perimeter stainless effluent weir troughs near water surface
                wz = -0.52
                add_box(f"{code}_WeirN", tx, ty + h * 0.42, wz, w - 0.7, 0.22, 0.26, mat_galv, bevel=0.01)
                add_box(f"{code}_WeirS", tx, ty - h * 0.42, wz, w - 0.7, 0.22, 0.26, mat_galv, bevel=0.01)
                # Settled sludge blanket cone at hopper floor
                add_cyl(f"{code}_SludgeBlanket", (tx, ty, -D + 0.32), 0.95, 0.36, water_mats["sludge"], verts=20)

        wh = D - 0.52
        add_box(f"{code}_Water", tx, ty, -D + wh * 0.5 + 0.04, w - 0.32, h - 0.32, wh, water_mats[zone], bevel=0)

    # EQ Serpentine Concrete Baffles + Submersible Transfer Pump
    add_box("EQ_Baffle1", bx(19.4), by(3.1), -D * 0.5, 6.8, 0.22, D - 0.12, mat_concrete)
    add_box("EQ_Baffle2", bx(21.0), by(5.8), -D * 0.5, 6.8, 0.22, D - 0.12, mat_concrete)
    add_cyl("EQ_Pump1", (bx(17.2), by(7.2), -D + 0.45), 0.26, 0.68, mat_motor, verts=18)
    add_pipe("EQ_TransferPipe", [(bx(17.2), by(7.2), -D + 0.75), (bx(17.2), by(7.2), -0.25), (bx(13.6), by(7.2), -0.25), (bx(13.6), by(10.8), -0.25), (bx(13.6), by(10.8), -2.2)], 0.11, mat_galv, mat_trim_dark)

    # Anoxic Submerged Propeller Mixer on Vertical Guide Rail
    add_cyl("Anoxic_GuideRail", (bx(13.4), by(12.8), -D * 0.5), 0.045, D, mat_galv, verts=12)
    add_cyl("Anoxic_Mixer", (bx(13.6), by(12.8), -D + 1.35), 0.22, 0.68, mat_motor, rot=(0, math.pi * 0.5, 0), verts=18)

    # Fine-Bubble Disc Diffuser Grids + Rising Bubble Plumes + Floating K1 MBBR Media!
    bpy.ops.mesh.primitive_cylinder_add(vertices=10, radius=0.085, depth=0.07)
    k1_obj = bpy.context.active_object
    k1_mesh = k1_obj.data
    k1_mesh.materials.append(mat_mbbr_media)
    bpy.data.objects.remove(k1_obj)

    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.055)
    bub_obj = bpy.context.active_object
    bub_mesh = bub_obj.data
    bub_mesh.materials.append(mat_bubble)
    bpy.data.objects.remove(bub_obj)

    mbbr_locs, mbbr_rots = [], []
    bub_locs, bub_scales = [], []
    # Populate visible aeration zones (TK-05A/B/C/E + TK-03 EQ air scouring)
    aeration_zones = [
        ("TK-05A", 11.6, 15.6, 0.8, 8.2, True),
        ("TK-05E", 0.8, 10.8, 6.2, 8.2, True),
        ("TK-03", 16.5, 23.8, 0.9, 8.0, False),
    ]
    for zname, x0, x1, y0, y1, has_k1 in aeration_zones:
        # Bottom stainless air lateral + rubber membrane disc diffusers
        mid_y = (y0 + y1) * 0.5
        add_pipe(f"{zname}_DiffHeader", [(bx(x0 + 0.4), by(mid_y), -D + 0.25), (bx(x1 - 0.4), by(mid_y), -D + 0.25)], 0.055, mat_air_pipe)
        nx = max(2, int((x1 - x0) / 1.6))
        for ix in range(nx):
            dx = x0 + 0.7 + ix * ((x1 - x0 - 1.4) / max(1, nx - 1))
            for dy_off in (-0.75, 0.75):
                dy = max(y0 + 0.4, min(y1 - 0.4, mid_y + dy_off))
                add_cyl(f"{zname}_Disc_{ix}_{dy_off:.1f}", (bx(dx), by(dy), -D + 0.30), 0.16, 0.05, mat_diffuser, verts=14)
                # Rising bubble plume above each diffuser
                for b in range(7):
                    bz = -D + 0.45 + rng.uniform(0.0, D - 1.15)
                    spread = 0.06 + ((bz + D) / D) * 0.32
                    bub_locs.append((bx(dx) + rng.uniform(-spread, spread), by(dy) + rng.uniform(-spread, spread), bz))
                    bub_scales.append(rng.uniform(0.65, 1.35))
        if has_k1:
            for _ in range(110):
                mbbr_locs.append((bx(rng.uniform(x0, x1)), by(rng.uniform(y0, y1)), rng.uniform(-1.35, -0.58)))
                mbbr_rots.append((rng.uniform(0, 3.14), rng.uniform(0, 3.14), rng.uniform(0, 3.14)))

    scatter_instanced_mesh("K1", k1_mesh, mbbr_locs, rotations=mbbr_rots)
    scatter_instanced_mesh("Bub", bub_mesh, bub_locs, scales=bub_scales)

    # Top Concrete Equipment Deck, Safety Handrails & Detailed Mechanical Equipment
    add_box("TopDeck", bx(8.2), by(4.2), 0.14, 15.8, 7.8, 0.28, mat_concrete, bevel=0.03)
    # Industrial yellow safety handrails along exposed tank inspection walkways
    add_handrail("RailBack", [(bx(16.2), by(0.55), 0.02), (bx(33.6), by(0.55), 0.02)], mat_handrail, height=1.05)
    add_handrail("RailMid", [(bx(16.2), by(8.55), 0.02), (bx(24.2), by(8.55), 0.02)], mat_handrail, height=1.05)

    # 3x Detailed 10HP Roots Blowers (2 Duty + 1 Standby) + SCADA MCC Panel inside Pavilion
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
        )
    # MCC Electrical Panel with Glowing SCADA HMI Screen on pavilion back wall
    add_box("MCC_Cabinet", bx(12.2), by(2.1), 1.35, 2.2, 0.65, 2.15, mat_mcc, bevel=0.02)
    add_box("SCADA_HMI", bx(12.2), by(2.45), 1.65, 0.72, 0.06, 0.48, mat_hmi, bevel=0.01)

    # Detailed 2-Stage FRP Odor Scrubber Tower + Overhead Foul-Air Ducts
    add_detailed_scrubber("OdorScrubber", bx(26.8), by(2.0), 0.02, mat_frp, mat_glass_cut, mat_packing, mat_galv, mat_pad, mat_motor)
    add_pipe(
        "OdorDuctMain",
        [(bx(20.0), by(2.2), -0.35), (bx(20.0), by(2.2), 1.55), (bx(25.9), by(2.0), 1.55)],
        0.18,
        mat_frp,
        mat_galv,
    )
    add_pipe(
        "OdorDuctAnaerobic",
        [(bx(31.2), by(2.2), -0.35), (bx(31.2), by(2.2), 1.45), (bx(27.7), by(2.0), 1.45)],
        0.14,
        mat_frp,
        mat_galv,
    )

    # Stainless D114 Aeration Header Manifold + Flanged Drops
    add_pipe(
        "AirHeader",
        [(bx(4.6), by(3.6), 1.80), (bx(13.6), by(3.6), 1.80), (bx(20.2), by(3.6), 1.80)],
        0.13,
        mat_air_pipe,
        mat_galv,
    )
    for idx, dx in enumerate([5.2, 13.6, 20.2]):
        add_pipe(f"AirDrop_{idx}", [(bx(dx), by(3.6), 1.80), (bx(dx), by(3.6), -D + 0.35)], 0.085, mat_air_pipe, mat_galv)

    # Yellow RAS (Return Activated Sludge) Piping from Clarifier Hopper -> Anoxic Tank
    add_pipe(
        "RASPipe",
        [
            (bx(6.5), by(12.2), -D + 0.35),
            (bx(10.2), by(12.2), -D + 0.35),
            (bx(10.2), by(12.2), -0.32),
            (bx(13.6), by(12.2), -0.32),
            (bx(13.6), by(12.2), -2.4),
        ],
        0.14,
        mat_ras,
        mat_trim_dark,
    )

    # 5. Architectural Coastal Resort Control Pavilion (Clean Fresnel Ghost in X-Ray mode!)
    hx, hy = bx(8.2), by(4.2)
    add_box("PavilionWalls", hx, hy, 1.88, 15.2, 7.2, 3.15, mat_stucco, bevel=0.04)
    # Recessed Resort Windows with mullions along front facade
    for wx_off in [-4.8, -1.6, 1.6, 4.8]:
        add_box(f"Win_{wx_off}", hx + wx_off, hy - 3.63, 2.0, 2.1, 0.08, 1.45, mat_window, bevel=0.01)
    # Overhanging Rectangular Hip Terracotta Resort Roof (true architectural 4-slope hip roof!)
    bm_r = bmesh.new()
    rx, ry = 8.4, 4.4  # eave half-extents (16.8m x 8.8m overhanging 15.2m x 7.2m walls)
    tx_r, ty_r = 4.6, 0.35  # ridge half-extents
    z0, z1 = 3.45, 5.15
    b0 = bm_r.verts.new((hx - rx, hy - ry, z0))
    b1 = bm_r.verts.new((hx + rx, hy - ry, z0))
    b2 = bm_r.verts.new((hx + rx, hy + ry, z0))
    b3 = bm_r.verts.new((hx - rx, hy + ry, z0))
    t0 = bm_r.verts.new((hx - tx_r, hy - ty_r, z1))
    t1 = bm_r.verts.new((hx + tx_r, hy - ty_r, z1))
    t2 = bm_r.verts.new((hx + tx_r, hy + ty_r, z1))
    t3 = bm_r.verts.new((hx - tx_r, hy + ty_r, z1))
    bm_r.faces.new((b0, b1, t1, t0))
    bm_r.faces.new((b1, b2, t2, t1))
    bm_r.faces.new((b2, b3, t3, t2))
    bm_r.faces.new((b3, b0, t0, t3))
    bm_r.faces.new((t0, t1, t2, t3))
    bm_r.faces.new((b3, b2, b1, b0))
    rmesh = bpy.data.meshes.new("PavilionRoof_m")
    bm_r.to_mesh(rmesh)
    bm_r.free()
    rmesh.materials.append(mat_terracotta)
    roof = bpy.data.objects.new("PavilionRoof", rmesh)
    bpy.context.collection.objects.link(roof)

    # Hero Camera (38mm architectural lens framing the complete cutaway diorama + palm crowns cleanly)
    cam_data = bpy.data.cameras.new("HeroCam")
    cam_data.lens = 38
    cam_data.dof.use_dof = False
    cam_obj = bpy.data.objects.new("HeroCam", cam_data)
    bpy.context.collection.objects.link(cam_obj)
    cam_obj.location = (25.5, -35.5, 19.8)
    cam_obj.rotation_euler = (Vector((0.2, 1.2, -0.6)) - cam_obj.location).to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = cam_obj

    # Optional 120-frame GPU Reveal Animation
    if mode == "anim_reveal":
        scene = bpy.context.scene
        scene.frame_start = 1
        scene.frame_end = frames
        for f, loc in [
            (1, (26.0, -34.0, 15.5)),
            (int(frames * 0.45), (22.5, -31.5, 17.8)),
            (frames, (14.0, -26.5, 20.5)),
        ]:
            cam_obj.location = loc
            cam_obj.rotation_euler = (Vector((-0.4, 0.8, -1.1)) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
            cam_obj.keyframe_insert(data_path="location", frame=f)
            cam_obj.keyframe_insert(data_path="rotation_euler", frame=f)


def configure_render(cfg):
    scene = bpy.context.scene
    scene.render.resolution_x = cfg["res_x"]
    scene.render.resolution_y = cfg["res_y"]
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"

    if cfg["engine"] == "EEVEE":
        eevee_id = "BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in [i.identifier for i in scene.render.bl_rna.properties["engine"].enum_items] else "BLENDER_EEVEE"
        scene.render.engine = eevee_id
        print(f"[BLENDER v3] Using real-time GPU engine: {eevee_id}", flush=True)
    else:
        scene.render.engine = "CYCLES"
        scene.cycles.samples = cfg["samples"]
        scene.cycles.use_adaptive_sampling = True
        scene.cycles.adaptive_threshold = 0.02
        scene.cycles.max_bounces = 8
        scene.cycles.transparent_max_bounces = 10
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
                            print(f"[BLENDER v3] GPU ACCELERATION ACTIVE: {backend} ({[d.name for d in devs]})", flush=True)
                            break
                    except Exception:
                        continue
        if not used_gpu:
            scene.cycles.device = "CPU"
            print("[BLENDER v3] Running Cycles on CPU (pass --gpu on a GPU machine for speedup)", flush=True)

        try:
            scene.cycles.use_denoising = True
            scene.cycles.denoiser = "OPENIMAGEDENOISE"
        except Exception:
            scene.cycles.use_denoising = False

    # Color Management: AgX + Medium High Contrast for cinematic punch (zero milky washout!)
    vt_items = [i.identifier for i in scene.view_settings.bl_rna.properties["view_transform"].enum_items]
    scene.view_settings.view_transform = "AgX" if "AgX" in vt_items else "Filmic"
    look_items = [i.identifier for i in scene.view_settings.bl_rna.properties["look"].enum_items]
    for preferred_look in ("AgX - Medium High Contrast", "Medium High Contrast", "None"):
        if preferred_look in look_items:
            scene.view_settings.look = preferred_look
            break
    scene.view_settings.exposure = -0.35 if cfg["mode"] != "surface" else -0.15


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
    print(f"[BLENDER v3] Complete -> {cfg['out']}", flush=True)

#!/usr/bin/env python3
"""Create a silky-smooth 1080p 60fps X-Ray Scanner Reveal MP4 from a matched-camera Blender pair.

Uses Blender's built-in Python + Compositor + FFmpeg H.264 encoder (zero external ffmpeg required!).
Produces:
  - Subtle smooth Ken Burns push-in (1.00x -> 1.07x) across the full clip
  - Diagonal glowing cyan X-Ray scanner beam sweeping smoothly from left to right,
    peeling away the coastal resort surface to reveal the hidden underground wastewater plant!

Usage:
  blender --background --python scripts/make_xray_reveal_video.py -- \
    --surface output/surface_gpu_v4.png \
    --xray output/resort_xray_gpu_v4.png \
    --out output/resort_xray_reveal_60fps.mp4 \
    --fps 60 --seconds 6
"""
import math
import os
import sys

import bpy


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    cfg = {
        "surface": "output/surface_gpu_v4.png",
        "xray": "output/resort_xray_gpu_v4.png",
        "out": "output/resort_xray_reveal_60fps.mp4",
        "fps": 60,
        "seconds": 6.0,
    }
    i = 0
    while i < len(argv):
        a = argv[i]
        if a == "--surface" and i + 1 < len(argv):
            cfg["surface"] = argv[i + 1]; i += 2
        elif a == "--xray" and i + 1 < len(argv):
            cfg["xray"] = argv[i + 1]; i += 2
        elif a == "--out" and i + 1 < len(argv):
            cfg["out"] = argv[i + 1]; i += 2
        elif a == "--fps" and i + 1 < len(argv):
            cfg["fps"] = int(argv[i + 1]); i += 2
        elif a == "--seconds" and i + 1 < len(argv):
            cfg["seconds"] = float(argv[i + 1]); i += 2
        else:
            i += 1
    for k in ("surface", "xray", "out"):
        cfg[k] = os.path.abspath(cfg[k])
    return cfg


def build_xray_reveal_video(cfg):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    fps = cfg["fps"]
    total_frames = max(2, int(round(cfg["seconds"] * fps)))

    img_surf = bpy.data.images.load(cfg["surface"], check_existing=True)
    img_xray = bpy.data.images.load(cfg["xray"], check_existing=True)
    w, h = img_surf.size[0], img_surf.size[1]

    # Build orthographic 16:9 image-plane shader rig in EEVEE (renders 360 frames @ 60fps in ~15 seconds!)
    bpy.ops.mesh.primitive_plane_add(size=2.0, location=(0, 0, 0))
    plane = bpy.context.active_object
    plane.name = "RevealCanvas"
    aspect = w / float(h)
    plane.scale = (aspect, 1.0, 1.0)

    mat = bpy.data.materials.new("XRayScannerRevealMat")
    if not getattr(mat, "node_tree", None):
        mat.use_nodes = True
    nt = mat.node_tree
    nodes, links = nt.nodes, nt.links
    nodes.clear()

    out = nodes.new("ShaderNodeOutputMaterial")
    em = nodes.new("ShaderNodeEmission")
    em.inputs["Strength"].default_value = 1.0

    uv = nodes.new("ShaderNodeTexCoord")
    # Smooth Ken Burns push-in via Mapping node animated around center (0.5, 0.5)
    sub_c = nodes.new("ShaderNodeVectorMath")
    sub_c.operation = "SUBTRACT"
    sub_c.inputs[1].default_value = (0.5, 0.5, 0.0)
    scale_v = nodes.new("ShaderNodeVectorMath")
    scale_v.operation = "SCALE"
    scale_v.inputs["Scale"].default_value = 1.0
    add_c = nodes.new("ShaderNodeVectorMath")
    add_c.operation = "ADD"
    add_c.inputs[1].default_value = (0.5, 0.5, 0.0)

    links.new(uv.outputs["UV"], sub_c.inputs[0])
    links.new(sub_c.outputs["Vector"], scale_v.inputs[0])
    links.new(scale_v.outputs["Vector"], add_c.inputs[0])

    tex_surf = nodes.new("ShaderNodeTexImage")
    tex_surf.image = img_surf
    tex_surf.extension = "EXTEND"
    tex_xray = nodes.new("ShaderNodeTexImage")
    tex_xray.image = img_xray
    tex_xray.extension = "EXTEND"
    links.new(add_c.outputs["Vector"], tex_surf.inputs["Vector"])
    links.new(add_c.outputs["Vector"], tex_xray.inputs["Vector"])

    # Diagonal X-Ray scan coordinate: d = x + 0.28 * (1 - y)
    sep = nodes.new("ShaderNodeSeparateXYZ")
    links.new(uv.outputs["UV"], sep.inputs["Vector"])
    mul_y = nodes.new("ShaderNodeMath")
    mul_y.operation = "MULTIPLY"
    mul_y.inputs[1].default_value = -0.26
    links.new(sep.outputs["Y"], mul_y.inputs[0])
    diag = nodes.new("ShaderNodeMath")
    diag.operation = "ADD"
    links.new(sep.outputs["X"], diag.inputs[0])
    links.new(mul_y.outputs["Value"], diag.inputs[1])

    # Animated scanner threshold `scan_pos` sweeping from -0.35 -> 1.15
    scan_val = nodes.new("ShaderNodeValue")
    scan_val.outputs[0].default_value = -0.35

    diff = nodes.new("ShaderNodeMath")
    diff.operation = "SUBTRACT"
    links.new(scan_val.outputs["Value"], diff.inputs[0])
    links.new(diag.outputs["Value"], diff.inputs[1])

    # Soft mask: 1 where revealed (xray), 0 where surface
    mask = nodes.new("ShaderNodeMapRange")
    mask.interpolation_type = "SMOOTHSTEP"
    mask.inputs["From Min"].default_value = -0.025
    mask.inputs["From Max"].default_value = 0.025
    links.new(diff.outputs["Value"], mask.inputs["Value"])

    # Glowing electric-cyan scanner line right along diff == 0!
    abs_d = nodes.new("ShaderNodeMath")
    abs_d.operation = "ABSOLUTE"
    links.new(diff.outputs["Value"], abs_d.inputs[0])
    beam = nodes.new("ShaderNodeMapRange")
    beam.interpolation_type = "SMOOTHSTEP"
    beam.inputs["From Min"].default_value = 0.0
    beam.inputs["From Max"].default_value = 0.022
    beam.inputs["To Min"].default_value = 1.0
    beam.inputs["To Max"].default_value = 0.0
    links.new(abs_d.outputs["Value"], beam.inputs["Value"])

    # Mix Surface -> X-Ray
    mix_img = nodes.new("ShaderNodeMix")
    mix_img.data_type = "RGBA"
    links.new(mask.outputs["Result"], mix_img.inputs[0])
    links.new(tex_surf.outputs["Color"], mix_img.inputs[6])
    links.new(tex_xray.outputs["Color"], mix_img.inputs[7])

    # Add crisp cyan-white scanner glow bar along the transition wave
    add_beam = nodes.new("ShaderNodeMix")
    add_beam.data_type = "RGBA"
    add_beam.blend_type = "ADD"
    links.new(beam.outputs["Result"], add_beam.inputs[0])
    links.new(mix_img.outputs[2], add_beam.inputs[6])
    add_beam.inputs[7].default_value = (0.18, 0.88, 1.0, 1.0)

    links.new(add_beam.outputs[2], em.inputs["Color"])
    links.new(em.outputs["Emission"], out.inputs["Surface"])
    plane.data.materials.append(mat)

    # Orthographic camera framing exact 1:1 pixels
    cam_d = bpy.data.cameras.new("FlatCam")
    cam_d.type = "ORTHO"
    cam_d.ortho_scale = 2.0 * aspect
    cam_o = bpy.data.objects.new("FlatCam", cam_d)
    cam_o.location = (0, 0, 5.0)
    bpy.context.collection.objects.link(cam_o)
    scene.camera = cam_o

    # Animate Ken Burns zoom & diagonal X-Ray scanner sweep
    scene.frame_start = 1
    scene.frame_end = total_frames
    scene.render.fps = fps
    f_wipe_start = int(total_frames * 0.22)
    f_wipe_end = int(total_frames * 0.64)

    for f in range(1, total_frames + 1):
        t = (f - 1) / max(1, total_frames - 1)
        # Gentle slow push-in (smaller UV scale = zoom in!)
        zoom = 1.0 - 0.065 * (t * t * (3.0 - 2.0 * t))
        scale_v.inputs["Scale"].default_value = zoom
        scale_v.inputs["Scale"].keyframe_insert(data_path="default_value", frame=f)

        if f <= f_wipe_start:
            sp = -0.35
        elif f >= f_wipe_end:
            sp = 1.15
        else:
            u = (f - f_wipe_start) / float(f_wipe_end - f_wipe_start)
            eu = u * u * (3.0 - 2.0 * u)
            sp = -0.35 + 1.50 * eu
        scan_val.outputs[0].default_value = sp
        scan_val.outputs[0].keyframe_insert(data_path="default_value", frame=f)

    # Render directly to 1080p 60fps H.264 MP4 using EEVEE (1 sample, Standard view transform so exact PNG colors stay untouched!)
    eevee_id = "BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in [i.identifier for i in scene.render.bl_rna.properties["engine"].enum_items] else "BLENDER_EEVEE"
    scene.render.engine = eevee_id
    if hasattr(scene.eevee, "taa_render_samples"):
        scene.eevee.taa_render_samples = 1
    scene.view_settings.view_transform = "Standard"
    scene.view_settings.look = "None"
    scene.view_settings.exposure = 0.0

    scene.render.resolution_x = w
    scene.render.resolution_y = h
    scene.render.resolution_percentage = 100
    if "media_type" in scene.render.image_settings.bl_rna.properties:
        scene.render.image_settings.media_type = "VIDEO"
    scene.render.image_settings.file_format = "FFMPEG"
    scene.render.ffmpeg.format = "MPEG4"
    scene.render.ffmpeg.codec = "H264"
    scene.render.ffmpeg.constant_rate_factor = "HIGH"
    scene.render.ffmpeg.ffmpeg_preset = "GOOD"

    os.makedirs(os.path.dirname(cfg["out"]) or ".", exist_ok=True)
    scene.render.filepath = cfg["out"]
    print(f"[REVEAL VIDEO] Rendering {total_frames} frames ({w}x{h} @ {fps}fps) -> {cfg['out']}", flush=True)
    bpy.ops.render.render(animation=True)
    print(f"[REVEAL VIDEO] Done -> {cfg['out']}", flush=True)


if __name__ == "__main__":
    build_xray_reveal_video(parse_args())

# KahaniVerse - Blender test reel (10 s, 1080x1920, 30 fps)
# Builds a flat, sunset-forest scene in the house style (banded sky, big sun,
# light rays, hill layers, tree line, a warrior silhouette, rising sparkles,
# slow camera push-in) and renders it with EEVEE on your GPU straight to MP4.
#
# Run (Windows, in Command Prompt, from the folder holding this file):
#   "C:\Program Files\Blender Foundation\Blender 4.5\blender.exe" -b -P kahaniverse_blender_test.py
# (change "4.5" to your Blender version folder). Works with Blender 4.2 or newer.
# Output, next to this file: kahaniverse_blender_test.blend and an .mp4 whose
# name starts with "kahaniverse_blender_test_".

import bpy, os, random
from math import radians

HERE = os.path.dirname(os.path.abspath(__file__))
FRAMES = 300
random.seed(11)

# ---------- fresh scene ----------
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.world = bpy.data.worlds.new("World")

for eng in ("BLENDER_EEVEE_NEXT", "BLENDER_EEVEE"):
    try:
        scene.render.engine = eng
        break
    except TypeError:
        pass
scene.eevee.taa_render_samples = 16
scene.view_settings.view_transform = "Standard"   # colours come out as written

r = scene.render
r.resolution_x, r.resolution_y, r.resolution_percentage = 1080, 1920, 100
r.fps = 30
scene.frame_start, scene.frame_end = 1, FRAMES

ims = r.image_settings
if hasattr(ims, "media_type"):          # Blender 5.x
    ims.media_type = "VIDEO"
ims.file_format = "FFMPEG"
r.ffmpeg.format = "MPEG4"
r.ffmpeg.codec = "H264"
r.ffmpeg.constant_rate_factor = "HIGH"
r.ffmpeg.ffmpeg_preset = "GOOD"
r.filepath = os.path.join(HERE, "kahaniverse_blender_test_")


# ---------- helpers ----------
def lin(hexstr):
    h = hexstr.lstrip("#")
    out = []
    for i in (0, 2, 4):
        c = int(h[i:i + 2], 16) / 255
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return (*out, 1.0)


def flat(name, hexcol, strength=1.0, alpha=1.0):
    m = bpy.data.materials.new(name)
    try:
        m.use_nodes = True
    except Exception:
        pass
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = lin(hexcol)
    em.inputs["Strength"].default_value = strength
    if alpha < 1.0:
        tr = nt.nodes.new("ShaderNodeBsdfTransparent")
        mix = nt.nodes.new("ShaderNodeMixShader")
        mix.inputs[0].default_value = alpha
        nt.links.new(tr.outputs[0], mix.inputs[1])
        nt.links.new(em.outputs[0], mix.inputs[2])
        nt.links.new(mix.outputs[0], out.inputs["Surface"])
        if hasattr(m, "surface_render_method"):
            m.surface_render_method = "BLENDED"
        else:
            m.blend_method = "BLEND"
    else:
        nt.links.new(em.outputs[0], out.inputs["Surface"])
    return m


def sky_material():
    m = bpy.data.materials.new("Sky")
    try:
        m.use_nodes = True
    except Exception:
        pass
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em = nt.nodes.new("ShaderNodeEmission")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.interpolation = "CONSTANT"     # hard bands, house look
    els = ramp.color_ramp.elements
    bands = [(0.0, "#ffb347"), (0.42, "#ff8c42"), (0.50, "#f0645a"),
             (0.58, "#c94b6d"), (0.68, "#8e3b78"), (0.80, "#5a2d74"), (0.92, "#2e1d55")]
    els[0].position, els[0].color = bands[0][0], lin(bands[0][1])
    els[1].position, els[1].color = bands[1][0], lin(bands[1][1])
    for pos, col in bands[2:]:
        e = els.new(pos)
        e.color = lin(col)
    nt.links.new(tc.outputs["Generated"], sep.inputs[0])
    nt.links.new(sep.outputs["Y"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], em.inputs["Color"])
    nt.links.new(em.outputs[0], out.inputs["Surface"])
    return m


def active():
    return bpy.context.view_layer.objects.active


def plane(loc, sx, sz, mat):
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc, rotation=(radians(90), 0, 0))
    o = active(); o.scale = (sx, sz, 1); o.data.materials.append(mat)
    return o


def disc(loc, rx, rz, mat, verts=64):
    bpy.ops.mesh.primitive_circle_add(vertices=verts, radius=1, fill_type="NGON",
                                      location=loc, rotation=(radians(90), 0, 0))
    o = active(); o.scale = (rx, rz, 1); o.data.materials.append(mat)
    return o


def hill_layer(y, zc, rz, xs, mat):
    for x in xs:
        disc((x + random.uniform(-2, 2), y, zc + random.uniform(-1.5, 1.5)),
             rz * random.uniform(0.9, 1.4), rz, mat)


# ---------- sky, sun, rays ----------
plane((0, 120, 4), 120, 170, sky_material())
disc((0, 100, 12), 15, 15, flat("SunHalo", "#ffd27a", 1.0, 0.25))
disc((0, 99, 12), 11, 11, flat("Sun", "#fff1b8", 1.6))

pivot = bpy.data.objects.new("RayPivot", None)
scene.collection.objects.link(pivot)
pivot.location = (0, 98, 12)
ray_mat = flat("Ray", "#fff4c2", 1.2, 0.10)
for i in range(12):
    w, L = random.uniform(2.5, 5), 140
    me = bpy.data.meshes.new(f"ray{i}")
    me.from_pydata([(0, 0, 0), (-w, 0, L), (w, 0, L)], [], [(0, 1, 2)])
    me.materials.append(ray_mat)
    ob = bpy.data.objects.new(f"ray{i}", me)
    scene.collection.objects.link(ob)
    ob.parent = pivot
    ob.rotation_euler = (0, radians(i * 30 + random.uniform(-6, 6)), 0)
pivot.rotation_euler = (0, 0, 0); pivot.keyframe_insert("rotation_euler", frame=1)
pivot.rotation_euler = (0, radians(14), 0); pivot.keyframe_insert("rotation_euler", frame=FRAMES)

# ---------- hills (far -> near, darker as they come closer) ----------
hill_layer(70, -20, 30, range(-60, 61, 30), flat("HillFar", "#c0587a"))
hill_layer(40, -15, 22, range(-45, 46, 22), flat("HillMid", "#7a2f5c"))
hill_layer(18, -10, 14, range(-30, 31, 14), flat("HillNear", "#4a1a45"))

# ---------- tree line ----------
tree_mat = flat("Trees", "#1c0b26")
plane((0, 8, -16), 60, 28, tree_mat)
x = -20.0
while x < 20:
    h = random.uniform(3, 7.5)
    bpy.ops.mesh.primitive_cone_add(vertices=12, radius1=random.uniform(0.9, 1.6),
                                    depth=h, location=(x, 8, -2 + h / 2))
    active().data.materials.append(tree_mat)
    x += random.uniform(0.9, 1.8)

# ---------- foreground rock + warrior silhouette ----------
dark = flat("Silhouette", "#0d0612")
gold = flat("Gold", "#ffcf5a", 2.5)
disc((1.5, -4, -6), 6, 7, dark)
bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.35, depth=1.8, location=(1.5, -6, 1.9))
active().data.materials.append(dark)
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.3, location=(1.5, -6, 3.05))
active().data.materials.append(dark)
bpy.ops.mesh.primitive_cone_add(vertices=12, radius1=0.22, depth=0.4, location=(1.5, -6.05, 3.45))
active().data.materials.append(gold)                                  # crown
disc((1.5, -6.4, 2.3), 0.28, 0.28, gold, verts=32)                     # kavach glow
bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=0.05, depth=4.2,
                                    location=(2.3, -6.1, 2.4), rotation=(0, radians(-12), 0))
active().data.materials.append(dark)                                  # spear
bpy.ops.mesh.primitive_cone_add(vertices=8, radius1=0.12, depth=0.45,
                                location=(2.74, -6.1, 4.5), rotation=(0, radians(-12), 0))
active().data.materials.append(gold)                                  # spear tip

# ---------- rising sparkles ----------
spark = flat("Sparkle", "#ffe28a", 3.0)
for i in range(40):
    y = random.uniform(-3, 6)
    x0, z0 = random.uniform(-4, 5), random.uniform(-3, 5)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=random.uniform(0.03, 0.08),
                                          location=(x0, y, z0))
    o = active(); o.data.materials.append(spark)
    o.keyframe_insert("location", frame=1)
    o.location = (x0 + random.uniform(-0.6, 0.6), y, z0 + random.uniform(2, 5))
    o.keyframe_insert("location", frame=FRAMES)

# ---------- title card (first ~3 s) ----------
def title(text, z, size, mat):
    bpy.ops.object.text_add(location=(0, -10, z), rotation=(radians(90), 0, 0))
    t = active(); t.data.body = text; t.data.size = size
    t.data.align_x = "CENTER"; t.data.materials.append(mat)
    t.scale = (0.001, 0.001, 0.001); t.keyframe_insert("scale", frame=1)
    t.scale = (1, 1, 1); t.keyframe_insert("scale", frame=18)
    t.hide_render = False; t.keyframe_insert("hide_render", frame=1)
    t.hide_render = True; t.keyframe_insert("hide_render", frame=95)
    return t

title("KahaniVerse", 7.0, 0.8, gold)
title("Blender test", 6.2, 0.4, flat("White", "#fff6e6", 1.5))

# ---------- camera: slow push-in with slight drift ----------
cam_data = bpy.data.cameras.new("Cam"); cam_data.lens = 35
cam = bpy.data.objects.new("Cam", cam_data)
scene.collection.objects.link(cam); scene.camera = cam
cam.rotation_euler = (radians(90), 0, 0)
cam.location = (0, -20, 4); cam.keyframe_insert("location", frame=1)
cam.location = (1.0, -15, 4.6); cam.keyframe_insert("location", frame=FRAMES)

# ---------- save + render ----------
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, "kahaniverse_blender_test.blend"))
bpy.ops.render.render(animation=True)
print("DONE ->", HERE)

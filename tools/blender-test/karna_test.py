# KahaniVerse - Karna high-quality test scene (Blender 5.x, EEVEE, RTX GPU)
#
# Put this file in  Documents\KahaniVerse\  (next to the characters, animations,
# sets and renders folders) and run from Command Prompt in that folder:
#
#   Quick preview (half size, fewer samples, ~5-10 min):
#     "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" -b -P karna_test.py -- preview
#   Full quality (1080x1920, 64 samples):
#     "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" -b -P karna_test.py
#   Only build the scene and save karna_test.blend (no render, ~1 min):
#     "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" -b -P karna_test.py -- setup
#
# Output: renders\karna_test\f_0001.png ... and renders\karna_test_*.mp4
# 14 s, 4 shots: Idle (wide push-in) -> Draw Arrow (side orbit) ->
# Sword (low hero angle) -> Kneel (close-up), sunset backlight, fog + light
# rays, toon shading with outlines, glow, depth of field, motion blur, embers.

import bpy, os, sys, math, random, glob
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
PREVIEW = "preview" in ARGS
SETUP_ONLY = "setup" in ARGS
CHAR_DIR = os.path.join(HERE, "characters")
ANIM_DIR = os.path.join(HERE, "animations")
SETS_DIR = os.path.join(HERE, "sets")
OUT_DIR = os.path.join(HERE, "renders", "karna_test")
os.makedirs(OUT_DIR, exist_ok=True)
random.seed(7)
WARN = []


def warn(msg):
    WARN.append(msg)
    print("[KV warning]", msg)


def tryset(obj, attr, val):
    try:
        setattr(obj, attr, val)
        return True
    except Exception as e:
        warn(f"could not set {attr}: {e}")
        return False


def lin(hexstr):
    h = hexstr.lstrip("#")
    out = []
    for i in (0, 2, 4):
        c = int(h[i:i + 2], 16) / 255
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return (*out, 1.0)


def active():
    return bpy.context.view_layer.objects.active


# ---------------------------------------------------------------- files
def find_chars():
    fs = sorted(glob.glob(os.path.join(CHAR_DIR, "*.fbx")))
    if not fs:
        raise SystemExit("No .fbx found in characters folder")
    pref = [f for f in fs if os.path.basename(f).lower().startswith("karna")]
    return pref + [f for f in fs if f not in pref]


ANIM_KEYS = {"idle": ["idle"], "bow": ["draw arrow", "archery", "bow"], "sword": ["sword"],
             "kneel": ["kneel"], "walk": ["walk"], "death": ["dying", "death"]}


def find_anim(key):
    for f in sorted(glob.glob(os.path.join(ANIM_DIR, "*.fbx"))):
        n = os.path.basename(f).lower()
        if any(k in n for k in ANIM_KEYS[key]):
            return f
    return None


def import_fbx(path):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.fbx(filepath=path)
    return [o for o in bpy.data.objects if o not in before]


# ---------------------------------------------------------------- scene
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
r = scene.render

for eng in ("BLENDER_EEVEE_NEXT", "BLENDER_EEVEE"):
    try:
        r.engine = eng
        break
    except TypeError:
        pass

# ---------------------------------------------------------------- character
arm, meshes = None, []
for char_path in find_chars():                       # use the first file that is rigged
    print("Trying character:", char_path)
    new = import_fbx(char_path)
    arm = next((o for o in new if o.type == "ARMATURE"), None)
    meshes = [o for o in new if o.type == "MESH"]
    if arm is not None and meshes:
        print("Character:", char_path)
        break
    print("  -> not rigged (no skeleton), skipping")
    for o in new:
        bpy.data.objects.remove(o, do_unlink=True)
    arm, meshes = None, []
if arm is None:
    raise SystemExit("No rigged character found - download Karna from Mixamo 'With Skin' into characters")
if arm.animation_data:
    arm.animation_data.action = None


def bone(suffix):
    for b in arm.data.bones:
        if b.name.split(":")[-1] == suffix:
            return b.name
    return ""


# measure + paint colour bands in rest pose
arm.data.pose_position = "REST"
bpy.context.view_layer.update()
dg = bpy.context.evaluated_depsgraph_get()
pts = {}
for o in meshes:
    ev = o.evaluated_get(dg)
    me = ev.to_mesh()
    mw = o.matrix_world.copy()
    pts[o] = [mw @ v.co for v in me.vertices]
    ev.to_mesh_clear()
allp = [p for l in pts.values() for p in l]
zmin, zmax = min(p.z for p in allp), max(p.z for p in allp)
xmin, xmax = min(p.x for p in allp), max(p.x for p in allp)
H = max(zmax - zmin, 0.1)
XC = (xmin + xmax) / 2
HALF = max((xmax - xmin) / 2, 1e-6)
S = H / 1.8                      # scene scale relative to a 1.8 m person
print(f"Character height {H:.2f} m")

SKIN, GOLD, DHOTI = lin("#c68457"), lin("#f2b632"), lin("#9e2b25")


def band(t, u):
    if u > 0.20:                                    # arms (T-pose)
        if 0.30 < u < 0.36 or 0.70 < u < 0.80:
            return GOLD                             # armlets / bracelets
        return SKIN
    if t < 0.05: return SKIN                        # feet
    if t < 0.46: return DHOTI
    if t < 0.52: return GOLD                        # belt
    if t < 0.60: return SKIN
    if t < 0.74: return GOLD                        # kavach
    if t < 0.86: return SKIN                        # neck + face
    return GOLD                                     # crown


for o in meshes:
    p = pts[o]
    if len(p) != len(o.data.vertices):
        warn(f"{o.name}: vertex mismatch, colour bands skipped")
        continue
    cols = []
    for v in p:
        cols.extend(band((v.z - zmin) / H, abs(v.x - XC) / HALF))
    try:
        attr = o.data.color_attributes.new(name="kv_col", type="FLOAT_COLOR", domain="POINT")
        attr.data.foreach_set("color", cols)
    except Exception as e:
        warn(f"colour attribute failed: {e}")
arm.data.pose_position = "POSE"
arm.location.z -= zmin                               # feet on the ground


# ---------------------------------------------------------------- materials
def new_mat(name):
    m = bpy.data.materials.new(name)
    try:
        m.use_nodes = True
    except Exception:
        pass
    m.node_tree.nodes.clear()
    return m, m.node_tree


def feed(nt, sock, val):
    if isinstance(val, bpy.types.NodeSocket):
        nt.links.new(val, sock)
    else:
        sock.default_value = val


def mix_rgb(nt, blend, a, b, fac=1.0):
    m = nt.nodes.new("ShaderNodeMix")
    m.data_type = "RGBA"
    m.blend_type = blend
    ins = {s.identifier: s for s in m.inputs}
    ins["Factor_Float"].default_value = fac
    feed(nt, ins["A_Color"], a)
    feed(nt, ins["B_Color"], b)
    return next(s for s in m.outputs if s.identifier == "Result_Color")


def toon(name, color=None, attr=None, image=None, rim=0.45):
    m, nt = new_mat(name)
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    if image is not None:
        tex = nt.nodes.new("ShaderNodeTexImage"); tex.image = image
        base = tex.outputs["Color"]
    elif attr:
        a = nt.nodes.new("ShaderNodeAttribute"); a.attribute_name = attr
        base = a.outputs["Color"]
    else:
        base = lin(color)
    diff = nt.nodes.new("ShaderNodeBsdfDiffuse")
    s2r = nt.nodes.new("ShaderNodeShaderToRGB")
    nt.links.new(diff.outputs[0], s2r.inputs[0])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    cr = ramp.color_ramp; cr.interpolation = "CONSTANT"
    cr.elements[0].position, cr.elements[0].color = 0.0, (0.40, 0.34, 0.50, 1)   # shadow (cool)
    cr.elements[1].position, cr.elements[1].color = 0.12, (0.72, 0.66, 0.70, 1)  # mid
    e = cr.elements.new(0.45); e.color = (1, 1, 1, 1)                           # lit
    nt.links.new(s2r.outputs["Color"], ramp.inputs["Fac"])
    lit = mix_rgb(nt, "MULTIPLY", base, ramp.outputs["Color"])
    lw = nt.nodes.new("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = 0.3
    rr = nt.nodes.new("ShaderNodeValToRGB")
    rr.color_ramp.interpolation = "CONSTANT"
    rr.color_ramp.elements[0].color = (0, 0, 0, 1)
    rr.color_ramp.elements[1].position = 0.72
    nt.links.new(lw.outputs["Facing"], rr.inputs["Fac"])
    rimc = mix_rgb(nt, "MULTIPLY", rr.outputs["Color"], lin("#ffa24d"))
    final = mix_rgb(nt, "ADD", lit, rimc, rim)
    em = nt.nodes.new("ShaderNodeEmission")
    nt.links.new(final, em.inputs["Color"])
    nt.links.new(em.outputs[0], out.inputs["Surface"])
    return m


def emit(name, hexcol, strength=1.0):
    m, nt = new_mat(name)
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = lin(hexcol)
    em.inputs["Strength"].default_value = strength
    nt.links.new(em.outputs[0], out.inputs["Surface"])
    return m


def find_image(o):
    for slot in o.material_slots:
        m = slot.material
        if m and m.node_tree:
            for n in m.node_tree.nodes:
                if n.type == "TEX_IMAGE" and n.image and n.image.size[0] > 0:
                    return n.image
    return None


outline = emit("Outline", "#1a0d10", 1.0)
tryset(outline, "use_backface_culling", True)
for o in meshes:
    img = find_image(o)
    print(f"{o.name}: {'using its texture' if img else 'using colour bands'}")
    mat = toon("KarnaToon", image=img) if img else toon("KarnaToon", attr="kv_col")
    me = o.data
    me.materials.clear(); me.materials.append(mat); me.materials.append(outline)
    n = len(me.polygons)
    me.polygons.foreach_set("material_index", [0] * n)
    try:
        me.polygons.foreach_set("use_smooth", [True] * n)
    except Exception:
        pass
    me.update()
    sol = o.modifiers.new("Outline", "SOLIDIFY")
    sol.thickness = 0.008 * S / max(o.matrix_world.to_scale().x, 1e-6)
    sol.offset = 1.0
    sol.use_flip_normals = True
    sol.use_rim = False
    sol.material_offset = 1

# ---------------------------------------------------------------- animations (NLA shots)
FPS = 30
SHOTS = [  # key, start, length, cam_from, cam_to, look-at bone, lens, f-stop
    ("idle", 1, 90, (2.5, -9.0, 0.5), (1.6, -6.5, 0.9), "Spine", 28, 4.0),
    ("bow", 91, 120, (-3.4, -1.2, 1.5), (-2.6, -2.8, 1.4), "Neck", 50, 2.8),
    ("sword", 211, 120, (1.4, -3.4, 0.35), (-0.9, -3.1, 0.5), "Spine2", 24, 2.8),
    ("kneel", 331, 90, (0.6, -2.2, 1.1), (0.35, -1.7, 0.85), "Head", 50, 2.0),
]
END = SHOTS[-1][1] + SHOTS[-1][2] - 1

actions = {}
for key in ("idle", "bow", "sword", "kneel"):
    path = find_anim(key)
    if not path:
        warn(f"no animation file for '{key}'")
        continue
    objs = import_fbx(path)
    a_arm = next((o for o in objs if o.type == "ARMATURE"), None)
    act = a_arm.animation_data.action if a_arm and a_arm.animation_data else None
    if act:
        act.name = f"KV_{key}"
        act.use_fake_user = True
        actions[key] = act
        print(f"Animation {key}: {os.path.basename(path)} frames {tuple(act.frame_range)}")
    else:
        warn(f"{os.path.basename(path)} had no animation")
    for o in objs:
        bpy.data.objects.remove(o, do_unlink=True)

ad = arm.animation_data_create()
ad.action = None
fallback = actions.get("idle") or (next(iter(actions.values())) if actions else None)
for key, start, length, *_ in SHOTS:
    act = actions.get(key, fallback)
    if act is None:
        continue
    tr = ad.nla_tracks.new(); tr.name = key
    st = tr.strips.new(key, start, act)
    if hasattr(st, "action_slot") and getattr(st, "action_slot", None) is None:
        try:
            if len(act.slots):
                st.action_slot = act.slots[0]
        except Exception as e:
            warn(f"slot: {e}")
    st.extrapolation = "NOTHING"
    a0, a1 = act.frame_range
    alen = max(a1 - a0, 1)
    if alen >= length:
        st.action_frame_end = a0 + length
    else:
        st.repeat = length / alen

# ---------------------------------------------------------------- world / sky
world = bpy.data.worlds.new("Sunset"); scene.world = world
try:
    world.use_nodes = True
except Exception:
    pass
wn = world.node_tree; wn.nodes.clear()
wout = wn.nodes.new("ShaderNodeOutputWorld")
tc = wn.nodes.new("ShaderNodeTexCoord")
sep = wn.nodes.new("ShaderNodeSeparateXYZ")
mr = wn.nodes.new("ShaderNodeMapRange")
mr.inputs["From Min"].default_value = -0.02
mr.inputs["From Max"].default_value = 0.65
sky = wn.nodes.new("ShaderNodeValToRGB")
els = sky.color_ramp.elements
els[0].position, els[0].color = 0.0, lin("#ffb05a")
els[1].position, els[1].color = 1.0, lin("#2b2160")
for pos, col in ((0.12, "#ff8650"), (0.3, "#d55a6a"), (0.55, "#7c3f80")):
    e = els.new(pos); e.color = lin(col)
bg = wn.nodes.new("ShaderNodeBackground")
wn.links.new(tc.outputs["Generated"], sep.inputs[0])
wn.links.new(sep.outputs["Z"], mr.inputs["Value"])
wn.links.new(mr.outputs["Result"], sky.inputs["Fac"])
wn.links.new(sky.outputs["Color"], bg.inputs["Color"])
hdr = sorted(glob.glob(os.path.join(SETS_DIR, "*.hdr")) + glob.glob(os.path.join(SETS_DIR, "*.exr")))
if hdr:
    print("HDRI lighting:", hdr[0])
    env = wn.nodes.new("ShaderNodeTexEnvironment")
    env.image = bpy.data.images.load(hdr[0])
    bg2 = wn.nodes.new("ShaderNodeBackground"); bg2.inputs["Strength"].default_value = 0.6
    wn.links.new(env.outputs["Color"], bg2.inputs["Color"])
    lp = wn.nodes.new("ShaderNodeLightPath")
    ms = wn.nodes.new("ShaderNodeMixShader")
    wn.links.new(lp.outputs["Is Camera Ray"], ms.inputs[0])
    wn.links.new(bg2.outputs[0], ms.inputs[1])
    wn.links.new(bg.outputs[0], ms.inputs[2])
    wn.links.new(ms.outputs[0], wout.inputs["Surface"])
else:
    wn.links.new(bg.outputs[0], wout.inputs["Surface"])

# sun disc + sun light (behind Karna, low, slightly left)
sun_dir = Vector((-0.15, 1.0, 0.21)).normalized()
bpy.ops.mesh.primitive_uv_sphere_add(radius=9 * S, location=sun_dir * 150 * S)
active().data.materials.append(emit("SunDisc", "#fff0c0", 10.0))
sun = bpy.data.objects.new("Sun", bpy.data.lights.new("Sun", "SUN"))
scene.collection.objects.link(sun)
sun.data.energy = 3.5
sun.data.color = (1.0, 0.72, 0.45)
tryset(sun.data, "angle", math.radians(2))
sun.rotation_euler = (-sun_dir).to_track_quat("-Z", "Y").to_euler()


def track(obj, target, subtarget=""):
    c = obj.constraints.new("TRACK_TO")
    c.target = target
    if subtarget:
        c.subtarget = subtarget
    c.track_axis = "TRACK_NEGATIVE_Z"
    c.up_axis = "UP_Y"


aim = bpy.data.objects.new("Aim", None); scene.collection.objects.link(aim)
aim.location = (0, 0, 1.2 * S)
for name, loc, energy, col in (("Key", (2.5, -3.0, 3.0), 300, (1.0, 0.85, 0.7)),
                               ("Fill", (-3.0, -2.5, 1.5), 120, (0.6, 0.6, 1.0))):
    L = bpy.data.objects.new(name, bpy.data.lights.new(name, "AREA"))
    scene.collection.objects.link(L)
    L.data.energy = energy * S * S; L.data.color = col; L.data.size = 2 * S
    L.location = Vector(loc) * S
    track(L, aim)

# ---------------------------------------------------------------- environment
bpy.ops.mesh.primitive_plane_add(size=400 * S, location=(0, 0, 0))
active().data.materials.append(toon("Ground", "#b5703f", rim=0.0))

leafA, leafB = toon("LeafA", "#2f5d3a", rim=0.3), toon("LeafB", "#24492f", rim=0.3)
bark = toon("Bark", "#5a3a24", rim=0.0)


def tree(x, y, h):
    bpy.ops.mesh.primitive_cylinder_add(vertices=8, radius=0.08 * h, depth=0.35 * h, location=(x, y, 0.175 * h))
    active().data.materials.append(bark)
    leaf = random.choice((leafA, leafB))
    for rad, dep, z in ((0.32, 0.38, 0.45), (0.26, 0.32, 0.62), (0.19, 0.26, 0.78)):
        bpy.ops.mesh.primitive_cone_add(vertices=10, radius1=rad * h, depth=dep * h, location=(x, y, z * h))
        o = active(); o.data.materials.append(leaf)
        o.rotation_euler.z = random.uniform(0, 6.28)


for i in range(80):
    ang = random.uniform(0, 2 * math.pi)
    rad = random.uniform(7, 32) * S
    x, y = rad * math.cos(ang), rad * math.sin(ang)
    if y < 0 and rad < 14 * S:
        continue                                    # keep camera side clear
    tree(x, y, random.uniform(4, 9) * S)

hill = toon("Hills", "#6b3f5e", rim=0.0)
for i in range(8):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=1,
                                          location=(random.uniform(-90, 90) * S, random.uniform(70, 110) * S, 0))
    o = active(); o.scale = (random.uniform(20, 32) * S, 15 * S, random.uniform(10, 18) * S)
    o.data.materials.append(hill)

rock = toon("Rock", "#7b5a48", rim=0.2)
for i in range(9):
    ang = random.uniform(0.15, math.pi - 0.15)
    rad = random.uniform(3, 8) * S
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=random.uniform(0.3, 1.0) * S,
                                          location=(rad * math.cos(ang), rad * math.sin(ang), 0.1 * S))
    o = active(); o.scale.z = random.uniform(0.4, 0.8); o.data.materials.append(rock)

# fog volume -> light rays through the trees
bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 40 * S, 8 * S))
fog = active(); fog.scale = (180 * S, 180 * S, 16 * S); fog.display_type = "WIRE"
fm, fnt = new_mat("Fog")
fo = fnt.nodes.new("ShaderNodeOutputMaterial")
pv = fnt.nodes.new("ShaderNodeVolumePrincipled")
pv.inputs["Density"].default_value = 0.012 / S
pv.inputs["Anisotropy"].default_value = 0.5
pv.inputs["Color"].default_value = lin("#ffd2a8")
fnt.links.new(pv.outputs["Volume"], fo.inputs["Volume"])
fog.data.materials.append(fm)

# rising embers
ember = emit("Ember", "#ffb15c", 12.0)
for i in range(70):
    x0, y0, z0 = random.uniform(-3, 3) * S, random.uniform(-1, 5) * S, random.uniform(0, 2.5) * S
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=random.uniform(0.015, 0.035) * S, location=(x0, y0, z0))
    o = active(); o.data.materials.append(ember)
    o.keyframe_insert("location", frame=1)
    o.location = (x0 + random.uniform(-0.8, 0.8) * S, y0, z0 + random.uniform(1.5, 3) * S)
    o.keyframe_insert("location", frame=END)

# ---------------------------------------------------------------- cameras (one per shot)
head = bone("Head")
for i, (key, start, length, c0, c1, look, lens, fstop) in enumerate(SHOTS):
    cd = bpy.data.cameras.new(f"Cam_{key}")
    cd.lens = lens; cd.clip_end = 1000 * S
    cd.dof.use_dof = True
    cd.dof.focus_object = arm
    if head:
        tryset(cd.dof, "focus_subtarget", head)
    cd.dof.aperture_fstop = fstop
    cam = bpy.data.objects.new(f"Cam_{key}", cd)
    scene.collection.objects.link(cam)
    track(cam, arm, bone(look) or head)
    cam.location = Vector(c0) * S; cam.keyframe_insert("location", frame=start)
    cam.location = Vector(c1) * S; cam.keyframe_insert("location", frame=start + length - 1)
    mk = scene.timeline_markers.new(key, frame=start)
    mk.camera = cam
    if i == 0:
        scene.camera = cam

# ---------------------------------------------------------------- glow (compositor)
def setup_glow():
    try:
        if hasattr(scene, "compositing_node_group"):          # Blender 5.x
            tree = bpy.data.node_groups.new("KV Comp", "CompositorNodeTree")
            tree.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")
            out = tree.nodes.new("NodeGroupOutput")
            scene.compositing_node_group = tree
            out_sock = out.inputs[0]
        else:                                                  # Blender 4.x
            scene.use_nodes = True
            tree = scene.node_tree; tree.nodes.clear()
            out = tree.nodes.new("CompositorNodeComposite")
            out_sock = out.inputs["Image"]
        rl = tree.nodes.new("CompositorNodeRLayers")
        gl = tree.nodes.new("CompositorNodeGlare")
        done = False
        for v in ("BLOOM", "FOG_GLOW"):
            try:
                gl.glare_type = v; done = True; break
            except Exception:
                pass
        if not done and gl.inputs.get("Type") is not None:
            for v in ("Bloom", "Fog Glow"):
                try:
                    gl.inputs["Type"].default_value = v; break
                except Exception:
                    pass
        for name, val in (("Threshold", 0.9), ("Strength", 0.7), ("Size", 0.7)):
            s = gl.inputs.get(name)
            if s is not None:
                try:
                    s.default_value = val
                except Exception:
                    pass
            elif hasattr(gl, name.lower()):
                try:
                    setattr(gl, name.lower(), val if name != "Size" else 7)
                except Exception:
                    pass
        tree.links.new(rl.outputs["Image"], gl.inputs["Image"])
        tree.links.new(gl.outputs["Image"], out_sock)
        tryset(r, "use_compositing", True)
    except Exception as e:
        warn(f"glow skipped: {e}")


setup_glow()

# ---------------------------------------------------------------- render settings
r.resolution_x, r.resolution_y = 1080, 1920
r.resolution_percentage = 50 if PREVIEW else 100
r.fps = FPS
scene.frame_start, scene.frame_end = 1, END
ee = scene.eevee
tryset(ee, "taa_render_samples", 16 if PREVIEW else 64)
for attr, val in (("use_raytracing", True), ("use_shadows", True), ("use_volumetric_shadows", True),
                  ("volumetric_tile_size", "8"), ("volumetric_samples", 64), ("volumetric_end", 300 * S)):
    if hasattr(ee, attr):
        tryset(ee, attr, val)
tryset(r, "use_motion_blur", True)
tryset(r, "motion_blur_shutter", 0.5)
tryset(scene.view_settings, "view_transform", "AgX")
for look in ("AgX - Punchy", "Punchy"):
    try:
        scene.view_settings.look = look; break
    except Exception:
        pass
ims = r.image_settings
if hasattr(ims, "media_type"):
    tryset(ims, "media_type", "IMAGE")
ims.file_format = "PNG"
ims.color_mode = "RGB"
r.filepath = os.path.join(OUT_DIR, "f_")

blend_path = os.path.join(HERE, "karna_test.blend")
bpy.ops.wm.save_as_mainfile(filepath=blend_path)
print("Saved", blend_path)


# ---------------------------------------------------------------- render + MP4
def make_mp4():
    files = sorted(f for f in os.listdir(OUT_DIR) if f.startswith("f_") and f.endswith(".png"))
    if not files:
        warn("no frames to join"); return
    sc = bpy.data.scenes.new("Encode")
    sr = sc.render
    sr.resolution_x = r.resolution_x * r.resolution_percentage // 100
    sr.resolution_y = r.resolution_y * r.resolution_percentage // 100
    sr.resolution_percentage = 100
    sr.fps = FPS
    sc.frame_start, sc.frame_end = 1, len(files)
    tryset(sc.view_settings, "view_transform", "Standard")
    si = sr.image_settings
    if hasattr(si, "media_type"):
        si.media_type = "VIDEO"
    si.file_format = "FFMPEG"
    sr.ffmpeg.format = "MPEG4"
    sr.ffmpeg.codec = "H264"
    sr.ffmpeg.constant_rate_factor = "HIGH"
    sr.ffmpeg.ffmpeg_preset = "GOOD"
    sr.filepath = os.path.join(HERE, "renders", "karna_test_")
    se = sc.sequence_editor_create()
    coll = getattr(se, "strips", None)
    if coll is None:
        coll = se.sequences
    st = coll.new_image(name="frames", filepath=os.path.join(OUT_DIR, files[0]), channel=1, frame_start=1)
    for f in files[1:]:
        st.elements.append(f)
    sr.use_sequencer = True
    bpy.ops.render.render(animation=True, scene=sc.name)
    print("MP4 written to", os.path.join(HERE, "renders"))


if not SETUP_ONLY:
    bpy.ops.render.render(animation=True)
    try:
        make_mp4()
    except Exception as e:
        warn(f"MP4 join failed ({e}); the PNG frames are in {OUT_DIR}")

print("\n==== KahaniVerse: done ====")
if WARN:
    print("Warnings (send these to Claude):")
    for w in WARN:
        print(" -", w)

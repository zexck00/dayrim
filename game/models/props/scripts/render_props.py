"""Render preview pictures of a Dayrim prop set with Blender (pip package bpy).
Usage: python3 render_props.py <set dir with 3d/> <out dir> [night] [id,id]
Writes one picture per piece and <set>_3d_<day|night>_sheet.png.
"""
import bpy, sys, json, math, os, mathutils
from PIL import Image, ImageDraw
SRC, OUT = sys.argv[1], sys.argv[2]
NIGHT = len(sys.argv) > 3 and sys.argv[3] == 'night'
ONLY = sys.argv[4].split(',') if len(sys.argv) > 4 else None
os.makedirs(OUT, exist_ok=True)
meta = json.load(open(glob := [f'{SRC}/3d/{f}' for f in os.listdir(f'{SRC}/3d') if f.endswith('3d.json')][0]))
WALL = meta['set'] == 'wall'
RES = 360

def add_flame(p, h):
    """the Dayrim 3D flame (FLAME = path of its GLB, else ../../flames/3d/inferno.glb), a moment into its idle clip"""
    fn = os.environ.get('FLAME') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../flames/3d/inferno.glb'); old = set(bpy.data.objects)
    for o in old: o.animation_data_clear()              # the piece itself stays still
    bpy.ops.import_scene.gltf(filepath=fn); new = [o for o in bpy.data.objects if o not in old]
    e = bpy.data.objects.new('flame_holder', None); bpy.context.scene.collection.objects.link(e); e.location = p; e.scale = (h, h, h)
    for o in new:
        if o.parent is None: o.parent = e
        if o.type == 'MESH': o.visible_shadow = False
    bpy.context.scene.frame_set(9); bpy.context.view_layer.update()

done = []
for L in meta['pieces']:
    if ONLY and L['id'] not in ONLY: continue
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 40 if NIGHT else 24; sc.cycles.device = 'CPU'; sc.cycles.use_denoising = True
    sc.render.resolution_x = sc.render.resolution_y = RES
    sc.view_settings.view_transform = 'Standard'
    bpy.ops.import_scene.gltf(filepath=f"{SRC}/3d/{L['file']}")
    roots = [o for o in sc.objects if o.parent is None]
    w = bpy.data.worlds.new('W'); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes['Background']
    bg.inputs[0].default_value = (0.05, 0.06, 0.12, 1) if NIGHT else (0.78, 0.85, 0.95, 1)
    bg.inputs[1].default_value = 0.35 if NIGHT else 1.0
    bpy.ops.mesh.primitive_plane_add(size=30); g = bpy.context.object
    gm = bpy.data.materials.new('ground'); gm.use_nodes = True
    gm.node_tree.nodes['Principled BSDF'].inputs[0].default_value = (0.55, 0.45, 0.33, 1) if not NIGHT else (0.2, 0.18, 0.16, 1)
    g.data.materials.append(gm)
    if WALL:   # a plaster wall behind (glTF z=0 -> Blender y=0), hung at a height above the floor
        lift = L.get('hangHeight', 1.2)
        for o in roots: o.location.z += lift
        bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0.0005, 0), rotation=(math.radians(90), 0, 0)); wl = bpy.context.object
        wm = bpy.data.materials.new('wall'); wm.use_nodes = True
        wm.node_tree.nodes['Principled BSDF'].inputs[0].default_value = (0.55, 0.5, 0.43, 1) if not NIGHT else (0.25, 0.23, 0.22, 1)
        wl.data.materials.append(wm)
    else:
        lift = 0
    if not NIGHT:
        ld = bpy.data.lights.new('Sun', 'SUN'); ld.energy = 3.2; ld.angle = 0.2
        lo = bpy.data.objects.new('Sun', ld); sc.collection.objects.link(lo)
        lo.rotation_euler = (math.radians(48), math.radians(12), math.radians(-35))
    else:
        ld = bpy.data.lights.new('Moon', 'SUN'); ld.energy = 0.25; ld.color = (0.6, 0.7, 1)
        lo = bpy.data.objects.new('Moon', ld); sc.collection.objects.link(lo); lo.rotation_euler = (math.radians(50), 0, math.radians(30))
    for s in L['sockets']:
        x, y, z = s['position']; p = mathutils.Vector((x, -z, y + lift)); h = s['flameHeight']
        add_flame(p, h)
        if NIGHT:
            pl = bpy.data.lights.new('fl', 'POINT'); pl.energy = 25; pl.color = (1, 0.6, 0.25); pl.shadow_soft_size = 0.03
            po = bpy.data.objects.new('fl', pl); sc.collection.objects.link(po); po.location = p + mathutils.Vector((0, 0, h * 0.4))
    mn, mx = L['bboxMin'], L['bboxMax']
    ctr = mathutils.Vector(((mn[0] + mx[0]) / 2, -(mn[2] + mx[2]) / 2, (mn[1] + mx[1]) / 2 + lift))
    size = max(mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2])
    cd = bpy.data.cameras.new('c'); cd.lens = 50
    co = bpy.data.objects.new('c', cd); sc.collection.objects.link(co)
    dist = size * 2.6 + 0.2
    d = mathutils.Vector((0.45, -0.95, 0.42 if not WALL else 0.12)).normalized()
    co.location = ctr + d * dist
    co.rotation_euler = (ctr - co.location).to_track_quat('-Z', 'Y').to_euler(); sc.camera = co
    fn = f"{OUT}/{L['id']}{'_night' if NIGHT else ''}.png"
    sc.render.filepath = fn
    bpy.ops.render.render(write_still=True)
    done.append((L, fn))
    print('rendered', L['id'])

if not ONLY:
    cols = 5; rows = (len(done) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * RES, rows * (RES + 22)), (30, 30, 36))
    dr = ImageDraw.Draw(sheet)
    for i, (L, fn) in enumerate(done):
        x, y = i % cols * RES, i // cols * (RES + 22)
        sheet.paste(Image.open(fn).convert('RGB'), (x, y))
        dr.text((x + 6, y + RES + 4), L['name'], fill=(235, 235, 235))
    sheet.save(f"{OUT}/{meta['set']}_3d_{'night' if NIGHT else 'day'}_sheet.png")

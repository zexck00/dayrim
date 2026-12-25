"""Render preview pictures of the lamp post GLBs with Blender (pip package bpy).
Usage: python3 render3d.py <dir with GLBs and lamps3d.json> <out dir> [night]
"""
import bpy, sys, json, math, os, mathutils
SRC, OUT = sys.argv[1], sys.argv[2]
NIGHT = len(sys.argv) > 3 and sys.argv[3] == 'night'
ONLY = sys.argv[4].split(',') if len(sys.argv) > 4 else None
os.makedirs(OUT, exist_ok=True)
idx = json.load(open(f'{SRC}/lamps3d.json'))['lamps']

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

for L in idx:
    if ONLY and L['id'] not in ONLY: continue
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 48 if NIGHT else 32; sc.cycles.device = 'CPU'; sc.cycles.use_denoising = True
    sc.render.resolution_x, sc.render.resolution_y = 420, 600
    sc.view_settings.view_transform = 'Standard'
    bpy.ops.import_scene.gltf(filepath=f"{SRC}/{L['file']}")
    w = bpy.data.worlds.new('W'); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes['Background']
    bg.inputs[0].default_value = (0.05, 0.06, 0.12, 1) if NIGHT else (0.78, 0.85, 0.95, 1)
    bg.inputs[1].default_value = 0.35 if NIGHT else 1.0
    bpy.ops.mesh.primitive_plane_add(size=30); g = bpy.context.object
    gm = bpy.data.materials.new('ground'); gm.use_nodes = True
    gm.node_tree.nodes['Principled BSDF'].inputs[0].default_value = (0.42, 0.5, 0.36, 1) if not NIGHT else (0.2, 0.22, 0.2, 1)
    g.data.materials.append(gm)
    if not NIGHT:
        ld = bpy.data.lights.new('Sun', 'SUN'); ld.energy = 3.2; ld.angle = 0.2
        lo = bpy.data.objects.new('Sun', ld); sc.collection.objects.link(lo)
        lo.rotation_euler = (math.radians(48), math.radians(12), math.radians(-35))
    else:
        ld = bpy.data.lights.new('Moon', 'SUN'); ld.energy = 0.25; ld.color = (0.6, 0.7, 1)
        lo = bpy.data.objects.new('Moon', ld); sc.collection.objects.link(lo); lo.rotation_euler = (math.radians(50), 0, math.radians(30))
    # a 3D flame at each socket (glTF y-up -> Blender z-up)
    for s in L['sockets']:
        x, y, z = s['position']; p = mathutils.Vector((x, -z, y)); h = s['flameHeight']
        add_flame(p, h)
        if NIGHT:
            pl = bpy.data.lights.new('fl', 'POINT'); pl.energy = 60; pl.color = (1, 0.6, 0.25); pl.shadow_soft_size = 0.05
            po = bpy.data.objects.new('fl', pl); sc.collection.objects.link(po); po.location = p + mathutils.Vector((0, 0, h * 0.4))
    H = L['height']; Wd = L['width']
    target = mathutils.Vector((0, 0, H * 0.5))
    # centre on the model's horizontal middle
    xs = [v[0] for o in sc.objects if o.type == 'MESH' and o.name != g.name and not o.name.startswith(('inferno', 'ember')) for v in [o.matrix_world @ mathutils.Vector(c) for c in o.bound_box]]
    target.x = (min(xs) + max(xs)) / 2
    cd = bpy.data.cameras.new('c'); cd.lens = 50
    co = bpy.data.objects.new('c', cd); sc.collection.objects.link(co)
    dist = max(H * 2.25, Wd * 3.2)
    co.location = target + mathutils.Vector((dist * 0.42, -dist * 0.9, dist * 0.12))
    co.rotation_euler = (target - co.location).to_track_quat('-Z', 'Y').to_euler(); sc.camera = co
    sc.render.filepath = f"{OUT}/{L['id']}{'_night' if NIGHT else ''}.png"
    bpy.ops.render.render(write_still=True)
    print('rendered', L['id'])

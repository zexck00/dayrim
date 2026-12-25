"""Render preview pictures of a Dayrim nature set with Blender (pip package bpy).
Usage: python3 render_nature.py <set dir with 3d/> <out dir> [id,id or all] [view: front|back|top|low|close] [size px] [sheet name]
A 1.7 m figure stands beside each piece to show the scale. Writes one picture per piece and a contact sheet.
"""
import bpy, sys, json, math, os, mathutils
from PIL import Image, ImageDraw
SRC, OUT = sys.argv[1], sys.argv[2]
arg = lambda i, d: sys.argv[i] if len(sys.argv) > i else d
ONLY = None if arg(3, 'all') == 'all' else arg(3, '').split(',')
VIEW = arg(4, 'front'); RES = int(arg(5, '420')); SHEET = arg(6, '')
os.makedirs(OUT, exist_ok=True)
meta = json.load(open([f'{SRC}/3d/{f}' for f in os.listdir(f'{SRC}/3d') if f.endswith('3d.json')][0]))
KEY = meta['set']; WIDE = KEY in ('hills', 'waterfalls', 'rivers'); SKY = KEY in ('moons', 'suns', 'planets', 'stars', 'clouds'); NIGHT = SKY and KEY not in ('suns', 'clouds')
FIGURE = WIDE or KEY in ('trees', 'plants', 'rocks')
def mat(name, col, rough=0.9):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']; b.inputs[0].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; return m
done = []
for L in meta['pieces']:
    if ONLY and L['id'] not in ONLY: continue
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 20; sc.cycles.device = 'CPU'; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 5; sc.cycles.transparent_max_bounces = 12
    sc.render.resolution_x = RES if not WIDE else int(RES * 1.5); sc.render.resolution_y = RES
    sc.view_settings.view_transform = 'Standard'
    bpy.ops.import_scene.gltf(filepath=f"{SRC}/3d/{L['file']}")
    for m in bpy.data.materials:   # thin blades: a little of their own light, since Blender shades their back sides black
        if m.name.split('.')[0] in ('grass_blade', 'reed', 'fern', 'grass_tall', 'grass_wheat', 'grass_blue', 'clover') and m.use_nodes:
            b = m.node_tree.nodes['Principled BSDF']; b.inputs['Emission Color'].default_value = b.inputs['Base Color'].default_value; b.inputs['Emission Strength'].default_value = 0.4
    w = bpy.data.worlds.new('W'); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (0.02, 0.028, 0.075, 1) if NIGHT else (0.16, 0.42, 0.8, 1) if SKY else (0.62, 0.78, 0.95, 1); bg.inputs[1].default_value = 1.0 if SKY else 0.85
    mn, mx = L['bboxMin'], L['bboxMax']; size = max(mx[0] - mn[0], (mx[1] - max(mn[1], 0)) * (1.5 if WIDE else 1), (mx[2] - mn[2]) * (0.8 if WIDE else 1))
    if SKY: size = max(mx[0] - mn[0], mx[1] - mn[1])
    else:
        bpy.ops.mesh.primitive_plane_add(size=max(60, size * 14)); g = bpy.context.object
        g.data.materials.append(mat('ground', (0.33, 0.5, 0.2) if KEY not in ('pebbles', 'insects', 'branches', 'cutwood') else (0.5, 0.44, 0.33)))
    # the figure
    fx, fy = (mn[0] * 0.55 if WIDE else mn[0] - 0.45), -(mx[2] + (1.0 if WIDE else 0.1))
    for (z, r, h, c) in () if not FIGURE else ((0.45, 0.2, 0.9, (0.1, 0.15, 0.4)), (1.1, 0.24, 0.6, (0.8, 0.2, 0.12)), (1.52, 0.18, 0, (0.85, 0.6, 0.42))):
        if h: bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=(fx, fy, z))
        else: bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=(fx, fy, z))
        bpy.context.object.data.materials.append(mat('fig', c))
    ld = bpy.data.lights.new('Sun', 'SUN'); ld.energy = 3.4; ld.angle = 0.05; ld.color = (1, 0.95, 0.86)
    lo = bpy.data.objects.new('Sun', ld); sc.collection.objects.link(lo); lo.rotation_euler = (math.radians(46), math.radians(14), math.radians(-38))
    ctr = mathutils.Vector(((mn[0] + mx[0]) / 2, -(mn[2] + mx[2]) / 2, (mx[1] + mn[1]) / 2 if SKY else mx[1] / 2 if not WIDE else max(mx[1], 0.5) / 2))
    cd = bpy.data.cameras.new('c'); cd.lens = 50; cd.clip_end = 2000; cd.clip_start = 0.001 if size < 1 else 0.05
    co = bpy.data.objects.new('c', cd); sc.collection.objects.link(co)
    d = {'front': (0.12, -1, 0.06) if SKY else (0.45, -0.95, 0.42 if WIDE else 0.2 if KEY == 'trees' else 0.5 if KEY != 'insects' else 0.75), 'back': (-0.5, 0.95, 0.4), 'top': (0.05, -0.55, 1.0), 'low': (0.2, -1, 0.08), 'close': (0.45, -0.95, 0.3)}[VIEW]
    if KEY == 'rivers' and VIEW == 'front': d = (0.5, -0.8, 0.75)
    d = mathutils.Vector(d).normalized()
    if VIEW == 'close': size *= 0.5; ctr.z *= 1.1
    co.location = ctr + d * (size * (1.75 if WIDE else 1.95) + (1.6 if FIGURE else 0) + (1.0 if KEY == 'rocks' else 0)); co.rotation_euler = (ctr - co.location).to_track_quat('-Z', 'Y').to_euler(); sc.camera = co
    fn = f"{OUT}/{L['id']}{'' if VIEW == 'front' else '_' + VIEW}.png"
    sc.render.filepath = fn; bpy.ops.render.render(write_still=True); done.append((L, fn)); print('rendered', L['id'], flush=True)
if SHEET and done:
    a = Image.open(done[0][1]).size; cols = 5 if a[0] == a[1] else 3; rows = (len(done) + cols - 1) // cols
    sh = Image.new('RGB', (cols * a[0], rows * (a[1] + 22)), (30, 30, 36)); dr = ImageDraw.Draw(sh)
    for i, (L, fn) in enumerate(done):
        x, y = i % cols * a[0], i // cols * (a[1] + 22); sh.paste(Image.open(fn).convert('RGB'), (x, y))
        dr.text((x + 6, y + a[1] + 4), L['name'] if '__' in L['id'] else f"{L['name']}   {L['size']['width']} x {L['size']['height']} x {L['size']['depth']} m (w, h, d)", fill=(235, 235, 235))
    sh.save(f'{OUT}/{SHEET}')

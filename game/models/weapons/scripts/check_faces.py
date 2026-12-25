"""Look for holes and inside-out faces: draws each weapon from 6 sides with every back face in red, twice:
as it rests, and with every hidden part (flash, shells, power glow ...) shown. A solid with no holes shows no red.
Usage: python3 check_faces.py <folder with weapons.json and 3d/, clip-less copies> <pictures dir> <part i> <of n> [id,id]"""
import bpy, sys, json, os, math, mathutils
import numpy as np
from PIL import Image
SRC, OUT, I, N = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); ONLY = sys.argv[5].split(',') if len(sys.argv) > 5 else None; os.makedirs(OUT, exist_ok=True); PID = os.getpid()
def emat(back):
    m = bpy.data.materials.new('t'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); o = nt.nodes.new('ShaderNodeOutputMaterial'); e = nt.nodes.new('ShaderNodeEmission'); nt.links.new(e.outputs[0], o.inputs[0]); g = nt.nodes.new('ShaderNodeNewGeometry')
    if back: mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[6].default_value = (0.25, 0.25, 0.25, 1); mx.inputs[7].default_value = (1, 0, 0, 1); nt.links.new(g.outputs['Backfacing'], mx.inputs[0]); nt.links.new(mx.outputs[2], e.inputs[0])
    else: e.inputs[0].default_value = (0, 0, 0.6, 1)
    return m
W = [w for w in json.load(open(f'{SRC}/weapons.json'))['weapons'] if not ONLY or w['id'] in ONLY][I::N]
for w in W:
    for hidden in (False, True):
        bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
        sc.render.engine = 'CYCLES'; sc.cycles.samples = 1; sc.cycles.use_denoising = False; sc.cycles.filter_width = 0.01; sc.cycles.max_bounces = 0; sc.render.film_transparent = True; sc.view_settings.view_transform = 'Raw'; sc.render.resolution_x = sc.render.resolution_y = int(os.environ.get('PX', 260))
        bpy.ops.import_scene.gltf(filepath=f"{SRC}/{w['file']}"); a, b = emat(True), emat(False); hid = 0
        for o in sc.objects:
            if hidden and max(o.scale) < 0.01: o.scale = (1, 1, 1); hid += 1
            if o.type == 'MESH': cull = o.active_material.use_backface_culling; o.data.materials.clear(); o.data.materials.append(a if cull else b)
        if hidden and not hid: continue
        bpy.context.view_layer.update()
        mn, mx = w['bboxMin'], w['bboxMax']; c = mathutils.Vector(((mn[0] + mx[0]) / 2, -(mn[2] + mx[2]) / 2, (mn[1] + mx[1]) / 2)); size = math.dist(mn, mx) * (1.5 if hidden else 1)
        cd = bpy.data.cameras.new('c'); cd.type = 'ORTHO'; cd.ortho_scale = size * 0.95; cd.clip_end = size * 10; cd.clip_start = size * 0.01; co = bpy.data.objects.new('c', cd); sc.collection.objects.link(co); sc.camera = co; worst = (0, None, ''); tot = 0
        for n, d in dict(front=(0.3, -1, 0.35), back=(-0.3, 1, 0.3), left=(-1, -0.25, 0.25), right=(1, 0.25, 0.25), top=(0.02, -0.15, 1), low=(0.4, -1, -0.5)).items():
            v = mathutils.Vector(d).normalized(); co.location = c + v * size * 3; co.rotation_euler = (-v).to_track_quat('-Z', 'Y').to_euler(); f = f'{OUT}/_{PID}.png'; sc.render.filepath = f; bpy.ops.render.render(write_still=True); p = np.array(Image.open(f).convert('RGBA')).astype(int); on = p[..., 3] > 100; red = on & (p[..., 0] > 180) & (p[..., 1] < 60); s = red.sum() / max(1, on.sum()); tot += s
            if s > worst[0]: worst = (s, p.astype(np.uint8), n)
        print(f"{w['id']:18s} {'shown ' if hidden else 'rest  '} red {100 * tot / 6:.3f}%  worst {worst[2]} {100 * worst[0]:.3f}%", flush=True)
        if worst[0] > 0.0015: Image.fromarray(worst[1]).save(f"{OUT}/{w['id']}_{'shown' if hidden else 'rest'}_{worst[2]}.png")
if os.path.exists(f'{OUT}/_{PID}.png'): os.remove(f'{OUT}/_{PID}.png')

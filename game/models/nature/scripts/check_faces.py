"""Look for holes and inside-out faces: draws each piece from 6 sides with every back face in red.
Usage: python3 check_faces.py <out dir with set folders> <set,set...> <pictures dir>
A solid with no holes shows no red. Prints the share of red pixels per piece and saves the worst view."""
import bpy, sys, json, os, math, mathutils
import numpy as np
from PIL import Image
SRC, SETS, OUT = sys.argv[1], sys.argv[2].split(','), sys.argv[3]; os.makedirs(OUT, exist_ok=True); PID = os.getpid()
def emat(back):
    m = bpy.data.materials.new('t'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); o = nt.nodes.new('ShaderNodeOutputMaterial'); e = nt.nodes.new('ShaderNodeEmission'); nt.links.new(e.outputs[0], o.inputs[0]); g = nt.nodes.new('ShaderNodeNewGeometry')
    if back: mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[6].default_value = (0.25, 0.25, 0.25, 1); mx.inputs[7].default_value = (1, 0, 0, 1); nt.links.new(g.outputs['Backfacing'], mx.inputs[0]); nt.links.new(mx.outputs[2], e.inputs[0])
    else: e.inputs[0].default_value = (0, 0, 0.6, 1)
    return m
for st in SETS:
    meta = json.load(open(f'{SRC}/{st}/3d/{st}3d.json'))
    for L in meta['pieces']:
        bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
        sc.render.engine = 'CYCLES'; sc.cycles.samples = 1; sc.cycles.use_denoising = False; sc.cycles.filter_width = 0.01; sc.cycles.max_bounces = 0; sc.render.film_transparent = True; sc.view_settings.view_transform = 'Raw'; sc.render.resolution_x = sc.render.resolution_y = 300
        bpy.ops.import_scene.gltf(filepath=f"{SRC}/{st}/3d/{L['file']}"); a, b = emat(True), emat(False)
        for o in sc.objects:
            if o.type == 'MESH': cull = o.active_material.use_backface_culling; o.data.materials.clear(); o.data.materials.append(a if cull else b)
        mn, mx = L['bboxMin'], L['bboxMax']; c = mathutils.Vector(((mn[0] + mx[0]) / 2, -(mn[2] + mx[2]) / 2, (mn[1] + mx[1]) / 2)); size = math.dist(mn, mx)
        cd = bpy.data.cameras.new('c'); cd.type = 'ORTHO'; cd.ortho_scale = size * 0.9; cd.clip_end = size * 10; cd.clip_start = size * 0.01; co = bpy.data.objects.new('c', cd); sc.collection.objects.link(co); sc.camera = co; worst = (0, None, ''); tot = 0
        for n, d in dict(front=(0.3, -1, 0.35), back=(-0.3, 1, 0.3), left=(-1, -0.25, 0.25), right=(1, 0.25, 0.25), top=(0.02, -0.15, 1), low=(0.4, -1, 0.04)).items():
            v = mathutils.Vector(d).normalized(); co.location = c + v * size * 3; co.rotation_euler = (-v).to_track_quat('-Z', 'Y').to_euler(); f = f'{OUT}/_{PID}.png'; sc.render.filepath = f; bpy.ops.render.render(write_still=True); p = np.array(Image.open(f).convert('RGBA')).astype(int); on = p[..., 3] > 100; red = on & (p[..., 0] > 180) & (p[..., 1] < 60); s = red.sum() / max(1, on.sum()); tot += s
            if s > worst[0]: worst = (s, p.astype(np.uint8), n)
        print(f"{st:10s} {L['id']:16s} red {100 * tot / 6:.3f}%  worst {worst[2]} {100 * worst[0]:.3f}%", flush=True)
        if worst[0] > 0.0006: Image.fromarray(worst[1]).save(f"{OUT}/{st}_{L['id']}_{worst[2]}.png")
    f = f'{OUT}/_{PID}.png'
    if os.path.exists(f): os.remove(f)

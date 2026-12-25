"""Turn a Dayrim nature set into pixel-art sprites in the look of the lamp posts and room props.
Usage: python3 nature_sprites.py <set dir with 3d/ (GLBs without clips)> <out dir> <pixels per metre> <turn degrees> <camera pitch degrees> <line depth m> [id,id]
Needs the pip package bpy (Blender), numpy and Pillow.
Draws material ids, depth and normals at the sprite's own pixel size (no anti-aliasing), then paints each pixel from a
5-tone palette per material and adds a black outline and black lines where one part stands in front of another.
Each sprite has its own canvas; <set>_sprites.json gives the anchor pixel (where the piece's origin lands).
"""
import bpy, sys, os, json, math, colorsys, mathutils
import numpy as np
from PIL import Image
SRC, OUT, PPM, TURN, PITCH, LINE = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4]), float(sys.argv[5]), float(sys.argv[6])
ONLY = sys.argv[7].split(',') if len(sys.argv) > 7 else None
TMP = f'{OUT}/_tmp{os.getpid()}'; os.makedirs(TMP, exist_ok=True)
meta = json.load(open([f'{SRC}/3d/{f}' for f in os.listdir(f'{SRC}/3d') if f.endswith('3d.json')][0])); SKY = meta['pieces'][0].get('mount') == 'sky'
PAD = 4; yaw, pit = math.radians(TURN), math.radians(PITCH)
def shift(a, dy, dx, fill=0):
    out = np.full_like(a, fill); H, W = a.shape[:2]
    out[max(dy, 0):H + min(dy, 0), max(dx, 0):W + min(dx, 0)] = a[max(-dy, 0):H + min(-dy, 0), max(-dx, 0):W + min(-dx, 0)]; return out
def srgb(c): c = np.clip(c, 0, 1); return np.where(c <= 0.0031308, 12.92 * c, 1.055 * np.power(c, 1 / 2.4) - 0.055)
def ramp(rgb, glossy):
    h, l, s = colorsys.rgb_to_hls(*rgb); out = []
    for dl, dh, ds in [(-0.30, 0.04, 0.05), (-0.15, 0.02, 0.03), (0, 0, 0), (0.13, -0.02, -0.02), (0.30 if glossy else 0.22, -0.04, -0.1)]:
        c = np.array(colorsys.hls_to_rgb((h + (dh if 0.1 < h < 0.6 else -dh)) % 1, min(max(l + dl, 0.04), 0.96), min(max(s + ds, 0), 1)))
        if dl < 0: k = min(max((l - 0.55) / 0.2, 0), 1); c = c * (1 - k) + np.array(rgb) * np.array([1 + dl * 1.45, 1 + dl * 1.4, 1 + dl * 1.1]) * k   # pale colours get soft shade, not a stronger colour
        out.append([round(v * 255) for v in np.clip(c, 0, 1)])
    return np.array(out, np.uint8)
def emit(name, color=None, node=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); o = nt.nodes.new('ShaderNodeOutputMaterial'); e = nt.nodes.new('ShaderNodeEmission'); nt.links.new(e.outputs[0], o.inputs[0])
    if node == 'depth': cd = nt.nodes.new('ShaderNodeCameraData'); nt.links.new(cd.outputs['View Z Depth'], e.inputs[0])
    elif node == 'normal': g = nt.nodes.new('ShaderNodeNewGeometry'); v = nt.nodes.new('ShaderNodeVectorMath'); v.operation = 'MULTIPLY_ADD'; v.inputs[1].default_value = v.inputs[2].default_value = (0.5, 0.5, 0.5); nt.links.new(g.outputs['Normal'], v.inputs[0]); nt.links.new(v.outputs[0], e.inputs[0])
    else: e.inputs[0].default_value = (*color, 1)
    return m
def exr(path): im = bpy.data.images.load(path); px = np.array(im.pixels[:], np.float32).reshape(im.size[1], im.size[0], 4)[::-1]; bpy.data.images.remove(im); return px
report = []
for L in meta['pieces']:
    if ONLY and L['id'] not in ONLY: continue
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 1; sc.cycles.use_denoising = False; sc.cycles.device = 'CPU'; sc.cycles.filter_width = 0.01; sc.cycles.max_bounces = 0
    sc.render.film_transparent = True; sc.render.dither_intensity = 0; sc.view_settings.view_transform = 'Raw'; sc.world = bpy.data.worlds.new('W')
    bpy.ops.import_scene.gltf(filepath=f"{SRC}/3d/{L['file']}")
    for o in [o for o in sc.objects if o.parent is None]: o.rotation_mode = 'XYZ'; o.rotation_euler.z += yaw
    bpy.context.view_layer.update(); meshes = [o for o in sc.objects if o.type == 'MESH']; names, mats = {}, []
    # camera frame: right = +x, view direction tilted down by the pitch
    fwd = np.array([0, math.cos(pit), -math.sin(pit)]); up = np.array([0, math.sin(pit), math.cos(pit)]); x0 = y0 = z0 = 1e9; x1 = y1 = z1 = -1e9
    for o in meshes:
        n = len(o.data.vertices); a = np.empty(n * 3, np.float32); o.data.vertices.foreach_get('co', a); M = np.array(o.matrix_world); p = a.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]
        if not SKY: p = p[p[:, 2] > -0.02 * 1] if (p[:, 2] > -0.02).any() else p     # parts under the ground do not count
        x0, x1 = min(x0, p[:, 0].min()), max(x1, p[:, 0].max()); v = p @ up; y0, y1 = min(y0, v.min()), max(y1, v.max()); d = p @ fwd; z0, z1 = min(z0, d.min()), max(z1, d.max())
        m = o.active_material; key = m.name.split('.')[0]
        if key not in names:
            b = m.node_tree.nodes['Principled BSDF']; base = np.array(b.inputs['Base Color'].default_value[:3]); em = np.array(b.inputs['Emission Color'].default_value[:3]) * b.inputs['Emission Strength'].default_value
            names[key] = len(mats); mats.append(dict(base=srgb(base), glossy=b.inputs['Metallic'].default_value > 0.3 or b.inputs['Roughness'].default_value < 0.35, lum=em.max() / max(base.max(), 0.05)))
        o['mid'] = names[key]
    W = int(math.ceil((x1 - x0) * PPM)) + 2 * PAD; H = int(math.ceil((y1 - y0) * PPM)) + 2 * PAD; W += W % 2; H += H % 2
    sc.render.resolution_x, sc.render.resolution_y = W, H
    cd = bpy.data.cameras.new('c'); cd.type = 'ORTHO'; cd.ortho_scale = max(W, H) / PPM; cd.clip_start = 0.01; cd.clip_end = (z1 - z0) + 40
    cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); sc.camera = cam; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; D0 = z0 - 5
    cam.location = np.array([cx, 0, 0]) + up * cy + fwd * D0; cam.rotation_euler = (math.radians(90) - pit, 0, 0); bpy.context.view_layer.update()
    ids = [emit(f'i{i}', ((i // 20 + 1) * 10 / 255, (i % 20 + 1) * 10 / 255, 0)) for i in range(len(mats))]; dm, nm = emit('d', node='depth'), emit('n', node='normal')
    def go(fn, name, fmt):
        for o in meshes: o.data.materials.clear(); o.data.materials.append(fn(o))
        s = sc.render.image_settings; s.file_format = fmt; s.color_mode = 'RGBA'; s.color_depth = '8' if fmt == 'PNG' else '32'; sc.render.filepath = f'{TMP}/{name}'; bpy.ops.render.render(write_still=True)
    go(lambda o: ids[o['mid']], 'i.png', 'PNG'); go(lambda o: dm, 'd.exr', 'OPEN_EXR'); go(lambda o: nm, 'n.exr', 'OPEN_EXR')
    a = np.array(Image.open(f'{TMP}/i.png')).astype(int); I = np.where(a[..., 3] > 127, (np.round(a[..., 0] / 10).astype(int) - 1) * 20 + np.round(a[..., 1] / 10).astype(int) - 1, -1)
    dep = np.where(I >= 0, exr(f'{TMP}/d.exr')[..., 0], 1e9); N = exr(f'{TMP}/n.exr')[..., :3] * 2 - 1
    if not SKY:                                              # cut off what lies under the ground
        ys = cy + (H / 2 - 0.5 - np.arange(H)) / PPM; wz = ys[:, None] * up[2] + (dep + D0) * fwd[2]; I = np.where((I >= 0) & (wz < -0.03), -1, I); dep = np.where(I >= 0, dep, 1e9)
    Lw = np.array([-0.55, -0.55, 0.62]); Lw /= np.linalg.norm(Lw); Hw = Lw - fwd; Hw /= np.linalg.norm(Hw); lam = np.clip((N * Lw).sum(-1), 0, 1); spec = (N * Hw).sum(-1)
    img = np.zeros((H, W, 4), np.uint8)
    for i, m in enumerate(mats):
        sel = I == i
        if not sel.any(): continue
        t = np.minimum(np.digitize(lam[sel], [0.12, 0.38, 0.68, 0.9]), 3)
        if m['glossy']: t = np.where(spec[sel] > 0.975, 4, t)
        if m['lum'] > 0.7: t = np.maximum(t, 2)
        img[sel, :3] = ramp(tuple(m['base']), m['glossy'])[t]; img[sel, 3] = 255
    solid = I >= 0; line = np.zeros_like(solid); edge = np.zeros_like(solid)
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)): line |= solid & (shift(I, dy, dx, -1) >= 0) & (dep - shift(dep, dy, dx, 1e9) > LINE); edge |= ~solid & shift(solid, dy, dx)
    img[line | edge] = (0, 0, 0, 255); Image.fromarray(img).save(f"{OUT}/{L['id']}.png", optimize=True)
    o0 = -(up * cy)[1] * 0   # the origin projects to (0, 0) in the camera frame
    report.append(dict(id=L['id'], name=L['name'], image=f"{L['id']}.png", width=W, height=H, anchor=dict(x=int(round(W / 2 - cx * PPM - 0.5)), y=int(round(H / 2 + cy * PPM - 0.5)))))
    print('sprite', L['id'], W, H, flush=True)
old = {}
f = f"{OUT}/{meta['set']}_sprites.json"
json.dump(dict(set=meta['set'], pixels_per_metre=PPM, view=('straight on' if TURN == 0 else f'turned {TURN:g} degrees') + (', level camera' if PITCH == 0 else f', camera looking down {PITCH:g} degrees'),
               anchor="pixel where the piece's origin lands" + (' (its centre)' if SKY else ' (centre of its footprint on the ground)'), pieces=report), open(f, 'w'), indent=1)
import shutil; shutil.rmtree(TMP, ignore_errors=True)

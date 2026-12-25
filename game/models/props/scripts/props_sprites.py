"""Turn a Dayrim prop set into pixel-art sprites that match the lamp posts and flames.
Usage: python3 props_sprites.py <set dir with 3d/> <out dir> [pixels per metre, default 80] [turn in degrees, default 0]
Needs the pip package bpy (Blender) and numpy, Pillow.

For each lamp it renders material ids, depth and normals at the sprite's own pixel size
(no anti-aliasing), then paints each pixel from a 5-tone palette per material,
adds a black outline like the flames, and splits the picture into:
  <id>.png        the whole lamp post, unlit
  <id>_back.png   everything behind the flame
  <id>_front.png  glass and the parts in front of the flame (draw after the flame)
  <id>_mask.png   where a flame may show (opaque white; inside the glass); all white for open lamps
The back/front/mask files are only made for pieces with flame sockets (candles).
All sprites of one set share one canvas size; the json gives each piece's anchor pixel (its origin).
"""
import bpy, sys, os, json, math, colorsys, mathutils
import numpy as np
from PIL import Image

SRC, OUT = sys.argv[1], sys.argv[2]
PPM = int(sys.argv[3]) if len(sys.argv) > 3 else 80   # pixels per metre (80 matches the lamp posts)
TMP = OUT + '/_tmp'; os.makedirs(TMP, exist_ok=True)
meta = json.load(open([f'{SRC}/3d/{f}' for f in os.listdir(f'{SRC}/3d') if f.endswith('3d.json')][0]))
idx = meta['pieces']
YAW = math.radians(float(sys.argv[4])) if len(sys.argv) > 4 else 0   # 0 = straight-on like the lamp post sprites; 30 = turned so the depth shows
PAD = 6
def span(p):   # width on screen after the turn (screen x = x cos + z sin), from the bounding box corners
    xs = [x * math.cos(YAW) + z * math.sin(YAW) for x in (p['bboxMin'][0], p['bboxMax'][0]) for z in (p['bboxMin'][2], p['bboxMax'][2])]
    return max(xs) - min(xs)
W = int(math.ceil(max(span(p) for p in idx) * PPM)) + 2 * PAD
W += W % 2
H = int(math.ceil(max(p['bboxMax'][1] for p in idx) * PPM)) + 2 * PAD
GROUND = H - 4           # pixel row of y = 0
TRANSLUCENT = {'glass'}
YAWS = {}
FRONT_ROWS = {}
LINE_DEPTH = 0.05 if meta['set'] == 'books' or PPM > 120 else 0.1   # depth jump (metres) that gets a black line

def shift(a, dy, dx, fill=0):
    """Move an array by dy, dx without wrapping round the edges."""
    out = np.full_like(a, fill)
    H_, W_ = a.shape[:2]
    out[max(dy, 0):H_ + min(dy, 0), max(dx, 0):W_ + min(dx, 0)] = a[max(-dy, 0):H_ + min(-dy, 0), max(-dx, 0):W_ + min(-dx, 0)]
    return out


def srgb(c):
    c = np.clip(c, 0, 1)
    return np.where(c <= 0.0031308, 12.92 * c, 1.055 * np.power(c, 1 / 2.4) - 0.055)

def ramp(rgb, glossy):
    """5 tones from dark to light with a slight hue shift (cool shadows, warm lights)."""
    h, l, s = colorsys.rgb_to_hls(*rgb)
    out = []
    for k, (dl, dh, ds) in enumerate([(-0.30, 0.04, 0.05), (-0.15, 0.02, 0.03), (0, 0, 0), (0.13, -0.02, -0.02), (0.30 if glossy else 0.22, -0.04, -0.1)]):
        hh = (h + (dh if h > 0.1 and h < 0.6 else -dh)) % 1
        ll = min(max(l + dl, 0.04), 0.96); ss = min(max(s + ds, 0), 1)
        out.append([round(v * 255) for v in colorsys.hls_to_rgb(hh, ll, ss)])
    return np.array(out, np.uint8)

def emit_mat(name, color=None, node=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    o = nt.nodes.new('ShaderNodeOutputMaterial'); e = nt.nodes.new('ShaderNodeEmission')
    nt.links.new(e.outputs[0], o.inputs[0])
    if node == 'depth':
        cd = nt.nodes.new('ShaderNodeCameraData'); mth = nt.nodes.new('ShaderNodeMath'); mth.operation = 'DIVIDE'; mth.inputs[1].default_value = 20
        nt.links.new(cd.outputs['View Z Depth'], mth.inputs[0]); nt.links.new(mth.outputs[0], e.inputs[0])
    elif node == 'normal':
        g = nt.nodes.new('ShaderNodeNewGeometry'); vm = nt.nodes.new('ShaderNodeVectorMath'); vm.operation = 'MULTIPLY_ADD'
        vm.inputs[1].default_value = (0.5, 0.5, 0.5); vm.inputs[2].default_value = (0.5, 0.5, 0.5)
        nt.links.new(g.outputs['Normal'], vm.inputs[0]); nt.links.new(vm.outputs[0], e.inputs[0])
    else:
        e.inputs[0].default_value = (*color, 1)
    return m

def render(path, depth16=False):
    sc = bpy.context.scene
    sc.render.image_settings.file_format = 'PNG'
    sc.render.image_settings.color_depth = '16' if depth16 else '8'
    sc.render.image_settings.color_mode = 'RGBA'
    sc.render.filepath = path; bpy.ops.render.render(write_still=True)
    return np.array(Image.open(path))

def read16(path):
    im = bpy.data.images.load(path); px = np.array(im.pixels[:], np.float32).reshape(im.size[1], im.size[0], 4)[::-1]
    bpy.data.images.remove(im); return px

flames_used = {}
report = []
for L in idx:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 1; sc.cycles.use_denoising = False; sc.cycles.device = 'CPU'
    sc.cycles.filter_width = 0.01; sc.cycles.max_bounces = 0
    sc.render.resolution_x, sc.render.resolution_y = W, H
    sc.render.film_transparent = True
    sc.render.dither_intensity = 0
    sc.view_settings.view_transform = 'Raw'; sc.view_settings.look = 'None'
    sc.display_settings.display_device = 'sRGB'
    sc.world = bpy.data.worlds.new('W'); sc.world.use_nodes = True
    sc.world.node_tree.nodes['Background'].inputs[1].default_value = 0
    L.setdefault('sockets', [])
    bpy.ops.import_scene.gltf(filepath=f"{SRC}/3d/{L['file']}")
    meshes = [o for o in sc.objects if o.type == 'MESH']
    # original materials -> palette
    mats = []
    for o in meshes:
        m = o.active_material; bsdf = m.node_tree.nodes.get('Principled BSDF') if m.use_nodes else None
        base = list(bsdf.inputs['Base Color'].default_value)[:3] if bsdf else [0.5, 0.5, 0.5]
        metal = bsdf.inputs['Metallic'].default_value if bsdf else 0; rough = bsdf.inputs['Roughness'].default_value if bsdf else 0.5
        name = m.name.split('.')[0]
        emis = list(bsdf.inputs['Emission Color'].default_value)[:3] if bsdf else [0, 0, 0]
        mats.append(dict(obj=o, name=name, base=srgb(np.array(base)), metal=metal, rough=rough, emis=sum(emis) > 0.05))
    # turn the lamp, centre the camera on it
    root = [o for o in sc.objects if o.parent is None]
    for o in root: o.rotation_mode = 'XYZ'; o.rotation_euler.z += YAWS.get(L['id'], YAW)
    bpy.context.view_layer.update()
    cd = bpy.data.cameras.new('cam'); cd.type = 'ORTHO'; cd.ortho_scale = max(W, H) / PPM   # Blender's ortho scale covers the longer side
    cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
    cam.rotation_euler = (math.radians(90), 0, 0)   # looks along +y, z up
    xs = [ (o.matrix_world @ mathutils.Vector(c)).x for o in meshes for c in o.bound_box]
    cx = (min(xs) + max(xs)) / 2
    cam.location = (cx, -10, (H / 2 - (H - GROUND)) / PPM)
    bpy.context.view_layer.update()
    # sockets in pixels and depth
    socks = []
    for s in L['sockets']:
        ob = sc.objects.get(s['name'])
        p = ob.matrix_world.translation.copy()
        from bpy_extras.object_utils import world_to_camera_view
        co = world_to_camera_view(sc, cam, p)
        socks.append(dict(name=s['name'], x=int(round(co.x * W - 0.5)), y=int(round((1 - co.y) * H - 0.5)), depth=p.y + 10, h=s['flameHeight']))
    # light direction in world space: from upper left, a bit towards the camera
    Lw = np.array([-0.55, -0.55, 0.62]); Lw /= np.linalg.norm(Lw)
    Hw = Lw + np.array([0, -1, 0]); Hw /= np.linalg.norm(Hw)

    def set_all(fn, hide_trans):
        for i, m in enumerate(mats):
            o = m['obj']; o.data.materials.clear(); o.data.materials.append(fn(i, m))
            o.hide_render = hide_trans and m['name'] in TRANSLUCENT
    idm = [emit_mat(f'id{i}', ((i + 1) * 8 / 255, 0, 0)) for i in range(len(mats))]
    dm = emit_mat('depth', node='depth'); nm = emit_mat('normal', node='normal')
    set_all(lambda i, m: idm[i], False); render(f'{TMP}/ida.png'); ida = np.array(Image.open(f'{TMP}/ida.png'))
    set_all(lambda i, m: idm[i], True); render(f'{TMP}/idb.png'); idb = np.array(Image.open(f'{TMP}/idb.png'))
    sc.render.image_settings.color_depth = '16'
    set_all(lambda i, m: dm, True); sc.render.filepath = f'{TMP}/dep.png'; sc.render.image_settings.file_format = 'OPEN_EXR'; sc.render.image_settings.color_depth = '32'
    sc.render.filepath = f'{TMP}/dep.exr'; bpy.ops.render.render(write_still=True); dep = read16(f'{TMP}/dep.exr')
    set_all(lambda i, m: nm, True); sc.render.filepath = f'{TMP}/nor.exr'; bpy.ops.render.render(write_still=True); nor = read16(f'{TMP}/nor.exr')
    sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_depth = '8'

    def ids(a):
        out = np.where(a[..., 3] > 127, np.round(a[..., 0] / 8).astype(int) - 1, -1)
        return out
    IA, IB = ids(ida), ids(idb)
    D = np.where(IB >= 0, dep[..., 0] * 20, 1e9)
    N = nor[..., :3] * 2 - 1
    lam = np.clip((N * Lw).sum(-1), 0, 1)
    spec = (N * Hw).sum(-1)
    pal = [ramp(tuple(m['base'] / 1.0), m['metal'] > 0.3 or m['rough'] < 0.4) for m in mats]

    def paint(I, mask):
        img = np.zeros((H, W, 4), np.uint8)
        for i, m in enumerate(mats):
            sel = (I == i) & mask
            if not sel.any(): continue
            s = lam[sel]
            t = np.digitize(s, [0.12, 0.38, 0.68, 0.9])         # 0..4
            glossy = m['metal'] > 0.3 or m['rough'] < 0.4
            if glossy: t = np.where(spec[sel] > 0.965, 4, np.minimum(t, 3))
            else: t = np.minimum(t, 3)
            if m['emis']: t = np.maximum(t, 3)
            img[sel, :3] = pal[i][t]; img[sel, 3] = 255
        return img

    solid = IB >= 0
    # black lines where a part sits in front of another (depth jump), like the flames' outline
    line = np.zeros_like(solid)
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
        Dn = shift(D, dy, dx, 1e9); In = shift(IB, dy, dx, -1)
        line |= solid & (In >= 0) & (D - Dn > LINE_DEPTH)
    base = paint(IB, solid & ~line)
    base[line] = (0, 0, 0, 255)
    # translucent parts
    trans_ids = [i for i, m in enumerate(mats) if m['name'] in TRANSLUCENT]
    tmask = np.isin(IA, trans_ids) if trans_ids else np.zeros_like(solid)
    front = np.zeros((H, W, 4), np.uint8)
    # parts in front of the flame, near each socket
    near = np.zeros_like(solid)
    for s in socks:
        fh = int(round(s['h'] * PPM)) + 12; fw = fh
        if L['id'] in FRONT_ROWS: fh = FRONT_ROWS[L['id']]
        y0, y1 = max(0, s['y'] - fh), min(H, s['y'] + 6); x0, x1 = max(0, s['x'] - fw), min(W, s['x'] + fw)
        box = np.zeros_like(solid); box[y0:y1, x0:x1] = True
        near |= box & solid & (D < s['depth'] - 0.02)
    front[near] = base[near]
    # glass: pale tint with a highlight streak; paper: its own colours, see-through a little
    for i in trans_ids:
        sel = (IA == i)
        if mats[i]['name'] == 'glass':
            front[sel] = (255, 240, 205, 95)
            for y in range(H):
                xs_ = np.where(sel[y])[0]
                if len(xs_) > 4:
                    for x in xs_[1:3]: front[y, x] = (255, 255, 255, 150)
        else:
            col = paint(np.where(sel, i, -1), sel)
            col[sel, 3] = 215; front[sel] = col[sel]
    # outline round the whole silhouette
    cover = solid | tmask
    edge = np.zeros_like(cover)
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
        edge |= ~cover & shift(cover, dy, dx)
    back = base.copy(); back[near] = 0
    # glass outline goes on the front layer, solid outline on the back
    adj_solid = np.zeros_like(cover)
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)): adj_solid |= shift(solid, dy, dx)
    back[edge & adj_solid] = (0, 0, 0, 255)
    front[edge & ~adj_solid] = (0, 0, 0, 255)
    # where a flame may show
    if trans_ids:
        mask = np.zeros((H, W), bool)
        for y in range(H):
            xs_ = np.where(tmask[y])[0]
            if len(xs_): mask[y, xs_.min():xs_.max() + 1] = True
    else:
        mask = np.ones((H, W), bool)
    full = Image.alpha_composite(Image.fromarray(back), Image.fromarray(front))
    full.save(f"{OUT}/{L['id']}.png")
    from bpy_extras.object_utils import world_to_camera_view
    oc = world_to_camera_view(sc, cam, mathutils.Vector((0, 0, 0)))
    rec = dict(id=L['id'], name=L['name'], description=L['description'], mount=L['mount'], width=W, height=H,
               image=f"{L['id']}.png", anchor=dict(x=int(round(oc.x * W - 0.5)), y=int(round((1 - oc.y) * H - 0.5))))
    if L['mount'] == 'wall': rec['hangHeight'] = L.get('hangHeight')
    if socks:
        Image.fromarray(back).save(f"{OUT}/{L['id']}_back.png")
        Image.fromarray(front).save(f"{OUT}/{L['id']}_front.png")
        mk = np.zeros((H, W, 4), np.uint8); mk[mask] = 255
        Image.fromarray(mk).save(f"{OUT}/{L['id']}_mask.png")   # white and opaque where a flame may show
        rec.update(back=f"{L['id']}_back.png", front=f"{L['id']}_front.png", mask=f"{L['id']}_mask.png",
                   sockets=[dict(name=s['name'], x=s['x'], y=s['y']) for s in socks])
    report.append(rec)
    print('sprite', L['id'], rec['anchor'], [(s['x'], s['y']) for s in socks])

json.dump(dict(set=meta['set'], pixels_per_metre=PPM, width=W, height=H,
               view=('straight on from the front' if YAW == 0 else f'turned {round(math.degrees(YAW))} degrees') + ', level camera',
               anchor='pixel where the piece\'s origin lands: floor centre for floor props, bottom centre of the back for wall pieces',
               candles='for pieces with sockets: draw back, then the flame (base centre at the socket pixel, clipped to mask), then front',
               pieces=report), open(f"{OUT}/{meta['set']}_sprites.json", 'w'), indent=1)
import shutil; shutil.rmtree(TMP, ignore_errors=True)

"""Preview pictures of the Dayrim weapons with Blender (pip package bpy).
Usage: python3 render_weapons.py <out dir with weapons.json and 3d/> <picture.png> <id,id,...> [cols] [cell px] [view: side|front|back|top|q] [samples] [labels 0/1]
Draws the weapons in a grid in one picture, each scaled to fill its cell; barrels point right, blades point up. Turns long upright weapons a little."""
import bpy, sys, json, math, os, mathutils
from PIL import Image, ImageDraw
SRC, OUT, IDS = sys.argv[1], sys.argv[2], sys.argv[3].split(',')
arg = lambda i, d: sys.argv[i] if len(sys.argv) > i else d
COLS = int(arg(4, '4')); PX = int(arg(5, '320')); VIEW = arg(6, 'q'); SAMP = int(arg(7, '16')); LAB = arg(8, '1') == '1'
J = {w['id']: w for w in json.load(open(f'{SRC}/weapons.json'))['weapons']}
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.samples = SAMP; sc.cycles.device = 'CPU'; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 4; sc.cycles.transparent_max_bounces = 10; sc.view_settings.view_transform = 'Standard'
rows = (len(IDS) + COLS - 1) // COLS; sc.render.threads_mode = "FIXED"; sc.render.threads = int(os.environ.get("THREADS", 4)); sc.render.resolution_x = COLS * PX; sc.render.resolution_y = rows * PX
w = bpy.data.worlds.new('W'); sc.world = w; w.use_nodes = True; nt = w.node_tree; bg = nt.nodes['Background']; bg.inputs[1].default_value = 1.0
# soft studio: bright above, grey-blue below, plain backdrop for the camera
tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); ramp = nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(tc.outputs['Generated'], sep.inputs[0]); mp = nt.nodes.new('ShaderNodeMapRange'); mp.inputs[1].default_value = -1; nt.links.new(sep.outputs[2], mp.inputs[0]); nt.links.new(mp.outputs[0], ramp.inputs[0])
e = ramp.color_ramp.elements; e[0].color = (0.10, 0.12, 0.17, 1); e[1].color = (1.0, 1.0, 1.0, 1); m1 = ramp.color_ramp.elements.new(0.5); m1.color = (0.33, 0.37, 0.45, 1); m2 = ramp.color_ramp.elements.new(0.62); m2.color = (0.62, 0.66, 0.72, 1)
lp = nt.nodes.new('ShaderNodeLightPath'); mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'; nt.links.new(lp.outputs['Is Camera Ray'], mix.inputs[0]); nt.links.new(ramp.outputs[0], mix.inputs[6]); mix.inputs[7].default_value = (0.36, 0.42, 0.52, 1); nt.links.new(mix.outputs[2], bg.inputs[0])
def light(energy, rot, col, ang=0.2):
    ld = bpy.data.lights.new('S', 'SUN'); ld.energy = energy; ld.angle = ang; ld.color = col; lo = bpy.data.objects.new('S', ld); sc.collection.objects.link(lo); lo.rotation_euler = [math.radians(a) for a in rot]
light(2.6, (50, 8, -28), (1, 0.96, 0.9)); light(1.2, (70, 0, 150), (0.75, 0.85, 1))
yaw, pitch = {'side': (90, 0), 'q': (62, 14), 'front': (12, 10), 'back': (150, 14), 'top': (90, 60), 'ql': (118, 14)}[VIEW]
for i, k in enumerate(IDS):
    wid = k.split('@')[0]; W = J[wid]; before = set(sc.objects); bpy.ops.import_scene.gltf(filepath=f"{SRC}/3d/{k}.glb" if os.path.exists(f"{SRC}/3d/{k}.glb") else f"{SRC}/{W['file']}")
    new = [o for o in sc.objects if o not in before]; roots = [o for o in new if o.parent is None]
    hold = bpy.data.objects.new('hold', None); sc.collection.objects.link(hold)
    for o in roots: o.parent = hold
    bpy.context.view_layer.update()
    # glTF +z is Blender -y. yaw turns +z towards the right of the picture
    yw, pt = W['view'] if VIEW == 'q' and 'view' in W else (yaw, pitch)
    r = mathutils.Matrix.Rotation(math.radians(pt), 4, 'X') @ mathutils.Matrix.Rotation(math.radians(yw), 4, 'Z')
    tall = W['size']['height'] > 2.2 * W['size']['length'] and W['size']['height'] > 0.24
    if tall: r = mathutils.Matrix.Rotation(math.radians(38), 4, 'Y') @ r
    pts = []
    for o in new:
        if o.type != 'MESH': continue
        m = r @ o.matrix_world
        if max(abs(v) for v in m.to_scale()) < 0.02: continue
        pts += [m @ v.co for v in o.data.vertices][::3]
    x0, x1 = min(p.x for p in pts), max(p.x for p in pts); z0, z1 = min(p.z for p in pts), max(p.z for p in pts); y0 = min(p.y for p in pts); y1 = max(p.y for p in pts)
    s = 0.86 / max(x1 - x0, z1 - z0); cx, cz = i % COLS + 0.5, rows - 0.5 - i // COLS
    hold.matrix_world = mathutils.Matrix.Translation((cx - s * (x0 + x1) / 2, -s * (y0 + y1) / 2, cz - s * (z0 + z1) / 2)) @ mathutils.Matrix.Scale(s, 4) @ r
cd = bpy.data.cameras.new('c'); cd.type = 'ORTHO'; cd.ortho_scale = max(COLS, rows); co = bpy.data.objects.new('c', cd); sc.collection.objects.link(co); co.location = (COLS / 2, -10, rows / 2); co.rotation_euler = (math.radians(90), 0, 0); sc.camera = co
sc.render.filepath = OUT; bpy.ops.render.render(write_still=True)
if LAB:
    im = Image.open(OUT).convert('RGB'); d = ImageDraw.Draw(im)
    for i, k in enumerate(IDS): d.text((i % COLS * PX + 8, i // COLS * PX + 6), k, fill=(255, 255, 255))
    im.save(OUT)

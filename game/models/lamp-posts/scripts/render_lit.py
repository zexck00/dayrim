"""Render preview pictures of the lit lamp posts and candles exactly as the files are, flame included (pip package bpy).
Usage: python3 render_lit.py <dir with *_lit*.glb> <out dir> [id,id] [picture width, 420 unless given]
"""
import bpy, sys, math, os, glob, mathutils
SRC, OUT = sys.argv[1], sys.argv[2]; ONLY = sys.argv[3].split(',') if len(sys.argv) > 3 and sys.argv[3] else None; RW = int(sys.argv[4]) if len(sys.argv) > 4 else 420
os.makedirs(OUT, exist_ok=True)
for fn in sorted(glob.glob(f'{SRC}/*_lit*.glb')):
    name = os.path.basename(fn)[:-4]; pid = name.split('_lit')[0]
    if ONLY and pid not in ONLY: continue
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 40; sc.cycles.device = 'CPU'; sc.cycles.use_denoising = True
    sc.render.resolution_x, sc.render.resolution_y = RW, RW * 10 // 7; sc.view_settings.view_transform = 'Standard'
    bpy.ops.import_scene.gltf(filepath=fn)
    for o in list(sc.objects):                          # play only the idle clip
        a = o.animation_data
        if a:
            a.action = None; keep = False
            for t in a.nla_tracks: t.mute = not t.name.startswith('idle'); keep |= not t.mute
            if not keep: o.animation_data_clear()
        if o.name.startswith('flame_socket'): o.scale = (1, 1, 1); o.rotation_mode = 'QUATERNION'
        if o.name.endswith('_body') and not o.type == 'MESH': o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (1, 0, 0, 0)
        if o.type == 'MESH' and ('_flame' in o.name or '_ember' in o.name): o.visible_shadow = False
    sc.frame_set(9); bpy.context.view_layer.update()
    ms = [o for o in sc.objects if o.type == 'MESH' and 'ember' not in o.name and 'Icosphere' not in o.name and 'flame' not in o.name]
    P = [o.matrix_world @ mathutils.Vector(c) for o in ms for c in o.bound_box]
    lo = mathutils.Vector([min(p[i] for p in P) for i in range(3)]); hi = mathutils.Vector([max(p[i] for p in P) for i in range(3)])
    w = bpy.data.worlds.new('W'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (0.10, 0.12, 0.22, 1); bg.inputs[1].default_value = 1.0
    ld = bpy.data.lights.new('Moon', 'SUN'); ld.energy = 1.1; ld.color = (0.75, 0.82, 1); o = bpy.data.objects.new('Moon', ld); sc.collection.objects.link(o); o.rotation_euler = (math.radians(48), math.radians(12), math.radians(-35))
    H = hi.z - lo.z; Wd = hi.x - lo.x; c = (lo + hi) / 2; dist = max(H * 2.25, Wd * 3.2)
    cd = bpy.data.cameras.new('c'); cd.lens = 50; cd.clip_start = 0.005; co = bpy.data.objects.new('c', cd); sc.collection.objects.link(co)
    co.location = c + mathutils.Vector((dist * 0.42, -dist * 0.9, dist * 0.12)); co.rotation_euler = (c - co.location).to_track_quat('-Z', 'Y').to_euler(); sc.camera = co
    sc.render.filepath = f'{OUT}/{name}.png'; bpy.ops.render.render(write_still=True); print('rendered', pid)

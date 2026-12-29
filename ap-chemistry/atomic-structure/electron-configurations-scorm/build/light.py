"""light.py: bakes the light on the orbitals (LIGHT in src/js/clouds.js) with Blender's Cycles renderer.

A soft, matte grey ball under one large softbox and a white room is rendered once; the page then looks up how bright a
surface facing any direction is, so an orbital can still be turned and combined by the student, offline.
Not part of the zip and not needed to build it. To change the light: pip install bpy (Blender as a Python module, in a
virtual environment), then: python build/light.py   (prints the new string)
"""
import base64, os, tempfile
import bpy
from mathutils import Vector

N = 32
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'
sc.cycles.samples = 512
sc.render.resolution_x = sc.render.resolution_y = N
sc.view_settings.view_transform = 'Raw'
sc.render.image_settings.file_format = 'OPEN_EXR'
sc.world = bpy.data.worlds.new('room')
sc.world.use_nodes = True
bg = sc.world.node_tree.nodes['Background']
bg.inputs[0].default_value = (1, 1, 1, 1)
bg.inputs[1].default_value = 0.55
bpy.ops.mesh.primitive_uv_sphere_add(segments=128, ring_count=64, radius=1)
ball = bpy.context.object
bpy.ops.object.shade_smooth()
m = bpy.data.materials.new('matte')
m.use_nodes = True
p = m.node_tree.nodes['Principled BSDF']
p.inputs['Base Color'].default_value = (0.6, 0.6, 0.6, 1)
p.inputs['Roughness'].default_value = 0.55
p.inputs['Subsurface Weight'].default_value = 0.5
p.inputs['Subsurface Scale'].default_value = 0.3
ball.data.materials.append(m)
lamp = bpy.data.lights.new('softbox', 'AREA')
lamp.energy, lamp.size = 420, 5
box = bpy.data.objects.new('softbox', lamp)
box.location = (-3.2, 4.6, 5.5)
box.rotation_euler = (-Vector(box.location)).to_track_quat('-Z', 'Y').to_euler()
sc.collection.objects.link(box)
cam = bpy.data.cameras.new('cam')
cam.type, cam.ortho_scale = 'ORTHO', 2
eye = bpy.data.objects.new('cam', cam)
eye.location = (0, 0, 10)
sc.collection.objects.link(eye)
sc.camera = eye
sc.render.filepath = os.path.join(tempfile.mkdtemp(), 'light.exr')
bpy.ops.render.render(write_still=True)
px = list(bpy.data.images.load(sc.render.filepath).pixels)
# brightness against the average of the ball, 128 = 1; rows from the bottom up; outside the ball, the nearest edge
raw = {}
for j in range(N):
    for i in range(N):
        x, y = (i + .5) / N * 2 - 1, (j + .5) / N * 2 - 1
        if x * x + y * y < 0.9:
            raw[i, j] = px[4 * (j * N + i)]
mean = sum(raw.values()) / len(raw)
out = bytearray()
for j in range(N):
    for i in range(N):
        near = (i, j) if (i, j) in raw else min(raw, key=lambda q: (q[0] - i) ** 2 + (q[1] - j) ** 2)
        out.append(max(0, min(255, round(128 * raw[near] / mean))))
print('LIGHT', min(out), max(out))
print(base64.b64encode(bytes(out)).decode())

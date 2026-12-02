"""Quick Blender (bpy) preview: render each GLB to a PNG with the Workbench engine.

    python scripts/render_glb.py out_dir public/models/lamp.glb public/models/mug.glb
"""
import math, os, sys
import bpy
from mathutils import Vector

out = sys.argv[1]
os.makedirs(out, exist_ok=True)
for path in sys.argv[2:]:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=path)
    sc = bpy.context.scene
    sc.render.engine = "BLENDER_WORKBENCH"
    sc.display.shading.light = "STUDIO"
    sc.display.shading.color_type = "MATERIAL"
    sc.render.resolution_x = sc.render.resolution_y = 480
    sc.render.film_transparent = False
    sc.world = bpy.data.worlds.new("w"); sc.world.color = (0.9, 0.88, 0.84)
    pts = [o.matrix_world @ Vector(c) for o in sc.objects if o.type == "MESH" for c in o.bound_box]
    lo = Vector((min(p[i] for p in pts) for i in range(3))); hi = Vector((max(p[i] for p in pts) for i in range(3)))
    c = (lo + hi) / 2; r = (hi - lo).length
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera = cam
    # glTF imports as Blender Z-up with front at -Y: look from front-right-above
    d = (Vector((0.0, -0.05, 1.0)) if os.environ.get("VIEW") == "top" else Vector((0.55, -1.0, 0.55))).normalized() * r * 1.5
    cam.location = c + d
    cam.rotation_euler = (c - cam.location).to_track_quat("-Z", "Y").to_euler()
    sc.render.filepath = os.path.join(out, os.path.basename(path).replace(".glb", ".png"))
    bpy.ops.render.render(write_still=True)
print("done")

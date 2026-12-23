"""
Kiss Quiet Blender 5.2 LTS Headless 3D Rendering Automation Script
Supports: Hero Stills, Interactive GLB Export, and Exploded-View / Orbit Animations.
100% Free & Open-Source (Blender 5.2 LTS + Infinigen + Poly Haven CC0).
"""
import argparse
import json
import math
import os
import sys
import urllib.request

try:
    import bpy
except ImportError:
    bpy = None


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    p = argparse.ArgumentParser(description="Kiss Quiet Blender 5.2 LTS Pipeline")
    p.add_argument("--job", required=True, help="Path to job JSON (e.g. examples/silent-g3-commercial.json)")
    p.add_argument("--output", default="./render_out/kq_", help="Output path prefix")
    return p.parse_args(argv)


def fetch_polyhaven_hdri(hdri_id: str, res: str, cache_dir: str) -> str:
    os.makedirs(cache_dir, exist_ok=True)
    out_file = os.path.join(cache_dir, f"{hdri_id}_{res}.hdr")
    if os.path.exists(out_file):
        return out_file
    url = f"https://api.polyhaven.com/files/{hdri_id}"
    req = urllib.request.Request(url, headers={"User-Agent": "KissQuiet-Blender-Pipeline/1.0"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    urllib.request.urlretrieve(data["hdri"][res]["hdr"]["url"], out_file)
    return out_file


def import_3d(path: str):
    if not path or not os.path.exists(path):
        return
    ext = os.path.splitext(path)[1].lower()
    if ext in {".glb", ".gltf"}:
        bpy.ops.import_scene.gltf(filepath=path)
    elif ext == ".fbx":
        bpy.ops.import_scene.fbx(filepath=path)
    elif ext == ".obj":
        bpy.ops.wm.obj_import(filepath=path)
    elif ext == ".blend":
        with bpy.data.libraries.load(path, link=False) as (src, dst):
            dst.collections = src.collections
        for col in dst.collections:
            if col:
                bpy.context.scene.collection.children.link(col)


def configure_scene(job):
    scene = bpy.context.scene
    b = job["blender"]
    scene.render.engine = "CYCLES" if b.get("engine", "CYCLES") == "CYCLES" else "BLENDER_EEVEE_NEXT"
    if scene.render.engine == "CYCLES":
        scene.cycles.samples = int(b.get("samples", 64))
        scene.cycles.use_denoising = bool(b.get("useDenoising", True))
    scene.render.resolution_x = int(b.get("width", 1920))
    scene.render.resolution_y = int(b.get("height", 1080))
    scene.render.fps = int(b.get("fps", 30))
    scene.frame_start = 1
    scene.frame_end = int(scene.render.fps * b.get("durationSeconds", 6))
    scene.view_settings.view_transform = b.get("colorManagement", "AgX")
    scene.render.image_settings.file_format = "PNG"


def setup_world_and_lights(job, cache_dir: str):
    sc = job["scene"]
    try:
        hdr = fetch_polyhaven_hdri(sc.get("polyHavenHdri", "studio_small_09"), sc.get("hdriResolution", "2k"), cache_dir)
        world = bpy.context.scene.world or bpy.data.worlds.new("KQWorld")
        bpy.context.scene.world = world
        world.use_nodes = True
        nt = world.node_tree
        nt.nodes.clear()
        out = nt.nodes.new("ShaderNodeOutputWorld")
        bg = nt.nodes.new("ShaderNodeBackground")
        env = nt.nodes.new("ShaderNodeTexEnvironment")
        env.image = bpy.data.images.load(hdr)
        bg.inputs["Strength"].default_value = float(sc.get("hdriStrength", 0.9))
        nt.links.new(env.outputs["Color"], bg.inputs["Color"])
        nt.links.new(bg.outputs["Background"], out.inputs["Surface"])
    except Exception as e:
        print(f"[INFO] Poly Haven HDRI skipped ({e}); continuing with studio area lights.")

    for name, energy, color, loc in [
        ("KQ_Key", 650, (1.0, 0.98, 0.95), (4.0, -4.0, 5.0)),
        ("KQ_Rim", 420, (0.22, 0.74, 0.97), (-4.5, 3.5, 3.8)),
        ("KQ_Fill", 180, (0.95, 0.96, 1.0), (-3.5, -3.5, 2.5)),
    ]:
        ld = bpy.data.lights.new(name=name, type="AREA")
        ld.energy = energy
        ld.color = color
        ld.size = 2.4
        lo = bpy.data.objects.new(name=name, object_data=ld)
        lo.location = loc
        bpy.context.collection.objects.link(lo)


def setup_camera(job):
    cam_cfg = job["camera"]
    bpy.ops.object.empty_add(type="PLAIN_AXES", location=(0, 0, 0.6))
    target = bpy.context.active_object
    target.name = "KQ_CameraTarget"

    cd = bpy.data.cameras.new("KQ_Camera")
    cd.lens = float(cam_cfg.get("lensMm", 50))
    co = bpy.data.objects.new("KQ_Camera", cd)
    bpy.context.collection.objects.link(co)
    bpy.context.scene.camera = co

    c = co.constraints.new(type="TRACK_TO")
    c.target = target
    c.track_axis = "TRACK_NEGATIVE_Z"
    c.up_axis = "UP_Y"

    r = float(cam_cfg.get("orbitRadius", 4.0))
    z = float(cam_cfg.get("height", 1.55))
    for frame, deg in [(1, cam_cfg.get("startAngleDeg", -35)), (bpy.context.scene.frame_end, cam_cfg.get("endAngleDeg", 35))]:
        rad = math.radians(deg)
        co.location = (r * math.sin(rad), -r * math.cos(rad), z)
        co.keyframe_insert(data_path="location", frame=frame)


def main():
    if bpy is None:
        print("Execute inside Blender 5.2 LTS: blender --background --python scripts/render_pipeline.py -- --job examples/silent-g3-commercial.json")
        return
    args = parse_args()
    with open(args.job, "r", encoding="utf-8") as f:
        job = json.load(f)

    bpy.ops.wm.read_factory_settings(use_empty=True)
    configure_scene(job)

    cache_dir = os.path.join(os.path.dirname(os.path.abspath(args.job)), "..", "resources", "cache_hdri")
    setup_world_and_lights(job, cache_dir)

    infinigen_path = job["scene"].get("infinigenBlend", "")
    if infinigen_path:
        import_3d(infinigen_path)
    else:
        bpy.ops.mesh.primitive_plane_add(size=18, location=(0, 0, 0))
        floor = bpy.context.active_object
        mat = bpy.data.materials.new("KQ_ObsidianMirror")
        mat.use_nodes = True
        bsdf = mat.node_tree.nodes.get("Principled BSDF")
        if bsdf:
            bsdf.inputs["Base Color"].default_value = (0.02, 0.025, 0.035, 1.0)
            bsdf.inputs["Roughness"].default_value = 0.2
        floor.data.materials.append(mat)

    import_3d(job.get("productAsset", ""))
    setup_camera(job)

    os.makedirs(os.path.dirname(os.path.abspath(args.output)), exist_ok=True)
    outputs = job.get("outputs", ["still-hero"])
    if "interactive-glb" in outputs:
        bpy.ops.export_scene.gltf(filepath=f"{args.output}model.glb", export_format="GLB")
    if "animation-frames" in outputs:
        bpy.context.scene.render.filepath = args.output
        bpy.ops.render.render(animation=True)
    elif "still-hero" in outputs:
        bpy.context.scene.render.filepath = f"{args.output}hero.png"
        bpy.ops.render.render(write_still=True)


if __name__ == "__main__":
    main()

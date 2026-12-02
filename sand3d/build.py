"""Build every sand3d model into public/models/*.glb.

    pip install sand3d      # Python 3.11 - 3.13 (bundles Blender's bpy)
    python sand3d/build.py              # everything
    python sand3d/build.py door lamp    # only some

Edit src/data/profile.json (skills, mug emblem, ...) and re-run to regenerate the personalised models.
"""
import importlib
import pathlib
import sys
import traceback

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import sand3d as s3d  # noqa: E402
from _common import ROOT, PROFILE  # noqa: E402

OUT = ROOT / "public" / "models"
OUT.mkdir(parents=True, exist_ok=True)

# model name -> (module, build kwargs). Several GLBs can come from one module.
MODELS = {
    "door": ("door", {}),
    "monitor": ("monitor", {}),
    "keyboard": ("keyboard", {}),
    "mug": ("mug", {"emblem": PROFILE["mug"]["emblem"], "color": PROFILE["mug"]["color"]}),
    "lamp": ("lamp", {}),
    "desk": ("desk", {}),
    "shelf": ("shelf", {"books": len(PROFILE["skills"]) + len(PROFILE["certificates"])}),
    "clock": ("clock", {}),
    "robot": ("robot", {}),
    "gears": ("gears", {}),
    "radio": ("radio", {}),
    "plaque_linkedin": ("plaque", {"label": "in"}),
    "plaque_github": ("plaque", {"label": "</>", "color": "#c8613f", "text_size": 70}),
    "plant": ("plant", {}),
    "trophy": ("trophy", {"text": "BEST BUILD"}),
    "bike": ("bike", {}),
}


def main(only):
    failed = []
    for name, (module, kwargs) in MODELS.items():
        if only and name not in only:
            continue
        try:
            s3d.empty_scene()
            mod = importlib.import_module(module)
            root = mod.build(**kwargs)
            path = OUT / f"{name}.glb"
            s3d.export(root, str(path))
            print(f"ok   {name:<18} {path.stat().st_size / 1024:7.1f} KB")
        except Exception:  # keep going: one bad model must not block the others
            failed.append(name)
            print(f"FAIL {name}")
            traceback.print_exc()
    if failed:
        print("\nfailed:", ", ".join(failed))
        sys.exit(1)


if __name__ == "__main__":
    main(set(sys.argv[1:]))

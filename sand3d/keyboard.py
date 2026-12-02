"""Keyboard whose keys are generated with grid(): rows x cols (+ a space bar)."""
import sand3d as s3d
from palette import CHARCOAL, CREAM, TERRA, TEAL


def build(cols=13, rows=4, pitch=32, key=26, color=CHARCOAL, key_color=CREAM, accent=TERRA):
    w, d = cols * pitch + 24, (rows + 1) * pitch + 22
    base = s3d.extrude("case", s3d.rect(w, d, 10), 16)
    s3d.material(base, "plastic", color)
    frames = s3d.grid(cols, rows, pitch, pitch, on=s3d.local(base, 0, (pitch) / 2, 16))
    proto = s3d.box("key", key, key, 7)
    keys = s3d.at(proto, on=frames)
    keys = keys if isinstance(keys, list) else [keys]
    for i, k in enumerate(keys):
        s3d.material(k, "plastic", accent if i in (0, cols * rows - 1) else key_color, roughness=0.6)
    space = s3d.box("space_bar", key * 5 + pitch, key, 7)
    s3d.at(space, y=-(rows * pitch) / 2 - 2 + 0, z=16)
    s3d.at(space, y=-(rows + 0.5) * pitch / 2 - 4)
    s3d.material(space, "plastic", TEAL, roughness=0.6)
    return s3d.assembly("keyboard", base, s3d.group("keys", *keys), space)

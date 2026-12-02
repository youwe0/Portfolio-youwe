"""Small trophy on a walnut base with a brass plaque (text is a parameter)."""
import sand3d as s3d
from palette import WOOD_DARK, BRASS, MUSTARD


def build(text="BEST BUILD", h=170):
    base = s3d.extrude("base", s3d.rect(90, 60, 6), 24)
    s3d.material(base, "walnut", WOOD_DARK)
    plaque = s3d.box("name_plaque", 70, 2, 14)
    s3d.at(plaque, y=-30, z=5)
    s3d.material(plaque, "brass")
    label = s3d.extrude("plaque_text", s3d.text(text, 7), 0.8, on=s3d.bbox(plaque, "-Y"))
    s3d.material(label, "painted_metal", "#2a2522")
    stem = s3d.revolve("stem", [(0, 24), (7, 24), (6, 40), (14, 52), (6, 60), (5, 90), (0, 90)])
    cup = s3d.revolve("cup", [(0, 86), (14, 90), (36, 118), (36, h - 6), (33, h), (30, h - 6), (30, 120), (10, 98), (0, 98)])
    star = s3d.polygon(5, 30)
    emblem = s3d.extrude("emblem", star, 4, on=s3d.local(cup, 0, -35.5, 135, rx=90))
    for p in (stem, cup):
        s3d.material(p, "brass")
    s3d.material(emblem, "plastic", MUSTARD, emission=0.4)
    return s3d.assembly("trophy", base, plaque, label, stem, cup, emblem)

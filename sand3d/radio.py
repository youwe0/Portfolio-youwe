"""Little radio: speaker grille from grid(), threaded antenna, and a knurled dial. Joint: dial_knob (continuous about Y).
The web scene turns the dial when you toggle the ambient music."""
import sand3d as s3d
from palette import TERRA, CREAM, CHARCOAL, BRASS, WOOD_DARK


def build(w=230, d=90, h=130, color=TERRA):
    body = s3d.extrude("radio_body", s3d.rect(w, d, 14), h)
    s3d.material(body, "painted_metal", color, roughness=0.5)
    grille = []
    frames = s3d.grid(7, 5, 14, 14, on=s3d.local(body, -42, -d / 2, h / 2 - 5, rx=-90))
    proto = s3d.cylinder("hole", 7, 3)
    grille = s3d.at(proto, on=frames)
    grille = grille if isinstance(grille, list) else [grille]
    for g in grille:
        s3d.material(g, "plastic", CHARCOAL)
    dial_base = s3d.cylinder("dial_base", 52, 6)
    s3d.at(dial_base, x=w / 2 - 44, y=-d / 2, z=h / 2 - 5, rx=-90)
    s3d.material(dial_base, "brass")
    dial = s3d.knurl("dial", 40, 18, pitch=3)
    s3d.at(dial, x=w / 2 - 44, y=-d / 2 - 6, z=h / 2 - 5, rx=-90)
    s3d.material(dial, "brass")
    mark = s3d.box("dial_mark", 4, 5, 18)
    s3d.at(mark, x=w / 2 - 44, y=-d / 2 - 22, z=h / 2 - 5 + 10)
    s3d.material(mark, "plastic", CHARCOAL)
    dial_g = s3d.group("dial_group", dial, mark)
    ant = s3d.thread("antenna", 6, 150, 3)
    s3d.at(ant, x=-w / 2 + 24, z=h, rx=-12)
    s3d.material(ant, "steel")
    feet = [s3d.cylinder(f"foot_{i}", 12, 5) for i in range(2)]
    s3d.at(feet[0], x=-w / 2 + 25, z=-5)
    s3d.at(feet[1], x=w / 2 - 25, z=-5)
    for f in feet:
        s3d.material(f, "rubber", CHARCOAL)
    base = s3d.group("radio_base", body, *grille, dial_base, ant, *feet)
    s3d.at(base, z=5)
    s3d.joint("dial_knob", dial_g, on=s3d.local(base, w / 2 - 44, -d / 2 - 6, h / 2 - 5), kind="continuous", axis="-Y")
    return s3d.assembly("radio", base, dial_g)

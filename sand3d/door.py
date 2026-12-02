"""Entry door: frame + panel door with a knurled knob. Joint: door_hinge (revolute, hinge on the left edge)."""
import sand3d as s3d
from palette import TEAL, WOOD_DARK, BRASS, CREAM


def build(width=1000, height=2100, thickness=45, jamb=60, depth=150, color=TEAL):
    # -- frame (static) --------------------------------------------------------
    left = s3d.box("jamb_left", jamb, depth, height + jamb)
    right = s3d.box("jamb_right", jamb, depth, height + jamb)
    head = s3d.box("head", width + 2 * jamb, depth, jamb)
    s3d.at(left, x=-(width + jamb) / 2)
    s3d.at(right, x=(width + jamb) / 2)
    s3d.at(head, z=height)
    frame = s3d.group("frame", left, right, head)
    s3d.material(frame, "oak", WOOD_DARK)

    # -- door leaf ---------------------------------------------------------------
    slab = s3d.box("slab", width - 6, thickness, height - 6)
    panels = []
    for row, (pz, ph) in enumerate([(160, 700), (1000, 400), (1500, 450)]):
        for col, px in enumerate([-width / 4, width / 4]):
            p = s3d.box(f"panel_{row}_{col}", width / 2 - 90, 10, ph)
            s3d.at(p, x=px, y=-thickness / 2 - 3, z=pz)
            panels.append(p)
    knob = s3d.knurl("knob", 56, 40, pitch=4)
    s3d.at(knob, x=width / 2 - 90, y=-thickness / 2 - 8, z=1000, rx=90)
    plate = s3d.box("name_plate_blank", 420, 10, 130)
    s3d.at(plate, y=-thickness / 2 - 4, z=1560)
    leaf = s3d.group("door_leaf", slab, *panels, knob, plate)
    s3d.material(slab, "painted_metal", color, roughness=0.55)
    s3d.material(leaf, "painted_metal", color, roughness=0.55)
    s3d.material(knob, "brass")
    s3d.material(plate, "brass")
    s3d.at(leaf, z=3)  # leaf sits in the opening; its hinge edge is x = -width/2

    s3d.joint("door_hinge", leaf, on=s3d.local(frame, x=-width / 2, y=0, z=0), axis="+Z", range=(0, 110))
    return s3d.assembly("door", frame, leaf)

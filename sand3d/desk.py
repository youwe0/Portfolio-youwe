"""Writing desk with a sliding drawer. Joint: drawer_slide (prismatic, slides toward the front, -Y).
The desk top surface is at z = height (default 750 mm); the drawer holds a small paper envelope."""
import sand3d as s3d
from palette import WOOD, WOOD_DARK, BRASS, PAPER, TERRA


def build(width=1600, depth=700, height=750, top_t=40, leg=60, color=WOOD, leg_color=WOOD_DARK):
    top = s3d.box("desk_top", width, depth, top_t)
    s3d.at(top, z=height - top_t)
    s3d.material(top, "oak", color)
    legs = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            l = s3d.box(f"leg_{sx}_{sy}", leg, leg, height - top_t)
            s3d.at(l, x=sx * (width / 2 - leg), y=sy * (depth / 2 - leg))
            legs.append(l)
    rail = s3d.box("back_rail", width - 2 * leg, 20, 140)
    s3d.at(rail, y=depth / 2 - leg, z=height - top_t - 140)
    legs.append(rail)
    for l in legs:
        s3d.material(l, "walnut", leg_color)

    # drawer on the right, under the top
    dw, dd, dh = 520, depth - 120, 110
    cx = width / 2 - leg - dw / 2 - 30
    z0 = height - top_t - dh - 20
    parts = []
    floor = s3d.box("drawer_floor", dw, dd, 8)
    s3d.at(floor, x=cx, y=10, z=z0)
    for i, (sx, sy, w_, d_) in enumerate([(-1, 0, 8, dd), (1, 0, 8, dd), (0, 1, dw, 8)]):
        wall = s3d.box(f"drawer_wall_{i}", w_, d_, dh - 8)
        s3d.at(wall, x=cx + sx * (dw / 2 - 4), y=10 + sy * (dd / 2 - 4), z=z0 + 8)
        parts.append(wall)
    front = s3d.box("drawer_front", dw + 20, 20, dh + 10)
    s3d.at(front, x=cx, y=10 - dd / 2 - 10, z=z0 - 5)
    knob = s3d.knurl("drawer_knob", 34, 30, pitch=3)
    s3d.at(knob, x=cx, y=10 - dd / 2 - 20, z=z0 + dh / 2, rx=90)
    s3d.material(knob, "brass")
    mail = s3d.box("mail", 220, 140, 6)
    s3d.at(mail, x=cx, y=10, z=z0 + 8)
    s3d.material(mail, "fabric", PAPER)
    seal = s3d.cylinder("mail_seal", 34, 2)
    s3d.at(seal, x=cx, y=10 - 20, z=z0 + 14)
    s3d.material(seal, "plastic", TERRA)
    drawer = s3d.group("drawer", floor, *parts, front, knob, mail, seal)
    s3d.material(floor, "pine", color)
    for p in parts:
        s3d.material(p, "pine", color)
    s3d.material(front, "walnut", leg_color)

    body = s3d.group("desk_body", top, *legs)
    s3d.joint("drawer_slide", drawer, on=s3d.local(body, 0, 0, 0), kind="prismatic", axis="-Y", range=(0, 380))
    return s3d.assembly("desk", body, drawer)

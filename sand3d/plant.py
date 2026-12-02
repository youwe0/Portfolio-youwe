"""Potted plant: revolved pot, soil, and two rings of leaves placed with ring(). The web scene sways it on click."""
import sand3d as s3d
from palette import TERRA, SAGE, WOOD_DARK, TEAL


def build(pot_d=190, pot_h=170, leaves=9, leaf_len=260, color=TERRA, leaf_color=SAGE):
    r = pot_d / 2
    pot = s3d.revolve("pot", [(0, 0), (r * 0.7, 0), (r, pot_h), (r + 10, pot_h), (r + 10, pot_h - 18), (r - 6, pot_h - 18), (r * 0.64, 8), (0, 8)])
    s3d.material(pot, "ceramic", color, roughness=0.6)
    soil = s3d.cylinder("soil", pot_d - 14, 6)
    s3d.at(soil, z=pot_h - 22)
    s3d.material(soil, "soil")
    items = [pot, soil]
    for tier, (n, tilt, scale_, start, z0) in enumerate([(leaves, 55, 1.0, 0, pot_h - 20), (leaves - 3, 25, 0.75, 20, pot_h - 5)]):
        leaf = s3d.scale(s3d.sphere(f"leaf_proto_{tier}", leaf_len * scale_), (1.0, 0.26, 0.06))
        s3d.at(leaf, x=leaf_len * scale_ * 0.45, z=0, ry=-tilt)
        copies = s3d.at(leaf, on=s3d.ring(n, 30, start=start, on=s3d.local(pot, 0, 0, z0)))
        copies = copies if isinstance(copies, list) else [copies]
        for i, c in enumerate(copies):
            s3d.material(c, "leaf", leaf_color if (i + tier) % 2 == 0 else TEAL, roughness=0.6)
        items += copies
    return s3d.assembly("plant", *items)

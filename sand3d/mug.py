"""A role-aware mug: revolved body, torus handle, and an emblem for the role (gear = engineer)."""
import sand3d as s3d
from palette import TERRA, CREAM, BRASS


def build(d=82, h=96, wall=4, color=TERRA, emblem="gear"):
    r = d / 2
    pts = [(0, 0), (r - 3, 0), (r, 4), (r, h), (r - wall, h), (r - wall, 9), (0, 9)]
    body = s3d.revolve("mug_body", pts)
    s3d.material(body, "ceramic", color, roughness=0.35)
    coffee = s3d.cylinder("coffee", d - 2 * wall - 1, 1.5)
    s3d.at(coffee, z=h - 14)
    s3d.material(coffee, "water", "#3b2416", roughness=0.2, opacity=1)
    handle = s3d.torus("handle", 56, 9)
    s3d.at(handle, x=r + 6, z=h / 2, rx=90)
    s3d.material(handle, "ceramic", color, roughness=0.35)
    parts = [body, coffee, handle]
    if emblem == "gear":
        e = s3d.gear("emblem", 12, 3, 8)
        s3d.at(e, y=-r + 2, z=h / 2, rx=90)
        s3d.material(e, "brass")
        parts.append(e)
    elif emblem == "thread":
        e = s3d.thread("emblem", 22, 40, 5)
        s3d.at(e, y=-r + 2, z=h / 2 - 20, rx=90)
        s3d.material(e, "brass")
        parts.append(e)
    return s3d.assembly("mug", *parts)

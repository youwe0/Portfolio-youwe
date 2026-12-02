"""Monitor on a stand. Joint: monitor_tilt (revolute about X). The glowing glass is the mesh named "screen"."""
import sand3d as s3d
from palette import CHARCOAL, CREAM, WOOD_DARK


def build(screen_w=600, screen_h=340, bezel=22, depth=34, color=CHARCOAL, base_d=240):
    base = s3d.cylinder("stand_base", base_d, 12)
    neck = s3d.box("stand_neck", 48, 26, 170)
    s3d.at(neck, z=12)
    s3d.material(base, "painted_metal", color)
    s3d.material(neck, "painted_metal", color)

    w, h = screen_w + 2 * bezel, screen_h + 2 * bezel
    body = s3d.extrude("bezel", s3d.rect(w, depth, 10), h)
    glass = s3d.box("screen", screen_w, 2, screen_h)
    s3d.at(glass, y=-depth / 2 - 0.5, z=bezel)
    chin = s3d.box("chin_dot", 10, 2, 10)
    s3d.at(chin, x=0, y=-depth / 2, z=8)
    s3d.material(body, "plastic", color)
    s3d.material(glass, "glossy_plastic", "#2f5d62", emission=0.5)
    s3d.material(chin, "plastic", "#e2a43a", emission=1)
    head = s3d.group("monitor_head", body, glass, chin)
    s3d.at(head, z=12 + 170 - 40)

    stand = s3d.group("stand", base, neck)
    s3d.joint("monitor_tilt", head, on=s3d.local(stand, x=0, y=0, z=12 + 170 - 40 + h / 2), axis="+X", range=(-12, 20))
    return s3d.assembly("monitor", stand, head)

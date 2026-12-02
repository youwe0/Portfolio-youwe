"""Desk lamp with an articulated arm. Joints: lamp_arm, lamp_elbow, lamp_head (all revolute about X)."""
import sand3d as s3d
from palette import MUSTARD, CHARCOAL, BRASS


def build(arm=260, color=MUSTARD, lean=22, elbow=-50, tilt=35):
    base = s3d.cylinder("lamp_base", 150, 16)
    s3d.material(base, "painted_metal", CHARCOAL)
    pivot = s3d.sphere("lamp_pivot", 34)
    s3d.at(pivot, z=16 - 17 + 17)
    s3d.material(pivot, "brass")

    lower = s3d.box("arm_lower", 16, 16, arm)
    s3d.at(lower, z=22)
    s3d.material(lower, "painted_metal", color)
    elbow_ball = s3d.sphere("elbow_ball", 26)
    s3d.at(elbow_ball, z=22 + arm - 13)
    s3d.material(elbow_ball, "brass")

    upper = s3d.box("arm_upper", 14, 14, arm * 0.9)
    s3d.at(upper, z=22 + arm - 6)
    s3d.material(upper, "painted_metal", color)

    top = 22 + arm - 6 + arm * 0.9
    shade = s3d.revolve("shade", [(10, 0), (70, 0), (70, 3), (12, 70), (8, 70), (8, 4)])
    s3d.material(shade, "painted_metal", color, roughness=0.4)
    bulb = s3d.sphere("bulb", 40)
    s3d.at(bulb, z=6)
    s3d.material(bulb, "light", "#ffd9a0", emission=2)
    head = s3d.group("lamp_head_group", shade, bulb)
    s3d.at(head, z=top - 6)  # the wide end of the shade (z = 0) faces down at the desk

    a = s3d.group("arm_lower_group", lower, elbow_ball)
    b = s3d.group("arm_upper_group", upper, head)
    stand = s3d.group("stand", base, pivot)

    s3d.joint("lamp_arm", a, on=s3d.local(stand, 0, 0, 22), axis="+X", range=(-40, 50))
    s3d.joint("lamp_elbow", b, on=s3d.local(a, 0, 0, 22 + arm - 6), axis="+X", range=(-80, 60))
    s3d.joint("lamp_head", head, on=s3d.local(b, 0, 0, top - 6), axis="+X", range=(-45, 45))
    s3d.pose(a, lean, "lamp_arm")
    s3d.pose(b, elbow, "lamp_elbow")
    s3d.pose(head, tilt, "lamp_head")
    return s3d.assembly("lamp", stand, a, b)

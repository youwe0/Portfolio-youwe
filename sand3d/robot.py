"""Mini desk robot. Joints: robot_head (revolute about Z, looks around) and robot_arm (revolute about Y, waves)."""
import sand3d as s3d
from palette import TEAL, CREAM, TERRA, BRASS, CHARCOAL, MUSTARD


def build(size=1.0, color=TEAL, accent=MUSTARD):
    k = size
    body = s3d.extrude("robot_body", s3d.rect(70 * k, 56 * k, 12 * k), 62 * k)
    s3d.at(body, z=14 * k)
    s3d.material(body, "painted_metal", color, roughness=0.5)
    foot_l = s3d.box("foot_left", 24 * k, 40 * k, 14 * k)
    foot_r = s3d.box("foot_right", 24 * k, 40 * k, 14 * k)
    s3d.at(foot_l, x=-20 * k)
    s3d.at(foot_r, x=20 * k)
    s3d.material(foot_l, "rubber", CHARCOAL)
    s3d.material(foot_r, "rubber", CHARCOAL)
    badge = s3d.gear("badge", 10, 2.4 * k, 3 * k)
    s3d.at(badge, y=-28 * k, z=46 * k, rx=90)
    s3d.material(badge, "brass")

    neck = s3d.cylinder("neck", 16 * k, 10 * k)
    s3d.at(neck, z=76 * k)
    s3d.material(neck, "steel")
    head_box = s3d.extrude("head_box", s3d.rect(64 * k, 50 * k, 10 * k), 44 * k)
    eye_l = s3d.sphere("eye_left", 13 * k)
    eye_r = s3d.sphere("eye_right", 13 * k)
    s3d.at(eye_l, x=-15 * k, y=-23 * k, z=16 * k)
    s3d.at(eye_r, x=15 * k, y=-23 * k, z=16 * k)
    s3d.material(head_box, "painted_metal", CREAM, roughness=0.45)
    for e in (eye_l, eye_r):
        s3d.material(e, "light", accent, emission=1.5)
    ant = s3d.thread("antenna", 5 * k, 26 * k, 2 * k)
    s3d.at(ant, z=44 * k)
    s3d.material(ant, "steel")
    tip = s3d.sphere("antenna_tip", 10 * k)
    s3d.at(tip, z=70 * k)
    s3d.material(tip, "plastic", TERRA)
    head = s3d.group("head", head_box, eye_l, eye_r, ant, tip)
    s3d.at(head, z=82 * k)

    arm = s3d.box("arm", 12 * k, 12 * k, 44 * k)
    hand = s3d.sphere("hand", 18 * k)
    s3d.at(arm, z=-40 * k)
    s3d.at(hand, z=-52 * k)
    s3d.material(arm, "steel")
    s3d.material(hand, "plastic", accent)
    arm_g = s3d.group("arm_group", arm, hand)
    s3d.at(arm_g, x=44 * k, z=70 * k)

    base = s3d.group("robot_base", body, foot_l, foot_r, badge, neck)
    s3d.joint("robot_head", head, on=s3d.local(base, 0, 0, 82 * k), axis="+Z", range=(-50, 50))
    s3d.joint("robot_arm", arm_g, on=s3d.local(base, 44 * k, 0, 70 * k), axis="+Y", range=(-5, 150))
    return s3d.assembly("robot", base, head, arm_g)

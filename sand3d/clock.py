"""Wall clock built lying face-up (+Z). Hang it by rotating it 90 deg about X.
Joints: hour_hand, minute_hand, second_hand (continuous about the clock axis); the web scene drives them from real time."""
import math
import sand3d as s3d
from palette import WOOD_DARK, CREAM, CHARCOAL, BRASS, TERRA


def build(d=360, rim=22, color=WOOD_DARK):
    r = d / 2
    ring = s3d.tube("rim", d, d - 2 * rim, 30)
    s3d.material(ring, "walnut", color)
    face = s3d.cylinder("face", d - 2 * rim + 2, 12)
    s3d.material(face, "ceramic", CREAM)
    ticks = []
    for i, f in enumerate(s3d.ring(12, r - rim - 18, on=s3d.local(face, 0, 0, 12))):
        t = s3d.box(f"tick_{i}", 22 if i % 3 == 0 else 8, 5, 3)
        ticks.append(s3d.at(t, on=f))
    ticks = [t for t in (ticks if not isinstance(ticks[0], list) else sum(ticks, []))]
    for t in ticks:
        s3d.material(t, "plastic", CHARCOAL)

    def hand(name, length, w, h_z, color_):
        hnd = s3d.box(name, w, length, 3)
        s3d.at(hnd, y=0, z=h_z)
        # box is centred on X/Y: shift so the hand starts at the axis and points to +Y (12 o'clock)
        s3d.at(hnd, y=length / 2 - 12)
        s3d.material(hnd, "painted_metal", color_)
        return hnd

    hour = hand("hand_hour", r * 0.5, 14, 15, CHARCOAL)
    minute = hand("hand_minute", r * 0.75, 10, 19, CHARCOAL)
    second = hand("hand_second", r * 0.8, 3, 23, TERRA)
    cap = s3d.cylinder("cap", 22, 10)
    s3d.at(cap, z=22)
    s3d.material(cap, "brass")
    static = s3d.group("clock_body", ring, face, *ticks, cap)
    anchor = s3d.local(static, 0, 0, 12)
    s3d.joint("hour_hand", hour, on=anchor, kind="continuous", axis="+Z")
    s3d.joint("minute_hand", minute, on=anchor, kind="continuous", axis="+Z")
    s3d.joint("second_hand", second, on=anchor, kind="continuous", axis="+Z")
    return s3d.assembly("clock", static, hour, minute, second)

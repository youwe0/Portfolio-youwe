"""Gear train on a small wooden plate, built lying (+Z up) like the clock: hang it by rotating 90 deg about X.
Joints: gear_big (continuous) and gear_small (continuous, follows gear_big at -teeth ratio)."""
import sand3d as s3d
from palette import WOOD_DARK, BRASS, TERRA, MUSTARD


def build(teeth_a=18, teeth_b=11, module=5, width=10):
    dist = (teeth_a + teeth_b) * module / 2
    plate = s3d.box("plate", dist + teeth_a * module / 2 + teeth_b * module / 2 + 40, 130, 14)
    s3d.material(plate, "walnut", WOOD_DARK)
    a = s3d.gear("gear_a", teeth_a, module, width, bore=8)
    b = s3d.gear("gear_b", teeth_b, module, width, bore=8)
    xa = -dist / 2 - (teeth_b * module / 2 - teeth_a * module / 2) / 2
    s3d.at(a, x=xa, z=14)
    s3d.at(b, x=xa + dist, z=14, rz=180 / teeth_b)   # half a tooth: the teeth mesh
    s3d.material(a, "brass")
    s3d.material(b, "painted_metal", TERRA)
    pin_a = s3d.cylinder("pin_a", 10, 24)
    pin_b = s3d.cylinder("pin_b", 10, 24)
    s3d.at(pin_a, x=xa, z=14)
    s3d.at(pin_b, x=xa + dist, z=14)
    s3d.material(pin_a, "steel")
    s3d.material(pin_b, "steel")
    base = s3d.group("gear_plate", plate, pin_a, pin_b)
    s3d.joint("gear_big", a, on=s3d.local(base, xa, 0, 14), kind="continuous", axis="+Z")
    s3d.joint("gear_small", b, on=s3d.local(base, xa + dist, 0, 14), kind="continuous", axis="+Z", follows="gear_big", ratio=-teeth_a / teeth_b)
    return s3d.assembly("gears", base, a, b)

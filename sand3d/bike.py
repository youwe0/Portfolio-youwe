"""Sport bike parked outside the door. Built nose toward -Y (the model's front), wheels on Z = 0.
Named parts the web scene uses: "headlight" (emissive bulb) and "exhaust_tip" (where the smoke starts)."""
import sand3d as s3d
from palette import TERRA, CHARCOAL, BRASS, CREAM, MUSTARD


def wheel(name, y, d=600, tube=95):
    tire = s3d.torus(f"{name}_tire", d - tube, tube)
    s3d.at(tire, x=0, y=y, z=d / 2, ry=90)
    s3d.material(tire, "rubber", CHARCOAL)
    rim = s3d.cylinder(f"{name}_rim", d - 2 * tube - 20, 70)
    s3d.at(rim, x=-35, y=y, z=d / 2, ry=90)
    s3d.material(rim, "aluminium", CREAM, roughness=0.4)
    disc = s3d.cylinder(f"{name}_disc", 230, 6)
    s3d.at(disc, x=45, y=y, z=d / 2, ry=90)
    s3d.material(disc, "steel")
    return [tire, rim, disc]


def build(color=TERRA, wheelbase=1400, wheel_d=600):
    h = wheelbase / 2
    parts = wheel("front", -h, wheel_d) + wheel("rear", h, wheel_d)
    z_ax = wheel_d / 2

    engine = s3d.box("engine", 260, 440, 300)
    s3d.at(engine, y=60, z=230)
    s3d.material(engine, "painted_metal", CHARCOAL)
    tank = s3d.extrude("tank", s3d.rect(250, 460, 90), 230, taper=8)
    s3d.at(tank, y=-130, z=560)
    seat = s3d.extrude("seat", s3d.rect(210, 560, 60), 110)
    s3d.at(seat, y=420, z=700)
    tail = s3d.extrude("tail", s3d.rect(190, 300, 60), 150, taper=12)
    s3d.at(tail, y=720, z=740)
    fairing = s3d.extrude("fairing", s3d.rect(330, 300, 100), 330, taper=10)
    s3d.at(fairing, y=-470, z=600)
    screen = s3d.box("windscreen", 240, 10, 180)
    s3d.at(screen, y=-560, z=900, rx=-25)
    s3d.material(screen, "glass", "#9fc9d0", opacity=0.55)
    for p in (tank, seat, tail, fairing):
        s3d.material(p, "painted_metal", color, roughness=0.35)
    s3d.material(seat, "leather", CHARCOAL)

    # forks + bars
    forks = []
    for sx in (-1, 1):
        f = s3d.box(f"fork_{sx}", 36, 36, 640)
        s3d.at(f, x=sx * 85, y=-h + 90, z=z_ax - 20, rx=-18)
        s3d.material(f, "chrome")
        forks.append(f)
    bars = s3d.box("handlebar", 640, 34, 34)
    s3d.at(bars, y=-h + 270, z=1010)
    s3d.material(bars, "steel")
    swing = s3d.box("swingarm", 90, 700, 50)
    s3d.at(swing, x=0, y=h - 330, z=z_ax)
    s3d.material(swing, "steel")

    # headlight
    housing = s3d.cylinder("headlight_housing", 150, 70)
    s3d.at(housing, y=-h + 120, z=860, rx=90)
    s3d.material(housing, "chrome")
    bulb = s3d.sphere("headlight", 120)
    s3d.at(bulb, y=-h + 55, z=800)
    s3d.material(bulb, "light", "#fff2c8", emission=0.0)

    # exhaust: pipe along the right side ending in a silencer behind the rear wheel
    pipe = s3d.cylinder("exhaust_pipe", 46, 760)
    s3d.at(pipe, x=150, y=-80, z=270, rx=-90)
    sil = s3d.cylinder("silencer", 90, 420)
    s3d.at(sil, x=170, y=680, z=290, rx=-90)
    tip = s3d.cylinder("exhaust_tip", 70, 12)
    s3d.at(tip, x=170, y=1100, z=290, rx=-90)
    for e in (pipe, sil):
        s3d.material(e, "steel")
    s3d.material(tip, "painted_metal", CHARCOAL)
    s3d.material(housing, "chrome")
    s3d.material(engine, "painted_metal", CHARCOAL)
    stand = s3d.box("kickstand", 20, 20, 200)
    s3d.at(stand, x=-130, y=h - 100, z=0, ry=0)
    s3d.material(stand, "steel")

    parts += [engine, tank, seat, tail, fairing, screen, *forks, bars, swing, housing, bulb, pipe, sil, tip, stand]
    return s3d.assembly("bike", *parts)

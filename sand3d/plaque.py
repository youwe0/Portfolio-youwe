"""Wall plaque with extruded text, built lying (+Z up). Hang it by rotating 90 deg about X.
Used for the LinkedIn / GitHub plaques; label and colours are parameters."""
import sand3d as s3d
from palette import WOOD_DARK, BRASS, TEAL, CREAM


def build(label="in", size=170, color=TEAL, text_size=95, frame=WOOD_DARK):
    outer = s3d.extrude("frame", s3d.rect(size + 24, size + 24, 14), 16)
    s3d.material(outer, "walnut", frame)
    plate = s3d.extrude("plate", s3d.rect(size, size, 10), 8)
    s3d.at(plate, z=16)
    s3d.material(plate, "painted_metal", color, roughness=0.5)
    letters = s3d.extrude("label", s3d.text(label, text_size), 9, on=plate.face("top"))
    s3d.material(letters, "brass")
    return s3d.assembly("plaque", outer, plate, letters)

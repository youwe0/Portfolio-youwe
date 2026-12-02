"""Print a GLB's world-space bounding box (metres, Y up) and its named joint nodes.

    python scripts/inspect_glb.py public/models/lamp.glb
"""
import json, struct, sys
import numpy as np


def load(path):
    d = open(path, "rb").read()
    n = struct.unpack("<I", d[12:16])[0]
    return json.loads(d[20:20 + n])


def local(node):
    m = np.eye(4)
    if "matrix" in node:
        return np.array(node["matrix"]).reshape(4, 4).T
    t = node.get("translation", [0, 0, 0]); q = node.get("rotation", [0, 0, 0, 1]); s = node.get("scale", [1, 1, 1])
    x, y, z, w = q
    R = np.array([[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)], [2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)], [2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]])
    m[:3, :3] = R * np.array(s); m[:3, 3] = t
    return m


def main(path):
    g = load(path); nodes = g["nodes"]
    lo, hi = np.full(3, 1e9), np.full(3, -1e9); joints = []
    def walk(i, parent):
        nonlocal lo, hi
        n = nodes[i]; M = parent @ local(n)
        if "s3d_joint" in n.get("extras", {}):
            j = n["extras"]["s3d_joint"]; joints.append((n["name"], j, M[:3, 3].round(3)))
        if "mesh" in n:
            for p in g["meshes"][n["mesh"]]["primitives"]:
                a = g["accessors"][p["attributes"]["POSITION"]]
                for cx in (a["min"], a["max"]):
                    pass
                mn, mx = np.array(a["min"]), np.array(a["max"])
                for corner in np.array(np.meshgrid(*zip(mn, mx))).reshape(3, -1).T:
                    w = (M @ np.append(corner, 1))[:3]; lo = np.minimum(lo, w); hi = np.maximum(hi, w)
        for c in n.get("children", []): walk(c, M)
    for r in g["scenes"][0]["nodes"]: walk(r, np.eye(4))
    print(path, "bbox min", lo.round(3), "max", hi.round(3), "size", (hi - lo).round(3))
    for name, j, pos in joints:
        print("  joint", name, j["type"], "axis", [round(v, 2) for v in j.get("axis", [])], "value", round(j.get("value", 0), 3),
              "range", round(j.get("lower", 0), 3), round(j.get("upper", 0), 3), "pivot", pos)
    print("  materials:", [m["name"] for m in g.get("materials", [])][:12])

for p in sys.argv[1:]: main(p)

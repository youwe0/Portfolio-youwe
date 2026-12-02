"""Bookshelf whose book spines are generated from the skills (+ certificates) list.
Every book is a node named book_<i>; the web scene maps index i -> skills[i] then certificates."""
import sand3d as s3d
from palette import WOOD, WOOD_DARK, BOOKS, CREAM


def build(books=12, width=900, depth=280, height=1750, shelves=4, board=24, color=WOOD):
    side_l = s3d.box("side_left", board, depth, height)
    side_r = s3d.box("side_right", board, depth, height)
    s3d.at(side_l, x=-(width - board) / 2)
    s3d.at(side_r, x=(width - board) / 2)
    back = s3d.box("back_panel", width, 10, height)
    s3d.at(back, y=depth / 2 - 5)
    frame = [side_l, side_r, back]
    gap = (height - board) / shelves
    shelf_z = []
    for i in range(shelves + 1):
        z = i * gap
        b = s3d.box(f"board_{i}", width - 2 * board, depth - 10, board)
        s3d.at(b, y=-5, z=z)
        frame.append(b)
        shelf_z.append(z + board)
    for p in frame:
        s3d.material(p, "pine", color)
    s3d.material(back, "pine", WOOD_DARK)

    usable = width - 2 * board - 40
    rows = shelves - 1                       # shelf 0 (bottom) stays free for props
    per = -(-books // rows)                  # books per shelf, spread evenly
    items, shelf, x = [], 1, -usable / 2
    for i in range(books):
        t = 24 + (i * 7) % 20           # thickness
        h = 190 + (i * 37) % 70         # height
        if i and i % per == 0:
            shelf += 1
            x = -usable / 2
        if shelf > rows:
            break
        bk = s3d.box(f"book_{i}", t, 180, h)
        s3d.at(bk, x=x + t / 2, y=-10, z=shelf_z[shelf], rz=0)
        s3d.material(bk, "leather", BOOKS[i % len(BOOKS)], roughness=0.8)
        band = s3d.box(f"band_{i}", t + 1, 182, 10)
        s3d.at(band, x=x + t / 2, y=-10, z=shelf_z[shelf] + h * 0.75)
        s3d.material(band, "brass")
        items += [bk, band]
        x += t + 3
    return s3d.assembly("bookshelf", s3d.group("frame", *frame), s3d.group("books", *items))

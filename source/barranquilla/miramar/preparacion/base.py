import gzip
import json
from pathlib import Path

import numpy as np
import shapely as s

data = json.load(gzip.open("base_local.json.gz"))
ps = data["puntos"]
bs = data["bloques"]
vs = data["vias"]
b = np.array(
    [s.Polygon(np.array(f["huella"]).reshape(-1, 2)) for f in bs], dtype=object
)
b = np.array([g if s.is_valid(g) else s.make_valid(g) for g in b], dtype=object)
px = s.points([(p["x"], p["z"]) for p in ps])
dist = s.distance(b[:, None], px)
d = dist.min(1)


def src(n):
    a = json.loads(gzip.decompress(Path(str(n) + ".json.gz").read_bytes()))
    i, h, w = zip(*a["geos"])
    return np.array(i), np.array(h), s.from_wkb(w)


from shapely.geometry import shape

district = s.transform(
    shape(data["barrio"]), lambda v: (v - [-74.8, 11]) * [109288, -110615]
)
indentro = s.intersects_xy(
    district, np.array([f["x"] for f in bs]), np.array([f["z"] for f in bs])
)
i3, h3, g3 = src("310")
iu, hu, gu = src("305")
ip, hp, gp = src("primera")
ic = np.concatenate((ip, iu))
hc = np.concatenate((hp, hu))
gc = np.concatenate((gp, gu))
tc = s.STRtree(gc)
t3 = s.STRtree(g3)
tb = s.STRtree(b)


def intersector(g, gs, tree, minarea=0.3):
    js = tree.query(g, predicate="intersects")
    a = s.area(s.intersection(gs[js], g))
    return [(int(k), float(ar)) for k, ar in zip(js, a) if ar > minarea]

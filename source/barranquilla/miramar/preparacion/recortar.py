import gzip
import hashlib
import json
import sys
from pathlib import Path

import shapely as s
from shapely.geometry import shape

for carpeta, n in zip(sys.argv[1:], ["310", "305", "primera"]):
    p = Path(carpeta)
    m = json.loads((p / "fuente.json").read_text())
    h = hashlib.sha256()
    fs = []
    for f in sorted(p.glob("*.geojson")):
        raw = f.read_bytes()
        h.update(raw)
        for q in json.loads(raw)["features"]:
            if not q["geometry"]:
                continue
            point = q["geometry"]["coordinates"]
            while point and isinstance(point[0], list):
                point = point[0]
            if not point:
                continue
            if not (-74.859 < point[0] < -74.819 and 10.987 < point[1] < 11.023):
                continue
            a = q["properties"]
            k = a["objectid"]
            pisos = a.get("total_pisos", a.get("planta_ubicacion", 1))
            g = s.transform(
                shape(q["geometry"]), lambda v: (v - [-74.8, 11]) * [109288, -110615]
            )
            if not s.is_valid(g):
                g = s.make_valid(g)
            fs.append([k, pisos, s.to_wkb(g, hex=True)])
    assert m["sha256"] == h.hexdigest()
    data = dict(fuente=m, geos=fs)
    Path(n + ".json.gz").write_bytes(
        gzip.compress(json.dumps(data).encode(), compresslevel=2, mtime=0)
    )
    print(n, len(fs), flush=True)

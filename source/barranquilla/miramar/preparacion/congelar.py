"""Conserva el estado de las construcciones inmediatamente anterior al parche."""

import gzip
import json
import sys
from pathlib import Path

d = json.load(open("activos.json"))
d["bloques"] = [
    {
        k: v
        for k, v in r.items()
        if k
        in ["x", "z", "huella", "osm", "catastro", "pisos", "h", "especial", "tipo"]
    }
    for r in d["bloques"]
    if -5300 < r["x"] < -2400 and -1800 < r["z"] < 900
]
d["vias"] = [v for v in d["vias"] if -5650 < v[1] < -1900 and -2250 < v[2] < 1100]
d["barrio"] = next(
    f["geometry"]
    for f in json.load(open(sys.argv[1]))["features"]
    if f["properties"]["nombre"] == "MIRAMAR"
)
Path("base_local.json.gz").write_bytes(
    gzip.compress(json.dumps(d, separators=(",", ":")).encode(), mtime=0)
)

"""Control de proximidad de la dirección a las vías del mapa local."""

import gzip
import hashlib
import json
import re
import unicodedata
from collections import defaultdict

import numpy as np
import shapely as s


def sello(r):
    return hashlib.sha256(
        json.dumps(r, separators=(",", ":"), ensure_ascii=False).encode()
    ).hexdigest()


def ejes(datos, diagnostico):
    calles = defaultdict(list)
    sumario = hashlib.sha256()
    n = json.loads(gzip.decompress((datos / "base.bin").read_bytes()))["n"]
    for i in range(n):
        bruto = gzip.decompress((datos / f"vias{i}.bin").read_bytes())
        sumario.update(bruto)
        for c, _, nombre, _, p in json.loads(bruto):
            if not nombre:
                continue
            nombre = (
                unicodedata.normalize("NFD", nombre.lower())
                .encode("ascii", "ignore")
                .decode()
            )
            m = re.search(
                r"\b(calle|carrera|via|diagonal|transversal)\s+(\d{1,3})", nombre
            )
            if m:
                v = s.LineString(np.array(p).reshape(-1, 2) / 10.0)
                calles[m[1], int(m[2])].append(v)
    diagnostico["vias_descomprimidas"] = sumario.hexdigest()
    return {k: s.STRtree(v) for k, v in calles.items()}


def distancia(vias, x, z, a):
    prefijo = re.match("[a-z]+", a.lower())
    nums = re.findall(r"\d+", a)
    if not prefijo or len(nums) < 2:
        return None, None
    categoria = prefijo[0]
    if categoria in ("cl", "cll", "cal", "calle"):
        categoria = "calle"
    elif categoria.startswith(("cr", "k", "carrera")):
        categoria = "carrera"
    elif categoria in ("av", "avenida") and "julio" in a.lower():
        categoria = "carrera"
        nums[0] = "43"
    elif categoria in ("dg", "diagonal"):
        categoria = "diagonal"
    elif categoria in ("tv", "transversal"):
        categoria = "transversal"
    elif categoria != "via":
        return None, None
    p = s.Point(x / 10, z / 10)

    def medir(tipo, n):
        red = vias.get((tipo, int(n)))
        if red is None:
            return None
        return round(p.distance(red.geometries[red.nearest(p)]), 2)

    opuesta = {"calle": "carrera", "carrera": "calle", "via": "calle"}.get(categoria)
    return medir(categoria, nums[0]), medir(opuesta, nums[1])

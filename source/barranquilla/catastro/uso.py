import json

import numpy as np
import shapely as s


def clasificar(archivo, ids, x, z):
    declaradas = set()
    genericas = set()
    riesgo = []
    for linea in archivo.open("rb"):
        clave, t, p = json.loads(linea)
        if not isinstance(clave, int) or clave <= 0:
            continue
        if t.get("building") and not any(
            t.get(k)
            for k in (
                "shop",
                "amenity",
                "office",
                "leisure",
                "tourism",
                "name",
                "craft",
                "sport",
                "man_made",
            )
        ):
            if t["building"] in {
                "house",
                "residential",
                "terrace",
                "detached",
                "semidetached_house",
                "bungalow",
            }:
                declaradas.add(clave)
            elif t["building"] == "yes":
                genericas.add(clave)
        if (
            t.get("landuse")
            in {
                "retail",
                "commercial",
                "industrial",
                "construction",
                "garages",
                "military",
                "religious",
                "cemetery",
                "quarry",
                "port",
                "brownfield",
            }
            and len(p) >= 8
            and p[:2] == p[-2:]
        ):
            pol = s.Polygon(np.array(p).reshape(-1, 2) * 0.1)
            if pol.is_valid:
                riesgo.append(pol)
    excluidos = np.zeros(len(ids), bool)
    excluidos[s.STRtree(riesgo).query(s.points(x, z), predicate="within")[0]] = True
    return (np.isin(ids, list(genericas)) | np.isin(ids, list(declaradas))) & ~excluidos

import pathlib
from collections import Counter

import numpy as np
import shapely as s

from leer import partes


def leer(carpeta):
    d = s.get_parts(s.from_geojson((carpeta / "distrito.geojson").read_bytes()))[0]
    s.prepare(d)
    for p, i in partes(carpeta):
        campos = [
            "id",
            "geometry",
            "confidence",
            "brand.names.primary",
            "names.primary",
            "sources.list.element.dataset",
            "sources.list.element.license",
            "operating_status",
            "basic_category",
            "addresses.list.element.freeform",
            "taxonomy.primary",
            "taxonomy.hierarchy",
        ]
        r = p.read_row_groups(i, columns=campos, use_threads=False)
        puntos = s.from_wkb(r["geometry"].to_pylist())
        indices = np.flatnonzero(s.contains(d, puntos))
        for e in r.take(indices).to_pylist():
            g = s.from_wkb(e.pop("geometry"))
            x, z = round((g.x + 74.8) * 1092880), round((11 - g.y) * 1106150)
            if -96500 < x < 78000 and -86200 < z < 140000:
                yield e, x, z


if __name__ == "__main__":
    l = [e for e, x, z in leer(pathlib.Path("."))]
    print("distrito", len(l))
    print(
        "fuentes",
        Counter((x.get("dataset"), x.get("license")) for e in l for x in e["sources"]),
    )
    print("estados", Counter(e["operating_status"] for e in l))
    print("confianza", Counter(int((e["confidence"] or 0) * 10) for e in l))
    print(
        "categorias",
        Counter(
            e["basic_category"] for e in l if (e["confidence"] or 0) >= 0.90
        ).most_common(70),
    )
    print(
        "taxonomia",
        Counter(
            (e.get("taxonomy") or {}).get("primary")
            for e in l
            if (e["confidence"] or 0) >= 0.90
        ).most_common(75),
    )

import numpy as np

q = np.load("ensayo.npz")
f, m, a = [q[c] for c in ["f", "m", "area"]]
id, x, z, on, oh, cat, bajo, antes, nombre, menor, mayor, t = f.T
n, pres, apoyo, lo, q1, h, q3, hi, conf = m.T
cob = apoyo / np.maximum(n, 1)
sin = f[:, 3:7].sum(axis=1) == 0
fuerte = (
    (apoyo >= 5) & (cob >= 0.6) & (pres >= 0.68) & (q3 - q1 <= 2.0) & (menor >= 4.0)
)
import json
import pathlib
import sys

catobjetivo = np.flatnonzero((on > 0) | (oh > 0))
refs = {int(id[j]): int(j) for j in catobjetivo}


def genericas(archivo):
    alt = antes.copy()
    for linea in archivo.open("rb"):
        clave, t, _p = json.loads(linea)
        if not isinstance(clave, int) or clave not in refs:
            continue
        j = refs[clave]
        u = x[j]
        v = z[j]
        w = menor[j]
        area = w * mayor[j]
        norte = v < 1300 and u > -5400 and u < 450 and v > u * 0.48 - 1780
        puerto = (v < u * 1.03 - 1440 and u > -3650 and u < 4000) or (
            u > 2600 and v < 6000
        )
        clase = t.get("building", "")
        if clase in {"industrial", "warehouse"} or (puerto and area > 750):
            h = 8.0
        elif clase == "apartments":
            h = 16.0 if norte else 12.0
        elif (
            t.get("shop")
            or t.get("amenity")
            in {"restaurant", "fast_food", "bank", "pharmacy", "cafe"}
            or clase in {"commercial", "retail", "supermarket"}
        ):
            h = 6.0 if area > 400 else 4.0
        elif w > 12.5:
            h = 8.0 if area > 750 else 6.0
        else:
            h = 6.0 if area > 130 else 3.5
        alt[j] = round(h * 1.5) / 1.5
    return alt


if __name__ == "__main__":
    alt = genericas(pathlib.Path(sys.argv[1]))
    alto = (apoyo >= 10) & (cob >= 0.5) & (h >= 14) & (q3 - q1 <= 5)
    for nombre, seleccion, grupos_ref in [
        ("general", fuerte, {"principal": cat, "bajos": bajo}),
        ("alto", alto, {"principal": cat, "OSM": on}),
    ]:
        print(nombre, "candidatas", int(np.sum(sin & seleccion)))
        for grupo, ref in grupos_ref.items():
            v = seleccion & (ref > 0)
            err1 = np.mean(np.abs(alt[v] - ref[v] * 3.12))
            err2 = np.mean(np.abs(h[v] - ref[v] * 3.12))
            print(
                grupo,
                "n",
                int(v.sum()),
                "MAE genérico y satelital",
                round(err1, 2),
                round(err2, 2),
                "de 1–2 pisos",
                int((v & (ref <= 2)).sum()),
            )
    for nivel in [1, 2]:
        print(
            "mediana en control principal", nivel, np.median(h[(cat == nivel) & fuerte])
        )

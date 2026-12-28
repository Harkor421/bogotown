import csv

from collections import Counter
from base import Path, b, bs, d, i3, ic, indentro, json, np
from candidatas import cuentas, omit

root = Path("entrega")
root.mkdir(exist_ok=True)
tabla = {}
csvrows = []
testigos = {}
faltantes = []
for j in np.argsort(d):
    f = bs[j]
    osm = f.get("osm")
    if (
        not osm
        or f.get("pisos")
        or f.get("ficha", {}).get("altura")
        or f.get("especial")
        or osm in omit
    ):
        continue
    if not indentro[j] and d[j] > 185:
        continue
    g = b[j]
    area = g.area
    if area < 98:
        continue
    dct, pcs, C, P = cuentas(g)
    if not C:
        continue
    h = max(C, key=C.get)
    if h < 4 or h > 25 or C[h] < 0.50 or (sum(C.values()) - C[h]) > 0.035:
        continue
    alto = max([v for u, v in P.items() if u > h], default=0)
    sec = min(P.get(u, 0) for u in range(2, h + 1))
    nivel = max(P, default=0)
    grade = "secuencia"
    if alto > 0.1:
        if osm not in range(674274739, 674274747) or h != 10 or sec < 0.5:
            continue
        grade = "minimo"
    elif sec < 0.40:
        if not (
            h >= 12
            and C[h] >= 0.80
            and nivel == h - 1
            and min(P.get(u, 0) for u in range(2, h)) >= 0.35
        ):
            continue
        grade = "sin_ultimo"
    ids = [int(i3[k]) for k, a in dct[h] if a >= area * 0.025]
    tabla[int(osm)] = int(h)
    csvrows.append(
        dict(
            osm=osm,
            pisos=h,
            criterio=grade,
            dentro=int(indentro[j]),
            metros=round(d[j]),
            x=f["x"],
            z=f["z"],
            altura_anterior=f["h"],
            catastro310=" ".join(map(str, ids)),
            proporcion310=round(C[h], 3),
            min305=round(sec, 3),
            superior305=round(alto, 3),
            ultima305=nivel,
        )
    )
    testigos[osm] = {
        k: [int(ic[n]) for n, a in fila if a > 1]
        for k, fila in sorted((int(l), a) for l, a in pcs.items())
    }
print(len(tabla), Counter(q["criterio"] for q in csvrows))
for q in csvrows:
    print(
        q["osm"],
        q["pisos"],
        q["criterio"],
        q["metros"],
        q["catastro310"],
        q["proporcion310"],
        q["min305"],
    )
with (root / "pisos_miramar.csv").open("w") as f:
    w = csv.DictWriter(f, fieldnames=csvrows[0].keys())
    w.writeheader()
    w.writerows(csvrows)
(root / "pisosMiramar.js").write_text(
    "// Las discrepancias entre Catastro 310 y las unidades 305 se detallan en PISOS_MIRAMAR.md.\nexport const pisosMiramar="
    + json.dumps(tabla, indent=1)
    + "\n"
)
(root / "testigos_305.json").write_text(json.dumps(testigos, separators=(",", ":")))

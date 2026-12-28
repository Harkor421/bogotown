from base import Path, b, bs, g3, h3, i3, intersector, json, np, s, tb, vs
from conjuntos import xy

road = [
    (s.LineString([(x, z), (u, v)]).buffer(an * 0.5), id)
    for id, x, z, u, v, an, cl in vs
    if cl and -4800 < x < -2600 and -1600 < z < 450
]
tv = s.STRtree([i[0] for i in road])
piezas = []
grupo = {
    40995: list(range(674274739, 674274743)),
    41087: list(range(674274743, 674274747)),
    41603: [956121245, 956121246],
    40639: [684126350],
    40640: [684126350],
    40734: [684126349],
    40735: [684126349],
    40738: [684124808],
    40739: [684124808],
}
for cat, osm in grupo.items():
    k = list(i3).index(cat)
    g = g3[k]
    exterior = s.Polygon(g.exterior)
    if cat == 41087:
        acceso = next(v for v, ident in road if ident == 78850)
        assert exterior.intersection(acceso).area < 3
        exterior = exterior.difference(acceso.buffer(0.24))
    p = xy(exterior)
    geom = s.Polygon(np.array(p).reshape(-1, 2))
    otros = [
        (bs[j].get("osm") or bs[j].get("catastro"), round(a, 2))
        for j, a in intersector(geom, b, tb, 0.01)
        if bs[j].get("osm") not in osm
    ]
    vial = [
        (road[i][1], round(geom.intersection(road[i][0]).area, 2))
        for i in tv.query(geom, predicate="intersects")
    ]
    unico = not otros and not vial
    print(cat, osm, len(p) // 2, "otros", otros, "calzada", vial, "ok", unico)
    if unico:
        piezas.append(
            dict(
                catastro=cat,
                osm=osm,
                pisos=int(h3[k]),
                x=round(g.centroid.x, 2),
                z=round(g.centroid.y, 2),
                huella=p,
                huecos=[xy(s.Polygon(l)) for l in g.interiors if s.Polygon(l).area > 1],
            )
        )
Path("entrega/grupos.json").write_text(json.dumps(piezas, separators=(",", ":")))

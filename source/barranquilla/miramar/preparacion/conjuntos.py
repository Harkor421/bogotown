from base import (
    Path,
    b,
    bs,
    g3,
    gc,
    h3,
    hc,
    i3,
    ic,
    intersector,
    json,
    np,
    s,
    tb,
    tc,
    vs,
)

ref = {
    "barcelona": {
        41302: [674258127],
        41303: [674258127],
        41306: [684558429],
        40649: [684558430],
        41305: [684558431],
        41304: [684558432],
    },
    "tarragona": {
        40238: [975501690, 975501693],
        40239: [975501691, 975501694],
        40240: [975501692, 975501695],
        40241: [684556878, 975501688],
    },
}


def xy(g):
    assert g.geom_type == "Polygon" and not g.interiors
    g = s.orient_polygons(g.simplify(0.13), exterior_cw=True)
    a = np.array(g.exterior.coords[:-1]).round(2)
    assert s.is_valid(s.Polygon(a)) and not s.is_ccw(s.LinearRing(a))
    return a.flatten().tolist()


def unidades(g):
    res = {}
    for k, a in intersector(g, gc, tc):
        if a / gc[k].area < 0.80:
            continue
        res.setdefault(int(hc[k]), []).append(int(ic[k]))
    return {k: sorted(res[k]) for k in sorted(res) if k < 70}


def temporal():
    return [
        (s.LineString([(x, z), (u, v)]).buffer(an * 0.5), id)
        for id, x, z, u, v, an, cl in vs
        if cl and -4200 < x < -3500 and -650 < z < 0
    ]


if __name__ == "__main__":
    road = temporal()
    geo = {}
    audit = {}
    for conjunto, ids in ref.items():
        geo[conjunto] = []
        for catastro, osm in ids.items():
            k = list(i3).index(catastro)
            g = g3[k]
            p = [xy(q) for q in sorted(s.get_parts(g), key=lambda z: z.centroid.y)]
            pisos = int(h3[k])
            assert pisos == 12
            areas = [
                (s.intersection(g, b[j]).area, j)
                for j in np.where(np.isin([q.get("osm") for q in bs], osm))[0]
            ]
            choque = [
                (bs[j].get("osm") or bs[j].get("catastro"), round(a, 2))
                for j, a in intersector(g, b, tb)
                if bs[j].get("osm") not in osm
            ]
            vial = [
                (i, round(s.intersection(g, h).area, 2))
                for h, i in road
                if g.intersects(h)
            ]
            rec = dict(
                catastro=catastro,
                osm=osm,
                pisos=pisos,
                x=round(g.centroid.x, 2),
                z=round(g.centroid.y, 2),
                huella=p[0],
            )
            if len(p) > 1:
                rec["huellas"] = p
                del rec["huella"]
            geo[conjunto].append(rec)
            un = unidades(g)
            audit[catastro] = dict(
                area=round(g.area, 3),
                unidades305=un,
                otros=choque,
                calzada=vial,
                porcentaje=round(sum(t[0] for t in areas) / g.area * 100, 2),
            )
            print(
                catastro,
                osm,
                [len(q) // 2 for q in p],
                pisos,
                "niveles",
                min(un),
                max(un),
                len(un),
                "otros",
                choque,
                "calzada",
                vial,
            )

    Path("entrega/conjuntos.json").write_text(json.dumps(geo, separators=(",", ":")))
    Path("entrega/control_conjuntos.json").write_text(json.dumps(audit, indent=1))

"""Control de coherencia por construcción y planta. No cambia las asignaciones."""
import csv
import gzip
import json
import sys
from collections import Counter
from pathlib import Path

import numpy as np
import shapely as s
from compilados import leer_edificios
from cruzar_nucleo import capa


def ensayo(mapa, distrito, datos, primeras, unidades, rasante, salida):
    with (salida/'auditoria_pisos_margen.csv').open(encoding='utf-8') as f:
        filas = list(csv.DictReader(f))
    metadatos = json.loads((salida/'diagnostico_pisos_margen.json').read_bytes())
    assert len(filas) == metadatos['estimaciones']['casos']

    def vector(k):
        return np.array([int(q[k].split('|')[0] or 0) for q in filas])

    def leer(nombre, carpeta, campo, filtro=None):
        g, i, p, meta = capa(carpeta, campo, filtro)
        assert meta == metadatos['fuentes'][nombre]
        return g, i, p

    def por_id(geos, claves, busca):
        orden = np.argsort(claves)
        i = orden[np.searchsorted(claves[orden], busca)]
        assert (claves[i] == busca).all()
        return geos[i]

    ids = vector('osm')
    nivel = vector('pisos_estimados')
    k310 = vector('construcciones_310')
    k305 = vector('planta_1_305')
    k2 = vector('planta_2_305')
    assert np.all((k2 > 0) == (nivel == 2))
    g, indice, p = leer('construccion', datos, 'total_pisos', datos/'rasante.json')
    c = por_id(g, indice, k310)
    assert (por_id(p, indice, k310) == nivel).all()
    g, indice, p = leer('primero', primeras, 'planta_ubicacion', rasante)
    u = por_id(g, indice, k305)
    assert (por_id(p, indice, k305) == 1).all()
    g, indice, p = leer('superiores', unidades, 'planta_ubicacion')
    alto = nivel == 2
    superior = por_id(g, indice, k2[alto])
    assert (por_id(p, indice, k2[alto]) == 2).all()
    # ¿Cuánto de la unidad completa pertenece a la construcción elegida?
    comun = s.intersection(c, u)
    dentro = s.area(comun) / s.area(u)
    dentro[alto] = np.minimum(dentro[alto], s.area(s.intersection(c[alto], superior))/s.area(superior))
    comun[alto] = s.intersection(comun[alto], superior)
    # Se examina toda la construcción municipal, incluso fuera del contorno OSM.
    i, j = s.STRtree(g).query(c, predicate='intersects')
    z = p[j] > nivel[i]
    ratio = s.area(s.intersection(c[i[z]], g[j[z]]))/s.area(c[i[z]])
    ajena = np.zeros(len(nivel))
    np.maximum.at(ajena, i[z], ratio)
    huellas, f = leer_edificios(mapa, distrito)
    osm = f[:, 0].astype(int)
    a = por_id(huellas, osm, ids)
    principal = s.area(s.intersection(comun, a))/s.area(a)
    # Contraste con otras huellas de la misma construcción, sin usar la altura de
    # la propia huella. Se distinguen controles OSM y asociaciones municipales.
    anterior = np.zeros(len(f), dtype=int)
    for nombre in ['pisos', 'pisos_bajos', 'pisos_305', 'pisos_extra', 'retranqueos']:
        d = json.load(gzip.open(mapa/(nombre+'.bin')))
        if nombre == 'retranqueos':
            d = {k: q[0] for k, q in d.items() if q[1]}
        anterior = np.maximum(anterior, [d.get(str(k), 0) for k in osm])
    testigo = np.where(f[:, 3] > 0, f[:, 3], anterior)
    disponibles = np.flatnonzero((testigo > 0) & ~np.isin(osm, ids) & s.is_valid(huellas))
    i, j = s.STRtree(huellas[disponibles]).query(c, predicate='intersects')
    j = disponibles[j]
    proporcion = s.area(s.intersection(c[i], huellas[j])) / s.area(huellas[j])
    r = proporcion >= .5
    i, j = i[r], j[r]
    coincide = nivel[i] == testigo[j]
    etiquetas = np.where(f[j, 3] > 0, 'OSM', 'municipal')
    vecinas = np.zeros(len(ids), dtype=int)
    np.add.at(vecinas, i, 1)
    malas = np.zeros(len(ids), dtype=int)
    np.add.at(malas, i[~coincide], 1)
    cuentas = Counter(k310)
    usuarios = np.array([cuentas[k] for k in k310])
    p1_compartida = Counter(k305)
    veces = np.array([p1_compartida[k] for k in k305])
    repetidas = {int(k) for k in np.unique(k305) if not np.all(nivel[k305 == k] == nivel[k305 == k][0])}
    # Los nombres solo ordenan evidencia, sin interpretar probabilidades.
    alertas = (dentro < .8) | (principal < .40) | (ajena > .05) | (malas > 0) | np.isin(k305, list(repetidas))
    estado = np.select([alertas, (principal >= .60) & (dentro >= .95) & (ajena <= .01)],
                       ['revisar', 'coincidencia_amplia'], default='coincidencia_parcial')
    campos = ['osm', 'pisos', 'principal_310', 'unidad_principal_305', 'fraccion_unidad_en_310',
              'fraccion_huella_en_principales', 'max_fraccion_superior_en_310', 'huellas_del_lote_en_310',
              'huellas_del_lote_en_305', 'otras_huellas_con_pisos', 'discrepancias_otra_huella', 'estado']
    with (salida/'agrupacion_pisos_margen.csv').open('w', encoding='utf-8', newline='') as h:
        w = csv.writer(h, lineterminator='\n')
        w.writerow(campos)
        w.writerows(zip(ids, nivel, k310, k305, np.round(dentro, 6), np.round(principal, 6), np.round(ajena, 6),
                        usuarios, veces, vecinas, malas, estado))

    def conteo(mask):
        return dict(casos=int(mask.sum()), estados=dict(Counter(map(str, estado[mask]))),
                    cobertura_principales_menor_40=int((mask & (principal < .4)).sum()),
                    unidad_dentro_menor_80=int((mask & (dentro < .8)).sum()),
                    superior_fuera_huella_mayor_5=int((mask & (ajena > .05)).sum()),
                    otras_huellas=int((mask & (vecinas > 0)).sum()),
                    diferencia_con_otras_huellas=int((mask & (malas > 0)).sum()))
    r = dict(total=conteo(nivel > 0), uno=conteo(nivel == 1), dos=conteo(alto),
             compactas=conteo(s.area(a) < 24), otras=conteo(s.area(a) >= 24),
             construcciones_310=len(cuentas), unidades_305_primera=len(p1_compartida),
             unidades_305_primera_con_pisos_distintos=len(repetidas),
             otras_huellas_unicas=dict(Counter(map(str, etiquetas[np.unique(j, return_index=True)[1]]))),
             discrepancias_otras_huellas=dict(Counter(map(str, etiquetas[~coincide]))))
    (salida/'agrupacion_pisos_margen.json').write_text(json.dumps(r, indent=2, ensure_ascii=False)+'\n')
    print(json.dumps(r, ensure_ascii=False))


if __name__ == '__main__':
    ensayo(*(Path(k) for k in sys.argv[1:]))

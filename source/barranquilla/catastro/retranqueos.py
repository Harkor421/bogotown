"""Contrasta la forma por planta en 305 con el número de pisos en 310.
Se conserva toda la planta del juego al nivel de la calle. Ver RETRANQUEOS.md.
"""
import gzip, hashlib, json, sys
from collections import Counter, defaultdict
from pathlib import Path
import numpy as np
import shapely as sh

# Modelos individuales y reservas que ya tienen una planta distinta en el motor.
RESERVAS = {
    697040425, 732268600, 778607867, 685076676, 674047985, 697282349, 560799554,
    797518270, 1275816989, 691271621, 237856375, 1058210444, 1089191676, 205720094,
    813548350, 1379020112, 1379020113, 1379020114, 1379020115, 706814153, 1002762012,
    681681888, 709853580, 782270178, 782270179, 782270180,
    676847544, 681681889, 111665904, 111665901, 48959779, 211551494, 742976149,
}


def leer(carpeta, nombre):
    b = gzip.decompress((carpeta / (nombre + '.wkb.gz')).read_bytes())
    partes, i = [], 0
    while i < len(b):
        k = int.from_bytes(b[i:i+4], 'little')
        partes.append(b[i+4:i+4+k])
        i += 4+k
    if i != len(b):
        raise ValueError('Geometría incompleta')
    return sh.from_wkb(partes)


def indexar(carpeta, nombre):
    filas = np.load(carpeta / (nombre+'.npy'))
    piezas = leer(carpeta, nombre)
    assert len(filas) == len(piezas)
    dic = defaultdict(list)
    for idx, (i, piso, area, total, oid) in enumerate(filas):
        dic[int(i)].append((int(piso), area/total, piezas[idx], int(oid)))
    return dic


def unir(piezas):
    if not piezas:
        return sh.Polygon()
    if len(piezas) == 1:
        return piezas[0]
    return sh.union_all(piezas, grid_size=.01)


def agrupar(filas, fraccion):
    pl = defaultdict(list)
    for piso, cov, g, _ in filas:
        if cov >= fraccion:
            pl[piso].append(g)
    return {i: unir(gs) for i, gs in pl.items()}


def anillos(forma, anterior):
    # El margen protege la contención al cuantizar. No se proyectan voladizos.
    g = forma.intersection(anterior).buffer(-.14, join_style=2, mitre_limit=2.5)
    salida, poligonos = [], []
    for pieza in sh.get_parts(g):
        if pieza.geom_type != 'Polygon' or pieza.area < 8:
            continue
        if sum(sh.Polygon(i).area for i in pieza.interiors) > min(7, .04*pieza.area):
            return
        simple = pieza.simplify(.18)
        p = sh.set_precision(sh.Polygon(simple.exterior), .1)
        if p.geom_type != 'Polygon' or not p.is_valid or p.is_empty or p.area < 8:
            return
        if not anterior.covers(p):
            p = sh.set_precision(sh.Polygon(pieza.exterior), .1)
        if p.geom_type != 'Polygon' or not p.is_valid or not anterior.covers(p) or p.area < 8:
            return
        if p.area / p.length < .72 or len(p.exterior.coords) > 64:
            return
        poligonos.append(p)
        coords = np.asarray(sh.orient_polygons(p, exterior_cw=True).exterior.coords)[:-1]
        salida.append(np.rint(coords*10).astype(int).ravel().tolist())
    if not 1 <= len(salida) <= 4:
        return
    masa = sh.MultiPolygon(poligonos)
    if not masa.is_valid or not anterior.covers(masa) or masa.area < .80*forma.area:
        return
    return masa, salida


def perfil(i, g, catastro, plantas, bases):
    superficie = g.area
    base = unir([p for _, cov, p, _ in bases[i] if cov >= .49])
    if base.area < .47*superficie:
        return
    cat = agrupar(catastro[i], .52)
    if not cat or unir(list(cat.values())).area < .52*superficie:
        return
    unidades = agrupar(plantas[i], .68)
    if not unidades:
        return
    # Coincidencia del último piso y serie continua de plantas sobre un cuerpo común.
    n = max([k for k, p in unidades.items() if p.area >= .20*superficie], default=0)
    m = max([k for k, p in cat.items() if p.area >= .16*superficie], default=0)
    if n < 2 or n != m or n > 40:
        return
    for nivel, cov, p, _ in plantas[i]:
        if (nivel > n or cov < .68) and p.area > .085*superficie:
            return
    if any(k > n and p.area > .085*superficie for k, _, p, _ in catastro[i]):
        return
    if max((p.area for p in unidades.values())) > superficie*1.01:
        return
    if sum(p.area for k,cov,p,_ in plantas[i] if cov < .68) > .14*superficie:
        return
    if base.intersection(unir(list(cat.values()))).area < base.area*.77:
        return
    prev, anterior = base, g
    tramos = []
    for nivel in range(2, n+1):
        p = unidades.get(nivel)
        if p is None or p.area < max(16, superficie*(.24 if n < 5 else .28)):
            return
        declarada = unir([q for k, q in cat.items() if k >= nivel])
        if p.intersection(declarada).area < p.area*.87:
            return
        if p.intersection(prev).area < p.area*(.78 if nivel == 2 else .86):
            return
        if p.intersection(anterior).area < .89*p.area:
            return
        # Un cambio de escala entre OSM y 305 no basta. El retranqueo se tiene
        # que ver también entre dos pisos de la misma instantánea de 305.
        perdida = prev.difference(p).area
        if perdida >= max(9, .155*prev.area) and p.area <= prev.area*.855:
            r = anillos(p, anterior)
            if not r:
                return
            anterior, anillo = r
            tramos.append([nivel, *anillo])
            prev = p
        elif p.area > 1.12*prev.area:
            prev = p
    return n,tramos


def torres_con_apoyo(f, g, carpeta, ensayo):
    # La estimación satelital se usa solo como contraste de escala. Nunca da la cota.
    sat = np.load(ensayo)
    por_id = {int(b[0]): i for i, b in enumerate(sat['f'])}
    m = sat['m'][[por_id[int(b[0])] for b in f]]
    areas = sh.area(g)
    def superficies(nombre, minimo):
        filas = np.load(carpeta / (nombre+'.npy'))
        i, pisos, area, total, _ = filas.T
        k = area >= total*minimo
        r = np.zeros((len(f), 56))
        np.add.at(r, (i[k].astype(int), pisos[k].astype(int)), area[k])
        return r / areas[:, None]
    pisos = np.arange(56)
    u = superficies('unidades', .55)
    c = superficies('catastro', .48)
    n = (pisos*(u > .25)).max(1)
    cima = (pisos*(c > .29)).max(1)
    activo = (pisos > 1) & (pisos <= n[:, None])
    secuencia = np.min(np.where(activo, u, 1), axis=1)
    nivel = n*3.12
    aptas = ((n >= 5) & (n <= 40) & (cima == n) & (secuencia > .34) &
             (c.sum(1) > .5) & (c.sum(1) < 1.12) & (u.max(1) < 1.12) &
             ((superficies('unidades', 0)-u).max(1) < .15) &
             (m[:, 2] >= 10) & (m[:, 2] >= .5*m[:, 0]) &
             (m[:, 6]-m[:, 4] <= .35*nivel) & (np.abs(m[:, 5]-nivel) <= .25*nivel))
    return np.where(aptas, n, 0)


def confirma_torre(n, un, cat, area):
    # Comprobar contra las uniones geométricas para no contar dos veces un piso.
    pisos = agrupar(un, .55)
    construcciones = agrupar(cat, .48)
    if any(k > n and p.area > .085*area for k, _, p, _ in un+cat):
        return False
    cima = construcciones.get(n)
    if not cima or cima.area < .29*area:
        return False
    for k in range(2, n+1):
        planta = pisos.get(k)
        if not planta or planta.area < .34*area:
            return False
        soporte = unir([p for j,p in construcciones.items() if j >= k])
        if planta.intersection(soporte).area < .80*planta.area:
            return False
    return True


def generar(datos, carpeta, ensayo, salida):
    salida.mkdir(exist_ok=True, parents=True)
    g = leer(carpeta, 'lotes')
    f = np.load(carpeta / 'lotes.npy')
    bases, plantas, catastro = (indexar(carpeta, n) for n in ('base','unidades','catastro'))
    def cargar(n):
        return json.loads(gzip.decompress((datos / (n+'.bin')).read_bytes()))
    torres = torres_con_apoyo(f, g, carpeta, ensayo)
    otros = cargar('pisos_305')
    fichas = cargar('base')['fichas']
    filas, distribucion, controles = {}, Counter(), defaultdict(Counter)
    observados, actualizados, existentes = 0, 0, 0
    for i, b in enumerate(f):
        oid = int(b[0])
        clave = str(oid)
        if oid in RESERVAS or clave in filas or b[9] < 3.5 or b[10] > 150:
            continue
        if fichas.get(clave, {}).get('techo') in ('gabled', 'hipped', 'dome'):
            continue
        perfilado = perfil(i, g[i], catastro, plantas, bases)
        anterior = int(b[3] or b[5] or b[6] or otros.get(clave,0))
        n, tramos = perfilado or (0, [])
        # Evaluar las torres también sobre controles con pisos OSM, sin reemplazarlos.
        control_apto = True
        if not anterior or b[3]:
            if not n or n >= 5:
                pisos = int(torres[i])
                if not pisos or not confirma_torre(pisos, plantas[i], catastro[i], g[i].area):
                    control_apto = False
                    if not (anterior and n == anterior):
                        continue
                elif not n:
                    n = pisos
                elif pisos != n:
                    continue
        if not n:
            continue
        if b[3] and control_apto:
            c = controles['dos_a_cuatro' if n < 5 else 'cinco_o_mas']
            c['cantidad'] += 1
            c['exactos'] += int(b[3] == n)
            c['hasta_un_piso'] += int(abs(b[3]-n) <= 1)
        if b[4] and not b[3] or anterior and anterior != n:
            continue
        if not tramos and anterior:
            continue
        if not anterior:
            # Se descartan usos singulares sin referencia de altura. El cálculo
            # de niveles residenciales no es adecuado para naves ni salas altas.
            if b[11] not in (0,1,4) or b[8] or b[4]:
                continue
            distribucion[n] += 1
            actualizados += 1
        else:
            existentes += 1
        if tramos:
            observados += 1
        filas[clave] = [n, int(not anterior), *tramos]
    plano = json.dumps(filas, sort_keys=True, separators=(',',':')).encode()
    comprimido = gzip.compress(plano, compresslevel=9, mtime=0)
    (salida / 'retranqueos.bin').write_bytes(comprimido)
    info = dict(json.loads((carpeta / 'fuentes.json').read_text()),
                registros=len(filas), con_retranqueo=observados, con_pisos_previos=existentes,
                pisos_nuevos=actualizados, distribucion_nuevos=dict(sorted(distribucion.items())),
                con_mas_de_un_cambio=sum(len(v)>3 for v in filas.values()),
                con_cuerpos_separados=sum(any(len(t)>2 for t in v[2:]) for v in filas.values()),
                con_retranqueo_y_cinco_pisos_o_mas=sum(len(v)>2 and v[0]>=5 for v in filas.values()),
                sha256_ensayo=hashlib.sha256(ensayo.read_bytes()).hexdigest(),
                controles_osm=controles, sha256_json=hashlib.sha256(plano).hexdigest(),
                bytes_gzip=len(comprimido))
    (salida / 'diagnostico_retranqueos.json').write_text(json.dumps(info, indent=2)+'\n')
    print(json.dumps(info))


if __name__ == '__main__':
    generar(*(Path(p) for p in sys.argv[1:]))

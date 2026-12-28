from collections import defaultdict
from base import g3, gc, h3, hc, intersector, s, t3, tc

omit = {
    975501690,
    975501693,
    975501691,
    975501694,
    975501692,
    975501695,
    684556878,
    975501688,
}


def cuentas(g):
    dct = defaultdict(list)
    pisos = defaultdict(list)
    for k, ar in intersector(g, g3, t3, 0.1):
        if 0 < h3[k] < 60:
            dct[h3[k]].append((k, ar))
    for k, ar in intersector(g, gc, tc, 0.1):
        if 0 < hc[k] < 60:
            pisos[hc[k]].append((k, ar))

    def cobertura(q, gs):
        return {
            int(h): s.union_all(gs[[k for k, a in fila]]).intersection(g).area / g.area
            for h, fila in q.items()
        }

    return dct, pisos, cobertura(dct, g3), cobertura(pisos, gc)

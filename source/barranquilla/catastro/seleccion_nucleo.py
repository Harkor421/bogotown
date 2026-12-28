"""Filtros fijados antes de medir la sensibilidad a la posición."""

import json

import numpy as np


def seleccionar(cache, satelite):
    datos = dict(np.load(cache / "nucleo.npz"))
    with np.load(satelite) as ref:
        orden = np.argsort(ref["f"][:, 0])
        k = orden[np.searchsorted(ref["f"][orden, 0], datos["ids"])]
        assert (ref["f"][k, 0] == datos["ids"]).all()
        muestras = ref["m"][k]
    d = datos
    f = d["f"]
    a = d["a"]
    n = np.where(d["apoyo1"] >= d["apoyo2"], 1, 2)

    def valor(k, s=""):
        return np.where(n == 1, d[k + "1" + s], d[k + "2" + s])

    def cuenta(v):
        return np.asarray([0 if not t else 1 + t.count(",") for t in v])

    def ambas(k):
        return np.where(
            n == 1, d["primera" + k], np.minimum(d["primera" + k], d["segunda" + k])
        )

    # Se comprueba que la arquitectura siga activa en la versión compilada.
    activas = json.loads((cache / "activas.json").read_bytes())
    usuarias = (
        np.isin(d["ids"], activas)
        & d["general"]
        & d["validas"]
        & (d["compacto"] >= 0.64)
        & (f[:, 9] >= 2.8)
        & (f[:, 9] <= 13.5)
        & (f[:, 10] <= 30)
    )
    # Las medianas satelitales intervienen solo para vetar contradicciones grandes.
    estables = (muestras[:, 2] >= 5) & (
        muestras[:, 2] / np.maximum(muestras[:, 0], 1) >= 0.55
    )
    veto = estables & (muestras[:, 5] > 3.12 * n + 3.5)
    ap = valor("apoyo")
    centro = valor("apoyo", "_c")
    interior = valor("apoyo", "_n")
    riv = valor("conflicto")
    rival_interior = valor("conflicto", "_n")
    piezas = valor("c", "_pieza")
    unidad = ambas("_pieza")
    num_c = cuenta(valor("c", "_ids"))
    num_u = np.maximum(
        cuenta(d["primera_ids"]), np.where(n == 2, cuenta(d["segunda_ids"]), 0)
    )
    relacion = (
        np.maximum.reduce(
            [
                valor("c", "_fuente"),
                d["primera_fuente"],
                np.where(n == 2, d["segunda_fuente"], 0),
            ]
        )
        / a
    )
    base = (
        usuarias
        & centro
        & (relacion <= 5)
        & (num_c <= 4)
        & (num_u <= 4)
        & (rival_interior <= 0.01)
        & (piezas >= 0.28)
        & (unidad >= 0.28)
    )
    pequena = (
        base
        & (a >= 15)
        & (a < 24)
        & (ap >= 0.75)
        & (interior >= 0.9)
        & (riv <= 0.01)
        & (piezas >= 0.75)
        & (unidad >= 0.75)
    )
    ordinaria = (
        base & (a >= 24) & (a <= 230) & (ap > 0.50) & (interior >= 0.60) & (riv <= 0.05)
    )
    margen = (
        base
        & (a >= 24)
        & (a <= 230)
        & (ap >= 0.62)
        & (interior >= 0.80)
        & (riv > 0.05)
        & (riv <= 0.12)
    )
    grupos = np.select(
        [pequena, ordinaria, margen], ["compacta", "principal", "borde"], default=""
    )
    return d, {
        "n": n,
        "grupos": grupos,
        "ap": ap,
        "interior": interior,
        "riv": riv,
        "rival_interior": rival_interior,
        "piezas": piezas,
        "unidad": unidad,
        "num_c": num_c,
        "num_u": num_u,
        "relacion": relacion,
        "ids_310": valor("c", "_ids"),
        "id_rival": valor("r", "_ids"),
        "veto": veto,
        "contraste": estables,
    }

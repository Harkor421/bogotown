"""Compara la Red de Control Vertical de Precisión con Copernicus GLO-30 local."""

import csv
import json
import math
import sys
from pathlib import Path

import numpy as np
import shapely
import tifffile


def alturas(carpeta):
    t = []
    for y in (11, 10):
        a = carpeta / f"Copernicus_DSM_COG_10_N{y}_00_W075_00_DEM.tif"
        with tifffile.TiffFile(a) as f:
            img = f.pages[0]
            assert img.geotiff_tags["GTRasterTypeGeoKey"] == 2  # PixelIsPoint
            assert img.tags["ModelTiepointTag"].value[3:5] == (-75.0, float(y + 1))
            assert img.tags["ModelPixelScaleTag"].value[:2] == (1 / 3600, 1 / 3600)
            assert img.shape == (3600, 3600)
            t.append(img.asarray()[:, 360:1080].copy())
    return np.concatenate(t)


def muestra(m, lon, lat):
    col = (lon + 75) * 3600 - 360
    fila = (12 - lat) * 3600
    c, f = math.floor(col), math.floor(fila)
    u, v = col - c, fila - f
    x, y = round(col), round(fila)
    vecino = float(m[y, x])
    bloque = m[y - 1 : y + 2, x - 1 : x + 2]
    h = float(
        (1 - v) * ((1 - u) * float(m[f, c]) + u * float(m[f, c + 1]))
        + v * ((1 - u) * float(m[f + 1, c]) + u * float(m[f + 1, c + 1]))
    )
    assert np.isfinite(h)
    return h, vecino, float(bloque.min()), float(bloque.max())


def resumen(ns):
    v = np.array([r["residuo_m"] for r in ns])
    a = np.abs(v)
    return dict(
        n=len(v),
        mediana_residuo_m=round(float(np.median(v)), 3),
        media_residuo_m=round(float(v.mean()), 3),
        mediana_error_absoluto_m=round(float(np.median(a)), 3),
        media_error_absoluto_m=round(float(a.mean()), 3),
        p90_error_absoluto_m=round(float(np.percentile(a, 90)), 3),
        max_error_absoluto_m=round(float(a.max()), 3),
    )


def validar(m, igac, distrito):
    d = shapely.from_geojson(Path(distrito).read_bytes())
    filas = []
    for q in json.loads(Path(igac).read_bytes())["features"]:
        a, p = q["attributes"], q["geometry"]
        if a["Tipo_Coordenada"] != "CALCULADA":
            continue
        lat, lon = p["y"], p["x"]
        cota = a["Altura_m_s_n_m_m__2024_"]
        h, vecino, bajo, alto = muestra(m, lon, lat)
        x, z = (lon + 74.8) * 109288, (11 - lat) * 110615
        filas.append(
            dict(
                id=a["Nomenclatura"],
                lat=lat,
                lon=lon,
                x=round(x, 2),
                z=round(z, 2),
                distrito=int(shapely.intersects_xy(d, lon, lat)),
                anio=a["Año_Cálculo"],
                orden=a["Orden_de_precisión"],
                cota_igac_m=cota,
                dsm_bilineal_m=round(h, 3),
                residuo_m=round(h - cota, 3),
                vecino_m=round(vecino, 3),
                min_3x3_m=round(bajo, 3),
                max_3x3_m=round(alto, 3),
                distancia_miramar_m=round(math.hypot(x + 3854.6, z + 379.465)),
            )
        )
    return sorted(filas, key=lambda r: r["distancia_miramar_m"])


if __name__ == "__main__":
    carpeta = Path(sys.argv[1])
    filas = validar(alturas(carpeta), "redcontrolverticaldeprecision.json", sys.argv[2])
    with open("base_control_igac.csv", "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=filas[0].keys())
        w.writeheader()
        w.writerows(filas)
    distrito = [r for r in filas if r["distrito"]]
    result = dict(recorte=resumen(filas), distrito=resumen(distrito))
    print(result)

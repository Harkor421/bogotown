"""Comprueba el catálogo a partir de fichas independientes de Commons. Solo metadatos."""

import collections
import datetime
import gzip
import html
import itertools
import json
import math
import pathlib
import re
import statistics
import sys
import urllib.parse

import shapely as s
from consultar_fotos import paginar

SECUENCIA = "2vQE1ErrjWBSrl9fg-QHqw"
CAMPOS = "Artist|Credit|Attribution|LicenseShortName|UsageTerms|LicenseUrl|DateTimeOriginal|ImageDescription|Categories|GPSLatitude|GPSLongitude|Restrictions|AttributionRequired|Copyrighted"


def limpiar(v):
    return " ".join(
        html.unescape(re.sub("<[^>]+>", "", v)).replace("\xa0", " ").split()
    )


def fecha(v):
    r = re.match(r"^(\d{4}-\d{2}-\d{2})", v)
    if r:
        return datetime.date.fromisoformat(r.group(1)).isoformat()
    m = re.search(r"(\d+) de (\w+) de (\d{4})", v)
    if not m:
        raise ValueError(v)
    mes = [
        "enero",
        "febrero",
        "marzo",
        "abril",
        "mayo",
        "junio",
        "julio",
        "agosto",
        "septiembre",
        "octubre",
        "noviembre",
        "diciembre",
    ].index(m[2]) + 1
    return datetime.date(int(m[3]), mes, int(m[1])).isoformat()


def cargar(cache, seleccion):
    datos = {}
    # Identifica consultas de Imageinfo ya realizadas, aunque sus lotes fueran diferentes.
    for f in sorted(cache.glob("?" * 64 + ".json.gz")):
        pagina = json.loads(gzip.decompress(f.read_bytes())).get("query", {})
        for p in pagina.get("pages", []):
            if p.get("pageid") not in seleccion or not p.get("imageinfo"):
                continue
            if "Copyrighted" in p["imageinfo"][0].get("extmetadata", {}):
                datos[p["pageid"]] = p
    pendientes = sorted(seleccion - set(datos))
    for i in range(0, len(pendientes), 45):
        for pagina in paginar(
            cache,
            prop="imageinfo",
            pageids="|".join(map(str, pendientes[i : i + 45])),
            iiprop="size|mime|url|extmetadata|sha1",
            iiextmetadatafilter=CAMPOS,
            iiextmetadatalanguage="es",
            iiurlwidth=500,
        ):
            datos.update({p["pageid"]: p for p in pagina["pages"]})
    assert seleccion == set(datos)
    return datos


def posicion(foto, p):
    assert abs(foto["lat"] - p["lat"]) < 1e-7 and abs(foto["lon"] - p["lon"]) < 1e-7, (
        foto["id"]
    )


def comprobar(cache, carpeta, barrios=None):
    geo = {int(i): r for i, r in json.loads((cache / "geo.json").read_bytes()).items()}
    miembros = {
        i
        for grupo in json.loads((cache / "categorias.json").read_bytes()).values()
        for i in grupo
    }
    print(
        len(geo),
        "geolocalizados,",
        len(miembros),
        "miembros de categorías,",
        len(set(geo) | miembros),
        "en la unión",
    )
    indice = {x["id"]: x for x in json.loads((carpeta / "fotos.json").read_bytes())}
    pendientes = {
        x["id"]: x
        for x in json.loads((carpeta / "secuencias_pendientes.json").read_bytes())
    }
    fuentes = {
        x["id"]: x
        for x in json.loads((carpeta / "procedencia_fotos.json").read_bytes())
    }
    assert set(fuentes) == {i for i, r in indice.items() if r["ubicacion"] == "lugar"}
    fichas = cargar(cache, set(indice))
    for i, r in indice.items():
        assert i in geo or i in miembros, i
        if r["ubicacion"] == "cámara":
            assert geo[i]["type"] == "camera" and geo[i]["primary"]
            posicion(r, geo[i])
        pagina = fichas[i]
        info = pagina["imageinfo"][0]
        e = {k: limpiar(v["value"]) for k, v in info["extmetadata"].items()}
        assert (
            pagina["title"] == "File:" + r["titulo"] and info["mime"] == "image/jpeg"
        ), i
        assert r["ficha"] == info["descriptionurl"], i
        assert (e.get("Attribution") or e["Artist"]) == r["autor"], i
        assert not e.get("Restrictions"), i
        assert r["fecha"] == fecha(e["DateTimeOriginal"]), i
        assert r["fechaCarga"] == ("fecha original de carga" in e["DateTimeOriginal"])
        if r["licencia"] == "Dominio público":
            assert (
                e["LicenseShortName"] == "Public domain" and e["Copyrighted"] == "False"
            ), i
        else:
            assert r["licencia"] == e["LicenseShortName"] and r["enlaceLicencia"] == e[
                "LicenseUrl"
            ].replace("http://", "https://"), i

        # Commons puede ofrecer distintas resoluciones estándar de un mismo archivo.
        def comparar_url(url):
            return re.sub(r"/(330|500)px-", "/px-", urllib.parse.urlparse(url).path)

        assert comparar_url(r["thumburl"]) == comparar_url(info["thumburl"]), i
    print(
        len(fichas), "fichas con autor, título, fecha, licencia y miniatura confirmados"
    )
    secuencia = {
        i: r for i, r in indice.items() if SECUENCIA in r["titulo"]
    } | pendientes
    grupo = {}
    for pagina in paginar(
        cache,
        generator="categorymembers",
        gcmtitle="Category:Photographs of Barranquilla from Mapillary ("
        + SECUENCIA
        + ")",
        gcmnamespace=6,
        gcmlimit=500,
        prop="coordinates",
        colimit=500,
        coprimary="primary",
        coprop="type",
    ):
        grupo.update({p["pageid"]: p for p in pagina["pages"]})
    assert (
        set(grupo)
        == set(secuencia)
        == {i for i, p in geo.items() if SECUENCIA in p["title"]}
    )
    for i, foto in secuencia.items():
        posicion(foto, geo[i])
        p = grupo[i]["coordinates"][0]
        assert p["primary"] and p["type"] == "camera"
        posicion(foto, p)
    tiempos = [grupo[i]["title"].split()[-1] for i in pendientes]
    assert tiempos == sorted(tiempos)
    print(
        len(secuencia),
        "ubicaciones confirmadas por categoría y búsqueda espacial. Cada pendiente está en orden cronológico.",
    )

    ruta = sorted(secuencia.values(), key=lambda f: grupo[f["id"]]["title"].split()[-1])
    saltos = [
        math.hypot((f["lat"] - g["lat"]) * 110615, (f["lon"] - g["lon"]) * 109288)
        for f, g in itertools.pairwise(ruta)
    ]
    print(
        "Recorrido en metros",
        round(sum(saltos), 1),
        "mediana",
        round(statistics.median(saltos), 1),
        "máximo",
        round(max(saltos), 1),
    )
    if barrios:
        limites = s.get_parts(s.from_geojson(barrios.read_bytes()))
        nombres = [
            f["properties"]["nombre"]
            for f in json.loads(barrios.read_bytes())["features"]
        ]
        arbol = s.STRtree(limites)

        def barrio(r):
            candidatos = arbol.query(
                s.Point(r["lon"], r["lat"]), predicate="covered_by"
            )
            return nombres[candidatos[0]] if len(candidatos) == 1 else ""

        print("Barrios del recorrido", collections.Counter(map(barrio, ruta)))
        for f in indice.values():
            assert (barrio(f) or "").title() == f["barrio"], f["id"]


if __name__ == "__main__":
    comprobar(*map(pathlib.Path, sys.argv[1:]))

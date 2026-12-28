"""Consulta solo metadatos de la API de Wikimedia Commons con pausas, caché y maxlag."""

import gzip
import hashlib
import json
import math
import os
import pathlib
import re
import subprocess
import sys
import time
import urllib.parse

import shapely as s

API = "https://commons.wikimedia.org/w/api.php"
UA = os.environ.get(
    "BAQ_WIKI_AGENTE",
    "QuillaViceBaqBot/1.0 (https://github.com/Harkor421/bogotown; urban mapping; Codex)",
)


def consulta(cache, **param):
    params = dict(action="query", format="json", formatversion=2, maxlag=5, **param)
    url = API + "?" + urllib.parse.urlencode(params)
    archivo = cache / (hashlib.sha256(url.encode()).hexdigest() + ".json.gz")
    if archivo.exists():
        return json.loads(gzip.decompress(archivo.read_bytes()))
    if os.environ.get("BAQ_SIN_RED") == "1":
        raise FileNotFoundError(archivo)
    for espera in [1.5, 16, 45, 90]:
        time.sleep(espera)
        cabecera = cache / "ultima.headers"
        r = subprocess.run(
            [
                "curl",
                "--compressed",
                "-sS",
                "--max-time",
                "60",
                "--user-agent",
                UA,
                "-D",
                str(cabecera),
                url,
            ],
            capture_output=True,
            check=False,
        )
        if r.returncode:
            raise RuntimeError(r.stderr.decode())
        hdr = cabecera.read_text()
        status = int(re.findall(r"(?m)^HTTP/\S+ (\d+)", hdr)[-1])
        pausa = re.search(r"(?mi)^retry-after:\s*(\d+)", hdr)
        if pausa:
            segundos = int(pausa.group(1))
            print("Pausa solicitada", segundos)
            time.sleep(segundos)
        if status in [429, 503]:
            print("Servicio ocupado", status)
            continue
        if status != 200:
            raise RuntimeError((status, r.stdout[:250]))
        q = json.loads(r.stdout)
        if q.get("error", {}).get("code") in (
            "maxlag",
            "ratelimited",
            "cirrussearch-too-busy-error",
        ):
            continue
        if "error" in q:
            raise RuntimeError(q["error"])
        if "warnings" in q:
            print("Aviso", q["warnings"])
        archivo.write_bytes(gzip.compress(r.stdout, mtime=0))
        return q
    raise RuntimeError("Servicio ocupado, inténtalo más tarde")


def paginar(cache, **kw):
    curso = {}
    for _ in range(20):
        q = consulta(cache, **kw, **curso)
        yield q["query"]
        if not q.get("continue"):
            return
        curso = q["continue"]
    raise RuntimeError("Demasiadas páginas")


def geolocalizar(cache, distrito):
    resultados = {}
    conteos = []

    def region(o, sur, e, n, nivel):
        if not distrito.intersects(s.box(o, sur, e, n)):
            return
        a, b = (sur + n) * 0.5, (o + e) * 0.5
        radio = math.ceil(math.hypot((n - sur) * 55700, (e - o) * 55700) + 20)
        if radio <= 10000:
            datos = []
            for pagina in paginar(
                cache,
                list="geosearch",
                gsnamespace=6,
                gscoord=f"{a:.7f}|{b:.7f}",
                gsradius=radio,
                gslimit=500,
                gsprop="type|name|dim",
            ):
                datos.extend(pagina["geosearch"])
            conteos.append([a, b, radio, len(datos)])
            print("Área", round(a, 5), round(b, 5), radio, len(datos))
            for fila in datos:
                if fila["primary"] and distrito.covers(
                    s.Point(fila["lon"], fila["lat"])
                ):
                    resultados[fila["pageid"]] = fila
            (cache / "geo.json").write_text(json.dumps(resultados, ensure_ascii=False))
            if len(datos) < 500:
                return
        if nivel >= 9:
            raise RuntimeError("El área supera el límite")
        for x, y in [(o, b), (b, e)]:
            for z, t in [(sur, a), (a, n)]:
                region(x, z, y, t, nivel + 1)

    region(*distrito.bounds, 0)
    (cache / "areas.json").write_text(json.dumps(conteos))
    (cache / "geo.json").write_text(json.dumps(resultados, ensure_ascii=False))
    print("Dentro", len(resultados))
    return resultados


def categorias(cache):
    grupos = {}
    for c in [
        "Streets in Barranquilla",
        "Buildings in Barranquilla",
        "Parks in Barranquilla",
        "Centro Histórico de Barranquilla",
        "Paseo de Bolívar (Barranquilla)",
        "Cityscapes of Barranquilla",
        "Neighborhoods in Barranquilla",
        "Shopping malls in Barranquilla",
    ]:
        claves = []
        for pagina in paginar(
            cache,
            list="categorymembers",
            cmtitle="Category:" + c,
            cmnamespace=6,
            cmlimit=500,
            cmprop="ids|title",
        ):
            claves.extend(f["pageid"] for f in pagina["categorymembers"])
        grupos[c] = claves
        print(c, len(claves))
    (cache / "categorias.json").write_text(json.dumps(grupos, ensure_ascii=False))


if __name__ == "__main__":
    cache = pathlib.Path(sys.argv[1])
    cache.mkdir(parents=True, exist_ok=True)
    distrito = s.get_parts(s.from_geojson(pathlib.Path(sys.argv[2]).read_bytes()))[0]
    categorias(cache)
    geo = geolocalizar(cache, distrito)

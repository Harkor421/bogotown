"""Audita la selección de exteriores, los JPEG y la secuencia sin acceder a la red."""

import collections
import datetime
import gzip
import hashlib
import json
import pathlib
import sys
import urllib.parse

import shapely as s
from PIL import Image


def validar(carpeta, distrito):
    limite = s.get_parts(s.from_geojson(distrito.read_bytes()))[0]

    def registros(n):
        b = (carpeta / (n + ".json")).read_bytes()
        assert b == gzip.decompress((carpeta / (n + ".bin")).read_bytes())
        datos = json.loads(b)
        assert len({r["id"] for r in datos}) == len(datos)
        for r in datos:
            assert isinstance(r["id"], int) and r["id"] > 0
            assert abs(r["x"] - (r["lon"] + 74.8) * 109288) < 0.051
            assert abs(r["z"] - (11 - r["lat"]) * 110615) < 0.051
            assert limite.covers(s.Point(r["lon"], r["lat"]))
        return datos

    fotos = registros("fotos")
    pendientes = registros("secuencias_pendientes")
    revisadas = {r["id"] for r in fotos}
    assert revisadas.isdisjoint(r["id"] for r in pendientes)
    assert {int(p.stem) for p in (carpeta / "album").glob("*.jpg")} == revisadas
    assert all(set(p) == {"id", "lat", "lon", "x", "z"} for p in pendientes)
    sellos = {}
    for r in fotos:
        f = carpeta / "album" / (str(r["id"]) + ".jpg")
        sellos[r["id"]] = hashlib.sha256(f.read_bytes()).hexdigest()
        with Image.open(f) as img:
            img.load()
            assert (
                img.format == "JPEG"
                and img.size == (r["ancho"], r["alto"])
                and img.width in (330, 500)
            )
        datetime.date.fromisoformat(r["fecha"])
        assert r["titulo"] and r["lugar"] and r["autor"]
        assert r["ubicacion"] in ("cámara", "lugar")
        assert r["ficha"].startswith("https://commons.wikimedia.org/wiki/File:")
        assert r["thumburl"].startswith(
            "https://thumb.wikimedia.org/wikipedia/commons/thumb/"
        )
        assert r["licencia"] in (
            "CC BY 3.0",
            "CC BY-SA 3.0",
            "CC BY 4.0",
            "CC BY-SA 4.0",
            "Dominio público",
        )
        if r["licencia"] == "Dominio público":
            assert r["enlaceLicencia"] == r["ficha"] + "#Licensing"
        else:
            url = urllib.parse.urlparse(r["enlaceLicencia"])
            assert url.scheme == "https" and url.hostname == "creativecommons.org"
    assert len(set(sellos.values())) == len(fotos)
    de_secuencia = sum("Mapillary (" in r["titulo"] for r in fotos)
    assert de_secuencia + len(pendientes) == 500

    def cuenta(campo):
        return collections.Counter(r[campo] for r in fotos)

    informe = {
        "fotos": len(fotos),
        "lugares": len(cuenta("lugar")),
        "barrios_con_nombre": len(set(cuenta("barrio")) - {""}),
        "sin_barrio": cuenta("barrio")[""],
        "fecha_inicial": min(cuenta("fecha")),
        "fecha_final": max(cuenta("fecha")),
        "licencias": cuenta("licencia"),
        "ubicacion": cuenta("ubicacion"),
        "categorias": cuenta("categoria"),
        "anchos": cuenta("ancho"),
        "revisadas_de_secuencia": de_secuencia,
        "pendientes": len(pendientes),
        "bytes_album": sum(p.stat().st_size for p in (carpeta / "album").glob("*.jpg")),
        "sha256_jpeg": sellos,
    }
    print(
        json.dumps(
            {k: v for k, v in informe.items() if k != "sha256_jpeg"},
            ensure_ascii=False,
            indent=2,
        )
    )
    archivo = carpeta / "diagnostico_fotos.json"
    if archivo.exists():
        assert json.loads(archivo.read_bytes()) == json.loads(json.dumps(informe))
    else:
        archivo.write_text(json.dumps(informe, ensure_ascii=False, indent=2) + "\n")


if __name__ == "__main__":
    validar(*map(pathlib.Path, sys.argv[1:]))

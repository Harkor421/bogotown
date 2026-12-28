import json
import pathlib
import subprocess

STAC = "https://stac.overturemaps.org/2026-12-16.0/places/place/collection.json"


def leer(url, ruta):
    if not ruta.exists():
        if not url.startswith("https://stac.overturemaps.org/"):
            raise ValueError(url)
        d = subprocess.check_output(
            ["curl", "-fsS", "--max-time", "20", "--compressed", url]
        )
        json.loads(d)
        ruta.write_bytes(d)
    return json.loads(ruta.read_bytes())


def fuentes(dest):
    coll = leer(STAC, dest / "coleccion.json")
    for k, obj in enumerate(x for x in coll["links"] if x["rel"] == "item"):
        f = leer(obj["href"], dest / f"lote{k}.json")
        a, b, c, e = f["bbox"]
        if a <= -74.755 and c >= -74.920 and b <= 11.11 and e >= 10.91:
            yield f


if __name__ == "__main__":
    for f in fuentes(pathlib.Path(".")):
        print(f["id"], f["bbox"], str(f["assets"])[:1400], flush=True)

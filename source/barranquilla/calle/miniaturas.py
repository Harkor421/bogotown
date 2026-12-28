"""Obtiene vistas previas públicas de Commons en serie, sin alterar los JPEG."""

import io
import json
import os
import pathlib
import re
import subprocess
import sys
import time
import urllib.parse

from consultar_fotos import UA
from PIL import Image


def bajar(registros, destino):
    destino.mkdir(parents=True, exist_ok=True)
    for fila in registros:
        nombre = fila["id"]
        f = destino / (str(nombre) + ".jpg")
        if f.exists():
            continue
        if os.environ.get("BAQ_SIN_RED") == "1":
            raise FileNotFoundError(f)
        url = fila["thumburl"]
        u = urllib.parse.urlparse(url)
        assert (
            u.scheme == "https"
            and u.hostname in ["thumb.wikimedia.org", "upload.wikimedia.org"]
            and u.path.startswith("/wikipedia/commons/thumb/")
            and ("/500px-" in u.path or "/330px-" in u.path)
        )
        time.sleep(0.85)
        r = subprocess.run(
            [
                "curl",
                "-sS",
                "--compressed",
                "--limit-rate",
                "750k",
                "--max-time",
                "60",
                "--user-agent",
                UA,
                "-D",
                "-",
                "--max-filesize",
                "1500000",
                url,
            ],
            capture_output=True,
            check=False,
        )
        if r.returncode:
            print("Error de red", nombre, r.returncode)
            continue
        h, data = r.stdout.split(b"\r\n\r\n", 1)
        if b"Connection established" in h:
            h, data = data.split(b"\r\n\r\n", 1)
        status = int(h.split()[1])
        if status in [429, 503] or b"retry-after:" in h.lower():
            espera = re.search(rb"(?im)^retry-after:\s*(\d+)", h)
            print("Petición de pausa", h[:300])
            time.sleep(int(espera.group(1)) if espera else 60)
            break
        if status != 200 or not data.startswith(b"\xff\xd8"):
            print("Respuesta", nombre, h[:230], data[:120])
            break
        with Image.open(io.BytesIO(data)) as img:
            if (
                img.format != "JPEG"
                or img.width not in (330, 500)
                or img.size != (fila["ancho"], fila["alto"])
            ):
                print("Dimensiones", nombre, img.size, fila["ancho"], fila["alto"])
                continue
            img.verify()
        f.write_bytes(data)
        print(nombre, len(data))


if __name__ == "__main__":
    bajar(json.loads(pathlib.Path(sys.argv[1]).read_bytes()), pathlib.Path(sys.argv[2]))

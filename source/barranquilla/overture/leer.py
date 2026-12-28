import io
import pathlib
import subprocess

import pyarrow.parquet as pq

from consultar import fuentes


class Remoto(io.RawIOBase):
    def __init__(self, dest, f):
        self.dest = dest
        self.urls = [f["assets"][c]["href"] for c in ["aws", "azure"]]
        self.largo = f["assets"]["aws"]["file:size"]
        self.pos = 0
        self.id = f["id"]

    def read(self, n=-1):
        a = self.pos
        if n is None or n < 0:
            n = self.largo - a
        n = min(n, self.largo - a)
        if not n:
            return b""
        if n > 80_000_000:
            raise ValueError("Lectura muy grande")
        b = a + n - 1
        ruta = self.dest / f"{self.id}_{a}_{b}.part"
        if not ruta.exists():
            for url in self.urls:
                if not (
                    url.startswith(
                        (
                            "https://overturemaps-us-west-2.s3.us-west-2.amazonaws.com/",
                            "https://overturemapswestus2.blob.core.windows.net/",
                        )
                    )
                ):
                    raise ValueError(url)
                r = subprocess.run(
                    [
                        "curl",
                        "--max-time",
                        "35",
                        "-fsS",
                        "--max-filesize",
                        str(n),
                        "-r",
                        f"{a}-{b}",
                        url,
                    ],
                    stdout=subprocess.PIPE,
                    check=False,
                )
                if r.returncode == 0 and len(r.stdout) == n:
                    break
            else:
                raise ValueError(f"Rango {a}-{b} falló")
            ruta.write_bytes(r.stdout)
        datos = ruta.read_bytes()
        if len(datos) != n:
            raise ValueError("Bytes incorrectos")
        self.pos += len(datos)
        return datos

    def readable(self):
        return True

    def seekable(self):
        return True

    def seek(self, n, whence=0):
        self.pos = [0, self.pos, self.largo][whence] + n
        return self.pos

    def tell(self):
        return self.pos


def partes(dest):
    for f in fuentes(dest):
        raw = Remoto(dest, f)
        pqf = pq.ParquetFile(raw, arrow_extensions_enabled=False)
        d = pqf.metadata
        cols = {d.schema.column(i).path: i for i in range(d.num_columns)}
        indices = []
        for i in range(d.num_row_groups):
            g = d.row_group(i)
            x1, y1 = [
                g.column(cols["bbox." + c + "min"]).statistics.min for c in ("x", "y")
            ]
            x2, y2 = [
                g.column(cols["bbox." + c + "max"]).statistics.max for c in ("x", "y")
            ]
            if x1 <= -74.755 and x2 >= -74.92 and y1 <= 11.11 and y2 >= 10.91:
                indices.append(i)
        print("Grupos", indices, flush=True)
        yield pqf, indices


if __name__ == "__main__":
    for p, i in partes(pathlib.Path(".")):
        print(p.schema_arrow, flush=True)

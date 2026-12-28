"""Obtiene solo los campos de geodesia usados en el control de elevación."""

import json
import subprocess
from pathlib import Path
from urllib.parse import urlencode

RED = "https://mapas2.igac.gov.co/server/rest/services/geodesia/redcontrolverticaldeprecision/MapServer/0/query"
PARAMS = dict(
    geometryType="esriGeometryEnvelope",
    geometry="-74.89,10.87,-74.73,11.08",
    inSR=4326,
    spatialRel="esriSpatialRelIntersects",
    returnGeometry="true",
    outFields="OBJECTID,Nomenclatura,Altura_m_s_n_m_m__2024_,Año_Cálculo,Orden_de_precisión,Tipo_Coordenada,Altura_Elipsoidal__m_",
    outSR=4326,
    geometryPrecision=8,
    f="json",
)
if __name__ == "__main__":
    raw = subprocess.check_output(
        [
            "curl",
            "--silent",
            "--show-error",
            "--fail",
            "--compressed",
            "--max-time",
            "45",
            RED + "?" + urlencode(PARAMS),
        ]
    )
    r = json.loads(raw)
    assert (
        r["spatialReference"]["wkid"] == 4326
        and r.get("features")
        and not r.get("exceededTransferLimit")
    )
    Path("redcontrolverticaldeprecision.json").write_bytes(raw)

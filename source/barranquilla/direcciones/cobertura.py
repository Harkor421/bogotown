"""Lee el informe --coordenadas y contrasta los centros de lote con el distrito 08001."""
import json, sys
from pathlib import Path
import numpy as np
import shapely as s

puntos = np.array([json.loads(linea) for linea in sys.stdin])
g = s.get_parts(s.from_geojson(Path(sys.argv[1]).read_bytes()))[0]
distrito = s.transform(g, lambda xy: (xy-[-74.8, 11])*[109288, -110615])
s.prepare(distrito)
dentro = s.contains_xy(distrito, puntos[:, 0], puntos[:, 1])
for nombre, filas in [('recorte', puntos), ('distrito', puntos[dentro])]:
    print(nombre, len(filas), 'frentes compatibles,', int(np.sum(filas[:,2])), 'placas,',
          int(np.sum(filas[:,3] == 2)), 'de dos pisos')

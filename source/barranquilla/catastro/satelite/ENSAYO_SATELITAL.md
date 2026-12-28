# Comparación de alturas en Barranquilla

Se evaluó el producto [Open Buildings 2.5D Temporal V1](https://sites.research.google/gr/open-buildings/temporal/) de Google Research, con imágenes de Sentinel‑2 en torno al 30 de junio de 2023. La consulta fue el 27 de diciembre de 2026. Los datos se ofrecen a elección bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) u [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Se usa ODbL para la comparación con © colaboradores de OpenStreetMap. Las referencias municipales son las capas [310](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) y [305](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305) de la Gerencia de Gestión Catastral de Barranquilla, CC BY-SA 4.0.

No se instaló ninguna altura del satélite. La [ficha técnica](https://developers.google.com/earth-engine/datasets/catalog/GOOGLE_Research_open-buildings-temporal_v1) describe una predicción estadística de altura sobre el suelo. La resolución efectiva es de unos 4 m. El error de 1,5 m comunicado por Google se evaluó en otras regiones. Las fechas, edificios estrechos, techos desplazados, edificios cercanos y remodelaciones importan en esta comparación.

## Muestra y criterios

Se consultó el [manifiesto UTM 18N de 2023](https://storage.googleapis.com/open-buildings-temporal-data/v1/manifests/8f_EPSG_32618_2023_06_30.json) y se leyeron por rangos las bandas de altura y presencia en el nivel de 2 m de siete GeoTIFF. Se conservó el primer valor válido de cada banda en zonas solapadas. El proceso excluyó un metro junto a cada borde y los píxeles con presencia inferior a 0,60. La presencia indica confianza relativa, no una probabilidad calibrada.

Se usó el valor central inferior de las muestras válidas de la huella. El filtro general exigió cinco o más muestras válidas, cobertura interior del 60 % como mínimo, presencia media de 0,68 o mayor, rango intercuartílico de hasta 2 m y un ancho de al menos 4 m. De las 110.070 huellas sin fuente llegaron a esa etapa 28.134. Para verificar el método, se aplicó también a otras huellas con pisos conocidos, sin reemplazar sus datos.

Se comparó contra la conversión de pisos a altura usada por el juego, 3,12 m por planta. Esta referencia aproximada mide la coherencia con el juego, no la altura física exacta. Las muestras no son aleatorias. En construcciones bajas de un piso la mediana del satélite resultó de 5,38 m y para dos pisos de 6,06 m. La cercanía entre ambos explica parte de los errores.

| Conjunto de control | Casos | Error absoluto medio genérico | Error absoluto medio satelital |
|---|---:|---:|---:|
| Cruces principales de Catastro | 6.789 | 1,97 m | 2,06 m |
| Viviendas estimadas por área de Catastro | 46.125 | 1,31 m | 1,86 m |

## Ensayo exploratorio de torres

Con un filtro alternativo de diez muestras válidas, cobertura interior del 50 %, mediana de al menos 14 m y rango intercuartílico máximo de 5 m, quedaron 641 candidatas entre las huellas sin fuente. En los controles de 117 cruces principales de Catastro, el error absoluto medio pasa de 14,80 a 5,76 m. En otros 162 controles con niveles OSM pasa de 25,58 a 9,47 m al comparar contra lo que propondría el algoritmo genérico sin esas etiquetas. Hay riesgo de sobreelevación. Trece de los 117 cruces son de solo uno o dos pisos según Catastro. El rendimiento en esta selección no justifica una asignación general ni permite concluir que una torre concreta tenga la altura estimada.

En una comprobación adicional, se leyó la [partición 00015 de Overture Buildings](https://stac.overturemaps.org/2026-12-16.0/buildings/building/00015/00015.json), edición 2026-12-16.0, ODbL 1.0. Seleccionando por la esquina suroeste de los rectángulos de cada edificio dentro del distrito se encontraron 782 registros con pisos y 15 con alturas. La única fuente de esas referencias era OpenStreetMap.

## Repetir el ensayo

Los scripts requieren el archivo `compilados.py` del directorio superior, Python 3, NumPy, Shapely, pyproj, tifffile, imagecodecs y curl. Se probaron pyproj 3.8.0, tifffile 2026.12.12 e imagecodecs 2026.11.11. Desde este directorio, con el mismo extracto completo y los datos compilados, ejecutar lo siguiente.

```sh
mkdir -p cache
cd cache
PYTHONPATH=../.. python3 ../muestreo.py ../../../../../dist/barranquilla/datos ../../final/distrito.geojson .
python3 ../evaluar.py ../../completo.ndjson
```

El lector usa una caché local con rangos parciales. No son GeoTIFF completos. La primera ejecución consulta el manifiesto y las cabeceras de Google, luego lee aproximadamente 120 MB de bloques comprimidos por rangos secuenciales. Se excluyen bloques de hasta 1.300 bytes, típicos de fondos constantes. Los ficheros intermedios no se distribuyen con el juego. La comparación satelital es independiente del cálculo de las primeras plantas de Catastro.

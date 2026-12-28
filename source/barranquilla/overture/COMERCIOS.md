# Comercios de Barranquilla

La capa incorpora 872 puntos comerciales de [Overture Places](https://docs.overturemaps.org/guides/places/), versión [2026-12-16.0](https://stac.overturemaps.org/2026-12-16.0/places/place/collection.json), consultada el 27 de diciembre de 2026. Se descarga una vez desde los datos públicos, sin clave. El juego puede leer la capa local sin acceder a Overture.

## Créditos para distribuir con los datos

Overture Maps Foundation, Meta, Microsoft, PinMeTo y OpenTravel Alliance, [CDLA Permissive 2.0](https://cdla.dev/permissive-2-0/). AllThePlaces, [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Son las fuentes que aparecen en los registros seleccionados. Se excluyen Foursquare y cualquier licencia ajena a esas dos. Véanse los [créditos publicados por Overture](https://docs.overturemaps.org/attribution/#places).

Incluir el texto íntegro `CDLA-Permissive-2.0.txt` junto con cada distribución de los puntos, conforme al apartado 2.1 del acuerdo. Esta carpeta contiene la [copia oficial](https://raw.githubusercontent.com/Community-Data-License-Agreements/Releases/main/CDLA-Permissive-2.0.txt). La licencia de datos no otorga autorización para presentar los comercios como socios ni aporta logotipos. La cartografía y los lugares usados para filtrar duplicados se acreditan por separado como © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL 1.0. El perímetro usado para recortar corresponde al distrito 08001 del [IGAC](https://mapas2.igac.gov.co/server/rest/services/TerrenosPreRec/FeatureServer/1).

## Formato y uso

`comercios.bin` contiene JSON UTF-8 comprimido con gzip. Cada elemento tiene siete campos.

| Posición | Contenido |
|---|---|
| 0 | Nombre comercial de Overture |
| 1, 2 | Coordenadas absolutas x, z en decímetros del juego |
| 3 | Identificador GERS de Overture como texto |
| 4 | Categoría traducida al español |
| 5 | Tramo numérico de la dirección comercial, a veces parcial |
| 6 | Confianza de Overture en la existencia del lugar, entre 0 y 1 |

Se conserva el punto original redondeado al decímetro, con x hacia el este y z hacia el sur desde 11° N y 74,8° O. Los marcadores son aproximados. La confianza no determina la exactitud espacial, la ubicación de la entrada, el negocio en una planta específica ni la apertura actual. Solo dos de las 872 fichas indican expresamente estado abierto y el resto carece de ese dato. Hay 477 con confianza de al menos 0,90. Pueden sobrevivir cierres, duplicados y errores del proveedor. Mostrar el punto o el resultado de búsqueda de forma independiente de la fachada y de la geometría del edificio.

## Controles de esta versión

1. Se leyeron cuatro grupos de filas del GeoParquet 00005, únicamente con columnas de identificación, ubicación, categoría, licencia, estado y confianza. Dentro del distrito y de los límites del juego quedaron 23.270 puntos.
2. Se descartaron 1.010 por otras licencias, 18.203 por confianza inferior a 0,80 o por estado incompatible y 2.283 fuera de las categorías comerciales elegidas. Otros 163 no pasaron los primeros controles de nombre o dirección.
3. El análisis de nombres normalizados y marcas eliminó 281 duplicados respecto de los lugares del mapa y otros 19 internos. Se compararon nombres o marcas iguales hasta 125 m, coincidencias parciales hasta 75 m y aproximadas hasta 50 m. Se priorizaron los datos ya presentes en el juego, luego las puntuaciones más altas de Overture.
4. La revisión de fichas retiró otros 110 casos ambiguos, por ejemplo nombres personales, categorías incoherentes o centros comerciales mal situados. Se restringieron las direcciones a la parte vial. Se excluyeron los datos de contacto, enlaces y perfiles. La lista de comprobación `revision.sha256` contiene huellas de las filas revisadas antes del control vial y evita incorporar automáticamente un nombre cambiado.
5. Se descartaron 175 sin dos referencias viales numéricas contrastables y 154 situados a más de 120 m de la vía principal o a más de 240 m de la transversal. Los dos límites son conservadores frente al tamaño de algunas manzanas comerciales. La comparación usa la parte numérica de las calles, que pueden compartir número con otras vías de distinto sufijo. Las medianas de las distancias a los ejes resultaron de 12,34 y 53,19 m. No se movió ningún punto a una calle o edificio.

## Reproducir

Se probó con Python 3, NumPy 2.5.5, Shapely 2.2.0, PyArrow 27.0.0 y curl. Colocar el `distrito.geojson` generado por el informe de barrios en un directorio temporal nuevo llamado `cache`. La ruta `datos` debe contener `base.bin` y `vias*.bin` de la misma compilación.

```sh
python3 comercios.py datos/base.bin cache salida
cp CDLA-Permissive-2.0.txt salida/
```

El generador deja los datos y `diagnostico_comercios.json` en la carpeta de salida. El diagnóstico incluye los recuentos, proveedores, categorías y sumas SHA-256. Reutilizar la caché de la misma edición permite repetir el proceso sin red. Los fragmentos de descarga contienen candidatos de fuera de la zona y solo sirven para el procesamiento local. Distribuir únicamente la selección final y sus avisos. Una nueva edición de Overture requiere otra revisión de las filas antes de publicarse.

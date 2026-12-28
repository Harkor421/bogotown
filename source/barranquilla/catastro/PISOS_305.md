# Pisos bajos inferidos mediante las unidades del primer nivel

El archivo `pisos_305.bin` añade estimaciones de uno o dos pisos para 20.261 huellas de Barranquilla sin dato anterior. Contiene 18.780 inferencias de un piso y 1.481 de dos. Se guarda como objeto JSON comprimido con gzip, con el identificador de vía de OpenStreetMap como clave y el número entero de pisos como valor. Se mantiene apartado de los datos directos y de las dos tablas anteriores, que conservan prioridad y no comparten identificadores con este lote. La estimación no depende de rasters satelitales.

## Origen y cruce

La consulta de la [capa 305 de unidades de construcción](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305), el 27 de diciembre de 2026 en Colombia, recuperó 385.789 unidades vigentes de tipo Piso con `planta_ubicacion=1`. Se solicitaron únicamente el identificador de objeto, el número de piso y la geometría. Se conservaron 349.958 geometrías válidas de al menos 8 m². Las unidades de plantas superiores y la [capa 310 de construcciones](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) proceden de las mismas instantáneas del resto del proyecto.

La comparación geográfica considera los contornos compilados cuyo centro se halla dentro del [límite distrital del IGAC](https://mapas2.igac.gov.co/server/rest/services/TerrenosPreRec/FeatureServer/1). Se incluyen para el cálculo inicial las huellas de control con información OSM, que luego se excluyen del binario. El procedimiento estima la extensión cubierta por cada planta y por cada número de pisos declarado, mediante la unión de intersecciones para evitar sumar dos veces un fragmento.

- Se admiten construcciones residenciales o genéricas sin nombre ni otro uso identificable, con 24 a 230 m², 3,2 a 12,5 m de ancho y hasta 28 m de largo. Se excluyen los centros situados en usos cartografiados incompatibles, como zonas comerciales e industriales.
- La construcción convencional en rasante con el número de pisos predominante debe cubrir al menos un 55 % de la huella. Las atribuciones de otra altura pueden sumar como máximo el 7,5 %. Solo se aceptan uno o dos pisos.
- La planta 1 debe cubrir al menos el 55 % de la huella. Si se estiman dos plantas, la segunda cubre al menos el 50 % y la mediana de ambas al menos el 55 %. Cualquier planta superior que cubra más del 7,5 % excluye la inferencia.
- Se comprueba que ninguna vía de la selección tenga etiqueta de altura o pisos en el extracto, nombre en la ficha del juego, ni entrada previa en `pisos.bin` o `pisos_bajos.bin`.

La cobertura mediana de 305 en primera planta fue del 74,56 % y la de 310 del 72,46 %. Entre las vías de la salida, 20.139 llevan la etiqueta genérica `building=yes`. No se conoce su uso exacto. Las dos capas del mismo Catastro pueden compartir desactualizaciones o diferencias de escala. No se aplicó el método a torres, donde el contraste presentó diferencias grandes.

## Control y límites

En 36 huellas evaluables con niveles explícitos de OpenStreetMap reservadas para control, 33 coincidieron y tres difirieron en un piso. Es una muestra pequeña y no aleatoria. Se compararon varias configuraciones del filtro con la misma muestra, por lo que estos resultados no estiman la precisión para todo el distrito. Las cifras expresan niveles probables, no una altura medida ni la identificación de locales o accesos. El informe de cobertura separa este lote en la columna `pisos_inferidos_por_primera_planta_305`.

## Reproducción

Usar los scripts en la misma carpeta que `descargar_catastro.py`, `vincular_pisos.py`, `contrastar_plantas.py` y `complemento.py` con Python 3, Shapely 2.2 y NumPy 2.5. Reutilizar las instantáneas de construcciones y niveles superiores descritas en CATASTRO.md, el archivo `rasante.json` del complemento, `final/distrito.geojson` y el mismo extracto del juego. La primera orden de Python descarga las primeras plantas en páginas secuenciales de hasta 2.000 unidades. Si ya se dispone de esa instantánea, se puede omitir. Las carpetas de análisis son de trabajo local.

```sh
mapa=../../../dist/barranquilla/datos
python3 plantas1.py primeras
python3 cruzar.py "$mapa" final/distrito.geojson datos unidades primeras analisis_305
python3 pisos_305.py completo.ndjson "$mapa" analisis_305 final
cp final/pisos_305.bin "$mapa/"
python3 informe_barrios.py "$mapa" final
```

El generador comprueba el recuento, las huellas de las instantáneas y la lectura del archivo resultante. Los detalles quedan en `diagnostico_pisos_305.json`. Los servicios públicos pueden cambiar con el tiempo. Si se actualiza una fuente se deben regenerar todas las intersecciones asociadas.

## Créditos

Gerencia de Gestión Catastral de Barranquilla. Adaptación por selección, reproyección, intersección, agrupación por nivel y compresión bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), según la [Resolución GGCD-004-2025, artículo 9](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/03/gaceta-1150.pdf#page=9). Las huellas y referencias de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) están sujetas a [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). La selección territorial usa el límite del IGAC para el distrito 08001.

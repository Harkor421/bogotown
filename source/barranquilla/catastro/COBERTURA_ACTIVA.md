# Volúmenes activos en Barranquilla

En la extracción del 27 de diciembre de 2026, 250.011 de los 372.741 volúmenes de manzana activos tenían su centro en el distrito. De los 250.011, había 168.670 con una referencia de pisos o metros y 81.341 sin ella. La referencia puede ser una estimación. Entre las filas sin referencia, 81.328 reciben una altura por tipo y tamaño y 13 un diseño aproximado.

Un volumen es una fila de edificios.csv. Un cuerpo continuo puede agrupar viviendas y una torre puede tener varias partes. Algunos hitos se dibujan fuera de la lista de manzanas. No se puede deducir de estas cifras la cantidad de edificios reales, hogares, predios o fachadas verificadas.

## Cómo repetir el cálculo

Desde la raíz del juego, con Node 20 o posterior, Python 3.10 o posterior, NumPy y Shapely 2, ejecutar lo siguiente. Si ya existen los dos GeoJSON de la edición analizada, se puede omitir la segunda orden.

```sh
node source/barranquilla/inventario.mjs inventario
python3 source/barranquilla/catastro/informe_barrios.py dist/barranquilla/datos cobertura
python3 source/barranquilla/catastro/informe_activo.py inventario/edificios.csv cobertura cobertura
```

La segunda orden consulta IGAC y POT cuando falta la caché local, y produce un recuento histórico a partir de las capas compiladas. La tercera lee edificios.csv y las dos capas almacenadas. Solo escribe barrios_activos.csv y cobertura_activa.json, sin copiar los polígonos ni las filas del inventario. Los resúmenes históricos barrios.csv y cobertura.json conservan su denominador. El juego sustituye y omite algunos volúmenes al construir sus manzanas activas e incluye piezas adicionales. Las diferencias entre ambos recuentos no miden crecimiento urbano.

## Criterio espacial

Se parte de los centros del modelo exportados al decímetro, sin usar el barrio orientativo. La longitud es −74,8 + x / 109288 y la latitud 11 − z / 110615. Se aplica Shapely intersects_xy con el límite del [IGAC, municipio 08001](https://mapas2.igac.gov.co/server/rest/services/TerrenosPreRec/FeatureServer/1) y los 189 polígonos de [Barrios de Barranquilla según POT, Alcaldía de Barranquilla](https://www.datos.gov.co/Vivienda-Ciudad-y-Territorio/Barrios-de-Barranquilla-seg-n-POT/qui6-qeux). El borde cuenta como intersección. El redondeo y el uso de centros pueden afectar casos limítrofes. Las dos capas territoriales se consultaron el 27 de diciembre de 2026. La edición de los datos del POT corresponde al 30 de diciembre de 2021. El JSON documenta las consultas y los SHA-256 de los tres archivos para verificar la edición si cambian los servicios.

Cada fila de barrios_activos.csv representa un polígono del POT. La columna fila_pot cuenta desde 1 según el orden en el GeoJSON. Solo se cuentan los centros interiores al distrito que coinciden con un único polígono. Las asignaciones múltiples y las ausencias figuran aparte en cobertura_activa.json. Hubo 243.012 asignaciones únicas, 6.999 centros sin polígono y cero coincidencias múltiples dentro del distrito. De los 189 polígonos, 188 tienen al menos un centro y 180 de estos tienen nombre. En los ocho sin nombre se contaron 1.305 volúmenes. Los 1.458 centros fuera del distrito que también coinciden con el POT quedan excluidos. El control independiente mediante covers y STRtree con covered_by coincidió en los totales distritales y en los 189 recuentos por polígono, con y sin referencia.

## Interpretación de las columnas

- con_pisos_referencia cuenta filas con un entero positivo en «pisos de referencia». solo_metros_osm añade exclusivamente filas sin pisos en las que la base es «OSM · metros». La suma es con_pisos_o_metros. La columna sin_pisos_ni_metros representa el resto. En el distrito los 14 casos clasificados como «OSM · metros» ya tenían un valor de pisos y se cuentan una sola vez.
- Las columnas desde osm_metros hasta tipo_y_tamano forman otro desglose del total. Son mutuamente excluyentes y reproducen «base de la altura» de inventario.mjs. El diccionario exacto figura en cobertura_activa.json. La columna «altura del modelo m» no acredita una medición. El juego puede ajustar el diseño de una pieza aunque haya una referencia de pisos.
- Las inferencias municipales incluyen cruces de [unidades de construcción 305](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305) y [construcciones 310](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) con datos de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright). Las etiquetas reflejan la base elegida por el inventario, no una certificación de altura ni una autorización para redistribuir el material de referencia.

# Cómo se ubicaron puertas y establecimientos

El juego y el visor de fotos admiten la misma consulta. Escribe **Cra. 53 #48-154** en el buscador. Elige la dirección y pulsa **Recorrer**. También puedes abrir `?idioma=es&direccion=KR+53+48-154&vista=calle`, buscar **Drogas Azteca** o abrir la fila 10 del censo con `?idioma=es&censo=10&vista=calle`. Para el modelo de Biosanar usa `?idioma=es&lugar=biosanar&vista=calle&ref=189328412`.

## Del punto cartográfico a la calle

1. La [capa 105 de la Gerencia de Gestión Catastral de Barranquilla](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105) aportó 492.320 registros estructurados activos. Se descargaron solamente la geometría, el identificador y los campos necesarios de nomenclatura. La [ficha de extracción](fuente105.json) conserva consulta, fecha en UTC y suma de comprobación.
2. Se descartaron 4.124 filas incompletas. De las 212.445 direcciones diferentes, se agruparon 42.909 con varios registros y una diagonal de grupo de hasta tres metros. Se descartaron 16.272 claves con mayor dispersión y 1.321 puntos fuera del distrito. La normalización conserva letras y sectores. Los nombres y números de las vías pueden tener variantes ausentes del índice.
3. Para cada una de las 194.852 candidatas interiores se buscó un tramo con la misma vía en la red compilada de OpenStreetMap. La carrera 54 tiene también el nombre Avenida 11 de Noviembre. Se admitieron 164.753 puntos a 38 m o menos del eje de su vía, de los cuales 156.995 distan 15 m o menos. Corresponden a 956 ejes con numeración e incluyen 11.752 claves con SUR. Se guardaron las coordenadas en decímetros en `numeracion.bin`. [Informe de conteos](informe105.json).
4. El juego proyecta cada llegada sobre la vía del nombre indicado. La cámara mira hacia la placa. Un punto de Catastro puede representar una entrada común, la ubicación administrativa del predio o una puerta situada a un lado de la placa. La ubicación de una puerta real exige contrastar la imagen del inmueble.

## Correspondencia con las huellas

Se encontraron 69.542 puntos con un borde de fachada compatible a un máximo de 2,7 m, con longitud útil y orientación adecuada hacia la vía. Se verifica que el segmento a la calle quede libre de construcciones y se descartan alternativas con una diferencia de distancia inferior a 1,1 m. Para utilizar un frente se exige un solo lado compatible en el edificio y una distancia mínima entre placa y borde de hasta 1,8 m. Tienen prioridad los modelos especiales y los comercios cuya entrada ya se estudió.

La tabla [frentes.csv.gz](frentes.csv.gz) documenta los **45.353** contornos seleccionados, el índice del borde y la distancia a la fachada. En 4.525 cambia el lado elegido. De 41.420 frentes con una sola placa compatible, 37.262 reúnen también las condiciones para dibujar el número en una [fachada de vivienda](../CASAS.md). Las cifras corresponden al recorte del juego. En el distrito hay 37.255 casas con número según el centro de la huella. El pequeño desfase en el límite proviene de usar la posición del punto para filtrar las direcciones y el centro de la edificación para contar los volúmenes. La elección de la cara, la posición longitudinal de la puerta y los accesos al andén son inferencias geométricas.

## Establecimientos del censo distrital

El [censo de establecimientos del 30 de septiembre de 2025](https://barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/10/censo-de-establecimientos-barranquilla-corte-30-sept-2025.pdf) incluye droguerías, distribuidores y otros establecimientos. Se usaron datos de identificación comercial y ubicación. Las 1.502 filas se pueden cotejar por número de registro en el documento original. Se interpretaron 1.428 direcciones y 728 coincidieron con el índice vial. Se omitieron 133 sin confirmación del barrio en el POT dentro de un margen de 45 m y 52 posibles duplicados de OSM u Overture dentro de 40 m.

El [inventario](establecimientos.csv) contiene 543 asociaciones en 107 denominaciones de barrio del censo. La última columna abre la página original. Hay 499 puntos de mapa, 43 rótulos tipográficos aproximados sobre fachadas genéricas y un modelo individual, [Biosanar Uno](../FRENTES_CENTRO.md). El modelo de Biosanar ya figura en las visitas y se excluye de los 542 puntos de `censo.bin`. La búsqueda se refiere a una fecha histórica. Ninguna coincidencia acredita por sí sola que el comercio siga en actividad.

Para asignar un rótulo se exigieron un minorista identificable, una sola dirección compatible, una sola inscripción en esa dirección, correspondencia con el barrio, distancia al muro de hasta 1,2 m y ausencia de un negocio previo en 9 m. Se excluyeron interiores, oficinas, locales numerados y casos dudosos. La fila 268 comparte una zona próxima a dos casas, la 661 tiene otra placa dentro del contorno y las 623 y 626 tienen sufijos de unidad. Los cuatro establecimientos se conservan como puntos. Los colores de los 43 avisos son ilustrativos. [Resumen del cruce](resumen.json).

## Reproducción

Desde la raíz del proyecto, con Python 3.10 o posterior, NumPy, Shapely 2, Poppler y Node. En `carpeta_IGAC_POT` se necesitan `distrito.geojson` y `barrios.geojson` del [informe por barrios](../catastro/informe_barrios.py). Descarga el PDF del censo como `establecimientos.pdf`. La capa en línea se actualiza con el tiempo. Conserva los binarios anteriores si necesitas replicar exactamente el corte.

```sh
python3 source/barranquilla/catastro/direcciones.py direcciones
node source/barranquilla/red_calles.mjs > vias.ndjson
python3 source/barranquilla/direcciones/calles105.py direcciones carpeta_IGAC_POT trabajo vias.ndjson dist/barranquilla/datos
node source/barranquilla/direcciones/manzanas.mjs > trabajo/manzanas.ndjson
python3 source/barranquilla/direcciones/frentes.py trabajo vias.ndjson
python3 source/barranquilla/direcciones/censo.py establecimientos.pdf farmacias.json
python3 source/barranquilla/direcciones/comercios.py farmacias.json trabajo carpeta_IGAC_POT dist/barranquilla/datos source/barranquilla/direcciones
node source/barranquilla/direcciones/prueba.mjs
node source/barranquilla/direcciones/prueba.mjs --coordenadas | python3 source/barranquilla/direcciones/cobertura.py carpeta_IGAC_POT/distrito.geojson
```

Los nombres de calle y huellas de [OpenStreetMap](https://www.openstreetmap.org/copyright) conservan ODbL. La numeración distrital y las adaptaciones de los datos catastrales conservan [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Véanse los [créditos del proyecto](../../../CREDITS.md).

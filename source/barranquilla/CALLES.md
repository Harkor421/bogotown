# Barranquilla a nivel de calle

Desde el mapa del juego pulsa **Recorrer** o usa **Y** a pie. Las flechas verticales y W/S avanzan o retroceden 12 m por la vía. Las laterales y A/D giran la mirada 90°. Al llegar a una intersección se prioriza seguir recto por la misma calle. Algunas vías terminan en cruces sin conexión. Un edificio que bloquee el siguiente paso impide el avance. En el ecoparque de Mallorquín se puede seguir la pasarela peatonal.

En **Fotos** se indica la cantidad de imágenes del álbum a 200 m. Se muestran hasta ocho miniaturas próximas, los enlaces de las demás y, por separado, otras fichas sin miniatura. Las flechas de **Ruta de fotos** cambian la toma y mueven al jugador por los puntos de captura sobre la vía próxima. La orientación 3D sigue la trayectoria aproximada y puede diferir de la lente. Si una referencia elegida para un edificio queda más lejos de 200 m, se señala aparte con su distancia.

Las fotos con una visita identificada tienen la opción **Ver fachada** en el juego. Mueve la cámara desde la posición de la toma hasta una ubicación con vista del frente y conserva la referencia. En los dos buscadores puedes introducir una [dirección completa o un establecimiento del censo](direcciones/NUMERACION.md).

En **Quilla-Vice-Calles.html** se puede buscar un barrio, vía, dirección, lugar o letrero, elegir una foto en el mapa y abrir el juego en ese sitio. **Recorrido fotográfico** y **Reproducir** muestran las tomas de 2018 por orden de captura. **Guardar foto** extrae el JPEG reducido. Cada miniatura tiene enlace a su ficha y licencia. Para abrir la ciudad en 3D sin servidor, descomprime el paquete completo y conserva los HTML juntos.

## Alcance comprobado

- Se muestrearon las vías de clases 1 a 4, 100.054 de los 123.191 segmentos del recorte metropolitano. Se recortaron contra el distrito 08001 del IGAC. Dentro del distrito hay 58.167 segmentos con longitud útil, 2.132,61 km y 1.224 nombres distintos. Las dos calzadas de una avenida pueden contar por separado.
- Se dividió cada tramo en partes de hasta 20 m y se tomó su centro. Los 137.824 puntos de recorrido tienen enlace propio en `calles.csv` y cubren 180 nombres del POT. Hay 28.769 puntos sin nombre de vía.
- De los 137.824 puntos, **1.660 tienen al menos una foto a 50 m o menos**. Otros 136.164 quedan sin foto en ese radio. Con un radio de 200 m hay 9.792 puntos con foto. Se mide distancia en planta. La proximidad no confirma qué fachada se ve. El [resumen del cálculo](calle/cobertura_calles.json) se refiere a este álbum.
- El álbum reúne **358 JPEG**. En 308 registros se usa la ubicación de la cámara y en 50 la del lugar fotografiado o de referencia. Las fotos se reparten por 20 barrios con nombre y hay cuatro registros sin sector identificado. La fecha de carga se marca si falta la de captura.
- La [primera selección de Commons](calle/FOTOS.md) aporta 104 imágenes. Incluye 14 de las 500 tomas de [kaartcam](https://commons.wikimedia.org/wiki/Category:Photographs_of_Barranquilla_from_Mapillary_%282vQE1ErrjWBSrl9fg-QHqw%29), con origen en Mapillary. La [segunda selección](calle/CALLE.md) suma otras 254 de esa secuencia. Son 268 vistas de un trayecto de unos 2,73 km del 5 de febrero de 2018, principalmente en Barrio Abajo. Las 232 restantes tienen enlace de consulta. La selección excluyó tomas similares, obstruidas o inadecuadas para ilustrar la vía.
- Las [31 observaciones](calle/ROTULOS.md) describen lo visible en la fecha de la foto. No prueban el comercio actual, la parcela ni el número de la puerta. Las observaciones se pueden buscar en el mapa. Algunos rótulos se representan en [fachadas de época](FRENTES_CENTRO.md) tras comprobar el tramo, la secuencia y el contorno.
- Las [otras referencias](calle/REFERENCIAS_CALLES.md) incluyen 17 páginas de publicaciones municipales, 9 identificadores de Mapillary y 3.972 búsquedas por pareja de vía y barrio. No se cuentan como fotos del álbum.
- Los enlaces a [Google Street View](https://developers.google.com/maps/documentation/urls/get-started) y a Mapillary consultan visores externos bajo demanda. La disponibilidad depende del sitio. No se guardaron panoramas de Google ni se utilizaron como datos para la geometría. Véanse las [condiciones de imágenes de Street View](https://developers.google.com/maps/documentation/streetview/policies).

## Reproducción

Ejemplos de navegación del juego con `?idioma=es&calle=0_59` para la carrera 52, `?idioma=es&foto=189328035` para la ruta fotográfica y `?idioma=es&lugar=san-nicolas&vista=calle&ref=20387075` para comparar la iglesia con su foto. En el visor se puede añadir `#189328035` para abrir directamente la toma.

Para extraer las fotos locales y los créditos en una carpeta de trabajo, desde la raíz del proyecto ejecuta lo siguiente.

```sh
python3 source/barranquilla/calle/exportar.py dist/barranquilla/datos Fotos
```

Para regenerar el atlas usa Node, Python, NumPy y Shapely 2. Las capas `distrito.geojson` y `barrios.geojson` siguen las [consultas del informe de Catastro](catastro/cobertura.json). La primera orden comprueba los enlaces del grafo y los pasos hacia delante y atrás en todos los segmentos elegibles.

```sh
node source/barranquilla/red_calles.mjs > vias.ndjson
python3 source/barranquilla/album.py lote_base lote_trayecto dist/barranquilla/datos inventario
python3 source/barranquilla/calles.py vias.ndjson carpeta_IGAC_POT inventario inventario/fotos.json
python3 source/barranquilla/calle/atlas.py vias.ndjson inventario/calles.csv dist/barranquilla/datos Quilla-Vice-Calles.html
```

El directorio `lote_base` contiene los JSON de `calle/final` y `lote_trayecto/fotos.json` es una copia de `calle/trayecto.json`. Usa la carpeta de JPEG extraídos como subcarpeta `album` de cada lote. Los originales se identifican por número de página. El empaquetador conserva los créditos, comprueba los identificadores y divide las imágenes en bloques de 20 para cargarlas bajo demanda.

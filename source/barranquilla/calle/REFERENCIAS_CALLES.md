# Referencias de calle de Barranquilla

Consulta del 27 de diciembre de 2026, hora de Colombia. Este índice separa las fotografías revisadas, las referencias a imágenes de terceros y los enlaces destinados a explorar una zona. Los CSV se pueden abrir en una hoja de cálculo. Las coordenadas de este inventario indican el lugar de interés. No se han determinado las posiciones de las cámaras.

## Resultados

| Archivo | Registros | Alcance |
| --- | ---: | --- |
| guia_municipal.csv | 17 | Páginas revisadas visualmente de dos publicaciones municipales, correspondientes a 16 lugares. La Catedral figura dos veces. Algunas fotos son detalles y otras vistas elevadas. |
| mapillary_osm.csv | 9 | Identificadores distintos de Mapillary citados en 13 relaciones de señales viales de OpenStreetMap. No se ha confirmado el estado de cada enlace ni el contenido actual de las fotos. |
| consulta_por_barrio.csv | 181 | Un enlace de búsqueda por zona con nombre del POT. Hay 180 con una vía de partida en el mapa. Juan Mina tiene la referencia fuera del perímetro jugable. |
| consulta_por_via.csv | 3.972 | Un punto de partida por pareja de barrio y nombre de vía. Una misma calle puede figurar en varios barrios. |
| cuadros_kartaview.json | 20 | Consultas válidas al catálogo de KartaView, todas con cero resultados y sin páginas adicionales. El listado kartaview.json está vacío. |
| panora.json | 0 fotos | Respuesta del catálogo federado Panoramax para una envolvente que cubre el juego. |

Los dos CSV de consulta son un índice geográfico para orientar búsquedas manuales. La cantidad de enlaces no mide cuántas imágenes ofrece Mapillary. No se han abierto de forma automatizada miles de páginas ni se han descargado imágenes de calle de esos visores. Los datos cartográficos contienen partes de municipios vecinos, entre ellos Soledad. Para evaluar cobertura del Distrito debe aplicarse su límite administrativo.

## Coordenadas y calibración

Las posiciones geográficas están en longitud y latitud WGS84. Se usa la transformación local del juego, con origen en −74,8° y 11°, X positiva hacia el oriente y Z positiva hacia el sur. En metros, `x = (lon + 74.8) × 109288` y `z = (11 − lat) × 110615`. Los límites son −9.650 ≤ x ≤ 7.800 y −8.620 ≤ z ≤ 14.000. El redondeo a décimas o centésimas representa la resolución numérica, no la exactitud de una medición.

- **Publicaciones municipales.** Se cotejaron las vistas de fachada con nombres y direcciones. El punto es el centroide del objeto de referencia o el nodo indicado en OSM. La Casa del Carnaval comparte referencia con el museo adyacente. La María Mulata usa el parque. La Catedral señala el centroide OSM, que difiere ligeramente del anclaje de la maqueta catastral. El enlace abre la página del PDF y la columna de referencia identifica la vista.
- **Señales.** Se agruparon los identificadores repetidos de las relaciones de tipo destination_sign. Seis tienen nodo de señal y una séptima referencia usa el nodo común de dos tramos. Para otras dos se tomó el vértice del tramo de llegada más próximo al tramo de salida. Los tramos se separan 39,9 y 210,8 m respectivamente. Es una medida de separación entre los segmentos disponibles, ajena a la distancia de la cámara. Las dos filas deben utilizarse solo para buscar en la zona.
- **Barrios.** Se cruzaron los puntos medios de cada segmento de vía con la [capa de barrios POT de Barranquilla, qui6-qeux](https://www.datos.gov.co/resource/qui6-qeux.geojson). El archivo tiene 189 elementos, de los cuales ocho carecen de nombre. Se eligieron segmentos de clases 2 a 4 del juego con nombre, dentro de un único polígono, excluyendo Transmetro. Para cada par barrio/vía se eligió el segmento cuyo punto medio queda más cerca de la media de los puntos. Para cada barrio se eligió la vía más próxima a un punto interior del polígono. El visor se centra en esa ubicación. Conviene probar la capa [All Captures](https://help.mapillary.com/hc/en-us/articles/29801802524316-Understanding-map-styles) para consultar recorridos antiguos.

Antes de editar la forma de un edificio conviene identificar en la foto la puerta, la medianera, la esquina y al menos dos elementos próximos. Una señal de tránsito, la fecha de un PDF o el centro de un inmueble no bastan para deducir desde dónde se tomó una fotografía o a qué local pertenece. En las fachadas donde existan varios locales debe confirmarse la dirección y la continuidad de cada frente.

## Procedencia, licencias y límites de acceso

**Imágenes de la Alcaldía.** Las fuentes son las [fichas de inventario de bienes culturales inmuebles](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/08/2-fichas-de-inventario-de-bienes-culturales-inmuebles-consolidadas.pdf), páginas 3, 9 y 12, y la [guía turística Sitios de interés](https://www.barranquilla.gov.co/wp-content/uploads/2025/02/sitios-de-interes.pdf), páginas 2, 3, 5, 6, 9–12, 14, 16 y 17. Los años indican publicación. Las referencias se limitan al enlace y la descripción de lo observado, ya que no se comprobó una licencia abierta de reproducción de las fotos. La licencia de los datos de Catastro no se extrapola a esas publicaciones.

**OpenStreetMap.** Datos de calles, señales y puntos de interés © colaboradores de [OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright). Las tablas derivadas de los datos OSM se ofrecen bajo [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). La [consulta pública de Overpass](https://overpass-api.de/api/interpreter) del 28 de diciembre de 2026 a las 00:45 UTC figura completa en referencias.py. Los nombres de vías se obtuvieron del mapa compilado con datos OSM. La selección, los cruces de datos y la transformación de coordenadas son propios. Los nombres y contornos de barrios oficiales corresponden al POT, publicados por la Alcaldía de Barranquilla en Datos Abiertos Colombia. Las licencias de los datos geográficos no conceden por sí solas permiso para redistribuir fotografías enlazadas.

**Mapillary.** El [informe de Kaart](https://wiki.openstreetmap.org/wiki/Colombia/Project-Kaart_groundwork#Barranquilla_(September_2021)) documenta trabajo en Barranquilla en febrero de 2018 y septiembre de 2021 y enlaza una [referencia de la campaña](https://www.mapillary.com/app/?pKey=601120917978694). Se dejó fuera de la tabla geolocalizada porque el centro de la vista del informe no garantiza la posición de captura. Los enlaces de la tabla siguen la [convención oficial de identificadores pKey](https://help.mapillary.com/hc/en-us/articles/115001754885-The-Mapillary-Dictionary). El acceso a metadatos por la [API de Mapillary](https://help.mapillary.com/hc/en-us/articles/360010234680-Accessing-imagery-and-data-through-the-Mapillary-API) requiere acceso autorizado. En la comprobación local previa, la petición sin credenciales devolvió el error OAuth 190. No se usaron credenciales de terceros. Antes de cualquier reutilización, hay que comprobar autor y perfil, enlace a la imagen, licencia CC BY-SA aplicable y modificaciones, de acuerdo con la [guía de atribución](https://help.mapillary.com/hc/en-us/articles/115001770409-CC-BY-SA-license-for-open-data) y las [condiciones de la plataforma para los datos](https://help.mapillary.com/hc/en-us/articles/4407521157138-Downloading-map-data-via-the-Mapillary-web-app). El autor de una señal cartografiada no permite identificar al fotógrafo.

**KartaView.** La [API de fotos](https://kartaview.org/doc/photos) aceptó la consulta por esquinas noroeste y sureste. Se usaron cuatro columnas y cinco filas para respetar el tamaño admitido. Se verificó en cada respuesta el código 600, el número de registros y el indicador de otra página. Una consulta de control en Nueva York sí devolvió tres registros. La [FAQ oficial](https://kartaview.org/doc/faq) explica el acceso público y sus límites. El script hace una primera página por cuadro con pausa, guarda caché y no intenta completar nuevas páginas automáticamente. Según las [condiciones de uso, apartado 4](https://kartaview.org/terms), la atribución de las fotografías debe incluir a Grab y los colaboradores de KartaView y conservar [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es).

**Panoramax.** La [consulta STAC del perímetro](https://api.panoramax.xyz/api/search?bbox=-74.889,10.872,-74.728,11.079&limit=5) devolvió HTTP 200 sin elementos ni enlaces adicionales. Esto concuerda con una búsqueda previa más amplia. El [catálogo federado](https://docs.panoramax.fr/federated-catalog/) recoge metadatos de las instancias participantes. Las búsquedas no incluyen servidores independientes sin federar. Si se incorporan fotos nuevas, debe leerse la licencia enlazada por la instancia y conservar la atribución concreta de cada registro.

**Otras comprobaciones.** El [catálogo de Catastro](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer) ofrece direcciones, construcciones y terrenos. Las capas [PEMP Prado](https://services3.arcgis.com/oGYAc07w6wsvgUYr/arcgis/rest/services/PEMP_Prado/FeatureServer/0) y [BIC Barrio Abajo](https://services3.arcgis.com/oGYAc07w6wsvgUYr/arcgis/rest/services/BIC_BarrioAbajo/FeatureServer/0) indicaron que no admitían adjuntos y no tenían campo fotográfico. No se confirmó un catálogo de calle general en las capas consultadas. En el muestreo manual de Flickr a través de [Openverse](https://api.openverse.org/v1/#tag/auth) se encontraron algunas fotos con etiquetas de ciudad o barrio, sin una posición de cámara suficientemente verificable. No se incorporaron esas fotos al listado.

## Reproducción

Los dos primeros programas solo requieren Python 3. El tercero requiere además Shapely 2 y NumPy. Para repetir el trabajo, desde la carpeta de estos archivos:

```sh
python3 referencias.py /ruta/al/completo.ndjson
python3 buscar_kartaview.py
python3 revisar_barrios.py /ruta/a/barrios.geojson /ruta/al/juego/dist/barranquilla/datos
```

El primer script reutiliza enlaces_osm.json o ejecuta una consulta de etiquetas si falta el archivo. La opción `--actualizar` repite esa consulta. El segundo conserva la primera página de cada área en la subcarpeta kv. Los resultados de esta edición se conservan en cuadros_kartaview.json y kartaview.json. El tercero genera enlaces a partir de los datos locales y no abre el visor. La consulta de Panoramax es independiente y está enlazada en esta ficha.

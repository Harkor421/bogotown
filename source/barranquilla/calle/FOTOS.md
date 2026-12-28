# Exteriores de Barranquilla en Wikimedia Commons

La selección inicial reúne **104 fotos de 79 lugares o tramos rotulados**. Hay fotos de calles, fachadas, comercios, parques y plazas. El álbum ocupa 7.124.833 bytes en JPEG. Se incluye otra tabla con coordenadas de 486 fotogramas de un trayecto, reservada para revisión o enlace externo. Las cifras corresponden a la selección del 27 de diciembre de 2026, antes de combinar el álbum con otros lotes.

## Alcance de la búsqueda

Se recorrió el perímetro completo del distrito 08001 según la [capa municipal del IGAC](https://mapas2.igac.gov.co/server/rest/services/TerrenosPreRec/FeatureServer/1). La [búsqueda geográfica de Commons](https://www.mediawiki.org/wiki/API:Geosearch) usó 20 áreas circulares que cubren el rectángulo del distrito y subdividió las regiones que devolvieron 500 resultados. Se conservaron archivos de espacio 6 con coordenada principal dentro del polígono. Hubo 770 fichas geolocalizadas de cualquier tema. Otras consultas buscaron miembros directos de ocho categorías, entre ellas [calles](https://commons.wikimedia.org/wiki/Category:Streets_in_Barranquilla), [edificios](https://commons.wikimedia.org/wiki/Category:Buildings_in_Barranquilla), [parques](https://commons.wikimedia.org/wiki/Category:Parks_in_Barranquilla), [centro histórico](https://commons.wikimedia.org/wiki/Category:Centro_Hist%C3%B3rico_de_Barranquilla) y [centros comerciales](https://commons.wikimedia.org/wiki/Category:Shopping_malls_in_Barranquilla). Esas consultas devolvieron 432 identificadores distintos. La unión por identificador de página tenía 1.180 referencias.

Se priorizaron títulos que describen el espacio público o un exterior reconocible y fichas con atribución y licencia claras. Se revisaron las miniaturas seleccionadas para descartar retratos, interiores, ilustraciones, vistas confusas o de ubicación insuficiente. Puede haber transeúntes y vehículos incidentales. Los resultados dependen de los archivos y etiquetas publicados y se concentran en ciertas zonas. La búsqueda distrital no implica que cada calle tenga fotos.

## Ubicación y fecha

- Las 54 entradas con `ubicacion = cámara` conservan la posición principal que publicó Commons. Una cámara puede mirar a un lugar de otro barrio.
- Las otras 50 tienen `ubicacion = lugar`. Se indica el sitio fotografiado o una intersección próxima. Un rótulo común puede reunir varias fotos en puntos distintos. `final/procedencia_fotos.json` identifica las referencias utilizadas por cada página. Se tomaron puntos del índice del juego, cruces de vías de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright) y referencias del modelo local. En Mallorquín las tres imágenes de senderos se agrupan en la entrada del ecoparque.
- Doce fichas de asuntos diferentes compartían la misma coordenada cerca de la Intendencia Fluvial. Las siete seleccionadas de ese grupo se marcan como lugar. Se mantiene el punto próximo a la Intendencia para la propia Intendencia y se corrigen las otras seis. La dirección del Castillo de La Alboraya se contrastó con [una investigación de la Universidad del Norte, pág. 23](https://manglar.uninorte.edu.co/bitstream/handle/10584/12915/1001817917.pdf?isAllowed=y&sequence=1#page=23).
- `lat` y `lon` son grados WGS84. Las coordenadas del juego son metros, redondeados a una décima. Se usa `x = (lon + 74.8) × 109288` y `z = (11 − lat) × 110615`. El [POT de la Alcaldía](https://www.datos.gov.co/Vivienda-Ciudad-y-Territorio/Barrios-de-Barranquilla-seg-n-POT/qui6-qeux) aporta 20 nombres de barrio para 100 puntos. Cuatro se dejan sin barrio por faltar una coincidencia única con nombre.
- Las fechas declaradas abarcan 2003–2026. Algunas proceden de EXIF y pueden ser aproximadas. Para la página 49418789 solo consta la fecha de carga, señalada con `fechaCarga`. Una fotografía antigua puede documentar una obra, una fachada previa o un negocio cerrado.

## Recorrido urbano

Se cotejaron la [categoría de fotografías de kaartcam](https://commons.wikimedia.org/wiki/Category:Photographs_of_Barranquilla_from_Mapillary_%282vQE1ErrjWBSrl9fg-QHqw%29) y la búsqueda geográfica. Coinciden las 500 páginas y posiciones de cámara del 5 de febrero de 2018. Los nombres de archivo indican horas de 12:21:24 a 12:31:52. El recorrido suma unos 2,73 km al unir las posiciones sucesivas en línea recta. La separación mediana es 5,4 m. Según el POT hay 456 puntos en Barrio Abajo, 31 en El Rosario, 12 en Montecristo y uno en Centro.

El álbum inicial incluye 14 vistas escogidas del trayecto. `secuencias_pendientes.json` contiene las otras 486 en orden de captura con solo `id, lat, lon, x, z`. Para abrir la ficha externa basta añadir el ID numérico a `https://commons.wikimedia.org/wiki/Special:Redirect/page/`. Si se incorporan más miniaturas con atribución, se debe quitar de pendientes cada ID ya incorporado y mantener los créditos específicos de cada imagen. El total de imágenes de esa serie y referencias pendientes debe seguir siendo 500.

## Créditos y uso en el juego

La fuente de las imágenes es Wikimedia Commons. `final/fotos.json` contiene la atribución individual. Se conservan los JPEG de las miniaturas oficiales sin alteraciones adicionales, 103 de 500 px de ancho y una de 330 px. El álbum tiene 16 imágenes CC BY 3.0, una CC BY 4.0, 16 CC BY-SA 3.0, 66 CC BY-SA 4.0 y cinco marcadas por sus autores como de dominio público.

Al mostrar cada foto, conservar el título original, autor, [ficha de Commons](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia), licencia y enlace de esa licencia. Para las cinco de dominio público se enlaza el apartado de licencia de la ficha. Las firmas se reproducen según la ficha, incluso si una aparece abreviada. Si se adapta una imagen, indicar los cambios y respetar la condición de compartir igual de las licencias BY-SA aplicables. Las fotos mantienen sus propias condiciones de uso.

Para navegar, agrupar por `lugar`, ordenar las tomas por fecha y distinguir posición de cámara de referencia del lugar. Mostrar la miniatura local `album/{id}.jpg` y abrir `ficha` solo a petición. Las coordenadas orientan la visita al sector. Por sí solas no identifican el frente preciso de un edificio, la orientación de la cámara ni una entrada peatonal.

## Verificación y actualización

Se necesita Python 3.10 o posterior, Shapely 2, Pillow y curl. Usar la carpeta inicial sin combinar y los GeoJSON del informe de distrito. Cada archivo binario del catálogo inicial contiene la versión JSON comprimida con gzip. La comprobación local verifica coincidencia de ambas versiones, posiciones, identificadores, atribuciones, dimensiones y las sumas SHA-256 de todos los JPEG según `diagnostico_fotos.json`.

```sh
python3 verificar_fotos.py final ruta/distrito.geojson
```

Para cotejar de nuevo las fuentes, usar una caché independiente y establecer `BAQ_WIKI_AGENTE` con un nombre y contacto reales del proyecto. Las consultas de [Imageinfo](https://www.mediawiki.org/wiki/API:Imageinfo) y de categorías se hacen por lotes con pausas, paginación y control de carga conforme a las [recomendaciones de la API](https://www.mediawiki.org/wiki/API:Etiquette). Se puede usar `BAQ_SIN_RED=1` para reutilizar una caché completa. Evitar ejecuciones paralelas y respetar las [reglas de miniaturas](https://wikitech.wikimedia.org/wiki/Robot_policy#Media_API_rules).

```sh
python3 consultar_fotos.py cache ruta/distrito.geojson
python3 metadatos_fotos.py cache final ruta/barrios.geojson
python3 miniaturas.py final/fotos.json final/album
```

El último comando descarga en serie solo las miniaturas que falten de la lista revisada. La selección visual queda fijada en `fotos.json`. Las consultas por sí mismas no deciden qué material se incorpora. Si cambia un crédito, licencia, ubicación o JPEG, conviene revisar su ficha y comprobar la nueva miniatura antes de actualizar el catálogo. Conservar los archivos de caché fuera del juego.

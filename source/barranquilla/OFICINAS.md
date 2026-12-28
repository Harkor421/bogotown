# Tres torres de oficinas de Barranquilla

Revisión del 27 de diciembre de 2026. En `oficinas.js` cada torre conserva su planta baja de OpenStreetMap (OSM). Las plantas superiores se dibujaron a mano a partir de los contornos de Catastro y las fotos de fachada. Estos tres modelos se cuentan aparte de los 1.402 edificios con retranqueos automáticos. Las alturas son estimaciones del juego.

| Destino en el mapa | Huella OSM | Construcción 310 | Pisos en 310 | Pisos en el juego | Altura del modelo |
| --- | --- | ---: | ---: | ---: | ---: |
| World Trade Center · `wtc` | [682930062](https://www.openstreetmap.org/way/682930062) | 27416 | 15 | 15 | 50,20 m |
| Centro Ejecutivo I · Miss Universo · `miss-universo` | [695758843](https://www.openstreetmap.org/way/695758843) | 28490 | 21 | 18 | 56,16 m |
| Torre Manzur · `manzur` | [206135988](https://www.openstreetmap.org/way/206135988) | 24186 | 9 | 9 | 28,08 m |

## Cómo se interpretó cada edificio

**World Trade Center.** El extracto OSM carecía de número de pisos y el volumen anterior medía 6 m. La construcción 27416 registra 15 pisos. Las unidades de la capa 305 muestran una planta regular entre los pisos 3 y 12 y de nuevo en el 14. Faltan el 13 y el 15 en la consulta. Se prolongó el perfil regular a ambos niveles. El modelo divide el alzado en un zócalo pardo con rejillas hasta 2,72 m, una segunda planta acristalada hasta 8,30 m y la torre hasta 50,20 m. Las dos vistas muestran las bandas de vidrio oscuro, los listones claros y el rótulo sobre la base. La foto oblicua permite distinguir las ventanas estrechas del lateral.

**Miss Universo.** Se conservaron los 18 pisos de OSM. Aunque la construcción 28490 registra 21, en la capa 305 las plantas 7 a 19 tienen un perímetro menor y la unidad del piso 21 ocupa unos 57 m². Podría ser un espacio técnico. La información disponible no permite confirmar tres pisos completos adicionales. El modelo ocupa la base hasta 9,36 m, se estrecha en los pisos 4 a 6 hasta 18,72 m y vuelve a reducirse en los pisos 7 a 18. Se distinguen las franjas de color marfil, las ventanas horizontales oscuras y el cuerpo vertical central con vidrio a ambos lados.

**Torre Manzur.** OSM y la construcción 24186 coinciden en nueve niveles. En la capa 305 el noveno se reduce al núcleo y en el décimo solo se identifican unos 41 m². Se conservó el remate estrecho sin agregar otra planta completa. La base acristalada llega a 4,15 m, el cuerpo de los pisos 2 a 8 a 25,06 m y el núcleo a 28,08 m. La fachada combina huecos oscuros, pilares claros, losas salientes y un muro con juntas verticales. Los textos «TORRE MANZUR» y «FISCALÍA» reproducen la señalización visible en enero de 2025. La foto no acredita la ocupación actual.

## Comprobación de las plantas y tolerancias

Se compararon los seis anillos de `oficinas.js` en precisión `Float32` con las huellas OSM del extracto, expresadas en decímetros y convertidas a metros. Se verificó la contención en la base y en el tramo inmediatamente inferior con `covers`, sin ampliar el perímetro por tolerancia. Se admitieron bordes compartidos, como en el remate de Manzur. En los seis casos el área que sobresale del tramo inferior fue de 0 m².

| Modelo | Base en m² | Primer tramo superior en m² | Último tramo en m² | Separación mínima de cada tramo superior respecto al borde de la base |
| --- | ---: | ---: | ---: | ---: |
| World Trade Center | 1.869 | 807 | 734 | 0,40 m y 0,62 m |
| Miss Universo | 2.520 | 438 | 321 | 4,31 m y 5,84 m |
| Torre Manzur | 1.371 | 605 | 293 | 0,28 m y 0,56 m |

Las áreas corresponden al perímetro exterior simplificado de una planta de cada tramo, con los vacíos interiores de circulación cerrados. La prueba se refiere a esos perímetros y excluye molduras, voladizos decorativos y letreros. Las distancias se redondean a centímetros para comprobar el modelo. La resolución de 0,10 m de la base y las diferencias entre las fechas de las fuentes impiden atribuir esa precisión a la obra real. En Miss Universo y Manzur se conservó una altura total media de 3,12 m por nivel. No se midieron in situ las alturas, los colores ni la posición de cada ventana.

## Consultas de Catastro

La Gerencia de Gestión Catastral de Barranquilla publica las [construcciones en la capa 310](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) y las [unidades en la capa 305](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305). La [consulta de las tres construcciones](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310/query?objectIds=27416%2C28490%2C24186&outFields=objectid%2Ctotal_pisos&returnGeometry=true&outSR=4326&f=geojson) devuelve los perímetros y el campo `total_pisos`. Los identificadores de 310 y 305 son independientes.

Para repetir la comparación por planta, consultar `305/query` con cada una de las ventanas siguientes, en orden oeste, sur, este, norte. Se dejaron unos tres metros de margen alrededor de cada huella para localizar las piezas vecinas.

| Edificio | Parámetro `geometry` en WGS 84 |
| --- | --- |
| World Trade Center | `-74.805686,11.003442,-74.805131,11.004001` |
| Miss Universo | `-74.802260,10.999446,-74.801570,11.000190` |
| Torre Manzur | `-74.777519,10.983686,-74.777045,10.984159` |

```text
where=estado_unidad_construccion=1 AND tipo_planta='Piso' AND planta_ubicacion>1
geometryType=esriGeometryEnvelope
spatialRel=esriSpatialRelIntersects
inSR=4326
outSR=4326
outFields=objectid,planta_ubicacion
returnGeometry=true
f=geojson
```

Cruzar las piezas con la huella correspondiente, descartar las de edificios vecinos y unir los polígonos de cada nivel antes de calcular superficies. En el sistema local del juego, `x = (longitud + 74.8) × 109288` y `z = (11 − latitud) × 110615`. Una actualización del servicio puede cambiar los registros o sus identificadores.

## Fotos de referencia y créditos

Se revisaron estas cuatro miniaturas del inventario de Wikimedia Commons. Las fechas y el tipo de posición geográfica corresponden a las fichas del inventario. Cuando la posición identifica la cámara, se usa el contorno cartográfico para situar el edificio. El juego dibuja la geometría y los rótulos sin utilizar las fotos como texturas.

| Imagen de Commons | Autor | Fecha | Posición | Licencia |
| --- | --- | --- | --- | --- |
| [49418831 · World trade Center, vista oblicua](https://commons.wikimedia.org/wiki/File:World_trade_Center_-_panoramio.jpg) | jmsolerb | 2003-01-01 | Cámara | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [179686456 · World Trade Center, frente](https://commons.wikimedia.org/wiki/File:WorldTradeCenterBarranquilla2025-12-10.jpg) | Jdvillalobos | 2025-12-10 | Lugar | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [49418719 · Edificio Miss Universo](https://commons.wikimedia.org/wiki/File:Edificio_Miss_Universo_-_panoramio.jpg) | jmsolerb | 2003-01-01 | Cámara | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [158824405 · Torre Manzur](https://commons.wikimedia.org/wiki/File:Torre_Manzur_Barranquilla-20250130.jpg) | Jdvillalobos | 2025-01-30 | Lugar | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

Huellas y etiquetas © colaboradores de [OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright). Datos municipales de la Gerencia de Gestión Catastral de Barranquilla, adaptados por selección, reproyección, agrupación por planta y simplificación de contornos bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), según la [Resolución GGCD-004-2025, artículo 9](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/03/gaceta-1150.pdf#page=9).

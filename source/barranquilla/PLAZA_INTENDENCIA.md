# Plaza del Río Grande de la Magdalena

## Qué se corrigió

[OpenStreetMap, 404984603](https://www.openstreetmap.org/way/404984603) delimita un parque. El juego coloreaba de verde todo el recinto, incluidos los accesos. Su polígono comparte con el caño de las Compañías el tramo entre [2655,4, 1589,4] y [2666,7, 1560,6], sin solape. La cámara anterior partía en seco desde la acera del puente, pero la línea directa de esa posición al centro de la entrada atravesaba 5,13 m del caño.

Se añadió el tramo de plaza adyacente al edificio y se trasladó la llegada unos 6,86 m hacia el oeste. La ribera, la red de vías, las colisiones y la huella catastral del edificio se mantienen en sus posiciones.

## Fuentes y criterios

- [EDUBAR, interventoría de la restauración y construcción de la plaza](https://www.edubar.com.co/portfolio_item/restauracion-intendencia-fluvial-construccion-plaza-de-la-magdalena/). La [vista hacia el pórtico del caño](https://www.edubar.com.co/wp-content/uploads/2016/06/intendencia-fluvial.jpg) muestra un paseo pavimentado y una baranda de dos tubos. Las fotos [alta 1](https://www.edubar.com.co/wp-content/uploads/2019/09/Intendencia-fluvial-alta-scaled.jpg) y [alta 2](https://www.edubar.com.co/wp-content/uploads/2019/09/Intendencia-fluvial-alta-2-scaled.jpg) documentan las zonas verdes, los bancos y las luminarias de la plaza opuesta.
- [La Razón, apertura de la obra](https://larazon.co/abre-sus-puertas-la-nueva-intendencia-fluvial/) identifica los adoquines amarillos, las áreas verdes y la plataforma de madera. Se representa la explanada inmediata. La plataforma y el estanque, en el jardín más alejado, quedan fuera de este recorte.
- Se enlazan los caminos OSM [1263576827](https://www.openstreetmap.org/way/1263576827), [945262473](https://www.openstreetmap.org/way/945262473), [1263576825](https://www.openstreetmap.org/way/1263576825) y [1469368163](https://www.openstreetmap.org/way/1469368163). El último eje peatonal sobrepasa parcialmente el ancho del asfalto calculado por el juego. Se acorta el recubrimiento para empalmar con el andén sin invadir la calzada. Datos © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL.
- El contorno del edificio procede de la [Gerencia de Gestión Catastral de Barranquilla](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310), objeto 19239, bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Véase INTENDENCIA.md.

Se generaron localmente la textura y la geometría. Las ubicaciones de los bancos, luminarias, jardines, color y tamaño de las baldosas, altura y distancia entre postes de la baranda son estimaciones a partir de las vistas. La baranda y los bancos son elementos visuales. Las colisiones siguen regidas por el límite del agua y la huella del edificio.

## Comprobaciones

Se proyectaron todos los triángulos a planta en ambos niveles de detalle y se cruzaron con las zonas de agua de base.bin y los anchos de las vías vehiculares de vias*.bin. El borde más próximo permanece a 0,17 m del polígono del caño y a 1,18 m del asfalto, sin solape. El recorrido directo desde la nueva cámara al punto de aproximación al pórtico [2650,83, 1579,76] mide 14,55 m y deja al menos 0,72 m al borde del agua, 1,24 m a la calzada y 0,69 m al edificio.

La plaza añade dos mallas, 1.322 triángulos de cerca y 516 de lejos. Se comprobaron las coordenadas, la longitud del atributo UV y la conservación del lote. Se verificaron en Chrome la vista peatonal y la planta con edificios, vegetación y mobiliario del sector.

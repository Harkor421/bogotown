# Frentes residenciales de una y dos plantas

El módulo `casas.js` usa dos familias de fachada observadas en el recorrido de Barrio Abajo. Se aplica al acercarse a una casa genérica con frente de 4 a 14 m. Cada modelo conserva el perímetro, la altura, los pisos, el color de pared y la cubierta del edificio. La geometría de la fachada es una interpretación. Que una calle tenga fotos de referencia no significa que se hayan comprobado las ventanas de cada vivienda de esa calle.

## Qué muestran las fotos

La secuencia de **kaartcam** del 5 de febrero de 2018 está en el inventario local de Wikimedia Commons bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Cada enlace abre el fotograma de Mapillary correspondiente al identificador del inventario. Las imágenes se utilizaron para observar formas y proporciones. Las texturas de las casas son las que genera el juego.

| Foto | Tramo aproximado | Rasgo visible |
| --- | --- | --- |
| [189328137](https://www.mapillary.com/app/?pKey=768766360448608) | Carrera 52 | Muro amarillo, zócalo rojo oscuro, rejas negras y borde de cubierta continuo. |
| [189328189](https://www.mapillary.com/app/?pKey=888140885085442) | Carrera 52 | Fondo verde, franja horizontal clara, reja blanca que protege la puerta y los dos vanos. |
| [189328196](https://www.mapillary.com/app/?pKey=486968672616055) | Carrera 52 | Acceso ancho a un extremo, puerta estrecha al otro y ventilación alta. |
| [189328277](https://www.mapillary.com/app/?pKey=3831417723572471) | Carrera 52 | Tejaroces cortos sobre los accesos y pequeñas ménsulas. |
| [189328285](https://www.mapillary.com/app/?pKey=106866068155509) | Carrera 52 | Puertas y ventanas con doble hilera de calados bajo el alero. |
| [189328302](https://www.mapillary.com/app/?pKey=284314570042088) | Carrera 52 | Dos ventanas bajas, puerta entre ellas, media pared oscura y cubierta inclinada. |
| [189328874](https://www.mapillary.com/app/?pKey=209373957456530) | Calle 47 | Contraste entre muro pintado y revestimiento bajo, reja de puerta y ventanas con divisiones. |
| [189329241](https://www.mapillary.com/app/?pKey=184892326830693) | Calle 42 | Zócalo turquesa, puerta oscura con rombos, peldaño y ventanas protegidas. |
| [189328121](https://www.mapillary.com/app/?pKey=167470998712871) | Carrera 52 | Vivienda de dos pisos con losa saliente, balcón lateral, baranda clara y ventana al otro lado. |
| [189328016](https://www.mapillary.com/app/?pKey=493845138729743) | Carrera 50 | En la planta alta sobre locales se ven líneas de losa claras, baranda metálica y paños acristalados. |

## Qué cambia en el juego

La casa de una planta combina huecos protegidos, puerta con travesaño, umbral, repisas y alero. En algunos frentes hay un zócalo de color, respiraderos bajo la cubierta o un tejaroz sobre la entrada. En las de dos plantas se distingue la losa del entrepiso. Según la anchura se modelan ventanas altas o una balconera con baranda y un vano contiguo. El portón ancho solo se incorpora cuando queda sitio para la puerta y al menos una ventana baja.

Cuando una única placa de la capa municipal 105 corresponde al lado seleccionado, se usa su posición longitudinal para aproximar la entrada. Se deja espacio libre para las jambas. Una placa puede estar en un costado del vano. Si hay varias, la fachada se reparte según la anchura disponible. El resto de las decisiones de composición se mantienen estables mediante el identificador y la semilla del lote. Cuando hay una placa única se dibuja su numeración sobre la puerta. El color y la tipografía son aproximados. No se muestran nombres de residentes.

Los edificios con otra clasificación, modelos propios, establecimientos identificados, cambios de perímetro entre pisos o materiales incompatibles conservan su tratamiento previo. El módulo respeta el tipo de acabado disponible y evita representar como pañetados los muros sin revestimiento. Las categorías catastrales son amplias y el detalle del revestimiento puede variar entre caras. En ausencia de datos específicos se eligen tonos y detalles entre los ejemplos observados.

## Geometría y prueba

La pared cierra todo el paño. Las puertas permanecen cerradas. Los umbrales, rejas y alféizares sobresalen menos de 15 cm por debajo de 2 m de altura. No se crean jardines o cercas fuera del lote ni se modifica la colisión. En los balcones la losa puede salir hasta 48 cm por encima de la altura de paso. El módulo comparte las geometrías agrupadas del barrio y el atlas de texturas con sus ventanas iluminadas. Las coordenadas opcionales de origen `u0` y `v0` de `plano` permiten seleccionar las puertas y ventanas sin repetir una casa completa por cada vano.

La prueba `node source/barranquilla/pruebaCasas.mjs dist` recorre las huellas y comprueba límites, orientación de la puerta, valores finitos y conservación de una ventana baja como mínimo. En una muestra exhaustiva de los frentes compatibles antes de aplicar modelos particulares, el promedio fue de 96,35 triángulos para la geometría básica de cada frente cercano. Las letras de las placas se agrupan en una malla por celda que comparte una textura de 512 × 512 píxeles entre todas las casas. Las versiones de detalle medio y lejano mantienen el tratamiento general.

El [recuento de compatibilidad](direcciones/cobertura.py) excluye las huellas singulares de los recorridos de la carrera 50B, calle 47, El Rosario y el Centro. Se aplica al centro de los contornos del motor. Los resultados describen frentes que admiten el tratamiento, no viviendas verificadas individualmente.

| Ámbito | Frentes compatibles | Dos pisos | Número de placa |
| --- | ---: | ---: | ---: |
| Distrito | 194.321 | 31.241 | 37.255 |
| Recorte con municipios vecinos | 302.120 | 38.568 | 37.262 |

## Materiales sin revestimiento

Cuando Catastro indica la ausencia de revestimiento se aprovechan las clases madera, prefabricado o bloque y ladrillo de la planta baja. Se conserva la prioridad del material y color específicos de OSM. El tono se estima si se desconoce. La clase mixta de mampostería no permite determinar por sí sola si la pared es de bloque o ladrillo. En el distrito, 423 edificios usaron esa información o las etiquetas de madera y bloque de OSM. Se aplicó a 1.476 paredes secundarias opacas y a 301 frentes con relieve. El modelo independiente de Único conserva su propio tratamiento.

En el recorte activo del distrito, 11.662 volúmenes tienen materiales municipales, 69 tienen material OSM y 61 color de muro OSM. Estas categorías pueden solaparse. No se incluye en ese recuento la pintura interpretada a partir de fotos. Se revisaron ejemplos de fachada de bloque en La Pradera y madera en El Bosque. La prueba en El Golfo ilustra el límite de esas etiquetas. El frente ancho conserva el esquema genérico de entrada aunque la pared lateral ya usa el acabado asignado.

Huellas © colaboradores de [OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright). Geometría de referencia, materiales y direcciones de la [Gerencia de Gestión Catastral de Barranquilla](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer). Los datos municipales adaptados se conservan bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), según la [Resolución GGCD-004-2025, artículo 9](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/03/gaceta-1150.pdf#page=9).

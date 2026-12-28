# Parque Distrital de Raquetas y revisión de las huellas de Buenavista

## Dos vistas de un solo escenario

Desde `buena-raquetas` se ve el pabellón de raquetbol a la izquierda de las dos pistas vecinas de la carrera 53. La vista `buena-tenis` se sitúa detrás de la línea de fondo de la cancha central, frente a la tribuna cubierta. Las dos cámaras comparten una sola escena.

La [Alcaldía de Barranquilla](https://barranquilla.gov.co/secretaria-distrital-de-recreacion-y-deportes-de-barranquilla/escenarios/parque-de-raquetas) describe el estadio y las nueve canchas acondicionadas. [Visit Barranquilla](https://visit.barranquilla.gov.co/planes/parque-de-raquetas) confirma las cuatro canchas interiores de raquetbol. La [memoria de JCM Estudio](https://www.jcmestudio.com/deportivo) sitúa el proyecto en la calle 100 con la carrera 53 y distingue las áreas de raquetbol, tenis y el quiosco. La dirección que figura en el mapa del juego se refiere al sector del pabellón. La ficha de la Alcaldía usa la calle 99 con carrera 52C para el parque en general.

- En la [vista aérea del Comité Olímpico Colombiano](https://pbs.twimg.com/media/DiaGE7lWAAMXNqB.jpg) se distinguen la cubierta blanca de gran vuelo, el frente amarillo sobre la calle interior, el anexo escalonado y el quiosco de cubierta vegetal. La foto también permite verificar que, en la acera opuesta, la franja amarilla de Constructor queda a la izquierda de la azul de [Homecenter](buenaComercio.md), vista desde el parque.
- La [fotografía de Visit Barranquilla](https://visit.barranquilla.gov.co/api/media/file?key=assets%2Fimg%2Fplaces%2Ftourism%2F340beb48-fb7c-4d87-80f4-191bd2ba63a5%2Fdrparqueraquetas1-aab7839839b3.jpg) permite leer el lado abierto del pabellón orientado al este y la disposición en U de las tribunas. Las pistas tenían entonces un perímetro verde.
- Se usaron los azules de la [vista general de enero de 2026](https://media.emisoraatlantico.com.co/2026/01/IMG_2532-960x570.jpeg) y la [vista a nivel de pista](https://media.emisoraatlantico.com.co/2026/01/IMG_2533-750x536.jpeg) de Emisora Atlántico. Los azules más oscuros corresponden a la superficie dentro de las líneas de dobles. El modelo incorpora las letras blancas tras las líneas de fondo y las hileras verdes de sillas, con pasillos de concreto.

## Cartografía y límites

El [perímetro 405245846](https://www.openstreetmap.org/way/405245846) contiene los polígonos de juego 669864564 a 669864573 de OpenStreetMap. Se conservan sus centros, dimensiones y orientaciones en el suelo. La escena sustituye tres plantas independientes de la distribución.

| Huella | Modelo |
| --- | --- |
| [683336622](https://www.openstreetmap.org/way/683336622) | Nave de raquetbol junto a las dos canchas septentrionales |
| [683336621](https://www.openstreetmap.org/way/683336621) | Anexo trapezoidal contiguo a la nave |
| [677168008](https://www.openstreetmap.org/way/677168008) | Quiosco estrecho entre las hileras de canchas |

La cubierta se aproxima con tres losas y el alzado del anexo con ocho tramos. La altura, las letras del pabellón, el número de sillas, los colores y los equipos individuales se estimaron visualmente. No se modelaron interiores. Se nivelaron los diez rectángulos de dobles en la malla de dos metros del terreno. La altura de cada pista corresponde al centro interpolado antes de la nivelación. Entre pistas y en la zona de escape se suaviza la transición a la loma. Los desniveles entre pistas son estimaciones del juego. Se mantienen libres los senderos cartografiados. Las cuatro cajas de colisión añadidas corresponden a las tres tribunas y al cuerpo bajo de la tribuna sur.

La prueba de cada encuadre utilizó los rayos de [prueba_conjuntos_norte.mjs](prueba_conjuntos_norte.mjs) sobre las mallas de la escena con terreno activo. Se obtuvieron tres anclajes únicos, 330 instancias de detalle medio y 2.752 de detalle cercano. Las dos cámaras quedaron libres y con visual al frente y al rótulo. Estas verificaciones son geométricas.

## Otras 18 piezas del inventario

Tras retirar de la lista pendiente las tres plantas del parque, estas piezas permanecen en la capa general. La coincidencia espacial con el perímetro de una urbanización no identifica el uso de cada volumen.

| Conjunto | Identificadores | Decisión |
| --- | --- | --- |
| [Reserva de San Bernardo](buenaFotos.md) | 677168962, 677168963, 677168964 | La ficha suma 46 viviendas, ya representadas. La tercera huella menor indica tres pisos y unos 7 × 7,5 m de extensión. Falta una foto que permita identificarla. |
| [Santillana](patiosNorte.md) | 682947248, 682947249 y catastro 32378 | Se distinguen dos volúmenes pequeños junto al acceso. La [planta comercial](https://image1.slideserve.com/1937231/slide6-l.jpg) muestra una cancha junto a la piscina donde el inventario registra un cuerpo de dos pisos. Se conserva la discrepancia pendiente. |
| [Brizo](buenaFotos.md) y [Altos de Bonavista](buenaDos.md) | 682830838, 682826417, 682830839 y catastro 288809 | Los dos primeros sostienen las porterías ya representadas. Las otras piezas están dentro del perímetro compartido, sin fachada individual identificada. |
| [Alameda Campestre](conjuntos99.md) | 679345398, 706183746 | Las dos plantas aisladas tienen proporciones diferentes de las 60 viviendas en hilera. |
| [La Castellana](laCastellana.md) | 677161647, 677161648, 683448794 | Las 20 viviendas registradas tienen modelo. No se pudo verificar la función de las tres piezas pequeñas. |
| [Palm Avenue](palmAvenue.md) | 1366735820, 682947246 | Se conserva el par de cuerpos bajos separado de las dos torres fotografiadas. |
| [Vizcaya](conjuntos99.md) | 677169765 | El volumen bajo del extremo se distingue de la portería y de las 35 casas. No hay una imagen frontal que permita asignarle un uso. |

Los identificadores de catastro corresponden a la capa del proyecto. Los demás pertenecen a [OpenStreetMap](https://www.openstreetmap.org/copyright). Las fotos se consultaron como referencias y no se copiaron a la distribución.

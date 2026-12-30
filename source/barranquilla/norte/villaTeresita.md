# Tres edificios junto a Santa Teresita

En Villa Santos, entre las carreras 49C y 49D, una [panorámica de la manzana](https://cdn2.infocasas.com.uy/repo/img/69cbd11281ee8_infocdn__2dd80556-ddb0-4c7d-aa9d-76ab73c17e24.jpeg) permite distinguir tres bloques al lado de la parroquia. La foto proviene del [aviso 193573151 de FincaRaíz](https://www.fincaraiz.com.co/apartamento-en-venta-en-villa-santos-barranquilla/193573151). El enlace del anuncio puede redirigir al buscador. La imagen directa conserva la vista de referencia. El módulo usa geometría propia sin cargar la foto en el juego.

La [vista de Quintas de Bellavista](https://cdn2.infocasas.com.uy/repo/img/673e77a1c90f2_infocdn__eis11fliv3sdegtfrzbyyhdqre4kmyzbimkiwdzujpg.jpg), la [segunda toma sobre la piscina](https://images.wasi.co/inmuebles/b355202020240820091747.jpeg) y la [fachada de Santa Teresita](https://i0.wp.com/agendacolombia.com/wp-content/uploads/2022/08/santa-teresita-barranquilla.jpg?resize=768%2C480&ssl=1) ayudan a orientar la secuencia de azoteas junto al bulevar. Los detalles de los tres edificios proceden de la primera panorámica.

| Vista y huella de OpenStreetMap | Centro en el juego | Detalles contrastados | Altura estimada con remate |
| --- | --- | --- | ---: |
| `villa-teresita-marfil` · [751899956](https://www.openstreetmap.org/way/751899956) | −4039,5 / −1230,9 | Fachada marfil, balcones en dos paños con nervio central, ventanas laterales, franja gris y azotea plana con casetón | 22,36 m |
| `villa-teresita-ocre` · [751899958](https://www.openstreetmap.org/way/751899958) | −4023,3 / −1256,1 | Paño crema tras el primer edificio. Se distinguen aberturas pequeñas y una caseta con franja oscura en la parte superior | 23,85 m |
| `villa-teresita-teja` · [751899957](https://www.openstreetmap.org/way/751899957) | −4011,4 / −1250,1 | Ladrillo rojizo, dos columnas de ventanas, huecos más anchos en las plantas altas y ranura vertical con descansos | 24,35 m |

## Comprobación de la proyección

Se ensayó una cámara de perspectiva cerca del extremo de la torre occidental de La Ría, en x = −4092, z = −1171,5. El ojo se situó a 95,15 m en las coordenadas verticales del juego. El rumbo horizontal es 0,957 radianes desde −Z hacia +X. La inclinación hacia el suelo es 0,122 radianes. Se usó una focal estimada de 508 píxeles y centro (500, 375) sobre la foto de 1000 × 750 píxeles.

| Elemento | Extremos horizontales observables en la foto | Proyección de los vértices superiores de la planta |
| --- | ---: | ---: |
| [Parroquia Santa Teresita](https://www.openstreetmap.org/way/751942757) | 121–302 | 127–312 |
| Bloque marfil | 324–418 | 336–441 |
| Bloque crema | 345–418 | 326–403 |
| Bloque de ladrillo | 414–467 | 382–464 |

Las columnas comparan los fragmentos visibles con la planta completa. La baranda del balcón cruza las dos torres del fondo y el paño crema tapa parte del ladrillo. Las coordenadas de la foto y de la cámara se estimaron visualmente. Las tres plantas permanecen en sus posiciones originales. Las fichas de viviendas y accesos del juego no indican una portería común. Quedan libres las separaciones entre las huellas.

## Pendiente de comprobar en la calle

Se registran como vistas de detalle por posición. La imagen permite estimar siete, siete y ocho niveles respectivamente. El recuento puede cambiar al obtener vistas sin obstrucciones. El dato de un piso en `pisos_bajos` para 751899958 difiere de la silueta observada. `numeros` asocia a esta planta la carrera 49D #102-185 y una pieza de 82 m². Falta aclarar qué parte abarca el registro. Se conserva el dato original en la capa de origen. La altura de juego para esta huella es provisional.

El [directorio de Ellenton](https://yandex.com/maps/org/edificio_ellenton/157663193248/) indica la carrera 49D #102-155. No se dispone de una placa visible que identifique los tres edificios. Los destinos se describen por su aspecto. Los portales, los paños ocultos, el material de las barandas y la parte baja de las fachadas son aproximaciones. Las casas de tejado bajo contiguas, las porterías hacia el bulevar y los interiores requieren más fotos.

## Prueba aislada

Con el terreno y las mallas de `tallerUrbano`, cada anclaje ocupa una sola planta de la celda `-16005`. Se comprobó que las tres cámaras quedan fuera de las plantas y que los segmentos hacia sus centros no cruzan otras huellas. Los rayos de las vistas inciden en las fachadas. Las matrices y colores son finitos. Las cantidades de instancias intermedias y próximas fueron 182/477, 123/248 y 164/366. Al integrar se pueden comprobar con `node source/barranquilla/norte/prueba_conjuntos_norte.mjs`.

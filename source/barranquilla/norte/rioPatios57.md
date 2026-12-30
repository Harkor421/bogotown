# Patios de la carrera 57 y la calle 85

El módulo `rioPatios57.js` desarrolla tres casas del barrio Riomar en la misma manzana de [Arte 57](rioArte57.md) y [Casa Grande](rioCasas57.md). En las tres se conserva el registro cartográfico de dos pisos. El remate a 6,24 m se calcula con la altura por planta del juego. Los títulos describen elementos visibles o de la planta. Se clasifican las tres como **detalle**. Faltan vistas frontales a pie de calle que permitan cerrar las fachadas.

## Huellas, placas y cámaras

| Destino | Huella y centro en metros | Punto del callejero distrital | Vista adicional |
| --- | --- | --- | --- |
| `riomar-oculo-57` | [osm_-7005_696670006](https://www.openstreetmap.org/way/696670006) · −1664,6 / −1157,9 | Calle 85 #57-15 · −1652 / −1147 | `cubierta` y `piscina` |
| `riomar-chaflan-85` | [osm_-7005_696670000](https://www.openstreetmap.org/way/696670000) · −1648,2 / −1173,3 | Calle 85 #57-35 · −1639 / −1165 | `cubierta` |
| `riomar-jardin-57` | [osm_-7005_675452131](https://www.openstreetmap.org/way/675452131) · −1754,3 / −1210,7 | Carrera 57 #85-112 · −1768 / −1194 | `cubierta` |

Los puntos de placa se expresan en el sistema local del juego y están redondeados al metro. La posición de cada placa se proyecta sobre el frente de su vía. Las tres caen dentro del intervalo de fachada de la huella propuesta. La numeración se usa para orientar en el visor y no se pinta en los modelos, pues las fotos carecen de números legibles. Las plantas proceden de © colaboradores de OpenStreetMap, [ODbL](https://www.openstreetmap.org/copyright).

## Identificación en las fotografías

**Casa del ojo de buey.** La [portada de la obra terminada](https://ddes.co/fotos/dron-casagrande-video.jpg) de [Casa Grande, DDES](https://ddes.co/proyecto-casagrande/), muestra a la derecha de la torre una vivienda blanca en la esquina de la calle 85. Se reconocen el ojo de buey oscuro, la banda clara sobre la cochera, el cuerpo retranqueado, el gran patio de piso claro, la palma y la reja blanca de barrotes finos. La [vista de la construcción](https://ddes.co/fotos/casagrande-g1.jpg) permite cotejar la ventana circular y las juntas oscuras de la cubierta. A través de la separación entre los edificios se ven el paso de piedra, una jardinera y el agua turquesa al fondo. La [segunda vista de la obra](https://ddes.co/fotos/casagrande-g2.jpg) muestra la palma junto a la piscina. El modelo aproxima las dimensiones del agua y la distribución de equipos en la azotea. La fachada de la calle 85, la puerta y los linderos interiores tienen menor certeza. La cámara principal mira desde la carrera 57 para mostrar el costado que sí aparece en las fotos.

**Casa del chaflán.** En la [misma toma de la esquina](https://ddes.co/fotos/dron-casagrande-video.jpg), detrás de la cubierta oscura de la primera casa y del mismo lado de la calle, aparece una azotea clara con dos grupos de paneles oscuros. Es la siguiente planta con frente a la 85, entre el patio y las casas próximas a la 58. El recorte diagonal se toma del contorno cartográfico. La cámara elevada permite comprobar la relación entre ambas cubiertas. Las sombras y la perspectiva impiden identificar la tecnología de los paneles, su número, la puerta, el garaje y la carpintería. El tratamiento de las dos plantas hacia la vía es interpretativo.

**Casa del jardín de la 57.** En la [vista oblicua de Arte 57](https://ddes.co/fotos/arte57-dron4.jpg) se sigue la línea del andén desde el garaje del edificio hasta el arco de la casa con piso rojizo. Inmediatamente a la izquierda del arco se ven el jardín oscuro, un muro blanco y gris de dos niveles y el plano de cubierta. La [segunda toma oblicua](https://ddes.co/fotos/arte57-dron3.jpg) y la [toma desde el otro costado](https://ddes.co/fotos/arte57-dron5.jpg) de la [galería de DDES](https://ddes.co/proyecto-arte57/) ayudan a separar ese plano del techo redondeado y más bajo de la casa del arco. Se reproduce el contorno posterior curvo de la huella. La copa de los árboles oculta gran parte del frente, por lo que la posición de la entrada, el reparto de ventanas, los paneles oscuros y los portones son aproximaciones.

Los enlaces se conservan para comparar el modelo con cada encuadre. El juego no distribuye archivos de la galería.

## Comprobaciones

En Three.js con el terreno de la distribución, cada destino sustituye una única planta. Los siete rayos de las cámaras alcanzan primero el modelo correspondiente al comprobar las tres casas junto a las tres de `rioCasas57.js`. Se probaron las dos calidades de dibujo. Las vistas de calle tienen el origen a menos de 1,1 m del eje vial.

| Casa | Instancias intermedias | Instancias de detalle | Separación mínima del borde de calzada en detalle |
| --- | ---: | ---: | ---: |
| Ojo de buey | 156 | 401 | 1,88 m |
| Chaflán | 171 | 200 | 1,42 m |
| Jardín | 201 | 254 | 2,74 m |

La prueba de vértices de las mallas contra las plantas vecinas terminó sin cruces. La distancia mínima en ambas calidades, incluidas las copas simplificadas, supera 0,76 m. Las vistas en la ciudad completa y los cambios posteriores de los edificios vecinos deben comprobarse tras integrar.

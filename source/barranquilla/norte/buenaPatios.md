# Piscinas de Buenavista

Las tres vistas de `buenaPatios.js` representan cuatro vasos delimitados en el mapa y el vaso infantil que se identificó en una foto de Alameda Campestre. Las tres visitas conservan los contornos de los edificios. El pabellón de Alameda y la colisión del vaso infantil se registran en [buenaAnexos](buenaAnexos.md).

| Patio | Vaso de OpenStreetMap | Vértices | Área sobre el plano del juego | Cota del terreno |
| --- | --- | ---: | ---: | ---: |
| Vizcaya, carrera 52 #98-187 | [Irregular 1244655626](https://www.openstreetmap.org/way/1244655626) | 16 | 67,32 m² | 80,152 m |
| Vizcaya, carrera 52 #98-187 | [Circular 1244655627](https://www.openstreetmap.org/way/1244655627) | 19 | 23,86 m² | 80,152 m |
| La Castellana, carrera 52 #98-105 | [1244655635](https://www.openstreetmap.org/way/1244655635) | 12 | 43,03 m² | 93,727 m |
| Alameda Campestre, carrera 64 #98-90 | [1275818921](https://www.openstreetmap.org/way/1275818921) | 4 | 177,92 m² | 62,696 m |

Se conservaron los 51 vértices distintos de `datos/suelos.bin` en decímetros, incluida la forma del vaso circular representada por diecinueve lados. El borde elevado sigue cada arista y las juntas se distribuyen según su longitud. A distancia se usa una sección transversal cada 19 cm aproximadamente. En detalle se calcula una textura de agua, piedra, mosaicos, sombras del borde y reflejos estáticos sobre una lámina horizontal por patio. La posición de las escaleras, las barandas, los pasos libres y la vegetación es aproximada. El agua impide el paso a nivel del suelo.

## Evidencia y límites

- En [Vizcaya](conjuntos99.md), la [fotografía de la entrada](https://rossanaulloque.com/propiedad/9285013) identifica el conjunto. Los vasos quedan junto al [anexo 677169765](https://www.openstreetmap.org/way/677169765). Se usa [una planta provisional](buenaPlantas.md). Para interpretar la fachada falta una vista de ese extremo del patio.
- En [La Castellana](laCastellana.md), la [vista de la galería V10848](buenaPabellon.md) muestra el pabellón, la escalera de acero, el aro circular, el reborde de piedra, el farol y las balaustradas. La cámara del vaso se ajustó a esta dirección. Se conserva el único contorno de la base cartográfica. El aro, completamente contenido en esa planta, comparte la lámina y su colisión. El [pabellón 683448794](buenaPabellon.md) incorpora por separado el frente de la terraza y el muro de mosaico.
- Para [Alameda Campestre](conjuntos99.md), la [planta comercial](https://image.slidesharecdn.com/alameda-campestre-1234564159946815-1/85/Alameda-Campestre-3-320.jpg) sitúa el agua junto al extremo de los apartamentos hacia la carrera 65. El [folleto](https://es.slideshare.net/slideshow/alameda-campestre/1026283) indica que el conjunto ofrece salón social. La [primera fotografía de la galería de HUB](https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzL2dyMTE1NTk2MTUyMDI2MDgwNjAzMTU1NC5qcGciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjEyMDAsIndpdGhvdXRFbmxhcmdlbWVudCI6dHJ1ZX0sInRvRm9ybWF0Ijoid2VicCJ9fQ%3D%3D) muestra ambos vasos y el [edificio en L 679345398](https://www.openstreetmap.org/way/679345398) al fondo. El [anuncio de la agencia](https://hubsas.com/apartamento-alquiler-buenavista-barranquilla/10254969) identifica el conjunto y la carrera 64 #98-90. La [galería de Mercad](https://colombia.mercad.net/aviso/apartamento-para-alquiler-en-boulevard-de-buenavista) conserva las tomas de ese anuncio. [Inverqiam](https://inverqiam.com/casa-venta-buenavista-barranquilla/4408688) también describe piscinas para adultos y niños.
- La [cancha de Palm Avenue](https://www.openstreetmap.org/way/1366735822) conserva la textura del suelo. La diferencia de cota entre extremos ronda los 3,4 m en el modelo. Una pista plana requiere resolver el encuentro con el terreno circundante y verificar el desnivel.

Las fotografías se consultaron en sus sitios de origen. Contornos adaptados de © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL.

## Vista hacia el anexo de Alameda

El eje longitudinal del vaso grande apunta hacia los tres arcos del pabellón. Se conservaron los cuatro vértices de la piscina del mapa. El lado derecho del agua tiene una banda de mosaico azul oscuro. Detrás de la escalera del extremo opuesto a la cámara se añadió un segundo vaso rectangular según las proporciones de la foto. Sus 4,08 × 7,88 m son una estimación. Solo existe un perímetro de piscina en los datos del juego en un radio de 48 m. Los dos vasos comparten textura y la visita al pabellón añade el límite físico del infantil sin adjudicarle un identificador cartográfico.

Se representaron las barandas blancas, las dos sombrillas rojas cerradas, las mesas claras, el seto y las juntas anchas de la piedra. La extensión lateral escalona el piso hacia la torre para absorber el desnivel del terreno. La cota máxima muestreada bajo el plano común es 14,5 cm mayor que la base y se sitúa por debajo del tablero de 21,8 cm. El rayo central de la cámara alcanza el plano de agua a 11,55 m.

## Prueba aislada

Se comprobaron las mallas compartidas y el terreno de la rama con Three.js, con un lienzo simulado. Las 51 esquinas de agua coinciden con las superficies horizontales y los rayos verticales desde todas ellas cortan la lámina correspondiente. Desde las tres cámaras el rayo central alcanza el agua antes que las barandas y las escaleras. Se contrastaron las plantas de los edificios cercanos y los bordes de calzada con los dos niveles de detalle.

| Vista | Instancias a media distancia | Instancias cercanas | Distancia mínima al borde vial de las piezas |
| --- | ---: | ---: | ---: |
| `buena-vizcaya-piscina` | 209 | 458 | 5,88 m |
| `buena-castellana-piscina` | 139 | 329 | 3,86 m |
| `buena-alameda-piscina` | 216 | 621 | 4,00 m |

Las cifras de Alameda corresponden a la versión de referencia sin geometría agrupada de verja. Al sustituir los barrotes individuales por las piezas de verja se contaron 423 instancias cercanas en una prueba con las cajas equivalentes.

Los tres lienzos próximos se generan localmente. También se revisaron las matrices, los colores, los contornos y las intersecciones. La apariencia del agua, la continuidad en las esquinas del pavimento y el coste de carga en móvil requieren revisión en navegador.

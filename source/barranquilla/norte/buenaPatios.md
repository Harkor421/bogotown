# Piscinas de Buenavista

Las tres vistas de `buenaPatios.js` muestran cuatro piscinas en las terrazas que ya existen en el terreno del juego. Las trece piezas de edificio que se enumeran como pendientes en [Pabellones de Buenavista](buenaEste.md) siguen abiertas. Estas vistas conservan los modelos de los anexos y las entradas, sin sustituir huellas ni agregar rótulos.

| Patio | Vaso de OpenStreetMap | Vértices | Área sobre el plano del juego | Cota del terreno |
| --- | --- | ---: | ---: | ---: |
| Vizcaya, carrera 52 #98-187 | [Irregular 1244655626](https://www.openstreetmap.org/way/1244655626) | 16 | 67,32 m² | 80,152 m |
| Vizcaya, carrera 52 #98-187 | [Circular 1244655627](https://www.openstreetmap.org/way/1244655627) | 19 | 23,86 m² | 80,152 m |
| La Castellana, carrera 52 #98-105 | [1244655635](https://www.openstreetmap.org/way/1244655635) | 12 | 43,03 m² | 93,727 m |
| Alameda Campestre, carrera 64 #98-90 | [1275818921](https://www.openstreetmap.org/way/1275818921) | 4 | 177,92 m² | 62,696 m |

Se conservaron los 51 vértices distintos de `datos/suelos.bin` en decímetros, incluida la forma del vaso circular representada por diecinueve lados. El borde elevado sigue cada arista y las juntas se distribuyen según su longitud. A distancia se usa una sección transversal cada 19 cm aproximadamente. En detalle se calcula una textura de agua, piedra, mosaicos, sombras del borde y reflejos estáticos sobre una lámina horizontal por patio. La posición de las escaleras, las barandas, los pasos libres y la vegetación es aproximada. El agua impide el paso a nivel del suelo.

## Evidencia y límites

- En [Vizcaya](conjuntos99.md), la [fotografía de la entrada](https://rossanaulloque.com/propiedad/9285013) identifica el conjunto. Los vasos quedan junto al [anexo 677169765](https://www.openstreetmap.org/way/677169765). Para interpretar su fachada falta una vista de ese extremo del patio.
- En [La Castellana](laCastellana.md), una [oferta de un conjunto de 20 viviendas](https://mchaileh.com/property/casa-condominio-en-venta-la-castellana-barranquilla-8/) menciona piscina y salón social. Es compatible con la distribución de las casas. Queda pendiente comprobar que el [volumen 683448794](https://www.openstreetmap.org/way/683448794) sea ese salón. La [imagen del anuncio 7230](https://cdn2.infocasas.com.uy/repo/img/690d26205ee62_infocdn__7230-30-1762461436jpg.jpg) muestra el pavimento de piedra, las juntas del borde, el acero y las macetas de un patio de la zona. [Vivesco](https://www.vivesco.co/en/vive-con-los-beneficios-de-un-conjunto-cerrado/) sitúa ese anuncio en un conjunto de 71 casas. Se usaron los materiales como referencia de la zona. La geometría de la piscina se obtuvo de la cartografía de cada predio.
- Para [Alameda Campestre](conjuntos99.md), la [planta comercial](https://image.slidesharecdn.com/alameda-campestre-1234564159946815-1/85/Alameda-Campestre-3-320.jpg) sitúa el agua junto al extremo de los apartamentos hacia la carrera 65. El [folleto](https://es.slideshare.net/slideshow/alameda-campestre/1026283) indica que el conjunto ofrece salón social. El [edificio en L 679345398](https://www.openstreetmap.org/way/679345398) sigue pendiente de identificación en una imagen exterior.
- La [cancha de Palm Avenue](https://www.openstreetmap.org/way/1366735822) conserva la textura del suelo. La diferencia de cota entre extremos ronda los 3,4 m en el modelo. Una pista plana requiere resolver el encuentro con el terreno circundante y verificar el desnivel.

Las fotografías se consultaron en sus sitios de origen. Contornos adaptados de © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL.

## Prueba aislada

Se comprobaron las mallas compartidas y el terreno de la rama con Three.js, con un lienzo simulado. Las 51 esquinas de agua coinciden con las superficies horizontales y los rayos verticales desde todas ellas cortan la lámina correspondiente. Desde las tres cámaras el rayo central alcanza el agua antes que las barandas y las escaleras. Se contrastaron las plantas de los edificios cercanos y los bordes de calzada con los dos niveles de detalle.

| Vista | Instancias a media distancia | Instancias cercanas | Distancia mínima al borde vial de las piezas |
| --- | ---: | ---: | ---: |
| `buena-vizcaya-piscina` | 209 | 458 | 5,88 m |
| `buena-castellana-piscina` | 112 | 270 | 3,86 m |
| `buena-alameda-piscina` | 137 | 341 | 9,76 m |

Los tres lienzos próximos se generan localmente. También se revisaron las matrices, los colores, los contornos y las intersecciones. La apariencia del agua, la continuidad en las esquinas del pavimento y el coste de carga en móvil requieren revisión en navegador.

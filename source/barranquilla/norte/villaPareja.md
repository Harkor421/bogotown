# Skorpio y Mykonos desde la carrera 49D

La [fotografía del balcón](https://cdn2.infocasas.com.uy/repo/img/682de8e278eb4_infocdn__ysp6dwcbdxvwdnvupykh6xekmixgqth20jdamihnjpg.jpg) pertenece al [anuncio 192424508 en Villa Santos](https://www.fincaraiz.com.co/apartamento-en-venta-en-villa-santos-barranquilla/192424508). Se usa para comparar el alzado que mira al patinódromo Alex Cujavante. Las porterías de ambas torres dan a la carrera 49C, al otro lado de la manzana.

| Destino de acceso | Vista desde la 49D | Planta | Conjunto en el mapa |
| --- | --- | --- | --- |
| `villa-mykonos` | `villa-mykonos-49d` | [751540777](https://www.openstreetmap.org/way/751540777) | [1002707837](https://www.openstreetmap.org/way/1002707837) |
| `villa-skorpio` | `villa-skorpio-49d` | [751540776](https://www.openstreetmap.org/way/751540776) | [1002707838](https://www.openstreetmap.org/way/1002707838) |

Los miradores de la 49D no añaden huellas al inventario. La única planta incorporada en esta revisión es la de Mykonos. Se conserva el acceso de [Skorpio](villaFotos.md).

## Cómo se contrastó la ubicación

La foto abarca el extremo de la pista, dos casas, un solar, la 49D y dos torres blancas. La [vista aérea de la Alcaldía](https://barranquilla.gov.co/wp-content/uploads/2018/11/1dji_0032.jpg) permite situar la curva junto al solar. En la [foto desde la tribuna](https://barranquilla.gov.co/wp-content/uploads/2022/07/alex-cujavante.jpeg) se ve el otro costado de la pista.

Para comprobar la perspectiva se simuló una vista desde la zona de la torre [751585030](https://www.openstreetmap.org/way/751585030), junto a la calle 100. El punto de prueba, `x = −3584,5` y `z = −1196`, es aproximado. No se identificó el apartamento de la foto. En una proyección horizontal de 1000 píxeles con distancia focal de 460 píxeles, hacia el sureste, se obtuvo esta secuencia.

| Elemento | Posición horizontal aproximada en la foto | Posición calculada |
| --- | ---: | ---: |
| Extremo derecho de la curva | 185 | 188 |
| Casa 751602072 | 230 | 213 |
| Casa 751625248 | 305 | 298 |
| Centro de Skorpio | 470 | 466 |
| Centro de Mykonos | 640 | 631 |

La pareja ocupa las únicas dos plantas de unos 50 m de largo y casi paralelas a la 49D en ese tramo. Los dos marcos de Skorpio están a la izquierda en la foto y las aberturas redondas de Mykonos a la derecha. La fotografía no permite medir con precisión los fondos, los colores ni la planta baja.

## Qué recoge cada modelo

**Mykonos, carrera 49C #99-106.** La [Alcaldía de Barranquilla](https://barranquilla.gov.co/espaciopublico/personeria-juridica-propiedad-horizontal) registra el edificio en la resolución 0073 de 21 de febrero de 2011. [ValorTotal](https://valortotal.com.co/edificio/barranquilla/edificio-mykonos) indica 87 viviendas y once pisos para la misma dirección. La imagen distingue dos bandas grises con aberturas circulares, balcones acristalados, ventanas laterales y dos volúmenes en la cubierta. Se construyeron los huecos circulares con marco, vidrio y paños de muro. Los dos entrantes laterales siguen la huella. Se estiman 37,34 m hasta el remate. El cerramiento, la placa y la marquesina del lado de la 49C son provisionales. Se repite el ritmo de los balcones en esa cara hasta disponer de una foto de frente.

**Skorpio, carrera 49C #99-30.** La [resolución 0067 de 2009](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/10/res-0067-2009.pdf#page=2) identifica la dirección de Skorpio. La foto del acceso que antes se veía en el índice de imágenes del anuncio inmobiliario ya no está disponible en el enlace original. Esta revisión solo acredita el costado posterior. La vista de la 49D permite completar los dos marcos posteriores, los balcones, las ventanas y el remate. La tapia y las rejillas de ventilación se estimaron por la pendiente y los vanos oscuros de la base.

## Comprobaciones

Con la geometría de Three.js, el terreno y el taller urbano del juego se verificaron la finitud de las matrices, la visibilidad de los rótulos de acceso y la intersección de la línea de vista con cada modelo. Mykonos usa 929 instancias en detalle intermedio y 2182 en detalle alto. Skorpio usa 645 y 1458. Las cuatro cámaras se contrastaron con los polígonos de edificios y conjuntos con un margen de 51 cm. No se reprodujeron interiores.

El volumen distante usa los 34,598 m del cuerpo principal de Mykonos. En la vista cercana los dos remates llegan a 37,34 m. En Skorpio el inventario se ajusta al modelo de once niveles contando la planta de acceso y las diez bandas de balcones. La cantidad de pisos no se ha verificado con planos de construcción.

# Dos patios sobre la carrera 49D de Villa Santos

La [panorámica de la manzana](https://cdn2.infocasas.com.uy/repo/img/69cbd11281ee8_infocdn__2dd80556-ddb0-4c7d-aa9d-76ab73c17e24.jpeg) muestra las cubiertas a la derecha del bloque de ladrillo situado junto a Santa Teresita. La vista es oblicua desde el lado del bulevar de la 49C. El [anuncio 193573151 de FincaRaíz](https://www.fincaraiz.com.co/apartamento-en-venta-en-villa-santos-barranquilla/193573151) ya redirige a la búsqueda general. La foto directa sigue disponible. El juego construye las piezas geométricas sin descargar la imagen.

Las fichas representan **vistas parciales por posición**. La cámara de cada destino mira al segundo nivel desde el patio para enseñar la parte documentada. La foto no permite verificar la numeración, el nombre de la propiedad ni si las dos casas pertenecen a un mismo conjunto. Se conserva la separación entre sus parcelas y la vecina intermedia.

| Destino y planta de OpenStreetMap | Centro x, z en metros | Rasgos visibles | Altura visual hasta la cumbrera |
| --- | --- | --- | ---: |
| `villa-49d-hastial` · [1244655639](https://www.openstreetmap.org/way/1244655639) | −4000,6 / −1239,8 | Testero blanco triangular, pendiente oscura junto al bloque de ladrillo, dos ventanas altas sobre un paño rojizo más bajo | 8,36 m |
| `villa-49d-patio` · [751899948](https://www.openstreetmap.org/way/751899948) | −3975,2 / −1232,1 | Fragmento de pared blanca con huecos pequeños y cubierta gris parda detrás de las tejas naranjas | 7,83 m |

## Cómo se localizaron las cubiertas

Se partió del ajuste descrito en [los tres edificios contiguos](villaTeresita.md). Se refinó la orientación con las esquinas superiores de los bloques marfil y de ladrillo y los extremos de la parroquia. Se conservaron las coordenadas de las plantas en `-16005`. La cámara de comprobación se sitúa aproximadamente en x = −4090,60, z = −1169,39, con ojo a 94,78 m de la escala vertical del juego, rumbo 0,94462 desde −Z hacia +X e inclinación hacia abajo de 0,12142 radianes. La focal estimada es de 510,12 píxeles para 1000 × 750 y centro (500, 375).

| Elemento | Lugar aproximado en la foto en píxeles | Proyección del modelo en píxeles |
| --- | --- | --- |
| Esquina superior derecha del bloque de ladrillo [751899957](https://www.openstreetmap.org/way/751899957) | (465, 404) | (457, 405) |
| Hastial oscuro | Base entre (468, 475) y (508, 467) | Base entre (478, 478) y (515, 471) |
| Ventanas del mismo testero | Centros cerca de (489, 476) y (497, 473) | (491, 481) y (502, 479) |
| Fragmento gris pardo de la segunda casa | Entre x = 533 y 566, y = 423 y 444 | Cumbrera entre (545, 433) y (566, 440) |

La foto tiene pocos píxeles útiles en esa esquina. Los errores de varios píxeles en los bloques de control son relevantes a la escala de una ventana. En especial, la superposición con los tejados rojos hace provisional la asignación de la segunda casa. El registro `pisos_bajos` recoge dos niveles para 751899948. En 1244655639 los dos niveles se estiman de la foto. Las alturas, el retroceso del piso alto, la extensión del alero rojizo, el reparto de huecos laterales y el alzado de la carrera 49D son aproximaciones. Quedan pendientes fotos de los accesos y una segunda toma de los patios.

## Control aislado

Con el terreno y las mallas reales de `tallerUrbano`, cada anclaje identifica una planta distinta y cada cámara queda libre de plantas. Los rayos de ambas vistas interceptan su modelo en detalle próximo. Se obtuvieron 70/134 y 66/126 instancias respectivamente a distancia intermedia y corta, con matrices y colores finitos. El muestreo de extremos y centros de las cajas envolventes de las instancias próximas dejó al menos 6,94 m hasta el borde de la vía cartografiada más cercana. Ninguna de esas muestras entró en las plantas vecinas. Al integrar se pueden añadir los dos identificadores a `prueba_conjuntos_norte.mjs` con una huella cada uno.

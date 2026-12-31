# Casa esquinera de la 109 con la carrera 49E

[Ver la esquina de Villa Santos](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-esquina-109). Anclaje en [707107787](https://www.openstreetmap.org/way/707107787), centro (−4207,4, −1443,7). Fuente de la planta y los tres pisos, [OpenStreetMap y sus colaboradores](https://www.openstreetmap.org/copyright).

## Evidencia de calle

La [fotografía de Johnny Olivares para El Heraldo](https://www.elheraldo.co/resizer/v2/ETJS266WO5AR3AMNOOXCY6NB2M.jpg?auth=cdac2d3bc4449c2b1761fe183bad86e6d04da079f9498112747a120f48ddf6ac&height=675&quality=70&smart=true&width=1200) muestra el edificio desde la esquina opuesta. La [publicación del 30 de octubre de 2019](https://www.elheraldo.co/colombia/2019/10/30/estos-son-los-inmuebles-de-aida-merlano-a-los-que-la-fiscalia-les-ordeno-extincion-de-dominio-676616/) confirma las dos vías en el pie de foto. También se leen las placas verdes en el poste. El reportaje documenta cómo estaba el cruce en esa fecha. Los cambios posteriores no se han contrastado. La fotografía se usa como referencia y el juego no la descarga.

La tercera planta ocupa solo parte de la cubierta. A su izquierda aparece una terraza con estructura ligera oscura. Se ven una escuadra gris alrededor del vano alto, dos paños de vidrio enfrentados a la 109, un ventanal verdoso hacia la carrera y una cornisa blanca horizontal entre pisos. En el cerramiento se cuentan seis rejillas apaisadas en la cara larga. Hay una alineación de palmas sobre ese lado y un grupo de troncos más próximos entre sí sobre la carrera. El modelo recoge esos rasgos y las placas perpendiculares. Los muros tienen colisión propia, sin alterar el tráfico de la calle 109 ni de la carrera 49E.

## Por qué esta casa

El hotel alto al fondo de la izquierda es compatible con [GHL Collection](VILLA.md). En el extremo derecho se ve una pared blanca más alta con ventanas pequeñas, compatible con la medianera en el lado de [Lemans](villaLemans.md). Al mirar desde el lado del parque hacia el predio elegido se obtiene ese orden, con la 109 a la izquierda y la carrera a la derecha. En la esquina de enfrente, [707107799](https://www.openstreetmap.org/way/707107799), el hotel quedaría lejos de la dirección de la foto. La [huella contigua 707107789](https://www.openstreetmap.org/way/707107789) figura con dos plantas y carece de frente a la calle 109. Ninguna pertenece a este destino.

El indicio de numeración de la carrera 49E #108-50 es compatible con la posición de la casa. No se leyó la placa del inmueble. Por eso se muestra el cruce y se dejan en estudio el límite con la siguiente casa y los lados ocultos. La anchura del cerramiento y las posiciones de las palmas son estimadas a partir de la perspectiva.

## Visera y celosía

[Acercarse al vano peatonal](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-esquina-109&vista=puerta). Una [segunda fotografía, de Said José Sarquis Saad](https://www.elheraldo.co/resizer/v2/KFPA4LL6XVFVVPMEAIUVHSNAH4.jpg?auth=dc4ce0fd85b76116f3551a6e8e5cafa02ee93df11862e083e4f1ba73d5a2739f&height=675&quality=70&smart=true&width=1200) en [El Heraldo, 29 de octubre de 2019](https://www.elheraldo.co/colombia/2019/10/29/en-video-ordenan-extincion-de-dominio-de-bienes-de-aida-merlano-676406/) muestra la puerta retranqueada, el paño ranurado, la celosía de la izquierda y dos troncos de palma. El artículo menciona una única casa en Barranquilla, en esta esquina de tres pisos. Las demás propiedades descritas en esa ciudad son apartamentos. El encuadre corto no incluye las placas de las dos vías. La correspondencia se considera probable por el tipo de cerramiento y las palmas.

Se modelaron la visera delgada, un umbral escalonado, los montantes blancos, la retícula de dos columnas por cuatro filas y una pequeña manija oscura. Al pie del muro hay plantas bajas con flores rojizas. Se corrigió la alineación del segundo par de palmas. Los diámetros, distancias y el tono se estimaron. No se reprodujo el aviso temporal de la puerta. Se conserva el sólido existente del muro y se desconoce el uso actual del acceso.

El punto de vista se ajustó sobre la foto de 1000 × 563 usando el vano y la visera. El alabeo de −0,04172 rad solo se aplica en la prueba. La cámara del juego se mantiene horizontal respecto al nivel de la calle. Esta comparación mide el ajuste en la misma toma, sin validar la ubicación por una segunda dirección.

## Comprobación

Para contrastar la geometría se ajustó una cámara aproximada a la foto de 1000 × 563. Se usaron la posición (−4245,966, −1428,737), la altura 48,622 m en el terreno del juego, la focal 1150,94 px y el centro (500, 281). El giro desde −Z hacia +X es 1,16884 radianes, la inclinación −0,02861 y el alabeo −0,01602. La coincidencia del poste forma parte del ajuste. El hotel de fondo presenta un error vertical de unos 30 px. La cámara del jugador se ubica más cerca del cruce, con el ojo a 1,65 m del suelo.

| Detalle | Foto, px | Proyección, px |
| --- | ---: | ---: |
| Centro de Carrera 49E | 508, 248 | 499, 250 |
| Flecha superior | 541, 248 | 542, 249 |
| Centro de Calle 109 | 508, 271 | 499, 271 |
| Flecha inferior | 541, 271 | 542, 270 |

Ejecutar `node source/barranquilla/norte/prueba_villaEsquina109.mjs` desde la raíz. El ensayo usa el terreno y las mallas del juego, comprueba cinco rayos por nivel de detalle, las cuatro caras del poste, las diez posiciones de palmas y la planta. La revisión dio 125 instancias medias y 223 cercanas, con remate a 9,7165 m. Se comprueban también el nuevo encuadre, cuatro rayos a la puerta y su proyección a menos de 20 píxeles de los extremos observados.

Antes del ajuste de la puerta, en una prueba de las 1746 muestras de las instancias de detalle frente a las plantas y vías de la manzana no se encontró solape con los predios vecinos. La distancia mínima al borde de calzada fue 1,51 m. En detalle medio las copas simplificadas se aproximaron hasta 0,91 m de la calzada. Las hojas de las palmas y los árboles generados por el navegador requieren comprobación visual adicional.

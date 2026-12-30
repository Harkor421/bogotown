# Palmetto Towers · carrera 57 con calle 99

Las dos torres se conservan en [682888720](https://www.openstreetmap.org/way/682888720) y [682888719](https://www.openstreetmap.org/way/682888719) con 57,6 m más el remate de cada una. La [vista de frente](../../../dist/barranquilla/index.html?idioma=es&lugar=buena-palmetto&vista=torres) encuadra la portería entre las dos torres. La [vista de la terraza](../../../dist/barranquilla/index.html?idioma=es&lugar=buena-palmetto&vista=piscina) abarca los dos vasos y el corredor bajo la pérgola. Se conserva la clave de llegada `buena-palmetto`.

## Portería

En la [toma frontal de Fincaraíz](https://cdn2.infocasas.com.uy/repo/img/68d6b9f140775_infocdn__gr36522320250926100620jpeg.jpeg) se distinguen el volumen bajo en piedra, el nombre en dos líneas, las columnas cilíndricas y el ingreso acristalado. La [toma oblicua de Ciencuadras](https://www-img-cc.s3.amazonaws.com/inmuebles/images/3550251/ffe176365544769_plana.jpeg) muestra las lamas claras horizontales de la derecha, el pergolado blanco y los tres huecos bajo la cornisa de ladrillo. En ambas se ven ventanas dobles con montante central claro, las losas blancas de las esquinas y la serie de balcones secundarios hacia el patio. Se conserva el número de plantas documentado en [buenaFotos](buenaFotos.md).

El predio [521570725](https://www.openstreetmap.org/way/521570725) tiene un retranqueo delante del centro entre las dos torres. En los datos locales sus extremos son (−2895,4, −1907,2) y (−2876,6, −1898,6), separados 20,67 m. El tramo central del retorno de la carrera 57 es paralelo a ese frente. Se adoptó su punto medio (−2886, −1902,9) y ángulo −0,4290 rad para el nuevo acceso. El anclaje anterior (−2915, −1908) estaba a 29,45 m y situaba la recepción delante de la torre occidental. La llegada del peatón queda en (−2896,10, −1891,55). El marco de la puerta, las colisiones y el hueco del cerramiento siguen la nueva ubicación.

## Patio

La [fotografía del anuncio 3677460 en Ciencuadras](https://www-img-cc.s3.amazonaws.com/inmuebles/images/3677460/cad177489952655_plana.jpeg) aparece en el [listado de Palmetto Towers](https://www.ciencuadras.com/venta/barranquilla/comuna-12/urbanizacion-palmetto-towers/apartamento). El buscador agrupa varios conjuntos. Se contrastó el encuadre hacia el oeste desde una posición entre la 57 y las dos torres. A la izquierda se ve el lateral de vidrio azul y blanco del [hotel](TORRES_PLAZA.md). Hacia el centro hay un testero beige y a la derecha aparecen las torres rojas vecinas y el paño acristalado oscuro junto a la terraza. El orden y las direcciones concuerdan con las plantas del entorno. El testero beige cae aproximadamente sobre la dirección de 682888723, cuya altura provisional limita la coincidencia del fondo. Esta foto no permite asignar la portería ni los anexos de Palm Avenue.

Se tomó como referencia la cota del primer balcón occidental, a 3,54 m del origen de la torre, y un ojo a 1,62 m sobre el patio. La posición estimada es (−2879,86, −1920,65), con rumbo −1,38514 rad y mirada ligeramente elevada. Al proyectar hacia el suelo las cuatro esquinas del vaso corto resultó un rectángulo de alrededor de 8 × 4 m. La piscina larga queda recortada en el borde izquierdo y se representa con 27,50 × 3,28 m. Se distinguen una escalera metálica, jardineras, el muro de mosaico azul, el tubo superior, el primer tramo de baranda y los postes de la pérgola de madera a la derecha. El número de tumbonas, los tramos ocultos, el largo total de la pérgola, el basamento y el nivel exacto del patio son estimados. No se han observado los espacios interiores. El patio es un volumen elevado que se puede visitar con la cámara.

## Prueba

`node source/barranquilla/norte/prueba_palmettoPatio.mjs` recorre el retorno de 4,30 m de ancho con 205 muestras y comprueba la línea de visión a los dos rótulos. Ensaya la llegada y ambas cámaras en las proporciones de las fotos, 16/9 y 390/844, y compara las posiciones y primeros impactos con puntos de control sobre las torres, el acceso, las esquinas del vaso corto, tres postes y el muro azul.

| Fotografía | Resolución | Puntos | Error de reproyección RMS |
| --- | --- | --- | --- |
| Torres y portería | 979 × 734 | 16 | 24,05 píxeles |
| Piscina | 1024 × 768 | 11 | 5,40 píxeles |

Se usaron los mismos puntos para ajustar la geometría y medir el encuadre. Los errores cuantifican el ajuste en esas perspectivas. La escala real de los elementos y las zonas que no se ven requieren otras fuentes. Las fotografías se usaron para modelar, sin incorporarlas al juego.

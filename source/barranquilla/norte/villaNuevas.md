# Villa Santos, de la calle 100 a la 106

El módulo `villaNuevas.js` genera dos frentes y sus detalles en el navegador. Para cada uno se usa una sola huella del inventario. Las fotografías se enlazan como referencia y se puede recorrer la calle sin descargarlas.

| Vista | Huella | Dirección | Qué se reconoce |
| --- | --- | --- | --- |
| `villa-piacenza` | [751585030](https://www.openstreetmap.org/way/751585030) | Calle 100 #49C-137 | Portón, placa, balcones y puerta corredera. Vista parcial del edificio. |
| `villa-cheveronni` | [676311615](https://www.openstreetmap.org/way/676311615) | Calle 106 #50-30 | Fachada del café, pérgola con listones, acceso y barra. El paño contiguo queda sin identificar. |

## Piacenza

En la [foto de la entrada de Finca Raíz](https://s3.amazonaws.com/imagenesprof.fincaraiz.com.co/OVFR_COL/2019/2/7/1973302_218_4.jpg) se lee el nombre sobre el garaje y se distingue la placa. El portón blanco tiene cuatro hileras de paneles rectangulares y una rejilla alta. Un muro con baranda marca el borde izquierdo de la rampa. Sobre el nombre asoma la losa de un balcón, con un peto blanco que sube en un extremo y tres paneles de vidrio turquesa.

El [inventario del BBVA, página 39, ficha 74028](https://www.bbva.com.co/content/dam/public-web/colombia/documents/promociones/remates-advance/Apartamentos-Inventario-Bienes-0403.pdf#page=39) confirma el nombre y la dirección. Se ve la puerta corredera, el quiebre de la baranda y las terrazas de Skorpio desde el salón del dúplex de 192 m². En la [vista exterior](https://cdn2.infocasas.com.uy/repo/img/682de8e278eb4_infocdn__ysp6dwcbdxvwdnvupykh6xekmixgqth20jdamihnjpg.jpg) del [anuncio del dúplex](https://www.fincaraiz.com.co/apartamento-en-venta-en-villa-santos-barranquilla/192424508) aparecen el quiebre, la pared lateral, el pasamanos claro y la pista del otro lado de la calle.

Una comprobación independiente ayuda a identificar la planta. La [reconstrucción de la perspectiva del anuncio](villaGradas.md) empleó la torre de luces, varias casas y dos bloques frente a la pista para estimar el origen de la toma. El punto `u = 65, v = 90` en la pista pasa a `x = −3580,57, z = −1197,24` en el juego. Cae dentro de la huella de diez pisos, a unos 4,1 m de su centro, en el lado que mira hacia la calle 100. La posición del fotógrafo es aproximada.

El modelo conserva los diez pisos registrados. Se estiman la altura total de 34,65 m con remate y 32,08 m hasta la losa del cuerpo principal, el cuerpo superior, la repetición de los balcones, la disposición del vestíbulo y los vanos laterales y posteriores. La foto del portón cubre solo parte del primer nivel.

## Cheveronni Café

La [galería de la calle 106](https://cl.theinformationspot.com/c/barranquilla/cafeter%C3%ADa/cheveronni-caf%C3%A9-desayunos-sorpresa-y-mucho-m%C3%A1s) y la [ficha de Cheveronni](https://www.findglocal.com/CO/Barranquilla/100572624962603/Cheveronni) dan el número 50-30. En la [foto nocturna](https://lh5.googleusercontent.com/p/AF1QipNW_rggr2Hquxyw8YnKFgQy3CvCx-PGpvUbWFM=w640-k-no) se ve el letrero claro sobre fondo oscuro, la pérgola, los pasamanos, las puertas y la fila de lámparas esféricas. La [foto diurna](https://lh5.googleusercontent.com/p/AF1QipP8oebgxdW_n2rvgcJO_eiRZdowZcL9hteCDQ8=w144-h144-k-no-p) muestra el tono del marco y la vegetación recortada en macetas. Los listones de colores y el distintivo circular de la barra proceden de la [foto de la galería de Tripadvisor](https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/54/9e/48/cheveronni.jpg?h=400&s=1&w=500), también consultable desde la [ficha del café](https://www.tripadvisor.co.uk/Restaurant_Review-g297473-d17660134-Reviews-Cheveronni-Barranquilla_Atlantico_Department.html).

En los ejes del modelo, el lado que da a la calle abarca de −5,60 a +5,54 m. La placa del juego se proyecta a −1,41 m y el punto de comercio a +4,10 m sobre ese frente. Los dos apuntan a la misma planta. La esquina vecina, 676311614, comienza a +6,70 m. Se conserva esa segunda huella sin cambios.

No hay una vista completa de la parcela. Se aproxima la posición lateral del café dentro del frente, así como el ancho del paño sin identificar, la cubierta y la distribución interior. Desde el andén se distinguen el mostrador, los bancos y varias mesas. No se ha medido un plano de circulación interior.

## Cobertura pendiente

La [entrada de Altos de Villa Santos](altosVilla.md) también aparece en la [galería de Ciencuadras](https://www.ciencuadras.com/inmueble/casa-en-venta-en-villa-santos-barranquilla-3192601). Esta vista sigue sin distinguir la pieza 1001167143. En [Castilla Vieja](castillaVieja.md) el [aviso de alquiler](https://aptologia.com/inmueble/800017044847) tampoco permite reconocer una hilera concreta. Ninguna de estas dos consultas amplía la cobertura de fachadas.

Para probar las vistas después de integrar el módulo se usa `node source/barranquilla/norte/prueba_conjuntos_norte.mjs`. En la prueba aislada se comprobaron los dos niveles de detalle con el terreno del juego, las líneas de visión a la rotulación y al frente, y una sola huella por centro.

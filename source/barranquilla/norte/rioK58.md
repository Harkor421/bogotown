# K-58, carrera 58 #82-41

La [visita sobre la carrera 58](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-k58) y la [vista desde la calle 82](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-k58&vista=calle82) corresponden al mismo edificio. El [modelo](../../../dist/barranquilla/rioK58.js) emplea la huella catastral `cat_-6005_200604`. **La identificación de la cara fotografiada es probable y el detalle, parcial.** El punto de vista más útil para compararlo está en la calle 82, mirando por encima del anexo del [Hotel American Golf](rioAmerican82.md).

## Coincidencias y escala

La [resolución distrital 0192 de 2022, página 2](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2023/05/res-0192-2022.pdf#page=2) asocia el nombre con esa dirección. [ValorTotal](https://valortotal.com.co/edificio/barranquilla/carrera-58-82-41) indica 26 apartamentos, once pisos y viviendas que van del 2 al 9. La [ficha de La Haus](https://www.lahaus.com/ed/barranquilla/k58) describe sótano, semisótano, vestíbulo, ocho pisos de apartamentos y una planta décima que incluye el alto de un dúplex y recreación. El modelo conserva los 34,32 m y once niveles de juego, contando la parte del semisótano que asoma y el nivel retirado de la terraza. El sótano no se ve. El número de plantas se toma de los registros, no se puede contar en estas fotos.

La planta delante de la 58 mide 11,6 × 28,7 m y tiene un entrante de unos 6,4 m de longitud entre los cuerpos hacia [Gaia](rioMas.md). Se ha respetado el quiebre y el paso libre del patio. El centro de inventario (−1305,7 / −1036,8) cae en dicho entrante. La marca de sustitución se desplazó hasta (−1304,798 / −1035,763), dentro del cuerpo continuo. La orientación es de 2,716 rad. El eje de la calle queda unos 11,5 m por delante del edificio.

## Qué se ve desde la calle 82

En la [diagonal de Central de Reservas](https://y.cdrst.com/foto/hotel-sf/1445c756/granderesp/foto-hotel-1445bcac.jpg), al fondo a la izquierda del hotel, se distinguen un plano claro con ventanas de distintos tamaños, pares de aberturas pequeñas, un recorte horizontal bajo el remate y una franja de rejillas gris oscuro que sobresale en la esquina. La [otra vista, de Tripadvisor](https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/8b/d5/d3/hotel-american-golf.jpg?h=-1&s=1&w=700) muestra una decoración anterior del hotel y más extensión del lateral del edificio del fondo. Detrás se elevan otros cuerpos de ladrillo. Se contrastaron con [Par 57](rioLaurens.md) y [Diplomat](rioTrasCatalunya.md), que quedan más alejados.

Los dos ajustes parten del [marco local del hotel](rioAmerican82.md). Se tomaron como referencias los extremos de la cubierta y la planta baja, el eje del vitral, la marquesina y la escalera. Para proyectar la esquina de K-58 se sumaron los 2,01 m de diferencia de cota de terreno a su altura de inventario. Las coordenadas de imagen parten del ángulo superior izquierdo. Los valores se redondean para poder repetir la comparación.

| Foto | Ojo local de la cámara (u, altura, v) | Giro, elevación y rotación de imagen en rad | Focal en px | Esquina alta de la 58 proyectada | Quiebre observado |
|---|---|---|---|---|---|
| Central de Reservas, 500 × 375 px | 23,625 / 0,916 / 36,346 | −0,485 / 0,291 / 0,023 | 401,8 | 55 / 128 | cerca de 60 / 130 |
| Tripadvisor, 700 × 467 px | 24,547 / 0,858 / 33,896 | −0,532 / 0,254 / 0,056 | 443,9 | 146 / 145 | cerca de 138 / 156 |

Se tomó la esquina de la planta en (−1294,5 / −1047,5). En la foto más ancha el extremo posterior se proyecta en (76 / 172), cerca de donde el lateral claro deja paso al paño rojizo. La planta de Diplomat, a la misma altura nominal, proyecta su borde superior entre las filas 180 y 222. Par 57 sobresale por encima, con su vértice más alto en la fila 139. La planta de Gaia aparece más a la derecha, detrás de la cubierta del hotel. Las coincidencias permiten aislar el costado, aunque los errores de perspectiva, el recorte de las imágenes y el relieve impiden medir los huecos con precisión.

## Límites de la reconstrucción

- En la [vista del costado](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-k58&vista=costado) las filas bajas repiten el ritmo de ventanas visible sobre el hotel. Se aproximan la longitud de las ventanas y el color del estuco.
- La [vista de la banda de rejillas](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-k58&vista=ranura) permite comparar el remate oscuro y la elevación sobre la esquina. El reparto de huecos del frente, la escalera, el portón del semisótano y las jardineras son interpretaciones. No se ha leído la placa en estas imágenes y se omitió el rótulo.
- La [vista superior](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-k58&vista=entrante) permite revisar el entrante de la planta. La caseta, el equipo de cubierta y la cara posterior son aproximados. No se asignó posición a una piscina ni se reconstruyeron apartamentos.

El juego dibuja las piezas sin cargar las fotos. En la prueba aislada de Three.js, con el terreno activo, se generaron 407 instancias a media distancia y 1190 de cerca. La cámara inicial queda a menos de un centímetro del eje de la carrera. Los cinco rayos de cámara alcanzan la pieza en las dos calidades. Se comprobó la vista lejana con el modelo de American Golf delante. El vértice de instancia más próximo a la calzada quedó a 0,60 m y no se detectaron vértices en otras plantas del inventario.

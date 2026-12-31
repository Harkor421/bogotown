# Edificio Equus, Villa Santos

La planta [751936438](https://www.openstreetmap.org/way/751936438) sobre la calle 103 conserva sus seis lados y el quiebre hacia la calle. El remate blanco con banda gris se ve desde el patio de la 49D. Una segunda vista permite proponer el balcón superior de la calle 103. La planta baja sigue pendiente de una imagen directa.

## Identificación y niveles

El [convenio 19005 de Puntos Colombia](https://ayuda.puntoscolombia.com/hubfs/puntos-pay/Convenios-Activos-Facturas-por-Convenio-Puntos-Pay.pdf#page=214) y el [directorio de Equus](https://www.google.com/maps/search/?api=1&query=Equus+Barranquilla&query_place_id=ChIJf5ifyFEs9I4RvDwJ4boCuQc) dan calle 103 #49E-29. [Aptología](https://aptologia.com/conjunto/barranquilla/equus) usa #49E-49. La [primera página de una publicación del SENA](https://revistas.sena.edu.co/index.php/RVI/article/download/5830/6147/33607#page=1) asocia expresamente ambas numeraciones al edificio. El visor indica #49E-29/49 sin asignar un número a cada puerta.

La [ficha de ValorTotal del #49E-29](https://valortotal.com.co/edificio/barranquilla/calle-103-49e-29) identifica 37 apartamentos de 2011 y su selector de unidades abarca las plantas 2 a 12. El [anuncio 24543-M7207551](https://www.metrocuadrado.com/inmueble/venta-apartamento-barranquilla-3-habitaciones-2-banos-1-garajes/24543-M7207551) confirma una vivienda en la novena planta de Equus. El modelo representa once niveles de apartamentos sobre un zócalo. El uso de ese primer nivel, los posibles sótanos y el interior no están verificados.

Se obtuvo una posición aproximada del marcador del directorio a partir de sus distancias redondeadas. Los cuatro puntos en coordenadas del juego (−3872, −1310), (−3918, −1290), (−3855, −1370) y (−3849, −1284) dieron 10, 61, 57 y 32 m para el mismo identificador. El ajuste por mínimos cuadrados sitúa el marcador en (−3862,1, −1313,4), a unos 2 m de la cara este de la planta. La base de numeración distrital identifica las placas vecinas #49E-9 y #49E-70. No se usó el marcador para ubicar la puerta.

## Referencia y ajuste geométrico

La [vista de la portería](https://img.resemmedia.com/eyJidWNrZXQiOiJwcmQtbGlmdWxsY29ubmVjdC1iYWNrZW5kLWIyYi1pbWFnZXMiLCJrZXkiOiJwcm9wZXJ0aWVzLzAxOTY0MDQ5LTExYTgtN2VlNS1iZjdmLTViOGIzOTJmNTAzNS8wMTk2NDA0Yy05OWI2LTcwNGEtYmQwNy1hYjA2YTczY2Q0NTkuanBnIiwiYnJhbmQiOiJyZXNlbSIsImVkaXRzIjp7InJvdGF0ZSI6bnVsbCwicmVzaXplIjp7IndpZHRoIjo4NDAsImhlaWdodCI6NjMwLCJmaXQiOiJjb3ZlciJ9fX0%3D) de [Linesco en PuntoPropiedad](https://www.puntopropiedad.com/inmueble/122e-c005-19640cf-5b8b392f50bb-7f6b) muestra dos remates entre las copas. Se usó el de la izquierda. Se distinguen la pared clara, una hilera de ventanas dobles oscuras, el eje gris continuo y otra hilera estrecha. El giro de la pared y los dos extremos del borde superior concuerdan con el costado hacia la carrera 49D de esta planta. Se usó la imagen únicamente como guía geométrica y cromática.

La [calibración del patio](villaPatio85.md) sitúa el ojo en (−3940,69, −1210,98) a cota 58,15 m del juego. La comparación usa 840 × 630 píxeles y campo vertical de 65,7°. Las posiciones se miden desde la esquina superior izquierda.

| Punto del costado | Foto, aprox. | Modelo |
| --- | --- | --- |
| Extremo izquierdo del remate | 211, 129 | 207, 129 |
| Extremo derecho del remate | 271, 141 | 273, 141 |
| Primeras tres ventanas dobles desde arriba | x ≈ 238, y ≈ 145, 157 y 169 | x ≈ 238, y ≈ 145, 158 y 171 |

El ajuste sitúa el remate a cota 92,33 m, unos 34,45 m sobre la cota del centro de la planta, con separación vertical de 2,685 m entre ventanas. Ambas medidas son estimaciones a partir de la misma foto. Se repite el motivo del costado por debajo de las copas. La composición de las caras restantes, los accesos, la marquesina y el jardín son aproximaciones. El nivel de evidencia es de detalle parcial.

## Comprobaciones

El destino `villa-equus` solo sustituye `osm_-16006_751936438`, antes con 6 m y sin número de pisos registrado. El anclaje (−3872,5, −1310,4) identifica exclusivamente esa planta. Los modos intermedio y detallado producen 133 y 219 instancias más el contorno extruido. La colisión se mantiene en la planta cartográfica.

Los tres rayos centrales de las vistas `costado`, `calle` y `desde-49d` alcanzaron el edificio a 31,58, 26,80 y 111,39 m respectivamente. Los tres ojos se sitúan fuera de las plantas vecinas. El rayo de la primera vista pasa 7,75 m por encima de la cubierta cartográfica de 751936434. Desde `villa-49d-85` con la vista `porteria` se comprobó la proyección de las ventanas sobre el modelo. Las pruebas se hicieron en Three.js con terreno y geometría del juego, sin comprobar el sombreado ni la vegetación final del navegador.

Cartografía de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL 1.0.

La cámara «Remate desde el patio de la 49D» utiliza un campo vertical de 30° para conservar la referencia de los edificios laterales. La posición del ojo y la dirección al remate se conservan. La comparación con la fotografía de la portería utiliza la cámara amplia de la vivienda, a 65,7°.

## Balcón alto hacia la 102

La [fotografía del balcón](https://cdn2.infocasas.com.uy/repo/img/672bf8d07f99a_infocdn__gr-venta-apartamento-villa-santos-1730934719-9043-5340jpeg.jpeg) aparece asociada al [anuncio 191654387 de FincaRaíz](https://www.fincaraiz.com.co/apartamento-en-venta-en-villa-santos-barranquilla/191654387). No consta aquí el apartamento de origen. El nombre y la placa de Soho 102 se leen desde la otra acera en las fotos reunidas en [villaDos.md](villaDos.md). En la [vista de la calle 103](https://cdn2.infocasas.com.uy/repo/img/6a0e07f99eea1_infocdn__97350-25-18795340jpeg.jpeg) de Danges también se ve, a la derecha, el costado pardo de Antilia y detrás el alzado escalonado de Soho. En la nueva foto se repiten las tres fachadas en ese orden y aparecen las cubiertas entre ellas y la cámara.

Se situó el [balcón de la 103](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-equus&vista=balcon-103) en la última planta de Equus. Las tres torres por sí solas no identifican una vivienda. El borde de la losa y la baranda convergen siguiendo la dirección de la arista de 13,05 m que va de (−13,19, 6,51) a (−0,49, 3,52) en el sistema local de la torre. A la izquierda de la foto se ve el retorno de la misma fachada bajo un peto gris. El ojo queda a unos 8,27 m del primer extremo y 0,51 m por fuera del plano del muro. La posición y el piso son hipótesis geométricas. No se atribuye el anuncio a un propietario o número de apartamento.

La cámara usa un origen de cota en (−3872,5, −1310,4), ojo en (−3869,910036, 32,737156, −1303,713519), rumbo 1,13593992 e inclinación 0,26432651 radianes. La imagen de 979 × 734 tiene dos márgenes blancos. Se tomaron 550 × 734 px útiles, con centro en (490, 367) y focal 298,42 px. El encuadre horizontal 0,92153534 reproduce ese recorte en una pantalla de la misma proporción. Una pantalla horizontal mostrará menos piso y techo.

Se ajustaron la posición en la terraza, el giro, la inclinación y la focal sobre las siluetas de Soho y Danges, las fugas de la baranda, el borde del piso y el techo, con cotas aproximadas para el balcón y la altura del ojo. Las ocho referencias más claras de las dos torres tienen un error RMS de 4,12 px. Estas mismas referencias intervinieron en el ajuste. La línea de cubierta de Antilia se reservó para el [contraste independiente de su altura](villaFrentes.md). Las [dos cubiertas próximas](villaCalle102.md) tampoco intervinieron.

Se modelaron la junta del piso claro, el cielo raso, dos tramos de vidrio verde, el peto blanco, el machón entre paños, un condensador y parte del mobiliario claro. La forma completa de las sillas y el cierre del extremo se estiman. Se conserva la fachada provisional bajo el balcón y la colisión de la planta baja.

### Prueba

Ejecutar `node source/barranquilla/norte/panoramaEquus.mjs`. Se evalúan los ocho puntos anteriores, cuatro puntos del borde de Antilia, trece rayos en la vista de balcón y 43 vistas próximas con ambos niveles de detalle. El rayo central del balcón pasa por encima del pasamanos hacia Soho. Para las cubiertas se omite el vidrio transparente, pero se conservan los montantes y el machón. Estas comprobaciones geométricas no reproducen el sombreado final ni la vegetación del navegador.

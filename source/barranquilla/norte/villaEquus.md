# Edificio Equus, Villa Santos

La planta [751936438](https://www.openstreetmap.org/way/751936438) sobre la calle 103 conserva sus seis lados y el quiebre hacia la calle. El remate blanco con banda gris se ve desde el patio de la 49D. El frente de la calle y la planta baja siguen pendientes de una imagen directa.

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

El destino `villa-equus` solo sustituye `osm_-16006_751936438`, antes con 6 m y sin número de pisos registrado. El anclaje (−3872,5, −1310,4) identifica exclusivamente esa planta. Los modos intermedio y detallado produjeron 101 y 129 instancias más el contorno extruido. La colisión se mantiene en la planta cartográfica.

Los tres rayos centrales de las vistas `costado`, `calle` y `desde-49d` alcanzaron el edificio a 31,58, 26,80 y 111,39 m respectivamente. Los tres ojos se sitúan fuera de las plantas vecinas. El rayo de la primera vista pasa 7,75 m por encima de la cubierta cartográfica de 751936434. Desde `villa-49d-85` con la vista `porteria` se comprobó la proyección de las ventanas sobre el modelo. Las pruebas se hicieron en Three.js con terreno y geometría del juego, sin comprobar el sombreado ni la vegetación final del navegador.

Cartografía de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL 1.0.

La cámara «Remate desde el patio de la 49D» utiliza un campo vertical de 30° para conservar la referencia de los edificios laterales. La posición del ojo y la dirección al remate se conservan. La comparación con la fotografía de la portería utiliza la cámara amplia de la vivienda, a 65,7°.

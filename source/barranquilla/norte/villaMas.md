# Sunset View en Villa Santos

La vista `villa-sunset-view` está en la carrera 49E, entre la calle 98A y la 99. [Waze](https://www.waze.com/es/live-map/directions/co/atlantico/barranquilla/edificio-sunset-view?to=place.ChIJh491FPkt9I4RHwgODlnl0m8) identifica el edificio en la carrera 49E #98A-52. La [ficha por dirección](https://valortotal.com.co/edificio/barranquilla/carrera-49e-98a-52) da once pisos y sesenta apartamentos repartidos en diez niveles. La [galería del apartamento en Sunset View](https://hotelandplace.com/es/hotel/acogedor-apartamento-en-exclusivo-barrio-de-barranquilla) recoge la misma dirección. Las fotos 7 y 8 de esa galería, archivos 516762169 y 516762127, muestran la fachada de la entrada desde dos ángulos.

La [planta 814815363 de OpenStreetMap](https://www.openstreetmap.org/way/814815363) carece de nombre en los datos del juego. Se asignó por su posición y altura. Es la única torre de once niveles en ese tramo de la carrera 49E. El centro está en 11.010012, −74.830754. La torre Sunset 100, en la calle 100 #48-34, tiene su propia vista a unos 274 metros.

## Alcance del modelo

Se conservaron los cambios de dirección de la planta, el frente retranqueado y la curvatura de la cara posterior mediante seis tramos por cara. El volumen principal mide 34,32 m, estimación de la capa base. Se nivelaron los pisos desde una sola cota para evitar escalones en las juntas.

En las fotos del acceso se distinguen el ala izquierda de ladrillo con ventanas altas y balcones de vidrio, una franja ancha de color carbón, paños blancos con antepechos mostaza y una pieza acanalada de tono tierra. La entrada de vidrio está protegida por una marquesina con tirantes y una cerca de lamas claras. Se omitió el texto que no se distingue en las fotos. La posición exacta del acceso, las proporciones, la repetición de las ventanas en los pisos altos del frente, el resto de la cara posterior y la cubierta son estimaciones. El modelo usa geometría propia y las fotos se consultan en el sitio original.

Se verificó en la malla del juego que `(-3361, -1107.5)` cae en una única planta sin modelo anterior y que la vista desde `(-3349, -1084)` queda libre a pie. El rayo de la cámara intercepta la fachada en el nivel de detalle alto. Se mantuvieron las once plantas. La vista `patio` permite ver el lado corto y las terrazas del extremo desde una posición elevada sobre la calle 99.

## Costado de la calle 99 y balcones del extremo

La [foto desde un balcón](https://cdn2.infocasas.com.uy/repo/img/682de8e278eb4_infocdn__ysp6dwcbdxvwdnvupykh6xekmixgqth20jdamihnjpg.jpg) del [anuncio 192424508 de Villa Santos](https://www.fincaraiz.com.co/apartamento-en-venta-en-villa-santos-barranquilla/192424508) muestra estos detalles en sus primeros 111 píxeles de ancho. La asociación al edificio se hizo por posición con el encuadre que se usó para [Monte Cassino](villaMonteCassino.md), [las casas frente a las gradas](villaGradas.md) y [los edificios de la pista](villaPareja.md). El anuncio sirve para consultar la panorámica. No acredita por sí solo el nombre de la torre que aparece al fondo.

En el sistema local de la pista se usó una cámara en (65, 90), altitud 94,25 m de juego, rumbo 0,37 radianes respecto a −v, inclinación hacia el suelo de 0,059 y focal de 458 píxeles sobre la foto de 1000 × 750. En la escala del juego, la proyección a cota 108 m atraviesa el centro de los pisos visibles.

| De izquierda a derecha | Intervalo x en la fotografía | Proyección en píxeles |
| --- | ---: | ---: |
| Cantos claros de las terrazas | 18–44 | 11–37 |
| Huecos angostos en el paño de ladrillo | 55–60 | Centro en 48 |
| Banda blanca del lado corto | 75–92 | 68–85 |
| Extremo de ladrillo hacia la 49E | 110–111 | 102 |

El desfase horizontal ronda ocho píxeles en ese extremo de la foto. En vertical la cubierta del modelo se proyecta unos veinte píxeles más abajo que la de la referencia. Se mantiene la cota anterior porque la posición y el ángulo de la cámara son aproximados. La distancia entre los pisos proyectados ronda nueve píxeles, comparable a la separación entre losas en la imagen. La forma de las barandas, su material, la profundidad de los vanos y los detalles tras el tejado de la casa vecina son aproximaciones. El color y las proporciones de los paños proceden del recorte. La foto no se carga en el navegador.

La prueba aislada con `tallerUrbano` produjo 371 instancias a media distancia y 1324 de cerca, sin coordenadas no finitas ni vértices en los edificios vecinos. El mínimo entre los vértices y el borde de la calzada fue 3,49 m. El rayo central de la cámara de patio llega al volumen a 41,73 m en ambas calidades. Se probaron además ocho puntos por piso en cuatro niveles. Desde esa vista se distinguen los vanos, la franja clara, el ladrillo y los planos de las barandas, cantos y puertas del fondo.

## Pendientes de verificación

[Villa Marisol](../miramar/VILLA_MARISOL.md) ya cuenta con imágenes de la entrada y las galerías. Para [Park 100](https://aptologia.com/inmueble/800019006334) hay galerías asociadas a inmuebles en venta. Queda por verificar que incluyan vistas exteriores que permitan modelar las porterías y las viviendas. Otras búsquedas de Villa Santos arrojaron direcciones o apartamentos, sin una imagen exterior que se pudiera relacionar con seguridad con la planta correspondiente. Se conservaron sus modelos de base.

## La piscina y la fachada del patio

La [vista nocturna](https://q-xx.bstatic.com/xdata/images/hotel/max500/518914185.jpg?a=2195102&k=202962a393f4e8e7e2a61a77ee13d60e5785cd80f475abe726e89b26e5807168&o=) en la [galería de la carrera 49E #98A-52](https://hu.planetofhotels.com/kolumbia/barranquilla/acogedor-apartamento-en-exclusivo-barrio-de-barranquilla-buenavista-sv) identifica dos zonas de agua con un paso entre ellas, piso claro, dos barandas, una banda rojiza exterior y dos tumbonas. Se distinguen la pared curva, los ventanales corridos, antepechos claros y ocres y el remate alto de ladrillo. La foto no muestra la calle ni la terraza completa. La ubicación en el lado largo opuesto al acceso, su cota de 3,92 m y la continuidad de los vanos en los niveles superiores son estimaciones. Se interpreta el paso como una pasarela. No se confirma la profundidad ni la conexión de las dos zonas bajo el paso.

La [vista alta](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-sunset-view&vista=piscina) se ajustó sobre la toma 518914185, de 225 × 500 píxeles. A esa relación de aspecto, los 83,72 grados de campo vertical base suben a 90,32 con la corrección para móviles. La siguiente comparación usa los extremos idealizados del borde de mosaico en la malla de cerca.

| Posición | Foto (x, y) | Modelo (x, y) |
| --- | --- | --- |
| Vaso corto, arranque izquierdo | 79, 467 | 79, 459 |
| Vaso corto, borde junto al jardín | 139, 472 | 139, 479 |
| Vaso largo, primer borde izquierdo | 102, 373 | 103, 371 |
| Vaso largo, borde del fondo | 176, 284 | 174, 281 |

Desde [el paso](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-sunset-view&vista=puente) se ven los dos pasamanos de la escalera de piscina y las tumbonas. La [vista hacia la torre](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-sunset-view&vista=ventanas) sigue la curva de la planta. Estas perspectivas sirven para examinar la reconstrucción. La posición de la cámara y los remates de la jardinera son aproximaciones. El relieve exterior no se ha cambiado. Se añadió el perímetro de colisión del podio y se conservaron las once plantas originales.

# Sunset View en Villa Santos

La vista `villa-sunset-view` está en la carrera 49E, entre la calle 98A y la 99. [Waze](https://www.waze.com/es/live-map/directions/co/atlantico/barranquilla/edificio-sunset-view?to=place.ChIJh491FPkt9I4RHwgODlnl0m8) identifica el edificio en la carrera 49E #98A-52. La [ficha por dirección](https://valortotal.com.co/edificio/barranquilla/carrera-49e-98a-52) da once pisos y sesenta apartamentos repartidos en diez niveles. La [galería del apartamento en Sunset View](https://hotelandplace.com/es/hotel/acogedor-apartamento-en-exclusivo-barrio-de-barranquilla) recoge la misma dirección. Las fotos 7 y 8 de esa galería, archivos 516762169 y 516762127, muestran la fachada de la entrada desde dos ángulos.

La [planta 814815363 de OpenStreetMap](https://www.openstreetmap.org/way/814815363) carece de nombre en los datos del juego. Se asignó por su posición y altura. Es la única torre de once niveles en ese tramo de la carrera 49E. El centro está en 11.010012, −74.830754. La torre Sunset 100, en la calle 100 #48-34, tiene su propia vista a unos 274 metros.

## Alcance del modelo

Se conservaron los cambios de dirección de la planta, el frente retranqueado y la curvatura de la cara posterior mediante seis tramos por cara. El volumen principal mide 34,32 m, estimación de la capa base. Se nivelaron los pisos desde una sola cota para evitar escalones en las juntas.

En las fotos del acceso se distinguen el ala izquierda de ladrillo con ventanas altas y balcones de vidrio, una franja ancha de color carbón, paños blancos con antepechos mostaza y una pieza acanalada de tono tierra. La entrada de vidrio está protegida por una marquesina con tirantes y una cerca de lamas claras. El texto del muro se incorporó al cotejar un acercamiento del directorio con las dos vistas del alojamiento. La posición exacta del acceso, las proporciones, la repetición de las ventanas en los pisos altos del frente, el resto de la cara posterior y la cubierta son estimaciones. El modelo usa geometría propia y las fotos se consultan en el sitio original.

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

[Villa Marisol](../miramar/VILLA_MARISOL.md) ya cuenta con imágenes de la entrada y las galerías. Para [Park 100](https://aptologia.com/inmueble/800019006334) hay galerías asociadas a inmuebles en venta. Queda por verificar que incluyan vistas exteriores que permitan modelar las porterías y las viviendas. Otras búsquedas de Villa Santos arrojaron direcciones o apartamentos, sin una imagen exterior que se pudiera relacionar con seguridad con la planta correspondiente. Las referencias actualizadas de esos inmuebles se llevan en sus fichas individuales.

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

## Apartamento y terraza en la fachada del patio

La [galería de Imnobi 60775d54](https://imnobi.com/propiedades/venta/apartamento/barranquilla/apartamento-3-habitaciones-villa-santos-barranquilla-60775d54), publicada el 2 de julio de 2026, identifica directamente a Sunset View en Villa Santos, con tres habitaciones y 115 m². El anuncio permite atribuir los acabados a un apartamento del edificio. Omite la planta y la orientación exacta. También queda pendiente identificar los bloques visibles al fondo. Las fotos se han usado como referencia visual, sin descargarlas en el juego.

| Vista de `villa-sunset-view` | Imágenes del anuncio | Elementos reconstruidos |
| --- | --- | --- |
| [Sala](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-sunset-view&vista=sala-view) | [1](https://cdn2.infocasas.com.uy/repo/img/6a46bdbb2776b_infocdn__8opuksmmimypzllbxzbhaxgtpfiuxku7zujbjjvbjpg.jpg) y [2](https://cdn2.infocasas.com.uy/repo/img/6a46bdbb26f7f_infocdn__b7d7bo2w0cnpmaodvhruvenmmrspo1vwudmemsihjpg.jpg) | Equipo de aire sobre la pared de la izquierda, zócalos, enchufes, baldosa clara, luz empotrada, dos hojas de aluminio y baranda de vidrio. |
| [Balcón](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-sunset-view&vista=terraza-view) | [3](https://cdn2.infocasas.com.uy/repo/img/6a46bdbb26a18_infocdn__0emthshdfbom0y4fuypwvdq5iq3v3du3uyq0ddkbjpg.jpg) | Segunda corredera, piso azul grisáceo, juntas de ladrillo, panel vegetal con flores y baranda. |
| [Cocina](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-sunset-view&vista=cocina-view) | [4](https://cdn2.infocasas.com.uy/repo/img/6a46bdbb3d738_infocdn__iye3ke4i0jnnwvt6bc76xglsszwlxccvrrsgvwaljpg.jpg), [5](https://cdn2.infocasas.com.uy/repo/img/6a46bdbb23cbd_infocdn__3kystangnq5thxktobaw3brfmyspq07l0lzszzxujpg.jpg), [7](https://cdn2.infocasas.com.uy/repo/img/6a46bdbade7f6_infocdn__vnpcmrr9xydgpnzuxat1slcvdvv1fyca2yogrry4jpg.jpg) y [8](https://cdn2.infocasas.com.uy/repo/img/6a46bdbb3d764_infocdn__zudyhk0vmfyuv7bdyrav2o1hszvowqdp60pwj9lvjpg.jpg) | Barra oscura, horno, campana, dos puertas de vidrio, estufa, lavaplatos, alacenas y divisor de listones claros. |

Se eligió un apartamento del extremo de la calle 99, con una terraza continua de unos 7,5 m en la malla previa. La rasante de 22,16 m corresponde a la séptima hilera de balcones sobre el podio. Son decisiones de encaje para mostrar las dependencias visibles. El orden de las habitaciones, las cotas, el ancho de las puertas y el pasillo son estimados. El juego mantiene las otras nueve hileras, las colisiones y el contorno de la torre. Las perspectivas permiten mirar el interior sin abrir un acceso peatonal ficticio ni replicar el apartamento en los otros 59.

[La prueba de vistas](villaTerrazaView.mjs) reconstruye ambas calidades, mide siete ejes de cámara y comprueba la línea visual hacia siete piezas en la malla cercana. Antes de ajustar la entrada, la prueba aislada registró 465 instancias en distancia media y 1932 de cerca. El primer contacto del rayo central a corta distancia ocurre a 5,92 m en sala, 2,80 m junto al balcón y 3,80 m en cocina. La prueba usa Three.js, el relieve del proyecto y el módulo de Sunset View por separado.

## Acceso de la carrera 49E y piscina de día

La [cuarta foto del directorio](https://cl.theinformationspot.com/c/barranquilla/edificio-de-apartamentos/edificio-sunset-view) muestra de cerca la [placa de la 49E #98A-52](https://lh5.googleusercontent.com/p/AF1QipNXBSMKM5Ln6Zoy4RakcT0r8rAGpBa2eiCnfawF=w144-h144-k-no-p). Se reconocen el sol y las aves, las dos ondas azules, la dirección, el paño gris, el borde del muro de ladrillo, las lamas blancas y el pasamanos oblicuo. La primera imagen de esa ficha muestra un cartel de venta con una ilustración del proyecto. Se descartó para el alzado construido.

Dos perspectivas de [Hoteles Barranquilla](https://en.hotelesbarranquilla.co/acogedor-apartamento-en-exclusivo-barrio-de-barranquilla-buenavista-sunset-view) permiten comprobar la posición de la placa respecto a la puerta. En ellas coinciden el balcón con flores, la portería azul, la cancelería, el escalón de la marquesina blanca frente al dintel gris y los dos tensores oscuros. La segunda vista permite localizar las columnas redondas y las bandas mostaza a ambos lados de un paño de ladrillo. Se usaron los intervalos visibles entre columnas para corregir la modulación de los pisos. La parte alta y el extremo de la torre fuera de encuadre se repiten por analogía. La cota de los pasamanos, la escala del logotipo, la altura variable de la verja y la vegetación del jardín se estimaron.

La vista de día de la piscina confirma dos tumbonas con una sombrilla recogida, el salvavidas, el pretil de ladrillo y su cubierta oscura con un quiebre en planta. Permitió corregir la posición de la escalera con respecto al ancho de la piscina. Se conservaron los vasos, la cota de la terraza, los sólidos de colisión y las vistas nocturnas.

La [prueba de Three.js](villaTerrazaView.mjs) compara las proyecciones en reproducciones cuadradas de 512 × 512 píxeles. El error es la raíz de la media de las distancias al cuadrado entre cada marca y su proyección. Las cámaras se ajustaron sobre esas mismas marcas. La comparación cuantifica el encuadre, sin garantizar las medidas del edificio.

| Cámara | Fotografía | Marcas | Error en píxeles |
| --- | --- | ---: | ---: |
| [Portería](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-sunset-view&vista=porteria) | [516762169](https://q-xx.bstatic.com/xdata/images/hotel/768x768/516762169.jpg?k=cfab4b68d11487571a4a89ad1b3982b1e5af20e1fdde4fe0b66d3381cb8de1de&o=) | 32 | 17,69 |
| [Marquesina](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-sunset-view&vista=marquesina) | [516762127](https://q-xx.bstatic.com/xdata/images/hotel/768x768/516762127.jpg?k=4b53f0f7295862dbea5ef7b6ec9cb7f3340db70f3701e0f7506831dd1037cc30&o=) | 19 | 14,30 |
| [Patio de día](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-sunset-view&vista=patio-dia) | [518914201](https://q-xx.bstatic.com/xdata/images/hotel/768x768/518914201.jpg?k=6c08e174de1eb02c326432547c09f6b7ad4204a2452e5c5a11976d86caef8ff6&o=) | 11 | 18,12 |

En el modelo cercano hay contacto a menos de 39 cm del punto de control en los 62 rayos. En la vista de llegada se comprobaron por separado los centros del sol, las letras y la dirección. Las diez vistas conservan línea de visión en ambas calidades. El conteo de la torre con sus patios y el primer apartamento es de 530 instancias medias y 1893 de cerca. Las fotografías se consultan en los enlaces originales.

## Salones de juegos y entrenamiento

La [galería de la carrera 49E #98A-52](https://hu.planetofhotels.com/kolumbia/barranquilla/acogedor-apartamento-en-exclusivo-barrio-de-barranquilla-buenavista-sv) agrupa dos fotografías en formato horizontal a continuación de la vista nocturna del agua. Son las imágenes 28 y 29 en esa versión de la ficha. Sus identificadores permiten distinguirlas si cambia el orden.

| Vista | Foto | Rasgos usados |
| --- | --- | --- |
| [Salón de juegos](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-sunset-view&vista=juegos) | [516762176](https://q-xx.bstatic.com/xdata/images/hotel/max500/516762176.jpg?a=2195102&k=f391ad523b5f3242425744348999cab06c6b37400d08af7dadeb082db1a21263&o=) | Mesa azul con cantonera roja y red, mesa de billar, tacos apoyados en el rincón, vigas, tuberías, luminarias colgantes y soporte de pantalla. |
| [Gimnasio](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-sunset-view&vista=gimnasio) | [516762180](https://q-xx.bstatic.com/xdata/images/hotel/max500/516762180.jpg?a=2195102&k=f384530c5ff1f431d96596fe69468a45fb15bef29c1e8127981a70dd347f8555&o=) | Baldosas oscuras, columna entre las ventanas, banco y barra, saco suspendido, trampolín y tres equipos de ejercicio. |

Las fotos documentan dos espacios comunes del alojamiento. La posición dentro del edificio sigue pendiente de verificación. Para esta reconstrucción se abrieron dos salas en la franja inferior del ala de ladrillo al lado de la entrada, donde se distingue desde fuera al menos un vano dividido en paños. La separación de los cuartos, la cota de 52 cm respecto a la base del modelo, el segundo ventanal, los equipos parcialmente ocultos y las zonas posteriores se han estimado. Se conservaron la envolvente general y las colisiones, con acceso visual por cámara.

La [prueba](villaTerrazaView.mjs) coteja 14 marcas de cada interior en la malla de cerca. En copias de 500 por 333 píxeles da 8,92 px de error RMS en juegos y 6,36 px en el gimnasio. El primer contacto de cada rayo se encuentra a menos de 25 cm de su marca. En vertical a 390 por 844 quedan visibles las mesas y los aparatos. El extremo de la columna de la derecha del gimnasio se recorta. Las doce vistas tienen el centro despejado a ambas distancias. La torre completa con las dos salas pasa a 530 instancias a distancia media y 1927 de cerca.

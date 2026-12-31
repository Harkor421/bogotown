# Buenavista, La Castellana y el borde de Palmas del Río

El recorrido une nueve conjuntos en el entorno de la calle 99. Modelamos el exterior sobre 66 plantas de [OpenStreetMap](https://www.openstreetmap.org/copyright) incluidas en la cartografía del juego. La ficha de cada conjunto enlaza una foto externa o la galería de su autor. El juego no descarga esas imágenes al generar la escena.

Se dibujan volúmenes, ventanas, barandas, cubiertas, accesos y jardines con geometría propia. Se estimaron las alturas en metros, la profundidad de los balcones, la modulación de huecos, los colores y las caras que no aparecen en las fotos. Las colisiones usan las plantas originales y una zona adicional para cada portería. Los jardines y las escaleras son decorativos. Las viviendas no tienen interiores.

## Referencias y alcance

| Parámetro `lugar` | Conjunto OSM | Plantas OSM | Qué se tomó de las fuentes |
| --- | --- | --- | --- |
| `buena-balcones` | 683336617 | 683336615 y 683336616 | [Balcones del Parque](https://images.wasi.co/inmuebles/b_balcones_del_parque_apartament_1755468720-9139_3753.jpeg), dos ejes de ladrillo, franja de ventanas entre montantes claros, parapetos, ingreso con vidrio y puertas de dos hojas. [21 niveles](https://valortotal.com.co/edificio/barranquilla/conjunto-balcones-del-parque), incluida la base. Ver [vestíbulo y jardín](balconesParque.md). |
| `buena-palmetto` | 521570725 | 682888719 y 682888720 | [Palmetto Towers](https://cdn2.infocasas.com.uy/repo/img/68d6b9f140775_infocdn__gr36522320250926100620jpeg.jpeg), alas blancas enfrentadas, ventanas sobre bandas de color arena, balcones en el borde exterior, marquesina con pérgola y rótulo lateral en piedra. [Frente oblicuo](https://www-img-cc.s3.amazonaws.com/inmuebles/images/3550251/ffe176365544769_plana.jpeg). Véase [la corrección de la portería y el patio](palmettoPatio.md). Se representan [18 plantas de vivienda](https://valortotal.com.co/edificio/barranquilla/edificio-palmetto-towers) más el acceso. |
| `buena-portobelo` | 696277616 | 682888716 a 682888718 | [Obycon](https://obycon.com/portfolio/portobelo/) documenta tres torres de 16 pisos. Se reprodujeron sus balcones dobles, el cuerpo central en contraste, los vanos estrechos, el portal de escaleras y su marquesina blanca. El tercer anclaje se desplazó dentro del puente de la H, ya que el centro de la caja cae en un patio. Ver [la entrada y los dos cuerpos visibles desde la calle 99](portobelo.md). |
| `buena-allegro` | 1270139178 | 682888721 y 682888722 | [Templado](https://www.templadosa.com/portfolio_item/allegro/) muestra el núcleo de ladrillo, las ranuras verticales, las placas blancas y las barandas de vidrio. [19 niveles](https://valortotal.com.co/edificio/barranquilla/edificio-allegro). La planta baja se interpretó a partir de la paleta del edificio. |
| `buena-murano` | 696277617 | 707048363 y 707048364 | [Talento Inmobiliario](https://talentoinmobiliario.com/project/murano-etapa-2/) muestra el frente longitudinal ocre, las aristas claras y la baranda verde sobre el acceso. [Tres torres de 17 niveles](https://valortotal.com.co/edificio/barranquilla/edificio-murano). En la segunda huella en L se separan los dos brazos. La foto documenta la obra en curso y se extrapolaron sus paños terminados. |
| `buena-brizzo` | 677562758 | 682830843 a 682830845 | La [foto de acceso](https://www-img-cc.s3.amazonaws.com/inmuebles/images/3520337/fb176186757314_plana.jpeg) y la [vista de la caseta](https://images.trvl-media.com/lodging/35000000/34760000/34758300/34758245/2b89a128.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575) muestran **Brizo** con una sola z, calle 99 n.º 58-46, lucernarios con lamas y torres de ladrillo claro y estuco blanco. La clave mantiene la grafía de la base. Se usó la altura aproximada de la torre 682830844 para las tres. Difiere de los nueve niveles que agrupa [esta ficha](https://valortotal.com.co/edificio/barranquilla/edificio-brizzo). |
| `buena-alameda` | 677562759 | 682481205 | [Alameda Campestre](https://caracoltv.brightspotcdn.com/dims4/default/c7d25b9/2147483647/strip/true/crop/1280x720%2B0%2B0/resize/1280x720%21/format/webp/quality/75/?url=https%3A%2F%2Fcaracol-brightspot.s3.us-west-2.amazonaws.com%2F88%2F22%2Fc14c1efb44d5b0d29aaa9cee2e75%2Fconjunto-con-fraudes-de-energia.jpg), [ocho niveles](https://valortotal.com.co/edificio/barranquilla/conjunto-residencial-alameda-campestre). El cuerpo largo tiene paños amarillos, terrazas horizontales y un retranqueo final. La foto muestra un monolito con el nombre en dos líneas a la izquierda de la entrada y una reja de metal blanco junto a las palmeras. La [portería con el número 98-90](buenaEste.md) ocupa la huella 706183746. La recepción se dibuja únicamente sobre esa planta. |
| `buena-toledo` | 677562760 | 682830840 y 682830841 | La [foto de Toledo](https://cdn2.infocasas.com.uy/repo/img/69ae241c0ad8d_infocdn__gr71325920260308074324jpeg.jpeg) muestra la dirección en la carrera 58, n.º 98-71, junto a la puerta azul, el volumen de piedra y las gradas. El [proyecto](https://www.slideserve.com/ardice/toledo-apartamentos-calles-98-99-cra-57-58-norte-barranquilla) indica dos torres de 17 plantas. La modulación de la parte alta es aproximada. |
| `buena-reserva` | 490951145 | 46 viviendas y tres anexos | La [foto del acceso](https://cdn2.infocasas.com.uy/repo/img/6aeb554f4acf6_infocdn__lpbe51nvdqp5qh8hyknb6kqn02l2ysv2srumqgifpng.png) muestra la placa de piedra junto al pórtico de dos alturas. La [ficha de Reserva de San Bernardo](reservaSanBernardo.md) relaciona las fotos de la casa, el patio y la piscina con las plantas utilizadas. |

**Identificación de las casas.** El anuncio de la carrera 52 #99A-168 muestra un frente blanco con garaje doble y una tercera planta retirada. Se adaptó esa tipología a las esquinas de cada huella. Siguen pendientes la identificación de cada casa por número y las vistas completas de los tres anexos.

## Dos accesos sobre la calle 99 y un frente en la carrera 58

El [contorno 677562758](https://www.openstreetmap.org/way/677562758) reúne dos grupos distintos de tres torres. El pórtico de Brizo se ajustó al pabellón alargado [682830838](https://www.openstreetmap.org/way/682830838), a unos 50 m del extremo del frente hacia la carrera 58. El [plano urbanístico de Altos de Bonavista](https://image3.slideserve.com/6495905/slide6-l.jpg) ayuda a separar sus tres torres estrechas. El acceso de Altos de Bonavista, se describe en [buenaDos.md](buenaDos.md). La posición de ambos pórticos se estima por las plantas, el orden de las torres y las placas visibles. La cartografía agrupa ambos en un único polígono y el punto de acceso anterior quedaba entre los dos.

Los archivos `buenaFotos.js` y `buenaDos.js` funcionan en conjunto. El primero recorta el perímetro genérico de la manzana para evitar paredes superpuestas a las entradas. El segundo instala la reja intermedia adaptada a la pendiente. La colisión del perímetro se conserva.

### Brizo y el acceso a la plazoleta

La [foto de la entrada en Templados](https://web-templado.s3.us-east-1.amazonaws.com/proyectos/20.webp), incluida como «Brizzo» en su [galería](https://templadosa.com/proyectos), permite leer la placa, los tres lucernarios y las bancas de perfiles curvos. Se incorporaron la isleta de vegetación, el lector oscuro y el foco bajo junto al carril. Sus medidas se estiman a partir de la altura de los bancos. Los arcos de las bancas y el aparejo de la pilastra se conservan en el [módulo del pabellón](buenaEste.md). La [revisión de Bonavista](buenaDos.md) explica qué alzado se reconoce detrás de la marquesina.

La [galería de alojamiento](https://www.vrbo.com/es-mx/propiedad/p7601204) enlaza el [acceso del 58-46](https://images.trvl-media.com/lodging/35000000/34760000/34758300/34758245/2b89a128.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575), la [vista de la plazoleta](https://images.trvl-media.com/lodging/35000000/34760000/34758300/34758245/39978a53.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575) y la [vista desde la piscina](https://images.trvl-media.com/lodging/35000000/34760000/34758300/34758245/8c62aca8.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575). Los balcones quedan divididos por un paño blanco hasta el borde de la losa. El modelo distingue la parte baja maciza, el vidrio, las rejillas, la segunda fila de ventanas horizontales estrechas y la visera sobre el zócalo oscuro. El ladrillo continúa por los extremos de las alas. Se repite este patrón en las tres torres. Las imágenes no resuelven el número de ventanas de todas sus caras ni la correspondencia entre la pérgola y la planta catastral 288809. La [vista amplia desde el balcón](brizoPatio.md) sitúa el corredor cubierto junto al vaso y permite separar esa pieza de la superficie oriental.

La [foto tomada desde el octavo piso](https://cdn2.infocasas.com.uy/repo/img/6a5fa5c5b9c3a_infocdn__gr-arriendo-apartamento-buenavist-1784644440-9337-9504jpeg.jpeg) y la [vista de la misma terraza en sentido contrario](https://cdn2.infocasas.com.uy/repo/img/6a5fa5c66a357_infocdn__gr-arriendo-apartamento-buenavist-1784644443-816-9539jpeg.jpeg) pertenecen al [anuncio de la calle 99 n.º 58-46](https://co.inmuebles.eu.org/propiedad/2174404-apartamento-en-arriendo-en-riomar-barranquilla). El [contraste de la vista hacia Bonavista](buenaDos.md#vista-del-reverso-desde-un-balcón-de-brizo) sitúa la cámara en la torre occidental de Brizo.

Para comprobar la orientación se proyectaron los vértices de las alas sobre su eje largo con los ángulos iniciales de 2,70 y 2,84 radianes. En las plantas [682830843](https://www.openstreetmap.org/way/682830843) y [682830844](https://www.openstreetmap.org/way/682830844), la unión estrecha entre ambas alas se extiende aproximadamente desde −2,9 m hasta +8,0 m respecto al centro. En [682830845](https://www.openstreetmap.org/way/682830845) va de −5,7 m a +2,5 m. Se giró solo este último modelo media vuelta para que el núcleo quede del lado opuesto. La posición de la cámara deducida de las torres de enfrente cae entonces en el balcón, en las coordenadas locales aproximadas −5,95 y −11,22 m. El centro de la huella, la entrada, la altura y la colisión exterior se conservan. El ancho exacto del cuello y el fondo de los balcones siguen aproximados.

### Toledo

La fotografía de Toledo enlazada en la tabla permitió afinar el escudo, las gradas de borde oscuro, los pasamanos paralelos a la derecha, la forma de la puerta y las ventanas del control y el aparejo de piedra. Se mantuvieron los 52,62 m del cuerpo de cada torre. La [ficha catastral de Toledo](https://valortotal.com.co/edificio/barranquilla/conjunto-residencial-toledo) informa de dieciocho pisos en total y muestra apartamentos en diecisiete niveles. Se sigue el proyecto de diecisiete plantas para la modulación visible. No hay una medición de altura de fachada.

## Prueba

Desde la raíz se ejecuta `node source/barranquilla/norte/buenaFotos.mjs`. La prueba contrasta cada planta con su contorno, su identificador y el reemplazo registrado en el motor. Genera ambos niveles de detalle, comprueba matrices finitas, cuenta instancias y valida que la llegada peatonal esté libre. Para cada destino se comparan tres rayos de Three.js en el modelo aislado y en la capa completa de sectores. También se comprueba si una planta ajena corta la visual. Se excluyen del ensayo los vehículos en movimiento y los efectos de posprocesado. Los tiempos que imprime son de construcción de mallas en Node, no mediciones de cuadros por segundo.


Las 27 visuales se complementan con 85 rayos hacia 17 paños de texto. Se contrastan el centro y cuatro puntos cercanos a las esquinas para detectar, por ejemplo, barandas o una marquesina delante de la placa. En Toledo, Brizo y Reserva de San Bernardo se comprueba además la visual hasta los rótulos frente al resto de la capa de sectores y el encuadre en proporción vertical de 9 a 19,5. Esta comprobación geométrica no mide la legibilidad tipográfica en un teléfono. Brizo aporta 3917 instancias cercanas y 1292 intermedias, sin contar el módulo específico de la [terraza oriental](brizoPatio.md). Sus tres rayos de calle alcanzan el conjunto a 29,0, 110,5 y 120 m.

## Revisión del frente de Alameda Campestre

La toma de Blu Radio se contrastó con la [vista nocturna del acceso de El Heraldo](https://www.elheraldo.co/resizer/v2/JSVUXBQP2JCWJMVSECWOFBJK3Y.jpeg?auth=fa7a619bc5798f9168856333fba5f321e3c514c5fcc8883c1b00d0702807393d&height=675&quality=70&smart=true&width=1200). En el eje de la reja el primer carril pasa cerca de 0 m y el segundo a 20 m. El centro de la planta de recepción queda a 13,32 m hacia la derecha y 4,90 m hacia dentro. Se ajustó el corte de la reja automática para dar cabida a los dos ramales. El monolito y el tramo de reja tienen colisión propia. Se eliminó el volumen de colisión de la recepción duplicada sin modificar el contorno de la propiedad.

Esta vista conserva los dos rótulos del frente. Los tres rayos de cámara alcanzaron superficies del conjunto a 34,5, 34,1 y 39,2 m en la comprobación local de Alameda con terreno, cierres y pabellón. La primera sustitución del frente dejó 1 012 instancias cercanas y 309 intermedias en `buena-alameda`. Los recuentos de la [portería](buenaEste.md) se llevan aparte.

## Alameda Campestre · Acceso a la galería del patio

El destino `buena-alameda-rampa` mira desde la vía peatonal hacia el costado de la huella 682481205. En la [foto del acceso](https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzL2dyMTE1NTk2MTQyMDI2MDgwNjAzMTU1My5qcGciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjEyMDAsIndpdGhvdXRFbmxhcmdlbWVudCI6dHJ1ZX0sInRvRm9ybWF0Ijoid2VicCJ9fQ%3D%3D) se distinguen las ventanas del costado, la franja amarilla, el pasillo con tres barras horizontales, las unidades exteriores y el testero blanco. El cuerpo corto se retranquea 5,9 m respecto al largo. La marquesina y las jardineras pertenecen al módulo [buenaAnexos](buenaAnexos.md). La [foto 6 de la galería](https://colombia.mercad.net/aviso/apartamento-para-alquiler-en-boulevard-de-buenavista) muestra la baranda de vidrio apoyada en un murete claro y el pasamanos. La repetición de estos elementos a lo largo del bloque se estima. Se conservan las ocho plantas y 25,14 m de altura de juego.

Las cámaras del vestíbulo, la rampa, la piscina y el pabellón comparten las mismas mallas. En la prueba de la rampa cuatro rayos llegan a la fachada a distancias entre 14,22 y 18,69 m.

## Balcón hacia Altos de Bonavista

La vista `buena-brizzo&vista=balcon` usa la [fotografía de la logia](https://cdn2.infocasas.com.uy/repo/img/6a5fa5c5b9c3a_infocdn__gr-arriendo-apartamento-buenavist-1784644440-9337-9504jpeg.jpeg) como referencia para el murete opaco, la división vertical, el vidrio, los muebles y la parrilla. Para encuadrarla se compararon las aristas de las torres de [Altos de Bonavista](buenaDos.md) con la foto de la sala exterior. El campo vertical del juego es de 86° en horizontal. La posición del ojo se ajusta a la altura de la baranda de la planta representada y se retrasa unos 38 cm hacia el ventanal. Los muebles aparecen únicamente en ese balcón del conjunto. La planta, su ocupación y el tamaño del mobiliario son interpretaciones visuales. No se identifica un apartamento particular.

La referencia permite comprobar el orden de las torres al mirar desde Brizo. El encuadre exacto varía al girar el teléfono. Al salir de la vista se regresa al acceso habitual de la calle 99.

### Brizo · Plazoleta interior

La visita `buena-brizzo&vista=plazoleta` parte de una posición elevada frente a los balcones. La [foto de la plazoleta](https://images.trvl-media.com/lodging/35000000/34760000/34758300/34758245/39978a53.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575) en la [galería del alojamiento](https://www.vrbo.com/es-mx/propiedad/p7601204) permite distinguir tres jardineras con talud de concreto gris, una franja de piedras blancas, plantas bajas, una banca anclada al lado corto y bordes de adoquín de dos tonos. Junto al bloque hay vegetación en un zócalo de ladrillo, pasamanos y una visera sobre el primer piso. Se usó la foto solo como referencia. El juego crea la textura a partir de los colores del pavimento y de las áreas plantadas.

**Ubicación estimada**. La foto carece de un rótulo de la torre. Se compararon las proyecciones de las tres plantas en H desde los dos lados largos. La franja al interior de [682830843](https://www.openstreetmap.org/way/682830843) admite la plaza sin invadir las torres, la caseta ni la planta catastral 288809. Tiene a la izquierda una cara corta de ladrillo y a la derecha el segundo bloque del mismo frente. Se eligió esa ala como hipótesis. Las torres del fondo no bastan para identificar sin ambigüedad un punto de cámara real. La [fotografía amplia](brizoPatio.md) permite situar el corredor cubierto junto al vaso, lejos de 288809.

En [brizoPlazoleta.js](../../../dist/barranquilla/brizoPlazoleta.js) se coloca el origen en el centro de la torre. El rectángulo de 31,70 por 17,70 m se extiende hasta la pérgola y el agua. El pavimento sigue la pendiente en 445 celdas con una separación de 6,4 cm sobre el terreno en los vértices. La banca y las jardineras tienen límites de colisión independientes. Se deja un paso al centro de la fachada. Las medidas, los colores precisos, las especies de plantas y el reparto de los accesos son aproximaciones.

La [prueba](buenaFotos.mjs) verifica los 1780 vértices del pavimento inicial y su ampliación contra la cota, el contorno de la urbanización y las demás plantas. Se comprueban también la orientación de las caras, los límites de la textura, el paso central con radio de 70 cm, la altura de los obstáculos y la posición de dos jardineras en pantalla vertical.

### Pisos representados en las fachadas

La columna de pisos del inventario y la modulación de las siluetas usan el cuerpo construido en el juego, incluida la base. Se contrastó el número de bandas de ventanas o balcones de las siguientes torres en los módulos de modelado. Los registros son medidas del modelo, sin valor catastral.

| Edificio | Cuerpos | Niveles por cuerpo |
| --- | ---: | ---: |
| Soho 102 | 1 | 12 |
| Stilo K47 | 1 | 6 |
| Luxor | 1 | 9 |
| Gaia | 1 | 12 |
| Valle Real y Bariloche | 2 | 5 |
| Vivace y Duville | 5 | 17 |
| Wynwood | 1 | 8 |
| Santillana | 2 | 18 |
| Balcones del Parque | 2 | 21 |
| Brizo | 3 | 16 |
| Toledo | 2 | 17 |

En Gaia se ven once módulos sobre el acceso y en Luxor ocho. Antes el inventario conservaba las estimaciones iniciales de 20 y 16, respectivamente. Se coteja el resultado de las 13 fichas en [prueba_inventario.mjs](prueba_inventario.mjs) y la altura de cada cuerpo en [prueba_volumenes.mjs](prueba_volumenes.mjs).

### Brizo desde el separador de la 99

La [ficha de la calle 99 #58-46](https://cl.theinformationspot.com/c/barranquilla/edificio-de-apartamentos/edificio-brizzo) aporta cinco vistas exteriores. La imagen principal se usó para ubicar el frente. Las cuatro miniaturas sirven para distinguir la forma de los apoyos, el jardín y las torres.

- [Calle 99 y reja de Brizo](https://lh5.googleusercontent.com/p/AF1QipNPAI_DF-pqmDNrd6Q5egz5XySj3BcBnRCZJQA-=w640-k-no)
- [Apoyos y óculos](https://lh5.googleusercontent.com/p/AF1QipNIIcBgO_dItOXZcRTWjW6m5s8f0ryIwCLunsSD=w144-h144-k-no-p)
- [Jardín del acceso](https://lh5.googleusercontent.com/p/AF1QipMsWDySkI7LfJGe4z5WSvRFyghaHYf9jAHkRbYq=w144-h144-k-no-p)
- [Logias sobre el pórtico](https://lh5.googleusercontent.com/p/AF1QipM5NzWix1eUXQ-ZLRTdDFtptJRuzUSVa8KUPVJL=w144-h144-k-no-p)
- [Esquina de ladrillo](https://lh5.googleusercontent.com/p/AF1QipOJfHWGwcNgwpp53yynPGFh_8BM2p7Qi-gkybLw=w144-h144-k-no-p)

El rótulo queda a la derecha del centro geométrico del pabellón. El nuevo eje se estimó por la posición de los remates en la torre de fondo, la fachada ciega del bloque delantero y la placa. Se mantienen los centros de las tres torres y la planta del pabellón. El paño de ladrillo que da al cerramiento sobresale en dos planos. El cambio afecta al testero del bloque 682830845 y al extremo visible de 682830844. La esquina opuesta y los vanos de las caras interiores requieren más tomas.

La cubierta tiene tres aberturas circulares con lamas. La de la izquierda aparece parcialmente detrás de la vegetación en la imagen de Templados. La prueba [brizo99.mjs](brizo99.mjs) comprueba que se pueda ver hacia arriba por cada abertura de la losa y que exista borde a ambos lados de la transición. El lector, la cabina de vidrio, las dos bancas y el extremo de la reja sirven de referencias para las cámaras. La posición del pórtico, los árboles, las dimensiones y el ritmo de los barrotes siguen siendo estimaciones.

| Encuadre | Resolución fotográfica | Marcas | Error cuadrático medio |
| --- | --- | ---: | ---: |
| [Otra acera](../../../dist/barranquilla/index.html?idioma=es&lugar=buena-brizzo&vista=calle-99) | 576 × 768 | 13 | 8,77 px |
| [Lucernarios](../../../dist/barranquilla/index.html?idioma=es&lugar=buena-brizzo&vista=lucernarios) | 640 × 960 | 16 | 10,77 px |

Los errores se miden sobre los puntos utilizados para ajustar la cámara. Las posiciones no son un levantamiento topográfico. La [vista de la reja](../../../dist/barranquilla/index.html?idioma=es&lugar=buena-brizzo&vista=reja) es un acercamiento adicional sin medición fotográfica. Los tres ángulos se prueban con la caseta, Brizo y Altos de Bonavista en dos niveles de detalle. En Palmetto se ajustó la dirección de llegada para encuadrar el acceso y la torre izquierda a la vez.

## Brizo visto desde la calle 98

[Encuadre en el juego](../../../dist/barranquilla/index.html?idioma=es&lugar=buena-brizzo&vista=calle-98) · [Fotografía vertical de referencia](https://lh5.googleusercontent.com/p/AF1QipP8q7t5Us9j3RAlCUQWdGZpXROfTRRx_fAlsbaZ=w1080-k-no) · [Galería de procedencia](https://cl.theinformationspot.com/c/barranquilla/edificio-de-apartamentos/edificio-altos-de-bonavista)

La galería está catalogada como Altos de Bonavista. La atribución a Brizo procede de la comparación de la imagen con las plantas y la perspectiva desde la acera opuesta. La ficha de [Buenavista en ValorTotal](https://valortotal.com.co/barrio/barranquilla/buenavista) registra el edificio como Brizzo en la calle 99 #58-46. El encuadre muestra el extremo de la manzana opuesto a esa dirección.

| Huella | Identificación en la foto | Alcance |
| --- | --- | --- |
| [682830843](https://www.openstreetmap.org/way/682830843) | Torre izquierda, con dos planos de arcilla a cada lado de la ranura y balcones que se alejan hacia la derecha. | Testero parcial. La silueta superior permite ubicar los cuatro paños. |
| [682830844](https://www.openstreetmap.org/way/682830844) | Torre derecha, más próxima y girada unos 8° respecto a la primera. En el espacio central se ven ocho travesaños y vanos horizontales en la pared interior. | Testero parcial. Los remates que salen del encuadre se estiman con la otra torre. |
| [682830845](https://www.openstreetmap.org/way/682830845) | Segundo cuerpo de balcones detrás de la torre izquierda. El borde superior baja hasta aproximadamente (329, 480) en la imagen. | Control de profundidad. Conserva su modelo anterior. |

En planta, la hoja izquierda del extremo de la 98 retrocede unos 2,5 a 2,6 m en ambos bloques. El modelo recoge ese escalón, las franjas de sombra entre paños de ladrillo, el saliente de la otra hoja y la ranura abierta con travesaños. Se acortan el vuelo, el vidrio, la ventana extrema y el remate solo en la esquina que retrocede. La profundidad de los pliegues, el espesor y las alturas de los travesaños son aproximados. El cerramiento de la foto oculta la base y no permite datar las obras. Quedan pendientes los acabados inferiores y los paños que no se ven. Se conservan las caras de la 99, la portería y las alturas de las torres.

El punto de vista se estima en (−2605,85, −1919,89) del juego, a 10,19 m del eje de la calle 98 y 1,66 m por encima del terreno. La focal equivalente en el fotograma de 750 × 1000 es 715 píxeles. [brizo98.mjs](brizo98.mjs) comprueba la proyección y visibilidad de 20 puntos de ajuste, con error cuadrático medio de 8,87 píxeles. La prueba también corta cada testero con rayos para comprobar sus cuatro profundidades y los vacíos entre travesaños. Con detalle medio y cercano se verifican los mismos puntos. La desviación medida corresponde a este encuadre y no representa una precisión topográfica.

Ocho rayos fuera de los puntos de ajuste comprueban el orden de las torres y los edificios vecinos en el modelo. La franja clara del extremo izquierdo coincide en dirección con Toledo y la abertura del centro lleva al brazo de Murano de la [huella 707048364](https://www.openstreetmap.org/way/707048364). La cubierta de Murano se proyecta unos 45 a 60 píxeles más abajo de lo observado. Su identificación en esta fotografía es probable y queda pendiente de otra vista. Se mantienen las alturas y fachadas previas del fondo.

## Allegro frente al parque de la 99C

La [toma general de Área 4](https://area4.com.co/cdn/shop/files/MV_2403_E57_Aria_01_Aerial_V1.jpg?v=1742947579) y la [versión recortada publicada por Sales](https://www.sales.com.co/images/proyectos_inmobiliarios/5953-2-57800x600.PNG) pertenecen al mismo fotomontaje de Aria 57. Solo se toma como referencia el fondo de ciudad existente. Se emplea una vez la foto y se contrasta con la [vista a nivel de calle de Templado](https://www.templadosa.com/wp-content/uploads/2017/04/allegro2.jpg), que sí muestra en detalle los encuentros del ladrillo y las placas. Las imágenes permanecen en sus sitios de origen.

La L de [682888722](https://www.openstreetmap.org/way/682888722) tiene un frente al parque de 35,22 m y un entrante de 5,50 × 9,90 m. La de [682888721](https://www.openstreetmap.org/way/682888721) tiene un frente de 34,89 m y un entrante de 5,71 × 10,90 m. Los entrantes miran uno hacia el otro. El segundo cuerpo antes se prolongaba en la dirección equivocada. Se sustituyen los dos pares de rectángulos por extrusiones de los seis vértices originales. Cada paño toma la dirección de su propia arista y mantiene la cota del centro de la torre. Las caras superiores dan 713,125 y 725,50 m² respectivamente.

En la aérea de 1024 × 615, la primera L ocupa el frente situado aproximadamente entre las columnas 357 y 428 a la altura de la cubierta. La segunda, vista en escorzo, aparece aproximadamente entre 286 y 327. El hueco de balcones se prolonga entre dos jambas blancas. A los lados se distinguen ventanas más cortas con aleros y una arista maciza de ladrillo. La [vista de ambas fachadas](../../../dist/barranquilla/index.html?idioma=es&lugar=buena-allegro&vista=parque) separa esos cuerpos de las dos torres color salmón que asoman por detrás.

En la foto de Templado se distinguen dos filas de ventanas de proporciones distintas en la vuelta corta, ranuras pequeñas en la larga y otra ranura sobre un machón blanco exterior. Se reproducen en la [vista del ángulo](../../../dist/barranquilla/index.html?idioma=es&lugar=buena-allegro&vista=angulo). Esta cámara aproxima el recorte, sin una posición original certificada. La simetría de las vueltas de ladrillo, los antepechos de los pisos bajos y la repetición completa del otro frente siguen siendo estimaciones. La nueva toma tampoco confirma la portería.

La prueba `node source/barranquilla/norte/prueba_reversos57.mjs` verifica las dos áreas, la altura de los cuerpos, nueve ejes visuales de Allegro y Palm Avenue y las visuales hacia los centros de las torres con relación 16/9 y 390/844. De los controles del [ajuste general de la aérea](palmasSelect.md), once corresponden a estas cuatro huellas. Su error cuadrático medio es de 8,9 píxeles, con máximo de 14,8. Son puntos empleados en el propio ajuste. Se conservan 19 niveles y 58,47 m de altura principal para cada torre de Allegro.

## Alameda Campestre · Bloque amarillo y jardín de la entrada

La vista `buena-alameda&vista=bulevar` usa la [foto de día de Blu Radio](https://caracoltv.brightspotcdn.com/dims4/default/c7d25b9/2147483647/strip/true/crop/1280x720%2B0%2B0/resize/1280x720%21/format/webp/quality/75/?url=https%3A%2F%2Fcaracol-brightspot.s3.us-west-2.amazonaws.com%2F88%2F22%2Fc14c1efb44d5b0d29aaa9cee2e75%2Fconjunto-con-fraudes-de-energia.jpg). Se ve el letrero de Alameda Campestre, el pabellón a la derecha y, por encima del cierre, una galería lateral de barandas horizontales, el paño amarillo con dos ejes de ventanas y dos pares de terrazas. La vista `vanos` centra el tramo de ventanas en vertical. La [recepción](buenaEste.md) tiene dos puntos de vista propios.

La referencia local de la torre sigue en −2550,2 y −2162,6 m, con giro de 0,759 radianes. En la huella 682481205 se diferenciaron los primeros 32,565 m de la fachada hacia el patio. El fondo de las terrazas se retranqueó y sus puertas quedaron detrás de la baranda con vidrio. El resto del bloque, los interiores y el nivel oculto por los setos se mantienen como aproximaciones. Los espesores y la posición del letrero se estiman a partir de una única toma. El volumen del jardín queda por delante del cerramiento del mapa. No se traslada la planta del edificio ni la entrada de vehículos.

La [prueba de la foto](prueba_bulevar64.mjs) comprueba 31 puntos en 1000 × 563 píxeles y ocho rayos independientes hacia la malla y el nombre. El error cuadrático medio sobre las marcas de ajuste es de 4,60 píxeles. Se usa un encuadre descentrado en vertical para reproducir las proporciones de la toma. El desplazamiento disminuye al ampliar el campo en el celular y se elimina al salir de la foto. Se verifica el paso a retrato en 390 × 844 y la vuelta a la cámara centrada.

La [prueba de calzada](buenaFotos.mjs) muestrea el muro y los dos tramos de cerca. La separación mínima con el borde de la vía es de 1,42 m. La foto sirve para un tramo de la torre y se mantiene el nivel de detalle parcial. No se atribuye a las viviendas de las hileras.

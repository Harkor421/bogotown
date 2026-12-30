# Diez edificios de Villa Santos

Los siete destinos de `villaFotos.js` añaden fachadas y plantas bajas a diez huellas. Se conservan las colisiones originales de cada edificio. La vegetación, los voladizos y los escalones son visuales. Las fotografías se consultaron para dibujar los modelos y no se distribuyen en el juego.

## Identificación

El nombre de la primera columna se puede usar en el parámetro `lugar`. La llegada es una coordenada pública X, Z expresada en metros locales. Las huellas son identificadores de [OpenStreetMap y sus colaboradores](https://www.openstreetmap.org/copyright). Se cruzaron con las capas de [construcciones](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) y [unidades](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305) de Barranquilla en el recorte de diciembre de 2026.

| Lugar | Llegada | Huellas | Niveles dibujados, incluida la base |
| --- | --- | --- | --- |
| `villa-skorpio` | −3540, −1004 | 751540776 | 11 |
| `villa-alameda-towers` | −3790, −947 | 674278639 y 674278642 | 16 y 16 |
| `villa-alameda-100` | −3728, −913 | 751892514 y 751877389 | 15 y 16 |
| `villa-la-ria` | −4093, −1112 | 676318919 y 676318917 | 16 y 16 |
| `villa-onix` | −3846, −1023 | 751884088 | 10 |
| `villa-luxor` | −4026, −1415 | 703270352 | 9 |
| `villa-sunset-100` | −3649, −1023 | 751540779 | 14 sobre el basamento de dos alturas |

## Qué se distingue en las fotografías

**Skorpio, carrera 49C #99-30.** La [Resolución 0067 de 2009](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/10/res-0067-2009.pdf#page=2) identifica esta dirección. El nombre del conjunto coincide con el de la cartografía, cuya numeración de puerta difiere. La [foto del aviso inmobiliario](https://www.realtor.com/international/co/carrera-49c-99-30-villa-santos-barranquilla-atlantico-barranquilla-atlantico-310104164633/) se pudo consultar en el índice de imágenes. La publicación original aparece retirada y el enlace del mapa lleva a una búsqueda por dirección. La placa 99-30 se ve a la derecha de la entrada. Se modelaron dos marcos grises con pérgolas blancas, dos series de nueve balcones frontales con vidrio verdoso, pasamanos en los laterales, palmas, portón y placa. El terreno gana aproximadamente cinco metros de un extremo al otro. La portería y la jardinería se ajustan a la pendiente. Las diez franjas del lado de la 49D concuerdan con la construcción catastral 40714 y la secuencia de unidades hasta la planta 11. La planta base de OSM solo indica seis pisos.

**Alameda Towers, carrera 47 #100-144.** La [constructora](https://www.impulsourbano.com/alameda-towers) confirma 16 pisos en cada torre. La [pareja vista de frente](https://www.impulsourbano.com/statics/images/img/TowersB.jpg) y la [vista oblicua](https://www.impulsourbano.com/statics/images/AtowersImg/imagenes-towers/zonas-comunes-2.jpg) guían la posición de los núcleos, las bandas de ladrillo, el paño vertical claro de la torre occidental, los marcos de los dos niveles superiores y el cambio de ancho de los balcones. Las construcciones 24111 y 23986 también registran 16 pisos. Se estimaron los accesos y el rótulo a nivel de calle.

### Balcones de la torre oriental y patio de juegos

La [galería de un apartamento del 100-102](https://imnobi.com/propiedades/venta/apartamento/barranquilla/apartamento-2-habitaciones-villa-santos-barranquilla-d72d53bf) aporta la [foto hacia la torre oriental](https://cdn2.infocasas.com.uy/repo/img/6b25486f422cc_infocdn__98968-12-1797018430jpg.jpg) y una [segunda vista desde el dormitorio](https://cdn2.infocasas.com.uy/repo/img/6b25486ef305c_infocdn__98968-10-1797018430jpg.jpg). Junto al balcón con cristal se distingue al otro lado de la carrera 48 una torre de ladrillo, dos vanos de balcón bajo la misma franja blanca y una banda de ventanas pequeñas. Debajo aparecen el remate rojo de los columpios, parte del juego azul y amarillo y las barras claras de la reja.

Se ajustó la cara trasera de [674278642](https://www.openstreetmap.org/way/674278642) a ese orden. En [vecina](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-alameda-towers&vista=vecina), una cámara del [balcón de Lanzerotti 2](villaDos.md), las franjas claras ocupan aproximadamente las columnas 310 a 445 en una imagen de 512 × 384. En la fotografía se distinguen entre 310 y 435. El tobogán queda hacia la izquierda, cerca de la columna 221, y el arco de los columpios bajo los balcones cerca de 333. La foto los muestra alrededor de 241 y 344 respectivamente. Los árboles y el tendido ocultan parte del patio. La proyección usa las posiciones reales de ambas plantas en el juego y una distancia focal aproximada. El rayo central llega a la torre a 37,04 m.

La [foto del patio publicada por Impulso Urbano](https://www.impulsourbano.com/statics/images/AtowersImg/imagenes-towers/zonas-comunes-5.jpg) permite contrastar el orden de los juegos visto desde dentro. La cámara [juegos](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-alameda-towers&vista=juegos) conserva a la izquierda la reja de la 48 y a la derecha la jardinera corrida y el edificio. La recreación incluye dos arcos rojos, un travesaño amarillo, tres asientos, dos tramos de gradas verdes, el banco bajo las materas, los techos rojo y azul y el tobogán junto a la tapia. Los asientos y la superficie de juego son estáticos. Se aproximaron las dimensiones del patio y los aparatos, la prolongación de los balcones en los niveles altos y las partes ocultas. Sigue pendiente el emplazamiento preciso de la piscina.

Se conservan las tres franjas de colisión de la tapia y las dos huellas. La cámara del parque queda dentro del recinto y fuera de los sólidos. Se comprobó la visibilidad del rótulo, ambas sustituciones y los rayos de los dos ángulos nuevos con el relieve y Three.js en pruebas aisladas. Los módulos repetidos de ventana se dibujan con una sola instancia por piso y torre. El modelo resultante usa 434 instancias en detalle intermedio y 878 en el próximo. No se distribuyen fotografías con el juego.

### Alameda Towers vista desde la carrera 48

La [ficha de Amulett](https://evendo.com/locations/colombia/barranquilla/villa-santos/shop/amulett) da la misma dirección de Alameda Towers. La [fotografía de la acera](https://media.evendo.com/locations-resized/ShoppingImages/1440x800/d56495f1-2e37-4867-b648-0bb36bf94f90.00255&pitch=0&thumbfov=100) permite contar los cambios de nivel, distinguir el ladrillo bajo la reja de barras blancas, la celosía de detrás, la franja de grava y la posición relativa de los árboles y el poste. En las [fotos del parque infantil](https://www.impulsourbano.com/statics/images/AtowersImg/imagenes-towers/zonas-comunes-5.jpg) y [la piscina](https://www.impulsourbano.com/statics/images/AtowersImg/imagenes-towers/zonas-comunes-1.jpg) de Impulso Urbano se reconoce también la combinación de barras claras y zócalo cerámico. Estas dos tomas no ubican por sí solas el parque ni la piscina dentro del lote.

**Ubicación probable.** Siete distancias redondeadas al mismo marcador `ChIJrZeNx_Qt9I4R2hsz2YfwFVY` sitúan la referencia cerca de 11,00912, −74,83460, a unos tres metros del lindero trasero de la [parcela 1244655648](https://www.openstreetmap.org/way/1244655648) de `residencias.bin`. La placa corresponde al acceso por la 47. La cámara de la foto se ajustó del lado de la 48, donde la base del muro pierde altura hacia la derecha de la imagen. La cota local desciende de 66,45 a 64,60 m en el segmento central de 34 m. La foto no muestra un letrero y el punto del directorio no equivale a la posición de la cámara. Se mantuvo el acceso original y se añadió el encuadre `?lugar=villa-alameda-towers&vista=tapias`.

En una proyección de 1000 × 556 píxeles, seis saltos de la tapia visibles en torno a x = 119, 251, 391, 561, 740 y 944 quedan en el modelo alrededor de 117, 249, 395, 557, 739 y 944. Se ajustaron a esa vista la altura del ojo, el rumbo y el ángulo de campo. Es una comprobación de proporciones. Se estimaron las medidas, la parte oculta por las copas, la profundidad de la pantalla clara y la repetición del cerramiento hasta los extremos. Se conserva la geometría de las dos torres. No se añadieron huellas censales. Planta y linderos © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright).

Las tres franjas de colisión de la tapia superaron una comprobación aislada en 153 puntos, con espacio para un radio de 0,71 m a 1,10 m por fuera de la línea de la parcela. Las piezas de la tapia quedaron a más de 5,8 m del borde de las vías registradas. Antes de añadir el patio, con el terreno del juego y Three.js, la sección de matrices y visibilidad del rótulo de `villaFotos.mjs` dio 419 instancias intermedias y 885 cercanas en Alameda Towers, 5731 cercanas en la serie de siete destinos. El contraste de proyecciones no simula en navegador las copas ni el tráfico.

**Alameda 100-46, carrera 47 #100-14.** Se contrastaron el [proyecto de Impulso Urbano](https://www.impulsourbano.com/alameda/), la [escalera de entrada](https://www.impulsourbano.com/imagenes/Alameda100-46-exteriores/Alameda_100-46_03.jpg) y la [terraza con dos jacuzzis](https://www.impulsourbano.com/imagenes/Alameda100-46-exteriores/Alameda_100-46_15.jpg). La entrada tiene dintel recto, ventanales, pasamanos, dos pilares de ladrillo y rótulo sobre el muro derecho. Los balcones alternan marcos y barandas de vidrio. Se conservaron los niveles de la cartografía del juego. En el oeste, catastro registra una planta adicional, que puede corresponder al remate. En el este el cruce no arrojó una altura independiente.

### Alameda 100-46, esquina de la calle 100

La [vista aérea de Impulso Urbano](https://www.impulsourbano.com/alameda/img/fachada_alamedas.jpg) muestra la torre oriental detrás de la piscina. La [foto de Pintuco y Área Esquadra, página 3](https://www.pintuco.com.co/wp-content/uploads/2019/07/contratista-area-esquadra.pdf#page=3), tomada durante las obras al otro lado de la calle 100, permite distinguir el flanco largo con la banda clara de la escalera, dos cuerpos de balcones a sus lados, las ventanas de esquina y un tercer balcón más estrecho en el extremo lejano. Hacia la piscina aparece otra hilera de balcones anchos, un lienzo de ladrillo, las molduras de los pisos superiores y una pérgola en la cubierta. Se mantiene la altura previa de 50,90 m hasta la cornisa y se modelan quince pisos de apartamentos sobre la base de servicios. La foto no permite precisar las cotas ni la parte de atrás.

- [Vista diurna de la piscina](https://www.impulsourbano.com/imagenes/Alameda100-46-exteriores/Alameda_100-46_04.jpg). Se distinguen el salón acristalado a pie de torre, la pared de piedra del extremo, dos escaleras metálicas, el borde blanco, las franjas de madera, las palmas y las tumbonas.
- [Vista nocturna hacia la calle 100](https://www.impulsourbano.com/imagenes/Alameda100-46-exteriores/Alameda_100-46_05.jpg). Se ve el vaso pequeño tras el cerramiento de vidrio y el murete de ladrillo con reja blanca. Se conserva la posición relativa de esos elementos. El acabado del agua se genera localmente.
- La [foto de la cancha](https://www.impulsourbano.com/imagenes/Alameda100-46-exteriores/Alameda_100-46_14.jpg) muestra una casa de tejado inclinado detrás del cerramiento. No se distingue con seguridad cuál de las cuatro plantas próximas a la carrera 48 corresponde a esa casa. La cancha y esa cubierta quedan pendientes.

#### Corrección de la planta oriental

El contorno anterior de [751877389](https://www.openstreetmap.org/way/751877389) atravesaba la [piscina 1002707839](https://www.openstreetmap.org/way/1002707839). Las fotos y el vaso permiten separar la torre del patio. La planta estimada conserva el retranqueo de la izquierda y retrocede unos 6 m en el lado hacia el agua. Se separa también de la calzada para dar cabida a los voladizos de la calle 100. Estos son los vértices en metros del juego, en orden de recorrido.

| X | Z |
| ---: | ---: |
| −3693,70 | −976,70 |
| −3707,00 | −951,20 |
| −3712,20 | −953,90 |
| −3715,66 | −946,63 |
| −3697,32 | −937,06 |
| −3680,10 | −970,07 |

La geometría usa el centro de la piscina (−3713,75, −939,00) y su eje largo a −0,53916 radianes. El vaso grande mide aproximadamente 13,6 × 4,2 m según el mapa. La superficie de agua queda a cota 74,026 m. El lado corto de la torre se gira a −0,48076 radianes según el eje de la medianera. La anchura de las zonas de paso, el vaso pequeño, las alturas y los acabados son estimados. Las cinco bandas de colisión rodean el patio en el perímetro de la reja y del recinto lateral.

#### Cámaras y prueba aislada

El destino `villa-alameda-100` mantiene la llegada original frente al letrero y añade cuatro perspectivas.

| Vista | Encuadre | Primer impacto con el modelo |
| --- | --- | ---: |
| `piscina` | Desde las tumbonas hacia el salón | 16,49 m |
| `terraza` | Hacia el vaso pequeño y la calle 100 | 14,37 m |
| `calle-100` | Esquina con balcones | 33,12 m |
| `torre-100` | Vista elevada de ambos costados | 99,12 m |

Se comprobó en Three.js la sección de instancias y rótulos de `villaFotos.mjs` en sus dos niveles de detalle, con el terreno del juego y un lienzo simulado. El conjunto pasó de 420 y 1170 instancias a 320 y 808 al reutilizar la geometría de cada planta de la torre oriental. Los cuatro ojos quedan fuera del contorno propuesto. Al muestrear los bordes, 400 puntos del vaso quedaron fuera de la torre, y los 2000 puntos sobre los cinco cierres no entraron en las plantas ni en las calzadas. La distancia mínima entre la pared de la torre y la calzada fue de 1,75 m antes de los balcones. Los 612 rayos verticales lanzados sobre los dos vasos alcanzaron primero el plano de agua. Esta prueba no evalúa los reflejos en el navegador ni las colisiones con peatones o vehículos.


**La Ría, carrera 47 #102-170.** La [foto desde la acera](https://cdn2.infocasas.com.uy/repo/img/69e28a8807a7c_infocdn__gr35520120260417021354jpeg.jpeg) muestra escalinata ancha, tres rótulos, jardineras, cubierta blanca con dos pares de apoyos metálicos y balcones entre cuerpos de ladrillo claro. Se reprodujo este frente en ambas torres. La segunda entrada es una inferencia a partir de la repetición de la planta. OSM registra 16 niveles y catastro 17 para la construcción 41122, compartida. Hay unidades hasta la planta 16.

La [vista lateral](https://media.evendo.com/locations-resized/RestaurantImages/1440x800/8084ba13-f9df-46be-bbd0-45c08cfda575.077053&pitch=0&thumbfov=100) de la [galería de Italos Grill](https://evendo.com/locations/colombia/barranquilla/villa-santos/restaurant/italos-grill) permite distinguir el zócalo oscuro con tres líneas metálicas, las ventanas del vestíbulo y dos escaleras separadas por un descanso. En primer plano se ven una baranda, un rebaje entre bordillos, un árbol y un poste. Las dos columnas del lado izquierdo, el alero blanco y parte de las letras del muro coinciden con el portal de la foto anterior. La dirección de las dos fichas es la carrera 47 #102-170. Los resultados de directorio de [Italos Grill](https://www.google.com/maps/search/?api=1&query=Italos%20Grill&query_place_id=ChIJIVYbXVAs9I4RYvSjJOfHIFw) y [Condominio La Ría](https://www.google.com/maps/search/?api=1&query=Condominio%20La%20R%C3%ADa&query_place_id=ChIJVSwSX1As9I4R-KRJ38HMCbE) arrojan iguales distancias redondeadas desde siete posiciones. El punto común cae cerca de 11,01055 / −74,83739 en el predio. No se ubicó un negocio en el primer piso.

La revisión separa los peldaños anchos de los dos tramos de subida al vestíbulo que flanquean la jardinera. Se corrigieron también la carpintería metálica, la banda de vidrio lateral, el antepecho claro y las barandas de tres travesaños de los balcones. El descanso se estrecha en la torre occidental para dejar libre el andén. Las fotos no permiten distinguir cuál de las dos torres es la fotografiada. Los dos encuadres de comparación usan 676318917, en el extremo oriental. No se han medido la pendiente ni los desniveles reales.

- `lugar=villa-la-ria&vista=acceso` mira de frente la marquesina y los tres rótulos. En la prueba de cámara con relación de aspecto 1,55 se comprobó que los tres centros quedaban libres de obstrucciones de la geometría propia.
- `lugar=villa-la-ria&vista=anden` se aproxima al recorte lateral, desde el andén de la 47. Permite ver la baranda, la diferencia entre los niveles del acceso y el par de columnas. En la prueba con el mismo aspecto quedó un rótulo dentro del campo y visible. Las copas y el movimiento de la calle se dibujan aparte en el juego.

La revisión agrupa las piezas repetidas de las dos entradas y de las barandas en geometrías compartidas. El ensayo aislado pasó de 1100 a 944 instancias cercanas y de 494 a 490 intermedias. Al muestrear el frente de las dos torres, el pasamanos inferior dejó unos 18 cm hasta el borde del andén cartografiado. Se conservaron las plantas y el acceso posterior ya modelado.

La [foto 6 de la terraza de Elisa](https://colombia.mercad.net/aviso/edificio-elisa-apartamento-en-venta-en-villa-santos-barranquilla) muestra el contrafrente de ambas torres detrás del arco blanco de Santa Teresita. En el [archivo de la foto](https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzL2dyMjAyNjExMDkwMTA0Nzk1NzY5MTA1NTc0NTEucG5nIiwiZWRpdHMiOnsicmVzaXplIjp7IndpZHRoIjoxMjAwLCJ3aXRob3V0RW5sYXJnZW1lbnQiOnRydWV9LCJ0b0Zvcm1hdCI6IndlYnAifX0%3D), el tramo visible ocupa aproximadamente x = 745–929, y = 201–363 en una toma de 979 × 734. El muro blanco de la derecha, los árboles y las macetas recortan parte de la torre más próxima. El servidor de la imagen puede restringir el acceso directo.

Se usó la proyección de [Elisa](villa49Edificios.md) desde −4106,00 / −1419,46. El extremo oriental de [676318917](https://www.openstreetmap.org/way/676318917) proyecta a x = 712, unos 33 píxeles a la izquierda de la foto. Tras registrar ese extremo, el cambio de bloque cae alrededor de x = 843–850, donde se ve la junta oscura. La otra planta, [676318919](https://www.openstreetmap.org/way/676318919), continúa hacia la derecha hasta salir de la región visible. El cruce permite situar las hileras de balcones con antepechos oscuros, las ventanas verticales entre paños color arena, las bandas oscuras de los últimos pisos y un casetón claro. La profundidad del saliente central procede de las plantas.

La torre oriental es la que muestra más superficie. El módulo prolonga sus tres series de balcones y recercados sobre el tramo oculto de la otra. La repetición del casetón, las divisiones del vidrio, los tonos de las cortinas y la ventilación en la base son aproximaciones. El retranqueo de 1,625 m bajo el saliente deja espacio visual junto al acceso de servicio de 4,3 m. No modifica las colisiones de origen. El muestreo de las instancias por debajo de 4,25 m dejó un mínimo de 0,46 m hasta el borde de los accesos cartografiados. La prueba aislada de geometría y rótulos de `villaFotos.mjs` dio 494 y 1100 instancias a distancia intermedia y corta. La serie completa suma 5786 instancias próximas.

**Ónix 48, carrera 48 #100-174.** La [foto de la esquina](https://staticw.s3.amazonaws.com/inmuebles/gr129054420190321105724.jpg) permite separar las ventanas de esquina, el cuerpo de ladrillo, los balcones estrechos del frente, las largas barandas metálicas del costado y el marco blanco superior. Se conservaron los diez niveles del juego. La capa 310 registra nueve en 24681.

En [la toma desde la carrera 49C](https://www.legaltica.com/img/abogados/102432/rodriguez-correa-abogados.jpg) aparece por detrás de la casa izquierda de [Villa Valentina](villaValentina.md). Es la primera torre alta a la derecha del costado de Cassandra. Se distinguen los dos paños de ladrillo rojizo, la superficie blanca con ventanas pequeñas, los respiraderos cuadrados, las cornisas en saliente y la franja vidriada de las plantas altas. La vista `fondo` los encuadra desde el separador. Las casas cercanas ocultan la base y el borde superior de la imagen corta el remate. Los huecos fuera de la foto se repiten de manera aproximada. El testero emplea dos tipos de planta compartida. La prueba aislada con terreno e instancias dio 104 piezas en detalle intermedio y 295 en el cercano. El eje central de la nueva vista alcanza la propia torre a 45,28 m.

**Luxor, calle 106.** La [foto de Inmocreativa](https://s3.webcms.dev/biz/59/files/apartamento-en-villa-santos-de-148-m2-sl34j.jpg) corresponde a [esta publicación](https://inmocreativa.com/propiedades/apartamento-en-villa-santos-de-148-m2). Se interpretaron el panel rugoso izquierdo, la franja de balcones, las ventanas dobles, el acceso acristalado, la escalinata, el rótulo en piedra a la derecha y el jardín. La foto no muestra el remate. Se usó la secuencia de unidades hasta la planta nueve. La capa 310 indica siete niveles en 26284.

**Sunset 100, calle 100 #48-34.** El [rótulo de la foto](https://cdn2.infocasas.com.uy/repo/img/685adb064a6e4_infocdn__aecb43ae-7f0c-465e-a43e-a4d0ab6f9e91.jpeg) se lee sobre el pórtico de color grafito, junto a cuatro cuadros. Se modelaron las ventanas en saliente, las divisiones blancas y las bandas de vidrio. [La ficha con coordenadas](https://co.near-place.com/edificio-sunset-100-calle-100-48-34-barranquilla) sitúa el acceso en 11.0091927, −74.8332228. La construcción 23677 indica 16 niveles. Se aproximó la altura de los balcones y de la base. Sunset View queda en otra manzana. Tanto la dirección de Sunset 100 como la de Alameda 100-46 constan en los [registros distritales de propiedad horizontal](https://barranquilla.gov.co/espaciopublico/personeria-juridica-propiedad-horizontal), resoluciones 0128 y 0109 de 2017.

## Verificación

Desde la raíz se ejecuta `node source/barranquilla/norte/villaFotos.mjs`. Comprueba barrio POT, calle cercana, llegada sin bloqueos, identificación exacta de las diez huellas, primera planta alcanzada por el eje de cámara, matrices y colores finitos en ambos niveles de detalle. Un rayo de Three.js contrasta la posición del ojo con las instancias del propio modelo y el centro de los rótulos. El ensayo no simula tráfico, vegetación generada en el navegador ni la lectura a cada resolución.

Los frentes se modelaron con geometría propia. Se aproximan espesores, número de peldaños, altura en metros, lados ocultos, remates y detalles de jardinería. La discrepancia de niveles entre fuentes puede causar cambios de silueta al pasar a la forma genérica distante. Las referencias no documentan los interiores.

## Vista cruzada desde el balcón de Sunset 100

En la [vista desde la calle 100](https://cdn2.infocasas.com.uy/repo/img/6a05dcfa27f51_infocdn__fjkcwmawtpdqqublzjsxai2tn1ildjrgf2djneljjpg.jpg) se sitúan las dos marquesinas de estacionamiento de Skorpio detrás del acceso, y la piscina pequeña entre la caseta y el jardín. Se corrigió la posición de la portería junto a la reja, manteniendo la vista de Realtor y el alzado superior. La cámara a pie se desplazó por la 49C para conservar visible la placa. El [contraste con Mykonos](villaPareja.md) explica las dos huellas de agua y las diferencias entre los remates. Las [dos vistas de la segunda torre](villa48Norte.md) incluyen el salón y el exterior del balcón.

En una prueba aislada de los apartados de visibilidad y geometría de `villaFotos.mjs`, el conjunto de siete destinos sumó 5354 instancias cercanas y el error de proyección del frente de Skorpio fue 16,36 px. Se usó el terreno del juego con Three.js y un lienzo simulado.

# Homecenter Norte y Patio Constructor

El juego sitúa los dos accesos sobre la carrera 53, junto a Mallplaza Buenavista. El [directorio oficial de Homecenter](https://www.homecenter.com.co/homecenter-co/content/tiendas/?cid=btngestion2025001) ubica su tienda Barranquilla Norte y el patio de construcción en la carrera 53 #98-2. La [ficha de Mallplaza](https://www.mallplaza.com/co/barranquilla/tiendas/homecenter) identifica la tienda dentro del complejo. La dirección general que publica el centro comercial corresponde a la carrera 55.

| Destino | Huella del juego | Frente | Alcance |
|---|---|---|---|
| `buena-homecenter` | [105830768](https://www.openstreetmap.org/way/105830768) | 114,04 m | Fotografía del acceso, vista aérea y planta |
| `buena-constructor` | [673003390](https://www.openstreetmap.org/way/673003390) | 58,45 m | Vista aérea parcial y planta rotulada Sodimac |

## Qué muestran las imágenes

La [foto a pie de calle de Barranquilla Norte](https://lh5.googleusercontent.com/p/AF1QipNsSgZRoy3hWTtKjUK85gGO5hXkQI9k7rcrEAbM=w1080-k-no), enlazada en [la ficha de esta sede](https://cl.theinformationspot.com/c/barranquilla/tienda-de-art%C3%ADculos-para-el-hogar/homecenter-barranquilla-norte) como foto 1, muestra la chapa azul sobre un acceso acristalado, el paño blanco con letras azules y la segunda línea en rojo y azul. También se distinguen la señal peatonal, los postes naranjas con cadena y el muro gris del extremo. La construcción vecina aparece aún en obra. La posición de las entradas y la vigencia de los dispositivos provisionales son inciertas. La foto de pasillo de [Directorio de Barranquilla](https://directoriode.co/barranquilla/ferreterias/homecenter-barranquilla-norte/) corresponde al interior. Este módulo modela solo el exterior.

La [vista aérea de Chris Kewish del 12 de octubre de 2016](https://www.chriskewish.com/blog/central-comercial-buenavista-barranquilla) permite distinguir la cubierta clara con líneas longitudinales y el muro alto de concreto junto al área que después ocupó Mallplaza. La perspectiva deja parcialmente oculta la nave de la izquierda. El nombre del patio se tomó del directorio de la cadena y el emplazamiento de la pieza occidental rotulada Sodimac en OpenStreetMap. En [la toma aérea del Parque de Raquetas](https://pbs.twimg.com/media/DiaGE7lWAAMXNqB.jpg) se ve la esquina de esta sede con el aviso negro sobre la franja amarilla, el segundo aviso al doblar, la parte baja oscura y la posición del aviso frontal cerca del extremo occidental. Se actualizaron el frente y el lateral con esa referencia. Las dimensiones de los avisos, los portones y la disposición de la carga aún requieren una toma frontal. El visor identifica este segundo frente con una referencia parcial. Ninguna imagen se distribuye en el juego.

La [segunda vista aérea del Parque de Raquetas](https://www.nuestrosdeportes.com/images/Barranquilla/Escenarios/Parque_de_Raquetas/2018/premioND.jpg) publicada por [Nuestros Deportes](https://www.nuestrosdeportes.com/barranquilla/45-juegos-centroamericanos/1481-el-parque-de-raquetas-de-barranquilla-gana-premio.html) muestra en la esquina superior izquierda el final de la banda amarilla y el inicio de la chapa azul. Entre las dos se ve una banda clara. En la toma anterior, la fascia amarilla tiene unos 205 píxeles de frente y la banda clara unos 39 en una imagen de 1.000 píxeles de ancho. Se escogieron dos paños de Homecenter, unos 11,40 m de los 114,04 m. La perspectiva impide obtener una medida exacta. Debajo del borde azul se distinguen los apoyos claros y los vanos oscuros. La cantidad de vanos, el acristalamiento y las divisiones de la carpintería son interpretaciones.

## Geometría y pruebas

La medianera corta el borde de la carrera 53 en (−3249,3, −1692) en las coordenadas del juego. El eje de los frentes se obtuvo de la diferencia (114, −4,5) entre este punto y el borde de Mallplaza. La normal exterior apunta al sur con una componente hacia el oriente. La pendiente del terreno del juego entre extremos del frente suma unos 20,5 m. Se calcularon zócalos por tramos y dos cotas de cubierta a partir del nivel de cada acceso. Se estimaron 15,25 y 15,60 m de altura desde sus respectivos pisos, con una cornisa adicional. Estas cotas son aproximaciones de modelado.

Las pruebas de los dos niveles de detalle usaron la malla de terreno del juego. Los anclajes identificaron cada uno una sola huella, las dos cámaras quedaron libres y los rayos a los rótulos y a la fachada encontraron objetivos visibles. Se mantuvieron los polígonos originales de colisión, el edificio contiguo de Mallplaza y las calles de servicio.

## Cambio de distancia

Los cuerpos superiores y sus zócalos se agrupan por color en ambas naves. En la vista lejana se conservan la junta clara, los paños azules y el lateral amarillo. La pendiente del terreno mantiene dos alturas de cubierta distintas. La diferencia de 11,64 m entre ellas proviene del relieve del juego y de las alturas estimadas desde cada acceso. Las fotos no permiten confirmarla.

| Nave | Instancias intermedias | Instancias cercanas | Bloques lejanos | Cota máxima cercana y lejana en el juego |
| --- | ---: | ---: | ---: | --- |
| Homecenter | 198 | 805 | 14 | 107,26 m y 107,16 m |
| Patio Constructor | 91 | 486 | 7 | 95,62 m y 95,52 m |

Se comprobó cada fachada por separado con el terreno y el taller del juego. Los rayos desde cada cámara llegan al rótulo y al frente. La prueba aislada de `crearHorizonte` confirmó que las dos huellas dejan de usar el edificio genérico, que las matrices son finitas y que al ocultar y volver a mostrar la celda se recuperan sus posiciones. La vista lejana omite el remate fino de 10 cm. Se conservan los accesos, las colisiones y la posición de la calzada.

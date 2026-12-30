# Riomar y Altos de Riomar, segundo recorrido

Las cuatro paradas añaden 19 huellas existentes. Las imágenes enlazadas son referencias para dibujar volúmenes, perfiles y colores con el taller del juego. No se descargan al recorrer la ciudad. La forma de las porterías, la distribución de vanos, los acabados sin foto y las plantas de cubierta son estimaciones. No hay levantamiento fotogramétrico ni interiores en este bloque.

## Le Meridiem y Dulcerna, calle 84

- [Vista del centro comercial](https://www-img-cc.s3.amazonaws.com/inmuebles/images/3388735/adec175078275018_plana.jpeg) y [galería del local](https://www.ciencuadras.com/inmueble/local-en-arriendo-en-riomar-barranquilla-3388735). En la foto se ven los dos niveles de la galería, el frente escalonado, la franja oscura de Dulcerna, el letrero central, los antepechos ocres, los ventanales y las jardineras. El extremo derecho lleva una interpretación tipográfica del monograma.
- [Ubicación de Dulcerna](https://queresto.com/DBS/info). La entrada se reparte entre las huellas 1238736614 y 711094871. Se conserva el ángulo de estas dos piezas. La escalera representa el desnivel a la galería.

## Wynwood, carrera 59B

- [Lámina comercial](https://cdn2.infocasas.com.uy/repo/img/67649531bd2da_infocdn__7869ccf8-76bf-446f-87e0-8b5c57c23600.jpeg) publicada en [Finca Raíz](https://www.fincaraiz.com.co/apartamento-en-venta-en-altos-de-riomar-barranquilla/191813791). Es una visualización del proyecto. No confirma el aspecto final de la obra.
- [Dirección del proyecto](https://wynwoodapartamentos.com/nosotros/). Huella 711807136. El modelo usa siete bandas de vivienda, lamas de madera sobre el zócalo, piedra clara, marquesina central, balcones con baranda y palmas sobre el frente.

## Los Laureles, esquina de calle 92 y carrera 51B

- [Patio central en la galería de Properstar](https://www.properstar.es/vivienda/122315128), foto 3. Aparecen bloques marfil, bordes azules, antepechos de barrotes blancos, rejas de rombos, ventanas de aluminio y un jardín arbolado.
- [Balcón y vista hacia la carrera 51B](https://www.moradia.ai/inmueble/apartamento-remodelado-en-los-laureles/). La vista informa el acabado de la reja blanca y azul. En el juego se reviste el borde del conjunto sobre el muro de colisión existente. La portería conserva el acceso estimado de calle 92.
- Las cinco huellas 683753937 a 683753941 tienen de 8 a 10 niveles según las etiquetas de OpenStreetMap. Se mantiene su altura en el juego. Las fotos del patio solo permiten constatar los pisos bajos.

## Puerta del Sol, carrera 64 #94-108

- [Dirección de la administración](https://edirectorio.net/empresa/conjunto-residencial-puerta-del-sol) y [ficha del conjunto](https://www.fincaraiz.com.co/apartamento-en-arriendo-en-altos-de-riomar-barranquilla/191772804). Ambas dan la dirección de la carrera 64 y la ficha menciona la piscina y el parque infantil.
- [Ubicación del conjunto](https://www.waze.com/es/live-map/directions/co/atlantico/barranquilla/conjunto-residencial-puerta-del-sol?to=place.ChIJTzuV0LYt9I4R4l2_pg-mup0) y [contorno en OpenStreetMap](https://www.openstreetmap.org/way/1342572767). Se conservaron los giros de once bloques, siete de ellos con entrantes en C. El vaso de [la piscina](https://www.openstreetmap.org/way/1342572764) sigue las cuatro esquinas cartografiadas y lleva un borde claro y un solado en tonos terracota.
- [Galería de un apartamento del conjunto](https://co.inmuebles.eu.org/propiedad/2849566-apartamento-en-venta-en-altos-de-riomar-barranquilla). El [ventanal de sala visto desde dentro](https://cdn2.infocasas.com.uy/repo/img/69ea9ebc2bfb1_infocdn__yjow7mrpvmunk7an9slknkmghihxhjj33tp1ptobjpg.jpg) presenta tres paños grandes con montantes negros, un travesaño bajo y antepecho claro. Se reprodujo el perfil en los once bloques.
- [Foto de patio con piscina en Altos de Riomar](https://cdn2.infocasas.com.uy/repo/img/685b0ee3e322f_infocdn__1027-19-99913922jpeg.jpeg). La foto sirve como referencia de color y materiales del sector. No se ha podido verificar que muestre el conjunto exacto. La distribución de los ventanales en cada torre y la portería son aproximaciones.
- [Vista aérea de Coninsa](https://blog.coninsa.co/sites/default/files/inline-images/CRH_Mapa%2520Sky96__Mesa%2520de%2520trabajo%25201-1.jpg) y [revisión por huella en la carrera 64B](rioParque64B.md). La foto permitió distinguir cubiertas claras y grises, fajas, acabados claros y el orden de las hileras. Los cuerpos 674110729 y 674275718 pasan de 6 m genéricos a cuatro pisos estimados de 12,48 m en total. Los demás conservan la altura anterior. La vista de altura `cubiertas` se añade a la llegada de la portería.

Las huellas de los edificios proceden de [OpenStreetMap](https://www.openstreetmap.org/copyright), © colaboradores de OpenStreetMap bajo ODbL. La prueba lee las capas de los barrios y el relieve del juego.

## Comprobación

Desde la raíz del repositorio, ejecutar `node source/barranquilla/norte/rioDos.mjs`. Requiere Node 20 o posterior. Comprueba los identificadores de las 19 piezas, los barrios, las cuatro llegadas en calzada, el uso de una sola portería, las matrices de ambos niveles de detalle y la visibilidad mediante tres rayos desde cada posición. También verifica que el nombre de Dulcerna, Wynwood y Puerta del Sol quede visible en pantalla vertical de proporción 9 a 19,5. La cámara de Los Laureles mira los balcones. El ensayo de geometría simula el lienzo de rotulación. No evalúa iluminación, nitidez de las letras ni rendimiento en móviles.

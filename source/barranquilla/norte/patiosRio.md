# Petrópolis y Rincón del Parque en Villa Santos

La foto aérea muestra las cubiertas de una hilera de Petrópolis. Las demás casas y las dos porterías se aproximan con referencias del barrio. Se verificaron las direcciones y se usaron los perímetros, ejes viales internos, accesos y 23 huellas del mapa del juego. Los accesos, cerramientos, jardines y rótulos quedan por contrastar a nivel de calle. Todas las formas y los rótulos se dibujan en el cliente. No se distribuyen fotografías ni se descargan al conducir.

## Petrópolis

- La [ficha de ValorTotal](https://valortotal.com.co/edificio/barranquilla/conjunto-residencial-petropolis) ubica al conjunto en la carrera 51 #98-300. Registra 16 unidades de 157 a 171 m² y el año 1987. El [perímetro en OpenStreetMap](https://www.openstreetmap.org/way/732229806) identifica la entrada y las hileras a ambos lados de la calle interior.
### Hilera que da al patinódromo

La [foto aérea de junio de 2018](https://pbs.twimg.com/media/Df2glTSWkAAwALE.jpg) muestra la carrera 51 a la derecha de la tribuna. Se ve el comienzo de una hilera entre la calle arbolada y la vía interior. La [foto de El Heraldo](https://cloudfront-us-east-1.images.arcpublishing.com/elheraldoco/D2ZGCNC6ZVDO7AZPCSRVBPKRMI.jpg) aporta otro ángulo del extremo. La [vista cenital de la pista](https://barranquilla.gov.co/wp-content/uploads/2018/11/1dji_0032.jpg) sirve para orientar la curva y distinguir la piscina del lado opuesto. Las imágenes documentan el aspecto de entonces.

El encaje usa el eje y los radios de [pistaVillaTerreno](../../../dist/barranquilla/pistaVillaTerreno.js), los bordes rojo y azul del óvalo y la pendiente del terreno. En una aproximación de perspectiva sobre la foto de 1.000 × 504 píxeles, el centro de la piscina de control cae cerca de (255, 393), unos 15 píxeles por debajo de la vista. Los límites entre techos admiten desplazamientos, especialmente hacia el fondo. Las correspondencias se deben revisar con una vista desde la carrera 51.

| Planta | Señal observada | Interpretación en el juego |
| --- | --- | --- |
| 677169699 | Extremo de teja rojiza, remate claro y pequeño alero | Dos aguas y alero bajo. Altura y planta baja estimadas. |
| 677169701 | Cubierta mixta y retícula clara | Teja y paño cubierto. Se estima el material del paño. |
| 677169703 | Superficie acanalada, gris con una pieza clara | Posición aproximada en el tercer tramo. |
| 677170761 | Tramo final rojizo bajo las copas | Asignación probable por orden y orientación. |

[Ver las cuatro cubiertas desde la pista](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-petropolis&vista=cubiertas). La cámara se acerca a la hilera para distinguir los acabados. El botón Cámara regresa a la entrada de Petrópolis. Estas vistas no verifican los accesos privados ni el número de viviendas detrás de cada techo.

### Resto del conjunto

- Los colores minerales, las cubiertas inclinadas, los aleros blancos y las puertas de madera toman como referencia esta [galería de Villa Santos](https://www.fincaraiz.com.co/casa-en-venta-en-villa-santos-barranquilla/192957627) y su [foto exterior](https://cdn2.infocasas.com.uy/repo/img/68f147ee803ae_infocdn__gr89698620251007022159jpeg.jpeg). Se emplean dos frentes donde la planta continua admite casas adosadas. El ritmo de puertas no representa una división catastral.
- Se conservan las ocho huellas con un piso registrado. Entre las seis restantes, las plantas 677169699 y 677169722 se estiman de dos pisos. El área construida mínima del conjunto según la ficha supera 2.500 m² y las 14 huellas suman unos 1.231 m², incluidos los anexos. Es un indicio de niveles adicionales o de cartografía incompleta. No demuestra cuáles viviendas tienen segunda planta. En la 677169722 se mantiene el entrante de la planta en L.
- Se interpreta la 677169716 como anexo bajo, la 751602083 y la 751602084 como casetas a ambos lados de la entrada y la 751602085 como cubierta sobre el paso vehicular. La última coincide con el eje de circulación. La cubierta deja el vano libre debajo.

## Rincón del Parque

- [Edirectorio](https://edirectorio.net/empresa/conjunto-residencial-rincon-del-parque) da la dirección de la administración en la carrera 51B #98-241. El [perímetro en OpenStreetMap](https://www.openstreetmap.org/way/732229805) y su [ficha en Mapcarta](https://mapcarta.com/es/W732229805) sitúan el predio junto a Petrópolis.
- La [galería de Villa Santos](https://www.fincaraiz.com.co/casa-en-venta-en-villa-santos-barranquilla/193370779) y la [fotografía exterior](https://cdn2.infocasas.com.uy/repo/img/69875cd4c1c02_infocdn__107360-1-1770241149-16jpg.jpg) sirven de referencia para las paredes claras, aleros planos, rejas blancas de barrotes verticales, accesos remetidos y antejardines. Se conserva un piso en ocho huellas y se estima uno en la 677169705, que carece de dato.
- Se orientan nueve plantas hacia la calle privada. El eje en el juego y los bordes de las huellas 677169705 y 677169707 se solapan al considerar los 4,30 m de calzada. Se retranquean sus frentes 1,81 y 0,76 m respectivamente, sin mover los bordes posteriores ni tocar el mapa de colisiones. La caseta se ubica en el espacio libre junto al giro de la entrada.

## Comprobaciones de geometría

Se ejecutaron las dos funciones de dibujo con detalle activado y desactivado. Se revisaron los argumentos numéricos, las dimensiones positivas y el restablecimiento de la orientación. Para verificar los retiros se compararon esquinas, centro y puntos medios de las cajas de los cuerpos habitables con el ancho de las vías internas. Esta prueba excluye los portones y no evalúa el paso de vehículos a través de accesos privados.

Las huellas y los límites proceden de los datos de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) utilizados en el juego.

### Alero junto a la curva

En la [fotografía de El Heraldo del 22 de abril de 2018](https://www.elheraldo.co/deportes/2018/04/22/el-ovalo-del-nuevo-patinodromo-comienza-a-vestirse-de-gala-485316/), tomada antes de montar la membrana del graderío, se ve la parte posterior de la casa 677169699 entre el borde del bloque crema y los árboles. El volumen alto y el techo más bajo se alinean con la vista de junio. La cubierta secundaria del modelo anterior quedaba casi totalmente dentro de la segunda planta. Se desplazó hacia la carrera 51 y se representaron el borde terracota y los apoyos. Las dimensiones y el detalle de los soportes son estimados.

El [encuadre de referencia](villaPista.md) proyecta la cubierta principal aproximadamente entre las columnas 193 y 254 de una foto de 1000 píxeles. A la derecha, tras ella, aparece una franja rojiza con piezas claras. La cubierta de 677169712 se proyecta entre las columnas 245 y 326. Su orientación y su anchura concuerdan, pero entre las columnas 278 y 323 también se proyectan los techos de las casetas. Se estimó ese acabado en la hilera opuesta, sin elevar 677169712 al nivel de foto individual. Se mantienen las tres piezas de portería y las nueve de Rincón del Parque como aproximaciones. Los árboles impiden separar las cubiertas del fondo.

La [vista del alero](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-petropolis&vista=alero) se acerca a la parte visible tras las gradas. Conserva la [primera cámara de cubiertas](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-petropolis&vista=cubiertas). En la prueba de geometría las esquinas de las piezas nuevas mantuvieron al menos 1,32 m hasta la calzada o sendero más próximos.

### Costado de la primera casa y visera probable

En la esquina inferior derecha de la [vista de junio de 2018](https://pbs.twimg.com/media/Df2glTSWkAAwALE.jpg), [publicada por Alejandro Char](https://x.com/AlejandroChar/status/1008138468772536321/photo/1), el testero de la casa [677169699](https://www.openstreetmap.org/way/677169699) cae bajo la línea clara que separa los faldones. Se aprecia un triángulo claro, un escalón, un hueco oscuro en el piso alto y un alero bajo que sigue el costado. Se conserva la cubierta posterior visible en la toma de abril. Las jambas, la proyección lateral, el número de apoyos y la altura del vano se estiman. En la [vista del acceso](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-petropolis&vista=visera) se pueden comparar ambas alturas.

Más cerca de los árboles aparece una mancha granate de unos 28 por 23 píxeles. Se colocó una visera de ese tono junto a [751602083](https://www.openstreetmap.org/way/751602083), a un lado del paso de vehículos. Está separada del alero del testero. No se identifica el material ni la forma precisa del remate. La franja siguiente se pierde entre las ramas. Esta pieza podría pertenecer a la propia casa en vez de a la caseta. Las tres plantas de la portería, incluida la 751602083, siguen sin recibir una fotografía individual. La toma no permite confirmar su frente, el número de accesos ni la rotulación real.

La [prueba del acceso](prueba_petroAcceso.mjs) usa una segunda calibración, local al primer testero. Tras aproximar la perspectiva con el óvalo y los cuatro tejados se ajustaron nueve marcas de la casa sobre el original de 1000 × 504 píxeles. Con los ejes de `pistaVillaTerreno.js`, cámara en (−60,52 y −45,79), altura 68,39 m y focal 633,46 píxeles, el error cuadrático medio de esas marcas es 6,77 píxeles. El centro del remate granate del modelo se proyecta a (944,3 y 288,4) frente a la mancha observada hacia (942 y 293). La visera no se usó en el ajuste. La aproximación basada en el óvalo completo deja un desplazamiento del orden de dos metros en ese extremo. Por eso se mantiene la atribución como probable.

La visera medida en planta guarda unos 42 cm hasta el borde de la vía privada de 4,30 m y el alero lateral deja más de 4 m hasta las vías del mapa. No se trasladaron el cerramiento ni la puerta. Se probaron la llegada y las tres cámaras de Petrópolis en las dos distancias de dibujo, con Rincón del Parque y los modelos de la pista presentes. Desde la nueva vista, tres rayos llegan al vano, el alero lateral y la visera.

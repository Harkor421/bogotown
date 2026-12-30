# Tres casas de la carrera 59B entre las calles 84 y 85

La [foto 24 de octubre de 2024](https://images.ctfassets.net/8lc7xdlkm4kt/152lzBKBWf8gNhtedC5Fzu/62ab9354181011938065cf09f45351e0/Fotos_LUnique_Oct2024_24.jpg?fl=progressive&fm=jpg&h=394&q=60&w=700) de [L’Unique, Arquitectura y Concreto](https://arquitecturayconcreto.com/proyectos/caribe/lunique-apartamentos/) muestra tres cubiertas a la derecha de la obra, detrás de las copas del arbolado. En primer término está el extremo posterior de [Marymount](rioMarymount.md). Más lejos se encuentra el predio de [Wynwood](https://wynwoodapartamentos.com/) en la carrera 59B #84-119. La obra y el colegio se modelan por separado.

Se usa la foto para **detalle parcial de cubierta**. La perspectiva `manzana` de la casa central encuadra las tres desde el lado de Marymount. También se puede mirar cada techo por separado con `cubierta`. Las tres vistas de acera quedan pendientes de comparación con fotos frontales.

## Correspondencia de predios

El orden y la planta de cada vivienda proceden de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright). Los puntos distritales de nomenclatura en la acera aparecen en el mismo orden. Funcionan como indicios porque la foto no permite leer las placas.

| Destino | Huella | Punto distrital cercano en el juego | Cubierta y volumen |
| --- | --- | --- | --- |
| `riomar-59b-201` | [674911427](https://www.openstreetmap.org/way/674911427) | 84-201 (−1447,2, −1320,6) | Junto al ala del colegio. Se ve el cuerpo posterior de techo gris, más oscuro que la franja delantera, y parte del lateral claro. El remate inclinado del fondo y su pendiente son aproximados. |
| `riomar-59b-185` | [674911426](https://www.openstreetmap.org/way/674911426) | 84-185 (−1429,0, −1312,5) | Gran azotea rectangular gris con una banda transversal blanca. El retranqueo, el cuerpo adosado al costado y las proporciones siguen la planta. Las divisiones del impermeabilizante son interpretativas. |
| `riomar-59b-157` | [674911425](https://www.openstreetmap.org/way/674911425) | 84-157 (−1410,8, −1304,3) | Entre el techo claro y el solar de Wynwood se ven un costado blanco y una parte del techo, con mayor ocultación por árboles. Las doce aristas de la planta giran unos 26° respecto al eje de la cuadra. El fondo achaflanado, la punta hacia la calle y las dos alturas se basan en la cartografía. |

## Comprobación de la foto

Se aproximó la posición de la cámara sobre el terreno del juego con las esquinas del [Madrid](rioMadrid.md), la primera torre de Duville, la intersección de la 85 con la 59B y el extremo del colegio. Se ajustó con los contornos de los techos. En la copia de 700 × 394 píxeles, la proyección aproximada de los centros queda en (523, 339), (537, 315) y (566, 297), en el orden de la tabla. El error de algunos vértices supera los 10 píxeles. Es una guía visual para seguir la secuencia, insuficiente para deducir medidas exactas, pisos o linderos.

El inventario no da pisos para las dos primeras casas. Se conservan los 6 m provisionales y `pisosJuego=0` en ambas. Para la tercera se usa la escala de 3,12 m por piso, 6,24 m en total. Las puertas, ventanas, jardineras, escalones, especies y posiciones de árboles son interpretaciones. Un [anuncio de la cuadra](https://www.fincaraiz.com.co/casa-en-venta-en-andalucia-barranquilla/194629714) describe una casa de dos niveles, pero carece de una placa que la relacione con alguno de estos tres predios. Se descartó como base para asignar pisos o interiores.

## Prueba de la escena

Con terreno y geometría de Three.js, las tres cámaras de acera y las cuatro elevadas alcanzan su propio modelo antes que los otros, Marymount, Duville o L’Unique en ambas escalas. Los vértices de cada vivienda se comprobaron contra las huellas cercanas. Quedan unos 2 m o más hasta el borde de calzada. El recuento de instancias a media distancia y de cerca fue de 84 y 339 para la primera, 84 y 341 para la central, y 120 y 272 para la de planta oblicua. Las fotografías solo se enlazan como referencia.

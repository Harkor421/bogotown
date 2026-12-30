# Calle 105 entre la carrera 50 y el supermercado

En el borde inferior derecho de la [panorámica del GHL Hotel Barranquilla](https://res.cloudinary.com/logicaghl/image/upload/v1688588281/home_horizontal_h5_L_Hj_Z2_abbca7c999.jpg) publicada por [el hotel](https://en.ghlgrandbarranquilla.com/) se ven dos cubiertas detrás de las [casas de la carrera 50](villaTejas106.md). Se trata de dos **detalles de cubierta** en una misma fotografía. Los accesos desde la calle 105 y buena parte de los muros quedan fuera de la imagen. No hay placa legible, nombre de conjunto ni local confirmado.

| Vista | Planta de [OpenStreetMap](https://www.openstreetmap.org/copyright) y centro en el juego | Pista de numeración distrital | Altura y referencia |
| --- | --- | --- | --- |
| `villa-105-cubierta-gris` | [676311612](https://www.openstreetmap.org/way/676311612) · −3936,8 / −1467,9 | Calle 105 #50-15 | Tres pisos, 9,36 m. Cubierta gris con juntas, testero claro, franja oscura, algunos huecos superiores y parte del pretil. |
| `villa-105-cubierta-vino` | [676311616](https://www.openstreetmap.org/way/676311616) · −3932,3 / −1485,1 | Calle 105 #50-39 | Dos pisos, 6,24 m. Faldón color vino y techo claro detrás. Asignación probable por la secuencia de volúmenes hasta el supermercado. |

El eje local de fachada sigue la calle 105 con giro de 1,13 radianes. El primer punto de la capa de numeración, −3926,9 / −1463,2, se proyecta a 0,03 m del centro en la dirección de la fachada de 11,26 m. El segundo, −3930,8 / −1482,6, queda a unos 1,62 m del centro en la fachada de 17,81 m. El [anuncio de un dúplex en la calle 105 #50-15](https://www.booking.com/hotel/co/apartamento-duplex-de-3-habitaciones-en-el-norte-de-la-ciudad.en-gb.html) menciona una terraza. Se usó como comprobación de la nomenclatura. No documenta la forma exterior del edificio.

## Comprobación de la perspectiva

Se trabajó con la copia de 1000 × 738 píxeles. Detrás de los dos tejados de arcilla, la cubierta gris ocupa aproximadamente las columnas 820 a 947 y el faldón rojo aparece hacia las columnas 925 a 1000, cortado por el borde. Se mantuvieron las alturas de las dos plantas del juego. Los dos encuadres de prueba son ajustes de la misma imagen. Se usaron los volúmenes del hotel, Gran Boulevard y las cubiertas más próximas de la carrera 50. El segundo ajuste también incorpora las esquinas de la cubierta gris.

| Ajuste | Posición x, z y cota absoluta en m | Rumbo y giro de imagen en radianes | Focal y centro en píxeles |
| --- | --- | --- | --- |
| Referencias del entorno | −3939,74 / −1323,18 / 91,08 | −0,25414 / 0,00811 | 1356,43 · 500 / 374,63 |
| Con esquinas del tejado | −3931,39 / −1319,71 / 91,61 | −0,30561 / 0,01683 | 1402,41 · 500 / 372,64 |

Se lanzaron rayos desde las dos posiciones hacia los píxeles de la foto, con eje óptico horizontal y las cuatro maquetas vecinas visibles. En ambas pruebas el píxel (880, 673) da en la cubierta gris de 676311612 y los puntos (969, 685) y (943, 693) dan en el tejado vino de 676311616. El techo de la planta baja [751951945](https://www.openstreetmap.org/way/751951945), a 3,12 m, queda centrado por debajo del recorte en ambos ajustes. No se le asignó ninguna de estas referencias.

El ajuste local tiene errores de varias decenas de píxeles en los remates del fondo. Sirve para ordenar las cubiertas y descartar la planta baja, con incertidumbre en el reparto de las terrazas entre casas y en las dimensiones de cada paño. Las fachadas inferiores, ventanas completas, texturas, juntas, retranqueos interiores y vanos hacia la 105 se aproximan. La segunda planta conserva el entrante lateral que señala el mapa. Se puede revisar el resultado con `vista=cubierta` en ambos destinos.

Con el terreno y las mallas de `tallerUrbano` se comprobaron 52 y 134 instancias de la primera casa a distancia media y corta, y 64 y 150 de la segunda. Los vértices fueron finitos y no entraron en otras plantas. El margen mínimo al borde de la calzada fue de 6,64 m. Las cámaras de calle y las dos vistas elevadas alcanzaron primero el edificio correspondiente en ambos niveles de detalle. Las colisiones siguen las plantas originales. Los modelos solo utilizan geometría y materiales del juego.

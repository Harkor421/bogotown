# Riomar · costado par de la carrera 58 entre calles 85 y 86

Las fotos de dos proyectos de DDES muestran la misma hilera desde distintos puntos de la carrera 57. La comparación permite reconocer las cubiertas y partes del segundo piso. Los árboles y las casas de la acera opuesta ocultan buena parte de los bajos. Los cuatro modelos siguen **parciales**. Los nombres del buscador describen rasgos de la casa y no identifican un conjunto ni a sus ocupantes.

## Fotos contrastadas

En la galería de [Arte 57](https://ddes.co/proyecto-arte57/) se usaron cuatro tomas aéreas.

- [Dron 5](https://ddes.co/fotos/arte57-dron5.jpg) muestra la casa blanca de ventanas turquesa por la izquierda de la torre, detrás de la primera línea de casas.
- [Dron 4](https://ddes.co/fotos/arte57-dron4.jpg) permite seguir la fachada turquesa, el toldo lateral azul, la cubierta clara que asoma entre las copas y la casa blanca junto al vehículo azul.
- [Dron 3](https://ddes.co/fotos/arte57-dron3.jpg) separa la visera negra detrás del árbol, la abertura redonda de la siguiente casa y el remate oscuro de la última.
- [Dron 2](https://ddes.co/fotos/arte57-dron2.jpg) aporta otra vista del frente blanco de la tercera y de la terraza de su vecina.

En la [galería de Casa Grande](https://ddes.co/proyecto-casagrande/) se contrastó la [vista sobre la manzana](https://ddes.co/fotos/dron-casagrande-video.jpg). Las tres primeras casas se reconocen en el fondo, a la izquierda de la torre. La cuarta queda oculta en esta toma. No se usaron las visualizaciones del proyecto como prueba de las fachadas vecinas. El juego no descarga ni incorpora las fotos.

## Huellas y evidencia

Las referencias de la columna de dirección son puntos próximos del [callejero del Distrito](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105), según el archivo `numeracion.bin`. No hay placas legibles en estas tomas. Las huellas del sector `-7005` provienen de © colaboradores de [OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright).

| Modelo | Huella | Cerca de la carrera 58 | Centro en el juego (x, z) | Rasgos reconocibles y límites |
| --- | --- | --- | --- | --- |
| `riomar-turquesa-58` | [674911850](https://www.openstreetmap.org/way/674911850) | 85-112 | −1696,2 / −1276,5 | Fachada blanca ancha, vanos turquesa en ambos lados, hueco central alto y parte de un toldo lateral. La foto sugiere dos plantas en una huella sin conteo. |
| `riomar-visera-58` | [674911849](https://www.openstreetmap.org/way/674911849) | 85-80 | −1673,9 / −1269,4 | Pabellón claro con franja superior oscura retirada hacia el fondo. La profundidad del retiro y el reparto de cristales son aproximados. |
| `riomar-oculo-58` | [674911851](https://www.openstreetmap.org/way/674911851) | 85-62 | −1658,8 / −1257,6 | Paño blanco entre dos árboles. La mancha oscura redonda se interpreta como óculo. Se distingue una banda de vidrio a la izquierda y un vano con arco bajo a la derecha. |
| `riomar-terraza-58` | [675205034](https://www.openstreetmap.org/way/675205034) | 85-48 | −1644,5 / −1248,6 | Frente angosto claro, ventanal azul gris y cubierta oscura sobre la terraza. La asignación a esta huella es la más provisional y se apoya en el orden en dos vistas oblicuas. |

## Cómo contrastar la posición

1. Siguiendo la acera par hacia la 85, los puntos del callejero caen a 0,79, 0,30, 1,40 y 0,22 m de los ejes transversales de las cuatro fachadas. El ancho de estas disminuye en ese orden, de 19,73 a 9,21 m. El edificio de la visera tiene el mayor retiro.
2. Se usó el marco local de Arte 57, con origen (−1722,45, −1189,82) y ángulo −0,489 rad. En ese marco los centros de las huellas quedan en (−17,54, −88,85), (5,48, −93,06), (24,35, −89,74) y (41,20, −88,51). Las casas de primer plano, entre carreras 57 y 58, quedan por delante de esa línea.
3. Se estimó la proyección horizontal usando las aristas de Arte 57, las cubiertas de las casas contiguas y las de la manzana de Casa Grande. A 1000 píxeles de ancho, el centro de la primera casa cae cerca de x = 204 en Dron 5. Los frentes de las tres siguientes se proyectan cerca de x = 683, 806 y 924 en Dron 3 con un plano común a −77,1 m. Algunos controles difieren hasta unos 80 píxeles. Por eso se cruzaron los colores, el orden, los retiros y la continuidad entre tomas antes de asociar las fotos a la cartografía.

## Alcance en el juego

Se mantienen dos pisos en las tres huellas con conteo. Las alturas a cornisa elegidas son 6,73, 6,65, 6,56 y 6,59 m, respectivamente. Los equipos, petos y la cubierta de la cuarta llegan a 7,26, 7,44, 7,17 y 8,13 m en el modelo. Son estimaciones. Puertas, entradas de vehículos, jardines, costados y traseras requieren fotos de calle. No se verificaron interiores ni la vigencia de cada acabado.

Cada casa ofrece una vista desde la carrera 58 y dos perspectivas elevadas para revisar el frente y la cubierta. En la prueba aislada con el terreno del juego y Three, las tres visuales por casa alcanzaron el modelo correspondiente en ambos niveles de detalle. Las copas se aproximaron con esferas para esta prueba. Ningún vértice de las piezas instanciadas invadió las huellas vecinas y la distancia mínima al borde de la calzada fue de 0,74 m.

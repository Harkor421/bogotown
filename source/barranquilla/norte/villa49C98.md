# Villa Santos, carrera 49C entre calles 98 y 99

La [vista de calle en Evendo](<https://media.evendo.com/locations-resized/ShoppingImages/1440x800/345eca09-7075-4313-9ae6-bfdeeab94718.5161&pitch=0&thumbfov=100>) muestra un frente de dos niveles en tonos crema y parte de la reja oscura del vecino. Se usó como referencia de geometría, materiales y proporciones. El juego no descarga la foto. Se omitieron el vehículo, los nombres comerciales y las placas ilegibles.

| Destino | Identificador del inventario | Elementos visibles | Pendientes |
| --- | --- | --- | --- |
| `villa-49c-crema` | [osm_-14004_751630088](https://www.openstreetmap.org/way/751630088) | Dos niveles, un paño blanco por encima de la cornisa, viga clara, ventanas oscuras y con persiana, barrotes claros, franja de piso rojizo, jardinera y árbol de copa redonda. Delante hay un poste con vueltas de cable. | Asignación probable. No se distinguen los extremos ni la distribución del fondo. La división de viviendas, los vanos ocultos por los árboles y las acometidas son aproximaciones. |
| `villa-49c-reja` | [osm_-14004_751630089](https://www.openstreetmap.org/way/751630089) | En el extremo derecho de la misma toma se distinguen un portón oscuro, una puerta más estrecha, un murete blanco con reja y un muro alto de fondo con pequeños huecos. | Vista parcial. La separación precisa de las dos parcelas no se lee. Se conserva el retiro de unos 2,36 m respecto del frente contiguo y se estiman las ventanas y el volumen de dos niveles. Falta una toma frontal propia. |

## Ubicación y contraste

La [página de Evendo](<https://evendo.com/locations/colombia/barranquilla/villa-santos/shop/tienda-mercadito-de-villa-santos>) y [Waze](<https://www.waze.com/es/live-map/directions/co/atlantico/barranquilla/tienda-mercadito-de-villa-santos?to=place.ChIJs7EgmFMs9I4RbGhcwf6jCh0>) dicen carrera 49 #98-43. [Yandex](https://yandex.com/maps/org/store_mercadito_de_villa_santos/94115884062/) sitúa el mismo nombre en la carrera 49C #98-53. La foto no muestra un comercio identificable. Se usó el nombre para contrastar la ubicación, sin asignarlo a las viviendas.

El punto de [la ficha de ubicación](https://www.google.com/maps/search/?api=1&query=Mercadito%20de%20Villa%20Santos&query_place_id=ChIJs7EgmFMs9I4RbGhcwf6jCh0) se estimó a partir de cinco distancias del directorio. Desde 11.008245, −74.830790 se obtuvieron 21 m. Desde las dos consultas hacia el este y el oeste se obtuvieron 71 y 31 m. Las consultas al norte y al sur dieron 42 y 61 m. El ajuste a esas lecturas redondeadas da aproximadamente 11.008317, −74.830973, en el punto (−3385, −920) del juego. No es una medición del lindero.

Se tomó como origen el centro del borde entre (−3375,3, −913,1) y (−3389, −919,7) de la primera huella. El eje horizontal crece hacia la calle 99. El punto del directorio queda a unos 4,1 m a la derecha del centro y 2 m por delante del borde. La [numeración distrital](../direcciones/NUMERACION.md) permite comprobarlo.

| Placa de la 49C | Distancia horizontal desde el centro del frente | Separación del plano de fachada |
| --- | ---: | ---: |
| 98-43 | −17,14 m | 3,71 m |
| 98-53 | −4,53 m | 3,85 m |
| 98-59 | 3,88 m | 3,79 m |
| 98-69 | 12,29 m | 3,96 m |
| 98-77 | 20,70 m | 3,90 m |

El borde de la primera huella mide 15,21 m y abarca las proyecciones de 98-53 y 98-59. El de la segunda va aproximadamente de 9,47 a 24,77 m y abarca 98-69 y 98-77. El punto del directorio y la placa de Yandex coinciden en la primera huella. La placa 98-43 queda fuera de ambas. Por esa discrepancia las vistas solo dan la vía. En el modelo no se presupone un pasaje privado entre las casas.

## Comprobaciones

En la primera versión se comparó una proyección del modelo con la foto desde unos 12,6 m de la fachada. Las dos cámaras peatonales del juego están fuera de la calzada, en el separador y la acera respectivamente. Se comprobó cada anclaje contra los polígonos de la zona y se ejecutó de forma aislada el control de mallas y encuadre de `prueba_conjuntos_norte.mjs` con el terreno. Ambas vistas alcanzaron los frentes. El primer modelo usa 145 instancias a media distancia y 319 de cerca. El segundo usa 110 y 131. En 3.200 puntos muestreados de los límites de rejas, jardinera y poste no se detectaron invasiones de edificios ni de la calzada.

Geometría base de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright).

## Segunda comparación con la toma de la 49C

La opción [Dos casas y el portón](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-49c-crema&vista=foto) conserva el mismo punto de vista al cambiar de una casa a otra. Se ajustaron las posiciones del poste, del cerramiento y de las tres copas. Hay un paño de jardinera de canto curvo y la hoja oscura de la ventana izquierda queda más arriba. La merma de altura de la reja vecina se resolvió bajando el arranque, sin modificar la parte alta del portón. La bifurcación del árbol y las sombras del cableado delante del paño se estiman.

La foto de Evendo se midió a 1000 × 556. En el sistema horizontal del primer frente, el ojo queda a 4,317 m hacia la derecha y 14,189 m hacia la calle, 3,069 m sobre la cota del origen. La focal ajustada es 483,225 píxeles. Las rotaciones locales de la cámara son −0,02849 y 0,16376 radianes. La raíz del promedio de los errores de proyección al cuadrado sobre los 32 puntos usados en el ajuste es 8,76 píxeles. Es una medida del encaje de esa imagen. No verifica los límites de la propiedad ni los metros de altura.

| Referencia | Píxeles en la foto | Proyección aproximada |
| --- | --- | --- |
| Borde superior izquierdo del paño blanco | 320, 41 | 321, 48 |
| Extremo superior derecho de la persiana | 478, 97 | 472, 98 |
| Extremo inferior derecho del ventanal de abajo | 506, 233 | 506, 232 |
| Arranque del portón negro | 692, 362 | 695, 348 |
| Bucle de cable superior | 183, 101 | 181, 104 |
| Base del árbol | 682, 389 | 670, 391 |

El coche y la escalera que lleva tapan la zona de rodadura. La cámara no agrega objetos de paso a la parcela. Continúa pendiente leer las placas en una toma sin oclusiones.

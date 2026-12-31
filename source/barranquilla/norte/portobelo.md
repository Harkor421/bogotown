# Portobelo, calle 99 con el acceso de la 58-99

La [constructora](https://obycon.com/portfolio/portobelo/) identifica el proyecto por dirección, tres torres de dieciséis pisos y 192 apartamentos. En [la foto de la calle](https://obycon.com/wp-content/uploads/Portobelo-3.jpg) se lee la dirección en dos líneas sobre el muro a la derecha de las escaleras. La imagen se usó como referencia externa. Toda la geometría se dibuja en el juego.

## Qué se puede reconocer

La [vista de la escalinata](../../../dist/barranquilla/index.html?idioma=es&lugar=buena-portobelo&vista=escalinata) muestra el borde de la visera por delante de los dos pilares redondos, el ventanal del vestíbulo, la celosía a la derecha y el paso de carros a la izquierda. La escalera tiene divisiones con pasamanos. En la [vista de la placa](../../../dist/barranquilla/index.html?idioma=es&lugar=buena-portobelo&vista=letras) se ve la jardinera baja y el antepecho junto al vidrio.

| Huella | Lectura de la imagen de 1000 × 750 | Límites |
| --- | --- | --- |
| [682888716](https://www.openstreetmap.org/way/682888716) | Ala de balcones en sombra y huecos a la derecha. En el modelo las visuales desde los píxeles (796,112), (880,116) y (983,231) interceptan el ala próxima. | El portal común no muestra las puertas individuales de los apartamentos. |
| [682888717](https://www.openstreetmap.org/way/682888717) | Detrás de la visera, el testero crema alterna balcones cortos y ventanas. Atribución probable por distancia y ritmo de las losas. En el modelo las visuales de (649,63) y (719,82) viajan unos 82 m antes de interceptarlo. | Se repite este motivo en los otros testeros por analogía. No se pudo confirmar la planta baja. |
| [682888718](https://www.openstreetmap.org/way/682888718) | Tercer cuerpo documentado en la ficha del conjunto. | Sin foto individual confirmada, se conserva la clasificación de conjunto. |

## Comprobación del encuadre

La posición del portal se estimó siguiendo el borde del lote hacia el acceso vehicular y manteniendo las dos primeras torres detrás del vestíbulo. Se ajustaron la cámara y las proporciones con 24 referencias de la visera, pilares, escalera, paños del vestíbulo y placa. Algunas referencias señalan ejes o prolongaciones de aristas tapadas por vidrio, antepechos o plantas. El error cuadrático medio de proyección es 5,70 píxeles en la misma toma usada para el ajuste. Las alturas, distancias y dimensiones de la entrada son estimaciones. Las piezas del interior y las caras posteriores siguen sin confirmación.

Desde la raíz del repositorio, `node source/barranquilla/norte/prueba_portobelo.mjs` comprueba estos puntos, los primeros impactos visibles de nueve rayos y la lectura de la placa en una cámara de 390 × 844. `node source/barranquilla/norte/buenaFotos.mjs` comprueba las colisiones adicionales en el predio, la separación del jardín y la escalera respecto a las calles y la visibilidad de la entrada desde la posición del jugador.

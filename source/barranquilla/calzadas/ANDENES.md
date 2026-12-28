# Bordillos de la carrera 52

Se inspeccionaron 78 fotografías del recorrido de kaartcam de 5 de febrero de 2018 entre los ID de Commons 189328000 y 189328600 disponibles en el álbum local. Las tomas son principalmente laterales. Se contrastaron los indicios más claros con vistas contiguas y con la resolución original de Commons. En este tramo no se confirmó un bache profundo de calzada. Se modelaron tres daños en la arista del andén que aparecen en las fotos. No se dispone de mediciones de profundidad ni de comprobación reciente de su estado.

| Evidencia | X, Z del centro | Tramo del motor y paño | Dimensiones aproximadas | Certeza visual |
|---|---|---|---|---|
| [Concreto desplazado](https://commons.wikimedia.org/?curid=189328118) en la [unión con el acceso vehicular](https://commons.wikimedia.org/?curid=189328121) | 1285,949 y 951,981 | 16474, 4 | 72 × 24 cm | Alta |
| [Desgranamiento del borde](https://commons.wikimedia.org/?curid=189328135) junto al [andén pintado de rojo](https://commons.wikimedia.org/?curid=189328137) | 1315,075 y 942,706 | 16475, 6 | 80 × 23 cm | Media |
| [Desprendimiento bajo las baldosas](https://commons.wikimedia.org/?curid=189328283) junto al [escalón de la fachada turquesa](https://commons.wikimedia.org/?curid=189328285) | 1419,772 y 920,881 | 16477, 9 | 86 × 19 cm | Alta |

Los ID se refieren a fotos de kaartcam en Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Se usan para referencia visual. La geometría es propia y se apoya en la [vía 107368462 de OpenStreetMap](https://www.openstreetmap.org/way/107368462) y las [huellas vecinas](https://www.openstreetmap.org/copyright).

## Reconstrucción

La ubicación del inventario corresponde a la cámara. La proyección se obtuvo alineando el movimiento de la cámara con las fachadas y el extremo de los accesos visibles. Se usaron de referencia el acceso y el frente de la huella 779915988, la transición entre 793488832 y 793488833 y el encuentro de 793488758 y 793488759. Se colocaron las roturas al lado derecho de la calle en el sentido del eje de OSM, hacia Z positivo. El primer punto se desplazó al paño libre contiguo, porque parte del área de andén dibujada en el juego coincide con el edificio de la casa azul.

La separación transversal al eje es 3,365 m. Los decimales garantizan el encaje con la cuadrícula del juego. La incertidumbre de ubicación es del orden de 2 a 3 m, estimada por la distancia entre tomas y la diferencia entre los puntos de cámara y el eje. Se tomaron los tamaños como fracciones de la retícula de baldosas y el ancho del acceso, con cotas adaptadas a los 7,8–8,2 cm del borde del juego. Las alturas pertenecen a la simulación. Los daños se representan con perfil dentado, una pieza elevada en el primer tramo y pérdidas de superficie en los otros dos.

Se descartaron las obras en la carrera 50, el posible drenaje de [189328106](https://commons.wikimedia.org/?curid=189328106), los trazos en el [cruce con 49B](https://commons.wikimedia.org/?curid=189328250), las [juntas transversales en la carrera 53](https://commons.wikimedia.org/?curid=189328412) y las tapas y zonas oscuras de la avenida 11 de Noviembre. La [rotura junto al local azul](https://commons.wikimedia.org/?curid=189328391) quedó fuera por aparecer en una sola vista y coincidir en el juego con la huella 793478613.

## Uso

En mobiliario.js, dentro de anden(s,lado), omitir el paño original con `if(tramoRoto(s.id,lado,b))continue` tras la prueba de espacio libre. Llamar una vez por celda a `andenesRotos(m,i,j)`. Los tres paños pertenecen a la celda 5,3. Sus cotas se leen en metros con `alturaAnden(x,z)`. Esta función devuelve cero fuera de los tres paños intervenidos. La malla y la lectura física comparten triángulos y diagonal. Si cambia el corte vial o el paso de 3,14 m, hay que volver a validar índices y despiece.

Las posiciones y cámaras están en bordillos.json. El ángulo de cada arista es atan2(dz,dx). Las cámaras emplean el rumbo del juego y una inclinación de 0,688 radianes desde la calzada. Son puntos de inspección sin tráfico. La comprobación con el inventario de manzanas confirmó la existencia de los tres tramos originales, 240 cuadriláteros de sustitución y 380 triángulos de apoyo. Se comprobó la cota de cada centro de triángulo frente a la malla.

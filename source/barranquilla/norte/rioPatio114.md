# Riomar alrededor del patio de la carrera 59

El [módulo de los patios](../../../dist/barranquilla/rioPatio114.js) contiene siete destinos. Una foto interior y una panorámica permiten reconstruir parte del jardín. Dos vistas lejanas muestran la zona de la cubierta de la 58. Las otras cinco piezas tienen planta individual y siguen pendientes de fotos propias. No se incorpora ninguna de las imágenes al juego.

## Registro

Los centros están en metros del juego. Los enlaces de la primera columna llevan a los contornos de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright). El guion indica un número de plantas sin verificar. La altura indicada para el patio es la de la tapia frontal.

| Huella | Destino | X, Z | Pisos / m | Evidencia | Alcance |
| --- | --- | --- | --- | --- | --- |
| [696668456](https://www.openstreetmap.org/way/696668456) | riomar-patio-114 | -1404.3, -1243.9 | — / 2.55 | detalle | Plazoleta, portón, tapia y setos en dos vistas. La placa 8478 queda en la casa vecina. Pavimento, vegetación y linderos aproximados. |
| [697242586](https://www.openstreetmap.org/way/697242586) | riomar-gris-58-72 | -1430.5, -1155.6 | — / 6 | detalle de grupo | Franja gris y borde claro probables en la foto de grupo. La tapa un árbol en la vista desde Duville. Pisos, vanos y acceso estimados. |
| [675202763](https://www.openstreetmap.org/way/675202763) | riomar-patio-84-este | -1469, -1285.9 | — / 3.33 | planta | Planta aislada entre la piscina y el colegio. La arboleda oculta el fondo. Sin foto propia, relación de predio, uso ni altura comprobados. |
| [675202764](https://www.openstreetmap.org/way/675202764) | riomar-patio-84-centro | -1475.5, -1296.7 | — / 3.33 | planta | Solo se conoce la planta de unos 3,7 por 3,5 m. La puerta, las ventanas y la altura son supuestos. Sin foto individual. |
| [675202765](https://www.openstreetmap.org/way/675202765) | riomar-patio-84-oeste | -1469.6, -1300.7 | — / 3.33 | planta | Planta de unos 3,4 por 7 m. El alzado es una interpretación sin foto atribuida. No se ha identificado el uso ni el acceso. |
| [674911864](https://www.openstreetmap.org/way/674911864) | riomar-paso-59-85 | -1575.5, -1323.3 | — / 6 | planta | Solo se ha contrastado el perímetro, con una hendidura de 7,7 m. Faltan la placa, el número de plantas y fotos de la calle. |
| [674911865](https://www.openstreetmap.org/way/674911865) | riomar-quiebres-85 | -1555.6, -1307.8 | 2 / 6.24 | planta | Dos pisos según el mapa y planta con tres entrantes. La foto aérea corta esta esquina. Lado de acceso, ventanas y acabados pendientes. |

Los indicios de numeración proceden de la [capa distrital](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105), consultada en la copia local de `numeracion.bin`. Se conservan como referencias de posición. Las medianeras, accesos y la pertenencia a un mismo conjunto precisan evidencia adicional.

## Patio entre la cancha y la piscina

La [ficha de la SAE 040-15552](https://www.saesas.gov.co/transparencia-y-acceso-a-la-informacion-publica/5-tramites-y-servicios/arriendos/arrendamientos/casa-040-15552) indica la carrera 59 a la altura de 84-114. El punto distrital correspondiente queda en (−1414,5, −1223,8), frente a los impares 84-115 y 84-133. La vivienda con la placa 8478 de la primera imagen ya está en la [huella vecina 697242594](rioVillas.md). La galería no demuestra que una sola placa corresponda a los dos espacios.

La [foto 14 de la SAE](https://www.saesas.gov.co/files/9ecd29f8-1a6d-452b-aa75-4b3e6952700a/9ecd2f15-020e-4ceb-8695-00747ef25148/images-14.jpg?size=original) se toma desde dentro del patio hacia la carrera. Se distinguen el portón oscuro a la izquierda, una tapia con barrotes verticales, el pavimento de tonos cálidos, un bolardo y franjas de vegetación. La vista `adoquines` intenta recuperar esta relación en pantalla. La altura de la tapia, el ritmo de los barrotes, el trazado exacto del pavimento y el número de bolardos son estimaciones.

La [panorámica T1 de Duville](https://urbatichomes.com/wp-content/uploads/2022/02/Duville-T1-Pano1-A.jpg) de [Urbatic Homes](https://urbatichomes.com/property/duville-barranquilla/) ofrece la contravista. Con la [proyección del sector](rioDuville84.md), la antigua hipótesis de techo a 8 m cubriría en el fotograma de 1000 × 563 aproximadamente U 633–871, V 478–581. Allí se ven pavimento al aire libre, ramas y senderos entre la piscina de 674911424 y la cancha de 697242594. La abertura está cerca de (740, 485), la explanada en U 705–828, V 493–519 y la conexión hacia la cancha alrededor de U 699. Una [vista histórica publicada en 2020 por Cinco8](https://www.cinco8.com/wp-content/uploads/2020/07/7-1024x381.jpg) también ayuda a orientar el patio respecto de la cancha. Las fechas de las referencias no certifican el estado actual.

Se conserva el centro de 696668456 para el inventario. La superficie central queda abierta y el módulo entrega nueve polígonos de colisión en `solidos` con sus alturas en `altosSolidos`. Tres corresponden a muros con portón cerrado, tres a jardineras y tres a bolardos. La integración debe excluir el volumen genérico de ocho metros de las colisiones y del horizonte. La vista `jardin` muestra la posición relativa de los espacios.

## Cubierta de la carrera 58

El indicio 84-72 de la carrera 58 está en (−1440,7, −1135,9), próximo a 697242586. En la imagen T1 de Duville, aplicando la corrección horizontal local de unos 8 px de la [ficha de la 58](rioCarrera58.md), la planta se proyecta en U 700–748, V 372–392. El centro cae cerca de (726, 381), tras la vegetación y la zona de terraza de 696668462.

La segunda referencia es el [fondo del montaje urbano de L’Unique](https://www.arquitecturayconcreto.com/_next/image?q=75&url=https%3A%2F%2Fimages.ctfassets.net%2Fih43ajwqz8od%2F5Yi1FoKnxFi0e7gEZpd1cH%2F329477e19b5254d2bae3cf6ad3065bec%2Frender-lunique-urbanismo.jpg&w=3840), en la galería del [proyecto de Arquitectura y Concreto](https://www.arquitecturayconcreto.com/proyectos/caribe/lunique-apartamentos). En U 673–743, V 289–313 aparece parte de una franja gris con bordes más claros entre 696668464 y 696668457. Un árbol tapa parte del límite. La composición del techo es tentativa. Se usó el entorno fotografiado, excluyendo la torre dibujada. El zócalo responde a la familia gráfica [0, 5, 0, 3] del juego. No hay evidencia suficiente sobre los materiales construidos, el acceso ni el número de pisos.

## Las cinco plantas sin foto atribuida

Las tres piezas menores 675202763, 675202764 y 675202765 caen fuera de T1 en (1093, 452), (1134, 442) y (1149, 453). En la [panorámica T3](https://urbatichomes.com/wp-content/uploads/2022/02/Duville-T3-Pano1-A.jpg) quedan en (6, 393), (36, 391) y (42, 396), ocultas por el primer plano. En el fondo de L’Unique caen cerca de (401, 358), (370, 368) y (360, 361), bajo vegetación y junto a la cubierta del colegio. Se conservan tres plantas separadas con los 10/3 m provisionales del juego. Las puertas interiores se representan como hipótesis. Quedan pendientes el uso y cualquier relación con el colegio, las casas o la piscina.

674911864 y 674911865 salen de T1 por la derecha, con U 1185 y 1160, y tienen la misma oclusión en T3. Sus centros proyectados en L’Unique son (209, 581) y (300, 512), por debajo de la imagen. El borde del encuadre apenas roza la esquina. El punto de la calle 85 cerca de 59-21 (−1557, −1304,8) se sitúa en 674911865, que cuenta con dos pisos registrados. La vecina 674911864 carece de placa y número de niveles comprobados. Los vanos, zócalos, puertas y colores de estas cinco piezas solo sirven como interpretación gráfica.

## Reproyección del entorno de L’Unique

El ajuste aproxima una cámara de perspectiva en la imagen de 1000 × 496 px. Las filas contienen X, Z, altura sobre el terreno, U, V y un factor opcional para reducir el peso de los controles dudosos. El error cuadrático medio en distancia de imagen es 10,61 px. Si se multiplica cada distancia por su factor antes de calcular la media sobre los 22 controles, resulta 8,30 px. El margen excede el ancho aparente de varias piezas menores. Tampoco permite identificar una fachada oculta por proximidad.

```js
const camara = [-1700.417170432, -1275.835325921, 188.745006933, 0.110075397, 0.315340136, 704.413581609, 0.002993251]
const controles = [
  [-1508, -1309.5, 10.6, 308, 398],
  [-1504.2, -1307.8, 10.6, 330, 375, 0.5],
  [-1519, -1284.8, 10.6, 405, 414],
  [-1487.3, -1263.3, 10.6, 465, 359],
  [-1480.9, -1284.4, 10.6, 401, 352],
  [-1500.6, -1293, 10.6, 371, 379],
  [-1370.6, -1223.7, 6, 534, 270],
  [-1290, -1234, 28, 492, 185],
  [-1437, -1268, 0, 443, 330],
  [-1490.3, -1351.4, 0, 198, 420],
  [-1457, -1303, 6, 362, 341],
  [-1438.5, -1297, 6, 381, 324],
  [-1461, -1278.9, 6.32, 436, 328, 0.6],
  [-1429.6, -1242.4, 6.32, 499, 308],
  [-1446, -1190.1, 7.603, 654, 313, 0.8],
  [-1435.5, -1211.6, 7.603, 603, 307, 0.8],
  [-1359, -1207, 6, 562, 259],
  [-1389, -1222, 6, 532, 278],
  [-1544.7, -1274.1, 0, 438, 489],
  [-1428.8, -1437.4, 0, 32, 337, 0.5],
  [-1430.8, -1259, 6, 472, 308],
  [-1310.7, -1213.1, 12.48, 520, 219]
]

function proyectar(x, z, altura, cota) {
  const [X, Z, Y, giro, inclinacion, focal, balanceo] = camara
  const {cos, sin} = Math
  const u = x - X, v = z - Z, y = Y - cota(x, z) - altura
  const lado = v * cos(giro) - u * sin(giro)
  const fondo = u * cos(giro) + v * sin(giro)
  const k = focal / (fondo * cos(inclinacion) + y * sin(inclinacion))
  const a = lado * k, b = (y * cos(inclinacion) - fondo * sin(inclinacion)) * k
  return [500 + a * cos(balanceo) - b * sin(balanceo),
          248 + b * cos(balanceo) + a * sin(balanceo)]
}
```

El mismo ajuste sitúa 674911422 cerca de (245, 494), en el corte inferior, y 675202761 y 675202762 en (167, 467) y (199, 459). Son referencias para revisar el encuadre. Ninguna de esas tres huellas se modifica aquí.

## Pruebas de geometría

Se generaron ambas calidades con Three.js, el terreno y el taller urbano del juego, junto a 24 modelos vecinos y las demás plantas cercanas extruidas. Los 16 rayos centrales de cámara dieron primero en su propio modelo. Los vértices muestreados quedaron fuera de las plantas vecinas, con un margen mínimo de 0,45 m hasta el borde de la calzada. El ensayo comprueba las mallas y las cámaras. La verificación de los recorridos del jardín requiere integrar también los cambios de colisión en geografía.

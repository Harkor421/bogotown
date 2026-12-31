# Cuatro plantas alrededor de la 91 en Altos de Riomar

Las formas se obtuvieron de los polígonos de [OpenStreetMap](https://www.openstreetmap.org/copyright) en la distribución del juego. Las cuatro quedan a nivel **planta**. Ninguna tiene una fotografía propia de fachada identificada. Se conserva cada polígono con su colisión y su propio destino. Los marcos de ventana se orientan según los tramos de la planta. El color, los huecos, los remates, la posición de las puertas y las plantas ornamentales son provisionales. Las denominaciones describen la geometría sin adjudicar un nombre de conjunto.

| Destino y vista | Referencia y centro (m) | Superficie en planta | Altura del juego |
| --- | --- | --- | --- |
| [riomar-curva-59](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-curva-59&vista=planta) | [674644021](https://www.openstreetmap.org/way/674644021) · −2075,5 / −1670,4 | 437 m² | 6,24 m, dos plantas |
| [riomar-escuadra-91](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-escuadra-91&vista=planta) | [674644022](https://www.openstreetmap.org/way/674644022) · −2019,5 / −1683,3 | 782 m² | 8 m provisionales, pisos sin verificar |
| [riomar-fondo-58](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-fondo-58&vista=planta) | [674728106](https://www.openstreetmap.org/way/674728106) · −2105,7 / −1681,7 | 120 m² | 6,24 m, dos plantas |
| [riomar-anexo-58](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-anexo-58&vista=planta) | [674728107](https://www.openstreetmap.org/way/674728107) · −2097,5 / −1673 | 99 m² | 3,33 m provisionales, pisos sin verificar |

## Qué se puede situar

- **Carrera 59.** Se modelaron las dos curvas del costado junto a la esquina mediante sus segmentos, incluidos el arco grande y el saliente más angosto. El punto distrital KR 59 91-41 (−2063,2, −1680,7) está fuera del contorno. Es una pista para buscar el acceso. No se lo asigna como dirección confirmada.
- **Calle 91.** El volumen en escuadra tiene un frente de 33,82 m con un ala posterior de unos 19,3 m de ancho. CL 91 59-27 (−1999,1, −1671,4) queda a 7,6 m de la cara larga hacia la calle, sobre el lado impar. La placa sigue por comprobar. Es un edificio distinto a los [dos del lado par](rioVentanales.md).
- **Pasaje desde la 58.** Las dos piezas tienen en común un costado hacia una vía sin nombre de 4,3 m de ancho que gira tras Areia. Una sigue un polígono escalonado de diez vértices. La otra ocupa un rectángulo de unos 8,2 × 12,1 m. La planta no acredita el uso de garaje, una administración común ni el carácter privado de la vía. Se mantienen el giro y la franja libre. KR 59 91-65 (−2081,1, −1698,8) queda a más de 20 m de los bordes. No se le adjudica a estas construcciones.
- Se mantuvieron las huellas y el acceso de [Arbebla](rioArbebla.md). Faltan fotografías desde el fondo y desde la 59 para contrastar la relación de las construcciones interiores.

## Comprobación en Three.js

Las plantas locales se redondearon a centímetros después de girar y centrar los polígonos distribuidos a decímetros. El nivel de detalle intermedio da 136, 161, 38 y 22 instancias respectivamente. El cercano da 246, 292, 72 y 40. Cada volumen conserva además una malla extruida.

Los ocho ejes de cámara alcanzan primero el modelo de destino, en ambos niveles de detalle. Ningún vértice evaluado invade la planta de otra construcción. El menor margen al borde de la vía resulta de unos 29 cm en el alfeizar del cuerpo escalonado. El pavimento del acceso sobre la calle 91 termina a unos 86 cm del borde de la calzada. Falta comprobar los alrededores con la vegetación final y demás capas del navegador.

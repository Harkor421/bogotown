# Cubiertas registradas en el mapa

Se contrastaron las etiquetas `roof:*` del archivo completo de [OpenStreetMap para Colombia](https://download.geofabrik.de/south-america/colombia.html) del 26 de diciembre de 2026 con los edificios que genera el juego. De los 145 edificios con alguna etiqueta de cubierta, 57 tienen forma plana y 6 tienen dos aguas. Cinco tenían color de cubierta, que ya se empleaba en el juego. El único registro de material explícito del recorte era la [techumbre independiente de vía 676925264](https://www.openstreetmap.org/way/676925264), ausente del inventario de edificios. La altura de una planta de ático por sí sola no describe la forma del techo.

| Vía de OSM | Vértices | Cambio |
|---|---:|---|
| [675260066](https://www.openstreetmap.org/way/675260066) | 4 | Ajuste a los cuatro lados reales |
| [675447188](https://www.openstreetmap.org/way/675447188) | 4 | Cumbrera transversal documentada en Distribuidora Luci |
| [777089475](https://www.openstreetmap.org/way/777089475) | 4 | Ajuste al cuadrilátero real |
| [787104149](https://www.openstreetmap.org/way/787104149) | 7 | Dos aguas con entrante en Financiero Comultrasan |
| [1274730136](https://www.openstreetmap.org/way/1274730136) | 26 | Cubierta continua en la hilera de viviendas, con sus entrantes |
| [1416342622](https://www.openstreetmap.org/way/1416342622) | 5 | Dos faldones sobre la planta de La Feria del Pan |

Antes, los tres edificios de más de cuatro vértices quedaban planos. Los otros tres usaban un rectángulo aproximado. El módulo `cubiertas.js` triangula el perímetro, corta cada triángulo por la cumbrera y cierra los muros hasta el faldón correspondiente. Usa el mismo material, la geometría por manzana y los niveles de detalle existentes. Se conserva la textura ilustrativa del juego en ausencia de una familia catastral.

El valor [roof:orientation=across](https://wiki.openstreetmap.org/wiki/Key:roof:orientation) sitúa la cumbrera en paralelo al lado corto de la vía 675447188. En los cinco edificios sin orientación se eligió el eje largo. La subida estimada equivale al 32 % de la semiluz, con tope de 1,85 m. Ninguna de las seis vías incluye ángulo o altura de cubierta medidos. Las [familias municipales](MATERIALES.md) agrupan acabados constructivos y por sí solas no permiten deducir el número de faldones.

La prueba de unión y diferencia de áreas con Shapely cubre los seis polígonos en los dos niveles de detalle. En cada caso, el hueco o exceso y el área de solape en proyección son inferiores a 0,0001 m². La malla nueva usa en total 304 triángulos en detalle o 200 a distancia para las seis cubiertas y sus testeros.

Datos de [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL 1.0. Los pasos para repetir el recorte y las pruebas se encuentran en [Paraderos y árboles](PARADEROS.md).

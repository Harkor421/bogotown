# Carrera 59B, cubiertas del lado impar entre las calles 85 y 86

Las ocho piezas de [rioCubiertas59B.js](../../../dist/barranquilla/rioCubiertas59B.js) conservan sus propias plantas, accesos de visita y cámaras. Se distinguieron dos grupos de tejados anaranjados y varias superficies claras sobre la misma hilera en una foto elevada. **Quedan sin verificar las ocho fachadas a nivel de calle**. Ninguna foto permite leer las placas. La separación precisa de cada material entre los linderos sigue abierta.

## Referencia de la hilera

La [foto T3 Pano1 A de Urbatic Homes](https://urbatichomes.com/wp-content/uploads/2022/02/Duville-T3-Pano1-A.jpg) está en la [galería de Duville](https://urbatichomes.com/property/duville-barranquilla/). [Arquitectura y Concreto](https://images.ctfassets.net/8lc7xdlkm4kt/3con0rhUt8hQRW7ZeSN8DC/e062473d29e3935697b31863ac6c27d2/Vista_panor__mica_Duville_Barranquilla.jpg) publicó la misma toma a otra escala. Ambas cuentan como una sola fuente. En la copia de 1000 × 563, se examinó la zona a la derecha del borde de la torre de primer plano, columnas 161 a 225 y filas 329 a 357. La banda terracota hacia la derecha y más abajo pertenece al [costado par](rioTejas59B.md). El [edificio ocre](rioCuatro.md) queda más lejos sobre esa misma acera par.

Se usó la proyección cilíndrica de la foto de Duville que ya se había ajustado con el Madrid, los cruces y las cubiertas frente a esta fila. Para las coordenadas X, Z de cada vértice y la altura H sobre la cota del centro del cuerpo se empleó este cálculo en píxeles.

```js
const dx = X + 1300.62
const dz = -1337.54 - Z
const u = 500 + 436.26 * (Math.atan2(dx, dz) + .73626)
const v = 278.67 + 451.87 * (117.06 - cota(centroX, centroZ) - H) / Math.hypot(dx, dz)
```

La tabla da el centro proyectado sin corrección. En el segundo grupo las manchas de teja roja se distinguen mejor entre tres y cuatro píxeles más arriba. Se comprobó la superposición de los polígonos proyectados por distancia al ojo, con cubiertas planas a la cota media de los faldones. La calibración anterior tiene un error de unos cuatro píxeles, cercano a la separación de los centros de las cubiertas de las casas 857 y 858. Sirve para comparar la hilera y estimar los colores predominantes. Las alturas y las pendientes de los tejados no se pueden medir con esta imagen.

## Correspondencia

Las plantas son de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright). La [numeración distrital](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105) próxima a cada frente se usa para orientarse. El nombre de cada vista describe el modelo. Se excluyen rótulos de propietarios y placas. Las referencias de los polígonos están en metros del juego, en orden X y Z.

| Vista | Planta y centro | Altura de juego | Proyección u, v | Alcance |
| --- | --- | --- | --- | --- |
| `riomar-retiro-53` | [674911854](https://www.openstreetmap.org/way/674911854) · −1559,3 / −1357,0 | 6 m | 169, 353 | Detalle de grupo. Paño claro probable, parcialmente tapado por la torre. Dos alas con un entrante de 1,97 m en planta. |
| `riomar-aleros-73` | [674911855](https://www.openstreetmap.org/way/674911855) · −1577,7 / −1365,9 | 6 m | 180, 348 | Detalle de grupo. Primer paño terracota, alrededor de 180, 347. El cuerpo se retranquea en las dos esquinas de la derecha. |
| `riomar-retiro-fondo` | [674911856](https://www.openstreetmap.org/way/674911856) · −1601,4 / −1368,0 | 6,24 m | 180, 341 | Detalle de grupo. Banda clara probable detrás del primer tejado. Planta con entrante en el borde posterior. Dos niveles según el inventario. |
| `riomar-panos-103` | [675002171](https://www.openstreetmap.org/way/675002171) · −1595,3 / −1382,2 | 6,24 m | 202, 343 | Planta. Árboles en la línea de vista. El dato de dos niveles prevalece sobre la estimación genérica de 3,33 m. |
| `riomar-retiro-costado` | [675002168](https://www.openstreetmap.org/way/675002168) · −1591,0 / −1363,1 | 3,33 m | 174, 348 | Planta. La casa 855 tapa este cuerpo estrecho de unos 2,91 por 6,98 m en la proyección. |
| `riomar-galeria-117` | [674911857](https://www.openstreetmap.org/way/674911857) · −1614,5 / −1381,8 | 6 m | 197, 339 | Detalle de grupo. Tejados naranjas del segundo grupo, junto al arbolado. Fondo de 20,3 m. |
| `riomar-retiro-patio` | [675002169](https://www.openstreetmap.org/way/675002169) · −1611,3 / −1397,7 | 3,33 m | 219, 344 | Planta. La vegetación impide confirmar la cubierta. El cuerpo queda a unos 1,6 m de la casa 857. |
| `riomar-cumbrera-121` | [674911858](https://www.openstreetmap.org/way/674911858) · −1631,5 / −1389,3 | 6 m | 204, 336 | Detalle de grupo. Extremo del segundo paño terracota, con corte hacia la cubierta gris más lejana. La planta tiene 30,7 m de fondo. |

La casa del fondo y la delantera dejan un patio de unos 6,5 m entre sus fachadas. La franja angosta contigua también permanece independiente. No se atribuyen una portería común, un uso ni una misma unidad residencial a cuerpos que podrían ser anexos. En seis plantas se desconoce la cantidad de pisos y se conserva `pisosJuego=0`. Para los tres tejados inclinados se deja la cota de 6 m hasta la cumbrera. Los caballetes de teja sobresalen hasta siete centímetros. Las canaletas, la forma de las tejas, los acabados, los vanos, la distribución de las entradas, el tipo de árbol y su posición son estimaciones.

## Comprobaciones

La vista `hilera` en `riomar-aleros-73` acerca el ojo a la manzana para recorrer las ocho cubiertas en el sentido de la foto. Es una perspectiva rectilínea desde el mismo lado. No reproduce la lente ni la distancia de la panorámica completa. Las ocho vistas principales y las nueve elevadas se ensayaron en ambas calidades con el relieve y las mallas de Three.js. El primer impacto de cada rayo central corresponde a su modelo, comprobando las otras siete mallas y las extrusiones de las plantas próximas. El ensayo no incluye tráfico o copas de árboles externas. También se revisaron los encuadres con una rasterización aislada de la fila.

Se comprobó que los vértices de las piezas no entren en otras plantas. La distancia menor a la calzada fue de 1,70 m contando adoquines y acabados.

| Planta | Instancias a media distancia | Instancias de cerca | Margen de calzada |
| --- | ---: | ---: | ---: |
| 674911854 | 155 | 309 | 1,92 m |
| 674911855 | 102 | 659 | 1,86 m |
| 674911856 | 74 | 135 | 16,98 m |
| 675002171 | 102 | 222 | 1,93 m |
| 675002168 | 29 | 57 | 22,11 m |
| 674911857 | 136 | 589 | 1,98 m |
| 675002169 | 31 | 64 | 1,89 m |
| 674911858 | 135 | 635 | 1,70 m |

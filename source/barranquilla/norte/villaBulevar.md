# Las tres casas del bulevar de la carrera 49C

En la [foto desde Bio Banús](https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9nMzU1MjAxOTIwMjUxMjEyMTAyNDA5LmpwZWciLCJlZGl0cyI6eyJub3JtYWxpc2UiOnRydWUsInJvdGF0ZSI6MCwicmVzaXplIjp7IndpZHRoIjo5MDAsImhlaWdodCI6Njc1LCJmaXQiOiJjb250YWluIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MX19fX0%3D) se ven tres fachadas frente a [Altos de Villa Santos](altosVilla.md). La imagen aparece asociada al [anuncio 9677135 de Inmobiliaria Nicasia](https://inmobiliarianicasia.com/apartamento-venta-villa-santos-barranquilla/9677135). El enlace directo permitió examinar la toma de 900 × 675 píxeles. La ficha de venta no respondió al consultarla. El juego genera las piezas y los acabados sin descargar la fotografía.

## Registro por planta

Las tres viviendas miran a la calzada norte de la carrera 49C en el tramo entre las calles 102 y 104. La cartografía procede de [OpenStreetMap y sus colaboradores](https://www.openstreetmap.org/copyright), ODbL. Las alturas incluyen el remate.

| Vista y huella | Centro en el juego | Altura | Detalle observado |
| --- | --- | ---: | --- |
| `villa-49c-losa` · [751899954](https://www.openstreetmap.org/way/751899954) | −4001,7 / −1206,2 | 6,73 m | En el plano gris se distingue una trama y un cuerpo más claro a su izquierda. Hay tres vanos altos de tonos diferentes y machones claros en el costado. |
| `villa-49c-cercha` · [751899953](https://www.openstreetmap.org/way/751899953) | −3986,5 / −1201,5 | 7,69 m | Tejado naranja con testero triangular, borde oscuro y paños en sombra bajo el alero. Se ve parte de la pared blanca lateral. |
| `villa-49c-retranqueo` · [751899952](https://www.openstreetmap.org/way/751899952) | −3974,8 / −1193,2 | 7,71 m | Otro hastial, de mayor anchura aparente, con soportes oscuros y bordes claros. El saliente frontal de 2,33 m se obtiene de la planta. |

Se representaron dos niveles por vivienda. La capa `pisos_bajos` confirma dos en 751899952. La altura aparente de los aleros y el nivel superior visible motivan la estimación de dos en las otras. La numeración individual no se distingue. Los nombres describen la arquitectura y no asignan un nombre comercial a las casas. El follaje tapa las entradas. Quedan por verificar los portones, barandas, modulación de las hojas, accesos, caras traseras y posible continuidad de los techos hacia el interior de los predios. La franja de teja más lejana y los cuadros oscuros tras el segundo testero podrían pertenecer a las casas de la 49D. No se incluyeron esos cuadros.

## Contraste de posición

Los bloques marfil, crema y ladrillo [junto a Santa Teresita](villaTeresita.md) permiten ordenar los frentes al otro lado del bulevar. Se ensayó una cámara en el borde de Bio Banús, x = −4000,79 y z = −1120,83, con ojo a 71,24 m en la escala vertical del juego. El rumbo es de −0,201 radianes desde −Z hacia +X, con inclinación descendente de 0,128 radianes, focal de 474,72 píxeles y centro en (450, 337,5). La silueta de ladrillo se proyecta en x = 465–545, frente a aproximadamente 471–535 en la toma. Los edificios se mantuvieron en sus plantas originales.

| Elemento | Posición aproximada observada | Proyección de las piezas 3D |
| --- | --- | --- |
| Extremo derecho delantero de la losa | (562, 348) | (557, 350) |
| Remate del primer testero de teja | (622, 345) | (610, 342) |
| Remate del segundo testero | (736, 357) | (733, 351) |

Las posiciones son estimaciones de perspectiva. La diferencia de hasta unos 12 píxeles en esos tres puntos es apreciable a la escala de un vano. Se conservan las tres fichas como detalle parcial. Las casas que cortan la escena en primer término son parte de otro conjunto.

## Prueba aislada

Se proyectaron las tres casas con los edificios junto a Santa Teresita y se inspeccionó cada malla desde la calle y desde arriba. Con terreno y geometría de Three.js, cada anclaje seleccionó una única planta. Las cámaras están fuera de las plantas y el primer contorno que cruza cada mirada es el esperado. Los rayos alcanzan las tres fachadas. En el orden de la tabla se obtuvieron 67/194, 48/125 y 56/138 instancias a distancia media y corta, con matrices y colores finitos. Los puntos muestreados en el centro y extremos de cada caja de instancia próxima quedaron fuera de las parcelas vecinas, a un mínimo de 8,97 m del borde de vía. Se conservan las colisiones originales.

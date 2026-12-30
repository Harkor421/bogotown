# Cubiertas de la carrera 59B desde Duville

Tres casas del lado par entre las calles 85 y 86. La referencia es de **detalle de cubierta en una vista del grupo**. Las plantas se reconocen en fila, pero la resolución no permite identificar sus fachadas, contar las plantas ni medir la pendiente de cada faldón. La modulación de las tejas, el piso único, las ventanas, los colores de los muros, el estacionamiento y el acceso de cada una son aproximaciones. Los nombres del juego son descriptivos y los números indican ubicaciones cercanas. No se añadieron números a los portales.

## Cómo se situó la fila

En [Duville T3 Pano1 A, galería de Urbatic Homes](https://urbatichomes.com/wp-content/uploads/2022/02/Duville-T3-Pano1-A.jpg), a la izquierda del edificio [Madrid](rioMadrid.md), se distingue una banda de tejados de color terracota sobre la carrera 59B. Es la imagen de la tercera torre en [la ficha de Duville](https://urbatichomes.com/property/duville-barranquilla/). La [versión de Arquitectura y Concreto](https://images.ctfassets.net/8lc7xdlkm4kt/3con0rhUt8hQRW7ZeSN8DC/e062473d29e3935697b31863ac6c27d2/Vista_panor__mica_Duville_Barranquilla.jpg) tiene el mismo punto de vista. La [fotografía de octubre de 2024 desde L’Unique](https://images.ctfassets.net/8lc7xdlkm4kt/152lzBKBWf8gNhtedC5Fzu/62ab9354181011938065cf09f45351e0/Fotos_LUnique_Oct2024_24.jpg?fl=progressive&fm=jpg&h=394&q=60&w=700) muestra el otro lado de Madrid y las [dos casas de esquina](rioAzoteas85.md) usadas para situar la cuadra.

En la imagen de Urbatic de 1000 × 563 píxeles el color naranja se concentra aproximadamente en las columnas 225 a 263 y filas 354 a 366. La franja clara en primer término y los volúmenes ocres más alejados quedan fuera de esta atribución. Se contrastó el ángulo con la fachada y la cubierta de Madrid, dos cruces de la calle 85 y las casas 674749008 y 674911431. La proyección cilíndrica aproximada emplea las coordenadas del juego y una altura `h` sobre la rasante.

```js
const X=x+1300.62,Z=-1337.54-z
const u=500+436.26*(Math.atan2(X,Z)+.73626)
const v=278.67+451.87*(117.06-cota(x,z)-h)/Math.hypot(X,Z)
```

El error cuadrático medio de posición ronda cuatro píxeles en los catorce controles del ajuste. Es comparable a la separación de los centros de los tejados. El color y la sucesión se asignan al grupo. Se conservan tres plantas independientes de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright). Cada altura de proyección emplea la mitad de la subida entre alero y cumbrera.

| Destino y placa distrital próxima | Planta y centro del juego | Proyección u, v | Cumbrera estimada | Instancias intermedias y cercanas |
| --- | --- | --- | --- | --- |
| `riomar-tejas-48` · [85-48 en Waze](https://www.waze.com/es-419/live-map/directions/co/atlantico/barranquilla/cra.-59b-85-48?to=place.EjNDcmEuIDU5YiAjODUtNDgsIEJhcnJhbnF1aWxsYSwgQXRsw6FudGljbywgQ29sb21iaWEiUBJOCjQKMglTgDy8ui30jhF91169sDoh4BoeCxDuwe6hARoUChIJEcQTrIcu9I4RTIDzkMUZhf8MEDAqFAoSCalMv8K6LfSOEaOToBGw4wY8) | [osm_-6006_674749010](https://www.openstreetmap.org/way/674749010) · −1533,3 / −1396,9 | 245, 364 | 5,35 m | 31 y 365 |
| `riomar-tejas-64` · 85-64 | [osm_-7006_674749012](https://www.openstreetmap.org/way/674749012) · −1545 / −1402,4 | 249, 360 | 5,14 m | 36 y 283 |
| `riomar-tejas-76` · 85-76 | [osm_-7006_674747707](https://www.openstreetmap.org/way/674747707) · −1557 / −1405,8 | 249, 356 | 5,27 m | 31 y 248 |

El modelo respeta el ala posterior de la primera casa, el retiro lateral de la segunda y el pequeño saliente posterior de la tercera. Las limatesas, las cumbreras y el relieve de las tejas siguen la inclinación de los faldones en la vista cercana. Los adoquines del antejardín se adaptan al desnivel de la calle. Las fotografías se enlazan aquí y no se descargan al jugar.

## Comprobación

La [vista de las tres cubiertas](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-tejas-64&vista=hilera) se acerca a la hilera para poder distinguir los retranqueos. Cada casa también admite la vista `cubierta`. Se ensayaron las siete cámaras en ambas calidades con Three, el relieve activo y los modelos vecinos de `rioAzoteas85`. El rayo central llegó a la casa prevista en los catorce casos. Desde la vista de grupo también se comprobaron rayos separados a cada techo. Cada anclaje corresponde a una sola planta. No se hallaron vértices dentro de las plantas vecinas. La menor distancia al borde de la calzada fue de 0,38 m en el adoquinado de la primera casa. La prueba aislada no reproduce el tráfico ni la vegetación de otras capas.

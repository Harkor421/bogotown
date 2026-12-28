# Adoquines de Miramar y de la red vial de Barranquilla

La [foto publicada por Caracol Radio el 13 de noviembre de 2024](https://caracol.com.co/2024/11/13/denuncian-mal-estado-de-loma-en-sector-de-miramar-en-barranquilla/) muestra adoquines rectangulares rojizos y una marca transversal en la pendiente próxima a Brisas del Mar. Se aplicó ese color a los tramos adoquinados de la Transversal 44 de Miramar. Se trata de una interpretación del corredor a partir de una toma. No se ha confirmado el punto exacto de la marca transversal, y la imagen no se distribuye. Las demás vías con el mismo material llevan un acabado gris cálido estimado.

## Qué cubre el mapa

Los datos se extraen del recorte OSM que sirvió para el juego. Solo se aceptan vías con `highway` y [`surface=paving_stones`](https://wiki.openstreetmap.org/wiki/Tag:surface%3Dpaving_stones) en las que coinciden **todos los vértices** con la polilínea de la red, en cualquiera de los dos sentidos, con precisión de un decímetro. En el perímetro del juego, que incluye sectores de municipios cercanos, coincidieron 458 de 471 vías candidatas. Las 13 restantes no tienen una correspondencia completa. No se han deducido adoquines por barrio ni se han convertido calles sin etiqueta de superficie.

| Clase en la red | Vías OSM | Tramos | Longitud de ejes |
| --- | ---: | ---: | ---: |
| Calzadas y servicio | 274 | 1.410 | 38,905 km |
| Senderos, corredores peatonales y ciclistas | 184 | 1.278 | 39,761 km |
| Total | 458 | 2.688 | 78,665 km |
| De ese total, Transversal 44 en Miramar | 9 | 44 | 1,517 km |

Los totales se calculan antes de redondear. Cuatro bordes comunes de dos polígonos de la Plaza de la Paz figuran en ambas vías distintas. Si se cuentan una sola vez, resultan 2.684 trazos geométricos y 78,610 km. Los perímetros se tratan como recorridos de la red. La superficie completa de cada plaza requiere un polígono de suelo aparte.

Los dos puntos de control sobre la pendiente corresponden a [OSM 106520652](https://www.openstreetmap.org/way/106520652) y [OSM 402033924](https://www.openstreetmap.org/way/402033924). También se aplica ese acabado en 46705151, 46760267, 106407722, 402033926, 1000925841, 1579499803 y 1587223463. La [Transversal 43A](https://www.openstreetmap.org/way/46705147) sirve de control para adoquín neutro.

Datos de vías © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). El recorte comprimido y el índice de vías se distribuyen con esa licencia.

## Dibujo e integración

Los dos archivos que se cargan durante el juego son `dist/barranquilla/entorno.js` y `dist/barranquilla/viasAdoquin.js`. La tabla usa los índices de `red.segmentos`. Los valores no negativos son adoquines neutros y los negativos codifican el tramo rojizo como `-id-1`. Si cambia la red o su orden, hay que regenerar el índice. El código omite las líneas automáticas de separación y borde en esos tramos. Mantiene las rodadas tenues y respeta la demarcación fuera de ellos.

En detalle cercano se reserva una combinación de rojo y azul superiores al verde en la textura del suelo. La proporción azul/verde marca uno de ocho rumbos de junta. El material del terreno convierte ese código en piedra antes de aplicar la luz. Una repetición de 4,48 m contiene 32 por 16 piezas estimadas de 14 por 28 cm con juntas alternas, bisel y variación de tono. El dibujo utiliza el canal verde de la textura de ruido compartida y su filtrado por distancia. Las zonas lejanas usan el tono medio. No se añaden mallas, texturas de imagen, llamadas de dibujo ni colisiones. La forma de cada junta es visual. La elevación, los baches y el apoyo de ruedas siguen el relieve ya existente.

## Reproducción y prueba

Desde la raíz del juego, suponiendo que el generador, la prueba y el extracto estén en `source/barranquilla/entorno`, se puede generar una copia y cotejarla con la instalada.

```sh
node source/barranquilla/entorno/generar-adoquines.mjs dist/barranquilla/datos source/barranquilla/entorno/adoquin-osm.ndjson.gz /tmp/viasAdoquin.js
cmp /tmp/viasAdoquin.js dist/barranquilla/viasAdoquin.js
node source/barranquilla/entorno/probar-adoquines.cjs dist /tmp/capturas-adoquines
```

El generador también acepta el extracto completo en NDJSON, con filas `[osm,etiquetas,[x0,z0,x1,z1,...]]` en decímetros del juego. La opción `--recorte` escribe `adoquin-osm.ndjson.gz` y `--detalle` escribe el cotejo por tramo en `adoquines-detalle.json` en el directorio de ejecución. El resultado generado desde el recorte coincide byte a byte con el del extracto completo.

Se comprobó en Chrome headless con Playwright, desde la copia local sin llamadas externas. La prueba admite las variables de entorno `PLAYWRIGHT_CORE` y `CHROME`. Revisa el número de índices, el HUD, el barrio, el vehículo y los errores de consola. Produce seis capturas para revisión visual.

- Subida en auto y primera persona con `?calle=15047_1064&vehiculo=auto`.
- Bajada con `?calle=41840_226&vehiculo=auto`.
- Adoquín gris en `?calle=284_490&vehiculo=auto`.
- La subida también se ensaya en un navegador táctil emulado, calidad 0 y 860 por 412 píxeles. No es una medición de rendimiento en un teléfono físico.
- Asfalto y pintura ordinaria en `?calle=0_59&vehiculo=auto`.

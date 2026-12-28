# Cubiertas y acabados adicionales de Barranquilla

La ampliación del 27 de diciembre de 2026 incorpora la familia de cubierta de **5.412 edificios activos**. Son 5.178 huellas de OpenStreetMap que ya tenían datos de pared y 234 construcciones municipales de [Adiciones 305](ADICIONES_305.md). Entre las municipales también se recuperan 233 familias de muro y 230 revestimientos.

| En la escena activa | Antes | Añadido | Con la capa |
| --- | ---: | ---: | ---: |
| Edificios con algún atributo de material | 11.711 | 234 | 11.945 |
| Cubierta | 4.938 | 5.412 | 10.350 |
| Muro | 11.658 | 233 | 11.891 |
| Revestimiento | 11.455 | 230 | 11.685 |

Los 5.412 aportes corresponden a 4.579 inmuebles de una planta y 833 de varias. El inventario orientativo de esta compilación incluye 350 en El Bosque, 286 en 7 de Abril, 207 en Las Malvinas, 197 en Evaristo Sourdis y 189 en Paraíso. Las cifras se refieren al cruce con el inventario vigente al preparar la capa.

## Qué se puede reconocer

| Familia municipal de cubierta | OSM | Altas 305 |
| --- | ---: | ---: |
| 1 · Desechos o telas asfálticas | 1 | 3 |
| 2 · Zinc, teja de barro o fibrocemento rústico | 3.820 | 179 |
| 3 · Entrepiso, provisional o prefabricado | 51 | 6 |
| 4 · Fibrocemento o teja de barro sencilla | 1.259 | 38 |
| 5 · Azotea, aluminio o placa sencilla con fibrocemento | 45 | 7 |
| 6 · Placa impermeabilizada o cubierta ornamental | 2 | 1 |

Se aplican los [dominios de la tabla original](MATERIALES.md). Las categorías 2 y 4 activan la textura acanalada del juego en 5.296 techos. Un grupo puede abarcar varios materiales. El patrón, los colores y la forma de cada pieza siguen siendo aproximados. Las fuentes de calificación no indican el color real, la pendiente, el estado actual de conservación ni la cara del inmueble a la que corresponde cada revestimiento. Por eso no se ha inventado una pendiente ni se ha deducido un color a partir de una categoría.

## Cómo se verificó la correspondencia

1. Se identificaron 6.256 huellas de la ampliación 305 previa, activas y con número de plantas en el juego, sin color o forma de techo OSM que tuviera prioridad. También se tomaron las 882 construcciones de la auditoría de adiciones y una muestra fija de 500 controles de la tabla inicial. Los controles se seleccionaron entre los inmuebles de hasta cinco niveles con cubierta conocida. La semilla fue 20261227.
2. La relación 5 vincula [Unidad de construcción 305](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305) con [Construcción 310](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310). Se revisa en ambos sentidos. Cada unidad debe pertenecer a una construcción convencional vigente en rasante, con número de plantas concordante. Se descartan construcciones compartidas entre candidatos. Se exigen todos los niveles consecutivos y el mismo conjunto de unidades de planta baja que se verificó por geometría. Las altas municipales deben coincidir en cada piso.
3. Se consulta la relación 6 en los dos sentidos entre 305 y [Características 505](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/505). Para cada unidad vigente de tipo Piso se exige una sola ficha 505. Su vínculo de retorno debe recuperar precisamente las unidades y plantas del edificio asociadas a esa ficha. La relación 11 debe conducir a una única [Calificación 535](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/535). Se comprueban el identificador global, la exclusividad de la calificación y la continuidad de los identificadores 305, 505 y 535 de la auditoría previa.
4. Cada familia exige unanimidad completa de las unidades de la planta elegida. El techo se toma exclusivamente del **último piso verificado**. Para las altas municipales, el muro y su acabado se toman del primero. Si una unidad de la planta elegida carece de un campo o hay desacuerdo, ese campo queda a cero. Se omiten los registros enteramente vacíos. Las filas OSM con discrepancias en los materiales anteriores quedan excluidas.

Tras los controles de planta se conservaron 5.283 candidatas de OSM, 878 altas y 467 controles. Alcanzaron la comparación de cubierta 416 controles, todos concordantes. En esos controles coincidieron también 416 muros y 407 acabados comparables. Este contraste comprueba la vinculación entre capas y la lectura de códigos. Las observaciones proceden de la misma fuente catastral y no verifican de forma independiente las fachadas.

## Archivo e instalación

Solo `dist/barranquilla/calificaciones535.js` forma parte de la carga del juego. Sus índices de cubiertas OSM están agrupados por código y las altas municipales conservan el esquema original de cinco enteros. El archivo `datos/materiales.bin` y todos sus campos previos se mantienen. El método es idempotente. Se importa en `geografia.js` y se invoca una vez, tras rellenar los dos mapas de materiales desde la tabla original.

```js
import {aplicarCalificaciones} from './calificaciones535.js'
// Dentro de cargar(), una vez formados materiales.osm y materiales.catastro
aplicarCalificaciones(materiales,base.fichas)
```

La auditoría `auditoria_cubiertas_535.csv.gz` enumera fuente e identificador del juego, construcción 310, número de pisos y tres listas de unidades 305, fichas 505 y calificaciones 535. Las listas son paralelas, agrupadas desde la primera planta. Cero en las últimas columnas significa que la ampliación no aporta ese atributo. El archivo `diagnostico_cubiertas_535.json` detalla los descartes y frecuencias.

## Reproducción local

Python 3.10 o posterior y Node.js 20 o posterior. Los archivos de preparación van junto a esta ficha en `source/barranquilla/catastro`. Desde la raíz del juego se puede regenerar la capa en una carpeta temporal con la instantánea de 50 respuestas públicas incluida en `relaciones-cubiertas-535.json.gz`. Se conservan únicamente los campos constructivos, las claves públicas de vinculación y la selección de candidatos y controles.

```sh
raiz="$(pwd)"
catastro="$raiz/source/barranquilla/catastro"
mapa="$raiz/dist/barranquilla/datos"
trabajo="$(mktemp -d)"
cd "$trabajo"
BAQ_SIN_RED=1 python3 "$catastro/consulta-cubiertas.py" "$catastro" --local
python3 "$catastro/generar-cubiertas.py" "$catastro" "$mapa" .
cmp calificaciones535.js "$mapa/../calificaciones535.js"
node --experimental-default-type=module "$catastro/validar-cubiertas.mjs" "$mapa" .
```

El generador se ejecutó dos veces. La capa, el diagnóstico y la auditoría coincidieron byte por byte en el mismo entorno. El validador coteja los registros activos con la tabla original, comprueba los sellos de los archivos, los dominios y la prioridad de materiales previos y confirma que una segunda aplicación no produce cambios. Para preparar una nueva consulta en una carpeta de trabajo vacía, ejecutar primero `node --experimental-default-type=module "$catastro/objetivos-material.mjs" "$mapa" "$catastro"`. A continuación ejecutar `python3 "$catastro/consulta-cubiertas.py" "$catastro" --auditoria310 /ruta/a/auditoria.csv.gz`, usando la auditoría 310 de la misma instantánea. Las solicitudes de lectura requieren curl, se realizan en serie y se dividen si llegan al límite de 2.000 registros.

La prueba opcional `node "$catastro/ver-cubiertas.cjs" "$raiz/dist" "$trabajo/vistas"` utiliza Chrome headless y Playwright Core con una copia local. Acepta `CHROME` y `PLAYWRIGHT_CORE` para indicar sus rutas. Se inspeccionaron cuatro vistas aéreas sin errores de carga ni del programa gráfico.

| Sector | Ruta de prueba relativa al juego | Referencia |
| --- | --- | --- |
| El Edén 2000 | `?lugar=osm_-11992_790772237&vista=aerea` | 310 n.º 156044 |
| Villa San Carlos | `?lugar=osm_-13972_767249805&vista=aerea` | 310 n.º 194858 |
| Villa Blanca, emulación táctil | `?lugar=osm_1028_683448258&vista=aerea` | 310 n.º 189673 |
| La Manga | `?lugar=cat_-12986_122086&vista=aerea` | 310 n.º 122086, muro de madera sin revestimiento |

## Procedencia

Gerencia de Gestión Catastral de Barranquilla. Vinculación por planta, selección y agrupación de datos de 310, 305, 505 y 535 bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), con referencia a la [Resolución GGCD-004-2025, artículo 9](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/03/gaceta-1150.pdf#page=9). Identificadores y correspondencia geométrica con [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). El resultado es una interpretación para el juego.

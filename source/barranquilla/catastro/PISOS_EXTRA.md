# Barranquilla · Pisos adicionales según el interior de la huella

Esta revisión del 27 de diciembre de 2026 aporta **3.079 estimaciones nuevas**, de las cuales 2.960 corresponden a un piso y 119 a dos. Al aplicar la capa a los 250.038 volúmenes contabilizados en el distrito, los que siguen sin una referencia de altura o pisos pasan de 88.095 a 85.016. Se agregan referencias en 151 polígonos con nombre del POT, entre ellos El Bosque con 180, Evaristo Sourdis con 110 y Corregimiento La Playa con 106.

La fuente es el número de plantas declarado por Catastro y su coincidencia espacial con las unidades de construcción del mismo servicio. Los resultados son inferencias sobre los contornos del juego. Las dos capas municipales pueden compartir errores y fechas desactualizadas. Tampoco demuestran que una pieza de la huella sea una vivienda independiente. El juego usa 3,12 metros por piso como convención visual.

## Qué cambia en los archivos

- `pisos_extra.bin` contiene JSON UTF-8 comprimido con gzip. La clave es el identificador decimal de una vía de OSM y el valor es un entero, 1 o 2. La capa suma pisos a huellas existentes. Se comprueba su disyunción con las cuatro tablas anteriores y con pisos o alturas de las fichas de OSM. Cada identificador aparece una sola vez y está activo en el motor.
- La tabla se aplica después de cualquier altura explícita y de las estimaciones anteriores. Se conservan intactos los modelos propios y los suplementos de contornos municipales. El informe utiliza la columna separada `pisos_estimados_por_nucleo_305_310`.
- `auditoria_pisos_extra.csv` muestra superficies en metros cuadrados, proporciones de 0 a 1 y los identificadores de las piezas catastrales que se cruzan con la huella. Las listas de identificadores están ordenadas por superficie común decreciente y separadas por una barra vertical. Una intersección de hasta 0,01 m² se omite. La pieza mayor de 310 es la primera de la lista. Para la 305 se comprueba cada planta y se registra la menor de las fracciones aportadas por la pieza mayor de cada planta. La relación máxima de superficies compara esas piezas principales sin recortar con la huella OSM. Los indicadores binarios finales identifican otro cruce municipal previo, existencia de material y disponibilidad de muestras para el veto satelital.
- `control_pisos_extra.csv` separa los 35 controles con número de plantas en OSM y sus discrepancias. `diagnostico_pisos_extra.json` incluye recuentos, filtros de consulta, fuentes y sumas de comprobación.

## Decisión geométrica

Se contrastaron los contornos de OSM compilados cuyo centro de caja orientada cae en el [distrito 08001 del IGAC](https://mapas2.igac.gov.co/server/rest/services/TerrenosPreRec/FeatureServer/1). Se descartaron edificios especiales, comercios con ficha, usos incompatibles y construcciones sin una geometría válida. Se admitieron huellas genéricas o residenciales de 2,8 a 13,5 m de ancho y de hasta 30 m de largo que ocupan al menos un 64 % del rectángulo orientado. De las elegidas, 3.032 tienen la etiqueta genérica `building=yes` y 47 tienen `building=house`.

El núcleo es el interior que queda al retirar una franja de 90 cm del perímetro. Debe quedar una sola pieza de más de 1 m². Para cada número de pisos se calcula la intersección simultánea de la construcción convencional en rasante de la [capa 310](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310), la primera planta en rasante y, para dos pisos, la segunda planta de la [capa 305](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305). Las intersecciones de varias piezas del mismo nivel se unen antes de calcular superficie. Se sustraen las áreas donde 310 declara otra cifra o 305 presenta una planta por encima de la buscada. Se elige la mayor superficie concordante. Cualquier empate queda fuera al exigir mayoría.

La superficie respaldada tiene que incluir el centroide. Las contradicciones pueden afectar como máximo el 1 % del núcleo. Se aceptan como máximo cuatro piezas por categoría de nivel, con una pieza que sola cubra al menos el 28 % de la huella en cada capa y planta requerida. La superficie completa de cada pieza principal debe ser de hasta cinco veces la huella.

| Grupo | m² OSM | Cobertura simultánea | Cobertura del núcleo | Superficie contradictoria | Aceptadas |
| --- | --- | --- | --- | --- | ---: |
| Principal | 24–230 | Más del 50 % | ≥60 % | ≤5 % | 1.998 |
| Compacta | 15 y menos de 24 | ≥75 % | ≥90 % | ≤1 % | 1.002 |
| Borde | 24–230 | ≥62 % | ≥80 % | Más de 5 % y hasta 12 % | 79 |

En las compactas se exige además que la mayor pieza de cada capa y piso cubra al menos el 75 % de la huella. La cobertura simultánea mediana fue de 93,50 % para las compactas, 53,72 % en el grupo principal y 76,87 % en el grupo de borde. No se utilizó una altura media del barrio ni se trasladaron los contornos del juego.

## Rechazos y validación

1. Inicialmente 3.560 candidatas pasaron las reglas de superficie. En las que disponían de cinco o más muestras válidas de [Open Buildings Temporal 2023](satelite/ENSAYO_SATELITAL.md) en al menos el 55 % del interior se rechazó una mediana superior a la altura propuesta en más de 3,5 m. Este filtro vetó 40 candidatas. El archivo final contiene únicamente conteos de plantas. En el lote aceptado 884 huellas disponían de esa comprobación.
2. Se repitió cada cruce desplazando la huella OSM de forma temporal 40 cm en cada uno de los cuatro sentidos de los ejes. En todas las posiciones el centroide debe seguir dentro de la intersección, la cobertura debe ser al menos del 45 % y los conflictos a lo sumo del 15 %. Para las compactas se exige un mínimo del 60 % y un máximo del 5 %, respectivamente. La prueba excluyó 441 candidatas.
3. En 755 casos la construcción dominante de 310 cubría al menos la mitad de otra huella ya vinculada a un número de pisos municipal. Se comprobó que no hubiera desacuerdos. Otras 92 entradas comparten su referencia principal con alguna otra entrada nueva. Estos conjuntos pueden coincidir entre sí. En 1.495 huellas intervienen varias piezas en alguna capa o planta. Once tenían información de materiales, que no determina el número de pisos.
4. Se reservaron los pisos explícitos de OSM para contraste, sin usarlos para estimar los pisos de la propia huella. De 35 controles elegibles, 32 coincidieron exactamente y tres quedaron una planta por debajo. En la misma muestra, una regla de uno o dos pisos basada en dimensiones acertó 18. Solo uno de los controles era compacto y ninguno reunía las condiciones finales del grupo de borde. El grupo principal concentra 34 controles. De los 35, 34 también habían servido en el ensayo de [primeras plantas](PISOS_305.md). La muestra es pequeña, se concentra en pocas zonas y se estudiaron diferentes filtros. **Estos porcentajes no permiten estimar la precisión del distrito.**
5. El lote se reprodujo dos veces con las mismas instantáneas y los resultados coincidieron byte por byte. La prueba del motor verifica en memoria los 3.079 identificadores, pisos y alturas. El informe comprueba que cada fuente se cuenta una sola vez y que todos los nuevos registros pertenecen al distrito.

## Reproducción

Desde `source/barranquilla/catastro/`, con Python 3.10 o superior, NumPy 2, Shapely 2.1 o superior y Node 20. Usar el extracto completo de OSM y las mismas instantáneas de [construcciones y plantas altas](CATASTRO.md), [plantas bajas](PISOS_305.md), [filtro de rasante 305](MATERIALES.md) y [muestreo satelital](satelite/ENSAYO_SATELITAL.md). La carpeta de construcciones contiene `rasante.json` y la de materiales contiene `rasante305.json`. Los GeoJSON del distrito y del POT proceden de `informe_barrios.py`. Los comandos solo leen estos insumos y el juego.

```sh
mapa=../../../dist/barranquilla/datos
cache=analisis_extra
satelite=satelite/cache/ensayo.npz
mkdir -p "$cache" salida_extra
node activas_nucleo.mjs "$mapa" "$cache/activas.json"
python3 cruzar_nucleo.py "$mapa" final/distrito.geojson completo.ndjson datos primeras unidades cache305/rasante305.json "$cache"
python3 estabilidad_nucleo.py "$mapa" final/distrito.geojson datos primeras unidades cache305/rasante305.json "$satelite" "$cache"
python3 pisos_extra.py "$mapa" completo.ndjson "$satelite" "$cache" salida_extra
node activas_nucleo.mjs "$mapa" "$cache/activas.json" salida_extra/pisos_extra.bin
```

El último comando usa una copia en memoria de las fuentes de pisos. El archivo de salida se puede comparar con el publicado en `dist/barranquilla/datos/`. Una vez incorporado, `python3 informe_barrios.py "$mapa" final` actualiza las cifras separadas del distrito y de los barrios.

## Procedencia y créditos

Gerencia de Gestión Catastral de Barranquilla, datos abiertos de construcción y unidades. Adaptación por reproyección, recorte y selección por estabilidad bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) según la [Resolución GGCD-004-2025, artículo 9](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/03/gaceta-1150.pdf#page=9). Referencias de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) y contraste de [Open Buildings 2.5D Temporal V1, Google Research](https://sites.research.google/gr/open-buildings/temporal/), ODbL 1.0. Desglose territorial según el [POT de la Alcaldía de Barranquilla](https://www.datos.gov.co/Vivienda-Ciudad-y-Territorio/Barrios-de-Barranquilla-seg-n-POT/qui6-qeux).

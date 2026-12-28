# Construcciones adicionales con cada planta contrastada

El 27 de diciembre de 2026 se incorporaron 882 contornos municipales que faltaban en la compilación. Ocupan 53.400,78 m² en planta y 509 celdas del juego. Se reparten entre 130 nombres de barrio y 22 edificios en polígonos del POT sin nombre. Entre los barrios con más incorporaciones están El Bosque (52), el corregimiento de La Playa (43), 7 de Abril (40), La Esmeralda (33) y Santo Domingo de Guzmán (30).

| Niveles de la construcción | Edificios |
| ---: | ---: |
| 1 | 851 |
| 2 | 23 |
| 3 | 5 |
| 5 | 3 |

La capa aporta plantas y número de pisos. El juego estima las alturas con 3,12 m por piso. Las fachadas son genéricas. Las fuentes no confirman el uso, el acceso, el comercio, la dirección ni la apariencia actual.

## Evidencia y exclusiones

- Se aplican los filtros de [construcciones convencionales vigentes en rasante](COMPLEMENTO.md). Se excluyen las construcciones ya usadas para el cruce directo con OSM, los complementos previos, las piezas especiales y el complejo 40423. Se buscan polígonos sin patios dentro del distrito del [IGAC](https://mapas2.igac.gov.co/server/rest/services/TerrenosPreRec/FeatureServer/1), con superficies de 22 a 2.200 m² y hasta 30 niveles. De las 202.131 piezas candidatas, 6.342 están libres de los contornos existentes.
- Se reservan los 123.191 segmentos de vías, los suelos deportivos, los estacionamientos, 433 piscinas, los cauces, los parques, las palmas, las luces situadas en el mapa y las zonas de hitos. Se comprueban las 369.386 huellas OSM originales incluso si el modelo las sustituye. Se añaden a los obstáculos 2.523 piezas municipales activas, cuatro plantas especiales de locales y 1.463 anillos superiores en retranqueo. Los valores son los de la edición anterior a cargar este suplemento.
- Se reduce 16 cm el borde de cada contorno y se simplifica con tolerancia de 6,5 cm antes de redondear a decímetros. La huella final debe quedar estrictamente dentro del original, conservar al menos el 84 % de su superficie y ocupar como mínimo 18 m². Se admiten de cuatro a 64 vértices, de 3,3 a 76 m de lado en la caja orientada y una ocupación de al menos el 48 % de la caja. El anillo resultante solo puede tocar su propio contorno de Catastro.
- El primer cruce espacial verifica la [primera planta de la capa 305](PISOS_305.md) y las superiores. Se descarta una pieza si se superponen 0,5 m² o más de unidades válidas por encima del último piso declarado. Las 2.193 piezas que superaron el cruce procedían de 2.190 construcciones. Tres consultas secuenciales a la relación 5 de [Construcción 310](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) devolvieron 3.296 unidades vigentes de tipo Piso en 2.169 construcciones. Solo se pidieron identificadores de objeto, piso, estado y tipo de planta.
- Cada unidad debe estar en la instantánea de [Unidad de construcción 305](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305) con su piso correcto. Para medir la cobertura se unen fragmentos de al menos 0,5 m² con el 90 % o más del fragmento dentro de la construcción. Se requieren niveles continuos desde el primero hasta el declarado, cobertura de al menos el 85 % del primer piso y 75 % de cada superior, con duplicaciones de área de hasta un punto porcentual por planta. Fallaron 21 piezas sin enlace, 13 por duplicación de área, tres por falta de pisos y una por cobertura insuficiente.
- Se descartan los objetos de varias piezas para evitar representar alas de una torre como edificios separados. El centro de la caja debe quedar dentro del cuerpo y de un único polígono del [POT de Barranquilla](https://www.datos.gov.co/Vivienda-Ciudad-y-Territorio/Barrios-de-Barranquilla-seg-n-POT/qui6-qeux). Para cinco o más niveles se exigen 100 m² de planta y 7,25 m de ancho como mínimo.
- Se comprueba la separación de las huellas, los salientes simulados de los frentes y las cajas usadas a distancia. Tras decodificar el archivo se vuelven a comprobar las áreas orientadas, las dimensiones, las celdas, la unicidad de los identificadores 310 y 305, los pisos, la contención y los márgenes. La distancia mínima observada desde un cuerpo nuevo hasta otro edificio anterior fue de 0,3519 m y hasta el borde de la calzada, de 1,2555 m. Los cuerpos nuevos tampoco se cruzan entre sí. Se admiten distancias entre edificios menores que en el primer complemento porque se revisan también los salientes de las fachadas. Son comprobaciones de geometría de juego. Pueden quedar diferencias en vegetación generada, adornos y detalles propios de las escenas.

## Frente y límites de la reconstrucción

En 627 casos existe una proyección visible entre el centro de una pared y una vía a menos de 55 m. Otros 255 presentan un paño orientado hacia un eje de circulación cercano, a un máximo de 75 m, y seis metros de espacio libre ante el centro del paño. Se distinguen en la auditoría como `directo` y `espacio_interior`. Ambos son estimaciones de orientación para el juego. No se ha constatado una puerta real ni un camino peatonal libre.

Las 882 construcciones aportan 996 unidades 305 útiles. La menor cobertura de un piso aceptado fue del 85,127 %. La mediana de cobertura de la primera planta fue del 100 %. Las dos capas municipales pueden provenir de una misma medición. La coincidencia acredita la coherencia interna de los datos publicados. La precisión sobre el terreno depende de la fecha, la escala y la alineación con OSM.

## Archivos e integración

`adiciones_305.bin` usa el mismo formato de nueve campos que `complemento.bin`. El JSON comprimido con gzip se agrupa por celda. Cada fila contiene el identificador de la construcción 310, número de pisos, centro x y z, ancho y fondo, ángulo en múltiplos de π/256, índice del borde frontal y anillo abierto de pares x,z. Distancias en decímetros y área orientada negativa en el plano del juego. Los identificadores 310 son únicos. El cargador lee esta tabla después de `torres_extra.bin` y la añade al mismo conjunto de volúmenes municipales. No debe concatenarse dos veces.

`auditoria_adiciones_305.csv.gz` guarda el código 310, los pisos, el barrio cuando existe, el método de orientación, la lista de coberturas y los identificadores 305 agrupados en orden por piso. `diagnostico_adiciones_305.json` contiene recuentos y sellos SHA-256 del CSV y del JSON descomprimidos.

## Reproducción

Desde la carpeta de scripts de Catastro, reutilizar las instantáneas de [construcciones](CATASTRO.md), [primeras plantas](PISOS_305.md), niveles superiores, el extracto completo, la auditoría del cruce original, el límite del IGAC, los barrios del POT y la compilación del juego con sus suplementos y retranqueos. Se requieren Python 3.10 o posterior, NumPy, Shapely 2.1 o posterior, curl y Node.js 20. Los scripts comparten funciones de `complemento.py`, `torres_extra.py`, `materiales.py` y `cruzar_materiales.py`.

```sh
mapa=../../../dist/barranquilla/datos
mkdir -p cache_adiciones
node entorno_adiciones.mjs "$mapa" cache_adiciones/activos.json
python3 adiciones_305.py completo.ndjson "$mapa" datos unidades primeras . final/distrito.geojson cache_adiciones final
node prueba_adiciones.mjs "$mapa" final/adiciones_305.bin
```

El extractor de obstáculos omite la capa nueva en memoria para poder repetir el cálculo aun después de integrarla. Conservar las respuestas municipales de `cache_adiciones` y los filtros de rasante de `datos`. Una repetición con `BAQ_SIN_RED=1` reprodujo los tres archivos de salida byte por byte. La prueba del cargador confirmó las 882 piezas, sus geometrías, sus niveles y el punto de visita de cada una.

## Créditos

Gerencia de Gestión Catastral de Barranquilla, selección, reproyección, comparación y simplificación de datos abiertos de las capas 305 y 310 bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), de acuerdo con la [Resolución GGCD-004-2025, artículo 9](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/03/gaceta-1150.pdf#page=9). La referencia vial y de ocupación corresponde a [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Selección territorial según el Distrito de Barranquilla y el IGAC. Adaptación propia sin certificación municipal.

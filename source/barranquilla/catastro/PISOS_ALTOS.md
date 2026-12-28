# Torres contrastadas con plantas municipales

El 27 de diciembre de 2026 se seleccionaron **16 inferencias de pisos** para volúmenes cuya altura previa solo dependía del tipo y del tamaño. Esta capa por sí sola conserva la planta del juego. La revisión posterior de [Mirador del Caribe](MIRADOR_CARIBE.md) aplica los contornos municipales a tres torres en sus centros OSM. Para repetir el cruce de alturas se usan siempre los polígonos OSM compilados antes de la personalización visual de Mirador del Caribe y Firenze. La altura se dibuja a 3,12 m por nivel. Esta conversión es una convención visual. El cruce se usa para corregir edificios altos dibujados con 6 u 8 m y no permite certificar cotas físicas ni garantizar el número exacto de pisos.

| Barrio del POT | En la selección | Plantas | Altura dibujada en metros |
|---|---:|---:|---:|
| Miramar | 5 | 10 y 11 | 31,20 y 34,32 |
| Alto Prado | 1 | 9 | 28,08 |
| Riomar | 1 | 13 | 40,56 |
| Altos de Riomar | 1 | 6 | 18,72 |
| Granadillo | 1 | 7 | 21,84 |
| El Prado | 1 | 6 | 18,72 |
| Colina Campestre | 6 | 5 | 15,60 |

En el distrito se contrastaron 246.654 plantas OSM compiladas. De las huellas válidas, 3.365 tienen más de 1 m² de intersección con alguna unidad de piso 5 a 59. El inventario previo contenía 3.335 activas y 2.297 con altura genérica. Los códigos 98 y 99 se conservan en el diagnóstico de solapamientos y se excluyen del recuento de pisos, como en la [revisión de Miramar](../miramar/PISOS_MIRAMAR.md). Se usaron zonas del [POT municipal](https://www.datos.gov.co/d/qui6-qeux) y el centro del volumen dentro del [distrito IGAC 08001](https://mapas2.igac.gov.co/server/rest/services/TerrenosPreRec/FeatureServer/1). Los nombres orientativos del buscador pueden diferir.

## Cómo se seleccionaron

La [capa 310](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) aporta el contorno de construcción en rasante y el total de pisos. La [capa 305](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305) aporta unidades por planta. Cada superficie por nivel se calcula uniendo los recortes, para evitar duplicados. Se descartan aportes de 0,1 m² o menos. La primera planta se indica en la tabla cuando está disponible. La prueba de continuidad exige todos los niveles de 2 al total declarado. Ambas capas proceden de la misma entidad.

- **Diez casos en series.** Se contrastan contornos de al menos 98 m² con un único candidato de 310, de área entre 90 % y 110 % de la huella, a un máximo de 11,5 m entre centroides y con al menos 35 % de solape inicial. El total declarado debe ser de cinco a 59 pisos. Se buscan dos o más edificios distintos a menos de 82 m, de la misma altura municipal, con área OSM dentro del 5 % y diferencias de desplazamiento de hasta 1,35 m. La posición de cada torre se predice promediando los desfases de sus vecinos, excluyendo el de esa torre. Se exige error máximo de 1,20 m y cruce tras el ajuste de al menos 80 % en ambos sentidos. Se admite como máximo 1 % de otras construcciones o de cualquier planta posterior. Cada nivel de 2 al total debe cubrir al menos el 50 % y la mediana debe alcanzar el 75 %. Se requieren dos vecinos que también pasen los controles. La traslación solo se usa en la comprobación.
- **Cinco cruces directos.** Se exige superficie de al menos 98 m², un único registro del nivel dominante de 310, mínimo 60 % de la planta y 55 % de la construcción municipal, y contradicción de otros niveles de hasta 3 %. Las plantas altas de 305 deben cubrir cada una al menos 45 %, con mediana mínima de 60 %, área común de al menos 40 % y el punto interior representativo en todos los niveles. Los pisos posteriores deben aportar como máximo 5 % cada uno.
- **Una revisión individual en Riomar.** La vía 697240430 solo representa el 34,38 % de la construcción 27746. Por ese motivo no pasa el cruce directo. Ambos centroides están en el interior de ambos contornos y distan 1,54 m. El 87,91 % de la huella está sobre la construcción y todas las plantas 2–13 cubren más del 76 %, sin conflicto ni plantas superiores. La mediana satelital es 39,38 m frente a los 40,56 m que propone la regla de 13 pisos. Se registra como caso individual, con incertidumbre sobre el contorno exterior. Se conserva la huella pequeña original.

En Miramar, las vías 684803946 y 684803948 completan la misma serie de once niveles que 684803947, ya registrada. Las vías 1463463000, 1463463001 y 1463463002 coinciden con las construcciones 202321, 202320 y 202319, todas de diez pisos. El error máximo de predicción de posición en las dos ternas fue de 1,03 m. Se descarta 674274735 porque el registro 40919 señala diez pero hay más del 59 % de superficie tanto en 11 como en 12.

El [ensayo de Open Buildings 2.5D Temporal](satelite/ENSAYO_SATELITAL.md) sirve de contraste de altura. Se usan medianas interiores de Sentinel-2 de 2023 y solo se acepta un intervalo de 70 % a 125 % del modelo propuesto, con presencia media de al menos 0,68 sobre los píxeles válidos. En las series se requieren como mínimo quince píxeles válidos, 20 % del interior y primer cuartil de 11 m. En los cruces directos se requieren diez píxeles, 50 % del interior, primer cuartil de 10 m, mediana de 12 m y rango intercuartílico máximo de 4,5 m o el 20 % de la mediana, el mayor de los dos. En la revisión individual se exigen además primer cuartil de 30 m y mediana dentro del 10 % del modelo, con rango intercuartílico máximo del 25 % de la mediana. La predicción satelital no aporta los pisos. En el ensayo distrital previo, 13 de 117 controles de altura satelital elevada tenían uno o dos niveles de Catastro.

## Controles y límites

En los **14 controles** directos con pisos OSM, 13 tienen cinco o más niveles según OSM. El número exacto coincide en tres, y en ocho la diferencia es de hasta dos plantas. La diferencia media absoluta es 2,93 plantas y el máximo es diez. Los controles son pocos y ya se examinaron durante el desarrollo. No hay validación independiente representativa de la exactitud del recuento de pisos ni controles OSM para las series. Las 67 coincidencias con registros municipales previos son pruebas de coherencia interna.

La auditoría conserva los identificadores de construcción y de unidades, el solapamiento por nivel en porcentaje, la altura previa, la estimada y las estadísticas satelitales. Los campos de ajuste se refieren exclusivamente a la comprobación temporal de las series. Las fechas de los datos satelitales, la posición aparente de los tejados y la falta de correspondencia exacta entre construcción y huella limitan esta inferencia.

La prueba sobre la copia de partida recorrió 372.741 volúmenes. Solo se modificaron las columnas de pisos, altura y procedencia en las 16 filas. Se verificaron ambas mallas por volumen, las cubiertas, el corte de colisión en altura y la silueta. El distrito de esa copia pasó de 82.362 a 82.346 volúmenes sin referencia. Para cifras posteriores usar el [recuento de volúmenes activos](COBERTURA_ACTIVA.md).

## Repetición

Usar Python 3.10+, Shapely 2.1+, NumPy 2 y Node 20+. Ejecutar en `source/barranquilla/catastro`. Se necesitan `compilados.py`, `cruzar_nucleo.py` y las mismas instantáneas de [Catastro](CATASTRO.md), [primeras plantas](PISOS_305.md), [rasante](MATERIALES.md) y [satélite](satelite/ENSAYO_SATELITAL.md). El directorio de fuentes debe contener `datos` con `rasante.json`, `unidades`, `altura/primeras`, `materiales/rasante305.json` y `altura/ensayo.npz`. La carpeta de cobertura debe contener `distrito.geojson` y `barrios.geojson`. Usar solo el archivo intermedio NPZ generado localmente por el primer comando de extracción.

```sh
mapa=../../../dist/barranquilla/datos
fuentes=/ruta/a/instantaneas
cobertura=/ruta/a/cobertura
salida=resultado_altos
mkdir -p "$salida"
node ../inventario.mjs "$salida"
python3 extraer_altas.py "$mapa" "$cobertura" "$fuentes" "$salida"
python3 contrastar_altas.py "$salida/altas.npz" "$salida/edificios.csv" "$salida/metricas.csv"
python3 pisos_altos.py "$salida/altas.npz" "$salida/metricas.csv" "$fuentes/altura/ensayo.npz" "$salida"
cmp "$salida/pisos_altos.bin" "$mapa/pisos_altos.bin"
node prueba_altos.mjs ../../..
```

Con la capa ya instalada, el cruce recupera la altura genérica de `casas*.bin` solo para las filas con esta procedencia. Las repeticiones antes y después de instalar dieron el mismo binario y las mismas tres tablas. El archivo distribuido es un objeto JSON comprimido con gzip, con identificador OSM como clave y número de plantas como valor. Para comparar entre versiones de gzip usar la suma SHA-256 del JSON sin comprimir que figura en `diagnostico_altos.json`.

## Créditos

Geometría e identificadores © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Datos abiertos de la Gerencia de Gestión Catastral de Barranquilla consultados el 27 de diciembre de 2026, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [Resolución GGCD-004-2025, artículo 9](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/03/gaceta-1150.pdf#page=9). El contraste con [Google Research Open Buildings Temporal V1](https://sites.research.google/gr/open-buildings/temporal/) usa la opción ODbL 1.0 de su licencia dual. Las fuentes conservan sus condiciones. Se efectuaron conversión de coordenadas, intersecciones, selección, agregación y estimación de plantas.

# Pisos adicionales con control de margen y agrupación

El 27 de diciembre de 2026 se seleccionaron **2.566 estimaciones** para volúmenes activos de Barranquilla que tenían únicamente una altura por tipo y tamaño. La capa final aporta 2.506 estimaciones de una planta y 60 de dos. El juego usa 3,12 m por planta. El número de pisos se infiere a partir de registros municipales y de su correspondencia espacial. La altura física, la fachada y el uso de cada unidad siguen sin comprobarse individualmente.

El archivo de integración es el resultado **pisos_margen_filtrado.bin**, instalado como `dist/barranquilla/datos/pisos_margen.bin`. Es JSON UTF-8 comprimido con gzip. Cada clave es una vía OSM y cada valor un entero. El SHA-256 del JSON descomprimido final es `d8010424dd1d919ff9bed05a3a0ee9b188d99b57e6fec9f7c048c5f0faf03e7c`. El resultado intermedio de 2.652 entradas se mantiene en el directorio de análisis. Las dos tablas de reserva se excluyen del juego.

## Cobertura y procedencia

Se contrastaron las huellas compiladas con el [límite del distrito 08001 del IGAC](https://mapas2.igac.gov.co/server/rest/services/TerrenosPreRec/FeatureServer/1). Se reutilizan las instantáneas y criterios de uso de [Pisos por núcleo](PISOS_EXTRA.md). Las construcciones vigentes de tipo convencional en rasante se obtuvieron de la [capa 310 de Catastro](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310). La primera planta en rasante y los pisos superiores proceden de las unidades vigentes de la [capa 305](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305). La superficie de una construcción puede corresponder a varios cuerpos del juego. Este análisis no usa linderos jurídicos ni identifica propietarios.

Las 2.566 vías figuraban en edificios.csv, sin pisos ni altura de referencia, en la extracción previa con SHA-256 `ed48fa5230d61f2275c9369a84d144ac0d323f17e4e0db3421a4ea2f84fece5d`. En ese inventario, 2.390 pasan de 3,33 a 3,12 m, 116 de 6 a 3,12 m, 59 de 3,33 a 6,24 m y una de 6 a 6,24 m. El número de volúmenes activos puede cambiar por separado al añadir o retirar otros modelos. Usar [el recuento activo](COBERTURA_ACTIVA.md) para actualizar el distrito.

## Cómo se decide

1. Se excluyen las alturas y los pisos de las fichas OSM, todas las tablas previas, los retranqueos y los ajustes de Miramar. El motor comprueba que las vías sigan activas y excluye modelos especiales, frentes comerciales y usos identificados incompatibles. Se admite uso genérico o residencial sin nombre, superficie de 15 a 230 m², ancho de 2,8 a 13,5 m y largo de hasta 30 m. La planta ocupa como mínimo el 64 % de su rectángulo orientado. El interior obtenido al retirar 90 cm del perímetro debe tener más de 1 m² y una sola pieza.
2. Se escoge el nivel con mayor superficie de encuentro en 310 entre uno y cuatro pisos. Se intersectan la unión de construcciones de ese nivel y las unidades de 305 de **cada** planta necesaria. Se quitan las zonas con otros niveles de 310 o plantas superiores de 305. El resultado es el apoyo común. El centroide debe quedar dentro de él a 45 cm o más de su borde. Las contradicciones afectan como máximo al 0,5 % del interior. Se cuentan hasta cuatro piezas por capa y por planta, sin sumar superficies superpuestas dos veces al comprobar la cobertura. Los identificadores de cada grupo aparecen en orden decreciente de solape. Se omiten fragmentos de hasta 0,01 m².
3. Los desplazamientos de prueba son temporales, de 45 cm y 1 m en cada sentido de los dos ejes locales. El contorno de juego conserva su posición. Se descartan contradicciones con alturas municipales de otras huellas cubiertas al menos en su mitad por la misma construcción principal. Los datos de [Open Buildings Temporal 2023](satelite/ENSAYO_SATELITAL.md) solo vetan diferencias grandes. Si hay cinco o más muestras válidas que ocupan al menos el 55 % del interior muestreado, se descarta una mediana superior a la altura propuesta en más de 3,5 m. Solo 407 de las 2.566 huellas finales disponían de este contraste.
4. Tras el ensayo inicial se limitó el alcance a una o dos plantas y a las dimensiones de vivienda baja indicadas arriba. En la selección activa quedan dos grupos. Se comprueba primero el dominante. En las piezas compactas, el área sin redondear es menor de 24 m². La columna compacta conserva esa decisión incluso si el CSV redondea el área a 24.

| Criterio | Dominante | Margen |
|---|---:|---:|
| Entradas tras el control de agrupación | 1.321 | 1.245 |
| Apoyo común de la huella | ≥65 % | ≥50 % |
| Apoyo común del interior | ≥72 % | ≥54 % |
| Apoyo mínimo con desplazamientos de 45 cm | ≥55 % | ≥42 % |
| Contradicción en la huella | ≤3 % | Ninguna en 1 m de margen |
| Contradicción máxima al desplazar 45 cm y 1 m | ≤6 % y ≤10 % | Ninguna |
| Fracción mínima de la mayor pieza de cada capa y planta | 32 % o 56 % si compacta | 34 % |
| Área máxima de cada pieza principal respecto a la huella | 5 veces u 8 si compacta | 4 veces |

El grupo de reserva de 973 candidatas se conserva en reserva_margen_no_activa.csv. Son 862 con apoyo inferior al 50 % y 111 con apoyo de al menos el 50 % pero sin alcanzar el 54 % en el interior. Este grupo no se instala.

## Agrupaciones e incertidumbre

Se revisaron las 2.652 candidatas intermedias sin cambiar su ubicación ni la cobertura calculada. Se agrupó por los identificadores principales de construcción y unidad. Había 2.582 construcciones y 2.586 primeras plantas distintas. Ninguna primera planta compartida daba resultados opuestos entre las candidatas. En 985 casos, la misma construcción cubría al menos la mitad de otra huella municipal con referencia previa. Las 1.116 huellas vecinas distintas concordaron, en parte porque el proceso inicial ya vetaba contradicciones. Esto comprueba coherencia interna entre datos relacionados.

| Correspondencia de las piezas principales | Criterio | Cantidad |
|---|---|---:|
| Amplia | ≥60 % de la huella en las piezas principales simultáneas, ≥95 % de cada unidad principal en la construcción y ninguna pieza superior que cubra más del 1 % de la construcción | 1.345 |
| Parcial | ≥40 % de la huella en las piezas principales, ≥80 % de cada unidad en la construcción y ninguna pieza superior que cubra más del 5 % de la construcción | 1.221 |
| Para revisar | Falla alguna condición de correspondencia parcial o una huella asociada discrepa | 86 |

La correspondencia parcial sigue exigiendo al menos el 50 % de la huella al incluir las otras piezas del mismo número de pisos. Se excluyeron las 86 filas de reserva_agrupacion_no_activa.csv. En 83 coincidían menos del 40 % de las piezas principales sobre la huella, en tres fallaba la correspondencia entre unidad y construcción y en dos había una planta superior relevante fuera del contorno candidato. Los motivos pueden coincidir. Los nombres de los grupos indican evidencia geométrica y no porcentajes de certeza.

## Controles y límites

Los pisos explícitos de OSM se mantuvieron ocultos mientras se calculaba cada estimación. El ensayo inicial de 4.628 candidatas admitía superficies de hasta 600 m², hasta cuatro plantas y un grupo con cobertura parcial del 45 %. Hubo 29 coincidencias entre 36 controles OSM. Los cinco controles que no habían participado en la evaluación anterior discreparon. En tres edificios grandes se propuso una planta en vez de dos, y en dos se propusieron cuatro en vez de ocho. Por ese motivo se limitó el alcance y se descartó por completo el grupo de reserva.

Después del recorte se conservaron 31 controles, con 29 coincidencias. Al aplicar el último filtro de agrupaciones quedaron **29 controles, 27 coincidencias y dos estimaciones una planta por debajo**. Las discrepancias corresponden a las vías 749511050 y 703127896. Los 29 controles ya habían participado en la evaluación de pisos_extra. Solo uno era compacto, frente a 1.825 de los 2.566 casos propuestos. La revisión de errores influyó en el recorte. No hay una muestra independiente representativa para estimar una tasa distrital de acierto. La ausencia de niveles superiores en Catastro tampoco descarta reformas o registros incompletos.

## Reproducción

Desde `source/barranquilla/catastro/`, con Python 3.10+, NumPy 2, Shapely 2.1+ y Node 20. Se requieren las mismas instantáneas de [construcciones y niveles superiores](CATASTRO.md), [primeras plantas](PISOS_305.md), el extracto completo, los [filtros de rasante](MATERIALES.md), el [muestreo satelital](satelite/ENSAYO_SATELITAL.md) y el límite distrital. Se puede reutilizar nucleo.npz y nucleo.json de la prueba anterior si no han cambiado las fuentes. Los hashes de referencia figuran en diagnostico_pisos_margen.json.

```sh
mapa=../../../dist/barranquilla/datos
cache=analisis_margen
salida=resultado_margen
satelite=satelite/cache/ensayo.npz
mkdir -p "$cache" "$salida"
node activas_margen.mjs "$mapa" "$cache/activas_margen.json"
python3 cruzar_nucleo.py "$mapa" final/distrito.geojson completo.ndjson datos primeras unidades cache305/rasante305.json "$cache"
python3 cruzar_margen.py "$mapa" final/distrito.geojson datos primeras unidades cache305/rasante305.json "$cache"
python3 pisos_margen.py "$mapa" completo.ndjson "$satelite" "$cache" control_pisos_extra.csv "$salida"
python3 agrupacion_margen.py "$mapa" final/distrito.geojson datos primeras unidades cache305/rasante305.json "$salida"
python3 filtrar_margen.py "$mapa" final/distrito.geojson datos primeras unidades cache305/rasante305.json "$salida" "$cache/contraste"
node activas_margen.mjs "$mapa" "$cache/activas_margen.json" "$salida/pisos_margen_filtrado.bin"
```

El último comando comprueba las vías en memoria, sin modificar los archivos del juego. La auditoría de la selección final es auditoria_margen_filtrado.csv y el resumen es diagnostico_margen_filtrado.json. Los desgloses de las piezas principales permanecen en agrupacion_pisos_margen.csv. Las medidas de superficie y distancia se expresan en m² y m. Las fracciones van de cero a uno. La distancia a cualquier nivel contradictorio está limitada a dos metros. La auditoría de controles previa a los recortes se conserva en control_pisos_margen.csv.

## Créditos

Gerencia de Gestión Catastral de Barranquilla, datos abiertos de construcciones y unidades. Adaptaciones por consulta, reproyección, cruce de plantas, selección y compresión bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) según la [Resolución GGCD-004-2025, artículo 9](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/03/gaceta-1150.pdf#page=9). Referencias de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) y contraste de [Google Research, Open Buildings Temporal V1](https://sites.research.google/gr/open-buildings/temporal/) bajo [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Se mantienen los créditos y condiciones de las fuentes.

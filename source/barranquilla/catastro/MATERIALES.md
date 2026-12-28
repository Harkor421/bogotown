# Familias de materiales en Barranquilla

La tabla del 27 de diciembre de 2026 contiene 11.720 construcciones con al menos una familia de materiales de Catastro. Hay 10.875 vías de OpenStreetMap y 845 construcciones adicionales. El primer cruce de 14.788 construcciones mediante la capa 310 aportó 5.134 filas. Una segunda comparación de contornos con las primeras plantas de 305 añadió 6.586. Las cifras describen la tabla antes de las sustituciones por modelos especiales.

| Atributo | Con dato | Interpretación |
| --- | ---: | --- |
| Cubierta | 4.945 | Familia de la planta válida más alta del primer cruce |
| Muros | 11.667 | Familia estructural de la planta inferior |
| Revestimiento | 11.463 | Clase de acabado de muros en esa planta |

Los códigos agrupan acabados distintos. Por ejemplo, una cubierta del grupo 2 puede ser de zinc, barro o fibrocemento. El registro no identifica su forma, pendiente, color ni material exacto. La codificación del revestimiento tampoco garantiza que corresponda al lado del edificio que se ve desde la calle. Las decisiones de representación siguen siendo aproximaciones.

## Cruce inicial mediante las construcciones de la capa 310

Se usan las 12.372 parejas de contornos del [análisis catastral](CATASTRO.md) y los 2.416 identificadores de las [construcciones adicionales](COMPLEMENTO.md). Las estimaciones de pisos por proximidad o proporción de área no sirven para transferir un material concreto a otra construcción.

La [Gerencia de Gestión Catastral de Barranquilla](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer) publica las relaciones entre los identificadores de estos registros. Se usaron tres llamadas a `queryRelatedRecords` por grupo de identificadores, subdividiendo los grupos cuando hizo falta.

| Origen | Relación | Destino | Datos leídos |
| --- | ---: | --- | --- |
| [310 Construcción](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) | 5 | [305 Unidad de construcción](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305) | ID de unidad, número, tipo de planta y vigencia |
| 305 | 6 | [505 Características de unidad](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/505) | ID del registro de características |
| 505 | 11 | [535 Calificación convencional](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/535) | Cubierta, muros y cubrimiento de muros |

Se excluyen las unidades históricas, los tipos de planta distintos de Piso y los valores fuera del rango 1 a 55. Un campo conserva el dato si las calificaciones no nulas de la planta seleccionada coinciden. Se omite la cubierta en 195 cruces con discrepancias de pisos, aunque pueden conservarse los demás atributos. Se normalizó la variante abreviada `Placa_Impermeabilizada_Lujosa_U_Ornamental` al código 6 del mismo dominio. Los códigos desconocidos, vacíos o contradictorios se traducen a cero. Si todos quedan a cero se omite la fila. No se usaron datos de propietarios, domicilios, calificaciones subjetivas ni registros de personas.

## Ampliación mediante la planta baja

La [capa de primeras plantas](PISOS_305.md) aporta 385.789 unidades vigentes. Una consulta de identificadores a la capa 305 con el filtro adicional `relacion_superficie='En_Rasante'` devuelve 385.526 registros. De ellos, 375.163 tienen polígono válido de al menos 1 m². Se comparan con los contornos descomprimidos de `huellas*.bin`, en las coordenadas locales de juego. Se examinan 246.247 geometrías OSM válidas de al menos 8 m² con centro dentro del [distrito 08001 del IGAC](https://mapas2.igac.gov.co/server/rest/services/TerrenosPreRec/FeatureServer/1).

Se calculan las intersecciones reales y se descartan contactos de hasta 0,02 m². Solo una huella OSM de 24 a 1.200 m² puede recibir datos nuevos. Todas las demás se conservan como posibles rivales.

- Para una sola unidad, el cruce cubre al menos el 65 % de ambos polígonos. La razón entre intersección y unión alcanza 0,58. El área de intersecciones con otras unidades suma como máximo el 10 % de la huella. Lo mismo se exige para la fracción de la unidad que coincide con otras huellas OSM.
- Para dos a cuatro unidades, cada una ocupa al menos el 10 % del edificio y tiene el 70 % o más de su superficie en él. Su solape con otras huellas suma como máximo un 10 %. Las demás unidades pueden cubrir en total hasta el 6 % del edificio. La suma de las áreas elegidas va del 75 al 101,5 % de la huella. Su unión geométrica real cubre al menos el 75 % y el exceso de la suma sobre la unión es de hasta 0,5 puntos porcentuales. Cada unidad pertenece a un único destino.

Hubo 26.935 candidatos individuales y 3.464 colectivos. La comprobación de uniones descartó 207 de los colectivos. Se consultaron los enlaces de 34.415 unidades candidatas, incluidas las descartadas, en lotes secuenciales. De 33.620 características distintas de la tabla 505, 32.117 tenían calificación 535 y solo 11.653 aportaban algún valor de muro o revestimiento. Para aceptar la correspondencia se exige lo siguiente.

1. Cada unidad debe conducir a una única ficha 505 y esta a una sola ficha 535. El identificador global de la 505 debe ser válido y coincidir con la clave que publica 535. Se comprueba que objetos y claves sean unívocos entre los registros recuperados.
2. El vínculo inverso 505 → 305 por la relación 6 debe recuperar exactamente las mismas unidades de primer piso vigentes de tipo Piso que comparten esa ficha dentro del contorno. Una unidad adicional invalida el grupo entero.
3. Cada unidad debe tener al menos un atributo de muro o revestimiento. Un atributo se conserva solo si todas las unidades elegidas tienen el mismo valor de dominio, incluso cuando hay varios locales. Se asigna cero a los atributos incompletos, contradictorios o desconocidos. Se omite una fila con ambos atributos a cero. Nunca se infiere la cubierta desde el primer piso.
4. Se preservan las filas anteriores completas y se excluyen altas si la ficha OSM tiene un material explícito.

La ampliación aporta 6.041 filas individuales y 545 colectivas. De estas 6.586 filas, 6.578 añaden tipo de muro y 6.484 aportan revestimiento. La mediana de la fracción de huella cubierta es 79,82 %, la del mínimo por unidad es 77,63 % y la de intersección sobre unión es 65,57 %. De los otros candidatos sin fila anterior, se descartaron 18.536 por falta de materiales, 1.412 por enlaces ausentes o ambiguos, 606 por enlaces inversos no exclusivos, nueve por falta de atributos válidos unánimes y uno por tener material explícito OSM.

De los 3.042 controles con registro previo, 2.783 sobrevivieron a los nuevos filtros. Coincidieron las 2.780 parejas con dato comparable de muro y las 2.765 de revestimiento. El cruce de 310 y el de 305 comparten la fuente de calificación. Este control comprueba la coherencia de las asociaciones entre tablas. La exactitud visual, la fecha de las reformas y el acabado concreto de la cara exterior requieren otras fuentes.

El diagnóstico separa `objetivo` y `revisadas` del proceso original 310 de las comprobaciones posteriores en `ampliacion_305`. La auditoría `auditoria_materiales_305.csv.gz` documenta cada alta, las listas alineadas de identificadores públicos 305, 505 y 535, las fracciones de solape y los dos códigos. Se guardan las listas en el mismo orden, con sus identificadores separados por espacios. Los identificadores de objeto pertenecen a la instantánea usada. No se han consultado nombres de propietarios, contactos ni datos de personas.

## Archivo

`materiales.bin` contiene JSON comprimido con gzip. Las listas ordenadas `osm` y `catastro` guardan filas de cinco enteros. El primero es la vía OSM o el objeto 310 del complemento, según la lista. Siguen cubierta, muro, un cero reservado y revestimiento. Los campos de materiales emplean los dominios del servicio municipal, conservados en `diagnostico_materiales.json`.

| Código | Cubierta | Muro | Revestimiento |
| ---: | --- | --- | --- |
| 0 | Sin dato utilizable | Sin dato utilizable | Sin dato utilizable |
| 1 | Desechos o telas asfálticas | Desechos o esterilla | Sin revestimiento |
| 2 | Zinc, barro o fibrocemento rústico | Bahareque, adobe o tapia | Pañete, papel común o ladrillo prensado |
| 3 | Entrepiso, provisional o prefabricado | Madera | Estuco, cerámica o papel fino |
| 4 | Fibrocemento o teja de barro sencilla | Concreto prefabricado | Madera o piedra ornamental |
| 5 | Azotea, aluminio o placa sencilla con fibrocemento | Bloque o ladrillo | Mármol y otros acabados |
| 6 | Placa impermeabilizada o cubierta ornamental | — | — |

## Reproducción

Se requieren Python 3.10 o posterior, curl, NumPy y Shapely. Se probaron NumPy 2.5 y Shapely 2.2. Para la última prueba del juego se usó Node.js 20. Ejecutar tras generar `analisis/auditoria.csv.gz`, `final/pisos.bin`, `final/complemento.bin`, `final/distrito.geojson`, las primeras plantas de `primeras` y los datos de juego de la misma edición. Los scripts se ejecutan desde esta carpeta.

```sh
mapa=../../../dist/barranquilla/datos
python3 materiales.py . --destino base_materiales
python3 validar_materiales.py . base_materiales
python3 cruzar_materiales.py "$mapa" final/distrito.geojson primeras cache305
python3 seleccionar_materiales.py cache305 base_materiales/materiales.bin
python3 union_materiales.py "$mapa" final/distrito.geojson primeras cache305
python3 enlaces_materiales.py cache305
python3 reverso_materiales.py cache305
python3 ampliar_materiales.py "$mapa" cache305 base_materiales final
python3 validar_materiales.py . final
node activas_materiales.mjs "$mapa" final/materiales.bin
```

El primer proceso almacena las respuestas en `cache_materiales` y utilizó 173 respuestas. El segundo guarda una consulta de identificadores de 305 en `cache305` y 89 respuestas de relaciones en `cache305/enlaces`. Las peticiones se realizan en serie con pausas y se subdividen si la respuesta alcanza el tope de 2.000 registros. Para reproducir el cruce sin conexión, reutilizar las cachés de la misma instantánea y exportar `BAQ_SIN_RED=1` antes de las órdenes. Para renovar los datos se requieren carpetas de caché nuevas, identificadores y contornos de una misma edición municipal.

La validación verifica dominios, frecuencias, unicidad de identificadores, umbrales de cobertura, las huellas SHA-256 del JSON y del CSV descomprimidos y que retirar las altas restaure exactamente la tabla 310 inicial. La repetición sin conexión de la ampliación produjo el mismo binario, diagnóstico y auditoría byte por byte. El script de Node.js inyecta en memoria los datos de prueba en el cargador del juego y contrasta los registros con los volúmenes efectivamente activos, sin modificar el juego.

## Créditos y licencia

Gerencia de Gestión Catastral de Barranquilla, capas 310, 305, 505 y 535. Selección de construcciones, cruce de relaciones, agrupación por planta, codificación de dominios y compresión bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), conforme a la [Resolución GGCD-004-2025, artículo 9](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/03/gaceta-1150.pdf#page=9). Identificadores y correspondencia de contornos con [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). El juego almacena las clasificaciones en una capa separada. El cruce es una interpretación propia sin certificación municipal.

## Visualización

De las 11.720 filas, nueve corresponden a volúmenes retirados para permitir sustituciones. El cargador del juego conserva 11.711 correspondencias activas, con 4.938 cubiertas, 11.658 muros y 11.455 revestimientos. Los modelos individuales prevalecen. En edificios genéricos se usa la familia estructural en los muros descubiertos y se diferencia el acabado del zócalo. Las categorías de techo 2 y 4 reciben un patrón acanalado neutro. Las otras familias usan texturas de placa o superficie lisa. Las texturas y los tonos son interpretaciones. El grupo de material por sí solo no determina inclinación ni forma del tejado.

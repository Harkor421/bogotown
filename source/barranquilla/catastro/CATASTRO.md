# Pisos de Barranquilla

La edición del 27 de diciembre de 2026 compara 364.178 polígonos OSM válidos de al menos 15 m² con los datos abiertos de la [Gerencia de Gestión Catastral de Barranquilla](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer). El recorte OSM incluye municipios vecinos. Las cifras corresponden a vías OSM antes de sustituir monumentos y filtrar edificios en el juego. Una vía puede agrupar casas o describir parte de un inmueble.

## Cómo interpretar las dos capas

Ambos archivos son objetos JSON comprimidos con gzip. La clave es el identificador numérico de la vía OSM como texto y el valor es el número entero de pisos. Ninguna de las 136.708 vías está en ambas capas. Se excluyen las vías con altura o pisos explícitos en el extracto OSM. Los pisos sirven para estimar alturas en metros y modular fachadas. La selección por geometría tiene incertidumbre y las fuentes pueden corresponder a distintas fechas.

| Archivo | Vías OSM | Método | Límite |
| --- | ---: | --- | --- |
| `pisos.bin` | 13.647 | Contorno coincidente o secuencia continua de plantas | Puede haber desajustes entre unidades, torres, podios y construcciones completas. |
| `pisos_bajos.bin` | 123.061 | Pisos predominantes por área de contacto, solo de uno a cuatro | El uso residencial se infiere en 120.928 vías. No identifica por sí mismo una vivienda ni sus locales. |

### Cruce de contornos

La [capa 310 de construcciones](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) devolvió 296.692 objetos vigentes con un número de pisos positivo. Se descartaron 23 sin geometría. Las comparaciones usan polígonos válidos, un mínimo de 15 m² y de uno a 55 pisos. Se descartó el dato atípico de 136 pisos. El campo de altura total registraba 3 en 46.415 construcciones de varios pisos, por lo que se usa únicamente `total_pisos`.

Para cada cruce, el área de intersección debe alcanzar el 78 % de cada contorno y el 70 % de su unión. Se rechaza una coincidencia si existe otra que cubra el 20 % o más de cualquiera de las dos huellas seleccionadas. Las 12.372 coincidencias iniciales tienen una mediana de intersección sobre unión de 0,7656. Se reservaron 89 con altura o niveles ya etiquetados para contrastar el resultado. De esas 89, 35 coinciden y 54 se diferencian en un piso o menos. En la muestra de torres del norte solo 23 de 56 están a un piso o menos. Una coincidencia geométrica precisa no garantiza que las dos fuentes cuenten los pisos de la misma manera.

La [capa 305 de unidades](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305) devolvió 199.678 registros de pisos superiores al primero. Se usaron unidades vigentes de tipo Piso, con geometría válida, de al menos 8 m² y con `planta_ubicacion` entre 2 y 55. Se omiten valores como 96 a 99. Al menos el 80 % de la unidad debe estar en un único edificio, sin otra huella que cubra el 20 % o más. Dentro de cada planta se unen los fragmentos coincidentes para evitar contar dos veces una superficie.

La secuencia debe comenzar en la segunda planta y ser continua. Hasta cuatro pisos se exige un 70 % de cobertura por planta. En torres con cinco o más se exige un 42 % en cada planta y un 60 % en la mediana. Se retiran 90 cruces de la capa 310 con una secuencia contradictoria y otros 51 donde aparece una planta superior con al menos el 35 % de cobertura. Se agregan 1.505 vías solo por secuencia de plantas. Se conservan 1.201 donde ambas capas concuerdan. En la capa principal, 132 edificios de seis o más pisos están en el sector amplio del norte definido para la prueba por x < 450 y z < 1300 m.

### Estimaciones para edificios bajos

Se consideran solo edificios de uso residencial declarado o de tipo genérico sin nombre, en zona residencial o a un máximo de 30 metros de una calle residencial. Se excluyen usos comerciales y equipamientos identificados, así como áreas comerciales, industriales, obras y otros usos incompatibles cartografiados. El filtro mide desde un punto interior de la huella. Se admiten tamaños de 24 a 340 m², ampliables hasta 450 m² si el uso residencial es explícito. La extensión máxima por eje es de 40 metros.

Para asignar de uno a cuatro pisos, la unión de los fragmentos catastrales con ese número de pisos debe cubrir un mínimo del 60 % de la huella OSM. Las intersecciones con distinta cantidad de pisos suman a lo sumo el 10 %. Se excluyen conflictos con secuencias completas o indicios de plantas superiores que cubran al menos el 20 %. Se omiten tanto las vías aceptadas en la capa principal como los casos de cruce directo descartados por contradicciones.

La cobertura mediana es del 80,38 %. En 72.908 vías se combinaron varias intersecciones. Los resultados incluyen 98.363 vías de un piso, 22.249 de dos, 1.848 de tres y 601 de cuatro. En 98 casos evaluables con niveles OSM, 50 coinciden exactamente y 88 quedan a un piso o menos. Esta muestra de contraste es pequeña y no aleatoria.

## Reproducción

Se usó Python 3.14 con Shapely 2.2.0, NumPy 2.5.5 y curl. Desde la carpeta de estos scripts, con el extracto geográfico del juego en `baq.ndjson`, ejecuta las órdenes en secuencia. Conserva una copia de cada instantánea para repetir el cruce exacto. La fuente municipal en línea puede actualizarse. Los descargadores verifican recuento y orden de identificadores y dejan el resumen de origen y la huella SHA-256 en cada directorio. Para una nueva fecha usa directorios nuevos.

```sh
python3 -m pip install "shapely>=2.1" "numpy>=2"
python3 descargar_catastro.py datos
python3 descargar_catastro.py unidades --unidades
python3 vincular_pisos.py baq.ndjson datos analisis
python3 contrastar_plantas.py baq.ndjson unidades analisis
python3 consolidar_pisos.py baq.ndjson analisis final
python3 pisos_bajos.py baq.ndjson datos analisis final
python3 prueba_pisos.py
```

Los archivos distribuibles son `final/pisos.bin` y `final/pisos_bajos.bin`. Los JSON de diagnóstico conservan el origen, los filtros y las cifras de cada procesamiento. Los demás archivos son auxiliares de investigación. El extractor puede obtener atributos adicionales al regenerar el recorte con otra versión.

## Créditos

Datos abiertos de la Gerencia de Gestión Catastral de Barranquilla, [capas 310 y 305](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer), consultados el 27 de diciembre de 2026. Adaptación mediante selección, reproyección, comparación de contornos, agrupación por planta, estimación por superficie y compresión. Datos catastrales y sus adaptaciones bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) conforme a la [Resolución GGCD-004-2025, artículo 9, Gaceta 1150, páginas 9 y 10](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/03/gaceta-1150.pdf#page=9).

Las vías, sus identificadores y la clasificación de calles y usos provienen de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/), mediante el extracto de Colombia de Geofabrik. Los archivos de pisos se cargan por separado del mapa base. Los resultados son aproximaciones del juego y no cuentan con validación municipal de sus asociaciones o modelos.

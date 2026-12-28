# Qué representa Quilla Vice en Barranquilla

Revisión del 27 de diciembre de 2026. El juego combina registros de fechas distintas. La equivalencia visual y la vigencia de cada local siguen pendientes de comprobación en gran parte de la ciudad.

## Qué se dibuja hoy

El [inventario de manzanas activas](catastro/COBERTURA_ACTIVA.md) cuenta 250.011 volúmenes cuyo centro está dentro del distrito. De ellos 168.670 tienen una referencia de pisos o metros, incluidas estimaciones, y 81.341 carecen de ella. Los [totales por barrio](catastro/barrios_activos.csv) se refieren a piezas del modelo. Una torre puede incluir varias piezas y una sola pieza puede incluir varias viviendas.

En [Miramar](miramar/MIRAMAR.md) se han revisado siete conjuntos y [dos calzadas de la Transversal 44](relieve/miramar/COTAS_MIRAMAR.md). En el barrio POT hay 397 centros de volumen activos y aún faltan referencias de pisos o metros para 135 de ellos. La capa de [365 conjuntos y sectores con nombre](residencias/RESIDENCIAS.md) delimita las áreas en el mapa. La forma de las fachadas, la situación de la portería y los ocupantes de cada unidad tienen grados distintos de verificación.

La revisión más reciente aporta [1.001 propuestas de pisos y 148 perfiles escalonados](cuerpos/CUERPOS.md), con 76 huellas comunes entre ambos recuentos. Además se revisaron [16 torres con apoyo satelital](catastro/PISOS_ALTOS.md), [tres piezas de Miramar Plaza](MIRAMAR_PLAZA.md) y [la portería de Firenze](miramar/PORTERIA_FIRENZE.md). El contraste de las torres es más seguro para distinguir edificación alta que para acertar el número exacto de pisos. La división en dos grupos de altura de [Firenze](miramar/FIRENZE.md) coincide con su manual. [Mirador del Caribe](catastro/MIRADOR_CARIBE.md) combina el centro OSM, la planta catastral y referencias fotográficas.

En los [dos cruces con obras posteriores](calzadas/HISTORICOS.md) la rotura solo aparece al abrir su visita histórica. Los huecos son reconstrucciones orientativas. La [prueba de la calle 98](relieve/calle98/CALLE98.md) se mantiene fuera del terreno activo.

El modelo activo incluye [2.566 estimaciones de pisos con margen de control](catastro/PISOS_MARGEN.md), [131 patios y 2.002 entrantes](patios/PATIOS.md), y [72 rótulos sobre 71 fachadas](sucursales/SUCURSALES_CALLE.md). El [Banco de la República](BANCO_REPUBLICA.md) y [Makro Villa Santos](MAKRO.md) tienen modelos individuales. Los gráficos de marcas disponibles dependen del catálogo instalado.

## Cobertura de las fuentes de partida

La tabla siguiente conserva el recuento previo a los reemplazos, incorporaciones y exclusiones del motor. Para comparar esta versión del juego con una edición posterior, usar la tabla de volúmenes activos.

La [tabla por barrio](catastro/barrios.csv) y el [informe](catastro/cobertura.json) usan el centro de cada volumen del recorte y el perímetro IGAC 08001. Los 189 polígonos del POT y el perímetro del IGAC tienen diferencias en los bordes. El motor reconoce las 181 áreas con nombre y usa el topónimo OSM próximo cuando no hay un área nominada.

| Fuente de referencia | Volúmenes en el distrito |
| --- | ---: |
| Altura o pisos indicados en OSM | 785 |
| Cruce de contornos o secuencias de plantas de Catastro | 13.551 |
| Contornos y pisos adicionales de Catastro | 2.416 |
| Piezas municipales con plantas contrastadas por separado | 86 |
| Inferencia de pisos predominantes por área, entre 1 y 4 | 122.248 |
| Inferencia adicional por primera planta y pisos superiores de Catastro | 20.261 |
| Inferencia por secuencia de plantas municipales | 1.714 |
| [Construcciones adicionales con todas las plantas contrastadas](catastro/ADICIONES_305.md) | 882 |
| [Inferencia por coincidencia del interior de la huella con dos capas municipales](catastro/PISOS_EXTRA.md) | 3.079 |
| Sin esos datos de altura ni pisos | 85.016 |
| Total | 250.038 |

Hay 165.022 volúmenes con algún indicio de altura o pisos (66,00 % del recuento del distrito). De estos, 147.302 proceden de inferencias. Las últimas 3.079 estimaciones coinciden con 32 de 35 controles independientes del cálculo. El nuevo [cruce de primera planta con las capas 305 y 310](catastro/PISOS_305.md) coincide con 33 de 36 controles de OSM. La muestra es pequeña. El [ensayo de alturas satelitales](catastro/satelite/ENSAYO_SATELITAL.md) se descartó como fuente directa por el error observado en construcciones bajas. Para 170 edificios de cinco pisos o más se usó como filtro de escala de la estimación municipal. Los [contornos de plantas superiores](catastro/RETRANQUEOS.md) cambian en 1.402 edificios. El contraste de torres muestra discrepancias incluso tras los filtros. Se usa una conversión de 3,12 metros por piso cuando falta la altura. Los modelos particulares pueden ajustar el alzado. El [método de cruce](catastro/CATASTRO.md) documenta discrepancias observadas. La tabla cuenta geometrías y no permite calcular qué porcentaje de la ciudad real está terminado.

## Materiales y fotos de calle

La [tabla de materiales](catastro/MATERIALES.md) contiene 11.720 registros. Incluye 6.586 incorporaciones mediante la relación entre la planta baja y la calificación municipal. Nueve registros corresponden a elementos que se sustituyen en el juego. Tras la [ampliación de cubiertas](catastro/CUBIERTAS_535.md) quedan 11.945 volúmenes activos con algún atributo. Hay 10.350 con información de cubierta, 11.891 de muro y 11.685 de revestimiento. Un edificio puede tener varios atributos. Las categorías municipales agrupan materiales distintos. Las texturas son interpretaciones, con prioridad para etiquetas específicas.

El [recorrido por calles](CALLES.md) permite consultar fotografías con sus créditos y recorrer la red vial desde el mapa. Se documentan los cambios en [los accesos comerciales y Olímpica 93](ACCESOS.md), [tres torres de oficinas](OFICINAS.md), [la Catedral](CATEDRAL.md) y [el Museo del Caribe](MUSEO_CARIBE.md).

El [registro de fuentes visuales](COBERTURA_VISUAL.md) documenta los servicios consultados y las limitaciones de acceso.

## Detalle a nivel de calle

- El [índice de direcciones](direcciones/NUMERACION.md) permite buscar 164.753 direcciones. Hay 543 establecimientos del censo distrital de 2025 con dirección y barrio contrastados. Uno ya está modelado individualmente. Los otros 542 se suman a los sitios OSM y Overture. En 43 casos el juego propone un rótulo comercial sobre una fachada aproximada.
- El [detalle residencial](CASAS.md) se puede aplicar a 194.321 frentes en el distrito. 37.255 tienen número de puerta basado en la capa 105. Las puertas, ventanas y rejas siguen proporciones observadas en la ciudad. El ancho, el color y la distribución de cada vano requieren comprobación individual.
- Las visitas a [El Rosario](ROSARIO.md), [la carrera 50B](BARRIO_ABAJO.md), [las carreras 50 a 54](FRENTES_CENTRO.md) y [la calle 47](CRUCE_47.md) usan 21 huellas con alzados propios, basados en fotografías de distintas fechas. El juego muestra los nombres históricos junto con el año de referencia cuando corresponde.
- Se adaptaron [seis cubiertas a dos aguas](entorno/CUBIERTAS.md) a sus contornos. La prueba completa del [mobiliario](entorno/PARADEROS.md) identificó 412 paraderos con espacio disponible y 343 árboles con tipo de hoja registrado, incluidos los municipios vecinos.

## Qué se ve al jugar

- El recorte metropolitano contiene 369.386 huellas OSM. 50.658 tienen un número de vértices distinto de cuatro. Se conservan los entrantes y se triangulan los techos. El edificio visible y el contorno de colisión usan la misma planta a nivel de la calle. Las cajas orientadas solo representan el horizonte antes de cargar el detalle.
- Se agregaron [2.416 construcciones municipales](catastro/COMPLEMENTO.md) y [86 piezas con pisos contrastados](catastro/TORRES_EXTRA.md) en las capas de unidades. En 78 de ellas se distinguen cinco o más pisos. Además se incorporaron 882 construcciones de 130 barrios y áreas sin nombre, con 53.400,78 m² de planta en total. El informe suma 372.770 volúmenes cartográficos. De ellos se omiten 49 bloques OSM, incluidos los de Miramar, el parqueadero de Villa Country, la Aduana y la Intendencia Fluvial, y seis piezas municipales del Americano que ahora se representan individualmente. A los 369.337 contornos OSM y 3.378 piezas municipales restantes se añaden 27 piezas modeladas en conjuntos singulares. El juego muestra así 372.742 volúmenes activos de manzana. Los hitos independientes quedan fuera de esa tabla. El informe distrital usa las capas previas a las sustituciones.
- En el Centro y Barrio Abajo se revisaron [San Nicolás y su plaza](SAN_NICOLAS.md) y el [conjunto de la Antigua Aduana](ADUANA.md). Hay llegadas peatonales independientes a la Aduana, la estación Montoya, la estación del Tranvía y la locomotora.
- Hay geometrías propias de [Hampton y Del Mar Center](HAMPTON.md), [Villa Country y su parqueadero](VILLA_COUNTRY.md), [Miramar](MIRAMAR.md), [Americano](AMERICANO.md) y la [Antigua Intendencia Fluvial](INTENDENCIA.md) con su [plaza](PLAZA_INTENDENCIA.md).
- Entre los volúmenes activos hay 1.329 fichas con nombre de OSM. De ellas, 604 proceden de un único punto dentro de una huella sin otro nombre. Estas asociaciones son inferencias. Los nombres dudosos no se colocan en las fachadas. Los rótulos genéricos utilizan la cara con mejor orientación hacia la calle. El juego distingue vitrinas según la actividad y conserva el color y el material etiquetados cuando existen.
- La textura de suelo usa otras 2.473 geometrías de OSM, incluidas 383 piscinas, 188 estacionamientos y 504 canchas con actividad identificada. Las líneas interiores y el reparto de plazas son estimaciones en los recintos de planta regular. Los límites de los predios no se convierten en edificios.
- El mapa contiene 4.394 sitios OSM antes de agrupar duplicados, más 872 puntos comerciales seleccionados de [Overture Places](overture/COMERCIOS.md). Los puntos adicionales sirven para ubicar el negocio. El [control de proximidad](catastro/cobertura_comercios.json) contó 336 puntos en una huella o en su borde y 857 a 25 m o menos. La prueba usa las capas cartográficas y excluye los modelos independientes. La coincidencia con la dirección no demuestra qué puerta ocupa.
- Se contrastaron [cinco frentes de Overture](overture/FRENTES_OVERTURE.md) con las direcciones de sus operadores. Tres tienen fachadas propias, [ibis budget](IBIS.md), [Costa Linda y Barahona 72](HOTELES_COLOMBIA.md). Summit y La Casa de Doris tienen el giro y el rótulo sobre una fachada generada. Los demás puntos de esta capa conservan ubicación y dirección sin recibir un letrero por proximidad. Hampton tiene su propio modelo municipal.
- Hay modelos específicos de [cuatro sedes de calle y un antiguo local de Soledad](FUENTES.md), [cuatro torres](TORRES.md), [Único](UNICO.md), [Gran Centro y Metrocentro](MAS_CENTROS.md) y [dos centros de la calle 30](REFERENCIAS.md).
- El buscador enlaza 30 locales de Buenavista I y 20 de El Mercado de [Mallplaza](INTERIORES.md) con sus módulos, y 39 de Viva y 52 de Portal del Prado con sus [atrios](VIVA_PORTAL.md). Se añaden 64 llegadas en cinco plantas de [Villa Country](VILLA_INTERIOR.md) y 49 destinos exteriores, 41 del Americano, siete de Miramar y Smart Fit en el parqueadero de Villa Country. En cuatro pisos de [Buenavista II](BUENAVISTA2.md) se añadieron 82 llegadas con 80 nombres distintos. Otros 22 frentes conservan solo la referencia del plano. En total son 336 entradas del directorio, de las que 196 permiten llegar hasta el módulo. La sede 201E está documentada en 2018. El listado de locales no certifica su vigencia, su posición exacta ni el acceso a todas las plantas.
- Faltan comparaciones por fachada en el conjunto del distrito, una solución para patios interiores de multipolígonos, levantamiento topográfico de calzadas y revisión de techos, materiales, aperturas, cerramientos y negocios sin referencias. El encaje de las plantas, una dirección y un letrero son verificaciones distintas.

## Reproducir y revisar

El archivo `colombia-latest.osm.pbf` usado procede de [Geofabrik](https://download.geofabrik.de/south-america/colombia.html). La cabecera tiene fecha 26 de diciembre de 2026 a las 21:21 UTC. Su SHA-256 es `38e97a1fc230b3c46f59c55eae35ef10d04bce4447dfbd86be6e1e0de7e70114`. La carpeta del catálogo de investigación debe ser nueva. El juego contiene los datos necesarios para ejecutar la última orden sin descargar el PBF.

```sh
node source/barranquilla/extraer.mjs /ruta/colombia.osm.pbf > /ruta/recorte.ndjson
python3 source/barranquilla/catalogar.py /ruta/recorte.ndjson /ruta/catalogo-nuevo
node source/barranquilla/compilar.mjs /ruta/recorte.ndjson
node source/barranquilla/prueba_fidelidad.mjs
node source/barranquilla/pruebaSanNicolas.mjs dist
python3 source/barranquilla/prueba_catalogo.py
node source/probar.mjs barranquilla
node source/barranquilla/inventario.mjs /ruta/inventario
```

Los datos de investigación no se incluyen en el ejecutable. Para una fecha nueva hay que repetir los cruces, revisar las sustituciones y regenerar las capas al mismo tiempo. El campo `lugar` del CSV se puede añadir a la URL del juego con `?idioma=es&lugar=` para visitar una huella. En los edificios sin cámara propia se elige la vía cercana a la fachada. Las claves de celda pueden cambiar si la fuente mueve el contorno.

## Criterio de aceptación por elemento

1. Identidad y ubicación documentadas, con fecha.
2. Contorno revisado, incluidos patios, medianeras y partes anexas.
3. Altura y pisos con fuente, o marcados expresamente como desconocidos.
4. Cada fachada visible comparada con referencias suficientes.
5. Entradas, ventanas, marquesinas, cubiertas y rótulos en su posición documentada.
6. Locales vinculados a un frente y piso reales con evidencia independiente de la cercanía.
7. Procedencia y permiso de uso de cada recurso registrados.
8. Colisiones, paso peatonal y accesos probados en el juego.
9. Niveles de detalle sin duplicación con el volumen genérico.
10. Capturas comparativas y diferencias pendientes registradas.

## Límites de la base

El recorte incluye municipios vecinos y no equivale al límite administrativo de Barranquilla. Una vía OSM no equivale necesariamente a un inmueble catastral. Puede representar una parte. Las geometrías que cruzan los bordes pueden perder nodos en el extractor. Un contorno cerrado tampoco prueba que todos sus vértices originales estén presentes. Los datos pueden estar desactualizados. Los negocios ausentes del catálogo no deben considerarse inexistentes. La fidelidad de las fotografías no se deduce de las huellas.

## Cotas, rótulos y acceso a los locales

El [terreno](relieve/RELIEVE.md) usa datos de superficie de unos 30 m y se contrastó con 13 señales distritales del IGAC. En la copia portátil se incluyen [174 gráficos](marcas/MARCAS.md). De los 336 destinos, 238 permiten llegar al frente, 41 se ven desde el atrio, 8 llevan a la entrada del atrio y 49 al exterior. Consulta la [prueba de visibilidad](camaras/CAMARAS_ATRIOS.md) y los [desniveles documentados](calzadas/CALZADA.md). Las fechas no son uniformes.

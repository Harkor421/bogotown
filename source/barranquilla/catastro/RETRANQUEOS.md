# Barranquilla por plantas

Revisión del 27 de diciembre de 2026. Una huella representa la base. En 1.402 casos la superficie de una o varias plantas superiores de la capa municipal 305 se reduce de forma apreciable. Se conserva la base del juego, se corta el alzado en los niveles observados y se añade la cubierta de cada cuerpo. Trece edificios tienen más de un cambio y 42 presentan cuerpos separados. Catorce de los edificios con cambios tienen al menos cinco pisos.

## Fuentes y criterios

La [Gerencia de Gestión Catastral](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer) publica las unidades de construcción en la capa 305 y las construcciones en 310. El proceso guarda las geometrías de los pisos y sus intersecciones. No se usan titulares. Se conservan los identificadores de las [huellas de OSM](https://www.openstreetmap.org/copyright) como claves de enlace.

1. Cruce espacial de las unidades dentro del distrito con los contornos completos de la compilación. Se conserva cada intersección de más de 1,5 m² para el análisis. Las superficies se calculan después de unir piezas del mismo nivel.
2. Para modificar la silueta se exige una primera planta de al menos el 47 % de la huella, una construcción municipal que cubra al menos el 52 %, plantas superiores consecutivas y coincidencia del nivel terminal significativo de 305 y 310. Se comprueba que cada nivel esté apoyado en el anterior y en el área declarada en 310. Los umbrales completos están en [retranqueos.py](retranqueos.py).
3. Una terraza requiere que se pierdan al menos 9 m² y el 15,5 % del piso de comparación, y que la planta nueva mida como máximo el 85,5 % de la anterior. Se recorta al perímetro inferior, se deja un margen de 14 cm para la cuantización y se comprueba la contención final. Se admiten hasta cuatro cuerpos válidos de 8 m² o más por tramo. El motor comparte la geometría de detalle con las colisiones y resume cada cuerpo mediante una caja para la vista distante.
4. En edificios sin fuente de pisos se excluyen las fichas de altura explícita y varios usos especiales. Para cinco o más pisos nuevos se exige también una secuencia con cobertura suficiente y un contraste independiente con [Open Buildings 2.5D Temporal V1](https://sites.research.google/gr/open-buildings/temporal/) de Google Research, época 2023. Se exigen al menos diez muestras válidas, cobertura de la mitad del interior, una dispersión intercuartílica de hasta el 35 % y diferencia de hasta el 25 % respecto de la conversión de 3,12 m por piso. Este filtro de escala no incorpora alturas del ráster al juego. Véase el [ensayo satelital](satelite/ENSAYO_SATELITAL.md).
5. No se altera una altura OSM ni se sustituye un conteo anterior. Cuando las fuentes de pisos discrepan, se descarta el cambio. Los edificios con diseño propio se reservan aparte.

## Qué significan las cifras

Hay 2.421 registros. De ellos, 707 actualizan solo la forma de un edificio con pisos previos, 695 aportan forma y estimación de pisos y 1.019 aportan solamente una estimación. Las 1.714 inferencias nuevas se desglosan en 1.544 de dos a cuatro plantas y 170 de cinco o más. En el control independiente de referencias OSM se igualaron 12 de 19 recuentos bajos y 17 de 58 altos. Con una tolerancia de un piso fueron 15 y 34 respectivamente. La muestra es pequeña, las fechas varían y en las torres persisten discrepancias importantes. No se conocen las alturas individuales de las plantas, los voladizos o los materiales de cada terraza. No se deduce de estos datos la situación de una puerta o de un comercio.

## Reproducción

Desde la raíz, con Python 3, NumPy y Shapely 2.1 o superior, se necesitan las mismas cachés municipales que en [pisos de la capa 305](PISOS_305.md), el límite IGAC del [informe](cobertura.json) y el ensayo de alturas.

```sh
python3 source/barranquilla/catastro/leer_retranqueos.py dist/barranquilla/datos final/distrito.geojson datos unidades primeras alturas
python3 source/barranquilla/catastro/retranqueos.py dist/barranquilla/datos alturas satelite/ensayo.npz perfiles
```

El [diagnóstico](diagnostico_retranqueos.json) contiene las sumas de verificación. El archivo comprimido en gzip `retranqueos.bin` asigna cada vía OSM a una lista que comienza por el número de plantas y una bandera de inferencia nueva. Cada término posterior es el piso de inicio seguido de uno o más contornos exteriores con pares x,z en decímetros. Los datos municipales adaptados conservan la licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

Para visitar un ejemplo, buscar `osm_-9003_697026382` en el mapa o abrir `?idioma=es&lugar=osm_-9003_697026382&vista=aerea`. En el mapa muy ampliado también se puede tocar una huella. El botón de cámara permite volver al nivel de la calle.

# Relieve de Barranquilla

La altitud del terreno está activa al caminar y conducir en todo el recorte. Los acabados de las calles, la inclinación del carro, los peatones, las cimentaciones y las sombras usan las coordenadas de la misma malla. El desnivel se calcula en la dirección del avance. Se estima la contribución de la gravedad a la velocidad. La presión del acelerador, el frenado y el agarre siguen el modelo de conducción del juego.

Para probarlo, añade `?idioma=es&calle=15047_1064&vehiculo=auto&relieve=1` a la URL del juego. La bajada comienza en la calzada opuesta, `?idioma=es&calle=41840_275&vehiculo=auto&relieve=1`, a unos 27 m del eje de la subida. Al pedir `&sentido=inverso` en auto en un tramo unidireccional se busca una calzada paralela con el mismo nombre y clase a menos de 45 m. Si no aparece se conserva el sentido registrado. En el eje de la Transversal 44 en Miramar la simulación parte de unos 85 m de altitud. El cambio de cota tras recorrer 115 m por ese eje hacia la subida es de unos 21 m. En el indicador, la pendiente se estima en un tramo de 18 m centrado en el jugador y orientado según la dirección de la vista a pie o del vehículo. Los valores se redondean.

En el mapa, **Subida de Miramar** y **Bajada de Miramar** permiten conducir en la calzada correspondiente de la Transversal 44. **Lomas de Miramar** ofrece la carrera 43A, la calle 99B, la carrera 44B y la avenida carrera 46. **Recorrer** abre el modo peatonal. La altitud de un punto seleccionado corresponde al suelo del modelo en la marca del mapa. La de conducción usa la posición del auto en el carril.

La prueba de 1,8 segundos con aceleración sostenida desde reposo, en línea recta y sin tráfico, dio 58,1 km/h al subir y 76,8 km/h al bajar. Es una comparación del comportamiento del vehículo virtual. En el juego con tráfico también se recorrieron los seis inicios y se comprobó el cambio de cota de al menos 3 m en cada uno.

## Fuente y precisión

Se usan los archivos [N10 W075](https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N10_00_W075_00_DEM/Copernicus_DSM_COG_10_N10_00_W075_00_DEM.tif) y [N11 W075](https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N11_00_W075_00_DEM/Copernicus_DSM_COG_10_N11_00_W075_00_DEM.tif) del [modelo de superficie Copernicus GLO-30](https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM). La separación es un segundo de arco, unos 30 m. La superficie registra también construcciones y vegetación. Cada píxel se interpreta como punto. Se respetan los orígenes a 11° y 12° N sin duplicar el borde. La escena usa 109.288 m por grado de longitud y 110.615 m por grado de latitud con origen en 11° N, 74,8° O.

Se aplican mediana de 3 × 3, apertura morfológica de 4 × 4 y filtro gaussiano para moderar picos aislados. Se interpolan las alturas en una malla de control de 32 m. Se reservan plataformas en recintos e hitos y en áreas de agua donde existen geometrías horizontales. La superficie detallada triangula muestras interpoladas cada 8 m. En tramos de vía se reduce la caída lateral según el eje, el ancho y las vías próximas. En los 25.810 puntos de muestreo donde la inclinación transversal previa excedía el 6 %, la media absoluta pasó del 9,18 % al 4,15 %. La inclinación transversal efectiva sigue siendo aproximada. La [geometría de los daños históricos](../calzadas/CALZADA.md) se suma en otra escala.

El [contraste con el IGAC](CONTROL_IGAC.md) registra una diferencia absoluta mediana de 1,479 m en 13 señales del distrito y una máxima de 6,339 m. En la señal 08001008 a 728 m del centro comercial Miramar la superficie simulada queda 0,804 m por encima tras el [ajuste local de Circunvalar](CIRCUNVALAR.md). Esta señal participó en el ajuste. El filtrado, los terraplenes, las obras posteriores y el espaciado de la fuente afectan especialmente a las lomas. Quedan pendientes mediciones de calzada de mayor resolución y de los umbrales. Véase la [comprobación de las cimentaciones](FACHADAS_RELIEVE.md). En `edificios.csv`, la altura de cada modelo se mide desde su base. Las últimas cuatro columnas indican la cota interpolada al centro, el mínimo y el máximo en los vértices y el desplazamiento vertical local de la base. Las tres cotas son muestras del terreno virtual, sin incluir baches. Tampoco certifican la altitud del umbral o de una cubierta.

## Comprobación sobre la loma

El [contraste con el levantamiento de dron y señales GNSS](miramar/COTAS_MIRAMAR.md) se refiere a un intervalo central de cada calzada, con extremos en cruces de curva. La salida de la galería empieza en otro punto. En los primeros 120 m desde la salida, la cota del eje de la subida pasa de 84,83 m a 106,23 m y la de bajada de 87,39 m a 71,64 m. La gráfica interactiva del recorrido usa `perfiles.json` y la plantilla `visor.html`. Cada una de las seis series incluye 121 posiciones, además de su dirección de marcha, cota y pendiente simuladas. Los decimales indican repetibilidad del cálculo, no precisión de la fuente.

## Piscinas y transición de los muros

[El control por polígono](piscinas.json) registra las 383 piscinas de la capa de suelo. Sobre el mismo relieve se divide cada celda de 8 m afectada en subceldas de 2 m. El dibujo y la física usan los mismos triángulos. Se protegen los seis triángulos de soporte de un vértice si alguno toca la franja de una calzada o vía de servicio, clases 1–4. Se agrupan los vasos que comparten nodos. Si un nodo imprescindible toca la calzada o el intervalo vertical inicial supera 4,8 m, se conserva el relieve previo. Por eso 43 vasos quedan sin nivelación propia. El resto, 340, reciben un plano a la mitad entre los extremos del grupo. Se suaviza el contacto con el suelo en una franja de 6 m mediante 16 iteraciones con pesos y bordes fijos.

Antes de la corrección, los vértices del vaso de Brisas del Mar tenían 1,84 m de desnivel y los de Barcelona 2,04 m. Los planos finales quedan a 87,37 y 99,51 m respectivamente. Son niveles de representación. La capa OSM de Brisas solo describe un vaso. Las fotos de referencia muestran también un vaso menor. Los muros adyacentes usan el paso fino para los cruces de arista. Se mantienen las 137.824 altitudes en el CSV, redondeadas a décimas. En cuatro estaciones sin nombre el porcentaje estimado en 18 m cambió en 0,1 puntos al repetir el muestreo. Ninguna pertenece a Miramar.

## Comprobaciones adicionales

En [Firenze](../miramar/FIRENZE.md) se ajustaron dos plataformas interiores según la planta del conjunto. El área de agua es una aproximación de diseño independiente del recuento de 340 piscinas. El [ensayo de la calle 98](calle98/CALLE98.md) se conserva fuera del terreno activo. Para los huecos junto a terrazas, la malla de la calzada mantiene las diagonales y subdivisiones del terreno.

## Reproducción

Desde la raíz del proyecto, con los dos GeoTIFF originales, Python con NumPy, SciPy, tifffile e imagecodecs, y Node 24, ejecutar en orden.

```sh
python3 source/barranquilla/relieve/preparar.py /ruta/a/tiff
node source/barranquilla/relieve/vias.mjs
python3 source/barranquilla/relieve/vasos.py /tmp/vasos.json
node source/barranquilla/relieve/terrazas.mjs /tmp/vasos.json
node source/barranquilla/relieve/circunvalar.mjs --aplicar
node source/barranquilla/relieve/firenze.mjs --aplicar
node source/barranquilla/relieve/fondo.mjs --aplicar
node source/barranquilla/relieve/prueba_curvas.mjs
node source/barranquilla/relieve/perfiles.mjs
node source/barranquilla/relieve/control_igac.mjs
node source/barranquilla/relieve/medir.mjs inventario/calles.csv inventario/elevaciones.csv
node source/barranquilla/relieve/prueba.mjs
```

La tabla elevaciones.csv tiene 137.824 filas. El signo se refiere al sentido del segmento de OpenStreetMap. Sus enlaces abren la calle a pie. Añade `&vehiculo=auto` para conducir. Cartografía © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL 1.0.

Relieve produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.

## Mapa de relieve

En el mapa se activa **Relieve**. Para abrirlo directamente en la subida de Miramar se usa `?idioma=es&calle=15047_1064&vehiculo=auto&relieve=1&mapa=relieve`. La misma opción admite otro código de la tabla elevaciones.csv. Las curvas se separan 5, 10, 20 o 40 metros según la escala. La cuadrícula de dibujo se simplifica al alejar la vista. Cada celda se divide por la misma diagonal que la superficie del motor. Con la malla más detallada del mapa, las curvas conservan las subceldas de 2 m de las terrazas.

Tocar una calle en este modo selecciona el eje más cercano. El punto muestra la cota estimada y la magnitud de la pendiente en 18 m. La flecha blanca señala el sentido de ascenso y se omite al redondear al 0 %. El sentido registrado de circulación se conserva al elegir Viajar. La pendiente bajo el nombre del barrio en el juego sí tiene signo y sigue al vehículo o al peatón. Las calzadas cercanas pueden diferir. Para seleccionar fachadas de nuevo, desactivar Relieve.

Las cajas del horizonte conservan la cota de referencia del cuerpo de origen en volúmenes escalonados, incluso si el centro de una de las alas está en otra parte de una pendiente. Se comprueba en [el banco](../BANCO_REPUBLICA.md). Las cotas de la malla siguen siendo estimaciones.

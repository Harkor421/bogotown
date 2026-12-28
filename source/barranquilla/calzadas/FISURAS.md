# Juntas de losas y grieta de andén

Las marcas representan observaciones históricas de la secuencia de kaartcam del 5 de febrero de 2018. Se revisaron las 76 fotos disponibles entre las páginas 189329101 y 189329999 de Commons, las 15 anteriores de la serie 189329000 y otras fotos de vías. La mayor parte de las imágenes apuntan a los edificios desde un costado del vehículo. Ninguna prueba una cavidad con profundidad verificable sobre la calzada. El módulo dibuja tres detalles visuales. No hay cambios en colisiones.

Las coordenadas se refieren al juego, en metros. La longitud y el ancho de los trazos se interpretaron para la lectura visual. La situación se ajustó a las vías y aceras del juego utilizando las esquinas visibles y la progresión de los fotogramas. Se desconoce la exactitud del GPS de cámara a esta escala. Las posiciones no son mediciones topográficas y no describen necesariamente el estado actual.

## Cómo comprobar los puntos

Abrir el juego con el parámetro indicado y bajar la mirada. Los cuatro valores de cámara son x, z, ángulo de vista en radianes y elevación del juego en primera persona. La clave eje de evidencia.json mide el ángulo de la vía desde +x hacia +z, en radianes. En fisuras.js los dos primeros números de cada vértice son metros a lo largo y a la derecha de ese eje. El último representa el grosor visual en centímetros.

### Avenida Murillo con carrera 52, calzada occidental

Encuentro de losas en [1813.99, 950.99]. Alta para las juntas en el cruce, media para el trazado. Se omitió una mancha oscura cerca del separador.

Prueba con `?idioma=es&calle=31164_465` y cámara `[1815.67, 945.47, -2.8462, 0.327]`. [Foto 189329007](https://commons.wikimedia.org/wiki/File:Mapillary_(1482702045402553,_2vQE1ErrjWBSrl9fg-QHqw)_(kaartcam)_2018-02-05_12H27M40S000.jpg) · [Foto 189329009](https://commons.wikimedia.org/wiki/File:Mapillary_(482808249624268,_2vQE1ErrjWBSrl9fg-QHqw)_(kaartcam)_2018-02-05_12H27M41S000.jpg) · [Foto 189329013](https://commons.wikimedia.org/wiki/File:Mapillary_(4285587601504220,_2vQE1ErrjWBSrl9fg-QHqw)_(kaartcam)_2018-02-05_12H27M51S000.jpg)

### Carrera 50B al occidente de calle 43

Juntas y bordes irregulares del paño en [1898.83, 1116.3]. Alta para la esquina, media para el encuentro de losas. La 155 muestra un fragmento y la 157 muestra el cruce. Se omitieron las manchas posiblemente húmedas.

Prueba con `?idioma=es&calle=80793_467` y cámara `[1895.02, 1115.87, 1.6844, 0.467]`. [Foto 189329155](https://commons.wikimedia.org/wiki/File:Mapillary_(315861260066516,_2vQE1ErrjWBSrl9fg-QHqw)_(kaartcam)_2018-02-05_12H28M37S000.jpg) · [Foto 189329157](https://commons.wikimedia.org/wiki/File:Mapillary_(488408039044788,_2vQE1ErrjWBSrl9fg-QHqw)_(kaartcam)_2018-02-05_12H28M39S000.jpg)

### Calle 42, andén occidental junto al árbol

Grieta transversal en andén en [1915.99, 1437.8]. Alta para la grieta junto al tronco. Media para la posición longitudinal, interpolada en la acera renderizada. Girar a la derecha 64° para verla.

Prueba con `?idioma=es&calle=61392_2356` y cámara `[1920.95, 1436.4, -1.847, 0.36]`. [Foto 189329396](https://commons.wikimedia.org/wiki/File:Mapillary_(370058167777487,_2vQE1ErrjWBSrl9fg-QHqw)_(kaartcam)_2018-02-05_12H31M09S000.jpg) · [Foto 189329402](https://commons.wikimedia.org/wiki/File:Mapillary_(940662756684353,_2vQE1ErrjWBSrl9fg-QHqw)_(kaartcam)_2018-02-05_12H31M10S000.jpg) · [Foto 189329406](https://commons.wikimedia.org/wiki/File:Mapillary_(496614154868872,_2vQE1ErrjWBSrl9fg-QHqw)_(kaartcam)_2018-02-05_12H31M11S000.jpg)

## Fuentes y control

Imágenes de kaartcam en Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Los trazos son interpretaciones esquemáticas nuevas. Las fotos y los enlaces de atribución individuales se enumeran en evidencia.json. Geometría vial de © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright).

Se verificaron las normales y la pertenencia de los 111 cuadriláteros a las celdas correspondientes. Ambas marcas de calzada están dentro del ancho del tramo y la línea del andén queda en una única loseta de la geometría de mobiliario.js. Para repetir, ejecutar node acera.mjs "$DATA" > control.txt, node verificar.mjs y python3 verificar.py, con ROOT como ruta a la copia temporal, INV como ruta al inventario, DATA como ruta de datos del juego y Shapely disponible.

Se descartaron las tapas circulares de las fotos 189329084, 189329085, 189329255, 189329421, 189329426 y 189329576. Se excluyeron la zona descascarillada de 186258912 y las fisuras de 188459253 porque solo se conoce el cruce y falta una segunda vista.

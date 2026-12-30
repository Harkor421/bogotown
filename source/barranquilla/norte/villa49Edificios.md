# Calle 107 #49E-45 · Edificio Elisa

El módulo `dist/barranquilla/villa49Edificios.js` añade el destino `villa-elisa`. Cubre dos plantas. La fotografía exterior se limita a una terraza de la torre 2. La fachada de acceso, su rótulo y la otra torre son estimaciones.

## Emplazamiento y numeración

- El [registro de Edificio Elisa](https://edirectorio.net/empresa/edificio-elisa) indica calle 107 #49E-45 en Barranquilla. [Aptología](https://aptologia.com/conjunto/barranquilla/elisa) da #49E-29 y califica de aproximado el punto de su mapa. Para el juego se usa #49E-45 por la coincidencia del registro con la posición de las dos plantas.
- La [ficha del inmueble de 105 m²](https://co.inmuebles.eu.org/propiedad/1574422-apartamento-en-venta-villa-santos-barranquilla) nombra Elisa. Su enlace «Cómo llegar» apunta a [11,0128422 / −74,8376083](https://www.openstreetmap.org/?mlat=11.0128422&mlon=-74.8376083#map=19/11.0128422/-74.8376083), es decir, −4110,14 / −1420,54 m con la proyección de `callejero.js`. El punto cae en [707107784](https://www.openstreetmap.org/way/707107784).
- En sentido de la carrera 49E hacia la 50, los centros de esta planta y de la contigua [707107783](https://www.openstreetmap.org/way/707107783) proyectan a 38,9 y 53,5 m del cruce por la 107. La separación entre ellas es de unos 2,2 m. El paso central queda a unos 46 m del cruce. La planta adyacente 707107785 es más larga y queda más cerca de la esquina. Se conserva la del mapa. Cartografía © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright).
- La [galería del apartamento de la torre 2](https://colombia.mercad.net/aviso/edificio-elisa-apartamento-en-venta-en-villa-santos-barranquilla) acredita un cuarto piso con escaleras y parqueadero cubierto. La coincidencia entre las dos ofertas de 105 m² y la vista de la manzana hace probable que esta torre sea 707107784. Falta una placa exterior que confirme el orden de los bloques.

| Registro | Centro local en metros | Correspondencia de trabajo |
| --- | --- | --- |
| `osm_-17006_707107784` | −4108,3 / −1415,8 | Torre 2 probable. Cuarto piso con terraza. El juego reproduce las piezas que se ven desde ella. |
| `osm_-17006_707107783` | −4102,1 / −1429,0 | Segundo volumen contiguo. Altura y acabados por continuidad del conjunto. Sin vista propia confirmada. |

## Referencias visuales

La [foto 6 de la galería](https://colombia.mercad.net/aviso/edificio-elisa-apartamento-en-venta-en-villa-santos-barranquilla) muestra baldosas rojas con juntas claras, el zócalo de terracota sobre el peto claro, la pieza en U contra el cerramiento, el grifo, un mostrador de ladrillo y varias macetas delante del volumen blanco. [Enlace de imagen de la ficha](https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzL2dyMjAyNjExMDkwMTA0Nzk1NzY5MTA1NTc0NTEucG5nIiwiZWRpdHMiOnsicmVzaXplIjp7IndpZHRoIjoxMjAwLCJ3aXRob3V0RW5sYXJnZW1lbnQiOnRydWV9LCJ0b0Zvcm1hdCI6IndlYnAifX0%3D). El servidor puede rechazar la consulta directa. El tono del piso se varía entre las baldosas en la geometría del juego.

Las [fotos interiores de Habi](https://habi.co/venta-apartamentos/38855654031/edificio-elisa---apartamento-venta-villa-santos-barranquilla) permiten distinguir la [ventana de hojas anchas](https://d3hzflklh28tts.cloudfront.net/venta-df99bd8b58-2-765.png?d=400x400). Ese tipo de hueco orienta el diseño de las plantas inferiores. La distribución, la altura de 3,045 m entre niveles, la ubicación de los garajes y la geometría de la entrada son aproximadas. No se asigna una piscina sin una referencia de posición. No se incluye material gráfico de terceros en los archivos del juego.

## Cruce de la vista de terraza

En la toma de 979 × 734 píxeles se distinguen una torre de color arena a la izquierda, la curva alta de la fachada de Santa Teresita cerca del centro derecho y La Ría al fondo. Se ensayó una proyección horizontal desde −4106,0 / −1419,46 en la plataforma. Se usó el centro de imagen 490, focal de 682 píxeles y giro de 1,030 radianes desde el este hacia el sur. Los valores ajustan la perspectiva de la foto, sin datos de cámara originales.

| Referencia cartográfica | Horizontal observada, px | Proyección, px |
| --- | --- | --- |
| Esquina extrema izquierda de Alpha | 139 | 146 |
| Esquina derecha de Alpha | 452 | 452 |
| Remate curvo de Santa Teresita | 645 | 672 |
| Extremo de La Ría | 748 | 712 |

La diferencia en los dos últimos puntos deja incertidumbre en el ángulo de la cámara. La vista respalda la identificación del [fondo de Alpha](villaAlpha.md). No permite resolver por sí sola el número de cada torre de Elisa.

## Verificación de geometría

Con el terreno y las mallas de Three.js, los dos anclajes ocupan únicamente las plantas previstas. El rayo desde la calle 107 llega primero a 707107784 y el rótulo es visible. Se contaron 162 instancias a media distancia y 438 de cerca. Las 3.942 muestras de sus cajas no alcanzan plantas vecinas y quedan al menos a 2,14 m del borde de la vía. En una prueba conjunta de Elisa, Alpha y Santa Teresita, desde la terraza se alcanzaron con rayos el paño posterior de Alpha y la curva del remate de la parroquia. La prueba aislada no incluye el arbolado ni valida los materiales en el navegador.

## Otros candidatos pendientes

- **Equus, calle 103.** La [ficha de venta](https://www.metrocuadrado.com/inmueble/venta-apartamento-barranquilla-3-habitaciones-2-banos-1-garajes/24543-M7207551) acredita un noveno piso. El [mapa de Waze](https://www.waze.com/row-tiles/live/base/17/38289/61501/tile.png?highres=true) coloca el nombre en el tramo de la planta 751936438. La [referencia a la constructora](https://es.scribd.com/document/963596277/Isaac-Arquitecto-Director-de-Obra) aporta una pista para localizar el archivo de la obra. Sigue faltando un alzado verificable.
- **Silver Tower.** La [Resolución 0184 de 2011](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/08/res-0184-2011.pdf#page=2) acredita calle 104 #49E-09. La planta 751936437 queda próxima al cruce. Se requiere una foto que vincule su acceso con esa placa.
- **Rossini.** Las [especificaciones de la obra](https://es.scribd.com/doc/92711447/ESPECIFICACIONES-TECNICAS-EDIFICIO-ROSSINI) precisan calle 101C #49E-74 y el lote 10 de la manzana C. El documento describe desagües y no resuelve el alzado ni la discrepancia de la numeración que se detalla en [villaAlpha](villaAlpha.md).

## Comparar con la foto 6

[Vista desde el cuarto piso](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-elisa&vista=terraza). Se aproxima el punto de la toma a 1,56 m sobre el patio. El campo de visión depende de la pantalla. Al pulsar la cámara o caminar más de dos metros se vuelve al acceso.

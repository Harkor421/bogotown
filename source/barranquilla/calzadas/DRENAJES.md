# Barrio Abajo · rejilla de calle 47 y dos bandas de botones

Se revisaron las 62 fotografías disponibles con identificadores de Commons entre 189328601 y 189329100, del trayecto de kaartcam del 5 de febrero de 2018. Se ampliaron diez originales a 1920 × 1080 para distinguir herrajes, juntas y bordes. La cámara lateral muestra sobre todo fachadas y andenes. No hay evidencia suficiente para medir una cavidad de bache en la calzada. Quedan sin observar tramos de ambos carriles. Las tres piezas reconstruidas representan el estado visible en 2018. No se verificó su permanencia actual.

## Elementos incorporados en drenajes.js

Coordenadas del juego en metros. Orientación del eje largo en radianes hacia +z desde +x. La ubicación de las fotos es la de la cámara. Para ubicar cada objeto se usó la secuencia, la esquina reconocible, la dirección de la toma y los ejes de calzada de 6 m del juego. La incertidumbre de unos 2 a 3 m en el sentido de la vía es orientativa. El lateral se ajustó a la calzada o al carril visible. Las dimensiones se estimaron por proporción y perspectiva, sin levantamiento topográfico.

|Objeto y evidencia|Centro x, z|Ángulo|Medidas en el modelo|Fotos de Commons|
|---|---|---:|---|---|
|Rejilla transversal en la entrada de calle 47 desde avenida 11 de Noviembre. El cerramiento y el poste permiten seguir la misma reja hasta el primer plano.|1691.404, 657.514|0.19281|5.96 × 0.646 m. Barrotes de hierro oxidado sobre ranuras oscuras, a ras para las ruedas.|189328661, 189328665, 189328682|
|Botones en calle 47 junto al mural de las Marimondas, frente al número 52-23. Cuatro filas con línea de pare gastada hacia la intersección.|1623.475, 930.919|0.26485|2.732 × 1.092 m, 44 botones aproximados.|189328907, 189328903|
|Botones en calle 46 antes de carrera 52. Se reconocen la flecha, la línea de centro, el andén alto frente al taller y la línea de pare.|1759.797, 946.443|0.30925|2.732 × 1.092 m, 41 botones aproximados. La fila próxima a la línea de pare parece incompleta en 189328969.|189328966, 189328969, 189328974|

Alta confianza en la presencia de los tres elementos y su lado de la calle. Confianza media en posición, ancho y conteo de filas. Confianza baja en la cantidad exacta de botones, su perfil y los colores originales. Los botones tienen diámetro 0.132 m, altura 0.032 m y pasos transversal y longitudinal de 0.26 y 0.32 m. Son decisiones de modelado. No se dispone de cotas verticales de campo.

Los tramos de [calle 47](https://www.openstreetmap.org/way/561665026) y [calle 46](https://www.openstreetmap.org/way/100338396) corresponden a los ejes del juego 48666, 48663 y 12132. Para la rejilla se midieron 5.72 m desde el extremo norte de 48666 hacia el sur. En los otros tramos se midieron respectivamente 8.80 y 7.25 m desde carrera 52 hacia el norte y se desplazó el centro 1.48 m al oeste perpendicularmente a cada eje. Cartografía de © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL.

## Descartes

|Series|Observación y decisión|
|---|---|
|189329009, 189329013, 189329017|Posible desportillado de junta junto al separador de [avenida Murillo](https://www.openstreetmap.org/way/998766142) y carrera 52, cerca de x 1817.10, z 950.75. Puede estimarse una marca de 0.35 × 0.10 m en dirección 1.906 rad. Confianza media en el daño de borde. No puede inferirse profundidad. El parche ancho cercano no muestra desnivel.|
|189328908, 189328920|Agua y barro alrededor del cruce de calle 47 con carrera 52. No se distingue el perímetro de un hueco ni se confirma que sea un solo charco.|
|189328969, 189329084, 189329085|Tapas circulares. La segunda, en relleno poligonal, está cerca de x 1932.41, z 941.27 en calle 43.|
|189328697, 189328706, 189328737, 189328740, 189328846, 189328854, 189328855, 189329050, 189329056|Escombros, tierra o deterioro localizado en el andén y el sardinel.|
|189328817, 189328827, 189328934, 189329078|Sombras, juntas, rampas y bases de poste.|

No se aplicó ninguna deformación al pavimento en estos puntos.

## Pruebas de integración

En mobiliario.js llamar a `drenajes(m,i,j)` después de `entradas(m,lista,red)`. La rejilla se emite una vez en la celda (6,2) y los grupos de botones en (6,3). La malla añade en total 2686 triángulos sin materiales ni lotes separados. `alturaDrenaje(x,z)` devuelve la altura de un punto de la huella de la rueda en metros. En espacios entre botones y fuera de las bandas devuelve cero. Para un neumático ancho se pueden sondear también ±0.08 m transversalmente. Conviene interpolar el barrido de las ruedas cuando el avance por fotograma exceda el diámetro de un botón.

Se comprobaron la orientación, las 85 cimas y la altura en el centroide de los 2040 triángulos de botones. Las cámaras de inspección usan el orden x, z, a, elevación de primera persona, con ojos a 1.60 m. Para la prueba de rodadura se indican x, z, a a doce metros del centro.

|Pieza|Cámara peatonal|Salida en vehículo|
|---|---|---|
|Rejilla|1690.637, 661.440, 0.19281, 0.45|1689.104, 669.292, 0.19281|
|Botones de calle 47|1624.522, 927.059, −2.87674, 0.45|1626.616, 919.338, −2.87674|
|Botones de calle 46|1761.014, 942.633, −2.83234, 0.45|1763.449, 935.013, −2.83234|

## Fotografías

kaartcam, Mapillary en Wikimedia Commons, 5 de febrero de 2018. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). El módulo usa geometría propia, sin reproducir píxeles ni texturas de las fotografías. Enlaces de las tomas citadas, agrupados por tramo.

- [189328661](https://commons.wikimedia.org/wiki/File:Mapillary_%28159620219499494,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H26M23S000.jpg) · [189328665](https://commons.wikimedia.org/wiki/File:Mapillary_%28338452040946519,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H26M25S000.jpg) · [189328682](https://commons.wikimedia.org/wiki/File:Mapillary_%28296408335297104,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H26M26S000.jpg) · [189328697](https://commons.wikimedia.org/wiki/File:Mapillary_%28207060017719831,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H26M29S000.jpg) · [189328706](https://commons.wikimedia.org/wiki/File:Mapillary_%28310792727320568,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H26M31S000.jpg)
- [189328737](https://commons.wikimedia.org/wiki/File:Mapillary_%28748825295785090,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H26M37S000.jpg) · [189328740](https://commons.wikimedia.org/wiki/File:Mapillary_%28947318482700239,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H26M38S000.jpg) · [189328817](https://commons.wikimedia.org/wiki/File:Mapillary_%28311481027179848,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H26M54S000.jpg) · [189328827](https://commons.wikimedia.org/wiki/File:Mapillary_%282122945781180666,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H26M56S000.jpg) · [189328846](https://commons.wikimedia.org/wiki/File:Mapillary_%28316945636723535,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H27M01S000.jpg)
- [189328854](https://commons.wikimedia.org/wiki/File:Mapillary_%28292835439156502,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H27M03S000.jpg) · [189328855](https://commons.wikimedia.org/wiki/File:Mapillary_%28132412885597412,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H27M04S000.jpg) · [189328903](https://commons.wikimedia.org/wiki/File:Mapillary_%28154557419956153,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H27M13S000.jpg) · [189328907](https://commons.wikimedia.org/wiki/File:Mapillary_%284114513091903734,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H27M12S000.jpg) · [189328908](https://commons.wikimedia.org/wiki/File:Mapillary_%28864721124112535,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H27M14S000.jpg)
- [189328920](https://commons.wikimedia.org/wiki/File:Mapillary_%281001467863784105,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H27M17S000.jpg) · [189328934](https://commons.wikimedia.org/wiki/File:Mapillary_%28501406744239496,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H27M21S000.jpg) · [189328966](https://commons.wikimedia.org/wiki/File:Mapillary_%281773164219530067,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H27M30S000.jpg) · [189328969](https://commons.wikimedia.org/wiki/File:Mapillary_%28214261227175140,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H27M31S000.jpg) · [189328974](https://commons.wikimedia.org/wiki/File:Mapillary_%281228319037602234,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H27M32S000.jpg)
- [189329009](https://commons.wikimedia.org/wiki/File:Mapillary_%28482808249624268,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H27M41S000.jpg) · [189329013](https://commons.wikimedia.org/wiki/File:Mapillary_%284285587601504220,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H27M51S000.jpg) · [189329017](https://commons.wikimedia.org/wiki/File:Mapillary_%281985862248230495,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H27M53S000.jpg) · [189329050](https://commons.wikimedia.org/wiki/File:Mapillary_%28787946438759708,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H28M03S000.jpg) · [189329056](https://commons.wikimedia.org/wiki/File:Mapillary_%28928125398011050,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H28M04S000.jpg)
- [189329078](https://commons.wikimedia.org/wiki/File:Mapillary_%28179934280571405,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H28M10S000.jpg) · [189329084](https://commons.wikimedia.org/wiki/File:Mapillary_%28511304826841497,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H28M11S000.jpg) · [189329085](https://commons.wikimedia.org/wiki/File:Mapillary_%28200593451891529,_2vQE1ErrjWBSrl9fg-QHqw%29_%28kaartcam%29_2018-02-05_12H28M12S000.jpg)

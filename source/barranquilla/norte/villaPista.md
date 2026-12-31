# Patinódromo Alex Cujavante y vecinos de la calle 99

La [ficha de la Alcaldía](https://barranquilla.gov.co/secretaria-distrital-de-recreacion-y-deportes-de-barranquilla/escenarios/patinodromo-alex-cujavante) sitúa el escenario en la calle 98B #50-39 de Villa Santos e indica un aforo de 1.040 personas. La [presentación de la obra](https://barranquilla.gov.co/mi-barranquilla/alcalde-char-presento-el-nuevo-patinodromo-a-alex-cujavante) describe la pista de 200 m por 6 m, la iluminación y la cubierta de membrana con estructura metálica.

## Cómo se ubicaron los cuatro destinos

La [fotografía cenital de 2018](https://barranquilla.gov.co/wp-content/uploads/2018/11/1dji_0032.jpg) permite alinear las dos rectas, el fondo de las terrazas, las medianeras y la curva cercana a la carrera 50. La [toma de la Alcaldía de 2022](https://barranquilla.gov.co/wp-content/uploads/2022/07/alex-cujavante.jpeg) muestra el frente de la tribuna y los edificios del otro lado de la pista. También se consultaron el [registro del mantenimiento](https://barranquilla.gov.co/deportes/mantenimiento-del-patinodromo-alex-cujavante) y una [vista desde las gradas publicada por El Heraldo](https://cloudfront-us-east-1.images.arcpublishing.com/elheraldoco/D2ZGCNC6ZVDO7AZPCSRVBPKRMI.jpg). Estas imágenes se usaron como referencia visual. El juego genera las formas y la pintura en el navegador.

| Destino | Huella en el inventario | Elementos visibles y límites |
| --- | --- | --- |
| `villa-cujavante` | Espacio público | Óvalo azul, centro rojo, demarcación clara, barandas, reflectores y tribuna con estructura metálica. Se estimaron alturas y distribución de los asientos. |
| `villa-pista-patio` | `osm_-14005_751602074` | Tras la recta, piscina, hastial de dos aguas, ventanal y muro de contención. La planta original cubría la terraza. Se conservó la parcela y se recortó la casa para liberar el patio. |
| `villa-pista-blanca` | `osm_-14005_751602075` | Al lado del patio, el volumen escalonado se distingue por las ventanas horizontales oscuras, la cubierta y el cerramiento sobre el muro gris. |
| `villa-pista-ocre` | `osm_-14005_751602076` | Junto a la curva se ven pilastras ocres, balcones y paños crema. La toma cenital corta este edificio. La correspondencia procede también de la secuencia de los predios y del costado visto desde la tribuna. Los cinco niveles del modelo son una estimación. |

Se registran tres vistas de **detalle** de la cara posterior. Las fotografías no confirman los accesos de la calle 99, los nombres de los predios, las alturas exactas, los interiores ni el estado actual de la pintura. Los puntos de visita miran desde el espacio deportivo. No se atribuye placa ni nombre de conjunto a esas huellas.

## Construcción y comprobación

El eje local se centra en `(-3471.986, -1174.126)` y gira −2,406 radianes. Se ajustó unos 1,6 m en el sentido de la recta para respetar el sendero exterior. La pista de Bosques del Norte está en otro parque. Los dos tramos de 60 m y dos semicírculos de radio 40/π m dan 200 m en el borde interior. Esta división es aproximada. No se reprodujo el peralte deportivo. La iluminación de la pista representa los proyectores sin agregar focos de luz dinámica.

La tribuna tiene cuatro bloques con diez filas de veintiséis puestos. A distancia se unen los asientos de una misma fila. La cubierta es una superficie curva de dos caras, con vigas y apoyos. La demarcación y el emblema central se han simplificado. Hay pasos en ambas cabeceras para el recorrido peatonal.

La prueba `node source/barranquilla/norte/prueba_pistaVilla.mjs` verifica los dos niveles de detalle, la cara superior de la pista, las aberturas y la separación de casa y piscina. Muestrea 10.240 posiciones en la rasante, incluidas las curvas y el borde exterior. Recorre los ejes cercanos cada medio metro y compara la elevación con la de un metro más adelante. En los datos del juego, el máximo resultó de 8,88 % en senderos y 9,74 % en calzadas. Al comparar la malla original y la ajustada, los cambios de cota sobre los ejes se limitaron a senderos y fueron inferiores a 5 cm.

En el bloque de cinco niveles, la silueta lejana conserva el volumen crema hasta la cornisa de 15,10 m. La caseta ocre de la azotea, más pequeña, sube hasta los 17,20 m en el modelo cercano.

## Eje de la recta desde el extremo de la 49D

La [fotografía de El Heraldo del 22 de abril de 2018](https://www.elheraldo.co/deportes/2018/04/22/el-ovalo-del-nuevo-patinodromo-comienza-a-vestirse-de-gala-485316/) ([dr5.jpeg](https://www.elheraldo.co/resizer/v2/B3UJMT4HCNAQRP7BL4OID5CSMA.jpg?auth=a1fd1c247b5b99991e6d2b631feee26b9dbab57853080430fef044e3f8c6f1b8&height=675&quality=70&smart=true&width=1200)) mira hacia la carrera 50. A la izquierda se construía la tribuna y a la derecha ya existían las casas. La [vista del eje](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-cujavante&vista=eje) conserva la pista terminada, los reflectores y la cubierta posterior a esa foto.

Para reproducir la perspectiva se tomaron como controles el arco de cada extremo de la obra, los costados de la recta, la cumbrera gris y el extremo de Park 100. El ajuste en el sistema de `pistaVillaTerreno` da aproximadamente `u=61,03`, `v=0,99` y altura de 21,84 m sobre la pista. Para una imagen de 1000 por 563 píxeles se estima una focal de 625 píxeles y una inclinación de 26,56°. Las referencias son visuales, con diferencias de altura aparente de hasta varias decenas de píxeles por el terreno, las dimensiones inferidas y el estado de las obras.

| Referencia en la fotografía | Columna aproximada | Columna proyectada |
| --- | ---: | ---: |
| Borde derecho de Park 100 | 175 | 175 |
| Quiebre del muro del patio junto a la casa gris | 703 | 704 |
| Comienzo del alero de la casa gris | 869 | 868 |
| Par de ventanas oscuras en la casa blanca | 728–751 | 727–751 |

* En la [casa blanca](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-pista-blanca&vista=costado), la pareja de vanos horizontales del costado se reconoce también en la imagen de la Alcaldía de 2022. Se ajustó el entrante junto al lindero del patio y se añadieron el vierteaguas y el hueco bajo. Las conducciones y el espesor de las molduras son interpretaciones.
* En la [terraza de la piscina](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-pista-patio&vista=terraza) se distinguen las palmas juntas junto a la recta. La vista de junio y la cenital de noviembre de 2018 precisan la posición del techo claro entre el agua y la baranda. La foto de 2022 confirma las palmas y el tono del muro. El hastial se resuelve con dos planos continuos. Las medidas de los soportes y la vegetación son aproximadas.
* Las pilastras del [bloque ocre](https://www.openstreetmap.org/way/751602076) asoman en segundo término. No se dedujo otro número de pisos de esta vista. Para los otros lados véanse [la casa de cubierta gris y Park 100](villaGradas.md) y [Petrópolis](patiosRio.md).

Se conservaron las alturas del juego y las colisiones. En una comprobación aislada con la malla del terreno y los dos niveles de detalle se revisaron las instancias de los tres módulos y los rayos centrales de las seis cámaras nuevas. Estos rayos llegan a la pista, las cuatro viviendas o bloques correspondientes y la cubierta de Petrópolis. La pista y sus tres vecinos sumaron 3881 instancias de cerca y 1470 de lejos en esa prueba. El entorno de prueba simuló el lienzo y los materiales de acabado. Falta el contraste en el navegador con la vegetación y los elementos urbanos de otras capas.

## Desde el borde de la curva

La [galería del parque](https://cl.theinformationspot.com/c/barranquilla/parque/parque-villa-santos) contiene una [fotografía de la curva, de 640 × 480](https://lh5.googleusercontent.com/p/AF1QipNFHChFwW3yqP8C9Fu44vgvPqk47nNHvOPYhApo=w640-k-no). El anuncio sobre los reflectores y la obra sin terminar que se ve detrás de las casas permiten reconocer el estado de ese día. No se conoce la fecha de la toma. Para precisar la posición de la torre de luz se compararon el borde interior, la baranda y las ventanas con las fotos de la Alcaldía de 2018 y 2022 y la [vista desde el aire del lado de la curva](https://pbs.twimg.com/media/Df2glTSWkAAwALE.jpg).

- [Curva de la carrera 50](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-cujavante&vista=reflectores). La pareja de postes sale de la curva, más allá de la recta. La torre de la 49D queda más cerca de la recta. Se sustituyó la distribución simétrica por dos centros en metros del óvalo, (−40,74, −18,77) y (32,45, −21,56). Se ven seis travesaños y tres filas de luminarias. La última fila queda a 20,46 m en la estimación. Las patas tienen colisión por separado. Se conserva el hueco central y se omitió la publicidad temporal. La cámara se situó a 2,42 m de altura cerca de las gradas, en (−33,75, 24,82).
- [Ventanas sobre el muro](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-pista-blanca&vista=postigos) · 751602075. Desde este ángulo se distinguen dos ranuras entre los tres vanos inferiores, el postigo sobre el machón, el paño oscuro de la esquina superior con un resalto claro y la dependencia junto a la torre. A la derecha, la banda clara del cierre es más corta que el muro. La foto de 2022 confirma la distribución. Se estimaron el material de las lamas, las dimensiones y el fondo de la dependencia.
- [Antepechos y paño teja](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-pista-ocre&vista=antepechos) · 751602076. Se corrigieron los antepechos claros de las ventanas y el volumen ocre con huecos oscuros. Sobre el paño central sobresale un solo cuerpo hacia la pista. Se estiman la parte trasera de la azotea y la repetición de ventanas en los niveles más bajos, ocultos por las copas.
- 751602074. Se usaron la cumbrera, el hueco alargado y el muro de la piscina como referencias de posición. La forma de la casa se conserva.

En la izquierda de la foto se ve otro bloque crema con ventanales que doblan la esquina. La [planta 751602077](villaHilera50.md) tiene un solo nivel en el registro del juego. La toma no basta para asignar esos pisos a un predio concreto. Se mantiene esa casa sin adjudicarle la imagen. Al fondo se ve una obra de varias plantas, también sin atribución precisa.

| Referencia | Foto (x, y) | Juego (x, y) |
| --- | ---: | ---: |
| Fila alta de los focos | 330, 64 | 342, 90 |
| Travesaño inferior | 330, 248 | 342, 271 |
| Cumbrera blanca | 568, 187 | 593, 192 |
| Hueco largo junto a la piscina | 517, 201 | 520, 223 |
| Postigo pequeño | 408, 179 | 377, 186 |
| Ventanal del cuerpo blanco alto | 439, 181 | 407, 186 |
| Vano superior a la izquierda | 366, 185 | 342, 196 |
| Hueco del cuerpo teja | 215, 166 | 192, 165 |
| Antepecho claro vecino | 246, 176 | 231, 166 |
| Azotea de color ocre | 203, 136 | 191, 145 |

El error cuadrático medio en distancia es 25,53 píxeles. Los puntos ayudaron a orientar la cámara. El mayor desplazamiento horizontal está en el paño alto blanco, a unos 32 píxeles de su posición en la foto. La [comprobación desde el otro lado](villaGradas.md) utiliza una cámara independiente.

La prueba `node source/barranquilla/norte/prueba_curvaVilla.mjs` mide esas proyecciones, comprueba las cuatro bases, lanza rayos a los puntos visibles y revisa los encuadres en 390 × 844 y 16:9. Incluye los modelos de villaPista y villaGradas y omite obstáculos de capas externas. El óvalo y los tres vecinos suman 3916 instancias en detalle y 1455 a distancia media. No se alteran el peralte, la elevación de la pista ni las alturas registradas de los tres predios.

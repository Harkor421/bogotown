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

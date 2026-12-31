# Villa Santos · cancha de la 51B y costados de Vizcaya y La Castellana

[Abrir el encuadre con las torres](../../../dist/barranquilla/index.html?idioma=es&lugar=parque-villa-51b&vista=balcones) · [Bajo la canasta](../../../dist/barranquilla/index.html?idioma=es&lugar=parque-villa-51b&vista=canasta) · [Banca y sendero](../../../dist/barranquilla/index.html?idioma=es&lugar=parque-villa-51b&vista=banca)

## Comparación de las dos canchas

La [fotografía de Like Barranquilla](https://likebarranquilla.com/wp-content/uploads/2021/04/Parque-Villa-Santos-11-scaled.jpg), en una copia de 1000 × 667 píxeles, muestra dos edificios rojos detrás de las porterías. El remate, las franjas de ventanas verticales, la cara estrecha y el ángulo entre ambos concuerdan con la [foto de Balcones del Parque](https://images.wasi.co/inmuebles/b_balcones_del_parque_apartament_1755468720-9139_3753.jpeg). Las plantas son [683336615](https://www.openstreetmap.org/way/683336615) y [683336616](https://www.openstreetmap.org/way/683336616), con unos 62,6 m de diferencia en Z y unos 8,9 m en X. Se conservan su ubicación y sus alturas de [buenaFotos](buenaFotos.md).

La primera cámara de la [cancha de la 49D](parqueVillaSantos.md) alinea las porterías. Desde allí, sin embargo, Piacenza cae aproximadamente sobre las columnas 571–721 a unos 122 metros, en una zona de cielo despejado de la imagen. Los dos cuerpos de Balcones del Parque tampoco se alinean con la pareja visible. Para la segunda hipótesis se usó el polígono de la cancha junto a la 51B en la capa de áreas de [OpenStreetMap y sus colaboradores](https://www.openstreetmap.org/copyright). Su centro es (−3320,90, −1242,50), su orientación 0,07272 radianes y mide 30,28 × 16,44 m. La capa base no conserva el número de vía. La clave local −510098 sirve para el índice de parques. El borde estimado de 2916 m² incluye la cancha y los [juegos y el gimnasio](juegos51B.md). La superficie corresponde al recorte de la escena.

Se ajustó la cámara con doce puntos de las mallas y arcos y los centros aproximados de los remates de las dos torres. La posición local es u = −21,312, v = 17,037 y altura 1,774 m respecto de la placa. La focal estimada en el recorte es de 767,97 píxeles y la orientación respecto a −Z es 0,776854 radianes, con inclinación de −0,12201. La incertidumbre de los remates y de la elevación del terreno impide usar la cámara como un levantamiento topográfico.

| Referencia | Foto en píxeles | Proyección aproximada |
| --- | --- | --- |
| Extremo de la malla próxima | 330, 334 | 325, 332 |
| Poste de la malla en el eje de la cancha | 80, 365 | 89, 364 |
| Tablero cercano | 235, 348 | 238, 345 |
| Tablero opuesto | 690, 386 | 691, 385 |
| Balcones del Parque 683336615 | 338, 264 | 328, 273 |
| Balcones del Parque 683336616 | 282, 292 | 281, 291 |

## Lo que se distingue detrás de la avenida

Son detalles **probables** de los dos conjuntos. Las tapias de ambos se encuentran en (−3297,4, −1282,8). Para comprobar el orden se lanzaron rayos desde la cámara a los modelos y se compararon las siluetas de las casas y el quiebre de los cerramientos. No se usaron los muros de las casas para ajustar la cámara.

- [677161653](https://www.openstreetmap.org/way/677161653), [Vizcaya](conjuntos99.md). En torno a (279, 371) se ve una franja oscura bajo el alero claro. La proyección del hueco del testero cae cerca de (277, 381). Se sustituyeron dos ventanas repetidas del lado corto por el paño claro y la ranura. Se añadieron el remate beige y el retorno blanco hacia la medianera. La punta del retorno se proyecta hacia (388, 377), cerca del quiebre que se distingue en torno a (383, 358).
- [677161657](https://www.openstreetmap.org/way/677161657), [La Castellana](laCastellana.md). Entre las copas aparecen un paño claro y un alero de tono cálido. El alero del modelo pasa por (483, 366). Se dibujó el costado claro, el borde en dos tonos y el escalón del cierre a la derecha de la medianera. La altura de ese escalón, la profundidad y las juntas se estiman.
- [677161658](https://www.openstreetmap.org/way/677161658). El arbolado impide separar el alzado de la casa siguiente. Se conserva el modelo anterior sin asignar esta imagen a su fachada.

Las diferencias verticales alcanzan varias decenas de píxeles en los cerramientos. Se conservan las cotas y las alturas anteriores de las viviendas. El color de los materiales, los límites internos del patio y el posible uso de la abertura horizontal están pendientes de verificación. La imagen no permite comprobar el frente a las vías privadas ni el número de casa.

## Prueba de la escena

La capa de áreas tenía solo una mancha de suelo. Se verifica su centro y tipo antes de registrar el destino. Se dibuja la pintura encima de esa mancha, con un único par de porterías y tableros. Las sendas de la base ya delimitan la cancha. Se aproximan el murete, el talud, los travesaños claros, las luces, la banca de tres apoyos, la caneca y la vegetación. Las fotografías no se descargan durante el juego.

La prueba [prueba_cancha51B.mjs](prueba_cancha51B.mjs) usa Three.js, la malla de terreno y los datos de vías. El error cuadrático medio de las catorce referencias es 5,81 píxeles. En las dos calidades se comprobaron el paso a pie, el bloqueo de automóviles y la visibilidad de ambas torres y cinco puntos de las casas. Al incorporar los [juegos y el gimnasio](juegos51B.md), la escena completa suma 539 instancias a distancia media y 632 en detalle próximo. En 4023 muestras se midieron máximos de 5,38 % en la calzada y 9,94 % en las sendas, con intervalos de un metro. Se probaron las mallas de la cancha, Vizcaya, La Castellana y Balcones del Parque sin los coches estacionados. En el navegador también intervienen la vegetación de detalle, la selección de edificios lejanos y el tráfico.

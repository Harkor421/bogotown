# Frente a frente en la calle 91

La [ficha de la Sociedad de Activos Especiales, FMI 040-105129](https://saesas.gov.co/transparencia-y-acceso-a-la-informacion-publica/5-tramites-y-servicios/arriendos/arrendamientos/apt-42a-fmi-040-105129) permite distinguir los dos costados de la calle. En la primera foto el fotógrafo mira a lo largo de la vía y se ve el jardín al otro lado. La tercera encuadra de cerca la entrada de El Trébol. La fachada del jardín y la portería azul corresponden a edificios distintos.

Las plantas proceden de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright). Se ha modelado la geometría en el juego y se enlazan las imágenes originales para comprobarla.

## Unidad Residencial Marbella

| Dato | Comprobación |
| --- | --- |
| Destino y planta | `riomar-marbella-91` · [`osm_-8007_674283092`](https://www.openstreetmap.org/way/674283092) |
| Centro del volumen | 11.016008, -74.817148 · Altos de Riomar |
| Dintel del acceso | Calle 91 #64-41, visible en la [vista frontal de A Construir](https://aconstruir.co/images/ObrasHidraulicas/canalizacionArroyo91-1.png), en el borde superior de la imagen |
| Ventanas, garajes y portal | [DVP, canalización de la calle 91](https://i.ibb.co/WDg34vb/calle-91-1.jpg), edificio a la izquierda |
| Jardín y nombre | [SAE, imagen 1, volumen a la derecha de la calzada](https://saesas.gov.co/files/9ecd29e0-9938-44f9-a12f-d8d4369f2022/9ecd2ef4-2196-4241-81b6-276ddeec284e/images-1.jpg?size=original) |
| Escala de juego | 4 filas estimadas sobre jardín elevado · 13,33 m hasta el antepecho · tono #e8d4a6 |

### Control de ubicación

Entre las carreras 64 y 64B, la huella de casi 59 m presenta una alineación larga frente a la calle y un quiebre de unos dos metros hacia la 64. La referencia distrital de la 91 #64-41 y otra de la #64-17 caen en la misma planta. Sirven para identificarla, con precisión insuficiente para fijar la posición del portal. El [directorio](https://co.near-place.com/edificio-marbella-calle-91-6431-barranquilla) sitúa a Marbella en la #64-31 y el [punto de mapa](https://www.google.com/maps/search/?api=1&query=Edificio%20Marbella%20Barranquilla&query_place_id=ChIJ4fPY6rAt9I4REAnyDCj0qyY) se alinea con este frente. El número del dintel tiene prioridad. En la fotografía de la SAE se reconoce parte de la rotulación sobre el muro del jardín y se ve, al lado, la escalinata de acceso.

Queda por aclarar la relación con el [segundo punto de Marbella](https://www.google.com/maps/search/?api=1&query=Unidad%20Residencial%20Marbella%20Barranquilla&query_place_id=ChIJ9wQ5fzMt9I4RLzxQDzeWr48), después de cruzar la carrera 64B. La [referencia a la 91 #64B-31, página 2](https://portalhistorico.ramajudicial.gov.co/documents/35716770/150381625/ESTADO%2B07%2BJULIO%2B2023.pdf/e5eeb1b5-92ef-4ffd-949d-0b2ca94ff465#page=2) plantea una discrepancia. Se mantienen independientes los tres cuerpos que hay en esa dirección. Tampoco se deduce el número de pisos a partir de apartamentos publicados con esa dirección.

### Qué se reconstruyó

Las fotos de [A Construir](https://aconstruir.co/) y [DVP](https://dvp.com.co/) muestran el mismo dintel bajo, la reja oscura, la luz y el escalón del paño amarillo junto al acceso durante la canalización. A su derecha se distinguen las ventanas con reja clara, un entrante vertical estrecho, dos huecos bajos de garaje y ventanas pequeñas de servicio. Tres vanos completos y el arranque de otra baranda en el borde superior de DVP motivan pasar de tres a cuatro niveles. La última fila, la cota de cubierta y la altura entre pisos de 3,12 m son estimaciones. Una vista de la cornisa permitiría comprobarlas. El remate, la repetición hacia la carrera 64 y la cara trasera siguen sin apoyo fotográfico completo.

El jardín, el letrero y el arbolado siguen la toma de la SAE. Las fotos de la canalización sirven para ver la fachada despejada. La excavación, el cerramiento de obra y la maquinaria eran temporales. La vegetación puede ocultar desde la calle algunas de las rejas visibles durante la obra.

### Verificación reproducible

La perspectiva `obra` usa la relación 3:2 de DVP. El centro mira a la calle y la fachada ocupa el lado izquierdo del encuadre. El ojo se sitúa aproximadamente sobre la planta opuesta 674282584, sin afirmar que se fotografiara desde ese edificio. La vista `placa` permite leer el dintel desde la calle. Se trata de una vista de inspección, sin copiar el encuadre vertical de A Construir.

Ejecutar `node source/barranquilla/norte/prueba_marbella.mjs`. Los 13 vértices medidos en la hilera de ventanas de DVP tienen un error cuadrático medio de 1,71 píxeles sobre 900 × 600. Cinco puntos adicionales en el portal, garaje, entrante y respiraderos quedan a menos de 6,5 píxeles de su referencia. Es una medida de ajuste en esa foto, sin precisión métrica absoluta. La prueba proyecta los puntos, comprueba la visibilidad del letrero del portal y lanza rayos hacia las cuatro barandas, el dintel y los huecos de servicio en ambos niveles de detalle.

## Edificio El Trébol

| Dato | Comprobación |
| --- | --- |
| Destino y planta | `riomar-trebol-91` · [`osm_-8007_674282585`](https://www.openstreetmap.org/way/674282585) |
| Centro del volumen | 11.015871, -74.816699 · costado opuesto al polígono de Altos de Riomar |
| Dirección de la SAE | Calle 91 #64-58 · apartamento 42A en el cuarto piso |
| Referencia visual | [SAE, imagen 3, rótulo y número sobre la entrada](https://saesas.gov.co/files/9ecd29e0-9938-44f9-a12f-d8d4369f2022/9ecd2ef4-36fb-4fe9-82f8-b2527ff31340/images-3.jpg?size=original) |
| Escala de juego | 4 niveles representados · 12,48 m estimados · tono #efdcb1 |

La proyección del 58 desde la carrera 64 y la orientación de la acera sitúan la entrada frente al extremo oriental de Marbella. La planta 674282585 da a ese tramo y deja un espacio lateral junto a la pieza 674282584, de menor tamaño. Se conserva aparte esa pieza y las dos huellas traseras. La asignación de la vivienda al volumen principal y la posición de la marquesina a lo largo del paso son aproximadas. El rótulo y la ficha de la SAE sí identifican el inmueble. El volumen completa la perspectiva desde Altos y queda fuera del recuento de cobertura de ese barrio.

La fotografía muestra el gran dintel azul, remate oscuro, letras y número en relieve, soportes beige, vidrio con tiradores plateados, luces en el sofito, gradas claras y pasamanos de tubo. También se ven un tramo de muro crema con vanos pequeños y una banda vertical azul. Se protege la base de la portería al caminar. Las ventanas del frente completo y la distribución posterior están inferidas. La ficha confirma la existencia del cuarto nivel. Falta una vista que compruebe el remate y la altura total.

## Pruebas de esta pareja

Se comprobaron ambas escalas con las mallas de Three y el relieve activo. Se lanzó un rayo desde cada cámara hacia su rótulo y hacia el cuerpo del edificio. Se contrastaron los anclajes con sus plantas y los prismas con los bordes de la calzada y los vecinos inmediatos. La numeración se comprueba desde la calle. No se modelaron interiores privados.

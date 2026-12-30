# Villa Santos · el patio de la calle 103 junto a la carrera 50

La [ficha de Little Sheep](https://evendo.com/locations/colombia/barranquilla/villa-santos/restaurant/little-sheep) enlaza una [vista frontal de la 103](https://media.evendo.com/locations-resized/RestaurantImages/1440x800/5602f07e-ac89-433c-a2df-2c8504bf7e82.87436&pitch=0&thumbfov=100). Si el enlace directo no abre, se puede consultar la imagen desde la ficha. La fotografía se usó como referencia para construir geometría. No se descarga en el juego.

| Destino | Huella · centro x / z | Evidencia visible | Niveles y remate de juego |
| --- | --- | --- | --- |
| `villa-103-damero` | [751939636](https://www.openstreetmap.org/way/751939636) · −3846,8 / −1373,3 | Cerramiento, puerta peatonal, jardín, garaje, techo de tejas, pavimento de rombos y árbol en horquilla | 2 estimados · 6,00 m |
| `villa-103-alero` | [751939635](https://www.openstreetmap.org/way/751939635) · −3852,5 / −1358,2 | Extremo blanco del alero, parte de la ventana dividida del segundo nivel y arbusto del lindero | 2 en mapa · 6,28 m |

## Dos ubicaciones posibles

La numeración sitúa el patio probablemente en la esquina junto a la carrera 50. Queda por confirmar con una placa legible o una vista más amplia. La [ficha de Teach Kids en Waze](https://www.waze.com/es/live-map/directions/co/atlantico/barranquilla/jardin-infantil-teach-kids-or-sede-villa-santos?to=place.ChIJeV2RdVMt9I4RdQmQJ-9ueUE) y la galería de Little Sheep dan la calle 103 #49E-107. Una [notificación distrital de 2019](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2019/08/colegio-david-davis-school.pdf#page=1) también registra esa dirección con otro nombre. No hay marca ni placa clara en la foto. Se omitieron las tres denominaciones en el modelo.

- El callejero del juego, `datos/numeracion.bin`, sitúa el #49E-107 en −3836,5 / −1365,3 y el #49E-89 en −3844,0 / −1349,5. En coordenadas locales de la 635, con el eje horizontal hacia la 50, se proyectan a 13,21 / 11,48 m y −4,28 / 11,39 m respectivamente. El primero queda frente a la 636 y el segundo frente a la 635. No son mediciones de los linderos.
- Los marcadores comerciales de Little Sheep y Teach Kids apuntan al mismo sitio según las distancias redondeadas desde siete puntos de consulta. La posición estimada de 11,01226 / −74,83529 cae en la parte posterior de la 635, unos 22 m al oeste del punto del #107 en el callejero. Los dos marcadores no son confirmaciones independientes.
- En la toma de 1000 × 556 px, el extremo blanco del alero vecino queda cerca de x = 80 y su borde superior unos 130 px sobre el horizonte. Suponiendo 100° de campo horizontal, con una focal equivalente a unos 420 px, desde la calzada hasta la cara de la 635 hay unos 12 m. Esa diferencia de imagen equivale a 3,7 m sobre el ojo y concuerda con dos niveles. En la alternativa, la 635 tendría el patio y la 633 sería el vecino izquierdo. La 633 está retranqueada otros 5 m y requeriría un alero unos 5,4 m por encima del ojo. La primera opción coincide mejor con la altura cartográfica del vecino y la posición de la cubierta roja.

Por estas razones las dos asignaciones son provisionales. Se puede revisar la perspectiva aproximada con `lugar=villa-103-damero&vista=patio`. El visor sitúa el ojo a 2,84 m sobre la cota central de la 636, dentro del eje vial de la 103. La toma acota la relación entre la ventana vecina, el arbusto y el garaje. El follaje tapa la mayor parte del cuerpo principal y la esquina sobre la 50. La mancha turquesa del extremo derecho no se interpretó como aviso ni como ventana. La cubierta superior, los huecos laterales, los pisos tras el árbol y casi todo el frente de la 635 siguen siendo estimaciones. No se ha verificado el uso actual.

## Control geométrico

Se mantienen las huellas y colisiones de © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright). Se comparó una proyección de los dos modelos con la fotografía y se revisó el relieve en los centros y extremos de las piezas. Las cámaras normales alcanzan primero sus respectivas huellas. El ensayo aislado de `tallerUrbano` usó 116/287 instancias intermedias/cercanas en la 636 y 20/87 en la 635. Las muestras dejan al menos 0,56 y 6,05 m hasta el borde de calzada y no alcanzan otras plantas. El ensayo excluye las demás capas de mobiliario y tráfico.

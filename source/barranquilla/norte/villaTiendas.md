# Dos esquinas comerciales de Villa Santos

| Vista | Planta de OpenStreetMap | Referencia visual y grado de certeza |
| --- | --- | --- |
| `olimpica-villa-santos` | [552837499](https://www.openstreetmap.org/way/552837499) | Se identifican las dos caras del acceso. La foto de apertura lleva el nombre de la sede en el anuncio de esquina. |
| `villa-cosecha` | [483867074](https://www.openstreetmap.org/way/483867074) | La dirección y la actividad del segundo piso están documentadas. Hay una imagen atribuida al local, pendiente de contrastar con otra toma de calle. |
| `villa-cosecha` | [483867075](https://www.openstreetmap.org/way/483867075) | Volumen bajo al occidente. Su fachada se estimó por continuidad con el local contiguo. Sigue pendiente de foto individual y verificación de sus límites. |

## Olímpica de la carrera 51B con calle 100

El [comunicado de Olímpica del 15 de septiembre de 2021](https://www.olimpica.com/linda-char-reactivacion-economica) sitúa el supermercado en ese cruce y especifica 2.165 m² construidos y 960 m² de venta. El comunicado menciona también la sede de Rebolo. Para distinguirlas se contrastó la [foto de la cadena](https://www.olimpica.com/arquivos/Ol%C3%ADmpica%20le%20apuesta%20a%20la%20reactivaci%C3%B3n%20econ%C3%B3mica%20de%20Barranquilla.jpg) con la [publicación de El Heraldo del 29 de septiembre](https://www.elheraldo.co/noticias/2021/09/29/conoce-como-puedes-ganar-premios-con-tu-compra-de-la-canasta-familiar-853813/). En la [imagen de la nota](https://www.elheraldo.co/resizer/v2/5YULKMHCQJGF5LEZALGHSNBL3E.jpg?auth=0a60902476083fac4805671a3aa09e7a4732891c789ee32ecdef63e6ec9e474b&height=900&quality=70&smart=true&width=1200), identificada como `sto_villa_santos.jpg`, se lee «Villa Santos» al pie de la pantalla.

Se modelaron el pórtico de placas rojas con los dos nombres blancos, el anuncio envolvente de apertura, los perfiles metálicos de las puertas de vidrio, la franja naranja, los paneles grises, los peldaños y ambas barandas. Los rótulos se dibujan en el juego. La campaña recrea la imagen de 2021. Se estimaron altura, colores, modulación, caras traseras y cubierta. Falta contrastar el estado actual de las fachadas y el interior.

Se adaptó el ajuste de planta de la versión local de `olimpicaVilla.js` a la capa de fachadas del norte. La parcela comercial original de 2.123,23 m² se conserva en `b.parcela`. Usarla entera como edificio bloqueaba la [vía de servicio 1069206820](https://www.openstreetmap.org/way/1069206820). Las [cuatro piezas del catastro distrital](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310/query?objectIds=202743%2C202744%2C202745%2C202746&outFields=*&returnGeometry=true&outSR=4326&f=geojson) suman 1.271,5 m² y señalan dos plantas. Desde la esquina oriental se mantuvo el fondo aproximado de 38,5 m y se redujo el ancho de unos 33 a 29 m para respetar el carril. La planta resultante mide 1.116,5 m², con 2,51 m de desnivel y un pretil estimado a 9,85 m sobre la cota central.

La planta adaptada procede de la Gerencia de Gestión Catastral del Distrito de Barranquilla, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), según la [Resolución GGCD-004-2025, art. 9](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/03/gaceta-1150.pdf#page=9). Parcelas y calles © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL.

## La Cosecha de la calle 106 con carrera 50

[La Cosecha](https://linktr.ee/lacosechabq) señala la calle 106 #49E-105, esquina, y ofrece eventos en el segundo piso. La [ficha de Eventario](https://eventario.co/places/tienda-y-restaurante-la-cosecha/) comparte dirección. Su [imagen del frente](https://eventario.co/wp-content/uploads/2026/12/photo-300x209.jpg) sirvió como referencia para el rótulo claro sobre fondo oscuro, la vegetación en jardineras, las luces cálidas y los tonos crema de la planta alta. La resolución y la procedencia de esa imagen limitan la precisión. La disposición de ventanas, la diagonal del acceso, los retranqueos y el extremo occidental se estimaron sobre las dos plantas existentes. La segunda pieza conserva su giro y un solo piso, sin un segundo anuncio. No se reprodujeron interiores.

## Comprobaciones

Con el terreno y la red vial del juego, cada punto de sustitución coincidió con una sola planta. Se muestrearon cada 20 cm nueve tramos de calle junto a Olímpica (14540, 14544 a 14547, 36083, 36084, 97606 y 97607). En 206 de los 1.206 puntos, el contorno anterior interfería con un radio de un metro. El nuevo volumen dejó libre el ancho de calzada en todas las muestras. Los vértices de las piezas de detalle quedaron al menos a 50 cm del borde de los tramos próximos en ambos modelos.

Las cámaras de visita quedaron a 1,13 m y 1,25 m del borde de calzada. Se probaron los centros y los dos extremos de los cinco rótulos por proyección y rayos en formato vertical de 390 × 844. Ningún rayo encontró antes un obstáculo del propio modelo o de la capa de sectores. Se comprobaron matrices y colores finitos en 45 y 100 instancias a distancia, y en 481 y 281 de cerca, respectivamente. Estas comprobaciones validan la geometría. Las fotografías siguen en los sitios de sus editores.

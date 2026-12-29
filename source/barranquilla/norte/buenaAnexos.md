# Altos de Bonavista · Salón y piscina

El destino `buena-bonavista-salon` de [buenaAnexos.js](../../../dist/barranquilla/buenaAnexos.js) mira hacia el salón desde la terraza de la piscina. El nivel de evidencia es **planta y perspectiva de proyecto**. La [resolución distrital 0409 de 2011](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2011/06/res-0409-2011.pdf#page=2) identifica el conjunto en la calle 99 n.º 58-112 y menciona a Amarilo. La [entrada fotografiada](https://cdn2.infocasas.com.uy/repo/img/6827858db3071_infocdn__365222320231109024150jpeg.jpeg) se documenta en [buenaDos.md](buenaDos.md). Desde ese punto no se distingue el salón.

## Cómo se localizó el salón

El [plano de la promoción](https://image3.slideserve.com/6495905/slide6-l.jpg) muestra las tres torres, la portería sobre la calle 99 y una construcción rotulada como salón junto a la piscina. El [recinto de OpenStreetMap](https://www.openstreetmap.org/way/677562758) del juego incluye también Brizo. Para separar los dos conjuntos se usaron los centros de las torres de Bonavista y se contrastó el extremo de la portería.

| Control | Píxeles aproximados en la lámina de 1000 × 750 | Centro del modelo en metros, X y Z |
| --- | --- | --- |
| Torre 1, 682826418 | 243, 442 | −2690,5 y −1998,3 |
| Torre 2, 682489582 | 407, 250 | −2650,4 y −2020,0 |
| Torre 3, 682489583 | 704, 250 | −2600,9 y −2000,3 |

La transformación afín para un punto de la imagen, con origen arriba a la izquierda y valores en píxeles, se aproxima por las siguientes expresiones.

- `X = -2690.5 + (u - 243) / 6 - (v - 442) × 0.0665`
- `Z = -1998.3 + (u - 243) × 0.06633 + (v - 442) × 0.16968`

El punto 454, 448 del salón se transforma en −2655,73 y −1983,29. Cae dentro de [682830839](https://www.openstreetmap.org/way/682830839), a 3,86 m del centro de la huella. El modelo toma la plataforma cuadrada de 12,5 × 12,3 m del mapa. El volumen del salón principal y su ala corta se colocan siguiendo la planta de proyecto. La construcción se representa en un nivel con 4,34 m hasta el remate de cubierta. Los ventanales, marcos y colores del edificio son estimaciones. Falta una foto actual de esa fachada.

El contorno de ocho vértices del agua se obtuvo con los mismos controles, incluyendo el ensanche en el extremo. La [perspectiva de zonas comunes](https://image3.slideserve.com/6495905/slide5-l.jpg) orienta el color turquesa, la modulación del piso beige, las tres sombrillas rojas, los asientos y las palmas. Son imágenes del proyecto y la ejecución puede haber variado. El agua, las sillas, la vegetación y el piso son gráficos propios. No se descargan imágenes durante el recorrido. La geometría de los edificios usa datos de [OpenStreetMap y sus colaboradores](https://www.openstreetmap.org/copyright).

## Comprobaciones de geometría

En la prueba aislada con el terreno y las mallas de Three.js se obtuvo una sola huella anclada. El modelo produjo 60 instancias en nivel intermedio y 332 en nivel próximo. La losa de detalle se dibuja aparte. El cuadro de 42 × 43 muestras de la terraza se mantiene dentro del predio y fuera de las demás plantas. El punto más alto muestreado queda 0,149 m por debajo del piso. El encuadre vertical de 9 a 19,5 incluye el ventanal y la zona central del agua. El límite físico añadido corresponde al contorno del agua. Se mantienen las colisiones catastrales y la entrada original.

## Qué queda pendiente en los otros nueve registros

| Registro | Referencias contrastadas y motivo para conservar la geometría base |
| --- | --- |
| La Castellana, 677161647 y 677161648 | Son dos plantas pequeñas a más de 100 m de la piscina. La ficha de [Vivesco](https://www.vivesco.co/un-hogar-disenado-para-vivir-en-familia-o-pareja/) identifica un conjunto de 20 casas. La [fotografía del patio](https://www.vivesco.co/wp-content/uploads/2026/11/6531_24_1782256626.jpg) permite comparar las ventanas superiores y los arcos con la [vista desde el otro lado](https://mchaileh.com/wp-content/uploads/2026/10/12930_1_1790948395-1.jpg). Es el mismo jardín privado. La ampliación de listones no se puede asignar a esas dos plantas. |
| La Castellana, 683448794 | Una pieza de unos 16 × 9 m junto al [vaso 1244655635](https://www.openstreetmap.org/way/1244655635). El [anuncio de Mchaileh](https://mchaileh.com/property/casa-condominio-en-venta-la-castellana-barranquilla-8/) menciona un salón y un gimnasio. El texto no los localiza. La [piscina publicada en Castellana Real](https://www.ciencuadras.com/inmueble/casa-en-arriendo-en-ub-castellana-real-barranquilla-3473429) pertenece a otro conjunto. |
| Brizo, c288809 | La planta de dos niveles mide unos 29 × 9 m y está junto a la torre 682830844. La [galería](https://www.vrbo.com/es-mx/propiedad/p7601204) vincula con la [placa del n.º 58-46](https://images.trvl-media.com/lodging/35000000/34760000/34758300/34758245/2b89a128.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575) tanto la [plazoleta](https://images.trvl-media.com/lodging/35000000/34760000/34758300/34758245/39978a53.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575) como la [piscina](https://images.trvl-media.com/lodging/35000000/34760000/34758300/34758245/8c62aca8.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575). No hay suficientes referencias para equiparar el pabellón o la pérgola de una altura al volumen catastral. |
| Santillana, c32378 | La [planta urbana](https://image1.slideserve.com/1937231/slide6-l.jpg) indica una cancha en esa zona. El mapa registra dos niveles. Falta determinar si hay una plataforma, una construcción posterior o un desajuste de planta. |
| Palm Avenue, 1366735820 y 682947246 | La [foto de archivo de la UIS](https://noesis.uis.edu.co/server/api/core/bitstreams/51f7c9f1-c240-4e0f-a757-841b69a24a0f/content#page=23) y la [circular](https://es.scribd.com/document/474696471/circular-de-convivencia-1-docx) no permiten localizar el kiosco ni atribuir una fachada a los dos anexos. |
| Vizcaya, 677169765 | La [descripción de la propiedad](https://activosporcolombia.com/es/inmueble/34890/casa-en-venta-barranquilla-atlantico) enumera las instalaciones comunes de un conjunto de 35 viviendas. Falta una vista identificable del bloque situado junto a los dos vasos de piscina. |
| Alameda Campestre, 679345398 | La [planta de promoción](https://image.slidesharecdn.com/alameda-campestre-1234564159946815-1/85/Alameda-Campestre-3-320.jpg) ubica la piscina tras la fila de apartamentos. La [relación de zonas comunes](https://es.slideshare.net/slideshow/alameda-campestre/1026283) cita el salón social. En la lámina no hay una identificación legible del anexo en L. |

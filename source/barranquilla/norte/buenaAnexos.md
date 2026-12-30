# Anexos de Altos de Bonavista y Alameda Campestre

## Altos de Bonavista · Salón y piscina

El destino `buena-bonavista-salon` de [buenaAnexos.js](../../../dist/barranquilla/buenaAnexos.js) mira hacia el salón desde la terraza de la piscina. Se usan la **planta, la perspectiva de proyecto y el manual del propietario**. La [resolución distrital 0409 de 2011](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2011/06/res-0409-2011.pdf#page=2) identifica el conjunto en la calle 99 n.º 58-112 y menciona a Amarilo. La [entrada fotografiada](https://cdn2.infocasas.com.uy/repo/img/6827858db3071_infocdn__365222320231109024150jpeg.jpeg) se documenta en [buenaDos.md](buenaDos.md). Desde ese punto no se distingue el salón.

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

El punto 454, 448 del salón se transforma en −2655,73 y −1983,29. Cae dentro de [682830839](https://www.openstreetmap.org/way/682830839), a 3,86 m del centro de la huella. El modelo toma la plataforma cuadrada de 12,5 × 12,3 m del mapa. El volumen del salón principal y su ala corta se colocan siguiendo la planta de proyecto. El apartado 3.2 del [manual del propietario de Amarilo](https://manualzilla.com/doc/6243677/pdf--428kb) describe dos niveles para el salón y el área de gimnasio. La [presentación de las zonas comunes](https://image3.slideserve.com/6495905/slide5-l.jpg) también asocia el gimnasio al salón comunal.

El piso superior ocupa el cuerpo principal. En el reverso se ve una cubierta que se extiende sobre el hueco de la escalera. Se conservan el piso de la terraza y el primer alero. La cubierta plana alcanza 7,48 m por encima del terreno tomado en el centro de la huella. Esta altura, el reparto de los espacios, los ventanales, marcos y colores son estimaciones. La [toma desde el balcón de Brizo](brizoPatio.md) permite corregir la cubierta del núcleo pequeño, la escalera y dos caras visibles. El frente hacia la piscina propia se mantiene estimado.

El contorno de ocho vértices del agua se obtuvo con los mismos controles, incluyendo el ensanche en el extremo. La [perspectiva de zonas comunes](https://image3.slideserve.com/6495905/slide5-l.jpg) orienta el color turquesa, la modulación del piso beige, las tres sombrillas rojas, los asientos y las palmas. Son imágenes del proyecto y la ejecución puede haber variado. El agua, las sillas, la vegetación y el piso son gráficos propios. No se descargan imágenes durante el recorrido. La geometría de los edificios usa datos de [OpenStreetMap y sus colaboradores](https://www.openstreetmap.org/copyright).

### Lectura de la vista desde Brizo

En la [vista del reverso de las torres](https://cdn2.infocasas.com.uy/repo/img/6a5fa5c5b9c3a_infocdn__gr-arriendo-apartamento-buenavist-1784644440-9337-9504jpeg.jpeg) se aprecia una cubierta gris por debajo de la torre blanca de la derecha. La [proyección de los edificios](buenaDos.md#vista-del-reverso-desde-un-balcón-de-brizo) sitúa el salón 682830839 entre las columnas de píxeles 460 y 523. En esa franja también se proyecta parte de la base de la torre 3. El techo gris se ve hacia la fila 425. Con la estimación de 7,48 m para el salón, su cubierta se proyecta más abajo, entre las filas 440 y 452, cerca del antepecho del balcón. Los datos de la cámara, las alturas y la pendiente no permiten decidir a qué volumen corresponde el techo.

La planta catastral 288809, más próxima a Brizo, se proyecta hacia las columnas 746 a 843. Ese sector de la imagen queda cubierto por la pared de la terraza. La [vista desde un piso inferior](brizoPatio.md) abre el ángulo hasta el patio exterior y parte de la calle. Permite distinguir la superficie abierta sobre 288809, el corredor y el reverso del salón de Bonavista.

## Comprobaciones de geometría

En la prueba aislada con el terreno y las mallas de Three.js se obtuvo una sola huella anclada. Con el costado de la escalera el modelo produce 78 instancias en nivel intermedio y 412 en nivel próximo. La losa de detalle se dibuja aparte. El cuadro de 42 × 43 muestras de la terraza se mantiene dentro del predio y fuera de las demás plantas. El punto más alto muestreado queda 0,149 m por debajo del piso. Al ajustar la orientación de la cámara y conservar la posición de llegada, el encuadre vertical de 9 a 19,5 con 59° de campo incluye los ventanales de ambos niveles, la mesa central y la escalera de la piscina. El límite físico añadido corresponde al contorno del agua. Se mantienen las colisiones catastrales y la entrada original.

## Alameda Campestre · Pabellón, patio y juegos

La [ficha de HUB Soluciones Inmobiliarias 10254969](https://hubsas.com/apartamento-alquiler-buenavista-barranquilla/10254969) sitúa el inmueble en Alameda Campestre, carrera 64 #98-90. La [galería del mismo anuncio en Mercad](https://colombia.mercad.net/aviso/apartamento-para-alquiler-en-boulevard-de-buenavista) muestra la [vista desde la piscina](https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzL2dyMTE1NTk2MTUyMDI2MDgwNjAzMTU1NC5qcGciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjEyMDAsIndpdGhvdXRFbmxhcmdlbWVudCI6dHJ1ZX0sInRvRm9ybWF0Ijoid2VicCJ9fQ%3D%3D) y la [rampa frente a las torres](https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzL2dyMTE1NTk2MTQyMDI2MDgwNjAzMTU1My5qcGciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjEyMDAsIndpdGhvdXRFbmxhcmdlbWVudCI6dHJ1ZX0sInRvRm9ybWF0Ijoid2VicCJ9fQ%3D%3D). Las fotografías son referencias visuales. El juego genera las mallas y sus materiales sin conectarse a esas páginas.

La [planta de promoción](https://image.slidesharecdn.com/alameda-campestre-1234564159946815-1/85/Alameda-Campestre-3-320.jpg) sitúa la piscina junto al extremo del bloque de apartamentos. La única planta al otro extremo de su eje largo es [679345398](https://www.openstreetmap.org/way/679345398), de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL. El frente dispuesto hacia el agua mide 14,19 m en el plano del juego. La huella conserva la prolongación de la L en el extremo posterior derecho.

| Vista | Sustitución | Observado en la foto | Estimado |
| --- | --- | --- | --- |
| `buena-alameda-anexo` | 679345398 | Tres pisos, tres arcos con reja, paño blanco central, extremos crema, ventanas verdosas, hueco en la esquina superior izquierda, cornisa delgada, cubierta rojiza, dos vanos laterales y palma | Altura de 11,86 m desde la cota de referencia, fondo del corredor, dimensiones de los vanos y parte posterior |
| [`buena-alameda-piscina`](buenaPatios.md) | Se conserva el vaso 1275818921 | Franja azul, segunda piscina, reja, dos parasoles plegados y mesa | Tamaño y posición del vaso infantil, pavimento y linderos de terraza |

La [relación de zonas comunes de la promoción](https://es.slideshare.net/slideshow/alameda-campestre/1026283) y el [anuncio 4408688](https://inverqiam.com/casa-venta-buenavista-barranquilla/4408688) mencionan el salón social. La foto permite identificar el pabellón, pero falta confirmar qué actividad se realiza en cada nivel. El recorrido no reproduce estancias interiores del edificio.

### Rampa y parque de niños

La segunda toma muestra la esquina del bloque de apartamentos. A la derecha del volumen más cercano hay un cuerpo retranqueado con ventanas laterales y el acceso al pie. El único cambio de fondo de este tipo en la cara interior de [682481205](https://www.openstreetmap.org/way/682481205) es de 5,94 m a lo largo del tramo de 15,42 m que llega hasta la piscina. Desde la vía interna la rampa sube junto a una jardinera y dos tapas circulares. A su derecha se ven una escalera bajo cubierta ligera, un murete de piedra, el columpio y los dos techos rojo y azul de los juegos. Se aproxima la posición en ese tramo. No se dispone de un plano de detalle del parque ni del acceso bajo la escalera. La rampa y los juegos son parte de la escena del pabellón y no reemplazan la torre.

### Costado de Alameda junto a la última hilera

La [vista de la carrera 65 publicada por Coninsa](https://blog.coninsa.co/sites/default/files/inline-images/Coninsa-Barranquilla-Altos-de-Riomar.jpg) y la [vista de la glorieta desde el lado de Sky 96](https://blog.coninsa.co/sites/default/files/inline-images/CRH_Mapa%2520Sky96__Mesa%2520de%2520trabajo%25201-1.jpg) aclaran la forma del extremo del edificio 679345398. En el borde izquierdo de la primera foto se ven la vía interior, el estacionamiento en batería y la última hilera de [casas](conjuntos99.md). El pabellón remata el eje visual de la vía y deja el vaso de agua a la izquierda. El orden y la orientación de esas piezas concuerdan con el plano del conjunto.

En este costado se distinguen dos ventanas anchas superpuestas sobre un muro claro color salmón, un hueco menor y un tejado rojizo con pendiente hacia el costado. La cornisa fina que se veía desde la piscina queda al pie de la nueva cubierta. En el modelo se ha elegido una cubierta a cuatro aguas con una prolongación más baja para el ala de la planta en L. La altura de la cumbrera, la unión de esos dos techos, el vano pequeño y la modulación de las ventanas son estimados. El uso de los espacios sigue pendiente.

### Pruebas del anexo

El punto de sustitución (−2486,1, −2221,4) cae en una sola huella. La cámara queda fuera de los dos vasos y su rayo central alcanza el edificio a 28,02 m. Los extremos del frente caben en el encuadre vertical de 9 a 19,5. Las cajas de las piezas quedan fuera de las plantas vecinas y a más de 1,24 m de la calzada. La versión de referencia produjo 211 instancias a distancia y 384 de cerca. Con la pieza de dintel agrupada se midieron 178 y 291 en una prueba con cajas equivalentes. Con el costado y el techo actualizados, la prueba aislada dio 184 instancias a distancia y 319 de cerca. En las vistas `piscina` y `costado` de `buena-alameda-anexo`, los rayos de cámara alcanzan el edificio a 28,02 m y 16,00 m. Se probó la geometría con el terreno del juego. Quedan por revisar el color y las sombras en navegador.

## Anexos de Palm Avenue, Brizo, Vizcaya y La Castellana

La vista [Santillana · Piscina y cancha](santillanaPatio.md) sustituye c32378 después de contrastar la planta urbana con dos fotografías del 24 de abril de 2026. La altura de la plataforma deportiva sigue estimada.

| Registro | Referencias contrastadas y motivo para conservar la geometría base |
| --- | --- |
| La Castellana, 677161647 y 677161648 | Son dos plantas pequeñas a más de 100 m de la piscina. La ficha de [Vivesco](https://www.vivesco.co/un-hogar-disenado-para-vivir-en-familia-o-pareja/) identifica un conjunto de 20 casas. La [fotografía del patio](https://www.vivesco.co/wp-content/uploads/2026/11/6531_24_1782256626.jpg) permite comparar las ventanas superiores y los arcos con la [vista desde el otro lado](https://mchaileh.com/wp-content/uploads/2026/10/12930_1_1790948395-1.jpg). Es el mismo jardín privado. La ampliación de listones no se puede asignar a esas dos plantas. |
| La Castellana, 683448794 | Se reconoce el [pabellón de la piscina](buenaPabellon.md) en una vista del conjunto. Se modelan la terraza y el alzado hacia el agua. No se ha confirmado si es el salón o el gimnasio. |
| Brizo, c288809 | La planta de dos niveles mide unos 29 × 9 m y está junto a la torre 682830844. La [galería](https://www.vrbo.com/es-mx/propiedad/p7601204) vincula con la [placa del n.º 58-46](https://images.trvl-media.com/lodging/35000000/34760000/34758300/34758245/2b89a128.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575) tanto la [plazoleta](https://images.trvl-media.com/lodging/35000000/34760000/34758300/34758245/39978a53.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575) como la [piscina](https://images.trvl-media.com/lodging/35000000/34760000/34758300/34758245/8c62aca8.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575). La [fotografía amplia](brizoPatio.md) sitúa la pérgola en el otro extremo y la terraza abierta sobre el área de la planta. No aporta detalles sobre los niveles inferiores. |
| Palm Avenue, 1366735820 y 682947246 | La [foto de archivo de la UIS](https://noesis.uis.edu.co/server/api/core/bitstreams/51f7c9f1-c240-4e0f-a757-841b69a24a0f/content#page=23) y la [circular](https://es.scribd.com/document/474696471/circular-de-convivencia-1-docx) no permiten localizar el kiosco ni atribuir una fachada a los dos anexos. La [comparación con las vistas de la cubierta](anexosSinFoto.md) mantiene ambas huellas sin asignar. |
| Vizcaya, 677169765 | La [descripción de la propiedad](https://activosporcolombia.com/es/inmueble/34890/casa-en-venta-barranquilla-atlantico) enumera las instalaciones comunes de un conjunto de 35 viviendas. Falta una vista identificable del bloque situado junto a los dos vasos de piscina. |

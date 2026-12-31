# Tres frentes de Villa Santos

Se contrastaron las fotografías con la dirección, la orientación de la vía y el contorno del edificio. Las referencias se consultan desde los enlaces. El juego genera los volúmenes, la vegetación y los detalles en el navegador, sin descargar ni redistribuir las fotos. Las cotas verticales son estimaciones en metros del modelo.

| Destino | Dirección | Huella de juego | Anclaje X, Z | Altura del cuerpo |
| --- | --- | --- | --- | --- |
| `villa-antilia` | Calle 102 #50-15 | [751928666](https://www.openstreetmap.org/way/751928666) | −3779,553 y −1383,566 | 31,52 m |
| `villa-montearagon` | Carrera 49C #100-103 | [751892504](https://www.openstreetmap.org/way/751892504) | −3740,3 y −1077 | 21,84 m |
| `villa-palmagua` | Calle 110 #49E-104 | [1244655645](https://www.openstreetmap.org/way/1244655645), conjunto [707107805](https://www.openstreetmap.org/way/707107805) | −4242,507 y −1561,036 | 12,48 m más tejado |

## Edificio Antilia

La [Resolución 0603 de 2018 de la Alcaldía de Barranquilla](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2023/06/res-0603-2018.pdf#page=2) confirma el nombre y la placa. La [ficha del proyecto Antilia Tower](https://toplocalplaces.com/colombia/barranquilla/real-estate/antilia-tower/838543739528579) precisa que ocupa la esquina con la carrera 50. Se eligió la primera huella del cruce, que tiene dos fachadas hacia vías públicas. El marcador del directorio, 11.0125515, −74.8344464, cae entre esa pieza y la 1244655620. La vecina se trata aparte en [las dos buhardillas](villaBuhardillas.md). Conviene verificar el deslinde en terreno.

En la [galería del edificio](https://cl.theinformationspot.com/c/barranquilla/edificio/edificio-antilia) se revisaron cuatro vistas. En las dos de Piazza Inmobiliaria se distinguen los balcones de vidrio, las franjas verticales de ventilación oscuras, la esquina del vestíbulo de doble altura, los pilares revestidos, el jardín vertical sobre el nombre, los escalones y la puerta vehicular. En las otras dos aparecen el cerramiento metálico y el juego con columpios, cubierta de colores y rodadero azul. Se modeló el jardín circular delante de la recepción y se situó el juego hacia la carrera 50.

El anuncio de la esquina indica doce pisos. [ValorTotal](https://valortotal.com.co/edificio/barranquilla/calle-102-50-15) indica ocho para esa placa. Se habían representado doce niveles equivalentes. La [vista hacia la 102](https://cdn2.infocasas.com.uy/repo/img/672bf8d07f99a_infocdn__gr-venta-apartamento-villa-santos-1730934719-9043-5340jpeg.jpeg) permite ahora cotejar el remate de Antilia con las otras dos torres. El [directorio](https://valortotal.com.co/edificio/barranquilla/calle-102-50-15) especifica 33 apartamentos en ocho pisos y sitúa los edificios vecinos de 50-56 y 49E-89 a 40 y 60 m. Las distancias coinciden con el orden en la foto.

### Acceso y juegos desde cuatro ángulos

La [primera imagen de Piazza Inmobiliaria](https://lh5.googleusercontent.com/p/AF1QipN2wMEtU95jpr0YnjjjZxSiwRgIjJRFvgeBmtM-=w640-k-no) reúne el jardín circular, el pórtico y el límite de la zona de juegos. El [segundo ángulo de la entrada](https://lh5.googleusercontent.com/p/AF1QipPX1-8V-zGd_SwD8GbDNyjgK1MwWDoaqy5dx0Gc=w144-h144-k-no-p) despeja la fachada sobre el jardín vertical. Mirando hacia la entrada se ven primero las ventanas altas entre dos machones de piedra y después el balcón de vidrio. Antes esos dos vanos estaban invertidos. Los paños entre los pilares, las rejillas del costado, el pedestal de las letras y los peldaños se ajustaron a ambas perspectivas. Los ángulos de las fotos fijan el orden y la posición relativa de los elementos de la base. Las repeticiones altas y los límites de la rampa son aproximaciones.

El [ángulo hacia la reja](https://lh5.googleusercontent.com/p/AF1QipNn4P6xDh1fBjTdBL3Y-XMcPsFdifpma350vlo_=w144-h144-k-no-p) y la [contratoma hacia el edificio](https://lh5.googleusercontent.com/p/AF1QipNr68DP-jRmL8p7_odAxAvHR1Tn4oOItwJKfE7k=w144-h144-k-no-p) permiten colocar el rodadero y los columpios a ambos lados de la casita. Se corrigió el sentido de la viga para que los columpios queden hacia la reja, con la escalera en el costado opuesto. Se añadieron los peldaños, los apoyos de distintos colores, el pasamanos y la curvatura del remate azul. El recinto se mantiene en la carrera 50 por su relación con el ventanal lateral en la toma de la recepción. Las fotos pequeñas de los juegos permiten reconocer las formas. Su posición exacta, tono, dimensiones y cierre posterior siguen siendo estimaciones.

| Cámara | Foto de la galería | Puntos | Error cuadrático medio |
| --- | --- | ---: | ---: |
| [Recepción](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-antilia&vista=recepcion) | 1 · 640 × 480 | 29 | 6,92 px |
| [Jardín vertical](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-antilia&vista=jardin) | 5 · 144 × 144 | 16 | 3,37 px |
| [Rodadero](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-antilia&vista=rodadero) | 3 · 144 × 144 | 16 | 2,91 px |
| [Columpios](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-antilia&vista=columpios) | 4 · 144 × 144 | 11 | 5,76 px |

La prueba `node source/barranquilla/norte/prueba_antilia102.mjs` proyecta las 72 marcas con las mallas y el relieve del juego en ambos niveles de detalle. Busca una cara a menos de 36 cm del punto, incluso si queda detrás de una reja, y comprueba por separado que el centro del rótulo esté despejado desde la llegada. Verifica el centro de cada una de las seis vistas de Antilia también en 390 × 844 y 16∶9. Se excluyen la vía, otros edificios y el arbolado municipal.

### Altura desde la calle 103

La [cámara de Equus](villaEquus.md) se ajustó sin usar Antilia como referencia de altura. En el [balcón de la 103](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-equus&vista=balcon-103) se distinguen el paño ocre del costado, los vanos del extremo, tres columnas de balcones oscuros y un borde de cubierta blanco en las filas 283–290 de la foto. La proyección de la línea superior de Antilia en cuatro puntos de su fachada produce estas posiciones respecto del borde superior.

| Altura hipotética | Filas proyectadas |
| ---: | ---: |
| 24,96 m | 305–308 |
| 28,38 m | 296–297 |
| 31,52 m | 287 |
| 34,66 m | 277–278 |
| 37,80 m | 267–269 |

Se adoptan 31,52 m, con ocho niveles de viviendas de 3,14 m sobre un zócalo de 6,40 m. El juego usa diez alturas equivalentes por el vestíbulo de doble altura. Los doce niveles del anuncio y los ocho del directorio no permiten resolver por sí solos si se incluyen garajes, sótanos o plantas técnicas. El encaje actual depende de la cota de la calle y de la altura estimada de las otras torres. Quedan sin verificar las divisiones interiores, la continuidad de los paños hacia abajo y la plataforma tras el peto. `panoramaEquus.mjs` comprueba esta línea en ambas versiones de detalle.

### Costado hacia las dos buhardillas

La [galería de la calle 102 #50-39](https://imnobi.com/propiedades/venta/casa/barranquilla/casa-3-habitaciones-villa-santos-barranquilla-cb09705e) enlaza el frente con la vista posterior. En las fotos [1 desde el andén](https://cdn2.infocasas.com.uy/repo/img/6b1da1c68fac4_infocdn__jpre2p2ehf4fidsfwhviwuegsvrqadqvfab6he3hjpg.jpg) y [2 desde la terraza](https://cdn2.infocasas.com.uy/repo/img/6b1da1c6c4c88_infocdn__hkye6aflzajrw6pgmw4rktj4bpmzdfopwpvldxogjpg.jpg) la torre queda a la izquierda de la vivienda ofertada. En la [foto del patio](https://cdn2.infocasas.com.uy/repo/img/6b1da1c6e64bf_infocdn__q11gtrnbj6ewfohxlurpdawzl7diwd31mh0dna76jpg.jpg) se reconocen el mismo paño oscuro, la sucesión de ventanas grandes y respiraderos y la pila de balcones. La [vista hacia el corredor](https://cdn2.infocasas.com.uy/repo/img/6b1da1c6c4852_infocdn__dfkqkuhu6wrdu5eluhs3dxdw23cpy1froyke0swgjpg.jpg) permite comprobar el extremo opuesto del muro. Se dibujaron el retorno del primer paño, las juntas del revestimiento, la torre de terrazas con vidrios de color gris y los remates del costado. El último nivel visible, los vanos tapados por la casa y la franja posterior no fijan el número de plantas.

La [vista lateral](../../../dist/barranquilla/index.html?lugar=villa-antilia&vista=lateral) usa el retiro de la 102 y la [vista de patio](../../../dist/barranquilla/index.html?lugar=villa-antilia&vista=patio) se asoma por encima del muro trasero. En los [ejes de la casa](villaBuhardillas.md), las cámaras están en (−2,12, 14,317) y (5,994, −10,928). La malla del costado se repite en altura. En la prueba con las tres casas y Danges las dos direcciones nuevas alcanzaron la torre en ambas distancias de detalle. Los vértices comprobados no entraron en las plantas vecinas.

## Edificio Montearagón

La [oferta durante la construcción](https://es.scribd.com/document/71764715/CLASIFICADOSWEB1106) y la [galería del edificio](https://cl.theinformationspot.com/c/barranquilla/edificio/edificio-montearag%C3%B3n) asocian el nombre a la carrera 49C #100-103. La [segunda foto](https://lh5.googleusercontent.com/p/AF1QipPr4f13EzOR_Ca4he7ki5GnQkc_kzU95iO85VLC=w144-h144-k-no-p) muestra el frente blanco, balcones centrales retranqueados con barrotes blancos, ventanas dobles de tono verdoso y una palma a la derecha. Se usó esta foto subida al directorio como referencia del alzado. El encuadre no cubre el acceso ni la azotea. La cantidad de barrotes, el tamaño de las ventanas, el fondo, los laterales y el nivel de acceso son aproximados.

[ValorTotal en el #100-103](https://valortotal.com.co/edificio/barranquilla/carrera-49c-100-103) registra 23 apartamentos en los pisos 2 al 7 y da unos 40 m a la carrera 48 #100-78. La [ficha del #100-79](https://valortotal.com.co/edificio/barranquilla/carrera-49c-100-79) sitúa Montearagón a 20 m y la carrera 48 #100-78 a 30 m. La separación entre los centros de las plantas permite comprobar el lado de la vía.

| Trayecto | Distancia en el juego | En las fichas |
| --- | ---: | ---: |
| Montearagón a [Lanzerotti](villa47.md), planta 751892510 | 40,4 m | 40 m |
| Montearagón a la planta vecina 751892507 | 21,8 m | 20 m |
| Planta 751892507 a Lanzerotti | 33,9 m | 30 m |

El [marcador actual de Montearagón](https://www.google.com/maps/search/?api=1&query=Edificio+Montearagon+Barranquilla&query_place_id=ChIJde2NIOYt9I4RX6GTbMUMqEg) dio 36, 45, 79 y 67 m desde (−3710, −1062), (−3738, −1128), (−3698, −1015) y (−3675, −1103). Por mínimos cuadrados cae en torno a (−3739, −1082,9), dentro de 751892504. La planta presenta una cara a la carrera de unos 15,12 m y fondo de 24,9 m, con un estrechamiento por la derecha.

La asignación inicial seguía el punto 11,0101029, −74,8341643 del directorio junto al frente de la [planta 751924493](https://www.openstreetmap.org/way/751924493), adaptada de la planta 310-24535 del Distrito. Ese lado de la carrera tiene las placas pares #101-36 y #101-50. Desde allí hasta Lanzerotti hay 90,7 m. Se retiró la sustitución de esa planta y queda pendiente su identificación. Las medidas de siete pisos y 21,84 m se aplican únicamente a la 751892504.

Se probaron las perspectivas `calle` y `balcones` en Three.js. Sus rayos centrales llegan a la fachada a 23,48 y 15,41 m. Ambos ojos quedan fuera de las construcciones y a 1,25 y 1,90 m del borde de las calzadas. La segunda cámara, desde el separador, aproxima el ángulo de la foto. La palma y el otro árbol se apoyan en sus respectivas cotas de suelo. Falta contrastar su altura y el aspecto de la vegetación en el navegador.

## Conjunto Trifamiliar Palmagua

La [Resolución 0026 de 2011 del Distrito](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/08/res-0026-2011.pdf#page=2) y el [sitio del alojamiento](https://palmagua.com/) coinciden en la entrada por la calle 110. El registro de conjunto del mapa da otra dirección sobre la carrera 50. El acceso propio sustituye el portón genérico de la residencia 707107805 y mira hacia la calle 110.

La [primera foto de la galería](https://cl.theinformationspot.com/c/barranquilla/edificio-de-apartamentos/palmagua) permite leer tres filas de ventanas de arco rebajado sobre la planta de acceso, ojos de buey con lamas, dos balcones a la izquierda, alero, muro blanco, puertas de barrotes y palmas alineadas. El marcador 11.014141, −74.8388628 está ante la misma cara del bloque. Se modeló ese frente. El [cotejo con la galería de Palmagua](villaPalmagua.md) sitúa la piscina en L bajo esa esquina y permite reconocer la puerta lateral de la carrera 50, los arcos, el comedor exterior y las jardineras. El fondo, el extremo posterior y el tejado siguen siendo aproximados.

## Geometría y comprobación

Los identificadores, vías y plantas proceden de [OpenStreetMap y sus colaboradores](https://www.openstreetmap.org/copyright), ODbL. La antigua planta 24535 se adaptó de la [capa 310 de Catastro distrital de Barranquilla](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310), CC BY-SA 4.0, según la geometría incluida en el proyecto. Cada destino reemplaza un solo cuerpo del inventario.

En la prueba aislada con el relieve y las mallas del juego se verificaron la pertenencia de cada anclaje a su huella, las matrices finitas, la vista frontal y la visibilidad del rótulo de Antilia desde la cámara. Los dos grados de detalle generan 349 y 876 instancias en Antilia, 26 y 80 en Montearagón, 387 y 557 en Palmagua. La fotografía no cubre las caras ocultas ni permite certificar medidas a escala.

# Conjunto de la Antigua Aduana · Vía 40 n.º 36-135, Barranquilla

Se reconstruyen seis piezas de exterior, entre la carrera 50 y la Vía 40. La [Corporación Luis Eduardo Nieto Arteta](https://www.clena.org/conservacion-de-patrimonio/) identifica los edificios patrimoniales y la [Cámara de Comercio](https://www.camarabaq.org.co/estacion-montoya-tranvia/) documenta la restauración de ambas estaciones. La [planta del conjunto de CLENA](https://clena.org/statics/wf/images/Planta-General.webp), publicada en [Alquiler de espacios](https://clena.org/alquiler-de-espacios/), distingue las plazas, el parqueadero, la galería longitudinal, Montoya, el Tranvía, las Caballerizas y la locomotora.

## Plantas contrastadas

La [capa municipal 310](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) delimita construcciones. Se revisó además la [capa de unidades 305](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305) en el rectángulo geográfico de longitudes −74,7797782 a −74,77853378 y latitudes 10,98790399 a 10,98992903, con estado_unidad_construccion=1. Solo se solicitaron geometría, objectid, planta_ubicacion y tipo_planta. La comparación usa intersección sobre unión de polígonos proyectados en el juego. La última columna mide coincidencia de la planta con el catastro, sin evaluar el aspecto exterior.

|Piezas|Construcción 310|Unidades 305 de referencia|Área modelada|Coincidencia|
|---|---|---|---:|---:|
|1–3 · Aduana y dos alas|6504|13383, 13640|2.374,83 m²|99,87 %|
|4 · Montoya|7351|13500, 13639|240,05 m²|99,93 %|
|5 · Estación del Tranvía|7352|13501, 13641|107,02 m²|99,81 %|
|6 · Caballerizas y paso estrecho|7495, 7353, 7354, 7355 y 7356|13502–13510|266,12 m²|99,87 %|

La unidad 13640 registra por separado los 940 m² del edificio principal de la Aduana. Su contorno está incluido en la unidad 13383, que abarca también ambas alas. Las dos unidades aparecen como primer piso. El número de registros superpuestos no equivale al número de plantas. La capa 310 indica dos niveles para 6504 y las fotos muestran dos en el cuerpo central y uno en las alas. El mismo criterio distingue las dos plantas visibles de las estaciones aunque las unidades de Montoya figuren en el primer piso. Los niveles de las Caballerizas se agrupan dentro de un volumen simplificado con un paso cubierto más bajo.

La adaptación de los contornos municipales utiliza datos de la Gerencia de Gestión Catastral de Barranquilla bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), conforme a la [Resolución GGCD-004-2025, art. 9](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/03/gaceta-1150.pdf#page=9). El apoyo vial, los nombres y las referencias del entorno proceden de © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL.

## Vistas que guiaron la reconstrucción

- En la [plaza de la Aduana](https://clena.org/locaciones/plaza-de-la-aduana/), la [panorámica de CLENA](https://clena.org/statics/wf/images/hero-plaza-aduana.webp), la [vista centrada](https://commons.wikimedia.org/wiki/File:Antigua_Aduana_de_Barranquilla.jpg) y la [vista oblicua](https://commons.wikimedia.org/wiki/File:Barranquilla_Aduana.jpg) permiten contar 15 ejes, con un vano central y siete a cada lado. Se modelan 15 arcos rebajados con intradós, 16 apoyos, el acceso retirado, los bancos, la balaustrada blanca, los toldos y el frontón con el nombre corto. La [vía OSM del edificio](https://www.openstreetmap.org/way/681681889) documenta cubierta plana. Se modeló la losa por detrás del pretil.
- En la carrera 50 la [vista de fachada](https://commons.wikimedia.org/wiki/File:Fachada_antigua_Aduana_cra_50_Barranquilla.jpg) y el [detalle del acceso](https://commons.wikimedia.org/wiki/File:Barranquilla_Edificio_Administraci%C3%B3n_Aduana.jpg) muestran el pórtico de cuatro columnas, el tramo blanco estriado, las pilastras, los vanos inferiores alternados y el frontón con la inscripción larga. La bandera sale en el nivel cercano.
- En [Montoya, vista de calle](https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_Montoya_Barranquilla.jpg), la cubierta roja tiene un hastial central. Se representan cinco vanos altos, tres balcones, carpintería turquesa y la marquesina corrida bajo el rótulo. El [otro lado](https://commons.wikimedia.org/wiki/File:Barranquilla_Estaci%C3%B3n_Montoya.jpg) presenta tres vanos altos y chaflán. Se contrastaron con la [plaza de Montoya de CLENA](https://clena.org/locaciones/plaza-de-la-estacion-montoya/) y su [panorámica](https://clena.org/statics/wf/images/hero-plaza-montoya.webp).
- La [estación del Tranvía](https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_del_Tranv%C3%ADa_Barranquilla.jpg) tiene dos pares de vanos y balcones, cornisa con reja y cartela bajo el balcón izquierdo. La [plaza de la locomotora](https://commons.wikimedia.org/wiki/File:Barranquilla_plaza_de_la_locomotora.jpg) muestra el tren sobre una plataforma junto a las Caballerizas. [Visit Barranquilla](https://visit.barranquilla.gov.co/planes/la-aduana) confirma este punto del recorrido.
- La [planta de plaza de CLENA](https://clena.org/statics/wf/images/plaza-aduana.webp) difiere del trazado de la [vía de servicio OSM 1061368322](https://www.openstreetmap.org/way/1061368322). El pavimento se recorta en ambos márgenes para no enterrar ese acceso ni interferir con los vehículos. Los adoquines, faroles y jardineras se adaptan al espacio disponible. El resto de plazas se contrastó con el [recinto OSM](https://www.openstreetmap.org/way/552458302) y la [planta de Montoya](https://clena.org/statics/wf/images/plaza-montoya.webp).

La geometría, las texturas y los rótulos son propios. Las imágenes y los planos se consultaron como referencias y no se distribuyen con el modelo. Las alturas, el despiece exacto de las cubiertas, la ornamentación, los colores, las fachadas secundarias, la posición del tren, los bancos, las zonas ajardinadas y los tramos sin fotos de las alas son aproximaciones. La cubierta del frente principal alcanza 14,78 m en el frontón. El asta de la bandera llega a 18,09 m. El modelo es exterior. Las colisiones usan las plantas completas, incluido el frente porticado. La locomotora y el mobiliario son visuales.

## Integración y pruebas

En la distribución inspeccionada, hitos.js contiene una Aduana centrada en [2284,1244] con un bloque de 81,2 m y un círculo de exclusión de 32 m. El nuevo edificio principal mide 53,3 m de fachada y su centro es [2310,04, 1283,565]. Se debe desactivar la entrada del antiguo modelo en la generación de hitos de entorno.js y su exclusión circular. El destino se conserva. El generador nuevo necesita buenavista.js en la misma ruta.

- En geografia.js, registrar el array complejoAduana en conjuntos bajo aduana. En lotes() omitir las ocho vías OSM que el conjunto sustituye, 111665901, 111665904, 681681888, 681681889, 709853580, 782270178, 782270179 y 782270180. Conservar 782270181, el CAI y las demás construcciones.
- En fachadas.js, importar crearAduana de aduana.js e incorporar aduana:crearAduana(T) al registro de modelos singulares.
- Los siguientes encuadres usan coordenadas de mundo y ángulos en radianes. El signo de la elevación sigue la convención del juego.

|Destino|Referencia OSM|x|z|Rumbo|Elevación|
|---|---:|---:|---:|---:|---:|
|Aduana, 15 arcos|681681889|2348|1257,9|−2,1803|−0,097|
|Aduana, pórtico de carrera 50|681681889|2272,1|1309,2|0,9616|−0,102|
|Estación Montoya|111665901|2211,7|1168,8|1,0421|−0,212|
|Estación del Tranvía|709853580|2212|1155|0,606|−0,16|
|Locomotora de la plaza|Sin identificador de nodo propio|2225,3|1097,2|−2,468|−0,079|

Se comprobaron los seis anillos, todos válidos y horarios, sin solapamientos de área entre ellos. Se proyectaron a planta los triángulos de los dos niveles de detalle. Ninguno invade la calzada o las demás construcciones OSM una vez retiradas las ocho sustituciones. Se contrastaron también las capas de complemento y torres. Los seis modelos generan en total 31.887 triángulos de cerca y 14.058 a distancia. Se comprobaron posiciones, normales y longitudes de los atributos de textura. La vista de las estaciones, el tren y ambas fachadas de la Aduana se probó en Chrome con el mobiliario del juego.

# Villa Santos · Los Alcatraces, Villa Sofía y Bahamas

El módulo `alamedaCasas.js` integra `villaSofia.js` y abarca seis huellas en tres recintos. Se mantienen las plantas de OpenStreetMap y se separan los pabellones de los cerramientos y las porterías. Se conservan los accesos públicos por las calles y carreras del juego. Los portones y los tramos de reja tienen su propio límite de colisión.

## Evidencia por edificio

| Destino | Recinto | Planta | Elementos diferenciados | Pendiente |
|---|---|---|---|---|
| villa-alcatraces | [814815364](https://www.openstreetmap.org/way/814815364) | [751615045](https://www.openstreetmap.org/way/751615045) | Pabellón transversal de cuatro pisos con quiebre posterior. Testero probable visto desde Villa Sofía | Frontal, testero completo y cubierta |
| villa-alcatraces | 814815364 | [751615046](https://www.openstreetmap.org/way/751615046) | Ala larga de cuatro niveles con retranqueo de 4,7 m hacia la calle 98A | Acceso, alzados y posición del jardín |
| villa-sofia-98b | [814815365](https://www.openstreetmap.org/way/814815365) | [751625243](https://www.openstreetmap.org/way/751625243) | Hilera de dos plantas, hastiales blancos, ventanas verdes, reja y caseta de teja roja | Extremos, patio posterior, dimensiones y placa legible |
| villa-sofia-98b | 814815365 | [751625244](https://www.openstreetmap.org/way/751625244) | Cuerpo corto girado hacia la curva, con dos plantas en los datos del juego | Uso de esta pieza, frente y cubierta |
| villa-bahamas | [814815362](https://www.openstreetmap.org/way/814815362) | [751607561](https://www.openstreetmap.org/way/751607561) | Cuatro niveles, testero junto a la carrera 50 y saliente posterior largo | Frente, materiales y número de placa |
| villa-bahamas | 814815362 | [751607562](https://www.openstreetmap.org/way/751607562) | Cuatro niveles y dos salientes posteriores distintos | Entrada, frente, materiales y cubierta |

La [comparación de las fotos con la planta](villaSofia.md) explica las correcciones en Villa Sofía y Los Alcatraces. Solo la hilera principal de Villa Sofía cuenta con una fotografía propia del frente. En Los Alcatraces hay una foto de la ventana tomada desde el interior y una probable vista del testero. En Bahamas las texturas, los colores, las puertas, los balcones, las rejas y las letras son interpretaciones. Una [fotografía del barrio publicada por El Heraldo](https://www.elheraldo.co/local/2012/10/15/continuan-apagones-en-villa-santos-85522/) en octubre de 2012 sirve únicamente de referencia del sector. En [la imagen de Villa Santos](https://www.elheraldo.co/resizer/v2/FJKZJGEWDZE7TLOONNNJHUOZXA.jpg?auth=4d7736eeb58ccb69d10e1c28c7cbf15ae93b882ae06ce210792bf5ee91579fc4&height=386&quality=70&smart=true&width=760) se observan tejas rojas, estuco crema, tonos ocre, molduras sobre los vanos inferiores, balcones y rejas oscuras. El pie de la foto no identifica ninguno de estos tres conjuntos. La imagen permanece en la publicación original.

## Los Alcatraces

El [directorio del conjunto](https://edirectorio.net/empresa/conjunto-residencial-los-alcatraces) coincide con [la ubicación cartográfica](https://mapcarta.com/es/W814815364) de la calle 98A 49D-25. El [anuncio que identifica al edificio por nombre](https://rentola.co.com/listings/apartamento-en-arriendo-edificio-los-alcatraces-cl-98a-riomar-barranquilla-atlantico-colombia-p20cbc2) coincide en barrio, área y descripción con la [ficha 483 de Piazza Inmobiliaria](https://www.piazzainmobiliaria.com/apartamento-en-arriendo-en-barranquilla-en-villa-santos-483). Esta última menciona árboles de gran porte dentro del conjunto y a su alrededor. La [ficha de Ciencuadras](https://www.ciencuadras.com/inmueble/apartamento-en-arriendo-en-villa-santos-barranquilla-3852884) añade recepción y zonas verdes. Se interpretan las jardineras y la caseta dentro del linde con la 98A.

## Villa Sofía

La [Resolución 0122 de 2010](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/09/res-0122-2010.pdf#page=2) identifica el conjunto de la calle 98B 49D-18. En la red vial del juego el tramo inmediato del costado occidental figura como calle 98C. Se usa la dirección del registro. La [vista de calle en Evendo](https://evendo.com/locations/colombia/barranquilla/villa-santos/landmark/villa-sofia) muestra dos plantas y permite situar la caseta delante de la hilera. El bloque claro que asoma al fondo está en otro plano. Se descarta aplicar los cuatro niveles de [ValorTotal](https://valortotal.com.co/edificio/barranquilla/conjunto-villa-sofia) a esa hilera porque la ficha da la dirección de la parcela vecina. Falta identificar la función del cuerpo menor.

## Unidad Residencial Bahamas

El nombre y la posición proceden del polígono del juego. Se respeta la estimación de acceso desde la carrera 49E. Se mantiene la alineación de los dos cuerpos sobre la calle 98A y sus diferentes longitudes. Falta confirmar la dirección en una segunda fuente.

## Comprobaciones

Las seis coordenadas de anclaje se verificaron con las huellas y la cota del juego. Las cámaras están libres a pie. En los tres encuadres los rayos del modelo de cerca alcanzan el frente y dejan visible al menos un rótulo. El control de las esquinas de las piezas frente al borde de las calzadas cercanas dio una holgura mínima aproximada de un metro. Se muestrearon 6.000 puntos del perímetro de colisión de Los Alcatraces, 6.400 de Villa Sofía y 5.200 de Bahamas. Los 17.600 quedaron dentro de sus parcelas, fuera de las huellas de los edificios. Estas pruebas geométricas no validan los parecidos ni los accesos reales.

Contornos e identificadores de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright), según la cartografía del juego. En Bahamas y Los Alcatraces se emplean alturas visuales de 3,12 m por planta. Se dispone de una prueba de mallas en `source/barranquilla/norte/prueba_conjuntos_norte.mjs`.

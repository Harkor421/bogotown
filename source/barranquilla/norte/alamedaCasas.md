# Villa Santos · Los Alcatraces, Villa Sofía y Bahamas

El módulo `alamedaCasas.js` abarca seis huellas en tres recintos. Se mantienen las plantas de OpenStreetMap y se separan los pabellones de los cerramientos y las porterías. Se conservan los accesos públicos por las calles y carreras del juego. Los portones y los tramos de reja tienen su propio límite de colisión.

## Evidencia por edificio

| Destino | Recinto | Planta | Elementos diferenciados | Pendiente |
|---|---|---|---|---|
| villa-alcatraces | [814815364](https://www.openstreetmap.org/way/814815364) | [751615045](https://www.openstreetmap.org/way/751615045) | Pabellón transversal de cuatro pisos y quiebre posterior hacia el patio | Frontal y cubierta |
| villa-alcatraces | 814815364 | [751615046](https://www.openstreetmap.org/way/751615046) | Ala larga de cuatro niveles con retranqueo de 4,7 m hacia la calle 98A | Acceso, alzados y posición del jardín |
| villa-sofia-98b | [814815365](https://www.openstreetmap.org/way/814815365) | [751625243](https://www.openstreetmap.org/way/751625243) | Pabellón de 43 m, con escalón de unos dos metros en el extremo de la carrera 49D | Asignación de los cuatro niveles, composición de los vanos y acceso |
| villa-sofia-98b | 814815365 | [751625244](https://www.openstreetmap.org/way/751625244) | Cuerpo corto girado hacia la curva, con dos plantas en los datos del juego | Uso de esta pieza, frente y cubierta |
| villa-bahamas | [814815362](https://www.openstreetmap.org/way/814815362) | [751607561](https://www.openstreetmap.org/way/751607561) | Cuatro niveles, testero junto a la carrera 50 y saliente posterior largo | Frente, materiales y número de placa |
| villa-bahamas | 814815362 | [751607562](https://www.openstreetmap.org/way/751607562) | Cuatro niveles y dos salientes posteriores distintos | Entrada, frente, materiales y cubierta |

Las seis piezas conservan **referencia parcial**. Falta una fotografía exterior identificada de cada inmueble. Las texturas, los colores, las puertas, los balcones, las rejas y las letras de orientación son interpretaciones. Una [fotografía del barrio publicada por El Heraldo](https://www.elheraldo.co/local/2012/10/15/continuan-apagones-en-villa-santos-85522/) en octubre de 2012 sirve únicamente de referencia del sector. En [la imagen de Villa Santos](https://www.elheraldo.co/resizer/v2/FJKZJGEWDZE7TLOONNNJHUOZXA.jpg?auth=4d7736eeb58ccb69d10e1c28c7cbf15ae93b882ae06ce210792bf5ee91579fc4&height=386&quality=70&smart=true&width=760) se observan tejas rojas, estuco crema, tonos ocre, molduras sobre los vanos inferiores, balcones y rejas oscuras. El pie de la foto no identifica ninguno de estos tres conjuntos. La imagen permanece en la publicación original.

## Los Alcatraces

El [directorio del conjunto](https://edirectorio.net/empresa/conjunto-residencial-los-alcatraces) coincide con [la ubicación cartográfica](https://mapcarta.com/es/W814815364) de la calle 98A 49D-25. El [anuncio que identifica al edificio por nombre](https://rentola.co.com/listings/apartamento-en-arriendo-edificio-los-alcatraces-cl-98a-riomar-barranquilla-atlantico-colombia-p20cbc2) coincide en barrio, área y descripción con la [ficha 483 de Piazza Inmobiliaria](https://www.piazzainmobiliaria.com/apartamento-en-arriendo-en-barranquilla-en-villa-santos-483). Esta última menciona árboles de gran porte dentro del conjunto y a su alrededor. La [ficha de Ciencuadras](https://www.ciencuadras.com/inmueble/apartamento-en-arriendo-en-villa-santos-barranquilla-3852884) añade recepción y zonas verdes. Se interpretan las jardineras y la caseta dentro del linde con la 98A.

## Villa Sofía

La [Resolución 0122 de 2010](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/09/res-0122-2010.pdf#page=2) identifica el conjunto de la calle 98B 49D-18. En la red vial del juego el tramo inmediato del costado occidental figura como calle 98C. Se usa la placa del registro y se coloca la cámara sobre esa vía vecina. Queda por verificar la correspondencia y la posición exacta del portón. La [ficha del conjunto en ValorTotal](https://valortotal.com.co/edificio/barranquilla/conjunto-villa-sofia) registra cuatro niveles y 18 apartamentos. Aplicar esa altura al cuerpo mayor es una hipótesis. Se mantiene la menor altura del otro pabellón.

## Unidad Residencial Bahamas

El nombre y la posición proceden del polígono del juego. Se respeta la estimación de acceso desde la carrera 49E. Se mantiene la alineación de los dos cuerpos sobre la calle 98A y sus diferentes longitudes. Falta confirmar la dirección en una segunda fuente.

## Comprobaciones

Las seis coordenadas de anclaje se verificaron con las huellas y la cota del juego. Las cámaras están libres a pie. En los tres encuadres los rayos del modelo de cerca alcanzan el frente y dejan visible al menos un rótulo. Los centros de las piezas y los nueve árboles quedan dentro de sus recintos. Se contrastaron las esquinas de las cajas con el borde de las calzadas cercanas. En el muestreo la holgura mínima fue de aproximadamente un metro. Se muestrearon también 6.000 puntos del perímetro de colisión de Los Alcatraces, 6.800 de Villa Sofía y 5.200 de Bahamas. Tras retranquear la reja occidental de Bahamas, los 18.000 quedaron dentro de sus parcelas sin entrar en las huellas de los edificios. Las pruebas de geometría no verifican los parecidos ni los accesos reales.

Contornos e identificadores de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright), según la cartografía del juego. Alturas visuales de 3,12 m por planta. Se dispone de una prueba de mallas en `source/barranquilla/norte/prueba_conjuntos_norte.mjs`.

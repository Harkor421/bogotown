# Brizo · piscina, corredor cubierto y terraza oriental

La [fotografía de la terraza](https://cdn2.infocasas.com.uy/repo/img/69df98c1c2e85_infocdn__30647-0-79652862jpeg.jpeg) procede del [anuncio 193633532](https://www.fincaraiz.com.co/apartamento-en-arriendo-en-altos-de-riomar-barranquilla/193633532). El anuncio redirige al listado tras su retirada. El archivo fotográfico permitió comparar la plazoleta con la [vista desde el lado de la pérgola](https://images.trvl-media.com/lodging/35000000/34760000/34758300/34758245/39978a53.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575) y la [placa de la calle 99 #58-46](https://images.trvl-media.com/lodging/35000000/34760000/34758300/34758245/2b89a128.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575). La foto de la terraza muestra las jardineras trapezoidales con bordes oscuros, la pérgola, los dos testeros de ladrillo de Brizo y las dos torres blancas de Bonavista a la izquierda. El código genera sus propias geometrías y texturas.

## Situación de la cámara

La posición compatible con las tres torres está en el balcón de [682830845](https://www.openstreetmap.org/way/682830845) que mira a Bonavista. El balcón de la [otra fotografía](buenaDos.md#vista-del-reverso-desde-un-balcón-de-brizo) queda en un piso más alto. Se conservan ambas vistas. Para comparar con los 750 × 1000 píxeles de la nueva toma se usó una cámara de prueba en (X, Z) = (−2733,63, −1950,21), a 12,429 m sobre la cota de la torre, con rumbo 1,364 rad desde el norte y 0,128 rad de inclinación hacia abajo. Se estimó una distancia focal de 395 píxeles y se situó el centro óptico en (375, 500). Se proyectaron los vértices superiores de las huellas con las alturas del juego.

| Punto de control | Fotografía, u y v | Proyección, u y v |
| --- | --- | --- |
| Brizo 682830844, borde izquierdo del primer testero | 375, 223 | 374, 229 |
| Borde derecho del primer testero | 420, 210 | 415, 216 |
| Borde izquierdo del segundo testero | 471, 221 | 458, 213 |
| Borde derecho del segundo testero | 513, 211 | 505, 199 |
| Bonavista 682489583, esquina izquierda del testero | 250, 324 | 257, 314 |
| Esquina derecha de la misma torre | 357, 339 | 356, 336 |
| Bonavista 682826418, esquina superior de la fachada hacia la piscina | 223, 224 | 216, 208 |

La cámara interactiva `?idioma=es&lugar=buena-brizzo&vista=piscina` ajusta su encuadre al navegador. La fila de cada borde en pantalla depende de la proporción del teléfono y del campo visual. Las diferencias que recoge la tabla impiden usar la toma como una medición exacta.

## Qué se distingue a cada lado

**Junto a la torre del centro** se ve el corredor de postes metálicos y listones de cubierta, paralelo al vaso rectangular. El extremo derecho de la cubierta está por delante del zócalo de ladrillo. Los cuatro asientos oscuros quedan entre ese zócalo y la cabecera de la piscina. El modelo estima 34,22 × 11,23 m para la lámina, con centro en (−2694,35, −1974,99). Las medidas se aproximaron trazando las visuales desde el balcón hasta el nivel del patio. Las esquinas fuera del encuadre, las bancas bajo el techo y el número de listones se estimaron. El borde del agua y el muro bajo con asientos tienen colisiones propias. Hay un paso libre de obstáculos por el corredor y otro hasta el agua.

**A la derecha del testero de Brizo** se ven las jardineras bajas, el adoquín y el cerramiento delante de vehículos en la calle. La pieza de Catastro 288809 está en esta franja. Su centro cae en (−2660,2, −1932,3). Si se levanta el contorno completo 6,24 m sobre la rasante, los vértices superiores se proyectan entre las columnas 521 y 594 y las filas 479 y 495. Taparían la calle y parte del primer piso de la construcción del fondo. En la foto sigue visible esa línea del fondo y el adoquinado continúa hacia un pequeño borde vegetal. Hay una diferencia de unos 38 píxeles entre el patio y la cubierta hipotética en el punto (−2664,78, −1931,90), mayor que los errores de los controles.

Se sustituye el volumen genérico por el acabado abierto y las tres jardineras del extremo. `buena-brizo-patio` conserva un anclaje propio, separado de las tres torres. El registro de dos niveles del catastro no establece sus cotas respecto al patio. Se desconoce qué ocupa el subsuelo, si hay una estructura inferior y dónde termina exactamente la plataforma. La imagen solo respalda la superficie visible desde el balcón. La pérgola está en otra posición, al lado del agua.

**Detrás del vaso** se ve el costado del [salón de Bonavista](buenaAnexos.md). El volumen de dos niveles sobre [682830839](https://www.openstreetmap.org/way/682830839) se proyecta entre las columnas 234 y 321. La imagen muestra aproximadamente las columnas 248 a 338, entre la primera torre blanca y el testero de ladrillo. Se distingue un núcleo de escalera oscuro bajo una cubierta clara, una celosía vertical y dos ranuras horizontales. El alzado de este costado se corrigió conservando la posición y los 7,48 m del modelo anterior. La distribución exacta de tramos y peldaños es interpretativa. Sigue faltando una vista cercana de su frente hacia la piscina de Bonavista. El pequeño tramo azul visible detrás del salón se conserva como parte de la otra piscina.

## Comprobaciones

En la comprobación aislada con Three.js y el terreno se midieron 48,31 m desde el balcón al agua, 39,07 m hasta los listones de la pérgola y 72,32 m hasta el adoquín de 288809. Otro rayo llega al borde de un escalón del salón de Bonavista a 80,04 m. Se probaron las proyecciones de la cámara de Brizo en 390 × 844 y 16∶9. La prueba compara el terreno y el plano del agua en 663 puntos y comprueba dos recorridos libres con radio de 77 cm. La separación mínima de la lámina respecto al terreno fue 17 cm. Los tres rayos de la calle siguen a 29,1, 25,0 y 108,7 m. El modelo de las tres torres, la plazoleta y el agua genera 3921 instancias cercanas y 1320 intermedias. La terraza oriental añade 84 y 27. El salón aporta 412 y 78.

La prueba de integración se ejecuta con `node source/barranquilla/norte/buenaFotos.mjs` desde la raíz del repositorio. Los conteos de geometría y las visuales no miden el rendimiento en un dispositivo real.

Plantas de [OpenStreetMap y sus colaboradores](https://www.openstreetmap.org/copyright) y registro de [Catastro](../catastro/CATASTRO.md).

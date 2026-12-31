# Villa Santos desde la tribuna y la carrera 49D

Las cinco huellas están en la celda `-14005`. El recorrido enlaza las [vistas del patinódromo](villaPista.md) con los [balcones de Mykonos y Skorpio](villaPareja.md). Se documentan vistas de detalle. Los puntos de visita miran a la parte fotografiada de los edificios. Se conservan los accesos existentes de los conjuntos.

## Detrás de las gradas

En la [toma aérea publicada por Alejandro Char](https://pbs.twimg.com/media/Df2glTSWkAAwALE.jpg) se ve un bloque de color crema entre el armazón de la cubierta y la carrera 51. La [foto de El Heraldo](https://cloudfront-us-east-1.images.arcpublishing.com/elheraldoco/D2ZGCNC6ZVDO7AZPCSRVBPKRMI.jpg) permite distinguir los paños retranqueados y sus retornos. La [vista cenital de la Alcaldía](https://barranquilla.gov.co/wp-content/uploads/2018/11/1dji_0032.jpg) sitúa la misma esquina bajo la cubierta, frente al acceso del parque.

La silueta escalonada coincide con los doce vértices de [751602086](https://www.openstreetmap.org/way/751602086). El modelo `villa-park-tribuna` recoge los cinco paños, el nicho de las terrazas, el remate salmón y las ventanas de distintas proporciones. Los seis niveles y la altura hasta el remate son estimaciones. No se ven por completo el primer piso, las otras fachadas ni las áreas comunes.

El [perímetro de Park 100](https://www.openstreetmap.org/way/732229807) contiene esta planta y la 751585036. La [noticia sobre la calle 100 con carrera 51](https://www.elheraldo.co/local/2013/11/15/trancones-por-cambios-viales-en-obras-de-51b-132343/) y el [registro de la calle 100 #49D-134](https://edirectorio.net/empresa/edificio-park-100) sirven para ubicar el conjunto. La foto no identifica la torre por nombre ni permite afirmar que todo el conjunto tiene el mismo acabado. La huella 751585036 queda pendiente.

## La curva al lado de la 49D

La [foto desde el balcón](https://cdn2.infocasas.com.uy/repo/img/682de8e278eb4_infocdn__ysp6dwcbdxvwdnvupykh6xekmixgqth20jdamihnjpg.jpg) del [anuncio 192424508](https://www.fincaraiz.com.co/apartamento-en-venta-en-villa-santos-barranquilla/192424508) permite seguir la curva y la fila de casas hasta la calle transversal. La torre de luces, el borde de la pista y los bloques de la 49C sirven de referencias. La toma cenital de la Alcaldía y la foto de Alejandro Char permiten distinguir las dos primeras cubiertas. La imagen del anuncio se emplea únicamente para contrastar elementos visibles.

| Vista | Huella | Qué se distingue en la foto |
| --- | --- | --- |
| `villa-recta-gris` | [751602073](https://www.openstreetmap.org/way/751602073) | Casa al lado de la piscina. Cubierta gris de dos aguas, muros blancos, ventanas oscuras y terraza hacia la pista. |
| `villa-recta-ventana` | [751602072](https://www.openstreetmap.org/way/751602072) | Tras un jardín aparece una franja horizontal negra, otra abertura alta de tono rojizo y una cubierta plana. |
| `villa-curva-49d` | [751625248](https://www.openstreetmap.org/way/751625248) | Edificio blanco más alto que la casa, con ventanas oscuras superpuestas, un paño lateral de balcones y un pequeño cuerpo de cubierta. |
| `villa-obra-49d` | [751585164](https://www.openstreetmap.org/way/751585164) | En primer término hay una losa en L, huecos de un nivel inferior y refuerzos verdosos sobre el hormigón. Se representa ese estado de obra. No se ha verificado si sigue igual. |

Se hizo una segunda comprobación de perspectiva usando el sistema local del patinódromo. La cámara de prueba se situó en `u = 65, v = 90`, cerca de la posición usada en la ficha de Mykonos, con ángulo horizontal de 0,37 radianes respecto al eje −v y focal de 458 píxeles para una foto de 1.000 píxeles de ancho. La posición y la focal son aproximadas.

| Referencia | Abscisa estimada en la imagen | Proyección del modelo |
| --- | ---: | ---: |
| Torre de luces de la curva | 135 | 149 |
| Cubierta gris | 0–100 | −30–86 |
| Casa de la ventana horizontal | 190–270 | 194–265 |
| Bloque blanco | 275–345 | 275–349 |
| Estructura de hormigón | 310–560 | 334–588 |
| Centro de Skorpio | 470 | 478 |
| Centro de Mykonos | 640 | 647 |

Los intervalos reflejan los extremos de las plantas proyectadas, sin ajustar la cámara a cada edificio. Las alturas, los números de pisos, las ventanas de los costados ocultos y los accesos a la calle 99 siguen siendo aproximaciones. No se asignan placas individuales ni se han reproducido interiores.

## Comprobación en el juego

Cada vista sustituye una huella. En la prueba de conjuntos, cada centro debe quedar dentro de un solo polígono y las cámaras deben quedar libres del cerramiento deportivo. `node source/barranquilla/norte/prueba_conjuntos_norte.mjs` permite comprobar las vistas y el presupuesto de instancias al integrar los cinco destinos. El módulo no descarga fotografías durante el juego.

La vista lejana sigue el cuerpo principal de las dos piezas altas. En Park 100 llega a 17,88 m y en la curva de la 49D a 12,57 m. Los remates de la vista próxima alcanzan 20,10 y 14,40 m, respectivamente. Son medidas de juego, pendientes de levantamiento.

## Contraste desde la curva de la 49D

La [fotografía de El Heraldo del 22 de abril de 2018](https://www.elheraldo.co/deportes/2018/04/22/el-ovalo-del-nuevo-patinodromo-comienza-a-vestirse-de-gala-485316/) permite ver el lado opuesto a la primera referencia de la tribuna y más detalle de la casa junto al patio. El [encaje con la recta](villaPista.md) se comprobó además con las vistas de junio y noviembre de 2018 y la foto de 2022 de la Alcaldía. No se utilizan fotografías como texturas.

* [Retornos de Park 100](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-park-tribuna&vista=retornos), huella 751602086. Se distinguen ranuras y vanos de diferente ancho al girar cada paño, un paño mayor sobre el remate claro y bajantes en las esquinas. Se añadieron al modelo sin mover los cinco paños principales. La secuencia se prolongó en las plantas bajas ocultas por las gradas, con una distribución estimada. La altura anterior se mantiene porque el techo de la foto de obra no da una referencia de nivel fiable.
* [Jardín junto a la recta](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-recta-gris&vista=jardin), huella 751602073. Se distinguen las dos aguas, dos hileras de huecos oscuros y cajas bajo algunos vanos. Se retiró el balcón continuo que atravesaba ese lado. El extremo con terraza se estima a partir de la vista desde Mykonos, que muestra un estado distinto. El toldo azul se ve también en la toma cenital de noviembre de 2018. Se agrupó el arbolado junto al muro y se ajustó la plataforma para respetar el lindero de la piscina contigua. La forma de los equipos, el número de vanos tras las plantas, la vigencia del toldo y la altura de cada nivel están pendientes de comprobación. Se mantienen los tres niveles del inventario, aunque solo se reconocen dos filas de ventanas desde este lado.

## Comprobación de la torre de luces desde el balcón

El [contraste con las dos curvas](villaPista.md) sitúa el eje de la torre de la 49D en u = 32,45 y v = −21,56, frente a los 30,21 y −20,15 anteriores. En el ajuste horizontal original de la tabla la torre pasa de la columna 133 a la 149. La diferencia de 14 píxeles se conserva explícitamente. Se da prioridad a la posición de la base respecto al límite de la pista en la vista cenital.

La prueba `prueba_curvaVilla.mjs` hace otra comprobación en tres dimensiones a partir de los tejados de las casas, la obra y los dos edificios altos. Se ajustó la cámara dejando fuera los dos puntos del poste. Se estima u = 68,42, v = 92,57 y altura 20,60 m sobre el óvalo, con focal de 444,77 píxeles para la foto de 1000 × 750. La proyección de la luz superior cae en (146, 325) frente a (135, 316) en la foto. El extremo bajo cae en (154, 420) frente a (138, 415). Es una orientación aproximada y no identifica el apartamento desde donde se hizo la toma. Se verificó la línea de visión del reflector en los dos niveles de detalle.

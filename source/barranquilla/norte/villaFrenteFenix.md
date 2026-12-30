# Villa Santos · Dos hileras frente al edificio Fénix

Las casas se ubican entre las carreras 51 y 51B, al costado del retorno de la 51, a una cuadra de Alkosto. La [vista desde Fénix](https://cdn2.infocasas.com.uy/repo/img/6aed4a1178f01_infocdn__gr-apartaestudio-villasantos-buen-1791490849-7294-8387jpeg.jpeg) es la última fotografía del [anuncio de Imnobi](https://imnobi.com/propiedades/arriendo/apartaestudio/barranquilla/apartaestudio-1-habitacion-villa-santos-barranquilla-08827502). [Foto 13 en la galería](https://wsrv.nl/?output=webp&q=80&url=cdn2.infocasas.com.uy%2Frepo%2Fimg%2F6aed4a1178f01_infocdn__gr-apartaestudio-villasantos-buen-1791490849-7294-8387jpeg.jpeg&w=3840&we=). El anuncio identifica la torre de la carrera 51 #96A-79. La [ficha de Fénix](villaFenix.md) contrasta su dirección y su planta. La placa pertenece a la torre. No se ha determinado el nombre del conjunto, la dirección de cada casa ni si comparten una sola administración.

La fotografía sirvió para trazar las formas y ajustar la perspectiva. No se incluye en la distribución del juego. Las plantas, los centros y la red vial se tomaron del mapa del proyecto, con datos de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL.

## Qué se distingue en la foto

En primer plano se ve una reja blanca de barrotes sobre un zócalo. Un pasillo de baldosa rojiza atraviesa la primera fila. A la derecha del pasillo se reconocen el ventanal oscuro de la planta baja, las jardineras claras, el voladizo blanco del segundo nivel y el vano horizontal de celosía. La segunda fila se distingue por la separación entre las cubiertas y la franja de vanos bajo el alero. Al fondo quedan la vía dividida, la tienda de Alkosto y el edificio ocre del otro lado.

| Huella | Centro X / Z (m) | Respaldo para el modelo |
| --- | --- | --- |
| [674131132](https://www.openstreetmap.org/way/674131132) | −3105,3 / −1168,8 | Vista parcial del frente a la derecha del pasaje. El vano de lamas, la jardinera, el ventanal y el muro que sobresale del techo se ven en la foto. La mitad derecha queda tapada. |
| [674131133](https://www.openstreetmap.org/way/674131133) | −3118,4 / −1174,9 | Cubierta, esquina blanca y parte del vano superior a la izquierda. Los árboles tapan la entrada. |
| [674131134](https://www.openstreetmap.org/way/674131134) | −3100 / −1178,3 | Cubierta posterior derecha y ventanas altas sobre el patio. El frente hacia la 51B queda fuera de vista. |
| [674131135](https://www.openstreetmap.org/way/674131135) | −3113,2 / −1184,7 | Cubierta posterior izquierda y parte del muro bajo el alero. Dos niveles probables por la elevación de la cumbrera. No hay conteo propio de pisos en el inventario. |
| [674131279](https://www.openstreetmap.org/way/674131279) | −3088 / −1160,6 | Planta de dos niveles al lado del retorno. Está fuera del encuadre. Se conserva como aproximación por planta. |
| [674131280](https://www.openstreetmap.org/way/674131280) | −3081,7 / −1169,1 | Planta de dos niveles al fondo. En el borde derecho de la foto coincide el arranque de otra cubierta. El fragmento resulta insuficiente para atribuirle el alzado. |

Las cuatro primeras forman el destino `villa-casas-frente-fenix`. Se mantuvieron las separaciones y orientaciones individuales, el cobertizo pequeño sobre el pasillo y las dos filas de tejados grises con nervaduras y remate claro. Se estimaron el material, los colores, la escala de cada vano, los peldaños, los árboles y la modulación de puertas y rejas. Los dos módulos por frente no representan un recuento de unidades privadas. La repetición en los paños tapados y en la cara opuesta es una interpretación. No hay información del interior.

Las dos últimas se agrupan por separado como `villa-casas-curva-51`. Su fondo, ancho y posición se obtuvieron de sus propias plantas. La disposición por pares y los dos niveles son compatibles con la hilera contigua. Se usa esa hilera para estimar los alzados y la inclinación del tejado. Ninguna de estas dos fachadas se contabiliza como fotografiada. Se omiten las piezas 674131130 y 674131131 del lado de la calle 98, ocultas tras las copas.

## Comprobación de la altura

Con la cámara estimada en X −3138,26 / Z −1135,78, 17,62 m sobre la cota de la torre, la trayectoria del pasillo y la separación de las cumbreras coinciden aproximadamente con la imagen de 979 × 734 píxeles. El ángulo vertical es de 66,94° y el rumbo de 0,211 radianes. La proyección de las cumbreras de 674131135 y 674131134 queda respectivamente a 441 y 439 píxeles del borde superior. Las dos de delante se proyectan a 471 y 469. La zona observada del tejado posterior izquierdo se sitúa alrededor de 440–460. Con la altura genérica de 3,33 m el centro de esa cubierta quedaría hacia 478 y detrás de la primera. Se estiman 6,93 m de altura hasta la cumbrera para las seis piezas. Es un ajuste visual a una sola imagen con relieve aproximado.

## Vistas y prueba aislada

- `?idioma=es&lugar=villa-casas-frente-fenix` abre el frente de la carrera 51. Añadir `&vista=fenix` para el encuadre de la fotografía, `&vista=reja` para el pasillo y `&vista=segunda-fila` para las cubiertas desde la 51B.
- `?idioma=es&lugar=villa-casas-curva-51` muestra el segundo par desde el retorno.

Con Three.js, el taller urbano y el relieve del proyecto se comprobaron las seis correspondencias de planta, matrices y colores finitos. Las vistas cercanas produjeron 814 y 396 instancias, y las lejanas 341 y 134. Al muestrear 9680 esquinas de cajas de las mallas cercanas no se detectaron invasiones de otras plantas o de las vías cartografiadas. La vegetación detallada se genera por separado. Los rayos de las llegadas a ambas hileras y los de Fénix, Clinialergias y Essencell siguieron alcanzando su edificio en la escena de prueba. En la vista panorámica desde Fénix las casas quedan abajo a la derecha, como en la foto. No se midió rendimiento en teléfono.

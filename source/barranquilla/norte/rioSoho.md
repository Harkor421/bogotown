# SOHO 53 en Altos de Riomar

Se usaron la [ficha de Hábitat PCI](https://www.habitatpci.com/inmueble/soho-53/) y la [foto de la entrada y los primeros pisos](https://www.habitatpci.com/wp-content/uploads/2019/01/proyectos-soho-53-miniatura-001.jpg). La identificación coincide con la [resolución de propiedad horizontal del Distrito](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/09/res-0280-2010.pdf#page=2) en la carrera 53 #91-132 y con el [punto del edificio](https://www.waze.com/es-419/live-map/directions/co/atlantico/barranquilla/edificio-soho-53?to=place.ChIJmSytDbIt9I4RBKF9YU2wOOk).

El destino `riomar-soho-53` ocupa la [planta 674225221](https://www.openstreetmap.org/way/674225221) del inventario. El lado hacia la carrera tiene unos 12,4 m. Se conservaron la planta de colisión y el acceso de la visita a pie.

## Contraste de la torre completa

La [fotografía de la torre](https://pics.nuroa.com/apartaestudio_en_arriendo_en_altos_de_riomar_cod_a105749_6800000733863780977.jpg) aparece en el anuncio A105749 de la [galería de Nuroa](https://www.nuroa.com.co/arriendo/arriendo-apartaestudios-terraza-barranquilla-riomar). Se lee SOHO 53 junto a la escalera. A la izquierda coinciden el rótulo de la [clínica del 91-150](rioClinica53.md) y el costado probable de [Mar del Plata](rioEsquinasBosques.md) de la calle 94. Se consultó la imagen para ajustar los volúmenes. No se distribuye con el juego.

La [vista del frente](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-soho-53&vista=frente) muestra la escalera sobre el semisótano, la puerta, el rótulo, la reja clara, el perfil muy oscuro de la izquierda y dos cuerpos verticales claros. Se recrearon las cinco parejas de balcones con cristal azul y los retornos hasta la pared, el paño estrecho de la derecha, la [galería bajo la visera](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-soho-53&vista=galeria) y el [acceso](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-soho-53&vista=placa). La pendiente de la pasarela y las dimensiones de las piezas se estimaron sobre el terreno del juego. El semisótano se representó sin excavar el terreno.

Hábitat PCI indica seis pisos y menciona aparte el semisótano y la terraza cubierta con jacuzzi. Se mantienen el acceso y cinco niveles de balcones, 20,08 m hasta la cubierta principal y 22,61 m hasta el ala alta de la visera. El cierre de vidrio superior se interpreta como borde de la terraza. La foto no permite determinar qué zonas tienen cerramiento detrás de esas barandas. Se estiman la posición del jacuzzi y la distribución de la azotea. Siguen sin contrastar el fondo, las fachadas laterales completas y el interior.

## Comprobación

El ajuste usa 640 por 480 píxeles, origen en la esquina superior izquierda, sin datos de lente. La vista está a unos 1,08 m sobre el terreno del juego y tiene 88,585° de campo vertical. Es una aproximación de cámara baja. La línea de fuga del perfil izquierdo no es exacta. La esquina alta de ese lado se desvía unos 27 px.

| Punto | Foto | Modelo |
| --- | --- | --- |
| Placa de SOHO 53 | 270, 403 | 280, 406 |
| Esquina del balcón central inferior | 346, 340 | 347, 342 |
| Esquina del balcón central intermedio | 337, 201 | 337, 197 |
| Borde de la terraza central | 325, 107 | 331, 107 |
| Galería lateral superior | 385, 92 | 380, 91 |
| Encuentro de la cornisa y el perfil de la clínica | 149, 329 | 139, 338 |
| Fin de la banda ocre tras la clínica | 62, 320 | 66, 314 |
| Ventana horizontal tras la clínica | 30, 344 | 35, 332 |

`node source/barranquilla/norte/prueba_rioSoho.mjs` revisa trece puntos en los tres modelos. El error cuadrático medio es de 7,445 px y el máximo de 13,59 px en esta selección. También comprueba los rayos desde las cuatro vistas nuevas, las instancias, el despeje respecto a las demás plantas y la distancia al tramo de la carrera 53. El conjunto de vértices queda al menos a 1,64 m de su calzada. Sin árboles del entorno ni tráfico. SOHO pasa de 350 instancias a 721 en el modo de detalle.

Plantas y ejes de la vía © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright).

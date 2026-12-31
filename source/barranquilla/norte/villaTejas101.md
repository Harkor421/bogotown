# La hilera de la 101 y el costado de la torre

Una [fotografía de la terraza en la calle 100](https://cdn2.infocasas.com.uy/repo/img/6a972e2fdef58_infocdn__gr-venta-de-apartamento-pent-hous-1785377008-108-2137jpeg.jpeg) muestra la hilera de tejas entre las carreras 49C y 49D, delante de una pared blanca con equipos de aire acondicionado. La imagen es la novena de la [galería del apartamento de Villa Santos en Imnobi](https://imnobi.com/propiedades/venta/apartamento/barranquilla/apartamento-3-habitaciones-villa-santos-barranquilla-6d8e4118). La [foto 28 de la terraza](https://cdn2.infocasas.com.uy/repo/img/6a972e3db77c8_infocdn__gr-venta-de-apartamento-pent-hous-1785377062-6011-6321jpeg.jpeg) aporta otra referencia del horizonte. Las fotos se consultaron como referencias visuales. El juego dibuja las piezas con geometría propia.

## Vistas en el juego

- [Panorámica del parque desde Sunset 100](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-49c-101-larga&vista=parque)
- [Costado de la torre blanca](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-49c-101-larga&vista=sunset)
- [Esquina de la carrera 49C](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-49c-cruce-101&vista=sunset)
- [Tejas hasta la carrera 49D](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-101-pareada&vista=sunset)

## Posición de la cámara

El ajuste inicial usa como referencias las cuatro esquinas de la cubierta de 751585035, el remate y la base de Piacenza, y dos esquinas de la hilera. Se estimó una cámara en Sunset 100 en (−3628,735, −1029,224), 34,819 m sobre la cota del centro (−3619,9, −1016,9), rumbo −0,162 rad, inclinación 0,062 rad y campo vertical de 53,892°. La raíz del promedio de los errores cuadrados de proyección, con menor peso para los tres controles menos claros, es de unos 12 píxeles sobre 768 × 576. El residuo es del ajuste con esas ocho referencias, sin un control externo. Además de la panorámica original hay tres encuadres de 30° desde el mismo punto. El juego amplía el campo vertical para mantener el ancho de la foto en una pantalla angosta. Tras modelar la baranda se adelantó la cámara 84 cm al exterior de la terraza para despejar la visual de las casas, como en la foto sin antepecho. El ojo actual está en (−3629,49 / −1029,592). La posición es aproximada y no identifica la unidad anunciada.

Los aleros siguen una alineación casi continua. El eje local arranca en (−3686,9, −1085) y sigue la calle 101 hasta la 49D. El frente más cercano proyecta su esquina en (36, 505), el entrante de 751924482 en (161, 460) y el final del tramo en (282, 424). Los valores de la tabla corresponden al borde orientado hacia la 101 y se expresan en píxeles horizontales. Las medianeras apenas se perciben.

| Huella | Frente en la foto | Evidencia de conjunto y límites |
|---|---:|---|
| 751924486 | 36–147 | Se distinguen las dos alas con teja naranja, el segundo piso claro y vegetación alta en el antejardín. El mapa indica tres plantas. Se conserva un remate de tercer piso retranqueado con tamaño y posición estimados. |
| 751924482 | 161–183 | El alero y el paño oscuro superior siguen el retiro del frente. Dos plantas probables. El balcón y su antepecho se estiman. |
| 751924485 | 192–226 | La cubierta mantiene la altura de la hilera. Se estiman dos plantas y se deja abierto el entrante lateral de la planta. |
| 751924483 | 226–261 | Continúan los faldones sobre paredes claras, con un árbol delante. Dos niveles en el mapa. |
| 751924484 | 261–282 | Se distingue el giro de la última cubierta junto a la 49D. El retorno queda oculto por el arbolado. Dos niveles en el mapa. |

Se ven tramos de reja entre apoyos rojizos. La dirección común del cierre y la vegetación proceden de la foto. La posición de cada paso, las hojas de las puertas, la distribución de vanos, las especies de los árboles y la separación exacta de las cubiertas son aproximaciones. La continuidad visual de las cinco casas no acredita que constituyan una sola copropiedad.

## Torre 751924491

El costado largo de la planta ofrece una correspondencia probable. Su esquina alta cae en (124, 347), cerca del extremo blanco de la imagen en (125, 349). La planta 751924492 se proyecta más a la izquierda y los brazos del patio de 751924489 tendrían otra orientación. Se conservan la pared clara, las ventanas pequeñas en hileras, las ménsulas y equipos, los huecos más anchos y oscuros de la última franja y un remate sobre la terraza. En esa toma, la cara que da a la carrera 49C, la entrada, el pie del muro y la mitad izquierda quedan fuera de campo o tras los tejados. Se repite el módulo de ventanas donde faltan datos.

La altura del paño se aproxima a 25 m al proyectar el extremo alto sobre el costado con el relieve del juego. Se simulan ocho niveles equivalentes de 3,12 m y un pequeño remate técnico. Falta una vista frontal y el conteo oficial de pisos. Se registra el nivel **detalle** para el lateral y se deja `pisosJuego` en cero. No se asignó un nombre comercial.

El [testero y el costado opuesto desde el patio de la 49D](villaPatio49D.md) se han podido comparar después con la foto de Sales 18116. Se conserva el encuadre desde la terraza de la 100 y se añade `vista=testero-49d`.

## Cartografía y prueba inicial

Las plantas, las alturas iniciales y las vías son de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright). Se conservan los identificadores y los enlaces de [las 28 huellas](villaEntreCarreras.md). La revisión añadió cinco colisiones estrechas en los cerramientos y tres cámaras. Se comprobaron en ambos grados de detalle las 65 direcciones de cámara sobre las mallas de las 28 huellas, incluidas las tres tomas lejanas con un alcance de 165 m. La prueba aislada usa el relieve y no incluye los obstáculos exteriores a esta manzana.

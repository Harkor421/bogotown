# Santillana · Piscina, cancha y juegos

## Referencias del lugar

La [ficha del inmueble 3652 de Davivienda](https://bienesalalcancedetodos.davivienda.com/inmuebles-de-vivienda/apartamentos-000000003652) identifica Santillana Club House, torre 1, calle 99 #56-48 de Barranquilla. En la ficha figura Altos del Limonar. El inventario del juego agrupa este predio con Buenavista. Las dos fotografías de los espacios comunes llevan la fecha 24 de abril de 2026.

- [Desde el vaso de niños](https://davivienda-bienes-cms.s3.us-east-1.amazonaws.com/19_Piscina_3652_00862081ac.jpg) se ven el perfil curvo del vaso mayor, el jacuzzi circular, la separación de piedra, las escaleras, las juntas de color gris, la pérgola de dos aguas sobre madera, dos sillas, el cerramiento blanco y la cancha azul en alto. La zona infantil queda a la izquierda de la cancha en esa vista.
- [Desde los juegos](https://davivienda-bienes-cms.s3.us-east-1.amazonaws.com/17_Zona_infantil_3652_3391d37747.jpg) se ve la cara opuesta. La malla azul queda a la izquierda, los toboganes azul y rojo y el túnel naranja delante de la pérgola, y la vía interior junto a las torres a la derecha. Al fondo se distingue un balcón blanco. Los arcos sobre la cuarta fila de terrazas y las cornisas de las torres coinciden con las [fotos históricas](patiosNorte.md). En las vistas recientes los muros son beige claro.
- La [planta general de Marval](https://image1.slideserve.com/1937231/slide6-l.jpg) confirma las dos torres hacia la 57, la piscina hacia la 56 y la cancha al fondo hacia la 98. En el dibujo los juegos se interponen entre la piscina y la cancha. Las dos fotografías sitúan los juegos a un lado, cerca de la vía interior. Se siguió la disposición fotografiada.

## Correspondencias y límites

El [contorno de Santillana](https://www.openstreetmap.org/way/677562762) y las dos torres [682947251](https://www.openstreetmap.org/way/682947251) y [682947250](https://www.openstreetmap.org/way/682947250) conservan su ubicación. Se actualizó el color de los dos cuerpos. En el [pabellón 682947248](https://www.openstreetmap.org/way/682947248) se añadió un nivel con balcón y baranda abierta orientado hacia la piscina. La foto solo muestra parte de este cuerpo y la asociación se apoya también en la posición de la piscina en el plano. La forma del tejado, las ventanas laterales y el frente a la calle se estiman.

El registro municipal `cat_-11007_32378` de `complemento.bin` mide unos 9,25 × 17,52 m. Su orientación y posición en el extremo de la franja de la carrera 56 corresponden a la cancha sobre plataforma. La cámara `buena-santillana-piscina` se ancla a esta única huella. Los dos pisos del dato original no permiten identificar el uso del espacio bajo la cancha. Se conserva el registro de origen y se modela solamente lo visible desde el patio. La altura de la plataforma, la profundidad del zócalo, las marcas de la pista, los contornos de los vasos, las distancias, los materiales y el mobiliario son estimados. No se atribuyen fotos de exteriores a interiores ni se sirven imágenes de terceros en el juego.

## Comprobaciones en el juego

- La ladera original cruza el agua y tiene una diferencia de varios metros entre la calle y la vía privada. La malla de dos metros toma como referencia el centro del patio. El ajuste afecta a 286 vértices. El terreno desciende bajo el basamento de la cancha. Se compararon 81.737 muestras de las calzadas, hasta 2,5 m adicionales en la carrera 56 y 1,5 m en la vía interna. El cambio máximo de altura fue inferior a 0,2 mm. La entrada de adoquines se estrecha al lado de la curva.
- Se muestreó el solado cada 4 cm. El agua queda por encima del suelo del juego y la cámara a pie queda fuera de las colisiones. El contorno de cada vaso sirve para pintarlo y para bloquear el paso. Se verificaron puntos interiores de los tres vasos, la cancha y dos pasillos secos.
- Con las mallas de Three.js y un lienzo de prueba se contaron 478 y 913 instancias para el patio, 151 y 321 para los pabellones y 1037 y 3240 para las torres, en detalle intermedio y cercano. Las tres cámaras tienen geometría al frente y el rótulo de la portería queda visible. Estas pruebas no miden el rendimiento gráfico de un teléfono.

En el visor, «Desde los juegos» abre la toma inversa hacia los dos toboganes, el balancín y la pérgola. Se conserva la franja de adoquines hasta la cámara. «Terraza de las piscinas» mira hacia la cancha. Se pueden comparar ambas tomas con las dos fotografías del 24 de abril. El inventario indica cero plantas residenciales para esta cancha y 4,8 m de altura desde el patio al remate de la malla.

## Cancha y juegos en la galería de Bienco

La misma [oferta 126821 de Santillana](https://co.inmuebles.eu.org/propiedad/1279301-apartamento-en-arriendo-en-buenavista-barranquilla) aporta dos vistas próximas. Se conservaron las ubicaciones de los juegos, el volumen de la cancha, los tres vasos y los dos encuadres existentes.

- En el [costado de los juegos](https://cdn2.infocasas.com.uy/repo/img/6a4bc421e1f30_infocdn__126821-1-1782262267-21jpg.jpg) se distinguen paneles amarillos y azules, almenas amarillas, cubierta roja, escalones y apoyos azules. Se agregaron los paneles y el perfil de las torres. Los motivos pequeños, los letreros de las piezas y la distribución de los juegos al otro lado no se han identificado con precisión.
- En la [fotografía de la cancha](https://cdn2.infocasas.com.uy/repo/img/6a4bc422202e0_infocdn__126821-1-1782262268-22jpg.jpg) se ven el suelo azul con bandas verde oscuro, líneas amarillas y blancas superpuestas, zócalo oscuro, aro y portería. Se pintó una sola superficie con las curvas y se conservó la malla en relieve. Las líneas y su desgaste son aproximaciones. El fondo de la imagen no identifica el acceso al conjunto.
- [Vista desde la cancha](../../../dist/barranquilla/index.html?idioma=es&lugar=buena-santillana&vista=cancha). El ojo se sitúa a 1,58 m sobre las líneas del juego. La cámara pertenece al destino de las torres. Al salir se vuelve a la entrada, sin colocar al jugador sobre el basamento. La prueba está descrita en [la ficha de las torres](patiosNorte.md).

Las fotografías de los juegos y la cancha se atribuyen al patio común. No son fotos de la caseta o del frente de las torres.

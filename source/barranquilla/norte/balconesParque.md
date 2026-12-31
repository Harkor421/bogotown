# Balcones del Parque · Calle 99A #52-160

El [conjunto 683336617](https://www.openstreetmap.org/way/683336617) queda entre el parque de raquetas y los centros comerciales de Buenavista. La llegada de `buena-balcones` se conserva sobre la calle. Las nuevas vistas comparan el acceso interior, el jardín y la torre que queda al fondo. El juego dibuja la arquitectura sin descargar las imágenes.

| Planta de OpenStreetMap | Parte visible en las fotos | Alcance |
| --- | --- | --- |
| [683336615](https://www.openstreetmap.org/way/683336615) | Torre próxima, cara larga, vestíbulo con nombre sobre vidrio, patio, galería, basamento y sendero lateral | Frente del edificio y detalles de la planta baja. Se desconoce el aspecto de la portería en la calle. |
| [683336616](https://www.openstreetmap.org/way/683336616) | Testero, retorno hacia el patio, cubierta en perspectiva y tres hileras de huecos bajo el paño de ladrillo | Detalle del propio edificio. Quedan pendientes su puerta y el frente opuesto. |

## Dos tomas del mismo patio

- [Nicasia, ficha 9395585](https://inmobiliarianicasia.com/get-pdf/9395585) y [foto del vestíbulo en WASI](https://images.wasi.co/inmuebles/b_balcones_del_parque_apartament_1755468720-9139_3753.jpeg). Se lee el nombre del conjunto en las puertas y se distinguen dos tiradores, la viga de ladrillo sobre el vano, la junta clara, el paramento interior oscuro, el piso de dos tonos y el patio limitado por muretes. A la izquierda continúa una cubierta delgada. Las ventanas sobre la puerta forman una banda clara vertical. Los balcones tienen antepechos enteros de tono arena y remates oscuros.
- [Fotografía del jardín de Danila Barrios](https://staticw.s3.amazonaws.com/inmuebles/b_apartamento_ph_duplex_buenavis_1607041408-6524_9268.jpg), procedente de la [ficha 3155469](https://danilabarriosasesor.com/apartamento-venta-altos-del-parque-barranquilla/3155469). El anuncio se retiró y la URL de la imagen puede fallar. La copia indexada de 555 × 416 conserva las bandas blancas y la firma vertical. Se distinguen el vano alargado en el basamento, el cerramiento de vidrio con vegetación por detrás y un sendero claro entre setos. Se repiten el marco de entrada, los antepechos claros y la relación entre la torre de primer plano y los montantes de la otra. El título comercial alude a Altos del Parque. La correspondencia se sostiene en la arquitectura y la proyección de ambas plantas.

## Colocación y límites

Se mantienen los centros en (−3142,7, −1544,8) y (−3133,8, −1607,4) y los giros de −1,818 y −2,447 radianes. En los ejes de la primera torre el centro de la segunda queda a 62,87 m hacia la izquierda y 6,69 m hacia el patio. Con la cámara del vestíbulo los tres vértices altos del segundo bloque se proyectan alrededor de (115,22), (161,28) y (197,127). En la fotografía están en (116,21), (167,30) y (198,126). Como comprobación, al trasladar el mismo encuadre al lado opuesto de la segunda torre, las cuatro esquinas altas de la primera quedan por encima del borde superior. Por ello el vestíbulo se asigna a la 615. El rótulo del acceso vial sigue siendo una ayuda de navegación estimada.

[ValorTotal](https://valortotal.com.co/edificio/barranquilla/conjunto-balcones-del-parque) registra 21 pisos y apartamentos distribuidos en 20. Se mantienen 20 bandas sobre la base y 64,47 m de cuerpo en ambos volúmenes. La modulación permite acomodar la galería elevada de la 615. La altura de la plataforma sobre el jardín, 1,48 m, la profundidad del recibidor y la curva de las zonas verdes se estimaron a partir de las dos imágenes. Las caras ocultas comparten el ritmo de ventanas visible. El tramo de sendero se limita a lo que rodea la plataforma. Sus pasos quedan libres de los sólidos añadidos para el zócalo y el vestíbulo. Se visita la plataforma desde las cámaras. Quedan pendientes el trazado completo de la circulación dentro del conjunto y la distribución de las viviendas.

## Vistas y prueba

| Enlace | Referencias en 555 × 416 píxeles | Error cuadrático medio de reproyección |
| --- | --- | --- |
| [Vestíbulo de ladrillo](../../../dist/barranquilla/index.html?idioma=es&lugar=buena-balcones&vista=vestibulo) | 23 puntos del acceso, el patio, las ventanas y el testero de la otra torre | 6,95 px |
| [Jardín y testero](../../../dist/barranquilla/index.html?idioma=es&lugar=buena-balcones&vista=sendero) | 14 puntos de los dos edificios y el jardín | 9,77 px |
| [Puertas de vidrio](../../../dist/barranquilla/index.html?idioma=es&lugar=buena-balcones&vista=cristal) | Acercamiento frontal adicional para ver el rótulo y los tiradores en pantalla estrecha | Vista de inspección |

`node source/barranquilla/norte/prueba_balconesParque.mjs` comprueba las proyecciones con Three.js, el primer objeto que corta cada rayo, la llegada, las colisiones y los dos niveles de detalle. La prueba también comprueba la visibilidad de la puerta en proporciones 390 × 844 y 844 × 390. Los errores miden el encaje de los hitos seleccionados en las fotos. Se desconoce la distancia focal original y el recorte aplicado por cada anunciante.

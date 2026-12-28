# Villa Santos · Calle 102, calle 106 y carrera 49D

Las fotos se consultaron para dibujar volúmenes, vanos y texturas de color. El juego no descarga ni redistribuye las fotos. Cada destino enlaza a su referencia. Los interiores, fondos y elementos fuera del encuadre siguen siendo aproximaciones. La ubicación corresponde a las huellas de OpenStreetMap y a la cartografía distrital de construcción, capa 310.

## Quintas de Bellavista

El [acceso en la carrera 49D 106-17](https://www.waze.com/es/live-map/directions/co/atlantico/barranquilla/quintas-de-bellavista?to=place.ChIJh7ABPlAs9I4RyliQHS2r7bw) corresponde al polígono OSM 814812906. Una [ficha clasificada en Quintas de Bellavista](https://www.fincaraiz.com.co/casa-en-venta-en-villa-santos-barranquilla/192957627) muestra [una hilera de viviendas](https://cdn2.infocasas.com.uy/repo/img/68f147ee803ae_infocdn__gr89698620251007022159jpeg.jpeg). Se distinguen cuerpos salmón con cubierta a dos aguas y ventana pequeña, balcón lateral de obra con ranura, canaleta blanca, puerta de madera, andén de terracota y jardín. El anuncio describe dos niveles. [Otra ficha del conjunto](https://www.metrocuadrado.com/inmueble/venta-casa-barranquilla-villa-santos-4-habitaciones-3-banos-2-garajes/23048-M6737487) menciona tres niveles.

Se conservan los centros de las 93 piezas registradas en el motor, incluidas dependencias y partes adosadas. Su número no permite deducir cuántas familias o casas tiene el conjunto. Se orientan por hileras hacia las vías internas y se respeta la pendiente en cada centro. Los seis grupos distritales 26147, 26148 y 26280 a 26283 señalan tres niveles en el bloque. Se retranquea el tercero en las piezas individuales con altura conocida. El módulo de la foto se extiende por analogía a las demás. La reja y el diseño de la portería se estiman sobre la vía de ingreso, sin afirmar que sean una copia exacta. El mapa indica «Casa de referencia».

## Soho 102

La [Resolución 0019 de 2011 del Distrito](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/08/res-0019-2011.pdf#page=2) identifica el edificio de la calle 102 49E-89 como Soho 102. La [fotografía de la fachada](https://cdn2.infocasas.com.uy/repo/img/698b61d41f14b_infocdn__142b4e42-da18-41fc-b7cd-fb6c3a87b947.jpeg) también muestra «SOHO 102» sobre la piedra oscura. Así se resuelve el nombre incorrecto «Soho 52» en el polígono residencial 1244655616. Se modelan las dos bandas centrales de balcones de vidrio azul, el frente escalonado de la derecha, el acceso con escalera bajo la marquesina y la jardinera entre palmas. La copa del árbol oculta parte del ala izquierda, cuya distribución es estimada. Huella OSM 848500329 y construcción 41468 con doce pisos.

## Santa Teresita del Niño Jesús

La [Arquidiócesis de Barranquilla](https://arquidiocesisbaq.org/directorio-parroquial/) ubica la parroquia en la calle 106 49C-28. La [vista desde la calle](https://i0.wp.com/agendacolombia.com/wp-content/uploads/2022/08/santa-teresita-barranquilla.jpg?resize=768%2C480&ssl=1) muestra la doble puerta, el relieve blanco del arco, la retícula del ventanal, la curva superior con cruz, los escalones, la placa a la derecha y una rejilla lateral. El modelo usa tramos para la curva y deja la vidriera sin figuras. La nave trasera se simplifica. Huella OSM 751942757 frente a la calzada oriental y registro distrital 287639.

## Gran Logia Nacional de Colombia

La [sede de la carrera 49E 102-30](https://granlogianacionaldecolombia.co/) se reconoce en su [fotografía frontal](https://granlogianacionaldecolombia.com/Images/GLNC03.jpeg) y en una [vista de la Secretaría de Cultura](https://x.com/SecCulturaBaq/status/1575561548659331073). Las dos alas de diferente altura rodean la vidriera de color, el remate azul, la columnata lateral, el antepecho con escuadra y compás y la reja de arco con paños calados. Las piezas de color sugieren el vitral, sin reconstruir su ilustración. Se añade una placa de orientación con el nombre. Huella OSM 483867808 y predio 25731 en la capa de construcciones.

## Lanzerotti 2

No se identificó una foto frontal fiable. El enlace en el juego dice «Planos del proyecto». La [memoria de ALB](https://www.metrocuadrado.com/m2-content/microsites/proyectos/temp/lanzeroty2/ubicacion.html) documenta ladrillo a la vista, un núcleo de 32 apartamentos, dúplex arriba, 2,70 m de altura libre y piscina en cubierta. Se consultaron la [planta superior](https://www.metrocuadrado.com/m2-content/microsites/proyectos/temp/lanzeroty2/img/listGallery/plantaph.jpg) y el [apartamento B](https://www.metrocuadrado.com/m2-content/microsites/proyectos/temp/lanzeroty2/img/listGallery/tipob.jpg). Se aproximan los vanos, el podio, la barandilla y el vestíbulo entre las dos caras oblicuas.

Se usa la [huella 751892505](https://www.openstreetmap.org/way/751892505) de carrera 48 100-102, con doce niveles en el registro distrital 41626. La sala de ventas del 100-78 está en otra huella y queda intacta.

## Comprobación

Desde la raíz del proyecto, ejecutar `node source/barranquilla/norte/villaDos.mjs` con Node 20 o posterior. La prueba coteja el barrio, la vía de llegada, la altura del suelo, el registro de reemplazos y las 97 piezas individuales. Construye las instancias de las dos distancias y comprueba el paso de un rayo desde la cámara hasta el centro de un rótulo del modelo.

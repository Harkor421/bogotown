# Calle 94 desde Altos de Riomar

## Movich Buró 51

La cámara queda en la calle 94, del lado de Altos de Riomar. El [hotel](https://www.movichhotels.com/barranquilla/) identifica su entrada como calle 94 #51B-57, Riomar. Según el polígono del POT utilizado por el juego, el edificio al otro lado de la calzada pertenece a Altos del Limón. Se conserva esa distinción en la ficha. El [centro empresarial](https://property.jll.com/es-co/listings/centro-empresarial-buro-51-locales-comerciales-calle-94-51b-43) del mismo complejo usa el #51B-43. La dirección de las oficinas no reemplaza la del hotel.

El modelo abarca el [hotel](https://www.openstreetmap.org/way/405045357) y el [local de Carulla](https://www.openstreetmap.org/way/1002707828) de la carrera 51B. Son las dos únicas huellas genéricas que se ocultan. Se conserva la planta en L y se orienta el testero de piedra hacia la calle 94. La fachada frente a la carrera 51B corre bajo la piscina.

| Referencia visual | Rasgos que se reconstruyeron |
| --- | --- |
| [PC Mejía, acceso y costado de la carrera 51B](https://pcmejia.com.co/wp-content/uploads/2019/04/Hotel-Movich.jpg) y [El Heraldo, apertura en 2016](https://www.elheraldo.co/economia/2016/01/15/con-inversion-de-100-mil-millones-abre-movich-buro-51/) | Pared clara con ranura vertical, juntas y letrero oscuro, pilares de sección cuadrada, voladizo, vidrio retranqueado de doble altura, palmeras y jardineras. |
| [JLL, frente largo](https://property.jll.com/es-co/listings/centro-empresarial-buro-51-locales-comerciales-calle-94-51b-43) y [esquina](https://property.jll.com/es-co/listings/centro-empresarial-buro-51-buena-vista-oficinas-calle-94-carrera-51b) | Cuatro bandas de ventanas de oficinas detrás de lamas horizontales con bastidores verticales, zócalo comercial y cinco hileras alternas de ventanas del hotel sobre la terraza. |
| [Grupo Protemad, vista aérea del edificio](https://www.grupoprotemad.com/noticias/nuevas-instalaciones/) y [fotografía de la terraza](https://www.hotels.com/ho561231/movich-buro-51-barranquilla-colombia/) | Piscina longitudinal, baranda de vidrio, parasoles y tumbonas sobre el costado comercial. |

Las alturas de 23,46 m para la terraza y unos 43 m para la torre son estimaciones a partir de las proporciones y franjas visibles. La cara posterior, los remates técnicos, la modulación de los paños y el mobiliario se aproximaron. Los rótulos se trazan en el cliente. Ninguna foto se incorpora como textura. Se mantuvieron las colisiones del predio y el trazado vial del juego.

Las huellas provienen de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) con licencia ODbL. La base distrital de barrios y la identificación de las sucursales usan las capas existentes del proyecto.

## Descartes

- En la [galería de Marymount](https://www.marymountbq.edu.co/site/campus/) la sede de la carrera 59 #84-226 tiene fotos del patio, aula y juegos de preescolar. La galería distingue el campus de Sabanilla. No se atribuyeron sus fachadas a la sede de Riomar.
- El [anuncio de Ibiza](https://www.fincaraiz.com.co/apartamento-en-venta/191447958) muestra un conjunto de Villa Carolina, junto a Río Alto. No corresponde al [edificio de la calle 87 #53-122](https://www.waze.com/es/live-map/directions/edificio-ibiza-calle-87-53-122-barranquilla?to=place.w.186908782.1868956749.6123172).
- La [casa de la carrera 53 #91-88](https://co.inmuebles.eu.org/propiedad/10098-casa-en-arriendo-altos-de-riomar-barranquilla) aparece en la dirección buscada, pero la fotografía que se pudo verificar corresponde al interior. Una referencia escrita al ladrillo es insuficiente para reproducir la fachada.

## Verificación

Ejecutar `node source/barranquilla/norte/rioCalle.mjs` con el destino registrado en `norte.js`. La prueba comprueba barrios a ambos lados de la calle, selección de las dos huellas, acceso peatonal, matrices finitas en las dos distancias y visibilidad del rótulo a través de las mallas del sector. La proyección móvil usa un campo vertical de 59° y relación 9 a 19,5. Con el modelo inicial se contaron 1.201 instancias de cerca y 324 a distancia. El lienzo simulado no permite evaluar la tipografía ni la iluminación de un navegador real.

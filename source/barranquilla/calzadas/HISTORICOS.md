# Dos roturas históricas de calzada

La fecha es de publicación. Los dos perfiles son recreaciones a partir de fuentes de prensa. Los reportes fijan el cruce y el tipo de rotura. Ninguno aporta coordenadas del borde, escala métrica o profundidad. Los carriles y las dimensiones se estiman para la simulación. Cada fila de `huecos` indica `historico:true` y `posterior` con fecha, estado y fuente. Se activan individualmente al viajar a `?lugar=hueco-96` o `?lugar=hueco-50` y vuelven a ocultarse al viajar a otro destino. Añadir `&vehiculo=auto` inicia el recorrido con el vehículo. La malla conserva las diagonales de la rasante de 8 m y sus subdivisiones a 2 m. Los retornos más antiguos de 2019 y 2025 conservan el comportamiento anterior.

## Calle 96 con carrera 46

[El Heraldo](https://www.elheraldo.co/barranquilla/2021/08/02/molestia-por-huecos-en-distintos-puntos-de-la-ciudad-838939/) publicó la información el 3 de agosto de 2021, a las 09:11 UTC según `datePublished`. La URL y el nombre del archivo fotográfico llevan el día 2. La foto muestra una losa partida con material desprendido, una esquina comercial, un taxi que cruza hacia la derecha y un separador detrás del taxi. El reporte menciona dos huecos. Se reconstruyó solo el que se distingue en primer plano.

El rótulo de [La Barba VIP](https://labarbavip.co/) coincide con la sede de la calle 96 #46-32. La numeración distrital del juego y el punto Overture de la barbería (GERS `e7bbf74b-7182-4d90-a379-df7f319c9377`, edición 2026-12-16.0) confirman el cuadrante, con posiciones distintas dentro del sector. El cruce de dos calzadas y el sentido de circulación de calle 96 son compatibles con una cámara que mira hacia el noreste desde la salida al suroeste. La rotura aparece a la izquierda del eje de la imagen, a la derecha de quien conduce. Confianza alta en el cruce, media en este ramal y baja en los metros exactos.

Se prolonga el eje del segmento 82935 unos 6,35 m desde el cruce sur, con desplazamiento de 1,95 m hacia la derecha, sobre la salida 14972–14973. El perfil es oblicuo y quebrado. Centro del juego en (-3213,482 m, -626,388 m), aproximadamente 11,005663° N, 74,829404° O. [Caracol Radio, 22 de abril de 2024](https://caracol.com.co/2024/04/22/cierres-viales-en-barranquilla-los-sectores-intervenidos-por-operacion-tapahuecos/) incluye esta esquina en un plan de cierres por reparcheo. No hay constancia individual de finalización en esa referencia.

## Carrera 50 con calle 84

[El Heraldo, 3 de noviembre de 2014](https://www.elheraldo.co/local/2014/11/03/huecos-un-mal-que-afecta-la-movilidad-172428/) identifica este cruce en el pie de la foto `cr50cll84_16.jpg`. El archivo es de hemeroteca. Se ve la junta abierta donde la losa deprimida junto al bordillo acumula agua. Las cajas en la calzada marcan el obstáculo. La [Alcaldía de Barranquilla](https://barranquilla.gov.co/transito/cierres-parciales-por-mantenimiento-de-vias) programó intervención desde el 4 de noviembre de 2014 en la carrera 50 entre calles 84 y 85 y también en calle 84 entre carreras 49C y 50.

Se adoptó el primer tramo por la identificación principal de la carrera en el pie de foto y el ancho aparente de la calzada. El automóvil más próximo queda a la izquierda del encuadre y el bordillo a la derecha, con el vehículo orientado hacia la cámara. Si se mira hacia el tráfico actual del segmento 46342, el daño queda junto al bordillo izquierdo del conductor. Confianza alta en el cruce y la situación junto a un borde, media-baja en la elección del costado y la distancia. El sufijo 16 de la foto no acredita un número de puerta. La profundidad bajo el agua se estima.

El centro del perfil se sitúa a 15,3 m del cruce hacia la 85 y 2,49 m a la izquierda del eje. Centro del juego en (-1979,222 m, -452,497 m), aproximadamente 11,004091° N, 74,818110° O. [Zona Cero, 31 de agosto de 2025](https://prod.zonacero.com/generales/con-ampliacion-3-carriles-se-ha-mejorado-movilidad-en-5-kilometros-de-en-4-obras-en-el) confirma que finalizaron las obras de ampliación del tramo 76–87 y muestra el cruce con la 84. El juego usa en esta escena el ancho de 6 m del extracto vial. El trazado actual puede diferir del fotografiado antes de la obra.

## Alcance y controles

La foto del álbum local más próxima a la primera esquina queda a unos 847 m y la más próxima a la segunda a unos 185 m. Ninguna documenta esas calzadas. También se revisaron los reportes en carrera 26 con calle 29B y carrera 38 entre calles 35 y 36. Los indicios disponibles no bastaron para elegir el ramal y sentido de la primera o la posición del segundo en una cuadra extensa. Se excluyeron. Las fotos de prensa se consultaron como referencia y no se distribuyen.

El parche mínimo añade dos filas en `dist/barranquilla/pavimento.js`. El selector de fechas se integra aparte. Copiar la prueba junto a `source/barranquilla/calzadas/prueba.mjs` y ejecutar con Node en modo histórico activado. Los enlaces de recorrido relativos antes de añadir el selector son `?idioma=es&lugar=hueco-96&vehiculo=auto` y `?idioma=es&lugar=hueco-50&vehiculo=auto`. Acelerar sin girar. Para la vista a pie se omite el vehículo.

```sh
node source/barranquilla/calzadas/prueba.mjs
node source/barranquilla/calzadas/pruebaHistoricos.mjs
```

La segunda prueba arranca desde reposo a 12 m del daño y recorre 24 m sin tráfico con la rasante instalada. Contrasta cada vértice con la suma de cota y depresión, verifica sentido, ancho, agua y contornos de edificios, y examina cada apoyo de rueda. La prueba inicial además contrasta suspensión y velocidad con una trayectoria plana de control.

| Perfil | Vértices deprimidos | Profundidad máxima simulada | Ruedas afectadas | Descenso máximo de rueda | Descenso del chasis |
|---|---:|---:|---|---:|---:|
| Calle 96 | 7935 | 13,92 cm | Derechas | 11,61 cm | 1,43 cm |
| Carrera 50 | 5614 | 10,25 cm | Izquierdas | 9,05 cm | 1,50 cm |

La red vial y sus sentidos proceden del extracto del juego, [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright). El contraste de la barbería usa [Overture Maps Foundation](https://stac.overturemaps.org/2026-12-16.0/places/place/collection.json) y la numeración municipal de la capa 105, bajo los créditos ya incluidos en el proyecto.

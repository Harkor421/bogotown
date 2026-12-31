# Select y Bali en el borde de Buenavista

El polígono residencial 696277619 del mapa de © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) agrupa siete huellas en Palmas del Río. El rótulo colectivo de la capa original es BALI Apartamentos. La posición de la entrada de Select se puede distinguir por la piedra rotulada, la geometría de las ventanas y el cierre de la transversal 57. No hay un deslinde jurídico en el juego.

| Huella | Destino | Evidencia específica | Altura del cuerpo |
|---|---|---|---|
| 682888723 | palmas-select | Foto frontal, placa, marquesina, seto, reja y reverso aéreo | 61,31 m |
| 674921339 | palmas-select | Logias y núcleo vistos en la aérea, segundo frente aproximado | 61,31 m |
| 674921345 | palmas-bali | Paños centrales claros, ladrillo, balcones y cubierta al fondo | 49,92 m |
| 674921342 | palmas-bali | Segundo alzado hacia la 99C y remate en el extremo de la imagen | 49,92 m |
| 674921343 | palmas-bali | Correspondencia de planta y conjunto, casi enteramente oculta | 49,92 m |
| 683336619 | palmas-largo | Solo contorno en el costado de la transversal | 16 m genéricos |
| 674921341 | palmas-interior | Solo contorno en el hueco entre torres | 3,33 m genéricos |

Los dos últimos conservan la altura de sustitución, sin añadir niveles declarados, rótulo comercial, uso ni portón. La volumetría de las siete huellas respeta sus 76 vértices y se apoya en cada cota local. Se mantienen la colisión de las plantas y los volúmenes distantes. El muro rotulado y los tramos de reja tienen además colisión propia.

## Transversal 57

[Waze](https://www.waze.com/live-map/directions/co/atlantico/barranquilla/edificio-select?to=place.ChIJZR9QQrMt9I4RY658lCX-mng) sitúa Select en la transversal 57 #99-180. [Valor Total](https://valortotal.com.co/edificio/barranquilla/transversal-57-99-180) distingue dos torres de 18 pisos. La [foto de la entrada](https://http2.mlstatic.com/D_NQ_NP_935203-MCO87990435263_072025-O.webp) del [anuncio MCO-2952944930](https://apartamento.mercadolibre.com.co/MCO-2952944930-vendo-lujoso-apartamento-edificio-select-barranquilla-300-mt-sombra-_JM) muestra la placa de piedra desplazada a la derecha del carril, listones blancos delante del seto, marquesina gris, montantes en curva, machón vertical, ventanas corridas, lamas apiladas y paño lateral ocre.

El modelo reproduce esas relaciones en el cuerpo oriental. Se aplica el mismo orden de materiales a la parte no fotografiada. La repetición de huecos en el brazo izquierdo, los testeros y el ancho individual de las ventanas no están medidos. La distancia del acceso al edificio se deduce del borde de la parcela y de la proyección de la placa. El punto aproximado (−3026,093, −1878,489) reemplaza la puerta de referencia del polígono en la 57. No se dibuja otra portería ni se traslada el domicilio de Bali.

## Lado de la calle 99C

La [aérea de Aria 57 publicada por Área 4](https://area4.com.co/cdn/shop/files/MV_2403_E57_Aria_01_Aerial_V1.jpg?v=1742947579) mezcla el proyecto en primer plano con una fotografía del entorno. Solo se usan las fachadas existentes al fondo. De izquierda a derecha sirven de control las dos piezas de Allegro, las dos coronas de Palm Avenue, las logias de Select y los paños verticales de Bali. Se excluyen el edificio ilustrado de Aria y su primer plano.

[Valor Total para Bali](https://valortotal.com.co/edificio/barranquilla/conjunto-bali-apartamentos) sitúa el conjunto en la carrera 55 #99B-24 y registra 16 pisos en conjunto. El [informe de ICG de 2022](https://diariolalibertad.com/sitio/wp-content/uploads/2022/06/INFORME-22-015-RUIDO-EDIFICIO-BALI-1.pdf#page=8) identifica a Bali y Select en este sector frente a la plazoleta. La asociación de las tres torres de frente estrecho con Bali se apoya en sus plantas semejantes, la fotografía y la continuidad del recinto. El número de pisos por torre, el tono de cada vidrio, la altura en metros, los testeros y las zonas de espalda de Bali siguen siendo estimaciones. No se infieren interiores ni una dirección propia por torre.

## Cómo comprobar el ajuste

Ejecutar `node source/barranquilla/norte/palmasSelect.mjs`. La prueba controla las áreas superiores de las siete extrusiones, los niveles, las alturas, once ejes visuales y las dos calidades. Comprueba además los siguientes ajustes con las columnas y filas medidas desde la esquina superior izquierda de cada imagen.

- La vista `piedra` conserva el encuadre vertical de 418 × 500. Nueve puntos de fachada y uno de la placa dan un error cuadrático medio de unos 10,7 píxeles.
- La aérea usa 25 vértices y bases identificables de ocho huellas en 1024 × 615. El ajuste da unos 10,3 píxeles de error cuadrático medio. El ojo se fija en (−3233,282, 184,969, −2313,545), con rumbo 2,623752, inclinación 0,131861 y campo vertical 34,14 grados. En `panoramica` se suma 0,036 radianes al rumbo para que el eje central alcance Select.
- `balcones`, `franjas` y `tres` permiten inspeccionar los costados, las terrazas y los cuerpos que se ocultan entre sí. `largo` y `anexo` muestran los dos contornos de uso pendiente.

Los errores son de ajuste sobre las mismas imágenes, sin comprobación topográfica independiente. Las fotos sirven como referencia de modelado y no se copian al juego.

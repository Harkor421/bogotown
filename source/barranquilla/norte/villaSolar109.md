# Vista entre las casas de la 109

[Mirar hacia el fondo del lote](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-solar-109). El destino usa la dirección del solar. **El #49E-57 corresponde al lote abierto**. Los dos edificios que se ven a través de él pertenecen a predios distintos. Las identificaciones son probables y la evidencia se limita a una parte de cada alzado.

## Referencia visual

[Inmobiliaria Nicasia, publicación 3506200 de Ciencuadras](https://www.ciencuadras.com/inmueble/lote-en-venta-en-villa-santos-barranquilla-3506200) anuncia 469,08 m² en la calle 109 #49E-57 de Villa Santos, código 171998-9520508. La [fotografía del solar](https://www-img-cc.s3.amazonaws.com/inmuebles/images/3506200/ceac177186765641_plana.jpeg) se consultó por el índice de imágenes del anuncio. El enlace al archivo puede rechazar la carga directa. El proyecto genera la superficie y los materiales de forma local.

En la foto hay tierra con piedras y trozos de ladrillo cerca de la calle. La hierba se hace más densa al fondo. A la izquierda se elevan el muro y el costado blanco de una casa, con una fila de barrotes bajo un borde claro. Detrás del paño oscuro del fondo se ven ventanas con rejas, dos parejas de pequeñas aberturas y dos remates negros sobre una cubierta plana. A la derecha hay vegetación sobre el lindero y más atrás se alcanza a ver el costado de una torre.

## Qué se modeló

| Planta de [OpenStreetMap y sus colaboradores](https://www.openstreetmap.org/copyright) | Relación con el solar | Observación y límite |
| --- | --- | --- |
| [707107803](https://www.openstreetmap.org/way/707107803) | Centro (−4227,4, −1491,7). Costado izquierdo. | Paño blanco alto, desnivel y parte enrejada. La copa de la izquierda oculta buena parte de esa cara. El frente hacia la 109 y el uso del patio se desconocen. La placa 49E-41 sirve de indicio. |
| [707107804](https://www.openstreetmap.org/way/707107804) | Centro (−4246,8, −1519,1). Detrás del solar, lado de la 110. | Tramo posterior alto con cuatro paños de ventana y cuatro huecos pequeños. Se estiman el resto del ancho, la cubierta a la derecha y el frente de calle. No se ha confirmado su número. |

Se estimaron dos pisos en ambos casos. No hay nombres, rótulos ni números de puerta en el modelo. La banda estrecha que asoma a la izquierda de la segunda casa podría pertenecer a la [707107802](https://www.openstreetmap.org/way/707107802) y no se le asigna una fachada. El volumen de torre a la derecha sirve de referencia de posición para [Isabella](villaIsabella.md) y no se duplica.

## Situación de la cámara y contraste

Se tomó el cruce de la 109 con la 49E en (−4232,6, −1432,8) como origen y se giró el eje local 1,115 radianes para avanzar por la 109 hacia la carrera 50. Los puntos distritales de numeración que se usaron como indicios son los siguientes.

| Calle 109 | X, Z en el juego | Posición a lo largo de la cuadra |
| --- | --- | ---: |
| #49E-41 | −4228,3, −1486,9 | 50,47 m |
| #49E-57 | −4208,4, −1494,2 | 65,78 m |
| #49E-71 | −4201,8, −1508,1 | 81,17 m |
| #49E-87 | −4195,5, −1521,8 | 96,24 m |

Entre las dos últimas parejas de placas hay pasos de 15,39 y 15,07 m. Con 15,39 m de frente, la superficie anunciada daría unos 30,48 m de fondo. El modelo reserva un ancho semejante a partir del costado de la 803 y deja el andén abierto. El punto de una placa no determina el centro ni los límites legales de un lote.

En el archivo de 979 × 734 px la imagen útil queda entre las dos bandas blancas. Para contrastar el sitio se ensayó una cámara en (−4202,363, −1503,58), altura 48,841 m, centro (489,5, 367), focal 326,78 px, giro −1,58966, inclinación 0,14474 y alabeo −0,07088. El extremo de la medianera de la 803 se proyecta alrededor de x = 468 y la esquina distante de la torre de la derecha cerca de x = 688. Se leen aproximadamente 469 y 685 px en la foto. Para el tramo de la 804 se usaron como guía los grupos de huecos entre esos dos límites.

| Detalle | X en la referencia, px | X en el modelo, px |
| --- | --- | --- |
| Ventanas superiores | 531, 563, 580, 622 | 532, 564, 580, 622 |
| Aberturas pequeñas | 540, 550, 595, 607 | 542, 549, 596, 607 |

El cotejo de las ventanas mide el ajuste al mismo encuadre usado para modelar. La asignación de cada alzado todavía debe corroborarse con otra vista. La cámara del juego se mueve hacia el centro del frente para que se vea el fondo entre las hojas.

## Prueba

Ejecutar `node source/barranquilla/norte/prueba_villaSolar109.mjs`. El ensayo comprueba cada anclaje, las proyecciones de las ocho aberturas y los rayos hacia el suelo, el muro y el piso alto. Las 153 posiciones de la malla quedan a 5,3 cm sobre el relieve. La textura local de 128 × 256 tiene una semilla fija. Se contaron 89 instancias a media distancia y 301 de cerca.

En una comprobación adicional, 2709 muestras de detalle quedaron fuera de las demás plantas de la manzana y a más de 0,49 m del borde del corredor pavimentado más cercano. La vegetación exterior generada por el juego y el color final de la superficie requieren inspección en el navegador.

# La Castellana · carrera 52 #98-105

El destino `buena-la-castellana` de `dist/barranquilla/laCastellana.js` utiliza el nivel **Referencia del conjunto**. Cubre veinte casas de Buenavista. La dirección corresponde a La Castellana, distinta de Paseo de la Castellana en el #98-187. El material disponible no permite identificar la fachada de cada casa.

## Qué se pudo comprobar

- [Waze](https://www.waze.com/es/live-map/directions/conjunto-residencial-la-castellana-carrera-52-98-105-barranquilla?to=place.w.186908782.1868891213.15317964) relaciona el nombre con la dirección. [ValorTotal](https://valortotal.com.co/edificio/barranquilla/conjunto-residencial-la-castellana) registra 20 casas y el año 2003.
- [Mchaileh, inmueble 12930](https://mchaileh.com/property/casa-condominio-en-venta-la-castellana-barranquilla-8/) ofrece una vivienda dúplex de 460 m² con garaje doble, terraza y jardín en un conjunto de 20 casas en La Castellana. La ficha no permite vincularla a una huella concreta.
- En la [vista del patio](https://mchaileh.com/wp-content/uploads/2026/10/12930_1_1790948395-1.jpg) se ven muros amarillos, arcos con borde blanco, aleros claros, teja terracota, una franja de piso duro junto a la vivienda y césped con vegetación alta. Se omitió la ampliación revestida de listones, que solo aparece en una propiedad. La [vista interior del ventanal](https://mchaileh.com/wp-content/uploads/2026/10/12930_13_1790948401.jpg) muestra una retícula blanca y una imposta bajo el arco. El modelo simplifica la retícula.
- [Metrocuadrado, inmueble 2969-M5625427](https://www.metrocuadrado.com/inmueble/venta-casa-barranquilla-ub.-altos-de-parque-4-habitaciones-5-banos-4-garajes/2969-M5625427) describe dos plantas y sótano, 464 m² y un conjunto de 20 casas en el sector. No se deduce de ese anuncio que todas tengan sótano.
- La [galería V10848](buenaPabellon.md) compara el frente de una vivienda con las que se ven al fondo de la piscina. Se ajustaron los colores, los portones blancos de cuatro luces, el alero de teja sobre el garaje, los arcos y las gradas de los accesos. En la casa 677161634 se mantiene el garaje a la derecha al mirar desde el agua. La orientación y los detalles individuales de los demás portones siguen estimados.

## Trazado y límites del modelo

Los contornos y los ejes privados proceden del mapa del proyecto, © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright). La entrada del [recinto 697896845](https://www.openstreetmap.org/way/697896845) fija la posición y la orientación del portón. El ancho de 7,4 m procede de la capa de accesos del juego. El diseño de la garita, la placa, los barrotes y las molduras del acceso son estimaciones. El circuito vial permanece intacto.

Las viviendas sustituyen solamente las plantas 677161632–635, 677161654–661 y 683448795–802. Las huellas 677161647 y 677161648 quedan en el generador general. La [pieza 683448794](buenaPabellon.md) tiene un modelo independiente. Cada fila de `casas` define la posición, el ángulo, las dimensiones, las franjas anterior y posterior y los recortes de planta. El eje local +Z se orienta hacia la vía privada. El jardín y la terraza quedan en −Z, incluso en las esquinas exteriores de la hilera.

Catorce plantas tienen dos niveles en el mapa. En las seis restantes se infieren dos por el volumen registrado y las viviendas contiguas. El chaflán próximo a la entrada y los retranqueos laterales se aproximan por volúmenes. Son estimados el número y la distribución de ventanas, los accesos a garajes, las alturas de cubierta, los acabados y los linderos interiores de los patios. No se modelaron interiores ni se incluyeron archivos fotográficos.

## Comprobaciones

Se comprobó la inclusión de los veinte centros de sustitución en su polígono respectivo. En una cuadrícula de 29 × 23 puntos sobre cada jardín, los 13 340 puntos quedaron dentro del conjunto, fuera de las demás plantas, patios y calzadas privadas. La menor separación medida al borde de la calzada fue 3,29 m. Esta comprobación se limita a la planta horizontal.

La revisión de los alzados con Three.js produjo 1 257 instancias a media distancia y 3 278 de cerca, además de la placa y la vegetación próxima. El frente de la casa 677161654 se retranqueó 1,23 m para dejar libre la curva, sin mover el patio posterior. En la comprobación de cajas y cubiertas de las veinte casas, el margen mínimo al borde de la vía fue de 18 cm en el alero de la 677161635. Se excluye de esta medida el portón del conjunto. Los detalles de marcos, molduras y vegetación se reservan para la vista cercana.

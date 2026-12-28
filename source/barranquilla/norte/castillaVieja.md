# Castilla Vieja · Villa Santos

El destino `villa-castilla-vieja` de `dist/barranquilla/castillaVieja.js` mantiene la vista desde la carrera 51. Su alcance es **Referencia del sector**. Se modelaron las doce huellas que tienen dos plantas registradas en la manzana.

## Referencia visual

El reportaje de [El Heraldo del 15 de octubre de 2012](https://www.elheraldo.co/local/2012/10/15/continuan-apagones-en-villa-santos-85522/) menciona el conjunto Castilla Vieja y publica una [foto de Villa Santos](https://www.elheraldo.co/resizer/v2/FJKZJGEWDZE7TLOONNNJHUOZXA.jpg?auth=4d7736eeb58ccb69d10e1c28c7cbf15ae93b882ae06ce210792bf5ee91579fc4&height=386&quality=70&smart=true&width=760). El pie de foto no identifica la casa concreta ni garantiza que conserve esos acabados.

De la foto se tomaron como referencia los muros marfil, los aleros de teja rojiza, el balcón retraído sobre el acceso, los balaustres torneados con pasamanos ocre, las rejas oscuras, las molduras a dos aguas de las ventanas bajas y las palmas en antejardines. Las puertas dobles y los garajes se adaptaron a la anchura de cada frente. Los colores, la vegetación y las aberturas de cada inmueble son aproximaciones. El módulo genera los volúmenes con geometría propia y no incorpora la fotografía.

## Alcance cartográfico

El [contorno 686352095 de OpenStreetMap](https://www.openstreetmap.org/way/686352095) abarca el cuadrilátero entre las carreras 50 y 51 y las calles 98 y 98B. El trazado de la ciudad procede del proyecto, © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright). Las doce plantas sustituidas son 751607577–583 y 751607585–589. Se respetaron su centro, dimensiones y giro. Los frentes se orientaron hacia las vías o los espacios libres contiguos. Se conservan en el generador general las cuatro piezas sin altura confirmada que no forman parte de la hilera menor y las nueve huellas pequeñas paralelas a la carrera 50.

[ValorTotal](https://valortotal.com.co/edificio/barranquilla/conjunto-castilla-vieja) distingue 17 viviendas y 20 parqueaderos o depósitos. También registra [otro predio en calle 98B #50-48](https://valortotal.com.co/edificio/barranquilla/calle-98b-50-48) con 26 apartamentos en cuatro pisos. No se atribuyeron esas alturas a las plantas en L ni se supuso correspondencia entre cantidad de viviendas y cantidad de huellas.

La prensa menciona la carrera 50 #98-40. En la capa de residencias del juego la llegada se estima sobre la carrera 51. La capa de sectores no identifica portón en el perímetro ni se registran vías internas para este recinto. Se mantuvo la cámara de la capa de residencias y se omitieron la placa, la garita y el trazado de accesos no confirmados.

## Comprobaciones

Se verificó cada centro contra su propio polígono. Se probaron 8 004 puntos de las franjas frontales contra el contorno, las demás plantas y los anchos de las calzadas públicas circundantes. No se detectaron invasiones en ese muestreo.

Se montaron las mallas en Three.js con la cota de terreno del juego. El modo próximo creó 2 106 instancias y nueve árboles aparte. El modo medio generó 691 instancias incluidos los árboles simplificados. En ambos, los rayos desde la vista inicial alcanzaron primero la fachada y, en el ángulo superior, la cubierta. Es una validación geométrica y no una medición de rendimiento en un teléfono.

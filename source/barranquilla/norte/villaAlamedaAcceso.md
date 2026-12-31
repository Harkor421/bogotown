# Alameda Towers · Acceso y piscinas sobre la carrera 47

Las huellas de las torres siguen siendo [674278639](https://www.openstreetmap.org/way/674278639) y [674278642](https://www.openstreetmap.org/way/674278642). [La ficha anterior](villaFotos.md) identifica sus frentes y remates, el cerramiento de la 48 y los juegos. Se conserva el destino `villa-alameda-towers` en el lote 1244655648, carrera 47 #100-144. Su llegada gira hacia el acceso compartido.

## Correspondencia de los edificios

La [página del proyecto](https://www.impulsourbano.com/alameda-towers) identifica las dos torres de 16 pisos y publica la [vista oblicua](https://www.impulsourbano.com/statics/images/AtowersImg/imagenes-towers/zonas-comunes-2.jpg). Coinciden el paño claro central de la torre occidental, el retorno de dos pisos del marco claro y las bandas estrechas entre las ventanas con la pareja de la izquierda en la [foto aérea de la manzana](https://www.impulsourbano.com/alameda/img/fachada_alamedas.jpg). Esta última imagen la publica la misma constructora para el proyecto vecino Alameda 100-46. Su piscina de esquina, a la derecha de la imagen, se conserva aparte.

En la zona de la foto de 1000 × 503 px comprendida aproximadamente entre (245, 244) y (410, 341) se reconocen el techo rectangular entre torres, la marquesina estrecha delante, las jardineras y los dos vasos al oriente de la marquesina. Mirando desde la piscina infantil, el [testero de la torre occidental](https://www.impulsourbano.com/statics/images/AtowersImg/imagenes-towers/zonas-comunes-6.jpg) aparece a la derecha del remate negro. El vidrio de ese remate corresponde en el modelo al vano de la pared de piedra del vestíbulo. Se deduce esta conexión por la posición en la plataforma y el tono azul detrás de la ventana. No hay plano de distribución disponible.

El módulo usa como origen el frente de la torre oriental, (−3775,33, −982,98), y giro −0,551 rad. La torre de la izquierda termina a u ≈ −17,3 m. La pared oriental del vestíbulo queda a u ≈ −4,14 m y el paño de reja a v ≈ 14,03 m, con v positivo hacia la carrera 47. El límite de la parcela va de (−63,35, 18,72) a (17,94, 15,01). Los dos rectángulos de colisión quedan detrás de esa línea. Las cotas relativas de 0,32 y 1,41 m para sala y terraza resultan de encajar el vano visible en las dos caras con la pendiente local.

## Referencias y cámaras

| Vista en el juego | Referencia consultada | Puntos de control | Error cuadrático medio en píxeles |
| --- | --- | ---: | ---: |
| [Vestíbulo](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-alameda-towers&vista=vestibulo) | [Impulso Urbano, foto 3](https://www.impulsourbano.com/statics/images/AtowersImg/imagenes-towers/zonas-comunes-3.jpg) | 30 | 7,57 |
| [Salida](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-alameda-towers&vista=salida) | [TheInformationspot, foto 2](https://lh5.googleusercontent.com/p/AF1QipMxE73Kq1F2o1zju82aHtr_X9nd5QUX0UgOaUHe=w144-h144-k-no-p) | 14 | 5,75 |
| [Piscina](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-alameda-towers&vista=piscina) | [Impulso Urbano, foto 1](https://www.impulsourbano.com/statics/images/AtowersImg/imagenes-towers/zonas-comunes-1.jpg) | 13 | 5,64 |
| [Pasarela](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-alameda-towers&vista=pasarela) | [Impulso Urbano, foto 4](https://www.impulsourbano.com/statics/images/AtowersImg/imagenes-towers/zonas-comunes-4.jpg) | 16 | 5,35 |
| [Desde el vaso infantil](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-alameda-towers&vista=sombrillas) | [Impulso Urbano, foto 6](https://www.impulsourbano.com/statics/images/AtowersImg/imagenes-towers/zonas-comunes-6.jpg) | 20 | 4,96 |

Las fotos de la constructora miden 800 × 534 px. La [galería del directorio](https://cl.theinformationspot.com/c/barranquilla/edificio/alameda-towers) deja ver el contraplano en una miniatura de 144 × 144. Se reconocen el mostrador oscuro con frente crema y emblema redondo, el techo de doble rectángulo y el pilar. Frente a la salida, el vano central separa dos paños de vidrio. La primera imagen del directorio muestra otro tipo de remate de fachada y no se usó.

Se ajustaron los ángulos, los campos de visión y las medidas relativas con las esquinas de la ventana, el mostrador, las barandas, el sofá y el techo. El vaso más pequeño queda junto al muro de ladrillo y el de adultos junto al ventanal. La pasarela tiene cinco piezas, las seis tumbonas miran al agua y los brazos de las sombrillas dejan los pies por fuera del centro de la lona. La prueba incluye puntos parcialmente cubiertos por los brazos, el mobiliario o el borde del vaso. El error mide la proyección de rasgos usados en el ajuste y no equivale a una medición de distancias reales.

## Límites y comprobación

La planta del vestíbulo, la rampa, la elevación de las piscinas, el ancho de los escalones, la posición del letrero y la profundidad de la marquesina son estimaciones. El anuncio de la constructora describe dos salas. La única sala amueblada corresponde a la visible en la foto. Se corta el tramo hacia ascensores donde deja de verse. Las vistas de interior son cámaras de consulta, con el cerramiento de la plataforma presente en el recorrido a pie. Las fotos nocturnas guían el emplazamiento de los objetos y se conserva la iluminación del juego. El emblema es un motivo geométrico aproximado. Las fotografías permanecen en sus sitios originales.

Desde la raíz, ejecutar `node source/barranquilla/norte/prueba_villaAlamedaAcceso.mjs`. La prueba usa las mallas de Three y el relieve del juego. Comprueba el rótulo desde la llegada, el paso entre los vasos, las cotas de agua y sala, el centro en móvil y escritorio, las 93 proyecciones y la visibilidad con detalle cercano e intermedio.

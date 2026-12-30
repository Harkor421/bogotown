# Loft de la carrera 50, Villa Santos

La dirección de los anuncios es carrera 50 #109-47. La asignación a la planta [1244655646](https://www.openstreetmap.org/way/1244655646) es probable. La [1244655647](https://www.openstreetmap.org/way/1244655647), inmediatamente al lado, también podría corresponder a parte del mismo predio. No se ha extendido el modelo a esa casa ni al conjunto [Palmagua](villaFrentes.md).

## Evidencia del hospedaje

La [galería de tiket.com](https://www.tiket.com/en-th/homes/colombia/apartment-loft-well-located-in-barranquilla-412001638946195003) y la [ficha de Rest Reserve](https://restreserve.com/es/hotel/a24145141/apartment-loft-well-located-in-barranquilla) identifican el alojamiento y la dirección. Estas son las referencias directas del modelo.

- [Porche y entrada](https://s-light.tiket.photos/t/01E25EBZS3W0FY9GTG6C42E1SE/t_htl-dskt/tix-hotel/images-web/2022/04/21/3a06361d-93de-4bec-96d7-1702b93612f2-1650531048554-ee8e81379e768c4789a69ccc1f2ece54.jpg). La puerta de madera queda a la derecha, con una franja de vidrio dividida en dos, y la ventana verde con divisiones claras a la izquierda. Se distinguen los dos arcos, las sillas de colores y la jardinera estriada. Se reproducen solo los dígitos iniciales 109 visibles en la foto.
- [Recibidor visto hacia la misma puerta](https://s-light.tiket.photos/t/01E25EBZS3W0FY9GTG6C42E1SE/t_htl-dskt/tix-hotel/images-web/2021/11/29/77bc640b-c17f-4c24-be80-a87472bbb79f-1638120023576-e3938541368911edcf27db02386d5c7c.jpg) y [segundo encuadre](https://pix6.agoda.net/hotelImages/24086794/0/7d6ef1b087c52831868844ecdc8df074.jpg?ca=18&ce=1&s=1200x675). Cambian de lado el vidrio y la ventana al mirar hacia fuera. Se ven el aparador, las cajoneras, los canastos, el cuadro, el televisor y la planta.
- [Sala y cocina](https://pix6.agoda.net/hotelImages/24086794/0/81c608542312ea1233d425f72ed2fe5a.jpg?ca=18&ce=1&s=1200x675) y [detalle de la encimera](https://s-light.tiket.photos/t/01E25EBZS3W0FY9GTG6C42E1SE/t_htl-dskt/tix-hotel/images-web/2025/07/28/1a083409-17b0-4a60-9aa3-f4bb6e86d21a-1753716011349-4c66dbb6c081c784ee1b43fa5f9fc703.jpg). El anuncio permite identificar el sofá turquesa, el cojín amarillo, los muebles oscuros, la campana, la estantería y las luminarias. Su posición respecto a la puerta es aproximada. El encuadre del juego depende de esa distribución.

El juego genera las superficies y los objetos en Three.js. Las fotos no se descargan ni se aplican como textura. La planta posterior, las habitaciones y la comunicación entre espacios no se pueden reconstruir a partir de esos encuadres. El recorrido se ofrece mediante cámaras. La colisión sigue siendo la huella de la vivienda.

## Localización

El [directorio de Apartamento Amoblado](https://co.near-place.com/apartamento-amoblado-carrera-50-109-47-barranquilla) indica 11,0140436 y −74,838717. El [marcador del mismo alojamiento](https://www.google.com/maps/search/?api=1&query=Apartamento+Amoblado+Barranquilla&query_place_id=ChIJB1sT9E8s9I4Rq_3iLPX0gT4) y [Apartment Loft en TripAdvisor](https://www.tripadvisor.es/Hotel_Review-g297473-d25390190-Reviews-Apartment_Loft-Barranquilla_Atlantico_Department.html) se contrastaron con medidas de distancia desde cuatro puntos. Todas las posiciones son coordenadas del juego en metros.

| Punto X, Z | Apartamento Amoblado | Apartment Loft |
| --- | ---: | ---: |
| −4204, −1540 | 31 | 30 |
| −4243, −1557 | 12 | 12 |
| −4192, −1571 | 43 | 43 |
| −4224, −1508 | 46 | 46 |

El ajuste por mínimos cuadrados da (−4231,56, −1553,56) y (−4231,20, −1553,36). Ambos puntos están junto al lindero izquierdo de la planta elegida. Los directorios podrían compartir la misma fuente.

El origen del eje longitudinal de la carrera 50 es el cruce con la calle 109 en (−4176,3, −1547,8). El eje crece hacia la calle 110 en dirección (−74,6, −35,5). La numeración distrital da las placas #109-17, #109-33 y #109-57 alrededor de los 14,8, 34,4 y 62,1 m. La mera interpolación del número 47 favorecería la casa vecina, cuyo frente ocupa de 43,3 a 51,6 m. No se encontró ese número en la capa distrital. En cambio, las posiciones estimadas de los anuncios caen a 52,0 y 52,4 m. La planta elegida ocupa de 52,1 a 58,0 m y la parcela de Palmagua empieza hacia 58,7 m.

La planta de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL, mide unos 5,7 × 12,5 m y figura con un solo nivel. Con un porche de 2 m de fondo quedarían alrededor de 60 m², compatibles con la superficie publicada. Ese dato puede ser de un solo apartamento dentro de una casa mayor y no resuelve por sí solo el lindero. El modelo representa la disposición más probable y conserva la altura aproximada de la cartografía, 3,34 m.

## Comparación con la imagen y pruebas

El destino `villa-loft-109` usa la planta `osm_-17007_1244655646` en (−4233,5, −1555,7). La cámara exterior `portal` reproduce el recorte de 384 × 512 px con una focal de unos 287 px. Las coordenadas se miden desde la esquina superior izquierda de la imagen de referencia.

| Elemento | Foto, aprox. | Proyección |
| --- | --- | --- |
| Extremos del travesaño alto | (69, 213) a (173, 196) | (67, 211) a (169, 200) |
| Pie izquierdo de la puerta | (235, 383) | (235, 384) |
| Arranque del arco de la puerta | (235, 160) | (236, 165) |

Se probaron los dos niveles de detalle con el terreno y las mallas del juego. Las matrices y colores son finitos. Se contaron 39 y 290 instancias, respectivamente. La cámara exterior deja paso a un disco de 0,71 m y no intersecta ninguna planta vecina. Los ejes de `portal`, `recibidor`, `cocina` y `salon` alcanzaron el propio modelo a 3,29, 4,91, 8,70 y 5,41 m. Las tres últimas vistas son interiores. Se probaron 24 direcciones horizontales por ojo y la menor separación a una superficie fue de 0,34 m. La prueba fuera del navegador no comprueba el aspecto final de la iluminación interior.

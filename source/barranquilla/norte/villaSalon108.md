# Calle 108 de Villa Santos · sala del dúplex y cubiertas junto a Lemans

[Ver la sala](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-salon-108&vista=sala) · [Mirar desde la acera](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-salon-108) · [Ver las cubiertas en la acera de enfrente](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-cubiertas-108&vista=cubiertas).

## El dúplex

La [oferta de De Vivo Inmobiliaria recogida por Nestoria](https://www.nestoria.com.co/sitionuevo/casas/arriendo) dice «CASA calle 108 49e 46, Villa Santos, Barranquilla». El agregador presenta el anuncio bajo el municipio de Sitionuevo. La [fotografía del anuncio](https://images.nestoria.com/v1/eyJrZXkiOiJjYXNhX2NhbGxlXzEwOF80OWVfNDZfdmlsbGFfc2FudG9zX2JhcnJhbnF1aWxsYV84NTkwMDAxNzg2OTYyODkyMDMxLmpwZyIsImJyYW5kIjoibmVzdG9yaWEiLCJjb3VudHJ5IjoiQ08iLCJ3aWR0aCI6NjQwLCJoZWlnaHQiOjQ4MH0%3D) lleva el nombre del barrio, indica que es un dúplex y menciona dos balcones, patio y estacionamiento. El orden de los anuncios puede cambiar. La dirección y la coincidencia de la placa con una sola planta dan una localización probable, pendiente de cotejo con el frente.

Se proyectó el punto de nomenclatura de la capa 105, (−4137,5 / −1443,1), y las plantas sobre el eje de la calle 108 en dirección a la carrera 50. El origen es el cruce con la 49E. La placa queda en el metro 51,14 y a 8,57 m del eje de la calle, dentro del retiro de la planta central. El centro de esta planta, (−4124,9 / −1439,6), proyecta al metro 53,48. La cartografía y sus dos niveles proceden de © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright).

| Planta | Intervalo del frente en metros | Decisión |
| --- | --- | --- |
| [707107778](https://www.openstreetmap.org/way/707107778) | 31,8–45,9 | La placa queda más allá del extremo superior. |
| [707107777](https://www.openstreetmap.org/way/707107777) | 47,4–59,5 | La proyección de la placa cae a 2,34 m del centro en el sentido de la calle y a unos 4 m de la fachada. |
| [707107776](https://www.openstreetmap.org/way/707107776) | 60,7–71,2 | La placa queda antes del inicio del frente. |

La imagen muestra dos grupos de discos sobre una pared beige, sofá modular en L, dos mesas bajas, alfombra, lámpara de prismas suspendida en una garganta del cielo raso y una escalera con dos barandas curvas. Al fondo se distinguen el comedor, una lámpara menor y un paño de patio con vegetación. Se modelaron como piezas tridimensionales locales. La referencia no se descarga al jugar.

La cámara interior conserva al peatón en el acceso. Está a 1,368 m sobre el piso de la sala en el modelo, con campo vertical de 73,42° para una pantalla de 640 × 480. El encuadre se amplía en móvil. Solo se reconstruye la vista hacia el comedor. La profundidad de la sala, la colocación dentro de la planta, el número de peldaños, la parte superior de la escalera y la orientación del patio son estimaciones. El exterior se representa con dos balcones y un estacionamiento por la información impresa en la imagen. **Falta una foto de la fachada**. No se confirma la distribución del resto de la casa.

## Las cubiertas al otro lado de la 108

La [panorámica de La Ría](https://cdn2.infocasas.com.uy/repo/img/673e77a1c90f2_infocdn__eis11fliv3sdegtfrzbyyhdqre4kmyzbimkiwdzujpg.jpg) del [anuncio 191707653](https://www.fincaraiz.com.co/apartamento-en-venta-en-villa-santos-barranquilla/191707653) y [la vista de balcón](https://images.wasi.co/inmuebles/b355202020240820091747.jpeg) publicada por [Nicasia](https://inmobiliarianicasia.com/apartamento-venta-villa-santos-barranquilla/8005748) permiten localizar una banda clara de remates y vanos detrás de [Lemans](villaLemans.md), con una cubierta oscura más ancha hacia la carrera 50. Entre las copas se distingue un tono rojizo en el extremo próximo a Lemans. Las dos tomas tienen ángulos parecidos.

| Planta | Centro en metros | Qué se conserva |
| --- | --- | --- |
| [707107792](https://www.openstreetmap.org/way/707107792) | −4161,2 / −1453,7 | Primer volumen estrecho, dos niveles cartografiados y tono rojizo localizado de forma tentativa en el alero. |
| [707107793](https://www.openstreetmap.org/way/707107793) | −4157,6 / −1460,9 | Segunda planta estrecha con menor fondo y dos niveles cartografiados. |
| [707107794](https://www.openstreetmap.org/way/707107794) | −4153,8 / −1471,3 | Volumen más ancho junto a la vegetación. Dos alturas estimadas según los remates de la fila. |

El modelo usa las tres plantas separadas y las cubiertas de tono gris con petos claros. La posición de cada límite se toma de las plantas. El extremo izquierdo de la primera queda parcialmente oculto por Lemans. Las tres cubiertas se proyectan aproximadamente entre las columnas 450 y 492 y las filas 448 y 456 de la toma grande de 1000 × 750. En la segunda imagen de 555 × 416 las proyecciones ocupan las columnas 305 a 330 y las filas 204 a 209. Las coordenadas proceden de ajustes visuales de cámara y sirven para comparar la franja en conjunto. La vegetación oculta los pisos bajos. La asignación de un color a cada predio, los accesos y los vanos hacia la calle son aproximados. No se asignan nombres ni números individuales a estas tres viviendas.

## Prueba

Ejecutar `node source/barranquilla/norte/prueba_villaSalon108.mjs` desde la raíz. Se contrastan los anclajes, la posición de la placa, la distancia a la calzada y las proyecciones de los remates. Siete rayos desde la cámara interior comprueban piezas de la sala y el comedor en el encuadre de 640 × 480. El detalle cercano usa 611 instancias para el dúplex y 139 para la hilera. El intermedio omite los muebles y mantiene 100 y 84 instancias respectivamente.

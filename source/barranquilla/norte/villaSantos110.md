# Edificio Villa de los Santos · calle 110

[Visitar el costado desde la calle 110](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-santos-110). La identificación de la torre blanca en [707107801](https://www.openstreetmap.org/way/707107801) es probable. La vista del juego se orienta al lado largo, donde las fotos permiten distinguir parte de la fachada.

## Dirección y planta

La [Resolución 1066 de 2019 del Distrito, página 2](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2023/05/res-1066-2019.pdf) identifica el Edificio Villa de los Santos en **calle 110 #49E-28**. El [directorio de edificios](https://yandex.com/maps/org/villa_de_los_santos/16319435920/) asocia el mismo nombre con esa dirección. La coincidencia entre ambas fuentes confirma la placa del edificio, sin establecer su parcela exacta.

El indicio de numeración de la manzana para 49E-42 está en (−4268,4, −1505,9). La [planta de OpenStreetMap y sus colaboradores](https://www.openstreetmap.org/copyright) tiene centro (−4254,9, −1487,1). El punto medio de la cara hacia la 110 está cerca de (−4263,95, −1491,36). Al proyectar el desplazamiento sobre el tramo recto de la calle 110 hacia la 49E resultan **14,48 m**. Corresponde aproximadamente al número 28 si la numeración local conserva la distancia. Falta una foto del portal que confirme la relación. Se omiten el número y el nombre en el modelo 3D.

## Silueta y alzado

En la [vista amplia](https://cdn2.infocasas.com.uy/repo/img/673e77a1c90f2_infocdn__eis11fliv3sdegtfrzbyyhdqre4kmyzbimkiwdzujpg.jpg) del [aviso 191707653](https://www.fincaraiz.com.co/apartamento-en-venta-en-villa-santos-barranquilla/191707653) se aprecia una torre blanca de altura moderada a la izquierda del [Condominio Isabella](villaIsabella.md). Una [segunda imagen](https://images.wasi.co/inmuebles/b355202020240820091747.jpeg) del [aviso 8005748](https://inmobiliarianicasia.com/apartamento-venta-villa-santos-barranquilla/8005748) mantiene el orden de las dos torres y [Lemans](villaLemans.md). Ambas se tomaron en el mismo sector de La Ría. Las fotografías solo se consultan como referencia externa.

La primera foto muestra dos columnas de vanos estrechos en el lado largo, huecos más anchos entre ellas y un escalón en la cubierta. Se ven una hilera oscura de ventanas en el lado corto y un pequeño casetón blanco. El cuerpo lateral se dibuja con seis filas de vanos sobre la base y un total de siete niveles **estimados**. La altura del cuerpo es de 21,84 m y el remate alcanza 25,008 m. La separación entre filas en el modelo ronda los 4 px en la foto principal, compatible con la lectura de las plantas altas. Se estimaron el acceso de la 110, las rejillas de los bajos, el lado opuesto, los marcos y la profundidad de la cubierta.

## Comparación de las dos vistas

Se usaron las cámaras y los parámetros descritos para [Isabella](villaIsabella.md). En las imágenes, las distancias entre centros son más útiles que las posiciones absolutas, por la deriva horizontal de la segunda cámara.

| Medida horizontal | Toma de 1000 px | Toma de 555 px |
| --- | ---: | ---: |
| Ancho aparente de la torre blanca | unos 24 px | unos 13 px |
| Ancho proyectado de la 707107801 | 28,3 px | 14,8 px |
| Ancho proyectado de la esquina 707107799 | 39,6 px | 20,6 px |
| Separación aparente del centro de Isabella | unos 42 px | unos 20 px |
| Separación calculada para la 707107801 | 44,0 px | 23,9 px |

La [707107799](https://www.openstreetmap.org/way/707107799) tiene más anchura proyectada y mira al cruce de la carrera 49E con la calle 109. La [707107800](https://www.openstreetmap.org/way/707107800) también cae del lado de la 109. La [707107802](https://www.openstreetmap.org/way/707107802) figura con dos niveles y está más cerca de la placa 49E-42. Ninguna de las tres se sustituye. La asignación queda abierta a una vista nueva desde la propia calle 110.

## Prueba

Ejecutar `node source/barranquilla/norte/prueba_villaSantos110.mjs` desde la raíz. La prueba de geometría comprueba los dos anchos, la separación, la cubierta y cinco rayos de cámara por distancia. Los pisos altos se proyectan entre x = 340,8 y 368,9 con remate en y = 419,3 en la imagen grande. En la foto se leen aproximadamente x = 350–375 e y = 418. El error visible de unos 9 px en un borde es una limitación del ajuste.

El taller produjo 150 instancias medias y 338 cercanas. En una prueba adicional, 3042 muestras de las piezas de detalle quedaron fuera de las plantas vecinas, a más de 6,92 m del borde de las vías. Se verificó que el eje visual desde la calle no atraviesa otras huellas. Los árboles que se generan en el navegador no intervienen en este ensayo.

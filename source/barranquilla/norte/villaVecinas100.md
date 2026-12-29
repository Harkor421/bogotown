# Caminos de Alcázar y las dos casas de enfrente

La [foto del balcón publicada por Tuvivienda](https://tuvivienda.co/wp-content/uploads/2026/03/214465-271286-1459367132333240-scaled.jpeg) permite comparar las tres construcciones de la calle 104 desde una misma posición. Los acabados se generan con geometría y colores locales. El juego funciona sin descargar la foto.

| Vista | Huella | Referencia visible |
| --- | --- | --- |
| `villa-caminos-alcazar` | [751936436](https://www.openstreetmap.org/way/751936436) | Corredera, losa, antepecho, baranda y dos sillas blancas del balcón. |
| `villa-104-terraza` | [751936433](https://www.openstreetmap.org/way/751936433) | Fachada escalonada de color blanco, remate azul, ventanal turquesa, banda vertical beige, antejardín y reja. |
| `villa-104-piedra` | [751936432](https://www.openstreetmap.org/way/751936432) | Ventanas altas, faldón blanco sobre los vanos, paño vertical oscuro, teja roja en el extremo y acceso entre pilares. |

Las tres vistas se clasifican como detalles. Las direcciones de las dos casas siguen pendientes de confirmación. No se añaden números ni rótulos a partir de una suposición.

## Correspondencia con la calle 104

La [resolución distrital de 2009, página 2](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/10/res-0025-2009.pdf#page=2) sitúa Caminos de Alcázar en la calle 104 #49E-30. La [ficha de González](https://www.gonzalez-cia.com/villa-santos-barranquilla-96-m%C2%B2-con-balcon-garaje-y-deposito-en-edificio-exclusivo-de-baja-densidad/) da esa misma dirección para un apartamento de 96 m². Se reconocen en la [segunda vista del balcón](https://www.gonzalez-cia.com/wp-content/uploads/2026/08/8bf4b55b-553a-4c15-a610-61b4526cf74a-225x300.jpg.webp) el árbol redondeado, el portón, el pasamanos y las sillas.

El [anuncio de Tuvivienda](https://tuvivienda.co/propiedad/apartamento-en-venta-en-barranquilla-edificio-caminos-de-alcazar/) cita 49E-36 en la descripción y 49E-30 en el campo de dirección. Se ha utilizado el número confirmado por el Distrito. En la [vista desde la sala](https://tuvivienda.co/wp-content/uploads/2026/03/214465-271286-855324100852864-scaled.jpeg) se distinguen la corredera y el mismo ventanal azul del otro lado de la calle. La [vista hacia la barra](https://tuvivienda.co/wp-content/uploads/2026/03/214465-271286-25960542233605249-scaled.jpeg) sirvió para situar el comedor y las dos lámparas. El modelo muestra una parte de esa sala, sin representar un apartamento completo.

El [informe de 2022 de la SAE, página 4](https://www.saesas.gov.co/files/9ecd27b5-0da1-4455-abd7-560d77d3244f/9ecd2d4d-c1c1-4985-a883-76f29d445985/mayo-2022-informe-supervision.pdf#page=4) identifica una vivienda de tercer piso. La altura de 17,28 m con remate (14,66 m de cuerpo principal), los cinco niveles elegidos, el acceso, los garajes y la repetición de las terrazas son aproximaciones. La distribución de las parcelas de enfrente, los interiores de las casas, las cubiertas que quedan fuera de cuadro y la parte baja oculta por el árbol tampoco se han verificado por completo.

## Comprobación de perspectiva

Se reprodujo la vista de la foto desde la segunda planta del bloque 751936436. En los ejes locales del modelo, el ojo se sitúa a 2,71 m del centro hacia la derecha de la fachada, a 5,989 m hacia la calle y a 4,68 m de altura. La cámara de prueba tiene 69° de campo vertical y una inclinación hacia abajo de 0,323 radianes. La dirección horizontal apunta hacia el punto del juego (−3970,64, −1392,73). Son valores estimados.

| Señal en la foto de 384 × 512 | Posición horizontal observada | Proyección de los vértices del frente a 7,1 m |
| --- | ---: | ---: |
| Tramo izquierdo que queda más atrás | 0–120 px | −4–122 px |
| Retorno de la fachada en L | 120–143 px | 122–138 px |
| Extremo del balcón con remate azul | Cerca de 215 px | 214 px |
| Segundo frente, hasta el extremo de teja | Aproximadamente 215–350 px | 213–348 px |

La misma orientación y la misma cámara se aplicaron a las dos huellas. Es una comprobación de orden y posición lateral. La imagen no permite medir alturas ni conocer la división interna de los predios. El árbol se mantiene delante de la primera casa y la vista de calle se abre desde un lado para que se vea la terraza.

## Pendientes revisados

Las ofertas de [Quintas de Florencia en 2011](https://es.scribd.com/doc/52469219/Clasificados-Web-0704) dan la calle 109 #49E-106 y anuncian casas. [Otro aviso de la misma época](https://es.scribd.com/document/59581051/CLASIFICADOSWEB0807) menciona la esquina de la carrera 50. La [huella 624212971](https://www.openstreetmap.org/way/624212971) tiene diez pisos en los datos del juego. Queda pendiente identificar la torre y distinguirla de las casas contiguas.

Para [Cassandra](https://co.inmuebles.eu.org/propiedad/851935-apartamento-en-arriendo-villa-santos-barranquilla) y [Loorissa](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/11/res-0204-2009.pdf#page=2) no se pudo contrastar el exterior con las fotos de los avisos. Tampoco se distinguieron las dos posibles huellas de Neptuno. Se conservan esos modelos sin cambios.

## Pruebas

En la prueba aislada, las tres cámaras quedan libres y cada centro se encuentra en una única huella. Se probaron el terreno y los dos niveles de detalle, con 199 y 372 instancias para Caminos, 145 y 288 para la primera casa, y 145 y 247 para la segunda. El comando de integración es `node source/barranquilla/norte/prueba_conjuntos_norte.mjs`.

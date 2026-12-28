# Accesos de conjuntos de Miramar

Se usaron las fotos para interpretar formas, colores y proporciones desde la calle. La distribución incluye únicamente geometría dibujada con primitivas. La fecha de captura, el estado actual, las dimensiones verticales y la disposición de puertas abiertas o cerradas en cada foto pueden variar. Los avisos son texto del juego y las alturas se aproximan en metros.

## Fotografías del acceso

| Conjunto | Referencia visual y elementos incorporados | Aproximaciones |
|---|---|---|
| Barcelona | [Ficha SAE 040-435048](https://www.saesas.gov.co/transparencia-y-acceso-a-la-informacion-publica/5-tramites-y-servicios/arriendos/arrendamientos/apartamento-040-435048), [foto 17](https://www.saesas.gov.co/files/fbacfcf2-420d-4405-8411-e59bc0d17d7e/01a20f40-a91a-7369-ab96-399f841f9fc6/shared-image-17-182642-20260923153523.jpg?size=original). Reja tubular horizontal, pasamanos, señal circular y resalto amarillo y negro. El dintel y las pilastras pertenecen al alzado de la pieza 41306. | Las hojas aparecen abiertas en la imagen y se representan cerradas. La posición longitudinal de la señal y la pintura del piso se estiman. |
| Brisas del Mar | [Ciencuadras 3555604](https://www.ciencuadras.com/inmueble/apartamento-en-arriendo-en-cr-brisas-del-mar-barranquilla-3555604), [vista desde la transversal](https://www-img-cc.s3.amazonaws.com/inmuebles/images/3555604/ccbec177083475267_plana.jpeg). Cuerpo de dos niveles, machones rojos, alero claro, franja mostaza, ventana alta, reja y seto. | La perspectiva oculta parte del vano vehicular. Se infiere la continuidad de los barrotes. El rótulo ayuda a identificar el lugar. |
| Siena | [Nicasia 9814820](https://inmobiliarianicasia.com/apartamento-venta-miramar-barranquilla/9814820), [vista oblicua](https://images.wasi.co/inmuebles/b35520120260224030327.jpeg) y [segunda vista de Finca Raíz](https://www.fincaraiz.com.co/apartamento-en-venta-en-miramar-barranquilla/193507665). Marco de piedra clara, paño acristalado, nombre alto a la izquierda, palmas, grava clara y acceso peatonal rojo. | El recorrido vehicular fija la referencia lateral. Se deducen el ancho del vestíbulo y su posición a la izquierda. Las fichas discrepan en la placa. |
| Florencia | [Finca Raíz 193725547](https://www.fincaraiz.com.co/apartamento-en-venta-en-miramar-barranquilla/193725547), [frente del garaje](https://cdn2.infocasas.com.uy/repo/img/69fe31a9aa397_infocdn__gr355201320260508014248png.png) y [vista desde la vía](https://www.fincaraiz.com.co/apartamento-en-arriendo-en-miramar-barranquilla/193352228). Doble fila de vidrios sobre el paso, dintel continuo, nombre en dos líneas y bolardos rojos con bandas blancas. | Se representa la boca de acceso con un fondo opaco. La profundidad y la separación de los bolardos son ilustrativas. |

## Otros tres accesos

No se encontró una fotografía frontal concluyente para estos tres vanos. La localización se ancla a cartografía. La forma concreta de las garitas, puertas, pérgolas y letreros es interpretativa.

- **Tarragona**. El [estudio de la Universidad del Norte](https://manglar.uninorte.edu.co/bitstream/handle/10584/11729/1047510826DavidPardoDanielAbraham.pdf?isAllowed=y&sequence=1#page=20) documenta la recepción de un nivel, las zonas verdes y los tonos claros. Se combinan crema, ocre y blanco.
- **Horizontes de Miramar**. El esquema blanco y azul sigue la [vista aérea del sector](https://www.larevistaactual.com/centro-comercial-miramar-acompana-la-vida-diaria-de-las-personas/) y la [revisión previa de las torres](../miramar/MIRAMAR.md). La [ficha 194355247](https://www.fincaraiz.com.co/apartamento-en-venta-en-miramar-barranquilla/194355247) da contexto del inmueble. Se evita colocar una placa de calle por discrepancia en los números.
- **Torres de Montreal**. La [presentación del proyecto](https://es.slideshare.net/slideshow/torres-de-montreal/1026351) y la [ficha de Nicasia](https://inmobiliarianicasia.com/apartamento-alquiler-miramar-barranquilla/3487349) orientan el uso de ladrillo, estuco blanco y perfilería gris.

## Situación y comprobación

El origen es el centro del recorte en la cerca. Mirando desde la vía pública, X local aumenta hacia la derecha y Z hacia la calle. El eje de una vía de servicio puede quedar descentrado respecto del conjunto de los accesos peatonal y vehicular.

| Perímetro de OpenStreetMap | Referencia cartográfica | Ancho aproximado del recorte |
|---|---|---:|
| 701496877 Barcelona | Vía 975501697, al lado de 1005481135 | 10,4 m |
| 701496878 Tarragona | Vía 975501687 | 12,5 m |
| 701496883 Brisas del Mar | Unión de 967883205 y 1145641747 | 13 m |
| 839491676 Siena | Vía 956121230, eje desplazado 5 m por la vitrina | 17,5 m |
| 948301993 Horizontes | Cruce de 1005184208 con el lindero | 10 m |
| 975501698 Montreal | Vía 975501701 | 11 m |
| 1301147833 Florencia | Vía 1301147834 | 14,4 m |
| 968843054 Firenze | Proyección del centro de los vanos del edificio 1463463004, con modelo independiente | 11,9 m |

La reserva de Firenze evita duplicar el alzado de su portería. Las entradas de las tres torres de Mirador del Caribe se resuelven en las propias fachadas.

Desde la raíz del proyecto se ejecuta la comprobación de anclajes, argumentos de dibujo y medidas de las cajas.

```sh
node source/barranquilla/conjuntos/prueba_porterias.mjs
```

Esta prueba verifica que los centros de los ocho recortes coincidan con los contornos de residencias.bin dentro de 15 cm. Las comprobaciones de colocación son geométricas en planta y no certifican correspondencia fotográfica, colisiones del juego ni comportamiento de peatones.

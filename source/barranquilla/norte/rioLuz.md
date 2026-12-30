# Edificio Luz, calle 90 #59B-39, Altos de Riomar

La [fachada desde la calle](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-luz-90) y la [sala de muestra](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-luz-90&vista=sala) se modelaron con dos fotos del mismo edificio. **Reconstrucción parcial** de una planta, [osm_-8007_674643121](https://www.openstreetmap.org/way/674643121), centrada en (−1883,4 / −1672) y de unos 20,14 × 16,4 m. Se conserva el polígono de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright) y se añade colisión a la reja.

## Correspondencia entre dirección, planta y fotos

1. La [resolución distrital 0395 de 2009](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/11/res-0395-2009.pdf#page=2) registra Edificio Luz en la calle 90 #59B-39. Se usó esa grafía. Una [oferta de Pasco](https://www.fincaraiz.com.co/apartamento-en-venta-en-riomar-barranquilla/194363237) escribe «Lux» para la misma dirección.
2. El [anuncio de arriendo con placa](https://co.inmuebles.eu.org/propiedad/10469-apartamento-en-arriendo-altos-de-riomar-barranquilla) remite al [aviso 3534787 de Ciencuadras](https://www.ciencuadras.com/inmueble/apartamento-en-arriendo-en-altos-de-riomar-barranquilla-3534787) con código interno de Inurbanas 11930. Su [foto del exterior](https://images.ciencuadras.com/eyJidWNrZXQiOiJjaWVuY3VhZHJhcy1wcm9kLWltYWdlcy1jYyIsImtleSI6ImlubXVlYmxlcy9pbWFnZXMvMzUzNDc4Ny9hZGFlX18xNzkyNjkwNjYyNDJfcGxhbmEuanBlZyIsImVkaXRzIjp7InJlc2l6ZSI6eyJ3aWR0aCI6NDAwLCJoZWlnaHQiOjIwMCwiZml0IjoiY292ZXIifX19) muestra el centro y la derecha del alzado tras el cerramiento.
3. El [anuncio de venta con placa](https://co.inmuebles.eu.org/propiedad/42721-apartamento-en-venta-altos-de-riomar-barranquilla) remite al [aviso 3541280 de Ciencuadras](https://www.ciencuadras.com/inmueble/apartamento-en-venta-en-altos-de-riomar-barranquilla-3541280) de Arenas. El código 93435 también se ve en la [foto interior](https://images.ciencuadras.com/eyJidWNrZXQiOiJjaWVuY3VhZHJhcy1wcm9kLWltYWdlcy1jYyIsImtleSI6ImlubXVlYmxlcy9pbWFnZXMvMzU0MTI4MC9kZGJlMTc2Mjk1MDQ0OTYzX3BsYW5hLmpwZWciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjQwMCwiaGVpZ2h0IjoyMDAsImZpdCI6ImNvdmVyIn19fQ%3D%3D). La descripción menciona piso de granito.
4. Ambos anuncios dan el [mismo punto](https://www.google.com/maps/dir/?api=1&destination=11.015114,-74.817211), unos 2,45 m del centro de la planta. Proyectado en sus ejes, girados 0,872 rad, queda en (1,45 / 1,98) y dentro del contorno. Un [tercer anuncio](https://co.inmuebles.eu.org/propiedad/10162-apartamento-en-arriendo-altos-de-riomar-barranquilla) tiene la misma dirección y menciona una unidad del quinto nivel. Su marcador está a más de 26 m, hacia la planta vecina. Se descartó su foto para el modelo. Los cinco pisos se tomaron del recuento de la planta, sin inferir pisos adicionales de las imágenes.

## Alzado y muestra interior

La [vista de la reja](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-luz-90&vista=frente) recoge la palma, el portón oscuro a la izquierda, el muro bajo con jardinera y barrotes, el tendido superior y el tubo verde. El [encuadre de esquina](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-luz-90&vista=esquina) permite ver el retorno de ventanas, las juntas horizontales del revoque marfil, el mirador estrecho con antepecho de dos franjas y la banda gris del extremo derecho. El texto pequeño detrás de la reja es ilegible. Se dejó sin rótulo. No se ve la totalidad de la fachada, por lo que se extrapolan la parte superior, el extremo izquierdo y los huecos tapados por la palma. Los costados y la cubierta también son aproximados. El cuerpo de juego alcanza 15,60 m en #e3e0cc y el remate 15,77 m.

La sala ocupa un hueco reservado dentro del volumen de calle. Se modelaron el giro de la puerta, dos herrajes, la reja con un recuadro oscuro detrás, el zócalo, el mesón de media altura y el paso lateral. El granulado del suelo se genera con una textura de 512 × 512 y semilla fija. Es una vista de muestra, sin asignación a un apartamento concreto. La ubicación de la sala, la altura y el espacio fuera del encuadre son estimados. Los enlaces a fotos son referencias de modelado. [rioLuz.js](../../../dist/barranquilla/rioLuz.js) no descarga esas imágenes.

## Comparación y pruebas

Se compararon encuadres de 400 × 200 píxeles, con origen en la esquina superior izquierda. Los campos verticales se estimaron en 61,202° para la vista frontal y 46,278° para la sala. Las correspondencias se utilizaron para ajustar el modelo y las cámaras.

| Referencia | Foto X / Y | Modelo X / Y |
| --- | ---: | ---: |
| Retorno de la ventana izquierda, raya inferior | 100 / 113 | 100 / 109 |
| Franja baja del primer mirador visible | 180 / 108 | 182 / 103 |
| Franja baja del siguiente mirador | 187 / 52 | 183 / 50 |
| Centro del vano derecho inferior | 305 / 70 | 314 / 77 |
| Pie de la reja interior a la izquierda | 109 / 121 | 111 / 119 |
| Pie del lado de bisagras | 154 / 125 | 155 / 122 |
| Extremo libre de la puerta | 205 / 136 | 201 / 132 |
| Pie del mesón a la derecha | 296 / 152 | 296 / 149 |

La divergencia más visible es el ángulo del tramo superior de la cerca. En la foto sube hacia la derecha más deprisa que en el modelo. Con Three.js y el terreno del juego se comprobaron las cuatro cámaras y los dos niveles de detalle. Los rayos centrales tocan primero el edificio en ambas calidades. La sala queda a 3,41 m del primer impacto. Se contaron 330 instancias a distancia y 664 de cerca. No se detectaron vértices de instancias dentro de otras plantas. La distancia mínima a la calzada es de 0,11 m para la copa simplificada de la palma y 1,22 m para las instancias cercanas.

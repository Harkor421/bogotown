# Villa Santos desde la carrera 47 y la calle 101B

La [primera foto de la galería de Bio Banús](https://cl.theinformationspot.com/c/barranquilla/edificio-de-apartamentos/bio-ban%C3%BAs) muestra la torre y el edificio vecino a la derecha. El encuadre permite comparar sus alturas y la posición de los balcones. En las fotos 6 y 8 se distingue el vestíbulo del edificio más alto. Se consultaron esas imágenes como referencia de modelado. El juego dibuja cada volumen, marco y jardinera en 3D y enlaza a la galería original.

| Vista | Planta de OpenStreetMap | Dirección | Cuerpo principal en el juego |
| --- | --- | --- | --- |
| `villa-bio-banus` | [676318915](https://www.openstreetmap.org/way/676318915) | Carrera 47 #102-80 | 49,25 m |
| `villa-stilo-k47` | [751893413](https://www.openstreetmap.org/way/751893413) | Carrera 47 #102-58 | 19,50 m |
| `villa-bijao` | [677170753](https://www.openstreetmap.org/way/677170753) | Calle 101B #50-50 | 22,40 m |

Las alturas en metros son estimaciones para el modelo. Para los tres edificios se conservan las colisiones de las plantas de origen. Los paños traseros, ventanas laterales, iluminación interior simulada y equipos de cubierta se interpretan a partir de las proporciones del frente.

## Bio Banús

La [ficha por dirección](https://valortotal.com.co/edificio/barranquilla/carrera-47-102-80) registra 16 niveles y 95 apartamentos. Corregimos el nombre al contrastar la dirección de la galería con la del [perímetro residencial](https://www.openstreetmap.org/way/1001167148). El modelo distingue la base roja con dos niveles, vitrinas protegidas por columnas claras, escalinata central, pérgola oscura suspendida con tirantes y jardineras a ambos lados. Sobre la base se alzan 14 pisos con balcones angostos a ambos lados de los ventanales centrales. Se usaron marcos de dos niveles de alto en el eje medio, una cara de ladrillo a la derecha y una pérgola en la parte alta. Se retiraron los dos avisos sin texto legible en la foto. La posición de los árboles es aproximada.

### Tres vistas del acceso y las zonas comunes

- La [vista lateral](https://lh5.googleusercontent.com/p/AF1QipNoegb28a8SHJ1aJslurwpS0qTLkTlxwNY9HbMD=w144-h144-k-no-p) y la [frontal](https://lh5.googleusercontent.com/p/AF1QipMXjNn0hRsJipQ9m_aVgOb_apgdMG49Q1il4wAm=w144-h144-k-no-p) muestran una puerta al fondo de un paso de doble altura, un saliente oscuro con listones anchos, gradas y jardineras. En `vista=entrada` el volumen se abre entre dos alas, con puertas de vidrio transparente, tiradores, marco superior y vigas de la marquesina.
- En el [patio de luz](https://lh5.googleusercontent.com/p/AF1QipPXekRVvpjP4UFgFQ_XSR8W9yRIWaQCFyEVEXYc=w144-h144-k-no-p) se repiten las galerías y apliques sobre paredes cálidas. Se dejó un vacío hasta la cubierta para `vista=atrio`. Su posición tras el portal y las separaciones entre pasarelas son estimadas.
- En la [esquina de la terraza](https://lh5.googleusercontent.com/p/AF1QipOn9kU-mOMVjrJk8p7cQudAsVTSPRWcPd07MJYR=w144-h144-k-no-p) se distinguen el vidrio, el poste oscuro, las plantas y las baldosas de varios colores. En `vista=esquina` la cerámica se construye con dos moldes de geometría que se repiten alrededor del ángulo. El motivo, el tamaño y la orientación son aproximados.

Las fotografías solo se consultan como referencias. El recorrido no descarga imágenes de la galería.

### Sala del piso 3 hacia la carrera 49C

El [aviso 1664423](https://co.inmuebles.eu.org/propiedad/1664423-apartamento-en-arriendo-en-villa-santos-barranquilla) de Nova Inmobiliaria menciona Bio Banús, dos dormitorios, piso 3 y 69 m². De las cinco imágenes accesibles, la [primera vista de la barra](https://cdn2.infocasas.com.uy/repo/img/6a70e955400ca_infocdn__gpmcjanbsshdtc6khsgn1t8en38kea9v7wb79vg4jpg.jpg) permite contrastar su acabado de madera clara y la luminaria. Las cuatro siguientes se usaron para ajustar por separado las cámaras de una misma estancia.

| Vista en el juego | Foto del anuncio | Marcas | Error en 1000 × 563 píxeles |
| --- | --- | ---: | ---: |
| [Sala](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-bio-banus&vista=sala) | [2. Barra, campana y acceso](https://cdn2.infocasas.com.uy/repo/img/6a70e955426ef_infocdn__vpfvx8audez66v9q685eemu0updqxkemd3kpks9ljpg.jpg) | 18 | 9,52 px |
| [Corredera](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-bio-banus&vista=corredera) | [3. Ventanal y alero de teja](https://cdn2.infocasas.com.uy/repo/img/6a70e95582db8_infocdn__hybjnobqqrc4kw3ipcxcyikjtfum9aimwn8c9loqjpg.jpg) | 11 | 8,22 px |
| [Hacia la 49C](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-bio-banus&vista=hacia-49c) | [4. Segundo ángulo del balcón](https://cdn2.infocasas.com.uy/repo/img/6a70e95583895_infocdn__egyru6ifigydpvauwp7q2rsxpg10atsuoteu62bbjpg.jpg) | 17 | 7,67 px |
| [Cocina](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-bio-banus&vista=cocina) | [5. Vista frontal del mesón](https://cdn2.infocasas.com.uy/repo/img/6a70e95560098_infocdn__g9jaxbmzrf8g1kym1dcc536y0fgqtrwnya9ijkdmjpg.jpg) | 11 | 10,93 px |

Se abrió un único tramo en la cara posterior de la torre. Las medidas de la sala y la posición en el ala de Stilo se estiman por la perspectiva del mesón, la corredera y los edificios visibles al fondo. Las fotos muestran una barra de tono claro, campana de acero, dos hojas horizontales sobre el mesón del fondo, luminaria suspendida de dos curvas, suelo de baldosa, cortinas y baranda de vidrio. Se cerró el pasillo detrás de las puertas de referencia. Faltan fotos de las habitaciones y un plano que confirme este apartamento dentro de la planta.

La [vista directa del balcón](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-bio-banus&vista=balcon-49c) permite comparar las cubiertas también en formato vertical. Desde la foto 3 se contrastó el borde del conjunto [Altos de Villa Santos](altosVilla.md) a la izquierda. Desde la foto 4 queda a la derecha el lateral de [Ciudad de Huesca](villaHuesca.md). El edificio de cuatro plantas solo ocupa una franja pequeña en esa imagen. La pendiente del terreno, la escala de los dos depósitos azules y el espacio entre los dos laterales son compatibles con la [cubierta de la huella 751899943](villaLote49C.md). Se mantiene la atribución provisional sin confirmar la posición de los apartamentos vecinos ni sus frentes.

La prueba `node source/barranquilla/norte/prueba_villaSalaBanus.mjs` carga simultáneamente la torre, la vivienda baja y los dos conjuntos laterales. Las 57 marcas incluyen aristas tras cristales y encuentros de paredes. El error se calcula por distancia cuadrática media en la imagen. Los controles externos exigen que el primer objeto opaco corresponda a la referencia. En la foto 3 los rayos (563, 268) y (597, 287) llegan a Altos. En la foto 4 los rayos (224, 311) y (266, 311) llegan a los dos depósitos y (371, 246) y (381, 266) al lateral de Ciudad de Huesca. Los cristales de la corredera y del balcón se suprimen en detalle medio para mantener esas visuales abiertas. Se comprueba también la visibilidad de ambos depósitos desde el balcón en 390 × 844 y 16∶9. Las distancias en el modelo y el ajuste de cámara no sustituyen una medición de campo.

### Reflejos y luz desde el balcón

La [vista hacia la 49C](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-bio-banus&vista=hacia-49c) permite comparar los marcos sobre el piso de la foto 4. La foto 3 muestra el reflejo de la cortina y las fotos 1 y 2 el pie de la barra. A corta distancia una superficie de 5,854 × 6,948 m toma el lugar de las juntas de geometría. Cada fragmento calcula dónde se refleja una hoja del ventanal y dónde cruza la baranda 93,8 cm más allá. También se atenúa el brillo cerca de la barra y de los muros y se refleja el tono del cielo según la hora. La respuesta de la baldosa y los pliegues son aproximaciones. No se reproduce cada objeto reflejado en la vista exterior.

Las ocho marcas del techo en cuatro fotos orientan la ubicación de siete discos. La posición del punto de la cocina se comparte con la vista desde la sala. Se simula el brillo de cuatro puntos sobre la zona libre. No siempre se distingue una lámpara de una tapa. La prueba verifica los ocho encuadres, el material al acercarse, el paso al piso simple a media distancia y ocho trayectorias de reflexión desde dos ángulos. Evalúa los cálculos de Three y el montaje del material. Falta contrastar el brillo en pantalla.

## Stilo K47

El [perímetro contiguo](https://www.openstreetmap.org/way/1001167147) y la [ficha de Stilo K47](https://valortotal.com.co/edificio/barranquilla/edificio-stilo-k47) permiten identificar el segundo edificio de la foto de la carrera 47. La ficha detalla apartamentos en cinco plantas. Se modelaron cinco niveles de vivienda sobre la base de acceso, dos tramos de balcón por nivel con vidrio verde, un paño blanco ancho a la izquierda y otro de tono arena a la derecha. La copa de un árbol oculta parte del alzado y la entrada queda en sombra. La ubicación exacta de la puerta, su aviso y el tamaño del voladizo son aproximados.

### Contraste desde la avenida

En la [foto de la carrera 47](https://lh5.googleusercontent.com/p/AF1QipP39AjuqOelU_s4t_VRI6L3Ke3li4ivLDQVRLpE=w640-k-no) de 640 × 480 píxeles las ramas impiden seguir todos los niveles. Los dos recortes se ajustaron por separado a la geometría de cada planta. Una cámara única dejaba un error de unos 18 píxeles y situaba a Stilo demasiado a la derecha. Se conservaron las posiciones, alturas y orientaciones del mapa.

- [Bio Banús desde la 47](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-bio-banus&vista=balcones) muestra los antepechos acristalados sobre una base baja, los perfiles de las correderas, las perforaciones en las franjas claras y los marcos de dos niveles. Al ampliar el marco superior se aprecia un único antepecho macizo en el medio. Los pisos tras el árbol repiten el patrón de los visibles. Los seis moldes de los laterales permiten reutilizar las piezas.
- [Stilo K47 desde la 47](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-stilo-k47&vista=balcones) muestra los cinco pares de balcones. A la izquierda hay dos ejes de ventanas y a la derecha una franja oscura de arriba abajo y un tercer eje de ventanas. Solo los huecos exteriores llevan un antepecho de tono arena. El centro de cada par de barandas se apoya en un montante claro. La entrada sigue siendo una interpretación.

| Elemento | Centro del recorte | Semialtura | Campo vertical | Puntos | Error cuadrático medio en la imagen |
| --- | ---: | ---: | ---: | ---: | ---: |
| Bio Banús | 228, 113 | 106 px | 33,969° | 23 | 7,67 px |
| Stilo K47 | 393, 298 | 90 px | 37,052° | 15 | 4,42 px |

La prueba `node source/barranquilla/norte/prueba_balcones47.mjs` carga las dos torres y el relieve en ambas resoluciones del modelo. Comprueba que los rayos encuentran la pieza a menos de 35 cm de la marca, la proyección de los puntos de referencia y su encuadre en 4∶3, 390 × 844 y 16∶9. Los desvíos describen el ajuste a la foto, sin garantizar medidas de obra. No se verifican las oclusiones por el arbolado de las vías.

## Bijao

Las [cuatro fotos del acceso en Waze](https://www.waze.com/es/live-map/directions/bijao-edificio-calle-101-b-50-50-barranquilla?to=place.w.186908782.1868891213.15897185) muestran el acceso en vidrio verdoso bajo un voladizo claro, escalones de piedra, letras en relieve sobre un paño oscuro, rejilla lateral y jardineras con flores blancas y rosadas. La [ficha del edificio](https://valortotal.com.co/edificio/barranquilla/edificio-bijao) indica siete pisos. La forma del primer balcón sirve de guía para las otras cinco plantas de vivienda. Faltan vistas de la fachada completa para verificar sus vanos y barandas.

## Verificación y pendientes

Con el terreno y las plantas del juego cargados, cada punto de anclaje interior coincidió con una sola huella. Se comprueban el acceso a pie y la geometría visible desde el frente de Bio Banús en ambos niveles de detalle. Estas pruebas solo evalúan la geometría.

En Mykonos la [Resolución 0073 de 2011 del Distrito](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/08/res-0073-2011.pdf#page=2) confirma la carrera 49C #99-106 frente a la numeración distinta que aparece en el mapa. La [ficha del edificio](https://valortotal.com.co/edificio/barranquilla/edificio-mykonos) registra once pisos. La [planta 751540777](villaPareja.md) se actualizó con una vista trasera hacia la carrera 49D. Falta una foto inequívoca del frente. El aviso con dirección 99-30 corresponde al vecino Skorpio.

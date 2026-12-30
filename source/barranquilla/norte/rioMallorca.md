# Mallorca e Ibiza, desde la terraza de la carrera 56

Para comparar con la foto, entrar en la [vista de Ibiza desde Mallorca](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-ibiza-87&vista=mallorca) con una ventana de proporción 4:3. El primer plano pertenece a [Mallorca](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-mallorca) y el fondo a [Ibiza](rioTorres.md). Se mantienen las plantas y las colisiones de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright).

## Identificación de Mallorca

La planta de [OpenStreetMap 516502249](https://www.openstreetmap.org/way/516502249) tiene el nombre [Edificio Mallorca](https://mapcarta.com/W516502249). La lista de vecinos de [Castello en Aptología](https://www.aptologia.com/edificio/barranquilla/castello) vincula en el texto «Edificio Mallorca» con la carrera 56 #87-06. El enlace de esa lista remite a un conjunto distinto de Ciudad Mallorquín. Se descartaron sus avisos y sus fotos.

[ValorTotal para carrera 56 #87-06](https://valortotal.com.co/edificio/barranquilla/carrera-56-87-06) registra 24 apartamentos en tres bloques de cuatro pisos y año 1987. También sitúa los edificios de la calle 87 #53-94 y #53-85 aproximadamente a 50 y 70 m. Los centros de las plantas de Ibiza y [Milán](rioMilan.md) distan 47 y 64 m de la de Mallorca. El cruce es coherente con la cuadra, aunque las placas de esos dos portales vecinos difieren de las publicadas en otras fuentes. La vista de entrada se orienta hacia la carrera 56 en el lado par, antes del punto de numeración 87-10 de la [capa de Catastro](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105). Falta una imagen a nivel de calle para fijar la puerta y leer la placa.

El [aviso de Issa Saieh con dirección y mapa](https://co.inmuebles.eu.org/propiedad/43119-apartamento-en-venta-riomar-barranquilla) da la misma dirección. Su [punto de ubicación](https://www.google.com/maps/dir/?api=1&destination=11.011503,-74.818037) cae en la planta, hacia el extremo de la 56. Conduce a [Ciencuadras 3413958](https://www.ciencuadras.com/inmueble/apartamento-en-venta-en-riomar-barranquilla-3413958), donde figura una terraza y una foto hacia el edificio vecino. La [ficha 31543 de Lonja Radar](https://lonjaradar.com/inmueble/issasaieh/31543) reproduce la [toma completa de 1000 × 750](https://lonjaradar.com/f/732590a431cd53a5/d23ab3ae9a523ad926128b0d975645d68fb6e08c.webp). La antigüedad y la superficie del aviso no coinciden con las del resumen de Catastro. Solo se usaron la posición, la descripción de la terraza y la foto.

## Correspondencias en la imagen

La [vista de la terraza](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-mallorca&vista=terraza) permite reconocer el borde de piso con baldosas claras, los dos tramos de antepecho color arena y la baranda negra de sección rectangular. En el borde superior izquierdo de la foto se ve el [toldo azul](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-mallorca&vista=toldo) y su marco. Al fondo a la derecha se distingue el testero del edificio vecino con dos tamaños de huecos, dos cajas de escalera con arcos, toldos celestes, balcones en tono rosado y ranuras rectangulares.

El centro de Mallorca en metros de juego es (−1961,3 / −1263,2). Se tomaron los ejes de la planta girados 0,891 rad. El punto del aviso se proyecta aproximadamente en (0,92 / −13,51) en ese marco. La cámara que ajusta la terraza y la silueta vecina queda en (−3,339 / −13,812), a 11,072 m de altura respecto al terreno en el centro. Para reproducir la comparación se usa la cámara de Three.js con rumbo 2,88724 rad, inclinación 0,11082 rad hacia abajo, campo vertical 58,14° y relación 4:3. Se tomó la diferencia de cota de 0,81 m entre edificios. Las coordenadas de imagen parten de la esquina superior izquierda.

| Referencia | Foto, píxeles | Proyección del modelo, píxeles |
|---|---|---|
| Extremo del toldo del primer plano | 170 / 130 | 177 / 130 |
| Esquina del pasamanos | 383 / 396 | 378 / 396 |
| Esquina del suelo | 378 / 568 | 382 / 570 |
| Hueco grande superior del testero de Ibiza | 462 / 290 | 459 / 286 |
| Hueco de la fila siguiente | 462 / 364 | 459 / 359 |
| Primer arco | 715 / 249 | 723 / 245 |
| Segundo arco | 923 / 271 | 927 / 259 |
| Quiebre del antepecho del testero hacia el primer arco | 578 / 232 | 549 / 236 |

La comparación se usó para estimar la cámara y las formas. No es una validación independiente. El quiebre del balcón difiere casi 30 píxeles y el remate de la primera escalera queda unos 20 píxeles más bajo. La asociación de la terraza a Mallorca es probable. El anuncio no permite ubicar un apartamento concreto.

## Límites y pruebas

- **Mallorca, parcial.** Se representan tres cuerpos y cuatro niveles, altura de 12,48 m en arena `#e5d0ad`, máximo 12,641 m. Se ha respetado el [ensanche del plano en L](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-mallorca&vista=planta). Se estima un cuerpo bajo en ese extremo para dejar libre la línea de visión de la foto. Están por verificar su altura y función, el reparto entre los bloques, las demás terrazas, el ingreso y las ventanas. No se dibujó un rótulo sin foto del acceso.
- **Ibiza, parcial.** Se conservan la entrada y las cinco plantas de juego. La última se representa retirada detrás de la terraza. Los dos arcos visibles guían el ritmo de la fachada. Falta verificar el tercero, los bajos tapados por la baranda y el extremo hacia la 53. La [ficha de Ibiza](rioTorres.md) distingue lo que se tomó de la vista alta y lo que se ve en las miniaturas de la calle.
- Con Three.js, el terreno y los modelos de Mallorca, Ibiza y Milán se probaron las cuatro vistas de Mallorca y las dos de Ibiza en ambas calidades. Los rayos centrales alcanzan primero la pieza prevista. El rayo de la terraza a Ibiza recorre 25,87 m antes de tocarla. No se detectaron vértices de instancias dentro de las plantas vecinas. La separación mínima a calzada es de 0,73 m en Mallorca y 0,50 m en Ibiza. Mallorca usa 279 instancias a distancia y 746 de cerca. Ibiza usa 567 y 1562 respectivamente.

La foto se enlaza solo como referencia. El juego construye los elementos en [rioMallorca.js](../../../dist/barranquilla/rioMallorca.js) y [rioTorres.js](../../../dist/barranquilla/rioTorres.js).

# Villa Santos · Casa de la celosía de rombos

Destino `villa-49d-celosia`, carrera 49D entre calles 101 y 102. La vista `?lugar=villa-49d-celosia&vista=patio` aproxima la posición desde la que se hizo la foto. El punto para empezar a jugar queda fuera de la calzada.

## Cómo se asignó la foto

- [Del Vecchio Trattoria en Evendo](https://evendo.com/locations/colombia/barranquilla/villa-santos/restaurant/del-vecchio-trattoria) indica carrera 49D #101-97. Su [foto exterior](https://media.evendo.com/locations-resized/RestaurantImages/1440x800/7fbf63d8-b188-4701-81a5-530bc3d1b332.37769&pitch=0&thumbfov=100) muestra una casa de dos alturas. La placa queda parcialmente tapada. Se usó para estudiar formas y colores, sin distribuir píxeles ni texturas de la toma.
- En `numeracion.bin` el punto 101-103 está en (−3769,9, −1171,8), alineado con el centro del frente de la [huella 751924498](https://www.openstreetmap.org/way/751924498), de dos pisos. El 101-87 está frente a 751924497, de tres. Interpolar el 101-97 entre las dos referencias da x ≈ −3763,3, dentro del frente de 751924498 (−3775,8 a −3762,4), muy cerca de su extremo oriental. El [registro histórico de Caribe Food Delicius](https://edirectorio.net/empresa/caribe-food-delicius-sas) acredita que el 101-103 existe en esta carrera. El nombre comercial y la equivalencia entre placas quedan sin confirmar.
- Como control adicional, tras la palma izquierda asoma una torre blanca. En una imagen de 1000 × 556 píxeles la coronación ocupa aproximadamente x = 180 a 350. La proyección del borde trasero del modelo próximo de Montearagón (751924493, `villaFrentes.js`) queda entre 207 y 301 desde esta casa. Al trasladar la cámara a 751924497, el mismo borde cae entre 330 y 438. Desde 751924499 se desplaza al intervalo 82 a 160. La altura proyectada de la torre es menor que en la foto. La alineación horizontal favorece la elección, sin demostrar la identidad de la torre ni el número de puerta.

El vínculo con 751924498 es **probable**. El destino se identifica por el tramo y por el cerramiento. Se conservan como independientes las huellas vecinas. Planta base © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright).

## Geometría y límites

La pared de frente mide unos 13,4 m. Se mantuvieron los retranqueos de la parte posterior. La cubierta llega a unos 7 m sobre la cota central, incluidos faldones y remates sobre las dos plantas. En la foto se distinguen los dos hastiales desiguales, la terraza de baranda oscura a la izquierda, una ventilación en rombo, tejas, una franja de color cacao y parte del vano derecho.

El cerramiento se construye con piezas diagonales cruzadas y huecos reales sobre zócalo cerámico. Las molduras de los pilares, el filete horizontal, el portón, los rombos de la entrada, las tres palmas y el arbusto siguen esa misma vista. Las dimensiones son estimadas. Quedan por contrastar la anchura completa del acceso lateral, los vanos tras la reja y la vegetación, la cubierta trasera y el fondo. No se modeló el interior.

## Comprobación aislada

En el terreno del juego se probaron las dos distancias de detalle de `tallerUrbano` con Three.js. Se verificó el encuadre mediante proyección de la geometría junto al bloque de Montearagón. La prueba de frente de `prueba_conjuntos_norte.mjs` reconoce la fachada y el primer impacto cartográfico es 751924498. Se muestrearon 3285 puntos de cajas envolventes de las instancias cercanas sin pisar otras plantas. El margen mínimo de esa muestra al borde de la calzada de la 49D fue 0,25 m. La prueba de integración en navegador corresponde a la rama que incorpore el destino.

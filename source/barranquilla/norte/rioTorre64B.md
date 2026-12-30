# Torre blanca de la carrera 64B

El destino `riomar-torre-64b` usa la planta [`osm_-9009_674098232`](https://www.openstreetmap.org/way/674098232), de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright), entre las calles 94 y 96 de Altos de Riomar. El centro en el juego es (−2146,5, −2053,5), 11.018564, −74.819641. La torre aparece entre el [edificio de la placa 94-160](rioParque64B.md) y el [segundo patio de casas](rioVecinos64B.md).

La identificación es **parcial**. Se reconoce la torre en dos fotos. Falta comprobar su nombre, la placa y el frente a la carrera. La placa 94-92 se ubica en el patio vecino, por lo que no se trasladó a la torre. El nombre del juego describe la imagen.

## Fotografías

- En la [toma de Coninsa hacia la calle 96](https://blog.coninsa.co/sites/default/files/inline-images/CRH_Mapa%2520Sky96__Mesa%2520de%2520trabajo%25201-1.jpg) del [artículo del 17 de diciembre de 2020](https://blog.coninsa.co/proyectos/razones-para-invertir-en-altos-de-riomar-barranquilla) se ve la torre en primer plano en la esquina inferior izquierda. El testero que mira a la 64C tiene dos ventanas cuadradas junto a una vidriera de doble altura, un antepecho verdoso y un paño claro que los separa. El remate se recorta contra el gris de la azotea, con una abertura horizontal y una terraza junto al borde. El encuadre también permite distinguir las dos franjas de ventanas de la parte posterior de Valenti. Se corrigió ese paño en `rioParque64B.js`.
- En la [foto del jardín](https://lbcdn.airpaz.com/hotelimages/1730035/apartamento-altos-del-parque-19092e4c95b35049d6dc51429b629e69.jpg) de la [galería de Altos del Parque](https://www.airpaz.com/es/hotel/apartamento-altos-del-parque.1730035), la línea de visión pasa sobre el cuerpo gris de la placa 94-160. Detrás se distingue una torre blanca con coronación prismática, antenas, un vano bajo el remate, un paño acristalado con travesaños, ventanas angostas y una franja de tonalidad verde. Se usó como vista probable de su lado hacia la calle 96. Se mantuvo separada del edificio de los miradores curvos en primer término.

Las imágenes no se distribuyen con el juego. La planta, de unos 10,8 × 19,7 m, se orientó con un giro local de −0,39 radianes. La cámara `terraza` muestra el ángulo del testero y la azotea. `ventanal` mira al paño de doble altura. `lateral` se orienta hacia las ventanas estrechas. La llegada a pie de calle muestra el frente estimado.

## Altura aproximada

La capa urbana dejaba esta huella sin pisos y le daba 6 m genéricos. Se comparó su cubierta con las de Valenti, los bloques de Puerta del Sol y Bambú 94 usando la proyección de la [ficha del otro lado de la calle](rioParque64B.md). Para el ajuste se tomaron tres esquinas visibles de la cubierta cerca de (42, 504), (73, 530) y (120, 512) en los 1.000 × 563 píxeles de Coninsa. El cuarto vértice se confunde con el otro bloque y no se usó.

Al variar las referencias próximas del encuadre se estimaron 29,2 a 32,0 m desde el terreno hasta la cubierta. En el ajuste con los cuatro extremos de Valenti, cinco referencias en Puerta del Sol y cuatro en Bambú se obtuvieron unos 30,9 m. El modelo usa **diez pisos estimados, 31,2 m de cuerpo y tono `#e8edea`**. El remate superior y las antenas se modelan aparte. Esta comparación no aporta un conteo oficial de pisos. Se estimaron las alturas entre plantas, la repetición de los vanos en los pisos inferiores, los balcones hacia la 64B y el acceso. No se añadieron rótulos ni interiores.

## Pruebas aisladas

Se usaron Three, la malla de terreno y el taller urbano de la rama. Se comprobaron las matrices y los colores de 365 instancias intermedias y 620 cercanas. La cámara de calle quedó a 8 cm del eje. En la prueba de detalle los vértices de las instancias dejaron 4,96 m o más hasta el borde de la calzada, sin entrar en las huellas cartografiadas próximas.

Se cotejó la rasterización de las mallas con el encuadre de la toma de Coninsa. Los rayos centrales de las cuatro vistas de la torre, las siete de sus dos vecinos, las dos de Puerta del Sol y las seis de Villa Tívoli dieron en sus modelos respectivos en ambos niveles de detalle. Queda por comprobar toda la escena en navegador.

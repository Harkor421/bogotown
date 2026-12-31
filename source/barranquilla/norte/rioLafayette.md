# Edificio Lafayette, calle 94 #59B-31

[Acceso aproximado](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-lafayette) · [Planta y retiros](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-lafayette&vista=planta)

**Nivel planta.** El nombre y la dirección tienen respaldo documental. El número de pisos del edificio completo, las alturas, el acabado, el acceso y los huecos no se han confirmado con una foto. No se atribuye al edificio ninguna imagen de otra parcela ni se identifica el cuerpo posterior como parte del mismo conjunto.

## Contraste de la dirección

- El [registro de convenios de Puntos Colombia](https://ayuda.puntoscolombia.com/hubfs/puntos-pay/Convenios-Activos-Facturas-por-Convenio-Puntos-Pay.pdf#page=246), convenio 21881, da la grafía «Edif Lafayet» y la dirección calle 94 #59B-31 de Barranquilla. Coincide con el [directorio del sector](https://www.planetacolombia.com/barranquilla/utiles%2Bpara%2Boficina).
- [Aptología](https://aptologia.com/conjunto/barranquilla/lafayette) usa «Edificio Lafayette» y sitúa los apartamentos en Altos de Riomar. El [anuncio de 96 m²](https://rentola.co.com/listings/apartamento-calle-94-59b-31-edificio-fallete-apto-206-altos-de-riomar-barranquilla-p09abd1) usa «Fallete» en el título. Se descartó el punto del mapa de ese portal porque marca otro sector de la ciudad.
- El [clasificado de noviembre de 2011](https://es.scribd.com/document/73543722/CLASIFICADOSWEB1123) y [otra edición del mismo anuncio](https://es.scribd.com/document/71764715/CLASIFICADOSWEB1106) especifican un tercer piso en esa placa. Son el mismo aviso y permiten representar al menos tres pisos. No prueban que el tercero sea el último. Se sustituyen los 8 m iniciales del juego por 9,36 m de cuerpo según la convención de 3,12 m por planta.
- El [marcador de Lafayette](https://www.google.com/maps/search/?api=1&query=Edificio%20Lafayette%20Barranquilla&query_place_id=ChIJ91zhMwAt9I4RQvX19QT3kAc) devuelve 15, 46, 18 y 43 m desde los puntos de juego (−2134, −1894), (−2158, −1873), (−2113, −1915) y (−2160, −1915). El ajuste con distancias redondeadas da (−2119,975, −1898,67). Cae dentro de la huella y a unos 2,5 m de la cara orientada a la calle. Es una referencia de ubicación aproximada. No determina la puerta ni la distribución interior.

No se encontró una placa distrital para esta dirección en la capa del juego. Tampoco se pudo verificar una foto propia del frente en las galerías consultadas. La tienda de telas de la carrera 52 #72-94 es otro inmueble.

## Planta y comprobación

Se conservan los veinte vértices de [674308877 en OpenStreetMap](https://www.openstreetmap.org/way/674308877), con 690,1 m² de planta. La cara de 54,75 m se dibuja desde (−2147,7, −1868,9) hasta (−2108, −1906,6). Las siete divisiones se usan para estimar la composición de vanos, sin asegurar siete apartamentos por piso. La pared corta junto a 674393510 queda cerrada en su zona de contacto. La huella posterior 674308878 y el camino de la carrera 64 permanecen separados.

El centro del registro (−2134,1, −1894,2) cae en una hendidura del fondo. El anclaje de sustitución se trasladó a (−2130,742, −1890,796), en la parte maciza. `node source/barranquilla/norte/prueba_lafayette.mjs` comprueba con rayos verticales la hendidura, el marcador y el anclaje. Prueba también las vistas principal y superior. En V8 con Three y el terreno de la distribución, 277 y 417 instancias respectivamente en detalle intermedio y cercano. Los vértices de instancia no entran en plantas vecinas y quedan al menos a 2,66 m del borde de la calzada.

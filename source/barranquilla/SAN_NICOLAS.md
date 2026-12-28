# San Nicolás de Tolentino y su plaza

El modelo representa el exterior actual del templo en la carrera 42 #33-45 de Barranquilla. Se genera con geometría y colores propios. Las fotografías y los planos citados se consultaron para interpretar la arquitectura. No se incluyen como texturas ni se distribuyen con el juego.

## Planta y emplazamiento

- [Templo, vía 101518306 de OpenStreetMap](https://www.openstreetmap.org/way/101518306). La proyección del juego da un cuadrilátero de unos 1.654 m², con frente de 26,8 m y fondo de 61,7 m. Se mantiene el origen del hito en (2409,1 m, 2196,3 m) y el giro de 1,369 radianes. Los muros se regularizaron sobre los ejes del templo. La fachada mira hacia la plaza.
- [Plaza, vía 742982767](https://www.openstreetmap.org/way/742982767). El pavimento sigue el área peatonal por tramos, con recortes en los márgenes de las vías y junto al [inmueble 776560055](https://www.openstreetmap.org/way/776560055). Se tomó como referencia uno de los [bancos registrados](https://www.openstreetmap.org/node/14499920655). La distribución de seis bancos y seis faroles es aproximada.
- Datos de planta © colaboradores de [OpenStreetMap, licencia ODbL](https://www.openstreetmap.org/copyright).

## Documentación y decisiones de modelado

- [El Caribe colombiano. Guía de arquitectura y paisaje, Junta de Andalucía, pp. 195–197](https://www.juntadeandalucia.es/sites/default/files/2021-05/60acb15220396-caribe_colombiano.pdf#page=197) y [dibujo interpretativo de la planta](https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Nicol%C3%A1s_de_Tolentino,_Barranquilla_-_Planta_general.svg). La guía explica la intervención de Amadeo Mastellari en 1904–1909. Se usaron la organización de las cinco naves, el presbiterio, los accesos secundarios y la posición de la sacristía para distribuir los tejados, los ocho ventanales por costado y el cimborrio.
- El contraste entre la [vista histórica de 1910–1924](https://commons.wikimedia.org/wiki/File%3AIglesia_de_San_Nicol%C3%A1s_de_Tolentino%2C_Barranquilla_%E2%80%93_Fachada_principal_%281910-1924%29.jpg) y la [fotografía frontal de 2020](https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Nicol%C3%A1s_de_Tolentino,_Barranquilla_-_Fachada_principal_(2020).jpg) permite distinguir los chapiteles antiguos de las linternas claras y pináculos actuales. La segunda sirvió para definir los cuerpos octogonales, la campana visible a la izquierda, los paños marfil y salmón, las tres portadas de madera, las rejas, los medallones y las figuras del frontón.
- La [Gaceta Distrital 1073, 11 de abril de 2024, portada](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/04/gaceta-1073.pdf#page=1) aporta una vista elevada de la cubierta y el pavimento del atrio. La [guía turística de la Alcaldía, p. 10, publicada en 2025](https://www.barranquilla.gov.co/wp-content/uploads/2025/02/sitios-de-interes.pdf#page=10) permite cotejar ubicación, colores y remates. Las fechas de publicación pueden diferir de las de captura.
- La [descripción del templo en Wikipedia](https://es.wikipedia.org/wiki/Iglesia_de_San_Nicol%C3%A1s_de_Tolentino_(Barranquilla)) aporta una referencia secundaria para los 36 m de altura de las torres, los tres óculos en cada lado largo del cimborrio y la iconografía del frontón. Se contrastaron las proporciones con las fotos de fachada. No se dispone de un levantamiento altimétrico certificado.

## Cambios y límites

Se sustituyeron los remates genéricos y los grandes círculos de las torres por linternas, pináculos, vanos y rejas radiales. El cimborrio se trasladó desde el fondo de la nave al presbiterio. La plaza anterior cubría parte del viario con una retícula rectangular. Los nuevos paños en tonos de terracota dejan libres las tres aproximaciones peatonales. Los bancos y farolas tienen colisión, al igual que el cuerpo de las naves y los volúmenes elevados de las torres y el cimborrio.

El atrio puede recorrerse hasta las puertas, que permanecen cerradas. Faltan el interior y el detalle escultórico fino. Las molduras, figuras, alturas intermedias, colores, sacristía y elevación trasera son interpretaciones geométricas. Los límites de colisión aéreos simplifican las piezas pequeñas de los remates. La ubicación del mobiliario y el patrón de adoquines requieren una verificación de campo.

## Integración y comprobación

En barranquilla/hitos.js se importa sanNicolas y bloqueoSanNicolas de ./sanNicolas.js y se retira la función anterior del templo. La rama de colisión de san-nicolas debe llamar a bloqueoSanNicolas(grupo,x,z,r,y) antes del tratamiento general. Se conserva la exclusión del edificio OSM original. Para la vista frontal se recomienda x = 2480, z = 2211, a = −1,37 y elevación = −0,27.

Desde la carpeta que contiene la prueba, ejecutar `node pruebaSanNicolas.mjs /ruta/al/juego/dist`. Verifica índices y atributos finitos, el límite de triángulos, el encuadre a 60° en 16:9, las aproximaciones a las tres puertas, las colisiones laterales y elevadas y la activación de la iluminación. En la copia integrada se obtuvieron 26.049 triángulos en tres mallas y una altura máxima de 36,00 m.
